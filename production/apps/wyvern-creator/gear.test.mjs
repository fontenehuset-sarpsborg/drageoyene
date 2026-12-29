import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { attachGear, gearFeatures, gearPatch } from './gear.mjs'

const slots = gearFeatures.filter((f) => f.type === 'choice')
test('Havbris equipment has 36 pieces, independent colour channels and complete presets', () => {
  assert.equal(new Set(gearFeatures.map((f) => f.id)).size, 60)
  for (const category of ['jewelry', 'clothes', 'armor']) {
    const options = slots.filter((f) => f.category === category)
    assert.equal(options.length, 4)
    for (const f of options) {
      assert.equal(f.options.length, 4)
      assert.equal(f.neutral, 'none')
      assert.equal(new Set(f.options.map((o) => o.id)).size, 4)
    }
    for (let i = 0; i < 12; i++) assert.ok(options.some((f) => gearPatch(i)[f.id] !== 'none'))
  }
})
const directory = process.argv[2]
if (directory)
  for (const age of ['baby', 'young', 'adult']) {
    test(`Havbris equipment follows all eleven motions and resets on ${age}`, async () => {
      globalThis.self ??= globalThis
      globalThis.createImageBitmap ??= async () => ({})
      const bytes = readFileSync(join(directory, age + '.glb'))
      const { scene, animations } = await new GLTFLoader().parseAsync(Uint8Array.from(bytes).buffer, '')
      const mesh = scene.getObjectByName('Wyvern')
      const item = attachGear({ mesh, scene, profile: { id: 'wyvern-' + age }, THREE })
      const gear = scene.getObjectByName('WyvernGear')
      const mixer = new THREE.AnimationMixer(scene)
      const install = (values) => {
        item.apply(values)
        scene.updateMatrixWorld(true)
        item.beforeRender({ clay: false })
        assert.ok(gear.geometry.attributes.position.array.every(Number.isFinite))
        return gear.geometry.index.count / 3
      }
      assert.equal(install({}), 0)
      const set = gearPatch(0),
        first = install(set)
      assert.ok(first > 0 && first <= 1200)
      const snapshot = gear.geometry.attributes.position.array.slice()
      let max = 0
      for (const f of slots) {
        const forms = new Set()
        for (const option of f.options.slice(1)) {
          install({ [f.id]: option.id })
          assert.ok(gear.visible)
          forms.add(gear.geometry.attributes.position.array.join(','))
        }
        assert.equal(forms.size, 3)
      }
      for (const variant of [1, 2, 3]) {
        const choices = Object.fromEntries(slots.map((f) => [f.id, f.options[variant].id]))
        max = Math.max(max, install(choices))
      }
      console.log({ age, first, max })
      assert.ok(max <= 1600)
      install(set)
      assert.deepEqual(gear.geometry.attributes.position.array, snapshot)
      const original = gear.geometry.attributes.color.array.slice()
      install({ ...set, kitbrowDye: true, kitbrow0: '#000000', kitbrow1: '#ffffff', kitbrow2: '#ff0022' })
      assert.notDeepEqual(gear.geometry.attributes.color.array, original)
      item.beforeRender({ clay: true })
      assert.equal(gear.material.vertexColors, false)
      const clips = animations.filter((c) => c.name !== 'wyvern')
      assert.equal(clips.length, 11)
      for (const outfit of [
        set,
        ...[1, 2, 3].map((i) => Object.fromEntries(slots.map((f) => [f.id, f.options[i].id]))),
      ]) {
        for (const clip of clips) {
          mixer.stopAllAction()
          mixer.clipAction(clip).play()
          for (const phase of [0.13, 0.51, 0.92]) {
            mixer.setTime(phase * clip.duration)
            install(outfit)
            assert.notDeepEqual(gear.geometry.attributes.position.array, snapshot)
            const { index, attributes } = gear.geometry
            assert.ok(attributes.normal.array.every(Number.isFinite))
            assert.ok(index.array.every((i) => i < attributes.position.count))
          }
        }
      }
      install({})
      assert.equal(gear.visible, false)
      item.dispose()
      assert.equal(scene.getObjectByName('WyvernGear'), undefined)
    })
  }
