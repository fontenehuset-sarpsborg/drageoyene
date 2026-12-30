"""Three repeatable Cycles views for a fresh, isolated Blender process."""
import time
from tempfile import TemporaryDirectory
from pathlib import Path

import bpy
from mathutils import Vector

ANGLES = {"hero": (0.39, -1, 0.39), "front": (0, -1, 0), "side": (1, -0.44, 0.25)}
GPU_TYPES = ("OPTIX", "CUDA", "HIP", "METAL", "ONEAPI")


def _configure(scene, backend):
    if backend == "CPU":
        scene.cycles.device = "CPU"
        return True
    prefs = bpy.context.preferences.addons["cycles"].preferences
    try:
        prefs.compute_device_type = backend
    except TypeError:  # Not built for this platform.
        return False
    if hasattr(prefs, "get_devices_for_type"):
        devices = prefs.get_devices_for_type(backend)
    else:
        prefs.refresh_devices()
        devices = prefs.devices
    for device in devices:
        device.use = device.type == backend
    if not any(d.use and d.type == backend for d in devices):
        return False
    scene.cycles.device = "GPU"
    return True


def _sky(scene):
    # Camera sees a pale sky. Other rays receive gentler, neutral studio fill.
    world = bpy.data.worlds.new("Studio")
    scene.world = world
    world.use_nodes = True
    tree = world.node_tree
    tree.nodes.clear()
    node, link = tree.nodes.new, tree.links.new
    coord = node("ShaderNodeTexCoord")
    split = node("ShaderNodeSeparateXYZ")
    gradient = node("ShaderNodeValToRGB")
    gradient.color_ramp.elements[0].color = (0.79, 0.91, 1, 1)
    gradient.color_ramp.elements[1].color = (0.36, 0.69, 1, 1)
    link(coord.outputs["Window"], split.inputs[0])
    link(split.outputs["Y"], gradient.inputs[0])
    mix = node("ShaderNodeMixRGB")
    mix.inputs[1].default_value = (0.18, 0.20, 0.23, 1)
    link(node("ShaderNodeLightPath").outputs["Is Camera Ray"], mix.inputs[0])
    link(gradient.outputs[0], mix.inputs[2])
    sky = node("ShaderNodeBackground")
    link(mix.outputs[0], sky.inputs["Color"])
    link(sky.outputs[0], node("ShaderNodeOutputWorld").inputs["Surface"])


def _bounds(points):
    low, high = (Vector(tuple(map(fn, zip(*points)))) for fn in (min, max))
    return (low + high) / 2, high - low


def _studio(scene, size):
    bpy.context.view_layer.update()
    points = []
    for instance in bpy.context.evaluated_depsgraph_get().object_instances:
        obj = instance.object
        if obj.type == "MESH" and not obj.hide_render and instance.show_self:
            transform = instance.matrix_world.copy()
            points.extend(transform @ vertex.co for vertex in obj.data.vertices)
    if not points:
        raise ValueError("No visible mesh")
    center, span = _bounds(points)
    scale = span.length
    if not 1e-7 < scale < 1e7:
        raise ValueError("Invalid subject size")

    scene.render.engine = "CYCLES"
    scene.render.resolution_x = scene.render.resolution_y = size
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGB"
    scene.render.film_transparent = False
    scene.render.use_persistent_data = True
    try:
        scene.view_settings.view_transform = "Khronos PBR Neutral"
    except TypeError:  # Different OCIO configuration.
        scene.view_settings.view_transform = "Standard"
    scene.cycles.samples = 32 if size <= 512 else 48
    scene.cycles.max_bounces = 4
    scene.cycles.use_denoising = False  # Some background builds lack an OIDN runtime.
    scene.cycles.use_adaptive_sampling = True
    scene.cycles.adaptive_threshold = 0.055
    _sky(scene)

    camera = bpy.data.objects.new("Inspection", bpy.data.cameras.new("Inspection"))
    scene.collection.objects.link(camera)
    scene.camera = camera
    camera.data.type = "ORTHO"
    camera.data.clip_start, camera.data.clip_end = scale * 0.01, scale * 10
    for name, direction, power, color in (
        ("Key", (-0.95, -1.2, 1.5), 49, (1, 0.91, 0.78)),
        ("Fill", (1.15, -1, 0.35), 16, (0.69, 0.86, 1)),
        ("Rim", (0.4, 1.2, 1.15), 75, (1, 0.95, 0.87)),
    ):
        lamp = bpy.data.objects.new(name, bpy.data.lights.new(name, type="AREA"))
        scene.collection.objects.link(lamp)
        lamp.location = center + Vector(direction) * scale
        lamp.rotation_euler = (center - lamp.location).to_track_quat("-Z", "Y").to_euler()
        lamp.data.energy = power * scale**2
        lamp.data.color = color
        lamp.data.shape = "DISK"
        lamp.data.size = 1.3 * scale
    return points, scale


def _render(scene, points, scale, folder):
    seconds = {}
    for name, direction in ANGLES.items():
        start = time.monotonic()
        rotation = Vector(direction).normalized().to_track_quat("Z", "Y")
        inverse = rotation.inverted()
        center, span = _bounds([inverse @ p for p in points])
        camera = scene.camera
        camera.rotation_euler = rotation.to_euler()
        camera.location = rotation @ (center + Vector((0, 0, 3 * scale)))
        camera.data.ortho_scale = max(span.x, span.y) / 0.86
        path = folder / (name + ".png")
        scene.render.filepath = str(path)
        result = bpy.ops.render.render(write_still=True)
        if "FINISHED" not in result or not path.is_file():
            raise RuntimeError("Cycles did not render " + name)
        seconds[name] = round(time.monotonic() - start, 3)
    return seconds


def render_views(out, device, size):
    """Return the configured backend and measured wall times, not GPU utilisation."""
    if device not in ("auto", "gpu", "cpu"):
        raise ValueError("Unknown rendering device")
    if any((out / (name + ".png")).exists() for name in ANGLES):
        raise FileExistsError("Use an empty output folder for each attempt")
    scene = bpy.context.scene
    points, scale = _studio(scene, size)
    backends = () if device == "cpu" else GPU_TYPES
    if device != "gpu":
        backends += ("CPU",)
    attempts = {}
    for backend in backends:
        with TemporaryDirectory(dir=out) as temp:
            try:
                if not _configure(scene, backend):
                    attempts[backend] = "unavailable"
                    continue
                seconds = _render(scene, points, scale, Path(temp))
            except (AttributeError, KeyError, TypeError, RuntimeError) as exc:
                attempts[backend] = type(exc).__name__
                if backend == "CPU":
                    raise
                scene.render.use_persistent_data = False
                continue
            for name in ANGLES:
                (Path(temp) / (name + ".png")).replace(out / (name + ".png"))
            attempts[backend] = "rendered"
            return {"backend": backend, "fallback": backend == "CPU" and device == "auto",
                    "attempts": attempts, "seconds": seconds, "utilisationMeasured": False}
    raise RuntimeError("No GPU backend rendered all views: " + str(attempts))
