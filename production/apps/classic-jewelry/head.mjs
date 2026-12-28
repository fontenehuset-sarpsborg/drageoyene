import { Matrix4, Ray } from 'three'
import { star, vec } from './metal.mjs'

const tau = 2 * Math.PI
const start = 8795
const count = 876
// All 11 swept horns share ordered rings up to the first branch. For
// the original branching antler measure its continuous trunk separately.
function centreline(g, id) {
  const p = g.attributes.position
  if (id === 'antler') {
    const rows = []
    for (let k = 0; k <= 6; k++) {
      const t = 0.195 + k * 0.042
      const q = vec()
      let total = 0
      for (let i = start; i < start + count; i++) {
        const w = Math.max(0, 1 - Math.abs(g.attributes.hornPath.getX(i) - t) / 0.074)
        q.addScaledVector(vec().fromBufferAttribute(p, i), w)
        total += w
      }
      if (total) rows.push(q.divideScalar(total))
    }
    return rows
  }
  const n = id === 'quartz' ? 12 : 16,
    rows = []
  const first = id === 'ram' ? 18 : 9
  for (let j = first; j < first + 7; j++) {
    const c = vec()
    for (let k = 0; k < n; k++) c.add(vec().fromBufferAttribute(p, start + j * n + 1 + k))
    rows.push(c.divideScalar(n))
  }
  return rows
}
function rings(g, id) {
  const centers = centreline(g, id),
    tri = [],
    p = g.attributes.position
  const points = Array.from({ length: count }, (_, i) => vec().fromBufferAttribute(p, i + start))
  const f = g.index.array
  for (let j = 0; j < f.length; j += 3) {
    if (f[j] < start || f[j] >= start + count) continue
    tri.push([points[f[j] - start], points[f[j + 1] - start], points[f[j + 2] - start]])
  }
  const lengths = [0]
  for (let i = 1; i < centers.length; i++)
    lengths.push(lengths.at(-1) + centers[i].distanceTo(centers[i - 1]))
  const along = (d) => {
    let j = 1
    while (j < lengths.length - 1 && lengths[j] < d) j++
    return centers[j - 1].clone().lerp(centers[j], (d - lengths[j - 1]) / (lengths[j] - lengths[j - 1]))
  }
  const ray = new Ray(),
    hit = vec()
  function section(d) {
    const center = along(d),
      axis = along(d + 0.065)
        .sub(along(d - 0.065))
        .normalize()
    const north = vec(0.19, 0.83, 1)
    const east = axis.clone().cross(north).normalize()
    north.crossVectors(east, axis)
    return (angle) => {
      const normal = north.clone().multiplyScalar(Math.cos(angle)).addScaledVector(east, Math.sin(angle))
      ray.set(center, normal)
      let radius = 0.5
      for (const [a, b, c] of tri) {
        if (ray.intersectTriangle(a, b, c, false, hit)) radius = Math.min(radius, hit.distanceTo(center))
      }
      if (radius >= 0.47 || radius < 0.022) radius = 0.16
      const point = center.clone().addScaledVector(normal, radius)
      return { point, normal, axis }
    }
  }
  return { section, length: Math.min(0.452, lengths.at(-1) * 0.91) }
}
function cuff(b, section, d, width, thickness, tint, trim) {
  const rows = []
  const sides = b.compact ? 10 : b.game ? 14 : 20
  // Faceted bevels and a closed inner rim. Slight overlap keeps the setting seated.
  for (const [depth, r, slope] of [
    [-0.49, -0.007, -0.89],
    [-0.5, 0.6 * thickness, -0.71],
    [-0.34, thickness, -0.07],
    [0.34, thickness, 0.07],
    [0.5, 0.6 * thickness, 0.71],
    [0.49, -0.007, 0.89],
  ]) {
    if (b.compact && Math.abs(depth) === 0.5) continue
    const cut = section(d + depth * width)
    const ids = []
    for (let i = 0; i < sides; i++) {
      const { point, normal, axis } = cut((i * tau) / sides)
      ids.push(
        b.vertex(
          point.addScaledVector(normal, r),
          normal.addScaledVector(axis, slope * 2).normalize(),
          trim && Math.abs(depth) < 0.4 ? tint : 0,
        ),
      )
    }
    if (rows.length) b.join(rows.at(-1), ids)
    rows.push(ids)
  }
  if (!b.compact) b.join(rows.at(-1), rows[0])
}
const orient = (p, x, y, z) => new Matrix4().makeBasis(x, y, z).setPosition(p)
function horns(b, frame, g, id, kind) {
  const { section, length } = rings(g, id)
  const first = length * 0.24,
    last = length * 0.84,
    middle = length * 0.56
  const width = Math.min(length * 0.31, 0.088)
  for (const side of [1, -1]) {
    const mirror = new Matrix4().makeScale(1, 1, side)
    const place = (local) => b.use(frame(mirror.clone().multiply(local)))
    place(new Matrix4())
    if (kind === 'sun') {
      cuff(b, section, middle, 2.1 * width, 0.035, 1, true)
      for (const sign of [-1, 1])
        cuff(b, section, middle + sign * width * 0.96, width * 0.45, 0.046, 0, false)
      for (let j = 0; j < 6; j++) {
        const { point, normal, axis } = section(middle)((j * tau) / 6 + 0.29)
        place(orient(point, axis, normal.clone().cross(axis), normal))
        b.cut(0, 0, 0.041, star(0.08, 4, 0.69, 0.93), 0.022, 0)
        b.cut(0, 0, 0.058, star(0.048, 4, 0.7, 0.93), 0.018, 2)
      }
    } else {
      cuff(b, section, first, width, 0.037, 0, false)
      cuff(b, section, last, width * 0.83, 0.034, 0, false)
      if (kind === 'twins') {
        for (const d of [first, last]) {
          for (const angle of [0.28, 1.63, -1.07]) {
            const { point, normal, axis } = section(d)(angle)
            place(orient(point, axis, normal.clone().cross(axis), normal))
            b.cut(0, 0, 0.026, star(0.072, 4, 0.71, 1.43), 0.034, 0)
            b.cut(0, 0, 0.054, star(0.051, 4, 0.68, 1.55), 0.049, 1)
            b.cut(0, 0, 0.099, star(0.017, 4, 0.6, 1.48), 0.01, 2)
          }
        }
      } else {
        const end = (d) => {
          const ring = section(d)
          const view = id === 'bull' ? vec(0.79, -0.85, 0.3) : vec(0.16, -0.18, 1)
          const turn = Math.atan2(ring(Math.PI / 2).normal.dot(view), ring(0).normal.dot(view))
          const { point, normal } = ring(turn)
          return point.addScaledVector(normal, 0.043)
        }
        const a = end(first),
          z = end(last)
        const out = id === 'bull' ? vec(0.8, 0, 0.45) : vec(0, 0, 1)
        let prior
        for (let k = 0; k <= 10; k++) {
          const t = k / 10,
            depth = 4 * t * (1 - t)
          const q = a
            .clone()
            .lerp(z, t)
            .addScaledVector(out, 0.122 * depth)
          q.y -= 0.117 * depth
          if (prior) {
            const length = prior.distanceTo(q)
            const axis = q.clone().sub(prior).normalize()
            const across = axis
              .clone()
              .cross(vec(0, 0, 1))
              .normalize()
            place(orient(q.clone().lerp(prior, 0.5), axis, across, axis.clone().cross(across)))
            b.link(0, 0, 0, length * 0.5, 0.012, 0.009, 0, k % 2 ? 0.7 : -0.7, 8, 4)
            place(new Matrix4())
          }
          prior = q
          b.bead(q.x, q.y, q.z, k % 5 ? 0.026 : 0.046, k % 5 ? (k % 2 ? 0 : 2) : 1, 7, 4)
          if (k === 5) {
            const base = orient(q, vec(1), vec(0, 1), vec(0, 0, 1))
            place(base)
            b.link(0, -0.044, 0, 0.024, 0.044, 0.012)
            b.cut(0, -0.17, 0, star(0.106, 5, 0.49, 1.06), 0.038, 0)
            b.cut(0, -0.17, 0.024, star(0.072, 5, 0.48, 1.06), 0.043, 1)
            place(new Matrix4())
          }
        }
      }
    }
  }
}

