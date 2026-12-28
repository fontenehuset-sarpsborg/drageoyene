import assert from 'node:assert/strict'
import test from 'node:test'
import { NoColorSpace, RepeatWrapping, ShaderLib, SRGBColorSpace, Texture } from 'three'
import { horns } from '../classic-horns/index.mjs'
import { finishes, hornSkin, paint, size, textures, updateFinish } from './index.mjs'

test('All retained shapes have a named material and four independent colours', () => {
  assert.deepEqual(
    finishes.map((item) => item.id),
    horns.map((item) => item.id),
  )
  assert.equal(new Set(finishes.map((h) => h.key)).size, 12)
  assert.equal(new Set(finishes.map((h) => h.body)).size, 10)
  assert.equal(new Set(finishes.map((h) => h.colors.join())).size, 12)
  assert.throws(() => paint('none'), RangeError)
  assert.throws(() => paint('amber', ['#001122']), RangeError)
  assert.throws(() => paint('amber', [1, 2, 3, 4]), RangeError)
})
for (const style of finishes) {
  test(`${style.key} has stable colour and relief at both tips and across the fork`, () => {
    for (const fork of [true, false]) {
      const { color, extra } = paint(style.key, style.colors, fork)
      for (const map of [color, extra]) {
        assert.equal(map.length, 4 * size * size)
        for (const row of fork ? [0, 125, 126, size - 1] : [0, size - 1]) {
          const start = row * 4 * size
          for (let i = 0; i < 4 * size; i++) assert.equal(map[start + i], map[start + (i % 4)])
        }
      }
      assert(color.some((value, j) => j % 4 === 3 && value !== color[3]))
      assert(extra.some((value, j) => j % 4 === 0 && value !== 128))
    }
  })
}
test('Palette swaps preserve roughness, metal, emission and relief', () => {
  const a = paint('jade'),
    b = paint('jade', finishes[2].colors)
  assert.notDeepEqual(a.color, b.color)
  assert.deepEqual(a.extra, b.extra)
  for (let i = 3; i < a.color.length; i += 4) assert.equal(a.color[i], b.color[i])
})
test('All four supported Classic programs and their uniforms remain composable', () => {
  const pair = textures(paint('lava')),
    other = textures(paint('amber'))
  assert.equal(pair.pigment.colorSpace, SRGBColorSpace)
  assert.equal(pair.relief.colorSpace, NoColorSpace)
  assert.equal(pair.pigment.wrapS, RepeatWrapping)
  const shaderKeys = new Set()
  for (const mode of ['paint', 'scales'])
    for (const fitted of [false, true]) {
      const map = new Texture()
      const maps = { agile: fitted ? new Texture() : map, balanced: map, heavy: map }
      const m = hornSkin(0, maps, maps, mode, pair)
      const src = {
        uniforms: {},
        vertexShader: ShaderLib.standard.vertexShader,
        fragmentShader: ShaderLib.standard.fragmentShader,
      }
      m.onBeforeCompile(src)
      shaderKeys.add(m.customProgramCacheKey())
      assert.match(src.vertexShader, /vHornPath=hornPath/)
      assert.match(src.fragmentShader, /textureGrad\(hornDetail/)
      assert.equal(src.uniforms.hornPigment.value, pair.pigment)
      assert.equal(m.transparent, false)
      updateFinish(m, other, 0.27, 1.5)
      assert.equal(src.uniforms.hornPigment.value, other.pigment)
      assert.deepEqual(src.uniforms.hornFinish.value.toArray(), [0.27, 1.5])
      assert.throws(() => updateFinish(m, pair, 0, Infinity), RangeError)
      assert.equal(src.uniforms.hornDetail.value, other.relief)
      m.dispose()
    }
  assert.equal(shaderKeys.size, 4)
  pair.dispose()
  other.dispose()
})
