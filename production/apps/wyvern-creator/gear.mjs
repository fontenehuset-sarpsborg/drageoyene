// Havbris equipment. Intersect the bind surface once, then follow real triangle
// corners after muscles, morph targets, jaw and skeletal animation. One draw.
const palettes = [
  ['#143e60', '#ffbe57', '#75ffed'],
  ['#462858', '#ffd48e', '#ff6982'],
  ['#007980', '#e4fcfc', '#ffcf44'],
]
const ids = ['tide', 'sun', 'ice']
const rows = [
  ['brow', 'Pannestein', 'Havdråpe', 'Solstjerne', 'Iskrystall'],
  ['ear', 'Ørepynt', 'Fjærestein', 'Korallstjerne', 'Snøperle'],
  ['clasp', 'Halsspenne', 'Sjøglass', 'Stjerneskjell', 'Polarlys'],
  ['fin', 'Halepynt', 'Dypvann', 'Komet', 'Frostskjell'],
  ['scarf', 'Skjerf', 'Loskrage', 'Svalestjert', 'Stormkrage'],
  ['sash', 'Skuldersjal', 'Havbånd', 'Vindrose', 'Snøkrage'],
  ['cuffs', 'Beinbånd', 'Strandbånd', 'Vimpel', 'Vinterull'],
  ['ribbon', 'Halebånd', 'Knute', 'Kongeseil', 'Bris'],
  ['breast', 'Brystplate', 'Kjøl', 'Solskjold', 'Isbryter'],
  ['shoulder', 'Vingeskjold', 'Bølgebryter', 'Baug', 'Isflak'],
  ['guards', 'Armskinner', 'Dypblå', 'Brennende sol', 'Isklør'],
  ['leg', 'Lårplater', 'Sjøgrønn', 'Korall', 'Hvitkant'],
]
const slots = rows.map(([id, name, ...choices], i) => ({
  id: 'kit' + id,
  part: id,
  name,
  category: ['jewelry', 'clothes', 'armor'][Math.floor(i / 4)],
  choices,
}))
export const gearFeatures = slots.flatMap(({ id, name, choices, category }) => {
  const tab = { category, group: name }
  const on = (v) => !!v[id] && v[id] !== 'none'
  return [
    {
      ...tab,
      id,
      name,
      neutral: 'none',
      type: 'choice',
      options: [
        { id: 'none', name: 'Ingen' },
        ...choices.map((n, i) => ({ id: ids[i], name: n, colors: palettes[i] })),
      ],
    },
    { ...tab, id: id + 'Dye', name: 'Egne farger', type: 'toggle', neutral: false, when: on },
    ...[category === 'clothes' ? 'Stoff' : 'Metall', 'Kant', 'Detalj'].map((n, i) => ({
      ...tab,
      id: id + i,
      type: 'color',
      name: n,
      neutral: palettes[0][i],
      swatches: palettes.flat(),
      when: (v) => on(v) && v[id + 'Dye'],
    })),
  ]
})
export function gearPatch(index) {
  const list = index === 0 ? [0, 3, 4, 8, 10] : [index % 4, 4 + ((index + 1) % 4), 8 + ((index + 2) % 4)]
  return Object.fromEntries(slots.map(({ id }, n) => [id, list.includes(n) ? ids[index % 3] : 'none']))
}

