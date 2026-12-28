import { BufferAttribute, BufferGeometry, DynamicDrawUsage, Matrix4, Ray, Triangle, Vector3 } from 'three'

const v = (...args) => new Vector3(...args)
const tau = Math.PI * 2
const mix = (a, b, t) => a + (b - a) * t
const smooth = (x) => x * x * (3 - 2 * x)
const clamp = (x) => Math.max(0, Math.min(1, x))

// Find the supporting triangle once in the unposed Classic. Sample the live
// surface by the same three vertices, including the existing muscle motion.
export function tailor(mesh) {
  const g = mesh.geometry,
    p = g.attributes.position,
    f = g.index.array
  const joint = g.attributes.skinIndex
  const point = (i) => v().fromBufferAttribute(p, i)
  const tris = []
  const wing = (i) => {
    const k = joint.getX(i)
    return (k >= 12 && k <= 16) || (k >= 20 && k <= 24)
  }
  for (let i = 0; i < f.length; i += 3) {
    const a = f[i],
      b = f[i + 1],
      c = f[i + 2]
    if (a >= 8050 || b >= 8050 || c >= 8050 || wing(a) || wing(b) || wing(c)) continue
    const tri = new Triangle(point(a), point(b), point(c))
    const lo = tri.a.clone().min(tri.b).min(tri.c),
      hi = tri.a.clone().max(tri.b).max(tri.c)
    if (lo.y > 3.04 || hi.y < 0.32 || hi.x < -1.45) continue
    tris.push({ a, b, c, tri, lo, hi })
  }
  const lookup = new Map()
  const ray = new Ray(),
    hit = v()
  function pin(o, d, vertical) {
    ray.set(o, d)
    let best = Infinity,
      anchor
    const w = v()
    for (const t of tris) {
      if (vertical ? o.x < t.lo.x || o.x > t.hi.x : o.y < t.lo.y || o.y > t.hi.y) continue
      const { a, b, c } = t.tri
      if (!ray.intersectTriangle(a, b, c, false, hit)) continue
      const r = hit.distanceToSquared(o)
      if (r < best) {
        best = r
        anchor = t
        t.tri.getBarycoord(hit, w)
      }
    }
    if (!anchor) throw new Error('Missing Classic cloth anchor')
    return { a: anchor.a, b: anchor.b, c: anchor.c, w, dist: Math.sqrt(best) }
  }
  function pattern(piece, compact) {
    const key = piece.id + compact
    if (lookup.has(key)) return lookup.get(key)
    const points = [],
      indices = [],
      seams = []
    function panel(nx, ny, closed, form) {
      const start = points.length
      for (let j = 0; j <= ny; j++) {
        const y = j / ny
        for (let i = 0; i <= nx; i++) {
          const x = i / nx
          const { o, d, bone, lift, drift, phase = 0, vertical = false, strap = false } = form(x, y)
          const at = pin(o, d, vertical)
          const delta = typeof lift === 'function' ? lift(at.dist) : lift
          const off = d.clone().multiplyScalar(delta)
          const k = points.length
          points.push({ ...at, bone, off, drift, phase, x, y, strap })
          if (i && j) {
            const a = k - nx - 2
            indices.push(a, a + 1, k, a, k, k - 1)
          }
        }
        if (closed) seams.push([start + j * (nx + 1), start + j * (nx + 1) + nx])
      }
    }
    cut(panel, piece, compact)
    const result = { points, indices, seams }
    lookup.set(key, result)
    return result
  }
  return pattern
}

