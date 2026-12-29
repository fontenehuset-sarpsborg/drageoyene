# Modulære dragehorn: resultat og anbefaling

27. desember 2026. Laget av Claude. Ingen Tripo-kreditter er brukt, og ingen produksjonsfiler er endret.

## Anbefaling

**Bruk horngeneratoren som hovedvei.** Den gir skarp kontroll på form, alder og ringer, og et nytt horn er en kort oppskrift. Bruk Tripo bare for former generatoren ikke klarer, og først etter en liten prøve med fire horn. Hybridverktøyet gjør slike horn justerbare etterpå.

Metoden er klar for neste prøve. Settet på 12 er ikke ferdig: **seks hører hjemme, fire må rettes og to bør ligge**.

![De 12 hornene på leirehodet](pictures/heads.jpg)

## Tre veier sammenlignet

| | A: Tripo i samlet modell | B: Generator | C: Hybrid |
| --- | --- | --- | --- |
| Bevist her | Referansebilder og plassering | Hele veien til ferdig fil | Deling og justering av simulerte filer |
| Ikke bevist | Om Tripo holder hornene adskilt | Ekte dragehode | Ekte fil fra Tripo |
| Justering etterpå | Ingen alene | Alt | Lengde, bøy, tykkelse, ringer |
| Tid per horn | Ukjent til vi prøver | 0,03–0,12 sek. for lett modell | ca. 0,23 sek. for måling |
| Trekanter per horn | Ukjent | 360–1 368 lett, 4 128–8 544 detaljert | Som originalen, eller lett på nytt |
| Kostnad | Kreditter | Ingen | Kreditter for originalen |
| Største svakhet | Små horn mister detaljer | Hver ny grunnform må tegnes med omtanke | Forgreninger |

Tidene er maskintid. Det som tar tid er å velge form, se på bildet og rette. Arbeidstid per ferdig godkjent horn er ikke målt.

## A. Bilder til Tripo

Tre plasseringer er prøvd med samme fire kameraer. Tallene viser hvor mange horn som er uskjult fra alle fire sider, og minste hornstørrelse i et bilde på 1024 punkter.

| Plassering | 4 horn | 6 horn | 12 horn |
| --- | --- | --- | --- |
| Skrå rader i dybden | 4 av 4, 455 punkter | 6 av 6, 312 punkter | 12 av 12, 219 punkter |
| Vanlig rutenett, samme størrelse | 0 av 4 | 0 av 6 | 0 av 12 |
| Loddrett stabel eller spredt på gulv | uskjult, 219–245 punkter | uskjult, 144–157 punkter | uskjult, 71–73 punkter |

![Fire sider av 4, 6 og 12 horn](pictures/tripo.jpg)

Skrå rader vinner. Med fire horn får hvert horn dobbelt så mange punkter i bredden som med tolv. Et horn kan fortsatt skjule sin egen krok fra siden.

