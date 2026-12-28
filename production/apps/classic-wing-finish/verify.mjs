// Run locally with the private, unmodified Adult Classic. Compare against
// the preceding wing library at identical times instead of a stored preview.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { AnimationMixer, Vector3 } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { clone } from 'three/addons/utils/SkeletonUtils.js'
import { presets } from '../classic-muscles-v3/index.mjs'
import { bindFinishedTips } from '../classic-tailtip-finish/material.mjs'
import { wings } from '../classic-wings-v2/index.mjs'
import { identify } from '../dragon-creator-model/index.mjs'
import { bindFinishedWings } from './material.mjs'

const raw = Uint8Array.from(readFileSync(process.argv[2])).buffer
const profile = await identify(raw)
assert.equal(profile.id, 'adult-parts')
const { scene, animations } = await new GLTFLoader().parseAsync(raw, '')
const other = clone(scene)
const mesh = scene.getObjectByName('body'),
  reference = other.getObjectByName('body')
const original = mesh.geometry
const c = bindFinishedWings(mesh, profile),
  previous = bindFinishedTips(reference, profile)
const base = c.dimensions
const rigs = [
  [scene, new AnimationMixer(scene), c],
  [other, new AnimationMixer(other), previous],
]
const pos = new Vector3()
let samples = 0
function identical(label) {
  const g = mesh.geometry,
    b = reference.geometry
  assert.deepEqual(g.index.array, b.index.array, label)
  for (const [k, a] of Object.entries(b.attributes)) {
    assert.ok(
      Buffer.from(a.array.buffer, a.array.byteOffset, a.array.byteLength).equals(
        Buffer.from(
          g.attributes[k].array.buffer,
          g.attributes[k].array.byteOffset,
          g.attributes[k].array.byteLength,
        ),
      ),
      `${label} ${k}`,
    )
  }
  assert.deepEqual(mesh.skeleton.boneMatrices, reference.skeleton.boneMatrices, label)
}
try {
  assert.throws(() => bindFinishedWings(mesh, profile))
  for (const bad of [
    { width: 1.1 },
    { length: NaN },
    { wingSpan: 2 },
    { wingFold: -2 },
    { length: 1, bad: 0 },
  ])
    assert.throws(() => c.fitWing(bad), RangeError)
  assert.deepEqual(c.dimensions, base)
  for (const [n, { id }] of wings.entries()) {
    for (const [, , control] of rigs) {
      control.selectWing(id)
      control.apply(Object.values(presets)[n % 3])
    }
    const path = mesh.geometry.attributes.wingPath
    const rest = path.array.slice()
    let hits = 0
    for (let i = 0; i < path.count; i++) {
      if (!path.getW(i)) continue
      assert.ok(path.getX(i) >= 0 && path.getX(i) <= 1 && path.getY(i) >= 0 && path.getY(i) <= 1)
      hits++
    }
    assert.ok(hits > 1000)
    for (const clip of animations) {
      for (const [, mixer] of rigs) {
        mixer.stopAllAction()
        mixer.clipAction(clip).reset().play()
      }
      for (const t of [0.13, 0.42, 0.79]) {
        for (const [root, mixer, control] of rigs) {
          control.beforePose()
          mixer.setTime(t * clip.duration)
          control.afterPose()
          root.updateMatrixWorld(true)
          root.getObjectByName('body').skeleton.update()
        }
        identical(`${id} ${clip.name}`)
        assert.deepEqual(path.array, rest)
        samples++
      }
    }
    for (const dir of [-1, 1]) {
      c.fitWing({ length: dir, width: -dir, wingSpan: dir, wingFold: -dir })
      c.beforePose()
      c.afterPose()
      scene.updateMatrixWorld(true)
      for (let i = 0; i < path.count; i++)
        if (path.getW(i)) {
          mesh.getVertexPosition(i, pos)
          assert.ok(Number.isFinite(pos.lengthSq()))
        }
      assert.deepEqual(path.array, rest)
      c.beforePose()
      c.fitWing(base)
      c.afterPose()
      scene.updateMatrixWorld(true)
      mesh.skeleton.update()
      identical(`${id} reset`)
    }
  }
  c.fitWing({ length: -0.42, width: 0.3, wingSpan: 0.2 })
  for (const { id } of wings) {
    c.selectWing(id)
    assert.equal(c.dimensions.width, 0.3)
    assert.equal(c.snapshot().wing, id)
  }
  assert.throws(() => c.selectWing('unknown'), RangeError)
} finally {
  for (const [, mixer, control] of rigs) {
    mixer.stopAllAction()
    control.dispose()
  }
}
assert.equal(mesh.geometry, original)
assert.equal(original.attributes.wingPath, undefined)
assert.throws(() => c.fitWing({ width: 1 }))
console.log(
  'PASS',
  samples,
  'poses with unchanged geometry and rig,',
  wings.length,
  'pairs,',
  animations.length,
  'clips.',
)
