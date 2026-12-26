import * as T from 'three'

import type { Recipe, Theme } from './recipe.ts'

type Parts = Pick<Recipe, 'horns' | 'neck' | 'back'>
type Point = [number, number, number]
type Ring = [number, number, number, number, number]

// Author one side in bind space. A slot, including all its detail and its
// opposite side, occupies a single indexed geometry with a shared material.
class Surface {
  positions: number[] = []
  indices: number[] = []
  colors: number[] = []

  add(point: T.Vector3, color: T.Color) {
    this.positions.push(point.x, point.y, point.z)
    this.colors.push(color.r, color.g, color.b)
  }

  quad(a: number, b: number, c: number, d: number) {
    this.indices.push(a, b, c, b, d, c)
  }

  // Transport an elliptical cross section along the curve. The thin seam
  // on the flattened profiles is the leaf's midrib.
  sweep(rings: Ring[], sides = 12, depth = 1, finish: 'smooth' | 'leaf' | 'bark' = 'smooth') {
    const start = this.positions.length / 3
    const axis = rings.map(([x, y, z]) => new T.Vector3(x, y, z))
    for (const [i, [, , , width, tint]] of rings.entries()) {
      const center = axis[i]
      if (!center) throw Error('Incomplete ornament profile')
      const tangent = (axis[i + 1] ?? center)
        .clone()
        .sub(axis[i - 1] ?? center)
        .normalize()
      const up = new T.Vector3(tangent.y, -tangent.x, 0).normalize()
      const across = tangent.clone().cross(up)
      for (let j = 0; j < sides; j++) {
        const angle = (Math.PI * 2 * j) / sides
        const vein = finish === 'leaf' ? Math.abs((j % (sides / 2)) - sides / 4) : -1
        const flute = finish === 'bark' ? Math.sin(angle * 5 + i * 0.18) : 0
        const v = Math.cos(angle) * (vein === 1 ? 0.18 : 1) * (1 + 0.034 * flute)
        const w = Math.sin(angle) * (vein === 0 ? 1.21 : vein === 1 ? 1.126 : 1) * (1 + 0.034 * flute)
        const point = center
          .clone()
          .addScaledVector(up, width * v)
          .addScaledVector(across, width * depth * w)
        const color = new T.Color(tint).multiplyScalar(0.89 + 0.11 * v + 0.18 * flute)
        if (vein === 0) color.lerp(new T.Color(0xe3e962), 0.74)
        this.add(point, color)
        if (i > 0) {
          const a = start + (i - 1) * sides
          const b = (j + 1) % sides
          this.quad(a + j, a + b, a + j + sides, a + b + sides)
        }
      }
    }
    const end = start + (rings.length - 1) * sides
    for (let i = 1; i < sides - 1; i++)
      this.indices.push(start, start + i + 1, start + i, end, end + i, end + i + 1)
  }

  build(pair = false) {
    if (pair) {
      const n = this.positions.length / 3
      this.positions.push(...this.positions.map((v, i) => (i % 3 === 2 ? -v : v)))
      this.colors.push(...this.colors)
      this.indices.push(...this.indices.map((i) => i + n).reverse())
    }
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(this.positions, 3))
    g.setAttribute('color', new T.Float32BufferAttribute(this.colors, 3))
    g.setIndex(this.indices)
    g.computeVertexNormals()
    return g
  }
}

function leaf(s: Surface, root: Point, tip: Point, arch: number, width: number) {
  const from = new T.Vector3(...root)
  const to = new T.Vector3(...tip)
  const curve = new T.QuadraticBezierCurve3(
    from,
    from
      .clone()
      .lerp(to, 0.5)
      .add(new T.Vector3(0, arch * 2, 0)),
    to,
  )
  const profile: Point[] = [
    [0, 0.25, 0x124127],
    [0.18, 0.75, 0x337627],
    [0.4, 1, 0x5b9928],
    [0.6, 0.89, 0x83b92d],
    [0.8, 0.52, 0xaacb31],
    [0.94, 0.15, 0xc4de50],
    [1, 0.022, 0xeff590],
  ]
  s.sweep(
    profile.map(([t, w, c]) => {
      const p = curve.getPoint(t)
      return [p.x, p.y, p.z, w * width, c]
    }),
    12,
    0.33,
    'leaf',
  )
}

