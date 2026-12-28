# Drake · voksen grunnmodell

Isolert produksjonsforsøk fra 28. desember 2026. Modellen er en **kandidat som venter på eierens vurdering**. Ingen fil her er registrert i spillet eller i Dev Studio, og Classic og Wyvern er ikke rørt. Modeller og bilder ligger privat i `sculpts/2026-12-28-drake-adult/` i `dragon-isles-references`. Her ligger bare oppskriften.

[Alle steg forklart for ChatGPT](STEPS.md) · [Forslag til standarden](PROPOSALS.md)

## Dette er laget

- Én kropp uten pynt. 12 200 trekanter, lukket og helt symmetrisk, med munnhule og en kjeve som kan åpnes.
- Åtte plasser for løse deler: horn, kinn, krone, rygg, skulder, klør, halespiss og munn. 22 deler til sammen.
- Tre varianter på samme kropp: Rav, Isbre og Kratt. Fire fargesett, ett bilde på 1024 piksler hver.
- Lette utgaver med rundt 9 000 og 3 500 trekanter.
- [3D-visning](viewer/index.html) der delene kan byttes og munnen åpnes.

## Metode

1. Den voksne Draken i arkitekturskissen ble klippet ut og gjort om til fire visninger i Tripo.
2. Tripo laget én modell med 500 000 trekanter og 4K-tekstur, og delte den i 86 biter. Alt etter dette er gjort med kode.
3. Koden retter ryggraden, bygger en ny lukket kropp uten horn og plater, og fyller hullene etter dem. Venstre side speiles.
4. Halen, munnspalten, munnhulen og flaten under øyet er formet i kode. Hodet, bakkroppen og standen er justert etter kritikken.
5. Kroppen forenkles med flest trekanter i ansiktet. Fargene fra Tripo deles i seks felt som kan farges hver for seg. Øyet tegnes på nytt.
6. Alle løse deler lages i kode. De senkes ned i den ferdige huden og deler tekstur og materiale med kroppen.

Hvorfor: det første forsøket var skulptert bare med kode. Det passet alle tekniske grenser, men fikk 4,5 til 5,5 av 10 av kritikerne. Tripo ga et mye bedre ansikt og bedre muskler. Koden ga det Tripo ikke lager: en ren kropp uten pynt, symmetri, en ekte munn og deler som kan byttes.

### Bygg på nytt

```sh
sh pipeline/run.sh <mappe med drake.fbx og parts.fbx>
```

De to filene er de private originalene `drake-kilde.fbx` og `drake-deler.fbx`. Ingen betalte kall. Prøvd fra bunnen av på 2 minutter og 43 sekunder på fire kjerner. Samme trekanter kom ut, og største avvik i et punkt var 0,00003 enheter.

| Fil | Oppgave |
| --- | --- |
| `load3`, `seg`, `col3` | Leser originalen og bitene fra Tripo |
| `prep` | Retting, formjustering, halekurve, munnlinje og kjevevekt |
| `vol`, `light` | Lukket kropp og lett nett |
| `loose`, `sets3` | Løse deler |
| `eye3`, `paint3`, `build3` | Øye, fargefelt og tekstur |
| `asm3`, `export3` | Sammensetting og GLB, .blend, masker og mål |
| `compare`, `jaw3`, `lodsheet`, `present`, `viewer` | Bilder, sammenligning og 3D-visning |
| `sdf`, `parts`, `paint`, `build`, `asm`, `mesh`, `body`, `beauty`, `rend`, `view` | Delte verktøy fra det første kodeforsøket |

## Målt

| Fil | Trekanter | Størrelse |
| --- | ---: | ---: |
| Kropp alene | 12 200 | 470 KB |
| Rav | 20 300 | 652 KB |
| Isbre | 18 516 | 638 KB |
| Kratt | 17 932 | 610 KB |
| Lett utgave | 8 998 til 9 000 | 387 til 413 KB |
| Letteste utgave | 3 456 til 3 462 | 250 til 275 KB |
| Tyngste mulige blanding | 20 636 | ikke eksportert |

