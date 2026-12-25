# Dragon Isles, felles regler for alle AI-er

Les [NOW.md](NOW.md) først. Der står hva som pågår og hva neste oppgave er. Åpne så bare de dokumentene oppgaven trenger, fra [oversikten](docs/README.md).

Snakk norsk med eieren, kort og uten faguttrykk. Kode, filnavn og spillet er på engelsk.

## Aldri uten eierens ja

- Bruke kreditter eller penger. Oppgi prisen først.
- Godkjenne en modell, et design eller en fase.
- Slette, overskrive eller flytte originaler, repoer eller lagrede data.
- Endre prototypen, spillernes data eller databasen.
- Publisere noe nytt, eller legge private filer i et offentlig repo.
- Slå sammen en pull request.

Aldri i det hele tatt: nøkler eller hemmelige lenker i kode, logg eller chat. Fjerne en test for å få grønt. Si at noe er testet når det ikke er det.

## Slik jobber vi

1. Én oppgave, én gren, én liten pull request. Åpne pull requesten som utkast med en gang, og skriv hvilke filer du tar. Se på åpne pull requester før du begynner, så to ikke tar det samme.
2. Meld fra i Kontoret når du starter, bytter arbeid, venter og er ferdig. Kommandoen står i [prototypens regler](../AGENTS.md#kontoret-meld-hva-du-gjør).
3. Kjør `npm run check`. Se på det du har laget, ikke bare på testene.
4. Start beskrivelsen av pull requesten med ett kort avsnitt på norsk. Skriv hva som er prøvd, hva som ikke er prøvd, og hva som er neste steg.
5. Oppdater `NOW.md`. Nye beslutninger føres i [DECISIONS](docs/DECISIONS.md) med hvem som tok dem.

## Koden

- `src/core` er ren: ingen tegning, klokke, tilfeldighet uten frø eller nett.
- En art eller arkitektur nevnes aldri ved navn i `src`. Forskjeller ligger i `data`.
- En regel eller et tall finnes ett sted.
- Bygde filer og private modeller sjekkes ikke inn.

## Fem ansvar

Én AI kan ha flere, men den som lagde noe, vurderer det ikke alene.

| Ansvar | Spør alltid |
| --- | --- |
| **Arkitekt** | Virker dette med 1000 drager? Finnes det fra før? |
| **Drager** (design, rigging, bevegelse) | Ligner den konseptarket? Kjenner jeg den igjen i svart? |
| **Spill** (kamp, balanse, avl, brukeropplevelse) | Hva føler spilleren? Bryter det kravene i GAME_VISION? |
| **Kvalitet** (filer, ytelse, tester, utgivelse) | Hva er faktisk målt, og på hvilken enhet? |
| **Kritiker** | Hvilken påstand er svakest? Prøv å motbevise den. |

Store oppgaver får en egen kritiker som ikke har sett arbeidet bli til.
