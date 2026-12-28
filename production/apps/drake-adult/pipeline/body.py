"""The adult Drake as one soft form. +X snout, +Z up, ground at 0. |y| is used, so it is symmetrical."""

import numpy as np
from sdf import *

S = 1.27  # head size
H0 = np.array([2.0, 0, 2.6], F)  # pivot in head space
H1 = np.array([1.72, 0, 2.50], F)  # the same point on the body
LOOK = rot(yaw=36, pitch=3)  # columns: gaze, left, up


def to_head(p):
    return ((p - H1) / S + H0).astype(F)


def to_body(q):
    return (np.asarray(q) - H0) * S + H1


def skull(p):
    """Head space, |y| already taken. Without brow, eyes and mouth."""
    d = ball(p, (1.98, 0, 2.72), (0.62, 0.59, 0.47))
    d = union(d, ball(p, (2.42, 0, 2.70), (0.50, 0.29, 0.25), rot(pitch=-14)), 0.22)  # bridge
    d = union(d, ball(p, (2.06, 0.37, 2.42), (0.47, 0.30, 0.37)), 0.24)  # jaw muscle
    d = union(d, ball(p, (2.54, 0, 2.52), (0.50, 0.43, 0.25)), 0.20)  # muzzle
    d = union(d, ball(p, (2.80, 0, 2.57), (0.22, 0.35, 0.205)), 0.16)  # nose
    d = union(d, ball(p, (2.90, 0.17, 2.62), (0.12, 0.13, 0.11)), 0.12)
    d = union(d, ball(p, (2.42, 0, 2.20), (0.62, 0.49, 0.225), rot(pitch=2)), 0.07)  # lower jaw
    d = union(d, ball(p, (2.80, 0, 2.18), (0.20, 0.33, 0.165)), 0.14)  # chin
    d = union(d, ball(p, (2.20, 0.45, 2.47), (0.24, 0.17, 0.13), rot(yaw=-25, pitch=-12)), 0.16)  # cheek
    return d


def _find_eye():
    o = np.array([2.36, 0.40, 2.755], F)
    g = LOOK[:, 0]
    t = np.linspace(-0.6, 0.6, 601, dtype=F)
    d = skull(o + g * t[:, None])
    i = np.where(d < 0)[0]
    return o + g * t[i[-1]]


EYE = _find_eye()
BALL_M = rot(yaw=52, pitch=-1)  # the eye lies along the cheek, the iris is painted to look ahead
BALL_R = np.array([0.17, 0.325, 0.235], F)
BALL_C = EYE + LOOK[:, 0] * 0.012 - BALL_M[:, 0] * 0.17


def eye_space(q):
    return (np.stack([q[:, 0], np.abs(q[:, 1]), q[:, 2]], -1) - EYE) @ LOOK


def almond(e):
    u, v = e[:, 1], e[:, 2]
    t = np.radians(9.0)
    a = u * np.cos(t) + v * np.sin(t)
    b = -u * np.sin(t) + v * np.cos(t)
    return np.maximum(np.hypot(a - 0.01, b + 0.165) - 0.300, np.hypot(a + 0.01, b - 0.13) - 0.285)


def lipline(x, y):
    """Height of the mouth. It dips under the nose and climbs into the cheek."""
    s = np.clip((2.70 - x) / 0.78, 0, 1.1)
    return 2.338 + 0.215 * s**1.9 - 0.035 * np.exp(-((y / 0.14) ** 2)) * smooth(2.65, 2.95, x)


def pad(d, shape, thick, r):
    """A cushion that follows the surface d inside a flat shape."""
    a = np.abs(d) - thick + r
    b = shape + r
    return np.minimum(np.maximum(a, b), 0) + np.hypot(np.maximum(a, 0), np.maximum(b, 0)) - r


def brow_shape(e):
    """Tapered curve above the eye, in the plane across the gaze."""
    q = np.stack([e[:, 1], e[:, 2], np.zeros(len(e), F)], -1).astype(F)
    return tube(
        q,
        [
            (-0.27, 0.09, 0, 0.060),
            (-0.15, 0.185, 0, 0.076),
            (0.04, 0.265, 0, 0.076),
            (0.21, 0.27, 0, 0.054),
            (0.33, 0.225, 0, 0.030),
        ],
        5,
    )


