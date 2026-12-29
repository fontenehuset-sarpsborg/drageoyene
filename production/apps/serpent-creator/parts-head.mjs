import { socket } from './parts-draw.mjs'

const up = [0, 1, 0]
const root = [0, 0, 0]
const sides = [-1, 1]
const grow = (age) => ({ baby: 0.64, young: 0.84, adult: 1 })[age]
const mount = (owner, joint) => {
  const [x, y, z] = socket(owner, joint)
  return [x, y, Math.abs(z)]
}

export function horn({ draw, rig, age }, n) {
  const h = rig.Head
  const start = mount(h, rig.HornL)
  if (age === 'baby') start[1] += 0.065
  const growth = grow(age)
  for (const s of sides) {
    const b = draw(h, start, s, growth)
    if (n === 1) {
      b([root, [0.09, 0.34, 0.09], [0.25, 0.63, 0.17]], 0.23, 0.21, 'bulb')
    } else if (n === 2) {
      b([root, [0.22, 0.44], [0.7, 0.65, 0.1], [1.32, 0.72, 0.27], [1.72, 1.12, 0.33]], 0.2)
    } else if (n === 3) {
      b([root, [0.36, 0.35, 0.06], [1.06, 0.44, 0.27], [1.45, 0.14, 0.47]], 0.18, 0.23, 'point', 'teal')
    } else if (n === 4) {
      b([root, [-0.01, 0.35], [0.21, 0.7], [0.72, 0.88]], 0.26, 0.12, 'blade', 'gold', [1, 0, 0])
    } else if (n === 5) {
      b([root, [0.25, 0.37, 0.05], [0.67, 0.75, 0.1], [1.28, 0.85, 0.2]], 0.2)
      b(
        [
          [0.25, 0.37, 0.05],
          [0.32, 0.65, 0.08],
          [0.23, 0.94, 0.1],
        ],
        0.12,
        0.12,
        'point',
        'gold',
      )
    } else if (n === 6) {
      b([root, [0.15, 0.44], [0.5, 1.14]], 0.17, 0.17, 'point', 'jade')
      for (const i of [0, 1, 2]) {
        const x = i * 0.115,
          y = i * 0.31,
          r = 0.22 - i * 0.04
        b(
          [
            [x, y],
            [x + 0.04, y + 0.084],
            [x + 0.09, y + 0.16],
          ],
          r,
          r,
          'bulb',
          'gold',
        )
      }
    } else if (n === 7) {
      b(
        [
          root,
          [0.29, 0.79, 0.11],
          [0.82, 1.02, 0.23],
          [1.08, 0.64, 0.31],
          [0.75, 0.44, 0.36],
          [0.54, 0.69, 0.38],
          [0.76, 0.86, 0.39],
        ],
        0.19,
        0.19,
        'point',
        'gold',
      )
    } else if (n === 8) {
      b([root, [0, 0.34, 0.17], [-0.17, 0.7, 0.4]], 0.2, 0.2, 'point', 'deep')
      b([root, [0.34, 0.19, 0.15], [0.82, 0.26, 0.42]], 0.19)
    } else if (n === 9) {
      b([root, [0.3, 0.22], [0.6, 0.73], [0.41, 1.18], [0.18, 1.36]], 0.24, 0.1, 'blade', 'gold', [1, 0, 0])
    } else if (n === 10) {
      b([root, [0.46, 0.42], [1, 0.55], [1.4, 0.78]], 0.175)
      b(
        [
          [0.08, -0.03, 0.11],
          [0.45, 0.17, 0.27],
          [0.97, 0.12, 0.48],
        ],
        0.13,
        0.13,
        'point',
        'teal',
      )
    } else if (n === 11) {
      b([root, [0.31, 0.44, 0.16], [0.96, 0.67, 0.23], [1.4, 1.14, 0.21]], 0.17)
      b(
        [
          [0.26, 0.38, 0.12],
          [0.25, 0.83, 0.14],
          [0.44, 1.11, 0.1],
        ],
        0.1,
      )
      b(
        [
          [0.78, 0.6, 0.21],
          [0.88, 1, 0.21],
          [0.77, 1.16, 0.27],
        ],
        0.09,
      )
    } else if (n === 12) {
      b([root, [0.26, 0.39], [0.69, 0.73, 0.2], [0.78, 1.32, 0.3]], 0.16, 0.13, 'reed', 'teal')
      b(
        [
          [0.59, 0.59, 0.12],
          [0.74, 0.92, 0.27],
          [1.04, 1.41, 0.37],
        ],
        0.26,
        0.15,
        'sail',
        'tide',
        [1, 0, 0],
      )
    } else {
      b(
        [
          root,
          [0.19, 0.32, 0.1],
          [0.67, 0.62, 0.22],
          [1.2, 0.69, 0.27],
          [1.6, 0.86, 0.25],
          [1.78, 1.18, 0.21],
        ],
        0.204,
        0.206,
        'point',
        'bone',
      )
      b(
        [
          [0, 0.06],
          [0.11, 0.22, 0.07],
          [0.22, 0.32, 0.12],
        ],
        0.238,
        0.242,
        'bulb',
        'gold',
      )
    }
  }
  if (n === 13) {
    const brow = draw(h, [-0.2, 0.62, 0], 1, growth)
    brow([root, [0.08, 0.31], [0.39, 0.75], [0.42, 0.99]], 0.22, 0.16, 'blade', 'gold')
    brow(
      [
        [-0.09, 0.04],
        [-0.06, 0.22],
        [0.045, 0.44],
      ],
      0.115,
      0.102,
      'bulb',
      'teal',
    )
  }
}

