import * as T from 'three'
import { createEmber, type EmberFrame } from './ember.ts'
import { valve } from './ornaments.ts'
import type { Recipe } from './recipe.ts'

// Calibrated to the v8 rest mesh. Keep both sides of each UV seam and reuse
// retired vertex slots. No second cap material or gap during deformation.
export function reshapeTail(original: T.BufferGeometry, joint: number) {
  const g = original.clone()
  const indices = g.getIndex()
  if (!indices || joint < 0) throw Error('Missing tail')
  const pos = g.getAttribute('position'),
    normal = g.getAttribute('normal')
  const skin = g.getAttribute('skinIndex'),
    weight = g.getAttribute('skinWeight'),
    uv = g.getAttribute('uv')
  const flame = (i: number) => pos.getX(i) < -1.2 && pos.getY(i) > 2.6 && Math.abs(pos.getZ(i)) < 0.7
  const removed: number[] = [],
    kept: number[] = []
  for (let i = 0; i < indices.count; i += 3) {
    const a = indices.getX(i),
      b = indices.getX(i + 1),
      c = indices.getX(i + 2)
    const list = flame(a) || flame(b) || flame(c) ? removed : kept
    list.push(a, b, c)
  }
  const retain = new Set(kept)
  const available = new Set(removed.filter((i) => !retain.has(i))).values()
  const edges: [number, number][] = []
  for (let i = 0; i < removed.length; i++) {
    const a = removed[i],
      b = removed[i % 3 === 2 ? i - 2 : i + 1]
    if (a !== undefined && b !== undefined && retain.has(a) && retain.has(b)) edges.push([a, b])
  }
  if (removed.length !== 774 * 3 || edges.length !== 12) throw Error('Tail seam does not match this rig')
  const hub = new T.Vector3()
  for (const [a] of edges) hub.add(new T.Vector3().fromBufferAttribute(pos, a))
  hub.divideScalar(edges.length)
  const axis = new T.Vector3(0.46, 1, 0).normalize()
  const rings = new Map<number, number>()
  function ring(a: number, k: number): number {
    if (!k) return a
    const key = 4 * a + k
    const prior = rings.get(key)
    if (prior !== undefined) return prior
    const next = available.next()
    if (next.done) throw Error('Missing cap vertex')
    const i = next.value,
      theta = (k * Math.PI) / 6
    const radial = new T.Vector3().fromBufferAttribute(pos, a).sub(hub)
    const p = radial
      .clone()
      .multiplyScalar(Math.cos(theta))
      .add(hub)
      .addScaledVector(axis, 0.19 * Math.sin(theta))
    pos.setXYZ(i, p.x, p.y, p.z)
    const n = radial
      .normalize()
      .lerp(axis, k / 3)
      .normalize()
    normal.setXYZ(i, n.x, n.y, n.z)
    uv.setXY(i, uv.getX(a), uv.getY(a))
    skin.setXYZW(i, joint, 0, 0, 0)
    weight.setXYZW(i, 1, 0, 0, 0)
    for (const attr of g.morphAttributes.position ?? []) attr.setXYZ(i, 0, 0, 0)
    rings.set(key, i)
    return i
  }
  for (const [a, b] of edges) {
    for (let k = 0; k < 3; k++) {
      const left = ring(a, k),
        right = ring(b, k),
        top = ring(a, k + 1)
      kept.push(left, right, top)
      if (k < 2) kept.push(top, right, ring(b, k + 1))
    }
  }
  g.setIndex(kept)
  return { geometry: g, anchor: hub.addScaledVector(axis, 0.085) }
}

