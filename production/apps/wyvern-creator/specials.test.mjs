import assert from 'node:assert/strict'
import test from 'node:test'
import { Group } from 'three'
import { catalog, order } from './registry.mjs'
import { openSpecials, specials } from './specials.mjs'

test('The six extra Wyvern fittings have independent codes outside all 72 library shapes', () => {
  assert.deepEqual(Object.keys(specials), order)
  assert.ok(order.every((slot) => catalog[slot].length === 13))
  const rows = Object.values(specials)
  assert.equal(new Set(rows.map((x) => x.id)).size, 6)
  assert.equal(new Set(rows.map((x) => x.name)).size, 6)
  const base = Object.values(catalog).flat()
  for (const { name, id } of rows) {
    assert.match(id, /^[a-z]+$/)
    assert.ok(name.length > 0 && !base.includes(name))
  }
})

test('Unknown body or age cannot receive Wyvern fittings', () => {
  const root = new Group()
  for (const age of ['Baby', 'Young', 'Adult', 'Wyvern', 'classic'])
    assert.throws(() => openSpecials(root, age), /profile/)
  assert.equal(root.children.length, 0)
})
