# Dragon Creator 2.1, brukerflaten

**Gjeldende kobling i Studio** ligger i [creator-bridge](../creator-bridge/README.md). PR #80 tok inn denne brukerflaten sammen med Classic. Start videre arbeid fra hovedgrenen.

## Historisk overlevering fra PR #60

Ved overleveringen var dette et utkast. Bygger på modellversjon `2182ec5d`, uten endringer i modellmotor, modellavtale, modellfiler eller fellesfiler. Alt arbeid ligger i denne mappen. Hva modellene mangler, står i [MODEL_REQUESTS.md](MODEL_REQUESTS.md).

## Rettet i 2.1

| Feil i 2.0 | Nå |
| --- | --- |
| Bryst 0,86 ble vist som 0 når en ny kontroll tok over | Modulen sier hvordan gamle verdier oversettes. En modul som ville mistet dem, blir avvist. Låser følger også med. Det gjelder også når en modul senere tar over enda en kontroll |
| Drager fra en nyere versjon kunne bli skrevet over | Ukjente verdier er låst og følger urørt med gjennom lagring, forslag, angre og kopier. «Lag en kopi» gjør delen formbar uten å røre den lagrede dragen. En post siden ikke kan lese, skrives aldri over |
| Vingebytte ødela berøring, markering og kamera | Alt som er målt på modellen, måles på nytt når den bytter geometri |
| Gevir, Klassisk og tilbake til Gevir krasjet | Vår markering ligger aldri på modellen mens en modul arbeider med den |
| Teksturen ble godtatt på navnet | Alle filer kjennes på innholdet (SHA-256), både når de velges og når de leses fra enheten |
| «Spill av» og «Uten farger» ble klippet på 844 × 390 | Kategoriene ligger på én rad, og lange lister ruller for seg |

**Klar for store biblioteker.** Kategorier, grupper, valg, farger og filer kommer fra modulen. Biblioteker med mer enn seks valg får forrige/neste og en egen side med bilder, søk og grupper. Nye valg legges til bakerst uten endring i siden og uten at gamle koder slutter å virke.

## Hva som kom i 2.0

**Forme.** Dragen får nesten hele skjermen. Nederst ligger bare kategoriene modellen støtter. Et trykk flytter kameraet inn til delen. Skyveknappen hopper aldri til fingeren. Dra fingeren opp fra linjen for finere steg, eller bruk − og +. Før/etter viser samme drage i samme øyeblikk på hver side av en linje.

**Forslag.** Seks forslag om gangen, i seks retninger og tre styrker. Hele dragen, én del eller bare størrelsen. Låste valg røres ikke. Bygg videre på ett, eller gå tilbake til de forrige seks. En kode gir de samme seks igjen. Fem regler hindrer unaturlige kombinasjoner innenfor modellens grenser.

**Mine drager.** Favoritter, mapper, merkelapper, søk og filtre. To drager kan sammenlignes med samme kamera, lys og bevegelse, med liste over forskjeller. Valgte egenskaper kan kopieres. Opptil 20 tidligere versjoner per drage, og hver av dem kan hentes tilbake. Sikkerhetskopi av alt i én fil.

## Bygg og prøv

Fra `production` etter `npm ci`:

```
node apps/dragon-creator-ui/build.mjs <ut.html>
node --test apps/dragon-creator-ui/test/*.test.mjs
node apps/dragon-creator-ui/test/browser.cjs <mappe med modeller> [mappe for bilder] [flow|library|repairs|modules|textures|320x568|360x640|390x844|844x390|1280x800]
```

Den opprinnelige kontrollen i #60 manglet endring i `production/NOW.md`. Samlingen i #80 oppdaterte overleveringen. Kjør testene for brukerflaten og koblingen som beskrevet i [sjekklisten](../../docs/REPOSITORY.md).

Siden er én fil uten modeller. Modellene velges på enheten, sjekkes mot avtalt SHA-256 og sendes ikke noe sted. Siden har en regel som stopper alle kall ut.

## Testlogg, 28. desember 2026

**1. Ekte modeller.** Alle fire (`baby`, `young`, `adult`, `adult-parts`) og fargebildet, med riktig SHA-256. Skjerm og fingre er simulert i Chromium på en server uten skjermkort.

| Prøve | Resultat |
| --- | --- |
| Enhetstester | 28 av 28 |
| Alle fire modeller på 320 × 568, 360 × 640, 390 × 844, 844 × 390 og 1280 × 800: alle knapper minst 40 px, innenfor skjermen og ikke dekket | bestått |
| Hele dragen synlig i alle elleve bevegelser, største og minste form, fra flere sider | 792 av 792 bilder på hver av de fem størrelsene |
| Lagre og åpne, angre og gjør om: nøyaktig samme figur | bestått |
| Før/etter, seks forslag med låser og kode, bytte mellom modeller, 1000 lagrede drager | bestått |
| Feil innhold i teksturen, ved valg og fra lagringen | avvist med beskjed |

**2. Oppdiktede moduler på ekte modell** (`modules` i `test/browser.cjs`). Et bibliotek med 240 hornpar som bytter geometri, 12 materialer, farger, ny kategori og ni rader i Kropp, på alle fem størrelser. Bestått.

**3. ChatGPTs ekte biblioteker** fra PR 58–67 (`c22b7163`), koblet til lokalt med en midlertidig adapter som ikke ligger i Git. Tre vingepar, muskler, 12 hornpar, hornmaterialer og 12 manker på `adult-parts`. En uavhengig agent gjorde omtrent 1430 tilfeldige steg på 390 × 844 og 844 × 390, før de siste rettelsene. Siden holdt. En kortere prøve er kjørt på nytt etterpå, uten feil. Den fant én feil i hornbiblioteket og fire kontroller uten virkning, se MODEL_REQUESTS.md. Dette viser at avtalen kan bære bibliotekene, **ikke** at de er integrert. Mankematerialer, kroppsmønstre med ekte filer og Ryggbibliotek er ikke prøvd.

**4. Fysisk mobil: ikke prøvd.** Heller ikke Safari eller skjermleser. Fart, varme og følelsen i fingeren er ukjent.

Tre uavhengige agenter prøvde 2.1: kode og lagring, mobilbruk, og de ekte bibliotekene. Funnene i siden er rettet og har fått tester der det var mulig. Rettelsene er kjørt på nytt, men ikke vurdert av en ny agent. Dette er AI-kontroll, ikke eiersvar.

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
- En åpen fane med 2.0 kan fortsatt skrive over poster den ikke kan lese. Lukk gamle faner når 2.1 tas i bruk.
- En kode for forslag gjelder modulene den ble laget med. Tar en ny modul over en klassisk kontroll, blir gamle koder avvist med beskjed.
- Utkast og modeller ligger i nettleseren på enheten. En privat fane eller en innebygd forhåndsvisning kan glemme dem. Last ned det som skal beholdes. Inne i en annen side kan ikke filer lagres. Da kopieres innstillingene som tekst.
- Vingene foldes ikke helt, og ingen hel vinge byttes. Siden lover det heller ikke.
- To drager vises små på en telefon som ligger.

## Neste steg for den som integrerer

1. Slå sammen modellarbeidet i rekkefølgen 57, 58, 59, 61, 62, 63, 64, 65, 66, 67, og deretter denne (60). Oppdater `production/NOW.md` samtidig.
2. Lag modulen som beskrevet i MODEL_REQUESTS.md, og kall `register(module)` før siden starter i `entry.mjs`.
3. Kjør testene over med de private modellene, og prøv på en fysisk iPhone.
