"""Standalone surface studies only. No reference mesh, rig, or game export."""
from math import cos, pi, sin
import bpy
import bmesh
from mathutils import Vector


def _material(name, color):
    material = bpy.data.materials.new(name)
    material.diffuse_color = (*color, 1)
    material.use_nodes = True
    node = material.node_tree.nodes.get('Principled BSDF')
    node.inputs['Base Color'].default_value = material.diffuse_color
    node.inputs['Roughness'].default_value = .43
    return material


def _mesh(name, points, faces, material):
    data = bpy.data.meshes.new(name)
    data.from_pydata(points, [], faces)
    bm = bmesh.new()
    bm.from_mesh(data)
    bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
    if bm.calc_volume(signed=True) < 0:
        bmesh.ops.reverse_faces(bm, faces=list(bm.faces))
    bm.to_mesh(data)
    bm.free()
    data.materials.append(material)
    for face in data.polygons:
        face.use_smooth = True
    data.update()
    obj = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(obj)
    return data


def _at(path, t):
    a, b, c, d = path
    s = 1 - t
    return a*s**3 + b*(3*t*s*s) + c*(3*s*t*t) + d*t**3


def _sweep(name, path, profile, material, sides=12, depth=.86, bounds=(0, 1)):
    """Sweep oval sections normal to the spine. Ends close at distinct poles."""
    points = [_at(path, bounds[0])]
    faces = []
    for index, (t, radius) in enumerate(profile):
        center = _at(path, t)
        axis = (_at(path, t+.001) - _at(path, t-.001)).normalized()
        u = axis.cross(Vector((0, 1, 0))).normalized()
        v = axis.cross(u) * depth
        first = len(points)
        for i in range(sides):
            angle = 2*pi*i/sides
            points.append(center + (u*cos(angle) + v*sin(angle))*radius)
            a, b = first+i, first+(i+1)%sides
            faces.append((0, a, b) if not index else (a-sides, b-sides, b, a))
    end = len(points)
    points.append(_at(path, bounds[1]))
    faces.extend((end, first+i, first+(i+1)%sides) for i in range(sides))
    return _mesh(name, points, faces, material)


def _horn(age, ivory, gold):
    # Independent growth directions and base-to-tip profiles, in socket space.
    neck, bend, tip, root, taper, ridges = {
        'baby': ((.02, 0, .34), (.30, .08, .38), (.36, .08, .54), .205, .48, 0),
        'young': ((.06, 0, .50), (.63, .13, .45), (.73, .19, .94), .219, .73, 2),
        'adult': ((.30, .03, .76), (1.20, .22, .36), (1.45, .37, 1.18), .277, .92, 3),
    }[age]
    path = tuple(map(Vector, [(0, 0, 0), neck, bend, tip]))
    profile = [(.012, root*.82), (.036, root*.96)]
    for i in range(1, 39):
        t = .04+.96*i/39
        # Shallow growth lines in the horn itself.
        groove = sum(max(0, 1-abs(t-(.30+.15*j))/.037) for j in range(ridges))
        profile.append((t, root*(1-t)**taper*(1-.038*groove)))
    profile.append((.995, root*.03))
    _sweep('Ivory crest', path, profile, ivory, sides=24)
    # A narrow base band on the mature horn is a separate edit target.
    if age == 'adult':
        _sweep('Base band', path, [(.105, .248), (.116, .267), (.135, .272),
                                   (.191, .259), (.211, .234), (.225, .182)], gold, sides=24,
               bounds=(.10, .23))


