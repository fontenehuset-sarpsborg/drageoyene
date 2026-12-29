# Dragon Production Standard 1.2

Felles arbeidsmåte for Claude og ChatGPT i Dragon Isles. Versjon 1.2 fra 29. desember 2026. [Eierens beslutninger](DECISIONS.md) og [fullmakten](AUTOMATION.md) gjelder foran arbeidsmetoden.

**Start med beslutningen som skal tas.** Les «Arbeidsmåte for hvert forsøk» ved all modellering, også når du bare endrer en del. På en eldre arbeidsgren, sjekk siste felles praksis på `main` uten å overskrive pågående arbeid. Finn siste versjon, oppdrag og forsøk i [NOW](../NOW.md). Åpne [det faktiske stilarket](../../docs/lab/ember/concept.webp) og [stilreglene](DESIGN_BIBLE.md). Kjør `npm run brief -- "oppgaven"` i `production`. For en endring på en eksisterende drage, gå til berørt trinn og gjenta prøvene som endringen påvirker.

Ved oppstart av en ny arkitektur, bruk [arbeidsplanen](ARCHITECTURE_START.md) og [delkortet for kroppen](ARCHITECTURE_PARTS.md). Skill passform fra ny form. Prøv også tyngste tillatte kombinasjoner med utstyr før biblioteket utvides.

**Første bruk** er [Classic Evolution Concept](CLASSIC_EVOLUTION.md). Baby, Young og Adult skal vises sammen før eieren tar stilling til betalt arbeid. [Vekst i Studio](CLASSIC_GROWTH.md) viser fortsatt én v8 i tre aldersformer.

## Arbeidsmåte for hvert forsøk

Gjelder både Claude og ChatGPT. Start med den faktiske skissen, forrige beste versjon og relevante funn fra `npm run brief -- "oppgaven"`. Bevar originalen. Sjekk gjeldende oppdrag, filversjoner, åpne endringer og hvem som arbeider på dem. Skill generelle erfaringer fra mål og begrensninger som gjelder én kropp.

