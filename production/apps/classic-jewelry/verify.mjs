// Supply the original adult-parts GLB locally. No asset is written or fetched.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { AnimationMixer } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { clone } from 'three/addons/utils/SkeletonUtils.js'
import { styles } from '../classic-foot-finish/index.mjs'
import { bindFinishedFeet } from '../classic-foot-finish/material.mjs'
import { horns } from '../classic-horns/index.mjs'
import { presets } from '../classic-muscles-v3/index.mjs'
import { wings } from '../classic-wings-v2/index.mjs'
import { identify } from '../dragon-creator-model/index.mjs'
import { bindJewelry, pieces } from './index.mjs'

const raw = Uint8Array.from(readFileSync(process.argv[2])).buffer
const profile = await identify(raw)
assert.equal(profile.id, 'adult-parts')
const { scene, animations } = await new GLTFLoader().parseAsync(raw, '')
const rig = (model) => {
  const mesh = model.getObjectByName('body')
  const original = mesh.geometry,
    c = bindFinishedFeet(mesh, profile)
  c.horns.select('sweep')
  return { model, mesh, c, original, mixer: new AnimationMixer(model) }
}
const control = rig(clone(scene)),
  wearer = rig(scene),
  both = [control, wearer]
const { mesh, c } = wearer
let accessory = bindJewelry(mesh, c),
  object = accessory.object
const slots = ['horn', 'ear', 'neck', 'pendant']
let outfits = 0,
  poses = 0,
  refits = 0,
  maxTriangles = 0
function recipe(mask) {
  const state = {}
  for (const [j, slot] of slots.entries()) {
    const n = (mask >> (2 * j)) & 3
    if (n) state[slot] = pieces.filter((p) => p.slot === slot)[n - 1].id
  }
  return state
}
const gameTotals = {}
function check() {
  const g = object.geometry
  assert.ok(object.visible && mesh.children.includes(object))
  assert.equal(g.groups.length, 0)
  assert.ok(g.index.count > 0 && g.index.count % 3 === 0)
  assert.ok(g.index.array.every((i) => i < g.attributes.position.count))
  for (const key of ['position', 'normal', 'alloy'])
    assert.ok(g.attributes[key].array.every(Number.isFinite), key)
  maxTriangles = Math.max(maxTriangles, g.index.count / 3)
}
function unchanged() {
  const g = mesh.geometry,
    other = control.mesh.geometry
  assert.deepEqual(g.index.array, other.index.array)
  for (const [k, a] of Object.entries(other.attributes)) assert.deepEqual(g.attributes[k].array, a.array, k)
  assert.deepEqual(mesh.skeleton.boneMatrices, control.mesh.skeleton.boneMatrices)
}
function pose(clip, t) {
  const time = clip.duration * t
  for (const { c, mixer, model, mesh } of both) {
    c.beforePose()
    mixer.setTime(time)
    c.afterPose()
    model.updateMatrixWorld(true)
    mesh.skeleton.update()
  }
  accessory.update(time)
  check()
  unchanged()
  poses++
}
try {
  assert.throws(() => bindJewelry(mesh, c))
  assert.equal(object.visible, false)
  for (const { model, mesh } of both) {
    model.updateMatrixWorld(true)
    mesh.skeleton.update()
  }
  // Four choices per slot including empty. Only the 255 nonempty recipes draw.
  for (let mask = 0; mask < 256; mask++) {
    const state = recipe(mask)
    accessory.equip(state)
    assert.deepEqual(accessory.snapshot().selection, state)
    assert.equal(object.visible, mask !== 0)
    const owners = new Set(accessory.ranges.map((r) => r.owner))
    assert.deepEqual(owners, new Set(Object.keys(state)))
    assert.equal(
      accessory.ranges.filter((r) => r.slot === 'neck').length,
      state.neck || state.pendant ? 1 : 0,
    )
    if (mask) {
      check()
      outfits++
    }
  }
  const previous = accessory.snapshot()
  assert.throws(() => accessory.equip({ ear: 'arc' }))
  assert.throws(() => accessory.select('unknown'))
  assert.throws(() => accessory.paint('ear', ['bad']))
  assert.throws(() => accessory.update(NaN))
  assert.deepEqual(accessory.snapshot(), previous)
  const colors = ['#fbcafe', '#333333', '#ffaabb']
  for (const piece of pieces.filter((p) => p.slot === 'horn')) {
    accessory.select(piece.id)
    accessory.paint('horn', colors)
    for (const h of horns) {
      for (const { c } of both) c.horns.select(h.id)
      accessory.update(0.5)
      check()
      unchanged()
      assert.deepEqual(accessory.snapshot().colors.horn, colors)
      refits++
    }
  }
  for (const [i, p] of pieces.entries()) {
    for (const { c } of both) {
      c.selectWing(wings[i].id)
      c.feet.select(styles[i].id)
      c.horns.select('sweep')
      c.apply(Object.values(presets)[i % 3])
    }
    accessory.select(p.id)
    for (const clip of animations) {
      for (const { mixer } of both) {
        mixer.stopAllAction()
        mixer.clipAction(clip).reset().play()
      }
      for (const t of [0.13, 0.42, 0.79]) pose(clip, t)
    }
  }
  accessory.equip({})
  assert.equal(object.visible, false)
  assert.equal(object.geometry.index.count, 0)
  accessory.dispose()
  assert.equal(object.parent, null)
  accessory = bindJewelry(mesh, c, { detail: 'game' })
  object = accessory.object
  const total = () => (mesh.geometry.index.count + object.geometry.index.count) / 3
  for (const [horn, wing] of [
    ['sweep', 'classic'],
    ['antler', 'moth'],
  ]) {
    for (const { c } of both) {
      c.horns.select(horn)
      c.selectWing(wing)
    }
    let highest = 0
    for (let i = 1; i < 256; i++) {
      accessory.equip(recipe(i))
      check()
      highest = Math.max(highest, total())
      assert.ok(total() <= 25000)
    }
    gameTotals[horn] = highest
    unchanged()
  }
  // Changing wings alone must adapt the triangle count and retain painted pieces.
  for (const { c } of both) {
    c.horns.select('sweep')
    c.selectWing('classic')
  }
  accessory.equip({ horn: 'arc', ear: 'crescent', neck: 'links', pendant: 'seal' })
  accessory.paint('ear', colors)
  accessory.update(0.25)
  const rest = object.geometry.attributes.position.array.slice()
  const normal = object.geometry.index.count
  for (const wing of ['moth', 'classic']) {
    for (const { c } of both) c.selectWing(wing)
    accessory.update(0.25)
    assert.ok(total() <= 25000)
    if (wing === 'moth') assert.ok(object.geometry.index.count < normal)
    else {
      assert.equal(object.geometry.index.count, normal)
      assert.deepEqual(object.geometry.attributes.position.array, rest)
    }
    assert.deepEqual(accessory.snapshot().colors.ear, colors)
    check()
    unchanged()
  }
} finally {
  accessory.dispose()
  accessory.dispose()
  assert.equal(object.parent, null)
  assert.throws(() => accessory.update(0))
  for (const { mixer, c, mesh, original } of both) {
    mixer.stopAllAction()
    c.dispose()
    assert.equal(mesh.geometry, original)
  }
}
console.log('PASS', { outfits, refits, poses, clips: animations.length, maxTriangles, gameTotals })
