import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { matchesGlob } from 'node:path'
import { portalMatrix } from './ci-routing.mjs'

// Read the workflow's actual, single-quoted lists. All globs here use only * and **.
const workflow = name => readFileSync(new URL('../.github/workflows/' + name + '.yml', import.meta.url), 'utf8')
const paths = text => [...text.matchAll(/^      - '([^']+)'$/gm)].map(match => match[1])
const ignored = paths(workflow('studio-qa').split('  pull_request:')[0])
const watched = paths(workflow('devcenter').split('  workflow_dispatch:')[0])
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
  for (const file of files) assert.ok(matches(file, watched), file)
  assert.deepEqual(portalMatrix(files), [])
})

test('a manifest triggers review data checks while rig or handover edits stay on the fast path', () => {
  for (const file of ['production/data/assets.json', 'production/data/architectures.json',
    'production/apps/playground/blink.ts',
    'production/apps/playground/face.ts', 'production/apps/playground/expressive-eyes.ts', 'production/apps/playground/smile.ts', 'production/data/eyelids.json']) {
    assert.ok(matches(file, watched), file)
    assert.deepEqual(portalMatrix([file]), [])
  }
  assert.match(workflow('devcenter'), /node --test .*qa\/production-review\.test\.mjs/)
  for (const file of ['production/NOW.md', 'production/data/rigs/classic.json']) {
    assert.equal(matches(file, watched), false)
  }
})

test('a changed review selects just Chromium, plus both office checks for a mixed change', () => {
  const files = ['qa/production-review.test.mjs', 'qa/production-review-mobile.cjs', 'docs/development-center/production/home.mjs']
  for (const file of files) {
    assert.ok(matches(file, watched), file)
    assert.deepEqual(portalMatrix([file]), [{ browser: 'chromium', flow: 'production-review-mobile' }])
  }
  assert.equal(portalMatrix([...files, 'docs/development-center/office/page.mjs']).length, 3)
})

test('pipeline changes cover model import, sharing and the new review', () => {
  const jobs = portalMatrix(['docs/development-center/pipeline/pages.mjs'])
  assert.deepEqual(jobs.map(job => job.flow), ['production-review-mobile', 'asset-pipeline-mobile',
    'asset-pipeline-mobile', 'tripo-mobile', 'tripo-mobile'])
})

test('shared code covers both engines, and the manual run adds the long layout sweep', () => {
  const jobs = portalMatrix(['docs/development-center/app.mjs', 'qa/office-mobile.cjs'])
  for (const name of ['functions-lab-mobile', 'asset-pipeline-mobile', 'office-mobile', 'tripo-mobile', 'inspiration-scale']) {
    assert.deepEqual(jobs.filter(job => job.flow === name).map(job => job.browser), ['chromium', 'webkit'])
  }
  assert.deepEqual(jobs.filter(job=>job.flow==='dev-studio-live-mobile').map(job=>job.browser),['chromium'])
  assert.equal(jobs.length, 12)
  assert.equal(portalMatrix(null).length, 13)
})
