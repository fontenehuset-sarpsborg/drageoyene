# Legg til en bevegelse på samme skjelett

For holdning, uttrykk, nikk og rop på tvers av bakkeklipp og flyging, se [animasjonslag i Classic 2.9](ANIMATION_LAYERS.md).

Classic 2.5 er det godkjente utgangspunktet. 2.6 er en egen prøve. Kropp, tekstur, skjelett, vekter og de tre tidligere klippene for gange, bitt og vingeslag er bevart i både mobilfilen og 4K-utgaven.

| Klipp i 2.6 | Spill av | Se etter |
| --- | --- | --- |
| `idle` | Gjenta i 6 s per runde | To ulike åndedrag. Brystet løfter seg, en liten snusing følger, og halen kommer litt etter. |
| `curious` | Én gang i 3 s | Øynene snur først. Hodet tipper, kjeven åpner seg litt og hodet retter seg opp. Prøv 43 %. |
| `startle` | Én gang i 1,5 s | Dyret blunker ved 8 %, trekker hodet tilbake og løfter vingespissene ved 25 %. |
| `walk`, `flap` | Gjenta | Kontroller fotkontakt og vingeutslag. |
| `bite` | Én gang | Kjeven er åpen ved 31 %. Treffet ligger ved 46 %. |

Playground i Dev Studio gjentar bakkeklipp for inspeksjon. Ved sammenligning følger begge samme andel av bevegelsen. Modellen som mangler klippet, står i ro. Den separate avspilleren i `apps/playground` følger registerets `loop` og går tilbake til `idle` etter en enkeltreaksjon.

## Ansiktsuttrykk fra Classic 2.7

2.7 bruker de samme seks kroppsanimasjonene som 2.6. De fire ansiktsformene ligger i selve GLB-filen som morph targets med små endringer av posisjoner og normaler. Hvert klipp har ett ekstra spor med fire vekter. Brynene og smilet virker derfor også uten Dev Studio i en avspiller med støtte for disse sporene. Bevegelig blikk og blunk krever fortsatt viseren.

| Snarvei | Klipp og andel | Se etter |
| --- | --- | --- |
| Undrende | `curious` ved 43 % | Nærmeste bryn i standardvinkelen er hevet helt, det andre 7 %. |
| Smil | `curious` ved 71 % | Munnvik og kinn løftes etter at hodet vippes. |
| Skvett | `startle` ved 25 % | Begge bryn løftes etter blunket. |
| Fokus | `bite` ved 31 % | Brynene senkes før treffet ved 46 %. |

I Playground vises snarveiene fra feltet `expressions` i rapporten og registeret. Hver snarvei angir `label`, `clip` og `at` fra og med 0 til under 1. Eksempelvis går `{"label":"Smil","clip":"curious","at":0.71}` til 2,13 sekunder i et klipp på tre sekunder. Knappene stopper avspillingen. Når to modeller vises, får bare bevegelser begge har slike snarveier. Selve bevegelseslisten viser fremdeles alle klippene.

## Flyging i Classic 2.8

I **Playground** åpnes v8 på bakken. Velg «Ta av» for å sveve. «Fly» eller «Gli» på bakken tar også med avgangen. Velg «Land» for å gå tilbake til hvile. Knappen viser siste ønske, teksten viser gjeldende klipp og mål. I **Enkeltklipp** kan man hoppe direkte til en bevegelse for å granske den. Bruk tidslinjen for å stoppe på en positur. Sammenlign med v7 fra samme vinkel. Under flyging blir v7 stående på bakken.

| Klipp | Varighet | Neste bevegelse |
| --- | --- | --- |
| `takeoff` | 1,6 s | Fra hvile via sats til en felles stilling i lufta |
| `hover` | 1,6 s | To vingeslag. Gjentas til neste valg |
| `flight` | 2,4 s | Framoverlent kropp og raskere vingeslag |
| `glide` | 2,4 s | Vingene holdes ute og kroppen krenger svakt |
| `landing` | 1,6 s | Fra samme stilling i lufta til fotkontakt og hvile |

