"""Colour, masks and soft shade, worked out from where a texel sits on the dragon. No baking from pictures."""

import numpy as np
from sdf import *
import body as B

STRIPS = ["plate", "horn", "accent", "claw", "tip", "tongue"]  # shared by every swappable part
SPLIT = 0.875  # body above, strips below
CH = ["main", "belly", "plate", "accent", "horn", "iris"]


def mix(a, b, t):
    return a + (b - a) * t


SP = catmull(
    [
        (1.95, 0, 2.62),
        (1.55, 0, 2.25),
        (1.05, 0, 1.78),
        (0.55, 0, 1.42),
        (-0.1, 0, 1.28),
        (-1.1, 0, 1.2),
        (-1.68, 0, 0.98),
        (-2.2, 0, 0.86),
        (-2.64, 0, 0.96),
        (-2.92, 0, 1.27),
        (-3.0, 0, 1.68),
    ],
    30,
)[:, [0, 2]]
_t = np.gradient(SP, axis=0)
_t /= np.linalg.norm(_t, axis=1, keepdims=True)
VENT = np.c_[-_t[:, 1], _t[:, 0]]
ARC = np.r_[0, np.cumsum(np.linalg.norm(np.diff(SP, axis=0), axis=1))]


_v = catmull(
    [
        (2.1, 0, 2.02),
        (1.78, 0, 1.86),
        (1.80, 0, 1.45),
        (1.66, 0, 1.02),
        (1.25, 0, 0.66),
        (0.75, 0, 0.52),
        (0, 0, 0.58),
        (-0.9, 0, 0.56),
        (-1.6, 0, 0.48),
        (-2.2, 0, 0.47),
        (-2.72, 0, 0.70),
        (-3.08, 0, 1.2),
        (-3.12, 0, 1.68),
    ],
    30,
)[:, [0, 2]]
_va = np.r_[0, np.cumsum(np.linalg.norm(np.diff(_v, axis=0), axis=1))]


def under(p):
    """Length along the belly side, for the plates."""
    from scipy.spatial import cKDTree

    _, i = cKDTree(_v).query(p[:, [0, 2]])
    t = np.gradient(_v, axis=0)[i]
    t /= np.linalg.norm(t, axis=1, keepdims=True)
    return _va[i] + np.clip(((p[:, [0, 2]] - _v[i]) * t).sum(1), -0.03, 0.03)


def spine(p):
    """Length along the spine and angle from the belly side. Averaged over near points, so it never jumps."""
    I = np.arange(0, len(SP), 6)
    q = p[:, None, [0, 2]].astype(F) - SP[I].astype(F)
    d2 = (q * q).sum(-1)
    w = np.exp(-(d2 - d2.min(1, keepdims=True)) / (2 * 0.16**2))
    w /= w.sum(1, keepdims=True)
    d = ((q * VENT[I].astype(F)).sum(-1) * w).sum(1)
    return (ARC[I].astype(F) * w).sum(1), np.degrees(np.arctan2(np.abs(p[:, 1]), d))


def occlusion(p, n):
    o = np.zeros(len(p), F)
    for i, h in enumerate((0.03, 0.08, 0.17, 0.32, 0.55)):
        o += np.clip(h - B.body((p + n * h).astype(F)), 0, None) / h * (0.5, 0.62, 0.55, 0.42, 0.3)[i]
    return np.clip(o / 1.35, 0, 1)


