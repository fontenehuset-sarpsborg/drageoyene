# Erfaringer fra drageproduksjonen

Åpne en erfaring for å se hva som ble prøvd. Dette er observasjoner. Gjeldende fremgangsmåte står i [produksjonsstandarden](DRAGON_PRODUCTION_STANDARD.md).

Oppdater [erfaringsloggen](../knowledge/lessons.json) og kjør `npm run skills -- --write` i `production`. Denne siden bygges på nytt.

<details>
<summary>2026-12-30 · Fallgruve · Sammenlign rekkefølgen av håndledd og bakpoter forfra og bakfra. Tell tær, og sammenlign halelengde og høyde på spissen fra begge sider.</summary>
<p>I første prøve av Ild Baby lå håndleddene på hver sin side av fotlinjen avhengig av synsvinkel. Andre prøve viser dem ytterst fra begge sider. Natur Baby fikk tre synlige tær etter ny tegning. En blindprøve med seks profiler og seks fronter traff alle aldre og typer, men kunne ikke avsløre disse avvikene.</p>
</details>

<details>
<summary>2026-12-30 · Virket · Prøv udelte unghorn og behold forgreningen til voksen. Kontroller også hodeandel, bryst og hvilepositur ved samme høyde og ved 65 pikslers bredde.</summary>
<p>Tre uavhengige AI-kontrollører sorterte de seks reviderte hvilefigurene riktig. To fikk også de gamle og traff like godt. Ingen påvist gevinst i treffprosent. Natur Young og Adult ble fortsatt vurdert som like.</p>
</details>

<details>
<summary>2026-12-29 · Virket · Kontroller nedre vingeflik mot låret både i svev og under slag. Mål hvilefeil for seg. La fliken følge brystfestet med et mindre utslag og kontroller så ytterkanten i den eksporterte filen.</summary>
<p>Sprite Adult B. Første prøve ga 63 kryss i hvile og nye kryss i 48 av 711 stillinger. Etter justert flik, vingekant og hvileflate fant vi null i begge prøvene. Et forskjøvet vingepunkt på en kontrollkopi ga 28 kryss. Testen dekker de målte stillingene.</p>
</details>

<details>
<summary>2026-12-29 · Fallgruve · Prøv å gå igjen før vendingen rekker å starte. Gi potene ekstra tid til å rette seg først når kroppen har dreid. Ved nytt avbrudd er det forrige delsteget allerede med i stillingen.</summary>
<p>Rav 5 ved 30 Hz. Etter 83/128 av gangsyklusen og bare 1/15 sekund i vending gikk glidningen fra 0,09125 til 0,02709 i samme spillerprøve. 531 forløp per tidssteg. Se docs/DRAKE_ADULT.md og qa/drake-player.test.mjs.</p>
</details>

<details>
<summary>2026-12-29 · Fallgruve · Prøv gange, en kort stopp og ny gange med ulike tidssteg. Gi en fastlåst pote et steg før den dras langs bakken. La hvert bein gjenoppta sin egen rytme.</summary>
<p>Rav ved 120 Hz. Maksimal glidning i 140 bytter gikk fra 0,15532 til 0,02997 etter retting i avspilleren. Ved 60 Hz steg den fra 0,03002 til 0,03029. Begge versjoner under 0,06 ved 30, 48, 60 og 120 Hz. Simulert tid, ingen telefonmåling. Se docs/DRAKE_ADULT.md og qa/drake-player.test.mjs.</p>
</details>

<details>
<summary>2026-12-29 · Virket · Ved avbrutt bitt, start overgangen fra siste synlige stilling. Prøv nytt avbrudd før overgangen er ferdig. Sammenlign begge versjoner i samme avspiller.</summary>
<p>Rav voksen, Bevegelse 4. Ved avbrudd etter 0,64 s til hvile eller gange gikk største kjevesteg fra 4,67° i den tidligere prøveavspilleren til 2,41° ved 60 Hz. I samme nye avspiller var største målte fotglidning 0,02233 for 3 og 0,01611 for 4 i 140 bytter per fil ved 48 Hz. Rykkmålet økte litt. Se qa/drake-player.test.mjs. Ingen telefonmåling.</p>
</details>

<details>
<summary>2026-12-29 · Virket · Hent samme eksport i tilkoblet Studio. Ved autorisert lokal prøve uten synk, bruk bare den uendrede leveringsposten. Sammenlign byteantall og SHA-256. Bruk eiersvaret på den synkroniserte versjonen.</summary>
<p>Serpent Adult lot seg ikke hente direkte i PC-prosessen. Nettleseren manglet privat synk. En isolert prøve med «Hent inn kopi», «Hent» og «Last ned sikkerhetskopi» ga en FBX som kunne åpnes i Blender. Byteantall og SHA-256 var identiske med den ordinære leveransen. De lokale ID-ene var ulike. Bare én eksport ble sammenlignet.</p>
</details>

<details>
<summary>2026-12-29 · Virket · Bruk Tripo Studio MCP først. En utlogget nettleser sier ingenting om koblingen. Sjekk eiersvar og avtalt pris. Hent samme jobb med ID eller bestillingsnøkkel etter avbrudd.</summary>
<p>Ved Adult-prøven viste nettleseren innlogging. Den tilkoblede kontoen tok imot fire kontrollerte PNG-filer. Én jobb ble fullført på 108 sekunder og én FBX-eksport ble klar. Faktisk trekk var ikke synlig i koblingen.</p>
</details>

