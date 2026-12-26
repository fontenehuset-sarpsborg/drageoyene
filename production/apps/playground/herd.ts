import * as T from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js'

import { attachFace, type Face } from './face.ts'

export type Dragon = {
  scene: T.Object3D
  clips: T.AnimationClip[]
  walkSpeed: number
  eyes?: Face | undefined
}
export type Actor = {
  root: T.Object3D
  blink(): void
  play(clip: string): void
  update(dt: number): void
  stop(): void
}

export async function load(bytes: ArrayBuffer, walkSpeed: number, eyes?: Face): Promise<Dragon> {
  const gltf = await new GLTFLoader().parseAsync(bytes, '')
  gltf.scene.traverse((o) => {
    if (!(o instanceof T.SkinnedMesh)) return
    // Bones move the surface outside the box it had at rest.
    o.frustumCulled = false
    const m = o.material as T.MeshStandardMaterial
    m.metalness = 0
    m.roughness = 0.8
  })
  return { scene: gltf.scene, clips: gltf.animations, walkSpeed, eyes }
}

/**
 * Every actor has its own skeleton and shares shape and picture with the others.
 * With "alone" it also gets its own copy of the picture, the way ten different
 * dragons would have, so a measurement does not look better than the game will.
 */
export function actor(dragon: Dragon, alone = false): Actor {
  const root = clone(dragon.scene)
  const own: { dispose(): void }[] = []
  const eyes = dragon.eyes
  if (alone || eyes) {
    root.traverse((o) => {
      if (!(o instanceof T.SkinnedMesh)) return
      const material = (o.material as T.MeshStandardMaterial).clone()
      const picture = material.map?.image as ImageBitmap | undefined
      if (alone && material.map && picture) {
        const canvas = document.createElement('canvas')
        canvas.width = picture.width
        canvas.height = picture.height
        canvas.getContext('2d')?.drawImage(picture, 0, 0)
        const copy = new T.CanvasTexture(canvas)
        copy.flipY = material.map.flipY
        copy.colorSpace = material.map.colorSpace
        material.map = copy
        own.push(copy, { dispose: () => (canvas.width = 0) })
      }
      o.material = material
      own.push(material)
    })
  }
  const face = eyes ? attachFace(root, eyes) : undefined
  const mixer = new T.AnimationMixer(root)
  let now: T.AnimationAction | undefined
  const play = (name: string) => {
    const clip = dragon.clips.find((c) => c.name === name)
    if (!clip) return
    const next = mixer.clipAction(clip)
    const once = name === 'bite'
    next.reset().setLoop(once ? T.LoopOnce : T.LoopRepeat, once ? 1 : Number.POSITIVE_INFINITY)
    // Holds the last pose, or the next clip would fade in from the shape the mesh was made in.
    next.clampWhenFinished = once
    next.play()
    if (now && now !== next) now.crossFadeTo(next, 0.2, false)
    now = next
  }
  // Something else may have been chosen while the bite was fading out.
  mixer.addEventListener('finished', (e) => {
    if (e.action === now) play('idle')
  })
  return {
    root,
    play,
    blink: () => face?.trigger(),
    update: (dt) => {
      mixer.update(dt)
      face?.update(dt)
    },
    stop: () => {
      face?.dispose()
      mixer.stopAllAction()
      mixer.uncacheRoot(root)
      // Every copy has a small picture of its bones on the graphics card.
      root.traverse((o) => {
        if (o instanceof T.SkinnedMesh) o.skeleton.dispose()
      })
      for (const o of own) o.dispose()
    },
  }
}
