# Classic Integration 1.0

Ti antrekk til vurdering på voksen Classic. Alle ti bruker muskler, skjell, mønster, horn, manke, rygg, halespiss, vinger, føtter, klær, smykker, rustning og én naturlig effekt. Dette er et utvalg av kompatible deler. Fri blanding i Dragon Creator og de andre aldersgruppene gjenstår.

| Drage | Effekt | Trekanter med utstyr, før effekt |
| --- | --- | ---: |
| Solvakt | Haleflamme | 23 082 |
| Rimvinge | Rimfrost | 23 202 |
| Løvkrone | Bladbris | 23 726 |
| Nattseil | Stjernestøv | 24 668 |
| Koi | Bølgeskvulp | 24 578 |
| Stormbrak | Lyn | 23 496 |
| Rosebris | Kirsebærblomst | 22 242 |
| Dyplys | Havlys | 23 854 |
| Ravskjold | Sandvind | 24 556 |
| Brodd | Gift | 23 952 |

Bryst og bein har én plass hver. Rosebris, Dyplys og Brodd bruker beinklær og har fri rygg fordi de brede ryggdelene treffer kapper. På Rimvinge og Ravskjold er ryggdelene smalere. Rosebris har ørepynt og fri plass rundt bladhornene. Alle endringene ligger i [oppskriftene](roster.mjs).

## Koble sammen flokken

Bruk den kontrollerte private voksenmodellen med deler. Behold én urørt original og lag hver drage med `createActor`. Velg klær og farger før samling. Den private visningen bruker de ti 1K-kartene og samme skjellkart på de tre kroppsformene. Hvert kart har samme tekstur i feltene `agile`, `balanced` og `heavy`. Utseende og passform må vurderes hver for seg.

```js
import { createActor, createEffects, createGearBatch, roster } from './index.mjs'
import { footSkin, loadCoats, pigments } from '../classic-foot-finish/material.mjs'

const actors = roster.map((r, i) => {
  const a = createActor(gltf, profile, i)
  const coats = loadCoats(pigments(r.key))
  const material = footSkin(Number(r.body) - 1, maps[r.body], maps.scales, 'scales', coats)
  a.mesh.material = material
  resources.push({ coats, material })
  scene.add(a.group)
  return a
})
const batch = createGearBatch(actors)
const fx = createEffects(actors, { makeEffects, natural })
scene.add(batch.object, fx.object)

function draw(t, equipment, effects) {
  for (const [i, a] of actors.entries()) {
    if (a.group.visible) a.pose(t + i * flightDuration / 10, 'flight', equipment)
  }
  batch.update()
  fx.update(t, effects)
  renderer.render(scene, camera)
  return renderer.info.render
}
```

- Last `makeEffects` og `natural` fra henholdsvis `src/effects.js` og `src/catalog.js` i eierens private Classic Effects 2.0. Festene velges blant punkter som faktisk brukes etter bytte av horn og hale. Snu dragen i gruppen. Effektene er laget for et kamera mot negativ Z.
- `pose` tar sekunder. Flytt gruppen før `pose`, slik at skjelett, rustning og klær får samme bevegelse. `fit.mjs` deler leddberegningene mellom festene på den enkelte kopien. Ingen endring av felles prototyper.
- Samle ett fast utstyrsvalg per drage. Gruppen tegner hver av rustninger, klær og smykker én gang for hele flokken. Farger og synlighet kan endres. Ved bytte av deler må samlingen og effektfestene bygges på nytt. Ikke skift utstyr midt i en måling.
- Rydd med `batch.dispose()`, `fx.dispose()`, deretter `a.dispose()` på hver drage. Kall `dispose()` på egne materialer, overflater og bildekart etter bruk.

## Mobiltest 7.0

Stående, 780 × 1688, samme ti drager og samme vinkel i alle runder. Oppvarming 3,6 s før hver runde, uten lasting. Velg en rask prøve på 20 s, sammenligning på seks ganger 10 s eller fem minutter med alle effekter. Sammenligningen bruker A → B → C → C → B → A.

