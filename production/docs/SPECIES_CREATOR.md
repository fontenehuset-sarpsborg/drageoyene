# Species Creator · visuell arbeidsplan

**Planforslag, 26. desember 2026.** Først skal vi kjenne igjen Classic som Baby, Young og Adult. Deretter skal tre delte hornformer kunne gi egne uttrykk til Mørke og Lyn. Kampbalanse venter til fase 4.

Arbeidet bygger på [Classic i dag](CLASSIC_CREATOR.md), [Dragon Factory](DRAGON_FACTORY.md), [stilarket](DESIGN_BIBLE.md) og [veikartet](ROADMAP.md). De 18 typene brukes som visuelle temaer. En art beholder sin identitet gjennom alle aldre.

## Hvor begynner vi?

Behold [konseptarket](../../docs/lab/ember/concept.webp) som fasit. På arket kan hornene ligne hverandre fordi kroppsfasong, vinger og hale gjør ulike jobber. Gamle forsøk med 19 halespisser og 18 vingekanter ga likevel mange like drager i svart. Derfor skal vi teste helheten tidlig.

**Dagens utgangspunkt** er [Classic v8 som voksen](CLASSIC_CREATOR.md). Fire hornvalg, fire nakkevalg, fem ryggvalg og fem halespisser, inkludert fravær der det finnes. Fem fargestudier gir 2 000 kombinasjoner på papiret. [Elementer](ELEMENTS.md) har 324 formskisser og tre 3D-prøver med Ild, Damp og Ild + Damp. Ingen av tallene forteller hvor mange ulike arter spilleren ser. [Classic 2.14](CLASSIC_GROWTH.md) viser Baby, Young og Adult på samme v8 i Studio. Vurder formen før vi går videre til dynamiske horn, uavhengige ringer og vingebytte.

### Én art i tre aldre

Behold samme arts-ID, retning på hovedformen, et stort merke og et bevegelsestrekk gjennom livet. Lag én vekstprofil per arkitektur med egne mål og festepunkter for hvert stadium. En art overstyrer bare detaljene som skiller den fra familien.

| Stadium | Kropp og bevegelse | Eksempel med spiralhorn og delt hale |
| --- | --- | --- |
| **Baby** | Rund panne, kort snute, store øyne, korte bein og små vinger. Små steg og tydelig vektforskyvning. | To runde knopper peker i spiralens retning. Kort hale med et tydelig hakk. Pynt utelates om den skjuler formen. |
| **Young** | Lengre bein, lettere bryst og vinger i vekst. Litt ivrigere start og mykere stopp. | En åpen halvbue, synlig spalte i halen og første bånd hvis det er plass. |
| **Adult** | Full brystkasse, vingespenn og tyngde. Behold ansiktet og rytmen fra de yngre stadiene. | Utfoldet spiral og to tydelige halefliker. Valgfri ring følger buen. |

Bygg først tre enkle kroppsstudier i samme utsnitt. Prøv å dele skjelett og animasjoner. Juster hode, snute, øyelokk, kjeve, poteplassering og vingefeste lokalt. Sjekk blikk, bitt, bakkekontakt og vingefold på nytt. Ved deformert ansikt eller dårlig lesbar alder, prøv en egen hodeform, deretter en egen alderskropp for arkitekturen. Del den mellom artene.

**To blindprøver.** Vis like store figurer og be en annen person eller agent sortere alderen. Bland så to arter med samme kropp, skjul navn, farger og pynt, og be kontrolløren sette sammen begge familiene. Hvis alle babyene ser like ut, la et annet kjennetegn komme tidligere. En kort sigdhale eller et hakk i vingekanten kan bære identiteten før hornene vokser ut.

## Første levende del · Classic Evolution 3.1