def _sail(index, left, right, inset, material, gold):
    """Two skins share a scalloped outline. Camber vanishes at each rib."""
    columns, rows = 14, 14
    stride = columns+1
    layer = stride*(rows+1)
    points, faces = [], []
    for side in (-1, 1):
        for row in range(rows+1):
            t = .055+.94*row/rows
            for col in range(columns+1):
                u = col/columns
                bow = 4*u*(1-u)
                station = t*(1-inset*bow*t*t)
                p = _at(left, station).lerp(_at(right, station), u)
                p.y += side*(.004+.009*(1-t)) - .18*bow*sin(2.35*t)
                points.append(p)
        for y in range(rows):
            for x in range(columns):
                i = (layer if side == 1 else 0) + y*stride+x
                faces.append((i, i+1, i+1+stride, i+stride))
    border = (list(range(columns)) + [i*stride+columns for i in range(rows)]
              + [rows*stride+i for i in range(columns, 0, -1)]
              + [i*stride for i in range(rows, 0, -1)])
    for a, b in zip(border, border[1:]+border[:1]):
        faces.append((a, b, b+layer, a+layer))
    mesh = _mesh('Sail %d' % index, points, faces, material)
    mesh.materials.append(gold)
    # The trim follows the trailing edge on both sides.
    for face in mesh.polygons:
        if min(i % layer // stride for i in face.vertices) >= rows-1:
            face.material_index = 1


def _wing(age, ivory, gold):
    carmine = _material('Carmine', (.57, .033, .024))
    apricot = _material('Apricot', (1, .255, .025))
    # Wrist, shoulder curve, and rays (two handles, then the end of the ray).
    wrist, elbow, ribs, inset = {
        'baby': ((.48, -.14, .88), (.51, -.2, .31), [
            ((.82, -.11, .64), (.90, .04, .27), (.89, .06, -.14)),
            ((1.00, -.1, 1.03), (1.49, .12, .60), (1.56, .20, .17)),
        ], .17),
        'young': ((.62, -.22, 1.28), (.65, -.24, .35), [
            ((1.00, -.14, .99), (1.16, -.08, .36), (1.08, -.02, -.28)),
            ((1.35, -.15, 1.08), (1.72, .15, .64), (1.86, .21, -.08)),
            ((1.26, -.11, 1.39), (2.04, .20, 1.05), (2.36, .35, .44)),
        ], .22),
        'adult': ((.78, -.31, 1.64), (.88, -.38, .44), [
            ((1.32, -.28, 1.18), (1.45, -.12, .51), (1.31, -.07, -.40)),
            ((1.56, -.24, 1.42), (2.14, .12, .86), (2.38, .25, -.05)),
            ((1.67, -.15, 1.89), (2.68, .26, 1.66), (3.23, .54, .77)),
        ], .265),
    }[age]
    w = Vector(wrist)
    arm = (w, w+Vector((.09*w.z, -.05, -w.z*.47)), Vector(elbow), Vector((0, 0, 0)))
    width = .12 + .048*w.z
    arm_profile = [(.01, .5), (.035, .79), (.09, .93), (.17, .91), (.30, .79),
                   (.43, .75), (.55, .85), (.66, .96), (.76, 1.08), (.85, 1.20),
                   (.92, 1.23), (.97, 1.02), (.99, .64)]
    _sweep('Shoulder', arm, [(t, width*r) for t, r in arm_profile], carmine, 20)
    # Wrap the joint so the three-way junction has one rounded contour.
    joint = tuple(w+Vector(d)*width for d in
                  [(-.85, 0, -.44), (-.32, .07, -.06), (.56, .08, .08), (1.70, 0, .20)])
    _sweep('Wrist', joint, [(t, width*r) for t, r in
                           [(.03, .40), (.10, .66), (.20, .85), (.32, .98),
                            (.46, .98), (.62, .95), (.75, .86), (.90, .70)]], carmine, 20, depth=.74)
    previous = arm
    for i, controls in enumerate(ribs, 1):
        path = (w, *map(Vector, controls))
        outer = i == len(ribs)
        radius = width*(.92 if outer else .53)
        profile = [(t/24, radius*(1-t/24)**.74) for t in range(1, 24)]
        _sweep('Leading edge' if outer else 'Ray %d' % i, path, profile, carmine, 16)
        _sail(i, previous, path, inset, apricot, gold)
        previous = path
    length = w.z*.29
    claw = tuple(w+Vector(delta)*length for delta in
                 [(.27, 0, -.19), (-.14, -.32, .12), (-.57, -.17, .57), (-.25, .08, 1.07)])
    _sweep('Thumb', claw, [(t, width*r) for t, r in
                          [(.10, .58), (.21, .64), (.33, .58), (.50, .42),
                           (.65, .29), (.80, .17), (.94, .07)]], ivory, 16)
    return len(ribs)


def build(kind, age):
    """Build an isolated study in an empty scene. Socket at zero, Z up."""
    if kind not in ('wing', 'horn') or age not in ('baby', 'young', 'adult'):
        raise ValueError('Unknown study or age')
    ivory = _material('Ivory', (1, .79, .47))
    gold = _material('Honey', (1, .54, .063))
    info = {'study': kind, 'age': age, 'socket': [0, 0, 0], 'rigged': False}
    if kind == 'wing':
        info['sails'] = _wing(age, ivory, gold)
    else:
        _horn(age, ivory, gold)
    return info
