# Fra Classic til neste dragekropp

Arbeidsplan 2.0 · 28. desember 2026 · ChatGPT. Plan for modellarbeidet. Ingen nye grunnmodeller, bestillinger eller fasegodkjenninger. [Produksjonsstandard](DRAGON_PRODUCTION_STANDARD.md) · [Fasekrav](ROADMAP.md#fase-2) · [Deler for alle ti kropper](ARCHITECTURE_PARTS.md) · [Kontroll av Classic](#hva-classic-faktisk-viser).

**Før nye modeller.** Gå gjennom [de ti familiene i Dev Studio](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/development-center/#familier). Se tilbakemeldinger for både hele familien og den enkelte alderen. Mech er eneste unntak fra veksttrinnene i denne planen. Den bygges sist som voksen med egne moduler. La den vente til en egen gjennomgang.

**Prøve i Dragon Creator.** To sett ligger under Deler og planer på Baby, Ung og vanlig Voksen. Se [avgrensninger og målinger](../apps/age-parts/README.md). Kontroller eiersvar for de aktuelle filene før gjenbruk. Vis samme enkle hornbue på Baby, Ung og Voksen Classic. Bruk tre egne fester. Vis ringen av og på, og prøv bitt og vingeslag. Vis også originalene. Det avslører om formen kan deles før vi bruker tid på hele biblioteket. Telefonprøven kan tas senere.

**Første nye kroppsbygning blir etter planen Wyvern.** Start med vingearmen som bærer vekt. Serpent kommer etter at vi har vist at metoden virker på flere kropper. Bruk Titan og Strider til avgrensede prøver før vi tar dem videre som egne familier av drager.

## Arbeidskø

Rekkefølgen er et forslag. Kravene i [veikartet](ROADMAP.md) gjelder fortsatt. Planlegg tegninger og målinger parallelt. Hold én ny kropp i aktiv 3D-produksjon om gangen. Combat, øya, bygg og vegetasjon er egne, senere oppgaver.

| Trinn | Gjør dette | Hva åpner neste trinn? |
| --- | --- | --- |
| 0 · Classic | Sjekk nøyaktige versjoner og eiersvar. Koble de tre alderskroppene til samme oppskrift. Begynn med [horn og ringer](SPECIES_CREATOR.md), deretter hale, nakke, rygg, vingefold og føtter. | Tre aldre kan åpnes, endres og tilbakestilles. Hver del viser hvilke aldre den passer. Begrensninger er synlige. |
| 1 · Belastning | Gjenta horn × vinger med utstyr. Rett først synlig gjennomslag ved bakbein og trange fester. Prøv ti helheter, tre rene elementer og en blanding. Ta med de gjenværende bevegelsene, aldersuttrykkene og lydkontrollen for Classic. | Dokumentert avviksliste, lette alternativer og en sammenlignbar mobilprøve. Telefonresultatet trengs før grensene fastsettes. |
| 2 · Gjenbruk | Prøv horn, hel vinge og hale på Classic og Titan. Sjekk munn og blunk. På Strider er forrige metode parkert etter 3/3. Behold det lukkede festet. Prøv endret leddpåvirkning og felles vingebane i en ny metode. | Ingen synlig skjøt på to kropper. Strider må fortsatt vise samme klipp uten egne nøkkelbilder. Sammenlign toppen av slaget og bitt ved 25 %. Titan kan avdekke feil mens Strider venter. |
| 3 · Wyvern | Vis tre alderssilhuetter. Bygg først en enkel voksen med to bakbein og to vingearmer. Se kortprøven under. | Vingearmen tåler vekten på bakken og virker i lufta. Egen skjelettfamilie er prøvd på en ekte kropp. |
| 4 · Fasekontroll | Kryss av mot hvert punkt i fase 2, inkludert ansikt, uavhengig visuell kontroll, gjenbruk, tre rene elementer, telefon og målt ressursbruk. | Manglende bevis står åpne. Vi kan undersøke uavhengige problemer. Ingen masseproduksjon. |
| 5 · Serpent | Prøv et sammenhengende skjelett på en utstrakt kropp. Mål lengde langs ryggen, bakkekontakt, kveiling og vending før pynt. | Samme bygger håndterer en kropp uten vanlige bein og vinger. Test sovestilling, utfall og retur uten at kroppen går gjennom seg selv. |
| 6 · Videre | Etter prøvene foreslås Titan → Strider → Drake → Sprite → Cockatrice → Hydra → Mech. Les [delkortene](ARCHITECTURE_PARTS.md) før hver start. | Først gjenbruk av den firbeinte kroppen, så bortvalg eller ekstra vinger, fjær og nebb, flere uavhengige halser og til sist Mech med stive ledd. |

### Kortprøven for Wyvern

1. Tegn hele familien i profil. Hold hodet og smilet lesbart mellom to knekkede vingearmer. Sammenlign med Classic med samme bredde. Velg håndleddets kontaktpunkt og retning på vingefolden før det lages hud.
2. Prøv ledd på en kopi av Tripo-originalen i Blender. Marker skulder, albue, håndledd, støttepute, vingefingre, hofte, hase og tær på begge sider. La bakbeina bære kroppen i avgang. Vis tydelig når hver hånd løfter og lander.
3. Film hvile → to steg → avgang → vingeslag → glid → landing → hvile. Legg inn bitt på bakken og en avbrutt overgang. Først uten vingehud, så med enkel hud. Mål glid mens hånden skal stå, avstand til kinn og hofte og strekk på begge sider av folden. Se fra siden, forfra og skrått ovenfra.
4. Prøv én høy håndleddskrok, ett lavt horn og én styrehale før resten. Vis samme sekvens med kraftig bryst og største tillatte vinge. Hvis skulderen svikter, endre ledd eller kropp. Hvis bare kanten treffer, endre kanten. Ikke løs en feil ved å gjemme den med utstyr eller kamera.
5. Lever en kort grå film, tre aldersprofiler, målte avvik og en beslutning om kroppen tåler neste trinn. En enkel prøvekropp er ikke bevis på en ferdig skjelettfamilie.

## Samme arbeidsrekkefølge for hver arkitektur

### 1. Finn ut hva som skal gjenkjennes

- Les [NOW](../NOW.md), [beslutninger](DECISIONS.md), [arkitekturregisteret](../data/architectures.json), åpne grener og tidligere forsøk. Kjør `npm run brief -- "ny arkitektur <navn>"` i production. Avtal hvem som eier modellen og hvem som eier byggerens grensesnitt. Lever modellendringer gjennom én modul per kropp. Hold Claudes arbeidsgren i fred.
- Åpne [konseptarket](../../docs/lab/ember/concept.webp) og [stilreglene](DESIGN_BIBLE.md). Tegn tre forskjellige omriss uten utstyr. Velg ett hovedtrekk og ett støttetrekk. Behold vennlig blikk, tydelige bryn, kort snute der anatomien tillater det, lys hake og buk, store rolige flater. Unngå elementnavn på kroppsbygningen.
- Åpne Classic Evolution ved siden av hver familie som vokser. Vis Baby, Ung og Voksen sammen i riktig målestokk. Velg også «Vis i lik høyde» i Drager → Arkitekturer. Se etter forskjell i hodets andel, lengden på beina eller kroppen, bryst og holdning. Mech har kun Voksen. Se etter bevegelige skjøter mellom stive deler. Sammenlign så samme alder på tvers av familier. Hvis kropp, ansikt og positur er like, behold den tydeligste og gi den andre et trekk fra dens egen voksenform allerede som baby. Bland deretter like brede svarte figurer på 65 piksler med nærmeste slektning. En annen person eller agent sorterer kropp og alder uten navn. Logg forvekslinger. Ved feil, endre holdning og omriss før pels eller pynt.
- Bestem antall lemmer, tær, hoder og vingefester, hva som bærer vekt og hva som kan byttes. Avklar åpne anatomivalg før de låses i fire bilder. Egg følger element, uten egen kroppsmodell her.

### 2. Velg hvordan formen skal lages

Alle nye 3D-modeller starter i Tripo. Ved manglende tilgang venter genereringen. Tabellen beskriver også tilpasning av eksisterende originaler. Skill dette fra rene tekniske prøver etter [trinn 3](DRAGON_PRODUCTION_STANDARD.md#3-velg-råmodell).

| Oppgave | Første metode | Når endre metode? |
| --- | --- | --- |
| Hode, kropp, skuldre, bein og bærende pote | Kontroller den sammenhengende råformen fra Tripo uten utstyr. | Feil proporsjoner, ansikt eller ledd betyr tilbake til skissen. Reparer små lokale feil i Blender. |
| Kjeve, øyelokk, smil og tann | Form munnhule og leppe i Blender. Bruk kjeveledd, egne uttrykksformer og blikkstyring. | Inspiser profilen. En malt strek mellom leppene krever plass til åpning. |
| Horn, ryggplater, kam, halespiss, klør | Kode styrer kurver, tykkelse, størrelse og feste. Klo og tå kan endre formen på en sammenhengende fot. | Skulpturer forgrenede eller organiske former når flere justeringer gir samme omriss. Behold styringen av festet. |
| Manke, krage og fjær | Store lokker med egne røtter, få ledd og forsinket bevegelse. Prøv først eksisterende generator. | Lag de store massene i Blender hvis de skal omfavne kinn eller skulder. Kontroller svai mot vingens bane. |
| Vinger og andre bærende deler | Bygg rot, ledd og fold i Blender. Bytt ytterkontur og hud i kode når festet er stabilt. | Ny bæreflate, nye fingre eller nytt vingepar krever ny leddprøve. En vingearm kan ikke erstattes av en Classic-vinge. |
| Hud, skjell, mønster og materialer | Egne områder for kropp, buk, aksent og detaljer. Del fargevalg og overflateregler. | Bruk form når omrisset endres. Mal små detaljer. Prøv 1K i spill og sammenlign 2K i portrett. |
| Ringer, klær og rustning | Faste eller bevegelige fester per område. Flytt ring langs hornets kurve. Del feste mellom plagg som utelukker hverandre. | Ved gjennomslag, tilpass kant eller foreslå annet plagg. Bevar det skjulte valget og vis grunnen. |
| Flamme, røyk, kraft og partikler | Legg effekten i spillet på et navngitt feste som følger den valgte delen. | Test uten effekt, rolig, naturlig og kraftig. Ved nederlag slukker riktig drage. Kontroller også redusert bevegelse. |

Før en ny kropp bestilles, vis forfra, venstre, bakfra og høyre med lik positur, høyde og lys. Skill tær, manke og vingerot. Hold halen utstrakt og effektene av. Kontroller øynenes plassering, hælene bakfra og begge vingedukene. Bruk én kropp per sett. En kontaktflate eller et omriss som er uklart i to vinkler, tegnes om.

**Ved ekstern modellering** sjekkes tilgjengelige valg, rettigheter og samlet pris på bestillingstidspunktet. Behold arbeidsoriginalen separat. Ingen automatisk ny bestilling når én variant svikter. [Eiersvar og særskilt bestilling](AUTOMATION.md) er to separate avgjørelser.

### 3. Bevis kroppen før delene

1. Prøv voksen først ved en ny kroppsbygning. Lag plass til de to andre aldrene fra første tegning. Mål, rydd og lukk modellen. Se på begge sider av vinger, hull, doble flater, sømmer, lysretning og kroppsvolum i grått. Lag ny kopi før hver endring.
2. Følg [filstandarden](ASSET_STANDARD.md). Sett mål, akser og bakkenivå. Legg skjelettet i kroppen, maks fire ledd per punkt. Prøv tyngdeoverføring, pust, gange eller åling, bitt, blunk og øyefølge. Bruk egne leddmål per alder. Gjenta etter eksport.
3. Test klippstart, slutt, avbrudd, fall, treff og retur. For flygere kommer avgang, svev, flukt, glid og landing. Mål små steg mellom ytterstillingene. Se [aldersoppskriften](CLASSIC_EVOLUTION.md) og [bevegelser](ANIMATIONS.md). En angriper og en mottaker er nok til å sjekke rekkevidde og treffbilde.
4. Prøv smidig, balansert og kraftig kropp. Bryst, nakke, rygg og skuldre skal følge med. Se at vingen har plass også når musklene er spent. Sjekk at formen kan nullstilles. Bygg så én enkel del i hver aktuell sone. Prøv den vanskeligste først.
5. Gi Baby og Ung egne ansiktstrekk, festemål, ganglag og rytme. Prøv en vekstprofil først. Bruk egen alderskropp når deler eller uttrykk svikter. Gjenta kontroll av hele familien før biblioteket utvides til tre former per sone. Fire til seks krever en synlig gevinst.

### 4. Gjør gjenbruk mulig

Dette er arbeid som gjenstår. Behold én artsoppskrift og et eget kart over passform per **arkitektur × alder × nøyaktig filversjon**. Samme oppskrift velger tilsvarende form på hver alder. Ukjent fil eller manglende kart skal gi en synlig begrensning.

| Del av systemet | Dette lagres |
| --- | --- |
| Skjelettfamilie | Navn på ledd, kontaktpunkter, bevegelser og treff. Hent klipp etter navn. Behold navnene gjennom eksport. |
| Kropp og alder | Filens fingeravtrykk, mål, ledd, områder på overflaten, retning og tillatt plass for hver del. Egen oversikt over hva kroppen støtter. |
| Feste | Ledd eller flate, posisjon, retning, høyre/venstre, størrelse, bevegelsesrom og forbudte naboområder. Behold munn, krone, treff, rygg og halespiss. Legg til egne soner ved behov. |
| Del | Stabil ID, versjon, egen eller felles form, kompatible aldre, materialområder, enkel utgave, begrensninger, kilde og målt tyngde. |
| Art og lagret utkast | Kropps-ID, valgte deler, innstillinger, fargelag, uttrykk og effekter. Bevar gamle valg ved bytte, lagring og tilbakeføring. En kladd er ingen registrert art. |

[Classic-profilene](../apps/dragon-creator-model/index.mjs) kjenner fire bestemte filer. [Føttene](../apps/classic-feet/index.mjs) og [effektfestene](../apps/classic-integration/anchors.mjs) bruker bestemte punkter. Flytt den kunnskapen inn i kartet for akkurat denne filen. Ved ny eksport, ny rekkefølge på punkter eller lettere modell må kartet kontrolleres på nytt. Del oppskrift og bevegelsesfunksjoner. Behold filkontrollen.

[Skjelettregisteret](../src/dragons/families.ts) har to utprøvde familier. Wyvern deler navn på ledd og klipp mellom aldrene. Rekkefølgen fra bryst til vingearm varierer, så bruk bevegelsene som er laget for den aktuelle kroppen. Definer ledd og klipp for sammenhengende ryggrad før bruk. Prøv dem privat uten å skrive til modellregisteret. Behold status `planned` til en ekte modell har beveget seg og er kontrollert. [Valideringen](../src/assets/validate.ts) skal fortsatt stoppe ubeviste familier. [Registreringen](../src/assets/check.ts) forutsetter nå positiv gangfart og skriver Tripo som kilde. Avklar faktisk forflytning og korrekt opphav før en annen type modell registreres.

### 5. Test det som bryter først

| Prøve | Slik avgjøres den |
| --- | --- |
| Skjøt og plass | Bruk minste, normal og største innstilling. Se begge sider i grått og i bevegelse. Sjekk særlig horn mot øyne, manke mot vinger, rygg mot kappe, hale mot bakbein og rustning mot knær. Sjekk rommet mellom vingene. Mål største strekk og hvilke flater som krysser. |
| Kombinasjoner | Alle enkeltvalg mot et fast utgangspunkt. Alle par i nabosoner, så håndplukkede vanskelige trekløver. Ta med bred skulder + høy manke + foldet vinge og bakbein + beinskinne + langt steg. Logg valgte og faktisk synlige deler hver for seg. |
| Byggeren | Endre A → B → A og i motsatt rekkefølge. Sammenlign form, lys, effektfeste og kladd. Prøv angre, lagre, gjenåpne, feil pakke og gammel oppskrift. Vis bare støttede valg. Sett resten under Planlagt. |
| Ulike arter | Ett hovedtrekk og ett støttetrekk. Minst to forskjeller fra nærmeste nabo blant kropp, hode/horn, vinger, hale og bevegelse. Minst én ses i ro. Se seks sammen. Identifiser tre rene elementer på samme kropp i en egen test med farger. |
| Filen | Kjør `npm run check` i production og `npm run assets -- <privat mappe>` på GLB med riktig riggrapport. Kontroller den ferdige filen i Playground og byggeren. Se etter feil i utsnitt og bortfall av bevegelige deler. |
| Mobil | Start med én komplett figur. Prøv deretter ti i [mobiltest 7.0](../apps/classic-integration/README.md) med bare deler, med utstyr og med effekter i rekkefølgen A–B–C–C–B–A. Avslutt med fem minutter full belastning. Gjenta på blandet flokk når flere familier finnes. Mål innlasting separat. |

Logg enhet, versjon, oppløsning, utjevning, temperaturtegn, oppvarming, faktisk måletid, bilder/s, 95- og 99-prosenttid, lengste stopp, bilder over 50 ms, tegnekall og minne der det kan måles. Sammenlign med samme scene uten endringen. Målet er stabilt 60 på testtelefonen. Ved tydelig forverring, skill mellom tung form, utstyr, bilder og effekter før noe kuttes. Kontroller også en svakere mobil før bred bruk. Ingen slutning om ledig kapasitet fra 60 alene.

### 6. Avslutt og gi arbeidet videre

- **Prøve** betyr at én revisjon kan vises. **Teknisk kontrollert** krever filkontroll, relevante målinger og uavhengig kontroll av samme versjon mot konseptarket og forrige utgave. Kontrolløren ser resultatet før konklusjonen.
- **Til gjenbruk** krever et ekte, gjeldende eiersvar i Asset Pipeline på hver versjon og hvert filinnhold som skal bli grunnlag for en annen ressurs. Sjekk dette før hvert avhengige steg, også mellom bilder og råmodell. Arbeid på samme ressurs eller en uavhengig oppgave mens et svar mangler.
- **Ferdig arkitektur** krever alle planlagte aldre (kun Voksen for Mech), lesbart særpreg, fungerende klipp og uttrykk, riktig passform i byggeren, avklarte kombinasjoner, reell mobilmåling og sporbare kilder og rettigheter. Registrer særskilt hva som er klart for spill. Grønt verktøy gir ingen automatisk status til en drage.
- Oppbevar original, redigerbar kopi, eksport, rapport og sammenligningsbilder privat. Registrer modellversjon og avhengigheter. La forrige fungerende versjon stå. Ved feil, velg den igjen og behold utkastene. Etter tre mislykkede forsøk på samme problem parkeres metoden med årsak og krav til neste forsøk.

**Kopier ved oppstart og oppdater ved overlevering**

> Arkitektur / alder / revisjon / eier av arbeidsgren
>
> Særtrekk i svart / nærmeste nabo / åpne valg
>
> Kilder og gjeldende eiersvar / manglende avhengigheter
>
> Skjelett / kroppsmål / fester / første risikodel
>
> Egne former per sone / delte former / kombinasjoner som er skjult
>
> Prøvd på fil, i bygger og på telefon / visuelle feil og målinger
>
> Mennesketid / AI- og maskintid / venting / faktisk kvotebruk og eksternt forbruk der kjent
>
> Forsøk og kontrollør / hva som gjenstår / neste konkrete handling / returversjon

## Hva Classic faktisk viser

Gjennomgang av [hovedgrenen ved PR 80](https://github.com/fontenehuset-sarpsborg/drageoyene/tree/ebde867eb5b15244491ba5b13c33e44530516510), [registeret](../data/assets.json), [historikken](DRAGON_PRODUCTION_LESSONS.md) og den lokale modellpakken. De 17 oppføringene i registeret er revisjoner av fem modell-ID-er. Alle står som utkast. Registeret sier ikke alene hva eieren har svart.

| Målt i pakken | Trekanter | Ledd | Utseende |
| --- | ---: | ---: | --- |
| Baby v3 | 14 600 | 42 | 2K i filen |
| Ung v3 | 13 450 | 42 | 2K i filen |
| Voksen v8 | 12 776 | 42 | 2K i filen |
| Voksen med deler før valg | 21 106 | 60 | Separate bilder i pakken |

Alle har elleve klipp. Bare siste profil har [hele delmenyen](../apps/creator-bridge/README.md). Baby er tyngre i form enn vanlig voksen. Klipprekkefølgen er forskjellig. Den gamle vekstvisningen av én voksen i tre proporsjoner må holdes atskilt fra de tre aldersfilene.

- **Fra råform til ansikt.** På Classic 2.3 manglet deler av begge vingedukene. Kroppen lot seg redde. Munnrom og kjeve kom før uttrykkene. På Titan og Strider krevde skillet mellom manke og vinge ekstra reparasjon. Sjekk luft fra alle fire sider før ny modellering.
- **Fra hvile til bevegelse.** På Ung trakk vingene i samme hud mellom festene. En endret bane reduserte største målte strekk fra 2,12 til 1,86 ganger hvilelengden. Se også etter vrengt vingehud mellom ytterstillingene. [Bevis og avgrensning](CLASSIC_EVOLUTION.md).
- **Fra del til helhet.** Ti faste antrekk på voksen med deler ga 205 212 trekanter uten utstyr og 237 356 med utstyr, maks 24 668 før effekter. Gjentatt med [kontrollprogrammet](../apps/classic-integration/verify.mjs) i 110 kombinasjoner av drage og bevegelse. Dette viser ingen garanti for fri blanding.

### Motprøve på voksen Classic

Hold de ti [utgangspunktene](../apps/creator-bridge/bridge.mjs) faste. Bruk alle tolv horn og alle tolv vinger i hvert antrekk. Les [varslet for synlig utstyr](../apps/creator-bridge/gear.mjs) etter 0,31 s i flukt. Tell synlige trekanter uten effekter. Gjenta med motsatt bytterekkefølge og direkte opptelling i tegneområdet. Begge måter ga samme hovedresultat.

| Utvalg | Over det foreløpige målet på 25 000 |
| --- | ---: |
| Ti opprinnelige antrekk | 0 av 10 |
| Bare vingene varieres | 7 av 120 |
| Bare hornene varieres | 19 av 120 |
| Alle par av horn og vinger | 263 av 1 440 |

Radene overlapper. I 96 av parene skjules hornringer på bladhorn. Tyngst i utvalget var **Solvakt med Gevir og Sommerfugl**. 23 310 for kroppen med deler, 1 584 for rustning, 480 for klær og 1 680 for smykker gir 27 054. For å nå dagens mål må denne kombinasjonen spare 2 054. Prøv en lettere innside på pynten og enklere flater inne på vingen først. Bevar omriss og fold. Mål igjen før en variant velges bort.

**Ny kontroll i Foundation 2.0.** [Samme 1 440 kombinasjoner](../apps/classic-integration/README.md) med mindre detaljer på smykkene i 263 tilfeller og på vingene i 83 av disse ga maksimalt 24 998. Solvakt med Gevir og Sommerfugl endte på 24 920. De ti faste antrekkene beholdt samme antall. Prøv de tyngste i bevegelse på telefonen. Ikke bruk målingen for å godkjenne frie kombinasjoner.

Dette måler form i dette utvalget. Det måler verken fart eller gjennomslag. Dagens varselgrenser er 25 000 trekanter, tre tegnekall uten skygge, 1K og 2 MB. Mål også den sammensatte dragen i spillets viser. Flokkens 14 tegnekall med effekter kan ikke brukes som måling av én drage. Mobiltest 6.0 manglet det nye utstyret. Fysisk mobiltest 7.0 står åpen ved denne gjennomgangen.

## Fagkilder kontrollert 28. desember 2026

Jeg sjekket også forslagene fra External Capabilities. Kildene begrunner prøver. Prosjektets egen versjon og faktiske eksport avgjør hva vi bruker.

- [Tripo om flere vinkler](https://www.tripo3d.ai/help/features/how-to-use-multi-view-input-effectively) støtter samme figur, positur, skala, bakgrunn og lys. Fire bilder er vårt valg.
- [Blender om gjenbruk av former](https://docs.blender.org/manual/en/latest/modeling/geometry_nodes/instances.html) gir grunnlag for å prøve én redigerbar hornform på flere aldre. Kontroller eksportkopien separat.
- [Blender om glTF](https://docs.blender.org/manual/en/latest/addons/scene_gltf2.html) og [Khronos sin kontroll](https://github.com/KhronosGroup/glTF-Validator) brukes til å skille klipp og ansiktsformer i filen fra lag i viseren. Rapporter formatfeil separat fra visuell kontroll.
- [Three.js om klippoverføring](https://threejs.org/docs/pages/module-SkeletonUtils.html) gir en sammenligningsmetode innen samme skjelettfamilie. Mål fotglidning og vingespiss mot egne klipp. [Bevegelig yttergrense](https://threejs.org/docs/pages/SkinnedMesh.html) må dekke hele slaget.
- [Three.js om grupper](https://threejs.org/docs/pages/BufferGeometry.html) forklarer hvorfor sammenslåtte deler med flere materialgrupper fortsatt kan kreve flere tegnekall. [Gjennomsiktige flater](https://threejs.org/docs/pages/Material.html) prøves separat ved effekter.
- [Androids veiledning for mobilgrafikk](https://developer.android.com/games/optimize/geometry) prioriterer omriss og store former. Vurder en lettere avstandsmodell etter telefonmåling. Kontroller at byttet ikke hopper i animasjon eller fester.
