import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { test } from 'node:test'
import { ShaderLib, Texture } from 'three'
import { feet } from '../classic-feet/index.mjs'
import { styles as wings } from '../classic-wing-finish/index.mjs'
import { updateWing } from '../classic-wing-finish/material.mjs'
import { paintFoot, styles } from './index.mjs'
import { footSkin, footTexture, loadCoats, pigments, updateFoot } from './material.mjs'
import { size } from './paint.mjs'

const stride = 4 * size * size
const layer = (data, k) => data.subarray(k * stride, (k + 1) * stride)
const hash = (a) => createHash('sha256').update(a).digest('hex')
const maps = () => ({ agile: new Texture(), balanced: new Texture(), heavy: new Texture() })
function shader(m) {
  const s = {
    vertexShader: ShaderLib.standard.vertexShader,
    fragmentShader: ShaderLib.standard.fragmentShader,
    uniforms: {},
  }
  m.onBeforeCompile(s)
  return s
}

test('keep all foot shapes and wing finishes, distinguish even uncoloured foot layers', () => {
  assert.equal(styles.length, 12)
  for (const key of ['id', 'key', 'material', 'skinName', 'clawName'])
    assert.equal(new Set(styles.map((s) => s[key])).size, 12)
  assert.deepEqual(
    styles.map((s) => [s.id, s.name]),
    feet.map((f) => [f.id, f.name]),
  )
  assert.deepEqual(new Set(styles.map((s) => s.wing)), new Set(wings.map((s) => s.key)))
  const seen = Array.from({ length: 4 }, () => new Set())
  for (const s of styles) {
    const pair = wings.find((w) => w.key === s.wing)
    for (const k of ['body', 'horn', 'mane', 'ridge', 'tip']) assert.equal(s[k], pair[k])
    const grey = paintFoot(s.key, ['#282828', '#dddddd', '#282828', '#dddddd'])
    const color = paintFoot(s.key)
    assert.equal(grey.length, 4 * stride)
    for (let i = 0; i < 4; i++) {
      const part = layer(grey, i)
      seen[i].add(hash(part))
      if (i % 2) assert.deepEqual(part, layer(color, i))
      else
        for (let j = 0; j < stride; j += 4) {
          assert.equal(part[j], part[j + 1])
          assert.equal(part[j], part[j + 2])
          assert.equal(part[j + 3], color[i * stride + j + 3])
        }
    }
  }
  for (const prints of seen) assert.equal(prints.size, 12)
})

test('freely mix skin and claws and keep four independent colour channels', () => {
  const a = paintFoot('lunar'),
    b = paintFoot('storm')
  const mix = paintFoot('lunar', undefined, 'storm')
  for (let i = 0; i < 4; i++) assert.deepEqual(layer(mix, i), layer(i < 2 ? a : b, i))
  for (let k = 0; k < 4; k++) {
    const cols = Array(4).fill('#000000')
    cols[k] = '#ffffff'
    const alt = paintFoot('ivory', cols)
    for (const j of [0, 2]) {
      const c = layer(alt, j)
      assert.equal(
        c.some((v, i) => i % 4 === 0 && v > 0),
        j === (k < 2 ? 0 : 2),
      )
    }
  }
  assert.throws(() => paintFoot('none'), RangeError)
  assert.throws(() => paintFoot('ivory', undefined, 'none'), RangeError)
  for (const bad of [[], Array(4), Array(4).fill('#12345')])
    assert.throws(() => paintFoot('shell', bad), RangeError)
  assert.throws(() => footTexture(new Uint8Array(3 * stride)), RangeError)
})

test('foot-only edits leave wing finish in place and reject invalid controls before changing state', () => {
  const a = loadCoats(pigments('shell')),
    b = footTexture(paintFoot('plume'))
  const layers = maps()
  layers.agile = layers.heavy = layers.balanced
  const m = footSkin(7, maps(), layers, 'scales', a)
  try {
    const s = shader(m),
      key = m.customProgramCacheKey()
    assert.equal(s.uniforms.footAtlas.value, a.foot)
    assert.ok(!s.fragmentShader.includes('texture2D(uThin'))
    updateWing(m, { wing: a.wing }, -0.25, 1.3, 1.2)
    updateFoot(m, { foot: b }, -0.22, 0.5, 0.25, 1.2)
    assert.equal(s.uniforms.footAtlas.value, b)
    assert.deepEqual(s.uniforms.footFinish.value.toArray(), [-0.22, 0.5, 0.25, 1.2])
    assert.deepEqual(s.uniforms.wingFinish.value.toArray(), [-0.25, 1.3, 1.2])
    assert.equal(s.uniforms.wingAtlas.value, a.wing)
    assert.equal(m.customProgramCacheKey(), key)
    for (const args of [[NaN], [0, 2], [0, 0, -0.51], [0.1, 1, 0, -1]])
      assert.throws(() => updateFoot(m, a, ...args), RangeError)
    assert.throws(() => updateFoot(m, { foot: a.wing }), TypeError)
    assert.equal(s.uniforms.footAtlas.value, b)
  } finally {
    m.dispose()
    a.dispose()
    b.dispose()
  }
})

test('separate body maps share only matching detail layers and release their texture', () => {
  const a = loadCoats(pigments('magma')),
    b = loadCoats(pigments('rime'))
  const m = footSkin(0, maps(), maps(), 'scales', a)
  let released = 0
  try {
    const s = shader(m),
      atlas = s.uniforms.sharedDetails.value
    atlas.addEventListener('dispose', () => released++)
    assert.equal(atlas.image.depth, 3)
    const chunk = atlas.image.data.length / 3
    const rows = ['horn', 'mane', 'ridge']
    const check = (c) =>
      rows.forEach((key, i) => {
        assert.ok(s.fragmentShader.includes(`textureGrad(sharedDetails,vec3(coords,${i}.)`))
        assert.deepEqual(atlas.image.data.subarray(chunk * i, chunk * (i + 1)), c[key].relief.image.data)
      })
    check(a)
    const v = atlas.version
    m.onBeforeRender()
    assert.equal(atlas.version, v)
    updateFoot(m, b)
    m.onBeforeRender()
    check(b)
    assert.equal(s.uniforms.tipDetail.value, b.tip.relief)
    assert.equal(atlas.version, v + 1)
  } finally {
    m.dispose()
    a.dispose()
    b.dispose()
  }
  assert.equal(released, 1)
})
