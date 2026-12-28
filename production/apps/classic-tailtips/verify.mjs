// Offline integration check. Supply the verified private adult-parts GLB.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { AnimationMixer, Vector3 } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { wingIds } from '../classic-wings/index.mjs'
import { identify } from '../dragon-creator-model/index.mjs'
import { bindTippedClassic, tips } from './index.mjs'
import { count, first, seam } from './sculpt.mjs'

const bytes = Uint8Array.from(readFileSync(process.argv[2])).buffer
const profile = await identify(bytes)
assert.equal(profile.id, 'adult-parts')
const { scene, animations } = await new GLTFLoader().parseAsync(bytes, '')
const mesh = scene.getObjectByName('body'),
  src = mesh.geometry
const mixer = new AnimationMixer(scene),
  c = bindTippedClassic(mesh, profile)
const source = mesh.geometry.clone()
const pairs = []
for (let i = 0; i < 12; i++) {
  const p = source.attributes.position
  const v = new Vector3().fromBufferAttribute(p, seam + i)
  const matches = []
  for (let k = 0; k < first; k++) if (v.equals(new Vector3().fromBufferAttribute(p, k))) matches.push(k)
  assert.ok(matches.length)
  pairs.push([seam + i, matches])
}
function pt(i) {
  return mesh.applyBoneTransform(i, new Vector3().fromBufferAttribute(mesh.geometry.attributes.position, i))
}
let poses = 0
try {
  for (const wing of wingIds) {
    c.selectWing(wing)
    for (const [i, { id }] of tips.entries()) {
      c.tip.select(id)
      c.horns.select(i % 2 ? 'antler' : 'sweep')
      for (const [length, width] of [
        [0, 0],
        [-1, 1],
        [1, -1],
        [1, 1],
        [-1, -1],
      ]) {
        c.tip.resize(length, width)
        c.ridge.select(i % 2 ? 'plates' : 'sail')
        c.ridge.resize(0.5, 0.5)
        const current = mesh.geometry.attributes.position.array.slice(first * 3, (first + count) * 3)
        c.ridge.load({ version: 1, id: 'classic', width: 0, height: 0 })
        c.ridge.load({ version: 1, id: i % 2 ? 'plates' : 'sail', width: 0.5, height: 0.5 })
        assert.deepEqual(
          mesh.geometry.attributes.position.array.slice(first * 3, (first + count) * 3),
          current,
        )
        for (const clip of animations) {
          c.beforePose()
          mixer.stopAllAction()
          mixer.clipAction(clip).reset().play()
          mixer.setTime(clip.duration * 0.37)
          c.afterPose()
          scene.updateMatrixWorld(true)
          mesh.skeleton.update()
          for (const [s, body] of pairs) for (const k of body) assert.ok(pt(s).distanceTo(pt(k)) < 1e-5)
          poses++
        }
      }
    }
  }
  c.selectWing('classic')
  c.horns.select('antler')
  assert.throws(() => c.tip.select('missing'), RangeError)
  assert.throws(() => c.tip.resize(NaN, 0), RangeError)
  assert.throws(() => c.tip.resize(0, 1.01), RangeError)
  c.tip.load({ version: 1, id: 'classic', length: 0, width: 0 })
  c.ridge.load({ version: 1, id: 'classic', height: 0, width: 0 })
  const g = mesh.geometry
  for (const key of Object.keys(source.attributes)) {
    const n = g.attributes[key].itemSize
    assert.deepEqual(
      g.attributes[key].array.subarray(first * n, (first + count) * n),
      source.attributes[key].array.subarray(first * n, (first + count) * n),
    )
  }
  assert.deepEqual(g.index.array, source.index.array)
} finally {
  mixer.stopAllAction()
  c.dispose()
  source.dispose()
}
assert.equal(mesh.geometry, src)
assert.throws(() => c.tip.select('classic'))
assert.equal(poses, 1980)
console.log('Verified', poses, 'animated attachment samples and restoration.')
