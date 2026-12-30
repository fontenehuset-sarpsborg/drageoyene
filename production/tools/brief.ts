/**
 * The first command in a new chat.
 *     npm run brief                          where we are and what is next
 *     npm run brief -- "rigge en wyvern"     what to read for that task, and nothing else
 */
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { isGoingOn, route } from '../src/knowledge/route.ts'
import { inbox } from './inbox.ts'
import { loadLessons, loadSkills, production } from './knowledge.ts'

inbox()
const task = process.argv.slice(2).join(' ').trim()
if (task) {
  const skills = loadSkills()
  const lessons = loadLessons()
  let focus = task
  let primary: ReturnType<typeof route> | undefined
  if (isGoingOn(task)) {
    const now = readFileSync(path.join(production, 'NOW.md'), 'utf8').replaceAll('\r\n', '\n')
    const next = now
      .split(/^## Neste oppgave\n/m)[1]
      ?.split(/^## /m)[0]
      ?.trim()
    if (!next) throw new Error('Missing next task in production/NOW.md')
    // The rest of the section can describe a different, later task.
    focus = next.split(/\n\s*\n/)[0] ?? next
    const title = focus.match(/^\*\*([^*\n]+)\*\*/)?.[1]
    if (title) primary = route(title, skills, lessons)
    console.log(`The next task is:\n${focus}\n\nFull instructions: production/NOW.md → Neste oppgave\n`)
  }
  const found = primary?.skills.length ? primary : route(focus, skills, lessons)
  const docs = new Set(found.skills.flatMap((s) => s.docs))
  console.log(
    found.skills.length
      ? 'Read these skills first:'
      : 'No skill fits. Work from AGENTS.md and the documents.',
  )
  for (const s of found.skills)
    console.log(`  .agents/skills/${s.name}/SKILL.md  (${s.status}, ${s.lines} lines)`)
  if (/sync|synk|modellslipp|portal|studio|drive|gjenopprett|cache/i.test(focus))
    docs.add('production/docs/SMART_SYNC.md')
  const standard = 'production/docs/DRAGON_PRODUCTION_STANDARD.md'
  if (docs.delete(standard)) {
    console.log(`\nFollow ${standard} before modelling. Compare one change at a time with the original.`)
    console.log('Record new findings with evidence in production/knowledge/lessons.json.')
    console.log('Update changed steps. In production run npm run skills -- --write and npm run check.')
  }
  if (docs.size) console.log(`\nOpen only if you need more:\n${[...docs].map((d) => `  ${d}`).join('\n')}`)
  if (found.lessons.length) {
    console.log('\nWe have learned:')
    for (const l of found.lessons) console.log(`  ${l.kind === 'worked' ? '+' : '!'} ${l.lesson}`)
  }
} else {
  const git = (...a: string[]) => {
    try {
      return execFileSync('git', a, { cwd: production, encoding: 'utf8' }).trim()
    } catch {
      return ''
    }
  }
  console.log(`Branch ${git('branch', '--show-current') || '(none)'}. Last work:`)
  console.log(git('log', '-5', '--format=  %ad %s', '--date=short'))
  console.log(`\n${readFileSync(path.join(production, 'NOW.md'), 'utf8').trim()}`)
  // Read from the list the portal shows, so it is never out of date.
  type Delivery = {
    arch: string
    stage: string
    label: string
    clips: number
    changed: string
    revision: number
  }
  const list = path.join(production, '../docs/development-center/pipeline/revisions.json')
  const newest = new Map<string, Delivery>()
  for (const d of JSON.parse(readFileSync(list, 'utf8')) as Delivery[]) {
    const id = `${d.arch} ${d.stage}`
    if ((newest.get(id)?.revision ?? 0) < d.revision) newest.set(id, d)
  }
  console.log('\nNewest model in Asset Pipeline. An owner answer is private and must be checked per file:')
  for (const [id, d] of [...newest].sort((a, b) => b[1].changed.localeCompare(a[1].changed)))
    console.log(`  ${d.changed}  ${id}: ${d.label}, ${d.clips} clips`)
  console.log('')
  console.log('Studio og modellslipp → production/docs/SMART_SYNC.md')
  console.log('\nNext: npm run brief -- "<your task in a few words>"')
}
