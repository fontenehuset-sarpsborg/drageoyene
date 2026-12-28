// Swap wings on the complete Classic controller, including the four add-ons.
// Run the shared, more expensive animation and seam checks with --v2 as well.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { AnimationMixer, Vector3 } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { horns } from '../classic-horns/index.mjs'
import { manes } from '../classic-manes/index.mjs'
import { presets } from '../classic-muscles-v3/index.mjs'
import { ridges } from '../classic-ridges/index.mjs'
import { bindFinishedTips } from '../classic-tailtip-finish/material.mjs'
import { tips } from '../classic-tailtips/index.mjs'
import { identify } from '../dragon-creator-model/index.mjs'
import { wingIds } from './index.mjs'

const raw = Uint8Array.from(readFileSync(process.argv[2])).buffer
const profile = await identify(raw)
assert.equal(profile.id, 'adult-parts')
const { scene, animations } = await new GLTFLoader().parseAsync(raw, '')
const mesh = scene.getObjectByName('body'),
  original = mesh.geometry
const mixer = new AnimationMixer(scene),
  c = bindFinishedTips(mesh, profile)
const settings = () => [c.horns, c.mane, c.ridge, c.tip].map((p) => p.snapshot())
const v = new Vector3()
let count = 0,
  maxFaces = 0
try {
  for (const [i, horn] of horns.entries()) {
    c.horns.select(horn.id)
    c.ridge.select(ridges[(i + 4) % ridges.length].id)
    c.mane.select(manes[(i + 8) % manes.length].id)
    c.tip.select(tips[i].id)
    c.apply(Object.values(presets)[i % 3])
    const recipe = settings(),
      build = c.snapshot().requested
    const clip = animations[i % animations.length]
    mixer.stopAllAction()
    mixer.clipAction(clip).reset().play()
    for (const [j, id] of wingIds.entries()) {
      c.beforePose()
      c.selectWing(id)
      mixer.setTime(((j + 0.5) * clip.duration) / wingIds.length)
      c.afterPose()
      scene.updateMatrixWorld(true)
      mesh.skeleton.update()
      assert.equal(c.snapshot().wing, id)
      assert.deepEqual(c.snapshot().requested, build)
      assert.deepEqual(settings(), recipe)
      const g = mesh.geometry,
        n = g.attributes.position.count
      maxFaces = Math.max(maxFaces, g.index.count / 3)
      assert.ok(g.index.count <= 75000)
      for (const key of [
        'position',
        'normal',
        'skinWeight',
        'skinIndex',
        'uv',
        'fitFront',
        'fitRear',
        'hornPath',
      ])
        assert.equal(g.attributes[key].count, n)
      for (let k = 14007; k < n; k++) {
        assert.equal(g.attributes.hornPath.getW(k), 0)
        mesh.getVertexPosition(k, v)
        assert.ok(Number.isFinite(v.lengthSq()))
      }
      assert.equal(g.attributes.hornPath.getW(13995), 4)
      count++
    }
  }
  const saved = mesh.geometry
  assert.throws(() => c.selectWing('missing'), RangeError)
  assert.equal(mesh.geometry, saved)
} finally {
  mixer.stopAllAction()
  c.dispose()
}
assert.equal(mesh.geometry, original)
assert.equal(count, 144)
console.log('PASS', count, 'wing swaps with four other parts. Largest sample:', maxFaces, 'triangles.')
