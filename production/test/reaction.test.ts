import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import { fallContact } from '../apps/playground/collapse.ts'
import { createReaction } from '../apps/playground/reaction.ts'

function fixture(turned = false) {
  const stage = new T.Group(),
    root = new T.Group()
  if (turned) {
    stage.rotation.y = Math.PI
    stage.position.x = 4.8
  }
  stage.add(root)
  function joint(name: string, parent: T.Object3D) {
    const b = new T.Bone()
    b.name = name
    parent.add(b)
    return b
  }
  const body = joint('body', root)
  const head = joint('head', joint('neck2', body))
  const jaw = joint('jaw', head)
  const foot = joint('handR', body)
  const tail = joint('tail5', body)
  // A skin with known floor contacts, independent of private model files.
  const geometry = new T.BoxGeometry(4, 3, 2)
  geometry.translate(0, 1.5, 0)
  const n = geometry.getAttribute('position').count
  geometry.setAttribute('skinIndex', new T.Uint16BufferAttribute(new Uint16Array(n * 4), 4))
  geometry.setAttribute(
    'skinWeight',
    new T.Float32BufferAttribute(
      Array.from({ length: n * 4 }, (_, i) => (i % 4 === 0 ? 1 : 0)),
      4,
    ),
  )
  const mesh = new T.SkinnedMesh(geometry, new T.MeshBasicMaterial())
  root.add(mesh)
  stage.updateMatrixWorld(true)
  mesh.bind(new T.Skeleton([body]))
  const clip = (name: string, height: number) =>
    new T.AnimationClip(name, 1, [new T.NumberKeyframeTrack('body.position[y]', [0, 1], [height, height])])
  const reaction = createReaction(root, [clip('idle', 0), clip('hover', 1.7), clip('glide', 1.7)])
  function floor() {
    stage.updateMatrixWorld(true)
    const p = new T.Vector3()
    let min = Infinity
    for (let i = 0; i < n; i++)
      min = Math.min(min, mesh.getVertexPosition(i, p).applyMatrix4(mesh.matrixWorld).y)
    return min
  }
  function pose() {
    return [root, body, head, foot, jaw, tail].flatMap((b) => [
      ...b.position.toArray(),
      ...b.quaternion.toArray(),
    ])
  }
  return { root, head, jaw, tail, foot, reaction, floor, pose }
}

test('light and heavy hits scale retreat and flinch before returning to the exact base pose', () => {
  for (const air of [false, true]) {
    const { root, head, jaw, reaction, pose } = fixture()
    reaction.rest(air, 0)
    const rest = pose()
    let retreat = 0,
      flinch = 0
    for (const severity of [0.01, 0.12, 0.4, 0.75, 1]) {
      assert.equal(reaction.sample(air, severity, false, 0), 0)
      assert.deepEqual(pose(), rest)
      const blink = reaction.sample(air, severity, false, 0.18)
      assert.ok(blink > 0 && blink <= 1)
      assert.ok(head.quaternion.z > flinch)
      assert.ok(jaw.quaternion.z < 0)
      flinch = head.quaternion.z
      reaction.sample(air, severity, false, 0.33)
      assert.ok(-root.position.x > retreat)
      retreat = -root.position.x
      assert.equal(reaction.sample(air, severity, false, 1), 0)
      assert.deepEqual(pose(), rest)
    }
    assert.ok(retreat > 0.65)
    reaction.dispose()
  }
})

test('a larger finishing hit increases recoil without throwing a grounded body into the air', () => {
  for (const air of [false, true]) {
    const { reaction, root, floor, pose, foot, tail, head } = fixture(true)
    reaction.sample(air, 0.01, true, 0.2)
    const light = root.position.x
    reaction.sample(air, 1, true, 0.2)
    assert.ok(root.position.x < light - 0.1)
    if (!air) assert.ok(Math.abs(floor()) < 1e-6)
    reaction.sample(air, 1, true, 0.55)
    const earlier = tail.quaternion.clone()
    assert.equal(reaction.sample(air, 1, true, 1), 1)
    const held = pose()
    assert.ok(Math.abs(root.rotation.x) < 0.25)
    assert.ok(foot.quaternion.angleTo(new T.Quaternion()) > 0.2)
    assert.ok(head.quaternion.angleTo(new T.Quaternion()) > 0.2)
    assert.ok(tail.quaternion.angleTo(earlier) > 0.1)
    assert.ok(Math.abs(floor()) < 1e-6)
    for (const t of [0.97, 1.3, 10]) {
      assert.equal(reaction.sample(air, 1, true, t), 1)
      assert.deepEqual(pose(), held)
    }
    reaction.dispose()
  }
})

test('the airborne fall accelerates into a timed contact and keeps its weight on the ground', () => {
  const { reaction, floor } = fixture(true)
  const height = (t: number) => {
    reaction.sample(true, 1, true, t)
    return floor()
  }
  assert.ok(Math.abs(height(0) - 1.7) < 1e-6)
  assert.ok(height(0.08) - height(0.16) < height(0.16) - height(0.24))
  assert.ok(height(fallContact - 0.01) > 0)
  assert.ok(Math.abs(height(fallContact)) < 1e-6)
  for (let i = 0; i <= 60; i++) assert.ok(Math.abs(height(fallContact + i / 60)) < 1e-6)
  for (let i = 0; i <= 100; i++) assert.ok(height(i / 100) > -1e-6)
  reaction.dispose()
})

test('seeking backwards after defeat restores the live pose and clears unsupported or invalid input', () => {
  const { reaction, pose } = fixture()
  reaction.sample(true, 0.68, false, 0.19)
  const wanted = pose()
  for (let i = 0; i < 30; i++) {
    reaction.sample(i % 2 === 0, 1, true, i / 20)
    reaction.sample(true, 0.68, false, 0.19)
    assert.deepEqual(pose(), wanted)
  }
  reaction.rest(true, 0)
  const rest = pose()
  for (const s of [0, -1, Number.NaN, Number.POSITIVE_INFINITY]) {
    assert.equal(reaction.sample(true, s, false, 0.15), 0)
    assert.deepEqual(pose(), rest)
  }
  reaction.dispose()
})

test('an idle-only rig remains usable without a wing, face, or contact mesh', () => {
  const root = new T.Group()
  const reaction = createReaction(root, [new T.AnimationClip('idle', 1, [])])
  assert.equal(reaction.sample(true, 1, true, 1), 1)
  assert.ok(root.position.toArray().every(Number.isFinite))
  reaction.rest(true, 0)
  assert.ok(root.position.length() === 0 && root.quaternion.w === 1)
  reaction.dispose()
})
