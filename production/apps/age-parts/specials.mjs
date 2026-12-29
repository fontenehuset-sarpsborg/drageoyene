import { Color, Vector3 } from 'three'

export const specials = {
  horn: { id: 'diadem', name: 'Delt pannebue' },
  mane: { id: 'braid', name: 'Dobbel nakkeflette' },
  ridge: { id: 'rosette', name: 'Skuldervifte' },
  tip: { id: 'crown', name: 'Todelt halekrone' },
  wing: { id: 'quill', name: 'Fjæret vingetupp' },
  foot: { id: 'greave', name: 'Bred potekam' },
}

// Coordinates are local to the original bind poses (+X nose, +Y up).
// The forehead and the nape sit at different heights relative to the
// permanent horns and ears on each age. A uniform scale misses both.
const mounts = {
  14531: { brow: [0.46, 1.693, 0.058], nape: [0.126, 1.41, 0.217] },
  12793: { brow: [1.234, 2.423, 0.101], nape: [0.923, 2.195, 0.181] },
  8050: { brow: [2.179, 4.124, 0.155], nape: [1.53, 3.689, 0.313] },
}

const sides = [-1, 1]
const ember = 0x991633,
  red = 0xdd3322,
  amber = 0xff872d,
  gold = 0xffc957,
  ivory = 0xffe8af
const outward = new Vector3(0, 0, 1)
const along = new Vector3(1, 0, 0)
const up = new Vector3(0, 1, 0)
const mirror = ([x, y, z], side) => new Vector3(x, y, side * z)

// Each row is a hand-shaped cross section [x, y, z, half-width,
// half-depth, tint]. The rings turn with the path. Keep the whole
// piece on the same skin weights to avoid tearing during wing beats.
function sweep(b, root, scale, axis, rows, count = 6) {
  const id = b.anchor(...root.toArray())
  const centers = rows.map(([x, y, z]) => new Vector3(x, y, z).multiplyScalar(scale).add(root))
  rows.forEach(([, , , width, depth, tint], i) => {
    const tangent = centers[Math.min(i + 1, rows.length - 1)].clone().sub(centers[Math.max(i - 1, 0)])
    const u = new Vector3().crossVectors(axis, tangent).normalize()
    const v = new Vector3().crossVectors(tangent, u).normalize()
    const points = Array.from({ length: count }, (_, k) => {
      const a = (k * 2 * Math.PI) / count
      return centers[i]
        .clone()
        .addScaledVector(u, width * scale * Math.cos(a))
        .addScaledVector(v, depth * scale * Math.sin(a))
    })
    b.row(id, points, new Color(tint), i !== 0)
  })
}

function diadem(b, mount, size) {
  for (const s of sides) {
    const base = mirror(mount.brow, s)
    // Two tapering arcs open outwards from the brow, then curl back in.
    sweep(
      b,
      base,
      size,
      along,
      [
        [0, 0, 0, 0.044, 0.044, ember],
        [0.015, 0.13, 0.025 * s, 0.158, 0.17, red],
        [-0.016, 0.303, 0.108 * s, 0.149, 0.165, amber],
        [-0.098, 0.44, 0.199 * s, 0.125, 0.14, gold],
        [-0.22, 0.586, 0.222 * s, 0.092, 0.098, gold],
        [-0.337, 0.703, 0.17 * s, 0.057, 0.051, ivory],
        [-0.429, 0.803, 0.057 * s, 0.003, 0.005, ivory],
      ],
      8,
    )
  }
}

function braid(b, mount, size) {
  for (const s of sides) {
    // Two intertwined cords on either side. Taper both pitch and
    // cross section near the tip so the cords finish as a single tuft.
    for (const phase of [0, Math.PI]) {
      const rows = []
      for (let k = 0; k <= 12; k++) {
        const t = k / 12
        const a = phase + 3 * Math.PI * t
        const radius = (1 - 0.42 * t) * (k === 0 || k === 12 ? 0.003 : 0.105)
        const y = radius * Math.cos(a),
          z = radius * Math.sin(a)
        const tint = k === 12 ? ivory : k > 9 ? gold : phase ? (k < 2 ? red : amber) : k < 3 ? ember : red
        rows.push([
          0.12 - 1.38 * t - 0.325 * t * y,
          -0.051 + 0.176 * t - 0.462 * t * t + y,
          s * (-0.028 + 0.31 * t + z),
          radius * 1.18,
          radius * 1.12,
          tint,
        ])
      }
      sweep(b, mirror(mount.nape, s), size, outward, rows)
    }
  }
}

function rosette(b, fit) {
  const [x, y, size] = fit.ridge[0]
  const root = new Vector3(x, y - 0.104 * size, 0)
  // Overlapping, fluted scales. Radiate around the centre of the
  // shoulder blades so that none of them has to bridge the wing joint.
  for (let i = -2; i <= 2; i++) {
    const a = 0.395 * i
    const length = size * ((fit.count === 12793 ? 2.68 : 2.18) - 0.29 * Math.abs(i))
    const rows = [
      [0, 0, 0.083, 0.065, ember],
      [-0.14, 0.29, 0.158, 0.127, red],
      [-0.27, 0.61, 0.228, 0.116, i % 2 ? red : amber],
      [-0.49, 0.87, 0.164, 0.077, i % 2 ? amber : gold],
      [-0.682, 1, 0.005, 0.004, ivory],
    ].map(([dx, r, w, d, c]) => [dx, r * Math.cos(a), r * Math.sin(a), w, d, c])
    sweep(b, root, length, along, rows)
  }
}

