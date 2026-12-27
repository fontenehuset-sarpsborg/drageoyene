import { presets as base } from '../classic-muscles/index.mjs'

function extend(v) {
  return Object.freeze({
    ...v,
    neck: 0.6 * v.chest + 0.4 * v.shoulders,
    back: 0.45 * v.chest + 0.55 * v.shoulders,
  })
}
export const presets = Object.freeze({
  agile: extend(base.agile),
  balanced: extend(base.balanced),
  heavy: extend(base.heavy),
})
export const regions = Object.freeze(['chest', 'shoulders', 'neck', 'back', 'forearms', 'thighs'])
export function shapeAt(t) {
  if (!Number.isFinite(t) || Math.abs(t) > 1) throw new RangeError('Bad profile position')
  if (t === 0) return presets.balanced
  const target = t < 0 ? presets.agile : presets.heavy
  const result = { ...target }
  for (const key of regions) result[key] *= Math.abs(t)
  return Object.freeze(result)
}
// Keep the user's targets intact. Undo the restriction automatically when
// the neighbouring section comes back within range.
export function resolve(patch, previous = presets.balanced) {
  if (!patch || typeof patch !== 'object' || Array.isArray(patch))
    throw new TypeError('Expected shape controls')
  const requested = { ...previous }
  for (const [key, v] of Object.entries(patch)) {
    if (
      !Object.hasOwn(presets.balanced, key) ||
      !Number.isFinite(v) ||
      v > 1 ||
      v < (key === 'flex' ? 0 : -1)
    )
      throw new RangeError('Bad shape setting')
    requested[key] = v
  }
  const values = { ...requested }
  function soften(key, ref, gap, strength) {
    const d = requested[key] - ref
    values[key] -= Math.sign(d) * Math.max(0, Math.abs(d) - gap) * strength
  }
  // Limit the shoulder/chest gap to one before sending it to the v2 controller.
  soften('chest', requested.shoulders, 1, 0.5)
  soften('shoulders', requested.chest, 1, 0.5)
  soften('neck', 0.6 * values.chest + 0.4 * values.shoulders, 1, 0.78)
  soften('back', 0.45 * values.chest + 0.55 * values.shoulders, 1, 0.76)
  soften('forearms', values.shoulders, 1, 0.74)
  soften('thighs', values.back, 1, 0.65)
  // In flight the collar can pinch even when the three controls agree.
  // Soften the paired load first, then the fold between the head and shoulder.
  // Thresholds include all three original builds with their full motion.
  const pair = (values.chest + values.shoulders) / 2
  const excess = 0.97 * Math.sign(pair) * Math.max(0, Math.abs(pair) - 0.79)
  values.chest -= excess
  values.shoulders -= excess
  const collar = (values.chest + values.shoulders + 2 * values.neck) / 4
  values.neck -= 1.96 * (Math.max(0, collar - 0.782) - Math.max(0, -collar - 0.779))
  const limited = regions.filter((k) => Math.abs(values[k] - requested[k]) > 1e-8)
  return Object.freeze({
    requested: Object.freeze(requested),
    values: Object.freeze(values),
    limited: Object.freeze(limited),
  })
}
