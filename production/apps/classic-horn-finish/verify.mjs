// Use the exact private Classic adult. The test does not write any files.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { AnimationMixer } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { bindClassic } from '../classic-horns/classic.mjs'
import { wingIds } from '../classic-wings/index.mjs'
import { identify } from '../dragon-creator-model/index.mjs'
import { bindFinishedClassic, finishes } from './index.mjs'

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
const main = await instance(bindFinishedClassic),
  reference = await instance(bindClassic)
const { mesh, rest, c, animations } = main
const initial = c.horns.snapshot()
const traces = new Map()
let checks = 0
for (const wing of wingIds) {
  c.selectWing(wing)
  reference.c.selectWing(wing)
  for (const { id } of finishes) {
    for (const [length, spread] of [
      [0, 0],
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ]) {
      const recipe = { id, version: 1, length, spread }
      c.horns.load(recipe)
      reference.c.horns.load(recipe)
      const g = mesh.geometry,
        r = reference.mesh.geometry
      assert.deepEqual(g.index.array, r.index.array)
      assert.equal(g.groups.length, r.groups.length)
      const h = g.attributes.hornPath
      assert.equal(h.count, g.attributes.position.count)
      const trace = h.array.subarray(4 * 8795, 4 * 10547)
      if (!traces.has(id)) traces.set(id, trace.slice())
      assert.deepEqual(trace, traces.get(id))
      assert.deepEqual(trace.subarray(0, 876 * 4), trace.subarray(876 * 4))
      for (const i of g.index.array) assert.equal(h.getW(i), Number(i >= 8795 && i < 10547))
      for (let k = 0; k < animations.length; k++) {
        const t = (k + 3) / (animations.length + 4)
        main.pose(k, t)
        reference.pose(k, t)
        assert.deepEqual(mesh.skeleton.boneMatrices, reference.mesh.skeleton.boneMatrices)
        assert.deepEqual(trace, traces.get(id))
        checks++
      }
      for (const [key, attr] of Object.entries(r.attributes))
        assert.deepEqual(g.attributes[key].array, attr.array, key)
    }
  }
  c.horns.load(initial)
  reference.c.horns.load(initial)
  assert.deepEqual(
    mesh.geometry.attributes.hornPath.array.subarray(4 * 8795, 4 * 10547),
    traces.get('antler'),
  )
  const attr = mesh.geometry.attributes.hornPath
  assert.throws(() => c.horns.select('missing'), RangeError)
  assert.equal(mesh.geometry.attributes.hornPath, attr)
}
c.dispose()
reference.c.dispose()
assert.equal(mesh.geometry, rest)
assert(!rest.attributes.hornPath)
assert.throws(() => c.horns.load(initial), /Disposed/)
console.log(checks, 'animated comparisons, geometry restored')
