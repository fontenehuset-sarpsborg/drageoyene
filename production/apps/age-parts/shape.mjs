import { Vector3 } from 'three'

const ease = (v) => {
  const t = Math.min(1, Math.max(0, v))
  return t * t * (3 - 2 * t)
}

// Smoothly extend the existing ivory. Fade the warp before the scalp and
// cheek frills. The root, skinning, UVs and the original tip stay connected.
export function hornOffset(fit, point, kind) {
  const [center, direction, radius, run] = fit.horn
  const axis = new Vector3(...direction).normalize()
  const side = Math.sign(point.z)
  const delta = new Vector3(point.x, point.y, Math.abs(point.z)).sub(new Vector3(...center))
  const t = delta.dot(axis)
  const radial = delta.addScaledVector(axis, -t).length()
  const reach =
    ease((t + 0.84 * radius) / (run + 0.84 * radius)) *
    (1 - ease(((radial - Math.max(t, 0) * 0.79) / radius - 1.32) / 0.76))
  if (!reach) return null
  const length = reach * run
  if (kind === 'arch') return new Vector3(-0.662, -0.216 + 0.581 * reach, 0.208 * side).multiplyScalar(length)
  if (kind === 'spire') return new Vector3(-0.093, 0.685, 0.147 * side).multiplyScalar(length)
  return null
}

export function fields(mesh, fit) {
  const { position: p, skinIndex: j, skinWeight: w } = mesh.geometry.attributes
  const joints = mesh.skeleton.bones
  const names = new Array(p.count)
  const displacements = []
  function map(i, part, effects) {
    names[i] = part
    displacements.push({ i, part, effects })
  }
  const [wrist, end, lower] = fit.wing
  const span = wrist - end
  for (let i = 0; i < p.count; i++) {
    const point = new Vector3().fromBufferAttribute(p, i)
    const { x, y, z } = point
    let wing = 0,
      front = 0,
      back = 0,
      head = 0,
      tail = 0
    for (let k = 0; k < 4; k++) {
      const bone = joints[j.getComponent(i, k)].name
      const weight = w.getComponent(i, k)
      if (bone === 'head') head += weight
      if (bone.startsWith('wing')) wing += weight
      if (bone.startsWith('hand')) front += weight
      if (bone.startsWith('toes')) back += weight
      if (bone === 'tail5') tail += weight
    }
    if (head > 0.95) {
      const arch = hornOffset(fit, point, 'arch')
      if (arch) map(i, 'horn', { arch, spire: hornOffset(fit, point, 'spire') })
      else {
        const [mx, my, , s] = fit.mane
        if (x < mx + 0.26 * s && y > my - 0.62 * s) names[i] = 'mane'
      }
    }
    if (wing > 0 && x < wrist) {
      const along = ease((wrist - x) / span)
      const a = along * wing * span
      const drop = Math.max(-0.4, Math.min(1, (y - lower) / span))
      map(i, 'wing', {
        sickle: new Vector3(-0.256 * a, (0.161 - 0.064 * drop) * a, 0.09 * a * Math.sign(z)),
        fan: new Vector3(-0.043 * a, (0.28 * drop - 0.152) * a, 0.217 * a * Math.sign(z)),
      })
    }
    if (front + back > 0 && y < fit.foot[0]) {
      const [base, wide, length] = fit.foot[front > back ? 1 : 2]
      const a = ease((x - base) / length) * ease((fit.foot[0] - y) / (fit.foot[0] * 0.65)) * (front + back)
      if (a > 0)
        map(i, 'foot', {
          broad: new Vector3(
            0.062 * a * length,
            0.21 * y * a,
            0.35 * a * (Math.abs(z) - wide) * Math.sign(z),
          ),
          talon: new Vector3(
            0.27 * a * length,
            -0.12 * y * a,
            0.06 * a * (Math.abs(z) - wide) * Math.sign(z),
          ),
        })
    }
    if (tail > 0.1) {
      names[i] = 'tip'
      if (fit.flame) {
        const [base, low, len] = fit.flame
        const a = ease((y - low) / len) * tail
        map(i, 'tip', {
          leaf: new Vector3(-(x - base) * 0.39 * a, len * 0.137 * a, 0.236 * z * a),
          fork: new Vector3((x - base) * 0.4 * a, -len * 0.106 * a, -0.081 * z * a),
        })
      }
    }
    if (!names[i] && fit.ridge.some(([rx, ry, s]) => Math.hypot(x - rx, y - ry, z) < s * 0.61))
      names[i] = 'ridge'
  }
  // Cache the normal changes once for the two sets of mutually disjoint
  // deformations. While editing, add only these deltas to the controller's
  // current normals. No normal work touches the expression or body areas.
  const temp = mesh.geometry.clone()
  temp.computeVertexNormals()
  const { position, normal } = temp.attributes
  const baseline = normal.array.slice()
  for (let k = 0; k < 2; k++) {
    position.array.set(p.array)
    for (const { i, effects } of displacements) {
      const d = Object.values(effects)[k]
      position.setXYZ(i, p.getX(i) + d.x, p.getY(i) + d.y, p.getZ(i) + d.z)
    }
    temp.computeVertexNormals()
    for (const entry of displacements) {
      const { i, effects } = entry
      const key = Object.keys(effects)[k]
      entry.normals ??= {}
      entry.normals[key] = new Vector3()
        .fromBufferAttribute(normal, i)
        .sub(new Vector3().fromArray(baseline, i * 3))
    }
  }
  temp.dispose()
  return { names, displacements }
}

// The stage restores position and normal before each pass. Leave the
// controller, index, bind pose and UV seams intact.
export function sculpt(geometry, displacements, values) {
  const { position: p, normal: n } = geometry.attributes
  const v = new Vector3()
  for (const { i, part, effects, normals } of displacements) {
    const key = values[part]
    const d = effects[key]
    if (!d) continue
    p.setXYZ(i, p.getX(i) + d.x, p.getY(i) + d.y, p.getZ(i) + d.z)
    v.fromBufferAttribute(n, i)
      .add(normals[key])
      .normalize()
      .toArray(n.array, i * 3)
  }
}
