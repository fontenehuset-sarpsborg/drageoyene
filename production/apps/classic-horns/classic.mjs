// Optional composition with Classic Muscles 3.0. Each controller owns
// its geometry, so let the wing controller work on its own mesh first.
import { bindShape } from '../classic-muscles-v3/index.mjs'
import { wingIds } from '../classic-wings-v2/index.mjs'
import { bindHorns } from './index.mjs'

export function bindClassic(mesh, profile) {
  const rest = mesh.geometry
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
      // The restored mesh predates edits made on the horn clone. Rebuild
      // its body from rest before muscles reapply the current pose. Copying
      // the live clone would also bake any temporary wing or paw sizing.
      for (const key of ['position', 'normal']) {
        const a = mesh.geometry.attributes[key]
        a.array.set(rest.attributes[key].array.subarray(0, 8050 * 3))
        a.needsUpdate = true
      }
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
