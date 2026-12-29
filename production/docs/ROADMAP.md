# Veikart

## Vurdering av planen

Retningen er riktig. Prototypen er en uke gammel, så koden er billig å legge fra seg. Det som var dyrt, er innholdet, balansen, feilene vi fant og testene. Det tas med.

Fire ting bør justeres, og alle er **forslag**:

1. **En ny start fjerner ikke rot av seg selv.** Prototypen fikk fem kampmotorer på fire dager fordi hvert forsøk fikk sin egen kopi. De viktigste reglene i [TECHNICAL_LESSONS](TECHNICAL_LESSONS.md) kontrolleres derfor av maskin fra første dag. Resten er opp til den som ser over.
2. **Én drage helt ferdig først.** Classic tas fra fil til godkjent voksen, ungdrage og baby med blikk, munn og lyd. Alt vi ikke har løst, dukker opp der. Deretter Strider, som viser gjenbruk, og Wyvern, som viser en ny riggfamilie.
3. **En liten kampprøve hører til fase 3.** To drager som biter hverandre, er nok til å se om bevegelse, treffpunkt og kamera henger sammen. Kampreglene venter til fase 4.
4. **Fjorten laboratorier og fjorten roller er for mange nå.** Vi begynner med [fem steder](DEVELOPMENT_CENTER.md), der tre er i bruk, og [fem ansvar](../AGENTS.md).

**1000 arter i tre stadier gir 3000 former.** AI-ene kontrollerer arkitekturer, deler og drakter underveis. Eieren kan se gjennom grupper og omgjøre enkeltvalg.

## Status

Ingen fase er ferdig. Det som står under «Gjort», er kontrollert.

| Fase | Status | Gjort | Gjenstår |
| --- | --- | --- | --- |
| 0. Kunnskap | Nesten ferdig | Gjennomgang av prototypen, erfaringsbibliotek, ferdigheter og onboarding | Eierens spilltilbakemeldinger, svar på åpne spørsmål |
| 1. Fundament | Startet | Struktur, streng typesjekk, lint, regler, tester, asset-standard, hurtigtest | Prøvemiljø og videre lagring av store filer |
| 2. Dragon Factory | Startet | Tre drager rigget med felles bevegelser som prøve | Se portene under |
| 3. Playground | Startet | Første side med bevegelse, 1 til 10 drager og ytelsesmåling | Løp, flukt, sving, treff, søvn, personlighet, kampprøve |
| 4. Kamp | Ikke startet | | Venter på fase 3 |
| 5. Lite helt spill | Ikke startet | | Venter på fase 4 |
| 6. Verden og systemer | Ikke startet | | Venter på fase 5 |
| 7. Innhold | Ikke startet | | Venter på at fase 2 er bevist |

## Hva hver fase må oppfylle

En uavhengig kontrollør kan godkjenne en fase når alle krav er dokumentert. Ekte telefonmålinger og spillertester krever faktiske resultater. Manglende bevis føres som gjenstående arbeid. Eieren avgjør vesentlige endringer av spillvisjonen og offentlig lansering.

### Fase 0

- [x] Alle store deler av prototypen har fått en vurdering med kilde.
- [x] Pågående modellarbeid er sikret utenfor midlertidige arbeidsområder.
- [ ] Eieren har svart på spørsmålene i [GAME_VISION](GAME_VISION.md).
- [ ] Eierens tilbakemeldinger på kamp, avl og øy er skrevet ned.

### Fase 1

- [x] `npm run check` går på under ett minutt.
- [x] En ødelagt drage blir stoppet av kontrollen. Fjernes en av reglene, feiler en test.
- [x] Hurtigtesten er grønn på GitHub.
- [x] Fundamentet og Dev Studio ligger i [samme utviklingsrepo](REPOSITORY.md).
- [ ] Et prøvemiljø finnes på egen adresse, atskilt fra dagens spill.
- [x] En ny AI uten forkunnskap finner fram bare fra repoet. Prøvd to ganger 25. desember, med og uten mulighet til å kjøre kommandoer.
- [ ] ChatGPT har tatt et lite oppdrag bare ut fra `AGENTS.md` og `NOW.md`.

### Fase 2

Metoden er bevist når:

- [ ] Classic har bestått teknisk og uavhengig visuell kontroll som voksen, ungdrage og baby, med bevegelser.
- [ ] Strider bruker de samme bevegelsene uten egne nøkkelbilder. Det må bekreftes i den ferdige modellen.
- [ ] Wyvern virker i sin egen riggfamilie.
- [ ] En ny vinge, hale og horn er byttet på minst to kropper uten synlig skjøt.
- [ ] Én kropp er kledd i tre elementer, og en uavhengig kontrollør kjenner igjen både kropp og element.
- [ ] Blunk og munn er løst, eller valgt bort av eieren.
- [ ] Ytelse er målt på eierens telefon, og grensene i [ASSET_STANDARD](ASSET_STANDARD.md) er satt etter det.
- [ ] Tidsbruk og kreditter per drage er målt, ikke anslått.

### Fase 3

- [ ] Alle godkjente drager kan ses fra alle vinkler i alle bevegelser på telefon.
- [ ] To drager kan angripe hverandre med riktig avstand, treffpunkt og reaksjon.
- [ ] To drager i samme arkitektur oppleves som ulike personligheter.

### Fase 4

- [ ] Én motor brukes av spill, server og laboratorium, og samme frø gir samme kamp.
- [ ] Eieren har spilt minst ti kamper på telefon og vil spille flere.
- [ ] Seks drager og effekter holder bildefrekvensen som ble satt i fase 2.
- [ ] En kamp fra en feilmelding kan spilles av på nytt.

### Fase 5

- [ ] En ny spiller klekker, steller, navngir og kjemper med en drage uten forklaring.
- [ ] Spillet virker uten nett og etter en oppdatering uten tapt fremgang.
- [ ] Første oppstart på mobilnett er målt og vurdert mot dokumenterte ytelseskrav.
- [ ] Dokumentene stemmer med det som er bygget.

### Fase 6 og 7

Foreløpige porter. De gjøres konkrete når fase 5 er spilt.

- [ ] Hvert nytt system bruker den samme kjernen, dataformatene og lagringen.
- [ ] En ny art kan legges til uten endring i koden.
- [ ] Eieren kan se over tjue arter på én økt.
- [ ] Kvaliteten på art nummer 50 er godkjent mot art nummer 5 side om side.

Ingen masseproduksjon av drager før fase 2 er godkjent.

## Avhengigheter

```
Eierens svar ─► avl og arter ─► innhold
Måling på telefon ─► grenser ─► nye modeller i stort antall
Classic ferdig ─► Strider og Wyvern ─► delebytte ─► flere arkitekturer
Playground ─► kamp ─► lite helt spill
Felles kodebase ─► prøvemiljø ─► publisering
```
