/**
 * Dragon Playground: the first place a rigged dragon is seen moving, and where
 * a real phone says how many it can carry. The interface is Norwegian because
 * the owner uses it. It is a workshop tool, not the game.
 */
import * as T from 'three'
import { type Actor, actor, type Dragon, load } from './herd.ts'

type Packed = { id: string; title: string; walkSpeed: number; glb: string }
declare const PACKED: Packed[]

const at = <E extends Element>(selector: string) => {
  const found = document.querySelector<E>(selector)
  if (!found) throw new Error(`Missing ${selector}`)
  return found
}
const canvas = at<HTMLCanvasElement>('canvas')
const note = at<HTMLElement>('#note')
const result = at<HTMLElement>('#result')
const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true })
const scene = new T.Scene()
const camera = new T.PerspectiveCamera(30, 1, 0.1, 200)
const sun = new T.DirectionalLight('#fff0d8', 2.4)
sun.position.set(4, 9, 7)
const ground = new T.GridHelper(60, 40, '#f9c56a', '#3b6a92')
ground.position.y = 0.005
scene.add(new T.HemisphereLight('#eaf4ff', '#6b6180', 2), sun, ground)

const loaded = new Map<string, Dragon>()
const herd: Actor[] = []
const view = { yaw: 0.6, tilt: 0.16, far: 1 }
let chosen = PACKED[0]
let clip = 'idle'
let count = 1
let measuring = false
let speed = 1

async function dragon(p: Packed): Promise<Dragon> {
  const known = loaded.get(p.id)
  if (known) return known
  const bytes = Uint8Array.from(atob(p.glb), (c) => c.charCodeAt(0))
  const made = await load(bytes.buffer, p.walkSpeed)
  loaded.set(p.id, made)
  return made
}

async function fill() {
  const wanted = count === 1 ? [chosen] : Array.from({ length: count }, (_, i) => PACKED[i % PACKED.length])
  const made = await Promise.all(wanted.filter((p) => p !== undefined).map(dragon))
  for (const a of herd.splice(0)) {
    a.stop()
    scene.remove(a.root)
  }
  const wide = Math.ceil(Math.sqrt(count))
  made.forEach((d, i) => {
    const a = actor(d, measuring)
    a.root.position.set(
      (Math.floor(i / wide) - (Math.ceil(count / wide) - 1) / 2) * 7.5,
      0,
      ((i % wide) - (wide - 1) / 2) * 4.5,
    )
    a.play(clip)
    // Out of step, so the work is spread the way it is in a real scene.
    a.update(i * 0.37)
    scene.add(a.root)
    herd.push(a)
  })
  mark()
}

function buttons<V>(row: string, options: [V, string][], picked: () => V, pick: (v: V) => void) {
  const box = at<HTMLElement>(row)
  for (const [value, label] of options) {
    const b = document.createElement('button')
    b.type = 'button'
    b.textContent = label
    b.onclick = () => {
      if (measuring) return
      pick(value)
      mark()
    }
    marks.push(() => b.setAttribute('aria-pressed', String(picked() === value)))
    box.append(b)
  }
}
const marks: (() => void)[] = []
const mark = () => {
  for (const m of marks) m()
}
buttons(
  '#dragons',
  PACKED.map((p) => [p, p.title]),
  () => chosen,
  (p) => {
    chosen = p
    count = 1
    void fill()
  },
)
buttons(
  '#clips',
  [
    ['idle', 'Hvile'],
    ['walk', 'Gå'],
    ['bite', 'Bite'],
    ['flap', 'Slå med vingene'],
  ],
  () => clip,
  (c) => {
    clip = c
    for (const a of herd) a.play(c)
    if (c === 'bite') clip = 'idle'
  },
)
buttons(
  '#counts',
  [1, 3, 6, 10].map((n) => [n, String(n)]),
  () => count,
  (n) => {
    count = n
    void fill()
  },
)
buttons(
  '#speeds',
  [
    [1, 'Vanlig'],
    [0.25, 'Sakte'],
  ],
  () => speed,
  (s) => {
    speed = s
  },
)

