import { Color, Vector3 } from 'three'
import { design as hornSpec, horns } from '../classic-horns/designs.mjs'
import { sculpt as hornShape } from '../classic-horns/sculpt.mjs'
import { design as maneSpec, manes } from '../classic-manes/designs.mjs'
import { sculpt as maneShape } from '../classic-manes/sculpt.mjs'
import { design as ridgeSpec, ridges } from '../classic-ridges/designs.mjs'
import { sculpt as ridgeShape, sockets } from '../classic-ridges/sculpt.mjs'
import { tips } from '../classic-tailtips/designs.mjs'
import { count, first, seam, sculpt as tipShape } from '../classic-tailtips/sculpt.mjs'
import { profiles } from '../dragon-creator-model/index.mjs'
import { feet, wings } from './profiles.mjs'

export const catalogue = { horn: horns, mane: manes, ridge: ridges, tip: tips, wing: wings, foot: feet }
export const reference = {
  id: 'reference',
  name: 'adult-parts.glb',
  sha256: profiles.find((p) => p.id === 'adult-parts').sha256,
}
const cache = new WeakMap()
const key = (id) => (id?.startsWith('lib-') ? id.slice(4) : null)

// The Creator gives us only bytes matched to the exact adult-parts digest.
// Read its original sockets and triangles without decoding a second scene,
// loading textures or exposing any model data outside this page.
export function readReference(bytes) {
  if (!bytes) return null
  if (cache.has(bytes)) return cache.get(bytes)
  const header = new DataView(bytes)
  const size = header.getUint32(12, true)
  const data = JSON.parse(new TextDecoder().decode(new Uint8Array(bytes, 20, size)))
  const m = data.meshes[0].primitives[0]
  function view(id, n, type, ArrayType) {
    const a = data.accessors[id]
    const block = data.bufferViews[a.bufferView]
    if (a.componentType !== type || block.byteLength !== n * ArrayType.BYTES_PER_ELEMENT || block.byteStride)
      throw new Error('Wrong Classic parts layout')
    return new ArrayType(bytes, 28 + size + (block.byteOffset ?? 0), n)
  }
  const pos = view(m.attributes.POSITION, 14007 * 3, 5126, Float32Array)
  const normal = view(m.attributes.NORMAL, 14007 * 3, 5126, Float32Array)
  const index = view(m.indices, 21106 * 3, 5123, Uint16Array)
  const vec = (i) => new Vector3().fromArray(pos, 3 * i)
  function piece(start, end) {
    return {
      source: pos.subarray(start * 3, end * 3),
      normals: normal.subarray(start * 3, end * 3),
      faces: Array.from(
        index.filter((i) => i >= start && i < end),
        (i) => i - start,
      ),
    }
  }
  const mane = piece(10547, 12203)
  const ridge = piece(12203, 13995)
  const horn = piece(8795, 9671)
  const antler = {
    vertices: Array.from({ length: 876 }, (_, i) => vec(i + 8795)),
    triangles: horn.faces,
  }
  const locks = Array.from({ length: 18 }, (_, k) =>
    mane.faces.filter((i) => Math.floor(i / 92) === k).map((i) => i % 92),
  )
  const plates = Array.from({ length: 14 }, (_, k) =>
    ridge.faces.filter((i) => Math.floor(i / 128) === k).map((i) => i % 128),
  )
  const slots = sockets(ridge.source, plates, ridge.normals)
  const tail = index.filter((i) => i >= seam || (i >= first && i < first + count))
  const library = {
    trunk: index.filter((i) => i < first),
    horn: (id) => (id === 'antler' ? antler : hornShape(hornSpec(id))),
    mane: (id) => ({
      locks,
      points: maneShape(mane.source, mane.normals, mane.faces, maneSpec(id), 0, 0).position,
    }),
    ridge: (id) => ({
      plates,
      slots,
      points: ridgeShape(slots, ridgeSpec(id), 0, 0).position,
    }),
    tip(id) {
      const shape = id === 'classic' ? null : tipShape(id, 0, 0)
      const vertices = Array.from({ length: 12 }, (_, i) => vec(seam + i))
      for (let i = 0; i < (shape ? 12 : count); i++) vertices.push(vec(first + i))
      if (shape) vertices.push(...shape.vertices)
      const triangles = Array.from(shape?.indices ?? tail, (i) => (i >= seam ? i - seam : i - first + 12))
      return { vertices, triangles }
    },
  }
  cache.set(bytes, library)
  return library
}

