# Dragon Creator i Dev Studio

**Wyvern.** Åpne Wyvern i Asset Pipeline og velg Prøv Havbris. Studio henter Baby, Young og Adult av Havbris 2.1 fra den private tilkoblingen, eller du kan velge de tre GLB-filene samlet. Alle filene må bestå størrelse og innholdskontroll. Bytt alder og velg Deler og planer for tolv utgangspunkt og de seks ekstra delene. [Se delguiden](../../docs/PART_FITTING.md#wyvern) for kontroller i bevegelse. Prøv også å sammenligne en voksen med en annen voksen og bytt mellom bitt og hvile raskt. Kjør `node --test apps/wyvern-creator/*.test.mjs` fra production.

**Mobilprøve.** Start fra kortet til Classic eller Wyvern. Hver prøve har tre klipp på tolv sekunder med to sekunders oppvarming per klipp. På telefon, bekreft en bestått måling for å lagre den lokalt for den aktuelle arkitekturen og versjonen. Neste gang Dev Studio er åpent på samme enhet med tilgang til den private mappen, deles også tidligere lagrede prøver. En eldre utgave beholdt siste bekreftede måling per arkitektur. Et resultat på PC gir ingen uttelling. Testen dekker én utstyrt voksen. Flokk og varme over tid må prøves separat.

**Classic.** Åpne **Drager → Dragon Creator**. Velg **Voksen med deler → Deler og planer**. Bytt mellom ti utgangspunkt, oversikten over delene og det som er planlagt. Et valg blir en lokal kladd. Bruk Lagre og Mine drager for å ta vare på den. Ingen handling her godkjenner en modell i Asset Pipeline.

Dette kobler [Claudes brukerflate](../dragon-creator-ui/HANDOVER.md) fra PR 60, revisjon 57daaec4, til [Classic](../classic-integration/README.md) fra PR 79. Den opprinnelige overleveringen beskriver situasjonen før koblingen. Endringer i grensesnittet gjelder mottak av modellpakken, utgangspunkt, kameravinkler, visning av utstyr etter hver bevegelse, og raskere behandling av store oppskrifter.

| På voksen med deler | Omfang |
| --- | --- |
| Kropp | Størrelse og 21 justeringer for form og bevegelse |
| Horn, manke, rygg, halespiss, vinger og føtter | 12 former og én ny spesialdel i hver av seks grupper |
| Overflate | 12 valg per gruppe, dessuten 12 egne valg for klør. 10 kroppsmønstre og ekstra skjell |
| Smykker, klær og rustning | Fire plasser i hver gruppe. Tre valg og tom plass per felt. Tre farger per gjenstand |
| Effekter | Ti lette forhåndsvisninger med tre styrker og av. Egne partikler for et kamera som kan snus. Den private flokkprøven bruker fremdeles Classic Effects 2.0 |
| Baby, Ung og vanlig Voksen | 72 tilpassede former og seks spesialdeler. Eldre oppskrifter virker fortsatt |

## Architecture Foundation 2.0

Under **Hode** kan snute, kjeve og øyne justeres på alle fire Classic-modellene. **Deler og planer → Alderssett** viser [Kronesett, to tidligere utgangspunkt og tilbakeføring](../age-parts/README.md) på de tre vanlige aldersmodellene. Velg settet på hver alder for seg. Hvert utkast og hver angrehistorikk beholdes separat. Bruk menyen for påsatte detaljer. Velg Kronesett også på Voksen med deler. De seks delene kan byttes én og én. Låste felt beholdes.

### Mobiltest av Kronesett · 29. desember

Åpne Classic i Asset Pipeline og velg **Start mobiltest**. På Voksen med deler ligger samme prøve i **Deler og planer**. Den bruker en midlertidig kopi av Solvakt med alle seks spesialdeler, smykker, kappe, rustning og haleflamme. Hjelm, hornring og beinskinner er tatt av for å gi plass til kronen og potekammene. Målt med delene synlige er dette 24 574 trekanter før effekter. Hele det opprinnelige antrekket med Kronesett gir 26 890. Byggeren varsler om dette.

Gange, flyging og landing med avgang måles hver i ti sekunder etter to sekunders oppvarming. Hvert klipp må klare 55 bilder/s, 95 % av bildene innen 34 ms og ingen pause over 150 ms. Lukk eller bytt fane for å avbryte. Etter prøven hentes kladden tilbake. Bare en bekreftet måling på fysisk telefon gir de siste to poengene. Andre tilkoblede enheter leser samme resultat når modellversjonen stemmer. Denne prøven gjelder én full drage i byggeren. Den erstatter ikke flokkprøven, varmeprøven eller eierens vurdering.

Kontroll med fire private GLB-filer er beskrevet i [aldersbiblioteket](../age-parts/README.md). En annen agent sammenlignet alle aldrene i hvile og bevegelse med tidligere versjon og stilarket. Kroppsformene er gjenkjennelige. Ved enkelte vinkler på smal skjerm dekker lagreknappen litt av halen eller bakpoten. Skulderviften synes best i flukt.

[Registeret](../../data/architectures.json) styrer aldersrekke, planlagte deler og skisser. [Passform](../architecture-foundation/index.mjs) krever riktig kropp, alder, fil og kompatible fester. Bare Classic er koblet til modellene. Skisser i Drager → Arkitekturer kan kommenteres per familie eller alder. De er ikke nye 3D-modeller. Tre hoder på Hydra og vingevalgene på Drake, Sprite og Cockatrice er forslag.

## Hva er til prøve?

Deler kan overlappe i frie kombinasjoner. Rustning går foran plagg på bryst og bein, skjerf foran halssmykker, bladhorn foran ringer, og tre brede rygger foran kapper. Underliggende valg er bevart. Byggeren varsler når kropp og utstyr passerer 25 000 trekanter. Dette er ingen måling av bildeflyt. [Planene](../../docs/SPECIES_CREATOR.md) og [ønskene fra Claude](../dragon-creator-ui/MODEL_REQUESTS.md) vises separat fra valgene som virker.

Prøvd i Chromium med modellpakken, blant annet med stående og liggende skjerm, lagring, sammenligning, uten farger og i flukt. Kontrollene er AI-vurderinger. Ekte iPhone og Safari, varme, alle kombinasjoner og mobiltest 7.0 gjenstår.

## Vedlikehold

- Kjør `node apps/creator-bridge/build.mjs` fra production. Bare den statiske Studio-siden under docs følger med. Kjør deretter `npm run devcenter` fra roten for ny utgave. Ikke legg inn lokale modeller eller bilder i den offentlige siden.
- Den tilkoblede private mappen leverer én pakke. Studio sjekker størrelse og innhold før mellomlagring og overlevering til den åpne siden. Ramme og vert krever samme opphav og riktig vindu. Modellene og bildene kontrolleres enkeltvis igjen. Ingen nøkkel følger med. Ved frakobling kan samme ZIP velges fra enheten. Studio har eget mellomlager for modeller. Prøv først å lagre bare Baby på den frittstående siden. Last den inn igjen, og åpne så Studio med hele pakken. Voksen med deler skal vises. Den frittstående siden skal fortsatt ha Baby.
- Kjør `node --test apps/creator-bridge/*.test.mjs apps/dragon-creator-ui/test/*.test.mjs` fra production. Kjør i tillegg `node apps/creator-bridge/shape.test.mjs /sti/til/adult-parts.glb` på den kontrollerte private modellen.
- Prøv alle ti utgangspunkt, bytt vinger flere ganger, lagre to varianter, sammenlign og åpne en igjen. Prøv også å åpne feil ZIP og å gå til Drager og tilbake. Ved behov kan koblingen rulles tilbake med én reversering av integrasjonen. Ta vare på de lokale kladdene og den private pakken.
