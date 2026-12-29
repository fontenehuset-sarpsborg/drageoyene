import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import test from 'node:test'
import { paint, size } from '../apps/classic-horn-finish/paint.mjs'
import { bake, recipes, width } from '../apps/part-surfaces/index.mjs'

const maps = bake(),
  stride = width * width * 4
test('one shared mask and relief slice per recipe, all distinct', () => {
  assert.equal(width, 128)
  assert.equal(maps.count, 12)
  assert.equal(new Set(recipes.map((r) => r.key)).size, maps.count)
  for (const plane of [maps.masks, maps.relief]) {
    assert.equal(plane.byteLength, stride * maps.count)
    const slices = recipes.map((_, i) =>
      createHash('sha256')
        .update(plane.subarray(i * stride, (i + 1) * stride))
        .digest('hex'),
    )
    assert.equal(new Set(slices).size, maps.count)
  }
})

test('recolouring preserves all twelve base coats and relief at half resolution', () => {
  // Compare to the source painter, including wrap-adjacent columns and the tip.
  const { masks, relief } = maps
  for (const [i, r] of recipes.entries()) {
    const { color, extra } = paint(r.key, r.colors)
    const stops = r.colors.map((c) => [1, 3, 5].map((k) => Number.parseInt(c.slice(k, k + 2), 16)))
    let peak = 0,
      total = 0
    for (let y = 0; y < width; y++) {
      for (let x = 0; x < width; x++) {
        const p = i * stride + (y * width + x) * 4
        const a = 4 * (2 * y * size + 2 * x)
        function avg(buf, k) {
          return (buf[a + k] + buf[a + k + 4] + buf[a + k + 4 * size] + buf[a + k + 4 * size + 4]) / 4
        }
        const [b, c, d] = masks.subarray(p, p + 3)
        const e = Math.max(0, 255 - b - c - d),
          sum = b + c + d + e
        for (let k = 0; k < 3; k++) {
          const value = (stops[0][k] * b + stops[1][k] * c + stops[2][k] * d + stops[3][k] * e) / sum
          const err = Math.abs(value - avg(color, k))
          peak = Math.max(peak, err)
          total += err
        }
        assert.equal(masks[p + 3], Math.round(avg(color, 3)))
        for (let k = 0; k < 4; k++) assert.equal(relief[p + k], Math.round(avg(extra, k)))
      }
    }
    assert(
      peak < 3 && total / (width * width * 3) < 0.65,
      `${r.key}, peak ${peak}, mean ${total / (width * width * 3)}`,
    )
  }
})
