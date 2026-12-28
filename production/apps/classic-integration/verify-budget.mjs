// Run with the private Classic adult-parts model. No model or draft is written.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { horns } from '../classic-horns/index.mjs'
import { fullCount } from '../classic-wings/detail.mjs'
import { wings } from '../classic-wings-v2/index.mjs'
import { examples, install } from '../creator-bridge/bridge.mjs'
import { attachGear } from '../creator-bridge/gear.mjs'
import { bind } from '../creator-bridge/shape.mjs'
import { identify } from '../dragon-creator-model/index.mjs'
import { change, exportDraft, fresh, importDraft } from '../dragon-creator-ui/drafts.mjs'
import { countTriangles, limit } from './index.mjs'

const bytes = Uint8Array.from(readFileSync(process.argv[2])).buffer
const profile = await identify(bytes)
assert.equal(profile.id, 'adult-parts')
const { scene, animations } = await new GLTFLoader().parseAsync(bytes, '')
const mesh = scene.getObjectByName('body'),
  source = mesh.geometry
const unregister = install()
const controller = bind({ mesh, profile })
const gear = attachGear({ THREE, mesh, controller })
const mixer = new THREE.AnimationMixer(scene)
mixer.clipAction(animations.find((a) => a.name === 'flight')).play()
const equipped = mesh.children.filter((o) => o.isMesh)
assert.equal(equipped.length, 3)

// Shared edges around every retained midpoint must have opposite sides.
// Weld the duplicate texture vertices at the exact same position for this check.
function checkPanel(g) {
  const p = g.attributes.position,
    n = p.count,
    first = source.attributes.position.count
  const keys = new Map(),
    edges = new Set()
  const canonical = (i) => {
    const key = [p.getX(i), p.getY(i), p.getZ(i)].join('/')
    if (!keys.has(key)) keys.set(key, i)
    return keys.get(key)
  }
  const idx = g.index.array
  for (let k = 0; k < idx.length; k++) {
    const a = idx[k],
      b = idx[k % 3 === 2 ? k - 2 : k + 1]
    if (a < first && b < first) continue
    assert(a < n && b < n)
    const edge = canonical(a) * n + canonical(b)
    assert(!edges.has(edge))
    edges.add(edge)
  }
  for (const key of edges) assert(edges.has((key % n) * n + Math.floor(key / n)), 'Open panel edge')
}

function pose(t) {
  controller.beforePose()
  mixer.setTime(t)
  controller.afterPose()
  scene.updateMatrixWorld(true)
  mesh.skeleton.update()
  gear.beforeRender({ time: t, clay: false })
}

function show(v) {
  controller.applyShape(v)
  gear.apply(v)
  pose(0.31)
  return countTriangles(mesh) + equipped.reduce((s, m) => s + (m.visible ? countTriangles(m) : 0), 0)
}

let checked = 0,
  held = 0,
  max = 0,
  reduced = 0
try {
  for (const { name, patch } of examples) {
    const base = change(fresh(profile.id), patch)
    for (const wing of wings)
      for (const horn of horns) {
        const draft = change(base, { 'classic/wing': wing.id, 'classic/horn': horn.id })
        const copy = importDraft(exportDraft(name, draft)).draft
        assert.deepEqual(copy, draft)
        const v = copy.extras.classic.values
        const total = show(v)
        assert(total <= limit, `${name} ${wing.id} ${horn.id} = ${total}`)
        const blocked = horn.id === 'leaf' && v.jewelryhorn !== 'none'
        assert.deepEqual(gear.limited(), blocked ? ['jewelryhorn'] : [])
        if (blocked) held++
        if (mesh.geometry.index.count !== fullCount(mesh)) {
          checkPanel(mesh.geometry)
          const idx = mesh.geometry.index
          pose(0.67)
          assert.equal(mesh.geometry.index, idx)
          reduced++
        }
        checked++
        max = Math.max(max, total)
      }
  }
  assert.equal(checked, 1440)
  assert.equal(held, 96)
  // Restore full detail on removing clothes and plates, then replay the same draft.
  const v = change(fresh(profile.id), {
    ...examples[0].patch,
    'classic/horn': 'antler',
    'classic/wing': 'moth',
  }).extras.classic.values
  const bare = {
    ...v,
    armorchest: 'none',
    armorhelmet: 'none',
    armorshoulders: 'none',
    armorlegs: 'none',
    clothescape: 'none',
  }
  show(bare)
  const full = mesh.geometry.index.array.slice()
  const before = mesh.geometry.attributes.position.array.slice()
  const heavy = show(v)
  const compact = mesh.geometry.index.array.slice()
  assert(compact.length < full.length)
  assert.deepEqual(mesh.geometry.attributes.position.array, before)
  show(bare)
  assert.deepEqual(mesh.geometry.index.array, full)
  assert.equal(show(v), heavy)
  assert.deepEqual(mesh.geometry.index.array, compact)
} finally {
  mixer.stopAllAction()
  gear.dispose()
  controller.dispose()
  unregister()
  assert.equal(mesh.geometry, source)
}
console.log({ checked, held, reduced, max })
