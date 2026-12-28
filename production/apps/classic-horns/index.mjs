import { Vector3 } from 'three'
import { profiles } from '../dragon-creator-model/index.mjs'
import { design, horns } from './designs.mjs'
import { sculpt } from './sculpt.mjs'

export { horns }

const active = new WeakSet()
const offset = 8795,
  half = 876,
  end = offset + half * 2
const isHorn = (i) => i >= offset && i < end
const ready = new Map()
function build(id, source) {
  if (id === 'antler') {
    const p = source.attributes.position
    const vertices = Array.from({ length: half }, (_, j) => new Vector3().fromBufferAttribute(p, offset + j))
    const triangles = Array.from(
      source.index.array.filter((i) => i >= offset && i < offset + half),
      (i) => i - offset,
    )
    return { vertices, triangles, tips: [] }
  }
  if (!ready.has(id)) ready.set(id, sculpt(design(id)))
  return ready.get(id)
}
function validate(recipe) {
  if (recipe?.version !== 1 || !design(recipe.id)) throw new RangeError('Unknown Classic horn pair')
  for (const v of [recipe.length, recipe.spread])
    if (!Number.isFinite(v) || Math.abs(v) > 1) throw new RangeError('Expected dimensions from -1 to 1')
  return Object.freeze({ version: 1, id: recipe.id, length: recipe.length, spread: recipe.spread })
}
function reshape(v, recipe) {
  const x = v.x - 1.95,
    y = v.y - 4.01,
    z = v.z - 0.406
  const t = Math.max(0, Math.min(1, (Math.hypot(x, y, z) - 0.31) / 0.59))
  const w = t * t * (3 - 2 * t)
  const k = 1 + 0.17 * w * recipe.length
  const bias = recipe.id === 'moon' ? 0.11 : ['ram', 'hook'].includes(recipe.id) ? 0.12 : 0.24
  return new Vector3(1.95 + x * k, 4.01 + y * k, 0.406 + z * (1 + w * bias * recipe.spread))
}
function lighting(points, triangles, tips) {
  // Give narrow and broad faces equal influence around sharp bends. At
  // a pointed end the actual final spine direction is the normal.
  const normals = points.map(() => new Vector3())
  const face = new Vector3(),
    side = new Vector3()
  for (let i = 0; i < triangles.length; i += 3) {
    const a = triangles[i],
      b = triangles[i + 1],
      c = triangles[i + 2]
    face.subVectors(points[b], points[a]).cross(side.subVectors(points[c], points[a])).normalize()
    normals[a].add(face)
    normals[b].add(face)
    normals[c].add(face)
  }
  for (const { tip, ring } of tips) {
    const center = new Vector3()
    for (const v of ring) center.add(points[v])
    normals[tip].subVectors(points[tip], center.divideScalar(ring.length))
  }
  for (const n of normals) n.normalize()
  return normals
}

