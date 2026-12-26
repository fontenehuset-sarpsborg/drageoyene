import * as T from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js'

import type { AssetEntry } from '../../src/assets/manifest.ts'
import { attachFace, type Face } from './face.ts'
import { flightRoute, isAirClip } from './flight.ts'
import { createLayers, type Layers } from './layers.ts'

export type Dragon = {
  scene: T.Object3D
  clips: T.AnimationClip[]
  walkSpeed: number
  eyes?: Face | undefined
  motions?: AssetEntry['clips'] | undefined
}
export type Actor = {
  root: T.Object3D
  readonly layers: Layers
  readonly playing: string | undefined
  blink(): void
  play(clip: string): void
  update(dt: number): void
  stop(): void
}

export async function load(
  bytes: ArrayBuffer,
  walkSpeed: number,
  eyes?: Face,
  motions?: AssetEntry['clips'],
): Promise<Dragon> {
  const gltf = await new GLTFLoader().parseAsync(bytes, '')
  gltf.scene.traverse((o) => {
    if (!(o instanceof T.SkinnedMesh)) return
    // Bones move the surface outside the box it had at rest.
    o.frustumCulled = false
    const m = o.material as T.MeshStandardMaterial
    m.metalness = 0
    m.roughness = 0.8
  })
  return { scene: gltf.scene, clips: gltf.animations, walkSpeed, eyes, motions }
}

/**
 * Every actor has its own skeleton and shares shape and picture with the others.
 * With "alone" it also gets its own copy of the picture, the way ten different
 * dragons would have, so a measurement does not look better than the game will.
 */
export function actor(dragon: Dragon, alone = false, onImpact?: (clip: string) => void): Actor {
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
  const layers = createLayers(root)
  const mixer = new T.AnimationMixer(root)
  const flight = flightRoute(dragon.clips.map((c) => c.name))
  let now: T.AnimationAction | undefined
  let outgoing: T.AnimationAction | undefined
  let hitAt: number | undefined
  const start = (name: string, joined = false) => {
    const clip = dragon.clips.find((c) => c.name === name)
    if (!clip) return
    // Three captures the current value on first binding. Keep authored
    // values, even if the previous clip skipped the head or face tracks.
    const reapply = layers.restore()
    const next = mixer.clipAction(clip)
    const motion = dragon.motions?.find((m) => m.name === name)
    const loop =
      flight && isAirClip(name)
        ? name !== 'takeoff' && name !== 'landing'
        : (motion?.loop ?? !['bite', 'curious', 'startle'].includes(name))
    hitAt = loop ? undefined : motion?.hitAt
    outgoing?.stop()
    outgoing = undefined
    next
      .reset()
      .setEffectiveWeight(1)
      .setLoop(loop ? T.LoopRepeat : T.LoopOnce, loop ? Infinity : 1)
    next.clampWhenFinished = !loop
    next.play()
    if (now && now !== next) {
      if (joined) now.stop()
      else {
        outgoing = now
        now.crossFadeTo(next, Math.min(0.2, clip.duration / 3), false)
      }
    }
    now = next
    layers.begin(clip.name)
    if (reapply) layers.apply(0)
  }
  const play = (name: string) => {
    const next = flight ? flight.request(now?.getClip().name, name) : name
    if (next) start(next)
  }
  return {
    root,
    layers: layers.controls,
    play,
    get playing() {
      return now?.getClip().name
    },
    blink: () => face?.trigger(),
    update: (dt) => {
      if (!Number.isFinite(dt) || dt < 0) return
      // Remove last frame’s overlays before Three reads or reuses any track.
      layers.restore()
      // Split a long frame at each shared pose. Carry the spare time into
      // the next clip so a slow device neither pauses nor skips a landing.
      let remaining = dt
      while (flight && now) {
        const clip = now.getClip()
        const next = flight.after(clip.name)
        const left = clip.duration - now.time
        if (!next || left > remaining + 1e-7) break
        mixer.update(left)
        remaining = Math.max(0, remaining - left)
        start(next, isAirClip(next) || next === 'idle')
      }
      mixer.update(remaining)
      face?.update(dt)
      if (!now) return
      const clip = now.getClip()
      const phase = now.time / clip.duration
      face?.pose(clip.name, phase)
      layers.apply(dt, remaining)
      // Finish outside the mixer callback. Only the current swing can fire,
      // even if a frame passes both the hit and the end of the clip.
      const impact = hitAt !== undefined && phase >= hitAt
      if (impact) hitAt = undefined
      if (now.paused && now.clampWhenFinished) play('idle')
      if (impact) onImpact?.(clip.name)
    },
    stop: () => {
      layers.controls.reset()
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
