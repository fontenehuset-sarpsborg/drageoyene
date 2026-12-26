import * as T from 'three'
import type { createSampler } from './pose.ts'

/** Foot contact on the way down, followed by the weight of the chest.
 * All cues use the same normalised reaction time, including when seeking. */
export const fallContact = 0.36
export const chestContact = (air: boolean) => (air ? 0.6 : 0.51)
const { smoothstep: step } = T.MathUtils
type Joint = (name: string) => ((lift: number, turn?: number, roll?: number) => void) | undefined

/** Rest-relative joint cues for the six-unit quadruped rig. Limbs fold
 * under load while the head and tail follow the torso with a delay.
 * Every local position is restored by the sampler before the next pose. */
export function createCollapse(root: T.Object3D, sampler: ReturnType<typeof createSampler>, joint: Joint) {
  const up = new T.Vector3()
  const rotation = new T.Quaternion()
  // The shoulders slide past the ribcage as the front paws come forward.
  // Convert a displacement along stage Y to the parent's current space.
  function compress(name: string) {
    const bone = root.getObjectByName(name)
    if (!(bone instanceof T.Bone) || !bone.parent) return
    const parent = bone.parent
    return (distance: number) => {
      if (!distance) return
      parent.getWorldQuaternion(rotation)
      bone.position.add(up.set(0, distance, 0).applyQuaternion(rotation.invert()))
    }
  }
  const hips = joint('hips'),
    back = joint('spine'),
    chest = joint('chest')
  const neck = joint('neck1'),
    throat = joint('neck2'),
    head = joint('head'),
    jaw = joint('jaw')
  const lower = compress('neck1'),
    bend = compress('neck2'),
    chin = compress('head')
  const legs = ['L', 'R'].map((side) => ({
    side: side === 'L' ? 1 : -1,
    shoulder: compress(`upperarm${side}`),
    haunch: compress(`thigh${side}`),
    arm: joint(`upperarm${side}`),
    fore: joint(`forearm${side}`),
    paw: joint(`hand${side}`),
    thigh: joint(`thigh${side}`),
    shin: joint(`shin${side}`),
    hock: joint(`hock${side}`),
    toes: joint(`toes${side}`),
    tuck: compress(`wingarm${side}`),
    wing: joint(`wingarm${side}`),
    tip: joint(`wingfore${side}`),
  }))
  const tail = joint('tail1'),
    curve = joint('tail3'),
    end = joint('tail4'),
    flame = joint('tail5')
  return (air: boolean, strength: number, t: number) => {
    const land = air ? fallContact : 0
    const chestDown = chestContact(air)
    const catchAt = air ? land - 0.035 : 0.11
    const jolt = strength ** 0.85 * (step(t, 0, 0.105) - step(t, 0.105, 0.34))
    const fold = step(t, catchAt, chestDown)
    const hind = step(t, catchAt + 0.035, chestDown + 0.035)
    const nod = step(t, catchAt + 0.035, chestDown + 0.075)
    const lag = step(t, catchAt + 0.08, chestDown + 0.115)
    const wing = step(t, catchAt + 0.045, chestDown + 0.11)
    const fan = (step(t, 0, 0.18) - step(t, 0.18, chestDown)) * (0.4 + 0.6 * strength)
    if (air) sampler.pose('hover', 0.32 * Math.min(t, land), 'idle', 0, step(t, 0.08, land))
    else sampler.pose('idle', 0)

    hips?.(-6.4 * hind)
    back?.(-9.8 * fold)
    chest?.(-4.8 * fold + 2 * jolt)
    lower?.(-0.22 * nod)
    neck?.(-13.5 * nod + 3 * jolt)
    bend?.(-0.09 * nod)
    throat?.(-49 * nod + 4 * jolt)
    chin?.(0.03 * lag)
    head?.(22 * lag + 6 * jolt, 7 * lag, 5 * lag)
    jaw?.(-9 * jolt)
    for (const leg of legs) {
      const a = fold * leg.side,
        b = hind * leg.side
      // Let the pads brace during the brief gap between front and rear loading.
      leg.shoulder?.(0.32 * fold - 0.55 * (fold - hind) - 0.025 * jolt)
      leg.arm?.(18.5 * fold, 0, 21.4 * a)
      leg.fore?.(40 * fold, 0, -5.1 * a)
      leg.paw?.(-30.2 * fold, 0, -25.6 * a)
      leg.haunch?.(0.01 * hind)
      leg.thigh?.(-12.3 * hind, 0, 23 * b)
      leg.shin?.(2.9 * hind, 0, -1.6 * b)
      leg.hock?.(-9 * hind, 0, -2.4 * b)
      leg.toes?.(23.7 * hind, 0, -15.2 * b)
      leg.tuck?.(-0.03 * wing)
      leg.wing?.(4.6 * wing - 6 * fan, 0, -(3.7 * wing + 9 * fan) * leg.side)
      leg.tip?.(10 * wing - 7 * fan)
    }
    // The tip gives one last small flick after the paws stop.
    const follow = step(t, catchAt + 0.07, chestDown + 0.13)
    const curl = step(t, catchAt + 0.12, chestDown + 0.19)
    const flick = step(t, 0.74, 0.83) - step(t, 0.83, 0.95)
    tail?.(24 * follow)
    curve?.(26 * curl)
    end?.(19 * curl - 4 * flick)
    flame?.(-19 * step(t, catchAt + 0.17, chestDown + 0.24) + 2 * flick)
    return step(t, 0, 0.15)
  }
}
