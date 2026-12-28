// Transport the change in surface orientation, not the generated normals,
// to retain authored shading. UV duplicates receive the same correction.
// Work on the affected faces only. The body indices are common to all pairs.
export function createLighting(source, indices) {
  const offsets = new Map()
  const ids = new Uint16Array(8050)
  const { position } = source.attributes
  for (const i of indices) {
    const key = [position.getX(i), position.getY(i), position.getZ(i)].join('/')
    if (!offsets.has(key)) offsets.set(key, 3 + 3 * offsets.size)
    ids[i] = offsets.get(key)
  }
  const src = source.index.array,
    tris = []
  for (let j = 0; j < src.length; j += 3) {
    const a = src[j],
      b = src[j + 1],
      c = src[j + 2]
    if (ids[a] || ids[b] || ids[c]) tris.push(a * 3, b * 3, c * 3, ids[a] || 0, ids[b] || 0, ids[c] || 0)
  }
  const faces = new Uint16Array(tris)
  const data = new Float64Array(3 * offsets.size + 3)
  function accumulate(p) {
    data.fill(0)
    for (let i = 0; i < faces.length; i += 6) {
      const a = faces[i],
        b = faces[i + 1],
        c = faces[i + 2]
      const ax = p[b] - p[a],
        ay = p[b + 1] - p[a + 1],
        az = p[b + 2] - p[a + 2]
      const bx = p[c] - p[a],
        by = p[c + 1] - p[a + 1],
        bz = p[c + 2] - p[a + 2]
      const x = ay * bz - az * by,
        y = az * bx - ax * bz,
        z = ax * by - ay * bx
      for (let j = i + 3; j < i + 6; j++) {
        const n = faces[j]
        data[n] += x
        data[n + 1] += y
        data[n + 2] += z
      }
    }
    for (let n = 3; n < data.length; n += 3) {
      const inv = 1 / (Math.sqrt(data[n] ** 2 + data[n + 1] ** 2 + data[n + 2] ** 2) || 1)
      data[n] *= inv
      data[n + 1] *= inv
      data[n + 2] *= inv
    }
  }
  accumulate(position.array)
  const baseline = data.slice()
  return function correct(p, out, original) {
    accumulate(p)
    for (let j = 0; j < indices.length; j++) {
      const k = indices[j],
        i = k * 3,
        n = ids[k]
      const a = data[n] - baseline[n],
        b = data[n + 1] - baseline[n + 1],
        c = data[n + 2] - baseline[n + 2]
      const x = original[i] + a,
        y = original[i + 1] + b,
        z = original[i + 2] + c
      const inv = a || b || c ? 1 / (Math.sqrt(x * x + y * y + z * z) || 1) : 1
      out[i] = x * inv
      out[i + 1] = y * inv
      out[i + 2] = z * inv
    }
  }
}
