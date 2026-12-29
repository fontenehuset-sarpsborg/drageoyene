"""Take a GLB with several loose horns apart and make each one adjustable.

separate() -> pieces, analyse() -> root, tip, centreline and thickness, then either
bend the original triangles (reshape) or lay a clean mesh over the measured shape (remake).
Only numpy. Works on any static, uncompressed GLB. Knows nothing about our own recipes.
"""
import heapq
import math

import numpy as np

from .core import DEFAULTS, FINE, Tube, smooth, unit

EXPECT = 48  # stations along a measured horn
AROUND = 32  # directions around it


# ---------- taking the file apart ----------

def weld(v, f, tol):
    key = np.unique(np.round(v / tol).astype(np.int64), axis=0, return_index=True, return_inverse=True)
    v2, f2 = v[key[1]], key[2].reshape(-1)[f]
    ok = (f2[:, 0] != f2[:, 1]) & (f2[:, 1] != f2[:, 2]) & (f2[:, 0] != f2[:, 2])
    return v2, f2[ok], np.flatnonzero(ok)


def components(n, f):
    parent = np.arange(n)
    while True:  # label spreading with pointer jumping
        low = parent[f].min(1)
        new = parent.copy()
        for k in range(3):
            np.minimum.at(new, parent[f[:, k]], low)
            np.minimum.at(new, f[:, k], low)
        new = new[new]
        if np.array_equal(new, parent):
            return parent
        parent = new


def area(v, f):
    return np.linalg.norm(np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]]), axis=1) / 2


def close_holes(v, f):
    """Put a lid on every open rim, such as a horn without an underside. New triangles come last."""
    e = np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]])
    _, first, count = np.unique(np.sort(e, 1), axis=0, return_index=True, return_counts=True)
    rim = e[first[count == 1]]
    if not len(rim):
        return v, f, 0
    lab = components(len(v), np.stack([rim[:, 0], rim[:, 1], rim[:, 1]], 1))[rim[:, 0]]
    lids = []
    for k in np.unique(lab):
        r = rim[lab == k]
        lids.append(np.stack([r[:, 1], r[:, 0], np.full(len(r), len(v))], 1))
        v = np.concatenate([v, v[np.unique(r)].mean(0)[None]])
    return v, np.concatenate([f, *lids]), len(lids)