<details>
<summary>2026-12-29 · Virket · Vis like brede silhuetter uten farge i ulik rekkefølge for hver kontrollør. Prøv også de utstrakte profilene. Stillingen kan avsløre alderen uten at ansiktet er lesbart i spill.</summary>
<p>I den første reviderte rekken bommet begge kontrollørene på alle tre aldrene. Med kortere horn og lavere bue på Young og mer luft i kveilen på Adult sorterte tre nye kontrollører alle tre riktig ved 65 pikslers bredde. Flere trekk, rekkefølgen og kontrollørene endret seg. Prøven gjelder tegninger i visningspositur.</p>
</details>

<details>
<summary>2026-12-29 · Fallgruve · Sjekk høyden på halespissen bakfra mot begge profiler. Fire bilder kan vise ulik positur. Se eierens krav om Tripo for nye 3D-modeller i trinn 3 før bestilling.</summary>
<p>I to av tre første Serpent-ark satt den gylne halespissen klart lavere bakfra enn i profil ved lik figurhøyde. Dette er en bildekontroll før modellering.</p>
</details>

<details>
<summary>2026-12-29 · Virket · Før du ber om en ny telefonprøve, sjekk den lagrede rapporten mot riktig familie, versjon, filavtrykk og gjeldende kontroll. Ytelse gir ingen eiersvar.</summary>
<p>Classic Kronesett og Wyvern Havbris hadde begge tre gyldige klipp. Samme prøver med byttet versjon eller uten telefonmarkering ble avvist. Flokk og varme er separate prøver.</p>
</details>

<details>
<summary>2026-12-29 · Fallgruve · På en nesten loddrett hals må siden følge kroppen. Hold et sideplan gjennom svingen og kontroller buken fra begge sider under bevegelse.</summary>
<p>I første Sjøkrone-prøve skiftet buken side ved hals og hale når tangent og verdensaksen var nesten parallelle. Separate retninger i kveil og hals fjernet fargeskiftet i profil.</p>
</details>

<details>
<summary>2026-12-29 · Fallgruve · Behold de opprinnelige nøklene når du deler mobilprøver. Les begge arkitekturer ved oppstart og etter lagring. Knytt resultatet til modellutgaven.</summary>
<p>Bekreftede prøver lå i et eget lager på telefonen. Den vanlige arbeidsmappen så ingen endring, og en kontroll av bare siste Git-versjon ville hoppet over dem.</p>
</details>

<details>
<summary>2026-12-29 · Fallgruve · Prøv en voksen mot seg selv før du godtar en ny visning. Sjekk at kroppen og vingene har de samme beinknutene i samme rekkefølge før de deler skjelett i kopien.</summary>
<p>Før/etter avviste voksen i Dragon Creator. Ved kopiering fikk vingene et annet skjelettobjekt med de samme beinknutene. Sammenligning virker på alle tre aldre etter kontrollen.</p>
</details>

<details>
<summary>2026-12-29 · Fallgruve · Tell også synlige påbygg som deler skjelett med kroppen. Prøv tyngste kombinasjon på hver alder og en hel drakt i viseren.</summary>
<p>Solvakt med seks nye deler viste ingen advarsel. Påbyggene la til 2 040 trekanter og summen ble 26 890. Uten hjelm, hornring og beinskinner ble det 24 574 før effekter. Dette måler geometri, ikke fart på telefon.</p>
</details>

<details>
<summary>2026-12-29 · Virket · Avklar proporsjonene på én figur, ta så alle fire bildene. Sammenlign skisse, råform og ferdig modell hver for seg.</summary>
<p>I en blind sammenligning av en voksen kropp ble den nye utgaven valgt på fem av fem ark fra 65 pikslers omriss til fargelagt hode. Flere grep ble endret samtidig. Vi vet derfor ikke hvor mye kameravinkelen bidro.</p>
</details>

<details>
<summary>2026-12-29 · Mislyktes · Sammenlign delen mot omrisset i skissen selv om den tekniske prøven går gjennom. Tegn den på nytt hvis reparasjonen beholder feil form.</summary>
<p>En hul halefinne bestod kontrollen, men så ut som en skål. Fylling ga soppform. En ny kontur med to spisser og en ribbe fulgte skissen i den visuelle prøven.</p>
</details>

<details>
<summary>2026-12-29 · Fallgruve · Kontroller at målingen ser flatene. Prøv så en kjent feil på en kopi og bekreft at utslaget forsvinner når feilen fjernes.</summary>
<p>En prøve av ni par mellom skulder og rygg hoppet over alle punktene som skjult. En flyttet plate avslørte feilen. Ny avstandsmåling fant fem kryss. Wyvern-prøven fant også alle de 18 påførte feilene.</p>
</details>

<details>
<summary>2026-12-29 · Virket · Gi samtidige bygg hver sin tomme arbeidsmappe. Sammenlign avtrykket til hver fil i begge leveranser.</summary>
<p>To bygg brukte samme mellomfil og ett stoppet. Etter adskillelse var alle elleve modellfiler parvis like. På Wyvern ble bare den ferdige hornviseren pakket to ganger med samme resultat.</p>
</details>

<details>
<summary>2026-12-29 · Fallgruve · Bytt til hvile med åpen munn. Sammenlign kjeven og innsiden av munnen i aller første bilde med uavbrutt bitt.</summary>
<p>Alle tre Wyvern-aldre avsluttet et vanlig bitt med lukket munn. I avbruddsprøven ved 31 prosent gikk alle kjevevinklene til null på ett bilde til tross for en planlagt overgang på 0,2 sekunder. Se docs/WYVERN_AUDIT.md.</p>
</details>

<details>
<summary>2026-12-29 · Virket · Sammenlign bittet i nærbilde og i helfigur ved spillstørrelse før du øker kjevevinkelen.</summary>
<p>På Serpent Adult J01 med 65 px høy figur var den største synlige tykkelsen av det mørke munnmaterialet i én loddrett bildesøyle ca. 0,97 px ved 12° i bilde 219 og 0,65 px ved 5° i bilde 245. Én kamerabane i Blender. Ingen fysisk mobiltest eller ny terskel.</p>
</details>

