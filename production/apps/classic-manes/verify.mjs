// Use the exact private Classic adult. The test does not write any files.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { AnimationMixer } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { bindFinishedClassic, finishes } from '../classic-horn-finish/index.mjs'
import { presets } from '../classic-muscles-v3/index.mjs'
import { wingIds } from '../classic-wings/index.mjs'
import { identify } from '../dragon-creator-model/index.mjs'
import { bindManedClassic, manes } from './index.mjs'

assert(process.argv[2], 'Usage: node verify.mjs <adult-parts.glb>')
const bytes = readFileSync(process.argv[2]),
  profile = await identify(bytes)
assert.equal(profile.id, 'adult-parts')
async function instance(bind) {
  const { scene, animations } = await new GLTFLoader().parseAsync(Uint8Array.from(bytes).buffer, '')
  const mesh = scene.getObjectByName('body'),
    rest = mesh.geometry
  const c = bind(mesh, profile),
    mixer = new AnimationMixer(scene)
  return {
    mesh,
    rest,
    c,
    animations,
    pose(k, t) {
      c.beforePose()
      mixer.stopAllAction()
      mixer.clipAction(animations[k]).reset().play()
      mixer.setTime(t * animations[k].duration)
      c.afterPose()
      scene.updateMatrixWorld(true)
      mesh.skeleton.update()
    },
  }
}
const main = await instance(bindManedClassic),
  reference = await instance(bindFinishedClassic)
const { mesh, rest, c, animations } = main
const begin = 10547,
  end = 12203
const initial = c.mane.snapshot()
assert.equal(animations.length, 11)
assert.equal(finishes.length, 12)
for (const a of animations) {
  const locks = new Set(a.tracks.filter((x) => x.name.includes('mane_')).map((x) => x.name.split('.')[0]))
  assert.equal(locks.size, 18, a.name)
}
const section = (attr) => attr.array.slice(begin * 3, end * 3)
let checks = 0
for (const [k, wing] of wingIds.entries()) {
  const previous = section(mesh.geometry.attributes.position)
  c.selectWing(wing)
  reference.c.selectWing(wing)
  assert.deepEqual(section(mesh.geometry.attributes.position), previous)
  const patch = [presets.balanced, presets.agile, presets.heavy][k]
  c.apply(patch)
  reference.c.apply(patch)
  for (const [i, { id }] of manes.entries()) {
    for (const [length, volume] of [
      [0, 0],
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ]) {
      const recipe = { id, version: 1, length, volume }
      c.mane.load(recipe)
      assert.deepEqual(c.mane.snapshot(), recipe)
      assert(Object.isFrozen(c.mane.snapshot()))
      const before = section(mesh.geometry.attributes.position)
      const horn = { id: finishes[(i + 4 * k) % 12].id, version: 1, length, spread: -volume }
      c.horns.load(horn)
      reference.c.horns.load(horn)
      const g = mesh.geometry,
        r = reference.mesh.geometry
      assert.deepEqual(section(g.attributes.position), before)
      assert.deepEqual(g.index.array, r.index.array)
      assert.deepEqual(g.groups, r.groups)
      for (let j = 0; j < animations.length; j++) {
        const t = (j + 3) / (animations.length + 4)
        main.pose(j, t)
        reference.pose(j, t)
        assert.deepEqual(mesh.skeleton.boneMatrices, reference.mesh.skeleton.boneMatrices)
        assert.deepEqual(section(g.attributes.position), before)
        checks++
      }
      for (const [key, attr] of Object.entries(r.attributes)) {
        const a = g.attributes[key].array,
          b = attr.array
        if (key !== 'position' && key !== 'normal') {
          assert.deepEqual(a, b, key)
          continue
        }
        assert.deepEqual(a.subarray(0, begin * 3), b.subarray(0, begin * 3), key)
        assert.deepEqual(a.subarray(end * 3), b.subarray(end * 3), key)
        assert(a.subarray(begin * 3, end * 3).every(Number.isFinite))
        for (let j = begin; j < end; j += 92) {
          const stop = j + (key === 'position' ? 21 : 11)
          assert.deepEqual(a.subarray(3 * j, 3 * stop), b.subarray(3 * j, 3 * stop))
        }
      }
    }
  }
}
const saved = c.mane.snapshot()
for (const invalid of [
  { version: 2 },
  { id: 'missing' },
  { length: 1.01 },
  { volume: NaN },
  { length: '1' },
]) {
  assert.throws(() => c.mane.load({ ...saved, ...invalid }), RangeError)
  assert.equal(c.mane.snapshot(), saved)
}
c.mane.load(initial)
for (const key of ['position', 'normal'])
  assert.deepEqual(mesh.geometry.attributes[key].array, reference.mesh.geometry.attributes[key].array)
c.dispose()
reference.c.dispose()
assert.equal(mesh.geometry, rest)
assert.throws(() => c.mane.load(saved), /Inactive/)
console.log(checks, 'animated comparisons, all mane roots fixed, geometry restored')
