import { attachSpecials } from '../age-parts/modular.mjs'
import { specials } from '../age-parts/specials.mjs'
import { fitFor } from '../architecture-foundation/classic.mjs'
import { roster } from '../classic-integration/roster.mjs'
import { register } from '../dragon-creator-ui/features.mjs'
import { attachEffects, effectFeatures } from './effect.mjs'
import { attachFinish, finishFeatures, finishFiles, finishPreset } from './finish.mjs'
import { attachGear, gearFeatures, gearPreset } from './gear.mjs'
import { adopt, attachShape, bind, hides, replaces, shapeFeatures, shapePreset } from './shape.mjs'

const names = {
  hornFinish: 'Hornmateriale',
  maneFinish: 'Mankemateriale',
  ridgeFinish: 'Ryggmateriale',
  tipFinish: 'Halemateriale',
  footFinish: 'Fothud',
  clawFinish: 'Klomateriale',
  clawLength: 'Klolengde',
  armorchest: 'Brystplate',
  clotheschest: 'Vest',
  armorlegs: 'Beinskinner',
  clotheslegs: 'Beinklær',
}
const parts = Object.keys(specials)
export const specialSet = (prefix) =>
  Object.fromEntries(parts.map((slot) => [prefix + '/' + slot, specials[slot].id]))
const standard = (v) => {
  const copy = { ...v }
  for (const slot of parts)
    if (v[slot] === specials[slot].id) copy[slot] = slot === 'horn' ? 'antler' : 'classic'
  return copy
}
const forms = new Set(shapeFeatures.map((f) => f.id))
export const features = [...shapeFeatures, ...finishFeatures, ...gearFeatures, ...effectFeatures].map(
  (f) => ({
    ...f,
    ...(specials[f.id] ? { options: [...f.options, specials[f.id]] } : {}),
    name: names[f.id] ?? f.name,
    changesShape: forms.has(f.id),
  }),
)
export function install() {
  return register({
    id: 'classic',
    version: 1,
    name: 'Classic',
    supports: (p) => fitFor(p)?.adapter === 'classic',
    replaces,
    hides,
    adopt,
    files: finishFiles,
    features,
    bind,
    categories: [
      { id: 'foot', after: 'leg', name: 'Føtter', view: { yaw: 1, pitch: 0.08 } },
      { id: 'jewelry', after: 'pattern', name: 'Smykker' },
      { id: 'clothes', after: 'jewelry', name: 'Klær' },
      { id: 'armor', after: 'clothes', name: 'Rustning' },
    ],
    attach(ctx) {
      const shape = attachShape(ctx),
        coat = attachFinish(ctx),
        custom = attachSpecials(ctx),
        gear = attachGear(ctx, custom.triangles),
        effects = attachEffects(ctx)
      return {
        apply(values) {
          const v = standard(values)
          shape.apply(v)
          custom.apply(values)
          coat.apply(v)
          gear.apply(v)
          effects.apply(v)
        },
        controlAt: shape.controlAt,
        limited() {
          return [...shape.limited(), ...coat.limited(), ...gear.limited()]
        },
        get material() {
          return coat.material
        },
        beforeRender(frame) {
          custom.beforeRender(frame)
          gear.beforeRender(frame)
          effects.beforeRender(frame)
        },
        notes: gear.notes,
        dispose() {
          effects.dispose()
          custom.dispose()
          gear.dispose()
          coat.dispose()
        },
      }
    },
  })
}
export const examples = roster.map((r) => {
  const values = { ...shapePreset(r), ...finishPreset(r.key), ...gearPreset(r), fx: r.fx, level: 'natural' }
  return {
    name: r.name,
    colors: r.colors,
    effect: r.effect,
    patch: Object.fromEntries(features.map((f) => [`classic/${f.id}`, values[f.id] ?? f.neutral])),
  }
})
