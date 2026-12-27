import * as T from 'three'
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js'
import { eyelids } from './blink.ts'
import { fallContact } from './collapse.ts'
import { type CombatFrame, requireDuelClips } from './combat.ts'
import { createEffects } from './effects.ts'
import type { Face } from './face.ts'
import { createFighters } from './fighters.ts'
import { load } from './herd.ts'
import { attachLivingTail } from './livingTail.ts'
import { bossScale, bossX, centerX, footing, framing, reserves, standby, tilt, type View } from './stage.ts'

declare const PACKED: { glb: string; eyes?: Face; walkSpeed: number }[]

export type { View } from './stage.ts'

export async function createArena(canvas: HTMLCanvasElement) {
  const file = PACKED[0]
  if (!file) throw Error('A rig is required')
  const bytes = Uint8Array.from(atob(file.glb), (c) => c.charCodeAt(0))
  const dragon = await load(bytes.buffer, file.walkSpeed, file.eyes)
  requireDuelClips(dragon.clips.map((c) => c.name))
  // A custom --duel file may share the clips without sharing the tail topology.
  const digest = await globalThis.crypto?.subtle?.digest('SHA-256', bytes)
  const hash = digest
    ? Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('')
    : ''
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

  // Reuse one silhouette. Only shift red scales on the
  // opposing side and reserves, retaining ivory horns and eyelid detail.
  function player(x: number, y: number, size: number, role: 'ally' | 'target' | 'reserve') {
    const root = clone(dragon.scene)
    const parent = new T.Group()
    parent.position.set(x, y, 0)
    parent.scale.setScalar(size)
    if (x > 0) parent.rotation.y = Math.PI
    parent.add(root)
    scene.add(parent)
    return { parent, root, shadow: footing(parent, role), tail: attachLivingTail(root, hash) }
  }
  const left = player(-centerX, 0, 1, 'ally')
  const right = player(centerX, 0, 1, 'target')
  const fighters = createFighters(left.root, right.root, dragon.clips)
  function face(
    root: T.Object3D,
    eyes: { blink: T.IUniform<number>; look: T.IUniform<T.Vector3> | undefined },
    color: number,
    reserve = false,
  ) {
    root.traverse((o) => {
      if (!(o instanceof T.SkinnedMesh)) return
      const mat = (o.material as T.MeshStandardMaterial).clone()
      o.material = mat
      if (file?.eyes && 'center' in file.eyes) eyelids(mat, file.eyes, eyes.blink, eyes.look)
      const faceShader = mat.onBeforeCompile
      const key = mat.customProgramCacheKey()
      mat.customProgramCacheKey = () => `${key}-teams`
      mat.onBeforeCompile = (shader, renderer) => {
        faceShader.call(mat, shader, renderer)
        shader.uniforms.teamInk = { value: new T.Color(color) }
        shader.uniforms.tintAmount = { value: color ? 1 : 0 }
        shader.uniforms.quiet = { value: reserve ? 1 : 0 }
        shader.fragmentShader =
          'uniform vec3 teamInk; uniform float tintAmount,quiet;\n' +
          shader.fragmentShader
            .replace(
              '#include <color_fragment>',
              `
          #include <color_fragment>
          vec3 coat=diffuseColor.rgb;
          float red=smoothstep(.025,.18,coat.r-coat.g*2.6)*tintAmount;
          vec3 ink=coat.r*teamInk+vec3(coat.b*.44,coat.g*.8,coat.g*.51);
          diffuseColor.rgb=mix(coat,ink,red);
        `,
            )
            .replace(
              '#include <opaque_fragment>',
              `
          float edge=1.-smoothstep(.06,.35,abs(dot(normalize(vViewPosition),normal)));
          outgoingLight=mix(outgoingLight,outgoingLight*.51,edge*.66);
          outgoingLight=mix(outgoingLight,vec3(.14,.245,.28),.105*quiet);
          #include <opaque_fragment>
        `,
            )
      }
    })
  }
  face(left.root, fighters.left, 0)
  face(right.root, fighters.right, 0x1986de)
  const colors = [0xe78b23, 0x8950cf, 0xe23670, 0x139991]
  const wingmates = reserves.map(({ x, y, size, phase }, i) => {
    const actor = player(x, y, size, 'reserve')
    const idle = standby(actor.root, dragon.clips, phase)
    face(actor.root, idle, colors[i] ?? 0, true)
    actor.shadow(0)
    return { parent: actor.parent, idle, tail: actor.tail, phase }
  })
  const effects = createEffects(scene)
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  const center = new T.Vector3()
  function render(f: CombatFrame, view: View = 'team', restSeconds = 0, priorSeconds = 0) {
    const width = Math.max(1, canvas.clientWidth)
    const height = Math.max(1, canvas.clientHeight)
    const ratio = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(2400000 / (width * height)))
    const w = Math.max(1, Math.round(width * ratio)),
      h = Math.max(1, Math.round(height * ratio))
    if (canvas.width !== w || canvas.height !== h) renderer.setSize(w, h, false)

    const boss = f.boss
    right.parent.scale.setScalar(boss ? bossScale : 1)
    right.parent.position.x = boss ? bossX : centerX
    fighters.pose(f, restSeconds)
    left.shadow(f.air ? 1 : 0)
    right.shadow(f.air ? 1 - (f.lethal ? T.MathUtils.smoothstep(f.reaction, 0, fallContact) : 0) : 0)
    const time = priorSeconds + f.time + restSeconds
    const cue = { clip: f.air ? 'hover' : 'idle', phase: 0, time, reduced: reduced.matches }
    // Keep the flame upright through a recoil, but let each team's parent
    // mirror the direction. No change to framing, actor state or damage.
    left.tail?.root.quaternion.copy(left.root.quaternion).invert()
    right.tail?.root.quaternion.copy(right.root.quaternion).invert()
    left.tail?.pose(cue)
    right.tail?.pose({ ...cue, target: f, rest: restSeconds })
    for (const { parent, idle, tail, phase } of wingmates) {
      parent.visible = view === 'team' && !boss
      if (parent.visible) {
        idle.pose(reduced.matches ? 0 : time)
        tail?.pose({ ...cue, clip: 'idle', time: time + phase }, { intensity: 0.48, particles: 0 })
      }
    }
    const { x, y, span, tall } = framing(
      boss ? 'boss' : view,
      w / h,
      f.lethal && boss ? f.reaction : 0,
      reduced.matches,
    )
    center.set(x, y, 0)
    camera.position.set(x, y + 30 * Math.tan(tilt), 30)
    camera.lookAt(center)
    camera.left = -span / 2
    camera.right = span / 2
    camera.top = tall / 2
    camera.bottom = -tall / 2
    camera.updateProjectionMatrix()
    effects.update(f, left.root, right.root, reduced.matches)
    renderer.render(scene, camera)
  }
  return { render }
}
