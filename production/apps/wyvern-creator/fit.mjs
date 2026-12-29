// Reversible preview. All positions are fractions of standing height,
// measured in the unposed local coordinates of the matching asset.
import {
  BufferGeometry,
  Color,
  DoubleSide,
  Float32BufferAttribute,
  MeshStandardMaterial,
  SkinnedMesh,
  Uint16BufferAttribute,
  Vector3,
} from 'three'
import { moonPair } from './fit-mount.mjs'
import { seaForms } from './rack-shapes.mjs'

const forms = {
  Baby: {
    height: 3.03347468376,
    points: 14769,
    hand: [0.34, 0.083, 0.503],
    horn: [0.363, 0.852, 0],
    rudder: [-0.422, 0.588, 0],
    lengths: [0.78, 0.75, 0.83],
  },
  Young: {
    height: 4.249136925,
    points: 15508,
    hand: [0.44, 0.082, 0.441],
    horn: [0.367, 0.899, 0],
    rudder: [-0.417, 0.736, 0],
    lengths: [0.96, 0.88, 1.04],
  },
  Adult: {
    height: 5.6806640625,
    points: 11475,
    hand: [0.483, 0.05, 0.455],
    horn: [0.382, 0.879, 0],
    rudder: [-0.46, 0.568, -0.051],
    lengths: [1, 1, 1.09],
  },
}
export const slots = ['hook', 'horn', 'tail']
export const sizes = [0.8, 1, 1.15]
const ivory = ['#9e6943', '#f8c875', '#ffe6ab', '#ffefcb', '#ffe6a9', '#f6d182', '#ffeed0']
const crest = ['#084c77', '#1091ac', '#39cfd3', '#92ede2', '#f6d478', '#ffedc9', '#fff8df']
const sail = ['#13416b', '#0e678b', '#12a4b6', '#53d9ce', '#7feddd', '#ffd67a', '#ffe6a8']
// [forward, up, out, radius in side view, transverse radius]
const hooks = [
  [-0.014, -0.026, -0.006, 0.021, 0.018],
  [-0.004, 0.006, 0.002, 0.042, 0.039],
  [0.009, 0.025, 0.002, 0.04, 0.034],
  [0.032, 0.059, 0.004, 0.031, 0.027],
  [0.052, 0.117, 0.001, 0.024, 0.019],
  [0.034, 0.157, -0.005, 0.017, 0.012],
  [-0.019, 0.188, -0.009, 0, 0],
]
const keel = [
  [-0.012, -0.035, 0, 0.025, 0.021],
  [0, 0.001, 0, 0.058, 0.044],
  [0.008, 0.029, 0, 0.047, 0.037],
  [0.005, 0.077, 0, 0.036, 0.028],
  [-0.018, 0.119, 0, 0.025, 0.02],
  [-0.048, 0.151, 0, 0.014, 0.012],
  [-0.092, 0.179, 0, 0, 0],
]
const blade = [
  [0, -0.063, 0, 0.03, 0.021],
  [-0.025, -0.026, 0, 0.055, 0.032],
  [-0.066, 0.018, 0, 0.078, 0.038],
  [-0.098, 0.08, 0, 0.086, 0.031],
  [-0.118, 0.147, 0, 0.063, 0.024],
  [-0.154, 0.209, 0, 0.031, 0.014],
  [-0.216, 0.25, 0, 0, 0],
]
const spur = [
  [-0.008, -0.048, 0, 0.013, 0.014],
  [-0.05, -0.033, 0, 0.032, 0.019],
  [-0.089, -0.017, 0, 0.032, 0.02],
  [-0.124, 0.002, 0, 0.03, 0.017],
  [-0.16, 0.022, 0, 0.02, 0.013],
  [-0.194, 0.039, 0, 0.011, 0.008],
  [-0.222, 0.065, 0, 0, 0],
]
// A short elliptical sweep with a single shared point on each cap.
// In-plane width vectors are guided at corners to preserve the silhouette.
function ribbon(path, radii, n, palette, add, indices) {
  const ring = [],
    v = new Vector3()
  for (let i = 0; i < path.length - 1; i++) {
    const dir = v.subVectors(path[i + 1], path[Math.max(i - 1, 0)])
    dir.z = 0
    dir.normalize()
    const row = []
    for (let j = 0; j < n; j++) {
      const a = (2 * Math.PI * j) / n
      const x = Math.cos(a) * radii[i][0],
        z = Math.sin(a) * radii[i][1] * (1 - 0.14 * Math.cos(a))
      const col = palette(i, j, n)
      row.push(add(path[i].clone().add(new Vector3(-dir.y * x, dir.x * x, z)), col))
    }
    if (i)
      for (let j = 0; j < n; j++) {
        const l = (j + 1) % n
        indices.push(ring[i - 1][j], ring[i - 1][l], row[l], ring[i - 1][j], row[l], row[j])
      }
    ring.push(row)
  }
  const base = add(path[0], palette(0, 0, n)),
    tip = add(path.at(-1), palette(6, 0, n))
  for (let j = 0; j < n; j++) {
    const k = (j + 1) % n
    indices.push(base, ring[0][k], ring[0][j], tip, ring.at(-1)[j], ring.at(-1)[k])
  }
}
export function removeParts(root) {
  const old = root.children.find((m) => m.userData?.wyvernPreview === true)
  if (old) {
    root.remove(old)
    old.geometry.dispose()
    old.material.dispose()
  }
}
// Attach once to an untouched body. Later changes survive the mouth remesh.
// The root is never matched by age alone. The caller verifies the GLB hash.
export function openRack(root, age) {
  const profile = forms[age]
  const body = root.children.find(
    (m) => m.isSkinnedMesh && m.name === 'Wyvern' && m.geometry.attributes.position.count === profile?.points,
  )
  if (!profile || !body) throw Error('Body profile mismatch: ' + age)
  const skeleton = body.skeleton
  return (settings = {}) => {
    if (body.parent !== root || body.skeleton !== skeleton) throw Error('Changed skeleton')
    return select(root, age, settings, body)
  }
}
export function fit(root, age, settings = {}) {
  return openRack(root, age)(settings)
}
function select(root, age, settings, mesh) {
  const data = forms[age]
  if (!data) throw Error('Unknown body')
  const { gray = false, scale = 1, handScale = scale, recess = true } = settings
  if (typeof recess !== 'boolean') throw TypeError('recess must be boolean')
  if ([scale, handScale].some((x) => !Number.isFinite(x) || x < 0.8 || x > 1.15))
    throw RangeError('Scale must be 0.8 – 1.15')
  for (const s of slots) {
    const id = settings[s] === undefined ? 1 : settings[s]
    if (!Number.isInteger(id) || id < 0 || id > 12) throw RangeError('Unknown form')
  }
  const sk = mesh.skeleton,
    names = sk.bones.map((b) => b.name.replaceAll('.', ''))
  const pos = [],
    joints = [],
    weights = [],
    rgb = [],
    idx = [],
    ranges = []
  function piece(part, side, bone, anchor, shape, ratio, palette, n) {
    const joint = names.indexOf(bone)
    if (joint < 0) throw Error('Missing ' + bone)
    const start = pos.length / 3,
      first = idx.length,
      H = data.height
    const A = new Vector3(...anchor)
    if (side) A.z *= side
    // In D the wrist and leading edge share a pivot. Clear the moving elbow.
    const pitch = age === 'Adult' && part === 'hook' ? (40 * Math.PI) / 180 : 0
    const cs = Math.cos(pitch),
      sn = Math.sin(pitch)
    const path = shape.map(([x, y, z]) =>
      A.clone()
        .addScaledVector(new Vector3(cs * x + sn * y, cs * y - sn * x, z * (side || 1)), ratio)
        .multiplyScalar(H),
    )
    const rad = shape.map((k) => [k[3] * H * ratio, k[4] * H * ratio])
    function tint(i, j, n) {
      const c = gray
        ? new Color(part === 'tail' ? 0x9ba5b0 : 0xe6e9ed).multiplyScalar(
            [0.42, 0.69, 0.86, 1, 0.96, 0.94, 1][i],
          )
        : new Color(palette[i])
      const rim = j === 0 || j === n / 2
      if (rim && part === 'tail' && i > 1) c.lerp(new Color(gray ? 0xd9dfe5 : 0xffdd84), 0.64)
      return c
    }
    function push(p, c) {
      pos.push(...p)
      rgb.push(c.r, c.g, c.b)
      joints.push(joint, 0, 0, 0)
      weights.push(1, 0, 0, 0)
      return pos.length / 3 - 1
    }
    ribbon(path, rad, n, tint, push, idx)
    ranges.push({
      part,
      side,
      bone,
      start,
      count: pos.length / 3 - start,
      first,
      indices: idx.length - first,
    })
  }
  const { hook = 1, horn = 1, tail = 1 } = settings
  const [a, b, c] = data.lengths.map((k, i) => k * [handScale, scale, settings.finScale ?? scale][i])
  if (hook === 1)
    for (const side of [1, -1])
      piece('hook', side, side === 1 ? 'wristR' : 'wristL', data.hand, hooks, a, ivory, 14)
  if (horn === 4) {
    const joint = names.indexOf('head')
    if (joint < 0) throw Error('Missing head')
    for (const { side, vertices, triangles } of moonPair(age, settings.moonHeight ?? scale).halves) {
      const start = pos.length / 3,
        first = idx.length
      for (const [i, p] of vertices.entries()) {
        pos.push(...p.map((v) => v * data.height))
        joints.push(joint, 0, 0, 0)
        weights.push(1, 0, 0, 0)
        const tone = gray
          ? new Color(0xadb7bf)
          : new Color(ivory[Math.round((6 * i) / (vertices.length - 1))])
        rgb.push(tone.r, tone.g, tone.b)
      }
      for (const k of triangles) idx.push(start + k)
      ranges.push({
        part: 'horn',
        side,
        bone: 'head',
        start,
        count: vertices.length,
        first,
        indices: triangles.length,
        id: 'moon',
      })
    }
  }
  if (horn === 1) piece('horn', 0, 'head', data.horn, keel, b, crest, 14)
  if (tail === 1) {
    piece('tail', 0, 'tail5', data.rudder, blade, c, sail, 14)
    piece('tail', 0, 'tail5', data.rudder, spur, c, sail, 10)
  }
  // Loft a closed sweep on a moving orthogonal frame. Shared vertices at
  // the join keep the rim continuous. Correct winding even for mirrored tips.
  function loft(part, side, bone, origin, ratio, points, hint, color, n = 12, cup = 0, style) {
    const joint = names.indexOf(bone)
    if (joint < 0) throw Error('Missing ' + bone)
    const start = pos.length / 3,
      first = idx.length,
      H = data.height,
      anchor = new Vector3(...origin)
    if (part === 'hook') anchor.z *= side
    const pitch = part === 'hook' && age === 'Adult' ? (31 * Math.PI) / 180 : 0,
      cs = Math.cos(pitch),
      sn = Math.sin(pitch)
    const vertex = (p) => new Vector3(cs * p[0] + sn * p[1], cs * p[1] - sn * p[0], p[2] * (side || 1))
    const centers = points.map((row) => vertex(row).multiplyScalar(ratio).add(anchor).multiplyScalar(H))
    // Private trial. Only the centre and rim of the first ring change.
    const oldCenter = centers[0].clone()
    const refit = recess && age === 'Adult' && (part === 'hook' || part === 'tail')
    if (refit) {
      if (part === 'hook')
        centers[0]
          .set(0.477, 0.025, 0.4545 * side)
          .multiplyScalar(H)
          .lerp(oldCenter, 0.08)
      else centers[0].set(-0.45, 0.54, -0.0505).multiplyScalar(H).lerp(oldCenter, 0.08)
    }
    function put(p, col) {
      pos.push(...p)
      joints.push(joint, 0, 0, 0)
      weights.push(1, 0, 0, 0)
      const tone = gray ? new Color(0xadb7bf).multiplyScalar(col) : new Color(color[band]).multiplyScalar(col)
      rgb.push(tone.r, tone.g, tone.b)
      return pos.length / 3 - 1
    }
    let t = vertex(hint).normalize(),
      prev,
      band = 0,
      base = put(centers[0], 0.75)
    for (let i = 0; i < points.length - 1; i++) {
      const ct = centers[i],
        d = centers[i + 1]
          .clone()
          .sub(i <= 1 ? oldCenter : centers[Math.max(0, i - 1)])
          .normalize()
      const w = t.clone().cross(d).normalize()
      if (w.lengthSq() < 0.99) throw Error('Frame degeneracy')
      t = d.clone().cross(w).normalize()
      const row = []
      band = Math.round((6 * i) / (points.length - 1))
      for (let j = 0; j < n; j++) {
        const theta = (2 * Math.PI * j) / n,
          x = Math.cos(theta),
          z = Math.sin(theta)
        const [, , , wide, depth] = points[i],
          ridge = 1 + 0.13 * Math.cos(4 * theta) * Math.sin((i * Math.PI) / (points.length - 1))
        const rib = style?.spiral
          ? 1 + 0.115 * Math.sin(3 * theta - i * 1.9)
          : style?.shell
            ? 1 + 0.11 * Math.cos(5 * theta + 0.45 * i) + 0.048 * Math.cos(i * Math.PI)
            : 1
        const p = ct
          .clone()
          .addScaledVector(w, x * wide * ratio * H * rib)
          .addScaledVector(t, (z * ridge + cup * x * x) * depth * ratio * H * rib)
        if (refit && i === 0) p.lerp(ct, part === 'hook' ? 0.63 : 0.64)
        row.push(put(p, (0.83 + 0.17 * Math.sin(0.46 * i)) * (0.9 + 0.1 * Math.abs(x))))
      }
      for (let j = 0; j < n; j++) {
        const k = (j + 1) % n
        if (prev) idx.push(prev[j], prev[k], row[k], prev[j], row[k], row[j])
        else idx.push(base, row[k], row[j])
      }
      prev = row
    }
    band = 6
    const tip = put(centers.at(-1), 1)
    for (let j = 0; j < n; j++) idx.push(tip, prev[j], prev[(j + 1) % n])
    ranges.push({
      part,
      side,
      bone,
      start,
      count: pos.length / 3 - start,
      first,
      indices: idx.length - first,
    })
  }
  // Twin spurs fork away from the load-bearing pad. The other choice
  // sweeps forward into a broad, arched shield with a fluted face.
  for (const side of [1, -1]) {
    const hand = (pts, pal = ivory, n = 12, arch = 0) =>
      loft('hook', side, side > 0 ? 'wristR' : 'wristL', data.hand, a, pts, [0, 0, 1], pal, n, arch)
    if (hook === 2) {
      hand([
        [-0.007, -0.012, -0.008, 0.018, 0.015],
        [0, 0.022, 0.012, 0.041, 0.031],
        [0.003, 0.059, 0.025, 0.033, 0.024],
        [-0.003, 0.103, 0.036, 0.025, 0.018],
        [-0.017, 0.143, 0.053, 0.017, 0.012],
        [-0.043, 0.18, 0.072, 0.011, 0.008],
        [-0.083, 0.207, 0.089],
      ])
      hand([
        [0.0, 0.002, 0, 0.014, 0.014],
        [0.018, 0.029, 0.018, 0.031, 0.024],
        [0.042, 0.048, 0.035, 0.026, 0.022],
        [0.068, 0.071, 0.047, 0.022, 0.016],
        [0.086, 0.103, 0.057, 0.014, 0.011],
        [0.095, 0.135, 0.063],
      ])
    }
    if (hook === 3)
      hand(
        [
          [-0.006, -0.012, -0.007, 0.014, 0.013],
          [0.009, 0.019, 0.012, 0.047, 0.04],
          [0.022, 0.047, 0.032, 0.073, 0.039],
          [0.032, 0.084, 0.055, 0.086, 0.034],
          [0.035, 0.119, 0.067, 0.062, 0.026],
          [0.032, 0.153, 0.07, 0.039, 0.019],
          [0.018, 0.184, 0.072, 0.018, 0.009],
          [-0.015, 0.205, 0.061],
        ],
        crest,
        16,
        0.62,
      )
    // Horn pairs start inside the crown, never from the moving cheek or jaw.
    const temple = (pts, n = 12, cupped = 0) =>
      loft('horn', side, 'head', data.horn, b, pts, [0, 0, 1], ivory, n, cupped)
    if (horn === 2)
      temple(
        [
          [-0.016, -0.045, 0.036, 0.019, 0.018],
          [-0.017, -0.011, 0.073, 0.052, 0.037],
          [-0.021, 0.018, 0.104, 0.072, 0.033],
          [-0.025, 0.056, 0.13, 0.084, 0.032],
          [-0.036, 0.101, 0.143, 0.078, 0.03],
          [-0.055, 0.14, 0.153, 0.058, 0.021],
          [-0.082, 0.17, 0.174, 0.032, 0.012],
          [-0.121, 0.204, 0.213],
        ],
        16,
        1.06,
      )
    const spread = { Baby: 1.27, Young: 1.0, Adult: 1.14 }[age]
    if (horn === 3)
      temple(
        [
          [-0.006, -0.037, 0.025, 0.019, 0.016],
          [0.001, 0.0, 0.051, 0.039, 0.031],
          [0.003, 0.041, 0.076, 0.036, 0.03],
          [-0.013, 0.084, 0.111, 0.029, 0.026],
          [-0.048, 0.119, 0.145, 0.028, 0.024],
          [-0.096, 0.133, 0.183, 0.025, 0.021],
          [-0.147, 0.123, 0.216, 0.022, 0.018],
          [-0.18, 0.093, 0.24, 0.018, 0.014],
          [-0.188, 0.052, 0.255, 0.013, 0.009],
          [-0.162, 0.008, 0.247],
        ].map(([x, y, z, r, t], i) => [x, y, z * (1 + (spread - 1) * Math.min(1, i / 7)), r, t]),
      )
    const fin = (pts, hint, n = 12, arch = 0) =>
      loft('tail', side, 'tail5', data.rudder, c, pts, hint, sail, n, arch)
    if (tail === 2)
      fin(
        [
          [0.018, -0.034, 0.0, 0.016, 0.012],
          [-0.002, -0.004, 0.019, 0.047, 0.023],
          [-0.026, 0.019, 0.064, 0.075, 0.021],
          [-0.05, 0.035, 0.11, 0.08, 0.019],
          [-0.063, 0.055, 0.153, 0.062, 0.016],
          [-0.084, 0.081, 0.192, 0.04, 0.011],
          [-0.125, 0.107, 0.225, 0.021, 0.008],
          [-0.175, 0.128, 0.253],
        ],
        [0, 1, 0],
        14,
        0.6,
      )
    if (tail === 3) {
      const j = side
      fin(
        [
          [0.012, -0.033, 0, 0.012, 0.014],
          [-0.006, -0.003, 0.008, 0.024, 0.022],
          [-0.044, 0.026 + j * 0.023, 0.025, 0.035, 0.022],
          [-0.086, 0.06 + j * 0.05, 0.044, 0.041, 0.018],
          [-0.116, 0.092 + j * 0.083, 0.057, 0.037, 0.015],
          [-0.148, 0.119 + j * 0.105, 0.064, 0.025, 0.012],
          [-0.178, 0.154 + j * 0.137, 0.058, 0.014, 0.007],
          [-0.201, 0.188 + j * 0.16, 0.049],
        ],
        [0, 0, 1],
      )
    }
  }
  if (tail === 3)
    loft(
      'tail',
      0,
      'tail5',
      data.rudder,
      c,
      [
        [0.002, -0.018, 0, 0.015, 0.014],
        [-0.023, 0.007, 0, 0.027, 0.024],
        [-0.075, 0.051, 0, 0.039, 0.024],
        [-0.13, 0.09, 0, 0.043, 0.022],
        [-0.18, 0.126, 0, 0.038, 0.021],
        [-0.232, 0.158, 0, 0.026, 0.017],
        [-0.305, 0.21, 0],
      ],
      [0, 0, 1],
      crest,
    )

  seaForms(loft, data, age, { horn, hook, tail }, [a, b, c], ivory, crest, sail)
  removeParts(root)
  if (!idx.length) return null
  const g = new BufferGeometry()
  g.setAttribute('position', new Float32BufferAttribute(pos, 3))
  g.setAttribute('color', new Float32BufferAttribute(rgb, 3))
  g.setAttribute('skinIndex', new Uint16BufferAttribute(joints, 4))
  g.setAttribute('skinWeight', new Float32BufferAttribute(weights, 4))
  g.setIndex(idx)
  g.computeVertexNormals()
  const mat = new MeshStandardMaterial({
    vertexColors: true,
    side: DoubleSide,
    roughness: 0.62,
    metalness: 0,
  })
  const out = new SkinnedMesh(g, mat)
  out.name = 'WyvernParts'
  out.userData = { wyvernPreview: true, ranges, age, scale, handScale, recess, hook, horn, tail }
  out.castShadow = true
  out.receiveShadow = true
  out.frustumCulled = false
  out.bind(sk, mesh.bindMatrix)
  root.add(out)
  return out
}
