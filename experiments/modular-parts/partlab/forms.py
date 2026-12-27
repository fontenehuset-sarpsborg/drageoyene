"""Five ways to make a dragon part from numbers. Needs numpy, and mathutils (comes with bpy) for filling outlines.

Every function returns dict(v, n, f, t, hard): points, normals, triangles, how far each point is from the
root (0..1, drives colour and movement) and whether the part is stiff. Axes as in the dragon files:
+X snout, +Y up, +Z the dragon's right. Lengths are head widths.
"""
import math
import re
import sys
from pathlib import Path

import numpy as np
import bpy  # noqa: F401  makes mathutils available
from mathutils import Vector
from mathutils.geometry import delaunay_2d_cdt

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "modular-horns"))
from hornlab.core import build, unit  # noqa: E402

SCALE = 0.025  # one unit in the outline drawings, in head widths


def normals(v, f):
    n = np.zeros_like(v)
    c = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]])
    for i in range(3):
        np.add.at(n, f[:, i], c)
    return unit(n)


def part(v, f, t, n=None, hard=False):
    v, f = np.asarray(v, float), np.asarray(f, int)
    if hard:  # flat faces: every triangle gets its own points
        v, t, f = v[f].reshape(-1, 3), np.asarray(t)[f].reshape(-1), np.arange(len(f) * 3).reshape(-1, 3)
        n = None
    return dict(v=v, f=f, t=np.asarray(t, float), n=normals(v, f) if n is None else n, hard=hard)


def join(parts):
    size, v, n, f, t = 0, [], [], [], []
    for p in parts:
        v.append(p["v"]); n.append(p["n"]); t.append(p["t"]); f.append(p["f"] + size); size += len(p["v"])
    return dict(v=np.concatenate(v), n=np.concatenate(n), t=np.concatenate(t), f=np.concatenate(f), hard=False)


def move(p, matrix=None, at=(0, 0, 0), size=1.0):
    m = np.eye(3) if matrix is None else np.asarray(matrix, float)
    f = p["f"] if np.linalg.det(m) > 0 else p["f"][:, ::-1]
    return {**p, "v": p["v"] * size @ m.T + np.asarray(at, float), "n": unit(p["n"] @ m.T), "f": f}


def turn(axis, degrees):
    a = unit(np.asarray(axis, float)); r = math.radians(degrees)
    k = np.array([[0, -a[2], a[1]], [a[2], 0, -a[0]], [-a[1], a[0], 0]])
    return np.eye(3) + math.sin(r) * k + (1 - math.cos(r)) * k @ k


# 1. Swept tube: horns, claws, thorns, hair, crystals. The kernel from the horn experiment.
def sweep(detail="game", **recipe):
    b = build(recipe, detail)
    hard = recipe.get("facet", 0) >= 1
    return join([part(p["v"], p["f"], p["uv"][:, 1], p["n"], hard) for p in b["parts"]])


# 2. Inflated outline: leaves, fins, blades, flames, plates and wings.
def outline(path, steps=7):
    """Points along an SVG path with absolute M L H V C Q Z."""
    tok = re.findall(r"[MLHVCQZ]|-?\d+\.?\d*", path)
    pts, i, cmd, at = [], 0, None, None
    def take(k):
        nonlocal i
        out = np.array([float(x) for x in tok[i:i + k]]); i += k
        return out
    while i < len(tok):
        if tok[i].isalpha():
            cmd = tok[i]; i += 1
            if cmd == "Z":
                continue
        if cmd in "ML":
            at = take(2); pts.append(at)
        elif cmd == "H":
            at = np.array([take(1)[0], at[1]]); pts.append(at)
        elif cmd == "V":
            at = np.array([at[0], take(1)[0]]); pts.append(at)
        else:
            c = np.vstack([at, take(6 if cmd == "C" else 4).reshape(-1, 2)])
            for u in np.linspace(0, 1, steps + 1)[1:]:
                q = c
                while len(q) > 1:
                    q = q[:-1] * (1 - u) + q[1:] * u
                pts.append(q[0])
            at = c[-1]
    out = [pts[0]]
    for p in pts[1:]:
        if np.linalg.norm(p - out[-1]) > 1e-6:
            out.append(p)
    if np.linalg.norm(out[0] - out[-1]) < 1e-6:
        out.pop()
    return np.array(out)


