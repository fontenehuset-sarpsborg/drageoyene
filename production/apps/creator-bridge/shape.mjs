import { feet } from '../classic-feet/index.mjs'
import { bindFinishedFeet } from '../classic-foot-finish/material.mjs'
import { horns } from '../classic-horns/index.mjs'
import { manes } from '../classic-manes/index.mjs'
import { regions, shapeAt } from '../classic-muscles-v3/index.mjs'
import { ridges } from '../classic-ridges/index.mjs'
import { tips } from '../classic-tailtips/index.mjs'
import { wings } from '../classic-wings-v2/index.mjs'
import { apiVersion, controlAt, defaults, validateRecipe } from '../dragon-creator-model/index.mjs'

const adult = 'adult-parts'
const muscles = [...regions, 'flex']
const range = (category, id, name, low, high, min = -1) => ({
  category,
  id,
  name,
  low,
  high,
  min,
  max: 1,
  type: 'range',
  neutral: 0,
})
const library = (category, id, name, items, neutral = 'classic') => ({
  category,
  id,
  name,
  neutral,
  type: 'choice',
  options: items.map(({ id, name, line, description }) => ({ id, name, line: line ?? description })),
})

export const shapeFeatures = [
  range('body', 'chest', 'Bryst', 'Smalt', 'Bredt'),
  range('body', 'shoulders', 'Skuldre', 'Smale', 'Brede'),
  range('body', 'neck', 'Nakke', 'Slank', 'Kraftig'),
  range('body', 'back', 'Ryggmuskler', 'Smale', 'Brede'),
  range('body', 'flex', 'Muskelspill i bevegelse', 'Av', 'Fullt', 0),
  range('leg', 'forearms', 'Frambein', 'Slanke', 'Kraftige'),
  range('leg', 'thighs', 'Lår', 'Slanke', 'Kraftige'),
  library('wing', 'wing', 'Vingepar', wings),
  range('wing', 'wingSpan', 'Vingespenn', 'Kort', 'Langt'),
  range('wing', 'wingLength', 'Vingelengde', 'Korte', 'Lange'),
  range('wing', 'wingWidth', 'Vingebredde', 'Smale', 'Brede'),
  range('wing', 'wingFold', 'Vingestilling i hvile', 'Åpne', 'Inntil'),
  library('horn', 'horn', 'Hornpar', horns, 'antler'),
  range('horn', 'hornLength', 'Lengde', 'Korte', 'Lange'),
  range('horn', 'hornSpread', 'Spredning', 'Tett', 'Bredt'),
  library('mane', 'mane', 'Manke', manes),
  range('mane', 'maneLength', 'Lengde', 'Kort', 'Lang'),
  range('mane', 'maneVolume', 'Fylde', 'Lett', 'Fyldig'),
  library('ridge', 'ridge', 'Ryggpynt', ridges),
  range('ridge', 'ridgeHeight', 'Høyde', 'Lav', 'Høy'),
  range('ridge', 'ridgeWidth', 'Bredde', 'Smal', 'Bred'),
  library('tail', 'tip', 'Halespiss', tips),
  range('tail', 'tipLength', 'Lengde', 'Kort', 'Lang'),
  range('tail', 'tipWidth', 'Bredde', 'Smal', 'Bred'),
  library('foot', 'foot', 'Føtter og klør', feet),
  range('foot', 'footSize', 'Fotstørrelse', 'Små', 'Store'),
  range('foot', 'clawLength', 'Klør', 'Korte', 'Lange'),
]
const neutral = Object.fromEntries(shapeFeatures.map((f) => [f.id, f.neutral]))
export const replaces = Object.keys(defaults(adult))
export const hides = []

// Retain the entire signed range of each previous control. The old leg
// control becomes two independent controls with the same starting value.
export function adopt({ muscle, hornWidth, barbLength, ...same }) {
  return { ...same, forearms: muscle, thighs: muscle, hornSpread: hornWidth, tipLength: barbLength }
}

export function shapePreset({ shape, wing, horn, mane, ridge, ridgeWidth, tip, foot }) {
  const values = shapeAt(shape)
  const result = { ...neutral, wing, horn, mane, ridge, ridgeWidth, tip, foot }
  for (const k of muscles) result[k] = Math.round(values[k] * 100) / 100 || 0
  return result
}

