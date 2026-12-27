"""Parametric horn kernel. Needs only numpy, so it runs with or without Blender.

Local frame of every horn (same axes as the dragon files): the root centre is
the origin, +Y is the way the horn leaves the skull, +X is towards the snout
and +Z is towards the dragon's right. A recipe describes the right horn; the
left one is its mirror image. Lengths are in head widths. Angles are degrees.
"""
import copy
import math

import numpy as np

from .coats import ONE_LINE

FINE = 256  # samples used to integrate the centreline
SINK = 0.75  # the horn continues this many root radii into the skull

DEFAULTS = dict(
    length=1.0,      # arc length of the centreline
    radius=0.17,     # root radius
    aspect=1.0,      # sideways thickness relative to front-to-back thickness
    taper=1.0,       # 1 = cone, above 1 = stays thick longer, below 1 = thins early
    tip=0.10,        # tip radius as a share of the root radius
    flare=0.12,      # widening where the horn meets the skull
    shoulder=0.0,    # above 0: nearly straight sides up to here, then a plain point (crystals)
    swell=0.0,       # belly in the middle
    bend=0.0,        # total backward turn
    bias=0.0,        # -1 turns near the root, +1 turns near the tip
    wave=0.0,        # first turns back, then the same amount forward again
    hook=0.0,        # extra turn in the last part, negative lifts the tip
    splay=0.0,       # total outward turn
    turns=0.0,       # windings of a coil or screw
    pitch=0.0,       # 0 = flat coil, 90 = straight. Between them it climbs
    tighten=0.0,     # 0 = even windings, towards 1 = winds tighter at the tip
    phase=0.0,       # direction the first winding leans, 0 back, 90 outward
    upright=0.0,     # 1 = aim root-to-tip straight along +Y
    twist=0.0,       # turns of the cross section around the centreline
    flutes=0,        # lengthwise grooves
    flute=0.0,       # their depth
    facets=0,        # flat sides
    facet=0.0,       # 0 round, 1 flat
    keel=0.0,        # raised edge along the front
    ridges=0,        # cross ridges
    ridge=0.0,       # their height as a share of the radius
    step=0.0,        # 0 = soft waves, 1 = stacked segments
    front=0.0,       # 1 = ridges only on the front
    ridge_end=0.8,   # where the ridges stop
    branches=(),     # see BRANCH
    rings=(),        # see RING
    coat="ivory",
)
BRANCH = dict(at=0.5, az=0.0, angle=45.0, length=0.45, radius=0.72, bend=20.0,
              taper=1.0, tip=0.14, shoulder=0.0, fillet=0.45)
RING = dict(at=0.35, width=0.34, height=0.14, round=0.5, coat="brass")

# Tested ranges. The kernel refuses values outside them.
RANGES = dict(
    length=(0.08, 4), radius=(0.03, 0.6), aspect=(0.3, 2.2), taper=(0.5, 3), tip=(0.02, 0.6),
    flare=(0, 0.6), shoulder=(0, 0.92), swell=(-0.3, 0.5), bend=(-200, 260), bias=(-1, 1), wave=(-120, 120),
    hook=(-120, 160), splay=(-90, 120), turns=(0, 4), pitch=(0, 88), tighten=(0, 0.92),
    phase=(-180, 180), upright=(0, 1), twist=(-3, 3), flutes=(0, 8), flute=(0, 0.35),
    facets=(0, 8), facet=(0, 1), keel=(0, 0.6), ridges=(0, 24), ridge=(0, 0.35), step=(0, 1),
    front=(0, 1), ridge_end=(0.2, 0.97))
BRANCH_RANGES = dict(at=(0.08, 0.9), az=(-360, 360), angle=(20, 100), length=(0.05, 1.5),
                     radius=(0.3, 0.92), bend=(-120, 120), taper=(0.5, 3), tip=(0.02, 0.6),
                     shoulder=(0, 0.92), fillet=(0.1, 1.2))
RING_RANGES = dict(at=(0.03, 0.92), width=(0.08, 1.2), height=(0.03, 0.4), round=(0, 1))


def _check(values, ranges, what):
    for key, (low, high) in ranges.items():
        v = values[key]
        if isinstance(v, bool) or not isinstance(v, (int, float)) or not math.isfinite(v) or not low <= v <= high:
            raise ValueError(f"{what}: {key}={v!r} must be a number from {low} to {high}")


