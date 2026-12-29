import assert from 'node:assert/strict'
import test from 'node:test'
import { measurement, passes } from '../../../docs/development-center/pipeline/classic-proof.mjs'
import { installAges } from '../age-parts/index.mjs'
import { specials } from '../age-parts/specials.mjs'
import { change, checkDraft, createHistory, fresh, read } from '../dragon-creator-ui/drafts.mjs'
import { featuresOf } from '../dragon-creator-ui/features.mjs'
import { install, specialSet } from './bridge.mjs'

test('All Classic ages keep six non-library parts through recipe export and undo', (t) => {
  t.after(install())
  t.after(installAges())
  assert.equal(new Set(Object.values(specials).map((s) => s.id)).size, 6)
  for (const age of ['baby', 'young', 'adult', 'adult-parts']) {
    const modular = age === 'adult-parts'
    const patch = specialSet(modular ? 'classic' : 'growth')
    const original = fresh(age)
    const history = createHistory(original)
    const draft = change(original, patch)
    const back = checkDraft(JSON.parse(JSON.stringify(draft)), true)
    for (const [id, choice] of Object.entries(patch)) {
      const f = featuresOf(age).find((f) => f.id === id)
      const ids = f.options.map((o) => o.id)
      assert.equal(ids.length, modular ? 13 : 16)
      assert.equal(new Set(ids).size, ids.length)
      assert.equal(ids.at(-1), choice)
      assert.equal(read(back, id), choice)
    }
    history.commit(back)
    assert.deepEqual(history.undo(), original)
    assert.deepEqual(history.redo(), draft)
  }
})

test('A PC rehearsal, a stale result or a single failed motion cannot complete the phone step', () => {
  const clips = ['walk', 'flight', 'landing'].map((clip) => ({
    clip,
    frames: 600,
    ms: 10000,
    p95: 17,
    worst: 22,
    triangles: 24648,
  }))
  const ok = measurement(clips, true)
  assert.ok(passes(ok))
  assert.ok(!passes({ ...ok, version: 'previous' }))
  assert.ok(!passes(measurement(clips, false)))
  assert.ok(!passes(measurement(clips.slice(1), true)))
  for (const change of [{ ms: 9999 }, { frames: 549 }, { worst: 151 }, { p95: 35 }, { triangles: 0 }])
    assert.ok(!passes(measurement([clips[0], { ...clips[1], ...change }, clips[2]], true)))
})
