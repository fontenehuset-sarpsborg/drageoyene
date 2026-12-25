# Dragon Isles · beslutningslogg

Denne loggen forklarer valg det er lett å miste mellom arbeidsøkter. Legg inn dato, begrunnelse og konsekvens når et valg endrer retning. Ved endring, vis til beslutningen som erstattes.

## 20. desember 2026 · Hva målet på 300 betyr

Vi teller én tilgjengelig form per art og livsstadium i Starfall Nursery. Baby, ungdrage og voksen teller separat. En ny anatomi på en eksisterende art øker variasjonen, mens antallet tilgjengelige former forblir det samme. Det gir et sammenlignbart mål fra versjon til versjon. Se [tallgrunnlaget](PROJECT-STATUS.md).

## 20. desember 2026 · To beslektede arter som første prøve

Embertail beholder Classic-kroppen og er visuell referanse. Ribbonbolt får Serpent, og avkommet Galehook får Wyvern. Begge artene har Storm og Fire. Dermed kan vi bedømme om to nært beslektede arter er lette å kjenne igjen på silhuett og bevegelse. Ti kroppstyper er et forslag for planlegging. Senere familier velges etter spilltester.

## 20. desember 2026 · Stabil identitet ved bytte av kropp

Arts-ID-en bestemmer utseendet. Vi beholder `ribbon` og `hook` samt sidenummer, oppskrift, sjeldenhet og kampverdier. [Slektstreet](docs/pairings.mjs) rekonstruerer avkom fra foreldrepar ved innlasting. En oppskriftsendring kan derfor gjøre senere fødsler ugyldige. Slike endringer trenger en egen migreringstest. Nye anatomier kan innføres uten å skrive om lagringen.

## 20. desember 2026 · Livsstadium avhenger av visning

I redet bruker vi individets alder. Adventure viser alltid voksen kampform slik at kroppsstørrelse, treffpunkt og lagoppstilling er forutsigbare. Dragon Book kan vise stadier for inspeksjon uten å endre spillerens alder, lag eller funn. Se [stilarket](design/ART-DIRECTION.md).

## 20. desember 2026 · Bevar grensene mellom spillmodusene

Starfall Nursery bruker stell og vekst over tid. Tidehaven har egne tidsregler for parring og klekking. Laboratoriet kan klekke søsken, og en øvelse i laboratoriet gir ingen nye arter i Adventure. Sky League beholder sitt eget utvalg. Frostspire har egen lagring inntil en egen oppgave har avklart overføring av rekorder.

## 20. desember 2026 · Én modell per art på tvers av visninger

[Kroppstypen](src/lab/bloodline/anatomy.ts) velges fra arts-ID-en. [Modellbyggeren](src/lab/bloodline/dragon.ts) skiller mellom alder og detaljnivå. En forenklet kampmodell er fortsatt voksen. GLB-eksporten av voksenformen tar med kroppstypen som metadata.

I 11.1 byttet byggeskriptet for Adventure ut en tekststreng for å øke grensen for bevegelige deler fra 32 til 36. Nå bruker Adventure og Sky League samme [grense på 36 deler](src/lab/arena/actors.ts). [Modelltesten](qa/foundation.test.mjs) kontrollerer at alle artene passer.

## 24. desember 2026 · Hovedspillet fryses, og funksjoner prøves i laboratorier

Eieren vil perfeksjonere kjernemekanikkene før de bygges inn. Development Center blir hovedstedet for utvikling, eksperimenter og testing. Hovedspillet får bare kritiske rettelser, og bare etter et ja fra eieren. Rekkefølgen i veikartet settes på vent. Se [Functions Lab](design/FUNCTIONS-LAB.md).

## 24. desember 2026 · Combat Lab bruker spillets motor uten å endre den

Vi vurderte en kopi av kampreglene og en omskriving av `rules.mjs` med parametere. En kopi ville glidd fra spillet, og en omskriving ville endret hovedspillet mens det er fryst. I stedet bytter byggingen ut bestemte uttrykk. Den stopper hvis et uttrykk er flyttet, og en test krever samme resultat som spillet tur for tur. Når eieren åpner hovedspillet igjen, bør sømmene bli vanlige parametere i motoren.

## 24. desember 2026 · Mekanikk og utseende versjoneres hver for seg

En versjon har ett øyeblikksbilde av reglene og ett av utseendet. De kan kombineres fritt. En lagret versjon endres aldri, så en godkjenning gjelder akkurat det eieren prøvde.

## 24. desember 2026 · Privat arbeidsområde i GitHub

