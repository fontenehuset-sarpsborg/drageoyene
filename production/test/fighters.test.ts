import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import { type CombatSettings, combatFrame } from '../apps/playground/combat.ts'
import { createFighters } from '../apps/playground/fighters.ts'

function scene() {
  const units = [new T.Group(), new T.Group()] as const
  for (const root of units) {
    const jaw = new T.Bone()
    jaw.name = 'jaw'
    root.add(jaw)
  }
  const clips = ['idle', 'hover', 'bite', 'takeoff', 'landing', 'flight'].map(
    (name, i) =>
      new T.AnimationClip(name, i === 0 ? 6 : 1.6, [
        new T.VectorKeyframeTrack('jaw.position', [0, 0.8, 1.6], [i, 0, 0, i, 1, 0, i, 0, 0]),
      ]),
  )
  const actors = createFighters(...units, clips)
  return (settings: CombatSettings, seconds = 10, extra = 0) => {
    const f = combatFrame(settings, seconds)
    actors.pose(f, extra)
    return units.map((root, i) => {
      const face = i === 0 ? actors.left : actors.right
      const jaw = root.getObjectByName('jaw')
      assert.ok(jaw)
      return [
        ...root.position.toArray(),
        ...root.quaternion.toArray(),
        ...jaw.position.toArray(),
        ...jaw.quaternion.toArray(),
        ...face.look.value.toArray(),
        face.blink.value,
      ]
    })
  }
}
const base: CombatSettings = { attack: 'dash', air: true, level: 50, damage: 34, health: 100 }
test('rest adds life only after a surviving take, with reversible gaze, blink and posture', () => {
  const pose = scene()
  for (const air of [true, false]) {
    for (const outcome of ['hit', 'critical', 'block', 'dodge'] as const) {
      const settings = { ...base, air, outcome }
      const { hitAt, duration } = combatFrame(settings, 0)
      const at = pose(settings, hitAt)
      const end = pose(settings, duration)
      const idle = pose(settings, duration, 0.36)
      for (let i = 0; i < 2; i++) assert.notDeepEqual(end[i], idle[i])
      assert.deepEqual(pose(settings, hitAt, 2), at)
      assert.deepEqual(pose(settings, 10, Number.NaN), end)
      assert.deepEqual(pose(settings, 10, 0.36), idle)
      const down = { ...settings, damage: 100, outcome: 'critical' as const }
      assert.deepEqual(pose(down)[1], pose(down, 10, 7)[1])
      assert.notDeepEqual(pose(down)[0], pose(down, 10, 0.19)[0])
      assert.deepEqual(pose({ ...down, boss: true }), pose({ ...down, boss: true }, 10, 7))
      assert.equal(pose(down)[1]?.at(-1), 1)
      assert.deepEqual(pose(settings, 0), pose({ ...settings, damage: 0 }, 0))
    }
  }
})
test('outcomes drive both actors, with no impact on a zero-damage target', () => {
  const pose = scene()
  const at = combatFrame(base, 0).hitAt
  const frames = (['hit', 'critical', 'block', 'dodge'] as const).map((outcome) => {
    const s = { ...base, outcome }
    return pose(s, at + combatFrame(s, 0).hold + 0.14)
  })
  for (let i = 0; i < 2; i++) assert.equal(new Set(frames.map((f) => JSON.stringify(f[i]))).size, 4)
  const noImpact = (outcome: 'hit' | 'critical') => {
    const s = { ...base, outcome, damage: 0 }
    return pose(s, at + combatFrame(s, 0).hold + 0.22)[1]
  }
  const hit = noImpact('hit')
  const critical = noImpact('critical')
  assert.ok(hit && critical)
  assert.ok(hit.every((value, i) => Math.abs(value - (critical[i] ?? Number.NaN)) < 1e-10))
})

test('both stances resume blinking without relying on an impact blink', () => {
  const pose = scene()
  for (const air of [true, false]) {
    const s = { ...base, air }
    const end = combatFrame(s, 10)
    const peak = (air ? 1.62 : 1.95) - end.attackerRest
    assert.ok(peak > 0)
    assert.equal(pose(s, 10, peak)[0]?.at(-1), 1)
    assert.equal(pose(s, 10, peak + 0.3)[0]?.at(-1), 0)
  }
})

test('ordinary dragons and bosses settle in profile on the same reversible rig', () => {
  const pose = scene()
  for (const air of [false, true])
    for (const boss of [false, true])
      for (const damage of [1, 100]) {
        const s = { ...base, air, boss, damage, health: damage }
        const f = combatFrame(s, 0)
        const snapshots = [0, 0.2, 0.5, 0.77, 1].map((t) => {
          const at = f.hitAt + f.hold + t * f.recoverySeconds
          const right = pose(s, at)[1]
          assert.ok(right)
          assert.ok(new T.Quaternion().fromArray(right, 3).angleTo(new T.Quaternion()) < Math.PI / 8)
          return { at, right }
        })
        for (const { at, right } of snapshots.reverse()) assert.deepEqual(pose(s, at)[1], right)
      }
})
