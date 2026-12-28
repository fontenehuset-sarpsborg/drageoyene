import { bindClassic } from '../classic-horns/classic.mjs'
import { trace } from './trace.mjs'

export { finishes } from './catalogue.mjs'
export { hornSkin, textures, updateFinish } from './material.mjs'
export { paint, size } from './paint.mjs'

// Operate on the owned geometry only. Swapping to the reference antler
// copies all source attributes. Keep the extension out of that copy.
export function bindFinishedClassic(mesh, profile) {
  const body = bindClassic(mesh, profile)
  const neutral = mesh.geometry.attributes.position.clone()
  let dead = false
  const alive = () => {
    if (dead) throw new Error('Disposed Classic')
  }
  function attach() {
    const g = mesh.geometry
    const next = trace(body.horns.id, g, neutral)
    const current = g.attributes.hornPath
    if (!current) g.setAttribute('hornPath', next)
    else {
      current.copyArray(next.array)
      current.needsUpdate = true
    }
  }
  function load(recipe) {
    alive()
    const g = mesh.geometry
    const prev = g.attributes.hornPath
    const last = body.horns.id
    g.deleteAttribute('hornPath')
    try {
      return body.horns.load(recipe)
    } finally {
      g.setAttribute('hornPath', prev)
      if (last !== body.horns.id) attach()
    }
  }
  try {
    attach()
  } catch (error) {
    body.dispose()
    throw error
  }
  const horns = Object.freeze({
    get id() {
      return body.horns.id
    },
    snapshot() {
      return body.horns.snapshot()
    },
    load,
    select(id) {
      return load({ ...body.horns.snapshot(), id })
    },
    resize(length, spread) {
      return load({ ...body.horns.snapshot(), length, spread })
    },
  })
  return Object.freeze({
    ...body,
    horns,
    selectWing(id) {
      alive()
      const g = mesh.geometry
      try {
        body.selectWing(id)
      } finally {
        if (g !== mesh.geometry) attach()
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
