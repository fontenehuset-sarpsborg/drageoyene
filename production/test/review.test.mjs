import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { checkDragon } from '../src/assets/check.ts'
import { assetId } from '../src/assets/manifest.ts'
import { architectures } from '../src/dragons/architectures.ts'
import { makeGlb } from './make-glb.ts'

function fixture(t, broken = false) {
  const dir = mkdtempSync(path.join(tmpdir(), 'rig-review-'))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  const model = path.join(dir, 'dragon.glb')
  const manifest = path.join(dir, 'assets.json')
  const review = path.join(dir, 'review.json')
  // Complete the tiny rig fixture so it also passes Khronos validation.
  const bytes = makeGlb((g) => {
    g.accessors.push(
      { count: 10, type: 'VEC4', componentType: 5126 },
      { count: 300, type: 'VEC4', componentType: 5123 },
    )
    g.meshes[0].primitives[0].attributes.JOINTS_0 = 5
    g.nodes.push({ name: 'root', children: g.skins[0].joints })
    g.scene = broken ? 99 : 0
    g.scenes = [{ nodes: [g.nodes.length - 1, g.nodes.length - 2] }]
    for (const a of g.animations) {
      a.channels[0].sampler = 0
      a.channels[0].target.node = 0
      a.samplers[0].output = 4
    }
  })
  const hash = createHash('sha256').update(bytes).digest('hex')
  const report = {
    architecture: architectures[0].id,
    stage: 'adult',
    variant: 'base',
    length: 6,
    walkSpeed: 1,
    source: { sha256: 'a'.repeat(64) },
    file: { name: 'dragon.glb', sha256: hash },
    weights: { open_edges: 0, points_without_bone: 0, bones_inside: 1 },
    clips: Object.fromEntries(
      ['idle', 'walk', 'bite', 'flap'].map((name) => [
        name,
        { seconds: 1.5, loop: true, lowest: 0, loopGap: 0 },
      ]),
    ),
  }
  const { entry } = checkDragon(bytes, hash, report, architectures)
  const draft = { id: assetId(entry), version: 2, status: 'draft', ...entry }
  const prior = { ...draft, version: 1, file: { ...entry.file, sha256: 'b'.repeat(64) } }
  const decision = {
    key: `${draft.id}@2`,
    sha256: hash,
    status: 'approved',
    author: 'Maker',
    reviewer: 'Tester',
    technical: true,
    visual: true,
    attempts: 1,
    reason: 'Good motion',
    evidence: 'Flap at 50 %',
  }
  const write = (file, data) => writeFileSync(file, JSON.stringify(data))
  const rig = path.join(dir, 'dragon.report.json')
  writeFileSync(model, bytes)
  write(rig, report)
  write(manifest, { version: 1, assets: [prior, draft] })
  const read = () => JSON.parse(readFileSync(manifest, 'utf8')).assets
  const run = (patch = {}) => {
    write(review, { ...decision, ...patch })
    execFileSync(process.execPath, ['tools/review.mjs', review, model, '--manifest', manifest], {
      stdio: 'pipe',
    })
  }
  return { run, read, prior, draft, decision, report, update: (r) => write(rig, r) }
}

test('the review command records exactly one file version and never replaces an earlier decision', (t) => {
  const { run, read, prior, draft, decision } = fixture(t)
  run()
  assert.throws(() => run({ reason: 'Changed' }), /cannot be replaced/)
  assert.deepEqual(read(), [prior, { ...draft, review: decision }])
})

test('an independent reviewer can park a technically valid file after three visual failures', (t) => {
  const { run, read } = fixture(t)
  const parked = { visual: false, status: 'parked', attempts: 3 }
  assert.throws(() => run({ ...parked, attempts: 2 }), /Invalid review/)
  run(parked)
  assert.equal(read()[1].review.status, 'parked')
})

test('wrong bytes, extra private fields and failed checks never change the manifest', (t) => {
  const { run, read, prior, draft, report, update } = fixture(t)
  assert.throws(() => run({ sha256: 'c'.repeat(64) }), /Invalid review/)
  assert.throws(() => run({ ownerNote: 'private' }), /Invalid review/)
  update({ ...report, walkSpeed: 2 })
  assert.throws(() => run(), /differs.*walkSpeed/)
  update({ ...report, weights: { ...report.weights, open_edges: 4 } })
  assert.throws(() => run(), /failed: open/)
  assert.deepEqual(read(), [prior, draft])
  const broken = fixture(t, true)
  assert.throws(() => broken.run(), /failed: gltf/)
  assert.deepEqual(broken.read(), [broken.prior, broken.draft])
})
