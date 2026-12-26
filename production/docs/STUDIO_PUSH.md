# Varsler i Dev Studio

Push er valgfritt. Én Mac eller PC med Node 24 og Git leser nye meldinger fra den private mappen hvert minutt mens senderen kjører. Den må ha nett. Telefonen trenger ikke holde Studio åpent. Senderen bruker nettleserens push-tjeneste og gjør ingen AI-kall. Det vises bare en kort, fast tekst på låseskjermen.

## Første gang

Kjør fra roten til spillprosjektet på en betrodd maskin. Bytt ut `<privat-mappe>` med roten til den lokale Git-kopien av `dragon-isles-references`, som skal være oppdatert på `main` og koblet til riktig privat `origin`. Ikke bruk en synkronisert mappe for nøklene.

1. Kjør `node studio/development-center/push.mjs init <privat-mappe>`. De hemmelige nøklene lagres bare under `~/.dragon-isles-push/` i brukerens hjemmemappe. Ikke del dem. Oppsettet nekter å overskrive en eksisterende sender.
2. Del **bare den offentlige konfigurasjonsfilen** i det private repoet. Kjør derfra `git add -- workspace/pushdevice/push-config.json`, så `git commit -m "Register Studio push sender" -- workspace/pushdevice/push-config.json` og `git push origin main`.
3. Åpne Studio fra hjemskjermen på iPhone. Sørg for at den private mappen er koblet til og synkronisert. Åpne **Pushvarsler**, velg hendelser og gi tillatelse. Om oppsettet akkurat er kommet inn, lukk og åpne panelet igjen. Nettleserens abonnement krypteres før det deles med den private mappen.
4. Når abonnementet er synkronisert, kjør `node studio/development-center/push.mjs test <privat-mappe>` fra spillprosjektet. Dette sender et prøvevarsel til alle registrerte enheter. At tjenesten tok imot meldingen bekrefter ikke visning på telefonen.
5. Start `node studio/development-center/push.mjs watch <privat-mappe>`. La prosessen stå åpen. Første avlesning registrerer dagens status uten å sende gamle hendelser. Ctrl+C stopper den. Start den igjen etter omstart av maskinen.

Samtidige hendelser samles per type. En tolkning til vurdering eller et spørsmål åpner svarene i Studio. Fullført eller mislykket oppdrag åpner oversikten. Varsler avhenger av at agentene skriver status. Velg «Slå av på denne enheten» for å stoppe abonnementet. Ved utløpt abonnement, slå av og på igjen. Ingen levering er garantert når senderen er av, eller ved nettfeil. Prøv først på én enhet. Den fysiske telefonen og faktisk levering må bekreftes etter oppsett.
