export type Lesson = {
  id: string
  date: string
  /** worked: do it again. failed: do not. trap: will catch the next one too. */
  kind: 'worked' | 'failed' | 'trap'
  words: string[]
  lesson: string
  evidence: string
  /** Only when the difference was measured. */
  gain?: string
  /** The skill or document that carries it further. */
  lives?: string
}

export function readLessons(raw: unknown): Lesson[] {
  if (!Array.isArray(raw)) throw new Error('lessons.json must be a list')
  const seen = new Set<string>()
  return raw.map((l: Record<string, unknown>) => {
    const fail = (why: string): never => {
      throw new Error(`Lesson ${String(l.id)}: ${why}`)
    }
    const text = (k: string) =>
      typeof l[k] === 'string' && l[k] ? (l[k] as string) : fail(`${k} is missing`)
    const id = text('id')
    if (seen.has(id)) return fail('is listed twice')
    seen.add(id)
    if (!/^\d{4}-\d{2}-\d{2}$/.test(text('date'))) return fail('date must be a date')
    const kind = (['worked', 'failed', 'trap'] as const).find((k) => k === l.kind) ?? fail('unknown kind')
    if (!Array.isArray(l.words) || !l.words.length) return fail('needs words to be found by')
    return {
      id,
      date: text('date'),
      kind,
      words: l.words.map((w) => String(w).toLowerCase()),
      lesson: text('lesson'),
      evidence: text('evidence'),
      ...(l.gain ? { gain: text('gain') } : {}),
      ...(l.lives ? { lives: text('lives') } : {}),
    }
  })
}
