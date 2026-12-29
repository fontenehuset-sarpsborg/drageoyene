// Havbris / Wyvern C, C, D. Five anatomical fields in local, unposed space.
// Bind once after attaching the head, wrist and tail details. Install bite last.
// Mixer -> set -> bite.set -> updateMatrixWorld. Remove in reverse order.
import { DynamicDrawUsage } from 'three'

const records = {
  // [chest centre, half-length, half-height],
  // scapula, dorsal arch, neck centreline (low to high), thigh.
  Baby: {
    H: 3.03347468376,
    N: 14769,
    feet: 0.122,
    stop: 0.492,
    chest: [0.168, 0.287, 0.299, 0.202],
    shoulder: [0.022, 0.362, 0.18, 0.218, 0.134, 0.172],
    back: [0.038, 0.397, 0.222, 0.121],
    neck: [0.242, 0.219, 0.315, 0.43, 0.492, 0.17],
    thigh: [0.012, 0.214, 0.157, 0.155, 0.117, 0.124],
    gain: 0.84,
  },
  Young: {
    H: 4.249136925,
    N: 15508,
    feet: 0.125,
    stop: 0.642,
    chest: [0.255, 0.408, 0.263, 0.22],
    shoulder: [0.174, 0.498, 0.148, 0.194, 0.155, 0.151],
    back: [0.137, 0.487, 0.24, 0.126],
    neck: [0.337, 0.309, 0.413, 0.554, 0.672, 0.14],
    thigh: [0.124, 0.284, 0.118, 0.141, 0.176, 0.11],
    gain: 0.99,
  },
  Adult: {
    H: 5.6806640625,
    N: 11475,
    feet: 0.126,
    stop: 0.582,
    chest: [0.29, 0.371, 0.272, 0.203],
    shoulder: [0.205, 0.458, 0.168, 0.226, 0.169, 0.166],
    back: [0.139, 0.463, 0.261, 0.152],
    neck: [0.347, 0.317, 0.416, 0.544, 0.656, 0.175],
    thigh: [0.204, 0.268, 0.134, 0.138, 0.155, 0.118],
    gain: 1.05,
  },
}
export const groups = Object.freeze(['chest', 'shoulders', 'back', 'neck', 'thighs'])
const bound = (v, lo, hi) => Math.max(lo, Math.min(hi, v))
const ease = (a, b, x) => {
  const s = bound((x - a) / (b - a), 0, 1)
  return s * s * (3 - 2 * s)
}
const bell = (d, r, inner = 0.23) => ease(r, r * inner, Math.abs(d))
// Identical offsets at UV seams and across the separate adult wing mesh.
// No modification of the toes, wrist, tail fan, face or pivots.
function field(spec, x, y, z, out) {
  const side = Math.abs(z),
    lock = ease(spec.feet, spec.feet + 0.085, y) * ease(spec.stop, spec.stop - 0.115, y) * spec.gain
  if (!lock || side > 0.36 || x < -0.19 || x > 0.59) return out.fill(0)
  const [cx, cy, cw, ch] = spec.chest
  // Keep the folded web away from the body. The adult shoulder has
  // a sewn-in seam and the juveniles have continuous membranes.
  const baby = spec === records.Baby,
    adult = spec === records.Adult
  const armpit =
    spec === records.Young ? 1 - ease(0.415, 0.555, y) * ease(0.271, 0.165, x) * ease(0.068, 0.144, side) : 1
  const guard =
    lock *
    armpit *
    ease(baby ? -0.13 : 0.021, baby ? 0.04 : 0.145, x) *
    ease(baby ? 0.304 : 0.282, baby ? 0.134 : 0.121, side)
  const p =
    guard *
    ease(cx - 0.19, cx + 0.08, x) *
    bell(x - cx, cw + 0.09, 0.62) *
    bell(y - cy - 0.03, ch + 0.02, 0.06)
  // Push the breastbone forward, make a pair of rounded pectorals.
  out[0] = p * (0.032 + 0.003 * bell(side - 0.082, 0.092))
  out[1] = p * (0.069 * (y - cy) + 0.002)
  out[2] = p * z * 0.207
  const [sx, sy, sz, sw, sh, sd] = spec.shoulder
  const s =
    guard * bell(x - sx, sw + 0.016, 0.15) * bell(y - sy, sh + 0.02, 0.15) * bell(side - sz, sd + 0.012, 0.29)
  out[3] = s * (0.074 * (x - sx) + 0.003)
  out[4] = s * (0.014 + 0.061 * (y - sy))
  out[5] = s * z * 0.109
  const [bx, by, bw, bh] = spec.back
  const b = guard * bell(x - bx, bw, 0.22) * bell(y - by, bh + 0.015, 0.36) * bell(side, 0.185, 0.36)
  out[6] = b * -0.007
  out[7] = b * 0.013
  out[8] = b * z * 0.083
  const [nx1, nx2, low, peak, high, r] = spec.neck
  const dx = x - (nx1 + (nx2 - nx1) * ease(low, high, y))
  const n =
    guard * ease(low - 0.024, peak - 0.044, y) * bell(dx, r * 1.32, 0.43) * bell(side, r + 0.025, 0.47)
  out[9] = n * (dx * 0.262 - 0.004)
  out[10] = n * 0.003
  out[11] = n * z * 0.261
  const [tx, ty, tz, tw, th, td] = spec.thigh
  const t =
    lock *
    (adult ? 0.5 : 1) *
    ease(0.054, 0.128, side) *
    bell(x - tx, tw, 0.41) *
    bell(y - ty, th, 0.29) *
    bell(side - tz, td, 0.41)
  out[12] = t * (0.201 * (x - tx) + 0.002)
  out[13] = t * (0.074 * (y - ty) + 0.005)
  out[14] = t * (0.146 * (side - tz) + 0.008) * Math.sign(z)
  if (spec === records.Young) {
    const safe = ease(0.07, 0.147, x)
    for (let i = 0; i < 15; i++) out[i] *= safe
  }
  if (adult) {
    // Thin dorsal crest and the layered wing roots need a wider protection zone.
    const front = ease(0.263, 0.424, x)
    const guardWing = 1 - ease(0.268, 0.387, y) * (1 - front)
    const gate = guardWing * (1 - 0.14 * ease(0.317, 0.415, y))
    for (let i = 0; i < 12; i++) out[i] *= gate
    // Let the top of the shoulders lift around the fixed root.
    const rise = ease(0.416, 0.533, y) * ease(0.041, 0.156, side) * ease(0.281, 0.185, side)
    out[4] += s * 0.011 * rise
    out[5] += s * 0.046 * z * rise
    out[7] += b * 0.009 * rise
  }
  return out
}
function prepare(mesh, spec) {
  const base = mesh.geometry
  const a = base.attributes.position,
    b = base.attributes.normal,
    H = spec.H
  if (!base.morphTargetsRelative && base.morphAttributes.position?.length)
    throw Error('Relative targets expected')
  const offsets = [],
    index = [],
    d = new Float64Array(15),
    l = new Float64Array(15),
    r = new Float64Array(15)
  const grad = new Float64Array(15),
    eps = 0.00025
  for (let i = 0; i < a.count; i++) {
    const x = a.getX(i) / H,
      y = a.getY(i) / H,
      z = a.getZ(i) / H
    field(spec, x, y, z, d)
    // Young C has a folded lip at the sternum. Its lower edge is only
    // 0.00049 H below the upper edge. Ease the lower side by 0.5% so
    // the two layers keep their order in hover and landing.
    if (spec === records.Young && i === 1382) {
      if (
        Math.abs(x - 0.41891) > 0.00002 ||
        Math.abs(y - 0.46312) > 0.00002 ||
        Math.abs(z - 0.05691) > 0.00002
      )
        throw Error('Unknown Young sternum layout')
      for (let k = 0; k < 15; k++) d[k] *= 0.995
    }
    if (!d.some(Boolean)) continue
    index.push(i)
    // First order inverse-transpose normal correction. Preserve the authored
    // normal (including sharp edges); the regular morph and skin stages follow.
    for (let axis = 0; axis < 3; axis++) {
      const dx = axis === 0 ? eps : 0,
        dy = axis === 1 ? eps : 0,
        dz = axis === 2 ? eps : 0
      field(spec, x + dx, y + dy, z + dz, r)
      field(spec, x - dx, y - dy, z - dz, l)
      for (let k = 0; k < 15; k += 3)
        grad[k + axis] =
          -(
            (r[k] - l[k]) * b.getX(i) +
            (r[k + 1] - l[k + 1]) * b.getY(i) +
            (r[k + 2] - l[k + 2]) * b.getZ(i)
          ) /
          (2 * eps)
    }
    for (let k = 0; k < 15; k += 3)
      offsets.push(d[k] * H, d[k + 1] * H, d[k + 2] * H, grad[k], grad[k + 1], grad[k + 2])
  }
  const values = new Float32Array(offsets),
    ids = new Uint32Array(index)
  const geo = base.clone()
  for (const attr of [geo.attributes.position, geo.attributes.normal]) attr.setUsage(DynamicDrawUsage)
  const cull = mesh.frustumCulled
  mesh.geometry = geo
  mesh.frustumCulled = false
  function apply(w, zero) {
    const { position: p, normal: q } = mesh.geometry.attributes
    for (let j = 0, k = 0; j < ids.length; j++) {
      const i = ids[j]
      let x = a.getX(i),
        y = a.getY(i),
        z = a.getZ(i),
        nx = b.getX(i),
        ny = b.getY(i),
        nz = b.getZ(i)
      if (!zero) {
        for (let h = 0; h < 5; h++, k += 6) {
          const m = w[h]
          x += values[k] * m
          y += values[k + 1] * m
          z += values[k + 2] * m
          nx += values[k + 3] * m
          ny += values[k + 4] * m
          nz += values[k + 5] * m
        }
        const inv = 1 / (Math.sqrt(nx * nx + ny * ny + nz * nz) || 1)
        nx *= inv
        ny *= inv
        nz *= inv
      }
      p.setXYZ(i, x, y, z)
      q.setXYZ(i, nx, ny, nz)
    }
    p.needsUpdate = true
    q.needsUpdate = true
  }
  return {
    apply,
    points: ids.length,
    dispose() {
      mesh.frustumCulled = cull
      mesh.geometry = base
      geo.dispose()
    },
  }
}
const installed = new WeakSet()
const flex = [0.099, 0.127, 0.065, 0.069, 0.092],
  lag = [-0.15, 0, -0.54, -0.9, 2.28]
