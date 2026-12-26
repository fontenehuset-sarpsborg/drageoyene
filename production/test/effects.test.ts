import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import { type CombatSettings, combatFrame, type Outcome } from '../apps/playground/combat.ts'
import { createEffects } from '../apps/playground/effects.ts'
import { createGuard } from '../apps/playground/impact.ts'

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
    guard(combatFrame(settings, hitAt + time), 3.22)
    const plane = parent.children[0]
    assert.ok(plane?.visible)
    const local = plane.worldToLocal(point)
    assert.ok(local.x ** 2 + local.y ** 2 < 1)
    return local.z
  }
  assert.ok(side(-58 / 240, new T.Vector3(1.8454, 2.9188, 0.2754)) < 0)
  assert.ok(side(0, new T.Vector3(1.6775, 3.2488, -0.2506)) > 0)
})
