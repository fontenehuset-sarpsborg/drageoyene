import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import { actions, livingFrame, start } from '../apps/playground/living.ts'
import { base, looks, preset, readRecipe, themes } from '../apps/playground/recipe.ts'
import { createSteam } from '../apps/playground/steam.ts'
import { createTip, reshapeTail } from '../apps/playground/tail.ts'
import register from '../data/assets.json' with { type: 'json' }
import eyes from '../data/eyelids.json' with { type: 'json' }

test('creator binds one calibrated revision with eyes and the expected triangle count', () => {
  const records = register.assets.filter((a) => `${a.id}@${a.version}` === base)
  assert.equal(records.length, 1)
  const rig = records[0]
  assert.ok(rig)
  assert.ok(Object.hasOwn(eyes, rig.file.sha256))
  assert.equal(rig.triangles, 12776)
  assert.throws(() => reshapeTail(new T.BufferGeometry(), 1), /Missing tail/)
})
test('all independent anatomy and palette selections survive a JSON round trip', () => {
  const seen = new Set<string>()
  for (const coat of looks)
    for (const horns of themes)
      for (const neck of themes)
        for (const back of [...themes, 'none'])
          for (const tail of [...themes, 'bare']) {
            const draft = { ...preset(coat), coat, horns, neck, back, tail }
            const text = JSON.stringify(draft)
            assert.deepEqual(readRecipe(text), draft)
            seen.add(text)
          }
  assert.equal(seen.size, 2000)
  assert.equal([...seen].filter((text) => !text.includes('steam')).length, 432)
})
test('element studies reuse slots and keep palette and playing state separate', () => {
  const solo = preset('steam')
  const fire = preset('fire')
  const hybrid = preset('fire-steam')
  assert.equal(hybrid.back, solo.back)
  assert.equal(hybrid.neck, solo.neck)
  assert.equal(hybrid.horns, fire.horns)
  assert.equal(hybrid.tail, fire.tail)
  assert.notEqual(solo.tail, fire.tail)
  assert.notEqual(hybrid.coat, fire.coat)
  assert.notEqual(hybrid.coat, solo.coat)
  assert.equal(readRecipe(JSON.stringify(hybrid)).coat, 'fire-steam')
  for (const key of ['horns', 'neck', 'back', 'tail'])
    assert.throws(() => readRecipe(JSON.stringify({ ...hybrid, [key]: 'fire-steam' })))
})
test('incomplete, incompatible, non-finite and stateful drafts cannot be imported', () => {
  const r = preset('fire')
  for (const fields of [
    { base: 'other' },
    { version: 2 },
    { air: true },
    { size: 0.549 },
    { size: 1.41 },
    { intensity: 1.01 },
    { particles: -1 },
    { motion: '0' },
    { horns: undefined },
    { neck: 'none' },
    { back: 'bare' },
    { tail: 'none' },
    { coat: null },
  ]) {
    assert.throws(() => readRecipe(JSON.stringify({ ...r, ...fields })))
  }
  for (const text of [
    '{',
    'null',
    '[]',
    JSON.stringify(r).replace('"size":1', '"size":1e999'),
    ' '.repeat(4100) + JSON.stringify(r),
  ])
    assert.throws(() => readRecipe(text))
  for (const size of [0.55, 1.4]) assert.equal(readRecipe(JSON.stringify({ ...r, size })).size, size)
})

test('a normal strike, a flinch and a fall deliver independent cues', () => {
  const r = preset('fire')
  for (const air of [false, true]) {
    for (const strength of [0, 0.3, 1]) {
      const { combat, element } = livingFrame(r, { ...start, action: 'hit', strength, air, time: 0.53 })
      assert.equal(combat.lethal, false)
      assert.equal(element.life, 1)
      assert.equal(element.power, 0)
      assert.ok(element.shock > 0 || strength === 0)
      const punch = livingFrame(r, { ...start, action: 'dash', strength, air, time: 0.46 })
      assert.equal(punch.element.shock, 0)
      assert.ok(punch.element.power > 0)
      const wing = livingFrame(r, { ...start, action: 'wingBash', strength, air, time: 0.54 })
      assert.ok(punch.element.wind > wing.element.wind)
      const fall = (time: number) => livingFrame(r, { ...start, action: 'defeat', strength, air, time })
      const c = fall(0).combat
      const settled = c.hitAt + c.hold + c.recoverySeconds
      assert.equal(fall(c.hitAt).element.life, 1)
      assert.ok(fall(settled).element.life > 0)
      assert.equal(fall(settled + 0.25).element.life, 0)
      assert.ok(fall(settled + 0.25).element.out > 0)
      assert.equal(fall(100).reaction, 1)
      assert.equal(fall(100).element.life, 0)
    }
  }
  assert.ok(livingFrame(r, { ...start, action: 'weak' }).element.life < 0.6)
  const revive = (time: number) => livingFrame(r, { ...start, action: 'revive', time })
  assert.equal(revive(0).element.life, 0)
  assert.equal(revive(1.4).element.life, 1)
  assert.equal(revive(1.4).reaction, 0)
})
test('finite animation channels at input extremes, seeking back does not retain smoke or a fallen pose', () => {
  const r = preset('fire')
  const a = createTip()
  const first = livingFrame(r, start).element
  for (const action of actions) {
    for (const time of [Number.NaN, Number.POSITIVE_INFINITY, -1, 0, 0.47, 1, 1.3, 5]) {
      const frame = livingFrame(r, { ...start, action, time, strength: Number.NaN })
      for (const value of Object.values(frame.element))
        if (typeof value === 'number') assert.ok(Number.isFinite(value))
    }
  }
  const fallen = livingFrame(r, { ...start, action: 'defeat', time: 4 }).element
  const visible = () => a.root.children.filter((c) => c.visible).length
  a.pose('fire', first, 0)
  assert.equal(visible(), 1)
  a.pose('fire', fallen, 1)
  assert.equal(visible(), 0)
  for (const t of ['tide', 'grove'] as const) {
    a.pose(t, fallen, 1)
    assert.equal(visible(), 1)
  }
  a.pose('bare', first, 0)
  assert.equal(visible(), 0)
  a.pose('fire', first, 0)
  assert.equal(visible(), 1)
  a.dispose()
})

