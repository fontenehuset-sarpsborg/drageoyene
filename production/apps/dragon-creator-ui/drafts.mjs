import { defaults, profiles, uniformScale, validateRecipe } from '../dragon-creator-model/index.mjs'
import { adopted, featureOf, featuresOf, fits, moduleOf, modulesFor, tidy } from './features.mjs'

// Settings only. Nothing here knows about meshes, pictures or approvals.
export const limits = { name: 40, file: 262_144, history: 100 }
const kind = 'dragon-creator-draft'

export const plain = (x) => !!x && typeof x === 'object' && !Array.isArray(x)
export const only = (x, keys) =>
  plain(x) && Object.keys(x).length === keys.length && keys.every((k) => Object.hasOwn(x, k))

export const fresh = (profile) => ({ size: 0, recipe: { version: 1, profile, values: defaults(profile) } })
export const ageOf = (draft) => draft.recipe.profile

// Settings for a module this page lacks, or has in another version. They are
// carried along untouched, so nothing is lost while the module is away.
const parcel = (id, data) =>
  /^[a-z][a-z0-9-]{0,31}$/.test(id) &&
  only(data, ['version', 'values']) &&
  Number.isInteger(data.version) &&
  plain(data.values) &&
  Object.keys(data.values).length <= 512 &&
  Object.entries(data.values).every(
    ([k, v]) =>
      /^[a-z]\w{0,31}$/i.test(k) &&
      (typeof v === 'boolean' || Number.isFinite(v) || (typeof v === 'string' && v.length <= 120)),
  )
const sorted = (o) =>
  Object.fromEntries(
    Object.keys(o)
      .toSorted()
      .map((k) => [k, o[k]]),
  )
const ofModule = (age, id) => featuresOf(age).filter((f) => f.module === id)
/**
 * The values of one module, brought up to its present version. A feature that is
 * newer than the dragon starts where the classic values put it, so a control
 * taken over later is carried along too. null: not readable here.
 */
function unpack(id, data, mine, classic) {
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
  if (version !== m.version || !plain(values)) return null
  // Something this page has never heard of was made in a newer one.
  const known = new Set(mine.map((f) => f.key))
  if (!Object.keys(values).every((k) => known.has(k))) return null
  const start = mine.every((f) => Object.hasOwn(values, f.key)) ? {} : adopted(id, classic).values
  const out = {}
  for (const f of mine) {
    const v = Object.hasOwn(values, f.key) ? values[f.key] : start[f.key]
    if (!fits(f, v)) return null
    out[f.key] = tidy(f, v)
  }
  return out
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
  for (const id of Object.keys(draft.extras).toSorted()) {
    const data = draft.extras[id]
    if (!parcel(id, data)) throw new TypeError('Ukjent innhold i utkastet.')
    const mine = ofModule(ageOf(draft), id)
    const values = unpack(id, data, mine, recipe.values)
    if (!values) {
      if (strict) throw new TypeError('Utkastet bruker en del denne siden ikke har.')
      extras[id] = { version: data.version, values: sorted(data.values) }
    }
    // Untouched modules are left out, so plain drafts stay readable in 1.0.
    // Untouched means what the classic values below it already say.
    else {
      const start = adopted(id, recipe.values).values
      if (mine.some((f) => values[f.key] !== start[f.key]))
        extras[id] = { version: moduleOf(id).version, values }
    }
  }
  if (Object.keys(extras).length) out.extras = extras
  return out
}
/** Every value of one module as this dragon has it, or null when they cannot be read here. */
export function valuesOf(draft, id) {
  const data = draft.extras?.[id]
  return data
    ? unpack(id, data, ofModule(ageOf(draft), id), draft.recipe.values)
    : moduleOf(id)
      ? adopted(id, draft.recipe.values).values
      : null
}
/** Modules this dragon uses that are missing here, or that were made in another version. */
export const missingIn = (draft) => Object.keys(draft.extras ?? {}).filter((id) => !valuesOf(draft, id))
/** Those of them that are here, but too old or too new to be changed. */
export const closedIn = (draft) =>
  missingIn(draft).filter((id) => featuresOf(ageOf(draft)).some((f) => f.module === id))
