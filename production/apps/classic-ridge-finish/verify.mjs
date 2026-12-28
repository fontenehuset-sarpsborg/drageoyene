// Run locally with the matching private adult Classic. No asset is bundled.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { AnimationMixer } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { horns } from '../classic-horns/index.mjs'
import { manes } from '../classic-manes/index.mjs'
import { wingIds } from '../classic-wings/index.mjs'
import { identify } from '../dragon-creator-model/index.mjs'
import { styles } from './index.mjs'
import { bindFinishedRidges } from './material.mjs'

const raw = Uint8Array.from(readFileSync(process.argv[2])).buffer
const profile = await identify(raw)
assert.equal(profile.id, 'adult-parts')
const { scene, animations } = await new GLTFLoader().parseAsync(raw, '')
const mesh = scene.getObjectByName('body'),
  original = mesh.geometry
const mixer = new AnimationMixer(scene),
  c = bindFinishedRidges(mesh, profile)
const lo = 12203,
  hi = 13995
const band = () => mesh.geometry.attributes.hornPath.array.subarray(lo * 4, hi * 4)
const reference = band().slice()
let count = 0
try {
  // Each plate uses split vertices. They must agree at each shared corner.
  const { position, hornPath } = mesh.geometry.attributes
  for (let j = lo; j < hi; j += 128) {
    const corners = new Map()
    for (let i = j; i < j + 128; i++) {
      const key = [position.getX(i), position.getY(i), position.getZ(i)].join(',')
      const uv = hornPath.array.subarray(i * 4, i * 4 + 4)
      assert.ok(uv.every(Number.isFinite))
      if (corners.has(key)) assert.deepEqual(uv, corners.get(key))
      corners.set(key, uv)
    }
    assert.equal(corners.size, 33)
  }
  for (const wing of wingIds) {
    c.selectWing(wing)
    for (const [i, s] of styles.entries()) {
      c.ridge.select(s.id)
      c.ridge.resize(Math.sin(i), Math.cos(i))
      for (const [j, horn] of horns.entries()) {
        c.horns.select(horn.id)
        c.mane.select(manes[(i + j) % manes.length].id)
        const clip = animations[count % animations.length]
        c.beforePose()
        mixer.stopAllAction()
        mixer.clipAction(clip).reset().play()
        mixer.setTime(((count * 0.137) % 1) * clip.duration)
        c.afterPose()
        scene.updateMatrixWorld(true)
        mesh.skeleton.update()
        assert.deepEqual(band(), reference)
        const path = mesh.geometry.attributes.hornPath
        assert.equal(path.count, mesh.geometry.attributes.position.count)
        for (const k of mesh.geometry.index.array) {
          const tag = k < 8795 || k >= hi ? 0 : k < 10547 ? 1 : k < lo ? 2 : 3
          assert.equal(path.getW(k), tag)
        }
        count++
      }
    }
  }
} finally {
  mixer.stopAllAction()
  c.dispose()
}
assert.equal(count, 432)
assert.equal(mesh.geometry, original)
console.log('Verified', count, 'part combinations, shared corners and disposal.')
