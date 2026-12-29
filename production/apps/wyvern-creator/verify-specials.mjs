import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { AnimationMixer, Vector3 } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { openSpecials, specials } from './specials.mjs'

const digests = {
  Baby: 'b577ed56ad785b3628f1414693ad375829d083353dc4dfbadfc0eb0d2e448d6a',
  Young: 'ad003233f1b8de297b193224832e08af4be284251c6fc8be0382865a27997170',
  Adult: 'a6a7e7b109864f4c1190fc63698b7c8dbafef85bb1f2e5e6699e0ec0773a6ba3',
}
const slots = Object.keys(specials)
const selected = Object.fromEntries(slots.map((slot) => [slot, specials[slot].id]))
const vec = (p, i) => new Vector3().fromBufferAttribute(p, i)
const visibleBody = (scene, age, part) =>
  scene.getObjectByName(age === 'Adult' && ['hook', 'back'].includes(part) ? 'Fitted' : 'Wyvern')
const sha = (b) => createHash('sha256').update(b).digest('hex')
function verifyGeometry(obj) {
  const { attributes: attr, index } = obj.geometry
  assert.equal(obj.userData.ranges.length, 11)
  assert.ok(index.array.every((i) => i < attr.position.count))
  for (const a of Object.values(attr)) assert.ok(a.array.every(Number.isFinite))
  for (let i = 0; i < index.count; i += 3) {
    const [a, b, c] = [0, 1, 2].map((k) => vec(attr.position, index.getX(i + k)))
    assert.ok(b.sub(a).cross(c.sub(a)).lengthSq() > 1e-16)
  }
}

globalThis.self ??= globalThis
globalThis.createImageBitmap ??= async () => ({})
for (const [age, digest] of Object.entries(digests)) {
  const file = readFileSync(join(process.argv[2], `${age.toLowerCase()}.glb`))
  assert.equal(sha(file), digest)
  const { scene, animations } = await new GLTFLoader().parseAsync(Uint8Array.from(file).buffer, '')
  const clips = animations.filter((a) => a.name !== 'wyvern')
  assert.equal(new Set(clips.map((c) => c.name)).size, 11)
  const shapes = openSpecials(scene, age)
  const obj = shapes.object
  const counts = {},
    distinct = new Set()
  for (const slot of slots) {
    shapes.apply({ [slot]: specials[slot].id })
    assert.ok(obj.visible)
    counts[slot] = obj.geometry.index.count / 3
    assert.ok(obj.userData.ranges.every((r) => r.part === slot))
    distinct.add(sha(obj.geometry.attributes.position.array))
  }
  assert.equal(distinct.size, 6)
  for (let mask = 0; mask < 64; mask++) {
    const active = slots.filter((_, i) => mask & (1 << i))
    shapes.apply(Object.fromEntries(slots.map((slot) => [slot, active.includes(slot) ? 13 : 1])))
    assert.equal(obj.visible, mask !== 0)
    assert.equal(
      obj.geometry.index.count / 3,
      active.reduce((sum, slot) => sum + counts[slot], 0),
    )
  }
  shapes.apply(selected, true)
  assert.ok(!obj.material.vertexColors)
  shapes.apply(selected, false)
  assert.ok(obj.material.vertexColors)
  verifyGeometry(obj)
  const { geometry: g } = obj
  assert.equal(
    g.index.count / 3,
    Object.values(counts).reduce((n, k) => n + k, 0),
  )
  const triangles = scene.children
    .filter((m) => m.isSkinnedMesh)
    .reduce((sum, m) => sum + m.geometry.index.count / 3, 0)
  assert.ok(triangles <= 25000)
  assert.ok(g.index.count / 3 <= 2200 && g.groups.length === 0)
  const anchors = obj.userData.ranges.map(({ part, vertex, start }) => {
    const src = visibleBody(scene, age, part)
    assert.equal(obj.skeleton, src.skeleton)
    const attrs = src.geometry.attributes
    for (const k of ['skinWeight', 'skinIndex'])
      for (let j = 0; j < 4; j++)
        assert.equal(Math.fround(attrs[k].getComponent(vertex, j)), g.attributes[k].getComponent(start, j))
    const distance = vec(attrs.position, vertex).distanceTo(vec(g.attributes.position, start))
    return { src, vertex, start, distance, part }
  })
  const mixer = new AnimationMixer(scene)
  let poses = 0,
    drift = 0
  const min = {}
  for (const clip of clips) {
    mixer.stopAllAction()
    mixer.clipAction(clip).play()
    for (let i = 0; i < 24; i++) {
      mixer.setTime((i / 24) * clip.duration)
      shapes.sync()
      scene.updateMatrixWorld(true)
      poses++
      for (const { src, vertex, start, distance, part } of anchors) {
        const a = src.getVertexPosition(vertex, new Vector3())
        const b = obj.getVertexPosition(start, new Vector3())
        drift = Math.max(drift, Math.abs(a.distanceTo(b) - distance))
        const v = new Vector3()
        const range = obj.userData.ranges.find((r) => r.start === start)
        for (let j = start; j < start + range.count; j++) {
          obj.getVertexPosition(j, v)
          if (!min[part] || v.y < min[part][0]) min[part] = [v.y, clip.name, i]
        }
      }
    }
  }
  assert.equal(poses, 264)
  assert.ok(drift < 0.008)
  const floor = Math.min(...Object.values(min).map(([y]) => y))
  assert.ok(floor > 0)
  console.log({ age, added: g.index.count / 3, triangles, poses, drift, floor })
  mixer.stopAllAction()
  // Local shape edits may move a landmark. Updating the attachment is
  // absolute and reversible, regardless of previous frames.
  const anchor = anchors[0]
  shapes.sync()
  const positions = anchor.src.geometry.attributes.position
  const previous = positions.getX(anchor.vertex)
  const rest = g.attributes.position.getX(anchor.start)
  positions.setX(anchor.vertex, previous + 0.01)
  shapes.sync()
  assert.ok(Math.abs(g.attributes.position.getX(anchor.start) - rest - 0.01) < 1e-5)
  positions.setX(anchor.vertex, previous)
  shapes.sync()
  assert.ok(Math.abs(g.attributes.position.getX(anchor.start) - rest) < 1e-5)
  shapes.apply({})
  assert.ok(!obj.visible)
  shapes.dispose()
  assert.equal(obj.parent, null)
}
