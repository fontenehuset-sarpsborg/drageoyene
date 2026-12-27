import { profiles } from '../dragon-creator-model/index.mjs'
import { ageOf, change, fresh, read } from './drafts.mjs'
import { categories, featuresOf, moduleOf } from './features.mjs'

// Smart Random. The same request always gives the same six dragons, on every
// device. Only whole-number steps and plain arithmetic are used for that.
const version = 1
export const styles = [
  { id: 'free', name: 'Fri' },
  {
    id: 'elegant',
    name: 'Elegant',
    aim: {
      muscle: -0.55,
      chest: -0.35,
      wingSpan: 0.75,
      wingFold: 0.2,
      hornLength: 0.55,
      hornWidth: -0.4,
      maneLength: 0.35,
      ridgeHeight: -0.35,
      barbLength: 0.5,
      size: 0,
    },
  },
  {
    id: 'strong',
    name: 'Kraftig',
    aim: {
      muscle: 0.85,
      chest: 0.8,
      wingSpan: 0.1,
      wingFold: -0.2,
      hornLength: 0.2,
      hornWidth: 0.6,
      maneLength: 0.2,
      ridgeHeight: 0.5,
      barbLength: 0.2,
      size: 0.5,
    },
  },
  {
    id: 'mystic',
    name: 'Mystisk',
    aim: {
      muscle: -0.3,
      chest: -0.1,
      wingSpan: 0.5,
      wingFold: 0.4,
      hornLength: 0.8,
      hornWidth: 0,
      maneLength: 0.85,
      ridgeHeight: 0.35,
      barbLength: 0.7,
      size: 0,
    },
  },
  {
    id: 'fierce',
    name: 'Aggressiv',
    aim: {
      muscle: 0.55,
      chest: 0.35,
      wingSpan: 0.6,
      wingFold: -0.5,
      hornLength: 0.8,
      hornWidth: 0.75,
      maneLength: -0.2,
      ridgeHeight: 0.9,
      barbLength: 0.8,
      size: 0.3,
    },
  },
  {
    id: 'cute',
    name: 'Søt',
    aim: {
      muscle: -0.35,
      chest: 0.45,
      wingSpan: -0.65,
      wingFold: 0.2,
      hornLength: -0.65,
      hornWidth: -0.1,
      maneLength: 0.45,
      ridgeHeight: -0.6,
      barbLength: -0.4,
      size: -0.6,
    },
  },
]
export const strengths = [
  { id: 'small', name: 'Litt', pull: 0.3, spread: 0.16 },
  { id: 'medium', name: 'Middels', pull: 0.65, spread: 0.32 },
  { id: 'large', name: 'Mye', pull: 1, spread: 0.5 },
]

