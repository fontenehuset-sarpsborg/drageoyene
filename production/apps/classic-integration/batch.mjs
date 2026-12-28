import { BufferAttribute, BufferGeometry, DynamicDrawUsage, Group, Matrix3, Matrix4, Mesh } from 'three'

// Give each dragon its own 4 × 3 colors in a single material. Keep the individual
// fragment shaders intact. The jewelry already carries tint on its vertices.
function paletteMaterial(parts, field) {
  const m = parts[0].material.clone()
  if (!field) return m
  const declaration = `uniform vec3 ${field}[12];`
  const colors = parts.flatMap((p) => p.material.uniforms[field].value)
  if (
    colors.length !== parts.length * 12 ||
    !m.vertexShader.includes(declaration) ||
    !m.vertexShader.includes('int k=')
  ) {
    m.dispose()
    throw new Error('Incompatible Classic palette')
  }
  m.uniforms[field].value = colors
  m.vertexShader = m.vertexShader
    .replace(declaration, `attribute float offsetColor; uniform vec3 ${field}[${colors.length}];`)
    .replace('int k=', 'int k=int(offsetColor)+')
  return m
}

function channel(actors, key, field) {
  const parts = actors.map((a) => a[key].object)
  const geometries = parts.map((p) => p.geometry)
  const material = paletteMaterial(parts, field)
  const g = new BufferGeometry()
  const object = new Mesh(g, material)
  object.name = `Shared ${key}`
  object.frustumCulled = false
  object.visible = false
  const size = geometries.reduce((n, b) => n + b.attributes.position.count, 0)
  const count = geometries.reduce((n, b) => n + b.index.count, 0)
  for (const [name, { itemSize }] of Object.entries(geometries[0].attributes)) {
    const attr = new BufferAttribute(new Float32Array(itemSize * size), itemSize)
    if (name === 'position' || name === 'normal') attr.setUsage(DynamicDrawUsage)
    g.setAttribute(name, attr)
  }
  if (field) g.setAttribute('offsetColor', new BufferAttribute(new Float32Array(size), 1))
  const index = size > 65535 ? new Uint32Array(count) : new Uint16Array(count)
  g.setIndex(new BufferAttribute(index, 1).setUsage(DynamicDrawUsage))
  let start = 0
  const slices = geometries.map((src, i) => {
    const n = src.attributes.position.count
    const offset = start
    start += n
    for (const [name, a] of Object.entries(src.attributes)) {
      if (name !== 'position' && name !== 'normal') g.attributes[name].array.set(a.array, offset * a.itemSize)
    }
    if (field) g.attributes.offsetColor.array.fill(12 * i, offset, start)
    const faces = index.constructor.from(src.index.array, (k) => k + offset)
    return { offset, faces, mask: parts[i].layers.mask, version: src.attributes.alloy?.version }
  })
  const mat = new Matrix4(),
    norm = new Matrix3()
  const output = g.attributes.position,
    normal = g.attributes.normal
  let prev = -1
  function update(inverse) {
    let mask = 0,
      written = 0
    for (let i = 0; i < parts.length; i++) {
      if (actors[i].group.visible && parts[i].visible) mask |= 1 << i
    }
    object.visible = !!mask
    for (let i = 0; i < parts.length; i++) {
      if (!(mask & (1 << i))) continue
      const src = geometries[i],
        slice = slices[i]
      if (src !== parts[i].geometry) throw new Error('Rebuild Classic batch after equipment changes')
      if (prev !== mask) index.set(slice.faces, written)
      written += slice.faces.length
      const tint = src.attributes.alloy
      if (tint && slice.version !== tint.version) {
        g.attributes.alloy.array.set(tint.array, slice.offset * 4)
        g.attributes.alloy.needsUpdate = true
        slice.version = tint.version
      }
      mat.multiplyMatrices(inverse, parts[i].matrixWorld)
      norm.getNormalMatrix(mat)
      const p = src.attributes.position.array,
        n = src.attributes.normal.array
      const m = mat.elements,
        l = norm.elements,
        v = output.array,
        u = normal.array
      for (let j = 0, k = 3 * slice.offset; j < p.length; j += 3, k += 3) {
        const x = p[j],
          y = p[j + 1],
          z = p[j + 2]
        v[k] = m[0] * x + m[4] * y + m[8] * z + m[12]
        v[k + 1] = m[1] * x + m[5] * y + m[9] * z + m[13]
        v[k + 2] = m[2] * x + m[6] * y + m[10] * z + m[14]
        const a = n[j],
          b = n[j + 1],
          c = n[j + 2]
        u[k] = l[0] * a + l[3] * b + l[6] * c
        u[k + 1] = l[1] * a + l[4] * b + l[7] * c
        u[k + 2] = l[2] * a + l[5] * b + l[8] * c
      }
    }
    if (prev !== mask) {
      g.setDrawRange(0, written)
      g.index.needsUpdate = true
      prev = mask
    }
    if (mask) output.needsUpdate = normal.needsUpdate = true
  }
  function dispose() {
    for (const [i, p] of parts.entries()) p.layers.mask = slices[i].mask
    g.dispose()
    material.dispose()
  }
  for (const p of parts) p.layers.disableAll()
  return { object, update, dispose }
}

// Fixed equipment for the rehearsal. A visibility change only repacks the index.
const active = new WeakSet()
export function createGearBatch(actors) {
  if (
    !Array.isArray(actors) ||
    actors.length < 1 ||
    actors.length > 10 ||
    new Set(actors).size !== actors.length ||
    actors.some((a) => active.has(a))
  )
    throw new RangeError('Expected 1–10 independent Classic actors')
  const object = new Group(),
    channels = [],
    inverse = new Matrix4()
  let dead = false
  function dispose() {
    if (dead) return
    dead = true
    object.removeFromParent()
    for (const ch of channels) ch.dispose()
    for (const a of actors) active.delete(a)
  }
  function update() {
    if (dead) throw new Error('Disposed Classic batch')
    object.updateWorldMatrix(true, false)
    inverse.copy(object.matrixWorld).invert()
    for (const ch of channels) ch.update(inverse)
  }
  try {
    for (const [name, field] of [
      ['armor', 'swatches'],
      ['clothes', 'threads'],
      ['jewelry', null],
    ]) {
      const ch = channel(actors, name, field)
      channels.push(ch)
      object.add(ch.object)
    }
    for (const a of actors) active.add(a)
    update()
    return { object, update, dispose }
  } catch (err) {
    dispose()
    throw err
  }
}
