import { profiles } from '../dragon-creator-model/index.mjs'

// What can be changed, in the owner's words. The model decides which controls
// exist. This file only names them and puts them in a category. A control the
// page has never heard of still gets a working slider under "Mer".
export const ages = {
  baby: { name: 'Baby', long: 'Baby' },
  young: { name: 'Ung', long: 'Ung' },
  adult: { name: 'Voksen', long: 'Voksen' },
  'adult-parts': { name: 'Voksen med deler', long: 'Voksen med deler' },
}
export const categories = [
  { id: 'all', name: 'Hele' },
  { id: 'body', name: 'Kropp' },
  { id: 'head', name: 'Hode' },
  { id: 'leg', name: 'Bein' },
  { id: 'wing', name: 'Vinger' },
  { id: 'tail', name: 'Hale' },
  { id: 'horn', name: 'Horn' },
  { id: 'mane', name: 'Manke' },
  { id: 'ridge', name: 'Rygg' },
  { id: 'material', name: 'Materiale' },
  { id: 'pattern', name: 'Mønster' },
  { id: 'effect', name: 'Effekter' },
  { id: 'more', name: 'Mer' },
]
const range = { type: 'range', min: -1, max: 1, neutral: 0 }
const words = {
  size: { category: 'all', name: 'Størrelse', low: 'Liten', high: 'Stor', more: 'Større', less: 'Mindre' },
  chest: {
    category: 'body',
    name: 'Bryst',
    low: 'Smalt',
    high: 'Bredt',
    more: 'Bredere bryst',
    less: 'Smalere bryst',
  },
  muscle: {
    category: 'leg',
    name: 'Muskler',
    low: 'Slanke',
    high: 'Sterke',
    more: 'Sterkere bein',
    less: 'Slankere bein',
  },
  wingSpan: {
    category: 'wing',
    name: 'Vingespenn',
    low: 'Kort',
    high: 'Langt',
    more: 'Lengre vinger',
    less: 'Kortere vinger',
  },
  wingFold: {
    category: 'wing',
    name: 'Vingestilling',
    low: 'Åpen',
    high: 'Inntil',
    more: 'Vinger tettere inntil',
    less: 'Mer åpne vinger',
  },
  barbLength: {
    category: 'tail',
    name: 'Halespiss',
    low: 'Kort',
    high: 'Lang',
    more: 'Lengre halespiss',
    less: 'Kortere halespiss',
  },
  hornLength: {
    category: 'horn',
    name: 'Hornlengde',
    low: 'Korte',
    high: 'Lange',
    more: 'Lengre horn',
    less: 'Kortere horn',
  },
  hornWidth: {
    category: 'horn',
    name: 'Spredning',
    low: 'Tett',
    high: 'Bredt',
    more: 'Bredere horn',
    less: 'Tettere horn',
  },
  maneLength: {
    category: 'mane',
    name: 'Mankelengde',
    low: 'Kort',
    high: 'Lang',
    more: 'Lengre manke',
    less: 'Kortere manke',
  },
  ridgeHeight: {
    category: 'ridge',
    name: 'Rygghøyde',
    low: 'Lav',
    high: 'Høy',
    more: 'Høyere rygg',
    less: 'Lavere rygg',
  },
}
const readable = (id) => {
  const text = id.replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase()
  return text[0].toUpperCase() + text.slice(1)
}

/**
 * Extra modules such as muscles, wing pairs or patterns. The whole agreement
 * is in MODEL_REQUESTS.md. They are kept sorted, so nothing depends on which
 * one was registered first.
 */
const modules = new Map()
const hundredth = (n) => Number.isFinite(n) && Math.abs(Math.round(n * 100) - n * 100) < 1e-9
const range2 = (f) =>
  [f.min, f.max, f.neutral].every(hundredth) &&
  f.min < f.max &&
  f.max - f.min <= 2.55 &&
  f.neutral >= f.min &&
  f.neutral <= f.max
const choice = (f) =>
  f.options?.length > 1 &&
  f.options.length < 256 &&
  new Set(f.options.map((o) => o.id)).size === f.options.length &&
  f.options.every((o) => typeof o.id === 'string' && o.name) &&
  f.options.some((o) => o.id === f.neutral)
