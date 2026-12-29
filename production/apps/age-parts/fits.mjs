// Coordinates in each original Classic bind pose. X points towards the nose,
// Y up. Mirror positive Z for the other side. Never scale one age into another.
export const fits = {
  baby: {
    count: 14531,
    digest: 'b9ee9d84ef1768ae20e58808b0a968f152ca648c0e1487db64803f06b45d286b',
    // Centre of the horn band, direction, section radius, run to the tip.
    horn: [[0.234, 1.623, 0.338], [-0.72, 0.69, 0.06], 0.119, 0.148],
    mane: [0.155, 1.55, 0.115, 0.34],
    ridge: [
      [0.026, 0.74, 0.14],
      [-0.12, 0.713, 0.129],
      [-0.264, 0.648, 0.112],
    ],
    tip: [-0.916, 0.409, 0, 0.246],
    // Wrist X, longest finger X and its lower edge.
    collar: [0.276, 1.576, 0.311, 0.389],
    nape: [0.191, 1.501, 0.371],
    tailFrame: [-0.944, 0.412, 0.248, 1.17],
    top: 0.961,
    width: [0.39, 0.43],
    wing: [0.024, -0.269, 0.625],
    // Top of toe zone, then front and back toe pivots, widths and lengths.
    foot: [0.24, [0.488, 0.3, 0.313], [-0.112, 0.43, 0.286]],
  },
  young: {
    count: 12793,
    digest: '3becaf835444a99e484eaca48a2dae999eea964a87616174521a370b7e19041d',
    horn: [[0.84, 2.459, 0.389], [-0.91, 0.257, 0.284], 0.069, 0.266],
    mane: [0.986, 2.36, 0.081, 0.484],
    ridge: [
      [0.53, 1.38, 0.253],
      [0.3, 1.39, 0.238],
      [0.08, 1.37, 0.212],
      [-0.14, 1.28, 0.19],
      [-0.356, 1.15, 0.16],
    ],
    tip: [-1.609, 0.96, 0, 0.39],
    collar: [0.951, 2.425, 0.341, 0.473],
    nape: [0.966, 2.246, 0.497],
    tailFrame: [-1.651, 0.975, 0.397, 0.94],
    top: 2.061,
    width: [0.408, 0.513],
    wing: [0.647, -0.146, 1.186],
    foot: [0.27, [1.134, 0.336, 0.354], [-0.196, 0.623, 0.311]],
  },
  adult: {
    count: 8050,
    digest: 'd0807eed550cffe193ff8f6300f6dd91f99b4ba42a6e0de434c359fc00290c26',
    horn: [[1.524, 4.261, 0.607], [-0.8, 0.34, 0.47], 0.149, 0.49],
    mane: [1.783, 4.061, 0.171, 0.909],
    ridge: [
      [0.695, 2.39, 0.593],
      [0.267, 2.24, 0.528],
      [-0.143, 2.08, 0.468],
      [-0.546, 1.91, 0.4],
      [-0.937, 1.742, 0.332],
    ],
    // The adult already has a flame. Shape the flame itself.
    flame: [-2.28, 2.64, 1.84],
    collar: [1.84, 4.12, 0.52, 1],
    nape: [1.65, 3.68, 1],
    tailFrame: [-2.307, 2.557, 1, 0],
    top: 3.394,
    width: [1, 1],
    wing: [1.03, -1.148, 1.709],
    foot: [0.5, [1.79, 1.09, 0.788], [-0.84, 1.06, 0.683]],
  },
}
