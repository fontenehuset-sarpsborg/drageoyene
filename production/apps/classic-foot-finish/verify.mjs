// Requires the unmodified adult-parts Classic GLB. Compare the existing
// foot controller and the new one at the same phase in every clip.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { AnimationMixer } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { clone } from 'three/addons/utils/SkeletonUtils.js'
import { bindFootedClassic } from '../classic-feet/index.mjs'
import { presets } from '../classic-muscles-v3/index.mjs'
import { wings } from '../classic-wings-v2/index.mjs'
import { identify } from '../dragon-creator-model/index.mjs'
import { styles } from './index.mjs'
import { bindFinishedFeet } from './material.mjs'

const raw = Uint8Array.from(readFileSync(process.argv[2])).buffer
const profile = await identify(raw)
assert.equal(profile.id, 'adult-parts')
const { scene, animations } = await new GLTFLoader().parseAsync(raw, '')
const rig = (model, bind) => {
  const mesh = model.getObjectByName('body')
  const initial = mesh.geometry
  const c = bind(mesh, profile)
  return { model, mesh, initial, c, mixer: new AnimationMixer(model) }
}
const prev = rig(clone(scene), bindFootedClassic)
const next = rig(scene, bindFinishedFeet)
const both = [prev, next]
const original = next.mesh.geometry.attributes
const path = original.footPath.array.slice(0, 8050 * 4)
const nail = original.nailPath.array.slice(0, 8050 * 2)
const buf = (a) => Buffer.from(a.buffer, a.byteOffset, a.byteLength)
function check(label) {
  const base = prev.mesh.geometry,
    g = next.mesh.geometry
  assert.ok(buf(base.index.array).equals(buf(g.index.array)), label)
  for (const [key, attr] of Object.entries(base.attributes))
    assert.ok(buf(attr.array).equals(buf(g.attributes[key].array)), `${label} ${key}`)
  assert.deepEqual(prev.mesh.skeleton.boneMatrices, next.mesh.skeleton.boneMatrices, label)
  assert.deepEqual(g.attributes.footPath.array.subarray(0, path.length), path)
  assert.deepEqual(g.attributes.nailPath.array.subarray(0, nail.length), nail)
}
let poses = 0
try {
  assert.throws(() => bindFinishedFeet(next.mesh, profile))
  const { footPath, nailPath, position } = original
  const counts = [0, 0, 0, 0]
  for (let i = 0; i < footPath.count; i++) {
    if (!footPath.getW(i)) continue
    assert.ok(i < 8050 && position.getY(i) < 0.52)
    for (const v of [nailPath.getY(i), footPath.getX(i), footPath.getY(i)]) assert.ok(v >= 0 && v <= 1)
    const area = (position.getX(i) < 0 ? 2 : 0) + (position.getZ(i) < 0 ? 1 : 0)
    if (nailPath.getY(i) > 0.36) counts[area]++
  }
  assert.ok(counts.every((n) => n > 0))
  for (const [i, style] of styles.entries()) {
    for (const { c } of both) {
      c.selectWing(wings[i].id)
      c.feet.load({ version: 1, id: style.id, size: (i % 3) - 1, claw: 1 - (Math.floor(i / 3) % 3) })
      c.horns.select(i % 2 ? 'antler' : 'moon')
      c.apply(Object.values(presets)[i % 3])
    }
    for (const clip of animations) {
      for (const { mixer } of both) {
        mixer.stopAllAction()
        mixer.clipAction(clip).reset().play()
      }
      for (const t of [0.13, 0.42, 0.79]) {
        for (const { c, mixer, model, mesh } of both) {
          c.beforePose()
          mixer.setTime(clip.duration * t)
          c.afterPose()
          model.updateMatrixWorld(true)
          mesh.skeleton.update()
        }
        check(`${style.id} ${clip.name}`)
        poses++
      }
    }
  }
} finally {
  for (const { c, mixer, mesh, initial } of both) {
    mixer.stopAllAction()
    c.dispose()
    assert.equal(mesh.geometry, initial)
    for (const name of ['footPath', 'nailPath']) assert.equal(initial.attributes[name], undefined)
  }
}
console.log(
  'PASS',
  poses,
  'poses with unchanged feet, rig and original attributes across',
  animations.length,
  'clips.',
)