const kinds = { range: range2, choice, toggle: (f) => typeof f.neutral === 'boolean' }
export function register(module) {
  if (
    !/^[a-z][a-z-]{0,23}$/.test(module?.id ?? '') ||
    !Number.isInteger(module.version) ||
    module.version < 1 ||
    module.version > 255 ||
    modules.has(module.id) ||
    typeof module.supports !== 'function' ||
    typeof module.attach !== 'function' ||
    !module.features?.length
  )
    throw new TypeError('Ukjent eller dobbel modul')
  const ids = new Set()
  for (const f of module.features) {
    if (!/^[a-z]\w{0,31}$/i.test(f.id ?? '') || ids.has(f.id) || !kinds[f.type]?.(f) || !f.name)
      throw new TypeError(`Ugyldig egenskap: ${f.id}`)
    if (!categories.some((c) => c.id === f.category)) throw new TypeError(`Ukjent kategori: ${f.id}`)
    ids.add(f.id)
  }
  modules.set(module.id, module)
  return () => modules.delete(module.id)
}
/** A module that fails is taken out, so the dragon itself always works. */
export function retire(id, error) {
  if (modules.delete(id)) console.error(`Dragon Creator: ${id}`, error)
}
export function modulesFor(profile) {
  const out = []
  for (const m of [...modules.values()].sort((a, b) => (a.id < b.id ? -1 : 1)))
    try {
      if (m.supports(profile)) out.push(m)
    } catch (e) {
      retire(m.id, e)
    }
  return out
}
export const moduleOf = (id) => modules.get(id)
/** Every feature of one age, in the order of the categories. */
export function featuresOf(age) {
  const profile = profiles.find((p) => p.id === age)
  if (!profile) return []
  const added = modulesFor(profile)
  // A module that takes over a control brings its own instead.
  const gone = new Set(added.flatMap((m) => m.replaces ?? []))
  const own = ['size', ...profile.controls.filter((id) => !gone.has(id))].map((id) => ({
    ...range,
    category: 'more',
    name: readable(id),
    low: 'Mindre',
    high: 'Mer',
    ...words[id],
    id,
  }))
  const extra = added.flatMap((m) =>
    m.features.map((f) => ({ ...f, id: `${m.id}/${f.id}`, module: m.id, key: f.id })),
  )
  const place = (f) => categories.findIndex((c) => c.id === f.category)
  return [...own, ...extra].sort((a, b) => place(a) - place(b))
}
export const featureOf = (age, id) => featuresOf(age).find((f) => f.id === id)
/** Only categories with something to change. An empty promise is never shown. */
export function categoriesFor(age) {
  const all = featuresOf(age)
  return categories
    .map((c) => ({ ...c, features: all.filter((f) => f.category === c.id) }))
    .filter((c) => c.features.length)
}
/** The category behind a control the model reports for a touched point. */
export const categoryOf = (control) => (control ? (words[control]?.category ?? 'more') : null)

export const clips = {
  idle: 'Hvile',
  walk: 'Gå',
  curious: 'Nysgjerrig',
  startle: 'Skvette',
  bite: 'Bite',
  flap: 'Vingeslag',
  takeoff: 'Ta av',
  hover: 'Sveve',
  flight: 'Fly',
  glide: 'Gli',
  landing: 'Lande',
}
// Take-off ends where landing starts, and the other way round.
export const follows = { takeoff: 'landing', landing: 'takeoff' }

/** A change in words, for a caption. */
export function inWords(f, from, to) {
  if (f.type !== 'range' || f.id === 'size') return `${f.name}: ${show(f, to)}`
  return (to > from ? f.more : f.less) ?? `${f.name} ${show(f, to)}`
}
export function show(f, v) {
  if (f.type === 'choice') return f.options.find((o) => o.id === v)?.name ?? '?'
  if (f.type === 'toggle') return v ? 'På' : 'Av'
  if (f.id === 'size') return `${Math.round(100 + v * 20)} %`
  const n = Math.round(v * 100)
  return n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0'
}