export function tip({ draw, rig, age }, n) {
  const pivot = socket(rig.Tip, rig.Fin)
  const growth = { baby: 0.45, young: 0.93, adult: 1 }[age]
  const b = draw(rig.Tip, pivot, 1, growth)
  function leaf(x, y, z, w, tone, bend = 0, kind = 'blade') {
    b([root, [x * 0.41, y * 0.4 + bend, z * 0.53], [x, y, z]], w, w * 0.41, kind, tone, up)
  }
  if (n === 1) leaf(1, 0.51, 0, 0.3, 'gold', 0.2)
  if (n === 2) leaf(1.65, 0.06, 0, 0.23, 'jade', -0.1)
  if (n === 3) {
    for (const s of sides) leaf(1.41, s * 0.72, 0, 0.22, 'bone', s * -0.09)
  }
  if (n === 4) {
    b([root, [0.49, -0.21], [1.02, -0.07], [1.39, 0.42], [1.27, 1.02]], 0.31, 0.14, 'blade', 'gold', up)
  }
  if (n === 5) {
    leaf(1.28, 0, 0, 0.26, 'gold')
    for (const s of sides) leaf(0.83, 0.52 * s, 0, 0.21, 'tide', s * 0.06)
  }
  if (n === 6) {
    b([root, [0.59, 0.21], [1.08, 0.47], [1.69, 0.31], [2.04, 0.64]], 0.23, 0.07, 'sail', 'deep', up)
  }
  if (n === 7) {
    for (const s of sides) leaf(0.84, 0.89 * s, 0, 0.36, 'teal', s * 0.12, 'sail')
  }
  if (n === 8) {
    b(
      [root, [0.56, -0.11], [0.98, 0.15], [1.03, 0.61], [0.59, 0.75], [0.36, 0.42], [0.58, 0.24]],
      0.16,
      0.16,
      'reed',
      'gold',
    )
  }
  if (n === 9) {
    for (const s of sides)
      b([root, [0.4, 0.04, 0.47 * s], [0.68, -0.17, 1.25 * s]], 0.23, 0.075, 'blade', 'teal', [1, 0, 0])
  }
  if (n === 10) {
    leaf(1.6, 0.27, 0, 0.53, 'tide', 0.22)
    b([root, [0.47, 0.28, 0.17], [1.04, 0.4, 0.19], [1.6, 0.27]], 0.06, 0.06, 'reed', 'gold')
  }
  if (n === 11) {
    b([root, [0.29, 0], [0.68, 0]], 0.38, 0.38, 'bulb', 'teal')
    for (const i of [-1, 0, 1]) leaf(1.69 - i * i * 0.23, 0.46 * i, 0, 0.11, 'tide', 0.12, 'reed')
  }
  if (n === 12) {
    leaf(1.25, 0, 0, 0.32, 'bone', 0, 'sail')
    for (const s of sides) {
      leaf(0.87, s * 0.67, 0, 0.22, 'gold', 0.07 * s)
      leaf(0.85, 0.06, s * 0.52, 0.3, 'teal', 0.08)
    }
  }
  if (n === 13) {
    b([root, [0.32, 0.13], [0.66, 0.54], [1.22, 0.57], [1.78, 0.95]], 0.322, 0.12, 'blade', 'gold', up)
    b(
      [root, [0.51, -0.084, 0.08], [0.81, 0.04, 0.14], [1.18, 0.08, 0.15], [1.58, 0.36, 0.18]],
      0.217,
      0.092,
      'sail',
      'bone',
      up,
    )
    b([root, [0.34, -0.29], [0.88, -0.41], [1.34, -0.16]], 0.096, 0.084, 'point', 'tide', up)
  }
}

