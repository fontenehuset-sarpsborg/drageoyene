// Keep the browser matrix small. The workflow always checks the generated files first.
import { execFileSync } from 'node:child_process'
import { matchesGlob } from 'node:path'
import { fileURLToPath } from 'node:url'

const review = 'production-review-mobile'
// Two devices sharing results, the model cache, and whether Studio tells the truth
// about it. Fast, so one browser is enough.
const sync = 'phone-sync-mobile'
const overview = 'development-center-mobile'
const both = ['functions-lab-mobile', 'asset-pipeline-mobile', 'tripo-mobile', 'office-mobile', 'inspiration-scale', 'dev-studio-live-mobile']
const designs = ['model-plan-mobile', 'edition-pictures-mobile']
const shared = [review, sync, ...both, ...designs, 'creator-studio-mobile', 'studio-offline-mobile', 'studio-github-app-mobile']
const full = [...shared, overview]

// These run inside another flow, so a change to one of them must start that flow.
const inside = {
  'qa/studio-trust-mobile.cjs': sync, 'studio/development-center/smart-sync-mobile.cjs': sync,
  'qa/studio-flow-mobile.cjs': 'dev-studio-live-mobile', 'qa/thoughts-mobile.cjs': 'dev-studio-live-mobile',
}

// First match per file. A change to several areas gets the union, never just the first area.
const rules = [
  [['supabase/functions/studio-device/**'], ['studio-github-app-mobile']],
  [['docs/development-center/ai/**', 'docs/development-center/docs.json', 'docs/development-center/data.json'], []],
  [['qa/production-review.test.mjs', 'docs/development-center/production/**'], [review]],
  [['docs/development-center/office/**', 'src/devcenter/office.ts'], ['office-mobile']],
  [['docs/development-center/pipeline/**'], [review, sync, 'asset-pipeline-mobile', 'tripo-mobile', ...designs]],
  [['development-center/**', 'docs/development-center/**', 'src/devcenter/**', 'studio/development-center/**',
    'src/lab/arena/**', 'docs/lab/arena/**', 'qa/portal-stage.cjs', 'qa/ci-routing.mjs', 'qa/portal-tests.mjs',
    'package*.json', '.github/workflows/devcenter.yml'], shared],
]

export function portalMatrix(files) {
  // Manual run without a base also does the long Chromium layout sweep.
  const flows = new Set(files ? [] : full)
  for (const file of files ?? []) {
    const script = full.find(flow => file === 'qa/' + flow + '.cjs')
    if (script) flows.add(script)
    if (inside[file]) flows.add(inside[file])
    const rule = rules.find(([patterns]) => patterns.some(pattern => matchesGlob(file, pattern)))
    for (const flow of rule?.[1] ?? []) flows.add(flow)
  }
  return [...flows].flatMap(flow => (both.includes(flow) ? ['chromium', 'webkit'] : ['chromium'])
    .map(browser => ({ browser, flow })))
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const base = process.argv[2]
  // In a pull request HEAD is the proposed merge. See both sides of renamed files.
  const files = base ? execFileSync('git', ['diff', '--name-only', '--no-renames', '-z', base, 'HEAD', '--'],
    { encoding: 'utf8' }).split('\0').filter(Boolean) : null
  console.log('matrix=' + JSON.stringify(portalMatrix(files)))
}
