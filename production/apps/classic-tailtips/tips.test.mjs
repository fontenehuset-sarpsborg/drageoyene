import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Vector3 } from 'three'
import { tips } from './index.mjs'
import { count, first, resizeOriginal, sculpt, seam } from './sculpt.mjs'

test('twelve independent Classic tip profiles fit in the original allocation', () => {
  assert.equal(tips.length, 12)
  assert.equal(new Set(tips.map((t) => t.id)).size, 12)
  assert.equal(tips[0].id, 'classic')
  const shapes = new Set()
  for (const { id } of tips.slice(1)) {
    const { vertices, indices } = sculpt(id, 0, 0)
    assert.ok(vertices.length + 12 <= count)
    assert.ok(indices.length <= 1500 * 3)
    shapes.add(JSON.stringify(vertices))
    for (const [l, w] of [
      [1, 1],
      [-1, 1],
      [1, -1],
      [-1, -1],
    ]) {
      const variant = sculpt(id, l, w)
      assert.deepEqual(variant.indices, indices)
      assert.notDeepEqual(variant.vertices, vertices)
      assert.ok(variant.vertices.every((v) => Number.isFinite(v.x + v.y + v.z)))
    }
  }
  assert.equal(shapes.size, 11)
  assert.throws(() => sculpt('?', 0, 0), RangeError)
})

test('each fork is a single disk with only the twelve original boundary edges', () => {
  for (const { id } of tips.slice(1)) {
    const { indices, vertices } = sculpt(id, 0, 0)
    const used = new Set(),
      edges = new Set(),
      neighbours = new Map()
    function edge(a, b) {
      assert.notEqual(a, b)
      assert.ok((a >= first && a < first + 12 + vertices.length) || (a >= seam && a < seam + 12))
      used.add(a)
      const key = a * 65536 + b
      assert.ok(!edges.has(key), id)
      edges.add(key)
      if (!neighbours.has(a)) neighbours.set(a, [])
      neighbours.get(a).push(b)
    }
    for (let j = 0; j < indices.length; j += 3) {
      const a = indices[j],
        b = indices[j + 1],
        c = indices[j + 2]
      edge(a, b)
      edge(b, c)
      edge(c, a)
    }
    const connected = new Set([seam])
    for (const a of connected) for (const b of neighbours.get(a)) connected.add(b)
    assert.deepEqual(connected, used)
    assert.equal(used.size, vertices.length + 24)
    let open = 0
    for (const key of edges) {
      const a = Math.floor(key / 65536),
        b = key % 65536
      if (edges.has(b * 65536 + a)) continue
      assert.ok(a >= seam && a < seam + 12)
      assert.equal(b, seam + ((a - seam + 1) % 12))
      open++
    }
    assert.equal(open, 12)
    assert.equal(used.size - (edges.size + open) / 2 + indices.length / 3, 1)
  }
})
test('width moves the classic hook away from the back and keeps its collar fixed', () => {
  const collar = new Vector3(-2.27, 2.61, 0.12)
  assert.deepEqual(resizeOriginal(collar.clone(), 1, 1), collar)
  const front = new Vector3(-1.61, 3.15, 0.18)
  const wide = resizeOriginal(front.clone(), -1, 1)
  assert.ok(wide.x <= front.x && wide.z > front.z && wide.y < front.y)
})
