// A seamless, two-dimensional pattern tied to the individual lock.
// u wraps around, v goes from root to tip. No time or view dependence.
const size = 256
const clamp = (x) => Math.max(0, Math.min(1, x))
const mix = (a, b, w) => a + (b - a) * w
const wave = (x) => Math.sin(2 * Math.PI * x)
const saw = (x) => x - Math.round(x)
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}
const stripe = (x, w, f = 0.018) => 1 - smooth(w, w + f, Math.abs(x))
const ramp = smooth
function sample(key, u, v) {
  const warp = u + 0.017 * wave(3 * u + v) + 0.01 * wave(4 * u - 1.4 * v)
  const a = wave(9 * warp + v * 0.61),
    b = wave(23 * warp - v * 0.86),
    c = wave(47 * warp + v * 0.37)
  const hair = 0.48 * a + 0.32 * b + 0.2 * c
  const arc = wave(3 * u + 0.47 * v),
    tip = smooth(0.52, 1, v)
  let value = 0.56 + v * 1.58 + tip * 0.38,
    h = 0.07 * hair,
    rough = 0.52,
    metal = 0,
    glow = 0
  switch (key) {
    case 'silk': {
      const luster = stripe(saw(5 * warp - 0.29 * v), 0.046, 0.14)
      value = 0.48 + 1.66 * v + tip * 0.63 + 0.31 * hair + 0.3 * luster
      rough = 0.41 - 0.14 * luster + 0.07 * b
      h = 0.102 * hair + 0.035 * luster
      break
    }
    case 'storm': {
      const pos = 3 * u + v * 0.5 + 0.097 * wave(2.7 * v) + 0.042 * wave(v * 9.2)
      const flash = stripe(saw(pos), 0.014, 0.04),
        fork = stripe(saw(pos - 0.53 * wave(0.8 * v)), 0.005, 0.024) * smooth(0.3, 0.7, v)
      const ice = wave(6 * u + 0.9 * v)
      value = 0.32 + 1.17 * v + 0.2 * ice + 0.25 * a + 2.62 * flash + 1.5 * fork + 0.52 * tip
      h = 0.052 * ice + 0.1 * flash
      metal = 0.22
      glow = 0.55 * flash + 0.26 * fork
      rough = 0.24
      break
    }
    case 'sable': {
      const bronze = wave(5 * warp + v * 0.51),
        fuzz = wave(57 * u + wave(4 * u + v) + v * 1.3)
      value = 0.15 + 2.17 * smooth(0.02, 0.94, v) + 0.19 * bronze + 0.31 * hair + 0.11 * fuzz + 0.26 * tip
      h = 0.154 * hair + 0.048 * fuzz + 0.042 * bronze
      rough = 0.77 + 0.07 * hair
      break
    }
    case 'coal': {
      const split = saw(4 * u + v * 0.37 + 0.086 * wave(1.4 * v + 2 * u) + 0.033 * wave(4.1 * v + u))
      const crack = stripe(split, 0.016, 0.059),
        heat = stripe(split, 0.047, 0.18)
      value = 0.26 + v * 0.94 + tip * 0.88 + 1.5 * crack + 0.78 * heat + 0.11 * a
      h = -0.23 * crack - 0.13 * heat + 0.034 * a
      rough = 0.65 - 0.34 * crack
      glow = 0.54 * crack + 0.18 * heat + 0.25 * tip
      break
    }
    case 'fern': {
      const d = Math.abs(saw(2 * u + 0.024 * wave(1.2 * v))),
        line = stripe(d, 0.018, 0.059)
      const branch = stripe(saw(v * 5.4 - d * 1.5), 0.012, 0.05) * smooth(0.5, 0.12, d)
      value = 0.62 + 1.02 * v - 0.46 * d + 1.94 * line + 1.12 * branch + 0.13 * hair + 0.3 * tip
      h = 0.19 * line + 0.094 * branch + 0.056 * hair
      rough = 0.47 + 0.18 * d
      break
    }
    case 'quill': {
      const q = saw(2 * u),
        d = Math.abs(q),
        iris = Math.hypot(q * 3.1, (v - 0.69) * 5)
      const bar = wave(16 * v - d * 6),
        eye = stripe(iris - 0.73, 0.067, 0.104)
      value =
        0.54 +
        0.25 * arc +
        0.17 * bar +
        1.54 * smooth(1.29, 0.83, iris) -
        1.82 * smooth(0.68, 0.32, iris) +
        1.93 * eye +
        0.52 * v +
        0.92 * tip
      h = 0.067 * bar + 0.126 * stripe(d, 0.018, 0.037) + 0.07 * eye
      metal = 0.22
      rough = 0.41 - 0.14 * eye
      glow = 0.16 * eye
      break
    }
    case 'velvet': {
      const fold = wave(4 * warp - v * 0.92),
        band = wave(2 * u + v * 0.77)
      value =
        0.47 +
        v * 1.36 +
        0.38 * fold +
        0.23 * band +
        0.22 * hair +
        0.46 * tip +
        0.45 * smooth(-0.18, 0.94, fold)
      h = 0.091 * fold + 0.09 * hair
      rough = 0.81 - 0.12 * band
      break
    }
    case 'ice': {
      const face = saw(5 * u + 0.53 * v),
        vein = stripe(saw(v * 2.4 + Math.abs(face) * 0.76 + 0.12 * arc), 0.011, 0.044)
      const frost = stripe(face, 0.009, 0.035)
      value = 1.04 + v * 1.12 + 0.64 * face + 0.13 * arc + 1.14 * vein + 0.65 * frost + tip * 0.74
      rough = 0.22 - 0.06 * face
      metal = 0.14
      glow = 0.19 * vein + 0.1 * tip
      h = 0.22 * face - 0.095 * vein
      break
    }
    case 'down': {
      const tufts = wave(7 * warp + v * 0.24)
      value = 0.57 + v * 1.24 + 0.24 * tufts + 0.27 * hair + 0.17 * wave(32 * warp - v * 1.6) + 0.34 * tip
      rough = 0.86 + 0.07 * hair
      h = 0.093 * hair + 0.084 * tufts
      break
    }
    case 'surf': {
      const t = saw(v * 2.85 + 0.123 * wave(3 * u + v) - 0.063 * wave(5 * u - v * 0.7))
      const foam = stripe(t, 0.009, 0.054)
      value = 0.46 + 0.81 * v - 0.85 * t + 0.13 * arc + 1.76 * foam + 0.46 * tip
      h = 0.1 * foam + 0.1 * t
      metal = 0.07
      rough = 0.24 + 0.21 * foam
      glow = 0.13 * foam
      break
    }
    case 'enamel': {
      const ridge = wave(3 * u + 0.3 * v),
        band = stripe(v - 0.74 - 0.041 * ridge, 0.017, 0.012) + stripe(v - 0.81 - 0.041 * ridge, 0.005, 0.008)
      value = 0.93 + v * 0.75 + 0.38 * ridge + 1.78 * band - 1.21 * smooth(0.85, 1, v)
      metal = 0.13 + 0.38 * band
      rough = 0.21 + 0.085 * band
      h = 0.087 * band + 0.022 * ridge
      break
    }
    case 'aurora': {
      const curtain = saw(3 * warp - 0.41 * v + 0.088 * wave(v))
      const lights = stripe(curtain, 0.023, 0.25)
      value = 0.43 + v * 1.06 + 0.26 * hair + lights * 1.56 + 0.18 * arc + 0.71 * tip
      glow = 0.23 * lights + 0.18 * tip
      h = 0.058 * hair + 0.09 * lights
      rough = 0.31
      metal = 0.13
      break
    }
    default:
      throw new RangeError('Unknown mane material')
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
  // vanishes at either end of a lock.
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
