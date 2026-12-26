import type { Actor } from './herd.ts'
import type { Gesture, LayerSettings } from './layers.ts'

/** Independent of the studio store. These choices only live for this preview. */
export function layerControls(panel: HTMLElement, herd: Actor[]) {
  const at = <E extends HTMLElement>(query: string) => {
    const el = panel.querySelector<E>(query)
    if (!el) throw Error(`Missing layer control ${query}`)
    return el
  }
  const settings: LayerSettings = { style: 'natural', expression: 'natural', strength: 1 }
  const strength = at<HTMLInputElement>('input')
  const value = at<HTMLOutputElement>('output')
  const buttons: HTMLButtonElement[] = []
  const gestures: HTMLButtonElement[] = []
  const ready = (key: keyof Actor['layers']['capabilities']) =>
    herd.length > 0 && herd.every((a) => a.layers.capabilities[key])
  const style = at('fieldset[data-group=style]')
  const expression = at('fieldset[data-group=expression]')
  const status = at('[role=status]')
  const reset = at<HTMLButtonElement>('[data-reset]')
  function refresh() {
    for (const b of buttons) {
      const active = b.parentElement === style ? settings.style : settings.expression
      b.setAttribute('aria-pressed', String(b.value === active))
    }
    value.textContent = `${Math.round(settings.strength * 100)} %`
    // Keep solo choices for later, but only apply controls shared by this herd.
    const available: LayerSettings = {
      style: style.hidden ? 'natural' : settings.style,
      expression: expression.hidden ? 'natural' : settings.expression,
      strength: settings.strength,
    }
    for (const a of herd) a.layers.set(available)
  }
  function pick<K extends 'style' | 'expression'>(
    group: HTMLElement,
    key: K,
    options: [LayerSettings[K], string][],
  ) {
    for (const [option, text] of options) {
      const b = document.createElement('button')
      b.type = 'button'
      b.value = option
      b.textContent = text
      b.onclick = () => {
        settings[key] = option
        refresh()
      }
      group.append(b)
      buttons.push(b)
    }
  }
  pick(style, 'style', [
    ['natural', 'Naturlig'],
    ['proud', 'Stolt'],
    ['playful', 'Leken'],
  ])
  pick(expression, 'expression', [
    ['natural', 'Auto'],
    ['smile', 'Glad'],
    ['focus', 'Fokusert'],
    ['wonder', 'Undrende'],
  ])
  for (const name of ['nod', 'call'] as Gesture[]) {
    const b = at<HTMLButtonElement>(`[value="${name}"]`)
    b.onclick = () => {
      for (const a of herd) a.layers.trigger(name)
      update()
    }
    gestures.push(b)
  }
  strength.oninput = () => {
    settings.strength = strength.valueAsNumber / 100
    refresh()
  }
  reset.onclick = () => {
    for (const a of herd) a.layers.reset()
    settings.style = settings.expression = 'natural'
    settings.strength = 1
    strength.value = '100'
    refresh()
    update()
  }
  let last = ''
  function update() {
    if (panel.hidden) return
    const next = herd.some((a) => a.playing === 'bite')
      ? 'bite'
      : (herd.find((a) => a.layers.gesture)?.layers.gesture ?? 'ready')
    if (last === next) return
    last = next
    for (const b of gestures) b.disabled = next !== 'ready'
    status.textContent =
      next === 'nod' ? 'Nikker' : next === 'call' ? 'Roper uten lyd' : next === 'bite' ? 'Biter' : ''
  }
  function bind(measuring: boolean) {
    panel.hidden = measuring || (!ready('style') && !ready('expression'))
    if (panel.hidden) return
    style.hidden = !ready('style')
    expression.hidden = !ready('expression')
    for (const b of gestures) b.hidden = !ready(b.value === 'nod' ? 'nod' : 'call')
    last = ''
    refresh()
    update()
  }
  return { bind, update }
}
