import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { bindClassic, identify, profiles } from '../dragon-creator-model/index.mjs'
import { change, checkDraft, createHistory, fresh, read } from '../dragon-creator-ui/drafts.mjs'
import { featuresOf, modulesFor } from '../dragon-creator-ui/features.mjs'
import { attachFace, controls, installFace } from './index.mjs'

const zero = { snout: 0, jaw: 0, eyes: 0 }
const adult = profiles.find((p) => p.id === 'adult')
const ages = ['baby', 'young', 'adult', 'adult-parts']

test('Ansikt shares the Classic binding, saves and undoes on each supported profile', (t) => {
  t.after(installFace())
  for (const age of ages) {
    const profile = profiles.find((p) => p.id === age)
    const face = modulesFor(profile).find((m) => m.id === 'face')
    assert(face && !face.bind)
    assert.deepEqual(
      featuresOf(age)
        .filter((f) => f.category === 'head')
        .map((f) => f.id),
      ['face/snout', 'face/jaw', 'face/eyes'],
    )
    const base = fresh(age)
    const history = createHistory(base)
    const draft = change(base, { 'face/eyes': 0.5, 'face/snout': -0.3, 'face/jaw': 1 })
    history.commit(draft)
    const saved = checkDraft(JSON.parse(JSON.stringify(draft)), true)
    assert.equal(read(saved, 'face/eyes'), 0.5)
    assert.equal(read(saved, 'face/snout'), -0.3)
    assert.equal(read(saved, 'face/jaw'), 1)
    assert.deepEqual(history.undo(), base)
    assert(!face.supports({ ...profile, sha256: 'unverified' }))
  }
})

test('Both cheeks, lips and mouth socket follow edits without touching the body or accumulating offsets', () => {
  const geometry = new T.BufferGeometry()
  const xyz = [3, 3.09, 0, 2.87, 3, 0.1, 2.87, 3, -0.1, 2.54, 3.56, 0.375, 2.54, 3.56, -0.375, 1, 1, 1]
  geometry.setAttribute('position', new T.Float32BufferAttribute(xyz, 3))
  geometry.setAttribute('normal', new T.Float32BufferAttribute(Array(6).fill([1, 0, 0]).flat(), 3))
  const head = new T.Bone(),
    mouth = new T.Bone()
  head.name = 'head'
  mouth.name = 'socketmouth'
  head.add(mouth)
  mouth.position.set(3, 3.09, 0)
  const mesh = new T.SkinnedMesh(geometry)
  mesh.add(head)
  mesh.bind(new T.Skeleton([head, mouth]))
  const face = attachFace({ mesh, profile: adult, THREE: T })
  assert.throws(() => face.apply({ ...zero, jaw: NaN }), RangeError)
  assert.throws(() => face.apply({ ...zero, eyes: 1.01 }), RangeError)
  const p = geometry.attributes.position
  assert.equal(face.controlAt(5), null)
  face.apply({ snout: 1, jaw: 1, eyes: 1 })
  assert(p.getX(0) > 3)
  assert(p.getZ(1) > 0.1)
  assert.equal(p.getZ(1), -p.getZ(2))
  assert(p.getY(3) > 3.56)
  assert.equal(p.getY(3), p.getY(4))
  assert.deepEqual([...p.array.slice(-3)], [1, 1, 1])
  for (let frame = 0; frame < 16; frame++) {
    face.beforePose()
    assert.equal(mouth.position.x, 3)
    face.afterPose()
    assert(Math.abs(mouth.position.x - p.getX(0)) < 1e-6)
  }
  face.beforePose()
  mouth.position.x = 3.2
  face.afterPose()
  assert(Math.abs(mouth.position.x - p.getX(0) - 0.2) < 1e-6)
  face.dispose()
  assert.equal(mouth.position.x, 3.2)
})

// Optional local check. Authenticate the original bytes before stripping only
// image/material references from an in-memory copy for a CPU-only GLTFLoader.
async function load(file, id) {
  const bytes = readFileSync(file)
  const profile = await identify(Uint8Array.from(bytes).buffer)
  assert.equal(profile.id, id)
  const length = bytes.readUInt32LE(12)
  const doc = JSON.parse(bytes.toString('utf8', 20, 20 + length))
  assert(!doc.buffers.some((b) => b.uri))
  delete doc.images
  delete doc.materials
  delete doc.textures
  for (const m of doc.meshes) for (const p of m.primitives) delete p.material
  const json = Buffer.from(JSON.stringify(doc))
  assert(json.length <= length)
  bytes.fill(32, 20, 20 + length)
  bytes.set(json, 20)
  const { scene, animations } = await new GLTFLoader().parseAsync(Uint8Array.from(bytes).buffer, '')
  return { scene, animations, profile, mesh: scene.getObjectByName('body') }
}

