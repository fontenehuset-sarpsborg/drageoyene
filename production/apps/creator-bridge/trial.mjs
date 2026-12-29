import {
  measurement,
  passes,
  proof,
  testLabels,
} from '../../../docs/development-center/pipeline/classic-proof.mjs'
import { change, fresh } from '../dragon-creator-ui/drafts.mjs'
import { el } from '../dragon-creator-ui/ui.mjs'
import { serpentCrown, serpentTrial } from '../serpent-creator/index.mjs'
import { wyvernCrown, wyvernTrial } from '../wyvern-creator/index.mjs'
import { examples, specialSet } from './bridge.mjs'

const next = () => new Promise((done) => requestAnimationFrame(done))
const fps = (r) => Math.round((r.frames * 1000) / r.ms)
const parts = {
  ...specialSet('classic'),
  'classic/jewelryhorn': 'none',
  'classic/armorhelmet': 'none',
  'classic/armorlegs': 'none',
}

function setup(id) {
  if (id === 'serpent-adult')
    return {
      name: 'Serpent',
      family: 'serpent',
      names: ['Serpent · effekter', 'SerpentSpecials', 'SerpentGear'],
      required: serpentCrown,
      outfit: serpentTrial,
      description: 'Sjøkrone med seks spesialdeler, utstyr og effekt. Åling, svømming og retur til bakken',
    }
  if (id === 'wyvern-adult')
    return {
      name: 'Wyvern',
      family: 'wyvern',
      names: ['Wyvern · effekter', 'WyvernSpecials', 'WyvernGear', 'Fitted'],
      required: wyvernCrown,
      outfit: wyvernTrial,
      description: 'Havbris med seks spesialdeler, utstyr og effekt. Gange, flyging og landing med avgang',
    }
  if (id === 'adult-parts')
    return {
      name: 'Classic',
      family: 'classic',
      names: ['Classic · effekter', 'Classic custom details'],
      required: parts,
      outfit: { ...examples[0].patch, ...parts },
      description: 'Kronesett på Solvakt med utstyr og effekt. Gange, flyging og landing med avgang',
    }
}

// Count rendered frames on the active canvas, excluding shader warmup. A PC can
// rehearse the same sequence, but cannot supply a phone result.
async function measure(stage, clip, modal, status, config) {
  if (!stage.clips.includes(clip)) throw new Error('Klipp mangler')
  stage.play(clip)
  const { renderer, dragon, canvas } = stage.inspect()
  const { width, height } = canvas
  const { family, names } = config
  const labels = testLabels(family)
  const required = Object.entries(config.required)
  const visible = (name) => dragon.scene.getObjectByName(name)?.visible
  const spans = []
  const start = await next()
  let previous
  let from
  let frame
  let triangles = 0
  let seconds = -1
  let time
  do {
    time = await next()
    const { state } = stage.inspect()
    if (
      !modal.open ||
      document.hidden ||
      !stage.playing ||
      (stage.clip !== clip &&
        !(clip === 'landing' && stage.clip === 'takeoff') &&
        !(clip === 'settle' && stage.clip === 'rise')) ||
      renderer.getContext().isContextLost() ||
      !canvas.isConnected ||
      canvas.width !== width ||
      canvas.height !== height ||
      !names.every(visible) ||
      stage.notes.length > 0 ||
      !required.every(([k, v]) => state.extras[family][k.slice(family.length + 1)] === v)
    )
      throw new Error('Prøven ble avbrutt')
    const elapsed = time - start
    if (Math.floor(elapsed / 1000) !== seconds) {
      seconds = Math.floor(elapsed / 1000)
      status.textContent = labels[clip] + ' · ' + Math.max(0, 12 - seconds) + ' s'
    }
    if (elapsed < 2000) continue
    if (from === undefined) {
      from = time
      previous = time
      frame = renderer.info.render.frame
    } else if (renderer.info.render.frame !== frame) {
      spans.push(time - previous)
      triangles = Math.max(triangles, renderer.info.render.triangles)
      previous = time
      frame = renderer.info.render.frame
    }
  } while (from === undefined || time - from < 10000)
  spans.sort((a, b) => a - b)
  return {
    clip,
    ms: time - from,
    frames: spans.length,
    p95: spans[Math.ceil(spans.length * 0.95) - 1],
    worst: spans.at(-1),
    triangles,
  }
}

