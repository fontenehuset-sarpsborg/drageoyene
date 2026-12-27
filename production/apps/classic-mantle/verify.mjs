// Compare both settings to independent 2.0 playback on the same local GLB.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { AnimationMixer } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { bindMuscles } from '../classic-muscles/index.mjs'
import { wingIds } from '../classic-wings/index.mjs'
import { identify } from '../dragon-creator-model/index.mjs'
import { bindMantle, presets } from './index.mjs'

assert(process.argv[2], 'Usage: node verify.mjs <adult-parts.glb>')
const bytes = readFileSync(process.argv[2])
const profile = await identify(bytes)
assert.equal(profile.id, 'adult-parts')
async function instance(bind) {
  const { scene, animations } = await new GLTFLoader().parseAsync(Uint8Array.from(bytes).buffer, '')
  const mesh = scene.getObjectByName('body'),
    rest = mesh.geometry
  const c = bind(mesh, profile),
    mixer = new AnimationMixer(scene)
  return {
    mesh,
    c,
    rest,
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
const a = await instance(bindMuscles),
  b = await instance(bindMantle)
const shape = (o) => ['position', 'normal'].map((key) => o.mesh.geometry.attributes[key].array)
function equal(reference) {
  const actual = shape(b)
  for (const [k, expected] of reference.entries())
    assert(
      Buffer.from(actual[k].buffer, actual[k].byteOffset, actual[k].byteLength).equals(
        Buffer.from(expected.buffer, expected.byteOffset, expected.byteLength),
      ),
      'Shape or lighting changed',
    )
}
let checks = 0
for (const wing of wingIds) {
  for (const obj of [a, b]) obj.c.selectWing(wing)
  for (const preset of Object.values(presets)) {
    for (const obj of [a, b]) obj.c.apply(preset)
    for (const [k] of a.animations.entries()) {
      for (const t of [0.125, 1 / 3, 0.73]) {
        a.pose(k, t)
        b.pose(k, t)
        const on = shape(b).map((v) => v.slice())
        const off = shape(a)
        assert.deepEqual(b.mesh.skeleton.boneMatrices, a.mesh.skeleton.boneMatrices)
        assert.deepEqual(a.c.snapshot(), b.c.snapshot())
        for (const i of [4272, 4210, 4506, 4287, 4315, 2845, 2793, 2624, 2907]) {
          assert.deepEqual(on[0].subarray(3 * i, 3 * i + 3), off[0].subarray(3 * i, 3 * i + 3))
        }
        assert.deepEqual(on[0].subarray(8050 * 3), off[0].subarray(8050 * 3))
        b.c.setFollow(false)
        equal(off)
        b.c.setFollow(true)
        equal(on)
        assert.throws(() => b.c.setFollow(1))
        assert.throws(() => b.c.apply({ shoulders: -2 }))
        equal(on)
        checks++
      }
    }
  }
}
// All three areas follow the profile even when the dynamic cue is disabled.
for (const [name, sign] of [
  ['heavy', 1],
  ['agile', -1],
]) {
  b.c.apply({ ...presets[name], flex: 0 })
  const on = shape(b)[0].slice()
  b.c.setFollow(false)
  const off = shape(b)[0]
  for (const id of [6067, 5928, 3040]) {
    const j = 3 * id + 2
    assert((Math.abs(on[j]) - Math.abs(off[j])) * sign > 0.03, 'Missing shoulder, neck or back response')
  }
  b.c.setFollow(true)
}
for (const obj of [a, b]) {
  obj.c.dispose()
  assert.equal(obj.mesh.geometry, obj.rest)
}
assert.throws(() => b.c.setFollow(false))
console.log('PASS', checks, 'A/B comparisons')
