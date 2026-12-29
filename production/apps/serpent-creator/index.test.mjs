import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { profiles } from '../dragon-creator-model/index.mjs'
import {
  change,
  checkDraft,
  fresh,
  original,
  read,
  startFrom,
  valuesOf,
} from '../dragon-creator-ui/drafts.mjs'
import { featuresOf, modulesFor, serpentClips } from '../dragon-creator-ui/features.mjs'
import { fromCode, suggest, toCode } from '../dragon-creator-ui/random.mjs'
import { installWyvern, wyvernCrown } from '../wyvern-creator/index.mjs'
import { kitFeatures } from './gear.mjs'
import {
  attachSerpent,
  bindSerpent,
  installSerpent,
  serpentCrown,
  serpentExamples,
  serpentFeatures,
  serpentProfiles,
  serpentTrial,
} from './index.mjs'
import { slots } from './parts.mjs'

test('A Serpent registration keeps existing profile codes stable and checks the exact digest', () => {
  const original = profiles
  const removeWyvern = installWyvern()
  const draft = change(fresh('wyvern-adult'), wyvernCrown)
  const saved = toCode({ draft, seed: 719 })
  const removeSerpent = installSerpent()
  try {
    assert.throws(installSerpent)
    assert.deepEqual(fromCode(saved).draft, draft)
    for (const p of serpentProfiles) {
      assert.deepEqual(
        modulesFor(p).map((m) => m.id),
        ['serpent'],
      )
      assert.throws(() => bindSerpent({ profile: { ...p, sha256: original[0].sha256 } }), /Unrecognized/)
    }
    for (const p of original) assert(!featuresOf(p.id).some((f) => f.module === 'serpent'))
  } finally {
    removeSerpent()
    removeWyvern()
  }
  assert.equal(profiles, original)
})

test('All ages have six slots, twelve families per slot, six extras and working body presets', (t) => {
  t.after(installSerpent())
  assert.equal(slots.length, 6)
  assert.equal(serpentExamples.length, 12)
  assert.equal(new Set(Object.values(serpentCrown)).size, 6)
  for (const key of slots) {
    const f = serpentFeatures.find((f) => f.id === key)
    assert.equal(f.options.length, 14)
    const used = new Set(serpentExamples.map((sample) => sample.patch['serpent/' + key]))
    assert.deepEqual(used, new Set(f.options.slice(1, 13).map((o) => o.id)))
    assert.equal(f.options[13].id, serpentTrial['serpent/' + key])
  }
  for (const { id } of serpentProfiles) {
    for (const patch of [serpentTrial, ...serpentExamples.map((e) => e.patch)]) {
      const draft = change(fresh(id), patch)
      assert.deepEqual(checkDraft(JSON.parse(JSON.stringify(draft)), true), draft)
      const recovered = fromCode(toCode({ draft, seed: 357 }))
      assert.deepEqual(recovered.draft, draft)
      assert.deepEqual(original(draft), fresh(id))
    }
    const trial = change(fresh(id), serpentTrial)
    assert.equal(read(startFrom(trial, 'agile'), 'serpent/muscle'), -1)
    assert.equal(read(startFrom(trial, 'strong'), 'serpent/muscle'), 1)
    const keep = startFrom(trial, 'strong', ['serpent/chest'])
    assert.equal(read(keep, 'serpent/chest'), read(trial, 'serpent/chest'))
    assert.equal(suggest({ draft: trial, seed: 815, scope: 'body' }).length, 6)
  }
  for (const c of ['jewelry', 'clothes', 'armor']) {
    const entries = kitFeatures.filter((f) => f.type === 'choice' && f.category === c)
    assert.equal(entries.length, 4)
    for (const f of entries) assert.equal(f.options.length, 4)
    assert(entries.some((f) => serpentTrial['serpent/' + f.id] !== 'none'))
  }
})

// Both sides of each item must reach the actual local skin. A concentric
// high shell without an inset edge would leave a visible air gap.
function checkContact(g, item, ring) {
  const { position, coast } = g.attributes
  const { position: piece, skinIndex, skinWeight } = item.attributes
  const point = new THREE.Vector3()
  const near = new THREE.Vector3()
  const triangle = new THREE.Triangle()
  const lookup = new Map(ring.map((r, i) => [r.index, i]))
  for (const side of [0, 1]) {
    let inside = false
    let outside = false
    const half = piece.count / 2
    for (let i = side * half; i < (side + 1) * half; i++) {
      point.fromBufferAttribute(piece, i)
      const k = lookup.get(skinIndex.getX(i))
      const t = skinWeight.getY(i)
      const center = ring[k].origin.clone().lerp(ring[k + 1].origin, t)
      let best = Infinity
      let signed = 0
      for (let j = 0; j < g.index.count; j += 3) {
        const a = g.index.getX(j)
        if (Math.abs(coast.getX(a) - (k + t)) > 0.7) continue
        triangle.a.fromBufferAttribute(position, a)
        triangle.b.fromBufferAttribute(position, g.index.getX(j + 1))
        triangle.c.fromBufferAttribute(position, g.index.getX(j + 2))
        triangle.closestPointToPoint(point, near)
        const d = near.distanceToSquared(point)
        if (d < best) {
          best = d
          signed = point.distanceTo(center) - near.distanceTo(center)
        }
      }
      if (signed < 0) inside = true
      if (signed > 0) outside = true
      if (inside && outside) break
    }
    assert(inside && outside, 'Missing equipment contact or hidden ornament')
  }
}

