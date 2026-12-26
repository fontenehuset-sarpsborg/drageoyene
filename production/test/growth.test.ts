import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { first, framing, motions, order, panels, studyFrame } from '../apps/playground/growthPlan.ts'
import { looks, preset } from '../apps/playground/recipe.ts'
import { stages } from '../src/assets/manifest.ts'

test('growth strip has continuous edges and leaves the age picker clear at both phone widths', () => {
  for (const width of [304, 320, 374, 390, 517, 810]) {
    for (const ratio of [1, 1.125, 1.5, 2]) {
      const w = Math.round(width * ratio),
        h = Math.round(347 * ratio)
      const { top, detail } = panels(w, h, 100 * ratio, 46 * ratio)
      let offset = 0
      for (const rect of top) {
        assert.equal(rect.left, offset)
        assert.equal(rect.height + rect.bottom, h)
        assert(rect.bottom >= detail.height + Math.round(46 * ratio))
        assert(Math.abs(w / 3 - rect.width) < 1)
        offset += rect.width
      }
      assert.equal(offset, w)
      assert.equal(detail.width, w)
    }
  }
})
test('the stage is a view, not a species recipe or movement edit', () => {
  assert.deepEqual([...order].reverse(), stages)
  for (const motion of motions)
    for (const look of looks)
      for (const reduced of [true, false]) {
        const settings = Object.freeze({ ...first, look, motion, reduced, time: 0.34, angle: 1.4 })
        const group = order.map((stage) => studyFrame(settings, stage))
        for (const { recipe, pose, motion: direct } of group) {
          assert.equal(pose.time, 0.34)
          assert.equal(pose.angle, 1.4)
          assert.equal(pose.reduced, reduced)
          assert.equal(direct ?? pose.action, motion)
          assert.deepEqual({ ...recipe, size: 1 }, preset(look))
        }
        assert.deepEqual(
          group.map((f) => f.recipe.size),
          [0.68, 0.84, 1],
        )
        assert.deepEqual(group[2]?.recipe, preset(look))
      }
})
test('the contact baseline is common and the inspection camera never changes the strip', () => {
  for (const motion of motions)
    for (const angle of [0, 0.49, Math.PI / 2, Math.PI]) {
      const g = { ...first, motion, angle }
      for (const age of order) {
        const p = framing(g, age, false)
        assert.equal(p.follow, false)
        assert(Math.abs(p.y / p.height - 0.424) < 1e-8)
        assert.deepEqual(p, framing({ ...g, selected: age }, age, false))
        assert.deepEqual(framing({ ...g, equal: true }, age, false), framing(g, age, true))
        assert.equal(framing({ ...g, head: true }, age, false).follow, true)
      }
      assert(framing(g, 'baby', false).height > framing(g, 'young', false).height)
      assert(framing(g, 'young', false).height > framing(g, 'adult', false).height)
    }
})
test('the growth sheet offers exactly the supported ages, actions and looks', () => {
  const html = readFileSync(new URL('../apps/playground/growth.html', import.meta.url), 'utf8')
  assert.deepEqual(
    [...html.matchAll(/data-stage="([^"]+)"/g)].map((x) => x[1]),
    order,
  )
  assert.deepEqual(
    [...html.matchAll(/option value="([^"]+)"/g)].map((x) => x[1]),
    [...motions, ...looks],
  )
  assert.doesNotMatch(html, /data:model|data:image|\.glb|localStorage|indexedDB/)
})
