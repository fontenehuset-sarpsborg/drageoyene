import { size } from '../classic-horn-finish/index.mjs'
import { lowerRim } from '../classic-wings/index.mjs'

const clamp = (x) => Math.max(0, Math.min(1, x))
const mix = (a, b, t) => a + (b - a) * t
const wave = (x) => Math.sin(2 * Math.PI * x)
const triangle = (x) => Math.abs(x - Math.round(x))
const ramp = (a, b, x) => {
  const y = clamp((x - a) / (b - a))
  return y * y * (3 - 2 * y)
}
const line = (d, w, f = 0.012) => 1 - ramp(w, w + f, Math.abs(d))
function hash(x, y) {
  const n = Math.sin(x * 73.54 + y * 167.41) * 14232.327
  return n - Math.floor(n)
}
// Wrapped nearest and second-nearest cells for hot fissures.
function ore(u, v) {
  const x = u * 6,
    y = v * 4
  let a = 8,
    b = 8,
    grain = 0
  for (let j = Math.floor(y) - 1; j <= Math.floor(y) + 1; j++) {
    for (let i = Math.floor(x) - 1; i <= Math.floor(x) + 1; i++) {
      const k = (i + 6) % 6
      const d = (x - i - 0.15 - 0.7 * hash(k, j)) ** 2 + (y - j - 0.15 - 0.7 * hash(k, j + 51)) ** 2
      if (d < a) {
        b = a
        a = d
        grain = hash(k, j + 70)
      } else if (d < b) b = d
    }
  }
  return [Math.sqrt(b) - Math.sqrt(a), grain]
}
function stars(u, v) {
  const x = u * 22,
    y = v * 15,
    i = Math.floor(x),
    j = Math.floor(y)
  const h = hash(i, j)
  const dx = x - i - 0.22 - 0.56 * hash(i, j + 81),
    dy = y - j - 0.22 - 0.56 * hash(i, j + 27)
  const r = Math.hypot(dx, dy)
  return h > 0.61
    ? line(r, 0.022 + h ** 6 * 0.077, 0.08) +
        (h > 0.956 ? 0.53 * (line(dx, 0.025, 0.042) + line(dy, 0.025, 0.042)) * line(r, 0.14, 0.22) : 0)
    : 0
}
// Closest point on a polyline, for the lightning inlay.
function stroke(x, y, path) {
  let best = 2
  for (let j = 1; j < path.length; j++) {
    const [a, b] = path[j - 1],
      dx = path[j][0] - a,
      dy = path[j][1] - b
    const t = clamp(((x - a) * dx + (y - b) * dy) / (dx * dx + dy * dy))
    best = Math.min(best, Math.hypot(x - a - t * dx, y - b - t * dy))
  }
  return best
}

