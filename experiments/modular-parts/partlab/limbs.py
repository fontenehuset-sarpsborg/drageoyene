"""Paws, legs and claws, and a wing that folds. The two hard cases.

A limb is a list of capsules melted together on a voxel grid in Blender, then thinned out. Claws are swept tubes.
A folding wing keeps every fabric width constant while the fingers close, so the fabric has to pleat instead of stretch.
"""
import math

import bpy
import numpy as np

from . import forms as F

LIMBS = dict(
    classic=dict(leg=[(0, 1.55, 0, .42), (-.14, 1.0, 0, .36), (.10, .55, 0, .25), (0, .24, 0, .27)], toes=3, spread=30, toe=.22, reach=.44, claw=.28),
    titan=dict(leg=[(0, 1.5, 0, .58), (-.08, 1.0, 0, .52), (.06, .55, 0, .42), (0, .28, 0, .42)], toes=3, spread=34, toe=.30, reach=.56, claw=.32),
    strider=dict(leg=[(0, 1.95, 0, .34), (-.26, 1.3, 0, .25), (.16, .62, 0, .15), (0, .2, 0, .19)], toes=3, spread=26, toe=.16, reach=.40, claw=.24))


def capsule(a, b, ra, rb, k=10, sides=14):
    a, b = np.array(a, float), np.array(b, float); d = b - a; L = np.linalg.norm(d)
    q = np.linspace(-math.pi / 2, 0, 5); p = [(ra * math.cos(x), ra * math.sin(x)) for x in q] + [(rb * math.cos(x), L + rb * math.sin(x)) for x in np.linspace(0, math.pi / 2, 5)]
    y = d / max(L, 1e-9); x = F.unit(np.cross(y, [0, 0, 1.0]) if abs(y[2]) < .9 else np.cross(y, [1.0, 0, 0])); m = np.column_stack([x, y, np.cross(x, y)])
    return F.move(F.lathe(np.array(p), sides), m, a)


def melt(parts, voxel=.045, triangles=900, smooth=6):
    p = F.join(parts); me = bpy.data.meshes.new("limb"); me.from_pydata(p["v"].tolist(), [], p["f"].tolist())
    o = bpy.data.objects.new("limb", me); bpy.context.collection.objects.link(o)
    r = o.modifiers.new("r", "REMESH"); r.mode = "VOXEL"; r.voxel_size = voxel
    s = o.modifiers.new("s", "SMOOTH"); s.factor = .5; s.iterations = smooth
    g = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); n = sum(len(f.vertices) - 2 for f in g.data.polygons)
    d = o.modifiers.new("d", "DECIMATE"); d.ratio = min(1, triangles / max(n, 1))
    g = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); q = g.to_mesh(); q.calc_loop_triangles()
    v = np.array([x.co[:] for x in q.vertices]); f = np.array([t.vertices[:] for t in q.loop_triangles]); g.to_mesh_clear(); bpy.data.objects.remove(o)
    return F.part(v, f, np.clip(1 - v[:, 1] / v[:, 1].max(), 0, 1))


def leg(kind):
    """Skin and claws apart, because claws keep their own colour on every dragon."""
    q = LIMBS[kind]; L = q["leg"]
    bits = [capsule(a[:3], b[:3], a[3], b[3]) for a, b in zip(L, L[1:])]; claws = []
    n = q["toes"]
    for i in range(n):
        a = math.radians((i - (n - 1) / 2) * q["spread"]); d = np.array([math.cos(a), 0, math.sin(a)]); r = q["toe"]
        base, knuckle, end = d * .1 + [0, r * 1.05, 0], d * q["reach"] + [0, r * 1.0, 0], d * (q["reach"] + r * .7) + [0, r * .8, 0]
        bits += [capsule(base, knuckle, r * .95, r), capsule(knuckle, end, r, r * .82)]
        c = F.sweep("game", length=q["claw"] * 1.35, radius=r * .52, taper=1.3, tip=.16, bend=-78, flare=0)  # bends down towards the ground
        y = d * .97 + np.array([0, .1, 0]); y = F.unit(y); x = F.unit(np.array([0, 1.0, 0]) - y[1] * y); m = np.column_stack([x, y, np.cross(x, y)])
        claws.append(F.move(c, m @ F.turn((0, 1, 0), 180), end + d * r * .5))
    bits.append(capsule((-.12 * q["reach"], q["toe"] * 1.1, 0), (.25 * q["reach"], q["toe"] * 1.15, 0), q["toe"] * 1.15, q["toe"] * 1.1))
    return melt(bits), F.join(claws)


