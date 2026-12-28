import { BufferAttribute } from 'three'
import { bindFinishedTips } from '../classic-tailtip-finish/material.mjs'
import { bindWings } from '../classic-wings-v2/index.mjs'
import { bindClassic } from '../dragon-creator-model/index.mjs'
import { createWings } from '../dragon-creator-model/wings.mjs'

// Match the panel cut in classic-wings. Assign before the first subdivision:
// both sides, all UV seam twins and every new midpoint use rest coordinates.
function mapPanel(mesh, g) {
  const { position: p, skinIndex: j, skinWeight: w } = g.attributes
  const wing = mesh.skeleton.bones.map((b) => b.name.startsWith('wing'))
  const weight = new Float64Array(p.count),
    tags = new Uint8Array(p.count)
  for (let i = 0; i < p.count; i++)
    for (let k = 0; k < 4; k++) if (wing[j.getComponent(i, k)]) weight[i] += w.getComponent(i, k)
  const idx = g.index.array
  for (let i = 0; i < idx.length; i += 3) {
    const a = idx[i],
      b = idx[i + 1],
      c = idx[i + 2]
    const tag = weight[a] + weight[b] + weight[c] > 0.75 ? 1 : 2
    tags[a] |= tag
    tags[b] |= tag
    tags[c] |= tag
  }
  const path = new BufferAttribute(new Float32Array(4 * p.count), 4)
  for (let i = 0; i < p.count; i++)
    if (tags[i] & 1) {
      path.setXYZW(i, (p.getX(i) + 1.22) / 2.7, (p.getY(i) - 1.5) / 2, weight[i], tags[i] === 1 ? 1 : 0)
    }
  g.setAttribute('wingPath', path)
}

// The muscle controller owns its own wing binding. Reuse the exact library
// on a scratch mesh for optional sizing, without a second writer to its rig.
// Only on size/shape edits, never on animation frames or colour edits.
function fitting(mesh, src, profile) {
  const copy = mesh.clone(false)
  copy.geometry = src
  const frame = bindClassic(copy, profile)
  let pair
  try {
    pair = bindWings(copy, profile)
  } catch (e) {
    frame.dispose()
    throw e
  }
  return {
    transfer(id, { length, width, wingSpan }) {
      frame.apply({ wingSpan })
      pair.select(id)
      pair.resize(length, width)
      pair.refresh()
      const a = mesh.geometry.attributes,
        b = copy.geometry.attributes
      if (a.position.count !== b.position.count) throw new Error('Mismatched wing panels')
      for (let i = 0; i < a.position.count; i++) {
        if (!a.wingPath.getW(i)) continue
        a.position.copyAt(i, b.position, i)
        a.normal.copyAt(i, b.normal, i)
      }
      a.position.needsUpdate = true
      a.normal.needsUpdate = true
      mesh.geometry.computeBoundingBox()
      mesh.geometry.computeBoundingSphere()
      mesh.boundingSphere = mesh.boundingBox = null
    },
    dispose() {
      pair.dispose()
      frame.dispose()
    },
  }
}
const live = new WeakSet()
export function bindFinishedWings(mesh, profile) {
  if (
    !mesh?.isSkinnedMesh ||
    !mesh.skeleton ||
    mesh.geometry.attributes.position.count !== 14007 ||
    !mesh.geometry.index
  )
    throw new RangeError('Expected Classic with parts')
  if (live.has(mesh)) throw new Error('Wings already active')
  const src = mesh.geometry,
    tagged = src.clone()
  let body,
    hinge,
    fit,
    dead = false
  let dims = { length: 0, width: 0, wingSpan: 0, wingFold: 0 }
  try {
    mapPanel(mesh, tagged)
    hinge = createWings(mesh)
    if (!hinge.supported) throw new Error('Expected Classic wing joints')
    mesh.geometry = tagged
    body = bindFinishedTips(mesh, profile)
  } catch (e) {
    mesh.geometry = src
    tagged.dispose()
    throw e
  }
  live.add(mesh)
  function check() {
    if (dead) throw new Error('Inactive Classic binding')
  }
  function transfer(id, d) {
    fit ??= fitting(mesh, src, profile)
    fit.transfer(id, d)
  }
  return Object.freeze({
    ...body,
    get dimensions() {
      return { ...dims }
    },
    selectWing(id) {
      check()
      body.selectWing(id)
      if (dims.length || dims.width || dims.wingSpan) transfer(id, dims)
    },
    fitWing(patch) {
      check()
      if (!patch || Array.isArray(patch) || typeof patch !== 'object')
        throw new TypeError('Expected wing dimensions')
      const next = { ...dims }
      for (const [key, v] of Object.entries(patch)) {
        if (!Object.hasOwn(dims, key) || !Number.isFinite(v) || Math.abs(v) > 1)
          throw new RangeError('Invalid wing dimension')
        next[key] = v
      }
      if (next.width !== dims.width || next.length !== dims.length || next.wingSpan !== dims.wingSpan)
        transfer(body.snapshot().wing, next)
      dims = next
    },
    beforePose() {
      check()
      hinge.reset()
      body.beforePose()
    },
    afterPose() {
      check()
      body.afterPose()
      hinge.apply(dims.wingFold)
    },
    dispose() {
      if (dead) return
      hinge.reset()
      fit?.dispose()
      body.dispose()
      if (mesh.geometry === tagged) mesh.geometry = src
      tagged.dispose()
      live.delete(mesh)
      dead = true
    },
  })
}
