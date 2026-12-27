// The same horn kernel as hornlab/core.py, for a browser. tests/parity.mjs compares the two.
// Lengths in head widths, angles in degrees, +Y out of the skull, +X towards the snout.
export const FINE = 256, SINK = 0.75
const ONE_LINE = ['night', 'storm']
const PI = Math.PI, TAU = 2 * PI, rad = (d) => (d * PI) / 180
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const len = (a) => Math.hypot(a[0], a[1], a[2])
const unit = (a) => { const n = Math.max(len(a), 1e-12); return [a[0] / n, a[1] / n, a[2] / n] }
const mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]
const clamp = (x, a, b) => Math.min(b, Math.max(a, x))
const smooth = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x) }
const mod = (a, n) => ((a % n) + n) % n
const line = (a, b, n) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1))
function interp(x, xs, ys) {
  if (x <= xs[0]) return ys[0]
  const n = xs.length - 1
  if (x >= xs[n]) return ys[n]
  let lo = 0, hi = n
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (xs[m] <= x) lo = m; else hi = m }
  return ys[lo] + ((ys[hi] - ys[lo]) * (x - xs[lo])) / (xs[hi] - xs[lo])
}

export const DEFAULTS = { length: 1, radius: 0.17, aspect: 1, taper: 1, tip: 0.1, flare: 0.12, shoulder: 0, swell: 0, bend: 0, bias: 0, wave: 0, hook: 0, splay: 0, turns: 0, pitch: 0, tighten: 0, phase: 0, upright: 0, twist: 0, flutes: 0, flute: 0, facets: 0, facet: 0, keel: 0, ridges: 0, ridge: 0, step: 0, front: 0, ridge_end: 0.8, branches: [], rings: [], coat: 'ivory' }
const BRANCH = { at: 0.5, az: 0, angle: 45, length: 0.45, radius: 0.72, bend: 20, taper: 1, tip: 0.14, shoulder: 0, fillet: 0.45 }
const RING = { at: 0.35, width: 0.34, height: 0.14, round: 0.5, coat: 'brass' }

