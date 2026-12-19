# Drageøyene – Vindfarerne

Gratis PWA med 12 originale dragearter, 12 kampanjenivåer, deterministiske hybrider, fellesarena og offline-støtte. Ingen mikrotransaksjoner, reklame, energisystem eller tilfeldige kjøp.

## Kjør lokalt
```sh
npm ci
npm run build
npm test
python3 -m http.server 8080 --directory docs
```

## GitHub Pages
I repository Settings → Pages, velg Deploy from a branch, main, /docs. HTTPS er nødvendig for installasjon og push. Repoets synlighet/abonnement avgjør om Pages er tilgjengelig. Ikke endre synlighet uten eiers samtykke.

## Supabase
Prosjekt: rdxcxruoqluttdgrmugh. Kun en offentlig publishable key ligger i docs/cloud-config.mjs. Ingen hemmelige nøkler skal inn i GitHub.
1. Kontroller eksisterende tabeller; kjør schema.sql i SQL Editor for dette prosjektet.
2. Deploy supabase/functions/game-api med Supabase CLI eller MCP. Den har egen tokenvalidering med auth.getUser, og egen cron-secret-verifikasjon. verify_jwt=false er nødvendig for cron-kallet; klientens JWT kontrolleres inne i funksjonen. Endre ikke til en ubeskyttet funksjon.
3. Supabase Authentication → URL Configuration: Site URL https://fontenehuset-sarpsborg.github.io/drageoyene/ og samme redirect URL. Oppsett av e-postbekreftelse og SMTP etter behov.
4. Test registrering, innlogging, lagring på to enheter og resultatliste. Skysynkronisering bruker RLS, egen kontosave og optimistisk revisjonskontroll. Daglig resultatliste replayer trekk på serveren; klientens poengverdi stoles ikke på.
5. Push: sett VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_CONTACT og DAILY_CRON_SECRET i Edge Function Secrets (ikke i Git). Opprett en Supabase Cron HTTP-jobb som gjør POST på game-api/send-daily med Authorization Bearer + cron-secret lagret sikkert, ikke i offentlig kode. Varsler er frivillige; åpne en installert PWA. Verifiser levering på iOS/Android. Denne funksjonen prosesserer maks 100 abonnement per kall; større distribusjon krever kø/batching.

Kampanje kan spilles uten Supabase; registrering, skyprogresjon, resultater og push krever at Supabase-oppsettet er fullført. Kampanjefremdriften er en klientstyrt personlig save og brukes aldri til konkurransestyrke. Global konkurranse er verifisert, men ikke botbeskyttet. Skjemasikkerhet og integrasjon må testes mot faktisk prosjekt før offentlig lansering.
All balanse styres fra docs/game.mjs, og den identiske motoren i supabase/functions/game-api/game.mjs skal oppdateres samtidig.
