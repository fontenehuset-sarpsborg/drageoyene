import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { test } from 'node:test'
import { ShaderLib, Texture } from 'three'
import { finishes, size } from '../classic-horn-finish/index.mjs'
import { styles as manes } from '../classic-mane-finish/index.mjs'
import { styles as backs } from '../classic-ridge-finish/index.mjs'
import { tips } from '../classic-tailtips/index.mjs'
import { paintTip, styles } from './index.mjs'
import { loadCoats, pigments, tipSkin, updateTip } from './material.mjs'

test('every Classic tip has a complete, distinct surface, even with one shared palette', () => {
  assert.equal(styles.length, 12)
  assert.deepEqual(
    styles.map((s) => s.id),
    tips.map((s) => s.id),
  )
  assert.equal(new Set(styles.map((s) => s.key)).size, 12)
  const surfaces = new Set()
  for (const s of styles) {
    assert.ok(finishes.some((f) => f.key === s.horn))
    assert.ok(manes.some((f) => f.key === s.mane))
    assert.ok(backs.some((f) => f.key === s.ridge))
    const { color, extra } = paintTip(s.key, styles[0].colors)
    surfaces.add(createHash('sha256').update(extra).digest('hex'))
    for (const plane of [color, extra]) {
      assert.equal(plane.length, 4 * size * size)
      assert.ok(plane.some((v) => v !== 0))
    }
  }
  assert.equal(surfaces.size, 12)
})

test('four custom colours affect pigment only', () => {
  const p = pigments('bronze')
  const custom = pigments('bronze', Array(4).fill('#ae3179'))
  assert.deepEqual(p.ridge, custom.ridge)
  assert.deepEqual(p.mane, custom.mane)
  assert.deepEqual(p.horn, custom.horn)
  assert.deepEqual(p.tip.extra, custom.tip.extra)
  const a = custom.tip.color
  for (let j = 0; j < a.length; j += 4) {
    assert.equal(a[j], 174)
    assert.equal(a[j + 1], 49)
    assert.equal(a[j + 2], 121)
    assert.equal(a[j + 3], p.tip.color[j + 3])
  }
  assert.throws(() => paintTip('sunfire', ['#ffffff']), RangeError)
  assert.throws(() => paintTip('sunfire', Array(4).fill('#00000x')), RangeError)
  assert.throws(() => pigments('sunfire', undefined, '?'), RangeError)
  assert.throws(() => pigments('sunfire', undefined, undefined, '?'), RangeError)
  assert.throws(() => pigments('sunfire', undefined, undefined, undefined, '?'), RangeError)
  assert.throws(() => paintTip('?'), RangeError)
})

test('switching a single finish preserves other surfaces and their controls', () => {
  const map = new Texture()
  const maps = { agile: map, balanced: map, heavy: map }
  const a = loadCoats(pigments('blued')),
    b = loadCoats(pigments('sprout'))
  const m = tipSkin(0, maps, maps, 'scales', a)
  try {
    const shader = {
      uniforms: {},
      vertexShader: ShaderLib.standard.vertexShader,
      fragmentShader: ShaderLib.standard.fragmentShader,
    }
    m.onBeforeCompile(shader)
    const u = shader.uniforms
    for (const k of ['tipPigment', 'tipDetail'])
      assert.ok(shader.fragmentShader.includes(`tipFace?textureGrad(${k},`))
    u.ridgeFinish.value.set(-0.2, 0.43)
    u.hornFinish.value.set(0.12, 0.41)
    u.maneFinish.value.set(-0.21, 0.75)
    assert.throws(() => updateTip(m, { tip: b.tip, mane: null }), RangeError)
    assert.throws(() => updateTip(m, b, NaN), RangeError)
    assert.throws(() => updateTip(m, b, 0, 2), RangeError)
    assert.equal(u.tipPigment.value, a.tip.pigment)
    updateTip(m, { tip: b.tip }, -0.15, 1.23)
    assert.equal(u.tipPigment.value, b.tip.pigment)
    assert.equal(u.tipDetail.value, b.tip.relief)
    assert.deepEqual(u.tipFinish.value.toArray(), [-0.15, 1.23])
    assert.equal(u.manePigment.value, a.mane.pigment)
    assert.equal(u.hornPigment.value, a.horn.pigment)
    assert.equal(u.ridgePigment.value, a.ridge.pigment)
    updateTip(m, b)
    assert.equal(u.ridgePigment.value, b.ridge.pigment)
    assert.deepEqual(u.ridgeFinish.value.toArray(), [-0.2, 0.43])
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

test('a four-colour change never alters the relief or shape-specific properties', () => {
  const stops = ['#000000', '#515151', '#aaaaaa', '#ffffff']
  for (const s of styles) {
    const { color, extra } = paintTip(s.key, stops)
    const control = paintTip(s.key)
    assert.deepEqual(extra, control.extra)
    const used = new Set()
    for (let j = 0; j < color.length; j += 4) {
      assert.equal(color[j + 3], control.color[j + 3])
      assert.equal(color[j], color[j + 2])
      used.add(Math.min(3, Math.floor(color[j] / 64)))
    }
    assert.equal(used.size, 4, s.key)
  }
})
