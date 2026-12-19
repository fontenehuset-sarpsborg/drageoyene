# Havly • visuell håndbok for 2,5D

## Målet
På en skjerm på 844 × 390 skal du kjenne igjen laget før du leser et navn. Ha én klar silhuett, ett karaktertrekk i hodet og ett i halen per art. Sjekk også 390 × 844 og 64 piksler bred miniatyr. En ny farge alene er en variant.

## Tegneregler
- Sett mykt hovedlys fra øvre venstre hjørne. Bruk mørkere lokal farge i konturer, lys kant på oversiden, kalde skygger under kroppen og kontrast i øynene.
- Tegn hele dragen i trekvart profil mot høyre med blikket vendt mot motspilleren. Vinger og hale skal kunne leses hver for seg. Hold ansiktet stort. Unngå tekst og innbakt bakkeskygge. Spillet speiler motstanderen.
- Glørhale har bakoverbøyde horn, glør og varm buk. Sivvinge har finnekam og lang vannhale. Moserygg har gevir, bladkrage og tett kropp. Bruk disse tre som visuelle målestokker.
- Bygg tegnes skrått ovenfra med avrundet sokkel, lesbar åpning og ett tydelig kjennetegn. Unngå små detaljer som må leses for å forstå funksjonen.
- Behold fri sikt mot drager, rede og handlinger i normalvisningen. Vis tomteknapper bare under bygging og flytting.

## Legg til innhold
1. Definer en stabil arts-ID, element, egenskaper, opplåsing og eventuelle foreldre i docs/game.mjs. Sjekk at foreldrene kan låses opp før barnet.
2. Lag originalillustrasjon med gjennomsiktig bakgrunn. Eksporter som WebP med luft langs alle sider. Samle i små grupper. Første gruppe er docs/flock.webp og bygninger ligger i docs/havly.webp.
3. Registrer utsnitt i docs/atlas.mjs i bildepiksler fra øvre venstre hjørne. Verifiser alle kanter mot både mørk og lys bakgrunn. Rekkefølgen i spillbalansen må kunne endres uten å bytte portrett.
4. Kontroller samling, kamp, rede og Havly i begge retninger. Sjekk speiling, skygge, dybde, lesbarhet, tomtemarkører og at en frakoblet spiller får riktige illustrasjoner.
5. Kjør npm test og npm run island. Oppdater versjonen og ressurslisten i docs/sw.js ved publisering.

## Før større artsutvidelser
Dagens klient laster to ark med 12 drager og 9 miljømotiver. Del videre utvidelser i mindre ark som lastes ved behov, med små portretter for drageboken. Mål minne og bildefrekvens på fysisk mobil. Animerte posisjoner og partikler er første trinn. Neste trinn er separate ledd og gjenbrukbare bevegelser per kroppsform. Bevar lagdelte kildefiler for nye figurer.