const color = (dark, light) => {
  const a = new Color(dark),
    b = new Color(light)
  return (t) => a.clone().lerp(b, Math.max(0, Math.min(1, t)))
}
const ivory = color(0xcd7d38, 0xffedc5)
const fire = color(0xa6182b, 0xffa235)
const sun = color(0xd33d20, 0xffda6a)
const vertex = (a, i) => new Vector3().fromArray(a, i * 3)

function hornsFor(sink, fit, library, id, ring) {
  const { vertices, triangles } = library.horn(id)
  const [x, y, z, s] = fit.collar
  for (const side of [-1, 1]) {
    const points = vertices.map(
      (v) => new Vector3(x + s * (v.x - 1.84), y + s * (v.y - 4.12), side * (z + s * (v.z - 0.52))),
    )
    const root = new Vector3(x, y, side * z)
    sink.surface(root, points, triangles, (v) => ivory(v.distanceTo(root) / (1.12 * s)), side < 0)
    if (ring) {
      const [px, py, pz, radius] = hornSpec(id).path?.[0] ?? [1.76, 4.19, 0.562, 0.19]
      const middle = new Vector3(x + s * (px - 1.84), y + s * (py - 4.12), side * (z + s * (pz - 0.52)))
      const axis = new Vector3(px - 1.906, py - 4.042, side * (pz - 0.441)).normalize()
      ring(middle, points, triangles, axis, s * radius)
    }
  }
}

function maneFor(sink, fit, library, id) {
  const { locks, points } = library.mane(id)
  const [x, y, scale] = fit.nape
  for (const [k, faces] of locks.entries()) {
    const lock = Array.from({ length: 92 }, (_, i) => {
      const v = vertex(points, k * 92 + i)
      return new Vector3(x + (v.x - 1.65) * scale, y + (v.y - 3.68) * scale, v.z * scale)
    })
    const root = lock
      .slice(0, 10)
      .reduce((v, p) => v.add(p), new Vector3())
      .multiplyScalar(0.1)
    sink.surface(root, lock, faces, (v) => fire(v.distanceTo(root) / (1.4 * scale)))
  }
}

function platesFor(sink, fit, library, id) {
  const { plates, slots, points } = library.ridge(id)
  for (const [k, faces] of plates.entries()) {
    const { center } = slots[k]
    const u = Math.max(0, Math.min(1, (0.247 - center.x) / 1.391)) * (fit.ridge.length - 1)
    const i = Math.min(fit.ridge.length - 2, Math.floor(u))
    const [x, y, size] = fit.ridge[i].map((v, j) => v + (u - i) * (fit.ridge[i + 1][j] - v))
    const scale = fit.flame ? 1 : fit.ridge[0][2] / 0.59
    const root = fit.flame ? center : new Vector3(x, y - 0.085 * size, center.z * scale)
    const plate = Array.from({ length: 128 }, (_, j) =>
      vertex(points, k * 128 + j)
        .sub(center)
        .multiplyScalar(scale)
        .add(root),
    )
    sink.surface(root, plate, faces, (v) => sun(v.distanceTo(root) / (0.79 * scale)))
  }
}

function tipFor(sink, fit, library, id) {
  const { vertices, triangles } = library.tip(id)
  const [x, y, scale, angle] = fit.tailFrame
  const c = Math.cos(angle),
    s = Math.sin(angle)
  const root = new Vector3(x, y, 0)
  const points = vertices.map((v) => {
    const dx = (v.x + 2.307) * scale,
      dy = (v.y - 2.557) * scale
    return new Vector3(x + c * dx - s * dy, y + s * dx + c * dy, scale * v.z)
  })
  sink.surface(root, points, triangles, (v) => sun(v.distanceTo(root) / (scale * 1.23)))
}

export function addLibrary(sink, fit, values, library, ring) {
  if (!library) return
  if (key(values.horn)) hornsFor(sink, fit, library, key(values.horn), values.ring && ring)
  if (key(values.mane)) maneFor(sink, fit, library, key(values.mane))
  if (key(values.ridge)) platesFor(sink, fit, library, key(values.ridge))
  if (key(values.tip)) tipFor(sink, fit, library, key(values.tip))
}

// The original adult includes the flame in its body index. Use the exact
// author-supplied, flame-free body triangles on the controller's clone for
// a library tip. The seam coordinates are the same on both originals.
export function tailLayer(geometry, fit, library) {
  if (!fit.flame || !library) return () => {}
  const index = geometry.index
  const all = index.array.slice()
  const range = { ...geometry.drawRange }
  let hidden = false
  return (id) => {
    if (Boolean(key(id)) === hidden) return
    hidden = !hidden
    index.array.set(hidden ? library.trunk : all)
    index.needsUpdate = true
    geometry.setDrawRange(hidden ? 0 : range.start, hidden ? library.trunk.length : range.count)
  }
}
