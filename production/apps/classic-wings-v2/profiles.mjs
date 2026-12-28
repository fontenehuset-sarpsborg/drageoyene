import { lowerRim } from '../classic-wings/index.mjs'

// Profiles are expressed in Classic rest space. X points towards the head,
// the two sides of the same membrane are displaced as a pair. Split only
// the edges that carry a contour or a rib, never the shoulder seam.
const clamp = (x) => Math.max(0, Math.min(1, x))
function ramp(a, b, x) {
  const t = clamp((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}
function lobe(x, width) {
  const t = x / width
  return Math.exp(-t * t)
}
function peak(x, width) {
  return Math.max(0, 1 - Math.abs(x) / width)
}
export function split(id, x, y, u, v) {
  const m = Math.max(x, u),
    h = (y + v) * 0.5
  // Leave the folding strip at the shoulder intact even at minimum length.
  if (m > 0.15 && (m > 0.73 || Math.min(y, v) < 2.96)) return false
  const top = h > 2.52 && (id === 'crown' || id === 'volt' || id === 'moth')
  const hem = h < 2.32 && (id === 'plume' || id === 'moth' || id === 'veil')
  if ((!top || id === 'crown') && m > 0.15) return false
  const threshold = top ? 0.081 : hem ? 0.076 : 0.133
  return Math.hypot(x - u, y - v) > threshold
}

export function shape(id, x, y, z) {
  const fan = ramp(0.63, -0.53, x)
  const sweep = ramp(0.59, -1.15, x)
  const outer = ramp(0.55, -0.16, x)
  const tip = ramp(-0.4, -1.145, x)
  const lower = ramp(2.88, 1.84, y) * ramp(0.565, 0.242, x)
  const upper = ramp(2.55, 3.34, y) * ramp(1.26, 0.4, x)
  const root = ramp(0.586, 0.095, x)
  const side = Math.sign(z)
  const bridge = lower * (1.86 - lowerRim(x))
  const center = ramp(0.96, 0.09, x) * ramp(1.8, 2.45, y)
  let X = x,
    Y = y,
    Z = 0
  switch (id) {
    case 'lance':
      X -= 1.14 * sweep + 0.18 * fan
      Y += 0.92 * sweep + 0.24 * tip - 0.05 * upper + bridge - 0.13 * lower
      Z = 0.21 * outer + 0.14 * tip
      break
    case 'moth': {
      const rise = lobe(x + 0.55, 0.52),
        notch = lobe(x + 0.09, 0.192)
      X -= 0.38 * fan + 0.17 * rise
      Y += 0.3 * upper + (0.94 * rise - 0.17 * notch) * ramp(1.71, 2.72, y) + 0.435 * tip
      Y +=
        lower * (0.05 + 0.23 * notch - 0.57 * lobe(x + 0.59, 0.335) - 0.602 * lobe(x - 0.226, 0.29)) +
        0.97 * bridge
      Z = 0.25 * outer + 0.14 * lower + 0.09 * rise * root
      break
    }
    case 'talon':
      X -= 0.53 * sweep + 0.34 * fan - 0.35 * tip
      Y +=
        0.4 * upper +
        0.09 * center -
        0.12 * sweep -
        0.51 * tip +
        0.265 * lower +
        0.34 * bridge +
        0.312 * lobe(x + 0.49, 0.48) * ramp(1.91, 2.58, y)
      Z = 0.32 * outer + 0.07 * lower + 0.11 * tip
      break
    case 'crown': {
      const points =
        0.59 * lobe(x + 0.565, 0.173) + 0.55 * lobe(x + 0.06, 0.17) + 0.45 * lobe(x - 0.458, 0.153)
      Y += 0.25 * sweep + points * ramp(2.08, 3.29 - 0.55 * fan, y) + 0.05 * upper
      X -= 0.35 * fan + 0.048 * points * ramp(2.46, 3.29, y)
      Z = 0.22 * outer
      break
    }
    case 'plume': {
      const feather = (x + 0.63) * 2.38
      const ripple = (0.5 + 0.5 * Math.cos(2 * Math.PI * feather)) ** 1.75
      const rays = ramp(-1.14, -0.81, x) * ramp(0.58, 0.34, x)
      const lobes = (0.38 * ripple - 0.12) * rays
      Y += bridge + lower * (lobes - 0.23 + 0.16 * x) + 0.38 * upper + 0.046 * center
      X -= 0.45 * sweep + 0.16 * fan
      Z = 0.28 * outer + 0.188 * lower
      break
    }
    case 'veil': {
      const streamer = lobe(x + 0.208, 0.173)
      Y += 0.61 * upper + 0.77 * tip + lower * (0.047 - 0.663 * streamer)
      X -= 0.21 * fan + 0.31 * tip + 0.08 * lower * streamer
      Z = 0.23 * outer + 0.24 * lower + 0.03 * streamer * lower
      break
    }
    case 'shield': {
      X += 0.35 * sweep - 0.09 * fan
      Y += 0.71 * tip + 0.34 * upper - 0.39 * lower - 0.061 * center
      Y += 0.99 * bridge - 0.355 * lower * peak(x + 0.23, 0.6)
      Z = 0.39 * outer + 0.27 * lower + 0.095 * fan
      break
    }
    case 'volt': {
      const step = ramp(-0.035, -0.483, x)
      X -= 0.59 * sweep + 0.24 * fan
      Y +=
        0.196 * upper +
        0.885 * step +
        0.23 * tip -
        0.31 * lower * root +
        0.16 * peak(x + 0.54, 0.184) * ramp(2.29, 2.673, y)
      Z = 0.295 * outer + 0.14 * lower
      break
    }
    case 'luna': {
      X -= 0.79 * sweep + 0.26 * fan - 0.23 * tip
      Y +=
        0.67 * sweep +
        1.627 * tip +
        0.42 * upper +
        bridge +
        lower * 0.26 +
        0.34 * lobe(x + 0.53, 0.41) * ramp(1.72, 2.5, y)
      Z = 0.225 * outer + 0.24 * tip
      break
    }
    default:
      throw new RangeError('Unknown Classic wing profile')
  }
  // Hold every vertex on the shared 16-point socket exactly in place.
  const r = 1 - ramp(0.53, 0.766, x) * ramp(2.76, 2.49, y)
  return [x + r * (X - x), y + r * (Y - y), z + side * r * Z]
}
