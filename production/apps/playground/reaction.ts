import * as T from 'three'
import { createCollapse, fallContact } from './collapse.ts'
import { createDefense } from './defense.ts'
import { createSampler } from './pose.ts'

const { smoothstep: step, DEG2RAD: rad } = T.MathUtils
const unit = (x: number) => (Number.isFinite(x) ? T.MathUtils.clamp(x, 0, 1) : 0)
const pulse = (t: number, start: number, top: number, end: number) => step(t, start, top) - step(t, top, end)
function bounce(t: number, a: number, b: number) {
  const u = unit((t - a) / (b - a))
  return 4 * u * (1 - u)
}

// Bind a small set of contact points once. Find the lowest paw or wing
// again as the elbows fold and the weight moves onto the chest.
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
    for (let roll = 0; roll <= 10; roll += 10)
      for (const pitch of [-15, -8, -3, 0, 3, 8, 15]) {
        up.set(Math.sin(pitch * rad), Math.cos(roll * rad), -Math.sin(roll * rad))
        let height = Infinity
        for (const point of points) height = Math.min(height, point.dot(up))
        for (let i = 0; i < points.length; i++)
          if ((points[i]?.dot(up) ?? Infinity) < height + 0.035) ids.add(i)
      }
    // Include pads that can touch down between the original low points.
    let bottom = Infinity
    for (const point of points) bottom = Math.min(bottom, point.y)
    for (const [i, p] of points.entries()) if (p.y < bottom + 0.12) ids.add(i)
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
  const collapse = createCollapse(root, sampler, joint)
  const neck = joint('neck2'),
    head = joint('head'),
    jaw = joint('jaw')
  const tail = joint('tail4'),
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

    if (lethal) {
      const closed = collapse(elevated, s, t)
      const drop = unit(t / fallContact)
      const clearance = elevated ? altitude * (1 - drop * drop) : 0
      const slide = step(t, 0, elevated ? fallContact : 0.27)
      root.position.set(-0.55 * s * slide, floor() - ground + clearance, 0)
      return closed
    }
    const force = s ** 0.85
    const hit = pulse(t, 0, 0.18, 0.49) * force
    const lag = pulse(t, 0.08, 0.33, 0.68) * force
    const sag = force * pulse(t, 0.23, 0.51, 0.9)
    if (elevated) {
      // Correct the small left/right asymmetry at the end of one wingbeat.
      if (gliding) sampler.pose('hover', t * 0.5, 'glide', 1, step(t, 0.965, 1))
      else sampler.pose('hover', t)
    } else {
      sampler.pose('idle', 0, startled ? 'startle' : undefined, 0.2 + 0.19 * step(t, 0.06, 0.43), 0.82 * lag)
    }
    neck?.(3 * hit - 3 * sag)
    head?.(9 * hit - 8 * sag, 0, 5 * lag)
    jaw?.(-10 * hit - 2 * lag)
    tail?.(4 * lag - 3 * sag, 0, 6 * hit)
    tip?.(6 * lag - 4 * sag, 0, 7 * lag)
    const retreat = step(t, 0, 0.3) - step(t, 0.4, 0.85)
    root.rotation.set(elevated ? -10 * lag * rad : 0, 6 * lag * rad, (14 * hit - 3 * sag) * rad, 'YZX')
    const hop = force * force * (0.33 * bounce(t, 0, 0.45) + 0.14 * bounce(t, 0.45, 0.85))
    const offset = elevated ? 0.53 * hit - 0.56 * lag : floor() - ground + hop
    root.position.set(0, -1.87, 0).applyQuaternion(root.quaternion)
    root.position.x -= 1.04 * force * retreat
    root.position.y = offset
    return Math.min(1, 3.4 * force) * pulse(t, 0, 0.1, 0.52)
  }
  function rest(air: boolean, phase: number) {
    root.position.set(0, 0, 0)
    root.rotation.set(0, 0, 0)
    sampler.pose(air && flying ? 'hover' : 'idle', unit(phase))
  }
  return { defend, rest, sample, dispose: sampler.dispose }
}
