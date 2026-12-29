import {
  BufferGeometry,
  Color,
  DoubleSide,
  Float32BufferAttribute,
  MeshStandardMaterial,
  SkinnedMesh,
  Uint16BufferAttribute,
  Vector3,
} from 'three'

const dyes = [
  ['#155586', '#ffc15c', '#baffec'],
  ['#92365a', '#ffc296', '#ffe7b7'],
  ['#0d545a', '#92d5d7', '#47ffc6'],
]
const styles = ['royal', 'dawn', 'kelp']
const labels = {
  jewelry: ['Kongelig', 'Soloppgang', 'Sjøglass'],
  clothes: ['Fløyel', 'Silke', 'Havlin'],
  armor: ['Gullskjold', 'Morgenrød', 'Sjøstål'],
}
// Distinct lateral channels. Leave the ventral scales, dorsal fins and the
// inner bend of the neck clear. Coordinates are lengths along the chain.
const pieces = [
  ['clasp', 'Halsspenne', 'jewelry', 7.8, 0.77],
  ['pin', 'Brystnål', 'jewelry', 10, 0.65],
  ['seal', 'Segl', 'jewelry', 22, 0.88],
  ['pearl', 'Haleperle', 'jewelry', 36, 0.48],
  ['tie', 'Silkebånd', 'clothes', 5.8, 0.76],
  ['sash', 'Livbånd', 'clothes', 16.8, 1.26],
  ['woven', 'Sadelduk', 'clothes', 19.6, 1.22],
  ['knot', 'Haleknute', 'clothes', 31.9, 0.78],
  ['breast', 'Brystskjold', 'armor', 12.4, 1.32],
  ['flank', 'Sideskjold', 'armor', 14.75, 0.82],
  ['guard', 'Bakplate', 'armor', 24.5, 1.27],
  ['scute', 'Halepanser', 'armor', 28, 1.23],
].map(([id, name, category, q, width]) => ({ id: 'kit' + id, name, category, q, width }))

export const kitFeatures = pieces.flatMap(({ id, name, category }) => {
  const group = { category, group: name }
  return [
    {
      ...group,
      type: 'choice',
      id,
      name,
      neutral: 'none',
      options: [
        { name: 'Ingen', id: 'none' },
        ...styles.map((key, i) => ({ name: labels[category][i], id: key, colors: dyes[i] })),
      ],
    },
    {
      ...group,
      type: 'color',
      id: id + 'Stone',
      name: category === 'clothes' ? 'Broderi' : 'Edelstein',
      swatches: dyes.flat(),
      neutral: dyes[0][2],
      when: (v) => v[id] !== 'none',
    },
  ]
})

export function kit(i) {
  const active = i === 0 ? [0, 3, 5, 8, 11] : [i % 4, 4 + ((i + 1) % 4), 8 + ((i + 3) % 4)]
  return Object.fromEntries(
    pieces.flatMap(({ id }, j) => [
      [id, active.includes(j) ? styles[i % 3] : 'none'],
      [id + 'Stone', dyes[i % 3][2]],
    ]),
  )
}

// Interpolate on the actual skin at the current body width. Retain the
// longitudinal skin weights and bend the borders along with their anchors.
function anchors(mesh, ring) {
  const { coast, position } = mesh.geometry.attributes
  const rows = new Map()
  for (let i = 0; i < coast.count; i++) {
    if (coast.getW(i) < 0.98) continue
    const q = coast.getX(i)
    if (!rows.has(q)) rows.set(q, [])
    rows.get(q).push({ i, angle: Math.atan2(coast.getZ(i), coast.getY(i)) })
  }
  const bands = [...rows.keys()].sort((a, b) => a - b)
  for (const row of rows.values()) row.sort((a, b) => a.angle - b.angle)
  function sample(k, angle) {
    const row = rows.get(bands[k])
    const j = row.findIndex((v) => v.angle >= angle)
    if (j < 1) throw new Error('Equipment outside Serpent skin')
    const a = row[j - 1]
    const b = row[j]
    const p = new Vector3().fromBufferAttribute(position, a.i)
    const end = new Vector3().fromBufferAttribute(position, b.i)
    return p.lerp(end, (angle - a.angle) / (b.angle - a.angle))
  }
  return (q, angle, offset) => {
    const j = bands.findIndex((b) => b >= q)
    const u = (q - bands[j - 1]) / (bands[j] - bands[j - 1])
    const p = sample(j - 1, angle).lerp(sample(j, angle), u)
    const a = Math.floor(q)
    const d = q - a
    const n = ring[a].origin.clone().lerp(ring[a + 1].origin, d)
    p.addScaledVector(p.clone().sub(n), offset)
    return { p, a: ring[a].index, b: ring[a + 1].index, d }
  }
}

