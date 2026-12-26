// Register one independent review of an existing draft. No private file or
// owner decision is written. The GLB and its .report.json stay together.
//     npm run review -- <review.json> <model.glb> [--manifest data/assets.json]
import { createHash } from 'node:crypto'
import { readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { isDeepStrictEqual } from 'node:util'
import { validReview } from '../../docs/development-center/production/review.mjs'
import { checkDragon } from '../src/assets/check.ts'
import { assetId } from '../src/assets/manifest.ts'
import { architectures } from '../src/dragons/architectures.ts'
import { checkFormat } from './format.ts'

const [input, file, flag, out, ...extra] = process.argv.slice(2)
if (
  !input ||
  !file?.endsWith('.glb') ||
  (flag !== undefined && (flag !== '--manifest' || !out)) ||
  extra.length
)
  throw new Error('Usage: npm run review -- <review.json> <model.glb> [--manifest data/assets.json]')

const target = out ?? 'data/assets.json'
const before = readFileSync(target, 'utf8')
const manifest = JSON.parse(before)
if (manifest.version !== 1 || !Array.isArray(manifest.assets)) throw new Error('Unknown manifest')
const review = JSON.parse(readFileSync(input, 'utf8'))
const matches = manifest.assets.filter((m) => review?.key === `${m.id}@${m.version}`)
const model = matches[0]
if (matches.length !== 1 || model.status !== 'draft' || Object.hasOwn(model, 'review'))
  throw new Error('Expected exactly one unreviewed draft. Previous decisions cannot be replaced.')
if (!validReview({ ...model, review })) throw new Error('Invalid review or file identity')

const bytes = readFileSync(file)
const hash = createHash('sha256').update(bytes).digest('hex')
const report = JSON.parse(readFileSync(file.replace(/\.glb$/, '.report.json'), 'utf8'))
if (hash !== review.sha256 || hash !== report.file.sha256 || assetId(report) !== model.id)
  throw new Error('The review, model and rig report must describe the same file')
const { entry, findings } = checkDragon(bytes, hash, report, architectures)
const errors = [...findings, ...(await checkFormat(bytes))].filter((f) => f.level === 'error')
if (errors.length) throw new Error(`Technical check failed: ${errors.map((f) => f.id).join(', ')}`)
for (const [field, value] of Object.entries(entry)) {
  // Origin and licensing are maintained independently from the exported geometry.
  if (field !== 'origin' && field !== 'licence' && !isDeepStrictEqual(model[field], value))
    throw new Error(`Manifest differs from the checked model: ${field}`)
}
model.review = review
// One writer at a time. Recheck after acquiring the exclusive staging file.
const temp = `${target}.review.tmp`
writeFileSync(temp, `${JSON.stringify(manifest, null, 2)}\n`, { flag: 'wx' })
try {
  if (readFileSync(target, 'utf8') !== before)
    throw new Error('Manifest changed during the check. Try again.')
  renameSync(temp, target)
} catch (error) {
  rmSync(temp, { force: true })
  throw error
}
console.log(`${review.key} ${review.status} by ${review.reviewer}`)
