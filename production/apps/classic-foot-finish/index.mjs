import { feet } from '../classic-feet/forms.mjs'
import { styles as wings } from '../classic-wing-finish/index.mjs'
import { bake } from './paint.mjs'

// Display pairings only. Shape, hide, claw and the rest of the dragon are independent.
const sets = [
  [
    'classic',
    'ivory',
    'Solbein',
    'Drageskjell',
    'Elfenben',
    'dawn',
    '9c1820 ff8b2d 8b3926 fff1b9',
    'Varme skjell med vokseringer i elfenben.',
  ],
  [
    'bear',
    'malachite',
    'Skogsjade',
    'Mosehud',
    'Malakitt',
    'canopy',
    '093d2e b3d93b 005644 82ffc5',
    'Myk mose og bølgende bånd i grønn stein.',
  ],
  [
    'swift',
    'plume',
    'Påfuglstål',
    'Fjærskjell',
    'Blåstål',
    'peacock',
    '10245b 13dfcb 141438 ffd256',
    'Turkise fjærskjell og mørke blader med gullkant.',
  ],
  [
    'snow',
    'rime',
    'Rimfrost',
    'Snøkrystaller',
    'Blåis',
    'glacier',
    '2264af d5f8ff 0b5ca8 c4ffff',
    'Seksarmet rim på blå hud, med skarpe brudd i isen.',
  ],
  [
    'spade',
    'bronze',
    'Solbronse',
    'Irrgrønn hud',
    'Børstet bronse',
    'regal',
    '133340 21ae9a 792b15 ffd471',
    'Graverte plater og brede egger av bronse.',
  ],
  [
    'raptor',
    'magma',
    'Glør',
    'Lavasprekker',
    'Vulkanglass',
    'caldera',
    '261733 ff4e10 260e26 ffb522',
    'Varm glød mellom mørke flak og gjennom glass.',
  ],
  [
    'crest',
    'blossom',
    'Rosekvarts',
    'Kronblad',
    'Rosenkrystall',
    'silk',
    '791151 ff91a9 751040 ffe3ef',
    'Lag på lag med kronblad og slipte rosa krystaller.',
  ],
  [
    'paddle',
    'shell',
    'Havperle',
    'Bølgehud',
    'Perlemor',
    'surf',
    '075485 46edd6 b677cd fff9d6',
    'Bølger og skum over brede klør med perleskinn.',
  ],
  [
    'spear',
    'venom',
    'Giftsplint',
    'Giftringer',
    'Giftkrystall',
    'viper',
    '401368 b490fa 1b3519 d8ff39',
    'Mørke ringer og en lysende grønn kjerne.',
  ],
  [
    'pincer',
    'lacquer',
    'Karmosin',
    'Koiskjell',
    'Rød lakk',
    'koi',
    'cc2614 fff0ca 9f071d ffd04a',
    'Røde øyer på lys bunn med gullbånd over lakk.',
  ],
  [
    'crag',
    'storm',
    'Tordenstein',
    'Stormskifer',
    'Lynmetall',
    'thunder',
    '102663 527dfa 16192e ffce38',
    'Blå skifer med forgylte lyn i mørkt metall.',
  ],
  [
    'crescent',
    'lunar',
    'Månestøv',
    'Stjernehud',
    'Månestein',
    'nebula',
    '26104c d468ff 7434ce 91fffb',
    'Små stjerner på fiolett hud og lysende månesigder.',
  ],
]
export const styles = Object.freeze(
  sets.map(([id, key, material, skinName, clawName, wing, palette, description]) => {
    const { name } = feet.find((f) => f.id === id)
    const { body, horn, mane, ridge, tip } = wings.find((w) => w.key === wing)
    return Object.freeze({
      id,
      key,
      material,
      skinName,
      clawName,
      name,
      body,
      horn,
      mane,
      ridge,
      tip,
      wing,
      description,
      colors: Object.freeze(palette.split(' ').map((h) => `#${h}`)),
    })
  }),
)
export function style(key) {
  const result = styles.find((s) => s.key === key)
  if (!result) throw new RangeError('Unknown Classic foot finish')
  return result
}
export function paintFoot(key, colors, clawKey = key) {
  const skin = style(key),
    nail = style(clawKey)
  return bake(key, clawKey, colors ?? [...skin.colors.slice(0, 2), ...nail.colors.slice(2)])
}
