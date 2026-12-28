# Classic · Fot- og klomaterialer 1.0

Voksen Classic med utskiftbare deler (f5fd67eb). Eieren vil beholde alle tolv [fotformer](../classic-feet/README.md). Materialene er til vurdering. Dragon Creator er urørt.

Hvert forslag viser én form, én hud og én type klo. Alle kan velges hver for seg. De tolv hudene og tolv klomaterialene gir 144 par per fotform. Alle fire føtter deler valget. Størrelse og klolengde er fortsatt uavhengige. Ingen endringer i skjelett eller fasong, heller ingen ny svømmehud på Padlefot.

| Nr. | Fot | Sett | Hud | Klør | Nøkkel |
| --- | --- | --- | --- | --- | --- |
| 01 | Klassisk | Solbein | Drageskjell | Elfenben | ivory |
| 02 | Bjørnepote | Skogsjade | Mosehud | Malakitt | malachite |
| 03 | Jaktklo | Påfuglstål | Fjærskjell | Blåstål | plume |
| 04 | Snøpote | Rimfrost | Snøkrystaller | Blåis | rime |
| 05 | Graveklo | Solbronse | Irrgrønn hud | Børstet bronse | bronze |
| 06 | Falkeklo | Glør | Lavasprekker | Vulkanglass | magma |
| 07 | Kronetå | Rosekvarts | Kronblad | Rosenkrystall | blossom |
| 08 | Padlefot | Havperle | Bølgehud | Perlemor | shell |
| 09 | Spydklo | Giftsplint | Giftringer | Giftkrystall | venom |
| 10 | Klype | Karmosin | Koiskjell | Rød lakk | lacquer |
| 11 | Bergpote | Tordenstein | Stormskifer | Lynmetall | storm |
| 12 | Måneklo | Månestøv | Stjernehud | Månestein | lunar |

## Bruk

Bruk én binding per visningsmodell. Følg [vingematerialene](../classic-wing-finish/README.md) for `maps` og `layers`. Kall `beforePose()` før animasjonen og `afterPose()` etter. I dette eksempelet beholder Jaktklo kroppen og fjærskjellene og bytter bare klør til elfenben.

```js
import { styles, paintFoot } from './index.mjs'
import { bindFinishedFeet, pigments, loadCoats, footSkin, footTexture, updateFoot } from './material.mjs'

const c = bindFinishedFeet(mesh, profile)
const s = styles[2]
const old = mesh.material
const coats = loadCoats(pigments(s.key))
const m = footSkin(Number(s.body) - 1, maps, layers, 'scales', coats)
mesh.material = m
c.feet.select(s.id)
const feet = footTexture(paintFoot(s.key, undefined, 'ivory'))
updateFoot(m, { foot: feet }, 0, 1, -0.15, 1.2)

// Etter at visningen er lukket
mesh.material = old
feet.dispose()
coats.dispose()
m.dispose()
c.dispose()
```

- `paintFoot(hud, farger, klo)` bruker fire farger i formatet `#RRGGBB`. De to første styrer hudbunn og mønster. De to siste styrer klobunn og tupp. Uten egne farger følger hvert par sitt materiale.
- `updateFoot` tar ruhet og struktur på huden, så ruhet og struktur på klørne. Ruhet justeres fra −0,5 til 0,5 og struktur fra 0 til 1,6. Send kun `{ foot }` for å beholde de andre overflatene. Ved bytte av hele settet kan alle tidligere overflater følge med.
- Hudmønsteret ligger på poten i hvile. Hver tå har egne mål fra roten til tuppen. Klør og hud har egne mønstre, glans, ujevnheter, metallpreg og eventuell glød. Gløden er del av overflaten.
- Foten legger til ett tekstursett med fire lag på 192 × 192. Det tar 576 KiB før mindre kopier for avstand. Hele dragen bruker ett tegnekall i hovedbildet. Bakken og skyggepasset kommer i tillegg. Ved separate kropps- og skjellkart samles de kompatible detaljkartene for horn, manke og rygg. Halespissen har egne kanter og holdes separat.

## Etterprøving fra production

```sh
node --test apps/classic-*/*.test.mjs
node apps/classic-foot-finish/verify.mjs "$CLASSIC_ADULT_PARTS_GLB"
```

Den siste prøven krever den private modellen. Den sammenligner 396 stillinger i 11 bevegelser med forrige bibliotek. Den kontrollerer både punkter, bevegelse, gamle felt og nye mønsterkoordinater ved bytte.

I den private WebGL 2-prøven ble alle 144 kombinasjoner av form og materialsett vist i to gangstillinger. En egen prøve kombinerte 12 huder med 12 klør på samme fot. Ingen fargeendring utenfor foten. I ett tilfelle endret én rød verdi på en klo seg fra 229 til 230 da huden ble byttet. Noen lyse striper på kroppen har et lite hakk ved ankelen i nærbilde. Kontroller spesielt 03, 04, 08 og 11.

Målt med én skyggelampe i Chromium brukte visningen 13 teksturplasser i fragmentprogrammet. Med separate kart for alle tre kroppsformer brukte den 15 etter pakking, ned fra 17. Safari og fysisk mobil gjenstår. Antall plasser alene sier ikke hvor raskt spillet kjører.
