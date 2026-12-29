import { BufferAttribute, Vector3 } from 'three'

const range = (id, name, category, low, high) => ({
  type: 'range',
  category,
  id,
  name,
  low,
  high,
  min: -1,
  max: 1,
  neutral: 0,
})
export const proportions = [
  range('throat', 'Hals', 'body', 'Smal', 'Bred'),
  range('chest', 'Bryst', 'body', 'Smalt', 'Fyldig'),
  range('muscle', 'Kroppsbygning', 'body', 'Slank', 'Kraftig'),
  range('whip', 'Haletykkelse', 'tail', 'Smal', 'Kraftig'),
]

// Fixed in the bind pose. Never derive a shape from the last animation frame.
// Keep the jaw, eyes, neck seam and very tail tip out of the reshaped area.
export function chain(mesh) {
  const { skeleton, bindMatrix, geometry } = mesh
  if (
    mesh.name !== 'Serpent' ||
    !mesh.isSkinnedMesh ||
    !geometry.attributes.color ||
    !geometry.attributes.skinIndex ||
    !geometry.attributes.skinWeight
  )
    throw new Error('Wrong Serpent layout')
  const ring = Array.from({ length: 40 }, (_, i) => {
    const bone = skeleton.getBoneByName('Body' + String(i).padStart(2, '0'))
    if (!(bone?.userData.radius > 0)) throw new Error('Missing Serpent joint')
    const index = skeleton.bones.indexOf(bone)
    const toLocal = skeleton.boneInverses[index].clone().multiply(bindMatrix)
    const world = toLocal.clone().invert()
    const origin = new Vector3().setFromMatrixPosition(world)
    const axis = (n) => new Vector3().setFromMatrixColumn(world, n).normalize()
    return { bone, index, origin, toLocal, up: axis(1), side: axis(2), radius: bone.userData.radius }
  })
  return ring
}

const bell = (x) => (Math.abs(x) < 1 ? 0.5 + 0.5 * Math.cos(x * Math.PI) : 0)
const size = (i, v) =>
  1 +
  0.17 * v.throat * bell((i - 4) / 4) +
  0.13 * v.chest * bell((i - 10) / 6) +
  0.09 * v.muscle * bell((i - 20) / 12) +
  0.17 * v.whip * bell((i - 33) / 6)

const region = (name, q, dorsal) => {
  if (q >= 0) {
    if (dorsal < -0.8 && q >= 5 && q < 15) return 'belly'
    if (q < 12 && dorsal > 0.28) return 'hood'
    if (q >= 12 && dorsal > 0.82) return 'ridge'
    return q < 7 ? 'throat' : q < 15 ? 'chest' : q < 28 ? 'muscle' : 'whip'
  }
  if (name.startsWith('Horn')) return 'horn'
  if (name.startsWith('Hood')) return 'mane'
  if (name === 'Fin' || name === 'Tip') return 'tip'
  return 'horn'
}

// Preserve vertex IDs, authored normals, skin weights and the original colours.
// The angular coordinates are continuous across the dorsal seam. Pattern samples
// stay on the same spot through a change of pose, width, palette or equipment.
export function shape(mesh, ring) {
  const g = mesh.geometry
  const { position: p, normal, skinIndex, skinWeight } = g.attributes
  const base = p.array.slice()
  const bindNormals = normal.array.slice()
  const byIndex = new Map(ring.map((r, i) => [r.index, i]))
  const places = []
  const coast = new BufferAttribute(new Float32Array(4 * p.count), 4)
  const rows = []
  const point = new Vector3()
  const radial = new Vector3()
  for (let i = 0; i < p.count; i++) {
    let q = 0
    let amount = 0
    let primary = 0
    for (let j = 0; j < 4; j++) {
      const weight = skinWeight.getComponent(i, j)
      if (weight > skinWeight.getComponent(i, primary)) primary = j
      if (!weight) continue
      const k = byIndex.get(skinIndex.getComponent(i, j))
      if (k === undefined) continue
      amount += weight
      q += k * weight
    }
    const name = mesh.skeleton.bones[skinIndex.getComponent(i, primary)].name
    if (amount < 0.5) {
      places.push(region(name, -1, 0))
      continue
    }
    q = Math.min(39, q / amount)
    const a = Math.floor(q)
    const b = Math.min(39, a + 1)
    const u = q - a
    radial.set(0, 0, 0)
    let y = 0
    let z = 0
    for (const [k, w] of [
      [a, 1 - u],
      [b, u],
    ]) {
      const ref = ring[k]
      point.fromBufferAttribute(p, i).applyMatrix4(ref.toLocal)
      radial.addScaledVector(ref.up, point.y * w).addScaledVector(ref.side, point.z * w)
      y += point.y * w
      z += point.z * w
    }
    const dist = Math.max(1e-6, Math.hypot(y, z))
    coast.setXYZW(i, q, y / dist, z / dist, amount)
    places.push(region(name, q, y / dist))
    rows.push({ i, a, b, u, amount, radial: radial.clone() })
  }
  if (!rows.length) throw new Error('No Serpent skin')
  g.setAttribute('coast', coast)
  let key
  return {
    controlAt: (i) => places[i],
    apply(v) {
      const next = proportions.map(({ id }) => v[id]).join('/')
      if (next === key) return
      key = next
      const widths = ring.map(({ bone }, i) => {
        const width = size(i, v)
        bone.userData.thickness = width
        return width
      })
      p.array.set(base)
      normal.array.set(bindNormals)
      if (widths.some((x) => x !== 1)) {
        for (const { i, a, b, u, amount, radial } of rows) {
          const k = (widths[a] + (widths[b] - widths[a]) * u - 1) * amount
          if (!k) continue
          point
            .fromArray(base, i * 3)
            .addScaledVector(radial, k)
            .toArray(p.array, i * 3)
          point.fromArray(bindNormals, i * 3)
          const factor = (-k * point.dot(radial)) / ((1 + k) * Math.max(1e-9, radial.lengthSq()))
          point
            .addScaledVector(radial, factor)
            .normalize()
            .toArray(normal.array, i * 3)
        }
      }
      p.needsUpdate = true
      normal.needsUpdate = true
      g.computeBoundingBox()
      g.computeBoundingSphere()
      mesh.boundingBox = null
      mesh.boundingSphere = null
    },
    dispose() {
      for (const { bone } of ring) delete bone.userData.thickness
      p.array.set(base)
      normal.array.set(bindNormals)
      p.needsUpdate = true
      normal.needsUpdate = true
      g.deleteAttribute('coast')
    },
  }
}
