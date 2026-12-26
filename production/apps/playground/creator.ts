import { createCreatorStage } from './creatorStage.ts'
import { type Action, actions, type Preview, start } from './living.ts'
import { type Look, looks, maxBytes, preset, type Recipe, readRecipe, themes } from './recipe.ts'

function el<T extends HTMLElement = HTMLElement>(id: string) {
  const e = document.getElementById(id)
  if (!e) throw Error(`Missing ${id}`)
  return e as T
}
const select = (id: string) => el<HTMLSelectElement>(id)
const input = (id: string) => el<HTMLInputElement>(id)
const buttons = (data: string) => document.querySelectorAll<HTMLButtonElement>(`[data-${data}]`)
const canvas = el<HTMLCanvasElement>('dragon')
const names: Record<Action, string> = {
  idle: 'Hvile',
  takeoff: 'Ta av',
  hover: 'Sveve',
  land: 'Lande',
  sleep: 'Døse',
  dash: 'Dash',
  wingBash: 'Vingeslag',
  hit: 'Skade',
  weak: 'Lite liv',
  defeat: 'Nederlag',
  revive: 'Reis opp',
}
const slots = ['coat', 'horns', 'neck', 'back', 'tail'] as const
const values = ['size', 'intensity', 'motion', 'particles', 'strength'] as const
const titles = {
  steam: 'Damp',
  'fire-steam': 'Ild + Damp',
  fire: 'Ild',
  tide: 'Vann',
  grove: 'Natur',
  bare: 'Bar',
  none: 'Ingen',
}
const airMoves = new Set<Action>(['dash', 'wingBash', 'hit', 'weak', 'defeat'])
let storageKey = 'dragon-isles:creator:classic:8:1'
let r = preset('fire')
const state: Preview = { ...start, reduced: matchMedia('(prefers-reduced-motion: reduce)').matches }
let tab = 'parts',
  paused = state.reduced,
  dirty = true
// Optional Studio host. Only the recipe crosses between the two tabs.
let remember: ((text: string) => void) | undefined
export function inStudio(
  panel: 'flame' | 'parts' | 'elements',
  draft: string | undefined,
  changed: (text: string) => void,
) {
  if (panel === 'elements') {
    tab = 'parts'
    r = draft ? readRecipe(draft) : preset('fire-steam')
    storageKey = 'dragon-isles:creator:classic:8:elements:1'
    el('element-switch').hidden = false
    el('creator-heading').hidden = true
    el('presets').hidden = true
    el('slot-note').textContent =
      'Lagring her er adskilt fra Deler og Effekter. Bruk JSON for å flytte utkastet.'
  } else {
    if (draft) r = readRecipe(draft)
    tab = panel
  }
  remember = changed
  show()
}
const played = () => (paused ? 'Spill' : 'Pause')
function clock() {
  const sec = Math.min(6, state.time)
  input('time').value = String(Math.round(sec * 100))
  output('time', `${sec.toFixed(2).replace('.', ',')} s`)
}
function output(id: string, value: string) {
  const target = document.querySelector(`output[for="${id}"]`)
  if (target && target.textContent !== value) target.textContent = value
}
function show() {
  remember?.(JSON.stringify(r))
  const { view, action } = state
  for (const item of document.querySelectorAll<HTMLElement>('.panel')) item.hidden = item.id !== tab
  const mark = (group: string, key: string) => {
    for (const b of buttons(group)) b.setAttribute('aria-pressed', String(b.dataset[group] === key))
  }
  mark('tab', tab)
  mark('view', view)
  mark('tip', r.tail)
  mark('action', action)
  const selected =
    looks.find((t) => {
      const f = preset(t)
      return slots.every((k) => r[k] === f[k])
    }) ?? ''
  mark('theme', selected)
  mark('look', selected)
  for (const key of slots) select(key).value = r[key]
  select('action').value = action
  select('air').disabled = !airMoves.has(action)
  select('air').value = (airMoves.has(action) ? state.air : ['hover', 'land'].includes(action))
    ? 'air'
    : 'floor'
  el('badge').textContent = (view === 'team' ? 'Midt til venstre · ' : '') + names[action]
  el('pause').textContent = played()
  el<HTMLButtonElement>('reset').disabled = view === 'team'
  input('reduced').checked = state.reduced
  const emits = r.tail === 'steam' || r.back === 'steam'
  for (const key of values) {
    const c = input(key)
    c.value = String(Math.round((key === 'strength' ? state.strength : r[key]) * 100))
    output(key, `${c.value} %`)
    c.disabled =
      key === 'strength'
        ? (!airMoves.has(action) && action !== 'revive') || action === 'weak'
        : (r.tail === 'bare' && (key === 'size' || !emits)) ||
          (!emits && r.tail !== 'fire' && (key === 'particles' || key === 'intensity')) ||
          (state.reduced && (key === 'particles' || key === 'motion'))
  }
  el('intensity-label').textContent = emits ? 'Styrke' : 'Glød'
  el('live').textContent = emits
    ? 'Dampen følger pusten og øker ved angrep. Ved nederlag dør skyene ut og skallet blir igjen.'
    : r.tail === 'fire'
      ? 'Flammen følger dragen. Ved nederlag dør den ut i glør og røyk.'
      : 'Glød og partikler hører til flammen. Finner og blad følger halen også etter et fall.'
  el('context').textContent =
    action === 'dash' || action === 'wingBash'
      ? 'Kraft styrer uttrykket i angrepet, uavhengig av skade.'
      : action === 'hit'
        ? 'Kraft angir andel av maks liv i dette treffet. Dragen overlever.'
        : action === 'defeat'
          ? 'Også et svakt treff kan ta siste liv. Dragen blir liggende.'
          : 'Dra i tidslinjen for å se de første seks sekundene bilde for bilde.'
  el('summary').textContent = slots
    .map((k) => `${select(k).labels?.[0]?.firstChild?.textContent} · ${titles[r[k]]}`)
    .join('   /   ')
  clock()
  dirty = true
}
function play(action: Action) {
  state.action = action
  if (action === 'hover' || action === 'takeoff') state.air = true
  if (action === 'land' || action === 'idle' || action === 'revive' || action === 'sleep') state.air = false
  state.time = 0
  paused = false
  show()
}
function use(recipe: Recipe) {
  r = recipe
  state.view = 'body'
  state.angle = start.angle
  state.time = 0
  state.air = false
  state.action = 'idle'
  show()
}
for (const key of slots) {
  const choices = select(key)
  for (const t of key === 'coat' ? looks : themes) choices.add(new Option(titles[t], t))
  if (key === 'tail') choices.add(new Option('Bar', 'bare'))
  if (key === 'back') choices.add(new Option('Ingen', 'none'))
  choices.onchange = () => {
    r = { ...r, [key]: choices.value }
    if (state.view !== 'team')
      state.view = key === 'neck' || key === 'horns' ? 'head' : key === 'coat' ? 'body' : key
    show()
  }
}
for (const key of values) {
  input(key).oninput = () => {
    const v = Number(input(key).value) / 100
    if (key === 'strength') state.strength = v
    else r[key] = v
    show()
  }
}
for (const a of actions) select('action').add(new Option(names[a], a))
select('action').onchange = () => play(select('action').value as Action)
select('air').onchange = () => {
  state.air = select('air').value === 'air'
  play(state.action)
}
for (const b of buttons('tab'))
  b.onclick = () => {
    tab = b.dataset.tab ?? 'parts'
    show()
  }
