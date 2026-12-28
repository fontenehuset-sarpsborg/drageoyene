# Classic · Halespissmaterialer 1.0

Privat prøve på voksen Classic med deler (f5fd67eb). De tolv [halespissene](../classic-tailtips/README.md) kan bruke hvert sitt materiale eller bytte seg imellom. Det gir 144 par før fargevalg. Ingen nye modeller, flammer eller partikler. Prøven er adskilt fra Dragon Creator.

## Forslag til par

| Nr. | Halespiss | Materiale | Nøkkel |
| --- | --- | --- | --- |
| 01 | Klassisk | Solglød | sunfire |
| 02 | Pilspiss | Blåstål | blued |
| 03 | Svalehale | Perlemor | nacre |
| 04 | Slagkule | Lavakjerne | basalt |
| 05 | Halvmåne | Månesølv | lunar |
| 06 | Bladskudd | Vårskudd | sprout |
| 07 | Lynkile | Stormglass | static |
| 08 | Knopp | Rosekvarts | quartz |
| 09 | Trefork | Solbronse | bronze |
| 10 | Klype | Karmosin | carmine |
| 11 | Vifte | Påfuglsilke | plume |
| 12 | Skorpion | Giftbrodd | toxin |

Hvert materiale har fire farger. Glans og styrken på overflaten kan endres uavhengig av fargene. Lys i sprekkene og stjerner er en del av mønsteret. Glass er ugjennomsiktig.

## Bytt kun halespissen

Bruk bindingen én gang på en egen visningskopi. Behold oppdateringen av muskler og kallene til `beforePose()` og `afterPose()` fra [Muskler 3.0](../classic-muscles-v3/README.md). Kartene for kropp og skjell følger samme oppsett som [ryggmaterialene](../classic-ridge-finish/README.md).

```js
import { textures } from '../classic-horn-finish/index.mjs'
import { paintTip, styles } from './index.mjs'
import { bindFinishedTips, loadCoats, pigments, tipSkin, updateTip } from './material.mjs'

const original = mesh.material
const c = bindFinishedTips(mesh, profile)
const s = styles[0]
const coats = loadCoats(pigments(s.key))
const skin = tipSkin(Number(s.body) - 1, maps, layers, 'scales', coats)
mesh.material = skin
c.tip.select('swallow')
const tip = textures(paintTip('nacre', ['#0b3b66', '#02a1a3', '#72f6dd', '#fff6e9']))
updateTip(skin, { tip }, -0.12, 1.1)

// On closing the preview
mesh.material = original
skin.dispose()
tip.dispose()
coats.dispose()
c.dispose()
```

`pigments(key, colors, horn, mane, ridge)` velger et helt sett. Oppgi nøklene til de andre delene for å overstyre forslaget. Bruk kun `{ tip }` ved redigering av halen. De siste to argumentene til `updateTip` er endring i matthet fra −0,5 til 0,5 og styrke fra 0 til 1,6. Lag nye kart ved fargebytte og frigjør dem etter bruk. Glans og styrke krever ingen nye kart.

De to kartene for spissen er 256 × 256 hver. Mønsteret følger modellen fra hvilestillingen, også på delte finner. Ved festet bruker kroppen og halespissen forskjellige områder av kroppskartet. Overgangen henter fargen fra kanten på kroppen. Tilpasningen gjelder voksen Classic og må vurderes på nytt for en annen kropp.

## Kontroll

Fra production med avhengighetene installert

```sh
node --test apps/classic-*/*.test.mjs
node apps/classic-tailtip-finish/verify.mjs /privat/sti/adult-parts.glb
```

Andre kommando krever den private modellen. Tre vingepar, tolv former, fem størrelser og elleve bevegelser gir 1 980 stillinger. Kontrollen undersøker også at materialet sitter fast ved bytte av horn, manke og rygg, og at de tolv festepunktene følger kroppen.

Visuell gjennomgang hos eieren og måling på fysisk mobil gjenstår. Sjekk særlig overgangen ved Klype og Skorpion i nærbilde, og om detaljene i Vifte kan leses på avstand.
