import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Matrix4, Mesh } from 'three'
import { styles } from '../classic-foot-finish/index.mjs'
import { bindJewelry, pieces } from './index.mjs'
import { build, palette, polished, star } from './metal.mjs'

test('Twelve independent pieces, three per slot, each with a valid Classic look', () => {
  assert.equal(pieces.length, 12)
  for (const key of ['id', 'name']) assert.equal(new Set(pieces.map((p) => p[key])).size, 12)
  for (const slot of ['horn', 'ear', 'neck', 'pendant'])
    assert.equal(pieces.filter((p) => p.slot === slot).length, 3)
  for (const p of pieces) {
    assert.ok(styles.some((s) => s.wing === p.look))
    assert.ok(Object.isFrozen(p) && Object.isFrozen(p.colors))
    assert.equal(new Set(p.colors).size, 3)
    palette(p.colors)
  }
})
test('Reject bad colors and incompatible models without side effects', () => {
  for (const bad of [
    null,
    'red',
    [],
    Array(3),
    ['#abc', '#000000', '#000000'],
    ['#aaaaaa', '#00gg00', '#ffffff'],
  ])
    assert.throws(() => palette(bad), RangeError)
  const mesh = new Mesh()
  assert.throws(() => bindJewelry(mesh, {}), TypeError)
  assert.equal(mesh.children.length, 0)
  mesh.geometry.dispose()
  mesh.material.dispose()
})
const swatches = ['#112233', '#446688', '#ff0011']
function pair(...detail) {
  const b = build(...detail),
    hinge = new Matrix4(),
    body = new Matrix4()
  b.part('ear', 'ear', () => {
    b.use(hinge)
    b.cut(0, 0, 0, star(0.3, 5), 0.04, 1)
    b.bead(0, 0.3, 0, 0.05, 2)
  })
  b.part('neck', 'pendant', () => {
    b.use(body)
    b.link(0, 0, 0, 0.16, 0.08, 0.016)
  })
  b.part('pendant', 'pendant', () => {
    b.use(body)
    b.cut(0, -0.15, 0, star(0.2), 0.04, 1)
  })
  const result = b.finish({ ear: swatches, pendant: swatches })
  result.transform()
  return { hinge, ...result }
}
test('Moving a hinge only transforms the earring, with no drift or reallocation', () => {
  const { hinge, g, ranges, transform } = pair()
  const { position, normal, alloy } = g.attributes
  const before = position.array.slice(),
    axes = normal.array.slice(),
    colors = alloy.array.slice()
  assert.ok(g.index.count > 0 && g.index.count % 3 === 0)
  assert.ok(g.index.array.every((i) => i < position.count))
  assert.ok(before.every(Number.isFinite) && axes.every(Number.isFinite))
  assert.equal(g.groups.length, 0)
  hinge.makeTranslation(1, 0, 0)
  transform()
  assert.notDeepEqual(before, position.array)
  const start = ranges[1].start * 3
  assert.deepEqual(position.array.slice(start), before.slice(start))
  assert.deepEqual(normal.array, axes)
  assert.deepEqual(alloy.array, colors)
  hinge.identity()
  transform()
  assert.equal(g.attributes.position, position)
  assert.deepEqual(position.array, before)
  g.dispose()
})
test('A standalone pendant owns its carrier. Recoloring affects both and leaves the ear intact', () => {
  const { g, ranges, paint } = pair()
  const attr = g.attributes.alloy
  const orig = attr.array.slice()
  assert.throws(() => paint('pendant', []), RangeError)
  assert.deepEqual(attr.array, orig)
  paint('pendant', ['#aa1122', '#aa1199', '#ab1357'])
  for (const { start, count, owner } of ranges) {
    const a = start * 4,
      b = a + count * 4
    if (owner === 'ear') assert.deepEqual(attr.array.slice(a, b), orig.slice(a, b))
    else assert.notDeepEqual(attr.array.slice(a, b), orig.slice(a, b))
  }
  const shader = polished()
  assert.equal(shader.transparent, false)
  assert.equal(
    Object.values(shader.uniforms).some((u) => u.value?.isTexture),
    false,
  )
  shader.dispose()
  g.dispose()
})

test('Distance versions preserve each part and reduce triangle count without removing color channels', () => {
  const modes = [pair(), pair(true), pair(true, true)]
  const sizes = modes.map(({ g }) => g.index.count)
  assert.ok(sizes[0] > sizes[1] && sizes[1] > sizes[2])
  for (const { ranges, g } of modes) {
    assert.deepEqual(
      ranges.map((r) => r.slot),
      ['ear', 'neck', 'pendant'],
    )
    const { position, normal, alloy } = g.attributes
    assert.ok(position.array.every(Number.isFinite) && normal.array.every(Number.isFinite))
    assert.deepEqual(
      new Set(Array.from({ length: alloy.count }, (_, i) => alloy.getW(i))),
      new Set([0, 1, 2]),
    )
    assert.ok(g.index.array.every((i) => i < position.count))
    g.dispose()
  }
})
