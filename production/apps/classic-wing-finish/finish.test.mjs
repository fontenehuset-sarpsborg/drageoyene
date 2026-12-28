import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { test } from 'node:test'
import { ShaderLib, Texture } from 'three'
import { styles as tails } from '../classic-tailtip-finish/index.mjs'
import { wings } from '../classic-wings-v2/index.mjs'
import { paintWing, styles } from './index.mjs'
import { loadCoats, pigments, updateWing, wingSkin, wingTexture } from './material.mjs'

test('keep the twelve wing identities, with twelve distinct designs even in one palette', () => {
  assert.equal(styles.length, 12)
  assert.deepEqual(
    styles.map((s) => [s.id, s.name]),
    wings.map((s) => [s.id, s.name]),
  )
  for (const prop of ['id', 'key', 'material']) assert.equal(new Set(styles.map((s) => s[prop])).size, 12)
  const shared = ['#000000', '#555555', '#aaaaaa', '#ffffff']
  const prints = new Set(),
    surfaces = new Set()
  const hash = (data) => createHash('sha256').update(data).digest('hex')
  for (const s of styles) {
    const tail = tails.find((t) => t.key === s.tip)
    for (const field of ['body', 'horn', 'mane', 'ridge']) assert.equal(tail[field], s[field])
    const coat = paintWing(s.key, shared)
    const original = paintWing(s.key)
    for (const a of Object.values(coat)) {
      assert.ok(a instanceof Uint8Array)
      assert.equal(a.length, 4 * 256 * 256)
    }
    prints.add(hash(coat.color))
    surfaces.add(hash(coat.extra))
    assert.deepEqual(original.extra, coat.extra)
    for (const k of ['color', 'veins']) {
      for (let j = 0; j < coat[k].length; j += 4) {
        assert.equal(coat[k][j], coat[k][j + 2])
        assert.equal(coat[k][j + 3], original[k][j + 3])
      }
    }
  }
  assert.equal(prints.size, 12)
  assert.equal(surfaces.size, 12)
})
test('wing layers, swatches and keys reject incomplete input', () => {
  assert.throws(() => paintWing('mist'), RangeError)
  for (const bad of [[], Array(4), ['#acdeff'], Array(4).fill('#ff171')])
    assert.throws(() => paintWing('koi', bad), RangeError)
  const a = paintWing('dawn')
  for (const key of ['color', 'veins', 'extra'])
    assert.throws(() => wingTexture({ ...a, [key]: new Uint8Array(8) }), RangeError)
  assert.throws(() => pigments('dawn', undefined, undefined, undefined, undefined, 'missing'), RangeError)
})
test('wing-only changes reuse the program and leave all four other finishes untouched', () => {
  const map = new Texture()
  const maps = { agile: map, balanced: map, heavy: map }
  const a = loadCoats(pigments('viper')),
    b = loadCoats(pigments('surf'))
  const mat = wingSkin(0, maps, maps, 'scales', a)
  let released = 0
  for (const c of [a, b]) c.wing.addEventListener('dispose', () => released++)
  try {
    const shader = {
      uniforms: {},
      vertexShader: ShaderLib.standard.vertexShader,
      fragmentShader: ShaderLib.standard.fragmentShader,
    }
    mat.onBeforeCompile(shader)
    const u = shader.uniforms
    assert.equal(u.wingAtlas.value, a.wing)
    assert.equal(a.wing.image.depth, 3)
    assert.equal(shader.fragmentShader.match(/sampler2DArray wingAtlas/g)?.length, 1)
    assert.match(shader.vertexShader, /vWingPath=wingPath/)
    const key = mat.customProgramCacheKey()
    const fields = ['horn', 'mane', 'ridge', 'tip']
    for (const k of fields) u[`${k}Finish`].value.set(-0.1, 0.48)
    for (const args of [[0.51], [0, -0.1], [0, 1, 1.61], [0, 1, NaN]]) {
      assert.throws(() => updateWing(mat, b, ...args), RangeError)
    }
    assert.throws(() => updateWing(mat, { ...b, mane: null }), RangeError)
    assert.throws(() => updateWing(mat, { ...b, wing: map }), TypeError)
    assert.equal(u.wingAtlas.value, a.wing)
    updateWing(mat, { wing: b.wing }, -0.32, 1.5, 0)
    assert.equal(u.wingAtlas.value, b.wing)
    assert.deepEqual(u.wingFinish.value.toArray(), [-0.32, 1.5, 0])
    for (const k of fields) assert.equal(u[`${k}Pigment`].value, a[k].pigment)
    updateWing(mat, b)
    for (const k of fields) {
      assert.equal(u[`${k}Pigment`].value, b[k].pigment)
      assert.deepEqual(u[`${k}Finish`].value.toArray(), [-0.1, 0.48])
    }
    assert.equal(mat.customProgramCacheKey(), key)
  } finally {
    mat.dispose()
    a.dispose()
    b.dispose()
    map.dispose()
  }
  assert.equal(released, 2)
})
