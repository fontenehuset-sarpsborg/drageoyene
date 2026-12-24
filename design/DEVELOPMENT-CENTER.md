# Dragon Isles Development Center

En lesbar oversikt for eieren og agentene som arbeider med spillet. Siden er statisk, bruker norsk tekst og er skilt fra spillets lagring, bygg og regler. Selve spillet har fortsatt engelsk grensesnitt.

## Åpne lokalt

1. Kjør `npm ci` og `npm run devcenter`.
2. Kjør `python3 -m http.server 8000` fra roten.
3. Åpne `http://localhost:8000/docs/development-center/`.

## Hvor opplysningene kommer fra

| Innhold | Kilde |
| --- | --- |
| Arter, former, slektskap og kroppstyper | `docs/species.mjs` og `src/lab/bloodline/anatomy.ts` |
| Milepæler, åpne saker, tester og stilregler | Prosjektnotatene i roten og `design/ART-DIRECTION.md` |
| Avhengigheter | `package.json` og `studio-qa.yml` |
| Ansvarlige, agentoppdrag, godkjenninger og forbruk | `studio/development-center/records.json`, som føres for hånd |

`npm run devcenter` lager `docs/development-center/data.json` med tidspunkt og et avtrykk av hver kildefil. Kommandoen stopper hvis antall former ikke stemmer med prosjektstatusen, eller hvis en milepæl eller sak ikke kan leses.

## Når et oppdrag starter eller avsluttes

Oppdater din egen oppføring i `records.json` med oppdrag, gren, utgangspunkt, filer, tester, overlevering og hindringer. Før bare tester som faktisk er kjørt. La ukjente tall stå som `null`. Kjør deretter `npm run devcenter`.

Repoet og den publiserte siden er offentlige. Legg aldri inn nøkler, kontodetaljer, maskinnavn eller private opplysninger.

## Kontroller

- `npm run devcenter:check` sjekker at øyeblikksbildet er oppdatert, at tallene stemmer og at køreglene virker.
- `npm run devcenter:mobile` prøver alle delene i 320 × 568, 568 × 320, 390 × 844 og 1280 × 800. Playwright må være installert.

Studio QA kjører regeltestene i `qa/development-center.test.mjs`. Et utdatert øyeblikksbilde stopper ikke Studio QA. Nettlesertesten av denne siden må foreløpig kjøres lokalt.

## Avgrensning

Produksjonskøen er en øvelse. Den lagres i den åpne fanen og sender ingenting. En ekte arbeider, delt MCP og forbruksmåling er egne milepæler som krever godkjenning.
