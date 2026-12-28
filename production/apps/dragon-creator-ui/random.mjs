import { profiles } from '../dragon-creator-model/index.mjs'
import { ageOf, aimsFor, change, closedIn, fresh, readMany, shown } from './drafts.mjs'
import { categories, featuresOf, moduleOf, placesOf, tidy } from './features.mjs'

// Smart Random. The same request always gives the same six dragons, on every
// device. Only whole-number steps and plain arithmetic are used for that.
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

/** How many a choice or a row of colours has to pick from. */
const countOf = (f) => (f.options ?? f.swatches ?? []).length
const counted = (f) => f.type === 'choice' || f.type === 'color'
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
export const freeIn = ({ draft, scope = 'all', locks = [] }) => {
  const closed = closedIn(draft)
  return featuresOf(ageOf(draft)).filter((f) => {
    if (closed.includes(f.module) || !shown(draft, f)) return false
    // Size is a choice of its own. It only changes when it is asked for.
    const asked = f.id === 'size' ? scope === 'size' : scope === 'all' || f.category === scope
    return asked && !locks.includes(f.id)
  })
}

/** Six drafts that differ from each other, or an empty list when all is locked. */
export function suggest(request, count = 6) {
  const { draft, style = 'free', strength = 'medium', seed } = request
  // In the same order whatever categories the page shows, or a code would change.
  const { own, added } = partsOf(ageOf(draft))
  const all = [...own, ...added.flatMap((x) => x.list)]
  const open = new Set(freeIn(request))
  const free = all.filter((f) => open.has(f))
  if (!free.length) return []
  const ids = new Set(free.map((f) => f.id))
  const style_ = styles.find((s) => s.id === style)
  const aim = style_.aim ? { ...aimsFor(draft, style_.aim), size: style_.aim.size } : {}
  // A code remembers how large each library was, so the same six come back after it has grown.
  const sizeOf = (f) => Math.min(request.sizes?.[f.id] ?? countOf(f), countOf(f))
  const { pull, spread } = strengths.find((s) => s.id === strength)
  const roll = dice(seed)
  // Two draws averaged: mostly moderate, now and then bold.
  const lean = () => roll() + roll() - 1
  const base = readMany(draft, all)
  const make = () => {
    const shared = lean()
    const v = { ...base }
    for (const f of free) {
      if (f.type !== 'range') {
        const [change, pick] = [roll(), roll()]
        if (change >= pull) continue
        if (f.type === 'toggle') v[f.id] = pick < 0.5
        else if (f.type === 'choice') v[f.id] = f.options[Math.floor(pick * sizeOf(f))].id
        else if (sizeOf(f)) v[f.id] = f.swatches[Math.floor(pick * sizeOf(f))]
        continue
      }
      const half = (f.max - f.min) / 2
      const goal = f.id in aim ? aim[f.id] : f.neutral
      const centre = v[f.id] + (goal - v[f.id]) * pull * (style === 'free' ? 0.5 : 1)
      const push = f.id === 'muscle' || f.id === 'chest' ? 0.6 * shared + 0.6 * lean() : lean()
      v[f.id] = centre + push * half * spread * (style === 'free' ? 2 : 1.3)
    }
    natural(v, ids, all)
    // Only the free values enter the comparison. Round them exactly as
    // change() does, then build and validate only the winning draft.
    return Object.fromEntries(free.map((f) => [f.id, tidy(f, v[f.id])]))
  }
  const gap = (a, b) =>
    free.reduce((sum, f) => {
      const x = a[f.id],
        y = b[f.id]
      return sum + (f.type === 'range' ? Math.abs(x - y) / (f.max - f.min) : x === y ? 0 : 0.5)
    }, 0)
  const out = []
  // Compare the actual rounded values. Reuse each projection only inside
  // this request, preserving the draw order and the tie-breaking rule.
  const chosen = [base]
  // One switch has only two positions, so a narrow request may give fewer.
  while (out.length < count) {
    // Of several tries, keep the one least like what is already there.
    let best = null
    let most = -1
    for (let i = 0; i < 10; i++) {
      const candidate = make()
      const near = Math.min(...chosen.map((x) => gap(candidate, x)))
      if (near > most) {
        most = near
        best = candidate
      }
    }
    if (most <= 0) break
    out.push(change(draft, best))
    chosen.push(best)
  }
  return out
}

// A request as text. It holds everything, so it works without the first dragon.
// Form 1 is from 2.0 and still used for dragons with classic controls only.
// Form 2 has room for modules of any size.
const letters = '0123456789ABCDEFGHJKMNPQRSTVWXYZ'
const check = (bytes) => bytes.reduce((c, b) => (Math.imul(c ^ b, 16777619) >>> 0) % 65521, 40503)
const pack = (f, v) => {
  if (f.type === 'range') return Math.round((v - f.min) * 100)
  if (f.type === 'toggle') return Number(v)
  if (f.type === 'color') return Number.parseInt(v.slice(1), 16)
  return f.options.findIndex((o) => o.id === v)
}
const unpack = (f, n) => {
  if (f.type === 'range') return f.min + n / 100
  if (f.type === 'toggle') return n === 1
  if (f.type === 'color') return `#${n.toString(16).padStart(6, '0')}`
  return f.options[n]?.id
}
/** Whole numbers of any size: seven bits at a time, the high bit says that more follows. */
const long = (n) => (n < 128 ? [n] : [(n & 127) | 128, ...long(n >>> 7)])
const text = (s) => [s.length, ...Array.from(s, (c) => c.charCodeAt(0))]

