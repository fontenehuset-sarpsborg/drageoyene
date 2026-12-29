import { DoubleSide, Matrix4, MeshStandardMaterial } from 'three'
import { serpentRelease } from '../../../docs/development-center/pipeline/classic-proof.mjs'
import { finishes } from '../classic-horn-finish/catalogue.mjs'
import { attachEffects, effectFeatures } from '../creator-bridge/effect.mjs'
import { addProfiles } from '../dragon-creator-model/index.mjs'
import { register } from '../dragon-creator-ui/features.mjs'
import { chain, proportions, shape } from './body.mjs'
import { gear, kit, kitFeatures } from './gear.mjs'
import { names, openParts, slots, specials } from './parts.mjs'
import { coats, skin } from './skin.mjs'

export const serpentProfiles = Object.freeze(
  ['baby', 'young', 'adult'].map((age) => {
    const { sha256 } = serpentRelease.find((m) => m.age === age)
    return Object.freeze({ id: 'serpent-' + age, sha256, controls: Object.freeze(['chest', 'muscle']) })
  }),
)
const supports = (p) => serpentProfiles.some((s) => s.id === p?.id && s.sha256 === p.sha256)
const labels = {
  horn: 'Horn',
  mane: 'Nakkekrage',
  ridge: 'Ryggkam',
  tip: 'Halespiss',
  hood: 'Flankefinne',
  belly: 'Bukskjell',
}
const choice = (category, id, name, options, changesShape = false) => ({
  category,
  id,
  name,
  options,
  changesShape,
  neutral: options[0].id,
  type: 'choice',
})
const palettes = [
  { name: 'Original', id: 'original' },
  ...finishes.map((f) => ({ name: f.material, id: f.key, colors: f.colors, line: f.description })),
]
const colors = (id) => palettes.find((p) => p.id === id)?.colors ?? null
const bySlot = (fn) => Object.fromEntries(slots.map((slot, i) => [slot, fn(slot, i)]))
const parts = slots.flatMap((slot) => {
  const category = slot === 'tip' ? 'tail' : slot
  const when = (v) => v[slot] !== 'none'
  return [
    choice(
      category,
      slot,
      labels[slot],
      [
        { name: 'Original', id: 'none' },
        ...names[slot].map((name, i) => ({ name, id: 'form-' + (i + 1) })),
        specials[slot],
      ],
      true,
    ),
    {
      category,
      type: 'range',
      id: slot + 'Size',
      name: 'Størrelse på delen',
      min: -1,
      max: 1,
      neutral: 0,
      when,
    },
    { ...choice('material', slot + 'Mat', labels[slot], palettes), when },
  ]
})
export const serpentFeatures = [
  ...proportions,
  ...parts,
  choice('material', 'dye', 'Kropp', palettes),
  choice('pattern', 'coat', 'Kroppsmønster', coats),
  { category: 'pattern', type: 'toggle', id: 'scales', name: 'Skjell', neutral: false, changesShape: false },
  {
    category: 'pattern',
    type: 'toggle',
    id: 'customInk',
    name: 'Egen mønsterfarge',
    neutral: false,
    when: (v) => v.coat !== 'none',
  },
  {
    category: 'pattern',
    type: 'color',
    id: 'ink',
    name: 'Mønsterfarge',
    neutral: '#adffed',
    swatches: finishes.map((f) => f.colors[2]),
    when: (v) => v.coat !== 'none' && v.customInk,
  },
  ...kitFeatures,
  ...effectFeatures,
]
const defaults = Object.fromEntries(serpentFeatures.map((f) => [f.id, f.neutral]))
const patch = (v) => Object.fromEntries(Object.entries(v).map(([key, x]) => ['serpent/' + key, x]))
export const serpentCrown = patch(bySlot((slot) => specials[slot].id))

const examples = [
  'Perledykker',
  'Korallvokter',
  'Glassfinn',
  'Kobberstrøm',
  'Solstikk',
  'Sivløper',
  'Stormspir',
  'Ametyst',
  'Frostkant',
  'Måneskinn',
  'Gullflod',
  'Sjølilje',
]
export const serpentExamples = examples.map((name, i) => {
  const dye = finishes[(i + 10) % finishes.length]
  const coat = coats[i + 1]
  const v = {
    ...defaults,
    ...bySlot((_, j) => 'form-' + (1 + ((i + 5 * j) % 12))),
    ...kit(i),
    throat: [0.23, -0.44, 0.66][i % 3],
    chest: [0.36, -0.29, 0.51, -0.58][i % 4],
    muscle: (i - 5) / 10,
    whip: (6 - i) / 10,
    coat: coat.id,
    scales: true,
    dye: dye.key,
    fx: ['water', 'stars', 'ice', 'fire', 'venom', 'grove', 'electric', 'abyss', 'dust', 'petals'][i % 10],
  }
  for (const key of slots) v[key + 'Mat'] = dye.key
  return { name, patch: patch(v), colors: dye.colors, effect: coat.name }
})
export const serpentTrial = {
  ...serpentExamples[0].patch,
  ...serpentCrown,
  ...patch(Object.fromEntries(slots.map((slot) => [slot + 'Mat', 'original']))),
}

