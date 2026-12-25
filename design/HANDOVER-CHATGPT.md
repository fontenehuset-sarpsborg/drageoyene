# Overlevering til ChatGPT · Studio 4.1

Oppgaven er en uavhengig gjennomgang. Let etter svakheter, og stol ikke på konklusjonene her. Du skal ikke godkjenne, signere eller flette inn.

## Les dette, i denne rekkefølgen

1. [`docs/development-center/ai/index.json`](../docs/development-center/ai/index.json) og [`ai/assets.json`](../docs/development-center/ai/assets.json). Finner du det du trenger uten å lese resten? Det er selve prøven på samarbeidet.
2. [Asset Pipeline](ASSET-PIPELINE.md), [Lagring, sikkerhet og tilgang](STORAGE.md) og [Godkjenninger](APPROVALS.md).
3. Koden under, i den rekkefølgen den er ført opp.

| Tema | Filer | Spørsmål |
| --- | --- | --- |
| Lesing av modeller | `docs/development-center/pipeline/gltf.mjs`, `validate.mjs` | Er tallene riktige? Får en gyldig fil fra Tripo eller Blender noen gang Failed? |
| Import og lagring | `pipeline/intake.mjs`, `model.mjs` | Kan en original gå tapt eller byttes ut? |
| Status | `pipeline/model.mjs`, `labs/versions.mjs` | Finnes det en vei til Owner Approved uten signatur? |
| 3D-visning | `src/devcenter/inspector.ts`, `files.ts` | Frigis minnet? Er sammenligningen rettferdig? |
| Grenser | `pipeline/categories.mjs` | Er de fornuftige for mobil? Hva ville du endret, og hvorfor? |
| Produksjonsoppdrag | `pipeline/job.mjs`, `design/schemas/` | Mangler det noe en Blender-maskin trenger? Kan tekst bli kjørt som kommando? |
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
- Eieren har signert endring 7 og 9 på en ekte iPhone, og låsen på GitHub godtok signaturen. Siden Endringer er bare prøvd med etterlignet Face ID og GitHub.
- Delingen er prøvd mot det ekte private repoet med git som sending, og mot en etterlignet GitHub i nettleseren. Nettleseren har ikke sendt med eierens egen nøkkel.
- Asset Pipeline er prøvd med Galehook fra spillet. Ingen fil fra Tripo eller Meshy er prøvd, og ingen fysisk telefon.

Har du ikke et skall, si det i svaret. Claude kan kjøre kontroller du foreslår.
