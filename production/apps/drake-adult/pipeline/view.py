import sys
import bpy, numpy as np, rend
from PIL import Image


def show(
    items,
    out,
    views=(
        "side",
        "front",
        "back",
        "top",
        "q",
        ((-90, 3), (2.0, 0, 2.7), 2.6),
        ((0, 3), (2.0, 0, 2.7), 2.6),
        ((160, 50), (0, 0, 2), 6.4),
    ),
    res=640,
    smooth=True,
):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    rend.setup(res, 8)
    for V, F_, c in items:
        m = bpy.data.meshes.new("m")
        m.from_pydata(V.tolist(), [], F_.tolist() if hasattr(F_, "tolist") else F_)
        m.polygons.foreach_set("use_smooth", [smooth] * len(m.polygons))
        k = bpy.data.materials.new("k")
        k.use_nodes = True
        b = k.node_tree.nodes["Principled BSDF"]
        b.inputs["Base Color"].default_value = (*c, 1)
        b.inputs["Roughness"].default_value = 0.7
        m.materials.append(k)
        bpy.context.scene.collection.objects.link(bpy.data.objects.new("o", m))
    ims = []
    for i, v in enumerate(views):
        if isinstance(v, tuple):
            rend.cam(*v)
        else:
            rend.cam(v, (0, 0, 2 if v != "top" else 0), 6.4)
        bpy.context.scene.render.filepath = f"/tmp/w{i}.png"
        bpy.ops.render.render(write_still=True)
        ims.append(Image.open(f"/tmp/w{i}.png").convert("RGB"))
    s = Image.new("RGB", (res * 4, res * ((len(ims) + 3) // 4)))
    [s.paste(m, (i % 4 * res, i // 4 * res)) for i, m in enumerate(ims)]
    s.save(out)


if __name__ == "__main__":
    d = np.load(sys.argv[1])
    v, f = d["v"], d["f"]
    show([(v, f, (0.7, 0.35, 0.15)), (v * [1, -1, 1], f[:, ::-1], (0.7, 0.35, 0.15))], sys.argv[2])
