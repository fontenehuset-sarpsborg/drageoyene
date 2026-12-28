import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { installAges } from '../apps/age-parts/index.mjs'
import { fitFor } from '../apps/architecture-foundation/classic.mjs'
import { layout, plans, registerFits } from '../apps/architecture-foundation/index.mjs'
import { install } from '../apps/creator-bridge/bridge.mjs'
import { profiles } from '../apps/dragon-creator-model/index.mjs'
import { change, checkDraft, fresh } from '../apps/dragon-creator-ui/drafts.mjs'
import { featuresOf } from '../apps/dragon-creator-ui/features.mjs'
import { installFace } from '../apps/face-fit/index.mjs'

test('nine growing families, then one built adult with its own modules', () => {
  assert.equal(plans.length, 10)
  assert.equal(plans.at(-1).id, 'mech')
  assert.equal(plans.flatMap((p) => p.stages).length, 28)
  for (const [i, p] of plans.entries()) {
    assert.equal(p.concept.order, i + 1)
    assert.deepEqual(p.stages, p.id === 'mech' ? ['adult'] : ['baby', 'young', 'adult'])
    assert.deepEqual(Object.keys(p.concept.views), p.stages)
    const cuts = [0, ...p.concept.cuts, 100]
    assert.equal(cuts.length, p.stages.length + 1)
    assert.equal(p.concept.crops.length, p.stages.length)
    assert.ok(Number.isFinite(p.concept.ratio) && p.concept.ratio > 0)
    for (const [k, age] of p.stages.entries()) {
      assert.ok(cuts[k + 1] - cuts[k] > 20)
      const [top, bottom] = p.concept.crops[k]
      assert.ok(0 <= top && top < bottom && bottom <= 100, `${p.id} ${age}`)
      assert.deepEqual(layout(p.id, age).slots, p.slots)
    }
  }
  assert.ok(layout('wyvern', 'adult').slots.includes('wingarm'))
  assert.ok(!layout('serpent', 'baby').slots.some((s) => ['wing', 'foot'].includes(s)))
  assert.ok(!layout('mech', 'adult').slots.some((s) => layout('classic', 'adult').slots.includes(s)))
  for (const age of ['baby', 'young']) assert.throws(() => layout('mech', age), /Unsupported/)
})

test('Hydra proposes one more head per age and the built adult keeps its entire sheet', () => {
  const concept = (id) => plans.find((p) => p.id === id).concept
  const hydra = concept('hydra').views
  assert.match(hydra.baby, /ett hode/i)
  assert.match(hydra.young, /to halser/i)
  assert.match(hydra.adult, /tre hoder/i)
  assert.deepEqual(concept('mech').crops, [[0, 100]])
})

test('Studio sketches match the plans when the Studio checkout is present', async (t) => {
  const dir = new URL('../../docs/development-center/production/', import.meta.url)
  const { existsSync } = await import('node:fs')
  if (!existsSync(dir)) return t.skip('production-only checkout')
  const { plans: cards } = await import(new URL('family-plans.mjs', dir))
  assert.deepEqual(
    cards,
    plans.map(({ id, stages, slots, lifecycle, concept }) => ({ id, stages, slots, lifecycle, ...concept })),
  )
  for (const p of cards)
    assert.equal(readFileSync(new URL('families/' + p.id + '.webp', dir)).toString('ascii', 8, 12), 'WEBP')
})

test('a plan cannot enable another body or model version', () => {
  const candidate = {
    profile: 'trial',
    architecture: 'serpent',
    stage: 'young',
    sha256: 'b'.repeat(64),
    slots: ['hood'],
    adapter: 'trial',
  }
  const lookup = registerFits([candidate])
  assert.equal(lookup({ id: 'trial', sha256: candidate.sha256 }).family, 'chain')
  assert.equal(lookup({ id: 'baby', sha256: candidate.sha256 }), undefined)
  assert.throws(() => registerFits([candidate, candidate]), /Duplicate/)
  assert.throws(() => registerFits([{ ...candidate, slots: ['foot'] }]), /Incompatible/)
  for (const profile of profiles) {
    assert.equal(fitFor(profile).id, 'classic')
    assert.equal(fitFor({ ...profile, sha256: 'a'.repeat(64) }), undefined)
  }
})
test('Classic keeps face, age fits and full adult library separate after save and load', (t) => {
  t.after(install())
  t.after(installAges())
  t.after(installFace())
  for (const { id } of profiles) {
    const features = featuresOf(id)
    assert.equal(features.filter((f) => f.module === 'face').length, 3)
    const full = id === 'adult-parts'
    assert.equal(
      features.some((f) => f.module === 'classic'),
      full,
    )
    assert.equal(features.filter((f) => f.module === 'growth').length, full ? 0 : 7)
    const d = change(fresh(id), {
      'face/eyes': 0.5,
      'face/snout': -0.25,
      ...(full ? {} : { 'growth/ring': true, 'growth/horn': 'arch' }),
    })
    assert.deepEqual(checkDraft(JSON.parse(JSON.stringify(d)), true), d)
  }
})
