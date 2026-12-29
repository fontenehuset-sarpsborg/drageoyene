// Keep the original two fittings intact. Re-aim the tall hook and new
// pieces on Young while preserving the paired wrist pivots and the normals.
import { Euler, Quaternion, Vector3 } from 'three'
import { aimHand as original } from './hand.mjs'

const aimed = new WeakSet()
const seated = new WeakSet()
const rad = Math.PI / 180
const frames = [1, -1].map((side) => ({
  side,
  pivot: new Vector3(0.44, 0.082, 0.441 * side).multiplyScalar(4.249136925),
  rotation: new Quaternion().setFromEuler(new Euler(-30 * side * rad, 20 * side * rad, -10 * rad, 'XYZ')),
}))
// Seat the original cap-last shapes using the same buried pivots as the
// later designs. Their authored outer rings stay exactly where they were.
function seat(mesh) {
  const data = mesh?.userData
  if (!data?.recess || data.age === 'Baby' || seated.has(mesh.geometry)) return
  const adult = data.age === 'Adult',
    g = mesh.geometry,
    p = g.attributes.position
  const v = new Vector3(),
    base = new Vector3(),
    target = new Vector3()
  let moved = false
  for (const { part, side, start, count } of data.ranges) {
    // The new Young hover brings the root edge of the hand shield close
    // to the eye ray. Taper the cuff into the wrist, retaining the full sail.
    if (!adult && part === 'hook' && data.hook === 3) {
      for (const [ring, factor] of [
        [1, 0.76],
        [2, 0.84],
        [3, 0.94],
      ]) {
        const offset = start + 1 + ring * 16
        base.set(0, 0, 0)
        for (let j = offset; j < offset + 16; j++) base.add(v.fromBufferAttribute(p, j))
        base.divideScalar(16)
        for (let j = offset; j < offset + 16; j++) {
          v.fromBufferAttribute(p, j).lerp(base, 1 - factor)
          p.setXYZ(j, v.x, v.y, v.z)
        }
      }
      moved = true
    }
    if (data[part] !== 1 || !(part === 'tail' || part === 'hook')) continue
    const cap = start + count - 2,
      span = (count - 2) / 6
    base.fromBufferAttribute(p, cap)
    if (adult)
      target
        .set(...(part === 'hook' ? [0.477, 0.025, 0.4545 * side] : [-0.45, 0.54, -0.0505]))
        .multiplyScalar(5.6806640625)
    else
      target
        .set(...(part === 'hook' ? [0.433, 0.07, 0.434 * side] : [-0.405, 0.702, 0]))
        .multiplyScalar(4.249136925)
    for (let j = start; j < start + span; j++) {
      v.fromBufferAttribute(p, j)
        .sub(base)
        .multiplyScalar(adult ? 0.19 : 0.35)
        .add(target)
      p.setXYZ(j, v.x, v.y, v.z)
    }
    p.setXYZ(cap, target.x, target.y, target.z)
    moved = true
  }
  if (moved) {
    p.needsUpdate = true
    g.computeVertexNormals()
    if (g.boundingBox) g.computeBoundingBox()
    if (g.boundingSphere) g.computeBoundingSphere()
    mesh.boundingBox = mesh.boundingSphere = null
  }
  seated.add(g)
}
export function aimHand(mesh) {
  seat(mesh)
  const data = mesh?.userData
  if (data?.age !== 'Young' || !data.hook || [2, 3].includes(data.hook)) return original(mesh)
  const g = mesh.geometry
  if (aimed.has(g)) return mesh
  const { position, normal } = g.attributes,
    p = new Vector3()
  for (const { side, pivot, rotation } of frames) {
    for (const r of data.ranges)
      if (r.part === 'hook' && r.side === side) {
        for (let j = r.start; j < r.start + r.count; j++) {
          p.fromBufferAttribute(position, j).sub(pivot).applyQuaternion(rotation).add(pivot)
          position.setXYZ(j, p.x, p.y, p.z)
          p.fromBufferAttribute(normal, j).applyQuaternion(rotation)
          normal.setXYZ(j, p.x, p.y, p.z)
        }
      }
  }
  position.needsUpdate = normal.needsUpdate = true
  if (g.boundingBox) g.computeBoundingBox()
  if (g.boundingSphere) g.computeBoundingSphere()
  mesh.boundingBox = mesh.boundingSphere = null
  aimed.add(g)
  return mesh
}
