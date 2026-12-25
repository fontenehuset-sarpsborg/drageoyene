# Lagring, sikkerhet og tilgang

## Valget

| Alternativ | Fordeler | Ulemper | Vurdering |
| --- | --- | --- | --- |
| **Privat GitHub-repo** | Gratis. Historikk på alt. Claude og ChatGPT kan lese det med sine egne GitHub-koblinger. Helt atskilt fra spillerdata. | Eieren trenger en nøkkel per enhet. Filer må være under 95 MB. | **Valgt** |
| Supabase, spillets prosjekt | Innlogging og tilgangsregler finnes. | Ligger sammen med spillerdata. Prosjektet er ikke tilgjengelig for koblingen Claude har. ChatGPT har ingen vei inn. | Valgt bort |
| Supabase, eget prosjekt | God innlogging, og bilder i egen lagring. | Gratisprosjekter settes på pause når de ikke brukes. En AI med databasetilgang går rundt alle regler. Ny tjeneste å drive. | Valgt bort nå |
| GitHub-app med egen server | Ingen nøkkel i nettleseren. | Krever en server med en hemmelighet. | Mulig senere |
| Bare nettleseren | Enklest. | Ingen deling, og telefonen kan slette alt. | Brukes som første ledd |

Hva slags lager vi bruker, avgjør ikke hvem som kan godkjenne. Det gjør [signaturen](APPROVALS.md). En AI med full skrivetilgang til lageret kan derfor fortsatt ikke godkjenne noe.

## Slik lagres det

Alt lagres først i nettleseren, deretter i det private repoet når eieren synkroniserer.

```
INDEX.json           inngangen for en AI
labs/<lab>.json      det viktigste om ett laboratorium, høyst 12 KB
labs/<lab>.md        det samme som tekst
LIBRARY.md           alle referanser
assets/INDEX.json    én linje per 3D-modell
assets/<id>.json     det viktigste om én modell
workspace/<type>/    én JSON-fil per oppføring
files/<sha256>.<ext> filene, lagret én gang hver
```

- Filene lastes opp i grupper på tjue. Hver gruppe er trygg når den er sendt, så en avbrutt synkronisering fortsetter der den slapp.
- Endres ulike felter på to enheter, beholdes begge. Endres samme felt, vinner den nyeste, og den andre tas vare på til eieren velger.
- Filer over 10 MB sendes én om gangen. Nekter GitHub å ta imot en fil, deles resten likevel, og portalen sier fra.
- En nedlastet fil må ha innholdet navnet lover. En ødelagt oppføring repareres fra en enhet som har den, eller meldes.
- Oppføringer fra en nyere utgave av portalen bæres videre uten å endres.
- Sikkerhetskopien inneholder alle oppføringer og filer på enheten i én fil. Den overskriver aldri noe nyere. Den andre utgaven av en konflikt som ikke er avgjort, er ikke med.

## Sikkerhetsvurdering

| Risiko | Tiltak | Det som gjenstår |
| --- | --- | --- |
| Noen leser GitHub-nøkkelen fra telefonen | Nøkkelen ligger bare i minnet. Skal den huskes, låses den med ansikt, fingeravtrykk eller skjermlås. | Kode som kjører i portalen mens den er åpen, kan lese den. |
| En AI later som eieren har godkjent | Signatur, kontroll på GitHub, og usignerte påstander vises som usignerte. | GitHub må kreve kontrollen. |
| Private bilder havner i det offentlige repoet | Portalen nekter å dele til et offentlig repo. De offentlige AI-filene lages bare av prosjektets egne kilder. | En AI som henter bilder, må selv la være å legge dem ut. |
| En ødelagt eller falsk modelloppføring fra det delte repoet | Rapporter og felter må ha kjent form. Filene i en modell kan ikke byttes ut. En feil i oversikten stopper aldri delingen. | Tekniske rapporter kan skrives av alle med tilgang. De gir aldri godkjenning. |
| Notater brukt som instruksjoner | Eierens tekst står alltid på én linje i «anførselstegn». | En AI kan fortsatt misforstå. Rammene gjentas i hvert oppdrag. |
| Andre nettsider på samme adresse leser lagringen | Portalen nekter å åpnes inne i en annen side. | Nettleseren skiller ikke mellom sider på samme adresse. En egen adresse løser det. |
| Spillets hurtigbuffer (`docs/sw.js`) leverer en gammel eller falsk portal | Ingen. Filen hører til det fryste spillet. | Bør rettes når eieren åpner for det. |

