// Local CPU regression. Uses a verified GLB, no textures or network. Not a collision or GPU test.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { AnimationMixer, LoopOnce, Vector3 } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { bindClassic, identify } from '../dragon-creator-model/index.mjs'

// Exercise the extended family with the same invariants as the originals.
const { bindWings, wingIds } =
  process.argv[3] === '--v2' ? await import('../classic-wings-v2/index.mjs') : await import('./index.mjs')

assert(process.argv[2], 'Usage: node verify.mjs <adult-parts.glb>')
const bytes = readFileSync(process.argv[2])
const profile = await identify(bytes)
assert.equal(profile.id, 'adult-parts')
const { scene, animations } = await new GLTFLoader().parseAsync(Uint8Array.from(bytes).buffer, '')
assert.equal(animations.length, 11)
const mesh = scene.getObjectByName('body')
const { skeleton, geometry: original, morphTargetInfluences } = mesh
const mixer = new AnimationMixer(scene)
const ctrl = bindClassic(mesh, profile)
const source = mesh.geometry
const ref = mesh.clone(false)
ref.morphTargetInfluences = morphTargetInfluences
const w = bindWings(mesh, profile)
assert.throws(() => bindWings(mesh, profile))
assert.throws(() => w.select('invalid'))

// Weld duplicates by exact position for topology only. Preserve the values on each side of UV seams.
function welded(geo) {
  const map = new Map(),
    copies = []
  const p = geo.attributes.position
  const canonical = Array.from({ length: p.count }, (_, i) => {
    const key = [p.getX(i), p.getY(i), p.getZ(i)].join('/')
    if (map.has(key)) copies.push([map.get(key), i])
    else map.set(key, i)
    return map.get(key)
  })
  const edges = new Set(),
    index = geo.index.array
  for (let k = 0; k < index.length; k++) {
    const a = canonical[index[k]],
      b = canonical[index[k % 3 === 2 ? k - 2 : k + 1]]
    assert(a !== b && !edges.has(a * p.count + b), 'Collapsed or repeated directed edge')
    edges.add(a * p.count + b)
  }
  for (const key of edges) {
    const a = Math.floor(key / p.count),
      b = key % p.count
    assert(edges.has(b * p.count + a), 'Open edge or inconsistent winding')
  }
  return { canonical, copies }
}

const { position, skinIndex, skinWeight } = source.attributes
const { canonical } = welded(source)
const weight = canonical.map((_, i) => {
  let total = 0
  for (let k = 0; k < 4; k++) {
    const bone = skeleton.bones[skinIndex.getComponent(i, k)]
    if (bone.name.startsWith('wing')) total += skinWeight.getComponent(i, k)
  }
  return total
})
const body = new Set(),
  panel = new Set(),
  faces = source.index.array
for (let i = 0; i < faces.length; i += 3) {
  const [a, b, c] = faces.subarray(i, i + 3)
  const group = weight[a] + weight[b] + weight[c] > 0.75 ? panel : body
  for (const v of [a, b, c]) group.add(canonical[v])
}
const rim = [...body].filter((i) => panel.has(i))
assert.equal(rim.length, 32)
const shoulder = canonical.flatMap((v, i) => (rim.includes(v) ? [i] : []))
const a = new Vector3(),
  b = new Vector3()
