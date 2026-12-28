"""Two more sets for every slot, made in code on the same body. No paid generation."""

import numpy as np
import parts as P, light as L
from sdf import *

S = np.load("loose.npz")


def f(p):
    v, g = L.val(p)
    return np.clip(v / (np.linalg.norm(g, axis=1) + 0.15), -0.3, 0.3).astype(F)


ray = lambda o, d, far=2.2: P.ray(o, d, f, far)
horn, leaf, both, join, loft = P.horn, P.leaf, P.both, P.join, P.loft


def scale(*a, **k):
    return P.scale(*a, skin=f, **k)


import prep

H = lambda rows: [(*prep.head(r[:3]), r[3] * prep.HK) for r in rows]


def top(x, y=0):
    return ray((x, y, 1.0 if x < 1 else 2.3), (0, 0, 1))


def plate(root, n, along, L_, W_, lift=0.5, curl=0.12, sink=0.12, rows=8, thick=0.56, keel=1.18):
    """Pointed plate with a soft keel, like the ones in the sketch. One closed shell."""
    n = np.asarray(n, float)
    a = np.asarray(along, float)
    a = a - n * (a @ n)
    a /= np.linalg.norm(a)
    s = np.cross(n, a)
    d = a * np.cos(lift) + n * np.sin(lift)
    u = n * np.cos(lift) - a * np.sin(lift)
    V = []
    T = []
    A = np.radians([0, 32, 62, 90, 118, 148, 180, 228, 270, 312])
    t = np.r_[0, np.linspace(0.12, 1, rows - 1)]
    for k in t:
        w = 0.62 + 0.38 * np.sin(np.pi / 2 * k / 0.42) if k < 0.42 else (1 - ((k - 0.42) / 0.58) ** 2.1) * 0.96 + 0.04
        h = (
            thick * W_ * (0.75 + 0.25 * np.sin(np.pi / 2 * min(k / 0.35, 1)))
            if k < 0.35
            else thick * W_ * max((1 - ((k - 0.35) / 0.65) ** 2.3), 0.06)
        )
        c = np.asarray(root) - n * sink * (1 - k) - d * sink * 0.3 + d * k * L_ + u * curl * L_ * k * k
        for th in A:
            y = np.cos(th) * w * W_
            z = np.sin(th) * h * (keel if abs(th - np.pi / 2) < 0.01 else (1.0 if th < np.pi else 0.55))
            V.append(c + s * y + u * z)
            T.append((k, min(1, abs(np.cos(th))) if th <= np.pi else 1.0))
    m = len(A)
    q = [
        [i * m + j, i * m + (j + 1) % m, (i + 1) * m + (j + 1) % m, (i + 1) * m + j]
        for i in range(rows - 1)
        for j in range(m)
    ]
    e = len(V)
    V += [np.mean(V[:m], 0), np.mean(V[-m:], 0) + d * 0.03 * L_]
    T += [(0, 0), (1, 0)]
    q += [[e, (j + 1) % m, j] for j in range(m)] + [[e + 1, e - m + j, e - m + (j + 1) % m] for j in range(m)]
    V = np.array(V)
    f_ = np.array(q[0])
    nn = np.cross(V[f_[1]] - V[f_[0]], V[f_[2]] - V[f_[0]])
    if nn @ (V[f_].mean(0) - V[:m].mean(0)) < 0:
        q = [x[::-1] for x in q]
    return V, q, np.array(T)


# ---- horns
def horn_a():
    return horn(
        H(
            [
                (2.50, 0, 2.93, 0.12),
                (2.63, 0, 2.98, 0.17),
                (2.76, 0, 3.10, 0.148),
                (2.83, 0, 3.24, 0.108),
                (2.84, 0, 3.38, 0.064),
                (2.79, 0, 3.51, 0.014),
            ]
        ),
        14,
        2,
    )


