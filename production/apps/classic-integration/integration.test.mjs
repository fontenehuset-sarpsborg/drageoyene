import assert from 'node:assert/strict'
import { test } from 'node:test'
import { BufferAttribute, BufferGeometry, Group, Mesh } from 'three'
import { pieces as armor } from '../classic-armor/index.mjs'
import { alloy } from '../classic-armor/metal.mjs'
import { fabric } from '../classic-clothes/fabric.mjs'
import { pieces as clothes } from '../classic-clothes/index.mjs'
import { styles } from '../classic-foot-finish/index.mjs'
import { pieces as jewelry } from '../classic-jewelry/index.mjs'
import { polished } from '../classic-jewelry/metal.mjs'
import { effectAnchors } from './anchors.mjs'
import { countTriangles, createActor, createGearBatch, roster } from './index.mjs'
import { run } from './meter.mjs'

test('Ten distinct bodies, shapes, parts and signatures. No duplicate outfit slot.', () => {
  assert.equal(roster.length, 10)
  for (const key of ['name', 'body', 'key', 'horn', 'mane', 'ridge', 'tip', 'wing', 'foot', 'shape', 'fx']) {
    assert.equal(new Set(roster.map((r) => r[key])).size, 10, key)
  }
  for (const r of roster) {
    assert.ok(styles.some((s) => s.body === r.body && s.key === r.key && s.id === r.foot))
    const slots = new Set()
    for (const [key, items] of Object.entries({ armor, clothes, jewelry })) {
      const choice = r[key]
      assert.ok(Object.keys(choice).length > 0)
      for (const [slot, id] of Object.entries(choice)) {
        assert.ok(items.some((p) => p.slot === slot && p.id === id))
        assert.equal(slots.has(slot), false, slot)
        slots.add(slot)
      }
    }
    assert.ok(r.shape >= -1 && r.shape <= 1)
    assert.equal(r.colors.length, 3)
    assert.ok(r.colors.every((c) => /^#[a-f0-9]{6}$/.test(c)))
    assert.ok(Object.isFrozen(r) && Object.isFrozen(r.colors))
  }
  assert.throws(() => createActor(null, null, 10), RangeError)
})

test('Effects follow the active triangles, even if an old vertex is higher', () => {
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(new Float32Array(14007 * 3), 3))
  g.attributes.position.setY(8794, 99)
  g.setIndex([8100, 8200, 8210, 8795, 9671, 12331, 12459, 12460, 12461])
  const result = effectAnchors(g, roster[1])
  assert.ok(Object.values(result).every((i) => g.index.array.includes(i)))
  assert.throws(() => effectAnchors(g, roster[0]))
  g.dispose()
})

function dummy(x) {
  const group = new Group()
  group.position.x = x
  const actor = { group }
  for (const [key, material] of [
    ['clothes', fabric()],
    ['armor', alloy()],
    ['jewelry', polished()],
  ]) {
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(new Float32Array([0, 0, 0, 1, 0, 0, 0, 1, 0]), 3))
    g.setIndex([0, 1, 2])
    g.computeVertexNormals()
    const object = new Mesh(g, material)
    group.add(object)
    actor[key] = { object }
  }
  group.updateMatrixWorld(true)
  return actor
}

test('The flock draws each visible item once and restores individual layers', () => {
  const a = dummy(-3),
    b = dummy(3)
  a.clothes.object.layers.set(2)
  const batch = createGearBatch([a, b])
  assert.throws(() => createGearBatch([b]))
  try {
    assert.equal(batch.object.children.length, 3)
    assert.equal(a.clothes.object.layers.mask, 0)
    for (const m of batch.object.children) {
      assert.equal(countTriangles(m), 2)
      assert.equal(m.geometry.attributes.position.getX(3), 3)
    }
    a.group.visible = false
    batch.update()
    for (const m of batch.object.children) {
      assert.equal(countTriangles(m), 1)
      assert.deepEqual(Array.from(m.geometry.index.array.slice(0, 3)), [3, 4, 5])
    }
    b.group.visible = false
    batch.update()
    for (const m of batch.object.children) assert.equal(m.visible, false)
  } finally {
    batch.dispose()
  }
  assert.equal(a.clothes.object.layers.mask, 4)
  assert.throws(batch.update)
  assert.throws(() => createGearBatch([b, b]))
  createGearBatch([b]).dispose()
})

function fakeStage() {
  const actors = roster.map(() => ({ mesh: { geometry: { index: { count: 30 } } }, triangles: 14 }))
  return {
    actors,
    profile: { sha256: 'test0000' },
    resize() {},
    grid() {},
    verify() {},
    check() {},
    draw(_t, equipment, fx) {
      return { calls: fx ? 14 : equipment ? 13 : 10, triangles: fx ? 150 : equipment ? 140 : 100 }
    },
  }
}

test('Comparison uses six balanced rounds and excludes all six warm-ups', () => {
  const tick = run(fakeStage(), 'compare', () => {})
  let out
  for (let i = 0; i < 9000 && !out; i++) out = tick(i * 10)
  assert.ok(out.report.includes('A → B → C → C → B → A'))
  assert.equal((out.report.match(/Runde \d/g) ?? []).length, 6)
  assert.equal((out.report.match(/20,0 s · 100,0 bilder/g) ?? []).length, 3)
  assert.deepEqual(
    out.cards.map((x) => x[1]),
    ['100,0', '100,0', '100,0'],
  )
})

test('Five complete minutes and early failure on missing actors, stalls or wrong draws', () => {
  const tick = run(fakeStage(), 'long', () => {})
  let out
  for (let i = 0; i < 20000 && !out; i++) out = tick(20 * i)
  assert.match(out.report, /300,0 s · 50,0 bilder/)
  assert.equal((out.report.match(/Minutt \d/g) ?? []).length, 5)
  const incomplete = fakeStage()
  incomplete.actors.pop()
  assert.throws(() => run(incomplete, 'fast', () => {}))
  const gap = run(fakeStage(), 'fast', () => {})
  gap(2)
  assert.throws(() => gap(12000))
  const broken = fakeStage()
  broken.draw = () => ({ calls: 10, triangles: 100 })
  assert.throws(() => run(broken, 'compare', () => {}))
})
