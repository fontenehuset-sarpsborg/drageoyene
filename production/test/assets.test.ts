import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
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
  clips: Object.fromEntries(
    good.clips.map(({ name, seconds }) => [name, { seconds, loop: name !== 'bite', lowest: 0, loopGap: 0 }]),
  ),
}

test('a report belongs to one exact file', () => {
  const check = (sha: string, r = report) =>
    checkDragon(makeGlb(), sha, r, architectures).findings.map((f) => f.id)
  assert.deepEqual(check('a'.repeat(64)), [])
  assert.deepEqual(check('b'.repeat(64)), ['hash'])
  assert.deepEqual(check('a'.repeat(64), { ...report, weights: { ...report.weights, open_edges: 9 } }), [
    'open',
  ])
  const unmeasured = { ...report, clips: { ...report.clips, idle: { seconds: 1.5, loop: true, lowest: 0 } } }
  assert.deepEqual(check('a'.repeat(64), unmeasured), ['loop'])
  assert.throws(() => check('a'.repeat(64), { ...report, stage: 'egg' }), /Unknown stage/)
  assert.throws(() => check('a'.repeat(64), { ...report, variant: 'b'.repeat(65) }), /Invalid variant/)
  assert.doesNotThrow(() => check('a'.repeat(64), { ...report, variant: 'b'.repeat(64) }))
  assert.throws(() => check('a'.repeat(64), { ...report, architecture: 'fish' }), /Unknown architecture/)
})

test('every GLB clip must appear exactly once with its measured duration in the report', () => {
  const errors = (clips: RigReport['clips'], file = makeGlb()) =>
    checkDragon(file, report.file.sha256, { ...report, clips }, architectures).findings.map((f) => f.id)
  const { bite, ...missing } = report.clips
  assert.ok(bite)
  assert.deepEqual(errors(missing), ['report-missing'])
  assert.deepEqual(errors({ ...report.clips, extra: bite }), ['report-extra'])
  for (const seconds of [1, Number.NaN]) {
    assert.deepEqual(errors({ ...report.clips, bite: { ...bite, seconds } }), ['report-duration'])
  }
  assert.deepEqual(errors({ ...report.clips, bite: { ...bite, seconds: bite.seconds + 0.0004 } }), [])
  const duplicate = makeGlb((g) => {
    const clips = g.animations as unknown[]
    clips.push(clips[0])
  })
  assert.deepEqual(errors(report.clips, duplicate), ['clip-duplicate'])
})

