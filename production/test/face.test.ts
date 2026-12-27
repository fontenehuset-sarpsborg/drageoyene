import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import { attachFace, portraitFrame } from '../apps/playground/face.ts'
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

function paintedFace(gaze?: boolean, browMotion = false) {
  const { mesh } = fixture()
  const material = mesh.material
  const original = material.onBeforeCompile
  const face = attachFace(mesh, {
    center: [2.516, 3.488],
    radii: [0.286, 0.188],
    slope: -0.57,
    side: 0.13,
    color: '#ce422c',
    ...(gaze === undefined ? {} : { gaze }),
    browMotion,
  })
  const shader = {
    uniforms: {},
    vertexShader: T.ShaderLib.standard.vertexShader,
    fragmentShader: T.ShaderLib.standard.fragmentShader,
  } as T.WebGLProgramParametersWithUniforms
  material.onBeforeCompile(shader, {} as T.WebGLRenderer)
  const blink = shader.uniforms.blinkAmount
  assert.ok(blink)
  return { mesh, face, shader, material, original, blink }
}

test('painted gaze is isolated by profile and actor, uses the existing map and restores the material', () => {
  const legacy = paintedFace()
  const modern = paintedFace(true)
  const second = paintedFace(true)
  assert.equal(legacy.shader.uniforms.eyeLook, undefined)
  assert.doesNotMatch(legacy.shader.fragmentShader, /irisUV/)
  assert.notEqual(modern.material.customProgramCacheKey(), legacy.material.customProgramCacheKey())
  assert.equal(modern.mesh.children.length, 1)
  assert.match(
    modern.shader.fragmentShader,
    /#define vMapUv irisUV\s+#include <map_fragment>\s+#undef vMapUv/,
  )
  assert.match(T.ShaderChunk.map_fragment, /texture2D\( map, vMapUv \)/)
  modern.face.pose('curious', 0.1)
  assert.ok(modern.shader.uniforms.eyeLook?.value.x > 0)
  assert.equal(second.shader.uniforms.eyeLook?.value.x, 0)
  legacy.face.pose('startle', 0.08)
  assert.equal(legacy.blink.value, 0)
  legacy.face.update(2.7)
  assert.equal(legacy.blink.value, 1)
  for (const { face, material, original } of [legacy, modern, second]) {
    face.dispose()
    assert.equal(material.onBeforeCompile, original)
  }
})

test('scrubbing sets the full expression and a manual blink still runs on a paused frame', () => {
  const { face, shader, blink } = paintedFace(true)
  const look = shader.uniforms.eyeLook?.value
  assert.ok(look instanceof T.Vector3)
  face.pose('startle', 0.12 / 1.5)
  assert.equal(blink.value, 1)
  face.pose('startle', 0.38 / 1.5)
  assert.equal(blink.value, 0)
  assert.equal(look.z, 1)
  face.pose('idle', 0.2)
  const fixed = look.clone()
  assert.ok(fixed.x < 0)
  face.trigger()
  face.update(0.1)
  face.pose('idle', 0.2)
  assert.equal(blink.value, 1)
  face.update(0.2)
  assert.equal(blink.value, 0)
  assert.equal(face.active, false)
  assert.deepEqual(look, fixed)
  face.pose('idle', 1.95 / 6)
  assert.equal(blink.value, 1)
  face.update(0.6)
  assert.equal(blink.value, 1)
  face.pose('idle', 0.2)
  assert.equal(blink.value, 0)
  assert.deepEqual(look, fixed)
  for (const clip of ['idle', 'walk', 'bite', 'flap', 'curious', 'startle', 'any-future-clip']) {
    for (const phase of [0, 1]) {
      face.pose('curious', 0.1)
      face.pose(clip, phase)
      assert.equal(blink.value, 0)
      assert.equal(look.length(), 0)
    }
  }
  face.dispose()
})

test('sculpted brows retain the same gaze and blink without enlarging the painted iris', () => {
  const older = paintedFace(true)
  const newer = paintedFace(true, true)
  for (const t of [0.08, 0.25, 0.46, 0.72]) {
    for (const v of [older, newer]) v.face.pose('startle', t)
    const a = older.shader.uniforms.eyeLook?.value
    const b = newer.shader.uniforms.eyeLook?.value
    assert.ok(a instanceof T.Vector3 && b instanceof T.Vector3)
    assert.deepEqual([b.x, b.y, b.z, newer.blink.value], [a.x, a.y, 0, older.blink.value])
    if (t === 0.25) assert.equal(a.z, 1)
  }
  for (const v of [older, newer]) v.face.dispose()
})

