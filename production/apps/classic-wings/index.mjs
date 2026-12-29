// Adult Classic. Keep the shoulder loop, skeleton, morph dictionary and body vertex
// numbers intact. Rebuild the two wing panels only when their design changes.
import { BufferAttribute, BufferGeometry } from 'three'
import { controlAt, profiles } from '../dragon-creator-model/index.mjs'
import { setPanel } from './detail.mjs'
export const wingIds = Object.freeze(['classic', 'sail', 'swift'])
const active = new WeakSet()
const supported = profiles.find((p) => p.id === 'adult-parts')
function ease(a, b, x) {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
function bell(n) {
  return Math.exp(-n * n)
}

// Both shapes leave the adjoining strip at the shoulder unchanged.
// Classic looks along X. Y is up, and left and right share a mirrored field.
const sourceRim = [
  [-1.15, 1.71],
  [-1.02, 1.8],
  [-0.866, 1.885],
  [-0.65, 1.94],
  [-0.52, 1.926],
  [-0.4, 1.83],
  [-0.32, 1.735],
  [-0.217, 1.586],
  [-0.192, 1.586],
  [-0.095, 1.756],
  [0.01, 1.84],
  [0.15, 1.895],
  [0.28, 1.91],
  [0.42, 1.9],
  [0.56, 1.86],
  [0.74, 1.74],
]
export function lowerRim(x) {
  for (let i = 1; i < sourceRim.length; i++) {
    const [x1, y1] = sourceRim[i]
    if (x > x1) continue
    const [x0, y0] = sourceRim[i - 1]
    return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0)
  }
  return 1.74
}
export function sculpt(id, x, y, z) {
  if (id === 'classic') return [x, y, z]
  const side = Math.sign(z)
  const outer = ease(0.63, -0.49, x)
  const high = ease(2.65, 3.39, y) * ease(1.25, 0.32, x)
  const back = ease(-0.25, -1.16, x)
  const low = ease(2.82, 1.77, y)
  if (id === 'sail') {
    const vein = bell((y - 2.57 - 0.62 * x) / 0.12) * outer
    // Round off the trailing cusps into a broad leaf. Keep the raised midrib.
    const rim = ease(2.88, 1.87, y) * ease(0.615, 0.17, x)
    const arc = 1.46 + 0.36 * (x + 0.52) ** 2
    return [
      x - 0.155 * outer - 0.045 * back,
      y + 0.45 * high + 0.2 * outer * ease(1.91, 2.82, y) + rim * (arc - lowerRim(x)),
      z + side * (0.23 * outer + 0.14 * rim + 0.037 * vein),
    ]
  }
  // Lift the outer spar and sweep the leading point back. Two deep scallops
  // flank the longer central talon.
  const peak = ease(0.56, -1.16, x)
  const scallop = 0.36 * bell((x + 0.66) / 0.31) + 0.3 * bell((x - 0.155) / 0.21)
  return [
    x - 0.8 * peak - 0.185 * low * outer,
    y + 1.11 * peak + 0.32 * high + 0.4 * back + low * scallop * ease(0.68, 0.5, x),
    z + side * (0.22 * outer + 0.13 * back),
  ]
}

function split(mesh, src) {
  const { skinIndex: j, skinWeight: w, position: p } = src.attributes
  const mask = mesh.skeleton.bones.map((b) => b.name.startsWith('wing'))
  const strength = new Float64Array(p.count)
  for (let i = 0; i < p.count; i++)
    for (let k = 0; k < 4; k++) if (mask[j.getComponent(i, k)]) strength[i] += w.getComponent(i, k)
  const body = [],
    patch = [],
    idx = src.index.array
  for (let k = 0; k < idx.length; k += 3) {
    const a = idx[k],
      b = idx[k + 1],
      c = idx[k + 2]
    const panel = strength[a] + strength[b] + strength[c] > 0.75
    ;(panel ? patch : body).push(a, b, c)
  }
  if (patch.length !== 2524 * 3) throw new Error('Unexpected shoulder topology')
  return { body, patch }
}

