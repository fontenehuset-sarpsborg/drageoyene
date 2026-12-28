"""Loose parts from the Tripo split: light shells with closed roots that sink into the body."""

import numpy as np
import light as L, prep
from collections import defaultdict

d = np.load("st.npz")
lab = d["lab"]
VV = d["V"]
TT = d["T"]
C0 = d["c"]


def patch(ks):
    f = TT[np.isin(lab, ks)]
    u, i = np.unique(f, return_inverse=True)
    v, f = VV[u], i.reshape(-1, 3)
    _, a, b = np.unique(np.round(v, 5), axis=0, return_index=True, return_inverse=True)
    v = v[a]
    f = b.ravel()[f]
    f = f[(f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2])]
    from scipy.sparse import coo_matrix
    from scipy.sparse.csgraph import connected_components

    n, l = connected_components(coo_matrix((np.ones(len(f)), (f[:, 0], f[:, 1])), (len(v),) * 2))
    k = np.bincount(l[f[:, 0]]).argmax()
    f = f[l[f[:, 0]] == k]
    u, i = np.unique(f, return_inverse=True)
    return v[u], i.reshape(-1, 3)


def shell(ks, tris, **k):
    for j in range(8):
        m = shell_(ks, tris - 3 * j, **k)
        if L.count(m[1]) == (0, 0):
            break
    return m


def shell_(ks, tris, sink=0.10, k0=None):
    """-> V, faces, t (root to tip, middle to edge)"""
    v, f = patch(ks)
    V, Q = L.decimate(v, f, tris)
    Q = [list(q) for q in Q]
    e = defaultdict(int)
    for q in Q:
        for i in range(3):
            e[q[i], q[(i + 1) % 3]] += 1
    nx = defaultdict(list)
    for a, b in e:
        if (b, a) not in e:
            nx[a].append(b)
    loops = []
    while nx:
        a = next(iter(nx))
        lp = [a]
        while True:
            c = nx[lp[-1]].pop()
            if not nx[lp[-1]]:
                del nx[lp[-1]]
            if c == a or c not in nx:
                break
            lp.append(c)
        loops.append(lp)
    for lp in loops:  # even out ragged cut lines
        if len(lp) > 5:
            for _ in range(6):
                r = V[lp]
                V[lp] = r * 0.5 + 0.25 * (np.roll(r, 1, 0) + np.roll(r, -1, 0))
    loops.sort(key=len)
    root = V[loops[-1]].mean(0)
    inn = -L.nrm(root[None])[0]
    tt = np.linspace(0, 0.9, 91)
    ds = L.val(root + inn * tt[:, None])[0]
    sink = sink + (tt[(ds < 0).argmax()] if (ds < 0).any() else 0) * 1.0 * (sink > 0)
    nv = len(V)
    X = [V]
    own = [np.arange(nv)]
    for j, lp in enumerate(loops):
        if len(lp) < 3:
            continue
        r = V[lp]
        m = r.mean(0)
        big = j == len(loops) - 1
        if big:
            rr = m + (r - m) * 0.86 + inn * sink
            X += [rr, (m + inn * sink * 1.25)[None]]
            b = nv
            c = nv + len(lp)
            nv += len(lp) + 1
            k = len(lp)
            Q += (
                [[lp[(i + 1) % k], lp[i], b + i] for i in range(k)]
                + [[lp[(i + 1) % k], b + i, b + (i + 1) % k] for i in range(k)]
                + [[b + (i + 1) % k, b + i, c] for i in range(k)]
            )
        else:
            X.append(m[None])
            Q += [[lp[(i + 1) % len(lp)], lp[i], nv] for i in range(len(lp))]
            nv += 1
    W = np.concatenate(X)
    ax = np.linalg.svd(v[::7] - v[::7].mean(0), full_matrices=False)[2]
    A = ax[0]
    if ((v - root) @ A).mean() < 0:
        A = -A
    p = (W - root) @ A
    hi = ((v - root) @ A).max()
    lo_ = ((v - root) @ A).min()
    al = (p - lo_) / (hi - lo_)
    s = np.abs((W - v.mean(0)) @ ax[1])
    ac = s / np.abs((v - v.mean(0)) @ ax[1]).max()
    return W, Q, np.c_[al.clip(0, 1), ac.clip(0, 1)]


def mirror(m):
    return m[0] * [1, -1, 1], [q[::-1] for q in m[1]], m[2]


def join(ms):
    V, Q, T, n = [], [], [], 0
    for v, q, t in ms:
        V.append(v)
        T.append(t)
        Q += [[i + n for i in x] for x in q]
        n += len(v)
    return np.concatenate(V), Q, np.concatenate(T)


def area(k):
    return d["ar"][lab == k].sum() / 2


def plates(ks, per=150, lo=36, hi=110):
    return join(
        [
            shell(
                k if isinstance(k, list) else [k],
                int(np.clip(per * area(k[0] if isinstance(k, list) else k) ** 0.5, lo, hi)),
            )
            for k in ks
        ]
    )


def both(ks, n, **k):
    m = [shell([a], n, **k) for a in ks]
    return join(m + [mirror(x) for x in m])


def sets():
    G = prep.G
    return {
        "horn": shell([37], 150, sink=0.12),
        "ear": both([18, 53], 190),
        "flank": both([35], 190),
        "claw": both([41, 47, 49, 61, 50, 54, 59, 68], 40, sink=0.06),
    }


if __name__ == "__main__":
    S = sets()
    np.savez(
        "loose.npz",
        **{k + x: a for k, (v, q, t) in S.items() for x, a in (("_v", v), ("_q", np.array(q)), ("_t", t))},
    )
    for k, (v, q, t) in S.items():
        print(k, len(q), L.count(q))
    import view

    b = np.load("body.npz")
    col = {"horn": (0.85, 0.8, 0.65), "claw": (0.85, 0.8, 0.65), "ear": (0.9, 0.5, 0.05), "tip": (0.7, 0.35, 0.1)}
    view.show(
        [(b["V"], b["Q"], (0.75, 0.3, 0.08))]
        + [(v, q, col.get(k, (0.45, 0.07, 0.04))) for k, (v, q, t) in S.items()],
        "asm.png",
    )
