import * as T from 'three'
import { chestContact } from './collapse.ts'
import type { CombatFrame } from './combat.ts'
import { burst, contactX, createGuard } from './impact.ts'
import { bossScale, bossX, centerX } from './stage.ts'
import { landAt, releaseAt, strikeAt } from './strike.ts'

const { smoothstep: step, clamp } = T.MathUtils
const pulse = (x: number, a: number, b: number, c: number) => step(x, a, b) - step(x, b, c)

// Hand-drawn strokes in the plane of the fight. Paint the layers into
// one geometry per attack, with the leading edge at the local origin.
function stroke(parent: T.Group, name: string, layers: [number, T.Shape][]) {
  const points: number[] = [],
    colors: number[] = []
  for (const [tone, path] of layers) {
    const shape = new T.ShapeGeometry(path, 10)
    const rgb = new T.Color(tone)
    const pos = shape.getAttribute('position')
    const index = shape.getIndex()
    if (index)
      for (const id of index.array) {
        points.push(pos.getX(id), pos.getY(id), 0)
        colors.push(rgb.r, rgb.g, rgb.b)
      }
    shape.dispose()
  }
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(points, 3))
  geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  const mesh = new T.Mesh(
    geometry,
    new T.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false }),
  )
  mesh.name = name
  mesh.visible = false
  parent.add(mesh)
  return mesh
}

function speedLines(parent: T.Group) {
  const flame = (x: number, s: number) =>
    new T.Shape()
      .moveTo(x, 0)
      .quadraticCurveTo(-0.6, 0.68 * s, -2.36, 0.81 * s)
      .quadraticCurveTo(-1.98, 0.65 * s, -1.79, 0.44 * s)
      .lineTo(-3.73, 0.13 * s)
      .quadraticCurveTo(-3, 0.1 * s, -2.42, -0.11 * s)
      .lineTo(-3.34, -0.43 * s)
      .quadraticCurveTo(-2.06, -0.22 * s, -1.57, -0.35 * s)
      .lineTo(-2.1, -0.73 * s)
      .quadraticCurveTo(-0.67, -0.58 * s, x, 0)
  const swipe = stroke(parent, 'dash', [
    [0xbf3214, flame(0, 1.12)],
    [0xff7816, flame(-0.04, 0.96)],
    [0xffd324, flame(-0.1, 0.69)],
    [
      0xfffee4,
      new T.Shape()
        .moveTo(-0.16, 0)
        .quadraticCurveTo(-0.64, 0.31, -1.64, 0.36)
        .lineTo(-1.24, 0.18)
        .lineTo(-3.06, 0.03)
        .lineTo(-1.32, -0.1)
        .lineTo(-1.62, -0.27)
        .quadraticCurveTo(-0.65, -0.21, -0.16, 0),
    ],
    [
      0xff7414,
      new T.Shape()
        .moveTo(-1.87, -0.79)
        .quadraticCurveTo(-2.64, -0.91, -3.54, -0.68)
        .quadraticCurveTo(-2.6, -0.75, -1.87, -0.79),
    ],
  ])
  const sickle = (x: number, h: number, depth: number) =>
    new T.Shape()
      .moveTo(-2.4, h)
      .quadraticCurveTo(x, 0.57 * h, x, 0)
      .quadraticCurveTo(x, -0.62 * h, -1.87, -h)
      .quadraticCurveTo(-depth, -0.49 * h, -depth, 0)
      .quadraticCurveTo(-depth, 0.53 * h, -2.4, h)
  const wave = stroke(parent, 'wingBash', [
    [0x135dba, sickle(0, 1.82, 0.98)],
    [0x03cced, sickle(-0.06, 1.78, 0.88)],
    [0x97ffff, sickle(-0.14, 1.71, 0.65)],
    [0xf7ffff, sickle(-0.19, 1.67, 0.42)],
    [
      0x1181d8,
      new T.Shape()
        .moveTo(-3.14, 1.17)
        .quadraticCurveTo(-1.13, 0.88, -1.12, -0.01)
        .quadraticCurveTo(-1.75, 0.74, -3.14, 1.17),
    ],
    [
      0x3ff5fb,
      new T.Shape()
        .moveTo(-3.38, -0.98)
        .quadraticCurveTo(-1.27, -0.98, -1.06, -0.18)
        .quadraticCurveTo(-1.66, -0.75, -3.38, -0.98),
    ],
    [0x26cefc, new T.Shape().moveTo(-1.09, -0.07).lineTo(-3.5, 0.16).lineTo(-1.55, 0.19)],
  ])
  return (f: CombatFrame, x: number, castY: number, y: number, reduced: boolean) => {
    const wing = f.attack === 'wingBash',
      miss = f.outcome === 'dodge'
    const t = clamp((f.strike - releaseAt) / (strikeAt - releaseAt), 0, 1)
    // Fly all the way to the impact mark before braking. The streak
    // collapses from the rear while both actors share their hit pause.
    const u = t * (0.93 + 0.07 * t)
    const out = miss ? step(f.sinceHit, 0, 0.18) : step(f.sinceHit, 0, f.hold + 0.056)
    const size = step(t, 0, 0.23) * (1 - out)
    swipe.visible = !wing && size > 0
    wave.visible = wing && size > 0
    if (!size) return
    const s = wing ? wave : swipe
    const startX = -1.62 + (f.air && !wing ? 0.52 * (1 - f.power) : 0)
    const startY = castY + (wing ? 0.94 : f.air ? -0.47 : 0.27)
    const power = (0.69 + 0.31 * f.power) * (reduced ? 0.79 : 1)
    const offset = miss ? clamp(f.sinceHit / 0.16, 0, 1) : 0
    s.position.set(
      startX + (x - startX) * u + 1.56 * offset,
      startY + (y - startY) * t - 0.64 * offset,
      -0.14,
    )
    const stretch = wing ? 0.41 + 0.59 * u : 0.21 + 0.61 * u
    s.scale.set(power * stretch * (miss ? 1 : size), power * (0.33 + 0.67 * size) * (wing ? 1 : 0.88), 1)
    s.rotation.z = (wing ? 0.33 : -0.19) * (1 - t)
    s.material.opacity = (reduced ? 0.76 : 1) * size
  }
}

