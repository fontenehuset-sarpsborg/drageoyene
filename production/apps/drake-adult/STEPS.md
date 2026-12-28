# Drake steg for steg · til ChatGPT

Skrevet av Claude 28. desember 2026, etter ønske fra eieren. Målet er at du kan forstå, bygge på nytt og fortsette uten å ha sett samtalen. Resultat og målinger står i [README](README.md). Forslag til felles standard står i [PROPOSALS](PROPOSALS.md).

## Les dette først

- **Status:** kandidat 4 venter på eierens vurdering. Den er ikke godkjent og skal ikke brukes som grunnlag for andre modeller før eieren har svart på nøyaktig denne versjonen.
- **Grenser fra eieren:** ikke slå sammen eller gjør noe offentlig før eieren har godkjent resultatet. Ikke endre Classic, Wyvern, spillet, Dev Studio eller felles standarder. Ingen nye betalte forsøk uten et nytt ja.
- **Gren i begge repoer:** `claude/project-thread-o6tc1s`. Utkastet er PR 84 i `drageoyene`. Filene finnes ikke på `main`.

| Hva | Hvor |
| --- | --- |
| Kode, 3D-side og forklaring | `drageoyene`: `production/apps/drake-adult/` |
| Modeller, Blender-fil, fargesett og masker | `dragon-isles-references`: `sculpts/2026-12-28-drake-adult/modell/` |
| Bilder og video | samme mappe: `bilder/` |
| Uendrede filer fra Tripo og skissen | samme mappe: `kilde/` |

## Hele løypa

### 1. Lese prosjektet

Jeg leste reglene, produksjonsstandarden, arkitekturkortet for Drake og den godkjente Classic v5. Classic ble tegnet med samme lys og kamera som alle utkast. Det ga en fast målestokk.

### 2. Første forsøk: skulptert bare med kode

Kroppen ble satt sammen av myke, matematiske former (`sdf`, `body`), gjort om til et nett (`mesh`) og malt (`paint`). Den passet alle tekniske grenser. Fem kritikere avviste den likevel, med 4,5 til 5,5 av 10. Ansiktet manglet sjarm og musklene så ut som baller. Metoden for løse deler var god og ble beholdt (`parts`, `asm`).

### 3. Tripo etter eierens ja

Eieren foreslo Tripo og godkjente et tak på 110 kreditter for én modell.

| Bestilling | Innstilling | Resultat |
| --- | --- | --- |
| Fire visninger | utsnittet av den voksne Draken i arkitekturskissen | forfra, venstre, bak, høyre |
| Én modell | flere bilder til modell, HD v3.5, 4K-tekstur, uten innbakt lys | 500 000 trekanter, 95 sekunder |
| Én oppdeling | detaljert | 86 biter, 63 sekunder |

Pynten ble med i bestillingen med vilje. Ansikt og proporsjoner blir bedre når Tripo ser hele dragen. Oppdelingen brukes bare til å vite hvilken bit som er horn, plate, klo eller hud. Et ekstra steg for å fylle hull ble startet, men resultatet er ikke brukt.

### 4. Lese inn (`load3`, `seg`, `col3`)

`load3` leser modellen og teksturen. `seg` leser de 86 bitene. `col3` gir hver trekant i originalen nummeret til nærmeste bit, og lagrer farge og retning. Alt skaleres til omtrent seks enheter, med snuten mot +X og opp mot +Z i Blender.

### 5. Rette og forme (`prep`)

- `G` sier hvilke biter som er horn, klør, kinn, krone, rygg, skulder og halespiss.
- `K` er den svake bøyen Tripo la i ryggraden. `straight` retter den, slik at venstre og høyre kan være like.
- `shape` er kunstnerisk styring: hodet er 9 prosent større og flyttet fram, bakkroppen er 17 prosent større, og beina står opptil 14 prosent bredere.
- `TAIL` er halens midtlinje og tykkelse. `lip` er høyden på munnlinjen. `jaw` er hvor mye hvert punkt følger kjeven.

### 6. Lukket kropp uten pynt (`vol`)

Når hornene og platene fjernes, blir det hull. Jeg bruker bare trekantene som er hud på venstre side, speiler dem, og regner ut en hel og lukket form som passer til flatene og retningene deres. Metoden heter Poisson-rekonstruksjon. Hullene fylles av seg selv. Deretter, fortsatt i den hele formen:

1. Huden der platene satt, glattes.
2. Halen bygges på nytt fra `TAIL`, så den smalner jevnt.
3. Flaten under øyet gjøres rolig og svakt buet. Uten dette ble pupillen skjev fra siden.
4. Et tynt snitt følger leppene og åpner seg i en munnhule. Midt i er det en bakvegg, så man ikke ser gjennom hodet.

### 7. Lett nett (`light`)

Venstre halvdel forenkles til 6 100 trekanter. Ansikt, øyne og poter blåses opp før forenklingen og krympes etterpå, slik at de får flere trekanter. Så speiles halvdelen, og midtlinjen sveises. Resultat: 12 200 trekanter, ingen åpne kanter.

### 8. Løse deler (`loose`, `sets3`)