function horns(theme: Theme) {
  const s = new Surface()
  if (theme === 'tide') {
    s.sweep([
      [2.115, 3.876, 0.334, 0.139, 0x122746],
      [2.03, 3.955, 0.383, 0.218, 0x114167],
      [1.978, 4.009, 0.413, 0.232, 0x256e96],
      [1.955, 4.032, 0.425, 0.22, 0x164671],
      [1.9, 4.089, 0.46, 0.209, 0x22639a],
      [1.813, 4.156, 0.507, 0.211, 0x3296c2],
      [1.792, 4.17, 0.52, 0.197, 0x155782],
      [1.694, 4.223, 0.578, 0.191, 0x278bcc],
      [1.629, 4.245, 0.61, 0.184, 0x4fbad2],
      [1.604, 4.251, 0.622, 0.167, 0x17729e],
      [1.49, 4.269, 0.676, 0.155, 0x35b3d1],
      [1.365, 4.275, 0.726, 0.137, 0x55d4dc],
      [1.24, 4.29, 0.779, 0.12, 0x85e3dd],
      [1.13, 4.331, 0.837, 0.102, 0xe0efce],
      [1.042, 4.394, 0.885, 0.079, 0xffe4ad],
      [0.984, 4.478, 0.919, 0.051, 0xffe7b6],
      [0.95, 4.571, 0.936, 0.021, 0xffefca],
      [0.944, 4.618, 0.938, 0.003, 0xfff3d8],
    ])
  } else {
    s.sweep(
      [
        [2.115, 3.876, 0.334, 0.139, 0x56241b],
        [2.03, 3.955, 0.383, 0.219, 0x7f3f23],
        [1.973, 4.011, 0.414, 0.231, 0xca803a],
        [1.936, 4.049, 0.435, 0.194, 0x7b3b1c],
        [1.83, 4.144, 0.502, 0.182, 0x994f24],
        [1.7, 4.222, 0.576, 0.155, 0xad5b24],
        [1.547, 4.253, 0.648, 0.13, 0xb96b2e],
        [1.386, 4.255, 0.715, 0.121, 0xc77735],
        [1.26, 4.27, 0.766, 0.114, 0xc77b37],
        [1.137, 4.321, 0.816, 0.104, 0xd38b42],
        [1.03, 4.402, 0.853, 0.084, 0xda9040],
        [0.96, 4.517, 0.87, 0.065, 0xe7a456],
        [0.919, 4.646, 0.874, 0.036, 0xffcf74],
        [0.9, 4.712, 0.874, 0.004, 0xffde98],
      ],
      16,
      1,
      'bark',
    )
    s.sweep(
      [
        [1.75, 4.17, 0.55, 0.139, 0x9e5326],
        [1.732, 4.295, 0.586, 0.101, 0xad602a],
        [1.761, 4.408, 0.62, 0.073, 0xcb7832],
        [1.751, 4.54, 0.647, 0.047, 0xe39748],
        [1.685, 4.673, 0.687, 0.004, 0xffdb91],
      ],
      9,
    )
    s.sweep(
      [
        [1.36, 4.326, 0.729, 0.028, 0x865924],
        [1.36, 4.42, 0.766, 0.02, 0x60772a],
        [1.384, 4.51, 0.79, 0.014, 0x7b9822],
      ],
      6,
    )
    leaf(s, [1.36, 4.41, 0.77], [1.537, 4.796, 0.922], 0.041, 0.123)
  }
  return s.build(true)
}

