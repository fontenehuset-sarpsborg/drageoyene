import * as T from 'three'

import type { Stage } from '../../src/assets/manifest.ts'

const { smoothstep: smooth } = T.MathUtils

// Local to the calibrated v8 preview. Preserve the original position attribute
// for the eyelid, iris and coat shaders. Existing expression morphs still add
// independently, and tucking the painted horns can turn off just their shape.
function sculpt(body: T.SkinnedMesh, age: number) {
  const g = body.geometry
  const { position, normal } = g.morphAttributes
  const influences = body.morphTargetInfluences
  if (!g.morphTargetsRelative || !position || !normal || !influences) throw Error('Missing growth bindings')
  const p = g.getAttribute('position')
  const n = g.getAttribute('normal')
  const skin = g.getAttribute('skinIndex'),
    weights = g.getAttribute('skinWeight')
  const channel = () => {
    const offset = new T.BufferAttribute(new Float32Array(p.count * 3), 3)
    const direction = new T.BufferAttribute(new Float32Array(p.count * 3), 3)
    position.push(offset)
    normal.push(direction)
    return { offset, direction, index: influences.push(0) - 1 }
  }
  const face = channel()
  const horn = channel()
  const q = new T.Vector3()
  const point = (x: number, y: number, z: number) => {
    const side = Math.abs(z)
    const cheek = smooth(side, 0.11, 0.39)
    const u = x - 2.516,
      v = y - 3.488
    const eye = smooth(y, 3.15, 3.35) * cheek * (1 - smooth(u * u + 1.3 * v * v, 0.035, 0.25))

    const belly =
      smooth(x, -0.36, 0.73) *
      (1 - smooth(x, 1.8, 2.5)) *
      smooth(y, 0.46, 0.91) *
      (1 - smooth(y, 1.32, 2.13)) *
      (1 - smooth(side, 0.46, 0.85))
    const mane = smooth(y, 2.72, 3.35) * (1 - smooth(x, 1.13, 1.84)) * (1 - smooth(side, 0.85, 1.08))
    const cap = smooth(y, 3.8, 4.15)
    const crown = smooth(side, 0.18, 0.5)
    const rear = smooth(y, 3.89, 4.52)
    const snout = smooth(x, 2.56, 3.29) * (1 - smooth(y, 3.1, 3.45))
    const brow = smooth(x, 2.25, 2.74) * smooth(y, 3.31, 3.74) * (1 - smooth(y, 3.69, 4.03))
    return q
      .set(
        (0.231 * u - 0.11 * v) * eye - 0.195 * snout + 0.127 * mane + 0.44 * Math.max(1.93 - x, 0) * cap,
        (0.19 * v + 0.137 * u - 0.013) * eye +
          0.018 * snout -
          0.238 * belly -
          (0.68 - 0.29 * crown) * Math.max(y - 3.91, 0) +
          0.083 * brow,
        Math.sign(z) *
          (0.042 * eye +
            0.049 *
              cheek *
              smooth(y, 2.9, 3.11) *
              (1 - smooth(y, 3.19, 3.54)) *
              smooth(x, 1.96, 2.27) *
              (1 - smooth(x, 2.43, 2.66)) -
            0.16 * Math.max(side - 0.37, 0) * rear) +
          0.13 * z * belly,
      )
      .multiplyScalar(age)
  }
  const a = new T.Vector3(),
    b = new T.Vector3(),
    c = new T.Vector3()
  const delta = new T.Vector3(),
    before = new T.Vector3(),
    after = new T.Vector3()
  const basis = new T.Matrix4(),
    gradient = new T.Matrix3()
  const h = 0.001
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i)
    if (x < -0.36 || y < 0.46) continue
    if (x > 1.73 && y > 2.29 && y < 2.995) {
      // Let the chin follow the lifted head, easing out across the throat.
      let hi = -1,
        w = 0
      for (let k = 0; k < 4; k++)
        if (weights.getComponent(i, k) > 0 && body.skeleton.bones[skin.getComponent(i, k)]?.name === 'head')
          hi = k
      if (hi >= 0) {
        const lift =
          0.72 * age * smooth(x, 1.73, 2.14) * smooth(y, 2.29, 2.69) * (1 - smooth(Math.abs(z), 0.31, 0.64))
        for (let k = 0; k < 4; k++) {
          const name = body.skeleton.bones[skin.getComponent(i, k)]?.name
          if (!name?.startsWith('neck')) continue
          const weight = weights.getComponent(i, k)
          weights.setComponent(i, k, weight * (1 - lift))
          w += weight * lift
        }
        weights.setComponent(i, hi, weights.getComponent(i, hi) + w)
      }
    }
    delta.copy(point(x, y, z))
    if (!delta.lengthSq()) continue
    const layer = x > 1 && x < 2.197 && y > 3.985 && Math.abs(z) > 0.151 + 0.26 * (y - 4) ? horn : face
    layer.offset.setXYZ(i, delta.x, delta.y, delta.z)
    // Carry the original smooth normals through the local deformation.
    a
      .copy(point(x + h, y, z))
      .sub(delta)
      .divideScalar(h).x += 1
    b
      .copy(point(x, y + h, z))
      .sub(delta)
      .divideScalar(h).y += 1
    c
      .copy(point(x, y, z + h))
      .sub(delta)
      .divideScalar(h).z += 1
    gradient.getNormalMatrix(basis.makeBasis(a, b, c))
    before.fromBufferAttribute(n, i)
    after.copy(before).applyNormalMatrix(gradient).sub(before)
    layer.direction.setXYZ(i, after.x, after.y, after.z)
  }
  return (original: boolean) => {
    influences[face.index] = 1
    influences[horn.index] = original ? 1 : 0
  }
}

