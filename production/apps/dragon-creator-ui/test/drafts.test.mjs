import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import test from 'node:test'
import { profiles } from '../../dragon-creator-model/index.mjs'
import { fit, hull } from '../camera.mjs'
import * as D from '../drafts.mjs'
import { readFiles } from '../files.mjs'
import { controls, partOf, parts, partsFor, show } from '../labels.mjs'
import { sha256 } from '../sha256.mjs'

const memory = (text) => {
  let kept = text
  return { getItem: () => kept ?? null, setItem: (_, v) => (kept = v), read: () => kept }
}

test('every control in the model has one named place in the panel', () => {
  for (const p of profiles) {
    const shown = partsFor(p).flatMap((x) => x.controls)
    assert.deepEqual(shown.toSorted(), ['size', ...p.controls].toSorted())
    for (const c of shown) assert.ok(controls[c]?.name && partOf(c))
  }
  assert.ok(!partsFor(profiles.find((p) => p.id === 'baby')).some((p) => p.controls.includes('wingFold')))
  assert.equal(new Set(parts.flatMap((p) => p.controls)).size, parts.flatMap((p) => p.controls).length)
  assert.deepEqual(
    [show('size', 1), show('size', -1), show('muscle', 0.35), show('chest', -0.2)],
    ['120 %', '80 %', '+35', '−20'],
  )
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
    assert.deepEqual(D.startFrom(big, 'original').recipe, D.fresh(p.id).recipe)
    for (const r of [0, 0.5, 0.999999]) assert.equal(D.surprise(big, () => r).size, 0.7)
  }
  assert.throws(() => D.change(D.fresh('baby'), { wingFold: 0.2 }))
  assert.throws(() => D.change(D.fresh('baby'), { muscle: NaN }))
})

test('a file carries settings only and is refused when anything is off', () => {
  const d = D.change(D.fresh('adult-parts'), { size: -0.13, hornLength: 0.77 })
  const text = D.exportDraft('  Ember\u202e\n tail  ', d)
  assert.deepEqual(D.importDraft(text), { name: 'Ember tail', draft: d })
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

test('the library survives a reload, keeps ages apart and never overwrites what it cannot read', () => {
  const s = memory()
  const a = D.createLibrary(s)
  const d = D.change(D.fresh('young'), { wingFold: 1, size: 0.25 })
  const one = a.add('Ember', d)
  const two = a.duplicate(one.id)
  assert.equal(two.name, 'Ember 2')
  a.keep(d)
  a.keep(D.change(D.fresh('baby'), { chest: -1 }))
  const b = D.createLibrary(s)
  assert.deepEqual(b.list(), a.list())
  assert.deepEqual(b.work('young'), d)
  assert.equal(b.work('baby').recipe.values.chest, -1)
  assert.deepEqual(b.work('adult'), D.fresh('adult'))
  const back = b.remove(two.id)
  assert.equal(b.list().length, 1)
  back()
  assert.deepEqual(b.list(), a.list())
  assert.equal(b.rename(two.id, 'Ember'), 'Ember 2')
  b.list()[0].draft.size = 1
  assert.deepEqual(b.list(), a.list())
  const odd = memory('{"version":9}')
  const c = D.createLibrary(odd)
  c.add('Ny', d)
  assert.equal(odd.read(), '{"version":9}')
  assert.ok(c.damaged && !c.saved && c.list().length === 1)
  const full = D.createLibrary({
    getItem: () => null,
    setItem() {
      throw new Error('full')
    },
  })
  full.add('Ny', d)
  assert.equal(full.saved, false)
  assert.equal(D.createLibrary(null).saved, false)
})

test('two open tabs add to the same library instead of wiping it', () => {
  const s = memory()
  const [a, b] = [D.createLibrary(s), D.createLibrary(s)]
  const one = a.add('En', D.fresh('baby'))
  b.add('To', D.fresh('young'))
  b.keep(D.change(D.fresh('adult'), { chest: 1 }))
  a.keep(D.change(D.fresh('baby'), { chest: -1 }))
  const c = D.createLibrary(s)
  assert.deepEqual(
    c.list().map((x) => x.name),
    ['To', 'En'],
  )
  assert.equal(c.work('adult').recipe.values.chest, 1)
  assert.equal(c.work('baby').recipe.values.chest, -1)
  const back = a.remove(one.id)
  b.refresh()
  b.add('En', D.fresh('baby'))
  back()
  assert.deepEqual(
    a
      .list()
      .map((x) => x.name)
      .toSorted(),
    ['En', 'En 2', 'To'],
  )
  assert.throws(() => a.rename('borte', 'x'), RangeError)
})

test('a tab that could not write for a while still keeps what another tab saved', () => {
  const s = memory()
  let full = false
  const tight = {
    getItem: s.getItem,
    setItem(k, v) {
      if (full) throw new Error('full')
      s.setItem(k, v)
    },
  }
  const a = D.createLibrary(tight)
  const old = a.add('Gammel', D.fresh('baby'))
  full = true
  a.add('A', D.fresh('baby'))
  a.remove(old.id)
  full = false
  const b = D.createLibrary(s)
  b.add('B', D.fresh('young'))
  b.keep(D.change(D.fresh('young'), { chest: 1 }))
  a.keep(D.change(D.fresh('baby'), { chest: -1 }))
  const c = D.createLibrary(s)
  assert.deepEqual(
    c
      .list()
      .map((x) => x.name)
      .toSorted(),
    ['A', 'B'],
  )
  assert.equal(c.work('young').recipe.values.chest, 1)
  assert.equal(c.work('baby').recipe.values.chest, -1)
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
