// Optional composition with Classic Muscles 3.0. Each controller owns
// its geometry, so let the wing controller work on its own mesh first.
import { bindShape } from '../classic-muscles-v3/index.mjs'
import { wingIds } from '../classic-wings-v2/index.mjs'
import { bindHorns } from './index.mjs'

export function bindClassic(mesh, profile) {
  const body = bindShape(mesh, profile)
  let current
  try {
    current = bindHorns(mesh, profile)
  } catch (error) {
    body.dispose()
    throw error
  }
  return Object.freeze({
    ...body,
    get horns() {
      return current
    },
    selectWing(id) {
      if (!wingIds.includes(id)) throw new RangeError('Unknown wing')
      if (body.snapshot().wing === id) return
      const recipe = current.snapshot()
      current.dispose()
      try {
        body.selectWing(id)
      } finally {
        current = bindHorns(mesh, profile)
        current.load(recipe)
      }
    },
    dispose() {
      current.dispose()
      body.dispose()
    },
  })
}
