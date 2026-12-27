"""The 72 forms described for the 18 types: horns, neck or back, wing and tail. One function call each.

The outlines and the words come from our own type sketches (shapes.json). METHOD says which generator was used.
"""
import json
import math
from pathlib import Path

import numpy as np

from . import forms as F

SHAPES = json.loads((Path(__file__).parents[1] / "shapes.json").read_text())
TYPES = list(SHAPES)
X, Y, Z = np.eye(3)


def spike(length, radius, **k):
    return F.sweep("far", **{**dict(length=length, radius=radius, flare=0, tip=0.12), **k})


def leaf(length, width, thick=0.5, step=0.12, bend=0.0, tip=0.0, belly=0.42, notch=0.0):
    """Leaf, feather, plate or petal: an outline from numbers, inflated."""
    u = np.linspace(0, 1, 11)
    w = width / 2 * np.sin(np.pi * u ** (math.log(.5) / math.log(belly))) ** 0.8
    w = np.maximum(w, width / 2 * tip * (u > .9)); w[0] = width * .22
    right = np.column_stack([w, u * length]); left = np.column_stack([-w, u * length])[::-1]
    if tip == 0:
        left = left[1:]
    p = np.vstack([right, left])
    if notch:
        p = np.vstack([right[:-1], [[0, length * (1 - notch)]], left[1:]]) if tip == 0 else p
    return F.inflate(p, thick, step, bend=bend)


HORNS = dict(
    fire=dict(length=1.3, radius=.2, taper=1.05, tip=.09, bend=74, bias=-.55, hook=-78, splay=16),
    water=dict(length=1.5, radius=.2, aspect=.5, taper=1.1, tip=.1, bend=62, bias=-.5, wave=42, splay=12),
    nature=dict(length=1.45, radius=.18, taper=.85, tip=.16, bend=58, bias=-.5, hook=-72, splay=30, branches=[
        dict(at=.24, az=185, angle=62, length=.32, radius=.78, bend=52, tip=.2, fillet=.6), dict(at=.52, az=178, angle=56, length=.36, radius=.8, bend=40, tip=.2, fillet=.6)]),
    electric=None,
    smoke=dict(length=2.2, radius=.22, taper=1.0, tip=.14, turns=1.05, pitch=8, tighten=.6, ridges=14, ridge=.02),
    dark=dict(length=1.7, radius=.23, aspect=.78, taper=1.35, tip=.05, bend=190, bias=.1, splay=26),
    earth=dict(length=.95, radius=.27, taper=1.7, tip=.42, bend=48, splay=18, ridges=4, ridge=.26, step=.9),
    light=dict(length=1.35, radius=.15, taper=1.2, tip=.12, bend=-34, bias=0, hook=80, splay=8, branches=[
        dict(at=.2, az=0, angle=58, length=.72, radius=.84, bend=-70, tip=.14, fillet=.6)]),
    ice=dict(length=1.25, radius=.21, tip=.05, shoulder=.66, facets=6, facet=1., flare=0., bend=8, branches=[
        dict(at=.12, az=200, angle=48, length=.6, radius=.72, bend=0, tip=.06, shoulder=.6, fillet=.1), dict(at=.1, az=75, angle=54, length=.5, radius=.64, bend=0, tip=.06, shoulder=.6, fillet=.1)]),
    wind=dict(length=1.6, radius=.15, aspect=.55, taper=1.1, tip=.06, bend=66, bias=-.95, splay=4),
    steam=dict(length=1.0, radius=.25, taper=1.5, tip=.36, bend=66, splay=18, ridges=3, ridge=.1),
    rock=dict(length=.95, radius=.27, facets=5, facet=1., taper=2.2, tip=.5, bend=34, flare=0, shoulder=.86),
    metal=dict(length=1.4, radius=.2, aspect=.36, taper=1.7, tip=.04, swell=.32, bend=66, bias=.85, splay=4, keel=.22, flare=.05),
    sand=dict(length=1.5, radius=.22, aspect=.8, taper=1.2, tip=.1, bend=86, bias=-.6, wave=34, splay=14, ridges=6, ridge=.07),
    lava=dict(length=1.15, radius=.25, taper=1.4, tip=.18, bend=70, splay=20, ridges=5, ridge=.3, step=.95),
    poison=dict(length=1.4, radius=.14, taper=1.0, tip=.05, bend=70, bias=-.3, splay=10, branches=[dict(at=.72, az=0, angle=95, length=.18, radius=.9, bend=70, tip=.08, fillet=.5)]),
    psychic=None,
    chaos=dict(length=1.35, radius=.19, taper=1.0, tip=.07, bend=40, hook=-30, splay=8, branches=[dict(at=.36, az=180, angle=70, length=.6, radius=.84, bend=50, tip=.09, fillet=.6)]),
)


