# Dragon Isles · Blenderverksted 0.2

## Første gang på Windows

1. Velg **Pakk ut alle**. Behold mappen på en lokal disk utenfor Git, OneDrive og Google Drive. Du trenger Windows, Python 3.11 eller nyere og Blender med Cycles.
2. Dobbeltklikk på **START.cmd** i den utpakkede mappen. Windows kan skjule filendelsen. Bruk vanlig brukerkonto. Ingen pakker lastes ned. La sikkerhetsinnstillingene stå som de er.
3. Et kommandovindu viser fremdriften. En lokal side åpnes i nettleseren. Etter første jobb står det hvilken enhet Blender valgte. OPTIX og CUDA betyr at Cycles fullførte med den valgte NVIDIA-innstillingen. CPU betyr at prosessoren gjorde jobben. Tallet i sekunder måler behandlingen i Blender. Belastningsprosent er ikke målt.
4. Se etter **6 ferdige og 0 parkerte**. Prøv **NY-JOBB.cmd** for å legge til en jobb mens køen går. Den samme oppskriften gir samme form. Start på nytt for å fortsette etter avslutning. Bruk Ctrl+C i køvinduet når du vil stoppe. Et avbrutt forsøk telles med.

Første start lager én vinge og ett horn for hver alder, uten drage. Baby har to membranfelt, ung og voksen har tre. De to eldste vingene er i samme familie. Bildene har individuell målestokk. Sammenlign med den faktiske kroppen og i bevegelse før en eventuell produksjonsbeslutning. Ingen deler er montert eller godkjent.

## Bruk Codex når du ønsker det

Køen virker alene. Etter første start kan du åpne mappen som inneholder START som et lokalt prosjekt i Codex på samme PC. Opprett en ny samtale fra prosjektet. Godkjenn kun prosjektet hvis du stoler på filene. Åpne mappen igjen etter oppstart hvis den allerede var åpen. Prøv følgende melding.

```text
Bruk dragon_isles og hent status. Hvis køen er aktiv, legg inn wing for baby én gang. Vent til den er ferdig og hent hero, front og side via preview. Sjekk om membranen følger ribbene og om tommelen er tydelig i liten størrelse. Gi én anbefaling. Ikke endre eller publiser noe. Hvis verktøyet mangler, kontroller lokal prosjektmappe og MCP-konfigurasjon før du gjør noe mer.
```

I den utpakkede pakken lager START en prosjektlokal `.codex/config.toml` med stiene til Python og bridge.py. En eksisterende fil bevares. Unngå å flytte mappen etterpå. Ingen endring av kontoen eller globale innstillinger. Hvis klienten ikke leser lokale prosjektinnstillinger, kan lokal Codex bruke kommandoene under. Mobilbruk krever at Codex er koblet til riktig PC og prosjekt. Maskinen må være våken og vinduet med køen må stå åpent.

Tre lokale MCP-verktøy via standard inn- og utstrøm gir status, kølegging av de seks formprøvene og bilder fra ferdige formprøver. Når klienten ber om et bilde, blir det sendt til klienten og kan inngå i AI-samtalen. Ingen tilgang via disse verktøyene til valgfrie skript, lokale stier, private inspeksjonsbilder eller originale modellfiler. Andre klientverktøy har egne tilganger.

## Hvis noe stopper

- Åpne `%LOCALAPPDATA%\DragonIsles\BlenderStation-v02` i Filutforsker. Åpne index.html for oversikten. Sjekk tidspunktet nederst. Ved bråstopp kan siden vise gammel status.
- Hvis Blender ligger utenfor standardmappene, angi hele filnavnet til blender.exe i BLENDER_EXE for økten eller bruk --blender. Kontroller Python-versjonen dersom START ikke finner Python. Bruk kun en kjent installasjon.
- En jobb får opptil tre forsøk. Se i attempts under jobbens ID og forsøk. Åpne blender.log lokalt. Loggen kan inneholde lokale stier. Del bare selve feilmeldingen. En konflikt med en eksisterende resultatmappe parkeres uten å endre resultatet.
- Resultatene ligger i outputs, én mappe per jobb. Arkiver manuelt ved behov. Køen rydder aldri bort modeller. Gamle køer fra 0.1 importeres ikke, siden de kunne angi skript.

## Til den som arbeider med prosjektet

Fra mappen til worker.py med Python 3.11+ kan du kjøre disse kommandoene. Bruk enten py eller python. START i repoet lager ingen MCP-konfigurasjon. I en allerede konfigurert klient kan bridge.py kjøres med python -I og absolutt filnavn.

```sh
python -I worker.py status
python -I worker.py add wing adult --priority 20 --size 768
python -I worker.py run --device auto --threads 6 --once
python -m unittest discover -v
```

Kjør run uten --once for å lytte videre. Velg gpu for å kreve GPU eller cpu for en ren prosessortest. Start med auto. Jobben kjøres av én isolert Blender-prosess i opptil 900 sekunder. Nye jobber går før nye forsøk. Høyest prioritet går først ved likt antall forsøk. Visningen viser de 100 nyeste jobbene. Filene er lokale og tjenesten har ingen åpen nettverksport, innlogging, autostart eller kobling til en ekstern kø.

Til kontroll av eksisterende modeller kan du bruke `python -I worker.py inspect classic-baby-base@3 CACHE`. Erstatt CACHE med den lokale Smart Sync-mappen som inneholder GLB med SHA-256 som filnavn. Nøyaktig nøkkel, størrelse og filavtrykk må stemme med registeret. I ZIP-pakken følger et begrenset registerutdrag, uten modeller. Inspeksjon leser en verifisert kopi, teller klipp og bein og gjengir importert positur. Delte teksturkanter kan gi åpne kanter ved import. Antallet alene sier ikke om modellen har hull. Ingen endring av drage, rigging eller avledet del. Sjekk alltid gjeldende eiersvar på eksakt fil i Studio før eventuell gjenbruk.

Formprøvene er redigerbare i model.blend. De eksporteres som study.glb og importeres på nytt før visning. Tre bilder, målinger og kontrollsummer i report.json følger hver levering. Prosessen verifiserer antall trekanter og nett, samt lukkede kanter før eksport. Den tester ingen animasjoner, kollisjoner med kroppen eller ytelse på mobil. Vurder silhuett, proporsjoner, feste og bevegelighet separat. En ny familie krever en ny oppskrift og visuell kontroll.

Testet i Linux med Blender 4.3.2 og CPU. Kontroller Windows, Blender-versjon, GPU og faktisk tilkobling til Codex på målmaskinen. Ingen nye Tripo-bestillinger, godkjenninger eller endringer i Dev Studio.
