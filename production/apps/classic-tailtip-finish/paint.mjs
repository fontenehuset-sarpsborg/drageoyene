import { size } from '../classic-horn-finish/index.mjs'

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
const flash = [
  [0.505, 0.07],
  [0.66, 0.43],
  [0.73, 0.5],
  [0.275, 0.397],
  [0.615, 0.755],
  [0.937, 1.03],
]
const fork = [
  [0.46, 0.6],
  [0.39, 0.7],
  [0.51, 0.69],
  [0.53, 0.82],
]
// Each recipe specifies colour along a four-stop ramp, roughness, height,
// metalness and a small amount of light retained in shade, respectively.
function sample(key, u, v) {
  const x = u - 0.5,
    d = Math.abs(x),
    end = ramp(0.796, 0.99, v)
  switch (key) {
    case 'sunfire': {
      const river = u - 0.67 + 0.125 * wave(1.59 * v + 0.112) + 0.69 * ramp(0.64, 1, v)
      const seam = line(river, 0.017, 0.033) * ramp(0.09, 0.26, v)
      const rim = line(river + 0.124, 0.009, 0.027) * ramp(0.6, 0.41, v)
      const ribbon = ramp(0.137, 0.012, Math.abs(river - 0.022)) * ramp(0.05, 0.29, v)
      return [
        0.32 + 1.49 * v + 0.95 * ribbon + 1.1 * seam + 0.97 * rim + 1.45 * end,
        0.34 - 0.105 * ribbon,
        0.15 * ribbon + 0.14 * seam + 0.086 * rim,
        0.13 + 0.17 * seam,
        0.26 * ribbon,
      ]
    }
    case 'blued': {
      const ridge = line(x, 0.019, 0.012),
        face = ramp(0.19, 0.03, d)
      const cut = v + 0.89 * d,
        edge = line(cut - 0.917, 0.036, 0.022)
      const bevel = ramp(0.89, 0.99, cut),
        groove = line(cut - 0.758, 0.007, 0.011)
      return [
        0.42 + v + 0.82 * face + ridge + 1.27 * edge + bevel - 0.56 * groove + 0.34 * ramp(-0.007, 0.007, x),
        0.285 - 0.09 * face + 0.06 * wave(100 * cut),
        0.2 * face + 0.15 * ridge - 0.18 * groove - 0.046 * edge,
        0.51 - 0.16 * edge,
        0.055 * edge,
      ]
    }
    case 'nacre': {
      const phase = 3.36 * v + 0.52 * wave(0.86 * u + v * 0.29) + 0.47 * x
      const gleam = line(triangle(phase), 0.029, 0.062)
      const shell = wave(phase - 0.22)
      return [
        0.39 + 1.9 * v + 0.49 * shell + 0.79 * gleam + 0.4 * end,
        0.22 + 0.08 * shell,
        0.12 * shell + 0.073 * gleam,
        0.17 + 0.18 * gleam,
        0.12 + 0.07 * shell,
      ]
    }
    case 'basalt': {
      const [r, grain] = ore(0.756 * u + 0.013 * wave(5 * v), v * 1.33 + 0.023 * wave(3 * u))
      const core = line(r, 0.019, 0.067),
        heat = ramp(0.24, 0, r)
      return [
        0.045 + 0.75 * grain + 0.31 * v + 1.37 * heat + 1.02 * core,
        0.76 - 0.52 * heat,
        0.33 * grain - 0.29 * heat - 0.16 * core,
        0.09 + 0.22 * heat,
        0.13 * heat + 0.61 * core,
      ]
    }
    case 'lunar': {
      const radius = Math.hypot(u - 0.583, (v - 0.49) * 1.135)
      const blade = ramp(0.452, 0.6, radius),
        halo = line(radius - 0.433, 0.009, 0.009)
      const starsHere = stars(u * 0.735, v * 0.99)
      return [
        0.16 + 0.91 * v + 0.68 * ramp(0.42, 0.22, radius) + 1.98 * blade + 1.31 * halo + 2.28 * starsHere,
        0.41 - 0.21 * blade,
        0.22 * blade + 0.049 * starsHere + 0.17 * halo,
        0.17 + 0.38 * blade + 0.26 * halo,
        0.29 * starsHere + 0.12 * halo,
      ]
    }
    case 'sprout': {
      const t = clamp((v - 0.313) / 0.4)
      const a = x > 0 ? u - 0.535 - 0.605 * (v - 0.31) : u - 0.536 + 0.939 * (1 - (1 - t) ** 2) * 0.392
      const center = v < 0.31 ? x - 0.036 : a
      const stem = line(center, 0.009, 0.013),
        vein = line(triangle((v - 0.47 * Math.abs(center)) * 7.8), 0.025, 0.044) * ramp(0.28, 0.4, v)
      const light = ramp(0.23, 0, Math.abs(center))
      return [
        0.41 + 1.51 * v + 0.31 * light + 0.39 * end + 1.21 * stem + 0.69 * vein,
        0.46 - 0.19 * stem,
        0.14 * light + 0.14 * stem + 0.079 * vein,
        0.085 + 0.22 * stem,
        0.078 * vein,
      ]
    }
    case 'static': {
      const r = Math.min(stroke(u, v, flash), stroke(u, v, fork) * 3.2)
      const gold = line(r, 0.039, 0.028),
        arc = line(r, 0.007, 0.012)
      return [
        0.06 +
          0.74 * v +
          0.66 * ramp(0.15, 0.03, r) +
          0.18 * wave(5 * (x - v)) +
          1.06 * gold +
          0.96 * arc +
          1.33 * end,
        0.204 + 0.155 * gold,
        0.16 * gold + 0.095 * arc,
        0.255 + 0.16 * gold,
        0.43 * arc,
      ]
    }
    case 'quartz': {
      const turn = 3.23 * u - 1.29 * v + 0.29 * wave(0.82 * v)
      const petal = triangle(turn),
        edge = line(petal, 0.024, 0.038)
      const face = ramp(0.47, 0.048, petal)
      return [
        0.15 + 1.78 * v + 0.89 * face + 0.76 * edge + 0.7 * end,
        0.28 - 0.105 * face,
        0.19 * face - 0.1 * edge,
        0.16 + 0.11 * edge,
        0.12 * face,
      ]
    }
    case 'bronze': {
      const flute = Math.min(d, Math.abs(d - 0.408))
      const inlay = line(flute, 0.022, 0.009) * ramp(0.78, 0.55, v)
      const rim = line(flute - 0.046, 0.007, 0.009)
      const gem = Math.abs(v - 0.275) * 1.28 + d
      const border = line(gem - 0.136, 0.009, 0.009)
      const inset = Math.max(inlay, ramp(0.127, 0.088, gem))
      const metal = 1.52 + 0.91 * v + 0.31 * wave(v * 3.2 - d) + 0.66 * ramp(0.67, 0.969, v)
      return [
        mix(metal, 0.34 + 0.73 * ramp(0.02, 0.12, gem), inset) + 0.86 * rim + 1.11 * border,
        0.31 - 0.13 * inset,
        0.087 * rim - 0.17 * inset + 0.14 * border,
        0.61 - 0.47 * inset,
        0.082 * rim,
      ]
    }
    case 'carmine': {
      const t = v - 0.52 * d + 0.057 * wave(1.47 * v)
      const band = line(t - 0.393, 0.019, 0.018) + line(t - 0.484, 0.007, 0.012)
      const ivory = ramp(0.5, 0.72, t)
      return [
        0.35 + 1.16 * v + 0.19 * wave(4 * t) + 1.91 * band + 1.56 * ivory,
        0.197 + 0.09 * ivory,
        0.13 * band + 0.17 * ivory,
        0.19 + 0.38 * band,
        0.048 * ivory,
      ]
    }
    case 'plume': {
      const a = Math.atan2(x * 1.13, v - 0.03) * 4.68
      const r = Math.hypot(x * 1.125, v - 0.03)
      const eye = Math.hypot(triangle(a) * 2.84, (r - 0.722) * 7.1)
      const iris = line(eye - 0.658, 0.178, 0.08)
      const gold = line(eye - 1, 0.057, 0.086)
      const spine = line(triangle(a), 0.016, 0.034) * ramp(0.602, 0.49, r)
      const w = ramp(0.08, 0.365, v)
      return [
        0.27 +
          1.39 * r +
          0.215 * wave(a - 0.25) * w +
          0.92 * iris -
          1.21 * ramp(0.57, 0.41, eye) +
          1.94 * gold +
          1.01 * spine * w +
          0.85 * ramp(0.836, 0.96, r),
        0.42 - 0.21 * gold - 0.13 * iris,
        0.094 * wave(a - 0.25) * w + 0.109 * iris + 0.171 * gold,
        0.159 + 0.316 * gold,
        0.15 * iris,
      ]
    }
    case 'toxin': {
      const arc = Math.atan2(u - 0.54, 0.554 - v)
      const a = triangle((3 / Math.PI) * arc + 0.32 * Math.hypot(u - 0.54, v - 0.554))
      const stripe = line(a, 0.087, 0.055)
      const lip = line(a - 0.191, 0.016, 0.024)
      const point = ramp(0.71, 0.955, u)
      return [
        0.21 + 0.56 * v + 1.56 * stripe + 0.9 * lip + 1.75 * point,
        0.282 + 0.15 * lip,
        0.167 * stripe - 0.113 * lip,
        0.28 + 0.18 * lip,
        0.17 * stripe + 0.22 * point,
      ]
    }
    default:
      throw new RangeError('Unknown tip surface')
  }
}
export function bake(key, stops) {
  if (
    !Array.isArray(stops) ||
    stops.length !== 4 ||
    !stops.every((c) => typeof c === 'string' && /^#[a-f0-9]{6}$/i.test(c))
  )
    throw new RangeError('Four sRGB colours required')
  const rgb = stops.map((value) => [1, 3, 5].map((j) => Number.parseInt(value.slice(j, j + 2), 16)))
  const color = new Uint8Array(size * size * 4),
    extra = new Uint8Array(color.length),
    elevation = new Float32Array(size * size)
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const offset = y * size + x,
        i = offset * 4
      const [value, rough, height, metal, glow] = sample(key, (x + 0.5) / size, (y + 0.5) / size)
      const interval = Math.min(2, Math.max(0, Math.floor(value)))
      for (let j = 0; j < 3; j++)
        color[i + j] = Math.round(mix(rgb[interval][j], rgb[interval + 1][j], clamp(value - interval)))
      color[i + 3] = Math.round(clamp(rough) * 255)
      extra[i + 2] = Math.round(clamp(metal) * 255)
      extra[i + 3] = Math.round(clamp(glow) * 255)
      elevation[offset] = height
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
  return { color, extra }
}
