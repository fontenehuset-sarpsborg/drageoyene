// Two-segment ground contacts, in model units and independent of pane scale.
// Only used for skeletons with an explicit leg map and measured stride.
const smooth = (x) => {
  const k = Math.min(Math.max(x, 0), 1)
  return k * k * (3 - 2 * k)
}

export function grounded(T,root,mesh,{speed:WALK_SPEED,step:STEP,high:HIGH,near:NEAR,legs:LEGS}) {
  const bone = (name) => mesh.skeleton.getBoneByName(T.PropertyBinding.sanitizeNodeName(name))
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
  let held=false,travel=0,fromSpeed=0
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

  function paws(dt,now,fade) {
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

  function reset() {
    held=false
    for (const l of legs) {
      l.off.set(0, 0, 0)
      l.axis = undefined
      l.step = -1
    }
  }
  function interrupt(){
    // The visible pose already includes any partial step. Do not apply its
    // old trajectory a second time if the owner changes clips mid-stride.
    for (const l of legs) {
      l.step = -1
      l.off.set(0, 0, 0)
      l.stood = l.last.y < l.ground + 0.04
    }
    fromSpeed = travel
    held=true
  }
  function correct(name,dt,k){
    travel = fromSpeed * (1 - k) + (name === 'walk' ? WALK_SPEED * k : 0)
    root.updateWorldMatrix(true, true)
    origin.copy(root.matrixWorld).invert()
    if (held) paws(dt,name,k)
    else for (const l of legs) {
      l.last.copy(at(l.end))
      l.stood = l.last.y < l.ground + 0.04
    }
  }
  return {reset, interrupt, correct, get held(){return held}, get travel(){return travel}}
}
