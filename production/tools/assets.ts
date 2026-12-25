/**
 * Checks rigged dragons and adds them to the manifest.
 *     node tools/assets.ts <folder with .glb and .report.json> [--manifest data/assets.json]
 * Only the files it is given are read, so a change to one dragon never costs a
 * check of the whole library. Nothing is written when a dragon has an error.
 */
import { createHash } from 'node:crypto'
import { existsSync, globSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { validateBytes } from 'gltf-validator'
import { checkDragon, type RigReport } from '../src/assets/check.ts'
import { type AssetEntry, addAssets } from '../src/assets/manifest.ts'
import { architectures } from '../src/dragons/architectures.ts'

const [folder, flag, out] = process.argv.slice(2)
if (!folder) throw new Error('Give a folder')
const files = globSync(path.join(folder, '*.glb')).sort()
if (!files.length) throw new Error('No dragons found')
const made: Parameters<typeof addAssets>[1] = []
let failed = false
for (const file of files) {
  const name = path.basename(file, '.glb')
  const reportFile = path.join(folder, `${name}.report.json`)
  if (!existsSync(reportFile)) {
    failed = true
    console.log(`${name}:\n  error report: There is no report, so nobody knows where it came from`)
    continue
  }
  const bytes = readFileSync(file)
  const sha256 = createHash('sha256').update(bytes).digest('hex')
  const report = JSON.parse(readFileSync(reportFile, 'utf8')) as RigReport
  const { facts, findings, entry } = checkDragon(bytes, sha256, report, architectures)
  // The official check of the format itself, from Khronos.
  const official = await validateBytes(new Uint8Array(bytes), {
    ignoredIssues: ['NODE_SKINNED_MESH_NON_ROOT'],
  })
  for (const m of official.issues.messages) {
    if (m.severity < 2)
      findings.push({
        level: m.severity ? 'warning' : 'error',
        id: 'gltf',
        text: `${m.code} at ${m.pointer}`,
      })
  }
  failed ||= findings.some((f) => f.level === 'error')
  const size = `${facts.triangles} triangles, ${facts.joints} bones, ${(facts.bytes / 1e6).toFixed(2)} MB`
  console.log(`${name}: ${findings.length ? '' : 'ok, '}${size}`)
  for (const f of findings) console.log(`  ${f.level} ${f.id}: ${f.text}`)
  made.push(entry)
}
if (failed) process.exit(1)
if (flag === '--manifest' && out) {
  const have = existsSync(out) ? (JSON.parse(readFileSync(out, 'utf8')).assets as AssetEntry[]) : []
  writeFileSync(out, `${JSON.stringify({ version: 1, assets: addAssets(have, made) }, null, 2)}\n`)
}
