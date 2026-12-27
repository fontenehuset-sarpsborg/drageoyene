import { createArena, type View } from './arena.ts'
import { type CombatSettings, combatFrame, type Outcome } from './combat.ts'

const get = <E extends Element = HTMLElement>(selector: string) => {
  const element = document.querySelector<E>(selector)
  if (!element) throw Error(`Missing duel control ${selector}`)
  return element
}
const pressed = (el: Element, active: boolean) => el.setAttribute('aria-pressed', String(active))
const outcomes: Record<Outcome, string> = {
  hit: 'Treff',
  dodge: 'Unnveket',
  block: 'Blokkert',
  critical: 'Kritisk',
}
const shots: [CombatSettings, ...CombatSettings[]] = [
  { attack: 'dash', air: false, outcome: 'hit', level: 38, damage: 22, health: 100 },
  { attack: 'wingBash', air: false, outcome: 'block', level: 41, damage: 35, health: 78 },
  { attack: 'dash', air: false, outcome: 'dodge', level: 34, damage: 37, health: 78 },
  { attack: 'wingBash', air: true, outcome: 'critical', level: 50, damage: 42, health: 78 },
  { attack: 'dash', air: true, outcome: 'hit', level: 50, damage: 36, health: 36 },
  { attack: 'wingBash', air: true, outcome: 'critical', level: 50, damage: 100, health: 100, boss: true },
]

