/**
 * The first command in a new chat.
 *     npm run brief                          where we are and what is next
 *     npm run brief -- "rigge en wyvern"     what to read for that task, and nothing else
 */
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { route } from '../src/knowledge/route.ts'
import { loadLessons, loadSkills, production } from './knowledge.ts'

const task = process.argv.slice(2).join(' ').trim()
const skills = loadSkills()
const lessons = loadLessons()
if (task) {
  // "Go on" means the task that is written down as the next one.
  const next =
    readFileSync(path.join(production, 'NOW.md'), 'utf8').match(
      /^## Neste oppgave\n([\s\S]*?)(?=^## )/m,
    )?.[1] ?? ''
  const goOn = /\b(neste|fortsett|continue|next)\b/i.test(task)
  if (goOn) console.log(`The next task is:\n${next.trimEnd()}\n`)
  const found = route(goOn ? next : task, skills, lessons)
  const docs = [...new Set(found.skills.flatMap((s) => s.docs))]
  console.log(
    found.skills.length
      ? 'Read these skills first:'
      : 'No skill fits. Work from AGENTS.md and the documents.',
  )
  for (const s of found.skills)
    console.log(`  .agents/skills/${s.name}/SKILL.md  (${s.status}, ${s.lines} lines)`)
  if (docs.length) console.log(`\nOpen only if you need more:\n${docs.map((d) => `  ${d}`).join('\n')}`)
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
  console.log('\nNext: npm run brief -- "<your task in a few words>"')
}