test('a synthetic twelve-sided cut closes in the skin without editing the source', () => {
  const original = new T.BufferGeometry()
  const points: number[] = [],
    faces: number[] = []
  const sides = 12
  // Two rings of retained skin, followed by the calibrated budget of removed faces.
  for (let layer = 0; layer < 34; layer++) {
    for (let i = 0; i < sides; i++) {
      const angle = (2 * Math.PI * i) / sides
      points.push(-2.31 + 0.18 * Math.cos(angle), 2.455 + 0.1 * layer, 0.18 * Math.sin(angle))
      if (!layer) continue
      const a = (layer - 1) * sides + i,
        b = (layer - 1) * sides + ((i + 1) % sides)
      faces.push(a, a + sides, b, b, a + sides, b + sides)
    }
  }
  for (let i = 0; i < 6; i++) faces.push(396, 397 + i, 398 + i)
  original.setIndex(faces)
  original.setAttribute('position', new T.Float32BufferAttribute(points, 3))
  for (const [name, n] of Object.entries({ normal: 3, uv: 2, skinIndex: 4, skinWeight: 4 }))
    original.setAttribute(name, new T.Float32BufferAttribute(new Float32Array((points.length / 3) * n), n))
  const before = original.getAttribute('position').array.slice()
  const { geometry, anchor } = reshapeTail(original, 2)
  assert.deepEqual(original.getAttribute('position').array, before)
  assert.equal(original.getIndex()?.count, faces.length)
  const index = geometry.getIndex()
  assert.ok(index)
  assert.equal(index.count, (24 + 60) * 3)
  assert.ok(anchor.y > 2.555 && anchor.y < 2.75)
  const edges = new Map<string, number>()
  const point = (id: number) =>
    new T.Vector3()
      .fromBufferAttribute(geometry.getAttribute('position'), id)
      .toArray()
      .map((v) => Math.round(v * 1e5))
      .join(',')
  for (let j = 0; j < index.count; j++) {
    const i = index.getX(j),
      next = index.getX(j % 3 === 2 ? j - 2 : j + 1)
    if (i >= 24) {
      assert.equal(geometry.getAttribute('skinIndex').getX(i), 2)
      assert.equal(geometry.getAttribute('skinWeight').getX(i), 1)
    }
    if (i < sides && next < sides) continue
    const a = point(i),
      b = point(next)
    assert.notEqual(a, b)
    const key = [a, b].sort().join('/')
    edges.set(key, (edges.get(key) ?? 0) + (a < b ? 1 : -1))
  }
  for (const balance of edges.values()) assert.equal(balance, 0)
})

test('steam can come from either socket family, dies out, restores on seek and keeps a solid tail', () => {
  const steam = createSteam()
  const tip = createTip()
  const frame = (action: typeof start.action, time: number, reduced = false) =>
    livingFrame(preset('steam'), { ...start, action, time, reduced }).element
  const standing = frame('idle', 0.42)
  const fallen = frame('defeat', 4)
  steam.pose(standing, false, false)
  assert.equal(steam.mist.visible, false)
  for (const [back, tail] of [
    [true, false],
    [true, true],
    [false, true],
  ] as const) {
    steam.pose(standing, back, tail)
    assert.equal(steam.mist.visible, true)
    const u = steam.mist.material.uniforms
    const first = u.flow?.value.clone()
    assert.equal(first.z, Number(back))
    assert.equal(first.w, Number(tail))
    steam.pose(frame('dash', 0.46), back, tail)
    assert.ok(u.pulse?.value.x > 0)
    steam.pose(fallen, back, tail)
    assert.equal(steam.mist.visible, false)
    steam.pose(frame('revive', 0), back, tail)
    assert.equal(steam.mist.visible, false)
    steam.pose(frame('revive', 1.4), back, tail)
    assert.equal(steam.mist.visible, true)
    steam.pose(frame('idle', 1, true), back, tail)
    assert.equal(u.flow?.value.x, 0)
    steam.pose(standing, back, tail)
    assert.deepEqual(u.flow?.value, first)
  }
  tip.pose('steam', fallen, 1)
  assert.equal(tip.root.children.filter((t) => t.visible).length, 1)
  tip.pose('fire', fallen, 1)
  assert.equal(tip.root.children.filter((t) => t.visible).length, 0)
  tip.pose('steam', standing, 0)
  const a = tip.source(new T.Vector3())
  tip.root.position.y += 0.5
  const b = tip.source(new T.Vector3())
  assert.ok(Math.abs(b.y - a.y - 0.5) < 1e-6)
  let events = 0
  steam.mist.geometry.addEventListener('dispose', () => events++)
  steam.mist.material.addEventListener('dispose', () => events++)
  steam.dispose()
  assert.equal(events, 2)
  tip.dispose()
})
