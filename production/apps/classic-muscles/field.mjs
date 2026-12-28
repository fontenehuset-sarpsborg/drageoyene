// Measured in the adult Classic rest frame. X points to the muzzle, Y is up.
// Keep all UV copies of a point on the same anatomical field.
const sq = (x) => x * x
function smooth(a, b, x) {
  const u = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return u * u * (3 - 2 * u)
}
const round = (r) => smooth(1, 0, r)
function protection(mesh) {
  const { position: p, skinWeight: w, skinIndex: j } = mesh.geometry.attributes
  const keep = mesh.skeleton.bones.map((b) => /^(wing|hand|head|jaw|toes|tail|mane)/.test(b.name))
  const cell = 0.41,
    grid = new Map()
  const key = (x, y, z) => (x * 128 + y) * 128 + z
  for (let i = 0; i < 8050; i++) {
    let influence = 0
    for (let k = 0; k < 4; k++) if (keep[j.getComponent(i, k)]) influence += w.getComponent(i, k)
    if (influence < 0.14) continue
    const x = p.getX(i),
      y = p.getY(i),
      z = Math.abs(p.getZ(i))
    if (y > 3.1) continue
    const id = key(Math.floor(x / cell), Math.floor(y / cell), Math.floor(z / cell))
    if (!grid.has(id)) grid.set(id, [])
    grid.get(id).push(x, y, z)
  }
  return (x, y, z) => {
    const a = Math.floor(x / cell),
      b = Math.floor(y / cell),
      c = Math.floor(z / cell)
    let d = cell * cell
    for (let u = a - 1; u <= a + 1; u++)
      for (let v = b - 1; v <= b + 1; v++)
        for (let l = c - 1; l <= c + 1; l++) {
          const bucket = grid.get(key(u, v, l))
          if (!bucket) continue
          for (let i = 0; i < bucket.length; i += 3)
            d = Math.min(d, sq(x - bucket[i]) + sq(y - bucket[i + 1]) + sq(z - bucket[i + 2]))
        }
    return smooth(0.015, cell, Math.sqrt(d))
  }
}

