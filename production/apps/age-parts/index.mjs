import { DoubleSide, MeshStandardMaterial, SkinnedMesh } from 'three'
import { fitFor } from '../architecture-foundation/classic.mjs'
import { register } from '../dragon-creator-ui/features.mjs'
import { details } from './details.mjs'
import { fits } from './fits.mjs'
import { fields, sculpt } from './shape.mjs'

function choice(id, category, name, first, a, second, b) {
  return {
    id,
    category,
    name,
    type: 'choice',
    neutral: 'original',
    options: [
      { id: 'original', name: 'Original' },
      { id: first, name: a },
      { id: second, name: b },
    ],
  }
}
export const features = [
  choice('horn', 'horn', 'Hornpar', 'arch', 'Hornbue', 'spire', 'Spir'),
  { id: 'ring', category: 'horn', name: 'Hornring', type: 'toggle', neutral: false },
  choice('mane', 'mane', 'Manke', 'plume', 'Fjærkrone', 'sweep', 'Vindstrøk'),
  choice('ridge', 'ridge', 'Rygg', 'crest', 'Fjellkam', 'sail', 'Seil'),
  choice('tip', 'tail', 'Halespiss', 'leaf', 'Blad', 'fork', 'Vifte'),
  choice('wing', 'wing', 'Vingeform', 'sickle', 'Sigd', 'fan', 'Vifte'),
  choice('foot', 'foot', 'Føtter', 'broad', 'Brede poter', 'talon', 'Lange klør'),
]
const supports = (profile) =>
  fitFor(profile)?.adapter === 'growth' &&
  Object.hasOwn(fits, profile?.id) &&
  profile.sha256 === fits[profile.id].digest
export function attachAges({ mesh, profile }) {
  if (
    !supports(profile) ||
    mesh.geometry.attributes.position.count !== fits[profile.id].count ||
    mesh.skeleton.bones.length !== 42
  )
    throw new Error('Unknown Classic age layout')
  const fit = fits[profile.id]
  const { names, displacements } = fields(mesh, fit)
  const painted = new MeshStandardMaterial({ vertexColors: true, roughness: 0.61, side: DoubleSide })
  const neutral = new MeshStandardMaterial({ color: 0xc9c4bd, roughness: 0.82, side: DoubleSide })
  const model = new SkinnedMesh(undefined, painted)
  model.name = 'Classic growth details'
  model.frustumCulled = false
  model.visible = false
  model.bind(mesh.skeleton, mesh.bindMatrix)
  mesh.add(model)
  let shown = ''
  return {
    controlAt(i) {
      return names[i] ?? null
    },
    apply(values) {
      sculpt(mesh.geometry, displacements, values)
      const key = [values.ring && values.horn, values.mane, values.ridge, values.tip].join('/')
      if (key !== shown) {
        const shape = details(mesh, fit, values)
        model.geometry.dispose()
        model.geometry = shape
        model.visible = shape.index.count > 0
        model.boundingSphere = model.boundingBox = null
        shown = key
      }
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
export function installAges() {
  return register({
    id: 'growth',
    version: 1,
    name: 'Classic med aldersdeler',
    features,
    categories: [{ id: 'foot', name: 'Føtter', after: 'leg', view: { yaw: 1, pitch: 0.11 } }],
    supports,
    attach: attachAges,
  })
}
