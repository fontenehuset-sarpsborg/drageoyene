import { Vector3 } from 'three'
import { bindFinishedRidges } from '../classic-ridge-finish/material.mjs'
import { tips } from './designs.mjs'
import { count, first, lighting, resizeOriginal, sculpt, seam } from './sculpt.mjs'

export { tips }

function validate(recipe) {
  if (recipe?.version !== 1 || !tips.some((s) => s.id === recipe.id))
    throw new RangeError('Unknown Classic tip')
  const { id, length, width } = recipe
  for (const k of [length, width])
    if (!Number.isFinite(k) || Math.abs(k) > 1) throw new RangeError('Expected -1 to 1')
  return Object.freeze({ version: 1, id, length, width })
}
const inside = (i) => (i >= first && i < first + count) || (i >= seam && i < seam + 12)
const keys = ['position', 'normal', 'skinIndex', 'skinWeight', 'uv']
function separate(g) {
  const rest = [],
    faces = []
  const a = g.index.array
  let start = -1
  for (let i = 0; i < a.length; i += 3) {
    const x = a[i],
      y = a[i + 1],
      z = a[i + 2]
    if (inside(x) !== inside(y) || inside(x) !== inside(z)) throw new Error('Invalid Classic tip boundary')
    if (inside(x)) {
      if (start < 0) start = rest.length
      faces.push(x, y, z)
    } else rest.push(x, y, z)
  }
  if (faces.length !== 4500) throw new Error('Wrong Classic tip layout')
  return { faces, head: rest.slice(0, start), tail: rest.slice(start) }
}
// Local clearance for the last row of plates during the raised-tail bite.
// The measured limiting pose is not necessarily at the slider endpoints.
// Change the rest profile only when a part changes, never every frame.
function lean(ridge, tip) {
  const reach = Math.max(0, ridge.height, ridge.width)
  if (ridge.id === 'sail') {
    if (tip === 'fan') return 0.27 + 0.17 * Math.min(1, reach * 2.8)
    if (tip === 'crescent') return 0.12 + 0.145 * Math.min(1, reach * 2.4)
    return 0.105 + 0.1 * Math.min(1, reach * 2.4)
  }
  if (ridge.id === 'plates' && tip === 'fan') return 0.225
  if (ridge.id === 'classic' && tip === 'classic') return 0.071 * Math.min(1, reach * 2.4)
  return 0
}

export function bindTippedClassic(mesh, profile) {
  const body = bindFinishedRidges(mesh, profile)
  let geometry = mesh.geometry,
    dead = false,
    layout
  let state = validate({ version: 1, id: 'classic', length: 0, width: 0 })
  const original = {}
  try {
    layout = separate(geometry)
    for (const key of keys) {
      const a = geometry.attributes[key]
      original[key] = a.array.slice(first * a.itemSize, (first + count) * a.itemSize)
    }
  } catch (e) {
    body.dispose()
    throw e
  }
  function check() {
    if (dead || geometry !== mesh.geometry) throw new Error('Inactive Classic tip')
  }
  function write(next, rebuild) {
    const { position, normal, uv, skinIndex, skinWeight } = geometry.attributes
    const { id, length, width } = next
    const stock = id === 'classic'
    const model = stock ? null : sculpt(id, length, width)
    const faces = stock ? layout.faces : model.indices
    const source = (i) => new Vector3().fromArray(original.position, i * 3)
    const points = stock
      ? Array.from({ length: count }, (_, i) => resizeOriginal(source(i), length, width))
      : [...Array.from({ length: 12 }, (_, i) => source(i)), ...model.vertices]
    for (const key of keys) {
      const a = geometry.attributes[key]
      a.array.set(original[key], first * a.itemSize)
      a.needsUpdate = true
    }
    const q = lean(body.ridge.snapshot(), id)
    if (q)
      for (let k = 12; k < points.length; k++) {
        const v = points[k],
          h = Math.max(0, v.y - 2.62),
          t = Math.min(1, h / 0.18)
        v.x -= q * h * t * t * (3 - 2 * t)
      }
    if (!stock || length || width || q) {
      const normals = lighting(points, faces)
      const reference = stock
        ? lighting(
            Array.from({ length: count }, (_, i) => source(i)),
            faces,
          )
        : null
      for (let k = 12; k < count; k++) {
        const i = first + k,
          v = points[k] ?? points[0],
          n = normals[k] ?? normals[0]
        position.setXYZ(i, v.x, v.y, v.z)
        if (stock) {
          n.sub(reference[k])
            .add(new Vector3().fromArray(original.normal, 3 * k))
            .normalize()
        } else {
          // The first two rings are shared with the existing skin. Distal
          // vertices ride the last link. Blend through the neck only.
          const t = Math.max(0, Math.min(1, (v.y - 2.614) / 0.49))
          const w = 1 - 0.478 * (1 - t) ** 2
          skinIndex.setXYZW(i, 31, 30, 0, 0)
          skinWeight.setXYZW(i, w, 1 - w, 0, 0)
          uv.setXY(
            i,
            0.019 + 0.335 * Math.max(0, Math.min(1, (v.y - 2.614) / 1.58)),
            0.9375 + 0.054 * Math.max(-1, Math.min(1, (v.x + 2.282) / 0.69)),
          )
        }
        normal.setXYZ(i, n.x, n.y, n.z)
      }
    }
    if (rebuild) {
      geometry.dispose()
      geometry.setIndex([...layout.head, ...faces, ...layout.tail])
    }
    mesh.boundingBox = mesh.boundingSphere = geometry.boundingBox = geometry.boundingSphere = null
    state = next
  }
  function load(recipe) {
    check()
    const next = validate(recipe)
    if (next.id !== state.id || next.length !== state.length || next.width !== state.width)
      write(next, next.id !== state.id)
    return state
  }
  const tip = Object.freeze({
    get id() {
      return state.id
    },
    snapshot() {
      check()
      return state
    },
    load,
    select(id) {
      return load({ ...state, id })
    },
    resize(length, width) {
      return load({ ...state, length, width })
    },
  })
  // Horn swaps regenerate the whole index from the unmodified source.
  // Wing swaps replace the owned clone as well. Recover both cases.
  function preserve(fn) {
    check()
    const old = geometry.index
    try {
      return fn()
    } finally {
      if (mesh.geometry !== geometry || old !== mesh.geometry.index) {
        geometry = mesh.geometry
        layout = separate(geometry)
        write(state, state.id !== 'classic')
      }
    }
  }
  function setBack(recipe) {
    check()
    const q = lean(body.ridge.snapshot(), state.id)
    const next = body.ridge.load(recipe)
    if (q !== lean(next, state.id)) write(state, false)
    return next
  }
  const ridge = Object.freeze({
    get id() {
      return body.ridge.id
    },
    snapshot: body.ridge.snapshot,
    load: setBack,
    select: (id) => setBack({ ...body.ridge.snapshot(), id }),
    resize: (height, width) => setBack({ ...body.ridge.snapshot(), height, width }),
  })
  const horns = Object.freeze({
    get id() {
      return body.horns.id
    },
    snapshot: body.horns.snapshot,
    select: (id) => preserve(() => body.horns.select(id)),
    load: (r) => preserve(() => body.horns.load(r)),
    resize: (l, w) => preserve(() => body.horns.resize(l, w)),
  })
  return Object.freeze({
    ...body,
    ridge,
    tip,
    horns,
    selectWing: (id) => preserve(() => body.selectWing(id)),
    dispose() {
      if (!dead) {
        dead = true
        body.dispose()
      }
    },
  })
}
