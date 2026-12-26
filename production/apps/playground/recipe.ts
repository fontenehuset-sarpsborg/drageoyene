// Only author choices belong here. Camera, clip, combat state, meshes and
// filenames are session data. The rig adapter owns the meaning of each slot.
export const themes = ['fire', 'tide', 'grove', 'steam'] as const
export const looks = [...themes, 'fire-steam'] as const
export type Look = (typeof looks)[number]
export type Theme = (typeof themes)[number]
export const base = 'classic-adult-base@8'
export type Recipe = {
  version: 1
  base: typeof base
  coat: Look
  horns: Theme
  neck: Theme
  back: Theme | 'none'
  tail: Theme | 'bare'
  size: number
  intensity: number
  motion: number
  particles: number
}
export function preset(theme: Look): Recipe {
  // The hybrid is a visual recipe, not an extra combat type or a new rig.
  if (theme === 'fire-steam') return { ...preset('steam'), coat: theme, horns: 'fire', tail: 'fire' }

  return {
    version: 1,
    base,
    coat: theme,
    horns: theme,
    neck: theme,
    back: theme === 'fire' ? 'none' : theme,
    tail: theme,
    size: 1,
    intensity: 0.8,
    motion: 0.75,
    particles: 0.65,
  }
}
export const maxBytes = 4096
/** Reject incompatible versions without changing the current design. */
export function readRecipe(text: string): Recipe {
  const invalid = () => Error('Velg en gyldig Classic-oppskrift fra denne versjonen.')
  if (text.length > maxBytes) throw invalid()
  let v: unknown
  try {
    v = JSON.parse(text)
  } catch {
    throw invalid()
  }
  const example = preset('fire')
  if (
    !v ||
    typeof v !== 'object' ||
    Array.isArray(v) ||
    Object.keys(v).length !== Object.keys(example).length ||
    !Object.keys(example).every((k) => Object.hasOwn(v, k))
  )
    throw invalid()
  const r = v as Recipe
  const within = (x: number, min = 0, max = 1) => Number.isFinite(x) && x >= min && x <= max
  if (
    r.version !== 1 ||
    r.base !== base ||
    !looks.includes(r.coat) ||
    ![r.horns, r.neck].every((t) => themes.includes(t)) ||
    (r.back !== 'none' && !themes.includes(r.back)) ||
    (r.tail !== 'bare' && !themes.includes(r.tail)) ||
    !within(r.size, 0.55, 1.4) ||
    ![r.intensity, r.motion, r.particles].every((x) => within(x))
  )
    throw invalid()
  return r
}
