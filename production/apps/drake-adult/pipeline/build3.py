"""Light body + loose parts + paint -> one data file, same layout as the first build. build3.py out.npz [size]"""

import sys, numpy as np, time
import build as D0, paint as C, paint3 as P3, light as L
from sdf import F
from scipy.ndimage import distance_transform_edt


def run(out, size=1024):
    import xatlas

    t0 = time.time()
    b = np.load("body.npz")
    V, Q = b["V"], b["Q"]
    half = V[Q][:, :, 1].mean(1) > 0
    T = Q[half]
    W = L.M.swell(V) * 1.0
    u, i = np.unique(T, return_inverse=True)
    T1 = i.reshape(-1, 3)
    V1 = V[u]
    N1 = L.nrm(V1)
    N1[np.abs(V1[:, 1]) < 1e-9, 1] = 0
    N1 /= np.linalg.norm(N1, axis=1, keepdims=True)
    W1 = W[u]
    # the eye gets one island of its own, larger than the rest, so eyes can be redrawn or swapped
    ec = P3.d["c"][np.isin(P3.d["lab"], [74, 76]) & (P3.d["c"][:, 1] > 0)].mean(0)
    print("eye", ec)
    near = np.linalg.norm(V1 - ec, axis=1) < 0.39
    fe = near[T1].all(1)
    parts = []

    def sub(f):
        a, c = np.unique(f, return_inverse=True)
        return a, c.reshape(-1, 3)

    at = xatlas.Atlas()
    SB = [sub(T1[~fe]), sub(T1[fe])]
    for (a, f), k in zip(SB, (1.0, 1.5)):
        at.add_mesh((W1[a] * k).astype("f4"), f.astype("u4"), N1[a].astype("f4"))
    co = xatlas.ChartOptions()
    co.max_cost = 16.0
    co.normal_deviation_weight = 1.0
    co.roundness_weight = 0.02
    co.straightness_weight = 4.0
    co.normal_seam_weight = 0
    co.max_iterations = 6
    po = xatlas.PackOptions()
    po.padding = 6
    po.resolution = 1024
    po.bruteForce = True
    at.generate(co, po)
    w, h = at.width, at.height
    M0 = [at[0], at[1]]
    vm = np.r_[SB[0][0][M0[0][0]], SB[1][0][M0[1][0]]]
    idx = np.r_[M0[0][1], M0[1][1] + len(M0[0][0])]
    uv = np.r_[M0[0][2], M0[1][2]]
    uv = np.array(uv, float)
    print("charts", at.chart_count, "fill", round(at.utilization, 3), w, h, time.time() - t0)
    T1 = idx.astype(int)
    V1 = V1[vm]
    N1 = N1[vm]
    uv = uv * [1, C.SPLIT * 0.996]
    G, A = D0.raster(uv, T1, size, np.c_[V1, N1].astype(F))
    p = A[G]
    n = p[:, 3:] / (np.linalg.norm(p[:, 3:], axis=1, keepdims=True) + 1e-9)
    p = L.snap(p[:, :3], 2)
    Wt, fx, sh = P3.skin(p, n)
    im = np.zeros((size, size, 10), F)
    im[G] = np.c_[Wt, fx, sh]
    ix = distance_transform_edt(~G, return_distances=False, return_indices=True)
    im = im[ix[0], ix[1]]
    r0 = int(round(C.SPLIT * size))
    x = (np.arange(size) + 0.5) / size * len(C.STRIPS)
    i = x.astype(int)
    al = ((x - i - D0.PX) / (1 - 2 * D0.PX)).clip(0, 1).astype(F)
    v = (np.arange(r0, size) + 0.5 - r0) / (size - r0)
    for r, ac in enumerate(((v - D0.PY) / (1 - 2 * D0.PY)).clip(0, 1)):
        for k, name in enumerate(C.STRIPS):
            m = i == k
            w_, f_, s_ = C.strip(name, al[m], np.full(m.sum(), ac, F))
            im[r0 + r, m] = np.c_[w_, f_, s_]
    # the other half uses the same texture area
    k = len(V1)
    V2 = np.r_[V1, V1 * [1, -1, 1]]
    N2 = np.r_[N1, N1 * [1, -1, 1]]
    T2 = np.r_[T1, T1[:, ::-1] + k]
    np.savez(out, V=V2, N=N2, T=T2, uv=np.r_[uv, uv], im=im.astype(np.float16), G=np.zeros(len(V2)))
    print("tris", len(T2), "verts", len(V2), time.time() - t0)


if __name__ == "__main__":
    run(sys.argv[1], int(sys.argv[2]) if len(sys.argv) > 2 else 1024)
