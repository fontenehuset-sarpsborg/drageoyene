"""Repair small, simple cut loops on a weighted triangle mesh."""

from mathutils import Vector
from mathutils.bvhtree import BVHTree


def triangles(rim):
    """Minimize squared diagonal lengths in 3D, avoiding a fan across a concave rim."""
    costs, splits = {}, {}
    n = len(rim)
    for i in range(n - 1):
        costs[i, i + 1] = 0
    for length in range(2, n):
        for i in range(n - length):
            j = i + length
            score, k = min((costs[i, k] + costs[k, j], k) for k in range(i + 1, j))
            costs[i, j] = score + (rim[i].co - rim[j].co).length_squared
            splits[i, j] = k
    todo = [(0, n - 1)]
    while todo:
        i, j = todo.pop()
        if j - i < 2:
            continue
        k = splits[i, j]
        yield i, k, j
        todo.extend([(i, k), (k, j)])


def mean(items):
    return sum(items, Vector()) / len(items)


def fill(bm, rim, deform):
    point = mean([v.co for v in rim])
    # A UV seam may jump between distant islands of the atlas. Use one
    # nearby texel on the small patch instead of painting across the jump.
    uv = bm.loops.layers.uv.active
    if uv:
        candidates = {f for v in rim for f in v.link_faces}
        patch = min(candidates, key=lambda f: ((f.calc_center_median() - point).length, f.index))
        sample = sum((loop[uv].uv for loop in patch.loops), Vector((0, 0))) / len(patch.loops)

    def triangle(*verts):
        face = bm.faces.new(verts)
        face.smooth = True
        if uv:
            for loop in face.loops:
                loop[uv].uv = sample

    # The inset keeps each new diagonal separate from existing surface edges.
    ring = [bm.verts.new(v.co.lerp(point, 0.1)) for v in rim]
    for i, v in enumerate(rim):
        for joint, weight in v[deform].items():
            ring[i][deform][joint] = weight
        triangle(rim[i - 1], v, ring[i])
        triangle(rim[i - 1], ring[i], ring[i - 1])
    for i, k, j in triangles(rim):
        triangle(ring[i], ring[k], ring[j])
    return [*rim, *ring]


def expand(boundary, rings):
    for _ in range(rings):
        boundary.update(e.other_vert(v) for v in tuple(boundary) for e in v.link_edges)
    return list(boundary)


def smooth(verts, steps):
    for _ in range(steps):
        changes = [v.co.lerp(mean([e.other_vert(v).co for e in v.link_edges]), 0.65) for v in verts]
        for v, co in zip(verts, changes):
            v.co = co


def close_rims(bm, edges):
    if not edges:
        return
    deform = bm.verts.layers.deform.active
    if any(sum(e.is_boundary for e in v.link_edges) != 2 for edge in edges for v in edge.verts):
        raise ValueError("Cannot trace a simple loop at the cut")
    left = set(edges)
    patches = []
    while left:
        edge = min(left, key=lambda e: e.index)
        left.remove(edge)
        first, v = edge.verts
        rim = [first]
        while v != first:
            rim.append(v)
            edge = next(e for e in v.link_edges if e in left)
            left.remove(edge)
            v = edge.other_vert(v)
        if len(rim) > 128:
            raise ValueError("Seam too large for local repair")
        patches.extend(fill(bm, rim, deform))
    collar = expand(set(patches), 2)
    smooth(collar, 16)

    # Relax extra rows only at folds that still touch after rounding.
    bm.verts.index_update()
    bm.faces.index_update()
    region = set(expand(set(collar), 2))
    faces = [f for f in bm.faces if any(v in region for v in f.verts)]
    polys = [tuple(v.index for v in f.verts) for f in faces]
    if any(len(p) != 3 for p in polys):
        raise ValueError("Collar repair requires a triangle mesh")
    for step in range(17):
        tree = BVHTree.FromPolygons([v.co for v in bm.verts], polys, all_triangles=True)
        hits = [(a, b) for a, b in tree.overlap(tree) if a < b and not set(polys[a]).intersection(polys[b])]
        if not hits:
            break
        if step == 16:
            raise ValueError("The repaired surface still intersects near the cut")
        bad = {v for pair in hits for i in pair for v in faces[i].verts}
        smooth(expand(bad, 2 + step // 4), 4)

    # Interpolate the surrounding weights onto the collar as well.
    for _ in range(5):
        next_weights = []
        for v in collar:
            row = {}
            for edge in v.link_edges:
                for joint, weight in edge.other_vert(v)[deform].items():
                    row[joint] = row.get(joint, 0) + weight / len(v.link_edges)
            next_weights.append(row)
        for v, row in zip(collar, next_weights):
            for joint, value in v[deform].items():
                v[deform][joint] = 0.35 * value
            for joint, value in row.items():
                v[deform][joint] = v[deform].get(joint, 0) + 0.65 * value
