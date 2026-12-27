import { ages, featureOf, show } from './features.mjs'
import { strengths, styles } from './random.mjs'
import { chip, choices, el, fire, icon, line, select, swap } from './ui.mjs'

const date = new Intl.DateTimeFormat('nb', {
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
})
const page = 40

// The full pages over the picture: suggestions, the library, one dragon and
// the model files. Each is rebuilt when its content changes. Scroll, focus
// and half-typed text stay.
export function createSheets(cover, on, { pickModels, pickDrafts }) {
  // Pictures are asked for when they come into view, never all at once.
  const waiting = new WeakMap()
  const eyes = new IntersectionObserver(
    (seen) => {
      for (const e of seen)
        if (e.isIntersecting) {
          eyes.unobserve(e.target)
          on.need(waiting.get(e.target))
        }
    },
    { root: null, rootMargin: '200px' },
  )
  const shotKey = (draft) => JSON.stringify(draft)
  function shot(s, draft) {
    const src = s.picture(draft)
    const node = el(
      'span',
      { className: 'shot', data: { shot: shotKey(draft) } },
      src ? el('img', { src, alt: '' }) : ages[draft.recipe.profile].name,
    )
    if (!src) {
      waiting.set(node, draft)
      eyes.observe(node)
    }
    return node
  }
  const head = (title, back) =>
    el(
      'header',
      {},
      back
        ? el(
            'button',
            { type: 'button', className: 'icon', 'aria-label': 'Tilbake', onclick: back },
            icon('back'),
          )
        : null,
      el('h2', {}, title),
      el(
        'button',
        { type: 'button', className: 'icon', 'aria-label': 'Lukk', onclick: () => on.sheet(null) },
        icon('close'),
      ),
    )
  const field = (label, value, props = {}) =>
    el('input', { type: 'text', 'aria-label': label, value, data: { keep: label }, ...props })
  const enter = (node, act) => {
    node.addEventListener('keydown', (e) => e.key === 'Enter' && act())
    return node
  }

  const makers = {
    suggest(s) {
      const i = s.idea
      const kinds = s.categories.map((c) => ({ id: c.id, name: c.id === 'all' ? 'Hele dragen' : c.name }))
      const locked = (c) => c.features.every((f) => s.locks.includes(f.id))
      const partly = (c) => c.features.some((f) => s.locks.includes(f.id))
      const code = field('Kode', i.code, { spellcheck: false, autocapitalize: 'characters' })
      delete code.dataset.keep
      const grid = el(
        'div',
        { className: 'ideas' },
        i.list.map((d, n) =>
          el(
            'button',
            {
              type: 'button',
              className: 'idea',
              'aria-pressed': n === i.pick,
              'aria-label': `Forslag ${n + 1}`,
              onclick: () => on.pickIdea(n),
            },
            shot(s, d),
            el('b', {}, String(n + 1)),
            el('small', {}, boldest(s.compare(i.base, d))),
          ),
        ),
      )
      return {
        nodes: [
          head('Forslag'),
          el(
            'div',
            { className: 'scroll' },
            choices('Retning', styles, i.style, (style) => on.ideas({ style })),
            choices('Variasjon', strengths, i.strength, (strength) => on.ideas({ strength })),
            i.list.length
              ? grid
              : el('p', { className: 'warn' }, 'Alt er låst her. Lås opp noe, eller velg en annen del.'),
            el('h3', {}, 'Hva skal endres?'),
            choices('Hva skal endres', kinds, i.scope, (scope) => on.ideas({ scope })),
            el('h3', {}, 'Hold fast på'),
            el(
              'div',
              { className: 'wrap', role: 'group', 'aria-label': 'Låste deler' },
              s.categories.map((c) => {
                const b = chip(c.id === 'all' ? 'Størrelse' : c.name, () => on.lockPart(c.id), {
                  'aria-pressed': locked(c),
                  className: `chip${partly(c) && !locked(c) ? ' part' : ''}`,
                  data: { hold: c.id },
                })
                b.prepend(icon(partly(c) ? 'lock' : 'open'))
                return b
              }),
            ),
            el('h3', {}, 'Kode'),
            el('p', {}, 'Samme kode gir alltid de samme seks. Den husker også dragen du startet fra.'),
            el(
              'div',
              { className: 'save' },
              enter(code, () => on.useCode(code.value)),
              chip('Kopier', () => on.copyCode(i.code), line),
              chip('Bruk koden', () => on.useCode(code.value), line),
            ),
          ),
          el(
            'footer',
            {},
            chip('Nye seks', () => on.ideas({}), line),
            chip('Bygg videre på valgt', on.evolve, { className: 'chip line', disabled: i.pick < 0 }),
            chip('Bruk', on.useIdea, { className: 'chip fire', disabled: i.pick < 0 }),
          ),
        ],
      }
    },

    mine(s) {
      const name = field('Navn på dragen', '', { maxLength: 40, placeholder: 'Gi dragen et navn' })
      const save = () => {
        const wanted = name.value
        name.value = ''
        on.save(wanted)
      }
      const f = s.filter
      const search = field('Søk', f.text, {
        type: 'search',
        placeholder: `Søk i ${s.total} ${s.total === 1 ? 'drage' : 'drager'}`,
        oninput: () => on.filter({ text: search.value }),
      })
      delete search.dataset.keep
      const any = (label, list) => [{ id: '', name: label }, ...list.map((x) => ({ id: x, name: x }))]
      const cards = el('div', { className: 'cards' })
      const more = el('div', { className: 'more-below' })
      let shown = 0
      const add = () => {
        const next = s.items.slice(shown, shown + page)
        shown += next.length
        cards.append(...next.map((it) => card(s, it)))
        more.hidden = shown >= s.items.length
      }
      add()
      while (shown < Math.min(s.items.length, s.reach ?? 0)) add()
      const below = new IntersectionObserver(
        (seen) => {
          if (!seen.some((e) => e.isIntersecting) || more.hidden) return
          add()
          on.reach(shown)
          // Watch again: the end may still be in view.
          below.unobserve(more)
          below.observe(more)
        },
        { rootMargin: '600px' },
      )
      below.observe(more)
      const picking = s.picking?.name
      return {
        off: () => below.disconnect(),
        nodes: [
          head(picking ? `Sammenlign ${picking} med …` : 'Mine drager'),
          el(
            'div',
            { className: 'scroll' },
            picking
              ? el('p', {}, 'Trykk på dragen du vil se ved siden av.')
              : [
                  s.changed
                    ? el(
                        'div',
                        { className: 'actions' },
                        chip(`Lagre endringer i ${s.changed.name}`, () => on.replace(s.changed.id), fire),
                      )
                    : null,
                  el(
                    'div',
                    { className: 'save' },
                    enter(name, save),
                    chip(s.changed ? 'Lagre som ny' : 'Lagre', save, s.changed ? line : fire),
                  ),
                ],
            notes(s),
            s.total > 1 || f.text
              ? el(
                  'div',
                  { className: 'find' },
                  search,
                  el(
                    'div',
                    { className: 'strip' },
                    chip('Favoritter', () => on.filter({ favourite: !f.favourite }), {
                      'aria-pressed': f.favourite,
                    }),
                    select(
                      'Alder',
                      [
                        { id: '', name: 'Alle aldre' },
                        ...Object.entries(ages).map(([id, a]) => ({ id, name: a.name })),
                      ],
                      f.age,
                      (age) => on.filter({ age }),
                    ),
                    s.folders.length
                      ? select(
                          'Mappe',
                          [...any('Alle mapper', s.folders), { id: '\n', name: 'Uten mappe' }],
                          f.folder,
                          (folder) => on.filter({ folder }),
                        )
                      : null,
                    s.tags.length
                      ? select('Merkelapp', any('Alle merkelapper', s.tags), f.tag, (tag) =>
                          on.filter({ tag }),
                        )
                      : null,
                    select(
                      'Rekkefølge',
                      [
                        { id: 'new', name: 'Nyeste først' },
                        { id: 'old', name: 'Eldste først' },
                        { id: 'name', name: 'Etter navn' },
                      ],
                      f.order,
                      (order) => on.filter({ order }),
                    ),
                  ),
                )
              : null,
            s.items.length
              ? cards
              : el('p', {}, s.total ? 'Ingen drager passer med søket.' : 'Ingen lagrede drager ennå.'),
            more,
            picking
              ? null
              : el(
                  'div',
                  { className: 'actions foot' },
                  chip('Hent inn utkast', pickDrafts, line),
                  s.total ? chip('Last ned alle', on.backup, line) : null,
                  chip('Modellfiler', () => on.sheet('files'), line),
                ),
          ),
        ],
      }
    },

    item(s) {
      const r = s.item
      const age = r.draft.recipe.profile
      const name = field('Navn', r.name, { maxLength: 40 })
      const folder = field('Mappe', r.folder, { maxLength: 30, placeholder: 'Ingen mappe', list: 'folders' })
      folder.setAttribute('list', 'folders')
      const tags = field('Merkelapper', r.tags.join(', '), { placeholder: 'For eksempel ild, boss' })
      const keep = () =>
        on.describe(r.id, { name: name.value, folder: folder.value, tags: tags.value.split(',') })
      for (const f of [name, folder, tags]) enter(f, keep)
      const label = (text, node) => el('label', {}, el('span', {}, text), node)
      return {
        nodes: [
          head(r.name, () => on.sheet('mine')),
          el(
            'div',
            { className: 'scroll' },
            el('div', { className: 'big' }, shot(s, r.draft)),
            el(
              'div',
              { className: 'actions' },
              chip('Åpne', () => on.openDraft(r.id), fire),
              s.has(age) ? chip('Sammenlign med skjermen', () => on.pairScreen(r.id), line) : null,
              s.total > 1 ? chip('Sammenlign med en annen', () => on.pickPair(r.id), line) : null,
              s.age === age ? chip('Bytt ut med dragen du ser nå', () => on.replace(r.id), line) : null,
            ),
            el(
              'div',
              { className: 'form' },
              label('Navn', name),
              label('Mappe', folder),
              label('Merkelapper', tags),
              el(
                'datalist',
                { id: 'folders' },
                s.folders.map((x) => el('option', { value: x })),
              ),
              chip('Lagre opplysninger', keep, line),
            ),
            r.code
              ? [
                  el('h3', {}, 'Laget fra forslag'),
                  el(
                    'div',
                    { className: 'actions' },
                    chip('Vis de samme seks igjen', () => on.useCode(r.code), line),
                  ),
                ]
              : null,
            el('h3', {}, 'Tidligere versjoner'),
            r.versions.length
              ? el(
                  'div',
                  { className: 'versions' },
                  r.versions
                    .map((v, i) =>
                      el(
                        'div',
                        { className: 'version' },
                        shot(s, v.draft),
                        el('span', {}, date.format(v.time), el('small', {}, differ(r.draft, v.draft, s))),
                        chip('Gå tilbake', () => on.restore(r.id, i), {
                          className: 'chip line',
                          'aria-label': `Gå tilbake til versjonen fra ${date.format(v.time)}`,
                        }),
                      ),
                    )
                    .reverse(),
                )
              : el('p', {}, 'Når du lagrer endringer, blir den forrige utgaven liggende her.'),
            el(
              'div',
              { className: 'actions foot' },
              chip('Dupliser', () => on.duplicate(r.id), line),
              chip('Last ned', () => on.download(r.id), line),
              chip('Slett', () => on.remove(r.id), { className: 'chip line danger' }),
            ),
          ),
        ],
      }
    },

    files: (s) => ({
      nodes: [
        head('Modellfiler', () => on.sheet('mine')),
        el(
          'div',
          { className: 'scroll' },
          el(
            'p',
            {},
            'Velg Dragon-Creator-Classic.zip, eller GLB-filene hver for seg. Filene leses her og sendes ikke noe sted.',
          ),
          el('div', { className: 'actions' }, chip('Velg filer', pickModels, fire)),
          s.ages.map((a) => el('p', {}, `${a.has ? '✓' : '–'} ${a.name}${a.has ? '' : ' mangler'}`)),
          s.stored
            ? [
                el('p', {}, 'Modellene huskes på denne enheten.'),
                el('div', { className: 'actions' }, chip('Fjern fra denne enheten', on.forget, line)),
              ]
            : null,
        ),
      ],
    }),
  }
  /** The two changes that show most, in a few words. */
  const boldest = (list) => {
    const size = (d) =>
      d.feature.type === 'range' ? Math.abs(d.a - d.b) / (d.feature.max - d.feature.min) : 0.5
    return list
      .toSorted((a, b) => size(b) - size(a))
      .slice(0, 2)
      .map((d) => `${d.feature.name} ${show(d.feature, d.b)}`)
      .join(', ')
  }
  function differ(now, then, s) {
    const list = s.compare(now, then)
    if (!list.length) return 'Lik dagens utgave'
    const text = list
      .slice(0, 2)
      .map((d) => `${featureOf(then.recipe.profile, d.feature.id).name} ${show(d.feature, d.b)}`)
    return text.join(', ') + (list.length > 2 ? ` og ${list.length - 2} til` : '')
  }
  function notes(s) {
    const text = [
      s.saved ? '' : 'Nettleseren tar ikke vare på utkast her. Last ned det du vil beholde.',
      s.unread ? `${s.unread} utkast kunne ikke leses. De er ikke endret.` : '',
      s.oldUnread ? 'Biblioteket fra forrige utgave kunne ikke leses. Det er ikke endret.' : '',
    ].filter(Boolean)
    return text.map((t) => el('p', { className: 'warn' }, t))
  }
  function card(s, it) {
    const act = s.picking ? () => on.pairWith(it.id) : () => on.item(it.id)
    const star = el('button', {
      type: 'button',
      className: 'star',
      'aria-pressed': it.favourite,
      'aria-label': `Favoritt: ${it.name}`,
      onclick: () => on.favourite(it.id, !it.favourite),
    })
    swap(star, 'star')
    return el(
      'div',
      { className: 'card' },
      el(
        'button',
        {
          type: 'button',
          className: 'head',
          onclick: act,
          disabled: s.picking?.id === it.id,
          'aria-label': s.picking ? `Sammenlign med ${it.name}` : `Vis ${it.name}`,
        },
        shot(s, it.draft),
        el('strong', {}, it.name),
        el(
          'small',
          {},
          [ages[it.draft.recipe.profile].name, it.folder, ...it.tags].filter(Boolean).join(' · '),
        ),
      ),
      star,
    )
  }

  let open = null
  let key = ''
  let before = null
  let off = null
  const named = (b) => b?.getAttribute?.('aria-label') || b?.textContent
  return {
    draw(s) {
      if (!s.sheet) {
        if (open) {
          off?.()
          off = null
          cover.replaceChildren()
          open = null
          key = ''
          before?.focus?.({ preventScroll: true })
          before = null
        }
        return
      }
      const now = JSON.stringify([
        s.sheet,
        s.age,
        ...{
          suggest: () => [s.idea, s.locks],
          mine: () => [s.items, s.changed, s.filter, s.picking, s.saved, s.total, s.folders, s.tags],
          item: () => [s.item, s.saved, s.total, s.ages],
          files: () => [s.ages, s.stored],
        }[s.sheet](),
      ])
      if (now === key) return
      const about = `${s.sheet}/${s.sheet === 'item' ? s.item.id : ''}`
      const again = open === about
      if (!open) before = document.activeElement
      const focus = document.activeElement
      const focused = cover.contains(focus) ? named(focus) : null
      const caret = focus?.type === 'search' || focus?.type === 'text' ? focus.selectionStart : null
      const scroll = again ? (cover.querySelector('.scroll')?.scrollTop ?? 0) : 0
      const typed = new Map(
        again
          ? [...cover.querySelectorAll('[data-keep]')]
              .filter((n) => n.value !== n.defaultValue)
              .map((n) => [n.dataset.keep, n.value])
          : [],
      )
      off?.()
      key = now
      open = about
      const made = makers[s.sheet](s)
      off = made.off ?? null
      cover.replaceChildren(
        el(
          'section',
          {
            role: 'dialog',
            'aria-modal': 'true',
            'aria-label': made.nodes[0].querySelector('h2').textContent,
          },
          made.nodes,
        ),
      )
      for (const n of cover.querySelectorAll('[data-keep]')) {
        n.defaultValue = n.value
        if (typed.has(n.dataset.keep)) n.value = typed.get(n.dataset.keep)
      }
      cover.querySelector('.scroll').scrollTop = scroll
      const same =
        again &&
        focused &&
        [...cover.querySelectorAll('button, input, select')].find((b) => named(b) === focused)
      ;(same || cover.querySelector('[aria-label=Lukk]')).focus({ preventScroll: true })
      if (same && caret !== null) same.setSelectionRange?.(caret, caret)
      // The chosen chip in each row is brought into view.
      for (const strip of cover.querySelectorAll('.strip')) {
        const b = strip.querySelector('[aria-pressed=true]')
        if (b) strip.scrollLeft = b.offsetLeft - strip.clientWidth / 2 + b.offsetWidth / 2
      }
    },
    picture(draft, src) {
      for (const node of cover.querySelectorAll('.shot'))
        if (node.dataset.shot === shotKey(draft)) node.replaceChildren(el('img', { src, alt: '' }))
    },
  }
}