<details>
<summary>2026-12-29 · Virket · Se etter lyse streker ved brynet med øyet helt åpent. Sjekk også at lokket dekker øyet helt. Spol i den eksporterte GLB-filen og sammenlign blunkvektene med vanlig avspilling.</summary>
<p>På Serpent Adult J02b forsvant en lys strek da det åpne lokket ble flyttet inn under brynet. Fra sju vinkler traff like mange stråler det åpne øyet med og uten lokk. Ved lukking traff ingen. Blink hadde samme vekt ved spoling til bilde 52, 196 og 237 som ved avspilling på PC. Lokk og hud overlapper ved lukking. Ingen telefonmåling.</p>
</details>

<details>
<summary>2026-12-29 · Virket · Mål strekk langs kragekanten på samme bevegelse før og etter en lokal vektendring. Test hvor mye plass et bukfeste har mot bakken gjennom hele klippet, også når huden har fri plass utover.</summary>
<p>På Serpent Adult falt største kantstrekk i nysgjerrig positur fra 49,5 til 29,5 prosent etter justering av 110 vektsett. Kantene på øyelokkene inngår ikke i tallet. På 729 bilder ga 20 hudpunkter ingen nye hudtreff langs prøvestrålene. Et tenkt utstikk under buken på 1,4 prosent av modellengden ville likevel krysset bakken i 598 bilder. Ingen montert del ble prøvd.</p>
</details>

<details>
<summary>2026-12-29 · Fallgruve · Se samme svev med og uten del i profil og skrått. Mål om delen øker tiden foran øyet og kontroller deretter et bilde.</summary>
<p>Ved vanlig størrelse dekket Håndskjold et målepunkt i profilen til Young i åtte ekstra stillinger av 59. Forfra og ved 45 grader fant vi ingen ekstra treff. Dette sier ikke at hele øyet forsvant.</p>
</details>

<details>
<summary>2026-12-29 · Fallgruve · Prøv en delt hornform på hver alder. Mål hele randen nederst ved korteste valg, selv når midten sitter inne. Kontroller også åpningen mellom spissene forfra.</summary>
<p>Månesigd fra Classic viste en del av bunnkanten på Baby og voksen Wyvern. Et dypere feste løste det i prøven med tre aldre, tre kroppsformer og tre høyder. Se docs/PART_FITTING.md.</p>
</details>

<details>
<summary>2026-12-29 · Virket · Prøv alle materialer med samme farger i nærbilde. Sjekk så hele dragen med standardfargene i liten størrelse. Bruk form eller større fargeforskjell når overflatene ser like ut.</summary>
<p>På tre balanserte Wyvern-aldre ga tolv overflater målbare forskjeller på ni former i nærbilder med felles palett. Ved 65 piksler lignet Perlemor og Månestein på Baby. Ti drager fikk 24 tegnekall med begge oppsett i nettleseren. Telefonmåling gjenstår.</p>
</details>

<details>
<summary>2026-12-29 · Fallgruve · Se docs/PART_FITTING.md for riktig kropp og alder. På buede horn må du sjekke om spissen går inn i hodet igjen. Prøv også vingehånden foran øyet i profil.</summary>
<p>På Baby og voksen traff det nye hornet hodet to steder. Etter justering av bøy og avstand per alder var bare roten i kontakt i 2 434 stillinger på tre balanserte kropper. I svev på Young passerte håndskjoldet foran et målepunkt ved øyet i 18 av 59 stillinger sett fra siden.</p>
</details>

<details>
<summary>2026-12-29 · Virket · Legg skjell og mønster på den valgte kroppsformen i hvile. La dem følge de samme punktene gjennom hvert vingeslag. Bruk store felt der vingeduken strekkes mest.</summary>
<p>På kraftig Young målte vi strekk og forkorting i brystet gjennom de samme bevegelsene. For 95 prosent av brystarealet over tid var endringen innenfor 47,0 prosent målt fra standardkroppen og 5,9 prosent målt fra egen hvileform. Selve bevegelsen var uendret.</p>
</details>

<details>
<summary>2026-12-28 · Fallgruve · Prøv kraftig bryst i hele svevet og landingen. Sammenlign med originalen i samme stilling. Slå av muskelspillet for å skille feil i kroppsformen fra feil i bevegelsen.</summary>
<p>Et utvalg av bilder overså en fold i brystet på Young. Vi fant kryss i tre målinger under svev og én under landing. Folden i svevet bestod uten muskelspill. Etter litt mindre utslag i ett punkt fant vi ingen kryss i 2 451 prøver på Young. Lokalt strekk gjenstår.</p>
</details>

<details>
<summary>2026-12-28 · Fallgruve · Mål begge hender og bakføtter hver for seg. Mål også vingens fart på begge sider av en klippskjøt. Samme sluttstilling kan skjule at vingen snur brått.</summary>
<p>To yngre kropper fikk brå vending fra flukt til landing med identiske endestillinger. Etter endret slagretning ble hoppet i vingefart mindre enn innenfor et vanlig slag. Tre aldre bestod filkontrollen.</p>
</details>

<details>
<summary>2026-12-28 · Fallgruve · Se på selve vinkelen. Bruk rett front, begge profiler og bakside med 90° mellom som målegrunnlag. Behold skråbilder til å vurdere dybde og uttrykk.</summary>
<p>I ett kontrollert sett viste frontbildet både brystet og én kroppsside. Den ene sidefilen viste mye av ryggen. Filnavnene alene identifiserte dermed ingen rett profil. Effekten på kvaliteten til en ny råmodell er ikke målt.</p>
</details>

