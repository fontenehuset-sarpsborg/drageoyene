import type { Architecture } from '../dragons/architectures.ts'
import { families } from '../dragons/families.ts'
import { type GlbFacts, readGlb } from './glb.ts'
import { type AssetEntry, type Stage, stages } from './manifest.ts'
import { type Finding, validateDragon } from './validate.ts'

/** What tools/blender/rig.py writes beside every dragon. */
export type RigReport = {
  architecture: string
  stage: string
  variant: string
  length: number
  source: { sha256: string }
  file: { name: string; sha256: string }
  walkSpeed: number
  weights: { open_edges: number; points_without_bone: number; bones_inside: number }
  clips: Record<string, { seconds: number; loop: boolean; hitAt?: number; lowest: number; loopGap?: number }>
}
export type Checked = {
  facts: GlbFacts
  findings: Finding[]
  entry: Omit<AssetEntry, 'id' | 'version' | 'status'>
}

/** One dragon and its report in, everything we know about it out. */
export function checkDragon(
  bytes: Uint8Array,
  sha256: string,
  report: RigReport,
  known: Architecture[],
): Checked {
  const architecture = known.find((a) => a.id === report.architecture)
  const family = families[architecture?.family ?? '']
  if (!architecture || !family) throw new Error(`Unknown architecture ${report.architecture}`)
  if (!stages.includes(report.stage as Stage)) throw new Error(`Unknown stage ${report.stage}`)
  const facts = readGlb(bytes)
  const clips = Object.entries(report.clips)
  const findings = validateDragon(
    facts,
    { family, without: architecture.without, length: report.length },
    {
      openEdges: report.weights.open_edges,
      pointsWithoutBone: report.weights.points_without_bone,
      bonesInside: report.weights.bones_inside,
      lowest: Object.fromEntries(clips.map(([name, c]) => [name, c.lowest])),
      loopGap: Object.fromEntries(
        // Not measured is not the same as measured and fine.
        clips.filter(([, c]) => c.loop).map(([name, c]) => [name, c.loopGap ?? Number.NaN]),
      ),
    },
  )
  if (sha256 !== report.file.sha256) {
    findings.push({ level: 'error', id: 'hash', text: 'The file is not the one the report describes' })
  }
  return {
    facts,
    findings,
    entry: {
      architecture: architecture.id,
      family: family.id,
      stage: report.stage as Stage,
      variant: report.variant,
      length: report.length,
      file: { sha256, bytes: facts.bytes },
      source: report.source,
      origin: 'Tripo, from our own reference pictures',
      licence: 'To be confirmed with the terms of the owner’s Tripo plan',
      triangles: facts.triangles,
      walkSpeed: report.walkSpeed,
      clips: clips.map(([name, c]) => ({
        name,
        seconds: c.seconds,
        loop: c.loop,
        ...(c.hitAt ? { hitAt: c.hitAt } : {}),
      })),
    },
  }
}
