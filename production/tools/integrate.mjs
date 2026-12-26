// Runs ONLY from a trusted revision of main. No PR code, actions, caches or artifacts are read.
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

const digest = (value) => typeof value === 'string' && /^[0-9a-f]{40}$/.test(value)
const branch = (value) => /^(codex|claude)\/[a-zA-Z0-9._/-]+$/.test(value)
const local = (path) =>
  /^(production\/(data|docs|apps|src|test|tools|knowledge)\/|production\/NOW\.md$|(docs|studio)\/development-center\/|src\/devcenter\/|qa\/(production-review|development-center|asset-pipeline|tripo|office|functions-lab|inspiration-scale|pipeline|ci-routing|portal-stage)[.-])/.test(
    path,
  )
const allowed = (path) =>
  typeof path === 'string' &&
  local(path) &&
  !/(?:^|\/)(?:AGENTS|CLAUDE|GAME_VISION|AUTOMATION|INFRASTRUCTURE|DECISIONS)\.md$/i.test(path) &&
  !/(^|\/)\.|(^|\/)(?:private|secrets?|credentials|integrate\.mjs)(?:\/|\.|$)/i.test(path) &&
  /\.(?:ts|mjs|cjs|html|css|md|json|py)$/.test(path)

export function eligible(pr, repo) {
  if (
    !pr?.user?.login ||
    !Number.isSafeInteger(pr.number) ||
    pr.state !== 'open' ||
    pr.draft !== false ||
    pr.base?.ref !== 'main' ||
    pr.base.repo?.full_name !== repo ||
    pr.head?.repo?.full_name !== repo ||
    !branch(pr.head.ref) ||
    !digest(pr.head.sha) ||
    !digest(pr.base.sha) ||
    !['OWNER', 'MEMBER', 'COLLABORATOR'].includes(pr.author_association)
  )
    return false
  const lines = String(pr.body ?? '')
    .split(/\r?\n/)
    .filter((l) => l.startsWith('<!-- ai-reviewed:'))
  return lines.length === 1 && lines[0] === `<!-- ai-reviewed:${pr.head.sha} -->`
}

export function ready(pr, repo, files, runs, reviews) {
  if (!eligible(pr, repo) || pr.mergeable !== true || pr.mergeable_state !== 'clean') return false
  if (
    !files.length ||
    files.length !== pr.changed_files ||
    files.length > 100 ||
    reviews.length >= 100 ||
    runs.length >= 100
  )
    return false
  // Unknown paths, especially workflows, the frozen game and saved data, need agent inspection.
  if (files.some((f) => !allowed(f.filename) || (f.previous_filename && !allowed(f.previous_filename))))
    return false
  const latest = new Map()
  for (const r of reviews) {
    if (r.state === 'CHANGES_REQUESTED' || r.state === 'APPROVED') latest.set(r.user.login, r)
  }
  const opinions = [...latest.values()]
  if (opinions.some((r) => r.state === 'CHANGES_REQUESTED')) return false
  // The marker opts in. It is never proof of independent review.
  if (
    !opinions.some(
      (r) =>
        r.state === 'APPROVED' &&
        r.commit_id === pr.head.sha &&
        r.user.login.toLowerCase() !== pr.user.login.toLowerCase() &&
        ['OWNER', 'MEMBER', 'COLLABORATOR'].includes(r.author_association),
    )
  )
    return false
  const expected = new Set(['.github/workflows/production.yml'])
  if (
    files.some((f) =>
      [f.filename, f.previous_filename].some(
        (p) =>
          p &&
          (!p.startsWith('production/') ||
            /^production\/(?:data\/(assets|architectures|eyelids)\.json|apps\/playground\/(?:blink|face|expressive-eyes|flight|smile)\.ts)$/.test(
              p,
            )),
      ),
    )
  )
    expected.add('.github/workflows/devcenter.yml')
  for (const run of runs) {
    if (run.event !== 'pull_request' || run.head_sha !== pr.head.sha || run.head_branch !== pr.head.ref)
      continue
    if (run.head_repository?.full_name !== repo || !run.pull_requests?.some((p) => p.number === pr.number))
      return false
    if (run.status !== 'completed' || run.conclusion !== 'success') return false
    expected.delete(run.path)
  }
  return expected.size === 0
}

// Execute an atomic merge only for the reviewed head. GitHub still enforces branch rules.
export async function integrate(repo, event, request) {
  const run = event.workflow_run
  let number = event.pull_request?.number
  if (run) {
    if (
      run.event !== 'pull_request' ||
      run.conclusion !== 'success' ||
      run.head_repository?.full_name !== repo ||
      !branch(run.head_branch)
    )
      return false
    const head = encodeURIComponent(`${repo.split('/')[0]}:${run.head_branch}`)
    const prs = await request(`/pulls?state=open&base=main&head=${head}`)
    if (prs.length !== 1 || prs[0].head.sha !== run.head_sha) return false
    number = prs[0].number
  }
  if (!Number.isSafeInteger(number) || number <= 0) return false
  const path = `/pulls/${number}`
  const pr = await request(path)
  if (!eligible(pr, repo) || (run && run.head_sha !== pr.head.sha)) return false
  const sha = pr.head.sha
  const [files, checks, reviews, compare] = await Promise.all([
    request(`${path}/files?per_page=100`),
    request(`/actions/runs?event=pull_request&head_sha=${sha}&per_page=100`),
    request(`${path}/reviews?per_page=100`),
    request(`/compare/${pr.base.sha}...${sha}?per_page=1`),
  ])
  if (compare.status !== 'ahead' || checks.total_count !== checks.workflow_runs.length) return false
  const now = await request(path)
  if (
    now.head?.sha !== sha ||
    now.base?.sha !== pr.base.sha ||
    !ready(now, repo, files, checks.workflow_runs, reviews)
  )
    return false
  const result = await request(`${path}/merge`, { sha, merge_method: 'merge' })
  if (!result.merged) throw Error('GitHub did not merge the reviewed commit')
  console.log('Merged reviewed PR', number, sha)
  return true
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { GITHUB_REPOSITORY: repo, GITHUB_EVENT_PATH: event, GH_TOKEN: token } = process.env
  if (!repo || !event || !token) throw Error('Run inside GitHub Actions')
  const request = async (path, body) => {
    const r = await fetch(`https://api.github.com/repos/${repo}${path}`, {
      method: body ? 'PUT' : 'GET',
      redirect: 'error',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'Content-Type': 'application/json',
      },
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(15000),
    })
    if (!r.ok) throw Error(`GitHub returned ${r.status}`)
    return r.json()
  }
  if (!(await integrate(repo, JSON.parse(readFileSync(event, 'utf8')), request)))
    console.log('No eligible reviewed change to merge.')
}
