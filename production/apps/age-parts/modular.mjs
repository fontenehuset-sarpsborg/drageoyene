import { DoubleSide, MeshStandardMaterial, SkinnedMesh } from 'three'
import { builder } from './details.mjs'
import { fits } from './fits.mjs'
import { addSpecials, specials } from './specials.mjs'

// The assembled adult shares the original adult's bind frame but
// replaces the flame with a shorter barb and refines the wing topology.
const modularFit = { ...fits.adult, flame: [-2.28, 2.64, 1.56], modular: true }
const slots = Object.keys(specials)
const adjustments = ['wingSpan', 'wingLength', 'wingWidth', 'footSize', 'clawLength']

export function attachSpecials({ mesh }) {
  if (!mesh.isSkinnedMesh || mesh.skeleton.bones.length !== 60)
    throw new TypeError('Expected the Classic modular adult')
  const painted = new MeshStandardMaterial({ vertexColors: true, roughness: 0.61, side: DoubleSide })
  const neutral = new MeshStandardMaterial({ color: 0xc9c4bd, roughness: 0.82, side: DoubleSide })
  const model = new SkinnedMesh(undefined, painted)
  model.name = 'Classic custom details'
  model.frustumCulled = false
  model.visible = false
  model.bind(mesh.skeleton, mesh.bindMatrix)
  mesh.add(model)
  let previous = ''
  return {
    triangles: () => (model.visible ? model.geometry.index.count / 3 : 0),
    apply(values) {
      const active = slots.filter((slot) => values[slot] === specials[slot].id)
      if (!active.length) {
        model.visible = false
        previous = ''
        return
      }
      const key = [mesh.geometry.id, ...active, ...adjustments.map((id) => values[id])].join('/')
      if (key === previous) return
      const sink = builder(mesh)
      addSpecials(mesh, modularFit, values, sink)
      const next = sink.finish()
      model.geometry.dispose()
      model.geometry = next
      model.boundingBox = model.boundingSphere = null
      model.visible = true
      previous = key
    },
    beforeRender({ clay }) {
      model.material = clay ? neutral : painted
    },
    dispose() {
      model.removeFromParent()
      model.geometry.dispose()
      painted.dispose()
      neutral.dispose()
    },
  }
}