export function muscleField(mesh) {
  const g = mesh.geometry,
    p = g.attributes.position
  const clearance = protection(mesh),
    rows = [],
    indices = []
  // One continuous volume across the breast and upper arm. Radial expansion
  // follows each limb rather than scaling the skeleton or moving the feet.
  for (let i = 0; i < 8050; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = Math.abs(p.getZ(i)),
      side = Math.sign(p.getZ(i))
    if (y <= 0.52 || y > 2.64 || x < -1.6) continue
    const free = clearance(x, y, z) * smooth(0.52, 0.83, y) * smooth(2.64, 2.18, y)
    if (!free) continue
    const leg = free * smooth(0.32, 0.81, z)
    const chest =
      free *
      smooth(0.88, 1.57, x) *
      round(sq((y - 1.48) / 1.12) + sq(z / 1.5)) *
      smooth(1.14, 0.56, z) *
      smooth(0.88, 1.42, y)
    const shoulder =
      leg * smooth(0.71, 1.24, y) * smooth(2.15, 1.49, y) * smooth(0.74, 1.38, x) * smooth(2.45, 1.95, x)
    const forearm =
      leg * smooth(0.5, 0.78, y) * smooth(1.38, 0.88, y) * smooth(0.6, 1.13, x) * smooth(2.47, 2.12, x)
    const thigh = leg * smooth(-1.53, -0.86, x) * smooth(0.79, 0.08, x) * smooth(1.92, 1.2, y)
    if (!(chest || shoulder || forearm || thigh)) continue
    const f = 1.52 - 0.43 * (y - 0.96)
    const armX = 1.55 + 0.32 * (y - 1.38)
    // Recess the join between upper arm and breast as the shoulder grows.
    const groove =
      free *
      smooth(1.7, 2.0, x) *
      smooth(0.88, 1.24, y) *
      smooth(2.16, 1.56, y) *
      Math.exp(-sq((z - 0.64 - 0.15 * (y - 1.18)) / 0.17))
    indices.push(i)
    rows.push(
      side < 0 ? 0 : 1,
      0.345 * chest * smooth(1.12, 2.44, x),
      0.23 * (y - 1.74) * chest,
      0.27 * side * z * chest,
      0.32 * (x - armX) * shoulder,
      0.13 * (y - 1.26) * shoulder,
      0.285 * side * shoulder * smooth(0.57, 1.26, z),
      0.34 * (x - f) * forearm,
      0.075 * (x - f) * forearm,
      0.33 * side * (z - 0.875) * forearm,
      0.29 * (x + 0.39) * thigh,
      0.115 * (y - 1.0) * thigh,
      0.19 * side * smooth(0.6, 1.28, z) * thigh * smooth(1.24, 0.82, y),
      -0.305 * groove,
      0,
      -0.165 * side * groove,
    )
  }
  soften(g, indices, rows)
  return { indices: new Uint16Array(indices), data: new Float32Array(rows) }
}
// Weld duplicate positions before relaxation so texture cuts do not split
// the contour. The fixed exterior bounds every independent signed control.
function soften(g, indices, rows) {
  const p = g.attributes.position,
    keys = new Map(),
    active = new Map()
  const rep = new Uint16Array(8050),
    lookup = new Int32Array(8050).fill(-1)
  for (let i = 0; i < rep.length; i++) {
    const key = [p.getX(i), p.getY(i), p.getZ(i)].join('/')
    if (!keys.has(key)) keys.set(key, i)
    rep[i] = keys.get(key)
  }
  const raw = new Float64Array(rows)
  for (let i = 0; i < indices.length; i++) {
    const k = rep[indices[i]]
    if (!active.has(k)) active.set(k, 16 * i)
    lookup[k] = active.get(k)
  }
  const neighbors = new Map(),
    ids = g.index.array
  for (const k of active.keys()) neighbors.set(k, new Set())
  for (let i = 0; i < ids.length; i += 3) {
    for (let j = 0; j < 3; j++) {
      const a = rep[ids[i + j]],
        b = rep[ids[i + ((j + 1) % 3)]]
      if (a === b) continue
      neighbors.get(a)?.add(b)
      neighbors.get(b)?.add(a)
    }
  }
  const links = []
  for (const [v, list] of neighbors) {
    const a = lookup[v]
    for (const u of list) {
      const b = lookup[u]
      const len = Math.hypot(p.getX(v) - p.getX(u), p.getY(v) - p.getY(u), p.getZ(v) - p.getZ(u))
      if (a > b) links.push(a, b, len)
    }
  }
  const acc = new Float64Array(raw.length)
  const sums = new Float64Array(raw.length)
  for (let step = 0; step < 10; step++) {
    acc.fill(0)
    sums.fill(0)
    for (let q = 0; q < links.length; q += 3) {
      const a = links[q],
        b = links[q + 1],
        len = links[q + 2]
      let norm = 0
      // Derive relaxation from the four independent muscle groups.
      // The one-sided groove follows those weights without changing them.
      for (let j = 1; j < 13; j += 3) {
        const x = raw[a + j] - (b < 0 ? 0 : raw[b + j])
        const y = raw[a + j + 1] - (b < 0 ? 0 : raw[b + j + 1])
        const z = raw[a + j + 2] - (b < 0 ? 0 : raw[b + j + 2])
        norm += Math.sqrt(x * x + y * y + z * z)
      }
      const rate = step < 4 ? 0.52 : Math.max(0, 1 - (0.52 * len) / (norm + 1e-10))
      if (rate === 0) continue
      const weight = step < 4 ? 1 / Math.max(0.04, len) : 1
      const amount = weight * rate * (step < 4 || b < 0 ? 1 : 0.5)
      sums[a] += weight
      if (b >= 0) sums[b] += weight
      for (let j = 1; j <= 15; j++) {
        const delta = (raw[a + j] - (b < 0 ? 0 : raw[b + j])) * amount
        acc[a + j] -= delta
        if (b >= 0) acc[b + j] += delta
      }
    }
    for (const a of active.values())
      if (sums[a]) for (let j = 1; j <= 15; j++) raw[a + j] += acc[a + j] / sums[a]
  }
  for (let i = 0; i < indices.length; i++) {
    const a = lookup[rep[indices[i]]]
    for (let j = 1; j <= 15; j++) rows[16 * i + j] = raw[a + j]
  }
}
