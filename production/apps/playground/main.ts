/**
 * Dragon Playground: the first place a rigged dragon is seen moving, and where
 * a real phone says how many it can carry. The interface is Norwegian because
 * the owner uses it. It is a workshop tool, not the game.
 */
import * as T from 'three'
import type { Face } from './face.ts'
import { isAirClip } from './flight.ts'
import { type Actor, actor, type Dragon, load } from './herd.ts'
import { layerControls } from './layer-controls.ts'

type Packed = {
  id: string
  title: string
  walkSpeed: number
  glb: string
  motions: NonNullable<Dragon['motions']>
  eyes?: Face
}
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
const layers = layerControls(at('#layers'), herd)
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
  const made = await load(bytes.buffer, p.walkSpeed, p.eyes, p.motions)
  loaded.set(p.id, made)
  return made
}

async function fill() {
  const wanted = count === 1 ? [chosen] : Array.from({ length: count }, (_, i) => PACKED[i % PACKED.length])
  const made = await Promise.all(wanted.filter((p) => p !== undefined).map(dragon))
  const common = made[0]?.clips.filter((c) => made.every((d) => d.clips.some((k) => k.name === c.name))) ?? []
  if (!common.some((c) => c.name === clip)) clip = 'idle'
  for (const b of motionButtons) b.hidden = !common.some((c) => c.name === b.value)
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
    if (d.motions?.find((m) => m.name === clip)?.loop) a.update(i * 0.37)
    scene.add(a.root)
    herd.push(a)
  })
  layers.bind(measuring)
  blink.hidden = !made.some((d) => d.eyes)
  mark()
}

const blink = at<HTMLButtonElement>('#blink')
blink.onclick = () => {
  if (!measuring) for (const a of herd) a.blink()
}

function buttons<V>(row: string, options: [V, string][], picked: () => V, pick: (v: V) => void) {
  const box = at<HTMLElement>(row)
  for (const [value, label] of options) {
    const b = document.createElement('button')
    b.type = 'button'
    b.value = String(value)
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
const labels = new Map(
  Object.entries({
    idle: 'Hvile',
    walk: 'Gå',
    bite: 'Bite',
    flap: 'Slå med vingene',
    curious: 'Nysgjerrig',
    startle: 'Skvetter',
    takeoff: 'Lett',
    hover: 'Svev',
    flight: 'Fly',
    glide: 'Gli',
    landing: 'Land',
  }),
)
buttons(
  '#clips',
  [...new Set(PACKED.flatMap((p) => p.motions.map((m) => m.name)))].map((name) => [
    name,
    labels.get(name) ?? name,
  ]),
  () => clip,
  (c) => {
    clip = c
    for (const a of herd) a.play(c)
  },
)
const motionButtons = at<HTMLElement>('#clips').querySelectorAll('button')
const motionTitle = at<HTMLElement>('#clips legend')
const airStatus = new Map(
  Object.entries({ takeoff: 'Letter', hover: 'Svever', flight: 'Flyr', glide: 'Glir', landing: 'Lander' }),
)
motionTitle.setAttribute('aria-live', 'polite')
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
  if (!old || measuring) return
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
  if (measuring) return
  view.far = Math.min(2.5, Math.max(0.3, view.far * k))
}

const times: number[] = []
const work: number[] = []
let last = performance.now()
let sharpest = 2
let airView = 0
function frame(now: number) {
  requestAnimationFrame(frame)
  const dt = Math.min(0.1, (now - last) / 1000)
  if (times.push(now - last) > 2000) times.shift()
  last = now
  const width = canvas.clientWidth
  const height = canvas.clientHeight
  const sharp = Math.min(devicePixelRatio, sharpest)
  if (canvas.width !== Math.round(width * sharp) || canvas.height !== Math.round(height * sharp)) {
    renderer.setPixelRatio(sharp)
    renderer.setSize(width, height, false)
    camera.aspect = width / height
  }
  const began = performance.now()
  for (const a of herd) a.update(dt * speed)
  layers.update()
  const playing = herd[0]?.playing
  if (clip === 'takeoff' && playing === 'hover' && herd.every((a) => a.playing === 'hover')) {
    clip = 'hover'
    mark()
  } else if (clip !== 'idle' && playing === 'idle' && herd.every((a) => a.playing === 'idle')) {
    clip = 'idle'
    mark()
  }
  // Buttons show the request, the legend shows what the dragon is doing while it waits.
  const status = count === 1 && playing && airStatus.get(playing)
  const title = status ? `Bevegelse · ${status}` : 'Bevegelse'
  if (motionTitle.textContent !== title) motionTitle.textContent = title
  // The ground moves under the dragon as fast as its feet push it back.
  if (playing === 'walk' && count === 1 && chosen)
    ground.position.x = (ground.position.x - chosen.walkSpeed * dt * speed) % 1.5
  // The rig supplies all lift. Ease the camera out to keep the wingtips in view.
  airView = T.MathUtils.damp(airView, herd.some((a) => isAirClip(a.playing)) ? 1 : 0, 5, dt * speed)
  const wide = Math.ceil(Math.sqrt(count))
  const reach = ((count === 1 ? 7.4 : 5.2 * wide + 5) + 1.1 * airView) * Math.max(1, 1 / camera.aspect)
  const far = (reach * view.far) / Math.tan((camera.fov * Math.PI) / 360) / 2
  const middle = (count === 1 ? 2 : 1) + 0.95 * airView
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

let lost = false
const crash = new Promise<never>((_, stop) => {
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault()
    lost = true
    note.textContent =
      'Telefonen gikk tom for grafikkminne. Send meg et skjermbilde av dette, og last siden på nytt.'
    stop(new Error('The graphics were lost'))
  })
})
crash.catch(() => {})

