// The suggested body finish is for the gallery only. No selection changes
// the owner's Classic, its horns, or any of its existing materials.
const catalogue = [
  [
    'horn',
    'sun',
    'Solbånd',
    'dawn',
    'ffb72c b31322 fff3ae',
    'Gylne kanter rundt rød emalje og utskårne solruter.',
  ],
  ['horn', 'twins', 'Tvillingis', 'glacier', 'b1daf9 00bde9 f4ffff', 'To sølvringer med isblå spisser.'],
  [
    'horn',
    'arc',
    'Stjernebro',
    'nebula',
    'ffba46 ba5bff fff5c7',
    'To gullringer med små perler og en hengende stjerne.',
  ],
  ['ear', 'drop', 'Havdråpe', 'surf', 'ffbf44 00d3e5 cfffff', 'En slipt vanndråpe i et lite gullfeste.'],
  ['ear', 'crescent', 'Månedans', 'silk', 'ffae78 941a8a fff3d8', 'En åpen månesigd med en lys perle.'],
  ['ear', 'feather', 'Vindfjær', 'peacock', 'ffc646 00bfa9 99fbff', 'Små fjær av turkis i en gyllen vifte.'],
  [
    'neck',
    'links',
    'Kongelenke',
    'caldera',
    'ffab2b 6e1530 fff6ac',
    'Brede, sammenflettede gullringer rundt halsen.',
  ],
  [
    'neck',
    'pearls',
    'Fjordperler',
    'glacier',
    'e0f5ff 007eac eedaff',
    'Lyse perler mellom mindre, blå steiner.',
  ],
  [
    'neck',
    'collar',
    'Solkrage',
    'regal',
    'ffb737 008f8a fff3a8',
    'En bred halsring med turkise plater og gullkant.',
  ],
  [
    'pendant',
    'compass',
    'Ledestjerne',
    'thunder',
    'ffc03f 018dec ffffd4',
    'Åtte spisser og en blå stein i midten.',
  ],
  [
    'pendant',
    'seal',
    'Runesegl',
    'canopy',
    'ffb33e 00db90 a7ffce',
    'Et innfelt merke av grønn stein i en sirkelformet ramme.',
  ],
  ['pendant', 'heart', 'Dragehjerte', 'koi', 'ffb955 ec163d ffaf9b', 'Et fasettslipt rubinhjerte i gull.'],
]
export const pieces = Object.freeze(
  catalogue.map(([slot, id, name, look, palette, description]) =>
    Object.freeze({
      slot,
      id,
      name,
      look,
      description,
      colors: Object.freeze(palette.split(' ').map((x) => `#${x}`)),
    }),
  ),
)
