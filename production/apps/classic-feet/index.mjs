import { BufferAttribute } from 'three'
import { createLighting } from '../classic-muscles/lighting.mjs'
import { bindFinishedWings } from '../classic-wing-finish/material.mjs'
import { basis, feet, form } from './forms.mjs'

export { feet }

function validate(input) {
  if (input?.version !== 1 || !feet.some((x) => x.id === input.id))
    throw new RangeError('Unknown Classic foot')
  const { id, size, claw } = input
  if ([size, claw].some((x) => !Number.isFinite(x) || Math.abs(x) > 1))
    throw new RangeError('Expected size and claw within -1 to 1')
  return Object.freeze({ version: 1, id, size, claw })
}
// Only these vertices are writable. All indices, seam copies, joint
// weights, morph deltas and UVs remain owned by the original controller.
function patches(mesh, g) {
  const { position: p, skinIndex: j, skinWeight: w } = g.attributes
  const hit = mesh.skeleton.bones.map((b) => /^(toes|hand)[LR]$/.test(b.name))
  const ids = [],
    coords = []
  const claw = new BufferAttribute(new Float32Array(p.count), 1)
  for (let i = 0; i < 8050; i++) {
    if (p.getY(i) >= 0.52) continue
    let v = 0
    for (let k = 0; k < 4; k++) if (hit[j.getComponent(i, k)]) v += w.getComponent(i, k)
    if (v <= 0.1) continue
    const a = basis(p.getX(i), p.getY(i), p.getZ(i))
    ids.push(i)
    coords.push(a)
    claw.setX(i, a.mark)
  }
  g.setAttribute('claw', claw)
  return { ids, coords, normals: createLighting(g, ids) }
}
const active = new WeakSet()
export function bindFootedClassic(mesh, profile) {
  if (
    !mesh?.isSkinnedMesh ||
    !mesh.skeleton ||
    mesh.geometry?.attributes.position?.count !== 14007 ||
    !mesh.geometry.index
  )
    throw new RangeError('Expected adult Classic with parts')
  if (active.has(mesh)) throw new Error('Feet already bound')
  // Attach the claw mask to a private copy before binding. The prior
  // controllers can then carry it through wing refinement and horn resets.
  const src = mesh.geometry,
    g = src.clone()
  let body,
    patch,
    dead = false
  try {
    patch = patches(mesh, g)
    mesh.geometry = g
    body = bindFinishedWings(mesh, profile)
  } catch (e) {
    mesh.geometry = src
    g.dispose()
    throw e
  }
  active.add(mesh)
  let state = validate({ version: 1, id: 'classic', size: 0, claw: 0 })
  const { ids, coords, normals } = patch
  // Calculate the paw normals against the resting ankle. Sampling the
  // moving calf here would retain the pose from the last slider edit.
  let local
  function check() {
    if (dead) throw new Error('Inactive foot binding')
  }
  function write(next) {
    const { position, normal } = mesh.geometry.attributes
    // Always rebuild from rest instead of compounding slider edits.
    const neutral = next.id === 'classic' && !next.size && !next.claw
    const point = form(next)
    if (!neutral) local ??= src.attributes.position.array.slice(0, 8050 * 3)
    for (let k = 0; k < ids.length; k++) {
      const i = ids[k]
      if (neutral) {
        position.copyAt(i, src.attributes.position, i)
        normal.copyAt(i, src.attributes.normal, i)
      } else {
        const p = point(coords[k])
        position.setXYZ(i, ...p)
        local.set(p, i * 3)
      }
    }
    if (!neutral) normals(local, normal.array, src.attributes.normal.array)
    position.needsUpdate = normal.needsUpdate = true
    mesh.geometry.boundingBox = mesh.geometry.boundingSphere = null
    mesh.boundingBox = mesh.boundingSphere = null
    state = next
    return state
  }
  function load(recipe) {
    check()
    const next = validate(recipe)
    if (next.id === state.id && next.size === state.size && next.claw === state.claw) return state
    return write(next)
  }
  const controls = Object.freeze({
    get id() {
      return state.id
    },
    snapshot() {
      check()
      return state
    },
    select(id) {
      return load({ ...state, id })
    },
    resize(size, claw) {
      return load({ ...state, size, claw })
    },
    load,
  })
  return Object.freeze({
    ...body,
    feet: controls,
    selectWing(id) {
      check()
      const prev = mesh.geometry
      body.selectWing(id)
      if (mesh.geometry !== prev) write(state)
    },
    dispose() {
      if (dead) return
      body.dispose()
      if (mesh.geometry === g) mesh.geometry = src
      g.dispose()
      active.delete(mesh)
      dead = true
    },
  })
}
