# Classic Evolution Concept 1.0

**Til visuell gjennomgang.** Det private bildet «Classic Evolution · Baby, Young og Adult» ligger under Inspirasjon i Dev Studio. Der kan eieren markere et punkt i bildet. Utkast 2 er en konseptillustrasjon. [Classic 2.14](CLASSIC_GROWTH.md) er fortsatt den separate, bevegelige prøven på v8. Voksenmodellen er uendret.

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

## Første prøve med egen kropp

1. Start med Baby etter at eierens valg av bilder er bekreftet. Bevar originaler. Følg [produksjonsstandarden](DRAGON_PRODUCTION_STANDARD.md). Ett forsøk med Smart Mesh P2, quads og 4K. I gjeldende tilkobling finnes ikke et eget valg for Game Mode. Logg faktiske innstillinger og kontroller topologien i kildefilen.
2. Sammenlign i samme kamera som bildene og [vekstprøven](CLASSIC_GROWTH.md), med og uten tekstur. Se etter fire frie poter, ubrutt hale, åpen spalte ved hodet og hele vingeduker. Undersøk blikk, munnlinje og kjeve. Kontroller at små horn og øyne tåler spillstørrelse. En uavhengig kontrollør må bekrefte at kroppen egner seg til rigging før forsøket med Juvenile. Ved feil, dokumenter og stopp neste bestilling.
3. Ved bestått kontroll og eget svar på Juvenile, gjør samme prøve for Juvenile. Se særlig på de lange beina, brystbredden, knevinkelen og vingefestet. Ingen betalt ny runde er avtalt.
4. Etter godkjent grunnlag følger egne mål, vekting, øyne og kjeve. Prøv samme bevegelser med tilpasset tempo og bakkekontakt, én oppskrift og ulike fester for horn og hale. Sammenlign med Adult og 2.14. Behold de tidligere modellene.
