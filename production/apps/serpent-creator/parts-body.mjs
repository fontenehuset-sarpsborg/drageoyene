const sides = [-1, 1]
const root = [0, 0, 0]
const x = [1, 0, 0]
const up = [0, 1, 0]
const growth = (age) => ({ baby: 0.59, young: 0.84, adult: 1 })[age]

// The 40 ribs are closer together on the baby. Skip ribs as well as
// adjusting the height, to leave light between neighbouring ornaments.
export function ridge({ draw, rig, age }, n) {
  const baby = age === 'baby'
  const row = baby
    ? n === 13
      ? [24]
      : [23, 25]
    : age === 'adult'
      ? [13, 15, 17, 19, 21, 23]
      : [14, 17, 20, 23, 26, 29, 32]
  for (const [i, k] of row.entries()) {
    const j = rig.body[k]
    const g = growth(age) * (1 - i * 0.033)
    const b = draw(j, [0, 0.893, 0], 1, g)
    const fin = (length, h, w, form, tint) =>
      b([root, [length * 0.29, h * 0.63], [length, h]], w, w * 0.42, form, tint, x)
    if (n === 1) b([root, [0, 0.26], [0.04, 0.53]], 0.24, 0.22, 'bulb', 'tide')
    if (n === 2) fin(0.44, 0.83, 0.29, 'point', 'bone')
    if (n === 3) fin(0.88, 0.53, 0.27, 'sail', 'teal')
    if (n === 4) fin(-0.05, 0.86, 0.37, 'bulb', 'gold')
    if (n === 5) {
      for (const s of sides)
        draw(j, [0, 0.79, 0.27], s, g)(
          [root, [0.11, 0.38, 0.1], [0.42, 0.67, 0.48]],
          0.156,
          0.144,
          'point',
          'jade',
        )
    }
    if (n === 6) fin(0.18, i % 2 ? 0.57 : 1.25, 0.18, 'point', i % 2 ? 'teal' : 'tide')
    if (n === 7 && i % 2 === 0) {
      const sail = draw(j, [0, 0.79, 0], 1, g)
      sail(
        [
          [-0.41, 0.02],
          [-0.1, 0.49],
          [0.96, 1.12],
        ],
        0.51,
        0.078,
        'blade',
        'tide',
        x,
      )
    }
    if (n === 8) fin(0.21, 0.53, 0.46, 'sail', 'deep')
    if (n === 9) b([root, [-0.12, 0.45], [0.13, 0.75], [0.59, 0.68]], 0.19, 0.13, 'blade', 'gold', x)
    if (n === 10) {
      fin(0.52, 1.19, 0.128, 'point', 'bone')
      b([root, [0.1, 0.23], [0.19, 0.55]], 0.23, 0.22, 'bulb', 'gold')
    }
    if (n === 11) {
      fin(0.73, 0.61, 0.16, 'point', 'tide')
      fin(0.48, 0.96, 0.166, 'point', 'teal')
    }
    if (n === 12) {
      fin(0, 0.8, 0.144, 'reed', 'tide')
      b(
        [
          [0, 0.24],
          [-0.24, 0.4],
          [-0.29, 0.61],
        ],
        0.104,
        0.098,
        'reed',
        'gold',
      )
      b(
        [
          [0, 0.44],
          [0.27, 0.58],
          [0.34, 0.88],
        ],
        0.102,
        0.104,
        'reed',
        'tide',
      )
    }
    if (n === 13) {
      for (const s of sides) {
        const d = draw(j, [0, 0.855, 0], s, 1)
        const r = (s > 0 ? 0.765 : 0.457) * (baby ? 0.86 : 1)
        const w = baby ? 0.331 : 0.53
        d(
          [
            [-w, -0.25, -0.43],
            [-w * 0.63, 0.28, -0.34],
            [0, r, 0],
            [w * 0.63, 0.28, 0.34],
            [w, -0.25, 0.43],
          ],
          0.11,
          0.103,
          'reed',
          s > 0 ? 'tide' : 'gold',
          x,
        )
      }
    }
  }
}