export function attachMuscle(scene, age) {
  const spec = records[age],
    body = scene.getObjectByName('Wyvern'),
    wing = scene.getObjectByName('Fitted')
  if (
    !spec ||
    !body?.isSkinnedMesh ||
    body.geometry.attributes.position.count !== spec.N ||
    (age === 'Adult' && wing?.geometry?.attributes?.position.count !== 3690)
  )
    throw Error('Unknown Havbris body or installation order')
  if (installed.has(body)) throw Error('Already attached')
  const active = [body, ...(age === 'Adult' ? [wing] : [])].map((m) => prepare(m, spec))
  installed.add(body)
  const previous = new Float64Array(5),
    weights = previous.slice()
  let disposed = false
  return {
    points: active.reduce((s, v) => s + v.points, 0),
    set(value = 0, phase = 0, effort = 0) {
      if (disposed) throw Error('Detached')
      if (!Number.isFinite(phase) || !Number.isFinite(effort)) throw Error('Invalid motion')
      effort = bound(effort, 0, 1)
      let changed = false,
        zero = true
      for (let k = 0; k < 5; k++) {
        const raw = typeof value === 'number' ? value : (value[groups[k]] ?? 0)
        if (!Number.isFinite(raw)) throw Error('Invalid build')
        const v = bound(raw, -1, 1)
        const pulse = effort * flex[k] * Math.sin(2 * Math.PI * (phase % 1) + lag[k])
        weights[k] = v * (v < 0 ? 0.77 : 1) + pulse * (1 - 0.35 * Math.abs(v))
        if (weights[k] !== previous[k]) changed = true
        if (weights[k] !== 0) zero = false
      }
      if (!changed) return
      for (const m of active) m.apply(weights, zero)
      previous.set(weights)
    },
    dispose() {
      if (disposed) return
      for (const m of active) m.dispose()
      installed.delete(body)
      disposed = true
    },
  }
}
