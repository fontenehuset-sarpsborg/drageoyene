import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import type { Outcome } from '../apps/playground/combat.ts'
import { type Attack, createStrike, landAt, releaseAt, strikeAt } from '../apps/playground/strike.ts'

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
  function capture(attack: Attack, air: boolean, power: number, t: number, outcome?: Outcome) {
    const blink = strike.sample(attack, air, power, t, outcome)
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
    assert.ok(contact.x >= 1.4 && contact.x <= 1.7)
    assert.ok(Math.abs(root.rotation.y) < 0.00001)
    capture('wingBash', air, 1, strikeAt)
    assert.ok(root.rotation.y < -0.1 && root.rotation.y > -0.36)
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

test('defense and critical change only the follow-through and never the resting pose', () => {
  const { capture, root, strike } = fighter()
  for (const air of [false, true]) {
    for (const name of attacks) {
      for (const power of [0, 1]) {
        function body(t: number, outcome?: Outcome) {
          capture(name, air, power, t, outcome)
          return root.localToWorld(new T.Vector3(0, air ? 3.5 : 2, 0))
        }
        const contact = body(strikeAt)
        const hit = body(0.55)
        assert.ok(body(0.55, 'block').x < hit.x - 0.5)
        assert.ok(body(0.51, 'dodge').x > contact.x + 0.1)
        assert.ok(body(0.58, 'critical').y > body(0.58).y + 0.1)
        for (const outcome of ['hit', 'block', 'critical', 'dodge'] as const) {
          for (const t of [0, 0.29, strikeAt, 1]) {
            assert.deepEqual(capture(name, air, power, t, outcome), capture(name, air, power, t))
          }
          const pose = capture(name, air, power, 0.58, outcome)
          capture(name, !air, 1 - power, 0.22)
          assert.deepEqual(capture(name, air, power, 0.58, outcome), pose)
        }
      }
    }
  }
  strike.dispose()
})

test('ground dash settles with the legs after the feet stop travelling', () => {
  const { root, wing, strike } = fighter()
  strike.sample('dash', false, 1, landAt)
  assert.equal(root.position.length(), 0)
  assert.equal(root.quaternion.angleTo(new T.Quaternion()), 0)
  assert.equal(wing.position.x, 2)
  assert.ok(wing.position.y > 0.1)
  strike.sample('dash', false, 1, 0.999)
  assert.ok(wing.position.length() < 0.001)
  strike.dispose()
})

test('both moves release from the wind-up, leave space for the strike and stay in profile', () => {
  const { root, strike } = fighter()
  assert.ok(releaseAt > 0.24 && releaseAt < strikeAt - 0.08)
  for (const air of [false, true])
    for (const name of attacks)
      for (const power of [0, 0.5, 1]) {
        const center = (t: number, outcome?: Outcome) => {
          strike.sample(name, air, power, t, outcome)
          return root.localToWorld(new T.Vector3(0, air ? 3.5 : 2, 0))
        }
        const ready = center(releaseAt)
        const hit = center(strikeAt)
        assert.ok(hit.x >= 1.35 && hit.x <= 1.7)
        assert.ok(hit.x - ready.x > 0.9)
        assert.ok(center(0.38).x - ready.x > 0.55)
        for (const outcome of ['hit', 'block', 'critical', 'dodge'] as const)
          for (let frame = 0; frame <= 100; frame++) {
            const body = center(frame / 100, outcome)
            assert.ok(body.x < 2.2)
            assert.ok(Math.abs(root.rotation.y) < 0.4)
          }
      }
  strike.dispose()
})
