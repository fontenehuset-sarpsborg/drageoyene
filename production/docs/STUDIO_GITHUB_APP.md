# Innlogging i Dev Studio med GitHub App

Pilot, bestilt 30. desember 2026. På en egen enhet velger du Logg inn med GitHub i Lagring, åpner GitHub og godkjenner koden Studio viser. Gå tilbake til samme fane. Senere åpner du den vanlige lenken. Egen nettleserprofil og hjemskjermapp kan ha hvert sitt lager.

## Grenser

- Den offentlige nettadressen gir ingen tilgang til private filer. En enhet får tilgang etter et aktivt valg. En som kan bruke den åpne nettleseren, kan også bruke koblingen.
- Bare én privat GitHub App med enhetsflyt, utløpende brukertilgang, kun Contents read/write og automatisk metadata. Installer bare på den private ressursmappen. Ingen webhook, privat PEM, klienthemmelighet, spilldatabase eller ny konto.
- Godkjenn bare koden du selv ba om i Studio. Koden blir i minnet. GitHub fornyer tilgangen ved bruk. Etter utløpt fornyelse, tilbakekalling eller tømt nettleserlager må enheten godkjennes igjen.
- «Koble fra» fjerner tilgangen fra denne nettleseren. Tilbakekall appen under GitHub → Settings → Applications → Authorized GitHub Apps ved mistet enhet. Nedlastede lokale filer blir liggende. Ikke bruk en delt maskin.
- Behold eksisterende nøkkel og skjermlås for de som allerede bruker det. Koble fra manuelt før et bevisst bytte. Bruk aldri automatisk overgang fra en låst kobling.

## Drift og kontroll

1. Opprett en privat GitHub App for eierkontoen. Bruk Enable Device Flow og installer bare på ressursmappen. GitHub trenger ingen tilbakekallingsadresse for denne flyten. [GitHubs veiledning](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/generating-a-user-access-token-for-a-github-app).
2. Konfigurer funksjonen `studio-device` i prosjektets eksisterende Supabase-miljø med `STUDIO_GITHUB_CLIENT_ID` (offentlig klient-ID, ikke app-ID) og `STUDIO_GITHUB_REPOSITORY_ID` (privat repo-ID). Disse konfigurasjonsverdiene kan bindes ved utrulling. Kontroller eksisterende konfigurasjon før ny utrulling. Ingen verdier i publikumslenken. Funksjonen har egen autorisasjon gjennom GitHub. Den trenger ingen Supabase-bruker eller database.
3. Bruk kun [Studio](../../docs/development-center/#lagring?koble) på den etablerte Pages-adressen. Bare GitHub godkjenner enheter. Funksjonen formidler kortvarige koder og roterende tilgang over HTTPS. Den henter konto- og installasjonsmetadata ved første godkjenning. Den lagrer ingen økter og mottar ingen modellfiler. Innhold går direkte mellom Studio og GitHub.
4. Ved utløp må to faner lese det siste paret under samme nettleserlås før de fornyer. Hvis GitHub alt har byttet paret og svaret går tapt, kan ny godkjenning bli nødvendig. Vis status i Lagring, behold lokale utkast og prøv frakobling og ny innlogging. Bruk samme nettleser ved neste besøk.
5. Med en ny nettleserprofil, prøv [Wyvern](../../docs/development-center/#creator?set=wyvern), godkjenn enheten, lukk og åpne direkte igjen. Kontroller innlasting etter åtte timer og etter frakobling. Aldri godkjenn fremmede koder. Kontroller at bare den valgte mappen er installert. Ved feil på piloten kan man koble fra, bruke tidligere kobling og trekke tilbake GitHub-autorisasjonen.

## Tester

Kjør `node --test qa/studio-device.test.mjs qa/studio-app-login.test.mjs` og `node qa/studio-github-app-mobile.cjs`. Disse bruker simulerte svar, inkludert en manglende modellfil etter godkjent forespørsel. De beviser verken faktisk nedlasting av en privat modell eller innlogging i Safari. Kontroller også eksisterende innlogging, skjermlås og frakobling med `qa/dev-studio-live-mobile.cjs` og `qa/studio-trust-mobile.cjs`.
