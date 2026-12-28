# Classic · Klær 1.0

Privat utprøving på voksen Classic. Plaggene kan velges enkeltvis eller som antrekk. Eieren har ikke vurdert disse plaggene ennå. Denne mappen inneholder kildekode og tester. Modellen, filmen og den interaktive visningen holdes private.

| Plass | Solvakt | Nordlys | Skogsti |
| --- | --- | --- | --- |
| Skjerf | Glødeskjerf | Frostkrage | Bregneknute |
| Kappe | Solkappe | Nordlysslør | Løvfall |
| Bryst | Solvest | Isrose | Skogsvest |
| Bein | Flammebind | Snøgamasjer | Stivandrer |

Fire plasser med tre valg og tomt gir 255 påkledde kombinasjoner. Av disse er 81 hele antrekk. Beinbekledning velges for alle fire beina samlet. Stoff, kant og mønster har hver sin farge. Feltet `look` foreslår farger på dragen i visningen. Biblioteket endrer ingen eksisterende deler.

## Bruk

Krever en kontrollert `adult-parts` og [fot- og klomaterialer](../classic-foot-finish/README.md). Bind i utgangsstillingen før animasjonen begynner.

```js
import { bindFinishedFeet } from '../classic-foot-finish/material.mjs'
import { bindClothes } from './index.mjs'

const c = bindFinishedFeet(mesh, profile)
const clothes = bindClothes(mesh, c, { detail: 'game' })
clothes.equip({ scarf: 'mist', cape: 'aurora', chest: 'crystal', legs: 'snow' })
clothes.paint('scarf', ['#124b88', '#f2feff', '#60dfea'])

function frame(seconds) {
  c.beforePose()
  mixer.setTime(seconds)
  c.afterPose()
  scene.updateMatrixWorld(true)
  mesh.skeleton.update()
  clothes.update(seconds)
}
```

- Standardvalget `studio` brukes i nærbilder. Velg `game` på spillavstand. De to valgene deler katalog og farger.
- `select(id)` viser ett plagg. `equip(selection)` bytter hele settet og bruker standardfargene. `equip({})` tar av alt.
- `snapshot()` gir en kopi av versjon, valg og farger. Gjenopprett først med `equip(saved.selection)`, så `paint(slot, colors)` for hver rad i `saved.colors`.
- Kall `clothes.dispose()` før `c.dispose()` ved modellbytte.

## Form og bevegelse

Hvert punkt følger tre punkter på den animerte huden. Stoffet får et lite løft og følger leddene. Kappene har to fliker med begrenset svai langs kanten. Åpningen i midten gir plass til ryggpynt. Mansjettene tilpasses forbein og bakbein hver for seg. Dette er formstyrt bevegelse uten løpende beregning av stoffkollisjoner. Større endringer i kropp og vinger trenger en egen kontroll.

## Kontroll

Kjør fra `production`. Siste prøve krever den private, uendrede modellen.

```sh
node --test apps/classic-clothes/clothes.test.mjs
node apps/classic-clothes/verify.mjs /sti/til/classic.glb
```

Alle 256 valg inkludert tomt er kontrollert teknisk på to oppsett ved begge detaljnivåer. Kropp og skjelett samsvarte med en kopi uten klær i 396 stillinger per nivå. Ved flytting, rotasjon og endring av skala skal klærne følge modellen. De tolv plaggene og tre hele antrekk er vurdert visuelt av agenter på Classic. De øvrige kombinasjonene er ikke alle sett i bevegelse.

| Høyeste antall trekanter med kropp og klær | Vanlige horn og vinger | Forgrenede horn og møllvinger |
| --- | ---: | ---: |
| Nærbilde | 24 330 | 28 302 |
| Spillavstand | 20 898 | 24 870 |
| Spillavstand med fire tunge smykker i tillegg | 25 642 | 26 406 |

Første oppsett bruker `sweep` og `classic`, andre bruker `antler` og `moth`. Vanlig manke, rygg og halespiss. Én klesdel eller fire ga ett ekstra tegnekall i hovedbildet i Chromium. Stoffet bruker ingen nye bildekart. [Foreløpig grense](../../docs/ASSET_STANDARD.md) er 25 000 trekanter. Hold de tyngste settene med smykker og klær utenfor flokkvisningen til de er forenklet og prøvd på mobil.

## Gjenstående vurdering

- Ved klassiske vinger ble det målt fem tidspunkter i hver av elleve bevegelser per antrekk og detaljnivå. Kappene gikk klar av vingene i 330 prøver. Sammenfoldede vinger kan dekke stoffet fra siden. Se også bakfra i glideflukt.
- Mansjetter og vester gikk klar av huden. Ni par av skjerf og vest gikk klar av hverandre i 495 prøver per nivå. Skjerfene går delvis under manken. Små treff mot huden ble målt i 27 av 165 nærbildeprøver og i én av 165 prøver på spillavstand, ved bitt med Bregneknute.
- Privat visning prøvd uten nett i Chromium. Fysisk iPhone, Safari, ytelse med flere drager og samspill med alle smykker gjenstår. Klærne ligger i en egen modul. Dragon Creator er urørt.
