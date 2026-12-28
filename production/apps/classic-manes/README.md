# Mankebibliotek 1.0

Privat formprøve på voksen Classic med fire deler, f5fd67eb. Eier vil beholde alle tolv [hornmaterialer](../classic-horn-finish/README.md). De er tilgjengelige uavhengig av manken. Visningen bruker samme grå kropp og klassiske horn hele veien. Ingen manker er godkjent i Asset Pipeline. Ingen endringer i Dragon Creator.

| Nr. | Manke | Valg |
| --- | --- | --- |
| 01 | Klassisk, original | classic |
| 02 | Storm | gale |
| 03 | Løve | lion |
| 04 | Flamme | flare |
| 05 | Bladkrans | leaf |
| 06 | Fjær | plume |
| 07 | Krøll | curl |
| 08 | Iskrone | shard |
| 09 | Sky | cloud |
| 10 | Bølge | wave |
| 11 | Piggkam | crest |
| 12 | Fossefall | cascade |

## Bruk i en egen visning

Bruk den kontrollerte voksenfilen fra dragon-creator-model. Koble til én gang. Bytt vinger gjennom selectWing. Lagre mankens innstillinger ved siden av oppskriftene for kropp og horn.

```js
import { bindManedClassic } from './index.mjs'

const classic = bindManedClassic(mesh, profile)
classic.horns.select('sweep')
classic.mane.select('plume')
classic.mane.resize(0.35, -0.2)
const saved = classic.mane.snapshot()
classic.mane.load(saved)

classic.beforePose()
mixer.update(seconds)
classic.afterPose()
```

Kall classic.dispose() ved avslutning. Lengde og fylde har hver skala fra −1 til 1, med 0 som utgangspunkt. Velg classic og sett begge til 0 for å få tilbake originalen nøyaktig. Innstillingene er relative. Enkelte lokker kan forlenges mindre for å gå klar av ryggpynten.

## Form og bevegelse

Alle tolv deler de samme 18 festene og 3 240 trekantene. De første 21 punktene i hver lokk blir stående fast på hodet. De neste følger gradvis mer av lokkens egen bevegelse. Hver form bygges fra originalen ved endring. Svai følger eksisterende animasjon i alle elleve bevegelser. Ingen beregning av hårfysikk eller nye materialer per bilde. Nabogruppene overlapper med vilje for å gi fylde. De nederste lokkene kan ligge inntil hals og skulder. På Iskrone og Bladkrans smalner tre lokker litt i den skarpeste bøyen når de blir korte eller fyldige. Enkelte små flater ved nakken kan fortsatt strekkes i flukt.

## Kontroll

Kjør fra production. Første prøve bruker en kunstig krage. Den andre krever eierens private fil og skriver ingen modell til disk.

```sh
node --test apps/classic-manes/manes.test.mjs
node apps/classic-manes/verify.mjs /path/to/adult-parts.glb
```

Den andre prøven sammenligner med Hornmaterialer 1.0. Tolv manker × tre vingepar × fem innstillinger × elleve bevegelser gir 1 980 stillinger. Kroppsform og horn byttes underveis. Vi sjekker festene, områdene utenfor manken, overflaten, leddene, bytte av vinger og tilbakeføring. Kollisjoner er vurdert i en separat prøve med privat modell. Kontroller særlig bitt og landing når lange horn og stor fylde brukes sammen. Prøvene garanterer ikke fri bevegelse for alle mellomstillinger. Visuell vurdering og ny måling på fysisk telefon gjenstår.
