// Run from production with node --test apps/creator-bridge/speed.test.mjs
// Measure separately from browser rendering and real-device frame timing.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import test from 'node:test'
import { specials } from '../age-parts/specials.mjs'
import { change, fresh, readMany } from '../dragon-creator-ui/drafts.mjs'
import { featuresOf, moduleOf, register } from '../dragon-creator-ui/features.mjs'
import { freeIn, fromCode, suggest, toCode } from '../dragon-creator-ui/random.mjs'
import { examples, features, install } from './bridge.mjs'

// Reuse the production registration with only the six later options removed.
// Each test releases its own registry entry, without editing shared features.
function setup(t, first = false) {
  const remove = install()
  let catalogue = features
  if (first) {
    const classic = moduleOf('classic')
    remove()
    catalogue = features.map((f) => {
      const extra = specials[f.id]
      if (!extra) return f
      const options = f.options.filter((o) => o.id !== extra.id)
      assert.equal(options.length, f.options.length - 1)
      return { ...f, options }
    })
    t.after(register({ ...classic, features: catalogue }))
  } else t.after(remove)
  const patch = Object.fromEntries(
    catalogue.map((f) => [
      `classic/${f.id}`,
      f.type === 'choice' ? f.options.at(-1).id : f.type === 'toggle' ? true : f.neutral,
    ]),
  )
  return { patch, base: fresh('adult-parts') }
}

// Complete drafts from Creator 2.1 before batching, and the Classic catalogue
// with all six special options. Choice counts affect seeded random selection.
for (const [label, first, all, preset] of [
  [
    'Original Classic',
    true,
    '8fdeea33bd07448ec6463b659119c5e1263d139f5f0cce4e84234351b9fb3ee6',
    'a94c47781eb27d9c432c3e96acca8c5ad6a97b005ab1ce66634c3d8b935920cb',
  ],
  [
    'Classic with six special parts',
    false,
    '500141a807700ba2570952bd4d48a4510becf5e0af3b2aef5f0eb81595181e0b',
    '305f9ea8b6862e677221c30ffd9f7dd351cfe6bc9cc7cb51cdca676312da12ac',
  ],
]) {
  for (const [name, expected, selection] of [
    ['All controls', all],
    [examples[0].name, preset, examples[0].patch],
  ]) {
    test(`${label} · ${name} · same six suggestions and code`, (t) => {
      const { base, patch } = setup(t, first)
      const values = selection ?? patch
      const draft = change(base, values)
      const original = structuredClone(draft)
      const request = { draft, seed: 32871, style: 'strong', strength: 'large', scope: 'all' }
      const n = freeIn(request).length
      if (values === patch) assert.equal(n, features.length)
      const start = performance.now()
      const six = suggest(request)
      const elapsed = performance.now() - start
      t.diagnostic(`${n} controls, six drafts in ${elapsed.toFixed(1)} ms`)
      assert.equal(createHash('sha256').update(JSON.stringify(six)).digest('hex'), expected)
      assert.deepEqual(suggest(fromCode(toCode(request))), six)
      assert.deepEqual(draft, original)
      assert.deepEqual(base, fresh('adult-parts'))
    })
  }
}
test('A batch cannot retain mutable input, output or another draft', (t) => {
  const { base, patch } = setup(t)
  const draft = change(base, patch)
  const list = featuresOf('adult-parts')
  const first = readMany(draft, list)
  const next = change(draft, { 'classic/chest': -0.4, 'classic/wingLength': 0.7 })
  const after = readMany(next, list)
  first['classic/chest'] = 0.9
  next.extras.classic.values.chest = 0.55
  assert.equal(after['classic/chest'], -0.4)
  assert.equal(readMany(next, list)['classic/chest'], 0.55)
  assert.equal(readMany(draft, list)['classic/chest'], 0)
})