function ears(b, frame, g, id) {
  for (const side of [1, -1]) {
    const anchor = vec().fromBufferAttribute(g.attributes.position, side === 1 ? 5644 : 5643)
    const z = vec(0.28, 0, 0.96 * side),
      up = vec(0, 1, 0),
      right = vec(0.96, 0, -0.28 * side)
    const place = (step) => orient(anchor.clone().addScaledVector(z, step), right, up, z)
    b.use(frame(place(0.025)))
    b.bead(0, 0, 0, 0.066, 0)
    b.bead(0, 0, 0.049, 0.042, id === 'crescent' ? 2 : 1)
    b.use(frame(place(0.039), true))
    b.link(0, -0.078, 0, 0.032, 0.06, 0.014)
    if (id === 'drop') {
      const drop = [
        [0, 0.191],
        [0.09, 0.043],
        [0.115, -0.042],
        [0.086, -0.125],
        [0, -0.166],
        [-0.086, -0.125],
        [-0.115, -0.042],
        [-0.09, 0.043],
      ]
      b.cut(0, -0.294, 0, drop, 0.064, 0)
      b.cut(
        0,
        -0.298,
        0.042,
        drop.map(([x, y]) => [x * 0.82, y * 0.81]),
        0.084,
        1,
      )
      b.bead(-0.025, -0.209, 0.099, 0.018, 2, 7, 4)
      b.bead(0, -0.122, 0, 0.039, 2)
    } else if (id === 'crescent') {
      // Taper a curved crescent towards both ends.
      let prev
      const steps = b.compact ? 10 : b.game ? 12 : 23,
        sides = b.compact ? 3 : b.game ? 5 : 8
      for (let i = 0; i <= steps; i++) {
        const a = 0.83 + ((tau - 1.66) * i) / steps,
          r = 0.006 + 0.048 * Math.sin((Math.PI * i) / steps)
        const row = []
        for (let k = 0; k < sides; k++) {
          const n = vec(
            Math.cos(a) * Math.cos((tau * k) / sides),
            Math.sin(a) * Math.cos((tau * k) / sides),
            Math.sin((tau * k) / sides),
          )
          row.push(
            b.vertex(
              vec(0.035 + 0.14 * Math.cos(a), -0.295 + 0.14 * Math.sin(a), 0).addScaledVector(n, r),
              n,
              0,
            ),
          )
        }
        if (prev) b.join(prev, row)
        prev = row
      }
      b.bead(0.056, -0.281, 0, 0.055, 2)
      b.link(0.054, -0.228, 0, 0.011, 0.075, 0.009, 0, 0, 10, 5)
      b.bead(0, -0.136, 0, 0.047, 1)
    } else {
      for (const [dx, dy, hue] of [
        [-0.246, -0.346, 1],
        [-0.113, -0.492, 1],
        [0.062, -0.376, 2],
      ]) {
        const q = vec(dx, dy + 0.13, 0)
        const t = vec(q.y, -q.x, 0).normalize()
        const gem = [
          [0, 0],
          [q.x * 0.49 + t.x * 0.069, q.y * 0.49 + t.y * 0.069],
          [q.x, q.y],
          [q.x * 0.49 - t.x * 0.069, q.y * 0.49 - t.y * 0.069],
        ]
        for (const inset of [0, 0.22]) {
          const points = gem.map(([x, y]) => [(x - q.x / 2) * (1 - inset), (y - q.y / 2) * (1 - inset)])
          b.cut(q.x / 2, q.y / 2 - 0.13, inset * 0.144, points, 0.041, inset ? hue : 0)
        }
      }
      b.cut(0, -0.135, 0.046, star(0.086, 4, 0.66), 0.041, 0)
      b.bead(0, -0.134, 0.082, 0.039, 2)
    }
  }
}