**Usikkerhet:** Tripo beskriver ikke flere løse gjenstander i én modell som en støttet bruk. Deres [egen veiledning](https://www.tripo3d.ai/blog/ai-3d-tools-prop-sheet-separate-game-assets) deler arket i ett bilde per gjenstand først. Bildene her er også tegnet fra ferdige 3D-horn. Tripo gir derfor bare verdi når noen legger på mer kunstnerisk detalj enn generatoren har.

### Forslag til prøve, krever eierens ja

1. Eieren godkjenner nøyaktig bildesett og pris.
2. Kjør fire horn i én modell, én gang.
3. Kjør ett av de samme hornene alene, som sammenligning.
4. Gå bare videre til seks hvis alle fire kommer ut adskilt og ser like gode ut som det ene. Tolv frarådes nå.

Priser funnet 14. desember: P1.0 rundt 35 kreditter, H3.1 rundt 30 uten farger, P2.0 rundt 100. De er fra [en tredjepart](https://marcandrews.com/tripo-credits-explained-2026-what-3000-credits-buys/) og [Tripos endringslogg](https://developers.tripo3d.com/en/docs/changelog), og må sjekkes i Studio rett før bestilling.

## B. Generatoren

![Grå form, lett modell og omriss](pictures/compare.jpg)
![Tre aldre](pictures/ages.jpg)

- Lengde, tykkelse, spiss, bøy, S-kurve, krok, spiral, riller, kanter, fasetter, grener, ringer og speiling kan endres.
- Alle 12 er tette, uten åpne kanter. Alle 36 kombinasjoner av horn og alder har dekket rot og går klar av øyet på leirehodet.
- Lett fil: 13–39 KB. Fjern modell: 84–348 trekanter.
- Siden med skyvere lager samme form som Python. Omtegning tok rundt 1,3 millisekunder i nettleseren på maskinen her. Fysisk telefon er ikke prøvd.
- Titan-paret har bare 0,002 hodebredder mellom røttene og bør få mer luft.
- De likeste omrissene overlapper 67 prosent. Mønster alene skaper altså ikke et nytt horn.

### Uavhengig vurdering av utseendet

Kritikeren sammenlignet med konseptarket og hadde ikke laget noe selv. Dette er en AI-vurdering, ikke eierens svar.

| Hører hjemme | Må rettes | Bør ligge |
| --- | --- | --- |
| Ember Arc, Titan Stub, Night Sickle, Ram Coil, Storm Fork, Dune Ibex | Strider Sabre: for tynn ytterst. Storm Screw: ser myk ut. Grove Antler: tynne grener. Frost Prism: sidekrystall ser påsatt ut. | Tide Drill: ligner enhjørning. Iron Scythe: ligner kniv og er tynn forfra. |

Bare fire horn er sett på i alle tre aldre. De åtte andre er bare målt. Ringen på Storm Fork krysser lynet.

## C. Hybrid

![Simulert fil, målt og justert](pictures/hybrid.jpg)

Tilfeldige horn ble gjort ujevne for å ligne en generert modell. Et bestått horn har riktig rot, retning, midtlinje, lengde og antall grener, og tåler justering uten stor strekk.

| Prøve | Bestått | Uten grener | Med grener |
| --- | --- | --- | --- |
| Lukket underside, to sett | 64 av 72 | 58 av 60 | 6 av 12 |
| Åpen underside | 21 av 24 | 20 av 20 | 1 av 4 |

Roten ble funnet på alle 96. **Enkle horn fungerer godt. Horn med grener må kontrolleres av noen.** I et eldre forsøk med de 12 designene ble 10 av 12 riktige. Det er ikke gjentatt med den siste versjonen. Et forlenget spiralhorn kan bli flatt i tverrsnittet. Simulerte filer er trolig snillere enn ekte.

## Et bibliotek for 1000 drager

- **Start med seks gode grunnformer**, ikke hundrevis av varianter. En ny grunnform må ha tydelig eget omriss i liten størrelse.
- **Lagre oppskrifter, ikke ferdige modeller.** De 12 oppskriftene er på 4 KB til sammen. Modeller lages fra dem.
- **Del mønstre.** De er på 1–12 KB og kan brukes på alle former.
- **Ett festepunkt per hode og alder**, med kontroll av rot, midtlinje og øye før noe vises.
- **Lås oppskrift og versjon** når eieren har godkjent et horn, så en senere endring ikke forandrer gamle drager.

Regneeksempel: 8 former, 5 mønstre og 5 størrelser gir 200 kombinasjoner. Det er ikke 200 særpreg. Flaskehalsen for 1000 drager er god form og vurdering, ikke trekanter. Hornet må virke sammen med hode, vinger, hale og farger.

Metoden kan trolig brukes til pigger, klør og halespisser. Vinger, hoder og kropper er ikke prøvd, og bør ikke antas å passe.

## Neste valg

Eieren sammenligner de tre veiene. Anbefalt neste steg er å rette de fire hornene og prøve de seks gode på ett ekte hode med gyldig eiersvar. Tripo-prøven er valgfri og trenger eget ja.
