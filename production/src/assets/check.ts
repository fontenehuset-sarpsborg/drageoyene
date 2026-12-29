import type { Architecture } from '../dragons/architectures.ts'
import { families } from '../dragons/families.ts'
import { type GlbFacts, readGlb } from './glb.ts'
import { type AssetEntry, stages } from './manifest.ts'
import { type Finding, validateDragon } from './validate.ts'

/** What tools/blender/rig.py writes beside every dragon. */
export type RigReport = {
  /** Older reports were all produced from Tripo models. */
  method?: 'procedural'
  /** Additional modules enabled on this export, independent of older versions of the body. */
  modules?: string[]
  expressions?: AssetEntry['expressions']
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

/** The same identity is used by the manifest and the private Playground. */
export function rigIdentity({ architecture, stage, variant }: RigReport) {
  const age = stages.find((s) => s === stage)
  if (!age) throw new Error(`Unknown stage ${stage}`)
  if (typeof variant !== 'string' || variant.length > 64 || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(variant))
    throw new Error(`Invalid variant ${variant}`)
  return { architecture, stage: age, variant }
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
  const identity = rigIdentity(report)
  if (!architecture.stages.includes(identity.stage))
    throw new Error(`Unsupported stage ${identity.stage} for ${architecture.id}`)
  const facts = readGlb(bytes)
  const clips = Object.entries(report.clips ?? {})
  const findings = validateDragon(
    facts,
    {
      family,
      without: architecture.without,
      length: report.length,
      modules: report.modules === undefined ? [] : report.modules,
    },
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
  if (!Number.isFinite(report.walkSpeed) || report.walkSpeed <= 0)
    findings.push({ level: 'error', id: 'speed', text: 'Missing or invalid walking speed' })

  // A matching file fingerprint alone says nothing about a missing or mislabelled clip in the report.
  const seen = new Set<string>()
  const reported = new Map(clips)
  for (const { name, seconds } of facts.clips) {
    if (seen.has(name))
      findings.push({ level: 'error', id: 'clip-duplicate', text: `Duplicate GLB clip: ${name}` })
    seen.add(name)
    const c = reported.get(name)
    if (!c) findings.push({ level: 'error', id: 'report-missing', text: `No report for clip: ${name}` })
    // Blender reports in milliseconds, while the GLB retains fractions of a frame.
    else if (!Number.isFinite(c.seconds) || c.seconds <= 0 || Math.abs(c.seconds - seconds) > 0.001)
      findings.push({ level: 'error', id: 'report-duration', text: `Wrong duration for clip: ${name}` })
    if (c && (typeof c.loop !== 'boolean' || (name === 'idle' && !c.loop)))
      findings.push({ level: 'error', id: 'report-loop', text: `Invalid loop flag: ${name}` })
    if (c && c.hitAt !== undefined && (c.loop || !Number.isFinite(c.hitAt) || c.hitAt <= 0 || c.hitAt > 1))
      findings.push({ level: 'error', id: 'report-hit', text: `Expected a single impact at (0, 1]: ${name}` })
  }
  for (const name of reported.keys()) {
    if (!seen.has(name))
      findings.push({ level: 'error', id: 'report-extra', text: `Clip only in report: ${name}` })
  }
  const expressions = report.expressions
  const invalidPoses =
    expressions !== undefined &&
    (!Array.isArray(expressions) ||
      expressions.length > 8 ||
      expressions.some(
        (p) =>
          !p ||
          typeof p.label !== 'string' ||
          !p.label.trim() ||
          p.label.length > 24 ||
          !seen.has(p.clip) ||
          !Number.isFinite(p.at) ||
          p.at < 0 ||
          p.at >= 1,
      ) ||
      new Set(expressions.map((p) => p.label.trim())).size !== expressions.length)
  if (invalidPoses)
    findings.push({
      level: 'error',
      id: 'report-expression',
      text: 'Expected named poses within existing clips',
    })
  return {
    facts,
    findings,
    entry: {
      architecture: identity.architecture,
      family: family.id,
      stage: identity.stage,
      variant: identity.variant,
      length: report.length,
      file: { sha256, bytes: facts.bytes },
      source: report.source,
      origin:
        report.method === 'procedural'
          ? 'Original procedural model'
          : 'Tripo, from our own reference pictures',
      licence:
        report.method === 'procedural'
          ? 'Internal project asset, no external model used'
          : 'To be confirmed with the terms of the owner’s Tripo plan',
      triangles: facts.triangles,
      walkSpeed: report.walkSpeed,
      ...(!invalidPoses && expressions?.length
        ? { expressions: expressions.map(({ label, clip, at }) => ({ label: label.trim(), clip, at })) }
        : {}),
      clips: clips.map(([name, c]) => ({
        name,
        seconds: c.seconds,
        loop: c.loop,
        ...(c.hitAt ? { hitAt: c.hitAt } : {}),
      })),
    },
  }
}
