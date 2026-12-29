import { read, shown, startOf, starts } from './drafts.mjs'
import { clips, featureOf, serpentClips, show } from './features.mjs'
import { createSheets } from './sheets.mjs'
import { chip, dots, el, icon, line, round, select, swap } from './ui.mjs'

// Everything around the picture. It shows a state and reports taps. It keeps
// no settings of its own.
export function createBoard(root, on) {
  const canvas = el('canvas', {
    id: 'view',
    tabIndex: 0,
    role: 'img',
    'aria-label': 'Dragen i 3D. Dra på en kroppsdel for å forme den, eller på bakgrunnen for å snu dragen.',
  })
  const ageSlot = el('div', { className: 'age' })
  const mine = el(
    'button',
    { type: 'button', className: 'pill', onclick: () => on.sheet('mine') },
    icon('mine'),
    'Mine drager',
  )
  const top = el('div', { className: 'top' }, ageSlot, mine)
  const wipe = round('wipe', 'Før og etter', on.wipe, 'Før/etter')
  const move = round('move', 'Bevegelse', on.move, 'Bevegelse')
  const far = round('far', 'Vis hele dragen', on.far, 'Hele')
  const undo = round('undo', 'Angre', on.undo)
  const redo = round('redo', 'Gjør om', on.redo)
  const run = round('play', 'Spill av', on.run)
  const ideas = round('dice', 'Seks forslag', () => on.sheet('suggest'), 'Forslag')
  ideas.classList.add('fire')
  const keep = round('keep', 'Lagre dragen', () => on.keepNow(), 'Lagre')
  const left = el('div', { className: 'side left' }, keep, undo, redo)
  const right = el('div', { className: 'side right' }, run, ideas)
  const tools = el('div', { className: 'side tools' }, wipe, move, far)

  // The line between before and after.
  const from = el('button', { type: 'button', className: 'tag from', onclick: on.before })
  const grip = el(
    'div',
    {
      className: 'grip',
      role: 'slider',
      tabIndex: 0,
      'aria-label': 'Skillet mellom før og etter',
      'aria-valuemin': 0,
      'aria-valuemax': 100,
    },
    el('i', {}, '‹ ›'),
  )
  const curtain = el(
    'div',
    { className: 'curtain', hidden: true },
    el('b', {}),
    grip,
    from,
    el('span', { className: 'tag now' }, 'Nå'),
  )
  // The grip stays clear of the buttons even when the line goes behind them,
  // so the finger moves the line by as much as it moves itself.
  let line0 = 0
  let grab = 0
  const slide = (x) => on.split((x - grab) / root.clientWidth)
  grip.addEventListener('pointerdown', (e) => {
    grip.setPointerCapture(e.pointerId)
    grab = e.clientX - root.getBoundingClientRect().left - line0
    e.preventDefault()
  })
  grip.addEventListener('pointermove', (e) => {
    if (grip.hasPointerCapture(e.pointerId)) slide(e.clientX - root.getBoundingClientRect().left)
  })
  grip.addEventListener('keydown', (e) => {
    const step = { ArrowLeft: -0.05, ArrowRight: 0.05 }[e.key]
    if (step) on.split(line0 / root.clientWidth + step)
  })
  const names = [0, 1].map(() => el('div', { className: 'tag pair', hidden: true }))

  const handle = el('div', { className: 'handle', hidden: true, 'aria-hidden': 'true' })
  const label = el('span')
  const shape = (tag, attrs) => {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag)
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v)
    return node
  }
  const svg = shape('svg', { viewBox: '-46 -46 92 92' })
  const arrows = shape('g', { class: 'arrows' })
  arrows.append(
    shape('path', {
      d: 'M9-5H25V-14L42 0 25 14V5H9zM-9-5H-25V-14L-42 0-25 14V5H-9z',
      fill: '#fff',
      stroke: '#0b7fb0',
      'stroke-width': 3,
      'stroke-linejoin': 'round',
    }),
  )
  svg.append(arrows, shape('circle', { r: 7, fill: '#0b7fb0', stroke: '#fff', 'stroke-width': 3 }))
  handle.append(svg, label)

  const tray = el('div', { className: 'tray' })
  const rail = el('nav', { className: 'rail', 'aria-label': 'Deler av dragen', onscroll: () => fade() })
  const fade = () => rail.classList.toggle('on', rail.scrollLeft + rail.clientWidth < rail.scrollWidth - 8)
  const panel = el('div', { className: 'panel' }, tray, rail)
  const empty = el('div', { className: 'empty', hidden: true })
  const cover = el('div', { className: 'cover', hidden: true })
  const toast = el('div', { className: 'toast', role: 'status', hidden: true })
  const file = (id, accept, act) =>
    el('input', {
      type: 'file',
      id,
      accept,
      multiple: true,
      hidden: true,
      onchange(e) {
        const list = [...e.target.files]
        e.target.value = ''
        act(list)
      },
    })
  const picker = file('model-files', '.zip,.glb,.jpg,application/zip,model/gltf-binary,image/jpeg', on.files)
  const bring = file('draft-files', '.json,application/json', on.bring)
  root.append(
    canvas,
    handle,
    curtain,
    ...names,
    top,
    left,
    tools,
    right,
    empty,
    panel,
    cover,
    toast,
    picker,
    bring,
  )
  const sheets = createSheets(cover, on, {
    pickModels: () => picker.click(),
    pickDrafts: () => bring.click(),
  })

  // A slider for a thumb: it never jumps to the finger, and pulling the finger
  // away from it makes every step smaller.
  function slider(f, write) {
    const span = f.max - f.min
    const input = el('input', {
      type: 'range',
      min: Math.round(f.min * 100),
      max: Math.round(f.max * 100),
      step: 1,
      'aria-label': f.name,
      data: { control: f.id },
      oninput: () => on.preview(f.id, input.valueAsNumber / 100),
      onchange: on.settle,
      onblur: on.settle,
    })
    const pull = el('div', { className: 'pull' })
    let hold = null
    // The finer steps are easy to miss, so they are told about once.
    const teach = () => {
      if (taught) return
      taught = true
      api.toast('Dra fingeren opp fra linjen for finere steg')
    }
    const end = (e, lost) => {
      if (!hold || hold.id !== e.pointerId) return
      const { moved, x } = hold
      hold = null
      pull.classList.remove('fine')
      if (!moved && !lost) {
        const box = pull.getBoundingClientRect()
        on.preview(f.id, f.min + Math.max(0, Math.min(1, (x - box.left - 14) / (box.width - 28))) * span)
      }
      on.settle()
      if (moved && !lost) teach()
    }
    pull.addEventListener('pointerdown', (e) => {
      if (hold || e.button) return
      e.preventDefault()
      input.focus({ preventScroll: true, focusVisible: false })
      pull.setPointerCapture(e.pointerId)
      hold = { id: e.pointerId, x: e.clientX, y: e.clientY, last: e.clientX, at: write.now(), moved: false }
    })
    pull.addEventListener('pointermove', (e) => {
      if (hold?.id !== e.pointerId) return
      if (!hold.moved && Math.abs(e.clientX - hold.x) < 4) return
      if (!hold.moved) hold.last = e.clientX
      hold.moved = true
      const up = hold.y - e.clientY
      const gain = up > 110 ? 0.1 : up > 44 ? 0.3 : 1
      pull.classList.toggle('fine', gain < 1)
      if (gain < 1) taught = true
      hold.at += ((e.clientX - hold.last) / (pull.clientWidth - 28)) * span * gain
      hold.at = Math.max(f.min, Math.min(f.max, hold.at))
      hold.last = e.clientX
      on.preview(f.id, gain === 1 && Math.abs(hold.at - f.neutral) < 0.03 ? f.neutral : hold.at)
    })
    pull.addEventListener('pointerup', (e) => end(e, false))
    pull.addEventListener('pointercancel', (e) => end(e, true))
    pull.addEventListener('lostpointercapture', (e) => end(e, true))
    return { input, pull }
  }
  /** One tap is one step. Holding repeats it. */
  function stepper(f, way, write) {
    let timer = 0
    let used = false
    const step = () => on.preview(f.id, Math.max(f.min, Math.min(f.max, write.now() + way * 0.01)))
    const stop = () => {
      clearTimeout(timer)
      timer = 0
      if (used) on.settle()
      used = false
    }
    const again = (wait) => {
      timer = setTimeout(() => {
        step()
        again(45)
      }, wait)
    }
    return el(
      'button',
      {
        type: 'button',
        className: 'step',
        'aria-label': `${f.name} ${way < 0 ? 'litt ned' : 'litt opp'}`,
        onpointerdown(e) {
          if (e.button) return
          used = true
          step()
          again(380)
        },
        onpointerup: stop,
        onpointercancel: stop,
        onpointerleave: stop,
        onclick(e) {
          // Keyboard and screen readers click without a pointer.
          if (e.detail) return
          step()
          on.settle()
        },
      },
      icon(way < 0 ? 'minus' : 'plus'),
    )
  }

  let taught = false
  let built = ''
  let rows = new Map()
  function row(f) {
    const held = { now: () => 0 }
    const value = el('span')
    const name = el(
      'button',
      { type: 'button', className: 'name', title: 'Tilbake til original', onclick: () => on.clear(f.id) },
      el('b', {}, f.name),
      value,
    )
    const lock = el('button', { type: 'button', className: 'lock', onclick: () => on.lock(f.id) })
    let body
    let paint
    let says = null
    if (f.type === 'range') {
      const { input, pull } = slider(f, held)
      const zero = ((f.neutral - f.min) / (f.max - f.min)) * 100
      body = el(
        'div',
        { className: 'dial' },
        stepper(f, -1, held),
        el(
          'div',
          { className: 'run' },
          input,
          pull,
          el('small', { className: 'low' }, f.low),
          el('small', { className: 'high' }, f.high),
        ),
        stepper(f, 1, held),
      )
      paint = (v) => {
        const n = Math.round(v * 100)
        if (input.valueAsNumber !== n) input.value = n
        const p = ((v - f.min) / (f.max - f.min)) * 100
        input.style.setProperty('--a', `${Math.min(zero, p)}%`)
        input.style.setProperty('--b', `${Math.max(zero, p)}%`)
        input.setAttribute('aria-valuetext', show(f, v))
      }
    } else if (f.type === 'choice' && f.options.length > 6) {
      // A large library: one step at a time here, all of them with pictures behind the name.
      let at = 0
      const go = (way) => {
        const n = f.options.length
        on.choose(f.id, f.options[(at + way + n) % n].id)
      }
      const arrow = (way) =>
        el(
          'button',
          {
            type: 'button',
            className: 'step',
            'aria-label': `${way < 0 ? 'Forrige' : 'Neste'}: ${f.name.toLowerCase()}`,
            onclick: () => go(way),
          },
          icon(way < 0 ? 'back' : 'next'),
        )
      const all = el('button', {
        type: 'button',
        className: 'chip open',
        data: { browse: f.id },
        onclick: () => on.browse(f.id),
      })
      body = el('div', { className: 'dial' }, arrow(-1), all, arrow(1))
      paint = (v) => {
        at = f.options.findIndex((o) => o.id === v)
        const o = f.options[at]
        all.replaceChildren(...dots(o.colors), el('span', {}, o.name))
        all.setAttribute('aria-label', `${f.name}: ${o.name}. Vis alle ${f.options.length}.`)
      }
      says = () => `${at + 1}/${f.options.length}`
    } else if (f.type === 'color') {
      const own = el('input', {
        type: 'color',
        'aria-label': `${f.name}: egen farge`,
        oninput: () => on.preview(f.id, own.value),
        onchange: on.settle,
      })
      const spots = (f.swatches ?? []).map((c, n) => {
        const b = el('button', {
          type: 'button',
          className: 'spot',
          'aria-label': `${f.name} ${n + 1} av ${f.swatches.length}`,
          onclick: () => on.choose(f.id, c),
        })
        b.style.setProperty('--c', c)
        return [c, b]
      })
      body = el(
        'div',
        { className: 'strip', role: 'group', 'aria-label': f.name },
        own,
        spots.map((x) => x[1]),
      )
      paint = (v) => {
        own.value = v
        for (const [c, b] of spots) b.setAttribute('aria-pressed', c === v)
        own.classList.toggle('chosen', v !== f.neutral && !spots.some(([c]) => c === v))
      }
    } else {
      const list = f.type === 'toggle' ? [false, true].map((id) => ({ id, name: show(f, id) })) : f.options
      const buttons = list.map((o) =>
        chip([...dots(o.colors), o.name], () => on.choose(f.id, o.id), {
          data: { option: `${f.id}/${o.id}` },
        }),
      )
      body = el('div', { className: 'strip', role: 'group', 'aria-label': f.name }, buttons)
      paint = (v) => {
        for (const [i, b] of buttons.entries()) b.setAttribute('aria-pressed', list[i].id === v)
      }
    }
    const node = el('div', { className: `row ${f.type}` }, name, body, lock)
    rows.set(f.id, {
      write(v, active, locked, dimmed) {
        held.now = () => v
        paint(v)
        const changed = v !== f.neutral
        value.textContent = says?.() ?? (f.type === 'range' ? show(f, v) : changed ? 'Endret' : 'Original')
        // The model holds this one back, so that neighbouring parts fit together.
        if (dimmed) value.textContent += ' dempet'
        name.disabled = !changed
        name.setAttribute('aria-label', `${f.name} ${show(f, v)}. Trykk for original.`)
        node.classList.toggle('active', active)
        swap(lock, locked ? 'lock' : 'open', `${locked ? 'Lås opp' : 'Lås'} ${f.name.toLowerCase()}`)
        lock.setAttribute('aria-pressed', locked)
      },
    })
    return node
  }
  function shapeTray(s) {
    const part = s.categories.find((c) => c.id === s.part)
    // Many features are split into groups, such as shape, material and colour.
    const groups = [...new Set(part.features.map((f) => f.group ?? ''))]
    const open = groups.length > 1 ? (featureOf(s.age, s.control)?.group ?? '') : null
    const inside = part.features.filter((f) => open === null || (f.group ?? '') === open)
    const closed = s.closed.filter((id) => inside.some((f) => f.module === id))
    const list = inside.filter((f) => !closed.includes(f.module) && shown(s.draft, f))
    const key = `shape/${s.age}/${part.id}/${open}/${closed}/${list.map((f) => f.id)}`
    const anew = built !== key
    if (anew) {
      built = key
      rows = new Map()
      const rowsNow = list.map(row)
      for (const id of closed)
        rowsNow.push(
          el(
            'div',
            { className: 'closed', data: { closed: id } },
            el(
              'p',
              {},
              'Laget i en annen utgave. Lag en kopi for å endre den. Den lagrede dragen blir ikke rørt.',
            ),
            chip('Lag en kopi', () => on.reopen(id), line),
          ),
        )
      if (groups.length > 1)
        rowsNow.unshift(
          el(
            'div',
            { className: 'strip groups', role: 'group', 'aria-label': 'Hva vil du endre' },
            groups.map((g) =>
              chip(g || 'Form', () => on.group(g), { 'aria-pressed': g === open, data: { group: g } }),
            ),
          ),
        )
      if (part.id === 'all')
        rowsNow.push(
          el(
            'div',
            { className: 'starts', role: 'group', 'aria-label': 'Utgangspunkt' },
            chip('Original', on.clearAll, { className: 'chip line', data: { start: 'original' } }),
            starts.map(([id, name]) =>
              chip(name, () => on.begin(id), { className: 'chip line', data: { start: id } }),
            ),
          ),
        )
      const focus = tray.contains(document.activeElement) ? document.activeElement : null
      tray.replaceChildren(...rowsNow)
      // The keyboard goes on from the same button, or from the first one.
      if (focus)
        (
          [...tray.querySelectorAll('[data-group]')].find((b) => b.dataset.group === focus.dataset.group) ??
          tray.querySelector('button:not(:disabled), input')
        )?.focus({ preventScroll: true })
      tray.scrollTop = 0
    }
    if (part.id === 'all') {
      const start = startOf(s.draft, s.locks)
      for (const b of tray.querySelectorAll('[data-start]'))
        b.setAttribute('aria-pressed', b.dataset.start === start)
    }
    for (const [id, r] of rows)
      r.write(read(s.draft, id), id === s.control, s.locks.includes(id), s.dimmed.includes(id))
    // The chosen one in a row of choices is brought into view.
    if (anew)
      for (const strip of tray.querySelectorAll('.strip')) {
        const b = strip.querySelector('[aria-pressed=true]')
        if (b) strip.scrollLeft = b.offsetLeft - strip.clientWidth / 2 + b.offsetWidth / 2
      }
  }

  let bar = null
  function moveTray(s) {
    const labels = s.age.startsWith('serpent-') ? serpentClips : clips
    if (built !== 'move' || bar?.labels !== labels) {
      built = 'move'
      const strip = el(
        'div',
        { className: 'strip', role: 'group', 'aria-label': 'Bevegelse' },
        Object.entries(labels).map(([id, name]) => chip(name, () => on.clip(id), { data: { clip: id } })),
      )
      const go = el('button', { type: 'button', className: 'go', onclick: on.run })
      const seek = el('input', {
        type: 'range',
        min: 0,
        max: 1000,
        step: 1,
        'aria-label': 'Tidspunkt i bevegelsen',
        oninput: () => on.seek(seek.valueAsNumber / 1000),
      })
      const clay = chip('Uten farger', on.clay, line)
      tray.replaceChildren(strip, el('div', { className: 'play' }, go, seek, clay))
      bar = { go, seek, clay, strip, labels }
    }
    for (const b of tray.querySelectorAll('[data-clip]')) {
      const id = b.dataset.clip
      b.setAttribute('aria-pressed', id === s.clip)
      b.disabled = !s.ready || !s.clips.includes(id)
    }
    swap(bar.go, s.playing ? 'pause' : 'play', s.playing ? 'Pause' : 'Spill av')
    bar.go.disabled = bar.seek.disabled = !s.ready
    bar.clay.setAttribute('aria-pressed', s.clay || !s.color)
    bar.clay.disabled = !s.color
    progress(s.progress)
  }
  function progress(v) {
    if (built !== 'move' || !bar) return
    bar.seek.value = Math.round(v * 1000)
    bar.seek.style.setProperty('--a', '0%')
    bar.seek.style.setProperty('--b', `${v * 100}%`)
  }

  let picked = new Set()
  function pairTray(s) {
    const { a, b, diff } = s.pair
    const key = `pair/${JSON.stringify([s.even, a.name, b.name, a.age, b.age, diff.map((d) => [d.feature.id, d.a, d.b])])}`
    if (built !== key) {
      if (!built.startsWith('pair/')) picked = new Set()
      built = key
      const copy = chip(a.id ? `Kopier til ${a.name}` : 'Kopier til dragen din', () => on.copy([...picked]), {
        className: 'chip fire',
        disabled: true,
      })
      const list = diff.map((d) => {
        const { feature: f, shared } = d
        const box = el('input', {
          type: 'checkbox',
          checked: picked.has(f.id) && shared,
          disabled: !shared,
          'aria-label': `Kopier ${f.name.toLowerCase()}`,
          onchange() {
            if (box.checked) picked.add(f.id)
            else picked.delete(f.id)
            copy.disabled = !picked.size
          },
        })
        const text = (v) => (v === null ? 'har ikke' : f.type === 'color' ? dots([v]) : show(f, v))
        return el(
          'label',
          { className: 'diff', data: { diff: f.id } },
          box,
          el('b', {}, f.name),
          el('span', {}, text(d.a)),
          el('span', {}, text(d.b)),
        )
      })
      picked = new Set([...picked].filter((id) => diff.some((d) => d.shared && d.feature.id === id)))
      copy.disabled = !picked.size
      tray.replaceChildren(
        el(
          'div',
          { className: 'diffs' },
          list.length
            ? [
                el(
                  'div',
                  { className: 'diff head' },
                  el('b', {}, 'Forskjeller'),
                  el('span', {}, a.id ? a.name : 'Nå'),
                  el('span', {}, b.id ? b.name : 'Nå'),
                ),
                ...list,
              ]
            : el('p', {}, 'Innstillingene er helt like.'),
        ),
        el(
          'div',
          { className: 'actions' },
          list.length ? copy : null,
          chip('Bytt plass', on.swap, line),
          a.age === b.age
            ? null
            : chip('Like store', on.even, { className: 'chip line', 'aria-pressed': s.even }),
          chip('Ferdig', on.endPair, line),
        ),
      )
    }
  }

  let railKey = ''
  function drawRail(s) {
    const key = s.categories.map((c) => `${c.id}/${c.name}`).join()
    if (key !== railKey) {
      railKey = key
      rail.replaceChildren(
        ...s.categories.map((c) =>
          el(
            'button',
            { type: 'button', data: { part: c.id }, onclick: () => on.part(c.id) },
            icon(c.id),
            c.name,
            el('i', { className: 'held' }, icon('lock')),
          ),
        ),
      )
    }
    for (const b of rail.children) {
      const c = s.categories.find((x) => x.id === b.dataset.part)
      const now = s.mode === 'shape' && c.id === s.part
      const was = b.getAttribute('aria-pressed') === 'true'
      b.setAttribute('aria-pressed', now)
      b.setAttribute('aria-expanded', now && s.tray)
      b.classList.toggle(
        'changed',
        c.features.some((f) => read(s.draft, f.id) !== f.neutral),
      )
      b.classList.toggle('locked', c.id !== 'all' && c.features.every((f) => s.locks.includes(f.id)))
      if (now && !was) {
        const [l, r] = [b.offsetLeft - 30, b.offsetLeft + b.offsetWidth + 30]
        if (l < rail.scrollLeft) rail.scrollLeft = l
        else if (r > rail.scrollLeft + rail.clientWidth) rail.scrollLeft = r - rail.clientWidth
      }
    }
  }

  let ageKey = ''
  let emptyKey = ''
  let timer = 0
  let told = ''
  let rest = 0
  let tied = false
  const api = {
    canvas,
    draw(s) {
      // Ages without a model only take up room once there is a dragon to show.
      const some = s.ages.some((a) => a.has)
      const list = some ? s.ages.filter((a) => a.has || a.id === s.age) : s.ages
      const key = JSON.stringify([list, s.age])
      if (key !== ageKey) {
        ageKey = key
        ageSlot.replaceChildren(select('Alder', list, s.age, on.age))
      }
      const pair = !!s.pair
      root.classList.toggle('pairing', pair)
      root.classList.toggle('wiping', !!s.wipe)
      top.hidden = pair
      right.hidden = tools.hidden = rail.hidden = pair
      left.hidden = pair || !s.ready
      undo.disabled = !s.canUndo
      redo.disabled = !s.canRedo
      for (const b of [run, wipe, move]) b.hidden = !s.ready
      keep.hidden = !s.unsaved
      panel.hidden = !s.ready && !s.busy && !pair
      root.classList.toggle('bare', panel.hidden)
      ideas.hidden = !s.ready
      // The movement tray has its own.
      if (s.mode === 'move' && s.tray) run.hidden = true
      far.hidden = !s.ready || !s.near
      swap(run, s.playing ? 'pause' : 'play', s.playing ? 'Pause' : 'Spill av')
      move.setAttribute('aria-pressed', s.mode === 'move' && s.tray)
      wipe.setAttribute('aria-pressed', !!s.wipe)
      curtain.hidden = !s.wipe
      if (s.wipe) {
        from.textContent = s.wipe.from === 'saved' ? 'Lagret' : 'Original'
        from.disabled = !s.wipe.choice
        from.classList.toggle('more', s.wipe.choice)
      }
      const missing = s.ready ? '' : s.busy ? 'busy' : `none/${s.age}`
      empty.hidden = s.ready
      if (missing !== emptyKey) {
        emptyKey = missing
        if (missing === 'busy') empty.replaceChildren(el('h1', {}, 'Henter dragen …'))
        else if (missing)
          empty.replaceChildren(
            el(
              'h1',
              {},
              some ? `${s.ages.find((a) => a.id === s.age).name} mangler modell` : 'Hent dragen din',
            ),
            el('p', {}, 'Velg en modellpakke fra Studio eller en egen modellfil. Den åpnes på enheten.'),
            chip('Velg fil', () => picker.click(), { className: 'chip fire' }),
          )
      }
      tray.hidden = !s.tray && !pair
      if (pair) pairTray(s)
      else if (s.mode === 'move') moveTray(s)
      else shapeTray(s)
      drawRail(s)
      fade()
      for (const node of root.children) if (node !== cover && node !== toast) node.inert = !!s.sheet
      if (cover.hidden && s.sheet) toast.hidden = true
      cover.hidden = !s.sheet
      toast.classList.toggle('low', !!s.sheet)
      toast.classList.toggle('over', s.sheet === 'suggest')
      sheets.draw(s)
    },
    progress,
    /** x of the line, and the free part of the picture, in pixels. */
    split(x, l, r) {
      line0 = x
      curtain.style.setProperty('--x', `${x}px`)
      grip.style.left = `${Math.max(l + 80, Math.min(r - 98, x))}px`
      grip.setAttribute('aria-valuenow', Math.round(((x - l) / (r - l)) * 100))
    },
    /** Names on the two pictures of a comparison. */
    pair(p, box) {
      for (const [i, node] of names.entries()) {
        node.hidden = !p
        if (!p) continue
        node.textContent = i ? p.b.name : p.a.name
        node.style.top = `${i ? box.second : box.top}px`
      }
    },
    handle(h) {
      handle.hidden = !h
      if (!h) {
        told = ''
        return
      }
      handle.style.transform = `translate(${h.x.toFixed(1)}px, ${h.y.toFixed(1)}px)`
      const key = `${h.feature.id}/${h.vertex}/${h.held}`
      if (key !== told) {
        told = key
        // The arrow explains itself once, then leaves the view to the dragon.
        handle.classList.remove('quiet')
        clearTimeout(rest)
        rest = setTimeout(() => handle.classList.add('quiet'), 2600)
      }
      handle.classList.toggle('held', h.held)
      handle.classList.toggle('dot', !h.way?.length)
      const angle = h.way ? (Math.atan2(h.way.y, h.way.x) * 180) / Math.PI : 0
      arrows.setAttribute('transform', `rotate(${angle.toFixed(1)})`)
      label.hidden = !h.held
      label.textContent = `${h.feature.name} ${show(h.feature, h.value)}`
      // Above the finger, and inside the picture.
      const half = label.offsetWidth / 2 + 8
      label.style.left = `${Math.max(half - h.x, Math.min(root.clientWidth - half - h.x, 0))}px`
      label.style.top = h.y > 130 ? '-92px' : '54px'
    },
    picture: sheets.picture,
    flush: sheets.flush,
    naming: () => cover.querySelector('[aria-label="Navn på dragen"]')?.focus(),
    /** A message about one dragon does not follow along to the next. */
    hush() {
      toast.hidden = true
      tied = false
    },
    area() {
      const r = root.getBoundingClientRect()
      const p = panel.getBoundingClientRect()
      const t = top.hidden ? 12 : top.getBoundingClientRect().bottom - r.top
      const beside = !panel.hidden && p.left - r.left > 40
      const css = beside || panel.hidden ? '0px' : `${r.bottom - p.top}px`
      if (root.style.getPropertyValue('--panel') !== css) root.style.setProperty('--panel', css)
      return {
        left: 8,
        right: beside ? p.left - r.left - 8 : r.width - 8,
        top: t + 8,
        bottom: beside || panel.hidden ? r.height - 12 : p.top - r.top - 10,
      }
    },
    /** tied: the button undoes the latest change, so it goes away with the next one. */
    toast(text, action, tie = false) {
      clearTimeout(timer)
      tied = tie
      const button = action && {
        type: 'button',
        textContent: action[0],
        onclick() {
          toast.hidden = true
          action[1]()
        },
      }
      toast.replaceChildren(el('span', {}, text), ...(button ? [el('button', button)] : []))
      toast.hidden = false
      timer = setTimeout(
        () => {
          toast.hidden = true
        },
        action ? 6000 : 3600,
      )
    },
    untie() {
      if (tied) toast.hidden = true
      tied = false
    },
    download(name, text) {
      const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }))
      const a = el('a', { href: url, download: name.replace(/[\\/:*?"<>|]/g, '-') })
      a.click()
      setTimeout(() => URL.revokeObjectURL(url), 10_000)
    },
  }
  return api
}
