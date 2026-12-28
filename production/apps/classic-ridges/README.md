# Classic · Ryggbibliotek 1.0

Formprøve på voksen Classic med deler (f5fd67eb). Én originalrygg og elleve nye. Visningen er i gråtoner og holder manke, kropp og horn like. De tolv [mankematerialene](../classic-mane-finish/README.md) er med i modellkoden. Ingen nye modellfiler, materialer på ryggen eller endringer i Dragon Creator. Modell, film og HTML-visning holdes private.

| Nr. | Navn | Id |
| --- | --- | --- |
| 01 | Klassisk | classic |
| 02 | Sagtann | saw |
| 03 | Skjold | shell |
| 04 | Solseil | sail |
| 05 | Spydkrone | crown |
| 06 | Kronblad | leaf |
| 07 | Sigd | hook |
| 08 | Basalt | basalt |
| 09 | Bølgekant | wave |
| 10 | Vindblad | stream |
| 11 | Kjempeplater | plates |
| 12 | Sjøvifte | reef |

## Bruk

Kall identify på originalfilen og bruk body på en egen instans. Koble modellen til én gang. Styringen omfatter også Muskelsystem 3.0, vinger, horn og manke. Oppskriften for ryggen er separat. Kall selectWing gjennom den ytterste styringen for å beholde alle delene.

```js
import { bindRidgedClassic, ridges } from './index.mjs'

const classic = bindRidgedClassic(mesh, profile)
classic.horns.select('sweep')
classic.ridge.select(ridges[5].id)
classic.ridge.resize(0.2, -0.1)
const saved = classic.ridge.snapshot()
classic.selectWing('sail')
classic.ridge.load(saved)

classic.beforePose()
mixer.update(seconds)
classic.afterPose()
```

Høyde og bredde går fra −1 til 1. Begge er 0 ved normal størrelse. Noen ender har kortere utslag for å gå klar av halen og manken i bitt. Velg classic med begge verdier på 0 for nøyaktig original. Kall classic.dispose() når visningen lukkes.

## Form og bevegelse

Seks midtplater og fire på hver side. Hvert av de 14 festene beholder sin nederste ring. Like punkter på kantene flyttes sammen. Høyere ringer, spiss og lysretninger endres når oppskriften skifter. Alle variantene bruker de samme 868 trekantene og følger de eksisterende leddene. Ingen ekstra tegnegruppe eller egen bevegelsesberegning per bilde. Naboplater kan overlappe med vilje, særlig på seil og skjold.

## Etterprøving

Kjør fra production med avhengighetene i prosjektet.

```sh
node --test apps/classic-*/*.test.mjs
node apps/classic-ridges/verify.mjs /privat/sti/adult-parts.glb
node apps/classic-mane-finish/verify.mjs /privat/sti/adult-parts.glb
```

Den første kontrollen omfatter en kunstig rygg. Den andre sammenligner 1 980 stillinger mot forrige styring med samme private modell. Den kontrollerer ledd, overflater, faste ringer, geometrien utenfor ryggen, bytter og tilbakeføring. Den tredje kontrollerer tilordningen av overflater på horn og manker.

Separat kontroll 28. desember 2026 med privat modell og uavhengige agenter. 12 rygger × 5 størrelser × 3 par av kropp og vinger × 11 bevegelser × 8 tidspunkter. De 14 festene hadde kontakt i alle 15 840 prøvene. Ekstra prøver av bitt med lange, fyldige manker. Ingen påviste treff mot vinger, manke eller halespiss i de siste utvalgene. Ikke alle mellomstillinger eller kombinasjoner er prøvd. Ved minimumsmål får Solseil tre smale trekanter. Sjekk tuppene på Sigd og sammenlign Vindblad og Sjøvifte ovenfra. Visuell eiergjennomgang og fysisk mobiltest gjenstår.
