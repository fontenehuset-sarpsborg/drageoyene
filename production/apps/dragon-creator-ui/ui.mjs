// Small helpers for building the page. Text is always text, never markup.
export const el = (tag, props = {}, ...children) => {
  const node = document.createElement(tag)
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined || v === null) continue
    if (k.startsWith('on')) node.addEventListener(k.slice(2), v)
    else if (k === 'data') Object.assign(node.dataset, v)
    else if (k in node && !k.startsWith('aria') && k !== 'list') node[k] = v
    else node.setAttribute(k, v)
  }
  node.append(...children.flat().filter((c) => c !== null && c !== undefined && c !== false))
  return node
}
const paths = {
  undo: 'M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3',
  redo: 'm15 14 5-5-5-5M20 9H10a6 6 0 0 0 0 12h3',
  play: 'M8 5v14l11-7z',
  pause: 'M8 5v14M16 5v14',
  keep: 'M12 4v11M7 10l5 5 5-5M5 20h14',
  move: 'M4 17c3 0 3-5 6-5s3 5 6 5 2-3 4-4M15 5l4 3-4 3M4 8h15',
  wipe: 'M12 3v18M8 7H4v10h4M16 7h4v10h-4',
  far: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
  dice: 'M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM8.500 8.500v.01M15.500 8.500v.01M12 12v.01M8.500 15.500v.01M15.500 15.500v.01',
  close: 'M6 6l12 12M18 6 6 18',
  back: 'M15 5l-7 7 7 7',
  next: 'M9 5l7 7-7 7',
  mine: 'M4 5h6v6H4zM14 5h6v6h-6zM4 15h6v4H4zM14 15h6v4h-6z',
  lock: 'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3',
  open: 'M6 11h12v9H6zM8.500 11V7.500a3.500 3.500 0 0 1 6.500-2',
  minus: 'M6 12h12',
  plus: 'M6 12h12M12 6v12',
  star: 'm12 4 2.500 5.200 5.700.7-4.200 3.900 1.100 5.700L12 16.700l-5.100 2.800L8 13.800 3.800 9.900l5.700-.7z',
  swap: 'M7 4v15M4 16l3 3 3-3M17 20V5M14 8l3-3 3 3',
  all: 'M3 19c1-6 4-9 9-9 0-4 3-6 7-6-1 1-1 2 1 3 0 3-2 4-4 4 2 3 3 5 3 8M8 19c0-2 1-4 3-4s3 2 3 4',
  body: 'M7 4c3 2 7 2 10 0 3 5 2 11-1 16H8C5 15 4 9 7 4zM9 11c2 1 4 1 6 0M9 15c2 1 4 1 6 0',
  head: 'M5 9c2-4 6-5 9-4l5 5 1 4-6 1-2 4H8c-3-2-4-6-3-10zM12 10v.01',
  leg: 'M12 12c-3 0-5 2.500-5 5s2 3 5 3 5-.5 5-3-2-5-5-5zM5 11v.01M9.500 6.500v.01M14.500 6.500v.01M19 11v.01',
  foot: 'M3 14 7 8l1 5 4-9 3 9 3-5 3 9-7 3H7Z',
  clothes: 'M4 6 9 3c0 4 6 4 6 0l5 3 2 5-5 2v8H7v-8l-5-2z',
  jewelry: 'M3 4q9 19 18 0M12 14l4 3-4 5-4-5Z',
  armor: 'M12 2 3 6v5q0 6 9 11 9-5 9-11V6zM12 6v12M7 10l5 3 5-3',
  wing: 'M3 18C4 10 10 5 21 4c-2 2-2 4-3 6-2 0-3 1-4 4-2-1-4 0-5 2-2-.5-4 0-6 2z',
  tail: 'M3 6c9-1 3 12 10 12 3 0 4-2 4-5M17 5l4 8h-8z',
  horn: 'M6 20C4 12 9 5 19 4c-4 4-6 9-4 16z',
  mane: 'M5 20c0-7 1-11 4-15 0 3 1 5 3 6 0-3 2-5 4-7 0 5 3 8 3 16',
  ridge: 'M3 18c3-2 4-4 5-9 2 3 3 5 4 8 1-5 2-7 4-11 1 5 2 8 5 12z',
  material: 'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z',
  pattern: 'M7 7v.01M12 7v.01M17 7v.01M9 12v.01M15 12v.01M7 17v.01M12 17v.01M17 17v.01',
  effect: 'M12 3l1.500 7.500L21 12l-7.500 1.500L12 21l-1.500-7.500L3 12l7.500-1.500z',
  more: 'M5 12v.01M12 12v.01M19 12v.01',
}
export const icon = (name) => {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('viewBox', '0 0 24 24')
  svg.setAttribute('aria-hidden', 'true')
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  // A category brought by a module has no drawing here.
  path.setAttribute('d', paths[name] ?? paths.effect)
  svg.append(path)
  return svg
}
export const swap = (button, name, label) => {
  if (button.dataset.icon !== name) {
    button.querySelector('svg')?.remove()
    button.prepend(icon(name))
    button.dataset.icon = name
  }
  if (label) button.setAttribute('aria-label', label)
}
export const chip = (name, act, props = {}) =>
  el('button', { type: 'button', className: 'chip', onclick: act, ...props }, ...[name].flat())
/** The colours of a choice, as small dots before its name. */
export const dots = (colors = []) =>
  colors.length
    ? [
        el(
          'span',
          { className: 'dots', 'aria-hidden': 'true' },
          colors.slice(0, 4).map((c) => {
            const dot = el('i')
            dot.style.background = c
            return dot
          }),
        ),
      ]
    : []
export const line = { className: 'chip line' }
export const fire = { className: 'chip fire' }
export const round = (name, label, act, text) =>
  el(
    'button',
    { type: 'button', className: 'round', 'aria-label': label, title: label, onclick: act },
    icon(name),
    text && el('span', {}, text),
  )
/** A row of choices where one is on. */
export const choices = (label, list, now, act) =>
  el(
    'div',
    { className: 'strip', role: 'group', 'aria-label': label },
    list.map((o) => chip(o.name, () => act(o.id), { 'aria-pressed': o.id === now, data: { choice: o.id } })),
  )
export const select = (label, list, now, act) => {
  const node = el(
    'select',
    { 'aria-label': label, onchange: () => act(node.value) },
    list.map((o) => el('option', { value: o.id }, o.name)),
  )
  node.value = now
  return node
}
