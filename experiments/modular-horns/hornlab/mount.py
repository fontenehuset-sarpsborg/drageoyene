"""Sockets: where a horn meets a head, and what it must keep clear of."""
import numpy as np

from .core import SINK, unit

# One entry per head shape and age. All numbers in head widths, for the right side.
HEADS = {
    "clay": dict(position=[-0.075, 0.312, 0.236], out=[-0.42, 0.80, 0.36], scale=1.0,
                 free=[dict(name="eye", centre=[0.36, 0.055, 0.30], radius=0.17),
                       dict(name="wing", centre=[-1.75, -0.85, 0.45], radius=0.45)]),
}


def frame(socket):
    """Rows: horn +X (towards the snout), +Y (out of the skull), +Z."""
    y = unit(np.array(socket["out"], float))
    x = unit(np.array([1.0, 0, 0]) - y[0] * y)
    return np.array([x, y, np.cross(x, y)])


def seat(built, socket):
    """Move a finished horn onto its socket. The left horn is recognised and placed on the other side."""
    m, o = frame(socket), np.array(socket["position"], float)
    flip = np.array([1, 1, -1.0]) if built["mirror"] else np.ones(3)
    parts = [{**p, "v": ((p["v"] * flip) @ m * socket["scale"] + o) * flip, "n": ((p["n"] * flip) @ m) * flip}
             for p in built["parts"]]
    return {**built, "parts": parts}


def fit(built, socket, head):
    """Check a seated right horn against a head mesh: dict(v, n). Distances in head widths."""
    tube = built["tube"]
    m, o, s = frame(socket), np.array(socket["position"], float), socket["scale"]
    place = lambda q: q @ m * s + o

    def depth(q):
        """Positive outside the head, negative inside."""
        d = np.linalg.norm(q[:, None] - head["v"][None], axis=-1)
        k = np.argmin(d, 1)
        return np.sum((q - head["v"][k]) * head["n"][k], -1)

    th = np.linspace(0, 2 * np.pi, 24, endpoint=False)
    p = tube.p
    sink = SINK * p["radius"] / p["length"]
    rim = depth(place(tube.surface(np.full(24, -sink), th)))
    # Free length starts where the horn has cleared the skull by one root radius.
    t0 = min(0.45, 1.3 * p["radius"] / p["length"])
    T, H = np.meshgrid(np.linspace(t0, 1, 60), th, indexing="ij")
    skin = place(tube.surface(T, H).reshape(-1, 3))
    out = dict(root_covered=bool(rim.max() < 0), root_show=float(rim.max()), skull=float(depth(skin).min()),
               between=2 * float(place(tube.surface(np.linspace(0, 1, 60)[:, None], th[None]).reshape(-1, 3))[:, 2].min()))
    all_skin = place(np.concatenate([p["v"] for p in built["parts"]]))
    for z in socket["free"]:
        out[z["name"]] = float(np.linalg.norm(all_skin - z["centre"], axis=1).min() - z["radius"])
    return out
