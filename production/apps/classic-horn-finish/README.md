# Hornmaterialer 1.0

Eieren ønsker å beholde alle tolv hornparene i [Hornbibliotek 1.0](../classic-horns/README.md). Dette er en separat fargeprøve på voksen Classic med fire deler, f5fd67eb. Form, lengde, spredning, skjelett og muskler er uendret. Ingen nye godkjenninger i Asset Pipeline. Ingen endringer i Dragon Creator.

| Nr. | Form | Materiale | Classic |
| --- | --- | --- | --- |
| 01 | Klassisk | Elfenben | Cinder |
| 02 | Okse | Obsidian | Dune |
| 03 | Månesigd | Månestein | Eclipse |
| 04 | Vær | Lavastein | Cinder |
| 05 | Gaffel | Giftkrystall | Venom |
| 06 | Blad | Jade | Grove |
| 07 | Lyn | Lynmetall | Volt |
| 08 | Spiral | Ametyst | Bloom |
| 09 | Krok | Rød lakk | Koi |
| 10 | Krystall | Iskrystall | Glacier |
| 11 | Lyre | Perlemor | Abyss |
| 12 | Gevir | Rav | Grove |

## Kobling til en egen visning

Valgene i tabellen er startverdier. Bruk feltet id til form, key til materiale og fire farger i sRGB til paletten. Alle tre kan velges uavhengig. Under er et eksempel hvor Gaffel får jade med farger fra Iskrystall.

```js
import {bindFinishedClassic, finishes, hornSkin, paint, textures, updateFinish} from './index.mjs'

const classic = bindFinishedClassic(mesh, profile)
const shape = finishes[4]
classic.horns.select(shape.id)
const pixels = paint(finishes[5].key, finishes[9].colors, shape.id === 'fork')
const coat = textures(pixels)
mesh.material = hornSkin(bodyIndex, bodyMaps, scaleMaps, 'scales', coat)
updateFinish(mesh.material, coat, -0.1, 1.2)
classic.beforePose()
mixer.update(seconds)
classic.afterPose()
```

- Kontroller filen med identify som for Muskler 3.0. Bruk én binding per drage. Denne inkluderer kropp, vinger og horn. La den opprinnelige filen være urørt. Bruk utseendene 0–9 fra Classic Materials og samme kart som i Muskler 3.0.
- Bruk classic.horns.load med oppskriften fra Hornbibliotek. Velg vinger med classic.selectWing. Ved bytte til eller fra Gaffel må kartene velges på nytt fordi mønsteret skal møtes i delingen. Gjenbruk kartene ved endring av lengde, spredning, glans og struktur.
- Ved endring av kroppsform brukes updateSurface fra classic-muscles-v3/surface.mjs med verdiene fra classic.snapshot().values. Visningen bruker Balansert og klassiske vinger. Materialet støtter både faste og tilpassede kroppskart.
- updateFinish tar en endring av ruhet fra −0,5 til 0,5 og styrke på relieffet fra 0 til 1,6. Lavere ruhet gir mer glans. Fargeendringer beholder ruhet, glød, relieff og metallnivå.
- Beregn kart ved valg eller i bakgrunnen. Unngå beregning per bilde. To kart på 256 × 256 med fire byte per piksel bruker til sammen omtrent 683 KiB med alle nedskalerte nivåer. Formen får ett ekstra sett koordinater. Alt tegnes på den eksisterende kroppen. Slipp ubrukt materiale og kart med dispose når siste bruker er ferdig, og kall classic.dispose ved lukking.
- Ingen lagring av brukerens valg i prosjektet. Dragefil, bilder og film holdes privat.

## Kontroller 27. desember 2026

Kjør fra production med avhengigheter installert. Den siste testen trenger den private filen.

```sh
node --test apps/classic-horn-finish/finish.test.mjs
node apps/classic-horn-finish/verify.mjs "$CLASSIC_WITH_PARTS"
```

Sammenligningen mot Hornbibliotek omfatter 12 par × 5 innstillinger × 3 vinger × 11 bevegelser. Ved tilbakebytte til Gevir må originalen kunne kopieres uendret. Det ekstra koordinatsettet tas derfor midlertidig ut ved kopiering.

En uavhengig kontroll i arbeidsområdet tegnet hornene i 180 utsnitt og hele modellen i 36 utsnitt med lokal programvare. Det ble også sjekket at materialet på kroppen utenfor hornene gir samme piksler på en testflate. Kanten mot pannen er litt hard på Spiral og Krok. Noen årer strekkes i forgreningene på Gevir. Tallene er ikke en måling av fart eller minne på telefon. Filmen bruker eget studiolys. Farger og glans kan derfor variere noe i spillvisningen.