def skin(P, n):
    """-> weights (N, 6), fixed colour (N, 3), shade (N,)"""
    from mesh import project

    R = project(B.body, P, 3)
    n = normal(B.body, R, 0.012).astype(F)  # shade from the true form, regions from the mesh
    p = np.stack([P[:, 0], np.abs(P[:, 1]), P[:, 2]], -1).astype(F)
    N = len(p)
    W = np.zeros((N, 6), F)
    fixed = np.zeros((N, 3), F)
    cover = np.zeros(N, F)
    q = B.to_head(p)
    e = B.eye_space(q)
    x, y, z = q.T
    s, phi = spine(p)
    tr = union(B.trunk(p), B.skull(q) * B.S, 0.28)
    tail = (x < 0) * 0 + (p[:, 0] < -2.5) * smooth(1.12, 1.42, p[:, 2])
    headness = smooth(0.05, -0.02, B.skull(q) * B.S - 0.02) * smooth(1.70, 1.95, x)
    # belly: a bib from the chin to under the tail, with soft plates
    lim = np.interp(s, [0, 0.8, 1.6, 2.6, 3.6, 5.2, 6.2], [84, 66, 50, 52, 52, 56, 54])
    step = 0.34
    c = under(p) - 0.26 * np.clip(np.abs(p[:, 1]) / 0.6, 0, 1.3) ** 1.4
    k = (c / step) % 1
    lim = lim - 3.5 * (np.abs(k - 0.5) * 2) ** 6
    bw = np.degrees(0.018 / np.maximum(np.hypot(p[:, 1], 0.3), 0.2))
    belly = smooth(lim + bw, lim - bw, phi) * smooth(0.05, 0.02, tr)
    dz = z - B.lipline(x, y)
    # lower jaw and a soft patch behind the smile
    jaw = smooth(0.008, -0.008, dz + 0.02 * smooth(2.0, 1.9, x))
    edge = 1.60 + 0.34 * smooth(2.42, 2.02, z) + 0.34 * smooth(2.34, 2.60, z)
    face = smooth(edge, edge + 0.05, x) * smooth(1.93, 2.0, z + 0.10 * (x - 2))
    belly = np.maximum(belly * (1 - face * smooth(-0.012, 0.012, dz)), jaw * face) * (1 - tail)
    lines = (
        (1 - tail) * np.exp(-((np.minimum(k, 1 - k) * step / 0.015) ** 2)) * smooth(lim, lim - 9, phi) * (1 - face)
    )
    # darker back with soft saddle marks
    back = smooth(112, 150, phi + 15 * np.cos(2 * np.pi * s / 0.52)) * (1 - headness) + headness * smooth(
        2.80, 3.12, z + 0.10 * (2.2 - x)
    )
    back *= smooth(0.10, 0, tr) * (1 - tail)
    brow = smooth(0.012, -0.012, B.brow_shape(e)) * (e[:, 0] > -0.40)
    W[:, 2] = 0.62 * back
    W[:, 1] = belly
    W[:, 3] = brow
    W[:, 2] *= (1 - belly) * (1 - brow)
    W[:, 1] *= 1 - brow
    W[:, 0] = 1 - W[:, 1:4].sum(1)

    def over(w, col):
        nonlocal fixed, cover
        w = np.clip(w, 0, 1).astype(F)
        W[:] *= (1 - w)[:, None]
        fixed = fixed * (1 - w)[:, None] + np.asarray(col, F) * w[:, None]
        cover = cover * (1 - w) + w

    a = B.almond(e)
    near = (e[:, 0] > -0.34) & (np.abs(e[:, 1]) < 0.5) & (np.abs(e[:, 2]) < 0.4)
    up = smooth(-0.03, 0.05, e[:, 2] - 0.10 * e[:, 1])
    lash = near * smooth(0.030 * up + 0.010, 0.018 * up + 0.001, a)
    f2 = np.stack([e[:, 1], e[:, 2], 0 * a], -1).astype(F)
    flick = near * smooth(
        0.008, -0.004, tube(f2, [(0.20, 0.045, 0, 0.026), (0.29, 0.035, 0, 0.022), (0.37, 0.075, 0, 0.004)], 4)
    )
    over(np.maximum(lash, flick), (0.17, 0.07, 0.06))
    lip = np.exp(-((dz / 0.013) ** 2)) * smooth(1.90, 1.97, x) * face * (np.abs(dz) < 0.05) * smooth(2.45, 2.2, x)
    over(0.70 * lip, (0.32, 0.10, 0.08))
    ins = smooth(-0.022, -0.075, B.skull(q)) * (np.abs(dz) < 0.13) * (x > 2.08)
    over(ins, (0.30, 0.07, 0.09))
    over(ins * smooth(-0.02, -0.05, dz) * smooth(0.24, 0.19, y), (0.80, 0.33, 0.34))
    nd = ball(q, (3.005, 0.185, 2.65), (0.075, 0.028, 0.048), rot(yaw=30, pitch=20, roll=-35))
    over(smooth(0.020, -0.004, nd), (0.22, 0.07, 0.06))
    o = occlusion(R, n) * (1 - 0.75 * face * np.exp(-((dz / 0.07) ** 2)) * smooth(2.7, 2.4, x))
    shade = 1 - 0.80 * o
    shade *= 1 - 0.24 * lines
    shade *= 1 + 0.05 * np.clip(n[:, 2], -1, 1)
    plate_grad = (k - 0.5) * 0.06 * belly * (1 - face)
    shade *= 1 - plate_grad
    shade *= mix(0.93, 1.0, smooth(0, 0.7, p[:, 2]))
    return W, fixed, shade.astype(F)


