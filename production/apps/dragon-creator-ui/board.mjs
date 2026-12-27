import { read, startOf, starts } from './drafts.mjs'
import { ages, clips, controls, show } from './labels.mjs'

// Everything around the picture. It shows a state and reports taps. It keeps
// no settings of its own.
const el = (tag, props = {}, ...children) => {
  const node = document.createElement(tag)
  for (const [k, v] of Object.entries(props)) {
    if (k.startsWith('on')) node.addEventListener(k.slice(2), v)
    else if (k in node && !k.startsWith('aria') && k !== 'list') node[k] = v
    else node.setAttribute(k, v)
  }
  node.append(...children.filter((c) => c !== null && c !== undefined))
  return node
}
const paths = {
  undo: 'M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3',
  redo: 'm15 14 5-5-5-5M20 9H10a6 6 0 0 0 0 12h3',
  play: 'M8 5v14l11-7z',
  pause: 'M8 5v14M16 5v14',
  original: 'M12 3v18M8 7H4v10h4M16 7h4v10h-4',
  clay: 'M12 3a9 9 0 1 0 0 18c1.500 0 2-1 1.500-2.200-.6-1.500.3-2.800 2-2.800H18a3 3 0 0 0 3-3c0-5.500-4-10-9-10zM7.500 11v.01M11 7.500v.01M15.500 8.500v.01',
  near: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4M11 8v6M8 11h6',
  far: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4M8 11h6',
  reset: 'M4 5v5h5M4.600 10a8 8 0 1 1-.6 4',
  close: 'M6 6l12 12M18 6 6 18',
  shape: 'M12 3l8 5v8l-8 5-8-5V8zM12 12l8-4M12 12v9M12 12 4 8',
  mine: 'M6 4h12v16l-6-4-6 4z',
}
const icon = (name) => {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('viewBox', '0 0 24 24')
  svg.setAttribute('aria-hidden', 'true')
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  path.setAttribute('d', paths[name])
  svg.append(path)
  return svg
}
const swap = (button, name, label) => {
  if (button.dataset.icon !== name) {
    button.querySelector('svg')?.remove()
    button.prepend(icon(name))
    button.dataset.icon = name
  }
  button.setAttribute('aria-label', label)
}

