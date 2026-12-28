# Classic · Rustninger 1.0

Til visuell vurdering på voksen Classic. Modellen, den interaktive prøven og filmen holdes private. Denne modulen kan brukes uavhengig av Dragon Creator.

| Plass | Solstål | Rimvakt | Månevern |
| --- | --- | --- | --- |
| Hjelm | Solhjelm | Iskrone | Månemaske |
| Skulderpar | Bastion | Isflak | Nattfjær |
| Brynje | Solbrynje | Frostvern | Månehjerte |
| Fire bein | Glør | Brekant | Ravneklør |

Tre alternativer eller tomt på hver plass gir 255 kombinasjoner med minst én del, hvorav 81 komplette sett. Metall, kant og stein kan farges separat på hver av de fire plassene. Fargevalg kommer i tillegg.

## Bruk

Start med en verifisert `adult-parts` i utgangsstilling. Kall `bindArmor` etter [fot- og klomaterialer](../classic-foot-finish/README.md), før avspilling. Delene bygger på denne kroppens punkter og ledd.

```js
import { bindFinishedFeet } from '../classic-foot-finish/material.mjs'
import { bindArmor } from './index.mjs'

const c = bindFinishedFeet(mesh, profile)
const armor = bindArmor(mesh, c, { detail: 'game' })
armor.equip({ helmet: 'dawn', shoulders: 'bastion', chest: 'lion', legs: 'forge' })
armor.paint('chest', ['#413441', '#f8ad2c', '#f52f19'])

function frame(seconds) {
  c.beforePose()
  mixer.setTime(seconds)
  c.afterPose()
  scene.updateMatrixWorld(true)
  mesh.skeleton.update()
  armor.update(seconds)
}
```

- Standardvalget `studio` har tettere plater og flere fasetter. Bruk `game` på spillavstand.
- `select(id)` viser kun én del. `equip(selection)` bytter hele settet, med opprinnelige farger. `equip({})` tar av alt.
- `snapshot()` gir en kopi av versjon, valg og farger. Last med `equip(saved.selection)` og deretter `paint(slot, colors)` for hvert valg i `saved.colors`.
- Kall `armor.dispose()` før `c.dispose()` ved modellbytte.

Hver plate følger huden mellom tre festepunkter per hjørne. Leddet styrer retningen ut fra huden. Steinen og innfatningen følger samme feste. De bakre beinskinnene er lave for å gi plass under lange steg. Dette er forhåndstilpassede former uten løpende beregning av sammenstøt.

## Etterprøving

Kjør fra `production`. Siste kommando krever eierens lokale modell.

```sh
node --test apps/classic-armor/armor.test.mjs
node apps/classic-armor/verify.mjs /sti/til/classic.glb
```

Den lokale testen dekker 256 valg inkludert tomt, med fargeskift, på to oppsett ved hvert av de to detaljnivåene. Den sammenligner også kropp og skjelett med en kopi uten rustning ved 396 tidspunkter per nivå fordelt på elleve bevegelser. Til slutt flytter, vrir og skalerer den hele figuren.

| Høyeste antall trekanter med rustning | Vanlige horn og vinger | Gevir og møllvinger |
| --- | ---: | ---: |
| Nærbilde | 24 180 | 28 152 |
| Spillavstand | 20 922 | 24 894 |

Første oppsett har `sweep` og `classic`, andre har `antler` og `moth`. Kropp, manke, rygg og halespiss er ellers like. Et helt sett koster 1 584 trekanter på spillavstand. Én del og et helt sett ga begge ett ekstra tegnekall i hovedbildet i Chromium. Metallet bruker ingen bildekart.

### Egne kontroller på den private modellen

- Tre komplette sett, elleve bevegelser, fem tidspunkter og to detaljnivåer ga 330 prøver på standardkroppen. Ingen treff mellom ytterplatene og huden. Alle 3 300 innfatninger berørte platen. Små treff mot huden på innbøyde kanter ved skuldre og bein samt under sidesteinen på Iskrone.
- Alle tre hjelmene gikk klar av tolv hornpar ved fem innstillinger på begge nivåer. Dette var 360 prøver i én stilling. Øyne og kjeve ble også kontrollert i bevegelse med vanlige horn.
- På Kraftig flyttes nedre bakkant av skulderplatene ut. Ved smale skuldre med Fossefall (`cascade`) senkes øvre hjørner av brynjen. Mankelengden er uendret. Kontroller øverst ved bitt og under landing når kroppsform og manke justeres samtidig.
- Filmen og den private visningen bruker standardkroppen. De ble laget før tilpasningen til smale og brede skuldre. Posisjoner, normaler og inndeling på standardkroppen var identiske før og etter i 264 stikkprøver, én per del, bevegelse og nivå.
- Den private visningen er prøvd uten nett i Chromium i mobilstørrelse. Fysisk iPhone, Safari og bildeflyt med ti drager gjenstår. De 255 kombinasjonene er ikke alle vurdert visuelt i bevegelse.

### Samspill med andre deler

På spillavstand ble alle 81 hele sett regnet sammen med 256 valg av [smykker](../classic-jewelry/README.md) ut fra antallet trekanter i hver ferdige modell. Dette er en opptelling. Den sier ingenting om gjennomstikk eller bildeflyt.

- Med vanlige horn og vinger ligger alle valg med opptil to smykker under [målet på 25 000](../../docs/ASSET_STANDARD.md). Med fire smykker er 56 av 81 smykkevalg innenfor. Tyngste valg gir 25 666.
- Med gevir og møllvinger gir selv ett lite øresmykke 25 138. Med fire smykker blir det opptil 26 430. Smykkene forenkles i dag ut fra kostnaden til kroppen alene. Bruk en samlet grense for kroppen og alt utstyr før en flokk vises.
- Prøv [klær](../classic-clothes/README.md) og rustning på samme kropp før overlappende plasser tilbys i Dragon Creator. Ingen kobling til Claudes grensesnitt er gjort.