// Contact searches in standing-height units. Front plates and lateral studs
// use different projection axes. The adult wing skin is a separate mesh.
const fits = {
  baby: [
    [0.31, 0.839, 0, 0.037],
    [0.123, 0.59, 0.25, 0.022],
    [0.26, 0.394, 0, 0.026],
    [-0.434, 0.621, 0, 0.029],
    [0.24, 0.458, 0, 0.014],
    [0.22, 0.346, 0, 0.021],
    [-0.026, 0.143, 0.17, 0.017],
    [-0.427, 0.473, 0, 0.018],
    [0.22, 0.268, 0, 0.087],
    [0.004, 0.43, 0.242, 0.046],
    [0.181, 0.213, 0.407, 0.033],
    [0.002, 0.218, 0.18, 0.046],
  ],
  young: [
    [0.36, 0.857, 0, 0.023],
    [0.26, 0.728, 0.16, 0.018],
    [0.325, 0.543, 0, 0.022],
    [-0.414, 0.743, 0, 0.023],
    [0.318, 0.62, 0, 0.026],
    [0.3, 0.487, 0, 0.022],
    [0.06, 0.158, 0.109, 0.021],
    [-0.445, 0.54, 0, 0.017],
    [0.292, 0.393, 0, 0.073],
    [0.148, 0.535, 0.186, 0.039],
    [0.32, 0.26, 0.378, 0.029],
    [0.119, 0.263, 0.121, 0.043],
  ],
  adult: [
    [0.38, 0.839, 0, 0.024],
    [0.302, 0.704, 0.136, 0.019],
    [0.32, 0.534, 0, 0.023],
    [-0.457, 0.573, -0.05, 0.023],
    [0.32, 0.59, 0, 0.022],
    [0.3, 0.469, 0, 0.021],
    [0.168, 0.157, 0.119, 0.02],
    [-0.445, 0.446, -0.049, 0.015],
    [0.31, 0.372, 0, 0.074],
    [0.237, 0.5, 0.215, 0.041],
    [0.38, 0.244, 0.376, 0.028],
    [0.196, 0.267, 0.127, 0.043],
  ],
}
const tau = Math.PI * 2

