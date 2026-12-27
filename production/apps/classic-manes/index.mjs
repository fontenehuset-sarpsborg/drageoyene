import { bindFinishedClassic } from '../classic-horn-finish/index.mjs'
import { design, manes } from './designs.mjs'
import { sculpt } from './sculpt.mjs'

export { manes }

// Verified adult-parts layout. The previous controller already owns a
// geometry clone. The mane uses a disjoint interval of that clone.
const start = 10547,
  end = 12203
const inside = (i) => i >= start && i < end
function validate(recipe) {
  if (recipe?.version !== 1 || !design(recipe.id)) throw new RangeError('Unknown Classic mane')
  for (const v of [recipe.length, recipe.volume])
    if (!Number.isFinite(v) || Math.abs(v) > 1) throw new RangeError('Expected -1 to 1')
  return Object.freeze({ version: 1, id: recipe.id, length: recipe.length, volume: recipe.volume })
}
export function bindManedClassic(mesh, profile) {
  const body = bindFinishedClassic(mesh, profile)
  let state = validate({ version: 1, id: 'classic', length: 0, volume: 0 }),
    dead = false
  let geometry = mesh.geometry
  const { position, normal } = geometry.attributes
  const original = position.array.slice(start * 3, end * 3)
  const light = normal.array.slice(start * 3, end * 3)
  const indices = geometry.index.array
  const triangles = []
  const counts = new Uint16Array(18)
  for (let t = 0; t < indices.length; t += 3) {
    const a = indices[t],
      b = indices[t + 1],
      c = indices[t + 2]
    if (!inside(a) && !inside(b) && !inside(c)) continue
    const lock = Math.floor((a - start) / 92)
    if (!inside(a) || Math.floor((b - start) / 92) !== lock || Math.floor((c - start) / 92) !== lock) {
      body.dispose()
      throw new RangeError('Mane triangle crossed a boundary')
    }
    counts[lock]++
    triangles.push(a - start, b - start, c - start)
  }
  if (counts.some((n) => n !== 180)) {
    body.dispose()
    throw new RangeError('Wrong Classic mane layout')
  }
  function check() {
    if (dead || geometry !== mesh.geometry) throw new Error('Inactive mane binding')
  }
  function write(next) {
    const data = sculpt(original, light, triangles, design(next.id), next.length, next.volume)
    for (const key of ['position', 'normal']) {
      const attr = geometry.attributes[key]
      attr.array.set(data[key], start * 3)
      attr.needsUpdate = true
    }
    geometry.boundingSphere = null
    geometry.boundingBox = null
    mesh.boundingSphere = null
    mesh.boundingBox = null
    state = next
  }
  function load(recipe) {
    check()
    const next = validate(recipe)
    if (next.id !== state.id || next.length !== state.length || next.volume !== state.volume) write(next)
    return state
  }
  const mane = Object.freeze({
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
    resize(length, volume) {
      return load({ ...state, length, volume })
    },
    load,
  })
  return Object.freeze({
    ...body,
    mane,
    selectWing(id) {
      check()
      try {
        body.selectWing(id)
      } finally {
        // A wing change rebuilds the horn controller and its owned clone.
        if (mesh.geometry !== geometry) {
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
