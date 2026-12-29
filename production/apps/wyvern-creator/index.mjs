import { DoubleSide, MeshStandardMaterial } from 'three'
import { finishes } from '../classic-horn-finish/catalogue.mjs'
import { registerWyvernProfiles, wyvernProfiles } from '../dragon-creator-model/index.mjs'
import { register } from '../dragon-creator-ui/features.mjs'
import { makeAccents } from './accents.mjs'
import { attachFace } from './face.mjs'
import { openRack } from './fit.mjs'
import { collection } from './looks.mjs'
import { activeRows, motion, shapeFeatures } from './motion.mjs'
import { attachOutfit, outfitFeatures, outfitPatch } from './outfit.mjs'
import { aimHand } from './rack-hand.mjs'
import { catalog, displayNames, order } from './registry.mjs'
import { attachFinish, finishes as patterns } from './seas.mjs'
import { openSpecials, specials } from './specials.mjs'
import { dress } from './surface.mjs'

const categories = { horn: 'horn', neck: 'mane', back: 'ridge', tail: 'tail', hook: 'wing', feet: 'foot' }
const list = (category, id, name, options, changesShape = false) => ({
  category,
  id,
  name,
  options,
  changesShape,
  neutral: options[0].id,
  type: 'choice',
})
const regular = (i) => (i ? 'form-' + i : 'none')
const parts = order.map((slot) =>
  list(
    categories[slot],
    slot,
    displayNames[slot],
    [...catalog[slot].map((name, i) => ({ name, id: regular(i) })), specials[slot]],
    true,
  ),
)
const paints = [
  { name: 'Original', id: 'original' },
  ...finishes.map((f) => ({
    name: f.material,
    id: f.key,
    colors: f.colors,
    line: f.description,
  })),
]
const materials = [
  ...order.map((slot) => ({
    ...list('material', slot + 'Mat', displayNames[slot], paints),
    when: (v) => v[slot] !== 'none',
  })),
  list('material', 'claws', 'Klør', paints),
  list(
    'pattern',
    'coat',
    'Kroppsmønster',
    patterns.map((name, i) => ({ name, id: 'coat-' + i })),
  ),
  { id: 'scales', category: 'pattern', name: 'Skjell', type: 'toggle', changesShape: false, neutral: false },
]
const sizeOf = { hornLength: 'horn', hookSize: 'hook', finSize: 'tail' }
const controls = shapeFeatures.map((f) => {
  const part = sizeOf[f.id]
  return part ? { ...f, when: (v) => v[part]?.startsWith('form-') } : f
})
export const wyvernFeatures = [...controls, ...parts, ...materials, ...outfitFeatures]
const defaults = Object.fromEntries(wyvernFeatures.map((f) => [f.id, f.neutral]))
const patch = (values) => Object.fromEntries(Object.entries(values).map(([k, v]) => ['wyvern/' + k, v]))
export const wyvernCrown = patch(Object.fromEntries(order.map((k) => [k, specials[k].id])))
export const wyvernExamples = collection.map(({ name, opts }, i) => {
  const values = {
    ...defaults,
    ...outfitPatch(i),
    chest: opts.build / 100,
    flex: 0.82,
    shoulders: opts.build / 100,
    collar: Math.round(opts.build / 2) / 100,
    thighs: opts.build / 100,
    arch: opts.build / 100,
    coat: 'coat-' + opts.coat,
    scales: true,
    claws: paints[opts.claws].id,
  }
  for (const k of order) {
    values[k] = regular(opts[k])
    values[k + 'Mat'] = finishes[opts[k + 'Mat']].key
  }
  return { name, patch: patch(values), colors: finishes[opts.hornMat].colors, effect: patterns[opts.coat] }
})
export const wyvernTrial = { ...wyvernExamples[0].patch, ...wyvernCrown }

const ages = ['Baby', 'Young', 'Adult']
const supports = (profile) => wyvernProfiles.some((p) => p.id === profile?.id && p.sha256 === profile.sha256)
const spec = [
  [14769, 16302, 35],
  [15508, 16172, 33],
  [11475, 11732, 25],
]
const scale = (n) => 1 + (n < 0 ? 0.2 : 0.15) * n
function release(mesh) {
  if (!mesh) return
  mesh.removeFromParent()
  mesh.geometry.dispose()
  mesh.material.dispose()
}

function wardrobe(scene, age) {
  const rack = openRack(scene, age)
  const accents = makeAccents(scene, age)
  const special = openSpecials(scene, age)
  let selection = ''
  let details = []
  let previous
  function colors() {
    for (const [mesh, mat] of details) mesh.material = mat
  }
  return {
    apply(v) {
      colors()
      const choices = Object.fromEntries(
        order.map((slot) => [slot, v[slot].startsWith('form-') ? Number(v[slot].slice(5)) : 0]),
      )
      const key = [...order.map((slot) => v[slot]), v.hornLength, v.hookSize, v.finSize].join('/')
      if (selection !== key) {
        const { horn, hook, tail, neck, back, feet } = choices
        const handScale = 0.8 + 0.35 * v.hookSize
        const body = aimHand(
          rack({ horn, hook, tail, handScale, scale: scale(v.hornLength), finScale: scale(v.finSize) }),
        )
        const fins = accents({ neck, back, feet })
        const ornament = special.apply(v)
        details = [body, fins, ornament.visible ? ornament : null].filter(Boolean).map((m) => [m, m.material])
        selection = key
      }
      for (const [m] of details) dress(m, v)
      previous = v
    },
    sync() {
      if (!previous) return
      accents.sync()
      special.sync()
    },
    beforeRender(matte) {
      for (const [m, mat] of details) m.material = matte ?? mat
    },
    dispose() {
      colors()
      for (const [m] of details) if (m !== special.object) release(m)
      special.dispose()
    },
  }
}