def horn_b():
    return join(
        both(
            horn(
                H(
                    [
                        (1.98, 0.36, 3.42, 0.19),
                        (1.90, 0.58, 3.54, 0.175),
                        (1.88, 0.84, 3.64, 0.145),
                        (2.02, 1.06, 3.80, 0.10),
                        (2.26, 1.14, 4.02, 0.02),
                    ]
                ),
                12,
                2,
                (1, 0, 0),
            )
        )
    )


def horn_c():
    return join(
        both(
            horn(
                H(
                    [
                        (2.60, 0.17, 2.94, 0.115),
                        (2.68, 0.21, 3.08, 0.10),
                        (2.78, 0.24, 3.22, 0.072),
                        (2.82, 0.24, 3.36, 0.014),
                    ]
                ),
                10,
                2,
            )
        )
        + [
            horn(
                H([(2.26, 0, 3.38, 0.16), (2.42, 0, 3.56, 0.135), (2.50, 0, 3.76, 0.092), (2.47, 0, 3.96, 0.015)]),
                10,
                2,
            )
        ]
    )


# ---- cheeks
def ear_a():  # two broad cheek leaves in the shape Tripo drew, turned out so they read from the front
    o = []
    for z, up, l, w in ((3.04, 0.26, 1.18, 0.29), (2.80, -0.16, 0.86, 0.22)):
        p, n = ray(prep.head((1.98, 0.1, z)), (-0.10, 1, up * 0.5))
        o += both(plate(p, n, (-1, 0.55, up), l, w, 0.42, 0.10, sink=0.20, rows=9, thick=0.36))
    return join(o)


def ear_b():
    o = []
    for a, l, w in ((40, 0.56, 0.15), (12, 0.68, 0.17), (-16, 0.56, 0.14)):
        r = np.radians(a)
        p, n = ray(prep.head((1.80, 0.1, 2.86)), (-0.12, np.cos(r), np.sin(r)), 0.95)
        o += both(leaf(p, n, (-1, 0.1, 0.35 * np.sin(r)), l, w, 0.5, 0.55, 0.15, sink=0.22))
    return join(o)


def ear_c():
    p, n = ray(prep.head((1.80, 0.1, 2.95)), (-0.05, 1, 0.12))
    return join(both(plate(p, n, (-1, 0.3, 0.45), 1.10, 0.32, 0.55, 0.18, sink=0.22, thick=0.26)))


# ---- top of the head
def crown_a():
    o = [plate(*top(2.20), (-1, 0, 0.1), 1.0, 0.34, 0.34, 0.14, sink=0.16)]
    for x, y, l, w in ((2.08, 0.29, 0.88, 0.28), (1.82, 0.46, 0.76, 0.26)):
        p, n = top(x, y)
        o += both(plate(p, n * [1, 0.8, 1], (-1, 0.16, 0), l, w, 0.30, 0.12, sink=0.16))
    return join(o)


def crown_b():
    return join(
        [
            plate(*top(x), (-1, 0, 0.1), l, w, 0.62, 0.22, sink=0.16, thick=0.5)
            for x, l, w in ((2.36, 0.46, 0.14), (2.10, 0.78, 0.21))
        ]
    )


# ---- back: one bold row from big to small, with a calmer row on each side
ROW = [
    (1.42, 1.06, 0.46),
    (0.82, 1.16, 0.50),
    (0.20, 1.06, 0.46),
    (-0.36, 0.88, 0.39),
    (-0.86, 0.72, 0.32),
    (-1.32, 0.57, 0.26),
    (-1.74, 0.45, 0.205),
    (-2.12, 0.35, 0.16),
]


def ridge_a():
    o = [plate(*top(x), (-1, 0, 0), l, w, 0.46, 0.14, sink=0.16) for x, l, w in ROW]
    for x, y, l, w in (
        (1.05, 0.50, 0.84, 0.32),
        (0.46, 0.56, 0.84, 0.33),
        (-0.12, 0.52, 0.70, 0.28),
        (-0.62, 0.42, 0.56, 0.225),
    ):
        p, n = top(x, y)
        o += both(plate(p, n, (-1, 0.12, 0), l, w, 0.34, 0.06, sink=0.16))
    return join(o)


