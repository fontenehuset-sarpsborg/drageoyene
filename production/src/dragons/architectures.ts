import data from '../../data/architectures.json' with { type: 'json' }
import { families } from './families.ts'

export type Architecture = {
  /** Permanent. Never shown to a player and never changed. */
  id: string
  /** The name players see. null until the owner has chosen one. */
  name: string | null
  proposal: string
  family: string
  /** Modules of the family this body does not have, such as wings. */
  without: string[]
  mesh: 'delivered' | 'partial' | 'none'
  needs: string
}

export function readArchitectures(raw: unknown): Architecture[] {
  if (!Array.isArray(raw)) throw new Error('architectures.json must be a list')
  const seen = new Set<string>()
  return raw.map((entry: Record<string, unknown>) => {
    const fail = (why: string): never => {
      throw new Error(`Architecture ${String(entry.id)}: ${why}`)
    }
    const { id, name, proposal, family, mesh, needs, without = [] } = entry
    if (typeof id !== 'string' || !/^[a-z][a-z0-9-]{1,30}$/.test(id)) return fail('bad id')
    if (seen.has(id)) return fail('listed twice')
    seen.add(id)
    if (name !== null && typeof name !== 'string') return fail('name must be text or null')
    if (typeof proposal !== 'string' || typeof needs !== 'string')
      return fail('proposal and needs must be text')
    if (typeof family !== 'string' || !(family in families))
      return fail(`unknown rig family ${String(family)}`)
    const modules = families[family]?.modules ?? {}
    if (!Array.isArray(without) || without.some((m) => m === 'body' || !(String(m) in modules))) {
      return fail('goes without a module the family does not have')
    }
    if (mesh !== 'delivered' && mesh !== 'partial' && mesh !== 'none') return fail('unknown mesh state')
    return { id, name, proposal, family, without: without.map(String), mesh, needs }
  })
}

export const architectures = readArchitectures(data.list)
