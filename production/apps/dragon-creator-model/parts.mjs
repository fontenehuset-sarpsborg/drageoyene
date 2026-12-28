// Shape fields for the current topology only. The assembled study has its own
// UV seam at the barb. Never move or re-index either copy of that seam.
const ramp = (x) => {
  const t = Math.min(1, Math.max(0, x))
  return t * t * (3 - 2 * t)
}
export function parts(mesh, assembled) {
  const { position: p, skinIndex: j, skinWeight: w } = mesh.geometry.attributes
  const wing = mesh.skeleton.bones.map((b) => b.name.startsWith('wing'))
  let far = 0
  const membrane = new Float32Array(p.count)
  for (let i = 0; i < p.count; i++) {
    for (let k = 0; k < 4; k++) if (wing[j.getComponent(i, k)]) membrane[i] += w.getComponent(i, k)
    if (membrane[i] > 0.65) far = Math.max(far, Math.abs(p.getZ(i)))
  }
  if (!far) throw new Error('Missing wing weights')
  const fields = []
  for (let i = 0; i < p.count; i++) {
    const z = p.getZ(i),
      distance = Math.abs(z) / far
    if (membrane[i] > 0.05 && distance > 0.46) {
      fields.push(i * 3 + 2, z * 0.066 * ramp((distance - 0.46) / 0.52) * ramp((membrane[i] - 0.05) / 0.8))
    }
  }
  const wingField = new Float32Array(fields)
  const roots = []
  if (assembled) {
    // Each crystal includes 128 corners split at its hard edges.
    for (let i = 12203; i < 13995; i += 128) {
      let base = Infinity
      for (let k = i; k < i + 128; k++) base = Math.min(base, p.getY(k))
      roots.push(base + 0.12)
    }
  }
  return (out, s) => {
    if (s.wingSpan)
      for (let n = 0; n < wingField.length; n += 2)
        out[wingField[n]] += s.wingSpan * (s.wingSpan < 0 ? 0.38 : 1) * wingField[n + 1]
    if (!assembled) return
    if (s.hornLength || s.hornWidth)
      for (let i = 8795; i < 10547; i++) {
        const a = i * 3,
          x = out[a] - 1.93,
          y = out[a + 1] - 3.94,
          z = out[a + 2]
        const t = ramp((Math.hypot(x, y) - 0.17) / 0.57)
        const d = s.hornLength * t * 0.205
        out[a] += x * d
        out[a + 1] += y * d
        out[a + 2] += (z - Math.sign(z) * 0.48) * s.hornWidth * t * 0.32
      }
    if (s.ridgeHeight)
      for (let i = 12203; i < 13995; i++) {
        const a = 3 * i + 1,
          dy = out[a] - roots[Math.floor((i - 12203) / 128)]
        if (dy > 0) out[a] += s.ridgeHeight * 0.24 * dy * ramp(dy / 0.28)
      }
    if (s.barbLength)
      for (let i = 8050; i < 8795; i++) {
        const a = 3 * i,
          h = out[a + 1] - 2.6
        if (h > 0) out[a + 1] += s.barbLength * 0.24 * h * ramp(h / 0.47)
      }
    if (s.maneLength)
      for (let i = 10547; i < 12203; i += 92) {
        const a = 3 * i
        for (let k = a + 3; k < a + 276; k += 3)
          for (let d = 0; d < 3; d++) out[k + d] += (out[k + d] - out[a + d]) * 0.095 * s.maneLength
      }
  }
}
