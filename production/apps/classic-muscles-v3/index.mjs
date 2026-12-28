import { bindMuscles } from '../classic-muscles/index.mjs'
import { createLighting } from '../classic-muscles/lighting.mjs'
import { attachFit } from './fit.mjs'

import { resolve } from './settings.mjs'

export { presets, regions, shapeAt } from './settings.mjs'

// Preserve the calibrated Classic B deformation field and smoothing.

const cache = new WeakMap()
const sq = (x) => x * x
function ramp(a, b, x) {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
function field(mesh) {
  const { position: p, skinWeight: w, skinIndex: j } = mesh.geometry.attributes
  const locked = mesh.skeleton.bones.map((b) => /^(wing|jaw|hand|toes|tail|mane)/.test(b.name))
  const wing = mesh.skeleton.bones.map((b) => b.name.startsWith('wing'))
  const head = mesh.skeleton.bones.findIndex((b) => b.name === 'head')
  const fixed = [],
    weights = new Float32Array(8050)
  for (let i = 0; i < 8050; i++) {
    const y = p.getY(i)
    if (y < 0.7 || y > 3.22) continue
    let pin = 0
    for (let k = 0; k < 4; k++) {
      const b = j.getComponent(i, k),
        v = w.getComponent(i, k)
      if (locked[b]) pin += wing[b] && v > 0 && p.getX(i) < 1.39 ? 1 : v
      if (b === head) weights[i] += v
    }
    if (pin >= 0.14 || weights[i] >= 0.65) fixed.push(p.getX(i), y, Math.abs(p.getZ(i)))
  }
  const ids = [],
    rows = []
  for (let i = 0; i < 8050; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i),
      r = Math.abs(z)
    if (x <= -0.73 || x >= 2.8 || y <= 1.1 || y >= 2.81) continue
    let dist = 0.54 ** 2
    for (let k = 0; k < fixed.length; k += 3)
      dist = Math.min(dist, sq(x - fixed[k]) + sq(y - fixed[k + 1]) + sq(r - fixed[k + 2]))
    const front = ramp(1.48, 1.84, x)
    const free =
      ramp(0.16 - 0.155 * front, 0.54 - 0.19 * front, Math.sqrt(dist)) * ramp(0.65, 0.2, weights[i])
    if (free === 0) continue
    // The neck tapers into the jaw and the front of the breast.
    const collar = free * ramp(1.55, 2.16, y) * ramp(2.81, 2.34, y) * ramp(0.8, 1.56, x)
    const cap =
      free *
      ramp(1.21, 1.79, y) *
      ramp(2.48, 1.96, y) *
      ramp(0.69, 1.46, x) *
      ramp(2.36, 1.91, x) *
      ramp(0.22, 0.9, r)
    // Leave the centre strip below the dorsal plates and the hip seam fixed.
    const back =
      free *
      ramp(-0.73, -0.08, x) *
      ramp(1.61, 0.75, x) *
      ramp(1.35, 1.75, y) *
      ramp(2.61, 2.12, y) *
      ramp(0.3, 0.6, r) *
      ramp(1.03, 0.77, r)
    if (!(collar || cap || back)) continue
    const side = Math.sign(z)
    ids.push(i)
    rows.push(
      0.24 * (x - 1.79) * collar,
      0.046 * collar,
      0.247 * z * collar,
      0.115 * (x - 1.57) * cap,
      0.077 * cap,
      0.122 * side * cap,
      -0.04 * back,
      0.108 * back,
      0.172 * side * back,
      side,
    )
  }
  relax(mesh.geometry, ids, rows)
  return { ids: Uint16Array.from(ids), rows: Float32Array.from(rows) }
}

