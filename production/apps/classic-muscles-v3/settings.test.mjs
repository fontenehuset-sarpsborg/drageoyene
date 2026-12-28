import assert from 'node:assert/strict'
import { test } from 'node:test'
import { progress } from './fit.mjs'
import { lineup } from './phone.mjs'
import { presets, regions, resolve, shapeAt } from './settings.mjs'

test('original builds, linear sweep, matching material anchors', () => {
  for (const [i, key] of ['agile', 'balanced', 'heavy'].entries())
    assert.deepEqual(shapeAt(i - 1), presets[key])
  for (let n = -1000; n <= 1000; n++) {
    const v = shapeAt(n / 1000)
    assert.deepEqual(resolve(v).limited, [])
    for (const coefficient of progress(v)) assert(Math.abs(coefficient - n / 1000) < 1e-10)
  }
  for (const t of [1.001, -1.001, '0', NaN, null]) assert.throws(() => shapeAt(t))
})
test('control limits preserve individual adjustments and release without hysteresis', () => {
  for (const key of regions) {
    for (const t of [-1, 1]) {
      const r = resolve({ [key]: t })
      assert.equal(r.values[key], t)
      assert.deepEqual(r.limited, [])
    }
  }
  const neck = resolve({ chest: -1, shoulders: -1, neck: 1 })
  assert(neck.limited.includes('neck'))
  assert.equal(neck.requested.neck, 1)
  assert.deepEqual(resolve({ chest: 0, shoulders: 0 }, neck.requested), resolve({ neck: 1 }))
  for (const t of [-1, 1]) {
    const simultaneous = resolve({ chest: t, shoulders: t, neck: t })
    for (const key of ['chest', 'shoulders', 'neck']) assert(Math.abs(simultaneous.values[key]) < 0.81)
  }
  for (const patch of [
    undefined,
    'bad',
    [],
    { foo: 1 },
    { chest: 1.01 },
    { neck: null },
    { back: NaN },
    { flex: -1 },
    { constructor: 0 },
  ])
    assert.throws(() => resolve(patch))
})
test('each control stays continuous and monotone with the others at either end', () => {
  for (const key of regions) {
    for (let mask = 0; mask < 32; mask++) {
      const patch = Object.fromEntries(
        regions.filter((x) => x !== key).map((k, n) => [k, (mask >> n) & 1 ? 1 : -1]),
      )
      let last
      for (let i = -100; i <= 100; i++) {
        const { values: v } = resolve({ ...patch, [key]: i / 100 })
        for (const k of regions) {
          assert(Math.abs(v[k]) <= 1)
          if (last) assert(Math.abs(v[k] - last[k]) < 0.010001)
        }
        if (last) assert(v[key] >= last[key] - 1e-12)
        last = v
      }
    }
  }
})
test('ten distinct shapes with no clamps or colour dependency', () => {
  assert.equal(
    new Set(lineup.map((row) => regions.map((k) => resolve(row.values).values[k]).join('/'))).size,
    10,
  )
  for (const p of lineup) assert.deepEqual(resolve(p.values).limited, [])
})
