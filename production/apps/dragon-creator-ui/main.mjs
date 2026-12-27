import { profiles } from '../dragon-creator-model/index.mjs'
import { createBoard } from './board.mjs'
import {
  change,
  createHistory,
  createLibrary,
  exportDraft,
  fresh,
  importDraft,
  limits,
  read,
  same,
  startFrom,
  storeKey,
  surprise,
} from './drafts.mjs'
import { readFiles, shelf } from './files.mjs'
import { gestures } from './gestures.mjs'
import { ages, clips, controls, partsFor } from './labels.mjs'
import { createStage } from './stage.mjs'

const preferred = ['adult-parts', 'adult', 'young', 'baby']

/** Joins the picture, the panel and the drafts. Returns handles for tests. */
export function start(root, { storage = safeStorage(), packed = null, remember = shelf } = {}) {
  const reduced = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  const library = createLibrary(storage)
  const files = new Map()
  const lines = new Map(profiles.map((p) => [p.id, createHistory(library.work(p.id))]))
  // The named draft each age was opened from, to offer saving back into it.
  const opened = new Map()
  const ui = {
    age: preferred[0],
    part: 'body',
    control: 'size',
    tab: 'shape',
    sheet: null,
    original: false,
    clay: false,
    live: null,
    busy: false,
    vertex: -1,
    stored: false,
  }
  const profile = () => profiles.find((p) => p.id === ui.age)
  const line = () => lines.get(ui.age)
  const draft = () => ui.live ?? line().current
  const parts = () => partsFor(profile())

  // An unknown or full library answers with words, never with silence.
  const safe =
    (act) =>
    (...args) => {
      commit()
      try {
        act(...args)
      } catch (e) {
        sheet(ui.sheet)
        board.toast(e.message)
      }
    }
  const link = (age, id) => opened.set(age, { id, depth: lines.get(age).depth })
  const board = createBoard(root, {
    age: (id) => void open(id),
    part(id) {
      commit()
      pick(id)
      ui.tab = 'shape'
      // Small parts need a closer look. Wings already fill the picture.
      if (!stage?.profile || id === 'wing') stage?.zoom(1)
      else stage.zoom(id === 'body' ? 1 : 1.45)
      draw()
      handle(true)
    },
    tab(id) {
      commit()
      if (id === 'mine') return sheet('mine')
      ui.tab = id
      if (id === 'move') stage?.zoom(1)
      draw()
    },
    preview: (control, v) => preview(control, v),
    settle: () => commit(),
    clear(control) {
      apply(change(line().current, { [control]: 0 }))
      board.toast(`${controls[control].name} er tilbake til original`)
    },
    clearPart() {
      const part = parts().find((p) => p.id === ui.part)
      apply(change(line().current, Object.fromEntries(part.controls.map((c) => [c, 0]))))
    },
    clearAll() {
      if (apply(fresh(ui.age), true)) board.toast('Alt er tilbake til original', ['Angre', undo], true)
    },
    begin: (id) => apply(startFrom(line().current, id), true),
    surprise: () => apply(surprise(line().current), true),
    undo: () => undo(),
    redo() {
      const next = line().redo()
      if (next) settle(next)
    },
    original() {
      commit()
      ui.original = !ui.original
      stage?.original(ui.original)
      draw()
    },
    clay() {
      ui.clay = !ui.clay
      stage?.clay(ui.clay)
      draw()
    },
    near() {
      if (!stage) return
      if (stage.view.zoom > 1.05) stage.home()
      else stage.zoom(2)
      draw()
    },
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
    files: (list) => load(list),
    forget: async () => {
      era++
      const gone = await remember.clear()
      files.clear()
      stage?.forget()
      ui.stored = ui.busy = false
      ui.sheet = null
      await open(ui.age)
      board.toast(gone ? 'Modellene er fjernet fra denne enheten' : 'Modellene er lukket')
    },
    sheet(id) {
      commit()
      sheet(id)
    },
    save: safe((name) => {
      const it = library.add(name || `${ages[ui.age].long} ${library.list().length + 1}`, line().current)
      link(ui.age, it.id)
      sheet('mine')
      kept(`${it.name} er lagret som utkast`)
    }),
    async openDraft(id) {
      commit()
      const it = library.list().find((x) => x.id === id)
      if (!it) return sheet('mine')
      const age = it.draft.recipe.profile
      ui.sheet = null
      await open(age)
      if (ui.age !== age) return
      apply(it.draft)
      link(age, id)
      board.toast(`${it.name} er åpnet`)
    },
    replace: safe((id) => {
      const before = library.get(id)
      library.update(id, line().current)
      link(ui.age, id)
      sheet('mine')
      kept(`${before.name} er oppdatert`, [
        'Angre',
        safe(() => {
          library.update(id, before.draft)
          sheet(ui.sheet)
        }),
      ])
    }),
    duplicate: safe((id) => {
      const it = library.duplicate(id)
      sheet('mine')
      kept(`${it.name} er laget`)
    }),
    rename: safe((id, name) => {
      const now = library.rename(id, name)
      sheet('mine')
      kept(`Navnet er ${now}`)
    }),
    remove: safe((id) => {
      const { name } = library.get(id)
      const back = library.remove(id)
      sheet('mine')
      kept(`${name} er slettet`, [
        'Angre',
        safe(() => {
          back()
          sheet(ui.sheet)
        }),
      ])
    }),
    download: safe((id) => {
      const it = library.get(id)
      const text = exportDraft(it.name, it.draft)
      // A page shown inside another one is not allowed to save files, and gets no error either.
      if (globalThis.self === globalThis.top) return board.download(`${it.name}.dragon.json`, text)
      Promise.resolve(navigator.clipboard?.writeText(text) ?? Promise.reject()).then(
        () => board.toast('Filer kan ikke lagres i denne visningen. Innstillingene er kopiert som tekst.'),
        () => board.toast('Filer kan ikke lagres i denne visningen.'),
      )
    }),
    async bring(list) {
      const names = []
      const problems = []
      for (const file of list) {
        try {
          if (file.size > limits.file) throw new TypeError('Filen er for stor.')
          const { name, draft: d } = importDraft(await file.text())
          names.push(library.add(name, d).name)
        } catch (e) {
          problems.push(list.length > 1 ? `${file.name}: ${e.message}` : e.message)
        }
      }
      sheet('mine')
      const text = [names.length ? `${names.join(', ')} er hentet inn som utkast.` : '', ...problems]
      if (problems.length) board.toast(text.filter(Boolean).join(' '))
      else if (names.length) kept(text[0])
    },
  })

  // Never claims that something is kept when the browser refused.
  let warned = false
  function kept(text = '', action) {
    if (library.saved) warned = false
    else if (!library.damaged) {
      if (text || !warned)
        board.toast('Nettleseren kunne ikke lagre dette. Last ned det du vil beholde.', action)
      warned = true
      return
    }
    if (text) board.toast(text, action)
  }

  let stage = null
  try {
    stage = createStage(board.canvas, { reduced })
  } catch {
    board.toast('3D virker ikke i denne nettleseren.')
  }

  const ready = () => !!stage?.profile && stage.profile.id === ui.age
  function draw() {
    const items = library.list()
    board.draw({
      ...ui,
      parts: parts(),
      draft: draft(),
      canUndo: line().canUndo && !ui.live,
      canRedo: line().canRedo && !ui.live,
      ready: ready(),
      has: (id) => files.has(id) || !!stage?.ready(id),
      clips: ready() ? stage.clips : Object.keys(clips),
      clip: stage?.clip ?? 'idle',
      playing: !!stage?.playing && ready(),
      near: (stage?.view.zoom ?? 1) > 1.05,
      color: !ready() || stage.hasColor,
      progress: ready() ? stage.progress : 0,
      items,
      changed: ui.sheet ? changed() : null,
      picture,
      saved: library.saved,
      damaged: library.damaged,
    })
    measure()
  }
  // One picture per frame, so opening a long list never locks the page.
  const pictures = new Map()
  const picture = (d) => pictures.get(JSON.stringify(d)) ?? null
  let painting = 0
  function paint() {
    if (painting) return
    painting = requestAnimationFrame(() => {
      painting = 0
      if (ui.sheet !== 'mine' || !ready()) return
      const it = library.list().find((x) => x.draft.recipe.profile === ui.age && !picture(x.draft))
      if (!it) return
      const made = stage.picture(it.draft)
      if (!made) return
      if (pictures.size > limits.library) pictures.delete(pictures.keys().next().value)
      pictures.set(JSON.stringify(it.draft), made)
      board.picture(it.id, made)
      paint()
    })
  }
  function changed() {
    const it = library.list().find((x) => x.id === opened.get(ui.age)?.id)
    return it && !same(it.draft, draft()) ? { id: it.id, name: it.name } : null
  }
  function sheet(id) {
    ui.sheet = id ?? null
    draw()
    if (id === 'mine') paint()
  }

  // Every change goes through the same three steps: show it, finish it, keep it.
  function preview(control, v) {
    if (ui.original) {
      ui.original = false
      stage?.original(false)
    }
    ui.control = control
    ui.live = change(draft(), { [control]: v })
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
    if (ui.original) {
      ui.original = false
      stage?.original(false)
    }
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
    if (line().depth < opened.get(ui.age)?.depth) opened.delete(ui.age)
    if (next) settle(next)
  }

  function pick(id, vertex = -1) {
    const part = parts().find((p) => p.id === id)
    if (!part) return
    if (ui.part !== id || !part.controls.includes(ui.control)) ui.control = part.controls[0]
    ui.part = id
    if (ready()) ui.vertex = stage.select(id, vertex, ui.control)
    draw()
    handle(true)
  }

  // The arrow shows which way to pull, worked out from the model itself.
  let way = null
  function handle(measureAgain = false) {
    if (!ready() || ui.part === 'body' || ui.vertex < 0 || ui.original || ui.tab !== 'shape' || ui.sheet) {
      board.handle(null)
      return
    }
    if (measureAgain || !way) way = stage.direction(ui.control, ui.vertex)
    const at = stage.where(ui.vertex)
    board.handle({
      ...at,
      way,
      control: ui.control,
      vertex: ui.vertex,
      value: read(draft(), ui.control),
      held: !!ui.live,
    })
  }

  let turn = 0
  async function open(id) {
    const mine = ++turn
    commit()
    board.untie()
    if (!profiles.some((p) => p.id === id)) return
    const other = ui.age !== id
    ui.age = id
    ui.original = false
    stage?.original(false)
    if (other) {
      stage?.zoom(1)
      ui.part = 'body'
      ui.control = 'size'
    }
    if (stage && files.has(id) && !stage.ready(id)) {
      ui.busy = true
      draw()
      try {
        await stage.prepare(id, files.get(id), files.get('texture'))
      } catch {
        if (mine === turn) board.toast(`${ages[id].long} kunne ikke åpnes. Velg filen på nytt.`)
      }
      // A newer choice was made while this one was loading.
      if (mine !== turn) return
      ui.busy = false
    }
    ui.busy = false
    if (files.has('texture') && id === 'adult-parts' && stage?.ready(id) && !stage.colored(id))
      board.toast('Fargebildet kunne ikke leses. Dragen vises uten farger.')
    stage?.show(id, line().current)
    if (!parts().some((p) => p.id === ui.part)) ui.part = 'body'
    pick(ui.part)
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
      ui.sheet = null
      await open(models.includes(ui.age) || !models.length ? ui.age : models[0])
      const stored = await remember.save(found)
      if (mine === era) ui.stored ||= stored
      else await remember.clear()
    }
    draw()
    if (problems.length) board.toast(problems.join(' '))
    else if (ready() && stage.hasColor) board.toast('Trykk på dragen, og dra for å forme')
  }
  function take(found) {
    // A picture that arrives after its model means the model is built again.
    if (found.has('texture') && files.has('adult-parts') && stage && !stage.colored('adult-parts')) {
      stage.show(null)
      stage.forget()
    }
    for (const [k, v] of found) files.set(k, v)
  }

  function measure() {
    stage?.resize(root.clientWidth, root.clientHeight, board.area(), globalThis.devicePixelRatio || 1)
  }
  const watch = new ResizeObserver(measure)
  watch.observe(root)
  if (stage) {
    stage.events.frame = () => {
      board.progress(stage.progress)
      handle()
    }
    stage.events.clip = () => draw()
  }

  const stop = gestures(board.canvas, {
    down(x, y) {
      stage?.hold()
      if (!ready() || ui.original) return 'turn'
      const hit = stage.touch(x, y)
      if (!hit?.part) return hit ? 'body' : 'turn'
      return { ...hit, x }
    },
    tap(hit) {
      if (hit?.part) {
        ui.tab = 'shape'
        pick(hit.part, hit.vertex)
      } else if (ui.original) board.toast('Skru av Original for å forme')
      else if (hit === 'body') board.toast('Denne delen kan ikke formes ennå')
    },
    grab(hit) {
      if (hit.part !== ui.part || ui.tab !== 'shape') pick(hit.part, hit.vertex)
      else ui.vertex = stage.select(hit.part, hit.vertex, ui.control)
      ui.tab = 'shape'
      way = stage.direction(ui.control, ui.vertex)
      return {
        from: read(line().current, ui.control),
        side: hit.x < root.clientWidth / 2 ? -1 : 1,
        sure: false,
        control: ui.control,
        age: ui.age,
        changes,
      }
    },
    pull(grip, dx, dy) {
      // Another finger chose something else or pressed undo in the meantime.
      if (grip.changes !== changes || grip.age !== ui.age || grip.control !== ui.control) return
      if (ui.sheet || ui.original) return
      const far = Math.hypot(dx, dy)
      if (!grip.sure && far > 5) {
        grip.sure = true
        // Pulled across the arrow: outwards or upwards means more.
        if (!way?.length || Math.abs(dx * way.x + dy * way.y) < far * 0.4)
          way = Math.abs(dx) > Math.abs(dy) ? { x: grip.side, y: 0, length: 0 } : { x: 0, y: -1, length: 0 }
      }
      // The part follows the finger's direction. The reach is the same for
      // every part, so small ones are as easy to set as large ones.
      const raw = grip.from + (dx * way.x + dy * way.y) / 130
      preview(grip.control, Math.abs(raw) < 0.035 ? 0 : raw)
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
    if (e.target.closest?.('input:not([type=range])')) return
    const step = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[e.key]
    if (step && e.target === board.canvas) {
      e.preventDefault()
      stage?.turn(...step)
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
      e.preventDefault()
      if (e.shiftKey) {
        const next = line().redo()
        if (next) settle(next)
      } else undo()
    }
  }
  addEventListener('keydown', keys)
  const leave = () => commit()
  addEventListener('pagehide', leave)
  // Another tab changed the library.
  const elsewhere = (e) => e.key === storeKey && library.refresh() && draw()
  addEventListener('storage', elsewhere)

  const begun = (async () => {
    ui.busy = true
    draw()
    const mine = era
    const known = packed ?? (await remember.load())
    if (mine !== era) return
    take(known)
    ui.stored = !packed && known.size > 0
    ui.busy = false
    await open(preferred.find((id) => files.has(id)) ?? preferred[0])
    if (library.damaged) board.toast('Biblioteket kunne ikke leses. Det er ikke endret.')
  })()

  return {
    begun,
    ui,
    get stage() {
      return stage
    },
    library,
    draft,
    open,
    load,
    draw,
    stop() {
      stop()
      watch.disconnect()
      removeEventListener('keydown', keys)
      removeEventListener('pagehide', leave)
      removeEventListener('storage', elsewhere)
      cancelAnimationFrame(painting)
      stage?.dispose()
    },
  }
}

function safeStorage() {
  try {
    const s = globalThis.localStorage
    s.setItem('dragon-creator-ui/try', '1')
    s.removeItem('dragon-creator-ui/try')
    return s
  } catch {
    return null
  }
}