def horn(kind):
    s = SHAPES[kind]
    if kind == "electric":
        return F.inflate(F.drawn(s["hornPath"], (72, 56)), .95, .1), "inflate"
    if kind == "psychic":
        h = F.sweep(length=1.35, radius=.19, taper=1.05, tip=.08, bend=30, splay=0)
        return F.join([h, F.move(F.ring(.32, .05), F.turn(Z, 18), (-.06, .72, 0))]), "sweep+ring"
    return F.sweep(**HORNS[kind]), "sweep"


def tail(kind):
    """Tail tip, growing along +Y from the socket."""
    s = SHAPES[kind]; I = lambda thick, **k: F.inflate(F.drawn(s["tailPath"], (281, 74)), thick, **k)
    if kind == "fire":  # three tongues around one core, so it has volume from every side
        a = I(.95)
        return F.join([a] + [F.move(a, F.turn(Y, d), (0, -.02, 0), .78) for d in (62, 121)]), "inflate x3"
    if kind == "smoke":
        return F.sweep(length=2.7, radius=.2, taper=.8, tip=.25, turns=1.35, pitch=10, tighten=.62, bend=-60, ridges=16, ridge=.02), "sweep"
    if kind == "ice":
        g = [(1.5, .19, 0, 0), (1.05, .16, 34, 0), (.95, .15, 38, 130), (1.1, .15, 30, 235), (.7, .12, 58, 70), (.65, .12, 60, 300)]
        return F.join([F.move(F.sweep("far", length=l, radius=r, tip=.05, shoulder=.68, facets=6, facet=1., flare=0), F.turn(Y, az) @ F.turn(Z, tilt)) for l, r, tilt, az in g]), "crystal cluster"
    if kind == "wind":
        g = [(1.6, 0, 70, -60), (1.8, 24, 6, 50), (1.5, -24, -60, 60)]
        return F.join([F.move(F.sweep(length=l, radius=.17, aspect=.3, taper=1.5, tip=.05, swell=.3, bend=b, wave=30, hook=h, twist=.12, flare=0), F.turn(X, a)) for l, a, b, h in g]), "sweep x3"
    if kind == "sand":
        r = np.random.default_rng(4); out = [F.move(F.ball(.24, 1.1), at=(0, .1, 0))]
        for i in range(17):
            a = i * 137.5; tilt = 8 + 46 * math.sqrt((i + .5) / 17)
            out.append(F.move(F.sweep("far", length=1.0 + r.uniform(-.1, .2), radius=.12, taper=1.6, tip=.12, swell=.25, bend=26, flare=0), F.turn(Y, a) @ F.turn(Z, tilt)))
        return F.join(out), "tuft"
    if kind == "earth":
        p = [(.0, 0), (.2, 0), (.2, .12), (.5, .16), (.56, .3), (.5, .42), (.44, .44), (.62, .5), (.66, .68), (.58, .8), (.5, .82), (.56, .88), (.54, 1.02), (.42, 1.1), (0, 1.12)]
        return F.lathe(np.array(p), 12), "lathe"
    if kind == "steam":
        p = [(0, 0), (.14, 0), (.16, .18), (.42, .34), (.56, .62), (.52, .88), (.60, .92), (.60, 1.02), (.50, 1.05), (.40, 1.0), (.40, .72), (.2, .5), (0, .48)]
        return F.lathe(np.array(p), 20), "lathe"
    if kind == "rock":
        bits = [F.move(F.rock((.2, .16, .18), i, 1, 5), at=(math.cos(a) * .85, .55 + .2 * (i % 2), math.sin(a) * .85)) for i, a in enumerate((.5, 2.4, 4.4))]
        return F.join([F.lathe(np.array([(0, 0), (.16, 0), (.2, .3), (0, .3)]), 6, True), F.move(F.rock((.98, .98, .86), 3, 2, 6, .08), at=(0, .18, 0))] + bits), "blocks"
    if kind == "lava":
        shell = [F.move(F.rock((.62, .34, .62), i, 1, 6, .16), F.turn(Y, az) @ F.turn(Z, tilt), at=(0, .55, 0)) for i, (tilt, az) in enumerate([(0, 0), (72, 0), (72, 72), (72, 144), (72, 216), (72, 288), (180, 0)])]
        for p in shell:
            c = np.array([0, .55, 0]); p["v"] = c + (p["v"] - c) * 1 + F.unit((p["v"] - c).mean(0)) * .24; p["t"] = np.zeros(len(p["v"]))
        core = F.move(F.ball(.46), at=(0, .55, 0)); core["t"][:] = 1
        return F.join([core, F.lathe(np.array([(0, 0), (.15, 0), (.17, .25), (0, .25)]), 8)] + shell), "blocks"
    if kind == "poison":
        s1 = F.sweep(length=1.5, radius=.2, taper=1.1, tip=.05, bend=170, bias=.35, flare=.1)
        return F.join([s1, F.move(F.ball(.27, 1.15), at=(.02, .3, 0))]), "sweep+ball"
    if kind == "psychic":
        b = F.move(F.ball(.34), at=(0, .95, 0)); b["t"][:] = 1
        return F.join([F.sweep(length=.62, radius=.14, tip=.3, bend=10, flare=0), b, F.move(F.ring(.56, .045), F.turn(X, 62), (0, .95, 0)), F.move(F.ring(.62, .045), F.turn(X, -58) @ F.turn(Z, 30), (0, .95, 0))]), "ball+rings"
    return I({"water": .55, "nature": .75, "electric": .6, "dark": .7, "light": .8, "metal": .38, "chaos": .6}[kind]), "inflate"


