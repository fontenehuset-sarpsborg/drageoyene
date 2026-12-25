/** Reads and checks our skills. The skill files are the register; nothing is written twice. */
export const statuses = ['experimental', 'recommended', 'required'] as const
export type Skill = {
  name: string
  description: string
  status: (typeof statuses)[number]
  area: string
  triggers: string[]
  docs: string[]
  /** One line in Norwegian for the owner. */
  norsk: string
  evidence: string
  limits: string
  evaluated: string
  lines: number
}

const unquote = (s: string) => (/^".*"$/.test(s) ? s.slice(1, -1) : s)
const list = (s: string, by: RegExp) =>
  s
    .split(by)
    .map((x) => x.trim())
    .filter(Boolean)

/** The open Agent Skills format: https://agentskills.io/specification */
export function readSkill(folder: string, text: string): Skill {
  const fail = (why: string): never => {
    throw new Error(`Skill ${folder}: ${why}`)
  }
  const parts = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!parts) return fail('has no header')
  const top: Record<string, string> = {}
  const meta: Record<string, string> = {}
  for (const line of (parts[1] ?? '').split('\n')) {
    const found = line.match(/^( {2})?([a-z-]+):(?: (.*))?$/)
    if (!found) return fail(`cannot read "${line}"`)
    ;(found[1] ? meta : top)[found[2] ?? ''] = unquote((found[3] ?? '').trim())
  }
  const { name = '', description = '' } = top
  const allowed = ['name', 'description', 'license', 'compatibility', 'metadata']
  const strange = Object.keys(top).filter((k) => !allowed.includes(k))
  if (strange.length) return fail(`may not have ${strange.join(', ')}`)
  if (name !== folder || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name) || name.length > 64)
    return fail('name and folder differ')
  if (!description || description.length > 1024) return fail('description is missing or over 1024 characters')
  if (!description.includes('Use when') && !description.includes('Use after'))
    return fail('must say when to use it')
  const status = statuses.find((s) => s === meta.status)
  if (!status) return fail(`status must be one of ${statuses.join(', ')}`)
  for (const k of ['area', 'triggers', 'norsk', 'evidence', 'limits', 'evaluated'])
    if (!meta[k]) return fail(`${k} is missing`)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.evaluated ?? '')) return fail('evaluated must be a date')
  const lines = text.split('\n').length
  if (lines > 110) return fail(`is ${lines} lines. Keep it under 110 and link to documents`)
  return {
    name,
    description,
    status,
    area: meta.area ?? '',
    triggers: list((meta.triggers ?? '').toLowerCase(), /,/),
    docs: list(meta.docs ?? '', /\s+/),
    norsk: meta.norsk ?? '',
    evidence: meta.evidence ?? '',
    limits: meta.limits ?? '',
    evaluated: meta.evaluated ?? '',
    lines,
  }
}

/** The table every AI sees in AGENTS.md, also one that cannot find skills by itself. */
export const skillTable = (skills: Skill[]) =>
  [
    '| Når du skal | Åpne |',
    '| --- | --- |',
    ...skills.map(
      (s) => `| ${s.norsk.replace(/\.$/, '')} | [${s.name}](.agents/skills/${s.name}/SKILL.md) |`,
    ),
  ].join('\n')

export const block = { start: '<!-- skills -->', end: '<!-- /skills -->' }
export function fillTable(text: string, skills: Skill[]): string {
  const from = text.indexOf(block.start)
  const to = text.indexOf(block.end)
  if (from < 0 || to < from) throw new Error('AGENTS.md has no place for the skill table')
  return `${text.slice(0, from + block.start.length)}\n${skillTable(skills)}\n${text.slice(to)}`
}
