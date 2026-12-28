import { horns } from '../classic-horns/index.mjs'

// Four colour stops are always in sRGB, from the socket to the brightest inlay.
const styles = [
  [
    'ivory',
    'Elfenben',
    '01',
    'Cinder',
    '5e2f31 b97349 e7bd87 fff5ce',
    'Vekstringer med en lys, glatt spiss.',
  ],
  [
    'obsidian',
    'Obsidian',
    '09',
    'Dune',
    '281f35 523146 b36a37 ffd47c',
    'Mørkt vulkansk glass med to smale gullbånd.',
  ],
  [
    'moonstone',
    'Månestein',
    '04',
    'Eclipse',
    '44387e 737ddf 90eeff fff4ce',
    'Sval glans med et lyst slør over buen.',
  ],
  [
    'lava',
    'Lavastein',
    '01',
    'Cinder',
    '29162c 4b2631 f46a23 ffe076',
    'Dype furer med glør mellom mørke flak.',
  ],
  [
    'venom',
    'Giftkrystall',
    '10',
    'Venom',
    '210f38 53316e 9ade27 efff87',
    'Grønn kjerne under en sprukket, mørk skorpe.',
  ],
  ['jade', 'Jade', '03', 'Grove', '083e3e 0c9073 8bdd93 ffe090', 'Lyse bladnerver i grønn jade.'],
  [
    'spark',
    'Lynmetall',
    '06',
    'Volt',
    '112868 2466da ffc627 ffffb0',
    'En skarp lysåre gjennom det blå metallet.',
  ],
  [
    'amethyst',
    'Ametyst',
    '07',
    'Bloom',
    '321747 823cb2 e184e7 ffe8fa',
    'Lyse, vridde årer med myke lilla overganger.',
  ],
  ['lacquer', 'Rød lakk', '05', 'Koi', '461827 a71b30 fd4b21 ffd67a', 'Lakk med gullstøv og en mørk spiss.'],
  [
    'frost',
    'Iskrystall',
    '02',
    'Glacier',
    '183279 287fea 4ae4ff f5ffff',
    'Skarpe isflater med lyse bruddlinjer.',
  ],
  [
    'pearl',
    'Perlemor',
    '08',
    'Abyss',
    '10436a 219f9d 8aefde ffabd8',
    'Bølger i turkis med et svakt rosa skjær.',
  ],
  ['amber', 'Rav', '03', 'Grove', '582332 ad5022 f59e1e fff1a2', 'Varmt rav med lyse korn og gylne spisser.'],
]
export const finishes = Object.freeze(
  styles.map(([key, material, body, bodyName, colors, description], i) =>
    Object.freeze({
      ...horns[i],
      key,
      material,
      body,
      bodyName,
      colors: Object.freeze(colors.split(' ').map((x) => `#${x}`)),
      description,
    }),
  ),
)
