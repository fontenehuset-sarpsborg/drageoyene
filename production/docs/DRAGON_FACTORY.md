# Dragon Factory

Målet er at drage nummer 500 er billigere og minst like god som drage nummer 5.

## Slik går 1000 opp

1000 arter er ikke 1000 modeller. **Forslag:**

| Byggekloss | Antall på sikt | Laget av |
| --- | --- | --- |
| Riggfamilier med bevegelser | 3 | Kode, én gang |
| Arkitekturer | 10 | Hver kropp vurderes mot konseptarket |
| Hoder, horn, vinger, haler, kammer | 10 til 20 av hver | Genererte eller modellerte deler |
| Drakter: farge, mønster, element | 30 til 60 | Teksturer etter maske |
| Personligheter | 10 til 15 | Justering av bevegelser |
| Egne modeller for Legendary og bosser | 5 til 10 % av artene | Egen modell og gjerne egne bevegelser |

Byggeklossene gir langt flere kombinasjoner enn vi trenger. Artene velges for hånd ut fra regelen om ulikhet i [DRAGONS_AND_BREEDING](DRAGONS_AND_BREEDING.md). Ingenting settes sammen tilfeldig.

## Produksjonslinjen

Følg [Dragon Production Standard](DRAGON_PRODUCTION_STANDARD.md) og [fullmakten](../../AGENTS.md) for hver versjon. Start med de tre aldrene samlet. Tabellen oppsummerer verktøyene i produksjonen.

| Steg | Verktøy | Stopp og se | Koster kreditter |
| --- | --- | --- | --- |
| 1. Referanse fra fire sider | Skulptur i kode eller bilde | Uavhengig vurdering mot konseptarket | Nei |
| 2. Modell | Tripo, fra bildene. Noter abonnementet, for det avgjør rettighetene | **Eieren sier ja til prisen først** | Avklar dagens totalpris |
| 3. Inn i portalen | Asset Pipeline | Filen stemmer med registeret | Nei |
| 4. Landemerker | Én liten fil per arkitektur | | Nei |
| 5. Skjelett, vekter og bevegelser | `tools/blender/rig.py` | Bilder av harde bøyninger | Nei |
| 6. Kontroll | `npm run assets`, med Khronos sin offisielle kontroll | Feil stopper her | Nei |
| 7. Se den bevege seg | Playground | Uavhengig vurdering av alle klipp | Nei |
| 8. Deler og drakter | `tools/blender/swap.py`, prøve | Kontroller skjøter, drakt og silhuett | Kanskje, for nye deler |
| 9. Arkiv og oversikt | Manifest | | Nei |

Steg 5 og 6 tar 10 til 15 sekunder per drage uten skjermkort. Landemerkene tok noen minutter per drage og kan trolig foreslås automatisk senere.

## Nye bevegelser

[Oppskriften for animasjoner](ANIMATIONS.md) viser hvordan man legger inn klipp på et eksisterende skjelett, tar vare på teksturene og kobler treff til avspillingen. Classic 2.6 er første prøve.

## Tidlige forsøk 25. og 26. desember

Historikken her går til Classic 2.5. For senere resultater, se [bevegelser og flyging](ANIMATIONS.md), [utskiftbare deler](CLASSIC_CREATOR.md) og [aldersstudien](CLASSIC_GROWTH.md).

**Virker:**

