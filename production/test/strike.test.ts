import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import { type Attack, createStrike, strikeAt } from '../apps/playground/strike.ts'

const attacks: Attack[] = ['dash', 'wingBash']

function fighter() {
  const root = new T.Group()
  const wing = new T.Bone()
  wing.name = 'wing'
  const face = new T.Mesh()
  face.name = 'face'
  face.morphTargetInfluences = [0, 0.17]
  face.morphTargetDictionary = { BrowFocus: 0, other: 1 }
  root.add(wing, face)
  const clips = ['idle', 'hover', 'takeoff', 'landing', 'bite', 'flight'].map(
    (name, i) =>
      new T.AnimationClip(name, 1, [new T.VectorKeyframeTrack('wing.position', [0, 1], [i, 0, 0, i, 1, 0])]),
  )
  const strike = createStrike(root, clips)
  function capture(attack: Attack, air: boolean, power: number, t: number) {
    const blink = strike.sample(attack, air, power, t)
    assert.ok(blink >= 0 && blink <= 1)
    assert.equal(face.morphTargetInfluences?.[1], 0.17)
    return [
      ...root.position.toArray(),
      ...root.quaternion.toArray(),
      ...wing.position.toArray(),
      ...face.morphTargetInfluences,
      blink,
    ]
  }
  return { root, wing, face, strike, capture }
}

test('both moves return exactly to the originating pose and can be sampled out of order', () => {
  const { capture, root, wing, strike } = fighter()
  for (const air of [true, false]) {
    for (const name of attacks) {
      const start = capture(name, air, 0, 0)
      assert.equal(wing.position.x, Number(air))
      assert.equal(wing.position.y, 0)
      const hit = capture(name, air, 1, strikeAt)
      capture('wingBash', !air, 0.1, 0.27)
      assert.deepEqual(capture(name, air, 1, strikeAt), hit)
      assert.deepEqual(capture(name, air, 1, 1), start)
      assert.equal(root.position.length(), 0)
    }
  }
  strike.dispose()
})

test('power changes the preparation and follow-through, without moving the dash contact point', () => {
  const { capture, root, strike } = fighter()
  assert.equal(strikeAt, 0.44)
  for (const air of [true, false]) {
    for (const name of attacks) {
      for (const t of [0.29, 0.63]) {
        capture(name, air, 0, t)
        const [pos, q] = [root.position.clone(), root.quaternion.clone()]
        capture(name, air, 1, t)
        assert.ok(pos.distanceTo(root.position) + q.angleTo(root.quaternion) > 0.1)
      }
    }
    capture('dash', air, 0, strikeAt)
    const contact = root.position.clone()
    capture('dash', air, 1, strikeAt)
    assert.ok(contact.distanceTo(root.position) < 0.00001)
    assert.ok(contact.x > 2.5)
    assert.ok(Math.abs(root.rotation.y) < 0.00001)
    capture('wingBash', air, 1, strikeAt)
    assert.ok(root.rotation.y < -1)
  }
  strike.dispose()
})

test('continuous sampling never carries an invalid level or phase into the skeleton', () => {
  const { capture, strike } = fighter()
  for (const name of attacks) {
    assert.deepEqual(capture(name, true, -3, -1), capture(name, true, 0, 0))
    assert.deepEqual(capture(name, true, 9, 0.6), capture(name, true, 1, 0.6))
    assert.deepEqual(capture(name, false, Number.NaN, Infinity), capture(name, false, 0, 0))
  }
  strike.dispose()
})

test('a visible swing uses a different wing beat in each stance and releases facial focus on rest', () => {
  const { capture, root, face, wing, strike } = fighter()
  for (const air of [false, true]) {
    let priorTurn = 0
    for (const power of [0, 0.25, 0.5, 0.75, 1]) {
      capture('wingBash', air, power, 0.285)
      assert.ok(root.rotation.y > 0)
      const lifted = wing.position.y
      capture('wingBash', air, power, strikeAt)
      assert.ok(wing.position.y > lifted)
      assert.ok(air ? wing.position.x === 1 : wing.position.x > 2)
      assert.ok(-root.rotation.y > priorTurn)
      priorTurn = -root.rotation.y
      assert.ok((face.morphTargetInfluences?.[0] ?? 0) >= 0.55)
      strike.rest(air, 0.375)
      assert.equal(root.position.length(), 0)
      assert.equal(root.quaternion.angleTo(new T.Quaternion()), 0)
      assert.deepEqual(wing.position.toArray(), [Number(air), 0.375, 0])
      assert.deepEqual(face.morphTargetInfluences, [0, 0.17])
    }
  }
  strike.dispose()
})

test('Dash uses the forward flight track in midair and the bite on the ground', () => {
  const { wing, strike } = fighter()
  strike.sample('dash', true, 0.8, strikeAt)
  assert.equal(wing.position.x, 5)
  assert.equal(wing.position.y, 0.5)
  strike.sample('dash', false, 0.8, strikeAt)
  assert.equal(wing.position.x, 4)
  strike.dispose()
})
