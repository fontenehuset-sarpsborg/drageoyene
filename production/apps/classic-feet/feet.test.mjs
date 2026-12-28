import assert from 'node:assert/strict'
import { test } from 'node:test'
import { styles } from '../classic-wing-finish/index.mjs'
import { basis, form } from './forms.mjs'
import { feet } from './index.mjs'

const probes = [
  [2.551, 0.092, 0.719],
  [2.57, 0.105, 1.25],
  [2.29, 0.103, 1.702],
  [-0.188, 0.097, 0.754],
  [-0.162, 0.087, 1.243],
  [-0.345, 0.095, 1.613],
]

test('twelve foot sets are independent of the twelve retained wing finishes', () => {
  assert.equal(feet.length, 12)
  assert.equal(feet[0].id, 'classic')
  assert.equal(new Set(feet.map((f) => f.id)).size, 12)
  assert.equal(new Set(feet.map((f) => f.name)).size, 12)
  assert.equal(new Set(styles.map((s) => s.key)).size, 12)
  const shapes = new Set()
  for (const { id } of feet) {
    const point = form({ id, size: 0, claw: 0 })
    const tips = probes.map(([x, y, z]) => point(basis(x, y, z)))
    if (id === 'classic') assert.deepEqual(tips, probes)
    shapes.add(JSON.stringify(tips.map((v) => v.map((a) => a.toFixed(2)))))
  }
  assert.equal(shapes.size, 12)
})
test('the four feet mirror at every slider corner, with three separate claw regions', () => {
  for (const [k, [x, y, z]] of probes.entries()) {
    const local = basis(x, y, z)
    assert.equal(local.mark, 1)
    assert.equal(local.toe, (k % 3) - 1)
    for (const { id } of feet)
      for (const size of [-1, 0, 1])
        for (const claw of [-1, 0, 1]) {
          const apply = form({ id, size, claw })
          const [a, b, c] = apply(local)
          assert.ok([a, b, c].every(Number.isFinite))
          assert.ok(b > local.ground)
          assert.deepEqual(apply(basis(x, y, -z)), [a, b, -c])
        }
  }
})
test('sculpting a claw must not lift the soles or open the back of the ankle', () => {
  for (const { id } of feet)
    for (const size of [-1, 0, 1])
      for (const claw of [-1, 0, 1]) {
        const point = form({ id, size, claw })
        for (const [x, y, z] of [
          [1.757, 0, 1.007],
          [1.737, 0, 1.08],
          [-0.857, 0.01758671, 1.023],
        ]) {
          const local = basis(x, y, z)
          assert.equal(local.mark, 0)
          assert.equal(point(local)[1], y)
        }
        for (const x of [-0.65, 1.67]) {
          assert.deepEqual(point(basis(x, 0.52, 0.93)), [x, 0.52, 0.93])
        }
      }
})