<details>
<summary>2026-12-28 · Fallgruve · Sjekk hvilke varianter, nivåer og mellomstillinger prøven faktisk åpner. Last sluttfilen inn igjen og skill visningsfunksjoner fra det som følger med eksporten.</summary>
<p>I én prøve viste bildearket to av tre varianter, og kjeveprøven viste bare én ved 0° og 20°. Viseren brukte en egen formnøkkel mens de leverte modellene var statiske. Dette ble funnet ved lesing av oppskriften.</p>
</details>

<details>
<summary>2026-12-28 · Fallgruve · Sammenlign aldrene i lik høyde mot Classic Evolution. Sammenlign også én alder på tvers av familier. Varier hode, bein, bryst og holdning før pynt. Vis byggbare moduler på Mech med tydelige ledd.</summary>
<p>Første Strider-utkast beholdt nesten samme løpesteg hos Ung og Voksen. Ung ligger nå klar til sprang. Tre uavhengige vurderinger pekte også på likt trav hos unge Titan og Classic. Titan fikk et bladskjold som baby og prøver å reise seg på kraftige bakbein som ung.</p>
</details>

<details>
<summary>2026-12-28 · Virket · Skill planlagte aldre og deler fra testede fester per fil. Bruk samme formvalg med separate mål og egen nullstilling for hver alder. Bygde kropper får bare voksen og egne moduler.</summary>
<p>To Classic-sett på tre aldre ga to tegnekall med påbygg. 198 prøver i elleve bevegelser. Tunge antrekk med lettere pynt og vinger ga 0 av 1 440 over 25 000 trekanter før effekter. Telefon gjenstår.</p>
</details>

<details>
<summary>2026-12-28 · Fallgruve · Start med docs/ARCHITECTURE_START.md og kroppens delkort. Mål alle par av tunge deler med synlig utstyr. En god måling av faste antrekk gjelder bare det utvalget.</summary>
<p>På ti Classic-antrekk i Dragon Creator ved 0,31 s i flukt var 0 av 10 originaler og 263 av 1 440 kombinasjoner av horn og vinger over 25 000 trekanter før effekter. Direkte telling i motsatt rekkefølge bekreftet resultatet. Ingen måling av bildeflyt.</p>
</details>

<details>
<summary>2026-12-28 · Virket · Prøv samme sluttvalg fra to redigeringsrekkefølger. Sammenlign både punkter og lys på modellen. Fest utstyret etter at alle ledd er flyttet, også ved sammenligning og i miniatyrbilder.</summary>
<p>Vingebytte hentet frem en tidligere nakke. Endring av bein og føtter ga ulikt lys. Etter retting fikk to Classic-figurer samme resultat gjennom 120 bytter. Se apps/creator-bridge/shape.test.mjs.</p>
</details>

<details>
<summary>2026-12-28 · Virket · Mål kropp og alt utstyr sammen. Flytt og roter hele dragen før kontroll av festene. Sjekk at feste for hver effekt ligger på en trekant som faktisk tegnes etter bytte av horn eller halespiss. Gi brede ryggfinner plass uten kappe.</summary>
<p>Flere nye halespisser og horn brukte ikke de gamle festepunktene. På ti utvalgte Classic-drager fikk vi 14 tegnekall med delt utstyr mot 41 med separat tegning og samme antall trekanter. Se apps/classic-integration/README.md.</p>
</details>

<details>
<summary>2026-12-28 · Virket · Prøv beinskinnene når bakbeinet bøyes mest i gange. Senk kanten foran på bakbeinet og løft den litt fra huden. Mål yttersiden av platen og den innbøyde kanten hver for seg. Sjekk at innfatningen fortsatt berører platen når steinen flyttes.</summary>
<p>Etter justeringen gikk huden klar av yttersidene i 330 prøver på standardkroppen. Alle 3 300 steinfester hadde kontakt. Enkelte innbøyde kanter berørte huden. Se apps/classic-armor/README.md.</p>
</details>

<details>
<summary>2026-12-28 · Virket · Prøv kappen med lukkede vinger før flukt. Hold den smal ved festet og gi ryggpynten plass mellom to fliker. Kontroller mansjettene ved flere tidspunkter i steget. Tilpass kanten på forbein og bakbein hver for seg.</summary>
<p>Første kappe traff foldede vinger ved hoften. Etter justering ga 330 prøver ingen vingetreff. På spillavstand falt antall prøver med kontakt mellom mansjett og bein fra 26 av 165 til null. Se apps/classic-clothes/README.md.</p>
</details>

<details>
<summary>2026-12-28 · Virket · Kontroller opphenget både med og uten en egen halspryd. Mål kontakt med kjedet fra siden i bevegelse. På krumme horn må hengende pynt gå klar av hornspissen ved ytterstillingene.</summary>
<p>Stjernebro traff spissen på værehorn før ringene ble flyttet langs buen. Det tynne kjedet hadde en glippe mot anhenget. Etter nytt feste var det kontakt i 99 prøver med tynt kjede og 336 med valgt halspryd. Se apps/classic-jewelry/README.md.</p>
</details>

<details>
<summary>2026-12-28 · Virket · Tell aktive teksturer med skygge på og med separate kart for tre kroppsformer. Del ett skjellkart når det er det samme. Pakk like detaljkart for horn, manke og rygg i én tabell når alle kroppskartene trengs.</summary>
<p>Classic med én skygge brukte først 17 teksturplasser i fragmentprogrammet. Etter endringen brukte den 15 med separate kart og 13 i visningen. Målt i WebGL 2 i Chromium. Fysisk mobil gjenstår. Se apps/classic-foot-finish/README.md.</p>
</details>

