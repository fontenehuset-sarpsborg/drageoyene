"""Light meshes + UV + paint -> data for export. Usage: build.py body.npz out.npz [size]"""

import sys, time, numpy as np
import body as B, paint as C
from mesh import swell
from sdf import *


PX, PY = 0.06, 0.10  # margin inside each block


def tris(Q):
    return np.array([t for q in Q for t in ([q[:3], [q[0], q[2], q[3]]] if len(q) == 4 else [q])])


def vnormal(V, T):
    n = np.cross(V[T[:, 1]] - V[T[:, 0]], V[T[:, 2]] - V[T[:, 0]])
    o = np.zeros_like(V)
    for i in range(3):
        np.add.at(o, T[:, i], n)
    return o / (np.linalg.norm(o, axis=1, keepdims=True) + 1e-12)


def eyeball(s, a=20, r=7):
    """Front cap of the eye. Pole towards the gaze."""
    V = [[1, 0, 0]] + [
        [np.cos(b), np.sin(b) * np.cos(t), np.sin(b) * np.sin(t)]
        for b in np.linspace(0, np.radians(98), r + 1)[1:]
        for t in np.linspace(0, 2 * np.pi, a, endpoint=False)
    ]
    q = [[0, 1 + j, 1 + (j + 1) % a] for j in range(a)] + [
        [1 + i * a + j, 1 + (i + 1) * a + j, 1 + (i + 1) * a + (j + 1) % a, 1 + i * a + (j + 1) % a]
        for i in range(r - 1)
        for j in range(a)
    ]
    V.append([-0.45, 0, 0])
    e = 1 + (r - 1) * a
    q += [[e + (j + 1) % a, e + j, len(V) - 1] for j in range(a)]  # closed at the back
    v = B.to_body(np.array(V) * B.BALL_R @ B.BALL_M.T + B.BALL_C)
    if s < 0:
        v = v * [1, -1, 1]
        q = [x[::-1] for x in q]
    return v, q


def raster(uv, T, size, attrs):
    """Interpolates attrs over the UV triangles. Returns mask and maps."""
    A = np.zeros((size, size, attrs.shape[1]), F)
    G = np.zeros((size, size), bool)
    xy = uv * size - 0.5
    for t in T:
        a, b, c = xy[t]
        lo = np.maximum(np.floor(np.minimum(np.minimum(a, b), c)).astype(int), 0)
        hi = np.minimum(np.ceil(np.maximum(np.maximum(a, b), c)).astype(int) + 1, size)
        d = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
        if abs(d) < 1e-12 or (hi <= lo).any():
            continue
        X, Y = np.meshgrid(np.arange(lo[0], hi[0]), np.arange(lo[1], hi[1]))
        w1 = ((X - a[0]) * (c[1] - a[1]) - (Y - a[1]) * (c[0] - a[0])) / d
        w2 = ((b[0] - a[0]) * (Y - a[1]) - (b[1] - a[1]) * (X - a[0])) / d
        w0 = 1 - w1 - w2
        m = (w0 >= -0.02) & (w1 >= -0.02) & (w2 >= -0.02)
        if m.any():
            A[Y[m], X[m]] = np.stack([w0[m], w1[m], w2[m]], -1) @ attrs[t]
            G[Y[m], X[m]] = True
    return G, A


