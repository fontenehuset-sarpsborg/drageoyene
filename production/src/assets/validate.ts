import type { Family } from '../dragons/families.ts'
import { sockets } from '../dragons/families.ts'
import type { GlbFacts } from './glb.ts'

/** error: cannot be used. warning: works, but somebody should look at it. */
export type Finding = { level: 'error' | 'warning'; id: string; text: string }

/**
 * Checks a rigged dragon against docs/ASSET-STANDARD.md. The numbers marked
 * provisional there are warnings, never errors, until a phone has been measured.
 */
export function validateDragon(facts: GlbFacts, family: Family): Finding[] {
  const found: Finding[] = []
  const error = (id: string, text: string) => found.push({ level: 'error', id, text })
  const warning = (id: string, text: string) => found.push({ level: 'warning', id, text })

  if (family.state !== 'proven') error('family', `The rig family ${family.id} has not been proven yet`)
  if (facts.external) error('external', 'Pictures must be inside the file')
  if (facts.skins !== 1) error('skin', `Expected one skeleton, found ${facts.skins}`)
  if (facts.influences > 4) error('influences', 'More than four bones move the same point')

  const missing = (wanted: string[], have: string[]) => wanted.filter((n) => !have.includes(n))
  const bones = missing(family.bones, facts.nodes)
  if (bones.length) error('bones', `Missing bones: ${bones.join(', ')}`)
  const fasteners = missing(sockets, facts.nodes)
  if (fasteners.length) error('sockets', `Missing sockets: ${fasteners.join(', ')}`)
  const clips = missing(
    family.clips,
    facts.clips.map((c) => c.name),
  )
  if (clips.length) error('clips', `Missing clips: ${clips.join(', ')}`)
  for (const c of facts.clips) {
    if (!(c.seconds > 0)) error('clip-length', `The clip ${c.name} is empty`)
    if (c.start > 0.001) error('clip-start', `The clip ${c.name} starts late and will jerk when it repeats`)
  }

  const [x0, y0, z0] = facts.min
  const [x1, , z1] = facts.max
  const length = x1 - x0
  if (Math.abs(y0) > 0.05) error('ground', `The feet are at ${y0.toFixed(2)}, not on the ground at 0`)
  if (length < 5.5 || length > 6.5)
    error('scale', `The dragon is ${length.toFixed(1)} units long, expected 6`)
  if (Math.abs(z0 + z1) > 0.2) warning('centre', 'The dragon does not stand in the middle')

  if (facts.triangles > 25_000) warning('triangles', `${facts.triangles} triangles, provisional limit 25 000`)
  if (facts.drawCalls > 3) warning('draw-calls', `${facts.drawCalls} draw calls, provisional limit 3`)
  if (facts.bytes > 2_000_000) warning('size', `${(facts.bytes / 1e6).toFixed(1)} MB, provisional limit 2 MB`)
  for (const i of facts.images) {
    if (Math.max(i.width, i.height) > 1024) {
      warning('texture', `A picture is ${i.width} × ${i.height}, provisional limit 1024`)
    }
  }
  return found
}