/** One line of numbers for the herd that is shown now. */
async function sample(label: string, ms = 4000) {
  await wait(1200)
  times.length = 0
  work.length = 0
  await wait(ms)
  const sorted = times.toSorted((a, b) => a - b)
  const mean = sorted.reduce((s, t) => s + t, 0) / Math.max(1, sorted.length)
  const late = sorted.filter((t) => t > 34).length / Math.max(1, sorted.length)
  const busy = work.reduce((s, t) => s + t, 0) / Math.max(1, work.length)
  const { calls, triangles } = renderer.info.render
  const line = `${label}: ${Math.round(1000 / mean)} bilder/s, ${Math.round(late * 100)} % for sene, prosessor ${busy.toFixed(1)} ms, ${triangles} trekanter, ${calls} tegnekall`
  // A steady 30 with an idle processor is the phone holding back, not a slow phone.
  const held = mean > 31 && mean < 36 && busy < 8 && late < 0.1
  return held ? `${line} (låst til 30, slå av strømsparing)` : line
}

/** A screen that has crashed still counts frames, and very fast ones, so a crash ends every wait. */
const wait = (ms: number) => Promise.race([new Promise((ok) => setTimeout(ok, ms)), crash])
at<HTMLButtonElement>('#measure').onclick = async (e) => {
  const button = e.currentTarget as HTMLButtonElement
  if (measuring) return
  measuring = true
  button.disabled = true
  const before = { count, clip, speed, ...view }
  // Always the same picture, so two phones can be compared.
  Object.assign(view, { yaw: 0.6, tilt: 0.16, far: 1 })
  clip = 'walk'
  speed = 1
  const lines: string[] = []
  try {
    await measure(lines)
  } catch (e) {
    lines.push(`Stoppet med ${count} ${count === 1 ? 'drage' : 'drager'}${lost ? ': grafikken krasjet' : ''}`)
    result.textContent = lines.join('\n')
    if (!lost) note.textContent = 'Målingen stoppet. Ta et skjermbilde og send meg.'
    console.error(e)
    if (lost) return
  }
  sharpest = 2
  count = before.count
  clip = before.clip
  speed = before.speed
  Object.assign(view, { yaw: before.yaw, tilt: before.tilt, far: before.far })
  measuring = false
  await fill()
  button.disabled = false
}

async function measure(lines: string[]) {
  for (const n of [1, 3, 6, 10]) {
    count = n
    note.textContent = `Måler med ${n} ${n === 1 ? 'drage' : 'drager'} …`
    await fill()
    lines.push(await sample(String(n)))
    result.textContent = lines.join('\n')
  }
  // Faster with fewer pixels means the screen is the limit, not the dragons.
  count = 6
  await fill()
  note.textContent = 'Måler seks drager med færre piksler …'
  sharpest = 1
  lines.push(await sample('6, færre piksler'))
  sharpest = 2
  note.textContent = 'Måler seks drager i ett minutt, for å se om telefonen blir varm …'
  lines.push(await sample('6, etter ett minutt', 60_000))
  const gl = renderer.getContext()
  const info = gl.getExtension('WEBGL_debug_renderer_info')
  const chip = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : 'ukjent'
  lines.push(
    `Skjerm ${canvas.width} × ${canvas.height}, ${renderer.info.memory.textures} teksturer, grafikk: ${chip}`,
  )
  result.textContent = lines.join('\n')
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
