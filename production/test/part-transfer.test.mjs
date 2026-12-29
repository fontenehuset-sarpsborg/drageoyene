import assert from 'node:assert/strict'
import test from 'node:test'
import { design } from '../apps/classic-horns/designs.mjs'
import { sculpt } from '../apps/classic-horns/sculpt.mjs'
import { transferHorn } from '../apps/part-transfer/index.mjs'

const example = { origin: [0.3, 0.8], angle: 0.1, depth: 0.2, height: 0.25, width: 0.12 }
test('the moon shape retains its identity, original faces and cap order for painting', () => {
  const spec = design('moon')
  const { vertices, triangles } = sculpt(spec)
  const [x, y] = spec.path[0]
  const shape = transferHorn('moon', { origin: [0, 0], angle: 0, depth: 1, height: 1, width: 1 })
  assert.equal(shape.id, spec.id)
  assert.equal(shape.span, 16)
  const [left, right] = shape.halves
  assert.equal(left.vertices.length, vertices.length)
  for (let i = 0; i < vertices.length; ++i) {
    const v = vertices[i === 0 ? 16 : i <= 16 ? i - 1 : i]
    assert.deepEqual(left.vertices[i], [v.x - x, v.y - y, v.z])
    assert.deepEqual(right.vertices[i], [v.x - x, v.y - y, -v.z])
  }
  assert.equal(left.triangles.length, 960 * 3)
  assert.deepEqual(
    left.triangles.map((i) => (i === 0 ? 16 : i <= 16 ? i - 1 : i)),
    triangles,
  )
  for (let i = 0; i < triangles.length; i += 3) {
    const [a, b, c] = left.triangles.slice(i, i + 3)
    assert.deepEqual(right.triangles.slice(i, i + 3), [a, c, b])
  }
})

test('stages own the fit, height leaves the gap alone and edits cannot leak to another dragon', () => {
  const original = transferHorn('moon', example)
  const next = transferHorn('moon', { ...example, height: 0.3 })
  for (const { vertices, side } of next.halves) {
    const earlier = original.halves.find((h) => h.side === side)
    for (const [i, point] of vertices.entries()) {
      assert.ok(point[2] * side > 0)
      assert.equal(point[2], earlier.vertices[i][2])
    }
    assert.ok(vertices.at(-1)[1] > earlier.vertices.at(-1)[1])
    vertices[0].fill(0)
  }
  next.halves[0].triangles.fill(0)
  assert.deepEqual(transferHorn('moon', example), original)
})

test('no implicit transfer of local forms or guessing missing measurements', () => {
  for (const id of [undefined, 'temple', 'curl', 'sails', 'quills', 'twin', 'shield', 'antler', 'bull'])
    assert.throws(() => transferHorn(id, example), RangeError)
  for (const values of [
    { origin: [0] },
    { origin: [undefined, 1] },
    { depth: 0 },
    { width: -1 },
    { angle: NaN },
    { height: Number.MAX_VALUE },
    { width: Number.MIN_VALUE },
  ])
    assert.throws(() => transferHorn('moon', { ...example, ...values }), RangeError)
})
