// Framing without a renderer. Points are flat [x, y, z, ...] in dragon space.
export const basis = (yaw, pitch) => {
  const cy = Math.cos(yaw)
  const sy = Math.sin(yaw)
  const cp = Math.cos(pitch)
  const sp = Math.sin(pitch)
  return {
    right: [cy, 0, -sy],
    up: [-sy * sp, cp, -cy * sp],
    back: [sy * cp, sp, cy * cp],
  }
}
const dot = (a, x, y, z) => a[0] * x + a[1] * y + a[2] * z

/**
 * The nearest camera position that keeps every point inside a window.
 * window is in view units, -1..1 on both axes, y up.
 */
export function fit(points, yaw, pitch, fov, aspect, window) {
  const b = basis(yaw, pitch)
  const ty = Math.tan((fov * Math.PI) / 360)
  const tx = ty * aspect
  const [l, r, d, u] = [window.left * tx, window.right * tx, window.bottom * ty, window.top * ty]
  let [R, L, U, D] = [-Infinity, -Infinity, -Infinity, -Infinity]
  for (let i = 0; i < points.length; i += 3) {
    const [px, py, pz] = [points[i], points[i + 1], points[i + 2]]
    const x = dot(b.right, px, py, pz)
    const y = dot(b.up, px, py, pz)
    const z = dot(b.back, px, py, pz)
    R = Math.max(R, x + r * z)
    L = Math.max(L, -x - l * z)
    U = Math.max(U, y + u * z)
    D = Math.max(D, -y - d * z)
  }
  // x + r z <= cx + r cz   and   -x - l z <= -cx - l cz
  const cz = Math.max((R + L) / (r - l), (U + D) / (u - d))
  const cx = (R - r * cz + (-L - l * cz)) / 2
  const cy = (U - u * cz + (-D - d * cz)) / 2
  const at = (k) => b.right[k] * cx + b.up[k] * cy + b.back[k] * cz
  return { position: [at(0), at(1), at(2)], distance: cz, basis: b }
}

/** Keep only the points that can touch the edge of the picture. */
export function hull(points, directions = 240) {
  const keep = new Set()
  for (let k = 0; k < directions; k++) {
    const y = 1 - (2 * k + 1) / directions
    const r = Math.sqrt(1 - y * y)
    const a = k * 2.399963229728653
    const dir = [Math.cos(a) * r, y, Math.sin(a) * r]
    let best = -Infinity
    let at = 0
    for (let i = 0; i < points.length; i += 3) {
      const d = dot(dir, points[i], points[i + 1], points[i + 2])
      if (d > best) {
        best = d
        at = i
      }
    }
    keep.add(at)
  }
  return Float32Array.from([...keep].flatMap((i) => [points[i], points[i + 1], points[i + 2]]))
}
