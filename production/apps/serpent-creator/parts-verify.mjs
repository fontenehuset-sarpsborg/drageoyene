// node apps/serpent-creator/parts-verify.mjs <private directory containing baby.glb, young.glb, adult.glb>
// Pass --full for four instants of every clip and independent width and part-size extremes.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { AnimationMixer, Ray, Vector3 } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { serpentRelease } from '../../../docs/development-center/pipeline/classic-proof.mjs'
import { chain, shape } from './body.mjs'
import { names, openParts, slots, specials } from './parts.mjs'

const sha = (a) => createHash('sha256').update(a).digest('hex')
const all = (n) => Object.fromEntries(slots.map((k) => [k, n]))
const signature = (g) => [...Object.values(g.attributes), g.index].map((a) => sha(a.array)).join('/')
const full = process.argv.includes('--full')

// Spatial hash and finite edge/triangle tests on the posed surfaces. A decorative
// shell must pierce the body or another anchored shell from the same slot. This
// is a mounting test, not a claim that every overlap between neighbours is OK.
function triangles(obj, parts) {
  const g = obj.geometry
  const p = Array.from({ length: g.attributes.position.count }, (_, i) =>
    obj.getVertexPosition(i, new Vector3()),
  )
  const out = []
  for (let i = 0; i < g.index.count; i += 3) {
    const ids = [i, i + 1, i + 2].map((k) => g.index.getX(k))
    const [a, b, c] = ids.map((id) => p[id])
    if (!parts && /^(Horn|Hood|Fin)/.test(obj.skeleton.bones[g.attributes.skinIndex.getX(ids[0])].name))
      continue
    const slot = parts ? obj.userData.ranges.find((x) => i >= x.start && i < x.start + x.count).slot : 'body'
    const lo = a.clone().min(b).min(c)
    const hi = a.clone().max(b).max(c)
    out.push({ p: [a, b, c], slot, lo, hi, ids })
  }
  return out
}
const cell = (x) => Math.floor(7 * x)
function visit({ lo, hi }, fn) {
  for (let x = cell(lo.x); x <= cell(hi.x); x++)
    for (let y = cell(lo.y); y <= cell(hi.y); y++)
      for (let z = cell(lo.z); z <= cell(hi.z); z++) if (fn(65536 * x + 256 * y + z)) return true
  return false
}
const hit = new Vector3()
const ray = new Ray()
function pierces(p, t) {
  for (let i = 0; i < 3; i++) {
    ray.origin.copy(p[i])
    ray.direction.subVectors(p[(i + 1) % 3], p[i])
    const length = ray.direction.lengthSq()
    if (!length) continue
    ray.direction.normalize()
    if (ray.intersectTriangle(t[0], t[1], t[2], false, hit) && hit.distanceToSquared(ray.origin) < length)
      return true
  }
  return false
}
function cross(a, b) {
  if (a.lo.x > b.hi.x || a.hi.x < b.lo.x || a.lo.y > b.hi.y || a.hi.y < b.lo.y) return false
  if (a.lo.z > b.hi.z || a.hi.z < b.lo.z) return false
  return pierces(a.p, b.p) || pierces(b.p, a.p)
}
function index(faces) {
  const grid = new Map()
  for (const t of faces) {
    visit(t, (k) => {
      if (!grid.has(k)) grid.set(k, [])
      grid.get(k).push(t)
    })
  }
  return grid
}
function floating(obj, body) {
  const parts = triangles(obj, true)
  const parent = new Map()
  function root(i) {
    let j = i
    while (parent.has(j)) j = parent.get(j)
    return j
  }
  for (const { ids } of parts) {
    for (const id of ids.slice(1)) {
      const a = root(ids[0])
      const b = root(id)
      if (a !== b) parent.set(b, a)
    }
  }
  const groups = new Map()
  for (const t of parts) {
    const k = root(t.ids[0])
    if (!groups.has(k)) groups.set(k, [])
    groups.get(k).push(t)
  }
  const remaining = new Set(groups.keys())
  let touching = body
  while (remaining.size) {
    const mounted = []
    for (const k of remaining) {
      const group = groups.get(k)
      const found = group.some((t) =>
        visit(t, (id) =>
          touching.get(id)?.some((b) => (b.slot === 'body' || b.slot === t.slot) && cross(t, b)),
        ),
      )
      if (found) {
        mounted.push(...group)
        remaining.delete(k)
      }
    }
    if (!mounted.length || !remaining.size) break
    touching = index(mounted)
  }
  return [...remaining].map((k) => groups.get(k)[0].slot)
}

