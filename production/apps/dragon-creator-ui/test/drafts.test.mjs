import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import test from 'node:test'
import { profiles } from '../../dragon-creator-model/index.mjs'
import { fit, hull } from '../camera.mjs'
import * as D from '../drafts.mjs'
import { categoriesFor, categoryOf, featureOf, featuresOf, register, show } from '../features.mjs'
import { readFiles } from '../files.mjs'
import { most, openLibrary } from '../library.mjs'
import * as R from '../random.mjs'
import { sha256 } from '../sha256.mjs'

// The browser's database in miniature, with a switch for a full disk.
const tables = () => {
  const t = { drafts: new Map(), work: new Map(), pictures: new Map(), meta: new Map() }
  return {
    full: false,
    all: async (n) => [...t[n].values()].map((v) => structuredClone(v)),
    keys: async (n) => [...t[n].keys()],
    get: async (n, id) => structuredClone(t[n].get(id)),
    async put(n, id, v) {
      if (this.full) throw new Error('full')
      t[n].set(id, structuredClone(v))
    },
    async edit(n, id, act) {
      if (this.full) throw new Error('full')
      const next = act(structuredClone(t[n].get(id)))
      t[n].set(id, structuredClone(next))
      return next
    },
    async remove(n, id) {
      if (this.full) throw new Error('full')
      t[n].delete(id)
    },
  }
}

const all = (p) => featuresOf(p.id)
test('every control in the model has one named place, and nothing else is promised', () => {
  for (const p of profiles) {
    const shown = categoriesFor(p.id).flatMap((c) => c.features.map((f) => f.id))
    assert.deepEqual(shown.toSorted(), ['size', ...p.controls].toSorted())
    for (const f of all(p)) assert.ok(f.name && f.low && f.high && f.category !== 'more', f.id)
    for (const c of p.controls) assert.equal(featureOf(p.id, c).category, categoryOf(c))
    const ids = categoriesFor(p.id).map((c) => c.id)
    for (const none of ['head', 'material', 'pattern', 'effect', 'more']) assert.ok(!ids.includes(none))
  }
  assert.ok(!featureOf('baby', 'wingFold'))
  const f = (id) => featureOf('adult-parts', id)
  assert.deepEqual(
    [show(f('size'), 1), show(f('size'), -1), show(f('muscle'), 0.35), show(f('chest'), -0.2)],
    ['120 %', '80 %', '+35', '−20'],
  )
})

// A made-up module, shaped like the wing pairs and patterns being built elsewhere.
const paint = {
  id: 'paint',
  version: 1,
  supports: (p) => p.id === 'adult-parts',
  attach: () => ({ apply() {} }),
  features: [
    {
      id: 'pattern',
      category: 'pattern',
      type: 'choice',
      name: 'Mønster',
      neutral: 'none',
      options: [
        { id: 'none', name: 'Uten' },
        { id: 'spots', name: 'Prikker' },
      ],
    },
    {
      id: 'shine',
      category: 'material',
      type: 'range',
      name: 'Glans',
      min: 0,
      max: 1,
      neutral: 0,
      low: 'Matt',
      high: 'Blank',
    },
    { id: 'glow', category: 'effect', type: 'toggle', name: 'Glød', neutral: false },
  ],
}
test('a new module brings its own categories, is saved, and leaves old drafts alone', () => {
  const plain = D.fresh('adult-parts')
  const code = R.toCode({ draft: plain, seed: 5 })
  const before = R.suggest({ draft: plain, seed: 5 })
  const stop = register(paint)
  let file
  try {
    assert.throws(() => register(paint))
    assert.throws(() =>
      register({ ...paint, id: 'x', features: [{ ...paint.features[0], neutral: 'gone' }] }),
    )
    const ids = categoriesFor('adult-parts').map((c) => c.id)
    for (const id of ['material', 'pattern', 'effect']) assert.ok(ids.includes(id))
    assert.ok(!categoriesFor('adult').some((c) => c.id === 'pattern'))
    const d = D.change(plain, { 'paint/pattern': 'spots', 'paint/shine': 0.375 })
    assert.equal(D.read(d, 'paint/shine'), 0.38)
    assert.equal(D.read(d, 'paint/glow'), false)
    assert.throws(() => D.change(plain, { 'paint/pattern': 'stripes' }))
    assert.deepEqual(D.change(d, { 'paint/pattern': 'none', 'paint/shine': 0 }), plain)
    assert.equal(JSON.parse(D.exportDraft('a', plain)).version, 1)
    file = D.exportDraft('Prikk', d)
    assert.deepEqual(D.importDraft(file).draft, d)
    assert.deepEqual(
      D.compare(plain, d)
        .map((x) => x.feature.id)
        .toSorted(),
      ['paint/pattern', 'paint/shine'],
    )
    for (const x of R.suggest({ draft: d, scope: 'pattern', strength: 'large', seed: 3 }))
      assert.equal(D.read(x, 'paint/shine'), 0.38)
    const all = R.fromCode(R.toCode({ draft: d, seed: 9, locks: ['paint/glow'] }))
    assert.deepEqual([all.draft, all.locks], [d, ['paint/glow']])
    // A code from before the module still gives the same six.
    const old = R.fromCode(code)
    assert.deepEqual(old.locks.toSorted(), ['paint/glow', 'paint/pattern', 'paint/shine'])
    assert.deepEqual(R.suggest(old), before)
    assert.equal(R.toCode(old), code)
    // The order modules arrive in means nothing.
    const other = { ...paint, id: 'alpha' }
    const [ask, stopOther] = [{ draft: d, seed: 4 }, register(other)]
    const [one, first] = [R.suggest(ask), R.toCode(ask)]
    stop()
    stopOther()
    const [s1, s2] = [register(paint), register(other)]
    assert.deepEqual([R.suggest(ask), R.toCode(ask)], [one, first])
    s1()
    assert.throws(() => R.fromCode(first), /ikke har/)
    s2()
  } finally {
    stop()
  }
  // Without the module the file is refused with words, never quietly stripped.
  assert.throws(() => D.importDraft(file), /ikke har/)
})

