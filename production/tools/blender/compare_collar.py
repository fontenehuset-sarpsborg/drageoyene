"""Regression check for a wing-root repair, using two final GLB exports.

    python tools/blender/compare_collar.py original.glb candidate.glb

Flags possible intersections between triangles with no shared vertex.
Samples alone cannot certify an entire animation or replace a visual review.
"""
import argparse
from collections import Counter
import math
from pathlib import Path
import sys

import bpy
from mathutils.bvhtree import BVHTree


def inspect(vertices, triangles):
    # Rejoin exact copies split by glTF texture or normal seams.
    positions = {}
    index = [positions.setdefault(tuple(v), i) for i, v in enumerate(vertices)]
    faces = [tuple(index[i] for i in tri) for tri in triangles]
    edges = Counter(tuple(sorted((f[i - 1], v))) for f in faces for i, v in enumerate(f))
    tree = BVHTree.FromPolygons(vertices, faces, all_triangles=True)
    hits = sum(a < b and not set(faces[a]).intersection(faces[b]) for a, b in tree.overlap(tree))
    return sum(n == 1 for n in edges.values()), sum(n > 2 for n in edges.values()), hits


def measure(path):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(path.resolve()))
    scene = bpy.context.scene
    arm, = [o for o in scene.objects if o.type == "ARMATURE"]
    # Blender may add an unskinned helper mesh for the bone display.
    mesh, = [o for o in scene.objects if o.type == "MESH" and o.find_armature() == arm]
    triangles = [tuple(f.vertices) for f in mesh.data.polygons]
    if not triangles or any(len(t) != 3 for t in triangles):
        raise ValueError("Expected one triangle mesh")
    results = {"rest": inspect([v.co.copy() for v in mesh.data.vertices], triangles)}
    animation = arm.animation_data
    for track in animation.nla_tracks:
        track.mute = True
    for action in bpy.data.actions:
        animation.action = action
        if hasattr(action, "slots"):
            slot, = action.slots
            animation.action_slot = slot
        start, end = action.frame_range
        for percent in range(0, 101, 25):
            frame = start + (end - start) * percent / 100
            scene.frame_set(math.floor(frame), subframe=frame % 1)
            bpy.context.view_layer.update()
            posed = mesh.evaluated_get(bpy.context.evaluated_depsgraph_get())
            label = f"{action.name.split('_')[0]} {percent}%"
            if label in results:
                raise ValueError(f"Ambiguous clip {label}")
            results[label] = inspect([v.co.copy() for v in posed.data.vertices], triangles)
    return results


def main(argv):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("original", type=Path)
    parser.add_argument("candidate", type=Path)
    args = parser.parse_args(argv)
    before, after = measure(args.original), measure(args.candidate)
    if before.keys() != after.keys() or "flap 50%" not in after:
        raise ValueError("Expected matching clips, including flap")
    print("Pose                   (boundary, over-shared, possible intersections)")
    for pose in before:
        print(f"{pose:20}   {before[pose]} -> {after[pose]}")
    if any(opened or shared for opened, shared, _ in after.values()) or after["rest"][2]:
        raise ValueError("Candidate must be closed and free of detected intersections at rest")
    if any(after[pose][2] > before[pose][2] for pose in before):
        raise ValueError("Possible intersections increased in at least one sampled pose")
    if after["flap 50%"][2] >= before["flap 50%"][2]:
        raise ValueError("No reduction at the middle of the wing beat")


if __name__ == "__main__":
    main(sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else sys.argv[1:])
