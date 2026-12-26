import * as T from 'three'

export type AccentFrame = {
  clip: string
  time: number
  proud: number
  playful: number
  /** Normalized phases, with both endpoints at rest. */
  nod: number
  call: number
  gestureWeight?: number
}

const { DEG2RAD, smoothstep } = T.MathUtils
const pulse = (phase: number, start: number, peak: number, end: number) =>
  smoothstep(phase, start, peak) - smoothstep(phase, peak, end)

/** Bind once in the model's rest pose. Restore before mixing, apply after mixing. */
export function createAccents(root: T.Object3D) {
  const angles = new T.Euler()
  const delta = new T.Quaternion()
  const inverseRoot = root.getWorldQuaternion(new T.Quaternion()).invert()

  function joint(name: string) {
    const bone = root.getObjectByName(name)
    if (!(bone instanceof T.Bone)) return
    // Each joint has its own axes. Convert model turns (+X forward, +Y up)
    // to a local delta once the artist's animated rotation is in place.
    const bind = bone.getWorldQuaternion(new T.Quaternion()).premultiply(inverseRoot).normalize()
    const inverse = bind.clone().invert()
    const q = bone.quaternion
    const rest = q.clone().normalize()
    const base = new T.Quaternion()
    let changed = false
    return {
      bend: () => q.angleTo(rest) / DEG2RAD,
      turn(lift: number, yaw = 0, roll = 0) {
        if (!lift && !yaw && !roll) return
        base.copy(q)
        changed = true
        angles.set(roll * DEG2RAD, yaw * DEG2RAD, lift * DEG2RAD, 'YZX')
        delta.setFromEuler(angles).premultiply(inverse).multiply(bind)
        q.multiply(delta).normalize()
      },
      restore() {
        if (changed) q.copy(base)
        changed = false
      },
    }
  }

  const lower = joint('neck1')
  const upper = joint('neck2')
  const head = joint('head')
  const jaw = joint('jaw')
  const tail = joint('tail4')
  const tip = joint('tail5')
  const joints = [lower, upper, head, jaw, tail, tip]
  const canCall = !!head && !!jaw
  return {
    canNod: !!head,
    canCall,
    canStyle: !!head,
    restore() {
      for (let i = 0; i < joints.length; i++) joints[i]?.restore()
    },
    apply({ time, proud, playful, nod, call, gestureWeight = 1 }: AccentFrame) {
      if (!head) return
      if (!canCall) call = 0
      if (!proud && !playful && !nod && !call) return

      // Ease out at the extremes of authored poses, including crossfades.
      const room = (1 - smoothstep(lower?.bend() ?? 0, 4, 12)) * (1 - smoothstep(upper?.bend() ?? 0, 3, 9))
      const chin = room * (1 - smoothstep(head.bend(), 7, 22))
      const sway = Math.cos(2.4 * time)
      const tilt = playful * (6 + 2.5 * sway)
      const posture = proud * (8.5 + Math.sin(1.6 * time)) - playful * (4 + 1.5 * sway)

      // A short preparation, a decisive dip and a softer rebound.
      const dip =
        pulse(nod, 0, 0.14, 0.35) * 3 - pulse(nod, 0.14, 0.38, 0.66) * 16 + pulse(nod, 0.4, 0.67, 1) * 2
      // Gather, lift the muzzle and let the jaw close before the neck settles.
      const cry =
        -4 * pulse(call, 0, 0.16, 0.36) +
        13 * pulse(call, 0.16, 0.42, 0.94) -
        1.5 * pulse(call, 0.68, 0.84, 1)
      const gesture = (dip + cry) * gestureWeight
      lower?.turn(room * (0.38 * posture + 0.17 * gesture), -room * tilt * 0.18)
      upper?.turn(room * (0.24 * posture + 0.24 * gesture), -room * tilt * 0.3, room * tilt * 0.24)
      head.turn(chin * (0.38 * posture + 0.59 * gesture), -chin * tilt * 0.34, chin * tilt)
      if (call && jaw) {
        const open = smoothstep(call, 0.18, 0.38) - smoothstep(call, 0.49, 0.77)
        jaw.turn(-open * gestureWeight * room * Math.max(0, 16 - jaw.bend()))
      }

      // Only the free end of the tail follows the playful head tilt.
      tail?.turn(0, 0, playful * 2 * Math.sin(2.4 * time - 0.4))
      tip?.turn(0, 0, playful * 3 * Math.sin(2.4 * time - 1))
    },
  }
}
