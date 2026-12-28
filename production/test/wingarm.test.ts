import assert from 'node:assert/strict'
import test from 'node:test'
import { type GlbFacts, readGlb } from '../src/assets/glb.ts'
import { validateDragon } from '../src/assets/validate.ts'
import { architectures, readArchitectures } from '../src/dragons/architectures.ts'
import { families } from '../src/dragons/families.ts'
import { makeGlb } from './make-glb.ts'

const family = families['biped-wingarm']
assert.ok(family)
// An independent description of the smallest export. Keep private geometry out of the suite.
const paired = ['shoulder', 'hock', 'wingarm', 'wingfore', 'leading', 'wrist', 'wingfinger1', 'wingfinger2']
const bones = [
  'root',
  'chest',
  'sternum',
  'neck2',
  'head',
  'jaw',
  'tail1',
  'tail3',
  'tail5',
  ...paired.flatMap((bone) => [`${bone}.L`, `${bone}.R`]),
]
const sockets = ['socket.mouth', 'socket.crown', 'socket.hit', 'socket.back', 'socket.tailtip']
const clips = ['idle', 'walk', 'bite', 'takeoff', 'hover', 'flight', 'glide', 'landing'].map((name) => ({
  name,
  start: 0,
  seconds: 1.2,
  tracks: 1,
}))
const jaw = { underHead: true, weighted: true, bites: true }
const facts: GlbFacts = {
  ...readGlb(makeGlb()),
  skinned: bones,
  nodes: [...bones, ...sockets],
  joints: bones.length,
  clips,
  jaw,
}
const errors = (overrides: Partial<GlbFacts> = {}) =>
  validateDragon(
    { ...facts, ...overrides },
    { family, length: 6 },
    {
      openEdges: 0,
      pointsWithoutBone: 0,
      bonesInside: 1,
      lowest: {},
      loopGap: {},
    },
  ).map((f) => f.id)

test('wing arms carry the body and cannot be removed as extra wings', () => {
  const body = architectures.find((a) => a.slots.includes('wingarm'))
  assert.ok(body)
  assert.equal(body.family, family.id)
  for (const without of [['wings'], ['body'], [['body']], ['constructor']])
    assert.throws(() => readArchitectures([{ ...body, without }]), /goes without/)
  assert.throws(() => readArchitectures([{ ...body, family: 'constructor' }]), /unknown rig family/)
  assert.deepEqual(errors(), [])
  const extra = ['tail2', 'tail4', 'toes.L', 'toes.R', 'web.L', 'web.R']
  assert.deepEqual(
    errors({
      skinned: [...bones, ...extra],
      nodes: [...facts.nodes, ...extra],
      joints: bones.length + extra.length,
    }),
    [],
  )
})

test('a named node cannot replace a missing wing-arm or hind-leg joint in the skin', () => {
  for (const missing of bones) {
    assert.deepEqual(errors({ skinned: bones.filter((name) => name !== missing) }), ['bones'], missing)
  }
})

test('each attachment and each ground or air clip is required', () => {
  for (const missing of sockets)
    assert.deepEqual(errors({ nodes: facts.nodes.filter((name) => name !== missing) }), ['sockets'], missing)
  for (const missing of clips)
    assert.deepEqual(errors({ clips: clips.filter((clip) => clip !== missing) }), ['clips'], missing.name)
})

test('the required jaw must be attached, weighted and animated', () => {
  assert.deepEqual(errors({ jaw: { ...jaw, underHead: false } }), ['jaw-parent'])
  assert.deepEqual(errors({ jaw: { ...jaw, weighted: false } }), ['jaw-weights'])
  assert.deepEqual(errors({ jaw: { ...jaw, bites: false } }), ['jaw-bite'])
})
