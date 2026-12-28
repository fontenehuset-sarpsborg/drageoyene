"""Classic and Drake with the same light, camera and scale. compare.py drake.glb classic.glb outprefix mode"""

import sys
import bpy, rend
from PIL import Image

a = sys.argv[1:]
mode = a[3]
R = 560
VW = {
    "views": ["front", "side", "back", "top", "q", "q2"],
    "clay": ["front", "side", "back", "top", "q", "q2"],
    "head": [(-35, 5), (0, 3), (-90, 3)],
    "sil": ["side", "front", "q"],
}[mode]
rows = []
for g, h in ((a[0], (2.15, 0, 2.95)), (a[1], (2.4, 0, 2.9))):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=g)
    for o in list(bpy.data.objects):
        if o.name.startswith("Icosphere"):
            bpy.data.objects.remove(o)
    if mode == "sil":
        rend.setup(R, 4, (1, 1, 1))
        bpy.data.worlds[-1].node_tree.nodes["Background"].inputs[1].default_value = 1
        m = bpy.data.materials.new("k")
        m.use_nodes = True
        n = m.node_tree
        e = n.nodes.new("ShaderNodeEmission")
        e.inputs[0].default_value = (0, 0, 0, 1)
        n.links.new(e.outputs[0], n.nodes["Material Output"].inputs[0])
        bpy.context.view_layer.material_override = m
    else:
        rend.setup(R, 24)
    if mode == "clay":
        m = bpy.data.materials.new("clay")
        m.use_nodes = True
        m.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.6, 0.6, 0.6, 1)
        m.node_tree.nodes["Principled BSDF"].inputs["Roughness"].default_value = 0.7
        bpy.context.view_layer.material_override = m
    r = []
    for i, v in enumerate(VW):
        if mode == "head":
            rend.cam(v, h, 2.5)
        else:
            rend.cam(v, (0, 0, 2.1 if v != "top" else 0), 6.5)
        bpy.context.scene.render.filepath = f"/tmp/c_{mode}.png"
        bpy.ops.render.render(write_still=True)
        r.append(Image.open(f"/tmp/c_{mode}.png").convert("RGB"))
    rows.append(r)
if mode == "sil":  # crop to equal width, 65 px, blown up beside
    S = Image.new("RGB", (3 * 330, 2 * 330 + 90), "white")
    for y, r in enumerate(rows):
        for x, im in enumerate(r):
            from PIL import ImageOps

            b = ImageOps.invert(im.convert("L")).getbbox()
            c = im.crop(b)
            s = c.resize((65, round(65 * c.height / c.width)), Image.LANCZOS)
            S.paste(s.resize((s.width * 4, s.height * 4), Image.NEAREST), (x * 330 + 35, y * 330 + 20))
            S.paste(s, (x * 330 + 35 + y * 120, 680))
else:
    n = len(VW)
    S = Image.new("RGB", (R * n, R * 2))
    [S.paste(im, (x * R, y * R)) for y, r in enumerate(rows) for x, im in enumerate(r)]
S.save(f"{a[2]}_{mode}.png")