/** What the dragon looks like. A classic value that a module has taken over no longer counts. */
export const look = (draft) => {
  const clean = checkDraft(draft)
  const away = missingIn(clean)
  const list = featuresOf(ageOf(clean))
  const values = readMany(
    clean,
    list.filter((f) => !away.includes(f.module)),
  )
  return JSON.stringify([
    ageOf(clean),
    list.map((f) => (away.includes(f.module) ? null : [f.id, values[f.id]])),
    away.map((id) => [id, clean.extras[id]]),
  ])
}
export const same = (a, b) => look(a) === look(b)
/** Settings this page cannot read follow along to a new shape of the same dragon. */
export function carry(next, from) {
  if (ageOf(next) !== ageOf(from)) return next
  const kept = missingIn(from).filter((id) => !next.extras?.[id])
  if (!kept.length) return next
  return checkDraft({
    ...next,
    extras: { ...next.extras, ...Object.fromEntries(kept.map((id) => [id, from.extras[id]])) },
  })
}
/** The same dragon without one module's settings, for a copy that can be shaped here. */
export function without(draft, id) {
  const { [id]: _, ...extras } = draft.extras ?? {}
  return checkDraft({ size: draft.size, recipe: draft.recipe, extras })
}
/** The name of a picture of this dragon. New modules draw new pictures. */
export function pictureKey(draft, part = null) {
  const profile = profiles.find((p) => p.id === ageOf(draft))
  const with_ = modulesFor(profile).map((m) => `${m.id}@${m.version}`)
  return [part ?? '', ...with_].map((x) => x && `${x}/`).join('') + JSON.stringify(draft)
}

export function read(draft, id) {
  if (id === 'size') return draft.size
  const f = featureOf(ageOf(draft), id)
  if (!f?.module) return draft.recipe.values[id]
  return (valuesOf(draft, f.module) ?? adopted(f.module, draft.recipe.values).values)[f.key]
}
// Read a group in one pass. Module values are checked and unpacked once,
// never retained between edits or shared with another draft.
export function readMany(draft, list) {
  const groups = new Map()
  return Object.fromEntries(
    list.map((f) => {
      if (!f.module) return [f.id, read(draft, f.id)]
      if (!groups.has(f.module))
        groups.set(f.module, valuesOf(draft, f.module) ?? adopted(f.module, draft.recipe.values).values)
      return [f.id, groups.get(f.module)[f.key]]
    }),
  )
}
/** One flat patch over every kind of feature. Unknown names are refused. */
export function change(draft, patch) {
  const next = checkDraft(draft)
  const editing = new Map()
  for (const [id, v] of Object.entries(patch)) {
    const f = featureOf(ageOf(draft), id)
    if (!f) throw new RangeError(`Ukjent valg: ${id}`)
    if (f.type === 'range' ? !Number.isFinite(v) : !fits(f, v)) throw new RangeError(`Ugyldig verdi: ${id}`)
    const clean = tidy(f, v)
    if (id === 'size') next.size = clean
    else if (!f.module) next.recipe.values[id] = clean
    else {
      if (!editing.has(f.module)) {
        const values = valuesOf(next, f.module)
        if (!values) throw new RangeError(`${f.name} er laget i en annen utgave og kan ikke endres her.`)
        next.extras ??= {}
        next.extras[f.module] = { version: moduleOf(f.module).version, values }
        editing.set(f.module, values)
      }
      editing.get(f.module)[f.key] = clean
    }
  }
  return checkDraft(next)
}
/** Some features only make sense together with another choice, such as the gloss of a material. */
export const shown = (draft, f) => {
  if (!f.when) return true
  try {
    return !!f.when(valuesOf(draft, f.module) ?? {})
  } catch {
    return true
  }
}
export const neutral = (f, v) => v === f.neutral

