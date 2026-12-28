# Classic · Vingematerialer 1.0

Prøve for voksen Classic med utskiftbare deler (f5fd67eb). Eieren har valgt å beholde alle tolv [vingeparene](../classic-wings-v2/README.md). Materialene er til vurdering. Hvert vingepar kan bruke alle tolv materialene. Dette gir 144 kombinasjoner før fargevalg. Begge vinger får samme valg.

| Nr. | Vingepar i visningen | Materiale | Nøkkel |
| --- | --- | --- | --- |
| 01 | Klassisk | Solseil | dawn |
| 02 | Blad | Løvverk | canopy |
| 03 | Sigd | Havskum | surf |
| 04 | Spyd | Iskrystall | glacier |
| 05 | Sommerfugl | Keisersilke | silk |
| 06 | Klo | Lavastein | caldera |
| 07 | Krone | Kongebronse | regal |
| 08 | Fjær | Påfuglfjær | peacock |
| 09 | Slør | Stjerneslør | nebula |
| 10 | Skjold | Koiporselen | koi |
| 11 | Lyn | Tordenglass | thunder |
| 12 | Månebue | Gifthud | viper |

## Hva som følger vingen

Mønsteret festes til begge sider av vingehuden i hvilestilling før vingen deles opp og formes. Punkter som også tilhører kroppen får ingen farge fra vingen. Mønsteret bøyer seg med huden og vil derfor strekkes ulikt mellom formene. Flere valg har konstant glød i malingen. Alle er ugjennomsiktige, uten partikler eller egne lyskilder.

Fire farger styrer skygge, grunnfarge, mønster og årer. De blandes sammen, og samme farge kan påvirke flere felt. Juster glans, overflatestruktur og kontrast på årene uavhengig av paletten. Den private visningen har også låser for form og resten av dragen. Bruk begge for å sammenligne materialene på samme figur. Visningen bruker korte Månesigd-horn for å holde vingen synlig.

## Bruk

Bruk én binding på en visningskopi. Behold oppdateringen av [musklene](../classic-muscles-v3/README.md) med `beforePose()` før og `afterPose()` etter animasjonen. Kart for hud og skjell følger [halespissmaterialene](../classic-tailtip-finish/README.md). Eksempel med Solseil på vingeformen Blad, deretter bytte til bare Havskum på vingene.

```js
import { paintWing, styles } from './index.mjs'
import {
  bindFinishedWings, pigments, loadCoats, updateWing, wingSkin, wingTexture,
} from './material.mjs'

const original = mesh.material
const c = bindFinishedWings(mesh, profile)
const s = styles[0]
const coats = loadCoats(pigments(s.key))
const skin = wingSkin(Number(s.body) - 1, maps, layers, 'scales', coats)
mesh.material = skin
c.selectWing('sail')
c.fitWing({ length: 0.1, width: 0, wingSpan: 0.2, wingFold: 0 })

const second = wingTexture(paintWing('surf'))
updateWing(skin, { wing: second }, -0.1, 0.8, 1.1)
```

- Lagre vingeform (`c.snapshot().wing`), mål (`c.dimensions`), materialnøkkel, fire sRGB-farger på formatet `#rrggbb` og tre overflatevalg hver for seg. `styles` gir forslag til sammenstillinger. Ved bytte av bare vinger skal ikke resten av dragen hentes fra forslaget.
- `fitWing` tar verdier fra −1 til 1. Den gjenbruker vingeformene fra 2.0 på en arbeidskopi ved endret størrelse. Fold justerer vinkelen innenfor den opprinnelige bevegelsen. Prøv i hvile.
- `updateWing` tar et tillegg til ruhet fra −0,5 til 0,5, deretter styrke på struktur og årer fra 0 til 1,6. Standard er 0, 1, 1. Send `{ wing }` ved en enkelt endring. Sender du alle fem materialene byttes også materialene på horn, manke, rygg og halespiss. Kroppskart, form og innstillinger for de andre delene styres separat.
- Beregn fargene ved endring, gjerne i en Web Worker. De tre lagene på 256 × 256 bruker én plass i WebGL 2 og omtrent 1 MiB per aktiv vingetekstur med alle mindre nivåer. Gjenbruk identiske teksturer og frigjør gamle etter siste bruker. Etter eksemplet settes `mesh.material = original` før `skin.dispose()`, `second.dispose()`, `coats.dispose()` og `c.dispose()`. Kartene som ble gitt inn eies av den som kalte funksjonen.

## Kontroll 28.12.2026

Kjør fra `production` med en lokal kopi av riktig modell. Den private modellen og visningsfilene skal holdes utenfor Git.

```sh
node --test apps/classic-wing-finish/finish.test.mjs
node apps/classic-wing-finish/verify.mjs "$CLASSIC_GLB"
```

- Den andre testen sammenligner med bibliotek 2.0 ved tre tidspunkt i hver av elleve bevegelser. Alle 396 prøver hadde uendret geometri, tidligere egenskaper og skjelett. Begge ytterpunkter for størrelse ble prøvd og nullstilt.
- Uavhengig bildeprøve i Chromium med WebGL 2 på datamaskin, 400 × 400 uten kantutjevning. 144 kombinasjoner og 792 sammenligninger av to materialer på samme form. Alle var forskjellige i målingene. 264 sammenligninger ga null endrede bildepunkter utenfor vingene. Alle 48 fargefeltene og de tre overflatevalgene ga utslag.
- Én Classic ble tegnet med ett tegnekall i denne prøven. Med ulike kart for kroppsformene brukte testen 15 teksturplasser til overflatene og to til form og skjelett. Mål på fysisk mobil med de øvrige delene før bruk i spillet. Testen sier ingenting om bildefrekvens på telefon.
- Uavhengig visuell vurdering mot konseptarket og første utgave ga roligere linjer ved festet, tre hele øyeflekker på Påfuglfjær og tydeligere innfellinger på Kongebronse. Solseil og Løvverk ligger nærmest konseptet. Prøv Gifthud med en roligere kropp før endelig valg.
- Visningen er en separat prøve. Ingen endring av Dragon Creator, lagrede oppskrifter eller eiersvar. For å gå tilbake brukes forrige binding og materiale fra halespissbiblioteket.
