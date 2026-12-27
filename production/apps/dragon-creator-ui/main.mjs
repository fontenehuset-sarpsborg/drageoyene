import { profiles } from '../dragon-creator-model/index.mjs'
import { createBoard } from './board.mjs'
import {
  change,
  createHistory,
  createLibrary,
  exportDraft,
  fresh,
  importDraft,
  read,
  startFrom,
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

  const board = createBoard(root, {
    age: (id) => void open(id),
    part: (id) => pick(id),
    tab(id) {
      if (id === 'mine') return sheet('mine')
      ui.tab = id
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
      if (apply(fresh(ui.age))) board.toast('Alt er tilbake til original', ['Angre', undo])
    },
    begin(id) {
      apply(startFrom(line().current, id))
    },
    surprise: () => apply(surprise(line().current)),
    undo: () => undo(),
    redo() {
      const next = line().redo()
      if (next) settle(next)
    },
    original() {
      ui.original = !ui.original
      cancel()
      stage?.original(ui.original)
      draw()
    },
    clay() {
      ui.clay = !ui.clay
      stage?.clay(ui.clay)
      board.toast(ui.clay ? 'Uten farger, så formen vises' : 'Med farger')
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
      const gone = await remember.clear()
      files.clear()
      stage?.forget()
      ui.stored = false
      ui.sheet = null
      await open(ui.age)
      board.toast(gone ? 'Modellene er fjernet fra denne enheten' : 'Modellene er lukket')
    },
    sheet: (id) => sheet(id),
    save(name) {
      const it = library.add(name || `${ages[ui.age].long} ${library.list().length + 1}`, line().current)
      sheet('mine')
      board.toast(
        library.saved
          ? `${it.name} er lagret som utkast`
          : 'Utkastet forsvinner når siden lukkes. Last det ned.',
      )
    },
    async openDraft(id) {
      const it = library.get(id)
      ui.sheet = null
      await open(it.draft.recipe.profile)
      if (ui.age !== it.draft.recipe.profile) return
      apply(it.draft)
      board.toast(`${it.name} er åpnet`)
    },
    replace(id) {
      const before = library.get(id)
      library.update(id, line().current)
      sheet('mine')
      board.toast(`${before.name} er oppdatert`, [
        'Angre',
        () => {
          library.update(id, before.draft)
          sheet('mine')
        },
      ])
    },
    duplicate(id) {
      try {
        library.duplicate(id)
        sheet('mine')
      } catch (e) {
        board.toast(e.message)
      }
    },
    rename(id, name) {
      library.rename(id, name)
      sheet('mine')
    },
    remove(id) {
      const { name } = library.get(id)
      const back = library.remove(id)
      sheet('mine')
      board.toast(`${name} er slettet`, [
        'Angre',
        () => {
          back()
          sheet('mine')
        },
      ])
    },
    download(id) {
      const it = library.get(id)
      board.download(`${it.name}.dragon.json`, exportDraft(it.name, it.draft))
    },
    async bring(list) {
      for (const file of list) {
        try {
          if (file.size > 65_536) throw new TypeError('Filen er for stor.')
          const { name, draft: d } = importDraft(await file.text())
          const it = library.add(name, d)
          board.toast(`${it.name} er hentet inn som utkast`)
        } catch (e) {
          board.toast(e.message)
        }
      }
      sheet('mine')
    },
  })

  let stage = null
  try {
    stage = createStage(board.canvas, { reduced })
  } catch {
    board.toast('3D virker ikke i denne nettleseren.')
  }

  const ready = () => !!stage?.profile && stage.profile.id === ui.age
  function draw() {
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
      items: library.list(),
      picture,
      saved: library.saved,
      damaged: library.damaged,
    })
    measure()
  }
  const pictures = new Map()
  function picture(d) {
    const key = JSON.stringify(d)
    if (!pictures.has(key)) {
      const made = ready() ? stage.picture(d) : null
      if (!made) return null
      pictures.set(key, made)
    }
    return pictures.get(key)
  }
  function sheet(id) {
    ui.sheet = id
    draw()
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
  function commit() {
    if (!ui.live) return
    const next = ui.live
    ui.live = null
    stage?.calm(false)
    if (line().commit(next)) library.keep(next)
    draw()
  }
  function cancel() {
    if (!ui.live) return
    ui.live = null
    stage?.calm(false)
    if (ready()) stage.set(line().current)
    draw()
  }
  function settle(next) {
    ui.live = null
    stage?.calm(false)
    if (ui.original) {
      ui.original = false
      stage?.original(false)
    }
    library.keep(next)
    if (ready()) stage.set(next)
    draw()
  }
  function apply(next) {
    cancel()
    const moved = line().commit(next)
    settle(line().current)
    return moved
  }
  function undo() {
    cancel()
    const next = line().undo()
    if (next) settle(next)
  }

  function pick(id, vertex = -1) {
    const part = parts().find((p) => p.id === id)
    if (!part) return
    if (ui.part !== id || !part.controls.includes(ui.control)) ui.control = part.controls[0]
    ui.part = id
    ui.tab = 'shape'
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
    board.handle({ ...at, way, control: ui.control, value: read(draft(), ui.control), held: !!ui.live })
  }

  let turn = 0
  async function open(id) {
    const mine = ++turn
    cancel()
    if (!profiles.some((p) => p.id === id)) return
    const other = ui.age !== id
    ui.age = id
    ui.original = false
    stage?.original(false)
    if (other) {
      ui.part = 'body'
      ui.control = 'size'
    }
    if (stage && files.has(id) && !stage.ready(id)) {
      ui.busy = true
      draw()
      try {
        await stage.prepare(id, files.get(id), files.get('texture'))
      } catch {
        files.delete(id)
        board.toast(`${ages[id].long} kunne ikke åpnes. Velg filen på nytt.`)
      }
      // A newer choice was made while this one was loading.
      if (mine !== turn) return
      ui.busy = false
    }
    ui.busy = false
    stage?.show(id, line().current)
    if (!parts().some((p) => p.id === ui.part)) ui.part = 'body'
    pick(ui.part)
  }
  async function load(list) {
    if (!list.length) return
    ui.busy = true
    draw()
    const { found, problems } = await readFiles(list)
    take(found)
    const models = [...found.keys()].filter((k) => k !== 'texture')
    ui.stored = models.length ? await remember.save(found) : ui.stored
    ui.busy = false
    if (models.length) {
      ui.sheet = null
      await open(found.has(ui.age) ? ui.age : preferred.find((id) => found.has(id)))
    } else draw()
    if (problems.length) board.toast(problems.join(' '))
    else if (models.length) board.toast('Trykk på dragen, og dra for å forme')
  }
  function take(found) {
    // A picture that arrives after its model means the model is built again.
    if (found.has('texture') && stage?.ready('adult-parts') && !files.has('texture')) {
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
      if (hit?.part) pick(hit.part, hit.vertex)
      else if (ui.original) board.toast('Skru av Original for å forme')
      else if (hit === 'body') board.toast('Denne delen kan ikke formes ennå')
    },
    grab(hit) {
      if (hit.part !== ui.part || ui.tab !== 'shape') pick(hit.part, hit.vertex)
      else ui.vertex = stage.select(hit.part, hit.vertex, ui.control)
      way = stage.direction(ui.control, ui.vertex)
      return {
        from: read(line().current, ui.control),
        side: hit.x < root.clientWidth / 2 ? -1 : 1,
        sure: false,
      }
    },
    pull(grip, dx, dy) {
      const far = Math.hypot(dx, dy)
      if (!grip.sure && far > 5) {
        grip.sure = true
        // Pulled across the arrow: outwards or upwards means more.
        if (Math.abs(dx * way.x + dy * way.y) < far * 0.4)
          way = Math.abs(dx) > Math.abs(dy) ? { x: grip.side, y: 0, length: 0 } : { x: 0, y: -1, length: 0 }
      }
      // The part follows the finger's direction. The reach is the same for
      // every part, so small ones are as easy to set as large ones.
      const raw = grip.from + (dx * way.x + dy * way.y) / 130
      preview(ui.control, Math.abs(raw) < 0.035 ? 0 : raw)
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
    if (e.target.closest?.('input') || ui.sheet) return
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

  const begun = (async () => {
    ui.busy = true
    draw()
    const known = packed ?? (await remember.load())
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
