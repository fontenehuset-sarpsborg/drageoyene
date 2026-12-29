import { pieces as armor, bindArmor } from '../classic-armor/index.mjs'
import { bindClothes, pieces as clothes } from '../classic-clothes/index.mjs'
import { fastGear } from '../classic-integration/fit.mjs'
import { bindJewelry, pieces as jewelry } from '../classic-jewelry/index.mjs'

const groups = [
  [
    'jewelry',
    bindJewelry,
    jewelry,
    ['Hornringer', 'Ørepynt', 'Hals', 'Anheng'],
    ['Metall', 'Emalje', 'Stein'],
  ],
  ['clothes', bindClothes, clothes, ['Skjerf', 'Kappe', 'Bryst', 'Bein'], ['Stoff', 'Kant', 'Mønster']],
  ['armor', bindArmor, armor, ['Hjelm', 'Skuldre', 'Bryst', 'Bein'], ['Metall', 'Kant', 'Stein']],
].map(([category, make, library, names, dyes]) => ({
  category,
  make,
  dyes,
  slots: [...new Set(library.map((p) => p.slot))].map((slot, i) => ({
    slot,
    group: names[i],
    id: category + slot,
    options: library.filter((p) => p.slot === slot),
  })),
}))
const blank = 'none'
export const gearFeatures = groups.flatMap(({ category, slots, dyes }) =>
  slots.flatMap(({ group, id, options }) => {
    const tab = { category, group }
    return [
      {
        ...tab,
        id,
        name: group,
        neutral: blank,
        type: 'choice',
        options: [
          { id: blank, name: 'Ingen' },
          ...options.map((p) => ({ id: p.id, name: p.name, line: p.description, colors: p.colors })),
        ],
      },
      {
        ...tab,
        id: `${id}Dye`,
        name: 'Egne farger',
        type: 'toggle',
        neutral: false,
        when: (v) => v[id] !== blank,
      },
      ...dyes.map((name, i) => ({
        ...tab,
        id: id + i,
        name,
        type: 'color',
        neutral: options[0].colors[i],
        swatches: options.flatMap((p) => p.colors),
        when: (v) => v[id] !== blank && v[`${id}Dye`],
      })),
    ]
  }),
)
export function gearPreset(recipe) {
  const out = {}
  for (const { category, slots } of groups)
    for (const { id, slot } of slots) {
      const selected = recipe[category][slot]
      if (!selected) continue
      out[id] = selected
      out[`${id}Dye`] = true
      recipe.colors.forEach((color, i) => {
        out[id + i] = color
      })
    }
  return out
}
// A blocked item stays in the draft so taking off a plate restores the garment.
export function resolveGear(v = {}) {
  const held = []
  const bySlot = {}
  const reasons = []
  for (const { category, slots } of groups) {
    const selected = {}
    bySlot[category] = selected
    for (const { id, slot, group } of slots) {
      if (!v[id] || v[id] === blank) continue
      let reason = ''
      if (
        category === 'clothes' &&
        ['chest', 'legs'].includes(slot) &&
        v[`armor${slot}`] &&
        v[`armor${slot}`] !== blank
      )
        reason = `${group} dekkes av rustningen`
      if (id === 'clothescape' && ['shell', 'reef', 'hook'].includes(v.ridge))
        reason = 'Ryggpynten trenger plassen til kappen'
      if (id === 'jewelryhorn' && v.horn === 'leaf') reason = 'Bladhorn har ikke plass til ringer'
      if (['jewelryneck', 'jewelrypendant'].includes(id) && v.clothesscarf && v.clothesscarf !== blank)
        reason = 'Skjerfet dekker halssmykket'
      if (reason) {
        held.push(id)
        reasons.push(reason)
        continue
      }
      selected[slot] = v[id]
    }
  }
  return { held, bySlot, reasons: [...new Set(reasons)] }
}
export function attachGear({ mesh, controller, THREE }, extraTriangles = () => 0) {
  const matte = new THREE.MeshStandardMaterial({ color: 0xddd9d4, roughness: 0.85, side: THREE.DoubleSide })
  const parts = groups.map((g) => {
    const rig = g.make(mesh, controller.core, { detail: 'game' })
    return { ...g, rig, skin: rig.object.material, previous: '{}', dyes: new Map() }
  })
  let fit = () => {},
    state = resolveGear({}),
    values,
    dirty = false,
    total = 0
  const reset = () => {
    for (const p of parts) p.rig.object.material = p.skin
  }
  function configure() {
    const next = resolveGear(values)
    let rebuild = false
    for (const p of parts) {
      const slots = next.bySlot[p.category]
      const key = JSON.stringify(slots)
      if (p.previous !== key) {
        p.rig.equip(slots)
        p.previous = key
        p.dyes.clear()
        rebuild = true
      }
      for (const { id, slot, options } of p.slots) {
        if (!slots[slot]) continue
        const palette = values[`${id}Dye`]
          ? [0, 1, 2].map((i) => values[id + i])
          : options.find((o) => o.id === slots[slot]).colors
        const code = palette.join()
        if (code !== p.dyes.get(slot)) {
          p.rig.paint(slot, palette)
          p.dyes.set(slot, code)
        }
      }
    }
    if (rebuild)
      fit = fastGear(
        mesh,
        parts.map((p) => p.rig),
      )
    state = next
    dirty = false
  }
  return {
    apply(v) {
      values = v
      dirty = true
    },
    limited: () => resolveGear(values).held,
    notes: () => [
      ...state.reasons,
      ...(total > 25000 ? [`Over mobilmålet · ${total.toLocaleString('nb-NO')} trekanter`] : []),
    ],
    beforeRender({ time, clay }) {
      reset()
      if (dirty) configure()
      fit(time)
      total = mesh.geometry.index.count / 3 + extraTriangles()
      for (const p of parts) {
        if (p.rig.object.visible) total += p.rig.object.geometry.index.count / 3
        if (clay) p.rig.object.material = matte
      }
    },
    dispose() {
      reset()
      for (const p of parts) p.rig.dispose()
      matte.dispose()
    },
  }
}
