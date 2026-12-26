import * as T from 'three'
import type { createSampler } from './pose.ts'

const { smoothstep: step, DEG2RAD: rad, euclideanModulo } = T.MathUtils
type Joint = (name: string) => ((lift: number, turn?: number, roll?: number) => void) | undefined

/** Sample the receiver on either side of contact, in seconds. No state survives a seek. */
export function createDefense(
  root: T.Object3D,
  sampler: ReturnType<typeof createSampler>,
  clips: T.AnimationClip[],
  joint: Joint,
) {
  const cycles = new Map(clips.map((clip) => [clip.name, clip.duration]))
  const throat = joint('neck1'),
    neck = joint('neck2'),
    head = joint('head')
  const tail = joint('tail4'),
    tip = joint('tail5')
  const arms = ['L', 'R'].map((side) => ({
    upper: joint(`upperarm${side}`),
    fore: joint(`forearm${side}`),
    side: side === 'L' ? 1 : -1,
  }))
  const brows: ((focus: number) => void)[] = []
  root.traverse((mesh) => {
    if (!(mesh instanceof T.Mesh)) return
    const index = mesh.morphTargetDictionary?.BrowFocus
    const weights = mesh.morphTargetInfluences
    if (weights && index !== undefined && index >= 0 && index < weights.length)
      brows.push((focus) => {
        weights[index] = Math.max(weights[index] ?? 0, focus)
      })
  })
  return function defend(mode: 'dodge' | 'block', air: boolean, seconds: number) {
    const t = Number.isFinite(seconds) ? seconds : 0
    const flying = air && cycles.has('hover')
    const loop = flying ? 'hover' : 'idle'
    const phase = euclideanModulo(t / (cycles.get(loop) || 1), 1)
    root.rotation.set(0, 0, 0)
    root.position.set(0, 0, 0)
    const ready = step(t, -0.48, -0.24) - step(t, 0.54, 0.88)
    if (!ready) {
      sampler.pose(loop, phase)
      return 0
    }
    const dodge = mode === 'dodge'
    const brace = step(t, -0.38, -0.07) - step(t, 0.18, 0.68)
    const recoil = step(t, 0, 0.09) - step(t, 0.09, 0.41)
    const leap = step(t, -0.35, 0.08) - step(t, 0.08, 0.61)
    const slip = flying
      ? step(t, -0.35, 0.04) - step(t, 0.11, 0.63)
      : step(t, -0.16, 0.045) - step(t, 0.135, 0.35)
    const lag = step(t, -0.1, 0.22) - step(t, 0.22, 0.83)

    // Use the loaded legs and opening wings of takeoff. Reverse through
    // the squat on touchdown, then release the weight into the idle loop.
    const spring = !flying && cycles.has('takeoff')
    const load = dodge ? 0.19 + 0.21 * leap : 0.16 + 0.035 * recoil
    sampler.pose(loop, phase, spring ? 'takeoff' : undefined, load, ready)
    for (const focus of brows) focus((dodge ? 0.74 : 0.93) * brace)

    // Tuck the forelegs to dodge, or reach toward the shield in flight.
    const gather = dodge ? slip : flying ? brace - 0.32 * recoil : 0
    for (const arm of arms) {
      arm.upper?.((dodge ? -9 : 21) * gather, 0, 5 * arm.side * gather)
      arm.fore?.((dodge ? 20 : 18) * gather)
    }

    if (!dodge) {
      // Retract the neck before impact. Keep the paws planted through
      // the short recoil and let the tail relax after the shoulders.
      throat?.(6 * brace + 3 * recoil)
      neck?.(4 * brace + 7 * recoil)
      head?.(-20 * brace, 2.5 * brace)
      tail?.(-7 * brace + 5 * recoil)
      tip?.(7 * lag)
      if (flying) root.position.x = -0.09 * brace - 0.21 * recoil
      return 0.35 * brace + 0.49 * recoil
    }

    // Bank past the line of attack while keeping the gaze on the striker.
    // Start recovery only after the miss. Shift the feet while airborne.
    const bank = (flying ? -20 : -7) * slip
    const pitch = (flying ? -10 : 6) * slip
    const pivot = flying ? 3.35 : 1.87
    root.rotation.set(bank * rad, 17 * slip * rad, pitch * rad, 'YZX')
    root.position.set(0, -pivot, 0).applyQuaternion(root.quaternion)
    root.position.x -= 0.95 * slip
    root.position.y += pivot + (flying ? 0.13 * lag : spring ? 0.27 * slip : 0.86 * leap)
    root.position.z -= 0.55 * slip
    throat?.(3 * brace)
    neck?.(6 * brace, -7 * slip)
    head?.((flying ? -5 : -14) * brace, -11 * slip, -0.33 * bank)
    tail?.(-7 * slip + 5 * lag, 0, 13 * slip)
    tip?.(8 * lag, 0, 11 * lag)
    return 0.17 * brace
  }
}
