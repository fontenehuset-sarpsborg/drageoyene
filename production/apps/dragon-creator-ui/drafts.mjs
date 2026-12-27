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

// Settings for a module this page lacks, or has in another version. They are
// carried along untouched, so nothing is lost while the module is away.
const parcel = (id, data) =>
  /^[a-z][a-z-]{0,23}$/.test(id) &&
  only(data, ['version', 'values']) &&
  Number.isInteger(data.version) &&
  plain(data.values) &&
  Object.keys(data.values).length <= 64 &&
  Object.entries(data.values).every(
    ([k, v]) =>
      /^[a-z]\w{0,31}$/i.test(k) &&
      (typeof v === 'boolean' || Number.isFinite(v) || (typeof v === 'string' && v.length <= 64)),
  )
const sorted = (o) =>
  Object.fromEntries(
    Object.keys(o)
      .toSorted()
      .map((k) => [k, o[k]]),
  )
const sound = (values, mine) =>
  only(
    values,
    mine.map((f) => f.key),
  ) && mine.every((f) => fits(f, values[f.key]))
/** The values of one module, brought up to its present version. null: not readable here. */
function unpack(id, data, mine) {
  const m = moduleOf(id)
  let { version, values } = data
  if (!m || !mine.length) return null
  if (version < m.version && m.migrate) {
    try {
      values = m.migrate(structuredClone(values), version)
      version = m.version
    } catch {
      return null
    }
  }
  if (version !== m.version || !sound(values, mine)) return null
  return Object.fromEntries(mine.map((f) => [f.key, tidy(f, values[f.key])]))
}
/**
 * Returns a clean copy in a fixed key order, or throws. strict: also refuses
 * settings for a module that is not here.
 */
export function checkDraft(draft, strict = false) {
  const keys = ['size', 'recipe', ...(plain(draft) && Object.hasOwn(draft, 'extras') ? ['extras'] : [])]
  if (!only(draft, keys) || !only(draft.recipe, ['version', 'profile', 'values']))
    throw new TypeError('Ukjent innhold i utkastet.')
  uniformScale(draft.size)
  const recipe = validateRecipe(draft.recipe)
  // Hundredths everywhere, so a code or a file gives back exactly the same dragon.
  for (const k of Object.keys(recipe.values)) recipe.values[k] = Math.round(recipe.values[k] * 100) / 100 || 0
  const out = { size: Math.round(draft.size * 100) / 100 || 0, recipe }
  if (draft.extras === undefined) return out
  if (!plain(draft.extras)) throw new TypeError('Ukjent innhold i utkastet.')
  const extras = {}
  const known = featuresOf(ageOf(draft))
  for (const id of Object.keys(draft.extras).toSorted()) {
    const data = draft.extras[id]
    if (!parcel(id, data)) throw new TypeError('Ukjent innhold i utkastet.')
    const mine = known.filter((f) => f.module === id)
    const values = unpack(id, data, mine)
    if (!values) {
      if (strict) throw new TypeError('Utkastet bruker en del denne siden ikke har.')
      extras[id] = { version: data.version, values: sorted(data.values) }
    }
    // Untouched modules are left out, so plain drafts stay readable in 1.0.
    else if (mine.some((f) => values[f.key] !== f.neutral))
      extras[id] = { version: moduleOf(id).version, values }
  }
  if (Object.keys(extras).length) out.extras = extras
  return out
}
const readable = (draft, id) => {
  const data = draft.extras?.[id]
  if (!data || data.version !== moduleOf(id)?.version) return null
  const mine = featuresOf(ageOf(draft)).filter((f) => f.module === id)
  return mine.length && sound(data.values, mine) ? data : null
}
/** Modules a draft uses that are missing here. */
export const missingIn = (draft) => Object.keys(draft.extras ?? {}).filter((id) => !readable(draft, id))
export const same = (a, b) => JSON.stringify(checkDraft(a)) === JSON.stringify(checkDraft(b))

export function read(draft, id) {
  if (id === 'size') return draft.size
  if (Object.hasOwn(draft.recipe.values, id)) return draft.recipe.values[id]
  const f = featureOf(ageOf(draft), id)
  return (f?.module && readable(draft, f.module)?.values[f.key]) ?? f?.neutral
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
      if (!readable(next, f.module))
        next.extras[f.module] = {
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
  ['agile', 'Smidig'],
  ['strong', 'Kraftig'],
]
/** A starting point sets the shape. Size, material, pattern and locked traits stay. */
export function startFrom(draft, id, locks = []) {
  const values = defaults(ageOf(draft))
  for (const k of Object.keys(values))
    if (locks.includes(k) || !featureOf(ageOf(draft), k)) delete values[k]
    else values[k] = shapes[id][k] ?? 0
  return change(draft, values)
}
/** The starting point a draft stands on right now, if any. */
export function startOf(draft, locks = []) {
  if (same(draft, fresh(ageOf(draft)))) return 'original'
  if (Object.keys(draft.recipe.values).every((k) => locks.includes(k))) return null
  return starts.find(([id]) => same(startFrom(draft, id, locks), draft))?.[0] ?? null
}
/**
 * One undo line per age. A commit is one finished movement. Each step also
 * remembers which saved dragon it belongs to.
 */
export function createHistory(draft, note = null) {
  let now = { draft: checkDraft(draft), note }
  let past = []
  let future = []
  const move = (from, to) => {
    if (!from.length) return null
    to.push(now)
    now = from.pop()
    return checkDraft(now.draft)
  }
  return {
    get current() {
      return checkDraft(now.draft)
    },
    get note() {
      return now.note
    },
    /** A dragon was opened here: from now on the steps belong to it. */
    open(id) {
      now.note = id
    },
    /** A dragon was saved: the steps that led to it, and those undone, are the same dragon. */
    name(id) {
      const was = now.note
      for (const list of [past, future])
        for (let i = list.length - 1; i >= 0 && list[i].note === was; i--) list[i].note = id
      now.note = id
    },
    get canUndo() {
      return past.length > 0
    },
    get canRedo() {
      return future.length > 0
    },
    commit(next) {
      const clean = checkDraft(next)
      if (ageOf(clean) !== ageOf(now.draft)) throw new RangeError('Utkastet hører til en annen alder.')
      if (same(clean, now.draft)) return false
      past = [...past, now].slice(-limits.history)
      future = []
      now = { draft: clean, note: now.note }
      return true
    },
    undo: () => move(past, future),
    redo: () => move(future, past),
  }
}

export function cleanName(text, max = limits.name) {
  const name = String(text ?? '')
    .normalize('NFC')
    // The joiner inside a family or a flag stays. All other hidden characters go.
    .replace(
      /(?<=\p{Extended_Pictographic}|\p{Emoji_Modifier}|\ufe0f)\u200d(?=\p{Extended_Pictographic})/gu,
      '\ue000',
    )
    .replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu, ' ')
    .replaceAll('\ue000', '\u200d')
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
    return { name, draft: checkDraft(data.version === 2 ? { size, recipe, extras } : { size, recipe }, true) }
  } catch (e) {
    if (/ikke har/.test(e.message)) throw e
    throw new TypeError('Utkastet har ugyldige verdier.')
  }
}