def wing(kind):
    """The drawn outline as a thin sheet, with an arm and fingers out to the points. Lies in the X-Y plane."""
    s = F.drawn(SHAPES[kind]["wingPath"], (122, 100), 6)
    skin = F.inflate(s, .10, .2, most=.016)
    m = len(s); far = np.linalg.norm(s, axis=1)
    def inside(q):
        a, b = s, np.roll(s, -1, 0); hit = (a[:, 1] > q[:, None, 1]) != (b[:, 1] > q[:, None, 1])
        with np.errstate(all="ignore"):
            x = a[:, 0] + (q[:, None, 1] - a[:, 1]) * (b - a)[:, 0] / (b - a)[:, 1]
        return np.sum(hit & (q[:, None, 0] < x), 1) % 2 == 1
    # The wrist sits just inside the leading edge, above the shoulder.
    lead = s[np.argmax(s @ np.array([.55, 1.0]))]
    wrist = lead * .86
    for pull in (.86, .8, .72, .64):
        if inside((lead * pull)[None])[0]:
            wrist = lead * pull; break
    before, after = s - np.roll(s, 2, 0), np.roll(s, -2, 0) - s
    corner = np.degrees(np.arccos(np.clip(np.sum(F.unit(before) * F.unit(after), 1), -1, 1)))
    area = np.sign(np.sum(s[:, 0] * np.roll(s[:, 1], -1) - np.roll(s[:, 0], -1) * s[:, 1]))
    convex = (before[:, 0] * after[:, 1] - before[:, 1] * after[:, 0]) * area > 0
    keep = []
    for i in sorted(np.flatnonzero(convex & (corner > 18) & (far > 1.1)), key=lambda i: -(far[i] + corner[i] / 60)):
        q = s[i]
        if np.linalg.norm(q - wrist) < .8 or any(np.linalg.norm(q - s[j]) < .5 for j, _ in keep):
            continue
        for sag in (0, .1, -.1, .2, -.2):
            u = np.linspace(.04, .96, 24)[:, None]; d = q - wrist
            line = wrist + u * d + np.sin(np.pi * u) * sag * np.array([-d[1], d[0]])
            if inside(line).mean() > .97:
                keep.append((i, sag)); break
    keep = keep[:5]
    def bone(a, b, r0, r1, sag=0.0):
        k = 7; u = np.linspace(0, 1, k); d = b - a; nrm = np.array([-d[1], d[0]])
        c = a + u[:, None] * d + (np.sin(np.pi * u) * sag)[:, None] * nrm
        q = np.linspace(0, 2 * np.pi, 7)[:-1]; tan = F.unit(np.gradient(c, axis=0)); per = np.column_stack([-tan[:, 1], tan[:, 0]])
        r = r0 + (r1 - r0) * u
        v = np.stack([np.concatenate([c[i] + per[i] * math.cos(x) * r[i], [math.sin(x) * r[i]]]) for i in range(k) for x in q])
        v = np.vstack([v, [*c[0], 0], [*c[-1], 0]]); f = []
        for i in range(k - 1):
            for j in range(6):
                p0, p1 = i * 6 + j, i * 6 + (j + 1) % 6
                f += [[p0, p1, p0 + 6], [p1, p1 + 6, p0 + 6]]
        for j in range(6):
            f += [[6 * k, (j + 1) % 6, j], [6 * k + 1, (k - 1) * 6 + j, (k - 1) * 6 + (j + 1) % 6]]
        out = F.part(v, f, np.zeros(len(v)))
        vol = np.sum(np.cross(v[np.array(f)[:, 0]], v[np.array(f)[:, 1]]) * v[np.array(f)[:, 2]])
        return out if vol > 0 else F.part(v, np.array(f)[:, ::-1], np.zeros(len(v)))
    bones = [bone(np.zeros(2), wrist, .13, .085)] + [bone(wrist, s[i] * .985, .08, .034, sag) for i, sag in keep]
    return F.join([skin] + bones), "inflate+fingers"