function cut(panel, { slot, style: s }, low) {
  if (slot === 'scarf') {
    panel(low ? 24 : 40, low ? 6 : 12, true, (u, t) => {
      const a = tau * (u - 0.5),
        f = Math.cos(a),
        front = (1 + f) * 0.5
      const wave = Math.sin(a + 0.2)
      const fold =
        s === 0
          ? 0.014 * Math.cos(tau * (t * 2 + 0.18 * wave))
          : s === 1
            ? 0.03 * Math.cos(tau * t * 1.2)
            : 0.024 * Math.cos(tau * (t * 1.3 - 0.36 * wave))
      const center = Math.exp(-a * a * 2.3)
      const hi = 2.75 - 0.085 * f + 0.024 * wave + (s === 1 ? 0.088 * (1 - front) : 0)
      const lo =
        2.565 -
        0.145 * front +
        (s === 0 ? (low ? 0.019 : 0.052) * wave : s === 1 ? 0.026 * Math.cos(5 * a) : -0.33 * center)
      const h =
        mix(hi, lo, t) +
        (low ? 0.047 * (1 - front) * t + 0.014 * (1 - front) * (1 - t) : 0) -
        0.011 * Math.sin(tau * t)
      const knot = s === 2 ? 0.096 * Math.exp(-((a - 0.74) ** 2) * 15) * Math.sin(Math.PI * t) : 0
      return {
        o: v(1.62, h, 0),
        d: v(f, 0, Math.sin(a)),
        bone: 5,
        lift: Math.max(
          ((s === 2 ? 0.12 : 0.08) + (low ? 0.035 : 0)) * smooth(clamp((t - 0.25) * 3)),
          mix(
            low ? 0.085 : 0.022,
            0.102 + fold + 0.014 * Math.sin(t * Math.PI) + knot + (s === 1 ? 0.045 * (1 - t) : 0),
            Math.max(0, Math.sin(t * Math.PI)) ** 0.38,
          ),
        ),
      }
    })
  } else if (slot === 'chest') {
    panel(low ? 16 : 28, low ? 9 : 16, false, (u, t) => {
      const p = u * 2 - 1,
        b = Math.abs(p)
      const top = 2.43 - (s === 0 ? 0.36 * (1 - b) : s === 1 ? 0.25 * (1 - p * p) : 0.17 * (1 - b))
      const bottom = s === 0 ? 1.09 + 0.27 * b : s === 1 ? 1.13 + 0.35 * p * p : 0.955 + 0.47 * b
      const h = mix(top, bottom, t)
      const width = mix(1.19, 0.66, t) + 0.115 * Math.sin(Math.PI * t)
      const a = p * width
      const wave = 0.009 * Math.cos(5 * a + 0.8 * t) + 0.007 * Math.cos(10 * a - t)
      return {
        o: v(1.61, h, 0),
        d: v(Math.cos(a), 0, Math.sin(a)),
        bone: 3,
        lift:
          (low ? 0.035 : 0.017) + (0.045 + 0.029 * t * t + wave) * smooth(clamp(Math.min(1 - b, 1 - t) * 11)),
        drift: v(0.014 * t * t, 0, 0),
        phase: a * 2,
      }
    })
    // A visible yoke carries the bib from both shoulders behind the neck.
    for (const side of [1, -1])
      panel(low ? 3 : 5, low ? 10 : 18, false, (u, t) => {
        const a = mix(0.835, Math.PI, t)
        const h = 2.246 + 0.14 * u + (0.266 + 0.003 * u) * smooth(clamp(t * 3.1))
        return {
          o: v(1.62, h, 0),
          d: v(Math.cos(a), 0, side * Math.sin(a)),
          bone: 5,
          lift: 0.043 + 0.01 * Math.sin(Math.PI * u),
          strap: true,
        }
      })
  } else if (slot === 'legs') {
    for (const side of [1, -1])
      for (const fore of [true, false]) {
        panel(low ? 12 : 22, low ? 4 : 8, true, (u, t) => {
          const a = tau * (u - 0.5),
            f = Math.cos(a),
            z = Math.sin(a)
          const undulate =
            s === 0 ? 0.037 * Math.sin(a + 0.5) : s === 1 ? 0.02 * Math.cos(4 * a) : 0.055 * Math.sin(3 * a)
          const bend = fore ? 0 : Math.max(f, 0) ** 4
          const high = fore
            ? (s === 1 ? 0.887 : 0.872) + undulate * (low ? 0.56 : 1)
            : 0.612 + undulate * 0.4 - (low ? 0.061 : 0.045) * bend
          const h = mix(high, fore ? 0.535 : 0.473, t)
          const x = fore ? 1.71 - 0.465 * (h - 0.57) : -0.886 + Math.max(0, h - 0.52) * 1.27
          const y = fore ? 1.02 - 0.21 * (h - 0.57) : 1 - 0.39 * (h - 0.52)
          const edge =
            s === 0
              ? 0.015 * Math.sin(tau * t * 2 + 0.78 * f)
              : s === 1
                ? 0.056 * Math.exp(-((t - 0.16) ** 2) * 31)
                : 0.024 * Math.cos(t * tau * 1.1)
          return {
            o: v(x, h, side * y),
            d: v(f, 0, z * side),
            bone: fore ? (side > 0 ? 18 : 10) : side > 0 ? 39 : 35,
            lift: (low ? 0.078 : 0.049) + (low ? 0.051 : 0.038) * bend + edge + (s === 1 && fore ? 0.005 : 0),
          }
        })
      }
  } else {
    // Two independent panels leave the ridge and both wing roots clear.
    for (const side of [1, -1])
      panel(low ? 10 : 18, low ? 12 : 19, false, (u, t) => {
        const hem =
          s === 0
            ? 0.24 * (1 - Math.abs(2 * u - 1))
            : s === 1
              ? 0.16 * Math.sin(3 * Math.PI * u) ** 2
              : 0.23 * Math.sin(4 * Math.PI * u) ** 2
        const x = 0.79 - t * (1.33 + 0.085 * u) - 0.83 * hem * smooth(clamp((t - 0.69) / 0.31))
        const spread = smooth(clamp((0.82 - x) / 1.05))
        const a = 0.165 + u * (0.23 + 1.02 * spread) + (0.025 + 0.145 * spread) * (1 - u) ** 2
        const d = v(0, Math.cos(a), side * Math.sin(a))
        const amplitude = Math.sin(Math.PI * u * 5 + 0.6 * t) * (0.024 + 0.034 * t)
        const base = mix(1.042, 0.51, t) + 0.062 * Math.sin(Math.PI * t)
        const z = mix(0.83, 1.17, spread)
        const radius = 1 / Math.hypot(d.y / base, d.z / z)
        const free = smooth(clamp((t - 0.3) / 0.7))
        const lift = (r) => Math.max(0.054, radius - r + 0.074) + 0.55 * (amplitude + 0.08 * free)
        return {
          o: v(x, 1.4, 0),
          d,
          bone: x > 0 ? 2 : 1,
          lift,
          vertical: true,
          drift: v(-0.061 * free, 0.08 * free, side * 0.0352 * free),
          phase: 2.1 * t + 2.2 * u,
        }
      })
  }
}

