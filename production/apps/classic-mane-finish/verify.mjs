// Optional local check. A private adult-parts GLB is never bundled.

import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { finishes } from '../classic-horn-finish/index.mjs'
import { identify } from '../dragon-creator-model/index.mjs'
import { styles } from './index.mjs'
import { bindColouredClassic } from './material.mjs'

const bytes = Uint8Array.from(readFileSync(process.argv[2])).buffer
const profile = await identify(bytes)
assert.equal(profile.id, 'adult-parts')
const { scene } = await new GLTFLoader().parseAsync(bytes, '')
const mesh = scene.getObjectByName('body')
const original = mesh.geometry
const c = bindColouredClassic(mesh, profile)
let count = 0
try {
  for (const wing of ['classic', 'sail', 'swift']) {
    c.selectWing(wing)
    for (const { id } of styles) {
      c.mane.select(id)
      for (const horn of finishes) {
        c.horns.select(horn.id)
        const a = mesh.geometry.attributes.hornPath
        assert.equal(a.count, mesh.geometry.attributes.position.count)
        // Only referenced vertices form a surface. Horn slots have spare capacity.
        for (const j of mesh.geometry.index.array) {
          const tag = j < 8795 || j >= 12203 ? 0 : j < 10547 ? 1 : 2
          assert.equal(a.getW(j), tag)
        }
        assert.ok(a.array.every(Number.isFinite))
        count++
      }
    }
  }
} finally {
  c.dispose()
}
assert.equal(original, mesh.geometry)
assert.equal(count, 432)
console.log('Verified all', count, 'combinations and original geometry after disposal.')