def complete(recipe):
    """Fill in defaults and refuse unknown names or values outside RANGES."""
    out = copy.deepcopy(DEFAULTS)
    given = {k: v for k, v in recipe.items() if k not in ("id", "name", "family", "about", "ages")}
    unknown = set(given) - set(DEFAULTS)
    if unknown:
        raise ValueError(f"unknown parameter: {sorted(unknown)}")
    out.update(copy.deepcopy(given))
    _check(out, RANGES, "horn")
    for key, base, ranges in (("branches", BRANCH, BRANCH_RANGES), ("rings", RING, RING_RANGES)):
        full = []
        for item in out[key]:
            if set(item) - set(base):
                raise ValueError(f"unknown {key} parameter: {sorted(set(item) - set(base))}")
            full.append({**base, **item})
            _check(full[-1], ranges, key)
        out[key] = full
    return out


def smooth(a, b, x):
    x = np.clip((x - a) / (b - a), 0, 1)
    return x * x * (3 - 2 * x)


def unit(v):
    return v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-12)


def rotation_between(a, b):
    """Smallest rotation taking unit vector a to unit vector b."""
    v, c = np.cross(a, b), float(a @ b)
    if c < -0.9999:
        return np.diag([1.0, -1.0, -1.0])
    k = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]])
    return np.eye(3) + k + k @ k / (1 + c)


