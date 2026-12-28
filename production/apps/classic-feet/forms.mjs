// Adult Classic rest coordinates. The two sides share a profile, but
// fore and hind feet have their own centres, axes and floor heights.
const axes = [
  [
    [2.554, 0.714, -19],
    [2.578, 1.25, 15],
    [2.292, 1.706, 40],
  ],
  [
    [-0.184, 0.75, -20],
    [-0.159, 1.245, 17],
    [-0.344, 1.618, 43],
  ],
].map((row) =>
  row.map(([x, z, a]) => ({ x, z, c: Math.cos((a * Math.PI) / 180), s: Math.sin((a * Math.PI) / 180) })),
)
const unit = (v) => Math.min(1, Math.max(0, v))
function smooth(a, b, v) {
  const t = unit((v - a) / (b - a))
  return t * t * (3 - 2 * t)
}

export function basis(x, y, z) {
  const rear = x < 0
  const side = z < 0 ? -1 : 1
  z = Math.abs(z)
  const scale = rear ? 0.875 : 1
  const ground = rear ? 0.01758671 : 0
  const center = rear ? -0.79 : 1.76
  let best = -Infinity,
    local
  for (const [k, o] of axes[Number(rear)].entries()) {
    // Choose the nearest digit in a frame that splays out from the pad.
    const dx = (x - o.x) / scale,
      dz = (z - o.z) / scale
    const d = dx * o.c + dz * o.s
    const b = dz * o.c - dx * o.s
    const h = d - (0.236 * (y - 0.11)) / scale
    const score = h - 2.7 * b * b
    if (score > best) {
      best = score
      local = { b, h, d, c: o.c, s: o.s, toe: k - 1 }
    }
  }
  const skin = smooth(0.52, 0.31, y)
  const mask = smooth(0.241, 0.153, Math.abs(local.b))
  const t = unit((local.h + 0.307) / 0.32) * mask
  return { x, y, z, scale, side, center, skin, ground, ...local, t, mark: smooth(0.245, 0.37, t) }
}

