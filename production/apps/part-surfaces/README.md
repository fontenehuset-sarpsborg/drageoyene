# Delte overflater · 1.0

[Delguiden](../../docs/PART_FITTING.md) beskriver hvor en del kan sitte. Farge, glans og mønster velges separat. Den private Wyvern-prøven bruker de tolv [oppskriftene for Classic-horn](../classic-horn-finish/README.md) på horn, vingehender og haler. Her gjenbruker vi bare måten å lage overflatene på. Å overføre selve delene krever ny passform.

## Bruk

Kjør fra produksjonsmappen. Denne koden trenger ingen modell.

```js
import {bake, recipes} from './apps/part-surfaces/index.mjs'

const {width, count, masks, relief} = bake()
const {key, name, colors} = recipes[0]
```

Bruk nøkkelen som varig identitet. Lag tabellene én gang ved bygging. Begge har tolv lag på 128 × 128 punkter, fire byte per punkt. De bruker til sammen 1,5 MiB uten mindre kopier og omtrent 2 MiB med alle nivåer. Last inn ett felles par for alle dragene. Tallene gjelder bare disse to tabellene.

- Hvert lag svarer til én oppskrift i samme rekkefølge som i recipes. De tre første kanalene i masks angir vektene for de tre første fargene. Siste vekt er det som gjenstår til 1, minst 0. Del på summen av de fire vektene for å avrundingssikre. Bland fire sRGB-farger før omregning til lineært lys. Fjerde kanal angir hvor matt overflaten er.
- I relief angir to kanaler helningen, med 128 som flatt. De to siste angir metall og egen glød. Begge tabeller inneholder rådata. Bruk gjentakelse rundt delen og avslutt ved roten og spissen.
- Mål avstanden langs hver gren fra festet i hvile. La mønsteret følge disse punktene. Hold munnen utenfor når delene tegnes sammen med den. Prøv materialbytte midt i bittet på alle aldre.
- Sjekk hver overflate med samme fire farger og deretter med egne farger. Sammenlign også hele dragen på 65 piksler. På Baby lignet Perlemor og Månestein i liten størrelse.

## Kontroll

Kjør `node --test test/part-surfaces.test.mjs`. Testen sammenligner de tolv lagene mot utgangspunktet ved samme oppløsning. Den private prøven dekker seks nye og tre eldre former, tre balanserte kropper, tre aldersversjoner og tolv materialer. Ti drager i flukt ga 24 tegnekall både med og uten nye overflater i Chromium. Mål bildefrekvens på telefon før det trekkes konklusjoner om fart.
