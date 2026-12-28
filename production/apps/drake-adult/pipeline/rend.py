import bpy, sys, math, mathutils


# usage: rend.py in.glb out_prefix res views(comma) [clay]
def setup(res=700, samples=24, bg=(0.62, 0.66, 0.72)):
    s = bpy.context.scene
    s.render.engine = "CYCLES"
    s.cycles.samples = samples
    s.cycles.use_denoising = True
    s.cycles.max_bounces = 4
    s.render.resolution_x = s.render.resolution_y = res
    s.view_settings.view_transform = "Standard"
    w = bpy.data.worlds.new("w")
    s.world = w
    w.use_nodes = True
    w.node_tree.nodes["Background"].inputs[0].default_value = (*bg, 1)
    w.node_tree.nodes["Background"].inputs[1].default_value = 0.75

    def sun(rot, e, a, c):
        l = bpy.data.lights.new("s", "SUN")
        l.energy = e
        l.angle = a
        l.color = c
        o = bpy.data.objects.new("s", l)
        o.rotation_euler = [math.radians(x) for x in rot]
        s.collection.objects.link(o)

    sun((45, 0, 55), 2.6, 0.3, (1, 0.96, 0.9))
    sun((60, 0, -130), 0.9, 0.5, (0.75, 0.85, 1))


VIEWS = {
    "front": (0, 4),
    "side": (-90, 3),
    "back": (180, 4),
    "top": (-90, 89),
    "q": (-42, 14),
    "q2": (-138, 18),
    "left": (90, 3),
}


def cam(view, center, scale, ortho=True):
    yaw, p = VIEWS[view] if isinstance(view, str) else view
    y = math.radians(yaw)
    p = math.radians(p)
    d = mathutils.Vector((math.cos(p) * math.cos(y), math.cos(p) * math.sin(y), math.sin(p)))
    c = bpy.data.objects.get("C")
    if not c:
        c = bpy.data.objects.new("C", bpy.data.cameras.new("C"))
        bpy.context.scene.collection.objects.link(c)
        bpy.context.scene.camera = c
    c.data.type = "ORTHO" if ortho else "PERSP"
    c.data.ortho_scale = scale
    c.data.clip_end = 200
    c.location = mathutils.Vector(center) + d * 30
    c.rotation_euler = (-d).to_track_quat("-Z", "Y").to_euler()


if __name__ == "__main__":
    a = sys.argv[1:]
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=a[0])
    for o in list(bpy.data.objects):
        if o.name.startswith("Icosphere"):
            bpy.data.objects.remove(o)
    setup(int(a[2]))
    if "clay" in a:
        m = bpy.data.materials.new("clay")
        m.use_nodes = True
        m.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.6, 0.6, 0.6, 1)
        m.node_tree.nodes["Principled BSDF"].inputs["Roughness"].default_value = 0.7
        bpy.context.view_layer.material_override = m
    for v in a[3].split(","):
        if v == "head":
            cam((-35, 5), (2.4, 0, 2.9), 2.6)
        elif v == "headf":
            cam((0, 3), (2.4, 0, 2.9), 2.6)
        else:
            cam(v, (0.2, 0, 2.1 if v != "top" else 0), 6.6)
        bpy.context.scene.render.filepath = f"{a[1]}_{v}.png"
        bpy.ops.render.render(write_still=True)
