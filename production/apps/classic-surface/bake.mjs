// Local assets only. Write into a fresh private directory outside the repo.
import assert from 'node:assert/strict'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { bindMantle, presets } from '../classic-mantle/index.mjs'
import { identify } from '../dragon-creator-model/index.mjs'
import { bakeDetail } from './detail.mjs'

const [, , input, destination] = process.argv
assert(input && destination, 'Expected a Classic adult-parts GLB and a new private directory')
const bytes = readFileSync(input)
const profile = await identify(bytes)
assert.equal(profile.id, 'adult-parts')
const { scene } = await new GLTFLoader().parseAsync(Uint8Array.from(bytes).buffer, '')
const mesh = scene.getObjectByName('body')
const ctrl = bindMantle(mesh, profile)
mkdirSync(destination)
for (const [name, preset] of Object.entries(presets)) {
  ctrl.apply({ ...preset, flex: 0 })
  const { pixels, overlap, painted } = bakeDetail(mesh)
  assert.equal(pixels.length, 1024 * 1024 * 4)
  writeFileSync(join(destination, `${name}.rgba`), pixels, { flag: 'wx' })
  console.log(name, { overlap, painted })
}
ctrl.dispose()
