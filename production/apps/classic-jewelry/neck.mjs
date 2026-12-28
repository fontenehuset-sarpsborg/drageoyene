import { Matrix4, Ray, Triangle } from 'three'
import { star, vec } from './metal.mjs'

const tau = 2 * Math.PI
// Find the surface once on the bound shape, never on the camera image.
// Retain the triangle and barycentric weights, so the complete neck opens,
// twists and contracts with the same three animated points as the skin.
function anchors(mesh) {
  const g = mesh.geometry,
    p = g.attributes.position,
    f = g.index.array
  const triangles = [],
    nodes = new Map(),
    samples = []
  const point = (i) => vec().fromBufferAttribute(p, i)
  for (let i = 0; i < f.length; i += 3) {
    const a = f[i],
      b = f[i + 1],
      c = f[i + 2]
    if (a >= 8050 || b >= 8050 || c >= 8050) continue
    if (Math.max(p.getX(a), p.getX(b), p.getX(c)) < 0.88) continue
    if (Math.min(p.getY(a), p.getY(b), p.getY(c)) > 2.71 || Math.max(p.getY(a), p.getY(b), p.getY(c)) < 1.78)
      continue
    triangles.push({ a, b, c, tri: new Triangle(point(a), point(b), point(c)) })
  }
  function node(i) {
    if (!nodes.has(i)) nodes.set(i, vec())
    return nodes.get(i)
  }
  function sample(angle, h) {
    const ray = new Ray(vec(1.6, h, 0), vec(Math.cos(angle), 0, Math.sin(angle))),
      hit = vec()
    let at,
      dist = Infinity
    const weights = vec()
    for (const t of triangles) {
      const { a, b, c } = t.tri
      if (!ray.intersectTriangle(a, b, c, false, hit)) continue
      const d = hit.distanceToSquared(ray.origin)
      if (d < dist) {
        dist = d
        at = t
        t.tri.getBarycoord(hit, weights)
      }
    }
    if (!at) throw new Error('No neck surface')
    const a = node(at.a),
      b = node(at.b),
      c = node(at.c),
      pos = vec()
    samples.push(() =>
      pos.copy(a).multiplyScalar(weights.x).addScaledVector(b, weights.y).addScaledVector(c, weights.z),
    )
    return pos
  }
  return {
    sample,
    refresh() {
      for (const [i, v] of nodes) mesh.getVertexPosition(i, v)
      for (const read of samples) read()
    },
  }
}

function chain(b, frames, delta, radius, dye, depth) {
  const sides = b.compact ? 2 : b.game ? 4 : 7
  let first, prev
  for (const frame of frames) {
    b.use(frame)
    const row = []
    for (let i = 0; i < sides; i++) {
      const a = (tau * i) / sides,
        cos = Math.cos(a),
        sin = Math.sin(a)
      row.push(
        b.vertex(
          vec(0, delta + radius * cos, depth + radius * sin),
          b.compact ? vec(0, 0, 1) : vec(0, cos, sin),
          dye,
        ),
      )
    }
    if (prev) b.join(prev, row)
    else first = row
    prev = row
  }
  b.join(prev, first)
}

function necklace(b, frames, id) {
  if (id === 'links') {
    for (let i = 0; i < frames.length; i++) {
      b.use(frames[i])
      b.link(0, 0, 0.068, 0.109, 0.061, 0.026, 0, i % 2 ? 0.73 : -0.73, 14, 6)
      if (i % 4 === 0) {
        b.bead(0, 0, 0.087, 0.055, 0, 8, 4)
        b.bead(0, 0, 0.123, 0.04, i % 8 === 0 ? 1 : 2, 8, 4)
      }
    }
  } else if (id === 'pearls') {
    chain(b, frames, 0, 0.026, 0, 0.059)
    for (let i = 0; i < frames.length; i++) {
      b.use(frames[i])
      b.bead(0, 0, 0.072, i % 2 ? 0.052 : 0.093, i % 2 ? 1 : 2, 10, 6)
      if (i % 2) b.bead(0, 0, 0.115, 0.019, 0, 6, 4)
    }
  } else if (id === 'collar') {
    chain(b, frames, 0, 0.087, 1, 0.022)
    for (const side of [-1, 1]) chain(b, frames, 0.086 * side, 0.027, 0, 0.044)
    for (let j = 0; j < frames.length; j += 2) {
      b.use(frames[j])
      b.cut(0, 0, 0.087, star(0.095, 4, 0.7, 1.15), 0.035, 0)
      b.cut(0, 0, 0.111, star(0.059, 4, 0.69, 1.15), 0.053, j % 4 ? 1 : 2)
    }
  } else {
    chain(b, frames, 0, 0.027, 0, 0.026)
    for (let j = 1; j < frames.length; j += 4) {
      b.use(frames[j])
      b.bead(0, 0, 0.029, 0.041, 0, 7, 4)
    }
  }
}

