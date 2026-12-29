// Young • turn the two longer wrist ornaments clear of the side-view eye ray.
// Rotate rigidly around the original wrist mount and mirror in the sagittal plane.
import { Euler, Quaternion, Vector3 } from 'three'

const aimed = new WeakSet()
const degree = Math.PI / 180
const frames = [1, -1].map((side) => ({
  side,
  pivot: new Vector3(0.44, 0.082, 0.441 * side).multiplyScalar(4.249136925),
  rotation: new Quaternion().setFromEuler(
    new Euler(-30 * side * degree, 20 * side * degree, -10 * degree, 'XYZ'),
  ),
}))

export function aimHand(mesh) {
  const data = mesh?.userData
  if (data?.age !== 'Young' || ![2, 3].includes(data.hook) || aimed.has(mesh.geometry)) return mesh
  const g = mesh.geometry,
    { position, normal } = g.attributes,
    p = new Vector3()
  for (const { side, pivot, rotation } of frames) {
    for (const r of data.ranges) {
      if (r.part !== 'hook' || r.side !== side) continue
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