export function headParts(b, mesh, controller, selection) {
  const bone = mesh.skeleton.bones.findIndex((x) => x.name === 'head')
  const motion = new Matrix4(),
    angle = new Matrix4()
  const tmp = vec(),
    entries = []
  function frame(base, swing = false) {
    const now = new Matrix4()
    entries.push({ now, base, swing })
    return now
  }
  const { horn, ear } = selection
  if (horn) b.part('horn', 'horn', () => horns(b, frame, mesh.geometry, controller.horns.id, horn))
  if (ear) b.part('ear', 'ear', () => ears(b, frame, mesh.geometry, ear))
  const root = mesh.skeleton.bones[bone]
  const inverse = mesh.skeleton.boneInverses[bone]
  return (time) => {
    motion
      .multiplyMatrices(root.matrixWorld, inverse)
      .premultiply(mesh.bindMatrixInverse)
      .multiply(mesh.bindMatrix)
    for (const { base, now, swing } of entries) {
      now.multiplyMatrices(motion, base)
      if (swing) {
        // The hinge points partly towards gravity. Bound travel away from the jaw.
        const e = now.elements
        const tilt = Math.atan2(-e[1], Math.max(0.3, e[5]))
        tmp.set(0, 0, 1)
        angle.makeRotationAxis(
          tmp,
          Math.max(-0.45, Math.min(0.45, 0.72 * tilt + 0.093 * Math.sin(time * 5.35))),
        )
        now.multiply(angle)
      }
    }
  }
}
