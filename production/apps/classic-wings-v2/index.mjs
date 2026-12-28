import { bindWingFamily, wingIds as originals } from '../classic-wings/index.mjs'
import { shape, split } from './profiles.mjs'

const catalogue = [
  ['classic', 'Klassisk', 'To buer og en spiss mellom dem.'],
  ['sail', 'Blad', 'Et bredt blad med jevn bakkant.'],
  ['swift', 'Sigd', 'En lang, bakoverbøyd spiss.'],
  ['lance', 'Spyd', 'En lang, smal vinge med en rett egg.'],
  ['moth', 'Sommerfugl', 'To runde fliker med en dyp vik mellom dem.'],
  ['talon', 'Klo', 'En tykk bue som smalner til en krok.'],
  ['crown', 'Krone', 'Tre tinder langs overkanten.'],
  ['plume', 'Fjær', 'Fjærformede fliker langs bakkanten.'],
  ['veil', 'Slør', 'En lang, hengende flik under en høy bue.'],
  ['shield', 'Skjold', 'Et kort, bredt skjold med en kantet spiss.'],
  ['volt', 'Lyn', 'En brutt forkant og forskjøvede spisser.'],
  ['luna', 'Månebue', 'En åpen bue med høy, oppsvingt spiss.'],
]
export const wings = Object.freeze(
  catalogue.map(([id, name, description]) => Object.freeze({ id, name, description })),
)
export const wingIds = Object.freeze(wings.map((w) => w.id))
const extensions = new Map(
  wingIds
    .filter((id) => !originals.includes(id))
    .map((id) => [
      id,
      { split: (x, y, u, v) => split(id, x, y, u, v), point: (x, y, z) => shape(id, x, y, z) },
    ]),
)
export function bindWings(mesh, profile) {
  return bindWingFamily(mesh, profile, extensions)
}
