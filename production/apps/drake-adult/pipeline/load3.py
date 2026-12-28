import bpy, numpy as np

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.fbx(filepath="drake.fbx")
for o in bpy.data.objects:
    print(o.name, o.type, o.dimensions[:], o.rotation_euler[:], o.scale[:])
o = [o for o in bpy.data.objects if o.type == "MESH"][0]
m = o.data
for i in bpy.data.images:
    print(i.name, i.size[:])
    i.filepath_raw = f"{i.name.split('.')[0]}.png"
    i.file_format = "PNG"
    i.save()
M = np.array(o.matrix_world)
V = np.array([v.co[:] for v in m.vertices]) @ M[:3, :3].T + M[:3, 3]
m.calc_loop_triangles()
T = np.zeros(len(m.loop_triangles) * 3, int)
m.loop_triangles.foreach_get("vertices", T)
L = np.zeros_like(T)
m.loop_triangles.foreach_get("loops", L)
uv = np.zeros(len(m.loops) * 2)
m.uv_layers[0].data.foreach_get("uv", uv)
np.savez("src.npz", V=V, T=T.reshape(-1, 3), uv=uv.reshape(-1, 2)[L].reshape(-1, 3, 2))
print(len(V), len(T) // 3, V.min(0), V.max(0), [x.name for x in m.materials])