class Tube {
  constructor(p, origin = [0, 0, 0], frame = null) {
    this.p = p
    const T = (this.t = line(0, 1, FINE + 1)), u1 = [], u2 = []
    const c = Math.max(p.tighten, 1e-6), a = rad(p.pitch), rate = T.map((t) => ((TAU * p.turns) / (1 - c * t)) * (c / -Math.log(1 - c)))
    let sum = 0
    T.forEach((t, i) => {
      const x = clamp((t - 0.55) / 0.45, 0, 1)
      let u = rad(p.bend) * (1 + p.bias * (2 * t - 1)) + rad(p.wave) * PI * Math.sin(TAU * t) + (rad(p.hook) * 6 * x * (1 - x)) / 0.45
      let w = rad(p.splay)
      if (p.turns) {
        if (i) sum += (rate[i] + rate[i - 1]) / 2
        const roll = (sum / FINE) * Math.sin(a) + rad(p.phase), lead = rate[i] * Math.cos(a) * smooth(-0.02, 0.1, t)
        u += lead * Math.cos(roll); w += lead * Math.sin(roll)
      }
      u1.push(u); u2.push(w)
    })
    let f = [[-1, 0, 0], [0, 0, 1], [0, 1, 0]]
    let fr = [f]
    for (let i = 0; i < FINE; i++) {
      const x = (u1[i] + u1[i + 1]) / 2 / FINE, y = (u2[i] + u2[i + 1]) / 2 / FINE, angle = Math.hypot(x, y)
      if (angle > 1e-12) {
        const n = add([(x * f[0][0]) / angle, (x * f[0][1]) / angle, (x * f[0][2]) / angle], f[1], y / angle)
        const axis = cross(f[2], n), s = Math.sin(angle), k = 1 - Math.cos(angle)
        f = f.map((v) => { const q = cross(axis, v); return add(add(v, q, s), cross(axis, q), k) })
      }
      fr.push(f)
    }
    const walk = () => { let o = [0, 0, 0]; const out = [o]; for (let i = 1; i <= FINE; i++) { o = add(o, add(fr[i][2], fr[i - 1][2]), p.length / 2 / FINE); out.push(o) } return out }
    let C = walk()
    if (p.upright) {
      const reach = unit(C[FINE]), aim = unit(add([reach[0] * (1 - p.upright), reach[1] * (1 - p.upright), reach[2] * (1 - p.upright)], [0, 1, 0], p.upright))
      let axis = cross(reach, aim), full = Math.atan2(len(axis), dot(reach, aim)); axis = unit(axis)
      const flat = fr
      for (let n = 0; n < 4; n++) {
        fr = flat.map((g, i) => { const k = full * smooth(0, 0.22, T[i]); return g.map((v) => { const q = cross(axis, v); return add(add(v, q, Math.sin(k)), cross(axis, q), 1 - Math.cos(k)) }) })
        C = walk()
        full += Math.asin(clamp(dot(cross(unit(C[FINE]), aim), axis), -1, 1))
      }
    }
    if (frame) {
      const turn = (v) => add(add([-v[0] * frame[0][0], -v[0] * frame[0][1], -v[0] * frame[0][2]], frame[1], v[2]), frame[2], v[1])
      C = C.map(turn); fr = fr.map((g) => g.map(turn))
    }
    this.c = C.map((v) => add(v, origin)); this.f = fr
    this.dome = 1 - Math.min(0.12, (1.15 * p.tip * p.radius) / p.length)
    const inv = T.map((t) => (t < p.ridge_end ? 1 / Math.max(1 - (1 - p.tip) * t ** p.taper, 0.2) : 0)), cum = [0]
    for (let i = 1; i <= FINE; i++) cum.push(cum[i - 1] + (inv[i] + inv[i - 1]) / 2)
    this.count = cum.map((v) => (v / Math.max(cum[FINE], 1e-9)) * p.ridges)
  }
  ridge(t) {
    const p = this.p
    if (!p.ridges || !p.ridge) return [0, 0]
    const ph = mod(interp(t, this.t, this.count), 1), crest = 0.5 + 0.38 * p.step
    return [ph < crest ? smooth(0, crest, ph) : 1 - smooth(crest, 1, ph), smooth(0, 0.06, t) * (1 - smooth(p.ridge_end - 0.12, p.ridge_end, t))]
  }
  axisRadius(t) {
    const p = this.p, q = clamp(t, 0, 1), m = p.shoulder
    let r = m ? (q < m ? 1 - (0.1 * q) / m : 0.9 + ((p.tip - 0.9) * (q - m)) / (1 - m)) : 1 - (1 - p.tip) * q ** p.taper
    r += p.swell * Math.sin(PI * q) ** 2 + p.flare * Math.exp((-Math.max(t, 0) * p.length) / p.radius / 0.55)
    const x = clamp((q - this.dome) / (1 - this.dome), 0, 1)
    return p.radius * r * Math.sqrt(Math.max(0, 1 - x * x))
  }
  section(t, th) {
    const p = this.p, a = th - TAU * p.twist * clamp(t, 0, 1)
    let k = 1
    if (p.facets >= 3 && p.facet) { const w = TAU / p.facets; k *= 1 + p.facet * ((Math.cos(w / 2) / Math.cos(mod(a, w) - w / 2)) * 1.06 - 1) }
    if (p.flutes && p.flute) k *= 1 - p.flute * (0.5 - 0.5 * Math.cos(p.flutes * a)) ** 0.8
    if (p.keel) k *= 1 + p.keel * Math.max(0, -Math.cos(a)) ** 6
    return k
  }
  radius(t, th, ridges = true) {
    let r = this.axisRadius(t) * this.section(t, th)
    if (ridges && this.p.ridges) { const [h, env] = this.ridge(clamp(t, 0, 1)); r *= 1 + this.p.ridge * h * env * (1 - this.p.front * (0.5 + 0.5 * Math.cos(th))) }
    return r
  }
  at(t) {
    const x = clamp(t, 0, 1) * FINE, i = Math.min(Math.floor(x), FINE - 1), k = x - i
    const f = [0, 1, 2].map((j) => unit(mix(this.f[i][j], this.f[i + 1][j], k)))
    return [add(mix(this.c[i], this.c[i + 1], k), this.f[0][2], Math.min(t, 0) * this.p.length), f]
  }
  around(t, th, r) { const [c, f] = this.at(t); return add(add(c, f[0], Math.cos(th) * r), f[1], Math.sin(th) * r * this.p.aspect) }
  surface(t, th) { return this.around(t, th, this.radius(t, th)) }
  normal(t, th) {
    if (t >= 0.99999) return this.at(t)[1][2]
    const e = 1e-4, q = clamp(t, -9, this.dome + (1 - this.dome) * 0.999)
    return unit(cross(add(this.surface(t, th + e), this.surface(t, th - e), -1), add(this.surface(q + e / 2, th), this.surface(q - e / 2, th), -1)))
  }
  nearest(q) {
    let best = 0, d = Infinity
    for (let i = 0; i <= FINE; i++) { const v = this.c[i], x = (q[0] - v[0]) ** 2 + (q[1] - v[1]) ** 2 + (q[2] - v[2]) ** 2; if (x < d) { d = x; best = i } }
    let t = best / FINE, [c, f] = this.at(t)
    t = clamp(t + clamp(dot(add(q, c, -1), f[2]) / this.p.length, -0.5 / FINE, 0.5 / FINE), 0, 1);
    [c, f] = this.at(t)
    const v = add(q, c, -1), x = dot(v, f[0]), y = dot(v, f[1]), th = Math.atan2(y / this.p.aspect, x)
    return [t, th, Math.hypot(x, y) - Math.hypot(Math.cos(th), this.p.aspect * Math.sin(th)) * this.radius(t, th)]
  }
}

