# Nå

Oppdatert 26. desember 2026. Høyst 80 linjer. Git har historikken.

## Der vi er

Prototypen er ferdig og fryst. Vi bygger metoden for å lage drager før vi lager mange. Fase 0 er nesten ferdig, og fase 1, 2 og 3 er startet. Ingen fase er godkjent. Se [veikartet](docs/ROADMAP.md).

Classic, Titan og Strider er rigget og kan hvile, gå, bite og slå med vingene. De vises i Playground. De har ikke munn, blunk eller baby.

## Sist levert

Game Dev 2.1 er slått sammen i endring 20. Game Dev 2.2 innfører eierens fullmakt til selvstendig vurdering og integrasjon. [Portalen](docs/DEVELOPMENT_CENTER.md) åpner på produksjon. Samme drage kan sammenlignes med tidligere utgaver. AI-vedtak og eierens egne svar holdes adskilt. Norske startbeskjeder finner oppgaven under. Se [testnivåene](docs/TESTING.md).

- Prøvd i Chromium med mobilbredde, blant annet Strider og en lokal sammenligningsfil. Testkommentar med versjon, bevegelse og prosent kom fram i en simulert privat mappe.
- Ingen modell er endret eller godkjent. Ekte iPhone og deling med eierens innlogging gjenstår.

## Neste oppgave

**Kontroller vingefestet på Strider.** Åpne Playground i portalen. Velg Strider, vingeslag og halvveis i klippet. Se etter taggete felt mellom vingen og nakken. Test i samme vinkel etter en endring. På den ferdige GLB-filen må du også sjekke åpne kanter og flater som skjærer hverandre. Bruk `dragon-rigging` og vis sammenligningen før godkjenning.

<!-- review strider-adult-base flap 50 -->

Etter den uavhengige vurderingen av Strider er neste modelloppgave munn og blunk på Classic. Ingen kreditter.

1. Legg hengsel og fire til fem punkter langs den malte munnlinjen i `data/rigs/classic.json`. Skjær der i `rig.py`, gi underkjeven beinet `jaw` og lag en mørk munnhule. `jaw` blir en egen modul i `families.ts`. Begrunnelse og krav står i [Dragon Factory](docs/DRAGON_FACTORY.md#slik-løser-vi-det-som-mangler).
2. Lag blunk i skyggeleggingen i `apps/playground/herd.ts`, styrt av ett tall fra 0 til 1.
3. Prøv de samme landemerkene på Titan og Strider.
4. Vis begge i Playground og vurder uavhengig om modellene kan beholdes eller må lages på nytt med åpen munn.

Ferdig når arbeidet er prøvd i Playground og uavhengig vurdert. Etter tre mislykkede forsøk, parker oppgaven og gå videre med neste uavhengige arbeid.

## Venter på eieren

1. «Mål ytelsen» i Playground på egen telefon.
2. Hvilket Tripo-abonnement som gjaldt 25. desember 2026.
3. Svar på de fem spørsmålene i [GAME_VISION](docs/GAME_VISION.md).
4. Navn på arkitekturene, eller ja til forslagene i [DRAGONS_AND_BREEDING](docs/DRAGONS_AND_BREEDING.md).
5. Lisens på repoet, se [gjennomgangen](knowledge/reviews/2026-12-25-foundation-audit.md).
6. Et eget repo `dragon-isles`, hvis fundamentet skal flyttes ut.
7. Hva som skal skje med endring 14, eldre notater om stil og raskere tester. Den kolliderer med nyere arbeid.

## Kjent og uferdig

- Kontoret-testen i Chromium gikk ut på tid to ganger på GitHub da den tok et bilde. Tegningen får nå pauser i testen. Skjer det igjen, er årsaken en annen.
- Bevegelsene er en prøve. Eieren har ikke godkjent dem.
- `tools/blender/swap.py` er en prøve. Filene den lager, kan ikke inn i manifestet.
- Three.js er på 0.180. Vurder 0.188 etter 11. januar 2027, i en egen endring.
- Private filer: originaler i `files/`, riggede prøver i `rigged/2026-12-25-pilot/` og skulpturer i `sculpts/`, alt i `fontenehuset-sarpsborg/dragon-isles-references`.
- Prototypen har rundt 50 grener. Ingen av dem har nytt modellarbeid.
