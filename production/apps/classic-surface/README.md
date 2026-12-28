# Classic B · skjell og mønstre

Eieren foretrekker B fra [prøven av overkroppen](../classic-mantle/README.md). Dette forsøket bruker voksen Classic med fire deler fra bc06e87e. Ingen endringer i Dragon Creator, lagrede oppskrifter eller standardvalg. Modell, overflater og visning holdes private.

## Se etter

Stopp i samme bevegelse og bytt mellom Smidig, Balansert og Kraftig. Alle tre har ti malte 1K-mønstre. Se på skulderen til Dune, gule flekker på Venom og linjer på Glacier. Velg et nærbilde av brystet eller ryggen. Se spesielt på overgangen ved forbeinet under landing.

- Mønster viser originalen.
- Med skjell legger til lys og skygge i huden. Tre ekstra 1K-kart deles mellom de ti mønstrene. Ingen nye deler eller endringer i omrisset.
- Ruter viser hvordan huden bøyer seg der vi har lagt skjell. Grå felt er utenfor dette området. Rutene følger buede flater og er bare en visuell hjelp.

Tilpassingen gjelder de ekstra skjellene. De opprinnelige flekkene og stripene kan fortsatt bli bredere eller presses sammen. Bare disse tre faste kroppsformene er prøvd. En trinnløs endring av kroppen trenger en ny vurdering.

## Kontroller lokalt fra production

Kjør med den private adult-parts-filen og en ny mappe utenfor prosjektet.

```sh
node --test apps/classic-surface/meter.test.mjs
node apps/classic-surface/verify-strain.mjs "$CLASSIC_GLB"
node apps/classic-surface/bake.mjs "$CLASSIC_GLB" "$OUTPUT"
for name in agile balanced heavy
do
  ffmpeg -v error -f rawvideo -pixel_format rgba -video_size 1024x1024 -i "$OUTPUT/$name.rgba" -frames:v 1 -pix_fmt rgb24 "$OUTPUT/$name.png"
done
```

I en egen visning brukes bindMantle og samme presets som ved baking. Kall skin med mønsterindeks 0–9, originalt fargekart i sRGB, tilhørende PNG som data uten fargerom og paint, scales eller grid. Sett flipY til false for begge. Rød lagrer lys og skygge, grønn ruter og blå hvor sterkt skjellene skal synes. Brett ut muskelspillet med beforePose før hver animasjonsoppdatering og legg det tilbake med afterPose.

## Formkontroll

156 stillinger fordelt på elleve bevegelser med klassiske vinger. For 2 466 berørte trekanter måles største endring i lengde lokalt i noen retning, både strekk og sammenpressing. Tabellen viser grensen som dekker 95 prosent, vektet etter areal. Begge kolonner bruker de samme bevegelsene. Forskjellen er hvilken hvilestilling skjellene tegnes på.

| Form | Felles utgangspunkt | Eget utgangspunkt |
| --- | ---: | ---: |
| Smidig | 35,95 % | 18,83 % |
| Balansert | 20,85 % | 20,85 % |
| Kraftig | 42,12 % | 22,41 % |

Dette måler overflatens endring fra valgt utgangspunkt. Det sier ikke hvor mange piksler eller hvor stor del av mønsteret som ser feil ut.

## Mobiltest 5.0

Kall createFlock på en urørt GLTF-scene med profil, ti kart og tre skjellkart. Kjør startTest med egen tegnerunde på hele skjermen og send inn nettleserens tidsstempel én gang per bilde. Bruk report ved fullført test og frigjør gruppen med dispose. Avbryt hvis siden skjules, telefonen snus eller tegningen avbrytes.

- 780 × 1688, ti drager i flukt med fire deler, tre Smidig, fire Balansert og tre Kraftig. Alle ti mønstre, muskelspill og klassiske vinger. Ingen øy eller tilleggseffekter. Kontrollerer ti tegnekall og 211 060 trekanter.
- To minutter i rekkefølgen mønster, skjell, skjell, mønster. Hver runde får 3,6 s oppvarming og 26,4 s måling. Samme bevegelse og lys.
- Fem minutter med skjell etter 3,6 s oppvarming. Hele intervaller telles i minuttet hvor de starter. Samlet hastighet er antall bilder delt på faktisk måletid.

Telefonen måler tiden mellom bilder i nettleseren. Lasting er utelatt. Den forenklede visningen kan ikke starte testen. Testene av tidsmåleren bruker konstruerte tider. Ingen fysisk mobilmåling er registrert her.
