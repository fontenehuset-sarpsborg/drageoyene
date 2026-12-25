import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { checkDragon, type RigReport } from '../src/assets/check.ts'
import { type GlbFacts, readGlb } from '../src/assets/glb.ts'
import { type AssetEntry, addAssets, assetId, stages } from '../src/assets/manifest.ts'
import { type Expected, type RigMeasures, validateDragon } from '../src/assets/validate.ts'
import { architectures, readArchitectures } from '../src/dragons/architectures.ts'
import { families } from '../src/dragons/families.ts'
import { checkFormat } from '../tools/format.ts'
import { makeGlb } from './make-glb.ts'

const family = families['quadruped-winged']
assert.ok(family)
const good = readGlb(makeGlb())
const rig: RigMeasures = {
  openEdges: 0,
  pointsWithoutBone: 0,
  bonesInside: 1,
  lowest: { walk: -0.03 },
  loopGap: { walk: 0 },
}
type Broken = { facts?: Partial<GlbFacts>; rig?: Partial<RigMeasures>; expected?: Partial<Expected> }
const verdict = (b: Broken) =>
  validateDragon({ ...good, ...b.facts }, { family, length: 6, ...b.expected }, { ...rig, ...b.rig }).map(
    (f) => `${f.level} ${f.id}`,
  )
const clip = { name: 'idle', start: 0, seconds: 1, tracks: 1 }
const others = good.clips.filter((c) => c.name !== 'idle')
const picture = { type: 'image/png', width: 512, height: 512, bytes: 9 }

test('the reader finds what is in the file', () => {
  assert.equal(good.triangles, 300)
  assert.equal(good.drawCalls, 1)
  assert.equal(good.joints, good.skinned.length)
  assert.deepEqual(good.max, [3, 4.4, 1.6])
  assert.equal(good.shiny, false)
  assert.equal(good.external, false)
  assert.equal(readGlb(makeGlb((g) => Object.assign(g, { extensionsRequired: ['X'] }))).extensions[0], 'X')
  assert.ok(
    readGlb(makeGlb((g) => Object.assign(g, { images: [{ uri: 'data:image/png;base64,AA' }] }))).external,
  )
  assert.ok(
    readGlb(makeGlb((g) => Object.assign(g, { materials: [{}] }))).shiny,
    'glTF counts missing as metal',
  )
  assert.throws(() => readGlb(makeGlb().slice(0, -4)), /cut short/)
  assert.throws(() => readGlb(new Uint8Array(40)), /Not a GLB/)
})

test('a correct dragon has nothing to answer for', () => assert.deepEqual(verdict({}), []))

// One case per rule. Take a rule out and its line fails.
const cases: [string, Broken][] = [
  ['error family', { expected: { family: { ...family, state: 'planned' } } }],
  ['error external', { facts: { external: true } }],
  ['error extension', { facts: { extensions: ['EXT_meshopt_compression'] } }],
  ['error skin', { facts: { skins: 2 } }],
  ['error influences', { facts: { influences: 8 } }],
  ['error shiny', { facts: { shiny: true } }],
  ['error bones', { facts: { skinned: good.skinned.filter((n) => n !== 'wingarm.L') } }],
  ['error sockets', { facts: { nodes: good.nodes.filter((n) => n !== 'socket.mouth') } }],
  ['error clips', { facts: { clips: others } }],
  ['error clip-empty', { facts: { clips: [...others, { ...clip, tracks: 0 }] } }],
  ['error clip-empty', { facts: { clips: [...others, { ...clip, seconds: 0 }] } }],
  ['error clip-start', { facts: { clips: [...others, { ...clip, start: 0.04 }] } }],
  ['error ground', { facts: { min: [-3, -1, -1.6] } }],
  ['error scale', { facts: { min: [-1, 0, -1.6], max: [1, 2, 1.6] } }],
  ['error centre', { facts: { min: [0, 0, -1.6], max: [6, 4.4, 1.6] } }],
  ['error open', { rig: { openEdges: 3 } }],
  ['error loose', { rig: { pointsWithoutBone: 1 } }],
  ['error fit', { rig: { bonesInside: 0.4 } }],
  ['error loop', { rig: { loopGap: { walk: 0.3 } } }],
  ['error loop', { rig: { loopGap: { walk: Number.NaN } } }],
  ['error picture', { facts: { images: [{ ...picture, width: 0, height: 0 }] } }],
  ['warning sinks', { rig: { lowest: { bite: -0.28 } } }],
  ['warning triangles', { facts: { triangles: 30_000 } }],
  ['warning draw-calls', { facts: { drawCalls: 4 } }],
  ['warning size', { facts: { bytes: 3_000_000 } }],
  ['warning texture', { facts: { images: [{ ...picture, width: 2048 }] } }],
]
for (const [wanted, broken] of cases)
  test(`caught: ${wanted}`, () => assert.deepEqual(verdict(broken), [wanted]))