function crown(b, fit) {
  // The adult flame is geometry. Give it space between the two leaves.
  // The smaller ages have a thin terminal bone and a separate fire effect.
  const [x, y, z, size] = fit.tip ?? [fit.flame[0], fit.flame[1], 0, 0.77 * fit.flame[2]]
  for (const s of sides) {
    const root = new Vector3(x, y, z)
    const rows = [
      [0, 0, 0.044, 0.041, ember],
      [0.127, 0.057, 0.165, 0.151, red],
      [0.327, 0.167, 0.197, 0.213, amber],
      [0.496, 0.39, 0.164, 0.159, gold],
      [0.531, 0.647, 0.101, 0.103, gold],
      [0.435, 0.821, 0.055, 0.05, ivory],
      [0.359, 1.032, 0.004, 0.005, ivory],
    ].map(([u, v, w, h, c]) =>
      fit.tip ? [-v * 1.24, u * s * 0.8 + 0.41 * v, 0, w, h, c] : [u * s + 0.062 * v, v, 0, w, h, c],
    )
    sweep(b, root, size, outward, rows, 8)
  }
}

// The edited wing endpoints can move even at rest, e.g. when changing
// wingspan. Use the actual deformed skin point for each side.
function closest(mesh, joint, score) {
  const { position, skinIndex } = mesh.geometry.attributes
  const index = mesh.skeleton.bones.findIndex((b) => b.name.replace('.', '') === joint)
  let best = Infinity,
    vertex = -1
  for (let i = 0; i < position.count; i++) {
    if (skinIndex.getX(i) !== index) continue
    const cost = score(position.getX(i), position.getY(i), position.getZ(i))
    if (cost < best) {
      best = cost
      vertex = i
    }
  }
  if (vertex < 0) throw new Error('Missing Classic attachment: ' + joint)
  return new Vector3().fromBufferAttribute(position, vertex)
}

function quill(b, mesh, size) {
  for (const s of sides) {
    const root = closest(mesh, 'wingfinger1' + (s > 0 ? 'R' : 'L'), (x) => x)
    for (let i = 0; i < 3; i++) {
      const a = 0.113 + 0.501 * i
      const rows = [
        [0, 0, 0, 0.056, 0.038, ember],
        [0.16, 0.018, 0.074, 0.096, 0.059, red],
        [0.457, 0.084, 0.181, 0.163, 0.068, i === 1 ? red : amber],
        [0.749, 0.092, 0.294, 0.135, 0.053, i === 1 ? amber : gold],
        [0.946, 0.042, 0.371, 0.073, 0.032, gold],
        [1.074, -0.079, 0.397, 0.003, 0.004, ivory],
      ].map(([r, bend, z, w, d, c]) => [
        -r * Math.cos(a) - bend * Math.sin(a),
        -r * Math.sin(a) + bend * Math.cos(a),
        s * z,
        w,
        d,
        c,
      ])
      sweep(b, root, size * (0.775 - 0.112 * i), outward, rows)
    }
  }
}

function greave(b, mesh, fit) {
  const [height, front, back] = fit.foot
  for (const s of sides) {
    for (const paw of [front, back]) {
      const [x, z, size] = paw
      const bone = (paw === front ? 'hand' : 'toes') + (s > 0 ? 'R' : 'L')
      const root = closest(
        mesh,
        bone,
        (u, v, w) => (u - x - 0.46 * size) ** 2 + (v - height) ** 2 + (w - s * z) ** 2,
      )
      // A raised three-point crown with a wider lip than its base.
      // A fixed frame keeps the scalloped edge curved over the paw.
      const id = b.anchor(...root.toArray())
      const rows = [
        [-0.078, 0.037, 0.029, ember],
        [-0.055, 0.35, 0.094, red],
        [0.065, 0.454, 0.119, amber],
        [0.178, 0.462, 0.083, gold],
        [0.326, 0.423, 0.045, ivory],
        [0.374, 0.409, 0.0002, gold],
      ]
      rows.forEach(([y, width, depth, tint], i) => {
        const row = Array.from({ length: 12 }, (_, j) => {
          const a = (Math.PI * j) / 6
          const z = Math.cos(a)
          const crest = Math.cos(z * 2.35 * Math.PI) * 0.078 * (i / 5) ** 2
          const curve = ((z * width) / 0.46) ** 2
          return root
            .clone()
            .addScaledVector(up, (y - 0.139 * curve + crest) * size)
            .addScaledVector(along, (Math.sin(a) * depth + 0.04 - y * 0.46 - 0.097 * curve) * size)
            .addScaledVector(outward, z * width * size)
        })
        b.row(id, row, new Color(tint), i !== 0)
      })
    }
  }
}

export function addSpecials(mesh, fit, values, sink) {
  const mount = mounts[fit.count]
  const size = fit.mane[3]
  if (values.horn === specials.horn.id) diadem(sink, mount, size)
  if (values.mane === specials.mane.id) braid(sink, mount, size)
  if (values.ridge === specials.ridge.id) rosette(sink, fit)
  if (values.tip === specials.tip.id) crown(sink, fit)
  if (values.wing === specials.wing.id) quill(sink, mesh, size)
  if (values.foot === specials.foot.id) greave(sink, mesh, fit)
}