/** Run once on each isolated specimen, then apply after each absolute pose. */
export function growthShape(root: T.Object3D, stage: Stage) {
  if (stage === 'adult') return () => {}
  // Blend from Adult (0) towards Baby (1) in the same bind space.
  const age = stage === 'baby' ? 1 : 0.48
  const body = root.getObjectByName('body')
  if (!(body instanceof T.SkinnedMesh)) throw Error('Missing growth mesh')
  const shape = sculpt(body, age)
  function joint(name: string) {
    const bone = root.getObjectByName(name)
    if (!(bone instanceof T.Bone)) throw Error('Missing growth joint')
    return bone
  }
  const base = joint('root'),
    head = joint('head'),
    tail = joint('tail1')
  const wings = [joint('wingarmL'), joint('wingarmR')]
  const offset = new T.Vector3(0.146, 0.232, 0)
  offset.applyQuaternion(joint('neck2').getWorldQuaternion(new T.Quaternion()).invert()).multiplyScalar(age)
  const outer = [joint('wingforeL'), joint('wingforeR')]
  return () => {
    base.scale.set(1 - 0.184 * age, 1 - 0.307 * age, 1 - 0.112 * age)
    head.scale.set(1 + 0.383 * age, 1 + 0.423 * age, 1 + 0.538 * age)
    // A crouch follows the shorter legs. Restore the full lift in flight.
    base.position.y *= 1 - 0.307 * age * (1 - smooth(base.position.y, 0, 0.72))
    head.position.add(offset)
    for (const wing of wings) wing.scale.setScalar(1 - 0.072 * age)
    for (const wing of outer) wing.scale.setScalar(1 - 0.206 * age)
    tail.scale.setScalar(1 - 0.214 * age)
    let original = true
    const parts = head.children.find((o) => o instanceof T.Group)
    if (parts)
      for (const part of parts.children) {
        if (!part.visible) continue
        if (part.name.startsWith('horns-')) {
          original = false
          part.scale.set(1 - 0.56 * age, 1 - 0.51 * age, 1 - 0.24 * age)
          part.position.set(1.99 * 0.56 * age, 4 * 0.51 * age, 0)
        }
        if (part.name.startsWith('neck-')) part.scale.setScalar(1 - 0.3 * age)
      }
    shape(original)
  }
}