export function hood({ draw, rig, age, ribbon }, n) {
  const baby = age === 'baby'
  const g = growth(age)
  for (const s of sides) {
    if (n === 13) {
      const profile = baby
        ? [0, 0.27, 0.55, 0.51, 0.31, 0.36, 0.47, 0.19, 0]
        : [0, 0.27, 0.7, 0.62, 0.36, 0.48, 0.68, 0.48, 0.34, 0.17, 0]
      ribbon(s, baby ? 17 : 4, profile, 'tide')
      continue
    }
    const anchor = baby ? 18 : 7
    const b = draw(rig.body[anchor], [0, 0.24, 0.76], s, g)
    const sail = (length, h, z, w, shape, color) =>
      b([root, [length * 0.46, h * 0.67 + 0.08, z * 0.64], [length, h, z]], w, w * 0.4, shape, color, up)
    if (n === 1) b([root, [0.03, 0.13, 0.29], [0.12, 0.14, 0.51]], 0.26, 0.24, 'bulb', 'bone')
    if (n === 2) {
      for (const i of [-1, 0, 1])
        sail(0.53 * i, 0.21 + Math.abs(i) * 0.12, 0.86, 0.24, 'sail', i ? 'teal' : 'bone')
    }
    if (n === 3) sail(1.05, 0.17, 1.01, 0.33, 'flare', 'jade')
    if (n === 4) sail(0.72, 0.33, 0.73, 0.31, 'point', 'tide')
    if (n === 5) {
      for (const i of baby ? [0, 1] : [0, 1, 2]) {
        const d = draw(rig.body[baby ? 18 + i : anchor + (i - 1) * 2], [0, 0.21, 0.745], s, g)
        d(
          [root, [0.39, 0.24, 0.62], [1.24 - 0.24 * i, 0.02, 0.96 - 0.085 * i]],
          0.21,
          0.11,
          'blade',
          'teal',
          up,
        )
      }
    }
    if (n === 6) {
      sail(0.76, 0.43, 0.92, 0.17, 'point', 'bone')
      sail(0.06, 0.27, 0.83, 0.155, 'point', 'gold')
    }
    if (n === 7) {
      sail(1.28, 0.58, 0.94, 0.31, 'blade', 'tide')
      sail(1.14, 0.03, 0.55, 0.18, 'sail', 'deep')
    }
    if (n === 8) ribbon(s, anchor - 3, [0, 0.32, 0.43, 0.34, 0.11, 0.27, 0], 'teal')
    if (n === 9) sail(0.23, 0.21, 1.36, 0.58, 'sail', 'deep')
    if (n === 10)
      b([root, [-0.2, 0.2, 0.45], [0.04, 0.21, 0.73], [0.8, 0.08, 0.79]], 0.165, 0.14, 'blade', 'gold')
    if (n === 11) ribbon(s, anchor - 1, [0, 0.67, 0.38, 0], 'gold')
    if (n === 12) {
      for (const i of [-2, -1, 0, 1, 2])
        sail(0.49 * i, 0.56 - 0.09 * Math.abs(i), 1.13 - 0.13 * i * i, 0.21, 'blade', i % 2 ? 'teal' : 'gold')
    }
  }
}

export function belly({ draw, rig, age }, n) {
  const baby = age === 'baby'
  const row = baby ? [8, 9] : age === 'young' ? [4, 6, 8, 9] : [3, 4, 5, 6, 7, 8]
  for (const [i, k] of row.entries()) {
    const j = rig.body[k]
    const b = draw(j, [0, -0.853, 0])
    const f = baby ? 0.65 : 1
    function pad(w, d, tint, bias = 0, side = 1, shape = 'bulb') {
      const a = draw(j, [0, -0.78, bias], side)
      a([root, [0, -0.197, 0.035], [0, -0.361, 0.047]], w, d * f, shape, tint)
    }
    if (n === 1 && k === row[1]) pad(0.205, 0.215, 'tide')
    if (n === 2) pad(0.46, 0.36, 'bone', 0, 1, 'sail')
    if (n === 3)
      b(
        [
          [-0.25 * f, 0],
          [0, -0.18],
          [0.3 * f, -0.11],
        ],
        0.14,
        0.14,
        'blade',
        'deep',
      )
    if (n === 4) for (const s of sides) pad(0.157, 0.29, 'teal', 0.27, s)
    if (n === 5 && i % 2 === 0) pad(0.52, 0.13, 'gold')
    if (n === 6 && i === 1) {
      pad(0.43, 0.43, 'gold')
      b(
        [
          [0, -0.125],
          [0, -0.286],
          [0, -0.392],
        ],
        0.21,
        0.21 * f,
        'bulb',
        'jade',
      )
    }
    if (n === 7 && i === 1) {
      for (let l = 0; l < 5; l++) {
        const angle = l * Math.PI * 0.4
        const a = f * Math.cos(angle),
          z = Math.sin(angle)
        b(
          [root, [a * 0.26, -0.18, z * 0.26], [a * 0.62, -0.135, z * 0.57]],
          0.113,
          0.097,
          'blade',
          'gold',
          up,
        )
      }
    }
    if (n === 8) pad(0.29, 0.265, i % 2 ? 'teal' : 'bone', 0, 1, 'point')
    if (n === 9 && i === 1)
      b(
        [
          [0, 0.14, -0.55],
          [0, -0.21, 0],
          [0, 0.14, 0.55],
        ],
        0.147,
        0.11,
        'reed',
        'gold',
        x,
      )
    if (n === 10) pad(0.52 - i * 0.045, 0.26, 'bone')
    if (n === 11) {
      b(
        [
          [-0.29 * f, 0, -0.39],
          [0.13 * f, -0.17, 0],
          [-0.29 * f, 0, 0.39],
        ],
        0.102,
        0.083,
        'reed',
        'jade',
        up,
      )
    }
    if (n === 12) for (const s of sides) pad(0.194, 0.159, i % 2 === (s + 1) / 2 ? 'teal' : 'gold', 0.16, s)
    if (n === 13) {
      // A double swept scute hugs the belly even on the short hatchling.
      const keel = draw(j, [0, -0.85, 0])
      keel(
        [
          [0, 0.19, -0.61],
          [0, -0.063, -0.36],
          [0.116 * f, -0.186, 0],
          [0, -0.063, 0.36],
          [0, 0.19, 0.61],
        ],
        0.283 * f,
        0.094,
        'reed',
        'bone',
        x,
      )
      keel(
        [
          [0.18 * f, 0.162, -0.57],
          [0.155 * f, -0.092, -0.32],
          [0.33 * f, -0.224, 0],
          [0.155 * f, -0.092, 0.32],
          [0.18 * f, 0.162, 0.57],
        ],
        0.074 * f,
        0.055,
        'reed',
        'gold',
        x,
      )
    }
  }
}
