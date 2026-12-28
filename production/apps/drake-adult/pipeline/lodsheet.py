import sys
import bpy, rend
from PIL import Image

S = Image.new("RGB", (1200, 800))
for r, (n, v) in enumerate((("amber", "q"), ("glacier", ((-35, 5), (2.0, 0, 2.5), 2.4)))):
    for c, l in enumerate(("", "-lod1", "-lod2")):
        bpy.ops.wm.read_factory_settings(use_empty=True)
        bpy.ops.import_scene.gltf(filepath=f"out/drake-adult-{n}{l}.glb")
        rend.setup(400, 12)
        for o in list(bpy.data.objects):
            if o.name.startswith("Icosphere"):
                bpy.data.objects.remove(o)
        rend.cam(*(v if isinstance(v, tuple) else (v, (0, 0, 1.7), 6.4)))
        bpy.context.scene.render.filepath = "/tmp/lod.png"
        bpy.ops.render.render(write_still=True)
        S.paste(Image.open("/tmp/lod.png").convert("RGB"), (c * 400, r * 400))
S.save(sys.argv[1])
