import type * as T from 'three'
import { type AccentFrame, createAccents } from './accents.ts'

export type Style = 'natural' | 'proud' | 'playful'
export type Expression = 'natural' | 'smile' | 'focus' | 'wonder'
export type Gesture = 'nod' | 'call'
export type LayerSettings = { style: Style; expression: Expression; strength: number }
export type Layers = {
  readonly capabilities: Readonly<Record<'style' | 'expression' | Gesture, boolean>>
  readonly gesture: Gesture | undefined
  set(change: Partial<LayerSettings>): void
  trigger(name: Gesture): boolean
  reset(): void
}
export const gestureSeconds = { nod: 1.15, call: 1.6 } as const
const channels = ['BrowLift_R', 'BrowLift_L', 'BrowFocus', 'CheekSmile'] as const
// Each target replaces a fraction of the authored expression. Blending
// toward complete poses keeps incompatible brow shapes from stacking up.
const poses = {
  smile: [0.32, 0.23, 0, 1],
  focus: [0, 0, 1, 0],
  wonder: [1, 0.07, 0, 0.17],
} as const
const neutral = (): LayerSettings => ({ style: 'natural', expression: 'natural', strength: 1 })
const approach = (from: number, to: number, mix: number) =>
  !mix ? from : Math.abs(from - to) < 0.00001 ? to : from + (to - from) * mix

/** One controller per skeleton. Keep its clock independent of the locomotion loop. */
export function createLayers(root: T.Object3D) {
  const motion = createAccents(root)
  const faces: {
    values: number[]
    index: number
    saved: number
    smile: number
    focus: number
    wonder: number
  }[] = []
  root.traverse((obj) => {
    const mesh = obj as T.Mesh
    const dict = mesh.morphTargetDictionary
    const values = mesh.morphTargetInfluences
    if (!mesh.isMesh || !dict || !values) return
    const indices = channels.map((name) => dict[name] ?? -1)
    if (
      new Set(indices).size !== channels.length ||
      indices.some((i) => !Number.isInteger(i) || i < 0 || i >= values.length)
    )
      return
    for (const [i, index] of indices.entries()) {
      faces.push({
        values,
        index,
        saved: 0,
        smile: poses.smile[i] ?? 0,
        focus: poses.focus[i] ?? 0,
        wonder: poses.wonder[i] ?? 0,
      })
    }
  })
  const capabilities = {
    expression: faces.length > 0,
    style: motion.canStyle,
    nod: motion.canNod,
    call: motion.canCall,
  }
  const frame: AccentFrame = { time: 0, clip: '', proud: 0, playful: 0, nod: 0, call: 0 }
  let target = neutral()
  let smile = 0,
    focus = 0,
    wonder = 0
  let gesture: Gesture | undefined
  let elapsed = 0
  let applied = false
  // A bite owns the jaw. Release an ongoing gesture during the transition,
  // even when the bite was queued while the dragon was still airborne.
  const fadeSeconds = 0.12
  let release = 0
  function begin(clip: string) {
    frame.clip = clip
    if (clip === 'bite' && gesture && !release) release = fadeSeconds
  }
  function restore() {
    if (!applied) return false
    motion.restore()
    for (const c of faces) c.values[c.index] = c.saved
    applied = false
    return true
  }
  const controls: Layers = {
    capabilities,
    get gesture() {
      return gesture
    },
    set({ style, expression, strength }) {
      if (style && capabilities.style && ['natural', 'proud', 'playful'].includes(style)) target.style = style
      if (
        expression &&
        capabilities.expression &&
        (expression === 'natural' || Object.hasOwn(poses, expression))
      )
        target.expression = expression
      if (strength !== undefined && Number.isFinite(strength))
        target.strength = Math.max(0, Math.min(1, strength))
    },
    trigger(name) {
      if ((name !== 'call' && name !== 'nod') || !capabilities[name] || gesture || frame.clip === 'bite')
        return false
      gesture = name
      elapsed = 0
      return true
    },
    reset() {
      restore()
      target = neutral()
      gesture = undefined
      elapsed = release = 0
      smile = focus = wonder = 0
      frame.proud = frame.playful = frame.nod = frame.call = frame.time = 0
    },
  }
  function apply(dt: number, inClip = dt) {
    frame.time += dt
    const { style, expression, strength } = target
    const mix = 1 - Math.exp(-12 * dt)
    frame.proud = approach(frame.proud, style === 'proud' ? strength : 0, mix)
    frame.playful = approach(frame.playful, style === 'playful' ? strength : 0, mix)
    smile = approach(smile, expression === 'smile' ? strength : 0, mix)
    focus = approach(focus, expression === 'focus' ? strength : 0, mix)
    wonder = approach(wonder, expression === 'wonder' ? strength : 0, mix)
    frame.gestureWeight = 1
    if (release) {
      // A long frame can span landing and the start of a bite.
      release = Math.max(0, release - inClip)
      frame.gestureWeight = release / fadeSeconds
      if (!release) gesture = undefined
    }
    if (gesture) {
      elapsed += dt
      if (elapsed >= gestureSeconds[gesture] - 1e-9) {
        gesture = undefined
        release = 0
      }
    }
    frame.nod = gesture === 'nod' ? elapsed / gestureSeconds.nod : 0
    frame.call = gesture === 'call' ? elapsed / gestureSeconds.call : 0
    const weight = smile + focus + wonder
    if (!weight && !frame.proud && !frame.playful && !gesture) return
    motion.apply(frame)
    for (const c of faces) {
      c.saved = c.values[c.index] ?? 0
      if (weight) {
        const value = c.saved * (1 - weight) + c.smile * smile + c.focus * focus + c.wonder * wonder
        c.values[c.index] = Math.max(0, Math.min(1, value))
      }
    }
    applied = true
  }
  return { controls, begin, restore, apply }
}
