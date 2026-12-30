/**
 * Keeps NOW.md usable for the next AI.
 *     node tools/handover.ts                 its form
 *     node tools/handover.ts origin/main     also that it changed when the work did
 */
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { production, root } from './knowledge.ts'

const wrong: string[] = []
const now = readFileSync(path.join(production, 'NOW.md'), 'utf8')
for (const heading of ['Der vi er', 'Sist levert', 'Neste oppgave', 'Venter på eieren', 'Kjent og uferdig']) {
  const body = now.split(/^## /m).find((s) => s.startsWith(`${heading}\n`))
  if (!body || body.slice(heading.length).trim().length < 20)
    wrong.push(`NOW.md needs something under "${heading}"`)
}
// Counted in words: 80 allowed lines once held 2 845 of them.
const words = now.split(/\s+/).filter(Boolean).length
if (words > 500)
  wrong.push(
    `NOW.md has ${words} words, and 500 is the most. Move what is done to docs/DELIVERIES.md, one line each`,
  )
const base = process.argv[2]
if (base) {
  const changed = execFileSync('git', ['diff', '--name-only', `${base}...HEAD`], {
    cwd: root,
    encoding: 'utf8',
  }).split('\n')
  const work = changed.filter((f) =>
    /^(production\/(?!NOW\.md)|\.agents\/|\.github\/|AGENTS\.md|CLAUDE\.md)/.test(f),
  )
  if (work.length && !changed.includes('production/NOW.md'))
    wrong.push(
      'The work changed, but NOW.md did not. Write what is done, what is not tested and what is next',
    )
}
if (wrong.length) {
  console.error(wrong.join('\n'))
  process.exit(1)
}
console.log('NOW.md is ready for the next one.')