const scopes = [...categories.map((c) => c.id), 'size']
const flags = (list, locks) => {
  const out = []
  for (let i = 0; i < list.length; i += 8)
    out.push(list.slice(i, i + 8).reduce((n, f, k) => n | (locks.includes(f.id) ? 1 << k : 0), 0))
  return out
}
// The model's own controls first, then each module that takes part, by name,
// with its features in the order the module gives them.
const partsOf = (age) => {
  const all = featuresOf(age)
  const ids = [...new Set(all.map((f) => f.module).filter(Boolean))].sort()
  return {
    own: all.filter((f) => !f.module),
    added: ids.map((id) => ({
      id,
      list: moduleOf(id).features.map((f) => all.find((x) => x.id === `${id}/${f.id}`)),
    })),
  }
}
export function toCode({
  draft,
  style = 'free',
  strength = 'medium',
  scope = 'all',
  locks: given = [],
  sizes = {},
  seed,
}) {
  const { own, added } = partsOf(ageOf(draft))
  const closed = closedIn(draft)
  const data = readMany(
    draft,
    featuresOf(ageOf(draft)).filter((f) => !closed.includes(f.module)),
  )
  const locks = [
    ...given,
    ...added.filter((x) => closed.includes(x.id)).flatMap((x) => x.list.map((f) => f.id)),
  ]
  // What is locked at neutral is left out, a whole module or the last features
  // of one. That way a code keeps giving the same six after they have arrived.
  const matters = (f) => !locks.includes(f.id) || (!closed.includes(f.module) && data[f.id] !== f.neutral)
  const taking = added
    .map(({ id, list }) => ({ id, list: list.slice(0, list.findLastIndex(matters) + 1) }))
    .filter((x) => x.list.length)
  const form = taking.length || !scopes.includes(scope) ? 2 : 1
  const values = (list) =>
    list.flatMap((f) => [
      ...(counted(f) ? long(sizes[f.id] ?? countOf(f)) : []),
      ...long(pack(f, data[f.id])),
    ])
  const bytes = [
    form,
    profiles.findIndex((p) => p.id === ageOf(draft)),
    styles.findIndex((s) => s.id === style) * 8 + strengths.findIndex((s) => s.id === strength),
    ...(form === 1 ? [scopes.indexOf(scope)] : text(scope)),
    ...[24, 16, 8, 0].map((n) => (seed >>> n) & 255),
    own.length,
    ...(form === 1 ? own.map((f) => pack(f, data[f.id])) : values(own)),
    ...flags(own, locks),
    ...long(taking.length),
    ...taking.flatMap(({ id, list }) => [
      ...text(id),
      ...long(moduleOf(id).version),
      ...long(list.length),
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
export function fromCode(input) {
  const wrong = () => new TypeError('Koden kan ikke leses. Sjekk at hele er med.')
  const clean = String(input).toUpperCase().replace(/[\s-]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1')
  if (clean.length < 16 || clean.length > 8000) throw wrong()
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
  const form = bytes[0]
  if (sum !== check(bytes) || (form !== 1 && form !== 2)) throw wrong()
  let at = 1
  const next = () => {
    if (at >= bytes.length) throw wrong()
    return bytes[at++]
  }
  const number = () => {
    let n = 0
    for (let k = 0; k < 28; k += 7) {
      const b = next()
      n |= (b & 127) << k
      if (b < 128) return n
    }
    throw wrong()
  }
  const phrase = () => String.fromCharCode(...Array.from({ length: next() }, next))
  const age = profiles[next()]?.id
  const kind = next()
  const style = styles[kind >> 3]?.id
  const strength = strengths[kind & 7]?.id
  const scope = form === 1 ? scopes[next()] : phrase()
  if (!age || !style || !strength || !scope) throw wrong()
  const seed = Array.from({ length: 4 }, next).reduce((n, b) => ((n << 8) | b) >>> 0, 0)
  const { own, added } = partsOf(age)
  const other = () => new TypeError('Koden er laget med en annen utgave av modellen.')
  if (scope !== 'size' && !placesOf(age).some((c) => c.id === scope)) throw other()
  const values = {}
  const locks = []
  const sizes = {}
  const take = (list) => {
    for (const f of list) {
      if (form === 2 && counted(f)) {
        const size = number()
        if (size > countOf(f)) throw other()
        if (size < countOf(f)) sizes[f.id] = size
      }
      values[f.id] = unpack(f, form === 1 ? next() : number())
    }
    for (let i = 0; i < list.length; i += 8) {
      const b = next()
      for (const [k, f] of list.slice(i, i + 8).entries()) if (b & (1 << k)) locks.push(f.id)
    }
  }
  if (next() !== own.length) throw other()
  take(own)
  const seen = new Set()
  for (let n = number(); n > 0; n--) {
    const id = phrase()
    const part = added.find((x) => x.id === id)
    if (!part || moduleOf(id).version !== number())
      throw new TypeError('Koden bruker en del denne siden ikke har.')
    const count = number()
    if (count > part.list.length) throw other()
    take(part.list.slice(0, count))
    for (const f of part.list.slice(0, count)) seen.add(f.id)
  }
  if (at !== bytes.length) throw wrong()
  // What came after the code was made stays out of it.
  for (const x of added) for (const f of x.list) if (!seen.has(f.id)) locks.push(f.id)
  let found
  try {
    found = { draft: change(fresh(age), values), style, strength, scope, locks, sizes, seed }
  } catch {
    throw wrong()
  }
  // One code per request. Extra letters at the end are a mistake too.
  if (toCode(found).replaceAll('-', '') !== clean) throw wrong()
  return found
}
