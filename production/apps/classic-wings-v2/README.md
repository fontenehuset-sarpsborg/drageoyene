# Classic · Vingebibliotek 2.0

Privat formprøve på voksen Classic med fire deler (f5fd67eb). De tre parene fra [1.0](../classic-wings/README.md) beholder form, id og innstillinger. Ni nye par bruker samme skulderfeste og de elleve bevegelsene. Vingene vises i gråtoner. Ingen nye materialer eller effekter inngår.

| Nr. | Navn | Id | Hele figuren i trekanter |
| --- | --- | --- | ---: |
| 01 | Klassisk | `classic` | 21 106 |
| 02 | Blad | `sail` | 22 682 |
| 03 | Sigd | `swift` | 21 742 |
| 04 | Spyd | `lance` | 22 748 |
| 05 | Sommerfugl | `moth` | 23 310 |
| 06 | Klo | `talon` | 22 748 |
| 07 | Krone | `crown` | 22 772 |
| 08 | Fjær | `plume` | 22 898 |
| 09 | Slør | `veil` | 22 898 |
| 10 | Skjold | `shield` | 22 748 |
| 11 | Lyn | `volt` | 23 160 |
| 12 | Månebue | `luna` | 22 748 |

Antall gjelder med de fire opprinnelige delene. Hvert par erstatter begge vingene i samme figur. Fjær har fjærformede fliker i sammenhengende vingehud. Hver flik følger bevegelsen til vingen.

## Bruk

Ved direkte bruk på en egen modellkopi følges [oppsettet for 1.0](../classic-wings/README.md) med import fra `classic-wings-v2/index.mjs`. Velg fra `wings` med id, navn og beskrivelse. Lengde og bredde går fra −1 til 1. Vingespenn og fold styres som før av kroppen. Fold justerer stillingen innenfor dagens bevegelse. Full sammenlegging krever en egen prøve.

På Classic med muskler og fire utskiftbare deler brukes den eksisterende styringen én gang. Unngå dobbel binding.

```js
import { bindFinishedTips } from '../classic-tailtip-finish/material.mjs'
import { wings } from './index.mjs'

const c = bindFinishedTips(mesh, profile)
c.selectWing(wings[7].id)
c.beforePose()
mixer.update(dt)
c.afterPose()
scene.updateMatrixWorld(true)
// On closing
c.dispose()
```

Det gamle biblioteket har fortsatt bare tre valg. Koden som håndterer muskler og horn bruker den utvidede listen. Skjermen i Dragon Creator og den opprinnelige modellavtalen er urørt. En eldre leser må sjekke at den støtter valgt id før en oppskrift lastes.

## Kontroller 28. desember 2026

Fra production med avhengigheter og en privat modellfil

```sh
node --test apps/classic-*/*.test.mjs
node apps/classic-wings/verify.mjs /privat/sti/adult-parts.glb
node apps/classic-wings/verify.mjs /privat/sti/adult-parts.glb --v2
node apps/classic-wings-v2/verify.mjs /privat/sti/adult-parts.glb
```

- Den samme kontrollen av skjøter, skulder, bytte og tilbakeføring dekker 2 376 stillinger i 1.0 og 9 504 i 2.0. Egen prøve med 144 vingebytter sjekker at øvrige valg beholdes.
- En uavhengig sammenligning ga identiske modellverdier for de tre tidligere parene i 54 oppsett. En separat kontroll av 180 oppsett fant 16 uendrede festepunkter på hver side.
- En separat kollisjonsprøve på standarddelene dekket alle par og bevegelser. 4 092 prøver på standardmål, 25 344 ved yttergrenser for lengde og bredde og 6 336 med flere kropps- og foldinnstillinger ga ingen registrerte åpninger eller treff mot kroppen eller andre deler av vingen. Prøven gjelder utvalgte tidspunkter. Den dekker ikke alle kombinasjoner med nye horn og ryggdeler.
- En kort kant ved skulderen på Skjold ble opptil 1,94 ganger så lang som i hvile under Skvett. Klassisk nådde 1,93. Se særlig på dette punktet før mønstre legges på.
- Visuell agentkontroll mot konseptarket i gråtoner peker på Krone og Lyn som mest kantete. Sammenlign dem bakfra og i profil. Fysisk telefon, Safari og gjennomgang hos eieren gjenstår.
