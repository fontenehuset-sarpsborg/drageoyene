// Read a single shareable Classic design. No source skeleton, mesh slots,
// materials or target-specific measurements travel with the shape.
import { design } from '../classic-horns/designs.mjs'
import { sculpt } from '../classic-horns/sculpt.mjs'

const spec = design('moon')
const source = sculpt(spec)
const [forward, up] = spec.path[0]
const cap = source.triangles[2]
const tip = source.tips[0].tip
const span = source.tips[0].ring.length
if (cap !== span || tip !== source.vertices.length - 1 || (tip - 1) % span !== 0)
  throw new Error('Review Classic ring order before transferring this shape')

// Surface painting expects cap, ordered rings, tip. Classic inserts
// the bottom cap after its first ring. Remap vertices and indices together.
const order = (i) => (i === cap ? 0 : i < cap ? i + 1 : i)
const ordered = new Array(source.vertices.length)
source.vertices.forEach((v, i) => {
  ordered[order(i)] = v
})
const outward = source.triangles.map(order)
const reflected = outward.slice()
for (let i = 0; i < reflected.length; i += 3) {
  reflected[i + 1] = outward[i + 2]
  reflected[i + 2] = outward[i + 1]
}

// Coordinates are forward, up and outward. Set the origin on the skull
// midline in the target's bind pose. A positive angle tilts towards the snout.
export function transferHorn(id, { origin, angle, depth, height, width }) {
  if (id !== 'moon') throw new RangeError('Only the shared moon pair is supported')
  if (
    !Array.isArray(origin) ||
    origin.length !== 2 ||
    ![...origin, angle, depth, height, width].every(Number.isFinite) ||
    // Dimensions are fractions of standing height, like the target bind pose.
    Math.min(depth, height, width) < 1e-4 ||
    Math.max(depth, height, width, Math.abs(origin[0]), Math.abs(origin[1])) > 2 ||
    Math.abs(angle) > Math.PI
  )
    throw new RangeError('Expected a measured horn fit')
  const c = Math.cos(angle)
  const s = Math.sin(angle)
  const halves = [1, -1].map((side) => {
    const vertices = ordered.map((v) => {
      const x = (v.x - forward) * depth
      const y = (v.y - up) * height
      return [origin[0] + c * x + s * y, origin[1] + c * y - s * x, side * v.z * width]
    })
    return { side, vertices, triangles: (side === 1 ? outward : reflected).slice() }
  })
  return { id, span, halves }
}
