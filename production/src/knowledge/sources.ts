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
export type Search = { name: string; query: string }

const day = /^\d{4}-\d{2}-\d{2}$/

export function readSources(raw: { sources?: unknown; searches?: unknown }): {
  sources: Source[]
  searches: Search[]
} {
  if (!Array.isArray(raw.sources) || !Array.isArray(raw.searches))
    throw new Error('sources.json needs sources and searches')
  const seen = new Set<string>()
  for (const s of raw.sources as Record<string, string | undefined>[]) {
    const fail = (why: string) => {
      throw new Error(`Source ${s.name}: ${why}`)
    }
    for (const k of ['name', 'url', 'licence', 'kind', 'reason', 'read'])
      if (typeof s[k] !== 'string' || !s[k]) fail(`${k} is missing`)
    if (seen.has(s.url ?? '')) fail('is listed twice')
    seen.add(s.url ?? '')
    if (!['adopt', 'learn', 'watch', 'reject'].includes(s.verdict ?? '')) fail('unknown verdict')
    if (!day.test(s.read ?? '')) fail('read must be a date')
    if (s.reviewAfter !== undefined && !day.test(s.reviewAfter)) fail('reviewAfter must be a date')
    if (s.url?.startsWith('https://github.com/') && !/^[0-9a-f]{40}$/.test(s.commit ?? ''))
      fail('needs the full commit that was read')
    if (s.verdict === 'learn' && !s.took) fail('is marked learn, but not what we took')
    // What we use or wait for must come up again by itself, or nobody will remember it.
    if ((s.verdict === 'watch' || s.verdict === 'adopt') && !s.reviewAfter) fail('needs reviewAfter')
  }
  return raw as { sources: Source[]; searches: Search[] }
}