<details>
<summary>2026-12-27 · Virket · Prøv lange manker både i bitt og ved landing. Behold festene og juster de enkelte lokkene som treffer ryggpynt eller lange horn. Kontroller ytterstillingene på begge deler samtidig.</summary>
<p>Storm, Fjær og Bølge traff ryggen i tidlig prøve. Ved full lengde måtte også Fossefall begrenses. Ytterste Fjær ble senket for å gi plass til lange horn. Se apps/classic-manes/README.md.</p>
</details>

<details>
<summary>2026-12-27 · Virket · La farge, glans, relieff og glød bli jevne der hornet går sammen i en spiss eller deler seg. Fest mønsteret til grunnformen før den strekkes.</summary>
<p>Gaffel hadde en mørk flik i delingen. Etter utjevning var alle åtte kanaler jevne der og i tuppene. 1 980 sammenligninger beholdt bevegelsen. Se apps/classic-horn-finish/README.md.</p>
</details>

<details>
<summary>2026-12-27 · Virket · Kontroller horn mot sammenfoldede vinger mens hodet snur. Prøv også innstillinger like under maks og ta tettere målinger rundt minste avstand.</summary>
<p>Krok traff Seil omtrent en femtedel ut i Undrende mellom to vanlige målinger. Etter at spissen ble løftet, gikk den klar i 31 110 prøver med tre kroppsformer. Se apps/classic-horns/README.md.</p>
</details>

<details>
<summary>2026-12-27 · Virket · Begrens også samlet utslag når bryst, skuldre og nakke går samme vei. Ta vare på ønskede verdier separat, så dempingen slipper når det er plass. Mål mellomtrinnene i tillegg til endene.</summary>
<p>På voksen Classic økte minste flate ved ytterverdiene fra 28 til 41 prosent av nøytral i samme stilling. Én kant på forbeinet ble likevel 75 prosent lengre i en mellomprøve. Se apps/classic-muscles-v3/README.md.</p>
</details>

<details>
<summary>2026-12-27 · Virket · Fest midten av hvert merke til den samme trekanten og tegn det ut fra avstanden på hver kroppsform. Behold båndet som går gjennom flere merker. Sjekk runde prikker i flukt og hvile.</summary>
<p>For to prikker på Venoms forbein gikk median lengde delt på bredde fra 2,28 til 1,08 i bevegelse. Utvalget var 600 filmruter på hver av tre former. Se apps/classic-pattern-fit/README.md.</p>
</details>

<details>
<summary>2026-12-27 · Virket · Tegn ekstra skjell på hver faste kroppsform i hvile. Test de malte mønstrene separat i bevegelse, særlig over forbeina.</summary>
<p>På Classic B Kraftig var grensen for 95 prosent av målt lengdeendring 22,41 % med egen hvilestilling mot 42,12 % med felles. Venom-flekkene endrer fortsatt form. Se apps/classic-surface/README.md.</p>
</details>

<details>
<summary>2026-12-27 · Virket · La huden rundt vingefestet stå i ro også der vingen bare har svært liten innvirkning. La ryggens bredde avta før utsiden av låret og sjekk vingen en tredel ut i slaget.</summary>
<p>På Classic fikk vi først treff ved vingefestet og senere mot låret. Etter retting ga 3 276 sammenligninger mot Muskelsystem 2.0 ingen nye treff. Se apps/classic-mantle/README.md.</p>
</details>

<details>
<summary>2026-12-27 · Virket · Prøv minste bryst med største skuldre og underarmer i gange. Demp motsatte ytterverdier sammen og sjekk folden mellom bryst og forbein i nærbilde.</summary>
<p>En flate snudde seg i gange ved motsatte valg selv om alle tre forvalgene så hele ut. Etter retting fant vi ingen nye treff eller vrengte flater i 4 524 sammenligninger. Enkelte korte kanter strakk seg fortsatt opptil 79 %. Se apps/classic-muscles/README.md.</p>
</details>

<details>
<summary>2026-12-27 · Virket · Lås skulderens punkter og den første ringen rundt dem. Del opp flater lenger ute på vingen. Test korte og brede kombinasjoner mot låret under vingeslaget.</summary>
<p>Classic med deler fikk først en åpning i Sigd, selvkontakt i Blad og treff mot låret på bred Klassisk. Etter retting var de to festeringene på 16 punkter lukket og 7 062 stikkprøver uten registrerte vingetreff. Se apps/classic-wings/README.md.</p>
</details>

<details>
<summary>2026-12-27 · Virket · Prøv vingestilling og kroppsbredde samtidig i bevegelse for hver alder. La modellen oppgi hvilke valg som virker. Behold de opprinnelige vingeslagene der ekstra rotasjon treffer kroppen.</summary>
<p>Classic Baby fikk treff ved ekstra vingerotasjon. Med den justeringen utelatt bestod fire profiler til sammen 4 620 stillingsprøver i apps/dragon-creator-model/integrity.mjs. Disse prøvene alene utelukker ikke overlapping.</p>
</details>

<details>
<summary>2026-12-27 · Virket · Kontroller både festet og den delen av flammen som går inn i halen ved størst tillatt skala. Bruk to motstående animerte punkter på en myk spiss og mål på nytt ved ny eksport.</summary>
<p>Classic 3.1 hadde feste innenfor huden, men ved 140 % kunne ild stikke ut 0,0478 enheter under Juvenile. Med kortere bunn var det minst 0,0109 enheter igjen til undersiden i 2 253 prøver.</p>
</details>

