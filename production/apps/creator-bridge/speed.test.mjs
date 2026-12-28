// Run from production with node --test apps/creator-bridge/speed.test.mjs
// Measure separately from browser rendering and real-device frame timing.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import test from 'node:test'
import { change, fresh, readMany } from '../dragon-creator-ui/drafts.mjs'
import { featuresOf } from '../dragon-creator-ui/features.mjs'
import { freeIn, fromCode, suggest, toCode } from '../dragon-creator-ui/random.mjs'
import { examples, features, install } from './bridge.mjs'

install()
const base = fresh('adult-parts')
const patch = Object.fromEntries(
  features.map((f) => [
    `classic/${f.id}`,
    f.type === 'choice' ? f.options.at(-1).id : f.type === 'toggle' ? true : f.neutral,
  ]),
)

// These are checksums of the complete six drafts returned by the original
// Creator 2.1 implementation for the first Classic catalogue, before batching.
for (const [name, values, expected] of [
  ['All controls', patch, '8fdeea33bd07448ec6463b659119c5e1263d139f5f0cce4e84234351b9fb3ee6'],
  [examples[0].name, examples[0].patch, 'a94c47781eb27d9c432c3e96acca8c5ad6a97b005ab1ce66634c3d8b935920cb'],
]) {
  test(`${name} · same six suggestions and code`, (t) => {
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
test('A batch cannot retain mutable input, output or another draft', () => {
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
