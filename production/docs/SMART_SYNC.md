# Smart Sync 1.0 – felles assetflyt

Beslutning 26. desember 2026 (eierens bestilling, konkret utforming ved ChatGPT): lokal, lesende modellcache i eksisterende Dev Studio; behold GitHub som felles register og beslutningshistorikk. Google Drive er et privat bibliotek for tunge kildefiler, ikke en ny godkjenningsdatabase.

## Kontrakten for Claude, ChatGPT og lokal produksjon

- Les `production/NOW.md` og `production/data/assets.json` først. Knytt en referanse til `id@version` **og** SHA-256. «Nyeste» i katalogen er en prøve man kan se, ikke nødvendigvis godkjent for gjenbruk.
- Publiser en uforanderlig GLB og rapport først i privat område. Bruk eksisterende register, PR og kontroll. Ikke endre en eldre fil eller et eiersvar. Ikke opprett et parallelt register i Google Drive.
- Bruk hver sin gren og arbeidsmappe. Før du bygger på en annen asset skal det virkelige eiersvaret på nøyaktig versjon være kontrollert i Asset Pipeline. Smart Sync gir aldri slik tillatelse.
- Google Drive-mappen er privat. `Source Assets`, `Blender Projects`, `Processed Assets`, `Production Outputs`, `Incoming` og `Archive` har hver sine formål. For en verifisert kopi brukes `Processed Assets/files/<sha256>.glb`. Filer i Incoming er aldri godkjent bare fordi de synkroniseres. Ikke legg mappe-ID, nøkkel, lokal sti eller originaler i det offentlige repoet.
- Skytjenestene Claude og ChatGPT må få sin egen autoriserte tilgang; en ChatGPT Drive-kobling er ikke en generell API-nøkkel for portalen, Claude eller en PC. I denne fasen henter nettappen de private GLB-filene via eksisterende GitHub-kobling. Google Drive nås lokalt via Drive for desktop når brukeren selv har koblet til sin konto.

## Nettappen

Dashboard kan bruke en lokal kopi av det publiserte, ikke-private modellregisteret på første åpning. Nettversjonen sjekkes straks i forgrunnen. Automatisk modellnedlasting starter når den private koblingen er åpen, og sjekker igjen når appen er i bruk. Den er adskilt fra opplasting av notater og godkjenninger. Det som allerede finnes i IndexedDB hopper over nedlasting. Smart Sync leser først den private filoversikten og henter derfra eksakt Git-blob; manglende originaler står som ventende uten filforespørsel. Bare riktig filstørrelse og SHA-256 lagres. Fullt lager eller feil stopper aldri visning av eksisterende filer. Versjoner og refusjoner logges ikke som eiersvar.

Innstilling under Lagring og sikkerhetskopi:
- Smart (standard): fokus, forrige fokusversjon og et utvalg aktive modeller, høyst åtte unike filer og totalt 32 MiB planlagt.
- Alle aktive 3D-modeller: alle siste ikke-arkiverte revisjoner. Én fil om gangen, høyst 12 nedlastingsforsøk per runde, rullerende rekkefølge så manglende filer ikke holder resten tilbake, begrenset mengde per runde og etter ledig plass. Dette er **ikke** et løfte om å kunne lagre hele biblioteket på enhver telefon.
- Kun ved behov: ingen automatisk nedlasting. Ordinær henting beholdes.

Lokal cache har ingen originaler som eneste kopi, og telefonen kan fjerne den. Den eksisterende oppryddingen kan fjerne urefererte eldre cachefiler; nåværende utvalg og en mulig verifisert forgjenger til en ufullstendig erstatning er beskyttet. Modellhistorikken forblir i GitHub. Å koble fra GitHub fjerner ikke filer som allerede er lagret på enheten; bruk derfor bare en egen låst enhet. Åpnet app kan lese lokale filer uten nytt modellsøk, men nettleserarbeidere kjører ikke garantert når telefonen er lukket. En fullstendig offline oppstart av hele appen er **ikke** innført; portalen har fremdeles sin nettverksbaserte app-skal.

## Mac og jobb-PC

Når eieren har godkjent maskinen, installer Drive for desktop og velg lokalt tilgjengelig mappe under den private kontoen. Opprett en separat, lokal cachemappe utenfor Drive. Ingen åpen port, server eller fjernstyring trengs for denne prøven.

Fra oppdatert GitHub-arbeidskopi, med Node 24:

```sh
node studio/development-center/smart-sync-worker.mjs --source "/path/to/Processed Assets/files" --cache "/path/to/existing-local-cache" --mode full
```

Bruk reelle lokale stier bare på maskinen (ikke i en chat, Git eller logg). På Windows er kommandoen lik med Windows-stier. Kilde- og cachemappen må finnes og være adskilte. CLI kan også lese den lokale private repoets `files`-mappe. Den leser gjeldende register i arbeidskopien, kopierer bare verifiserte bytes, og hopper over filer som allerede er riktige. En konflikt rapporteres uten overskriving. Skriv aldri resultater tilbake i kildemappen herfra.

Jobbkø, identitet per maskin og autentisert, utgående arbeidshenter kommer som eget oppdrag etter eierens godkjenning og maskintest. Ikke kjør vilkårlige kommandoer eller installasjoner fra Drive. Ikke overfør en privat nøkkel til en jobbmaskin. Ingen faktisk Google Drive-migrering, fysisk telefon, jobb-PC eller Claude Drive-tilgang er verifisert av denne endringen.

## Kontroll

```sh
node --test studio/development-center/smart-sync.test.mjs
npm run devcenter:check
```

Arbeidet endrer verken spill, rigging, assetregisterets data eller godkjenning. Alle videre endringer i Smart Sync må beholde disse grensene.

## Kontroll ved modellslipp

Bruk en egen lokal jobbmappe utenfor synkronisert område per forsøk. Hent bare eksakte inndata. Behold kilden og lever ny versjon. To maskiner må aldri skrive i samme Blender-fil. Drive for desktop, frakoblet tilgjengelighet og kjøring av worker må kontrolleres separat på hver godkjente enhet. En tilgjengelig kommando sier ingenting om hva som kjører.

Sammenlign registerversjoner og leverte visninger med privat standardgren og Drive ved hjelp av størrelse og SHA-256. Registrer også rigg, oppskrift, originale teksturer, kilde og Blender-versjon i privat overlevering. Skill mellom kontrollert kopi i Processed Assets/files, Incoming, bare arkiv og ikke kontrollert. Kontroller innholdet ved uttrekk til en tom jobbmappe. Ikke anta datatap ved annet navn eller manglende løs fil. Lag en avviksliste før en eventuell separat kopiering. Behold begge ved konflikt. Gjenta etter hver ny levering.