async function verify({ age, sha256 }) {
  const bytes = readFileSync(join(process.argv[2], age + '.glb'))
  assert.equal(sha(bytes), sha256)
  const { scene, animations } = await new GLTFLoader().parseAsync(Uint8Array.from(bytes).buffer, '')
  assert.equal(new Set(animations.map((c) => c.name)).size, 11)
  const mesh = scene.getObjectByName('Serpent')
  const body = shape(mesh, chain(mesh))
  const rack = openParts(mesh, age)
  const obj = rack.object
  const unique = new Set()
  const max = all(0)
  for (let n = 1; n <= 13; n++) {
    const choice = all(n)
    rack.apply(choice)
    assert.ok(obj.visible)
    const { attributes: attr, index: idx } = obj.geometry
    for (const a of Object.values(attr)) assert.ok(a.array.every(Number.isFinite))
    assert.ok(idx.array.every((i) => i < attr.position.count))
    for (let i = 0; i < idx.count; i += 3) {
      const [a, b, c] = [0, 1, 2].map((k) =>
        new Vector3().fromBufferAttribute(attr.position, idx.getX(i + k)),
      )
      assert.ok(b.sub(a).cross(c.sub(a)).lengthSq() > 1e-18)
    }
    for (const { slot, first, end, count } of obj.userData.ranges) {
      unique.add(sha(attr.position.array.slice(first * 3, end * 3)))
      max[slot] = Math.max(max[slot], count / 3)
    }
    const original = signature(obj.geometry)
    rack.apply(choice, all(['#022340', '#354482', '#77deff', '#fffeac']))
    assert.notEqual(signature(obj.geometry), original)
    rack.apply(all(0))
    assert.ok(!obj.visible)
    rack.apply(Object.fromEntries(Object.entries(choice).reverse()))
    assert.equal(signature(obj.geometry), original)
  }
  assert.equal(unique.size, 78)
  const specialTriangles = obj.geometry.index.count / 3
  scene.updateMatrixWorld(true)
  // A known failure must be detected, even if the displaced parts touch one another.
  obj.geometry.translate(30, 0, 0)
  assert.equal(new Set(floating(obj, index(triangles(mesh, false)))).size, 6)
  rack.apply(all(0))
  const mixer = new AnimationMixer(scene)
  let samples = 0
  for (const clip of animations) {
    const action = mixer.clipAction(clip).play()
    for (const t of full ? [0.15, 0.37, 0.62, 0.83] : [0.37]) {
      action.time = t * clip.duration
      mixer.update(0)
      scene.updateMatrixWorld(true)
      for (const width of [-1, 0, 1]) {
        body.apply({ throat: width, chest: width, muscle: width, whip: width })
        const grid = index(triangles(mesh, false))
        for (const scale of full ? [0.8, 1, 1.2] : [1 + 0.2 * width]) {
          for (let n = 1; n <= 13; n++) {
            rack.apply(all(n), {}, all(scale))
            rack.sync()
            scene.updateMatrixWorld(true)
            assert.deepEqual(floating(obj, grid), [], [age, clip.name, t, width, scale, n].join('/'))
            samples++
          }
        }
      }
    }
    action.stop()
  }
  rack.dispose()
  body.dispose()
  assert.ok(!obj.parent)
  for (const key of ['HornL', 'HornR', 'HoodL', 'HoodR', 'Fin'])
    assert.ok(scene.getObjectByName(key).scale.x > 0.1)
  const maxTriangles = Object.values(max).reduce((a, b) => a + b)
  console.log({ age, sha256, shapes: unique.size, samples, specialTriangles, maxTriangles })
}
assert.equal(new Set(Object.values(names).flat()).size, 72)
assert.equal(new Set(Object.values(specials).map((s) => s.id)).size, 6)
for (const item of serpentRelease) await verify(item)