// Four curved rays and a scalloped web, rooted under the cheek scales.
function fin(s: Surface) {
  const rays = [
    [
      [1.905, 3.6, 0.45],
      [1.53, 3.959, 0.855],
      [1.118, 4.045, 0.969],
      [0.795, 3.845, 1.056],
    ],
    [
      [1.81, 3.536, 0.54],
      [1.48, 3.732, 0.769],
      [1.05, 3.68, 0.791],
      [0.879, 3.458, 0.821],
    ],
    [
      [1.78, 3.442, 0.515],
      [1.419, 3.51, 0.697],
      [1.114, 3.323, 0.781],
      [1.043, 3.005, 0.776],
    ],
    [
      [1.747, 3.306, 0.524],
      [1.503, 3.303, 0.606],
      [1.307, 3.082, 0.643],
      [1.259, 2.735, 0.71],
    ],
  ] as const
  const steps = 7
  const across = 6
  const curves = rays.map(
    ([a, b, c, d]) =>
      new T.CubicBezierCurve3(
        new T.Vector3(...a),
        new T.Vector3(...b),
        new T.Vector3(...c),
        new T.Vector3(...d),
      ),
  )
  for (const [j, ray] of curves.entries()) {
    const next = curves[j + 1]
    if (!next) break
    const start = s.positions.length / 3
    for (let k = 0; k <= across; k++) {
      const u = k / across
      const bow = 4 * u * (1 - u)
      for (let i = 0; i <= steps; i++) {
        const v = i / steps
        const t = v - 0.169 * bow * v ** 3
        const p = ray.getPoint(t).lerp(next.getPoint(t), u)
        p.z -= 0.043 * bow * v
        const dye = new T.Color(0x075681).lerp(new T.Color(0x5cf6dc), v * v * (0.61 + 0.39 * bow))
        if (i === steps) dye.lerp(new T.Color(0xbefeee), 0.55)
        s.add(p, dye)
        const a = start + k * (steps + 1) + i
        if (k && i) s.quad(a - steps - 2, a - steps - 1, a - 1, a)
      }
    }
  }
  for (const [j, curve] of curves.entries()) {
    const line: Ring[] = []
    for (let i = 0; i <= steps; i++) {
      const t = i / steps
      const p = curve.getPoint(t)
      const dye = new T.Color(0x114275).lerp(new T.Color(0x48deea), t * t)
      line.push([p.x, p.y, p.z, 0.003 + (0.078 - 0.011 * j) * (1 - t * t), dye.getHex()])
    }
    s.sweep(line, 8)
  }
}

function neck(theme: Theme) {
  const s = new Surface()
  if (theme === 'tide') fin(s)
  else {
    leaf(s, [1.706, 3.293, 0.488], [1.074, 2.871, 0.716], 0.132, 0.16)
    leaf(s, [1.777, 3.467, 0.497], [0.916, 3.364, 0.713], 0.194, 0.196)
    leaf(s, [1.832, 3.604, 0.524], [0.81, 3.862, 0.964], 0.148, 0.205)
  }
  return s.build(true)
}

// Each dorsal plate borrows the four weights at its own base. The ridge
// follows the curved waist and tail root without sliding or extra bones.
function ridge(body: T.SkinnedMesh, theme: Theme) {
  const s = new Surface()
  const index: number[] = []
  const weight: number[] = []
  const joint = body.geometry.getAttribute('skinIndex')
  const influence = body.geometry.getAttribute('skinWeight')
  const pos = body.geometry.getAttribute('position')
  // Central vertices in the v8 bind pose, shoulder to tail root.
  const bases = [
    [3502, 0.86],
    [3015, 1],
    [2586, 1],
    [1905, 0.86],
    [1355, 0.63],
  ] as const
  for (const [i, size] of bases) {
    const x = pos.getX(i),
      y = pos.getY(i)
    if (theme === 'grove') {
      leaf(s, [x + 0.09, y - 0.134, 0], [x - 0.604 * size, y + 0.435 * size, 0], 0.118 * size, 0.225 * size)
    } else {
      const [base, mid, end] =
        theme === 'fire'
          ? ([0x951e23, 0xf0441d, 0xffae3b] as const)
          : ([0x0e355f, 0x198cbd, 0x85fff2] as const)
      const sweep = theme === 'fire' ? 0.267 : 0.515
      s.sweep(
        [
          [x + 0.04, y - 0.14, 0, 0.123 * size, base],
          [x, y - 0.028, 0, 0.206 * size, base],
          [x - 0.019 * size, y + 0.089 * size, 0, 0.193 * size, mid],
          [x - 0.22 * sweep * size, y + 0.206 * size, 0, 0.147 * size, mid],
          [x - 0.53 * sweep * size, y + 0.323 * size, 0, 0.091 * size, mid],
          [x - sweep * size, y + 0.424 * size, 0, 0.005, end],
        ],
        10,
        0.51,
      )
    }
    while (index.length / 4 < s.positions.length / 3) {
      for (let c = 0; c < 4; c++) {
        index.push(joint.getComponent(i, c))
        weight.push(influence.getComponent(i, c))
      }
    }
  }
  const g = s.build()
  g.setAttribute('skinIndex', new T.Uint16BufferAttribute(index, 4))
  g.setAttribute('skinWeight', new T.Float32BufferAttribute(weight, 4))
  return g
}