class Mesh {
  constructor(name, coat) { Object.assign(this, { name, coat, v: [], n: [], uv: [], shade: [], f: [] }) }
  grid(P, N, UV, S, flip = false) {
    const start = this.v.length, cols = P[0].length
    P.forEach((row, i) => row.forEach((p, j) => { this.v.push(p); this.n.push(N[i][j]); this.uv.push(UV[i][j]); this.shade.push(S[i][j]) }))
    const same = (a, b) => { const p = this.v[a], q = this.v[b]; return Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) + Math.abs(p[2] - q[2]) < 2e-7 }
    const tri = (a, b, c) => { if (!same(a, b) && !same(b, c) && !same(a, c)) this.f.push(flip ? [c, b, a] : [a, b, c]) }
    for (let i = 0; i < P.length - 1; i++) for (let j = 0; j < cols - 1; j++) { const a = start + i * cols + j; tri(a, a + 1, a + cols + 1); tri(a, a + cols + 1, a + cols) }
  }
}

function rowsFor(tube, count) {
  const { t, f, p } = tube, cost = [0]
  for (let i = 1; i <= FINE; i++) cost.push(cost[i - 1] + Math.acos(clamp(dot(f[i][2], f[i - 1][2]), -1, 1)) / rad(16) + 5 / FINE)
  const even = line(0, cost[FINE], count + 1).map((x) => interp(x, cost, t))
  let out = even.filter((x) => x < tube.dome - 0.01)
  if (p.ridges && p.ridge) {
    const crest = 0.5 + 0.38 * p.step, marks = []
    for (let i = 0; i < p.ridges; i++) for (const s of [0, crest * 0.5, crest, (1 + crest) / 2]) marks.push(interp(i + s, tube.count, t))
    out = [...marks, ...even.filter((x) => x > p.ridge_end && x < tube.dome - 0.01)]
  }
  out.push(...line(0, PI / 2, count > 14 ? 5 : 4).map((x) => tube.dome + (1 - tube.dome) * Math.sin(x)))
  if (p.shoulder) out.push(p.shoulder - 0.012, p.shoulder + 0.012)
  out = [...new Set(out.map((x) => Math.round(x * 1e6) / 1e6))].sort((a, b) => a - b)
  const keep = [0]
  for (const v of out) if (v - keep.at(-1) > 0.004 || v >= 1) keep.push(v)
  return keep
}

