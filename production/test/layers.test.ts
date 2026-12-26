import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import { type Actor, actor } from '../apps/playground/herd.ts'
import { createLayers, gestureSeconds } from '../apps/playground/layers.ts'

const names = ['idle', 'takeoff', 'hover', 'flight', 'glide', 'landing', 'walk', 'bite']
function fixture() {
  const scene = new T.Group()
  const head = new T.Bone(),
    jaw = new T.Bone(),
    paw = new T.Bone()
  head.name = 'head'
  jaw.name = 'jaw'
  paw.name = 'paw'
  head.add(jaw)
  const face = new T.Mesh()
  face.name = 'mask'
  // Deliberately put a foreign target between the named expression channels.
  face.morphTargetInfluences = [0.08, 0.25, 0, 0, 0]
  face.morphTargetDictionary = { CheekSmile: 0, other: 1, BrowLift_L: 2, BrowLift_R: 3, BrowFocus: 4 }
  scene.add(head, paw, face)
  const clips = names.map(
    (name) =>
      new T.AnimationClip(name, 1, [
        new T.VectorKeyframeTrack('paw.position', [0, 1], [0, 0, 0, 0, 1, 0]),
        new T.NumberKeyframeTrack(
          'mask.morphTargetInfluences',
          [0, 1],
          [0, 0.25, 0.5, 0, 0, 0.5, 0.25, 0.25, 0.5, 0],
        ),
      ]),
  )
  return {
    scene,
    clips,
    walkSpeed: 1,
    motions: names.map((name) => ({
      name,
      seconds: 1,
      loop: !['takeoff', 'landing', 'bite'].includes(name),
      ...(name === 'bite' ? { hitAt: 0.46 } : {}),
    })),
  }
}
function grab(a: Actor) {
  const face = a.root.getObjectByName('mask'),
    head = a.root.getObjectByName('head'),
    jaw = a.root.getObjectByName('jaw'),
    paw = a.root.getObjectByName('paw')
  assert.ok(face instanceof T.Mesh && head && jaw && paw && face.morphTargetInfluences)
  return { face: face.morphTargetInfluences, head, jaw, paw }
}
const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 0.00002, `${a} differs from ${b}`)
test('expressions use names and leave other targets and other actors alone', () => {
  const data = fixture(),
    a = actor(data),
    b = actor(data)
  for (const unit of [a, b]) unit.play('idle')
  const live = grab(a),
    base = grab(b)
  assert.notEqual(live.face, base.face)
  a.layers.set({ expression: 'smile', style: 'proud' })
  for (const unit of [a, b]) unit.update(1.3)
  near(live.face[0] ?? 0, 1)
  assert.equal(live.face[1], 0.25)
  near(base.face[0] ?? 0, 0.15)
  const before = live.head.quaternion.clone()
  assert.ok(before.angleTo(base.head.quaternion) > 0.01)
  a.layers.set({ expression: 'wonder' })
  a.update(1)
  b.update(1)
  near(live.face[3] ?? 0, 1)
  near(live.face[2] ?? 0, 0.07)
  assert.notDeepEqual(live.head.quaternion.toArray(), base.head.quaternion.toArray())
  a.layers.reset()
  assert.deepEqual(live.face, base.face)
  assert.deepEqual(live.head.quaternion.toArray(), base.head.quaternion.toArray())
  assert.equal(live.paw.position.y, base.paw.position.y)
  a.stop()
  b.stop()
})
test('the same call works on the ground, through lift, and during a flight loop without resetting a paw track', () => {
  for (const requested of ['idle', 'walk', 'flight', 'glide', 'hover']) {
    const d = fixture(),
      a = actor(d),
      b = actor(d)
    for (const u of [a, b]) {
      u.play(requested)
      u.update(0.76)
    }
    const l = grab(a),
      r = grab(b)
    assert.equal(a.layers.trigger('call'), true)
    for (let i = 0; i < 100; i++) {
      a.update(0.02)
      b.update(0.02)
      assert.equal(a.playing, b.playing)
      assert.equal(l.paw.position.y, r.paw.position.y)
      if (i === 32) {
        assert.ok(l.jaw.quaternion.angleTo(r.jaw.quaternion) > 0.2)
        assert.equal(a.layers.trigger('nod'), false)
      }
    }
    assert.equal(a.layers.gesture, undefined)
    assert.deepEqual(l.jaw.quaternion.toArray(), r.jaw.quaternion.toArray())
    assert.deepEqual(l.head.quaternion.toArray(), r.head.quaternion.toArray())
    a.stop()
    b.stop()
  }
})
test('gesture and style do not wait for a flight boundary or replace a pending landing', () => {
  const a = actor(fixture())
  a.play('hover')
  a.update(1.04)
  a.play('walk')
  a.layers.set({ style: 'playful', expression: 'focus' })
  assert.equal(a.layers.trigger('nod'), true)
  a.update(0.4)
  assert.equal(a.playing, 'hover')
  assert.ok(grab(a).head.quaternion.angleTo(new T.Quaternion()) > 0.05)
  a.update(1.65)
  assert.equal(a.playing, 'walk')
  assert.equal(a.layers.gesture, undefined)
  near(grab(a).face[4] ?? 0, 1)
  a.stop()
})
test('a bite takes the jaw immediately, releases gestures and delivers exactly one impact', () => {
  for (const queued of [false, true]) {
    const hits: string[] = []
    const a = actor(fixture(), false, (n) => hits.push(n))
    a.play(queued ? 'hover' : 'idle')
    a.update(queued ? 1.8 : 0.5)
    a.play('bite')
    if (queued) a.update(1.1)
    if (!queued) {
      a.play('idle')
      assert.ok(a.layers.trigger('call'))
      a.update(0.55)
      a.play('bite')
    } else {
      assert.equal(a.playing, 'landing')
      assert.ok(a.layers.trigger('call'))
      a.update(0.11)
    }
    assert.equal(a.playing, 'bite')
    assert.equal(a.layers.trigger('nod'), false)
    a.update(0.14)
    assert.equal(a.layers.gesture, undefined)
    assert.equal(a.layers.trigger('call'), false)
    a.update(0.33)
    assert.deepEqual(hits, ['bite'])
    a.update(1.2)
    assert.deepEqual(hits, ['bite'])
    assert.equal(a.playing, 'idle')
    assert.ok(a.layers.trigger('nod'))
    a.stop()
  }
})
test('without the required bones or facial channels the base keeps working', () => {
  const root = new T.Group(),
    mesh = new T.Mesh()
  mesh.morphTargetInfluences = [0.3]
  mesh.morphTargetDictionary = { CheekSmile: 0 }
  root.add(mesh)
  const { controls, restore, apply } = createLayers(root)
  assert.deepEqual(controls.capabilities, { expression: false, style: false, nod: false, call: false })
  assert.equal(controls.trigger('call'), false)
  assert.equal(controls.trigger('nod'), false)
  controls.set({ expression: 'focus', style: 'proud' })
  apply(0.5)
  restore()
  assert.deepEqual(mesh.morphTargetInfluences, [0.3])
})
test('constant tracks, scrubbed time and rapid changes never accumulate deltas', () => {
  const d = fixture(),
    a = actor(d),
    b = actor(d)
  for (const u of [a, b]) u.play('idle')
  const l = grab(a),
    r = grab(b)
  for (let i = 0; i < 500; i++) {
    if (i % 13 === 0)
      a.layers.set({
        style: i % 2 ? 'playful' : 'proud',
        expression: i % 2 ? 'wonder' : 'focus',
        strength: (i % 3) - 0.2,
      })
    if (i % 23 === 0) a.layers.trigger('nod')
    const dt = i % 4 === 0 ? 0 : 0.03
    a.update(dt)
    b.update(dt)
    assert.equal(l.paw.position.y, r.paw.position.y)
    assert.ok(l.face.every((w) => w >= 0 && w <= 1))
  }
  a.update(Number.NaN)
  a.update(-1)
  a.update(Number.POSITIVE_INFINITY)
  a.layers.reset()
  assert.deepEqual(l.face, r.face)
  assert.deepEqual(l.head.quaternion.toArray(), r.head.quaternion.toArray())
  a.layers.set({ expression: 'smile', strength: 0 })
  a.layers.set({ strength: Number.NaN })
  a.update(1.11)
  b.update(1.11)
  assert.deepEqual(l.face, r.face)
  a.stop()
  b.stop()
})
test('gesture durations and smoothing are consistent across frame rates', () => {
  for (const count of [1, 12, 120]) {
    const a = actor(fixture())
    a.play('idle')
    a.layers.set({ expression: 'smile', strength: 0.5 })
    a.layers.trigger('nod')
    for (let i = 0; i < count; i++) a.update(gestureSeconds.nod / count)
    assert.equal(a.layers.gesture, undefined)
    near(grab(a).face[0] ?? 0, 0.5375)
    a.stop()
  }
})

