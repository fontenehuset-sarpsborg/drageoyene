# Classic Evolution · fra konsept til uttrykk

**[Åpne Baby og Juvenile v2 sammen](../../docs/development-center/index.html#playground/classic-baby-base@2?mot=classic-young-base@2)** eller gå til [arbeidsoppskriften](#oppskrift-for-neste-drage). Begge er testversjoner. Nærbildet følger hodet. I helfigur får begge samme plass i bildet, slik at du kan sammenligne proporsjoner og kroppsspråk.

## Konsept 1.0

**Egne 3D-kropper er tilgjengelige i Playground.** Det private bildet «Classic Evolution · Baby, Young og Adult» ligger under Inspirasjon i Dev Studio. Der kan eieren markere et punkt i bildet. Utkast 2 er en konseptillustrasjon. [Classic 2.14](CLASSIC_GROWTH.md) er fortsatt den separate, bevegelige prøven på v8. Voksenmodellen er uendret.

## Hvilken historie forteller kroppen?

Vi tar utgangspunkt i den røde dragen øverst til venstre på [stilarket](../../docs/lab/ember/concept.webp). Behold de gylne brynene og blikket, det lille smilet, de bakovervendte hornene, den kremhvite buken, de brede potene og halens bue. Rødfarge og ild gjør familien lett å sammenligne. Arkitekturen skal tåle andre elementer.

| Stadium | Hva du skal kunne lese i ro | Bevegelse å prøve senere |
| --- | --- | --- |
| **Baby** | Et lite dyr som ser opp for å forstå verden. Rund panne, myke kinn, én liten tann, kort hals og rund buk tett på bakken. Hornknopper, små vinger og en dråpeformet flamme. | Se opp før kroppen følger etter. Korte steg, en myk vektforskyvning og litt ekstra tid til å samle potene etter landing. |
| **Young** | En ivrig ungdom midt i et steg. Slank brystkasse, lange legger og store poter. Vingene har vokst raskere enn kroppen. Hornene har begynt å bøye seg, og flammen deler seg. | Skyv vekten litt fremover, ta et lengre steg og hent balansen inn igjen. Prøv en rask start og en myk stopp. |
| **Adult** | Rolig selvtillit. Høy brystkasse, kraftige skuldre og lår, tydelig S-kurve i nakken og bred støtte i bakken. Hele hornbuen og en stor flamme. | Behold holdning og tyngde fra dagens Classic som sammenligning. |

## Vurdering av utkastene

Den første tegningen ga Young en liten vingespiss foran brystet som kunne leses som en ekstra kroppsdel. Andre utkast ryddet brystlinjen og ga beina mer fylde. Kontrolløren stilvakt sammenlignet begge utkastene med stilarket og den tidligere 3D-prøven. Ved 65 piksler i bredden per svart figur var forskjellene i hode, bein og bryst synlige. Dette er en visuell vurdering av ett bilde per stadium. Positurene hjelper lesbarheten.

## Fire sider av Baby og Juvenile

Åpne Ressurser → Asset Pipeline → Modellreferanser. Velg én alder og trykk på et bilde for å se det større. Juvenile er mellomstadiet Young. Det interne navnet forblir `young`. Begge A-settene har fire separate PNG-filer på 1024 × 1024 i rekkefølgen forfra, venstre profil, bakfra og høyre profil. Dette er utsnitt fra illustrasjoner, tilpasset lik høyde per alder. Sammenlign størrelsene på familiearket. Halen er bar fordi flammen senere skal bevege seg og slukke uavhengig av kroppen.

- **Første tegning** hadde nesten ingen luft mellom Babys bakhode og vingene. På Juvenile vendte bakklørne feil vei sett bakfra. Halene så hengende ut selv om de var strukket ut i profil.
- **Andre tegning** økte åpningen ved Babys vinger fra 2–3 til 18–19 bildepunkter i profilene. Hæler og haler så riktigere ut. Begge forbeina forsvant likevel sett bakfra.
- **Tredje tegning** viser nå deler av forbeina. Kontrolløren stilvakt sammenlignet alle åtte leverte filer og silhuettene ved 65 pikslers bredde. Fotlinjene varierer med høyst ett bildepunkt per alder. Avstanden mellom føttene avviker fortsatt noe fra forside til bakside. Bruk front og profiler til å kontrollere plasseringen.

Bildesettene ligger i den private mappen under `workspace/version` med navnene `version-classic-baby-turn-a` og `version-classic-young-turn-a`. Modellregisteret viser bare 3D-filer. Godkjenning gjelder ett helt sett, inkludert alder, hver fil og rekkefølgen. Nye bilder må få ny versjon. Kontroller gjeldende eiersvar fra den delte mappen før bruk. En kommentar på familiearket eller en teknisk vurdering kan ikke erstatte svaret.

## Planen for første prøve med egen kropp

1. Start med Baby etter at eierens valg av bilder er bekreftet. Bevar originaler. Følg [produksjonsstandarden](DRAGON_PRODUCTION_STANDARD.md). Ett forsøk med Smart Mesh P2, quads og 4K. I gjeldende tilkobling finnes ikke et eget valg for Game Mode. Logg faktiske innstillinger og kontroller topologien i kildefilen.
2. Sammenlign i samme kamera som bildene og [vekstprøven](CLASSIC_GROWTH.md), med og uten tekstur. Se etter fire frie poter, ubrutt hale, åpen spalte ved hodet og hele vingeduker. Undersøk blikk, munnlinje og kjeve. Kontroller at små horn og øyne tåler spillstørrelse. En uavhengig kontrollør må bekrefte at kroppen egner seg til rigging før forsøket med Juvenile. Ved feil, dokumenter og stopp neste bestilling.
3. Ved bestått kontroll og eget svar på Juvenile, gjør samme prøve for Juvenile. Se særlig på de lange beina, brystbredden, knevinkelen og vingefestet. Ingen betalt ny runde er avtalt.
4. Etter godkjent grunnlag følger egne mål, vekting, øyne og kjeve. Prøv samme bevegelser med tilpasset tempo og bakkekontakt, én oppskrift og ulike fester for horn og hale. Sammenlign med Adult og 2.14. Behold de tidligere modellene.

## To nye 3D-kropper · v1 · 27. desember 2026

Åpne [Baby og Ungdrage sammen](../../docs/development-center/index.html#playground/classic-baby-base@1?mot=classic-young-base@1) i Playground. Velg «Gå» eller «Vingeslag» og dra tidslinjen. Prøv også [Ungdrage mot Adult v8](../../docs/development-center/index.html#playground/classic-young-base@1?mot=classic-adult-base@8). Ungdrage, Young og Juvenile er samme stadium. Vekst 2.14 beholder den tidligere sammenligningen med én voksenmodell.

I Asset Pipeline finnes original og bearbeidet kropp under utviklingsstadiene. Versjon A er FBX med 4K fra fire godkjente vinkler per alder. B er den statiske 2K-prøven. De bevegelige prøvene har hver sin første versjon i modellregisteret. Dette gir ett sted å vurdere filen som faktisk spilles i Playground. AI-vurderingen der gjelder kropp og fire bevegelser. Eiersvar for gjenbruk gjelder fortsatt bare den nøyaktige versjonen eieren velger.

| Måling | Baby v1 | Ungdrage v1 |
| --- | ---: | ---: |
| Firkanter i opprinnelig FBX | 5 706 | 5 871 |
| Trekanter i tillegg i FBX | 1 480 | 1 385 |
| Trekanter i bevegelig GLB | 14 480 | 13 126 |
| Prøvelengde | 2,0 | 3,5 |
| Største målte avvik under bakken | 0,00123 | 0,00273 |

Én Tripo-generering per alder. Baby besto uavhengig kontroll av kropp, stil og egnethet for rigg før Juvenile. Begge kildene har 4 096 × 4 096 bildepunkter. Begge visningene bruker 2K fordi iriser og smilelinjer holder bedre i nærbilde. 1K ligner ved 65 pikslers bredde. 2K gir et varsel mot foreløpig mobilbudsjett. Ytelse på fysisk telefon og endelige proporsjoner i spillet er åpne spørsmål.

### Hva endret vi?

- **Baby.** Lukket fire små spalter, justerte bakpotene og ga vingene plass over lårene. Første riggeksport hadde 204 åpne kanter på fem separate ansiktsdeler. Andre fikk tette baksider, men enkelte trekanter krysset hverandre i underleppen, bakpotene og ved vingeroten. Tredje bevarte kontrollert triangulering, senket løftet av bakpotene og justerte vingebanen. De separate ansiktsdelene overlapper fortsatt hodet ved festet.
- **Juvenile.** Lukket seks spalter, glattet 20 punkter ved bakklørne, flyttet vingene bakover og justerte kontakten med bakken. Rettet blå områder i munnen og på innsiden av bakbeina. Beholdt lange legger, smalt bryst og større vinger. Første riggeksport besto.

### Hva tålte første versjon?

Begge bruker de samme fire klippene med egne leddmål, vekter og utslag. Stilkontrolløren sammenlignet GLB-filene med B i flere vinkler. En annen kontrollør prøvde 154 nøkkelposisjoner og 450 mellomposisjoner per eksport ved 96 målinger i sekundet. Ingen selvkryss i kroppen eller i hver enkelt ansiktsdel ved disse målepunktene. Beina går under bakken med mindre enn 0,08 prosent av kroppslengden på det meste.

«Bitt» viste et utfall med lukket munn i v1. Da gjensto blant annet kjeven og blunket. Kraftigere nedsving og tette vingefolder krever ny kontroll før bruk. Ta vare på materialmasker, rene leddnavn og egen passform per alder i Species Creator. Bruk [arbeidsflyten](DRAGON_PRODUCTION_STANDARD.md) og kontroller alltid eksporten i tillegg til arbeidsfilen.

## Classic Evolution 2.0 · personlighet og uttrykk

Baby prøver å forstå det den ser. Blikket leder bevegelsen, ett bryn går opp og hodet blir liggende på skakke. Juvenile sikter inn lyden raskere og finner tidligere tilbake til hvile. I begge klipp beveger nakke og hale seg sammen med hodet. Originalsmilet og malingen fra v1 er beholdt.

Prøv «Undrende» og «Skvett» i [sammenligningen](../../docs/development-center/index.html#playground/classic-baby-base@2?mot=classic-young-base@2). Spill så «Bitt» fra «Fokus» til «Treff». Se først på munnen i nærbilde og deretter på silhuetten. Sammenlign også [Baby før og etter](../../docs/development-center/index.html#playground/classic-baby-base@1?mot=classic-baby-base@2) og [Juvenile før og etter](../../docs/development-center/index.html#playground/classic-young-base@1?mot=classic-young-base@2).

| Måling i v2 | Baby | Juvenile |
| --- | ---: | ---: |
| Lengde langs X i hvile | 2,0 | 3,5 |
| Trekanter / ledd | 14 600 / 42 | 13 450 / 42 |
| Kjevens dreiepunkt i GLB, X og Y | 0,554 og 1,027 | 1,409 og 1,939 |
| Åpning i bittet | 18° | 19° |
| Tenner | Én melketann | To små hoggtenner |
| Bryn | Egne lukkede former | Del av pannen |
| Største målte kantlengde mot hvile | 1,931 × | 1,878 × |

«Hvile» varer i seks sekunder, «Nysgjerrig» i tre og «Skvett» i halvannet. Begge beholder gange, vingeslag på bakken og bitt. Klippene og de tre formene for bryn følger GLB-en. Blikk, blunk og kamerautsnitt legges på av Studio og Playground. En ekstern GLB-viser viser derfor bare deler av ansiktsarbeidet.

## Oppskrift for neste drage

Start med [produksjonsstandarden](DRAGON_PRODUCTION_STANDARD.md). Velg den siste prøven av samme ressurs. Kontroller eierens svar før gjenbruk av materiale i en annen ressurs. Teknikk og kontroller kan gjenbrukes med nye mål.

| Trinn | Dette kan brukes igjen | Dette må måles eller avgjøres på nytt |
| --- | --- | --- |
| Stil og referanser | Familie på samme grunnlinje, svarte silhuetter i 65 px, fire enkeltbilder per alder | Familietrekk, hodeandel, frie bein, avstand fra vinge til kinn og hale sett fra alle sider |
| Kilde og overflate | Arkiver original, kontroller trådnett og ren form, sammenlign faktisk eksport med original i samme lys | Åpne kanter, separate skall, reell topologi, sømmer og lesbarhet i 1K og 2K |
| Bevegelse | Samme leddnavn, klippnavn, fase og treffhendelse innen familien | Hvilelengde, leddposisjoner, vekter, skrittlengde, vingebane og kontakt med bakken |
| Ansikt | Kjeve under hode, tre brynformer, blikk før hode, ny profil knyttet til filen | Munnrom, leppebue, tannfeste, dreiepunkt, øyeakser, brynform og portrett |
| Levering | Før/etter i samme vinkel, testfil, målte data, uavhengig kontroll og historikk | Feil, justeringer, verdier ved ytterstillinger, risiko og neste forsøk |

### Bygg ett ansikt om gangen

1. **Se gjennom munnen i profil.** Finn gane, tunge og underleppe i et snitt. Ved en malt strek trengs først et hulrom. Begge Classic-kroppene hadde plass. Flytt kun aktuelle hodevekter til kjeven. Gi punkter på begge sider av samme tekstursøm lik vekt. La tenner følge overkjeven. Kontroller lukket smil, maksimal åpning rundt 31 % og lukking ved treff på 46 % i disse to bittene.
2. **Velg brynmetode.** Flytt begge sider av et separat bryn sammen. På en hel panne må bevegelsen avta mykt før iris og tinning. Prøv venstre, høyre og fokus hver for seg. Juveniles første skvett strakte én kant 2,016 ganger. Vi utvidet overgangen fra 0,066 til 0,081 modellenheter og målte 1,878 ganger etterpå. Bruk forholdet til hvile for å lokalisere problemet.
3. **Undersøk øynene før du flytter blikket.** Når iris krysser flere teksturøyer, kan en forskyvning i bildet hente farge fra et annet sted. Bruk da en lokal akse langs øyet og flytt sammenfallende punkter likt i hvilekoordinater. Mål sentrum, dybde, helning og radier. Still inn lokkfarge, pupillsenter og portrett i [øyefilene](../data/eyelids.json) under den ferdige filens SHA-256. Kontroller begge sider. La nærbildet følge hodet.
4. **Lag én tydelig reaksjon.** Bestem hva dragen oppdager og når den roer seg. Juster rekkefølge og utslag i blikk, bryn, nakke, kjeve og hale. Hold første og siste positur nøytral. Prøv stillbilder, vanlig fart og spoling før og etter klippbytte. Hvis et uttrykk krever nærbilde, gi kroppen en lesbar bevegelse i tillegg.
5. **Sjekk eksporten.** Sammenlign med forrige fil forfra og på skrå. Bruk identisk lys og kamera. Se hele figuren i liten størrelse, deretter munn og øyne. Prøv manuell blunk i pause. Spol i begge retninger og sjekk at utgangspunktet kommer tilbake. Ved hudbytte må tannfarge, munnhule, øyelokk og bryn testes på nytt.

### Gjenta og dokumenter kontrollen

De private oppskriftene ligger i modellarkivet. Start i `rigged/2026-12-27-classic-evolution/Classic-Ages-Rigging-QA.zip` for grunnriggen. For v1 til v2, åpne `rigged/2026-12-27-classic-personality/Classic-Evolution-2.0.zip`. Følg README for å bygge en kopi fra de to v1-filene. Oppskriften sjekker inngang og resultat. Ved en annen kropp må kjeve, masker og innstillinger kalibreres på nytt før bruk.

Kjør fra `production` med eksportene og rapportene i samme private mappe.

```sh
npm run assets -- "$MODELS"
npm run playground -- "$MODELS" private/playground.html
node --test test/face.test.ts
npm run check
```

Vi målte 1 326 tidspunkter per fil ved 96 Hz uten selvkryss inne i hvert skall. Baby har tilsiktet overlapp mellom ansiktsdeler og hode. Kontrollen omfatter skjelett og bryn i GLB. Blikk og blunk ble testet i viseren, der 24 bilder var identiske etter spoling frem og tilbake. Ingen lyse punkter var synlige i de fire målte øyefeltene ved fullt blunk. En annen agent gjentok 539 posisjoner per eksport og vurderte uttrykkene mot stilarket og v1.

Lagre for hver ny revisjon hvilken fil som ble prøvd, hva som så feil ut, hva som ble endret, målingen før og etter, bilder i samme utsnitt, uavhengig vurdering og gjenværende spørsmål. Her gjenstår blant annet 2K mot 1K på telefon, flystart, svev, landing, haleflamme og fester. Behold Adult v8 og vekstprøven som sammenligning.
