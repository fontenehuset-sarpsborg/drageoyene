import * as T from 'three'
import { createDefense } from './defense.ts'
import { createSampler } from './pose.ts'

export const fallContact = 0.57
const { smoothstep: step, DEG2RAD: rad } = T.MathUtils
const unit = (x: number) => (Number.isFinite(x) ? T.MathUtils.clamp(x, 0, 1) : 0)
const pulse = (t: number, start: number, top: number, end: number) => step(t, start, top) - step(t, top, end)
function bounce(t: number, a: number, b: number) {
  const u = unit((t - a) / (b - a))
  return 4 * u * (1 - u)
}

// Bind a small set of contact points once. Find the lowest paw or wing
// again on the animated mesh as its weight shifts during the roll.
function support(root: T.Object3D) {
  const probes: Array<{ mesh: T.SkinnedMesh; ids: Set<number>; frame: T.Matrix4 }> = []
  const p = new T.Vector3(),
    up = new T.Vector3()
  root.updateWorldMatrix(true, false)
  root.updateMatrixWorld(true)
  const local = root.matrixWorld.clone().invert()
  root.traverse((mesh) => {
    if (!(mesh instanceof T.SkinnedMesh)) return
    const frame = local.clone().multiply(mesh.matrixWorld)
    const points: T.Vector3[] = []
    const ids = new Set<number>()
    for (let i = 0; i < mesh.geometry.getAttribute('position').count; i++)
      points.push(mesh.getVertexPosition(i, new T.Vector3()).applyMatrix4(frame))
    for (let roll = 0; roll <= 100; roll += 10)
      for (const pitch of [-15, -8, -3, 0, 3, 8, 15]) {
        up.set(Math.sin(pitch * rad), Math.cos(roll * rad), -Math.sin(roll * rad))
        let height = Infinity
        for (const point of points) height = Math.min(height, point.dot(up))
        for (let i = 0; i < points.length; i++)
          if ((points[i]?.dot(up) ?? Infinity) < height + 0.035) ids.add(i)
      }
    if (points.length) probes.push({ mesh, ids, frame })
  })
  return () => {
    root.updateMatrixWorld(true)
    let lowest = Infinity
    for (const { mesh, ids, frame } of probes) {
      for (const i of ids)
        lowest = Math.min(
          lowest,
          mesh.getVertexPosition(i, p).applyMatrix4(frame).applyQuaternion(root.quaternion).y,
        )
    }
    return probes.length ? -lowest : 0
  }
}

/** Standalone receiver on a six-unit, +X facing rig. Return the eyelid
 * closure for the shader. A parent group owns placement and team facing. */
