/** Where the knowledge lives on disk. */
import { existsSync, lstatSync, readdirSync, readFileSync, readlinkSync } from 'node:fs'
import path from 'node:path'
import { type Lesson, readLessons } from '../src/knowledge/lessons.ts'
import { readSkill, type Skill } from '../src/knowledge/skills.ts'
import { readSources } from '../src/knowledge/sources.ts'

export const production = path.resolve(import.meta.dirname, '..')
export const root = path.resolve(production, '..')
export const skillFolder = path.join(root, '.agents/skills')

export const loadSkills = (): Skill[] =>
  readdirSync(skillFolder)
    .sort()
    .map((name) => readSkill(name, readFileSync(path.join(skillFolder, name, 'SKILL.md'), 'utf8')))
export const loadLessons = (): Lesson[] =>
  readLessons(JSON.parse(readFileSync(path.join(production, 'knowledge/lessons.json'), 'utf8')).lessons)

export const loadSources = () =>
  readSources(JSON.parse(readFileSync(path.join(production, 'knowledge/sources.json'), 'utf8')))

/** Claude looks in .claude/skills. Each entry there must be a link to the one real skill. */
export function brokenLinks(names: string[]): string[] {
  const claude = path.join(root, '.claude/skills')
  const wrong = names.filter((n) => {
    const link = path.join(claude, n)
    return (
      !existsSync(link) ||
      !lstatSync(link).isSymbolicLink() ||
      readlinkSync(link) !== `../../.agents/skills/${n}`
    )
  })
  const extra = existsSync(claude) ? readdirSync(claude).filter((n) => !names.includes(n)) : []
  return [...wrong, ...extra]
}

// Render observations separately. A lesson never rewrites the procedure or an owner decision.
export function dragonJournal(lessons: Lesson[]) {
  const areas = new Set([
    'dragon-references',
    'dragon-rigging',
    'docs/DRAGON_FACTORY.md',
    'docs/ASSET_STANDARD.md',
    'docs/DRAGON_PRODUCTION_STANDARD.md',
    'docs/SPECIES_CREATOR.md',
    'docs/CLASSIC_GROWTH.md',
    'docs/CLASSIC_EVOLUTION.md',
    'docs/CLASSIC_CREATOR.md',
    'docs/ANIMATIONS.md',
    'docs/ANIMATION_LAYERS.md',
    'docs/COMBAT_MOTION.md',
    'docs/DESIGN_BIBLE.md',
  ])
  const kind = { worked: 'Virket', failed: 'Mislyktes', trap: 'Fallgruve' }
  const plain = (s: string) =>
    s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replace(/\s+/g, ' ')
  const rows = lessons
    .filter((l) => l.lives && areas.has(l.lives))
    .sort((a, b) => b.date.localeCompare(a.date))
  const entries = rows.map((l) =>
    [
      '<details>',
      `<summary>${plain(l.date)} · ${kind[l.kind]} · ${plain(l.lesson)}</summary>`,
      `<p>${plain(l.evidence)}</p>`,
      '</details>',
    ].join('\n'),
  )
  return `${[
    '# Erfaringer fra drageproduksjonen',
    'Åpne en erfaring for å se hva som ble prøvd. Dette er observasjoner. Gjeldende fremgangsmåte står i [produksjonsstandarden](DRAGON_PRODUCTION_STANDARD.md).',
    'Oppdater [erfaringsloggen](../knowledge/lessons.json) og kjør `npm run skills -- --write` i `production`. Denne siden bygges på nytt.',
    ...entries,
  ].join('\n\n')}\n`
}
