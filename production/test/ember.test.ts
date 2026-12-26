import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import { createEmber, type EmberFrame } from '../apps/playground/ember.ts'

const idle: EmberFrame = {
  time: 0.8,
  size: 1,
  intensity: 0.8,
  motion: 0.75,
  particles: 0.65,
  power: 0,
  wind: 0,
  shock: 0,
  life: 1,
  out: -1,
  reduced: false,
}

function setup() {
  const effect = createEmber()
  const [body, sparks] = effect.root.children
  assert(body instanceof T.Mesh && body.material instanceof T.ShaderMaterial)
  assert(sparks instanceof T.Mesh && sparks.material instanceof T.ShaderMaterial)
  const uniforms = body.material.uniforms
  assert.equal(sparks.material.uniforms, uniforms)
  const seek = (frame: Partial<EmberFrame>) => effect.pose({ ...idle, ...frame })
  seek({})
  return { ...effect, body, sparks, uniforms, seek }
}

test('a solid plume crosses the socket, with one transparent pass and no lights', () => {
  const { root, body, sparks, dispose } = setup()
  assert.equal(root.children.length, 2)
  assert(!body.material.transparent && sparks.material.transparent && !sparks.material.depthWrite)
  const box = new T.Box3().setFromObject(body)
  assert(box.min.y < 0 && box.max.y > 1.75 && box.max.y < 1.87)
  assert(box.max.x - box.min.x > 1.25 && box.max.z - box.min.z > 0.8)
  assert(body.geometry.index.count + sparks.geometry.index.count <= 3000)
  let released = 0
  new T.Group().add(root)
  for (const resource of [body.geometry, body.material, sparks.geometry, sparks.material])
    resource.addEventListener('dispose', () => released++)
  dispose()
  assert.equal(released, 4)
  assert.equal(root.parent, null)
})

test('power lifts the tip, a hit compresses it, and seeking restores the original flame', () => {
  const { body, seek, uniforms, dispose } = setup()
  const before = structuredClone(uniforms)
  const rest = body.scale.clone()
  seek({ power: 1, time: 42, wind: 1 })
  assert(body.scale.y > rest.y)
  assert.equal(uniforms.wind?.value, 1)
  seek({ shock: 1 })
  assert(body.scale.y < rest.y)
  seek({ life: 0, out: 3 })
  seek({})
  assert.deepEqual(body.scale, rest)
  assert.deepEqual(uniforms, before)
  seek({ reduced: true })
  const still = structuredClone(uniforms)
  seek({ reduced: true, time: 74 })
  assert.deepEqual(uniforms, still)
  assert.equal(uniforms.density?.value, 0)
  dispose()
})

test('the last puff expires, reduced motion skips it and reignition starts cleanly', () => {
  const { root, body, sparks, seek, dispose } = setup()
  const gone = { life: 0, out: 0.15 }
  seek(gone)
  assert(root.visible && !body.visible && sparks.visible)
  for (const option of [{ reduced: true }, { particles: 0 }, { out: 1.3 }]) {
    seek({ ...gone, ...option })
    assert(!root.visible)
  }
  seek({ life: 0.4 })
  assert(root.visible && body.visible && sparks.visible)
  const dim = body.scale.y
  seek({})
  assert(body.scale.y > dim)
  dispose()
})
