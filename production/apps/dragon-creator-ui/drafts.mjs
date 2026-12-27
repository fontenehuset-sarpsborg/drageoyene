import { defaults, profiles, uniformScale, validateRecipe } from '../dragon-creator-model/index.mjs'
import { featureOf, featuresOf, moduleOf } from './features.mjs'

// Settings only. Nothing here knows about meshes, pictures or approvals.
export const limits = { name: 40, file: 65_536, history: 100 }
const kind = 'dragon-creator-draft'

export const plain = (x) => !!x && typeof x === 'object' && !Array.isArray(x)
export const only = (x, keys) =>
  plain(x) && Object.keys(x).length === keys.length && keys.every((k) => Object.hasOwn(x, k))

export const fresh = (profile) => ({ size: 0, recipe: { version: 1, profile, values: defaults(profile) } })
export const ageOf = (draft) => draft.recipe.profile

export function fits(f, v) {
  if (f.type === 'choice') return f.options.some((o) => o.id === v)
  if (f.type === 'toggle') return typeof v === 'boolean'
  return Number.isFinite(v) && v >= f.min && v <= f.max
}
const tidy = (f, v) =>
  f.type === 'range' ? Math.round(Math.min(f.max, Math.max(f.min, v)) * 100) / 100 || 0 : v

/** Returns a clean copy in a fixed key order, or throws. */
export function checkDraft(draft) {
  const keys = ['size', 'recipe', ...(plain(draft) && Object.hasOwn(draft, 'extras') ? ['extras'] : [])]
  if (!only(draft, keys) || !only(draft.recipe, ['version', 'profile', 'values']))
    throw new TypeError('Ukjent innhold i utkastet.')
  uniformScale(draft.size)
  const out = { size: draft.size, recipe: validateRecipe(draft.recipe) }
  const extras = {}
  if (draft.extras !== undefined) {
    if (!plain(draft.extras)) throw new TypeError('Ukjent innhold i utkastet.')
    const known = featuresOf(ageOf(draft))
    for (const id of Object.keys(draft.extras).toSorted()) {
      const data = draft.extras[id]
      const mine = known.filter((f) => f.module === id)
      if (!mine.length || !only(data, ['version', 'values']) || data.version !== moduleOf(id).version)
        throw new TypeError('Utkastet bruker en del denne siden ikke har.')
      if (
        !only(
          data.values,
          mine.map((f) => f.key),
        )
      )
        throw new TypeError('Ukjent innhold i utkastet.')
      for (const f of mine) if (!fits(f, data.values[f.key])) throw new RangeError(`Ugyldig verdi: ${f.id}`)
      // Untouched modules are left out, so plain drafts stay readable in 1.0.
      if (mine.some((f) => data.values[f.key] !== f.neutral))
        extras[id] = {
          version: data.version,
          values: Object.fromEntries(mine.map((f) => [f.key, data.values[f.key]])),
        }
    }
  }
  if (Object.keys(extras).length) out.extras = extras
  return out
}
export const same = (a, b) => JSON.stringify(checkDraft(a)) === JSON.stringify(checkDraft(b))

export function read(draft, id) {
  if (id === 'size') return draft.size
  if (Object.hasOwn(draft.recipe.values, id)) return draft.recipe.values[id]
  const f = featureOf(ageOf(draft), id)
  return draft.extras?.[f?.module]?.values[f.key] ?? f?.neutral
}
/** One flat patch over every kind of feature. Unknown names are refused. */
export function change(draft, patch) {
  const next = checkDraft(draft)
  for (const [id, v] of Object.entries(patch)) {
    const f = featureOf(ageOf(draft), id)
    if (!f) throw new RangeError(`Ukjent valg: ${id}`)
    if (f.type === 'range' ? !Number.isFinite(v) : !fits(f, v)) throw new RangeError(`Ugyldig verdi: ${id}`)
    const clean = tidy(f, v)
    if (id === 'size') next.size = clean
    else if (!f.module) next.recipe.values[id] = clean
    else {
      next.extras ??= {}
      next.extras[f.module] ??= {
        version: moduleOf(f.module).version,
        values: Object.fromEntries(
          featuresOf(ageOf(draft))
            .filter((x) => x.module === f.module)
            .map((x) => [x.key, x.neutral]),
        ),
      }
      next.extras[f.module].values[f.key] = clean
    }
  }
  return checkDraft(next)
}
export const neutral = (f, v) => v === f.neutral

