import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { plans } from '../apps/architecture-foundation/index.mjs'
import { readPartGuides } from '../apps/architecture-foundation/part-guides.mjs'

test('each planned age has two separate fitting instructions', () => {
  const guides = readPartGuides()
  assert.deepEqual(
    Object.keys(guides),
    plans.map((p) => p.id),
  )
  for (const { id, stages } of plans) {
    assert.deepEqual(Object.keys(guides[id]), stages)
    for (const record of Object.values(guides[id])) {
      assert.notEqual(record.create, record.adapt)
      assert.deepEqual(Object.keys(record), ['create', 'adapt'])
    }
  }
  assert.deepEqual(Object.keys(guides.mech), ['adult'])
  assert.equal(Object.values(guides).flatMap((a) => Object.values(a)).length, 28)
})
test('missing ages and misplaced or incomplete fitting instructions cannot silently reach another age', () => {
  const src = readFileSync(new URL('../docs/PART_FITTING.md', import.meta.url), 'utf8')
  for (const edit of [
    src.replace('## Wyvern', '## Classic'),
    src.replace('| Baby |', '| Young |'),
    src.replace(/^\| Young .*$/m, ''),
    src.replace(/^\| Adult \|[^|]+\|/m, '| Adult | |'),
  ])
    assert.throws(() => readPartGuides(edit))
})