class Tube:
    """One horn or one branch: a centreline with a frame, and a radius around it."""

    def __init__(self, p, origin=(0, 0, 0), frame=None):
        self.p = p
        t = self.t = np.linspace(0, 1, FINE + 1)
        rad = np.radians
        u1 = rad(p["bend"]) * (1 + p["bias"] * (2 * t - 1))
        u1 = u1 + rad(p["wave"]) * np.pi * np.sin(2 * np.pi * t)
        x = np.clip((t - 0.55) / 0.45, 0, 1)
        u1 = u1 + rad(p["hook"]) * 6 * x * (1 - x) / 0.45
        u2 = np.full_like(t, rad(p["splay"]))
        if p["turns"]:
            c = max(p["tighten"], 1e-6)
            rate = 2 * np.pi * p["turns"] / (1 - c * t) * (c / -math.log(1 - c))
            a = rad(p["pitch"])
            roll = np.concatenate([[0], np.cumsum((rate[1:] + rate[:-1]) / 2)]) / FINE * math.sin(a)
            roll = roll + rad(p["phase"])
            lead = rate * math.cos(a) * smooth(-0.02, 0.10, t)
            u1, u2 = u1 + lead * np.cos(roll), u2 + lead * np.sin(roll)
        # Bishop frame: turn the frame, never spin it. Midpoint rotations.
        f = np.array([[-1.0, 0, 0], [0, 0, 1.0], [0, 1.0, 0]])  # rows: back, out, along
        frames = [f]
        for i in range(FINE):
            a, b = (u1[i] + u1[i + 1]) / 2 / FINE, (u2[i] + u2[i + 1]) / 2 / FINE
            angle = math.hypot(a, b)
            if angle > 1e-12:
                n = (a * f[0] + b * f[1]) / angle
                s, k = math.sin(angle), 1 - math.cos(angle)
                d = f[2]
                axis = np.cross(d, n)
                f = np.array([v + s * np.cross(axis, v) + k * np.cross(axis, np.cross(axis, v)) for v in f])
            frames.append(f)
        fr = np.array(frames)
        d = fr[:, 2]
        c = np.concatenate([[[0, 0, 0]], np.cumsum((d[1:] + d[:-1]) / 2, axis=0)]) / FINE * p["length"]
        if p["upright"]:
            reach = unit(c[-1])
            aim = unit(reach * (1 - p["upright"]) + np.array([0, 1.0, 0]) * p["upright"])
            # Ease the correction in, so the root still leaves the skull along +Y.
            axis = np.cross(reach, aim)
            full = math.atan2(np.linalg.norm(axis), float(reach @ aim))
            axis = unit(axis)
            for _ in range(4):  # the easing itself moves the tip, so correct a few times
                k = (full * smooth(0.0, 0.22, t))[:, None, None]
                x = np.cross(axis, fr)
                turned = fr + np.sin(k) * x + (1 - np.cos(k)) * np.cross(axis, x)
                d = turned[:, 2]
                c = np.concatenate([[[0, 0, 0]], np.cumsum((d[1:] + d[:-1]) / 2, axis=0)]) / FINE * p["length"]
                full += math.asin(np.clip(np.cross(unit(c[-1]), aim) @ axis, -1, 1))
            fr = turned
        if frame is not None:
            base = np.array([[-1.0, 0, 0], [0, 0, 1.0], [0, 1.0, 0]])
            m = base.T @ frame
            c, fr = c @ m, fr @ m
        self.c, self.f = c + np.asarray(origin, float), fr
        self.dome = 1 - min(0.12, 1.15 * p["tip"] * p["radius"] / p["length"])
        self._ridges()

    def _ridges(self):
        p, t = self.p, self.t
        rho = 1 - (1 - p["tip"]) * t ** p["taper"]
        inv = np.where(t < p["ridge_end"], 1 / np.maximum(rho, 0.2), 0)
        cum = np.concatenate([[0], np.cumsum((inv[1:] + inv[:-1]) / 2)])
        self.count = cum / max(cum[-1], 1e-9) * p["ridges"]

    def ridge(self, t):
        """Height 0..1 of the cross ridge at t, and how strongly it applies."""
        p = self.p
        if not p["ridges"] or not p["ridge"]:
            return np.zeros_like(t), np.zeros_like(t)
        ph = np.interp(t, self.t, self.count) % 1.0
        crest = 0.5 + 0.38 * p["step"]
        h = np.where(ph < crest, smooth(0, crest, ph), 1 - smooth(crest, 1, ph))
        env = smooth(0.0, 0.06, t) * (1 - smooth(p["ridge_end"] - 0.12, p["ridge_end"], t))
        return h, env

    def axis_radius(self, t):
        """Radius before cross section and ridges."""
        p = self.p
        q = np.clip(t, 0, 1)
        r = 1 - (1 - p["tip"]) * q ** p["taper"]
        if p["shoulder"]:
            m = p["shoulder"]
            r = np.where(q < m, 1 - 0.10 * q / m, 0.90 + (p["tip"] - 0.90) * (q - m) / (1 - m))
        r = r + p["swell"] * np.sin(np.pi * q) ** 2
        r = r + p["flare"] * np.exp(-np.maximum(t, 0) * p["length"] / p["radius"] / 0.55)
        x = np.clip((q - self.dome) / (1 - self.dome), 0, 1)
        return p["radius"] * r * np.sqrt(np.maximum(0, 1 - x * x))

    def section(self, t, th):
        p = self.p
        a = th - 2 * np.pi * p["twist"] * np.clip(t, 0, 1)
        k = np.ones(np.broadcast(t, th).shape)
        if p["facets"] >= 3 and p["facet"]:
            w = 2 * np.pi / p["facets"]
            flat = math.cos(w / 2) / np.cos((a % w) - w / 2)
            k = k * (1 + p["facet"] * (flat * 1.06 - 1))
        if p["flutes"] and p["flute"]:
            k = k * (1 - p["flute"] * (0.5 - 0.5 * np.cos(p["flutes"] * a)) ** 0.8)
        if p["keel"]:
            k = k * (1 + p["keel"] * np.maximum(0, -np.cos(a)) ** 6)
        return k

    def radius(self, t, th, ridges=True):
        r = self.axis_radius(t) * self.section(t, th)
        if ridges and self.p["ridges"]:
            h, env = self.ridge(np.clip(t, 0, 1))
            side = 1 - self.p["front"] * (0.5 + 0.5 * np.cos(th))
            r = r * (1 + self.p["ridge"] * h * env * side)
        return r

    def at(self, t):
        """Centre and frame at t. Before the root the horn continues straight."""
        q = np.clip(t, 0, 1)
        c = np.stack([np.interp(q, self.t, self.c[:, i]) for i in range(3)], -1)
        f = np.stack([np.stack([np.interp(q, self.t, self.f[:, j, i]) for i in range(3)], -1)
                      for j in range(3)], -2)
        f = f / np.linalg.norm(f, axis=-1, keepdims=True)
        c = c + np.minimum(t, 0)[..., None] * self.p["length"] * self.f[0, 2]
        return c, f

    def around(self, t, th, radius):
        t, th = np.broadcast_arrays(np.asarray(t, float), np.asarray(th, float))
        c, f = self.at(t)
        x, y = np.cos(th) * radius, np.sin(th) * radius * self.p["aspect"]
        return c + x[..., None] * f[..., 0, :] + y[..., None] * f[..., 1, :]

    def surface(self, t, th):
        t, th = np.broadcast_arrays(np.asarray(t, float), np.asarray(th, float))
        return self.around(t, th, self.radius(t, th))

    def normal(self, t, th):
        e = 1e-4
        du = self.surface(t, th + e) - self.surface(t, th - e)
        t2 = np.clip(t, -9, self.dome + (1 - self.dome) * 0.999)
        dv = self.surface(t2 + e * 0.5, th) - self.surface(t2 - e * 0.5, th)
        n = np.cross(du, dv)
        f = self.at(np.asarray(t, float))[1]
        tipward = np.asarray(t) >= 0.99999
        return np.where(tipward[..., None], f[..., 2, :], unit(n))

    def nearest(self, q):
        """Closest centreline parameter, angle and signed distance to the skin."""
        d = np.linalg.norm(q[..., None, :] - self.c, axis=-1)
        t = self.t[np.argmin(d, -1)]
        c, f = self.at(t)
        # Slide from the nearest sample to the true foot point.
        t = np.clip(t + np.clip(np.sum((q - c) * f[..., 2, :], -1) / self.p["length"], -0.5 / FINE, 0.5 / FINE), 0, 1)
        c, f = self.at(t)
        v = q - c
        x, y = np.sum(v * f[..., 0, :], -1), np.sum(v * f[..., 1, :], -1)
        th = np.arctan2(y / self.p["aspect"], x)
        r = self.radius(t, th)
        skin = np.hypot(np.cos(th), self.p["aspect"] * np.sin(th)) * r
        return t, th, np.hypot(x, y) - skin


