// node apps/age-parts/verify-specials.mjs /path/to/private/models
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { AnimationMixer, Vector3 } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { bind, shapeFeatures } from '../creator-bridge/shape.mjs'
import { bindClassic, identify } from '../dragon-creator-model/index.mjs'
import { attachAges, features } from './index.mjs'
import { attachSpecials } from './modular.mjs'
import { specials } from './specials.mjs'

globalThis.self ??= globalThis
globalThis.createImageBitmap ??= async () => ({})
const slots = Object.keys(specials)
const all = Object.fromEntries(slots.map((slot) => [slot, specials[slot].id]))
const read = (attribute, i) => new Vector3().fromBufferAttribute(attribute, i)
const a = new Vector3(),
  b = new Vector3(),
  c = new Vector3()
function checkGeometry(mesh, detail) {
  const { attributes, index, groups, userData } = detail.geometry
  assert.equal(detail.skeleton, mesh.skeleton)
  assert.equal(groups.length, 0)
  assert.ok(index.count > 0 && (mesh.geometry.index.count + index.count) / 3 < 25000)
  for (const attr of Object.values(attributes)) assert.ok(attr.array.every(Number.isFinite))
  for (let i = 0; i < index.count; i += 3) {
    a.fromBufferAttribute(attributes.position, index.getX(i))
    b.fromBufferAttribute(attributes.position, index.getX(i + 1))
    c.fromBufferAttribute(attributes.position, index.getX(i + 2))
    assert.ok(a.sub(c).cross(b.sub(c)).lengthSq() > 0, 'Collapsed triangle')
  }
  const skin = mesh.geometry.attributes
  for (const [i, { start, vertex }] of userData.anchors.entries()) {
    const end = userData.anchors[i + 1]?.start ?? attributes.position.count
    for (const key of ['skinIndex', 'skinWeight'])
      for (let point = start; point < end; point++)
        for (let k = 0; k < 4; k++)
          assert.equal(attributes[key].getComponent(point, k), skin[key].getComponent(vertex, k))
  }
  return index.count / 3
}

for (const id of ['baby', 'young', 'adult', 'adult-parts']) {
  const bytes = Uint8Array.from(readFileSync(join(process.argv[2], id + '.glb'))).buffer
  const profile = await identify(bytes)
  assert.equal(profile.id, id)
  const { scene, animations } = await new GLTFLoader().parseAsync(bytes, '')
  const mesh = scene.getObjectByName('body')
  const modular = id === 'adult-parts'
  const controls = modular ? shapeFeatures : features
  const neutral = Object.fromEntries(controls.map((f) => [f.id, f.neutral]))
  const controller = modular ? bind({ mesh, profile }) : bindClassic(mesh, profile)
  const adapter = modular ? attachSpecials({ mesh }) : attachAges({ mesh, profile })
  const detail = mesh.getObjectByName(modular ? 'Classic custom details' : 'Classic growth details')
  const mixer = new AnimationMixer(scene)
  const apply = (v) => adapter.apply({ ...neutral, ...v })
  let sum = 0,
    poses = 0,
    drift = 0
  try {
    apply({})
    assert.ok(!detail.visible)
    const signatures = new Set()
    for (const slot of slots) {
      apply({ [slot]: all[slot] })
      assert.ok(detail.visible, id + '/' + slot)
      sum += checkGeometry(mesh, detail)
      signatures.add(detail.geometry.attributes.position.array.join(','))
    }
    assert.equal(signatures.size, 6)
    apply(all)
    assert.equal(checkGeometry(mesh, detail), sum)
    const original = detail.geometry.attributes.position.array.slice()
    apply(all)
    assert.deepEqual(detail.geometry.attributes.position.array, original)
    adapter.beforeRender({ clay: true })
    assert.ok(!detail.material.vertexColors)
    adapter.beforeRender({ clay: false })
    assert.ok(detail.material.vertexColors)
    const anchors = detail.geometry.userData.anchors.map(({ start, vertex }) => ({
      start,
      vertex,
      rest: read(detail.geometry.attributes.position, start).distanceTo(
        read(mesh.geometry.attributes.position, vertex),
      ),
    }))
    for (const clip of animations) {
      mixer.stopAllAction()
      mixer.clipAction(clip).play()
      for (const t of [0, 0.18, 0.41, 0.66, 0.93]) {
        controller.beforePose()
        mixer.setTime(clip.duration * t)
        controller.afterPose()
        scene.updateMatrixWorld(true)
        for (const { start, vertex, rest } of anchors) {
          detail.getVertexPosition(start, a)
          mesh.getVertexPosition(vertex, b)
          drift = Math.max(drift, Math.abs(a.distanceTo(b) - rest))
        }
        poses++
      }
    }
    assert.ok(drift < 0.008, id + ' attachment drift ' + drift)
    if (modular) {
      for (const v of [-1, 1, 0]) {
        const change = { wingSpan: v, wingLength: v, wingWidth: v, footSize: v, clawLength: v }
        controller.applyShape({ ...neutral, ...change })
        apply({ ...all, ...change })
        assert.equal(checkGeometry(mesh, detail), sum)
        if (v) assert.notDeepEqual(detail.geometry.attributes.position.array, original)
      }
    }
    apply({})
    assert.ok(!detail.visible)
    apply(all)
    assert.deepEqual(detail.geometry.attributes.position.array, original)
  } finally {
    mixer.stopAllAction()
    adapter.dispose()
    controller.dispose()
  }
  assert.equal(detail.parent, null)
  console.log({ id, triangles: sum, poses, clips: animations.length, drift })
}
