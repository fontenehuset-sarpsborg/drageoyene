"""Colour regions and shade for the light body, read from the Tripo texture and split into six fields that can be recoloured."""

import numpy as np
from PIL import Image
from scipy.spatial import cKDTree
import prep, light as L

Image.MAX_IMAGE_PIXELS = None
F = np.float32


def smooth(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


d = np.load("st.npz")
IM = np.asarray(Image.open("drake-adult-source_basecolor.png").convert("RGB"))
loose = [i for k in ("horn", "claw", "ear", "crown", "ridge", "flank", "tip") for i in prep.G[k]]
m = ~np.isin(d["lab"], loose) & (d["c"][:, 1] > -0.05)
Tm = d["T"][m]
Vm = d["V"]
UVm = d["uv"][m]
LAB = d["lab"][m]
KD = cKDTree(d["c"][m])
LOOSE = cKDTree(d["c"][np.isin(d["lab"], prep.G["crown"] + prep.G["ridge"] + prep.G["flank"])] * [1, 1, 1])


def sample(p):
    """Colour of the original at the closest spot. -> rgb 0..1, distance, label"""
    dd, i = KD.query(p, k=4, workers=4)
    best = np.full(len(p), 9.0)
    C = np.zeros((len(p), 3))
    lab = np.zeros(len(p), int)
    for j in range(4):
        t = Vm[Tm[i[:, j]]]
        a, b, c = t[:, 0], t[:, 1], t[:, 2]
        e1, e2, q = b - a, c - a, p - a
        d11 = (e1 * e1).sum(1)
        d12 = (e1 * e2).sum(1)
        d22 = (e2 * e2).sum(1)
        q1 = (q * e1).sum(1)
        q2 = (q * e2).sum(1)
        de = d11 * d22 - d12**2 + 1e-16
        v = (d22 * q1 - d12 * q2) / de
        w = (d11 * q2 - d12 * q1) / de
        B = np.clip(np.c_[1 - v - w, v, w], 0, 1)
        B /= B.sum(1, keepdims=True)
        D = np.linalg.norm((t * B[:, :, None]).sum(1) - p, axis=1)
        k = D < best
        uv = (UVm[i[:, j]] * B[:, :, None]).sum(1)
        x = uv[:, 0] * 4096 - 0.5
        y = (1 - uv[:, 1]) * 4096 - 0.5
        x0 = np.floor(x).astype(int)
        y0 = np.floor(y).astype(int)
        fx = (x - x0)[:, None]
        fy = (y - y0)[:, None]
        g = lambda X, Y: IM[Y.clip(0, 4095), X.clip(0, 4095)].astype(float)
        c = (g(x0, y0) * (1 - fx) + g(x0 + 1, y0) * fx) * (1 - fy) + (
            g(x0, y0 + 1) * (1 - fx) + g(x0 + 1, y0 + 1) * fx
        ) * fy
        best[k] = D[k]
        C[k] = c[k] / 255
        lab[k] = LAB[i[k, j]]
    return C, best, lab


def occlusion(p, n):
    o = np.zeros(len(p))
    H = np.linspace(0.04, 0.62, 14)
    w = 1.3 - H
    w /= w.sum()
    for h, k in zip(H, w):
        o += k * smooth(0.25, -0.25, L.val(p + n * h)[0] / L.G0 / 0.05)
    return o


from eye3 import EF, OPEN, FLICK, EX, EZ, IR, PR, poly
from sdf import catmull

BC = catmull(
    [
        (2.86, 0, 2.42),
        (2.40, 0, 2.28),
        (2.02, 0, 1.95),
        (1.93, 0, 1.45),
        (1.72, 0, 0.92),
        (1.2, 0, 0.55),
        (0.3, 0, 0.42),
        (-0.6, 0, 0.42),
        (-1.3, 0, 0.52),
    ],
    20,
)[:, [0, 2]]
BS = np.r_[0, np.cumsum(np.linalg.norm(np.diff(BC, axis=0), axis=1))]
BT = cKDTree(BC)
TT = catmull(prep.TAIL, 14)
TK = cKDTree(TT[:, :3])


def skin(p, n):
    p = np.stack([p[:, 0], np.abs(p[:, 1]), p[:, 2]], 1).astype(float)
    C, D, lab = sample(p)
    r, g, b = C.T
    N = len(p)
    eye = np.isin(lab, [74, 76])
    lum = C @ [0.4, 0.45, 0.15]
    gr = g / (r + 1e-3)
    br = b / (r + 1e-3)
    # soft, even borders on the face: read the colour around each spot, not only on it
    fields = lambda c: (lambda b: (b, smooth(0.41, 0.47, c[:, 1] / (c[:, 0] + 1e-3)) * (1 - b)))(
        smooth(0.24, 0.42, c[:, 2] / (c[:, 0] + 1e-3))
    )
    belly, acc = fields(C)
    near = p[:, 0] > 1.35
    if near.any():
        q = p[near]
        m_ = n[near]
        t1 = np.cross(m_, [0.3, 0.1, 0.95])
        t1 /= np.linalg.norm(t1, axis=1, keepdims=True) + 1e-9
        t2 = np.cross(m_, t1)
        B = [belly[near]]
        G_ = [acc[near]]
        for a in np.radians(np.arange(0, 360, 60)):
            b_, a_ = fields(sample(q + 0.045 * (t1 * np.cos(a) + t2 * np.sin(a)))[0])
            B.append(b_)
            G_.append(a_)
        belly[near] = smooth(0.36, 0.64, np.mean(B, 0))
        acc[near] = smooth(0.42, 0.68, np.mean(G_, 0))
    acc = acc * (1 - belly) * (p[:, 0] > 1.4) * (p[:, 2] > 2.3)
    belly *= 1 - smooth(-0.5, -0.8, p[:, 0]) * smooth(-0.85, -0.6, n[:, 2])  # no cream on the rump
    # bare spots under loose plates: back colour, fading out to the sides
    dl = LOOSE.query(p, workers=4)[0]
    hid = smooth(0.03, 0.10, D)
    x, y, z = p.T
    h_ = prep.unhead(p)
    face = smooth(1.75, 1.95, h_[:, 0]) * (h_[:, 2] > 2.45)
    belly *= 1 - (z < 0.62) * (np.abs(y) > 0.62)
    belly *= 1 - hid * (x > -1.6) * (1 - smooth(0.62, 0.45, np.abs(y)) * (z < 1.6))
    acc *= 1 - hid
    # tail: cream below, with one soft even border
    i = TK.query(p, workers=4)[1]
    tn = np.gradient(TT[:, :3], axis=0)[i]
    tn /= np.linalg.norm(tn, axis=1, keepdims=True)
    dn = np.c_[-tn[:, 2], 0 * x, tn[:, 0]]
    lim = 66 * smooth(0.60, 0.22, i / len(TT))
    r_ = p - TT[i, :3]
    ang = np.degrees(np.arctan2(np.abs(y), (r_ * dn).sum(1) * np.where(tn[:, 0] < 0, -1, -1) * -1))
    tail = smooth(-1.0, -1.35, x) * (z < 2.6) * smooth(0.16, 0.08, np.linalg.norm(r_, axis=1) - TT[i, 3])
    tb = smooth(
        lim + 1, lim - 6, np.where((r_ * dn).sum(1) > 0, np.degrees(np.arctan2(np.abs(y), (r_ * dn).sum(1))), 180)
    )
    belly = belly * (1 - tail) + tb * tail
    # back: one clean saddle, the same on both sides
    e = np.interp(
        x,
        [-3.0, -2.6, -1.6, -0.6, 0.4, 1.2, 1.75, 2.1, 2.35, 2.5],
        [-0.2, 0.07, 0.22, 0.42, 0.56, 0.54, 0.46, 0.36, 0.20, -0.2],
    )
    up_ = n[:, 2] * 0.8 + 0.2 - (n[:, 0] > 0.8) * 1.0
    back = (
        smooth(e + 0.035, e - 0.035, np.abs(y))
        * smooth(-0.02, 0.10, up_)
        * smooth(0.95, 1.15, z)
        * (1 - belly)
        * (1 - acc)
        * 0.92
        * (1 - face * smooth(3.45, 3.35, h_[:, 2]))
    )
    W = np.zeros((N, 6))
    W[:, 1] = belly
    W[:, 3] = acc
    W[:, 2] = back
    W[:, 0] = np.clip(1 - W.sum(1), 0, 1)
    ref = np.array([0.445, 0.71, 0.38, 0.56, 0.7, 0.5])
    shade = lum / (W @ ref)
    shade = shade * (1 - np.maximum(hid, tail)) + 0.98 * np.maximum(hid, tail)
    shade = np.clip(shade, 0.35, 1.25)
    fixed = np.zeros((N, 3))
    dk = C.max(1)
    j = BT.query(p[:, [0, 2]], workers=4)[1]
    tg = np.gradient(BC, axis=0)[j]
    tg /= np.linalg.norm(tg, axis=1, keepdims=True)
    k_ = (
        (
            BS[j]
            + np.clip(((p[:, [0, 2]] - BC[j]) * tg).sum(1), -0.04, 0.04)
            + 0.34 * np.clip(np.abs(y) / 0.6, 0, 1.4) ** 1.3
        )
        / 0.37
    ) % 1
    ln = (
        np.exp(-((np.minimum(k_, 1 - k_) * 0.37 / 0.016) ** 2))
        * belly
        * (1 - tail)
        * (1 - face)
        * smooth(2.42, 2.25, z + 0 * x)
        * smooth(0.75, 0.6, np.abs(y))
    )
    shade = shade * (1 - 0.17 * ln) * (1 + belly * (1 - face) * (1 - tail) * 0.07 * (k_ - 0.5))
    # the eye is redrawn crisp, in the shape Tripo gave it
    q = h_ - EF["c"]
    ex, ez, ed = q @ EF["s"], q @ EF["u"], q @ EF["n"]
    on = (np.abs(ex) < 0.36) & (np.abs(ez) < 0.36) & (ed > -0.3)
    disc = on & (np.hypot(ex, ez) < 0.33)
    shade = np.where(disc & (np.hypot((ex + 0.03) / 0.25, (ez - 0.02) / 0.17) < 1.1), np.maximum(shade, 0.86), shade)
    a = np.full(N, 9.0)
    a[on] = poly(OPEN, ex[on], ez[on])
    up = smooth(-0.05, 0.06, ez - 0.10 * ex)
    lid = smooth(0.026 * up + 0.009, 0.018 * up + 0.003, a)
    fl = np.full(N, 9.0)
    fl[on] = poly(FLICK, ex[on], ez[on])
    lid = np.maximum(lid, smooth(0.004, -0.004, fl))
    opn = smooth(0.003, -0.003, a)

    def over(w, col):
        nonlocal fixed
        W[:] = W * (1 - w)[:, None]
        fixed = fixed * (1 - w)[:, None] + np.asarray(col) * w[:, None]
        shade[:] = shade * (1 - w) + w

    over(lid, (0.20, 0.06, 0.05))
    lidsh = smooth(0.0, -0.085, a + 0.05 * (1 - up))
    over(opn, (1.0, 0.965, 0.90))
    fixed *= 1 - (opn * (0.30 * (1 - lidsh)) * up)[:, None]
    u, v = ex - EX, ez - EZ
    r = np.hypot(u, v)
    t = opn * smooth(IR + 0.003, IR - 0.004, r)
    over(t, (0, 0, 0))
    W[:, 5] = t
    fixed *= (1 - t)[:, None]
    ish = np.where(r > IR * 0.86, 0.55, 1.0) * (1 + 0.20 * smooth(0.02, -0.08, v) - 0.30 * smooth(-0.01, 0.09, v))
    shade = shade * (1 - t) + ish * t
    k = opn * smooth(PR + 0.004, PR - 0.004, np.hypot(u * 1.12, v * 0.95))
    over(k, (0.085, 0.03, 0.03))
    W[:, 5] *= 1 - k
    for du, dv, R in ((0.028, 0.036, 0.024), (-0.030, -0.048, 0.011)):
        h = opn * smooth(R + 0.003, R - 0.003, np.hypot(u - du, v - dv))
        over(h, (1.0, 1.0, 1.0))
    eye = disc
    dp = L.depth(p)
    m_ = (h_[:, 0] > 2.2) * (np.abs(h_[:, 2] - prep.lip(h_[:, 0])) < 0.15)
    over(smooth(0.020, 0.050, dp) * m_, (0.42, 0.10, 0.12))
    over(
        0.8 * smooth(0.035, 0.005, np.abs(h_[:, 2] - prep.lip(h_[:, 0]))) * smooth(0.004, 0.02, dp) * m_,
        (0.27, 0.09, 0.07),
    )
    dark = (~eye) * (m_ * (dp > 0.004) < 0.5) * smooth(0.42, 0.30, dk) * (1 - hid)  # lash line, nostril, mouth line
    W *= (1 - dark)[:, None]
    fixed += C * 0.9 * dark[:, None]
    shade = shade * (1 - dark) + dark
    shade = shade * (1 - 0.34 * np.clip(occlusion(p, n) * 1.2, 0, 1))
    return W.astype(F), fixed.astype(F), shade.astype(F)
