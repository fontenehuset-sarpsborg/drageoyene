import { BufferAttribute } from 'three'
import { manes } from '../classic-manes/index.mjs'
import { bake } from './paint.mjs'

const pairings = [
  ['silk', 'Silkepels', '01', 'ivory', '5d1928 be4932 ffad58 fff2c9', 'Fine, blanke hår med lyse tupper.'],
  ['storm', 'Tordenglass', '06', 'spark', '0b173c 205aa6 82defc ffe26d', 'Lyse lyn gjennom blått glass.'],
  [
    'sable',
    'Løvepels',
    '09',
    'amber',
    '492235 a44823 f3a139 ffe6a2',
    'Tett, gyllen pels med mørkere røtter.',
  ],
  ['coal', 'Glør', '01', 'lava', '270f24 952134 ff6413 ffe585', 'Glødende sprekker langs lokkene.'],
  [
    'fern',
    'Bladverk',
    '03',
    'jade',
    '07352a 178359 a4da4e f5ffa0',
    'Én midtnerve med små årer ut til sidene.',
  ],
  [
    'quill',
    'Påfuglfjær',
    '10',
    'obsidian',
    '22193d 5635a2 16c9ae fce57e',
    'Skrå fjærstrå med et lyst øye i hver fjær.',
  ],
  [
    'velvet',
    'Fløyel',
    '07',
    'amethyst',
    '250e35 81286b ea71c1 ffe4f5',
    'Myk glans og rosenrøde bånd som snor seg.',
  ],
  ['ice', 'Blåis', '02', 'frost', '102d61 1e82cc 84edff f9ffff', 'Skarpe, lyse bruddlinjer i blå is.'],
  [
    'down',
    'Månedun',
    '04',
    'moonstone',
    '453575 9997d6 edeaff fff1c1',
    'Lette dusker med varmt lys på tuppene.',
  ],
  ['surf', 'Sjøskum', '08', 'pearl', '052748 007e94 47e4ce f8fff3', 'Lyse skumringer over mørke bølger.'],
  ['enamel', 'Emalje', '05', 'lacquer', '370e24 b8202a ff5f37 ffd47e', 'Røde flater med en smal gullkant.'],
  [
    'aurora',
    'Nordlys',
    '04',
    'obsidian',
    '160f42 5037a6 21dac7 b9ffce',
    'Lange lysbånd i fiolett og turkis.',
  ],
]
export const styles = Object.freeze(
  pairings.map(([key, material, body, horn, hex, description], i) =>
    Object.freeze({
      ...manes[i],
      key,
      material,
      body,
      horn,
      colors: Object.freeze(hex.split(' ').map((s) => `#${s}`)),
      description,
    }),
  ),
)
export function manePath(g) {
  const count = g.attributes.position.count
  if (count < 12203) throw new RangeError('Expected adult Classic with parts')
  const out = new BufferAttribute(new Float32Array(count * 4), 4)
  for (let i = 0; i < 18; i++) {
    const start = 10547 + 92 * i
    const offset = [0.21, 0.43, 0.05, 0.85, 0.17, 0.69, 0.4, 0.83, 0.11, 0.45, 0.79][i > 10 ? i - 7 : i]
    const side = i > 10 ? -1 : 1
    out.setXYZW(start + 10, 0, 0, 0, 1)
    for (let r = 0; r < 9; r++)
      for (let k = 0; k < 10; k++) {
        const a = 2 * Math.PI * ((side * k) / 10 + offset)
        out.setXYZW(
          start + 10 * r + (r ? 1 : 0) + k,
          [0, 0.095, 0.217, 0.34, 0.466, 0.596, 0.723, 0.835, 0.93][r],
          Math.cos(a),
          Math.sin(a),
          1,
        )
      }
    out.setXYZW(start + 91, 1, 0, 0, 1)
  }
  return out
}
export const paintMane = (key, colors) => bake(key, colors ?? styles.find((x) => x.key === key)?.colors)
