/**
 * Packs the playground and the dragons in one page that works on its own.
 *     node tools/playground.ts <folder with rigged dragons> <out.html> [id=Title ...]
 * The dragons are private, so the page is never written inside this repository
 * except under private/ or dist/, which Git ignores.
 */
import { createHash } from 'node:crypto'
import { globSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { build } from 'esbuild'
import eyes from '../data/eyelids.json' with { type: 'json' }
import { checkDragon, type RigReport, rigIdentity } from '../src/assets/check.ts'
import { assetId } from '../src/assets/manifest.ts'
import { architectures } from '../src/dragons/architectures.ts'
import { mayWrite } from './private.ts'

const [folder, out, ...titles] = process.argv.slice(2)
if (!folder || !out) throw new Error('Give a folder and a file to write')
mayWrite(out)
const title = Object.fromEntries(titles.map((t) => t.split('=') as [string, string]))
const files = new Map<string, { file: string; report: RigReport }>()
for (const file of globSync(path.join(folder, '*.glb'))) {
  // Pair by filename even for earlier exports, then use the full identity for playback.
  const report: RigReport = JSON.parse(readFileSync(file.replace(/\.glb$/, '.report.json'), 'utf8'))
  const id = assetId(rigIdentity(report))
  if (files.has(id)) throw new Error(`Two exports for ${id}. Keep each revision in its own folder.`)
  files.set(id, { file, report })
}
if (!files.size) throw new Error('No dragons found')
const wanted = titles.length ? Object.keys(title) : [...files.keys()].sort()
const packed = wanted.map((key) => {
  // Keep the original "architecture=Title" shorthand for the adult base model.
  const id = files.has(key) ? key : assetId({ architecture: key, stage: 'adult', variant: 'base' })
  const item = files.get(id)
  if (!item) throw new Error(`No dragon for ${key}`)
  const bytes = readFileSync(item.file)
  const sha = createHash('sha256').update(bytes).digest('hex')
  const { entry, findings } = checkDragon(bytes, sha, item.report, architectures)
  const errors = findings.filter((f) => f.level === 'error')
  if (errors.length) throw new Error(`${id}: ${errors.map((e) => e.text).join(', ')}`)
  return {
    id,
    eyes: Object.hasOwn(eyes, sha) ? eyes[sha as keyof typeof eyes] : undefined,
    title: title[key] ?? id,
    walkSpeed: entry.walkSpeed,
    motions: entry.clips,
    glb: bytes.toString('base64'),
  }
})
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