export function attachGear({ mesh, scene, profile, controller, THREE: T }) {
  const fit = fits[profile.id.split('-').at(-1)]
  const body = controller?.original?.body ?? mesh.geometry
  const wing = scene.getObjectByName('Fitted') ?? mesh
  const high = body.boundingBox?.max.y ?? new T.Box3().setFromBufferAttribute(body.attributes.position).max.y
  const plain = new T.MeshStandardMaterial({ color: 0xc9c4bd, roughness: 0.87, side: T.DoubleSide })
  const paint = new T.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.5,
    metalness: 0.13,
    side: T.DoubleSide,
  })
  const gear = new T.Mesh(undefined, paint)
  gear.name = 'WyvernGear'
  gear.visible = false
  gear.frustumCulled = false
  mesh.add(gear)
  const probes = new Map()
  for (const [target, g] of [
    [mesh, body],
    [wing, controller?.original?.wing ?? wing.geometry],
  ]) {
    if (probes.has(target)) continue
    const vertices = Array.from({ length: g.attributes.position.count }, (_, i) =>
      new T.Vector3().fromBufferAttribute(g.attributes.position, i),
    )
    // Every garment probe lies in a horizontal plane. Bin that reference
    // skin by height so switching pieces does not scan the whole model.
    const bins = Array.from({ length: 65 }, () => [])
    for (let i = 0; i < g.index.count; i += 3) {
      const a = g.index.getX(i),
        b = g.index.getX(i + 1),
        c = g.index.getX(i + 2)
      const heights = [a, b, c].map((j) => Math.floor((64 * vertices[j].y) / high))
      const tri = { a, b, c }
      for (let k = Math.min(...heights); k <= Math.max(...heights); k++) bins[k]?.push(tri)
    }
    probes.set(target, { vertices, bins })
  }

  const vector = (x, y, z) => new T.Vector3(x, y, z)
  function pin(target, point, axis, inside = false) {
    const probe = probes.get(target)
    const direction = axis.clone().normalize()
    const start = point.clone().multiplyScalar(high)
    const origin = inside ? start : start.clone().addScaledVector(direction, high * 1.6)
    const ray = new T.Ray(origin, inside ? direction : direction.clone().negate())
    const at = (i) => probe.vertices[i],
      q = new T.Vector3(),
      contact = new T.Vector3()
    let closest = null,
      dist = Infinity
    for (const tri of probe.bins[Math.floor(point.y * 64)] ?? []) {
      if (!ray.intersectTriangle(at(tri.a), at(tri.b), at(tri.c), false, q)) continue
      const d = q.distanceToSquared(origin)
      if (d < dist) {
        dist = d
        closest = tri
        contact.copy(q)
      }
    }
    if (!closest) return null
    const { a, b, c } = closest
    const bary = T.Triangle.getBarycoord(contact, at(a), at(b), at(c), new T.Vector3())
    if (!bary) return null
    const normal = T.Triangle.getNormal(at(a), at(b), at(c), new T.Vector3())
    const sign = normal.dot(direction) < 0 ? -1 : 1
    const u = at(b).clone().sub(at(a)).normalize()
    const v = new T.Vector3().crossVectors(normal, u)
    return { target, a, b, c, bary, sign, base: contact.divideScalar(high), u, v, normal }
  }
  const cache = new Map()
  function create(n, style) {
    const key = n * 3 + style
    if (cache.has(key)) return cache.get(key)
    const [x, y, z, size] = fit[n]
    const points = [],
      faces = [],
      inks = []
    const add = (anchor, depth, color, delta) => {
      const local = delta ? vector(delta.dot(anchor.u), delta.dot(anchor.v), delta.dot(anchor.normal)) : null
      points.push({ anchor, depth: depth * high, delta: local })
      inks.push(color)
      return points.length - 1
    }
    function join(prev, row, open = false) {
      if (!prev) return
      for (let i = 0; i < row.length - (open ? 1 : 0); i++) {
        const k = (i + 1) % row.length
        faces.push(prev[i], row[i], row[k], prev[i], row[k], prev[k])
      }
    }
    const pair = [1, 6, 9, 10, 11].includes(n)
    for (const side of pair || n === 3 ? [1, -1] : [1]) {
      const origin = vector(x, y, pair ? z * side : z)
      const target = n === 9 || n === 10 ? wing : mesh
      if (n >= 4 && n <= 7) {
        // Rounded cuffs, sunk into the skin on both edges.
        const N = n === 6 ? 10 : 16
        let prior
        for (const [rise, depth, color] of [
          [-1, -0.004, 1],
          [-0.85, 0.009, 1],
          [-0.57, 0.01, 0],
          [0.55, 0.01, 0],
          [0.84, 0.009, 2],
          [1, -0.004, 1],
        ]) {
          const row = []
          for (let i = 0; i < N; i++) {
            const a =
              n === 5 ? 2.25 * (i / (N - 1) - 0.5) : n === 4 ? 4.5 * (i / (N - 1) - 0.5) : (tau * i) / N
            const out = vector(Math.cos(a), 0, Math.sin(a))
            const drop = [0.11 * Math.cos(a), 0.52 * Math.cos(2 * a), 0.29 * Math.cos(4 * a)][style]
            const p = origin.clone()
            p.y += (rise - drop) * size
            const hit = pin(target, p, out, true) ?? pin(target, origin, out, true)
            if (!hit) throw Error('No band contact ' + n + ' ' + i)
            row.push(add(hit, depth, color))
          }
          join(prior, row, n === 4 || n === 5)
          prior = row
        }
      } else {
        const lateral = n === 1 || n === 3
        const axis = lateral ? vector(0, 0, side) : vector(1, 0, 0)
        const along = lateral ? vector(-side, 0, 0) : vector(0, 0, 1)
        const center = pin(target, origin, axis, n === 11)
        if (!center) throw Error('No shield contact ' + n)
        const N = [6, 10, 8][style]
        const crown = n < 4 ? 0.64 : 0.42
        const top = add(center, size * crown, 2)
        // Faceted inset, contrasting trim and an embedded lower edge.
        let prior
        for (const [width, depth, color] of [
          [0.36, crown * 0.63, 2],
          [0.71, crown * 0.42, 0],
          [0.93, 0.13, 1],
          [1.02, -0.13, 0],
        ]) {
          const row = []
          for (let i = 0; i < N; i++) {
            const a = (tau * i) / N
            const radius = size * width * (style === 1 && i % 2 ? 0.71 : 1)
            const h = Math.cos(a)
            const off = along
              .clone()
              .multiplyScalar(
                Math.sin(a) * radius * (style === 0 ? 0.78 + 0.27 * h : style === 1 ? 0.98 : 0.86),
              )
            off.y = radius * (style === 0 && h < 0 ? 1.13 : 1) * h
            if (n === 1 || n === 10) {
              off.z *= 0.69
              off.x *= 0.69
              off.y *= 1.22
            }
            if (n === 9) {
              off.z *= 1.09
              off.y *= 0.74
            }
            if (n === 11) off.z *= 0.79
            if (n === 3) off.x += off.y * 0.48
            if (n === 8) {
              off.z *= 1 + 0.18 * h
              off.y *= 0.955
            }
            const edge = pin(target, origin.clone().add(off), axis, n === 11)
            const mirrored = !!edge && edge.base.distanceTo(center.base) < size * (n === 8 ? 2.35 : 1.48)
            const idx = mirrored
              ? add(edge, depth * size, color)
              : add(center, depth * size, color, off.multiplyScalar(high))
            row.push(idx)
          }
          if (!prior) for (let i = 0; i < N; i++) faces.push(top, row[i], row[(i + 1) % N])
          else join(prior, row)
          prior = row
        }
      }
    }
    const built = { points, faces, inks }
    cache.set(key, built)
    return built
  }
  let anchors = [],
    sources = [],
    code = ''
  function apply(v) {
    const selected = slots
      .map(({ id }, n) => {
        const style = ids.indexOf(v[id])
        if (style === -1) return null
        const colors = v[id + 'Dye'] ? [0, 1, 2].map((i) => v[id + i]) : palettes[style]
        return { n, style, colors }
      })
      .filter(Boolean)
    const key = JSON.stringify(selected)
    if (key === code) return
    const next = new T.BufferGeometry(),
      indices = [],
      colors = [],
      pins = []
    for (const { n, style, colors: tones } of selected) {
      const item = create(n, style)
      const first = pins.length
      pins.push(...item.points)
      indices.push(...item.faces.map((i) => first + i))
      const paint = tones.map((t) => new T.Color(t))
      for (const c of item.inks) colors.push(...paint[c].toArray())
    }
    next.setIndex(indices)
    next.setAttribute(
      'position',
      new T.BufferAttribute(new Float32Array(pins.length * 3), 3).setUsage(T.DynamicDrawUsage),
    )
    next.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
    gear.geometry.dispose()
    gear.geometry = next
    gear.visible = !!pins.length
    // Many adjoining plates touch the same skin points. Sample a corner
    // only once per frame even at a UV seam or a cuff's paired borders.
    const used = new Map()
    sources = []
    anchors = pins.map(({ anchor, depth, delta }) => {
      const { target, a, b, c, bary, sign } = anchor
      if (!used.has(target)) used.set(target, new Map())
      const byId = used.get(target)
      function corner(index) {
        if (!byId.has(index)) {
          const point = new T.Vector3()
          sources.push({ target, index, point })
          byId.set(index, point)
        }
        return byId.get(index)
      }
      return { a: corner(a), b: corner(b), c: corner(c), bary, sign, depth, delta }
    })
    code = key
  }
  const U = new T.Vector3(),
    V = new T.Vector3(),
    normal = new T.Vector3(),
    P = new T.Vector3()
  function beforeRender({ clay }) {
    if (!gear.visible) return
    gear.material = clay ? plain : paint
    const p = gear.geometry.attributes.position
    for (const { target, index, point } of sources) target.getVertexPosition(index, point)
    for (let i = 0; i < anchors.length; i++) {
      const { a, b, c, bary, sign, depth, delta } = anchors[i]
      T.Triangle.getNormal(a, b, c, normal)
      P.copy(a)
        .multiplyScalar(bary.x)
        .addScaledVector(b, bary.y)
        .addScaledVector(c, bary.z)
        .addScaledVector(normal, depth * sign)
      if (delta) {
        U.subVectors(b, a).normalize()
        V.crossVectors(normal, U)
        P.addScaledVector(U, delta.x).addScaledVector(V, delta.y).addScaledVector(normal, delta.z)
      }
      p.setXYZ(i, P.x, P.y, P.z)
    }
    p.needsUpdate = true
    gear.geometry.computeVertexNormals()
  }
  return {
    apply,
    beforeRender,
    dispose() {
      gear.removeFromParent()
      gear.geometry.dispose()
      probes.clear()
      paint.dispose()
      plain.dispose()
      cache.clear()
    },
  }
}
