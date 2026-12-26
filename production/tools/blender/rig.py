"""Gives a finished dragon mesh a skeleton, weights, sockets and test clips.

    python rig.py <mesh.fbx or .glb> <landmarks.json> <out folder> [--pictures] [--texture 1024] [--collar]

Needs the free module "bpy" (Blender) and runs without a screen or a graphics
card. The mesh file is only read. Writes <architecture>-<stage>-<variant>.glb, a report with
measured numbers and, with --pictures, the hard poses as PNG.
"""
import argparse
import hashlib
import json
import math
import re
import sys
from pathlib import Path

import bpy  # first: it brings bmesh and mathutils with it
import bmesh
from mathutils import Matrix, Quaternion, Vector
from mathutils.bvhtree import BVHTree

sys.path.insert(0, str(Path(__file__).parent))
import motion  # noqa: E402

SPINE = ["hips", "spine", "chest", "neck1", "neck2", "head"]
LIMBS = {"hind": ["thigh", "shin", "hock", "toes"], "front": ["upperarm", "forearm", "hand"]}
IK_LENGTH = {"hind": 3, "front": 2}


def load(path, length):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    if path.suffix.lower() == ".fbx":
        # Older Blender builds expose the Python importer only.
        importer = bpy.ops.wm.fbx_import if "fbx_import" in dir(bpy.ops.wm) else bpy.ops.import_scene.fbx
        importer(filepath=str(path))
    else:
        bpy.ops.import_scene.gltf(filepath=str(path))
    meshes = [o for o in bpy.data.objects if o.type == "MESH"]
    if len(meshes) != 1:
        sys.exit(f"Expected one mesh, found {len(meshes)}")
    mesh = meshes[0]
    world = mesh.matrix_world.copy()
    mesh.parent = None
    mesh.matrix_world = world
    bpy.context.view_layer.objects.active = mesh
    mesh.select_set(True)
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    # The landmarks say how long the body is, whatever units the file used.
    corners = [Vector(c) for c in mesh.bound_box]
    size = max(c.x for c in corners) - min(c.x for c in corners)
    mesh.data.transform(Matrix.Scale(length / size, 4) @ Matrix.Translation((0, 0, -min(c.z for c in corners))))
    for material in mesh.data.materials:  # painted and matt, never shiny
        for node in material.node_tree.nodes:
            if node.type == "BSDF_PRINCIPLED":
                node.inputs["Metallic"].default_value, node.inputs["Roughness"].default_value = 0, 0.8
    # Files split points along texture seams. Welded points weigh evenly, and
    # the texture coordinates live on the corners, so they are not affected.
    with editing(mesh) as bm:
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    if mesh.data.has_custom_normals:
        bpy.ops.mesh.customdata_custom_splitnormals_clear()
    bpy.ops.object.shade_smooth()
    return mesh


class editing:
    def __init__(self, mesh):
        self.mesh = mesh

    def __enter__(self):
        self.bm = bmesh.new()
        self.bm.from_mesh(self.mesh.data)
        self.bm.verts.ensure_lookup_table()
        return self.bm

    def __exit__(self, *_):
        self.bm.to_mesh(self.mesh.data)
        self.bm.free()


