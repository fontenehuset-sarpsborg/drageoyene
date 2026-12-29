import {
  BufferGeometry,
  CatmullRomCurve3,
  Color,
  Float32BufferAttribute,
  Uint16BufferAttribute,
  Vector3,
} from 'three'

// Joint frames come from the GLB bind, never from the pose the user happens
// to be looking at. The bind can be a coil and is different at each age.
export function fit(mesh) {
  const { bones, boneInverses } = mesh.skeleton
  const back = mesh.bindMatrix.clone().invert()
  const rig = {}
  for (const [index, bone] of bones.entries()) {
    const matrix = boneInverses[index].clone().invert().premultiply(back)
    rig[bone.name] = { index, bone, matrix, center: new Vector3().setFromMatrixPosition(matrix) }
  }
  rig.Head = rig.head ?? rig.Head
  rig.body = Array.from({ length: 40 }, (_, i) => rig['Body' + String(i).padStart(2, '0')])
  for (const joint of [rig.Head, rig.Tip, ...rig.body]) {
    if (!(joint?.bone.userData.radius > 0)) throw Error('Missing Serpent radius')
    joint.radius = joint.bone.userData.radius
  }
  return rig
}

export function socket(owner, joint) {
  return joint.center.clone().applyMatrix4(owner.matrix.clone().invert()).divideScalar(owner.radius).toArray()
}

const ink = {
  gold: [0xa75613, 0xffae27, 0xffdd64, 0xfffbc2],
  bone: [0xbd723a, 0xf6c26a, 0xffe8a5, 0xfffce3],
  teal: [0x003951, 0x00797e, 0x0dbdac, 0x87ffcf],
  tide: [0x003f56, 0x009a99, 0x5cecaf, 0xd4ffbf],
  jade: [0x005144, 0x028b73, 0x26c7a1, 0xa3ffe0],
  deep: [0x042c4a, 0x0c6989, 0x19bac2, 0x64ffef],
}
const sections = {
  point: [0, 1, 0.88, 0.68, 0.48, 0.27, 0],
  bulb: [0, 0.71, 0.94, 1, 0.94, 0.71, 0],
  blade: [0, 0.55, 0.95, 1, 0.8, 0.4, 0],
  sail: [0, 0.34, 0.65, 0.88, 1, 0.66, 0],
  flare: [0, 0.38, 0.42, 0.62, 0.98, 0.91, 0],
  reed: [0, 0.91, 1, 0.97, 0.91, 0.82, 0],
}
function colors(tint, choice) {
  const stops = Array.isArray(choice) ? choice : ink[tint]
  const values = stops.map((x) => new Color(x))
  if (choice && !Array.isArray(choice)) {
    const color = new Color(choice)
    for (const [i, c] of values.entries()) c.copy(color).multiplyScalar([0.23, 0.65, 1, 1.27][i])
  }
  return (t) => {
    const z = Math.min(0.99999, Math.max(t, 0)) * (values.length - 1)
    const i = Math.floor(z)
    return values[i].clone().lerp(values[i + 1], z - i)
  }
}

