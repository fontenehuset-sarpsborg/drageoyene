// The same C, C and D lip calibration and hold times as the Havbris preview.
// Coordinates relative to bind-pose height, +X towards the muzzle.
import * as T from 'three'

const ease = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
const infantTeeth = (i) =>
  (i >= 3477 && i <= 3521) ||
  (i >= 9325 && i <= 9344) ||
  (i >= 9398 && i <= 9422) ||
  (i >= 12368 && i <= 12383) ||
  (i >= 12421 && i <= 12426) ||
  (i >= 13452 && i <= 13475) ||
  (i >= 14745 && i <= 14764)
function shape(age) {
  const baby = age === 'Baby',
    adult = age === 'Adult'
  const line = baby
    ? (x) => 0.5756 + 0.031 * (Math.max(0, 0.461 - x) / 0.063) ** 1.76
    : (x) => 0.7223 + 0.034 * (Math.max(0, 0.472 - x) / 0.079) ** 1.55
  const weight = baby
    ? (x, z) => ease(0.366, 0.452, x) * ease(0.141, 0.094, Math.abs(z))
    : (x, z) => ease(0.385, 0.458, x) * ease(0.096, 0.069, Math.abs(z))
  return { baby, adult, line, weight, maxAngle: baby ? 0.33 : adult ? 0.536 : 0.57 }
}

// The two younger models have welded lips. Split the crossing faces, preserving
// their UV seams, normals and every original index used by the body controls.
function split(src, h, head, jaw, { baby, line, weight }) {
  const g = src.clone(),
    a = g.attributes,
    n = a.position.count
  const dist = new Float64Array(n),
    inJaw = new Uint8Array(n)
  const indices = src.index.array,
    next = [],
    extra = [],
    pairs = new Map()
  const asleep = [],
    shared = [],
    remap = new Uint32Array(n)
  // Keep the source faces and weights untouched when not biting. A contiguous
  // slice of one index buffer selects [rest + shared] or [shared + animated].
  // Duplicate only lip vertices which require a different bone assignment.
  const px = (i) => a.position.getX(i) / h,
    py = (i) => a.position.getY(i) / h,
    pz = (i) => a.position.getZ(i) / h
  const start = baby ? 0.361 : 0.379
  function setWeights(i, w) {
    const f = Math.round(w * 255) / 255
    a.skinIndex.setXYZW(i, head, jaw, 0, 0)
    a.skinWeight.setXYZW(i, 1 - f, f, 0, 0)
  }
  for (let i = 0; i < n; i++) {
    const x = px(i),
      y = py(i),
      z = Math.abs(pz(i))
    if (x < start - 0.045 || z > (baby ? 0.194 : 0.131) || y < (baby ? 0.44 : 0.625)) continue
    let d = y - line(x)
    // Baby's two isolated milk teeth and Young's small upper canines stay up.
    if (baby ? infantTeeth(i) : x > 0.434 && x < 0.448 && z > 0.041 && z < 0.055 && y > 0.717 && y < 0.738)
      d = Math.max(0.0005, d)
    dist[i] = d
    if (x < start || y > line(x) + 0.025) continue
    inJaw[i] = 1
    remap[i] = n + extra.length
    extra.push([i, i, 0, d < 0])
  }
  function cut(i, j, low) {
    if (i > j) [i, j] = [j, i]
    const k = 2 * (i * n + j) + Number(low)
    if (pairs.has(k)) return pairs.get(k)
    const t = dist[i] / (dist[i] - dist[j]),
      idx = n + extra.length
    extra.push([i, j, t, low])
    pairs.set(k, idx)
    return idx
  }
  for (let k = 0; k < indices.length; k += 3) {
    const i = indices[k],
      j = indices[k + 1],
      l = indices[k + 2]
    if (!(inJaw[i] || inJaw[j] || inJaw[l])) {
      shared.push(i, j, l)
      continue
    }
    asleep.push(i, j, l)
    if (Math.min(dist[i], dist[j], dist[l]) >= 0 || Math.max(dist[i], dist[j], dist[l]) <= 0) {
      next.push(remap[i] || i, remap[j] || j, remap[l] || l)
      continue
    }
    const face = [i, j, l]
    for (const low of [false, true]) {
      const poly = []
      for (let e = 0; e < 3; e++) {
        const p = face[e],
          q = face[(e + 1) % 3],
          below = dist[p] < 0
        if (below === low) poly.push(remap[p] || p)
        if (below !== dist[q] < 0) poly.push(cut(p, q, low))
      }
      for (let m = 2; m < poly.length; m++) next.push(poly[0], poly[m - 1], poly[m])
    }
  }
  for (const [key, attr] of Object.entries(a)) {
    const arr = new attr.array.constructor((n + extra.length) * attr.itemSize)
    arr.set(attr.array)
    if (key !== 'skinWeight' && key !== 'skinIndex')
      extra.forEach(([i, j, t], s) => {
        for (let c = 0; c < attr.itemSize; c++)
          arr[(n + s) * attr.itemSize + c] =
            attr.array[i * attr.itemSize + c] * (1 - t) + attr.array[j * attr.itemSize + c] * t
      })
    g.setAttribute(key, new T.BufferAttribute(arr, attr.itemSize, attr.normalized))
  }
  extra.forEach(([, , , low], s) => {
    setWeights(n + s, low ? weight(px(n + s), pz(n + s)) : 0)
  })
  g.setIndex(asleep.concat(shared, next))
  g.setDrawRange(0, indices.length)
  return { geometry: g, start: asleep.length, count: shared.length + next.length }
}

