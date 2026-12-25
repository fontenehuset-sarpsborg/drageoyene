import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import { actor } from '../apps/playground/herd.ts'

/** One bone that stands at 1 in every clip and at 0 only in the shape it was made in. */
function puppet() {
  const scene = new T.Group()
  const bone = new T.Bone()
  bone.name = 'hips'
  const mesh = new T.SkinnedMesh(new T.BufferGeometry(), new T.MeshStandardMaterial())
  mesh.add(bone)
  mesh.bind(new T.Skeleton([bone]))
  scene.add(mesh)
  const clip = (name: string) =>
    new T.AnimationClip(name, 1, [new T.VectorKeyframeTrack('hips.position', [0, 1], [0, 1, 0, 0, 1, 0])])
  return { scene, clips: [clip('idle'), clip('bite')], walkSpeed: 1 }
}

test('a bite goes over into rest without falling back to the shape the dragon was made in', () => {
  const a = actor(puppet())
  const height = () => a.root.getObjectByName('hips')?.position.y ?? 0
  a.play('bite')
  let lowest = 1
  for (let t = 0; t < 1.6; t += 1 / 60) {
    a.update(1 / 60)
    lowest = Math.min(lowest, height())
  }
  assert.ok(lowest > 0.99, `sank to ${lowest.toFixed(2)}`)
})

test('walking chosen late in a bite is not taken over by rest', () => {
  for (const chosen of [0.5, 0.85, 0.95]) {
    const p = puppet()
    const walk = p.clips[0]?.clone()
    assert.ok(walk)
    walk.name = 'walk'
    walk.tracks = [new T.VectorKeyframeTrack('hips.position', [0, 1], [0, 3, 0, 0, 3, 0])]
    const a = actor({ ...p, clips: [...p.clips, walk] })
    a.play('bite')
    for (let t = 0; t < 2.5; t += 1 / 60) {
      if (t < chosen && t + 1 / 60 >= chosen) a.play('walk')
      a.update(1 / 60)
    }
    assert.equal(a.root.getObjectByName('hips')?.position.y, 3, `chosen at ${chosen}`)
  }
})

test('an actor that leaves gives its bones back', () => {
  const a = actor(puppet())
  let freed = 0
  a.root.traverse((o) => {
    if (o instanceof T.SkinnedMesh) {
      const dispose = o.skeleton.dispose.bind(o.skeleton)
      o.skeleton.dispose = () => {
        freed++
        dispose()
      }
    }
  })
  a.stop()
  assert.equal(freed, 1)
})
