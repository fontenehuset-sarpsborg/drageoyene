import assert from 'node:assert/strict'
import test from 'node:test'
import { profiles, wyvernProfiles } from '../dragon-creator-model/index.mjs'
import { change, checkDraft, fresh } from '../dragon-creator-ui/drafts.mjs'
import { featuresOf, modulesFor } from '../dragon-creator-ui/features.mjs'
import {
  bindWyvern,
  installWyvern,
  wyvernCrown,
  wyvernExamples,
  wyvernFeatures,
  wyvernTrial,
} from './index.mjs'
import { activeRows, biteProfile } from './motion.mjs'
import { order } from './registry.mjs'

test('Wyvern registration leaves standalone Classic unchanged', () => {
  const old = profiles
  const uninstall = installWyvern()
  try {
    assert.deepEqual(profiles, [...old, ...wyvernProfiles])
    assert.throws(installWyvern)
    for (const p of old)
      assert.equal(
        modulesFor(p).some((m) => m.id === 'wyvern'),
        false,
      )
    for (const p of wyvernProfiles) {
      assert.deepEqual(
        modulesFor(p).map((m) => m.id),
        ['wyvern'],
      )
      assert.equal(featuresOf(p.id).length, wyvernFeatures.length + 1)
      const forged = { ...p, sha256: old[0].sha256 }
      assert.throws(() => bindWyvern({ profile: forged }), /Unrecognized/)
    }
  } finally {
    uninstall()
  }
  assert.equal(profiles, old)
})

test('All six slots offer twelve interchangeable parts plus one original extra across ages', () => {
  const uninstall = installWyvern()
  try {
    assert.equal(order.length, 6)
    assert.equal(wyvernExamples.length, 12)
    assert.equal(new Set(Object.values(wyvernCrown)).size, 6)
    for (const key of order) {
      const f = wyvernFeatures.find((x) => x.id === key)
      assert.equal(f.options.length, 14)
      const picks = new Set(wyvernExamples.map((e) => e.patch['wyvern/' + key]))
      assert.deepEqual(picks, new Set(f.options.slice(1, 13).map((o) => o.id)))
      assert.equal(wyvernTrial['wyvern/' + key], f.options[13].id)
    }
    for (const { id } of wyvernProfiles) {
      const start = fresh(id)
      for (const patch of [...wyvernExamples.map((e) => e.patch), wyvernTrial]) {
        const draft = change(start, patch)
        assert.deepEqual(checkDraft(JSON.parse(JSON.stringify(draft)), true), draft)
        const values = draft.extras.wyvern.values
        for (const key of order) assert.equal(values[key], patch['wyvern/' + key])
      }
      assert.deepEqual(start, fresh(id))
    }
  } finally {
    uninstall()
  }
})

test('Bite blends only scheduled actions and closes before clip end', () => {
  const live = {
    enabled: true,
    time: 0.31,
    isScheduled: () => true,
    getEffectiveWeight: () => 0.3,
    getClip: () => ({ duration: 1 }),
  }
  assert.deepEqual(
    activeRows([
      ['bite', live],
      ['wyvern', live],
      ['flight', { ...live, enabled: false }],
      ['idle', { ...live, isScheduled: () => false }],
    ]),
    [{ name: 'bite', time: 0.31, duration: 1, weight: 0.3 }],
  )
  assert.equal(biteProfile(0), 0)
  assert.equal(biteProfile(0.31), 1)
  assert.equal(biteProfile(0.347), 1)
  assert.ok(biteProfile(0.4) > 0 && biteProfile(0.4) < 1)
  assert.equal(biteProfile(0.46), 0)
  assert.equal(biteProfile(1), 0)
})