def eye(P):
    """P in head space. The iris looks forward, not along the socket."""
    e = B.eye_space(P)
    N = len(P)
    W = np.zeros((N, 6), F)
    side = np.sign(P[:, 1])
    u = e[:, 1] + 0.045
    v = e[:, 2] + 0.004
    r = np.hypot(u, v)
    white = np.tile(np.array([1.0, 0.965, 0.89], F), (N, 1)) * mix(
        np.ones(3, F), np.array([0.72, 0.60, 0.56], F), smooth(-0.02, 0.16, e[:, 2])[:, None]
    )
    t = smooth(0.162, 0.154, r)
    W[:, 5] = t
    col = white * (1 - t)[:, None]
    sh = (
        mix(1.0, 1.35, smooth(0.03, -0.12, v))
        * mix(0.55, 1, smooth(0.162, 0.136, r))
        * mix(1, 0.75, smooth(0.0, 0.13, e[:, 2]))
    )
    pup = smooth(0.090, 0.082, np.hypot(u * 1.12, v * 0.95))
    W[:, 5] *= 1 - pup
    col = col * (1 - pup)[:, None] + np.array([0.09, 0.035, 0.03], F) * pup[:, None]
    for du, dv, R in ((0.045, 0.060, 0.036), (-0.040, -0.058, 0.017)):
        h = smooth(R, R * 0.8, np.hypot(u - du * side, v - dv))
        W[:, 5] *= 1 - h
        col = col * (1 - h)[:, None] + h[:, None]
    return W, col, sh.astype(F)


def strip(name, al, ac):
    """al: root to tip, ac: middle to edge."""
    N = len(al)
    W = np.zeros((N, 6), F)
    col = np.zeros((N, 3), F)
    sh = mix(0.70, 1.0, smooth(0, 0.34, al))
    if name == "plate":
        W[:, 2] = 1
        t = 0.30 * smooth(0.45, 1, al)
        W[:, 0] = t
        W[:, 2] -= t
        sh = (
            mix(0.60, 1.0, smooth(0.05, 0.55, al))
            * (1 + 0.12 * np.exp(-((ac / 0.16) ** 2)) * smooth(0.1, 0.5, al))
            * mix(1, 0.90, smooth(0.6, 1, ac))
        )
    elif name == "accent":
        W[:, 3] = 1
        t = 0.38 * smooth(0.35, 0.0, al)
        W[:, 0] = t
        W[:, 3] -= t
        sh = mix(0.72, 1.03, smooth(0, 0.45, al)) * (1 + 0.06 * np.exp(-((ac / 0.2) ** 2)))
    elif name in ("horn", "claw"):
        W[:, 4] = 1
        k = mix(0.70, 1.0, smooth(0, 0.42, al))
        sh = k * (1.03 if name == "horn" else 1.0)
        if name == "horn":
            for c in (0.17, 0.30, 0.43):
                sh = sh * (1 - 0.13 * np.exp(-(((al - c - 0.02 * ac) / 0.016) ** 2)))
    elif name == "tongue":
        col[:] = (0.86, 0.34, 0.36)
        sh = mix(0.7, 1.05, smooth(0, 0.5, al))
    else:  # starts as skin so the join disappears
        t = 0.75 * smooth(0.45, 0.95, al + 0.06 * ac)
        W[:, 0] = 1 - t
        W[:, 2] = t * 0.6
        W[:, 3] = t * 0.4
        sh = mix(0.97, 1.02, t)
    return W, col, sh.astype(F)


TINT = np.array([0.62, 0.36, 0.30], F)
PALETTES = {
    # main, belly, plate, accent, horn, iris
    "amber": ["#ee7a1c", "#fbd08e", "#a8301f", "#ffab28", "#f9dfae", "#f0920c"],
    "glacier": ["#2f9fd8", "#e6f6f4", "#1f4f9e", "#7fe3ea", "#e6ead9", "#ffc53d"],
    "thicket": ["#6aa832", "#f6ecb6", "#2c6b3a", "#e2c63a", "#ead9b0", "#ff9b2e"],
    "dusk": ["#7a4bc4", "#f5dcd6", "#3b2370", "#ff8fae", "#f3e6e6", "#6fe0c8"],
}


def rgb(h):
    return np.array([int(h[i : i + 2], 16) / 255 for i in (1, 3, 5)], F)


def compose(W, fixed, shade, pal):
    C = np.stack([rgb(c) for c in pal])
    w = W.sum(-1, keepdims=True)
    base = W @ C + fixed
    s = np.clip(shade, 0, 1.4)[..., None]
    dark = TINT + (1 - TINT) * np.minimum(s, 1)
    return np.clip(base * dark * np.maximum(s, 1), 0, 1)