def separate(v, f, expected=None):
    """Loose pieces of the file. Small extras close to a horn follow it, crumbs are dropped and listed.

    Each piece keeps `faces`, the numbers of its triangles in the file, so texture coordinates can be found again.
    """
    size = np.ptp(v, 0).max()
    v, f, kept = weld(v, f, size * 1e-6)
    label = components(len(v), f)[f[:, 0]]
    parts = []
    for k in np.unique(label):
        ff = f[label == k]
        used, inv = np.unique(ff, return_inverse=True)
        pv, pf = v[used], inv.reshape(-1, 3)
        a = float(area(pv, pf).sum())
        nv, nf, holes = close_holes(pv, pf)
        parts.append(dict(v=nv, f=nf, area=a, extras=[], faces=kept[label == k], holes=holes))
    parts.sort(key=lambda p: -p["area"])
    big = [p for p in parts if p["area"] > 0.12 * np.median([q["area"] for q in parts[:max(1, expected or 1)]])]
    crumbs, notes = 0, []
    for p in parts[len(big):]:
        gap = [np.min(np.linalg.norm(b["v"][:, None] - p["v"][None, ::max(1, len(p["v"]) // 60)], axis=-1)) for b in big]
        k = int(np.argmin(gap))
        if gap[k] < 0.02 * np.ptp(big[k]["v"], 0).max() and p["area"] > 0.004 * big[k]["area"]:
            big[k]["extras"].append((p["v"], p["f"]))
        else:
            crumbs += 1
            if p["area"] > 0.01 * big[0]["area"]:
                notes.append(f"left out a piece with {p['area'] / big[0]['area']:.0%} of the largest horn's surface")
    if expected and len(big) != expected:
        notes.append(f"found {len(big)} horns, expected {expected}: some are fused or missing")
    return big, dict(horns=len(big), crumbs=crumbs, notes=notes)


# ---------- measuring one horn ----------

def graph(v, f):
    e = np.unique(np.sort(np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]), 1), axis=0)
    # Also step across each pair of triangles, so distances are less tied to the mesh pattern.
    s = np.sort(np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]), 1)
    o = np.concatenate([f[:, 2], f[:, 0], f[:, 1]])
    order = np.lexsort((s[:, 1], s[:, 0])); s, o = s[order], o[order]
    same = np.all(s[1:] == s[:-1], 1)
    e = np.concatenate([e, np.stack([o[1:][same], o[:-1][same]], 1)])
    e = e[e[:, 0] != e[:, 1]]
    w = np.linalg.norm(v[e[:, 0]] - v[e[:, 1]], axis=1)
    near = [[] for _ in v]
    for (a, b), d in zip(e.tolist(), w.tolist()):
        near[a].append((b, d)); near[b].append((a, d))
    return near


def distances(near, start):
    dist, prev = [math.inf] * len(near), [-1] * len(near)
    dist[start] = 0.0
    heap = [(0.0, start)]
    while heap:
        d, a = heapq.heappop(heap)
        if d > dist[a]:
            continue
        for b, w in near[a]:
            if d + w < dist[b]:
                dist[b] = d + w; prev[b] = a
                heapq.heappush(heap, (d + w, b))
    return np.array(dist), prev


def loops(v, f, value):
    """Closed curves where value (one number per vertex) is zero. Segments grouped by connection."""
    s = value[f] > 0
    cut = np.flatnonzero(s.any(1) & ~s.all(1))
    if not len(cut):
        return []
    tri, sg = f[cut], s[cut]
    lone = np.where(sg.sum(1) == 1, np.argmax(sg, 1), np.argmin(sg, 1))
    r = np.arange(len(tri))
    a, b, c = tri[r, lone], tri[r, (lone + 1) % 3], tri[r, (lone + 2) % 3]
    pt = lambda p, q: v[p] + (v[q] - v[p]) * (value[p] / (value[p] - value[q]))[:, None]
    ends = np.stack([np.sort(np.stack([a, b], 1), 1), np.sort(np.stack([a, c], 1), 1)], 1).reshape(-1, 2)
    ids = np.unique(ends, axis=0, return_inverse=True)[1].reshape(-1, 2)
    lab = components(ids.max() + 1, np.stack([ids[:, 0], ids[:, 1], ids[:, 1]], 1))[ids[:, 0]]
    p, q = pt(a, b), pt(a, c)
    return [(p[lab == k], q[lab == k]) for k in np.unique(lab)]


def middle(loop):
    p, q = loop
    w = np.linalg.norm(q - p, axis=1)
    return ((p + q) / 2 * w[:, None]).sum(0) / max(w.sum(), 1e-12), float(w.sum())


def extremes(v, near):
    """Ends of the shape: the tips and the root."""
    far = int(np.argmax(np.linalg.norm(v - v.mean(0), axis=1)))
    a = int(np.argmax(distances(near, far)[0]))
    da, _ = distances(near, a)
    span = da.max()
    tops = [i for i in range(len(v)) if all(da[j] <= da[i] for j, _ in near[i])]
    tops.sort(key=lambda i: -da[i])
    found, fields = [a], [da]
    for i in tops:
        if all(d[i] > 0.10 * span for d in fields):
            found.append(i); fields.append(distances(near, i)[0])
    return found, fields, span


def girth(v, f, field, level, seed):
    """Length around the shape at a distance from one end."""
    cut = loops(v, f, field - level)
    return min((middle(c) for c in cut), key=lambda m: np.linalg.norm(m[0] - v[seed]))[1] if cut else 0.0


def root_cap(v, f, at, around, inside, along):
    """The flat underside, if there is one: centre and the direction the horn leaves it. None if rounded or torn."""
    mid = v[f].mean(1)
    pick = np.linalg.norm(mid - at, axis=1) < 0.42 * around
    local = v[np.linalg.norm(v - at, axis=1) < 0.42 * around]
    g = f[pick]; m = mid[pick]
    w = np.cross(v[g[:, 1]] - v[g[:, 0]], v[g[:, 2]] - v[g[:, 0]])
    big = np.linalg.norm(w, axis=1) / 2
    n = unit(w)
    best, score = None, 0.0
    toward = unit(inside - m)
    for i in np.argsort(-big)[:160]:
        if -n[i] @ toward[i] < 0.5 or -n[i] @ along < 0.60:
            continue  # a flat side, not the underside
        if np.mean((local - m[i]) @ n[i] > 0.03 * around) > 0.03:
            continue  # the horn goes on behind it, so it is no end
        same = (n @ n[i] > 0.93) & (np.abs((m - m[i]) @ n[i]) < 0.035 * around)
        if big[same].sum() > score:
            best, score = same, big[same].sum()
    if best is None or score < 0.25 * around ** 2 / (4 * np.pi):
        return None
    out = unit((n[best] * big[best, None]).sum(0))
    return (m[best] * big[best, None]).sum(0) / score, -out, float(score)


def cap_of(v, f, line, end, size):
    """root_cap, looking from a point a little way up the rough centreline."""
    step = np.linalg.norm(np.diff(line, axis=0), axis=1).sum() / len(line)
    k = min(len(line) // 2, max(2, round(0.25 * size / step)))
    return root_cap(v, f, v[end], size, line[k], unit(line[min(k + 3, len(line) - 1)] - line[k - 2]))


def follow(v, f, near, tip, root, count=EXPECT):
    """Rough centreline from tip to root: middles of the rings at equal walking distance."""
    d, prev = distances(near, tip)
    path = [root]
    while path[-1] != tip:
        path.append(prev[path[-1]])
    path = np.array(path[::-1])
    out, sizes = [v[tip]], [0.0]
    for level in np.linspace(0, d[root], count + 1)[1:-1]:
        i = int(np.searchsorted(d[path], level))
        k = (level - d[path[i-1]]) / max(d[path[i]] - d[path[i-1]], 1e-12)
        here = v[path[i-1]] * (1 - k) + v[path[i]] * k
        cut = loops(v, f, d - level)
        if cut:
            best = min(cut, key=lambda c: np.linalg.norm((c[0] + c[1]) / 2 - here, axis=1).min())
            m, size = middle(best)
            out.append(m); sizes.append(size)
    return np.array(out[::-1]), max(sizes)


def resample(c, count):
    s = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(c, axis=0), axis=1))])
    x = np.linspace(0, s[-1], count)
    return np.stack([np.interp(x, s, c[:, i]) for i in range(3)], -1)