function shadeOf(tube, t, th) {
  const p = tube.p, [h, env] = tube.ridge(clamp(t, 0, 1))
  let s = 1 - 0.42 * (1 - h) * env * (1 - p.front * (0.5 + 0.5 * Math.cos(th))) * Math.min(1, p.ridge / 0.12)
  if (p.flutes && p.flute) s *= 1 - 0.4 * (0.5 - 0.5 * Math.cos(p.flutes * (th - TAU * p.twist * clamp(t, 0, 1)))) * Math.min(1, p.flute / 0.15)
  return s * (1 - 0.3 * Math.exp((-Math.max(t, 0) * p.length) / p.radius / 0.45))
}

function addTube(mesh, tube, rows, sides, sink) {
  const th = line(0, TAU, sides + 1), T = [-sink, -sink, ...rows], last = T.length - 1
  const P = T.map((t) => th.map((a) => tube.surface(t, a))), N = T.map((t) => th.map((a) => tube.normal(t, a)))
  P.forEach((r, i) => { r[sides] = r[0]; N[i][sides] = N[i][0] })
  const down = tube.f[0][2].map((x) => -x)
  P[0] = th.map(() => tube.at(-sink)[0]); N[0] = th.map(() => down); P[last] = th.map(() => tube.at(1)[0])
  mesh.grid(P, N, T.map((t) => th.map((a) => [a / TAU, clamp(t, 0, 1)])), T.map((t) => th.map((a) => shadeOf(tube, t, a))))
}

function addBranch(mesh, parent, tube, b, count, sides) {
  const th = line(0, TAU, sides + 1).slice(0, -1), size = b.fillet * tube.p.radius, probe = line(0, 0.85, 140)
  const D = probe.map((t) => th.map((a) => parent.nearest(tube.around(t, a, tube.radius(t, a, false)))[2]))
  if (!th.every((_, j) => D.some((r) => r[j] > size))) return null
  const first = (level) => th.map((_, j) => probe[D.findIndex((r) => r[j] > level)])
  const t0 = first(0); let t1 = first(size)
  for (let k = 0; k < 2; k++) t1 = t1.map((v, j) => Math.max(v, (t1[mod(j - 1, sides)] + v + t1[(j + 1) % sides]) / 3))
  const fil = count > 10 ? 8 : 5, xs = line(0, 1, fil), F = xs.map(() => []), dF = xs.map(() => []), qt = [], qth = [], An = []
  th.forEach((a, j) => {
    const E = tube.surface(t0[j], a), [pt, pth] = parent.nearest(E), pn = parent.normal(pt, pth)
    let out = add(tube.around(t0[j], a, 1), tube.at(t0[j])[0], -1); out = unit(add(out, pn, -dot(out, pn)))
    const [q, qh] = parent.nearest(add(E, out, size)); qt.push(q); qth.push(qh)
    const A = parent.surface(q, qh), n = parent.normal(q, qh), B = tube.surface(t1[j], a), e = 1e-3; An.push(n)
    const Bt = unit(add(tube.surface(t1[j] + e, a), tube.surface(t1[j] - e, a), -1)), EA = add(E, A, -1), At = unit(add(EA, n, -dot(EA, n))), s = len(add(B, A, -1))
    xs.forEach((x, i) => {
      const w = [2 * x ** 3 - 3 * x * x + 1, (x ** 3 - 2 * x * x + x) * s, -2 * x ** 3 + 3 * x * x, (x ** 3 - x * x) * s]
      const g = [6 * x * x - 6 * x, (3 * x * x - 4 * x + 1) * s, 6 * x - 6 * x * x, (3 * x * x - 2 * x) * s]
      const sum = (k) => [0, 1, 2].map((c) => k[0] * A[c] + k[1] * At[c] + k[2] * B[c] + k[3] * Bt[c])
      F[i].push(sum(w)); dF[i].push(sum(g))
    })
  })
  const Fn = F.map((r, i) => (i ? r.map((_, j) => unit(cross(add(r[(j + 1) % sides], r[mod(j - 1, sides)], -1), dF[i][j]))) : An))
  F[0] = F[0].map((A, j) => add(A, An[j], -(parent.axisRadius(qt[j]) * (1 - Math.cos(PI / sides)) * 1.3 + 0.002 * parent.p.radius)))
  const rows = [...line(0, 1, Math.max(3, count)).slice(1, -1).map((x) => x * tube.dome), tube.dome, ...rowsFor(tube, count).filter((x) => x > tube.dome + 1e-3)]
  const T = rows.map((r) => t1.map((v) => v + (1 - v) * r)), inner = parent.at(b.at)[0], down = tube.f[0][2].map((x) => -x), end = tube.at(1)[0]
  const P = [th.map(() => inner), ...F, ...T.map((r, i) => r.map((t, j) => (i === rows.length - 1 ? end : tube.surface(t, th[j]))))]
  const N = [th.map(() => down), ...Fn, ...T.map((r) => r.map((t, j) => tube.normal(t, th[j])))]
  const V = [th.map(() => b.at), ...xs.map((x) => qt.map((q, j) => q * (1 - x) + (b.at + (1 - b.at) * t1[j]) * x)), ...T.map((r) => r.map((t) => b.at + (1 - b.at) * t))]
  const S = [th.map(() => 1), ...xs.map((x) => qt.map((q, j) => shadeOf(parent, q, qth[j]) * (1 - x) + x)), ...T.map((r) => r.map(() => 1))]
  const close = (r) => [...r, r[0]]
  mesh.grid(P.map(close), N.map(close), V.map((r) => close(r).map((v, j) => [ONE_LINE.includes(mesh.coat) ? 0.02 : j / sides, v])), S.map(close))
  return [Math.min(...qt), Math.max(...qt)]
}