export function createReaction(root: T.Object3D, clips: T.AnimationClip[]) {
  const sampler = createSampler(root, clips)
  const startled = clips.some((c) => c.name === 'startle')
  const gliding = clips.some((c) => c.name === 'glide')
  const flying = clips.some((c) => c.name === 'hover')
  const world = root.getWorldQuaternion(new T.Quaternion()).invert()
  const angles = new T.Euler()
  const delta = new T.Quaternion()
  function joint(name: string) {
    const bone = root.getObjectByName(name)
    if (!(bone instanceof T.Bone)) return
    const bind = bone.getWorldQuaternion(new T.Quaternion()).premultiply(world).normalize()
    const inv = bind.clone().invert()
    return (lift: number, turn = 0, roll = 0) => {
      if (!lift && !turn && !roll) return
      angles.set(roll * rad, turn * rad, lift * rad, 'YZX')
      delta.setFromEuler(angles).premultiply(inv).multiply(bind)
      bone.quaternion.multiply(delta).normalize()
    }
  }
  const defend = createDefense(root, sampler, clips, joint)
  const throat = joint('neck1'),
    paw = joint('handR')
  const neck = joint('neck2'),
    head = joint('head'),
    jaw = joint('jaw')
  const near = joint('upperarmL'),
    far = joint('upperarmR')
  const tucked = joint('forearmR')
  const nearLeg = joint('thighL'),
    farLeg = joint('thighR')
  const trail = joint('tail2')
  const baseTail = joint('tail3'),
    tail = joint('tail4'),
    tip = joint('tail5')
  sampler.pose('idle', 0)
  const floor = support(root)
  const ground = floor()
  if (flying) sampler.pose('hover', 0)
  const altitude = flying ? ground - floor() : 0
  sampler.pose('idle', 0)
  /** severity is the share of maximum life. Only lethal holds the final pose. */
  function sample(air: boolean, severity: number, lethal: boolean, phase: number) {
    const t = unit(phase),
      s = unit(severity)
    const elevated = air && flying
    root.position.set(0, 0, 0)
    root.rotation.set(0, 0, 0)
    const base = elevated ? 'hover' : 'idle'
    if (!t || (!lethal && (t === 1 || !s))) {
      sampler.pose(base, 0)
      return 0
    }

    // A weak finishing hit still causes a collapse, but gets no extra launch.
    const force = s ** 0.85
    const hit = pulse(t, 0, lethal ? 0.12 : 0.18, lethal ? 0.38 : 0.49) * force
    const lag = pulse(t, 0.08, lethal ? 0.23 : 0.33, lethal ? 0.44 : 0.68) * force
    const sag = lethal ? step(t, 0.24, fallContact) : force * pulse(t, 0.23, 0.51, 0.9)
    const roll = lethal ? step(t, 0.17, fallContact) : 0
    const settle = lethal ? pulse(t, fallContact, 0.65, 0.81) : 0
    if (elevated) {
      if (lethal) sampler.pose('hover', 0.64 * t, 'idle', 0, step(t, 0.23, 0.47))
      // One wingbeat. Correct the small left/right asymmetry of half a
      // hover cycle at the exact pose shared by glide and hover.
      else if (gliding) sampler.pose('hover', t * 0.5, 'glide', 1, step(t, 0.965, 1))
      else sampler.pose('hover', t)
    } else {
      sampler.pose('idle', 0, startled ? 'startle' : undefined, 0.2 + 0.19 * step(t, 0.06, 0.43), 0.82 * lag)
    }
    throat?.(0, -6 * roll, 5 * roll)
    neck?.(3 * hit - 3 * sag, -5 * roll, 9 * roll)
    head?.(9 * hit - 8 * sag + 4 * settle, -12 * roll, 5 * lag - 7 * roll)
    // Fold the weight-bearing legs farther than the upper pair.
    const curl = lethal ? step(t, 0.18, fallContact) - 0.17 * settle : 0
    near?.(-14 * curl, 0, -14 * curl)
    far?.(5 * curl, 0, 10 * curl)
    tucked?.(6 * curl, 0, 8 * curl)
    paw?.(8 * curl, 0, 12 * curl)
    nearLeg?.(9 * curl, 0, -13 * curl)
    farLeg?.(-6 * curl, 0, 8 * curl)
    jaw?.(-10 * hit - 2 * lag)
    // The tail tip drags behind, bounces once and comes to rest last.
    const fall = lethal ? 0.9 * step(t, 0.41, 0.69) - 0.18 * pulse(t, 0.69, 0.76, 0.95) : 0
    trail?.(7 * fall, 0, 0)
    baseTail?.(7 * fall, 0, 6 * fall)
    tail?.(4 * lag - 3 * sag + 11 * fall, 0, 6 * hit + 16 * fall)
    tip?.(6 * lag - 4 * sag + 10 * fall, 0, 7 * lag + 11 * fall)

    const retreat = lethal
      ? step(t, 0, 0.44) + 0.13 * step(t, 0.44, 0.73)
      : step(t, 0, 0.3) - step(t, 0.4, 0.85)
    const pitch = 14 * hit - 3 * sag - 5 * roll + 1.2 * settle
    const yaw = 6 * lag + 37 * roll
    const bank = lethal ? 91 * roll - 5 * settle + 2 * pulse(t, 0.68, 0.76, 0.88) : elevated ? -10 * lag : 0
    root.rotation.set(bank * rad, yaw * rad, pitch * rad, 'YZX')
    const lift = elevated && !lethal ? 0 : floor() - ground
    const hop = lethal
      ? force * (elevated ? 0.17 : 0.54) * bounce(t, 0, fallContact) + 0.16 * bounce(t, fallContact, 0.71)
      : force * force * (0.33 * bounce(t, 0, 0.45) + 0.14 * bounce(t, 0.45, 0.85))
    // Accelerate from the actual hover height to the common floor.
    const clearance = elevated && lethal ? altitude * (1 - unit(t / fallContact) ** 2) : 0
    const offset = elevated && !lethal ? 0.53 * hit - 0.56 * lag : lift + hop + clearance
    // Rotate about the torso horizontally, using ground probes for height.
    root.position.set(0, -1.87, 0).applyQuaternion(root.quaternion)
    root.position.x -= 1.04 * force * retreat
    root.position.y = offset
    if (lethal) return step(t, 0, 0.065)
    return Math.min(1, 3.4 * force) * pulse(t, 0, 0.1, 0.52)
  }
  // An ordinary unit yields in place. Keep the wings moving at their
  // usual cadence while the head drops. Never roll into another lane.
  function yieldPose(air: boolean, strength: number, phase: number) {
    const t = unit(phase),
      s = unit(strength)
    const push = pulse(t, 0, 0.19, 0.64) * s
    const fold = step(t, 0.13, 0.92)
    root.rotation.set(0, 0, 0)
    root.position.set(-0.5 * s * step(t, 0, 0.36), air ? -0.88 * fold : 0, 0)
    if (air && flying) sampler.pose('hover', 0.25 * t)
    else sampler.pose('idle', 0, clips.some((c) => c.name === 'takeoff') ? 'takeoff' : undefined, 0.18, fold)
    throat?.(2 * push - 6 * fold)
    neck?.(5 * push - 9 * fold)
    head?.(8 * push - 15 * fold)
    jaw?.(-7 * push)
    tail?.(6 * push - 4 * fold)
    return step(t, 0, 0.19)
  }
  function rest(air: boolean, phase: number) {
    root.position.set(0, 0, 0)
    root.rotation.set(0, 0, 0)
    sampler.pose(air && flying ? 'hover' : 'idle', unit(phase))
  }
  return { defend, rest, sample, yieldPose, dispose: sampler.dispose }
}
