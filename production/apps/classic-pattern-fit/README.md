# Classic B · mønstre 1.1

Avgrenset forsøk på [Classic B med skjell](../classic-surface/README.md) ved cc1da0c7, voksen med fire deler. Ingen endringer i Dragon Creator, geometri, bevegelse eller oppskrifter. Modellen og de malte kartene holdes private. Visuell vurdering fra eieren og måling på telefon gjenstår.

## Tilpasning

Bruk ett ferdig fargekart per valgt mønster og kroppsform. Originalens merker finnes igjen på den samme trekanten i den nye kroppen i hvile. Regn avstanden fra midten på denne formen. Dermed kan en prikk være rund på et buet forbein. Skjell og farge er fortsatt uavhengige. Behold fargekartene fra 1.0 ved sammenligning.

| Mønster | Endring |
| --- | --- |
| Venom | Runde prikker på hver kropp. Fjernet en halv prikk mot buken. På de to forbeina kompenseres 4 % i hver retning for bevegelse. |
| Bloom | Tegn kronbladene rundt festet på skulder og lår. |
| Dune | Rett opp diamantene lokalt, behold det sammenhengende båndet. |
| Abyss | La hver lysprikk følge overflaten langs raden. |
| Glacier | Fordel bruddene i isen rundt brystet. Det kan fortsatt se stripete ut rett forfra i flukt. |

Eclipse beholder originalen fordi den nye stjernen var mindre lesbar i spillstørrelse. Cinder, Koi, Grove og Volt bruker også 1.0. Bare de tre faste kroppene er testet. For en trinnløs kropp i Dragon Creator må vi unngå synlige hopp mellom kart. Ikke lag nye filer for hver lille endring i en skyveknapp.

## Gjenta fra production

Krever prosjektets Node-miljø og den eksisterende private pakkens verktøy på Linux, med g++ for C++17, Bash og ImageMagick 7. Kjør med utpakket Classic Materials 1.0, adult-parts f5fd67eb og en ny privat mappe utenfor lageret. Originalens kompilering bruker maskintilpassede optimaliseringer, så fargene kan avvike svakt mellom maskiner.

```sh
node apps/classic-pattern-fit/bake.mjs "$MATERIALS" "$CLASSIC_GLB" "$OUTPUT"
```

Oppgi eventuelt 10 som siste argument for bare Venom. Inndata sjekkes mot inputs.json før kildekopiene bearbeides i en midlertidig mappe. Hver av agile, balanced og heavy får fem JPG-filer i 1024 × 1024. Én ny prosess per kart holder festene til de tre formene atskilt. Behold originalens fargerom og plassering av kartet.

## Kontroll av Venom

En uavhengig kontroll fulgte de to lyse prikkene like over de mørke båndene på forbeina, på begge sider samlet. På det opprinnelige 1K-kartet ligger sentrene nær (730, 190) og (342, 411). Hver prikk ble avgrenset i et utsnitt på 181 × 181 prøver ved å bruke det sammenhengende lyse området nærmest sentrum med snitt av rødt og grønt over 132. Målingene følger overflaten i 3D, uavhengig av kamera. Lengde delt på bredde beregnes fra de to største arealvektede hovedaksene. En sirkel gir 1.

| Form | Median 1.0 → 1.1 | 95-grense 1.0 → 1.1 |
| --- | ---: | ---: |
| Smidig | 1,83 → 1,07 | 2,36 → 1,26 |
| Balansert | 2,18 → 1,08 | 2,99 → 1,30 |
| Kraftig | 2,67 → 1,08 | 3,72 → 1,37 |
| Samlet | 2,28 → 1,08 | 3,35 → 1,28 |

600 filmruter per kropp, med gjentakelser. Totalt 3 600 målinger per versjon. I hvile er prikkene lett ovale med forhold 1,07–1,08. Resultatet gjelder bare disse to prikkene. Det sier ingenting om bildefrekvens. Den halve prikken ved bukgrensen er utenfor utvalget.

## Privat visning og mobiltest

Bytt mellom Før og Etter i samme stilling. Bruk gjerne Venom på Kraftig i flukt. En egen kontroll med den ekte modellen og simulert skjerm prøvde 270 kombinasjoner av mønster, kropp, vinger og bevegelsestid. Sammenligningen beholder kamerastilling og posering. Begge testløpene ble kontrollert med simulert tid.

Mobiltest 5.0 lar brukeren velge 1.1 eller 1.0 for hele testen. Den korte testen sammenligner ekstra skjell av og på med samme mønsterversjon. Velg den andre versjonen i en egen kjøring for å sammenligne versjoner. Femminutterstesten har skjell på hele tiden. Lasting er utelatt. Begge krever WebGL 2.
