"""Modular horn laboratory. Run from this folder.

python lab.py horns  out/horns.glb           the 12 horns on a wall         [--detail show|game|far]
python lab.py heads  out/heads.glb           pairs on the neutral clay head [--age baby|young|adult]
python lab.py ages   out/ages.glb            four horns, three ages
python lab.py params out/params.glb          one horn, one parameter at a time
python lab.py one    out/x.glb --id ram-coil one horn, both sides, ready to attach
python lab.py tripo  out/tripo               sheets for 4, 6 and 12 horns (GLB; pictures with blender/render.py)
python lab.py split  in.glb out/split.glb    take a file with loose horns apart and straighten each one up [--expect 12]
python lab.py bend   in.glb out/bend.glb     the same horns, original and edited, then remade with a ring
python lab.py random out/blind.glb           horns the hybrid method has not been tuned on [--seed 7]
python lab.py score  rough.glb out/blind.json  measure split against the known answers next to a random/horns file
python lab.py outline out/outline.json       how alike the 12 outlines are at phone size
python lab.py measure out/measure.json       triangles, open edges, gaps, fit and time
"""
import argparse
import copy
import json
import math
import time
from pathlib import Path

import numpy as np

from hornlab import glb, hybrid
from hornlab.core import SINK, AGES, DETAIL, build, edges_open, for_age, unit
from hornlab.layout import SHAPE, arrange, visible
from hornlab.mount import HEADS, fit, seat

HERE = Path(__file__).parent
SETS = {4: ["ember-arc", "night-sickle", "ram-coil", "storm-fork"],
        6: ["ember-arc", "night-sickle", "ram-coil", "storm-fork", "dune-ibex", "tide-drill"]}


def recipes():
    return json.loads((HERE / "recipes/horns.json").read_text())


def plain(v, f, coat="ivory", name="horn"):
    """A part from bare triangles."""
    n = np.zeros_like(v)
    fn = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]])
    for k in range(3):
        np.add.at(n, f[:, k], fn)
    return dict(name=name, coat=coat, v=v, n=unit(n), f=f, uv=np.full((len(v), 2), 0.5), shade=np.ones(len(v)))


def clay():
    g = glb.read(HERE / "testdata/head.glb")
    out = []
    for m in np.unique(g["mesh"]):
        used, inv = np.unique(g["f"][g["mesh"] == m], return_inverse=True)
        v, f = hybrid.weld(g["v"][used], inv.reshape(-1, 3), 1e-6)[:2]
        f = f[hybrid.area(v, f) > 1e-10]
        out.append(plain(v, f, "head" if m == 0 else "eye", "head"))
    return out


def on_head(recipe, detail="show", head=None):
    s = HEADS["clay"]
    return dict(parts=(clay() if head is None else head) + seat(build(recipe, detail), s)["parts"] + seat(build(recipe, detail, True), s)["parts"])


def centred(b):
    v = np.concatenate([p["v"] for p in b["parts"]])
    return -(v.min(0) + v.max(0)) / 2


