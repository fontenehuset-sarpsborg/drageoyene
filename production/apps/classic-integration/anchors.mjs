// Classic Effects 2.0 uses the old antler and tail vertex numbers.
// New sculpts share buffer space. Many of the old addresses are unused.
export function effectAnchors(geometry, recipe) {
  const used = new Set(geometry.index.array)
  const p = geometry.attributes.position
  function max(first, end, score) {
    let best,
      high = -Infinity
    for (let i = first; i < end; i++) {
      if (!used.has(i)) continue
      const n = score(i)
      if (n > high) {
        high = n
        best = i
      }
    }
    if (best === undefined) throw new Error('Missing Classic effect mount')
    return best
  }
  const high = (i) => p.getY(i)
  const horn = max(8795, 9671, high)
  const bend = max(8050, 8795, (i) => -Math.abs(high(i) - 3.31) + 0.1 * p.getZ(i))
  const cap = recipe.tip === 'sting' ? max(8050, 8795, (i) => i) : max(8050, 8795, high)
  const mapped = {
    8794: recipe.tip === 'classic' ? 8794 : cap,
    8602: recipe.tip === 'classic' ? 8602 : bend,
    9580: horn,
    10456: max(9671, 10547, high),
    8940: max(8795, 9671, (i) => p.getZ(i)),
    12345: max(12331, 12459, high),
    12473: max(12459, 12587, high),
  }
  for (const id of Object.values(mapped)) if (!used.has(id)) throw new Error('Inactive Classic anchor')
  return Object.freeze(mapped)
}
