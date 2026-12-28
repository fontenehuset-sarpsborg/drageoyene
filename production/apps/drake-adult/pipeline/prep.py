"""Straighten the Tripo model: undo the small bend along the spine so left and right can be shared."""

import numpy as np
from scipy.interpolate import PchipInterpolator
from scipy.spatial import cKDTree
from scipy.optimize import minimize

G = {
    "horn": [37],
    "claw": [17, 27, 42, 58, 41, 47, 49, 61, 50, 54, 59, 68, 51, 55, 63, 65],
    "ear": [16, 48, 18, 53],
    "eye": [74, 76],
    "crown": [14, 31, 46, 36, 30, 81],
    "ridge": [7, 11, 13, 15, 19, 21, 22, 25, 26, 28, 29, 32, 33, 40, 43, 57, 70, 71, 73, 79, 80],
    "flank": [4, 35, 24, 38, 39, 52],
    "tip": [23],
}
K = [
    (-3.4, -0.27),
    (-2.44, -0.19),
    (-1.36, -0.075),
    (0.0, -0.085),
    (0.8, -0.08),
    (1.4, -0.06),
    (1.91, 0.034),
    (2.19, 0.091),
    (3.1, 0.277),
]


def curve():
    f = PchipInterpolator(*np.array(K).T)
    x = np.linspace(-3.6, 3.3, 1400)
    y = f(np.clip(x, -3.4, 3.1)) + np.where(x > 3.1, (x - 3.1) * 0.2, 0)
    from scipy.ndimage import gaussian_filter1d

    y = gaussian_filter1d(y, 50, mode="nearest")
    return x, y


X, Y = curve()
S = np.r_[0, np.cumsum(np.hypot(np.diff(X), np.diff(Y)))]
S -= np.interp(0, X, S)
TH = np.arctan2(np.gradient(Y), np.gradient(X))
KT = cKDTree(np.c_[X, Y])


def straight(p, n=None):
    _, i = KT.query(p[:, :2], workers=4)
    t = np.c_[np.cos(TH[i]), np.sin(TH[i])]
    d = p[:, :2] - np.c_[X, Y][i]
    o = np.c_[S[i] + (d * t).sum(1), -d[:, 0] * t[:, 1] + d[:, 1] * t[:, 0], p[:, 2]]
    if n is None:
        return o
    return o, np.c_[n[:, 0] * t[:, 0] + n[:, 1] * t[:, 1], -n[:, 0] * t[:, 1] + n[:, 1] * t[:, 0], n[:, 2]]


TAIL = [
    (-0.9, 0, 1.12, 0.50),
    (-1.35, 0, 1.06, 0.47),
    (-1.85, 0, 0.93, 0.40),
    (-2.35, 0, 0.90, 0.325),
    (-2.82, 0, 1.08, 0.25),
    (-3.12, 0, 1.45, 0.19),
    (-3.22, 0, 1.86, 0.145),
    (-3.16, 0, 2.22, 0.085),
]


def sm(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


HC, HK, HT = np.array([2.1, 0, 2.9]), 1.09, np.array([0.35, 0, -0.01])  # head: a little larger, further forward


def shape(p):
    """Art direction on top of the generated form: head clear of the chest, wider stand, stronger hindquarters."""
    p = np.array(p, float)
    q = p.copy()
    x, y, z = p.T
    h = sm(-1.75, -1.2, x) * sm(0.45, -0.15, x) * sm(2.3, 1.5, z)
    k = 1 + 0.17 * h
    q[:, 0] = -0.62 + (x + 0.62) * k
    q[:, 1] = y * k
    q[:, 2] = z * k
    q[:, 1] *= 1 + 0.14 * sm(2.75, 2.0, z) * sm(-1.9, -1.0, x) * sm(0.15, 0.5, np.abs(y))
    w = (sm(1.05, 1.85, x + 0.5 * (z - 2.6)) * sm(1.70, 2.35, z))[:, None]
    return q * (1 - w) + w * (HC + (p - HC) * HK + HT)


def head(p):
    return HC + (np.asarray(p, float) - HC) * HK + HT


def unhead(p):
    return HC + (np.asarray(p, float) - HC - HT) / HK


def lip(x):
    """Height of the mouth line, measured where the Tripo split parted the upper lip from the jaw."""
    return np.interp(
        x,
        [2.20, 2.28, 2.36, 2.46, 2.54, 2.63, 2.72, 2.76, 2.80, 3.0],
        [3.04, 2.975, 2.915, 2.86, 2.80, 2.765, 2.72, 2.70, 2.685, 2.67],
    )


def jaw(p):
    """How much a spot follows the jaw. Zero at the mouth corner, so the lips part in a soft curve instead of tearing."""
    h = unhead(p)
    dz = lip(np.maximum(h[:, 0], 2.29)) - h[:, 2]
    k = sm(0, 0.45, dz)
    return np.where(dz > 0, sm(2.27 - 0.30 * k, 2.62 - 0.27 * k, h[:, 0]) * sm(2.12, 2.40, h[:, 2]), 0)


if __name__ == "__main__":
    d = dict(np.load("faces.npz"))
    c, n = straight(d["c"], d["n"])
    V = straight(d["V"])
    lab = d["lab"]

    def fit(ks, name):
        P = c[np.isin(lab, ks)]
        P = P[np.random.default_rng(0).permutation(len(P))[:5000]]
        t = cKDTree(P)
        m = P.mean(0) * [1, 0, 1]

        def f(a):
            q = np.array([np.sin(a[1]), np.cos(a[1]), 0])
            return np.minimum(t.query(P - 2 * ((P - m) @ q - a[0])[:, None] * q, workers=4)[0], 0.12).mean()

        r = min((minimize(f, [0, w], method="Nelder-Mead") for w in (0, 0.1, -0.1)), key=lambda r: r.fun)
        print(name, "off", r.x[0].round(3), "yaw", np.degrees(r.x[1]).round(1), "res", round(r.fun, 4))
        return r.x

    fit([3], "snout")
    fit([6, 9], "jaw")
    fit([67], "brow")
    fit([12], "chest")
    fit([85], "belly")
    fit([10, 20, 44], "tail")
    a = fit([23], "tip")
    # turn the tail tip straight on its own
    V = shape(V)
    T = d["T"]
    c = V[T].mean(1)
    n = np.cross(V[T[:, 1]] - V[T[:, 0]], V[T[:, 2]] - V[T[:, 0]])
    ar = np.linalg.norm(n, axis=1)
    n /= ar[:, None] + 1e-12
    d.update(c=c, n=n, V=V, ar=ar)
    np.savez("st.npz", **d)
    print(V.min(0), V.max(0))
