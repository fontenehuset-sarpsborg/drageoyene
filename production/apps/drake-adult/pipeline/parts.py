"""Swappable parts for the adult Drake. Every part is its own closed shell with a root that sits inside the body."""

import numpy as np
from sdf import *
import body as B


def loft(curve, sides=10, wide=None, cap=True):
    """curve rows: x y z width thickness. wide: direction of the width at the root (or per row)."""
    c = np.asarray(curve, float)
    n = len(c)
    T = np.gradient(c[:, :3], axis=0)
    T /= np.linalg.norm(T, axis=1, keepdims=True)
    w = np.asarray(wide if wide is not None else (0, 1, 0), float)
    V = []
    for i in range(n):
        w = w - T[i] * (w @ T[i])
        w /= np.linalg.norm(w)
        u = np.cross(T[i], w)
        a = np.linspace(0, 2 * np.pi, sides, endpoint=False)
        V.append(c[i, :3] + np.outer(np.cos(a) * c[i, 3], w) + np.outer(np.sin(a) * c[i, 4], u))
    al = np.r_[0, np.cumsum(np.linalg.norm(np.diff(c[:, :3], axis=0), axis=1))]
    al /= al[-1]
    uv = np.concatenate([np.c_[np.full(sides, x), np.abs(np.cos(a))] for x in al] + [[[0, 0], [1, 0]]])
    f = [
        [i * sides + j, i * sides + (j + 1) % sides, (i + 1) * sides + (j + 1) % sides, (i + 1) * sides + j]
        for i in range(n - 1)
        for j in range(sides)
    ]
    V = list(np.concatenate(V))
    s = n * sides
    V += [c[0, :3], c[-1, :3] + T[-1] * min(c[-1, 3], c[-1, 4]) * 0.9]
    f += [[s, (j + 1) % sides, j] for j in range(sides)] + [
        [s + 1, s - sides + j, s - sides + (j + 1) % sides] for j in range(sides)
    ]
    return np.array(V), f, uv


def mirror(m):
    v, f, uv = m
    return v * [1, -1, 1], [q[::-1] for q in f], uv


def both(m):
    return [m, mirror(m)]


def ray(o, d, f=B.body, far=3.0):
    """Outermost skin along a ray that starts inside."""
    o = np.asarray(o, F)
    d = np.asarray(d, F)
    d = d / np.linalg.norm(d)
    t = np.linspace(0, far, 1500, dtype=F)
    s = f(o + d * t[:, None])
    i = np.where(s < 0)[0]
    p = (o + d * t[i[-1]])[None]
    return p[0].astype(float), normal(f, p)[0]


def leaf(
    root, n, along, L, W, H=0.33, lift=0.45, curl=0.25, sink=0.12, sides=8, side=None, rows=7, tip=0.05, belly=0.42
):
    """Plump leaf plate. n: skin normal, along: direction it lies in."""
    n = np.asarray(n, float)
    a = np.asarray(along, float)
    a = a - n * (a @ n)
    a /= np.linalg.norm(a)
    d = a * np.cos(lift) + n * np.sin(lift)
    u = n * np.cos(lift) - a * np.sin(lift)
    s = np.cross(n, a) if side is None else np.asarray(side, float)
    t = np.linspace(0, 1, rows)
    c = np.asarray(root) - d * sink * 0.6 - n * sink * 0.55 + np.outer(t * L, d) + np.outer(curl * L * t**2, u)
    prof = np.maximum(
        np.where(
            t < belly,
            0.50 + 0.50 * np.sin(np.pi / 2 * t / belly),
            np.cos(np.pi / 2 * (t - belly) / (1 - belly)) ** 0.8,
        ),
        tip,
    )
    return loft(np.c_[c, W * prof, W * H * np.maximum(prof, tip)], sides, s)


