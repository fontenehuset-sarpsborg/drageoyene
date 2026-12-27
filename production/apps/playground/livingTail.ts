import * as T from 'three'
import sockets from '../../data/tailSockets.json' with { type: 'json' }
import type { CombatFrame } from './combat.ts'
import { createEmber, type FlameShape } from './ember.ts'
import { extinguish, livingFrame, start } from './living.ts'
import { preset, type Recipe } from './recipe.ts'
import { reshapeTail } from './tail.ts'

export type TailOptions = Pick<Recipe, 'size' | 'intensity' | 'motion' | 'particles'> & {
  style: 'fire' | 'bare' | 'original'
}
const fire = preset('fire')
export const tailDefaults: TailOptions = {
  style: 'fire',
  size: fire.size,
  intensity: fire.intensity,
  motion: fire.motion,
  particles: fire.particles,
}
export type TailCue = {
  clip: string
  phase: number
  time: number
  reduced?: boolean
  event?: 'defeat' | 'revive'
  elapsed?: number
  air?: boolean
  // A target uses the actual hit, pause and fall (including longer boss falls).
  target?: CombatFrame
  rest?: number
}
const { smoothstep: step, clamp } = T.MathUtils
const seconds = (t: number) => (Number.isFinite(t) ? Math.max(0, t) : 0)

/** A shared combat clock for the last flicker, loose sparks, smoke and revival.
 * Keep the ambient clock independent so a change of clip does not reset the fire. */
export function tailFrame(cue: TailCue, options: Partial<TailOptions> = {}) {
  const { element } = livingFrame(fire, {
    ...start,
    action: cue.event ?? 'idle',
    time: seconds(cue.elapsed ?? 0),
    air: !!cue.air,
    reduced: !!cue.reduced,
  })
  for (const name of ['size', 'motion', 'particles', 'intensity'] as const) {
    const x = options[name]
    if (x !== undefined && Number.isFinite(x))
      element[name] = name === 'size' ? clamp(x, 0.55, 1.4) : clamp(x, 0, 1)
  }
  const u = clamp(seconds(cue.phase), 0, 1)
  const push = step(u, 0, 0.28) * (1 - step(u, 0.73, 1))
  const clip = cue.clip
  const wind =
    clip === 'takeoff'
      ? 0.32 * step(u, 0.28, 0.85)
      : clip === 'landing'
        ? 0.32 * (1 - step(u, 0.1, 0.64))
        : clip === 'hover'
          ? 0.32
          : clip === 'flight' || clip === 'glide'
            ? 0.32 + push * (clip === 'flight' ? 0.53 : 0.37)
            : clip === 'walk'
              ? 0.18
              : 0
  element.wind = wind
  const hit = cue.target
  if (hit?.landed) {
    const t = hit.time + seconds(cue.rest ?? 0)
    const since = t - hit.hitAt
    element.shock = hit.impactStrength * (step(since, 0, 0.06) - step(since, 0.06, 0.47))
    if (hit.lethal) {
      const down = hit.hitAt + hit.hold + hit.recoverySeconds
      const dying = extinguish(t, down, !!cue.reduced, hit.duration)
      element.life = dying.life
      element.out = dying.out
      element.wind *= 1 - step(hit.reaction, 0, 0.66)
    }
  }
  element.time = seconds(cue.time)
  return element
}

/** Install only on an exact, measured export. The effect lives in model space,
 * separate from the bending skin. No reparenting or edits to the source buffers. */
export function attachLivingTail(root: T.Object3D, sha256: string) {
  if (!Object.hasOwn(sockets, sha256)) return
  const fit = sockets[sha256 as keyof typeof sockets]
  const mesh = root.getObjectByName('body')
  if (!(mesh instanceof T.SkinnedMesh)) return
  const body = mesh
  const original = body.geometry
  const { bones, boneInverses } = body.skeleton
  const socket = new T.Vector3()
  const other = new T.Vector3()
  let cap: T.BufferGeometry | undefined
  let anchor: () => T.Vector3
  if ('cap' in fit) {
    const index = bones.findIndex((b) => b.name === fit.cap)
    const bone = bones[index],
      inverse = boneInverses[index]
    if (!bone || !inverse) return
    const cut = reshapeTail(original, index)
    cap = cut.geometry
    const offset = cut.anchor.applyMatrix4(body.bindMatrix).applyMatrix4(inverse)
    anchor = () => socket.copy(offset).applyMatrix4(bone.matrixWorld)
  } else {
    const [a, b] = fit.points
    if (a === undefined || b === undefined || Math.max(a, b) >= original.getAttribute('position').count)
      return
    anchor = () =>
      body
        .getVertexPosition(a, socket)
        .lerp(body.getVertexPosition(b, other), 0.5)
        .applyMatrix4(body.matrixWorld)
  }
  const ember = createEmber(fit.shape as FlameShape)
  const group = ember.root
  group.name = 'LivingTail'
  root.add(group)
  function pose(cue: TailCue, options: Partial<TailOptions> = {}) {
    const style = options.style ?? 'fire'
    if (cap) body.geometry = style === 'original' ? original : cap
    root.updateWorldMatrix(true, false)
    root.updateMatrixWorld(true)
    group.position.copy(root.worldToLocal(anchor()))
    const frame = tailFrame(cue, options)
    frame.size *= fit.scale
    ember.pose(frame)
    if (style !== 'fire') group.visible = false
    group.updateMatrixWorld(true)
  }
  function dispose() {
    if (body.geometry === cap) body.geometry = original
    cap?.dispose()
    ember.dispose()
  }
  return { root: group, scale: fit.scale, pose, dispose }
}