// The four controls on the pad are breadth, reach, instep and fan.
// The claw columns are reach, arch, tip lift, width, thickness, inward curl.
// A second profile optionally replaces the middle claw.
const designs = [
  ['classic', 'Klassisk', 'Originalen med tre korte klør.', [0, 0, 0, 0], [0, 0, 0, 1, 1, 0]],
  [
    'bear',
    'Bjørnepote',
    'Bred, rund pote med korte, butte klør.',
    [0.22, -0.073, 0.034, -0.012],
    [-0.013, 0.009, 0.004, 1.47, 1.24, 0],
  ],
  [
    'swift',
    'Jaktklo',
    'Lett pote med tre smale, nedoverbøyde klør.',
    [-0.105, 0.035, -0.027, -0.032],
    [0.241, 0.008, 0.016, 0.55, 0.65, 0.034],
  ],
  [
    'snow',
    'Snøpote',
    'Lav og vid med tær som spriker utover.',
    [0.188, -0.016, -0.026, 0.069],
    [0.114, 0.032, 0.01, 0.89, 0.94, -0.123],
    [0.179, 0.036, 0.014, 0.86, 0.9, 0],
  ],
  [
    'spade',
    'Graveklo',
    'Brede graveflater med nesten rett forkant.',
    [0.123, 0.022, 0.012, -0.023],
    [0.185, 0.02, 0.015, 1.6, 0.65, 0.085],
    [0.177, 0.02, 0.015, 1.65, 0.65, 0],
  ],
  [
    'raptor',
    'Falkeklo',
    'Tre krumme klør med høy rygg og spiss tupp.',
    [0.03, 0.012, 0.05, 0.023],
    [0.293, 0.159, -0.004, 0.77, 0.89, 0.152],
  ],
  [
    'crest',
    'Kronetå',
    'Én løftet midtklo over to korte sidetær.',
    [0.05, -0.01, 0.053, 0.036],
    [0.021, 0.019, 0, 0.79, 0.89, -0.01],
    [0.293, -0.017, 0.467, 0.71, 0.89, 0],
  ],
  [
    'paddle',
    'Padlefot',
    'Flat åreform med brede, avrundede tupper.',
    [0.179, 0.018, -0.056, 0.072],
    [0.125, 0.009, 0.02, 1.52, 0.73, -0.105],
    [0.413, 0.008, 0.039, 1.55, 0.63, 0],
  ],
  [
    'spear',
    'Spydklo',
    'En lang spiss foran to tilbaketrukne klør.',
    [-0.041, 0.041, -0.01, 0.012],
    [0.009, 0.02, 0.01, 0.95, 0.97, 0.026],
    [0.47, -0.006, 0.039, 0.89, 0.8, 0],
  ],
  [
    'pincer',
    'Klype',
    'De to sideklørne bøyer seg mot hverandre.',
    [0.077, -0.022, 0.017, -0.021],
    [0.397, 0.089, 0.042, 0.73, 0.81, 0.365],
    [-0.041, 0.017, 0, 0.95, 1.01, 0],
  ],
  [
    'crag',
    'Bergpote',
    'Høy, kompakt fot med kraftige knoker.',
    [0.149, 0.043, 0.041, -0.018],
    [0.12, 0.053, 0.099, 1.44, 1.72, 0.031],
  ],
  [
    'crescent',
    'Måneklo',
    'Oppsvingte spisser som danner tre månesigder.',
    [-0.018, 0, -0.01, 0.043],
    [0.293, -0.041, 0.321, 0.63, 0.94, 0.031],
  ],
]
export const feet = Object.freeze(
  designs.map(([id, name, description]) => Object.freeze({ id, name, description })),
)
const plans = new Map(designs.map(([id, , , pad, sides, middle = sides]) => [id, { pad, sides, middle }]))
export function form(recipe) {
  const { id, size, claw } = recipe
  const { pad, sides, middle } = plans.get(id)
  const [width, length, height, fan] = pad
  const thin = ['spear', 'raptor', 'swift', 'crescent', 'pincer'].includes(id)
  return (a) => {
    const { x, y, z, scale, side, center, skin, ground, b, c, s, toe } = a
    // Upturned tips need a more horizontal start plane. Otherwise the
    // lowest point on the old nail would become the new uppermost point.
    const upturned = id === 'crescent' || (id === 'crest' && !toe)
    const t = upturned
      ? unit((a.d + 0.313 + 0.06 * (y - 0.12) - 1.07 * (b * b + (y - 0.115) ** 2)) / 0.327) *
        smooth(0.219, 0.141, Math.abs(b)) *
        smooth(0.48, 0.32, y)
      : a.t
    const [extension, arch, lift, breadth, thick, turn] = toe ? sides : middle
    const forward = (x - center) / scale,
      lateral = z - 1.06
    // The muscle field starts above 0.52. Fade breadth out at the ankle
    // and leave the height of the load-bearing pad unchanged.
    const ankle = smooth(0.52, 0.185, y)
    const padScale = width + size * 0.115
    const fanOut = fan * smooth(0.12, 0.76, forward)
    const u = forward * (length + size * 0.085) * ankle
    const v = (lateral * padScale + fanOut * (lateral - 0.142) * 2) * ankle
    const heel = smooth(0.025, 0.41, y - ground)
    let top = height * heel * skin * scale * (0.35 + 0.65 * smooth(-0.2, 0.4, forward))
    if (id === 'crag')
      top +=
        0.021 * smooth(0.04, 0.26, y) * skin * smooth(0.15, 0.51, forward) * smooth(0.218, 0, Math.abs(b))
    const shift = smooth(0, 1, t)
    const reach = extension + claw * (0.062 + Math.min(0.11, Math.max(0, extension) * 0.38))
    let drive = reach * (reach < 0 ? shift : t ** (thin ? 1.79 : 1.32))
    if (id === 'spade') drive += shift * (-0.057 - 0.72 * a.h - 0.02 * t)
    if (id === 'bear') drive += 0.019 * Math.sin(Math.PI * t)
    if (id === 'crag') drive += 0.058 * Math.sin(Math.PI * t)
    if (upturned) drive += 0.019 * Math.sin(Math.PI * t)
    if (id === 'paddle') {
      const gap = smooth(0.082, 0.19, Math.abs(b))
      drive += 0.094 * gap * smooth(0.43, 0.16, y) * smooth(0.23, 0.55, forward)
    }
    let offset = b * (breadth - 1) * shift - toe * turn * t * t
    if (id === 'spade') offset += b * 0.91 * t ** 3
    if (id === 'paddle') offset += b * 0.42 * t ** 3
    if (id === 'crag') offset += b * 0.47 * t ** 3
    const radius = (y - ground) / scale - (0.217 - 0.106 * t)
    const change = (shift * (thick - 1) - (upturned ? 0.381 * t ** 3 : 0)) * radius
    // Curl the last section around its centre while tapering the cap.
    // Scale the bend back on a shortened nail to avoid folding its tip.
    if (upturned) {
      drive += 0.075 * t ** 3 - 0.438 * radius * t ** 2
      offset -= 0.248 * b * t ** 3
    }
    const bend = upturned ? 1 + 0.45 * Math.min(0, claw) : 1
    const rise = bend * (lift * t ** (id === 'crescent' ? 2.7 : 2) + arch * 13 * t * t * (1 - t) * (1 - t))
    // Narrow the transition between pad and nail. The groove must
    // reach exactly zero before it can affect the underside of the pad.
    const band = id === 'classic' ? 0 : smooth(0, 0.14, a.t) * Math.exp(-(((a.t - 0.287) / 0.158) ** 2))
    offset -= b * band * 0.215
    const groove = 0.188 * band * ((y - ground) / scale - 0.175)
    const up = top + scale * (change + rise - groove)
    return [
      x + scale * (u + drive * c - offset * s),
      y + up,
      (z + v + scale * (drive * s + offset * c)) * side,
    ]
  }
}
