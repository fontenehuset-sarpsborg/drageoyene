# Dragon Isles Development Center

Eierens inngang til alt som er laget. Siden er bygget for mobil, bruker norsk tekst og er skilt fra spillets lagring og regler. Selve spillet har fortsatt engelsk grensesnitt.

## Hva du finner

| Panel | Innhold |
| --- | --- |
| Functions | Elleve laboratorier for å prøve og forme funksjoner. Se [Functions Lab](FUNCTIONS-LAB.md). |
| Asset Pipeline | Importer, undersøk, kontroller og sammenlign egne 3D-modeller. Se [Asset Pipeline](ASSET-PIPELINE.md). |
| Drager | Velg en arkitektur eller søk etter en drage. Se modellen i 3D og bytt art, alder, bevegelse, detaljnivå og del. |
| Deler | Alle ulike haler, vinger, horn, skuldre, merker og kroppsdeler, alene eller på en drage. |
| Bygg | Bygninger, landskap, kampområder og rekvisitter i 3D, med nivåer der de finnes. |
| Animasjoner | Tidslinje, stopp og sakte fart for hver bevegelse. |
| Effekter | De 55 kampeffektene fra Arena, tegnet av den samme koden som i spillet. |
| Inspirasjon | Egne bilder, videoer og 3D-filer med kategorier og kommentarer. |
| Designsystem | Farger, materialer, knapper, ikoner, bevegelse og lys fra spillet. |

Alt vises på siden. Ingen lenker leder ut av den.

## Nye modeller

Visningen bruker modellbyggerne i `src/`. En ny art dukker opp av seg selv. En ny delform får plass i Deler, men trenger et navn i `partNames` i `studio/development-center/records.json`. En ny bygning legges til i `src/devcenter/models.ts`.

Kjør `npm run devcenter:thumbs` når deler eller bygninger er lagt til eller endret. Kommandoen tegner småbildene og trenger Playwright. Ellers holder det med `npm run devcenter`.

## Referanser fra eieren

Referanser, versjoner og godkjenninger er beskrevet i [Functions Lab](FUNCTIONS-LAB.md#delt-arbeidsområde). Se etter nye referanser før du begynner på en modell, et bygg eller en effekt, og skriv i pull requesten hvilke du brukte.

## Bygg og kontroller

1. Kjør `npm ci` og `npm run devcenter`.
2. Kjør `python3 -m http.server 8000` og åpne `http://localhost:8000/docs/development-center/`.
3. `npm run devcenter:check` sjekker at data og 3D-pakker er oppdaterte, og kjører regeltestene.
4. `npm run devcenter:mobile` åpner alle panelene i fire skjermstørrelser og kontrollerer at 3D-modellene faktisk tegnes. Den trenger Playwright.

Studio QA kjører regeltestene i `qa/` og stopper hvis data, AI-filer eller pakker er utdaterte. En egen jobb prøver portalen i Chromium og WebKit.

Oppdater din oppføring under `agents` i `records.json` når et oppdrag starter eller avsluttes. Før bare tester som er kjørt, og la ukjente tall stå som `null`. Repoet og siden er offentlige, så nøkler og private opplysninger skal aldri inn der.

Produksjonskøen er en øvelse og sender ingenting.
