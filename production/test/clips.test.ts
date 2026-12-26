import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { installClips } from '../tools/clips.ts'
import { checkFormat } from '../tools/format.ts'

// In the donor the head is node zero. All the curves share one view with unrelated data.
function model(donor = false, change = '') {
  const head = donor ? 0 : 2
  const nodes = [
    { name: 'root', children: change === 'parent' ? [1, head] : [1] },
    { name: 'neck', ...(change === 'parent' ? {} : { children: [head] }) },
    { name: 'head', translation: [0, change === 'pose' ? 2 : 1, 0] },
  ]
  if (donor) nodes.reverse()
  const names = donor ? ['idle', 'strike', change === 'duplicate' ? 'idle' : 'unused'] : ['idle', 'walk']
  const data = [0, 1]
  const animations = names.map((name, i) => {
    data.push(0, 0, 0, (donor ? 10 : 1) + i, 0, 0)
    return {
      name,
      extras: { note: donor ? 'donor notes' : 'base notes' },
      samplers: [{ input: 0, output: i + 1, interpolation: donor ? 'STEP' : 'LINEAR' }],
      channels: [{ sampler: 0, target: { node: change === 'target' ? 3 : head, path: 'translation' } }],
    }
  })
  const marker = Buffer.from(donor ? 'DONOR BYTES!' : 'BASE BYTES!!')
  const curves = Buffer.concat([Buffer.from(new Float32Array(data).buffer), marker])
  const geometry = Buffer.from(new Float32Array([0, 0, 0, 1, 0, 0, 0, 1, 0]).buffer)
  const body = Buffer.concat([curves, geometry])
  const doc = {
    asset: { version: '2.0' },
    nodes: [...nodes, { name: change === 'ambiguous' ? 'head' : 'body', mesh: 0 }],
    skins: [{ joints: [2 - head, 1, head] }],
    scenes: [{ nodes: [2 - head, 3] }],
    scene: 0,
    meshes: [{ primitives: [{ attributes: { POSITION: names.length + 1 }, material: 0 }] }],
    materials: [{ name: donor ? 'donor' : 'base' }],
    animations,
    accessors: [
      { bufferView: 0, componentType: 5126, type: 'SCALAR', count: 2, min: [0], max: [1] },
      ...names.map((_, i) => ({
        bufferView: 0,
        byteOffset: 8 + i * 24,
        componentType: 5126,
        type: 'VEC3',
        count: 2,
      })),
      { bufferView: 1, componentType: 5126, type: 'VEC3', count: 3, min: [0, 0, 0], max: [1, 1, 0] },
    ],
    bufferViews: [
      { buffer: 0, byteLength: curves.length },
      { buffer: 0, byteOffset: curves.length, byteLength: geometry.length, target: 34962 },
    ],
    buffers: [{ byteLength: body.length }],
  }
  const json = JSON.stringify(doc)
  const size = Math.ceil(json.length / 4) * 4
  const header = Buffer.alloc(28 + size, 32)
  header.write('glTF')
  header.writeUInt32LE(2, 4)
  header.writeUInt32LE(header.length + body.length, 8)
  header.writeUInt32LE(size, 12)
  header.write('JSON', 16)
  header.write(json, 20)
  header.writeUInt32LE(body.length, 20 + size)
  header.writeUInt32LE(0x004e4942, 24 + size)
  return Buffer.concat([header, body])
}

test('replace and append by name, preserve base mesh and curves and copy only selected donor keys', async () => {
  const base = model(),
    donor = model(true)
  const names = ['strike', 'idle']
  const result = await installClips(base, donor, names)
  assert.deepEqual(await checkFormat(result), [])
  const end = 20 + result.readUInt32LE(12)
  const doc = JSON.parse(result.toString('utf8', 20, end))
  function floats(i: number) {
    const a = doc.accessors[i],
      view = doc.bufferViews[a.bufferView]
    const start = end + 8 + view.byteOffset + (a.byteOffset ?? 0)
    return Array.from({ length: a.count * 3 }, (_, k) => result.readFloatLE(start + 4 * k))
  }
  assert.equal(doc.materials[0].name, 'base')
  assert.deepEqual(floats(doc.meshes[0].primitives[0].attributes.POSITION), [0, 0, 0, 1, 0, 0, 0, 1, 0])
  assert.equal(result.includes('DONOR BYTES!'), false)
  assert.equal(result.includes('donor notes'), false)
  assert.equal(result.includes('base notes'), true)
  assert.deepEqual(
    doc.animations.map(({ name, channels, samplers }: (typeof doc.animations)[number]) => [
      name,
      channels[0].target.node,
      samplers[0].interpolation,
      floats(samplers[0].output)[3],
    ]),
    [
      ['idle', 2, 'STEP', 10],
      ['walk', 2, 'LINEAR', 2],
      ['strike', 2, 'STEP', 11],
    ],
  )
  assert.equal(doc.animations[0].samplers[0].input, doc.animations[2].samplers[0].input)
  assert.deepEqual(await installClips(result, donor, names), result)
})

test('incompatible, ambiguous or missing targets fail before writing', async () => {
  const base = model()
  for (const [change, error] of [
    ['pose', /rest pose/],
    ['parent', /parent/],
    ['ambiguous', /ambiguous/],
    ['target', /rig transform/],
    ['duplicate', /unique names/],
  ] as const)
    await assert.rejects(installClips(base, model(true, change), ['strike']), error)
  await assert.rejects(installClips(base, model(true), ['missing']), /Missing clip/)
  await assert.rejects(installClips(base, model(true), ['idle', 'idle']), /distinct/)
})

test('invalid time values in the binary chunk are rejected', async () => {
  const donor = model(true)
  donor.writeFloatLE(-1, 28 + donor.readUInt32LE(12))
  await assert.rejects(installClips(model(), donor, ['idle']), /ACCESSOR_ANIMATION_INPUT_NEGATIVE/)
})

test('CLI refuses to overwrite its input', () => {
  const folder = mkdtempSync(path.join(tmpdir(), 'clips-'))
  try {
    const file = path.join(folder, 'base.glb')
    const base = model()
    writeFileSync(file, base)
    const run = spawnSync(process.execPath, ['tools/clips.ts', file, file, file, 'idle'], {
      encoding: 'utf8',
    })
    assert.match(run.stderr, /EEXIST/)
    assert.deepEqual(readFileSync(file), base)
  } finally {
    rmSync(folder, { recursive: true, force: true })
  }
})