def scale(c, n, down, L, W, thick=0.10, lift=0.05, skin=B.body, rings=5, sides=16, sink=0.05):
    """A shield plate that hugs the skin. c on the skin, down: the way it points. Closed, with a hidden underside."""
    n = np.asarray(n, float)
    a = np.asarray(down, float)
    a = a - n * (a @ n)
    a /= np.linalg.norm(a)
    s = np.cross(n, a)
    th = np.linspace(0, 2 * np.pi, sides, endpoint=False)
    U = np.cos(th)
    U = np.where(U > 0, U**1.0 * (1 + 0.18 * np.maximum(U, 0) ** 6), U * 0.85)
    Q = np.sin(th) * (1 - 0.22 * np.maximum(np.cos(th), 0) ** 2)
    P, off = [], []
    for r in np.linspace(1, 0, rings)[:-1]:
        P.append(np.asarray(c) + np.outer(U * L * r, a) + np.outer(Q * W * r, s))
        off.append(thick * np.sqrt(1 - 0.93 * r**2.6) + lift * (U * r * 0.5 + 0.5))
    P.append(np.asarray(c)[None])
    uv = [np.c_[U * r * 0.5 + 0.5, np.abs(Q) * r] for r in np.linspace(1, 0, rings)[:-1]]
    uv = np.concatenate(uv + [[[0.5, 0]], np.c_[U * 0, U * 0], [[0, 0]]]).clip(0, 1)
    off.append(np.array([thick + lift * 0.5]))
    P = np.concatenate(P)
    off = np.concatenate(off)
    t = np.linspace(0.7, -0.9, 400, dtype=F)
    G = (P[:, None] + n * t[None, :, None]).astype(F)
    D = skin(G.reshape(-1, 3)).reshape(len(P), -1)
    i = (D < 0).argmax(1)
    H = G[np.arange(len(P)), i].astype(float)
    N = normal(skin, H.astype(F))
    N = N * 0.5 + n * 0.5
    N /= np.linalg.norm(N, axis=1, keepdims=True)
    top_ = H + N * off[:, None]
    top_[-1] = top_[-1 - sides : -1].mean(0) + n * thick * 0.06
    V = [top_, H[:sides] - N[:sides] * sink, (H[-1] - n * sink * 2)[None]]
    k = (rings - 1) * sides
    f = [
        [i * sides + j, i * sides + (j + 1) % sides, (i + 1) * sides + (j + 1) % sides, (i + 1) * sides + j]
        for i in range(rings - 2)
        for j in range(sides)
    ]
    f += [[k - sides + j, k - sides + (j + 1) % sides, k] for j in range(sides)]
    f += [[(j + 1) % sides, j, k + 1 + j, k + 1 + (j + 1) % sides] for j in range(sides)] + [
        [k + 1 + (j + 1) % sides, k + 1 + j, k + 1 + sides] for j in range(sides)
    ]
    V = np.concatenate(V)
    q = np.array(f[0])
    nn = np.cross(V[q[1]] - V[q[0]], V[q[2]] - V[q[0]])
    if nn @ (V[q].mean(0) - np.asarray(c) + n * 0.05) < 0:
        f = [x[::-1] for x in f]
    return V, f, uv


def horn(pts, sides=10, n=3, wide=(0, 1, 0), flat=1.0):
    c = catmull(pts, n)
    return loft(np.c_[c[:, :3], c[:, 3], c[:, 3] * flat], sides, wide)


hb = B.to_body


def skin_head(p):
    q = np.stack([p[:, 0], np.abs(p[:, 1]), p[:, 2]], -1).astype(F)
    return B.skull(B.to_head(q)) * B.S


def head_pts(rows):
    r = np.asarray(rows, float)
    return np.c_[hb(r[:, :3]), r[:, 3] * B.S]


# ---------------------------------------------------------------- horns
def horn_a():  # one forward arch on the nose
    return [
        horn(
            head_pts(
                [
                    (2.64, 0, 2.68, 0.205),
                    (2.70, 0, 2.86, 0.172),
                    (2.76, 0, 3.02, 0.128),
                    (2.765, 0, 3.17, 0.080),
                    (2.70, 0, 3.32, 0.020),
                ]
            ),
            12,
            2,
        )
    ]


def horn_b():  # thick cheek wedges, swept out and forward
    return both(
        horn(
            head_pts(
                [
                    (1.92, 0.42, 2.70, 0.16),
                    (1.90, 0.66, 2.76, 0.150),
                    (1.98, 0.88, 2.80, 0.118),
                    (2.16, 1.02, 2.90, 0.078),
                    (2.36, 1.05, 3.05, 0.020),
                ]
            ),
            12,
            2,
            (0, 0, 1),
        )
    )


def horn_c():  # brow guard that turns up like a bull
    return both(
        horn(
            head_pts(
                [
                    (2.02, 0.24, 3.02, 0.17),
                    (1.98, 0.44, 3.16, 0.150),
                    (1.94, 0.68, 3.24, 0.122),
                    (1.98, 0.84, 3.42, 0.084),
                    (2.08, 0.84, 3.64, 0.020),
                ]
            ),
            12,
            2,
            (1, 0, 0),
        )
    )


