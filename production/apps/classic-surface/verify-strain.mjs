// Local CPU measurement, no rendering. Run in production with the private GLB:
// node apps/classic-surface/verify-strain.mjs /path/to/adult-parts.glb
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { AnimationMixer, LoopOnce, Vector3 } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { bindMantle, presets } from '../classic-mantle/index.mjs'
import { identify } from '../dragon-creator-model/index.mjs'
import { bakeDetail } from './detail.mjs'

assert(process.argv[2], 'Expected the Classic adult-parts GLB')
const bytes = readFileSync(process.argv[2])
const profile = await identify(bytes)
assert.equal(profile.id, 'adult-parts')
const { scene, animations } = await new GLTFLoader().parseAsync(Uint8Array.from(bytes).buffer, '')
const mesh = scene.getObjectByName('body'),
  mixer = new AnimationMixer(scene)
const ctrl = bindMantle(mesh, profile)
const neutral = { ...presets.balanced, flex: 0 }
const count = 8050 // body before attached parts in this verified profile
const forms = Object.keys(presets)
function rest(values) {
  ctrl.apply({ ...values, flex: 0 })
  return mesh.geometry.attributes.position.array.slice(0, 3 * count)
}
const ref = rest(neutral),
  calibrated = forms.map((k) => rest(presets[k]))
const changed = new Uint8Array(count),
  frames = [],
  v = new Vector3()
function snapshot() {
  const p = new Float32Array(3 * count)
  for (let i = 0; i < count; i++) mesh.getVertexPosition(i, v).toArray(p, 3 * i)
  return p
}
// Thirteen evenly spaced samples per clip plus contact and extreme poses.
const extra = {
  walk: [0.054, 0.375, 0.625],
  bite: [0.31, 0.46],
  takeoff: [0.16, 0.214],
  startle: [0.268, 0.286, 0.304],
  landing: [0.53, 0.66, 0.732],
}
for (const clip of animations) {
  const action = mixer.clipAction(clip).setLoop(LoopOnce, 1)
  action.clampWhenFinished = true
  action.reset().play()
  const times = new Set([...Array.from({ length: 13 }, (_, i) => i / 12), ...(extra[clip.name] || [])])
  for (const t of [...times].sort((a, b) => a - b)) {
    ctrl.beforePose()
    action.paused = false
    mixer.setTime(t * clip.duration)
    ctrl.afterPose()
    scene.updateMatrixWorld(true)
    mesh.skeleton.update()
    ctrl.apply(neutral)
    const baseline = snapshot()
    const samples = forms.map((name) => {
      ctrl.apply(presets[name])
      const pts = snapshot()
      for (let i = 0; i < count; i++) {
        const k = i * 3
        if (
          !changed[i] &&
          Math.hypot(pts[k] - baseline[k], pts[k + 1] - baseline[k + 1], pts[k + 2] - baseline[k + 2]) > 1e-5
        )
          changed[i] = 1
      }
      return pts
    })
    frames.push({ baseline, samples })
  }
  ctrl.beforePose()
  action.stop()
}
const ids = mesh.geometry.index.array,
  faces = []
for (let k = 0; k < ids.length; k += 3) {
  const a = ids[k],
    b = ids[k + 1],
    c = ids[k + 2]
  if (Math.max(a, b, c) < count && (changed[a] || changed[b] || changed[c])) faces.push([a, b, c])
}

assert.equal(frames.length, 156)
assert(faces.length > 0)

