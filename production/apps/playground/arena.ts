import * as T from 'three'
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js'
import { eyelids } from './blink.ts'
import { type CombatFrame, requireDuelClips } from './combat.ts'
import { createEffects } from './effects.ts'
import type { Face } from './face.ts'
import { createFighters } from './fighters.ts'
import { load } from './herd.ts'
import { createStage } from './stage.ts'

declare const PACKED: { glb: string; eyes?: Face; walkSpeed: number }[]
export type View = 'both' | 'attacker' | 'target'

export async function createArena(canvas: HTMLCanvasElement) {
  const file = PACKED[0]
  if (!file) throw Error('A rig is required')
  const bytes = Uint8Array.from(atob(file.glb), (c) => c.charCodeAt(0))
  const dragon = await load(bytes.buffer, file.walkSpeed, file.eyes)
  requireDuelClips(dragon.clips.map((c) => c.name))
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true })
  const scene = new T.Scene()
  const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.01, 100)
  const light = new T.HemisphereLight(0xfff8ef, 0xb9c8f6, 1.92)
  const sun = new T.DirectionalLight(0xffeedb, 2.34)
  const rim = new T.DirectionalLight(0xffe4af, 1.6)
  const fill = new T.DirectionalLight(0xe1f5ff, 0.89)
  scene.add(light, sun, rim, fill)
  sun.position.set(2, 7, 6)
  rim.position.set(-2, 4, -5)
  fill.position.set(-6, 3, 4)
  // The body, iris texture and rig are shared. Lids and poses belong to each instance.
  function player(x: number) {
    const root = clone(dragon.scene)
    const parent = new T.Group()
    parent.position.x = x
    if (x > 0) parent.rotation.y = Math.PI
    parent.add(root)
    scene.add(parent)
    return root
  }
  const left = player(-4.8)
  const right = player(4.8)
  const fighters = createFighters(left, right, dragon.clips)
  function face(root: T.Object3D, { blink, look }: typeof fighters.left) {
    root.traverse((o) => {
      if (!(o instanceof T.SkinnedMesh)) return
      const mat = (o.material as T.MeshStandardMaterial).clone()
      o.material = mat
      if (file?.eyes && 'center' in file.eyes) eyelids(mat, file.eyes, blink, look)
    })
  }
  face(left, fighters.left)
  face(right, fighters.right)
  const floor = createStage(scene, renderer)
  const effects = createEffects(scene)
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  const center = new T.Vector3()
  const { smoothstep: step } = T.MathUtils
  function render(f: CombatFrame, view: View = 'both', restSeconds = 0) {
    const { air } = f
    const width = Math.max(1, canvas.clientWidth)
    const height = Math.max(1, canvas.clientHeight)
    const ratio = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(2400000 / (width * height)))
    const w = Math.max(1, Math.round(width * ratio)),
      h = Math.max(1, Math.round(height * ratio))
    if (canvas.width !== w || canvas.height !== h) renderer.setSize(w, h, false)
    fighters.pose(f, restSeconds)
    const down = f.lethal ? step(f.reaction, 0.24, 0.7) : 0
    const aspect = w / h
    const both = view === 'both'
    const focus = view === 'attacker'
    // Wait until the wind-up has finished before closing in. Keep room on
    // the right for the tail on the return, even for an airborne knockout.
    const zoom = reduced.matches ? 0 : step(f.strike, 0.24, 0.43) - step(f.strike, 0.46, 0.75)
    const drift = reduced.matches ? 0 : step(f.strike, 0.26, 0.45) - step(f.strike, 0.575, 0.83)
    const span = both
      ? Math.max((air ? 9.62 : 8.28) * aspect, (air ? 20.9 : 19.8) - 4.5 * zoom)
      : Math.max((air ? 9.82 : 8.38) * aspect, 8.68)
    const tall = span / aspect
    const x = both ? 1.48 * drift : focus ? -4.8 + left.position.x : 4.8 - right.position.x - 1.2 * down
    const y =
      (air ? 3 : 2.15) + (both ? 0.36 : 0.55) * zoom - (view === 'target' ? (air ? 2 : 0.83) : 0) * down
    // Stay closer to profile when inspecting a guard to keep the eye visible behind the rim.
    const yaw = both ? 0.035 : focus ? 0.43 : f.outcome === 'block' ? -0.04 : -0.43 - 0.34 * down
    const tilt = both ? 0.196 : 0.174 + (focus ? 0 : 0.19 * down)
    center.set(x, y, 0)
    camera.position.set(x + 30 * Math.sin(yaw), y + 30 * Math.tan(tilt), 30 * Math.cos(yaw))
    camera.lookAt(center)
    camera.left = -span / 2
    camera.right = span / 2
    camera.top = tall / 2
    camera.bottom = -tall / 2
    camera.updateProjectionMatrix()
    scene.updateMatrixWorld(true)
    effects.group.visible = false
    floor(air ? 1 - down * 0.54 : 0)
    effects.group.visible = true
    effects.update(f, left, right, reduced.matches)
    renderer.render(scene, camera)
  }
  return { render }
}
