import assert from 'node:assert/strict'
import test from 'node:test'
import {
  apiVersion,
  bindClassic,
  controlAt,
  defaults,
  identify,
  profiles,
  uniformScale,
  validateRecipe,
} from '../apps/dragon-creator-model/index.mjs'

test('Classic offers controls only on supported profiles', () => {
  assert.equal(apiVersion, 1)
  assert.deepEqual(
    profiles.map((p) => [p.id, p.controls.length]),
    [
      ['baby', 3],
      ['young', 4],
      ['adult', 4],
      ['adult-parts', 9],
    ],
  )
  for (const p of profiles) {
    assert.ok(Object.isFrozen(p) && Object.isFrozen(p.controls))
    assert.equal(p.controls.includes('wingFold'), p.id !== 'baby')
    assert.equal(p.controls.includes('maneLength'), p.id === 'adult-parts')
    assert.deepEqual(Object.keys(defaults(p.id)), p.controls)
    const values = defaults(p.id)
    values.muscle = -1
    values.wingSpan = 1
    const recipe = { version: 1, profile: p.id, values }
    const copy = validateRecipe(JSON.parse(JSON.stringify(recipe)))
    assert.deepEqual(copy, recipe)
    copy.values.muscle = 0
    assert.equal(values.muscle, -1)
    assert.equal(defaults(p.id).muscle, 0)
    assert.throws(() => validateRecipe({ ...recipe, version: 2 }))
    assert.throws(() => validateRecipe({ ...recipe, values: {} }))
    assert.throws(() => validateRecipe({ ...recipe, values: { ...values, invented: 0 } }))
    for (const v of [-2, 1.01, NaN, Infinity, null, '1']) {
      assert.throws(() => validateRecipe({ ...recipe, values: { ...values, muscle: v } }))
      assert.throws(() => uniformScale(v))
    }
  }
})
test('Classic refuses unverified files, mismatched meshes and bad hits', async () => {
  await assert.rejects(identify(new Uint8Array([1, 2, 3])), /Unknown model file/)
  assert.throws(() => bindClassic({}), /digest/)
  assert.throws(() => bindClassic({}, profiles[0]), /layout/)
  assert.throws(() => defaults('other'))
  assert.equal(controlAt({}, 'adult-parts', 0), null)
  const mesh = { geometry: { attributes: { position: { count: 14007 } } } }
  for (const [i, key] of [
    [-1, null],
    [8050, 'barbLength'],
    [8795, 'hornLength'],
    [10547, 'maneLength'],
    [12203, 'ridgeHeight'],
    [13995, 'barbLength'],
    [14007, null],
  ])
    assert.equal(controlAt(mesh, 'adult-parts', i), key)
})
test('size is uniform and independent of anatomy', () => {
  assert.deepEqual([-1, 0, 0.5, 1].map(uniformScale), [0.8, 1, 1.1, 1.2])
})
