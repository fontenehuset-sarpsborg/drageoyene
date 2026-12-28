import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { test } from 'node:test'
import { ShaderLib, Texture } from 'three'
import { finishes, size } from '../classic-horn-finish/index.mjs'
import { styles as manes } from '../classic-mane-finish/index.mjs'
import { ridges } from '../classic-ridges/index.mjs'
import { paintRidge, styles } from './index.mjs'
import { loadCoats, pigments, ridgeSkin, updateRidge } from './material.mjs'

test('every Classic ridge has a complete, distinct surface, even with one shared palette', () => {
  assert.equal(styles.length, 12)
  assert.deepEqual(
    styles.map((s) => s.id),
    ridges.map((s) => s.id),
  )
  assert.equal(new Set(styles.map((s) => s.key)).size, 12)
  const surfaces = new Set()
  for (const s of styles) {
    assert.ok(finishes.some((f) => f.key === s.horn))
    assert.ok(manes.some((f) => f.key === s.mane))
    const { color, extra } = paintRidge(s.key, styles[0].colors)
    surfaces.add(createHash('sha256').update(extra).digest('hex'))
    for (const plane of [color, extra]) {
      assert.equal(plane.length, 4 * size * size)
      for (const row of [0, size - 1]) {
        const offset = 4 * size * row
        for (let j = 4; j < 4 * size; j++) assert.equal(plane[offset + j], plane[offset + (j % 4)])
      }
    }
  }
  assert.equal(surfaces.size, 12)
})

test('four custom colours affect pigment only', () => {
  const p = pigments('tortoise')
  const custom = pigments('tortoise', Array(4).fill('#ae3179'))
  assert.deepEqual(p.mane, custom.mane)
  assert.deepEqual(p.horn, custom.horn)
  assert.deepEqual(p.ridge.extra, custom.ridge.extra)
  const a = custom.ridge.color
  for (let j = 0; j < a.length; j += 4) {
    assert.equal(a[j], 174)
    assert.equal(a[j + 1], 49)
    assert.equal(a[j + 2], 121)
    assert.equal(a[j + 3], p.ridge.color[j + 3])
  }
  assert.throws(() => paintRidge('sun', ['#ffffff']), RangeError)
  assert.throws(() => paintRidge('sun', Array(4).fill('#00000x')), RangeError)
  assert.throws(() => pigments('sun', undefined, '?'), RangeError)
  assert.throws(() => pigments('sun', undefined, undefined, '?'), RangeError)
  assert.throws(() => paintRidge('?'), RangeError)
})

test('switching a single finish preserves other surfaces and their controls', () => {
  const map = new Texture()
  const maps = { agile: map, balanced: map, heavy: map }
  const a = loadCoats(pigments('steel')),
    b = loadCoats(pigments('vine'))
  const m = ridgeSkin(0, maps, maps, 'scales', a)
  try {
    const shader = {
      uniforms: {},
      vertexShader: ShaderLib.standard.vertexShader,
      fragmentShader: ShaderLib.standard.fragmentShader,
    }
    m.onBeforeCompile(shader)
    const u = shader.uniforms
    for (const k of ['ridgePigment', 'ridgeDetail'])
      assert.ok(shader.fragmentShader.includes(`ridgeFace?textureGrad(${k},`))
    u.hornFinish.value.set(0.12, 0.41)
    u.maneFinish.value.set(-0.21, 0.75)
    assert.throws(() => updateRidge(m, { ridge: b.ridge, mane: null }), RangeError)
    assert.throws(() => updateRidge(m, b, NaN), RangeError)
    assert.throws(() => updateRidge(m, b, 0, 2), RangeError)
    assert.equal(u.ridgePigment.value, a.ridge.pigment)
    updateRidge(m, { ridge: b.ridge }, -0.15, 1.23)
    assert.equal(u.ridgePigment.value, b.ridge.pigment)
    assert.equal(u.ridgeDetail.value, b.ridge.relief)
    assert.deepEqual(u.ridgeFinish.value.toArray(), [-0.15, 1.23])
    assert.equal(u.manePigment.value, a.mane.pigment)
    assert.equal(u.hornPigment.value, a.horn.pigment)
    updateRidge(m, b)
    assert.equal(u.manePigment.value, b.mane.pigment)
    assert.equal(u.hornPigment.value, b.horn.pigment)
    assert.deepEqual(u.hornFinish.value.toArray(), [0.12, 0.41])
    assert.deepEqual(u.maneFinish.value.toArray(), [-0.21, 0.75])
  } finally {
    m.dispose()
    a.dispose()
    b.dispose()
    map.dispose()
  }
})