// Classic retains the original vertices across swaps. New vertices are
// introduced only by wing refinement. Resolve the body once, at rest.
function hitMap(mesh, profile) {
  const { skinIndex, skinWeight, position } = mesh.geometry.attributes
  return Array.from({ length: position.count }, (_, i) => {
    const part = controlAt(mesh, profile.id, i)
    if (part === 'barbLength') return 'tip'
    if (part === 'hornLength') return 'horn'
    if (part === 'maneLength') return 'mane'
    if (part === 'ridgeHeight') return 'ridge'
    if (part === 'wingSpan') return 'wing'
    if (part === 'chest') return 'chest'
    let best = 0
    for (let k = 1; k < 4; k++) if (skinWeight.getComponent(i, k) > skinWeight.getComponent(i, best)) best = k
    const bone = mesh.skeleton.bones[skinIndex.getComponent(i, best)].name
    if (/^(hand|toes)/.test(bone)) return 'foot'
    if (/^(thigh|shin|hock)/.test(bone)) return 'thighs'
    if (part === 'muscle') return 'forearms'
    if (bone.startsWith('neck')) return 'neck'
    if (bone.startsWith('tail')) return 'tip'
    return null
  })
}

export function bind({ mesh, profile }) {
  const hits = hitMap(mesh, profile)
  // This one binding owns all six libraries, the skeleton and the muscle
  // layers. The stage handles whole-dragon size on a separate wrapper.
  const core = bindFinishedFeet(mesh, profile)
  core.apply({ flex: 0 })
  let last = neutral
  let classic = defaults(adult)
  const snapshot = () => ({ version: apiVersion, profile: adult, values: { ...classic } })
  function applyShape(v) {
    const wingChanged = last.wing !== v.wing
    const footChanged =
      last.foot !== v.foot || last.footSize !== v.footSize || last.clawLength !== v.clawLength
    if (wingChanged) core.selectWing(v.wing)
    if (
      last.wingLength !== v.wingLength ||
      last.wingWidth !== v.wingWidth ||
      last.wingFold !== v.wingFold ||
      last.wingSpan !== v.wingSpan
    )
      core.fitWing({ length: v.wingLength, width: v.wingWidth, wingFold: v.wingFold, wingSpan: v.wingSpan })
    if (last.horn !== v.horn || last.hornLength !== v.hornLength || last.hornSpread !== v.hornSpread)
      core.horns.load({ version: 1, id: v.horn, length: v.hornLength, spread: v.hornSpread })
    if (last.mane !== v.mane || last.maneLength !== v.maneLength || last.maneVolume !== v.maneVolume)
      core.mane.load({ version: 1, id: v.mane, length: v.maneLength, volume: v.maneVolume })
    if (last.ridge !== v.ridge || last.ridgeHeight !== v.ridgeHeight || last.ridgeWidth !== v.ridgeWidth)
      core.ridge.load({ version: 1, id: v.ridge, height: v.ridgeHeight, width: v.ridgeWidth })
    if (last.tip !== v.tip || last.tipLength !== v.tipLength || last.tipWidth !== v.tipWidth)
      core.tip.load({ version: 1, id: v.tip, length: v.tipLength, width: v.tipWidth })
    if (footChanged) core.feet.load({ version: 1, id: v.foot, size: v.footSize, claw: v.clawLength })
    // A wing swap also recreates the feet. Refresh the neighbouring
    // calf normals after the feet have been put back on the new mesh.
    if (wingChanged || footChanged || muscles.some((k) => last[k] !== v[k]))
      core.apply(Object.fromEntries(muscles.map((k) => [k, v[k]])))
    last = { ...v }
  }
  return {
    core,
    snapshot,
    applyShape,
    // Normally the stage sends zeros for every replaced key. A direct
    // classic patch can still be replayed and read back through snapshot.
    apply(patch) {
      const next = validateRecipe({ ...snapshot(), values: { ...classic, ...patch } }).values
      if (replaces.some((k) => next[k] !== classic[k])) applyShape({ ...last, ...adopt(next) })
      classic = next
      return snapshot()
    },
    beforePose: core.beforePose,
    afterPose: core.afterPose,
    dispose: core.dispose,
    controlAt(i) {
      if (!Number.isInteger(i) || i < 0 || i >= mesh.geometry.attributes.position.count) return null
      return i < hits.length ? hits[i] : 'wing'
    },
  }
}

export function attachShape({ controller }) {
  return {
    apply: controller.applyShape,
    controlAt: controller.controlAt,
    limited: () => controller.core.snapshot().limited,
  }
}