Portalen har aldri tilgang til spillerdata, og testene sjekker at spillets lagring er urørt.

## Slik får Claude og ChatGPT tilgang

| Del | Status 25. desember 2026 |
| --- | --- |
| Offentlig grunnlag i `docs/development-center/ai/` | **Ferdig.** Under 25 KB for ett oppdrag, og testet mot kildene. Ikke prøvd av ChatGPT ennå. |
| Development Brief som tekst og JSON | **Ferdig.** Virker uten tilgang til noe annet. |
| Synkronisering til privat repo | **Delvis prøvd på ekte GitHub** 25. desember. Portalens kode leste det ekte repoet og laget innholdet: 25 filer og 26 oppføringer, to enheter, endringer fra begge og en sletting, uten feil. Selve sendingen gikk med git, fordi arbeidsmiljøet til Claude ikke får skrive gjennom API-et. **Ikke prøvd:** sending fra nettleseren med eierens egen nøkkel, og filer over 40 MB. |
| Claude leser det private repoet | **Virker.** |
| ChatGPT leser det private repoet | Eieren melder at tilgangen virker. Ikke kontrollert av Claude. |

En AI starter i [`docs/development-center/ai/index.json`](../docs/development-center/ai/index.json), åpner filen for sitt laboratorium, og henter deretter `labs/<lab>.json` i det private repoet hvis den har tilgang. Ellers holder oppdraget eieren limer inn.

## Dette må eieren gjøre

1. **Beskytt `main`.** Gjort 24. desember. Slik er det satt opp: Settings → Rules → New branch ruleset. Velg `main`, krev pull request, krev kontrollen `owner-approval` med GitHub Actions som kilde, krev at grenen er oppdatert før den flettes, og blokker force push. La ingen AI-konto få gå rundt regelen. Slå av «rebase merging» under Settings → General, fordi en slik fletting kan bli annerledes enn det kontrollen så.
2. **Tillat låsen å starte.** Gjort 25. desember. GitHub stopper `pull_request_target` i offentlige repoer siden desember 2026. Gå til Settings → Actions → Policies og lag regelen `owner-approval`: Active, bare arbeidsflyten `.github/workflows/frozen-game.yml`, og tillat bare hendelsen `pull_request_target`. Uten dette får kontrollen «startup failure», og ingen pull request kan flettes. Ikke bytt til `pull_request`, for da kan en endring skru av sin egen kontroll.
3. **Velg adresse før nøkkelen lages.** Enten bli på dagens adresse, eller la portalen få sin egen. Det siste er tryggest.
4. **Lag eiernøkkelen.** Gjort 25. desember, under Mer → Eiernøkkel, og send den offentlige delen til Claude.
5. **Opprett det private repoet**. Gjort 25. desember: `dragon-isles-references`, og gi Claude og ChatGPT tilgang til bare det.
6. **Lag en GitHub-nøkkel** som bare gjelder det repoet, med «Contents: Read and write» og utløpsdato. Lim den inn i portalen, aldri i en chat.

## Grenser

- Rundt 5 000 små oppføringer er taket for én synkronisering, fordi GitHub teller forespørsler. En oversikt over alle drager bør derfor være én fil, ikke én oppføring per drage.
- Slettede filer blir liggende i historikken til det private repoet.
- Bilder kan inneholde sted og tid fra telefonen. De lagres uendret i det private repoet.