// Two tangent vectors define a triangle's 2x2 metric. Eigenvalues of the
// posed metric relative to the reference metric are squared principal stretches.
function metric(p, [a, b, c]) {
  const x = 3 * a,
    y = 3 * b,
    z = 3 * c
  const u = p[y] - p[x],
    v = p[y + 1] - p[x + 1],
    w = p[y + 2] - p[x + 2]
  const l = p[z] - p[x],
    m = p[z + 1] - p[x + 1],
    n = p[z + 2] - p[x + 2]
  const E = u * u + v * v + w * w,
    F = u * l + v * m + w * n,
    G = l * l + m * m + n * n
  const det = E * G - F * F
  assert(det > 0, 'Collapsed triangle')
  return { E, F, G, det }
}
function deviation(a, b) {
  const mid = (a.E * b.G + a.G * b.E - 2 * a.F * b.F) / (2 * a.det)
  const ratio = b.det / a.det
  const hi = Math.sqrt(mid + Math.sqrt(Math.max(0, mid * mid - ratio)))
  const lo = Math.sqrt(ratio) / hi
  return Math.max(hi - 1, 1 - lo)
}
// Every pose has the same weight. Keep neutral triangle areas fixed so the
// populations compared are identical. This is not a screen-pixel measurement.
const neutralMetric = faces.map((face) => metric(ref, face))
const weights = neutralMetric.map((m) => Math.sqrt(m.det))
// Three symmetric quadrature samples per face. Read linear coverage from
// channel B with bilinear filtering. Coverage is not final on-screen contrast.
function sampleCoverage(name) {
  ctrl.apply({ ...presets[name], flex: 0 })
  const { pixels, edge } = bakeDetail(mesh)
  const { uv } = mesh.geometry.attributes
  const blue = (x, y) =>
    pixels[4 * (Math.min(edge - 1, Math.max(0, y)) * edge + Math.min(edge - 1, Math.max(0, x))) + 2] / 255
  function sample(x, y) {
    const i = Math.floor(x),
      j = Math.floor(y),
      u = x - i,
      v = y - j
    return (
      (1 - v) * ((1 - u) * blue(i, j) + u * blue(i + 1, j)) +
      v * ((1 - u) * blue(i, j + 1) + u * blue(i + 1, j + 1))
    )
  }
  return faces.map((face) => {
    const u = face.map((i) => uv.getX(i) * edge - 0.5),
      v = face.map((i) => uv.getY(i) * edge - 0.5)
    const x = (u[0] + u[1] + u[2]) / 6,
      y = (v[0] + v[1] + v[2]) / 6
    return [0, 1, 2].reduce((total, k) => total + sample(x + 0.5 * u[k], y + 0.5 * v[k]), 0) / 3
  })
}
const sum = (values) => values.reduce((a, b) => a + b, 0)
function summarize(values, area = weights) {
  const total = sum(area) * frames.length
  assert(total > 0)

  const order = Uint32Array.from(values.keys()).sort((a, b) => values[a] - values[b])
  let cumulative = 0,
    p95,
    over = 0
  for (const i of order) {
    const w = area[i % faces.length]
    cumulative += w
    if (p95 === undefined && cumulative >= 0.95 * total) p95 = values[i]
    if (values[i] > 0.4) over += w
  }
  return [+(100 * p95).toFixed(2), +((100 * over) / total).toFixed(2)]
}
console.log('Poses', frames.length, 'affected triangles', faces.length)
console.log('Percent [area-weighted P95 of directional change, share above 40%]')
for (const [k, name] of forms.entries()) {
  const own = faces.map((face) => metric(calibrated[k], face))
  const common = new Float64Array(frames.length * faces.length),
    fitted = common.slice(),
    samePose = common.slice()
  let i = 0
  for (const frame of frames) {
    for (const [j, face] of faces.entries()) {
      const m = metric(frame.samples[k], face)
      common[i] = deviation(neutralMetric[j], m)
      fitted[i] = deviation(own[j], m)
      samePose[i] = deviation(metric(frame.baseline, face), m)
      i++
    }
  }
  const coverage = sampleCoverage(name)
  const detail = weights.map((area, j) => area * coverage[j])
  console.log(
    name,
    'neutral rest',
    summarize(common),
    'own rest',
    summarize(fitted),
    'neutral in same pose',
    summarize(samePose),
    'scale mask mean %',
    +((100 * sum(detail)) / sum(weights)).toFixed(2),
    'own rest under mask',
    summarize(fitted, detail),
  )
}
ctrl.dispose()
