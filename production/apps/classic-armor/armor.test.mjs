import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Matrix4, Mesh, Vector3 } from 'three'
import { styles } from '../classic-foot-finish/index.mjs'
import { assemble } from './forge.mjs'
import { bindArmor, pieces } from './index.mjs'
import { alloy, dye } from './metal.mjs'
import { slots } from './pieces.mjs'
import { plates } from './plates.mjs'

test('Each of the four slots has a unique part for each style', () => {
  assert.equal(slots.length, 4)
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

test('Twelve independent color channels validate before changing the alloy', () => {
  const material = alloy()
  try {
    const palette = () => material.uniforms.swatches.value.map((c) => `#${c.getHexString()}`)
    const wanted = palette()
    for (const { slot, colors } of pieces) {
      dye(material, slot, colors)
      wanted.splice(slots.indexOf(slot) * 3, 3, ...colors)
      assert.deepEqual(palette(), wanted)
    }
    for (const invalid of [null, [], ['#ababab', '#bacdef', 'bad'], new Array(3)])
      assert.throws(() => dye(material, 'chest', invalid))
    assert.throws(() => dye(material, 'torso', pieces[0].colors))
    assert.deepEqual(palette(), wanted)
    assert.equal(material.transparent, false)
  } finally {
    material.dispose()
  }
})

test('Every cut has outward clearance, both levels keep all stone settings', () => {
  const counts = { helmet: [1, 3], shoulders: [2, 2], chest: [1, 1], legs: [4, 4] }
  for (const p of pieces) {
    const sizes = [false, true].map((low) => {
      let panels = 0,
        gems = 0,
        vertices = 0
      function check({ o, d, bone, lift }) {
        assert.ok(o.toArray().every(Number.isFinite))
        assert.ok(Math.abs(d.length() - 1) < 1e-7)
        assert.ok(Number.isInteger(bone) && bone >= 0)
        assert.ok((typeof lift === 'function' ? lift(0.7) : lift) > 0)
      }
      plates(
        p,
        low,
        (nx, ny, pattern) => {
          panels++
          for (let j = 0; j <= ny; j++)
            for (let i = 0; i <= nx; i++) {
              check(pattern(i / nx, j / ny))
              vertices++
            }
        },
        (mount, x, w, h, cuts, axis) => {
          gems++
          check(mount)
          assert.ok(x.length() > 0 && w > 0 && h > 0 && cuts >= 4)
          if (axis) assert.ok(Math.abs(axis.length() - 1) < 1e-7)
        },
      )
      assert.deepEqual([panels, gems], counts[p.slot])
      return vertices
    })
    assert.ok(sizes[1] < sizes[0])
  }
})

test('Two plates share a draw, follow the joint and cancel parent motion', () => {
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
  const model = () => ({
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
      kind: 0,
    })),
    indices: [0, 1, 2],
  })
  const { fit, g, ranges } = assemble(
    mesh,
    model,
    [
      ['helmet', pieces[0]],
      ['legs', pieces[10]],
    ],
    false,
  )
  try {
    fit()
    assert.equal(g.groups.length, 0)
    assert.deepEqual(Array.from(g.index.array), [0, 1, 2, 3, 4, 5])
    assert.deepEqual(
      ranges.map((r) => r.start),
      [0, 3],
    )
    const pos = g.attributes.position
    for (let i = 0; i < 6; i++) assert.ok(Math.abs(pos.getZ(i) - 0.08) < 1e-6)
    mesh.skeleton.boneMatrices = root.clone().multiply(new Matrix4().makeRotationY(Math.PI / 2)).elements
    fit()
    assert.ok(Math.abs(pos.getX(4) - 1.08) < 1e-6)
    assert.ok(Math.abs(pos.getZ(4)) < 1e-6)
  } finally {
    g.dispose()
  }
})

test('Unsupported detail and unbound bodies fail before attaching armor', () => {
  const mesh = new Mesh()
  assert.throws(() => bindArmor(mesh, null, { detail: 'high' }), RangeError)
  assert.throws(() => bindArmor(mesh, null), TypeError)
  assert.equal(mesh.children.length, 0)
})

test('Extra shaping affects the plate edges only and reverses on a neutral build', () => {
  const mesh = {
    skeleton: { bones: [{}], boneMatrices: new Matrix4().elements },
    bindMatrix: new Matrix4(),
    bindMatrixInverse: new Matrix4(),
    getVertexPosition(i, v) {
      return v.set(i === 1 ? 1 : 0, i === 2 ? 1 : 0, 0)
    },
  }
  const model = ({ slot }) => ({
    points: [0, 1, 4].map((kind) => ({
      x: 0,
      y: slot === 'chest' ? 0 : 1,
      a: 0,
      b: 1,
      c: 2,
      w: new Vector3(kind === 0 ? 1 : 0, kind === 1 ? 1 : 0, kind === 4 ? 1 : 0),
      bone: 0,
      off: new Vector3(0, 0, 0.12),
      kind,
    })),
    indices: [0, 1, 2],
  })
  const { fit, g } = assemble(
    mesh,
    model,
    [
      ['shoulders', pieces[3]],
      ['chest', pieces[6]],
    ],
    false,
  )
  try {
    const xyz = g.attributes.position.array
    fit()
    const neutral = xyz.slice()
    fit(0.88)
    assert.ok(xyz[2] < neutral[2])
    assert.deepEqual(xyz.slice(6), neutral.slice(6))
    fit(-0.9, 'classic')
    assert.deepEqual(xyz, neutral)
    fit(-0.9, 'cascade')
    assert.ok(xyz[9] > neutral[9] && xyz[10] < neutral[10])
    assert.deepEqual(xyz.slice(0, 9), neutral.slice(0, 9))
    assert.deepEqual(xyz.slice(15), neutral.slice(15))
    fit(0, 'cascade')
    assert.deepEqual(xyz, neutral)
  } finally {
    g.dispose()
  }
})
