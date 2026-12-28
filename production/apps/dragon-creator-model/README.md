# Dragon Creator · Classic 1.0

Forsøksgren for form og bevegelse. Felles kontaktpunkt for 3D og [redigering på mobil](UI-HANDOFF.md). Ingen endringer i originalfilene, spillet eller Studio. Ingen modellfiler i det offentlige repoet.

## Avtale med redigeringsverktøyet

Bruk `index.mjs` fra søstermappen. Three.js r180, ett eget skjelett per figur. Behold original bytes og rekkefølge på punktene. For to figurer brukes to innlastinger eller `SkeletonUtils.clone` fra den ubearbeidede figuren. En egen ytre gruppe inneholder både kropp og skjelett.

```js
import { bindClassic, controlAt, identify, uniformScale } from '../dragon-creator-model/index.mjs'

const profile = await identify(bytes)
const data = await loader.parseAsync(bytes, '')
const mesh = data.scene.getObjectByName('body')
wrapper.add(data.scene)
const controller = bindClassic(mesh, profile)
const mixer = new THREE.AnimationMixer(data.scene)
mixer.clipAction(data.animations.find(clip => clip.name === 'idle')).play()

function edit(size, patch) {
  wrapper.scale.setScalar(uniformScale(size))
  controller.apply(patch)
}

function frame(dt) {
  controller.beforePose()
  mixer.update(dt)
  controller.afterPose()
  wrapper.updateMatrixWorld(true)
  // Update attachments before rendering. Refresh the skeleton for CPU sampling.
}

function selection(hit) {
  return hit?.object === mesh && hit.face ? controlAt(mesh, profile.id, hit.face.a) : null
}
```

Bruk `await identify(arrayBuffer)` på en sikker side eller localhost før GLTFLoader. Ukjente filer skal avvises. For `adult-parts` brukes medfølgende `01-1024.jpg` med `flipY=false`, `SRGBColorSpace` og hvit grunnfarge, eller et nøytralt materiale. De tre andre filene inneholder fargene sine.

- `apiVersion = 1`. `profiles` er skrivebeskyttet. Les `profile.controls` dynamisk. Alle verdier går fra −1 til +1 med 0 som utgangspunkt. Anbefalt steg er 0,01.
- `size` gjelder hele figuren, 80–120 %. Lagres utenfor oppskriften. Bruk et fast kamerautsnitt per bevegelse med plass til maks størrelse. Unngå å zoome bort størrelsesforskjellen.
- Alle har `muscle` (muskelvolum), `chest` (bryst) og `wingSpan` (vingespenn).
- `young`, `adult` og `adult-parts` har også `wingFold`. −1 åpner og +1 trekker inn. Utslaget dempes ved store vingeslag. Baby beholder opprinnelig vingebevegelse.
- Bare `adult-parts` har `hornLength`, `hornWidth` (spredning), `maneLength`, `ridgeHeight` og `barbLength` (halespiss). Disse endrer formen på delene som allerede sitter på modellen.
- Send bare endrede verdier til `apply`. Kall begge funksjonene rundt hver stillingsendring, også ved pause og spoling. Treff gir en foreslått kontroll eller `null`. Tilby alltid et alternativ via knapper.
- Lagre `{size, recipe: controller.snapshot()}`. Oppskriften inneholder `{version: 1, profile: profile.id, values: defaults(profile.id)}` med brukerens verdier i stedet for nuller. Valider med `uniformScale(size)` og `validateRecipe(recipe)` før endring. Last riktig modell og kall `controller.load(recipe)`. Bruk `controller.reset()` og separat størrelse 0 ved nullstilling. Kall `controller.dispose()` før modellen frigjøres.
- Ikke flytt en oppskrift mellom aldre automatisk. Modellene er egne filer. Det finnes ingen automatisk kobling til egenskaper i kamp.

## Kontroll

Fra production kan `node --test test/dragon-creator-model.test.mjs` kjøres uten modeller. Kjør i tillegg `node apps/dragon-creator-model/integrity.mjs /privat/fil.glb --json` for hver originalfil lokalt. Unngå å legge filer eller private stier i repoet.

27.12.2026. Fire profiler med 11 bevegelser og 110 tidspunkter per prøve. Ni prøver for Baby og elleve for hver av de andre ga 4 620 kontroller. Sammenlikn med uendret modell i samme stilling. Se etter nye sprekker, kraftig strekk, sammenfall, vending av flater, fotforskyvning og feil ved gjentatt avspilling. Disse stikkprøvene er ingen garanti mot kontakt mellom deler eller måling av mobilhastighet.

Neste kontroll er visuell vurdering på fysisk telefon, særlig horn mot manke og vinge mot kropp. Full sammenfolding, utskifting av hele vinger og muskelarbeid under belastning er egne oppgaver. Ingen eiervurdering er registrert.
