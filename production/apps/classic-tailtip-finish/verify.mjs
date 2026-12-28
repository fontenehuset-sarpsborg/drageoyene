// Integration test against the private adult-parts model. Does not export it.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { AnimationMixer, Vector3 } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { horns } from '../classic-horns/index.mjs'
import { manes } from '../classic-manes/index.mjs'
import { ridges } from '../classic-ridges/index.mjs'
import { count, first, seam } from '../classic-tailtips/sculpt.mjs'
import { wingIds } from '../classic-wings/index.mjs'
import { identify } from '../dragon-creator-model/index.mjs'
import { styles } from './index.mjs'
import { bindFinishedTips } from './material.mjs'

const bytes = Uint8Array.from(readFileSync(process.argv[2])).buffer
const profile = await identify(bytes)
assert.equal(profile.id, 'adult-parts')
const { scene, animations } = await new GLTFLoader().parseAsync(bytes, '')
const mesh = scene.getObjectByName('body'),
  src = mesh.geometry
const mixer = new AnimationMixer(scene),
  c = bindFinishedTips(mesh, profile)
const rest = (i) => new Vector3().fromBufferAttribute(mesh.geometry.attributes.position, i)
const skinned = (i) => mesh.applyBoneTransform(i, rest(i))
const tip = (i) => (i >= first && i < first + count) || (i >= seam && i < seam + 12)
const pairs = []
for (let i = seam; i < seam + 12; i++) {
  const p = rest(i)
  const twin = Array.from({ length: first }, (_, k) => k).find((k) => p.equals(rest(k)))
  assert.notEqual(twin, undefined)
  pairs.push([i, twin])
}
const coordinates = () => mesh.geometry.attributes.hornPath.array.slice(first * 4, (first + count) * 4)
function validate() {
  const g = mesh.geometry,
    a = g.attributes.hornPath
  for (let i = 0; i < a.count; i++) {
    assert.equal(a.getW(i) === 4, tip(i))
    if (!tip(i)) continue
    for (const v of [a.getX(i), a.getY(i)]) assert.ok(v >= 0 && v <= 1)
  }
  for (let i = 0; i < g.index.count; i += 3) {
    const [a, b, c] = [0, 1, 2].map((j) => tip(g.index.getX(i + j)))
    if (a !== b || a !== c) throw new Error('Surface crosses a triangle')
  }
}
let poses = 0
try {
  for (const wing of wingIds) {
    c.selectWing(wing)
    for (const [i, s] of styles.entries()) {
      c.tip.select(s.id)
      for (const [length, width] of [
        [0, 0],
        [1, 1],
        [1, -1],
        [-1, 1],
        [-1, -1],
      ]) {
        c.tip.resize(length, width)
        c.ridge.select(i % 2 ? 'plates' : 'sail')
        c.ridge.resize(1, 1)
        const before = coordinates()
        c.ridge.select(ridges[(i + 1) % ridges.length].id)
        c.ridge.select(i % 2 ? 'plates' : 'sail')
        c.horns.select(horns[(poses + i) % horns.length].id)
        c.mane.select(manes[i % manes.length].id)
        assert.deepEqual(coordinates(), before)
        validate()
        for (const clip of animations) {
          c.beforePose()
          mixer.stopAllAction()
          mixer.clipAction(clip).reset().play()
          mixer.setTime(((0.389 * poses + 0.12) % 1) * clip.duration)
          c.afterPose()
          scene.updateMatrixWorld(true)
          mesh.skeleton.update()
          for (const [a, b] of pairs) assert.ok(skinned(a).distanceTo(skinned(b)) < 1e-5)
          assert.deepEqual(coordinates(), before)
          poses++
        }
      }
    }
  }
} finally {
  mixer.stopAllAction()
  c.dispose()
}
assert.equal(mesh.geometry, src)
assert.equal(poses, 1980)
assert.throws(() => c.tip.select('classic'))
console.log(
  'Verified',
  poses,
  'poses with fixed material coordinates and',
  poses * pairs.length,
  'socket checks.',
)