# ---------------------------------------------------------------- mane (follows the head)
def crown(rows):
    out = []
    for x, L, W, lift in rows:
        p, n = ray(hb((x, 0, 2.6)), (0, 0, 1))
        out.append(leaf(p, n, (-1, 0, 0.1), L, W, 0.50, lift, 0.20, 0.2, rows=8))
    return out


def cheek(rows, **k):
    out = []
    for o, d, L, W in rows:
        p, n = ray(hb(o), d)
        out += both(
            leaf(
                p,
                n,
                (-1, 0.15, k.get("rise", 0.1)),
                L,
                W,
                0.30,
                k.get("lift", 0.55),
                k.get("curl", 0.1),
                side=k.get("side"),
            )
        )
    return out


def mane_a():  # wide cheek brim
    out = []
    for a, L, W, k in ((36, 0.98, 0.20, 0.60), (4, 1.24, 0.25, 0.10), (-30, 0.94, 0.19, -0.50)):
        r = np.radians(a)
        p, n = ray(hb((1.86, 0.10, 2.56)), (-0.10, np.cos(r), np.sin(r)), skin_head)
        out += both(
            leaf(p, n, (-1, 0.1, k), L, W, 0.36, 0.60, 0.10, sink=0.46, side=(0.12, -0.30, 1.0), rows=9, sides=10)
        )
    return out


def mane_b():  # short brush over the jaw
    out = []
    for i, a in enumerate(np.linspace(66, -50, 7)):
        r = np.radians(a)
        p, n = ray(hb((1.72, 0.06, 2.60)), (-0.25, np.cos(r), np.sin(r)), skin_head)
        out += both(leaf(p, n, (-1, 0, 0.25 * np.sin(r)), 0.40 + 0.10 * (i % 2), 0.125, 0.5, 0.75, 0.15))
    return out


def mane_c():  # neck cushion with a middle parting
    out = []
    for k, (x, L, W) in enumerate(((1.92, 0.42, 0.20), (1.62, 0.50, 0.23), (1.30, 0.52, 0.24))):
        for a in (66, 34):
            r = np.radians(a)
            p, n = ray(hb((x, 0, 2.62 - k * 0.06)), (0, np.cos(r), np.sin(r)))
            out += both(leaf(p, n, (-1, 0.25, 0), L, W, 0.42, 0.22, 0.05, belly=0.55))
    return out


# ---------------------------------------------------------------- back
SPINE = [
    (1.06, 0.98, 0.43),
    (0.52, 1.04, 0.46),
    (-0.02, 0.94, 0.42),
    (-0.52, 0.78, 0.35),
    (-0.96, 0.62, 0.28),
    (-1.34, 0.49, 0.225),
    (-1.68, 0.38, 0.18),
]


def top(x, y=0):
    p, n = ray((x, y * 0.5, 1.0), (0, y * 0.5 + 1e-4, 1.8)) if False else ray((x, y, 1.0), (0, 0, 1))
    return p, n


def ridge_a():  # long, low shingles, with side rows over the neck
    out = [leaf(*top(x), (-1, 0, 0), L, W, 0.52, 0.58, 0.16, sink=0.2, rows=8, sides=10) for x, L, W in SPINE]
    for x, y, L, W in (
        (0.98, 0.50, 0.66, 0.27),
        (0.58, 0.56, 0.66, 0.28),
        (0.16, 0.55, 0.58, 0.25),
        (-0.24, 0.48, 0.48, 0.21),
    ):
        p, n = top(x, y)
        out += both(leaf(p, n, (-1, 0.10, 0), L, W, 0.46, 0.42, 0.08, sink=0.2))
    return out


def ridge_b():  # round domes in pairs
    out = []
    for i, (x, L, W) in enumerate(SPINE):
        for y in (0.0,) if i > 3 else (0.38 - 0.04 * i,):
            p, n = top(x, y)
            m = leaf(p, n, (-1, 0, 0), W * 1.75, W * 0.92, 0.62, 0.12, 0.0, tip=0.45, belly=0.5)
            out += [m] if y == 0 else both(m)
    return out


