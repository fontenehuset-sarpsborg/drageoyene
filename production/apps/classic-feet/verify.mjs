// Private asset regression. Check the actual triangles, including the
// raised and shortened nail cases that cannot be judged in a frontal view.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { AnimationMixer, Vector3 } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { wingIds } from '../classic-wings-v2/index.mjs'
import { identify } from '../dragon-creator-model/index.mjs'
import { bindFootedClassic, feet } from './index.mjs'

const raw = Uint8Array.from(readFileSync(process.argv[2])).buffer
const profile = await identify(raw)
assert.equal(profile.id, 'adult-parts')
const { scene, animations } = await new GLTFLoader().parseAsync(raw, '')
const mesh = scene.getObjectByName('body')
const src = mesh.geometry
const p = src.attributes.position
const c = bindFootedClassic(mesh, profile)
const mixer = new AnimationMixer(scene)
const original = c.feet.snapshot()
const levels = [-1, -0.5, 0, 0.5, 1]
const zero = new Vector3(),
  one = new Vector3(),
  two = new Vector3(),
  test = new Vector3()
function area(points, i, j, k, out) {
  zero.fromBufferAttribute(points, i)
  one.fromBufferAttribute(points, j).sub(zero)
  two.fromBufferAttribute(points, k).sub(zero)
  return out.crossVectors(one, two)
}
const faces = []
for (let n = 0; n < src.index.count; n += 3) {
  const i = src.index.getX(n),
    j = src.index.getX(n + 1),
    k = src.index.getX(n + 2)
  if (Math.min(p.getY(i), p.getY(j), p.getY(k)) >= 0.52) continue
  const ref = area(p, i, j, k, new Vector3())
  assert.ok(ref.lengthSq() > 0)
  faces.push({ i, j, k, ref })
}
assert.ok(faces.length > 1000)
const floor = [
  [5723, 5724, 5688, 5689],
  [1391, 1394],
]
let checked = 0,
  poses = 0
const feetAtRest = () => {
  const a = mesh.geometry.attributes
  return Float32Array.from(
    Array.from({ length: 8050 }, (_, i) => i)
      .filter((i) => p.getY(i) < 0.52)
      .flatMap((i) => [a.position.getX(i), a.position.getY(i), a.position.getZ(i), a.claw.getX(i)]),
  )
}
try {
  for (const bad of [{ id: 'none' }, { size: 1.01 }, { claw: NaN }, { version: 2 }]) {
    assert.throws(() => c.feet.load({ ...original, ...bad }), RangeError)
    assert.deepEqual(c.feet.snapshot(), original)
  }
  const g = mesh.geometry
  const baseline = g.attributes.position.array.slice()
  for (const { id } of feet) {
    c.feet.select(id)
    for (const size of levels)
      for (const claw of levels) {
        c.feet.resize(size, claw)
        const a = g.attributes.position
        for (const row of floor) for (const i of row) assert.equal(a.getY(i), p.getY(i))
        for (const { i, j, k, ref } of faces) {
          area(a, i, j, k, test)
          if (!(ref.dot(test) > 0 && test.lengthSq() > 0.01 * ref.lengthSq()))
            throw new Error(`Pinched or folded triangle ${JSON.stringify({ id, size, claw, i, j, k })}`)
        }
        for (let k = 0; k < p.count; k++)
          if (p.getY(k) >= 0.52) {
            const n = k * 3
            if (
              a.array[n] !== baseline[n] ||
              a.array[n + 1] !== baseline[n + 1] ||
              a.array[n + 2] !== baseline[n + 2]
            )
              throw new Error('Movement above the ankle')
          }
        checked++
      }
  }
  c.feet.load(original)
  assert.deepEqual(g.attributes.position.array, baseline)
  assert.deepEqual(g.index.array, src.index.array)
  for (const [i, { id }] of feet.entries()) {
    c.feet.load({ version: 1, id, size: (i % 3) - 1, claw: 1 - (i % 3) })
    const settings = c.feet.snapshot(),
      expected = feetAtRest()
    for (const [k, wing] of wingIds.entries()) {
      c.beforePose()
      c.selectWing(wing)
      c.horns.select(k % 2 ? 'moon' : 'antler')
      const clip = animations[k % animations.length]
      mixer.stopAllAction()
      mixer.clipAction(clip).reset().play()
      mixer.setTime(clip.duration * ((i + 0.5) / feet.length))
      c.afterPose()
      scene.updateMatrixWorld(true)
      assert.deepEqual(c.feet.snapshot(), settings)
      assert.deepEqual(feetAtRest(), expected)
      for (const row of floor)
        for (const idx of row) {
          mesh.getVertexPosition(idx, test)
          assert.ok(Number.isFinite(test.lengthSq()))
        }
      poses++
    }
  }
} finally {
  mixer.stopAllAction()
  c.dispose()
}
assert.equal(mesh.geometry, src)
assert.equal(src.attributes.claw, undefined)
assert.throws(() => c.feet.select('bear'))
console.log(
  'PASS',
  checked,
  'foot settings,',
  poses,
  'animated swaps,',
  faces.length,
  'triangles checked per setting.',
)
