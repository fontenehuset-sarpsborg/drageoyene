import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import { growthShape } from '../apps/playground/growthShape.ts'
import { createSampler } from '../apps/playground/pose.ts'

// Five synthetic samples at the muzzle, horn, chin, cheek and belly.
function rig() {
  const root = new T.Group()
  const bone = (name: string, parent: T.Object3D) => {
    const b = new T.Bone()
    b.name = name
    parent.add(b)
    return b
  }
  const base = bone('root', root)
  const neck = bone('neck2', base)
  const head = bone('head', neck)
  const tail = bone('tail1', base)
  const wings = ['wingarmL', 'wingarmR', 'wingforeL', 'wingforeR'].map((name) => bone(name, base))
  const g = new T.BufferGeometry()
  const positions = [3.23, 2.98, 0.32, 1.46, 4.37, 0.65, 2.11, 2.74, 0.14, 2.29, 3.12, 0.45, 1.3, 1, 0.25]
  const repeat = (values: number[]) => Array(5).fill(values).flat()
  g.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  g.setAttribute('normal', new T.Float32BufferAttribute(repeat([0, 0, 1]), 3))
  g.setAttribute('skinIndex', new T.Uint16BufferAttribute(repeat([0, 1, 0, 0]), 4))
  g.setAttribute('skinWeight', new T.Float32BufferAttribute(repeat([0.7, 0.3, 0, 0]), 4))
  g.morphTargetsRelative = true
  for (const attr of ['position', 'normal'] as const)
    g.morphAttributes[attr] = [new T.Float32BufferAttribute(repeat([0, 0, 0]), 3)]
  const body = new T.SkinnedMesh(g)
  body.name = 'body'
  root.add(body)
  body.bind(new T.Skeleton([head, neck, base, tail, ...wings]))
  const morphs = body.morphTargetInfluences
  assert.ok(morphs)
  morphs[0] = 0.45
  return { root, base, head, tail, g, morphs }
}

test('Adult is untouched, Young and Baby preserve paint, expression and normalised weights', () => {
  const samples = (['adult', 'young', 'baby'] as const).map((stage) => {
    const { root, base, head, tail, g, morphs } = rig()
    const paint = g.getAttribute('position').array.slice()
    const grow = growthShape(root, stage)
    assert.equal(base.scale.y, 1)
    assert.equal(head.position.length(), 0)
    grow()
    assert.deepEqual(g.getAttribute('position').array, paint)
    const weights = g.getAttribute('skinWeight')
    assert.ok(Math.abs(weights.getX(2) + weights.getY(2) - 1) < 1e-6)
    if (stage === 'adult') {
      assert.deepEqual(morphs, [0.45])
      assert.equal(head.position.length(), 0)
      assert.equal(g.morphAttributes.position?.length, 1)
      assert.equal(weights.getX(2), Math.fround(0.7))
    } else {
      assert.deepEqual(morphs, [0.45, 1, 1])
      const face = g.morphAttributes.position?.[1]
      const horns = g.morphAttributes.position?.[2]
      assert.ok(face && horns)
      assert.ok(face.getX(0) < 0 && face.getZ(3) > 0 && face.getY(4) < 0)
      assert.ok(horns.getY(1) < 0 && face.getY(1) === 0)
      assert.ok(weights.getX(2) > 0.7)
    }
    return [head.scale.x, 1 / base.scale.y, 1 / tail.scale.x]
  })
  const [adult, young, baby] = samples
  assert.ok(adult && young && baby)
  assert.deepEqual(adult, [1, 1, 1])
  for (const [i, value] of young.entries()) assert.ok(value > 1 && value < (baby[i] ?? 0))
})

test('A crouch scales to the shorter legs and a full flight survives a reversible scrub', () => {
  const { root, head, base, morphs } = rig()
  const grow = growthShape(root, 'baby')
  const sampler = createSampler(root, [
    new T.AnimationClip('rise', 1, [
      new T.VectorKeyframeTrack('root.position', [0, 1], [0, -0.12, 0, 0, 1.2, 0]),
    ]),
  ])
  const parts = new T.Group(),
    horns = new T.Mesh()
  horns.name = 'horns-steam'
  head.add(parts)
  parts.add(horns)
  const pose = (t: number) => {
    sampler.pose('rise', t)
    grow()
    root.updateMatrixWorld(true)
    return head.matrixWorld.clone()
  }
  const first = pose(0)
  assert.ok(Math.abs(base.position.y + base.scale.y * 0.12) < 1e-6)
  assert.deepEqual(morphs, [0.45, 1, 0])
  assert.ok(horns.scale.x < 1)
  horns.visible = false
  pose(1)
  assert.deepEqual(morphs, [0.45, 1, 1])
  assert.ok(Math.abs(base.position.y - 1.2) < 1e-6)
  assert.ok(first.equals(pose(0)))
  sampler.dispose()
})
