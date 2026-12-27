import { defaults, profiles, uniformScale, validateRecipe } from '../dragon-creator-model/index.mjs'

// Settings only. Nothing here knows about meshes, pictures or approvals.
export const version = 1
export const limits = { name: 40, file: 65_536, library: 200, history: 100 }
const kind = 'dragon-creator-draft'
export const storeKey = 'dragon-creator-ui/1'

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
/** A starting point sets the shape and leaves the size alone. */
export function startFrom(draft, id) {
  const values = defaults(draft.recipe.profile)
  for (const k of Object.keys(values)) values[k] = shapes[id][k] ?? 0
  return change(draft, values)
}
/** The starting point a draft stands on right now, if any. */
export const startOf = (draft) => starts.find(([id]) => same(startFrom(draft, id), draft))?.[0] ?? null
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

const parse = (text) => {
  const data = JSON.parse(text)
  if (data?.version !== version || !Array.isArray(data.items) || !plain(data.work)) throw new TypeError()
  const items = data.items.map((it) => {
    const name = cleanName(it.name)
    if (typeof it.id !== 'string' || !name || !Number.isFinite(it.time)) throw new TypeError()
    return { id: it.id, name, time: it.time, draft: checkDraft(it.draft) }
  })
  const work = {}
  for (const [id, d] of Object.entries(data.work)) {
    work[id] = checkDraft(d)
    if (work[id].recipe.profile !== id) throw new TypeError()
  }
  return { items, work }
}

/**
 * Named drafts and the working draft of every age, in one local record. The
 * record is read again before each change, so two open tabs add to it instead
 * of wiping out each other's work.
 */
export function createLibrary(storage) {
  let items = []
  let work = {}
  let saved = !!storage
  let damaged = false
  let text = null
  // Changed here since the last write that worked.
  const pending = { ages: new Set(), gone: new Set() }
  function refresh() {
    // After a failed write the newest work exists only here.
    if (!storage || damaged || !saved) return false
    try {
      const now = storage.getItem(storeKey)
      if (!now || now === text) return false
      ;({ items, work } = parse(now))
      text = now
      return true
    } catch {
      // Leave an unreadable record in place. Overwriting it could lose work
      // made by a newer version of this page.
      saved = false
      damaged = true
      return false
    }
  }
  refresh()
  const write = () => {
    if (damaged || !storage) return
    if (!saved) {
      // Another tab may have written while this one could not. Keep both.
      try {
        const now = storage.getItem(storeKey)
        const theirs = now ? parse(now) : { items: [], work: {} }
        const own = new Set(items.map((it) => it.id))
        items = [...items, ...theirs.items.filter((it) => !own.has(it.id) && !pending.gone.has(it.id))]
        const kept = [...pending.ages].filter((id) => work[id]).map((id) => [id, work[id]])
        work = { ...work, ...theirs.work, ...Object.fromEntries(kept) }
      } catch {
        damaged = true
        return
      }
    }
    try {
      const next = JSON.stringify({ version, items, work })
      storage.setItem(storeKey, next)
      text = next
      saved = true
      pending.ages.clear()
      pending.gone.clear()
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
    refresh()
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
    refresh,
    list: () => items.map(copy),
    get: (id) => copy(find(id)),
    add,
    duplicate(id) {
      refresh()
      return add(find(id).name, find(id).draft)
    },
    update(id, draft) {
      refresh()
      const it = find(id)
      it.draft = checkDraft(draft)
      it.time = Date.now()
      write()
    },
    rename(id, wanted) {
      refresh()
      const it = find(id)
      const name = cleanName(wanted)
      if (name && name !== it.name) it.name = free(name, it)
      write()
      return it.name
    },
    remove(id) {
      refresh()
      const at = items.indexOf(find(id))
      const [gone] = items.splice(at, 1)
      pending.gone.add(gone.id)
      write()
      return () => {
        refresh()
        if (items.some((it) => it.id === gone.id)) return
        pending.gone.delete(gone.id)
        items.splice(at, 0, { ...gone, name: free(gone.name) })
        write()
      }
    },
    work: (profile) => (work[profile] ? checkDraft(work[profile]) : fresh(profile)),
    keep(draft) {
      refresh()
      const clean = checkDraft(draft)
      work[clean.recipe.profile] = clean
      pending.ages.add(clean.recipe.profile)
      write()
    },
  }
}