export function sew(mesh, pattern, garments, low) {
  const pool = new Map(),
    vertices = [],
    indices = [],
    seams = [],
    uv = [],
    type = [],
    ranges = []
  function node(i) {
    if (!pool.has(i)) pool.set(i, v())
    return pool.get(i)
  }
  for (const [slot, piece] of garments) {
    const part = pattern(piece, low),
      start = vertices.length
    for (const { a, b, c, ...p } of part.points) {
      vertices.push({ ...p, a: node(a), b: node(b), c: node(c) })
      uv.push(p.x, p.y)
      type.push(['scarf', 'cape', 'chest', 'legs'].indexOf(slot), p.strap ? piece.style + 3 : piece.style)
    }
    for (const i of part.indices) indices.push(i + start)
    for (const [a, b] of part.seams) seams.push([a + start, b + start])
    ranges.push(Object.freeze({ slot, owner: slot, start, count: part.points.length }))
  }
  const g = new BufferGeometry(),
    pos = new BufferAttribute(new Float32Array(vertices.length * 3), 3)
  pos.setUsage(DynamicDrawUsage)
  g.setAttribute('position', pos)
  g.setAttribute(
    'normal',
    new BufferAttribute(new Float32Array(vertices.length * 3), 3).setUsage(DynamicDrawUsage),
  )
  g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2))
  g.setAttribute('cloth', new BufferAttribute(new Float32Array(type), 2))
  g.setIndex(indices)
  const q = v(),
    n = v()
  // Skin offsets are directions in mesh space. Remove the actor's world
  // transform once per joint before the renderer applies it to the outfit.
  const joints = [...new Set(vertices.map((p) => p.bone))]
  const mat = new Float32Array(mesh.skeleton.bones.length * 16)
  const local = new Matrix4()
  function fit(time) {
    for (const [i, vertex] of pool) mesh.getVertexPosition(i, vertex)
    for (const i of joints) {
      local
        .fromArray(mesh.skeleton.boneMatrices, i * 16)
        .premultiply(mesh.bindMatrixInverse)
        .multiply(mesh.bindMatrix)
        .toArray(mat, i * 16)
    }
    for (let i = 0; i < vertices.length; i++) {
      const { a, b, c, w, bone, off, drift, phase } = vertices[i]
      q.copy(a).multiplyScalar(w.x).addScaledVector(b, w.y).addScaledVector(c, w.z)
      n.copy(off)
      if (drift)
        n.addScaledVector(drift, 0.7 * Math.sin(time * 4.2 - phase) + 0.3 * Math.sin(time * 2.7 + phase))
      const k = bone * 16
      for (let l = 0; l < 3; l++)
        pos.array[3 * i + l] =
          q.getComponent(l) + mat[k + l] * n.x + mat[k + l + 4] * n.y + mat[k + l + 8] * n.z
    }
    pos.needsUpdate = true
    g.computeVertexNormals()
    const normal = g.attributes.normal
    for (const [a, b] of seams) {
      n.fromBufferAttribute(normal, a).add(q.fromBufferAttribute(normal, b)).normalize()
      normal.setXYZ(a, n.x, n.y, n.z)
      normal.setXYZ(b, n.x, n.y, n.z)
    }
    g.boundingSphere = g.boundingBox = null
  }
  return { g, fit, ranges: Object.freeze(ranges) }
}
