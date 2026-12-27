import { profiles } from '../dragon-creator-model/index.mjs'
import { createBoard } from './board.mjs'
import {
  ageOf,
  change,
  compare,
  copyTo,
  createHistory,
  exportDraft,
  fresh,
  importDraft,
  limits,
  read,
  same,
  startFrom,
} from './drafts.mjs'
import { ages, categoriesFor, categoryOf, clips, featureOf, featuresOf } from './features.mjs'
import { readFiles, shelf } from './files.mjs'
import { gestures } from './gestures.mjs'
import { browserStore, isBackup, oldKey, openLibrary } from './library.mjs'
import { fromCode, newSeed, suggest, toCode } from './random.mjs'
import { createStage } from './stage.mjs'

const preferred = ['adult-parts', 'adult', 'young', 'baby']
const biggestBackup = 12 * 2 ** 20

/** Joins the picture, the panel and the drafts. Returns handles for tests. */
export async function start(root, { store, old, remember = shelf } = {}) {
  const reduced = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  let library = null
  const disk = store === undefined ? await browserStore((id) => library?.reread(id)) : store
  library = await openLibrary({
    store: disk,
    old: old === undefined ? readOldText() : old,
    changed: () => started && draw(),
  })
  let started = false
  // Bytes are only held here when the browser cannot keep them for us.
  const files = new Map()
  const known = new Set()
  const lines = new Map(profiles.map((p) => [p.id, createHistory(library.work(p.id))]))
  // The named draft each age was opened from, to offer saving back into it.
  const opened = new Map()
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
    // Size is a choice of its own, so chance leaves it alone until asked.
    locks: new Map(profiles.map((p) => [p.id, ['size']])),
    idea: { style: 'free', strength: 'medium', scope: 'all', list: [], pick: -1, code: '' },
  }
  const line = () => lines.get(ui.age)
  const draft = () => ui.live ?? line().current
  const cats = () => categoriesFor(ui.age)
  const locks = () => ui.locks.get(ui.age)
  const link = (age, id) => opened.set(age, { id, depth: lines.get(age).depth })
  const savedDraft = () => {
    const it = opened.get(ui.age)
    return it && library.has(it.id) ? library.get(it.id) : null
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
      ui.tray = !(again && ui.tray)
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
    settle: () => commit(),
    clear(id) {
      commit()
      const f = featureOf(ui.age, id)
      apply(change(line().current, { [id]: f.neutral }))
      board.toast(`${f.name} er tilbake til original`, ['Angre', undo], true)
    },
    clearAll() {
      commit()
      if (apply(fresh(ui.age), true)) board.toast('Alt er tilbake til original', ['Angre', undo], true)
    },
    begin(id) {
      commit()
      apply(startFrom(line().current, id), true)
    },
    lock(id) {
      const now = locks()
      ui.locks.set(ui.age, now.includes(id) ? now.filter((x) => x !== id) : [...now, id])
      draw()
    },
    lockPart(id) {
      const ids = cats()
        .find((c) => c.id === id)
        .features.map((f) => f.id)
      const now = locks()
      const all = ids.every((x) => now.includes(x))
      ui.locks.set(ui.age, all ? now.filter((x) => !ids.includes(x)) : [...new Set([...now, ...ids])])
      ideas({})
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
      ui.wipe = ui.wipe ? null : { from: 'original', split: 0.5 }
      if (ui.wipe && changedFrom()) ui.wipe.from = 'saved'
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
      ui.wipe.split = Math.max(0.08, Math.min(0.92, at))
      stage.split(ui.wipe.split)
      board.split(ui.wipe.split)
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
      ideas({ base: next, strength: 'small', style: 'free' })
      board.toast('Seks nye som ligner på den du valgte')
    },
    useIdea() {
      const next = ui.idea.list[ui.idea.pick]
      if (!next) return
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
      if (age !== ui.age) await open(age)
      if (ui.age !== age) return
      if (!ready()) return board.toast(`Koden gjelder ${ages[age].name}. Den modellen mangler her.`)
      ui.locks.set(age, found.locks)
      const { draft: base, style, strength, scope, seed } = found
      ideas({ base, style, strength, scope, seed })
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
      ui.item = id
      sheet('item')
    },
    favourite: safe((id, favourite) => {
      library.describe(id, { favourite })
      draw()
    }),
    describe: safe((id, facts) => {
      const it = library.describe(id, facts)
      draw()
      kept(`${it.name} er oppdatert`)
    }),
    save: safe((name) => {
      const now = line().current
      const code = ui.made && same(ui.made.draft, now) ? ui.made.code : ''
      const it = library.add({ name: name || `${ages[ui.age].name} ${library.size + 1}`, draft: now, code })
      link(ui.age, it.id)
      draw()
      need(it.draft)
      kept(`${it.name} er lagret som utkast`)
    }),
    async openDraft(id) {
      commit()
      if (!library.has(id)) return sheet('mine')
      const it = library.get(id)
      const age = ageOf(it.draft)
      sheet(null)
      await open(age)
      if (ui.age !== age) return
      apply(it.draft)
      link(age, id)
      rewipe()
      draw()
      board.toast(`${it.name} er åpnet`)
    },
    replace: safe((id) => {
      const before = library.get(id)
      library.update(id, line().current)
      link(ui.age, id)
      rewipe()
      draw()
      kept(`${before.name} er oppdatert. Den forrige ligger under tidligere versjoner.`, [
        'Angre',
        safe(() => {
          library.putBack(before)
          draw()
        }),
      ])
    }),
    restore: safe((id, at) => {
      const before = library.get(id)
      library.restore(id, at)
      draw()
      kept(`${before.name} er tilbake til den versjonen`, [
        'Angre',
        safe(() => {
          library.putBack(before)
          draw()
        }),
      ])
    }),
    duplicate: safe((id) => {
      const it = library.duplicate(id)
      ui.item = it.id
      draw()
      kept(`${it.name} er laget`)
    }),
    remove: safe((id) => {
      const { name } = library.get(id)
      const back = library.remove(id)
      sheet('mine')
      kept(`${name} er slettet`, [
        'Angre',
        safe(() => {
          back()
          draw()
        }),
      ])
    }),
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
            const { added, known: had } = library.bringBackup(text)
            names.push(`${added} drager${had ? ` (${had} fantes fra før)` : ''}`)
          } else names.push(library.add(importDraft(text)).name)
        } catch (e) {
          const text = e instanceof SyntaxError ? 'Filen er ikke et lesbart utkast.' : e.message
          problems.push(list.length > 1 ? `${file.name}: ${text}` : text)
        }
      }
      sheet('mine')
      const text = [names.length ? `${names.join(', ')} er hentet inn som utkast.` : '', ...problems]
      if (problems.length) board.toast(text.filter(Boolean).join(' '))
      else if (names.length) kept(text[0])
    },

    // Two dragons with one camera, one light and one movement.
    pairScreen: safe((id) => {
      const it = library.get(id)
      void pair({ id: null, name: 'Dragen på skjermen', draft: line().current }, { ...it })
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
      const text = `${ids.length} ${ids.length === 1 ? 'egenskap' : 'egenskaper'} er kopiert til ${a.name}`
      if (a.id) {
        const before = library.get(a.id)
        library.update(a.id, next)
        kept(text, [
          'Angre',
          safe(() => {
            library.putBack(before)
            if (ui.pair) void pair({ ...a, draft: before.draft }, b)
          }),
        ])
      } else {
        line().commit(next)
        library.keep(next)
        kept(text)
      }
      void pair({ ...a, draft: next }, b)
    }),
    endPair() {
      ui.pair = null
      board.pair(null)
      void open(ui.age)
    },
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
    if (globalThis.self === globalThis.top) return board.download(name, text)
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

  const ready = () => !!stage?.profile && stage.profile.id === ui.age
  const has = (id) => known.has(id) || !!stage?.ready(id)
  function draw() {
    const items = ui.sheet === 'mine' ? library.list({ ...ui.filter, folder: folderFilter() }) : []
    if (ui.sheet === 'item' && !library.has(ui.item)) ui.sheet = 'mine'
    board.draw({
      ...ui,
      ages: profiles.map((p) => ({ id: p.id, name: ages[p.id]?.name ?? p.id, has: has(p.id) })),
      categories: cats(),
      draft: draft(),
      locks: locks(),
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
      wipe: ui.wipe && { ...ui.wipe, choice: !!savedDraft() },
      items,
      item: ui.sheet === 'item' ? library.get(ui.item) : null,
      total: library.size,
      folders: ui.sheet ? library.folders() : [],
      tags: ui.sheet ? library.tags() : [],
      changed: ui.sheet ? changedFrom() : null,
      picture,
      compare,
      saved: library.saved,
      unread: library.unread,
      oldUnread: library.oldUnread,
    })
    stage?.rest(!!ui.sheet)
    measure()
    if (ui.pair && stage?.versus) board.pair(ui.pair, stage.versus)
  }
  // An empty choice means every folder, a line break means those without one.
  const folderFilter = () =>
    ui.filter.folder === '' ? null : ui.filter.folder === '\n' ? '' : ui.filter.folder
  function changedFrom() {
    const it = savedDraft()
    return it && !same(it.draft, draft()) ? { id: it.id, name: it.name } : null
  }

  // One picture per frame, so a long list never locks the page. They are kept
  // on the device, so a list can be shown without loading the models behind it.
  const pictures = new Map()
  const queue = new Map()
  const keyOf = (d) => JSON.stringify(d)
  const picture = (d) => pictures.get(keyOf(d)) ?? null
  let painting = 0
  function need(d) {
    if (picture(d)) return
    queue.set(keyOf(d), d)
    if (!painting) painting = requestAnimationFrame(paint)
  }
  function show(d, src) {
    if (pictures.size > 300) pictures.delete(pictures.keys().next().value)
    pictures.set(keyOf(d), src)
    board.picture(d, src)
  }
  async function paint() {
    const [key, d] = queue.entries().next().value ?? []
    if (d) {
      queue.delete(key)
      const old = disk ? await disk.get('pictures', key).catch(() => null) : null
      if (typeof old === 'string' && old.startsWith('data:image/jpeg')) show(d, old)
      else {
        const made = ready() && ageOf(d) === ui.age ? stage.picture(d) : null
        if (made) {
          show(d, made)
          // Suggestions come and go. Only pictures of saved dragons are kept.
          if (ui.sheet !== 'suggest' && stage.hasColor) disk?.put('pictures', key, made).catch(() => {})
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

  function sheet(id) {
    ui.sheet = id ?? null
    if (!id) queue.clear()
    draw()
    handle()
  }

  function ideas({ base, seed = newSeed(), ...patch }) {
    Object.assign(ui.idea, patch)
    if (base) ui.idea.base = base
    // A category this age does not have falls back to everything.
    if (!cats().some((c) => c.id === ui.idea.scope)) ui.idea.scope = 'all'
    const { style, strength, scope } = ui.idea
    const from = ageOf(ui.idea.base ?? draft()) === ui.age ? (ui.idea.base ?? draft()) : draft()
    const request = { draft: from, style, strength, scope, locks: locks(), seed }
    ui.idea.base = from
    ui.idea.list = suggest(request)
    ui.idea.code = toCode(request)
    ui.idea.pick = -1
    queue.clear()
    draw()
  }

  const before = () => (ui.wipe?.from === 'saved' && savedDraft() ? savedDraft().draft : fresh(ui.age))
  function rewipe() {
    if (!stage || ui.pair) return
    if (!ui.wipe || !ready()) stage.against(null)
    else {
      stage.against({ draft: before(), mode: 'wipe' })
      stage.split(ui.wipe.split)
    }
  }
  async function pair(a, b) {
    const mine = ++turn
    ui.sheet = null
    ui.picking = null
    ui.wipe = null
    board.handle(null)
    for (const x of [a, b]) {
      const age = ageOf(x.draft)
      if (!has(age)) {
        draw()
        return board.toast(`${ages[age].name} mangler modell. Velg filen først.`)
      }
      await prepare(age)
      if (mine !== turn) return
    }
    stage.show(ageOf(a.draft), a.draft)
    stage.set(a.draft)
    stage.select(null)
    if (!stage.against({ draft: b.draft, mode: 'stack' })) {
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

  // Every change goes through the same three steps: show it, finish it, keep it.
  function preview(id, v) {
    ui.control = id
    ui.live = change(draft(), { [id]: v })
    stage?.calm(true)
    if (ready()) stage.set(ui.live)
    draw()
  }
  let changes = 0
  function commit() {
    if (!ui.live) return
    changes++
    const next = ui.live
    ui.live = null
    stage?.calm(false)
    if (line().commit(next)) {
      board.untie()
      library.keep(next)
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
    library.keep(next)
    kept()
    if (ready()) stage.set(next, soft)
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
    // Back past the opening: this is no longer a change to that draft.
    if (line().depth < opened.get(ui.age)?.depth) {
      opened.delete(ui.age)
      rewipe()
    }
    if (next) settle(next)
  }
  function redo() {
    cancel()
    const next = line().redo()
    if (next) settle(next)
  }

  function pick(id, vertex = -1) {
    const part = cats().find((c) => c.id === id)
    if (!part) return
    if (ui.part !== id || !part.features.some((f) => f.id === ui.control)) ui.control = part.features[0].id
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
  async function prepare(id) {
    if (!stage || stage.ready(id) || !known.has(id)) return true
    ui.busy = true
    draw()
    try {
      const bytes = files.get(id) ?? (await remember.one(id))
      const texture =
        files.get('texture') ?? (known.has('texture') ? await remember.one('texture') : undefined)
      await stage.prepare(id, bytes, texture)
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
    if (!profiles.some((p) => p.id === id)) return
    const other = ui.age !== id
    ui.age = id
    ui.pair = null
    board.pair(null)
    if (other) {
      stage?.focus('all')
      ui.part = 'all'
      ui.control = 'size'
    }
    const fine = await prepare(id)
    // A newer choice was made while this one was loading.
    if (mine !== turn) return
    if (!fine) known.delete(id)
    if (!fine) board.toast(`${ages[id].name} kunne ikke åpnes. Velg filen på nytt.`)
    if (known.has('texture') && id === 'adult-parts' && stage?.ready(id) && !stage.colored(id))
      board.toast('Fargebildet kunne ikke leses. Dragen vises uten farger.')
    stage?.show(id, line().current)
    if (ready()) stage.set(line().current)
    if (!cats().some((c) => c.id === ui.part)) ui.part = 'all'
    pick(ui.part)
    rewipe()
    stage?.trim()
    draw()
  }

  let era = 0
  async function load(list) {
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
      const stored = await remember.save(found)
      if (mine === era) {
        ui.stored ||= stored
        // Safe on the device now, so the copies in memory can go.
        if (stored) for (const k of found.keys()) files.delete(k)
      } else await remember.clear()
    }
    draw()
    if (problems.length) board.toast(problems.join(' '))
    else if (ready() && stage.hasColor) board.toast('Trykk på dragen, og dra for å forme')
  }
  function take(found) {
    // A picture that arrives after its model means the model is built again.
    if (found.has('texture') && known.has('adult-parts') && stage && !stage.colored('adult-parts')) {
      stage.show(null)
      stage.forget()
    }
    for (const [k, v] of found) {
      files.set(k, v)
      known.add(k)
    }
  }

  function measure() {
    stage?.resize(root.clientWidth, root.clientHeight, board.area(), globalThis.devicePixelRatio || 1)
  }
  const watch = new ResizeObserver(() => {
    measure()
    if (ui.pair && stage?.versus) board.pair(ui.pair, stage.versus)
  })
  watch.observe(root)
  if (stage) {
    stage.events.frame = () => {
      board.progress(stage.progress)
      handle()
    }
    stage.events.clip = () => started && draw()
  }

  const stop = gestures(board.canvas, {
    down(x, y) {
      stage?.hold()
      if (!ready() || ui.pair) return 'turn'
      // To the left of the line stands the dragon as it was.
      if (ui.wipe && x < ui.wipe.split * root.clientWidth) return 'turn'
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
      const list = cats()
        .find((c) => c.id === hit.part)
        .features.filter((f) => f.type === 'range')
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
    if (ui.sheet) {
      if (e.key === 'Escape') sheet(null)
      return
    }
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
  const leave = () => commit()
  addEventListener('pagehide', leave)

  started = true
  const begun = (async () => {
    ui.busy = true
    draw()
    const mine = era
    const there = await remember.names()
    if (mine !== era) return
    for (const k of there) known.add(k)
    ui.stored = there.length > 0
    ui.busy = false
    await open(preferred.find((id) => known.has(id)) ?? preferred[0])
    if (library.oldUnread || library.unread) board.toast('Noen utkast kunne ikke leses. De er ikke endret.')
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
    draw,
    features: () => featuresOf(ui.age),
    categoryOf,
    stop() {
      stop()
      watch.disconnect()
      removeEventListener('keydown', keys)
      removeEventListener('pagehide', leave)
      cancelAnimationFrame(painting)
      disk?.close()
      stage?.dispose()
    },
  }
}

function readOldText() {
  try {
    return globalThis.localStorage.getItem(oldKey)
  } catch {
    return null
  }
}
