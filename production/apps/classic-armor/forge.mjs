import { BufferAttribute, BufferGeometry, DynamicDrawUsage, Matrix4, Ray, Triangle, Vector3 } from 'three'
import { slots } from './pieces.mjs'
import { plates } from './plates.mjs'

const vec = (...a) => new Vector3(...a)
const tau = 2 * Math.PI
export function forge(mesh) {
  const g = mesh.geometry,
    f = g.index.array,
    p = g.attributes.position,
    skin = g.attributes.skinIndex
  const point = (i) => vec().fromBufferAttribute(p, i)
  const wing = (i) => {
    const k = skin.getX(i)
    return (k >= 12 && k <= 16) || (k >= 20 && k <= 24)
  }
  const triangles = []
  for (let i = 0; i < f.length; i += 3) {
    const a = f[i],
      b = f[i + 1],
      c = f[i + 2]
    if (a >= 8050 || b >= 8050 || c >= 8050 || wing(a) || wing(b) || wing(c)) continue
    const tri = new Triangle(point(a), point(b), point(c))
    const lo = tri.a.clone().min(tri.b).min(tri.c),
      hi = tri.a.clone().max(tri.b).max(tri.c)
    if (hi.x < -1.45 || hi.y < 0.33) continue
    triangles.push({ a, b, c, tri, lo, hi })
  }
  const ray = new Ray(),
    hit = vec(),
    cache = new Map()
  function anchor({ o, d, bone, out = d, lift }) {
    ray.set(o, d)
    let face,
      dist = Infinity
    const w = vec()
    for (const cell of triangles) {
      if (d.y === 0 && (o.y < cell.lo.y || o.y > cell.hi.y)) continue
      if (bone === 6 && (cell.hi.x < 1.9 || cell.hi.y < 3.13)) continue
      const { a, b, c } = cell.tri
      if (!ray.intersectTriangle(a, b, c, false, hit)) continue
      const r = hit.distanceToSquared(o)
      if (r < dist) {
        dist = r
        face = cell
        cell.tri.getBarycoord(hit, w)
      }
    }
    if (!face) throw new Error('Classic plate has no surface under its anchor')
    const height = typeof lift === 'function' ? lift(Math.sqrt(dist)) : lift
    return { a: face.a, b: face.b, c: face.c, w, bone, out, off: out.clone().multiplyScalar(height) }
  }
  return function model(piece, low) {
    const key = piece.id + low
    if (cache.has(key)) return cache.get(key)
    const points = [],
      indices = []
    function add(pin, x, y, kind = 0, off = pin.off) {
      points.push({ ...pin, off, x, y, kind })
      return points.length - 1
    }
    const quad = (a, b, c, d) => indices.push(a, b, c, a, c, d)
    function panel(nx, ny, form) {
      const start = points.length
      for (let j = 0; j <= ny; j++)
        for (let i = 0; i <= nx; i++) {
          const x = i / nx,
            y = j / ny
          const k = add(anchor(form(x, y)), x, y)
          if (i && j) quad(k - nx - 2, k - nx - 1, k, k - 1)
        }
      // Roll the outside edge back towards the hide. Split the normals where
      // plate and rim meet so the edge remains crisp in silhouette.
      const ring = []
      for (let i = 0; i < nx; i++) ring.push(start + i)
      for (let j = 0; j < ny; j++) ring.push(start + nx + j * (nx + 1))
      for (let i = nx; i > 0; i--) ring.push(start + ny * (nx + 1) + i)
      for (let j = ny; j > 0; j--) ring.push(start + j * (nx + 1))
      const side = points.length
      for (const k of ring) {
        const pin = points[k]
        add(pin, pin.x, pin.y, 1)
        add(
          pin,
          pin.x,
          pin.y,
          2,
          pin.out
            .clone()
            .multiplyScalar(
              piece.slot === 'legs'
                ? low
                  ? 0.056
                  : 0.036
                : pin.bone === 6
                  ? low
                    ? 0.058
                    : 0.032
                  : low
                    ? 0.042
                    : 0.025,
            ),
        )
      }
      for (let i = 0; i < ring.length; i++) {
        const a = side + 2 * i,
          b = side + 2 * ((i + 1) % ring.length)
        quad(a, b, b + 1, a + 1)
      }
    }
    function stone(form, across, width, height, cuts, axis) {
      const pin = anchor(form),
        n = pin.out
      const x = across.clone().addScaledVector(n, -n.dot(across)).normalize()
      // A side jewel must lie along the plate, not pierce it like a pin.
      const y = axis
        ? axis.clone().addScaledVector(n, -axis.dot(n)).normalize().lerp(axis, 0.11).normalize()
        : x.clone().cross(n).normalize()
      if (y.y < 0) y.negate()
      const count = low ? Math.min(4, cuts) : cuts
      const size = Math.min(height, width)
      let prev
      const bevel = low
        ? [
            [1.14, -0.34, 3],
            [1.13, 0.3, 3],
            [0.74, 0.44, 4],
            [0.34, 0.77, 4],
          ]
        : [
            [1.16, -0.37, 3],
            [1.19, 0.21, 3],
            [1.02, 0.4, 3],
            [0.75, 0.41, 3],
            [0.745, 0.44, 4],
            [0.41, 0.81, 4],
          ]
      for (const [scale, z, kind] of bevel) {
        const row = []
        for (let i = 0; i < count; i++) {
          const t = (tau * i) / count
          const off = pin.off
            .clone()
            .addScaledVector(n, z * size)
            .addScaledVector(x, width * Math.sin(t) * scale)
            .addScaledVector(y, height * Math.cos(t) * scale)
          row.push(add(pin, i / count, z, kind, off))
        }
        if (prev)
          for (let i = 0; i < count; i++) {
            const next = (i + 1) % count
            quad(prev[i], prev[next], row[next], row[i])
          }
        prev = row
      }
      const top = add(pin, 0.5, 1, 4, pin.off.clone().addScaledVector(n, 0.9 * size))
      for (let i = 0; i < count; i++) indices.push(prev[i], prev[(i + 1) % count], top)
    }
    plates(piece, low, panel, stone)
    const result = { points, indices }
    cache.set(key, result)
    return result
  }
}