// A single skinned lining for palate, throat, gums, tongue and small teeth.
function lining(body, h, head, jaw, { baby, adult, weight }) {
  const positions = [],
    ids = [],
    sw = [],
    colors = [],
    indices = []
  function vertex(x, y, z, w, c) {
    const i = positions.length / 3
    positions.push(x * h, y * h, z * h)
    ids.push(head, jaw, 0, 0)
    sw.push(1 - w, w, 0, 0)
    const color = new T.Color(c)
    colors.push(color.r, color.g, color.b)
    return i
  }
  function surface(rows, cols, fn) {
    const first = positions.length / 3
    for (let i = 0; i <= rows; i++)
      for (let j = 0; j <= cols; j++) {
        fn(i / rows, j / cols, i, j)
        const k = first + i * (cols + 1) + j
        if (i && j) indices.push(k - cols - 2, k - cols - 1, k, k - cols - 2, k, k - 1)
      }
  }
  const ribs = baby
    ? [
        [0.37, 0.604, 0.094],
        [0.393, 0.61, 0.154],
        [0.404, 0.601, 0.149],
        [0.412, 0.597, 0.133],
        [0.417, 0.594, 0.12],
        [0.425, 0.589, 0.092],
        [0.437, 0.583, 0.072],
        [0.449, 0.578, 0.048],
        [0.456, 0.576, 0.026],
        [0.46, 0.575, 0],
      ]
    : adult
      ? [
          [0.399, 0.713, 0.06, 0],
          [0.425, 0.72, 0.077, 0.08],
          [0.45, 0.72, 0.079, 0.2],
          [0.459, 0.713, 0.069, 0.37],
          [0.473, 0.705, 0.06, 0.9],
          [0.486, 0.7, 0.051, 1],
          [0.497, 0.696, 0.04, 1],
          [0.506, 0.693, 0.026, 1],
          [0.512, 0.691, 0.012, 1],
          [0.514, 0.69, 0, 1],
        ]
      : [
          [0.372, 0.756, 0.064],
          [0.387, 0.759, 0.088],
          [0.397, 0.754, 0.082],
          [0.407, 0.747, 0.067],
          [0.414, 0.744, 0.059],
          [0.425, 0.738, 0.052],
          [0.438, 0.731, 0.045],
          [0.451, 0.727, 0.036],
          [0.463, 0.723, 0.022],
          [0.469, 0.722, 0.012],
          [0.472, 0.722, 0],
        ]
  const blend = (x, z, w) => (adult ? w : weight(x, z))
  // The tongue rises from the floor of the mouth with the same vertex
  // weights as the lower lip. Its tip rolls directly into the gums.
  const burgundy = new T.Color(0x41121b),
    rose = new T.Color(0xaf424d)
  for (const lower of [false, true]) {
    const steps = lower ? 2 : 1
    surface((ribs.length - 1) * steps, 20, (t, f, i) => {
      const a = Math.floor(i / steps),
        b = Math.min(a + 1, ribs.length - 1),
        s = i / steps - a
      const sample = (k) => ribs[a][k] * (1 - s) + ribs[b][k] * s
      const x = sample(0),
        y = sample(1),
        r = sample(2),
        w = sample(3),
        z = r * (2 * f - 1)
      const edge = 1 - Math.abs(2 * f - 1)
      const pad = (lower ? 1 : -1) * (0.0005 + ease(0, 0.55, edge) * (baby ? 0.004 : 0.0025))
      if (!lower) {
        vertex(x, y + pad, z, 0, edge < 0.1 ? 0x582430 : 0x341224)
        return
      }
      const width = baby ? 0.058 : adult ? 0.035 : 0.029
      const u = (x - (baby ? 0.399 : adult ? 0.447 : 0.4)) / (baby ? 0.057 : adult ? 0.063 : 0.068)
      const v = z / width
      const radius = Math.sqrt(v * v + ((u - 0.68) / 0.345) ** 2)
      const rim = ease(1.14, 0.8, radius) * ease(0.01, 0.3, edge)
      const tip = ease(0.28, 0.73, u) * ease(1.11, 0.91, u)
      const raised = rim * (1 - 0.35 * radius ** 2)
      const groove = Math.exp(-v * v * 20) * Math.sin(Math.PI * ease(0.25, 0.98, u))
      const lift = raised * ((baby ? 0.008 : 0.006) - 0.0018 * groove)
      const color = burgundy.clone().lerp(rose, rim * (0.25 + 0.73 * tip - 0.22 * groove))
      vertex(x, y + pad + lift, z, blend(x, z, w), color)
    })
  }
  const k = adult ? 0.455 : baby ? 0.408 : 0.407,
    span = adult ? 0.067 : baby ? 0.093 : 0.064,
    high = adult ? 0.714 : baby ? 0.601 : 0.748
  surface(8, 16, (s, t) => {
    const z = span * (2 * t - 1),
      x = k - 0.006 * (1 - (2 * t - 1) ** 2) * Math.sin(Math.PI * s)
    vertex(x, high + 0.006 - 0.012 * s, z, blend(x, z, 0.35) * s, s < 0.7 ? 0x38101e : 0x541a2d)
  })
  for (const sign of [-1, 1]) {
    const teeth = baby
      ? [[0.448, 0.581, 0.036, 0.008, 0.017]]
      : adult
        ? []
        : [
            [0.418, 0.746, 0.05, 0.005, 0.011],
            [0.442, 0.737, 0.038, 0.006, 0.016],
            [0.46, 0.728, 0.021, 0.005, 0.012],
          ]
    for (const [x, y, z, r, len] of teeth)
      surface(5, 8, (t, f) => {
        const radius = r * (1 - t ** 1.6),
          a = 2 * Math.PI * f
        vertex(
          x + Math.cos(a) * radius - 0.003 * t * t,
          y - len * t,
          sign * z + Math.sin(a) * radius,
          0,
          t > 0.3 ? 0xffedbe : 0xe5b386,
        )
      })
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  g.setAttribute('skinWeight', new T.Float32BufferAttribute(sw, 4))
  g.setAttribute('skinIndex', new T.Uint16BufferAttribute(ids, 4))
  g.setIndex(indices)
  g.computeVertexNormals()
  const m = new T.MeshStandardMaterial({ roughness: 0.87, vertexColors: true, side: T.DoubleSide })
  const mesh = new T.SkinnedMesh(g, m)
  mesh.name = 'WyvernBite'
  mesh.frustumCulled = false
  mesh.visible = false
  mesh.bind(body.skeleton, body.bindMatrix)
  body.add(mesh)
  return mesh
}

// Adult has a second, slower bite encoded into the body and accessory
// morphs. Cancel its local displacement and synchronize with the hinge.
// The accessory morphs also drive the wings: never retime those globally.
function syncLip(mesh, h, isBody) {
  const g = mesh.geometry,
    attr = g.attributes.position,
    morph = g.morphAttributes.position
  const channels = isBody ? [6] : [2, 3, 4, 5]
  const rest = isBody ? [0.0037] : [0.2824, 0.249, 0.1342, 0.4869]
  const peak = isBody ? [0.999] : [0.9947, 0.9971, 0.082, 0.493]
  const ids = [],
    base = [],
    delta = []
  for (let i = 0; i < attr.count; i++) {
    if (attr.getX(i) < 0.39 * h || attr.getY(i) < 0.625 * h || Math.abs(attr.getZ(i)) > 0.11 * h) continue
    if (!channels.some((k) => Math.abs(morph[k].getY(i)) > 0.002)) continue
    ids.push(i)
    base.push(attr.getX(i), attr.getY(i), attr.getZ(i))
    for (const k of channels) delta.push(morph[k].getX(i), morph[k].getY(i), morph[k].getZ(i))
  }
  const coeff = new Float64Array(channels.length)
  return (open, reset) => {
    for (let j = 0; j < coeff.length; j++)
      coeff[j] = reset ? 0 : rest[j] + (peak[j] - rest[j]) * open - mesh.morphTargetInfluences[channels[j]]
    for (let j = 0, k = 0; j < ids.length; j++) {
      let x = base[j * 3],
        y = base[j * 3 + 1],
        z = base[j * 3 + 2]
      for (let i = 0; i < coeff.length; i++) {
        x += delta[k++] * coeff[i]
        y += delta[k++] * coeff[i]
        z += delta[k++] * coeff[i]
      }
      attr.setXYZ(ids[j], x, y, z)
    }
    attr.needsUpdate = true
  }
}

export function attachJaw(scene, age) {
  const body = scene.getObjectByName('Wyvern'),
    src = body.geometry,
    profile = shape(age)
  const expected = { Baby: 14769, Young: 15508, Adult: 11475 }
  if (src.attributes.position.count !== expected[age]) throw Error('Wyvern bite: unsupported mesh for ' + age)
  const bones = body.skeleton.bones,
    head = bones.findIndex((b) => b.name === 'head'),
    jaw = bones.findIndex((b) => b.name === 'jaw')
  if (head < 0 || jaw < 0) throw Error('Wyvern bite: missing jaw rig')
  // GLTFLoader extends the bounding box by the largest morph displacement.
  const h = { Baby: 3.03347468, Young: 4.24913692, Adult: 5.68066406 }[age]
  const patch = profile.adult ? null : split(src, h, head, jaw, profile)
  const geometry = patch?.geometry ?? src
  body.geometry = geometry
  const mouth = lining(body, h, head, jaw, profile),
    hinge = bones[jaw],
    axis = new T.Vector3(0, 0, 1)
  const sync = profile.adult
    ? [syncLip(body, h, true), syncLip(scene.getObjectByName('Fitted'), h, false)]
    : []
  let active = false
  return {
    set(open, engaged) {
      if (!Number.isFinite(open) || open < 0 || open > 1) throw Error('Invalid jaw aperture')
      mouth.visible = open > 0.025
      if (patch) geometry.setDrawRange(open ? patch.start : 0, open ? patch.count : src.index.count)
      // AnimationMixer may put the old keyframed jaw back on the next frame,
      // including after the final sample of a cancelled bite. Drive it every tick.
      hinge.quaternion.setFromAxisAngle(axis, -profile.maxAngle * open)
      if (active || engaged) for (const update of sync) update(open, !engaged)
      active = engaged
      return { open, angle: (-hinge.rotation.z * 180) / Math.PI, lining: mouth.visible }
    },
    dispose() {
      if (active) {
        hinge.quaternion.identity()
        for (const reset of sync) reset(0, true)
      }
      if (body.geometry === geometry) body.geometry = src
      if (geometry !== src) geometry.dispose()
      mouth.removeFromParent()
      mouth.geometry.dispose()
      mouth.material.dispose()
    },
  }
}
