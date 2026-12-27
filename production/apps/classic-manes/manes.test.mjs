import assert from 'node:assert/strict'
import { test } from 'node:test'
import { design } from './designs.mjs'
import { manes } from './index.mjs'
import { sculpt } from './sculpt.mjs'

// A synthetic collar is enough to test indexing, dimensions and repeatability.
function fixture() {
  const source = new Float32Array(18 * 92 * 3),
    normal = new Float32Array(source.length),
    triangles = []
  for (let lock = 0; lock < 18; lock++) {
    const base = lock * 92
    const side = lock < 4 ? 0 : lock < 11 ? -1 : 1
    const row = lock < 4 ? lock : ((lock - 4) % 7) % 4
    const place = (i, x, y = 0, z = 0) =>
      source.set([1.65 - x, 3.72 - 0.2 * row + y, side * 0.27 - z], (base + i) * 3)
    place(10, 0)
    place(91, 1)
    for (let r = 0; r <= 8; r++)
      for (let k = 0; k < 10; k++) {
        const a = k * Math.PI * 0.2,
          offset = r * 10 + Number(r > 0),
          u = offset + k,
          v = offset + ((k + 1) % 10)
        place(u, r * 0.1, -0.075 * Math.cos(a), 0.075 * Math.sin(a))
        if (!r) triangles.push(base + 10, base + v, base + u)
        const d = r === 0 ? 11 : 10
        if (r < 8) triangles.push(base + u, base + v, base + v + d, base + u, base + v + d, base + u + d)
        else triangles.push(base + u, base + v, base + 91)
      }
  }
  return { source, normal, triangles }
}
test('12 stable names, identifiers and silhouettes', () => {
  const { source, normal, triangles } = fixture()
  const before = source.slice()
  assert.equal(manes.length, 12)
  assert.equal(new Set(manes.map((x) => x.id)).size, 12)
  assert.equal(new Set(manes.map((x) => x.name)).size, 12)
  const shapes = []
  for (const { id } of manes) {
    const a = sculpt(source, normal, triangles, design(id), 0, 0)
    if (id === 'classic') {
      assert.equal(a.position, source)
      assert.equal(a.normal, normal)
    }
    for (const prior of shapes) assert.notDeepEqual(a.position, prior)
    shapes.push(a.position)
  }
  assert.deepEqual(source, before)
})
test('dimensions preserve all 18 roots and produce finite, repeatable values', () => {
  const { source, normal, triangles } = fixture()
  assert.equal(triangles.length, 18 * 180 * 3)
  for (const { id } of manes) {
    const make = (l, v) => sculpt(source, normal, triangles, design(id), l, v)
    const initial = make(0, 0)
    for (const l of [-1, 1])
      for (const v of [-1, 1]) {
        const a = make(l, v)
        assert(a.position.every(Number.isFinite) && a.normal.every(Number.isFinite))
        assert.notDeepEqual(a.position, initial.position)
        for (let j = 0; j < 18 * 92; j += 92)
          assert.deepEqual(a.position.slice(j * 3, (j + 21) * 3), source.slice(j * 3, (j + 21) * 3))
      }
    assert.deepEqual(make(0, 0), initial)
  }
})
