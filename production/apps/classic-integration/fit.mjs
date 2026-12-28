import { Matrix4, Vector3 } from 'three'

import { fitPanel } from '../classic-wings/detail.mjs'

// Plates and cloth share the same indexed, tightly packed triangle layout.
// Match BufferGeometry.computeVertexNormals including Float32 accumulation.
function surfaceNormals() {
  const face = this.index.array,
    p = this.attributes.position.array,
    n = this.attributes.normal.array
  n.fill(0)
  for (let i = 0; i < face.length; i += 3) {
    const a = 3 * face[i],
      b = 3 * face[i + 1],
      c = 3 * face[i + 2]
    const x = p[c] - p[b],
      y = p[c + 1] - p[b + 1],
      z = p[c + 2] - p[b + 2]
    const u = p[a] - p[b],
      v = p[a + 1] - p[b + 1],
      w = p[a + 2] - p[b + 2]
    const nx = y * w - z * v,
      ny = z * u - x * w,
      nz = x * v - y * u
    n[a] += nx
    n[a + 1] += ny
    n[a + 2] += nz
    n[b] += nx
    n[b + 1] += ny
    n[b + 2] += nz
    n[c] += nx
    n[c + 1] += ny
    n[c + 2] += nz
  }
  for (let i = 0; i < n.length; i += 3) {
    const x = n[i],
      y = n[i + 1],
      z = n[i + 2],
      f = 1 / (Math.sqrt(x * x + y * y + z * z) || 1)
    n[i] = x * f
    n[i + 1] = y * f
    n[i + 2] = z * f
  }
  this.attributes.normal.needsUpdate = true
}

// SkinnedMesh.applyBoneTransform multiplies identical matrices at each
// attachment point. Compute them once per pose, retaining double precision.
export function fastGear(mesh, rigs) {
  const { bones, boneInverses } = mesh.skeleton
  const matrices = bones.map(() => new Matrix4())
  const u = new Vector3(),
    v = new Vector3()
  function skin(i, out) {
    const { skinIndex, skinWeight } = mesh.geometry.attributes
    u.copy(out).applyMatrix4(mesh.bindMatrix)
    out.set(0, 0, 0)
    for (let j = 0; j < 4; j++) {
      const w = skinWeight.getComponent(i, j)
      if (w !== 0) out.addScaledVector(v.copy(u).applyMatrix4(matrices[skinIndex.getComponent(i, j)]), w)
    }
    return out.applyMatrix4(mesh.bindMatrixInverse)
  }
  for (const rig of rigs) {
    const g = rig.object.geometry
    if (g.attributes.plate || g.attributes.cloth) g.computeVertexNormals = surfaceNormals
  }
  // Never change the prototype. Only the owned clone is touched during a synchronous fit.
  const base = mesh.applyBoneTransform
  return function fit(time) {
    for (let i = 0; i < matrices.length; i++)
      matrices[i].multiplyMatrices(bones[i].matrixWorld, boneInverses[i])
    mesh.applyBoneTransform = skin
    try {
      let spare = 25_000 * 3
      for (const rig of rigs) {
        rig.update(time)
        if (rig.object.visible) spare -= rig.object.geometry.index.count
      }
      fitPanel(mesh, spare)
    } finally {
      mesh.applyBoneTransform = base
    }
  }
}