# Neck and back parts sit along a line. A torso gives the line; every dragon would give its own.
def _line(q):
    return np.stack([1.7 - 3.3 * q, .8 / (1 + np.exp((q - .17) / .075)) + .08 * np.sin(q * 3), 0 * q], -1)


_Q = np.linspace(-.1, 1.1, 600); _S = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(_line(_Q), axis=0), axis=1))])
_S = (_S - np.interp(0, _Q, _S)) / (np.interp(1, _Q, _S) - np.interp(0, _Q, _S))


def spine(u):
    """Point, direction towards the tail, and up, at u from the neck (0) to the hips (1), evenly spaced."""
    u = np.asarray(u, float); p = lambda w: _line(np.interp(w, _S, _Q))
    d = F.unit(p(u + 6e-3) - p(u - 6e-3)); up = np.stack([d[..., 1], -d[..., 0], 0 * u], -1)
    return p(u), d, up


def girth(u):
    return .27 + .30 * np.sin(np.pi * np.clip((np.asarray(u, float) - .14) / .95, 0, 1)) ** 1.1


def torso():
    u = np.linspace(-.04, 1.04, 26); c, d, up = spine(u); r = girth(u)
    r = r * np.sqrt(np.clip(1 - (np.abs(u - .5) / .5401) ** 14, 0, 1)); th = np.linspace(0, 2 * np.pi, 24, endpoint=False)
    v = np.stack([c[i] + r[i] * (math.cos(a) * up[i] + math.sin(a) * Z) for i in range(26) for a in th]); f = []
    for i in range(25):
        for j in range(24):
            a, b = i * 24 + j, i * 24 + (j + 1) % 24
            f += [[a, a + 24, b], [b, a + 24, b + 24]]
    p = F.part(v, f, np.zeros(len(v)))
    return p if np.sum(np.cross(v[p["f"][:, 0]], v[p["f"][:, 1]]) * v[p["f"][:, 2]]) > 0 else F.part(v, p["f"][:, ::-1], np.zeros(len(v)))


