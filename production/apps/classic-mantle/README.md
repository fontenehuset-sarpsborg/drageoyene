# Classic · valgfri overkropp

Separat sammenligning mot [Muskelsystem 2.0](../classic-muscles/README.md) ved 2a004c7b. Kun voksen Classic med fire deler. B er en privat prøve i gråtoner. Ingen endring i 2.0, ingen oppgradering av oppskrifter og ingen beslutning om standardvalg i Dragon Creator.

## Bruk i en egen visning

Identifiser originalfilen med `identify(bytes)` fra modellpakken. Bruk en ny figur som ikke allerede styres av en annen pakke. Dette tillegget oppretter selv styringen for 2.0.

```js
import { bindMantle, presets } from './index.mjs'

const body = bindMantle(mesh, profile)
body.apply(presets.heavy)
body.selectWing('classic')
body.setFollow(false) // A, uendret 2.0
body.setFollow(true)  // B, med endret overkropp

function frame(dt) {
  body.beforePose()
  mixer.update(dt)
  body.afterPose()
  renderer.render(scene, camera)
}

// Når visningen lukkes
body.dispose()
```

Byttet virker også når avspillingen står stille. Les `body.follow` for aktivt valg. Valget ligger utenfor `snapshot()` og 2.0 sin oppskrift. B er på ved åpning av den separate prøven. Bruk 2.0 direkte for å utelate hele tillegget.

Bryst og skuldre gir grunnformen i nakke, øvre skulder og øvre rygg. Muskelspillet følger 2.0 sine signaler for hvert steg, sats og vingeslag. Ved null muskelspill beholder kroppen grunnformen. Vingefester, ryggplater, hode og poter skal beholde bevegelsen fra A.

## Kontroll 27.12.2026

Kjør `node apps/classic-mantle/verify.mjs /path/to/adult-parts.glb` fra production med den private modellen. 297 sammenligninger dekker tre vingepar, tre kroppsformer og tre tidspunkter i hver av elleve bevegelser. Testen bruker en egen 2.0-figur for A. Den sjekker at bytte i begge retninger bevarer posisjoner, lys og oppskrift.

Første forsøk trakk i huden helt inne ved vingefestet. Ved brede skuldre kom også låret i veien for vingen. Vi låste huden ved festet og trappet ned endringen før utsiden av låret. En separat kontroll av 156 tidspunkter med sju innstillinger og tre vingepar ga 3 276 sammenligninger mot A uten nye sammenstøt eller vrengte flater.

Kontrollen er avgrenset til de målte stillingene. En kort kant ved overgangen fra skulder til nakke ble opptil 47 % lengre på Kraftig enn på A i samme stilling. Kontroller skjell med rutemønster og mål ytelsen på telefon før produksjon.
