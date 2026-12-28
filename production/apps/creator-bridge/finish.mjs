import { Color, DataArrayTexture, DataTexture, Vector3, Vector4 } from 'three'
import { styles as feet, paintFoot, style } from '../classic-foot-finish/index.mjs'
import { footSkin, footTexture, updateFoot } from '../classic-foot-finish/material.mjs'
import { size as footSize } from '../classic-foot-finish/paint.mjs'
import { finishes as horns, paint, size, textures } from '../classic-horn-finish/index.mjs'
import { styles as manes, paintMane } from '../classic-mane-finish/index.mjs'
import { styles as backs, paintRidge } from '../classic-ridge-finish/index.mjs'
import { paintTip, styles as tips } from '../classic-tailtip-finish/index.mjs'
import { paintWing, styles as wings } from '../classic-wing-finish/index.mjs'
import { wingTexture } from '../classic-wing-finish/material.mjs'
import { isolate } from './finish-shader.mjs'

// File names are hints only. The Creator matches private files by their SHA-256 digest.
export const finishFiles = [
  {
    id: 'coat01',
    name: '01.jpg',
    sha256: '14fe90c12b678cd022159901b7b243f4d02ce7c3afc9bf894daf19b15d88422b',
  },
  {
    id: 'coat02',
    name: '02.jpg',
    sha256: '6a20ba234343ba14cb37e3ba5afb709b0644eb045c6bcc8c54bc530cdb136a60',
  },
  {
    id: 'coat03',
    name: '03.jpg',
    sha256: 'b0b683b23e46811a0b080949892a4384f8340ae8dccbe148c7e85715d2e45260',
  },
  {
    id: 'coat04',
    name: '04.jpg',
    sha256: '2f0b2816986f10fb7bb497dea70bb2bc60925e3353d6d7bacdab1204e9f9e852',
  },
  {
    id: 'coat05',
    name: '05.jpg',
    sha256: '4bb90f9df9b58d9cba07583c53abc8f281bf5249dba92f5f874ef38feea68fc3',
  },
  {
    id: 'coat06',
    name: '06.jpg',
    sha256: '4ab68bd2ddfccd47634cd0eaeb4b4b0bbfaf76ef5c8a1c9520f09fc28475cb7a',
  },
  {
    id: 'coat07',
    name: '07.jpg',
    sha256: 'c9e8ceea48dd6c6a03dc8c0324841642f25c2f51e8f623d40db9ade72c9a3a1a',
  },
  {
    id: 'coat08',
    name: '08.jpg',
    sha256: 'bf84ea33cf17bad157f4e4c5d4566a8d0409a9a3ec00f8e37118fe797e725a7c',
  },
  {
    id: 'coat09',
    name: '09.jpg',
    sha256: '660a32f50764dec2bded9cb0d6b4b127e2b2d2aecb27a540402ba8282c75c03e',
  },
  {
    id: 'coat10',
    name: '10.jpg',
    sha256: 'c2734a0490d11d3459a284df1637f30b601adc32b4ae5cb8c185620d082fe2db',
  },
  {
    id: 'scales',
    name: 'scales.png',
    sha256: '2b24d488c172e5b90998dcad28550122434c6da39098e050882385f0a97b09a2',
  },
]

const plain = { id: 'plain', name: 'Original' }
const patterns = finishFiles
  .filter((f) => f.name.endsWith('.jpg'))
  .map((f) => {
    const id = f.name.slice(0, 2)
    return { id, name: horns.find((h) => h.body === id).bodyName }
  })
const sections = [
  ['horn', 'horn', 'Horn', horns],
  ['mane', 'mane', 'Manke', manes],
  ['ridge', 'ridge', 'Rygg', backs],
  ['tip', 'tail', 'Halespiss', tips],
  ['wing', 'wing', 'Vingehud', wings],
  ['foot', 'foot', 'Fothud', feet],
  ['claw', 'foot', 'Klør', feet],
]
function controls([part, category, name, library]) {
  const id = `${part}Finish`
  const group = part === 'claw' ? 'Klør' : 'Materiale'
  const tab = { category, group }
  const options = library.map((s) => {
    if (part === 'foot') return { id: s.key, name: s.skinName, colors: s.colors.slice(0, 2) }
    if (part === 'claw') return { id: s.key, name: s.clawName, colors: s.colors.slice(2) }
    return { id: s.key, name: s.material, colors: s.colors, line: s.description }
  })
  const visible = { ...tab, when: (v) => v[id] !== plain.id }
  const slider = { ...visible, type: 'range', min: -0.5, max: 0.5, neutral: 0 }
  return [
    { ...tab, id, name, type: 'choice', neutral: plain.id, options: [plain, ...options] },
    {
      ...visible,
      id: `${part}Tint`,
      name: 'Fargetone',
      type: 'color',
      neutral: '#ffffff',
      swatches: ['#ffffff', ...options.map((o) => o.colors[1])],
    },
    { ...slider, id: `${part}Gloss`, name: 'Glans', low: 'Matt', high: 'Blank' },
    { ...slider, id: `${part}Relief`, name: 'Struktur', low: 'Glatt', high: 'Tydelig' },
    ...(part === 'wing'
      ? [{ ...slider, id: 'wingVeins', name: 'Vingeårer', low: 'Ingen', high: 'Tydelige' }]
      : []),
  ]
}
export const finishFeatures = [
  {
    id: 'pattern',
    category: 'pattern',
    type: 'choice',
    name: 'Mønster',
    neutral: plain.id,
    options: [plain, ...patterns],
  },
  { id: 'scales', category: 'pattern', type: 'toggle', name: 'Ekstra skjell', neutral: false },
  ...sections.flatMap(controls),
]
export function finishPreset(key) {
  const s = style(key)
  return {
    pattern: s.body,
    scales: true,
    hornFinish: s.horn,
    maneFinish: s.mane,
    ridgeFinish: s.ridge,
    tipFinish: s.tip,
    wingFinish: s.wing,
    footFinish: key,
    clawFinish: key,
  }
}

