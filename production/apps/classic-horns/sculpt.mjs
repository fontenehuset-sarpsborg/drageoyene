// Sweep a varying cross section along a smooth centreline. The datum and
// first two knots stay inside the original skull. Dimensions are model units.
import { Vector3 as V } from 'three'

const base = [
  [1.979, 3.816, 0.262, 0.174],
  [1.957, 3.926, 0.356, 0.232],
  [1.906, 4.042, 0.441, 0.226],
]
const vector = (k) => new V(k[0], k[1], k[2])
const { sin, cos, PI } = Math
function samples(path, steps) {
  const out = []
  const knots = path.map(([x, y, z, r, d]) => [x, y, z, r, d ?? r])
  for (let i = 0; i < knots.length - 1; i++) {
    const a = knots[Math.max(0, i - 1)],
      b = knots[i],
      c = knots[i + 1],
      d = knots[Math.min(i + 2, knots.length - 1)]
    for (let j = 0; j < steps; j++) {
      const t = j / steps
      out.push(
        b.map(
          (x, k) =>
            x +
            0.5 *
              t *
              (c[k] - a[k] + t * (2 * a[k] - 5 * x + 4 * c[k] - d[k] + t * (3 * (x - c[k]) + d[k] - a[k]))),
        ),
      )
    }
  }
  out.push(knots.at(-1))
  return out
}
function projected(axis, tangent) {
  return axis.clone().addScaledVector(tangent, -axis.dot(tangent)).normalize()
}
export function sculpt(spec) {
  const vertices = [],
    triangles = [],
    tips = []
  const add = (v) => vertices.push(v) - 1
  function join(a, b) {
    for (let i = 0; i < a.length; i++) {
      const j = (i + 1) % a.length
      triangles.push(a[i], a[j], b[j], a[i], b[j], b[i])
    }
  }
  function close(ring, point) {
    const k = add(point)
    for (let i = 0; i < ring.length; i++) triangles.push(ring[i], ring[(i + 1) % ring.length], k)
  }
  const { cut, path, split } = spec
  function sweep(knots, opening = null, branch = false) {
    const steps = cut === 'ram' ? 4 : 3
    const sections = samples(knots, steps)
    let ring = opening,
      axis = cut === 'bolt' ? new V(-1, 0, 1) : new V(0, 1, 0),
      travel = 0
    const count = opening?.length ?? (cut === 'quartz' ? 12 : 16)
    let previous = vector(sections[0])
    const stop = !!split && !branch
    if (opening) axis = vertices[opening[0]].clone().sub(previous)
    const start = opening ? 1 : 0
    for (let i = start; i < sections.length - (stop ? 0 : 1); i++) {
      const k = sections[i],
        p = vector(k)
      const tangent = vector(sections[Math.min(i + 1, sections.length - 1)])
        .sub(vector(sections[Math.max(0, i - 1)]))
        .normalize()
      if (cut === 'quartz') {
        const tilt = Math.max(0, Math.min(1, (i / steps - 2) / 2))
        tangent.lerp(new V(-0.386, 0.807, 0.449), tilt).normalize()
        if (i > steps * 4 && i % steps !== 0) continue
      }
      if (cut === 'bolt') {
        const tilt = Math.max(0, Math.min(1, (i / steps - 2) / 1.77))
        tangent.lerp(new V(0, 1, 0), tilt).normalize()
        if (i >= steps * 3 && i % steps !== 0) continue
      }
      travel += p.distanceTo(previous)
      previous = p
      if (!i && split) axis = vector(split[0][0]).sub(vector(split[1][0]))
      axis = projected(axis, tangent)
      const cross = new V().crossVectors(tangent, axis)
      const t = i / steps
      const blend = branch ? 1 : Math.min(1, Math.max(0, (t - 2) / 1.4))
      const next = []
      for (let j = 0; j < count; j++) {
        let angle = (2 * PI * j) / count
        if (cut === 'quartz') angle += blend * (j % 2 ? -0.224 : 0.224)
        const a = cos(angle),
          b = sin(angle)
        let radius = 1 + 0.023 * cos(3 * angle + 0.31 * travel)
        let depth = 0.925
        if (cut === 'ram') radius += blend * 0.06 * cos(31 * travel)
        if (cut === 'fluted') radius += blend * 0.056 * cos(5 * angle + 0.67 * travel)
        if (cut === 'blade') depth -= blend * 0.34
        if (cut === 'leaf') depth *= 1 + blend * (0.35 * Math.exp(-30 * a * a) - 0.34 * Math.abs(a))
        if (cut === 'quartz') radius = 1 + 0.025 * (1 - blend) * cos(3 * angle)
        if (cut === 'bolt') {
          radius += blend * 0.09 * cos(4 * angle)
          depth -= blend * 0.45
        }
        next.push(
          add(
            p
              .clone()
              .addScaledVector(axis, k[3] * a * radius)
              .addScaledVector(cross, k[4] * b * depth * radius),
          ),
        )
      }
      if (!ring) close([...next].reverse(), p.clone().addScaledVector(tangent, -0.042))
      else join(ring, next)
      ring = next
    }
    if (!stop) {
      tips.push({ tip: vertices.length, ring })
      close(ring, vector(knots.at(-1)))
    }
    return ring
  }
  const trunk = sweep([...base, ...path])
  if (split) {
    // Bisect one open loop into two loops sharing a saddle. The branches
    // are part of the surface, not two intersecting cones at the fork.
    const a = vertices[trunk[4]],
      b = vertices[trunk[12]]
    const bridge = [0.25, 0.5, 0.75].map((t) =>
      add(
        a
          .clone()
          .lerp(b, t)
          .add(new V(-0.019, 0.055, 0.017).multiplyScalar(sin(PI * t))),
      ),
    )
    const loops = [
      [...trunk.slice(12), ...trunk.slice(0, 5), ...bridge],
      [...trunk.slice(4, 13), ...bridge.reverse()],
    ]
    const surface = vertices.length,
      branchStarts = []
    for (let j = 0; j < 2; j++) {
      const centre = new V()
      for (const index of loops[j]) centre.add(vertices[index])
      centre.divideScalar(loops[j].length)
      branchStarts.push(vertices.length)
      sweep([[...centre.toArray(), 0.085], ...split[j]], loops[j], true)
    }
    // Relax the saddle only, keeping the shared root and terminal tines exact.
    const lower = trunk[0] - 2 * trunk.length
    const links = vertices.map(() => new Set())
    for (let i = 0; i < triangles.length; i += 3)
      for (let j = 0; j < 3; j++) {
        const a = triangles[i + j],
          b = triangles[i + ((j + 1) % 3)]
        links[a].add(b)
        links[b].add(a)
      }
    const ids = []
    for (let i = lower; i < surface; i++) ids.push(i)
    for (const start of branchStarts) for (let i = 0; i < 4 * loops[0].length; i++) ids.push(start + i)
    for (let round = 0; round < 12; round++) {
      const next = ids.map((i) => {
        const avg = new V()
        for (const k of links[i]) avg.add(vertices[k])
        return avg.divideScalar(links[i].size)
      })
      ids.forEach((i, j) => {
        vertices[i].lerp(next[j], 0.49)
      })
    }
  }
  return { vertices, triangles, tips }
}
