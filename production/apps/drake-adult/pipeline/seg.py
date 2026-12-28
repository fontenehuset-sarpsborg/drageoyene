import sys
import bpy, numpy as np, rend, mathutils, math, colorsys
from PIL import Image

f, out = sys.argv[1:3]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.fbx(filepath=f)
os = [o for o in bpy.data.objects if o.type == "MESH"]
print("IMGS", [(i.name, i.size[:]) for i in bpy.data.images])
X = mathutils.Matrix.Rotation(math.pi / 2, 4, "Z") @ mathutils.Matrix.Scale(6, 4)
D = {}
for k, o in enumerate(os):
    W = X @ o.matrix_world
    o.parent = None
    o.matrix_world = W
    m = o.data
    M = np.array(W)
    V = np.array([v.co[:] for v in m.vertices]) @ M[:3, :3].T + M[:3, 3]
    m.calc_loop_triangles()
    T = np.zeros(len(m.loop_triangles) * 3, int)
    m.loop_triangles.foreach_get("vertices", T)
    D[f"v{k}"] = V
    D[f"t{k}"] = T.reshape(-1, 3)
    c = colorsys.hsv_to_rgb(k * 0.618 % 1, 0.55 + 0.35 * (k % 2), 0.45 + 0.4 * (k % 3) / 2)
    a = bpy.data.materials.new("x")
    a.use_nodes = True
    a.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (*c, 1)
    a.node_tree.nodes["Principled BSDF"].inputs["Roughness"].default_value = 0.8
    m.materials.clear()
    m.materials.append(a)
    print("PART", k, o.name, len(T) // 3, V.mean(0).round(2), (V.max(0) - V.min(0)).round(2), "uv", len(m.uv_layers))
np.savez(out + ".npz", **D)
rend.setup(640, 8)
ims = []
for i, v in enumerate(
    [
        "side",
        "left",
        "back",
        "top",
        "q",
        ((-90, 3), (1.9, 0, 2.8), 2.6),
        ((0, 3), (1.9, 0, 2.8), 2.6),
        ((180, 50), (0, 0, 2), 6.4),
    ]
):
    if isinstance(v, tuple):
        rend.cam(*v)
    else:
        rend.cam(v, (0, 0, 2 if v != "top" else 0), 6.4)
    bpy.context.scene.render.filepath = f"/tmp/{out}{i}.png"
    bpy.ops.render.render(write_still=True)
    ims.append(Image.open(f"/tmp/{out}{i}.png").convert("RGB"))
s = Image.new("RGB", (2560, 1280))
[s.paste(m, (i % 4 * 640, i // 4 * 640)) for i, m in enumerate(ims)]
s.save(out + ".png")