def run(src, out, size=2048):
    import xatlas
    from scipy.ndimage import distance_transform_edt

    t0 = time.time()
    d = np.load(src)
    V = d["V"]
    Q = [[i for i in q if i >= 0] for q in d["Q"].tolist()]
    T = tris(Q)
    N = vnormal(V, T)
    if (N * normal(B.body, V.astype(F))).sum() < 0:
        Q = [q[::-1] for q in Q]
        T = tris(Q)
        N = -N
    S = normal(B.body, V.astype(F), 0.03)
    a = smooth(0.80, 0.95, (S * N).sum(1))[:, None]
    N = N * (1 - a) + S * a
    N /= np.linalg.norm(N, axis=1, keepdims=True)
    groups = [("body", V, Q)] + [("eye", *eyeball(s)) for s in (1, -1)]
    VV, TT, NN, GG, QQ, n = [], [], [], [], [], 0
    for g, (name, v, q) in enumerate(groups):
        t = tris(q)
        VV.append(v)
        NN.append(N if g == 0 else vnormal(v, t))
        TT.append(t + n)
        GG.append(np.full(len(v), g))
        QQ += [[i + n for i in x] for x in q]
        n += len(v)
    V = np.concatenate(VV)
    N = np.concatenate(NN)
    T = np.concatenate(TT)
    G = np.concatenate(GG)
    W = swell(V)
    W[G > 0] = V[G > 0] * 2.6 + np.where(V[G > 0][:, 1:2] > 0, 20, -20)
    # swell() already enlarges the head and the feet, so the face gets more texels
    at = xatlas.Atlas()
    at.add_mesh(W.astype("f4"), T.astype("u4"), N.astype("f4"))
    co = xatlas.ChartOptions()
    co.max_cost = 9.0
    co.normal_seam_weight = 0
    co.max_iterations = 4
    po = xatlas.PackOptions()
    po.padding = 10
    po.resolution = 2048
    po.bruteForce = False
    at.generate(co, po)
    vm, idx, uv = at[0]
    print("charts", at.chart_count, "fill", round(at.utilization, 3), "atlas", at.width, at.height, time.time() - t0)
    V, N, G = V[vm], N[vm], G[vm]
    T = idx.astype(int)
    uv = np.array(uv, float)
    uv[:, 1] *= C.SPLIT * 0.996
    # quads keep their UVs: rebuild from the triangles in the same order
    quads, k = [], 0
    for q in QQ:
        if len(q) == 4:
            a, b = T[k], T[k + 1]
            k += 2
            quads.append([a[0], a[1], a[2], b[2]] if a[0] == b[0] and a[2] == b[1] else None)
        else:
            quads.append(list(T[k]))
            k += 1
    print("quads split by a seam", sum(q is None for q in quads))
    M, A = raster(uv, T, size, np.c_[V, N, G].astype(F))
    print("raster", M.mean(), time.time() - t0)
    p = A[M]
    g = np.rint(p[:, 6])
    n = p[:, 3:6] / (np.linalg.norm(p[:, 3:6], axis=1, keepdims=True) + 1e-9)
    Wt = np.zeros((len(p), 6), F)
    fx = np.zeros((len(p), 3), F)
    sh = np.ones(len(p), F)
    b = np.where(g == 0)[0]
    from concurrent.futures import ProcessPoolExecutor

    with ProcessPoolExecutor(4) as ex:
        ch = np.array_split(b, 32)
        for i, r in zip(ch, ex.map(C.skin, [p[i, :3] for i in ch], [n[i] for i in ch])):
            Wt[i], fx[i], sh[i] = r
    b = np.where(g > 0)[0]
    Wt[b], fx[b], sh[b] = C.eye(B.to_head(p[b, :3]))
    im = np.zeros((size, size, 10), F)
    im[M] = np.c_[Wt, fx, sh]
    ix = distance_transform_edt(~M, return_distances=False, return_indices=True)
    im = im[ix[0], ix[1]]
    # one compact block per kind, side by side, with a wide margin so small versions of the texture don't mix colours
    x = (np.arange(size) + 0.5) / size * len(C.STRIPS)
    i = x.astype(int)
    al = ((x - i - PX) / (1 - 2 * PX)).clip(0, 1).astype(F)
    r0 = int(round(C.SPLIT * size))
    v = (np.arange(r0, size) + 0.5 - r0) / (size - r0)
    for r, ac in enumerate(((v - PY) / (1 - 2 * PY)).clip(0, 1)):
        for k, name in enumerate(C.STRIPS):
            m = i == k
            w, f, s = C.strip(name, al[m], np.full(m.sum(), ac, F))
            im[r0 + r, m] = np.c_[w, f, s]
    np.savez(out, V=V, N=N, G=G, T=T, uv=uv, im=im.astype(np.float16))
    print("done", time.time() - t0)


def part_uv(t, name):
    i = C.STRIPS.index(name)
    return np.c_[
        (i + PX + (1 - 2 * PX) * t[:, 0].clip(0, 1)) / len(C.STRIPS),
        C.SPLIT + (1 - C.SPLIT) * (PY + (1 - 2 * PY) * t[:, 1].clip(0, 1)),
    ]


if __name__ == "__main__":
    run(sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 2048)
