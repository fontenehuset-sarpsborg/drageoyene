import type { Stage } from '../../src/assets/manifest.ts'
import type { Preview } from './living.ts'
import { type Look, preset } from './recipe.ts'

export const order = ['baby', 'young', 'adult'] as const satisfies readonly Stage[]
export const motions = ['idle', 'walk', 'bite', 'takeoff', 'hover', 'land', 'sleep'] as const
export type Motion = (typeof motions)[number]
export type Growth = {
  selected: Stage
  look: Look
  motion: Motion
  time: number
  angle: number
  head: boolean
  equal: boolean
  solid: boolean
  reduced: boolean
}
export const first: Growth = {
  selected: 'baby',
  look: 'fire',
  motion: 'idle',
  time: 0,
  angle: 0.49,
  head: false,
  equal: false,
  solid: false,
  reduced: false,
}

// Visual proportions for a single comparison. No game ages or progression.
const proportions = {
  baby: { scale: 0.68, height: 0.78, flame: 0.68, face: 1.08 },
  young: { scale: 0.86, height: 0.91, flame: 0.84, face: 1.04 },
  adult: { scale: 1, height: 1, flame: 1, face: 1 },
}
export function studyFrame(g: Growth, stage: Stage) {
  const recipe = preset(g.look)
  recipe.size = proportions[stage].flame
  const motion = g.motion === 'walk' || g.motion === 'bite' ? g.motion : undefined
  const pose: Preview = {
    action: g.motion === 'walk' || g.motion === 'bite' ? 'idle' : g.motion,
    time: g.time,
    view: g.head ? 'head' : 'body',
    angle: g.angle,
    strength: 0.75,
    reduced: g.reduced,
    air: false,
  }
  return { recipe, pose, motion }
}

export type WindowBox = { left: number; bottom: number; width: number; height: number }
// A single WebGL context, three linked thumbnails and one larger inspection.
// Round shared edges, not individual widths, also at fractional pixel ratios.
export function panels(w: number, h: number, split: number, gap: number) {
  const strip = Math.min(h - 1, Math.max(1, Math.round(split)))
  const top = order.map((_, i) => {
    const left = Math.round((i * w) / 3)
    return { left, bottom: h - strip, width: Math.round(((i + 1) * w) / 3) - left, height: strip }
  })
  return { top, detail: { left: 0, bottom: 0, width: w, height: Math.max(1, h - strip - Math.round(gap)) } }
}
export function framing(g: Growth, stage: Stage, detail: boolean) {
  const dims = proportions[stage]
  if (g.head) {
    const size = dims.face
    return { x: 0.12 * size, y: 0.18 * size, width: 3.65 * size, height: 3.43 * size, follow: true }
  }
  const lifted = g.motion === 'takeoff' || g.motion === 'hover' || g.motion === 'land'
  const attack = g.motion === 'bite'
  const fixed = detail || g.equal
  const ratio = fixed ? dims.height : 1 / dims.scale
  const turn = Math.abs(Math.sin(g.angle))
  const extent = lifted ? 8.6 : attack ? 8.25 : 7.26
  // Keep a common contact line even in true-size mode. Preserve extra
  // headroom and the full wing span throughout an uninterrupted takeoff.
  const width = (lifted ? extent : extent - 0.66 * turn) * ratio
  const height = (lifted ? 8.3 : 5.68) * ratio
  return {
    x: attack ? 0.36 : stage === 'adult' ? 0 : 0.11,
    y: height * 0.424 + (lifted && fixed ? 1.25 * (1 - ratio) : 0),
    width,
    height,
    follow: false,
  }
}
