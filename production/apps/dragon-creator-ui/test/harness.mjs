// Test entry. The same page, with handles on the window and a stand-in for
// the four-part adult when its private file is not available.
import * as T from 'three'
import { profiles } from '../../dragon-creator-model/index.mjs'
import { register } from '../features.mjs'
import { readOldText } from '../library.mjs'
import { start } from '../main.mjs'
import { assemble } from '../stage.mjs'

// Made-up modules a test wants in place before the page starts.
for (const m of window.waitingModules ?? []) register(m)
window.app = await start(document.getElementById('app'), { old: readOldText() })
window.THREE = T
window.register = register

// Simulated: a plain adult body plus simple shapes in the index ranges the
// model contract reserves for horns, mane, ridge and tail tip.
window.standIn = (made) => {
  const profile = profiles.find((p) => p.id === 'adult-parts')
  const source = made.mesh
  const total = 14007
  const from = source.geometry.attributes
  const n = from.position.count
  const geo = new T.BufferGeometry()
  const pos = new Float32Array(total * 3)
  const nor = new Float32Array(total * 3).fill(0.577)
  const uv = new Float32Array(total * 2)
  const si = new Uint16Array(total * 4)
  const sw = new Float32Array(total * 4)
  pos.set(from.position.array)
  nor.set(from.normal.array)
  uv.set(from.uv.array)
  for (let i = 0; i < n; i++)
    for (let k = 0; k < 4; k++) {
      si[i * 4 + k] = from.skinIndex.getComponent(i, k)
      sw[i * 4 + k] = from.skinWeight.getComponent(i, k)
    }
  const index = [...source.geometry.index.array]
  const bones = source.skeleton.bones
  const bone = (name) => bones.findIndex((b) => b.name.replace('.', '') === name)
  const cone = (at, count, x, y, z, dx, dy, dz, r, name) => {
    const b = bone(name)
    for (let i = 0; i < count; i++) {
      const t = i / (count - 1)
      const a = i * 0.9
      const w = r * (1 - t) + 0.004
      pos.set([x + dx * t + Math.cos(a) * w, y + dy * t, z + dz * t + Math.sin(a) * w], (at + i) * 3)
      si[(at + i) * 4] = b
      sw[(at + i) * 4] = 1
      if (i > 7) index.push(at + i, at + i - 1, at + i - 7, at + i, at + i - 7, at + i - 8)
    }
  }
  cone(
    8050,
    745,
    -2.6,
    2.6,
    0,
    0,
    0.9,
    0,
    0.2,
    bones.findLast((b) => /^tail/.test(b.name)).name.replace('.', ''),
  )
  for (const [k, s] of [
    [0, -1],
    [1, 1],
  ])
    cone(8795 + k * 876, 876, 1.93, 3.94, s * 0.48, -0.5, 0.8, s * 0.3, 0.17, 'head')
  for (let k = 0; k < 18; k++)
    cone(
      10547 + k * 92,
      92,
      1.1 - (k % 6) * 0.12,
      3.7 - (k % 6) * 0.3,
      ((k % 3) - 1) * 0.2,
      -0.5,
      0.15,
      0,
      0.1,
      'neck2',
    )
  for (let k = 0; k < 14; k++)
    cone(12203 + k * 128, 128, 0.6 - k * 0.17, 2.55, 0, -0.1, 0.45, 0, 0.09, 'chest')
  while (index.length < 21106 * 3) index.push(0, 0, 0)
  index.length = 21106 * 3
  geo.setAttribute('position', new T.BufferAttribute(pos, 3))
  geo.setAttribute('normal', new T.BufferAttribute(nor, 3))
  geo.setAttribute('uv', new T.BufferAttribute(uv, 2))
  geo.setAttribute('skinIndex', new T.BufferAttribute(si, 4))
  geo.setAttribute('skinWeight', new T.BufferAttribute(sw, 4))
  geo.setIndex(index)
  while (bones.length < 60) {
    const b = new T.Bone()
    bones[0].add(b)
    bones.push(b)
  }
  const inverses = source.skeleton.boneInverses
  while (inverses.length < 60) inverses.push(new T.Matrix4())
  const mesh = new T.SkinnedMesh(geo, new T.MeshStandardMaterial())
  mesh.name = 'body'
  mesh.morphTargetInfluences = undefined
  source.parent.add(mesh)
  mesh.bind(new T.Skeleton(bones, inverses), source.bindMatrix)
  source.removeFromParent()
  for (const clip of made.animations)
    clip.tracks = clip.tracks.filter((t) => !t.name.endsWith('morphTargetInfluences'))
  return assemble(made.scene, mesh, made.animations, profile)
}
