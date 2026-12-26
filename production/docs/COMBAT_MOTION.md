# Classic 2.11 · Kampbevegelser

Eieren ønsker å se forskjell på en ny og en erfaren angriper, også når begge gjør like lite skade. Vi bruker to kopier av samme Classic v8 på en egen scene. De deler modell og klipp. Hver har sitt eget skjelett, blikk og uttrykk. [Animasjonslagene](ANIMATION_LAYERS.md) fra 2.9 og vanlig Playground kan fortsatt kjøres separat.

## Prøv selv

Kjør fra production med de låste pakkene installert. Legg v8 og tilhørende rapport med samme grunnnavn i den private mappen. Velg én modell. Filen som bygges, inneholder den private modellen og skal bli i en privat mappe.

```sh
npm run playground -- private/rigged private/Classic-2.11.html --duel classic=Classic
```

Åpne HTML-filen i en nettleser med WebGL 2. Demoen viser Dash på to nivåer, en unnvikelse og tre Wing Bash i lufta. Den stanser på siste fall. Ved redusert bevegelse starter visningen på pause. Diamanten på tidslinjen markerer øyeblikket angrepet når fram. Sett på pause her og bytt utfall. Du kan også bruke piltastene utenfor kontrollene for å gå 1/30 sekund om gangen. Velg «Begge» for å se avstanden, «Angriper» for satsen eller «Forsvarer» for fallet.

| Prøve | Nivå | Skade | Startliv | Se etter |
| --- | ---: | ---: | ---: | --- |
| Dash på bakken | 3 og 50 | 5 % | 100 % | Forskjell i sats, bue, fartsspor og rekyl. Begge etterlater 95 % liv. |
| Wing Bash i lufta | 36 | 4 og 75 % | 100 % | Samme vingeslag og trykkbølge. Den sterke reaksjonen varer lenger. |
| Unnvik og Blokk | 50 | 0 % | 5 % | Dragen hopper eller viker til siden i lufta. Ved blokkering tar skjoldet imot. Begge beholder 5 % liv. |
| Treff og Kritisk | 50 | 45 % | 100 % | Lengre stopp, gullstjerne og tydeligere rekyl ved kritisk treff. Begge etterlater 55 % liv. |
| Siste lille treff | 50 | 5 % | 5 % | Forsvareren faller med liten innledende rekyl. |
| One-shot | 3 eller 50 | 100 % | 100 % | Kraftig reaksjon, fall til bakken og lukket blikk. «Spill angrep» starter på nytt. |

Ved Unnvik og Blokk står skaden på null. Forrige verdi kommer tilbake når du velger Treff eller Kritisk. «One-shot» setter startliv og skade til 100 %. Den beholder Kritisk hvis valgt og bruker ellers Treff. Etter et overlevd angrep fortsetter blikk, pust eller svev. Pause fryser også denne bevegelsen. «Spill angrep» starter fra begynnelsen.

Skade og startliv har maksimalt liv som grunnlag. 5 % skade er like kraftig enten målet har 5 eller 100 % liv igjen. Skade er slagets styrke etter tenkt forsvar før eventuell avkorting til gjenværende liv. Ved null skade ser du fortsatt at slaget når fram. Visningen lagrer ingen spilldata.

## Hvordan bevegelsene henger sammen

- [combat.ts](../apps/playground/combat.ts) beregner ett bilde fra innstillingene og absolutt tid. Skyveknappen fra 1 til 50 gir visuell kraft mellom 0 og 1 med en svak utflating på høyere nivåer. Dette er en skala for prøven. Et framtidig kampsystem kan sende normalisert styrke direkte til bevegelsen, uavhengig av utfallet.
- [strike.ts](../apps/playground/strike.ts) bruker én tidslinje per angrep. Dash kombinerer bitt eller framoverflyging med sprang. Wing Bash bruker vingene i avgang og landing eller et slag i svev. Dragen vender siden til og sender en trykkbølge mot målet. Kraften endrer bevegelsen og sporene. Berøring mellom modellene er unødvendig.
- Treffet kommer ved 44 % av selve angrepet, etter 0,6336 s for Dash og 0,792 s for Wing Bash. Vanlige treff har en pause på henholdsvis 78 og 98 ms. Blokk har 115 ms, kritisk treff 140 ms og unnvikelse ingen pause. Eventuelt livstap vises med en gang. Farten i viseren gjelder hele forløpet.
- [defense.ts](../apps/playground/defense.ts) får sekunder i forhold til kontakt. Negative tider gir plass til å bøye beina eller reise skjoldet. Under pausen holdes tiden ved null. Angriperen fortsetter forbi ved bom og spretter tidligere tilbake ved blokk. Ved landing etter Dash er føttene plantet mens beina retter seg ut.
- [impact.ts](../apps/playground/impact.ts) skiller mellom skjold, vanlige gnister og stjernedryss. En bom får et luftspor uten trefflys. Et kritisk treff med skadeandel `s` gir reaksjonsstyrke `s + 0,42 × s × (1 − s)`. Skaden endres ikke. Selv maksimal rekyl forblir innenfor den testede bevegelsen.
- [fighters.ts](../apps/playground/fighters.ts) gir hver drage sin egen avspilling. Ved slutten av et angrep som målet overlever, kan viseren fortsette å telle sekunder for hvile. Tidslinjen og livet forblir i ro. Ved redusert bevegelse starter ingen avspillinger automatisk, kameraet slutter å zoome og trefflyset slås av.
- [reaction.ts](../apps/playground/reaction.ts) får treffets styrke og et eget valg for dødelig treff. Vanlige treff gir rekyl og tilbakegang til hvile eller svev. Ved dødsfall følger kroppen en bue ned til beregnet bakkekontakt. Beina folder seg, haka synker, halen følger etter og øynene forblir lukket. Ingen automatisk oppreisning.
- [pose.ts](../apps/playground/pose.ts) gjenoppretter hvileverdiene før hver avlesning. Det gjør det mulig å spole fram og tilbake uten at en vridning blir med til neste bilde. Effektene leser samme klokke. Ingen tilfeldige utfall, skadehendelser eller treffsignaler sendes til det gamle spillet.

## Kontroll og grenser

Kjør `npm run check` for de faste testene. I tillegg målte vi private prøver med modellen i Three.js og Blender 4.3.2.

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