class Mesh:
    def __init__(self, name, coat):
        self.name, self.coat = name, coat
        self.v, self.n, self.uv, self.c, self.f = [], [], [], [], []
        self.size = 0

    def grid(self, pos, nor, uv, shade, flip=False):
        rows, cols = pos.shape[:2]
        start = self.size
        self.v.append(pos.reshape(-1, 3)); self.n.append(nor.reshape(-1, 3))
        self.uv.append(uv.reshape(-1, 2)); self.c.append(shade.reshape(-1))
        self.size += rows * cols
        i, j = np.meshgrid(np.arange(rows - 1), np.arange(cols - 1), indexing="ij")
        a = start + i * cols + j
        b, c, d = a + 1, a + cols, a + cols + 1
        q = np.stack([a, b, d, a, d, c], -1).reshape(-1, 3)
        self.f.append(q[:, ::-1] if flip else q)

    def done(self):
        v, n = np.concatenate(self.v), np.concatenate(self.n)
        f = np.concatenate(self.f)
        # Poles are rows collapsed to a point. Drop their empty triangles.
        key = np.unique(np.round(v, 7), axis=0, return_inverse=True)[1].reshape(-1)
        k = key[f]
        f = f[(k[:, 0] != k[:, 1]) & (k[:, 1] != k[:, 2]) & (k[:, 0] != k[:, 2])]
        used = np.unique(f)
        at = np.full(len(v), -1); at[used] = np.arange(len(used))
        return dict(name=self.name, coat=self.coat, v=v[used], n=n[used], uv=np.concatenate(self.uv)[used],
                    shade=np.concatenate(self.c)[used], f=at[f])