export function build(rig, age) {
  const positions = [],
    joints = [],
    weights = [],
    rgb = [],
    index = [],
    ranges = []
  let gain, dye
  function point(joint, p, side, color) {
    p.z *= side
    p.multiplyScalar(joint.radius * (joint.bone.userData.thickness ?? 1)).applyMatrix4(joint.matrix)
    const id = positions.length / 3
    positions.push(p.x, p.y, p.z)
    joints.push(joint.index, 0, 0, 0)
    weights.push(1, 0, 0, 0)
    rgb.push(color.r, color.g, color.b)
    return id
  }
  function join(a, b, side) {
    const tri = side > 0 ? (u, v, w) => index.push(u, v, w) : (u, v, w) => index.push(u, w, v)
    const length = Math.max(a.length, b.length)
    for (let j = 0; j < length; j++) {
      const u = a[j % a.length],
        v = a[(j + 1) % a.length]
      const w = b[j % b.length],
        x = b[(j + 1) % b.length]
      if (u !== v) tri(u, v, w)
      if (w !== x) tri(v, x, w)
    }
  }

  // Parallel transport keeps curved tusks from abruptly flipping their axes.
  function draw(joint, origin, side = 1, growth = 1) {
    const factor = gain * growth
    const base = new Vector3(...origin)
    return (path, width, depth = width, form = 'point', tint = 'bone', axis = [0, 0, 1]) => {
      const knots = path.map((p) => new Vector3(...p).multiplyScalar(factor).add(base))
      const curve = new CatmullRomCurve3(knots)
      const ramp = colors(tint, dye)
      const reach = sections[form]
      const steps = path.length > 5 ? 12 : path.length > 4 ? 8 : 6
      const sides = width > 0.17 ? 10 : width > 0.11 ? 8 : 6
      const across = new Vector3(...axis)
      let prev = [point(joint, knots[0].clone(), side, ramp(0.1))]
      for (let k = 1; k < steps; k++) {
        const t = k / steps
        const tangent = curve.getTangent(t)
        across.projectOnPlane(tangent)
        if (across.lengthSq() < 1e-6)
          across
            .set(0, Math.abs(tangent.y) < 0.9 ? 1 : 0, Math.abs(tangent.y) < 0.9 ? 0 : 1)
            .projectOnPlane(tangent)
        across.normalize()
        const vertical = tangent.clone().cross(across)
        const s = t * 6,
          i = Math.floor(s)
        const r = factor * (reach[i] + (s - i) * (reach[i + 1] - reach[i]))
        const center = curve.getPoint(t)
        const ring = []
        for (let j = 0; j < sides; j++) {
          const theta = (2 * Math.PI * j) / sides
          const u = Math.cos(theta),
            v = Math.sin(theta)
          const p = center
            .clone()
            .addScaledVector(across, width * r * u)
            .addScaledVector(vertical, depth * r * v)
          const shade = t * 0.83 + 0.08 + (width > depth * 1.4 ? u * u * 0.13 : v * 0.06)
          ring.push(point(joint, p, side, ramp(shade)))
        }
        join(prev, ring, side)
        prev = ring
      }
      join(prev, [point(joint, knots.at(-1), side, ramp(1))], side)
    }
  }

  // Each cross section is local to one rib. The edges between successive
  // sections follow both joints when the long flank fin bends during swimming.
  function ribbon(side, start, height, tint) {
    const ramp = colors(tint, dye)
    let prev
    for (const [k, top] of height.entries()) {
      const joint = rig.body[start + k]
      const ring = []
      const h = top * gain
      const count = top ? 10 : 1
      for (let j = 0; j < count; j++) {
        const angle = (2 * Math.PI * j) / count
        const t = count === 1 ? 0 : 0.5 + Math.sin(angle) / 2
        const y = 0.23 + t * (0.14 + 0.79 * h) + Math.cos(angle) * (0.092 - 0.05 * t)
        const z = 0.84 + t * (0.25 + h)
        ring.push(point(joint, new Vector3(0, y, z), side, ramp(0.14 + 0.84 * t)))
      }
      if (prev) join(prev, ring, side)
      prev = ring
    }
  }
  return {
    ranges,
    part(slot, n, maker, choice, size) {
      const first = positions.length / 3,
        start = index.length
      gain = size
      dye = choice
      maker({ draw, rig, age, ribbon }, n)
      ranges.push({ slot, n, first, end: positions.length / 3, start, count: index.length - start })
    },
    geometry() {
      const g = new BufferGeometry()
      g.setAttribute('position', new Float32BufferAttribute(positions, 3))
      g.setAttribute('color', new Float32BufferAttribute(rgb, 3))
      g.setAttribute('skinIndex', new Uint16BufferAttribute(joints, 4))
      g.setAttribute('skinWeight', new Float32BufferAttribute(weights, 4))
      g.setIndex(index)
      g.computeVertexNormals()
      return g
    },
  }
}
