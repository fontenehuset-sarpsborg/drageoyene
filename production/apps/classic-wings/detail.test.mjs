import assert from 'node:assert/strict'
import { test } from 'node:test'
import { BufferGeometry, Mesh } from 'three'
import { fitPanel, fullCount, setPanel } from './detail.mjs'

function example() {
  const mesh = new Mesh(new BufferGeometry())
  const faces = [1, 5, 3, 5, 2, 3, 2, 5, 4, 5, 1, 4]
  mesh.geometry.setIndex([0, 7, 8, ...faces])
  let calls = 0
  setPanel(mesh, {
    faces,
    base: 6,
    reduce(capacity) {
      calls++
      assert.equal(capacity, 0)
      return [1, 2, 3, 2, 1, 4]
    },
  })
  return { mesh, calls: () => calls, faces }
}

test('the equipped panel stays stable across frames and restores the exact full index', () => {
  const { mesh, calls } = example()
  const original = mesh.geometry.index
  fitPanel(mesh, 15)
  assert.equal(mesh.geometry.index, original)
  fitPanel(mesh, 9)
  const fitted = mesh.geometry.index
  assert.deepEqual([...fitted.array], [0, 7, 8, 1, 2, 3, 2, 1, 4])
  assert.equal(fullCount(mesh), 15)
  fitPanel(mesh, 9)
  assert.equal(mesh.geometry.index, fitted)
  assert.equal(calls(), 1)
  fitPanel(mesh, 15)
  assert.equal(mesh.geometry.index, original)
})

test('a new horn index replaces the previous body and unfamiliar topology stays untouched', () => {
  const { mesh, faces } = example()
  fitPanel(mesh, 9)
  mesh.geometry.setIndex([9, 10, 11, ...faces])
  const next = mesh.geometry.index
  fitPanel(mesh, 9)
  assert.deepEqual([...mesh.geometry.index.array].slice(0, 3), [9, 10, 11])
  fitPanel(mesh, 15)
  assert.equal(mesh.geometry.index, next)
  mesh.geometry.setIndex([0, 7, 8, ...faces.slice().reverse()])
  const unknown = mesh.geometry.index
  fitPanel(mesh, 9)
  assert.equal(mesh.geometry.index, unknown)
  setPanel(mesh, null)
  mesh.geometry.setIndex(next)
  fitPanel(mesh, 9)
  assert.equal(mesh.geometry.index, next)
})
