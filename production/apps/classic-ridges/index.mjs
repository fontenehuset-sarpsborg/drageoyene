import { bindColouredClassic } from '../classic-mane-finish/material.mjs'
import { design, ridges } from './designs.mjs'
import { sculpt, sockets } from './sculpt.mjs'

export { ridges }

const first = 12203,
  end = 13995
const inside = (v) => v >= first && v < end
function validate(recipe) {
  if (recipe?.version !== 1 || !design(recipe.id)) throw new RangeError('Unknown Classic ridge')
  const { id, height, width } = recipe
  for (const v of [height, width])
    if (!Number.isFinite(v) || Math.abs(v) > 1) throw new RangeError('Expected -1 to 1')
  return Object.freeze({ version: 1, id, height, width })
}
export function bindRidgedClassic(mesh, profile) {
  const body = bindColouredClassic(mesh, profile)
  let geometry = mesh.geometry,
    dead = false
  let state = validate({ version: 1, id: 'classic', height: 0, width: 0 })
  const original = {
    position: geometry.attributes.position.array.slice(first * 3, end * 3),
    normal: geometry.attributes.normal.array.slice(first * 3, end * 3),
  }
  let slots
  try {
    const t = geometry.index.array,
      faces = Array.from({ length: 14 }, () => [])
    for (let i = 0; i < t.length; i += 3) {
      const a = t[i],
        b = t[i + 1],
        c = t[i + 2]
      if (!inside(a) && !inside(b) && !inside(c)) continue
      const part = Math.floor((a - first) / 128),
        start = first + 128 * part
      if (!inside(a) || b < start || b >= start + 128 || c < start || c >= start + 128)
        throw new Error('Broken Classic ridge socket')
      faces[part].push(a - start, b - start, c - start)
    }
    slots = sockets(original.position, faces, original.normal)
  } catch (e) {
    body.dispose()
    throw e
  }
  function check() {
    if (dead || mesh.geometry !== geometry) throw new Error('Inactive Classic ridge')
  }
  function write(next) {
    const { id, height, width } = next
    const out = id === 'classic' && !height && !width ? original : sculpt(slots, design(id), height, width)
    for (const key of ['position', 'normal']) {
      const a = geometry.attributes[key]
      a.array.set(out[key], first * 3)
      a.needsUpdate = true
    }
    geometry.boundingBox = null
    geometry.boundingSphere = null
    mesh.boundingBox = null
    mesh.boundingSphere = null
    state = next
  }
  function load(recipe) {
    check()
    const next = validate(recipe)
    if (state.id !== next.id || state.height !== next.height || state.width !== next.width) write(next)
    return state
  }
  const ridge = Object.freeze({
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
    resize(height, width) {
      return load({ ...state, height, width })
    },
    load,
  })
  return Object.freeze({
    ...body,
    ridge,
    selectWing(id) {
      check()
      try {
        body.selectWing(id)
      } finally {
        if (geometry !== mesh.geometry) {
          geometry = mesh.geometry
          write(state)
        }
      }
    },
    dispose() {
      if (!dead) {
        dead = true
        body.dispose()
      }
    },
  })
}
