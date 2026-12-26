import * as T from 'three'
import { requireDuelClips } from './combat.ts'
import type { Face } from './face.ts'
import { load } from './herd.ts'
import type { Preview } from './living.ts'
import type { Recipe } from './recipe.ts'
import { createSpecimen } from './specimen.ts'

declare const PACKED: { glb: string; eyes?: Face; walkSpeed: number }[]

export type { Preview } from './living.ts'

export async function createCreatorStage(canvas: HTMLCanvasElement) {
  const file = PACKED[0]
  if (!file) throw Error('Missing model')
  const bytes = Uint8Array.from(atob(file.glb), (c) => c.charCodeAt(0))
  const dragon = await load(bytes.buffer, file.walkSpeed, file.eyes)
  requireDuelClips(dragon.clips.map((c) => c.name))
  const scene = new T.Scene()
  const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.01, 100)
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true })
  const sun = new T.DirectionalLight(0xffeedb, 2.34),
    rim = new T.DirectionalLight(0xffe4af, 1.6),
    fill = new T.DirectionalLight(0xe1f5ff, 0.89)
  sun.position.set(2, 7, 6)
  rim.position.set(-2, 4, -5)
  fill.position.set(-6, 3, 4)
  scene.add(new T.HemisphereLight(0xfff8ef, 0xb9c8f6, 1.92), sun, rim, fill)
  const main = createSpecimen(dragon)
  scene.add(main.parent)
  const actors = [main]
  const target = new T.Vector3()
  function render(r: Recipe, p: Preview) {
    const width = Math.max(1, canvas.clientWidth),
      height = Math.max(1, canvas.clientHeight)
    const ratio = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(1800000 / (width * height)))
    const w = Math.max(1, Math.round(width * ratio)),
      h = Math.max(1, Math.round(height * ratio))
    if (canvas.width !== w || canvas.height !== h) renderer.setSize(w, h, false)
    const team = p.view === 'team'
    const extra = Math.max(0, r.size - 1)
    const spacing = extra * 3.5
    while (team && actors.length < 6) {
      const actor = createSpecimen(dragon)
      actors.push(actor)
      scene.add(actor.parent)
    }
    for (const [i, a] of actors.entries()) {
      a.parent.visible = team || !i
      if (!a.parent.visible) continue
      const right = i % 2 === 1
      a.parent.position.set(
        team ? (right ? 4.23 : -4.23) : 0,
        i < 2 ? 0 : i <= 3 ? 7.85 + spacing : -6.1 - extra,
        0,
      )
      a.parent.rotation.y = team ? (right ? Math.PI + 0.23 : -0.23) : 0
      a.parent.updateMatrixWorld(true)
      a.pose(r, i === 0 ? p : { ...p, action: 'idle', time: p.time + i * 0.91 })
    }
    const high = p.view === 'back'
    const air =
      p.action === 'hover' ||
      p.action === 'takeoff' ||
      p.action === 'land' ||
      (p.air && ['dash', 'wingBash', 'hit', 'defeat', 'weak'].includes(p.action))
    const action = p.action === 'dash' || p.action === 'wingBash'
    let x = action ? 10 : 8,
      y = air ? (action ? 9.8 : 8.4) : action ? 7.6 : 6.15
    target.set(action ? 0.79 : 0, air ? (action ? 4.04 : 3.34) : action ? 3.0 : 2.36, 0)
    if (p.action === 'hit') x = 9
    if (p.action === 'defeat' || p.action === 'revive') {
      x = 9.7
      target.x = -0.55
    }
    if (p.view === 'head' || p.view === 'tail') {
      target.copy(main.focus)
      if (p.view === 'head') target.add(new T.Vector3(0.15, 0.22, 0))
      x = p.view === 'head' ? 3.65 : 3.75
      y = p.view === 'tail' && action ? 4.25 : 3.65
    } else if (team) {
      x = 18.8
      y = 20.82 + spacing + extra * 2
      target.set(0, 3.48 + spacing * 0.5, 0)
    } else if (high) {
      target.set(action ? 0.8 : target.x, air ? 2.99 : 2.25, 0)
      x = Math.max(x, 8.5)
      y = air ? 10 : 7.45
    }
    if (!team && p.view !== 'head' && r.tail !== 'bare') {
      y += 2.38 * extra
      target.y += 0.82 * extra
      x += 1.7 * extra
    }
    const half = Math.max(y, (x * h) / w) / 2
    camera.top = half
    camera.bottom = -half
    camera.right = (half * w) / h
    camera.left = -camera.right
    const turn = Number.isFinite(p.angle) ? p.angle : 0
    const angle = team ? 0 : turn - (high ? 0.67 : 0)
    camera.position.set(Math.sin(angle) * 24, high ? 16 : team ? 1.2 : 2.5, Math.cos(angle) * 24).add(target)
    camera.lookAt(target)
    camera.updateProjectionMatrix()
    renderer.render(scene, camera)
    const { calls, triangles } = renderer.info.render
    return { calls, triangles }
  }
  return {
    render,
    dispose() {
      for (const a of actors) a.dispose()
      dragon.scene.traverse((o) => {
        if (!(o instanceof T.SkinnedMesh)) return
        const material = o.material as T.MeshStandardMaterial
        material.map?.dispose()
        material.map?.image?.close?.()
        material.dispose()
        o.geometry.dispose()
        o.skeleton.dispose()
      })
      renderer.dispose()
    },
  }
}
