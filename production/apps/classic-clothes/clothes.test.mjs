import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Matrix4, Mesh, Vector3 } from 'three'
import { styles } from '../classic-foot-finish/index.mjs'
import { sew } from './drape.mjs'
import { dye, fabric, slots } from './fabric.mjs'
import { bindClothes, pieces } from './index.mjs'

test('Twelve separate garments form three suggested outfits', () => {
  assert.equal(pieces.length, 12)
  for (const key of ['id', 'name']) assert.equal(new Set(pieces.map((p) => p[key])).size, 12)
  for (const slot of slots)
    assert.deepEqual(
      pieces.filter((p) => p.slot === slot).map((p) => p.style),
      [0, 1, 2],
    )
  for (const p of pieces) {
    assert.ok(styles.some((s) => s.wing === p.look))
    assert.ok(Object.isFrozen(p.colors) && Object.isFrozen(p))
    assert.equal(new Set(p.colors).size, 3)
  }
})

test('Fabric uses no image samplers and supports isolated palette changes', () => {
  const material = fabric()
  try {
    assert.equal(material.transparent, false)
    assert.deepEqual(Object.keys(material.uniforms), ['threads'])
    const values = material.uniforms.threads.value
    for (const p of pieces) {
      const prev = values.map((x) => x.clone())
      dye(material, p.slot, p.colors)
      for (const [i, c] of values.entries()) {
        if (slots[Math.floor(i / 3)] === p.slot) assert.equal(`#${c.getHexString()}`, p.colors[i % 3])
        else assert.ok(c.equals(prev[i]))
      }
    }
    const before = values.map((x) => x.clone())
    for (const bad of [null, Array(3), [], ['#ffff00', '#02m023', '#f12']])
      assert.throws(() => dye(material, 'scarf', bad), RangeError)
    assert.deepEqual(before, values)
  } finally {
    material.dispose()
  }
})

test('Reject unsupported detail or body before adding any children', () => {
  const mesh = new Mesh()
  assert.throws(() => bindClothes(mesh, {}, { detail: 'extra' }), RangeError)
  assert.throws(() => bindClothes(mesh, {}), TypeError)
  assert.equal(mesh.children.length, 0)
  mesh.material.dispose()
  mesh.geometry.dispose()
})

// A moving patch in place of the private body. Test placement away from the world origin.
function patch() {
  const root = new Matrix4()
    .makeRotationY(1.2)
    .scale(new Vector3(0.53, 1.2, 0.65))
    .setPosition(2, 4, 6)
  const mesh = {
    skeleton: { bones: [{}], boneMatrices: root.elements },
    bindMatrix: new Matrix4(),
    bindMatrixInverse: root.clone().invert(),
    getVertexPosition(i, v) {
      return v.set(i === 1 ? 1 : 0, i === 2 ? 1 : 0, 0)
    },
  }
  return sew(
    mesh,
    () => ({
      points: [
        [0, 0],
        [1, 0],
        [0, 1],
      ].map(([x, y]) => ({
        x,
        y,
        a: 0,
        b: 1,
        c: 2,
        w: new Vector3(1 - x - y, x, y),
        bone: 0,
        off: new Vector3(0, 0, 0.08),
        phase: 0,
        drift: new Vector3(0.02, 0, 0),
      })),
      seams: [],
      indices: [0, 1, 2],
    }),
    [['cape', pieces[3]]],
    false,
  )
}

test('Parent rotation and scale are applied exactly once to the hem offset', () => {
  const { fit, g } = patch()
  fit(0)
  const p = g.attributes.position
  assert.ok(Math.abs(p.getZ(1) - 0.08) < 1e-6)
  assert.ok(Math.abs(p.getX(1) - 1) < 1e-6)
  assert.ok(Math.abs(p.getY(2) - 1) < 1e-6)
  g.dispose()
})

test('Cloth motion is reversible and reuses one drawing group', () => {
  const { fit, g, ranges } = patch()
  fit(0)
  const p = g.attributes.position,
    initial = p.array.slice()
  fit(0.4)
  assert.notDeepEqual(p.array, initial)
  fit(0)
  assert.deepEqual(p.array, initial)
  assert.equal(p, g.attributes.position)
  assert.deepEqual(g.groups, [])
  assert.deepEqual(ranges, [{ slot: 'cape', owner: 'cape', start: 0, count: 3 }])
  g.dispose()
})
