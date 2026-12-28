import { Vector3 } from 'three'

const v = (...args) => new Vector3(...args)
const { abs, sin, cos, PI } = Math
const mix = (a, b, t) => a + (b - a) * t
const ease = (t) => {
  const k = Math.max(0, Math.min(1, t))
  return k * k * (3 - 2 * k)
}
const peak = (x, c, w) => Math.max(0, 1 - abs(x - c) / w)

// Curved cuts in the bind pose. The optional narrow flanges stand proud
// of the plate and follow the same joint as their attachment point.
export function plates({ slot, style: s }, low, panel, stone) {
  if (slot === 'helmet') {
    const dome = (u, t) => {
      const p = 2 * u - 1,
        a = abs(p)
      const az = p * mix(1.2, 1.56, t)
      const top = 1.235 - 0.54 * a * a
      const lower =
        0.44 -
        (s === 0 ? 0.3 : s === 1 ? 0.18 : 0.445) * peak(a, 0, s === 2 ? 0.29 : 0.2) -
        (s === 2 ? 0.66 : s === 1 ? 0.31 : 0.52) * ease((a - 0.82) / 0.18) +
        (s === 2 ? 0.075 * peak(a, 0.52, 0.28) : 0)
      const el = mix(top, lower, t)
      const d = v(cos(az) * cos(el), sin(el), sin(az) * cos(el))
      const crest =
        s === 0
          ? 0.265 * peak(a, 0.73, 0.32)
          : s === 1
            ? 0.365 * peak(a, 0, 0.285) + 0.212 * peak(a, 0.44, 0.235)
            : 0.275 * peak(a, 0.95, 0.46)
      const ridge =
        s === 0 ? 0.043 * peak(a, 0.42, 0.21) : s === 1 ? 0.04 * peak(a, 0, 0.3) : 0.045 * peak(a, 0.62, 0.23)
      return {
        o: v(2.08, 3.48, 0),
        d,
        bone: 6,
        lift: (r) => Math.max(0.056, 0.746 - r) + 0.022 + crest * (1 - t) ** 3 + ridge * sin(PI * t),
      }
    }
    panel(low ? 16 : 28, low ? 6 : 12, dome)
    const center = dome(0.5, 0.42)
    stone(center, v(0, 0, 1), 0.118, s === 1 ? 0.167 : 0.135, s === 2 ? 6 : 4)
    for (const side of [-1, 1]) {
      const base = dome(0.5 + side * 0.39, 0.4)
      const dir = v(-0.16, 0.85, side * 0.5).normalize()
      stone(
        base,
        v(-side * 0.98, 0, 0.15),
        s === 1 ? 0.097 : 0.115,
        s === 0 ? 0.23 : s === 1 ? 0.182 : 0.23,
        4,
        dir,
      )
    }
  } else if (slot === 'shoulders') {
    for (const side of [-1, 1]) {
      const guard = (u, t) => {
        const p = 2 * u - 1,
          a = abs(p)
        const h = 2.037 - 0.178 * a * a + (s === 1 ? 0.14 * peak(a, 0.5, 0.33) : s === 2 ? -0.19 * p : 0.02)
        const end =
          s === 0
            ? 1.043 + 0.091 * a
            : s === 1
              ? 1.045 + 0.315 * a - 0.178 * peak(a, 0.56, 0.32)
              : 1.087 + 0.292 * p * p - 0.08 * p
        const x =
          1.595 -
          0.071 * t +
          p * (0.452 + 0.039 * sin(PI * t) - 0.105 * t) +
          (s === 2 && low ? 0.07 * peak(p, -1, 0.35) * t * t : 0)
        const y = mix(h, end, t)
        const fan =
          s === 0
            ? 0.155 * peak(t, 0.24, 0.26)
            : s === 1
              ? 0.211 * peak(a, 0.57, 0.46) * (1 - t)
              : 0.142 * peak(t, 0.36 + 0.179 * p, 0.25)
        return {
          o: v(x, y, 1.85 * side),
          d: v(0, 0, -side),
          out: v(0, 0, side),
          bone: side > 0 ? 17 : 9,
          lift: 0.094 + 0.132 * (1 - a * a) + fan + 0.033 * cos(PI * t) + 0.065 * peak(t, 0.68, 0.14),
        }
      }
      panel(low ? 8 : 16, low ? 6 : 12, guard)
      stone(guard(0.5, 0.42), v(1, 0, 0), 0.108, s === 1 ? 0.16 : 0.124, s === 0 ? 8 : s === 1 ? 4 : 6)
    }
  } else if (slot === 'chest') {
    const breast = (u, t) => {
      const p = u * 2 - 1,
        a = abs(p)
      const h =
        2.43 -
        (s === 0
          ? 0.13 * (1 - a) + 0.105 * peak(a, 0.69, 0.32)
          : s === 1
            ? 0.26 * (1 - a * a) - 0.098 * peak(a, 0.65, 0.26)
            : 0.33 * (1 - a))
      const end =
        s === 0
          ? 1.085 + 0.18 * a + 0.16 * peak(a, 0.81, 0.27)
          : s === 1
            ? 0.965 + 0.48 * a - 0.177 * peak(a, 0.46, 0.3)
            : 1.21 + 0.285 * a * a
      const width = mix(1.18, 0.64, t) + 0.096 * sin(t * PI)
      const yaw = width * p
      const seam =
        s === 1
          ? 0.055 * peak(a, 0.43, 0.15)
          : s === 0
            ? 0.044 * peak(a, 0.59, 0.22)
            : 0.05 * peak(a, 0.52, 0.34)
      const dome = 0.086 * (1 - p * p) * sin(PI * t) + 0.029 * peak(a, 0, 0.16)
      return {
        o: v(1.61, mix(h, end, t), 0),
        d: v(cos(yaw), 0, sin(yaw)),
        bone: 3,
        lift:
          0.073 + dome + seam + 0.066 * peak(t, 0.7 - 0.09 * a, 0.11) + 0.03 * peak(t, 0.89 - 0.09 * a, 0.07),
      }
    }
    panel(low ? 12 : 24, low ? 8 : 16, breast)
    stone(
      breast(0.5, 0.413),
      v(0, 0, 1),
      s === 0 ? 0.186 : 0.153,
      s === 1 ? 0.25 : 0.19,
      s === 0 ? 8 : s === 1 ? 4 : 6,
    )
  } else {
    for (const side of [-1, 1])
      for (const fore of [true, false]) {
        const shin = (u, t) => {
          const p = u * 2 - 1,
            a = abs(p)
          const yaw = 0.69 + p * 2.235
          const peakHeight =
            s === 0
              ? 0.071 * (1 - a)
              : s === 1
                ? 0.116 * peak(a, 0.34, 0.25) - 0.055 * peak(a, 0, 0.25)
                : 0.066 * sin(p * PI * 1.5)
          // Make room for the hock at the deepest point of a stride.
          const bend = fore ? 0 : Math.max(cos(yaw), 0) ** 4
          const high = fore
            ? 0.92 + peakHeight - 0.085 * a
            : 0.562 + 0.059 * sin(yaw) ** 2 + 0.019 * (1 - a) - 0.041 * bend
          const h = mix(high, fore ? 0.488 + 0.105 * a : 0.471 + 0.035 * a, t)
          const x = fore ? 1.71 - 0.465 * (h - 0.57) : -0.886 + Math.max(0, h - 0.52) * 1.27
          const z = fore ? 1.02 - 0.21 * (h - 0.57) : 1 - 0.39 * (h - 0.52)
          const lift =
            (low ? 0.092 : 0.068) +
            0.057 * bend +
            0.028 * (1 - a) +
            0.036 * peak(a, 0, 0.33) +
            0.016 * cos(t * PI * 3) +
            0.028 * peak(t, 0.66, 0.2)
          return {
            o: v(x, h, z * side),
            d: v(cos(yaw), 0, side * sin(yaw)),
            bone: fore ? (side > 0 ? 18 : 10) : side > 0 ? 39 : 35,
            lift,
          }
        }
        panel(low ? 8 : 16, low ? 4 : 8, shin)
        const k = fore ? 1 : 0.56
        stone(shin(0.5, 0.435), v(-sin(0.69), 0, side * cos(0.69)), 0.088 * k, 0.111 * k, s === 1 ? 4 : 6)
      }
  }
}
