// Local CPU checks. Requires the original verified model. No textures or network.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { AnimationMixer, LoopOnce, Vector3 } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { bindWings, wingIds } from '../classic-wings/index.mjs'
import { identify } from '../dragon-creator-model/index.mjs'
import { bindMuscles, presets } from './index.mjs'

assert(process.argv[2], 'Usage: node verify.mjs <adult-parts.glb>')
const bytes = readFileSync(process.argv[2])
const profile = await identify(bytes)
assert.equal(profile.id, 'adult-parts')
const { scene, animations } = await new GLTFLoader().parseAsync(Uint8Array.from(bytes).buffer, '')
const mesh = scene.getObjectByName('body')
const { geometry: original, skeleton, morphTargetInfluences: face } = mesh
const { position: p, skinIndex: j, skinWeight: w } = original.attributes
const mixer = new AnimationMixer(scene)
assert.equal(animations.length, 11)
assert.equal(face.length, 4)
assert.throws(() => bindMuscles(mesh, {}))
const existing = bindWings(mesh, profile)
assert.throws(() => bindMuscles(mesh, profile), /already bound/i)
existing.select('sail')
existing.dispose()
assert.equal(mesh.geometry, original)
const ctrl = bindMuscles(mesh, profile)
const neutral = { ...presets.balanced, flex: 0 }
const initial = ctrl.snapshot()
for (const patch of [
  { unknown: 0 },
  { chest: 0.7, thighs: NaN },
  { shoulders: Infinity },
  { flex: -0.1 },
  { forearms: 1.01 },
]) {
  assert.throws(() => ctrl.apply(patch))
  assert.deepEqual(ctrl.snapshot(), initial)
}
assert.throws(() => ctrl.selectWing('other'))
assert.deepEqual(ctrl.snapshot(), initial)

// Feet, face, wing sockets, tail and attached parts. Check both sides of UV seams.
const fixed = []
const names = skeleton.bones.map((b) => b.name)
for (let i = 0; i < p.count; i++) {
  let weight = 0
  for (let c = 0; c < 4; c++)
    if (/^(hand|toes|head|jaw|tail|wing|mane)/.test(names[j.getComponent(i, c)]))
      weight += w.getComponent(i, c)
  if (i >= 8050 || p.getY(i) <= 0.52 || weight >= 0.14) fixed.push(3 * i)
}
function copy() {
  const { position, normal } = mesh.geometry.attributes
  return [position.array.slice(), normal.array.slice()]
}
function matches([points, normals]) {
  assert.deepEqual(mesh.geometry.attributes.position.array, points)
  assert.deepEqual(mesh.geometry.attributes.normal.array, normals)
}
function protectedPoints([points, normals]) {
  const { position, normal } = mesh.geometry.attributes
  for (const i of fixed)
    for (let k = i; k < i + 3; k++) {
      if (
        !(Math.abs(position.array[k] - points[k]) <= 1e-6 && Math.abs(normal.array[k] - normals[k]) <= 1e-6)
      )
        assert.fail(`Protected point moved or changed shading: ${i / 3}`)
    }
}

// Each isolated slider must move its own region most and leave neutral recoverable.
ctrl.apply(neutral)
const rest = copy()
assert.deepEqual(rest[0], p.array)
for (const [key, bone] of Object.entries({
  chest: 'chest',
  shoulders: 'upperarm',
  forearms: 'forearm',
  thighs: 'thigh',
})) {
  ctrl.apply({ [key]: 1 })
  protectedPoints(rest)
  const q = mesh.geometry.attributes.position
  let peak = 0,
    at = -1
  for (let i = 0; i < p.count; i++) {
    const d = Math.hypot(q.getX(i) - p.getX(i), q.getY(i) - p.getY(i), q.getZ(i) - p.getZ(i))
    if (d > peak) {
      peak = d
      at = i
    }
  }
  // A vertex near the knee can follow thigh and shin almost equally.
  const dominant = Array.from({ length: 4 }, (_, c) => ({
    name: names[j.getComponent(at, c)],
    weight: w.getComponent(at, c),
  }))
  const maxWeight = Math.max(...dominant.map((v) => v.weight))
  assert(
    peak > 0.01 && dominant.some((v) => v.name.startsWith(bone) && v.weight >= maxWeight - 0.01),
    `Unexpected response to ${key}`,
  )
  ctrl.apply(neutral)
  matches(rest)
}

