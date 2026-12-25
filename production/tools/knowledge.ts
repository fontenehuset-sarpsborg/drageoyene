/** Where the knowledge lives on disk. */
import { existsSync, lstatSync, readdirSync, readFileSync, readlinkSync } from 'node:fs'
import path from 'node:path'
import { type Lesson, readLessons } from '../src/knowledge/lessons.ts'
import { readSkill, type Skill } from '../src/knowledge/skills.ts'

export const production = path.resolve(import.meta.dirname, '..')
export const root = path.resolve(production, '..')
export const skillFolder = path.join(root, '.agents/skills')

export const loadSkills = (): Skill[] =>
  readdirSync(skillFolder)
    .sort()
    .map((name) => readSkill(name, readFileSync(path.join(skillFolder, name, 'SKILL.md'), 'utf8')))
export const loadLessons = (): Lesson[] =>
  readLessons(JSON.parse(readFileSync(path.join(production, 'knowledge/lessons.json'), 'utf8')).lessons)

export type Source = {
  name: string
  url: string
  commit?: string
  licence: string
  kind: string
  verdict: 'adopt' | 'learn' | 'watch' | 'reject'
  reason: string
  took?: string
  read: string
  reviewAfter?: string
}
export type Sources = { sources: Source[]; searches: { name: string; query: string; since: string }[] }
export const loadSources = (): Sources =>
  JSON.parse(readFileSync(path.join(production, 'knowledge/sources.json'), 'utf8')) as Sources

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