[Halen er prøvd på tre egne kropper](CLASSIC_EVOLUTION.md#halefeste-for-neste-drage). Et felles valg av ild henter riktig form og feste ut fra eksporten. Størrelse, glød, bevegelse og partikler kan prøves på to aldre samtidig. Den samme inndelingen passer for horn. Oppskriften beskriver for eksempel en spiral med ring. Hvert hode bestemmer hvor den starter og hvor langt den kan vokse før den møter øre eller vinge. Lagring av fleraldrende arter gjenstår.

## Tre hornformer først

Modellér eller konstruer bare de grunnformene som mangler. Første forsøk har seks oppskrifter. På tre aldre blir det 18 visninger på Classic. Bruk uendret Classic som kontroll. Ingen ny art registreres.

| Delt form | Mørke | Lyn |
| --- | --- | --- |
| Bue | Lav, bred rot, bakover langs skallen, tuppen ned | Smal rot, løftet bue, kort skarp knekk |
| Spiral | Tett og innovervendt som en krok | Åpen skrue med oppovervendt spiss og luft mellom svingene |
| Gaffel | Lang hovedtann med én kort, bakovervendt pigg | To tydelige tinder med en kile av luft imellom |

Prøv de seks først i grått. Legg på matt plommefarge med brede halvmåner for Mørke, og mørk indigo med en lys sikksakkstripe for Lyn. Hvis former bare kan skilles på fargen, endre konturen eller stryk valget.

### Hvordan formen følger dragen

1. **Kroppen bestemmer plassen.** Mål bredde, rotflate, retning og frisoner rundt begge horn på den aktuelle hodeformen og alderen. Bruk dagens `socket.crown` som referanse og legg til lokale festemål for hver side. Beskytt øyne, bryn, kinn, nakke, vingerot og bryst. Bruk egne mål for rygg, hale og vinger.
2. **Delen bestemmer formen.** Et horn har en senterlinje, tverrsnitt langs linjen, avsmalning og eventuelle grener. Mål lengde i hodebredder. La tykkelse, spredevinkel, bøy og vridning ha egne grenser. Bygg en tett rot med en krage eller et dekkende skjell.
3. **La lengden styre krummingen når det passer.** I spiralmodus kan lengde øke antall omdreininger med fast avstand mellom dem. Ved grensen kan designeren velge en åpnere bue eller løsne koblingen. Unngå at vindingene treffer hverandre. Hold mønsterets størrelse stabil langs buen når lengden endres.
4. **Pynt følger overflaten.** Prøv en ring 35 % langs buelengden fra roten. Beregn vinkelen fra retningen på hornet og den indre formen fra det lokale, gjerne ovale snittet. Oppdater plassering og bredde ved endring. Flytt den til nærmeste ledige sone før en forgrening eller skjul den med forklaring. Prøv en malt stripe på avstand.
5. **Arten velger uttrykket.** Lagre grunnform, verdier, overflate, pynt og eventuelle unntak per alder som en versjonert oppskrift. Bevar dagens [v1-utkast](../apps/playground/recipe.ts). Knytt godkjente uttrykk til konkrete versjoner så en endring i biblioteket ikke endrer gamle arter. Beregn formen ved redigering og gjenbruk resultatet under avspilling.

**Samme spiral på en annen kropp.** På Classic følger roten pannen. På Titan kan roten bli bredere og buen stå lenger ut for å gå klar av manken. På Strider kan roten smalne og spissen legges bakover for å gå klar av vingen. Lagre slike forskjeller én gang per kropp og alder. Hvis frisonene blir for trange, vis et annet kompatibelt valg.

**Sjeldenhet** er et eget lag. Stilarket foreslår bånd fra Uncommon og en kort kam på Rare. Prøv en utskåret dobbelring som alternativ på Rare. Sammenlign samme art med og uten pynt i tre aldre. En liten baby kan få et enkelt merke. Bruk få tydelige detaljer, aldri automatisk alle tidligere lag samtidig. Verken alder eller typen bestemmer sjeldenheten.

## Hvor stort bør biblioteket bli?

En **grunnform** er en konstruksjon vi lager én gang. Et **valg** er en ferdig innstilt form som passer en type. Flere typer kan dele konstruksjonen. Samme form i to farger eller tre aldre teller én gang. En ekstra ring eller en liten endring av lengden teller heller ikke som en ny form.

| Del | Første dekning per type | Mål per type | Delte grunnformer totalt |
| --- | ---: | ---: | ---: |
| Horn | 3 | 8 | 16 |
| Nakke og krage | 3 | 5 | 10 |
| Ryggkam og plater | 3 | 5 | 10 |
| Halespiss | 3 | 8 | 16 |
| Vingekant på kropper med vinger | 3 | 6 | 12 |
| **Sum** | **15** | **32** | **64** |

- **Pilot.** Utvid de første seks hornvalgene til fire typer, Ild, Damp, Mørke og Lyn. Tre valg i hver av fire soner uten vinger gir opptil 48 innstillinger inkludert de seks. Gjenbruk dagens deler der de består. Legg vinger til etter at de kan foldes.
- **Første brede dekning.** 18 × 5 × 3 gir 270 koblinger mellom typer og deler. Først etter at metoden fungerer på flere kropper. Fyll behov i planlagte arter først.
- **Langsiktig ramme.** 18 × 32 gir 576 koblinger fra omtrent 64 grunnformer, i snitt ni bruksmåter per form. Dette inkluderer første dekning. Passform, alderstilpasning og kontroll tar fortsatt tid. Mål faktisk gjenbruk før vi utvider. Ingen kvote for hver kropp.
- **Utenom de 64.** Kropp, hode og ansikt følger arkitekturen først. Vurder senere 10–20 kompatible hodeformer totalt etter behov. En vingekant er bare ytterkonturen. Bytte av hele vingen krever egen kontroll av skjelett og membran.
- **Overflate og liv.** Start med én drakt per prøvetype. Sikt mot tre per type, 54 totalt, med egne mønstre, paletter og materialuttrykk. Prøv ett til to effektmotiver per type fra delte løsninger. Bruk masker for kropp, buk, aksent og detaljer. Hold øyne, klør og krembuk rene. Prøv malt glans på Metall innenfor dagens [filstandard](ASSET_STANDARD.md).

## Hvordan unngå «samme kropp med de samme hornene»?

Hver art får ett dominerende kjennetegn og ett støttetrekk. Spar rolig plass rundt dem. På en drage med to typer velger designeren hvilken type som setter hovedformen og hvor den andre slipper til. Det påvirker ingen kampregel.

| Mulig utkast på Classic | Hovedtrekk | Støtte og overflate |
| --- | --- | --- |
| Mørke med Lyn | Lav sigd rundt hodet | Kort kilehale, lys stripe langs flanken |
| Lyn med Mørke | Høy, kløvet gaffel | Drapert vingekant, matt bunnfarge |
| Ild med Damp | Stor flamme på halen | Buede ryggventiler og ravgul vinge |
| En annen Ild med Damp | To lange ventiler som danner en krage | Lav, bred haleskål og glød under bukplatene |

Den siste raden tester en ny art med samme kropp og typer. Behold bare forslaget hvis også hodet, halen eller bevegelsen skiller den tydelig fra naboen. Velg en ny grunnform når eksisterende kurver gir samme omriss i alle trygge innstillinger. Bruk en egen skulptur når det er silhuetten som trenger den.

### Hvilke typer prøves når?

Bruk [de 18 skissene for enkelttyper](../../docs/development-center/production/element-identities.mjs) som start. Kolonnen til høyre er en idé til et kjennetegn som kan følge hele veksten. Andre deler kan være rolige. Rekkefølgen etter den første gruppen gjelder når metoden er bevist.

| Gruppe | Type | Baby → Young → Adult |
| --- | --- | --- |
| 1 · Gjenbruk | Mørke | Bakovervendt knopp → krok → lang sigd |
| 1 | Lyn | To små spisser → to korte tinder → høy gaffel |
| 1 | Ild | Glødende halespiss → tunge → delt flamme |
| 1 | Damp | Liten haleskål → åpen ventil → bøyde ryggventiler og skål |
| 2 · Myke former | Vann | Rund padlehale → grunt hakk → to bølgende fliker |
| 2 | Natur | Knopp → bladpar → stor bladkrage med små knopper |
| 2 | Vind | Kort halebånd → delt vifte → tre lange bånd |
| 2 | Røyk | Bøyd tupp → rull → hul spiral |
| 3 · Tunge former | Jord | Lav valk → to trinn → brede vannrette lag |
| 3 | Stein | Butt knoke → fasett → brutt steinblokk |
| 3 | Sand | Liten dusk → bred kost → viftehale |
| 3 | Lava | Klump med hakk → dyp sprekk → åpen basaltkjerne |
| 4 · Skarpe former | Is | Stump krystall → to prismer → krystallvifte |
| 4 | Metall | Smal plate → kort egg → dobbel øksehale |
| 4 | Gift | Kort krok → buet brodd → mothake med dråpe |
| 5 · Spesielle former | Lys | Åpen bue → delt krone → bred strålekrans |
| 5 | Psyke | Perlespiss → kule med bøyle → kule i to omløp |
| 5 | Kaos | Ulike knopper → skjev kløft → én gren og én knekk |

## Oppdragsliste

Numrene i parentes viser til de ni opprinnelige [fabrikkoppdragene](DRAGON_FACTORY.md#rekkefølge). Dette er foreslått arbeidsrekkefølge i fase 2 og 3. Ingen nye oppgaver er kvittert ut.

- [ ] **A · Classic i tre aldre (1, 2, 6).** Ta vare på voksen v8 som sammenligning. Bruk [aldersarket](CLASSIC_EVOLUTION.md) til å vurdere egne kropper for Baby og Young før nye horn. 2.14 er den første bevegelige sammenligningen. Lag festemål og bevegelsesprøver. Mål dagens voksen på telefon tidlig. [Kontroller riktig versjon og eiersvar](AUTOMATION.md) før en ressurs brukes som grunnlag for en annen. Hvis det mangler, fortsett med frie formstudier og måleplan.
- [ ] **B · Horn og pynt (7).** Gjennomfør de 18 visningene over. Sammenlign kort, normal og lang utgave av spiralen. Prøv ringen på smal og bred del, nær spissen og ved gaffelen. Avvis kollisjon, svevende pynt og skjulte bryn. Noter hvilke former som holder i alle aldre.
- [ ] **C · Hele Classic (3, 5, 6, 7).** Først halespiss, så nakke og rygg, deretter vingefold, membran og kant. Bruk eksisterende ansikt og øyne som kontroll. Del bevegelse, overflater og effekter på tvers av typene. Prøv ti helheter, to per enkelttype i gruppe 1 pluss Ild med Damp og Mørke med Lyn. Ta to av de mest like familiene gjennom blindprøven. Fullfør alle tre stadier og gjenstående bevegelser og lyd på Classic.
- [ ] **D · To kropper (1, 5, 7).** Test passform på Titan. Prøv ansikt og blunk på Titan og Strider. Strider er parkert etter tre forsøk. Ny løsning må endre vingebevegelse og vekter rundt nakken. Behold lukket feste og sammenlign topposisjon og bitt. Bevis felles bevegelser på Strider uten egne nøkkelbilder og tre rene elementdrakter på samme kropp. Bytt et par horn, hel vinge og hale mellom to kompatible kropper uten synlige skjøter. Titan kan avdekke feil mens Strider er parkert. Kravet til Strider står.
- [ ] **E · Ny kroppsbygning (4, 8).** Prøv Wyvern med vingearmer og egne mål. Samme formidé kan kreve en annen vingekonstruksjon. Kontroller alle kravene i [fase 2](ROADMAP.md#fase-2) før volumproduksjon. Planlegg Serpent med sammenhengende ryggrad. Nye referanser og eventuelle betalte modeller følger egen prosess.
- [ ] **F · Figurbygger i Dev Studio, senere (fase 3).** Utvid dagens visning med kropp, tre aldersbilder ved siden av hverandre, hovedtype, tilleggstype, delvalg og skyvere. Lås en favorittdel mens andre varieres. Vis uforenlige valg med grunn og alternativ. Sammenlign før og etter, uten farge, med effekter av og i bevegelse. Vis nærmeste eksisterende arter. Lagre et utkast først. Bare utvalgte kombinasjoner får navn og egen arts-ID. Dette er et testverktøy.
- [ ] **G · Videre bibliotek (8, 9).** Etter fase 2, prøv Serpent og fortsett med én arkitektur om gangen. Drake kan mangle vinger, Sprite må leses i svev, Cockatrice har nebb og fjær, Hydra kan ha flere hoder og Mech trenger stive deler. Gjenbruk en hale eller krage som kjennetegn der vinger mangler. Skill mellom prøvebibliotek og produksjon av navngitte arter i fase 7.

Balanse gjennomgås når kamp starter i fase 4. Matrisen kan stå urørt. De visuelle prøvene i fase 3 tester fortsatt timing, kontakt og lesbarhet.

## Når er gjenbruk godt nok?

- **Silhuett.** Se alle aldre fra siden og skrått forfra ved 65 pikslers bredde, uten farge, pynt og partikler. Finn de tre likeste artene på samme alder, eller alle hvis færre finnes. Krev forskjeller fra hver nabo i minst to av fem kategorier. De er kropp, hode med horn, vinge, hale og bevegelse. Minst én skal synes i ro. Se også seks sammen.
- **Bevegelse.** Se hvile, bitt, vingeslag, avgang, svev, landing, treff og fall der de finnes. Se både ytterstillinger og overganger. Ingen åpne skjøter, skjulte øyne eller deler gjennom kroppen. Følg fotkontakt og halespiss. Levende effekter skal slukke ved nederlag.
- **Gjenkjenning.** En uavhengig kontrollør skal finne både kroppen og minst tre ulike rene elementer på samme kropp uten navnelapper. Bruk farge og mønster her. Ild med Damp teller som en blanding. Ved feil, noter hvilke to som ble forvekslet og endre den største formen først.
- **Produksjon.** Før tid per del, tilpasninger per kropp og alder, faktisk gjenbruk, forkastede utkast og eventuelle eksterne kostnader. Sammenlign 1K og 2K med ti ulike drager på fysisk telefon. Logg bilder per sekund, minne der det kan måles og tegnekall. Sett grenser etter målingen.
- **Utvidelse.** Først etter at prøvene er bestått, prioriter delene som oftest må håndtilpasses eller forveksles. Sammenlign kvaliteten på art 5 og 50. Ved likhet i hodet, prøv ny hodeprofil eller endret holdning før flere små hornvarianter.
