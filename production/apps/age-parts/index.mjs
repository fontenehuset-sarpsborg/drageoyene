import { DoubleSide, MeshStandardMaterial, SkinnedMesh } from 'three'
import { fitFor } from '../architecture-foundation/classic.mjs'
import { register } from '../dragon-creator-ui/features.mjs'
import { catalogue, readReference, reference, tailLayer } from './catalogue.mjs'
import { details } from './details.mjs'
import { fits } from './fits.mjs'
import { bodyProfiles } from './profiles.mjs'
import { fields, sculpt } from './shape.mjs'
import { specials } from './specials.mjs'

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
      ...catalogue[id].map((o) => ({ id: 'lib-' + o.id, name: o.name, line: o.line ?? o.description })),
      specials[id],
    ],
  }
}
export const features = [
  choice('horn', 'horn', 'Hornpar', 'arch', 'Hornbue', 'spire', 'Spir'),
  { id: 'ring', category: 'horn', name: 'Hornring', type: 'toggle', neutral: false },
  choice('mane', 'mane', 'Manke', 'plume', 'Fjærkrone', 'sweep', 'Vindstrøk'),
  choice('ridge', 'ridge', 'Rygg', 'crest', 'Fjellkam', 'sail', 'Seil'),
  choice('tip', 'tail', 'Halespiss', 'leaf', 'Blad', 'fork', 'Todelt vifte'),
  choice('wing', 'wing', 'Vingeform', 'sickle', 'Kort sigd', 'fan', 'Vifte'),
  choice('foot', 'foot', 'Føtter', 'broad', 'Brede poter', 'talon', 'Lange klør'),
]
const supports = (profile) =>
  fitFor(profile)?.adapter === 'growth' &&
  Object.hasOwn(fits, profile?.id) &&
  profile.sha256 === fits[profile.id].digest
export function attachAges({ mesh, profile, files }) {
  if (
    !supports(profile) ||
    mesh.geometry.attributes.position.count !== fits[profile.id].count ||
    mesh.skeleton.bones.length !== 42
  )
    throw new Error('Unknown Classic age layout')
  const fit = fits[profile.id]
  const { names, displacements } = fields(mesh, fit)
  const library = readReference(files?.bytes?.(reference.id))
  const profiles = bodyProfiles(mesh, fit, names)
  const setTail = tailLayer(mesh.geometry, fit, library)
  let missing = []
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
    limited: () => missing,
    notes: () => (missing.length ? ['Åpne hele Classic-pakken for å se de valgte delene.'] : []),
    apply(values) {
      const legacy = { ...values }
      missing = []
      for (const slot of Object.keys(catalogue)) {
        const id = values[slot]
        if (id === specials[slot].id || id?.startsWith('lib-')) legacy[slot] = 'original'
        if (!library && id?.startsWith('lib-') && slot !== 'wing' && slot !== 'foot') missing.push(slot)
      }
      setTail(values.tip)
      sculpt(mesh.geometry, displacements, legacy)
      profiles.apply(library ? values : { ...values, horn: 'original' })
      const revision = values.wing === specials.wing.id ? mesh.geometry.attributes.position.version : 0
      const key = features.map((f) => values[f.id]).join('/') + '/' + revision
      if (key !== shown) {
        const shape = details(mesh, fit, legacy, values, library)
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
      setTail('original')
      profiles.dispose()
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
    files: [reference],
    categories: [{ id: 'foot', name: 'Føtter', after: 'leg', view: { yaw: 1, pitch: 0.11 } }],
    supports,
    attach: attachAges,
  })
}
