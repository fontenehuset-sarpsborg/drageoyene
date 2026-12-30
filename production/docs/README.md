# Dokumentene

Hver ting står ett sted. Er to dokumenter uenige, gjelder det som står øverst i denne listen.

| Dokument | Svarer på |
| --- | --- |
| [GAME_VISION](GAME_VISION.md) | Hva spillet er, og hva det aldri skal bli |
| [DECISIONS](DECISIONS.md) | Hva som er bestemt, av hvem og hvorfor |
| [REPOSITORY](REPOSITORY.md) | Hvor Claude og ChatGPT arbeider, hva Arkiv viser og hvordan vi sikrer lokale utkast |
| `AUTOMATION.md` | Hvordan agentene vurderer arbeidet og integrerer godkjente endringer |
| [Dragon Production Standard](DRAGON_PRODUCTION_STANDARD.md) | Fra stilark og aldersstudie til kontrollert eksport og [erfaringer](DRAGON_PRODUCTION_LESSONS.md) |
| [Classic Evolution Concept](CLASSIC_EVOLUTION.md) | Hva eieren skal vurdere på det private aldersarket |
| [ROADMAP](ROADMAP.md) | Rekkefølgen, hva som må være oppfylt, og hvor vi er |
| [DELIVERIES](DELIVERIES.md) | Hva som er levert, og åpne punkter i modellarbeidet |
| [ARCHITECTURE](ARCHITECTURE.md) | Hvordan koden er delt, og hvordan kamp, server og lagring skal henge sammen |
| [DRAGON_FACTORY](DRAGON_FACTORY.md) | Hvordan én drage blir til 1000 |
| [SPECIES_CREATOR](SPECIES_CREATOR.md) | Visuell variasjon fra Baby til Adult, delbibliotek og oppdragsliste |
| [ASSET_STANDARD](ASSET_STANDARD.md) | Hva en modellfil må oppfylle |
| [ASSET_INVENTORY](ASSET_INVENTORY.md) | Modellene vi har |
| [DESIGN_BIBLE](DESIGN_BIBLE.md) | Hvordan drager og grensesnitt skal se ut |
| [DRAGONS_AND_BREEDING](DRAGONS_AND_BREEDING.md) | Identitet, sjeldenhet, vekst, avl og egg |
| [COMBAT_LESSONS](COMBAT_LESSONS.md) | Det kamp har lært oss |
| [WORLD_AND_PROGRESSION](WORLD_AND_PROGRESSION.md) | Øy, progresjon og brukeropplevelse |
| [TECHNICAL_LESSONS](TECHNICAL_LESSONS.md) | Det koden har lært oss, også feilene |
| [FEATURE_CATALOGUE](FEATURE_CATALOGUE.md) | Alt prototypen har, og hva som skjer med det |
| [DEVELOPMENT_CENTER](DEVELOPMENT_CENTER.md) | Verktøyene rundt produksjonen |
| [INTELLIGENCE](INTELLIGENCE.md) | Hvordan prosjektet lærer, finner nytt og holder seg trygt |
| [INFRASTRUCTURE](INFRASTRUCTURE.md) | Tester, miljøer, lagring og PC-en |

Eierens tilbakemeldinger er private og ligger i `knowledge/PLAYER_FEEDBACK.md` i det private repoet.

## Merking

| Merke | Betyr |
| --- | --- |
| **Sett** | Kontrollert i kode, test eller måling. Kilden står ved siden av. |
| **Bestemt** | Eieren har sagt det. |
| **AI-godkjent** | Arbeidet har bestått tester og uavhengig kontroll innenfor eierens fullmakt. |
| **Antatt** | Virker rimelig, ikke prøvd. |
| **Forslag** | En anbefaling fra en AI. |
| **Åpent** | Eieren må svare, eller noen må undersøke. |

Stier uten `production/` foran gjelder prototypen, `fontenehuset-sarpsborg/drageoyene`.

## Hvor er de 15 filene eieren ba om?

`GAME_VISION`, `DESIGN_BIBLE`, `COMBAT_LESSONS`, `TECHNICAL_LESSONS`, `FEATURE_CATALOGUE` og `ASSET_INVENTORY` finnes under eget navn. Resten er slått sammen fordi innholdet ellers ville stått to steder:

- `BREEDING_DESIGN` og `DRAGON_IDENTITY` → DRAGONS_AND_BREEDING
- `PROGRESSION_LESSONS`, `WORLD_DESIGN` og `UX_LESSONS` → WORLD_AND_PROGRESSION
- `DECISION_HISTORY` → DECISIONS
- `REUSABLE_COMPONENTS` → FEATURE_CATALOGUE
- `KNOWN_FAILURES` → TECHNICAL_LESSONS
- `PLAYER_FEEDBACK` → det private repoet