export function mane({ draw, rig, age }, n) {
  const pivot = mount(rig.Head, rig.HoodL)
  pivot[2] += 0.08
  if (age === 'baby') pivot[1] += 0.14
  for (const s of sides) {
    const b = draw(rig.Head, pivot, s, age === 'baby' ? 0.53 : grow(age))
    function fan(x, y, z, w, tone, kind = 'blade', bend = 0) {
      b([root, [x * 0.4, y * 0.48 + bend, z * 0.63], [x, y, z]], w, w * 0.39, kind, tone, up)
    }
    if (n === 1) fan(1, 0.33, 0.28, 0.19, 'teal')
    if (n === 2) fan(0.8, -0.64, 0.4, 0.35, 'jade', 'sail')
    if (n === 3) fan(0.48, 0.2, 1.22, 0.32, 'tide', 'flare')
    if (n === 4) {
      for (const i of [-1, 0, 1]) fan(1.34 - i * i * 0.32, i * 0.6, 0.67, 0.31, i ? 'teal' : 'tide', 'sail')
    }
    if (n === 5) {
      fan(0.33, 0.53, 0.5, 0.23, 'tide', 'bulb')
      fan(0.74, -0.12, 0.56, 0.34, 'teal', 'bulb')
      fan(0.1, -0.68, 0.47, 0.25, 'gold', 'bulb')
    }
    if (n === 6) {
      fan(1.54, 0.13, 0.44, 0.19, 'jade', 'blade', 0.28)
      fan(1.12, -0.3, 0.48, 0.13, 'tide', 'blade', 0.11)
    }
    if (n === 7) {
      for (const i of [-2, -1, 0, 1, 2])
        fan(1.05 - i * i * 0.1, i * 0.35, 0.59, 0.144, i % 2 ? 'teal' : 'bone', 'point')
    }
    if (n === 8) {
      fan(1.03, 0.07, 0.87, 0.61, 'tide', 'bulb')
      for (const i of [-1, 0, 1]) fan(1.03 - 0.13 * i * i, i * 0.43, 0.91, 0.082, 'gold', 'reed')
    }
    if (n === 9) {
      fan(0.43, -1.02, 0.59, 0.33, 'teal', 'blade', -0.02)
      fan(0.92, -0.8, 0.75, 0.25, 'tide', 'point', 0.12)
    }
    if (n === 10) {
      fan(0.44, -0.8, 0.65, 0.092, 'jade', 'reed', -0.04)
      b(
        [
          [0.42, -0.64, 0.58],
          [0.45, -0.78, 0.65],
          [0.49, -0.97, 0.71],
        ],
        0.17,
        0.17,
        'bulb',
        'bone',
      )
    }
    if (n === 11) {
      for (const i of [0, 1, 2, 3])
        fan(1.45 - i * 0.2, 0.29 - i * 0.37, 0.39 + i * 0.09, 0.23, i % 2 ? 'teal' : 'tide', 'blade', 0.12)
    }
    if (n === 12) {
      fan(0.84, 0.56, 0.94, 0.47, 'tide', 'sail')
      fan(0.7, -0.63, 0.69, 0.33, 'gold', 'sail')
    }
    if (n === 13) {
      fan(1.8, -0.14, 0.94, 0.52, 'teal', 'sail', 0.16)
      fan(1.49, -0.79, 0.95, 0.42, 'tide', 'sail', 0.08)
      fan(0.94, age === 'baby' ? -1.01 : -1.28, 0.71, 0.28, 'jade', 'blade', -0.04)
      b(
        [root, [0.44, 0.23, 0.53], [1.02, 0.39, 0.83], [1.51, 0.3, 0.95], [1.8, -0.14, 0.94]],
        0.079,
        0.083,
        'point',
        'gold',
      )
    }
  }
}
