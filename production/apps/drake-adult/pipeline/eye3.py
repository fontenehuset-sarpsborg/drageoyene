"""The outline of the eye in its own flat frame. Used to shape the skin under it and to paint it."""

import numpy as np

EF = {
    "c": np.array([2.2962, 0.353096, 3.205056]),
    "n": np.array([0.705897, 0.697539, 0.123078]),
    "s": np.array([-0.702883, 0.711305, 0.0]),
    "u": np.array([-0.087546, -0.086509, 0.992397]),
}  # centre, outward, sideways and up, measured on the eye pieces from Tripo
px = lambda P: np.array([((x - 250) / 500 * 0.72, -(y - 250) / 500 * 0.72) for x, y in P])


def spline(P, n=12):
    P = np.asarray(P)
    k = len(P)
    o = []
    for i in range(k):
        a, b, c, d_ = P[i - 1], P[i], P[(i + 1) % k], P[(i + 2) % k]
        for t in np.linspace(0, 1, n, endpoint=False):
            o.append(
                0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d_) * t * t + (3 * b - a - 3 * c + d_) * t**3)
            )
    return np.array(o)


OPEN = spline(
    px(
        [
            (108, 270),
            (122, 310),
            (165, 335),
            (225, 334),
            (290, 306),
            (338, 264),
            (352, 210),
            (300, 180),
            (215, 174),
            (150, 205),
        ]
    )
)
FLICK = px([(330, 170), (400, 168), (352, 232)])
((EX, EZ),) = px([(186, 240)])
IR, PR = 0.115, 0.070


def poly(P, x, y):
    """Signed distance to a closed outline, negative inside."""
    a = P
    b = np.roll(P, -1, 0)
    q = np.c_[x, y][:, None] - a
    e = b - a
    t = np.clip((q * e).sum(-1) / (e * e).sum(-1), 0, 1)
    d = np.linalg.norm(q - t[..., None] * e, axis=-1).min(1)
    Y = y[:, None]
    c = (a[:, 1] > Y) != (b[:, 1] > Y)
    xi = a[:, 0] + (Y - a[:, 1]) * (b[:, 0] - a[:, 0]) / np.where(
        np.abs(b[:, 1] - a[:, 1]) < 1e-12, 1e-12, b[:, 1] - a[:, 1]
    )
    ins = (c & (x[:, None] < xi)).sum(1) % 2 == 1
    return np.where(ins, -d, d)
