import * as T from 'three'
import type { CombatFrame } from './combat.ts'
import { burst, createGuard } from './impact.ts'
import { fallContact } from './reaction.ts'
import { landAt, strikeAt } from './strike.ts'

const { smoothstep: step, clamp } = T.MathUtils
const unit = (t: number) => clamp(t, 0, 1)
const pulse = (x: number, a: number, b: number, c: number) => step(x, a, b) - step(x, b, c)

/** A tapered arc has two rails in the action plane. No textures or per-frame allocations. */
function ribbon(parent: T.Group) {
  const count = 36
  const geometry = new T.BufferGeometry()
  const positions = new T.BufferAttribute(new Float32Array(6 * (count + 1)), 3).setUsage(T.DynamicDrawUsage)
  geometry.setAttribute('position', positions)
  const indices: number[] = []
  for (let i = 0; i < count * 2; i += 2) indices.push(i, i + 1, i + 2, i + 2, i + 1, i + 3)
  geometry.setIndex(indices)
  const material = new T.MeshBasicMaterial({ transparent: true, side: T.DoubleSide, depthWrite: false })
  material.forceSinglePass = true
  const arc = new T.Mesh(geometry, material)
  arc.frustumCulled = false
  parent.add(arc)
  return (
    x: number,
    y: number,
    z: number,
    rx: number,
    ry: number,
    start: number,
    end: number,
    width: number,
    color: number,
    opacity: number,
  ) => {
    arc.visible = opacity > 0.005
    if (!arc.visible) return
    material.opacity = opacity
    material.color.setHex(color)
    for (let i = 0; i <= count; i++) {
      const t = i / count,
        a = start + (end - start) * t
      const thick = Math.sin(t * Math.PI) * width
      const u = Math.cos(a),
        v = Math.sin(a)
      positions.setXYZ(i * 2, x + rx * u, y + ry * v, z)
      positions.setXYZ(i * 2 + 1, x + (rx - thick) * u, y + (ry - thick) * v, z)
    }
    positions.needsUpdate = true
  }
}

