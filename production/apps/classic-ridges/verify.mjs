// Reads one approved layout locally. Neither exports the asset nor saves poses.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { AnimationMixer, Vector3 } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { finishes } from '../classic-horn-finish/index.mjs'
import { styles } from '../classic-mane-finish/index.mjs'
import { bindColouredClassic } from '../classic-mane-finish/material.mjs'
import { presets } from '../classic-muscles-v3/index.mjs'
import { wingIds } from '../classic-wings/index.mjs'
import { identify } from '../dragon-creator-model/index.mjs'
import { bindRidgedClassic, ridges } from './index.mjs'

const raw = Uint8Array.from(readFileSync(process.argv[2])).buffer
const profile = await identify(raw)
assert.equal(profile.id, 'adult-parts')
async function instance(bind) {
  const { scene, animations } = await new GLTFLoader().parseAsync(raw, '')
  const mesh = scene.getObjectByName('body'),
    original = mesh.geometry
  const c = bind(mesh, profile),
    mixer = new AnimationMixer(scene)
  assert.equal(animations.length, 11)
  return {
    mesh,
    original,
    c,
    animations,
    pose(j, time) {
      c.beforePose()
      mixer.stopAllAction()
      mixer.clipAction(animations[j]).reset().play()
      mixer.setTime(animations[j].duration * time)
      c.afterPose()
      scene.updateMatrixWorld(true)
      mesh.skeleton.update()
    },
  }
}
const first = 12203,
  end = 13995
const root = [0, 1, 16, 31, 46, 61, 76, 91]
const part = (a) => a.array.slice(3 * first, 3 * end)
const main = await instance(bindRidgedClassic),
  prior = await instance(bindColouredClassic)
const { mesh, c } = main,
  initial = c.ridge.snapshot()
let poses = 0,
  swaps = 0
assert.equal(styles.length, 12)
assert.equal(finishes.length, 12)
for (const [order, wing] of wingIds.entries()) {
  const before = part(mesh.geometry.attributes.position)
  for (const item of [main, prior]) {
    item.c.selectWing(wing)
    item.c.apply([presets.balanced, presets.heavy, presets.agile][order])
  }
  assert.deepEqual(part(mesh.geometry.attributes.position), before)
  for (const [i, { id }] of ridges.entries()) {
    for (const [height, width] of [
      [0, 0],
      [-1, 1],
      [1, -1],
      [-1, -1],
      [1, 1],
    ]) {
      const recipe = { id, version: 1, height, width }
      c.ridge.load(recipe)
      assert.deepEqual(c.ridge.snapshot(), recipe)
      assert(Object.isFrozen(c.ridge.snapshot()))
      const g = mesh.geometry,
        old = prior.mesh.geometry
      const baseline = part(g.attributes.position)
      for (const item of [main, prior]) {
        item.c.mane.select(styles[i].id)
        item.c.horns.select(finishes[(i + 2 * order) % 12].id)
      }
      assert.deepEqual(part(g.attributes.position), baseline)
      assert.deepEqual(g.index.array, old.index.array)
      assert.deepEqual(g.groups, old.groups)
      swaps++
      for (const [j] of main.animations.entries()) {
        const time = (0.28 + j * 0.31) % 1
        main.pose(j, time)
        prior.pose(j, time)
        assert.deepEqual(mesh.skeleton.boneMatrices, prior.mesh.skeleton.boneMatrices)
        assert.deepEqual(part(g.attributes.position), baseline)
        poses++
      }
      for (const [key, attr] of Object.entries(old.attributes)) {
        const actual = g.attributes[key].array,
          desired = attr.array
        if (key !== 'position' && key !== 'normal') {
          assert.deepEqual(actual, desired)
          continue
        }
        assert.deepEqual(actual.subarray(0, 3 * first), desired.subarray(0, 3 * first))
        assert.deepEqual(actual.subarray(3 * end), desired.subarray(3 * end))
        assert(actual.subarray(3 * first, 3 * end).every(Number.isFinite))
      }
      for (let v = first; v < end; v++) {
        const n = new Vector3().fromBufferAttribute(g.attributes.normal, v)
        assert(Math.abs(n.length() - 1) < 0.001)
        if (root.includes((v - first) % 128)) {
          assert(
            new Vector3()
              .fromBufferAttribute(g.attributes.position, v)
              .equals(new Vector3().fromBufferAttribute(old.attributes.position, v)),
          )
        }
      }
    }
  }
}
const saved = c.ridge.snapshot()
for (const invalid of [
  { version: 2 },
  { id: '?' },
  { height: -1.01 },
  { width: 1.01 },
  { width: NaN },
  { height: '0' },
]) {
  assert.throws(() => c.ridge.load({ ...saved, ...invalid }), RangeError)
  assert.equal(c.ridge.snapshot(), saved)
}
c.ridge.load(initial)
for (const key of ['position', 'normal'])
  assert.deepEqual(mesh.geometry.attributes[key].array, prior.mesh.geometry.attributes[key].array)
c.dispose()
prior.c.dispose()
assert.equal(mesh.geometry, main.original)
assert.throws(() => c.ridge.load(saved), /Inactive/)
console.log(poses, 'matched poses,', swaps, 'fits, original geometry restored')