def ridge_b():
    o = []
    for i, (x, l, w) in enumerate(ROW):
        y = 0.33 - 0.045 * i if i < 5 else 0
        p, n = top(x, y)
        m = leaf(p, n, (-1, 0, 0), w * 1.7, w * 0.88, 0.62, 0.12, 0, tip=0.45, belly=0.5)
        o += both(m) if y else [m]
    return join(o)


def ridge_c():
    return join(
        [
            plate(
                top(x)[0] - [0, 0, 0.14],
                (0, 1, 0),
                (-0.45, 0, 1),
                l * 0.66 + 0.12,
                w * 0.74,
                0,
                0,
                sink=0,
                thick=0.30,
                keel=1.0,
            )
            for x, l, w in ROW
        ]
    )


def flank_b():
    o = []
    for a, l, w in ((70, 0.66, 0.20), (40, 0.74, 0.22), (12, 0.60, 0.18)):
        r = np.radians(a)
        p, n = ray((0.98, 0.62, 1.80), (0, np.cos(r), np.sin(r)))
        o += both(leaf(p, n, (-1, 0.0, 0.18), l, w, 0.46, 0.55, 0.15, sink=0.18))
    return join(o)


def flank_c():
    o = []
    for a, x, l, w in ((74, 1.00, 0.86, 0.34), (40, 1.10, 0.80, 0.33), (10, 1.16, 0.62, 0.27)):
        r = np.radians(a)
        p, n = ray((x, 0.62, 1.80), (0, np.cos(r), np.sin(r)))
        o += both(plate(p, n, (-1, 0.05, -0.12), l, w, 0.26, 0.02, sink=0.16, thick=0.42))
    return join(o)


def claws(kl, kw):
    v, q, t = S["claw_v"].copy(), S["claw_q"].tolist(), S["claw_t"]
    from scipy.sparse import coo_matrix
    from scipy.sparse.csgraph import connected_components

    Q = np.array(q)
    n, l = connected_components(
        coo_matrix((np.ones(len(Q) * 2), (np.r_[Q[:, 0], Q[:, 1]], np.r_[Q[:, 1], Q[:, 2]])), (len(v),) * 2)
    )
    for k in range(n):
        m = l == k
        if m.sum() < 8:
            continue
        a = t[m, 0]
        r = v[m][a < 0.3].mean(0)
        e = v[m][a > 0.8].mean(0)
        A = e - r
        A[2] = 0
        A /= np.linalg.norm(A)
        d = v[m] - r
        s = d @ A
        side = np.array([-A[1], A[0], 0])
        u = d @ side
        z = v[m][:, 2]
        v[m] = np.c_[
            (r + np.outer(s * np.where(s > 0, kl, 1), A) + np.outer(u * kw, side))[:, :2],
            z * np.where(s > 0, 1 - (0.12 * np.clip(s, 0, 1) if kl > 1 else 0), 1),
        ]
    return v, q, t


# ---- tail tips: a snug sleeve on the taper, then a shape of its own
TC = catmull(prep.TAIL, 10)


def sleeve(i0, i1, grow):
    return [
        (*TC[i, :3], TC[i, 3] + g, TC[i, 3] + g) for i, g in zip(np.linspace(i0, i1, len(grow)).astype(int), grow)
    ]


E = np.array([-3.18, 0, 2.05])


