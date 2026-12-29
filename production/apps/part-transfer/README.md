# Deltilpasning 1.0

Én [hornform fra Classic](../classic-horns/README.md) kan prøves med egne mål per alder i et annet skjelett. Prøven gjelder Månesigd (`moon`). Det er et ekstra pannepar på Wyvern. Hornene som allerede sitter bak på hodet, blir stående. Ingen andre former åpnes for deling. Det opprettes ingen valg i Creator og ingen ny godkjenning.

1. Kontroller grunnmodell, alder og tilgjengelige fester som beskrevet i [delguiden](../../docs/PART_FITTING.md). Bruk mottakerens hodeledd. Mål på begge sider, i ro og gjennom klippene. Oppbevar målene sammen med den aktuelle private filversjonen.
2. Kall `transferHorn('moon', { origin, angle, depth, height, width })`. Origo er [fram, opp] i midtplanet ved den første knuten i tegningen. Alle lengder er andeler av ståhøyden. Vinkelen er i radianer, positiv mot snuten. Skaler dybde, høyde og bredde hver for seg. Tallgrensene i funksjonen fanger bare feil enheter. God passform må måles.
3. Hver side gir punkter [fram, opp, ut til siden] og trekantnumre som starter på null. Multipliser med kroppens høyde. Fest til hodeleddet. Høyre og venstre side har motsatt rekkefølge rundt hver flate. Bunnpunktet er først, så ringene, så spissen. Behold samme rekkefølge når du legger på [overflater](../part-surfaces/README.md).
4. Mål hele bunnkanten ved korteste innstilling. Test i tillegg vanlig og høy bue. Sjekk mot øyne, kjeve, vinger, vingehender og motsatt horn gjennom bevegelsene. Se etter nye treff over festet. Prøv grå visning forfra og i profil. Bytt tilbake til tidligere deler ved samme tidspunkt.

Kjør `node --test test/part-transfer.test.mjs` fra production for å kontrollere form, speiling og avgrensning. Det er en egen kontroll av bevegelse på private modeller. Ingen påstand om passform på andre drager eller ytelse på telefon.