FOLD = dict(upper=1.0, fingers=[2.35, 2.2, 1.95, 1.5], open=[38, 4, -30, -66], shut=[-52, -57, -62, -67], scallop=.16)


def folding(q, across=6, down=9, w=FOLD):
    """Wing at fold q, 0 open to 1 shut. Returns skin, bones and the stretch of every fabric edge against open."""
    def pose(q):
        arm = math.radians(62 + 44 * q); wrist = np.array([-math.cos(arm), math.sin(arm), 0]) * w["upper"]
        ang = np.radians(np.array(w["open"]) * (1 - q) + np.array(w["shut"]) * q)
        return wrist, [np.array([-math.cos(a), math.sin(a), 0]) for a in ang]
    wr0, d0 = pose(0); wr, d = pose(q); v, rest, f = [], [], []
    u = np.linspace(0, 1, across + 1); r = np.linspace(.03, 1, down)
    for i in range(3):
        start = len(v)
        for s in r:
            la, lb = w["fingers"][i] * s, w["fingers"][i + 1] * s
            def curve(wrist, a, b, width=None):
                chord = b - a; c = np.linalg.norm(chord); depth = 0.0
                if width is not None and width > c * 1.0001:  # depth of a sine pleat with the same cloth length
                    lo, hi = 0.0, width
                    x = np.linspace(0, 1, 81)
                    for _ in range(30):
                        depth = (lo + hi) / 2; y = depth * np.sin(np.pi * x)
                        if np.sum(np.hypot(np.diff(x) * c, np.diff(y))) < width: lo = depth
                        else: hi = depth
                    y = depth * np.sin(np.pi * x); arc = np.concatenate([[0], np.cumsum(np.hypot(np.diff(x) * c, np.diff(y)))]); g = np.interp(u, arc / arc[-1], x)
                else:
                    g = u
                return a + g[:, None] * chord + np.outer(np.sin(np.pi * g) * depth, [0, 0, 1.0]), c
            pull = 1 - w["scallop"] * np.sin(np.pi * u) * s ** 3
            base, width = curve(wr0, wr0 + d0[i] * la, wr0 + d0[i + 1] * lb)
            now, _ = curve(wr, wr + d[i] * la, wr + d[i + 1] * lb, width)
            rest += list(wr0 + (base - wr0) * pull[:, None]); v += list(wr + (now - wr) * np.column_stack([pull, pull, np.ones_like(pull)]))
        k = across + 1
        for a in range(down - 1):
            for b in range(across):
                p = start + a * k + b; f += [[p, p + k, p + 1], [p + 1, p + k, p + k + 1]]
    v, rest, f = np.array(v), np.array(rest), np.array(f)
    e = np.unique(np.sort(np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]), 1), axis=0)
    ratio = np.linalg.norm(v[e[:, 0]] - v[e[:, 1]], axis=1) / np.linalg.norm(rest[e[:, 0]] - rest[e[:, 1]], axis=1)
    n = F.normals(v, f); two = F.part(np.vstack([v + n * .012, v - n * .012]), np.vstack([f, f[:, ::-1] + len(v)]), np.tile(np.concatenate([np.repeat(r, across + 1)] * 3), 2))
    bones = [capsule((0, 0, 0), wr, .15, .10)] + [capsule(wr, wr + x * l, .085, .025) for x, l in zip(d, w["fingers"])]
    return two, F.join(bones), ratio
