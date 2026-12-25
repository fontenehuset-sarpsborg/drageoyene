# Arbeid med Dragon Isles

**Ny produksjonsfase fra 25. desember 2026.** Arbeid med nye drager, rigging og det nye spillet starter i [`production/NOW.md`](production/NOW.md) og følger [`production/AGENTS.md`](production/AGENTS.md). Resten av denne filen gjelder prototypen og dagens portal.

**Start i [`docs/development-center/ai/index.json`](docs/development-center/ai/index.json).** Åpne deretter filen for ditt laboratorium. Den viser status, versjoner, riktige kodefiler, kjente feil og hva du ikke har lov til. Les bare de notatene den peker på.

**Fra 24. desember 2026 er hovedspillet fryst.** Nye funksjoner prøves, formes og godkjennes først i [Functions Lab](design/FUNCTIONS-LAB.md). Det gjelder både Claude og ChatGPT. Eieren godkjenner med ett trykk i portalen, og ingenting bygges inn i spillet før eieren har sagt at det skal åpnes. Begynn beskrivelsen av hver pull request med ett kort avsnitt på norsk om hva som er endret. Det vises i loggen eieren leser. Se [Godkjenning og logg](design/APPROVALS.md).

Start med [prosjektstatus](PROJECT-STATUS.md). Finn målet for denne runden i [veikartet](ROADMAP.md) og sjekk [åpne saker](KNOWN-ISSUES.md). Bruk [spilldesignet](GAME-DESIGN.md) for spilleropplevelsen og [stilarket](design/ART-DIRECTION.md) for utseende og bevegelse. Avklar hvilken spillmodus endringen gjelder. Spillet har engelsk grensesnitt. Prosjektnotater kan skrives på norsk.

## Fra oppdrag til spilltest

1. Beskriv én endring spilleren skal kunne se, gjøre eller merke. Noter hvilken versjon som er utgangspunktet, og sjekk arbeidskopien for pågående endringer.
2. Del større oppdrag mellom [fagroller](studio/README.md). Gi parallelle bidragsytere ulike filer og avtal delte funksjoner først. La én person eller agent samle endringene, bygge utgavene i `docs/` og følge opp publiseringen.
3. Test den endrede delen, deretter én eksisterende spillflyt som kan bli påvirket. Ved feil, gjenskap feilen og kontroller rettelsen i samme situasjon.
4. Ved hver milepæl, oppdater status med resultat, testmiljø, åpne avvik og neste mål. Før varige valg i [beslutningsloggen](DECISIONS.md). Skill mellom lokalt testet, sjekket inn og verifisert på spillsiden.

| Fagrolle | Konkret jobb |
| --- | --- |
| Spilldesign | Spill gjennom oppgaven som ny spiller. Finn første sted der neste handling er uklar. |
| Arkitektur | Kartlegg hvilke spillmoduser, lagringer og bygg som leser samme data. |
| Visuell ledelse | Sammenlign silhuett ved 64 piksler, portrett og kamp mot Embertail og stilarket. |
| 3D og animasjon | Undersøk ledd, bakkekontakt, kjeve, haletupp, feste for angrep og overgangen mellom animasjoner. |
| Balanse | Sammenlign samme lag og handlinger før og etter. Mål hvor mange økter og valg et mål krever. |
| Uavhengig test | Prøv en gammel lagring, en tom profil, oppdatering uten nett og den mest utsatte mobilvisningen. |

## Kontoret: meld hva du gjør

Eieren følger med på agentene i portalen (**Mer → Kontoret**). Har du tilgang til det private repoet, så meld fra når du starter et oppdrag, når du går over til noe nytt og når du er ferdig eller må vente. Det gjelder også hver underagent du starter.

```
node studio/development-center/agent-status.mjs <privat mappe> --id <navn-på-oppdraget> --who claude|gpt \
  --name Byggeren --station plan|research|code|art|test|review|rest --task "Hva oppdraget er" --step "Hva du gjør nå" --state working|waiting|done|failed
```