def skeleton(marks):
    arm = bpy.data.objects.new("rig", bpy.data.armatures.new("rig"))
    bpy.context.scene.collection.objects.link(arm)
    bpy.context.view_layer.objects.active = arm
    bpy.ops.object.mode_set(mode="EDIT")
    bones = arm.data.edit_bones

    def bone(name, head, tail, parent=None, connect=False, deform=True):
        b = bones.new(name)
        b.head, b.tail, b.use_deform = head, tail, deform
        if parent:
            b.parent, b.use_connect = bones[parent], connect

    def chain(names, points, parent):
        for i, name in enumerate(names):
            bone(name, points[i], points[i + 1], parent if i == 0 else names[i - 1], i > 0)

    bone("root", (0, 0, 0), (0, 0, 0.5), deform=False)
    chain(SPINE, marks["spine"], "root")
    chain([f"tail{i}" for i in range(1, 6)], marks["tail"], "hips")
    for side, k in (("L", 1), ("R", -1)):
        points = lambda key: [(x, y * k, z) for x, y, z in marks[key]]
        chain([f"{n}.{side}" for n in LIMBS["hind"]], points("hind"), "hips")
        chain([f"{n}.{side}" for n in LIMBS["front"]], points("front"), "chest")
        wing = points("wing")
        chain([f"wingarm.{side}", f"wingfore.{side}"], wing, "chest")
        for i, tip in enumerate(points("fingers"), 1):
            bone(f"wingfinger{i}.{side}", wing[-1], tip, f"wingfore.{side}")
    # Where attacks start, blows land and loose parts are fastened.
    chest, snout, crown = Vector(marks["spine"][2]), Vector(marks["spine"][-1]), Vector(marks["crown"])
    for name, at, parent in (("mouth", snout, "head"), ("crown", crown, "head"), ("hit", chest, "chest"), ("back", Vector(marks["spine"][1]), "spine"), ("tailtip", Vector(marks["tail"][-1]), "tail5")):
        bone(f"socket.{name}", at, at + Vector((0.2, 0, 0)), parent, deform=False)
    bpy.ops.object.mode_set(mode="OBJECT")
    for b in arm.pose.bones:
        b.rotation_mode = "QUATERNION"
    return arm


def inside(mesh, arm):
    """Share of the bones that lie inside the body. Wings are too thin to count."""
    bm = bmesh.new()
    bm.from_mesh(mesh.data)
    tree = BVHTree.FromBMesh(bm)
    bones = [b for b in arm.data.bones if b.use_deform and not b.name.startswith("wing")]
    hits = 0
    for b in bones:
        middle = (b.head_local + b.tail_local) / 2
        # A point is inside when most straight lines out of it cross the surface an odd number of times.
        votes = 0
        for way in ((1, 0.13, 0.07), (0.05, 1, 0.11), (0.09, 0.04, 1)):
            at, crossed, step = middle, 0, Vector(way).normalized()
            while (hit := tree.ray_cast(at, step)[0]) is not None:
                at, crossed = hit + step * 1e-4, crossed + 1
            votes += crossed % 2
        hits += votes >= 2
    bm.free()
    return round(hits / len(bones), 2)


def close(bm, use_collar=False):
    """Closes every hole and paints the patch like the rim. Returns edges left open."""
    open_edges = lambda: [e for e in bm.edges if e.is_boundary]
    # Cutting can leave a single face in the air.
    bmesh.ops.delete(bm, geom=[f for f in bm.faces if all(e.is_boundary for e in f.edges)], context="FACES")
    # A point where several rims meet cannot be closed, so it is trimmed away.
    for _ in range(20):
        crossings = [v for v in bm.verts if sum(e.is_boundary for e in v.link_edges) > 2]
        crossings += [v for v in bm.verts if not v.link_faces]
        if not crossings:
            break
        bmesh.ops.delete(bm, geom=list(set(crossings)), context="VERTS")
    if use_collar:
        from collar import close_rims

        close_rims(bm, open_edges())
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        if any(not e.is_manifold for e in bm.edges):
            raise ValueError("Collar export requires exactly two faces per edge")
        return 0
    old = set(bm.faces)
    bmesh.ops.holes_fill(bm, edges=open_edges(), sides=0)
    if open_edges():
        bmesh.ops.triangle_fill(bm, edges=open_edges(), use_beauty=True)
    # What still has an open side now is a flap hanging on a closed surface.
    for _ in range(10):
        flaps = [f for f in bm.faces if any(e.is_boundary for e in f.edges) and any(len(e.link_faces) > 2 for e in f.edges)]
        if not flaps:
            break
        bmesh.ops.delete(bm, geom=flaps, context="FACES")
    new = [f for f in bm.faces if f not in old]
    uv = bm.loops.layers.uv.active
    for face in new:
        for loop in face.loops:
            beside = next((x for x in loop.vert.link_loops if x.face in old), None)
            if uv and beside:
                loop[uv].uv = beside[uv].uv
    bmesh.ops.triangulate(bm, faces=[f for f in new if len(f.verts) > 3])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return len(open_edges())


