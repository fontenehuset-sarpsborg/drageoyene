# Det koden har lært oss

Gjennomgått 25. desember 2026 på `8f383c0`. Tallene er **sett** hvis ikke annet står.

## Antakelser som ikke stemte

| Vi trodde | Faktisk |
| --- | --- |
| React er i bruk | Nei. Spillet lager HTML som tekst. Portalen har en egen liten hjelper. |
| PostHog er i bruk | Nei. |
| TypeScript passer på oss | Typene blir fjernet, aldri sjekket. Et forsøk med streng sjekk ga 472 feil. |
| Kildekode og publiserte filer er adskilt | Nei. `docs/` er begge deler. 32 bygde filer er sjekket inn. |

## Kjente feil i prototypen

- Vennekamp på server kjenner 24 av 50 arter (`supabase/functions/duel/game.mjs`).
- Lagring med ukjent versjonsnummer gir en ny, tom lagring (`readLocal` i `docs/app.mjs`). En gammel klient kan dermed skrive over nyere data.
- Databasen kan ikke gjenskapes bare fra migreringene.
- Vennekamp krever ikke innlogging, og serveren sjekker ikke om spilleren eier laget.
- Portrettarket er én rad. 1000 arter gir et bilde på 144 000 piksler, som nettlesere ikke kan vise.
- Spill og portal deler nettadresse. En feil i spillet kan dermed lese det portalen har lagret i nettleseren.
- Kamptegningen tåler bare modeller uten teksturer (`src/lab/arena/actors.ts`), så de nye dragene kan ikke settes rett inn der.

De åpne sakene K01 til K14 står i `KNOWN-ISSUES.md`.

## Regler vi tar med oss

1. **Én kilde.** En regel eller et tall finnes ett sted, delt av klient og server.
2. **Data, ikke unntak.** Trenger en drage noe spesielt, får dataformatet et felt.
3. **Kjernen er ren.** Frø og tid kommer utenfra. Sjekkes av `npm run boundaries`.
4. **Bygde filer sjekkes ikke inn.**
5. **Tester teller ikke arter.** De sier noe om alle arter, ikke at det er 50.
6. **Ukjent lagring røres ikke.** Den åpnes skrivebeskyttet, og spilleren får beskjed.
7. **Lesbare linjer.** 502 linjer i prototypen er lengre enn 200 tegn. Formatering er automatisk nå.
8. **En tegning på skjermen er ikke bevis.** Åpne siden, se på bildet, og prøv på en telefon.

## Lærdom om modeller

- Tekst alene til Tripo ga feil kropp og matte farger. Fire referansebilder ga riktig form.
- Ord som stein og sandstein ga grå drager.
- Tripos GLB kan ikke åpnes i portalen. Eksporter som FBX med innebygde teksturer.
- FBX-materialer må gjøres om til matte materialer, ellers får dragen et grått slør.
- Modellene er ett tett skall med 20 000 trekanter. Automatisk rigging virket uten håndarbeid på vektene. Klippingen mellom manke og vinge måtte rettes flere ganger.
- Der manke og vinge har vokst sammen, følger de hverandre. Verktøyet klipper dem fra hverandre, men Titan får fortsatt litt strekk. Neste referansebilder må ha luft mellom dem.
- Vinger klippet ut av en ferdig modell får frynsete kanter. Deler som skal byttes, må lages som egne deler.
- Fargebytte ved å dreie kulør virker på kroppen. Buken på Classic ble farget med, så det trengs en maske for hvilke områder som er hva.

## Tester

Prototypens 48 og 483 regeltester besto da de ble kjørt i gjennomgangen. De er verdifulle som fasit for regler. 23 av 48 nettleserskript kjører på GitHub. Flere commits handler om å stabilisere venting i nettlesertester, så produksjonen skal ha få og korte slike tester.