export function trial(app) {
  const stage = app.stage
  const id = stage?.profile?.id
  const config = setup(id)
  if (!config || app.ui.pair || app.ui.sheet || app.ui.wipe || stage.versus) return
  const { family, name, outfit, description } = config
  const labels = testLabels(family)
  const modal = el('dialog', { className: 'atlas', 'aria-label': name + ' i bevegelse' })
  const close = el('button', { type: 'button', onclick: () => modal.close() }, 'Lukk')
  const status = el('p', { role: 'status' })
  const pane = el('div', { className: 'atlas-box' })
  const button = (text, onclick) => el('button', { type: 'button', onclick }, text)
  const phone = navigator.maxTouchPoints > 0 && /iPhone|Android.+Mobile/i.test(navigator.userAgent)
  function stopped() {
    if (modal.open) modal.close()
  }
  async function run() {
    const original = { draft: app.draft(), clip: stage.clip, playing: stage.playing, at: stage.progress }
    const clips = []
    pane.replaceChildren(status)
    modal.classList.add('measuring')
    close.textContent = 'Avbryt'
    const hide = () => {
      if (document.hidden) stopped()
    }
    document.addEventListener('visibilitychange', hide)
    try {
      stage.set(change(fresh(id), outfit))
      stage.clay(false)
      stage.home()
      stage.run(true)
      for (const clip of Object.keys(labels)) clips.push(await measure(stage, clip, modal, status, config))
    } catch {
      status.textContent = 'Målingen ble avbrutt. Hold vinduet åpent og prøv igjen.'
      if (modal.open) pane.append(button('Prøv igjen', run))
      return
    } finally {
      document.removeEventListener('visibilitychange', hide)
      modal.classList.remove('measuring')
      close.textContent = 'Lukk'
      if (stage.profile?.id === id) {
        stage.clay(app.ui.clay)
        stage.set(original.draft)
        stage.play(original.clip)
        stage.seek(original.at)
        stage.run(original.playing)
      }
    }
    const result = measurement(clips, phone, family)
    const save = button('Jeg testet på en fysisk telefon · lagre', async () => {
      save.disabled = true
      try {
        await proof(result, family)
        save.remove()
        status.textContent = 'Bestått og lagret. Se ' + name + ' i Asset Pipeline for status på deling.'
        if (parent !== window && location.origin !== 'null') {
          parent.postMessage({ type: 'creator-measured' }, location.origin)
        }
      } catch {
        status.textContent = 'Kunne ikke lagre lokalt. Sjekk at nettleseren tillater lagring.'
        save.disabled = false
      }
    })
    status.textContent = !phone
      ? 'PC-prøve. Bruk en fysisk mobil for å registrere resultatet.'
      : passes(result, family)
        ? 'Målet er nådd. Bekreft enheten for å lagre lokalt.'
        : 'Målet ble ikke nådd i alle tre klipp. Ingen ny måling er lagret.'
    pane.replaceChildren(
      ...clips.map((r) =>
        el('p', {}, labels[r.clip] + ' · ' + fps(r) + ' b/s · 95 % innen ' + Math.ceil(r.p95) + ' ms'),
      ),
      status,
      ...(passes(result, family) ? [save] : []),
      button('Prøv igjen', run),
    )
  }
  pane.append(
    el('p', {}, description + ' i 12 sekunder hver. Hold siden åpen. Kladden din beholdes.'),
    el(
      'p',
      {},
      'Mål per klipp etter oppvarming er minst 55 bilder/s, 95 % innen 34 ms og ingen stopp over 150 ms.',
    ),
    el(
      'p',
      {},
      phone
        ? 'Etter bekreftelse lagres målingen her og deles automatisk med den tilkoblede private mappen.'
        : 'Du kan prøve her. Kun en fysisk telefon teller i Asset Pipeline.',
    ),
    button(phone ? 'Start mobiltest' : 'Start prøve på PC', run),
  )
  modal.append(el('header', {}, el('h2', {}, 'Mobiltest'), close), pane)
  modal.onclose = () => modal.remove()
  document.body.append(modal)
  modal.showModal()
}