// Subdivide selected edges once, consistently on both incident triangles.
// The collar stays at the original resolution so there are no T junctions.
function refine(src, cut, id, design, keep) {
  if (id === 'classic') return { added: [], indices: Array.from(src.index.array) }
  const p = src.attributes.position,
    cache = new Map(),
    added = [],
    indices = keep ? [] : cut.body.slice()
  const mid = (a, b) => {
    const k = Math.min(a, b) * p.count + Math.max(a, b)
    if (keep) return keep.get(k) ?? -1
    if (cache.has(k)) return cache.get(k)
    const x = p.getX(a),
      y = p.getY(a),
      u = p.getX(b),
      v = p.getY(b)
    const threshold = id === 'sail' ? 0.151 : 0.19
    if (design ? !design.split(x, y, u, v) : Math.max(x, u) > 0.15 || Math.hypot(x - u, y - v) < threshold)
      return -1
    const n = p.count + added.length
    added.push([a, b])
    cache.set(k, n)
    return n
  }
  const { patch } = cut
  for (let k = 0; k < patch.length; k += 3) {
    const a = patch[k],
      b = patch[k + 1],
      c = patch[k + 2],
      d = mid(a, b),
      e = mid(b, c),
      f = mid(c, a)
    if (d >= 0 && e >= 0 && f >= 0) indices.push(a, d, f, d, b, e, f, e, c, d, e, f)
    else if (d >= 0 && e >= 0) indices.push(d, b, e, a, d, c, c, d, e)
    else if (e >= 0 && f >= 0) indices.push(e, c, f, b, e, a, a, e, f)
    else if (f >= 0 && d >= 0) indices.push(f, a, d, c, f, b, b, f, d)
    else if (d >= 0) indices.push(a, d, c, d, b, c)
    else if (e >= 0) indices.push(b, e, a, e, c, a)
    else if (f >= 0) indices.push(c, f, b, f, a, b)
    else indices.push(a, b, c)
  }
  return { added, indices }
}

function interpolate(to, from, added) {
  const n = from.itemSize
  to.array.set(from.array)
  for (let k = 0; k < added.length; k++) {
    const [a, b] = added[k]
    for (let c = 0; c < n; c++) {
      to.setComponent(from.count + k, c, (from.getComponent(a, c) + from.getComponent(b, c)) * 0.5)
    }
  }
  to.needsUpdate = true
}

function panel(src, cut, id, design) {
  const geo = new BufferGeometry()
  const { added, indices } = refine(src, cut, id, design)
  function expand(from) {
    const arr = new from.array.constructor((from.count + added.length) * from.itemSize)
    const to = new BufferAttribute(arr, from.itemSize, from.normalized)
    to.name = from.name
    interpolate(to, from, added)
    return to
  }
  geo.setIndex(indices)
  for (const [k, v] of Object.entries(src.attributes)) geo.setAttribute(k, expand(v))
  geo.morphTargetsRelative = src.morphTargetsRelative
  for (const [k, arr] of Object.entries(src.morphAttributes)) geo.morphAttributes[k] = arr.map(expand)
  const { position: p, normal: n, skinIndex: j, skinWeight: w } = geo.attributes
  const count = src.attributes.position.count
  for (let i = 0; i < added.length; i++) {
    const weights = new Map()
    for (const v of added[i])
      for (let m = 0; m < 4; m++) {
        const b = j.getComponent(v, m)
        weights.set(b, (weights.get(b) || 0) + w.getComponent(v, m))
      }
    const top = [...weights].sort((a, b) => b[1] - a[1] || a[0] - b[0]).slice(0, 4)
    const total = top.reduce((s, a) => s + a[1], 0)
    for (let m = 0; m < 4; m++) {
      j.setComponent(count + i, m, top[m]?.[0] ?? 0)
      w.setComponent(count + i, m, (top[m]?.[1] ?? 0) / total)
    }
  }
  const vertices = new Set(cut.patch)
  for (let i = count; i < p.count; i++) vertices.add(i)
  const refresh = (length, width) => {
    // Split the controls along the local span and chord of the folded model.
    function point(x, y, z) {
      const q = design ? design.point(x, y, z) : sculpt(id, x, y, z)
      if (length) q[0] -= length * 0.27 * ease(0.6, -1.16, x)
      if (width) q[1] += width * 0.15 * (q[1] - 2.5) * ease(0.6, -0.34, x)
      // A shortened or widened classic tip normally falls into the thigh
      // on the downstroke. Move its outer portion out as it gains depth.
      if (id === 'classic')
        q[2] +=
          Math.sign(z) *
          (0.14 * Math.max(0, width) + 0.1 * Math.max(0, -length)) *
          ease(0.53, -0.19, x) *
          ease(2.8, 1.72, y)
      return q
    }
    interpolate(p, src.attributes.position, added)
    interpolate(n, src.attributes.normal, added)
    for (const i of vertices) {
      const x = p.getX(i),
        y = p.getY(i),
        z = p.getZ(i)
      const [u, v, t] = point(x, y, z)
      if (x === u && y === v && t === z) continue
      p.setXYZ(i, u, v, t)
      // Apply the cofactor of the deformation gradient to authored normals,
      // including duplicate UV vertices. No smoothing across hard body edges.
      const h = 0.0005,
        [a, b, c] = point(x + h, y, z),
        [d, e, f] = point(x, y + h, z)
      const ax = (a - u) / h,
        ay = (b - v) / h,
        az = (c - t) / h,
        bx = (d - u) / h,
        by = (e - v) / h,
        bz = (f - t) / h
      const nx = n.getX(i),
        ny = n.getY(i),
        nz = n.getZ(i)
      const X = by * nx - ay * ny + (ay * bz - az * by) * nz
      const Y = ax * ny - bx * nx + (az * bx - ax * bz) * nz
      const Z = (ax * by - ay * bx) * nz
      const len = Math.hypot(X, Y, Z) || 1
      n.setXYZ(i, X / len, Y / len, Z / len)
    }
    geo.computeBoundingBox()
    geo.computeBoundingSphere()
  }
  // Each retained midpoint costs at most two triangles. Prefer bends over
  // flat spans. Equal scores are kept or dropped together across UV seams.
  const detail = added.length
    ? {
        faces: indices.slice(cut.body.length),
        base: cut.patch.length,
        reduce(capacity) {
          const ranked = added
            .map(([a, b], i) => {
              const index = count + i
              let error = 0
              for (let j = 0; j < 3; j++) {
                const x = p.getComponent(a, j),
                  y = p.getComponent(b, j)
                const delta = p.getComponent(index, j) - (x + y) / 2
                error += delta * delta
              }
              return { key: Math.min(a, b) * count + Math.max(a, b), index, error }
            })
            .sort((a, b) => b.error - a.error)
          const keep = new Map()
          const cutoff = ranked[capacity]?.error ?? -1
          for (const edge of ranked) {
            if (edge.error <= cutoff) break
            keep.set(edge.key, edge.index)
          }
          return refine(src, cut, id, design, keep).indices
        },
      }
    : null
  return { geo, refresh, detail }
}

