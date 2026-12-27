// node tests/parity.mjs <file from: python tests/parity_dump.py file>   Largest distance between the two kernels.
import { readFileSync } from 'node:fs'
import { build } from '../viewer/horn.js'
let worst = 0
for (const { recipe, detail, parts } of JSON.parse(readFileSync(process.argv[2]))) {
  const t = performance.now(), mine = build(recipe, detail).parts, ms = performance.now() - t
  let d = 0
  if (mine.length !== parts.length) throw Error(recipe.id + ': different number of parts')
  parts.forEach((p, i) => {
    if (p.f !== mine[i].f.length) throw Error(`${recipe.id} ${detail}: ${p.f} triangles in Python, ${mine[i].f.length} here`)
    // Python drops unused seam points, so look each of its points up in the same order.
    let k = 0
    for (const v of p.v) { while (Math.hypot(...v.map((x, a) => x - mine[i].v[k][a])) > 1e-4) if (++k >= mine[i].v.length) throw Error(recipe.id + ': point without a match'); d = Math.max(d, Math.hypot(...v.map((x, a) => x - mine[i].v[k][a]))) }
  })
  worst = Math.max(worst, d); console.log(recipe.id.padEnd(15), detail, ms.toFixed(1) + ' ms', d.toExponential(1))
}
console.log('largest difference', worst.toExponential(1), 'head widths')
if (worst > 1e-5) process.exit(1)