test('a body may leave out its wings, but only if its architecture says so', () => {
  const grounded = {
    skinned: good.skinned.filter((n) => !n.startsWith('wing')),
    clips: good.clips.filter((c) => c.name !== 'flap'),
  }
  assert.deepEqual(verdict({ facts: grounded }), ['error bones', 'error clips'])
  assert.deepEqual(verdict({ facts: grounded, expected: { without: ['wings'] } }), [])
})

const report: RigReport = {
  architecture: architectures[0]?.id ?? '',
  stage: 'adult',
  variant: 'base',
  length: 6,
  source: { sha256: 's'.repeat(64) },
  file: { name: 'x.glb', sha256: 'a'.repeat(64) },
  walkSpeed: 1,
  weights: { open_edges: 0, points_without_bone: 0, bones_inside: 1 },
  clips: { idle: { seconds: 1.5, loop: true, lowest: 0, loopGap: 0 } },
}

test('a report belongs to one exact file', () => {
  const check = (sha: string, r = report) =>
    checkDragon(makeGlb(), sha, r, architectures).findings.map((f) => f.id)
  assert.deepEqual(check('a'.repeat(64)), [])
  assert.deepEqual(check('b'.repeat(64)), ['hash'])
  assert.deepEqual(check('a'.repeat(64), { ...report, weights: { ...report.weights, open_edges: 9 } }), [
    'open',
  ])
  const unmeasured = { ...report, clips: { idle: { seconds: 1.5, loop: true, lowest: 0 } } }
  assert.deepEqual(check('a'.repeat(64), unmeasured), ['loop'])
  assert.throws(() => check('a'.repeat(64), { ...report, stage: 'egg' }), /Unknown stage/)
  assert.throws(() => check('a'.repeat(64), { ...report, architecture: 'fish' }), /Unknown architecture/)
})

test('the official check of the format is heard', async () => {
  const broken = makeGlb((g) => Object.assign(g, { scene: 99 }))
  assert.ok(
    (await checkFormat(broken)).some((f) => f.level === 'error' && f.id === 'gltf' && /scene/.test(f.text)),
  )
})

test('new files never erase or inherit an approval', () => {
  const { entry } = checkDragon(makeGlb(), 'a'.repeat(64), report, architectures)
  const other = { ...entry, variant: 'storm', file: { sha256: 'c'.repeat(64), bytes: 1 } }
  const approved = addAssets([], [entry, other]).map((e): AssetEntry => ({ ...e, status: 'approved' }))
  assert.deepEqual(addAssets(approved, [entry]), approved, 'the same file changes nothing')
  const after = addAssets(approved, [{ ...entry, file: { sha256: 'd'.repeat(64), bytes: 2 } }])
  assert.deepEqual(
    after.map((e) => [e.variant, e.version, e.status]),
    [
      ['base', 1, 'approved'],
      ['base', 2, 'draft'],
      ['storm', 1, 'approved'],
    ],
  )
})

test('architectures are read strictly', () => {
  assert.equal(new Set(architectures.map((a) => a.id)).size, architectures.length)
  const one = { id: 'x1', name: null, proposal: '', family: 'quadruped-winged', mesh: 'none', needs: '' }
  assert.deepEqual(readArchitectures([{ ...one, without: ['wings'] }])[0]?.without, ['wings'])
  assert.throws(() => readArchitectures([one, one]), /twice/)
  assert.throws(() => readArchitectures([{ ...one, family: 'fish' }]), /unknown rig family/)
  assert.throws(() => readArchitectures([{ ...one, without: ['body'] }]), /goes without/)
})

test('the manifest in the repository holds together', () => {
  const { assets } = JSON.parse(readFileSync('data/assets.json', 'utf8')) as { assets: AssetEntry[] }
  assert.equal(new Set(assets.map((a) => `${a.id} ${a.version}`)).size, assets.length, 'one line per version')
  assert.equal(new Set(assets.map((a) => a.file.sha256)).size, assets.length, 'one line per file')
  for (const a of assets) {
    assert.equal(a.id, assetId(a))
    assert.ok(stages.includes(a.stage), a.id)
    assert.ok(
      architectures.some((x) => x.id === a.architecture && x.family === a.family),
      a.id,
    )
    assert.match(a.file.sha256, /^[0-9a-f]{64}$/)
  }
})
