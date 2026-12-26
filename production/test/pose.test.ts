import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import { createSampler } from '../apps/playground/pose.ts'

function rig() {
  const root = new T.Group()
  const bone = new T.Bone()
  bone.name = 'head'
  bone.position.set(1, 1, 1)
  const face = new T.Mesh()
  face.name = 'face'
  face.morphTargetInfluences = [0.5]
  root.add(face, bone)
  const takeoff = new T.AnimationClip('takeoff', 2, [
    new T.VectorKeyframeTrack('head.position', [0, 2], [1, 1, 1, 1, 5, 1]),
    new T.NumberKeyframeTrack('face.morphTargetInfluences', [0, 2], [0, 1]),
  ])
  const idle = new T.AnimationClip('idle', 5, [
    new T.VectorKeyframeTrack('head.position', [0, 5], [1, 2, 1, 1, 2, 1]),
  ])
  const sampler = createSampler(root, [takeoff, idle])
  return { sampler, bone, face }
}

test('a seek blends normalized phases across different durations and retains the exact last pose', () => {
  const { sampler, bone, face } = rig()
  sampler.pose('takeoff', 1)
  assert.equal(bone.position.y, 5)
  assert.equal(face.morphTargetInfluences?.[0], 1)
  sampler.pose('idle', 0, 'takeoff', 0.5, 0.25)
  assert.equal(bone.position.y, 2.25)
  sampler.pose('idle', 0, 'takeoff', 0.25, 1)
  assert.equal(bone.position.y, 2)
  assert.equal(face.morphTargetInfluences?.[0], 0.25)
  sampler.pose('takeoff', 1)
  assert.equal(bone.position.y, 5)
  sampler.dispose()
  assert.equal(bone.position.y, 1)
})

test('unkeyed channels are restored even after a turn and a facial change on a sparse track', () => {
  const { sampler, bone, face } = rig()
  sampler.pose('idle', 0)
  bone.rotateZ(1.2)
  if (face.morphTargetInfluences) face.morphTargetInfluences[0] = 0.9
  sampler.pose('idle', 0.88)
  assert.equal(bone.quaternion.angleTo(new T.Quaternion()), 0)
  assert.deepEqual(face.morphTargetInfluences, [0.5])
  assert.throws(() => sampler.pose('missing', 0), /missing/i)
  sampler.dispose()
})
