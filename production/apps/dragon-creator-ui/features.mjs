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
  size: { category: 'all', name: 'Størrelse', low: 'Liten', high: 'Stor' },
  chest: { category: 'body', name: 'Bryst', low: 'Smalt', high: 'Bredt' },
  muscle: { category: 'leg', name: 'Muskler', low: 'Slanke', high: 'Sterke' },
  wingSpan: { category: 'wing', name: 'Vingespenn', low: 'Kort', high: 'Langt' },
  wingFold: { category: 'wing', name: 'Vingestilling', low: 'Åpen', high: 'Inntil' },
  barbLength: { category: 'tail', name: 'Halespiss', low: 'Kort', high: 'Lang' },
  hornLength: { category: 'horn', name: 'Hornlengde', low: 'Korte', high: 'Lange' },
  hornWidth: { category: 'horn', name: 'Spredning', low: 'Tett', high: 'Bredt' },
  maneLength: { category: 'mane', name: 'Mankelengde', low: 'Kort', high: 'Lang' },
  ridgeHeight: { category: 'ridge', name: 'Rygghøyde', low: 'Lav', high: 'Høy' },
}
const readable = (id) => {
  const text = id.replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase()
  return text[0].toUpperCase() + text.slice(1)
}

/**
 * Extra modules such as wing pairs, materials or patterns. Each one is
 * { id, version, supports(profile), features: [...], attach(parts) }.
 * See MODEL_REQUESTS.md for the whole agreement.
 */
const modules = new Map()
export function register(module) {
  if (!/^[a-z][a-z-]*$/.test(module?.id ?? '') || !Number.isInteger(module.version) || modules.has(module.id))
    throw new TypeError('Ukjent eller dobbel modul')
  for (const f of module.features) {
    const fits =
      f.type === 'range'
        ? f.min < f.max && f.max - f.min <= 2.55 && f.neutral >= f.min && f.neutral <= f.max
        : f.type === 'choice'
          ? f.options?.length > 1 && f.options.some((o) => o.id === f.neutral)
          : f.type === 'toggle' && typeof f.neutral === 'boolean'
    if (!fits || !f.name || !categories.some((c) => c.id === f.category))
      throw new TypeError(`Ugyldig egenskap: ${f.id}`)
  }
  modules.set(module.id, module)
  return () => modules.delete(module.id)
}
export const modulesFor = (profile) => [...modules.values()].filter((m) => m.supports(profile))
export const moduleOf = (id) => modules.get(id)

/** Every feature of one age, in the order of the categories. */
export function featuresOf(age) {
  const profile = profiles.find((p) => p.id === age)
  if (!profile) return []
  const own = ['size', ...profile.controls].map((id) => ({
    ...range,
    category: 'more',
    name: readable(id),
    low: 'Mindre',
    high: 'Mer',
    ...words[id],
    id,
  }))
  const extra = modulesFor(profile).flatMap((m) =>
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

export function show(f, v) {
  if (f.type === 'choice') return f.options.find((o) => o.id === v)?.name ?? '?'
  if (f.type === 'toggle') return v ? 'På' : 'Av'
  if (f.id === 'size') return `${Math.round(100 + v * 20)} %`
  const n = Math.round(v * 100)
  return n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0'
}