def ridge_c():  # broad bands across the back
    out = []
    for x, L, W in SPINE:
        p, n = top(x)
        w = W * 2.1
        rows = []
        for s in np.linspace(-1, 1, 11):
            q, m = top(x - 0.16 * s * s, s * w * (0.95 if x < 0 else 1))
            rows.append(
                [
                    *(q - m * 0.03 - np.array([0.02, 0, 0])),
                    W * 0.62 * np.sqrt(max(1 - 0.82 * s * s, 0.05)),
                    W * 0.50 * np.sqrt(max(1 - 0.9 * s * s, 0.04)),
                ]
            )
        out.append(loft(rows, 8, (1, 0, 0)))
    return out


# ---------------------------------------------------------------- tail tips, soft shapes in the plane of the tail
ROOT = np.array([-3.0, 0, 1.62])


def tip_a(p):  # broad spade, open towards the front like an axe
    q = (p - ROOT.astype(F)) / 1.35
    x, y, z = q.T
    # an axe blade in x-z: wide curved edge on top, scooped sides
    edge = np.hypot(x + 0.02, z + 0.12) - 1.0
    side = 0.50 - np.hypot(np.abs(x) - 0.68, (z - 0.15) * 1.0)
    w = np.maximum(np.maximum(edge, side), 0.05 - z)
    w = np.maximum(w, np.abs(x) - 0.66)
    s = np.sqrt(np.clip(-w / 0.26, 0, 1))
    d = (
        np.where(
            w < 0,
            np.maximum(np.abs(y) - 0.02 - 0.115 * s, w),
            np.hypot(np.maximum(w, 0), np.maximum(np.abs(y) - 0.02, 0)),
        )
        * 0.7
    )
    return (
        union(d, tube(q, [(0, 0, -0.10, 0.20), (0, 0, 0.12, 0.16), (0, 0, 0.42, 0.11), (0, 0, 0.70, 0.03)]), 0.10)
        * 1.35
    )


def tip_b(p):  # short counterweight with a flat base
    q = p - ROOT.astype(F)
    d = ball(q, (0, 0, 0.34), (0.38, 0.34, 0.33))
    for s in (-1, 1):
        d = union(d, ball(q, (s * 0.26, 0, 0.44), (0.24, 0.27, 0.27)), 0.06)
    d = union(d, ball(q, (0, 0, 0.62), (0.20, 0.30, 0.20)), 0.06)
    return union(d, tube(q, [(0, 0, -0.10, 0.20), (0, 0, 0.10, 0.17)]), 0.08)


def tip_c():  # narrow rake with three soft prongs
    out = []
    for rows in (
        [(0, 0, -0.10, 0.20), (0, 0, 0.12, 0.185), (0, 0, 0.36, 0.165), (0.01, 0, 0.70, 0.125), (0.05, 0, 1.0, 0.06)],
        [
            (0.03, 0, 0.06, 0.10),
            (0.22, 0, 0.20, 0.135),
            (0.42, 0, 0.42, 0.125),
            (0.46, 0, 0.66, 0.095),
            (0.42, 0, 0.86, 0.05),
        ],
        [
            (-0.03, 0, 0.06, 0.10),
            (-0.22, 0, 0.20, 0.135),
            (-0.42, 0, 0.42, 0.125),
            (-0.46, 0, 0.66, 0.095),
            (-0.42, 0, 0.86, 0.05),
        ],
    ):
        r = np.array(rows, float)
        r[:, :3] += ROOT
        m = horn(r, 10, 2)
        z = m[0][:, 2] - ROOT[2]
        out.append((m[0], m[1], np.c_[np.clip((z + 0.1) / 1.1, 0, 1), m[2][:, 1]]))
    return out


# ---------------------------------------------------------------- shoulder
def flank_a():  # rolling shoulder shingles, like a roof over the muscle
    out = []
    for a, x, L, W, t, l in (
        (8, 0.70, 0.36, 0.36, 0.07, 0.03),
        (36, 0.72, 0.38, 0.43, 0.10, 0.06),
        (66, 0.74, 0.36, 0.42, 0.13, 0.08),
    ):
        r = np.radians(a)
        p, n = ray((x, 0.78, 1.52), (0, np.cos(r), np.sin(r)))
        out += both(scale(p, n, (-0.25, 0.4, -1), L, W, t, l))
    return out


