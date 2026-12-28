import data from '../../data/architectures.json' with { type: 'json' }
import { type Stage, stages } from '../assets/manifest.ts'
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
  lifecycle: 'growth' | 'built'
  stages: Stage[]
  slots: string[]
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
    if (typeof family !== 'string' || !Object.hasOwn(families, family))
      return fail(`unknown rig family ${String(family)}`)
    const modules = families[family]?.modules ?? {}
    if (
      !Array.isArray(without) ||
      without.some((m) => typeof m !== 'string' || m === 'body' || !Object.hasOwn(modules, m))
    ) {
      return fail('goes without a module the family does not have')
    }
    if (mesh !== 'delivered' && mesh !== 'partial' && mesh !== 'none') return fail('unknown mesh state')
    const { lifecycle = 'growth', stages: ages = [...stages].reverse(), slots = [] } = entry
    if (lifecycle !== 'growth' && lifecycle !== 'built') return fail('unknown lifecycle')
    if (
      !Array.isArray(ages) ||
      !ages.includes('adult') ||
      new Set(ages).size !== ages.length ||
      ages.some((age) => !stages.includes(age)) ||
      (lifecycle === 'built' && ages.length !== 1)
    )
      return fail('invalid stages')
    if (
      !Array.isArray(slots) ||
      new Set(slots).size !== slots.length ||
      slots.some((s) => typeof s !== 'string' || !/^[a-z][a-z0-9-]*$/.test(s))
    )
      return fail('invalid slots')
    return {
      id,
      name,
      proposal,
      family,
      without: without.map(String),
      mesh,
      needs,
      lifecycle,
      stages: [...ages],
      slots: [...slots],
    }
  })
}

export const architectures = readArchitectures(data.list)
