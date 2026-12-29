import { Vector3 } from 'three'
import { basis, feet, form } from '../classic-feet/forms.mjs'
import { sculpt as legacyWing, wingIds } from '../classic-wings/index.mjs'
import { wings } from '../classic-wings-v2/index.mjs'
import { shape } from '../classic-wings-v2/profiles.mjs'

export { feet, wings }

const smooth = (x) => {
  const t = Math.min(1, Math.max(0, x))
  return t * t * (3 - 2 * t)
}

// Evaluate the authored profile in the adult's rest frame, then convert
// only the change back into the local wing or pad frame. Never move the
// shoulder, ankle or sole. Classic is the original profile with a small
// positive length/width or size adjustment to distinguish it from bare.
function panel(fit, point) {
  const [wrist, end, low] = fit.wing
  const sx = (wrist - end) / 2.178
  const sy = (fit.top - low) / 1.685
  const x = (point.x - end) / sx - 1.148
  const y = (point.y - low) / sy + 1.709
  const z = point.z
  return (id) => {
    const [a, height, c] = (wingIds.includes(id) ? legacyWing : shape)(id, x, y, z)
    // A very narrow hem feature can hit a single vertex on a younger
    // membrane. Integrate its height across the shorter panels to avoid
    // leaving a spike. No refinement is needed on the adult.
    let b = height
    if (!fit.flame && (id === 'veil' || id === 'plume')) {
      const step = id === 'veil' ? 0.156 : 0.077
      const sample = (d) => shape(id, x + d * step, y, z)[1]
      const filtered = (sample(-2) + sample(2) + 2 * (sample(-1) + sample(1)) + 3 * height) / 9
      b += (filtered - height) * smooth((2.6 - y) / 0.65)
    }
    const length = id === 'classic' ? 0.22 * smooth((0.6 - x) / 1.76) : 0
    const width = id === 'classic' ? 0.11 * (b - 2.5) * smooth((0.6 - x) / 0.94) : 0
    return new Vector3((a - x - length) * sx, (b - y + width) * sy, (c - z) * sx)
  }
}

const pads = new Map(feet.map(({ id }) => [id, form({ id, size: id === 'classic' ? 0.85 : 0, claw: 0 })]))
function paw(fit, point, front) {
  const [base, middle, length] = fit.foot[front ? 1 : 2]
  const sx = length / (front ? 0.818 : 0.632)
  const sy = fit.foot[0] / 0.52
  const sz = fit.width[front ? 0 : 1]
  const x = (front ? 1.76 : -0.79) + (point.x - base) / sx
  const y = point.y / sy
  const z = Math.sign(point.z) * (1.06 + (Math.abs(point.z) - middle) / sz)
  const local = basis(x, y, z)
  const fade = smooth((0.52 - y) / 0.23)
  return (id) => {
    const [a, b, c] = pads.get(id)(local)
    return new Vector3((a - x) * sx, (b - y) * sy, (c - z) * sz).multiplyScalar(fade)
  }
}

// Retract the baked ivory into its collar when a full pair is fitted.
// Use a smooth conical mask in the head frame so the ears and crown stay
// in place. This offset is shared by all twelve library pairs.
function seat(fit, p) {
  const [center, direction, radius] = fit.horn
  const side = Math.sign(p.z)
  const axis = new Vector3(...direction).normalize()
  axis.z *= side
  const local = p.clone().sub(new Vector3(center[0], center[1], side * center[2]))
  const reach = axis.dot(local)
  const radial = local.addScaledVector(axis, -reach)
  const amount = Math.max(0, reach + radius * 1.13)
  const mask = 1 - smooth(((radial.length() - 0.7 * Math.max(0, reach)) / radius - 1.1) / 0.78)
  if (!mask || !amount) return
  const delta = axis
    .multiplyScalar(-0.86 * amount)
    .addScaledVector(radial, -0.56 * smooth(amount / (radius * 1.6)))
    .multiplyScalar(mask)
  return () => delta.clone()
}

// Check the signed area of every affected triangle. On a tiny folded
// corner adjust only the component along the gradient of that area.
// Seam copies receive exactly the same correction. All work is per
// choice, cached at first use, never per animation frame.
function safeOffsets(triangles, candidates, strength = 1) {
  const a = new Vector3(),
    b = new Vector3(),
    c = new Vector3(),
    n = new Vector3()
  for (const v of candidates) v.now.copy(v.rest).addScaledVector(v.delta, strength)
  for (let turn = 0; turn < 32; turn++) {
    let changed = 0
    for (const [i, j, k, normal, area] of triangles) {
      a.subVectors(j.now, i.now)
      b.subVectors(k.now, i.now)
      const signed = n.crossVectors(a, b).dot(normal)
      if (signed >= 0.02 * area) continue
      c.crossVectors(normal, a)
      b.crossVectors(b, normal)
      a.addVectors(b, c).negate()
      const scale =
        (0.12 * area - signed) /
        ((i.delta ? a.lengthSq() : 0) + (j.delta ? b.lengthSq() : 0) + (k.delta ? c.lengthSq() : 0))
      if (!Number.isFinite(scale)) continue
      if (i.delta) i.now.addScaledVector(a, scale)
      if (j.delta) j.now.addScaledVector(b, scale)
      if (k.delta) k.now.addScaledVector(c, scale)
      changed++
    }
    if (!changed) return
  }
  if (strength < 0.05) throw new RangeError('Unsafe Classic age profile')
  safeOffsets(triangles, candidates, strength * 0.8)
}

