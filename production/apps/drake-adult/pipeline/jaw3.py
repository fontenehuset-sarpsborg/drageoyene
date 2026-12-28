import numpy as np, bpy, asm3, rend, prep
from PIL import Image

bpy.ops.wm.read_factory_settings(use_empty=True)
rend.setup(700, 12)
o = asm3.dragon("built3.npz", "amber")
m = o[0].data
V = np.array([v.co[:] for v in m.vertices])
ims = []


def shot(n):
    for v in (((-90, 3), (2.5, 0, 2.9), 2.1), ((-35, 6), (2.5, 0, 2.9), 2.1)):
        rend.cam(*v)
        bpy.context.scene.render.filepath = "/tmp/j.png"
        bpy.ops.render.render(write_still=True)
        ims.append(Image.open("/tmp/j.png").convert("RGB"))


shot(0)
P = prep.head((1.95, 0, 3.0))


def open_(m, part=False):
    X = np.array([v.co[:] for v in m.vertices])
    h = prep.unhead(X)
    w = prep.jaw(prep.head(np.c_[h[:, :2], np.minimum(h[:, 2], prep.lip(h[:, 0]) - 0.02)]) if part else X)
    a = np.radians(20) * w
    d = X - P
    m.vertices.foreach_set(
        "co",
        (
            np.c_[d[:, 0] * np.cos(a) + d[:, 2] * np.sin(a), d[:, 1], -d[:, 0] * np.sin(a) + d[:, 2] * np.cos(a)] + P
        ).ravel(),
    )
    m.update()


open_(m)
[open_(x.data, True) for x in o if x.name.startswith("mouth")]
shot(1)
s = Image.new("RGB", (2800, 700))
[s.paste(x, (i * 700, 0)) for i, x in enumerate(ims)]
s.save("jaw.png")
