import { installAges } from '../age-parts/index.mjs'
import { fitById } from '../architecture-foundation/classic.mjs'
import { categoriesFor } from '../dragon-creator-ui/features.mjs'
import { start } from '../dragon-creator-ui/main.mjs'
import { el, icon } from '../dragon-creator-ui/ui.mjs'
import { installFace } from '../face-fit/index.mjs'
import { installSerpent, serpentCrown, serpentExamples } from '../serpent-creator/index.mjs'
import { installWyvern, wyvernCrown, wyvernExamples } from '../wyvern-creator/index.mjs'
import { examples, install, specialSet } from './bridge.mjs'
import { trial } from './trial.mjs'

install()
installAges()
installFace()
installWyvern()
installSerpent()
const requested = new URLSearchParams(location.search).get('family')
const family = ['wyvern', 'serpent'].includes(requested) ? requested : 'classic'
const sets = {
  wyvern: {
    name: 'Wyvern',
    title: 'Havbris',
    crown: wyvernCrown,
    looks: wyvernExamples,
    parts: 'Kjevebue, skulderstrøk, albuekiler, haleror, fingerhinne og tåvifte',
    next: 'Vingehender, vendinger og overgang mellom bitt og hvile i kamp.',
  },
  serpent: {
    name: 'Serpent',
    title: 'Sjøkrone',
    crown: serpentCrown,
    looks: serpentExamples,
    parts: 'Trefliket krone, frie kinnseil, flettede ribber, halevimpler, lang flankefinne og kjølputer',
    next: 'Se hvordan kragen, halefinnen og utstyret følger dragen når den går fra hvile til svømming.',
  },
}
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
const app = await start(root, {
  studio: embedded,
  family,
  remember: embedded ? sessionFiles : undefined,
})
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
  ['Nakke og vinger', 'Egen krage, vingekant og vingehud som kan byttes hver for seg.'],
  ['Smykker', 'Flytte ringer langs hornene.'],
  ['Flere aldre', 'Flere overflater og utstyr til Baby og Ung.'],
  [
    'Andre kropper',
    'Se skisser under Drager → Arkitekturer. Wyvern har fått egne fester. Mech bygges sist, bare som voksen.',
  ],
]
const item = (name, info) => el('div', {}, el('strong', {}, name), el('small', {}, info))
function show() {
  const current = app.ui.age
  const kind = Object.keys(sets).find((id) => current.startsWith(id + '-')) ?? 'classic'
  const set = sets[kind]
  const body = set ? { adapter: kind } : fitById(current)
  const looks = set?.looks ?? examples
  const full = set
    ? app.features().some((f) => f.id === kind + '/horn')
    : body?.adapter === 'classic' && app.features().some((f) => f.id === 'classic/wing')
  const loaded = app.stage?.profile?.id === current
  const close = () => dialog.close()
  const pages = el('div', { className: 'atlas-pages' })
  const box = el('div', { className: 'atlas-box' })
  const special = () =>
    el(
      'button',
      {
        type: 'button',
        data: { special: kind },
        onclick: () => {
          close()
          if (set) return app.preset(set.crown, set.title)
          app.preset(specialSet(full ? 'classic' : 'growth'), 'Kronesett')
        },
      },
      set
        ? item(set.title + ' · 6 spesialdeler', set.parts)
        : item(
            'Kronesett · 6 spesialdeler',
            'Pannebue, flette, skuldervifte, halekrone, vingetupper og potekam',
          ),
      icon('next'),
    )
  function tab(index) {
    for (const [i, b] of [...pages.children].entries()) b.setAttribute('aria-pressed', i === index)
    box.scrollTop = 0
    if (index === 2) {
      box.replaceChildren(
        el('p', {}, 'Planlagt · disse valgene er ikke åpnet i byggeren ennå.'),
        ...(set ? [['Videre prøving', set.next]] : plan).map(([n, d]) => item(n, d)),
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
    } else if (loaded && body?.adapter === 'growth') {
      const looks = [
        [
          'Hornbue',
          'Fjærkrone, fjellkam, blad, sigd og brede poter',
          ['arch', 'plume', 'crest', 'leaf', 'sickle', 'broad'],
        ],
        [
          'Spir',
          'Vindstrøk, seil, viftehale, vingevifte og lange klør',
          ['spire', 'sweep', 'sail', 'fork', 'fan', 'talon'],
        ],
        ['Original', 'Ta av de seks formene og ringen', Array(6).fill('original')],
      ]
      box.replaceChildren(
        el(
          'p',
          {},
          'Prøv samme sett på Baby, Ung og Voksen. Velg settet på hver alder for seg. Låste valg beholdes.',
        ),
        special(),
        ...looks.map(([name, info, values]) =>
          el(
            'button',
            {
              type: 'button',
              onclick: () => {
                close()
                const patch = Object.fromEntries(body.slots.map((slot, i) => ['growth/' + slot, values[i]]))
                app.preset({ ...patch, 'growth/ring': values[0] !== 'original' }, name)
              },
            },
            item(name, info),
            icon('next'),
          ),
        ),
      )
    } else {
      if (!full || !loaded) {
        box.replaceChildren(
          el(
            'p',
            {},
            set
              ? 'Åpne de tre aldersmodellene fra ' + set.title + '.'
              : 'Åpne Voksen med deler med Classic-pakken for å bruke de ti utgangspunktene.',
          ),
        )
        return
      }
      box.replaceChildren(
        el(
          'p',
          {},
          set
            ? 'Velg en ' + set.name + ' å bygge videre på. Låste valg beholdes.'
            : 'Velg en Classic å bygge videre på. Låste valg beholdes. Du kan angre.',
        ),
        special(),
        !set || current === kind + '-adult'
          ? el(
              'button',
              {
                type: 'button',
                data: { trial: kind },
                onclick: () => {
                  close()
                  trial(app)
                },
              },
              item(
                'Mobiltest · 36 sek',
                set
                  ? 'Prøv ' + set.title + ' med utstyr og effekt på Voksen.'
                  : 'Prøv Kronesett med utstyr og effekter. Kladden beholdes.',
              ),
              icon('next'),
            )
          : el('p', {}, 'Velg ' + set.name + ' · Voksen for mobiltesten.'),
        el(
          'div',
          { className: 'examples' },
          looks.map(({ patch, name, effect, colors }) =>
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
  for (const [i, label] of [
    body?.adapter === 'growth' ? 'Alderssett' : looks.length + ' drager',
    'Deler',
    'Planlagt',
  ].entries())
    pages.append(el('button', { type: 'button', onclick: () => tab(i) }, label))
  dialog.replaceChildren(
    el(
      'header',
      {},
      el('h2', {}, set?.name ?? 'Classic'),
      el('button', { type: 'button', 'aria-label': 'Lukk', onclick: close }, icon('close')),
    ),
    pages,
    box,
  )
  tab(loaded && body ? 0 : 1)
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
async function load(files, test = false, showParts = false) {
  try {
    const ok = await app.load(files, false)
    const key = family === 'classic' ? 'classic/wing' : family + '/horn'
    const ready = ok && app.features().some((f) => f.id === key)
    const query = new URLSearchParams(location.search)
    const age = query.get('age')
    if (ready && !test && !showParts && ['baby', 'young', 'adult'].includes(age)) {
      const id = family === 'classic' ? age : family + '-' + age
      if (!(await app.open(id)) || app.stage?.profile?.id !== id) throw Error('Feil profil')
    }
    if (ready && query.has('mine')) {
      app.ui.sheet = 'mine'
      app.draw()
    }
    post(ready ? 'creator-loaded' : 'creator-error')
    if (ready && test) trial(app)
    else if (ready && showParts) show()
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
    if (
      !Array.isArray(files) ||
      files.length !== (family === 'classic' ? 1 : 3) ||
      !files.every((file) => file instanceof File)
    )
      return
    loading = true
    try {
      await load(files, e.data.trial === family, e.data.parts === family)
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
