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
