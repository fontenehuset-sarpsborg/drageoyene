/**
 * The rules every simulation depends on, checked in under a second:
 * src/core may not draw, read the clock, roll dice or reach the network, and
 * no code outside data may name a single dragon architecture.
 */
import { existsSync, globSync, readFileSync } from 'node:fs'

const problems: string[] = []
const forbidden: [RegExp, string][] = [
  [/from ['"]three/, 'draws'],
  [/Math\.random|crypto/, 'rolls dice without a seed'],
  [/Date\.now|new Date\(|performance\.now/, 'reads the clock'],
  [/\bfetch\(|localStorage|document\.|window\.|from ['"]node:|process\./, 'reaches outside'],
  [/from ['"]\.\.\/(?!core)/, 'depends on another module'],
]
if (existsSync('src/core')) {
  for (const file of globSync('src/core/**/*.ts')) {
    const code = readFileSync(file, 'utf8')
    for (const [pattern, why] of forbidden) if (pattern.test(code)) problems.push(`${file}: ${why}`)
  }
}
const list = JSON.parse(readFileSync('data/architectures.json', 'utf8')).list as { id: string }[]
const names = new RegExp(
  `['"](${list.map((a) => a.id).join('|')})['"]|\\b(${list.map((a) => a.id).join('|')})\\s*:`,
)
for (const file of globSync('src/**/*.ts')) {
  const hit = readFileSync(file, 'utf8').match(names)
  if (hit) problems.push(`${file}: names ${hit[1] ?? hit[2]}. Put the difference in data instead`)
}
if (problems.length) {
  console.error(problems.join('\n'))
  process.exit(1)
}
console.log('Boundaries hold.')