const folder = process.env.CLASSIC_MODELS
for (const id of ages)
  test(`Private Classic face, pose and reset / ${id}`, { skip: !folder }, async (t) => {
    const { scene, mesh, profile, animations } = await load(join(folder, `${id}.glb`), id)
    assert.equal(animations.length, 11)
    const owner = bindClassic(mesh, profile)
    const face = attachFace({ mesh, profile, THREE: T })
    t.after(() => {
      face.dispose()
      owner.dispose()
    })
    const mixer = new T.AnimationMixer(scene)
    const mouth = mesh.skeleton.bones.find((b) => b.name === 'socketmouth')
    const { position, normal } = mesh.geometry.attributes
    // A baby's folded forelegs are close enough to the jaw to fall within
    // the muzzle box. The transition may reach the throat, never the limbs.
    const { skinIndex, skinWeight } = mesh.geometry.attributes
    for (let i = 0; i < position.count; i++) {
      if (!face.controlAt(i)) continue
      let bone = 0
      for (let k = 1; k < 4; k++)
        if (skinWeight.getComponent(i, k) > skinWeight.getComponent(i, bone)) bone = k
      const name = mesh.skeleton.bones[skinIndex.getComponent(i, bone)].name
      assert(['head', 'jaw', 'neck1'].includes(name), name)
    }
    const p = position.array.slice(),
      n = normal.array.slice()
    const restore = () => {
      position.array.set(p)
      normal.array.set(n)
    }
    for (const c of controls) {
      restore()
      face.apply({ ...zero, [c.id]: 1 })
      const changed = p.reduce((count, v, i) => count + (v !== position.array[i]), 0)
      assert(changed > 20 && changed < p.length / 2, c.id)
      assert(normal.array.every(Number.isFinite))
      assert.notDeepEqual(normal.array, n)
    }
    for (const k of [-1, 1]) {
      restore()
      face.apply({ snout: k, jaw: -k, eyes: k })
      for (const clip of animations) {
        const action = mixer.clipAction(clip).reset().play()
        mixer.setTime(clip.duration * 0.31)
        const start = mouth.position.clone()
        const morphs = mesh.morphTargetInfluences.slice()
        face.afterPose()
        scene.updateMatrixWorld(true)
        assert(mouth.position.distanceTo(start) > 0.001)
        assert.deepEqual(mesh.morphTargetInfluences, morphs)
        face.beforePose()
        assert(mouth.position.equals(start))
        action.stop()
      }
    }
    restore()
    face.apply(zero)
    assert.deepEqual(position.array, p)
    assert.deepEqual(normal.array, n)
  })

test('Face stays attached when the adult changes wings and flexes', { skip: !folder }, async (t) => {
  const { bind, shapeFeatures } = await import('../creator-bridge/shape.mjs')
  const { scene, mesh, profile, animations } = await load(join(folder, 'adult-parts.glb'), 'adult-parts')
  const owner = bind({ mesh, profile })
  const face = attachFace({ mesh, profile, THREE: T })
  t.after(() => {
    face.dispose()
    owner.dispose()
  })
  const mixer = new T.AnimationMixer(scene)
  const action = mixer.clipAction(animations.find((c) => c.name === 'flight')).play()
  const neutral = Object.fromEntries(shapeFeatures.map((f) => [f.id, f.neutral]))
  const options = shapeFeatures.find((f) => f.id === 'wing').options
  for (const { id: wing } of [options[1], options[2], options[0]]) {
    owner.applyShape({ ...neutral, wing, neck: 0.7, flex: 1 })
    const { position, normal } = mesh.geometry.attributes
    const p = position.array.slice(),
      n = normal.array.slice()
    face.apply({ snout: 1, jaw: -1, eyes: 1 })
    const changed = []
    for (let i = 0; i < position.count; i++) if (face.controlAt(i)) changed.push(i)
    const expected = changed.map((i) => position.getX(i))
    assert(changed.some((i) => position.getX(i) !== p[3 * i]))
    for (let k = 0; k < 8; k++) {
      mixer.update(0.05)
      owner.afterPose()
      face.afterPose()
      scene.updateMatrixWorld(true)
      assert.deepEqual(
        changed.map((i) => position.getX(i)),
        expected,
      )
      face.beforePose()
      owner.beforePose()
    }
    position.array.set(p)
    normal.array.set(n)
  }
  action.stop()
})