def fin(p):  # curved blade in the plane of the tail
    q = (
        (p - E.astype(F))
        @ np.array([[np.cos(0.10), 0, -np.sin(0.10)], [0, 1, 0], [np.sin(0.10), 0, np.cos(0.10)]], F).T
        / 1.02
    )
    x, y, z = q.T
    edge = np.hypot(x + 0.04, z + 0.22) - 0.98
    side = 0.52 - np.hypot(np.abs(x + 0.02) - 0.70, z - 0.06)
    w = np.maximum(np.maximum(edge, side), 0.02 - z)
    w = np.maximum(w, np.abs(x + 0.02) - 0.64)
    s_ = np.sqrt(np.clip(-w / 0.26, 0, 1))
    d = (
        np.where(
            w < 0,
            np.maximum(np.abs(y) - 0.030 - 0.115 * s_, w),
            np.hypot(np.maximum(w, 0), np.maximum(np.abs(y) - 0.022, 0)),
        )
        * 0.7
    )
    a = [(TC[i] - [*E, 0]) for i in (-26, -20, -14, -8, -3)]
    return (
        union(
            d,
            tube(
                q,
                [(*r[:3], r[3] + g) for r, g in zip(a, (-0.03, 0.012, 0.03, 0.035, 0.02))] + [(0, 0, 0.45, 0.07)],
                3,
            ),
            0.13,
        )
        * 1.02
    )


_fin = []


def tip_a():
    if not _fin:
        v, g = surface(fin, (-4.2, -0.5, 1.0), (-2.4, 0.5, 3.3), 0.022)
        for k in range(8):
            V, Q = L.decimate(v, g, 520 - 5 * k)
            Q = [list(q) for q in Q]
            if L.count(Q) == (0, 0):
                break
        n = normal(fin, V[Q[0]].astype(F)).sum(0)
        if np.cross(V[Q[0][1]] - V[Q[0][0]], V[Q[0][2]] - V[Q[0][0]]) @ n < 0:
            Q = [q[::-1] for q in Q]
        _fin.append(
            (V, Q, np.c_[np.clip((V[:, 2] - 1.55) / 1.45, 0, 1), np.clip(np.abs(V[:, 1]) / 0.12, 0, 1) * 0 + 0.3])
        )
    return _fin[0]


def tip_b():
    c = np.array([-3.10, 0, 2.44])
    o = [
        loft(
            np.array(
                sleeve(-30, -8, (-0.03, 0.015, 0.03, 0.045))
                + [
                    (-3.18, 0, 2.08, 0.20, 0.20),
                    (-3.15, 0, 2.22, 0.31, 0.31),
                    (-3.11, 0, 2.42, 0.37, 0.37),
                    (-3.07, 0, 2.62, 0.30, 0.30),
                    (-3.04, 0, 2.76, 0.12, 0.12),
                ]
            ),
            14,
            (0, 1, 0),
        )
    ]
    for a in (0, 72, 144, 216, 288):
        r = np.radians(a + 36)
        d = np.array([np.cos(r) * 0.96, np.sin(r) * 0.96, 0.25])
        d /= np.linalg.norm(d)
        n = np.cross(d, (0, 0, 1))
        n = np.cross(n, d)
        o.append(leaf(c + d * 0.28, n / np.linalg.norm(n), d, 0.32, 0.14, 0.95, 0, 0.10, sink=0.03, rows=6, tip=0.12))
    n0 = len(o[0][0])
    v, q, t = join(o)
    return (
        v,
        q,
        np.c_[
            np.r_[np.clip((v[:n0, 2] - 1.7) / 0.7, 0, 1), 0.45 + 0.5 * t[n0:, 0]],
            t[:, 1],
            np.r_[np.full(n0, 4), np.full(len(v) - n0, 1)],
        ],
    )