test('a module can take over controls, move old values along, and be away for a while', async () => {
  const wings = {
    id: 'wings',
    version: 1,
    replaces: ['wingSpan'],
    supports: (p) => p.id === 'adult',
    attach: () => ({ apply() {} }),
    features: [
      { id: 'length', category: 'wing', type: 'range', name: 'Lengde', min: -1, max: 1, neutral: 0 },
    ],
  }
  const store = tables()
  let stop = register(wings)
  const ids = featuresOf('adult').map((f) => f.id)
  assert.ok(ids.includes('wings/length') && !ids.includes('wingSpan') && ids.includes('wingFold'))
  const d = D.change(D.fresh('adult'), { 'wings/length': 0.5 })
  const a = await openLibrary({ store })
  const { id } = a.add({ name: 'Vinge', draft: d })
  a.keep(d)
  await a.settled()
  stop()
  // Away: nothing is lost, and the rest can still be shaped.
  const b = await openLibrary({ store })
  assert.deepEqual([b.unread, D.missingIn(b.get(id).draft)], [0, ['wings']])
  const next = D.change(b.work('adult'), { chest: 1 })
  assert.equal(next.extras.wings.values.length, 0.5)
  assert.deepEqual(D.startFrom(next, 'strong').extras, next.extras)
  // Back in a new version, with and without a way to move values along.
  stop = register({ ...wings, version: 2 })
  assert.deepEqual(D.missingIn(D.checkDraft(next)), ['wings'])
  assert.equal(D.read(next, 'wings/length'), 0)
  stop()
  stop = register({ ...wings, version: 2, migrate: (v) => ({ length: v.length / 2 }) })
  assert.equal(D.read(D.checkDraft(next), 'wings/length'), 0.25)
  stop()
  for (const bad of [
    { attach: undefined },
    { supports: undefined },
    { features: [wings.features[0], wings.features[0]] },
    { features: [{ ...wings.features[0], max: 0.125 }] },
    { features: [{ ...wings.features[0], id: '' }] },
  ])
    assert.throws(() => register({ ...wings, ...bad }), TypeError)
  const quiet = console.error
  console.error = () => {}
  register({
    ...wings,
    supports() {
      throw new Error('broken')
    },
  })
  assert.equal(featuresOf('adult').length, 5)
  console.error = quiet
  register(wings)()
})

test('locked traits are kept by starting points', () => {
  const d = D.change(D.fresh('adult-parts'), { hornLength: -0.4 })
  const strong = D.startFrom(d, 'strong', ['hornLength'])
  assert.equal(strong.recipe.values.hornLength, -0.4)
  assert.equal(strong.recipe.values.chest, 1)
  assert.equal(D.startOf(strong, ['hornLength']), 'strong')
  assert.equal(D.startOf(D.fresh('baby')), 'original')
})