def relax(c, times):
    for _ in range(times):
        c = np.concatenate([c[:1], c[1:-1] * 0.5 + (c[:-2] + c[2:]) * 0.25, c[-1:]])
    return c


def slices(v, f, c, reach):
    """Cut square across the centreline. Returns the loop closest to each station."""
    d = unit(np.gradient(c, axis=0))
    out = []
    for p, n in zip(c, d):
        close = np.linalg.norm(v[f].mean(1) - p, axis=1) < reach
        cut = loops(v, f[close], (v - p) @ n) if close.any() else []
        out.append(min(cut, key=lambda q: np.linalg.norm(middle(q)[0] - p)) if cut else None)
    return out, d


def analyse(piece, root_hint=None):
    """Find root, tips, branches and centrelines of one horn. root_hint = a point near the root, if known."""
    v, f = piece["v"], piece["f"]
    near = graph(v, f)
    ends, fields, span = extremes(v, near)
    around = [girth(v, f, d, 0.10 * span, e) for e, d in zip(ends, fields)]
    order = np.argsort(around)[::-1]
    if root_hint is not None:
        r = int(np.argmin([np.linalg.norm(v[e] - root_hint) for e in ends]))
    else:
        r = int(order[0])
    # A flat underside beats thickness: blades and crystals can be widest elsewhere.
    flat = []
    for i in order[:4]:
        line, size = follow(v, f, near, ends[int(np.argmax([d[ends[i]] for d in fields]))], ends[i])
        cap = cap_of(v, f, line, ends[i], max(size, around[i]))
        flat.append((cap[2] if cap else 0.0, int(i), cap))
    if root_hint is None and max(flat, key=lambda x: x[0])[0] > 0:
        r = max(flat, key=lambda x: x[0])[1]
    second = max([a for i, a in enumerate(around) if i != r], default=0)
    sure = 1 - second / max(around[r], 1e-9)
    doubt = []
    if sure < 0:
        doubt.append("another end is thicker than the root: fused horns, a blade or a crystal")
    if not max(flat, key=lambda x: x[0])[0]:
        doubt.append("no flat underside found, root chosen by thickness")
    root = ends[r]
    tips = [e for i, e in enumerate(ends) if i != r]
    tips.sort(key=lambda e: -fields[r][e])
    # Other corners of the root's own rim are not tips.
    tips = [e for e in tips if girth(v, f, fields[ends.index(e)], 0.05 * span, e) < 0.80 * around[r]] or tips[:1]
    under = max(flat, key=lambda x: x[0])[2] if root_hint is None and max(flat, key=lambda x: x[0])[0] > 0 else None
    if under:  # corners of the underside are ends of the walk, but no tips
        tips = [e for e in tips if (v[e] - under[0]) @ under[1] > 0.06 * around[r] or np.linalg.norm(v[e] - under[0]) > 0.6 * around[r]] or tips[:1]
    lines, sizes = zip(*[follow(v, f, near, t, root) for t in tips])
    size = max(around[r], sizes[0])  # length around the thickest part
    cap = cap_of(v, f, lines[0], root, size)
    fixed = dict(rim=0.3 * size, root=v[root], cap=cap)
    main = refine(v, f, lines[0], v[tips[0]], **fixed)
    # Walking distance from the tip tells windings apart when vertices are bound to the line.
    walk = fields[ends.index(tips[0])]
    main["walk"] = 1 - walk / walk[root]
    branches = []
    for t, line in zip(tips[1:], lines[1:]):
        gap = np.array([np.linalg.norm(main["c"] - p, axis=1).min() for p in line])
        hit = np.array([main["r"][np.argmin(np.linalg.norm(main["c"] - p, axis=1))] for p in line])
        outside = np.flatnonzero(gap > hit * 0.55)
        if len(outside) < 4:
            continue
        line = line[outside[0]:]
        at = int(np.argmin(np.linalg.norm(main["c"] - line[0], axis=1)))
        b = refine(v, f, resample(relax(line, 2), max(12, len(line))), v[t], trunk=False)
        length = np.linalg.norm(np.diff(b["c"], axis=0), axis=1).sum()
        if length > 0.05 * main["length"]:
            branches.append({**b, "at": at / (len(main["c"]) - 1)})
    if branches:
        # Where a branch is still melted into the horn, the cut shows both. Bridge that stretch and measure again.
        hold, n = [], len(main["c"]) - 1
        for b in branches:
            d = np.linalg.norm(b["c"][:, None] - main["c"][None], axis=-1)
            k = np.argmin(d, 1)
            clean = max(np.median(b["r"][:len(b["r"]) // 2]), 1e-9)
            free = np.flatnonzero(d.min(1) > main["r"][k] * 0.9 + clean * 0.9)
            j = int(free[0]) if len(free) else len(b["c"]) // 2
            b["hold"] = j
            a, z = max(1, round(b["at"] * n) - 2), min(n - 1, int(k[j]) + 2)
            if not 2 <= z - a <= 0.4 * n:
                continue  # melted together along almost the whole horn: nothing clean to bridge between
            hold.append((a, z))
            b["table"][:j + 1] = np.minimum(b["table"][:j + 1], b["table"][min(j + 1, len(b["table"]) - 2)].mean() * 1.05)
            b["r"] = np.sqrt((b["table"] ** 2).mean(1))
        if hold:
            main = {**refine(v, f, main["c"], v[tips[0]], hold=hold, **fixed), "walk": main["walk"]}
    return dict(main=main, branches=branches, root=v[root], tip=v[tips[0]], certainty=float(sure), flat_root=cap is not None, doubt=doubt)


def refine(v, f, c, tip, trunk=True, rim=0.0, root=None, cap=None, hold=()):
    """Move the line to the true middle of square cuts, then measure thickness in every direction."""
    count = len(c)
    c = resample(relax(c, 3), count)
    length = np.linalg.norm(np.diff(c, axis=0), axis=1).sum()
    for turn_no in range(5):
        reach = 0.30 * length
        cut, _ = slices(v, f, c, reach)
        new = c.copy()
        for i, q in enumerate(cut):
            if q is None or i == count - 1:
                continue
            m, _ = middle(q)
            step = m - c[i]
            limit = 0.06 * length
            new[i] = c[i] + step * min(1, limit / max(np.linalg.norm(step), 1e-12))
        # The ends of the walk bend towards the rim. Trust the inside and continue it straight.
        if trunk:
            wide = int(math.ceil(rim / length * count)) if turn_no < 2 or cap else 0
            k = min(count // 3, max(3, wide))
            d = unit(new[k] - new[k + 3])
        if trunk and cap:
            x = np.linspace(0, 1, k + 1)[:, None]
            span = np.linalg.norm(new[k] - cap[0])
            new[:k + 1] = ((2*x**3 - 3*x**2 + 1) * cap[0] + (x**3 - 2*x**2 + x) * cap[1] * span
                           + (3*x**2 - 2*x**3) * new[k] - (x**3 - x**2) * d * span)
        elif trunk:
            depth = np.quantile((v[np.linalg.norm(v - root, axis=1) < rim] - new[k]) @ d, 0.95)
            ahead = np.linspace(np.clip(depth, 0.01 * length, 0.45 * length), 0, k + 1)
            new[:k + 1] = new[k] + d * ahead[:, None]
        for a, b in hold:
            x = np.linspace(0, 1, b - a + 1)[1:-1, None]
            ta, tb = (new[a] - new[a - 1]) * (b - a), (new[min(b + 1, count - 1)] - new[b]) * (b - a)
            new[a + 1:b] = ((2*x**3 - 3*x**2 + 1) * new[a] + (x**3 - 2*x**2 + x) * ta
                            + (3*x**2 - 2*x**3) * new[b] + (x**3 - x**2) * tb)
        new[-1] = tip
        c = resample(relax(new, 2), count)
    length = float(np.linalg.norm(np.diff(c, axis=0), axis=1).sum())
    # Pull the first station a little inside the end cap so it can be cut.
    probe = c.copy()
    probe[0] = c[0] + (c[1] - c[0]) * 0.25
    cut, d = slices(v, f, probe, 0.30 * length)
    frames = [np.zeros((3, 3))] * count
    e1 = unit(np.cross(np.cross(d[0], [0.31, 0.2, 0.93]), d[0]))
    for i in range(count):
        e1 = unit(e1 - (e1 @ d[i]) * d[i])
        frames[i] = np.array([e1, np.cross(d[i], e1), d[i]])
    frames = np.array(frames)
    table = np.full((count, AROUND), np.nan)
    ang = np.linspace(0, 2 * np.pi, AROUND, endpoint=False)
    for i, q in enumerate(cut):
        if q is None:
            continue
        pts = np.concatenate([q[0], (q[0] + q[1]) / 2]) - c[i]
        x, y = pts @ frames[i, 0], pts @ frames[i, 1]
        a, r = np.arctan2(y, x) % (2 * np.pi), np.hypot(x, y)
        o = np.argsort(a)
        if len(o) > 5:
            table[i] = np.interp(ang, a[o], r[o], period=2 * np.pi)
    table[-1] = 0
    # Near a fork the cut also runs through the branch. Cap each direction by its neighbours' middle value.
    for i in range(count):
        if np.isnan(table[i]).any():
            good = np.flatnonzero(~np.isnan(table).any(1))
            j = good[np.argmin(np.abs(good - i))]
            table[i] = table[j]
    girths = np.median(table, 1)
    calm = np.array([np.median(girths[max(0, i - 3):i + 4]) for i in range(count)])
    table = np.minimum(table, np.maximum(1.45 * calm, 1.0 * np.min(table, 1))[:, None])
    for a, b in hold:
        k = np.linspace(0, 1, b - a + 1)[:, None]
        table[a:b + 1] = np.minimum(table[a:b + 1], table[a] * (1 - k) + table[b] * k)
    r = np.sqrt((table ** 2).mean(1))
    turn = np.degrees(np.arccos(np.clip(np.sum(d[1:] * d[:-1], 1), -1, 1)))
    return dict(c=c, frames=frames, table=table, r=r, length=length, turn=float(turn[1:-2].sum()))


# ---------- a measured horn behaves like a recipe horn ----------

class Measured(Tube):
    """Same interface as Tube, but the shape comes from measurements instead of a formula."""

    def __init__(self, m, edit=None, start=None):
        e = {"length": 1.0, "thickness": 1.0, "bend": 0.0, "curl": 1.0, "twist": 0.0, "splay": 0.0, **(edit or {})}
        t = np.linspace(0, 1, len(m["c"]))
        self.t = np.linspace(0, 1, FINE + 1)
        fr = m["frames"]
        # Curvature read off the frames, per unit of t, then edited and put together again.
        dt = t[1] - t[0]
        u1 = np.concatenate([np.sum(np.diff(fr[:, 2], axis=0) * fr[:-1, 0], 1) / dt, [0]])
        u2 = np.concatenate([np.sum(np.diff(fr[:, 2], axis=0) * fr[:-1, 1], 1) / dt, [0]])
        u1, u2 = np.interp(self.t, t + dt / 2, u1), np.interp(self.t, t + dt / 2, u2)
        # Extra bend goes along the way the horn already turns.
        way = unit(np.array([u1.mean(), u2.mean()])) if math.hypot(u1.mean(), u2.mean()) > 1e-6 else np.array([1.0, 0])
        extra, side = math.radians(e["bend"]), math.radians(e["splay"])
        u1, u2 = u1 * e["curl"] + extra * way[0] - side * way[1], u2 * e["curl"] + extra * way[1] + side * way[0]
        f = fr[0] if start is None else start[1]
        frames = [f]
        for i in range(FINE):
            a, b = u1[i] / FINE, u2[i] / FINE
            g = f + np.array([-a * f[2], -b * f[2], a * f[0] + b * f[1]])
            d = unit(g[2]); x = unit(g[0] - (g[0] @ d) * d)
            f = np.array([x, np.cross(d, x), d])
            frames.append(f)
        self.f = np.array(frames)
        d = self.f[:, 2]
        self.scale = e["thickness"]
        length = m["length"] * e["length"]
        o = m["c"][0] if start is None else start[0]
        self.c = np.concatenate([[[0, 0, 0]], np.cumsum((d[1:] + d[:-1]) / 2, axis=0)]) / FINE * length + o
        self.table = m["table"] * e["thickness"]
        self.twist = e["twist"]
        mean = np.sqrt((self.table ** 2).mean(1))
        self.mean = np.interp(self.t, t, mean)
        R = float(np.median(mean[1:max(3, len(mean) // 8)]))
        self.p = {**DEFAULTS, "length": length, "radius": R, "flare": 0.0, "tip": 0.05}
        self.dome = 1 - 0.6 / (len(m["c"]) - 1)

    def axis_radius(self, t):
        q = np.clip(t, 0, 1)
        x = np.clip((q - self.dome) / (1 - self.dome), 0, 1)
        edge = np.interp(np.minimum(q, self.dome), self.t, self.mean)
        return edge * np.sqrt(np.maximum(0, 1 - x * x))

    def radius(self, t, th, ridges=True):
        t, th = np.broadcast_arrays(np.asarray(t, float), np.asarray(th, float))
        q = np.minimum(np.clip(t, 0, 1), self.dome)
        n = len(self.table) - 1
        i = np.minimum((q * n).astype(int), n - 1); a = q * n - i
        g = ((th - 2 * np.pi * self.twist * q) / (2 * np.pi) * AROUND) % AROUND
        j = np.floor(g).astype(int) % AROUND; b = g - np.floor(g); k = (j + 1) % AROUND
        T = self.table
        r = (T[i, j] * (1-a) + T[i+1, j] * a) * (1-b) + (T[i, k] * (1-a) + T[i+1, k] * a) * b
        x = np.clip((np.clip(t, 0, 1) - self.dome) / (1 - self.dome), 0, 1)
        return r * np.sqrt(np.maximum(0, 1 - x * x))


def bind(m, v, walk=None):
    """Coordinates of every vertex along one measured line: t, and offsets in its frame. Also the distance."""
    c = resample(m["c"], 400)
    t = np.linspace(0, 1, 400)
    s = np.linspace(0, 1, len(m["c"]))
    d = unit(np.gradient(c, axis=0))
    # Nearest station measured in radii, so a thick winding does not steal vertices from a thin one next to it.
    r = np.maximum(np.interp(t, s, m["r"]), 0.10 * m["r"].max())
    best = np.empty(len(v), int); far = np.empty(len(v))
    for a in range(0, len(v), 4000):
        q = v[a:a+4000, None] - c[None]
        x = np.linalg.norm(q, axis=-1)
        square = np.abs(np.sum(q * d[None], -1))
        cost = x / r + 0.6 * square / r
        if walk is not None:
            cost = cost + 40 * np.maximum(0, np.abs(t - walk[a:a+4000, None]) - 0.10)
        k = np.argmin(cost, 1)
        best[a:a+4000] = k; far[a:a+4000] = x[np.arange(len(k)), k] / r[k]
    f = np.stack([np.stack([np.interp(t[best], s, m["frames"][:, j, i]) for i in range(3)], -1) for j in range(3)], 1)
    q = v - c[best]
    return t[best], np.einsum("nij,nj->ni", f, q), far


def neighbours(f):
    e = np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]])
    return np.concatenate([e, e[:, ::-1]])


def soften(x, e, times, where=None):
    """Average every value with its neighbours along the mesh."""
    n = np.maximum(np.bincount(e[:, 0], minlength=len(x)), 1)
    for _ in range(times):
        y = 0.5 * x + 0.5 * np.bincount(e[:, 0], weights=x[e[:, 1]], minlength=len(x)) / n
        x = y if where is None else np.where(where, y, x)
    return x


def reshape(piece, info, edit):
    """Move the original triangles. Keeps every bump. Triangles stay in order, so texture coordinates still fit.

    edit: length, thickness, curl (factors), bend, splay (degrees), twist (turns).
    """
    v, main = piece["v"], info["main"]
    new = Measured(main, edit)
    old = Measured(main)
    twist, thick = (edit or {}).get("twist", 0.0), (edit or {}).get("thickness", 1.0)

    def carry(tube, t, local, k, tw):
        c, f = tube.at(t)
        a = 2 * np.pi * tw * t
        x = local[:, 0] * np.cos(a) - local[:, 1] * np.sin(a)
        y = local[:, 0] * np.sin(a) + local[:, 1] * np.cos(a)
        return c + (x * k)[:, None] * f[:, 0] + (y * k)[:, None] * f[:, 1] + local[:, 2:3] * f[:, 2]

    # Bind against the rebuilt line, so edit={} returns the input exactly.
    ref = dict(main, c=old.at(np.linspace(0, 1, len(main["c"])))[0], frames=old.at(np.linspace(0, 1, len(main["c"])))[1])
    t, local, far = bind(ref, v, main.get("walk"))
    # Where neighbours were bound to very different places on the line, ease the jump out over the mesh.
    e = neighbours(piece["f"])
    long = np.linalg.norm(v[e[:, 0]] - v[e[:, 1]], axis=1) + 1e-9
    jump = np.abs(t[e[:, 0]] - t[e[:, 1]]) * main["length"] / long
    torn = np.bincount(e[:, 0], weights=jump > 2.0, minlength=len(v)) > 0
    if torn.any():
        zone = soften(torn.astype(float), e, 6) > 0.004
        t = soften(t, e, 40, zone)
        c, fr = old.at(t)
        local = np.einsum("nij,nj->ni", fr, v - c)
    exact = lambda tube, m, tt: v - carry(tube, tt, m, np.ones(len(v)), 0)
    rest = exact(old, local, t)
    out = carry(new, t, local, np.full(len(v), thick), twist) + rest
    for b in info["branches"]:
        q = np.array([b["at"]])
        (c0, f0), (c1, f1) = old.at(q), new.at(q)
        a = 2 * np.pi * twist * b["at"]
        spin = np.array([[math.cos(a), math.sin(a), 0], [-math.sin(a), math.cos(a), 0], [0, 0, 1]])
        turn = f0[0].T @ spin @ f1[0]  # rows: old world axes to new
        _, _, near = bind(b, v)
        grow = (edit or {}).get("branch", 1.0)
        base = b["c"][0]
        moved = ((v - base) * grow + (base - c0[0]) * thick) @ turn + c1[0]
        w = soften(smooth(-0.25, 0.55, far - near), e, 8)[:, None]
        out = out * (1 - w) + moved * w
    return dict(v=out, f=piece["f"])


def upright(info):
    """Rotation and origin that put the root at zero, +Y out of the skull and the bend towards -X."""
    m = info["main"]
    y = unit(m["c"][2] - m["c"][0])
    lean = m["c"][-1] - m["c"][0]
    side = lean - (lean @ y) * y
    if np.linalg.norm(side) < 0.03 * m["length"]:
        side = m["c"][len(m["c"]) // 2] - m["c"][0]
        side = side - (side @ y) * y
    if np.linalg.norm(side) < 1e-9:
        side = np.cross(y, [0.0, 0, 1.0])
    x = -unit(side)
    return np.array([x, y, np.cross(x, y)]), m["c"][0]


def turned(m, rot, origin, scale):
    return {**m, "c": (m["c"] - origin) @ rot.T * scale, "frames": m["frames"] @ rot.T,
            "table": m["table"] * scale, "r": m["r"] * scale, "length": m["length"] * scale}


def remake(info, edit=None, detail="game", coat="ivory", rings=()):
    """Clean, light mesh over the measured shape with our own UVs, coats and rings. Small bumps are lost."""
    from .core import BRANCH, DETAIL, RING, Mesh, add_branch, add_tube, place_rings, ring_mesh, rows_for
    tube = Measured(info["main"], edit)
    old = Measured(info["main"])
    nrows, sides, brow = DETAIL[detail]
    mesh = Mesh("horn", coat)
    even = np.linspace(0, tube.dome, nrows + (6 if detail == "game" else 0))
    add_tube(mesh, tube, np.unique(np.concatenate([even, rows_for(tube, nrows)[-4:]])), sides, 0.0)
    blocked, missed = [], 0
    for b in info["branches"]:
        q = np.array([b["at"]])
        (c0, f0), (c1, f1) = old.at(q), tube.at(q)
        turn = f0[0].T @ f1[0]
        child = Measured(b, start=((b["c"][0] - c0[0]) @ turn + c1[0], b["frames"][0] @ turn))
        try:
            blocked.append(add_branch(mesh, tube, child, {**BRANCH, "at": b["at"], "fillet": 0.30}, brow, max(6, sides * 3 // 4)))
        except ValueError:
            missed += 1
    parts = [mesh.done()]
    for i, (ring, at, _) in enumerate(place_rings(tube, [{**RING, **r} for r in rings], blocked)):
        if at is not None:
            parts.append(ring_mesh(tube, ring, at, max(sides, 16), i, detail != "show"))
    return dict(parts=parts, tube=tube, mirror=False, missed=missed,
                report=dict(triangles=int(sum(len(p["f"]) for p in parts))))


def gap_to(points, v, f):
    """Distance from points to the nearest triangle. Exact, brute force in small blocks."""
    a, b, c = v[f[:, 0]], v[f[:, 1]], v[f[:, 2]]
    mid, size = (a + b + c) / 3, 0
    best = np.full(len(points), np.inf)
    ab, ac = b - a, c - a
    n = unit(np.cross(ab, ac))
    for s in range(0, len(points), 200):
        q = points[s:s+200]
        d = np.linalg.norm(q[:, None] - mid[None], axis=-1)
        k = np.argpartition(d, min(24, len(f) - 1), axis=1)[:, :24]
        A, AB, AC, N = a[k], ab[k], ac[k], n[k]
        ap = q[:, None] - A
        d00, d01, d11 = (AB*AB).sum(-1), (AB*AC).sum(-1), (AC*AC).sum(-1)
        d20, d21 = (ap*AB).sum(-1), (ap*AC).sum(-1)
        den = np.maximum(d00*d11 - d01*d01, 1e-18)
        y, z = (d11*d20 - d01*d21) / den, (d00*d21 - d01*d20) / den
        inside = (y >= 0) & (z >= 0) & (y + z <= 1)
        plane = np.where(inside, np.abs((ap * N).sum(-1)), np.inf)
        edge = np.full(plane.shape, np.inf)
        for o, e in ((A, AB), (A, AC), (b[k], AC - AB)):
            h = q[:, None] - o
            x = np.clip((h*e).sum(-1) / np.maximum((e*e).sum(-1), 1e-18), 0, 1)
            edge = np.minimum(edge, np.linalg.norm(h - x[..., None]*e, axis=-1))
        best[s:s+200] = np.minimum(plane, edge).min(1)
    return best
