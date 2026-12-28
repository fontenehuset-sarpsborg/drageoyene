import { BufferAttribute } from 'three'
import { presets, regions } from './settings.mjs'

export function progress(values) {
  return regions.map((key) => {
    const v = values[key]
    const scale = v < 0 ? -presets.agile[key] : presets.heavy[key]
    return Math.min(1, Math.max(-1, v / scale))
  })
}
const cached = new WeakMap()
function ramp(a, b, x) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
// Coordinates in the undeformed bind pose only. Store a partition of unity,
// so all points sample exactly the original maps on the three calibrated builds.
function fields(position) {
  const a = new Float32Array(3 * position.count),
    b = new Float32Array(a.length)
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i),
      y = position.getY(i),
      z = Math.abs(position.getZ(i))
    const front = ramp(0.25, 1.5, x),
      leg = ramp(1.72, 0.92, y) * ramp(0.22, 0.64, z)
    const high = front * ramp(1.57, 2.18, y) * ramp(0.95, 1.65, x)
    const shoulder = ramp(0.22, 0.83, z) * ramp(2.35, 1.68, x)
    const trunk = (1 - leg) * (1 - high)
    a[3 * i] = trunk * front * (1 - shoulder)
    a[3 * i + 1] = trunk * front * shoulder
    a[3 * i + 2] = (1 - leg) * high
    b[3 * i] = trunk * (1 - front)
    b[3 * i + 1] = leg * front
    b[3 * i + 2] = leg * (1 - front)
  }
  return [a, b]
}
export function attachFit(geometry, source) {
  if (geometry.attributes.fitFront) return
  const data = cached.get(source) ?? fields(source.attributes.position)
  cached.set(source, data)
  const n = geometry.attributes.position.count
  for (const [i, key] of ['fitFront', 'fitRear'].entries()) {
    const out = new Float32Array(n * 3)
    out.set(data[i])
    // Additional wing vertices belong to the panel, not to any body patch.
    if (i === 1) for (let k = data[i].length; k < out.length; k += 3) out[k] = 1
    geometry.setAttribute(key, new BufferAttribute(out, 3))
  }
}