- Automatiske vekter på alle tre modellene uten løse punkter. Bildene avslørte et hull i halsen på Titan selv om testene var grønne. Strider v1 hadde 11 åpne kanter. Derfor måler vi også den ferdige eksporten.
- Samme hvile, gange, bitt og vingeslag på tre svært ulike kropper. Føttene styres mot bakken, og steglengden følger beinlengden.
- Fargebytte på kroppen.
- En modell som står feil vei, blir oppdaget: 40 % av beina lå inni kroppen, mot 100 % når den står riktig.
- Resultatet åpnes i Three.js som én drage, ett materiale og ett tegnekall.
- Classic 2.5 er v5. Velg v5 og v4 i Playground. I v5 følger en buet munnhule den delte munnlinjen. Et eget bein under hodet åpner kjeven 19 grader ved 31 % av bittet. Ved 46 % er munnen lukket. Se i profil, forfra og underfra. Bruk «Uten farger» for å kontrollere at formen beveger seg. Tennene er malt på overleppa.
- Classic 2.4 er v4. Begge vingene er reparert, og øynene og smilet finnes i selve filen. Kjeven er fast. Begge utgavene har samme fire klippnavn og kan vises samtidig.
- Classic 2.1 er v3 i registeret. I første forsøk ga jevnere former nye kryss i gange og vingeslag. I andre forsøk byttet ett kryss trekant ved 35 % av vingeslaget. I tredje forsøk ble også området rundt disse trekantene låst. Sammenlignet med v2 har v3 samme kryss i alle 370 målte posisjoner, med opptil 21 i gange, 137 i bitt og 178 i vingeslag. Bevegelsene trenger fortsatt arbeid.
- Bare posisjoner og normaler er endret i modelldataene. Gjennomsnittlig vinkel mellom naboflater gikk fra 12,00 til 10,71 grader. Volumet sank med 0,88 %. Åtte hjørnenormaler pekte inn i flater før, nå ingen. I begge visere dempes også bakte skygger under haken og feil farge ved vingefestene. Bildet i filen er urørt.
- I Playground velger du v3 mot v2 og «Uten farger» for å se grunnformen uten øyne og tenner. «Vis farger» henter tilbake materialene i samme positur. «Blunk» gjør det samme før øynene lukkes.
- Classic v1 til v5 blunker i begge viserne. SHA-256 i `data/eyelids.json` velger uttrykket. En ukjent fil får ikke ansiktet til en annen drage.
- I v2 er den nedskalerte teksturen på 1024 × 1024 erstattet av originalens JPEG på 2048 × 2048. De øvrige 388 dataområdene i GLB er identiske. 1 090 012 → 1 609 132 byte. Test teksturminne på telefon før dette blir standard.
- Viseren legger på to buede øyne med hudens egne vekter, bevegelige pupiller, blunk, smil, to små tenner og varmere materialer. Med ansiktet blir det 20 864 trekanter og tre tegnekall for selve dragen. GLB-filen alene har 19 950 trekanter. Ingen kjevebevegelse ennå.
- Prøv «Ansikt» i Playground med v2 mot v1. Sammenlign foran, fra begge sider og under bitt. Øyne ble justert i tre runder for å få bort en knekk i pupillen og en strek ved øyekroken. Noen få små punkt i øyehviten gjenstår fra én sidevinkel.
- Separat privat Blender-kopi uten rigg i `rigged/2026-12-26-classic-2/`. 14 256 av 19 950 trekanter er slått sammen parvis uten endring av UV-er eller opprinnelig triangulering ved kontroll i Blender 4.3.2. Det er fortsatt 5 694 trekanter igjen, og nettet trenger tilpassede kantløkker før det kan brukes til en ny ansiktsrigg.

**Begrensninger**

- Vinger klippet fra én modell til en annen får frynsete kanter.
- Titan strekker seg litt mellom manke og vinge når den bøyer hodet.
- Vinger foldes ikke pent. Membranen trenger egne bein eller en egen form.
- Kjeven på Classic 2.5 virker i bittet. Underleppa er litt kantet i nærbilde. Andre hodeformer trenger egne mål. De tidlige forsøkene med flat munnhule ga for tynn hake ved 30 grader.
- Strider v2 har lukket vingefeste. Vingene treffer fortsatt nakken på toppen av slaget og under bitt.
- Bittet er kort og litt stivt. Det er en prøve, ikke ferdig animasjon.

**Beviser ikke ennå:**

- At metoden tåler en annen kroppsplan. Alle tre har fire bein og to vinger.
- At den er rask nok på telefon.
- At den gir godkjente babyer og ungdrager.
- At drage nummer 50 er like god. Landemerkene ble satt for hånd.

## Krav til neste referansebilder

Hele oppskriften står i ferdigheten `dragon-references`. Det viktigste: vingene halvt ut og fri fra kroppen, luft ved vingeroten, halen strukket ut, tydelig munnlinje, store øyne framover, jevnt lys uten malte skygger, og deler som skal byttes tegnet alene.

## Slik løser vi det som mangler