def rows_for(tube, count):
    """Rows along the horn: denser where it curves, and on every ridge."""
    t = tube.t
    d = tube.f[:, 2]
    turn = np.concatenate([[0], np.arccos(np.clip(np.sum(d[1:] * d[:-1], -1), -1, 1))])
    cost = np.cumsum(turn / math.radians(16) + 5.0 / FINE)
    cost = cost - cost[0]
    even = np.interp(np.linspace(0, cost[-1], count + 1), cost, t)
    out = [even[even < tube.dome - 0.01]]
    if tube.p["ridges"] and tube.p["ridge"]:
        crest = 0.5 + 0.38 * tube.p["step"]
        n = int(tube.p["ridges"])
        marks = np.concatenate([np.arange(n) + s for s in (0.0, crest * 0.5, crest, (1 + crest) / 2)])
        marks = np.interp(np.sort(marks), tube.count, t)
        lone = even[(even > tube.p["ridge_end"]) & (even < tube.dome - 0.01)]
        out = [marks, lone]
    x = np.sin(np.linspace(0, np.pi / 2, 5 if count > 14 else 4))
    out.append(tube.dome + (1 - tube.dome) * x)
    if tube.p["shoulder"]:
        out.append(tube.p["shoulder"] + np.array([-0.012, 0.012]))
    out = np.unique(np.round(np.concatenate(out), 6))
    keep = [0.0]
    for v in out:
        if v - keep[-1] > 0.004 or v >= 1:
            keep.append(float(v))
    return np.array(keep)


def shade_of(tube, t, th):
    """Painted contact shadow in the grooves and at the root, multiplied with the coat."""
    h, env = tube.ridge(np.clip(t, 0, 1))
    p = tube.p
    side = 1 - p["front"] * (0.5 + 0.5 * np.cos(th))
    s = 1 - 0.42 * (1 - h) * env * side * min(1, p["ridge"] / 0.12)
    if p["flutes"] and p["flute"]:
        a = th - 2 * np.pi * p["twist"] * np.clip(t, 0, 1)
        s = s * (1 - 0.40 * (0.5 - 0.5 * np.cos(p["flutes"] * a)) * min(1, p["flute"] / 0.15))
    return s * (1 - 0.30 * np.exp(-np.maximum(t, 0) * p["length"] / p["radius"] / 0.45))


def add_tube(mesh, tube, rows, sides, sink):
    th = np.linspace(0, 2 * np.pi, sides + 1)
    t = np.concatenate([[-sink, -sink], rows])
    T, H = np.meshgrid(t, th, indexing="ij")
    pos, nor = tube.surface(T, H), tube.normal(T, H)
    pos[:, -1], nor[:, -1] = pos[:, 0], nor[:, 0]
    pos[0] = tube.at(np.array([-sink]))[0]
    nor[0] = -tube.f[0, 2]
    pos[-1] = tube.at(np.array([1.0]))[0]
    uv = np.stack([H / (2 * np.pi), np.clip(T, 0, 1)], -1)
    mesh.grid(pos, nor, uv, shade_of(tube, T, H))


