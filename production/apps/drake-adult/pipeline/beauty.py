import sys, math
import bpy, rend, asm, mathutils, numpy as np


def stage(res=(1600, 1200), samples=48, sky=(0.52, 0.74, 0.93)):
    rend.setup(100, samples, sky)
    s = bpy.context.scene
    s.render.resolution_x, s.render.resolution_y = res
    for o in list(bpy.data.objects):
        if o.type == "LIGHT":
            bpy.data.objects.remove(o)

    def area(loc, size, e, c):
        l = bpy.data.lights.new("a", "AREA")
        l.size = size
        l.energy = e
        l.color = c
        o = bpy.data.objects.new("a", l)
        o.location = loc
        o.rotation_euler = (mathutils.Vector((0, 0, 1.2)) - mathutils.Vector(loc)).to_track_quat("-Z", "Y").to_euler()
        s.collection.objects.link(o)

    area((5, -6, 7), 3.5, 560, (1, 0.95, 0.86))
    area((-6, -3, 4), 5, 190, (0.75, 0.88, 1))
    area((-3, 6, 5), 2.5, 430, (1, 0.86, 0.70))
    area((7, 3, 2), 5, 90, (1, 0.95, 0.9))
    bpy.data.worlds[-1].node_tree.nodes["Background"].inputs[1].default_value = 0.50
    m = bpy.data.materials.new("floor")
    n = m.node_tree or None
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (0.22, 0.47, 0.78, 1)
    b.inputs["Roughness"].default_value = 0.9
    me = bpy.data.meshes.new("floor")
    V = []
    prof = (
        [(-14, 0), (6, 0)]
        + [(6 + 4 * math.sin(t), 4 - 4 * math.cos(t)) for t in np.linspace(0, math.pi / 2, 16)[1:]]
        + [(10, 16)]
    )
    for x, z in prof:
        V += [(x, -30, z), (x, 30, z)]
    me.from_pydata(V, [], [(2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1) for i in range(len(prof) - 1)])
    me.materials.append(m)
    me.polygons.foreach_set("use_smooth", [True] * len(me.polygons))
    o = bpy.data.objects.new("floor", me)
    s.collection.objects.link(o)
    return o


def persp(yaw, pitch, dist, at, lens=70):
    rend.cam((yaw, pitch), at, 1, False)
    c = bpy.data.objects["C"]
    y, p = math.radians(yaw), math.radians(pitch)
    d = mathutils.Vector((math.cos(p) * math.cos(y), math.cos(p) * math.sin(y), math.sin(p)))
    c.location = mathutils.Vector(at) + d * dist
    c.data.lens = lens


if __name__ == "__main__":
    a = sys.argv[1:]
    bpy.ops.wm.read_factory_settings(use_empty=True)
    fl = stage((1600, 1200), int(a[4]) if len(a) > 4 else 48)
    asm.dragon(a[0], a[2], asm.pick(a[3]))
    yaw = -40
    fl.rotation_euler.z = math.radians(yaw + 180)
    persp(yaw, 9, 15, (0.05, 0, 1.32), 70)
    bpy.context.scene.render.filepath = a[1]
    bpy.ops.render.render(write_still=True)
