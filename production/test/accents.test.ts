import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import { type AccentFrame, createAccents } from '../apps/playground/accents.ts'

const idle: AccentFrame = { clip: 'idle', time: 0, proud: 0, playful: 0, nod: 0, call: 0 }
const degrees = Math.PI / 180

function rig() {
  const root = new T.Group()
  function bone(name: string, parent: T.Object3D) {
    const b = new T.Bone()
    b.name = name
    parent.add(b)
    return b
  }
  const neck = bone('neck1', root)
  const upper = bone('neck2', neck)
  const head = bone('head', upper)
  const jaw = bone('jaw', head)
  const wing = bone('wingarm.L', root)
  const tail = bone('tail4', root)
  const tip = bone('tail5', tail)
  return { root, neck, upper, head, jaw, wing, tail, tip }
}

test('model-space lift and dip survive turned actors and different bone axes', () => {
  const { root, neck, head } = rig()
  root.rotation.y = Math.PI
  neck.rotation.y = 1.2
  head.rotation.y = -1.2
  const layer = createAccents(root)
  function facing(frame: Partial<AccentFrame>) {
    layer.restore()
    layer.apply({ ...idle, ...frame })
    return new T.Vector3(1, 0, 0).applyQuaternion(head.getWorldQuaternion(new T.Quaternion()))
  }
  assert.ok(facing({ proud: 1 }).y > 0.1)
  assert.ok(facing({ playful: 1 }).z < -0.08)
  assert.ok(facing({ nod: 0.14 }).y > 0)
  assert.ok(facing({ nod: 0.38 }).y < -0.2)
  assert.ok(facing({ call: 0.42 }).y > 0.15)
})

test('the playful tail follows the turn, with the tip trailing the preceding joint', () => {
  const { root, tail, tip } = rig()
  const layer = createAccents(root)
  layer.apply({ ...idle, playful: 1, time: 0.7 / 2.4 })
  assert.ok(tail.quaternion.x > 0 && tip.quaternion.x < 0)
  layer.restore()
  layer.apply({ ...idle, playful: 1, time: 1.3 / 2.4 })
  assert.ok(tail.quaternion.x > 0 && tip.quaternion.x > 0)
})

test('both gestures meet the same pose at their endpoints, even with a style active', () => {
  const bones = rig()
  const layer = createAccents(bones.root)
  function snapshot(frame: Partial<AccentFrame>) {
    layer.restore()
    layer.apply({ ...idle, playful: 1, ...frame })
    return Object.values(bones).map((bone) => bone.quaternion.toArray())
  }
  assert.deepEqual(snapshot({ nod: 1 }), snapshot({}))
  assert.deepEqual(snapshot({ call: 1 }), snapshot({}))
})

test('restoring the actual mixer pose prevents drift on paused and unkeyed joints', () => {
  const { root, head, wing, tail } = rig()
  const layer = createAccents(root)
  const frame = { ...idle, playful: 1, call: 0.42 }
  const base = head.quaternion.clone().setFromEuler(new T.Euler(0.03, 0, -0.06))
  head.quaternion.copy(base)
  const originalTail = tail.quaternion.clone()
  const originalWing = wing.quaternion.clone()
  for (let i = 0; i < 1000; i++) {
    layer.apply(frame)
    assert.ok(head.quaternion.angleTo(base) > 0.05)
    assert.ok(tail.quaternion.angleTo(originalTail) > 0.01)
    assert.ok(wing.quaternion.equals(originalWing))
    layer.restore()
    assert.ok(head.quaternion.equals(base))
    assert.ok(tail.quaternion.equals(originalTail))
  }
  head.rotation.y = 0.21
  const next = head.quaternion.clone()
  layer.restore()
  assert.ok(head.quaternion.equals(next))
})

test('a call leaves space for an authored jaw movement and gives way at the bite impact', () => {
  const { root, jaw, head, neck } = rig()
  const layer = createAccents(root)
  const frame = { ...idle, clip: 'bite', proud: 1, call: 0.42 }
  jaw.rotation.z = -7 * degrees
  layer.apply(frame)
  assert.ok(jaw.rotation.z < -7 * degrees && jaw.rotation.z >= -16.01 * degrees)
  layer.restore()
  jaw.rotation.z = -19 * degrees
  const wide = jaw.quaternion.clone()
  layer.apply(frame)
  assert.ok(jaw.quaternion.equals(wide))
  layer.restore()
  jaw.rotation.z = 0
  neck.rotation.z = -20 * degrees
  const hit = neck.quaternion.clone()
  layer.apply(frame)
  assert.ok(neck.quaternion.equals(hit))
  assert.ok(head.quaternion.equals(new T.Quaternion()))
  assert.equal(jaw.rotation.z, 0)
})

test('unavailable joints disable only the gestures that need them', () => {
  const { root, head, jaw } = rig()
  jaw.removeFromParent()
  const layer = createAccents(root)
  assert.ok(layer.canNod && layer.canStyle && !layer.canCall)
  layer.apply({ ...idle, call: 0.42 })
  assert.ok(head.quaternion.equals(new T.Quaternion()))
  head.removeFromParent()
  const plain = createAccents(root)
  assert.ok(!plain.canNod && !plain.canStyle && !plain.canCall)
  plain.apply({ ...idle, proud: 1, nod: 0.38 })
  plain.restore()
})

test('fading a gesture leaves posture intact and eases the jaw back to the mixer', () => {
  const { root, head, jaw } = rig()
  const layer = createAccents(root)
  const pose = { ...idle, proud: 1 }
  layer.apply(pose)
  const raised = head.quaternion.clone()
  layer.restore()
  layer.apply({ ...pose, call: 0.42, gestureWeight: 0 })
  assert.ok(head.quaternion.equals(raised))
  assert.equal(jaw.rotation.z, 0)
  layer.restore()
  layer.apply({ ...pose, call: 0.42, gestureWeight: 0.5 })
  assert.ok(Math.abs(jaw.rotation.z / degrees + 8) < 0.01)
  layer.restore()
  layer.apply({ ...pose, nod: 0.38, gestureWeight: 0 })
  assert.ok(head.quaternion.equals(raised))
})
