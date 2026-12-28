import assert from 'node:assert/strict'
import { test } from 'node:test'
import { DataTexture, MeshStandardMaterial, ShaderLib, Texture } from 'three'
import { styles } from '../classic-foot-finish/index.mjs'
import { fits, register } from '../dragon-creator-ui/features.mjs'
import { attachFinish, finishFeatures, finishFiles, finishPreset } from './finish.mjs'

const get = (id) => finishFeatures.find((f) => f.id === id)
function compile(material) {
  const s = { ...ShaderLib.standard, uniforms: {} }
  material.onBeforeCompile(s)
  assert.match(s.vertexShader, /#include <begin_vertex>/)
  assert.match(s.fragmentShader, /#include <opaque_fragment>/)
  return s.uniforms
}
const blank = () => new DataTexture(new Uint8Array(4), 1, 1)
function create(maps = {}, map = blank()) {
  const material = new MeshStandardMaterial({ map, roughness: 0.78 })
  return attachFinish({
    material,
    files: {
      texture: (name, { color }) => {
        assert.equal(color, name !== 'scales')
        return maps[name] ?? null
      },
    },
  })
}

test('every shape can keep Original or select a finish, foot and claws separately', () => {
  const stop = register({
    id: 'test-finish',
    version: 1,
    features: finishFeatures,
    files: finishFiles,
    supports: () => true,
    attach: attachFinish,
  })
  try {
    assert.equal(finishFiles.length, 11)
    assert.equal(new Set(finishFiles.map((f) => f.sha256)).size, 11)
    for (const k of ['horn', 'mane', 'ridge', 'tip', 'wing', 'foot', 'claw']) {
      const f = get(`${k}Finish`)
      assert.equal(f.neutral, 'plain')
      assert.equal(f.options.length, 13)
      assert.equal(get(`${k}Tint`).when({ [f.id]: 'plain' }), false)
    }
    assert.equal(get('pattern').options.length, 11)
    for (const style of styles) {
      const preset = finishPreset(style.key)
      assert.equal(preset.pattern, style.body)
      for (const [id, value] of Object.entries(preset)) assert.ok(fits(get(id), value), id)
    }
  } finally {
    stop()
  }
})

test('one missing map isolates its own setting, even on a clay model', () => {
  const scales = blank()
  const finish = create({ scales }, null)
  finish.apply({ pattern: '02', scales: true })
  assert.deepEqual(finish.limited(), ['pattern'])
  const colors = compile(finish.material)
  assert.equal(colors.creatorPattern.value, false)
  assert.equal(colors.creatorScale.value, true)
  finish.apply({ pattern: '02' })
  assert.equal(finish.material, null)
  finish.apply({ pattern: '02', hornFinish: 'ivory' })
  assert.deepEqual(compile(finish.material).creatorPath.value.toArray(), [1, 0, 0, 0])
  finish.dispose()
})

test('use the original while decoding and never dispose the page’s maps', () => {
  const pending = new Texture()
  const base = blank()
  const finish = create({ coat06: pending }, base)
  let releases = 0
  for (const map of [pending, base]) map.addEventListener('dispose', () => releases++)
  finish.apply({ pattern: '06', scales: true })
  assert.deepEqual(finish.limited(), ['scales'])
  const colors = compile(finish.material)
  assert.equal(colors.creatorPattern.value, false)
  assert.equal(finish.material.map, base)
  pending.image = blank().image
  finish.material.onBeforeRender()
  assert.equal(colors.creatorPattern.value, true)
  assert.equal(finish.material.map, pending)
  finish.dispose()
  assert.equal(releases, 0)
})

test('single edits reuse coats, side-by-side dragons keep separate controls', () => {
  const first = create(),
    second = create()
  const look = finishPreset('rime')
  first.apply(look)
  second.apply(look)
  const a = compile(first.material),
    b = compile(second.material)
  assert.notEqual(a.hornPigment.value, b.hornPigment.value)
  const original = first.material
  first.apply({ ...look, hornTint: '#bb4400', wingGloss: 0.25, clawRelief: -0.5 })
  assert.equal(first.material, original)
  assert.equal(a.hornTint.value.getHexString(), 'bb4400')
  assert.equal(b.hornTint.value.getHexString(), 'ffffff')
  assert.equal(a.wingFinish.value.x, -0.25)
  assert.equal(a.footFinish.value.w, 0)
  assert.equal(b.footFinish.value.w, 1)
  let released = 0
  const oldHorn = a.hornPigment.value
  oldHorn.addEventListener('dispose', () => released++)
  first.apply({ ...look, horn: 'fork' })
  const fork = compile(first.material)
  assert.equal(released, 1)
  assert.equal(first.material, original)
  assert.notEqual(oldHorn, fork.hornPigment.value)
  assert.equal(a.manePigment.value, fork.manePigment.value)
  first.apply({ clawFinish: 'ivory' })
  assert.deepEqual(compile(first.material).creatorOther.value.toArray(), [0, 0, 1])
  first.apply({})
  assert.equal(first.material, null)
  first.dispose()
  second.dispose()
})