<details>
<summary>2026-12-27 · Virket · Knytt slukkingen til figurens eget treff og fall. Kontroller et nesten dødelig treff, et dødelig treff, røyk etter at kroppen ligger stille, og spoling tilbake.</summary>
<p>I Classic 3.1 holdt flammen ved 37 av 38 i skade. Ved 38 slukket bare målets flamme. Åtte scenarioer i lagkamp og bossprøve ga samme bilde etter tilbakespoling.</p>
</details>

<details>
<summary>2026-12-27 · Virket · Still inn lav, bred og høy vinge for hver kropp. Mål fri vinge mot hode, lår og gulv. Følg retningen mellom nære punkter på begge duker også rett etter toppunktet.</summary>
<p>På Classic Baby v3 ga en bane lenger bak bedre plass til hodet. Høyre duk foldet seg fortsatt. Med kontroll på begge sider var minste klaring til hodet 0,030 modellenheter og ingen selvkryss ble målt i 927 prøver.</p>
</details>

<details>
<summary>2026-12-27 · Virket · Mål begge vinger i samme positur. Lokaliser den mest strukne kanten også mellom festene. Kontroller vingespennet etter hver endring.</summary>
<p>På Classic Juvenile v3 trakk vingene i samme ryggkant. Litt mindre avstand mellom festene i lav og bred stilling senket største strekk fra 2,12 til 1,86 ganger hvilelengden. Vingespennet nådde 3,71 i svev.</p>
</details>

<details>
<summary>2026-12-27 · Virket · Mål høyde og glid per pote mens dyret bærer vekt. Sjekk posisjon og hastighet på hver side av alle klippgrenser. Vent på grensen før ordinært bytte.</summary>
<p>På Classic Baby og Juvenile v3 var største posisjonsavvik under 0,000002 enheter ved 18 skjøter. Fra glid til aktiv flukt kunne endringen i fart tilsvare omtrent én piksel ved 65 pikslers kroppshøyde og 60 bilder/s.</p>
</details>

<details>
<summary>2026-12-27 · Virket · Følg tekstursømmene gjennom iris. Ved flere øyer, flytt sammenfallende punkter likt i hvilekoordinater. Knytt øyeakse, lokkfarge og portrettutsnitt til nøyaktig eksport. Test med blikket tilbake i ro, også etter spoling.</summary>
<p>På Classic Baby og Juvenile v2 ga forskyvning i teksturen hakk ved sømmene. Med lokal øyeakse var hvilebildet pikselidentisk med originalen i Mesa og ingen lyse punkter sto igjen i de fire målte øyefeltene ved blunk.</p>
</details>

<details>
<summary>2026-12-27 · Virket · Finn ut om brynet er separat eller del av pannen. Flytt hele skallet når det er separat. Ved felles overflate, fordel bevegelsen mykt og mål både enkeltkanter og hele ansiktet ved maksimalt utslag.</summary>
<p>I skvett på Juvenile v2 strakte én kant seg 2,016 ganger. En bredere overgang fra 0,066 til 0,081 ga en topp på 1,878 ved 96 Hz. Dette er mål for dette hodet.</p>
</details>

<details>
<summary>2026-12-27 · Virket · Se etter faktisk munnrom i et snitt først. Mål hengslet og følg leppebuen. Flytt bare nødvendige hodevekter til kjeven. Fest overtennene i ganen og kontroller lukket smil, maksimal åpning og treff på den endelige filen.</summary>
<p>Classic Baby og Juvenile v2 beholdt grunnmalingen. Kjevene åpnet 18° og 19° ved 31 prosent og lukket ved treff på 46 prosent. Ingen selvkryss innen hvert skall på 1 326 tidspunkter per modell. Kontroller tannfarge på nytt ved hudbytte.</p>
</details>

<details>
<summary>2026-12-27 · Virket · Se opp under kroppen og prøv fargene på innsiden av munnen. Avgrens en fargerettelse til de aktuelle områdene på modellen. Kontroller den ferdige GLB-filen på nytt.</summary>
<p>Juvenile hadde tydelig cyan på innsiden av bakleggene og i munnen. Ved 78 UV-prøver per trekant falt antall tydelige treff fra 10 816 på originalen til null i begge statiske forhåndsvisningene. Dette fargekriteriet gjelder den røde Classic.</p>
</details>

<details>
<summary>2026-12-27 · Virket · Kontroller diagonalen i eksporterte ansiktsflater. Skill tilsiktet overlapp mot hodet fra selvkryss i hver del. Prøv steglengde, poteløft og vingeslag per alder med samme klipp.</summary>
<p>På Baby traff små flater i bakpotene hverandre under gange. Korrigert baksidetriangulering, lavere poteløft og justert vinge ga ingen selvkryss i 604 målepunkter på hver ferdige v1. Det samme sier ingenting om full flyging.</p>
</details>

<details>
<summary>2026-12-26 · Virket · Vis tre aldre på samme grunnlinje. Skill dem også ved lik bredde gjennom hode, bryst, bein og holdning. Ved tvil om en ekstra kroppsdel, se på vingen bak brystet.</summary>
<p>Classic Evolution Concept, andre utkast. I en sammenligning av svarte silhuetter ved 65 px var Young fortsatt langbeint etter at brystlinjen og potene ble ryddet. Vurderingen gjelder illustrasjonen.</p>
</details>

<details>
<summary>2026-12-26 · Virket · Tilpass hvor langt dragen bøyer seg ned til lengden på beina. Behold løftet i lufta. Prøv også spoling bakover.</summary>
<p>Classic 2.14. Etter justering var laveste punkt under 0,000002 enheter under bakken i 161 prøver per overgang. Se docs/CLASSIC_GROWTH.md.</p>
</details>

