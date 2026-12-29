import { anatomy } from './anatomy.mjs'
import { parts } from './parts.mjs'
import { createWings } from './wings.mjs'

export const apiVersion = 1
const core = ['muscle', 'chest', 'wingSpan', 'wingFold']
const extras = ['hornLength', 'hornWidth', 'ridgeHeight', 'barbLength', 'maneLength']
const keys = [...core, ...extras]
const layouts = [
  ['b9ee9d84ef1768ae20e58808b0a968f152ca648c0e1487db64803f06b45d286b', 'baby', 14531, 14600, 42],
  ['3becaf835444a99e484eaca48a2dae999eea964a87616174521a370b7e19041d', 'young', 12793, 13450, 42],
  ['d0807eed550cffe193ff8f6300f6dd91f99b4ba42a6e0de434c359fc00290c26', 'adult', 8050, 12776, 42],
  ['f5fd67eb27a7e27f7aadfd562f8e6681d5a55a66c44f047d972ea47b3d2051dd', 'adult-parts', 14007, 21106, 60],
]
const classicProfiles = Object.freeze(
  layouts.map(([sha256, id]) =>
    Object.freeze({
      id,
      sha256,
      controls: Object.freeze(
        id === 'adult-parts' ? [...keys] : id === 'baby' ? core.slice(0, 3) : [...core],
      ),
    }),
  ),
)
// The standalone Classic editor must keep its original profile contract.
// Only the Studio entry point installs the additional verified readers.
export let profiles = classicProfiles
export const wyvernProfiles = Object.freeze(
  [
    ['wyvern-baby', 'b577ed56ad785b3628f1414693ad375829d083353dc4dfbadfc0eb0d2e448d6a'],
    ['wyvern-young', 'ad003233f1b8de297b193224832e08af4be284251c6fc8be0382865a27997170'],
    ['wyvern-adult', 'a6a7e7b109864f4c1190fc63698b7c8dbafef85bb1f2e5e6699e0ec0773a6ba3'],
  ].map(([id, sha256]) => Object.freeze({ id, sha256, controls: Object.freeze([]) })),
)
export function addProfiles(family) {
  const next = [...profiles, ...family]
  if (
    new Set(next.map((p) => p.id)).size !== next.length ||
    new Set(next.map((p) => p.sha256)).size !== next.length
  )
    throw new Error('Duplicate dragon profile')
  profiles = Object.freeze(next)
  let active = true
  return () => {
    if (!active) return
    active = false
    const keep = profiles.filter((p) => !family.includes(p))
    profiles = keep.length === classicProfiles.length ? classicProfiles : Object.freeze(keep)
  }
}
export function registerWyvernProfiles() {
  return addProfiles(wyvernProfiles)
}