/** Phase-locked effects. The wake reads power, the contact burst reads damage. */
export function createEffects(scene: T.Scene) {
  const group = new T.Group()
  scene.add(group)
  const contactLight = new T.PointLight(0xffca66, 0, 3.7)
  group.add(contactLight)
  const guard = createGuard(group)
  const slip = ribbon(group)
  const wakeLine = ribbon(group)
  const arcs = Array.from({ length: 4 }, () => ribbon(group))
  const shards = new T.InstancedMesh(new T.OctahedronGeometry(1), new T.MeshBasicMaterial(), 72)
  shards.frustumCulled = false
  shards.instanceMatrix.setUsage(T.DynamicDrawUsage)
  group.add(shards)
  const chip = new T.Object3D()
  const tint = new T.Color()
  function spark(x: number, y: number, z: number, a: number, length: number, r: number, c: number) {
    if (r < 0.002 || length < 0.002) return
    chip.position.set(x, y, z)
    chip.rotation.z = a
    chip.scale.set(length, r, r)
    chip.updateMatrix()
    shards.setMatrixAt(shards.count, chip.matrix)
    shards.setColorAt(shards.count++, tint.setHex(c))
  }
  const dust = new T.Mesh(
    new T.RingGeometry(0.96, 1, 56),
    new T.MeshBasicMaterial({ color: 0xfff9dc, transparent: true, depthWrite: false, side: T.DoubleSide }),
  )
  dust.rotation.x = -Math.PI / 2
  group.add(dust)
  const tail = new T.Vector3()
  function update(f: CombatFrame, left: T.Object3D, right: T.Object3D, reduced: boolean) {
    const p = f.power,
      wing = f.attack === 'wingBash',
      t = f.strike
    const warm = wing ? 0x148ccd : 0xff7316
    const pale = wing ? 0x54f8ff : 0xffc831
    const scale = reduced ? 0.52 : 1
    const contact = f.air ? 4.57 : 3.22
    const dodge = f.outcome === 'dodge'
    const block = f.outcome === 'block'
    const critical = f.outcome === 'critical' && f.landed
    guard(f, contact)
    const dodgeWake = dodge ? pulse(f.sinceHit, -0.19, 0, 0.36) * scale : 0
    const drift = step(f.sinceHit, -0.19, 0.36)
    const y = contact + (f.air ? -0.35 : 0.26)
    slip(3.42 + 0.73 * drift, y, 0.2, 1.72, 1.12, 2.96, 4.99, 0.14, 0xfcffff, dodgeWake)
    wakeLine(3.24 + 0.78 * drift, y, -0.12, 1.78, 1.34, 3.32, 5.14, 0.075, 0x57e6ff, dodgeWake)
    // Local reflected light lasts only around contact. Never flash the entire view.
    contactLight.position.set(1.78, contact, 0.84)
    contactLight.color.setHex(block || (wing && !critical) ? 0xb5fcff : 0xffcb77)
    contactLight.intensity =
      reduced || dodge
        ? 0
        : (block ? 4 : (critical ? 3.6 : 1.2) + 6 * f.impactStrength) * pulse(f.sinceHit, -0.034, 0.035, 0.21)
    const charge = pulse(t, 0.08, 0.26, 0.388)
    const release = step(t, 0.24, strikeAt)
    const wake = step(t, 0.215, 0.39) * (1 - step(f.sinceHit, 0, 0.21))
    const fly = left.position.x - 4.8
    const face = contact + left.position.y
    shards.count = 0
    for (const [i, arc] of arcs.entries()) {
      const extra = i === 0 ? 1 : i === 1 ? 0.86 : step(p, 0.19 + 0.17 * (i - 2), 0.81)
      const alpha = wake * extra * (i === 0 ? 0.89 : 0.97) * scale
      const color = i === 0 ? warm : i === 1 ? 0xffffed : pale
      if (wing) {
        const apex = -1.63 + 3.49 * release - 0.21 * i + (dodge ? 0.67 * step(f.sinceHit, 0, 0.24) : 0)
        const radius = 2.58 + 0.57 * p
        const sweep = (1 - release) * 0.75 + step(f.sinceHit, 0.02, 0.225) * -0.82
        arc(
          apex - radius,
          contact - 0.44 + 0.16 * i,
          0.3 + 0.06 * i,
          radius,
          1.83 + 0.39 * p,
          sweep - 1.18,
          sweep + 1.42,
          (i === 0 ? 0.42 : 0.12) * (0.68 + 0.49 * p),
          color,
          alpha,
        )
      } else {
        // Two short golden streaks become a layered comet trail at high rank.
        const side = i % 2 === 0 ? 1 : -1
        const r = 1.02 + 0.37 * i + 0.51 * p
        arc(
          fly - 0.46,
          face - 0.81 + side * (0.57 + 0.1 * i),
          0.44 + i * 0.18,
          3.62 + 1.05 * p,
          side * r,
          0.7,
          2.86,
          0.055 + (0.185 - i * 0.033) * p,
          color,
          alpha,
        )
      }
    }
    // Shed embers from the tail or ice-blue flecks from the sweeping wing.
    for (let i = 0; i < 18 * p; i++) {
      const n = (i * 0.618) % 1
      const a = i * 2.4
      const blend = unit((t - 0.21) / 0.3)
      const spread = (n + 0.2) * (0.75 + 0.45 * blend)
      const x = wing ? fly + 2 + Math.cos(a) * spread : fly - 1.25 - 3 * spread
      const y = face - 1.15 + (wing ? 1.9 : 1.44) * Math.sin(a) * spread
      const size = wake * scale * p * (1 - 0.45 * n)
      spark(
        x,
        y,
        0.64 + 0.7 * Math.cos(a),
        wing ? a - 0.7 : 0.056 * Math.sin(a),
        size * (wing ? 0.19 : 0.35),
        size * 0.066,
        i % 3 ? pale : warm,
      )
    }
    // Motes gather toward the attacker before launch.
    for (let i = 0; i < 4 + 14 * p; i++) {
      const a = i * 2.4
      const d = (1.1 + (i % 3) * 0.24) * (1.86 - charge * 0.6)
      const s = charge * (0.44 + 0.65 * p) * scale
      spark(
        fly + 0.24 + Math.cos(a) * d,
        face - 1.1 + Math.sin(a) * d * 0.67,
        1 + Math.sin(i) * 0.9,
        a,
        0.17 * s,
        0.047 * s,
        i % 2 ? pale : warm,
      )
    }
    burst(f, scale, contact, spark)
    // A compact puff at the planted feet, separate from the fall ring.
    if (!f.air && t >= landAt && t < landAt + 0.16) {
      const u = (t - landAt) / 0.16
      for (let i = 0; i < 12; i++) {
        const a = i * 2.4
        const d = 0.76 + 0.97 * Math.sqrt(u)
        const r = (1 - u) * (0.048 + 0.04 * p) * scale
        spark(
          fly + 0.3 + Math.cos(a) * d,
          0.06 + (0.5 + 0.27 * (i % 3)) * u * (1 - u),
          Math.sin(a) * d * 0.56,
          0,
          1.45 * r,
          r,
          0xfff1ca,
        )
      }
    }
    const spent = f.reaction - fallContact
    dust.visible = f.lethal && spent >= 0 && spent < 0.29
    if (dust.visible) {
      const u = unit(spent / 0.29),
        x = 4.8 - right.position.x
      const r = (0.6 + 3.1 * Math.sqrt(u)) * (0.64 + 0.36 * f.severity)
      dust.position.set(x, 0.035, 0)
      dust.scale.set(r, r * 0.7, 1)
      dust.material.opacity = (1 - u) ** 2 * scale
      for (let i = 0; i < 16; i++) {
        const a = i * 2.4
        tail.set(x + Math.cos(a) * r, 0.05 + ((i % 4) + 1) * u * (1 - u), 0.63 * Math.sin(a) * r)
        const size = (1 - u) * (0.05 + 0.036 * (i % 4)) * scale
        spark(tail.x, tail.y, tail.z, a, size, size, 0xfff7d4)
      }
    }
    shards.instanceMatrix.needsUpdate = true
    if (shards.instanceColor) shards.instanceColor.needsUpdate = true
  }
  return { group, update }
}
