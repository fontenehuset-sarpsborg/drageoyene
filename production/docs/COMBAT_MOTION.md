# Classic 2.11c · Fall i lagkamp

I «3 mot 3» bruker vi seks kopier av Classic v8 med egne skjeletter og midlertidige farger. Den røde og den blå dragen i midten gjør trekket. De fire andre blunker og puster i ulik takt. Se etter om du kan følge angrepet i vanlig fart uten å miste oversikten over lagene. Dette er en prøve av uttrykket før valg av mål og samtidige handlinger. [Animasjonslagene](ANIMATION_LAYERS.md) fra 2.9 og vanlig Playground kan fortsatt kjøres separat.

## Haleflamme fra Classic Evolution 3.1

På Adult v8 følger ilden halen også i lagkamp. Bare den som taper alle livspoengene slukker. Prøv 37 og 38 i skade med 38 igjen. Prøv et blokkert treff, flygende mål og boss. Kontroller også når du spoler tilbake før treffet. Ved redusert bevegelse forsvinner ilden uten løse gnister. Kropp, skygge og andre drager blir i bildet.

[Halefestet](CLASSIC_EVOLUTION.md#halefeste-for-neste-drage) krever at modellen kan identifiseres. En ukjent fil eller miljø uten Web Crypto beholder den opprinnelige halespissen. Ved direkte slukking i Playground kan du se effekten uten fall.

## Prøv selv

Kjør fra production med de låste pakkene installert. Legg v8 og tilhørende rapport med samme grunnnavn i den private mappen. Velg én modell. Filen som bygges, inneholder den private modellen og skal bli i en privat mappe.

```sh
npm run playground -- private/rigged private/Classic-2.11c.html --duel classic=Classic
```

Åpne HTML-filen i en nettleser med WebGL 2. «Vis demo» viser Dash, blokkering av Wing Bash, unnvikelse, kritisk vingeslag i lufta og et siste Dash. Et eget sjette klipp viser et bossfall. Det er klipp mellom bakke og luft og ved byttet til boss. Ved redusert bevegelse starter visningen på pause. Diamanten på tidslinjen markerer øyeblikket angrepet når fram. Sett på pause her og bytt utfall. Du kan også bruke piltastene utenfor kontrollene for å gå 1/30 sekund om gangen. Velg «Duell» for å skjule de fire på sidelinjen. Velg «Boss» for å sammenligne med en større motstander som kan få et langt fall.

| Prøve | Nivå | Skade | Startliv | Se etter |
| --- | ---: | ---: | ---: | --- |
| Dash på bakken | 3 og 50 | 5 % | 100 % | Forskjell i sats, bue, fartsspor og rekyl. Begge etterlater 95 % liv. |
| Wing Bash i lufta | 36 | 4 og 75 % | 100 % | Samme vingeslag og trykkbølge. Den sterke reaksjonen varer lenger. |
| Unnvik og Blokk | 50 | 0 % | 5 % | Dragen hopper eller viker til siden i lufta. Ved blokkering tar skjoldet imot. Begge beholder 5 % liv. |
| Treff og Kritisk | 50 | 45 % | 100 % | Lengre stopp, gullstjerne og tydeligere rekyl ved kritisk treff. Begge etterlater 55 % liv. |
| Siste lille treff | 50 | 5 % | 5 % | Liten rekyl. Dragen senker hodet og blir liggende mens livsfeltet forsvinner. |
| One-shot | 3 eller 50 | 100 % | 100 % | Se når potene tar imot. Sammenlign kort fall i lagkamp med lengre fall og støv i «Boss». |

Ved Unnvik og Blokk står skaden på null. Forrige verdi kommer tilbake når du velger Treff eller Kritisk. «One-shot» setter startliv og skade til 100 %. Den beholder Kritisk hvis valgt og bruker ellers Treff. Etter et overlevd angrep fortsetter blikk, pust eller svev. Pause fryser også denne bevegelsen. «Spill angrep» starter fra begynnelsen.

Skade og startliv har maksimalt liv som grunnlag. 5 % skade er like kraftig enten målet har 5 eller 100 % liv igjen. Skade er slagets styrke etter tenkt forsvar før eventuell avkorting til gjenværende liv. Ved null skade ser du fortsatt at slaget når fram. Visningen lagrer ingen spilldata.

## Hvordan bevegelsene henger sammen

- [combat.ts](../apps/playground/combat.ts) beregner ett bilde fra innstillingene og absolutt tid. Skyveknappen fra 1 til 50 gir visuell kraft mellom 0 og 1 med en svak utflating på høyere nivåer. Dette er en skala for prøven. Et framtidig kampsystem kan sende normalisert styrke direkte til bevegelsen, uavhengig av utfallet.
- [strike.ts](../apps/playground/strike.ts) bruker én tidslinje per angrep. Angriperen holder profilen og går en kort vei fram. Et varmt fartsspor i Dash eller en blå bue i Wing Bash dekker avstanden til målet. Kraften endrer bevegelsen og sporene. Berøring mellom modellene er unødvendig.
- Treffet kommer ved 44 % av selve angrepet, etter 0,462 s for Dash og 0,5456 s for Wing Bash. Trefflys, første rekyl og livstap leser samme tidspunkt. Vanlige treff har en pause på henholdsvis 42 og 55 ms. Blokk har 68 ms, kritisk treff 85 ms og unnvikelse ingen pause. Farten i viseren gjelder hele forløpet.
- [stage.ts](../apps/playground/stage.ts) holder et fast utsnitt med parallelle synslinjer og en tegnet bakgrunn. Kun et dødelig treff i «Boss» kan gi en lett innzooming.
- [defense.ts](../apps/playground/defense.ts) får sekunder i forhold til kontakt. Negative tider gir plass til å bøye beina eller reise skjoldet. Under pausen holdes tiden ved null. Angriperen fortsetter forbi ved bom og spretter tidligere tilbake ved blokk. Ved landing etter Dash er føttene plantet mens beina retter seg ut.
- [impact.ts](../apps/playground/impact.ts) skiller mellom skjold, vanlige gnister og stjernedryss. En bom får et luftspor uten trefflys. Et kritisk treff med skadeandel `s` gir reaksjonsstyrke `s + 0,42 × s × (1 − s)`. Skaden endres ikke. Selv maksimal rekyl forblir innenfor den testede bevegelsen.
- [fighters.ts](../apps/playground/fighters.ts) gir hver drage sin egen avspilling. Ved slutten av et angrep som målet overlever, kan viseren fortsette å telle sekunder for hvile. Tidslinjen og livet forblir i ro. Ved redusert bevegelse starter ingen avspillinger automatisk, kameraet slutter å zoome og trefflyset slås av.
- [reaction.ts](../apps/playground/reaction.ts) bruker skade til å bestemme rekylen. En overlevende går tilbake til hvile eller svev. Ved tap bruker både vanlig drage og boss [samme bevegelse](../apps/playground/collapse.ts). I lufta mister vingene løft, og potene tar imot etter 36 % av fallet. På bakken har dragen støtte fra starten. Beina gir etter, brystet synker og hodet hviler ved potene. Halen faller til ro sist.
- Etter treffpausen varer et vanlig fall 0,69 s på bakken eller 0,83 s fra lufta. Et bossfall varer henholdsvis 1,26 og 1,48 s. Bare bossen får støv ved brystkontakt og inntil 8 % smalere kamerautsnitt. Ved redusert bevegelse står kameraet stille.
- Bare forsvarerens livsfelt tones ut i siste del av fallet. Ved spoling tilbake kommer feltet tilbake med riktig liv. Kropp, skygge og markering forblir synlige. I egen avspilling kan du la den utslåtte dragen ligge. Laget fortsetter å bevege seg. Den automatiske demoen går videre til en separat bossprøve.
- [pose.ts](../apps/playground/pose.ts) gjenoppretter hvileverdiene før hver avlesning. Det gjør det mulig å spole fram og tilbake uten at en vridning blir med til neste bilde. Effektene leser samme klokke. Ingen tilfeldige utfall, skadehendelser eller treffsignaler sendes til det gamle spillet.

## Kontroll og grenser

Kjør `npm run check` for de faste testene. I tillegg målte vi private prøver med modellen i Three.js og Blender 4.3.2.

### Classic 2.11c

- I 2.11b begynte den flygende dragen å forsvinne mens den fremdeles var over bakken. Bossen rullet over på ryggen. Nå lander begge i profil. En prøve med mer senkede vinger ga kryss ved låret. Vi reduserte vinkelen og kontrollerte hele fallet på nytt.
- Vi målte 161 tidspunkter ved fire styrker på bakken og i lufta. De 1 288 stillingene ga ingen kryss mellom trekanter uten felles hjørne. Største målte kantlengde var 196,11 % av hvilelengden. Laveste punkt lå mindre enn 0,000002 modellenheter under bakken.
- Kontrolløren sammenlignet med 2.11b og konseptarket. 3 024 prøver av bevegelser der forsvareren overlever var uendret. 4 032 baklengs prøver ga samme resultat. Vi prøvde den pakkede viseren med Three.js, Mesa og simulerte nettleserkontroller. Vanlig nettleser og fysisk mobil gjenstår for 2.11c.

### Classic 2.11b

- Sammenlignet med 2.11 dreier Wing Bash kroppen 17 grader ved treff på nivå 50, tidligere 73,5. Vi målte ingen selvkryss i 3 940 angrepsstillinger. I 10 084 målinger av drager i lagkamp, duell og bosskamp var modellene innenfor utsnittet. Minste målte avstand mellom de to kroppene langs angrepsretningen var over to modellenheter.
- Trefflyset startet tidligere rundt 34 ms før livstap. Testene skiller nå sporet før treffet fra selve treffet. En vanlig drage forsvinner etter 402–495 ms inkludert pausen. Bare bossen ruller over på siden og blir liggende.
- Prøvd med lokal modell i Chromium i sju vindusstørrelser, med 24 kombinasjoner av visning, angrep og utfall og en gjennomgang av alle seks klipp. 390 × 844 viser hele kontrollpanelet. 320 × 568 krever rulling. Faktisk bildefrekvens og lesbarhet på fysisk telefon gjenstår.

### Classic 2.11

- Ingen selvkryss mellom trekanter uten felles hjørne i 3 940 målte angrepsstillinger og 1 444 forsvarsstillinger. Største målte kantlengde var 192,86 % av hvilelengden. Bakkekontakten i satsen til Dash er som i 2.10. Da beina rettet seg etter landing, flyttet føttene seg mindre enn 0,000001 enhet langs bakken.
- Skjoldet gikk først gjennom haka idet det kom opp. Vi endret vinkelen, flyttet skjoldet og kortet ned bevegelsen bakover. I målepunkter med Dash ved laveste og høyeste kraft og 240 prøver i sekundet var det nå minst 0,017 enhet mellom de undersøkte punktene og skjoldflaten. I nærbildet viser kameraet blokkeringen mer fra siden for å holde øyet synlig.
- Begge angrep og alle utfall ble målt i 11 932 prøver av én drage om gangen med vanlig og redusert kamerabevegelse. Utsnittet rommet modellen som kameraet fulgte. Minste målte avstand langs angrepsretningen mellom dragene ved unnvikelse var omtrent 0,85 enhet. I tillegg prøvde vi viseren i Chromium i 48 vindusstørrelser og 26 oppsett med ekstra skjermkanter.
- Ved gjennomgang av 3 424 prøver fant kontrolløren at høyrepil ved 100 % kunne nullstille den videre svevingen. Vi gjenskapte feilen i Chromium. Viseren beholder nå hviletiden ved et steg forbi slutten. I 1 712 baklengs prøver av selve bevegelsene var posisjonene og øyeuttrykkene identiske.
- Vanlig Playground ble bygget med samme modell og ga identisk fil som ved 2.10. Den separate kampviseren er fortsatt en lokal prøve. Det gjenstår å måle hastighet og lesbarhet på fysisk telefon.

### Tidligere kontroller fra 2.10 og felles begrensninger

- 2 020 stillinger av angriperen og 2 424 av forsvareren ga ingen kryss mellom trekanter uten felles hjørne. Lengste målte kant var 185,76 % av hvilelengden. I satsen til Dash var laveste punkt 0,00082 enheter under bakken. Kroppen er omtrent seks enheter lang.
- Første vingeslag skjulte ansiktet. Vi snudde rotasjonen og jevnet ut vingebevegelsen i Dash. Første fall viste nesten bare buken. Andre utgave bøyer beina, vender hodet, måler kontakt med gulvet og lar halen falle til ro. Kameraet fikk større utsnitt etter at målingen fanget en avskåret halespiss.
- Begge dragene starter i samme stilling på bakken eller i lufta. Avstand, klipp og gulv er prøvd med denne seks enheter lange kroppen. Andre proporsjoner, blandede høyder, ulike mål og avbrudd under et aktivt angrep må testes særskilt. Kontroller lesbarhet og ytelse på fysisk telefon før videre bruk. [Eierens godkjenningspunkt](AUTOMATION.md) gjelder ved gjenbruk i andre assets.
- Kontrolløren critic210 fant at en kort reaksjon kunne øke vingetempoet så mye at 1 % skade så sterkere ut enn 10 %. Ved lette lufttreff ligger varigheten nå nær ett vanlig vingeslag på 0,8 s. I de første 0,875 s etter treffpausen sank største avstand fra uskadd svev ved 1 % skade fra 1,783 til 0,045 modellenheter. Utslaget økte ved hvert av de åtte målepunktene fra 1 til 99 %.
- Viseren krever `idle`, `hover`, `flight`, `bite`, `takeoff` og `landing`. Ved manglende klipp avvises byggingen med navnene før filen skrives.
