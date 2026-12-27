// Node 20+, three r180. Pass a private Classic GLB path on the command line.
// CPU measurements of sampled animation poses, not a visual or GPU benchmark.
// --baseline checks sampling and diagnostics without loading the creator.
// --steps=N chooses the subdivisions per clip (includes both endpoints).
// --json prints machine-readable results. No files or services are written.

import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'

const [file, ...flags] = process.argv.slice(2)
assert(file, 'Usage: node integrity.mjs private.glb [--steps=8] [--json] [--baseline]')
const steps = Number(flags.find((f) => f.startsWith('--steps='))?.slice(8) ?? 8)
assert(Number.isInteger(steps) && steps >= 2 && steps <= 120)
const baseline = flags.includes('--baseline')
const bytes = readFileSync(file)
const sha256 = createHash('sha256').update(bytes).digest('hex')
assert.equal(bytes.toString('ascii', 0, 4), 'glTF')
const size = bytes.readUInt32LE(12)
const doc = JSON.parse(bytes.toString('utf8', 20, 20 + size))
assert(!doc.buffers.some((b) => b.uri), 'Expected embedded geometry')
// Avoid loading any images, network resources or GPU-specific materials in Node.
// The original geometry, bind matrices, morph targets and clips stay intact.
delete doc.images
delete doc.textures
delete doc.materials
for (const mesh of doc.meshes) for (const p of mesh.primitives) delete p.material
const plain = Buffer.from(JSON.stringify(doc))
assert(plain.length <= size)
bytes.fill(32, 20, 20 + size)
bytes.set(plain, 20)
const { scene, animations } = await new GLTFLoader().parseAsync(Uint8Array.from(bytes).buffer, '')
assert.equal(animations.length, 11)
const meshes = []
scene.traverse((m) => {
  if (m.isSkinnedMesh) meshes.push(m)
})
assert.equal(meshes.length, 1)
const [mesh] = meshes
const mixer = new T.AnimationMixer(scene)
const source = mesh.geometry.attributes.position
const count = source.count
const triangles = mesh.geometry.index.array.slice()
const original = Float64Array.from(source.array)
assert.equal(original.length, 3 * count)
const eps = 1e-5
const shared = [],
  indexByPosition = new Map(),
  ids = []
for (let i = 0; i < count; i++) {
  const k = original.subarray(3 * i, 3 * i + 3).join('/')
  if (!indexByPosition.has(k)) indexByPosition.set(k, i)
  const a = indexByPosition.get(k)
  ids.push(a)
  if (a !== i) shared.push(3 * a, 3 * i)
}
const keys = new Set(),
  edge = []
for (let i = 0; i < triangles.length; i++) {
  let a = ids[triangles[i]],
    b = ids[triangles[i % 3 === 2 ? i - 2 : i + 1]]
  if (a > b) [a, b] = [b, a]
  const key = a * count + b
  if (!keys.has(key) && a !== b) {
    edge.push(3 * a, 3 * b)
    keys.add(key)
  }
}
const edges = Uint32Array.from(edge),
  seams = Uint32Array.from(shared)
// Regression samples from forearm collapse at takeoff/landing and the wing
// joint stretched on startle. These occur between uniformly spaced frames.
const sample = {
  walk: [0.054],
  bite: [0.31, 0.46],
  takeoff: [0.16, 0.214],
  startle: [0.268, 0.286, 0.304],
  landing: [0.53, 0.66, 0.732],
}
const schedules = animations.map((clip) => ({
  clip,
  times: Array.from(
    new Set([...Array.from({ length: steps + 1 }, (_, i) => i / steps), ...(sample[clip.name] || [])]),
  ).sort((a, b) => a - b),
}))
const cases = [],
  values = (
    muscle = 0,
    chest = 0,
    wingSpan = 0,
    wingFold = 0,
    hornLength = 0,
    hornWidth = 0,
    ridgeHeight = 0,
    barbLength = 0,
    maneLength = 0,
  ) => ({ muscle, chest, wingSpan, wingFold, hornLength, hornWidth, ridgeHeight, barbLength, maneLength })