// Values index a four-stop sRGB ramp. The remaining components describe
// roughness, elevation, metallic response, retained light and extra veins.
const bolt = [
  [1.38, 3.37],
  [0.48, 2.91],
  [0.74, 2.91],
  [0.1, 2.53],
  [0.32, 2.55],
  [-0.36, 2.17],
  [-0.21, 2.19],
  [-1.12, 1.77],
]
const fork = [
  [0.21, 2.47],
  [0.18, 2.26],
  [0.1, 2.31],
  [-0.05, 2.02],
  [-0.09, 2.09],
  [-0.23, 1.54],
]
const spark = [
  [0.56, 2.82],
  [0.18, 2.83],
  [0.2, 2.76],
  [-0.28, 2.64],
]
const spar = [
  [-1.17, 1.69],
  [-0.87, 2.18],
  [-0.63, 2.46],
  [-0.4, 2.65],
  [-0.08, 2.83],
  [0.25, 2.97],
  [0.6, 3.05],
  [0.92, 3.11],
  [1.4, 3.19],
]
function trace(x) {
  for (let k = 1; k < spar.length; k++) {
    const [a, b] = spar[k - 1],
      [c, d] = spar[k]
    if (x <= c) return mix(b, d, (x - a) / (c - a))
  }
  return 3.19
}
function sample(key, x, y, hem) {
  const dx = 0.8 - x,
    dy = 3.1 - y,
    r = Math.hypot(dx, dy),
    a = Math.atan2(dy, dx)
  const light = 0.5 + 0.5 * wave(1.53 * x - 1.1 * y)
  switch (key) {
    case 'dawn': {
      const sun = Math.hypot(x - 0.44, y - 2.94)
      const ray = Math.atan2(2.94 - y, 0.44 - x)
      const t = triangle(ray * 2.76 + 0.13 * sun)
      const halo = line(sun - 0.57, 0.028, 0.044) + 0.45 * line(sun - 0.68, 0.009)
      return [
        0.25 +
          1.94 * ramp(1.53, 0.1, sun) +
          0.36 * (1 - 2 * t) * ramp(0.08, 0.32, sun) +
          0.38 * halo +
          0.61 * line(hem - 0.079, 0.011),
        0.43,
        0.095 * wave(t + 0.24) * ramp(0.13, 0.46, sun) + 0.08 * halo,
        0.08,
        0.17,
        line(t, 0.014, 0.024) * ramp(0.1, 0.72, sun) * 0.54,
      ]
    }
    case 'canopy': {
      const leaf = y - 2.48 - 0.55 * x + 0.05 * Math.cos(x * 3)
      const branch = triangle((x + 0.3 * leaf + Math.abs(leaf) * 0.63 - 0.17 * leaf * leaf) * 3.55)
      const mid = line(leaf, 0.021, 0.021)
      return [
        0.65 + 0.9 * light + 0.26 * wave(branch + 0.2) + 0.67 * line(hem - 0.12, 0.018),
        0.56 - 0.16 * light,
        0.156 * wave(branch - 0.25) + 0.12 * mid,
        0.06,
        0.12,
        Math.max(mid, 0.79 * line(branch, 0.029, 0.027)),
      ]
    }
    case 'surf': {
      const swells = y + 0.079 * wave(x * 1.05 + y * 0.21) - 0.24 * x + 0.048 * wave(y * 0.97 - x * 1.6)
      const f = swells * 2.55
      const foam = line(triangle(f), 0.042, 0.035)
      const foamlet = line(triangle(f + 0.157), 0.016, 0.024)
      return [
        0.36 + 1.55 * (0.5 + 0.5 * wave(f + 0.176)) + 0.72 * foam + 0.36 * foamlet,
        0.26 + 0.15 * foam,
        0.18 * wave(f + 0.31) + 0.06 * foam,
        0.18,
        0.16,
        Math.max(foam, 0.67 * foamlet),
      ]
    }
    case 'glacier': {
      const u = x - 1.1 * y,
        v = x + 0.5 * y
      const cut = triangle(2.35 * v - 0.7 * u)
      const edge = triangle(2.64 * u)
      const facet = cut > edge
      const groove = line(cut - edge, 0.01, 0.054)
      return [
        0.4 + 1.29 * (facet ? 2 * cut : 1 - 2 * edge) + 0.58 * light + 0.41 * groove,
        0.19 + 0.18 * cut,
        (facet ? 0.37 * cut : -0.25 * edge) + 0.085 * groove,
        0.28,
        0.16,
        Math.max(0.87 * groove, 0.7 * line(edge, 0.011, 0.043)),
      ]
    }
    case 'silk': {
      const eye = Math.min(
        Math.hypot((x + 0.343) / 0.231, (y - 2.335) / 0.183),
        Math.hypot((x - 0.427) / 0.174, (y - 2.394) / 0.198),
        Math.hypot((x - 0.017) / 0.094, (y - 2.663) / 0.105),
      )
      const rim = line(hem - 0.174, 0.026)
      const ring = line(eye - 0.77, 0.085, 0.109)
      const pigment = mix(0.14, 1.14 + 0.81 * light, ramp(0.104, 0.26, hem)) + 0.4 * line(hem - 0.074, 0.009)
      const glint = line(eye - 0.36, 0.045, 0.049) * ramp(2.29, 2.42, y)
      return [
        mix(0.07 + 0.65 * ring + 2.56 * glint, pigment, ramp(0.94, 1.17, eye)),
        0.64 - 0.25 * ring,
        0.09 * ring + 0.08 * rim - 0.04 * glint,
        0.036,
        0.09,
        Math.max(ring, rim * 0.92),
      ]
    }
    case 'caldera': {
      const [d, g] = ore(0.8 * x + 0.029 * wave(y * 2), y * 1.11 + 0.024 * wave(x * 2.4))
      const hot = line(d, 0.042, 0.155)
      return [
        0.09 + 0.74 * g + 1.85 * hot,
        0.8 - 0.41 * hot,
        0.24 * (1 - hot) + 0.047 * g,
        0.12,
        0.02 + 0.67 * hot,
        line(d, 0.024, 0.043),
      ]
    }
    case 'regal': {
      const u = x + 0.27 * y,
        v = y - 0.28 * x,
        band = triangle(v * 1.96 + 0.37)
      const jewel = triangle(u * 2.01 + 0.036) + 1.13 * band
      const gold = line(jewel - 0.411, 0.023, 0.042)
      return [
        mix(0.24 + 0.93 * light, 1.47 + 0.92 * light, ramp(0.314, 0.388, jewel)),
        0.327 - 0.115 * light,
        0.17 * gold + 0.26 * line(jewel, 0.26, 0.14) + 0.16 * band,
        0.47,
        0.11,
        gold,
      ]
    }
    case 'peacock': {
      const f = (a - 0.12 * r) * 4.23
      const plume = triangle(f)
      const eye = Math.min(
        Math.hypot((x + 0.39 - 0.5 * (y - 2.31)) / 0.126, (y - 2.31) / 0.121),
        Math.hypot((x + 0.073 - 0.46 * (y - 2.245)) / 0.128, (y - 2.245) / 0.162),
        Math.hypot((x - 0.398 - 0.2 * (y - 2.273)) / 0.124, (y - 2.273) / 0.158),
      )

      const ring = line(eye - 0.84, 0.067, 0.145)
      const plumeLight = (1 - 2 * plume) * ramp(0.15, 0.64, r)
      return [
        mix(
          0.18 + 0.37 * light,
          1 + 0.92 * plumeLight + 0.185 * wave(plume * 2 + r * 9) * ramp(0.26, 0.62, r),
          ramp(0.46, 0.67, eye),
        ) +
          0.25 * ring,
        0.31,
        0.23 * plumeLight + 0.1 * ring,
        0.31,
        0.13,
        Math.max(ring, 0.53 * line(plume, 0.013, 0.023) * ramp(0.82, 0.6, r) * ramp(0.14, 0.52, r)),
      ]
    }
    case 'nebula': {
      const h = y - 2.447 - 0.32 * x - 0.182 * wave(0.83 * x - 0.07)
      const mist = line(h, 0.01, 0.274),
        dust = stars(x * 0.487, y * 0.714)
      const pearl = line(h + 0.29 + 0.05 * wave(1.1 * x), 0.008)
      return [
        0.28 + 0.49 * light + mist * (1.13 + 0.34 * wave(x * 3 - y)) + 0.4 * pearl + 2.56 * dust,
        0.39,
        0.06 * mist + 0.171 * dust,
        0.14,
        0.18 + 0.3 * mist + 0.57 * dust,
        Math.max(0.78 * pearl, dust),
      ]
    }
    case 'koi': {
      const u = x + 0.46 * y,
        v = y - 0.32 * x
      const col = v * 4.8
      const scallop = triangle(u * 3.56 + Math.floor(col) * 0.5)
      const edge = col - Math.floor(col) - 0.79 + 1.92 * scallop ** 2
      const seam = line(edge, 0.023, 0.047)
      const islands = wave(0.86 * u + 0.18 * wave(v * 1.62)) + 0.78 * wave(0.62 * u - 1.22 * v)
      const pearl = ramp(-0.34, -0.16, islands)
      return [
        mix(0.52 + 0.52 * light, 1.82 + 0.23 * light, pearl) - 0.34 * seam,
        0.238,
        0.12 * edge - 0.13 * seam,
        0.13,
        0.079,
        0.94 * seam,
      ]
    }
    case 'thunder': {
      const d = Math.min(stroke(x, y, bolt), 1.74 * stroke(x, y, fork), 2.46 * stroke(x, y, spark))
      const charge = line(d, 0.021, 0.079)
      return [
        0.13 + 0.7 * light + 1.82 * charge,
        0.29,
        0.139 * charge,
        0.31,
        0.04 + 0.58 * charge,
        line(d, 0.012, 0.021),
      ]
    }
    case 'viper': {
      const u = x + 0.047 * wave(1.5 * y),
        v = y - 0.23 * x + 0.048 * wave(1.38 * x)
      const row = Math.floor(v * 2.36),
        c = triangle(2.34 * u + 0.5 * row)
      const dist = Math.hypot(c, triangle(2.36 * v - 0.5))
      const ring = line(dist - 0.291, 0.054, 0.063)
      return [
        0.11 + 0.77 * light + 1.52 * ring,
        0.31 + 0.34 * ring,
        0.23 * ring + 0.12 * line(dist, 0.188, 0.05),
        0.132,
        0.055 + 0.26 * ring,
        0.58 * line(dist - 0.324, 0.009, 0.024),
      ]
    }
    default:
      throw new RangeError('Unknown wing surface')
  }
}

