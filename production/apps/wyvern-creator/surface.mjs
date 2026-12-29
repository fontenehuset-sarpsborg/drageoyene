import { Color, Float32BufferAttribute, SRGBColorSpace, Vector3 } from 'three'
import { finishes } from '../classic-horn-finish/catalogue.mjs'
import { paint, size } from '../classic-horn-finish/paint.mjs'
import { fields } from './registry.mjs'

// Draw one set of branches per material, preserving their four joint weights.
// Rows flow along a branch in rest space. Rounded seams share a sample.
export function layout(detail) {
  const g = detail.geometry,
    idx = g.index.array,
    p = g.getAttribute('position')
  const path = new Float32BufferAttribute(new Float32Array(p.count * 4), 4),
    temp = new Vector3()
  for (const { part, side, start, count, first, indices } of detail.userData.ranges) {
    if (detail.name === 'WyvernSpecials') {
      const root = new Vector3().fromBufferAttribute(p, start)
      let far = 0
      for (let i = start; i < start + count; i++)
        far = Math.max(far, temp.fromBufferAttribute(p, i).distanceTo(root))
      for (let i = start; i < start + count; i++) {
        temp.fromBufferAttribute(p, i).sub(root)
        path.setXYZW(i, temp.length() / Math.max(1e-6, far), temp.y, side * temp.z, fields.indexOf(part) + 1)
      }
      continue
    }
    const shape = detail.userData[part],
      channel = fields.indexOf(part) + 1
    const tip = start + count - 1,
      old = shape === 1 && channel <= 3,
      cap = old ? tip - 1 : start,
      base = old ? start : start + 1
    let span = 0
    for (let i = first; i < first + indices; i++) if (idx[i] === tip) span++
    const rings = (count - 2) / span
    if (
      !channel ||
      !Number.isInteger(shape) ||
      shape < 1 ||
      shape > 12 ||
      tip >= p.count ||
      span < 4 ||
      !Number.isInteger(rings) ||
      rings < 2
    )
      throw Error('Incompatible branch')
    let total = 0,
      prev = null
    const distance = []
    for (let i = 0; i <= rings; i++) {
      const ctr = new Vector3()
      if (i === rings) ctr.fromBufferAttribute(p, tip)
      else {
        for (let j = 0; j < span; j++) ctr.add(temp.fromBufferAttribute(p, base + i * span + j))
        ctr.divideScalar(span)
      }
      if (prev) total += ctr.distanceTo(prev)
      distance.push(total)
      prev = ctr
    }
    if (!(total > 1e-6)) throw Error('No length on branch')
    path.setXYZW(cap, 0, 0, 0, channel)
    path.setXYZW(tip, 1, 0, 0, channel)
    for (let i = 0; i < rings; i++) {
      for (let j = 0; j < span; j++) {
        const phi = 2 * Math.PI * (j / span + 0.015)
        path.setXYZW(
          base + i * span + j,
          distance[i] / total,
          Math.cos(phi) * (side < 0 && !old ? -1 : 1),
          Math.sin(phi),
          channel,
        )
      }
    }
  }
  return path
}

const maps = new Map()
const cache = new WeakMap()
function layers(g, item) {
  let layer = cache.get(g)
  if (layer) return layer
  const rough = new Float32BufferAttribute(new Float32Array(g.attributes.color.count * 2), 2)
  g.setAttribute('wyvernGrain', rough)
  layer = { raw: g.attributes.color.clone(), path: layout(item), rough, signature: null }
  cache.set(g, layer)
  return layer
}
function paintBranch(material) {
  material.customProgramCacheKey = () => 'wyvern-finish-v1'
  material.onBeforeCompile = (shader) => {
    shader.vertexShader =
      'attribute vec2 wyvernGrain; varying vec2 wrGrain;\n' +
      shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nwrGrain=wyvernGrain;')
    shader.fragmentShader =
      'varying vec2 wrGrain;\n' +
      shader.fragmentShader.replace(
        '#include <metalnessmap_fragment>',
        '#include <metalnessmap_fragment>\nroughnessFactor=wrGrain.x;metalnessFactor=wrGrain.y;',
      )
  }
  material.needsUpdate = true
}
export function dress(item, values) {
  const g = item.geometry
  const layer = layers(g, item)
  const { path, raw, rough } = layer
  const key = fields.map((k) => values[k + 'Mat']).join('/')
  if (layer.signature === key) return
  if (layer.signature === null) paintBranch(item.material)
  const color = g.attributes.color
  const rgb = new Color()
  for (const { part, start, count } of item.userData.ranges) {
    const choice = values[part + 'Mat']
    if (choice === 'original') {
      for (let i = start; i < start + count; i++) {
        color.copyAt(i, raw, i)
        rough.setXY(i, item.material.roughness, item.material.metalness)
      }
      continue
    }
    if (!maps.has(choice)) {
      if (!finishes.some((f) => f.key === choice)) throw Error('Unknown Wyvern finish')
      maps.set(choice, paint(choice))
    }
    const map = maps.get(choice)
    for (let i = start; i < start + count; i++) {
      const az = Math.atan2(path.getZ(i), path.getY(i)) / (Math.PI * 2)
      const u = Math.floor((1 + az) * size) % size
      const v = Math.min(size - 1, Math.floor(path.getX(i) * size))
      const k = 4 * (v * size + u)
      rgb.setRGB(map.color[k] / 255, map.color[k + 1] / 255, map.color[k + 2] / 255, SRGBColorSpace)
      color.setXYZ(i, rgb.r, rgb.g, rgb.b)
      rough.setXY(i, map.color[k + 3] / 255, map.extra[k + 2] / 255)
    }
  }
  rough.needsUpdate = color.needsUpdate = true
  layer.signature = key
}
