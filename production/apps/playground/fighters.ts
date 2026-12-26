import * as T from 'three'
import { blinkClock, closure } from './blink.ts'
import type { CombatFrame } from './combat.ts'
import { createReaction } from './reaction.ts'
import { createStrike } from './strike.ts'

const { smoothstep: step, euclideanModulo } = T.MathUtils

// One set of uniforms per instance. Reuse the original eye cues in quiet
// moments. Looking at the opponent takes priority while a move is in flight.
function expression(delay: number) {
  const clock = blinkClock(true, true)
  const blink = clock.amount
  const look = clock.look ?? { value: new T.Vector3() }
  function pose(air: boolean, phase: number, rest: number, close: number, focus: number, up: number) {
    clock.pose(air ? 'hover' : 'idle', phase)
    const ease = step(rest, 0, 0.36)
    const natural = air ? closure(euclideanModulo(rest - delay, 4.37)) : blink.value
    blink.value = Math.max(close, ease * natural)
    look.value.multiplyScalar(ease)
    look.value.x += focus
    look.value.y += up
  }
  return { blink, look, pose }
}

export function createFighters(attacker: T.Object3D, target: T.Object3D, clips: T.AnimationClip[]) {
  const lengths = new Map(clips.map((c) => [c.name, c.duration]))
  const strike = createStrike(attacker, clips)
  const reaction = createReaction(target, clips)
  const left = expression(1.52)
  const right = expression(2.38)

  function pose(f: CombatFrame, restSeconds = 0) {
    const { air, outcome } = f
    const cycle = lengths.get(air ? 'hover' : 'idle') || 1
    const phase = (s: number) => euclideanModulo(s / cycle, 1)
    const extra =
      f.end && !(f.lethal && f.boss) && Number.isFinite(restSeconds) ? Math.max(0, restSeconds) : 0
    const a = f.attackerRest + extra
    let l = 0
    if (a > 0) strike.rest(air, phase(a))
    else l = strike.sample(f.attack, air, f.power, f.strike, outcome)
    const focus = step(f.strike, 0.08, 0.36) - step(f.strike, 0.52, 0.94)
    left.pose(air, phase(a), a, l, 0.12 * focus, -0.08 * focus)

    let b = f.targetRest + (f.lethal ? 0 : extra)
    let r = 0
    if (outcome === 'dodge' || outcome === 'block') {
      // Defense continues through the same loop, including the release.
      r = reaction.defend(outcome, air, f.defenseTime + extra)
      b = f.defenseTime + extra
    } else if (f.hit && f.lethal && !f.boss) {
      r = reaction.yieldPose(air, f.impactStrength, f.reaction)
    } else if (f.landed && (f.lethal || f.reaction < 1)) {
      r = reaction.sample(air, f.impactStrength, f.lethal, f.reaction)
    } else reaction.rest(air, phase(b))
    // The first few pixels of recoil coincide with the hit spark while
    // the legs and wings hold. Settle into the authored reaction.
    if (f.landed && f.sinceHit < 0.18)
      target.position.x -= 0.15 * f.impactStrength * (1 - step(f.sinceHit, f.hold, 0.18))
    const recoil = f.landed ? Math.sin(Math.PI * step(f.reaction, 0, 0.48)) * f.impactStrength : 0
    right.pose(air, phase(b), b, r, 0.11 * focus, 0.18 * recoil)
  }
  return {
    left,
    right,
    pose,
    dispose() {
      strike.dispose()
      reaction.dispose()
    },
  }
}
