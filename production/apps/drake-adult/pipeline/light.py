"""Light, symmetric body from the closed skin. Edges go where the form bends, so lips, lids and toes keep their shape."""

import sys, numpy as np, time
import mesh as M
from scipy.ndimage import map_coordinates

D = np.load("vol.npz")
U = D["u"]
lo = D["lo"]
h = float(D["h"])
GR = np.stack(np.gradient(U, h))
U0 = D["u0"]


def depth(p):
    """How far inside the closed form a spot lies. The mouth pocket is deep, the skin is not."""
    q = ((np.asarray(p, float) - lo) / h).T
    return -map_coordinates(U0, q, order=1) / G0


def val(p):
    q = ((np.asarray(p, float) - lo) / h).T
    return map_coordinates(U, q, order=1), np.stack([map_coordinates(g, q, order=1) for g in GR], 1)


G0 = float(
    np.median(
        np.linalg.norm(
            np.stack([map_coordinates(g, ((np.load("cloud.npz")["c"][::50] - lo) / h).T, order=1) for g in GR]),
            axis=0,
        )
    )
)


def snap(p, n=8):
    p = np.array(p, float)
    for _ in range(n):
        d, g = val(p)
        L = np.linalg.norm(g, axis=1) + 1e-6
        p -= (np.clip(d / L, -0.02, 0.02) / L)[:, None] * g
    return p


def nrm(p):
    g = val(p)[1]
    return g / (np.linalg.norm(g, axis=1, keepdims=True) + 1e-9)


M.SWELL = [(np.array([2.5, 0, 2.88]), 0.92, 1.5), (np.array([2.9, 0, 2.72]), 0.34, 1.35)]
for s in (1, -1):
    M.SWELL += [(np.array([2.59, 0.39 * s, 3.2]), 0.32, 1.6), (np.array([1.45, 1.27 * s, 0.25]), 0.55, 1.15)]


def decimate(v, f, tris, sharp=None):
    import bpy

    m = bpy.data.meshes.new("d")
    m.from_pydata(v.tolist(), [], f.tolist())
    o = bpy.data.objects.new("d", m)
    bpy.context.scene.collection.objects.link(o)
    bpy.context.view_layer.objects.active = o
    o.select_set(True)
    import bmesh

    b = bmesh.new()
    b.from_mesh(m)
    bmesh.ops.remove_doubles(b, verts=b.verts, dist=1e-4)
    bmesh.ops.dissolve_degenerate(b, edges=b.edges, dist=1e-5)
    bmesh.ops.triangulate(b, faces=b.faces)
    b.to_mesh(m)
    n = len(b.faces)
    b.free()
    k = o.modifiers.new("d", "DECIMATE")
    k.ratio = tris / n
    bpy.ops.object.modifier_apply(modifier="d")
    m = o.data
    V = np.array([x.co[:] for x in m.vertices])
    Q = [list(x.vertices) for x in m.polygons]
    bpy.data.objects.remove(o)
    return V, Q


def offplane(V, Q):
    """An inner edge with both ends on the middle plane would be shared by four faces after mirroring. Split it."""
    from collections import defaultdict

    e = defaultdict(list)
    for f, q in enumerate(Q):
        for i in range(3):
            e[tuple(sorted((q[i], q[(i + 1) % 3])))].append(f)
    rim = {i for k, f in e.items() if len(f) == 1 for i in k}
    Q = [list(q) for q in Q]
    V = list(V)
    for (a, b), f in e.items():
        if len(f) == 2 and a in rim and b in rim:
            m = (V[a] + V[b]) / 2
            m[1] = 0.012
            V.append(m)
            n = len(V) - 1
            for k in f:
                q = Q[k]
                i = next(i for i in range(3) if {q[i], q[(i + 1) % 3]} == {a, b})
                x, y, z = q[i], q[(i + 1) % 3], q[(i + 2) % 3]
                Q[k] = [x, n, z]
                Q.append([n, y, z])
    return np.array(V), Q


def count(Q):
    from collections import Counter

    c = Counter(tuple(sorted((q[i], q[(i + 1) % len(q)]))) for q in Q for i in range(len(q)))
    return sum(x == 1 for x in c.values()), sum(x > 2 for x in c.values())


if __name__ == "__main__":
    t = time.time()
    d = np.load("skin.npz")
    v, f = snap(d["v"], 3), d["f"]
    v[np.abs(d["v"][:, 1]) < 1e-9, 1] = 0
    n = int(sys.argv[1]) // 2
    W = M.swell(v)
    for k in range(8):  # a few counts leave a pinched edge; take the first clean one
        V, Q = decimate(W, f, n - 23 * k)
        V = M.shrink(V)
        V, Q = offplane(V, Q)
        V, Q = M.whole(V, Q)
        if count(Q) == (0, 0):
            break
    mid = V[:, 1] == 0
    V = snap(V, 3)
    V[mid, 1] = 0
    print("V", len(V), "tris", len(Q), "open,multi", count(Q), time.time() - t)
    np.savez("body.npz", V=V, Q=np.array(Q), N=nrm(V))
