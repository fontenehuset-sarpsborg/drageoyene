# Nå

Oppdatert 25. desember 2026 av Claude. Hold denne kort. Historikken ligger i Git.

## Fase

Fase 0 og 1 er nesten på plass. Fase 2 er i gang med en vellykket prøve. Se [veikartet](docs/ROADMAP.md).

## Neste oppgave

**Classic ferdig som voksen.** Forbedre vingefolding og bitt, og legg til `run`, `turn`, `hit`, `sleep`, `fly` og `greet` i `tools/blender/motion.py`. Undersøk om munnen kan åpnes ved å skjære opp modellen. Vis resultatet i Playground. Ingen kreditter trengs.

## Pågår

| Hvem | Hva | Filer |
| --- | --- | --- |
| Ingen | | |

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
pip install bpy
python tools/blender/rig.py <modell.fbx> data/rigs/classic.json private/rigged --pictures --texture 1024
npm run assets -- private/rigged --manifest data/assets.json
npm run playground -- private/rigged private/playground.html
```

Originalene ligger i `files/` i det private repoet. Rapportene i `rigged/2026-12-25-pilot/` sier hvilken fil hver drage er laget av (`source.sha256`).

## Kjent og uferdig

- Playground er prøvd i Chromium på en maskin uten skjermkort. Ingen telefon ennå.
- Bevegelsene er en prøve. Eieren har ikke godkjent dem.
