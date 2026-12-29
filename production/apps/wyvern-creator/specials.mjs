import {
  BufferGeometry,
  Color,
  DoubleSide,
  DynamicDrawUsage,
  Float32BufferAttribute,
  Mesh,
  MeshStandardMaterial,
  SkinnedMesh,
  Uint16BufferAttribute,
  Vector3,
} from 'three'

// These live outside the twelve regular shapes per group. IDs and menu order
// are stable across the three ages. No runtime download or new texture.
export const specials = {
  horn: { id: 'cheekhook', name: 'Kjevebue' },
  neck: { id: 'splitcrest', name: 'Delt skulderstrøk' },
  back: { id: 'elbow', name: 'Albuekiler' },
  tail: { id: 'rudders', name: 'Tredelt haleror' },
  hook: { id: 'thumbsail', name: 'Kort fingerhinne' },
  feet: { id: 'webbing', name: 'Tåvifte' },
}

// Vertices measured on the three verified Havbris 2.1 files in bind space.
// The adult elbows and thumbs live on Fitted, not on the central body.
const profiles = {
  Baby: {
    count: 14769,
    height: 3.03347468,
    growth: 0.8,
    horn: [1594, 6928],
    neck: [1532, 6855],
    back: [471, 8002],
    tail: [5943],
    hook: [440, 8030],
    feet: [1164, 7791],
  },
  Young: {
    count: 15508,
    height: 4.24913693,
    growth: 0.9,
    horn: [3139, 9092],
    neck: [1441, 6112],
    back: [300, 6195],
    tail: [5806],
    hook: [79, 8350],
    feet: [1523, 7013],
  },
  Adult: {
    count: 11475,
    height: 5.68066406,
    growth: 1,
    horn: [1359, 6523],
    neck: [9050, 5237],
    back: [1097, 2048],
    tail: [11432],
    hook: [1321, 2272],
    feet: [72, 5098],
  },
}
const ink = 0x083663,
  azure = 0x17649c,
  sea = 0x009cae,
  pool = 0x2fd5c9
const frost = 0x9deddf,
  sun = 0xffbb34,
  pearl = 0xffeabd,
  bone = 0xffd488
const slots = Object.keys(specials)

