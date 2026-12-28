# Drager, vekst og avl

## Hva en drage er

| Begrep | Betyr | Eksempel |
| --- | --- | --- |
| Riggfamilie | Skjelett og bevegelser | Firbent med vinger |
| Arkitektur | Kroppsbygning og proporsjoner | Titan |
| Art | Navngitt og fast: arkitektur, element, drakt, særtrekk, rolle, personlighet | En side i boka |
| Individ | Spillerens egen drage: navn, alder, foreldre | «Pelle» |

- **Sett, behold:** Arten har en fast ID som aldri endres. Utseendet slås opp fra ID-en og lagres ikke hos spilleren (`src/lab/bloodline/anatomy.ts`).
- **Sett, endre:** Kunnskap om hver art ligger i sju parallelle tabeller i prototypen, og 211 steder i koden sammenligner mot en bestemt art. I produksjon er en art én datafil, og koden nevner aldri en art ved navn. `npm run boundaries` stopper det for arkitekturer allerede.
- **Forslag:** Personlighet hører til arten og velger hvile, hilsen, gangtempo og hvordan den reagerer på treff. Prototypens 50 små hvilefraser (`src/lab/bloodline/movements.ts`) er gode forslag å starte med.

## Hvor mye skal til for at to drager føles ulike?

**Sett:** Prototypens 50 arter har 3 kropper, ett hode, ett par øyne, 19 halespisser og 18 vingekanter. I svart silhuett ser de fleste like ut.

**Forslag, en regel for hver ny art:** minst to av disse skal være ulike fra den nærmeste slektningen: arkitektur, hode og horn, vinger, hale, eller bevegelse. Farge alene teller ikke.

## Vekst

- **Sett:** Prototypen lager baby og ungdrage av samme modell ved å skalere ledd, flytte punkter i snuten og bytte til større øyne (`src/lab/bloodline/growth.ts`). Resultatet er godt.
- **Sett:** De nye modellene har øynene malt i teksturen og ett sammenhengende skall. Leddskalering kan gjenbrukes. Snute og øyne kan ikke det.
- **Forslag:** Prøv først bare proporsjoner på Classic: stort hode, korte bein, små vinger. Er det ikke søtt nok, lag én egen baby-modell per arkitektur, ikke per art.

## Avl

**Sett:** Prototypen har to systemer som ikke henger sammen. Det ene har 46 faste oppskrifter uten genetikk. Det andre har genetikk, men trekker tilfeldig sjeldenhet. Ingen av dem oppfyller kravet.

**Forslag til retning, må godkjennes av eieren:**

1. Hver art bærer noen få gener: element, kroppslinje og ett særtrekk.
2. Et par kan gi et lite sett navngitte arter. Spilleren ser settet og hva som påvirker det før paringen.
3. Egget viser element og antall mulige utfall. Det viser aldri arkitekturen.
4. Individet kan arve kosmetikk og personlighetstrekk. Det arver aldri sjeldenhet eller styrke.
5. Hver art skal ha minst én vei som er garantert med nok innsats, uten flaks.

**Lærdom, sett:** Selve klekkeøyeblikket med stell i tre steg der feil ikke koster noe, er verdt å ta med. Sporsystemet for å oppdage arter var fullt etter 88 kombinasjoner, og veksttidene var satt for bare ni generasjoner. Regn på 1000 arter før en slik mekanikk velges.

## Arkitekturene

Navnene er arbeidsnavn. Data ligger i `production/data/architectures.json`.

| Arbeidsnavn | Forslag til eget navn | Riggfamilie | Modell |
| --- | --- | --- | --- |
| Classic | Truewing | Firbent med vinger | Ja, rigget som prøve |
| Titan | Bulwark | Firbent med vinger | Ja, rigget som prøve |
| Strider | Courser | Firbent med vinger | Ja, rigget som prøve |
| Drake | Trailjaw | Firbent, kanskje uten vingemodulen | Nei |
| Sprite | Flitling | Firbent med vinger | Nei |
| Mech | Gearhide | Bygges bare som voksen. Egne store moduler | Nei |
| Hydra | Manycrown | Firbent med vinger, flere halser som voksen | Nei |
| Wyvern | Hookwing | Tobent med vingearmer | Delvis |
| Cockatrice | Plumeclaw | Tobent med vingearmer | Nei |
| Serpent | Coilback | Kjede | Nei |

Mech følger ingen aldersrekke. Hvordan den bygges i spillet avgjøres i en egen runde til slutt.

**Åpent:** Har Drake vinger? Skal Hydra gå fra ett hode som baby til to som ung og tre som voksen, slik [skissen foreslår](ARCHITECTURE_PARTS.md#hydra)? Har Cockatrice vingearmer eller egne vinger? Har Sprite to eller fire vinger?
