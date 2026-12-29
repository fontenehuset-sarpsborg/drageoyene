import { BufferGeometry, Color, Float32BufferAttribute, Uint16BufferAttribute, Vector3 } from 'three'
import { addLibrary } from './catalogue.mjs'
import { addSpecials } from './specials.mjs'
import { hornOffset } from './shape.mjs'

export const budget = { triangles: 10400, drawCalls: 1 }

// Carry the same four joint weights as the nearest skin point, including
// under the back plates where a single rigid attachment would drift.
export function builder(mesh) {
  const { position: p, skinIndex: j, skinWeight: w } = mesh.geometry.attributes
  const positions = [],
    joints = [],
    weights = [],
    colors = [],
    faces = []
  const samples = []
  function anchor(x, y, z) {
    let low = Infinity,
      id = -1
    for (let i = 0; i < p.count; i++) {
      const d = (p.getX(i) - x) ** 2 + (p.getY(i) - y) ** 2 + (p.getZ(i) - z) ** 2
      if (d < low) {
        low = d
        id = i
      }
    }
    samples.push({ start: positions.length / 3, vertex: id })
    return id
  }
  function row(id, points, shade, join) {
    const start = positions.length / 3,
      n = points.length
    for (const point of points) {
      positions.push(point.x, point.y, point.z)
      colors.push(shade.r, shade.g, shade.b)
      for (let k = 0; k < 4; k++) {
        joints.push(j.getComponent(id, k))
        weights.push(w.getComponent(id, k))
      }
    }
    if (join)
      for (let i = 0; i < n; i++) {
        const a = start + i,
          b = start + ((i + 1) % n)
        faces.push(a - n, b - n, b, b, a, a - n)
      }
  }
  function surface(root, points, triangles, shade, mirror = false) {
    const id = anchor(...root.toArray())
    const start = positions.length / 3
    // The stock antler starts at a tine. Track a vertex on the mounting
    // surface for the motion audit, irrespective of the authored order.
    let closest = 0
    for (const [i, v] of points.entries()) {
      row(id, [v], shade(v), false)
      if (v.distanceToSquared(root) < points[closest].distanceToSquared(root)) closest = i
    }
    samples.at(-1).start += closest
    for (let i = 0; i < triangles.length; i += 3) {
      faces.push(start + triangles[i], start + triangles[i + (mirror ? 2 : 1)], start + triangles[i + (mirror ? 1 : 2)])
    }
  }
  function finish() {
    if (faces.length / 3 > budget.triangles) throw new RangeError('Classic age detail budget exceeded')
    const g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute(positions, 3))
    g.setAttribute('color', new Float32BufferAttribute(colors, 3))
    g.setAttribute('skinIndex', new Uint16BufferAttribute(joints, 4))
    g.setAttribute('skinWeight', new Float32BufferAttribute(weights, 4))
    g.setIndex(faces)
    g.userData.anchors = samples
    g.computeVertexNormals()
    return g
  }
  return { anchor, row, surface, finish }
}

const circle = (count, point) => Array.from({ length: count }, (_, i) => point((Math.PI * 2 * i) / count))
const at = (center, u, v, x, y) => center.clone().addScaledVector(u, x).addScaledVector(v, y)

// A fitted band. Intersect the deformed horn with a plane at the fitting,
// then fit the radial extent along each direction of the ring.
function band(builder, mesh, fit, kind, side) {
  const [center, dir, r] = fit.horn
  const axis = new Vector3(...dir).normalize()
  axis.z *= side
  function sample(distance) {
    const p = new Vector3(center[0], center[1], side * center[2]).addScaledVector(axis, distance)
    const d = hornOffset(fit, p, kind)
    return d ? p.add(d) : p
  }
  const middle = sample(0)
  const normal = sample(0.25 * r)
    .sub(sample(-0.25 * r))
    .normalize()
  sectionBand(builder, middle, normal, r, mesh.geometry.index, mesh.geometry.attributes.position, 20)
}

