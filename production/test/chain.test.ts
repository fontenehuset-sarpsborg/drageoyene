import assert from 'node:assert/strict'
import test from 'node:test'
import { checkDragon, type RigReport } from '../src/assets/check.ts'
import { type GlbFacts, readGlb } from '../src/assets/glb.ts'
import { validateDragon } from '../src/assets/validate.ts'
import { architectures } from '../src/dragons/architectures.ts'
import { families } from '../src/dragons/families.ts'
import { makeGlb } from './make-glb.ts'

test('chain requires all spine joints, working jaw, hood, tail and water transitions', () => {
  const family = families.chain
  assert.ok(family)
  const facts = readGlb(makeGlb())
  const body = Array.from({ length: 40 }, (_, i) => (i < 10 ? `Body0${i}` : `Body${i}`))
  facts.skinned = ['Root', ...body, 'Tip', 'head', 'jaw', 'EyeL', 'EyeR', 'HoodL', 'HoodR']
  facts.nodes.push(...facts.skinned)
  facts.joints = facts.skinned.length
  facts.jaw = { underHead: true, weighted: true, bites: true }
  const clips = ['idle', 'walk', 'bite', 'flare', 'tail', 'rise', 'swim', 'settle']
  facts.clips = clips.map((name) => ({ name, start: 0, seconds: 2, tracks: 5 }))
  const errors = (patch: Partial<GlbFacts>) =>
    validateDragon(
      { ...facts, ...patch },
      { family, length: 6 },
      { openEdges: 0, pointsWithoutBone: 0, bonesInside: 1, lowest: {}, loopGap: {} },
    ).map((f) => f.id)
  assert.deepEqual(errors({}), [])
  for (const joint of facts.skinned) {
    assert.deepEqual(errors({ skinned: facts.skinned.filter((n) => n !== joint) }), ['bones'])
  }
  for (const clip of clips) {
    assert.deepEqual(errors({ clips: facts.clips.filter((c) => c.name !== clip) }), ['clips'])
  }
  assert.deepEqual(errors({ jaw: { underHead: true, weighted: true, bites: false } }), ['jaw-bite'])
})

test('procedural provenance is explicit and older reports keep their original provenance', () => {
  const bytes = makeGlb()
  const report: RigReport = {
    architecture: 'classic',
    stage: 'adult',
    variant: 'base',
    length: 6,
    source: { sha256: 'a'.repeat(64) },
    file: { name: 'model.glb', sha256: 'b'.repeat(64) },
    walkSpeed: 1,
    weights: { open_edges: 0, points_without_bone: 0, bones_inside: 1 },
    clips: Object.fromEntries(
      readGlb(bytes).clips.map(({ name, seconds }) => [name, { seconds, loop: true, lowest: 0, loopGap: 0 }]),
    ),
  }
  const original = checkDragon(bytes, report.file.sha256, report, architectures)
  const local = checkDragon(bytes, report.file.sha256, { ...report, method: 'procedural' }, architectures)
  assert.deepEqual(original.findings, [])
  assert.deepEqual(local.findings, [])
  assert.match(original.entry.origin, /Tripo/)
  assert.match(local.entry.origin, /procedural/)
  assert.doesNotMatch(local.entry.licence, /Tripo/)
})
