"""Neutral clay head, one unit wide, only to judge horns on. Made here from balls; no dragon file is used.

python blender/make_head.py testdata/head.glb
"""
import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from hornlab import glb  # noqa: E402

# x, y, z, size x, y, z in the dragon's axes
BALLS = [(0, 0, 0, .56, .50, .52), (.42, -.12, 0, .44, .27, .33), (.66, -.13, 0, .24, .20, .25),
         (.12, -.18, .27, .34, .26, .24), (.12, -.18, -.27, .34, .26, .24),
         (.27, .20, .22, .20, .10, .17), (.27, .20, -.22, .20, .10, .17),
         (-.26, -.40, 0, .34, .46, .33)]
EYES = [(.375, .055, s * .305, .085, .115, .05) for s in (1, -1)]


def balls(items, res):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    m = bpy.data.metaballs.new("m"); m.resolution = res; m.threshold = 0.12
    o = bpy.data.objects.new("m", m); bpy.context.collection.objects.link(o)
    for x, y, z, a, b, c in items:
        e = m.elements.new(); e.type = "ELLIPSOID"; e.co = (x, y, z); e.radius = 1.0
        e.size_x, e.size_y, e.size_z = a, b, c; e.stiffness = 4
    bpy.context.view_layer.update()
    me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    me.calc_loop_triangles()
    v = np.array([p.co for p in me.vertices]); n = np.array([p.normal for p in me.vertices])
    f = np.array([t.vertices for t in me.loop_triangles])
    return v, n, f


def ellipsoid(x, y, z, a, b, c):
    u, w = np.meshgrid(np.linspace(0, 2 * np.pi, 25), np.linspace(0, np.pi, 13))
    d = np.stack([np.sin(w) * np.cos(u), np.cos(w), np.sin(w) * np.sin(u)], -1)
    i, j = np.meshgrid(np.arange(12), np.arange(24), indexing="ij"); q = i * 25 + j
    f = np.concatenate([np.stack([q, q + 1, q + 26], -1).reshape(-1, 3), np.stack([q, q + 26, q + 25], -1).reshape(-1, 3)])
    return (d * [a, b, c] + [x, y, z]).reshape(-1, 3), (d / [a, b, c]).reshape(-1, 3), f


def main(path):
    v, n, f = balls(BALLS, 0.035)
    wide = np.ptp(v[v[:, 1] > -.2][:, 2])
    parts = [(v / wide, n, f, "head")]
    parts += [(ev / wide, en, ef, "eye") for ev, en, ef in (ellipsoid(*e) for e in EYES)]
    out = [dict(name=k, coat=k, v=a, n=b, f=c, uv=np.full((len(a), 2), .5), shade=np.ones(len(a))) for a, b, c, k in parts]
    print(path, glb.write(path, [dict(name="head", built=dict(parts=out))]), "bytes, width was", round(wide, 3))


main(sys.argv[1])
