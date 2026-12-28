import { styles as backs } from '../classic-ridge-finish/index.mjs'
import { tips } from '../classic-tailtips/index.mjs'
import { bake } from './paint.mjs'

// Suggested combinations. The material key is independent of the shape id.
const sets = [
  [
    'classic',
    'sunfire',
    'Solglød',
    'sun',
    '80132b e53618 ffa016 fff5ad',
    'Bølgende gullstrøk gjennom rød emalje.',
  ],
  [
    'arrow',
    'blued',
    'Blåstål',
    'steel',
    '091936 185a9c 69dafa f6ffff',
    'Brede slipte flater og en lys, skarp midtrygg.',
  ],
  [
    'swallow',
    'nacre',
    'Perlemor',
    'agate',
    '0b3b66 02a1a3 72f6dd fff6e9',
    'Lyse bølgebånd over sjøgrønn perlemor.',
  ],
  [
    'mace',
    'basalt',
    'Lavakjerne',
    'magma',
    '190e21 5d2635 ff591c ffe372',
    'Mørk basalt med varme sprekker mellom steinene.',
  ],
  [
    'crescent',
    'lunar',
    'Månesølv',
    'stars',
    '170f3b 562296 b677fc fffdd4',
    'En sølvbue og små stjerner mot fiolett.',
  ],
  [
    'leaf',
    'sprout',
    'Vårskudd',
    'vine',
    '063637 108046 94d538 fff9a5',
    'To gylne midtnerver og buede årer i grønn jade.',
  ],
  [
    'bolt',
    'static',
    'Stormglass',
    'bolt',
    '0b1644 2845ae ffb41e fffff1',
    'Et lyst, kantet lyn gjennom mørkeblått glass.',
  ],
  [
    'bud',
    'quartz',
    'Rosekvarts',
    'rose',
    '541334 b93369 ff97bb fff4dc',
    'Rosa krystall med lyse, vridde kronblad.',
  ],
  [
    'trident',
    'bronze',
    'Solbronse',
    'tortoise',
    '112830 018f89 db7927 fff4a2',
    'Blanke bronseegger med innlagt turkis.',
  ],
  [
    'pincer',
    'carmine',
    'Karmosin',
    'lacquer',
    '490b2c c4162c ff6333 fff4ca',
    'Dyp rød lakk med smale gullbånd og lyse klør.',
  ],
  [
    'fan',
    'plume',
    'Påfuglsilke',
    'eye',
    '100e39 1f45a2 0bceb8 fff089',
    'Turkise fjær med gulldråper rundt mørke øyne.',
  ],
  [
    'sting',
    'toxin',
    'Giftbrodd',
    'quill',
    '140e25 593081 91db15 f5ff80',
    'Mørke panserledd med brede, lyse varselstriper.',
  ],
]
export const styles = Object.freeze(
  sets.map(([id, key, material, ridge, palette, description]) => {
    const { body, horn, mane } = backs.find((x) => x.key === ridge)
    const { name } = tips.find((x) => x.id === id)
    return Object.freeze({
      id,
      key,
      name,
      material,
      body,
      horn,
      mane,
      ridge,
      colors: Object.freeze(palette.split(' ').map((x) => `#${x}`)),
      description,
    })
  }),
)
export function paintTip(key, colors) {
  const s = styles.find((x) => x.key === key)
  if (!s) throw new RangeError('Unknown Classic tip finish')
  return bake(key, colors ?? s.colors)
}
