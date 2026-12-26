import assert from 'node:assert/strict'
import test from 'node:test'
import { type CombatSettings, combatFrame, requireDuelClips } from '../apps/playground/combat.ts'
import { strikeAt } from '../apps/playground/strike.ts'

const base: CombatSettings = { attack: 'dash', air: false, level: 3, health: 100, damage: 2 }
test('attack motion depends on level alone and incoming force on a share of maximum life', () => {
  for (const attack of ['dash', 'wingBash'] as const)
    for (const air of [true, false]) {
      const at = (level: number, damage: number, time: number) =>
        combatFrame({ ...base, attack, air, level, damage }, time)
      for (const t of [0, 0.3, 0.7, 1.2, 1.5]) {
        const low = at(3, 2, t),
          high = at(50, 2, t),
          crush = at(50, 100, t)
        assert.ok(high.power > low.power)
        assert.equal(high.power, crush.power)
        assert.equal(low.severity, high.severity)
        assert.equal(crush.severity, 1)
        assert.equal(low.severity, 0.02)
        assert.equal(low.reaction, high.reaction)
        assert.equal(low.hitAt, crush.hitAt)
        assert.equal(low.strike, crush.strike)
      }
    }
})

test('exact contact controls HP and hit stop regardless of playback direction', () => {
  const settings = { ...base, damage: 38 }
  const at = (t: number) => combatFrame(settings, t)
  const { hitAt, hold } = at(0)
  assert.equal(at(hitAt - 1e-6).health, 100)
  assert.equal(at(hitAt).health, 62)
  assert.equal(at(hitAt).hit, true)
  assert.equal(at(hitAt + hold / 2).strike, strikeAt)
  assert.equal(at(hitAt + hold / 2).reaction, 0)
  assert.ok(at(hitAt + hold + 0.01).reaction > 0)
  assert.equal(at(50).health, 62)
  assert.equal(at(0).hit, false)
  assert.equal(at(hitAt - 0.01).reaction, 0)
})

test('a small finishing blow kills without playing a full-force reaction', () => {
  for (const air of [true, false]) {
    const at = (health: number, damage: number) => combatFrame({ ...base, air, health, damage }, 50)
    const small = at(4, 4),
      large = at(100, 100),
      spared = at(5, 4)
    assert.ok(small.lethal && large.lethal && !spared.lethal)
    assert.equal(spared.health, 1)
    assert.equal(small.severity, spared.severity)
    assert.equal(small.health, 0)
    assert.equal(at(4, 100).health, 0)
    assert.equal(at(4, 0).health, 4)
    assert.equal(at(4, 0).severity, 0)
    for (const f of [small, large, spared]) {
      assert.equal(f.end, true)
      assert.equal(f.strike, 1)
      assert.equal(f.reaction, 1)
      assert.equal(f.time, f.duration)
      assert.equal(f.progress, 1)
    }
  }
})
test('the preview keeps finite, bounded positions for unusual slider values and seeks', () => {
  const bad = combatFrame({ ...base, health: Number.NaN, damage: -4, level: 0 }, Number.NaN)
  assert.equal(bad.health, 100)
  assert.equal(bad.time, 0)
  assert.equal(bad.severity, 0)
  assert.equal(bad.power, 0)
  const high = combatFrame({ ...base, damage: 101, level: 100 }, -1)
  assert.equal(high.power, 1)
  assert.equal(high.severity, 1)
  assert.equal(high.time, 0)
  assert.equal(high.hit, false)
})

test('force increases monotonically over the preview range without moving the hit', () => {
  let power = -1
  const f = combatFrame(base, 0)
  for (let level = 1; level <= 50; level++) {
    const current = combatFrame({ ...base, level }, f.hitAt)
    assert.ok(current.power > power && current.power <= 1)
    assert.equal(current.hitAt, f.hitAt)
    assert.equal(current.strike, strikeAt)
    power = current.power
  }
  let recovery = 0
  for (let damage = 0; damage < 100; damage++) {
    const current = combatFrame({ ...base, damage }, f.hitAt)
    assert.equal(current.power, f.power)
    assert.equal(current.health, 100 - damage)
    assert.ok(current.recoverySeconds > recovery)
    recovery = current.recoverySeconds
  }
})

test('each move arrives at the held pose from the left and resumes from the right', () => {
  for (const attack of ['dash', 'wingBash'] as const) {
    const at = (seconds: number) => combatFrame({ ...base, attack }, seconds)
    const { hitAt, hold } = at(0)
    assert.ok(Math.abs(hitAt - (attack === 'dash' ? 0.462 : 0.5456)) < 1e-9)
    const before = at(hitAt - 1e-6)
    const after = at(hitAt + hold + 1e-6)
    assert.ok(before.strike < strikeAt && strikeAt - before.strike < 1e-6)
    assert.ok(after.strike > strikeAt && after.strike - strikeAt < 1e-6)
    assert.equal(before.health, 100)
    assert.equal(after.health, 98)
  }
})
test('a miss continues the idle cycle and a fall from altitude takes longer', () => {
  const zero = { ...base, damage: 0, air: true }
  const { hitAt, hold } = combatFrame(zero, 0)
  const miss = combatFrame(zero, hitAt + hold + 0.1)
  assert.ok(Math.abs(miss.targetRest - 0.1) < 1e-8)
  const knockout = { ...zero, damage: 100 }
  assert.ok(
    combatFrame(knockout, 0).recoverySeconds > combatFrame({ ...knockout, air: false }, 0).recoverySeconds,
  )
})
test('the private packer and viewer reject each missing required clip by name', () => {
  const clips = ['idle', 'hover', 'flight', 'bite', 'takeoff', 'landing']
  requireDuelClips(clips)
  for (const missing of clips)
    assert.throws(() => requireDuelClips(clips.filter((name) => name !== missing)), new RegExp(missing))
})

test('a glancing hit in the air keeps the cadence of the 0.8 second hover stroke', () => {
  const at = (damage: number) => combatFrame({ ...base, air: true, damage }, 0)
  const light = at(1)
  assert.ok(Math.abs(light.recoverySeconds - 0.8) < 0.01)
  assert.ok(at(10).recoverySeconds > light.recoverySeconds)
  assert.ok(at(95).recoverySeconds > at(10).recoverySeconds)
  assert.ok(at(100).recoverySeconds < at(95).recoverySeconds)
  const boss = combatFrame({ ...base, air: true, damage: 100, boss: true }, 0)
  assert.ok(boss.recoverySeconds > at(95).recoverySeconds)
})