export function bindWings(mesh, profile) {
  return bindWingFamily(mesh, profile)
}

// Optional designs share the exact same binding, refinement, weights and lifecycle.
// The original library has no dependency on an extension.
export function bindWingFamily(mesh, profile, designs = new Map()) {
  if (
    profile?.sha256 !== supported.sha256 ||
    !mesh?.isSkinnedMesh ||
    mesh.geometry.attributes.position.count !== 14007 ||
    mesh.geometry.index?.count !== 63318 ||
    mesh.skeleton.bones.length !== 60
  )
    throw new RangeError('Expected verified Classic adult with parts')
  if (active.has(mesh)) throw new Error('Wings already bound')
  const src = mesh.geometry,
    cut = split(mesh, src)
  active.add(mesh)
  let current = 'classic',
    live = true,
    part = null
  function install(g) {
    mesh.geometry = g
    mesh.boundingBox = null
    mesh.boundingSphere = null
  }
  function check() {
    if (!live || mesh.geometry !== (part?.geo ?? src)) throw new Error('Inactive wing binding')
  }
  let length = 0,
    width = 0
  function update(id, l, b) {
    const original = id === 'classic' && !l && !b
    const next = original ? null : current === id && part ? part : panel(src, cut, id, designs.get(id))
    next?.refresh(l, b)
    install(next?.geo ?? src)
    setPanel(mesh, next?.detail)
    if (part !== next) part?.geo.dispose()
    part = next
    current = id
    length = l
    width = b
  }
  return Object.freeze({
    get id() {
      return current
    },
    controlAt(index) {
      check()
      if (!Number.isInteger(index) || index < 0 || index >= mesh.geometry.attributes.position.count)
        return null
      if (index >= src.attributes.position.count) return 'wingSpan'
      return controlAt({ geometry: src, skeleton: mesh.skeleton }, profile.id, index)
    },
    select(id) {
      check()
      if (!wingIds.includes(id) && !designs.has(id)) throw new RangeError('Unsupported wing pair')
      if (id === current) return
      update(id, length, width)
    },
    get dimensions() {
      return { length, width }
    },
    resize(l, b) {
      check()
      if (!Number.isFinite(l) || !Number.isFinite(b) || Math.abs(l) > 1 || Math.abs(b) > 1)
        throw new RangeError('Expected two normalized wing dimensions')
      if (l !== length || b !== width) update(current, l, b)
    },
    refresh() {
      check()
      update(current, length, width)
    },
    dispose() {
      if (!live) return
      if (part && mesh.geometry === part.geo) install(src)
      part?.geo.dispose()
      part = null
      setPanel(mesh, null)
      active.delete(mesh)
      live = false
    },
  })
}