export function createBoard(root, on) {
  const round = (name, label, act, extra = {}) =>
    el(
      'button',
      { type: 'button', className: 'round', 'aria-label': label, title: label, onclick: act, ...extra },
      icon(name),
    )
  const canvas = el('canvas', {
    id: 'view',
    tabIndex: 0,
    role: 'img',
    'aria-label': 'Dragen i 3D. Dra på en kroppsdel for å forme den, eller på bakgrunnen for å snu dragen.',
  })
  const ageRow = el('nav', { className: 'ages', 'aria-label': 'Alder' })
  const undo = round('undo', 'Angre', on.undo)
  const redo = round('redo', 'Gjør om', on.redo)
  const run = round('play', 'Spill av', on.run)
  const original = round('original', 'Vis original', on.original)
  const clay = round('clay', 'Bare form', on.clay)
  const near = round('near', 'Gå nærmere', on.near)
  const clear = round('reset', 'Nullstill delen', on.clearPart, { hidden: true })
  // A phone has no hover text, so these say what they are.
  for (const [b, text] of [
    [near, 'Nær'],
    [clay, 'Bare form'],
    [original, 'Original'],
    [clear, 'Nullstill'],
  ])
    b.append(el('span', {}, text))
  const badge = el('div', { className: 'badge', role: 'status', hidden: true }, 'Original')
  const handle = el('div', { className: 'handle', hidden: true, 'aria-hidden': 'true' })
  const label = el('span')
  handle.innerHTML =
    '<svg viewBox="-46 -46 92 92"><g class="arrows"><path d="M9-5H25V-14L42 0 25 14V5H9zM-9-5H-25V-14L-42 0-25 14V5H-9z" fill="#fff" stroke="#0b7fb0" stroke-width="3" stroke-linejoin="round"/></g><circle r="7" fill="#0b7fb0" stroke="#fff" stroke-width="3"/></svg>'
  handle.append(label)
  const arrows = handle.querySelector('g')
  const body = el('div', { className: 'body', role: 'tabpanel' })
  const tabs = el('div', { className: 'tabs', role: 'tablist' })
  const tab = (id, name, i) =>
    el('button', { type: 'button', role: 'tab', id: `tab-${id}`, onclick: () => on.tab(id) }, icon(i), name)
  tabs.append(
    tab('shape', 'Form', 'shape'),
    tab('move', 'Bevegelse', 'play'),
    tab('mine', 'Mine drager', 'mine'),
  )
  const panel = el('div', { className: 'panel' }, body, tabs)
  const picker = el('input', {
    type: 'file',
    id: 'model-files',
    accept: '.zip,.glb,.jpg,application/zip,model/gltf-binary,image/jpeg',
    multiple: true,
    hidden: true,
    onchange() {
      const list = [...picker.files]
      picker.value = ''
      on.files(list)
    },
  })
  const bring = el('input', {
    type: 'file',
    id: 'draft-files',
    accept: '.json,application/json',
    multiple: true,
    hidden: true,
    onchange() {
      const list = [...bring.files]
      bring.value = ''
      on.bring(list)
    },
  })
  const empty = el('div', { className: 'empty', hidden: true })
  const cover = el('div', {
    className: 'sheet',
    hidden: true,
    onclick: (e) => e.target === cover && on.sheet(null),
  })
  const toast = el('div', { className: 'toast', role: 'status', hidden: true })
  root.append(
    canvas,
    handle,
    el('div', { className: 'top' }, ageRow),
    el('div', { className: 'side left' }, clear, undo, redo),
    el('div', { className: 'side tools' }, near, clay),
    el('div', { className: 'side right' }, original, run),
    badge,
    empty,
    panel,
    cover,
    toast,
    picker,
    bring,
  )

  const chip = (name, act, props = {}) =>
    el('button', { type: 'button', className: 'chip', onclick: act, ...props }, name)

  // The panel is rebuilt only when its content changes shape. Values are
  // written into the existing sliders, so a drag on one is never interrupted.
  let built = ''
  let parts = new Map()
  function shapePanel(s) {
    const key = `shape/${s.age}/${s.part}`
    if (built !== key) {
      const at = body.querySelector('.strip')?.scrollLeft ?? 0
      const sameAge = built.startsWith(`shape/${s.age}/`)
      built = key
      parts = new Map()
      const strip = el('div', { className: 'strip', role: 'group', 'aria-label': 'Kroppsdel' })
      for (const p of s.parts) {
        const b = chip(p.name, () => on.part(p.id), { 'aria-pressed': p.id === s.part })
        b.dataset.part = p.id
        strip.append(b)
      }
      const part = s.parts.find((p) => p.id === s.part)
      const rows = el('div', {
        className: `rows${part.controls.length < 2 && s.part !== 'body' ? ' wide' : ''}`,
      })
      for (const c of part.controls) rows.append(slider(c))
      if (s.part === 'body')
        rows.append(
          el(
            'div',
            { className: 'starts', role: 'group', 'aria-label': 'Utgangspunkt' },
            ...starts.map(([id, name]) => {
              const b = chip(name, () => on.begin(id), { className: 'chip line' })
              b.dataset.start = id
              return b
            }),
            chip('Overrask', on.surprise, { className: 'chip line' }),
            chip('Nullstill', on.clearAll, { className: 'chip line', 'aria-label': 'Nullstill alt' }),
          ),
        )
      body.replaceChildren(strip, rows)
      strip.scrollLeft = sameAge ? at : 0
      const now = strip.querySelector('[aria-pressed=true]')
      if (now) {
        const [l, r] = [
          now.offsetLeft - strip.offsetLeft - 40,
          now.offsetLeft - strip.offsetLeft + now.offsetWidth + 64,
        ]
        if (l < strip.scrollLeft) strip.scrollLeft = l
        else if (r > strip.scrollLeft + strip.clientWidth) strip.scrollLeft = r - strip.clientWidth
      }
    }
    for (const b of body.querySelectorAll('[data-part]')) {
      const part = s.parts.find((p) => p.id === b.dataset.part)
      b.classList.toggle(
        'changed',
        part.controls.some((c) => read(s.draft, c) !== 0),
      )
    }
    const start = startOf(s.draft)
    for (const b of body.querySelectorAll('[data-start]'))
      b.setAttribute('aria-pressed', b.dataset.start === start)
    for (const [c, r] of parts) r.write(read(s.draft, c), c === s.control)
  }
  function slider(c) {
    const text = controls[c]
    const input = el('input', {
      type: 'range',
      min: -100,
      max: 100,
      step: 1,
      'aria-label': text.name,
      oninput: () => on.preview(c, input.valueAsNumber / 100),
      onchange: on.settle,
      // A call or a system swipe can end a touch without any change event.
      onpointercancel: on.settle,
      ontouchcancel: on.settle,
      onblur: on.settle,
    })
    input.dataset.control = c
    const value = el('button', {
      type: 'button',
      className: 'value',
      title: 'Tilbake til original',
      onclick: () => on.clear(c),
    })
    const row = el(
      'div',
      { className: 'row' },
      el('b', {}, text.name),
      el(
        'div',
        { className: 'rail' },
        input,
        el('small', { className: 'end low' }, text.low),
        el('small', { className: 'end high' }, text.high),
      ),
      value,
    )
    parts.set(c, {
      write(v, active) {
        const n = Math.round(v * 100)
        if (input.valueAsNumber !== n) input.value = n
        const p = 50 + n / 2
        input.style.setProperty('--a', `${Math.min(50, p)}%`)
        input.style.setProperty('--b', `${Math.max(50, p)}%`)
        input.setAttribute('aria-valuetext', show(c, v))
        value.textContent = show(c, v)
        value.disabled = n === 0
        value.setAttribute('aria-label', `${text.name} ${show(c, v)}. Trykk for original.`)
        row.classList.toggle('active', active)
      },
    })
    return row
  }
  let bar = null
  function movePanel(s) {
    if (built !== 'move') {
      built = 'move'
      const strip = el('div', { className: 'strip', role: 'group', 'aria-label': 'Bevegelse' })
      for (const [id, name] of Object.entries(clips)) {
        const b = chip(name, () => on.clip(id))
        b.dataset.clip = id
        strip.append(b)
      }
      const go = el('button', { type: 'button', className: 'go', onclick: on.run })
      const seek = el('input', {
        type: 'range',
        min: 0,
        max: 1000,
        step: 1,
        'aria-label': 'Tidspunkt i bevegelsen',
        oninput: () => on.seek(seek.valueAsNumber / 1000),
      })
      const out = el('output')
      body.replaceChildren(strip, el('div', { className: 'play' }, go, seek, out))
      bar = { go, seek, out }
    }
    for (const b of body.querySelectorAll('[data-clip]')) {
      const id = b.dataset.clip
      b.setAttribute('aria-pressed', id === s.clip)
      b.disabled = !s.ready || !s.clips.includes(id)
    }
    swap(bar.go, s.playing ? 'pause' : 'play', s.playing ? 'Pause' : 'Spill av')
    bar.go.disabled = bar.seek.disabled = !s.ready
    progress(s.progress)
  }
  function progress(v) {
    if (built !== 'move' || !bar) return
    bar.seek.value = Math.round(v * 1000)
    bar.seek.style.setProperty('--a', '0%')
    bar.seek.style.setProperty('--b', `${v * 100}%`)
    bar.out.textContent = `${Math.round(v * 100)} %`
  }

  const date = new Intl.DateTimeFormat('nb', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })
  let openCard = null
  let shown = null
  let typed = ''
  let renamed = null
  const line = { className: 'chip line' }
  function card(s, it) {
    const id = it.draft.recipe.profile
    const more = openCard === it.id
    const src = s.picture(it.draft)
    const shot = el('span', { className: 'shot' }, src ? el('img', { src, alt: '' }) : ages[id].name)
    shot.dataset.shot = it.id
    const options = el(
      'button',
      {
        type: 'button',
        className: 'more',
        'aria-label': `Valg for ${it.name}`,
        'aria-expanded': more,
        onclick() {
          openCard = more ? null : it.id
          renamed = null
          on.sheet('mine')
        },
      },
      '⋯',
    )
    const node = el(
      'div',
      { className: `card${more ? ' wide' : ''}` },
      el(
        'button',
        {
          type: 'button',
          className: 'head',
          onclick: () => on.openDraft(it.id),
          'aria-label': `Åpne ${it.name}`,
        },
        shot,
        el('strong', {}, it.name),
        el('small', {}, `${ages[id].name} · ${date.format(it.time)}`),
      ),
      options,
    )
    if (more) {
      const field = el('input', {
        type: 'text',
        maxLength: 40,
        value: renamed ?? it.name,
        'aria-label': 'Nytt navn',
        oninput: () => {
          renamed = field.value
        },
      })
      const rename = () => {
        renamed = null
        on.rename(it.id, field.value)
      }
      field.addEventListener('keydown', (e) => e.key === 'Enter' && rename())
      node.append(
        el('div', { className: 'save' }, field, chip('Gi nytt navn', rename, line)),
        el(
          'div',
          { className: 'actions' },
          s.age === id ? chip('Bytt ut med dragen du ser nå', () => on.replace(it.id), line) : null,
          chip('Dupliser', () => on.duplicate(it.id), line),
          chip('Last ned', () => on.download(it.id), line),
          chip('Slett', () => on.remove(it.id), { className: 'chip line danger' }),
        ),
      )
    }
    return node
  }
  function mineSheet(s) {
    const name = el('input', {
      type: 'text',
      maxLength: 40,
      value: typed,
      placeholder: 'Gi dragen et navn',
      'aria-label': 'Navn på dragen',
      oninput: () => {
        typed = name.value
      },
    })
    const save = () => {
      const wanted = typed
      typed = ''
      on.save(wanted)
    }
    name.addEventListener('keydown', (e) => e.key === 'Enter' && save())
    return [
      'Mine drager',
      s.changed
        ? el(
            'div',
            { className: 'actions' },
            chip(`Lagre endringer i ${s.changed.name}`, () => on.replace(s.changed.id), {
              className: 'chip fire',
            }),
          )
        : null,
      el(
        'div',
        { className: 'save' },
        name,
        chip(s.changed ? 'Lagre som ny' : 'Lagre', save, {
          className: s.changed ? 'chip line' : 'chip fire',
        }),
      ),
      s.damaged
        ? el(
            'p',
            { className: 'warn' },
            'Det lagrede biblioteket kunne ikke leses, og er ikke endret. Nye utkast forsvinner når siden lukkes. Last dem ned.',
          )
        : s.saved
          ? null
          : el(
              'p',
              { className: 'warn' },
              'Nettleseren tar ikke vare på utkast her. Last ned det du vil beholde.',
            ),
      s.items.length
        ? el('div', { className: 'cards' }, ...s.items.map((it) => card(s, it)))
        : el('p', {}, 'Ingen lagrede drager ennå.'),
      el(
        'div',
        { className: 'actions foot' },
        chip('Hent inn utkast', () => bring.click(), line),
        chip('Modellfiler', () => on.sheet('files'), line),
      ),
      s.saved && s.items.length ? el('p', {}, 'Alt her er utkast, og ligger bare på denne enheten.') : null,
    ]
  }
  const filesSheet = (s) => [
    'Modellfiler',
    el(
      'p',
      {},
      'Velg Dragon-Creator-Classic.zip, eller GLB-filene hver for seg. Filene leses her og sendes ikke noe sted.',
    ),
    el(
      'div',
      { className: 'actions' },
      chip('Velg filer', () => picker.click(), { className: 'chip fire' }),
    ),
    ...Object.entries(ages).map(([id, a]) =>
      el('p', {}, `${s.has(id) ? '✓' : '–'} ${a.long}${s.has(id) ? '' : ' mangler'}`),
    ),
    s.stored ? el('p', {}, 'Modellene huskes på denne enheten.') : null,
    s.stored
      ? el(
          'div',
          { className: 'actions' },
          chip('Fjern fra denne enheten', on.forget, { className: 'chip line' }),
        )
      : null,
  ]
  let before = null
  function sheets(s) {
    const was = shown
    shown = s.sheet
    cover.hidden = !s.sheet
    // Only the sheet and its messages can be reached while it is open.
    for (const node of root.children) if (node !== cover && node !== toast) node.inert = !!s.sheet
    if (!s.sheet) {
      if (was) {
        cover.replaceChildren()
        before?.focus?.({ preventScroll: true })
        before = null
      }
      return
    }
    if (!was) before = document.activeElement
    const named = (b) => b.getAttribute('aria-label') ?? b.textContent
    const focused = cover.contains(document.activeElement) ? named(document.activeElement) : null
    const scroll = was === s.sheet ? (cover.querySelector('.scroll')?.scrollTop ?? 0) : 0
    const [title, ...rest] = s.sheet === 'mine' ? mineSheet(s) : filesSheet(s)
    const close = el(
      'button',
      { type: 'button', className: 'icon', 'aria-label': 'Lukk', onclick: () => on.sheet(null) },
      icon('close'),
    )
    const inside = el('div', { className: 'scroll' }, ...rest.filter(Boolean))
    cover.replaceChildren(
      el(
        'section',
        { role: 'dialog', 'aria-modal': 'true', 'aria-label': title },
        el('header', {}, el('h2', {}, title), close),
        inside,
      ),
    )
    inside.scrollTop = scroll
    // The sheet is rebuilt after each action. Focus stays on the same button.
    const again =
      was === s.sheet &&
      focused &&
      [...cover.querySelectorAll('button, input')].find((b) => named(b) === focused)
    ;(again || close).focus({ preventScroll: true })
  }

  let ageKey = ''
  let emptyKey = ''
  let sheetKey = null
  let timer = 0
  let told = ''
  let rest = 0
  let tied = false
  return {
    canvas,
    draw(s) {
      // Ages without a model only take up room once there is a dragon to show.
      const all = Object.keys(ages)
      const list = all.some(s.has) ? all.filter((id) => s.has(id) || id === s.age) : all
      const key = list.map((id) => id + s.has(id)).join()
      if (key !== ageKey) {
        ageKey = key
        ageRow.replaceChildren(
          ...list.map((id) => {
            const b = el(
              'button',
              {
                type: 'button',
                onclick: () => on.age(id),
                className: s.has(id) ? '' : 'missing',
                'aria-label': ages[id].long,
              },
              ages[id].name,
            )
            b.dataset.age = id
            return b
          }),
        )
      }
      for (const b of ageRow.children) b.setAttribute('aria-pressed', b.dataset.age === s.age)
      undo.disabled = !s.canUndo
      redo.disabled = !s.canRedo
      for (const b of [run, original, clay, near]) b.hidden = !s.ready
      swap(run, s.playing ? 'pause' : 'play', s.playing ? 'Pause' : 'Spill av')
      swap(near, s.near ? 'far' : 'near', s.near ? 'Vis hele dragen' : 'Gå nærmere')
      original.setAttribute('aria-pressed', s.original)
      clay.setAttribute('aria-pressed', s.clay || !s.color)
      near.lastChild.textContent = s.near ? 'Hele' : 'Nær'
      clay.disabled = !s.color
      badge.hidden = !s.original
      const chosen = s.tab === 'shape' && s.part !== 'body' && s.parts.find((p) => p.id === s.part)
      clear.hidden = !s.ready || !chosen || chosen.controls.every((c) => read(s.draft, c) === 0)
      if (chosen) clear.setAttribute('aria-label', `Nullstill ${chosen.name.toLowerCase()}`)
      const missing = s.ready ? '' : s.busy ? 'busy' : `none/${s.age}`
      empty.hidden = s.ready
      if (missing !== emptyKey) {
        emptyKey = missing
        if (missing === 'busy') empty.replaceChildren(el('h1', {}, 'Henter dragen …'))
        else if (missing)
          empty.replaceChildren(
            el('h1', {}, all.some(s.has) ? `${ages[s.age].long} mangler modell` : 'Hent dragen din'),
            el('p', {}, 'Velg filen Dragon-Creator-Classic.zip. Den blir på telefonen.'),
            chip('Velg fil', () => picker.click(), { className: 'chip fire' }),
          )
      }
      if (s.tab === 'shape') shapePanel(s)
      else movePanel(s)
      for (const t of tabs.children) t.setAttribute('aria-selected', t.id === `tab-${s.tab}`)
      const nextSheet = s.sheet
        ? JSON.stringify([s.sheet, s.items, s.saved, s.stored, key, openCard, s.age, s.changed])
        : null
      if (nextSheet !== sheetKey) {
        sheetKey = nextSheet
        sheets(s)
      }
    },
    progress,
    handle(h) {
      handle.hidden = !h
      if (!h) {
        told = ''
        return
      }
      handle.style.transform = `translate(${h.x.toFixed(1)}px, ${h.y.toFixed(1)}px)`
      const { x, y } = h.way
      const key = `${h.control}/${h.vertex}/${h.held}`
      if (key !== told) {
        told = key
        // The arrow explains itself once, then leaves the view to the dragon.
        handle.classList.remove('quiet')
        clearTimeout(rest)
        rest = setTimeout(() => handle.classList.add('quiet'), 2600)
      }
      handle.classList.toggle('held', h.held)
      handle.classList.toggle('dot', !h.way.length)
      arrows.setAttribute('transform', `rotate(${((Math.atan2(y, x) * 180) / Math.PI).toFixed(1)})`)
      label.hidden = !h.held
      label.textContent = `${controls[h.control].name} ${show(h.control, h.value)}`
      // Above the finger, and inside the picture.
      const half = label.offsetWidth / 2 + 8
      label.style.left = `${Math.max(half - h.x, Math.min(root.clientWidth - half - h.x, 0))}px`
      label.style.top = h.y > 130 ? '-92px' : '54px'
    },
    picture(id, src) {
      const shot = cover.querySelector(`[data-shot="${CSS.escape(id)}"]`)
      shot?.replaceChildren(el('img', { src, alt: '' }))
    },
    area() {
      const r = root.getBoundingClientRect()
      const p = panel.getBoundingClientRect()
      const t = ageRow.getBoundingClientRect()
      const beside = p.left - r.left > 40
      root.style.setProperty('--panel', beside ? '0px' : `${r.bottom - p.top}px`)
      return {
        left: 10,
        right: beside ? p.left - r.left - 10 : r.width - 10,
        top: t.bottom - r.top + 10,
        bottom: beside ? r.height - 14 : p.top - r.top - 12,
      }
    },
    /** tied: the button undoes the latest change, so it goes away with the next one. */
    toast(text, action, tie = false) {
      clearTimeout(timer)
      tied = tie
      toast.classList.toggle('high', !cover.hidden)
      toast.replaceChildren(
        el('span', {}, text),
        ...(action
          ? [
              el('button', {
                type: 'button',
                textContent: action[0],
                onclick() {
                  toast.hidden = true
                  action[1]()
                },
              }),
            ]
          : []),
      )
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
}
