import { Vector3 } from 'three'
import { shape } from './designs.mjs'

export const first = 8050,
  count = 745,
  seam = 13995
const tau = Math.PI * 2
const x0 = -2.282,
  y0 = 2.555
const clamp = (x) => Math.max(0, Math.min(1, x))
function smooth(x) {
  const t = clamp(x)
  return t * t * (3 - 2 * t)
}
// Indices are absolute so that the original ring on the skin stays untouched.
// Row zero, including weights and normals, is retained for every shape.
export function sculpt(id, length, width) {
  const vertices = [],
    indices = []
  let loop = Array.from({ length: 12 }, (_, i) => first + i)
  for (let i = 0; i < 12; i++) {
    const j = (i + 1) % 12
    indices.push(seam + i, seam + j, first + i, first + i, seam + j, first + j)
  }
  function point(x, y, z) {
    const t = smooth((y - 0.062) / 0.29)
    const v = new Vector3(
      x0 + x * (1 + 0.168 * width * t),
      y0 + y + 0.176 * length * Math.max(y - 0.064, 0),
      z * (1 + 0.196 * width * t),
    )
    vertices.push(v)
    return first + 11 + vertices.length
  }
  function join(a, b) {
    const n = a.length,
      ratio = b.length / n
    if (ratio !== 1 && ratio !== 2) throw new RangeError('Bad section')
    for (let i = 0; i < n; i++) {
      const k = i * ratio,
        j = (i + 1) % n
      if (ratio === 1) indices.push(a[i], a[j], b[i], b[i], a[j], b[j])
      else indices.push(a[i], a[j], b[k + 1], a[j], b[j * 2], b[k + 1], b[k + 1], b[k], a[i])
    }
  }
  function section(n, fn, base) {
    const result = Array.from({ length: n }, (_, i) => point(...fn((tau * i) / n, i)))
    join(base, result)
    return result
  }
  function oval(base, [x, y, r, d, angle = 0], { keel = 0, wing = 0, ribs = 0, twist = 0 } = {}) {
    const a = (angle * Math.PI) / 180
    return section(
      base[0] === first ? 24 : base.length,
      (theta) => {
        const c = Math.cos(theta),
          s = Math.sin(theta),
          dc = Math.abs(c)
        const factor = ribs ? 1 - 0.125 * (1 - Math.cos(ribs * (theta + twist))) : 1
        const z = -d * factor * (s * (1 - keel) + keel * Math.sign(s) * (1 - dc))
        return [x + Math.cos(a) * r * c * factor, y - Math.sin(a) * r * c * factor - wing * dc ** 3, z]
      },
      base,
    )
  }
  function row(v, options) {
    loop = oval(loop, v, options)
  }
  function stroke(rows, base = loop, options) {
    // Sample the sweep between stations so the outer edge stays
    // curved even when a branch changes direction quickly.
    const body = rows.slice(0, -1)
    for (const [i, v] of body.entries()) {
      base = oval(base, v, options)
      if (i + 1 === body.length) continue
      const next = body[i + 1],
        prev = body[Math.max(i - 1, 0)],
        end = body[Math.min(i + 2, body.length - 1)]
      const steps =
        id === 'sting'
          ? Math.hypot(next[0] - v[0], next[1] - v[1]) > 0.1
            ? 2
            : 1
          : id === 'crescent'
            ? 3
            : 2
      for (let j = 1; j < steps; j++) {
        const t = j / steps
        const at = v.map((b, k) => {
          const a = prev[k],
            c = next[k],
            d = end[k]
          return b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) - a + d)))
        })
        base = oval(base, at, options)
      }
    }
    const [x, y] = rows.at(-1),
      tip = point(x, y, 0)
    for (let i = 0; i < base.length; i++) indices.push(base[i], base[(i + 1) % base.length], tip)
  }
  // Shared bridges close the crotches of a fork. Each bridge is traversed
  // in opposite directions by its two neighbours. No overlapping shells.
  function split(n) {
    const a = n === 2 ? 6 : 4,
      b = 12 - a
    function bridge(i) {
      const v = vertices[loop[i] - first - 12],
        w = vertices[loop[24 - i] - first - 12]
      return [0.25, 0.5, 0.75].map((t) => {
        const p = v.clone().lerp(w, t)
        vertices.push(p)
        return first + 11 + vertices.length
      })
    }
    const r = bridge(a),
      l = a === b ? r : bridge(b)
    const right = [...loop.slice(0, a + 1), ...r, ...loop.slice(24 - a)]
    const left = [l[1], l[0], ...loop.slice(b, 25 - b), l[2]]
    if (n === 2) return [right, left]
    const mid = [r[1], r[0], ...loop.slice(a, b + 1), ...l, ...loop.slice(24 - b, 25 - a), r[2]]
    return [right, mid, left]
  }
  function ball() {
    row([0.022, 0.132, 0.148, 0.134])
    row([0.02, 0.228, 0.145, 0.139])
    row([0.02, 0.267, 0.202, 0.191])
    row([0.02, 0.32, 0.197, 0.182])
    row([0.02, 0.347, 0.158, 0.147])
    // Three staggered courses of pyramidal bosses rise above a round core.
    const radius = 0.431,
      cy = 0.815
    for (let k = 0; k <= 20; k++) {
      const a = ((-72 + 7.2 * k) * Math.PI) / 180
      loop = section(
        24,
        (theta, i) => {
          const step = Math.abs(k - 10)
          const x = step <= 2 ? i % 4 : (i + 2) % 4
          const delta = step <= 2 ? step : Math.abs(step - 5)
          const peak = delta === 0 ? 0.19 : delta === 1 ? 0.099 : delta === 2 ? 0.037 : 0
          const r = radius + (x === 0 ? peak : x === 2 ? 0 : peak * 0.16)
          return [
            0.02 + r * Math.cos(a) * Math.cos(theta),
            cy + r * Math.sin(a),
            -r * Math.cos(a) * Math.sin(theta),
          ]
        },
        loop,
      )
    }
    row([0.02, 1.251, 0.118, 0.118])
    stroke([[0.02, 1.422]])
  }
  function fan() {
    row([0.019, 0.13, 0.153, 0.133])
    row([0.009, 0.218, 0.139, 0.126])
    for (const t of [0, 0.06, 0.15, 0.27, 0.4, 0.54, 0.68, 0.82, 0.92, 0.97, 1]) {
      loop = section(
        48,
        (theta) => {
          const c = Math.cos(theta),
            s = Math.sin(theta)
          const groove = Math.cos(6 * Math.PI * c)
          const x = (0.157 + 0.625 * t) * c
          const y = 0.273 + t * (1.035 - 0.347 * c * c) + t ** 3 * (0.053 * groove)
          const z = -s * (0.118 + 0.035 * Math.sin(t * Math.PI)) * (1 - 0.36 * t) * (1 + 0.35 * t * groove)
          return [x, y, z]
        },
        loop,
      )
    }
    const crest = [loop[0]]
    for (let i = 1; i < 24; i++) {
      const c = Math.cos((i * Math.PI) / 24)
      crest.push(
        point(
          0.782 * c,
          1.308 - 0.347 * c * c + 0.053 * Math.cos(6 * Math.PI * c) + 0.059 * Math.sin((i * Math.PI) / 24),
          0,
        ),
      )
    }
    crest.push(loop[24])
    for (let i = 0; i < 24; i++) {
      const a = loop[i],
        b = loop[i + 1],
        c = loop[(48 - i) % 48],
        d = loop[47 - i]
      if (i < 23) indices.push(a, b, crest[i + 1], d, c, crest[i + 1])
      if (i > 0) indices.push(crest[i + 1], crest[i], a, c, crest[i], crest[i + 1])
    }
  }
  shape(id, { row, stroke, split, ball, fan })
  if (vertices.length + 12 > count) throw new Error('Too many Classic tip vertices')
  return { vertices, indices }
}

export function resizeOriginal(p, length, width) {
  const t = smooth((p.y - y0 - 0.07) / 0.32)
  // A wider hook may extend outwards only, keeping its front clear of the back.
  const dx = width > 0 ? Math.min(p.x - x0 - 0.67, 0) : p.x - x0
  p.x += dx * 0.16 * width * t
  p.z *= 1 + 0.205 * width * t
  p.y += 0.16 * length * Math.max(0, p.y - y0 - 0.07)
  return p
}

export function lighting(points, indices) {
  const normal = points.map(() => new Vector3())
  const edge = new Vector3(),
    f = new Vector3()
  for (let j = 0; j < indices.length; j += 3) {
    const a = indices[j] - first,
      b = indices[j + 1] - first,
      c = indices[j + 2] - first
    if (a >= count || b >= count || c >= count) continue
    f.subVectors(points[b], points[a]).cross(edge.subVectors(points[c], points[a])).normalize()
    normal[a].add(f)
    normal[b].add(f)
    normal[c].add(f)
  }
  return normal.map((n) => n.normalize())
}