def drawn(path, root, steps=7, scale=SCALE):
    """Outline in head widths. The drawings face left, so x is turned round."""
    p = outline(path, steps) - np.asarray(root, float)
    return -p * scale


def inflate(shape, thick=0.8, step=0.12, bulge=1.0, bend=0.0, root=(0, 0), most=9.0):
    """Blow a flat outline up like a cushion. thick 1 = as deep as wide, 0.1 = sheet. bend curls it sideways."""
    shape = np.asarray(shape, float)
    if np.sum(shape[:, 0] * np.roll(shape[:, 1], -1) - np.roll(shape[:, 0], -1) * shape[:, 1]) < 0:
        shape = shape[::-1]
    rim = []
    for a, b in zip(shape, np.roll(shape, -1, 0)):
        k = max(1, int(math.ceil(np.linalg.norm(b - a) / step)))
        rim += [a + (b - a) * j / k for j in range(k)]
    rim = np.array(rim); m = len(rim)
    lo, hi = rim.min(0), rim.max(0)
    ys = np.arange(lo[1], hi[1], step * 0.87)
    grid = np.array([(x + (step / 2 if r % 2 else 0), y) for r, y in enumerate(ys) for x in np.arange(lo[0], hi[0], step)])
    a, b = rim, np.roll(rim, -1, 0)
    def rim_distance(q):
        u = np.clip(np.sum((q[:, None] - a) * (b - a), -1) / np.maximum(np.sum((b - a) ** 2, -1), 1e-12), 0, 1)
        return np.min(np.linalg.norm(q[:, None] - a - u[..., None] * (b - a), axis=-1), 1)
    grid = grid[rim_distance(grid) > step * 0.55]
    # Corners fill with triangles that only touch the rim and would stay flat. Split them until they can rise.
    for _ in range(4):
        res = delaunay_2d_cdt([Vector(p) for p in np.vstack([rim, grid])], [], [list(range(m))], 1, 1e-6)
        v = np.array([tuple(p) for p in res[0]]); tri = np.array([f for f in res[2] if len(f) == 3])
        used, tri = np.unique(tri, return_inverse=True); v, tri = v[used], tri.reshape(-1, 3)
        e, c = np.unique(np.sort(np.concatenate([tri[:, [0, 1]], tri[:, [1, 2]], tri[:, [2, 0]]]), 1), axis=0, return_counts=True)
        on = np.zeros(len(v), bool); on[e[c == 1].reshape(-1)] = True
        across = e[(c > 1) & on[e].all(1)]
        if not len(across):
            break
        grid = np.vstack([grid.reshape(-1, 2), v[across].mean(1)])
    e1, e2 = v[tri[:, 1]] - v[tri[:, 0]], v[tri[:, 2]] - v[tri[:, 0]]
    cr = e1[:, 0] * e2[:, 1] - e1[:, 1] * e2[:, 0]
    tri = np.where((cr < 0)[:, None], tri[:, ::-1], tri); area = np.abs(cr) / 2
    # Height is the square root of a membrane under even pressure: a circle becomes a ball.
    n = len(v); L = np.zeros((n, n)); mass = np.zeros(n)
    for k in range(3):
        i, j, o = tri[:, k], tri[:, (k + 1) % 3], tri[:, (k + 2) % 3]
        e, g = v[i] - v[o], v[j] - v[o]
        w = np.clip(np.sum(e * g, 1) / np.maximum(2 * area, 1e-9), 0.01, 8) / 2
        for p, q in ((i, j), (j, i)):
            np.add.at(L, (p, q), -w); np.add.at(L, (p, p), w)
        np.add.at(mass, i, area / 3)
    edges = np.sort(np.concatenate([tri[:, [0, 1]], tri[:, [1, 2]], tri[:, [2, 0]]]), 1)
    e, c = np.unique(edges, axis=0, return_counts=True)
    edge = np.zeros(n, bool); edge[e[c == 1].reshape(-1)] = True
    free = ~edge
    u = np.zeros(n); u[free] = np.linalg.solve(L[np.ix_(free, free)], mass[free])
    h = most * np.tanh(2 * np.sqrt(np.maximum(u, 0)) ** bulge * thick / most)
    back = np.arange(n); back[free] = n + np.arange(free.sum())
    v3 = np.vstack([np.column_stack([v, h]), np.column_stack([v[free], -h[free]])])
    f = np.vstack([tri, back[tri][:, ::-1]])
    far = np.linalg.norm(v3[:, :2] - root, axis=1); t = far / far.max()
    if bend:
        v3[:, 2] += bend * t ** 2
    return part(v3, f, t)


