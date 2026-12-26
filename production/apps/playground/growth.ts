import { first, type Growth, motions, order } from './growthPlan.ts'
import { createGrowthStage } from './growthStage.ts'
import { looks } from './recipe.ts'

function byId<T extends HTMLElement = HTMLElement>(id: string) {
  const el = document.getElementById(id)
  if (!el) throw Error(`Missing control ${id}`)
  return el as T
}
const canvas = byId<HTMLCanvasElement>('growth-view')
const band = byId('band')
const notice = byId('notice')
const play = byId<HTMLButtonElement>('play')
const time = byId<HTMLInputElement>('time')
const clock = byId('clock')
const scale = byId<HTMLButtonElement>('sizing')
const head = byId('face')
const shadow = byId('shadow')
const motion = byId<HTMLSelectElement>('motion')
const look = byId<HTMLSelectElement>('look')
const point = byId('scale-note')
const angles = document.querySelectorAll<HTMLButtonElement>('button[data-angle]')
const ages = document.querySelectorAll<HTMLButtonElement>('button[data-stage]')
const bar = band.nextElementSibling
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const g: Growth = { ...first, reduced: reduced.matches }
let paused = g.reduced,
  disposed = false,
  raf = 0,
  last = 0
let stage: Awaited<ReturnType<typeof createGrowthStage>> | undefined
let strip = 0,
  gap = 0
const player = () => {
  play.textContent = paused ? 'Spill' : 'Pause'
}
const duration = () => {
  if (g.motion === 'sleep') return 24
  if (g.motion === 'takeoff' || g.motion === 'land') return 2.8
  return stage?.durations.get(g.motion) ?? 6
}
const stamp = () => {
  const value = `${g.time.toFixed(1).replace('.', ',')} s`
  if (clock.textContent !== value) {
    clock.textContent = value
    time.setAttribute('aria-valuetext', value)
  }
  time.value = String(Math.round((g.time / duration()) * 600))
}
function schedule() {
  if (!disposed && !document.hidden && stage && !raf) raf = requestAnimationFrame(paint)
}
function paint(now: number) {
  raf = 0
  if (!stage || disposed || document.hidden) return
  if (!paused && last) {
    g.time += Math.min(0.08, (now - last) / 1000)
    const end = duration()
    if (g.time >= end) {
      if (g.motion === 'takeoff' || g.motion === 'land') {
        g.time = end
        paused = true
        player()
      } else g.time %= end
    }
    stamp()
  }
  last = now
  stage.render(g, strip, gap)
  notice.hidden = true
  if (!paused) schedule()
}
function resize() {
  strip = band.getBoundingClientRect().height
  gap = bar?.getBoundingClientRect().height ?? 46
  schedule()
}
const observer = new ResizeObserver(resize)
function press(b: HTMLElement, on: boolean) {
  b.setAttribute('aria-pressed', String(on))
}
function select() {
  for (const b of ages) press(b, b.dataset.stage === g.selected)
  const age = g.selected.charAt(0).toUpperCase() + g.selected.slice(1)
  canvas.setAttribute('aria-label', `Baby, Young og Adult øverst. ${age} i stort bilde under.`)
  schedule()
}
function framing() {
  press(scale, g.equal)
  press(head, g.head)
  scale.disabled = g.head
  point.textContent = g.head
    ? 'Alle hoder vises i nærbilde. Slå av Hode for å sammenligne høyden.'
    : g.equal
      ? 'Figurene har omtrent lik høyde i hvile. Sammenlign snute, vinger og poter.'
      : 'Øverst ser du foreslått størrelse. Slå på Lik høyde for å sammenligne kroppsform.'
  schedule()
}
function rotate(angle: number) {
  g.angle = angle
  for (const b of angles) press(b, Math.cos(angle - Number(b.dataset.angle)) > 0.99995)
  schedule()
}
let startX = 0,
  startY = 0,
  yaw = 0,
  drag: number | undefined
canvas.onpointerdown = (e) => {
  if (!e.isPrimary || e.button !== 0) return
  startX = e.clientX
  startY = e.clientY
  yaw = g.angle
  drag = e.pointerId
  canvas.setPointerCapture(e.pointerId)
}
canvas.onpointermove = (e) => {
  if (e.pointerId === drag && Math.abs(e.clientX - startX) > 3) rotate(yaw + (e.clientX - startX) * 0.014)
}
canvas.onpointerup = (e) => {
  if (e.pointerId !== drag) return
  drag = undefined
  const box = canvas.getBoundingClientRect()
  if (Math.hypot(e.clientX - startX, e.clientY - startY) > 5 || e.clientY - box.top >= strip) return
  const age = order[Math.floor((3 * (e.clientX - box.left)) / box.width)]
  if (age) {
    g.selected = age
    select()
  }
}
canvas.onlostpointercapture = () => {
  drag = undefined
}
for (const b of angles) b.onclick = () => rotate(Number(b.dataset.angle))
for (const b of ages)
  b.onclick = () => {
    const stage = order.find((x) => x === b.dataset.stage)
    if (stage) {
      g.selected = stage
      select()
    }
  }
head.onclick = () => {
  g.head = !g.head
  framing()
}
scale.onclick = () => {
  g.equal = !g.equal
  framing()
}
shadow.onclick = () => {
  g.solid = canvas.classList.toggle('solid')
  press(shadow, g.solid)
  schedule()
}
look.onchange = () => {
  g.look = looks.find((x) => x === look.value) ?? first.look
  schedule()
}
motion.onchange = () => {
  g.motion = motions.find((x) => x === motion.value) ?? first.motion
  g.time = 0
  last = 0
  stamp()
  schedule()
}
time.oninput = () => {
  paused = true
  g.time = (Number(time.value) / 600) * duration()
  stamp()
  player()
  schedule()
}
play.onclick = () => {
  paused = !paused
  if (!paused && g.time >= duration()) {
    g.time = 0
    stamp()
  }
  last = 0
  player()
  schedule()
}
function prefer() {
  g.reduced = reduced.matches
  if (g.reduced) {
    paused = true
    player()
  }
  schedule()
}
function stop() {
  disposed = true
  observer.disconnect()
  reduced.removeEventListener('change', prefer)
  cancelAnimationFrame(raf)
  stage?.dispose()
  stage = undefined
}
canvas.addEventListener('webglcontextlost', (e) => {
  e.preventDefault()
  notice.hidden = false
  notice.textContent = '3D-visningen ble avbrutt. Åpne Vekst på nytt.'
  stop()
})
window.addEventListener('pagehide', (e) => {
  if (!e.persisted) stop()
})
document.addEventListener('visibilitychange', () => {
  last = 0
  if (document.hidden) {
    cancelAnimationFrame(raf)
    raf = 0
  } else schedule()
})
reduced.addEventListener('change', prefer)
player()
stamp()
observer.observe(canvas)
observer.observe(band)
createGrowthStage(canvas)
  .then((view) => {
    if (disposed) {
      view.dispose()
      return
    }
    stage = view
    resize()
  })
  .catch(() => {
    notice.hidden = false
    notice.textContent = 'Kunne ikke vise Classic. Sjekk at WebGL 2 er tilgjengelig, og åpne Vekst på nytt.'
    stop()
  })
