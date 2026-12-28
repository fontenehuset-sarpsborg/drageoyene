# Forslag etter Drake-forsøket

Forslag fra 28. desember 2026. Felles standarder er ikke endret. Hvert punkt trenger en vurdering før det flyttes dit.

## Virket

- **Bestill den voksne dragen med pynt, og ta pynten av etterpå.** Tripo gir bedre ansikt når dragen er hel. Oppdelingen forteller hvilke flater som er pynt, og koden kan lukke kroppen under.
- **Bygg ny hud i stedet for å reparere nettet.** En ny lukket flate ga en kropp uten åpne kanter.
- **Fest delene mot den ferdige huden.** Hver del finner sitt eget festepunkt. Da kunne kroppen endres uten at alle delene måtte flyttes for hånd.
- **Seks fargefelt i stedet for ferdig farget bilde.** Tre varianter og fire fargesett kostet ingen nye kreditter.
- **Kritikere som ikke har laget modellen, med Classic i samme lys ved siden av.** De fant feil som alle automatiske kontroller godkjente.

## Virket ikke

- **Dragen skulptert bare med kode.** Teknisk riktig, men uten sjarm. Bruk kode til deler og finish.
- **Automatisk firkantnett på Tripo-formen.** Rutene ble skjeve i ansiktet. Vanlig forenkling med flere trekanter i ansiktet ga bedre form.
- **Å beholde Tripos egne plater og kinnblader.** Røttene krøllet seg. Nye deler i kode ble renere og lettere.
- **Kjevevekt med rett kant.** Munnviken revnet. Vekten må starte på null i munnviken, og munnhulen trenger en bakvegg midt i.
- **Å male øyet på en buet kant.** Pupillen ble skjev fra siden. Gjør flaten under øyet rolig først.

## Avvik fra dagens metode

| Dagens metode | Her | Grunn |
| --- | --- | --- |
| Ingen speilede UV-er på merker som skal være ulike | Hele kroppen er speilet | Dobbelt så mye plass til detaljer på 1024 piksler. Ulike merker på sidene krever eget lag |
| Deler hentes fra egne bibliotek | Åtte plasser i samme bilde og materiale | Ett tegnekall når delene slås sammen |
| Vurdering av ferdig modell | Kritikk etter hver versjon, med de gamle funnene som sjekkliste | Hver rettelse ble prøvd på nytt av noen som ikke laget den |

Delkortet for Drake i `docs/ARCHITECTURE_PARTS.md` beskriver andre former, som gravevifte og nesebue. Delene her er prøver på plassene. De erstatter ikke listen.

## Kan automatiseres neste gang

1. `run.sh` for neste kropp. Det som må settes på nytt er listen over biter, ryggkurven, munnlinjen, halekurven og øyets plass.
2. Forslag til hvilke biter som er pynt, ut fra farge og plassering.
3. Kontroll av alle par av deler mot hverandre før eksport.
4. Måling av omriss på 64 piksler mot Classic før kritikerne kobles inn.
5. Kontroll av kjeven ved 20 grader i samme kjøring.

## Lærdom for ChatGPT og Claude

- Vis eieren et bilde tidlig. Valget om å bruke Tripo kom fra eieren etter første bilde, og det løftet resultatet mest.
- Regn prisen ut før bestilling og sett et tak. Ett godt utsnitt av skissen holdt.
- Se på modellen rett forfra, rett fra siden og med åpen munn. De alvorligste feilene var bare synlige der.
- Sjekk nettet etter at like punkter er slått sammen. Ellers ser sprekker i lette utgaver ut som vanlige skjøter.
- Kjør oppskriften fra en tom mappe før levering. Her manglet ett steg.
- La alle lette utgaver dele ett bilde i spillet. Hver fil har nå sin egen kopi.
