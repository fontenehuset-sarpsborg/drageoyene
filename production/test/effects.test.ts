import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import { chestContact } from '../apps/playground/collapse.ts'
import { type CombatSettings, combatFrame, type Outcome } from '../apps/playground/combat.ts'
import { createEffects } from '../apps/playground/effects.ts'
import { createGuard } from '../apps/playground/impact.ts'
import { bossScale } from '../apps/playground/stage.ts'
import { releaseAt } from '../apps/playground/strike.ts'

function stage() {
  const scene = new T.Scene()
  const { update, group } = createEffects(scene)
  const left = new T.Group(),
    right = new T.Group()
  const light = group.getObjectByProperty('type', 'PointLight') as T.PointLight
  const shards = group.children.find((o) => o instanceof T.InstancedMesh)
  assert.ok(shards instanceof T.InstancedMesh)
  return (outcome: Outcome, offset: number, reduced = false, props: Partial<CombatSettings> = {}) => {
    const settings: CombatSettings = {
      level: 50,
      damage: 80,
      health: 100,
      attack: 'dash',
      air: false,
      ...props,
      outcome,
    }
    const f = combatFrame(settings, combatFrame(settings, 0).hitAt + offset)
    update(f, left, right, reduced)
    assert.ok(shards.count <= shards.instanceMatrix.count)
    const shapes: string[] = []
    scene.traverseVisible((o) => {
      if (o instanceof T.Mesh && !(o instanceof T.InstancedMesh)) shapes.push(o.name || o.geometry.type)
    })
    return { shapes, light: light.intensity, count: shards.count }
  }
}
test('a miss makes no contact flash, a raised guard anticipates contact, a critical reads separately', () => {
  const show = stage()
  const dodge = show('dodge', 0.04)
  assert.equal(dodge.light, 0)
  assert.equal(show('dodge', 0.04, false, { level: 1 }).count, 0)
  const hit = show('hit', 0.04)
  const critical = show('critical', 0.04)
  assert.ok(critical.count > hit.count)
  // At full strength both bursts have identical base particle counts.
  const peak = { damage: 100 }
  assert.equal(show('critical', 0.04, false, peak).count, show('hit', 0.04, false, peak).count + 16)
  assert.ok(show('block', -0.12).shapes.length > show('hit', -0.12).shapes.length)
  assert.deepEqual(show('hit', 0.04, false, { damage: 0 }), show('critical', 0.04, false, { damage: 0 }))
  assert.deepEqual(show('dodge', 0.04), dodge)
})
test('no active particles after any outcome and no flash with reduced motion', () => {
  const show = stage()
  for (const outcome of ['hit', 'dodge', 'block', 'critical'] as const)
    for (const air of [false, true])
      for (const attack of ['dash', 'wingBash'] as const) {
        const props = { air, attack, damage: 100 }
        for (let i = -10; i <= 40; i++) {
          assert.equal(show(outcome, i / 20, true, props).light, 0)
          show(outcome, i / 20, false, props)
        }
        assert.deepEqual(show(outcome, 10, false, props), { shapes: [], light: 0, count: 0 })
      }
})

test('the shield clears the lowered chin as it opens and the Dash snout at contact', () => {
  const parent = new T.Group()
  const guard = createGuard(parent)
  const settings: CombatSettings = {
    level: 50,
    damage: 100,
    health: 100,
    outcome: 'block',
    attack: 'dash',
    air: false,
  }
  const { hitAt } = combatFrame(settings, 0)
  // Support points measured on the six-unit rig, in arena coordinates.
  const side = (time: number, point: T.Vector3) => {
    guard(combatFrame(settings, hitAt + time), 3.25)
    const plane = parent.children[0]
    assert.ok(plane?.visible)
    const local = plane.worldToLocal(point)
    assert.ok(local.x ** 2 + local.y ** 2 < 1)
    return local.z
  }
  assert.ok(side(-52 / 240, new T.Vector3(2.219, 2.9026, 0.28065)) < 0)
  assert.ok(side(0, new T.Vector3(0.06754, 3.0388, -0.25061)) > 0)
})

test('the first flash, burst and health loss share a single instant', () => {
  const show = stage()
  for (const attack of ['dash', 'wingBash'] as const)
    for (const air of [false, true]) {
      const props = { attack, air, level: 1 }
      for (const outcome of ['hit', 'critical', 'block'] as const) {
        const before = show(outcome, -1e-6, false, props)
        assert.equal(before.light, 0)
        assert.equal(before.count, 0)
        const contact = show(outcome, 0, false, props)
        assert.ok(contact.light > 0)
        assert.ok(contact.count > 0)
        assert.equal(show(outcome, 0.3, false, props).light, 0)
      }
    }
})

test('a stroke follows the release, arrives at the flash, and continues past a dodge', () => {
  const { group, update } = createEffects(new T.Scene())
  const left = new T.Group(),
    right = new T.Group()
  const flash = group.getObjectByProperty('type', 'PointLight')
  assert.ok(flash)
  for (const attack of ['dash', 'wingBash'] as const)
    for (const air of [false, true])
      for (const boss of [false, true]) {
        const stroke = group.getObjectByName(attack)
        assert.ok(stroke)
        const settings = { attack, air, boss, level: 50, damage: 30, health: 100 }
        const { hitAt, actionSeconds } = combatFrame(settings, 0)
        const release = releaseAt * actionSeconds
        update(combatFrame(settings, release - 0.001), left, right, false)
        assert.equal(stroke.visible, false)
        let previous = -Infinity
        for (let i = 1; i <= 8; i++) {
          update(combatFrame(settings, release + ((hitAt - release) * i) / 8), left, right, false)
          assert.ok(stroke.visible)
          assert.ok(stroke.position.x > previous)
          previous = stroke.position.x
        }
        assert.ok(Math.abs(stroke.position.x - flash.position.x) < 1e-6)
        const height = (air ? 4.6 : 3.25) * (boss ? bossScale : 1)
        assert.ok(Math.abs(stroke.position.y - height) < 1e-6)
        update(combatFrame({ ...settings, outcome: 'dodge' }, hitAt + 0.05), left, right, false)
        assert.ok(stroke.position.x > previous)
        update(combatFrame({ ...settings, outcome: 'block' }, hitAt), left, right, false)
        assert.ok(stroke.position.x < previous)
        assert.ok(Math.abs(stroke.position.x - flash.position.x) < 1e-6)
      }
})

test('only a boss landing gets a ground ring', () => {
  const show = stage()
  for (const boss of [false, true])
    for (const air of [false, true]) {
      const settings: CombatSettings = { air, boss, attack: 'dash', damage: 100, health: 100, level: 50 }
      const { hold, recoverySeconds } = combatFrame(settings, 0)
      const landing = hold + recoverySeconds * chestContact(air)
      const ring = (t: number) => show('hit', t, false, settings).shapes.includes('RingGeometry')
      assert.equal(ring(landing - 0.005), false)
      assert.equal(ring(landing + 0.005), boss)
      assert.equal(ring(10), false)
    }
})