def flank_b():  # crest in two layers
    out = []
    for a, x, L, W in (
        (74, 0.98, 0.50, 0.17),
        (74, 0.66, 0.50, 0.17),
        (40, 0.94, 0.46, 0.155),
        (40, 0.64, 0.46, 0.155),
    ):
        r = np.radians(a)
        p, n = ray((x, 0.72, 1.52), (0, np.cos(r), np.sin(r)))
        out += both(leaf(p, n, (-1, 0.1, 0.2), L, W, 0.46, 0.72, 0.15))
    return out


def flank_c():  # one outward guard
    p, n = ray((0.74, 0.78, 1.52), (0, 1, 0.75))
    return both(scale(p, n, (-0.2, 0.4, -1), 0.56, 0.52, 0.16, 0.24))


# ---------------------------------------------------------------- claws
TOES = [(1.44, 0.315 * s, 1.32, 0.07 * (s == 0), 1.12, 0.185, 1.66, 1.0) for s in (-1, 0, 1)] + [
    (-0.68, 0.25 * s, 1.11, 0.06 * (s == 0), 1.10, 0.15, -0.51, 0.84) for s in (-1, 0, 1)
]


def claws(L=0.33, W=0.125, H=0.115, drop=1.0, up=0.0, spread=0):
    out = []
    for _, o, cy, l, m, z, x, s in TOES:
        a = np.radians(o * 40 * (1 + spread))
        d = np.array([np.cos(a), np.sin(a), 0])
        r = np.array([x + l, cy + o * m, z])
        t = np.linspace(0, 1, 6)
        c = r + d * 0.02 + np.outer((t * L * 1.15) * s, d)
        c[:, 2] = z + (0.055 + up * t**2 - drop * (0.055 + z - 0.035) * t**1.6) * 1.0
        k = np.array([0.80, 1, 0.95, 0.76, 0.48, 0.14])
        out += both(loft(np.c_[c, W * s * k, H * s * k], 8, (0, 0, 1) if False else np.cross((0, 0, 1), d)))
    return out


def foot_a():
    return claws(0.25, 0.15, 0.14, 0.72)  # broad shovels


def foot_b():
    return claws(0.20, 0.165, 0.15, 0.55)  # blunt cups


def foot_c():
    return claws(0.36, 0.125, 0.125, 0.55, 0.02, 0.5)  # long steps


def tusks():
    return both(
        horn(
            head_pts(
                [
                    (2.62, 0.335, 2.27, 0.048),
                    (2.635, 0.372, 2.36, 0.044),
                    (2.63, 0.385, 2.435, 0.028),
                    (2.62, 0.38, 2.485, 0.008),
                ]
            ),
            6,
            1,
        )
    )


SETS = {
    "horn": {"a": horn_a, "b": horn_b, "c": horn_c},
    "mane": {"a": mane_a, "b": mane_b, "c": mane_c},
    "ridge": {"a": ridge_a, "b": ridge_b, "c": ridge_c},
    "tip": {"a": tip_a, "b": tip_b, "c": tip_c},
    "flank": {"a": flank_a, "b": flank_b, "c": flank_c},
    "foot": {"a": foot_a, "b": foot_b, "c": foot_c},
}


def crown_a():
    return crown(
        [
            (2.34, 0.40, 0.16, 0.55),
            (2.14, 0.60, 0.22, 0.58),
            (1.90, 0.76, 0.27, 0.60),
            (1.62, 0.82, 0.30, 0.58),
            (1.34, 0.80, 0.31, 0.56),
        ]
    )


SETS["crown"] = {"a": crown_a}


def join(ms):
    V, Fc, T, n = [], [], [], 0
    for v, f, t in ms:
        V.append(v)
        T.append(t)
        Fc += [[i + n for i in q] for q in f]
        n += len(v)
    return np.concatenate(V), Fc, np.concatenate(T)


def tip(fn, faces=420):
    if fn is tip_c:
        return join(fn())
    """Soft tail tip as light quads."""
    import mesh as M

    v, f = surface(fn, (-4.2, 0, 1.2), (-1.9, 0.6, 3.2), 0.02)
    V, Q = M.quads(v, f, faces // 2)
    V, Q = M.whole(V, Q)
    mid = V[:, 1] == 0
    V = M.project(fn, V).astype(float)
    V[mid, 1] = 0
    V = M.relax(fn, V, Q, 3)
    z = V[:, 2]
    t = (z - z.min()) / (z.max() - z.min())
    return V, Q, np.c_[t, np.abs(V[:, 1]) / 0.3]
