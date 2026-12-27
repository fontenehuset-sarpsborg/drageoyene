import { defaults, profiles, uniformScale, validateRecipe } from '../dragon-creator-model/index.mjs'

// Settings only. Nothing here knows about meshes, pictures or approvals.
export const version = 1
export const limits = { name: 40, file: 65_536, library: 200, history: 100 }
const kind = 'dragon-creator-draft'
const storeKey = 'dragon-creator-ui/1'

const plain = (x) => !!x && typeof x === 'object' && !Array.isArray(x)
const only = (x, keys) =>
  plain(x) && Object.keys(x).length === keys.length && keys.every((k) => Object.hasOwn(x, k))
const round = (v) => Math.round(Math.min(1, Math.max(-1, v)) * 100) / 100 || 0

export const fresh = (profile) => ({ size: 0, recipe: { version: 1, profile, values: defaults(profile) } })
export const same = (a, b) => JSON.stringify(checkDraft(a)) === JSON.stringify(checkDraft(b))

/** Returns a clean copy in a fixed key order, or throws. */
export function checkDraft(draft) {
  if (!only(draft, ['size', 'recipe']) || !only(draft.recipe, ['version', 'profile', 'values']))
    throw new TypeError('Ukjent innhold i utkastet.')
  uniformScale(draft.size)
  return { size: draft.size, recipe: validateRecipe(draft.recipe) }
}

/** size and body values in one flat patch. Unknown names are refused. */
export function change(draft, patch) {
  const next = checkDraft(draft)
  for (const [k, v] of Object.entries(patch)) {
    if (!Number.isFinite(v)) throw new RangeError(`Ugyldig verdi: ${k}`)
    if (k === 'size') next.size = round(v)
    else if (Object.hasOwn(next.recipe.values, k)) next.recipe.values[k] = round(v)
    else throw new RangeError(`Ukjent valg: ${k}`)
  }
  return next
}
export const read = (draft, control) => (control === 'size' ? draft.size : draft.recipe.values[control])

const shapes = {
  original: {},
  agile: {
    muscle: -0.6,
    chest: -0.5,
    wingSpan: 0.55,
    wingFold: 0.25,
    hornLength: 0.35,
    hornWidth: -0.35,
    maneLength: -0.25,
    ridgeHeight: -0.3,
    barbLength: 0.4,
  },
  strong: {
    muscle: 0.85,
    chest: 0.75,
    wingSpan: 0.2,
    wingFold: -0.25,
    hornLength: 0.3,
    hornWidth: 0.5,
    maneLength: 0.35,
    ridgeHeight: 0.5,
    barbLength: 0.3,
  },
}
export const starts = [
  ['original', 'Original'],
  ['agile', 'Smidig'],
  ['strong', 'Kraftig'],
]
/** A starting point sets the shape and leaves the size alone. */
export function startFrom(draft, id) {
  const values = defaults(draft.recipe.profile)
  for (const k of Object.keys(values)) values[k] = shapes[id][k] ?? 0
  return change(draft, values)
}
export function surprise(draft, random = Math.random) {
  const values = defaults(draft.recipe.profile)
  // Two draws averaged: mostly moderate, now and then bold.
  for (const k of Object.keys(values)) values[k] = (random() + random() - 1) * 0.95
  return change(draft, values)
}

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
    get canUndo() {
      return past.length > 0
    },
    get canRedo() {
      return future.length > 0
    },
    commit(next) {
      const clean = checkDraft(next)
      if (clean.recipe.profile !== now.recipe.profile)
        throw new RangeError('Utkastet hører til en annen alder.')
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

export function cleanName(text) {
  const name = String(text ?? '')
    .normalize('NFC')
    .replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  return Array.from(name).slice(0, limits.name).join('').trim()
}
export const exportDraft = (name, draft) =>
  JSON.stringify(
    { kind, version, status: 'utkast', name: cleanName(name) || 'Uten navn', ...checkDraft(draft) },
    null,
    2,
  )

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
  if (data.version !== version) throw new TypeError('Utkastet er laget i en annen versjon.')
  if (!only(data, ['kind', 'version', 'status', 'name', 'size', 'recipe']) || data.status !== 'utkast')
    throw new TypeError('Filen har ukjent innhold.')
  const name = typeof data.name === 'string' && cleanName(data.name)
  if (!name) throw new TypeError('Utkastet mangler navn.')
  if (!profiles.some((p) => p.id === data.recipe?.profile))
    throw new TypeError('Utkastet gjelder en ukjent drage.')
  try {
    return { name, draft: checkDraft({ size: data.size, recipe: data.recipe }) }
  } catch {
    throw new TypeError('Utkastet har ugyldige verdier.')
  }
}

