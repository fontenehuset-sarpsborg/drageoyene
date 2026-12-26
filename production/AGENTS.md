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

Ved arbeid med drager følger Claude og ChatGPT [Dragon Production Standard](docs/DRAGON_PRODUCTION_STANDARD.md). Les gjeldende trinn før arbeidet starter. Ved ny erfaring oppdaterer den ansvarlige agenten loggen og eventuelt trinnet i samme endring. Kjør `npm run skills -- --write` i `production` etterpå.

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