test('the same request gives the same six, and locks and limits hold', () => {
  for (const p of profiles)
    for (const style of R.styles)
      for (const strength of R.strengths)
        for (let seed = 1; seed < 12; seed++) {
          const draft = D.change(D.fresh(p.id), { muscle: 0.9, wingSpan: -1, size: 0.3 })
          const ask = {
            draft,
            style: style.id,
            strength: strength.id,
            locks: ['size', 'wingSpan'],
            seed: seed * 987654321,
          }
          const six = R.suggest(ask)
          assert.equal(six.length, 6)
          assert.deepEqual(R.suggest(R.fromCode(R.toCode(ask))), six)
          assert.equal(new Set(six.map((d) => JSON.stringify(d))).size, 6)
          for (const d of six) {
            assert.equal(d.size, 0.3)
            assert.equal(d.recipe.values.wingSpan, -1)
            const v = d.recipe.values
            assert.ok(Math.abs(v.muscle - v.chest) <= 0.92)
            if (v.maneLength !== undefined) {
              assert.ok(v.maneLength + v.ridgeHeight <= 1.52)
              assert.ok(v.hornLength >= -0.28 || Math.abs(v.hornWidth) <= 0.51)
              assert.ok(Math.abs(v.wingFold) <= 0.71)
            }
          }
        }
})

test('one category changes alone, everything locked gives nothing, and styles differ', () => {
  const draft = D.change(D.fresh('adult-parts'), { chest: 0.4, hornLength: -0.8 })
  for (const c of categoriesFor('adult-parts')) {
    const mine = c.features.map((f) => f.id)
    if (c.id !== 'all')
      for (const d of R.suggest({ draft, scope: c.id, strength: 'large', seed: 77 }))
        for (const f of featuresOf('adult-parts'))
          if (!mine.includes(f.id)) assert.equal(D.read(d, f.id), D.read(draft, f.id), `${c.id} ${f.id}`)
  }
  const sizes = R.suggest({ draft, scope: 'size', seed: 3 })
  assert.equal(new Set(sizes.map((d) => d.size)).size, 6)
  assert.ok(sizes.every((d) => d.recipe.values.chest === 0.4))
  assert.ok(R.suggest({ draft, seed: 3 }).every((d) => d.size === 0))
  const locks = featuresOf('adult-parts').map((f) => f.id)
  assert.deepEqual(R.suggest({ draft, locks, seed: 1 }), [])
  const mean = (style, id) => {
    let sum = 0
    for (let seed = 0; seed < 40; seed++)
      for (const d of R.suggest({ draft: D.fresh('adult-parts'), style, seed })) sum += D.read(d, id)
    return sum / 240
  }
  assert.ok(mean('strong', 'muscle') > mean('elegant', 'muscle') + 0.5)
  assert.ok(mean('cute', 'hornLength') < mean('mystic', 'hornLength') - 0.5)
  assert.ok(mean('fierce', 'ridgeHeight') > mean('cute', 'ridgeHeight') + 0.5)
  const code = R.toCode({ draft, seed: 1 })
  for (const bad of [
    '',
    'hei',
    code.slice(1),
    code.replace(/.$/, (x) => (x === '0' ? '8' : '0')),
    '0'.repeat(40),
  ])
    assert.throws(() => R.fromCode(bad), TypeError)
  assert.deepEqual(R.fromCode(` ${code.toLowerCase()} `).draft, draft)
})

test('chosen traits are copied, and only those both ages have', () => {
  const big = D.change(D.fresh('adult-parts'), { muscle: 0.5, wingFold: 0.4, hornLength: 1, size: 1 })
  const baby = D.fresh('baby')
  const out = D.copyTo(baby, big, ['muscle', 'wingFold', 'hornLength'])
  assert.deepEqual(out, D.change(baby, { muscle: 0.5 }))
  const diff = D.compare(baby, big)
  assert.deepEqual(
    diff
      .filter((d) => d.shared)
      .map((d) => d.feature.id)
      .toSorted(),
    ['muscle', 'size'],
  )
  assert.ok(diff.some((d) => d.feature.id === 'hornLength' && d.a === null && d.b === 1))
})

