import assert from 'node:assert/strict'
import { test } from 'node:test'
import { change, checkDraft, createHistory, fresh, read } from '../dragon-creator-ui/drafts.mjs'
import { featuresOf, moduleFiles } from '../dragon-creator-ui/features.mjs'
import { examples, features, install } from './bridge.mjs'
import { gearFeatures, resolveGear } from './gear.mjs'

const adult = 'adult-parts'
test('Classic editor exposes only real controls and ten complete, undoable recipes', (t) => {
  t.after(install())
  const slots = gearFeatures.filter((f) => f.type === 'choice')
  assert.equal(slots.length, 12)
  assert.equal(
    slots.reduce((n, f) => n + f.options.length - 1, 0),
    36,
  )
  assert.equal(features.filter((f) => f.id.endsWith('Finish') && f.options.length === 13).length, 7)
  assert.equal(new Set(features.map((f) => f.id)).size, features.length)
  assert.equal(moduleFiles().length, 11)
  for (const age of ['baby', 'young', 'adult']) assert(!featuresOf(age).some((f) => f.module === 'classic'))
  const history = createHistory(fresh(adult))
  assert.equal(new Set(examples.map((x) => x.patch['classic/fx'])).size, 10)
  for (const { patch } of examples) {
    const draft = change(fresh(adult), patch)
    assert.deepEqual(checkDraft(JSON.parse(JSON.stringify(draft)), true), draft)
    assert.deepEqual(resolveGear(draft.extras.classic.values).held, [])
    for (const [id, value] of Object.entries(patch)) assert.equal(read(draft, id), value)
    history.commit(draft)
  }
  for (let i = 8; i >= 0; i--)
    assert.equal(read(history.undo(), 'classic/wing'), examples[i].patch['classic/wing'])
  assert.deepEqual(history.undo(), fresh(adult))
})
test('removing an obstruction brings back rather than discards the held selection', () => {
  const v = {
    clotheschest: 'crystal',
    armorchest: 'lion',
    clothescape: 'aurora',
    ridge: 'shell',
    jewelryhorn: 'sun',
    horn: 'leaf',
    jewelryneck: 'pearls',
    clothesscarf: 'fern',
  }
  assert.deepEqual(resolveGear(v).held.sort(), ['clothescape', 'clotheschest', 'jewelryhorn', 'jewelryneck'])
  const state = resolveGear({
    ...v,
    armorchest: 'none',
    ridge: 'classic',
    horn: 'sweep',
    clothesscarf: 'none',
  })
  assert.deepEqual(state.bySlot, {
    clothes: { chest: 'crystal', cape: 'aurora' },
    jewelry: { horn: 'sun', neck: 'pearls' },
    armor: {},
  })
  assert.deepEqual(resolveGear().held, [])
})
