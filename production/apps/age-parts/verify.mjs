// Run locally with the four authenticated, privately held GLBs.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { AnimationMixer, Triangle, Vector3 } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { bindClassic, identify } from '../dragon-creator-model/index.mjs'
import { budget } from './details.mjs'
import { fits } from './fits.mjs'
import { attachAges, features } from './index.mjs'

globalThis.self ??= globalThis
globalThis.createImageBitmap ??= async () => ({})
const reference = Uint8Array.from(readFileSync(join(process.argv[2], 'adult-parts.glb'))).buffer
assert.equal((await identify(reference)).id, 'adult-parts')
const files = { bytes: (id) => (id === 'reference' ? reference : null) }
const defaults = Object.fromEntries(features.map((f) => [f.id, f.neutral]))
const example = (n) => Object.fromEntries(features.map((f) => [f.id, f.type === 'toggle' || f.options[n].id]))
const read = (p, i) => new Vector3().fromBufferAttribute(p, i)
function checkFaces(geometry, source) {
  const p = geometry.attributes.position,
    index = geometry.index.array
  const face = (attr, k) =>
    new Triangle(...[0, 1, 2].map((j) => read(attr, index[k + j]))).getNormal(new Vector3())
  for (let k = 0; k < index.length; k += 3)
    assert.ok(face(p, k).dot(face(source, k)) >= 0, 'Inverted triangle')
}
for (const id of Object.keys(fits)) {
  const bytes = Uint8Array.from(readFileSync(join(process.argv[2], `${id}.glb`))).buffer
  const profile = await identify(bytes)
  assert.equal(id, profile.id)
  const { scene, animations } = await new GLTFLoader().parseAsync(bytes, '')
  const mesh = scene.getObjectByName('body')
  const source = mesh.geometry
  const controller = bindClassic(mesh, profile)
  const part = attachAges({ mesh, profile, files })
  const extra = mesh.getObjectByName('Classic growth details')
  const { position: p, normal: n } = mesh.geometry.attributes
  const apply = (settings) => {
    p.array.set(source.attributes.position.array)
    n.array.set(source.attributes.normal.array)
    part.apply(settings)
  }
  const count = () => extra.geometry.index.count / 3
  const mixer = new AnimationMixer(scene)
  let maximum = 0,
    legacyMaximum = 0,
    poses = 0,
    drift = 0
  try {
    apply(defaults)
    assert.ok(!extra.visible)
    const heaviest = { ...defaults, ring: true }
    for (const f of features) {
      const signatures = []
      let largest = -1
      for (const choice of f.type === 'toggle' ? [true] : f.options.slice(1).map((o) => o.id)) {
        apply({ ...defaults, [f.id]: choice })
        assert.ok(extra.visible || p.array.some((v, k) => source.attributes.position.array[k] !== v), f.id)
        assert.deepEqual(part.limited(), [])
        // Only positions count. A new name or palette must never pass.
        const signature = Buffer.concat([
          Buffer.from(p.array.buffer),
          Buffer.from(extra.geometry.attributes.position.array.buffer),
        ])
        assert.ok(!signatures.some((s) => s.equals(signature)), f.id + '/' + choice)
        signatures.push(signature)
        if (f.id === 'horn') apply({ ...defaults, horn: choice, ring: true })
        if (count() > largest) {
          heaviest[f.id] = choice
          largest = count()
        }
      }
    }
    const slots = features.filter((f) => f.type === 'choice')
    for (let mask = 0; mask < 64; mask++) {
      const pair = slots.map((f, i) => [f.id, f.options[1 + ((mask >> i) & 1)].id])
      apply({ ...Object.fromEntries(pair), ring: true })
      assert.ok(count() <= 2200, 'Previous choices exceeded original cost')
      legacyMaximum = Math.max(legacyMaximum, count())
    }
    const examples = features[0].options.slice(1).map((_, i) => example(i + 1))
    for (const values of [...examples, heaviest]) {
      apply(values)
      checkFaces(mesh.geometry, source.attributes.position)
      const edited = p.array.slice()
      apply({ ...values, ring: false })
      assert.deepEqual(p.array, edited)
      apply(values)
      assert.deepEqual(p.array, edited)
      assert.ok(extra.visible && count() <= budget.triangles)
      maximum = Math.max(maximum, count())
      assert.equal(extra.skeleton, mesh.skeleton)
      assert.equal(extra.geometry.groups.length, 0)
      assert.ok(1 + extra.geometry.groups.length <= budget.drawCalls)
      assert.ok(count() + mesh.geometry.index.count / 3 <= 25000)
      const { position, normal, skinIndex, skinWeight } = extra.geometry.attributes
      assert.ok(extra.geometry.index.array.every((i) => i < position.count))
      assert.ok(position.array.every(Number.isFinite))
      assert.ok(normal.array.every(Number.isFinite))
      assert.ok(skinIndex.array.every((i) => i < 42))
      for (let i = 0; i < skinWeight.count; i++) {
        const sum = skinWeight.getX(i) + skinWeight.getY(i) + skinWeight.getZ(i) + skinWeight.getW(i)
        assert.ok(Math.abs(sum - 1) < 0.001)
      }
      assert.ok(n.array.every(Number.isFinite))
      part.beforeRender({ clay: true })
      assert.ok(!extra.material.vertexColors)
      part.beforeRender({ clay: false })
      assert.ok(extra.material.vertexColors)
      const anchors = extra.geometry.userData.anchors.map(({ start, vertex }) => ({
        start,
        vertex,
        rest: read(extra.geometry.attributes.position, start).distanceTo(read(p, vertex)),
      }))
      for (const clip of animations) {
        mixer.stopAllAction()
        mixer.clipAction(clip).play()
        for (const phase of [0.08, 0.37, 0.78]) {
          controller.beforePose()
          mixer.setTime(clip.duration * phase)
          controller.afterPose()
          scene.updateMatrixWorld(true)
          for (const { start, vertex, rest } of anchors) {
            const a = extra.getVertexPosition(start, new Vector3())
            const b = mesh.getVertexPosition(vertex, new Vector3())
            drift = Math.max(drift, Math.abs(a.distanceTo(b) - rest))
          }
          poses++
        }
      }
    }
    assert.ok(drift < 0.008, `${id} attachment drift ${drift}`)
    apply(defaults)
    assert.ok(!extra.visible)
    assert.deepEqual(p.array, source.attributes.position.array)
    assert.deepEqual(n.array, source.attributes.normal.array)
    assert.deepEqual(mesh.geometry.index.array, source.index.array)
    assert.deepEqual(mesh.geometry.drawRange, source.drawRange)
  } finally {
    mixer.stopAllAction()
    part.dispose()
    controller.dispose()
  }
  assert.equal(extra.parent, null)
  assert.equal(mesh.geometry, source)
  console.log({ id, poses, clips: animations.length, legacyMaximum, maximum, drift })
}