export function assemble(mesh, model, items, low) {
  const uv = [],
    surface = [],
    pins = [],
    faces = [],
    ranges = []
  const nodes = new Map()
  function node(i) {
    if (!nodes.has(i)) nodes.set(i, vec())
    return nodes.get(i)
  }
  for (const [slot, piece] of items) {
    const part = model(piece, low),
      start = pins.length
    for (const { a, b, c, w, bone, off, x, y, kind } of part.points) {
      // Ease the trailing edge away from a broad upper arm. Settings and stones stay rigid.
      const guard =
        slot === 'shoulders' && kind < 3 ? (bone === 17 ? 1 : -1) * Math.max(0, 1 - 3 * x) * y * y : 0
      // Relieve the two top corners under the long mane on narrow builds.
      const collar = slot === 'chest' && kind < 3 ? (x * 2 - 1) ** 2 * (1 - y) ** 2 : 0
      pins.push({ a: node(a), b: node(b), c: node(c), w, bone, off, guard, collar, side: Math.sign(x - 0.5) })
      uv.push(x, y)
      surface.push(slots.indexOf(slot), piece.style, kind)
    }
    for (const i of part.indices) faces.push(start + i)
    ranges.push(Object.freeze({ slot, owner: slot, start, count: part.points.length }))
  }
  const g = new BufferGeometry()
  const pos = new BufferAttribute(new Float32Array(pins.length * 3), 3).setUsage(DynamicDrawUsage)
  g.setAttribute('position', pos)
  g.setAttribute(
    'normal',
    new BufferAttribute(new Float32Array(pins.length * 3), 3).setUsage(DynamicDrawUsage),
  )
  g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2))
  g.setAttribute('plate', new BufferAttribute(new Float32Array(surface), 3))
  g.setIndex(faces)
  const mat = new Float32Array(mesh.skeleton.bones.length * 16)
  const bones = [...new Set(pins.map((p) => p.bone))]
  const q = vec(),
    local = new Matrix4()
  function fit(shoulders = 0, mane) {
    const lean = mane === 'cascade' ? Math.max(0, -shoulders) : 0
    const bulk = 0.068 * Math.max(0, shoulders)
    for (const [i, vertex] of nodes) mesh.getVertexPosition(i, vertex)
    for (const i of bones)
      local
        .fromArray(mesh.skeleton.boneMatrices, i * 16)
        .premultiply(mesh.bindMatrixInverse)
        .multiply(mesh.bindMatrix)
        .toArray(mat, i * 16)
    for (let i = 0; i < pins.length; i++) {
      const { a, b, c, w, bone, off, guard, collar, side } = pins[i]
      const n = lean * collar
      const dx = off.x + 0.18 * n,
        dy = off.y - 0.21 * n,
        dz = off.z - 0.035 * n * side + bulk * guard
      q.copy(a).multiplyScalar(w.x).addScaledVector(b, w.y).addScaledVector(c, w.z)
      const k = 16 * bone
      for (let j = 0; j < 3; j++)
        pos.array[i * 3 + j] = q.getComponent(j) + mat[k + j] * dx + mat[k + j + 4] * dy + mat[k + j + 8] * dz
    }
    pos.needsUpdate = true
    g.computeVertexNormals()
    g.boundingSphere = g.boundingBox = null
  }
  return { g, fit, ranges: Object.freeze(ranges) }
}
