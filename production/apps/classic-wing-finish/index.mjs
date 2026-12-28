import { styles as tails } from '../classic-tailtip-finish/index.mjs'
import { wings } from '../classic-wings-v2/index.mjs'
import { bake } from './paint.mjs'

// Display combinations only. Shape and wing finish are independent.
const sets = [
  [
    'classic',
    'dawn',
    'Solseil',
    'sunfire',
    '600c29 e83417 ffb128 fff4ac',
    'Gylne solstråler over rød vingehud.',
  ],
  ['sail', 'canopy', 'Løvverk', 'sprout', '04352e 139341 a4e837 fff7ae', 'Buede bladnerver og en lys kant.'],
  ['swift', 'surf', 'Havskum', 'nacre', '062753 007da1 52e9ce f5ffef', 'Perlemor med skummende bølgetopper.'],
  [
    'lance',
    'glacier',
    'Iskrystall',
    'blued',
    '092451 296bbb 7ddfff f4ffff',
    'Lange, slipte flater med frosthvite brudd.',
  ],
  [
    'moth',
    'silk',
    'Keisersilke',
    'quartz',
    '290e37 b61a57 ff9cbd ffe39f',
    'Fløyelsmyk silke med mørke øyeflekker i gullrammer.',
  ],
  [
    'talon',
    'caldera',
    'Lavastein',
    'basalt',
    '140e23 592237 ff4a09 fff17e',
    'Mørke flak med glødende sprekker.',
  ],
  [
    'crown',
    'regal',
    'Kongebronse',
    'bronze',
    '112432 009689 ed8a29 fff4a3',
    'Turkise innfellinger mellom bånd av bronse.',
  ],
  [
    'plume',
    'peacock',
    'Påfuglfjær',
    'plume',
    '140e42 2843b3 06dcbe ffed79',
    'Gylne dråper og blå øyne i en vifte av fjær.',
  ],
  [
    'veil',
    'nebula',
    'Stjerneslør',
    'lunar',
    '130f39 5421aa e88afe fffce6',
    'Et bølgende lysbånd med små og store stjerner.',
  ],
  [
    'shield',
    'koi',
    'Koiporselen',
    'carmine',
    '410f29 e72b16 fff3ce ffc04b',
    'Røde øyer og gylne, overlappende skjell i lys glasur.',
  ],
  [
    'volt',
    'thunder',
    'Tordenglass',
    'static',
    '0b1247 3042b7 ffb418 fffcea',
    'Hvitgule lyn gjennom mørkt glass.',
  ],
  [
    'luna',
    'viper',
    'Gifthud',
    'toxin',
    '180e32 582f97 9ce722 f9ff83',
    'Lyse, mørkkjernede ringer på fiolett hud.',
  ],
]
export const styles = Object.freeze(
  sets.map(([id, key, material, tip, palette, description]) => {
    const { name } = wings.find((w) => w.id === id)
    const { body, horn, mane, ridge } = tails.find((s) => s.key === tip)
    return Object.freeze({
      id,
      key,
      name,
      material,
      body,
      horn,
      mane,
      ridge,
      tip,
      description,
      colors: Object.freeze(palette.split(' ').map((x) => `#${x}`)),
    })
  }),
)

export function paintWing(key, colors) {
  const item = styles.find((s) => s.key === key)
  if (!item) throw new RangeError('Unknown Classic wing finish')
  return bake(key, colors ?? item.colors)
}
