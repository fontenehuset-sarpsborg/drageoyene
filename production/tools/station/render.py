"""Run only in a fresh background Blender process, never inside the user's scene."""
import json
import math
from pathlib import Path
import re
import sys
import time

import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parent))
from forms import build
from views import render_views
from worker import AGES, STUDIES, VIEWS, digest, exclusive, validate_glb


def metrics(study):
    bpy.context.view_layer.update()
    meshes = [obj for obj in bpy.context.scene.objects if obj.type == 'MESH']
    if not meshes:
        raise ValueError('Empty scene')
    triangles = 0
    nonmanifold = 0
    for obj in meshes:
        mesh = obj.data
        if not mesh.polygons or not all(math.isfinite(a) for v in mesh.vertices for a in v.co):
            raise ValueError('Invalid mesh')
        mesh.calc_loop_triangles()
        triangles += len(mesh.loop_triangles)
        bm = bmesh.new()
        bm.from_mesh(mesh)
        nonmanifold += sum(not edge.is_manifold for edge in bm.edges)
        bm.free()
    if study and nonmanifold:
        raise ValueError('Open or non-manifold part')
    return {'triangles': triangles, 'meshes': len(meshes), 'nonManifoldEdges': nonmanifold}


def inspect(home, source):
    if not re.fullmatch('[0-9a-f]{64}', source):
        raise ValueError('Missing fingerprint')
    path = home / (source + '.glb')
    data = path.read_bytes()
    if digest(data) != source:
        raise ValueError('Changed file')
    doc = validate_glb(data)
    bpy.ops.import_scene.gltf(filepath=str(path))
    bones = [b.name for obj in bpy.context.scene.objects if obj.type == 'ARMATURE' for b in obj.data.bones]
    return {'animations': len(doc.get('animations', [])), 'bones': len(bones),
            'anchors': sorted(n for n in bones if n.startswith(('wing', 'head', 'socket.'))),
            'pose': 'import only', 'attachmentTested': False}


def run(folder, device):
    start = time.monotonic()
    job = json.loads((folder/'job.json').read_text(encoding='utf8'))
    report = {key:job[key] for key in ('id', 'kind', 'age', 'source', 'size')}
    kind, age = job['kind'], job['age']
    if job['size'] not in (192, 384, 768) or age not in AGES:
        raise ValueError('Unexpected input')
    bpy.ops.wm.read_factory_settings(use_empty=True)
    if kind in STUDIES and not job['source']:
        report['form'] = build(kind, age)
        before = metrics(True)
        bpy.ops.wm.save_as_mainfile(filepath=str(folder/'model.blend'), copy=True)
        path = folder / 'study.glb'
        bpy.ops.export_scene.gltf(filepath=str(path), export_format='GLB', export_animations=False)
        report['glb'] = digest(path.read_bytes())
        bpy.ops.wm.read_factory_settings(use_empty=True)
        bpy.ops.import_scene.gltf(filepath=str(path), merge_vertices=True)
        after = metrics(False)
        if (after['triangles'], after['meshes']) != (before['triangles'], before['meshes']):
            raise ValueError('Geometry count changed during export')
        report['original'] = before
        report.update(after)
    elif kind == 'inspect':
        report['inspection'] = inspect(folder.parents[2], job['source'])
        report.update(metrics(False))
    else:
        raise ValueError('Unknown job')
    report['scope'] = 'technical preview only'
    report['blender'] = bpy.app.version_string
    report['render'] = render_views(folder, device, job['size'])
    report['images'] = {v:digest((folder/(v+'.png')).read_bytes()) for v in VIEWS}
    report['elapsed'] = round(time.monotonic() - start, 2)
    (folder/'report.json').write_text(json.dumps(report, indent=2), encoding='utf8')


if __name__ == '__main__':
    location, mode = sys.argv[sys.argv.index('--')+1:]
    destination = Path(location)
    with exclusive(destination.parents[2]/'blender.lock'):
        run(destination, mode)
