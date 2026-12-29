// Dragon Isles · adapted from Claude’s Drake Adult motion 4 player.
// The inspector owns time and looping. The verified amber exports share
// an eye layout, skeleton and gait. A new export needs a new calibration.
import { closure, eyes, gaze } from './drake-eyes.mjs'

const supported = new Set([
  '76c87f03af28b4174f88ca7b4d9a06317342070382025e531a8efacef4bc94f6',
  'b0fbafdecf83b5ea1b5a8cbd4cdb7cab3783f87386a888e957e2764f5a80ab38',
  '6259377b004a46d232ab5826b44f0af8a4db34cbb9ead0bf34ee20f2bb33ee26',
])
const WALK_SPEED = 0.6591
const FADE = 0.3
const STEP = 0.24,
  HIGH = 0.13,
  NEAR = 0.02 // a corrective step: seconds, height, and the error it does not bother with
const LEGS = [
  ['upperarm', 'forearm', 'hand', 'L'],
  ['thigh', 'shin', 'hock', 'R'],
  ['upperarm', 'forearm', 'hand', 'R'],
  ['thigh', 'shin', 'hock', 'L'],
]
const smooth = (x) => {
  const k = Math.min(Math.max(x, 0), 1)
  return k * k * (3 - 2 * k)
}

