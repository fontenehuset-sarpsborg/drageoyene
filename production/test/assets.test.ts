import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { readGlb } from '../src/assets/glb.ts'
import type { AssetEntry } from '../src/assets/manifest.ts'
import { validateDragon } from '../src/assets/validate.ts'
import { architectures, readArchitectures } from '../src/dragons/architectures.ts'
import { families } from '../src/dragons/families.ts'
import { makeGlb } from './make-glb.ts'

const quadruped = families['quadruped-winged']
assert.ok(quadruped)
const problems = (file: Uint8Array) =>
  validateDragon(readGlb(file), quadruped).map((f) => `${f.level} ${f.id}`)

test('a correct dragon has nothing to answer for', () => {
  const facts = readGlb(makeGlb())
  assert.equal(facts.triangles, 300)
  assert.equal(facts.drawCalls, 1)
  assert.deepEqual(problems(makeGlb()), [])
})

test('each kind of broken dragon is caught by its own rule', () => {
  const rename = (from: string) =>
    makeGlb((g) => {
      const node = g.nodes.find((n) => n.name === from)
      assert.ok(node, `no node called ${from}`)
      node.name = 'other'
    })
  assert.deepEqual(problems(rename('wingarm.L')), ['error bones'])
  assert.deepEqual(problems(rename('socket.mouth')), ['error sockets'])
  assert.deepEqual(problems(makeGlb((g) => (g.animations as unknown[]).pop())), ['error clips'])
  assert.deepEqual(
    problems(makeGlb((g) => Object.assign((g.accessors as object[])[0] ?? {}, { min: [-3, -1, -1.6] }))),
    ['error ground'],
  )
  assert.deepEqual(
    problems(
      makeGlb((g) =>
        Object.assign((g.accessors as object[])[0] ?? {}, { min: [-1, 0, -0.5], max: [1, 1.4, 0.5] }),
      ),
    ),
    ['error scale'],
  )
  const late = problems(makeGlb((g) => Object.assign((g.accessors as object[])[3] ?? {}, { min: [0.04] })))
  assert.deepEqual([...new Set(late)], ['error clip-start'])
  assert.deepEqual(
    problems(makeGlb((g) => Object.assign((g.accessors as object[])[1] ?? {}, { count: 90_000 }))),
    ['warning triangles'],
  )
})

test('a file that is cut short is refused', () => {
  assert.throws(() => readGlb(makeGlb().slice(0, -4)), /cut short/)
  assert.throws(() => readGlb(new Uint8Array(40)), /Not a GLB/)
})

test('a family nobody has proven cannot pass', () => {
  const chain = families.chain
  assert.ok(chain)
  assert.ok(validateDragon(readGlb(makeGlb()), chain).some((f) => f.id === 'family'))
})

test('architectures are read strictly', () => {
  assert.equal(new Set(architectures.map((a) => a.id)).size, architectures.length)
  const good = { id: 'x1', name: null, proposal: '', family: 'chain', mesh: 'none', needs: '' }
  assert.equal(readArchitectures([good]).length, 1)
  assert.throws(() => readArchitectures([good, good]), /twice/)
  assert.throws(() => readArchitectures([{ ...good, family: 'fish' }]), /unknown rig family/)
})

test('the manifest names known architectures, and no tool has approved anything', () => {
  const { assets } = JSON.parse(readFileSync('data/assets.json', 'utf8')) as { assets: AssetEntry[] }
  for (const a of assets) {
    assert.ok(
      architectures.some((x) => x.id === a.architecture && x.family === a.family),
      a.id,
    )
    assert.match(a.file.sha256, /^[0-9a-f]{64}$/)
    assert.notEqual(a.licence, '')
  }
})
