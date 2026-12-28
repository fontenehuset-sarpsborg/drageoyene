"""Shared scene builder for the Tripo-based Drake. Slots come from loose.npz; more sets can be added with the same names."""

import sys
import numpy as np, asm, build as D0, paint as C, bpy
import sets3

STRIP = {
    "horn": "horn",
    "claw": "claw",
    "ear": "accent",
    "crown": "plate",
    "ridge": "plate",
    "flank": "plate",
    "tip": "tip",
    "mouth": "claw",
}


def part(k, s="a"):
    v, q, t = sets3.SETS[k, s]()
    if t.shape[1] < 3:
        return v, q, D0.part_uv(t, STRIP[k])
    u = np.zeros((len(t), 2))  # a part may mix kinds, such as a club with horn knobs
    for i in np.unique(t[:, 2]):
        m = t[:, 2] == i
        u[m] = D0.part_uv(t[m], C.STRIPS[int(i)])
    return v, q, u


SLOTS = ["horn", "ear", "crown", "ridge", "flank", "claw", "tip", "mouth"]


def pick(s):
    return [(k, c) for k, c in zip(SLOTS, s) if c != "-"]


def dragon(built, pal, slots="aaaaaaaa"):
    d = np.load(built)
    im = d["im"].astype("f4")
    rgb = C.compose(im[..., :6], im[..., 6:9], im[..., 9], C.PALETTES[pal] if isinstance(pal, str) else pal)
    mat = asm.material("drake", asm.image("albedo", rgb))
    o = [asm.obj("body", d["V"], d["T"], d["uv"], mat, d["N"])]
    return o + [asm.obj(s + "_" + k, *part(s, k), mat) for s, k in pick(slots)]


if __name__ == "__main__":
    import rend
    from PIL import Image

    built, out, pal = sys.argv[1:4]
    bpy.ops.wm.read_factory_settings(use_empty=True)
    rend.setup(640, 10)
    dragon(built, pal, "aaaaaaaa" if len(sys.argv) < 5 else sys.argv[4])
    ims = []
    for i, v in enumerate(
        [
            "side",
            "front",
            "back",
            "top",
            "q",
            ((-90, 3), (2.2, 0, 2.9), 2.8),
            ((0, 3), (2.2, 0, 2.9), 2.8),
            ((-40, 8), (2.2, 0, 2.9), 2.8),
        ]
    ):
        if isinstance(v, tuple):
            rend.cam(*v)
        else:
            rend.cam(v, (-0.12, 0, 1.9 if v != "top" else 0), 7.3)
        bpy.context.scene.render.filepath = f"/tmp/{pal}{i}.png"
        bpy.ops.render.render(write_still=True)
        ims.append(Image.open(f"/tmp/{pal}{i}.png").convert("RGB"))
    s = Image.new("RGB", (2560, 1280))
    [s.paste(m, (i % 4 * 640, i // 4 * 640)) for i, m in enumerate(ims)]
    s.save(out)
