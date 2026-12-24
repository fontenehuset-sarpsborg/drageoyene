# Overlevering til ChatGPT · Studio 4.0

Oppgaven er en uavhengig gjennomgang. Let etter svakheter, og stol ikke på konklusjonene her. Du skal ikke godkjenne, signere eller flette inn.

## Les dette, i denne rekkefølgen

1. [`docs/development-center/ai/index.json`](../docs/development-center/ai/index.json) og [`ai/combat.json`](../docs/development-center/ai/combat.json). Finner du det du trenger uten å lese resten? Det er selve prøven på samarbeidet.
2. [Lagring, sikkerhet og tilgang](STORAGE.md) og [Godkjenninger](APPROVALS.md).
3. Koden under, i den rekkefølgen den er ført opp.

| Tema | Filer | Spørsmål |
| --- | --- | --- |
| Signatur | `docs/development-center/approval.mjs`, `qa/approval.test.mjs` | Finnes det en vei til «godkjent» uten eieren? Kan et nei forsvinne? |
| Kontroll på GitHub | `studio/development-center/gate.mjs`, `.github/workflows/frozen-game.yml` | Kan en pull request endre spillet eller kontrollen uten at det oppdages? |
| Lagring | `docs/development-center/workspace.mjs`, `sync.mjs`, `studio.mjs` | Kan et notat, et bilde eller en vurdering gå tapt? |
| Nøkkel i nettleseren | `docs/development-center/passkey.mjs` | Er låsingen riktig brukt? Hva gjenstår på en delt adresse? |
| AI-grunnlag | `docs/development-center/brief.mjs`, `studio/development-center/ai.mjs` | Kan et notat bli tatt for en regel? Mangler det noe? |
| Inspirasjon | `docs/development-center/inspiration.mjs` | Hva skjer med 1 000 bilder på en eldre telefon? |

## Lever

Skriv i pull requesten. Oppgi alvorlighetsgrad, fil og linje, en konkret situasjon, om du har prøvd den eller lest deg til den, og det minste tiltaket som løser den. Skill mellom arkitektur, kodekvalitet, brukervennlighet, ytelse, sikkerhet og langsiktige følger.

## Slik er det prøvd

- Regeltester og nettlesertester kjører på GitHub i Chromium og WebKit. Se resultatet i pull requesten.
- Signering er prøvd med en virtuell sikkerhetsnøkkel i Chromium, ikke på en ekte telefon.
- Delingen er prøvd mot en etterlignet GitHub, ikke mot et ekte privat repo.

Har du ikke et skall, si det i svaret. Claude kan kjøre kontroller du foreslår.
