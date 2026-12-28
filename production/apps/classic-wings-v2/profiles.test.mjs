import assert from 'node:assert/strict'
import { test } from 'node:test'
import { wingIds as originals } from '../classic-wings/index.mjs'
import { wingIds, wings } from './index.mjs'
import { shape, split } from './profiles.mjs'

const added = wingIds.slice(3)
test('the three Classic pairs retain their keys and order', () => {
  assert.deepEqual(wingIds.slice(0, 3), originals)
  assert.deepEqual(originals, ['classic', 'sail', 'swift'])
  assert.equal(new Set(wingIds).size, 12)
  assert.equal(new Set(wings.map((w) => w.name)).size, 12)
  assert.ok(wings.every((w) => Object.isFrozen(w) && w.description.length))
  assert.throws(() => shape('unknown', 0, 2.7, 1), RangeError)
})
test('each new wing keeps the original shoulder intact on both sides', () => {
  for (const id of added) {
    for (const x of [0.81, 0.94, 1.25, 1.38])
      for (const y of [1.8, 2.1, 2.46])
        for (const z of [-1.01, 0.69]) {
          assert.deepEqual(shape(id, x, y, z), [x, y, z])
          assert.equal(split(id, x, y, x - 0.1, y + 0.1), false)
        }
  }
})
test('nine independent profiles mirror exactly and never split just one side of an edge', () => {
  const silhouettes = new Set()
  for (const id of added) {
    const points = []
    for (const [x, y] of [
      [-1.14, 1.72],
      [-0.65, 1.94],
      [-0.21, 1.59],
      [-0.56, 2.65],
      [0.32, 1.91],
      [0.46, 3.3],
      [0.64, 3.15],
    ]) {
      const [a, b, c] = shape(id, x, y, 1.31)
      assert.ok([a, b, c].every(Number.isFinite))
      assert.deepEqual(shape(id, x, y, -1.31), [a, b, -c])
      points.push([a.toFixed(2), b.toFixed(2)])
      for (const d of [0.05, 0.1, 0.15, 0.2])
        assert.equal(split(id, x, y, x + d, y - d), split(id, x + d, y - d, x, y))
    }
    silhouettes.add(JSON.stringify(points))
  }
  assert.equal(silhouettes.size, 9)
})