def weigh(mesh, arm, use_collar=False):
    bpy.ops.object.select_all(action="DESELECT")
    mesh.select_set(True)
    arm.select_set(True)
    bpy.context.view_layer.objects.active = arm
    bpy.ops.object.parent_set(type="ARMATURE_AUTO")
    fit = inside(mesh, arm)
    names = {g.index: g.name for g in mesh.vertex_groups}
    is_wing = lambda n: n.startswith("wing")
    is_head = lambda n: n in ("head", "neck1", "neck2")
    belongs = []
    # A wing must not drag the mane along just because the two are close.
    for v in mesh.data.vertices:
        w = {names[g.group]: g.weight for g in v.groups}
        wing, head = sum(x for n, x in w.items() if is_wing(n)), sum(x for n, x in w.items() if is_head(n))
        if wing and head:
            for n in w:
                if is_head(n) if wing >= head else is_wing(n):
                    mesh.vertex_groups[n].remove([v.index])
        belongs.append(1 if wing > 0.35 and wing >= head else -1 if head > 0.35 else 0)
    # Generated meshes are one shell. Where mane and wing have grown together,
    # the few faces between them are cut and both sides are closed again.
    with editing(mesh) as bm:
        bridge = [f for f in bm.faces if {1, -1} <= {belongs[v.index] for v in f.verts}]
        cut = len(bridge)
        bmesh.ops.delete(bm, geom=bridge, context="FACES")
        still_open = close(bm, use_collar)
    bpy.context.view_layer.objects.active = mesh
    bpy.ops.object.mode_set(mode="WEIGHT_PAINT")
    bpy.ops.object.vertex_group_limit_total(group_select_mode="ALL", limit=4)
    bpy.ops.object.vertex_group_normalize_all(lock_active=False)
    bpy.ops.object.mode_set(mode="OBJECT")
    loose = sum(sum(g.weight for g in v.groups) < 0.5 for v in mesh.data.vertices)
    return {"cut_faces": cut, "open_edges": still_open, "points_without_bone": loose, "bones_inside": fit}


class Rig:
    """What the movement library may do to a dragon."""

    def __init__(self, arm, marks):
        self.arm, self.bones = arm, arm.pose.bones
        self.leg = min(marks["front"][0][2], marks["hind"][0][2])
        self.feet = {}
        for side in "LR":
            for limb, names in LIMBS.items():
                last, foot = f"{names[-2]}.{side}", f"{names[-1]}.{side}"
                goal = bpy.data.objects.new(f"goal.{limb}.{side}", None)
                bpy.context.scene.collection.objects.link(goal)
                goal.matrix_world = arm.data.bones[foot].matrix_local.copy()
                goal.rotation_mode = "QUATERNION"
                reach = self.bones[last].constraints.new("IK")
                reach.target, reach.chain_count = goal, IK_LENGTH[limb]
                hold = self.bones[foot].constraints.new("COPY_ROTATION")
                hold.target = goal
                self.feet[limb, side] = (goal, goal.location.copy(), goal.rotation_quaternion.copy())

    def planted(self, on):
        for b in self.bones:
            for c in b.constraints:
                c.mute = not on

    def rest(self):
        for b in self.bones:
            b.rotation_quaternion, b.location = (1, 0, 0, 0), (0, 0, 0)
        for limb, side in self.feet:
            self.foot(limb, side)

    def turn(self, name, axis, degrees):
        b = self.bones[name]
        own = b.bone.matrix_local.to_quaternion()
        b.rotation_quaternion = own.inverted() @ Quaternion(Vector(axis), math.radians(degrees)) @ own @ b.rotation_quaternion

    def both(self, name, axis, degrees, mirror=True):
        self.turn(f"{name}.L", axis, degrees)
        self.turn(f"{name}.R", axis, -degrees if mirror else degrees)

    def shift(self, x=0, z=0):
        b = self.bones["hips"]
        b.location = b.bone.matrix_local.to_quaternion().inverted() @ (Vector((x, 0, z)) * self.leg)

    def foot(self, limb, side, x=0, z=0, pitch=0):
        goal, place, turned = self.feet[limb, side]
        goal.location = place + Vector((x, 0, z)) * self.leg
        goal.rotation_quaternion = Quaternion(Vector(motion.Y), math.radians(pitch)) @ turned

    def drop(self):
        for b in self.bones:
            for c in list(b.constraints):
                b.constraints.remove(c)
        for goal, _, _ in self.feet.values():
            bpy.data.objects.remove(goal)