export function bodyProfiles(mesh, fit, names) {
  const { position: p, skinIndex, skinWeight } = mesh.geometry.attributes
  const bones = mesh.skeleton.bones
  const vertices = new Map()
  const perIndex = Array.from({ length: p.count }, (_, i) => {
    const rest = new Vector3().fromBufferAttribute(p, i)
    const key = rest.toArray().join()
    let v = vertices.get(key)
    if (!v) {
      v = { rest, now: rest.clone(), ids: [] }
      vertices.set(key, v)
    }
    v.ids.push(i)
    let wing = 0,
      hand = 0,
      toes = 0,
      head = 0
    for (let k = 0; k < 4; k++) {
      const name = bones[skinIndex.getComponent(i, k)].name
      const w = skinWeight.getComponent(i, k)
      if (name === 'head') head += w
      if (name.startsWith('wing')) wing += w
      if (name.startsWith('hand')) hand += w
      if (name.startsWith('toes')) toes += w
    }
    if (wing > 0 && rest.x < fit.wing[0]) {
      v.slot = 'wing'
      v.offset = panel(fit, rest)
      v.weight = wing * smooth((fit.wing[0] - rest.x) / (0.21 * (fit.wing[0] - fit.wing[1])))
    } else if (hand + toes > 0 && rest.y < fit.foot[0]) {
      v.slot = 'foot'
      v.offset = paw(fit, rest, hand >= toes)
      v.weight = hand + toes
    } else if (head > 0.95) {
      const offset = seat(fit, rest)
      if (offset) {
        v.slot = 'horn'
        v.offset = offset
        v.weight = 1
      }
    }
    return v
  })
  const cache = new Map()
  const index = mesh.geometry.index.array
  const stock = mesh.geometry.clone()
  stock.computeVertexNormals()
  const origin = stock.attributes.normal.array.slice()
  const fields = {}
  for (const slot of ['wing', 'foot', 'horn']) {
    const group = Array.from(vertices.values()).filter((v) => v.slot === slot)
    for (const v of group) for (const i of v.ids) names[i] = slot
    const triangles = []
    for (let t = 0; t < index.length; t += 3) {
      const i = perIndex[index[t]],
        j = perIndex[index[t + 1]],
        k = perIndex[index[t + 2]]
      if (![i, j, k].some((v) => v.slot === slot)) continue
      const normal = new Vector3().subVectors(j.rest, i.rest).cross(new Vector3().subVectors(k.rest, i.rest))
      const area = normal.length()
      if (area > 0) triangles.push([i, j, k, normal.normalize(), area])
    }
    fields[slot] = (id) => {
      for (const v of group) v.delta = v.offset(id).multiplyScalar(v.weight)
      safeOffsets(triangles, group)
      const changes = []
      const temp = stock.attributes
      for (const v of group) {
        const delta = v.now.clone().sub(v.rest)
        for (const i of v.ids) {
          temp.position.setXYZ(i, v.now.x, v.now.y, v.now.z)
          changes.push({ i, delta })
        }
      }
      stock.computeVertexNormals()
      for (const d of changes) {
        d.light = new Vector3()
          .fromBufferAttribute(temp.normal, d.i)
          .sub(new Vector3().fromArray(origin, d.i * 3))
      }
      return changes
    }
  }
  const v = new Vector3()
  return {
    apply(values) {
      const { position, normal } = mesh.geometry.attributes
      for (const slot of ['foot', 'wing', 'horn']) {
        const key = values[slot]
        if (!key?.startsWith('lib-')) continue
        const label = slot === 'horn' ? 'collar' : slot + key
        if (!cache.has(label)) cache.set(label, fields[slot](key.slice(4)))
        for (const { i, delta, light } of cache.get(label)) {
          v.fromBufferAttribute(position, i)
            .add(delta)
            .toArray(position.array, i * 3)
          v.fromBufferAttribute(normal, i)
            .add(light)
            .normalize()
            .toArray(normal.array, i * 3)
        }
      }
    },
    dispose() {
      cache.clear()
      stock.dispose()
    },
  }
}
