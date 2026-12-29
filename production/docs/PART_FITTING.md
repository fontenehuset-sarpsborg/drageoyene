# Slik lager og tilpasser vi dragedeler

Finn kroppen og alderen som skal få delen. Les nedover for å se hva som endres med alderen. Høyre kolonne viser hva vi kan låne fra en annen kropp, og hva som må bygges på nytt.

[Classic](#classic) · [Wyvern](#wyvern) · [Serpent](#serpent) · [Titan](#titan) · [Strider](#strider) · [Drake](#drake) · [Sprite](#sprite) · [Cockatrice](#cockatrice) · [Hydra](#hydra) · [Mech](#mech)

**Målet for første utvalg er 3–6 egne Wyvern-former.** Flere deler velges senere. Et par teller én gang. Samme form på tre aldre trenger tre passformer og teller fortsatt én gang. En form reservert for én kropp blir der. Andre kan låne måten å bygge den på.

## Før du prøver

1. Finn riktig alder i [kroppsplanen](../data/architectures.json). Kontroller filversjonen og eiersvaret i Asset Pipeline før du bygger videre på en annen modell. Mangler et egnet feste, lar du valget være av.
2. Tegn delen i grått. Merk hvor den møter huden, hvilken vei den peker og hvor langt den kan bevege seg. Mål på den valgte kroppen i hvile. Behold ID-en til en felles form. Mål bredden ved det nye festet og lengden fram til nærmeste bevegelige del hver for seg.
3. Bytt mellom original og prøve ved samme tidspunkt. Se formen på 65 pikslers bredde og festet på nært hold. Prøv bevegelsen i raden, smal og kraftig kropp der de finnes, og største nabodel. Bytt tilbake og se at originalen er helt gjenopprettet.

**Radene er forslag til prøver.** Noen eksempler forutsetter deler som fortsatt er på tegnebrettet. Bare avsnitt merket «Prøvd» beskriver tidligere resultater. En plan i dette dokumentet åpner ingen valg i Dragon Creator.

## Classic

**Prøvd.** [Aldersprøven](../apps/age-parts/README.md) har egne mål for tre kropper. Vanlig voksen og voksen med fullt delbibliotek bruker ulike modellfiler.

| Alder | Lag en ny del | Tilpass en del fra en annen kropp |
| --- | --- | --- |
| Baby | Legg to korte hornknopper bak brynene. Begge øyne skal synes når hodet bøyes. | Prøv en felles hornbue fra Titan. Smal inn roten til den runde pannen og sjekk blunk forfra. |
| Young | Legg en lav kam mellom vingene. Hold den fri fra skuldrene i trav. | Følg Striders måte å dele opp kammen på. Mål avstanden mellom platene på nytt når ryggen bøyes. |
| Adult | Fest en delt manke bak kjeven. La halsen fylle seg under bitt uten å skyve lokkene inn i kinnet. | Tilpass en felles ryggplate fra Titan. Kort ned sidene til begge vinger kan foldes tett inntil kroppen. |

## Wyvern

**Prøvd.** Alle tre aldre bestod [filkontrollen for bærende vingearmer](ASSET_STANDARD.md#bærende-vingearmer). Avstanden fra håndledd til støtteflate kan variere. Mål begge sider før du legger til noe på hånden.

| Alder | Lag en ny del | Tilpass en del fra en annen kropp |
| --- | --- | --- |
| Baby | Bygg en kort krok på oversiden av hvert håndledd. Se fra bakken at begge støtteputene fortsatt treffer først. | Prøvd med Månesigd fra Classic. Senk hele roten bak brynet på den runde pannen. Løft buen til det er luft over den blå kammen sett forfra. Sjekk korteste valg fra siden. |
| Young | La styrebladet følge det siste haleleddet. Se ovenfra om det går klar av vingene i sprang og landing. | Prøvd med Månesigd fra Classic. Bruk smalere bue enn på Baby. Mål begge kantene ved pannen på nytt og se at spissene fortsatt har luft mellom seg i flukt. For manke kan du prøve oppdelingen fra Classic. Avslutt lokkene over skulderen og sjekk begge sider når vingearmene løftes. |
| Adult | Rett håndleddsdelen bort fra albuen. Se fra siden når armen går fra å bære brystet til å slå ut i flukt. | Prøvd med Månesigd fra Classic. Flytt festet litt tilbake og ned, særlig ved kort bue. Sjekk bittet og se begge hornpar på skrå. Ved vingeprøve kan du låne ytterkanten fra Classic. Behold Wyverns skulder, håndledd, fingre og støttepute. Prøv full fold og vekt på hendene. |

**Prøvd 29. desember 2026.** [Månesigd](../apps/part-transfer/README.md) beholder samme ID, `moon`, på alle tre aldre. Dette er ett delt pannepar i tillegg til hornene bak på grunnmodellen. Wyverns seks egne former blir på Wyvern. Først var deler av bunnkanten synlig på Baby og voksen selv om midten satt inne. Etter justering av festene gikk hele kanten klar av utsiden i de målte stillingene. Se buen forfra og på skrå. Rett fra siden ser spissene ut som én.

**Prøvd.** [Tolv overflater](../apps/part-surfaces/README.md) fra Classic er prøvd på tre aldre. Behold festet til Wyvern. På Baby bør vi sjekke fargene i liten størrelse. På Young må vi se om vingehånden dekker øyet i svev. På voksen må lys og maling holdes unna munnen når delene tegnes sammen under bitt.

**Havbris i Dragon Creator, 29. desember 2026.** Velg Wyvern og alder, deretter Deler og planer og Havbris. Sammenlign med originalen fra samme vinkel. Kjevebuen skal la munnen åpne, og skulderstrøkene følge brystet. Albuekilene og den korte fingerhinnen skal følge vingehånden, også når den bærer vekt. Sjekk spredningen i haleroret bakfra og tåviften i gange. Behold støtteputen og hornene bak på hodet. I profil kan hånden fortsatt passere foran øyet i svev.

Fra `production`, kjør `node apps/wyvern-creator/verify-specials.mjs MAPPE` og `node apps/wyvern-creator/verify.mjs MAPPE` med private `baby.glb`, `young.glb` og `adult.glb`. Prøv utstyret med `node apps/wyvern-creator/gear.test.mjs MAPPE`. Test deretter bitt → hvile → bitt raskt og sammenlign to voksne med Før/etter. Mål med utstyr og effekt på fysisk telefon separat.

## Serpent

| Alder | Lag en ny del | Tilpass en del fra en annen kropp |
| --- | --- | --- |
| Baby | Legg en kort krage rett bak hodet. Underkanten må gå klar av bakken når hodet senkes. | Fest en liten felles haletupp fra Classic til slangekroppens eget siste ledd. Prøv en trang vending. |
| Young | Bygg bukplater langs den rette kroppen. Bøy den til en S og se etter gliper i ytterbuen. | Del opp en lang ryggkam fra Strider ved hver bøy. Kort ned platene der de møtes på innsiden av svingen. |
| Adult | Fold nakkekragen ut over kveilen. Sjekk at den kan lukkes igjen når hodet trekkes inn. | Bruk Titans måte å legge plater i lag på. Gjør dem smalere rundt kveilen og prøv kontakt mellom to kroppsringer. |

## Titan

| Alder | Lag en ny del | Tilpass en del fra en annen kropp |
| --- | --- | --- |
| Baby | Løft forkanten av det lille bladskjoldet. Pannen må kunne titte fram uten at øynene skjules. | Spre festene til en felles Classic-hornbue over den brede pannen. Sjekk avstanden til skjoldet når hodet vippes bakover. |
| Young | Del skuldervernet ved frambeinet. Se at begge poter kan løftes når dragen reiser seg. | Prøv en felles brystrem fra Classic. Mål rundt brystet på nytt i oppreist stilling og sjekk begge armhuler. |
| Adult | La de store ryggplatene overlappe mot halen. Hold vingefestene åpne under hele slaget. | Legg en felles Classic-manke i kortere lag. Flytt nederste rad fram hvis den møter skulderbladene i gange. |

## Strider

| Alder | Lag en ny del | Tilpass en del fra en annen kropp |
| --- | --- | --- |
| Baby | Rund av halespissen. Sving den inn mot potene mens dragen sitter, og sjekk snuten. | Prøv en felles dusk fra Sprite. Flytt festet ut på halespissen og sjekk at dusken går klar av bakken. |
| Young | Legg en lav kam langs ryggen. Prøv overgangen fra lav start til fullt sprang. | Tilpass en felles leggskinne fra Classic til det lange underbeinet. La hasen bøyes helt uten at skinnen treffer poten. |
| Adult | Trekk kinnlokker bakover langs den høye halsen. Sjekk vingetoppen når hodet snus. | Lån omrisset av en felles Classic-vinge. Behold det lukkede festet på Strider. Kontroller hals og vingespiss gjennom hele slaget. |

## Drake

Eksemplene følger den vingeløse skissen. Sjekk skulderplassen på nytt hvis vingene kommer til.

| Alder | Lag en ny del | Tilpass en del fra en annen kropp |
| --- | --- | --- |
| Baby | Legg små plater langs ryggen. La den brede snuten komme helt ned mellom potene. | Tilpass en felles poteform fra Classic. Behold Drakes tær og sjekk sålen når den skyver fra med frambeina. |
| Young | Plasser nesehornet på oversiden av snuten. Prøv lav graving uten å stenge blikket. | Prøv et felles skuldervern fra Titan. Del det ved frambeinet og sjekk hele gravetaket. |
| Adult | Utvid halespissen til en spade. La undersiden gå klar av bakken ved bråstopp. | Tilpass en felles kinnbeskytter fra Classic til den brede overkjeven. La underkjeven åpne seg fritt i bitt. |

## Sprite

| Alder | Lag en ny del | Tilpass en del fra en annen kropp |
| --- | --- | --- |
| Baby | Bøy følehornene ut fra pannen. Hold løkkene fri av vingene ved første lille svev. | Gjør en felles brystrem fra Classic smalere. Senk spennen slik at forpotene kan trekkes helt inn. |
| Young | Bygg en lukket haleknopp. Se at den holder seg samlet ved raske retningsskift. | Prøv en rund ytterkant fra en felles Classic-vinge. Tilpass lengden til korte slag og se etter flimring i spillstørrelse. |
| Adult | Åpne knoppen til en blomst. La bladene følge haletuppen uten å treffe bakbeina ved landing. | Lån måten Cockatrice åpner en vifte på. Mål hvert blad fra blomstens sentrum. Sjekk hele åpningen i svev. |

## Cockatrice

Avklar om vingene bærer vekt før du velger vingefester.

| Alder | Lag en ny del | Tilpass en del fra en annen kropp |
| --- | --- | --- |
| Baby | Fest den korte kammen over pannen. Se i profil at nebbet kan åpnes når hodet senkes. | Del opp en felles halskrage fra Sprite i korte dunlag. Hold undernebbet synlig ved bitt. |
| Young | Legg en kort fjærrekke på hver vinge. Hold løpebeina fri når vingene trekkes inn. | Fest en felles leggpynt fra Strider over sporen. Se bakfra at beina går klar av hverandre i løp. |
| Adult | Spre halefjærene fra én rot. Sjekk ytterfjærene mot vingene når viften åpnes. | Bruk Classics metode for vinger som er fri av bakken, eller Wyverns for bærende armer. Prøv landing før fjærene festes. |

## Hydra

Her følger vi vekstforslaget med ett, to og tre hoder. Hvert hode trenger eget feste for horn, blikk, kjeve og pust.

| Alder | Lag en ny del | Tilpass en del fra en annen kropp |
| --- | --- | --- |
| Baby | Sett en kort krage på den ene halsen. Kontroller haken mot brystet i bitt. | Bruk en felles hornbue fra Classic. Mål festene på den runde pannen og sjekk avstanden til ryggen når hodet heves. |
| Young | Legg kinnplater på utsiden av de to halsene. La hodene vende mot hverandre samtidig. | Del en felles brystplate fra Titan rundt begge halsrøttene. Prøv bitt med bare det ene hodet mens det andre følger et mål. |
| Adult | Fordel hornene på tre hoder i vifte. Prøv alle tre hodeparene, deretter tre samtidige bitt. | Hent prinsippet for en krage fra Serpent. Mål fri plass separat på de tre halsene. Prøv ytterhodene mot vingene i flukt. |

## Mech

Kun voksen. Bygges sist, med store utskiftbare enheter.

| Alder | Lag en ny del | Tilpass en del fra en annen kropp |
| --- | --- | --- |
| Adult | Bygg ett stivt vingepar med hengsler. Kontroller klaring til førerhus og bein ved full fold og etter modulbytte. | Bruk vingeslaget til Classic som bevegelsesreferanse. Lag egne plater og ledd. Ingen organisk vinge eller hud overføres. |

## Etter en prøve

Legg erfaringen under riktig kropp. Bruk én linje per alder og del. Hold originalfiler og private målinger i det private arkivet. Før overførbare funn i [erfaringsloggen](../knowledge/lessons.json).

| Alder og form-ID | Ny eller tilpasset fra | Feste, retning og størrelse | Bevegelse og vanskeligste stilling | Resultat, begrensning og dato |
| --- | --- | --- | --- | --- |
| … | … | … | … | … |

[Forslag til former](ARCHITECTURE_PARTS.md) · [Produksjonsstandard](DRAGON_PRODUCTION_STANDARD.md) · [Kontroll av fil og alder](../apps/architecture-foundation/index.mjs)