function ringMesh(tube, ring, at, sides, i, light) {
  const p = tube.p, R = tube.axisRadius(at), w = ring.width * R, h = ring.height * p.radius * (0.45 + (0.55 * R) / p.radius), n = light ? 6 : 10
  const a = line(0, TAU, n + 1), power = 0.45 + 0.55 * ring.round, pw = (x) => Math.sign(x) * Math.abs(x) ** power, th = line(0, TAU, sides + 1)
  const lift = 1 + (p.ridges > 0 && at < p.ridge_end ? p.ridge : 0)
  const P = a.map((x) => { const t = clamp(at + (pw(Math.cos(x)) * w) / 2 / p.length, 0, 1); return th.map((q) => tube.around(t, q, tube.radius(t, q, false) * lift + pw(Math.sin(x)) * h)) })
  P.forEach((r) => { r[sides] = r[0] }); P[n] = P[0]
  const N = P.map((r, k) => r.map((_, j) => { const J = j % sides, K = k % n; return unit(cross(add(P[(K + 1) % n][J], P[mod(K - 1, n)][J], -1), add(P[K][(J + 1) % sides], P[K][mod(J - 1, sides)], -1))) }))
  const m = new Mesh('ring_' + i, ring.coat)
  m.grid(P, N, P.map((r, k) => r.map((_, j) => [j / sides, k / n])), P.map((r) => r.map(() => 1)), true)
  return m
}

function placeRings(tube, rings, blocked) {
  const taken = [...blocked]
  return rings.map((ring) => {
    const half = (ring.width * tube.axisRadius(ring.at)) / 2 / tube.p.length + 0.012
    const spots = [ring.at, ...line(0.03 + half, 0.95 - half, 185).sort((a, b) => Math.abs(a - ring.at) - Math.abs(b - ring.at))]
    const s = spots.find((x) => x - half >= 0.02 && x + half <= 0.96 && taken.every(([a, b]) => x + half < a || x - half > b))
    if (s === undefined || Math.abs(s - ring.at) > 0.22) return [ring, null]
    taken.push([s - half, s + half]); return [ring, s]
  })
}