// Two leaf blades or two curled fins with a raised vein. The silhouette
// twists along its length and stays three-dimensional when viewed end-on.
function blades(leaf: boolean) {
  const vertices: number[] = [],
    colors: number[] = [],
    faces: number[] = []
  const top = new T.Color(leaf ? 0xc8ed35 : 0x58faff),
    bottom = new T.Color(leaf ? 0x226728 : 0x006fac)
  const vein = new T.Color(leaf ? 0xffed77 : 0xb2fff6)
  const sides = 12,
    rows = 16
  for (const side of [1, -1]) {
    const path = new T.CatmullRomCurve3(
      (leaf
        ? [
            [0, -0.08, 0],
            [0, 0.35, 0],
            [0.21, 0.75, 0.02],
            [0.66, 1.03, 0.06],
            [0.99, 1.08, 0.13],
          ]
        : side === 1
          ? [
              [0, -0.09, 0],
              [0.16, 0.38, 0],
              [0.21, 0.84, 0.06],
              [0.18, 1.32, 0.07],
              [0.55, 1.65, -0.03],
            ]
          : [
              [0, -0.09, 0],
              [-0.09, 0.36, 0],
              [-0.43, 0.6, -0.05],
              [-0.76, 0.86, -0.09],
              [-0.84, 1.37, -0.04],
            ]
      ).map(
        ([x = 0, y = 0, z = 0]) =>
          new T.Vector3(leaf ? side * x : x, y * (leaf && side === -1 ? 0.78 : 1), leaf ? side * z : z),
      ),
    )
    const offset = vertices.length / 3
    for (let j = 0; j <= rows; j++) {
      const u = j / rows,
        s = Math.sin(Math.PI * T.MathUtils.clamp((u - 0.25) / 0.75, 0, 1))
      const width = leaf
        ? 0.09 * (1 - u) + 0.27 * s ** 0.74
        : 0.155 * (1 - u) + 0.325 * Math.sin(Math.PI * u ** 0.78) ** 1.27
      const mid = path.getPoint(u),
        t = path.getTangent(u)
      const lateral = new T.Vector3(-t.y, t.x, 0).normalize().applyAxisAngle(t, side * (0.48 - u * 0.83))
      const front = lateral.clone().cross(t)
      for (let k = 0; k < sides; k++) {
        const angle = (2 * Math.PI * k) / sides,
          x = Math.cos(angle),
          z = Math.sin(angle)
        const ridge = k === 3 || k === 9
        const p = mid
          .clone()
          .addScaledVector(lateral, width * x)
          .addScaledVector(front, width * z * (0.38 + (ridge ? 0.15 : 0)))
        const color = bottom.clone().lerp(top, Math.min(1, u * 0.89 + Math.max(0, z) * 0.17))
        if (ridge) color.lerp(vein, leaf ? 0.89 : 0.41)
        else if (!leaf) color.lerp(top, 0.38 * Math.abs(x))
        vertices.push(p.x, p.y, p.z)
        colors.push(color.r, color.g, color.b)
        const a = offset + j * sides + k,
          b = offset + j * sides + ((k + 1) % sides)
        if (j < rows) faces.push(a, a + sides, b, b, a + sides, b + sides)
      }
    }
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  g.setIndex(faces)
  g.computeVertexNormals()
  return new T.Mesh(g, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.64 }))
}

export function createTip() {
  const root = new T.Group()
  const ember = createEmber()
  const grove = blades(true),
    tide = blades(false)
  const steam = new T.Mesh(valve(), new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.46 }))
  root.add(ember.root, grove, tide, steam)
  function pose(tail: Recipe['tail'], f: EmberFrame, rest: number) {
    ember.root.visible = tail === 'fire'
    grove.visible = tail === 'grove'
    steam.visible = tail === 'steam'
    tide.visible = tail === 'tide'
    if (tail === 'fire') ember.pose(f)
    else if (tail !== 'bare') {
      const shape = tail === 'grove' ? grove : tail === 'steam' ? steam : tide
      const move = f.reduced ? 0 : f.motion * (1 - rest)
      shape.rotation.set(
        0.13 * move * Math.sin(2 * f.time),
        0,
        0.13 * move * Math.sin(3 * f.time) + 0.35 * f.wind + 0.51 * rest + 0.21 * f.shock,
      )
      shape.scale.setScalar(f.size)
    }
  }
  return {
    root,
    pose,
    source(p: T.Vector3) {
      return steam.localToWorld(p.set(-0.13, 0.5, 0))
    },
    dispose() {
      ember.dispose()
      for (const m of [grove, tide, steam]) {
        m.geometry.dispose()
        m.material.dispose()
      }
    },
  }
}