test('undo and redo follow whole movements and give back exact values', () => {
  const h = D.createHistory(D.fresh('adult-parts'))
  const states = [h.current]
  for (const patch of [{ muscle: 0.33 }, { size: -0.4 }, { hornLength: 1, hornWidth: -1 }]) {
    assert.ok(h.commit(D.change(h.current, patch)))
    states.push(h.current)
  }
  assert.equal(h.commit(h.current), false)
  for (const s of states.slice(0, -1).reverse()) assert.deepEqual(h.undo(), s)
  assert.equal(h.undo(), null)
  for (const s of states.slice(1)) assert.deepEqual(h.redo(), s)
  h.undo()
  h.commit(D.change(h.current, { chest: 1 }))
  assert.equal(h.canRedo, false)
  assert.throws(() => h.commit(D.fresh('baby')))
  h.current.recipe.values.muscle = 0.9
  assert.equal(h.current.recipe.values.muscle, 0.33)
})

test('size and shape are independent, and starting points stay editable', () => {
  for (const p of profiles) {
    const big = D.change(D.fresh(p.id), { size: 0.7 })
    for (const [id] of D.starts) {
      const d = D.startFrom(big, id)
      assert.equal(d.size, 0.7)
      D.checkDraft(D.change(d, { muscle: 0.12 }))
    }
  }
  assert.throws(() => D.change(D.fresh('baby'), { wingFold: 0.2 }))
  assert.throws(() => D.change(D.fresh('baby'), { muscle: NaN }))
})

test('a file carries settings only and is refused when anything is off', () => {
  const d = D.change(D.fresh('adult-parts'), { size: -0.13, hornLength: 0.77 })
  const text = D.exportDraft('  Ember\u202e\n tail  ', d)
  assert.deepEqual(D.importDraft(text), { name: 'Ember tail', draft: d })
  assert.equal(D.cleanName('👨‍👩‍👧 a\u200db'), '👨‍👩‍👧 a b')
  const data = JSON.parse(text)
  assert.equal(data.status, 'utkast')
  const bad = [
    'nei',
    '[]',
    'null',
    JSON.stringify({ ...data, kind: 'x' }),
    JSON.stringify({ ...data, version: 2 }),
    JSON.stringify({ ...data, status: 'godkjent' }),
    JSON.stringify({ ...data, approved: true }),
    JSON.stringify({ ...data, name: '' }),
    JSON.stringify({ ...data, size: 2 }),
    JSON.stringify({ ...data, recipe: { ...data.recipe, profile: 'wyvern' } }),
    JSON.stringify({ ...data, recipe: { ...data.recipe, approved: 1 } }),
    JSON.stringify({ ...data, recipe: { ...data.recipe, values: { ...data.recipe.values, muscle: '1' } } }),
    text.replace('"recipe"', '"__proto__"'),
    ' '.repeat(D.limits.file + 1),
  ]
  for (const x of bad) assert.throws(() => D.importDraft(x), TypeError, x.slice(0, 80))
})

test('the library keeps names, folders, tags, favourites and history through a reload', async () => {
  const store = tables()
  const a = await openLibrary({ store })
  const d = D.change(D.fresh('young'), { wingFold: 1, size: 0.25 })
  const one = a.add({ name: 'Ember', draft: d, folder: ' Ild ', tags: ['Boss', '#boss', 'rød'] })
  assert.deepEqual([one.folder, one.tags], ['Ild', ['Boss', 'rød']])
  const two = a.duplicate(one.id)
  assert.equal(two.name, 'Ember 2')
  a.describe(two.id, { name: 'Ember', favourite: true, folder: '' })
  assert.equal(a.get(two.id).name, 'Ember 2')
  const next = D.change(d, { chest: 0.5 })
  a.update(one.id, next)
  a.update(one.id, next)
  assert.equal(a.get(one.id).versions.length, 1)
  a.restore(one.id, 0)
  assert.deepEqual(a.get(one.id).draft, d)
  assert.deepEqual(
    a.get(one.id).versions.map((v) => v.draft),
    [next],
  )
  a.keep(D.change(D.fresh('baby'), { chest: -1 }))
  await a.settled()
  const b = await openLibrary({ store })
  assert.ok(b.saved)
  assert.deepEqual(b.list({ order: 'name' }), a.list({ order: 'name' }))
  assert.equal(b.work('baby').recipe.values.chest, -1)
  assert.deepEqual(b.work('adult'), D.fresh('adult'))
  const names = (q) =>
    b
      .list(q)
      .map((r) => r.name)
      .toSorted()
  assert.deepEqual(names({ text: 'ROD' }), ['Ember', 'Ember 2'])
  assert.deepEqual(names({ text: 'ild ember' }), ['Ember'])
  assert.deepEqual(names({ favourite: true }), ['Ember 2'])
  assert.deepEqual(names({ folder: '' }), ['Ember 2'])
  assert.deepEqual(names({ tag: 'boss', age: 'baby' }), [])
  assert.deepEqual([b.folders(), b.tags().length], [['Ild'], 2])
  const back = b.remove(one.id)
  b.add({ name: 'Ember', draft: d })
  back()
  assert.deepEqual(names({}), ['Ember', 'Ember 2', 'Ember 3'])
  assert.throws(() => b.get('borte'), RangeError)
  for (let i = 0; i < 30; i++) b.update(two.id, D.change(d, { muscle: i / 100 }))
  assert.equal(b.get(two.id).versions.length, most.versions)
})

