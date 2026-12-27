"""Arrange several horns so four views agree and no horn hides another."""
import math

import numpy as np

from .core import build

VIEWS = {  # camera side in the sheet's own axes. The front picture shows the horns in profile.
    "front": (np.array([1.0, 0, 0]), np.array([0, 0, 1.0])),   # (picture right, towards camera)
    "left": (np.array([0, 0, -1.0]), np.array([1.0, 0, 0])),   # the sheet's own left, as with a dragon facing us
    "back": (np.array([-1.0, 0, 0]), np.array([0, 0, -1.0])),
    "right": (np.array([0, 0, 1.0]), np.array([-1.0, 0, 0])),
}
SHAPE = {4: (2, 2), 6: (3, 2), 12: (4, 3)}  # columns, levels


def cells(kind, n):
    """Cell coordinates (x, level, z) per horn, in whole cells."""
    cols, levels = SHAPE.get(n) or (math.ceil(math.sqrt(n)), math.ceil(n / math.ceil(math.sqrt(n))))
    if kind == "grid":       # the ordinary sheet: everything in one plane
        return [(i % cols, levels - 1 - i // cols, 0) for i in range(n)]
    if kind == "stack":      # one tower
        return [(0, n - 1 - i, 0) for i in range(n)]
    if kind == "diagonal":   # every level is a diagonal, so it looks like the grid from all four sides
        return [(i % cols, levels - 1 - i // cols, i % cols) for i in range(n)]
    if kind == "floor":      # one diagonal on the ground
        return [(i, 0, i) for i in range(n)]
    raise ValueError(kind)


def arrange(recipes, kind, detail="game", gap=0.14, size=1.0):
    """Every horn scaled to fill its cell. Returns items for glb.write and the scale of each horn."""
    items = []
    for r, c in zip(recipes, cells(kind, len(recipes))):
        b = build({k: v for k, v in r.items() if k != "rings"}, detail)
        v = np.concatenate([p["v"] for p in b["parts"]])
        lo, hi = v.min(0), v.max(0)
        s = size * (1 - gap) / (hi - lo).max()
        parts = [{**p, "v": (p["v"] - (lo + hi) / 2) * s} for p in b["parts"]]
        items.append(dict(name=r["id"], built={**b, "parts": parts}, translation=[x * size for x in c],
                          extras=dict(scale=s, centre=((lo + hi) / 2).tolist())))
    return items


def visible(items, px=512):
    """Share of every horn's own outline that is seen in each view, and its height in a 1024 picture."""
    allv = np.concatenate([p["v"] + it["translation"] for it in items for p in it["built"]["parts"]])
    centre = (allv.min(0) + allv.max(0)) / 2
    span = np.ptp(allv, 0).max() * 1.04
    out = {}
    for name, (right, toward) in VIEWS.items():
        depth = np.full((px, px), -np.inf); owner = np.full((px, px), -1)
        alone = []
        for k, it in enumerate(items):
            mask = np.zeros((px, px), bool)
            for p in it["built"]["parts"]:
                v = p["v"] + it["translation"] - centre
                xy = np.stack([v @ right, v[:, 1]], 1) / span * px + px / 2
                z = v @ toward
                for t in p["f"]:
                    raster(xy[t], z[t], depth, owner, mask, k)
            alone.append(int(mask.sum()))
        out[name] = [float((owner == k).sum() / max(a, 1)) for k, a in enumerate(alone)]
    tall = [float(max(np.ptp(np.concatenate([p["v"] for p in it["built"]["parts"]]), 0)) / span * 1024) for it in items]
    return dict(share=out, worst=min(min(s) for s in out.values()),
                clean=sum(all(out[v][k] > 0.98 for v in out) for k in range(len(items))), pixels=min(tall))


def raster(q, z, depth, owner, mask, k):
    lo = np.maximum(np.floor(q.min(0)).astype(int), 0)
    hi = np.minimum(np.ceil(q.max(0)).astype(int), mask.shape[0] - 1)
    if (hi < lo).any():
        return
    x, y = np.arange(lo[0], hi[0] + 1) + 0.5, np.arange(lo[1], hi[1] + 1)[:, None] + 0.5
    (ax, ay), (bx, by), (cx, cy) = q
    den = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy)
    if abs(den) < 1e-9:
        return
    u = ((by - cy) * (x - cx) + (cx - bx) * (y - cy)) / den
    v = ((cy - ay) * (x - cx) + (ax - cx) * (y - cy)) / den
    inside = (u >= 0) & (v >= 0) & (u + v <= 1)
    d = u * z[0] + v * z[1] + (1 - u - v) * z[2]
    s = (slice(lo[1], hi[1] + 1), slice(lo[0], hi[0] + 1))
    mask[s] |= inside
    win = inside & (d > depth[s])
    depth[s] = np.where(win, d, depth[s]); owner[s] = np.where(win, k, owner[s])