def head(p):
    q = p
    x, y, z = q.T
    k = skull(q)
    e = eye_space(q)
    d = union(k, ball(q, EYE - LOOK[:, 0] * 0.20, (0.225, 0.33, 0.30), LOOK), 0.10)  # lids
    front = np.where(e[:, 0] > -0.42, 0, 1).astype(F)
    d = union(d, pad(d, brow_shape(e) + front, 0.080, 0.066), 0.045)
    d = cut(d, np.maximum(almond(e), -0.13 - 0.35 * e[:, 1] - e[:, 0]), 0.022)
    dz = z - lipline(x, y)
    fade = smooth(1.90, 2.02, x)
    d = d + 0.045 * fade * np.exp(-((dz / 0.040) ** 2))
    slot = np.maximum(np.abs(dz) - 0.028 * smooth(2.12, 2.40, x), 2.12 - x)
    d = cut(d, slot, 0.065)
    d = cut(d, ball(q, (2.42, 0, 2.355), (0.42, 0.34, 0.10)), 0.02)
    d = cut(d, ball(q, (3.005, 0.185, 2.65), (0.07, 0.024, 0.046), rot(yaw=30, pitch=20, roll=-35)), 0.03)
    return d


def trunk(p):
    d = ball(p, (0.90, 0, 1.46), (0.92, 0.98, 0.93))
    d = union(d, ball(p, (-0.05, 0, 1.28), (1.05, 0.84, 0.70)), 0.5)
    d = union(d, ball(p, (-0.90, 0, 1.20), (0.68, 0.72, 0.64)), 0.45)
    d = union(d, ball(p, (0.42, 0, 2.08), (0.80, 0.66, 0.42), rot(pitch=8)), 0.55)
    d = union(d, cone(p, (0.95, 0, 1.95), (1.55, 0, 2.45), 0.82, 0.68), 0.45)
    d = union(
        d,
        tube(
            p,
            [
                (-1.10, 0, 1.20, 0.62),
                (-1.68, 0, 0.98, 0.50),
                (-2.20, 0, 0.86, 0.39),
                (-2.64, 0, 0.96, 0.29),
                (-2.92, 0, 1.27, 0.21),
                (-3.00, 0, 1.62, 0.15),
            ],
        ),
        0.35,
    )
    return d


def front(p):
    f = ball(p, (0.76, 1.02, 1.60), (0.62, 0.53, 0.68), rot(yaw=8, pitch=-12))
    f = union(
        f,
        tube(
            p,
            [(0.76, 1.04, 1.45, 0.46), (0.66, 1.24, 1.02, 0.43), (0.86, 1.31, 0.64, 0.475), (1.06, 1.32, 0.34, 0.41)],
            5,
        ),
        0.10,
    )
    f = union(f, ball(p, (1.18, 1.32, 0.25), (0.50, 0.50, 0.28)), 0.14)
    for o, l in ((-0.315, 0), (0, 0.07), (0.315, 0)):
        t = union(
            ball(p, (1.44 + l, 1.32 + o, 0.26), (0.25, 0.19, 0.245), rot(yaw=o * 40)),
            ball(p, (1.66 + l, 1.32 + o * 1.12, 0.18), (0.21, 0.175, 0.18), rot(yaw=o * 40)),
            0.09,
        )
        f = union(f, t, 0.055)
    return f


def hind(p):
    h = ball(p, (-0.86, 0.80, 1.06), (0.66, 0.46, 0.62), rot(pitch=-28))
    h = union(
        h,
        tube(
            p,
            [
                (-0.76, 0.95, 0.95, 0.42),
                (-0.66, 1.06, 0.70, 0.355),
                (-0.98, 1.09, 0.46, 0.285),
                (-1.08, 1.10, 0.26, 0.27),
            ],
            5,
        ),
        0.12,
    )
    h = union(h, ball(p, (-0.90, 1.11, 0.22), (0.47, 0.385, 0.24)), 0.16)
    for o, l in ((-0.25, 0), (0, 0.06), (0.25, 0)):
        t = union(
            ball(p, (-0.68 + l, 1.11 + o, 0.205), (0.20, 0.155, 0.19), rot(yaw=o * 40)),
            ball(p, (-0.51 + l, 1.11 + o * 1.1, 0.15), (0.18, 0.145, 0.15), rot(yaw=o * 40)),
            0.08,
        )
        h = union(h, t, 0.05)
    return h


def body(P):
    p = np.stack([P[:, 0], np.abs(P[:, 1]), P[:, 2]], -1).astype(F)
    z = p[:, 2]
    d = union(union(trunk(p), front(p), 0.20), hind(p), 0.20)
    d = union(d, head(to_head(p)) * S, 0.28)
    return np.maximum(d, -z)
