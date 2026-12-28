import { BufferGeometry, Mesh } from 'three'
import { fullCount } from '../classic-wings/detail.mjs'
import { headParts } from './head.mjs'
import { build, palette, polished } from './metal.mjs'
import { neckMount, neckParts } from './neck.mjs'
import { pieces } from './pieces.mjs'

export { pieces }

// Total per dragon at play distance, including the current horn and wing geometry.
const maxIndices = 25_000 * 3
const active = new WeakSet()
function item(id) {
  const piece = pieces.find((x) => x.id === id)
  if (!piece) throw new RangeError('Unknown jewelry')
  return piece
}
export function bindJewelry(mesh, controller, { detail = 'studio' } = {}) {
  if (detail !== 'studio' && detail !== 'game') throw new RangeError('Unknown jewelry detail')
  if (
    !mesh?.isSkinnedMesh ||
    !mesh.skeleton ||
    !mesh.geometry?.attributes.footPath ||
    !controller?.feet ||
    !controller?.horns
  )
    throw new TypeError('Expected a bound adult Classic')
  if (active.has(mesh)) throw new Error('Jewelry already attached')
  // Lock game anchors in the bind pose so an automatic switch during a
  // breath or bite does not shift the necklace. Studio fits the current sculpt.
  const mount = detail === 'game' ? neckMount(mesh) : undefined
  const object = new Mesh(new BufferGeometry(), polished())
  object.name = 'Classic jewelry'
  object.frustumCulled = false
  object.visible = false
  mesh.add(object)
  active.add(mesh)
  let selection = {},
    colors = {},
    batch,
    head,
    neck,
    dead = false,
    seconds = 0,
    bodyIndices,
    horn
  const alive = () => {
    if (dead) throw new Error('Disposed jewelry')
  }
  function reserved() {
    let indices = fullCount(mesh)
    for (const obj of mesh.children) {
      if (!obj.visible || !obj.geometry?.index) continue
      const { plate, cloth } = obj.geometry.attributes
      if (plate || cloth) indices += obj.geometry.index.count
    }
    return indices
  }
  function assemble(next, swatches, compact = false) {
    const b = build(detail === 'game', compact)
    const top = headParts(b, mesh, controller, next)
    const bottom = neckParts(b, mesh, next, mount)
    const made = b.finish(swatches)
    const base = detail === 'game' ? reserved() : 0
    if (detail === 'game' && !compact && base + made.g.index.count > maxIndices) {
      made.g.dispose()
      return assemble(next, swatches, true)
    }
    bodyIndices = base
    object.geometry.dispose()
    object.geometry = made.g
    batch = made
    head = top
    neck = bottom
    horn = controller.horns.snapshot()
    selection = next
    colors = swatches
    object.visible = made.ranges.length > 0
  }
  function update(time = 0) {
    alive()
    if (!Number.isFinite(time)) throw new RangeError('Expected finite animation time')
    seconds = time
    if (!object.visible) return
    if (
      (selection.horn && controller.horns.snapshot() !== horn) ||
      (detail === 'game' && reserved() !== bodyIndices)
    )
      assemble(selection, colors)
    head(time)
    neck(time)
    batch.transform()
  }
  function equip(next) {
    alive()
    if (!next || typeof next !== 'object' || Array.isArray(next))
      throw new TypeError('Expected jewelry slots')
    const state = {},
      swatches = {}
    for (const [slot, id] of Object.entries(next)) {
      const piece = item(id)
      if (piece.slot !== slot) throw new RangeError('Wrong jewelry slot')
      state[slot] = id
      swatches[slot] = piece.colors
    }
    assemble(state, swatches)
    update(seconds)
  }
  function paint(slot, values) {
    alive()
    if (!Object.hasOwn(selection, slot)) throw new RangeError('Empty jewelry slot')
    palette(values)
    batch.paint(slot, values)
    colors[slot] = Array.from(values)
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
    update,
    paint,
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
