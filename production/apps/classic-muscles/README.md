# Classic · Muskelsystem 2.0

Prøve på voksen Classic med fire påsatte deler (`adult-parts`). Eieren vil beholde [alle tre vingepar](../classic-wings/README.md). Muskelprøven venter på visuell gjennomgang. Grensesnittet til Dragon Creator, tidligere oppskrifter og originalmodellen er uendret.

## Bruk

Bekreft filen med `identify(bytes)` fra [modellpakken](../dragon-creator-model/README.md) før innlasting. Bind én gang på en fersk figur. Hver figur trenger sitt eget skjelett. Denne styringen eier både kropp og vinger til den frigjøres. Ikke bind eldre styringer oppå den. En tidligere vingeprøve må frigjøres først.

```js
import { bindMuscles, presets } from './index.mjs'

const m = bindMuscles(mesh, profile)
m.selectWing('sail')
m.apply(presets.heavy)
m.apply({ forearms: 0.5 })

function frame(dt) {
  m.beforePose()
  mixer.update(dt)
  m.afterPose()
  renderer.render(scene, camera)
}

// Ved bytte av modell eller lukking
m.dispose()
```

- `agile` gir Smidig, `balanced` gir Balansert og `heavy` gir Kraftig. Alle har muskelspill. Bruk `{ ...presets.balanced, flex: 0 }` for opprinnelig kropp.
- Bryst, skuldre, underarmer og lår bruker henholdsvis `chest`, `shoulders`, `forearms` og `thighs` fra −1 til 1. Ved mer enn ett trinns forskjell mellom bryst og skuldre nærmer disse to seg hverandre litt for å unngå en fold som vrenger seg.
- `flex` fra 0 til 1 styrer ekstra spenning. `levels()` viser signalene for bryst, venstre og høyre skulder, venstre og høyre underarm og venstre og høyre lår i den rekkefølgen. Signalene følger leddene, pusten og hvor mye kroppen senkes ved sats og landing. Dette er visuelle anslag på spenning.
- `selectWing` tar `classic`, `sail` eller `swift`. Denne prøven bruker vingenes standardmål.
- `snapshot()` returnerer versjon 2, vingevalg og muskelverdier. Dette er separat fra Creator 1.0. Ved behov kan et lokalt øyeblikksbilde gjenopprettes med `m.selectWing(saved.wing)` og `m.apply(saved.values)`.

Bevegelsen endrer eksisterende punkter og lyset på overflaten. Ingen nye trekanter, materialer eller ledd trengs for musklene. Like stillinger kan gjenbruke forrige oppdatering.

## Kontroll 27.12.2026

Kjør fra production med den private originalen. Ikke legg modellen, bilder eller film i repoet.

```sh
node apps/classic-muscles/verify.mjs /path/to/adult-parts.glb
```

Denne prøven dekker 927 stillinger på tre vingepar og elleve bevegelser. Den sjekker blant annet innfesting, gjenbruk etter vingebytte, ansiktsformer, pause, feil ved dobbel binding og to utsatte flater mellom bryst og forbein.

En separat kontroll målte sammenstøt mot samme figur med musklene avslått. Vi sammenlignet 156 tidspunkter i elleve bevegelser for tre vingepar med fem kroppsvalg, deretter alle 16 kombinasjoner av ytterverdier med Klassisk. Etter 312 gjentakelser gjensto 4 524 ulike sammenligninger. Ingen nye treff eller vrengte flater i utvalget. De 32 punktene i vingefestene, 44 nederste potepunktene, fire deler og 60 ledd fulgte utgangspunktet.

En kort kant ved bryst og forbein ble inntil 63 % lengre i de tre valgene og 79 % lengre ved ytterverdier. Sjekk med ruter før mønstre og skjell. Test også på telefon i faktisk spillstørrelse. Utvalget dekker ikke enhver mellomverdi, eksisterende kontakt mellom deler eller andre aldre.
