"""Hi-res skin -> light quad mesh, projected back on the form. Head and eyes get more quads by swelling them first."""

import sys, time, multiprocessing as mp, numpy as np
from sdf import *
import body as B

HEAD_C = B.to_body(np.array([2.45, 0, 2.55]))
EYE_W = B.to_body(B.EYE)
LIP = B.to_body(np.array([2.12, 0.55, 2.43]))
SWELL = [(HEAD_C, 0.75, 1.7)]
for s in (1, -1):
    SWELL += [
        (EYE_W * [1, s, 1], 0.36, 1.75),
        (LIP * [1, s, 1], 0.22, 1.45),
        (np.array([1.62, 1.32 * s, 0.2]), 0.50, 1.6),
        (np.array([-0.5, 1.11 * s, 0.2]), 0.44, 1.6),
    ]


def _r(r, R, g):  # slope g inside R, easing to 1 at 2R
    a = np.minimum(r, R) * g
    t = np.clip(r - R, 0, R)
    return a + g * t + (1 - g) * t * t / (2 * R) + np.maximum(r - 2 * R, 0)


def swell(p):
    p = np.array(p, float)
    for c, R, g in SWELL:
        d = p - c
        r = np.linalg.norm(d, axis=1) + 1e-9
        p = c + d * (_r(r, R, g) / r)[:, None]
    return p


def shrink(p):
    p = np.array(p, float)
    for c, R, g in SWELL[::-1]:
        d = p - c
        r = np.linalg.norm(d, axis=1) + 1e-9
        lo, hi = np.zeros(len(r)), r.copy()
        for _ in range(40):
            m = (lo + hi) / 2
            up = _r(m, R, g) < r
            lo = np.where(up, m, lo)
            hi = np.where(up, hi, m)
        p = c + d * ((lo + hi) / 2 / r)[:, None]
    return p


def project(f, p, n=6, cap=0.03):
    p = np.array(p, F)
    for _ in range(n):
        d = f(p)
        g = normal(f, p)
        p = p - (np.clip(d, -cap, cap) * 0.8)[:, None] * g.astype(F)
    return p


def quads(v, f, target, sym=True, seed=1):
    import bpy

    m = bpy.data.meshes.new("q")
    m.from_pydata(v.tolist(), [], f.tolist())
    o = bpy.data.objects.new("q", m)
    bpy.context.scene.collection.objects.link(o)
    import bmesh

    b = bmesh.new()
    b.from_mesh(m)
    bmesh.ops.remove_doubles(b, verts=b.verts, dist=2e-4)
    bmesh.ops.dissolve_degenerate(b, edges=b.edges, dist=1e-5)
    bmesh.ops.triangulate(b, faces=[x for x in b.faces if len(x.verts) > 3])
    bmesh.ops.recalc_face_normals(b, faces=b.faces)
    print(
        "bad edges",
        sum(len(e.link_faces) != 2 and abs(e.verts[0].co.y) > 0.02 for e in b.edges),
        "verts",
        sum(not e.is_manifold for e in b.verts),
        "contig",
        sum(not e.is_contiguous for e in b.edges),
    )
    b.to_mesh(m)
    b.free()
    bpy.context.view_layer.objects.active = o
    o.select_set(True)
    bpy.ops.object.quadriflow_remesh(
        use_mesh_symmetry=False,
        use_preserve_sharp=False,
        use_preserve_boundary=True,
        smooth_normals=False,
        mode="FACES",
        target_faces=target,
        seed=seed,
    )
    m = o.data
    V = np.array([x.co[:] for x in m.vertices])
    Q = [list(x.vertices) for x in m.polygons]
    bpy.data.objects.remove(o)
    return V, Q


def whole(V, Q):
    """Mirror the left half over its open edge on the middle plane and weld. Exact symmetry."""
    cnt = {}
    for q in Q:
        for i in range(len(q)):
            k = tuple(sorted((q[i], q[(i + 1) % len(q)])))
            cnt[k] = cnt.get(k, 0) + 1
    rim = {i for k, n in cnt.items() if n == 1 for i in k}
    print("rim", len(rim), "max |y|", max(abs(V[i, 1]) for i in rim))
    V = V.copy()
    V[list(rim), 1] = 0
    n = len(V)
    other = np.arange(n)
    free = np.array([i for i in range(n) if i not in rim])
    other[free] = n + np.arange(len(free))
    return np.vstack([V, V[free] * [1, -1, 1]]), Q + [[int(other[i]) for i in q[::-1]] for q in Q]


def relax(f, V, Q, n=8, w=0.45):
    from scipy.sparse import coo_matrix

    e = np.concatenate([[(q[i], q[(i + 1) % len(q)]) for i in range(len(q))] for q in Q])
    e = np.unique(np.sort(e, 1), axis=0)
    N = len(V)
    A = coo_matrix((np.ones(len(e) * 2), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), (N, N)).tocsr()
    k = np.asarray(A.sum(1)).ravel()
    for _ in range(n):
        d = (A @ V) / k[:, None] - V
        g = normal(f, V.astype(F))
        d -= g * (d * g).sum(1, keepdims=True)
        mid = np.abs(V[:, 1]) < 1e-9
        V = project(f, V + d * w, 2).astype(float)
        V[mid, 1] = 0
    return V


if __name__ == "__main__":
    target = int(sys.argv[1])
    t = time.time()
    with mp.Pool(4) as pool:
        v, f = surface(B.body, (-3.3, 0, -0.12), (3.3, 2.0, 3.5), 0.02, pool=pool)
    print("skin", len(v), time.time() - t)
    # keep the largest shell
    from scipy.sparse import coo_matrix
    from scipy.sparse.csgraph import connected_components

    n, l = connected_components(
        coo_matrix((np.ones(len(f) * 2), (np.r_[f[:, 0], f[:, 1]], np.r_[f[:, 1], f[:, 2]])), (len(v), len(v)))
    )
    big = np.bincount(l).argmax()
    keep = l == big
    ix = np.cumsum(keep) - 1
    f = ix[f[keep[f[:, 0]]]]
    v = v[keep]
    print("shells", n)
    if len(sys.argv) > 3:
        np.savez(sys.argv[3], v=v, f=f)
    V, Q = quads(swell(v), f, target // 2)
    print("quads", len(Q), time.time() - t)
    if len(Q) > target * 2:
        raise SystemExit("quadriflow refused")
    V = shrink(V)
    V, Q = whole(V, Q)
    mid = V[:, 1] == 0
    V = project(B.body, V).astype(float)
    V[mid, 1] = 0
    V = relax(B.body, V, Q, 4)
    # mend the symmetry
    np.savez(sys.argv[2], V=V, Q=np.array([q if len(q) == 4 else q + [-1] for q in Q]))
    e = {}
    for q in Q:
        for i in range(len(q)):
            k = tuple(sorted((q[i], q[(i + 1) % len(q)])))
            e[k] = e.get(k, 0) + 1
    print(
        "V",
        len(V),
        "open",
        sum(c == 1 for c in e.values()),
        "multi",
        sum(c > 2 for c in e.values()),
        "maxdist",
        np.abs(B.body(V.astype(F))).max(),
        time.time() - t,
    )