test('eyes follow lift and touchdown and reset at every flight boundary', () => {
  const { face, shader, blink } = paintedFace(true, true)
  const look = shader.uniforms.eyeLook?.value
  assert.ok(look instanceof T.Vector3)
  for (const clip of ['takeoff', 'hover', 'flight', 'glide', 'landing']) {
    face.pose(clip, 0.4)
    assert.notEqual(look.length(), 0)
    if (clip === 'takeoff') assert.ok(look.y > 0)
    if (clip === 'landing') assert.ok(look.y < 0)
    for (const phase of [0, 1]) {
      face.pose('landing', 0.63)
      assert.equal(blink.value, 1)
      face.pose(clip, phase)
      assert.equal(look.length(), 0)
      assert.equal(blink.value, 0)
    }
  }
  face.dispose()
})

test('each younger face follows its own head and keeps the painted iris across texture seams', () => {
  const panes = []
  for (const stage of ['baby', 'young']) {
    const versions = assets.assets.filter((a) => a.id === `classic-${stage}-base`)
    const first = versions.find((a) => a.version === 1)
    const next = versions.find((a) => a.version === 2)
    assert.ok(first && next)
    assert.equal(first.source.sha256, next.source.sha256)
    assert.equal(Object.hasOwn(profiles, first.file.sha256), false)
    const shape = profiles[next.file.sha256 as keyof typeof profiles]
    assert.ok('socket' in shape && 'portrait' in shape)
    assert.equal(shape.gaze, true)
    assert.equal(shape.browMotion, true)
    assert.ok(Math.abs(Math.hypot(...shape.socket.slice(0, 2)) - 1) < 0.01)
    const at = portraitFrame(shape)
    assert.ok(at.scale > 0 && at.scale < 1 && Math.abs(at.y - (shape.center[1] ?? NaN)) < 0.1)
    assert.equal(next.clips.find((c) => c.name === 'idle')?.seconds, 6)
    assert.equal(next.clips.find((c) => c.name === 'bite')?.hitAt, 0.46)
    for (const name of ['curious', 'startle', 'bite', 'idle'])
      assert.ok(next.expressions?.some((p) => p.clip === name))
    const { mesh } = fixture()
    const material = mesh.material
    const key = material.customProgramCacheKey()
    const face = attachFace(mesh, shape)
    const shader = {
      uniforms: {},
      vertexShader: T.ShaderLib.standard.vertexShader,
      fragmentShader: T.ShaderLib.standard.fragmentShader,
    } as T.WebGLProgramParametersWithUniforms
    material.onBeforeCompile(shader, {} as T.WebGLRenderer)
    assert.match(shader.vertexShader, /eyeLook/)
    assert.match(shader.vertexShader, /vDepth/)
    assert.doesNotMatch(shader.fragmentShader, /irisUV/)
    assert.deepEqual(shader.uniforms.socket?.value.toArray(), shape.socket)
    panes.push({ face, shader, at, material, key })
  }
  const [baby, young] = panes
  assert.ok(baby && young)
  assert.ok(baby.at.x < young.at.x && baby.at.y < young.at.y)
  baby.face.pose('idle', 0.325)
  young.face.pose('curious', 0.1)
  assert.equal(baby.shader.uniforms.blinkAmount?.value, 1)
  assert.equal(young.shader.uniforms.blinkAmount?.value, 0)
  assert.ok(young.shader.uniforms.eyeLook?.value.x > 0)
  for (const { face, shader, material, key } of panes) {
    face.pose('startle', 1)
    assert.equal(shader.uniforms.eyeLook?.value.length(), 0)
    assert.equal(shader.uniforms.blinkAmount?.value, 0)
    face.dispose()
    assert.equal(material.customProgramCacheKey(), key)
  }
})

test('adult portraits keep their old framing even if a supplied crop is invalid', () => {
  assert.deepEqual(portraitFrame(profile), { x: 2.2, y: 3.12, scale: 1 })
  const adult = { center: [2.516, 3.488], radii: [0.286, 0.188], side: 0.13, slope: -0.57, color: '#ce422c' }
  for (const portrait of [undefined, [], [1, 2, 0], [1, NaN, 2]]) {
    assert.deepEqual(portraitFrame(portrait ? { ...adult, portrait } : adult), {
      x: 2.2,
      y: 3.488 - 0.105,
      scale: 1,
    })
  }
})
