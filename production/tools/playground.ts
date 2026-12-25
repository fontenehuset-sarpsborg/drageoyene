/**
 * Packs the playground and the dragons in one page that works on its own.
 *     node tools/playground.ts <folder with rigged dragons> <out.html> [id=Title ...]
 * The dragons are private, so the page is never written inside this repository
 * except under private/ or dist/, which Git ignores.
 */
import { spawnSync } from 'node:child_process'
import { globSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { build } from 'esbuild'

/** The models are private. Inside this repository only ignored folders will do. */
function mayWrite(file: string) {
  const inside = !path.relative(process.cwd(), path.resolve(file)).startsWith('..')
  if (inside && spawnSync('git', ['check-ignore', '-q', file]).status !== 0) {
    throw new Error('The page holds private dragons. Write it under private/ or outside the repository')
  }
}

const [folder, out, ...titles] = process.argv.slice(2)
if (!folder || !out) throw new Error('Give a folder and a file to write')
mayWrite(out)
const title = Object.fromEntries(titles.map((t) => t.split('=') as [string, string]))
const speed = new Map<string, number>()
for (const f of globSync(path.join(folder, '*.report.json'))) {
  const r = JSON.parse(readFileSync(f, 'utf8'))
  speed.set(r.architecture, r.walkSpeed)
}
const wanted = titles.length ? Object.keys(title) : [...speed.keys()]
const packed = wanted.map((id) => ({
  id,
  title: title[id] ?? id,
  walkSpeed: speed.get(id) ?? speed.get(id.split('-')[0] ?? '') ?? 1,
  glb: readFileSync(path.join(folder, `${id}.glb`)).toString('base64'),
}))
const made = await build({
  entryPoints: ['apps/playground/main.ts'],
  bundle: true,
  minify: true,
  write: false,
  format: 'esm',
  target: 'es2022',
  define: { PACKED: '__PACKED' },
  banner: { js: `const __PACKED=${JSON.stringify(packed)};` },
})
const code = made.outputFiles[0]?.text.replaceAll('</script', '<\\/script') ?? ''
writeFileSync(
  out,
  readFileSync('apps/playground/index.html', 'utf8').replace('/*SCRIPT*/', () => code),
)
console.log(`${out}: ${packed.length} dragons, ${(code.length / 1e6).toFixed(1)} MB`)
