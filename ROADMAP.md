# Veien til Dragon Isles v1.0

> Gjelder prototypen, som er fryst. Det nye arbeidet står i [production/NOW.md](production/NOW.md).

Målet er et mobilspill med omtrent 300 drageformer, gjenkjennelige kroppstyper og nok variasjon til at spilleren vil vende tilbake over tid. 11.1 er navnet på en utviklingsrunde. v1.0 betegner første planlagte helhetlige utgivelse.

[Status akkurat nå](PROJECT-STATUS.md) · [Åpne saker](KNOWN-ISSUES.md) · [Spilldesign](GAME-DESIGN.md)

## Nå: Functions Lab

Eieren endret strategien 24. desember 2026. Hovedspillet er fryst mens kjernemekanikkene prøves og perfeksjoneres i [Functions Lab](design/FUNCTIONS-LAB.md). Milepæl 1 til 5 venter til eieren åpner for dem igjen.

- Combat Lab er det første komplette laboratoriet. Eieren prøver versjonene og gir tilbakemelding.
- Farming skal utvikles i en ny retning. Dagens tidsbaserte løsning er bare et sammenligningsgrunnlag.
- De andre laboratoriene får en prototype når eieren har valgt retning og samlet inspirasjon.
- Studio 4.0 la fundamentet: godkjenning, trygg deling, et felles grunnlag for Claude og ChatGPT, og plass til store mengder inspirasjon.

- Studio 4.1 la til [Asset Pipeline](design/ASSET-PIPELINE.md): import, kontroll, visning og sammenligning av 3D-modeller.

Neste oppdrag er planlagt, men ikke startet:

- **Studio 4.2 · Blender Production Toolkit.** Krever eierens ja til lokale programmer. Bygg på [produksjonsoppdraget](design/schemas/production-job.schema.json), og begynn med én modell på eierens egen maskin.
- **Studio 4.3 · Dragon Production Matrix.** Lag matrisen som én generert fil. Bruk oppføringer bare til unntak og vurderinger.
- **Studio 4.4 · Experiment Framework.** Kampmotoren kjører uten nettleser og kan brukes direkte.
- **Studio 4.5 · Automated Playtesting.** Bygg videre på `npm run devcenter:evidence`.

## Foreslått rekkefølge

| Milepæl | Hva vi skal kunne vise |
| --- | --- |
| **0. Functions Lab** | Eieren kan prøve, sammenligne og godkjenne versjoner av kamp og dyrking i Development Center uten at hovedspillet endres. |
| **1. Production Foundation** | Classic, Wyvern og Serpent kan sammenlignes i drageboka. Ribbonbolt og Galehook kan vokse i redet, oppdages i samlingen og slåss i Adventure med riktig silhuett. Gamle lagringer virker fortsatt. |
| **2. Gjenbruk i praksis** | Gi én art til hver av de to nye kroppstypene. Vis at ansikt, farger, mønster og særtrekk kan tilpasses uten en ny kopi av hele modellen. Sammenlign på telefon og i enkel grafikk. |
| **3. Flere arter og former** | Prøv første nye art fra ny oppskrift til oppdrag, inkludert spor, leksjoner, lagring og kamp. Utvid i små grupper og tell stadier som faktisk kan oppleves. |
| **4. En sammenhengende reise** | La spilleren reise fra Emberfall til Frostspire og tilbake med samme lag. Ta vare på tidligere løste isbaner. La nye spillere finne veien fra øya til sitt første eventyr uten hjelp. |
| **5. Langtidstest og utgivelse** | Følg nye og etablerte spillere over flere uker. Test pauser, ulike lag, gamle lagringer, oppdatering uten nett og ytelse på fysiske telefoner. Dokumenter og rett feil som stanser reisen eller kan koste spilleren fremdrift. |

## Før vi utvider biblioteket

- **Anatomi.** Ti kroppstyper er et foreløpig planleggingstall. I tillegg til de tre første er Titan, Fairy, Aquatic, Feathered, Drake, Eastern og Hydra mulige kandidater. Prioriter den som gir tydeligst ny silhuett og bevegelse i kamp.
- **Antall.** Med 50 nye arter som alle får tre stadier, når vi 292 spillbare former. Åtte ekstra former er mulige dersom også de fire startartene får en vei gjennom baby- og ungstadiet. Vurder dette ut fra spillopplevelsen. Eksisterende voksne startdrager skal beholde alderen.
- **Oppdagelser.** Prøv en ny handling på øya som kan gi spor uten å overskrive de gamle. Alle dagens kombinasjoner av beboer, handling og vær er i bruk.
- **Tempo.** Test en sidegren av slektstreet før nye, lengre generasjonskjeder. Mål hvor lenge en ny spiller kan bli stående uten et tilgjengelig mål.

Ved hver milepæl fører vi faktiske antall, gjennomførte tester og gjenstående usikkerhet i prosjektstatus. Antall drageformer kan måles direkte. Hvor mye utviklingstid som gjenstår, avhenger særlig av gjenbruk av animasjoner og behov for forbedringer etter spilltesting.