// Arm, spoke and scalloped hem on the original Classic. A separate colour
// layer preserves the underlying pattern when rib contrast is reduced.
function channels(x, y, accent, hem) {
  const dy = y - trace(x)
  const spine = x - (0.382 + 0.432 * (y - 2.95) - 0.036 * (y - 2.8) ** 2)
  const finger = Math.min(
    Math.abs(spine),
    Math.abs(x - 0.76 - 0.24 * (y - 2.61)) + 0.094 * ramp(2.62, 2.22, y),
  )
  const rib = line(finger, 0.012, 0.038) * ramp(0.07, -0.088, dy)
  const edge = line(hem, 0.023, 0.047) * ramp(0.74, 0.53, x)
  const crown = ramp(-0.034, 0.114, dy)
  const bar = line(dy, 0.013, 0.064)
  const emboss = Math.max(0.79 * crown, bar, 0.96 * rib, edge)
  const rim = Math.max(
    line(dy, 0.002, 0.023),
    line(finger, 0.001, 0.018) * rib,
    line(hem - 0.036, 0.004, 0.014) * edge,
  )
  return [
    Math.max(accent * 0.96, emboss * 0.925),
    mix(3, 0.34 + 0.57 * crown + 0.23 * wave(2 * x - 3 * y) + 1.9 * rim, clamp(emboss * 1.87)),
    emboss,
  ]
}
export function bake(key, stops) {
  if (
    !Array.isArray(stops) ||
    stops.length !== 4 ||
    !Array.from(stops).every((c) => typeof c === 'string' && /^#[a-f0-9]{6}$/i.test(c))
  )
    throw new RangeError('Four sRGB colours required')
  const rgb = stops.map((value) => [1, 3, 5].map((j) => Number.parseInt(value.slice(j, j + 2), 16)))
  const color = new Uint8Array(size * size * 4),
    veins = new Uint8Array(color.length),
    extra = new Uint8Array(color.length),
    elevation = new Float32Array(size * size)
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const offset = y * size + x,
        i = offset * 4
      const u = (2.7 * (x + 0.5)) / size - 1.22,
        v = 1.5 + (2 * (y + 0.5)) / size,
        hem = v - lowerRim(Math.min(0.74, u))
      const [value, rough, height, metal, glow, accent] = sample(key, u, v, hem)
      const [coverage, tone, emboss] = channels(u, v, accent, hem)
      const channel = Math.max(0, Math.min(2, Math.floor(tone)))
      for (let j = 0; j < 3; j++)
        veins[i + j] = Math.round(mix(rgb[channel][j], rgb[channel + 1][j], clamp(tone - channel)))
      veins[i + 3] = Math.round(clamp(coverage) * 255)
      const interval = Math.min(2, Math.max(0, Math.floor(value)))
      for (let j = 0; j < 3; j++)
        color[i + j] = Math.round(mix(rgb[interval][j], rgb[interval + 1][j], clamp(value - interval)))
      color[i + 3] = Math.round(clamp(rough) * 255)
      extra[i + 2] = Math.round(clamp(metal) * 255)
      extra[i + 3] = Math.round(clamp(glow) * 255)
      elevation[offset] = height + 0.186 * emboss
    }
  const slope = (v) => Math.max(1, Math.min(255, Math.round(128 + v * 152)))
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const o = y * size + x
      extra[4 * o] = slope(
        elevation[y * size + Math.min(size - 1, x + 1)] - elevation[y * size + Math.max(0, x - 1)],
      )
      extra[4 * o + 1] = slope(
        elevation[Math.min(size - 1, y + 1) * size + x] - elevation[Math.max(0, y - 1) * size + x],
      )
    }
  return { color, extra, veins }
}
