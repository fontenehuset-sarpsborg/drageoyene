# Dragon Creator i Dev Studio

Åpne **Drager → Dragon Creator**. Velg **Voksen med deler → Deler og planer**. Bytt mellom ti utgangspunkt, oversikten over delene og det som er planlagt. Et valg blir en lokal kladd. Bruk Lagre og Mine drager for å ta vare på den. Ingen handling her godkjenner en modell i Asset Pipeline.

Dette kobler [Claudes brukerflate](../dragon-creator-ui/HANDOVER.md) fra PR 60, revisjon 57daaec4, til [Classic](../classic-integration/README.md) fra PR 79. Den opprinnelige overleveringen beskriver situasjonen før koblingen. Endringer i grensesnittet gjelder mottak av modellpakken, utgangspunkt, kameravinkler, visning av utstyr etter hver bevegelse, og raskere behandling av store oppskrifter.

| På voksen med deler | Omfang |
| --- | --- |
| Kropp | Størrelse og 21 justeringer for form og bevegelse |
| Horn, manke, rygg, halespiss, vinger og føtter | 12 former i hver av seks grupper |
| Overflate | 12 valg per gruppe, dessuten 12 egne valg for klør. 10 kroppsmønstre og ekstra skjell |
| Smykker, klær og rustning | Fire plasser i hver gruppe. Tre valg og tom plass per felt. Tre farger per gjenstand |
| Effekter | Ti lette forhåndsvisninger med tre styrker og av. Egne partikler for et kamera som kan snus. Den private flokkprøven bruker fremdeles Classic Effects 2.0 |
| Baby, Ung og vanlig Voksen | Egne grunnvalg. Ingen voksenutstyr på yngre modeller |

## Architecture Foundation 2.0

Under **Hode** kan snute, kjeve og øyne justeres på alle fire Classic-modellene. **Deler og planer → Alderssett** viser [to felles utgangspunkt og tilbakeføring](../age-parts/README.md) på de tre vanlige aldersmodellene. Velg settet på hver alder for seg. Hvert utkast og hver angrehistorikk beholdes separat. Bruk menyen for påsatte detaljer. Den fulle voksenmodellen beholder de tolv valgene per gruppe.

[Registeret](../../data/architectures.json) styrer aldersrekke, planlagte deler og skisser. [Passform](../architecture-foundation/index.mjs) krever riktig kropp, alder, fil og kompatible fester. Bare Classic er koblet til modellene. Skisser i Drager → Arkitekturer kan kommenteres per familie eller alder. De er ikke nye 3D-modeller. Tre hoder på Hydra og vingevalgene på Drake, Sprite og Cockatrice er forslag.

## Hva er til prøve?

Deler kan overlappe i frie kombinasjoner. Rustning går foran plagg på bryst og bein, skjerf foran halssmykker, bladhorn foran ringer, og tre brede rygger foran kapper. Underliggende valg er bevart. Byggeren varsler når kropp og utstyr passerer 25 000 trekanter. Dette er ingen måling av bildeflyt. [Planene](../../docs/SPECIES_CREATOR.md) og [ønskene fra Claude](../dragon-creator-ui/MODEL_REQUESTS.md) vises separat fra valgene som virker.

Prøvd i Chromium med modellpakken, blant annet med stående og liggende skjerm, lagring, sammenligning, uten farger og i flukt. Kontrollene er AI-vurderinger. Ekte iPhone og Safari, varme, alle kombinasjoner og mobiltest 7.0 gjenstår.

## Vedlikehold

- Kjør `node apps/creator-bridge/build.mjs` fra production. Bare den statiske Studio-siden under docs følger med. Kjør deretter `npm run devcenter` fra roten for ny utgave. Ikke legg inn lokale modeller eller bilder i den offentlige siden.
- Den tilkoblede private mappen leverer én pakke. Studio sjekker størrelse og innhold før mellomlagring og overlevering til den åpne siden. Ramme og vert krever samme opphav og riktig vindu. Modellene og bildene kontrolleres enkeltvis igjen. Ingen nøkkel følger med. Ved frakobling kan samme ZIP velges fra enheten. Studio har eget mellomlager for modeller. Prøv først å lagre bare Baby på den frittstående siden. Last den inn igjen, og åpne så Studio med hele pakken. Voksen med deler skal vises. Den frittstående siden skal fortsatt ha Baby.
- Kjør `node --test apps/creator-bridge/*.test.mjs apps/dragon-creator-ui/test/*.test.mjs` fra production. Kjør i tillegg `node apps/creator-bridge/shape.test.mjs /sti/til/adult-parts.glb` på den kontrollerte private modellen.
- Prøv alle ti utgangspunkt, bytt vinger flere ganger, lagre to varianter, sammenlign og åpne en igjen. Prøv også å åpne feil ZIP og å gå til Drager og tilbake. Ved behov kan koblingen rulles tilbake med én reversering av integrasjonen. Ta vare på de lokale kladdene og den private pakken.
