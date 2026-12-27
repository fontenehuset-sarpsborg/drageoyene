import { BufferAttribute, Vector3 } from 'three'
import { design } from '../classic-horns/designs.mjs'
import { sculpt } from '../classic-horns/sculpt.mjs'

const start = 8795,
  capacity = 876,
  turn = Math.PI * 2
const cache = new Map()
const clip = (x) => Math.min(1, Math.max(0, x))
// Ring coordinates are measured once on the neutral shape. Carry the angle
// as a unit vector, so interpolation across a full turn stays continuous.
function generate(id, position) {
  const out = new Float32Array(4 * capacity)
  function point(i, t, theta, r = 1) {
    out.set([clip(t), Math.cos(theta) * r, Math.sin(theta) * r, 1], 4 * i)
  }
  if (id === 'antler') {
    // The legacy branched mesh has no ordered rings. Use a continuous
    // oblique projection. The height is shared by the three tips.
    for (let i = 0; i < capacity; i++) {
      const x = position.getX(i + start),
        y = position.getY(i + start),
        z = position.getZ(i + start)
      const top = (y - 4.02) * 1.19
      const t = 0.04 + 0.84 * top + 0.15 * (1.85 - x)
      point(i, t, turn * (0.18 + 0.36 * (1.89 - x) + 0.28 * (z - 0.4)))
    }
    return out
  }
  const spec = design(id)
  if (!spec) throw new RangeError('Unknown horn design')
  const { vertices, tips } = sculpt(spec)
  const count = spec.cut === 'quartz' ? 12 : 16
  // Ring zero is immediately followed by the hidden cap centre.
  const rings = (first, end, n, cap = false) => {
    const result = []
    for (let i = first; i < end; i += n + (cap && i === first ? 1 : 0)) {
      const center = new Vector3()
      for (let j = 0; j < n; j++) center.add(vertices[i + j])
      result.push({ first: i, n, center: center.divideScalar(n) })
    }
    return result
  }
  function span(rows, from, to, tip, blend = 0) {
    let distance = 0
    rows.forEach((r, i) => {
      if (i) distance += r.center.distanceTo(rows[i - 1].center)
      r.distance = distance
    })
    if (tip != null) distance += vertices[tip].distanceTo(rows.at(-1).center)
    for (let i = 0; i < rows.length; i++) {
      const r = rows[i]
      for (let j = 0; j < r.n; j++)
        point(
          r.first + j,
          from + ((to - from) * r.distance) / distance,
          (turn * j) / r.n,
          blend ? Math.min(1, (i + 1) / blend) : 1,
        )
    }
    if (tip != null) point(tip, to, 0, 0)
  }
  const fork = !!spec.split
  const end = fork ? 1 + (3 * (spec.path.length + 2) + 1) * count : tips[0].tip
  const stem = rings(0, end, count, true)
  point(count, 0, 0, 0)
  let socket = 0
  while (socket < stem.length - 2 && stem[socket].center.y < 4.087) socket++
  span(stem.slice(0, socket + 1), 0, 0.115)
  span(stem.slice(socket), 0.115, fork ? 0.49 : 1, fork ? null : tips[0].tip)
  if (fork) {
    // Collapse the angular coordinate right at the saddle. Both tines
    // resume the same length coordinate without a band across the join.
    for (let k = 0; k < count; k++) point(end - count + k, 0.49, 0, 0)
    for (let k = 0; k < 3; k++) point(end + k, 0.49, 0, 0)
    let first = end + 3
    for (const { tip, ring } of tips) {
      span(rings(first, tip, ring.length), 0.535, 1, tip, 2)
      first = tip + 1
    }
  }
  return out
}
export function trace(id, geometry, neutral = geometry.attributes.position) {
  const p = geometry.attributes.position
  if (p.count < start + 2 * capacity) throw new RangeError('Wrong horn layout')
  const values = id === 'antler' ? generate(id, neutral) : (cache.get(id) ?? generate(id, p))
  if (id !== 'antler') cache.set(id, values)
  const a = new Float32Array(p.count * 4)
  a.set(values, start * 4)
  a.set(values, (start + capacity) * 4)
  return new BufferAttribute(a, 4)
}