/** Features where two drafts differ, or that only one of them has. */
export function compare(a, b) {
  const [fa, fb] = [featuresOf(ageOf(a)), featuresOf(ageOf(b))]
  const [ca, cb] = [missingIn(a), missingIn(b)]
  const away = [...new Set([...ca, ...cb])]
  const va = readMany(
    a,
    fa.filter((f) => !away.includes(f.module)),
  )
  const vb = readMany(
    b,
    fb.filter((f) => !away.includes(f.module)),
  )
  const out = []
  for (const f of [...fa, ...fb.filter((f) => !fa.some((x) => x.trait === f.trait))]) {
    if (away.includes(f.module)) continue
    const [x, y] = [fa, fb].map((list) => list.find((g) => g.trait === f.trait))
    if (away.includes(x?.module) || away.includes(y?.module)) continue
    out.push({ feature: f, a: x ? va[x.id] : null, b: y ? vb[y.id] : null, shared: !!x && !!y })
  }
  // Settings that cannot be read are never called alike when they are not.
  for (const id of away) {
    const [x, y] = [a, b].map((d) => JSON.stringify(d.extras?.[id] ?? null))
    if (x !== y)
      out.push({
        feature: { id: `closed/${id}`, name: moduleOf(id)?.name ?? id, type: 'closed', category: 'more' },
        a: ca.includes(id) ? 'annen utgave' : 'denne utgaven',
        b: cb.includes(id) ? 'annen utgave' : 'denne utgaven',
        shared: false,
        closed: true,
      })
  }
  return out.filter((d) => d.closed || d.a !== d.b)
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
/**
 * Aims for the classic controls, put in the words this age has now. A module
 * that has taken a control over gets its share of the aim.
 */
export function aimsFor(draft, goal, locks = []) {
  const age = ageOf(draft)
  const closed = closedIn(draft)
  const out = {}
  for (const f of featuresOf(age)) if (!f.module && f.id in goal) out[f.id] = goal[f.id]
  for (const m of modulesFor(profiles.find((p) => p.id === age))) {
    if (!m.replaces?.length || closed.includes(m.id)) continue
    const { values, set } = adopted(m.id, { ...defaults(age), ...goal })
    for (const k of set) out[`${m.id}/${k}`] = values[k]
  }
  for (const id of locks) delete out[id]
  return out
}
const aimOf = (draft, id, locks) => {
  const goal = Object.fromEntries(Object.keys(defaults(ageOf(draft))).map((k) => [k, shapes[id][k] ?? 0]))
  return aimsFor(draft, goal, locks)
}
/** A starting point sets the shape. Size, material, pattern and locked traits stay. */
export const startFrom = (draft, id, locks = []) => change(draft, aimOf(draft, id, locks))
/** The plain dragon, with what is locked or cannot be read here still in place. */
export function original(draft, locks = []) {
  const age = ageOf(draft)
  const closed = closedIn(draft)
  const kept = featuresOf(age).filter((f) => locks.includes(f.id) && !closed.includes(f.module))
  return carry(change(fresh(age), readMany(draft, kept)), draft)
}
/**
 * Locks as they are named now. A lock on a control that a module has taken over
 * follows to the features that control decides.
 */
export function locksNow(age, list) {
  const profile = profiles.find((p) => p.id === age)
  const zero = defaults(age)
  const heir = (id) => {
    const m = modulesFor(profile).find((x) => x.replaces?.includes(id))
    if (!m || !(id in zero)) return [id]
    const [at, ...ends] = [0, -1, 1].map((v) => adopted(m.id, { ...zero, [id]: v }).values)
    return Object.keys(at)
      .filter((k) => ends.some((x) => x[k] !== at[k]))
      .map((k) => `${m.id}/${k}`)
  }
  return [...new Set(list.flatMap(heir))]
}
/** The starting point a draft stands on right now, if any. */
export function startOf(draft, locks = []) {
  if (same(draft, original(draft))) return 'original'
  if (!Object.keys(aimOf(draft, starts[0][0], locks)).length) return null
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
    /** note: the saved dragon it belongs to from here on. The same one unless told. */
    commit(next, note = now.note) {
      const clean = checkDraft(next)
      if (ageOf(clean) !== ageOf(now.draft)) throw new RangeError('Utkastet hører til en annen alder.')
      if (JSON.stringify(clean) === JSON.stringify(now.draft)) return false
      past = [...past, now].slice(-limits.history)
      future = []
      now = { draft: clean, note }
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
