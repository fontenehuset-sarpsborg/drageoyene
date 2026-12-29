"""Hand-painted coats. A coat is a small picture in horn coordinates: u around, v from root to tip.

It knows nothing about the shape, so one coat fits every horn, age and branch.
"""
import numpy as np

W, H = 128, 512
ONE_LINE = ("night", "storm")  # patterns that belong on the main horn only, never on its branches


def hexa(h):
    return np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], float) / 255


def ramp(v, stops):
    xs = [s[0] for s in stops]
    cs = np.array([hexa(s[1]) for s in stops])
    return np.stack([np.interp(v, xs, cs[:, i]) for i in range(3)], -1)


def ss(a, b, x):
    x = np.clip((x - a) / (b - a), 0, 1)
    return x * x * (3 - 2 * x)


def mix(a, b, k):
    return a + (b - a) * k[..., None]


def paint(name):
    v, u = np.meshgrid((np.arange(H) + 0.5) / H, (np.arange(W) + 0.5) / W, indexing="ij")
    a = u * 2 * np.pi
    if name == "ivory":
        c = ramp(v, [(0, "c99a62"), (.10, "e0bb84"), (.35, "efd4a4"), (.75, "f8e6c2"), (1, "fff4dc")])
    elif name == "sand":
        c = ramp(v, [(0, "b98249"), (.15, "d3a066"), (.55, "e8c388"), (.85, "f6dfb0"), (1, "fdeec4")])
    elif name == "night":
        c = ramp(v, [(0, "3a1f4d"), (.4, "4f2b69"), (.8, "6b3d8c"), (1, "8a57ad")])
        # Broad half moons on both sides.
        for i, m in enumerate((.19, .39, .56, .70)):
            r = .088 - i * .013
            x, y = ((u + .47) % .5 - .25) * 1.15 / 3.2, v - m  # one on each side
            full = 1 - ss(r - .006, r, np.hypot(x * 2.2, y))
            bite = 1 - ss(r - .006, r, np.hypot(x * 2.2, y - r * .80))
            c = mix(c, hexa("c9a2ea"), np.clip(full - bite, 0, 1) * .92)
    elif name == "storm":
        c = ramp(v, [(0, "232a6b"), (.45, "313c94"), (.85, "4a5cc4"), (1, "7f96f0")])
        zig = np.abs(((v * 3.6) % 1.0) - .5) * 2
        d = np.abs(((u - .27 - (zig - .5) * .17 + .25) % .5) - .25)  # one on each side
        w = .062 * (1 - .45 * v)
        w = w * ss(.05, .15, v)  # starts in a point
        k = (1 - ss(w, w + .02, d)) * (v > .05)
        c = mix(c, hexa("ffe98a"), k)
        c = mix(c, hexa("fff3b0"), ss(.90, .97, v))
    elif name == "grove":
        c = ramp(v, [(0, "5f7a2e"), (.10, "7d7a3c"), (.28, "a87a48"), (.7, "cfa268"), (.9, "ecd29a"), (1, "f9ebc4")])
    elif name == "tide":
        c = ramp(v, [(0, "175a94"), (.35, "2390bf"), (.75, "5fd0d6"), (1, "d9fbf0")])
    elif name == "frost":
        c = ramp(v, [(0, "3f84cf"), (.35, "74bdec"), (.75, "b4e6fa"), (1, "f4fdff")])
        # Each flat side has its own steady tone.
        tone = np.array([.93, 1.05, .86, 1.0, 1.10, .90])[(u * 6).astype(int) % 6]
        c = c * tone[..., None]
    elif name == "iron":
        c = ramp(v, [(0, "3a3f63"), (.45, "56679b"), (.85, "86a3cf"), (1, "bcd2ee")])
        edge = 1 - ss(.085, .115, np.abs(u - .5))
        c = mix(c, hexa("dfe9f5"), edge * .95)
    elif name == "ember":
        c = ramp(v, [(0, "3a2026"), (.5, "55262a"), (.72, "b5402a"), (.88, "f28a2e"), (1, "ffe07a")])
    elif name == "brass":
        c = np.broadcast_to(hexa("dfa63a"), (H, W, 3)) * (1 + .10 * np.cos(a * 1))[..., None]
    elif name == "silver":
        c = np.broadcast_to(hexa("c3cfdd"), (H, W, 3)) * (1 + .08 * np.cos(a * 1))[..., None]
    elif name in ("head", "eye"):  # the neutral test head
        c = np.broadcast_to(hexa("7f8fa8" if name == "head" else "1c2230"), (H, W, 3))
    else:
        raise ValueError(f"unknown coat: {name}")
    return (np.clip(c, 0, 1) * 255 + 0.5).astype(np.uint8)


NAMES = ["ivory", "sand", "night", "storm", "grove", "tide", "frost", "iron", "ember", "brass", "silver"]
