// Classic facial fit. Coordinates in each authenticated GLB's own bind space.
// Keep the expression morphs and hinge animation intact. Only the foundation
// under them changes. Do not reuse these measurements on another export.
import { register } from '../dragon-creator-ui/features.mjs'

const adult = {
  eye: [2.54, 3.49, 0.375],
  radius: [0.48, 0.35, 0.42],
  // hinge X, nose X, floor Y, lip Y, bridge Y, tip travel
  muzzle: [2.345, 3, 2.64, 3.09, 3.4, 0.128],
}
const fits = new Map([
  [
    'baby',
    {
      sha256: 'b9ee9d84ef1768ae20e58808b0a968f152ca648c0e1487db64803f06b45d286b',
      eye: [0.704, 1.29, 0.25],
      radius: [0.31, 0.253, 0.28],
      // The baby's front legs are just below the chin. Fade to zero over the shoulders.
      shoulder: 1.733,
      muzzle: [0.554, 1, 0.715, 1.045, 1.245, 0.058],
    },
  ],
  [
    'young',
    {
      sha256: '3becaf835444a99e484eaca48a2dae999eea964a87616174521a370b7e19041d',
      eye: [1.515, 2.144, 0.2],
      radius: [0.253, 0.192, 0.24],
      muzzle: [1.409, 1.75, 1.64, 1.927, 2.125, 0.065],
    },
  ],
  ['adult', { ...adult, sha256: 'd0807eed550cffe193ff8f6300f6dd91f99b4ba42a6e0de434c359fc00290c26' }],
  ['adult-parts', { ...adult, sha256: 'f5fd67eb27a7e27f7aadfd562f8e6681d5a55a66c44f047d972ea47b3d2051dd' }],
])
const supports = (p) => fits.has(p?.id) && fits.get(p.id).sha256 === p.sha256
const control = (id, name, low, high) => ({
  id,
  name,
  category: 'head',
  low,
  high,
  type: 'range',
  min: -1,
  max: 1,
  neutral: 0,
})
export const controls = [
  control('snout', 'Snutelengde', 'Kort', 'Lang'),
  control('jaw', 'Kjevebredde', 'Smal', 'Bred'),
  control('eyes', 'Øyestørrelse', 'Små', 'Store'),
]

function ease(t) {
  if (t <= 0) return 0
  if (t >= 1) return 1
  return t * t * (3 - 2 * t)
}

// A continuous field across material and UV seams. Carry upper and lower
// lips forward together. Shape the painted eye and its rim as a unit.
function field(f, x, y, z) {
  const [cx, cy, cz] = f.eye,
    [rx, ry, rz] = f.radius
  const [hinge, tip, floor, lip, bridge, travel] = f.muzzle
  const front = (x - hinge) / (tip - hinge)
  const chin = f.shoulder ? ease((x + 1.5 * y - 0.75 * Math.abs(z) - f.shoulder) / 0.135) : 1
  const low = chin * ease((y - floor) / (0.28 * (lip - floor)))
  const snout = travel * ease(front) * low * ease((bridge - y) / (bridge - lip))
  const width = f.shoulder ? 0.155 * ease((front - 0.04) / 0.67) : 0.19 * ease((front + 0.18) / 0.68)
  const jaw = width * z * low * ease(((bridge - y) / (bridge - lip)) * 0.87)
  const dx = x - cx,
    dy = y - cy,
    dz = Math.abs(z) - cz
  const r2 = (dx / rx) ** 2 + (dy / ry) ** 2 + (dz / rz) ** 2
  const iris = 0.225 * ease((1 - r2) / 0.84) * ease((Math.abs(z) / cz - 0.47) / 0.55)
  return [snout, jaw, iris * dx, iris * dy, iris * dz * Math.sign(z)]
}