test('drafts from 1.0 move in once, and the old record is never touched', async () => {
  const d = D.change(D.fresh('young'), { chest: 0.4 })
  const old = JSON.stringify({
    version: 1,
    items: [{ id: 'x1', name: 'Gammel', time: 5, draft: d }],
    work: { young: d },
  })
  const store = tables()
  const a = await openLibrary({ store, old })
  assert.deepEqual([a.list()[0].name, a.list()[0].draft, a.work('young')], ['Gammel', d, d])
  a.remove('x1')
  a.keep(D.fresh('young'))
  await a.settled()
  const b = await openLibrary({ store, old })
  assert.equal(b.size, 0, 'a deleted old draft must not come back')
  assert.deepEqual(b.work('young'), D.fresh('young'))
  const c = await openLibrary({ store: tables(), old: '{"version":9}' })
  assert.ok(c.oldUnread && c.saved && c.size === 0)
  const half = JSON.parse(old)
  half.items.push({ id: 'x2', name: 'Ødelagt', time: 6, draft: {} })
  const e = await openLibrary({ store: tables(), old: JSON.stringify(half) })
  assert.ok(e.oldUnread && e.size === 1)
})

test('one unreadable record is left in place and the rest is shown', async () => {
  const store = tables()
  const a = await openLibrary({ store })
  a.add({ name: 'God', draft: D.fresh('baby') })
  await a.settled()
  await store.put('drafts', 'ny', { v: 3, id: 'ny', name: 'Fra en nyere utgave' })
  const b = await openLibrary({ store })
  assert.deepEqual([b.size, b.unread], [1, 1])
  b.add({ name: 'To', draft: D.fresh('baby') })
  await b.settled()
  assert.equal((await store.get('drafts', 'ny')).v, 3)
})

test('a store that refuses is reported, and everything waiting is written once it works', async () => {
  const store = tables()
  const told = []
  const a = await openLibrary({ store, changed: (what) => told.push(what) })
  store.full = true
  const one = a.add({ name: 'A', draft: D.fresh('baby') })
  const two = a.add({ name: 'B', draft: D.fresh('baby') })
  a.keep(D.change(D.fresh('baby'), { chest: 1 }))
  await a.settled()
  assert.equal(a.saved, false)
  assert.deepEqual(told, ['storage'])
  store.full = false
  a.remove(one.id)
  await a.settled()
  assert.ok(a.saved)
  const b = await openLibrary({ store })
  assert.deepEqual(
    b.list().map((r) => r.id),
    [two.id],
  )
  assert.equal(b.work('baby').recipe.values.chest, 1)
  assert.equal((await openLibrary()).saved, false)
})

test('two tabs write one record each and hear about the other', async () => {
  const store = tables()
  const [a, b] = [await openLibrary({ store }), await openLibrary({ store })]
  const one = a.add({ name: 'En', draft: D.fresh('baby') })
  const two = b.add({ name: 'To', draft: D.fresh('young') })
  await Promise.all([a.settled(), b.settled()])
  await a.reread(two.id)
  await b.reread(one.id)
  assert.deepEqual([a.size, b.size], [2, 2])
  a.remove(two.id)
  await a.settled()
  await b.reread(two.id)
  assert.equal(b.size, 1)
  assert.throws(() => b.update(two.id, D.fresh('young')), /annen fane/)
})

