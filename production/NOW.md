# Nå

Oppdatert 25. desember 2026 av Claude. Høyst 80 linjer. Git har historikken.

## Der vi er

Prototypen er ferdig og fryst. Vi bygger metoden for å lage drager før vi lager mange. Fase 0 er nesten ferdig, og fase 1, 2 og 3 er startet. Ingen fase er godkjent. Se [veikartet](docs/ROADMAP.md).

Classic, Titan og Strider er rigget og kan hvile, gå, bite og slå med vingene. De vises i Playground. De har ikke munn, blunk eller baby.

## Sist levert

Et felles kunnskapssystem for alle AI-er, og feil rettet etter fire undersøkelser. Se [INTELLIGENCE](docs/INTELLIGENCE.md) og [gjennomgangen](knowledge/reviews/2026-12-25-foundation-audit.md).

- **Prøvd:** alle tester, Playground i Chromium, [to AI-er uten forkunnskap](knowledge/reviews/2026-12-25-cold-start.md) som fant fram fra repoet, og [en kritiker](knowledge/reviews/2026-12-25-critic.md) som fant 15 feil. De er rettet.
- **Ikke prøvd:** ekte telefon, Safari, ChatGPT, og ukesjekken på GitHub. Den kan først kjøre når den ligger på hovedgrenen.

## Neste oppgave

**Munn og blunk på Classic.** Ingen kreditter. Bruk ferdigheten `dragon-rigging`.

1. Legg hengsel og fire til fem punkter langs den malte munnlinjen i `data/rigs/classic.json`. Skjær der i `rig.py`, gi underkjeven beinet `jaw` og lag en mørk munnhule. `jaw` blir en egen modul i `families.ts`. Begrunnelse og krav står i [Dragon Factory](docs/DRAGON_FACTORY.md#slik-løser-vi-det-som-mangler).
2. Lag blunk i skyggeleggingen i `apps/playground/herd.ts`, styrt av ett tall fra 0 til 1.
3. Prøv de samme landemerkene på Titan og Strider.
4. Vis eieren begge deler, og anbefal om modellene kan beholdes eller må lages på nytt med åpen munn.

Ferdig når eieren har sett det i Playground og valgt.

## Venter på eieren

1. Ja til å slå sammen endring 17 (fundamentet), og så endring 18 (kunnskapssystemet), som bygger på den. Et ja til den andre er også et ja til to nye ting: en gratis ukesjekk som skriver i en åpen sak på GitHub, og kontrollpakken `gltf-validator`.
2. «Mål ytelsen» i Playground på egen telefon.
3. Hvilket Tripo-abonnement som gjaldt 25. desember 2026.
4. Svar på de fem spørsmålene i [GAME_VISION](docs/GAME_VISION.md).
5. Navn på arkitekturene, eller ja til forslagene i [DRAGONS_AND_BREEDING](docs/DRAGONS_AND_BREEDING.md).
6. Lisens på repoet, se [gjennomgangen](knowledge/reviews/2026-12-25-foundation-audit.md).
7. Et eget repo `dragon-isles`, hvis fundamentet skal flyttes ut.
8. Hva som skal skje med endring 14, eldre notater om stil og raskere tester. Den kolliderer med nyere arbeid.

## Kjent og uferdig

- Kontoret-testen i Chromium gikk ut på tid to ganger på GitHub da den tok et bilde. Tegningen får nå pauser i testen. Skjer det igjen, er årsaken en annen.
- Bevegelsene er en prøve. Eieren har ikke godkjent dem.
- `tools/blender/swap.py` er en prøve. Filene den lager, kan ikke inn i manifestet.
- Three.js er på 0.180. Vurder 0.188 etter 11. januar 2027, i en egen endring.
- Private filer: originaler i `files/`, riggede prøver i `rigged/2026-12-25-pilot/` og skulpturer i `sculpts/`, alt i `fontenehuset-sarpsborg/dragon-isles-references`.
- Prototypen har rundt 50 grener. Ingen av dem har nytt modellarbeid.
