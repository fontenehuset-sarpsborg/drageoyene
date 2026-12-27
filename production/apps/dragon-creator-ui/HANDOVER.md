# Dragon Creator 2.0, brukerflaten

Status: **utkast, klart for gjennomgang**. Ikke eiergodkjent, ikke slått sammen, ikke koblet til Studio. Bygger på modellversjon `2182ec5d`, uten endringer i modellmotor, modellavtale, modellfiler eller fellesfiler. Alt arbeid ligger i denne mappen. Hva modellene mangler, står i [MODEL_REQUESTS.md](MODEL_REQUESTS.md).

## Hva som er nytt

**Forme.** Dragen får nesten hele skjermen. Nederst ligger bare kategoriene modellen støtter. Et trykk flytter kameraet inn til delen. Skyveknappen hopper aldri til fingeren. Dra fingeren opp fra linjen for finere steg, eller bruk − og +. Før/etter viser samme drage i samme øyeblikk på hver side av en linje.

**Forslag.** Seks forslag om gangen, i seks retninger og tre styrker. Hele dragen, én del eller bare størrelsen. Låste valg røres ikke. Bygg videre på ett, eller gå tilbake til de forrige seks. En kode gir de samme seks igjen. Fem regler hindrer unaturlige kombinasjoner innenfor modellens grenser.

**Mine drager.** Favoritter, mapper, merkelapper, søk og filtre. To drager kan sammenlignes med samme kamera, lys og bevegelse, med liste over forskjeller. Valgte egenskaper kan kopieres. Opptil 20 tidligere versjoner per drage, og hver av dem kan hentes tilbake. Sikkerhetskopi av alt i én fil.

## Bygg og prøv

Fra `production` etter `npm ci`:

```
node apps/dragon-creator-ui/build.mjs <ut.html>
node --test apps/dragon-creator-ui/test/*.test.mjs
node apps/dragon-creator-ui/test/browser.cjs <mappe med modeller> [mappe for bilder] [flow|library|repairs|320x568|360x640|844x390|1280x800]
```

`npm test` tar ikke med disse testene, for det krever en endring i en fellesfil. Kontrollen `quick` på GitHub er rød av én grunn: den krever en endring i `production/NOW.md`, som også er en fellesfil. Den som slår sammen, må oppdatere den.

Siden er én fil uten modeller. Modellene velges på enheten, sjekkes mot avtalt SHA-256 og sendes ikke noe sted. Siden har en regel som stopper alle kall ut.

## Testlogg, 27. desember 2026

**Faktiske modeller:** alle fire (`baby`, `young`, `adult`, `adult-parts`) og fargebildet `01-1024.jpg`, med riktig SHA-256.
**Simulert:** skjerm og fingre. Alt er kjørt i Chromium på en server uten skjermkort. **Ingen fysisk mobil og ikke Safari er prøvd.** Fart, varme og følelsen i fingeren er ukjent.

| Prøve | Resultat |
| --- | --- |
| Innstillinger, forslag, koder, bibliotek, versjoner, to faner, filer | 24 av 24 tester |
| Hele dragen synlig, alle aldre og 11 bevegelser, 390 × 844 | 792 av 792 bilder |
| Det samme på 320 × 568, 844 × 390 og 1280 × 800 | 594 av 594 på hver |
| Knapper minst 40 px, innenfor skjermen og ikke dekket, også 360 × 640 | bestått |
| Angre, lagre og åpne midt i en bevegelse | nøyaktig samme figur |
| Før/etter og sammenligning står i samme øyeblikk | bestått |
| Seks forslag gjenskapt fra kode, låser holder | bestått |
| 1000 drager: åpne listen / søke | omtrent 12 ms / 4 ms på testmaskinen |
| Høyst to hentede modeller i minnet samtidig. Før/etter lager i tillegg en kopi av den ene | bestått |
| Utkast fra 1.0 flyttes inn, og den gamle lagringen røres ikke | bestått |
| Nye moduler | bare små, oppdiktede prøvemoduler |

Uavhengige agenter: tre prøvde første utgave (design, funksjoner, kode), to nye prøvde den rettede, og en siste kontrollerte rettelsene. Den siste sa ja til privat forhåndsvisning og fant bare en liten feil på startskjermen, som er rettet etterpå. Dette er AI-kontroll, ikke eiersvar.

## Slik henger det sammen

| Fil | Ansvar |
| --- | --- |
| `features.mjs` | Navn og kategorier, og `register()` for nye moduler |
| `drafts.mjs` | Innstillinger, angre, sammenligne, kopiere, filformat |
| `random.mjs` | Forslag, regler og koder |
| `library.mjs` | Biblioteket i nettleseren, versjoner, to faner, sikkerhetskopi |
| `stage.mjs` | 3D-bildet, kamera, to figurer, små bilder |
| `board.mjs`, `sheets.mjs`, `ui.mjs`, `style.css` | Skjermen |
| `main.mjs` | Binder alt sammen |

- Biblioteket ligger i IndexedDB `dragon-creator-library`, med én liten post per drage. Modeller lastes bare for drager som vises stort. Bilder lages når de rulles inn i synet, og huskes.
- 1.0-utkast leses én gang fra `localStorage` og blir aldri overskrevet. Utkastfiler fra 1.0 kan hentes inn. Drager uten nye moduler lagres fortsatt i 1.0-formatet når de lastes ned.
- To faner som endrer samme drage mister ikke arbeid. Den nyeste formen vises, den andre blir en tidligere versjon.
- Status er alltid `utkast`. En fil med en annen status blir avvist.

## Kjente begrensninger

- Muskler, bryst og vingespenn gir små utslag, så forslagene kan ligne på hverandre. Se MODEL_REQUESTS.md.
- Hode, materialer, mønstre og effekter vises først når en modell eller modul støtter dem.
- Utkast og modeller ligger i nettleseren på enheten. En privat fane eller en innebygd forhåndsvisning kan glemme dem. Last ned det som skal beholdes. Inne i en annen side kan ikke filer lagres. Da kopieres innstillingene som tekst.
- Vingene foldes ikke helt, og ingen hel vinge byttes. Siden lover det heller ikke.
- To drager vises små på en telefon som ligger.
