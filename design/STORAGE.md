# Lagring, sikkerhet og tilgang

## Valget

| Alternativ | Fordeler | Ulemper | Vurdering |
| --- | --- | --- | --- |
| **Privat GitHub-repo** | Gratis. Historikk på alt. Claude og ChatGPT kan lese det med sine egne GitHub-koblinger. Helt atskilt fra spillerdata. | Eieren trenger en nøkkel per enhet. Filer må være under 95 MB. | **Valgt** |
| Supabase, spillets prosjekt | Innlogging og tilgangsregler finnes. | Ligger sammen med spillerdata. Prosjektet er ikke tilgjengelig for koblingen Claude har. ChatGPT har ingen vei inn. | Valgt bort |
| Supabase, eget prosjekt | God innlogging, og bilder i egen lagring. | Gratisprosjekter settes på pause når de ikke brukes. En AI med databasetilgang går rundt alle regler. Ny tjeneste å drive. | Valgt bort nå |
| GitHub-app med egen server | Ingen nøkkel i nettleseren. | Krever en server med en hemmelighet. | Mulig senere |
| Bare nettleseren | Enklest. | Ingen deling, og telefonen kan slette alt. | Brukes som første ledd |

Hva slags lager vi bruker, avgjør ikke hvem som kan godkjenne. Alle med skrivetilgang kan i prinsippet skrive et valg. Eieren har valgt det slik, og [loggen](APPROVALS.md) viser alle valg.

## Slik lagres det

Alt lagres først i nettleseren, deretter i det private repoet når koblingen er åpen. Portalen henter og deler automatisk ved oppstart, når den kommer tilbake i forgrunnen og omtrent hvert 45. sekund mens den er åpen. En lukket/suspendert app kan ikke synkronisere. Den offentlige appen og modelloversikten krever ikke en nøkkel.

```
INDEX.json           inngangen for en AI
labs/<lab>.json      det viktigste om ett laboratorium, høyst 12 KB
labs/<lab>.md        det samme som tekst
LIBRARY.md           alle referanser
assets/INDEX.json    én linje per 3D-modell
assets/<id>.json     det viktigste om én modell
workspace/<type>/    én JSON-fil per oppføring
files/<sha256>.<ext> filene, lagret én gang hver
agents/<dato>-<id>.json  det en agent melder til Kontoret
agents/archive/<måned>/  meldinger som er fire dager eller eldre, flyttet hit hver natt
```

- Filene lastes opp i grupper på tjue. Hver gruppe er trygg når den er sendt, så en avbrutt synkronisering fortsetter der den slapp.
- Endres ulike felter på to enheter, beholdes begge. Endres samme felt, vinner den nyeste, og den andre tas vare på til eieren velger.
- Filer over 10 MB sendes én om gangen. Nekter GitHub å ta imot en fil, deles resten likevel, og portalen sier fra.
- En nedlastet fil må ha innholdet navnet lover. En ødelagt oppføring repareres fra en enhet som har den, eller meldes.
- En delt kommentar som ikke kan leses, blir liggende urørt. Alt annet deles likevel, og Lagring sier fra.
- Oppføringer fra en nyere utgave av portalen, og typer portalen ikke kjenner, bæres videre uten å endres. Bare det første gir beskjed om å laste siden på nytt.
- «Delt» vises bare når den delte mappen er kontrollert de siste fem minuttene og ingenting venter. Drager fra Creator er ikke med i deling eller sikkerhetskopi ennå, og det står på siden.
- Sikkerhetskopien inneholder alle oppføringer og filer på enheten i én fil. Den overskriver aldri noe nyere. Den andre utgaven av en konflikt som ikke er avgjort, er ikke med.

## Sikkerhetsvurdering

| Risiko | Tiltak | Det som gjenstår |
| --- | --- | --- |
| Noen leser GitHub-nøkkelen fra telefonen | Som standard ligger nøkkelen i minnet eller låses med ansikt, fingeravtrykk eller skjermlås. Eieren kan aktivt velge å huske den uten Face ID på en egen, låst enhet; da lagres kryptert nøkkel og ikke-eksporterbar krypteringsnøkkel i nettleserens IndexedDB. | Kode på samme nettadresse kan bruke en ulåst nøkkel, også en husket nøkkel uten Face ID. Sistnevnte er mindre sikkert enn passkey. Bruk bare en avgrenset nøkkel med utløpsdato. |
| En AI later som eieren har godkjent | Reglene for AI-er, loggen og historikken i Git. | Ingen teknisk sperre. Valgt bort av eieren 25. desember. |
| Private bilder havner i det offentlige repoet | Portalen nekter å dele til et offentlig repo. De offentlige AI-filene lages bare av prosjektets egne kilder. | En AI som henter bilder, må selv la være å legge dem ut. |
| En ødelagt eller falsk modelloppføring fra det delte repoet | Rapporter og felter må ha kjent form. Filene i en modell kan ikke byttes ut. En feil i oversikten stopper aldri delingen. | Tekniske rapporter kan skrives av alle med tilgang. De gir aldri godkjenning. |
| Notater brukt som instruksjoner | Eierens tekst står alltid på én linje i «anførselstegn». | En AI kan fortsatt misforstå. Rammene gjentas i hvert oppdrag. |
| Andre nettsider på samme adresse leser lagringen | Portalen nekter å åpnes inne i en annen side. | Nettleseren skiller ikke mellom sider på samme adresse. En egen adresse løser det. |
| Spillets hurtigbuffer (`docs/sw.js`) leverer en gammel portal | Dev Studio har en egen worker som spør serveren om hver av portalens filer er endret, ved hvert besøk. Uendrede filer lastes ikke ned på nytt. Spillets worker er urørt. | Første åpning kan kreve en ny innlasting. |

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

1. **Behold vernet av `main`.** Krev pull request og blokker force push og sletting, så ingenting kan forsvinne. Kontrollen `owner-approval` er fjernet og må ikke lenger kreves under Settings → Rules.
2. **Velg adresse.** Enten bli på dagens adresse, eller la portalen få sin egen. Det siste er tryggest.
3. **Opprett det private repoet**. Gjort 25. desember: `dragon-isles-references`, og gi Claude og ChatGPT tilgang til bare det.
4. **Lag en GitHub-nøkkel** som bare gjelder det repoet, med «Contents: Read and write» og utløpsdato. Lim den inn i portalen, aldri i en chat.

## Grenser

- Rundt 5 000 små oppføringer er taket for én synkronisering, fordi GitHub teller forespørsler. En oversikt over alle drager bør derfor være én fil, ikke én oppføring per drage.
- Slettede filer blir liggende i historikken til det private repoet.
- Bilder kan inneholde sted og tid fra telefonen. De lagres uendret i det private repoet.