test('two tabs that change the same dragon lose nothing', async () => {
  const store = tables()
  const a = await openLibrary({ store })
  const { id } = a.add({ name: 'Felles', draft: D.fresh('baby') })
  await a.settled()
  const b = await openLibrary({ store })
  const chest = (v) => D.change(D.fresh('baby'), { chest: v })
  a.update(id, chest(1))
  await a.settled()
  // b has not heard of it.
  b.describe(id, { favourite: true })
  await b.settled()
  const seen = (await openLibrary({ store })).get(id)
  assert.deepEqual([seen.favourite, seen.draft, seen.versions.length], [true, chest(1), 1])
  assert.deepEqual(b.get(id).draft, chest(1))
  await new Promise((r) => setTimeout(r, 3))
  a.update(id, chest(0.5))
  await new Promise((r) => setTimeout(r, 3))
  b.update(id, chest(-0.5))
  await Promise.all([a.settled(), b.settled()])
  const end = (await openLibrary({ store })).get(id)
  assert.deepEqual(end.draft, chest(-0.5))
  assert.deepEqual(end.versions.map((v) => v.draft.recipe.values.chest).toSorted(), [0, 0.5, 1])
  // Each tab changes its own fact, and both stay.
  a.describe(id, { name: 'Nytt navn' })
  await a.settled()
  b.describe(id, { tags: ['ild'] })
  await b.settled()
  assert.deepEqual([b.get(id).name, b.get(id).tags], ['Nytt navn', ['ild']])
  // Word of the other tab's save arrives while this one stands in line to be written.
  let held = null
  const slow = { ...store, put: (...x) => new Promise((ok) => (held = () => ok(store.put(...x)))) }
  const c = await openLibrary({ store: slow })
  c.keep(chest(0.7), id)
  c.update(id, chest(0.7))
  await new Promise((r) => setTimeout(r, 3))
  a.update(id, chest(0.9))
  await a.settled()
  await c.reread(id)
  held()
  await c.settled()
  const all = (await openLibrary({ store })).get(id)
  const shapes = [all.draft, ...all.versions.map((v) => v.draft)].map((d) => d.recipe.values.chest)
  assert.ok(shapes.includes(0.7) && shapes.includes(0.9), String(shapes))
  assert.equal((await openLibrary({ store })).note('baby'), id)
  await b.refresh()
  b.update(id, chest(-0.5))
  await b.settled()
  await a.refresh()
  assert.deepEqual(a.get(id).draft, chest(-0.5))
})

test('going back and forth never pushes older versions out', async () => {
  const a = await openLibrary({ store: tables() })
  const { id } = a.add({ name: 'x', draft: D.fresh('baby') })
  for (const v of [0.1, 0.2, 0.3, 0.4]) a.update(id, D.change(D.fresh('baby'), { chest: v }))
  for (let i = 0; i < 40; i++) a.restore(id, i % 4)
  assert.equal(new Set(a.get(id).versions.map((v) => JSON.stringify(v.draft))).size, 4)
  assert.equal(a.get(id).versions.length, 4)
})

test('a backup brings a deleted dragon back, and keeps both shapes of a changed one', async () => {
  const a = await openLibrary({ store: tables() })
  const one = a.add({ name: 'Ember', draft: D.fresh('baby'), tags: ['ild'] })
  const two = a.duplicate(one.id)
  const text = a.backup()
  a.remove(one.id)
  a.update(two.id, D.change(D.fresh('baby'), { chest: 1 }))
  assert.deepEqual(a.bringBackup(text), { added: 1, known: 1, bad: 0 })
  assert.deepEqual([a.get(one.id).name, a.get(one.id).tags], ['Ember', ['ild']])
  const kept = a.get(two.id)
  assert.deepEqual([kept.draft.recipe.values.chest, kept.versions.length], [1, 1])
  a.bringBackup(text)
  assert.deepEqual([a.size, a.get(two.id)], [2, kept])
  const late = JSON.parse(text)
  late.items[0].time = 1e300
  assert.deepEqual(a.bringBackup(JSON.stringify(late)), { added: 0, known: 1, bad: 1 })
})

test('undo steps know which saved dragon they belong to', () => {
  const h = D.createHistory(D.fresh('baby'))
  const to = (chest) => h.commit(D.change(D.fresh('baby'), { chest }))
  to(0.1)
  to(0.2)
  h.name('ember')
  h.undo()
  assert.equal(h.note, 'ember')
  h.redo()
  to(0.9)
  h.open('other')
  to(0.8)
  assert.equal(h.note, 'other')
  h.undo()
  h.undo()
  assert.equal(h.note, 'ember')
})

