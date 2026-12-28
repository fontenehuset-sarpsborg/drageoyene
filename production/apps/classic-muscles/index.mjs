import { bindWings, wingIds } from '../classic-wings-v2/index.mjs'
import { bindClassic, profiles } from '../dragon-creator-model/index.mjs'
import { muscleField } from './field.mjs'
import { createLighting } from './lighting.mjs'
import { createSignals } from './pose-signals.mjs'
export const presets = Object.freeze({
  agile: Object.freeze({ chest: -0.68, shoulders: -0.9, forearms: -0.82, thighs: -0.75, flex: 1 }),
  balanced: Object.freeze({ chest: 0, shoulders: 0, forearms: 0, thighs: 0, flex: 1 }),
  heavy: Object.freeze({ chest: 0.7, shoulders: 0.88, forearms: 0.92, thighs: 0.94, flex: 1 }),
})
const cache = new WeakMap()
export function bindMuscles(mesh, profile) {
  if (profile?.sha256 !== profiles.find((p) => p.id === 'adult-parts').sha256)
    throw new RangeError('Expected verified Classic with parts')
  if (
    !mesh?.isSkinnedMesh ||
    mesh.geometry.attributes.position.count !== 14007 ||
    mesh.geometry.index?.count !== 63318 ||
    mesh.skeleton.bones.length !== 60
  )
    throw new RangeError('Wrong Classic layout')
  const rest = mesh.geometry
  const field = cache.get(rest) ?? muscleField(mesh),
    sample = createSignals(mesh)
  cache.set(rest, field)
  const light = createLighting(rest, field.indices)
  const body = bindClassic(mesh, profile)
  let wings
  try {
    wings = bindWings(mesh, profile)
  } catch (error) {
    body.dispose()
    throw error
  }
  let values = { ...presets.balanced },
    dead = false
  const src = rest.attributes.position.array
  const normals = rest.attributes.normal.array
  const pose = new Float32Array(7)
  function alive() {
    if (dead) throw new Error('Disposed controller')
  }
  function update() {
    const pos = mesh.geometry.attributes.position,
      p = pos.array
    const d = field.data
    // Avoid collapsing the armpit when chest and upper arm are pulled
    // in opposite directions. Leave single controls and all presets intact.
    const gap = values.chest - values.shoulders
    const ease = 0.35 * Math.sign(gap) * Math.max(0, Math.abs(gap) - 1)
    const groove = 1 - Math.max(0, -gap - 1)
    const a = values.chest - ease + 0.13 * pose[0] * values.flex
    for (let k = 0; k < field.indices.length; k++) {
      const i = field.indices[k] * 3,
        b = k * 16,
        s = d[b]
      const l = values.shoulders + ease + 0.21 * pose[1 + s] * values.flex
      const f = values.forearms + 0.23 * pose[3 + s] * values.flex
      const t = values.thighs + 0.19 * pose[5 + s] * values.flex
      for (let c = 0; c < 3; c++) {
        const j = b + 1 + c
        p[i + c] =
          src[i + c] +
          d[j] * a +
          d[j + 3] * l +
          d[j + 6] * f +
          d[j + 9] * t +
          d[j + 12] * Math.max(0, l) * groove
      }
    }
    const n = mesh.geometry.attributes.normal
    light(p, n.array, normals)
    n.needsUpdate = true
    pos.needsUpdate = true
    mesh.boundingBox = null
    mesh.boundingSphere = null
  }
  function resetMesh() {
    const a = mesh.geometry.attributes.position,
      n = mesh.geometry.attributes.normal
    for (const k of field.indices) {
      const i = 3 * k
      n.array[i] = normals[i]
      n.array[i + 1] = normals[i + 1]
      n.array[i + 2] = normals[i + 2]
      a.array[i] = src[i]
      a.array[i + 1] = src[i + 1]
      a.array[i + 2] = src[i + 2]
    }
    a.needsUpdate = true
    n.needsUpdate = true
  }
  return {
    apply(patch) {
      alive()
      if (!patch || typeof patch !== 'object' || Array.isArray(patch))
        throw new TypeError('Expected muscle settings')
      const next = { ...values }
      for (const [k, v] of Object.entries(patch)) {
        if (!Object.hasOwn(next, k) || !Number.isFinite(v) || v > 1 || v < (k === 'flex' ? 0 : -1))
          throw new RangeError('Bad muscle setting')
        next[k] = v
      }
      values = next
      update()
    },
    selectWing(id) {
      alive()
      if (!wingIds.includes(id)) throw new RangeError('Unknown wing')
      if (wings.id === id) return
      resetMesh()
      wings.select(id)
      update()
    },
    beforePose() {
      alive()
      body.beforePose()
    },
    afterPose() {
      alive()
      const next = sample()
      let changed = false
      for (let i = 0; i < pose.length; i++) if (pose[i] !== next[i]) changed = true
      pose.set(next)
      body.afterPose()
      if (changed && values.flex) update()
    },
    snapshot() {
      return { version: 2, wing: wings.id, values: { ...values } }
    },
    levels() {
      return Array.from(pose)
    },
    dispose() {
      if (!dead) {
        resetMesh()
        wings.dispose()
        body.dispose()
        dead = true
      }
    },
  }
}