Classic 2.5 har blunk i viserne og en bevegelig underkjeve i GLB-filen. Arbeidet kan fortsette uten eksterne kreditter. Detaljene står i [undersøkelsen](../knowledge/research/2026-12-25-blender-rigging-3d.md).

| Mangler | Metode | Bestått når |
| --- | --- | --- |
| Munn | Skjær langs den malte munnlinjen, gi underkjeven et eget bein og lag en mørk munnhule inni | Ingen hull eller rifter fra 0 til 30 grader |
| Blunk | Mal øyelokket i skyggeleggingen, styrt av ett tall. Ingen ekstra form | Leses som et blunk i telefonstørrelse |
| Vingefolding | Ett eller to ekstra bein i hver membran, mellom fingrene | Foldet vinge uten sammenklemte flater |
| Drakter | Gråtoner, en maske med fire områder og en liten fargestripe per drakt | Buk, klør og øyne beholder fargen |
| Byttbare deler | Fast feste per arkitektur. Delen går inn i kroppen med en krage eller skjell over skjøten | To kropper, ingen synlig skjøt |
| Baby og ungdrage | Vurder egne kropper mot [2.14](CLASSIC_GROWTH.md). Del funksjoner og tilpass leddmål og vekt per alder | Alder og familie skal være synlig ved samme bildestørrelse |

## Riggfamilier

| Familie | Arkitekturer | Status |
| --- | --- | --- |
| `quadruped-winged` | Classic, Titan, Strider, Drake, Sprite, Mech, Hydra | Bevist på tre |
| `biped-wingarm` | Wyvern, Cockatrice | Prøvd på Wyvern i tre aldre. Cockatrice er uavklart. |
| `chain` | Serpent, og halser til Hydra | Ikke prøvd |

Den firbente familien er prøvd på Classic, Titan og Strider. De fire andre er **antatt** å passe. Mech trenger harde deler med ett bein hver, og Hydra en ny modul for flere halser.

## Rekkefølge

[Arbeidsplanen for Species Creator](SPECIES_CREATOR.md) viser hvordan vi nå foreslår å ta punktene under. Vekst og utskiftbare deler prøves tidlig på Classic. Numrene under beholdes for å kunne spore hva som gjenstår.

| Nr. | Gjør | Kreditter | Hva skal avgjøres |
| --- | --- | --- | --- |
| 1 | **Munn og blunk på Classic.** Prøv samme punkter på Titan og Strider | 0 | Kan modellene beholdes, eller må de lages på nytt? |
| 2 | **Mål på eierens telefon** | 0 | Grensene i [ASSET_STANDARD](ASSET_STANDARD.md) settes |
| 3 | **Membranbein og vingefolding** | 0 | |
| 4 | **Prøverigg Wyvern v.2** i ny familie | 0 | |
| 5 | **Maske og tre drakter på Strider** | 0 | Er både kropp og element gjenkjennelige? |
| 6 | **Classic ferdig:** resten av bevegelsene, ungdrage og baby | 0, eller ca. 25 hvis den må lages på nytt | Er alle stadier og bevegelser godkjent? |
| 7 | **Løse deler:** én vinge, én hale og ett par horn på to kropper | Trolig, prisen først | Tåler skjøtene bevegelse? |
| 8 | **Wyvern og Serpent** fra nye referanser | Ca. 25 hver | Sjekk bildene og avklar prisen med eieren |
| 9 | Resten av arkitekturene, én om gangen | Ca. 25 hver | |

Punkt 1 kommer først fordi svaret avgjør hva alle senere referansebilder må vise, og om vi bruker kreditter på nytt. Ingen masseproduksjon før fase 2 er godkjent.

Bruk egen rigg og egne bevegelser. En betalt prøve på oppdeling i deler krever egen avklaring av pris og omfang.

## Effekter

Effekter lages i kode og festes til festepunktene, så én effekt virker på alle kropper.

| Bibliotek | Eksempler | Når |
| --- | --- | --- |
| Element | Flamme, bobler, blader, gnister | Etter første drakt |
| Angrep | Pust, bitt, nedslag | Kampprøven i fase 3 |
| Sjeldenhet | Svakt lys, få partikler | Etter tre godkjente arter |

Prototypen har elleve tydelige angrepseffekter i `src/lab/arena/magic.ts`. Formene kan gjenbrukes, men koden er bundet til enkeltarter.
