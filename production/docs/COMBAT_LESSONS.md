# Det kamp har lært oss

Kamp bygges på nytt i fase 4, rundt drager som finnes. Dette er ikke et design.

## Ta med

| Lærdom | Merke | Kilde |
| --- | --- | --- |
| Samme regelmotor lager både forhåndsvisningen og resultatet, så det spilleren ser, stemmer alltid. | Sett | `docs/lab/arena/rules.mjs` |
| Motstanderens neste trekk er varslet. Det gjør turen til et valg og ikke en gjetning. | Sett | samme |
| Klienten sender bare valgene. Mottakeren spiller dem om igjen. 2314 av 2314 vunne Daily-kamper ga samme poeng begge steder. | Sett | kjørt i gjennomgangen |
| Reglene bruker verken klokke eller tilfeldighet uten at det kommer inn utenfra. | Sett | samme og `src/adventure/combat.mjs` |
| Skade og bevegelse treffer på samme bilde, ved 57 % av angrepet. | Sett | `src/lab/arena/motion.ts` |
| Tap koster ingenting. Tre mål per kamp kan tas hver for seg. | Sett | `src/adventure/progress.mjs` |
| Resultatet kan leses uten lyd og med lite bevegelse. | Sett | `design/ART-DIRECTION.md` |

## Ikke gjenta

- **Sett:** Det finnes fem ulike kampløsere. Tre av dem har egne kopier av tallene.
- **Sett:** Antall elementer spriker: 4 i kampanjen, 6 i Arena og 10 i Adventure og artsboka.
- **Sett:** Serverens vennekamp kjenner 24 av 50 arter. Et lag med for eksempel Voltclaw blir avvist. Det gjelder koden i repoet. Det som er publisert, er ikke sjekket.
- **Sett:** Combat Lab bytter ut tekst i spillets kode når den bygges, og stopper når koden endres. En motor som tar innstillinger, trenger ikke dette.
- **Antatt:** Arena er for lett. En enkel simulert spiller vant alle 120 kampene. Simuleringer sier ikke om det er gøy.

## Krav til neste kampmotor

1. Én motor, brukt av spillet, serveren og laboratoriet.
2. Ligger i `production/src/core`. Får frø og tid utenfra. Tegner ingenting.
3. Angrep kommer fra det kroppen kan gjøre. Et bitt finnes fordi dragen har en `bite`-bevegelse og et munnfeste.
4. Arter og angrep er data. Motoren nevner ingen art.
5. Prototypens regeltester for Arena er en ferdig spesifikasjon å måle mot.

## Åpent

- Hvor mange elementer?
- Hvor stor forskjell i styrke er greit mellom sjeldenheter utenfor PvP?
- Hva likte og mislikte eieren i kampene? Det står ikke skrevet noe sted.
