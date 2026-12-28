import { categoriesFor } from '../dragon-creator-ui/features.mjs'
import { start } from '../dragon-creator-ui/main.mjs'
import { el, icon } from '../dragon-creator-ui/ui.mjs'
import { examples, install } from './bridge.mjs'

install()
const root = document.getElementById('app')
const embedded = parent !== window && location.protocol !== 'file:' && location.origin !== 'null'
const post = (type) => {
  if (embedded) parent.postMessage({ type }, location.origin)
}
// Studio owns its verified cache. A standalone page on this origin may have
// remembered only Baby. Never let that cache pick the first model, overwrite
// Studio's package, or be cleared by Studio. Saved drafts stay available.
const sessionFiles = {
  names: async () => [],
  one: async () => undefined,
  save: async () => false,
  clear: async () => false,
}
const app = await start(root, { studio: embedded, remember: embedded ? sessionFiles : undefined })
const open = el(
  'button',
  { type: 'button', className: 'parts-link', onclick: show },
  icon('mine'),
  'Deler og planer',
)
const note = el('div', { className: 'fit-note', role: 'status', hidden: true })
root.append(open, note)
const dialog = el('dialog', { className: 'atlas', 'aria-label': 'Deler og planer' })
document.body.append(dialog)
const plan = [
  ['Hode', 'Form på snute, kjeve og øyne.'],
  ['Nakke og vinger', 'Egen krage, vingekant og vingehud som kan byttes hver for seg.'],
  ['Smykker', 'Flytte ringer langs hornene.'],
  ['Flere aldre', 'Tilpasse biblioteket til Baby og Ung. Prøve samme utseende gjennom oppveksten.'],
  ['Andre kropper', 'Prøve deler på flere dragefamilier, blant annet Wyvern og Serpent.'],
]
const item = (name, info) => el('div', {}, el('strong', {}, name), el('small', {}, info))
function show() {
  const current = app.ui.age
  const full = current === 'adult-parts' && app.features().some((f) => f.id === 'classic/wing')
  const loaded = app.stage?.profile?.id === current
  const close = () => dialog.close()
  const pages = el('div', { className: 'atlas-pages' })
  const box = el('div', { className: 'atlas-box' })
  function tab(index) {
    for (const [i, b] of [...pages.children].entries()) b.setAttribute('aria-pressed', i === index)
    box.scrollTop = 0
    if (index === 2) {
      box.replaceChildren(
        el('p', {}, 'Planlagt · disse valgene er ikke åpnet i byggeren ennå.'),
        ...plan.map(([n, d]) => item(n, d)),
      )
    } else if (index === 1) {
      const rows = categoriesFor(current).map((c) => {
        const text = c.features
          .filter((f) => !f.when)
          .map((f) => {
            const n = f.options?.filter((o) => !['plain', 'none'].includes(o.id)).length
            return f.name + (n ? ` · ${n}` : '')
          })
          .join('  /  ')
        const row = item(c.name, text)
        if (!loaded) return row
        return el(
          'button',
          {
            type: 'button',
            onclick: () => {
              close()
              const b = root.querySelector(`[data-part="${c.id}"]`)
              if (b?.getAttribute('aria-expanded') !== 'true') b?.click()
            },
          },
          row,
          icon('next'),
        )
      })
      box.replaceChildren(
        el(
          'p',
          {},
          full
            ? 'Velg en del. Form og materiale kan byttes hver for seg.'
            : 'Voksen med deler har hele biblioteket. Dette er valgene for alderen du ser på.',
        ),
        ...rows,
      )
    } else {
      if (!full || !loaded) {
        box.replaceChildren(
          el('p', {}, 'Åpne Voksen med deler med Classic-pakken for å bruke de ti utgangspunktene.'),
        )
        return
      }
      box.replaceChildren(
        el('p', {}, 'Velg en Classic å bygge videre på. Låste valg beholdes. Du kan angre.'),
        el(
          'div',
          { className: 'examples' },
          examples.map(({ patch, name, effect, colors }) =>
            el(
              'button',
              {
                type: 'button',
                data: { example: name },
                onclick: () => {
                  close()
                  app.preset(patch, name)
                },
              },
              el(
                'span',
                {},
                colors.map((c) => el('i', { style: `background:${c}` })),
              ),
              item(name, effect),
            ),
          ),
        ),
      )
    }
  }
  for (const [i, label] of ['10 drager', 'Deler', 'Planlagt'].entries())
    pages.append(el('button', { type: 'button', onclick: () => tab(i) }, label))
  dialog.replaceChildren(
    el(
      'header',
      {},
      el('h2', {}, 'Classic'),
      el('button', { type: 'button', 'aria-label': 'Lukk', onclick: close }, icon('close')),
    ),
    pages,
    box,
  )
  tab(loaded && full ? 0 : 1)
  dialog.showModal()
}
setInterval(() => {
  const text = app.ui.pair || app.ui.sheet || app.ui.wipe ? '' : (app.stage?.notes?.join(' · ') ?? '')
  if (text !== note.textContent) {
    note.textContent = text
    note.hidden = !text
  }
}, 350)
await app.begun
async function load(files) {
  try {
    const ok = await app.load(files, false)
    post(ok && app.features().some((f) => f.id === 'classic/wing') ? 'creator-loaded' : 'creator-error')
  } catch (e) {
    console.error(e)
    post('creator-error')
  }
}
if (embedded) {
  let loading = false
  window.addEventListener('message', async (e) => {
    if (e.source !== parent || e.origin !== location.origin || e.data?.type !== 'creator-files' || loading)
      return
    const files = e.data.files
    if (!Array.isArray(files) || files.length !== 1 || !(files[0] instanceof File)) return
    loading = true
    try {
      await load(files)
    } finally {
      loading = false
    }
  })
  post('creator-ready')
}
const offline = document.getElementById('private-models')
if (offline && location.protocol === 'file:') {
  const bytes = Uint8Array.from(atob(offline.textContent.trim()), (c) => c.charCodeAt(0))
  offline.remove()
  await load([new File([bytes], 'Dragon-Creator-Studio.zip')])
}
