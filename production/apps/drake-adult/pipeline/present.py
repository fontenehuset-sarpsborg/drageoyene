"""Presentation pictures from the delivered GLB files. present.py <job>"""

import sys, math
import bpy, rend, beauty, numpy as np, os
from PIL import Image

O = "out/"
P = "pres/"
os.makedirs(P, exist_ok=True)


def load(f, at=(0, 0, 0)):
    old = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=O + f + ".glb")
    new = [o for o in bpy.data.objects if o not in old]
    m = []
    for o in new:
        if o.type != "MESH" or o.name.startswith("Icosphere"):
            bpy.data.objects.remove(o)
        else:
            o.location = [a + b for a, b in zip(o.location, at)]
            m.append(o)
    return m


def shot(f):
    bpy.context.scene.render.filepath = P + f
    bpy.ops.render.render(write_still=True)


j = sys.argv[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene
if j.startswith("beauty"):
    n = j.split("-")[1]
    fl = beauty.stage((1600, 1200), 64)
    load("drake-adult-" + n)
    fl.rotation_euler.z = math.radians(140)
    beauty.persp(-40, 8, 15, (0, 0, 1.55), 62)
    shot(j + ".png")
elif j == "lineup":
    fl = beauty.stage((2000, 900), 56)
    fl.rotation_euler.z = math.radians(140)
    r = np.array([math.sin(math.radians(40)), math.cos(math.radians(40))])
    for k, n in enumerate(("glacier", "amber", "thicket")):
        load("drake-adult-" + n, (*(r * (k - 1) * 5.0), 0))
    for l in [o for o in bpy.data.objects if o.type == "LIGHT"]:
        l.data.energy *= 2.2
        l.location *= 1.5
    beauty.persp(-40, 9, 30, (0, 0, 1.5), 68)
    shot("lineup.png")
elif j == "views":
    rend.setup(900, 32)
    load("drake-adult-amber")
    I = []
    for v in ("front", "side", "back", "top"):
        rend.cam(v, (0, 0, 1.75 if v != "top" else 0), 6.7)
        shot("t.png")
        I.append(Image.open(P + "t.png").convert("RGB"))
    s = Image.new("RGB", (1800, 1800))
    [s.paste(x, (i % 2 * 900, i // 2 * 900)) for i, x in enumerate(I)]
    s.save(P + "views.png")
    os.remove(P + "t.png")
elif j == "naked":
    rend.setup(900, 32)
    load("drake-adult-body")
    I = []
    for v in ("q", "side"):
        rend.cam(v, (0, 0, 1.6), 6.6)
        shot("t2.png")
        I.append(Image.open(P + "t2.png").convert("RGB"))
    s = Image.new("RGB", (1800, 900))
    [s.paste(x, (i * 900, 0)) for i, x in enumerate(I)]
    s.save(P + "naked.png")
    os.remove(P + "t2.png")
elif j == "parts":
    import asm3
    from PIL import ImageDraw, ImageFont

    ob = {o.name: o for o in load("drake-adult-parts")}
    rend.setup(300, 16)
    [setattr(o, "hide_render", True) for o in ob.values()]
    no = ["Horn", "Kinnblader", "Krone", "Ryggplater", "Skulder", "Klør", "Halespiss", "Munn"]
    s = Image.new("RGB", (8 * 300, 3 * 300 + 60), (158, 168, 184))
    d = ImageDraw.Draw(s)
    F = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 28)
    for c, k in enumerate(asm3.SLOTS):
        d.text((c * 300 + 150, 30), no[c], fill=(30, 36, 48), anchor="mm", font=F)
        for r, x in enumerate("abc"):
            o = ob.get(f"drake.{k}.{x}")
            if not o:
                continue
            o.hide_render = False
            V = np.array([o.matrix_world @ v.co for v in o.data.vertices])
            lo, hi = V.min(0), V.max(0)
            rend.cam((-42, 20), (lo + hi) / 2, float(np.linalg.norm(hi - lo)) * 0.95)
            shot("t3.png")
            s.paste(Image.open(P + "t3.png").convert("RGB"), (c * 300, 60 + r * 300))
            o.hide_render = True
    s.save(P + "parts.png")
    os.remove(P + "t3.png")
elif j == "turn":
    n = 96
    a, b = int(sys.argv[2]), int(sys.argv[3])
    fl = beauty.stage((960, 720), 20)
    load("drake-adult-amber")
    os.makedirs(P + "f", exist_ok=True)
    s = S
    L = [o for o in bpy.data.objects if o.type == "LIGHT"]
    e = bpy.data.objects.new("rig", None)
    s.collection.objects.link(e)
    for l in L:
        l.parent = e
    fl.parent = e
    fl.rotation_euler.z = math.radians(180)
    s.render.image_settings.file_format = "JPEG"
    s.render.image_settings.quality = 94
    s.render.use_persistent_data = True
    for l in L:
        l.rotation_euler.z += 0
    e0 = math.radians(40)
    for i in range(a, b):
        t = -40 + 360 * i / n
        e.rotation_euler.z = math.radians(t)
        beauty.persp(t, 9, 16, (0, 0, 1.55), 62)
        shot(f"f/{i:03d}.jpg")
