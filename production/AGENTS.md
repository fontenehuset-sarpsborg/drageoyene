# Produksjonen

Det nye fundamentet. Fellesreglene står i [AGENTS.md i roten](../AGENTS.md) og gjelder her også. Begynn i [NOW.md](NOW.md). Følg fullmakten for Game Dev 2.2 og fremgangsmåten i `docs/AUTOMATION.md` for vurdering, sammenslåing og videre arbeid.

| Kommando | Gjør |
| --- | --- |
| `npm ci` | Henter pakkene, låst |
| `npm run check` | Alt som må være grønt: lint, typer, regler, tester, ferdigheter og overlevering |
| `npm run brief -- "oppgave"` | Finner riktig ferdighet, dokument og erfaring |
| `npm run assets -- <mappe>` | Kontrollerer dragefiler |
| `npm run playground -- <mappe> private/playground.html` | Lager siden der dragene beveger seg |
| `npm run skills -- --write` | Etter endring i en ferdighet |

Claude og ChatGPT følger [Dragon Production Standard](docs/DRAGON_PRODUCTION_STANDARD.md) for referansebilder, modellering, deler, teksturer, rigg og animasjon. Start med «Arbeidsmåte for hvert forsøk» og berørte trinn. Sjekk også om det finnes et relevant privat oppdrag i `knowledge/` på hovedgrenen i referanserepoet. Hold kostnadsrammer og referansefiler private.

Før nye funn med bevis i [erfaringsloggen](knowledge/lessons.json). Følg «Slik oppdateres praksisen» i standarden i samme endring. Kjør `npm run skills -- --write`, `npm run check` og deretter `npm run brief -- "oppgaven"` med ord fra oppdraget. Kontroller at neste økt finner læringen.

## Koden

- `src/core` er ren: ingen tegning, klokke, tilfeldighet uten frø eller nett.
- En art eller arkitektur nevnes aldri ved navn i `src`. Forskjeller ligger i `data`.
- En regel eller et tall finnes ett sted.
- Bygde filer og private modeller sjekkes ikke inn.
- Nye pakker trenger eierens ja og ferdigheten `evaluate-external`.

## Fem ansvar

Én AI kan ha flere, men den som lagde noe, vurderer det ikke alene.

| Ansvar | Spør alltid |
| --- | --- |
| **Arkitekt** | Virker dette med 1000 drager? Finnes det fra før? |
| **Drager** | Ligner den konseptarket? Kjenner jeg den igjen i svart? |
| **Spill** | Hva føler spilleren? Bryter det kravene i GAME_VISION? |
| **Kvalitet** | Hva er faktisk målt, og på hvilken enhet? |
| **Kritiker** | Hvilken påstand er svakest? Prøv å motbevise den. |