// Cache only read-only pigment data, never Three objects or a figure's choices.
// Scrubbing a slider and opening a comparison must not bake the same pattern again.
const saved = new Map()
const painters = {
  horn: (key, fork) => paint(key, horns.find((x) => x.key === key).colors, fork),
  mane: paintMane,
  ridge: paintRidge,
  tip: paintTip,
  wing: paintWing,
  foot: (key, claw) => paintFoot(key, undefined, claw),
}
function coat(part, key, other) {
  const id = [part, key, other].join('/')
  const data = saved.get(id) ?? painters[part](key, other)
  saved.delete(id)
  saved.set(id, data)
  if (saved.size > 16) saved.delete(saved.keys().next().value)
  if (part === 'foot') return footTexture(data)
  if (part === 'wing') return wingTexture(data)
  return textures(data)
}
const sameMap = (map) => ({ agile: map, balanced: map, heavy: map })
const relief = (n) => 1 + (n > 0 ? 1.2 : 2) * (n ?? 0)
const chosen = (id) => (id && id !== plain.id ? id : null)
export function attachFinish({ material, files }) {
  // Inactive branches still need complete samplers. They never read these pixels.
  const white = new DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1)
  white.needsUpdate = true
  const bare = { pigment: white, relief: white }
  const emptyWing = new DataArrayTexture(new Uint8Array(size * size * 12), size, size, 3)
  const emptyFoot = new DataArrayTexture(new Uint8Array(footSize * footSize * 16), footSize, footSize, 4)
  emptyWing.needsUpdate = emptyFoot.needsUpdate = true
  const placeholders = { horn: bare, mane: bare, ridge: bare, tip: bare, wing: emptyWing, foot: emptyFoot }
  const coats = { ...placeholders }
  const keys = {}
  const path = new Vector4(),
    other = new Vector3()
  const tint = Object.fromEntries(sections.map(([part]) => [part, new Color()]))
  let current = null,
    lastBody,
    scaleMap,
    dead = false,
    missing = []
  function swap(part, key, extra) {
    const id = key ? `${key}/${extra ?? ''}` : ''
    if (id === keys[part]) return false
    const next = key ? coat(part, key, extra) : placeholders[part]
    if (coats[part] !== placeholders[part]) coats[part].dispose()
    coats[part] = next
    keys[part] = id
    return true
  }
  function apply(v) {
    if (dead) return
    const pattern = chosen(v.pattern)
    const body = pattern ? files.texture(`coat${pattern}`, { color: true }) : null
    const scales = v.scales ? files.texture('scales', { color: false }) : null
    missing = []
    if (pattern && !body) missing.push('pattern')
    if (v.scales && !scales) missing.push('scales')
    const foot = chosen(v.footFinish),
      claw = chosen(v.clawFinish)
    let refresh = swap('foot', foot ?? claw, claw ?? foot)
    for (const [i, [part]] of sections.entries()) {
      const key = chosen(v[`${part}Finish`])
      if (i < 4) path.setComponent(i, Number(!!key))
      else other.setComponent(i - 4, Number(!!key))
      if (i < 5 && swap(part, key, part === 'horn' ? v.horn === 'fork' : undefined)) refresh = true
      tint[part].set(v[`${part}Tint`] ?? '#ffffff')
    }
    if (!body && !scales && !path.lengthSq() && !other.lengthSq()) {
      current?.dispose()
      current = null
      return
    }
    if (!current || lastBody !== body || scaleMap !== scales) {
      const fallback = material.map ?? white
      const next = footSkin(
        body ? Number(pattern) - 1 : 0,
        sameMap(body ?? fallback),
        sameMap(scales ?? white),
        scales ? 'scales' : 'paint',
        coats,
      )
      next.side = material.side
      next.roughness = material.roughness
      next.metalness = material.metalness
      isolate(next, { path, other, tint, body, scales, fallback, material })
      current?.dispose()
      current = next
      lastBody = body
      scaleMap = scales
    } else if (refresh) {
      // The active program and Creator selection stay attached. Only changed
      // maps have new versions. The remaining ones stay on the GPU.
      updateFoot(current, coats)
    }
    const finish = (part) => current.userData[part].finish.value
    for (const part of ['horn', 'mane', 'ridge', 'tip'])
      finish(part).set(-(v[`${part}Gloss`] ?? 0), relief(v[`${part}Relief`]))
    finish('wing').set(-(v.wingGloss ?? 0), relief(v.wingRelief), relief(v.wingVeins))
    finish('foot').set(-(v.footGloss ?? 0), relief(v.footRelief), -(v.clawGloss ?? 0), relief(v.clawRelief))
  }
  return {
    apply,
    get material() {
      return current
    },
    limited: () => missing.slice(),
    dispose() {
      if (dead) return
      dead = true
      current?.dispose()
      current = null
      for (const [part, value] of Object.entries(coats)) if (value !== placeholders[part]) value.dispose()
      white.dispose()
      emptyWing.dispose()
      emptyFoot.dispose()
    },
  }
}
