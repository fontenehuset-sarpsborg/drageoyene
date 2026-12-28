// node apps/creator-bridge/shape.test.mjs /path/to/the/private/adult-parts.glb
// Without a local model the catalogue and recipe tests still run.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { AnimationMixer } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { clone } from 'three/addons/utils/SkeletonUtils.js'
import { roster } from '../classic-integration/roster.mjs'
import { defaults, identify } from '../dragon-creator-model/index.mjs'
import { adopted, fits, register } from '../dragon-creator-ui/features.mjs'
import { adopt, attachShape, bind, hides, replaces, shapeFeatures, shapePreset } from './shape.mjs'

const libraries = shapeFeatures.filter((f) => f.type === 'choice')
const ranges = shapeFeatures.filter((f) => f.type === 'range')
const neutral = Object.fromEntries(shapeFeatures.map((f) => [f.id, f.neutral]))
const adult = 'adult-parts'

test('Classic carries all nine old ranges, six full libraries and the ten outfit shapes', () => {
  register({
    id: 'shape',
    name: 'Classic',
    version: 1,
    features: shapeFeatures,
    supports: (p) => p.id === adult,
    bind,
    attach: attachShape,
    replaces,
    hides,
    adopt,
  })
  assert.deepEqual(adopted('shape', defaults(adult)).values, neutral)
  const old = { ...defaults(adult), muscle: -0.28, hornWidth: 0.52, barbLength: -0.63, wingFold: 1 }
  assert.deepEqual(adopted('shape', old).values, {
    ...neutral,
    forearms: -0.28,
    thighs: -0.28,
    hornSpread: 0.52,
    tipLength: -0.63,
    wingFold: 1,
  })
  assert.equal(replaces.length, 9)
  assert.equal(libraries.length, 6)
  for (const f of libraries) assert.equal(f.options.length, 12)
  assert.equal(ranges.length, 21)
  assert.equal(neutral.horn, 'antler')
  assert.equal(roster.length, 10)
  for (const r of roster) {
    const v = shapePreset(r)
    for (const f of shapeFeatures) assert.ok(fits(f, v[f.id]), `${r.name} ${f.id}`)
    for (const f of libraries) assert.equal(v[f.id], r[f.id])
    for (const f of ranges) assert.equal(v[f.id], Math.round(v[f.id] * 100) / 100)
  }
})

const path = process.argv[2] ?? process.env.CLASSIC_GLB
const buffer = (a) => Buffer.from(a.buffer, a.byteOffset, a.byteLength)
function sameMesh(a, b, label) {
  assert.ok(buffer(a.index.array).equals(buffer(b.index.array)), `${label} index`)
  for (const k of ['position', 'normal', 'uv', 'skinWeight', 'skinIndex']) {
    const p = a.attributes[k].array,
      q = b.attributes[k].array
    const index = buffer(p).equals(buffer(q)) ? -1 : p.findIndex((v, i) => v !== q[i])
    assert.equal(index, -1, `${label} ${k} at ${Math.floor(index / a.attributes[k].itemSize)}`)
    assert.equal(p.length, q.length)
  }
}

