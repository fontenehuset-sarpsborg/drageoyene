import assert from 'node:assert/strict'
import test from 'node:test'
import { Vector3 } from 'three'
import { design } from './designs.mjs'
import { bindHorns, horns } from './index.mjs'
import { sculpt } from './sculpt.mjs'

test('Twelve stable IDs, including the authored pair, without duplicate designs', () => {
  assert.deepEqual(
    horns.map((h) => h.id),
    ['sweep', 'bull', 'moon', 'ram', 'fork', 'leaf', 'bolt', 'helix', 'hook', 'quartz', 'lyre', 'antler'],
  )
  assert.equal(new Set(horns.map((h) => h.name)).size, 12)
  assert.equal(new Set(horns.map((h) => JSON.stringify(design(h.id).path))).size, 12)
  assert.throws(() => bindHorns(null, null), RangeError)
  assert.throws(() => bindHorns({ isSkinnedMesh: true }, {}), RangeError)
})

for (const { id } of horns) {
  if (id === 'antler') continue
  test(`${id} has one closed, oriented surface within the vertex budget`, () => {
    const { vertices, triangles, tips } = sculpt(design(id))
    assert.equal(tips.length, id === 'fork' ? 2 : 1)
    assert(vertices.length <= 876)
    assert.equal(new Set(triangles).size, vertices.length)
    assert(vertices.every((v) => v.z > 0 && Number.isFinite(v.lengthSq())))
    const edges = new Map()
    let volume = 0
    for (let i = 0; i < triangles.length; i += 3) {
      const [a, b, c] = triangles.slice(i, i + 3).map((j) => vertices[j])
      const n = new Vector3().crossVectors(b.clone().sub(a), c.clone().sub(a))
      assert(n.lengthSq() > 1e-16)
      volume += a.dot(n)
      for (let j = 0; j < 3; j++) {
        const start = triangles[i + j],
          end = triangles[i + ((j + 1) % 3)]
        const key = [Math.min(start, end), Math.max(start, end)].join('/')
        if (!edges.has(key)) edges.set(key, [])
        edges.get(key).push(Math.sign(end - start))
      }
    }
    assert(volume > 0)
    for (const sides of edges.values()) assert.deepEqual(sides.sort(), [-1, 1])
    assert.equal(vertices.length - edges.size + triangles.length / 3, 2)
  })
}
