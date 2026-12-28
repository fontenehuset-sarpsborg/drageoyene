/**
 * Fingers on the picture. One finger that starts on a part shapes it. One
 * finger anywhere else turns the dragon. Two fingers always mean the camera,
 * and throw away a shape change that had just begun.
 */
export function gestures(el, on) {
  const fingers = new Map()
  let mode = null
  let held = null
  let grip = null
  let origin = null
  let last = null
  let gap = 0
  let speed = 0
  const slack = (e) => (e.pointerType === 'mouse' ? 4 : 8)
  const spot = (e) => {
    const r = el.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top, t: e.timeStamp }
  }
  const spread = () => {
    const [a, b] = [...fingers.values()]
    return { gap: Math.hypot(a.x - b.x, a.y - b.y) || 1, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }
  }
  function down(e) {
    if (e.button || fingers.size > 1) return
    e.preventDefault()
    el.focus?.({ preventScroll: true, focusVisible: false })
    try {
      el.setPointerCapture(e.pointerId)
    } catch {}
    const p = spot(e)
    fingers.set(e.pointerId, p)
    if (fingers.size === 2) {
      if (mode === 'shape') on.cancel()
      el.classList.remove('shaping')
      mode = 'pinch'
      last = spread()
      gap = last.gap
      return
    }
    origin = last = p
    speed = 0
    held = on.down(p.x, p.y)
    mode = 'wait'
  }
  function move(e) {
    if (!fingers.has(e.pointerId)) return
    const p = spot(e)
    fingers.set(e.pointerId, p)
    if (mode === 'pinch') {
      if (fingers.size < 2) return
      const now = spread()
      on.pinch(now.gap / gap)
      on.turn(now.x - last.x, now.y - last.y)
      gap = now.gap
      last = now
      return
    }
    if (mode === 'wait') {
      if (Math.hypot(p.x - origin.x, p.y - origin.y) < slack(e)) return
      if (held?.part) {
        mode = 'shape'
        grip = on.grab(held)
        el.classList.add('shaping')
      } else mode = 'turn'
      // Start from here, so the slack is not felt as a jump.
      origin = last = p
      return
    }
    if (mode === 'shape') on.pull(grip, p.x - origin.x, p.y - origin.y)
    else if (mode === 'turn') {
      on.turn(p.x - last.x, p.y - last.y)
      const dt = Math.max(1, p.t - last.t) / 1000
      speed += ((p.x - last.x) / dt - speed) * 0.4
      last = p
    }
  }
  function end(e, lost) {
    if (!fingers.delete(e.pointerId)) return
    if (mode === 'pinch') {
      if (fingers.size) return
      mode = null
      on.pinched()
      return
    }
    const was = mode
    mode = null
    el.classList.remove('shaping')
    if (was === 'shape') {
      if (lost) on.cancel()
      else on.drop()
    } else if (was === 'turn') on.release(lost || e.timeStamp - last.t > 60 ? 0 : speed)
    else if (was === 'wait' && !lost) on.tap(held)
  }
  const up = (e) => end(e, false)
  const lost = (e) => end(e, true)
  const wheel = (e) => {
    e.preventDefault()
    on.pinch(Math.exp(-e.deltaY * 0.0015))
    on.pinched()
  }
  const stop = (e) => e.preventDefault()
  const list = [
    ['pointerdown', down],
    ['pointermove', move],
    ['pointerup', up],
    ['pointercancel', lost],
    ['lostpointercapture', lost],
    ['wheel', wheel],
    ['contextmenu', stop],
  ]
  for (const [name, f] of list) el.addEventListener(name, f, { passive: false })
  return () => {
    for (const [name, f] of list) el.removeEventListener(name, f)
  }
}
