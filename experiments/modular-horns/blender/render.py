"""Render a GLB with soft studio light, close to the concept sheet. Needs bpy (see README).

python blender/render.py in.glb out.png --size 1600 1200 --view 35 12 [--ortho 6] [--clay] [--black] [--samples 48]
View is azimuth and height in degrees. Azimuth 0 looks at the dragon's right side, 90 at its face.
"""
import argparse
import math
import time

import bpy
from mathutils import Vector


def scene(path):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=path, merge_vertices=False)
    return [o for o in bpy.context.scene.objects if o.type == "MESH"]


def world(color, strength):
    w = bpy.data.worlds.new("w"); bpy.context.scene.world = w
    w.use_nodes = True
    n = w.node_tree.nodes; l = w.node_tree.links
    bg = n["Background"]; bg.inputs[0].default_value = (0.80, 0.90, 1.0, 1); bg.inputs[1].default_value = strength
    flat = n.new("ShaderNodeBackground"); flat.inputs[0].default_value = (*color, 1); flat.inputs[1].default_value = 1
    mix = n.new("ShaderNodeMixShader"); path = n.new("ShaderNodeLightPath")
    l.new(path.outputs["Is Camera Ray"], mix.inputs[0]); l.new(bg.outputs[0], mix.inputs[1])
    l.new(flat.outputs[0], mix.inputs[2]); l.new(mix.outputs[0], n["World Output"].inputs[0])


def light(kind, energy, direction, color, size):
    d = bpy.data.lights.new("l", "SUN"); d.energy = energy; d.color = color; d.angle = math.radians(size)
    o = bpy.data.objects.new("l", d); bpy.context.collection.objects.link(o)
    o.rotation_euler = Vector(direction).to_track_quat("Z", "Y").to_euler()


def material(objects, mode):
    for m in {s.material for o in objects for s in o.material_slots if s.material}:
        t = m.node_tree
        b = next(x for x in t.nodes if x.type == "BSDF_PRINCIPLED")
        b.inputs["Roughness"].default_value = 0.55
        if mode == "clay":
            for k in list(b.inputs["Base Color"].links):
                t.links.remove(k)
            b.inputs["Base Color"].default_value = (0.55, 0.53, 0.50, 1)
        elif mode == "black":
            e = t.nodes.new("ShaderNodeEmission"); e.inputs[0].default_value = (0.004, 0.004, 0.006, 1)
            t.links.new(e.outputs[0], next(x for x in t.nodes if x.type == "OUTPUT_MATERIAL").inputs[0])
        else:
            b.inputs["Subsurface Weight"].default_value = 0.12
            b.inputs["Subsurface Radius"].default_value = (0.09, 0.05, 0.03)
            b.inputs["Subsurface Scale"].default_value = 0.6


def main(a=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("glb"); ap.add_argument("png")
    ap.add_argument("--size", type=int, nargs=2, default=(1600, 1200)); ap.add_argument("--view", type=float, nargs=2, default=(35, 12))
    ap.add_argument("--ortho", type=float); ap.add_argument("--samples", type=int, default=40)
    ap.add_argument("--clay", action="store_true"); ap.add_argument("--black", action="store_true")
    ap.add_argument("--even", action="store_true", help="flat light without shadows, for reference pictures")
    ap.add_argument("--background", default="a9d3f2"); ap.add_argument("--margin", type=float, default=1.06)
    a = ap.parse_args(a)
    objs = scene(a.glb)
    material(objs, "black" if a.black else "clay" if a.clay else "paint")
    s = bpy.context.scene
    bpy.context.view_layer.update()
    pts = [o.matrix_world @ v.co for o in objs for v in o.data.vertices]
    az, el = math.radians(a.view[0]), math.radians(a.view[1])
    # glTF +X stays +X in Blender, glTF +Z becomes -Y.
    away = Vector((math.sin(az) * math.cos(el), -math.cos(az) * math.cos(el), math.sin(el)))
    q = away.to_track_quat("Z", "Y")
    cam = bpy.data.cameras.new("c"); co = bpy.data.objects.new("c", cam); s.collection.objects.link(co); s.camera = co
    co.rotation_euler = q.to_euler()
    inv = q.inverted(); loc = [inv @ p for p in pts]
    lo = [min(p[i] for p in loc) for i in range(3)]; hi = [max(p[i] for p in loc) for i in range(3)]
    mid = Vector([(lo[i] + hi[i]) / 2 for i in range(3)])
    co.location = q @ Vector((mid.x, mid.y, hi[2] + 10))
    cam.type = "ORTHO"; cam.clip_end = 1000
    asp = a.size[0] / a.size[1]
    cam.ortho_scale = a.ortho or max(hi[0] - lo[0], (hi[1] - lo[1]) * asp) * a.margin
    if asp < 1 and not a.ortho:
        cam.ortho_scale = max((hi[0] - lo[0]) / asp, hi[1] - lo[1]) * a.margin
    c = [int(a.background[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    lin = [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c]
    world(lin, 0.0 if a.black else 1.15 if a.even else 0.75)
    key = q @ Vector((-0.55, 0.75, 0.65)); rim = q @ Vector((0.8, 0.35, -0.75)); fill = q @ Vector((0.7, -0.1, 0.7))
    if a.even:
        light("key", 0.9, away, (1, 1, 1), 90)
    elif not a.black:
        light("key", 2.5, key, (1.0, 0.95, 0.86), 18); light("rim", 2.2, rim, (1.0, 0.86, 0.70), 10); light("fill", 0.5, fill, (0.75, 0.86, 1.0), 40)
    s.render.engine = "CYCLES"; s.cycles.samples = 4 if a.black else a.samples; s.cycles.use_denoising = not a.black
    s.cycles.max_bounces = 4; s.cycles.device = "CPU"
    s.view_settings.view_transform = "Standard"
    s.render.resolution_x, s.render.resolution_y = a.size; s.render.resolution_percentage = 100
    s.render.filepath = a.png; s.render.image_settings.file_format = "PNG"; s.render.image_settings.color_mode = "RGB"; s.render.image_settings.compression = 90
    t = time.time(); bpy.ops.render.render(write_still=True)
    print(f"rendered {a.png} in {time.time() - t:.1f} s")


if __name__ == "__main__":
    main()
