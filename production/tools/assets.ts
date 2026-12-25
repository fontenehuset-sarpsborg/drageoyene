/**
 * Checks rigged dragons and prints manifest entries.
 *     node tools/assets.ts <folder with .glb and .report.json> [--manifest out.json]
 * Only the files it is given are read, so a change to one dragon never costs a
 * check of the whole library.
 */
import { createHash } from 'node:crypto'
import { globSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { readGlb } from '../src/assets/glb.ts'
import type { AssetEntry } from '../src/assets/manifest.ts'
import { validateDragon } from '../src/assets/validate.ts'
import { architectures } from '../src/dragons/architectures.ts'
import { families } from '../src/dragons/families.ts'

const [folder, flag, out] = process.argv.slice(2)
if (!folder) throw new Error('Give a folder')
const entries: AssetEntry[] = []
let failed = false
for (const reportFile of globSync(path.join(folder, '*.report.json')).sort()) {
  const report = JSON.parse(readFileSync(reportFile, 'utf8'))
  const bytes = readFileSync(path.join(folder, path.basename(report.file.name)))
  const sha256 = createHash('sha256').update(bytes).digest('hex')
  const facts = readGlb(bytes)
  const known = architectures.find((a) => a.id === report.architecture)
  const family = families[known?.family ?? '']
  if (!known || !family) throw new Error(`Unknown architecture ${report.architecture}`)
  const findings = validateDragon(facts, family)
  if (sha256 !== report.file.sha256) {
    findings.push({ level: 'error', id: 'hash', text: 'The file is not the one the report describes' })
  }
  if (report.weights.open_edges > 0) {
    findings.push({
      level: 'error',
      id: 'open',
      text: `The surface has a hole (${report.weights.open_edges} open edges)`,
    })
  }
  if (report.weights.points_without_bone > 0) {
    findings.push({ level: 'error', id: 'loose', text: 'Some points follow no bone' })
  }
  failed ||= findings.some((f) => f.level === 'error')
  const size = `${facts.triangles} triangles, ${facts.joints} bones, ${(facts.bytes / 1e6).toFixed(2)} MB`
  console.log(`${known.id}: ${findings.length ? '' : 'ok, '}${size}`)
  for (const f of findings) console.log(`  ${f.level} ${f.id}: ${f.text}`)
  entries.push({
    id: `${known.id}-base`,
    version: 1,
    architecture: known.id,
    family: family.id,
    file: { sha256, bytes: facts.bytes },
    source: report.source,
    origin: 'Tripo, from our own reference pictures',
    licence: 'To be confirmed with the terms of the owner’s Tripo plan',
    status: 'draft',
    triangles: facts.triangles,
    walkSpeed: report.walkSpeed,
    clips: Object.entries(
      report.clips as Record<string, { seconds: number; loop: boolean; hitAt?: number }>,
    ).map(([name, c]) => ({
      name,
      seconds: c.seconds,
      loop: c.loop,
      ...(c.hitAt ? { hitAt: c.hitAt } : {}),
    })),
  })
}
if (!entries.length) throw new Error('No reports found')
if (flag === '--manifest' && out)
  writeFileSync(out, `${JSON.stringify({ version: 1, assets: entries }, null, 2)}\n`)
if (failed) process.exit(1)