// Creator gives the owner a cloned body. Bind accessories before opening
// the juvenile lip seam. Release in reverse order to restore every source.
export function bindWyvern({ mesh, profile }) {
  if (!supports(profile)) throw new Error('Unrecognized Wyvern profile')
  const index = wyvernProfiles.findIndex((p) => p.id === profile.id),
    age = ages[index]
  const [points, faces, bones] = spec[index]
  const scene = mesh.parent
  const wing = scene?.getObjectByName('Fitted')
  // Three's SkeletonUtils.clone creates a distinct skeleton for each sibling.
  // Accept a clone only when all joint objects match in exactly the same order.
  if (
    index === 2 &&
    wing?.skeleton &&
    mesh.skeleton &&
    wing.skeleton !== mesh.skeleton &&
    wing.skeleton.bones.length === mesh.skeleton.bones.length &&
    wing.skeleton.bones.every((joint, i) => joint === mesh.skeleton.bones[i])
  ) {
    wing.skeleton = mesh.skeleton
  }
  if (
    mesh.name !== 'Wyvern' ||
    !mesh.isSkinnedMesh ||
    mesh.geometry.attributes.position.count !== points ||
    mesh.geometry.index.count !== 3 * faces ||
    mesh.skeleton.bones.length !== bones ||
    (index === 2 && (wing?.skeleton !== mesh.skeleton || wing.geometry.index.count !== 6306 * 3))
  )
    throw new Error('Wrong Wyvern layout')
  const original = { body: mesh.geometry, wing: wing?.geometry ?? null }
  const layers = wardrobe(scene, age)
  let shape
  try {
    shape = motion(scene, age)
  } catch (e) {
    layers.dispose()
    throw e
  }
  let values = defaults,
    facial,
    actions,
    closed = false
  return {
    original,
    age,
    index,
    activate(clips, draw) {
      actions = clips
      facial = draw
    },
    apply(base) {
      if (closed || Object.keys(base).length) throw new Error('Expected an active Wyvern controller')
    },
    set(v) {
      values = v
      layers.apply(v)
    },
    beforePose: shape.unpose,
    afterPose() {
      const rows = activeRows(actions ?? [])
      shape.pose(values, rows)
      layers.sync()
      facial?.(rows, values)
    },
    clothing: layers.beforeRender,
    mouth: shape.mouth,
    controlAt: shape.controlAt,
    dispose() {
      if (closed) return
      closed = true
      shape.dispose()
      layers.dispose()
    },
  }
}

export function attachWyvern(ctx) {
  const { controller, scene, mesh, actions } = ctx
  const finish = attachFinish(scene, controller.age)
  const face = attachFace(scene, controller.index)
  const material = mesh.material
  const wing = scene.getObjectByName('Fitted')
  const coloredWing = wing?.material
  const lining = controller.mouth.material
  const matte = new MeshStandardMaterial({ color: 0xc9c4bd, roughness: 0.82, side: DoubleSide })
  const outfit = attachOutfit(ctx)
  controller.activate(actions, face)
  return {
    material,
    apply(v) {
      controller.set(v)
      finish.set(
        Number(v.coat.slice(5)),
        v.scales,
        paints.findIndex((p) => p.id === v.claws),
      )
      outfit.apply(v)
    },
    beforeRender(frame) {
      const neutral = frame.clay ? matte : null
      controller.clothing(neutral)
      if (wing) wing.material = neutral ?? coloredWing
      controller.mouth.material = neutral ?? lining
      outfit.beforeRender?.(frame)
    },
    limited: () => outfit.limited?.() ?? [],
    notes: () => outfit.notes?.() ?? [],
    dispose() {
      outfit.dispose()
      controller.mouth.material = lining
      controller.clothing(null)
      finish.dispose()
      matte.dispose()
    },
  }
}

export function installWyvern() {
  const reset = registerWyvernProfiles()
  try {
    const remove = register({
      id: 'wyvern',
      version: 1,
      name: 'Wyvern',
      supports,
      features: wyvernFeatures,
      categories: [
        { id: 'foot', after: 'leg', name: 'Føtter', view: { yaw: 1, pitch: 0.08 } },
        { id: 'jewelry', after: 'pattern', name: 'Smykker' },
        { id: 'clothes', after: 'jewelry', name: 'Klær' },
        { id: 'armor', after: 'clothes', name: 'Rustning' },
      ],
      bind: bindWyvern,
      attach: attachWyvern,
    })
    return () => {
      remove()
      reset()
    }
  } catch (e) {
    reset()
    throw e
  }
}
