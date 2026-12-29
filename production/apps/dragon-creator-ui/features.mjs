import { profiles } from '../dragon-creator-model/index.mjs'

// What can be changed, in the owner's words. The model decides which controls
// exist. This file only names them and puts them in a category. A control the
// page has never heard of still gets a working slider under "Mer".
export const ages = {
  baby: { name: 'Baby', long: 'Baby' },
  young: { name: 'Ung', long: 'Ung' },
  adult: { name: 'Voksen', long: 'Voksen' },
  'adult-parts': { name: 'Voksen med deler', long: 'Voksen med deler' },
  'wyvern-baby': { name: 'Wyvern · Baby', long: 'Wyvern · Baby' },
  'wyvern-young': { name: 'Wyvern · Ung', long: 'Wyvern · Ung' },
  'wyvern-adult': { name: 'Wyvern · Voksen', long: 'Wyvern · Voksen' },
  'serpent-baby': { name: 'Serpent · Baby', long: 'Serpent · Baby' },
  'serpent-young': { name: 'Serpent · Ung', long: 'Serpent · Ung' },
  'serpent-adult': { name: 'Serpent · Voksen', long: 'Serpent · Voksen' },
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
// Lists per age. They are asked for many times a second while a finger drags.
const lists = new Map()
let edition = 0
/** Goes up each time a module comes or goes. */
export const editionNow = () => edition
const renew = () => {
  edition++
  lists.clear()
}
const word = /^[a-z]\w{0,31}$/i
const label = /^[a-z][a-z0-9-]{0,31}$/
export const isColour = (v) => typeof v === 'string' && /^#[0-9a-f]{6}$/.test(v)
const hundredth = (n) => Number.isFinite(n) && Math.abs(Math.round(n * 100) - n * 100) < 1e-9
const kinds = {
  range: (f) =>
    [f.min, f.max, f.neutral].every(hundredth) &&
    f.min < f.max &&
    f.max - f.min <= 100 &&
    f.neutral >= f.min &&
    f.neutral <= f.max,
  // As many as the library has. New ones are added at the end.
  choice: (f) =>
    f.options?.length > 1 &&
    new Set(f.options.map((o) => o.id)).size === f.options.length &&
    f.options.every(
      (o) =>
        typeof o.id === 'string' && o.id && o.id.length <= 64 && o.name && (o.colors ?? []).every(isColour),
    ) &&
    f.options.some((o) => o.id === f.neutral),
  toggle: (f) => typeof f.neutral === 'boolean',
  color: (f) => isColour(f.neutral) && (f.swatches ?? []).every(isColour),
}
export function fits(f, v) {
  if (f.type === 'choice') return f.options.some((o) => o.id === v)
  if (f.type === 'toggle') return typeof v === 'boolean'
  if (f.type === 'color') return isColour(v)
  return Number.isFinite(v) && v >= f.min && v <= f.max
}
export const tidy = (f, v) =>
  f.type === 'range' ? Math.round(Math.min(f.max, Math.max(f.min, v)) * 100) / 100 || 0 : v

/**
 * What a module makes of the classic values it takes over. `set` names the
 * features those values decide. A control with the same name moves straight over.
 */
function translate(m, classic) {
  const taken = (m.replaces ?? []).filter((k) => k in classic)
  const old = Object.fromEntries(taken.map((k) => [k, classic[k]]))
  const said = m.adopt ? (m.adopt({ ...old }) ?? {}) : old
  const set = []
  const values = {}
  for (const f of m.features) {
    const v = Object.hasOwn(said, f.id) ? said[f.id] : undefined
    const fine = f.type === 'range' ? Number.isFinite(v) : fits(f, v)
    values[f.id] = fine ? tidy(f, v) : f.neutral
    if (fine) set.push(f.id)
  }
  return { values, set }
}
/** The starting values of a module on a dragon that has never used it. */
export function adopted(id, classic) {
  const m = modules.get(id)
  try {
    return translate(m, classic)
  } catch (e) {
    console.error(`Dragon Creator: ${id}`, e)
    return { values: Object.fromEntries(m.features.map((f) => [f.id, f.neutral])), set: [] }
  }
}
/** Refuses a takeover that would lose what the owner has already shaped. */
function carries(m) {
  const zero = Object.fromEntries((m.replaces ?? []).map((k) => [k, 0]))
  const text = (classic) => JSON.stringify(translate(m, classic).values)
  const plain = JSON.stringify(Object.fromEntries(m.features.map((f) => [f.id, f.neutral])))
  if (text(zero) !== plain) throw new TypeError('adopt må gi nøytrale verdier for en urørt drage')
  for (const k of Object.keys(zero))
    for (const v of [-1, 1])
      if (text({ ...zero, [k]: v }) === plain) throw new TypeError(`Verdien i ${k} går tapt. Bruk adopt.`)
}
export function register(module) {
  if (
    !label.test(module?.id ?? '') ||
    !Number.isInteger(module.version) ||
    module.version < 1 ||
    modules.has(module.id) ||
    typeof module.supports !== 'function' ||
    typeof module.attach !== 'function' ||
    !module.features?.length
  )
    throw new TypeError('Ukjent eller dobbel modul')
  const ids = new Set()
  for (const f of module.features) {
    if (!word.test(f.id ?? '') || ids.has(f.id) || !kinds[f.type]?.(f) || !f.name)
      throw new TypeError(`Ugyldig egenskap: ${f.id}`)
    if (!label.test(f.category ?? '') || f.category === 'size')
      throw new TypeError(`Ukjent kategori: ${f.id}`)
    ids.add(f.id)
  }
  for (const c of module.categories ?? [])
    if (!label.test(c.id ?? '') || c.id === 'size' || !c.name) throw new TypeError(`Ukjent kategori: ${c.id}`)
  for (const f of module.files ?? [])
    if (!label.test(f.id ?? '') || !f.name || !/^[0-9a-f]{64}$/.test(f.sha256 ?? ''))
      throw new TypeError(`Ugyldig fil: ${f.id}`)
  if ((module.hides ?? []).some((k) => !words[k] || k === 'size' || module.replaces?.includes(k)))
    throw new TypeError('hides gjelder bare klassiske kontroller modulen ikke erstatter')
  carries(module)
  for (const p of profiles) {
    const takes = (m) => new Set([...(m.replaces ?? []), ...(m.hides ?? [])])
    let here = false
    try {
      here = module.supports(p)
    } catch {}
    const mine = takes(module)
    const twice =
      here &&
      modulesFor(p)
        .flatMap((m) => [...takes(m)])
        .find((k) => mine.has(k))
    if (twice) throw new TypeError(`${twice} er allerede tatt over av en annen modul`)
  }
  modules.set(module.id, module)
  renew()
  return () => {
    renew()
    return modules.delete(module.id)
  }
}
/** A module that fails is taken out, so the dragon itself always works. */
export function retire(id, error) {
  renew()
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
/** Extra files the modules want, such as patterns. Each is known by its content. */
export const moduleFiles = (profile) =>
  (profile ? modulesFor(profile) : [...modules.values()]).flatMap((m) =>
    (m.files ?? []).map((f) => ({ ...f, id: `${m.id}/${f.id}`, module: m.id })),
  )

/** The fixed categories, and those the modules bring, each in its place. */
function placesFor(added) {
  const out = [...categories]
  const put = (c, after) => {
    if (out.some((x) => x.id === c.id)) return
    const at = out.findIndex((x) => x.id === after)
    out.splice(at < 0 ? out.length - 1 : at + 1, 0, c)
  }
  for (const m of added) for (const { after, ...c } of m.categories ?? []) put(c, after)
  // A category nobody has named still gets a place.
  for (const m of added) for (const f of m.features) put({ id: f.category, name: readable(f.category) })
  return out
}
function listOf(age) {
  if (lists.has(age)) return lists.get(age)
  const profile = profiles.find((p) => p.id === age)
  if (!profile) return { features: [], places: categories, byId: new Map() }
  const added = modulesFor(profile)
  // A module that takes over a control brings its own instead.
  // One that has no effect with it is hidden, and its value kept.
  const gone = new Set(added.flatMap((m) => [...(m.replaces ?? []), ...(m.hides ?? [])]))
  const own = ['size', ...profile.controls.filter((id) => !gone.has(id))].map((id) => ({
    ...range,
    category: 'more',
    name: readable(id),
    low: 'Mindre',
    high: 'Mer',
    ...words[id],
    id,
    trait: id,
  }))
  const extra = added.flatMap((m) =>
    m.features.map((f) => {
      const id = `${m.id}/${f.id}`
      // The same trait as in an age that still has the classic control.
      const trait = f.type === 'range' && m.replaces?.includes(f.id) && !m.adopt ? f.id : id
      return { low: 'Mindre', high: 'Mer', ...f, id, trait, module: m.id, key: f.id }
    }),
  )
  const places = placesFor(added)
  const place = (f) => places.findIndex((c) => c.id === f.category)
  // Which pair comes before how long it is.
  const pair = (f) => (f.module && f.type === 'choice' ? 1 : 0)
  const features = [...own, ...extra].sort((a, b) => place(a) - place(b) || pair(b) - pair(a))
  const found = { features, places, byId: new Map(features.map((f) => [f.id, f])) }
  lists.set(age, found)
  return found
}
/** Every feature of one age, in the order of the categories. The list is shared: do not change it. */
export const featuresOf = (age) => listOf(age).features
export const featureOf = (age, id) => listOf(age).byId.get(id)
export const placesOf = (age) => listOf(age).places
/** Only categories with something to change. An empty promise is never shown. */
export function categoriesFor(age) {
  const all = featuresOf(age)
  return placesOf(age)
    .map((c) => ({ ...c, features: all.filter((f) => f.category === c.id) }))
    .filter((c) => c.features.length)
}
/** The category behind a control the model reports for a touched point. */
export const categoryOf = (control) => (control ? (words[control]?.category ?? 'more') : null)
/** The same for an answer from a module: a control, one of its own features or a category. */
export const placeOf = (age, name, module) =>
  featureOf(age, `${module}/${name}`)?.category ??
  words[name]?.category ??
  (placesOf(age).some((c) => c.id === name) ? name : null)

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
export const serpentClips = {
  idle: 'Hvile',
  walk: 'Åle',
  curious: 'Nysgjerrig',
  startle: 'Skvette',
  bite: 'Bite',
  flare: 'Vis krage',
  tail: 'Haleslag',
  rise: 'Stige',
  swim: 'Svømme',
  settle: 'Senke seg',
  sleep: 'Sove',
}
// Flight and swimming transitions must each return to their own starting pose.
export const follows = { takeoff: 'landing', landing: 'takeoff', rise: 'settle', settle: 'rise' }

/** A change in words, for a caption. */
export function inWords(f, from, to) {
  if (f.type === 'color') return `${f.name}: ny`
  if (f.type !== 'range' || f.id === 'size') return `${f.name}: ${show(f, to)}`
  return (to > from ? f.more : f.less) ?? `${f.name} ${show(f, to)}`
}
export function show(f, v) {
  if (f.type === 'choice') return f.options.find((o) => o.id === v)?.name ?? '?'
  if (f.type === 'toggle') return v ? 'På' : 'Av'
  // A whole module that this page cannot read is told in words.
  if (f.type === 'color' || f.type === 'closed') return v
  if (f.id === 'size') return `${Math.round(100 + v * 20)} %`
  const n = Math.round(v * 100)
  return n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0'
}
