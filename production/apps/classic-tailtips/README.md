# Classic · Halespissbibliotek 1.0

Privat formprøve på voksen Classic med deler (f5fd67eb). Én original og elleve nye former i gråtoner. De deler kropp, ledd og animasjoner. Ingen ny modellfil, materialvalg for halen, effekter eller endring i Dragon Creator. Visuell eiergjennomgang og fysisk mobiltest gjenstår.

| Nr. | Form | Id | Trekanter |
| --- | --- | --- | ---: |
| 01 | Klassisk | classic | 1 500 |
| 02 | Pilspiss | arrow | 516 |
| 03 | Svalehale | swallow | 1 084 |
| 04 | Slagkule | mace | 1 332 |
| 05 | Halvmåne | crescent | 1 188 |
| 06 | Bladskudd | leaf | 1 308 |
| 07 | Lynkile | bolt | 564 |
| 08 | Knopp | bud | 708 |
| 09 | Trefork | trident | 1 172 |
| 10 | Klype | pincer | 1 068 |
| 11 | Vifte | fan | 1 232 |
| 12 | Skorpion | sting | 1 428 |

## Bruk på en separat visningskopi

```js
import { bindTippedClassic } from './index.mjs'

const c = bindTippedClassic(mesh, profile)
c.tip.select('swallow')
c.tip.resize(0.3, -0.2)
const recipe = c.tip.snapshot()
c.ridge.select('sail')
c.horns.select('sweep')
c.selectWing('swift')
c.tip.load(recipe)
c.beforePose()
mixer.update(dt)
c.afterPose()
// When closing the viewer
c.dispose()
```

Bruk profilen fra `identify` i dragon-creator-model. Bindingen viderefører [ryggmaterialene](../classic-ridge-finish/README.md). Oppskriften har `version: 1`, `id`, `length` og `width`. Begge mål går fra −1 til 1. Vingebytte bygger opp delen på nytt. Hornbytte kan bytte ut hele listen over trekanter, så også da legges halespissen tilbake. Behold bindingsobjektet gjennom hele visningen.

De 12 punktene 13995–14006 ligger oppå tilsvarende punkter på kroppen og har samme leddvekter. De og den første ringen 8050–8061 står fast. Nye flater bruker bare resten av det gamle området 8062–8794. Ubrukte punkter er utelatt fra trekantene. Delte spisser har felles kanter i forgreningen. De gir ingen nye tegnegrupper.

Bitt løfter halen mot ryggen. Full bredde på originalen vokser derfor vekk fra ryggen. Et valg av høye plater kan også endre helningen på spissen, uten å endre oppskriften. Test mellomstillinger når en ny del legges til. Solseil halvveis opp og ut ga mindre plass til Vifte enn ved fullt utslag i første forsøk.

## Kontroller

Kjør fra production med prosjektets avhengigheter installert.

```sh
node --test apps/classic-*/*.test.mjs
node apps/classic-tailtips/verify.mjs /privat/sti/adult-parts.glb
```

Første kontroll dekker form, flater, retning på kantene og åpningene ved festet. Den andre sjekker sømmen på privat modell i 1 980 stillinger, kombinasjon med rygg, horn og vinger, ugyldige verdier og tilbakeføring.

Separat kontroll med agenter 28. desember 2026. Kroppen ble prøvd i 15 840 stillinger med tre par av kroppsform og vinger, fem par av lengde og bredde, elleve bevegelser og åtte tidspunkter. Bitt ble undersøkt i 486 000 prøver med tolv rygger, fem høyder, tre bredder, tolv halespisser, ni størrelser og 25 tidspunkter i den mest utsatte delen av bevegelsen. Ingen treff i sluttutvalget. Alle mellomstillinger er ikke dekket. Se særlig etter tynne flater på lang og smal Lynkile og sammenlign Halvmåne med Skorpion på avstand.
