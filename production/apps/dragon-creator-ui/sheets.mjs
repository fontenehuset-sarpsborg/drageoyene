import { change, missingIn, pictureKey, read } from './drafts.mjs'
import { ages, featureOf, inWords, show } from './features.mjs'
import { fold } from './library.mjs'
import { strengths, styles } from './random.mjs'
import { chip, choices, dots, el, fire, icon, line, select, swap } from './ui.mjs'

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
          on.need(...waiting.get(e.target))
        }
    },
    { root: null, rootMargin: '200px' },
  )
  function shot(s, draft, part = null) {
    const src = s.picture(draft, part)
    const node = el(
      'span',
      { className: 'shot', data: { shot: pictureKey(draft, part) } },
      src ? el('img', { src, alt: '' }) : 'Henter …',
    )
    if (!src) {
      waiting.set(node, [draft, part])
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

  /** A list of cards that is built a page at a time, as far as it is scrolled. */
  function growing(one) {
    const cards = el('div', { className: 'cards' })
    const more = el('div', { className: 'more-below' })
    let items = []
    let shown = 0
    const add = () => {
      const next = items.slice(shown, shown + page)
      shown += next.length
      cards.append(...next.map(one))
      more.hidden = shown >= items.length
    }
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
    return {
      nodes: [cards, more],
      off: () => below.disconnect(),
      show(list, reach) {
        items = list
        shown = 0
        cards.replaceChildren()
        do add()
        while (shown < Math.min(items.length, reach))
      },
    }
  }

  const makers = {
    suggest(s) {
      const i = s.idea
      const kinds = [
        ...s.categories.map((c) => ({ id: c.id, name: c.id === 'all' ? 'Hele dragen' : c.name })),
        { id: 'size', name: 'Størrelse' },
      ]
      const nameOf = (c) => (c.id === 'all' ? 'Størrelse' : c.name)
      const locked = (c) => c.features.every((f) => s.locks.includes(f.id))
      const partly = (c) => c.features.some((f) => s.locks.includes(f.id))
      const part = ['all', 'size'].includes(i.scope) ? null : i.scope
      const scope = kinds.find((k) => k.id === i.scope).name
      const held = s.categories.filter(partly)
      const code = field('Kode', i.code, { spellcheck: false, autocapitalize: 'characters' })
      delete code.dataset.keep
      const words = apart(i.list.map((d) => s.compare(i.base, d)))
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
              'aria-description': words[n],
              onclick: () => on.pickIdea(n),
            },
            shot(s, d, part),
            el('b', {}, String(n + 1)),
            el('small', {}, words[n]),
          ),
        ),
      )
      return {
        nodes: [
          head('Forslag'),
          el(
            'div',
            { className: 'scroll six' },
            el(
              'div',
              { className: 'ask' },
              choices('Retning', styles, i.style, (style) => on.ideas({ style })),
              choices('Variasjon', strengths, i.strength, (strength) => on.ideas({ strength })),
              el(
                'div',
                { className: 'asked' },
                el(
                  'span',
                  { className: 'now' },
                  shot(s, i.base, part),
                  el('small', {}, JSON.stringify(i.base) === JSON.stringify(s.now) ? 'Nå' : 'Valgt'),
                ),
                el(
                  'div',
                  { className: 'wrap' },
                  chip(`Endre: ${scope}`, () => on.asking('scope'), {
                    'aria-expanded': s.asking === 'scope',
                    className: 'chip line open',
                  }),
                  chip(
                    held.length
                      ? `Låst: ${held.length < 3 ? held.map(nameOf).join(', ') : held.length}`
                      : 'Lås noe',
                    () => on.asking('locks'),
                    { 'aria-expanded': s.asking === 'locks', className: 'chip line open' },
                  ),
                ),
              ),
              s.asking === 'scope'
                ? choices('Hva skal endres', kinds, i.scope, (scope) => on.ideas({ scope }))
                : null,
              s.asking === 'locks'
                ? el(
                    'div',
                    { className: 'wrap locks', role: 'group', 'aria-label': 'Låste deler' },
                    s.categories.map((c) => {
                      const b = chip(c.id === 'all' ? 'Størrelse' : c.name, () => on.lockPart(c.id), {
                        'aria-pressed': locked(c),
                        className: `chip${partly(c) && !locked(c) ? ' part' : ''}`,
                        data: { hold: c.id },
                      })
                      b.prepend(icon(partly(c) ? 'lock' : 'open'))
                      return b
                    }),
                  )
                : null,
            ),
            i.list.length
              ? grid
              : el('p', { className: 'warn' }, 'Alt er låst her. Lås opp noe, eller velg en annen del.'),
            el(
              'div',
              { className: 'code' },
              el('h3', {}, 'Del eller hent igjen'),
              el('p', {}, 'Koden gir de samme seks igjen, også dragen du startet fra og det som var låst.'),
              el(
                'div',
                { className: 'save' },
                enter(code, () => on.useCode(code.value)),
                chip('Kopier', () => on.copyCode(i.code), line),
                chip('Bruk koden', () => on.useCode(code.value), line),
              ),
            ),
          ),
          el(
            'footer',
            {},
            i.past.length
              ? el(
                  'button',
                  {
                    type: 'button',
                    className: 'chip line back',
                    'aria-label': 'Forrige seks',
                    onclick: on.backIdea,
                  },
                  icon('undo'),
                )
              : null,
            chip('Nye seks', () => on.ideas({}), line),
            chip('Bygg videre', on.evolve, { className: 'chip line', disabled: i.pick < 0 }),
            chip('Bruk', on.useIdea, { className: 'chip fire', disabled: i.pick < 0 }),
          ),
        ],
      }
    },

    /** Every choice of one feature, each shown on the dragon as it is now. */
    choose(s) {
      const f = featureOf(s.age, s.choose.id)
      const now = read(s.now, f.id)
      const part = s.categories.find((c) => c.id === f.category)
      const view = part && part.id !== 'all' ? part.id : null
      const groups = [...new Set(f.options.map((o) => o.group).filter(Boolean))]
      const search = field('Søk', s.choose.text, {
        type: 'search',
        placeholder: `Søk i ${f.options.length}`,
        oninput: () => on.sift({ text: search.value }),
      })
      delete search.dataset.keep
      const none = el('p', {}, 'Ingen passer med søket.')
      const one = (o) =>
        el(
          'div',
          { className: 'card' },
          el(
            'button',
            {
              type: 'button',
              className: 'head',
              'aria-pressed': o.id === now,
              'aria-label': o.name,
              data: { option: `${f.id}/${o.id}` },
              onclick: () => on.choosePicked(o.id),
            },
            shot(s, change(s.now, { [f.id]: o.id }), view),
            el('strong', {}, ...dots(o.colors), o.name),
            o.line ? el('small', {}, o.line) : null,
          ),
        )
      const list = growing(one)
      const find = ({ choose }) => {
        const text = fold(choose.text)
        const all = f.options.filter(
          (o) =>
            (!choose.group || o.group === choose.group) && fold(`${o.name} ${o.line ?? ''}`).includes(text),
        )
        none.hidden = all.length > 0
        return all
      }
      list.show(find(s), Math.max(s.reach ?? 0, f.options.findIndex((o) => o.id === now) + 1))
      return {
        off: list.off,
        update(next) {
          s = next
          list.show(find(s), 0)
        },
        nodes: [
          head(f.name),
          el(
            'div',
            { className: 'scroll' },
            el('p', { className: 'chosen' }, `Valgt: ${show(f, now)}`),
            f.options.length > 12 ? el('div', { className: 'find' }, search) : null,
            groups.length > 1
              ? choices(
                  'Gruppe',
                  [{ id: '', name: 'Alle' }, ...groups.map((id) => ({ id, name: id }))],
                  s.choose.group,
                  (group) => on.sift({ group }),
                )
              : null,
            list.nodes,
            none,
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
      const none = el('p')
      const list = growing((it) => card(s, it))
      // Searching only changes the cards, so the keyboard is never disturbed.
      const update = (now) => {
        s = now
        list.show(s.items, s.reach ?? 0)
        none.textContent = s.total ? 'Ingen drager passer med søket.' : 'Ingen lagrede drager ennå.'
        none.hidden = s.items.length > 0
      }
      update(s)
      const picking = s.picking?.name
      return {
        off: list.off,
        update,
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
                  s.kin
                    ? el(
                        'div',
                        { className: 'kin' },
                        el('b', {}, `✓ ${s.kin.name} er lagret`),
                        chip('Lag en kopi', () => on.duplicate(s.kin.id), line),
                      )
                    : el(
                        'div',
                        { className: 'save' },
                        enter(name, save),
                        chip(s.changed ? 'Lagre som ny' : 'Lagre', save, s.changed ? line : fire),
                      ),
                ],
            notes(s),
            s.total > 1 || f.text || f.age || f.folder || f.tag || f.favourite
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
                    s.folders.length || f.folder
                      ? select(
                          'Mappe',
                          [
                            ...any('Alle mapper', withNow(s.folders, f.folder)),
                            { id: '\n', name: 'Uten mappe' },
                          ],
                          f.folder,
                          (folder) => on.filter({ folder }),
                        )
                      : null,
                    s.tags.length || f.tag
                      ? select('Merkelapp', any('Alle merkelapper', withNow(s.tags, f.tag)), f.tag, (tag) =>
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
            list.nodes[0],
            none,
            list.nodes[1],
            !picking && s.total
              ? el(
                  'p',
                  { className: 'only-here' },
                  'Dragene ligger bare på denne enheten. Ta vare på dem med «Last ned alle».',
                )
              : null,
            picking
              ? null
              : el(
                  'div',
                  { className: 'actions foot' },
                  chip('Hent inn fra fil', pickDrafts, line),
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
      const fields = [name, folder, tags]
      const was = () => fields.map((f) => f.value)
      let told = was()
      // Kept as soon as a field is left. There is no button to forget.
      const flush = () => {
        // Only what was written here is sent, so another tab keeps what it changed.
        const [n, f, t] = was().map((v, i) => (v === told[i] ? undefined : v))
        if (n === undefined && f === undefined && t === undefined) return
        told = was()
        on.describe(r.id, { name: n, folder: f, tags: t?.split(',') })
      }
      for (const f of [name, folder, tags]) {
        f.removeAttribute('data-keep')
        f.addEventListener('change', flush)
        enter(f, () => f.blur())
      }
      const update = ({ item: now }) => {
        for (const [i, v] of [now.name, now.folder, now.tags.join(', ')].entries())
          if (fields[i] !== document.activeElement) told[i] = fields[i].value = v
        title.querySelector('h2').textContent = now.name
      }
      const title = head(r.name, () => on.sheet('mine'))
      const label = (text, node) => el('label', {}, el('span', {}, text), node)
      return {
        update,
        flush,
        nodes: [
          title,
          el(
            'div',
            { className: 'scroll' },
            el('div', { className: 'big' }, shot(s, r.draft)),
            missingIn(r.draft).length
              ? el(
                  'p',
                  { className: 'warn' },
                  'Dragen bruker en del som mangler her. Valgene er tatt vare på.',
                )
              : null,
            el(
              'div',
              { className: 'actions' },
              chip('Åpne', () => on.openDraft(r.id), fire),
              s.has(age) ? chip('Sammenlign med dragen din nå', () => on.pairScreen(r.id), line) : null,
              s.total > 1 ? chip('Sammenlign med en annen', () => on.pickPair(r.id), line) : null,
              s.age === age ? chip('Erstatt med dragen din nå', () => on.replace(r.id), line) : null,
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
          el('p', {}, 'Velg en modellpakke eller enkeltfiler. Filene åpnes på enheten.'),
          el('div', { className: 'actions' }, chip('Velg filer', pickModels, fire)),
          s.ages.map((a) => el('p', {}, `${a.has ? '✓' : '–'} ${a.name}${a.has ? '' : ' mangler'}`)),
          s.extraFiles.map((x) =>
            el(
              'p',
              {},
              `${x.missing ? '–' : '✓'} ${x.name}${x.missing ? ` mangler ${x.missing} av ${x.total} filer` : ''}`,
            ),
          ),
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
  const withNow = (list, now) => (now && now !== '\n' && !list.includes(now) ? [...list, now] : list)
  /** For each suggestion, the two changes that set it most apart from the other ones. */
  function apart(lists) {
    const place = (d, v) => (d.feature.type === 'range' ? v / (d.feature.max - d.feature.min) : 0)
    const sum = new Map()
    for (const d of lists.flat()) sum.set(d.feature.id, (sum.get(d.feature.id) ?? 0) + place(d, d.b - d.a))
    const score = (d) =>
      d.feature.type === 'range'
        ? Math.abs(place(d, d.b - d.a) - sum.get(d.feature.id) / lists.length) +
          Math.abs(place(d, d.b - d.a)) / 4
        : 1
    return lists.map((list) =>
      list
        .toSorted((a, b) => score(b) - score(a))
        .slice(0, 2)
        .map((d, i) => {
          const text = inWords(d.feature, d.a, d.b)
          return i ? text[0].toLowerCase() + text.slice(1) : text
        })
        .join(', '),
    )
  }
  function differ(now, then, s) {
    const list = s.compare(now, then)
    if (!list.length) return 'Lik dagens utgave'
    const text = list.slice(0, 2).map((d) => `${d.feature.name} ${show(d.feature, d.b)}`)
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
  let seen = ''
  let before = null
  let off = null
  let now = null
  // The same words can stand in two groups, such as a part to change and a part to lock.
  const named = (b) =>
    `${b?.closest?.('[role=group]')?.getAttribute('aria-label') ?? ''}/${b?.getAttribute?.('aria-label') || b?.textContent}`
  return {
    flush: () => now?.flush?.(),
    draw(s) {
      if (!s.sheet) {
        if (open) {
          off?.()
          off = null
          cover.replaceChildren()
          now = null
          open = null
          key = ''
          before?.focus?.({ preventScroll: true })
          before = null
        }
        return
      }
      const facts = s.filter && { ...s.filter, text: '' }
      const next = JSON.stringify([
        s.sheet,
        s.age,
        ...{
          suggest: () => [s.idea, s.locks, s.asking],
          mine: () => [s.changed, s.kin, facts, s.picking, s.saved, s.total, s.folders, s.tags],
          item: () => [
            { ...s.item, name: '', folder: '', tags: [], favourite: false, rev: 0 },
            s.saved,
            s.total,
            s.ages,
          ],
          files: () => [s.ages, s.stored, s.extraFiles],
          choose: () => [{ ...s.choose, text: '' }, s.now],
        }[s.sheet](),
      ])
      const light = JSON.stringify([s.items, s.item, s.choose?.text])
      if (next === key) {
        if (light !== seen) now.update?.(s)
        seen = light
        return
      }
      seen = light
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
      key = next
      open = about
      const made = makers[s.sheet](s)
      off = made.off ?? null
      now = made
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
      const box = cover.querySelector('.scroll')
      box.scrollTop = scroll
      // A long list opens where the choice is.
      const at = !again && s.sheet === 'choose' && cover.querySelector('.card [aria-pressed=true]')
      if (at) {
        const [a, b] = [at.getBoundingClientRect(), box.getBoundingClientRect()]
        if (a.bottom > b.bottom) box.scrollTop += a.top - b.top - (b.height - a.height) / 2
      }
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
    picture(key, src) {
      for (const node of cover.querySelectorAll('.shot'))
        if (node.dataset.shot === key) node.replaceChildren(el('img', { src, alt: '' }))
    },
  }
}