// Relax displacement, never positions. Coincident UV copies share the
// same neighbours. Exterior vertices contribute zero and stay fixed.
function relax(geometry, ids, rows) {
  const p = geometry.attributes.position,
    tri = geometry.index.array
  const key = (i) => [p.getX(i), p.getY(i), p.getZ(i)].join('/')
  const map = new Map()
  for (const [k, i] of ids.entries()) map.set(key(i), k * 10)
  const at = Int32Array.from({ length: 8050 }, (_, i) => map.get(key(i)) ?? -1)
  const links = Array.from(ids, () => new Set())
  for (let k = 0; k < tri.length; k += 3)
    for (let j = 0; j < 3; j++) {
      const a = tri[k + j],
        b = tri[k + ((j + 1) % 3)]
      if (at[a] >= 0) links[at[a] / 10].add(b)
      if (at[b] >= 0) links[at[b] / 10].add(a)
    }
  const next = rows.slice()
  for (let t = 0; t < 5; t++) {
    for (const a of map.values()) {
      const list = links[a / 10]
      if (!list.size) continue
      for (let j = 0; j < 9; j++) {
        let sum = 0
        for (const n of list) if (at[n] >= 0) sum += rows[at[n] + j]
        next[a + j] = 0.48 * rows[a + j] + (0.52 * sum) / list.size
      }
    }
    for (const [k, i] of ids.entries()) for (let j = 0; j < 9; j++) rows[k * 10 + j] = next[at[i] + j]
  }
}
export function bindShape(mesh, profile) {
  const source = mesh.geometry
  const base = bindMuscles(mesh, profile)
  let ids, rows, light
  try {
    const data = cache.get(source) ?? field(mesh)
    cache.set(source, data)
    ids = data.ids
    rows = data.rows
    light = createLighting(source, ids)
    attachFit(mesh.geometry, source)
  } catch (err) {
    base.dispose()
    throw err
  }
  const saved = new Float32Array(ids.length * 6)
  let state = resolve({}),
    dead = false,
    baked = false,
    values = state.values
  function alive() {
    if (dead) throw new Error('Disposed controller')
  }
  function dirty() {
    const { position, normal } = mesh.geometry.attributes
    position.needsUpdate = true
    normal.needsUpdate = true
    mesh.boundingBox = null
    mesh.boundingSphere = null
  }
  function restore() {
    if (!baked) return
    const { position, normal } = mesh.geometry.attributes
    for (let k = 0; k < ids.length; k++) {
      const i = 3 * ids[k],
        j = 6 * k
      for (let a = 0; a < 3; a++) {
        position.array[i + a] = saved[j + a]
        normal.array[i + a] = saved[j + 3 + a]
      }
    }
    baked = false
    dirty()
  }
  function follow() {
    const { position, normal } = mesh.geometry.attributes
    const l = base.levels()
    const { chest, shoulders, flex } = values
    const neck = values.neck + 0.19 * flex * (0.6 * l[0] + 0.2 * (l[1] + l[2]))
    const size = 0.77 * shoulders + 0.23 * chest
    const cap = size * (size < 0 ? 0.62 : 0.92)
    const dorsal = values.back
    const back = dorsal < 0 ? 0.76 * dorsal : 0.78 * dorsal
    if (!neck && !cap && !back && (!flex || (!l[1] && !l[2] && !l[5] && !l[6]))) return
    for (let k = 0; k < ids.length; k++) {
      const i = 3 * ids[k],
        j = 6 * k,
        h = 10 * k
      const s = rows[h + 9] < 0 ? 0 : 1
      const arm = cap + 0.23 * flex * l[1 + s]
      const lat = back + 0.19 * flex * (0.65 * l[1 + s] + 0.35 * l[5 + s])
      for (let a = 0; a < 3; a++) {
        saved[j + a] = position.array[i + a]
        saved[j + 3 + a] = normal.array[i + a]
        position.array[i + a] += rows[h + a] * neck + rows[h + 3 + a] * arm + rows[h + 6 + a] * lat
      }
    }
    light(position.array, normal.array, source.attributes.normal.array)
    baked = true
    dirty()
  }
  return Object.freeze({
    ...base,
    snapshot() {
      alive()
      return Object.freeze({ version: 3, wing: base.snapshot().wing, ...state })
    },
    apply(patch) {
      alive()
      const next = resolve(patch, state.requested)
      const { chest, shoulders, forearms, thighs, flex } = next.values
      restore()
      try {
        base.apply({ chest, shoulders, forearms, thighs, flex })
        state = next
        values = state.values
      } finally {
        follow()
      }
    },
    selectWing(id) {
      alive()
      restore()
      try {
        base.selectWing(id)
        attachFit(mesh.geometry, source)
      } finally {
        follow()
      }
    },
    afterPose() {
      alive()
      if (!values.flex) {
        base.afterPose()
        return
      }
      restore()
      base.afterPose()
      follow()
    },
    dispose() {
      if (dead) return
      restore()
      base.dispose()
      dead = true
    },
  })
}