| Utgave | Tegnekall i Chromium | Trekanter |
| --- | ---: | ---: |
| A. Kropp med alle kroppsdelene | 10 | 205 212 |
| B. I tillegg klær, smykker og rustning | 13 | 237 356 |
| C. I tillegg ti effekter | 14 | 238 336–238 418 |

Siste intervall er beregnet med 18 000 tidspunkter i en fast flygestilling. I en separat kontroll med 600 tidspunkter per drage var største enkeltmåling 24 748 på Koi. [Grensen](../../docs/ASSET_STANDARD.md) på 25 000 gjelder modell og utstyr. Nye kombinasjoner må måles på nytt.

`run(stage,mode,progress)` i [meter.mjs](meter.mjs) tar `fast`, `compare` eller `long` og returnerer en funksjon for hvert tidsstempel fra nettleseren. Visningen leverer `actors`, `profile`, `aa`, `resize`, `grid`, `verify`, `check` og `draw`. Når funksjonen returnerer rapporten er målingen ferdig. Avbryt ved skjult side eller endret skjermstørrelse. Rapporten slår sammen de opprinnelige tidsintervallene per trinn.

## Kontroll og begrensninger

Kjør fra `production`. Siste kommando krever den private modellen.

```sh
node --test apps/classic-integration/integration.test.mjs
node apps/classic-integration/verify.mjs /sti/til/classic.glb
```

- Den lokale kontrollen sammenligner utstyret før og etter flytting, skalering og rotasjon i elleve bevegelser. Den sjekker også valg av enkeltfigur, skjuling og opprydding.
- I en egen kontroll av 600 stillinger var det ingen treff mellom utstyr og vinger, rygg eller manke. Ved et langt steg var det små treff mot huden på bakbeina til Løvkrone, Stormbrak og Ravskjold. Innsiden av pynten på Iskrone berørte hodet i noen stillinger.
- Før samling av utstyr brukte flokken 41 tegnekall med effekter. Samme trekanter etter samling. I to hele flokkbilder med effekter hadde høyst fire piksler et fargeavvik over 8 av 255 i en kanal.
- Den raske prøven ble kjørt i Chromium med programvaretegning. De lengre prøveforløpene ble kontrollert med korte runder og simulert klokke. Faktisk bildeflyt på fysisk iPhone og Safari gjenstår. Start med sammenligningen og se etter forskjeller mellom A, B og C før langtidsmålingen.


## Mobilmål for valg i Dragon Creator · 28.12.2026

På voksen Classic med deler velges enklere smykker i spillvisning hvis kroppen, klærne, rustningen og smykkene sammen går over 25 000 trekanter. Er det fortsatt for mange, får de mest buede vingekantene beholde ekstra punkter først. Den opprinnelige vingen, skulderen og alle valgte deler beholdes. Når utstyr tas av, kommer detaljene tilbake. Bare trekantene som tegnes blir færre. Modellfilen og antallet lagrede punkter er uendret.

Prøven omfatter ti antrekk med alle kombinasjoner av tolv vingepar og tolv hornpar. Ved 96 valg uten plass til ring på bladhorn beholdes ringen i oppskriften. Den samme regelen gjelder før og etter.

| Måling før effekter | Før | Etter |
| --- | ---: | ---: |
| Valg over 25 000 av 1 440 | 263 | 0 |
| Høyeste antall trekanter | 27 054 | 24 998 |
| Solvakt med gevir og sommerfuglvinger | 27 054 | 24 920 |

1 177 valg beholdt samme antall trekanter. 263 fikk enklere smykker. Av dem trengte 83 også enklere vinger. De ti opprinnelige antrekkene er uendret. Tallene omfatter hverken andre kombinasjoner av utstyr, effekter eller en måling på telefon. Ved helt fritt utstyrsvalg gjelder fortsatt advarselen i Dragon Creator.

Kjør fra production med den private originalen. Prøven eksporterer og leser tilbake utkastet i minnet for hvert valg. Den kontrollerer også at delte vingekanter henger sammen ved redusert detalj og at den fulle vingen kommer tilbake på Solvakt.

```sh
node apps/classic-integration/verify-budget.mjs /privat/sti/adult-parts.glb
```
