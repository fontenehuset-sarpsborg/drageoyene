# Classic · Ryggmaterialer 1.0

Privat utprøving på voksen Classic med deler (f5fd67eb), basert på [Ryggbiblioteket](../classic-ridges/README.md). Modell, film og visning blir holdt utenfor GitHub. Ingen endring i Dragon Creator, spill eller publisering.

## Forslag til kombinasjoner

| Nr. | Rygg | Materiale | Nøkkel |
| --- | --- | --- | --- |
| 01 | Klassisk | Solkrystall | sun |
| 02 | Sagtann | Froststål | steel |
| 03 | Skjold | Skilpaddeskall | tortoise |
| 04 | Solseil | Stjernehimmel | stars |
| 05 | Spydkrone | Lynmalm | bolt |
| 06 | Kronblad | Bladgull | vine |
| 07 | Sigd | Rød lakk | lacquer |
| 08 | Basalt | Lavaskorpe | magma |
| 09 | Bølgekant | Havagat | agate |
| 10 | Vindblad | Giftfjær | quill |
| 11 | Kjempeplater | Rosenglass | rose |
| 12 | Sjøvifte | Påfugløye | eye |

Alle tolv overflater kan brukes på hver av de tolv formene. Det gir 144 par før fargevalg. De tolv formene er uendret. Farge, glans og styrken på detaljene kan endres separat. Lyse sprekker og stjerner ligger i materialet og bruker ingen partikler. Glass er ugjennomsiktig med malt glans.

## Koble på modellen

Bruk `bindFinishedRidges(mesh, profile)` fra `material.mjs` i stedet for den eldre bindingen. Den har samme styring av rygg, manke, horn, muskler og vinger. Kall `beforePose()` og `afterPose()` på hver side av animasjonsoppdateringen som før. Velg formen med `c.ridge.select(id)`. Et formbytte endrer ingen farger.

```js
import { textures } from '../classic-horn-finish/index.mjs'
import { paintRidge, styles } from './index.mjs'
import { bindFinishedRidges, loadCoats, pigments, ridgeSkin, updateRidge } from './material.mjs'

const original = mesh.material
const c = bindFinishedRidges(mesh, profile)
const s = styles[7]
c.ridge.select(s.id)
const coats = loadCoats(pigments(s.key))
const skin = ridgeSkin(Number(s.body) - 1, maps, layers, 'scales', coats)
mesh.material = skin

// Keep the body, horns and mane, change just the back.
const next = textures(paintRidge('agate', styles[8].colors))
updateRidge(skin, { ridge: next }, -0.1, 1.2)

// When closing the viewer
mesh.material = original
skin.dispose()
next.dispose()
coats.dispose()
c.dispose()
```

`maps` og `layers` er de tre kroppskartene og skjellkartene fra [Muskler 3.0](../classic-muscles-v3/README.md). Bruk `pigments(key, colors, horn, mane)` for et helt sett. Oppgi fire farger som #RRGGBB, eller bruk standardfargene. `updateRidge` tar en endring i matthet fra −0,5 til 0,5 og styrke fra 0 til 1,6. Send kun `{ ridge }` når manke og horn skal beholdes. Lag nye kart ved endring, aldri per bilde. Frigjør egne gamle kart når de er ute av bruk.

## Kontroll

Fra production med prosjektets avhengigheter på plass

```sh
node --test apps/classic-*/*.test.mjs
node apps/classic-ridge-finish/verify.mjs /privat/sti/adult-parts.glb
```

Første kommando dekker også overflater, fargevalg, endepunkter og uavhengige bytter. Den andre trenger privat modell og kontrollerer 14 plater med 1 792 punkter, 432 kombinasjoner med tre vingepar, ulike bevegelser og tilbakeføring til originalen.

Separat prøve i Chromium 28. desember 2026. Alle 144 par ga tolv ulike resultater per rygg i samme stilling uten fargeendring utenfor ryggen. Ett tegnekall i hovedbildet uten skygger. Sjekk særlig lyse spisser på Sigd mot vingen og de lave skjoldene i full figur. Visuell gjennomgang hos eieren og måling på fysisk telefon gjenstår.