/** Features where two drafts differ, or that only one of them has. */
export function compare(a, b) {
  const [fa, fb] = [featuresOf(ageOf(a)), featuresOf(ageOf(b))]
  const ids = [...fa, ...fb.filter((f) => !fa.some((x) => x.id === f.id))]
  return ids
    .map((f) => {
      const [inA, inB] = [fa, fb].map((list) => list.some((x) => x.id === f.id))
      return { feature: f, a: inA ? read(a, f.id) : null, b: inB ? read(b, f.id) : null, shared: inA && inB }
    })
    .filter((d) => d.a !== d.b)
}
/** Copies chosen features. What the other age cannot do is left alone. */
export function copyTo(target, source, ids) {
  const both = compare(target, source).filter((d) => d.shared && ids.includes(d.feature.id))
  return change(target, Object.fromEntries(both.map((d) => [d.feature.id, d.b])))
}

const shapes = {
  original: {},
  agile: {
    muscle: -1,
    chest: -0.9,
    wingSpan: 1,
    wingFold: 0.35,
    hornLength: 0.6,
    hornWidth: -0.6,
    maneLength: -0.4,
    ridgeHeight: -0.5,
    barbLength: 0.8,
  },
  strong: {
    muscle: 1,
    chest: 1,
    wingSpan: 0.3,
    wingFold: -0.4,
    hornLength: 0.6,
    hornWidth: 0.8,
    maneLength: 0.6,
    ridgeHeight: 0.9,
    barbLength: 0.5,
  },
}
export const starts = [
  ['original', 'Original'],
  ['agile', 'Smidig'],
  ['strong', 'Kraftig'],
]
/** A starting point sets the shape. Size, material and pattern stay. */
export function startFrom(draft, id) {
  const values = defaults(ageOf(draft))
  for (const k of Object.keys(values)) values[k] = shapes[id][k] ?? 0
  return change(draft, values)
}
/** The starting point a draft stands on right now, if any. */
export const startOf = (draft) => starts.find(([id]) => same(startFrom(draft, id), draft))?.[0] ?? null

/** One undo line per age. A commit is one finished movement. */
export function createHistory(draft) {
  let now = checkDraft(draft)
  let past = []
  let future = []
  const move = (from, to) => {
    if (!from.length) return null
    to.push(now)
    now = from.pop()
    return checkDraft(now)
  }
  return {
    get current() {
      return checkDraft(now)
    },
    get depth() {
      return past.length
    },
    get canUndo() {
      return past.length > 0
    },
    get canRedo() {
      return future.length > 0
    },
    commit(next) {
      const clean = checkDraft(next)
      if (ageOf(clean) !== ageOf(now)) throw new RangeError('Utkastet hører til en annen alder.')
      if (same(clean, now)) return false
      past = [...past, now].slice(-limits.history)
      future = []
      now = clean
      return true
    },
    undo: () => move(past, future),
    redo: () => move(future, past),
  }
}

export function cleanName(text, max = limits.name) {
  const name = String(text ?? '')
    .normalize('NFC')
    .replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  return Array.from(name).slice(0, max).join('').trim()
}
/** Drafts without extra modules keep the 1.0 file, so both versions can read them. */
export function exportDraft(name, draft) {
  const clean = checkDraft(draft)
  return JSON.stringify(
    { kind, version: clean.extras ? 2 : 1, status: 'utkast', name: cleanName(name) || 'Uten navn', ...clean },
    null,
    2,
  )
}

/** Strict on purpose. A file can never bring an approval or hidden extras. */
export function importDraft(text) {
  if (typeof text !== 'string' || text.length > limits.file) throw new TypeError('Filen er for stor.')
  let data
  try {
    data = JSON.parse(text)
  } catch {
    throw new TypeError('Filen er ikke et lesbart utkast.')
  }
  if (!plain(data) || data.kind !== kind) throw new TypeError('Dette er ikke et utkast fra Dragon Creator.')
  if (data.version !== 1 && data.version !== 2) throw new TypeError('Utkastet er laget i en annen versjon.')
  const keys = [
    'kind',
    'version',
    'status',
    'name',
    'size',
    'recipe',
    ...(data.version === 2 ? ['extras'] : []),
  ]
  if (!only(data, keys) || data.status !== 'utkast') throw new TypeError('Filen har ukjent innhold.')
  const name = typeof data.name === 'string' && cleanName(data.name)
  if (!name) throw new TypeError('Utkastet mangler navn.')
  if (!profiles.some((p) => p.id === data.recipe?.profile))
    throw new TypeError('Utkastet gjelder en ukjent drage.')
  const { size, recipe, extras } = data
  try {
    return { name, draft: checkDraft(data.version === 2 ? { size, recipe, extras } : { size, recipe }) }
  } catch {
    throw new TypeError('Utkastet har ugyldige verdier.')
  }
}