def add_branch(mesh, parent, tube, b, count, sides):
    """Grow a branch out of the parent's skin with a tangent-continuous fillet."""
    th = np.linspace(0, 2 * np.pi, sides + 1)[:-1]
    size = b["fillet"] * tube.p["radius"]
    probe = np.linspace(0, 0.85, 140)
    P, H = np.meshgrid(probe, th, indexing="ij")
    S = tube.around(P, H, tube.radius(P, H, False))
    _, _, dist = parent.nearest(S)
    first = lambda level: probe[np.argmax(np.where(dist > level, 1, 0), 0)]
    if not np.all(np.any(dist > size, 0)):
        raise ValueError("branch never leaves the horn: raise angle or length")
    t0, t1 = first(0.0), first(size)
    # A slanted start, evened out around the branch so columns stay parallel.
    for _ in range(2):
        t1 = np.maximum(t1, (np.roll(t1, 1) + t1 + np.roll(t1, -1)) / 3)
    E = tube.surface(t0, th)
    out = tube.around(t0, th, 1.0) - tube.at(t0)[0]
    pt, pth, _ = parent.nearest(E)
    pn = parent.normal(pt, pth)
    out = unit(out - np.sum(out * pn, -1, keepdims=True) * pn)
    qt, qth, _ = parent.nearest(E + out * size)
    A = parent.surface(qt, qth)
    An = parent.normal(qt, qth)
    B = tube.surface(t1, th)
    e = 1e-3
    Bt = unit(tube.surface(t1 + e, th) - tube.surface(t1 - e, th))
    toward = B - A
    At = unit(E - A - np.sum((E - A) * An, -1, keepdims=True) * An)
    span = np.linalg.norm(toward, axis=-1, keepdims=True)
    fil = 8 if count > 10 else 5
    x = np.linspace(0, 1, fil)[:, None, None]
    h = lambda a: (2*a**3-3*a**2+1, a**3-2*a**2+a, -2*a**3+3*a**2, a**3-a**2)
    h0, h1, h2, h3 = h(x)
    F = h0 * A + h1 * At * span + h2 * B + h3 * Bt * span
    dF = (6*x**2-6*x) * A + (3*x**2-4*x+1) * At * span + (6*x-6*x**2) * B + (3*x**2-2*x) * Bt * span
    ring = np.roll(F, -1, 1) - np.roll(F, 1, 1)
    Fn = unit(np.cross(ring, dF))
    Fn[0] = An
    # Sink the edge by the sag of the parent's flat faces so no gap can show.
    sag = parent.axis_radius(qt) * (1 - math.cos(math.pi / sides)) * 1.3 + 0.002 * parent.p["radius"]
    F[0] = A - An * sag[:, None]
    inner = np.broadcast_to(parent.at(np.array([b["at"]]))[0], (1, sides, 3))
    rows = rows_for(tube, count)
    rows = np.concatenate([np.linspace(0, 1, max(3, count))[1:-1] * tube.dome, [tube.dome], rows[rows > tube.dome + 1e-3]])
    T = t1[None] + (1 - t1[None]) * rows[:, None]
    H = np.broadcast_to(th, T.shape)
    pos, nor = tube.surface(T, H), tube.normal(T, H)
    pos[-1] = tube.at(np.array([1.0]))[0]
    pos = np.concatenate([inner, F, pos])
    nor = np.concatenate([-np.broadcast_to(tube.f[0, 2], inner.shape), Fn, nor])
    base = b["at"]
    vv = np.concatenate([np.full((1, sides), base), qt * (1 - x[..., 0]) + (base + (1-base) * t1) * x[..., 0],
                         base + (1 - base) * T])
    shade = np.concatenate([np.ones((1, sides)), shade_of(parent, qt, qth) * (1 - x[..., 0]) + x[..., 0],
                            np.ones(T.shape)])
    hh = np.broadcast_to(th, vv.shape)
    close = lambda a: np.concatenate([a, a[:, :1]], 1)
    uv = np.stack([np.concatenate([hh, np.full((len(hh), 1), 2 * np.pi)], 1) / (2 * np.pi), close(vv)], -1)
    if mesh.coat in ONE_LINE:
        uv[..., 0] = 0.02
    mesh.grid(close(pos), close(nor), uv, close(shade))
    return float(qt.min()), float(qt.max())


def ring_mesh(tube, ring, at, sides, index, light):
    """A loose band that follows the horn's own cross section and direction."""
    p = tube.p
    R = float(tube.axis_radius(np.array([at]))[0])
    w, hgt = ring["width"] * R, ring["height"] * p["radius"] * (0.45 + 0.55 * R / p["radius"])
    n = 6 if light else 10
    a = np.linspace(0, 2 * np.pi, n + 1)
    power = 0.45 + 0.55 * ring["round"]
    along = np.sign(np.cos(a)) * np.abs(np.cos(a)) ** power * w / 2
    up = np.sign(np.sin(a)) * np.abs(np.sin(a)) ** power * hgt
    th = np.linspace(0, 2 * np.pi, sides + 1)
    A, H = np.meshgrid(np.arange(n + 1), th, indexing="ij")
    T = at + along[A] / p["length"]
    T = np.clip(T, 0, 1)
    lift = 1 + p["ridge"] * (p["ridges"] > 0) * (at < p["ridge_end"])
    base = tube.radius(T, H, False) * lift
    pos = tube.around(T, H, base + up[A])
    pos[:, -1] = pos[:, 0]; pos[-1] = pos[0]
    du = np.roll(pos[:, :-1], -1, 1) - np.roll(pos[:, :-1], 1, 1)
    dv = np.roll(pos[:-1], -1, 0) - np.roll(pos[:-1], 1, 0)
    nor = np.zeros_like(pos)
    nor[:-1, :-1] = unit(np.cross(dv[:, :-1], du[:-1]))
    nor[-1] = nor[0]; nor[:, -1] = nor[:, 0]
    m = Mesh(f"ring_{index}", ring["coat"])
    m.grid(pos, nor, np.stack([H / (2*np.pi), A / n], -1), np.ones(A.shape), flip=True)
    return m.done()


