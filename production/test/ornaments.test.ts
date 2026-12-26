import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import { createOrnaments } from '../apps/playground/ornaments.ts'

// Synthetic bind points only. The calibrated character stays in private storage.
function fixture() {
  const root = new T.Group()
  const head = new T.Bone(),
    hips = new T.Bone()
  head.name = 'head'
  head.position.set(1.93, 3.18, 0)
  hips.name = 'hips'
  hips.position.set(-0.32, 1.37, 0)
  const g = new T.BufferGeometry()
  const n = 3600
  const p = new T.Float32BufferAttribute(new Float32Array(n * 3), 3)
  const joints = new T.Uint16BufferAttribute(new Uint16Array(n * 4), 4)
  const weights = new T.Float32BufferAttribute(new Float32Array(n * 4), 4)
  for (let i = 0; i < n; i++) {
    p.setXYZ(i, i / n - 0.5, 2, 0)
    weights.setX(i, 1)
  }
  p.setXYZ(0, 1.35, 4.6, 0.79)
  p.setXYZ(1, 1.35, 4.6, -0.79)
  p.setXYZ(2, 1.5, 4.6, 0)
  p.setXYZ(3, -2.2, 4.4, 0.3)
  p.setXYZ(4, 2.35, 3.62, 0.5)
  g.setAttribute('position', p)
  g.setAttribute('skinWeight', weights)
  g.setAttribute('skinIndex', joints)
  g.setIndex([0, 1, 2, 2, 3, 4])
  const body = new T.SkinnedMesh(g, new T.MeshStandardMaterial())
  body.name = 'body'
  root.add(body, head, hips)
  root.updateMatrixWorld(true)
  body.bind(new T.Skeleton([hips, head]))
  root.position.set(-2, 1, 1)
  root.rotation.y = 0.48
  const original = p.array.slice()
  const kit = createOrnaments(root)
  const get = (name: string) => {
    const obj = root.getObjectByName(name)
    assert.ok(obj instanceof T.Mesh)
    return obj
  }
  return { root, head, hips, body, p, kit, original, get }
}

const looks = ['fire', 'tide', 'grove'] as const

test('all ornament combinations keep the current tail index and restore only the original horn tips', () => {
  const { root, body, p, kit, original } = fixture()
  const seen = new Set<T.Mesh>()
  const materials = new Set<T.Material>()
  let releases = 0
  for (const horns of looks)
    for (const neck of looks)
      for (const back of ['none', ...looks] as const) {
        body.geometry.setIndex(back === 'none' ? [0, 1, 2] : [0, 1, 2, 2, 3, 4])
        const index = body.geometry.index
        kit.select({ horns, neck, back })
        assert.equal(body.geometry.index, index)
        assert.deepEqual(p.array.slice(6), original.slice(6))
        assert.equal(p.getY(0) === original[1], horns === 'fire')
        assert.equal(p.getZ(0), -p.getZ(1))
        const visible: string[] = []
        root.traverseVisible((part) => {
          if (!(part instanceof T.Mesh) || part === body) return
          visible.push(part.name)
          if (seen.has(part)) return
          seen.add(part)
          materials.add(part.material)
          part.geometry.addEventListener('dispose', () => releases++)
          const points = part.geometry.getAttribute('position')
          assert.ok(points.count > 0)
          for (const a of Object.values(part.geometry.attributes) as T.BufferAttribute[]) {
            assert.equal(a.count, points.count)
            assert.ok(a.array.every(Number.isFinite))
          }
          assert.ok(part.geometry.index?.array.every((i: number) => i < points.count))
        })
        assert.deepEqual(
          visible.sort(),
          [
            ...(horns === 'fire' ? [] : [`horns-${horns}`]),
            ...(neck === 'fire' ? [] : [`neck-${neck}`]),
            ...(back === 'none' ? [] : [`back-${back}`]),
          ].sort(),
        )
      }
  assert.equal(seen.size, 7)
  assert.equal(materials.size, 1)
  for (const m of materials) m.addEventListener('dispose', () => releases++)
  p.setX(3, -2.5)
  original[9] = -2.5
  kit.dispose()
  assert.equal(releases, 8)
  for (const part of seen) assert.equal(part.parent, null)
  assert.deepEqual(p.array, original)
})

test('a moving head carries both ornaments and a bent back carries the ridge independently', () => {
  const { root, head, hips, body, kit, get } = fixture()
  kit.select({ horns: 'tide', neck: 'grove', back: 'fire' })
  const horns = get('horns-tide'),
    neck = get('neck-grove'),
    back = get('back-fire')
  assert.ok(back instanceof T.SkinnedMesh)
  assert.equal(back.skeleton, body.skeleton)
  const vertex = (m: T.Mesh) => m.getVertexPosition(0, new T.Vector3()).applyMatrix4(m.matrixWorld)
  root.updateMatrixWorld(true)
  const h = vertex(horns),
    n = vertex(neck),
    b = vertex(back)
  head.position.y += 1
  hips.position.y -= 0.3
  root.updateMatrixWorld(true)
  assert.ok(vertex(horns).distanceTo(h.setY(h.y + 1)) < 1e-6)
  assert.ok(vertex(neck).distanceTo(n.setY(n.y + 1)) < 1e-6)
  assert.ok(vertex(back).distanceTo(b.setY(b.y - 0.3)) < 1e-6)
  kit.pose(0.5)
  const angle = neck.rotation.z
  assert.notEqual(angle, 0)
  kit.pose(2.8)
  kit.pose(0.5)
  assert.equal(neck.rotation.z, angle)
  kit.dispose()
})

test('dorsal jets track the three openings through movement and slot changes', () => {
  const { root, hips, kit, get } = fixture()
  const study = { horns: 'steam', neck: 'steam', back: 'steam' } as const
  kit.select(study)
  const sample = () => {
    root.updateMatrixWorld(true)
    const tips: T.Vector3[] = []
    kit.sources((point, i) => {
      tips[i] = point.clone()
    })
    return tips
  }
  const initial = sample()
  assert.equal(initial.length, 3)
  assert.equal(new Set(initial.map((v) => v.x)).size, 3)
  for (const k of ['horns', 'neck', 'back']) {
    const g = get(`${k}-steam`).geometry
    assert.ok(g.getAttribute('position').array.every(Number.isFinite))
    assert.ok(g.getAttribute('normal').array.every(Number.isFinite))
  }
  hips.position.y += 0.33
  for (const [i, v] of sample().entries()) {
    const p = initial[i]
    assert.ok(p)
    assert.ok(v.distanceTo(p.setY(p.y + 0.33)) < 1e-6)
  }
  for (const back of ['fire', 'tide', 'grove', 'none'] as const) {
    kit.select({ ...study, back })
    assert.deepEqual(sample(), [])
  }
  kit.select(study)
  assert.equal(sample().length, 3)
  kit.dispose()
})