Skriv kort på norsk. Aldri nøkler, adresser eller privat innhold. Feiler meldingen, så fortsett med oppdraget.

## Eierens referanser

Se etter stilbilder og 3D-filer fra eieren før du lager en ny modell eller effekt. De ligger i et eget privat repo som [Functions Lab](design/FUNCTIONS-LAB.md#delt-arbeidsområde) beskriver. Hent bare det kategoriene på referansen dekker. Mangler du tilgang, si fra til eieren.

## Modeller fra Tripo

Spør eieren før hver generering. Eksporter med en gang, og legg modellen klar til henting i portalen. Se [Fra Tripo til portalen](design/ASSET-PIPELINE.md#fra-tripo-til-portalen).

## Når ChatGPT ser gjennom arbeidet

Vurder arkitektur, kodekvalitet, gjenbruk, spillmekanikk, brukervennlighet, ytelse, skalering, sikkerhet og langsiktige følger. Skriv funnene i pull requesten med fil, konkret situasjon og alvorlighetsgrad. Skill mellom det du har prøvd og det du har lest deg til.

## Bygg og kontroller

Bruk Node 24 og `npm ci` i en ny arbeidskopi. Nettlesertestene trenger Playwright og Chromium. Se [oppsettet i stilarket](design/ART-DIRECTION.md#rebuild-and-review). Start lokalt med `python3 -m http.server 8000` fra roten og åpne [spillet](http://localhost:8000/docs/).

| Endring | Relevante kontroller |
| --- | --- |
| Kroppstype, aldersform eller portrett | `npm run foundation:build` etter kildeendringer, så `npm run foundation:check`. Sjekk visning, kamp og eksport med `npm run foundation:mobile`. |
| Rede eller spor | `npm run nursery:test`, `npm run collection:test`. Bruk `QA_FULL_BROOD=1 node qa/world-breeding-mobile.cjs` for hele slektstreet. |
| Eventyr eller kamp | `npm run adventure:test`, `npm run emberfall:test`, `npm run emberfall:balance`. Prøv levende 3D med `QA_LIVE=1 node qa/adventure-mobile.cjs`. |
| Delte regler eller lagring | `npm run studio` og relevant oppgraderingstest fra [README](README.md). |
| Laboratorier, kampversjoner eller arbeidsområde | `npm run devcenter`, `npm run devcenter:check` og `npm run devcenter:mobile`. Se [Functions Lab](design/FUNCTIONS-LAB.md). |
| Kampreglene i `docs/lab/arena/` eller `src/lab/arena/` | Kjør også `npm run devcenter:check`. Combat Lab bygges av de samme filene og stopper hvis et uttrykk er flyttet. |
| Prosjektnotater, arter, deler, bygg eller agentoppdrag | `npm run devcenter`, så `npm run devcenter:check`. Se [Development Center](design/DEVELOPMENT-CENTER.md). |
| Frostspire | `npm run frostspire:test`. Kontroller retur til Emberfall med uendret øylagring. |

Ved visuelle endringer, prøv 320 × 568 og 568 × 320 først. Sammenlign WebGL, portrett uten WebGL og redusert bevegelse. Kontroller at brukeren kan fullføre handlingen uten lyd. Oppgi om testene kjørte i nettleser, simulator eller på fysisk enhet.

## Særlig viktig ved integrasjon

- Registrer arten i [kroppskartet](src/lab/bloodline/anatomy.ts). Bevar arts-ID, sidenummer, oppskrift og slektstre ved bytte av kropp. Sjekk at en eksisterende unge beholder alder og foreldre ved ny innlasting.
- Rediger kildene i `src/`, `studio/` og de håndskrevne datamodulene i `docs/`. Bygg genererte filer fra kildene. Sjekk endringene i bildefiler, hurtigbuffer og ferdige pakker før innsjekking.
- Hold spillernes data, lokale innstillinger og hemmelige nøkler utenfor Git. Bruk egne testprofiler. Ved samtidige endringer i GitHub, hent nyeste versjon og test den sammenslåtte koden før publisering.