def place_rings(tube, rings, blocked):
    """Keep every ring clear of forks and of each other. Returns (ring, at or None, reason)."""
    out, taken = [], [tuple(b) for b in blocked]
    for ring in rings:
        R = tube.axis_radius(np.array([ring["at"]]))[0]
        half = ring["width"] * R / 2 / tube.p["length"] + 0.012
        spots = sorted(np.linspace(0.03 + half, 0.95 - half, 185), key=lambda x: abs(x - ring["at"]))
        free = [s for s in [ring["at"], *spots]
                if s - half >= 0.02 and s + half <= 0.96 and all(s + half < a or s - half > b for a, b in taken)]
        if not free or abs(free[0] - ring["at"]) > 0.22:
            out.append((ring, None, "no free zone near the wanted place"))
            continue
        s = float(free[0])
        taken.append((s - half, s + half))
        out.append((ring, s, "" if s == ring["at"] else f"moved from {ring['at']:.2f} to {s:.2f}"))
    return out


def clearance(tube, others=()):
    """Smallest free gap between windings, or between a branch tip half and the horn, in head widths."""
    c, r = tube.c[::4], tube.axis_radius(tube.t[::4]) * max(1, tube.p["aspect"]) * (1 + tube.p["ridge"])
    s = tube.t[::4] * tube.p["length"]
    d = np.linalg.norm(c[:, None] - c[None], axis=-1) - r[:, None] - r[None]
    far = np.abs(s[:, None] - s[None]) > np.pi * 0.9 * (r[:, None] + r[None]) / 2 + (r[:, None] + r[None])
    gaps = [float(d[far].min())] if far.any() else []
    bodies = [tube, *others]
    for i, a in enumerate(others):  # the outer half of a branch against everything else
        half = slice(FINE // 2, None, 4)
        ca, ra = a.c[half], a.axis_radius(a.t[half])
        for b in bodies[:i + 1] + bodies[i + 2:]:
            cb, rb = b.c[::4], b.axis_radius(b.t[::4])
            gaps.append(float((np.linalg.norm(ca[:, None] - cb[None], axis=-1) - ra[:, None] - rb[None]).min()))
    return min(gaps, default=math.inf)


def fold(tube):
    """Radius times curvature. At 1 the inside of a bend starts to fold through itself."""
    d = tube.f[:, 2]
    k = np.linalg.norm(np.diff(d, axis=0), axis=1) * FINE / tube.p["length"]
    return float((k * (tube.axis_radius(tube.t)[1:] * max(1, tube.p["aspect"]) * (1 + tube.p["ridge"])))[:int(FINE * 0.95)].max())


DETAIL = dict(show=(40, 48, 20), game=(12, 12, 8), far=(4, 6, 4))  # rows, sides, branch rows


def build(recipe, detail="game", mirror=False):
    """Recipe to meshes. Returns dict(parts=[...], report={...})."""
    p = complete(recipe)
    nrows, sides, brow = DETAIL[detail]
    if detail == "far" and p["ridges"]:
        p = {**p, "ridges": 0}
    if detail == "game" and p["facets"]:
        sides = max(sides, p["facets"] * 2)
    if detail != "far" and p["flutes"]:
        sides = max(sides, p["flutes"] * 6)
    if detail == "game" and p["flutes"]:
        nrows += int(9 * abs(p["twist"]))
    tube = Tube(p)
    horn = Mesh("horn", p["coat"])
    sink = SINK * p["radius"] / p["length"]
    add_tube(horn, tube, rows_for(tube, nrows), sides, sink)
    blocked, skipped, kids = [], [], []
    for b in p["branches"]:
        f = tube.at(np.array([b["at"]]))
        c, fr = f[0][0], f[1][0]
        az, an = math.radians(b["az"]), math.radians(b["angle"])
        side = math.cos(az) * fr[0] + math.sin(az) * fr[1]
        d = math.cos(an) * fr[2] + math.sin(an) * side
        e1 = unit(fr[2] - (fr[2] @ d) * d) if an > 1e-6 else fr[0]
        R = float(tube.axis_radius(np.array([b["at"]]))[0])
        q = {**DEFAULTS, "length": b["length"] * p["length"], "radius": b["radius"] * R, "bend": b["bend"],
             "taper": b["taper"], "tip": b["tip"], "shoulder": b["shoulder"], "flare": 0.0, "facets": p["facets"], "facet": p["facet"],
             "aspect": 1 + (p["aspect"] - 1) * 0.5}
        child = Tube(q, c, np.array([e1, np.cross(d, e1), d]))
        try:
            blocked.append(add_branch(horn, tube, child, b, brow, max(6, sides * 3 // 4)))
            kids.append(child)
        except ValueError as e:
            skipped.append(dict(at=b["at"], why=str(e)))
    parts = [horn.done()]
    placed = place_rings(tube, p["rings"], blocked)
    for i, (ring, at, _) in enumerate(placed):
        if at is not None:
            parts.append(ring_mesh(tube, ring, at, max(sides, 16) if detail != "far" else 8, i, detail != "show"))
    if mirror:
        for part in parts:
            part["v"] = part["v"] * [1, 1, -1]
            part["n"] = part["n"] * [1, 1, -1]
            part["f"] = part["f"][:, ::-1]
    allv = np.concatenate([x["v"] for x in parts])
    report = dict(triangles=int(sum(len(x["f"]) for x in parts)), vertices=len(allv),
                  size=np.ptp(allv, 0).round(4).tolist(), gap=clearance(tube, kids), fold=fold(tube), skipped=skipped,
                  rings=[dict(at=at, note=note) for _, at, note in placed],
                  root=[p["radius"] * (1 + p["flare"]), p["radius"] * (1 + p["flare"]) * p["aspect"]],
                  tip=[float(x) * (-1 if mirror and i == 2 else 1) for i, x in enumerate(tube.c[-1])])
    return dict(parts=parts, report=report, tube=tube, mirror=mirror)


AGES = dict(
    # share of the adult value. Lengths are in head widths, so the head's own size is separate.
    baby=dict(length=0.30, radius=0.78, tip=3.2, shape=0.42, turns=0.22, branch=0.60, rings=0),
    young=dict(length=0.66, radius=0.90, tip=1.5, shape=0.78, turns=0.62, branch=0.72, rings=1),
    adult=dict(length=1.0, radius=1.0, tip=1.0, shape=1.0, turns=1.0, branch=1.0, rings=9),
)


def for_age(recipe, age):
    """The same horn earlier in life. `ages` in the recipe can override single values."""
    p = complete(recipe)
    a = AGES[age]
    p["length"] *= a["length"]; p["radius"] *= a["radius"]
    p["tip"] = min(0.5, p["tip"] * a["tip"])
    for k in ("bend", "wave", "hook", "splay"):
        p[k] *= a["shape"]
    p["turns"] *= a["turns"]; p["twist"] *= a["turns"]
    if p["turns"] and age != "adult":
        p["tighten"] *= a["shape"]
    if p["ridges"]:
        p["ridges"] = max(2, round(p["ridges"] * (0.45 + 0.55 * a["length"]) * a["length"] ** 0.5)) if age != "adult" else p["ridges"]
    p["branches"] = [{**b, "length": min(1.5, b["length"] * a["branch"])} for b in p["branches"]] if a["branch"] else []
    p["rings"] = p["rings"][:a["rings"]]
    if age == "baby":  # one stub shows the family. More would be clutter on so short a horn
        p["branches"] = p["branches"][-1:]
    p.update(copy.deepcopy(recipe.get("ages", {}).get(age, {})))
    for k, (low, high) in RANGES.items():
        p[k] = min(high, max(low, p[k]))
    p["branches"] = [{**b, "length": max(b["length"], BRANCH_RANGES["length"][0])} for b in p["branches"]]
    return complete(p)


def edges_open(part, tol=1e-6):
    """Edges not shared by exactly two faces after welding seams."""
    key = np.unique(np.round(part["v"] / tol).astype(np.int64), axis=0, return_inverse=True)[1].reshape(-1)
    f = key[part["f"]]
    e = np.sort(np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]), 1)
    return int(np.sum(np.unique(e, axis=0, return_counts=True)[1] != 2))
