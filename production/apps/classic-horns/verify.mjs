// Needs the privately held, verified adult Classic model.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { AnimationMixer, Triangle, Vector3 } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { bindShape, presets } from '../classic-muscles-v3/index.mjs'
import { wingIds } from '../classic-wings/index.mjs'
import { identify } from '../dragon-creator-model/index.mjs'
import { bindClassic } from './classic.mjs'
import { bindHorns, horns } from './index.mjs'

assert(process.argv[2], 'Usage: node verify.mjs <adult-parts.glb>')
const bytes = readFileSync(process.argv[2]),
  profile = await identify(bytes)
assert.equal(profile.id, 'adult-parts')
async function instance(bind) {
  const { scene, animations } = await new GLTFLoader().parseAsync(Uint8Array.from(bytes).buffer, '')
  const mesh = scene.getObjectByName('body'),
    rest = mesh.geometry
  const c = bind(mesh, profile),
    mixer = new AnimationMixer(scene)
  return {
    mesh,
    rest,
    c,
    animations,
    pose(k, t) {
      c.beforePose()
      mixer.stopAllAction()
      mixer.clipAction(animations[k]).reset().play()
      mixer.setTime(t * animations[k].duration)
      c.afterPose()
      scene.updateMatrixWorld(true)
      mesh.skeleton.update()
    },
  }
}
const main = await instance(bindClassic),
  reference = await instance(bindShape)
const { mesh, rest, c, animations } = main
const head = mesh.skeleton.bones.findIndex((b) => b.name === 'head')
const first = 8795,
  stop = 10547,
  within = (i) => i >= first && i < stop
const exceptHorn = (a) => a.filter((i) => !within(i))
function compareBody(includeHorns = false) {
  const g = mesh.geometry,
    src = reference.mesh.geometry
  assert.equal(g.attributes.position.count, src.attributes.position.count)
  for (const key of Object.keys(src.attributes)) {
    const a = g.attributes[key].array,
      b = src.attributes[key].array,
      n = src.attributes[key].itemSize
    if (includeHorns) assert.deepEqual(a, b, key)
    else {
      assert.deepEqual(a.subarray(0, n * first), b.subarray(0, n * first), `${key} before horns`)
      assert.deepEqual(a.subarray(n * stop), b.subarray(n * stop), `${key} after horns`)
    }
  }
  if (includeHorns) assert.deepEqual(g.index.array, src.index.array)
  else assert.deepEqual(exceptHorn(g.index.array), exceptHorn(src.index.array))
}

assert.throws(() => bindHorns(mesh, profile), /Already bound/)
const original = c.horns.snapshot()
for (const bad of [
  { version: 0 },
  { id: 'unknown' },
  { length: 1.01 },
  { spread: -2 },
  { length: NaN },
  { spread: '0' },
]) {
  assert.throws(() => c.horns.load({ ...original, ...bad }), RangeError)
  assert.equal(c.horns.snapshot(), original)
}
assert.throws(() => c.selectWing('unknown'), RangeError)
compareBody(true)
let poses = 0
for (const [ix, wing] of wingIds.entries()) {
  const before = c.horns.snapshot()
  c.selectWing(wing)
  reference.c.selectWing(wing)
  assert.deepEqual(c.horns.snapshot(), before)
  const shape = [presets.balanced, presets.heavy, presets.agile][ix]
  c.apply(shape)
  reference.c.apply(shape)
  for (const { id } of horns) {
    c.horns.select(id)
    for (const [length, spread] of [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
      [0, 0],
    ]) {
      c.horns.resize(length, spread)
      const g = mesh.geometry,
        a = g.attributes
      assert(g.index.count <= reference.mesh.geometry.index.count)
      const horn = g.index.array.filter(within)
      assert(horn.length > 0)
      for (const i of new Set(horn)) {
        assert.equal(a.skinIndex.getX(i), head)
        assert.equal(a.skinWeight.getX(i), 1)
        const v = new Vector3().fromBufferAttribute(a.position, i)
        assert(Number.isFinite(v.lengthSq()))
        assert(Math.abs(new Vector3().fromBufferAttribute(a.normal, i).length() - 1) < 0.001)
        if (i < first + 876) {
          const other = new Vector3().fromBufferAttribute(a.position, i + 876)
          assert(v.setZ(-v.z).distanceTo(other) < 1e-6)
        }
      }
    }
    for (let k = 0; k < animations.length; k++) {
      const t = (k + 2) / (animations.length + 3)
      main.pose(k, t)
      reference.pose(k, t)
      assert.deepEqual(mesh.skeleton.boneMatrices, reference.mesh.skeleton.boneMatrices)
      assert(Number.isFinite(mesh.getVertexPosition(first, new Vector3()).lengthSq()))
      poses++
    }
    compareBody(id === 'antler')
  }
  c.horns.load({ version: 1, id: 'hook', length: 0.875, spread: 1 })
}
// Regression: the downward hooks used to enter the folded Sail at
// 19-20% of the curious clip. Check both tips against the wing faces.
c.selectWing('sail')
const curious = animations.findIndex((clip) => clip.name === 'curious')
assert(curious >= 0)
const tri = new Triangle(),
  nearest = new Vector3()
let minGap = Infinity
for (const length of [0.75, 0.875, 1]) {
  c.horns.resize(length, 1)
  const { index, attributes } = mesh.geometry
  const hornIndices = index.array.filter(within)
  const tip = Math.max(...hornIndices.filter((i) => i < first + 876))
  const wing = Array.from({ length: attributes.position.count }, (_, i) =>
    mesh.skeleton.bones[attributes.skinIndex.getX(i)].name.startsWith('wing'),
  )
  for (const at of [0.19, 23 / 120, 0.2]) {
    main.pose(curious, at)
    const points = wing.map((isWing, i) => (isWing ? mesh.getVertexPosition(i, new Vector3()) : null))
    for (const id of [tip, tip + 876]) {
      const point = mesh.getVertexPosition(id, new Vector3())
      for (let j = 0; j < index.count; j += 3) {
        const a = points[index.array[j]],
          b = points[index.array[j + 1]],
          d = points[index.array[j + 2]]
        if (!a || !b || !d) continue
        tri.set(a, b, d).closestPointToPoint(point, nearest)
        minGap = Math.min(minGap, point.distanceTo(nearest))
      }
    }
  }
}
assert(Number.isFinite(minGap) && minGap > 0.04, 'Hook/Sail tip clearance')
console.log('Hook/Sail tip clearance', minGap)
c.selectWing('classic')
reference.c.selectWing('classic')
c.horns.load(original)
main.pose(0, 0.43)
reference.pose(0, 0.43)
compareBody(true)
c.dispose()
reference.c.dispose()
assert.equal(mesh.geometry, rest)
assert.throws(() => c.horns.select('sweep'), /Inactive/)
console.log(horns.length, 'pairs,', wingIds.length, 'wings,', poses, 'poses, restored source')