const joints = () => skeleton.bones.flatMap((bone) => bone.quaternion.toArray())
let poses = 0
for (const sign of [0, 1, -1]) {
  const patch = Object.fromEntries(profile.controls.map((k) => [k, k === 'wingFold' ? -sign : sign]))
  const saved = ctrl.apply(patch)
  w.refresh()
  const geometryById = new Map()
  const refreshed = mesh.geometry.attributes.position.array.slice()
  const active = w.id
  for (const id of [...wingIds, ...wingIds]) {
    const playing = geometryById.has(id) ? mixer.clipAction(animations[0]).reset().play() : null
    if (playing) {
      mixer.setTime(0.3 * animations[0].duration)
      ctrl.afterPose()
    }
    const pose = joints()
    w.select(id)
    assert.equal(w.id, id)
    assert.equal(mesh.skeleton, skeleton)
    assert.equal(mesh.morphTargetInfluences, morphTargetInfluences)
    assert.deepEqual(joints(), pose)
    assert.deepEqual(ctrl.snapshot(), saved)
    const geo = mesh.geometry,
      p = geo.attributes.position
    assert.equal(w.controlAt(8795), 'hornLength')
    if (id !== 'classic') {
      assert(p.count > position.count)
      assert.equal(w.controlAt(p.count - 1), 'wingSpan')
    }
    if (id === active) assert.deepEqual(p.array, refreshed)
    if (playing) {
      const previous = geometryById.get(id)
      assert.deepEqual(p.array, previous.points)
      assert.deepEqual(geo.index.array, previous.faces)
      ctrl.beforePose()
      playing.stop()
      continue
    }
    geometryById.set(id, { points: p.array.slice(), faces: geo.index.array.slice() })
    // Check the shoulder, original wing UV splits and every added split. The
    // full model's pre-existing splits are covered by the separate integrity CLI.
    const copies = welded(geo).copies.filter(([i, j]) => j >= position.count || panel.has(canonical[i]))
    for (let i = 0; i < canonical.length; i++)
      if (body.has(canonical[i])) {
        assert(a.fromBufferAttribute(p, i).equals(b.fromBufferAttribute(position, i)), 'Body moved')
      }
    for (const clip of animations) {
      ctrl.beforePose()
      const action = mixer.clipAction(clip).setLoop(LoopOnce, 1)
      action.clampWhenFinished = true
      action.reset().play()
      for (let t = 0; t <= 23; t++) {
        ctrl.beforePose()
        mixer.setTime((clip.duration * t) / 23)
        ctrl.afterPose()
        scene.updateMatrixWorld(true)
        skeleton.update()
        ref.bindMatrixInverse.copy(mesh.bindMatrixInverse)
        for (const i of shoulder) {
          assert(mesh.getVertexPosition(i, a).equals(ref.getVertexPosition(i, b)), 'Shoulder moved')
        }
        for (const [i, j] of copies) {
          assert(
            mesh.getVertexPosition(i, a).distanceToSquared(mesh.getVertexPosition(j, b)) < 1e-12,
            `Open wing seam in ${id} ${clip.name} at ${t}/23`,
          )
        }
        poses++
      }
      ctrl.beforePose()
      action.stop()
    }
  }
}
// Changing dimensions must not edit the body, change the animation pose,
// accumulate edits or carry an old wing surface into the next selection.
assert.throws(() => w.resize(NaN, 0))
assert.throws(() => w.resize(1, 1.01))
for (const id of wingIds) {
  w.select(id)
  const base = mesh.geometry.attributes.position.array.slice()
  for (const [l, breadth] of [
    [1, 1],
    [-1, -1],
    [-1, 1],
    [1, -1],
  ]) {
    w.resize(l, breadth)
    const p = mesh.geometry.attributes.position
    assert.deepEqual(w.dimensions, { length: l, width: breadth })
    assert.notDeepEqual(p.array, base)
    welded(mesh.geometry)
    for (const i of shoulder) assert(a.fromBufferAttribute(p, i).equals(b.fromBufferAttribute(position, i)))
    const changed = p.array.slice()
    w.refresh()
    assert.deepEqual(p.array, changed)
  }
  w.resize(0, 0)
  assert.deepEqual(mesh.geometry.attributes.position.array, base)
}
w.dispose()
assert.throws(() => w.select('classic'))
assert.equal(mesh.geometry, source)
ctrl.dispose()
assert.equal(mesh.geometry, original)
console.log('PASS', wingIds.length, 'variants,', animations.length, 'clips,', poses, 'poses')