def place(p, u, side=0.0, lean=0.0, size=1.0, spin=0.0, sink=.05):
    """Stand a part (growing along +Y) on the back at u. side turns round the body, lean tips it towards the tail."""
    c, d, up = (x for x in spine(u)); s = math.radians(side)
    out = math.cos(s) * up + math.sin(s) * Z; across = np.cross(out, d)
    m = np.column_stack([-d, out, np.cross(-d, out)])
    return F.move(p, m @ F.turn(Z, lean) @ F.turn(Y, spin), c + out * (float(girth(u)) - sink), size)


def ridge(kind):
    P, L = place, leaf; out = []; row = lambda a, b, n: np.linspace(a, b, n); hump = lambda u: .55 + .45 * math.sin(math.pi * u)
    if kind == "fire":
        s = spike(.62, .17, bend=50, taper=1.2)
        out = [P(s, u, size=1.15 - .7 * i / 8) for i, u in enumerate(row(.03, .92, 9))]; how = "sweep, row"
    elif kind in ("water", "sand"):
        n = 60; u = row(.0, .95, n); c, d, up = spine(u)
        h = (.42 + .10 * np.cos(u * 34)) * np.sin(np.pi * np.clip(u / .95, 0, 1)) ** .5 if kind == "water" else .1 + .3 * ((u * 4.2) % 1) ** 1.4 * (1 - ((u * 4.2) % 1) ** 14)
        base, top = c + up * (girth(u) - .08)[:, None], c + up * (girth(u) + h)[:, None]
        poly = np.vstack([base[:, :2], top[::-1, :2]])
        out = [F.inflate(poly, .3 if kind == "water" else .85, .13)]
        g = np.clip((out[0]["v"][:, 1] - np.interp(-out[0]["v"][:, 0], -c[:, 0], c[:, 1] + girth(u))) / .45, 0, 1); out[0]["t"] = g; how = "inflate, one strip"
    elif kind == "nature":
        out = [P(L(1.0, .52, .35, bend=-.22), .05 + .02 * (i % 2), side=a, lean=52 + 8 * (i % 2), spin=90, size=1 - .15 * abs(a) / 120) for i, a in enumerate(row(-125, 125, 9))]; how = "leaf, collar"
    elif kind == "electric":
        z = np.array([(-.14, 0), (.14, 0), (.10, .34), (.24, .30), (-.02, .82), (-.03, .46), (-.16, .5)])
        out = [P(F.inflate(z, .45), u, side=a, lean=20, size=1.05 - .5 * u) for u in row(.05, .9, 6) for a in (-26, 26)]; how = "inflate, pairs"
    elif kind == "smoke":
        out = [P(L(.46, .5, .4), u, side=a, lean=62, spin=90) for u in row(.1, .82, 6) for a in (-34, 0, 34)]; how = "leaf, rows"
    elif kind == "dark":
        out = [P(L(1.15, .75, .3, belly=.36, bend=-.25), .06 + .03 * (i % 2), side=a, lean=70, spin=90, size=1.0) for i, a in enumerate(row(-110, 110, 7))]; how = "leaf, collar"
    elif kind == "earth":
        out = [P(F.lathe(np.array([(0, 0), (.5, 0), (.48, .1), (.36, .13), (.34, .2), (0, .22)]), 8, True), u, size=.8 + .35 * hump(u), lean=8) for u in row(.12, .9, 6)]; how = "lathe, row"
    elif kind == "light":
        out = [P(L(1.35, .3, .3, belly=.62), .04, side=a, lean=26, spin=90, size=1.05 - .3 * abs(a) / 120) for a in row(-115, 115, 13)]; how = "leaf, fan"
    elif kind == "ice":
        r = np.random.default_rng(2)
        out = [P(F.sweep("far", length=.75, radius=.15, tip=.05, shoulder=.62, facets=5, facet=1., flare=0), u, side=r.uniform(-20, 20), lean=r.uniform(8, 34), size=.55 + .75 * math.exp(-((u - .38) / .22) ** 2)) for u in row(.05, .9, 11)]; how = "crystal, row"
    elif kind == "wind":
        out = [P(L(.85, .26, .3, belly=.55), u, side=a, lean=70, size=1 - .35 * u) for u in row(.02, .8, 8) for a in (-14, 14)]; how = "leaf, rows"
    elif kind == "steam":
        vent = F.lathe(np.array([(0, 0), (.2, 0), (.17, .22), (.23, .27), (.22, .34), (.13, .34), (.11, .2), (0, .18)]), 12)
        out = [P(L(.5, .5, .4, belly=.55), u, lean=24) for u in (.03, .15, .27)] + [P(vent, u, side=a, lean=18) for u in (.42, .58, .74) for a in (-24, 24)]; how = "leaf + lathe"
    elif kind == "rock":
        out = [P(F.rock((.66, .5, .74), i, 2, 6, .1), u, sink=.14) for i, u in enumerate((.2, .47, .74))]; how = "blocks"
    elif kind == "metal":
        out = [P(L(.62, .5, .22, belly=.5), u, lean=60, spin=90, size=1.1 - .4 * u) for u in row(.0, .8, 10)]; how = "leaf, overlapping"
    elif kind == "lava":
        cone = F.lathe(np.array([(0, 0), (.34, 0), (.26, .22), (.2, .46), (.15, .5), (.1, .44), (.08, .3), (0, .26)]), 7, True)
        out = [P(cone, u, size=s) for u, s in ((.16, .8), (.36, 1.15), (.58, 1.3), (.8, .95))]; how = "lathe, row"
    elif kind == "poison":
        out = [P(F.ball(.2, .85), u, side=a, size=1.15 - .6 * u, sink=.03) for u in row(.02, .7, 7) for a in (-28, 28)]; how = "ball, pairs"
    elif kind == "psychic":
        a = np.radians(row(-140, 140, 17)); o = np.column_stack([np.sin(a), -np.cos(a)]); w = .30 * np.cos(a / 2 * 1.28)[:, None]
        cres = np.vstack([o, (o * (1 - w * 1.3))[::-1][1:-1]]) * .36
        out = [P(F.move(F.inflate(cres, .8, .08), F.turn(Y, 90), (0, .36, 0)), u, size=.65 + .75 * i / 5) for i, u in enumerate(row(.04, .82, 6))]; how = "inflate, row"
    else:
        r = np.random.default_rng(9)
        for i, u in enumerate(row(.03, .9, 9)):
            s = [spike(.75, .15, bend=70), spike(.5, .2, bend=-20, facets=4, facet=1.), F.inflate(np.array([(-.14, 0), (.14, 0), (.1, .34), (.24, .3), (-.02, .82), (-.03, .46), (-.16, .5)]), .5)][i % 3]
            out.append(P(s, u, side=(-1) ** i * r.uniform(12, 34), lean=r.uniform(-8, 34), size=r.uniform(.7, 1.2)))
        how = "mixed, row"
    return F.join(out), how