Referanser og vurderinger må kunne deles mellom enheter, Claude og ChatGPT uten å bli offentlige. Et privat GitHub-repo krever ingen ny tjeneste, gir historikk og kan leses av begge. Spillets database ble valgt bort fordi den er en del av hovedspillet. Filene lagres under sitt eget fingeravtrykk, så samme bilde aldri lagres to ganger. Ulempen er at eieren må lage en nøkkel per enhet, og at hver fil må være under 40 MB.

## 24. desember 2026 · Designsystemet leser fra spillet, ikke omvendt

Portalen bruker emalje, messing, gull og typografi fra spillets egne stilark. Verdiene ligger i en egen fil som spillet ikke leser. Dermed kan designsystemet utvikles uten at spillet endrer seg.

## 24. desember 2026 · Eierens godkjenning er en signatur

Regler i en tekstfil hindrer ikke en AI med skrivetilgang i å skrive «godkjent». Derfor teller bare en signatur laget med eierens passkey. Den hemmelige delen finnes bare på eierens telefon. Et passord eller en kode ble valgt bort, fordi en AI som får se den, kan bruke den. Erstatter den usignerte godkjenningen fra tidligere samme dag. Se [Godkjenninger](design/APPROVALS.md).

## 24. desember 2026 · Hovedspillet låses for hver enkelt endring

En godkjent versjon sier at eieren liker den. Det sier ikke at koden som bygger den inn er riktig. Derfor signerer eieren også for den ferdige endringen, og signaturen gjelder bare nøyaktig det innholdet. GitHub kontrollerer den med koden fra `main`.

## 24. desember 2026 · Privat GitHub-repo beholdes framfor Supabase

Alternativene ble vurdert på nytt. Repoet gir historikk, er atskilt fra spillerne og kan leses av både Claude og ChatGPT. Lageret trenger ikke avgjøre hvem som er eier, fordi signaturen gjør det. GitHub-nøkkelen lagres ikke lenger lesbart i nettleseren. Se [vurderingen](design/STORAGE.md).

## 24. desember 2026 · Ett maskinlesbart grunnlag for begge AI-ene

Claude og ChatGPT leste 60 til 70 KB før de kunne begynne. Nå bygges små filer i `docs/development-center/ai/` av prosjektets egne kilder. Tekst fra eieren ligger alltid merket for seg, så et notat ikke kan bli tatt for en regel.

## 25. desember 2026 · En modellfil er en vanlig versjon

Modeller kunne fått sitt eget lager og sin egen status. I stedet er hver fil en `version` med `lab: "assets"`, og modellen den hører til er en `asset`. Da virker signatur, deling, sikkerhetskopi og konflikter fra Studio 4.0 uten endring. Statusen regnes ut fra kontroll og signatur, og lagres ikke, så den ikke kan skrives feil. Se [Asset Pipeline](design/ASSET-PIPELINE.md).

## 25. desember 2026 · Feil er bare ødelagte filer

En modell over målet for trekanter er ikke ødelagt. Derfor gir grensene en anbefaling, og bare manglende eller ugyldige data gir Failed. Grensene bygger på spillets egne modeller, men er ikke prøvd på telefon, så eieren kan endre dem.

## 25. desember 2026 · Ett bilde for to modeller

Sammenligningen tegner begge modellene i samme 3D-flate. To flater ville brukt mer minne på telefon og krevd synkronisering av kamera, lys og tid.

## 25. desember 2026 · Logg i stedet for signering

Eieren ønsket en lettere arbeidsflyt. Signering med Face ID, eiernøkkelen, siden Endringer og låsen på GitHub er derfor fjernet. Godkjenning er ett trykk i portalen, og **Mer → Logg** viser alt som er gjort. Dette erstatter de to beslutningene om signering fra 24. desember. Ulempen er at ingen teknisk sperre lenger hindrer en AI med skrivetilgang i å endre spillet eller skrive et valg. Hovedspillet er fortsatt fryst til eieren sier noe annet. Se [Godkjenning og logg](design/APPROVALS.md).

## 25. desember 2026 · Ett element om gangen

Eieren arbeider med utseende og følelse på enkeltdeler, og kobler dem sammen senere. Nye konsepter vurderes ikke mot hele spillet uten at eieren ber om det. Spilltestene kjører derfor bare når filer i spillet endres. Et eget kunnskapsnettverk ble vurdert og valgt bort, fordi portalen allerede har status, beslutninger, logg og kilder. Det som manglet, erfaringer, er lagt til. Se [Nå](NOW.md).
