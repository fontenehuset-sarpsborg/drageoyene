# Classic · Smykker og tilbehør 1.0

Privat prøve på voksen Classic med fire utskiftbare deler. Venter på eierens visuelle vurdering. Denne mappen er uavhengig av Dragon Creator-grensesnittet og inneholder verken modell, bilder, bygget visning eller film.

| Plass | Første valg | Andre valg | Tredje valg |
| --- | --- | --- | --- |
| Horn | 01 Solbånd | 02 Tvillingis | 03 Stjernebro |
| Ører | 04 Havdråpe | 05 Månedans | 06 Vindfjær |
| Hals | 07 Kongelenke | 08 Fjordperler | 09 Solkrage |
| Anheng | 10 Ledestjerne | 11 Runesegl | 12 Dragehjerte |

Hver plass kan være tom. Det gir 255 kombinasjoner med minst ett smykke, derav 81 med alle fire. Par på horn og ører velges samlet. Et anheng alene får et tynt kjede. Velger du også en halspryd, flyttes anhenget til denne. Hvert smykke har tre uavhengige farger. Feltet `look` foreslår en kroppsfarge til visningen. Selve delen endrer ingen av dragens eksisterende valg.

## Bruk

Krever den kontrollerte voksenmodellen `adult-parts` og [fot- og klomaterialer](../classic-foot-finish/README.md). Hent `profile` med `identify` før binding. Oppdater smykkene etter at kroppen og skjelettet har fått sin nye stilling. Bruk samme animasjonstid i sekunder når du spoler og pauser.

```js
import { bindFinishedFeet } from '../classic-foot-finish/material.mjs'
import { bindJewelry } from './index.mjs'

const c = bindFinishedFeet(mesh, profile)
const jewels = bindJewelry(mesh, c)
jewels.equip({ horn: 'arc', ear: 'feather', neck: 'collar', pendant: 'heart' })
jewels.paint('pendant', ['#efb548', '#d01136', '#ffb197'])

function pose(seconds) {
  c.beforePose()
  mixer.setTime(seconds)
  c.afterPose()
  scene.updateMatrixWorld(true)
  mesh.skeleton.update()
  jewels.update(seconds)
}
```

- `select(id)` viser én del. `equip(selection)` bytter hele settet og bruker standardfargene. `equip({})` tar av alt.
- `snapshot()` returnerer en kopi med versjon, valgte deler og paletter. Gjenopprett først med `equip(saved.selection)`, deretter `paint(slot, colors)` for hvert felt i `saved.colors`.
- Kall `jewels.dispose()` før `c.dispose()` ved modellbytte. Modellen eier ikke smykkematerialet.

## To visningsavstander

Filmen og den private visningen bruker standardvalget `studio`. Der blir festet tilpasset den aktuelle kroppsformen når et smykke settes på. Bytte midt i en bevegelse kan derfor gi små forskjeller ved halsen.

I spillet brukes `bindJewelry(mesh, c, { detail: 'game' })`. Bind i hvilestilling før første animasjon. Da får kjedet samme feste gjennom et vingebytte. Antall trekanter for kropp og smykker sjekkes ved bytte. Når summen ville passert 25 000, får lenkene flatere kanter og perlene færre sider. Denne utgaven er beregnet for spillavstand. Den endrer ingen lagrede smykkevalg.

| Classic med pynt | Høyeste antall trekanter totalt | Valg med smykker prøvd |
| --- | ---: | ---: |
| Nærbilde, sweep og classic | 32 846 | 255 |
| Spillavstand, sweep og classic | 24 082 | 255 |
| Spillavstand, antler og moth | 24 994 | 255 |

Tallene gjelder voksen Classic med den vanlige halespissen, rygg og manke. Endrer kroppens grunnkostnad seg må grensen prøves på nytt. Grensen og målemetoden står i [modellstandarden](../../docs/ASSET_STANDARD.md).

## Fester og bevegelse

Hornringene følger tverrsnittet på det valgte hornet. De bygges på nytt når hornvalget endres. På værehorn sitter ringene lenger ut på buen for å gå klar av spissen. Ørepynten følger hodet og vipper i festet. Kjedet følger 32 punkter rundt halsen. Et punkt lenger ned på brystet gir retningen til anhenget, som har begrenset svai. Stjernebro følger hornet stivt. Det er ingen simulering av frie ledd eller kollisjoner.

Alle smykkene samles i én egen del med ett materiale uten bildekart. Fester og smykker passer til denne utgaven av Classic. Ved endret modell eller ny rekkefølge på punktene må festene kontrolleres på nytt.

## Kontroll

Kjør fra `production`. Den siste prøven trenger den private voksenmodellen uten endringer.

```sh
node --test apps/classic-jewelry/jewelry.test.mjs
node apps/classic-jewelry/verify.mjs /sti/til/classic.glb
```

- Kontrollert med modellen mot en kopi uten smykker. Kroppens punkter, egenskaper og skjelett samsvarte i 396 stillinger fordelt på 12 enkeltsmykker, 11 bevegelser og tre tidspunkter. I tillegg ble alle 36 par av hornform og hornpynt og 256 valg medregnet tomt sett kontrollert teknisk.
- Uavhengig prøve av festet mellom oppheng og kjede ga kontakt i 99 stillinger med tynt kjede og 336 med valgt halspryd. Stjernebro gikk klar av hornspissene i de prøvde ytterstillingene etter justering på værehorn.
- Nettleserprøven med én Classic ga ett tegnekall uten pynt og to med ett eller fire smykker, uten andre effekter. Det tyngste settet i nærbilde la til 13 508 trekanter. I spillutgaven holdt festet til anhenget også i 396 prøver med antler og moth. Testen dekker ikke ytelse med en flokk på fysisk mobil.

## Før neste steg

Se særlig på nr. 03 fra siden, nr. 06 med vingen oppe og nr. 09 sammen med nr. 12 ved bitt. Små detaljer trenger nærbilde. Deler av halspryden kan skjules i manken og huden. Alle kombinasjoner er ikke vurdert visuelt. Mål kostnaden på mobil før bruk på mange drager. Bruk spillutgaven til den målingen. Klær og rustning ligger utenfor prøven.
