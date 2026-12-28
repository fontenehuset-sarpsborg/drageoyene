# Classic · Muskelsystem 3.0

Privat prøve på voksen Classic med fire deler. Bygger på [overkropp B](../classic-mantle/README.md), [vingene](../classic-wings/README.md) og [mønstre 1.1](../classic-pattern-fit/README.md). Eieren vurderer uttrykket og måler på telefon før eventuell innføring. Original, andre aldre, lagrede oppskrifter og Claudes Dragon Creator er urørt.

## Kobling til en egen visning

Start med en fersk kopi med eget skjelett og bekreft originalfilen med `identify(bytes)` fra [modellpakken](../dragon-creator-model/README.md). Bare `adult-parts` støttes. Bruk én styring per drage. Ikke legg flere styringer på samme kropp.

```js
import { bindShape, shapeAt } from './index.mjs'
import { skin, updateSurface } from './surface.mjs'

const body = bindShape(mesh, profile)
body.selectWing('classic') // classic, sail eller swift
const material = skin(0, paint[0], layers, 'scales')
mesh.material = material
function edit(patch) {
  body.apply(patch)
  const snapshot = body.snapshot()
  updateSurface(material, snapshot.values)
  return snapshot
}
edit(shapeAt(0.4))
edit({ neck: 0.65, thighs: -0.25 })

function frame(dt) {
  body.beforePose()
  mixer.update(dt)
  body.afterPose()
  renderer.render(scene, camera)
}

// Når figuren tas ut
body.dispose()
material.dispose()
```

- `shapeAt(t)` går jevnt fra Smidig (−1) via Balansert (0) til Kraftig (1). Alle tre har muskelspill. `presets` bruker `agile`, `balanced` og `heavy`.
- `chest`, `shoulders`, `neck`, `back`, `forearms` og `thighs` tilsvarer bryst, skuldre, nakke, rygg, forbein og lår. Hver tar tall fra −1 til 1. `flex` går fra 0 til 1. Muskelspillet følger den aktuelle stillingen.
- `snapshot()` gir `version: 3`, `wing`, ønskede `requested`, viste `values` og navnene i `limited`. Når to valg trekker for langt fra hverandre, dempes utslaget. Når bryst, skuldre og nakke presses samme vei, begrenses også folden under hodet. Valgene ligger klare og kommer tilbake når det er plass. Last inn med `body.selectWing(saved.wing)` og `edit(saved.requested)` for å unngå dobbel demping. Oppskriftene til Creator endres ikke.
- Kartene i `paint[i]` og `layers` har nøklene `agile`, `balanced` og `heavy`. De tre brukes lokalt ut fra kroppsdelen. Fem uendrede mønstre deler ett fargekart hver. Mellomformer blander to nabokart og kan gi mykere mønster. Prøv særlig forbeina nær kamera. `grid` bruker ett fast rutenett for alle former, `paint` viser mønster, `scales` legger på skjell og `clay` viser formen i grått. Den som eier kartene, frigjør dem etter bruk.
- Ingen ekstra skjelett, trekanter eller egne tegnekall for musklene. De to nye feltene på punktene beskriver hvor på kroppen mønsteret sitter. Ti figurer deler de tre skjellkartene. Med alle mønstre innlastet er det 20 fargekart i 1K i tillegg. Minnebruk og ytelse på fysisk telefon er ikke målt for 3.0.

## Kontroll

Fra `production` med lokale avhengigheter og den private modellfilen utenfor repoet.

```sh
node --test apps/classic-muscles-v3/*.test.mjs
node apps/classic-muscles-v3/verify.mjs /sti/til/adult-parts.glb
```

Kontrollen av den opprinnelige modellen sammenlignet 297 stillinger med B. Posisjoner, retning på lyset fra overflaten, bildekoordinater og skjelett var identiske i de tre grunnformene. Alle seks valg ga utslag hver for seg og kunne nullstilles. Ugyldige valg endret ingenting.

Separat gjennomgang av voksen Classic i 11 bevegelser med 156 utvalgte tidspunkter per vingepar ga følgende 27.12.2026.

| Prøve | Antall | Nye kryss eller vrengninger |
| --- | ---: | ---: |
| Tre grunnformer og 64 ytterkombinasjoner med og uten muskelspill, tre vingepar | 61 308 | 0 |
| 18 mellomtrinn, tre vingepar | 8 424 | 0 |
| Ekstra kombinasjoner i overgangene, klassiske vinger | 5 760 | 0 |

Noen stillinger går igjen. Dette er stikkprøver. Ved ytterstillingene økte minste flate fra 27,91 til 41,10 prosent av nøytral i samme stilling da vi dempet felles utslag i bryst, skuldre og nakke. Største kant gikk fra 186,12 til 170,38 prosent. En ekstra mellomprøve nådde 175,41 prosent ved forbeinet. Små flater kan fortsatt strekke seg tydelig. Ingen av disse målene er en visuell godkjenning.

## Mobiltest 6.0

Ti faste, forskjellige kroppsformer fra `lineup`, ti mønstre med skjell, 1K, 780 × 1688, klassiske vinger, flukt med fire deler. Ingen øy eller effekter. Lasting er utelatt. Testen krever at alle ti vises med ti tegnekall og 211 060 trekanter. I enklere visning uten WebGL 2 kan man prøve formen, men målingen er sperret.

1. Sammenlign muskelspill av, på, på og av i samme scene. Hver runde starter med 3,6 sekunder oppvarming og måler i 26,4 sekunder.
2. La telefonen kjøle seg ned og kjør fem hele minutter med muskelspill etter oppvarming.
3. Ta vare på begge resultatene. Sammenlign særlig 99 prosent, lengste stopp og antall bilder over 50 ms. Avbrudd, skjult fane og rotasjon skal ikke gi noe resultat.

Tidene følger nettleserens bildevisning. Den tidligere femminuttersmålingen fra eieren gjaldt 5.0 med tre kroppsformer, 60,0 bilder/s og 0 av 17 999 over 50 ms. Versjon 6.0 bytter også hvordan kartene blandes. Det er sammenligningen inne i 6.0 som isolerer kostnaden ved muskelspill.
