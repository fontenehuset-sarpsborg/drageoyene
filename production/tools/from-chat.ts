// Read the owner's exact words from stdin. Never an approval, never a network write.
import { mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { workspace } from './inbox.ts'

const dir = workspace()
const key = process.argv[2] || ''
if (!dir || !/^[a-z0-9][a-z0-9-]{2,44}$/.test(key))
  throw Error('Angi privat kopi og en unik, kort oppdrags-ID.')
const text = readFileSync(0, 'utf8')
if (!text.trim() || text.length > 60000) throw Error('Sitatet må inneholde 1–60 000 tegn.')
const id = 'assignment-chat-' + key
const now = new Date().toISOString()
const record = {
  type: 'assignment',
  schema: 1,
  id,
  source: 'chat',
  state: 'queued',
  text,
  goal: text,
  assignee: null,
  attempts: [],
  version: null,
  priceLimit: 0,
  added: now,
  updated: now,
}
const folder = path.join(dir, 'assignment')
mkdirSync(folder, { recursive: true })
if (realpathSync(folder) !== folder) throw Error('Uventet plassering')
writeFileSync(path.join(folder, id + '.json'), JSON.stringify(record, null, 2) + '\n', {
  flag: 'wx',
  mode: 0o600,
})
console.log('workspace/assignment/' + id + '.json')
