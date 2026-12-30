// Explicit acknowledgement after reading an exact file in the private checkout.
import { randomUUID } from 'node:crypto'
import { mkdirSync, realpathSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { answers, workspace } from './inbox.ts'

const dir = workspace()
const [by, thought, sourceUpdated] = process.argv.slice(2)
if (!dir || !by || !['ChatGPT', 'Claude', 'Codex'].includes(by) || !thought || !sourceUpdated)
  throw Error('Bruk reply.ts Claude id updated fra den private kopien.')
const original = answers(dir).find((r) => r.id === thought && r.updated === sourceUpdated)
if (!original) throw Error('Svaret er endret eller borte. Les på nytt.')
const id = 'reply-' + randomUUID()
const at = new Date().toISOString()
const receipt = {
  schema: 1,
  type: 'reply',
  id,
  thought,
  sourceUpdated,
  by,
  state: 'read',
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