// Run on a private copy of the three published GLBs. Never substitute a
// placeholder for an unavailable file or accept measurements from other bytes.
const folder = process.env.SERPENT_GLB_DIR
if (folder) {
  for (const profile of serpentProfiles) {
    test(profile.id + ' fits, animates and restores exactly', async (t) => {
      t.after(installSerpent())
      const bytes = readFileSync(join(folder, profile.id.slice(8) + '.glb'))
      assert.equal(createHash('sha256').update(bytes).digest('hex'), profile.sha256)
      const { scene, animations } = await new GLTFLoader().parseAsync(Uint8Array.from(bytes).buffer, '')
      assert.deepEqual(new Set(animations.map((a) => a.name)), new Set(Object.keys(serpentClips)))
      const mesh = scene.getObjectByName('Serpent')
      const g = mesh.geometry
      const index = g.index.array.slice()
      const base = g.attributes.position.array.slice()
      const controller = bindSerpent({ mesh, profile })
      const body = attachSerpent({ controller, mesh, scene, profile, THREE })
      const parts = scene.getObjectByName('SerpentSpecials')
      const worn = scene.getObjectByName('SerpentGear')
      const dress = (patch) => {
        const v = valuesOf(change(fresh(profile.id), patch), 'serpent')
        body.apply(v)
        return [mesh, parts, worn].reduce((sum, m) => {
          if (!m.visible) return sum
          const g = m.geometry
          assert(g.attributes.position.array.every(Number.isFinite))
          assert(g.attributes.normal.array.every(Number.isFinite))
          assert(g.index.array.every((n) => n < g.attributes.position.count))
          return sum + Math.min(g.drawRange.count, g.index.count) / 3
        }, 0)
      }
      // Opposite sides must expand in opposite directions. Reusing a single
      // radial scratch vector would move every vertex by the last row's offset.
      const chest = controller.ring[10]
      const { coast, position } = g.attributes
      const sides = new Set()
      dress({ 'serpent/chest': 1 })
      for (let i = 0; i < coast.count; i++) {
        if (Math.abs(coast.getX(i) - 10) > 0.2 || Math.abs(coast.getZ(i)) < 0.92) continue
        const sign = Math.sign(coast.getZ(i))
        const delta = new THREE.Vector3().fromBufferAttribute(position, i)
        delta.sub(new THREE.Vector3().fromArray(base, 3 * i))
        const outward = (delta.dot(chest.side) * sign) / chest.radius
        assert(outward > 0.09 && outward < 0.16)
        sides.add(sign)
      }
      assert.equal(sides.size, 2)
      const tris = dress(serpentTrial)
      assert(tris < 25000 && tris > 10000)
      assert(parts.visible && worn.visible)
      assert.equal(parts.userData.ranges.length, 6)
      assert.notDeepEqual(g.attributes.position.array, base)
      const selected = [mesh, worn, parts].map((m) => m.geometry.attributes.position.array.slice())
      for (const sample of serpentExamples) assert(dress(sample.patch) <= 25000)
      const kit = kitFeatures.filter((f) => f.type === 'choice')
      for (const f of kit) {
        const shapes = new Set()
        for (const o of f.options.slice(1)) {
          dress({ ['serpent/' + f.id]: o.id })
          checkContact(g, worn.geometry, controller.ring)
          shapes.add(worn.geometry.attributes.position.array.join(','))
        }
        assert.equal(shapes.size, 3)
      }
      const full = Object.fromEntries(kit.map((f) => ['serpent/' + f.id, f.options[3].id]))
      assert(dress({ ...serpentTrial, ...full }) <= 25000)
      dress(Object.fromEntries(Object.entries(serpentTrial).reverse()))
      for (const [i, m] of [mesh, worn, parts].entries())
        assert.deepEqual(m.geometry.attributes.position.array, selected[i])
      const camera = new THREE.PerspectiveCamera()
      const mixer = new THREE.AnimationMixer(scene)
      const p = new THREE.Vector3()
      for (const action of animations) {
        mixer.stopAllAction()
        mixer.clipAction(action).play()
        for (const phase of [0, 0.2, 0.5, 0.88]) {
          controller.beforePose()
          mixer.setTime(action.duration * phase)
          controller.afterPose()
          scene.updateMatrixWorld(true)
          body.beforeRender({ time: phase, clip: action.name, camera, height: 840 })
          assert(scene.getObjectByName('Serpent · effekter').visible)
          for (const m of [mesh, worn, parts]) {
            for (let i = 0; i < m.geometry.attributes.position.count; i += 5) {
              m.getVertexPosition(i, p)
              assert(Number.isFinite(p.lengthSq()))
            }
          }
        }
      }
      dress({})
      assert.deepEqual(g.index.array, index)
      assert.deepEqual(g.attributes.position.array, base)
      assert(!parts.visible && !worn.visible)
      body.dispose()
      controller.dispose()
      assert(!scene.getObjectByName('SerpentGear') && !scene.getObjectByName('SerpentSpecials'))
      console.log({ age: profile.id, tris })
    })
  }
}
