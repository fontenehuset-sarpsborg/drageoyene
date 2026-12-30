// One new file per acknowledgement or answer. The owner's file is read only.
import { randomUUID } from 'node:crypto'
import { mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { answers, records, workspace } from './inbox.ts'

const dir = workspace()
const [by, thought, sourceUpdated, state = 'read', ...args] = process.argv.slice(2)
if (!dir || !by || !['ChatGPT', 'Claude', 'Codex'].includes(by) || !thought || !sourceUpdated)
  throw Error('Bruk reply.ts Claude id updated [read|review|question|ready] fra den private kopien.')

const answer = state === 'review' || state === 'question'
const take = answer ? readFileSync(0, 'utf8') : ''
if (answer && (!take.trim() || take.length > 4000)) throw Error('Svaret må inneholde 1–4000 tegn.')
if (answer && (args.length > 40 || args.some((t) => !/^gameplay(?:\/[a-z0-9-]{1,60}){0,6}$/.test(t))))
  throw Error('Ugyldige emnestier.')
if (!answer && !(state === 'read' && !args.length) && !(state === 'ready' && args.length === 1))
  throw Error('Bruk read, review, question eller ready med én versjons-ID.')

// Read the source after stdin. An edit while the agent writes must be noticed.
const original = answers(dir).find((r) => r.id === thought && r.updated === sourceUpdated)
if (!original) throw Error('Svaret er endret eller borte. Les på nytt.')
if (state !== 'read' && (original.type !== 'thought' || original.state !== 'queued'))
  throw Error('Bare notater i køen kan få svar.')

function modelHash(v: Record<string, unknown> | undefined) {
  if (v?.lab !== 'assets' || v.kind === 'turnaround' || !Array.isArray(v.files)) return
  const hash = v.files.find((f) => f?.role === 'model')?.hash
  return typeof hash === 'string' && /^[a-f0-9]{64}$/.test(hash) ? hash : undefined
}

if (state === 'ready') {
  const versions = records(dir, 'version')
  const before = versions.find((v) => v.id === original.version)
  const next = versions.find((v) => v.id === args[0])
  const hash = modelHash(next)
  if (
    !original.asset ||
    !before ||
    !next ||
    before.asset !== original.asset ||
    next.asset !== original.asset ||
    !hash ||
    !original.sha256 ||
    original.sha256 !== modelHash(before) ||
    hash === original.sha256 ||
    !(Date.parse(String(next.added)) > Date.parse(sourceUpdated))
  )
    throw Error('Fant ingen ny versjon av samme modell. Sjekk kortet og versjons-ID-en.')
}

const id = 'reply-' + randomUUID()
const at = new Date().toISOString()
const receipt = {
  schema: 1,
  type: 'reply',
  id,
  thought,
  sourceUpdated,
  by,
  state,
  ...(answer ? { take } : {}),
  ...(answer && args.length ? { topics: [...new Set(args)] } : {}),
  ...(state === 'ready' ? { version: args[0] } : {}),
  added: at,
  updated: at,
}
const folder = path.join(dir, 'reply')
mkdirSync(folder, { recursive: true })
if (realpathSync(folder) !== folder) throw Error('Uventet plassering')
writeFileSync(path.join(folder, id + '.json'), JSON.stringify(receipt, null, 2) + '\n', {
  flag: 'wx',
  mode: 0o600,
})
console.log('workspace/reply/' + id + '.json')
