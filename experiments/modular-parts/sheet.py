"""Pictures of the parts. python sheet.py horn|ridge|wing|tail out.png [--clay] [--black] [--az 25] [--width 1800]
Prints the place of every cell as JSON, so labels can be added afterwards."""
import argparse
import json
import math
import sys
import time

import numpy as np

from partlab import catalogue as C, forms as F
import bpy  # noqa: E402  after forms, which prepares the path
sys.path.insert(0, str(F.Path(__file__).resolve().parents[1] / "modular-horns/blender"))
import render as R  # noqa: E402
from mathutils import Vector  # noqa: E402

lin = lambda c: np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
rgb = lambda h: np.array([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)])
smooth = lambda a, b, x: (lambda q: q * q * (3 - 2 * q))(np.clip((x - a) / (b - a), 0, 1))


def paint(t, palette):
    a, b, c = (rgb(x) for x in palette)
    m = smooth(.1, .7, t)[:, None]; e = smooth(.72, .98, t)[:, None]
    return (a * (1 - m) + b * m) * (1 - e) + c * e


def add(p, color, name="part", rough=.55, metal=0.0, glow=0.0, clear=0.0):
    """color: one row per point, or one colour."""
    me = bpy.data.meshes.new(name)
    v = np.column_stack([p["v"][:, 0], -p["v"][:, 2], p["v"][:, 1]])  # glTF to Blender axes
    me.from_pydata(v.tolist(), [], p["f"].tolist())
    me.polygons.foreach_set("use_smooth", [True] * len(me.polygons))
    n = np.column_stack([p["n"][:, 0], -p["n"][:, 2], p["n"][:, 1]])
    me.normals_split_custom_set_from_vertices(n.tolist())
    c = np.broadcast_to(np.asarray(color, float), (len(v), 3))
    at = me.color_attributes.new("Col", "FLOAT_COLOR", "POINT")
    at.data.foreach_set("color", np.column_stack([lin(c), np.ones(len(v))]).reshape(-1))
    m = bpy.data.materials.new(name); m.use_nodes = True; t = m.node_tree
    b = next(x for x in t.nodes if x.type == "BSDF_PRINCIPLED"); a = t.nodes.new("ShaderNodeVertexColor"); a.layer_name = "Col"
    t.links.new(a.outputs[0], b.inputs["Base Color"])
    b.inputs["Roughness"].default_value = rough; b.inputs["Metallic"].default_value = metal
    b.inputs["Transmission Weight"].default_value = clear
    if glow:
        t.links.new(a.outputs[0], b.inputs["Emission Color"]); b.inputs["Emission Strength"].default_value = glow
    me.materials.append(m)
    o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o)
    return o


def shoot(path, width, height, center, wide, az=0, el=8, black=False, samples=14):
    s = bpy.context.scene; az, el = math.radians(az), math.radians(el)
    away = Vector((math.sin(az) * math.cos(el), -math.cos(az) * math.cos(el), math.sin(el))); q = away.to_track_quat("Z", "Y")
    cam = bpy.data.cameras.new("c"); o = bpy.data.objects.new("c", cam); s.collection.objects.link(o); s.camera = o
    o.rotation_euler = q.to_euler(); o.location = Vector(center) + away * 30
    cam.type = "ORTHO"; cam.clip_end = 1000; cam.ortho_scale = wide if width >= height else wide * height / width
    R.world(lin(rgb("#ffffff" if black else "#dfeaf3")).tolist(), 0 if black else .8)
    if black:
        for m in bpy.data.materials:
            e = m.node_tree.nodes.new("ShaderNodeEmission"); e.inputs[0].default_value = (.004, .004, .006, 1)
            m.node_tree.links.new(e.outputs[0], next(x for x in m.node_tree.nodes if x.type == "OUTPUT_MATERIAL").inputs[0])
    else:
        R.light("key", 2.4, q @ Vector((-.55, .75, .65)), (1, .96, .88), 18); R.light("rim", 1.8, q @ Vector((.8, .35, -.75)), (1, .88, .74), 10)
        R.light("fill", .5, q @ Vector((.7, -.1, .7)), (.75, .86, 1), 40)
    s.render.engine = "CYCLES"; s.cycles.samples = 2 if black else samples; s.cycles.use_denoising = not black; s.cycles.max_bounces = 4; s.cycles.device = "CPU"
    s.view_settings.view_transform = "Standard"; s.render.resolution_x, s.render.resolution_y = width, height
    s.render.filepath = str(path); s.render.image_settings.file_format = "PNG"; s.render.image_settings.color_mode = "RGB"
    t = time.time(); bpy.ops.render.render(write_still=True); return time.time() - t


CELL = dict(horn=(2.0, 1.9), tail=(2.1, 2.15), wing=(3.6, 3.0), ridge=(4.2, 2.5))
COLS = dict(horn=6, tail=6, wing=6, ridge=3)


def main():
    a = argparse.ArgumentParser(); a.add_argument("zone"); a.add_argument("png"); a.add_argument("--clay", action="store_true")
    a.add_argument("--black", action="store_true"); a.add_argument("--az", type=float, default=25); a.add_argument("--width", type=int, default=1800); a = a.parse_args()
    bpy.ops.wm.read_factory_settings(use_empty=True)
    w, h = CELL[a.zone]; cols = COLS[a.zone]; rows = math.ceil(18 / cols); cells = []
    turn = F.turn(C.Y, -a.az)
    for i, k in enumerate(C.TYPES):
        p, _ = getattr(C, a.zone)(k); s = C.SHAPES[k]["palette"]
        bits = [(p, (.72, .70, .66) if a.clay else paint(p["t"], s))]
        if a.zone == "ridge":
            bits.append((C.torso(), (.62, .66, .73)))
        allv = np.concatenate([b["v"] @ turn.T for b, _ in bits]); mid = (allv.max(0) + allv.min(0)) / 2; mid[2] = 0
        at = np.array([(i % cols - (cols - 1) / 2) * w, -(i // cols - (rows - 1) / 2) * h, 0])
        for b, c in bits:
            add(F.move(b, turn, at - mid), c, k)
        cells.append(k)
    H = round(a.width * rows * h / (cols * w)); sec = shoot(a.png, a.width, H, (0, 0, 0), cols * w, black=a.black)
    print(json.dumps(dict(cols=cols, rows=rows, cells=cells, seconds=round(sec, 1))))


if __name__ == "__main__":
    main()
