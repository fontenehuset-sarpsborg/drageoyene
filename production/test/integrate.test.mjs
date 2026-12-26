import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { validReview } from '../../docs/development-center/production/review.mjs'
import { eligible, integrate, ready } from '../tools/integrate.mjs'

const repo = 'example/game'
const sha = 'f'.repeat(40),
  base = 'b'.repeat(40)
const source = { full_name: repo }
const pr = {
  number: 22,
  state: 'open',
  draft: false,
  user: { login: 'maker' },
  author_association: 'OWNER',
  base: { ref: 'main', repo: source, sha: base },
  head: { ref: 'codex/test', repo: source, sha },
  body: `Reviewed\n<!-- ai-reviewed:${sha} -->`,
  mergeable: true,
  mergeable_state: 'clean',
  changed_files: 1,
}
const approved = {
  user: { login: 'checker' },
  state: 'APPROVED',
  commit_id: sha,
  author_association: 'MEMBER',
}
const files = [{ filename: 'production/NOW.md' }]
const run = {
  path: '.github/workflows/production.yml',
  event: 'pull_request',
  head_sha: sha,
  head_branch: pr.head.ref,
  head_repository: source,
  pull_requests: [{ number: 22 }],
  status: 'completed',
  conclusion: 'success',
}
const portal = { ...run, path: '.github/workflows/devcenter.yml' }
test('review metadata in the published register matches its file and version', () => {
  const { assets } = JSON.parse(readFileSync(new URL('../data/assets.json', import.meta.url), 'utf8'))
  for (const m of assets) if (Object.hasOwn(m, 'review')) assert.ok(validReview(m), m.id)
})
test('only an opted-in trusted change of exactly this revision qualifies', () => {
  assert.ok(eligible(pr, repo))
  for (const props of [
    { draft: true },
    { author_association: 'NONE' },
    { state: 'closed' },
    { body: '' },
    { body: `${pr.body}\n${pr.body}` },
    { head: { ...pr.head, repo: { full_name: 'fork/game' } } },
    { head: { ...pr.head, sha: base } },
    { base: { ...pr.base, ref: 'dev' } },
  ])
    assert.equal(eligible({ ...pr, ...props }, repo), false)
})
test('approval must be independent, trusted and current. Changes requested block', () => {
  for (const reviews of [
    [],
    [{ ...approved, user: pr.user }],
    [{ ...approved, commit_id: base }],
    [{ ...approved, author_association: 'NONE' }],
    [approved, { ...approved, state: 'CHANGES_REQUESTED' }],
    [approved, { user: { login: 'other' }, state: 'CHANGES_REQUESTED' }],
  ])
    assert.equal(ready(pr, repo, files, [run], reviews), false)
  assert.ok(ready(pr, repo, files, [run], [approved]))
})
test('workflow and vision changes, game paths and renamed private files stay out', () => {
  for (const f of [
    { filename: '.github/workflows/production.yml' },
    { filename: 'production/docs/GAME_VISION.md' },
    { filename: 'production/tools/integrate.mjs' },
    { filename: 'docs/index.html' },
    { filename: 'production/data/private/list.json' },
    { filename: 'production/docs/note.md', previous_filename: 'src/game.ts' },
  ])
    assert.equal(ready(pr, repo, [f], [run, portal], [approved]), false)
  assert.equal(ready({ ...pr, changed_files: 2 }, repo, files, [run], [approved]), false)
})
test('matching CI only, with portal checks on registry updates', () => {
  for (const extra of [
    { head_sha: base },
    { status: 'queued' },
    { conclusion: 'failure' },
    { head_repository: { full_name: 'fork/game' } },
    { pull_requests: [{ number: 21 }] },
  ])
    assert.equal(ready(pr, repo, files, [{ ...run, ...extra }], [approved]), false)
  for (const filename of [
    'production/data/assets.json',
    'production/data/eyelids.json',
    'production/apps/playground/blink.ts',
    'production/apps/playground/face.ts',
    'production/apps/playground/expressive-eyes.ts',
    'production/apps/playground/flight.ts',
    'production/apps/playground/smile.ts',
  ]) {
    const registry = [{ filename }]
    assert.equal(ready(pr, repo, registry, [run], [approved]), false)
    assert.ok(ready(pr, repo, registry, [run, portal], [approved]))
  }
  assert.equal(ready(pr, repo, files, [run, { ...portal, conclusion: 'cancelled' }], [approved]), false)
})
async function simulate(event, last = pr, status = 'ahead') {
  let read = 0
  const writes = []
  const outcome = await integrate(repo, event, async (path, body) => {
    if (body) {
      writes.push([path, body])
      return { merged: true }
    }
    if (path.startsWith('/pulls?')) return [pr]
    if (path === '/pulls/22') return read++ === 0 ? pr : last
    if (path.includes('/files?')) return files
    if (path.includes('/reviews?')) return [approved]
    if (path.startsWith('/actions/')) return { total_count: 1, workflow_runs: [run] }
    if (path.startsWith('/compare/')) return { status }
    throw Error(path)
  })
  return { outcome, writes }
}
test('either event merges once with a pinned head only after a second read', async () => {
  for (const event of [{ pull_request: pr }, { workflow_run: run }]) {
    assert.deepEqual(await simulate(event), {
      outcome: true,
      writes: [['/pulls/22/merge', { sha, merge_method: 'merge' }]],
    })
    for (const last of [
      { ...pr, head: { ...pr.head, sha: base } },
      { ...pr, body: '' },
      { ...pr, mergeable_state: 'blocked' },
      { ...pr, base: { ...pr.base, sha } },
    ])
      assert.deepEqual(await simulate(event, last), { outcome: false, writes: [] })
    assert.deepEqual(await simulate(event, pr, 'diverged'), { outcome: false, writes: [] })
  }
})
