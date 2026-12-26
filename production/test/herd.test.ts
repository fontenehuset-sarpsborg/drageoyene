import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import { closure } from '../apps/playground/blink.ts'
import { actor } from '../apps/playground/herd.ts'

/** One bone that stands at 1 in every clip and at 0 only in the shape it was made in. */
function puppet() {
  const scene = new T.Group()
  const bone = new T.Bone()
  bone.name = 'hips'
  const mesh = new T.SkinnedMesh(new T.BufferGeometry(), new T.MeshStandardMaterial())
  mesh.add(bone)
  mesh.bind(new T.Skeleton([bone]))
  scene.add(mesh)
  const clip = (name: string) =>
    new T.AnimationClip(name, 1, [new T.VectorKeyframeTrack('hips.position', [0, 1], [0, 1, 0, 0, 1, 0])])
  return { scene, clips: [clip('idle'), clip('bite')], walkSpeed: 1 }
}

test('a bite goes over into rest without falling back to the shape the dragon was made in', () => {
  const a = actor(puppet())
  const height = () => a.root.getObjectByName('hips')?.position.y ?? 0
  a.play('bite')
  let lowest = 1
  for (let t = 0; t < 1.6; t += 1 / 60) {
    a.update(1 / 60)
    lowest = Math.min(lowest, height())
  }
  assert.ok(lowest > 0.99, `sank to ${lowest.toFixed(2)}`)
})

test('walking chosen late in a bite is not taken over by rest', () => {
  for (const chosen of [0.5, 0.85, 0.95]) {
    const p = puppet()
    const walk = p.clips[0]?.clone()
    assert.ok(walk)
    walk.name = 'walk'
    walk.tracks = [new T.VectorKeyframeTrack('hips.position', [0, 1], [0, 3, 0, 0, 3, 0])]
    const a = actor({ ...p, clips: [...p.clips, walk] })
    a.play('bite')
    for (let t = 0; t < 2.5; t += 1 / 60) {
      if (t < chosen && t + 1 / 60 >= chosen) a.play('walk')
      a.update(1 / 60)
    }
    assert.equal(a.root.getObjectByName('hips')?.position.y, 3, `chosen at ${chosen}`)
  }
})

test('an actor that leaves gives its bones back', () => {
  const a = actor(puppet())
  let freed = 0
  a.root.traverse((o) => {
    if (o instanceof T.SkinnedMesh) {
      const dispose = o.skeleton.dispose.bind(o.skeleton)
      o.skeleton.dispose = () => {
        freed++
        dispose()
      }
    }
  })
  a.stop()
  assert.equal(freed, 1)
})

test('a blink closes both lids promptly and releases more slowly', () => {
  assert.equal(closure(-1), 0)
  assert.equal(closure(0), 0)
  assert.equal(closure(0.0425), 0.5)
  assert.equal(closure(0.085), 1)
  assert.equal(closure(0.135), 1)
  assert.ok(Math.abs(closure(0.1975) - 0.5) < 1e-6)
  assert.equal(closure(0.26), 0)
  assert.equal(closure(10), 0)
})

test('blinking follows one actor without changing the source material or the other actors', () => {
  const p = puppet()
  const eyes = { center: [0, 0], radii: [0.3, 0.2], slope: 0, side: 0.08, color: '#ce3c1e' }
  const a = actor({ ...p, eyes }),
    b = actor({ ...p, eyes }),
    plain = actor(p)
  const mesh = (root: T.Object3D) =>
    root.children[0] as T.SkinnedMesh<T.BufferGeometry, T.MeshStandardMaterial>
  const read = (m: T.MeshStandardMaterial) => {
    const shader = {
      uniforms: {},
      vertexShader: T.ShaderLib.standard.vertexShader,
      fragmentShader: T.ShaderLib.standard.fragmentShader,
    } as T.WebGLProgramParametersWithUniforms
    m.onBeforeCompile(shader, {} as T.WebGLRenderer)
    assert.ok(shader.fragmentShader.includes('float cover'))
    assert.ok(shader.vertexShader.includes('vLid ='))
    return shader.uniforms.blinkAmount
  }
  const mat = mesh(a.root).material
  assert.equal(mesh(plain.root).material, mesh(p.scene).material)
  assert.notEqual(mat, mesh(p.scene).material)
  assert.notEqual(mat, mesh(b.root).material)
  const u = read(mat),
    v = read(mesh(b.root).material)
  assert.ok(u && v)
  a.blink()
  a.update(0.1)
  b.update(0.1)
  assert.equal(u.value, 1)
  assert.equal(v.value, 0)
  a.update(0.2)
  b.update(2.6)
  assert.equal(u.value, 0)
  assert.equal(v.value, 1)
  let disposed = false
  mat.addEventListener('dispose', () => {
    disposed = true
  })
  a.stop()
  assert.ok(disposed)
  b.stop()
  plain.stop()
})

test('an added one-shot fires once, can be interrupted or replayed and returns to idle', () => {
  const p = puppet()
  const name = 'tail-swipe'
  p.clips.push(
    new T.AnimationClip(name, 2, [new T.VectorKeyframeTrack('hips.position', [0, 2], [0, 2, 0, 0, 2, 0])]),
  )
  const hits: string[] = []
  const a = actor({ ...p, motions: [{ name, seconds: 2, loop: false, hitAt: 0.46 }] }, false, (n) =>
    hits.push(n),
  )
  a.play(name)
  a.update(0.91)
  a.play('idle')
  a.update(0.15)
  assert.equal(hits.length, 0)
  a.play(name)
  a.update(0.91)
  assert.equal(hits.length, 0)
  a.update(0.02)
  assert.deepEqual(hits, [name])
  a.update(0.8)
  assert.equal(a.playing, name)
  a.update(0.4)
  assert.equal(a.playing, 'idle')
  a.play(name)
  a.update(2.1)
  a.update(5)
  assert.deepEqual(hits, [name, name])
  assert.equal(a.playing, 'idle')
  a.stop()
})