# 3. Turned profile: bowls, vents, balls, rings.
def lathe(profile, sides=16, hard=False, along=None):
    p = np.asarray(profile, float); k = len(p)
    th = np.linspace(0, 2 * np.pi, sides, endpoint=False)
    v = np.stack([p[:, None, 0] * np.cos(th), np.repeat(p[:, 1:2], sides, 1), p[:, None, 0] * np.sin(th)], -1).reshape(-1, 3)
    f = []
    for i in range(k - 1):
        for j in range(sides):
            a, b, c, d = i * sides + j, i * sides + (j + 1) % sides, (i + 1) * sides + j, (i + 1) * sides + (j + 1) % sides
            f += [[a, c, b], [b, c, d]]
    f = np.array(f)
    key = np.unique(np.round(v, 7), axis=0, return_inverse=True)[1].reshape(-1)
    first = np.unique(key, return_index=True)[1]
    f = first[key][f]
    f = f[(f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2])]
    t = np.repeat(np.linspace(0, 1, k) if along is None else along, sides)
    return part(v, f, t, hard=hard)


def ball(r=1.0, squash=1.0, n=9, sides=14):
    a = np.linspace(-np.pi / 2, np.pi / 2, n)
    return lathe(np.column_stack([np.cos(a) * r, np.sin(a) * r * squash]), sides)


def ring(R, r, sides=24, n=8):
    a = np.linspace(0, 2 * np.pi, n + 1); a[-1] = 0
    p = lathe(np.column_stack([R + r * np.cos(a), r * np.sin(a)]), sides)
    return {**p, "t": np.ones(len(p["v"]))}


def rock(size, seed=0, layers=3, sides=6, wobble=0.12):
    """Block with flat faces and cut corners."""
    g = np.random.default_rng(seed); w, h, d = size
    ys = np.linspace(0, 1, layers + 1); prof = []
    for y in ys:
        prof.append(1 - 0.22 * (y > 0.99) - 0.10 * (y < 0.01))
    th = np.linspace(0, 2 * np.pi, sides, endpoint=False) + g.uniform(0, 1)
    v = [[0, 0, 0]]
    for y, r in zip(ys, prof):
        k = r * (1 + g.uniform(-wobble, wobble, sides))
        v += [[math.cos(a) * w / 2 * q, y * h * (1 + (g.uniform(-.1, .1) if 0 < y < 1 else 0)), math.sin(a) * d / 2 * q] for a, q in zip(th, k)]
    v += [[g.uniform(-.1, .1) * w, h * 1.04, 0]]
    f = []
    for j in range(sides):
        f.append([0, 1 + j, 1 + (j + 1) % sides])
        for i in range(layers):
            a, b = 1 + i * sides + j, 1 + i * sides + (j + 1) % sides
            f += [[a, a + sides, b], [b, a + sides, b + sides]]
        a, b = 1 + layers * sides + j, 1 + layers * sides + (j + 1) % sides
        f.append([a, len(v) - 1, b])
    v = np.array(v)
    return part(v, f, np.clip(v[:, 1] / h, 0, 1), hard=True)


def open_edges(p):
    """Edges without a partner, after joining points in the same place."""
    k = np.unique(np.round(p["v"], 6), axis=0, return_inverse=True)[1].reshape(-1)[p["f"]]
    k = k[(k[:, 0] != k[:, 1]) & (k[:, 1] != k[:, 2]) & (k[:, 0] != k[:, 2])]
    e = np.sort(np.concatenate([k[:, [0, 1]], k[:, [1, 2]], k[:, [2, 0]]]), 1)
    c = np.unique(e, axis=0, return_counts=True)[1]
    return int(np.sum(c % 2))
