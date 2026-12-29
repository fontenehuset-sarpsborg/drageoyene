import assert from 'node:assert/strict'
import test from 'node:test'
import manifest from '../data/assets.json' with { type: 'json' }
import { type GlbFacts, readGlb } from '../src/assets/glb.ts'
import { validateDragon } from '../src/assets/validate.ts'
import { architectures } from '../src/dragons/architectures.ts'
import { families } from '../src/dragons/families.ts'
import { makeGlb } from './make-glb.ts'

test('Drake drops only the wing module and keeps the jaw, leg and fit checks', () => {
  const drake = architectures.find((a) => a.id === 'drake')
  assert.ok(drake)
  const family = families[drake.family]
  assert.ok(family)
  const facts = readGlb(makeGlb())
  facts.skinned = [...facts.skinned.filter((name) => !name.startsWith('wing')), 'jaw']
  facts.clips = facts.clips.filter((c) => c.name !== 'flap')
  facts.jaw = { underHead: true, weighted: true, bites: true }
  const errors = (patch: Partial<GlbFacts>, without = drake.without, bonesInside = 1) =>
    validateDragon(
      { ...facts, ...patch },
      { family, without, modules: ['jaw'], length: 6 },
      { openEdges: 0, pointsWithoutBone: 0, bonesInside, lowest: {}, loopGap: {} },
    ).map((f) => f.id)
  assert.deepEqual(errors({}), [])
  assert.deepEqual(errors({}, []), ['bones', 'clips'])
  assert.deepEqual(errors({ skinned: facts.skinned.filter((name) => name !== 'hand.L') }), ['bones'])
  assert.deepEqual(errors({ jaw: { ...facts.jaw, bites: false } }), ['jaw-bite'])
  assert.deepEqual(errors({}, drake.without, 0.83), ['fit'])
})

test('the first Drake base entry identifies the checked motion 4 file, separate from its source', () => {
  const first = manifest.assets.find((m) => m.id === 'drake-adult-base' && m.version === 1)
  assert.ok(first)
  assert.equal(first.file.sha256, 'b0fbafdecf83b5ea1b5a8cbd4cdb7cab3783f87386a888e957e2764f5a80ab38')
  assert.equal(first.source.sha256, 'd8633a9729392973d25999682b0ef884efb8ef86f714e258f56cc36a407634d1')
  assert.deepEqual(
    first.clips.map((clip) => clip.name),
    ['idle', 'shift', 'walk', 'lift', 'neck', 'bite', 'gape', 'tail'],
  )
})