// Width follows the chosen ray in the plane perpendicular to each spine.
// Each layer has a finite thickness, even when viewed exactly edge-on.
function sculpt(add, index, part, side, gain, age) {
  const xyz = (x, y, z) => new Vector3(x, y, z * side).multiplyScalar(gain)
  function vane(rows, widthAxis, n = 8) {
    const path = rows.map(([x, y, z]) => xyz(x, y, z))
    const base = add(path[0], rows[0][5])
    let prior
    for (let i = 0; i < rows.length - 1; i++) {
      const dir = path[i + 1]
        .clone()
        .sub(path[Math.max(i - 1, 0)])
        .normalize()
      const width = new Vector3(...widthAxis).projectOnPlane(dir).normalize()
      const depth = dir.clone().cross(width)
      const [, , , a, b, color] = rows[i]
      const ring = []
      for (let j = 0; j < n; j++) {
        const theta = (2 * Math.PI * j) / n
        const ridge = Math.cos(theta)
        const p = path[i]
          .clone()
          .addScaledVector(width, gain * a * ridge)
          .addScaledVector(depth, gain * b * Math.sin(theta) * (1 - 0.22 * Math.abs(ridge)))
        ring.push(add(p, color, 0.9 + 0.14 * ridge))
      }
      for (let j = 0; j < n; j++) {
        const k = (j + 1) % n
        if (prior) index.push(prior[j], prior[k], ring[k], prior[j], ring[k], ring[j])
        else index.push(base, ring[k], ring[j])
      }
      prior = ring
    }
    const tip = add(path.at(-1), rows.at(-1)[3])
    for (let j = 0; j < n; j++) index.push(tip, prior[j], prior[(j + 1) % n])
  }

  // Two curved webs. Ribs end beyond the scalloped edge, like the main wings.
  function fan(hand) {
    const rays = hand
      ? [
          [-0.017, 0.106, 0.041],
          [0.029, 0.083, 0.057],
          [0.093, 0.073, 0.065],
          [0.08, 0.043, 0.072],
          [0.113, 0.001, 0.073],
        ]
      : [
          [0.064, 0.014, 0.051],
          [0.028, 0.019, 0.06],
          [0.011, 0.041, 0.084],
          [-0.01, 0.031, 0.063],
          [-0.051, 0.067, 0.067],
          [-0.044, 0.057, 0.051],
          [-0.098, 0.08, 0.042],
        ]
    const center = add(xyz(-0.006, 0.002, -0.009), ink)
    const rows = []
    for (let k = 1; k <= 4; k++) {
      const f = [0, 0.25, 0.59, 0.91, 1][k],
        row = []
      for (const [i, [x, y, z]] of rays.entries()) {
        const rib = !(i % 2)
        const bulge = (rib ? 0.005 : -0.003) * Math.sin(Math.PI * f * 0.8)
        const p = xyz(x * f, y * f + (hand ? 0 : bulge) + 0.002, z * f + (hand ? bulge : 0) - 0.005 * (1 - f))
        const color = rib ? [ink, azure, sea, pool, frost][k] : [ink, sea, sun, sun, bone][k]
        row.push(add(p, color))
        if (i) {
          const other = rows.at(-1)
          if (other) index.push(other[i - 1], other[i], row[i], other[i - 1], row[i], row[i - 1])
          else index.push(center, row[i], row[i - 1])
        }
      }
      rows.push(row)
    }
    for (let i = 0; i < rays.length; i += 2) {
      const [x, y, z] = rays[i]
      vane(
        [
          [-0.006, 0.002, -0.01, 0.006, 0.006, ink],
          [0.27 * x, 0.27 * y + 0.002, 0.27 * z, 0.009, 0.008, azure],
          [0.66 * x, 0.66 * y + 0.003, 0.66 * z + 0.003, 0.006, 0.006, sea],
          [0.94 * x, 0.94 * y + 0.003, 0.94 * z, 0.004, 0.003, bone],
          [1.09 * x, 1.09 * y + 0.003, 1.09 * z, pearl],
        ],
        hand ? [0, 0, 1] : [0, 1, 0],
        6,
      )
    }
  }
  if (part === 'horn') {
    // Curved downward from the cheek, turning up just beyond the whisker.
    vane(
      [
        [0.008, 0.002, -0.015, 0.009, 0.008, azure],
        [0.002, 0, 0.004, 0.021, 0.015, sun],
        [-0.01, -0.008, 0.023, 0.026, 0.019, sun],
        [-0.038, -0.018, 0.044, 0.024, 0.015, bone],
        [-0.072, -0.02, 0.065, 0.019, 0.012, pearl],
        [-0.095, -0.008, 0.079, 0.014, 0.009, pearl],
        [-0.112, 0.015, 0.085, 0.008, 0.006, bone],
        [-0.115, 0.053, 0.082, pearl],
      ],
      [0, 0, 1],
      10,
    )
  } else if (part === 'neck') {
    for (const k of [-1, 1]) {
      const fold = age === 'Baby' ? 0.65 : 1
      vane(
        [
          [0, 0.003, -0.014, 0.009, 0.007, ink],
          [0, 0, 0.004, 0.023, 0.012, azure],
          [-0.014, k * 0.011, 0.032, 0.027, 0.012, azure],
          [-0.036, k * 0.023 * fold, 0.061, 0.022, 0.009, azure],
          [-0.061, k * 0.032 * fold, 0.081, 0.016, 0.008, sea],
          [-0.092, k * 0.04 * fold, 0.099, 0.009, 0.005, pool],
          [k > 0 ? -0.138 : -0.109, k * 0.038 * fold, 0.111, frost],
        ],
        [0, 1, 0],
      )
    }
  } else if (part === 'back') {
    for (const k of [0, 1])
      vane(
        [
          [0, -0.012, 0, 0.012, 0.011, ink],
          [0, 0.007, 0.011, 0.034, 0.021, azure],
          [-0.014, 0.03 - k * 0.011, 0.024 + k * 0.022, 0.037, 0.019, sea],
          [-0.037, 0.051 - k * 0.022, 0.035 + k * 0.041, 0.028, 0.013, pool],
          [-0.068, 0.073 - k * 0.036, 0.042 + k * 0.052, 0.016, 0.008, sun],
          [-0.115, 0.092 - k * 0.051, 0.04 + k * 0.061, pearl],
        ],
        [1, 0, 0],
      )
  } else if (part === 'tail') {
    const shift = 0
    for (const k of [-1, 0, 1]) {
      const central = k === 0
      vane(
        [
          [0.019, -0.014, 0, 0.008, 0.006, ink],
          [0, 0, shift, 0.018, 0.014, azure],
          [-0.026, central ? 0.043 : 0.02, k * 0.024, 0.032, 0.014, azure],
          [-0.069, central ? 0.08 : 0.031, k * 0.061, 0.035, 0.014, sea],
          [central ? -0.096 : -0.119, central ? 0.131 : 0.047, k * 0.101, 0.032, 0.012, central ? pool : sea],
          [central ? -0.102 : -0.154, central ? 0.173 : 0.061, k * 0.137, 0.023, 0.01, central ? pool : sun],
          [
            central ? -0.103 : -0.195,
            central ? 0.196 : 0.092,
            k * 0.164,
            0.013,
            0.007,
            central ? frost : bone,
          ],
          [central ? -0.094 : -0.213, central ? 0.231 : 0.131, k * 0.193, central ? pearl : sun],
        ],
        central ? [1, 0, 0] : [0, 1, 0],
        8,
      )
    }
  } else fan(part === 'hook')
}