test('one Playground packs earlier adult exports, babies and variants with their own walking speeds', (t) => {
  const folder = mkdtempSync(path.join(tmpdir(), 'dragon-playground-'))
  t.after(() => rmSync(folder, { recursive: true, force: true }))
  const output = path.join(folder, 'playground.html')
  const arch = report.architecture
  const expected = [
    { stage: 'adult', variant: 'base', walkSpeed: 1.2 },
    { stage: 'baby', variant: 'base', walkSpeed: 0.75 },
    { stage: 'baby', variant: 'dawn', walkSpeed: 0.9 },
  ] as const
  for (const item of expected) {
    const id = assetId({ architecture: arch, ...item })
    const name = item.stage === 'adult' ? arch : id
    const glb = makeGlb((g) => Object.assign(g, { extras: { id } }))
    const file = { name: `${name}.glb`, sha256: createHash('sha256').update(glb).digest('hex') }
    writeFileSync(path.join(folder, file.name), glb)
    writeFileSync(path.join(folder, `${name}.report.json`), JSON.stringify({ ...report, ...item, file }))
  }
  const pack = (...args: string[]) => {
    execFileSync(process.execPath, ['tools/playground.ts', folder, output, ...args], { stdio: 'pipe' })
    const line = readFileSync(output, 'utf8').match(/const __PACKED=(\[.*?\]);/)?.[1]
    assert.ok(line)
    const packed: { id: string; title: string; walkSpeed: number; glb: string }[] = JSON.parse(line)
    return packed.map(({ id, walkSpeed, glb }) => {
      assert.ok(Buffer.from(glb, 'base64').includes(id))
      return [id, walkSpeed]
    })
  }
  const all = expected.map((item) => [assetId({ architecture: arch, ...item }), item.walkSpeed])
  assert.deepEqual(pack(), all)
  assert.deepEqual(pack(`${arch}=Adult`, `${arch}-baby-dawn=Dawn`), [all[0], all[2]])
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

// Two joints with different indices in the skin and the scene. Use real interleaved
// joint ids and weights, then a pair of quaternion keys in the same BIN chunk.
function hinged(fault = '') {
  const payload = Buffer.alloc(60)
  payload[0] = fault === 'wrong-joint' ? 1 : 0
  payload[1] = 1
  payload.writeFloatLE(fault === 'unweighted' ? 0 : 1, 4)
  payload.writeFloatLE(fault === 'unweighted' ? 1 : 0, 8)
  payload.writeFloatLE(1, 20 + 12)
  payload.writeFloatLE(fault === 'constant' ? 0 : 0.6, 36 + 8)
  payload.writeFloatLE(fault === 'constant' ? -1 : 0.8, 36 + 12)
  payload.writeFloatLE(1.5, 56)
  const file = makeGlb((g) => {
    const head = g.nodes.findIndex((n) => n.name === 'head')
    const jaw = g.nodes.push({ name: 'jaw' }) - 1
    Object.assign(g.nodes[fault === 'parent' ? 0 : head] ?? {}, { children: [jaw] })
    const skin = (g.skins as { joints: number[] }[])[0]
    assert.ok(skin)
    skin.joints.unshift(jaw)
    g.bufferViews = [
      { buffer: 0, byteOffset: 0, byteLength: 20, byteStride: 20 },
      { buffer: 0, byteOffset: 20, byteLength: 32 },
      { buffer: 0, byteOffset: 52, byteLength: 8 },
    ]
    g.buffers = [{ byteLength: payload.length }]
    const access = g.accessors as unknown[]
    access.push(
      { bufferView: 0, count: 1, type: 'VEC4', componentType: 5121 },
      { bufferView: 0, byteOffset: 4, count: 1, type: 'VEC4', componentType: 5126 },
      { bufferView: 1, count: 2, type: 'VEC4', componentType: 5126 },
      { bufferView: 2, count: 2, type: 'SCALAR', componentType: 5126, min: [0], max: [1.5] },
    )
    g.meshes = [
      { primitives: [{ attributes: { POSITION: 0, WEIGHTS_0: 5, JOINTS_0: 4 }, indices: 1, material: 0 }] },
    ]
    const bite = (g.animations as { name: string }[]).find((c) => c.name === 'bite')
    assert.ok(bite)
    Object.assign(bite, {
      samplers: [{ input: 7, output: 6 }],
      channels: [
        {
          sampler: 0,
          target: {
            path: fault === 'translation' ? 'translation' : 'rotation',
            node: fault === 'wrong-target' ? head : jaw,
          },
        },
      ],
    })
  })
  const header = Buffer.alloc(8)
  header.writeUInt32LE(payload.length)
  header.writeUInt32LE(0x004e4942, 4)
  const out = Buffer.concat([file, header, payload])
  out.writeUInt32LE(out.length, 8)
  return out
}

test('a jaw is optional on old files and enforced on every export that requests it', () => {
  const errors = (file: Uint8Array, modules = ['jaw']) =>
    checkDragon(file, report.file.sha256, { ...report, modules }, architectures).findings.map((x) => x.id)
  assert.deepEqual(errors(makeGlb(), []), [])
  assert.deepEqual(errors(makeGlb()), ['bones'])
  assert.deepEqual(errors(hinged()), [])
  assert.deepEqual(errors(hinged(), ['jwa']), ['modules'])
  assert.deepEqual(errors(hinged(), ['jaw', 'jaw']), ['modules'])
  for (const [fault, expected] of [
    ['parent', 'jaw-parent'],
    ['wrong-joint', 'jaw-weights'],
    ['unweighted', 'jaw-weights'],
    ['wrong-target', 'jaw-bite'],
    ['translation', 'jaw-bite'],
    ['constant', 'jaw-bite'],
  ] as const)
    assert.deepEqual(errors(hinged(fault)), [expected], fault)
})

test('a clip needs a loop flag and only a one-shot may carry a normalized impact', () => {
  const { bite, idle } = report.clips
  assert.ok(bite && idle)
  const check = (clips: RigReport['clips']) =>
    checkDragon(
      makeGlb(),
      report.file.sha256,
      { ...report, clips: { ...report.clips, ...clips } },
      architectures,
    ).findings.map((f) => f.id)
  for (const hitAt of [0, -1, NaN, 1.01])
    assert.deepEqual(check({ bite: { ...bite, hitAt } }), ['report-hit'])
  assert.deepEqual(check({ idle: { ...idle, hitAt: 0.46 } }), ['report-hit'])
  assert.deepEqual(check({ idle: { ...idle, loop: false } }), ['report-loop'])
  assert.deepEqual(check({ bite: { ...bite, hitAt: 1 } }), [])
})

test('expression shortcuts select an actual frame on the exact revision', () => {
  const pose = { clip: 'bite', label: 'Fokus', at: 0.31 }
  const check = (expressions: NonNullable<RigReport['expressions']>) =>
    checkDragon(makeGlb(), report.file.sha256, { ...report, expressions }, architectures)
  assert.deepEqual(check([pose]).entry.expressions, [pose])
  for (const bad of [
    [pose, pose],
    [{ ...pose, label: ' ' }],
    [{ ...pose, clip: 'missing' }],
    ...[-1, 1, NaN].map((at) => [{ ...pose, at }]),
  ]) {
    const result = check(bad)
    assert.ok(result.findings.some((f) => f.id === 'report-expression'))
    assert.equal(result.entry.expressions, undefined)
  }
})

test('built bodies accept only adult in authoring and intake', () => {
  const built = architectures.find((a) => a.lifecycle === 'built')
  assert.ok(built)
  assert.throws(() => readArchitectures([{ ...built, stages: ['young', 'adult'] }]), /invalid stages/)
  for (const stage of ['baby', 'young']) {
    assert.throws(
      () =>
        checkDragon(makeGlb(), 'a'.repeat(64), { ...report, architecture: built.id, stage }, architectures),
      /Unsupported stage/,
    )
  }
})
