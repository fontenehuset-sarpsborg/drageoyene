# Nå

Oppdatert 30. desember 2026. Høyst 500 ord. Se [historikk](docs/DELIVERIES.md) og siste modellversjoner med `npm run brief`.

## Der vi er

Prototypen er fryst. Vi prøver produksjonsmetoden før skalering. Fase 0 er nesten ferdig, 1–3 pågår. Ingen er godkjent. Se [veikartet](docs/ROADMAP.md). Begge assistentene følger [Dragon Production Standard](docs/DRAGON_PRODUCTION_STANDARD.md).

Classic og Wyvern har tre aldre med elleve bevegelser og deler i Dragon Creator. Serpent, Drake og Sprite har én voksen prøve hver. Titan og Strider er referanser.

## Sist levert

- [GitHub App](docs/STUDIO_GITHUB_APP.md) for automatisk innlogging. Simulert i Chromium. Verifiser registrering, funksjon, reell tilgang og iPhone.

- [Kveldslab](docs/KVELDSLAB.md) samler fire mobiltester under Mer.

- [Sveip](../docs/development-center/#pipeline?sveip) per alder eller for hele kortet. [Modellgalleriet](docs/DEVELOPMENT_CENTER.md#modellgalleri) viser Adult. Vurder forslagene før 3D.

- [Blenderverksted](tools/station/README.md) kjører lokale formprøver. Linux og CPU testet. Prøv START på Windows og sjekk GPU og Codex. Ingen montering eller gjenbruk.

- **Dev Studio, runde 2.** [Venteliste](../docs/development-center/#nytt?venter), svarpanel, stille 22–07, egne svarfiler og synk av Mine drager. [Tester og avgrensning](docs/DEVELOPMENT_CENTER.md#runde-2--30-desember-2026). Fysisk iPhone og ekte push gjenstår. Første private Drive-kopi kontrollert. Privat grenvern krever annet GitHub-abonnement.
- Kjør `npm run brief` med en oppdatert privat kopi. Se [oppdrag og lesekvittering](docs/STUDIO_NOTES.md). Uten lokal kopi, les filene på privat main.
- **Serpent Adult A1 · M11b**, versjon B med elleve klipp. Venter på eierens svar.
- **Drake Rav · Bevegelse 5** med elleve klipp. Se [DRAKE_ADULT](docs/DRAKE_ADULT.md). Venter på eierens svar.
- **Sprite Adult B** med elleve klipp. Venter på eierens svar før deler.

## Neste oppgave

**[Serpent Adult A1 · M11b](../docs/development-center/#pipeline/serpent?age=adult&rev=85a884fdd3846f5d89674c6d07aaa92fa355c10c741b701612681b58ee1ed22f&v=2).** Privat prøve med 11 klipp og eget modellkort under «Test og vurder» (B). Kontroller bitt, kveil og svømming. Et avbrutt bitt kan gi et hopp, og lokket overlapper huden litt. A er råfilen. [Eierens avgrensning](docs/DECISIONS.md#serpent-adult-a1--29-desember-2026) gjelder fremdeles. Ingen godkjenning, deler eller mobilpoeng er overført. Vent med avledninger og spillintegrasjon. Sjøkrone og Coilback er historikk. Ingen bestillinger. Baby og Young viser stilarket og trenger hver sin godkjente referanse, eget pristilsagn og egen Tripo-original.

[Runde 3](docs/DEVELOPMENT_CENTER.md#runde-3--30-desember-2026) etter eierens bestilling. Drager viser ny modellplan. Vurder Wyverns [samleark](docs/DEVELOPMENT_CENTER.md#wyvern--samleark) før fire vinkler. Ingen bestilling. Egen nettadresse er uavklart.

Flere åpne punkter for Classic, Wyvern og arkitekturene står i [DELIVERIES](docs/DELIVERIES.md#åpne-punkter-i-modellarbeidet).

## Venter på eieren

Spørsmål som ikke stanser modellarbeidet.
1. «Mål ytelsen» i Playground på egen telefon.
2. Hvilket Tripo-abonnement som gjaldt 25. desember 2026.
3. Svar på de fem spørsmålene i [GAME_VISION](docs/GAME_VISION.md).
4. Navn på arkitekturene, eller ja til forslagene i [DRAGONS_AND_BREEDING](docs/DRAGONS_AND_BREEDING.md).
5. Lisens på repoet, se [gjennomgangen](knowledge/reviews/2026-12-25-foundation-audit.md).
6. Hva som skal skje med endring 14, eldre notater om stil og raskere tester. Den kolliderer med nyere arbeid.

## Kjent og uferdig

- Bevegelsene er foreløpige. Ingen av modellene er godkjent for spillet.
- Strider er parkert etter tre forsøk. Vingene krysser nakken. Neste forsøk trenger en annen løsning, se DELIVERIES.
- Three.js er på 0.180. Vurder 0.188 etter 11. januar 2027, i en egen endring.
- Kontoret-testen gikk ut på tid to ganger på GitHub. Skjer det igjen, er årsaken en annen enn tegningen.
- Private filer ligger i `files/`, `rigged/` og `sculpts/` i `fontenehuset-sarpsborg/dragon-isles-references`.
