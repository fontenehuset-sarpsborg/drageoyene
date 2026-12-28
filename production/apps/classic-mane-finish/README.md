# Classic · Mankematerialer 1.0

Privat prøve for voksen Classic med deler, 27. desember 2026. Modulen er laget mot PR 67, `c22b7163`. Arkivet inneholder bare denne nye mappen. Det følger ingen modeller, kroppsteksturer eller filer fra Dragon Creator 2.0 med. Visningen i HTML leveres separat og inneholder privat modell.

## Lokal utprøving

Bruk en separat kopi av PR 67 med prosjektets avhengigheter. Legg mappen i `production/apps/classic-mane-finish/`. Kjør fra `production` med Node 24.

```sh
node --test apps/classic-mane-finish/finish.test.mjs
node apps/classic-mane-finish/verify.mjs /privat/sti/adult-parts.glb
```

Den første prøven kontrollerer de tolv overflatene, endene på hver lokk, uavhengige farger og oppdatering av materialet. Den andre krever den private modellen med fingeravtrykk som starter med f5fd67eb. Den sjekker overflatevalget på alle brukte punkter for 3 vingepar × 12 manker × 12 hornpar, samt tilbakeføring. Den måler ingen bildefrekvens og vurderer ikke hvor godt delene passer sammen visuelt.

## Bruk i en egen modellviser

`styles` inneholder forslag til kombinasjoner. Formen velges med `id`, overflaten med `key`. Paletten har fire farger. Kroppen og hornene kan beholdes ved bytte. Bruk modellens vanlige kart for kropp og skjell, med `agile`, `balanced` og `heavy` for hver. Kall `identify` fra modellbiblioteket på originalfilen før innlasting.

```js
import { styles } from './index.mjs'
import { bindColouredClassic, pigments, loadCoats, maneSkin, updateMane } from './material.mjs'

// mesh er body på en egen kopi av scenen. profile kommer fra identify.
const original = mesh.material
const dragon = bindColouredClassic(mesh, profile)
const silk = styles[0]
dragon.mane.select(silk.id)
const coats = loadCoats(pigments(silk.key, silk.colors, 'ivory'))
const material = maneSkin(0, bodyMaps, scaleMaps, 'scales', coats)
mesh.material = material

// Bytt materiale uten å endre formen, kroppens kart eller hornets farger.
const ice = styles[7]
const next = loadCoats(pigments(ice.key, ice.colors, 'ivory'))
updateMane(material, next, 0, 1)
coats.dispose()

// Når visningen lukkes
mesh.material = original
material.dispose()
next.dispose()
dragon.dispose()
```

Bruk én styring per modell. Behold animasjonsrekkefølgen fra PR 67. `updateMane` tar ruhet fra −0,5 til 0,5 og struktur fra 0 til 1,6. Generer fargekart når valget endres, helst i bakgrunnen. Frigjør gamle kart først når alle som brukte dem er oppdatert. Modulen bygger videre på overflatekoden fra PR 66. Test på nytt når den endres.

Dette er en separat prøve. Før den kan kobles til PR 60 må visningen håndtere bytte av vinger, berøring, markering og lagrede oppskrifter.