- Åpne kanter og kanter med mer enn to flater: 0 i alle elleve filer.
- Ett materiale, ett bilde og ett tegnekall når delene er slått sammen. Lengde 5,7 til 6,0 enheter. Bakken på 0.
- Kjeve åpnet 20 grader med vekten i `prep.jaw`: ingen snudde flater. Største strekk 4,17 ganger, i folden bakerst i munnhulen.
- Tripo: ett sett visninger, én modell og én oppdeling. Ingen nye forsøk. Fire runder med fem kritikere, 20 vurderinger.
- De ti kritikerne i runde 3 og 4 brukte 716 000 tokens. De to første rundene og hovedarbeidet er ikke målt.

## Anslått

- Kreditter: 90 til 110 etter prislisten. Faktisk trekk vises ikke gjennom tilkoblingen og må leses i Tripo.
- Med 40 bein: rundt 0,9 MB. Med åtte bevegelser: 1,1 til 1,3 MB.
- 20 drager på skjermen: rundt 180 000 trekanter med lett utgave.

## Ikke prøvd

Fysisk telefon, bildefrekvens, skjelett, bevegelse, blunk og kamp. `npm run assets` krever rigg og er ikke kjørt på modellen.

## Kritikerne

| Rolle | Kodeutkast | Versjon 2 | Versjon 3 | Versjon 4 | Classic |
| --- | ---: | ---: | ---: | ---: | ---: |
| Art Director | 5 | 7 | 7,5 | 7,5 | 8 |
| Character Artist | 5,5 | 7 | 7,5 | 7,8 | 8 |
| Spillutvikler | 4,5 | 6 | 7 | 7,5 | 8 |
| Technical Artist | avvist | kropp ja, deler nei | ja, to filer nei | ja | |
| Mobil ytelse | avvist | lette utgaver nei | ja | ja | |

Alle fem anbefaler at versjon 4 går til eierens vurdering. Ingen satte den over Classic. Dette er AI-vurderinger og ikke et eiersvar.

**Rettet underveis:** revet munnvik, skjev pupill fra siden, sprekker i lette utgaver, avkuttet hale, for mange like plater, svak bakkropp, flekkete ryggfarge.

**Gjenstår før rigging, i denne rekkefølgen:**

1. Hodet går fortsatt litt i ett med skuldrene i omriss skrått forfra. Hodet kan bli ti prosent større eller komme lenger fram.
2. Munnviken er tett, men leppekanten er litt ujevn når kjeven åpnes.
3. Halespissen på Rav er tynn og har samme farge som kroppen.
4. Bakbeina mangler tydelig hæl. En liten lysspalte synes mellom ryggplate og nakke fra siden.
5. Skulderdel A skjærer 0,08 inn i ryggdel A og 0,09 inn i ryggdel B. Skulderdel C skjærer 0,08 inn i ryggdel B.
6. Sjeldenhet er ikke bevist. Det mangler en variant som ser legendarisk ut.

## Fast kropp og utskiftbar pynt

**Fast:** kropp, hode, øyne, bryn, poter, hale fram til siste ledd og munnhule. Ingenting her tilhører et element.
**Utskiftbart:** de åtte plassene, fargesettene og mønster i maskene. Klør og halespiss skal alltid være fylt.
**Fargefelt:** hud, buk, plater, pynt i ansiktet, horn og klør, iris. Skygge og faste farger ligger i egne bilder.
**Fester:** munn, krone, nese, treffpunkt, rygg, haletupp, skuldre og kinn. De ligger i alle hele filer.

### Forslag til skjelett

Rot, hofte, tre ryggledd, tre nakkeledd, hode, `jaw`, fem haleledd og fire ledd i hvert bein. `prep.jaw` gir startvekten for kjeven. For munndelen må høyden begrenses til like under leppelinjen, slik `jaw3.py` gjør. Ellers strekkes tennene. Hver løs del har feltet `follows` med beinet den hører til. Øyet ligger på en egen flate i teksturen og trenger øyelokk eller formnøkkel for blunk.

### Baby og Ung

`prep.shape` flytter hode, bakkropp og stand hver for seg før kroppen bygges. Samme oppskrift kan prøves med større hode, kortere nakke og tynnere plater. Dette er en idé og ikke prøvd.
