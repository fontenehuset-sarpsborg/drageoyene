// Private file verification. Require exact parity with Classic B on the three builds.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { AnimationMixer } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { bindMantle, presets as old } from '../classic-mantle/index.mjs'
import { wingIds } from '../classic-wings/index.mjs'
import { identify } from '../dragon-creator-model/index.mjs'
import { bindShape, presets, regions } from './index.mjs'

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
const a = await instance(bindMantle),
  b = await instance(bindShape)
const attrs = (o) => o.mesh.geometry.attributes
const backup = attrs(b).position.array.slice()
let comparisons = 0
for (const wing of wingIds) {
  a.c.selectWing(wing)
  b.c.selectWing(wing)
  const { fitFront: f, fitRear: r, position: p } = attrs(b)
  assert.equal(p.count, f.count)
  assert.equal(p.count, r.count)
  for (let i = 0; i < f.count; i++)
    assert(Math.abs(f.getX(i) + f.getY(i) + f.getZ(i) + r.getX(i) + r.getY(i) + r.getZ(i) - 1) < 1e-6)
  for (const key of Object.keys(old)) {
    a.c.apply(old[key])
    b.c.apply(presets[key])
    assert.equal(b.c.snapshot().wing, wing)
    for (const [k] of a.animations.entries()) {
      for (const t of [0.125, 1 / 3, 0.732]) {
        a.pose(k, t)
        b.pose(k, t)
        for (const attr of ['position', 'normal', 'uv', 'skinIndex', 'skinWeight'])
          assert.deepEqual(attrs(a)[attr].array, attrs(b)[attr].array)
        assert.deepEqual(a.mesh.skeleton.boneMatrices, b.mesh.skeleton.boneMatrices)
        comparisons++
      }
    }
  }
  b.c.apply({ ...presets.balanced, flex: 0 })
  const fixed = []
  const { skinIndex: j, skinWeight: w } = attrs(b)
  for (let i = 0; i < 8050; i++) {
    let lock = 0,
      head = 0
    for (let k = 0; k < 4; k++) {
      const bone = b.mesh.skeleton.bones[j.getComponent(i, k)].name
      if (/^(hand|toes|jaw|tail|wing|mane)/.test(bone)) lock += w.getComponent(i, k)
      if (bone === 'head') head += w.getComponent(i, k)
    }
    if (p.getY(i) <= 0.52 || lock >= 0.14 || head >= 0.65) fixed.push(i)
  }
  const rest = p.array.slice(),
    normal = attrs(b).normal.array.slice()
  for (const region of regions) {
    const shifts = []
    for (const side of [-1, 1]) {
      b.c.apply({ [region]: side })
      const delta = p.array.map((x, i) => x - rest[i])
      assert.deepEqual(p.array.subarray(3 * 8050), rest.subarray(3 * 8050))
      // Only compare with the fixed region where the bind pose is locked.
      // The surrounding skin at low wing weight already flexes in version 2.
      for (const id of fixed)
        assert.deepEqual(p.array.subarray(id * 3, id * 3 + 3), rest.subarray(id * 3, id * 3 + 3))
      const { chest, shoulders, forearms, thighs, flex } = b.c.snapshot().values
      a.c.apply({ chest, shoulders, forearms, thighs, flex })
      const referenceB = attrs(a).position.array
      for (const id of [4272, 4210, 4506, 4287, 4315, 2845, 2793, 2624, 2907])
        assert.deepEqual(p.array.subarray(id * 3, id * 3 + 3), referenceB.subarray(id * 3, id * 3 + 3))
      const max = delta.reduce((m, x) => Math.max(m, Math.abs(x)), 0)
      assert(max > 0.025, region)
      shifts.push(max)
    }
    if (wing === 'classic') console.log(region, shifts.map((s) => s.toFixed(4)).join(' / '))
    b.c.apply({ [region]: 0 })
    assert.deepEqual(p.array, rest)
    assert.deepEqual(attrs(b).normal.array, normal)
  }
  const mixed = { chest: 1, shoulders: -1, neck: 1, back: -1, forearms: 1, thighs: -1, flex: 0.75 }
  b.c.apply(mixed)
  const reference = p.array.slice(),
    snapshot = b.c.snapshot()
  for (let n = 0; n < 25; n++) {
    b.c.apply(presets.heavy)
    b.c.apply(mixed)
    b.c.beforePose()
    b.c.afterPose()
  }
  assert.throws(() => b.c.selectWing('missing'))
  assert.throws(() => b.c.apply({ chest: 0, neck: NaN }))
  assert.deepEqual(snapshot, b.c.snapshot())
  assert.deepEqual(reference, p.array)
}
for (const o of [a, b]) {
  o.c.dispose()
  assert.equal(o.mesh.geometry, o.rest)
  assert.deepEqual(o.rest.attributes.position.array, backup)
  assert.equal(o.rest.attributes.fitFront, undefined)
}
assert.throws(() => b.c.apply({}))
console.log('PASS', comparisons, 'Classic B comparisons, six independent controls and reversible wing swaps')