function mountsFor(body, wing, profile) {
  return slots.flatMap((part) =>
    profile[part].map((vertex, i) => {
      const mesh = part === 'back' || part === 'hook' ? wing : body
      const { position, skinWeight, skinIndex } = mesh.geometry.attributes
      const read = (a) => [0, 1, 2, 3].map((j) => a.getComponent(vertex, j))
      const anchor = new Vector3().fromBufferAttribute(position, vertex)
      const side = i === 0 ? 1 : -1
      if (!Number.isFinite(anchor.y) || (part !== 'tail' && side * anchor.z <= 0))
        throw new Error('Unexpected Havbris mount')
      return { part, side, mesh, vertex, anchor, weights: read(skinWeight), joints: read(skinIndex) }
    }),
  )
}

function makeGeometry(selected, profile, age) {
  const position = [],
    color = [],
    skinIndex = [],
    skinWeight = [],
    index = [],
    ranges = []
  for (const mount of selected) {
    const { part, side, anchor, weights, joints, vertex } = mount
    const start = position.length / 3,
      first = index.length
    const add = (p, tone, light = 1) => {
      const i = position.length / 3
      position.push(p.x + anchor.x, p.y + anchor.y, p.z + anchor.z)
      color.push(...new Color(tone).multiplyScalar(light).toArray())
      skinIndex.push(...joints)
      skinWeight.push(...weights)
      return i
    }
    sculpt(add, index, part, side, profile.height * profile.growth, age)
    ranges.push({
      part,
      side,
      vertex,
      start,
      count: position.length / 3 - start,
      first,
      indices: index.length - first,
    })
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new Float32BufferAttribute(position, 3).setUsage(DynamicDrawUsage))
  g.setAttribute('color', new Float32BufferAttribute(color, 3))
  g.setAttribute('skinIndex', new Uint16BufferAttribute(skinIndex, 4))
  g.setAttribute('skinWeight', new Float32BufferAttribute(skinWeight, 4))
  g.setIndex(index)
  g.computeVertexNormals()
  return { geometry: g, ranges }
}

// Capture original landmarks before the mouth is split. All four weights
// are shared with the surface. No per-frame nearest-point queries.
export function openSpecials(root, age) {
  const profile = profiles[age]
  const body = root.getObjectByName('Wyvern')
  const wing = age === 'Adult' ? root.getObjectByName('Fitted') : body
  if (
    !profile ||
    !body?.isSkinnedMesh ||
    body.geometry.attributes.position.count !== profile.count ||
    !wing?.isSkinnedMesh ||
    body.skeleton !== wing.skeleton ||
    (age === 'Adult' && wing.geometry.attributes.position.count !== 3690)
  )
    throw new Error('Unknown Havbris profile')
  const mounts = mountsFor(body, wing, profile)
  const painted = new MeshStandardMaterial({ vertexColors: true, side: DoubleSide, roughness: 0.6 })
  const clay = new MeshStandardMaterial({ color: 0xc7d1d4, side: DoubleSide, roughness: 0.68 })
  const object = new SkinnedMesh(makeGeometry([], profile, age).geometry, painted)
  object.name = 'WyvernSpecials'
  object.visible = false
  object.frustumCulled = false
  object.userData.ranges = []
  object.bind(body.skeleton, body.bindMatrix)
  root.add(object)
  let active = [],
    rest,
    previous = ''
  const delta = new Vector3()
  function sync() {
    if (!object.visible) return
    const p = object.geometry.attributes.position
    let changed = false
    for (const [i, m] of active.entries()) {
      Mesh.prototype.getVertexPosition.call(m.mesh, m.vertex, delta).sub(m.anchor)
      const { start, count } = object.userData.ranges[i]
      if (
        Math.abs(rest[3 * start] + delta.x - p.getX(start)) < 1e-6 &&
        Math.abs(rest[3 * start + 1] + delta.y - p.getY(start)) < 1e-6 &&
        Math.abs(rest[3 * start + 2] + delta.z - p.getZ(start)) < 1e-6
      )
        continue
      for (let j = start; j < start + count; j++)
        p.setXYZ(j, rest[3 * j] + delta.x, rest[3 * j + 1] + delta.y, rest[3 * j + 2] + delta.z)
      changed = true
    }
    if (changed) p.needsUpdate = true
  }
  return {
    object,
    sync,
    apply(values = {}, gray = false) {
      const enabled = slots.filter((slot) => values[slot] === 13 || values[slot] === specials[slot].id)
      object.material = gray ? clay : painted
      const key = enabled.join('/')
      if (previous === key) return object
      active = mounts.filter((m) => enabled.includes(m.part))
      const { geometry, ranges } = makeGeometry(active, profile, age)
      object.geometry.dispose()
      object.geometry = geometry
      object.userData.ranges = ranges
      object.boundingBox = object.boundingSphere = null
      object.visible = active.length > 0
      rest = geometry.attributes.position.array.slice()
      previous = key
      sync()
      return object
    },
    dispose() {
      object.removeFromParent()
      object.geometry.dispose()
      painted.dispose()
      clay.dispose()
    },
  }
}