function sew(v, sample, baby) {
  const pos = []
  const index = []
  const joint = []
  const tint = []
  const weight = []
  function point(q, angle, offset, color) {
    const { p, a, b, d } = sample(q, angle, offset)
    pos.push(p.x, p.y, p.z)
    joint.push(a, b, 0, 0)
    weight.push(1 - d, d, 0, 0)
    new Color(color).toArray(tint, tint.length)
    return pos.length / 3 - 1
  }
  for (const { id, category, q, width } of pieces) {
    const style = styles.indexOf(v[id])
    if (style < 0) continue
    const [base, trim] = dyes[style]
    const gem = v[id + 'Stone']
    const plate = category === 'armor'
    const silk = category === 'clothes'
    const n = style === 0 ? 6 : style === 1 ? 5 : 8
    const slope = q < 11 ? 0.38 : -0.12
    const wide = (baby ? 0.72 : 1) * (plate ? 0.37 : silk ? 0.45 : 0.27)
    for (const side of [-1, 1]) {
      const angle = (x) => side * (Math.PI / 2 + slope + x * wide)
      const start = pos.length / 3
      // The outer lip returns into the skin. An isolated patch at a positive
      // offset reads as a floating sticker from a grazing angle.
      for (const [scale, off, color] of [
        [1, -0.04, base],
        [0.96, 0.03, trim],
        [0.67, silk ? 0.062 : 0.103, base],
      ]) {
        for (let i = 0; i < n; i++) {
          const theta = (2 * Math.PI * i) / n
          const x = Math.cos(theta)
          const y = Math.sin(theta)
          const dx = silk ? Math.sign(x) * Math.abs(x) ** 0.55 + 0.13 * y : x
          const dy = plate ? y * (0.79 - 0.35 * x) : y
          point(q + dx * width * scale * 0.89, angle(dy * scale), off, color)
        }
      }
      const center = point(q, angle(0), silk ? 0.073 : 0.19, gem)
      for (let i = 0; i < n; i++) {
        for (const band of [0, 1]) {
          const a = start + band * n + i
          const b = start + band * n + ((i + 1) % n)
          index.push(a, b, a + n, b, b + n, a + n)
          if (band) index.push(a + n, b + n, center)
        }
      }
    }
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new Float32BufferAttribute(pos, 3))
  g.setAttribute('color', new Float32BufferAttribute(tint, 3))
  g.setAttribute('skinIndex', new Uint16BufferAttribute(joint, 4))
  g.setAttribute('skinWeight', new Float32BufferAttribute(weight, 4))
  g.setIndex(index)
  g.computeVertexNormals()
  return g
}

export function gear(mesh, ring, age) {
  const material = new MeshStandardMaterial({
    vertexColors: true,
    side: DoubleSide,
    metalness: 0.25,
    roughness: 0.4,
  })
  const item = new SkinnedMesh(new BufferGeometry(), material)
  item.name = 'SerpentGear'
  item.position.copy(mesh.position)
  item.quaternion.copy(mesh.quaternion)
  item.scale.copy(mesh.scale)
  item.bind(mesh.skeleton, mesh.bindMatrix)
  item.frustumCulled = item.visible = false
  mesh.parent.add(item)
  const sample = anchors(mesh, ring)
  let key
  return {
    apply(v) {
      const next = JSON.stringify([
        kitFeatures.map((f) => v[f.id]),
        ring.map(({ bone }) => bone.userData.thickness),
      ])
      if (next === key) return
      item.visible = pieces.some((f) => v[f.id] !== 'none')
      if (item.visible) {
        const geometry = sew(v, sample, age === 'baby')
        item.geometry.dispose()
        item.geometry = geometry
      }
      key = next
    },
    beforeRender(matte) {
      item.material = matte ?? material
    },
    dispose() {
      item.removeFromParent()
      item.geometry.dispose()
      material.dispose()
    },
  }
}
