import { Vector3 } from 'three'

const ring = [
  0, 1, 16, 31, 46, 61, 76, 91, 3, 2, 17, 32, 47, 62, 77, 92, 7, 6, 21, 36, 51, 66, 81, 96, 11, 10, 25, 40,
  55, 70, 85, 100, 14,
]
const xyz = (a, i) => new Vector3().fromArray(a, i * 3)
const count = 128
export function sockets(original, triangles, originalNormals) {
  return Array.from({ length: 14 }, (_, i) => {
    const off = i * count,
      base = ring.map((k) => xyz(original, off + k))
    const center = base
      .slice(0, 8)
      .reduce((a, b) => a.add(b), new Vector3())
      .multiplyScalar(1 / 8)
    const index = Array.from({ length: count }, (_, k) => {
      const pt = xyz(original, off + k)
      return base.findIndex((p) => p.equals(pt))
    })
    if (index.includes(-1) || triangles[i].length !== 186)
      throw new Error('Unexpected Classic ridge topology')
    const faces = triangles[i]
    // Preserve the original highlights when a slider leaves zero.
    const deltas = normals(base, index, faces, 0).map((v, k) => xyz(originalNormals, off + k).sub(v))
    return { off, base, center, index, faces, deltas }
  })
}
function build(socket, i, spec, h, w) {
  const { base, center } = socket
  const side = i >= 6,
    sign = side ? (i >= 10 ? 1 : -1) : 0
  const slot = side ? (i - 6) % 4 : i
  const { id, spine, flanks, sections, chord, depth, sweep, flare } = spec
  if (id === 'classic')
    return base.map((p, k) => {
      if (k < 8) return p
      const scale = 1 + w * (((i === 3 || i === 0) && w > 0) || (i === 1 && w < 0) ? 0.015 : 0.23)
      return new Vector3(
        center.x + (p.x - center.x) * scale,
        p.y + (p.y - center.y) * h * ((i <= 1 || i === 3) && h > 0 ? 0.016 : 0.19),
        center.z + (p.z - center.z) * scale,
      )
    })
  const out = base.slice(0, 8)
  const raw = (side ? flanks : spine)[slot]
  // Restrict positive travel where the lifted tail or the longest locks
  // cross the ends of the strip during a bite. Shortening stays continuous.
  const nearTail = (id === 'sail' && (i === 4 || i === 5)) || (id === 'hook' && i === 4)
  const height =
    raw *
    (1 +
      h *
        ((nearTail || (i < 2 && ['basalt', 'wave', 'plates', 'crown'].includes(id))) && h > 0 ? 0.035 : 0.2))
  const fan = side && (id === 'leaf' || id === 'reef')
  const unit = (0.66 + 0.34 * Math.min(1, height / 0.68)) * (1 + w * 0.23)
  let width = unit * chord * (side && !fan ? 0.68 : 1)
  if (id === 'sail' && !side) width = 0.246 * (1 + w * 0.09)
  if (id === 'plates' && height < 0.7) width *= 0.66
  if (id === 'hook' && height < 0.6) width *= 0.82
  const thick = unit * depth * (side ? 0.64 : 1)
  let reach = sweep * (side && !fan ? 0.62 : 1) * (0.45 + 0.55 * Math.min(1, height / 0.86))
  if (id === 'crown') reach *= side ? 0.7 : [0.45, 0.35, 0.5, 1.15, 0.65, 1.48][i]
  if (id === 'hook' && (side || height < 0.6)) reach *= 0.41
  if (id === 'basalt') reach *= [0.5, 0.3, 0.9, 1.3, 1.9, 2.4][slot]
  if (id === 'plates') reach *= 0.38 + 0.27 * slot + (i === 3 ? 0.44 : 0)
  if (id === 'reef') reach *= side ? 0.38 + 0.32 * slot : 0.48
  if (id === 'stream') reach *= side ? 0.72 : 1
  if (id === 'leaf' && side) reach *= 0.43 + 0.36 * slot
  const lateral = sign * flare * (1 + 0.18 * w)
  for (let l = 0; l < 4; l++) {
    const [t, a, b, s] =
      id === 'hook' && (i === 1 || i === 4)
        ? [
            [0.24, 1, 1, 0.015],
            [0.67, 0.79, 0.75, 0.176],
            [0.928, 0.39, 0.41, 0.587],
            [0.84, 0, 0, 1],
          ][l]
        : sections[l]
    const z = side ? lateral * (id === 'reef' ? t * (1.57 - 0.57 * t) : t) : 0
    let aft = reach * s
    // At full size the front shield needs clearance under the swinging locks.
    if (i === 0 && id === 'shell') aft += 0.06 * t * Math.max(0, h) * Math.max(0, w)
    if (i === 0 && ['basalt', 'wave', 'sail'].includes(id)) aft += 0.16 * t
    if (i === 1 && ['crown', 'hook', 'basalt', 'plates', 'sail', 'wave'].includes(id))
      aft += (id === 'plates' ? 0.315 : 0.2) * t
    for (let k = 0; k < (l === 3 ? 1 : 8); k++) {
      const angle = (k * Math.PI) / 4
      const dx = -Math.cos(angle) * width * a,
        dz = Math.sin(angle) * thick * b
      let rise = dx * 0.38 * (1 - t)
      if (id === 'hook') rise += dx * t * t * (height < 0.6 ? 0.45 : 1.29)
      if (id === 'wave') rise += dx * t * 0.28
      if (id === 'sail' && !side) rise += dx * t * [-0.85, -0.4, -0.06, 0.28, 0.88, 1.29][slot]
      if (id === 'reef') rise -= sign * dz * t * 0.73
      if (id === 'saw' || id === 'stream') rise += dx * t * 0.63
      if (id === 'plates') rise += dx * t * 0.42
      if (id === 'basalt') rise += dx * t * [0.83, -0.8, 0.34, 1.05, -0.65, 0.93][slot] + dz * 0.26 * t
      if (id === 'leaf' && side) rise -= dz * sign * t * 0.49
      out.push(new Vector3(center.x - aft + dx, center.y + t * height + rise, center.z + z + dz))
    }
  }
  return out
}
// Accumulate at shared points as well as split material corners.
// Rounded scales soften the edges. Chiselled plates keep the hard cuts.
function normals(points, index, faces, blend) {
  const flat = index.map(() => new Vector3()),
    smooth = points.map(() => new Vector3())
  const ab = new Vector3(),
    ac = new Vector3()
  for (let j = 0; j < faces.length; j += 3) {
    const a = faces[j],
      b = faces[j + 1],
      c = faces[j + 2],
      p = points[index[a]]
    const n = ab.subVectors(points[index[b]], p).cross(ac.subVectors(points[index[c]], p))
    if (n.lengthSq() < 1e-16) throw new Error('Degenerate Classic plate')
    n.normalize()
    for (const k of [a, b, c]) {
      flat[k].add(n)
      smooth[index[k]].add(n)
    }
  }
  for (const v of smooth) v.normalize()
  return flat.map((v, k) => v.normalize().lerp(smooth[index[k]], blend).normalize())
}
export function sculpt(sockets, spec, h, w) {
  const position = new Float32Array(count * 14 * 3),
    normal = new Float32Array(position.length)
  for (const [i, slot] of sockets.entries()) {
    const points = build(slot, i, spec, h, w)
    const lit = normals(points, slot.index, slot.faces, spec.smooth ?? 0)
    for (let j = 0; j < count; j++) {
      const off = (slot.off + j) * 3
      points[slot.index[j]].toArray(position, off)
      if (spec.id === 'classic') lit[j].add(slot.deltas[j]).normalize()
      lit[j].toArray(normal, off)
    }
  }
  return { position, normal }
}
