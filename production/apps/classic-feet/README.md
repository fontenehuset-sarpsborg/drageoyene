# Classic · Fot- og klobibliotek 1.0

Til vurdering på voksen Classic med utskiftbare deler (f5fd67eb). Eieren vil beholde alle tolv [vingematerialene](../classic-wing-finish/README.md). Den private prøven viser hele dragen og nærbilder av forfot og bakfot i gråtoner. Ingen endringer i Dragon Creator.

| Nr. | Navn | Nøkkel | Kjennetegn |
| --- | --- | --- | --- |
| 01 | Klassisk | classic | Originalen med alle justeringer på null |
| 02 | Bjørnepote | bear | Rund og bred med butte klør |
| 03 | Jaktklo | swift | Smal med spisse klør |
| 04 | Snøpote | snow | Lav med sprikende tær |
| 05 | Graveklo | spade | Bred, nesten rett forkant |
| 06 | Falkeklo | raptor | Høye buer med spisse tupper |
| 07 | Kronetå | crest | Midtklo løftet over to korte klør |
| 08 | Padlefot | paddle | Flate tær med lang midttå, uten svømmehud |
| 09 | Spydklo | spear | Én utstrakt spiss |
| 10 | Klype | pincer | Sideklør som peker mot hverandre |
| 11 | Bergpote | crag | Høy med tykke knoker |
| 12 | Måneklo | crescent | Tre oppsvingte klør |

## Bruk

Alle fire føtter får samme valg. Forfot og bakfot har egne mål på hver av de tre tærne. Endringen flytter eksisterende punkter ved valg og justering. Tærne følger fotens vanlige bevegelse. Det er ingen nye ledd, løse deler eller ekstra tegnekall for føttene. Feltet `claw` skiller klør fra hud for visning.

Bruk én binding på en egen visningsmodell med profilen `adult-parts`. Denne inkluderer den eksisterende vingebindingen. Kall `beforePose()` før og `afterPose()` etter animasjonen som før.

```js
import { bindFootedClassic, feet } from './index.mjs'

const c = bindFootedClassic(mesh, profile)
const original = c.feet.snapshot()
c.feet.select('swift')
c.feet.resize(0.2, -0.3) // fotstørrelse og klolengde, begge fra −1 til 1
const recipe = c.feet.snapshot() // {version: 1, id: 'swift', size: 0.2, claw: -0.3}
c.feet.load(original)
c.feet.load(recipe)
c.dispose() // ved avslutning
```

`feet` gir navn, nøkkel og beskrivelse. Formbytte beholder justeringene. Velg `{version: 1, id: 'classic', size: 0, claw: 0}` med `load` for å gjenopprette originalen. Ingen endring i lagringsformatet til Dragon Creator.

## Kontroll fra production

```sh
node --test apps/classic-*/*.test.mjs
node apps/classic-feet/verify.mjs "$CLASSIC_ADULT_PARTS_GLB"
```

Siste kommando krever den private modellen. Den kontrollerer 300 innstillinger med 2 932 trekanter per innstilling og alle 144 kombinasjoner av fot og vinge under bevegelse. Originalen skal komme nøyaktig tilbake.

I den separate private kontrollen ble 12 former prøvd med 9 kombinasjoner av justeringer, 11 bevegelser og 16 tidspunkter per bevegelse. Ingen åpne skjøter, sammenfalte flater eller kryssende flater ved føttene i de 19 008 prøvene. Ved bitt går også originalen så vidt gjennom gulvet. Ved endring av oppsvingte klør må buen følge lengden. Kontroller korteste innstilling fra siden og se etter hudfolder bak ankelen på brede poter.

Sammenlign særlig 02 og 11 på spillavstand. Vurder om 08 trenger svømmehud. Ingen måling på fysisk telefon ennå.