// Measure two surface directions once per point. Their cross product after
// an edit transforms the artist's normal without resmoothing the whole mesh.
const vertex = (d, s, j, e, v) => v.set(s * d[0] + e * d[2], e * d[3], j * d[1] + e * d[4])
function tangent(f, x, y, z, d, t) {
  const dt = 0.0001
  const shifted = field(f, x + t.x * dt, y + t.y * dt, z + t.z * dt)
  return shifted.map((value, i) => (value - d[i]) / dt)
}
export function attachFace({ mesh, profile, THREE: T }) {
  if (!supports(profile)) throw new Error('Unknown facial fit')
  const fit = fits.get(profile.id)
  const { position, normal } = mesh.geometry.attributes
  const count = profile.id === 'adult-parts' ? 8050 : position.count
  const rows = [],
    hits = new Map()
  const n = new T.Vector3(),
    a = n.clone(),
    b = n.clone(),
    v = n.clone()
  for (let i = 0; i < count; i++) {
    const x = position.getX(i),
      y = position.getY(i),
      z = position.getZ(i)
    if (x < fit.eye[0] - fit.radius[0] || y < fit.muzzle[2]) continue
    const d = field(fit, x, y, z)
    if (!d.some(Boolean)) continue
    n.fromBufferAttribute(normal, i).normalize()
    const u = new T.Vector3()
    if (Math.abs(n.y) < 0.95) u.set(n.z, 0, -n.x)
    else u.set(0, -n.z, n.y)
    u.normalize()
    const w = new T.Vector3().crossVectors(n, u)
    rows.push({ i, d, u, w, du: tangent(fit, x, y, z, d, u), dw: tangent(fit, x, y, z, d, w) })
    hits.set(i, y > fit.muzzle[4] ? 'eyes' : y < fit.muzzle[3] ? 'jaw' : 'snout')
  }
  const mouth = mesh.skeleton.bones.find((b) => b.name === 'socketmouth')
  if (!rows.length || mouth?.parent?.name !== 'head') throw new Error('Missing facial landmarks')
  const parent = mesh.skeleton.bones.indexOf(mouth.parent)
  const toLocal = mesh.skeleton.boneInverses[parent].clone().multiply(mesh.bindMatrix)
  const direction = new T.Vector3(1, 0, 0).applyMatrix3(new T.Matrix3().setFromMatrix4(toLocal))
  const socket = mouth.position.clone().applyMatrix4(toLocal.clone().invert())
  const travel = field(fit, socket.x, socket.y, socket.z)[0]
  const previous = mouth.position.clone()
  let shift = 0,
    shifted = false
  function beforePose() {
    if (shifted) mouth.position.copy(previous)
    shifted = false
  }
  return {
    controlAt: (i) => hits.get(i) ?? null,
    apply({ snout, jaw, eyes }) {
      if (![snout, jaw, eyes].every((value) => Number.isFinite(value) && Math.abs(value) <= 1))
        throw new RangeError('Face control out of range')
      shift = snout * travel
      const { position: p, normal: q } = mesh.geometry.attributes
      // The stage restores both attributes before each apply, even after a
      // swap. Reuse the current buffers, never replace the geometry.
      if (snout || jaw || eyes) {
        for (const { i, d, u, w, du, dw } of rows) {
          vertex(d, snout, jaw, eyes, v)
          if (!v.lengthSq()) continue
          p.setXYZ(i, p.getX(i) + v.x, p.getY(i) + v.y, p.getZ(i) + v.z)
          vertex(du, snout, jaw, eyes, a).add(u)
          vertex(dw, snout, jaw, eyes, b).add(w)
          n.crossVectors(a, b).normalize()
          q.setXYZ(i, n.x, n.y, n.z)
        }
        p.needsUpdate = q.needsUpdate = true
      }
      mesh.boundingBox = mesh.boundingSphere = null
    },
    beforePose,
    afterPose() {
      // Ground clips animate the mouth socket. Flight clips leave it alone.
      // Apply the offset once, after the mixer, and remove it before sampling.
      beforePose()
      if (!shift) return
      previous.copy(mouth.position)
      mouth.position.addScaledVector(direction, shift)
      shifted = true
    },
    dispose: beforePose,
  }
}

export function installFace() {
  return register({
    id: 'face',
    name: 'Ansikt',
    version: 1,
    supports,
    features: controls,
    attach: attachFace,
  })
}
