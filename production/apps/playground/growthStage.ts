import * as T from 'three'
import type { Face } from './face.ts'
import { framing, type Growth, order, panels, studyFrame, type WindowBox } from './growthPlan.ts'
import { growthShape } from './growthShape.ts'
import { load } from './herd.ts'
import { createSpecimen } from './specimen.ts'

declare const PACKED: { glb: string; eyes?: Face; walkSpeed: number }[]
export async function createGrowthStage(canvas: HTMLCanvasElement) {
  const file = PACKED[0]
  if (!file) throw Error('Missing Classic')
  const bytes = Uint8Array.from(atob(file.glb), (c) => c.charCodeAt(0))
  const dragon = await load(bytes.buffer, file.walkSpeed, file.eyes)
  const scene = new T.Scene()
  const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.01, 100)
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.autoClear = false
  renderer.setClearColor(0, 0)
  renderer.info.autoReset = false
  const light = (color: number, strength: number, x: number, y: number, z: number) => {
    const source = new T.DirectionalLight(color, strength)
    source.position.set(x, y, z)
    scene.add(source)
  }
  scene.add(new T.HemisphereLight(0xfff8ef, 0xb9c8f6, 1.92))
  light(0xffeedb, 2.34, 2, 7, 6)
  light(0xffe4af, 1.6, -2, 4, -5)
  light(0xe1f5ff, 0.89, -6, 3, 4)
  const actors = order.map((stage) => {
    const a = createSpecimen(dragon, { stage, shape: growthShape })
    scene.add(a.parent)
    return { stage, ...a }
  })
  const target = new T.Vector3()
  const draw = (a: (typeof actors)[number], g: Growth, windowBox: WindowBox, detail: boolean) => {
    const { left, bottom, width, height } = windowBox
    if (width < 1 || height < 1) return
    for (const other of actors) other.parent.visible = other === a
    const pan = framing(g, a.stage, detail)
    target.set(pan.x, pan.y, 0)
    if (pan.follow) target.add(a.focus)
    const half = Math.max(pan.height, (pan.width * height) / width) * 0.5
    camera.top = half
    camera.bottom = -half
    camera.right = (half * width) / height
    camera.left = -camera.right
    camera.position.set(Math.sin(g.angle) * 24, 2.5, Math.cos(g.angle) * 24).add(target)
    camera.lookAt(target)
    camera.updateProjectionMatrix()
    renderer.setViewport(left, bottom, width, height)
    renderer.render(scene, camera)
  }
  function render(g: Growth, split: number, gap: number) {
    const width = Math.max(1, canvas.clientWidth),
      height = Math.max(1, canvas.clientHeight)
    const dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(1800000 / (width * height)))
    const w = Math.max(1, Math.round(width * dpr)),
      h = Math.max(1, Math.round(height * dpr))
    if (w !== canvas.width || h !== canvas.height) renderer.setSize(w, h, false)
    renderer.info.reset()
    renderer.clear()
    const { top, detail } = panels(w, h, split * dpr, gap * dpr)
    actors.forEach((a, i) => {
      const f = studyFrame(g, a.stage)
      a.pose(f.recipe, f.pose, f.motion, g.solid)
      const region = top[i]
      if (region) draw(a, g, region, false)
      if (a.stage === g.selected) draw(a, g, detail, true)
    })
    const { calls, triangles } = renderer.info.render
    return { calls, triangles }
  }
  return {
    render,
    durations: new Map(dragon.clips.map((c) => [c.name, c.duration])),
    dispose() {
      for (const a of actors) a.dispose()
      dragon.scene.traverse((o) => {
        if (!(o instanceof T.SkinnedMesh)) return
        const material = o.material as T.MeshStandardMaterial
        material.map?.image?.close?.()
        material.map?.dispose()
        material.dispose()
        o.geometry.dispose()
        o.skeleton.dispose()
      })
      renderer.dispose()
    },
  }
}