if (!baseline) {
  for (const s of [1, -1]) {
    const label = s > 0 ? '+' : '-'
    cases.push(
      [`body${label}`, values(s, s)],
      [`span${label}`, values(0, 0, s)],
      [`fold${label}`, values(0, 0, 0, s)],
      [`all${label}`, values(s, s, s, s, s, s, s, s, s)],
      [`mixed${label}`, values(s, -s, s, -s, -s, s, -s, s, -s)],
    )
  }
}
cases.push(['reset', values()])
const posePoint = new T.Vector3()
function pose(clip, t, ctrl) {
  ctrl?.beforePose()
  mixer.setTime(clip.duration * t)
  ctrl?.afterPose(clip.name)
  scene.updateMatrixWorld(true)
  mesh.skeleton.update()
  const xyz = new Float64Array(count * 3)
  for (let i = 0; i < count; i++)
    mesh
      .getVertexPosition(i, posePoint)
      .applyMatrix4(mesh.matrixWorld)
      .toArray(xyz, 3 * i)
  return xyz
}
function distanceSq(arr, a, b) {
  const x = arr[a] - arr[b],
    y = arr[a + 1] - arr[b + 1],
    z = arr[a + 2] - arr[b + 2]
  return x * x + y * y + z * z
}
function restDistances(rest) {
  const dist = new Float64Array(edges.length / 2)
  for (let k = 0; k < edges.length; k += 2) dist[k >> 1] = distanceSq(rest, edges[k], edges[k + 1])
  return dist
}
const baseDist = restDistances(original)
const reference = []
function play(ctrl, visit) {
  let id = 0
  for (const { clip, times } of schedules) {
    const act = mixer.clipAction(clip).setLoop(T.LoopOnce, 1)
    act.clampWhenFinished = true
    act.reset().play()
    for (const t of times) visit(pose(clip, t, ctrl), clip.name, t, id++, clip)
    ctrl?.beforePose()
    act.stop()
  }
}
play(null, (p) => reference.push(p))
const { bindClassic } = baseline ? {} : await import('./index.mjs')
const ctrl = baseline ? null : bindClassic(mesh, { sha256 })
const active = cases.flatMap(([label, patch]) => {
  if (!ctrl) return [[label, patch]]
  const data = Object.fromEntries(ctrl.profile.controls.map((k) => [k, patch[k]]))
  return label === 'reset' || Object.values(data).some((x) => x !== 0) ? [[label, data]] : []
})
const report = {
  model: sha256.slice(0, 8),
  baseline,
  clips: schedules.map((s) => s.clip.name),
  vertices: count,
  edges: edges.length / 2,
  seamPairs: seams.length / 2,
  posesPerCase: reference.length,
  caseCount: active.length,
  checks: [],
  issues: [],
}
const logs = new Set()
function problem(kind, stat, clip, t, details) {
  const key = [kind, stat.test, clip].join(' ')
  if (logs.has(key)) return
  logs.add(key)
  report.issues.push({ kind, test: stat.test, clip, t, ...details })
}
function check(stat, q, p, restDist, clip, t) {
  let moved = 0,
    foot = 0,
    low = Infinity,
    baseLow = Infinity
  for (let i = 0; i < p.length; i += 3) {
    const x = p[i] - q[i],
      y = p[i + 1] - q[i + 1],
      z = p[i + 2] - q[i + 2]
    const delta = x * x + y * y + z * z
    assert(Number.isFinite(delta), `${stat.test} non-finite point in ${clip}`)
    moved = Math.max(moved, delta)
    if (p[i + 1] < 0.003) foot = Math.max(foot, delta)
    low = Math.min(low, q[i + 1])
    baseLow = Math.min(baseLow, p[i + 1])
  }
  stat.motionDelta = Math.max(stat.motionDelta, Math.sqrt(moved))
  stat.groundDrift = Math.max(stat.groundDrift, Math.sqrt(foot))
  if (foot > eps * eps || low < Math.min(baseLow, 0) - 0.001)
    problem('ground', stat, clip, t, { low, baseLow, drift: Math.sqrt(foot) })
  if (stat.test === 'reset' && moved > eps * eps) problem('reset', stat, clip, t, { drift: Math.sqrt(moved) })
  for (let k = 0; k < seams.length; k += 2) {
    const a = seams[k],
      b = seams[k + 1]
    const diff = Math.sqrt(distanceSq(q, a, b)) - Math.sqrt(distanceSq(p, a, b))
    stat.seamIncrease = Math.max(stat.seamIncrease, diff)
    if (diff > eps) problem('split seam', stat, clip, t, { a: a / 3, b: b / 3, gapIncrease: diff })
  }
  for (let k = 0; k < edges.length; k += 2) {
    const a = edges[k],
      b = edges[k + 1],
      bindSq = restDist[k >> 1],
      origSq = baseDist[k >> 1]
    if (origSq < 1e-12) continue
    const base = distanceSq(p, a, b) / origSq,
      edited = distanceSq(q, a, b) / bindSq
    stat.baseStretch = Math.max(stat.baseStretch, base)
    stat.editStretch = Math.max(stat.editStretch, edited)
    if (edited < 0.03999 && edited < base - 0.0001)
      problem('compression', stat, clip, t, {
        a: a / 3,
        b: b / 3,
        base: Math.sqrt(base),
        ratio: Math.sqrt(edited),
      })
    if (!Number.isFinite(edited) || (edited > 4.0001 && edited > base + 0.0001)) {
      stat.stretchSamples++
      problem('stretch', stat, clip, t, {
        a: a / 3,
        b: b / 3,
        base: Math.sqrt(base),
        ratio: Math.sqrt(edited),
      })
    }
  }
  // Compare to the original surface at the same clip time. A normal turning
  // by >90 degrees flags a potential inversion, not a self-intersection proof.
  for (let i = 0; i < triangles.length; i += 3) {
    const a = triangles[i] * 3,
      b = triangles[i + 1] * 3,
      c = triangles[i + 2] * 3
    const x = p[b] - p[a],
      y = p[b + 1] - p[a + 1],
      z = p[b + 2] - p[a + 2]
    const r = p[c] - p[a],
      s = p[c + 1] - p[a + 1],
      v = p[c + 2] - p[a + 2]
    const nx = y * v - z * s,
      ny = z * r - x * v,
      nz = x * s - y * r
    const X = q[b] - q[a],
      Y = q[b + 1] - q[a + 1],
      Z = q[b + 2] - q[a + 2]
    const R = q[c] - q[a],
      S = q[c + 1] - q[a + 1],
      V = q[c + 2] - q[a + 2]
    const mx = Y * V - Z * S,
      my = Z * R - X * V,
      mz = X * S - Y * R
    const baseArea = nx * nx + ny * ny + nz * nz
    if (baseArea < 1e-16) continue
    if (nx * mx + ny * my + nz * mz <= 0) {
      stat.reversals++
      problem('normal turn', stat, clip, t, { triangle: i / 3, vertex: a / 3 })
    }
    if (mx * mx + my * my + mz * mz < 0.0025 * baseArea)
      problem('face collapse', stat, clip, t, { triangle: i / 3, vertex: a / 3 })
  }
}
for (const [test, settings] of active) {
  ctrl?.apply(settings)
  assert.deepEqual(mesh.geometry.index.array, triangles, 'Index order changed')
  assert.equal(mesh.geometry.attributes.position.count, count)
  const restDist = restDistances(mesh.geometry.attributes.position.array)
  const stat = {
    test,
    motionDelta: 0,
    groundDrift: 0,
    seamIncrease: 0,
    baseStretch: 0,
    editStretch: 0,
    stretchSamples: 0,
    reversals: 0,
  }
  play(ctrl, (q, clip, t, i, anim) => {
    check(stat, q, reference[i], restDist, clip, t)
    if (t === 0.5) {
      const repeat = pose(anim, t, ctrl)
      for (let k = 0; k < q.length; k++)
        if (!(Math.abs(repeat[k] - q[k]) < eps)) {
          problem('unstable pose', stat, clip, t, { vertex: Math.floor(k / 3) })
          break
        }
    }
  })
  if (test !== 'reset' && stat.motionDelta < eps) problem('ineffective control', stat, 'all', 0, {})
  stat.baseStretch = Math.sqrt(stat.baseStretch)
  stat.editStretch = Math.sqrt(stat.editStretch)
  report.checks.push(stat)
}
ctrl?.dispose()
if (flags.includes('--json')) console.log(JSON.stringify(report, null, 2))
else {
  console.log(
    report.model,
    report.clips.length,
    'clips,',
    report.posesPerCase * active.length,
    'sampled poses,',
    seams.length / 2,
    'seam pairs,',
    edges.length / 2,
    'edges',
  )
  console.table(
    report.checks.map((row) =>
      Object.fromEntries(Object.entries(row).map(([k, n]) => [k, typeof n === 'string' ? n : +n.toFixed(6)])),
    ),
  )
  if (report.issues.length) console.error('First issues', report.issues.slice(0, 10))
  else console.log('PASS', baseline ? 'baseline comparison only' : 'sampled integrity checks')
}
if (report.issues.length) process.exitCode = 1