<details>
<summary>2026-12-26 · Virket · Finn overgangen mellom hud og effekt i hvileposisjonen. Lukk huden med de samme kantpunktene før du monterer en levende del. Sjekk både bar spiss og slukket flamme.</summary>
<p>Classic v8 hadde festet nær toppen av den gamle flammen. Nytt feste ved den smale ringen holdt i 1 474 poseringer, og slukket hale samsvarte med bar spiss i sluttbildet.</p>
</details>

<details>
<summary>2026-12-26 · Fallgruve · Sjekk den eksporterte GLB-filen ved samme prosent av vingeslaget. Se både etter åpne kanter og trekanter som skjærer hverandre før du velger en penere søm.</summary>
<p>Lokal Blender-prøve på Strider. Etter sammenslåing av identiske posisjoner gikk åpne kanter fra 11 til 0, men mulige skjæringer mellom trekantpar uten felles hjørner økte fra 17 til 106 i grunnposen. Prøven ble lagt bort.</p>
</details>

<details>
<summary>2026-12-26 · Virket · Sjekk det innbakte bildet i kilden før ny generering. Test høyere oppløsning og et eget øyelag i samme utsnitt, hver for seg.</summary>
<p>Classic hadde JPEG på 2048 × 2048 i FBX og 1024 × 1024 i GLB. Vi byttet bare bildet. De andre 388 dataområdene er identiske.</p>
</details>

<details>
<summary>2026-12-26 · Virket · Se på modellen uten farger. Lås områdene med kryss og sterk strekk før utjevning. Sammenlign hvilke trekanter som møtes, også mellom hele animasjonsbilder.</summary>
<p>Classic 2.1 hadde uendret antall kryss i andre forsøk, men ett kryss byttet trekant ved 35 % av vingeslaget. I tredje forsøk var alle par like ved 370 målepunkter.</p>
</details>

<details>
<summary>2026-12-26 · Fallgruve · Tell firkanter og trekanter i FBX før konvertering til GLB. Sjekk åpne kanter og om deler av vingen ligger løst oppå hverandre før rigging.</summary>
<p>Classic med Smart Mesh P2 og firkanter valgt ga 10 092 firkanter og 1 557 trekanter. Seks av sju deler var vingeduk og spiler. Målt i Blender 4.3.2 på den private prøven fra 26. desember.</p>
</details>

<details>
<summary>2026-12-26 · Fallgruve · Se på begge vinger i profil uten tekstur og mål størrelsen på hver åpning. Selv få åpne kanter kan bety at en synlig del av vingeduken mangler.</summary>
<p>Classic 2.3 hadde bare 12 åpne kanter etter sammenslåing av sømmer. De dannet to store hull, ett i hver vinge.</p>
</details>

<details>
<summary>2026-12-26 · Fallgruve · Behold nakkens vekter under haka og del hodets andel med kjeven. Se etter tenner som er malt på begge sider av kuttet. Prøv bittet sammen med nakken og ved avbrudd til gange.</summary>
<p>På Classic 2.5 strakk én kant seg til 220 % i bittet selv om kjeven virket alene. Etter retting var største strekk i bittet 179 %. Tannen følger overleppa.</p>
</details>

<details>
<summary>2026-12-26 · Virket · Se på ytterste vingespiss i profil. Den kan synke selv når vingefestet stiger. La blikket starte før hodet. Bruk navngitte klipp på samme skjelett og mål overgangene på nytt.</summary>
<p>Classic 2.6 løftet vingespissen 0,53 enheter i skvettet. 1 800 prøver i overganger uten trekantkryss. Gjentatt innlesing av de tre klippene ga byteidentiske 2K- og 4K-filer.</p>
</details>

<details>
<summary>2026-12-26 · Fallgruve · Løft brynet mest langs innerkanten. Hold bevegelsen unna den malte irisen og unngå at viseren utvider øyet samtidig. Prøv skvett forfra og undring på skrå. Sammenlign før og etter med samme tid og kamera.</summary>
<p>Classic 2.7 reduserte endringen av proporsjonene i flaten under høyre iris ved fullt løft fra 36,8 til 7,2 %. Fire former og ett ekstra spor per klipp la til 33 808 byte.</p>
</details>

<details>
<summary>2026-12-26 · Virket · Bruk første svevebilde som felles endepunkt for alle løkker i lufta. Ta med ansiktsformene. Bruk felles nøkkelbilder for rot og bein mens potene bærer vekt. Sjekk vingene litt ovenfra når dragen glir.</summary>
<p>Classic 2.8 hadde null målt avvik på 8 050 punkter ved alle 16 skjøter i lufta. Vingespennet økte fra 4,56 i vingeslaget på bakken til 5,90 i svev.</p>
</details>

<details>
<summary>2026-12-26 · Fallgruve · Ta av midlertidige lag før Three binder et nytt klipp og før hver oppdatering. Ellers kan et smil bli lagret som hvileuttrykk på modeller med ufullstendige spor. Ved overgang midt i et bilde skal uttoningen bare bruke tiden etter skiftet.</summary>
<p>Classic 2.9 fikk to regresjonstester. Et sparsomt klipp gikk tilbake til hvile uten rest, og 96 overganger fra landing til bitt med aktiv handling bestod.</p>
</details>

<details>
<summary>2026-12-26 · Virket · Gi angriperen visuell kraft og forsvareren en andel av maksimalt liv. Bruk et eget signal for dødsfall. Sammenlign samme angrep med ulik skade og samme skade på to nivåer. La et lett treff i lufta vare nær ett normalt vingeslag. Ellers kan vingenes tempo få det letteste treffet til å se kraftigst ut.</summary>
<p>Classic 2.10 bruker samme tidspunkt for treff på alle 50 nivåer. Ved 5 % skade på 5 % startliv faller dragen med svak rekyl. Ved 100 % startliv blir den stående med 95 % igjen.</p>
</details>