// Original ivory horns are fused to v8. Tuck them inside the new collars on
// the isolated actor, keeping every face, UV, morph and the tail index intact.
function tuckHorns(g: T.BufferGeometry) {
  const positions = g.getAttribute('position')
  const saved: [number, number, number, number][] = []
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i),
      y = positions.getY(i),
      z = positions.getZ(i)
    if (x > 1 && x < 2.197 && y > 3.985 && Math.abs(z) > 0.151 + 0.26 * (y - 4)) saved.push([i, x, y, z])
  }
  let tucked = false
  return (hide: boolean) => {
    if (hide === tucked) return
    for (const [i, x, y, z] of saved) {
      if (hide)
        positions.setXYZ(
          i,
          1.95 + 0.074 * (x - 1.95),
          4.038 + 0.074 * (y - 4.038),
          Math.sign(z) * 0.388 + 0.074 * z,
        )
      else positions.setXYZ(i, x, y, z)
    }
    positions.needsUpdate = true
    tucked = hide
  }
}

/** Only for the calibrated v8 body. Call at rest after isolating the skin. */
export function createOrnaments(root: T.Object3D) {
  const body = root.getObjectByName('body')
  const head = root.getObjectByName('head')
  if (!(body instanceof T.SkinnedMesh) || !(head instanceof T.Bone)) throw Error('Missing ornament bindings')
  root.updateWorldMatrix(true, true)
  const mount = new T.Group()
  mount.matrixAutoUpdate = false
  mount.matrix.copy(head.matrixWorld).invert().multiply(body.matrixWorld)
  head.add(mount)
  const material = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, side: T.DoubleSide })
  const cache = new Map<string, T.Mesh>()
  const tuck = tuckHorns(body.geometry)
  let current: Parts | undefined
  let frill: T.Mesh | undefined
  const attach = (slot: keyof Parts, theme: Theme) => {
    const key = `${slot}-${theme}`
    let part = cache.get(key)
    if (!part) {
      if (slot === 'back') {
        const back = new T.SkinnedMesh(ridge(body, theme), material)
        back.bind(body.skeleton, body.bindMatrix)
        back.frustumCulled = false
        body.add(back)
        part = back
      } else {
        part = new T.Mesh(slot === 'horns' ? horns(theme) : neck(theme), material)
        if (slot === 'neck') {
          part.geometry.translate(-1.8, -3.45, 0)
          part.position.set(1.8, 3.45, 0)
        }
        mount.add(part)
      }
      part.name = key
      cache.set(key, part)
    }
    part.visible = true
    return part
  }
  return {
    select(parts: Parts) {
      const { horns, neck, back } = parts
      if (current?.horns === horns && current.neck === neck && current.back === back) return
      for (const part of cache.values()) part.visible = false
      tuck(horns !== 'fire')
      if (horns !== 'fire') attach('horns', horns)
      frill = neck === 'fire' ? undefined : attach('neck', neck)
      if (back !== 'none') attach('back', back)
      current = { horns, neck, back }
    },
    pose(time: number) {
      if (frill) frill.rotation.z = 0.019 * Math.sin(time * 2.9)
    },
    dispose() {
      tuck(false)
      for (const part of cache.values()) {
        part.removeFromParent()
        part.geometry.dispose()
      }
      cache.clear()
      mount.removeFromParent()
      material.dispose()
    },
  }
}
