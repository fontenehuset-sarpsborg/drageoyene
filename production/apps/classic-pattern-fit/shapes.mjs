// Export just the first 8050 Classic body points to a new private directory.
import assert from 'node:assert/strict'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { bindMantle, presets } from '../classic-mantle/index.mjs'
import { identify } from '../dragon-creator-model/index.mjs'

const [, , input, dest] = process.argv
assert(input && dest, 'Pass the adult-parts GLB and a new output directory')
const bytes = readFileSync(input)
const profile = await identify(bytes)
assert.equal(profile.id, 'adult-parts')
const { scene } = await new GLTFLoader().parseAsync(Uint8Array.from(bytes).buffer, '')
const mesh = scene.getObjectByName('body')
const controller = bindMantle(mesh, profile)
mkdirSync(dest)
for (const [name, preset] of Object.entries(presets)) {
  controller.apply({ ...preset, flex: 0 })
  const vertices = mesh.geometry.attributes.position.array.slice(0, 8050 * 3)
  assert(vertices.every(Number.isFinite))
  writeFileSync(join(dest, name + '.f32'), vertices, { flag: 'wx' })
}
controller.dispose()
