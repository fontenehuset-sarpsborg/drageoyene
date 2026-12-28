import { Vector3 as V } from 'three'

// Per lock: nine rings of ten points, one root cap and one tip.
// The base and first ring are fixed. Retain UVs and all skin weights.
const locks = 18,
  stride = 92,
  n = 10
const first = (r) => r * n + (r ? 1 : 0)
const dot = (a, b) => a.dot(b)
const _clamp = (x, min, max) => Math.min(max, Math.max(min, x))
const { sin, cos, PI } = Math
const vec = (a, i) => new V().fromArray(a, 3 * i)
function read(a, lock) {
  const off = lock * stride
  const points = Array.from({ length: stride }, (_, i) => vec(a, off + i))
  const centers = Array.from({ length: 9 }, (_, r) => {
    const v = new V()
    for (let j = 0; j < n; j++) v.add(points[first(r) + j])
    return v.divideScalar(n)
  })
  centers.push(points[91])
  return { points, centers }
}
function frame(v, dir) {
  return v.clone().addScaledVector(dir, -dot(v, dir)).normalize()
}
function spine(c, which, side, spec, length) {
  const [x, y, z, bow] = spec.guides[which]
  const p = c[1]
  const rootDir = c[2].clone().sub(c[0]).normalize()
  const end = new V(x, y, z * side)
  const chord = end.clone().sub(p)
  const dist = chord.length()
  const up = new V(chord.y, -chord.x, 0).normalize()
  const lead = p.clone().addScaledVector(rootDir, Math.min(0.48, Math.max(0.26, 0.38 * dist)))
  const guide = p
    .clone()
    .lerp(end, 0.6)
    .addScaledVector(up, bow * 2.05)
  // Leave room for the dorsal plates at full forward head tilt.
  const scale = 1 + length * (spec.id === 'cascade' && which === 0 && length > 0 ? 0.07 : 0.099)
  const points = [p]
  for (let i = 1; i <= 48; i++) {
    const t = i / 48,
      s = 1 - t
    const q = p
      .clone()
      .multiplyScalar(s * s * s)
      .addScaledVector(lead, 3 * t * s * s)
      .addScaledVector(guide, 3 * t * t * s)
      .addScaledVector(end, t * t * t)
    if (spec.id === 'curl') {
      // Mix a spiral into the initial curve without a direction change at its root.
      const radius = which < 4 ? 0.256 : which < 8 ? 0.214 : 0.18
      const offset = [0.4, 0.09, -0.13, -0.47, 0.15, -0.15, -0.36, -0.75, -0.1, -0.44, -0.82][which]
      const a = 4.35 * t
      const dx = -radius * sin(a),
        dy = radius * (cos(a) - 1)
      const extra = [0.38, 0.39, 0.28, 0.06, 0.35, 0.31, 0.14, 0.02, 0.24, 0.12, 0.025][which]
      const forward = dx - extra * (1 - (1 - t) ** 4)
      const loop = p
        .clone()
        .add(
          new V(
            forward * cos(offset) + dy * sin(offset),
            dy * cos(offset) - forward * sin(offset),
            side * (z - Math.abs(p.z) + 0.06) * t * (2 - t),
          ),
        )
      q.lerp(loop, 1 - (1 - t) ** 7)
    }
    if (spec.id === 'wave') q.addScaledVector(up, 0.095 * dist * sin(t * PI * 2.04) * Math.min(1, t * 3.4))
    if (spec.id === 'flare') q.addScaledVector(up, -0.086 * dist * sin(t * PI * 2.04) * Math.min(1, t * 2.5))
    points.push(q.sub(p).multiplyScalar(scale).add(p))
  }
  // Distribute the existing rings along arc length, with closer spacing near the tip.
  const lengths = [0]
  for (let i = 1; i < points.length; i++) lengths.push(lengths[i - 1] + points[i].distanceTo(points[i - 1]))
  const result = [c[0], c[1]]
  for (const t of [0.135, 0.271, 0.41, 0.555, 0.696, 0.818, 0.921]) {
    const at = lengths.at(-1) * t
    const i = lengths.findIndex((l) => l >= at)
    result.push(points[i - 1].clone().lerp(points[i], (at - lengths[i - 1]) / (lengths[i] - lengths[i - 1])))
  }
  result.push(points.at(-1))
  return result
}
function lockShape(a, lock, spec, length, volume) {
  const { centers: c, points } = read(a, lock)
  const which = lock < 11 ? lock : lock - 7
  const offset = lock * stride
  const side = lock < 4 ? 0 : lock < 11 ? -1 : 1
  if (spec.id === 'classic') {
    if (!length && !volume) return
    for (let r = 2; r <= 9; r++) {
      // The third central lock almost touches the first plate during a bite.
      const q = c[r].clone().lerp(c[1], -(lock === 2 && length > 0 ? 0.004 : 0.09) * length)
      for (let k = 0; k < (r === 9 ? 1 : n); k++) {
        const i = first(r) + k
        points[i]
          .sub(c[r])
          .multiplyScalar(1 + 0.09 * volume)
          .add(q)
          .toArray(a, (offset + i) * 3)
      }
    }
    return
  }
  const path = spine(c, which, side, spec, length)
  const start = points[11].clone().sub(c[1])
  const dirs = path.map((_p, r) =>
    path[Math.min(9, r + 1)]
      .clone()
      .sub(path[Math.max(0, r - 1)])
      .normalize(),
  )
  dirs[1] = c[2].clone().sub(c[0]).normalize()
  const base = start.length()
  let axis = start.normalize()
  for (let r = 2; r <= 8; r++) {
    const dir = dirs[r]
    axis = frame(axis, dir)
    const cross = new V().crossVectors(dir, axis)
    let radius = base * spec.width[r - 2] * (1 + volume * 0.105)
    // Limit the inside of a bend where adjacent rings would cross.
    for (const d of [-1, 1]) {
      const step = path[r + d].clone().sub(path[r]).multiplyScalar(d)
      const normal = dirs[r + d].clone().add(dir).normalize()
      const sine = Math.sqrt(Math.max(0.00001, 1 - dot(normal, dir) ** 2))
      radius = Math.min(radius, (0.36 * dot(step, normal)) / sine)
    }
    // Make space inside the tightest bend of the three lower ice or leaf locks
    // as the mane becomes shorter or fuller. The neutral shape is unchanged.
    if ((spec.id === 'shard' || spec.id === 'leaf') && r === 3 && (which === 3 || which === 7))
      radius *= 1 - 0.14 * Math.min(1, Math.max(0, 1.5 * (volume - length)))
    for (let k = 0; k < n; k++) {
      const theta = (2 * PI * k) / n
      const shape = 1 + (spec.edge ?? 0) * cos(4 * theta)
      const depth = spec.depth + (r === 2 ? 0.36 : 0) * (1 - spec.depth)
      const v = path[r].clone()
      v.addScaledVector(axis, radius * shape * cos(theta))
      v.addScaledVector(cross, radius * depth * shape * sin(theta))
      v.toArray(a, (offset + first(r) + k) * 3)
    }
  }
  path[9].toArray(a, (offset + 91) * 3)
}
function illuminate(a, normals, triangles) {
  const sum = Array.from({ length: locks * stride }, () => new V())
  const A = new V(),
    B = new V(),
    C = new V()
  for (let i = 0; i < triangles.length; i += 3) {
    const l = triangles[i],
      j = triangles[i + 1],
      k = triangles[i + 2]
    A.fromArray(a, l * 3)
    B.fromArray(a, j * 3)
    C.fromArray(a, k * 3)
    const n = B.sub(A).cross(C.sub(A)).normalize()
    sum[l].add(n)
    sum[j].add(n)
    sum[k].add(n)
  }
  for (let i = 0; i < sum.length; i++) if (i % stride >= 11) sum[i].normalize().toArray(normals, i * 3)
}
export function sculpt(source, lighting, triangles, spec, length, volume) {
  if (spec.id === 'classic' && !length && !volume) return { position: source, normal: lighting }
  const position = source.slice(),
    normal = lighting.slice()
  for (let i = 0; i < locks; i++) lockShape(position, i, spec, length, volume)
  illuminate(position, normal, triangles)
  return { position, normal }
}
