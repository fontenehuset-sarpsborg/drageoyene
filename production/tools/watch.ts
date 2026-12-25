/**
 * The weekly look outside. No AI, nothing installed, nothing changed.
 *     node tools/watch.ts            print the report
 *     node tools/watch.ts --issue    put it in the one update issue (GitHub Actions)
 * Only versions, fingerprints and dates are read. Never notes, titles or descriptions.
 */
import { execFileSync } from 'node:child_process'
import { globSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { type News, newer, report, strict } from '../src/knowledge/watch.ts'
import { loadSources, production, root } from './knowledge.ts'

const today = new Date().toISOString().slice(0, 10)
const news: News[] = []
/** What we use and this does not look at. Said out loud, so nobody believes it was checked. */
const unchecked: string[] = []
const { GITHUB_TOKEN: token, GITHUB_REPOSITORY: repository } = process.env

async function json(url: string, options: RequestInit = {}): Promise<unknown> {
  const r = await fetch(url, { ...options, signal: AbortSignal.timeout(20_000) })
  if (!r.ok) throw new Error(String(r.status))
  return r.json()
}
/** Tags and branches with their commits. A tag with a note points on to its commit with ^{}. */
function refs(repo: string, ...what: string[]): Map<string, string> {
  const out = execFileSync('git', ['ls-remote', `https://github.com/${repo}`, ...what], {
    encoding: 'utf8',
    timeout: 30_000,
    env: { ...process.env, GIT_TERMINAL_PROMPT: '0' },
  })
  const found = new Map<string, string>()
  for (const line of out.split('\n')) {
    const [sha, ref] = line.split('\t')
    if (strict.commit(sha) && ref) found.set(ref.replace(/\^\{\}$/, ''), sha ?? '')
  }
  return found
}
async function attempt(name: string, work: () => Promise<void> | void) {
  try {
    await work()
  } catch {
    news.push({ kind: 'unknown', name })
  }
}

// What we use, read from the files that lock it.
const packages = new Map<string, string>()
for (const file of [path.join(root, 'package.json'), path.join(production, 'package.json')]) {
  const p = JSON.parse(readFileSync(file, 'utf8')) as Record<string, Record<string, string> | undefined>
  for (const [name, v] of Object.entries({ ...p.dependencies, ...p.devDependencies })) packages.set(name, v)
}
const workflows = globSync('.github/workflows/*.yml', { cwd: root }).map((f) =>
  readFileSync(path.join(root, f), 'utf8'),
)
for (const m of workflows.join('\n').matchAll(/\bplaywright@([\d.]+)/g))
  packages.set('playwright', m[1] ?? '')
for (const [name, have] of [...packages].sort()) {
  // A test version is locked on purpose, and type packages follow the package they describe.
  if (!strict.version(have) || name.startsWith('@types/')) {
    unchecked.push(name)
    continue
  }
  await attempt(name, async () => {
    const doc = (await json(`https://registry.npmjs.org/${name}`)) as {
      'dist-tags': { latest: string }
      time: Record<string, string>
    }
    const now = strict.version(doc['dist-tags'].latest)
    if (!now) throw new Error('odd version')
    if (newer(now, have))
      news.push({ kind: 'version', name, have, now, released: strict.date(doc.time[now]) })
  })
}
const python = readFileSync(path.join(production, 'requirements-blender.txt'), 'utf8')
const blender = python.match(/^bpy==([\d.]+)/m)?.[1]
// They come with Blender, and are changed together with it.
for (const m of python.matchAll(/^([\w.-]+)==/gm)) if (m[1] !== 'bpy') unchecked.push(m[1] ?? '')
if (blender) {
  await attempt('bpy', async () => {
    const doc = (await json('https://pypi.org/pypi/bpy/json')) as {
      info: { version: string }
      urls: { upload_time: string }[]
    }
    const now = strict.version(doc.info.version)
    if (!now) throw new Error('odd version')
    if (newer(now, blender))
      news.push({
        kind: 'version',
        name: 'bpy',
        have: blender,
        now,
        released: strict.date(doc.urls[0]?.upload_time),
      })
  })
}
const actions = new Map<string, { sha: string; tag: string }>()
for (const w of workflows) {
  for (const m of w.matchAll(/uses: ([\w-]+\/[\w-]+)@([0-9a-f]{40}) # v([\d.]+)/g)) {
    actions.set(m[1] ?? '', { sha: m[2] ?? '', tag: m[3] ?? '' })
  }
}
for (const [name, { sha, tag }] of actions) {
  await attempt(name, () => {
    const tags = refs(name, 'refs/tags/v*')
    if (tags.get(`refs/tags/v${tag}`) !== sha) news.push({ kind: 'moved', name, tag: `v${tag}` })
    const latest = [...tags.keys()]
      .map((t) => strict.version(t.replace('refs/tags/v', '')))
      .filter((v) => v !== null && v.split('.').length === 3)
    const now = latest.reduce<string>((a, b) => (b && newer(b, a) ? b : a), tag)
    if (now !== tag) news.push({ kind: 'version', name, have: tag, now, released: null })
  })
}

// What is due for another look.
const { sources, searches } = loadSources()
for (const s of sources) {
  // Most projects change every week. That is only interesting when we were going to look anyway.
  if (!s.reviewAfter || s.reviewAfter > today) continue
  await attempt(s.name, () => {
    const repo =
      s.commit && s.url.startsWith('https://github.com/') ? s.url.slice('https://github.com/'.length) : null
    const now = repo ? refs(repo, 'HEAD').get('HEAD') : undefined
    if (repo && !now) throw new Error('no answer')
    news.push({ kind: 'due', name: s.name, since: s.read, changed: now ? now !== s.commit : null })
  })
}
const recent = new Date(Date.now() - 90 * 864e5).toISOString().slice(0, 10)
for (const s of searches) {
  await attempt(s.name, async () => {
    const q = encodeURIComponent(`${s.query} created:>${recent}`)
    const found = (await json(
      `https://api.github.com/search/repositories?per_page=1&q=${q}`,
      token ? { headers: { authorization: `Bearer ${token}` } } : {},
    )) as { total_count: number }
    const count = strict.count(found.total_count)
    if (count === null) throw new Error('odd count')
    if (count)
      news.push({
        kind: 'found',
        name: s.name,
        count,
        link: `https://github.com/search?type=repositories&s=stars&q=${q}`,
      })
  })
}

const body = report(news, today, unchecked)
console.log(body)
if (process.argv.includes('--issue')) {
  if (!token || !repository) throw new Error('Only GitHub Actions may write the issue')
  const api = `https://api.github.com/repos/${repository}/issues`
  const headers = {
    authorization: `Bearer ${token}`,
    accept: 'application/vnd.github+json',
    'content-type': 'application/json',
  }
  const label = 'oppdateringer'
  // Anyone can open an issue with our title, so only one written by the robot counts.
  const mine = (await json(
    `${api}?state=all&labels=${label}&creator=${encodeURIComponent('github-actions[bot]')}&per_page=1`,
    { headers },
  )) as { number: number; body: string | null; locked: boolean }[]
  const title = 'Ukens sjekk av verktøy og kilder'
  const old = mine[0]
  let issue = old
  if (!issue) {
    issue = (await json(api, {
      method: 'POST',
      headers,
      body: JSON.stringify({ title, body, labels: [label] }),
    })) as typeof old
  } else if ((issue.body ?? '').replace(/^Sjekket [\d-]+/, '') !== body.replace(/^Sjekket [\d-]+/, '')) {
    await json(`${api}/${issue.number}`, {
      method: 'PATCH',
      headers,
      body: JSON.stringify({ body, state: 'open' }),
    })
  }
  // Locked, so strangers cannot add text that an AI later reads. Tried every week until it holds.
  if (issue && !issue.locked) {
    const locked = await fetch(`${api}/${issue.number}/lock`, { method: 'PUT', headers, body: '{}' })
    if (!locked.ok) throw new Error('The issue could not be locked')
  }
}
// Silence must not look like good news.
if (news.some((n) => n.kind === 'unknown')) process.exitCode = 1
