import * as T from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js'

export type Dragon = { scene: T.Object3D; clips: T.AnimationClip[]; walkSpeed: number }
export type Actor = { root: T.Object3D; play(clip: string): void; update(dt: number): void; stop(): void }

export async function load(bytes: ArrayBuffer, walkSpeed: number): Promise<Dragon> {
  const gltf = await new GLTFLoader().parseAsync(bytes, '')
  gltf.scene.traverse((o) => {
    if (!(o instanceof T.SkinnedMesh)) return
    // Bones move the surface outside the box it had at rest.
    o.frustumCulled = false
    const m = o.material as T.MeshStandardMaterial
    m.metalness = 0
    m.roughness = 0.8
  })
  return { scene: gltf.scene, clips: gltf.animations, walkSpeed }
}

/** Every actor has its own skeleton and shares shape and picture with the others. */
export function actor(dragon: Dragon): Actor {
  const root = clone(dragon.scene)
  const mixer = new T.AnimationMixer(root)
  let now: T.AnimationAction | undefined
  const play = (name: string) => {
    const clip = dragon.clips.find((c) => c.name === name)
    if (!clip) return
    const next = mixer.clipAction(clip)
    const once = name === 'bite'
    next.reset().setLoop(once ? T.LoopOnce : T.LoopRepeat, once ? 1 : Number.POSITIVE_INFINITY)
    next.play()
    if (now && now !== next) now.crossFadeTo(next, 0.2, false)
    now = next
  }
  mixer.addEventListener('finished', () => play('idle'))
  return {
    root,
    play,
    update: (dt) => mixer.update(dt),
    stop: () => {
      mixer.stopAllAction()
      mixer.uncacheRoot(root)
    },
  }
}
