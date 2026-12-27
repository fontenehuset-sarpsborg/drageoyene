import { ageOf, checkDraft, cleanName, fresh, limits, plain, same } from './drafts.mjs'

// The library keeps settings only, one small record per dragon. A thousand
// records are about a megabyte. Models and pictures are never part of it.
export const most = { drafts: 2000, versions: 20, tags: 8, tag: 24, folder: 30 }
export const oldKey = 'dragon-creator-ui/1'
const version = 2
const kind = 'dragon-creator-library'

// For searching: no accents, and o finds ø.
const fold = (text) =>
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
  if (!Number.isFinite(n)) throw new TypeError('Ugyldig tidspunkt.')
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
    code: typeof r.code === 'string' && r.code.length <= 500 ? r.code : '',
  }
}

/** The single record of 1.0. It is read once per draft and never written to. */
function readOld(text) {
  const data = JSON.parse(text)
  if (data?.version !== 1 || !Array.isArray(data.items) || !plain(data.work)) throw new TypeError()
  const items = data.items.map((it) =>
    checkRecord({ ...it, v: version, made: it.time, favourite: false, folder: '', tags: [], versions: [] }),
  )
  return { items, work: Object.values(data.work).map(checkDraft) }
}

/**
 * store: { all, get, put, remove } per table, each a promise. Without a store
 * everything still works until the page closes, and `saved` says so.
 */
export async function openLibrary({ store = null, old = null, changed = () => {} } = {}) {
  const items = new Map()
  const work = new Map()
  let saved = !!store
  let unread = 0
  let oldUnread = false
  // Tables and keys that still have to reach the store.
  const waiting = new Map()
  let running = null

  async function flush() {
    while (waiting.size) {
      const batch = [...waiting]
      waiting.clear()
      for (const [i, [_key, [table, id, value]]] of batch.entries()) {
        try {
          if (value === null) await store.remove(table, id)
          else await store.put(table, id, value)
        } catch {
          for (const [k, job] of batch.slice(i)) if (!waiting.has(k)) waiting.set(k, job)
          if (saved) {
            saved = false
            changed('storage')
          }
          return
        }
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
        } catch {
          unread++
        }
      }
      for (const d of await store.all('work')) {
        try {
          const clean = checkDraft(d)
          work.set(ageOf(clean), clean)
        } catch {}
      }
    } catch {
      saved = false
      store = null
    }
  }
  if (old) {
    try {
      const { items: before, work: open } = readOld(old)
      const taken = new Set(store ? ((await store.get('meta', 'taken')) ?? []) : [])
      for (const it of before) {
        if (taken.has(it.id) || items.has(it.id)) continue
        items.set(it.id, it)
        write('drafts', it.id, it)
      }
      for (const d of open)
        if (!work.has(ageOf(d))) {
          work.set(ageOf(d), d)
          write('work', ageOf(d), d)
        }
      write('meta', 'taken', [...new Set([...taken, ...before.map((it) => it.id)])])
    } catch {
      oldUnread = true
    }
  }

  const copy = (r) => structuredClone(r)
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
        time: Date.now(),
        // The settings are no longer what the code gives.
        code: '',
        versions: [...r.versions, { time: r.time, draft: r.draft }].slice(-most.versions),
      }),
    )
  }

  return {
    get saved() {
      return saved
    },
    get unread() {
      return unread
    },
    get oldUnread() {
      return oldUnread
    },
    get size() {
      return items.size
    },
    get: (id) => copy(find(id)),
    has: (id) => items.has(id),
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
      return rows.map(({ versions, ...r }) => ({ ...r, versions: versions.length }))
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
    keep(draft) {
      const clean = checkDraft(draft)
      work.set(ageOf(clean), clean)
      write('work', ageOf(clean), clean)
    },
    /** Another tab changed one record. Work not yet written here wins. */
    async reread(id) {
      if (!store || waiting.has(`drafts/${id}`)) return
      const r = await store.get('drafts', id).catch(() => undefined)
      if (waiting.has(`drafts/${id}`)) return
      try {
        if (r === undefined) items.delete(id)
        else items.set(id, checkRecord(r))
        changed('other tab')
      } catch {}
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
        items: [...items.values()].map(({ id, ...r }) => r),
      }),
    /** Adds what is new. Never replaces a dragon that is already here. */
    bringBackup(text) {
      const data = JSON.parse(text)
      if (
        !isBackup(data) ||
        data.version !== version ||
        data.status !== 'utkast' ||
        !Array.isArray(data.items)
      )
        throw new TypeError('Filen har ukjent innhold.')
      const clean = data.items.map((r) => checkRecord({ ...r, id: newId() }))
      // A dragon that got a number behind its name here is still the same dragon.
      const known = (name, draft) => JSON.stringify([name, draft])
      const here = new Set(
        [...items.values()].flatMap((r) => [
          known(r.name, r.draft),
          known(r.name.replace(/ \d+$/, ''), r.draft),
        ]),
      )
      const news = clean.filter((r) => !here.has(known(r.name, r.draft)))
      if (news.length > most.drafts - items.size)
        throw new RangeError('Det er ikke plass til alle utkastene i filen.')
      for (const r of news) keep({ ...r, name: free(r.name) })
      return { added: news.length, known: clean.length - news.length }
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
    const open = globalThis.indexedDB.open('dragon-creator-library', 1)
    open.onupgradeneeded = () => {
      for (const t of ['drafts', 'work', 'pictures', 'meta']) open.result.createObjectStore(t)
    }
    const db = await wait(open)
    const line = globalThis.BroadcastChannel ? new BroadcastChannel('dragon-creator-library') : null
    if (line) line.onmessage = (e) => typeof e.data === 'string' && told(e.data)
    const edit = (table, act) =>
      new Promise((done, fail) => {
        const work = db.transaction(table, 'readwrite')
        work.oncomplete = () => done()
        work.onabort = work.onerror = () => fail(work.error)
        act(work.objectStore(table))
      })
    const tell = (table, id) => table === 'drafts' && line?.postMessage(id)
    return {
      all: (table) => wait(db.transaction(table).objectStore(table).getAll()),
      keys: (table) => wait(db.transaction(table).objectStore(table).getAllKeys()),
      get: (table, id) => wait(db.transaction(table).objectStore(table).get(id)),
      put: (table, id, value) => edit(table, (s) => s.put(value, id)).then(() => tell(table, id)),
      remove: (table, id) => edit(table, (s) => s.delete(id)).then(() => tell(table, id)),
      close() {
        line?.close()
        db.close()
      },
    }
  } catch {
    return null
  }
}
