// Run locally with the owner's verified Classic model.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { Group, Scene, Vector3 } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { identify } from '../dragon-creator-model/index.mjs'
import { effectAnchors } from './anchors.mjs'
import { countTriangles, createActor, createGearBatch, limit, roster } from './index.mjs'

const data = Uint8Array.from(readFileSync(process.argv[2])).buffer
const profile = await identify(data)
assert.equal(profile.id, 'adult-parts')
const file = await new GLTFLoader().parseAsync(data, '')
const original = file.scene.getObjectByName('body')
const saved = original.geometry.attributes.position.array.slice()
const parent = new Group(),
  scene = new Scene()
scene.add(parent)
const actors = roster.map((r, i) => {
  const a = createActor(file, profile, i)
  assert.deepEqual(a.armor.snapshot().selection, r.armor)
  assert.deepEqual(a.clothes.snapshot().selection, r.clothes)
  assert.deepEqual(a.jewelry.snapshot().selection, r.jewelry)
  assert.ok(a.triangles <= limit)
  assert.equal(a.c.horns.id, r.horn)
  assert.equal(a.c.mane.id, r.mane)
  assert.equal(a.c.ridge.id, r.ridge)
  assert.equal(a.c.tip.id, r.tip)
  assert.equal(a.c.feet.id, r.foot)
  assert.equal(a.c.snapshot().wing, r.wing)
  effectAnchors(a.mesh.geometry, r)
  parent.add(a.group)
  return a
})
const batch = createGearBatch(actors)
scene.add(batch.object)
const sum = (items) => items.reduce((n, o) => n + countTriangles(o), 0)
let poses = 0
const parts = ['armor', 'clothes', 'jewelry']
const positions = (a) => parts.map((k) => a[k].object.geometry.attributes.position.array)
const check = (a, prev) =>
  positions(a).forEach((x, i) => {
    assert.ok(x.every((v, j) => Math.abs(v - prev[i][j]) < 0.00001))
  })
const p = new Vector3(),
  q = new Vector3()
function compare(view) {
  batch.update()
  const cost = view.reduce((n, a) => n + a.triangles, 0)
  assert.equal(cost, sum(view.map((a) => a.mesh)) + sum(batch.object.children))
  for (const [i, k] of parts.entries()) {
    const g = batch.object.children[i].geometry
    const idx = g.index.array.subarray(0, g.drawRange.count)
    let start = 0,
      count = 0
    for (const a of actors) {
      const object = a[k].object
      const local = object.geometry
      if (a.group.visible) {
        for (let j = 0; j < local.attributes.position.count; j += 19) {
          p.fromBufferAttribute(local.attributes.position, j).applyMatrix4(object.matrixWorld)
          q.fromBufferAttribute(g.attributes.position, start + j)
          assert.ok(p.distanceTo(q) < 0.00001)
        }
        assert.ok(local.index.array.every((v, j) => idx[count + j] === start + v))
        count += local.index.count
      }
      start += local.attributes.position.count
    }
    assert.equal(count, g.drawRange.count)
  }
}
try {
  for (const clip of file.animations) {
    for (const [i, a] of actors.entries()) {
      const t = clip.duration * 0.36
      parent.rotation.y = 0
      parent.position.set(0, 0, 0)
      parent.scale.setScalar(1)
      a.pose(t, clip.name)
      const previous = positions(a).map((p) => p.slice())
      parent.position.set(-4, 2, 6)
      parent.rotation.y = 1.08
      parent.scale.set(0.7, 0.86, 1.1)
      a.pose(t, clip.name)
      check(a, previous)
      poses++
      a.group.position.set((i % 2) * 7, 3 - Math.floor(i / 2) * 6, 0)
      a.pose(t + 0.23, clip.name)
    }
    compare(actors)
  }
  for (const only of actors) {
    for (const a of actors) a.group.visible = a === only
    compare([only])
  }
  for (const a of actors) {
    a.group.visible = true
    a.pose(0.42, 'flight', false)
  }
  batch.update()
  assert.equal(sum(batch.object.children), 0)
  for (const a of actors) a.pose(0.42)
  compare(actors)
  console.log({
    actors: actors.length,
    poses,
    clips: file.animations.length,
    base: sum(actors.map((a) => a.mesh)),
    withGear: actors.reduce((n, a) => n + a.triangles, 0),
    max: Math.max(...actors.map((a) => a.triangles)),
  })
} finally {
  batch.dispose()
  for (const a of actors) {
    a.dispose()
    assert.throws(() => a.pose(0))
  }
  assert.deepEqual(original.geometry.attributes.position.array, saved)
  assert.equal(parent.children.length, 0)
}
