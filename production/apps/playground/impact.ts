import * as T from 'three'
import type { CombatFrame } from './combat.ts'

const { smoothstep: step } = T.MathUtils

const shieldX = 2.06
// The leading edge stops just short of the target, or at the raised guard.
export const contactX = (f: CombatFrame) => (f.outcome === 'block' ? shieldX - 0.52 : 2.16)

// A faceted guard, tilted toward the shared camera. The broad edge and
// narrow inner inset keep its silhouette even when viewed without color.
export function createGuard(parent: T.Group) {
  const shield = new T.Group()
  parent.add(shield)
  shield.rotation.set(0, -1.16, 0, 'ZXY')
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
  const face = layer(new T.CircleGeometry(1, 10), 0x0d94ba, 1)
  const border = layer(new T.RingGeometry(0.85, 1, 10), 0x13478d, 2)
  const edge = layer(new T.RingGeometry(0.9, 0.96, 10), 0xf4ffff, 3)
  const inset = layer(new T.RingGeometry(0.7, 0.73, 10), 0xbafaff, 4)
  const mark = layer(new T.RingGeometry(0.26, 0.42, 4), 0xffea93, 5)
  mark.scale.y = 1.25
  return (f: CombatFrame, height: number) => {
    const t = f.defenseTime
    const open = step(t, -0.28, -0.11) - step(t, 0.065, 0.27)
    shield.visible = f.outcome === 'block' && open > 0
    if (!shield.visible) return
    const kick = step(t, 0, 0.09) - step(t, 0.09, 0.37)
    const pulse = f.hit ? 1 - step(f.sinceHit, 0.015, 0.14) : 0
    shield.position.set(shieldX + 0.075 * kick, height - 0.12, 0)
    shield.scale.set(1.34 * open, (1.35 + 0.1 * pulse) * open, 1)
    face.material.opacity = (0.55 + 0.21 * pulse) * open
    border.material.opacity = edge.material.opacity = open
    inset.material.opacity = mark.material.opacity = 0.94 * open
  }
}

type Spark = (x: number, y: number, z: number, a: number, length: number, r: number, c: number) => void
export function burst(f: CombatFrame, scale: number, height: number, spark: Spark) {
  if (!f.hit || f.sinceHit >= 0.25 || f.outcome === 'dodge') return
  const block = f.outcome === 'block'
  const critical = f.outcome === 'critical' && f.landed
  const cool = block || (f.attack === 'wingBash' && !critical)
  const rim = cool ? 0x017abc : 0xff6513
  const bright = cool ? 0x40faff : 0xffc31a
  const x = contactX(f)
  const u = f.sinceHit / 0.25
  const s = block ? 0.55 : f.impactStrength ** 0.6
  const force = (0.48 + 0.53 * s) * scale
  const pop = force * (1 - step(f.sinceHit, 0.016, f.hold + 0.08))
  // Rim and core appear together at the first frame of contact. Keep
  // most of the silhouette on the incoming side, away from the eye.
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3 + 0.36
    const dx = Math.cos(a),
      dy = Math.sin(a)
    const r = (i % 2 ? 0.49 : 0.34) * pop * (dx > 0 ? 0.64 : 1)
    spark(x + dx * r, height + dy * r, 0.51, a, r * 1.29, 0.17 * pop, rim)
    spark(x + dx * r * 0.86, height + dy * r * 0.86, 0.75, a, r * 1.05, 0.12 * pop, 0xffffef)
  }
  if (critical) {
    const spike = (0.69 + 0.34 * s) * (1 - step(f.sinceHit, 0.026, 0.16)) * scale
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 + 0.21
      const dx = Math.cos(a),
        dy = Math.sin(a)
      const side = dx > 0.4 ? (dy > 0 ? 0.19 : 0.29) : 1
      const r = (i % 2 ? 0.65 : 1.05) * spike * side
      spark(x + dx * r, height + dy * r, 0.9, a, r * 0.81, 0.125 * spike, 0xffb215)
      spark(x + dx * r * 0.88, height + dy * r * 0.88, 1.07, a, r * 0.74, 0.064 * spike, 0xfffeec)
    }
  }
  // Decelerating flecks continue through hit stop. The block redirects
  // them towards the attacker without flaring on the protected actor.
  const radius = (0.36 + 1.31 * (1 - (1 - u) ** 3)) * force
  for (let i = 0; i < 5 + 9 * s; i++) {
    const a = block ? Math.PI + 1.29 * Math.sin(i * 2.4) : i * 2.4 + 0.37
    const dx = Math.cos(a),
      dy = Math.sin(a)
    const r = radius * (0.82 + 0.18 * Math.sin(i * 71)) * (dx > 0.4 ? 0.31 : 1)
    const size = (1 - u) * (1 - u) * force
    spark(
      x + dx * r,
      height + dy * r - 0.49 * u * u,
      0.41,
      a,
      0.25 * size,
      0.072 * size,
      i % 3 === 0 ? 0xfffdf4 : i % 3 === 1 ? bright : rim,
    )
  }
}
