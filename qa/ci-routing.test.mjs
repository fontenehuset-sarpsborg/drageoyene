import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { matchesGlob } from 'node:path'
import { portalMatrix } from './ci-routing.mjs'
import { portalTests, aboutPortal } from './portal-tests.mjs'

// Read the workflow's actual, single-quoted lists. All globs here use only * and **.
const workflow = name => readFileSync(new URL('../.github/workflows/' + name + '.yml', import.meta.url), 'utf8')
const paths = text => [...text.matchAll(/^      - '([^']+)'$/gm)].map(match => match[1])
const ignored = paths(workflow('studio-qa').split('  pull_request:')[0])
const matches = (file, patterns) => patterns.some(pattern => matchesGlob(file, pattern))
const game = files => files.some(file => !matches(file, ignored))

test('portal, production and notes alone do not start the game suite on either event', () => {
  assert.match(workflow('studio-qa'), /paths-ignore: &standalone[\s\S]+pull_request:\s+paths-ignore: \*standalone/)
  assert.equal(game(['.agents/skills/foo/SKILL.md', 'AGENTS.md', 'design/ART-DIRECTION.md',
    'docs/development-center/app.mjs', 'src/devcenter/files.ts', 'studio/development-center/build.mjs',
    'production/data/assets.json', 'qa/production-review-mobile.cjs', 'production/NOW.md']), false)
})

test('mixed, new and shared game paths still start the game suite', () => {
  for (const file of ['docs/game.mjs', 'src/island.ts', 'docs/lab/arena/rules.mjs', 'package-lock.json',
    'qa/combat-mobile.cjs', 'supabase/functions/duel/game.mjs', 'new-mode/code.ts']) {
    assert.ok(game(['production/NOW.md', file]), file)
  }
})

test('the portal checks stale notes without launching browsers', () => {
  const files = ['AGENTS.md', 'design/APPROVALS.md', 'docs/development-center/data.json', 'docs/development-center/docs.json']
  assert.deepEqual(portalMatrix(files), [])
})

test('the quick check runs on every pull request, so no source of the portal can be missed', () => {
  // 60 of the files that end up in the portal were outside the old path list.
  assert.match(workflow('devcenter'), /on:\n  pull_request:\n  workflow_dispatch:/)
  assert.match(workflow('devcenter'), /- run: npm run devcenter:check/)
  for (const file of ['production/data/assets.json', 'production/data/architectures.json', 'production/apps/playground/blink.ts',
    'production/apps/playground/duel.ts', 'production/apps/creator-bridge/entry.mjs', 'production/NOW.md', 'production/data/rigs/classic.json']) {
    assert.deepEqual(portalMatrix([file]), [], file)
  }
})

test('every fast portal test and every portal browser test belongs to the workflow', () => {
  const scripts = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).scripts
  assert.match(scripts['devcenter:check'], /creator-bridge\/build\.mjs --check .*qa\/portal-tests\.mjs/)
  const fast = portalTests()
  for (const file of ['qa/phone-results.test.mjs', 'qa/automatic-sync.test.mjs', 'qa/push.test.mjs', 'qa/pipeline.test.mjs',
    'qa/thought-sync.test.mjs', 'studio/development-center/smart-sync.test.mjs']) assert.ok(fast.includes(file), file)
  const flows = portalMatrix(null).map(job => job.flow), text = workflow('devcenter')
  for (const folder of ['qa', 'studio/development-center']) {
    const from = new URL('../' + folder + '/', import.meta.url)
    for (const name of readdirSync(from).filter(name => name.endsWith('-mobile.cjs'))) {
      if (!aboutPortal(readFileSync(new URL(name, from), 'utf8'))) continue
      assert.ok(flows.includes(name.slice(0, -4)) || text.includes(folder + '/' + name), folder + '/' + name + ' is in no workflow')
    }
  }
})

test('a changed review selects just Chromium, plus both office checks for a mixed change', () => {
  const files = ['qa/production-review.test.mjs', 'qa/production-review-mobile.cjs', 'docs/development-center/production/home.mjs']
  for (const file of files) {
    assert.deepEqual(portalMatrix([file]), [{ browser: 'chromium', flow: 'production-review-mobile' }])
  }
  assert.equal(portalMatrix([...files, 'docs/development-center/office/page.mjs']).length, 3)
})

test('pipeline changes cover model import, sharing and the new review', () => {
  const jobs = portalMatrix(['docs/development-center/pipeline/pages.mjs'])
  assert.deepEqual(jobs.map(job => job.flow), ['production-review-mobile', 'phone-sync-mobile', 'asset-pipeline-mobile',
    'asset-pipeline-mobile', 'tripo-mobile', 'tripo-mobile', 'model-plan-mobile', 'edition-pictures-mobile'])
})

test('a browser test that runs inside another flow still runs when only it has changed', () => {
  const nested = [...workflow('devcenter').matchAll(/node ((?:qa|studio)\/[\w/-]+-mobile\.cjs)/g)].map(m => m[1])
  assert.ok(nested.length >= 4)
  for (const file of nested) assert.ok(portalMatrix([file]).length, file)
})

test('shared code covers both engines, and the manual run adds the long layout sweep', () => {
  const jobs = portalMatrix(['docs/development-center/app.mjs', 'qa/office-mobile.cjs'])
  for (const name of ['functions-lab-mobile', 'asset-pipeline-mobile', 'office-mobile', 'tripo-mobile', 'inspiration-scale', 'dev-studio-live-mobile']) {
    assert.deepEqual(jobs.filter(job => job.flow === name).map(job => job.browser), ['chromium', 'webkit'])
  }
  assert.ok(jobs.some(job=>job.flow==='studio-github-app-mobile'&&job.browser==='chromium'))
  assert.deepEqual(portalMatrix(['supabase/functions/studio-device/device.mjs']),[{flow:'studio-github-app-mobile',browser:'chromium'}])
  assert.equal(jobs.length, 19)
  assert.equal(portalMatrix(null).length, 20)
})