let poses = 0
function pose(action, t) {
  ctrl.beforePose()
  action.paused = false
  mixer.setTime(t * action.getClip().duration)
  const expected = face.slice()
  ctrl.afterPose()
  assert.equal(mesh.skeleton, skeleton)
  assert.equal(mesh.morphTargetInfluences, face)
  assert.deepEqual(face, expected)
  const levels = ctrl.levels()
  assert.equal(levels.length, 7)
  assert(levels.every((v) => v >= 0 && v <= 1))
  poses++
  return levels
}
function join(a, b) {
  assert(
    a.every((v, i) => Math.abs(v - b[i]) < 1e-5),
    'Signal jump at clip seam',
  )
}
for (const wing of wingIds) {
  ctrl.apply(neutral)
  ctrl.selectWing(wing)
  const base = copy()
  assert.equal(ctrl.snapshot().wing, wing)
  for (const key of ['skinIndex', 'skinWeight']) {
    const a = original.attributes[key].array
    assert.deepEqual(mesh.geometry.attributes[key].array.subarray(0, a.length), a)
  }
  for (const key of ['position', 'normal']) {
    const targets = original.morphAttributes[key]
    assert.equal(mesh.geometry.morphAttributes[key].length, targets.length)
    for (const [i, t] of targets.entries()) {
      assert.deepEqual(mesh.geometry.morphAttributes[key][i].array.subarray(0, t.array.length), t.array)
    }
  }
  const ends = {}
  for (const clip of animations) {
    const action = mixer.clipAction(clip).setLoop(LoopOnce, 1)
    action.clampWhenFinished = true
    action.reset().play()
    ctrl.apply(presets.heavy)
    const levels = []
    for (let t = 0; t <= 24; t++) {
      levels.push(pose(action, t / 24))
      protectedPoints(base)
    }
    ends[clip.name] = [levels[0], levels.at(-1)]
    if (clip.name === 'walk') {
      for (const k of [1, 3, 5])
        assert(
          levels.some((s) => Math.abs(s[k] - s[k + 1]) > 0.1),
          'Missing left/right variation',
        )
      ctrl.apply(neutral)
      pose(action, 0.5)
      matches(base)
      ctrl.apply({ flex: 1 })
      assert.notDeepEqual(mesh.geometry.attributes.position.array, base[0])
      ctrl.apply({ flex: 0 })
      matches(base)
    }
    ctrl.apply(presets.agile)
    protectedPoints(base)
    const before = pose(action, 0.375),
      shape = copy()
    pose(action, 0.125)
    assert.deepEqual(pose(action, 0.375), before)
    matches(shape)
    protectedPoints(base)
    ctrl.beforePose()
    action.stop()
  }
  for (const [name, [start, end]] of Object.entries(ends)) {
    if (!['takeoff', 'landing'].includes(name)) join(start, end)
  }
  for (const name of ['hover', 'flight', 'glide']) {
    join(ends.takeoff[1], ends[name][0])
    join(ends[name][1], ends.landing[0])
  }
  join(ends.idle[1], ends.takeoff[0])
  join(ends.landing[1], ends.idle[0])
  ctrl.apply(neutral)
  matches(base)
}
ctrl.selectWing('classic')
matches(rest)

// Stress the chest crease where opposing controls used to turn a face
// through the surface. Compare in the actual walking pose after skinning.
const walk = mixer
  .clipAction(animations.find((c) => c.name === 'walk'))
  .reset()
  .play()
const fold = [
  [6361, 6208, 6237],
  [5313, 5654, 5417],
]
function area([i, j, k]) {
  const point = (id) => mesh.getVertexPosition(id, new Vector3())
  const a = point(i)
  return point(j).sub(a).cross(point(k).sub(a))
}
for (const t of [1 / 12, 0.25]) {
  ctrl.beforePose()
  mixer.setTime(walk.getClip().duration * t)
  ctrl.afterPose()
  scene.updateMatrixWorld(true)
  skeleton.update()
  const reference = fold.map(area)
  for (const chest of [-1, 0, 1])
    for (const shoulders of [-1, 0, 1])
      for (const forearms of [-1, 1]) {
        ctrl.apply({ chest, shoulders, forearms, flex: 1 })
        for (const [k, face] of fold.entries()) {
          const n = area(face)
          assert(
            n.dot(reference[k]) > 0 && n.length() > 0.15 * reference[k].length(),
            'Collapsed chest crease',
          )
        }
      }
  ctrl.apply(neutral)
}
ctrl.beforePose()
walk.stop()
ctrl.dispose()
assert.equal(mesh.geometry, original)
console.log(
  'PASS',
  wingIds.length,
  'wing pairs,',
  animations.length,
  'clips,',
  poses,
  'poses,',
  fixed.length,
  'protected points',
)