/** Named drafts and the working draft of every age, in one local record. */
export function createLibrary(storage) {
  let items = []
  let work = {}
  let saved = !!storage
  let damaged = false
  try {
    const text = storage?.getItem(storeKey)
    if (text) {
      const data = JSON.parse(text)
      if (data?.version !== version || !Array.isArray(data.items) || !plain(data.work)) throw new TypeError()
      items = data.items.map((it) => {
        const name = cleanName(it.name)
        if (typeof it.id !== 'string' || !name || !Number.isFinite(it.time)) throw new TypeError()
        return { id: it.id, name, time: it.time, draft: checkDraft(it.draft) }
      })
      for (const [id, d] of Object.entries(data.work)) {
        const clean = checkDraft(d)
        if (clean.recipe.profile !== id) throw new TypeError()
        work[id] = clean
      }
    }
  } catch {
    // Leave an unreadable record in place. Overwriting it could lose work
    // made by a newer version of this page.
    items = []
    work = {}
    saved = false
    damaged = true
  }
  const write = () => {
    if (damaged || !storage) return
    try {
      storage.setItem(storeKey, JSON.stringify({ version, items, work }))
      saved = true
    } catch {
      saved = false
    }
  }
  const copy = (it) => ({ ...it, draft: checkDraft(it.draft) })
  const find = (id) => {
    const it = items.find((x) => x.id === id)
    if (!it) throw new RangeError('Fant ikke utkastet.')
    return it
  }
  const free = (name, own) => {
    const used = new Set(items.filter((it) => it !== own).map((it) => it.name))
    if (!used.has(name)) return name
    for (let n = 2; ; n++) {
      const end = ` ${n}`
      const next =
        Array.from(name)
          .slice(0, limits.name - end.length)
          .join('')
          .trimEnd() + end
      if (!used.has(next)) return next
    }
  }
  const add = (name, draft) => {
    if (items.length >= limits.library) throw new RangeError('Biblioteket er fullt. Slett et utkast først.')
    const id = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`
    const it = { id, name: free(cleanName(name) || 'Uten navn'), time: Date.now(), draft: checkDraft(draft) }
    items = [it, ...items]
    write()
    return copy(it)
  }
  return {
    get saved() {
      return saved
    },
    get damaged() {
      return damaged
    },
    list: () => items.map(copy),
    get: (id) => copy(find(id)),
    add,
    duplicate: (id) => add(find(id).name, find(id).draft),
    update(id, draft) {
      const it = find(id)
      it.draft = checkDraft(draft)
      it.time = Date.now()
      write()
    },
    rename(id, text) {
      const it = find(id)
      const name = cleanName(text)
      if (name && name !== it.name) it.name = free(name, it)
      write()
      return it.name
    },
    remove(id) {
      const at = items.indexOf(find(id))
      const [gone] = items.splice(at, 1)
      write()
      return () => {
        items.splice(at, 0, gone)
        write()
      }
    },
    work: (profile) => (work[profile] ? checkDraft(work[profile]) : fresh(profile)),
    keep(draft) {
      const clean = checkDraft(draft)
      work[clean.recipe.profile] = clean
      write()
    },
  }
}
