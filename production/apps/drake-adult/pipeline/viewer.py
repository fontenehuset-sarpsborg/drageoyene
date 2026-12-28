"""Files for the 3D preview: body and every part with a 'jaw' shape key, no picture inside. Palettes ship as JPEG beside it."""

import bpy, json, shutil, numpy as np, prep
import os

os.makedirs("page", exist_ok=True)
O = "out/"
K = json.load(open(O + "numbers.json"))["scale"]
bpy.ops.wm.read_factory_settings(use_empty=True)
for f in ("drake-adult-body", "drake-adult-parts"):
    bpy.ops.import_scene.gltf(filepath=O + f + ".glb")
ob = []
for o in list(bpy.data.objects):
    if o.type != "MESH" or o.name.startswith("Icosphere"):
        bpy.data.objects.remove(o)
    else:
        ob.append(o)
b = [o for o in ob if "body" in o.name][0]
V = np.load("built3.npz")["V"]
X = np.array([v.co[:] for v in b.data.vertices])
cz = V[:, 2].min()
cx = V[:, 0].min() - X[:, 0].min() / K
c = np.array([cx, 0, cz])
P = prep.head((1.95, 0, 3.0))
print("fit", np.ptp(V, axis=0) * K - np.ptp(X, axis=0))
A = np.radians(20)
for o in ob:
    if o is not b and "mouth" not in o.name:
        continue
    W = np.array([v.co[:] for v in o.data.vertices]) / K + c
    h = prep.unhead(W)
    w = prep.jaw(W) if o is b else prep.jaw(prep.head(np.c_[h[:, :2], np.minimum(h[:, 2], prep.lip(h[:, 0]) - 0.02)]))
    a = A * w
    d = W - P
    N = (
        np.c_[d[:, 0] * np.cos(a) + d[:, 2] * np.sin(a), d[:, 1], -d[:, 0] * np.sin(a) + d[:, 2] * np.cos(a)] + P - c
    ) * K
    o.shape_key_add(name="Basis")
    s = o.shape_key_add(name="jaw")
    s.data.foreach_set("co", N.ravel())
for o in ob:
    for m in o.material_slots:
        for n in list(m.material.node_tree.nodes):
            if n.type == "TEX_IMAGE":
                m.material.node_tree.nodes.remove(n)
bpy.ops.export_scene.gltf(
    filepath="page/drake.glb",
    export_format="GLB",
    export_yup=True,
    export_animations=False,
    export_morph=True,
    export_morph_normal=True,
    export_materials="NONE",
)
for p in ("amber", "glacier", "thicket", "dusk"):
    shutil.copy(O + f"drake-{p}-1024.jpg", f"page/{p}.jpg")
print([o.name for o in ob], os.path.getsize("page/drake.glb"))
