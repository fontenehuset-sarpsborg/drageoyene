# Hornbibliotek 1.0

Privat formprøve for voksen Classic med fire deler (`adult-parts`, f5fd67eb). Ingen av de nye formene har eiergodkjenning. Ingen endring i Dragon Creator eller i modellfilen.

| Nr. | Navn | Lagret valg | Trekanter i paret |
| --- | --- | --- | ---: |
| 01 | Klassisk | sweep | 1 728 |
| 02 | Okse | bull | 1 728 |
| 03 | Månesigd | moon | 1 920 |
| 04 | Vær | ram | 3 328 |
| 05 | Gaffel | fork | 2 096 |
| 06 | Blad | leaf | 1 728 |
| 07 | Lyn | bolt | 1 024 |
| 08 | Spiral | helix | 2 688 |
| 09 | Krok | hook | 1 728 |
| 10 | Krystall | quartz | 816 |
| 11 | Lyre | lyre | 1 920 |
| 12 | Gevir | antler | 3 496 |

Gevir er originalen. De elleve nye parene deler feste og følger hodeleddet. De erstatter bare hornene på plassene 8795–10546, uten nytt materiale eller egen tegnegruppe. Gaffel har en sammenhengende forgrening. Ubrukte punkter er utelatt fra trekantene. Med klassiske vinger har hele figuren 18 426–21 106 trekanter.

## Bruk fra en separat viser

Etter kontroll av modellfilen med `identify` i dragon-creator-model kan en ny visning bruke følgende oppsett.

```js
import { bindClassic } from './classic.mjs'
import { horns } from './index.mjs'

const classic = bindClassic(mesh, profile)
classic.horns.select(horns[8].id)
classic.horns.resize(0.875, 1)
const choice = classic.horns.snapshot()
classic.selectWing('sail')
classic.horns.load(choice)

classic.beforePose()
mixer.update(seconds)
classic.afterPose()
// Kall classic.dispose() når visningen lukkes.
```

- Bruk én styring per drage. `bindClassic` inkluderer Muskler 3.0. Les `classic.horns` på nytt etter vingebytte. Den gamle bindingen er lukket.
- Lagre `{version: 1, id, length, spread}` separat fra kroppsformen. Begge justeringer går fra −1 til 1, med 0 som utgangspunkt. Festene holdes i ro. Ugyldige valg avvises før endringer. Vingebytte bevarer hornvalget automatisk.
- For en fast vingetype kan `bindHorns(mesh, profile)` brukes etter at kroppen og vingene er valgt. Ta den av før kroppen. Unngå å styre samme horn fra de gamle lengde- og breddevalgene samtidig.
- Avgrens valgene til voksen Classic med fire deler. Ingen endring av andre aldre, grensesnitt eller lagrede drager er nødvendig for å teste.

## Kontroll 27. desember 2026

Kjør fra production med avhengigheter installert.

```sh
node --test apps/classic-horns/horns.test.mjs
node apps/classic-horns/verify.mjs "$CLASSIC_WITH_PARTS"
```

Den første kontrollen sjekker navn og lukkede flater. Den andre bruker den private modellen og sammenligner en urørt Classic med en som bytter horn, vinger og kroppsform. Den sjekker også at tuppene på Krok går klar av Seil ved 19–20 prosent av bevegelsen Undrende. Originalen kan gjenopprettes nøyaktig.

Uavhengige stikkprøver i arbeidsområdet omfattet 12 par, 3 vinger og 5 innstillinger. I 157 stillinger per kombinasjon ble feste, selvkryss og uønskede treff undersøkt. En tettere kontroll med 685 stillinger per kombinasjon omfattet vingene. Krok og Seil ble i tillegg prøvd med tre kroppsformer, 85 innstillinger og 122 stillinger. De eksterne stikkprøvene er adskilt fra de to testene ovenfor.

Første utgave hadde selvkryss i Gaffel og Lyn og vingetreff i Vær. Krok traff Seil mellom to vanlige målepunkter. Formen er løftet og utslaget begrenset. Ingen treff i siste utvalg. Det er fortsatt mulig å finne problemer mellom målepunkter. Originalgeviret har enkelte skarpe overganger ved forgreningen. Overflaten er beholdt.

Farge, mønstertilpasning og fysisk mobilytelse gjenstår. Full vurdering av stilen skjer ved eierens gjennomgang av alle tolv uten farger.
