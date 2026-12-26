import * as T from 'three'
import type { Outcome } from './combat.ts'
import { createSampler } from './pose.ts'

export type Attack = 'dash' | 'wingBash'
export const strikeAt = 0.44
export const landAt = 0.81
export const releaseAt = 0.315
const { smoothstep: ease, DEG2RAD } = T.MathUtils
const unit = (x: number) => (Number.isFinite(x) ? T.MathUtils.clamp(x, 0, 1) : 0)
const beat = (t: number, a: number, b: number, c: number) => ease(t, a, b) - ease(t, b, c)

// The blow lands at the same pose in every case. A miss carries the body
// past that point. A guard throws it back early. A critical lifts it higher.
function followThrough(t: number, outcome: Outcome) {
  const miss = outcome === 'dodge' ? beat(t, strikeAt, 0.53, 0.74) : 0
  const block = outcome === 'block' ? beat(t, strikeAt, 0.55, 0.76) : 0
  const force = outcome === 'critical' ? beat(t, strikeAt, 0.59, 0.76) : 0
  return {
    travel: 0.6 * miss - 0.65 * block,
    lift: 0.19 * block + 0.25 * force - 0.06 * miss,
    pitch: 5 * block + 3 * force - 4 * miss,
    turn: 21 * block - 14 * miss - 11 * force,
  }
}
type Follow = ReturnType<typeof followThrough>

/**
 * One timeline per move. The stance selects the donor clips and power shapes
 * the anticipation and rebound. Neither the clock nor the target needs damage.
 * Place the six-unit rig in a separate group for team facing and arena position.
 */
export function createStrike(root: T.Object3D, clips: T.AnimationClip[]) {
  const sampler = createSampler(root, clips)
  const focus: { values: number[]; i: number }[] = []
  root.traverse((o) => {
    if (!(o instanceof T.Mesh)) return
    const i = o.morphTargetDictionary?.BrowFocus
    const values = o.morphTargetInfluences
    if (values && i !== undefined && i >= 0 && i < values.length) focus.push({ values, i })
  })

  // Rotate around the body rather than swinging the whole rig about its feet.
  function place(air: boolean, x: number, y: number, bank: number, turn: number, pitch: number) {
    const pivot = air ? 3.5 : 2
    root.rotation.set(bank * DEG2RAD, turn * DEG2RAD, pitch * DEG2RAD, 'YXZ')
    root.position.set(0, -pivot, 0).applyQuaternion(root.quaternion)
    root.position.x += x
    root.position.y += y + pivot
  }
  function dash(air: boolean, p: number, t: number, follow: Follow) {
    const launch = 0.21 + 0.06 * p
    const load = ease(t, 0, launch)
    const leap = ease(t, launch, strikeAt)
    const back = ease(t, strikeAt, landAt)
    const reach = leap - back
    const cock = load - leap
    const rise = beat(t, launch, 0.36, strikeAt)
    const recoil = beat(t, strikeAt, 0.58, landAt)
    if (air) {
      // Keep the beats regular, with the forward flight pose exactly on contact.
      const phase = t < strikeAt ? t / strikeAt : 1 + (t - strikeAt) / (1 - strikeAt)
      sampler.pose('flight', phase / 2)
    } else {
      // Absorb the landing with the planted crouch at the start of takeoff.
      // The feet stay put as the legs straighten back to idle.
      const crouch = 0.11 + 0.06 * p
      if (t >= landAt) sampler.pose('idle', 0, 'takeoff', crouch, 1 - ease(t, landAt, 1))
      else
        sampler.pose(
          t <= strikeAt ? 'idle' : 'takeoff',
          t <= strikeAt ? 0 : crouch,
          'bite',
          0.29 * load + 0.17 * leap + 0.54 * ease(t, strikeAt, 0.92),
          load - ease(t, 0.64, landAt),
        )
    }
    const thrust = air ? 2.99 : 2.84
    const height = air ? 0.77 : 0.67
    place(
      air,
      thrust * reach + follow.travel - (air ? 0.17 + 0.57 * p : 0) * cock,
      height * reach + follow.lift + rise * (0.22 + 0.55 * p) + recoil * (0.12 + 0.32 * p),
      (air ? 7 + 11 * p : 4 + 8 * p) * (recoil - rise),
      -(air ? 4 + 11 * p : 0) * cock - 6 * p * recoil + 0.5 * follow.turn,
      (3 + 6 * p) * rise + (3 + 5 * p) * recoil + follow.pitch,
    )
  }
  function wingBash(air: boolean, p: number, t: number, follow: Follow) {
    const lift = 0.16 + 0.05 * p
    const wind = beat(t, air ? 0 : lift, 0.285, strikeAt)
    const step = beat(t, lift, strikeAt, 0.76)
    const sweep = beat(t, 0.275, 0.46, 0.75)
    const recover = beat(t, 0.57, 0.72, air ? 1 : landAt)
    if (air) {
      sampler.pose('hover', 0.125 * ease(t, 0, 0.26) + 0.25 * ease(t, 0.26, 0.58) + 0.625 * ease(t, 0.58, 1))
    } else {
      // Start with the planted takeoff crouch. Join the landing in mid-beat,
      // then let the authored feet take the weight before the wings fold.
      sampler.pose(
        'takeoff',
        0.2 * ease(t, 0, 0.24) + 0.12 * ease(t, 0.24, 0.49),
        'landing',
        0.59 + 0.41 * ease(t, 0.43, 1),
        ease(t, 0.39, 0.56),
      )
    }
    const liftBody = beat(t, lift, 0.415, landAt)
    place(
      air,
      (2.45 + 0.43 * p) * step + follow.travel - (air ? 0.35 * p : 0) * wind,
      (air ? 0.5 : 0.89) * liftBody + follow.lift + (0.21 + 0.36 * p) * wind + (0.13 + 0.21 * p) * recover,
      (6 + 11 * p) * wind - (7 + 5 * p) * beat(t, 0.37, 0.53, 0.72) + (1 + 2 * p) * recover,
      (9 + 11 * p) * wind - (54 + 22 * p) * sweep + (5 + 9 * p) * recover + follow.turn,
      3 * wind - (2 + 2 * p) * sweep + follow.pitch,
    )
  }

  function rest(air: boolean, phase: number) {
    root.rotation.set(0, 0, 0, 'YXZ')
    root.position.set(0, 0, 0)
    sampler.pose(air ? 'hover' : 'idle', unit(phase))
  }

  return {
    rest,
    sample(attack: Attack, air: boolean, power: number, phase: number, outcome: Outcome = 'hit') {
      const p = unit(power),
        t = unit(phase)
      if (t === 0 || t === 1) {
        rest(air, 0)
        return 0
      }
      const follow = followThrough(t, outcome)
      if (attack === 'dash') dash(air, p, t, follow)
      else wingBash(air, p, t, follow)
      const strength = (0.55 + 0.45 * p) * (ease(t, 0, 0.18) - ease(t, 0.59, 0.94))
      for (const { values, i } of focus) values[i] = T.MathUtils.lerp(values[i] ?? 0, 1, strength)
      return 0.88 * beat(t, 0.59, 0.65, 0.73)
    },
    dispose: sampler.dispose,
  }
}