test('a thousand dragons are searched quickly, and a backup adds without replacing', async () => {
  const a = await openLibrary({ store: tables() })
  for (let i = 0; i < 1000; i++)
    a.add({
      name: `Drage ${i}`,
      draft: D.change(D.fresh('adult-parts'), { muscle: (i % 200) / 100 - 1 }),
      tags: [`t${i % 9}`],
      folder: `m${i % 5}`,
    })
  const from = performance.now()
  assert.equal(a.list({ text: 'drage 77', order: 'name' }).length, 19)
  assert.equal(a.list({ tag: 't3', folder: 'm2' }).length, 22)
  assert.ok(performance.now() - from < 200)
  const text = a.backup()
  assert.ok(text.length < 1_200_000)
  const b = await openLibrary({ store: tables() })
  b.add({ name: 'Drage 7', draft: D.fresh('baby') })
  assert.deepEqual(b.bringBackup(text), { added: 1000, known: 0, bad: 0 })
  assert.deepEqual(b.bringBackup(text), { added: 0, known: 1000, bad: 0 })
  const evil = JSON.parse(text)
  evil.items[0].draft.size = 9
  assert.deepEqual(b.bringBackup(JSON.stringify(evil)), { added: 0, known: 999, bad: 1 })
  assert.throws(() => b.bringBackup(JSON.stringify({ ...JSON.parse(text), status: 'godkjent' })), TypeError)
})

test('a starting point is recognised until something is changed', () => {
  for (const p of profiles)
    for (const [id] of D.starts) {
      const d = D.startFrom(D.change(D.fresh(p.id), { size: 0.4 }), id)
      assert.equal(D.startOf(d), id)
      assert.equal(D.startOf(D.change(d, { muscle: 0.11 })), null)
    }
})

test('the fallback hash agrees with Node, also around block edges', () => {
  for (const n of [0, 1, 55, 56, 63, 64, 65, 1000, 70001]) {
    const b = Uint8Array.from({ length: n }, (_, i) => (i * 31) & 255)
    assert.equal(sha256(b), createHash('sha256').update(b).digest('hex'))
  }
})

test('wrong files are named and nothing is taken in', async () => {
  const file = (name, text) => ({
    name,
    size: text.length,
    arrayBuffer: async () => new TextEncoder().encode(text).buffer,
  })
  for (const f of [file('a.glb', 'glTF'), file('a.zip', 'PK'), file('a.txt', 'x'), file('b.jpg', 'x')]) {
    const { found, problems } = await readFiles([f])
    assert.equal(found.size, 0)
    assert.equal(problems.length, 1)
  }
  const { problems } = await readFiles([{ name: 'stor.zip', size: 2 ** 30 }])
  assert.match(problems[0], /for stor/)
})

test('framing keeps every point inside an off-centre window', () => {
  const pts = Float32Array.from(
    { length: 900 },
    (_, i) => Math.sin(i * 12.9898) * [3, 2, 2.5][i % 3] + (i % 3 === 1 ? 2 : 0),
  )
  const win = { left: -0.9, right: 0.8, bottom: -0.3, top: 0.85 }
  for (const points of [pts, hull(pts)])
    for (let yaw = 0; yaw < 6.3; yaw += 0.7)
      for (const pitch of [-0.1, 0.13, 0.9])
        for (const aspect of [320 / 568, 390 / 844, 844 / 390]) {
          const { position, basis } = fit(points, yaw, pitch, 24, aspect, win)
          const t = Math.tan((12 * Math.PI) / 180)
          const slip = points === pts ? 1e-3 : 0.02
          for (let i = 0; i < pts.length; i += 3) {
            const v = [0, 1, 2].map((k) => pts[i + k] - position[k])
            const on = (a) => a[0] * v[0] + a[1] * v[1] + a[2] * v[2]
            const depth = -on(basis.back)
            const x = on(basis.right) / depth / t / aspect
            const y = on(basis.up) / depth / t
            assert.ok(
              depth > 0 &&
                x > win.left - slip &&
                x < win.right + slip &&
                y > win.bottom - slip &&
                y < win.top + slip,
            )
          }
        }
})
