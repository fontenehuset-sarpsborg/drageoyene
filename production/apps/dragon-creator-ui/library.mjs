import { ageOf, checkDraft, cleanName, fresh, limits, look, plain, same } from './drafts.mjs'
import { editionNow } from './features.mjs'

// The library keeps settings only, one small record per dragon. A thousand
// records are about a megabyte. Models and pictures are never part of it.
export const most = { drafts: 2000, versions: 20, tags: 8, tag: 24, folder: 30 }
export const oldKey = 'dragon-creator-ui/1'
const version = 2
const kind = 'dragon-creator-library'

// For searching: no accents, and o finds ø.
export const fold = (text) =>
  text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replaceAll('ø', 'o').replaceAll('æ', 'ae')
const low = (text) => text.toLowerCase()
export function cleanTags(tags) {
  const seen = new Map()
  for (const t of tags) {
    const clean = cleanName(String(t).replace(/^#/, ''), most.tag)
    if (clean && !seen.has(low(clean))) seen.set(low(clean), clean)
  }
  return [...seen.values()].slice(0, most.tags)
}
const when = (n) => {
  // The last moment a date can hold.
  if (!Number.isFinite(n) || n < 0 || n > 8.64e15) throw new TypeError('Ugyldig tidspunkt.')
  return n
}
/** A clean record, or an error. Runs on everything that comes from storage or a file. */
export function checkRecord(r) {
  if (!plain(r) || r.v !== version || typeof r.id !== 'string' || !r.id || r.id.length > 80)
    throw new TypeError('Ukjent utkast.')
  const name = cleanName(r.name)
  const draft = checkDraft(r.draft)
  if (!name || !Array.isArray(r.versions) || !Array.isArray(r.tags)) throw new TypeError('Ukjent utkast.')
  return {
    v: version,
    id: r.id,
    name,
    time: when(r.time),
    made: when(r.made),
    favourite: r.favourite === true,
    folder: cleanName(r.folder, most.folder),
    tags: cleanTags(r.tags),
    draft,
    versions: r.versions.slice(-most.versions).map((x) => {
      const old = checkDraft(x.draft)
      if (ageOf(old) !== ageOf(draft)) throw new TypeError('Ukjent versjon.')
      return { time: when(x.time), draft: old }
    }),
    // Counts the writes, so two tabs can tell that both have changed it.
    rev: Number.isSafeInteger(r.rev) && r.rev >= 0 ? r.rev : 0,
    code: typeof r.code === 'string' && r.code.length <= 9000 ? r.code : '',
  }
}

/** The single record of 1.0. It is read once per draft and never written to. */
function readOld(text) {
  const data = JSON.parse(text)
  if (data?.version !== 1 || !Array.isArray(data.items) || !plain(data.work)) throw new TypeError()
  let bad = 0
  const each = (list, act) =>
    list.flatMap((x) => {
      try {
        return [act(x)]
      } catch {
        bad++
        return []
      }
    })
  const items = each(data.items, (it) =>
    checkRecord({ ...it, v: version, made: it.time, favourite: false, folder: '', tags: [], versions: [] }),
  )
  return { items, work: each(Object.values(data.work), (d) => checkDraft(d)), bad }
}
/** Earlier shapes of one dragon: each shape once, never the present one, the newest last. */
function historyOf(draft, ...lists) {
  const seen = new Map()
  for (const v of lists.flat().toSorted((a, b) => a.time - b.time)) {
    const key = JSON.stringify(v.draft)
    seen.delete(key)
    seen.set(key, v)
  }
  seen.delete(JSON.stringify(draft))
  return [...seen.values()].slice(-most.versions)
}
/** Two tabs changed the same dragon. The newest shape is shown, and the other one is kept as a version. */
function merge(mine, there, seen) {
  const [first, last] = mine.time > there.time ? [there, mine] : [mine, there]
  // A name or a tag that was not touched here gives way to the other tab.
  const kept = (k) => (seen && JSON.stringify(mine[k]) === JSON.stringify(seen[k]) ? there[k] : mine[k])
  return {
    ...mine,
    name: kept('name'),
    folder: kept('folder'),
    tags: kept('tags'),
    favourite: kept('favourite'),
    time: last.time,
    draft: last.draft,
    code: last.code,
    versions: historyOf(last.draft, there.versions, mine.versions, [
      { time: first.time, draft: first.draft },
    ]),
  }
}

/**
 * store: { all, get, put, remove, edit } per table, each a promise. edit reads
 * and writes one record in a single step. Without a store
 * everything still works until the page closes, and `saved` says so.
 */
export async function openLibrary({ store = null, old = null, changed = () => {} } = {}) {
  const items = new Map()
  const work = new Map()
  // Which saved dragon each open one belongs to. Written together with its shape.
  const notes = new Map()
  let saved = !!store
  const unreadable = []
  let oldUnread = false
  // Tables and keys that still have to reach the store.
  const waiting = new Map()
  // What this tab last saw of each record in the store, and those being written now.
  const base = new Map()
  const busy = new Set()
  const again = new Set()
  let running = null
  async function writeDraft(id, mine) {
    let mixed = false
    let strange = null
    const written = await store.edit('drafts', id, (raw) => {
      mixed = false
      strange = null
      let there = null
      try {
        there = raw && checkRecord(raw)
      } catch {
        // A newer page has written something this one cannot read. It stays as it is.
        strange = raw
        return raw
      }
      const seen = base.get(id)
      if (!there) return { ...mine, rev: Math.max(mine.rev, seen?.rev ?? 0) + 1 }
      mixed = there.rev !== seen?.rev
      return { ...(mixed ? merge(mine, there, seen) : mine), rev: there.rev + 1 }
    })
    if (strange) {
      unreadable.push(strange)
      waiting.delete(`drafts/${id}`)
      const here = items.get(id) ?? mine
      items.delete(id)
      base.delete(id)
      // What was done here goes into a dragon of its own.
      keep({ ...here, id: newId(), name: free(here.name), rev: 0 })
      return changed('merged')
    }
    // Something newer is waiting here. It meets the store in its own turn.
    if (mixed && waiting.has(`drafts/${id}`)) return
    base.set(id, written)
    if (mixed && items.has(id)) {
      items.set(id, written)
      changed('merged')
    }
  }

  async function flush() {
    while (waiting.size) {
      const batch = [...waiting]
      waiting.clear()
      for (const [key] of batch) busy.add(key)
      for (const [i, [_key, [table, id, value]]] of batch.entries()) {
        try {
          if (value === null) await store.remove(table, id)
          else if (table === 'drafts') await writeDraft(id, value)
          else await store.put(table, id, value)
        } catch {
          for (const [k, job] of batch.slice(i)) {
            busy.delete(k)
            if (!waiting.has(k)) waiting.set(k, job)
          }
          if (saved) {
            saved = false
            changed('storage')
          }
          return
        } finally {
          busy.delete(_key)
        }
        if (again.delete(id)) await reread(id)
      }
    }
    if (!saved) {
      saved = true
      changed('storage')
    }
  }
  function write(table, id, value) {
    if (!store) return
    waiting.set(`${table}/${id}`, [table, id, value && structuredClone(value)])
    running = (running ?? Promise.resolve()).then(flush)
  }

  if (store) {
    try {
      for (const r of await store.all('drafts')) {
        try {
          const clean = checkRecord(r)
          items.set(clean.id, clean)
          base.set(clean.id, clean)
        } catch {
          unreadable.push(r)
        }
      }
      for (const d of await store.all('work')) {
        try {
          const clean = checkDraft(d?.draft)
          work.set(ageOf(clean), clean)
          if (typeof d.note === 'string') notes.set(ageOf(clean), d.note)
        } catch {
          // The next change would write over it, so a copy is put aside first.
          unreadable.push(d)
          await store.put('meta', `unread/${JSON.stringify(d).slice(0, 300)}`, d).catch(() => {})
        }
      }
    } catch {
      saved = false
      store = null
    }
  }
  if (old) {
    try {
      const { items: before, work: open, bad } = readOld(old)
      oldUnread = bad > 0
      const taken = new Set(store ? ((await store.get('meta', 'taken')) ?? []) : [])
      for (const it of before) {
        if (taken.has(it.id) || items.has(it.id)) continue
        items.set(it.id, it)
        write('drafts', it.id, it)
      }
      for (const d of open)
        if (!work.has(ageOf(d))) {
          work.set(ageOf(d), d)
          write('work', ageOf(d), { draft: d, note: null })
        }
      write('meta', 'taken', [...new Set([...taken, ...before.map((it) => it.id)])])
    } catch {
      oldUnread = true
    }
  }

  const copy = (r) => structuredClone(r)
  // Asked for on every small movement of a slider, over the whole library.
  const looks = new WeakMap()
  const lookOf = (d) => {
    const had = looks.get(d)
    if (had?.edition === editionNow()) return had.text
    const text = look(d)
    looks.set(d, { edition: editionNow(), text })
    return text
  }
  const find = (id) => {
    const r = items.get(id)
    if (!r) throw new RangeError('Fant ikke utkastet. Det kan være slettet i en annen fane.')
    return r
  }
  const keep = (r) => {
    items.set(r.id, r)
    write('drafts', r.id, r)
    return copy(r)
  }
  const free = (name, own) => {
    const used = new Set([...items.values()].filter((r) => r.id !== own).map((r) => r.name))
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
  const newId = () =>
    globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`
  async function reread(id) {
    const key = `drafts/${id}`
    if (!store || waiting.has(key)) return
    if (busy.has(key)) return void again.add(id)
    let r
    try {
      r = await store.get('drafts', id)
    } catch {
      return
    }
    if (waiting.has(key) || busy.has(key)) return
    try {
      if (r === undefined) {
        items.delete(id)
      } else {
        const clean = checkRecord(r)
        items.set(id, clean)
        base.set(id, clean)
      }
      changed('other tab')
    } catch {}
  }
  function add({ name, draft, favourite = false, folder = '', tags = [], versions = [], code = '' }) {
    if (items.size >= most.drafts) throw new RangeError('Biblioteket er fullt. Slett et utkast først.')
    const time = Date.now()
    return keep(
      checkRecord({
        v: version,
        id: newId(),
        name: free(cleanName(name) || 'Uten navn'),
        time,
        made: time,
        favourite,
        folder,
        tags,
        draft,
        versions,
        code,
      }),
    )
  }
  function update(id, draft) {
    const r = find(id)
    if (same(r.draft, draft)) return copy(r)
    return keep(
      checkRecord({
        ...r,
        draft,
        time: Math.max(Date.now(), r.time + 1),
        // The settings are no longer what the code gives.
        code: '',
        versions: historyOf(checkDraft(draft), r.versions, [{ time: r.time, draft: r.draft }]),
      }),
    )
  }

  return {
    get saved() {
      return saved
    },
    get unread() {
      return unreadable.length
    },
    get oldUnread() {
      return oldUnread
    },
    get size() {
      return items.size
    },
    get: (id) => copy(find(id)),
    has: (id) => items.has(id),
    /** Is exactly this dragon saved already? */
    holds(draft) {
      const text = look(draft)
      return [...items.values()].some((r) => ageOf(r.draft) === ageOf(draft) && lookOf(r.draft) === text)
    },
    /** Newest first unless another order is asked for. Returns light rows, not copies of the history. */
    list({ text = '', age = '', folder = null, tag = '', favourite = false, order = 'new' } = {}) {
      const words = fold(text).split(/\s+/).filter(Boolean)
      const rows = [...items.values()].filter((r) => {
        if (age && ageOf(r.draft) !== age) return false
        if (folder !== null && r.folder !== folder) return false
        if (tag && !r.tags.some((t) => low(t) === low(tag))) return false
        if (favourite && !r.favourite) return false
        const all = fold([r.name, r.folder, ...r.tags].join(' '))
        return words.every((w) => all.includes(w))
      })
      const byName = (a, b) => a.name.localeCompare(b.name, 'nb', { numeric: true })
      rows.sort(
        order === 'name' ? byName : order === 'old' ? (a, b) => a.time - b.time : (a, b) => b.time - a.time,
      )
      return rows.map(({ versions, rev, ...r }) => ({ ...r, versions: versions.length }))
    },
    folders: () =>
      [...new Set([...items.values()].map((r) => r.folder).filter(Boolean))].sort((a, b) =>
        a.localeCompare(b, 'nb'),
      ),
    tags: () => cleanAll([...items.values()].flatMap((r) => r.tags)),
    add,
    update,
    /** The version comes back as the newest one, so going back can be undone too. */
    restore: (id, at) => {
      const old = find(id).versions[at]
      if (!old) throw new RangeError('Fant ikke versjonen.')
      return update(id, old.draft)
    },
    /** Puts a whole record back, for an undo button. */
    putBack(r) {
      const clean = checkRecord(r)
      return keep({ ...clean, name: free(clean.name, clean.id) })
    },
    describe(id, { name, folder, tags, favourite }) {
      const r = find(id)
      const wanted = name === undefined ? r.name : cleanName(name) || r.name
      return keep(
        checkRecord({
          ...r,
          name: wanted === r.name ? r.name : free(wanted, id),
          folder: folder ?? r.folder,
          tags: tags ?? r.tags,
          favourite: favourite ?? r.favourite,
        }),
      )
    },
    duplicate(id) {
      const r = find(id)
      return add({ ...r, versions: [], favourite: false })
    },
    remove(id) {
      const r = find(id)
      items.delete(id)
      write('drafts', id, null)
      return () => {
        if (!items.has(id)) keep({ ...r, name: free(r.name) })
      }
    },
    work: (age) => (work.has(age) ? checkDraft(work.get(age)) : fresh(age)),
    /** The saved dragon that the open one belongs to. */
    note: (age) => (items.has(notes.get(age)) ? notes.get(age) : null),
    keep(draft, note = null) {
      const clean = checkDraft(draft)
      work.set(ageOf(clean), clean)
      notes.set(ageOf(clean), note)
      write('work', ageOf(clean), { draft: clean, note })
    },
    /** Another tab changed one record. Work not yet written here wins. */
    reread,
    /** The page was asleep and may have missed what other tabs did. */
    async refresh() {
      if (!store) return
      const all = await store.all('drafts').catch(() => null)
      if (!all) return
      const there = new Set(all.map((r) => r?.id))
      for (const r of all) if (r?.id && r.rev !== base.get(r.id)?.rev) await reread(r.id)
      for (const id of [...items.keys()]) if (!there.has(id) && base.has(id)) await reread(id)
    },
    settled: async () => {
      while (running) {
        const mine = running
        await mine
        if (mine === running) running = null
      }
    },
    backup: () =>
      JSON.stringify({
        kind,
        version,
        status: 'utkast',
        items: [...items.values()].map(({ rev, ...r }) => r),
        ...(unreadable.length ? { unread: unreadable } : {}),
      }),
    /**
     * Adds what is new. A dragon that is already here is never replaced. Where
     * the file has another shape of it, that shape is added to its history.
     */
    bringBackup(text) {
      const data = JSON.parse(text)
      if (
        !isBackup(data) ||
        data.version !== version ||
        data.status !== 'utkast' ||
        !Array.isArray(data.items)
      )
        throw new TypeError('Filen har ukjent innhold.')
      // One damaged dragon does not stop the others. It is counted.
      const clean = []
      let bad = Array.isArray(data.unread) ? data.unread.length : 0
      for (const r of data.items)
        try {
          clean.push(checkRecord({ ...r, rev: 0 }))
        } catch {
          bad++
        }
      const news = clean.filter((r) => !items.has(r.id))
      if (news.length > most.drafts - items.size)
        throw new RangeError('Det er ikke plass til alle utkastene i filen.')
      for (const r of clean) {
        const here = items.get(r.id)
        if (!here) keep({ ...r, name: free(r.name) })
        else if (ageOf(here.draft) === ageOf(r.draft)) {
          const versions = historyOf(
            here.draft,
            r.versions,
            [{ time: r.time, draft: r.draft }],
            here.versions,
          )
          if (JSON.stringify(versions) !== JSON.stringify(here.versions)) keep({ ...here, versions })
        }
      }
      return { added: news.length, known: clean.length - news.length, bad }
    },
  }
}
const cleanAll = (tags) => {
  const seen = new Map(tags.map((t) => [low(t), t]))
  return [...seen.values()].sort((a, b) => a.localeCompare(b, 'nb'))
}
export const isBackup = (data) => plain(data) && data.kind === kind

const wait = (request) =>
  new Promise((done, fail) => {
    request.onsuccess = () => done(request.result)
    request.onerror = () => fail(request.error)
  })
/** The browser's own database, or null where a page is not allowed one. */
export async function browserStore(told = () => {}) {
  try {
    const connect = async () => {
      const open = globalThis.indexedDB.open('dragon-creator-library', 1)
      open.onupgradeneeded = () => {
        for (const t of ['drafts', 'work', 'pictures', 'meta']) open.result.createObjectStore(t)
      }
      return wait(open)
    }
    let db = await connect()
    // A phone may close the database while the page sleeps. Then it is opened again.
    const begin = async (table, mode) => {
      try {
        return db.transaction(table, mode)
      } catch (e) {
        if (e.name !== 'InvalidStateError') throw e
        db = await connect()
        return db.transaction(table, mode)
      }
    }
    const from = async (table) => (await begin(table, 'readonly')).objectStore(table)
    const line = globalThis.BroadcastChannel ? new BroadcastChannel('dragon-creator-library') : null
    if (line) line.onmessage = (e) => typeof e.data === 'string' && told(e.data)
    const change = async (table, act) => {
      // Only an explicit removal may delete a shared draft. Preserve the exact
      // pre-delete record until Studio has written its marker to the workspace.
      const work = await begin(table === 'drafts' ? ['drafts', 'meta'] : table, 'readwrite')
      const done = new Promise((ok, fail) => {
        work.oncomplete = ok
        work.onabort = work.onerror = () => fail(work.error)
      })
      act(work.objectStore(table), table === 'drafts' ? work.objectStore('meta') : null)
      return done
    }
    const tell = (table, id) => table === 'drafts' && line?.postMessage(id)
    return {
      all: async (table) => wait((await from(table)).getAll()),
      keys: async (table) => wait((await from(table)).getAllKeys()),
      get: async (table, id) => wait((await from(table)).get(id)),
      put: (table, id, value) => change(table, (s) => s.put(value, id)).then(() => tell(table, id)),
      remove: (table, id) =>
        change(table, (s, meta) => {
          if (meta) {
            const old = s.get(id)
            old.onsuccess = () => {
              if (old.result) meta.put(old.result, `studio-removed/${id}`)
            }
          }
          s.delete(id)
        }).then(() => tell(table, id)),
      async edit(table, id, act) {
        let next
        await change(table, (s, meta) => {
          meta?.delete(`studio-removed/${id}`)
          const now = s.get(id)
          now.onsuccess = () => {
            next = act(now.result)
            s.put(next, id)
          }
        })
        tell(table, id)
        return next
      },
      close() {
        line?.close()
        db.close()
      },
    }
  } catch {
    return null
  }
}

// Only the standalone editor imports drafts from its previous local version.
export function readOldText() {
  try {
    return globalThis.localStorage.getItem(oldKey)
  } catch {
    return null
  }
}
