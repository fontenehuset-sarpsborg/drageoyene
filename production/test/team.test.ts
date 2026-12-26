import assert from 'node:assert/strict'
import test from 'node:test'
import { type CombatSettings, combatFrame } from '../apps/playground/combat.ts'
import { releaseAt, strikeAt } from '../apps/playground/strike.ts'

const base: CombatSettings = { attack: 'dash', air: false, damage: 100, health: 100, level: 50 }
test('the same short strike lands on the HP frame for every stance, rank and enemy', () => {
  for (const attack of ['dash', 'wingBash'] as const)
    for (const air of [true, false])
      for (const boss of [true, false])
        for (const level of [1, 3, 50]) {
          const at = (seconds: number) => combatFrame({ ...base, attack, air, boss, level }, seconds)
          const { actionSeconds, hitAt, hold } = at(0)
          assert.ok(releaseAt < strikeAt && hitAt - releaseAt * actionSeconds > 0.11)
          assert.ok(hitAt < 0.55 && hold < 0.06)
          const before = at(hitAt - 1e-7)
          assert.ok(!before.hit && !before.landed && before.health === 100 && before.visibility === 1)
          const hit = at(hitAt)
          assert.ok(hit.hit && hit.landed && hit.health === 0 && hit.visibility === 1)
          assert.equal(hit.strike, strikeAt)
          assert.equal(hit.boss, boss)
        }
})
test('normal knockout clears its own position within half a second, only bosses get the full fall', () => {
  for (const air of [false, true])
    for (const outcome of ['hit', 'critical'] as const) {
      const s = { ...base, air, outcome }
      const { hitAt, duration } = combatFrame(s, 0)
      const at = (time: number) => combatFrame(s, hitAt + time)
      const boss = combatFrame({ ...s, boss: true }, 10)
      assert.ok(at(0.3).visibility > 0 && at(0.3).visibility < 1)
      assert.equal(at(0.5).visibility, 0)
      assert.equal(at(0.1).visibility, 1)
      assert.equal(at(10).visibility, 0)
      assert.ok(duration < 1.6 && boss.duration > 2)
      assert.equal(boss.visibility, 1)
      for (const keep of [{ damage: 99 }, { outcome: 'dodge' as const }, { outcome: 'block' as const }]) {
        assert.equal(combatFrame({ ...s, ...keep }, 10).visibility, 1)
      }
    }
})
