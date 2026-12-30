# Push fra GitHub Actions

Bruk Studio fra hjemskjermen på iPhone. Gå til Kommentarer → Pushvarsler med den private mappen koblet til. Vent til synkroniseringen er ferdig.

1. Trykk «Kopier ny sendernøkkel» én gang. Den lages på enheten. Den skal aldri i en fil, chat, logg eller vanlig GitHub-variabel.
2. I det private referanserepoet åpner du Settings → Secrets and variables → Actions → New repository secret. Bruk navnet `STUDIO_PUSH_KEYS`, lim inn i Secret og trykk Add secret. Kopier deretter en ufarlig tekst for å erstatte innholdet på utklippstavlen.
3. Åpne Actions → Studio push → Run workflow på main med valget setup. Dette publiserer bare offentlige nøkler i den private mappen. Ikke bytt ut en eksisterende nøkkel. Ved avvik må eieren planlegge nøkkelbytte og nye abonnementer.
4. Etter grønn kjøring, vent på synkronisering i Studio. Åpne Pushvarsler, velg hendelser og trykk «Slå på pushvarsler». Gjenta dette på hver enhet. Første registrering og manuell test sender ingen melding.
5. Velg «Slå av på denne enheten» for å melde deg av.

Stille kl. 22–07 i Europe/Oslo, også ved skifte mellom sommer- og vintertid. Både senderen og telefonen kontrollerer tiden. Kun saker som venter på eieren kan varsle. Det gjelder spørsmål og tolkninger på gjeldende revisjon, ventende oppdrag som eksplisitt trenger eieren, og leveranser til vurdering. Ferdig, feil og venting på andre gir ingen beskjed. Sjekk ventelisten for hendelser fra natten.

Den private arbeidsflyten bruker Actions-minutter og eksisterende nøkler. Kjør aldri en lokal sender samtidig. Dersom det offentlige modellregisteret blir oppdatert etter at de private filene og versjonen er levert, trengs et nytt privat signal fra produksjonen. Legg i så fall én ny fil med unikt navn i `studio-events/` med `{"kind":"model","state":"ready","version":"<versjonskortets ID>"}`. En offentlig endring alene starter ingen privat jobb. Et signal gir ingen godkjenning.
