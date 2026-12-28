import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Vector3 } from 'three'
import { design, ridges } from './designs.mjs'
import { sculpt } from './sculpt.mjs'

// Four octagons and one tip. Invented sockets, no body or reference asset required.
function fixture() {
  const faces = []
  const at = (level, k) => level * 8 + (k % 8)
  for (let k = 0; k < 8; k++) {
    for (let l = 0; l < 3; l++) {
      const a = at(l, k),
        b = at(l, k + 1)
      faces.push(a, b, b + 8, a, b + 8, a + 8)
    }
    faces.push(at(3, k), at(3, k + 1), 32)
  }
  for (let k = 1; k < 7; k++) faces.push(0, k + 1, k)
  return Array.from({ length: 14 }, (_, j) => {
    const center = new Vector3(-0.3 * (j % 6), 1.8, j < 6 ? 0 : j < 10 ? -0.08 : 0.08)
    const base = Array.from({ length: 33 }, (_, k) => {
      const angle = (k * Math.PI) / 4,
        r = k === 32 ? 0 : 0.13
      return center
        .clone()
        .add(new Vector3(-r * Math.cos(angle), 0.16 * Math.floor(k / 8), r * Math.sin(angle)))
    })
    const index = Array.from({ length: 128 }, (_, k) => k % 33)
    return { base, index, center, off: 128 * j, faces, deltas: index.map(() => new Vector3()) }
  })
}
test('12 distinct profiles, deterministic after resizing', () => {
  const slots = fixture()
  assert.equal(ridges.length, 12)
  assert.equal(new Set(ridges.map((r) => r.id)).size, 12)
  const unique = new Set()
  for (const { id } of ridges) {
    const spec = design(id)
    const neutral = sculpt(slots, spec, 0, 0)
    unique.add(neutral.position.join(','))
    assert.notDeepEqual(neutral.position, sculpt(slots, spec, 1, 0).position)
    assert.notDeepEqual(neutral.position, sculpt(slots, spec, 0, 1).position)
    assert.deepEqual(neutral, sculpt(slots, spec, 0, 0))
  }
  assert.equal(unique.size, 12)
  assert.equal(design('unknown'), undefined)
})
test('all corners retain their root loop even at slider extremes', () => {
  const slots = fixture()
  for (const { id } of ridges) {
    for (const h of [-1, 1])
      for (const w of [-1, 1]) {
        const { position, normal } = sculpt(slots, design(id), h, w)
        assert(position.every(Number.isFinite) && normal.every(Number.isFinite))
        for (const { off, base, index } of slots) {
          for (const [k, point] of index.entries()) {
            const v = new Vector3().fromArray(position, (off + k) * 3)
            if (point < 8) assert(v.distanceTo(base[point]) < 1e-6)
            assert(v.equals(new Vector3().fromArray(position, (off + point) * 3)))
          }
        }
      }
  }
})
