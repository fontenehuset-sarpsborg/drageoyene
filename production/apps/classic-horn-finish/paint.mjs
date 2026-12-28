import { finishes } from './catalogue.mjs'

const tau = 2 * Math.PI
export const size = 256
const clamp = (x) => Math.max(0, Math.min(1, x))
const mix = (a, b, f) => a + (b - a) * f
function ramp(a, b, x) {
  const w = clamp((x - a) / (b - a))
  return w * w * (3 - 2 * w)
}
const pulse = (d, half, edge) => ramp(half + edge, half, Math.abs(d))
const wave = (x) => Math.sin(tau * x)
const repeat = (x) => x - Math.round(x)
function random(x, y) {
  let h = Math.imul(x, 1597334677) ^ Math.imul(y, 3812015801)
  h = Math.imul(h ^ (h >>> 15), 2246822507)
  return ((h ^ (h >>> 13)) >>> 0) / 4294967296
}
// Tile in U, clamp in V. Use the identical seed for colour and relief.
function noise(u, v, n, m) {
  const i = u * n,
    j = v * m,
    x = Math.floor(i),
    y = Math.floor(j),
    a = ramp(0, 1, i - x),
    b = ramp(0, 1, j - y)
  const l = ((x % n) + n) % n,
    r = (l + 1) % n
  return mix(mix(random(l, y), random(r, y), a), mix(random(l, y + 1), random(r, y + 1), a), b)
}
function cells(u, v, n, m) {
  const x = u * n,
    y = v * m
  let near = 10,
    next = 10,
    value = 0
  for (let i = Math.floor(x) - 1; i <= Math.floor(x) + 1; i++)
    for (let j = Math.floor(y) - 1; j <= Math.floor(y) + 1; j++) {
      const k = ((i % n) + n) % n
      const seed = random(k, j + 514)
      const dx = x - i - 0.11 - 0.78 * seed,
        dy = y - j - 0.11 - 0.78 * random(k + 385, j)
      const d = dx * dx + dy * dy
      if (d < near) {
        next = near
        near = d
        value = seed
      } else if (d < next) next = d
    }
  return [Math.sqrt(next) - Math.sqrt(near), value, Math.sqrt(near)]
}
function sample(style, u, v) {
  const fine = noise(u, v, 89, 95) - 0.5
  const cloud = noise(u, v, 6, 7) - 0.5
  const mid = noise(u, v, 19, 25) - 0.5
  const vein = wave(7 * u + 0.78 * v + cloud * 0.38)
  const edge = ramp(0.05, 0.26, v)
  const tip = ramp(0.72, 1, v)
  let tint = 0,
    h = 0,
    rough = 0.5,
    metal = 0,
    glow = 0
  switch (style) {
    case 'ivory': {
      const q = repeat(10.5 * v + 0.06 * wave(3 * u) + 0.04 * mid)
      const grain = noise(u + 0.014 * wave(v * 2), v, 61, 4) - 0.5
      const rings = pulse(q, 0.045, 0.095) * (1 - tip)
      tint =
        0.42 +
        1.77 * edge +
        0.78 * tip +
        0.15 * grain +
        0.16 * cloud -
        0.43 * rings +
        0.22 * pulse(q - 0.115, 0.025, 0.055) * (1 - tip)
      h = 0.1 * grain - 0.49 * rings + 0.19 * wave(10.5 * v + 0.06 * wave(3 * u)) * (1 - tip)
      rough = 0.57 + 0.15 * rings - 0.24 * tip
      break
    }
    case 'obsidian': {
      const cut = v + 0.021 * wave(4 * u + 0.05)
      const inlay = Math.max(pulse(cut - 0.315, 0.038, 0.009), pulse(cut - 0.401, 0.01, 0.008))
      const veins = pulse(repeat(2 * u + 2 * v + 0.29 * cloud), 0.006, 0.025)
      tint = mix(
        0.24 + 0.88 * tip + 0.28 * cloud + 0.13 * vein + veins * 0.52,
        2.69 + 0.2 * wave(5 * u) + 0.4 * mid,
        inlay,
      )
      metal = 0.17 + 0.52 * inlay
      h = 0.37 * inlay + 0.19 * cloud + 0.08 * vein
      rough = 0.23 + 0.08 * mid + 0.09 * inlay
      break
    }
    case 'moonstone': {
      const light = 0.5 + 0.5 * wave(3 * u + 1.53 * v + cloud * 0.25)
      const line = pulse(repeat(6.5 * v + 0.2 * wave(2 * u) + 0.33 * cloud), 0.009, 0.055)
      const stone = cells(u, v, 13, 16)[2]
      const stars = pulse(stone, 0.045, 0.045)
      tint = 0.25 + edge * (0.73 + 0.96 * light + 0.43 * cloud + 0.52 * line) + 0.87 * tip + 1.4 * stars
      h = 0.19 * light + 0.08 * cloud - 0.08 * line
      rough = 0.29 + 0.12 * mid
      glow = 0.12 + 0.16 * light + 0.2 * stars
      break
    }
    case 'lava': {
      const [dist, shard] = cells(u + 0.026 * cloud, v + 0.023 * mid, 6, 11)
      const groove = repeat(v * 13 + 0.058 * wave(4 * u) + cloud * 0.11)
      const crack = Math.max(1 - ramp(0.009, 0.135, dist), 0.85 * pulse(groove, 0.011, 0.065))
      const hot = crack * (0.73 + 0.21 * wave(2 * u + v * 3) + 0.29 * cloud)
      tint = 0.19 + 0.48 * shard + 0.31 * cloud + 0.15 * fine + 0.43 * wave(groove) + 2.7 * hot + 0.8 * tip
      h = 0.5 * wave(groove) + 0.16 * shard - 0.52 * crack + 0.08 * mid
      rough = 0.76 - 0.36 * hot
      glow = 0.79 * hot
      break
    }
    case 'venom': {
      const [dist, crystal] = cells(u + 0.014 * wave(v * 4), v, 8, 7)
      const split = ramp(0.28, 0.16, dist)
      const poison = ramp(0.32, 0.69, v + 0.23 * cloud + 0.1 * crystal + 0.15 * split)
      tint = 0.37 + crystal * 0.49 + cloud * 0.2 + 1.51 * poison + 0.38 * split + 0.51 * tip
      h = 0.24 * crystal - 0.25 * split + 0.11 * mid
      rough = 0.45 - 0.21 * poison
      glow = poison * (0.13 + 0.24 * split)
      break
    }
    case 'jade': {
      const x = Math.abs(repeat(2 * u - 0.48))
      const rib = pulse(x, 0.018, 0.034)
      const grain = repeat(7 * v - 1.11 * x - 0.09 * wave(2 * x) + 0.05 * cloud)
      const track = pulse(grain, 0.015, 0.032) * (1 - ramp(0.23, 0.49, x))
      const branch = Math.max(rib, 0.87 * track)
      tint =
        0.21 + edge * (0.89 + 0.43 * wave(2 * u) + 0.41 * cloud + 0.26 * mid) + 0.91 * tip + branch * 1.28
      h = 0.36 * branch + 0.3 * wave(2 * u) + 0.12 * cloud
      rough = 0.37 + 0.08 * cloud - 0.1 * branch
      metal = 0.24 * branch
      break
    }
    case 'spark': {
      const bend = Math.abs(repeat(5 * v)) * 0.28
      const d = repeat(3 * u + bend + 0.11 * mid + 0.17 * cloud + 0.7 * v)
      const core = pulse(d, 0.048, 0.075)
      const line = pulse(d - 0.21, 0.013, 0.012)
      const gold = Math.max(core, ramp(0.54, 0.69, v + 0.12 * wave(3 * u)))
      tint = 0.29 + 0.49 * edge + 0.31 * cloud + 1.92 * gold + 1.2 * line + 0.38 * tip
      h = -0.25 * core + 0.27 * line + 0.11 * wave(6 * u)
      metal = 0.46 - 0.31 * gold
      rough = 0.27 + 0.13 * mid
      glow = 0.49 * core + 0.12 * gold
      break
    }
    case 'amethyst': {
      const curl = 5 * u - 3 * v + 0.19 * wave(2 * v) + 0.08 * cloud
      const seam = pulse(repeat(curl), 0.05, 0.08)
      const edgeLine = pulse(repeat(curl + 0.19), 0.014, 0.04)
      tint =
        0.26 + edge * (0.72 + 0.32 * wave(curl) + 0.75 * seam + 0.78 * edgeLine + 0.28 * mid) + 0.92 * tip
      h = 0.32 * wave(curl) + 0.21 * seam - 0.22 * edgeLine
      rough = 0.27 + 0.07 * mid
      glow = 0.09 + 0.14 * edgeLine
      break
    }
    case 'lacquer': {
      const paint = v + 0.12 * wave(2 * u + 0.3 * v) + 0.08 * cloud
      const band = pulse(paint - 0.396, 0.018, 0.009) + pulse(paint - 0.749, 0.012, 0.009)
      const gold = pulse(cells(u, v, 29, 34)[2], 0.054, 0.042)
      const red = ramp(0.13, 0.29, paint) * (1 - ramp(0.712, 0.767, paint))
      tint = 0.15 + 0.13 * vein + 0.22 * cloud + red * (1.53 + 0.21 * wave(3 * u + v))
      tint = mix(tint, 2.89, Math.max(band, gold * 0.9))
      h = 0.26 * band + 0.16 * gold + 0.07 * cloud
      metal = 0.51 * band + 0.32 * gold
      rough = 0.195 + 0.09 * band + 0.04 * mid
      break
    }
    case 'frost': {
      const [d, tone] = cells(u + 0.011 * wave(v), v, 7, 6)
      const crack = 1 - ramp(0.01, 0.067, d)
      const face = Math.floor((u + 0.01) * 12) % 12
      const split = random(face, 43)
      tint = 0.09 + edge * (0.47 + 0.68 * tone + 0.54 * split + 0.36 * mid) + 0.87 * tip + 1.22 * crack
      h = 0.32 * split + 0.15 * tone - 0.29 * crack
      rough = 0.22 + 0.17 * tone
      glow = 0.11 + 0.27 * crack + 0.11 * tip
      break
    }
    case 'pearl': {
      const w = wave(4.1 * v + 0.54 * wave(2 * u + 0.34 * v) + cloud * 0.55)
      const p = wave(2 * u + 1.34 * v)
      tint = 0.23 + edge * (1.47 + 0.69 * w + 0.43 * p + 0.36 * mid) + 0.74 * tip
      h = 0.22 * w + 0.19 * p + 0.13 * cloud
      rough = 0.285 + 0.11 * cloud
      metal = 0.17
      glow = 0.064 + 0.032 * w
      break
    }
    case 'amber': {
      const vein = wave(7 * u + v * 0.77 + 0.32 * cloud)
      const dust = pulse(cells(u, v, 24, 21)[2], 0.028, 0.047)
      const layer = pulse(repeat(4 * v + cloud * 0.39 + 0.11 * wave(2 * u)), 0.008, 0.056)
      tint =
        0.33 +
        edge * (0.69 + 0.28 * vein + 0.55 * cloud + 0.24 * mid) +
        1.43 * ramp(0.38, 0.989, v) +
        1.75 * dust +
        0.42 * layer
      h = 0.07 * vein + 0.18 * cloud - 0.17 * layer
      rough = 0.31 + 0.16 * mid
      glow = 0.09 + 0.17 * tip + 0.16 * dust
      break
    }
  }
  // Unite the grain at the tiny cap and anchor the root in shadow.
  const cap = ramp(0.939, 0.998, v)
  tint = mix(tint, style === 'obsidian' ? 1.48 : style === 'lacquer' ? 0.65 : 2.88, cap)
  tint *= 0.48 + 0.52 * ramp(0.048, 0.204, v)
  return [tint + 0.038 * fine * (1 - cap), rough + 0.042 * fine, h * (1 - cap), metal, glow]
}
export function paint(key, colors, fork = false) {
  const item = finishes.find((v) => v.key === key)
  if (!item) throw new RangeError('Unknown finish')
  const stops = colors ?? item.colors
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
  const slope = (v) => Math.max(1, Math.min(255, Math.round(128 + v * 103)))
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
  // vanishes. That includes the two sides of the saddle on the fork.
  for (let y = 0; y < size; y++) {
    const t = (y + 0.5) / size
    const weight = Math.max(
      ramp(0.945, 0.992, t),
      1 - ramp(0.01, 0.04, t),
      fork ? 1 - ramp(0.012, 0.061, Math.abs(t - 0.49)) : 0,
    )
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
