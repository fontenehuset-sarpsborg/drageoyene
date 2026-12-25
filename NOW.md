# Nå

Les denne først. Den er kort med vilje. Sist oppdatert 25. desember 2026.

**Vi bygger deler, ikke hele spillet.** Eieren arbeider med utseende og følelse på ett element om gangen i Development Center. Delene kobles sammen senere, når mye er på plass. Hovedspillet er fryst og testes ikke for hver idé.

## Slik avgrenser du et oppdrag

1. Finn ut hvilket element oppdraget gjelder: en drage, et egg, en bygning, et minispill.
2. Ta bare med det som berører elementet. **Et egg skal aldri i kamp, så ikke tenk kamp når oppdraget er et egg.**
3. Ikke vurder et nytt konsept mot resten av spillet med mindre eieren gir den sammenhengen, eller den er helt tydelig. Ser du en viktig konflikt, nevn den i én setning og gå videre.
4. Les bare filene elementet trenger. Ikke les spillkode, kampregler eller gamle notater «for sikkerhets skyld».

| Element | Tenk på | La ligge |
| --- | --- | --- |
| Drage, utseende | Stilen, arkitektur, silhuett, livsstadium | Kampverdier, økonomi |
| Egg | Element, sjeldenhet, klekking, rede, hvilken unge som kommer | Kamp |
| Bygning og ressurs | Stil, størrelse, nivåer, hva den lager | Kamp, avl |
| Kamp | Angrep, element, arkitektur, progresjon | Egg, bygninger |
| Minispill | Én økt, kontroll, følelse, belønning | Kamp og by, om det ikke er temaet |

## Grunnkonseptet

Spilleren samler, avler og steller drager på en øy, og slåss med et lag på tre. Hver art har en tydelig silhuett, et element og en rolle. Tonen er varm og eventyrlig.

## Dette skal lages på nytt

Eieren tar dem ett om gangen. Ingen av dem er spesifisert ennå, så ikke begynn uten et oppdrag.

- Minispill
- Kamp: samme grunnlag som nå, men progresjonsbasert, med angrep etter dragetype og arkitektur
- Ressurser og ressursbygninger, for eksempel tre og metall
- By og venner
- Progresjon

## Akkurat nå

- **Stilen:** Konseptarket er fasit. Se `Style DNA` i portalen og [stiloppskriften](docs/development-center/ai/style.json).
- **Neste modell:** Titan på nytt, fra referansebilder i riktig stil. Den første ble laget av tekst alene og traff ikke.
- **Wyvern v.2:** Eieren liker den, men ikke øynene.

## Arbeidsmåte

- **Test bare det du endret.** Små rettelser: `npm run devcenter:check` og den ene nettlesertesten som dekker siden. GitHub kjører resten.
- Spilltestene kjører bare når filer i spillet endres.
- Skriv det vi lærer om en modell som en erfaring, så neste modell blir bedre.
- Oppdater «Akkurat nå» når noe er ferdig.
