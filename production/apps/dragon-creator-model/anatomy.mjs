// Two independent shape controls for Classic. Build once per geometry before editing.
// The skeleton's inverse bind matrices describe the original body even during playback.
import { Matrix4, Vector3 } from 'three'

const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
const square = (n) => n * n
const clamp = (n) => (Number.isFinite(n) ? Math.min(1, Math.max(-1, n)) : 0)

export function anatomy(mesh) {
  const { position, skinIndex, skinWeight } = mesh.geometry.attributes
  const { bones, boneInverses } = mesh.skeleton
  const names = bones.map((b) => b.name.replaceAll('.', ''))
  function joint(name) {
    const i = names.indexOf(name)
    if (i < 0) throw new Error(`Missing Classic landmark: ${name}`)
    const world = new Matrix4().copy(boneInverses[i]).invert()
    const local = new Matrix4().copy(mesh.bindMatrix).invert().multiply(world)
    return new Vector3().setFromMatrixPosition(local)
  }
  const shoulder = joint('upperarmL')
  const height = shoulder.y
  if (!(height > 0)) throw new Error('Invalid shoulder height')
  shoulder.divideScalar(height)
  const hip = joint('thighL').divideScalar(height)
  const sternum = joint('neck1').divideScalar(height)

  // One field covers both sides, including duplicate positions on texture seams.
  // Keep the membranes, face, feet and tail still. A continuous distance ramp
  // shields their transitions even when weights change sharply across an edge.
  const fixed = new Map()
  const cell = 0.25
  const key = (x, y, z) => (x * 128 + y) * 128 + z
  const locked = names.map((n) => /^(wing|head|jaw|hand|toes|tail|mane)/i.test(n))
  for (let i = 0; i < position.count; i++) {
    let w = 0
    for (let k = 0; k < 4; k++) {
      if (locked[skinIndex.getComponent(i, k)]) w += skinWeight.getComponent(i, k)
    }
    if (w < 0.2) continue
    const x = position.getX(i) / height,
      y = position.getY(i) / height
    const z = Math.abs(position.getZ(i)) / height
    if (y > 1.8) continue
    const h = key(Math.floor(x / cell), Math.floor(y / cell), Math.floor(z / cell))
    if (!fixed.has(h)) fixed.set(h, [])
    fixed.get(h).push(x, y, z)
  }
  function clearance(x, y, z) {
    const a = Math.floor(x / cell),
      b = Math.floor(y / cell),
      c = Math.floor(z / cell)
    let d = cell * cell
    for (let u = a - 1; u <= a + 1; u++) {
      for (let v = b - 1; v <= b + 1; v++) {
        for (let w = c - 1; w <= c + 1; w++) {
          const f = fixed.get(key(u, v, w))
          if (!f) continue
          for (let j = 0; j < f.length; j += 3) {
            d = Math.min(d, square(x - f[j]) + square(y - f[j + 1]) + square(z - f[j + 2]))
          }
        }
      }
    }
    return smooth(0, cell, Math.sqrt(d))
  }

  // Compactly supported fields. The inner legs taper towards the midline,
  // keeping the gap between the paws and the rounded outside of the thigh.
  const rows = []
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i) / height,
      y = position.getY(i) / height
    const z = Math.abs(position.getZ(i)) / height,
      side = Math.sign(position.getZ(i))
    if (y < 0.29 || y > 1.55 || z > 1.16) continue
    const a = x - shoulder.x + 0.05,
      b = x - hip.x + 0.07
    const front = smooth(1, 0, square(a / 0.47) + square((y - 0.84) / 0.58))
    // Keep the outer upper thigh clear of the descending wing.
    const rear =
      smooth(1, 0, square(b / 0.53) + square((y - hip.y + 0.19) / 0.46)) * (1 - smooth(0.55, 0.82, y / hip.y))
    const dx = x - sternum.x
    const chest = smooth(1, 0, square(dx / 0.8) + square((y - 0.92) / 0.62) + square(z / 1.05))
    if (!(front || rear || chest)) continue
    const f =
      height *
      clearance(x, y, z) *
      smooth(0.31, 0.55, y) *
      (1 - smooth(0.44, 0.73, x) * (1 - smooth(0.61, 0.84, y)))
    if (!f) continue
    const limb = 0.76 * f * smooth(0.18, 0.56, z)
    const torso = 0.72 * f * chest * (1 - 0.72 * smooth(0.24, 0.65, z))
    rows.push(
      i * 3,
      limb * (front * a * 0.36 + rear * b * 0.32),
      limb * (front * (y - 0.84) + rear * (y - hip.y + 0.09)) * 0.12,
      limb * (front * 0.112 + rear * 0.114) * side,
      torso * dx * 0.34,
      torso * (y - 1.0) * 0.23,
      torso * z * 0.27 * side,
    )
  }
  const field = new Float32Array(rows)
  return {
    apply(out, settings) {
      const m = clamp(settings.muscle),
        c = clamp(settings.chest)
      if (!m && !c) return
      for (let i = 0; i < field.length; i += 7) {
        const j = field[i]
        out[j] += m * field[i + 1] + c * field[i + 4]
        out[j + 1] += m * field[i + 2] + c * field[i + 5]
        out[j + 2] += m * field[i + 3] + c * field[i + 6]
      }
    },
  }
}
