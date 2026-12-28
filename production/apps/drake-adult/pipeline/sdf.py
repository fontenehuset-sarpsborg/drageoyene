"""Small signed distance toolkit: soft shapes that melt together, evaluated only near the skin."""

import numpy as np

F = np.float32


def rot(yaw=0, pitch=0, roll=0):
    """Degrees. Yaw about Z, pitch lifts +X, roll about X."""
    a, b, c = np.radians([yaw, -pitch, roll])
    Z = np.array([[np.cos(a), -np.sin(a), 0], [np.sin(a), np.cos(a), 0], [0, 0, 1]])
    Y = np.array([[np.cos(b), 0, np.sin(b)], [0, 1, 0], [-np.sin(b), 0, np.cos(b)]])
    X = np.array([[1, 0, 0], [0, np.cos(c), -np.sin(c)], [0, np.sin(c), np.cos(c)]])
    return (Z @ Y @ X).astype(F)


def ball(p, c, r, m=None):
    q = p - np.asarray(c, F)
    if m is not None:
        q = q @ m
    r = np.asarray(r, F)
    a = q / r
    k0 = np.sqrt((a * a).sum(-1))
    b = a / r
    k1 = np.sqrt((b * b).sum(-1)) + 1e-9
    return k0 * (k0 - 1) / k1


def cone(p, a, b, ra, rb):
    a = np.asarray(a, F)
    b = np.asarray(b, F)
    ba = b - a
    t = np.clip(((p - a) @ ba) / (ba @ ba), 0, 1)
    return np.linalg.norm(p - a - t[:, None] * ba, axis=-1) - (ra + (rb - ra) * t)


def union(a, b, k):
    if k <= 0:
        return np.minimum(a, b)
    h = np.maximum(k - np.abs(a - b), 0) / k
    return np.minimum(a, b) - h * h * h * k / 6


def cut(a, b, k):
    return -union(-a, b, k)


def smooth(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def catmull(pts, n):
    pts = np.asarray(pts, float)
    p = np.vstack([2 * pts[0] - pts[1], pts, 2 * pts[-1] - pts[-2]])
    out = []
    for i in range(1, len(p) - 2):
        for t in np.linspace(0, 1, n, endpoint=False):
            a, b, c, d = p[i - 1 : i + 3]
            out.append(
                0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t**2 + (3 * b - a - 3 * c + d) * t**3)
            )
    return np.array(out + [pts[-1]])


def tube(p, pts, n=6):
    """pts rows: x y z r. Round tube along a curve."""
    c = catmull(pts, n).astype(F)
    d = None
    for i in range(len(c) - 1):
        e = cone(p, c[i, :3], c[i + 1, :3], c[i, 3], c[i + 1, 3])
        d = e if d is None else np.minimum(d, e)
    return d


def _block(args):
    f, o, h, n = args
    g = (
        np.stack(np.meshgrid(*[o[i] + h * np.arange(n) for i in range(3)], indexing="ij"), -1)
        .astype(F)
        .reshape(-1, 3)
    )
    return f(g).reshape(n, n, n)


def surface(f, lo, hi, h, block=16, pool=None):
    """Marching cubes over the skin only. Returns vertices, faces."""
    from skimage.measure import marching_cubes

    lo = np.array(lo, float)
    hi = np.array(hi, float)
    nb = np.ceil((hi - lo) / (h * block)).astype(int)
    vol = np.ones(nb * block, F)
    ix = np.stack(np.meshgrid(*[np.arange(k) for k in nb], indexing="ij"), -1).reshape(-1, 3)
    c = lo + (ix + 0.5) * h * block
    d = f(c.astype(F))
    near = np.abs(d) < h * block * 1.45
    for i in ix[~near & (d < 0)]:
        s = i * block
        vol[s[0] : s[0] + block, s[1] : s[1] + block, s[2] : s[2] + block] = -1
    jobs = [(f, lo + i * h * block, h, block) for i in ix[near]]
    res = pool.map(_block, jobs, chunksize=8) if pool else map(_block, jobs)
    for i, v in zip(ix[near], res):
        s = i * block
        vol[s[0] : s[0] + block, s[1] : s[1] + block, s[2] : s[2] + block] = v
    v, t, _, _ = marching_cubes(vol, 0)
    return v * h + lo, t[:, ::-1]


def normal(f, p, e=0.004):
    n = np.stack([f((p + e * a).astype(F)) - f((p - e * a).astype(F)) for a in np.eye(3)], -1)
    return n / (np.linalg.norm(n, axis=-1, keepdims=True) + 1e-9)
