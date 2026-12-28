import { size } from '../classic-horn-finish/index.mjs'

// Procedural pattern space. All functions are periodic around a plate (u).
// v increases from the buried socket to the tip. Relief and surface properties
// are independent of the user's four sRGB swatches.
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
function sample(key, u, v) {
  const d = triangle(2 * u - 0.5),
    edge = 1 - ramp(0.005, 0.08, 0.5 - d)
  const noise = 0.6 * wave(19 * u + 4.7 * v) + 0.25 * wave(41 * u - 17 * v) + 0.15 * wave(60 * u - 32 * v)
  const tip = ramp(0.72, 1, v)
  let value = 0,
    rough = 0.46,
    h = 0,
    metal = 0,
    glow = 0
  switch (key) {
    case 'sun': {
      const facets = triangle(8 * u + 0.18 * v),
        streak = line(facets, 0.028, 0.064)
      const slash = triangle(v * 1.43 + 0.72 * d + 0.015 * wave(11 * u))
      const ray = line(slash, 0.01, 0.027)
      value = 0.21 + 1.94 * v + 1.08 * tip + 0.72 * streak + 0.8 * facets + 1.33 * ray - 0.34 * d
      h = 0.17 * streak + 0.08 * ray + 0.05 * facets
      rough = 0.23 + 0.18 * facets
      metal = 0.18
      glow = 0.08 + 0.16 * tip + 0.16 * ray
      break
    }
    case 'steel': {
      const grain = wave(51 * v - 3.4 * d + 0.13 * noise)
      const bevel = ramp(0.32, 0.43, d),
        cut = line(d - 0.334, 0.011, 0.022)
      const frost = line(triangle(v * 2.5 - 0.86 * d), 0.012, 0.015)
      value = 0.26 + 1.27 * v + 1.43 * bevel + 1.1 * frost + 0.11 * grain - 0.55 * cut + 1.41 * tip
      h = 0.07 * grain + 0.19 * bevel - 0.19 * cut - 0.09 * frost
      rough = 0.42 - 0.24 * bevel + 0.07 * grain
      metal = 0.45
      break
    }
    case 'tortoise': {
      const a = d * 1.9,
        b = (v - 0.57) * 2.07
      const r = Math.sqrt(a * a + b * b) + 0.016 * wave(7 * u + 2 * v) + 0.006 * noise
      const growth = line(triangle(4.9 * r), 0.044, 0.053)
      const rim = line(r - 0.79, 0.026, 0.032)
      value = 0.13 + 2.34 * ramp(0.83, 0.11, r) + 0.42 * growth + 1.88 * rim + 0.075 * noise + 0.13 * tip
      rough = 0.47 - 0.22 * rim
      h = 0.22 * rim + 0.15 * growth + 0.09 * (1 - r)
      metal = 0.07
      break
    }
    case 'stars': {
      const sky = v + 0.12 * wave(2 * u + 0.25 * v) + 0.044 * wave(6 * u + 1.8 * v) + 0.013 * noise
      const nebula = line(sky - 0.57, 0.018, 0.147)
      const dust = stars(u, v),
        fringe = line(v - 0.85 + 0.31 * d, 0.007, 0.009)
      value =
        0.19 +
        0.91 * v +
        0.98 * nebula +
        0.16 * wave(5 * sky + u) +
        dust * 2.84 +
        fringe * 1.57 +
        0.81 * tip +
        0.67 * edge
      h = 0.12 * dust + 0.08 * fringe
      rough = 0.49 - 0.2 * nebula
      glow = 0.61 * dust + 0.21 * fringe + 0.16 * nebula
      break
    }
    case 'bolt': {
      const arc = 2 * u - 0.5 + 0.17 * wave(2 * v + 0.3) + 0.073 * wave(5 * v) + 0.024 * wave(11 * v + 0.17)
      const bolt = line(triangle(arc), 0.027, 0.057)
      const fork = line(triangle(arc - 0.37 * wave(0.81 * v + 0.25)), 0.006, 0.022) * ramp(0.34, 0.63, v)
      value =
        0.19 +
        0.96 * v +
        0.29 * wave(7 * u + v) +
        0.23 * line(triangle(arc), 0.05, 0.22) +
        bolt * 2.74 +
        fork * 1.86 +
        0.61 * tip
      h = -0.16 * bolt - 0.1 * fork + 0.018 * noise
      glow = 0.64 * bolt + 0.33 * fork
      rough = 0.34 + 0.06 * noise
      metal = 0.2
      break
    }
    case 'vine': {
      const rib = line(d, 0.018, 0.027),
        vein = line(triangle(5 * v - 1.58 * d + 0.073 * wave(2 * u)), 0.021, 0.061)
      const lift = wave(5 * v - 1.58 * d)
      value = 0.43 + 1.15 * v + 0.42 * tip + 0.18 * lift - 0.42 * d + 1.49 * rib + 0.82 * vein + 1.16 * edge
      h = 0.17 * rib + 0.14 * vein + 0.12 * lift + 0.065 * noise
      rough = 0.44 - 0.17 * rib
      metal = 0.08 + 0.2 * rib
      break
    }
    case 'lacquer': {
      const x = v + 0.075 * wave(2 * u + v * 0.4)
      const band = line(x - 0.34, 0.034, 0.012) + line(x - 0.442, 0.008, 0.01) + line(x - 0.72, 0.016, 0.014)
      const grad = ramp(0.73, 0.79, x)
      value = 0.33 + 1.14 * v + 0.19 * wave(4 * u) + 2.5 * band + 1.48 * grad + 0.06 * noise
      h = 0.12 * band + 0.042 * wave(4 * u)
      metal = 0.14 + 0.49 * band
      rough = 0.205 + 0.11 * grad
      break
    }
    case 'magma': {
      const [gap, rock] = ore(
        u + 0.012 * wave(v * 5) + 0.004 * noise,
        v + 0.009 * wave(8 * u) + 0.006 * noise,
      )
      const hot = line(gap, 0.012, 0.096),
        halo = line(gap, 0.046, 0.18)
      value = 0.08 + 0.58 * rock + 0.18 * v + 0.08 * noise + hot * 1.98 + halo * 0.64 + tip * 0.72
      h = 0.17 * rock - 0.23 * hot - 0.18 * halo + 0.06 * noise
      metal = 0.08
      rough = 0.79 - 0.51 * halo
      glow = 0.75 * hot + 0.28 * halo
      break
    }
    case 'agate': {
      const z =
        v + 0.075 * wave(3 * u + v * 0.81) + 0.048 * wave(6 * u - 1.85 * v) + 0.021 * wave(10 * u + v * 1.3)
      const line1 = line(triangle(z * 2.54 + 0.38), 0.029, 0.044)
      const filigree = line(triangle(z * 5.08 - 0.11), 0.01, 0.031)
      value = 0.31 + 1.38 * v + 0.46 * wave(2.54 * z) + 1.14 * line1 + 0.68 * filigree + 0.8 * tip
      rough = 0.25 + 0.1 * wave(z * 10)
      h = 0.065 * wave(z * 9.6) + 0.09 * line1
      metal = 0.1
      glow = 0.06 * line1
      break
    }
    case 'quill': {
      const z = v - 1.03 * d + 0.08 * d * wave(v * 2)
      const teeth = ramp(-0.21, 0.18, wave(5.4 * z))
      const mid = line(d, 0.012, 0.019)
      value =
        0.2 +
        0.66 * v +
        1.5 * teeth * ramp(0.15, 0.87, v) +
        1.34 * mid +
        0.11 * noise +
        0.42 * edge +
        1.17 * tip
      h = 0.15 * teeth + 0.18 * mid + 0.07 * noise
      rough = 0.5 - 0.21 * mid
      metal = 0.22
      glow = 0.18 * teeth
      break
    }
    case 'rose': {
      const panel = triangle(2 * u - 0.5 + 0.033 * wave(v * 3))
      const petal = panel + 0.73 * Math.abs(v - 0.58) ** 1.24
      const border = line(petal - 0.3, 0.013, 0.024) + line(petal - 0.355, 0.004, 0.014)
      const gem = ramp(0.21, 0.05, petal)
      value = 0.29 + 1.58 * v + 0.39 * wave(4 * u + 0.57) + 1.46 * border + gem + 0.74 * edge + 0.88 * tip
      h = 0.11 * border + 0.21 * gem + 0.12 * wave(4 * u)
      rough = 0.22 + 0.17 * panel
      metal = 0.23 + 0.22 * border
      glow = 0.14 * gem
      break
    }
    case 'eye': {
      const r = Math.hypot(2.76 * d, (v - 0.65) * 4.24)
      const iris = line(r - 0.74, 0.101, 0.13),
        gold = line(r - 0.99, 0.035, 0.067),
        pupil = line(r, 0.31, 0.16)
      const ribs = wave(16 * (v - 0.61 * d))
      value =
        0.28 + 1.07 * v + 0.16 * ribs + 1.15 * iris - 0.91 * pupil + 2.1 * gold + 0.74 * edge + 1.45 * tip
      h = 0.1 * ribs + 0.16 * gold + 0.18 * iris
      rough = 0.37 - 0.18 * iris
      metal = 0.18 + 0.29 * gold
      glow = 0.11 * iris
      break
    }
    default:
      throw new RangeError('Unknown Classic ridge surface')
  }
  return [value, rough, h, metal, glow]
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
        elevation[y * size + ((x + 1) % size)] - elevation[y * size + ((x + size - 1) % size)],
      )
      extra[4 * o + 1] = slope(
        elevation[Math.min(size - 1, y + 1) * size + x] - elevation[Math.max(0, y - 1) * size + x],
      )
    }
  // Taper every channel to the row mean wherever the angular coordinate
  // vanishes at either end of a plate.
  for (let y = 0; y < size; y++) {
    const t = (y + 0.5) / size
    const weight = Math.max(ramp(0.945, 0.992, t), 1 - ramp(0.01, 0.04, t))
    if (!weight) continue
    const start = y * size * 4,
      end = start + size * 4
    for (const plane of [color, extra])
      for (let c = 0; c < 4; c++) {
        let sum = 0
        for (let j = start + c; j < end; j += 4) sum += plane[j]
        const mean = plane === extra && c < 2 ? 128 : sum / size
        for (let j = start + c; j < end; j += 4) plane[j] = Math.round(mix(plane[j], mean, weight))
      }
  }
  return { color, extra }
}
