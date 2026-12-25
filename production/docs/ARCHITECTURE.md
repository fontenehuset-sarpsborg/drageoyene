# Teknisk oppbygning

Alt her er **forslag** som er lagt til grunn i fundamentet. Bare det som er merket «finnes», er laget.

## Lagene

```
data        arter, arkitekturer, angrep, balanse       (JSON, kontrollert ved lesing)
  │
core        regler: (tilstand, valg, frø) → ny tilstand   ingen skjerm, klokke eller nett
  │
  ├── server      kjører core på nytt og eier resultatet
  ├── game        skjerm, lyd og meny
  └── studio      Playground og laboratorier
assets      leser, kontrollerer og laster dragefiler
```

Avhengigheter går bare oppover mot `data`. `npm run boundaries` stopper at `core` tegner, leser klokka eller når nettet, og at `src` nevner en arkitektur ved navn. Resten av pilene holdes av gjennomgang inntil de delene finnes.

| Del | Mappe | Status |
| --- | --- | --- |
| Frø til tilfeldighet | `src/core/random.ts` | Finnes |
| Riggfamilier og arkitekturer | `src/dragons` | Finnes |
| Kontroll og manifest | `src/assets` | Finnes |
| Playground | `apps/playground` | Finnes |
| Regler, spill og server | | Fase 4 og 5 |

## Kamp som kan gjentas

- En kamp er frø, lag, versjon av spilldata og en liste med valg. Mer lagres ikke.
- Samme fire ting gir alltid samme kamp. En feilmelding fra en spiller kan derfor spilles av på nytt.
- Motoren bruker hele tall der det går, så telefon og server regner likt.

## PvP

- Serveren eier frøet, klokka og resultatet. Klienten sender bare valg.
- Spilleren må være innlogget, og serveren sjekker at spilleren eier laget.
- Hvert trekk har et løpenummer, så det ikke kan sendes to ganger.
- Styrke jevnes ut i PvP, slik Arena gjør i prototypen.

**Sett** i prototypen: omspilling på server virker for Daily. Vennekamp mangler innlogging og eierskap.

## Versjonerte spilldata

- Hver utgave av `data` får et fingeravtrykk. Kamper, lagringer og målinger noterer hvilken utgave de brukte.
- En art kan endre tall mellom utgaver, men aldri ID.
- En lagring har versjonsnummer og en rekke små oppgraderinger. Ukjent versjon åpnes skrivebeskyttet.

## Supabase

Beholdes som plan for innlogging, lagring og PvP. Ingen database er opprettet, og prototypens er ikke rørt. Når den trengs i fase 5:

- Nytt prosjekt, atskilt fra prototypen. **Krever eierens ja.**
- Tabellene lages bare av migreringer, så alt kan bygges opp fra null.
- Tilgangsregler per rad og revisjonslås tas med fra prototypen.
- Ett individ er én rad, ikke én stor lagringsfil per spiller.