export function bindHorns(mesh, profile) {
  const source = mesh?.geometry
  const expected = profiles.find((p) => p.id === 'adult-parts')
  if (
    !mesh?.isSkinnedMesh ||
    profile?.sha256 !== expected.sha256 ||
    mesh.skeleton.bones.length !== 60 ||
    source.attributes.position.count < 14007 ||
    !source.index
  )
    throw new RangeError('Expected verified adult Classic with parts')
  if (active.has(mesh)) throw new Error('Already bound')
  const body = [],
    indices = source.index.array
  let start = -1,
    original = 0
  for (let i = 0; i < indices.length; i += 3) {
    const a = indices[i],
      b = indices[i + 1],
      c = indices[i + 2]
    if (isHorn(a) !== isHorn(b) || isHorn(a) !== isHorn(c)) throw new RangeError('Invalid horn seam')
    if (isHorn(a)) {
      original += 3
      if (start < 0) start = body.length
    } else body.push(a, b, c)
  }
  if (original !== 10488) throw new RangeError('Wrong Classic layout')
  const head = mesh.skeleton.bones.findIndex((b) => b.name === 'head')
  if (head < 0) throw new RangeError('Head missing')
  const geometry = source.clone()
  let state = validate({ version: 1, id: 'antler', length: 0, spread: 0 }),
    live = true
  active.add(mesh)
  mesh.geometry = geometry
  function check() {
    if (!live || mesh.geometry !== geometry) throw new Error('Inactive horn binding')
  }
  function apply(recipe) {
    check()
    const next = validate(recipe)
    if (state.id === next.id && state.length === next.length && state.spread === next.spread) return state
    const { vertices, triangles, tips } = build(next.id, source)
    if (vertices.length > half) throw new Error('Horn exceeds adult vertex budget')
    const points = vertices.map((v) => reshape(v, next))
    const normals = lighting(points, triangles, tips)
    // Preserve the authored shading on the reference antlers when sliders
    // move a tiny amount either side of the original shape.
    if (next.id === 'antler' && (next.length || next.spread)) {
      const neutral = lighting(vertices, triangles, tips)
      const original = new Vector3()
      for (let j = 0; j < half; j++) {
        original.fromBufferAttribute(source.attributes.normal, offset + j)
        normals[j].sub(neutral[j]).add(original).normalize()
      }
    }
    const { position, normal, skinIndex, skinWeight, uv } = geometry.attributes
    if (next.id === 'antler' && !next.length && !next.spread) {
      for (const [key, a] of Object.entries(geometry.attributes)) {
        const n = a.itemSize
        a.array.set(source.attributes[key].array.subarray(n * offset, n * end), n * offset)
        a.needsUpdate = true
      }
    } else {
      for (let j = 0; j < half; j++) {
        const v = points[j] ?? points[0],
          n = normals[j] ?? normals[0]
        for (const sign of [1, -1]) {
          const k = offset + j + (sign < 0 ? half : 0)
          position.setXYZ(k, v.x, v.y, v.z * sign)
          normal.setXYZ(k, n.x, n.y, n.z * sign)
          skinIndex.setXYZW(k, head, 0, 0, 0)
          skinWeight.setXYZW(k, 1, 0, 0, 0)
          if (next.id === 'antler') uv.copyAt(k, source.attributes.uv, k)
          else
            uv.setXY(
              k,
              0.891 + 0.086 * Math.min(1, Math.max(0, (2.12 - v.x) / 1.6)),
              0.219 - 0.199 * Math.min(1, Math.max(0, (v.y - 3.75) / 1.74)),
            )
        }
      }
      for (const a of [position, normal, skinWeight, skinIndex, uv]) a.needsUpdate = true
    }
    if (next.id !== state.id) {
      const replacement = []
      if (next.id === 'antler') {
        for (const v of indices) if (isHorn(v)) replacement.push(v)
      } else {
        for (const i of triangles) replacement.push(offset + i)
        for (let j = 0; j < triangles.length; j += 3)
          replacement.push(
            offset + half + triangles[j],
            offset + half + triangles[j + 2],
            offset + half + triangles[j + 1],
          )
      }
      geometry.dispose()
      geometry.setIndex([...body.slice(0, start), ...replacement, ...body.slice(start)])
    }
    geometry.boundingSphere = null
    geometry.boundingBox = null
    mesh.boundingBox = null
    mesh.boundingSphere = null
    state = next
    return state
  }
  return Object.freeze({
    get id() {
      return state.id
    },
    select(id) {
      return apply({ ...state, id })
    },
    resize(length, spread) {
      return apply({ ...state, length, spread })
    },
    load: apply,
    snapshot() {
      check()
      return state
    },
    dispose() {
      if (!live) return
      live = false
      if (mesh.geometry === geometry) mesh.geometry = source
      geometry.dispose()
      active.delete(mesh)
      mesh.boundingBox = null
      mesh.boundingSphere = null
    },
  })
}
