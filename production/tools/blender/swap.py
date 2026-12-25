"""Pilot, not production: puts one dragon's wings on another body, and gives the body new colours.

    python swap.py <body.glb> <giver.glb> <out.glb> [--hues 275:200,60:175] [--picture out.png]

Both files come from rig.py. The two skeletons have the same bone names, so the
wings are refitted by moving the giver's wing bones onto the body's own. A hue
pair "from:to" recolours everything near the first hue, in degrees.
"""
import argparse
import sys
from pathlib import Path

import bpy
import bmesh
import numpy as np
from mathutils import Matrix

sys.path.insert(0, str(Path(__file__).parent))


def take(path):
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=str(path))
    new = [o for o in bpy.data.objects if o not in before]
    arm = next(o for o in new if o.type == "ARMATURE")
    mesh = next(o for o in new if o.type == "MESH" and o.vertex_groups)
    return arm, mesh


def keep(mesh, wings):
    """Leaves only the wings, or everything but them, and closes the cut."""
    groups = {g.index for g in mesh.vertex_groups if g.name.startswith("wing")}
    share = [sum(g.weight for g in v.groups if g.group in groups) for v in mesh.data.vertices]
    bm = bmesh.new()
    bm.from_mesh(mesh.data)
    bmesh.ops.remove_doubles(bm, verts=[], dist=0)
    bm.verts.ensure_lookup_table()
    gone = [f for f in bm.faces if (sum(share[v.index] for v in f.verts) / len(f.verts) > 0.55) != wings]
    bmesh.ops.delete(bm, geom=gone, context="FACES")
    # Points are split along texture seams, so weld the rim before closing it.
    rim = {v for e in bm.edges if e.is_boundary for v in e.verts}
    bmesh.ops.remove_doubles(bm, verts=list(rim), dist=1e-5)
    faces = bmesh.ops.holes_fill(bm, edges=[e for e in bm.edges if e.is_boundary], sides=0)["faces"]
    bmesh.ops.triangulate(bm, faces=faces)
    bm.to_mesh(mesh.data)
    bm.free()


def recolour(mesh, pairs):
    node = next(n for n in mesh.data.materials[0].node_tree.nodes if n.type == "TEX_IMAGE")
    image = node.image.copy()
    node.image = image
    px = np.array(image.pixels[:], dtype=np.float32).reshape(-1, 4)
    rgb = px[:, :3]
    top, low = rgb.max(1), rgb.min(1)
    span = np.maximum(top - low, 1e-6)
    r, g, b = rgb.T
    hue = np.where(top == r, (g - b) / span % 6, np.where(top == g, (b - r) / span + 2, (r - g) / span + 4)) * 60
    sat = span / np.maximum(top, 1e-6)
    new = hue.copy()
    for a, z in pairs:
        near = np.abs((hue - a + 180) % 360 - 180)
        # Pale skin, horns and claws have little colour and are left alone.
        pull = np.clip((55 - near) / 15, 0, 1) * np.clip((sat - 0.38) / 0.12, 0, 1)
        new = np.where(pull > 0, hue + ((z - a + 180) % 360 - 180) * pull, new)
    k = lambda n: (n + new / 60) % 6
    f = lambda n: top - top * sat * np.clip(np.minimum(k(n), 4 - k(n)), 0, 1)
    px[:, 0], px[:, 1], px[:, 2] = f(5), f(3), f(1)
    image.pixels = px.ravel().tolist()
    image.pack()


def main():
    args = argparse.ArgumentParser()
    for n in ("body", "giver", "out"):
        args.add_argument(n, type=Path)
    args.add_argument("--hues", default="")
    a = args.parse_args()
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.scene.render.fps, bpy.context.scene.frame_start = 24, 0
    arm, body = take(a.body)
    spare, wings = take(a.giver)
    keep(body, wings=False)
    keep(wings, wings=True)
    for o in (arm, spare):
        o.data.pose_position = "REST"
        if o.animation_data:
            for t in o.animation_data.nla_tracks:
                t.mute = True
    spare.data.pose_position = "POSE"
    for b in spare.pose.bones:  # parents first, which is the order they are stored in
        if b.name.startswith("wing"):
            aim = arm.data.bones[b.name]
            b.matrix = aim.matrix_local @ Matrix.Scale(aim.length / b.bone.length, 4)
            bpy.context.view_layer.update()
    bpy.context.view_layer.objects.active = wings
    for m in list(wings.modifiers):
        bpy.ops.object.modifier_apply(modifier=m.name)
    wings.parent = arm
    wings.modifiers.new("rig", "ARMATURE").object = arm
    bpy.data.objects.remove(spare)
    arm.data.pose_position = "POSE"
    for t in arm.animation_data.nla_tracks:
        t.mute = False
    if a.hues:
        pairs = [tuple(map(float, p.split(":"))) for p in a.hues.split(",")]
        recolour(body, pairs)
    for t in arm.animation_data.nla_tracks:  # the reader puts clips on frame 1
        for strip in t.strips:
            length = strip.frame_end - strip.frame_start
            strip.frame_start, strip.frame_end = 0, length
    wings.name, body.name = "part.wings", "body"
    bpy.ops.export_scene.gltf(filepath=str(a.out.resolve()), export_animation_mode="NLA_TRACKS", export_image_format="JPEG", export_image_quality=88)
    print("SWAPPED", a.out)


main()