class Stretch:
    """How far the surface is pulled or crushed. Twice the length at rest is visible, and so is a fifth of it."""

    def __init__(self, mesh):
        self.mesh = mesh
        co = [v.co for v in mesh.data.vertices]
        self.edges = [(*e.vertices, (co[e.vertices[0]] - co[e.vertices[1]]).length) for e in mesh.data.edges]
        self.edges = [e for e in self.edges if e[2] > 1e-3]

    def __call__(self):
        shown = self.mesh.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh()
        ratios = sorted((shown.vertices[a].co - shown.vertices[b].co).length / n for a, b, n in self.edges)
        return {"lowest": round(min(v.co.z for v in shown.vertices), 2), "p99": round(ratios[-len(ratios) // 100], 2), "max": round(ratios[-1], 1), "over_double": sum(r > 2 for r in ratios), "under_fifth": sum(r < 0.2 for r in ratios)}


def bake(rig, stretch):
    """Solve every frame, then keep it as plain bone keys that any engine reads."""
    arm, scene = rig.arm, bpy.context.scene
    scene.render.fps = motion.FPS
    # From 0, so a repeating clip has no extra frame where it starts over.
    scene.frame_start, scene.frame_end = 0, max(c[1] for c in motion.CLIPS.values())
    arm.animation_data_create()
    report, actions = {}, []
    for name, (move, frames, repeats, hit) in motion.CLIPS.items():
        solved, worst, lowest, crushed = [], 0, 0, 0
        for i in range(frames + 1):
            rig.rest()
            move(rig, i / frames)
            bpy.context.view_layer.update()
            solved.append({b.name: b.matrix.copy() for b in rig.bones})
            seen = stretch()
            worst, lowest = max(worst, seen["over_double"]), min(lowest, seen["lowest"])
            crushed = max(crushed, seen["under_fifth"])
        # A clip that repeats must end where it began. Three points on each bone also show a turn or a twist.
        marks = [(b.name, p * b.bone.length) for b in rig.bones for p in (Vector(), Vector((0, 1, 0)), Vector((1, 0, 0)))]
        gap = max((solved[0][n] @ p - solved[-1][n] @ p).length for n, p in marks) if repeats else 0
        rig.planted(False)
        action = bpy.data.actions.new(name)
        arm.animation_data.action = action
        actions.append(action)
        for i, frame in enumerate(solved):
            for b in rig.bones:
                own = b.bone.matrix_local
                above, base = (frame[b.parent.name], b.parent.bone.matrix_local.inverted() @ own) if b.parent else (Matrix(), own)
                b.matrix_basis = (above @ base).inverted() @ frame[b.name]
                b.scale = (1, 1, 1)
                b.keyframe_insert("rotation_quaternion", frame=i)
                if b.name == "hips":
                    b.keyframe_insert("location", frame=i)
        arm.animation_data.action = None
        rig.planted(True)
        report[name] = {"seconds": round(frames / motion.FPS, 3), "loop": repeats, **({"hitAt": hit} if hit else {}), "stretchedEdges": worst, "crushedEdges": crushed, "lowest": lowest, **({"loopGap": round(gap, 4)} if repeats else {})}
    rig.drop()
    for b in rig.bones:
        b.matrix_basis = Matrix()
    for action in actions:
        track = arm.animation_data.nla_tracks.new()
        track.name = action.name
        track.strips.new(action.name, 0, action).name = action.name
    return report


def camera(size=420):
    scene = bpy.context.scene
    scene.render.engine, scene.cycles.device, scene.cycles.samples, scene.cycles.use_denoising = "CYCLES", "CPU", 6, False
    scene.render.resolution_x = scene.render.resolution_y = size
    scene.view_settings.view_transform = "Standard"
    scene.world = bpy.data.worlds.new("sky")
    scene.world.use_nodes = True
    scene.world.node_tree.nodes["Background"].inputs[0].default_value = (0.45, 0.6, 0.8, 1)
    sun = bpy.data.objects.new("sun", bpy.data.lights.new("sun", "SUN"))
    sun.data.energy, sun.rotation_euler = 2.6, (0.7, 0.3, 0.6)
    view = bpy.data.objects.new("view", bpy.data.cameras.new("view"))
    view.data.type, view.data.ortho_scale = "ORTHO", 7
    away = Vector((0.55, -1, 0.25)).normalized()
    view.location, view.rotation_euler = Vector((0, 0, 2.1)) + away * 20, away.to_track_quat("Z", "Y").to_euler()
    scene.collection.objects.link(sun)
    scene.collection.objects.link(view)
    scene.camera = view


def main():
    args = argparse.ArgumentParser()
    args.add_argument("mesh", type=Path)
    args.add_argument("landmarks", type=Path)
    args.add_argument("out", type=Path)
    args.add_argument("--pictures", action="store_true")
    args.add_argument("--texture", type=int, default=0, help="shrink the texture to this many pixels")
    args.add_argument("--collar", action="store_true", help="use an inset loop to repair small wing and mane cuts")
    a = args.parse_args()
    a.out = a.out.resolve()
    a.out.mkdir(parents=True, exist_ok=True)
    marks = json.loads(a.landmarks.read_text())
    if marks["family"] != "quadruped-winged":
        sys.exit("No movement library for " + marks["family"])
    name = marks["architecture"]
    if marks["stage"] not in ("adult", "young", "baby"):
        sys.exit("Unknown stage")
    variant = marks["variant"]
    if (not re.fullmatch(r"[a-z][a-z0-9-]{1,30}", name)
            or not isinstance(variant, str) or len(variant) > 64
            or not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", variant)):
        sys.exit("Invalid architecture or variant")
    # Match assetId() in src/assets/manifest.ts. The armature keeps its original name.
    asset_id = f"{name}-{marks['stage']}-{marks['variant']}"
    file = a.out / f"{asset_id}.glb"
    report_file = a.out / f"{asset_id}.report.json"
    if file.exists() or report_file.exists():
        sys.exit(f"{asset_id} already exists. Export a new revision to a new folder.")

    mesh = load(a.mesh, marks["length"])
    arm = skeleton(marks)
    mesh.name, mesh.data.name, arm.name = "body", "body", name
    weights = weigh(mesh, arm, a.collar)
    stretch, rig, poses = Stretch(mesh), Rig(arm, marks), {}
    if a.pictures:
        camera()
    rig.planted(False)
    for pose, bend in motion.POSES.items():
        rig.rest()
        bend(rig)
        bpy.context.view_layer.update()
        poses[pose] = stretch()
        if a.pictures:
            bpy.context.scene.render.filepath = str(a.out / f"{asset_id}-{pose}.png")
            bpy.ops.render.render(write_still=True)
    rig.planted(True)
    clips = bake(rig, stretch)

    for o in list(bpy.data.objects):
        if o.type in ("LIGHT", "CAMERA"):
            bpy.data.objects.remove(o)
    for image in bpy.data.images:
        if a.texture and image.size[0] > a.texture:
            image.scale(a.texture, a.texture)
    bpy.ops.export_scene.gltf(filepath=str(file), export_animation_mode="NLA_TRACKS", export_image_format="JPEG", export_image_quality=88)
    report = {
        "format": "dragon-rig-report", "version": 1, "architecture": name, "stage": marks["stage"], "variant": marks["variant"],
        "family": marks["family"], "length": marks["length"],
        "source": {"sha256": hashlib.sha256(a.mesh.read_bytes()).hexdigest()},
        "file": {"name": file.name, "bytes": file.stat().st_size, "sha256": hashlib.sha256(file.read_bytes()).hexdigest()},
        "blender": bpy.app.version_string, "bones": len(arm.data.bones), "walkSpeed": round(motion.walk_speed(rig.leg), 3),
        "weights": weights, "poses": poses, "clips": clips,
    }
    report_file.write_text(json.dumps(report, indent=1) + "\n")
    print("REPORT", json.dumps({k: report[k] for k in ("architecture", "bones", "walkSpeed", "weights", "clips")}))


main()
