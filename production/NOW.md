# Nå

Oppdatert 25. desember 2026 av Claude. Hold denne kort. Historikken ligger i Git.

## Fase

Fase 0 er nesten ferdig. Fase 1 og 2 er startet, og ingen fase er godkjent. Se [veikartet](docs/ROADMAP.md).

## Neste oppgave

**Avklar det usikre med Classic og Wyvern.** Ingen kreditter trengs.

1. Prøv å skjære opp munnen på Classic og gi den kjevebein. Prøv blunk med tekstur eller øyelokk. Vis eieren begge, og anbefal om Classic skal lages på nytt med åpen munn og vingene ut.
2. Lag en første bevegelsesfil for `biped-wingarm` og prøverigg Wyvern v.2.
3. Bruk eierens måling fra telefonen til å sette grensene i [ASSET_STANDARD](docs/ASSET_STANDARD.md).

Ferdig når eieren har sett begge i Playground og valgt retning.

## Pågår

Se åpne pull requester på GitHub.

## Venter på eieren

1. Svar på de fem spørsmålene i [GAME_VISION](docs/GAME_VISION.md).
2. Måling fra Playground på egen telefon.
3. Hvilket Tripo-abonnement som gjaldt 25. desember 2026.
4. Navn på arkitekturene, eller ja til forslagene.
5. Et tomt repo `dragon-isles`, hvis fundamentet skal flyttes ut.
6. Hva som skal skje med endring 14 i prototypen.

## Kom i gang

```
cd production
npm ci
npm run check
```

Rigge en drage krever de private filene:

```
pip install bpy==5.3.1   # Python 3.13
python tools/blender/rig.py <original.fbx> data/rigs/classic.json private/rigged --pictures --texture 1024
npm run assets -- private/rigged --manifest data/assets.json
npm run playground -- private/rigged private/playground.html
```

Originalene ligger i `files/` i det private repoet. Rapportene i `rigged/2026-12-25-pilot/` sier hvilken fil hver drage er laget av (`source.sha256`).

## Kjent og uferdig

- Playground er prøvd i Chromium på en maskin uten skjermkort. Ingen telefon ennå.
- Bevegelsene er en prøve. Eieren har ikke godkjent dem.
- `tools/blender/swap.py` er en prøve. Filene den lager, har ingen rapport og kan ikke inn i manifestet.
- I prototypen finnes rundt 50 grener. Alle er slått sammen, bortsett fra `production-accelerator`, `qa-ios-academy-lab-32-standalone`, `claude/lock-test` og endring 14. Ingen av dem har nytt modellarbeid.
