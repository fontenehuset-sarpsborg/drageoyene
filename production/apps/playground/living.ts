import { MathUtils } from 'three'
import { combatFrame } from './combat.ts'
import type { Recipe } from './recipe.ts'

export const actions = [
  'idle',
  'takeoff',
  'hover',
  'land',
  'sleep',
  'dash',
  'wingBash',
  'hit',
  'weak',
  'defeat',
  'revive',
] as const
export type Action = (typeof actions)[number]
export type Preview = {
  action: Action
  time: number
  view: 'back' | 'body' | 'head' | 'tail' | 'team'
  angle: number
  strength: number
  reduced: boolean
  air: boolean
}
const { smoothstep: step, clamp } = MathUtils
export const transition = 1.6
export const start: Preview = {
  action: 'idle',
  time: 0,
  view: 'body',
  angle: 0.37,
  strength: 0.75,
  reduced: false,
  air: false,
}

/** Seconds are relative to the start of this action. The battle preview
 * can have a shorter final hold than the free-standing effect preview. */
export function extinguish(t: number, down: number, reduced: boolean, end = Infinity) {
  const outAt = Math.min(down + 0.24, end)
  const flicker = !reduced
    ? 0.24 * Math.sin(41 * (t - down)) * (step(t, down - 0.4, down) - step(t, down, outAt))
    : 0
  const life = clamp((1 - step(t, down - 0.39, outAt)) * (1 + flicker), 0, 1)
  return { life, out: t >= outAt ? t - outAt : -1 }
}

/** Convert movement and combat cues to reusable channels. No hidden clock.
 * A defeated actor stays down until a new preview is requested. */
export function livingFrame(recipe: Recipe, p: Preview) {
  const { action, reduced } = p
  const t = Number.isFinite(p.time) ? Math.max(0, p.time) : 0
  const strike = action === 'dash' || action === 'wingBash'
  const receive = action === 'hit' || action === 'defeat'
  const rise = action === 'revive'
  const moving = action === 'takeoff' || action === 'land'
  const air =
    action === 'hover' ||
    (p.air && (strike || receive || action === 'weak')) ||
    (action === 'takeoff' && t >= transition)
  const strength = Number.isFinite(p.strength) ? clamp(p.strength, 0, 1) : start.strength
  const fall = action === 'defeat' || rise
  const combat = combatFrame(
    {
      attack: action === 'wingBash' ? 'wingBash' : 'dash',
      air,
      level: 1 + 49 * strength,
      damage: fall ? 100 : Math.min(99.99, strength * 100),
      health: 100,
    },
    t,
  )
  // A full-strength flinch remains a flinch. Defeat can also follow a small hit.
  const hit = receive ? t - combat.hitAt : -1
  const contact = combat.hitAt + combat.hold
  const down = contact + combat.recoverySeconds
  const reaction = rise ? 1 - step(t, 0.18, 1.32) : combat.reaction
  const lift = moving
    ? Math.abs((action === 'land' ? 1 : 0) - step(t, 0.26, 1.42))
    : air
      ? 1 - (fall ? step(reaction, 0, 0.66) : 0)
      : 0
  const shock = strength * (step(hit, 0, 0.06) - step(hit, 0.06, 0.47))
  const swing = strike ? step(combat.strike, 0.08, 0.39) - step(combat.strike, 0.44, 0.81) : 0
  const power = swing * (0.22 + 0.78 * combat.power)
  let life = 1,
    out = -1
  if (rise) life = step(t, 0.22, 0.94)
  else if (fall) {
    const dying = extinguish(t, down, reduced)
    life = dying.life
    out = dying.out
  } else if (action === 'weak') life = 0.42 + (reduced ? 0 : 0.07 * Math.sin(7 * t))
  else if (action === 'sleep') life = 0.57
  const { size, intensity, motion, particles } = recipe
  const wind = Math.min(1, 0.32 * lift + (action === 'dash' ? 0.8 : 0.24) * power)
  const element = { time: t, size, intensity, motion, particles, power, wind, shock, life, out, reduced }
  return { t, strength, air, lift, fall, rise, receive, strike, moving, reaction, combat, element }
}