async function start() {
  const canvas = get<HTMLCanvasElement>('canvas')
  const arena = await createArena(canvas)
  const demo = get('#demo')
  const demoLabel = get('#demo span')
  const toggle = get('#toggle')
  const toggleIcon = get('#toggle path')
  const speed = get('#speed')
  const cursor = get<HTMLInputElement>('#cursor')
  const tick = get('#tick')
  const hp = get('#hp')
  const result = get('#result')
  const bar = get('#bar')
  const life = get('#life')
  const vitals = get('#vitals')
  const replay = get('#replay')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const buttons = [
    ...document.querySelectorAll<HTMLButtonElement>('[data-air],[data-view],[data-attack],[data-outcome]'),
  ]
  const sliders = (['level', 'damage', 'health'] as const).map((key) => ({
    key,
    input: get<HTMLInputElement>(`#${key}`),
    output: get<HTMLOutputElement>(`output[for=${key}]`),
  }))
  const settings = { ...shots[0] }
  let clip = combatFrame(settings, 0)
  let view: View = 'team'
  let elapsed = 0
  let showing = reduced.matches ? -1 : 0
  let delay = 0.55
  let rate = 1
  let state: 'playing' | 'paused' | 'ended' = reduced.matches ? 'paused' : 'playing'
  let rest = 0
  let last = 0
  let scheduled = false

  function mark() {
    for (const b of buttons) {
      const { air, attack, view: camera, outcome } = b.dataset
      if (camera) pressed(b, camera === view)
      else if (attack) pressed(b, attack === settings.attack)
      else if (outcome) pressed(b, outcome === clip.outcome)
      else pressed(b, air === String(settings.air))
    }
    for (const { input, output, key } of sliders) {
      // Retain the chosen damage in settings while a defense absorbs it.
      input.disabled = key === 'damage' && (clip.outcome === 'dodge' || clip.outcome === 'block')
      const value = key === 'damage' ? clip.damage : settings[key]
      input.value = String(value)
      input.style.setProperty(
        '--amount',
        `${(100 * (value - Number(input.min))) / (Number(input.max) - Number(input.min))}%`,
      )
      output.value = key === 'level' ? String(value) : `${value} %`
      input.setAttribute('aria-valuetext', output.value)
    }
    get('#move').textContent = settings.attack === 'dash' ? 'Dash' : 'Wing Bash'
    get('#levelTag').textContent = `Nivå ${settings.level}`
    const progress = clip.hitAt / clip.duration
    tick.style.left = `calc(${100 * progress}% + ${7.5 - 15 * progress}px)`
    pressed(demo, showing !== -1)
    demoLabel.textContent = showing === -1 ? 'Vis demo' : `Demo ${showing + 1}/${shots.length}`
    demo.title = showing === -1 ? 'Se en lagkamp og et bossfall' : 'Avslutt demoen'
    demo.setAttribute(
      'aria-label',
      showing === -1 ? 'Vis demo' : `Avslutt demo, angrep ${showing + 1} av ${shots.length}`,
    )
    const label = state === 'playing' ? 'Pause' : clip.end ? 'Spill på nytt' : 'Spill av'
    toggle.setAttribute('aria-label', label)
    toggle.title = label
    toggleIcon.setAttribute('d', state === 'playing' ? 'M5 4h5v16H5ZM14 4h5v16h-5Z' : 'M6 3L21 12L6 21Z')
    speed.textContent = rate === 1 ? '1×' : rate === 0.5 ? '½×' : '¼×'
    speed.setAttribute('aria-label', `Endre fart, nå ${String(rate).replace('.', ',')}×`)
    speed.title = 'Endre fart'
    meters()
    schedule()
  }

  function meters() {
    cursor.value = String(Math.round(1000 * clip.progress))
    cursor.style.setProperty('--amount', `${clip.progress * 100}%`)
    cursor.setAttribute('aria-valuetext', `${clip.time.toFixed(2).replace('.', ',')} sekunder`)
    // Keep its layout and accessible status even after the plate is gone.
    vitals.style.opacity = String(clip.plateOpacity)
    const text = clip.health === 0 ? 'Utslått' : `${clip.health} % liv`
    const badge = clip.hit && clip.defenseTime < 0.86 ? outcomes[clip.outcome] : ''
    if (result.textContent !== badge) result.textContent = badge
    if (hp.textContent !== text) {
      hp.textContent = text
      vitals.dataset.ko = String(clip.health === 0)
    }
    // Match the meter to the instant shown, including while seeking backwards.
    const loss = clip.startHealth - clip.health
    const trail = reduced.matches ? 0 : (1 - Math.min(1, Math.max(0, clip.sinceHit) / 0.23)) ** 2
    bar.style.transform = `scaleX(${clip.health / 100})`
    life.style.setProperty('--loss', `${clip.health + loss * trail}%`)
  }
  function schedule() {
    if (!scheduled && !document.hidden) {
      requestAnimationFrame(advance)
      scheduled = true
    }
  }
  function begin() {
    delay = showing === -1 ? 0 : 0.24
    state = 'playing'
    clip = combatFrame(settings, 0)
    rest = last = 0
    mark()
  }
  function advance(now: number) {
    scheduled = false
    if (document.hidden) return
    if (state === 'playing') {
      const dt = last === 0 ? 0 : Math.min(0.1, (now - last) * 0.001)
      last = now
      if (clip.end) {
        // Only the ambient pose continues. The timeline stays on its final frame.
        rest += dt * rate
      } else if (delay > 0) delay -= dt
      else {
        clip = combatFrame(settings, clip.time + dt * rate)
        meters()
      }
      if (clip.end) {
        const next = showing >= 0 ? shots[showing + 1] : undefined
        // Leave the whole team on screen briefly before the separate boss shot.
        // Free play has no cut. The other dragons keep breathing indefinitely.
        if (next && (!clip.lethal || rest >= 0.55)) {
          showing++
          elapsed += clip.time + rest
          view = next.boss ? 'boss' : 'team'
          Object.assign(settings, next, { boss: !!next.boss })
          begin()
        } else if (!next && (showing >= 0 || reduced.matches || (clip.lethal && clip.boss))) {
          showing = -1
          // Let the final puff clear without extending the damage timeline.
          if (reduced.matches || (clip.lethal && clip.boss && rest >= 1.27)) state = 'ended'
          if (state === 'ended' || !clip.boss) mark()
        }
      }
      if (state === 'playing') schedule()
    }
    arena.render(clip, view, rest, elapsed)
  }
  function playPause() {
    showing = -1
    delay = last = 0
    if (clip.end && state !== 'playing') return begin()
    state = state === 'playing' ? 'paused' : 'playing'
    mark()
  }
  function switchMove() {
    showing = -1
    if (state !== 'paused') return begin()
    // Compare the same moment of the swing even when a defense changes
    // the length of the impact pause, or removes that pause altogether.
    const next = combatFrame(settings, 0)
    const hold = clip.defenseTime > 0 ? next.hold : Math.max(0, Math.min(next.hold, clip.sinceHit))
    const time = next.hitAt + hold + clip.defenseTime
    clip = clip.time === 0 ? next : combatFrame(settings, clip.end ? next.duration : time)
    rest = 0
    mark()
  }
  for (const b of buttons) {
    b.onclick = () => {
      const { attack, air, view: camera, outcome } = b.dataset
      if (camera === 'team' || camera === 'duel' || camera === 'boss') {
        view = camera
        showing = -1
        settings.boss = camera === 'boss'
        if (state === 'paused') switchMove()
        else begin()
        return
      }
      if (attack === 'dash' || attack === 'wingBash') settings.attack = attack
      if (air) settings.air = air === 'true'
      if (outcome && Object.hasOwn(outcomes, outcome)) settings.outcome = outcome as Outcome
      switchMove()
    }
  }
  for (const { input, key } of sliders) {
    let preview = false
    input.oninput = () => {
      if (input.disabled) return
      settings[key] = input.valueAsNumber
      showing = -1
      rest = 0
      // When explicitly paused keep the timestamp, including the final pose.
      // While playing show the most informative instant as the thumb moves.
      if (state !== 'paused' || preview) {
        preview = true
        state = 'paused'
        clip = combatFrame(settings, key === 'level' ? clip.hitAt : clip.hitAt + clip.hold + 0.16)
      } else clip = combatFrame(settings, clip.end ? Number.MAX_VALUE : clip.time)
      mark()
    }
    input.onchange = () => {
      if (preview) begin()
      preview = false
    }
  }
  function seek(seconds: number) {
    state = 'paused'
    showing = -1
    clip = combatFrame(settings, seconds)
    // Stepping forward at 100% must freeze the visible wingbeat in place.
    if (!clip.end) rest = 0
    mark()
  }
  cursor.oninput = () => {
    const value = cursor.valueAsNumber
    const impact = Math.round((1000 * clip.hitAt) / clip.duration)
    seek(value === impact ? clip.hitAt : (value / 1000) * clip.duration)
  }
  speed.onclick = () => {
    rate = rate === 1 ? 0.5 : rate === 0.5 ? 0.25 : 1
    mark()
  }
  demo.onclick = () => {
    if (showing >= 0) {
      showing = -1
      state = 'paused'
      mark()
    } else {
      view = 'team'
      elapsed = 0
      settings.boss = false
      showing = 0
      Object.assign(settings, shots[0])
      begin()
    }
  }
  replay.onclick = () => {
    showing = -1
    begin()
  }
  get('#one').onclick = () => {
    showing = -1
    if (clip.outcome !== 'critical') settings.outcome = 'hit'
    settings.health = settings.damage = 100
    begin()
  }
  toggle.onclick = playPause
  document.addEventListener('keydown', (e) => {
    if (
      e.altKey ||
      e.ctrlKey ||
      e.metaKey ||
      e.target instanceof HTMLInputElement ||
      e.target instanceof HTMLButtonElement
    )
      return
    if (e.key === ' ') playPause()
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight')
      seek(clip.time + (e.key === 'ArrowLeft' ? -1 : 1) / 30)
    else return
    e.preventDefault()
  })
  document.addEventListener('visibilitychange', () => {
    last = 0
    if (!document.hidden) schedule()
  })
  reduced.addEventListener('change', () => {
    if (reduced.matches && state === 'playing') playPause()
    else mark()
  })
  new ResizeObserver(schedule).observe(canvas)
  arena.render(clip, view)
  mark()
  get('#status').hidden = true
}

start().catch(() => {
  const status = get('#status')
  status.hidden = false
  status.textContent =
    'Fikk ikke startet 3D-visningen. Åpne hele HTML-filen i en nettleser som støtter WebGL 2.'
  for (const el of document.querySelectorAll('button,input')) el.setAttribute('disabled', '')
})
