# Nå

Oppdatert 26. desember 2026. Høyst 80 linjer. Git har historikken.

## Der vi er

Prototypen er ferdig og fryst. Vi bygger metoden for å lage drager før vi lager mange. Fase 0 er nesten ferdig, og fase 1, 2 og 3 er startet. Ingen fase er godkjent. Se [veikartet](docs/ROADMAP.md).

Classic, Titan og Strider er rigget og kan hvile, gå, bite og slå med vingene. De vises i Playground. Alle tre Classic-versjonene kan blunke i viseren. Ingen av pilotene har ennå ferdig munn eller baby.

## Sist levert

«Fortsett med Game Dev 2.2» finner neste oppgave i en ny økt. Game Dev 2.2 gir [fast fullmakt](docs/AUTOMATION.md). Etter uavhengig kontroll og grønne tester slår ansvarlig agent sammen og fortsetter uten å be om et klikk. Eieren kan overstyre.

- **Classic 2.3** er en egen prøve fra Tripo med Smart Mesh, Game Mode og 4K-tekstur. Den har 11 660 trekanter, tydelige øyne og et lite smil. Begge vingedukene mangler et stykke. Originalen er lagret privat og skal bevares.
- **Classic · Smart Mesh P2** er en egen prøve i Asset Pipeline. Vi sammenlignet de tre modellene i hvile med samme kamera, lys og høyde. Prøven bruker de fire opprinnelige bildene og 2K-tekstur. Vingespilene er tydeligere, men skulderen og baklåret har fortsatt bulker. To kontrollører anbefaler å fortsette med 2.1. Prøven mangler rigg og har fem små åpninger ved frambeina. Se `sculpts/2026-12-26-classic-smart-mesh/` privat.
- **Classic 2.1** er v3 i registeret. Sammenlign med v2 og velg «Uten farger» i Playground for å se formen. Tredje forsøk justerer 8 626 av 9 977 punkter og gjør lys og skygge jevnere. Samme 19 950 trekanter, tekstur, rigg og klipp. Oppskrift og målinger ligger privat i `rigged/2026-12-26-classic-21/`.
- Uavhengig kontroll av v3 fant samme mulige kryss som i v2 på 370 målepunkter. Ingen i hvile. Minste overlapp mellom silhuettene i 54 utsnitt var 98,26 %. Dette er en visuell prøve. Overgangen fra kinn til buk er fortsatt skarp, og brynene er lave forfra.
- **Classic 2.0** er v2. Sammenlign v2 med v1 i Playground og trykk «Ansikt». GLB-en har det originale bildet på 2048 × 2048 med samme skjelett og bevegelser. Begge visere legger til øyne med blikk og blunk, et lite smil og to tenner. Utenfor viserne er øynene som før. Kjeven er fremdeles lukket.
- Privat i `rigged/2026-12-26-classic-2/` ligger oppskriften og en separat arbeidskopi uten rigg. 7 128 firkanter, 5 694 trekanter og samme UV-er. Se [Dragon Factory](docs/DRAGON_FACTORY.md).
- Strider v2 er en privat prøve etter tre forsøk. Det taggete vingefestet ble bedre i samme utsnitt. Åpne kanter 11 → 0. Mulige trekantkryss i hvile 17 → 0 og halvveis i vingeslaget 14 → 4. Kjør `tools/blender/rig.py` med `--collar` og sammenlign de to ferdige GLB-filene med `tools/blender/compare_collar.py`. Målt med Blender 4.3.2 i 20 posisjoner. Ny eksport med prosjektets 5.3.1 gjenstår.
- **Parkert etter 3 av 3 forsøk.** Strider er ikke godkjent i bevegelse. Vingene krysser nakken på toppen av vingeslaget og under bitt. Neste forsøk krever en annen løsning. Juster vingebevegelse og vekter, behold det lukkede festet og sammenlign topposisjon og bitt ved 25 %. Ikke fortsett med flere varianter av samme lapping.
- Classic v1 har felles blunk i begge visere. Kalibrering gjelder kun den kontrollerte filen. Blunket ligger i visningen og er ikke bakt inn i GLB-en. Hengsel og fem punkter ligger i `data/rigs/classic.json`. Prøvene på ekte kjeve ligger privat, uten endring i originalen.

## Neste oppgave

**Undersøk vinger og nakke på Classic 2.1.** Start ved 45 % av vingeslaget, se også på bitt ved 30 %. Juster bevegelse og vekter før flere endringer av selve formen. Sammenlign med v3. Sjekk deretter uttrykket forfra og overgangen under kjeven. Små punkt i øyehviten fra en bestemt sidevinkel gjenstår etter tre forsøk. Ved behov må vi undersøke dybde og kantutjevning før flere endringer i øyeformen. Hold de andre modellene i ro. Ingen nye genereringer.

Når vi tar opp kjeven igjen, behold forsøkene fra den første prøven. To av tre forsøk på hakeformen er brukt. I den første private Blender-prøven (`jaw-probe.py`) virker hengselet mellom 0 og 30 grader. Mørkere flate og jevnere vekter i andre forsøk var ikke nok. Munnhulen er for flat og haken blir for tynn ved stort utslag. Start rundt 15–20 grader. Se [Dragon Factory](docs/DRAGON_FACTORY.md#slik-løser-vi-det-som-mangler) og bruk `dragon-rigging`.

<!-- review classic-adult-base flap 45 -->

1. Gi munnen dybde. Bevar den malte munnlinjen når kjeven er lukket. Vis front og begge sider i samme lys. Kontroller åpne kanter og kryss i eksporten.
2. Først ved vellykket prøve, legg `jaw` inn som egen modul i `families.ts` og koble den til bittet i riggen. Sjekk også blunk på den nye filen.
3. Sammenlign i Playground og få en uavhengig vurdering. Prøv så landemerkene på Titan og Strider. Ingen eksterne kreditter.

## Venter på eieren

Dette er åpne spørsmål som ikke stanser modellarbeidet.

1. «Mål ytelsen» i Playground på egen telefon.
2. Hvilket Tripo-abonnement som gjaldt 25. desember 2026.
3. Svar på de fem spørsmålene i [GAME_VISION](docs/GAME_VISION.md).
4. Navn på arkitekturene, eller ja til forslagene i [DRAGONS_AND_BREEDING](docs/DRAGONS_AND_BREEDING.md).
5. Lisens på repoet, se [gjennomgangen](knowledge/reviews/2026-12-25-foundation-audit.md).
6. Et eget repo `dragon-isles`, hvis fundamentet skal flyttes ut.
7. Hva som skal skje med endring 14, eldre notater om stil og raskere tester. Den kolliderer med nyere arbeid.

## Kjent og uferdig

- Kontoret-testen i Chromium gikk ut på tid to ganger på GitHub da den tok et bilde. Tegningen får nå pauser i testen. Skjer det igjen, er årsaken en annen.
- Bevegelsene er foreløpige. Ingen av modellene er godkjent for spillet.
- `tools/blender/swap.py` er en prøve. Filene den lager, kan ikke inn i manifestet.
- Three.js er på 0.180. Vurder 0.188 etter 11. januar 2027, i en egen endring.
- Private filer: originaler i `files/`, riggede prøver i `rigged/2026-12-25-pilot/` og bilder fra de siste forsøkene i `rigged/2026-12-26-review/`, skulpturer i `sculpts/`, alt i `fontenehuset-sarpsborg/dragon-isles-references`.
- Prototypen har rundt 50 grener. Ingen av dem har nytt modellarbeid.
