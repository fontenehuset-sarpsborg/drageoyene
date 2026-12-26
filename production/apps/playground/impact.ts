import * as T from 'three'
import type { CombatFrame } from './combat.ts'

const { smoothstep: step } = T.MathUtils

// A faceted guard, tilted toward the shared camera. The broad edge and
// narrow inner inset keep its silhouette even when viewed without color.
export function createGuard(parent: T.Group) {
  const shield = new T.Group()
  parent.add(shield)
  shield.rotation.set(0, -1.35, 0, 'ZXY')
  const layer = (geometry: T.BufferGeometry, color: number, order: number) => {
    const material = new T.MeshBasicMaterial({
      color,
      side: T.DoubleSide,
      transparent: true,
      depthWrite: false,
    })
    material.forceSinglePass = true
    const mesh = new T.Mesh(geometry, material)
    mesh.renderOrder = order
    shield.add(mesh)
    return mesh
  }
  const face = layer(new T.CircleGeometry(1, 10), 0x149ad7, 1)
  const border = layer(new T.RingGeometry(0.85, 1, 10), 0x047fb9, 2)
  const edge = layer(new T.RingGeometry(0.9, 0.96, 10), 0xf4ffff, 3)
  const inset = layer(new T.RingGeometry(0.7, 0.73, 10), 0xbafaff, 4)
  const mark = layer(new T.RingGeometry(0.26, 0.42, 4), 0xffffed, 5)
  mark.scale.y = 1.25
  return (f: CombatFrame, height: number) => {
    const t = f.defenseTime
    const open = step(t, -0.31, -0.085) - step(t, 0.1, 0.43)
    shield.visible = f.outcome === 'block' && open > 0
    if (!shield.visible) return
    const kick = step(t, 0, 0.09) - step(t, 0.09, 0.37)
    const pulse = step(f.sinceHit, -0.014, 0.035) - step(f.sinceHit, 0.055, 0.27)
    shield.position.set(1.762 + 0.09 * kick, height - 0.12, 0)
    shield.scale.set(1.56 * open, (1.51 + 0.12 * pulse) * open, 1)
    face.material.opacity = (0.32 + 0.24 * pulse) * open
    border.material.opacity = edge.material.opacity = open
    inset.material.opacity = mark.material.opacity = 0.94 * open
  }
}

type Spark = (x: number, y: number, z: number, a: number, length: number, r: number, c: number) => void
export function burst(f: CombatFrame, scale: number, height: number, spark: Spark) {
  if (!f.hit || f.sinceHit >= 0.43 || f.outcome === 'dodge') return
  const block = f.outcome === 'block'
  const critical = f.outcome === 'critical' && f.landed
  const wing = f.attack === 'wingBash'
  const warm = block || (wing && !critical) ? 0x148ccd : 0xff7316
  const pale = block || (wing && !critical) ? 0x54f8ff : 0xffc831
  const x = 1.78,
    y = height
  const u = f.sinceHit / 0.43
  const s = block ? 0.46 : f.impactStrength ** 0.6
  const factor = (0.38 + 0.75 * s) * scale
  const radius = (0.25 + 1.83 * (1 - (1 - u) ** 3)) * factor
  const pop = (1 - step(u, 0.1, 0.8)) * factor
  for (let i = 0; i < 7 + 18 * s; i++) {
    // Reflected shards fly back toward the attacker.
    const a = block ? Math.PI + 1.25 * Math.sin(i * 2.4) : i * 2.4 + 0.37
    const r = radius * (1 + 0.27 * Math.sin(i * 71))
    const size = pop * (0.6 + 0.4 * Math.cos(i * 5))
    spark(
      x + Math.cos(a) * r,
      y + Math.sin(a) * r - 0.65 * u * u,
      0.36 + Math.cos(i) * 0.34,
      a,
      0.48 * size,
      0.082 * size,
      i % 3 === 0 ? 0xfffdf4 : i % 3 === 1 ? pale : warm,
    )
  }
  if (critical) {
    // Four long tapered points with shorter points between. The white
    // center stays small enough to leave both faces visible.
    const fade = (1 - step(u, 0.16, 0.77)) * scale
    const size = (0.84 + 0.37 * s) * (1 + 0.32 * step(u, 0, 0.23))
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 + 0.27
      const r = (i % 2 ? 0.56 : 1.08) * size
      const dx = Math.cos(a) * r,
        dy = Math.sin(a) * r
      spark(x + dx, y + dy, 0.78, a, r * 0.87 * fade, 0.135 * fade, 0xffaf15)
      spark(x + dx * 0.94, y + dy * 0.94, 0.88, a, r * 0.68 * fade, 0.064 * fade, 0xfffff1)
    }
  }
  spark(x, y, 0.57, 0.3, pop * 0.7, pop * 0.17, 0xfffae8)
  spark(x, y, 0.57, 1.9, pop * 0.83, pop * 0.17, 0xfffae8)
}
