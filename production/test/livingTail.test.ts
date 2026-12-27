import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import { combatFrame } from '../apps/playground/combat.ts'
import { livingFrame, start } from '../apps/playground/living.ts'
import { attachLivingTail, tailDefaults, tailFrame } from '../apps/playground/livingTail.ts'
import { preset } from '../apps/playground/recipe.ts'
import catalog from '../data/assets.json' with { type: 'json' }
import sockets from '../data/tailSockets.json' with { type: 'json' }

const idle = { clip: 'idle', phase: 0, time: 0 }
function hash(stage: string, version: number) {
  const m = catalog.assets.find((a) => a.id === `classic-${stage}-base` && a.version === version)
  assert.ok(m)
  return m.file.sha256
}

test('each calibrated export selects the intended silhouette, never its older version', () => {
  for (const [stage, v, shape] of [
    ['baby', 3, 'drop'],
    ['young', 3, 'fork'],
    ['adult', 8, 'curl'],
  ] as const) {
    const fit = sockets[hash(stage, v) as keyof typeof sockets]
    assert.equal(fit.shape, shape)
    assert.ok(!Object.hasOwn(sockets, hash(stage, v - 1)))
  }
})

test('the common wind matches at every authored flight boundary and leans furthest in active flight', () => {
  const wind = (clip: string, phase: number) => tailFrame({ ...idle, clip, phase }).wind
  for (const from of ['takeoff', 'hover', 'flight', 'glide'])
    for (const to of ['hover', 'flight', 'glide', 'landing']) assert.equal(wind(from, 1), wind(to, 0))
  assert.equal(wind('idle', 0), wind('takeoff', 0))
  assert.equal(wind('landing', 1), wind('idle', 0))
  assert.ok(wind('flight', 0.5) > wind('glide', 0.5) && wind('glide', 0.5) > wind('hover', 0.5))
})

test('the standalone effect follows the creator clock even when the clip loops or is paused', () => {
  for (const event of ['defeat', 'revive'] as const)
    for (const air of [true, false])
      for (const reduced of [false, true]) {
        for (const elapsed of [0, 0.32, 0.71, 1.18, 1.38, 1.59, 2, 4, 0]) {
          const { life, out } = livingFrame(preset('fire'), {
            ...start,
            air,
            reduced,
            action: event,
            time: elapsed,
          }).element
          const f = tailFrame({ ...idle, elapsed, air, event, reduced })
          assert.deepEqual([f.life, f.out, f.time], [life, out, 0])
        }
      }
})

test('only lethal hits quench the defender. Each boss and attack uses its own impact and recovery', () => {
  for (const attack of ['dash', 'wingBash'] as const)
    for (const boss of [false, true])
      for (const air of [false, true]) {
        const s = { attack, boss, air, health: 20, damage: 20, level: 45 }
        const end = combatFrame(s, 100)
        const down = end.hitAt + end.hold + end.recoverySeconds
        const at = (t: number) => tailFrame({ ...idle, target: combatFrame(s, t) })
        const middle = at(down)
        assert.ok(middle.life > 0 && middle.life < 1)
        const last = at(end.duration)
        assert.equal(last.life, 0)
        assert.ok(last.out >= 0)
        assert.ok(tailFrame({ ...idle, target: end, rest: 1.3 }).out >= 1.27)
        assert.equal(at(end.hitAt).life, 1)
        assert.deepEqual(at(down), middle)
        for (const outcome of ['block', 'dodge', 'hit'] as const) {
          const f = tailFrame({
            ...idle,
            target: combatFrame({ ...s, outcome, damage: outcome === 'hit' ? 19 : 100 }, 100),
          })
          assert.equal(f.life, 1)
          assert.equal(f.out, -1)
        }
      }
})

test('a skin socket follows the average of the posed points and detaches without changing its source', () => {
  const sha = hash('baby', 3)
  const profile = sockets[sha as keyof typeof sockets]
  assert.ok('points' in profile)
  const [a, b] = profile.points
  assert.ok(a !== undefined && b !== undefined)
  const g = new T.BufferGeometry()
  const n = 1 + Math.max(a, b)
  g.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(n * 3), 3))
  g.setAttribute('skinIndex', new T.Uint16BufferAttribute(new Uint16Array(n * 4), 4))
  g.setAttribute('skinWeight', new T.Float32BufferAttribute(new Float32Array(n * 4), 4))
  g.getAttribute('skinWeight').setX(a, 1).setX(b, 1)
  g.getAttribute('skinIndex').setX(b, 1)
  const root = new T.Group(),
    body = new T.SkinnedMesh(g),
    joint = new T.Bone(),
    other = new T.Bone()
  body.name = 'body'
  body.add(joint, other)
  root.add(body)
  body.bind(new T.Skeleton([joint, other]))
  root.position.set(5, 3, -2)
  root.scale.setScalar(1.75)
  const count = root.children.length
  assert.equal(attachLivingTail(root, hash('baby', 2)), undefined)
  assert.equal(attachLivingTail(root, 'constructor'), undefined)
  assert.equal(root.children.length, count)
  const rig = attachLivingTail(root, sha)
  assert.ok(rig)
  joint.position.set(0, 1, 0.5)
  other.position.set(2, 1, -0.5)
  rig.pose(idle, { size: 10 })
  assert.ok(rig.root.position.distanceTo(new T.Vector3(1, 1, 0)) < 1e-6)
  assert.equal(rig.root.scale.x, 1.4 * profile.scale)
  rig.pose(idle, { size: Number.NaN })
  assert.equal(rig.root.scale.x, tailDefaults.size * profile.scale)
  for (const style of ['bare', 'original'] as const) {
    rig.pose(idle, { style })
    assert.equal(rig.root.visible, false)
  }
  const down = { ...idle, event: 'defeat' as const, elapsed: 1.55 }
  rig.pose(down)
  assert.equal(rig.root.getObjectByName('flame')?.visible, false)
  assert.equal(rig.root.getObjectByName('cinders')?.visible, true)
  rig.pose({ ...down, reduced: true })
  assert.equal(rig.root.visible, false)
  rig.pose({ ...down, event: 'revive' })
  assert.equal(rig.root.visible, true)
  rig.dispose()
  assert.equal(root.children.length, count)
  assert.equal(body.geometry, g)
})
