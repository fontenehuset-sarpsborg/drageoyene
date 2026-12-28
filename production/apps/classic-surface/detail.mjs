// Bake offline on a fresh adult Classic with its chosen B shape and flex=0.
// The same UV detail is shared across all coats of that shape. No projection
// uses the moving vertices during playback. The panels keep the painted artwork.
const clamp = (x) => Math.min(1, Math.max(0, x))
function ease(a, b, x) {
  const s = clamp((x - a) / (b - a))
  return s * s * (3 - 2 * s)
}
function fraction(x) {
  return x - Math.floor(x)
}
// Two overlapping rows of scales, a dark lip and a narrow glint just inside.
function shell(u, v) {
  let value = 0
  for (let r = 0; r < 2; r++) {
    const x = fraction(u + 0.5 * r) - 0.5
    const y = fraction(0.5 * (v - r) + 0.25) * 2 - 0.5
    const arc = 0.52 - 1.8 * x * x - y
    const edge = ease(0.53, 0.39, Math.abs(x))
    value +=
      edge *
      (0.27 * Math.exp(-((arc - 0.115) ** 2) * 79) -
        0.65 * Math.exp(-arc * arc * 145) +
        0.058 * ease(0.5, 0.05, Math.abs(arc)))
  }
  return value
}
function check(a, b) {
  const x = fraction(a),
    y = fraction(b)
  return (0.45 + 0.47 * ((Math.floor(a) + Math.floor(b)) & 1)) * ease(0, 0.055, Math.min(x, y, 1 - x, 1 - y))
}
function surface(out, i, x, y, z, nx, ny, nz, mask) {
  const a = nx ** 6,
    b = ny ** 6,
    c = nz ** 6,
    inv = 1 / (a + b + c + 1e-12)
  // Height and pitch convention follow the neck, flanks and length of the back.
  const rise = ease(1.3, 2.3, x) * ease(1.35, 2.25, y)
  const u = (y - 0.21 * x) / 0.183,
    v = (-x - 0.18 * y - 0.43 * rise) / 0.134
  // Wrap the breast continuously instead of crossing two scale directions.
  const t = ease(1.12, 1.57, x) * ease(0.88, 1.32, y),
    du = x - 1.43
  const phi = Math.atan2(Math.abs(z), du),
    r = 0.8 + 0.19 * Math.hypot(du, z)
  const vent = shell((phi * r) / 0.183, -y / 0.134)
  const h =
    t * vent +
    (1 - t) * (a * shell(z / 0.183, -y / 0.134) + b * shell(z / 0.183, -x / 0.134) + c * shell(u, v)) * inv
  const grid = (a * check(z * 5, y * 5) + b * check(x * 5, z * 5) + c * check(x * 5, y * 5)) * inv
  out[i] = Math.round(128 + 125 * mask * h)
  out[i + 1] = Math.round(135 + mask * (255 * grid - 135))
  out[i + 2] = Math.round(255 * mask)
  out[i + 3] = 255
}
export function bakeDetail(mesh) {
  const g = mesh.geometry,
    { position: p, normal: n, skinIndex: j, skinWeight: w, uv: t } = g.attributes
  if (p.count !== 14007 || g.index.count !== 63318) throw Error('Expected Classic B with original wings')
  const edge = 1024,
    S = edge * 2,
    rgba = new Uint8Array(S * S * 4)
  const protect = mesh.skeleton.bones.map((b) => /^(wing|head|jaw|hand|toes|mane)/.test(b.name))
  const masks = new Float32Array(p.count)
  for (let k = 0; k < 8050; k++) {
    let lock = 0
    for (let r = 0; r < 4; r++) if (protect[j.getComponent(k, r)]) lock += w.getComponent(k, r)
    // Lower the contrast inside the fold below the mane.
    const x = p.getX(k),
      y = p.getY(k)
    const crease =
      ease(0.2, 0.7, x) * ease(1.92, 1.53, x) * ease(2.06, 2.33, y) * ease(1, 0.66, Math.abs(p.getZ(k)))
    masks[k] =
      (1 - 0.82 * crease) *
      ease(0.72, 0.03, lock) *
      ease(0.48, 0.9, p.getY(k)) *
      ease(2.92, 2.43, p.getY(k)) *
      ease(-1.81, -0.95, p.getX(k))
  }
  let painted = 0,
    overlap = 0
  const faces = g.index.array
  for (let k = 0; k < faces.length; k += 3) {
    const i = faces[k],
      j = faces[k + 1],
      l = faces[k + 2]
    if (i >= 8050 || j >= 8050 || l >= 8050) continue
    const x = t.getX(i) * S - 0.5,
      y = t.getY(i) * S - 0.5,
      dx = t.getX(j) * S - 0.5 - x,
      dy = t.getY(j) * S - 0.5 - y,
      ex = t.getX(l) * S - 0.5 - x,
      ey = t.getY(l) * S - 0.5 - y
    const det = dx * ey - ex * dy
    if (Math.abs(det) < 1e-9) continue
    const top = Math.max(0, Math.ceil(y + Math.min(0, dy, ey))),
      bottom = Math.min(S - 1, Math.floor(y + Math.max(0, dy, ey)))
    const left = Math.max(0, Math.ceil(x + Math.min(0, dx, ex))),
      right = Math.min(S - 1, Math.floor(x + Math.max(0, dx, ex)))
    for (let row = top; row <= bottom; row++) {
      for (let col = left; col <= right; col++) {
        const u = ((col - x) * ey - (row - y) * ex) / det,
          v = (dx * (row - y) - dy * (col - x)) / det,
          w = 1 - u - v
        if (Math.min(u, v, w) < 0) continue
        const at = (row * S + col) * 4
        if (rgba[at + 3]) overlap++
        const mask = w * masks[i] + u * masks[j] + v * masks[l]
        if (mask < 0.001) {
          rgba[at] = 128
          rgba[at + 1] = 135
          rgba[at + 2] = 0
          rgba[at + 3] = 255
          continue
        }
        painted++
        const interp = (array, d) => w * array[3 * i + d] + u * array[3 * j + d] + v * array[3 * l + d]
        surface(
          rgba,
          at,
          interp(p.array, 0),
          interp(p.array, 1),
          interp(p.array, 2),
          interp(n.array, 0),
          interp(n.array, 1),
          interp(n.array, 2),
          mask,
        )
      }
    }
  }
  // Bleed only into empty neighbours of a chart. Cover the filter footprint.
  for (let pass = 0; pass < 6; pass++) {
    const flag = 255 - pass
    for (let y = 1; y < S - 1; y++)
      for (let x = 1; x < S - 1; x++) {
        const i = 4 * (y * S + x)
        if (rgba[i + 3]) continue
        const src =
          rgba[i - 1] >= flag
            ? i - 4
            : rgba[i + 7] >= flag
              ? i + 4
              : rgba[i - 4 * S + 3] >= flag
                ? i - 4 * S
                : rgba[i + 4 * S + 3] >= flag
                  ? i + 4 * S
                  : -1
        if (src < 0) continue
        rgba[i] = rgba[src]
        rgba[i + 1] = rgba[src + 1]
        rgba[i + 2] = rgba[src + 2]
        rgba[i + 3] = flag - 1
      }
  }
  const pixels = new Uint8Array(edge * edge * 4)
  for (let y = 0; y < edge; y++)
    for (let x = 0; x < edge; x++) {
      const a = 4 * (y * edge + x),
        b = 8 * (y * S + x)
      for (let j = 0; j < 3; j++) {
        const empty = [128, 135, 0][j]
        const value = (i) => (rgba[i + 3] ? rgba[i + j] : empty)
        pixels[a + j] = Math.round(0.25 * (value(b) + value(b + 4) + value(b + 4 * S) + value(b + 4 * S + 4)))
      }
      pixels[a + 3] = 255
    }
  return { pixels, edge, painted, overlap }
}
