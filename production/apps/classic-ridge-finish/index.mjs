import { ridges } from '../classic-ridges/index.mjs'
import { bake } from './paint.mjs'

const sets = [
  [
    'sun',
    'Solkrystall',
    '01',
    'ivory',
    'silk',
    '68172b e34519 ffa925 fff8be',
    'Gylne krystallflater med lys som brytes i spissene.',
  ],
  [
    'steel',
    'Froststål',
    '02',
    'frost',
    'ice',
    '0b234b 2160a9 65d8f6 f5fcff',
    'Børstet blått stål med en blank, sølvhvit egg.',
  ],
  [
    'tortoise',
    'Skilpaddeskall',
    '09',
    'amber',
    'sable',
    '102237 612432 dc7920 fff0a2',
    'Rustrøde vekstringer rundt honninggule felt.',
  ],
  [
    'stars',
    'Stjernehimmel',
    '04',
    'moonstone',
    'aurora',
    '161135 442791 b26bff bfffff',
    'Et buet belte av stjerner på et fløyelsmørkt seil.',
  ],
  [
    'bolt',
    'Lynmalm',
    '06',
    'spark',
    'storm',
    '0e1747 214db1 ffb411 fff7aa',
    'Gule lyn med lyse forgreninger gjennom koboltblå stein.',
  ],
  [
    'vine',
    'Bladgull',
    '03',
    'jade',
    'fern',
    '073f3e 15854a 9fd642 fff298',
    'Fine årer som brer seg fra en gyllen midtnerve.',
  ],
  [
    'lacquer',
    'Rød lakk',
    '05',
    'lacquer',
    'enamel',
    '420e2d c42228 ff7844 fff0b1',
    'Røde lakklag med smale gullbånd og lyse tupper.',
  ],
  [
    'magma',
    'Lavaskorpe',
    '01',
    'lava',
    'coal',
    '241428 5d243c f45516 ffda61',
    'Brutt, matt stein med varme sprekker.',
  ],
  [
    'agate',
    'Havagat',
    '08',
    'pearl',
    'surf',
    '102452 067892 4ce0cb f8ffdd',
    'Bølgende mineralbånd med lyse kanter.',
  ],
  [
    'quill',
    'Giftfjær',
    '10',
    'venom',
    'quill',
    '231137 612d83 90d421 f1ff79',
    'Mørke fjær med lyse skråstriper og limegrønne spisser.',
  ],
  [
    'rose',
    'Rosenglass',
    '07',
    'amethyst',
    'velvet',
    '471744 9c3169 ff84b0 fff2ca',
    'Rosa glass med en lys slipt kant og et indre roseblad.',
  ],
  [
    'eye',
    'Påfugløye',
    '08',
    'obsidian',
    'aurora',
    '12113e 2343a2 10d9c3 ffea82',
    'Et dypt blått øye i hver finne med en turkis og gyllen ring.',
  ],
]
export const styles = Object.freeze(
  sets.map(([key, material, body, horn, mane, palette, description], i) =>
    Object.freeze({
      ...ridges[i],
      key,
      material,
      body,
      horn,
      mane,
      colors: Object.freeze(palette.split(' ').map((x) => `#${x}`)),
      description,
    }),
  ),
)
export function paintRidge(key, colors) {
  const s = styles.find((s) => s.key === key)
  if (!s) throw new RangeError('Unknown ridge finish')
  return bake(key, colors ?? s.colors)
}
