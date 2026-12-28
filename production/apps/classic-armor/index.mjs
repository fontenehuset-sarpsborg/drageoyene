import { BufferGeometry, Mesh } from 'three'
import { assemble, forge } from './forge.mjs'
import { alloy, dye } from './metal.mjs'
import { pieces } from './pieces.mjs'

export { pieces }

const active = new WeakSet()
function item(id) {
  const p = pieces.find((p) => p.id === id)
  if (!p) throw new RangeError('Unknown Classic armor piece')
  return p
}

export function bindArmor(mesh, controller, { detail = 'studio' } = {}) {
  if (detail !== 'studio' && detail !== 'game') throw new RangeError('Unknown armor detail')
  if (
    !mesh?.isSkinnedMesh ||
    !mesh.skeleton ||
    !mesh.geometry?.attributes.footPath ||
    !controller?.feet ||
    !controller?.horns ||
    !controller.mane ||
    typeof controller.snapshot !== 'function'
  )
    throw new TypeError('Expected bound adult Classic')
  if (active.has(mesh)) throw new Error('Armor already attached')
  const pattern = forge(mesh)
  const object = new Mesh(new BufferGeometry(), alloy())
  object.name = 'Classic armor'
  object.frustumCulled = false
  object.visible = false
  mesh.add(object)
  active.add(mesh)
  let batch,
    selection = {},
    colors = {},
    dead = false,
    seconds = 0
  const alive = () => {
    if (dead) throw new Error('Disposed armor')
  }
  function paint(slot, values) {
    alive()
    if (!Object.hasOwn(selection, slot)) throw new RangeError('Empty armor slot')
    dye(object.material, slot, values)
    colors[slot] = Array.from(values)
  }
  function update(time = 0) {
    alive()
    if (!Number.isFinite(time)) throw new RangeError('Expected finite animation time')
    seconds = time
    if (object.visible && batch) {
      const { shoulders } = controller.snapshot().values
      batch.fit(shoulders, controller.mane.id)
    }
  }
  function equip(next) {
    alive()
    if (!next || typeof next !== 'object' || Array.isArray(next)) throw new TypeError('Expected armor slots')
    const items = Object.entries(next).map(([slot, id]) => {
      const p = item(id)
      if (p.slot !== slot) throw new RangeError('Wrong armor slot')
      return [slot, p]
    })
    const result = assemble(mesh, pattern, items, detail === 'game')
    object.geometry.dispose()
    batch = result
    object.geometry = result.g
    object.visible = items.length > 0
    selection = Object.fromEntries(items.map(([slot, p]) => [slot, p.id]))
    colors = {}
    for (const [slot, p] of items) paint(slot, p.colors)
    update(seconds)
  }
  return Object.freeze({
    object,
    get ranges() {
      return batch?.ranges ?? []
    },
    select(id) {
      equip({ [item(id).slot]: id })
    },
    equip,
    paint,
    update,
    snapshot() {
      alive()
      return {
        version: 1,
        selection: { ...selection },
        colors: Object.fromEntries(Object.entries(colors).map(([k, v]) => [k, [...v]])),
      }
    },
    dispose() {
      if (dead) return
      object.removeFromParent()
      object.geometry.dispose()
      object.material.dispose()
      active.delete(mesh)
      dead = true
    },
  })
}