[Classic Evolution 3.0](CLASSIC_EVOLUTION.md#flyoppskrift-for-neste-drage) bruker de samme fem varighetene. Under svev gjør Baby tre slag og Juvenile to. I sammenligning skal én modell alene ha hele grunnsettet for at flyknappene skal vises. Den kan stå til venstre eller høyre.

### Slik gjenbruker vi styringen

`flightRoute` i `apps/playground/flight.ts` styrer én drage per instans. Den krever `idle`, `takeoff`, `hover` og `landing`. Flyging og gliding er valgfrie. Eldre modeller beholder vanlig avspilling. Nye drager må ha kontrollert skjelett og kontakt med bakken. Delte navn alene beviser ikke at samme bevegelse passer på et annet skjelett.

- I produksjonsviseren kan `unit.play('flight')` starte fra bakken. `unit.play('walk')` i lufta gir landing før gange. En ny bestilling erstatter forrige mål. Avgang og landing går ferdig selv når målet endres underveis. Klippene i lufta bytter ved neste felles endepunkt, etter høyst 2,4 sekunder ved normal hastighet. Et nytt valg under landing kan kreve en ny avgang.
- Avgang starter i første bilde av hvile. Alle løkker i lufta starter og slutter i første bilde av sveving. Landing ender i første bilde av hvile. Ta med bryn og smil i begge ender. Samordne nøkkelbildene på kropp og bein mens potene er i bakken.
- Høyden er animert i GLB-filen. Bevegelsen skjer på stedet. En framtidig kampscene må styre avstand og retning. Tidspunkt for treff og avbrudd krever egne regler. Flyvende angrep er ikke laget.
- I v8 bruker begge viserne samme blikkspor. Classic ser opp før satsen og ned før landing. Blunk følger sats og fotkontakt. Se [Smart Sync](SMART_SYNC.md) for henting. Nye filer får egne navn etter innhold. Privat oppskrift og 4K ligger i `rigged/2026-12-26-classic-28/`.

## Slik gjorde vi det

Arbeid i `production`. Private filer blir i `private/` eller utenfor repoet. Kjør på en ny utmappe. Gjenbruk til en annen asset krever eierens gjeldende svar for nøyaktig grunnversjon i Asset Pipeline.

```sh
mkdir -p private/neste
npm run clips -- private/base.glb private/bevegelser.glb private/neste/classic-adult-base.glb idle curious startle
```

Siste argumenter er klippnavn. For et nytt haleangrep kan listen være bare `tail-swipe`. Verktøyet legger til nye navn og erstatter bare valgte eksisterende navn. Det overskriver aldri utfilen. Bruk samme kommando med 4K-grunnfilen i en egen mappe for arbeidsutgaven.

1. Bak animasjonen til vanlige lokale transformasjoner på navngitte ledd. Bruk samme bein, foreldre og hvileposisjon. Verktøyet avviser andre skjeletter. Det leser selvstendige GLB-filer med ett skjelett uten utvidelser. Vanlige animasjonsspor skal ha tettpakkede data. Formene kan bruke spredte posisjons- og normaldata med null som utgangspunkt. Første bilde starter ved null. Hold potene i ro når de bærer vekt.
2. For klipp med mimikk må modellnoden og masken ha samme navn som i grunnfilen. Behold navn og rekkefølge i `mesh.extras.targetNames`. På 2.7 er de `BrowLift_R`, `BrowLift_L`, `BrowFocus` og `CheekSmile`. Selve formene hentes fra grunnfilen. Et klipp som bare beveger skjelettet kan legges til på samme rigg. Erstatter du et klipp på den måten, må du legge inn vektsporet hvis klippet fortsatt skal ha mimikk.
3. Mål den nye filen og overgangene. Lag en ny `.report.json` med riktig fingeravtrykk, varighet, bakkekontakt og avstand mellom start og slutt for løkker. Se den private oppskriften i `rigged/2026-12-26-classic-27/`. For et tenkt engangsangrep på 0,9 s med treff etter 0,54 s brukes `loop: false` og `hitAt: 0.6`. Trefftidspunktet er en andel av klippet.
4. Kjør `npm run assets -- private/neste` før `npm run assets -- private/neste --manifest data/assets.json`. En ny fil får en ny versjon. Behold tidligere filer og avgjørelser. Kjør `npm run playground -- private/neste private/prove.html`. Nye navn vises automatisk i begge visere. I en flokk vises bare felles klipp.
5. Kontroller blikket fra begge sider. Øynene er malt på modellen. Bevegelse og blunk legges på i viserne. Behold kalibreringen i `data/eyelids.json` for den gamle filen og legg til ny SHA etter kontroll av form og UV. Ved formstyrte bryn fjerner `browMotion: true` den ekstra utvidelsen av øyet som ellers strekte den malte pupillen. Nye klipp får nøytralt blikk hvis de mangler egne tider i `apps/playground/blink.ts`.
6. Sammenlign med konseptarket og grunnversjonen. Se nærbilder, hele silhuetten, kontakt med bakken og avbrutte klipp. Følg [gjennomgangen](AUTOMATION.md) før levering.

## Kobling til kamp senere

```ts
const dragon = await load(bytes, entry.walkSpeed, eyes, entry.clips)
const unit = actor(dragon, false, (clip) => showImpact(clip))
unit.play('bite')
// Kall én gang per bilde med tiden siden sist, i sekunder.
unit.update(dt)
```

`actor` blander bevegelser i opptil 0,2 s. Et engangsklipp med `hitAt` gir ett signal når avspillingen passerer tidspunktet, også ved et langt bilde. Et avbrudd før treffet fjerner signalet. På bakken starter et nytt kall til `play` klippet på nytt. I lufta skifter dragen ved et felles endepunkt. Bruk signalet til å samordne bilde og effekt. Kampreglene skal selv avgjøre skade og utfall, uavhengig av bildefrekvens. Flere treff per klipp, bevegelse mot et mål og angrepsregler er fortsatt åpne valg.
