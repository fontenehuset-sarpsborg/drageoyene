"""Put a built body and any set of parts into the Blender scene with one shared texture."""

import numpy as np, bpy
import parts as P, paint as C, build as D
from sdf import *

SLOT_STRIP = {
    "horn": "horn",
    "mane": "accent",
    "ridge": "plate",
    "crown": "plate",
    "flank": "plate",
    "foot": "claw",
    "tip": "tip",
    "teeth": "claw",
}
_c = {}


def part(slot, k):
    if (slot, k) not in _c:

        f = f"/tmp/parts_{slot}_{k}.npz"
        g = P.tusks if slot == "teeth" else P.SETS[slot][k]
        V, Q, t = P.tip(g) if slot == "tip" else P.join(g())
        _c[slot, k] = V, Q, D.part_uv(t, SLOT_STRIP[slot])
    return _c[slot, k]


def image(name, a, jpg=None):
    s = a.shape[0]
    im = bpy.data.images.new(name, s, s)
    px = np.ones((s, s, 4), F)
    px[..., :3] = a[::-1]
    im.pixels.foreach_set(px.ravel())
    im.pack()
    return im


def material(name, img, rough=0.8):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    m.use_backface_culling = True
    b = m.node_tree.nodes["Principled BSDF"]
    t = m.node_tree.nodes.new("ShaderNodeTexImage")
    t.image = img
    m.node_tree.links.new(t.outputs[0], b.inputs["Base Color"])
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = 0
    return m


def obj(name, V, F_, uv, mat, N=None):
    m = bpy.data.meshes.new(name)
    m.from_pydata(np.asarray(V).tolist(), [], F_ if isinstance(F_, list) else F_.tolist())
    m.materials.append(mat)
    l = np.array([x.vertex_index for x in m.loops])
    u = m.uv_layers.new(name="UVMap")
    q = np.asarray(uv)[l].copy()
    q[:, 1] = 1 - q[:, 1]
    u.data.foreach_set("uv", q.ravel())
    m.polygons.foreach_set("use_smooth", [True] * len(m.polygons))
    if N is not None:
        m.normals_split_custom_set_from_vertices(np.asarray(N).tolist())
    o = bpy.data.objects.new(name, m)
    bpy.context.scene.collection.objects.link(o)
    return o


def dragon(built, pal, pick, x=0):
    d = np.load(built) if isinstance(built, str) else built
    im = d["im"].astype(F)
    rgb = C.compose(im[..., :6], im[..., 6:9], im[..., 9], C.PALETTES[pal] if isinstance(pal, str) else pal)
    mat = material("drake", image("albedo", rgb))
    os = [obj("body", d["V"], d["T"], d["uv"], mat, d["N"])]
    for s, k in pick.items():
        if k:
            os.append(obj(s + "_" + k, *part(s, k), mat))
    os.append(obj("teeth", *part("teeth", "a"), mat))
    for o in os:
        o.location.x = x
    return os


def pick(s):
    return dict(zip(("horn", "mane", "ridge", "tip", "flank", "foot", "crown"), [None if c == "-" else c for c in s]))
