import assert from 'node:assert/strict'
import test from 'node:test'
import { type CombatSettings, combatFrame, type Outcome } from '../apps/playground/combat.ts'

const base: CombatSettings = { attack: 'dash', air: false, health: 5, damage: 100, level: 50 }
const outcomes: Outcome[] = ['hit', 'block', 'critical', 'dodge']
test('a block and a dodge survive even an otherwise lethal hit, including backwards seeks', () => {
  for (const air of [true, false])
    for (const attack of ['dash', 'wingBash'] as const)
      for (const outcome of ['dodge', 'block'] as const) {
        const at = (time: number) => combatFrame({ ...base, air, attack, outcome }, time)
        const { hitAt, hold, duration } = at(0)
        assert.equal(at(hitAt).defenseTime, 0)
        assert.equal(at(hitAt + hold / 2).defenseTime, 0)
        assert.ok(at(hitAt - 0.01).defenseTime < 0)
        assert.ok(at(duration).defenseTime > 0.92)
        for (const time of [duration, hitAt + 0.2, hitAt, hitAt - 0.1, 0]) {
          const f = at(time)
          assert.equal(f.outcome, outcome)
          assert.equal(f.hit, time >= hitAt)
          assert.equal(f.health, 5)
          assert.equal(f.damage, 0)
          assert.equal(f.lethal, false)
          assert.equal(f.landed, false)
        }
      }
})
test('contact, damage, critical recoil and impact holds are distinct', () => {
  for (const attack of ['dash', 'wingBash'] as const) {
    const at = (outcome: Outcome, damage = 34) =>
      combatFrame({ ...base, attack, health: 100, damage, outcome }, 1)
    const hit = at('hit'),
      crit = at('critical'),
      block = at('block'),
      dodge = at('dodge')
    assert.equal(dodge.hold, 0)
    assert.ok(hit.hold < block.hold && block.hold < crit.hold)
    assert.equal(hit.health, 66)
    assert.equal(crit.health, 66)
    assert.ok(hit.landed && crit.landed)
    assert.ok(crit.impactStrength > hit.impactStrength)
    assert.equal(at('critical', 0).impactStrength, 0)
    assert.equal(at('critical', 0).landed, false)
    assert.equal(at('critical', 100).impactStrength, 1)
    for (const o of outcomes) {
      const f = at(o)
      assert.equal(f.power, hit.power)
      assert.equal(f.hitAt, hit.hitAt)
      const windup = combatFrame({ ...base, attack, outcome: o }, f.hitAt - 0.05)
      assert.equal(windup.strike, combatFrame({ ...base, attack }, f.hitAt - 0.05).strike)
    }
  }
})
test('unselected and unknown outcomes fall back to ordinary hits', () => {
  for (const value of [undefined, 'strange', 'toString']) {
    const settings = { ...base, ...(value ? { outcome: value as Outcome } : {}) }
    const f = combatFrame(settings, 10)
    assert.equal(f.outcome, 'hit')
    assert.equal(f.health, 0)
    assert.equal(f.end, true)
  }
})
