import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { test } from 'node:test'
import { ShaderLib, Texture } from 'three'
import { finishes } from '../classic-horn-finish/index.mjs'
import { paintMane, styles } from './index.mjs'
import { loadCoats, maneSkin, pigments, updateMane } from './material.mjs'

test('12 distinct finishes, each with continuous roots and tips', () => {
  const hashes = new Set()
  assert.equal(styles.length, 12)
  assert.equal(new Set(styles.map((s) => s.id)).size, 12)
  for (const s of styles) {
    assert.ok(finishes.some((f) => f.key === s.horn))
    const { color, extra } = paintMane(s.key)
    hashes.add(createHash('sha256').update(color).digest('hex'))
    for (const map of [color, extra]) {
      assert.equal(map.length, 256 * 256 * 4)
      for (const start of [0, 255 * 256 * 4])
        for (let j = 4; j < 256 * 4; j++) assert.equal(map[start + j], map[start + (j % 4)])
    }
  }
  assert.equal(hashes.size, 12)
})
test('independent palette leaves surface and horn finish unchanged', () => {
  const a = pigments('coal', undefined, 'ivory')
  const b = pigments('coal', styles[7].colors, 'ivory')
  assert.deepEqual(a.horn, b.horn)
  assert.deepEqual(a.mane.extra, b.mane.extra)
  assert.notDeepEqual(a.mane.color, b.mane.color)
  for (let i = 3; i < a.mane.color.length; i += 4) assert.equal(a.mane.color[i], b.mane.color[i])
  assert.throws(() => paintMane('silk', ['#00']), RangeError)
  assert.throws(() => pigments('silk', undefined, '?'), RangeError)
})
test('appearance updates change uniforms on the same material', () => {
  const map = new Texture()
  const maps = { agile: map, balanced: map, heavy: map }
  const a = loadCoats(pigments('silk', styles[0].colors, 'ivory'))
  const b = loadCoats(pigments('ice', styles[7].colors, 'frost'))
  const m = maneSkin(0, maps, maps, 'scales', a)
  const s = {
    uniforms: {},
    vertexShader: ShaderLib.standard.vertexShader,
    fragmentShader: ShaderLib.standard.fragmentShader,
  }
  m.onBeforeCompile(s)
  assert.match(s.fragmentShader, /maneFace\?textureGrad\(maneDetail/)
  assert.equal(s.uniforms.manePigment.value, a.mane.pigment)
  assert.equal(s.uniforms.hornPigment.value, a.horn.pigment)
  assert.throws(() => updateMane(m, b, 0, -1), RangeError)
  updateMane(m, b, 0.1, 1.2)
  assert.deepEqual(s.uniforms.maneFinish.value.toArray(), [0.1, 1.2])
  assert.equal(s.uniforms.manePigment.value, b.mane.pigment)
  assert.equal(s.uniforms.hornPigment.value, b.horn.pigment)
  m.dispose()
  a.dispose()
  b.dispose()
  map.dispose()
})