/** Phase-locked effects. Power sets the windup and trail, damage shapes the burst. */
export function createEffects(scene: T.Scene) {
  const group = new T.Group()
  scene.add(group)
  const contactLight = new T.PointLight(0xffca66, 0, 3.1)
  group.add(contactLight)
  const guard = createGuard(group)
  const drawStroke = speedLines(group)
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
    new T.RingGeometry(0.955, 1, 48),
    new T.MeshBasicMaterial({ color: 0xfff9dc, transparent: true, depthWrite: false, side: T.DoubleSide }),
  )
  dust.rotation.x = -Math.PI / 2
  group.add(dust)

  function update(f: CombatFrame, left: T.Object3D, right: T.Object3D, reduced: boolean) {
    const p = f.power,
      t = f.strike
    const wing = f.attack === 'wingBash',
      block = f.outcome === 'block'
    const critical = f.outcome === 'critical' && f.landed
    const strength = reduced ? 0.55 : 1
    const x = contactX(f),
      castY = f.air ? 4.6 : 3.25,
      y = castY * (f.boss ? bossScale : 1)
    guard(f, y)
    drawStroke(f, x, castY, y, reduced)
    contactLight.position.set(x, y, 0.72)
    contactLight.color.setHex(block || (wing && !critical) ? 0xb5fcff : 0xffcb77)
    contactLight.intensity =
      !f.hit || reduced || f.outcome === 'dodge'
        ? 0
        : (block ? 3 : (critical ? 3.5 : 1.5) + 3 * f.impactStrength) * (1 - step(f.sinceHit, 0, 0.13))

    shards.count = 0
    const attacker = left.position.x - centerX
    const charge = pulse(t, 0.1, releaseAt - 0.055, releaseAt)
    // Small inward strokes leave the eyes and the active lane readable.
    if (charge > 0)
      for (let i = 0; i < 4 + 7 * p; i++) {
        const a = i * 2.4
        const d = 1.5 + 0.6 * (1 - charge)
        const s = charge * (0.6 + 0.55 * p) * strength
        spark(
          attacker + 0.7 + d * Math.cos(a),
          castY - 1 + left.position.y + 0.76 * d * Math.sin(a),
          0.76,
          a,
          0.21 * s,
          0.051 * s,
          i % 3 ? (wing ? 0x38edff : 0xffbf32) : 0xffffee,
        )
      }
    burst(f, strength, y, spark)

    if (!f.air && t >= landAt && t < landAt + 0.14) {
      const u = (t - landAt) / 0.14
      for (let i = 0; i < 9; i++) {
        const a = i * 2.4
        const d = 0.76 + 0.93 * Math.sqrt(u)
        const r = (1 - u) * (0.048 + 0.04 * p) * strength
        spark(
          attacker + 0.3 + Math.cos(a) * d,
          0.06 + (0.5 + 0.27 * (i % 3)) * u * (1 - u),
          Math.sin(a) * d * 0.56,
          0,
          1.45 * r,
          r,
          0xfff1ca,
        )
      }
    }
    const spent = f.reaction - chestContact(f.air)
    dust.visible = f.boss && f.lethal && spent >= 0 && spent < 0.25
    if (dust.visible) {
      const u = spent / 0.25
      const center = bossX - bossScale * right.position.x
      const r = (0.6 + 2.7 * Math.sqrt(u)) * (0.64 + 0.36 * f.severity)
      dust.position.set(center, 0.035, 0)
      dust.scale.set(r, r * 0.7, 1)
      dust.material.opacity = (1 - u) ** 2 * strength
      for (let i = 0; i < 16; i++) {
        const a = i * 2.4
        const s = (1 - u) * (0.05 + 0.036 * (i % 4)) * strength
        spark(
          center + Math.cos(a) * r,
          0.05 + ((i % 4) + 1) * u * (1 - u),
          0.63 * Math.sin(a) * r,
          a,
          s,
          s,
          0xfff7d4,
        )
      }
    }
    shards.instanceMatrix.needsUpdate = true
    if (shards.instanceColor) shards.instanceColor.needsUpdate = true
  }
  return { group, update }
}
