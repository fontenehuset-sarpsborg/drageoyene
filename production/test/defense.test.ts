import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import { createReaction } from '../apps/playground/reaction.ts'

function receiver() {
  const root = new T.Group()
  function joint(name: string, parent: T.Object3D) {
    const bone = new T.Bone()
    bone.name = name
    parent.add(bone)
    return bone
  }
  const body = joint('body', root)
  const neck = joint('neck2', joint('neck1', body))
  const head = joint('head', neck)
  const paw = joint('handL', joint('forearmL', joint('upperarmL', body)))
  const tip = joint('tail5', joint('tail4', body))
  const face = new T.Mesh()
  face.morphTargetDictionary = { BrowFocus: 0 }
  const brow = [0]
  face.morphTargetInfluences = brow
  head.add(face)
  function loop(name: string, duration: number, height: number) {
    return new T.AnimationClip(name, duration, [
      new T.NumberKeyframeTrack(
        'body.position[y]',
        [0, duration / 2, duration],
        [height, height + 0.25, height],
      ),
    ])
  }
  const reaction = createReaction(root, [
    loop('idle', 6, 0),
    loop('hover', 1.6, 1.4),
    new T.AnimationClip('takeoff', 1, [
      new T.NumberKeyframeTrack('body.position[y]', [0, 0.3, 1], [0, 0, 2]),
    ]),
  ])
  function pose() {
    root.updateMatrixWorld(true)
    return [root, body, neck, head, paw, tip].flatMap((b) => b.matrixWorld.toArray()).concat(brow)
  }
  return { reaction, pose, root, head, neck, paw, brow }
}

test('dodge clears the strike ahead of time, block braces and recoils without a ground slide', () => {
  const { reaction, root, head, neck, paw, brow } = receiver()
  for (const air of [false, true]) {
    reaction.defend('dodge', air, -0.055)
    assert.ok(root.position.x < -0.18)
    const dodge = reaction.defend('dodge', air, 0)
    assert.ok(root.position.x < -0.5)
    assert.ok(Math.abs(root.rotation.x) > 0.08)
    const block = reaction.defend('block', air, 0)
    assert.ok(head.quaternion.z < 0 && (brow[0] ?? 0) > 0.5)
    const initial = neck.quaternion.z
    const reach = paw.getWorldQuaternion(new T.Quaternion()).z
    const recoil = reaction.defend('block', air, 0.09)
    assert.ok(neck.quaternion.z > initial)
    assert.ok(dodge < block && block < recoil && recoil <= 1)
    if (air) {
      assert.ok(root.position.x < -0.1)
      assert.ok(paw.getWorldQuaternion(new T.Quaternion()).z < reach)
    } else {
      assert.equal(reach, 0)
      assert.equal(root.position.length(), 0)
    }
  }
  reaction.dispose()
})

test('defense scrubs in both directions and rejoins each moving loop on its original clock', () => {
  const { reaction, pose } = receiver()
  for (const air of [false, true])
    for (const mode of ['block', 'dodge'] as const) {
      const sample = (seconds: number) => [reaction.defend(mode, air, seconds), ...pose()]
      const times = [-0.79, -0.48, -0.3, -0.075, 0, 0.09, 0.31, 0.6, 0.92, 1.8]
      const frames = times.map((t) => [t, sample(t)] as const)
      for (const [t, frame] of frames.reverse()) {
        reaction.sample(!air, 1, true, 0.9)
        assert.deepEqual(sample(t), frame)
        if (t <= -0.48 || t >= 0.92) {
          reaction.rest(air, T.MathUtils.euclideanModulo(t / (air ? 1.6 : 6), 1))
          assert.deepEqual([0, ...pose()], frame)
        }
      }
    }
  reaction.dispose()
})
