// Run with the owner's adult-parts Classic. No model or image leaves the machine.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { AnimationMixer } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { clone } from 'three/addons/utils/SkeletonUtils.js'
import { bindFinishedFeet } from '../classic-foot-finish/material.mjs'
import { presets } from '../classic-muscles-v3/index.mjs'
import { identify } from '../dragon-creator-model/index.mjs'
import { bindArmor, pieces } from './index.mjs'
import { slots } from './pieces.mjs'

const raw = Uint8Array.from(readFileSync(process.argv[2])).buffer
const profile = await identify(raw)
assert.equal(profile.id, 'adult-parts')
const { scene, animations } = await new GLTFLoader().parseAsync(raw, '')
function rig(root) {
  const mesh = root.getObjectByName('body')
  const original = mesh.geometry
  const c = bindFinishedFeet(mesh, profile)
  c.horns.select('sweep')
  const mixer = new AnimationMixer(root)
  const refresh = () => {
    root.updateMatrixWorld(true)
    mesh.skeleton.update()
  }
  refresh()
  return { root, mesh, c, mixer, original, refresh }
}
const base = rig(clone(scene)),
  wearer = rig(scene),
  both = [base, wearer]
const { mesh, c, refresh } = wearer
function unchanged() {
  const other = base.mesh.geometry
  assert.deepEqual(mesh.geometry.index.array, other.index.array)
  for (const [k, a] of Object.entries(other.attributes))
    assert.deepEqual(mesh.geometry.attributes[k].array, a.array, k)
  assert.deepEqual(mesh.skeleton.boneMatrices, base.mesh.skeleton.boneMatrices)
}
function state(mask) {
  const result = {}
  for (const [i, k] of slots.entries()) {
    const n = (mask >> (2 * i)) & 3
    if (n) result[k] = pieces.filter((p) => p.slot === k)[n - 1].id
  }
  return result
}
function check(object) {
  const g = object.geometry
  assert.equal(g.groups.length, 0)
  assert.equal(g.index.count % 3, 0)
  assert.ok(g.index.array.every((i) => i < g.attributes.position.count))
  for (const a of Object.values(g.attributes)) assert.ok(a.array.every(Number.isFinite))
}
for (const detail of ['studio', 'game']) {
  const armor = bindArmor(mesh, c, { detail }),
    obj = armor.object
  const totals = {}
  let poses = 0
  try {
    assert.throws(() => bindArmor(mesh, c))
    for (const [horn, wing] of [
      ['sweep', 'classic'],
      ['antler', 'moth'],
    ]) {
      for (const { c, refresh } of both) {
        c.horns.select(horn)
        c.selectWing(wing)
        refresh()
      }
      let max = 0
      for (let m = 0; m < 256; m++) {
        const selection = state(m)
        armor.equip(selection)
        assert.deepEqual(armor.snapshot().selection, selection)
        assert.deepEqual(
          armor.ranges.map((r) => r.slot),
          Object.keys(selection),
        )
        assert.equal(obj.visible, m !== 0)
        check(obj)
        const selectionBefore = armor.snapshot()
        for (const slot of Object.keys(selection)) {
          const custom = ['#ab1234', '#a0b0c0', '#abcdef']
          armor.paint(slot, custom)
          const saved = armor.snapshot()
          assert.deepEqual(saved.colors[slot], custom)
          saved.colors[slot][0] = '#eeeeee'
          custom[1] = '#aaaaaa'
          assert.deepEqual(armor.snapshot().colors[slot], ['#ab1234', '#a0b0c0', '#abcdef'])
          armor.paint(slot, selectionBefore.colors[slot])
        }
        assert.deepEqual(armor.snapshot(), selectionBefore)
        const n = (mesh.geometry.index.count + obj.geometry.index.count) / 3
        max = Math.max(n, max)
        if (detail === 'game') assert.ok(n <= 25000)
      }
      totals[horn] = max
      unchanged()
    }
    const before = armor.snapshot()
    assert.throws(() => armor.equip({ legs: 'dawn' }))
    assert.throws(() => armor.paint('helmet', ['#123456']))
    assert.throws(() => armor.update(NaN))
    assert.deepEqual(armor.snapshot(), before)
    for (const [i, piece] of pieces.entries()) {
      armor.select(piece.id)
      for (const { c } of both) {
        c.selectWing('classic')
        c.horns.select('sweep')
        c.apply(Object.values(presets)[i % 3])
      }
      let moving = false
      for (const clip of animations) {
        let first
        for (const { mixer } of both) {
          mixer.stopAllAction()
          mixer.clipAction(clip).reset().play()
        }
        for (const t of [0.13, 0.42, 0.79]) {
          const at = clip.duration * t
          for (const { mixer, c, refresh } of both) {
            c.beforePose()
            mixer.setTime(at)
            c.afterPose()
            refresh()
          }
          armor.update(at)
          check(obj)
          const vertices = obj.geometry.attributes.position.array
          if (!first) first = vertices.slice()
          else if (vertices.some((v, i) => Math.abs(first[i] - v) > 1e-4)) moving = true
          unchanged()
          poses++
        }
      }
      assert.ok(moving, piece.id)
    }
    armor.equip(state(255))
    armor.update(0.2)
    const p = obj.geometry.attributes.position.array,
      rest = p.slice()
    scene.rotation.y = 1.31
    scene.scale.set(0.65, 1.2, 0.53)
    scene.position.set(-4, 2, 6)
    refresh()
    armor.update(0.2)
    assert.ok(p.every((x, i) => Math.abs(x - rest[i]) < 0.00001))
    scene.position.set(0, 0, 0)
    scene.rotation.set(0, 0, 0)
    scene.scale.setScalar(1)
    refresh()
    console.log(detail, { totals, poses, clips: animations.length })
  } finally {
    armor.dispose()
    armor.dispose()
    assert.equal(obj.parent, null)
    assert.throws(() => armor.update(0))
  }
}
for (const { mixer, c, mesh, original } of both) {
  mixer.stopAllAction()
  c.dispose()
  assert.equal(mesh.geometry, original)
}