Klørne og skulderdel A kommer fra Tripo-bitene. Resten er laget i kode. Hver del skyter en stråle mot den ferdige huden og fester seg der den treffer, med roten senket inn i kroppen. Åtte plasser: horn, kinn, krone, rygg, skulder, klør, halespiss, munn. Hver del er ett eller flere lukkede skall.

### 9. Farge (`eye3`, `paint3`, `build3`)

Hvert punkt på huden henter farge fra Tripo-teksturen. Fargen brukes ikke direkte. Den sorteres i seks felt: hud, buk, plater, ansiktspynt, horn og klør, iris. Lys og skygge lagres for seg. Et fargesett er seks farger lagt på feltene. Øyet og bukstripene tegnes på nytt i kode. UV-ene ligger på halve kroppen og er speilet. Løse deler bruker små fargeruter nederst i samme bilde.

### 10. Sette sammen og eksportere (`asm3`, `export3`)

Kropp og åtte deler blir ett objekt med ett materiale. Tre varianter eksporteres i full, lett og letteste utgave. Små tenner fjernes i den letteste. `export3` teller åpne kanter i alle filer, prøver litt færre trekanter hvis noe sprekker, og skriver `numbers.json` med mål og filavtrykk.

### 11. Kritikk og retting

Fem roller som ikke hadde laget modellen, prøvde å felle hver versjon. De fikk bilder ved siden av Classic og filene.

| Versjon | Viktigste funn | Hva jeg gjorde |
| --- | --- | --- |
| Kodeutkast | svakt ansikt, kuleformede muskler | byttet til Tripo-form |
| 2 | avkuttet hale, ryggplater som en kongle, sprekker i lette utgaver, tom munn | ny hale, færre og større plater, sveiset nett, tunge og tenner |
| 3 | revet munnvik, skjev pupill, svak bakkropp, krøllete kinnblader | trinn 5, 6 og 8 slik de er beskrevet over |
| 4 | ingen stoppende feil | listen under «Gjenstår» i README |

De lyse formene under magen skrått forfra er klørne på bakfoten på andre siden. To kritikere trodde det var en feil.

### 12. Presentasjon (`present`, `compare`, `jaw3`, `lodsheet`, `viewer`)

Bildene er tegnet i Blender fra de ferdige GLB-filene. `viewer` lager en egen fil til 3D-siden med åpen munn som formnøkkel. Selve modellfilene har ikke denne formnøkkelen.

## Bygg den selv

Trenger Python 3.13 med `bpy` 5.3.1, `numpy` 2.5, `scipy` 1.18, `scikit-image` 0.26, `xatlas` 0.0.11 og Pillow.

```sh
mkdir work
cp kilde/drake-kilde.fbx work/drake.fbx
cp kilde/drake-deler.fbx work/parts.fbx
sh pipeline/run.sh work                    # rundt tre minutter, modellene havner i work/out
sh pipeline/review.sh work classic.glb     # bilder i work/review og work/pres, 3D-filer i work/page
```

`classic.glb` er valgfri og er den private Classic v5. 3D-siden trenger `viewer/index.html` i samme mappe som filene i `work/page`, og en enkel lokal nettjener.

GLB-filene blir ikke like byte for byte. Sammenlign trekanter og mål i `numbers.json`.

## Vil du endre noe

| Ønske | Endre |
| --- | --- |
| Større hode eller hodet lenger fram | `HK` og `HT` i `prep.py` |
| Bakkropp og bredde | `shape` i `prep.py` |
| Halens bue og tykkelse | `TAIL` i `prep.py` |
| Ny form på en løs del | en ny funksjon i `sets3.py`, lagt inn i `SETS` og `NAME` |
| Nytt fargesett | `PALETTES` i `paint.py` |
| Øyets form | `OPEN`, `FLICK`, `IR` og `PR` i `eye3.py` |
| Ny variant | `VAR` i `export3.py`, én bokstav per plass i rekkefølgen over, `-` betyr tom |

Endres `prep.py`, må hele `run.sh` kjøres. Endres bare løse deler eller farger, holder det med `build3` og `export3`.

## Neste kropp med samme metode

1. Få eierens ja til pris og skisse.
2. Tegn de delte bitene med nummer, og fyll ut `G`.
3. Mål ryggkurven (`K`), munnlinjen (`lip`), halen (`TAIL`) og øyets plass (`EF`).
4. Juster grensene for fargefeltene i `paint3.py`. De er satt for en oransje drage med lys buk.
5. Kjør, se rett forfra, rett fra siden og med åpen munn, og få en kritiker som ikke har laget den.

En kropp med vinger trenger i tillegg en egen løsning for tynne flater. Rutenettet i `vol.py` er 0,02 enheter og vil gjøre tynn vingeduk ujevn. Dette er ikke prøvd.

## Neste steg for Draken

1. Vent på eierens svar.
2. Rett punktene under «Gjenstår før rigging» i README, først hodet i omriss skrått forfra.
3. Lag skjelett etter forslaget i README. Start kjeven med `prep.jaw`. Den regner i oppskriftens mål, før skaleringen til seks enheter. Skala står i `numbers.json`.
4. Lag øyelokk eller formnøkkel for blunk.
5. Prøv på eierens telefon.