test('Classic returns to the same mesh after edits, swaps and animation', { skip: !path }, async (t) => {
  const raw = Uint8Array.from(readFileSync(path)).buffer
  const profile = await identify(raw)
  assert.equal(profile.id, adult)
  const { scene, animations } = await new GLTFLoader().parseAsync(raw, '')
  const actor = () => {
    const root = clone(scene)
    const mesh = root.getObjectByName('body')
    const original = mesh.geometry
    const mixer = new AnimationMixer(root)
    const controller = bind({ mesh, profile })
    const shape = attachShape({ mesh, controller })
    function apply(v) {
      controller.apply(defaults(adult))
      shape.apply({ ...neutral, ...v })
    }
    function pose(name, phase) {
      controller.beforePose()
      mixer.stopAllAction()
      const clip = animations.find((c) => c.name === name)
      mixer.clipAction(clip).reset().play()
      mixer.setTime(clip.duration * phase)
      controller.afterPose()
      root.updateMatrixWorld(true)
      mesh.skeleton.update()
    }
    t.after(() => {
      controller.dispose()
      assert.equal(mesh.geometry, original)
      mixer.stopAllAction()
      mixer.uncacheRoot(root)
      mesh.skeleton.dispose()
    })
    return { original, controller, shape, mesh, apply, pose }
  }
  const a = actor(),
    b = actor()
  const { apply, original, mesh, controller, shape } = a
  sameMesh(mesh.geometry, original, 'initial')
  controller.apply({ muscle: 0.31, hornWidth: 0.4 })
  assert.equal(controller.snapshot().values.muscle, 0.31)
  assert.equal(controller.core.snapshot().requested.thighs, 0.31)
  assert.equal(controller.core.horns.snapshot().spread, 0.4)
  apply({})
  sameMesh(mesh.geometry, original, 'classic restore')
  // Regression from MODEL_REQUESTS: an old neck/back shape came back
  // through the horn clone when a previously selected wing was restored.
  for (const key of ['neck', 'back', 'shoulders', 'chest', 'wingLength', 'footSize']) {
    apply({ wing: 'sail' })
    apply({ wing: 'sail', [key]: 1 })
    apply({ [key]: 1 })
    apply({})
    apply({ wing: 'sail' })
    apply({})
    sameMesh(mesh.geometry, original, key)
  }
  apply({ wingLength: 1, wingWidth: 1, wingSpan: 1 })
  apply({ wing: 'swift', wingLength: 1, wingWidth: 1, wingSpan: 1 })
  apply({ wing: 'swift' })
  apply({})
  sameMesh(mesh.geometry, original, 'resized wing')
  // Adjacent normals must not depend on whether the owner changed the
  // paw or calf first, or swapped wings while that pose was active.
  for (const v of [
    { thighs: 0.9, foot: 'bear' },
    { thighs: 0.9, foot: 'bear', footSize: -0.6 },
    { thighs: 0.9, foot: 'bear', footSize: -0.6, wing: 'swift' },
    { thighs: -0.8, foot: 'snow', wing: 'swift' },
  ]) {
    apply(v)
    b.apply({})
    b.apply(v)
    sameMesh(mesh.geometry, b.mesh.geometry, 'ankles')
  }
  b.apply({})
  apply({ chest: 1, shoulders: -1 })
  assert.ok(shape.limited().includes('chest'))
  apply({})
  assert.deepEqual(shape.limited(), [])
  const changed = () =>
    !buffer(mesh.geometry.attributes.position.array).equals(buffer(original.attributes.position.array))
  // Every option and slider must affect a real mesh or its moving bones.
  for (const f of libraries)
    for (const option of f.options) {
      apply({ [f.id]: option.id })
      assert.equal(changed(), option.id !== f.neutral, `${f.id} ${option.id}`)
      apply({})
      sameMesh(mesh.geometry, original, `${f.id} restore ${option.id}`)
    }
  for (const f of ranges) {
    apply({ [f.id]: 1 })
    const clip = f.id === 'flex' ? 'flight' : 'idle'
    a.pose(clip, 0.27)
    b.pose(clip, 0.27)
    if (f.id === 'wingFold') assert.notDeepEqual(mesh.skeleton.boneMatrices, b.mesh.skeleton.boneMatrices)
    else assert.ok(changed(), f.id)
    apply({})
    a.pose(clip, 0.27)
    sameMesh(mesh.geometry, original, `${f.id} restore`)
    assert.deepEqual(mesh.skeleton.boneMatrices, b.mesh.skeleton.boneMatrices)
  }
  // Compare uninterrupted edits against an independently reset figure.
  for (let i = 0; i < 12; i++) {
    const selected = Object.fromEntries(libraries.map((f) => [f.id, f.options[i].id]))
    const v = {
      ...shapePreset(roster[i % roster.length]),
      ...selected,
      wingSpan: 0.3,
      wingFold: -0.4,
      wingLength: 0.1,
      wingWidth: -0.32,
    }
    a.apply(v)
    b.apply({})
    b.apply(v)
    for (const clip of animations) {
      a.pose(clip.name, 0.39)
      b.pose(clip.name, 0.39)
      const title = `${i} ${clip.name}`
      sameMesh(mesh.geometry, b.mesh.geometry, title)
      assert.deepEqual(mesh.skeleton.boneMatrices, b.mesh.skeleton.boneMatrices, title)
      assert.ok(mesh.geometry.attributes.position.array.every(Number.isFinite), title)
      assert.ok(mesh.skeleton.boneMatrices.every(Number.isFinite), title)
    }
    const count = mesh.geometry.attributes.position.count
    const parts = new Set(Array.from({ length: count }, (_, j) => shape.controlAt(j)))
    for (const f of libraries) assert.ok(parts.has(f.id), f.id)
    if (count > 14007) assert.equal(shape.controlAt(count - 1), 'wing')
    assert.equal(shape.controlAt(count), null)
  }
  apply({})
  sameMesh(mesh.geometry, original, 'return after all clips')
})
