# Godkjenninger

Bare eieren kan godkjenne. Det sikres med en signatur fra eierens egen telefon, ikke bare med regler i prosjektet.

## Stegene

| Steg | Hvem flytter det | Hva det betyr |
| --- | --- | --- |
| Idé | Alle | En tanke eller en skisse. |
| Prototype | Alle | Noe som kan prøves. |
| Automatisk testet | En test | En maskin har prøvd den og sett at den ikke stopper. |
| Teknisk validert | Claude eller ChatGPT | En navngitt gjennomgang av hvordan den er laget. |
| Klar for manuell testing | Alle | Eieren kan prøve den. |
| Godkjent av eieren | **Eierens signatur** | Eieren har sagt ja til akkurat dette innholdet. |
| Klar for integrasjon | **Eierens signatur** | Eieren har gitt lov til å bygge den inn. |
| Integrert i hovedspillet | **Eierens signatur** | Eieren har sett den i spillet. |

Tester og gjennomganger er bevis som ligger ved siden av. De flytter aldri de tre siste stegene.

## Slik virker signaturen

- Telefonen lager en nøkkel (passkey). Den hemmelige delen forlater aldri telefonen eller passordtjenesten til eieren.
- Den offentlige delen ligger i `docs/development-center/owner-keys.json`. Med den kan Claude, ChatGPT og GitHub kontrollere en signatur, men ikke lage en.
- Signaturen gjelder et fingeravtrykk av hele versjonen. Endres noe etterpå, gjelder den ikke lenger. Det omfatter også modellfiler og nye felter.
- «Klar for integrasjon» peker på godkjenningen før den. Et steg kan ikke hoppes over.
- Et nei trenger ingen signatur. Det står til eieren signerer på nytt og navngir akkurat det neiet. Klokkeslett avgjør ingenting.
- Et avslag eller en tilbaketrekking kan ikke slettes eller endres gjennom delingen så lenge én enhet kjenner den. Den legger den tilbake, og alle enheter velger neiet.
- Endres kampreglene i laboratoriet, viser portalen at det eieren godkjente ikke lenger er det som spilles.

## Hovedspillet er låst på GitHub

`.github/workflows/frozen-game.yml` kjører `studio/development-center/gate.mjs` fra `main` på hver pull request. Den slår sammen endringen med `main`, uten å kjøre noe fra den, og ser på resultatet.

- Alt i repoet regnes som spillet, bortsett fra mappene som er navngitt i `approval.mjs`.
- En endring i spillet slipper bare inn med signaturen `release`. Den gjelder akkurat de filene og det innholdet, og kan ikke brukes til noe annet.
- Når en nøkkel er registrert, gjelder det samme for selve godkjenningssystemet.

### Godta eller avslå med ett trykk

Under **Mer → Endringer** ligger alle åpne pull requester til `main`, med hva de handler om, om testene besto, og om de endrer spillet eller låsen.

- **Godta:** Ett blikk med Face ID signerer innholdet eieren ser, og låser opp GitHub-nøkkelen for det øyeblikket. Portalen legger inn signaturen, venter på låsen og fletter. Endringer utenfor spillet og låsen trenger ingen signatur, men fortsatt Face ID.
- **Avslå:** Pull requesten lukkes med eierens begrunnelse. Ingenting slettes.
- **Stopper selv:** Hvert steg nevner nøyaktig hvilken commit det gjelder. Kommer det noe nytt inn underveis, eller blir resultatet et annet enn det eieren så, flettes ingenting.

GitHub-nøkkelen lages én gang og gjelder bare dette repoet, med rett til innhold og pull requester. Den ligger kryptert på telefonen og kan bare åpnes med eiernøkkelen. Den kan ikke endre `.github/workflows`, så slike endringer får et siste trykk på GitHub. Den kan heller ikke lage signaturer: Spillet og låsen er beskyttet selv om nøkkelen kommer på avveie. Da kan den stoppes på GitHub under Settings → Developer settings.

Reglene ligger fortsatt i låsen på GitHub, ikke på denne siden. `changes.mjs` er en låst fil.

### Slipp en ferdig endring inn for hånd

1. AI-en åpner en pull request. Kontrollen stopper den og viser en kode.
2. Eieren åpner **Mer → Eiernøkkel** og skriver nummeret. Siden viser filene og den samme koden.
3. Eieren signerer. Teksten limes inn hos AI-en, som legger den i `approvals/pr-<nummer>.json` i samme pull request.
4. Kontrollen blir grønn. Endres én fil i spillet etterpå, blir den rød igjen.

### Registrer nøkkelen første gang

1. Eieren åpner **Mer → Eiernøkkel**, lager nøkkelen og kopierer teksten til Claude.
2. Claude legger den inn i `owner-keys.json` i en egen pull request.
3. Eieren sammenligner de tolv tegnene på telefonen med tegnene Claude oppgir, og fletter inn.

Registrer gjerne to nøkler, for eksempel telefon og datamaskin. Er telefonen mistet, legges `revoked` på nøkkelen, og den andre signerer for endringen. Da gjelder ingen av signaturene til den gamle. Har du bare én nøkkel, må du flette inn den nye som administrator på GitHub. Ingen andre skal kunne det.

## Det kode i portalen ikke kan løse

- **GitHub må kreve kontrollen, og få lov til å starte den.** `main` krever kontrollen siden 24. desember, og eieren tillot arbeidsflyten 25. desember. Prøvd samme dag: En pull request som endret en spillfil ble stoppet, og Studio 4.1 slapp gjennom. Slettes tillatelsen, får kontrollen «startup failure» og ingenting kan flettes. Se [hva eieren må gjøre](STORAGE.md#dette-må-eieren-gjøre).
- **Adressen deles.** Alle nettsider på `fontenehuset-sarpsborg.github.io` kan be telefonen om den samme signaturen. En ondsinnet side der kan vise noe annet enn den ber om. En egen adresse løser det, og bør velges før nøkkelen lages, fordi nøkkelen hører til adressen.
- **Portalen selv kan endres** gjennom en pull request som blir flettet inn. Les derfor endringer i portalen før du fletter.

## For AI-er

Lag, endre eller slett aldri en godkjenning, en eiernøkkel eller noe i `approvals/` som eieren ikke har gitt deg ferdig signert. Skriv aldri «godkjent» om noe som mangler signatur. Legg egne funn som bevis med navnet ditt.