function pendant(b, id) {
  // The bail bridges the chain and the loop even on the thin standalone cord.
  b.bead(0, 0, -0.022, 0.045, 0, 10, 6)
  b.link(0, -0.065, 0.015, 0.054, 0.082, 0.021, 0, 0, 12)
  b.bead(0, -0.122, 0.024, 0.041, 2)
  const y = -0.321
  if (id === 'compass') {
    b.link(0, y, 0.003, 0.16, 0.16, 0.022, 0, 0, 24)
    b.cut(0, y, 0.008, star(0.211, 8, 0.4, 1.04), 0.055, 0)
    b.cut(0, y, 0.039, star(0.23, 4, 0.29, 1.12), 0.05, 5)
    b.link(0, y, 0.082, 0.093, 0.093, 0.02, 0)
    b.cut(0, y, 0.089, star(0.092, 5, 0.94), 0.071, 1)
    for (let i = 0; i < 4; i++) {
      const a = (tau * (i + 0.5)) / 4
      b.bead(0.157 * Math.cos(a), y + 0.157 * Math.sin(a), 0.048, 0.023, 2, 6, 4)
    }
  } else if (id === 'seal') {
    b.cut(0, y, 0, star(0.2, 10, 1), 0.054, 4, 0.89)
    b.link(0, y, 0.034, 0.202, 0.202, 0.028, 0, 0, 26)
    b.link(0, y, 0.06, 0.154, 0.154, 0.011, 1, 0, 20, 5)
    for (let i = 0; i < 8; i++) {
      const a = (tau * i) / 8
      b.bead(0.19 * Math.cos(a), y + 0.19 * Math.sin(a), 0.063, i % 2 ? 0.018 : 0.03, i % 2 ? 2 : 1, 7, 4)
    }
    b.cut(0, y, 0.059, star(0.11, 4, 0.68, 1.44), 0.039, 0)
    b.cut(0, y, 0.091, star(0.075, 4, 0.65, 1.39), 0.045, 1)
    b.cut(0, y, 0.126, star(0.03, 4, 0.5, 1.46), 0.017, 2)
  } else {
    const heart = [
      [0, 0.105],
      [0.066, 0.17],
      [0.149, 0.171],
      [0.212, 0.105],
      [0.214, 0.013],
      [0.157, -0.069],
      [0, -0.227],
      [-0.157, -0.069],
      [-0.214, 0.013],
      [-0.212, 0.105],
      [-0.149, 0.171],
      [-0.066, 0.17],
    ]
    b.cut(0, y, 0.012, heart, 0.078, 0, 0.84)
    b.cut(
      0,
      y,
      0.075,
      heart.map(([x, v]) => [x * 0.84, v * 0.83]),
      0.091,
      1,
      0.49,
    )
    b.cut(-0.082, y + 0.088, 0.147, star(0.031, 4, 0.33, 1.52), 0.009, 2)
  }
}

export function neckMount(mesh) {
  const { sample, refresh } = anchors(mesh)
  const steps = 32
  const points = Array.from({ length: steps }, (_, i) => {
    const t = (tau * i) / steps
    return sample(t, 2.264 + 0.397 * (1 - Math.exp(-1.85 * (1 - Math.cos(t)))))
  })
  return { points, refresh, low: sample(0, 1.825) }
}

export function neckParts(b, mesh, { neck, pendant: id }, mount) {
  if (!neck && !id) return () => {}
  const { points, refresh, low } = mount ?? neckMount(mesh)
  const steps = points.length
  const frames = points.map(() => new Matrix4()),
    medal = new Matrix4(),
    roll = new Matrix4()
  b.part('neck', neck ? 'neck' : 'pendant', () => necklace(b, frames, neck))
  if (id)
    b.part('pendant', 'pendant', () => {
      b.use(medal)
      pendant(b, id)
    })
  const x = vec(),
    y = vec(),
    z = vec(),
    origin = vec(),
    mid = vec()
  const bodyUp = vec()
  const far = points[steps / 2]
  const at = points[0]
  return (time) => {
    refresh()
    mid.lerpVectors(points[steps / 4], points[(3 * steps) / 4], 0.5)
    bodyUp.subVectors(at, low).normalize()
    for (let i = 0; i < steps; i++) {
      const a = points[i]
      x.subVectors(points[(i + 1) % steps], points[(i + steps - 1) % steps]).normalize()
      z.subVectors(a, mid).addScaledVector(bodyUp, 0.27)
      if (!i) z.subVectors(at, far)
      y.crossVectors(x, z).normalize()
      z.crossVectors(y, x).normalize()
      frames[i].makeBasis(x, y, z).setPosition(a)
    }
    if (id) {
      // Rest on the breast and raise the lower edge slightly. A bounded roll
      // allows a pendant to move without swinging back through the chest.
      x.setFromMatrixColumn(frames[0], 0)
      z.crossVectors(bodyUp, x).normalize()
      y.crossVectors(x, z).normalize()
      origin.copy(at).addScaledVector(z, neck ? 0.134 : 0.064)

      const a = 0.065 * Math.sin(time * 4.5) + 0.035 * Math.sin(time * 2.2)
      medal.makeBasis(x, y, z).setPosition(origin).multiply(roll.makeRotationZ(a))
    }
  }
}