const fingers = new Map<number, { x: number; y: number }>()
canvas.onpointerdown = (e) => {
  fingers.set(e.pointerId, { x: e.clientX, y: e.clientY })
  canvas.setPointerCapture(e.pointerId)
}
canvas.onpointermove = (e) => {
  const old = fingers.get(e.pointerId)
  if (!old) return
  const gap = () => {
    const [a, b] = [...fingers.values()]
    return a && b ? Math.hypot(a.x - b.x, a.y - b.y) : 0
  }
  const before = gap()
  fingers.set(e.pointerId, { x: e.clientX, y: e.clientY })
  if (fingers.size === 1) {
    view.yaw -= (e.clientX - old.x) * 0.01
    view.tilt = Math.min(1.4, Math.max(0, view.tilt + (e.clientY - old.y) * 0.006))
  } else if (before) zoom(before / gap())
}
canvas.onpointerup = canvas.onpointercancel = (e) => {
  fingers.delete(e.pointerId)
}
canvas.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault()
    zoom(Math.exp(e.deltaY * 0.001))
  },
  { passive: false },
)
const zoom = (k: number) => {
  view.far = Math.min(2.5, Math.max(0.3, view.far * k))
}

const times: number[] = []
const work: number[] = []
let last = performance.now()
function frame(now: number) {
  requestAnimationFrame(frame)
  const dt = Math.min(0.1, (now - last) / 1000)
  if (times.push(now - last) > 2000) times.shift()
  last = now
  const width = canvas.clientWidth
  const height = canvas.clientHeight
  const sharp = Math.min(devicePixelRatio, 2)
  if (canvas.width !== Math.round(width * sharp) || canvas.height !== Math.round(height * sharp)) {
    renderer.setPixelRatio(sharp)
    renderer.setSize(width, height, false)
    camera.aspect = width / height
  }
  const began = performance.now()
  for (const a of herd) a.update(dt * speed)
  // The ground moves under the dragon as fast as its feet push it back.
  if (clip === 'walk' && count === 1 && chosen)
    ground.position.x = (ground.position.x - chosen.walkSpeed * dt * speed) % 1.5
  const wide = Math.ceil(Math.sqrt(count))
  const reach = (count === 1 ? 7.4 : 5.2 * wide + 5) * Math.max(1, 1 / camera.aspect)
  const far = (reach * view.far) / Math.tan((camera.fov * Math.PI) / 360) / 2
  const middle = count === 1 ? 2 : 1
  camera.position.set(
    Math.sin(view.yaw) * Math.cos(view.tilt) * far,
    middle + Math.sin(view.tilt) * far,
    Math.cos(view.yaw) * Math.cos(view.tilt) * far,
  )
  camera.lookAt(0, middle, 0)
  camera.updateProjectionMatrix()
  renderer.render(scene, camera)
  if (work.push(performance.now() - began) > 2000) work.shift()
}

const wait = (ms: number) => new Promise((ok) => setTimeout(ok, ms))
at<HTMLButtonElement>('#measure').onclick = async (e) => {
  const button = e.currentTarget as HTMLButtonElement
  if (measuring) return
  measuring = true
  button.disabled = true
  const before = count
  const lines: string[] = []
  for (const n of [1, 3, 6, 10]) {
    count = n
    note.textContent = `Måler med ${n} ${n === 1 ? 'drage' : 'drager'} …`
    await fill()
    await wait(1200)
    times.length = 0
    work.length = 0
    await wait(4000)
    const sorted = times.toSorted((a, b) => a - b)
    const mean = sorted.reduce((s, t) => s + t, 0) / Math.max(1, sorted.length)
    const slow = sorted[Math.floor(sorted.length * 0.95)] ?? 0
    const busy = work.reduce((s, t) => s + t, 0) / Math.max(1, work.length)
    const { calls, triangles } = renderer.info.render
    lines.push(
      `${n}: ${Math.round(1000 / mean)} bilder/s, tregeste ${slow.toFixed(0)} ms, prosessor ${busy.toFixed(1)} ms, ${triangles} trekanter, ${calls} tegnekall`,
    )
    result.textContent = lines.join('\n')
  }
  const gl = renderer.getContext()
  const info = gl.getExtension('WEBGL_debug_renderer_info')
  const chip = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : 'ukjent'
  lines.push(`Skjerm ${canvas.width} × ${canvas.height}, grafikk: ${chip}`)
  result.textContent = lines.join('\n')
  count = before
  measuring = false
  await fill()
  button.disabled = false
  note.textContent = 'Ferdig. Ta et skjermbilde av tallene og send meg.'
}

fill()
  .then(() => {
    note.textContent = 'Dra for å snu. Klyp for å zoome.'
    requestAnimationFrame(frame)
  })
  .catch((e: unknown) => {
    console.error(e)
    note.textContent = 'Dragene kunne ikke vises på denne enheten.'
  })