export function drakePlayer(T, root, clips, rigHash) {
  if (!supported.has(rigHash)) return null
  const mesh = root.getObjectByProperty('isSkinnedMesh', true)
  const bone = (name) => mesh.skeleton.getBoneByName(T.PropertyBinding.sanitizeNodeName(name))
  const mixer = new T.AnimationMixer(root)
  const actions = new Map(clips.map((clip) => [clip.name, mixer.clipAction(clip)]))
  const eye = eyes(T, mesh.material)
  let manual = -1, automatic = [0, 0, 0]
  const apply = () => {
    eye.look(automatic[0], automatic[1])
    eye.blink(Math.max(automatic[2], closure(manual)))
  }
  const blink = {
    get active() { return manual >= 0 },
    trigger() { manual = 0 },
    update(dt) {
      if (manual < 0) return
      manual += dt
      if (manual >= 0.28) manual = -1
      apply()
    },
    pose(clip, phase) {
      automatic = gaze(clip, phase * (actions.get(clip)?.getClip().duration || 0))
      apply()
    },
    dispose: eye.dispose,
  }
  // Calculate in model units, even in an equal-height side-by-side view.
  const V = () => new T.Vector3()
  const origin = new T.Matrix4()
  const at = (b) => V().setFromMatrixPosition(b.matrixWorld).applyMatrix4(origin)
  root.updateMatrixWorld(true)
  origin.copy(root.matrixWorld).invert()
  const legs = LEGS.map(([a, b, c, s]) => {
    const [top, mid, end] = [a, b, c].map((n) => bone(`${n}.${s}`))
    return {
      top,
      mid,
      end,
      l1: at(top).distanceTo(at(mid)),
      l2: at(mid).distanceTo(at(end)),
      ground: at(end).y,
      off: V(),
      from: V(),
      step: -1,
      last: V(),
    }
  })
  let now = null, last = 0, held = false, travel = 0, fade = 1
  let blendTime = FADE, fromSpeed = 0, fromGaze = automatic
  const q = new T.Quaternion(),
    p1 = V(),
    p2 = V(),
    p3 = V(),
    a = V(),
    b = V(),
    c = V()
  function turnWorld(x, r) {
    // turns a joint about itself, in the world's directions
    const m = x.getWorldQuaternion(new T.Quaternion()),
      up = x.parent.getWorldQuaternion(new T.Quaternion()).invert()
    x.quaternion.copy(up.multiply(r.clone().multiply(m)))
    x.updateMatrixWorld(true)
  }
  function reach(l, goal) {
    // two bones to a goal, the knee keeps the side it has, the paw keeps its turn
    const paw = l.end.getWorldQuaternion(new T.Quaternion())
    p1.copy(at(l.top))
    p2.copy(at(l.mid))
    p3.copy(at(l.end))
    c.copy(goal).sub(p1)
    const d = Math.min(Math.max(c.length(), Math.abs(l.l1 - l.l2) * 1.001), (l.l1 + l.l2) * 0.9995)
    a.copy(p1).sub(p2)
    b.copy(p3).sub(p2)
    const have = a.angleTo(b),
      want = Math.acos(Math.min(Math.max((l.l1 ** 2 + l.l2 ** 2 - d * d) / (2 * l.l1 * l.l2), -1), 1))
    const axis = V().crossVectors(a, b),
      firm = axis.length() / (a.length() * b.length())
    axis.normalize()
    if (firm < 0.02 || (l.axis && axis.dot(l.axis) < 0)) axis.copy(l.axis ?? axis)
    else {
      l.axis ??= V()
      l.axis.copy(axis)
    }
    turnWorld(l.mid, q.setFromAxisAngle(axis, want - have))
    p3.copy(at(l.end))
    turnWorld(l.top, q.setFromUnitVectors(a.copy(p3).sub(p1).normalize(), c.normalize()))
    l.end.quaternion.copy(l.end.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(paw))
    l.end.updateMatrixWorld(true)
  }

  function paws(dt) {
    let busy = legs.some((l) => l.step >= 0)
    for (const l of legs) {
      const p = at(l.end)
      // Once a foot has rejoined the clip, do not lock it again just because
      // another leg is still recovering. Each corrective step must finish.
      if (fade >= 1 && l.step < 0 && l.off.lengthSq() < 1e-6) {
        l.off.set(0, 0, 0)
        l.last.copy(p)
        l.stood = p.y < l.ground + 0.04
        continue
      }
      const down = p.y < l.ground + 0.012
      if (l.step < 0 && l.stood) {
        // Keep the paw over the point on the ground it stood on last frame.
        l.off.copy(l.last).sub(p)
        l.off.x -= travel * dt
        l.off.y = Math.max(l.ground - p.y, 0)
      }
      if (l.step < 0 && l.stood && l.off.lengthSq() > 1e-10) {
        const swing = !down && now === 'walk' && travel > WALK_SPEED * 0.5,
          // Vertical compensation alone is not a reason to take a step.
          far = Math.hypot(l.off.x, l.off.z)
        const long = at(l.top).distanceTo(p.clone().add(l.off)) > (l.l1 + l.l2) * 0.998
        // Usually wait for the next swing. A restarted walk can put the
        // planted foot beyond reach before then, so let it step early.
        if (swing || (far > NEAR && ((!busy && now !== 'walk') || long))) {
          l.step = 0
          l.from.copy(p).add(l.off)
          if (!swing) busy = true
        } else if (far <= NEAR && fade >= 1) l.off.multiplyScalar(Math.exp(-dt * 9))
      }
      if (l.step >= 0) {
        l.step += dt / STEP
        const k = smooth(l.step)
        l.off.copy(l.from).sub(p) // from the spot it stood on to wherever the movement wants it now
        const far = l.off.length()
        l.off.multiplyScalar(1 - k)
        l.from.x -= travel * dt
        // A blended ankle can be below the floor. Start the step at ground level.
        l.off.y = Math.max(l.off.y, l.ground - p.y)
        l.off.y += HIGH * Math.sin(Math.PI * Math.min(l.step, 1)) * Math.min(1, far / 0.25)
        if (l.step >= 1) {
          l.step = -1
          l.off.set(0, 0, 0)
        }
      }
      // Also cover the frame in which the step finishes and clears its offset.
      if (p.y + l.off.y < l.ground) l.off.y = l.ground - p.y
      if (l.off.lengthSq() > 1e-10) reach(l, p.clone().add(l.off))
      l.last.copy(at(l.end))
      l.stood = l.last.y < l.ground + 0.04 && l.step < 0
    }
    if (fade >= 1 && legs.every((l) => l.off.lengthSq() < 1e-6 && l.step < 0)) held = false
  }

  // Blend from the last visible pose instead of finishing an interrupted
  // bite during the fade. A second interruption starts from that blend.
  // Restore mixer outputs before sampling again. Three skips unchanged
  // values, so leaving an IK correction in place would accumulate drift.
  const capture = () => mesh.skeleton.bones.map((b) => ({
    b, p: b.position.clone(), q: b.quaternion.clone(), s: b.scale.clone(),
  }))
  const save = (pose) => {
    for (const { b, p, q, s } of pose) {
      p.copy(b.position)
      q.copy(b.quaternion)
      s.copy(b.scale)
    }
  }
  const from = capture(), sampled = capture()
  function reset() {
    held = false
    fade = 1
    for (const l of legs) {
      l.off.set(0, 0, 0)
      l.axis = undefined
      l.step = -1
    }
  }
  function play(name, t, playing = true) {
    const action = actions.get(name)
    if (!action) return
    const change = now !== name
    let dt = change ? t : t - last
    // Pausing, redrawing the camera and blinking must preserve a partial fade.
    if (!change && dt === 0) return
    if (dt < 0) dt += action.getClip().duration
    // Inspector caps a live frame at 100 ms and playback speed at 1.5×.
    // A seek or jump samples the exact clip without previous foot offsets.
    if (!playing || !now || dt < 0 || dt > 0.16) reset()
    else if (change) {
      // Allow extra time to unpivot only once the body has started turning.
      blendTime = now === 'turn' && last > 0.16 ? 0.4 : FADE
      save(from)
      // The visible pose already includes any partial step. Do not apply its
      // old trajectory a second time if the owner changes clips mid-stride.
      for (const l of legs) {
        l.step = -1
        l.off.set(0, 0, 0)
        l.stood = l.last.y < l.ground + 0.04
      }
      fromSpeed = travel
      fromGaze = automatic
      fade = 0
      held = true
    }

    for (const { b, p, q, s } of sampled) {
      b.position.copy(p)
      b.quaternion.copy(q)
      b.scale.copy(s)
    }
    if (change) {
      mixer.stopAllAction()
      action.reset().play()
      now = name
    }
    last = t
    action.time = t % action.getClip().duration
    mixer.update(0)
    save(sampled)
    if (fade < 1) fade = Math.min(fade + dt / blendTime, 1)
    const k = smooth(fade)
    if (fade < 1) for (const { b, p, q, s } of from) {
      b.position.lerp(p, 1 - k)
      b.quaternion.slerp(q, 1 - k)
      b.scale.lerp(s, 1 - k)
    }
    automatic = gaze(name, action.time)
    if (fade < 1) automatic = automatic.map((x, i) => fromGaze[i] * (1 - k) + x * k)
    apply()
    travel = fromSpeed * (1 - k) + (name === 'walk' ? WALK_SPEED * k : 0)
    root.updateWorldMatrix(true, true)
    origin.copy(root.matrixWorld).invert()
    if (held) paws(dt)
    else for (const l of legs) {
      l.last.copy(at(l.end))
      l.stood = l.last.y < l.ground + 0.04
    }
  }
  // A comparison pane can lack a new clip. Repeated play('idle', 0) would
  // hold the first frame of the crossfade, even with the jaw fully open.
  function rest() {
    if (now === 'idle' && last === 0 && fade === 1 && !held) return
    now = null
    play('idle', 0, false)
  }
  return {
    play, rest, blink, framing: { x: 2.12, y: 2.77, scale: 1.06 },
    get travel() { return travel },
    dispose() {
      blink.dispose()
      mixer.stopAllAction()
      mixer.uncacheRoot(root)
    },
  }
}
