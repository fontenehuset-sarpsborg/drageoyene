"""Turn a clean sheet into something like a generated model. Needs bpy.

One fused skin per horn, uneven triangles, soft bumps, loose crumbs, and everything in a single mesh.
This imitates known faults. It is not a real Tripo file.

python blender/roughen.py in.glb out.glb [--voxel 0.022] [--bumps 0.006] [--triangles 3000] [--crumbs 5] [--seed 1]
"""
import argparse

import bpy
import numpy as np
from mathutils import Vector, noise


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("src"); ap.add_argument("dst")
    ap.add_argument("--voxel", type=float, default=0.022); ap.add_argument("--bumps", type=float, default=0.006)
    ap.add_argument("--triangles", type=int, default=3000); ap.add_argument("--crumbs", type=int, default=5); ap.add_argument("--seed", type=int, default=1)
    ap.add_argument("--open", action="store_true", help="remove the underside of every horn (needs horns that stand upright)")
    a = ap.parse_args()
    rng = np.random.default_rng(a.seed)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=a.src, merge_vertices=True)
    objs = [o for o in bpy.context.scene.objects if o.type == "MESH"]
    size = max(max(o.dimensions) for o in objs)
    for o in objs:
        bpy.context.view_layer.objects.active = o
        o.data.materials.clear()
        m = o.modifiers.new("r", "REMESH"); m.mode = "VOXEL"; m.voxel_size = a.voxel
        bpy.ops.object.modifier_apply(modifier="r")
        shift = Vector(rng.uniform(-50, 50, 3))
        for p in o.data.vertices:
            p.co += p.normal * noise.noise(p.co * 7 + shift) * a.bumps + p.normal * noise.noise(p.co * 22 + shift) * a.bumps * 0.4
        o.data.calc_loop_triangles()
        d = o.modifiers.new("d", "DECIMATE"); d.ratio = min(1, a.triangles / len(o.data.loop_triangles))
        bpy.ops.object.modifier_apply(modifier="d")
        if a.open:
            low = min(p.co.z for p in o.data.vertices)
            drop = [p.index for p in o.data.polygons if p.normal.z < -0.8 and p.center.z < low + 0.05]
            import bmesh
            bm = bmesh.new(); bm.from_mesh(o.data); bm.faces.ensure_lookup_table()
            bmesh.ops.delete(bm, geom=[bm.faces[i] for i in drop], context="FACES"); bm.to_mesh(o.data); bm.free()
    for i in range(a.crumbs):
        at = objs[int(rng.integers(len(objs)))]
        where = at.matrix_world.translation + Vector(rng.uniform(-0.6, 0.6, 3) * size)
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=0.012 * size, location=where)
        objs.append(bpy.context.object)
    bpy.ops.object.select_all(action="DESELECT")
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    bpy.ops.object.join()
    bpy.ops.export_scene.gltf(filepath=a.dst, export_format="GLB", use_selection=True, export_materials="NONE", export_texcoords=False)
    print("wrote", a.dst, len(objs), "pieces joined")


main()