function sectionBand(builder, middle, normal, r, index, p, sides) {
  const u = new Vector3().crossVectors(normal, new Vector3(0, 0, 1)).normalize()
  const v = new Vector3().crossVectors(normal, u)
  const directions = circle(sides, (a) => u.clone().multiplyScalar(Math.cos(a)).addScaledVector(v, Math.sin(a)))
  const a = new Vector3(),
    b = new Vector3()
  const section = []
  for (let t = 0; t < index.count; t += 3) {
    a.fromBufferAttribute(p, index.getX(t)).sub(middle)
    if (a.lengthSq() > r * r * 7) continue
    for (let k = 0; k < 3; k++) {
      a.fromBufferAttribute(p, index.getX(t + k)).sub(middle)
      b.fromBufferAttribute(p, index.getX(t + ((k + 1) % 3))).sub(middle)
      const da = a.dot(normal),
        db = b.dot(normal)
      if (da <= 0 && db > 0) {
        a.lerp(b, da / (da - db))
        if (a.lengthSq() < r * r * 2.35) section.push(a.clone())
      }
    }
  }
  const radius = directions.map((d) => Math.max(0.71 * r, ...section.map((q) => q.dot(d))))
  const id = builder.anchor(...middle.toArray())
  const profile = [
    [-0.218, -0.25, 0x925126],
    [-0.226, 0.073, 0xffce63],
    [-0.157, 0.161, 0xffeb9d],
    [0, 0.123, 0xd98228],
    [0.157, 0.161, 0xffeb9d],
    [0.226, 0.073, 0xffce63],
    [0.218, -0.25, 0x925126],
  ]
  for (const [i, [s, h, c]] of profile.entries()) {
    const points = directions.map((d, j) => at(middle, normal, d, s * r, radius[j] + (h - 0.158 * s) * r))
    builder.row(id, points, new Color(c), i > 0)
  }
}

// A swept, tapered lock with a broad base buried in the skin. A single
// palette ramp keeps all small parts in the same drawing operation.
function lock(b, root, delta, bend, width, depth, tint, up = [0, 0, 1]) {
  const origin = new Vector3(...root),
    extent = new Vector3(...delta),
    arc = new Vector3(...bend)
  const id = b.anchor(...root)
  const y = new Vector3(...up)
  const x = new Vector3().crossVectors(y, extent).normalize()
  y.crossVectors(extent, x).normalize()
  const dark = new Color(tint[0]),
    light = new Color(tint[1])
  for (const [t, r] of [
    [-0.124, 0.001],
    [0, 0.86],
    [0.26, 1],
    [0.61, 0.704],
    [0.88, 0.25],
    [1, 0.001],
  ]) {
    const p = at(origin, extent, arc, t, 4 * t * (1 - t))
    const color = dark.clone().lerp(light, Math.max(0, t) ** 1.6)
    b.row(
      id,
      circle(10, (a) => at(p, x, y, r * width * Math.cos(a), r * depth * Math.sin(a))),
      color,
      t >= 0,
    )
  }
}
const red = [0x9d1531, 0xff9b35],
  glow = [0xc12b23, 0xffdb76]
export function details(mesh, fit, values, chosen = values, library = null) {
  const b = builder(mesh)
  const mounted = library && chosen.horn?.startsWith('lib-')
  if (values.ring && !mounted) for (const side of [-1, 1]) band(b, mesh, fit, values.horn, side)
  addLibrary(b, fit, chosen, library, (center, points, faces, side) => {
    const normal = new Vector3(-0.47, 0.62, side * 0.63).normalize()
    const index = { count: faces.length, getX: (i) => faces[i] }
    const p = { getX: (i) => points[i].x, getY: (i) => points[i].y, getZ: (i) => points[i].z }
    sectionBand(b, center, normal, fit.collar[3] * 0.216, index, p, 14)
  })
  addSpecials(mesh, fit, chosen, b)
  if (values.mane !== 'original') {
    const [x, y, z, s] = fit.mane
    const plume = values.mane === 'plume'
    for (const side of [-1, 1])
      for (let k = 0; k < 3; k++) {
        const l = s * (1 - 0.113 * k)
        const root = [x - 0.07 * s * k, y - 0.28 * s * k, side * z]
        const rise = plume ? 0.833 - 0.393 * k : 0.292 - 0.37 * k
        lock(
          b,
          root,
          [-l * (plume ? 0.885 : 1.06), rise * l, side * l * (plume ? 0.273 : 0.405)],
          [0.033 * l, l * (plume ? 0.139 : 0.054), side * l * 0.061],
          0.183 * l,
          0.157 * l,
          plume ? red : glow,
        )
      }
  }
  if (values.ridge !== 'original') {
    const crest = values.ridge === 'crest'
    for (const [x, y, l] of fit.ridge)
      lock(
        b,
        [x, y - 0.056 * l, 0],
        [-l * (crest ? 0.57 : 0.95), l * (crest ? 0.96 : 0.52), 0],
        [0.114 * l, 0.067 * l, 0],
        l * 0.356,
        l * 0.201,
        crest ? glow : red,
      )
  }
  if (fit.tip && values.tip !== 'original') {
    const [x, y, z, s] = fit.tip
    if (values.tip === 'leaf')
      lock(b, [x, y, z], [-s, 0.329 * s, 0], [-0.098 * s, -0.038 * s, 0], s * 0.341, s * 0.174, glow)
    else
      for (const side of [-1, 1])
        lock(
          b,
          [x, y, z],
          [-0.926 * s, (0.31 + 0.41 * side) * s, 0],
          [-0.035 * s, -0.128 * s, 0],
          s * 0.214,
          s * 0.132,
          red,
        )
  }
  return b.finish()
}
