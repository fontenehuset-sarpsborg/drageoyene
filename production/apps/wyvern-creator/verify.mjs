// node apps/wyvern-creator/verify.mjs /path/to/verified/wyvern/directory
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { identify } from '../dragon-creator-model/index.mjs'
import { change, checkDraft, fresh } from '../dragon-creator-ui/drafts.mjs'
import {
  attachWyvern,
  bindWyvern,
  installWyvern,
  wyvernExamples,
  wyvernFeatures,
  wyvernTrial,
} from './index.mjs'
import { order } from './registry.mjs'

globalThis.self ??= globalThis
globalThis.createImageBitmap ??= async () => ({})
const unregister = installWyvern()
const defaults = Object.fromEntries(wyvernFeatures.map((f) => [f.id, f.neutral]))
const vector = new T.Vector3()
function visibleTriangles(scene) {
  let n = 0
  scene.traverseVisible((m) => {
    if (!m.isMesh) return
    const g = m.geometry,
      offset = g.drawRange.start
    n += Math.min((g.index?.count ?? g.attributes.position.count) - offset, g.drawRange.count) / 3
  })
  return n
}
for (const id of ['baby', 'young', 'adult']) {
  const bytes = Uint8Array.from(readFileSync(join(process.argv[2], id + '.glb'))).buffer
  const profile = await identify(bytes)
  assert.equal(profile.id, 'wyvern-' + id)
  const { scene, animations } = await new GLTFLoader().parseAsync(bytes, '')
  const mesh = scene.getObjectByName('Wyvern')
  const original = mesh.geometry
  const copy = original.attributes.position.array.slice()
  const wing = scene.getObjectByName('Fitted')
  const previous = wing?.geometry
  const mixer = new T.AnimationMixer(scene)
  const actions = new Map(
    animations.filter((c) => c.name !== 'wyvern').map((c) => [c.name, mixer.clipAction(c)]),
  )
  assert.equal(actions.size, 11)
  const controller = bindWyvern({ mesh, profile })
  const ext = attachWyvern({ mesh, profile, controller, actions, scene, material: mesh.material, THREE: T })
  const stats = { id, poses: 0, maximum: 0, trial: 0, open: 0 }
  function sample(name, u, trial = false, stress = false) {
    controller.beforePose()
    mixer.stopAllAction()
    const a = actions.get(name)
    a.reset().play()
    mixer.setTime(a.getClip().duration * u)
    controller.afterPose()
    scene.updateMatrixWorld(true)
    ext.beforeRender({
      time: mixer.time,
      clip: name,
      camera: new T.PerspectiveCamera(),
      height: 780,
      clay: false,
    })
    const n = visibleTriangles(scene)
    if (stress) return n
    if (trial) stats.trial = Math.max(stats.trial, n)
    stats.maximum = Math.max(stats.maximum, n)
    if (name === 'bite' && u === 0.31) {
      assert.ok(controller.mouth.visible)
      stats.open++
    }
    scene.traverseVisible((m) => {
      if (!m.isSkinnedMesh) return
      const g = m.geometry
      assert.equal(g.attributes.position.count, g.attributes.skinIndex.count)
      for (let i = 0; i < g.attributes.position.count; i += 43) {
        m.getVertexPosition(i, vector)
        assert.ok(vector.toArray().every(Number.isFinite), [name, u, m.name, i].join('/'))
      }
    })
    stats.poses++
  }
  for (const [i, patch] of [...wyvernExamples.map((e) => e.patch), wyvernTrial].entries()) {
    const draft = change(fresh(profile.id), patch)
    assert.deepEqual(checkDraft(JSON.parse(JSON.stringify(draft)), true), draft)
    const v = draft.extras.wyvern.values
    ext.apply(v)
    for (const name of actions.keys()) for (const u of [0.1, 0.31, 0.79]) sample(name, u, i === 12)
    for (const k of order) assert.notEqual(v[k], 'none')
  }
  ext.apply(defaults)
  sample('idle', 0)
  assert.ok(!controller.mouth.visible)
  assert.equal(visibleTriangles(scene), [16302, 16172, 18038][['baby', 'young', 'adult'].indexOf(id)])
  // Choose the actual most expensive option in every independent slot.
  // This includes both the Fitted wing sibling and the open-mouth draw range.
  const slots = wyvernFeatures.filter(
    (f) =>
      f.type === 'choice' && (order.includes(f.id) || ['armor', 'jewelry', 'clothes'].includes(f.category)),
  )
  assert.equal(slots.length, 18)
  const costly = { ...defaults }
  const closed = visibleTriangles(scene)
  let extra = 0
  for (const f of slots) {
    let largest = 0
    for (const option of f.options) {
      if (option.id === f.neutral) continue
      ext.apply({ ...defaults, [f.id]: option.id })
      const count = visibleTriangles(scene) - closed
      assert.ok(count > 0, f.id + '/' + option.id)
      if (count > largest) {
        largest = count
        costly[f.id] = option.id
      }
    }
    extra += largest
  }
  ext.apply(defaults)
  const open = sample('bite', 0.31, false, true)
  assert.ok(controller.mouth.visible)
  const effects = wyvernFeatures.find((f) => f.id === 'fx').options.filter((o) => o.id !== defaults.fx)
  assert.equal(effects.length, 10)
  stats.maxCombination = 0
  for (const fx of effects) {
    ext.apply({ ...costly, fx: fx.id, level: 'strong' })
    const count = sample('bite', 0.31, false, true)
    assert.equal(count, open + extra)
    assert.ok(count <= 25000, id + '/' + fx.id + ' exceeds the mobile triangle budget')
    let sparks = 0
    scene.traverseVisible((m) => {
      if (m.isPoints) sparks += m.geometry.drawRange.count
      if (m.isMesh || m.isPoints) assert.ok(m.geometry.attributes.position.array.every(Number.isFinite))
    })
    assert.ok(sparks > 0 && Number.isFinite(sparks))
    stats.maxCombination = Math.max(stats.maxCombination, count)
  }
  stats.fx = effects.length
  ext.dispose()
  controller.dispose()
  mixer.stopAllAction()
  assert.equal(mesh.geometry, original)
  assert.deepEqual(original.attributes.position.array, copy)
  assert.equal(wing?.geometry, previous)
  assert.ok(!scene.getObjectByName('WyvernSpecials'))
  console.log(stats)
}
unregister()