function dice(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
export const newSeed = () => globalThis.crypto.getRandomValues(new Uint32Array(1))[0]

// What a believable dragon keeps to, on top of the limits in the model. A
// locked value is never moved. The free one gives way instead.
const apart = (a, b, most) => (v, free) => {
  if (!(a in v) || !(b in v)) return
  const over = Math.abs(v[a] - v[b]) - most
  const n = free.has(a) + free.has(b)
  if (over <= 0 || !n) return
  const way = Math.sign(v[a] - v[b])
  if (free.has(a)) v[a] -= (way * over) / n
  if (free.has(b)) v[b] += (way * over) / n
}
const between = (a, low, high) => (v, free) => {
  if (free.has(a)) v[a] = Math.max(low(v), Math.min(high(v), v[a]))
}
const both = (a, b, most) => (v, free) => {
  if (!(a in v) || !(b in v)) return
  const over = v[a] + v[b] - most
  const n = free.has(a) + free.has(b)
  if (over <= 0 || !n) return
  if (free.has(a)) v[a] -= over / n
  if (free.has(b)) v[b] -= over / n
}
export const rules = [
  // Chest and legs carry each other.
  apart('muscle', 'chest', 0.9),
  // A heavy body does not get the shortest wings.
  between(
    'wingSpan',
    (v) => Math.max(-1, ((v.muscle ?? 0) + (v.chest ?? 0)) / 2 - 1.2),
    () => 1,
  ),
  // The wing position is a pose more than a shape. The ends are left to the hand.
  between(
    'wingFold',
    () => -0.7,
    () => 0.7,
  ),
  // Short horns that spread to the side look broken off.
  between(
    'hornWidth',
    (v) => ((v.hornLength ?? 0) < -0.3 ? -0.5 : -1),
    (v) => ((v.hornLength ?? 0) < -0.3 ? 0.5 : 1),
  ),
  // The longest mane and the highest ridge would grow into each other.
  both('maneLength', 'ridgeHeight', 1.5),
]
function natural(v, free, features) {
  for (let i = 0; i < 4; i++) {
    for (const rule of rules) rule(v, free)
    for (const f of features)
      if (free.has(f.id) && f.type === 'range') v[f.id] = Math.max(f.min, Math.min(f.max, v[f.id]))
  }
  return v
}

/** The features a request may touch. */
export const freeIn = ({ draft, scope = 'all', locks = [] }) =>
  featuresOf(ageOf(draft)).filter((f) => {
    // Size is a choice of its own. It only changes when it is asked for.
    const asked = f.id === 'size' ? scope === 'size' : scope === 'all' || f.category === scope
    return asked && !locks.includes(f.id)
  })

/** Six drafts that differ from each other, or an empty list when all is locked. */
export function suggest(request, count = 6) {
  const { draft, style = 'free', strength = 'medium', seed } = request
  const all = featuresOf(ageOf(draft))
  const free = freeIn(request)
  if (!free.length) return []
  const ids = new Set(free.map((f) => f.id))
  const { aim = {} } = styles.find((s) => s.id === style)
  const { pull, spread } = strengths.find((s) => s.id === strength)
  const roll = dice(seed)
  // Two draws averaged: mostly moderate, now and then bold.
  const lean = () => roll() + roll() - 1
  const make = () => {
    const shared = lean()
    const v = Object.fromEntries(all.map((f) => [f.id, read(draft, f.id)]))
    for (const f of free) {
      if (f.type !== 'range') {
        const [change, pick] = [roll(), roll()]
        if (change < pull)
          v[f.id] = f.type === 'toggle' ? pick < 0.5 : f.options[Math.floor(pick * f.options.length)].id
        continue
      }
      const half = (f.max - f.min) / 2
      const goal = f.id in aim ? aim[f.id] : f.neutral
      const centre = v[f.id] + (goal - v[f.id]) * pull * (style === 'free' ? 0.5 : 1)
      const push = f.id === 'muscle' || f.id === 'chest' ? 0.6 * shared + 0.6 * lean() : lean()
      v[f.id] = centre + push * half * spread * (style === 'free' ? 2 : 1.3)
    }
    natural(v, ids, all)
    return change(draft, Object.fromEntries(free.map((f) => [f.id, v[f.id]])))
  }
  const gap = (a, b) =>
    free.reduce((sum, f) => {
      const [x, y] = [read(a, f.id), read(b, f.id)]
      return sum + (f.type === 'range' ? Math.abs(x - y) / (f.max - f.min) : x === y ? 0 : 0.5)
    }, 0)
  const out = []
  // One switch has only two positions, so a narrow request may give fewer.
  while (out.length < count) {
    // Of several tries, keep the one least like what is already there.
    let best = null
    let most = -1
    for (let i = 0; i < 10; i++) {
      const d = make()
      const near = Math.min(...[draft, ...out].map((x) => gap(d, x)))
      if (near > most) {
        most = near
        best = d
      }
    }
    if (most <= 0) break
    out.push(best)
  }
  return out
}

// A request as text. It holds everything, so it works without the first dragon.
const letters = '0123456789ABCDEFGHJKMNPQRSTVWXYZ'
const check = (bytes) => bytes.reduce((c, b) => (Math.imul(c ^ b, 16777619) >>> 0) % 65521, 40503)
const pack = (f, v) =>
  f.type === 'range'
    ? Math.round((v - f.min) * 100)
    : f.type === 'toggle'
      ? Number(v)
      : f.options.findIndex((o) => o.id === v)
const unpack = (f, n) =>
  f.type === 'range' ? f.min + n / 100 : f.type === 'toggle' ? n === 1 : f.options[n]?.id

const scopes = [...categories.map((c) => c.id), 'size']
const flags = (list, locks) => {
  const out = []
  for (let i = 0; i < list.length; i += 8)
    out.push(list.slice(i, i + 8).reduce((n, f, k) => n | (locks.includes(f.id) ? 1 << k : 0), 0))
  return out
}
// The model's own controls first, then each module that takes part, by name.
// A module that is neutral and locked is left out. That way a code keeps
// giving the same six after new modules have arrived.
const partsOf = (age) => {
  const all = featuresOf(age)
  const ids = [...new Set(all.map((f) => f.module).filter(Boolean))].sort()
  return {
    own: all.filter((f) => !f.module),
    added: ids.map((id) => ({ id, list: all.filter((f) => f.module === id) })),
  }
}
export function toCode({ draft, style = 'free', strength = 'medium', scope = 'all', locks = [], seed }) {
  const { own, added } = partsOf(ageOf(draft))
  const taking = added.filter(({ list }) =>
    list.some((f) => !locks.includes(f.id) || read(draft, f.id) !== f.neutral),
  )
  const values = (list) => list.map((f) => pack(f, read(draft, f.id)))
  const bytes = [
    version,
    profiles.findIndex((p) => p.id === ageOf(draft)),
    styles.findIndex((s) => s.id === style) * 8 + strengths.findIndex((s) => s.id === strength),
    scopes.indexOf(scope),
    ...[24, 16, 8, 0].map((n) => (seed >>> n) & 255),
    own.length,
    ...values(own),
    ...flags(own, locks),
    taking.length,
    ...taking.flatMap(({ id, list }) => [
      id.length,
      ...Array.from(id, (c) => c.charCodeAt(0)),
      moduleOf(id).version,
      list.length,
      ...values(list),
      ...flags(list, locks),
    ]),
  ]
  const sum = check(bytes)
  bytes.push(sum >> 8, sum & 255)
  let out = ''
  let bits = 0
  let held = 0
  for (const b of bytes) {
    held = (held << 8) | b
    bits += 8
    while (bits >= 5) {
      bits -= 5
      out += letters[(held >> bits) & 31]
    }
    held &= (1 << bits) - 1
  }
  if (bits) out += letters[(held << (5 - bits)) & 31]
  return out.match(/.{1,5}/g).join('-')
}
export function fromCode(text) {
  const wrong = () => new TypeError('Koden kan ikke leses. Sjekk at hele er med.')
  const clean = String(text).toUpperCase().replace(/[\s-]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1')
  if (clean.length < 16 || clean.length > 2000) throw wrong()
  const bytes = []
  let bits = 0
  let held = 0
  for (const ch of clean) {
    const n = letters.indexOf(ch)
    if (n < 0) throw wrong()
    held = (held << 5) | n
    bits += 5
    if (bits >= 8) {
      bits -= 8
      bytes.push((held >> bits) & 255)
      held &= (1 << bits) - 1
    }
  }
  const sum = bytes.pop() + bytes.pop() * 256
  if (sum !== check(bytes) || bytes[0] !== version) throw wrong()
  const age = profiles[bytes[1]]?.id
  const style = styles[bytes[2] >> 3]?.id
  const strength = strengths[bytes[2] & 7]?.id
  const scope = scopes[bytes[3]]
  if (!age || !style || !strength || !scope) throw wrong()
  const seed = ((bytes[4] << 24) | (bytes[5] << 16) | (bytes[6] << 8) | bytes[7]) >>> 0
  const { own, added } = partsOf(age)
  let at = 8
  const other = () => new TypeError('Koden er laget med en annen utgave av modellen.')
  const values = {}
  const locks = []
  const take = (list) => {
    if (bytes[at++] !== list.length) throw other()
    for (const f of list) values[f.id] = unpack(f, bytes[at++])
    for (const [i, f] of list.entries()) if (bytes[at + (i >> 3)] & (1 << (i & 7))) locks.push(f.id)
    at += Math.ceil(list.length / 8)
  }
  take(own)
  const seen = new Set()
  for (let n = bytes[at++]; n > 0; n--) {
    const size = bytes[at++]
    const id = String.fromCharCode(...bytes.slice(at, at + size))
    at += size
    const part = added.find((x) => x.id === id)
    if (!part || moduleOf(id).version !== bytes[at++])
      throw new TypeError('Koden bruker en del denne siden ikke har.')
    take(part.list)
    seen.add(id)
  }
  if (at !== bytes.length) throw wrong()
  // What came after the code was made stays out of it.
  for (const x of added) if (!seen.has(x.id)) locks.push(...x.list.map((f) => f.id))
  let found
  try {
    found = { draft: change(fresh(age), values), style, strength, scope, locks, seed }
  } catch {
    throw wrong()
  }
  // One code per request. Extra letters at the end are a mistake too.
  if (toCode(found).replaceAll('-', '') !== clean) throw wrong()
  return found
}
