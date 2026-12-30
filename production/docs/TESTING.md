# Hva skal prøves?

| Nivå | Når | Kjør lokalt |
| --- | --- | --- |
| Hurtig | Hver produksjonsendring | I `production/`, kjør `npm run check`. Bruk `npm ci` første gang. |
| Fag | En funksjon kan vises | For rigg, kjør `npm run assets -- private/rigged` og se hver bevegelse i Playground. For vurdering i portalen, kjør kommandoene under. |
| Full | Før større leveranser eller når spillkode endres | Kjør **Dragon Isles Studio QA** og **Development Center** manuelt i GitHub Actions for hele spillet og portalen. |

Kjør dette fra roten for en ny portalvisning, med Playwright og Chromium installert i testmiljøet.

```sh
npm ci --ignore-scripts
npm run devcenter:check
node --test qa/ci-routing.test.mjs qa/production-review.test.mjs
node qa/production-review-mobile.cjs
```

`npm run devcenter:check` finner alle raske tester for portalen selv, og kontrollerer at Studio og Dragon Creator er bygget av samme kode. Den kjøres på alle pull requests. `node qa/studio-trust-mobile.cjs` prøver delingsstatus, utløpt nøkkel, angring, sene modeller og en start som feiler.

Alle pull requests får hurtigtesten. En ren oppdatering av modellregisteret får også portalens datakontroll. Hvis flere områder endres samtidig, kjøres testene for alle berørte områder. Delte portalendringer testes parallelt i Chromium og WebKit. Den nye vurderingssiden testes i Chromium. Bare kjente stier utenfor spillet er unntatt fra spilltesten.

For visuell godkjenning, sammenlign samme øyeblikk og kameravinkel i begge versjonene. Prøv særlig nakke og vinger når vingene er nederst. Noter om du brukte en nettleser, simulator eller fysisk telefon. En annen agent skal vurdere den samme filen. Logg funn og begrunnelse slik at eieren kan omgjøre avgjørelsen.
