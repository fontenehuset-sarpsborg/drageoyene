import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import { type CombatSettings, combatFrame } from '../apps/playground/combat.ts'
import { footing, framing, reserves } from '../apps/playground/stage.ts'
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
          assert.ok(!before.hit && !before.landed && before.health === 100 && before.plateOpacity === 1)
          const hit = at(hitAt)
          assert.ok(hit.hit && hit.landed && hit.health === 0 && hit.plateOpacity === 1)
          assert.equal(hit.strike, strikeAt)
          assert.equal(hit.boss, boss)
        }
})
test('only the defeated nameplate fades for both normal and boss falls, even when seeking', () => {
  for (const air of [false, true])
    for (const outcome of ['hit', 'critical'] as const) {
      const s = { ...base, air, outcome }
      const { hitAt, duration } = combatFrame(s, 0)
      const at = (time: number) => combatFrame(s, hitAt + time)
      const boss = combatFrame({ ...s, boss: true }, 10)
      const { hold, recoverySeconds } = at(0)
      assert.equal(at(hold + recoverySeconds * 0.72).plateOpacity, 1)
      const fading = at(hold + recoverySeconds * 0.88)
      assert.ok(fading.plateOpacity > 0 && fading.plateOpacity < 1)
      assert.equal(at(1).plateOpacity, 0)
      assert.equal(at(0.1).plateOpacity, 1)
      assert.equal(at(10).plateOpacity, 0)
      assert.ok(duration < 1.6 && boss.duration > 2)
      assert.equal(boss.plateOpacity, 0)
      assert.equal(combatFrame({ ...s, boss: true }, boss.hitAt).plateOpacity, 1)
      assert.equal(at(0).plateOpacity, 1)
      for (const keep of [{ damage: 99 }, { outcome: 'dodge' as const }, { outcome: 'block' as const }]) {
        assert.equal(combatFrame({ ...s, ...keep }, 10).plateOpacity, 1)
      }
    }
})

test('team and duel keep the frame still during every fall, including reduced motion', () => {
  for (const ratio of [0.56, 0.95, 1.2, 2]) {
    for (const view of ['team', 'duel', 'boss'] as const)
      for (const reduced of [false, true]) {
        const initial = framing(view, ratio, 0, reduced)
        const end = framing(view, ratio, 1, reduced)
        if (view === 'boss' && !reduced) assert.ok(end.span < initial.span)
        else assert.deepEqual(initial, end)
      }
  }
  assert.equal(reserves.length, 4)
  for (const side of [-1, 1]) {
    const group = new T.Group()
    group.rotation.y = side > 0 ? Math.PI : 0
    const shadow = footing(group, side > 0 ? 'target' : 'ally')
    shadow(0)
    const disk = group.children[0]
    assert.ok(disk instanceof T.Mesh)
    group.updateMatrixWorld(true)
    assert.ok(disk.getWorldDirection(new T.Vector3()).z > 0.99)
    assert.ok(disk.getWorldPosition(new T.Vector3()).z < -3)
    assert.equal(reserves.filter((a) => Math.sign(a.x) === side).length, 2)
  }
})