def tip_c():
    o = [
        loft(
            np.array(
                sleeve(-26, -4, (-0.03, 0.015, 0.03, 0.03))
                + [(-3.14, 0, 2.28, 0.10, 0.10), (-3.13, 0, 2.36, 0.03, 0.03)]
            ),
            12,
            (0, 1, 0),
        )
    ]
    for d, l in (((-0.10, 0, 1), 1.05), ((-0.15, 0.80, 0.72), 0.84), ((-0.15, -0.80, 0.72), 0.84)):
        d = np.array(d, float)
        d /= np.linalg.norm(d)
        n = np.array([0.95, 0, 0.2])
        n -= d * (n @ d)
        n /= np.linalg.norm(n)
        o.append(leaf(np.array([-3.19, 0, 2.0]), n, d, l, 0.25, 0.36, 0.0, 0.20, sink=0.02, rows=8, sides=10))
    n0 = len(o[0][0])
    v, q, t = join(o)
    return (
        v,
        q,
        np.c_[
            np.r_[np.clip((v[:n0, 2] - 1.7) / 0.7, 0, 1), t[n0:, 0]],
            t[:, 1],
            np.r_[np.full(n0, 4), np.zeros(len(v) - n0)],
        ],
    )


# ---- mouth: tusks, small teeth and a tongue follow the jaw
def cones(P_):
    return both(horn(H(P_), 6, 1))


def tongue():
    return [
        loft(
            np.array(
                H(
                    [
                        (2.34, 0, 2.80, 0.10),
                        (2.44, 0, 2.80, 0.17),
                        (2.56, 0, 2.745, 0.18),
                        (2.66, 0, 2.70, 0.15),
                        (2.72, 0, 2.68, 0.05),
                    ]
                )
            )[:, [0, 1, 2, 3, 3]]
            * [1, 1, 1, 1, 0.28],
            10,
            (0, 1, 0),
        )
    ]


def teeth():
    return [
        m
        for x, y in ((2.60, 0.27), (2.68, 0.17), (2.725, 0.06))
        for m in cones(
            [(x, y, prep.lip(x) - 0.07, 0.034), (x, y, prep.lip(x) - 0.03, 0.03), (x, y, prep.lip(x) + 0.004, 0.008)]
        )
    ]


TUSK = [
    (2.45, 0.375, 2.80, 0.04),
    (2.475, 0.435, 2.875, 0.045),
    (2.49, 0.455, 2.95, 0.028),
    (2.485, 0.45, 3.005, 0.007),
]


def mouth(tusk):
    a = (cones(TUSK) if tusk else []) + teeth()
    n0 = sum(len(m[0]) for m in a)
    v, q, t = join(a + tongue())
    return v, q, np.c_[t, np.r_[np.full(n0, 3), np.full(len(v) - n0, 5)]]


SETS = {(s, "a"): (lambda s=s: (S[s + "_v"], S[s + "_q"].tolist(), S[s + "_t"])) for s in ("ear", "flank", "claw")}
SETS = {
    **{("horn", k): f_ for k, f_ in zip("abc", (horn_a, horn_b, horn_c))},
    ("ear", "a"): ear_a,
    ("ear", "b"): ear_b,
    ("ear", "c"): ear_c,
    ("crown", "a"): crown_a,
    ("crown", "b"): crown_b,
    ("ridge", "a"): ridge_a,
    ("ridge", "b"): ridge_b,
    ("ridge", "c"): ridge_c,
    ("flank", "a"): SETS["flank", "a"],
    ("flank", "b"): flank_b,
    ("flank", "c"): flank_c,
    ("claw", "a"): SETS["claw", "a"],
    ("claw", "b"): lambda: claws(0.72, 1.08),
    ("claw", "c"): lambda: claws(1.35, 0.95),
    ("tip", "a"): tip_a,
    ("tip", "b"): tip_b,
    ("tip", "c"): tip_c,
    ("mouth", "a"): lambda: mouth(1),
    ("mouth", "b"): lambda: mouth(0),
}
if __name__ == "__main__":
    for k, g in SETS.items():
        v, q, t = g()
        q = [list(x) for x in q]
        print(*k, "tris", sum(len(x) - 2 for x in q), L.count(q), np.isnan(v).any())
