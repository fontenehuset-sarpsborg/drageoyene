// Four independent layers in a single mipmapped WebGL2 texture.
// Hide and claws each store pigment + roughness, then slope + metal + glow.
export const size = 192
const tau = Math.PI * 2
const clamp = (x) => Math.min(1, Math.max(0, x))
const wave = (x) => 0.5 - 0.5 * Math.cos(tau * x)
const sq = (x) => x * x
function hash(x, y) {
  const n = Math.sin(x * 671.7 + y * 45.77) * 8729.4
  return n - Math.floor(n)
}
function ease(a, b, x) {
  const t = clamp((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}
const line = (d, w, f = 0.035) => ease(w + f, w, Math.abs(d))
function cells(x, y) {
  let a = 9,
    b = 9,
    rank = 0
  for (let j = Math.floor(y) - 1; j <= Math.floor(y) + 1; j++) {
    for (let i = Math.floor(x) - 1; i <= Math.floor(x) + 1; i++) {
      const r = sq(x - i - 0.14 - 0.72 * hash(i, j)) + sq(y - j - 0.14 - 0.72 * hash(i + 3, j + 11))
      if (r < a) {
        b = a
        a = r
        rank = hash(i - 51, j)
      } else if (r < b) b = r
    }
  }
  return [Math.sqrt(b) - Math.sqrt(a), rank]
}
function flake(x, y) {
  const angle = Math.atan2(y, x)
  const a = (((angle / tau) * 6 + 6.5) % 1) - 0.5
  const r = Math.sqrt(x * x + y * y)
  const h = Math.cos((a * tau) / 6) * r,
    k = Math.sin((a * tau) / 6) * r
  return (
    Math.max(
      line(k, 0.021, 0.019),
      line(Math.abs(k) - 0.84 * (h - 0.204), 0.018, 0.026) * line(h - 0.27, 0.047, 0.033),
    ) * line(r, 0.37, 0.05)
  )
}
// Return pigment fraction, roughness, height, metal, retained light and shade.
function hide(key, u, v) {
  const x = u * 10,
    y = v * 10,
    j = Math.floor(y)
  const dx = ((x + (j & 1) * 0.5) % 1) - 0.5,
    dy = y - j - 0.5
  const grain = hash(Math.floor(x + (j & 1) * 0.5), j)
  const arc = dy + 0.95 * dx * dx
  const seam = line(arc - 0.38, 0.016, 0.084) + line(arc + 0.62, 0.016, 0.084)
  const tissue = clamp(0.3 + 0.56 * arc + 0.27 * grain - 0.36 * seam)
  const w = wave(3 * v + 1.7 * u + 0.24 * wave(3 * u - v))
  switch (key) {
    case 'ivory':
      return [tissue, 0.52, 0.095 * tissue - 0.105 * seam, 0.07, 0, 1 - 0.21 * seam]
    case 'malachite': {
      const [d, r] = cells(u * 13, v * 12)
      const spot = ease(0.18, 0.81, Math.sin(32 * u + 8 * v) + Math.sin(30 * v - 6 * u))
      return [
        0.49 * spot + 0.28 * r + 0.21 * w,
        0.8,
        0.16 * ease(0, 0.25, d) + 0.044 * r,
        0,
        0,
        0.84 + 0.16 * ease(0.02, 0.1, d),
      ]
    }
    case 'plume': {
      const eye = Math.hypot(dx, dy * 0.77)
      const rim = line(eye - 0.245, 0.058, 0.057)
      return [rim * 0.9 + 0.24 * tissue, 0.4, 0.102 * rim - 0.067 * seam, 0.26, 0.08]
    }
    case 'rime': {
      const snow = flake(dx, dy)
      return [0.31 * w + 0.25 + snow * 0.69, 0.47, 0.093 * snow + 0.045 * w, 0.12, 0.11]
    }
    case 'bronze': {
      const d = Math.abs(dx) + Math.abs(dy)
      const trim = line(d - 0.39, 0.024, 0.043)
      return [0.05 + 0.89 * trim + 0.3 * grain, 0.43, 0.16 * trim + 0.07 * ease(0.42, 0.19, d), 0.41, 0]
    }
    case 'magma': {
      const [d, r] = cells(u * 8, v * 8)
      const fire = ease(0.15, 0.025, d)
      return [0.83 * fire + 0.14 * r, 0.77 - 0.5 * fire, -0.17 * fire + 0.06 * r, 0.08, fire * 0.64]
    }
    case 'blossom': {
      const petal = clamp(0.68 - 1.4 * Math.abs(dx) + 0.41 * dy)
      return [petal + 0.25 * tissue, 0.55, 0.14 * petal - 0.084 * seam, 0.04, 0.07]
    }
    case 'shell': {
      const surf = wave(7 * v + 0.39 * Math.sin(22 * u + 4 * v))
      const foam = ease(0.85, 0.98, surf)
      return [0.1 + 0.72 * foam + 0.29 * w, 0.34, 0.074 * surf + 0.06 * foam, 0.2, 0.105]
    }
    case 'venom': {
      const r = Math.hypot(dx, dy)
      const spot = line(r - 0.286, 0.033, 0.054)
      return [
        0.12 + 0.86 * spot + 0.18 * w,
        0.48,
        0.136 * spot,
        0.05,
        0.08 * spot,
        0.38 + 0.62 * ease(0.13, 0.26, r),
      ]
    }
    case 'lacquer': {
      const patch = ease(
        -0.06,
        0.22,
        Math.sin(u * 22 + v * 10) + Math.cos(v * 31) + 0.64 * Math.sin(44 * u - v * 16),
      )
      return [0.93 - 0.9 * patch + 0.09 * grain, 0.35, -0.092 * seam, 0.13, 0.02, 1 - 0.15 * seam]
    }
    case 'storm': {
      const [d, r] = cells(u * 7, v * 7)
      return [
        0.13 + 0.69 * r,
        0.59,
        0.18 * r + 0.12 * ease(0.02, 0.11, d),
        0.27,
        0,
        0.52 + 0.48 * ease(0.015, 0.08, d),
      ]
    }
    default: {
      const pin = line(Math.hypot(dx, dy), 0.019 + grain ** 6 * 0.08, 0.04)
      const ray = line(dx, 0.008, 0.017) * line(dy, 0.121) + line(dy, 0.008, 0.017) * line(dx, 0.13)
      const star = pin + (grain > 0.71 ? ray : 0)
      return [star + 0.42 * w * w, 0.45, 0.07 * star, 0.14, 0.09 + 0.83 * star]
    }
  }
}
// y follows a claw from the recessed root to the tip, x crosses its spine.
function nail(key, u, v) {
  const x = (u - 0.5) * 2,
    y = clamp((v - 0.28) / 0.72)
  const h = y + 0.34 * x * x
  const ring = line(h - 0.19, 0.015, 0.014)
  const grain = wave(22 * x + 0.8 * y)
  const band = wave(4 * h + 0.13 * Math.cos(16 * x))
  const bevel = ease(0.12, 0.67, y)
  switch (key) {
    case 'ivory': {
      const ridge = wave(14 * h + 0.04 * grain)
      return [
        0.42 + 0.55 * bevel - 0.23 * ring - 0.081 * ridge,
        0.4 + 0.08 * grain,
        0.021 * ridge - 0.08 * ring,
        0.03,
        0.02,
      ]
    }
    case 'malachite': {
      const fold = 1.98 * y + 1.44 * x + 0.22 * Math.sin(7 * x + 4.6 * y) + 0.049 * Math.sin(12 * x - 6 * y)
      const veins = 0.64 * wave(fold) + 0.35 * wave(2.84 * fold - 0.063 * grain)
      return [0.022 + 0.85 * veins + 0.17 * y, 0.26, 0.056 * veins, 0.2, 0.095]
    }
    case 'plume': {
      const trim = Math.max(line(Math.abs(x) - 0.47 * (1 - y), 0.039, 0.031), ring)
      return [
        0.035 + 0.079 * grain + 0.92 * trim,
        0.22 + 0.075 * grain,
        0.11 * trim - 0.16 * Math.abs(x),
        0.56,
        0.18 * trim,
      ]
    }
    case 'rime': {
      const [d, r] = cells(u * 6, v * 4)
      const crack = ease(0.079, 0.012, d)
      return [
        0.22 + 0.39 * r + 0.36 * y + 0.56 * crack,
        0.235,
        0.15 * r - 0.107 * crack,
        0.26,
        0.24 * crack + 0.11,
      ]
    }
    case 'bronze': {
      const edge = ease(0.74, 0.81, h)
      const rim = Math.max(ring, line(h - 0.285, 0.014, 0.014))
      return [
        0.34 + 0.13 * grain + 0.26 * y + 0.36 * edge - 0.36 * rim,
        0.27 + 0.14 * grain,
        -0.132 * rim + 0.074 * edge + 0.013 * grain,
        0.64,
        0.045,
      ]
    }
    case 'magma': {
      const [d, r] = cells(7 * u, 4 * v)
      const ember = ease(0.126, 0.026, d)
      return [
        0.13 * r + 0.82 * ember + 0.73 * ease(0.59, 1, y),
        0.28 + 0.17 * r,
        0.083 * r - 0.22 * ember,
        0.32,
        0.94 * ember + 0.55 * y * y,
      ]
    }
    case 'blossom': {
      const face = wave(u * 6 + 1.42 * y)
      const edge = line(face - 0.96, 0.03, 0.08)
      return [0.16 + 0.35 * face + 0.48 * y + 0.41 * edge, 0.24, 0.084 * face + 0.05 * edge, 0.25, 0.17]
    }
    case 'shell': {
      const sheen = wave(4 * h + 0.16 * Math.sin(x * 6))
      return [0.33 + 0.28 * sheen + 0.3 * y + 0.064 * grain, 0.275, 0.058 * sheen + 0.016 * grain, 0.31, 0.17]
    }
    case 'venom': {
      const gem = ease(0.59, 0.12, Math.abs(x) + 0.055 * grain - 0.11 * y)
      return [0.082 + 0.94 * gem * ease(0.01, 0.3, y), 0.205, 0.16 * gem - 0.06 * ring, 0.29, 0.44 * gem]
    }
    case 'lacquer': {
      const trim = Math.max(line(h - 0.32, 0.054, 0.018), line(h - 0.45, 0.009, 0.016), ease(0.87, 0.92, h))
      return [0.046 + 0.94 * trim + 0.071 * band, 0.19, 0.045 * trim, 0.08 + 0.65 * trim, 0.08]
    }
    case 'storm': {
      const bolt = x + 0.11 * Math.sin(y * 14) + 0.12 * (2 * Math.abs(((y * 3.5) % 1) - 0.5) - 0.5)
      const stripe = Math.max(
        line(bolt, 0.044, 0.021),
        line(bolt - 0.21 + 0.24 * y, 0.014, 0.018) * ease(0.28, 0.62, y),
      )
      return [0.08 + 0.9 * stripe + 0.1 * grain, 0.34, -0.134 * stripe + 0.029 * grain, 0.43, 0.72 * stripe]
    }
    default: {
      const veil = wave(0.8 * h + 0.64 * x)
      const edge = line(h - 0.69, 0.015, 0.04)
      return [
        0.11 + 0.64 * veil + 0.38 * edge + 0.26 * y,
        0.25,
        0.035 * veil + 0.064 * edge,
        0.15,
        0.29 + 0.32 * edge,
      ]
    }
  }
}
const byte = (x) => Math.round(clamp(x) * 255)
export function bake(skinKey, clawKey, colors) {
  if (
    !Array.isArray(colors) ||
    colors.length !== 4 ||
    !Array.from(colors).every((c) => typeof c === 'string' && /^#[a-f0-9]{6}$/i.test(c))
  )
    throw new RangeError('Four hex colours required')
  const rgb = colors.map((c) => [1, 3, 5].map((i) => Number.parseInt(c.slice(i, i + 2), 16)))
  const count = size * size
  const data = new Uint8Array(count * 16),
    height = new Float32Array(count)
  for (let side = 0; side < 2; side++) {
    const fn = side ? nail : hide,
      key = side ? clawKey : skinKey
    const a = rgb[2 * side],
      b = rgb[2 * side + 1],
      start = side * count * 8
    for (let y = 0; y < size; y++)
      for (let x = 0; x < size; x++) {
        const n = y * size + x,
          i = start + n * 4
        const [value, rough, h, metal, glow, shade = 1] = fn(key, (x + 0.5) / size, (y + 0.5) / size)
        for (let j = 0; j < 3; j++) data[i + j] = Math.round((a[j] + clamp(value) * (b[j] - a[j])) * shade)
        data[i + 3] = byte(rough)
        height[n] = h
        data[i + count * 4 + 2] = byte(metal)
        data[i + count * 4 + 3] = byte(glow)
      }
    const slope = (d) => Math.max(1, Math.min(255, Math.round(128 + 222 * d)))
    for (let y = 0; y < size; y++)
      for (let x = 0; x < size; x++) {
        const n = y * size + x,
          i = start + 4 * (count + n)
        data[i] = slope(height[x === size - 1 ? n : n + 1] - height[x === 0 ? n : n - 1])
        data[i + 1] = slope(height[y === size - 1 ? n : n + size] - height[y === 0 ? n : n - size])
      }
  }
  return data
}