test('a frame crossing landing charges only time after contact to the bite release', () => {
  function throughLanding(steps: number, extra: number) {
    const a = actor(fixture())
    a.play('hover')
    a.update(1)
    a.play('bite')
    a.update(1)
    a.update(1 - 0.672)
    assert.equal(a.playing, 'landing')
    a.layers.trigger('call')
    a.update(0.672 - 0.13)
    for (let i = 0; i < steps; i++) a.update((0.13 + extra) / steps)
    assert.equal(a.playing, 'bite')
    const jaw = grab(a).jaw.quaternion.clone()
    a.stop()
    return jaw
  }
  for (const extra of [0, 0.035, 0.09]) {
    const large = throughLanding(1, extra),
      split = throughLanding(13, extra)
    assert.ok(large.angleTo(split) < 1e-6)
    assert.ok(large.angleTo(new T.Quaternion()) > 0.04)
  }
})

test('a first binding on a sparse clip cannot bake an active layer into the rest pose', () => {
  const data = fixture()
  data.clips = [
    new T.AnimationClip('idle', 2, []),
    new T.AnimationClip('walk', 2, [
      new T.QuaternionKeyframeTrack('head.quaternion', [0, 2], [0, 0, 0, 1, 0, 0, 0, 1]),
      new T.NumberKeyframeTrack(
        'mask.morphTargetInfluences',
        [0, 2],
        [0.3, 0.25, 0, 0, 0, 0.3, 0.25, 0, 0, 0],
      ),
    ]),
  ]
  const a = actor(data),
    b = actor(data),
    l = grab(a),
    r = grab(b)
  a.layers.set({ style: 'proud', expression: 'smile' })
  for (const u of [a, b]) {
    u.play('idle')
    u.update(1)
  }
  const posed = l.head.quaternion.clone()
  for (const u of [a, b]) u.play('walk')
  assert.deepEqual(l.head.quaternion.toArray(), posed.toArray())
  for (const u of [a, b]) {
    u.update(0.05)
    u.layers.reset()
    u.update(0.45)
    u.play('idle')
    u.update(2)
  }
  assert.deepEqual(l.face, r.face)
  assert.deepEqual(l.head.quaternion.toArray(), r.head.quaternion.toArray())
  a.stop()
  b.stop()
})
