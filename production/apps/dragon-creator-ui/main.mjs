import { profiles } from '../dragon-creator-model/index.mjs'
import { createBoard } from './board.mjs'
import {
  ageOf,
  carry,
  change,
  closedIn,
  compare,
  copyTo,
  createHistory,
  exportDraft,
  fresh,
  importDraft,
  limits,
  locksNow,
  missingIn,
  original,
  pictureKey,
  read,
  same,
  shown,
  startFrom,
  without,
} from './drafts.mjs'
import {
  ages,
  categoriesFor,
  categoryOf,
  clips,
  featureOf,
  featuresOf,
  moduleFiles,
  moduleOf,
} from './features.mjs'
import { readFiles, shelf } from './files.mjs'
import { gestures } from './gestures.mjs'
import { browserStore, isBackup, openLibrary } from './library.mjs'
import { fromCode, newSeed, suggest, toCode } from './random.mjs'
import { createStage } from './stage.mjs'

const classic = ['adult-parts', 'adult', 'young', 'baby']
const biggestBackup = 40 * 2 ** 20

/** Joins the picture, the panel and the drafts. Returns handles for tests. */
export async function start(
  root,
  {
    store,
    old,
    remember = shelf,
    studio = false,
    wyvern = false,
    family = wyvern ? 'wyvern' : 'classic',
  } = {},
) {
  const belongs = (id) => (family === 'classic' ? classic.includes(id) : id.startsWith(family + '-'))
  const available = profiles.filter((p) => !classic.includes(p.id)).map((p) => p.id)
  const preferred = [...classic, ...available]
  if (family !== 'classic') {
    const first = available.filter(belongs).reverse()
    preferred.splice(0, preferred.length, ...first, ...preferred.filter((id) => !belongs(id)))
  }
  const reduced = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  let library = null
  const disk = store === undefined ? await browserStore((id) => library?.reread(id)) : store
  library = await openLibrary({
    store: disk,
    old,
    changed: () => started && draw(),
  })
  let started = false
  // Bytes are only held here when the browser cannot keep them for us.
  const files = new Map()
  const known = new Set()
  const lines = new Map(profiles.map((p) => [p.id, createHistory(library.work(p.id), library.note(p.id))]))
  const ui = {
    age: preferred[0],
    part: 'all',
    control: 'size',
    mode: 'shape',
    tray: true,
    sheet: null,
    item: null,
    clay: false,
    live: null,
    busy: false,
    vertex: -1,
    stored: false,
    wipe: null,
    pair: null,
    picking: null,
    reach: 0,
    filter: { text: '', age: '', folder: '', tag: '', favourite: false, order: 'new' },
    locks: new Map(profiles.map((p) => [p.id, []])),
    asking: null,
    choose: null,
    even: true,
    idea: { past: [], style: 'free', strength: 'medium', scope: 'all', list: [], pick: -1, code: '' },
  }
  const beside = matchMedia('(max-height: 520px) and (orientation: landscape), (min-width: 900px)')
  const line = () => lines.get(ui.age)
  const draft = () => ui.live ?? line().current
  const cats = () => categoriesFor(ui.age)
  const locks = () => ui.locks.get(ui.age)
  /** What a suggestion must leave alone: the owner's locks, and what cannot be read here. */
  const held = (d) => {
    const closed = closedIn(d)
    return [
      ...locks(),
      ...featuresOf(ageOf(d))
        .filter((f) => closed.includes(f.module))
        .map((f) => f.id),
    ]
  }
  /** The saved dragon that the one on the screen belongs to. */
  const savedDraft = () => {
    const id = line().note
    return id && library.has(id) ? library.get(id) : null
  }
  function keepLocks() {
    disk?.put('meta', 'locks', Object.fromEntries(ui.locks)).catch(() => {})
  }
  async function takeUp() {
    const all = await disk?.get('meta', 'locks').catch(() => null)
    for (const age of lines.keys()) {
      const kept = all?.[age]
      if (Array.isArray(kept))
        ui.locks.set(age, locksNow(age, kept.filter((x) => typeof x === 'string').slice(0, 5000)))
    }
  }
  // A second tap in the same moment is the same wish, not a new one. Saving and
  // copying count as one, because the button changes under the finger.
  const last = new Map()
  const once =
    (name, act) =>
    (...args) => {
      const now = performance.now()
      if (now - (last.get(name) ?? -1e9) < 450) return
      last.set(name, now)
      return act(...args)
    }

  // An unknown or full library answers with words, never with silence.
  const safe =
    (act) =>
    (...args) => {
      commit()
      try {
        act(...args)
      } catch (e) {
        if (ui.sheet === 'item' && !library.has(ui.item)) ui.sheet = 'mine'
        draw()
        board.toast(e.message)
      }
    }

  const board = createBoard(root, {
    age: (id) => void open(id),
    part(id) {
      commit()
      const again = ui.mode === 'shape' && ui.part === id
      ui.mode = 'shape'
      // Beside the dragon there is nothing to win by folding it away.
      ui.tray = !(again && ui.tray) || beside.matches
      if (!again) {
        pick(id)
        measure()
        if (id === 'all') stage?.home()
        else stage?.focus(id)
      }
      draw()
      handle(true)
    },
    move() {
      commit()
      const again = ui.mode === 'move' && ui.tray
      ui.mode = again ? 'shape' : 'move'
      ui.tray = true
      draw()
      if (!again) stage?.focus('all')
      handle(true)
    },
    far() {
      stage?.home()
      draw()
    },
    preview: (id, v) => preview(id, v),
    choose(id, v) {
      commit()
      ui.control = id
      apply(change(line().current, { [id]: v }))
    },
    /** All the choices of one feature, with pictures. */
    browse(id) {
      commit()
      ui.control = id
      ui.choose = { id, text: '', group: '' }
      sheet('choose')
    },
    sift(patch) {
      Object.assign(ui.choose, patch)
      ui.reach = 0
      draw()
    },
    choosePicked(v) {
      const { id } = ui.choose
      const f = featureOf(ui.age, id)
      sheet(null)
      if (apply(change(line().current, { [id]: v })))
        board.toast(`${f.name}: ${f.options.find((o) => o.id === v).name}`, ['Angre', undo], true)
    },
    group(name) {
      const first = cats()
        .find((c) => c.id === ui.part)
        ?.features.find((f) => (f.group ?? '') === name)
      if (first) pick(ui.part, -1, first.id)
    },
    /** A dragon with settings from another version is shaped here as a copy. The saved one stays. */
    reopen(id) {
      commit()
      const name = savedDraft()?.name
      const next = without(line().current, id)
      if (!line().commit(next, null)) return
      settle(line().current)
      board.toast(
        name ? `Dette er nå en kopi. ${name} er ikke endret.` : 'Delen kan formes her igjen.',
        ['Angre', undo],
        true,
      )
    },
    settle: () => commit(),
    clear(id) {
      commit()
      const f = featureOf(ui.age, id)
      apply(change(line().current, { [id]: f.neutral }))
      board.toast(`${f.name} er tilbake til original`, ['Angre', undo], true)
    },
    clearAll() {
      commit()
      const next = original(line().current, locks())
      const text = same(next, fresh(ui.age))
        ? 'Alt er tilbake til original'
        : 'Tilbake til original, uten det som er låst'
      if (apply(next, true)) board.toast(text, ['Angre', undo], true)
    },
    begin(id) {
      commit()
      apply(startFrom(line().current, id, locks()), true)
    },
    lock(id) {
      const now = locks()
      const on = !now.includes(id)
      ui.locks.set(ui.age, on ? [...now, id] : now.filter((x) => x !== id))
      keepLocks()
      draw()
      if (on)
        board.toast(
          `${featureOf(ui.age, id).name} er låst. Forslag, Smidig, Kraftig og Original endrer den ikke.`,
        )
    },
    lockPart(id) {
      const ids = cats()
        .find((c) => c.id === id)
        .features.map((f) => f.id)
      const now = locks()
      const all = ids.every((x) => now.includes(x))
      ui.locks.set(ui.age, all ? now.filter((x) => !ids.includes(x)) : [...new Set([...now, ...ids])])
      keepLocks()
      ideas({ seed: ui.idea.seed, sizes: ui.idea.sizes, quiet: true })
    },
    undo,
    redo,
    run() {
      if (!stage) return
      stage.run(!stage.playing)
      draw()
    },
    clip(name) {
      if (!stage) return
      stage.play(name)
      if (!stage.playing) stage.run(true)
      draw()
    },
    seek(v) {
      if (!stage) return
      if (stage.playing) stage.run(false)
      stage.seek(v)
      draw()
    },
    clay() {
      ui.clay = !ui.clay
      stage?.clay(ui.clay)
      draw()
    },

    // Before and after: the same dragon twice, on each side of a line.
    wipe() {
      commit()
      ui.wipe = ui.wipe ? null : { from: changedFrom() ? 'saved' : 'original', split: null }
      rewipe()
      draw()
      if (ui.wipe && same(before(), draft()))
        board.toast('Dragen er lik originalen nå. Endre noe, så ser du forskjellen.')
    },
    before() {
      if (!ui.wipe || !savedDraft()) return
      ui.wipe.from = ui.wipe.from === 'saved' ? 'original' : 'saved'
      rewipe()
      draw()
    },
    split(at) {
      if (!ui.wipe) return
      ui.wipe.split = at
      split()
    },

    // Suggestions.
    ideas: (patch) => ideas(patch),
    pickIdea(n) {
      ui.idea.pick = ui.idea.pick === n ? -1 : n
      draw()
    },
    evolve() {
      const next = ui.idea.list[ui.idea.pick]
      if (!next) return
      ideas({ base: next })
      board.toast('Seks nye som ligner på den du valgte')
    },
    backIdea() {
      const was = ui.idea.past.pop()
      if (!was) return
      Object.assign(ui.idea, was)
      queue.clear()
      draw()
    },
    asking(what) {
      ui.asking = ui.asking === what ? null : what
      draw()
    },
    useIdea() {
      const chosen = ui.idea.list[ui.idea.pick]
      if (!chosen) return
      const next = carry(chosen, line().current)
      const code = ui.idea.code
      sheet(null)
      if (apply(next, true)) board.toast('Forslaget er på dragen', ['Angre', undo], true)
      ui.made = { code, draft: next }
      draw()
    },
    copyCode(code) {
      Promise.resolve(navigator.clipboard?.writeText(code) ?? Promise.reject()).then(
        () => board.toast('Koden er kopiert'),
        () => board.toast('Marker koden og kopier den selv.'),
      )
    },
    async useCode(text) {
      let found
      try {
        found = fromCode(text)
      } catch (e) {
        return board.toast(e.message)
      }
      const age = ageOf(found.draft)
      if (!has(age)) return board.toast(`Koden gjelder ${ages[age].name}. Den modellen mangler her.`)
      if (age !== ui.age && !(await open(age))) return
      if (!ready()) return
      ui.locks.set(age, found.locks)
      const { draft: base, style, strength, scope, sizes, seed } = found
      keepLocks()
      ideas({ base, style, strength, scope, sizes, seed })
      sheet('suggest')
    },

    files: (list) => load(list),
    forget: async () => {
      era++
      const gone = await remember.clear()
      files.clear()
      known.clear()
      stage?.forget()
      ui.stored = ui.busy = false
      ui.wipe = null
      ui.sheet = null
      await open(ui.age)
      board.toast(gone ? 'Modellene er fjernet fra denne enheten' : 'Modellene er lukket')
    },
    sheet(id) {
      commit()
      if (id === 'suggest') ideas({ base: line().current })
      if (id !== 'mine' || ui.sheet !== 'item') ui.picking = null
      sheet(id)
    },

    // The library.
    filter(patch) {
      Object.assign(ui.filter, patch)
      ui.reach = 0
      draw()
    },
    reach(n) {
      ui.reach = n
    },
    need,
    item(id) {
      // The finger that deleted one dragon must not open the next.
      if (performance.now() < quiet) return
      ui.item = id
      sheet('item')
    },
    favourite: safe((id, favourite) => {
      library.describe(id, { favourite })
      draw()
    }),
    describe: safe((id, facts) => {
      library.describe(id, facts)
      draw()
      kept()
    }),
    keepNow() {
      commit()
      const it = changedFrom()
      if (it) this.replace(it.id)
      else sheet('mine', true)
    },
    save: once(
      'make',
      safe((name) => {
        const now = line().current
        const code = ui.made && same(ui.made.draft, now) ? ui.made.code : ''
        const it = library.add({ name: name || `${ages[ui.age].name} ${library.size + 1}`, draft: now, code })
        // A new dragon made from a saved one starts here. Otherwise all the steps led to it.
        if (line().note) line().open(it.id)
        else line().name(it.id)
        keepWork()
        // A search must not hide what was just saved.
        ui.filter = { ...ui.filter, text: '', age: '', folder: '', tag: '', favourite: false }
        draw()
        need(it.draft)
        kept(`${it.name} er lagret`)
      }),
    ),
    async openDraft(id) {
      commit()
      if (!library.has(id)) return sheet('mine')
      const it = library.get(id)
      const age = ageOf(it.draft)
      sheet(null)
      if (!(await open(age))) return
      const moved = apply(it.draft)
      line().open(id)
      keepWork()
      draw()
      if (!ready()) return board.toast(`${it.name} er klar når du har valgt modellen`)
      board.toast(`${it.name} er åpnet`, moved ? ['Angre', undo] : undefined, true)
    },
    replace: safe((id) => {
      const before = library.get(id)
      if (same(before.draft, line().current)) return board.toast(`${before.name} er allerede helt lik`)
      library.update(id, line().current)
      line().name(id)
      keepWork()
      draw()
      kept(`${before.name} er lagret`, [
        'Angre',
        safe(() => {
          library.putBack(before)
          draw()
        }),
      ])
    }),
    restore: safe((id, at) => {
      const before = library.get(id)
      const now = library.restore(id, at).draft
      // The dragon on the screen is this one, so it follows along.
      const shown = line().note === id ? line().current : null
      if (shown) apply(now)
      draw()
      kept(`${before.name} er tilbake til den versjonen`, [
        'Angre',
        safe(() => {
          library.putBack(before)
          if (shown && ageOf(shown) === ui.age && same(line().current, now)) apply(shown)
          draw()
        }),
      ])
    }),
    duplicate: once(
      'make',
      safe((id) => {
        const it = library.duplicate(id)
        ui.item = it.id
        draw()
        kept(`${it.name} er laget`)
      }),
    ),
    remove: once(
      'remove',
      safe((id) => {
        const { name } = library.get(id)
        const back = library.remove(id)
        quiet = performance.now() + 450
        sheet('mine')
        kept(`${name} er slettet`, [
          'Angre',
          safe(() => {
            back()
            draw()
          }),
        ])
      }),
    ),
    download: safe((id) => {
      const it = library.get(id)
      hand(`${it.name}.dragon.json`, exportDraft(it.name, it.draft))
    }),
    backup: safe(() => hand('Dragon-Library.json', library.backup())),
    async bring(list) {
      const names = []
      const problems = []
      for (const file of list) {
        try {
          if (file.size > biggestBackup) throw new TypeError('Filen er for stor.')
          const text = await file.text()
          if (text.length > limits.file || isBackupText(text)) {
            const { added, known: had, bad } = library.bringBackup(text)
            names.push(`${added} drager${had ? ` (${had} fantes fra før)` : ''}`)
            if (bad) problems.push(`${bad} kunne ikke leses.`)
          } else names.push(library.add(importDraft(text)).name)
        } catch (e) {
          const text = e instanceof SyntaxError ? 'Filen er ikke et lesbart utkast.' : e.message
          problems.push(list.length > 1 ? `${file.name}: ${text}` : text)
        }
      }
      sheet('mine')
      const text = [names.length ? `${names.join(', ')} er hentet inn.` : '', ...problems]
      if (problems.length) board.toast(text.filter(Boolean).join(' '))
      else if (names.length) kept(text[0])
    },

    // Two dragons with one camera, one light and one movement.
    pairScreen: safe((id) => {
      const it = library.get(id)
      void pair({ id: null, name: 'Dragen din nå', draft: line().current }, { ...it })
    }),
    pickPair(id) {
      const { name } = library.get(id)
      ui.picking = { id, name }
      sheet('mine')
    },
    pairWith: safe((id) => void pair(library.get(ui.picking.id), library.get(id))),
    swap() {
      const { a, b } = ui.pair
      void pair(b, a)
    },
    copy: safe((ids) => {
      const { a, b } = ui.pair
      const next = copyTo(a.draft, b.draft, ids)
      const text = `${ids.length} ${ids.length === 1 ? 'egenskap' : 'egenskaper'} er kopiert`
      // Undo may come after the two have changed places.
      const again = (x) =>
        x.id === null ? { ...x, draft: line().current } : { ...x, draft: library.get(x.id).draft }
      const refresh = () => ui.pair && void pair(again(ui.pair.a), again(ui.pair.b))
      if (a.id) {
        const before = library.get(a.id)
        library.update(a.id, next)
        kept(text, [
          'Angre',
          safe(() => {
            library.putBack(before)
            refresh()
          }),
        ])
      } else {
        line().commit(next)
        keepWork()
        kept(text, [
          'Angre',
          () => {
            if (!same(line().current, next)) return
            if (!ui.pair) return undo()
            line().undo()
            keepWork()
            refresh()
          },
        ])
      }
      void pair({ ...a, draft: next }, b)
    }),
    even() {
      ui.even = !ui.even
      const { a, b } = ui.pair
      void pair(a, b)
    },
    endPair: leavePair,
  })

  let stage = null
  try {
    stage = createStage(board.canvas, { reduced })
  } catch {
    board.toast('3D virker ikke i denne nettleseren.')
  }

  const isBackupText = (text) => {
    try {
      return isBackup(JSON.parse(text))
    } catch {
      return false
    }
  }
  // A page shown inside another one is not allowed to save files, and gets no error either.
  function hand(name, text) {
    if (globalThis.self === globalThis.top || studio) return board.download(name, text)
    Promise.resolve(navigator.clipboard?.writeText(text) ?? Promise.reject()).then(
      () => board.toast('Filer kan ikke lagres i denne visningen. Innholdet er kopiert som tekst.'),
      () => board.toast('Filer kan ikke lagres i denne visningen.'),
    )
  }
  // Never claims that something is kept when the browser refused.
  let warned = false
  async function kept(text = '', action) {
    await library.settled()
    if (library.saved) warned = false
    else {
      if (text || !warned)
        board.toast('Nettleseren kunne ikke lagre dette. Last ned det du vil beholde.', action)
      warned = true
      return
    }
    if (text) board.toast(text, action)
  }

  /** The extra files each module asks for, and how many are missing. */
  function filesHere() {
    const all = new Map()
    for (const f of moduleFiles()) {
      const now = all.get(f.module) ?? { name: moduleOf(f.module).name ?? f.module, total: 0, missing: 0 }
      now.total++
      if (!known.has(f.id)) now.missing++
      all.set(f.module, now)
    }
    return [...all.values()]
  }
  const ready = () => !!stage?.profile && stage.profile.id === ui.age
  const has = (id) => known.has(id) || !!stage?.ready(id)
  function draw() {
    if (ui.sheet === 'item' && !library.has(ui.item)) ui.sheet = 'mine'
    const items = ui.sheet === 'mine' ? library.list({ ...ui.filter, folder: folderFilter() }) : []
    if (!cats().some((c) => c.id === ui.part)) ui.part = 'all'
    syncWipe()
    board.draw({
      ...ui,
      ages: profiles
        .filter((p) => !studio || belongs(p.id) || has(p.id))
        .map((p) => ({ id: p.id, name: ages[p.id]?.name ?? p.id, has: has(p.id) })),
      categories: cats(),
      draft: draft(),
      locks: locks(),
      closed: closedIn(draft()),
      dimmed: ready() ? stage.held : [],
      extraFiles: filesHere(),
      canUndo: line().canUndo && !ui.live,
      canRedo: line().canRedo && !ui.live,
      ready: ready() || !!ui.pair,
      has,
      clips: ready() ? stage.clips : Object.keys(clips),
      clip: stage?.clip ?? 'idle',
      playing: !!stage?.playing && (ready() || !!ui.pair),
      near: (stage?.view.zoom ?? 1) > 1.05,
      color: !ready() || stage.hasColor,
      progress: ready() ? stage.progress : 0,
      wipe: ui.wipe && ready() && { from: from(), choice: !!savedDraft() },
      items,
      item: ui.sheet === 'item' ? library.get(ui.item) : null,
      total: library.size,
      folders: ui.sheet ? library.folders() : [],
      tags: ui.sheet ? library.tags() : [],
      changed: changedFrom(),
      kin: savedDraft() && !changedFrom() ? { id: line().note, name: savedDraft().name } : null,
      unsaved: ready() && !kin(),
      now: line().current,
      picture,
      compare,
      saved: library.saved,
      unread: library.unread,
      oldUnread: library.oldUnread,
    })
    stage?.rest(!!ui.sheet)
    measure()
    if (ui.wipe) split()
    if (ui.pair && stage?.versus) board.pair(ui.pair, stage.versus)
  }
  // An empty choice means every folder, a line break means those without one.
  const folderFilter = () =>
    ui.filter.folder === '' ? null : ui.filter.folder === '\n' ? '' : ui.filter.folder
  /** Nothing to save: the plain dragon, or exactly a saved one. */
  function kin() {
    const now = draft()
    const it = savedDraft()
    return it ? same(it.draft, now) : same(now, fresh(ui.age)) || library.holds(now)
  }
  function changedFrom() {
    const it = savedDraft()
    return it && !same(it.draft, draft()) ? { id: it.id, name: it.name } : null
  }

  // One picture per frame, so a long list never locks the page. They are kept
  // on the device, so a list can be shown without loading the models behind it.
  const pictures = new Map()
  const queue = new Map()
  const keyOf = pictureKey
  const picture = (d, part) => pictures.get(keyOf(d, part)) ?? null
  let painting = 0
  function need(d, part) {
    if (picture(d, part)) return
    queue.set(keyOf(d, part), { d, part })
    if (!painting) painting = requestAnimationFrame(paint)
  }
  function show(key, src) {
    if (pictures.size > 300) pictures.delete(pictures.keys().next().value)
    pictures.set(key, src)
    board.picture(key, src)
  }
  async function paint() {
    const [key, job] = queue.entries().next().value ?? []
    if (job) {
      const { d, part } = job
      queue.delete(key)
      const old = disk ? await disk.get('pictures', key).catch(() => null) : null
      if (typeof old === 'string' && old.startsWith('data:image/jpeg')) show(key, old)
      else {
        const made = ready() && ageOf(d) === ui.age ? stage.picture(d, part) : null
        // Its colours are still being read. It gets a new turn after the others.
        if (made === undefined) queue.set(key, job)
        else if (made) {
          show(key, made)
          // Suggestions come and go. Only pictures of saved dragons are kept.
          const whole =
            stage.hasColor && !missingIn(d).length && moduleFiles(stage.profile).every((f) => known.has(f.id))
          if (whole && !['suggest', 'choose'].includes(ui.sheet))
            disk?.put('pictures', key, made).catch(() => {})
        }
      }
    }
    painting = queue.size ? requestAnimationFrame(paint) : 0
  }
  async function prune() {
    if (!disk) return
    try {
      const used = new Set()
      for (const r of library.list()) {
        used.add(keyOf(r.draft))
        for (const v of library.get(r.id).versions) used.add(keyOf(v.draft))
      }
      for (const key of await disk.keys('pictures')) if (!used.has(key)) await disk.remove('pictures', key)
    } catch {}
  }

  let quiet = 0
  function sheet(id, naming = false) {
    // Half-written facts about a dragon are kept, however the page is left.
    board.flush()
    ui.sheet = id ?? null
    if (!id) queue.clear()
    draw()
    handle()
    if (naming) board.naming()
  }

  function ideas({ base, seed = newSeed(), sizes, quiet: same6 = false, ...patch }) {
    const { past, ...was } = ui.idea
    if (was.list.length && ui.sheet === 'suggest' && !same6) ui.idea.past = [...past, was].slice(-20)
    else if (ui.sheet !== 'suggest') ui.idea.past = []
    Object.assign(ui.idea, patch, { seed, sizes })
    if (base) ui.idea.base = base
    // A category this age does not have falls back to everything.
    if (ui.idea.scope !== 'size' && !cats().some((c) => c.id === ui.idea.scope)) ui.idea.scope = 'all'
    const { style, strength, scope } = ui.idea
    const from = ageOf(ui.idea.base ?? draft()) === ui.age ? (ui.idea.base ?? draft()) : draft()
    const request = { draft: from, style, strength, scope, locks: held(from), sizes, seed }
    ui.idea.base = from
    ui.idea.list = suggest(request)
    ui.idea.code = toCode(request)
    ui.idea.pick = -1
    queue.clear()
    draw()
  }

  const from = () => (ui.wipe?.from === 'saved' && savedDraft() ? 'saved' : 'original')
  const before = () => (from() === 'saved' ? savedDraft().draft : fresh(ui.age))
  // What stands behind the line follows the library: saved, restored or deleted.
  let behind = ''
  function syncWipe() {
    if (ui.wipe && ready() && !ui.pair && behind !== keyOf(before())) rewipe()
  }
  /** The line, inside the free part of the picture. It starts across the chosen part. */
  function split() {
    if (!stage?.versus || !ui.wipe) return
    const { left, right } = board.area()
    const w = root.clientWidth
    if (ui.wipe.split === null) {
      const x = stage.middle(stage.view.zoom > 1.05 ? ui.part : 'all')
      ui.wipe.split = Math.max(left + 70, Math.min(right - 90, x)) / w
    }
    const at = Math.max(left + 4, Math.min(right - 4, ui.wipe.split * w))
    stage.split(at / w)
    board.split(at, left, right)
  }
  function rewipe() {
    if (!stage || ui.pair) return
    behind = ''
    if (!ui.wipe || !ready()) return void stage.against(null)
    behind = keyOf(before())
    stage.against({ draft: before(), mode: 'wipe' })
    split()
  }
  async function pair(a, b) {
    const gone = [a, b].map((x) => ageOf(x.draft)).find((age) => !has(age))
    if (gone) return board.toast(`${ages[gone].name} mangler modell. Velg filen først.`)
    const mine = ++turn
    board.flush()
    ui.sheet = null
    ui.picking = null
    ui.wipe = null
    board.handle(null)
    for (const x of [a, b]) {
      await prepare(ageOf(x.draft))
      if (mine !== turn) return
    }
    stage.show(ageOf(a.draft), a.draft)
    stage.set(a.draft)
    stage.select(null)
    if (
      !stage.against({ draft: b.draft, mode: 'stack', even: ui.even && ageOf(a.draft) !== ageOf(b.draft) })
    ) {
      ui.pair = null
      return void open(ui.age)
    }
    stage.trim()
    if (!ui.pair) stage.home()
    ui.pair = {
      a: { ...a, age: ageOf(a.draft) },
      b: { ...b, age: ageOf(b.draft) },
      diff: compare(a.draft, b.draft),
    }
    draw()
  }

  function leavePair() {
    ui.pair = null
    board.pair(null)
    void open(ui.age)
  }

  // Every change goes through the same three steps: show it, finish it, keep it.
  function preview(id, v) {
    ui.control = id
    ui.live = change(draft(), { [id]: v })
    stage?.calm(true)
    if (ready()) stage.set(ui.live)
    draw()
  }
  const keepWork = () => library.keep(line().current, line().note)
  let changes = 0
  function commit() {
    if (!ui.live) return
    changes++
    const next = ui.live
    ui.live = null
    stage?.calm(false)
    if (line().commit(next)) {
      board.untie()
      keepWork()
      kept()
    }
    draw()
  }
  function cancel() {
    if (!ui.live) return
    changes++
    ui.live = null
    stage?.calm(false)
    if (ready()) stage.set(line().current)
    draw()
  }
  function settle(next, soft = false) {
    changes++
    board.untie()
    ui.live = null
    stage?.calm(false)
    keepWork()
    kept()
    if (ready()) {
      stage.set(next, soft)
      if (!soft) stage.refocus()
    }
    draw()
  }
  function apply(next, soft) {
    cancel()
    const moved = line().commit(next)
    settle(line().current, soft)
    return moved
  }
  function undo() {
    cancel()
    const next = line().undo()
    if (next) settle(next)
  }
  function redo() {
    cancel()
    const next = line().redo()
    if (next) settle(next)
  }

  function pick(id, vertex = -1, control = null) {
    const part = cats().find((c) => c.id === id)
    if (!part) return
    if (control) ui.control = control
    else if (ui.part !== id || !part.features.some((f) => f.id === ui.control)) {
      // One that can be pulled, so the arrow has something to show.
      const [first] = part.features
      const near = part.features.filter((f) => f.group === first.group && f.type === 'range')
      // Some have nothing to act on with the choices the dragon has now.
      const works = ready() && near.find((f) => stage.select(id, vertex, f.id) >= 0)
      ui.control = (works || near[0] || first).id
    }
    ui.part = id
    if (ready()) ui.vertex = stage.select(id, vertex, ui.control)
    draw()
    handle(true)
  }

  // The arrow shows which way to pull, worked out from the model itself.
  let way = null
  function handle(measureAgain = false) {
    if (
      !ready() ||
      ui.part === 'all' ||
      ui.vertex < 0 ||
      featureOf(ui.age, ui.control)?.type !== 'range' ||
      ui.mode !== 'shape' ||
      ui.sheet ||
      ui.pair ||
      (!ui.tray && !ui.live)
    ) {
      board.handle(null)
      return
    }
    if (measureAgain || !way) way = stage.direction(ui.control, ui.vertex)
    board.handle({
      ...stage.where(ui.vertex),
      way,
      feature: featureOf(ui.age, ui.control),
      vertex: ui.vertex,
      value: read(draft(), ui.control),
      held: !!ui.live,
    })
  }

  let turn = 0
  let spoiled = false
  async function prepare(id) {
    if (!stage || stage.ready(id) || !known.has(id)) return true
    ui.busy = true
    draw()
    try {
      const bytes = files.get(id) ?? (await remember.one(id))
      // Without its colours or a pattern the dragon still opens. The file is asked for again.
      const extra = async (name) => {
        if (!known.has(name)) return undefined
        try {
          return files.get(name) ?? (await remember.one(name))
        } catch {
          known.delete(name)
          spoiled = true
          return undefined
        }
      }
      const texture = id === 'adult-parts' ? await extra('texture') : undefined
      const added = new Map()
      for (const f of moduleFiles(profiles.find((p) => p.id === id))) {
        const got = await extra(f.id)
        if (got) added.set(f.id, got)
      }
      await stage.prepare(id, bytes, texture, added)
    } catch {
      return false
    } finally {
      ui.busy = false
    }
    return true
  }
  async function open(id) {
    const mine = ++turn
    commit()
    board.untie()
    if (!profiles.some((p) => p.id === id)) return false
    const other = ui.age !== id
    ui.age = id
    ui.pair = null
    board.pair(null)
    if (other) {
      board.hush()
      stage?.focus('all')
      ui.part = 'all'
      ui.control = 'size'
    }
    const fine = await prepare(id)
    // A newer choice was made while this one was loading.
    if (mine !== turn) return false
    if (!fine) known.delete(id)
    if (!fine) board.toast(`${ages[id].name} kunne ikke åpnes. Velg filen på nytt.`)
    if (spoiled)
      board.toast('Et bilde på enheten er skadet og blir ikke brukt. Velg filen på nytt under Modellfiler.')
    else if (known.has('texture') && id === 'adult-parts' && stage?.ready(id) && !stage.colored(id))
      board.toast('Fargebildet kunne ikke leses. Dragen vises uten farger.')
    spoiled = false
    stage?.show(id, line().current)
    if (ready()) stage.set(line().current)
    if (!cats().some((c) => c.id === ui.part)) ui.part = 'all'
    pick(ui.part)
    rewipe()
    stage?.trim()
    draw()
    return true
  }

  let era = 0
  async function load(list, persist = true) {
    if (!list.length) return
    const mine = era
    ui.busy = true
    draw()
    let result = { found: new Map(), problems: ['Filene kunne ikke leses.'] }
    try {
      result = await readFiles(list)
    } finally {
      ui.busy = false
    }
    // The models were removed while these were being read.
    if (mine !== era) return draw()
    const { found, problems } = result
    if (found.size) {
      take(found)
      const models = preferred.filter((id) => found.has(id))
      sheet(null)
      await open(models.includes(ui.age) || !models.length ? ui.age : models[0])
      const stored = persist && (await remember.save(found))
      if (mine === era) {
        ui.stored ||= stored
        // Safe on the device now, so the copies in memory can go.
        if (stored) for (const k of found.keys()) files.delete(k)
      } else await remember.clear()
    }
    draw()
    if (problems.length) board.toast(problems.join(' '))
    else if (persist && !studio && ready() && stage.hasColor)
      board.toast('Trykk på dragen, og dra for å forme')
    return ready() && found.has(ui.age) && !problems.length
  }
  function take(found) {
    // A picture that arrives after its model means the model is built again.
    const late = [...found.keys()].some((k) => k.includes('/'))
    const colours = found.has('texture') && known.has('adult-parts') && !stage?.colored('adult-parts')
    if (stage && (late || colours)) {
      stage.show(null)
      stage.forget()
      // The small pictures lacked it too.
      pictures.clear()
    }
    for (const [k, v] of found) {
      files.set(k, v)
      known.add(k)
    }
  }

  function measure() {
    const area = board.area()
    if (root.querySelector('.parts-link') && !ui.pair && root.clientHeight > 520 && root.clientWidth < 480) {
      const pad = root.clientWidth < 360 ? 28 : 17
      area.left += pad
      area.right -= pad
      area.top += 24
      area.bottom -= 10
    }
    stage?.resize(root.clientWidth, root.clientHeight, area, globalThis.devicePixelRatio || 1)
  }
  const watch = new ResizeObserver(() => {
    measure()
    if (ui.wipe) split()
    if (ui.pair && stage?.versus) board.pair(ui.pair, stage.versus)
  })
  watch.observe(root)
  if (stage) {
    stage.events.frame = () => {
      board.progress(stage.progress)
      handle()
    }
    // Other wings or horns are on: the arrow finds its place again.
    stage.events.reshaped = (vertex) => {
      ui.vertex = vertex
      way = null
    }
    stage.events.clip = () => started && draw()
    stage.events.broken = (whole) => {
      queueMicrotask(() => {
        if (whole) {
          stage.forget()
          void open(ui.age)
        } else if (started) draw()
      })
      board.toast('En tilleggsdel virker ikke og er slått av. Dragen er som før.')
    }
  }

  const stop = gestures(board.canvas, {
    down(x, y) {
      stage?.hold()
      if (!ready() || ui.pair) return 'turn'
      // To the left of the line stands the dragon as it was.
      if (ui.wipe && x < stage.versus?.split * root.clientWidth) return 'turn'
      const hit = stage.touch(x, y)
      if (!hit?.part) return hit ? 'body' : 'turn'
      return { ...hit, x }
    },
    tap(hit) {
      if (hit?.part) {
        ui.mode = 'shape'
        ui.tray = true
        const other = ui.part !== hit.part
        pick(hit.part, hit.vertex)
        if (other && !ui.wipe) stage.focus(hit.part, false)
        draw()
      } else if (hit === 'body') board.toast('Denne delen kan ikke formes ennå')
    },
    grab(hit) {
      ui.mode = 'shape'
      ui.tray = true
      if (hit.part !== ui.part) pick(hit.part, hit.vertex)
      else ui.vertex = stage.select(hit.part, hit.vertex, ui.control)
      draw()
      // Two choices in one part, such as length and spread: the first pull decides.
      const closed = closedIn(line().current)
      const group = featureOf(ui.age, ui.control)?.group
      const list = cats()
        .find((c) => c.id === hit.part)
        .features.filter(
          (f) =>
            f.type === 'range' && f.group === group && !closed.includes(f.module) && shown(line().current, f),
        )
        .sort((a, b) => (b.id === ui.control) - (a.id === ui.control))
        .slice(0, 4)
        .map((f) => ({ id: f.id, way: stage.direction(f.id, hit.vertex) }))
        .filter((x) => x.way)
      return { list, side: hit.x < root.clientWidth / 2 ? -1 : 1, age: ui.age, changes, control: null }
    },
    pull(grip, dx, dy) {
      // Another finger chose something else or pressed undo in the meantime.
      if (grip.changes !== changes || grip.age !== ui.age || ui.sheet || ui.pair || !grip.list.length) return
      if (grip.control && grip.control !== ui.control) return
      const far = Math.hypot(dx, dy)
      if (!grip.control) {
        if (far < 5) return
        const along = (w) => (w.length ? Math.abs(dx * w.x + dy * w.y) / far : 0)
        const now = grip.list.find((x) => x.id === ui.control)
        let chosen = grip.list.reduce((a, b) => (along(b.way) > along(a.way) ? b : a))
        // The selected one wins unless another fits the pull clearly better.
        if (now && along(now.way) > along(chosen.way) - 0.25) chosen = now
        ui.control = grip.control = chosen.id
        grip.from = read(line().current, chosen.id)
        way = chosen.way
        // Pulled across the arrow: outwards or upwards means more.
        if (along(way) < 0.4)
          way = Math.abs(dx) > Math.abs(dy) ? { x: grip.side, y: 0, length: 0 } : { x: 0, y: -1, length: 0 }
      }
      // The part follows the finger's direction. The reach is the same for
      // every part, so small ones are as easy to set as large ones.
      const f = featureOf(ui.age, grip.control)
      const raw = grip.from + (((dx * way.x + dy * way.y) / 130) * (f.max - f.min)) / 2
      preview(grip.control, Math.abs(raw - f.neutral) < 0.035 ? f.neutral : raw)
    },
    drop() {
      commit()
      way = null
      handle(true)
    },
    cancel,
    turn: (dx, dy) => stage?.turn(dx, dy),
    release(speed) {
      if (!reduced) stage?.spin(speed)
      way = null
      handle(true)
    },
    pinch: (k) => stage?.zoom(stage.view.zoom * k),
    pinched: draw,
  })
  const keys = (e) => {
    if (document.querySelector('dialog[open]')) return
    if (ui.sheet) {
      if (e.key === 'Escape') sheet(null)
      return
    }
    if (ui.pair && e.key === 'Escape') return leavePair()
    if (e.target.closest?.('input:not([type=range]), select')) return
    const step = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[e.key]
    if (step && e.target === board.canvas) {
      e.preventDefault()
      stage?.turn(...step)
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !ui.pair) {
      e.preventDefault()
      if (e.shiftKey) redo()
      else undo()
    }
  }
  addEventListener('keydown', keys)
  const leave = () => {
    board.flush()
    commit()
  }
  addEventListener('pagehide', leave)
  const wake = () => {
    if (document.visibilityState === 'visible') library.refresh()
    else leave()
  }
  document.addEventListener('visibilitychange', wake)

  started = true
  const begun = (async () => {
    ui.busy = true
    draw()
    const mine = era
    await takeUp()
    const there = await remember.names()
    if (mine !== era) return
    for (const k of there) known.add(k)
    ui.stored = there.length > 0
    ui.busy = false
    await open(preferred.find((id) => known.has(id)) ?? preferred[0])
    if (library.oldUnread || library.unread)
      board.toast('Noen lagrede drager kunne ikke leses. De er ikke endret.')
    void prune()
  })()

  return {
    begun,
    ui,
    get stage() {
      return stage
    },
    library,
    disk,
    draft,
    open,
    load,
    preset(patch, name) {
      if (!ready() || ui.pair || ui.sheet) return false
      commit()
      const skip = held(line().current)
      const entries = Object.entries(patch).filter(([key]) => featureOf(ui.age, key) && !skip.includes(key))
      if (!entries.length) return false
      ui.mode = 'shape'
      pick('all')
      apply(change(line().current, Object.fromEntries(entries)))
      stage.home()
      if (skip.length) board.toast(`${name} · låste valg beholdt`)
      return true
    },
    draw,
    features: () => featuresOf(ui.age),
    categoryOf,
    stop() {
      stop()
      watch.disconnect()
      removeEventListener('keydown', keys)
      removeEventListener('pagehide', leave)
      document.removeEventListener('visibilitychange', wake)
      cancelAnimationFrame(painting)
      disk?.close()
      stage?.dispose()
    },
  }
}