for (const b of buttons('action')) b.onclick = () => play(b.dataset.action as Action)
for (const b of buttons('theme')) b.onclick = () => use(preset(b.dataset.theme as Look))
// Preserve pose, framing and playback when comparing element studies.
for (const b of buttons('look'))
  b.onclick = () => {
    r = preset(b.dataset.look as Look)
    show()
  }
for (const b of buttons('tip'))
  b.onclick = () => {
    r.tail = b.dataset.tip as Recipe['tail']
    show()
  }
for (const b of buttons('view'))
  b.onclick = () => {
    state.view = b.dataset.view as Preview['view']
    state.angle = start.angle
    show()
  }
input('time').oninput = () => {
  paused = true
  state.time = Number(input('time').value) / 100
  show()
}
input('reduced').onchange = () => {
  state.reduced = input('reduced').checked
  show()
}
el('pause').onclick = () => {
  paused = !paused
  show()
}
el('reset').onclick = () => {
  state.angle = start.angle
  dirty = true
}
el('replay').onclick = () => play(state.action)
let drag: number | undefined
canvas.onpointerdown = (e) => {
  if (!e.isPrimary || state.view === 'team') return
  canvas.setPointerCapture(e.pointerId)
  drag = e.clientX
}
canvas.onpointermove = (e) => {
  if (drag === undefined || !e.isPrimary) return
  state.angle -= ((e.clientX - drag) * 6) / canvas.clientWidth
  drag = e.clientX
  dirty = true
}
canvas.onlostpointercapture = () => {
  drag = undefined
}
canvas.onkeydown = (e) => {
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
  e.preventDefault()
  state.angle += e.key === 'ArrowLeft' ? 0.18 : -0.18
  dirty = true
}
const message = (text: string) => {
  el('message').textContent = text
}
const encode = () => JSON.stringify(r, null, 2)
el('remember').onclick = () => {
  try {
    localStorage.setItem(storageKey, encode())
    message('Lagret i denne nettleseren.')
  } catch {
    message('Lokal lagring er sperret her. Bruk JSON.')
  }
}
function restore(text: string) {
  try {
    use(readRecipe(text))
    message('Oppskriften er åpnet.')
  } catch {
    message('Ugyldig Classic-oppskrift. Valgene er beholdt.')
  }
}
el('restore').onclick = () => {
  try {
    const text = localStorage.getItem(storageKey)
    if (text) restore(text)
    else message('Ingen oppskrift lagret her ennå.')
  } catch {
    message('Lokal lagring er sperret her. Bruk JSON.')
  }
}
el('export').onclick = () => {
  const href = URL.createObjectURL(new Blob([encode()], { type: 'application/json' }))
  const link = document.createElement('a')
  link.href = href
  link.download = `Classic-${r.coat}.json`
  document.body.append(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(href), 30000)
}
input('import').onchange = async () => {
  const file = input('import').files?.[0]
  if (!file) return
  input('import').value = ''
  if (file.size > maxBytes) return message('Velg en Classic-oppskrift under 4 kB.')
  try {
    restore(await file.text())
  } catch {
    message('Fikk ikke lest oppskriften.')
  }
}

async function launch() {
  show()
  const stage = await createCreatorStage(canvas)
  const resize = new ResizeObserver(() => {
    dirty = true
  })
  resize.observe(canvas)
  let prev = performance.now()
  function draw(now: number) {
    if (!paused) state.time += Math.max(0, Math.min(0.1, (now - prev) / 1000))
    prev = now
    if (!paused || dirty) {
      stage.render(r, state)
      if (tab === 'moves') clock()
      dirty = false
    }
    requestAnimationFrame(draw)
  }
  draw(prev)
  el('notice').hidden = true
  window.addEventListener('pagehide', (e) => {
    if (!e.persisted) {
      resize.disconnect()
      stage.dispose()
    }
  })
}
launch().catch(() => {
  el('notice').textContent = 'Visningen krever WebGL 2. Åpne HTML-filen i en nettleser som støtter 3D.'
})
