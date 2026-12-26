# Push fra GitHub Actions

Bruk Studio fra hjemskjermen på iPhone. Gå til Kommentarer → Pushvarsler med den private mappen koblet til. Vent til synkroniseringen er ferdig.

1. Trykk «Kopier ny sendernøkkel» én gang. Den lages på enheten. Den skal aldri i en fil, chat, logg eller vanlig GitHub-variabel.
2. I det private referanserepoet åpner du Settings → Secrets and variables → Actions → New repository secret. Bruk navnet `STUDIO_PUSH_KEYS`, lim inn i Secret og trykk Add secret. Kopier deretter en ufarlig tekst for å erstatte innholdet på utklippstavlen.
3. Åpne Actions → Studio push → Run workflow på main med valget setup. Dette publiserer bare offentlige nøkler i den private mappen. Ikke bytt ut en eksisterende nøkkel. Ved avvik må eieren planlegge nøkkelbytte og nye abonnementer.
4. Etter grønn kjøring åpner du Studio igjen. Vent til synkronisering og åpne Pushvarsler på nytt. Velg hendelser, trykk «Slå på pushvarsler» og velg Tillat. Vent på at abonnementet blir delt. Første registrering utløser et prøvevarsel. For flere enheter gjenta bare dette steget.
5. Ekstra test kan sendes fra samme arbeidsflyt med valget test til registrerte enheter. Velg «Slå av på denne enheten» for å melde deg av.

Ingen PC må kjøre. Kjøring bruker private Actions-minutter. Oppdateringer fra agenter må være sendt til privat main med ordinær skrivetilgang. Arbeidsflyten leser svar i workspace/thought, status done eller failed i agents og modellmeldinger i studio-events. For en modell klar i Asset Pipeline, skriv én ny privat JSON-fil i studio-events med unik versjon i filnavnet og innhold `{"kind":"model","state":"ready"}`. Dette er et signal fra produksjonen og aldri et eiersvar. Endringer i offentlig spillrepo alene lager ikke varsler. Levering kan bli forsinket av GitHub og telefonens varselinnstillinger. Kjør aldri en lokal sender samtidig.