def wall(rs, detail, cols=4, dx=1.85, dy=2.1):
    items = []
    for i, r in enumerate(rs):
        b = build(r, detail)
        at = centred(b) + [(i % cols) * dx, -(i // cols) * dy, 0]
        items.append(dict(name=r["id"], built=b, translation=at, extras=dict(recipe=r)))
    return items


def cmd_horns(a):
    items = wall(recipes(), a.detail)
    size = glb.write(a.out, items)
    truth(a.out, items)
    print(size, "bytes")


def truth(path, items):
    """Known answers for score(): where root, tip and centreline of every horn really are."""
    rows = []
    for it in items:
        t = it["built"]["tube"]
        rows.append(dict(id=it["name"], line=(t.c[::4] + it["translation"]).tolist(), radius=t.p["radius"],
                         sink=SINK * t.p["radius"], length=t.p["length"], root_dir=t.f[0, 2].tolist(),
                         branches=len(it["extras"]["recipe"].get("branches", []))))
    Path(path).with_suffix(".truth.json").write_text(json.dumps(rows))


def cmd_heads(a):
    head = clay()
    items = [dict(name=r["id"], built=on_head(r if a.age == "adult" else for_age(r, a.age), a.detail, head),
                  translation=[(i % 4) * 2.7, -(i // 4) * 2.75, 0]) for i, r in enumerate(recipes())]
    print(glb.write(a.out, items), "bytes")


def cmd_ages(a):
    head, items = clay(), []
    by = {r["id"]: r for r in recipes()}
    for i, k in enumerate(["ember-arc", "ram-coil", "storm-fork", "night-sickle"]):
        for j, age in enumerate(AGES):
            items.append(dict(name=f"{k}-{age}", built=on_head(for_age({**by[k], "rings": [dict(at=.3)]}, age), a.detail, head),
                              translation=[j * 2.5, -i * 2.45, 0]))
    print(glb.write(a.out, items), "bytes")


PARAMS = [
    ("ember-arc", "length", [dict(length=.8), dict(length=1.3), dict(length=1.9)]),
    ("ember-arc", "radius", [dict(radius=.13), dict(radius=.20), dict(radius=.28)]),
    ("ember-arc", "bend", [dict(bend=10, hook=0), dict(bend=80, hook=0), dict(bend=190, hook=0)]),
    ("storm-screw", "turns", [dict(turns=.8, coat="tide"), dict(turns=1.75, coat="tide"), dict(turns=2.8, pitch=50, coat="tide")]),
    ("dune-ibex", "ridges", [dict(ridges=0), dict(ridges=6), dict(ridges=14, step=1.0)]),
    ("ember-arc", "rings", [dict(rings=[dict(at=.2)]), dict(rings=[dict(at=.2, width=.6), dict(at=.42, width=.2, coat="silver")]),
                            dict(length=1.7, radius=.24, rings=[dict(at=.18, round=1, height=.2), dict(at=.30, round=1, height=.2), dict(at=.62)])]),
]


def cmd_params(a):
    by, items = {r["id"]: r for r in recipes()}, []
    for i, (k, name, tries) in enumerate(PARAMS):
        for j, t in enumerate(tries):
            b = build({**by[k], **t}, a.detail)
            items.append(dict(name=f"{name}-{j}", built=b, translation=centred(b) + [(i % 3) * 5.6 + j * 1.7, -(i // 3) * 2.6, 0]))
    print(glb.write(a.out, items), "bytes")


def cmd_one(a):
    r = next(r for r in recipes() if r["id"] == a.id)
    r = r if a.age == "adult" else for_age(r, a.age)
    items = []
    for side, mirror in (("R", False), ("L", True)):
        b = build(r, a.detail, mirror)
        rep = b["report"]
        items.append(dict(name=f"horn.{side}", built=b, extras=dict(
            attach="root centre at origin, +Y out of the skull, +X towards the snout", unit="head widths",
            root=rep["root"], tip=rep["tip"], age=a.age, recipe=r)))
    print(glb.write(a.out, items), "bytes", b["report"])


def cmd_tripo(a):
    out = Path(a.out); out.mkdir(parents=True, exist_ok=True)
    by = {r["id"]: r for r in recipes()}
    rows = {}
    for n in (4, 6, 12):
        ids = SETS.get(n, list(by))
        for kind in ("grid", "stack", "floor", "diagonal"):
            v = visible(arrange([by[i] for i in ids], kind))
            rows[f"{n}-{kind}"] = dict(clean=v["clean"], worst=round(v["worst"], 3), pixels=round(v["pixels"]))
            print(n, kind, rows[f"{n}-{kind}"])
        items = arrange([by[i] for i in ids], "diagonal", "show")
        glb.write(out / f"horns-{n}.glb", items)
        for it in items:  # the known answers follow the scaling
            t, k, c = it["built"]["tube"], it["extras"]["scale"], np.array(it["extras"]["centre"])
            t.c = (t.c - c) * k
            t.p = {**t.p, "radius": t.p["radius"] * k, "length": t.p["length"] * k}
            it["extras"]["recipe"] = by[it["name"]]
        truth(out / f"horns-{n}.glb", items)
    (out / "layouts.json").write_text(json.dumps(rows, indent=1))


def textured(g, piece, v):
    """The piece with moved points v, wearing the picture and texture coordinates it had in the file."""
    n = len(piece["faces"])
    mat = g["material"][piece["faces"][0]]
    pic = g["picture"](mat) if mat >= 0 else None
    base = plain(v, piece["f"])
    if pic is None:
        return base
    f = piece["f"][:n]
    uv = g["uv"][g["f"][piece["faces"]]].reshape(-1, 2)
    key, first, inv = np.unique(np.column_stack([f.reshape(-1), np.round(uv, 6)]), axis=0, return_index=True, return_inverse=True)
    at = f.reshape(-1)[first]
    return dict(name="horn", coat=pic, v=v[at], n=base["n"][at], uv=uv[first], shade=np.ones(len(at)), f=inv.reshape(-1, 3))


def horns_in(path, expect=None):
    g = glb.read(path)
    pieces, rep = hybrid.separate(g["v"], g["f"], expect)
    pieces.sort(key=lambda p: (-round(p["v"].mean(0)[1] / 1.4), p["v"].mean(0)[0]))
    return pieces, rep, g


def straighten(parts, info):
    rot, o = hybrid.upright(info)
    return [{**p, "v": (p["v"] - o) @ rot.T, "n": p["n"] @ rot.T} for p in parts]


def cmd_split(a):
    pieces, rep, g = horns_in(a.src, a.expect)
    print(rep)
    items = []
    for i, p in enumerate(pieces):
        info = hybrid.analyse(p)
        extra = [plain(v, f, name="extra") for v, f in p["extras"]]
        m = info["main"]
        items.append(dict(name=f"horn-{i + 1:02}", built=dict(parts=straighten([textured(g, p, p["v"])] + extra, info)),
                          translation=[(i % 4) * 2.2, -(i // 4) * 2.3, 0],
                          extras=dict(length=m["length"], root_radius=float(m["r"][2]), turn=m["turn"], certainty=info["certainty"],
                                      flat_root=info["flat_root"], doubt=info["doubt"], branches=[b["at"] for b in info["branches"]])))
        print(items[-1]["name"], {k: (round(v, 3) if isinstance(v, float) else v) for k, v in items[-1]["extras"].items()})
    print(glb.write(a.out, items), "bytes")


EDITS = [{}, dict(length=1.35), dict(thickness=1.3), dict(bend=45), dict(curl=0.4)]


def cmd_bend(a):
    pieces, _, g = horns_in(a.src, a.expect)
    coats = [r["coat"] for r in recipes()]
    items = []
    for i, p in enumerate(pieces):
        info = hybrid.analyse(p)
        rows = [[textured(g, p, hybrid.reshape(p, info, e)["v"])] for e in EDITS]
        rows.append(hybrid.remake(info, None, "game", coats[i % len(coats)], [dict(at=.3)])["parts"])
        items += [dict(name=f"{i}-{k}", built=dict(parts=straighten(q, info)), translation=[i * 2.1, -k * 2.3, 0])
                  for k, q in enumerate(rows)]
    print(glb.write(a.out, items), "bytes")


def cmd_random(a):
    """Shapes drawn at random inside each family. Never used while the method was made."""
    g = np.random.default_rng(a.seed)
    u = lambda lo, hi: float(g.uniform(lo, hi))
    rs = []
    for i in range(a.count):
        kind = ["arc", "coil", "fork", "straight", "arc", "blade"][i % 6]
        r = dict(id=f"{kind}-{i}", length=u(1, 2.2), radius=u(.13, .24), taper=u(.8, 1.4), tip=u(.05, .15), aspect=u(.8, 1.15), splay=u(0, 40), coat="ivory")
        if kind == "arc":
            r.update(bend=u(20, 170), bias=u(-.8, .6), hook=u(-60, 40), ridges=int(g.integers(0, 10)), ridge=u(.05, .2))
        if kind == "coil":
            r.update(length=u(2, 3), turns=u(.8, 1.6), pitch=u(14, 60), tighten=u(.2, .6), upright=u(0, 1))
        if kind == "fork":
            r.update(bend=u(20, 70), hook=u(-50, 0), branches=[dict(at=u(.25, .6), az=u(150, 210), angle=u(45, 70), length=u(.35, .6), radius=u(.65, .85), bend=u(20, 50))])
        if kind == "straight":
            r.update(bend=u(0, 20), twist=u(0, 1.6), flutes=3, flute=u(.05, .25))
        if kind == "blade":
            r.update(aspect=u(.38, .6), bend=u(30, 120), swell=u(0, .3))
        rs.append(r)
    items = wall(rs, "show", 6, 2.9, 2.9)
    # Lay every horn at its own angle, since a generated file need not stand straight.
    for it in items:
        q = unit(g.normal(size=4)) if a.turn else np.array([0, 0, 0, 1.0])
        m = glb._quat(q)
        t = it["built"]["tube"]
        for p in it["built"]["parts"]:
            p["v"], p["n"] = p["v"] @ m.T, p["n"] @ m.T
        t.c, t.f = t.c @ m.T, t.f @ m.T
        it["translation"] = m @ centred(dict(parts=[dict(v=np.concatenate([p["v"] for p in it["built"]["parts"]]) @ m)])) + 0
        i = items.index(it)
        it["translation"] = it["translation"] + [(i % 6) * 3.0, -(i // 6) * 3.0, 0]
    glb.write(a.out, items)
    truth(a.out, items)


def cmd_score(a):
    known = json.loads(Path(a.truth or Path(a.src).with_suffix(".truth.json")).read_text())
    t0 = time.perf_counter()
    g = glb.read(a.src)
    pieces, rep = hybrid.separate(g["v"], g["f"], len(known))
    split = time.perf_counter() - t0
    print(rep)
    rows = []
    for p in pieces:
        k = min(known, key=lambda t: np.linalg.norm(np.array(t["line"]).mean(0) - p["v"].mean(0)))
        line = np.array(k["line"]); R = k["radius"]
        t0 = time.perf_counter()
        try:
            info = hybrid.analyse(p)
        except Exception as e:  # a failed horn is a result too
            rows.append(dict(id=k["id"], error=repr(e))); print(rows[-1]); continue
        spent = time.perf_counter() - t0
        m = info["main"]
        base = line[0] - np.array(k["root_dir"]) * k["sink"]
        d = np.linalg.norm(line[:, None] - hybrid.resample(m["c"], 200)[None], axis=-1).min(1)
        ang = math.degrees(math.acos(np.clip(unit(m["c"][1] - m["c"][0]) @ k["root_dir"], -1, 1)))
        same = np.abs(hybrid.reshape(p, info, {})["v"] - p["v"]).max()
        # Largest growth of any edge, counted against a normal edge so slivers do not dominate.
        pairs = np.concatenate([p["f"][:, [0, 1]], p["f"][:, [1, 2]], p["f"][:, [2, 0]]])
        span = lambda v: np.linalg.norm(v[pairs[:, 0]] - v[pairs[:, 1]], axis=1)
        e0 = span(p["v"]); e0 = np.maximum(e0, np.median(e0) * 0.5)
        torn = lambda v, p: (span(v) / e0).max()
        worst = 0
        for e in EDITS[1:] + [dict(length=.7), dict(twist=.25), dict(splay=30)]:
            v = hybrid.reshape(p, info, e)["v"]
            worst = max(worst, float(torn(v, p)))
        re = hybrid.remake(info)
        dev = hybrid.gap_to(p["v"][::6], re["parts"][0]["v"], re["parts"][0]["f"])
        row = dict(id=k["id"], triangles=len(p["f"]), seconds=round(spent, 2),
                   root_ok=bool(np.linalg.norm(m["c"][0] - base) < 0.6 * R), root_off=round(float(np.linalg.norm(m["c"][0] - base) / R), 2),
                   root_angle=round(ang, 1), tip_off=round(float(np.linalg.norm(info["tip"] - line[-1])), 3),
                   line_worst=round(float(d.max()), 3), length=round(m["length"] / (k["length"] + k["sink"]), 3),
                   branches=f"{len(info['branches'])}/{k['branches']}", certainty=round(info["certainty"], 2),
                   stretch=round(worst, 2), doubt=len(info["doubt"]), unchanged=float(same), remade=re["report"]["triangles"], lost_branches=re["missed"],
                   remade_mean=round(float(dev.mean()), 4), remade_p99=round(float(np.quantile(dev, .99)), 3))
        rows.append(row); print(row)
    ok = [r for r in rows if "error" not in r]
    good = [r for r in ok if r["root_ok"] and r["root_angle"] < 15 and r["line_worst"] < .08 and abs(r["length"] - 1) < .08 and len(set(r["branches"].split("/"))) == 1 and r["stretch"] < 3]
    total = dict(known=len(known), found=len(pieces), split_seconds=round(split, 2), errors=len(rows) - len(ok), good=len(good),
                 root_ok=sum(r["root_ok"] for r in ok), median_seconds=float(np.median([r["seconds"] for r in ok])))
    print(total)
    Path(a.out).write_text(json.dumps(dict(total=total, rows=rows), indent=1))


def cmd_outline(a):
    """How alike are the outlines? Horn pairs on the head, dragon about 65 pixels wide, side and three-quarter view."""
    from hornlab.layout import raster
    head = clay()
    masks = {}
    px, span = 64, 4.6  # 4.6 head widths in 64 pixels: about the size of a head on a 65 pixel dragon, times two
    for r in recipes():
        parts = on_head(r, "game", [])["parts"]
        views = []
        for az in (0, 40):
            c, s = math.cos(math.radians(az)), math.sin(math.radians(az))
            m = np.zeros((px, px), bool); d = np.full((px, px), -np.inf); o = np.full((px, px), -1)
            for p in parts:
                q = np.stack([p["v"][:, 0] * c - p["v"][:, 2] * s, p["v"][:, 1]], 1) / span * px + [px * .62, px * .3]
                for t in p["f"]:
                    raster(q[t], np.zeros(3), d, o, m, 0)
            views.append(m)
        masks[r["id"]] = views
    ids = list(masks)
    like = np.array([[np.mean([(x & y).sum() / max((x | y).sum(), 1) for x, y in zip(masks[i], masks[j])]) for j in ids] for i in ids])
    np.fill_diagonal(like, 0)
    rows = {k: dict(nearest=ids[int(like[i].argmax())], overlap=round(float(like[i].max()), 2)) for i, k in enumerate(ids)}
    for k, v in rows.items():
        print(k, v)
    Path(a.out).write_text(json.dumps(rows, indent=1))


def cmd_measure(a):
    head = clay()[0]
    rows = []
    for r in recipes():
        row = dict(id=r["id"], family=r["family"])
        for d in DETAIL:
            build(r, d)
            t = [0.0] * 5
            for i in range(5):
                s = time.perf_counter(); b = build(r, d); t[i] = time.perf_counter() - s
            row[d] = dict(triangles=b["report"]["triangles"], ms=round(float(np.median(t)) * 1000), open=sum(edges_open(p) for p in b["parts"]))
        row["bytes"] = glb.write("/tmp/_m.glb", [dict(name="h", built=build(r, "game"))])
        row["gap"], row["fold"] = round(b["report"]["gap"], 3), round(b["report"]["fold"], 2)
        for age in AGES:
            f = fit(build(for_age(r, age), "game"), HEADS["clay"], head)
            row[age] = {k: (v if isinstance(v, bool) else round(v, 3)) for k, v in f.items()}
        rows.append(row)
        print(row["id"], row["show"], row["game"], row["far"], row["bytes"], row["adult"])
    Path(a.out).write_text(json.dumps(rows, indent=1))


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("command", choices=[k[4:] for k in dir() if k.startswith("cmd_")])
    ap.add_argument("paths", nargs="+")
    ap.add_argument("--detail", default="show", choices=DETAIL); ap.add_argument("--age", default="adult", choices=AGES)
    ap.add_argument("--id", default="ember-arc"); ap.add_argument("--expect", type=int); ap.add_argument("--truth")
    ap.add_argument("--seed", type=int, default=7); ap.add_argument("--count", type=int, default=24); ap.add_argument("--turn", action="store_true")
    a = ap.parse_args()
    a.out = a.paths[-1]; a.src = a.paths[0]
    Path(a.out).parent.mkdir(parents=True, exist_ok=True)
    globals()["cmd_" + a.command](a)