<details>
<summary>2026-12-26 · Virket · La forsvar starte før treffet. Hold begge kropper ved samme tidspunkt mens effektene fortsetter. Mål klaring til skjoldet også mens det reises og sjekk i nærbilde at øynene fortsatt er synlige.</summary>
<p>I Classic 2.11 passerte haka gjennom det første skjoldet omtrent et kvart sekund før kontakt. Ny vinkel og plassering ga minst 0,017 enhet klaring i prøvene med Dash på bakken og i lufta.</p>
</details>

<details>
<summary>2026-12-26 · Fallgruve · Sammenlign potene forfra og bakfra ved samme høyde. Baksiden må vise hæler og de delene av forbeina som er synlige mellom bakbeina. En rett hale er kort sett rett bakfra. Sjekk luft mellom bakhodet og vingen i begge profiler.</summary>
<p>Første Juvenile viste klør mot kameraet bakfra. Andre skjulte forbeina. I tredje sett er de delvis synlige for begge aldre. Sjekk likevel beinavstanden på modellen.</p>
</details>

<details>
<summary>2026-12-26 · Virket · Vurder angrep med begge lag i bildet i vanlig fart. La sporet dekke avstanden og start trefflys, livstap og rekyl på samme bilde. Sjekk selve livsmåleren i filmen i tillegg til tallet. La bare bossens fall flytte kameraet.</summary>
<p>I Classic 2.11b forsvant vanlige motstandere i løpet av 402–495 ms etter treff. 10 084 målte plasseringer med seks eller to drager var innenfor utsnittet.</p>
</details>

<details>
<summary>2026-12-26 · Virket · La potene ta imot før brystet synker. Nakke, vinger og hale følger etter. Mål laveste punkt på den bevegelige modellen og kontroller at kroppen blir liggende i profil. Behold skyggen og la bare navneplaten forsvinne. Prøv spoling og gjenavspilling.</summary>
<p>I 2.11b forsvant en flygende drage over bakken og bossen rullet rundt. I Classic 2.11c gir alle bein etter. Ingen kryss mellom trekanter uten felles hjørne i 1 288 målte stillinger.</p>
</details>

<details>
<summary>2026-12-25 · Virket · Gi dragen store øyne som ser framover, med mørk overkant og et tydelig bryn. Da leses blikket også på telefon.</summary>
<p>AI-notat fra vurderingen av Wyvern v.2, 25. desember 2026. Ikke et eiersvar.</p>
</details>

<details>
<summary>2026-12-25 · Virket · Ha konseptarket ved siden av deg hele tiden og sammenlign i samme vinkel. Runde 1 ble tegnet fra en beskrivelse og avvist, runde 2 ble godtatt.</summary>
<p>Eierens ord 25. desember, skulpturene i det private repoet</p>
</details>

<details>
<summary>2026-12-25 · Virket · Lag modeller fra fire bilder, aldri fra tekst alene. Tekst ga Titan feil kropp og matte farger.</summary>
<p>Titan V1 mot Titan v2</p>
</details>

<details>
<summary>2026-12-25 · Fallgruve · Ord som stein og sandstein gir grå drager. Be om én klar hovedfarge.</summary>
<p>Titan V1</p>
</details>

<details>
<summary>2026-12-25 · Fallgruve · Bruk helst FBX med innebygde teksturer for kildekontroll. Tripo-filen fra første levering lot seg ikke åpne direkte i portalen. Test hver ny eksport.</summary>
<p>Levering 25. desember</p>
</details>

<details>
<summary>2026-12-25 · Mislyktes · Der manke og vinge er tegnet inntil hverandre, vokser de sammen i modellen. Tegn luft mellom dem.</summary>
<p>248 flater måtte klippes på Strider og 141 på Titan, mot 28 på Classic</p>
</details>

<details>
<summary>2026-12-25 · Virket · Skriv bevegelser som vendinger i verdensretninger, målt i beinlengder. Prøv klippet på hver kropp før du regner med at det passer.</summary>
<p>Fire klipp på Classic, Titan og Strider</p>
</details>

<details>
<summary>2026-12-25 · Fallgruve · Se på alle bildene selv når testene er grønne. Titan hadde et hull i halsen mens alt var grønt.</summary>
<p>Prøveriggingen 25. desember</p>
</details>

<details>
<summary>2026-12-25 · Mislyktes · Deler klippet ut av en ferdig drage får frynsete kanter. Lag dem som egne deler med krage mot kroppen.</summary>
<p>tools/blender/swap.py, vingene til Classic på Strider</p>
</details>

<details>
<summary>2026-12-25 · Mislyktes · Å dreie fargene virker på kroppen, men tar med buken. Bruk en maske som sier hva som er kropp, buk, aksent og detalj.</summary>
<p>Fargeprøven av Classic</p>
</details>

<details>
<summary>2026-12-25 · Fallgruve · Mål plass til form og tekstur hver for seg før komprimering. I de første filene på omtrent 1,1 MB var mesteparten form.</summary>
<p>Målt på tre filer: 140 til 165 KB tekstur, rundt 69 KB bevegelser</p>
</details>

<details>
<summary>2026-12-25 · Fallgruve · Et klipp som spilles én gang, må holde siste stilling. Ellers blinker dragen tilbake til grunnstillingen.</summary>
<p>test/herd.test.ts: beinet falt fra 1 til 0 før rettelsen</p>
</details>

<details>
<summary>2026-12-25 · Fallgruve · En side med private modeller må aldri skrives til en mappe Git tar med. Sperren må regne fra repoets rot, ikke fra mappen du står i.</summary>
<p>Skjedde nesten to ganger 25. desember. Første sperre slapp gjennom ../docs, som er den publiserte mappen. Egen test nå.</p>
</details>
