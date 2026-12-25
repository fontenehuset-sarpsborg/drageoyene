/**
 * npm run skills               show our skills
 * npm run skills -- --write    after a change: update the table in AGENTS.md and the list the portal shows
 * npm run skills -- --check    fail when something is stale, broken or unsafe
 */
import { globSync, lstatSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { scan, startsSomething } from '../src/knowledge/scan.ts'
import { fillTable } from '../src/knowledge/skills.ts'
import { brokenLinks, loadLessons, loadSkills, loadSources, production, root } from './knowledge.ts'

const mode = process.argv[2]
const skills = loadSkills()
const lessons = loadLessons()
const { sources } = loadSources()
const agents = path.join(root, 'AGENTS.md')
const view = path.join(production, 'knowledge/index.json')
const table = fillTable(readFileSync(agents, 'utf8'), skills)
const index = `${JSON.stringify({ note: 'Made by npm run skills. The portal reads this.', skills: skills.map(({ triggers, docs, ...s }) => s) }, null, 2)}\n`

if (mode === '--write') {
  writeFileSync(agents, table)
  writeFileSync(view, index)
}
if (mode === '--check') {
  const wrong: string[] = []
  if (readFileSync(agents, 'utf8') !== table || readFileSync(view, 'utf8') !== index) {
    wrong.push('The skill table is stale. Run npm run skills -- --write')
  }
  for (const n of brokenLinks(skills.map((s) => s.name)))
    wrong.push(`.claude/skills/${n} is not a link to .agents/skills`)
  for (const s of skills) {
    for (const d of s.docs)
      if (!globSync(d, { cwd: production }).length) wrong.push(`${s.name} points to ${d}, which is gone`)
  }
  for (const l of lessons) {
    if (
      l.lives &&
      !skills.some((s) => s.name === l.lives) &&
      !globSync(l.lives, { cwd: production }).length
    ) {
      wrong.push(`Lesson ${l.id} points to ${l.lives}, which is gone`)
    }
  }
  for (const s of sources) {
    if (s.verdict === 'learn' && !s.took) wrong.push(`${s.name} is marked learn, but not what we took`)
    if (s.commit && !/^[0-9a-f]{40}$/.test(s.commit)) wrong.push(`${s.name} needs the full commit`)
  }
  // Every AI must be sent to the same rules, whichever file it opens by itself.
  for (const dir of [root, production]) {
    if (!/^@AGENTS\.md$/m.test(readFileSync(path.join(dir, 'CLAUDE.md'), 'utf8')))
      wrong.push(`${dir}/CLAUDE.md must import AGENTS.md`)
  }
  const size = (dir: string) => readFileSync(path.join(dir, 'AGENTS.md')).length
  if (size(root) + size(production) > 16_000)
    wrong.push('The AGENTS files are over 16 KB together. Move detail to a document or a skill')
  const read = [
    'AGENTS.md',
    'CLAUDE.md',
    'production/AGENTS.md',
    'production/CLAUDE.md',
    'production/NOW.md',
    '.mcp.json',
    '.vscode/tasks.json',
    '.claude/**/*',
    '.agents/**/*',
    '.codex/**/*',
  ]
  for (const file of read.flatMap((p) => globSync(p, { cwd: root }))) {
    const full = path.join(root, file)
    if (!lstatSync(full).isFile()) continue
    const text = readFileSync(full, 'utf8')
    if (file.endsWith('.json') && startsSomething(text))
      wrong.push(
        `${file} can start something by itself. The owner must have said yes, see docs/INTELLIGENCE.md`,
      )
    for (const h of scan(text)) if (h.level === 'stop') wrong.push(`${file}:${h.line} ${h.rule}`)
  }
  if (wrong.length) {
    console.error(wrong.join('\n'))
    process.exit(1)
  }
  console.log(
    `${skills.length} skills, ${lessons.length} lessons and ${sources.length} sources hold together.`,
  )
} else {
  for (const s of skills) console.log(`${s.status.padEnd(13)}${s.name.padEnd(22)}${s.norsk}`)
}
