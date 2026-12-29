# Ett utviklingsrepo for Dragon Isles

Start i [Dev Studio](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/development-center/). Claude og ChatGPT lager hver sin arbeidsgren fra oppdatert `drageoyene/main`. Se [nåværende arbeid](../NOW.md) før en ny oppgave. Avtal hvem som oppdaterer delte filer ved samtidige endringer.

| Arbeid | Hvor det hører hjemme |
| --- | --- |
| Produksjon, modelleringskode, tester og erfaringer | `production/`. Den publiserbare versjonsoversikten ligger i `data/assets.json` under denne mappen. |
| [Dragon Creator](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/development-center/#creator) | [Brukerflate](../apps/dragon-creator-ui/HANDOVER.md), [modell](../apps/dragon-creator-model/README.md) og [kobling til Studio](../apps/creator-bridge/README.md). Bygg fra kilden. |
| Portal | `docs/development-center/` er selve nettstedet. `src/devcenter/` og `studio/development-center/` leverer kode og bygging. Behold alle tre. |
| [Arkiv](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/development-center/#arkiv) | Spillbare forsøk, 3D-ressurser og gamle prosjektnotater. Den fryste [prototypen](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/) har samme adresse og lagringsformat. |
| Privat arbeidsområde | Studio leser og skriver via dagens private GitHub-kobling. Originaler, tilbakemeldinger, eiersvar, varsler og enhetsdata forblir private. |
| Google Drive | [Smart Sync](SMART_SYNC.md) beskriver filkopier og kontroll med størrelse og SHA-256. Godkjenninger følger eksakt versjon i Asset Pipeline. |

## Start fra riktig versjon

[PR #80](https://github.com/fontenehuset-sarpsborg/drageoyene/pull/80) samlet modellrekken til og med #79 og brukerflaten fra #60. Sammenlign mot `ebde867` og senere endringer på hovedgrenen dersom du leter etter noe fra #57–79. En ny fletting av utkastene kan omgjøre rettelser i koblingen. Eldre eksperimentspor og grenen `capabilities-feed` har egne formål.

Før en eventuell flytting av spillkode må [Studio-byggingen](../../studio/development-center/build.mjs) kunne lese arter, anatomi og kampregler uavhengig av `docs/species.mjs`, `src/lab/bloodline/` og `docs/lab/arena/`. Prøv ren bygging, Quick Fight og spilladressen etter endringer. Mer → Arkiv samler inngangene uten å flytte kildefilene.

## Sjekk etter samling

Med låste pakker installert i roten og i `production/`, kjør fra roten med Playwright og Chromium tilgjengelig.

```sh
(cd production && npm run check && node --test apps/dragon-creator-ui/test/*.test.mjs apps/creator-bridge/*.test.mjs)
npm run devcenter:check
node qa/production-review-mobile.cjs
node qa/functions-lab-mobile.cjs
```

Prøv alle fire profilene, en bevegelse, angre og ny åpning. Se [kontroll med privat modell](../apps/creator-bridge/README.md). Bruk en tom testprofil ved gjenoppretting. Den skal aldri sende varsler eller skrive til det virkelige arbeidsområdet.

**Mine drager lagres lokalt.** På hver enhet og i hver nettleser med egne utkast må du først lagre endringer du vil beholde. Velg Mine drager → Last ned alle. I en tom profil velger du Hent inn fra fil. Sammenlign antall drager, mapper og tidligere versjoner, og åpne en eldre oppskrift med riktig modell. Behold originalene og de gamle nettleserprofilene. Sjekk Safari og hjemskjermappen separat på iPhone.

## Ved feil

Gå tilbake til forrige fungerende visning med en egen tilbakeføring. Behold grenene og lagringene. Et eventuelt bytte av privat lagring krever en separat prøve med lesing, konflikter, frakoblet enhet, historikk og varsling. Stans byttet ved avvik. Hold bare ett skrivemål aktivt og ta vare på alle nyere poster før tilbakeføring.