// Avoid drawing the triangles of a replaced part. Retain vertex IDs, weights
// and the index buffer so comparisons and touch mapping remain stable.
function visibleFaces(mesh) {
  const g = mesh.geometry
  const index = g.index
  const original = index.array.slice()
  const bit = mesh.skeleton.bones.map((b) => {
    if (b.name.startsWith('Horn')) return 1
    if (b.name.startsWith('Hood')) return 2
    if (b.name === 'Fin') return 4
    return 0
  })
  const groups = new Uint8Array(original.length / 3)
  for (let i = 0; i < original.length; i += 3) {
    const group = (k) => bit[g.attributes.skinIndex.getX(original[i + k])]
    groups[i / 3] = group(0) & group(1) & group(2)
  }
  let last = 0
  function trim(mask) {
    if (mask === last) return
    last = mask
    let n = 0
    for (let i = 0; i < original.length; i += 3) {
      if (groups[i / 3] & mask) continue
      index.array[n++] = original[i]
      index.array[n++] = original[i + 1]
      index.array[n++] = original[i + 2]
    }
    index.array.fill(0, n)
    index.needsUpdate = true
    g.setDrawRange(0, mask ? n : Infinity)
  }
  return {
    set: (v) => trim((v.horn ? 1 : 0) | (v.mane ? 2 : 0) | (v.tip ? 4 : 0)),
    dispose: () => trim(0),
  }
}

export function bindSerpent({ mesh, profile }) {
  if (!supports(profile)) throw new Error('Unrecognized Serpent profile')
  const age = profile.id.slice('serpent-'.length)
  const ring = chain(mesh)
  const body = shape(mesh, ring)
  const faces = visibleFaces(mesh)
  const parts = openParts(mesh, age)
  const cull = mesh.frustumCulled
  mesh.frustumCulled = false
  return {
    age,
    ring,
    controlAt: body.controlAt,
    apply(base) {
      if (Object.entries(base).some(([k, n]) => !profile.controls.includes(k) || n !== 0))
        throw new Error('Expected only Serpent controls')
    },
    set(v) {
      body.apply(v)
      const selected = bySlot((slot) => {
        if (v[slot] === specials[slot].id) return 13
        return v[slot] === 'none' ? 0 : Number(v[slot].slice(5))
      })
      parts.apply(
        selected,
        bySlot((s) => colors(v[s + 'Mat'])),
        bySlot((s) => 1 + 0.2 * v[s + 'Size']),
      )
      faces.set(selected)
    },
    beforePose() {},
    afterPose() {
      parts.sync()
      mesh.boundingBox = null
      mesh.boundingSphere = null
    },
    beforeRender: parts.beforeRender,
    dispose() {
      parts.dispose()
      faces.dispose()
      body.dispose()
      mesh.frustumCulled = cull
    },
  }
}

function mount(mesh, ring) {
  const head = mesh.skeleton.getBoneByName('head') ?? mesh.skeleton.getBoneByName('Head')
  const tail = mesh.skeleton.getBoneByName('Tip')
  const r = head.userData.radius
  const back = new Matrix4()
  return {
    name: 'Serpent · effekter',
    scale: r,
    place(fx, start, end) {
      back.copy(mesh.matrixWorld).invert()
      const set = (p, bone, x, y, z) =>
        p
          .set(x * r, y * r, z * r)
          .applyMatrix4(bone.matrixWorld)
          .applyMatrix4(back)
      if (fx === 'electric') {
        set(start, head, 0, 0.83, 0.58)
        set(end, head, 0, 0.83, -0.58)
      } else if (fx === 'venom') set(start, head, -1.27, -0.27, 0)
      else if (fx === 'ice' || fx === 'stars') set(start, head, 0, 0.86, 0)
      else if (fx === 'grove' || fx === 'petals') set(start, ring[9].bone, 0, 0.92, 0)
      else set(start, tail, 0, 0.32, 0)
    },
  }
}

export function attachSerpent(ctx) {
  const { mesh, controller } = ctx
  const matte = new MeshStandardMaterial({ color: 0xc9c4bd, roughness: 0.82, side: DoubleSide })
  const finish = skin()
  const outfit = gear(mesh, controller.ring, controller.age)
  const effects = attachEffects(ctx, mount(mesh, controller.ring))
  let triangles = 0
  return {
    material: finish.material,
    apply(v) {
      controller.set(v)
      finish.apply(v, colors(v.dye))
      outfit.apply(v)
      effects.apply(v)
    },
    beforeRender(frame) {
      const plain = frame.clay ? matte : null
      controller.beforeRender(plain)
      outfit.beforeRender(plain)
      effects.beforeRender(frame)
      triangles = 0
      ctx.scene.traverseVisible((m) => {
        if (m.isMesh) triangles += Math.min(m.geometry.index.count, m.geometry.drawRange.count) / 3
      })
    },
    notes: () =>
      triangles > 25000 ? ['Over mobilmålet · ' + triangles.toLocaleString('nb-NO') + ' trekanter'] : [],
    dispose() {
      finish.dispose()
      effects.dispose()
      outfit.dispose()
      matte.dispose()
    },
  }
}

export function installSerpent() {
  const reset = addProfiles(serpentProfiles)
  try {
    const remove = register({
      id: 'serpent',
      version: 1,
      name: 'Serpent',
      supports,
      replaces: ['chest', 'muscle'],
      adopt: ({ chest, muscle }) => ({ throat: chest * 0.84, chest, muscle, whip: muscle * 0.78 }),
      features: serpentFeatures,
      categories: [
        { id: 'hood', after: 'mane', name: 'Flanke', view: { yaw: 0.58, pitch: 0.13 } },
        { id: 'belly', after: 'body', name: 'Buk', view: { yaw: 1.06, pitch: 0.06 } },
        { id: 'jewelry', after: 'pattern', name: 'Smykker' },
        { id: 'clothes', after: 'jewelry', name: 'Klær' },
        { id: 'armor', after: 'clothes', name: 'Rustning' },
      ],
      bind: bindSerpent,
      attach: attachSerpent,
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
