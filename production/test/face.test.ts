import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import { attachFace } from '../apps/playground/face.ts'
import assets from '../data/assets.json' with { type: 'json' }
import profiles from '../data/eyelids.json' with { type: 'json' }

const profile = { profile: 'ember-v2' }

test('Classic 2.0 and 2.1 retain the original source and select distinct finishes by file', () => {
  const entries = assets.assets.filter((x) => x.id === 'classic-adult-base')
  const first = entries.find((x) => x.version === 1)
  const next = entries.find((x) => x.version === 2)
  assert.ok(first && next)
  assert.deepEqual(first.source, next.source)
  assert.deepEqual(first.clips, next.clips)
  assert.equal(first.triangles, next.triangles)
  assert.deepEqual(
    Object.entries(profiles)
      .filter(([, v]) => 'profile' in v && v.profile === profile.profile)
      .map(([id]) => id),
    [next.file.sha256],
  )
  const fair = entries.find((x) => x.version === 3)
  assert.ok(fair)
  assert.deepEqual(fair.source, first.source)
  assert.deepEqual(fair.clips, first.clips)
  assert.equal(fair.triangles, first.triangles)
  assert.deepEqual(
    Object.entries(profiles)
      .filter(([, v]) => 'profile' in v && v.profile === 'ember-v21')
      .map(([id]) => id),
    [fair.file.sha256],
  )
  const original = profiles[first.file.sha256 as keyof typeof profiles]
  assert.ok(original && 'center' in original)
})

function fixture() {
  const geometry = new T.BufferGeometry()
  geometry.setAttribute(
    'position',
    new T.Float32BufferAttribute([2.45, 3.15, 0.41, 2.53, 3.17, 0.45, 2.5, 3.25, 0.46], 3),
  )
  geometry.setAttribute('skinIndex', new T.Uint16BufferAttribute(new Uint16Array(12), 4))
  geometry.setAttribute('skinWeight', new T.Float32BufferAttribute([1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0], 4))
  geometry.setIndex([0, 1, 2])
  geometry.computeVertexNormals()
  const mesh = new T.SkinnedMesh(geometry, new T.MeshStandardMaterial())
  const head = new T.Bone()
  head.name = 'head'
  mesh.add(head)
  mesh.bind(new T.Skeleton([head]))
  return { mesh, head }
}

test('a close-up layers the smile, paint and eyes without changing source geometry or leaking attachments', () => {
  const { mesh, head } = fixture()
  const mat = mesh.material,
    key = mat.customProgramCacheKey(),
    before = mat.onBeforeCompile
  const face = attachFace(mesh, profile)
  const eyes = mesh.getObjectByName('ClassicEyes')
  const teeth = head.getObjectByName('ClassicTeeth')
  assert.ok(eyes instanceof T.SkinnedMesh && teeth instanceof T.Mesh)
  assert.equal(eyes.skeleton, mesh.skeleton)
  assert.notEqual(eyes.geometry, mesh.geometry)
  assert.equal(eyes.geometry.index?.count, 3)
  assert.equal(teeth.geometry.index?.count, 328 * 3)
  const uniforms = eyes.material.uniforms
  face.trigger()
  face.update(0.1)
  assert.equal(uniforms.blink.value, 1)
  assert.ok(uniforms.gaze.value.x > 0)
  face.update(0.2)
  assert.equal(uniforms.blink.value, 0)
  const shader = {
    uniforms: {},
    vertexShader: T.ShaderLib.standard.vertexShader,
    fragmentShader: T.ShaderLib.standard.fragmentShader,
  } as T.WebGLProgramParametersWithUniforms
  mat.onBeforeCompile(shader, {} as T.WebGLRenderer)
  assert.match(shader.vertexShader, /vSmile = position/)
  assert.match(shader.fragmentShader, /vec3 cream/)
  assert.match(shader.fragmentShader, /smileFeather/)
  assert.notEqual(mat.customProgramCacheKey(), key)
  let disposed = 0
  for (const resource of [eyes.geometry, eyes.material, teeth.geometry, teeth.material])
    resource.addEventListener('dispose', () => disposed++)
  face.dispose()
  assert.equal(disposed, 4)
  assert.deepEqual(mesh.children, [head])
  assert.equal(head.children.length, 0)
  assert.equal(mat.onBeforeCompile, before)
  assert.equal(mat.customProgramCacheKey(), key)
  assert.equal(mat.roughness, 1)
  assert.equal(mesh.geometry.index?.count, 3)
})

test('an unknown profile or missing head fails before attaching anything', () => {
  const { mesh, head } = fixture()
  assert.throws(() => attachFace(mesh, { profile: 'other' }), /does not match/)
  head.name = 'tail'
  assert.throws(() => attachFace(mesh, profile), /does not match/)
  assert.deepEqual(mesh.children, [head])
  assert.equal(head.children.length, 0)
})

test('the new finish is reversible and shares the smile coordinates without affecting 2.0', () => {
  const { mesh } = fixture()
  const mat = mesh.material,
    key = mat.customProgramCacheKey()
  const keys = new Set([key])
  for (const name of ['ember-v21', 'ember-v2']) {
    const f = attachFace(mesh, { profile: name })
    const shader = {
      uniforms: {},
      vertexShader: T.ShaderLib.standard.vertexShader,
      fragmentShader: T.ShaderLib.standard.fragmentShader,
    } as T.WebGLProgramParametersWithUniforms
    mat.onBeforeCompile(shader, {} as T.WebGLRenderer)
    assert.match(shader.fragmentShader, /smileFeather/)
    assert.equal(shader.fragmentShader.includes('edgeLight'), name === 'ember-v21')
    assert.equal(shader.fragmentShader.match(/varying vec3 vSmile/g)?.length, 1)
    assert.equal(mat.roughness, name === 'ember-v21' ? 0.94 : 0.78)
    keys.add(mat.customProgramCacheKey())
    f.dispose()
    assert.equal(mat.roughness, 1)
    assert.equal(mat.customProgramCacheKey(), key)
  }
  assert.equal(keys.size, 3)
})
