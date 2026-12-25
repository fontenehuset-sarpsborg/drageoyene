# Dragon Factory

Målet er at drage nummer 500 er billigere og minst like god som drage nummer 5.

## Slik går 1000 opp

1000 arter er ikke 1000 modeller. **Forslag:**

| Byggekloss | Antall på sikt | Laget av |
| --- | --- | --- |
| Riggfamilier med bevegelser | 3 | Kode, én gang |
| Arkitekturer | 10 | Generert modell, eieren godkjenner hver |
| Hoder, horn, vinger, haler, kammer | 10 til 20 av hver | Genererte eller modellerte deler |
| Drakter: farge, mønster, element | 30 til 60 | Teksturer etter maske |
| Personligheter | 10 til 15 | Justering av bevegelser |
| Egne modeller for Legendary og bosser | 5 til 10 % av artene | Egen modell og gjerne egne bevegelser |

Byggeklossene gir langt flere kombinasjoner enn vi trenger. Artene velges for hånd ut fra regelen om ulikhet i [DRAGONS_AND_BREEDING](DRAGONS_AND_BREEDING.md). Ingenting settes sammen tilfeldig.

## Produksjonslinjen

| Steg | Verktøy | Stopp og se | Koster kreditter |
| --- | --- | --- | --- |
| 1. Referanse fra fire sider | Skulptur i kode eller bilde | **Eieren godkjenner** | Nei |
| 2. Modell | Tripo, fra bildene | **Eieren sier ja til prisen først** | Ca. 25 oppgitt, ikke bekreftet |
| 3. Inn i portalen | Asset Pipeline | Eieren ser den | Nei |
| 4. Landemerker | Én liten fil per arkitektur | | Nei |
| 5. Skjelett, vekter og bevegelser | `tools/blender/rig.py` | Bilder av harde bøyninger | Nei |
| 6. Kontroll | `npm run assets` | Feil stopper her | Nei |
| 7. Se den bevege seg | Playground | **Eieren godkjenner** | Nei |
| 8. Deler og drakter | `tools/blender/swap.py`, prøve | **Eieren godkjenner i grupper** | Kanskje, for nye deler |
| 9. Arkiv og oversikt | Manifest | | Nei |

Steg 5 og 6 tar 10 til 15 sekunder per drage uten skjermkort. Landemerkene tok noen minutter per drage og kan trolig foreslås automatisk senere.

## Det prøven 25. desember viste

**Virker:**

- Automatiske vekter på alle tre modellene, uten løse punkter eller hull. En kort stund hadde Titan et hull i halsen mens alle tester var grønne. Bildene avslørte det, og nå stopper kontrollen slike filer.
- Samme hvile, gange, bitt og vingeslag på tre svært ulike kropper. Føttene styres mot bakken, og steglengden følger beinlengden.
- Fargebytte på kroppen.
- En modell som står feil vei, blir oppdaget: 40 % av beina lå inni kroppen, mot 100 % når den står riktig.
- Resultatet åpnes i Three.js som én drage, ett materiale og ett tegnekall.

**Virker ikke ennå:**

- Vinger klippet fra én modell til en annen får frynsete kanter.
- Titan strekker seg litt mellom manke og vinge når den bøyer hodet.
- Vinger foldes ikke pent. Membranen trenger egne bein eller en egen form.
- Munnen kan ikke åpnes, og øynene kan ikke blunke.
- Bittet er kort og litt stivt. Det er en prøve, ikke ferdig animasjon.

**Beviser ikke ennå:**

- At metoden tåler en annen kroppsplan. Alle tre har fire bein og to vinger.
- At den er rask nok på telefon.
- At den gir godkjente babyer og ungdrager.
- At drage nummer 50 er like god. Landemerkene ble satt for hånd.

## Krav til neste referansebilder

1. Vingene halvt ut og fri fra kroppen.
2. Luft mellom manke, horn og vingerot.
3. Halen strukket ut. Slanger ligger rette, kveilen lages av skjelettet.
4. Bein fra hverandre og alle føtter flatt på bakken.
5. Munnen litt åpen, så kjeven kan bli en egen del.
6. Øynene store og framover, og gjerne egne kuler.
7. Deler som skal kunne byttes, tegnes også alene.

## Riggfamilier

| Familie | Arkitekturer | Status |
| --- | --- | --- |
| `quadruped-winged` | Classic, Titan, Strider, Drake, Sprite, Mech, Hydra | Bevist på tre |
| `biped-wingarm` | Wyvern, Cockatrice | Ikke prøvd |
| `chain` | Serpent, og halser til Hydra | Ikke prøvd |

Bare Classic, Titan og Strider er bevist. At de fire andre passer i den firbente familien, er **antatt**. Mech trenger harde deler med ett bein hver, og Hydra en ny modul for flere halser.

## Rekkefølge

1. **Avklar det usikre, uten kreditter.** Kan Classic få munn og blunk, eller må den lages på nytt? Virker en prøverigg på Wyvern v.2? Hva klarer telefonen?
2. **Classic ferdig.** Lages på nytt etter kravene over hvis punkt 1 sier det. Så seks bevegelser til, ungdrage og baby.
3. **Strider** med samme bevegelser og to drakter: Storm og Vann. Deretter **Wyvern** med nye referanser.
4. **Delebytte** med én vinge, én hale og ett par horn laget som egne deler.
5. **Titan** oppdatert, så **Serpent**.
6. Hydra, Mech, Sprite, Drake og Cockatrice, én om gangen.

Punkt 1 koster ingen kreditter. Punkt 2 til 4 krever trolig generering, og eieren får prisen først.

## Effekter

Effekter lages i kode og festes til festepunktene, så én effekt virker på alle kropper.

| Bibliotek | Eksempler | Når |
| --- | --- | --- |
| Element | Flamme, bobler, blader, gnister | Etter første drakt |
| Angrep | Pust, bitt, nedslag | Kampprøven i fase 3 |
| Sjeldenhet | Svakt lys, få partikler | Etter tre godkjente arter |

Prototypen har elleve tydelige angrepseffekter i `src/lab/arena/magic.ts`. Formene kan gjenbrukes, men koden er bundet til enkeltarter.