export function defaults(id) {
  const profile = profiles.find((p) => p.id === id)
  if (!profile) throw new RangeError('Unknown model profile')
  return Object.fromEntries(profile.controls.map((k) => [k, 0]))
}
export function validateRecipe(recipe) {
  if (
    !recipe ||
    recipe.version !== apiVersion ||
    !recipe.values ||
    Array.isArray(recipe.values) ||
    typeof recipe.values !== 'object'
  )
    throw new TypeError('Invalid recipe')
  const controls = defaults(recipe.profile)
  if (Object.keys(recipe.values).length !== Object.keys(controls).length)
    throw new TypeError('Expected full controls')
  for (const k of Object.keys(controls)) {
    const v = recipe.values[k]
    if (!Object.hasOwn(recipe.values, k) || !Number.isFinite(v) || Math.abs(v) > 1)
      throw new RangeError(`Invalid value: ${k}`)
    controls[k] = v
  }
  return { version: apiVersion, profile: recipe.profile, values: controls }
}
const bound = new WeakSet()
export function bindClassic(mesh, { sha256 } = {}) {
  const pos = layouts.findIndex((a) => a[0] === sha256)
  if (pos < 0) throw new RangeError('Unrecognized model digest')
  const profile = profiles[pos]
  const [, id, count, faces, bones] = layouts[pos]
  const src = mesh?.geometry
  if (
    !mesh?.isSkinnedMesh ||
    src?.attributes.position?.count !== count ||
    src?.index?.count !== faces * 3 ||
    mesh.skeleton?.bones?.length !== bones ||
    !src.attributes.normal ||
    !src.attributes.skinWeight ||
    !src.attributes.skinIndex
  )
    throw new TypeError('Wrong model layout')
  if (bound.has(mesh)) throw new Error('Already bound')
  const base = src.attributes.position.array
  const body = anatomy(mesh),
    shape = parts(mesh, id === 'adult-parts'),
    wing = createWings(mesh)
  const geo = src.clone(),
    p = geo.attributes.position,
    normal = geo.attributes.normal
  // Use the difference from the generated neutral normal. Replacing the
  // artist's normals outright would pop at the first nonzero slider step.
  geo.computeVertexNormals()
  const smoothBase = normal.array.slice()
  const artist = src.attributes.normal.array
  normal.array.set(artist)
  let state = defaults(id),
    dead = false
  const alive = () => {
    if (dead) throw new Error('Disposed controller')
  }
  const snapshot = () => ({ version: apiVersion, profile: id, values: { ...state } })
  const apply = (patch) => {
    alive()
    if (!patch || typeof patch !== 'object' || Array.isArray(patch))
      throw new TypeError('Expected a controls patch')
    const next = { ...state }
    for (const [k, v] of Object.entries(patch)) {
      if (!Object.hasOwn(next, k) || !Number.isFinite(v) || Math.abs(v) > 1)
        throw new RangeError(`Unsupported control or invalid value: ${k}`)
      next[k] = v
    }
    if (profile.controls.some((k) => k !== 'wingFold' && next[k] !== state[k])) {
      p.array.set(base)
      body.apply(p.array, next)
      shape(p.array, next)
      p.needsUpdate = true
      if (profile.controls.some((k) => k !== 'wingFold' && next[k] !== 0)) {
        geo.computeVertexNormals()
        const n = normal.array
        for (let i = 0; i < n.length; i += 3) {
          const x = n[i] - smoothBase[i],
            y = n[i + 1] - smoothBase[i + 1],
            z = n[i + 2] - smoothBase[i + 2]
          const dx = x + artist[i],
            dy = y + artist[i + 1],
            dz = z + artist[i + 2]
          const mag = x || y || z ? Math.hypot(dx, dy, dz) : 1
          n[i] = mag > 1e-6 ? dx / mag : artist[i]
          n[i + 1] = mag > 1e-6 ? dy / mag : artist[i + 1]
          n[i + 2] = mag > 1e-6 ? dz / mag : artist[i + 2]
        }
      } else normal.array.set(src.attributes.normal.array)
      normal.needsUpdate = true
      geo.computeBoundingBox()
      geo.computeBoundingSphere()
      mesh.boundingSphere = null
      mesh.boundingBox = null
    }
    state = next
    return snapshot()
  }
  const oldCull = mesh.frustumCulled
  mesh.frustumCulled = false
  mesh.geometry = geo
  bound.add(mesh)
  return Object.freeze({
    profile,
    snapshot,
    apply,
    load(recipe) {
      const data = validateRecipe(recipe)
      if (data.profile !== id) throw new RangeError('Recipe profile mismatch')
      return apply(data.values)
    },
    reset() {
      alive()
      wing.reset()
      return apply(defaults(id))
    },
    beforePose() {
      alive()
      wing.reset()
    },
    afterPose() {
      alive()
      wing.apply(state.wingFold ?? 0)
      mesh.boundingBox = null
      mesh.boundingSphere = null
    },
    dispose() {
      if (dead) return
      wing.reset()
      mesh.geometry = src
      mesh.frustumCulled = oldCull
      mesh.boundingSphere = null
      mesh.boundingBox = null
      geo.dispose()
      dead = true
      bound.delete(mesh)
    },
  })
}

// Hit testing uses the original vertex IDs, even after a change in pose.
export function controlAt(mesh, profileId, i) {
  const cfg = layouts.find((row) => row[1] === profileId)
  if (
    !cfg ||
    !Number.isInteger(i) ||
    i < 0 ||
    i >= cfg[2] ||
    mesh?.geometry?.attributes?.position?.count !== cfg[2]
  )
    return null
  if (profileId === 'adult-parts' && i >= 8050) {
    if (i < 8795 || i >= 13995) return 'barbLength'
    if (i < 10547) return 'hornLength'
    if (i < 12203) return 'maneLength'
    return 'ridgeHeight'
  }
  const { skinIndex: j, skinWeight: w } = mesh.geometry.attributes
  let bone = '',
    best = 0
  for (let c = 0; c < 4; c++) {
    const q = w.getComponent(i, c)
    if (q > best) {
      bone = mesh.skeleton.bones[j.getComponent(i, c)].name
      best = q
    }
  }
  if (bone.startsWith('wing')) return 'wingSpan'
  if (/^(upperarm|thigh|shin|forearm)/.test(bone)) return 'muscle'
  if (/^(chest|spine|hips)/.test(bone)) return 'chest'
  return null
}

// Set on a dedicated wrapper containing both mesh and armature, not a joint.
export function uniformScale(n) {
  if (!Number.isFinite(n) || Math.abs(n) > 1) throw new RangeError('Size out of range')
  return 1 + 0.2 * n
}
export async function identify(bytes) {
  const digest = await globalThis.crypto.subtle.digest('SHA-256', bytes)
  const hex = Array.from(new Uint8Array(digest), (n) => n.toString(16).padStart(2, '0')).join('')
  const p = profiles.find((item) => item.sha256 === hex)
  if (!p) throw new RangeError('Unknown model file')
  return p
}