1. **Beskriv feilen før du retter den.** Vis hvor den synes i spillstørrelse. Skriv en mulig årsak, en liten prøve og hva som vil avkrefte den. Ved en ny kropp beskriver du først særtrekket spilleren skal kjenne igjen.
2. **Endre én ting om gangen.** Lås kamera, lys, bakke, målestokk og tidspunkt. Skjul én del om gangen før du endrer kroppen. Går haken i ett med skulderen, prøv å flytte hodet fram og å senke skulderpynten hver for seg. Mål hodeandelen på nytt før du vurderer å forstørre hodet. Sammenlign også en eventuell kombinasjon med originalen.
3. **Se hva som faktisk hjelper.** Sammenlign omriss i 65 px, grå kropp uten og med deler, maling og spilllys i den rekkefølgen. Test både lik bildebredde og fast målestokk. Ved et visuelt valg får en uavhengig kontrollør blandede bilder uten din favoritt eller versjonsnavn. Vis den svakeste vinkelen. Behold forrige versjon ved uavklart gevinst.
4. **Kontroller leveransen og før erfaringen videre.** Gjenta de berørte prøvene på nøyaktig den eksporten som skal leveres. Vis før og etter på mobil, med navn og tydelige markeringer som kan forstås i gråtoner. Oppgi det som gjenstår. Avslutt med [oppdatering og gjenfinning](#slik-oppdateres-praksisen).

**Nytt i 1.1.** Avklar formen i én figur før de fire visningene. Tegn om en feil silhuett før småreparasjoner. Prøv avbrutte bevegelser og synlige festekanter. Vis at en kontroll oppdager en kjent feil, og bygg parallelt i adskilte mapper. Se [prøven på Wyvern](WYVERN_AUDIT.md).

**Verktøy.** Sjekk [kilderegisteret](../knowledge/sources.json) og [hva som er prøvd](../knowledge/capabilities.json). Bruk prosjektets låste versjoner. Blender med `bpy` gir repeterbare bilder og formprøver. Bruk lokal Khronos glTF-Validator for format, Three.js for faktisk visning og Playwright for betjening i nettleser. Skill mellom nettleserprøve og fysisk telefon. Les Blender- og Three.js-eksemplene i registeret som faglige råd. Bruk avgrensede tester og uavhengig kontroll fra Superpowers. Hvis Context7 er godkjent og tilgjengelig, spør bare om offentlige API-er for riktig versjon. Behold private filer lokalt. Nye verktøy krever egen vurdering og fullmakt.

## Hvem kan gå videre?

| Situasjon | Handling |
| --- | --- |
| Samme ressurs under utprøving | Behold originalen. Arbeid på en ny revisjon, sammenlign og få en uavhengig vurdering. Før resultatet som AI-vurdering. |
| En modell, referanse, tekstur eller del skal bli grunnlag for en annen ressurs | Kontroller gyldig **eiersvar** i Asset Pipeline for nøyaktig versjon og filinnhold. Ved manglende svar, endret fil eller tilbaketrekking venter akkurat den avhengigheten. En delt referanse, kommentar, grønn test eller AI-vurdering kan ikke åpne den. |
| En jobb bruker eksterne kreditter | Vis hva som skal bestilles, innstillinger, antall, pris per jobb og samlet pris. Kontroller at eieren har sagt ja til akkurat dette før bestilling. Endret omfang eller ny betalt variant krever dekning i fullmakten. |
| Samme problem har feilet tre ganger | Behold siste brukbare versjon. Før antall forsøk, årsak, bevis og hva en ny metode må endre i NOW. Fortsett med uavhengig arbeid. |

## Fra stilark til spillbar familie

### 1. Tegn familien sammen

Velg arkitektur, alderstrekk og det som skal kjennes igjen gjennom livet. Start med silhuett, deretter ansikt, utskiftbare deler og overflate. Vis Baby, Young og Adult med samme grunnlinje, lys og blikkretning. Bruk Classic Evolution som aldersreferanse for hver familie som vokser. Baby har stort hode, kort hals og rund buk. Ung strekker seg, får lettere bryst og prøver en ny bevegelse. Voksen bærer vekten stødig. Oversett dette til familiens egen anatomi. Sammenlign også i lik høyde, slik at proporsjonene må vise alderen. Gi hvert stadium en egen holdning. Ta vare på voksen som sammenligningsgrunnlag.

Vis også like brede, svarte silhuetter ved 65 piksler i blandet rekkefølge. Be en annen agent finne alderen og forklare hva den så. Varier rekkefølgen mellom kontrollører og noter svaret før fargene vises. Prøv også utstrakte profiler i samme bredde for å skille kropp fra positur. Ved tvil endres kroppen eller posituren før mer detaljering. Prøv senere å sortere to familier uten navn, farge, effekter og pynt. Se alle babyene sammen og deretter alle ungdragene. Hvis to familier får samme uttrykk, gi den ene et særtrekk tidligere. Eksempelvis kan en ung Titan bære et bladskjold på korte bein mens Classic traver på lange bein.

### 2. Gjør uttrykket byggbart

**Målebilder og vurderingsbilder har ulike oppgaver.** Lag rett front, venstre profil, rett bak og høyre profil i 90° trinn rundt samme figur. Lås ortografisk kamera, høyde og fotlinje. Kontroller faktisk vinkel og hva mottakeren mener med venstre og høyre. En fil kalt «side» kan vise ryggen skrått. Sammenlign snute til halespiss i profil og bredde, hæler og symmetri forfra og bakfra. Bruk skråbilder i tillegg for dybde, blikk, overlapp og spillkamera.

Finn først forholdet mellom hode, kjeve, hals og bryst i én arbeidsfigur. Se den i profil og spillvinkel før du binder formen til fire bilder. Gjem løse deler og sjekk om uttrykket holder. Endres flere ting samtidig, oppgi hva som fortsatt er en antakelse.

Har du en god 3D-kilde, lag referansene fra én justerbar kopi. Rett felles feil i den og lag hele settet på nytt. Ved sammenligning av to bildesett, vurder råmodell mot råmodell før reparasjon, deretter ferdig resultat mot ferdig resultat. Logg andre endringer i form, innstillinger og etterarbeid. Én generering kan ikke isolere effekten av kameravinkelen.

Etter avklart retning lager vi fire samsvarende bilder **per ny kropp**. Forfra, venstre, bakfra og høyre. Samme målestokk, nøytral positur, parallell projeksjon og jevnt lys. Skill beina, strekk ut halen og gi luft mellom nakke, horn og halvåpne vinger. Vis munnlinje og øyne. En lett åpnet munn må prøves før den blir fast praksis.

Tegn utskiftbare deler for seg med festet synlig. Vis også den bare halespissen uten flamme. Kontroller antall tær, vingefeste, farger og landemerker på tvers av vinklene. Se etter hæler bakfra, sjekk hvilke forbein som skal synes mellom bakbeina og sammenlign halens høyde med profilene. Match fotlinje og høyde uten å strekke bildet. Lagre fire kontrollerte filer samlet som én versjon per alder i Asset Pipeline. La en uavhengig kontrollør sammenligne mot originalarket i samme vinkel. Et familieportrett har bare én synsvinkel og kan ikke sendes direkte som fire referanser.

### 3. Velg råmodell

**Tripo er utgangspunktet for alle nye 3D-modeller.** Dette er [eierens beslutning](DECISIONS.md) fra 29. desember, felles for Claude og ChatGPT.

- **Ny modell.** Mangler Tripo-tilgang, venter genereringen. Forbered bilder og kontroller. Verifiser et gjeldende eiersvar i Asset Pipeline for eksakt versjon og innhold før referanser brukes. For hvert betalt steg kreves et eget ja til omfang, pris og øvre grense. Ved uklar status, hent den opprinnelige jobben før noe prøves igjen.
- **Eksisterende Tripo-original.** Bevar kilden og spor opphavet. Arbeid på kopi i Blender og kode for reparasjon, tilpasning, rigg, animasjon, optimalisering og kontroll. Sjekk eiersvar før avledning til en annen ressurs.
- **Teknisk prøve.** Bruk testdata eller en isolert kopi til å prøve ledd, verktøy og ytelse. En prøve kan ikke bli ny grunnmodell eller gi godkjenning til en annen versjon.

**Bruk den tilkoblede Tripo-kontoen først.** Start med Tripo Studio MCP når koblingen er tilgjengelig for den som utfører oppgaven. En utlogget Safari-fane er ingen tilgangstest. Be bare om innlogging når den konkrete handlingen krever det. En annen konto, en utviklernøkkel eller et abonnement er ingen erstatning for avtalt konto og pris.

1. Les eiersvaret og sammenlign versjons-ID, innholdsavtrykk og kontrollsummer med bildene som skal sendes. Sjekk den private bestillingsloggen og relevante eksisterende jobber før en ny bestilling. Ingen aktive jobber alene beviser ikke at en tidligere bestilling mangler.
2. Legg sammen modell, tekstur og eventuelle tillegg. Skill prisanslag, bekreftet pris og målt trekk. Hvis koblingen mangler en pris, bruk gjeldende prisvisning eller en konkret prisbekreftelse fra eieren. Ikke krev samme bekreftelse to ganger. Vent dersom grensen er uklar eller totalen kan overskride den.
3. Lagre én stabil bestillingsnøkkel privat før innsending. Kontroller format, byte og vinkel for hvert bilde. Koble front, venstre, bak og høyre til hvert sitt navngitte felt i `tripo_multiview_to_model`. Send én gang. Lagre jobb-ID og valgte innstillinger privat. Ved avbrudd hentes samme jobb med ID eller `tripo_get_model_task_by_idempotency_key`. Uavklart svar gir ingen ny bestilling.
4. Hent modell-ID ved fullført jobb. Sjekk eksportvilkår og bevar originalen privat. Bruk eksisterende eksport-ID for å fornye en utløpt lenke. En ferdig jobb, en nedlastet fil og en kontrollert modell er tre forskjellige milepæler. Ved nedlastingsfeil brukes prosjektets private levering. Ikke publiser midlertidige adresser.

**Hent en privat Tripo-levering i tilkoblet Studio først.** Hvis filen allerede er synkronisert, bruk den. Ved avslag på tilgang, stopp. Bare når privat henting er autorisert og ingen andre henter filen, kan du prøve en tom, isolert Studio-økt uten synk. Bruk «Hent inn kopi» med en privat sikkerhetskopi som kun inneholder den uendrede leveringsposten, uten valg eller eiersvar. Velg Pipeline → Bibliotek ↓ → Hent, deretter «Last ned sikkerhetskopi». Hold begge kopiene private.

Den lokale prøven får egne ID-er. Ikke synkroniser prøven. Kontroller byteantall og SHA-256 mot den ordinære leveransen. Ved avvik, stopp og avklar kilden. Bruk den synkroniserte versjonen og eiersvaret for akkurat dette innholdet.

Serpent trenger separate nye Tripo-originaler for Baby, Young og Adult. Sjøkrone og Coilback brukes bare til sammenligning. De skal ikke brukes som kilder eller mobiltestes på nytt. Begynn med én Adult etter begge svarene. Bruk utstrakt kropp med fri hale og åpen halsbue. Sjekk høyden på halespissen i bakbildet mot begge profiler. Kveilen hører til i visning og bevegelse.

For Classic er utgangspunktet **Smart Mesh, Game Mode og 4K arbeidsoriginal**, slik 2.3 ble laget. Prøv firkanter der det letter redigering. Sjekk hvilke valg som faktisk kan kombineres og hva eksporten inneholder. Arkiver versjon, kilde, innstillinger, bruksvilkår og pristilsagn privat. Bruk egen rigg. Hent om mulig FBX med innebygde teksturer for kontroll i Blender. Lag separat GLB til viseren.

Sammenlign med beste tidligere kandidat i samme lys, vinkel og høyde. Vis også uten tekstur. Behold en god kropp med lokale feil som kan repareres. Hvis hodet, proporsjonene eller leddplasseringen er grunnleggende feil, gå tilbake til referansene før mer riggarbeid.

### 4. Reparer i Blender

**Er omrisset riktig?** En tett og hel modell kan fortsatt ha feil form. Følg kanten fra feste til spiss mot skissen. Prøv lokal reparasjon ved en defekt i riktig form. Hvis en fold fortsatt gir feil omriss eller antall spisser, tegn delen om på en kopi og sammenlign i grått før mer arbeid på malingen.

Kontroller først grensevolum, midtlinje og hvor nettet beholder detaljer ved forenkling. Etter flytting av hodet må soner for iris, lepper og tenner følge med. Sjekk feste mot den endelige huden, særlig der en del er fjernet. Bevar silhuetten ved å forenkle skjulte flater først. Gjenbruk målemetoden, og mål landemerker, segmenter og fester på nytt for hver kilde.

Tell firkanter og trekanter i kildefilen før triangulering. Sjekk løse flater, sømmer og normalsretning. Mål åpningene og se på **begge** vingedukene fra siden. Glatt bulker lokalt. Bevar blikk, munnviker, kroppens volum og overgangen til potene. Se på nøyaktig hvilke trekanter som krysser hverandre under bøying. Like mange kryss kan skjule en ny feil.

### 5. Bevar malingen

Sjekk oppløsningen på det innbakte bildet. Behold arbeidsoriginalen. Sammenlign 2K og 1K mot kilden i identiske portretter og faktisk spillstørrelse. Se spesielt på iris, tenner og vingespiler. Prøv fargemasker som lar buk, øyne, klør og horn beholde egne farger. Mål filstørrelse, minne, tegnekall og bildefrekvens på fysisk telefon med flere drager. [Budsjettene](ASSET_STANDARD.md) er foreløpige.

### 6. Tilpass skjelett og ansikt

Gjenbruk leddnavn og funksjoner innen [riggfamilien](DRAGON_FACTORY.md). Hver alderskropp får egne mål, vekter og festepunkter. Kontroller høyre og venstre side, retning, bein inne i kroppen og potene på bakken. Test munnlinje, kjeveledd, munnhule og tenner sammen med nakken. Se bryn, pupill, blunk og smil forfra og skrått. Kalibrer øynene på nytt etter eksport.

Ved lokal vektendring, sammenlign samme bevegelse på de berørte kantene før og etter. Mål øyelokk og kropp separat. Kontroller både hud og bakke langs retningen et feste skal bygge ut. En fri prøvestråle sier bare noe om én retning. Prøv hele delen i bevegelse før den telles.

For en ny alderskropp, følg [oppskriften med målepunkter og kontroller](CLASSIC_EVOLUTION.md#oppskrift-for-neste-drage). Avklar om munnen har et hulrom, om brynene er egne flater og hvor tekstursømmene krysser iris før valg av metode. Logg hvile, full åpning og treff som egne målepunkter. Spol ansiktet begge veier i det ferdige verktøyet. Mål kroppslengden mot målet for alderen.

### 7. Se dragen i bevegelse

Prøv hvile, gange, bitt og relevante vingeslag før ekstra klipp. Bruk beinlengde, tyngde, tempo og blikk som egne justeringer. Kortere bein krever mindre senking før sats og landing. Kontroller [flyovergangene](ANIMATIONS.md) og [uttrykkslagene](ANIMATION_LAYERS.md) i sakte og vanlig fart, ved avbrudd og ved spoling bakover. Inspiser også mellom nøkkelbildene.

Avbryt bittet mens munnen er helt åpen. Sammenlign siste bilde før byttet, første bilde etter og resten av overgangen med et uavbrutt bitt i samme tempo. Følg kjeve, munnens innside, bryst og støttende føtter sammen. Prøv begge retninger, ny start og lagene av og på. Avbryt på nytt midt i overgangen og sjekk at pause og blunk beholder stillingen. Ved sammenligning av to filer skal begge bruke samme avspiller. Prøv en endring i avspilleren på samme fil. Prøv en kort stopp etterfulgt av ny gange ved flere tidssteg, også halv fart. Følg en plantet pote til den står i neste steg og kontroller at hvert bein går tilbake til sin egen bevegelse. Ved vending, avbryt både før første steg og mens kroppen er vridd. Ved et nytt avbrudd må en delvis utført fotbevegelse telles bare én gang. Se [Rav](DRAKE_ADULT.md).

Følg [flyoppskriften](CLASSIC_EVOLUTION.md#flyoppskrift-for-neste-drage) per kropp. Mål begge vingeduker, huden mellom festene og hver pote ved sats og landing. Del styring og klippgrenser. Dokumenter egne vingebaner og tempo per alder. Gjenta målinger og visuell vurdering på den endelige filen.

Ved [kamp](COMBAT_MOTION.md) skilles kraft, mottatt skade og nederlag. Kontroller begge lag samtidig i 2,5D. Trefflys, livstap og rekyl må treffe samme bilde. Ved vanlig nederlag blir kroppen og skyggen liggende. Større kamerabevegelser er forbeholdt bosser.

### 8. Prøv Species Creator

Slå opp mottakerens arkitektur og alder i [delguiden](PART_FITTING.md) før du lager eller låner en del. Behold én form-ID ved tilpasning. Mål festet på nytt for hver alder og sjekk hele bøyen fram til spissen. Oppdater rådene etter prøven. Behold konkrete modellmål privat.

Se hele bunnkanten på begge sider ved korteste og lengste valg. Når flaten i bunnen krysser huden, se etter direkte innsyn fra flere vinkler. Mål spiss og bakkeklaring igjen ved endring. For et skjult blikk, sammenlign samme stilling med og uten del, i profil, forfra og ved 45°. Skill blokkert målepunkt fra tildekket øye og fra fysisk kollisjon.

Prøv alle delpar i nabosoner og de vanskeligste kombinasjonene samtidig. Sjekk kinn mot skulder ved åpen munn og skulder mot rygg. Skill tilsiktet feste i huden fra synlig gjennomslag. Prøv A → B → A og samme sluttvalg i motsatt rekkefølge. Sammenlign faktiske synlige deler, fester og farger. Mål tyngste gyldige kombinasjon med utstyr. [Classic-prøven](ARCHITECTURE_START.md#motprøve-på-voksen-classic) viste hvorfor faste antrekk alene gir for lite dekning.

Én art har én oppskrift. Arkitektur og alder bestemmer passform. Prøv horn, rygg, vinger og hale med korte, normale og lange varianter. Test krumning og tykkelse, med og uten ring. Sjekk øyne og vingerot i ytterstillingene. Test en bar hale, aktiv effekt og slukking. [Delplanen](SPECIES_CREATOR.md) beskriver videre arbeid. En god prøve på Classic beviser bare Classic.

Ved en levende haledel følger du [kontrollen av feste og flamme](CLASSIC_EVOLUTION.md#halefeste-for-neste-drage). Mål både festepunktet og den lengste delen som stikker inn i kroppen ved maksimal størrelse. Test effekten i bevegelse, uten effekt, ved lite liv og ved nederlag. Kontroller at originalen kan vises igjen.

### 9. Kontroller den leverte filen

**Prøv selve kontrollen.** Tell forventede flater, par og stillinger. Manglende prøver skal gi en tydelig feil. Kjør en kjent feilfri situasjon, flytt så en del løs eller inn i en annen på en kopi og krev utslag på riktig sted. Fjern feilen og gjenta. En tom liste over treff er bare nyttig når kontrollen faktisk ser det som skal prøves.

**Gjenta bygg som kan påvirke hverandre.** Lås kilder, verktøy, innstillinger og eventuell startverdi for tilfeldighet. Gi hver jobb en egen tom arbeidsmappe, også til mellomfiler. Kjør to samtidig. Sammenlign filliste og SHA-256 per leveranse. Undersøk avvik i tid og metadata separat fra form, maling og bevegelse. Oppgi om prøven dekker modellbygging, eksport eller bare pakking.

Kjør `npm run check`. Åpne alle leverte GLB-filer på nytt, også lette utgaver. Kontroller format, akser, bakkenivå, mål, lukkede skall og normaler. Ved kontroll av sømmer kan du sveise sammenfallende posisjoner per del i en kontrollkopi med oppgitt toleranse. Bevar UV-sømmene i originalen. Kontroller også målerapporten dersom eksportskriptet kan fullføre med feil.

| Kontroll | Hva må kunne etterprøves? |
| --- | --- |
| Ansikt og deler | Begge profiler, front og spillvinkel. Se lukket, halvåpen og åpen munn i begge retninger. Sjekk tenner, leppe, pupiller, strekk og vrengte flater også mellom ytterstillingene. |
| Dekning | Før en oversikt over varianter, detaljnivåer og tilstander. Prøv bytter av nivå og farge. Skill funksjoner i viseren fra formnøkler og klipp i sluttfilen. |
| Rigg | Kjør `npm run assets -- <privat mappe>` på riggede filer med rapport og åpne eksporten i Playground. For en statisk prøve oppgis riggkontrollen som gjenstående. Den kreves før registrering som rigget. |
| Ytelse | Tell trekanter, filstørrelse, tekstur og faktiske tegnekall. Mål deleviser og sammensatt eksport separat. Oppgi skygger og testmiljø. Bruk [foreløpige budsjetter](ASSET_STANDARD.md#foreløpige-grenser). |
| Gjentakelse | Ved endret byggeoppskrift, bygg fra tom mappe med egne midlertidige filer. Sammenlign mål og utseende. Identifiser hver vurdert fil med eget fingeravtrykk. |

Sammenlign forrige versjon ved samme tidspunkt. Be en annen agent undersøke stil, teknikk og bevegelse på nøyaktig den leverte revisjonen. Ny endring gir ny kontroll. Oppgi hva som faktisk ble undersøkt og hva som gjenstår.

Før en ny mobilprøve, kontroller eksisterende telefonrapport mot gjeldende filavtrykk, versjon og klipp. Et bestått resultat sier bare noe om målt ytelse for den versjonen. Prøv flokk og varme separat.

Arkiver kilder, bilder, GLB og rapport privat etter [Smart Sync](SMART_SYNC.md). Følg [filstandarden](ASSET_STANDARD.md) og registrer vurdering med versjon og SHA-256. En konsepttegning har ingen GLB, rigg eller mobilmåling. Avslutt trinnet med en bildesammenligning og åpne spørsmål.

## Slik oppdateres praksisen

**Begge assistentene gjør dette i hver modelleringsøkt.** Let etter nye funn ved hvert forsøk. Før også mislykkede grep som neste økt bør unngå. Ved gjentakelse av et kjent funn, oppdater eksisterende bevis hvis det tilfører noe. Bevar relevante moteksempler og tidligere avgrensninger. Ved ingen nye funn holder det å si hva som ble kontrollert i overleveringen.

Bruk én stabil `id` per erfaring, dato, `kind` (`worked`, `failed` eller `trap`), `words` med vanlige norske og engelske søkeord, et kort råd i `lesson` og etterprøvbar sammenligning med begrensninger i `evidence`. Beskriv observasjon, endring og resultat. Hold originaler, detaljerte bevis, private oppdrag og eiersvar privat. Behold et enkeltfunn som en avgrenset observasjon til det finnes grunnlag for en felles regel.

Ved ny erfaring fører den ansvarlige agenten dato, konkret observasjon, bevis og avgrensning i [erfaringsloggen](../knowledge/lessons.json). Velg søkeord for oppgaven. Sett `lives` til `dragon-references` for utforming og `dragon-rigging` for rigg og bevegelse. Bruk en dokumentsti når erfaringen hører til én konkret prøve. Kjør `npm run skills -- --write` i `production` og kontroller [den oppdaterte oversikten](DRAGON_PRODUCTION_LESSONS.md). `npm run check` varsler om utdaterte oppføringer. Begge assistentene får relevante erfaringer i senere oppgaver.

Endrer funnet metoden, rett også det aktuelle trinnet og legg til en test som ville oppdaget feilen. Før beslutninger med opphav, oppdater NOW og be om ny kontroll i samme endring. En enkelt observasjon har avgrenset gyldighet. Bare eieren kan endre spillvisjon, kostnadsfullmakt og egne svar.

Prøv til slutt `npm run brief -- "kort søk med ord fra oppdraget"` på nytt. Bekreft at neste økt får riktig trinn og relevant erfaring. Hvis funnet mangler, juster søkeord eller plassering og gjenta kontrollene. Kontroller fersk hovedgren før sammenslåing slik at parallelle erfaringer bevares.

**Overlevering per forsøk** · Oppgave og versjon · original og sammenligning · observert feil · endring · måleresultat og visuell vurdering · kontrollør · ny erfaring eller ingen nye funn · gjenstående risiko · neste handling.
