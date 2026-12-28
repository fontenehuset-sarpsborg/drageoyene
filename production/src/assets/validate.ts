import { type Family, required, sockets } from '../dragons/families.ts'
import type { GlbFacts } from './glb.ts'

/** error: cannot be used. warning: works, but somebody should look at it. */
export type Finding = { level: 'error' | 'warning'; id: string; text: string }

/** What tools/blender/rig.py measured, and a finished file no longer shows. */
export type RigMeasures = {
  openEdges: number
  pointsWithoutBone: number
  /** Share of the bones that lie inside the body. Low when the mesh is turned the wrong way. */
  bonesInside: number
  /** Lowest point of each clip. The ground is 0. */
  lowest: Record<string, number>
  /** Distance between the first and last pose of clips that repeat. */
  loopGap: Record<string, number>
}

export type Expected = { family: Family; without?: string[]; modules?: string[]; length: number }

/** Measured: 1.00 for the three pilot dragons, 0.40 for one that was turned around. */
export const minBonesInside = 0.85

/**
 * Checks a rigged dragon against docs/ASSET_STANDARD.md. The numbers marked
 * provisional there are warnings, never errors, until a phone has been measured.
 */
export function validateDragon(facts: GlbFacts, expected: Expected, rig: RigMeasures): Finding[] {
  const found: Finding[] = []
  const error = (id: string, text: string) => found.push({ level: 'error', id, text })
  const warning = (id: string, text: string) => found.push({ level: 'warning', id, text })
  const missing = (wanted: string[], have: string[]) => wanted.filter((n) => !have.includes(n))
  const { family, length: wanted } = expected
  const { modules = [] } = expected
  const valid =
    Array.isArray(modules) &&
    new Set(modules).size === modules.length &&
    modules.every(
      (name) =>
        typeof name === 'string' && family.modules[name]?.optional && !expected.without?.includes(name),
    )
  if (!valid) error('modules', 'Invalid optional rig modules')
  const enabled = valid ? modules : []
  const needs = required(family, expected.without, enabled)

  if (family.state !== 'proven') error('family', `The rig family ${family.id} has not been proven yet`)
  if (facts.external) error('external', 'Pictures must be packed in the file')
  if (facts.extensions.length) error('extension', `The portal cannot show ${facts.extensions.join(', ')}`)
  if (facts.skins !== 1) error('skin', `Expected one skeleton, found ${facts.skins}`)
  if (facts.influences > 4) error('influences', 'More than four bones move the same point')
  if (facts.shiny) error('shiny', 'The surface must be matt: metallic 0')

  const bones = missing(needs.bones, facts.skinned)
  if (bones.length) error('bones', `Missing bones: ${bones.join(', ')}`)
  if (needs.bones.includes('jaw') && facts.skinned.includes('jaw')) {
    if (!facts.jaw?.underHead) error('jaw-parent', 'The jaw must be a direct child of the head')
    if (!facts.jaw?.weighted) error('jaw-weights', 'No points follow the jaw')
    if (!facts.jaw?.bites) error('jaw-bite', 'The bite must rotate the jaw')
  }
  const fasteners = missing(sockets, facts.nodes)
  if (fasteners.length) error('sockets', `Missing sockets: ${fasteners.join(', ')}`)
  const clips = missing(
    needs.clips,
    facts.clips.map((c) => c.name),
  )
  if (clips.length) error('clips', `Missing clips: ${clips.join(', ')}`)
  for (const c of facts.clips) {
    if (!(c.seconds > 0) || c.tracks === 0) error('clip-empty', `The clip ${c.name} moves nothing`)
    if (c.start > 0.001) error('clip-start', `The clip ${c.name} starts late and will jerk when it repeats`)
  }

  const [x0, y0, z0] = facts.min
  const [x1, , z1] = facts.max
  const long = x1 - x0
  if (Math.abs(y0) > 0.05) error('ground', `The feet are at ${y0.toFixed(2)}, not on the ground at 0`)
  if (Math.abs(long - wanted) > 0.5) error('scale', `${long.toFixed(1)} units long, expected ${wanted}`)
  if (Math.abs(x0 + x1) > 0.2 || Math.abs(z0 + z1) > 0.2)
    error('centre', 'The dragon does not stand in the middle')

  if (rig.openEdges > 0) error('open', `The surface has a hole (${rig.openEdges} open edges)`)
  if (rig.pointsWithoutBone > 0) error('loose', `${rig.pointsWithoutBone} points follow no bone`)
  if (rig.bonesInside < minBonesInside) {
    error(
      'fit',
      `Only ${Math.round(rig.bonesInside * 100)} % of the bones lie inside the body. Is it turned the wrong way?`,
    )
  }
  for (const [clip, y] of Object.entries(rig.lowest)) {
    if (y < -0.12) warning('sinks', `${clip} goes ${(-y).toFixed(2)} units below the ground`)
  }

  for (const [clip, gap] of Object.entries(rig.loopGap)) {
    if (!(gap <= 0.02)) error('loop', `${clip} ends ${gap.toFixed(2)} units from where it began`)
  }

  if (facts.triangles > 25_000) warning('triangles', `${facts.triangles} triangles, provisional limit 25 000`)
  if (facts.drawCalls > 3) warning('draw-calls', `${facts.drawCalls} draw calls, provisional limit 3`)
  if (facts.bytes > 2_000_000) warning('size', `${(facts.bytes / 1e6).toFixed(1)} MB, provisional limit 2 MB`)
  for (const i of facts.images) {
    if (i.width === 0) error('picture', `A picture of type ${i.type} cannot be read`)
    if (Math.max(i.width, i.height) > 1024) {
      warning('texture', `A picture is ${i.width} × ${i.height}, provisional limit 1024`)
    }
  }
  return found
}
