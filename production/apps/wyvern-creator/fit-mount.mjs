import { design } from '../classic-horns/designs.mjs'
import { sculpt } from '../classic-horns/sculpt.mjs'

// The transferable moon pair is reconstructed from the same authored path
// as Classic. Keep its cap first for the standard Havbris surface ranges.
const crescent = design('moon')
const shape = sculpt(crescent)
const [x0, y0] = crescent.path[0]
const base = shape.triangles[2]
if (base !== shape.tips[0].ring.length) throw new Error('Unexpected cap order')
// The first three knots lie inside the skull. Join them directly, without
// intermediate rings. Keep all exposed rows and both caps exactly as sculpted.
const points = [shape.vertices[base]]
const right = []
const rows = (shape.vertices.length - 2) / base
const start = (r) => r * base + (r ? 1 : 0)
let prior = 0
for (let r = 0; r < rows; r++) {
  if (r < 6 && r % 3 !== 0) continue
  const next = points.length
  points.push(...shape.vertices.slice(start(r), start(r) + base))
  for (let j = 0; j < base; j++) {
    const k = (j + 1) % base
    if (!prior) right.push(next + k, next + j, 0)
    else right.push(prior + j, prior + k, next + k, prior + j, next + k, next + j)
  }
  prior = next
}
const tip = points.push(shape.vertices.at(-1)) - 1
for (let j = 0; j < base; j++) right.push(prior + j, prior + ((j + 1) % base), tip)
const left = right.slice()
for (let i = 0; i < left.length; i += 3) {
  left[i + 1] = right[i + 2]
  left[i + 2] = right[i + 1]
}
function pair({ origin: [x, y], angle, depth, height, width }) {
  const c = Math.cos(angle),
    s = Math.sin(angle)
  return {
    halves: [1, -1].map((side) => ({
      side,
      vertices: points.map((v) => {
        const dx = (v.x - x0) * depth,
          dy = (v.y - y0) * height
        return [x + c * dx + s * dy, y + c * dy - s * dx, side * v.z * width]
      }),
      triangles: side === 1 ? right : left,
    })),
  }
}
// Origin is on the midline at the first design knot. +X towards the nose.
// Keep the buried root and the lateral spread steady when testing length.
const fits = {
  Baby: { origin: [0.347, 0.884], angle: 0.22, depth: 0.135, height: 0.197, width: 0.182 },
  Young: { origin: [0.36, 0.928], angle: 0.13, depth: 0.144, height: 0.196, width: 0.157 },
  Adult: { origin: [0.358, 0.904], angle: 0.025, depth: 0.178, height: 0.233, width: 0.176 },
}
export function moonPair(age, scale) {
  const p = fits[age]
  if (!p || !Number.isFinite(scale) || scale < 0.8 || scale > 1.15) throw RangeError('Missing moon fit')
  return pair({ ...p, height: p.height * scale })
}
