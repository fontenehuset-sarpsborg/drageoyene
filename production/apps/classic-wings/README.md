# Classic · utskiftbare vinger 1.0

Egen prøve på voksen Classic med fire deler, profil `adult-parts`. Bygger på modellversjon `2182ec5d`. Ingen endring i Dragon Creator 1.0, brukergrensesnittet, Studio eller originalfilene. Dette er en visuell prøve. Ingen eiervurdering er registrert.

## Hva byttes?

| Valg | Form | Trekanter i hele figuren |
| --- | --- | ---: |
| `classic` | Klassisk, to buer med en spiss mellom | 21 106 |
| `sail` | Blad, bred og avrundet med høy rygg | 22 682 |
| `swift` | Sigd, lang og smal med bakoverbøyd spiss | 21 742 |

De to nye parene bygges fra originalens vingeflater. 18 582 kroppstrekanter beholdes. Hver vinge møter kroppen i samme lukkede ring av 16 posisjoner. Nye punkter i vingen får egne vekter for hvordan de følger leddene. Bytte erstatter geometrien på samme kropp med samme skjelett og materiale. Den gamle vingen tegnes ikke under den nye. Ingen ny avspiller trengs.

Vingene bruker Classic sine opprinnelige 11 bevegelser og eksisterende justering av vingestillingen. Lengde og bredde endrer selve formen. Den ekstra bredden på Klassisk får klaring mot låret. Full sammenlegging langs ryggen, andre aldre og fri import av fremmede vinger er utenfor denne prøven.

## Valgfri innkobling etter gjennomgang

Bruk [modellavtalen](../dragon-creator-model/README.md) fra samme versjon. La eksisterende UI-arbeid fortsette på sin gren til innkoblingen er avtalt.

```js
import { bindClassic, identify } from '../dragon-creator-model/index.mjs'
import { bindWings } from '../classic-wings/index.mjs'

const profile = await identify(bytes)
const file = await loader.parseAsync(bytes, '')
const mesh = file.scene.getObjectByName('body')
const body = bindClassic(mesh, profile)
const pair = profile.id === 'adult-parts' ? bindWings(mesh, profile) : null

// On user input
pair?.select('sail')
pair?.resize(0.4, -0.25)
body.apply({ wingSpan: 0.5, wingFold: -0.35 })
pair?.refresh()

// Each frame, including seeks
body.beforePose()
mixer.update(dt)
body.afterPose()
file.scene.updateMatrixWorld(true)

// On removal, in this order
pair?.dispose()
body.dispose()
```

- `resize(length, width)` bruker to tall fra −1 til +1. Null er originalmålet for det valgte paret. Bytte beholder lengde, bredde og gjeldende bevegelse. `wingSpan` og `wingFold` ligger fortsatt i kroppens oppskrift.
- Kall `pair.refresh()` etter endringer i kroppen, også ved reset og innlasting. Ingen ombygging per bilde. Bruk `pair.controlAt(hit.face.a)` når modulen er aktiv, også for treff på kroppen. Nye punkter utenfor originalens nummerering kan da velge vingespenn.
- Lagre et separat valgfritt felt med `{version: 1, id: pair.id, ...pair.dimensions}`. Valider før innlasting. Manglende felt betyr Klassisk og begge mål lik null. Behold kroppens oppskrift og størrelse uendret. Ikke send ekstrafelt til kroppens kontrollfunksjoner.

## Kontroll 27.12.2026

Kjør `node apps/classic-wings/verify.mjs <privat-modell.glb>` fra production med den opprinnelige voksenmodellen med fire deler. Kontrollen verifiserer filen og tester 2 376 stillinger, lukkede kanter, bytte, gjenoppretting, utvalg, dimensjoner og ledd. Ingen modell, bilder eller lokale filnavn i Git.

Uavhengig kontroll fant først en åpning i Sigd og selvkontakt i Blad. Tiltakene var å la skulderen ligge helt i ro og flytte oppdelingen av flater lenger ut. Største bredde på Klassisk ga også treff i låret ved vingeslag. Den delen av vingen er flyttet utover når formen blir bredere eller kortere.

- Blender sammenlignet animerte vingeflater med resten av modellen og hverandre, uten naboflater. Standardmål ga 2 310 prøver på tre vingepar, fem innstillinger og 11 bevegelser. Fire kombinasjoner av yttergrenser for lengde og bredde ga ytterligere 4 752 prøver på tre kroppstilstander. Ingen registrerte treff i disse stikkprøvene etter retting. Kollisjonstesten kjøres separat fra verify.mjs.
- Enkelte kanter strekkes fortsatt. En tettere måling ved standardmål ga lokalt opptil omtrent 1,94 ganger hvilelengden på originalen, 1,87 på Blad og 1,90 på Sigd. Det er grunn til å følge med på vingefestet i Skvett og Avgang.
- Visuell AI-kontroll i gråtoner dekket alle tre variantene i alle 11 bevegelser. Forskjellene synes best ovenfra i glid og skrått fra siden i hvile. Se også på vingene i liten størrelse før flere arter lages. Gjenstående kontroller er gjennomgang med eieren og ytelse på fysisk mobil.