// Radius times curvature. From 1 the inside of a bend folds through itself.
export function fold(tube) {
  let worst = 0
  for (let i = 1; i < FINE * 0.95; i++) worst = Math.max(worst, ((len(add(tube.f[i][2], tube.f[i - 1][2], -1)) * FINE) / tube.p.length) * tube.axisRadius(i / FINE) * Math.max(1, tube.p.aspect) * (1 + tube.p.ridge))
  return worst
}

export const DETAIL = { show: [40, 48, 20], game: [12, 12, 8], far: [4, 6, 4] }
export function build(recipe, detail = 'game') {
  let p = { ...DEFAULTS, ...recipe }, [nrows, sides, brow] = DETAIL[detail]
  if (detail === 'far') p = { ...p, ridges: 0 }
  if (detail === 'game' && p.facets) sides = Math.max(sides, p.facets * 2)
  if (detail !== 'far' && p.flutes) sides = Math.max(sides, p.flutes * 6)
  if (detail === 'game' && p.flutes) nrows += Math.floor(9 * Math.abs(p.twist))
  const tube = new Tube(p), horn = new Mesh('horn', p.coat), blocked = []
  addTube(horn, tube, rowsFor(tube, nrows), sides, (SINK * p.radius) / p.length)
  for (const raw of p.branches) {
    const b = { ...BRANCH, ...raw }, [c, f] = tube.at(b.at), an = rad(b.angle), az = rad(b.az)
    const side = [0, 1, 2].map((k) => Math.cos(az) * f[0][k] + Math.sin(az) * f[1][k]), d = [0, 1, 2].map((k) => Math.cos(an) * f[2][k] + Math.sin(an) * side[k])
    const e1 = unit(add(f[2], d, -dot(f[2], d)))
    const child = new Tube({ ...DEFAULTS, length: b.length * p.length, radius: b.radius * tube.axisRadius(b.at), bend: b.bend, taper: b.taper, tip: b.tip, shoulder: b.shoulder, flare: 0, facets: p.facets, facet: p.facet, aspect: 1 + (p.aspect - 1) * 0.5 }, c, [e1, cross(d, e1), d])
    const zone = addBranch(horn, tube, child, b, brow, Math.max(6, Math.floor((sides * 3) / 4)))
    if (zone) blocked.push(zone)
  }
  const parts = [horn]
  placeRings(tube, p.rings.map((r) => ({ ...RING, ...r })), blocked).forEach(([r, at], i) => at !== null && parts.push(ringMesh(tube, r, at, detail === 'far' ? 8 : Math.max(sides, 16), i, detail !== 'show')))
  return { parts, fold: fold(tube), triangles: parts.reduce((n, m) => n + m.f.length, 0) }
}

const AGES = {
  baby: { length: 0.3, radius: 0.78, tip: 3.2, shape: 0.42, turns: 0.22, branch: 0.6, rings: 0 },
  young: { length: 0.66, radius: 0.9, tip: 1.5, shape: 0.78, turns: 0.62, branch: 0.72, rings: 1 },
}
const even = (x) => { const r = Math.round(x); return Math.abs(x % 1) === 0.5 && r % 2 ? r - 1 : r } // rounds halves like Python
export function forAge(recipe, age) {
  const p = { ...DEFAULTS, ...structuredClone(recipe) }, a = AGES[age]
  if (!a) return p
  p.length *= a.length; p.radius *= a.radius; p.tip = Math.min(0.5, p.tip * a.tip)
  for (const k of ['bend', 'wave', 'hook', 'splay']) p[k] *= a.shape
  p.turns *= a.turns; p.twist *= a.turns
  if (p.turns) p.tighten *= a.shape
  if (p.ridges) p.ridges = Math.max(2, even(p.ridges * (0.45 + 0.55 * a.length) * a.length ** 0.5))
  p.branches = a.branch ? p.branches.map((b) => ({ ...BRANCH, ...b, length: Math.min(1.5, (b.length ?? BRANCH.length) * a.branch) })) : []
  if (age === 'baby') p.branches = p.branches.slice(-1)
  p.rings = p.rings.slice(0, a.rings)
  return { ...p, ...(recipe.ages?.[age] ?? {}) }
}
