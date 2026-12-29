# Drageøyene – Vindfarerne

**[Dev Studio](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/development-center/)** · [Dragon Creator](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/development-center/#creator) · [Arkiv](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/development-center/#arkiv)

Aktiv utvikling skjer i `drageoyene`. Begynn med [arbeidsreglene](AGENTS.md), [dagens status](production/NOW.md) og [oversikten over kode og lagring](production/docs/REPOSITORY.md). Spillutgaven nedenfor er fryst og brukes som referanse.

## Arkiv · den spillbare prototypen

[**Galehook · Wyvern**](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/bloodline/?species=hook) · [**Ribbonbolt · Serpent**](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/bloodline/?species=ribbon) · [Embertail · Classic](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/bloodline/?species=ember)

I **Dragon Book** kan du nå velge **Baby**, **Young** og **Adult** for hver art som kan klekkes på Starfall Cay. Dra for å snu dragen. Prøv **Greet** på en unge, eller velg **Flight** og **Strike** med animasjonsknappen på den voksne. **Book** lar deg søke etter kroppstype. **3D file** gir deg en animert voksenmodell i GLB-format. Forhåndsvisningen påvirker ingen lagringer i hovedspillet.

Vil du finne dem selv? Start i [Starfall Nursery](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/#nursery). Velg **Discover**, finn side 44 og bruk **Show guided pair**. Du møter Ribbonbolt på vei til Galehook.

### Verktøy og dokumentasjon for prototypen

[**Development Center**](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/development-center/) er stedet der nye funksjoner prøves, formes og godkjennes før de når spillet. [Functions Lab](design/FUNCTIONS-LAB.md) har elleve laboratorier, og Combat Lab kan spilles nå. Portalen viser også alle ressurser i 3D, inspirasjon, status og veikart. [Slik brukes og oppdateres den](design/DEVELOPMENT-CENTER.md).

[Status og testresultater](PROJECT-STATUS.md) · [Veikart mot v1.0](ROADMAP.md) · [Spilldesign](GAME-DESIGN.md) · [Stilark](design/ART-DIRECTION.md) · [Beslutninger](DECISIONS.md) · [Åpne saker](KNOWN-ISSUES.md) · [Arbeidsflyt](AGENTS.md)

- `npm run foundation:build` lager aldersportretter, dragebok, treningskamp, øy, eventyr og kamparena i riktig rekkefølge. Byggingen av portretter bruker Playwright og Chromium med WebGL.
- `npm run foundation:status` regner ut antall tilgjengelige former, kroppstyper og oppskrifter i prosjektstatus. Den følger faktiske foreldrepar og sjekker aldersgrensene.
- `npm run foundation:check` kontrollerer status, ferdige kodepakker, hurtigbuffere, modeller og spillregler uten å skrive om filene.
- `npm run foundation:mobile` prøver aldersvelgeren i drageboka, en kamp med de to kroppstypene, frakoblet spill og ny innlasting av eksporterte GLB-filer.

### [Prøv Frostspire · The Seven Bells](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/frostspire/)

Dette er en egen prøve på neste del av reisen. Her kan du følge Northsail ut på isen uten å endre lagringen på øya. Sveip eller bruk pilene for å gli. Steinene og kanten bremser deg. Samle alle krystallene og stopp på den gylne bjellen. **Clue** viser ett trekk, og **Undo** tar deg tilbake. På tastatur bruker du piltastene, H og Z.

- De sju bjellene kan ringes på til sammen 43 trekk. Trykk **The Seven Bells** for å se dine beste resultater eller spille om igjen. Du kan løse alle brett uten lyd og uten tidsfrist.
- Etter siste bjelle finner du **Daily glide** i samme meny. Dagens brett byttes ved lokal midnatt. Det er 365 brett i rotasjon. Rekorden for hver dato blir liggende i denne nettleseren. Du mister ingenting hvis du hopper over noen dager.
- `npm run frostspire` bygger både nettversjonen og `proof/Dragon-Isles-Frostspire.html`. Den frittstående filen bruker sin egen nettleserlagring. Kjør `npm run frostspire:test` med Playwright for å sjekke alle brettene, lagring, midnatt, berøring og frakoblet spill. Bruk `QA_BROWSER=webkit node qa/frostspire-offline.cjs` for å kontrollere returreisen med WebKit.

## Dragon Isles 11.1 · Emberfall

[**Åpne verdenskartet**](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/#emberfall) · [Fortsett reisen](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/#adventure) · [Stilark](design/ART-DIRECTION.md)

Vinduene i Glass Harbour gråter røde glassperler. Seil med Mira, send sollys inn i en undersjøisk grotte og finn ut hvem som kaller på hjelp høyt over fyret.

- Fullfør kapittel 15 i Emerald Wilds. Trykk **World map** øverst på kartet og velg **Glass Harbour**. Kapittel 5 og 10 i Emberfall åpner **Drowned Fleet** og **Sky Kilns**. Du kan reise tilbake når som helst med samme lag, nivåer og erfaring.
- Emberfall har 15 kapitler, ti sideoppdrag og fem hemmeligheter. I speilgåtene snur du speilene til lyset treffer målet. Bruk **Clue** hvis du står fast. Den siste hemmeligheten krever kapittel 15, sideoppdrag 10 og de fire andre hemmelighetene.
- Før hver kamp i Emberfall kan du velge **Sun glass** for ett ekstra fokuspoeng til den første dragen eller **Tide glass** for 20 % beskyttelse mot første treff på hver drage. Trykk på samme perle for å ta den av.
- Vinn fem forskjellige kamper i Emberfall med en art som allerede er på nivå 10 for å få **Glass Wing**. Merket er kosmetisk. Under **Team** ser du hvor langt hver art har kommet. Alle 30 oppdrag gir tittelen **Skylark captain**. Med alle 15 Master-kronene i tillegg blir du **Keeper of the flame**.

### Bygg og test Emberfall

- Kjør `npm ci` og `npm run adventure`. Test reglene og den første reisen med `npm run emberfall:test` og balansen med `npm run emberfall:balance`. Mobiltestene krever Playwright med nettlesere installert.
- Kjør `QA_FULL_EMBERFALL=1 node qa/emberfall-mobile.cjs` for alle 30 oppdrag. Legg til `QA_BROWSER=webkit` for WebKit eller `QA_LIVE=1` for animerte kamper.
- Kjør `npm run adventure:offline` for å lage `proof/Dragon-Isles-11.1.html`. Denne frittstående utgaven starter ved Glass Harbour med sju arter og en egen lokal lagring. De 15 hovedkapitlene i Emerald Wilds er forhåndsspilt og kan spilles igjen.
- Etter bygging kan du sjekke oppgradering og frakoblet spill med `QA_V11_DOCS=../v11/docs node qa/emberfall-upgrade.cjs`. Bruk en separat kopi av `docs` fra `a00815a0` som utgangspunkt.

## Dragon Isles 11.0 · Adventure World

[**Spill Emerald Wilds**](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/#adventure) · [Stilark](design/ART-DIRECTION.md)

Velg **Adventure** i Tidehaven. Ingen har svart på Miras havneklokke. Let etter elvevokteren Aster fra fergekaia til kronen på det store treet.

1. Trykk på det gylne tallet eller **Begin**. I første gåte gjentar du symbolene fra venstre mot høyre. Bruk **Clue** hvis du står fast. Alle gåter fungerer uten lyd.
2. Dra kartet langs elva. Kompasset finner neste oppdrag, og boka viser 15 kapitler, ti sideoppdrag og fem hemmelige steder. Fullfør sideoppdrag i et område for å få en ledetråd. Finn glimtet på kartet.
3. Under **Team** velger du først en plass og deretter en art. Du kan velge blant de fire startartene og alle artene du har klekket på Starfall Cay. Unge drager vises i voksen kampform. Bytter du til en art som allerede er med, bytter de to plass.
4. Se motstanderens varslede trekk før du velger drage, evne og mål. **Mark** bygger fokus og kan starte en elementkombinasjon. Overvåk lederen i de fire vokterkampene. Hvert tredje trekk kan den svare med ekstra kraft.
5. I **Story** og **Classic** blir kampene lettere etter nederlag. Begge gir samme erfaring. Med **Master** kan du vinne én krone per kamp, også i omkamper. Du beholder stjerner du har vunnet tidligere. I en kamp får du én for seier, én for å beholde hele laget og én for å vinne innen turgrensen. Løste gåter gir alle tre.

Alle tre får erfaring ved seier. Første gang gir et kapittel 3 XP, en vokter eller hemmelighet 4 XP og et sideoppdrag 2 XP. Gjentakelser gir 1 XP. Hvert sjuende poeng gir et nivå frem til nivå 10. Fullfør alle 30 for tittelen **Keeper of the Wilds**. Samle alle 15 Master-kronene i tillegg for **Emerald sovereign**.

Laget, erfaringen og oppdragene lagres på øya under `adventure`. De endrer ingen kampanjeverdier, avlsaldre eller konkurranseregler i Sky League. Spillet lagrer kartet og de 50 portrettene til frakoblet bruk etter første fullførte innlasting på nett.

### Bygg og test Emerald Wilds

- Kjør `npm ci` og `npm run adventure`. Start en server i prosjektmappen og åpne `http://localhost:8000/docs/#adventure` med `python3 -m http.server 8000`. Bygg på nytt hvis du endrer spilleregler, CSS, kart eller portretter. Bygget lager to pakker med de samme reglene for å kontrollere oppdrag både i kartet og på øya.
- `node studio/build-adventure.cjs --check` avdekker gamle filer. `node --test qa/adventure-*.test.mjs` sjekker blant annet lovlige trekk, elementer, gåter, lagring og oppdragsrekkefølge. `node qa/adventure-balance.mjs` simulerer ulike taktikker og lag.
- Med Playwright og nettleserne installert tester `npm run adventure:test` mobilspill uten nett. `QA_FULL_ADVENTURE=1 node qa/adventure-mobile.cjs` spiller gjennom alle 30 oppdragene. Bruk `QA_BROWSER=webkit` for WebKit, `QA_LIVE=1` for 3D og `node qa/adventure-chart.cjs` for kart, inngang og snarveien til redet.
- `QA_V10_DOCS=../v10/docs node qa/adventure-upgrade.cjs` bruker en separat kopi av `docs` fra versjon `cca4229c` for å sjekke overgangen fra 10.0 på samme lokale adresse.
- I versjon `a00815a0` lager `npm run adventure:offline` den opprinnelige `proof/Dragon-Isles-11.0.html` med de fire startartene.

## Dragon Isles 10.0 · Breeding & Discovery

[**Åpne Starfall Nursery**](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/#nursery) · [Stilark](design/ART-DIRECTION.md) · [Avlsregler](design/DRAGON-BOOK.md)

Åpne **Starfall Cay → Dragons → Starfall Nursery** eller gå via **Journal**. Du starter med fem voksne drager, inkludert to forskjellige Embertails. I dette redet har hver av de 46 oppskriftene ett fast resultat og én plass i slektstreet.

1. La Embertail I og Reedwing stå sammen. Trykk **Create egg**. Fargen, mønsteret, stjernene og elementet gir hint om hva som skjuler seg i egget.
2. Les tegnene fra skallet. For det første egget bruker du **Warm → Shine → Sing → Hatch egg**. Ved feil kan du prøve igjen. Foreldrene er alltid trygge.
3. Fly med Ashdrift i **First flight** og **Sunset flight**. Den blir voksen på to minutter, eller ett minutt med begge leksjonene. Du kan også klekke andre egg i mellomtiden.
4. Under **Discover** kan du velge en silhuett, tolke ledetråden og trykke på foreldrene for å bytte dem. **Show guided pair** finner foreldrene til det neste egget på veien. Prøv side 50 for å følge en linje gjennom ni generasjoner.
5. Under **Family** kan du bla mellom foreldre og avkom, fly med unge drager og velge hvem som skal stå ved brygga. Trykk på dragen ved brygga for å se den på nært hold.

Alle vokser mens du er borte. Du kan jobbe med flere familier samtidig. Ingen egg går ut på dato. Ingen reklame, kjøp eller daglig oppmøte kreves. En simulering av parallelle familier uten pauser mellom mulige klekkinger nådde siste egg etter omtrent 58 dager uten leksjoner, og etter omtrent 29 dager med begge leksjonene for hver unge. Din tid avhenger av hvilke familier du følger og når du spiller.

Oppdrett og ville funn har egen fremdrift. Dragekortet i samlingen åpner riktig side i redet. Fra slektstreet kan du også spore arten i naturen. Begge delene lagres på den samme øya. Kampanjens egne egg, laboratoriets søsken, kampnivåer og Sky League forblir uendret.

### Bygg og kontroller

- `npm run world` bygger øya med stilene fra `src/world`. Ved modellendringer bruker du `npm run nursery:bake` for å oppdatere de to bildearkene. Start en lokal server i prosjektmappen med `python3 -m http.server 8000` og åpne `http://localhost:8000/docs/#nursery`.
- `npm run nursery:test` tester regler, lagring og mobilvisning med Playwright. Kjør også med `QA_BROWSER=webkit`, `QA_LIVE=1` for 3D eller `QA_FULL_BROOD=1` for å klekke alle 46 uten nett med simulert tid.
- For å sjekke oppgradering kan du hente ut `docs` fra versjon `8d725206` til en egen mappe og kjøre `QA_V9_DOCS=../v9/docs node qa/world-nursery-upgrade.cjs`. Testen bruker to kopier av spillet på én lokal adresse.
- `npm run nursery:offline` pakker øya, samlingen og redet i `proof/Dragon-Isles-10.0.html`. Dette er en egen demo med lokal fremdrift som avhenger av nettleserens støtte for lagring i filer.

## Dragon Isles 9.0 · Dragon Collection

[**Åpne samlingen**](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/#collection) · [Stilark](design/ART-DIRECTION.md) · [Drageboka](design/DRAGON-BOOK.md)

På Starfall Cay finner du **Dragon Collection** under **Dragons** og **Journal**. De elleve minnene dine fra 8.0 teller med en gang. De andre 39 dragene er gjester. Samlingen har 77 spor som du kan følge ved å leke eller fly med en bestemt drage i riktig vær. Velg vær selv. En bom koster ingenting, og du kan bytte mål underveis.

Prøv **side 10**. Trykk på gullknappen for å finne Embertail og Voltclaw. Følg deretter de to sporene i dagslys. Når Sunburst viser seg, kan du studere bevegelsene, snu dragen eller bruke den på forsiden av dagboka. Trykk på månen i samlingen for å åpne **First Flight** med disse tre dragene.

Det første av 13 stjernekart åpner straks du besøker kartene. Deretter åpner ett nytt kart hver uke. Alle blir liggende. Kjenn igjen dragene på bevegelsene deres og velg hvilket stjernebilde som skal lyse over øya. Du kan finne alle 50 dragene fra første dag. Ingen av belønningene gir kampfordeler.

Samlingen følger øyas lagring. Sky League beholder de elleve kampdragene. **Dragon Book** i laboratoriet har samme artsliste, med et eget lokalt rede og 46 kombinasjoner. En klekking der gir ingen gratis funn på øya.

For lokal utvikling kan du kjøre `python3 -m http.server 8000` fra prosjektmappen og åpne `http://localhost:8000/docs/#collection`. Bygg med `npm run world`. Kjør `npm run collection:test` med Playwright og Chromium installert. Bruk `QA_FULL_COLLECTION=1` for å spille gjennom alle sidene uten nett og `QA_BROWSER=webkit` for å teste i WebKit. `npm run collection:offline` bygger nå den samme demoen som `npm run nursery:offline`. Nettleseren avgjør om en lokal fil kan beholde fremdriften etter at du lukker den.

## Dragon Isles 8.0 · The Living World

[**Besøk Starfall Cay**](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/#world) · [Stilark](design/ART-DIRECTION.md)

Velg **Starfall Cay** på Tidehaven. Trykk på en av de elleve dragene eller finn den i **Dragons**. Du kan følge den, mate den, leke eller fly. Prøv **Embertail → Feed → Berries → Play** i solskinn. Værknappen lar deg velge når som helst. **Auto** følger en fem minutter lang syklus mens øya er i aktivitet.

Hver drage har én favoritt og ett minne. Det første minnet gir deg en hytte. Velg **Journal → Keeper’s lodge**, bla mellom tre tomter og trykk **Place here**. Du kan senere flytte eller pakke ned hytta. Når alle beboerne i et habitat har et minne, får hjemmet ny belysning eller utsmykning. Etter elleve minner lyser fyret over fossen. Vinn dragens prøve i Sky League for å se merket ved dragen på øya.

Dra for å utforske, knip for å zoome og trykk på kompasset for oversikt. Under tannhjulet kan du justere lyd, bevegelse og grafikk eller skjule knappene for et bilde. Trykk på bildet for å vise knappene igjen.

Åpne Starfall Cay med nett første gang slik at øya kan lagres lokalt. Dagboka følger lagringen på Tidehaven. Du får ingen kampfordeler og beholder laget og bygningene dine. Alle godbiter, forsøk og værvalg er gratis. Du mister ingen minner ved å ta en pause.

For utvikling bygger `npm run world` klienten og oppdaterer versjonen på hurtigbufferen. Bruk `npm run world:bake` når 3D-modellene endres. `npm run world:test` sjekker bygg, bevegelse, lagring og mobilvisning. Baking og nettlesertester bruker Playwright med Chromium. `QA_BROWSER=webkit node qa/world-mobile.cjs` kjører også mobiltesten i WebKit.

## Sky League

[**Spill Sky League på øya**](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/#league) · [Til hovedspillet](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/) · [Kampregler og tester](design/COMBAT.md)

Velg **Arena → Sky League**. I **Voyage** finner du 12 kapitler med seks lag i hvert. Vinn en kamp for å åpne neste. Seks seire og 12 av 18 stjerner åpner neste kapittel med én gang. Hver uke fra ditt første besøk blir også et nytt kapittel tilgjengelig. Alt forblir åpent, selv om du tar en lang pause.

I **Dragon trials** har hver av de elleve dragene sin egen prøve fra første dag. La prøvedragen ta en tur og vinn med den på laget. Velg merket ditt under **Crests**. Sølv, gull og krone krever at dragen har deltatt aktivt i henholdsvis 6, 18 og 36 forskjellige seire. Du kan ta ekstramålene i separate seire.

Alle elleve drager er gratis med samme treningsnivå. Ingen forsøk koster ressurser, og merker endrer bare utseendet. Fremgangen lagres på øya. Kartkampanjen, Daily og vennedueller beholder sine egne regler. Åpne ligaen og den første kampen med nett for å lagre kamparenaen lokalt.

## Combat Lab

[**Play Combat Lab 7.0 · Battle Feel**](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/arena/) · [Lead with Umbracrown on Eclipse Peak](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/arena/?species=umbra&arena=2) · [Moves, balance and tests](design/COMBAT.md)

[Try a critical Shock](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/arena/?team=storm&arena=0). Drag **Mark** to Ashdrift with Reedwing. Tap Voltclaw, check the predicted damage and tap **Cast**. Turn on the speaker to hear each dragon’s call. The winning team celebrates on the podium, with the MVP in the centre.

Pick three of eleven species under **Squad**. Each has a unique fourth spell. Drag it to a rival, or use Rain and Thorns on allies. Try [Venom](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/arena/?team=venom&arena=0), [Shatter](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/arena/?team=frost&arena=0) or [Guard](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/arena/?team=guard&arena=0). On the Venom team, drag Ashdrift’s **Venom** to Mossback, tap Duskfire and use **Burst** on the same rival. Practice stores squad choices and settings separately from the book and campaign.

[Open Dragon Book](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/bloodline/) · [Breed towards Wraith](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/bloodline/?species=wraith) · [Species design and tests](design/DRAGON-BOOK.md)

Discover 50 named species from four starters. Find a page by name, element or ability. Open **Details** to see the parents, trait and passive. Use **Find parents** to work through exactly the missing discoveries. The book has a separate local nest and a 3D export for every species. The book’s crossed swords still open the 50-model preview with Embertail’s moves and stats.

[Embertail in 3D](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/ember/) · [Try the new model in battle](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/formation/?ember=1) · [Animated GLB](docs/lab/ember/Embertail.glb) · [Art direction and automatic checks](design/ART-DIRECTION.md)

[Play Combat Lab 4.1 · 3 vs 3](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/formation/) · Drag a move to a rival, switch with a teammate or compare both art styles under **Pause → Dragon silhouettes**. [Controls and automated tests](design/COMBAT.md)

[Play Combat Lab 4.0](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/combat/) · Pick three dragons and take on three practice battles. Try a tag combo or time an ultimate. [Controls and tests](design/COMBAT.md)

[Graphics Lab 2.0 · Suncrest Cove](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/cove/) · Try four species, three building levels and two treasures in 3D, Mix and Sprites. [Mobile test results](design/GRAPHICS-LAB.md)
 
[Open Graphics Lab](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/) · [Embertail.glb](docs/lab/Embertail.glb) · [Models, rendering and mobile tests](design/GRAPHICS-LAB.md)

[Dragon Progression 3.0](design/PROGRESSION.md) · Raise dragons to level 20, build a specialty and take on 12 Master expeditions after the story.

[Dragon Identity 2.0](design/IDENTITY.md) · Six combat roles, 24 species passives and 72 original growth portraits. [Art direction](design/ART-DIRECTION.md)

[Dragon Collection 2.0](design/COLLECTION.md) · Find 24 species, trace your dragons’ family trees and complete nine sets for food and coins.

[Keeper’s Journey 2.0](design/KEEPERS-JOURNEY.md) · Meet Mira, follow six chapters, earn twelve crests and play three weekly challenges.

[Dragon Academy 2.0](design/ACADEMY.md) · Three playable lessons, 12 alternative moves and individual training plans.

[Dragon Abilities 2.0](design/COMBAT.md#dragon-abilities-20) · 24 techniques, 24 signatures, 24 ultimate attacks and six elemental combinations.

[Boss Encounters 2.0](design/COMBAT.md#boss-encounters-20) · Three two-phase guardian battles with visible attack warnings and distinct counters.

[World Map 2.0](design/WORLD-MAP.md) · Three illustrated regions, guardian battles and hidden trials.

[Combat 3.0](design/COMBAT.md) · Species abilities, precision casting, status effects and two-dragon Tag Strikes.

[Dragon Sanctuary](design/SANCTUARY.md) · Visit dragons, search the collection, pick favorites and play together.

[Sunspire · Growth and combat](design/SUNSPIRE.md) · Three visual stages and elemental combat.

[Dragon Isles Studio](studio/README.md) · [Tides collection](design/DRAGON-FACTORY.md) · [Game audit](design/GAME-AUDIT.md) · [QA](design/QA-REPORT.md)

[Breeding and hatching](design/NEST.md) · Selective recipes, Wild genetics, inheritance, Egg Book and offline hatching.

[Habitats, farming and feeding](design/HABITATS-AND-FARMS.md) · Costs, timers and campaign rewards.

[Island building, storage and expansion guide](design/ISLAND-SYSTEM.md) · Current island mechanics and migration notes.

**[Spilldesign for 3D-utgaven](design/SPILLDESIGN.md)** · Her står reglene for videre utvikling, inkludert 30 minutters parring og 30 minutters klekking. Avsnittene nedenfor beskriver dagens versjon.

Gratis PWA med 24 originale dragearter, 12 kampanjenivåer, deterministiske hybrider, fellesarena og offline-støtte. Ingen mikrotransaksjoner, reklame, energisystem eller tilfeldige kjøp.

## Kjør lokalt
```sh
npm ci
npm run build
npm test
python3 -m http.server 8080 --directory docs
```

## GitHub Pages
I repository Settings → Pages, velg Deploy from a branch, main, /docs. HTTPS er nødvendig for installasjon og push. Repoets synlighet/abonnement avgjør om Pages er tilgjengelig. Ikke endre synlighet uten eiers samtykke.

## Supabase
Prosjekt: rdxcxruoqluttdgrmugh. Kun en offentlig publishable key ligger i docs/cloud-config.mjs. Ingen hemmelige nøkler skal inn i GitHub.
1. Kontroller eksisterende tabeller; kjør schema.sql i SQL Editor for dette prosjektet.
2. Deploy supabase/functions/game-api med Supabase CLI eller MCP. Den har egen tokenvalidering med auth.getUser, og egen cron-secret-verifikasjon. verify_jwt=false er nødvendig for cron-kallet; klientens JWT kontrolleres inne i funksjonen. Endre ikke til en ubeskyttet funksjon.
3. Supabase Authentication → URL Configuration: Site URL https://fontenehuset-sarpsborg.github.io/drageoyene/ og samme redirect URL. Oppsett av e-postbekreftelse og SMTP etter behov.
4. Test registrering, innlogging, lagring på to enheter og resultatliste. Skysynkronisering bruker RLS, egen kontosave og optimistisk revisjonskontroll. Daglig resultatliste replayer trekk på serveren; klientens poengverdi stoles ikke på.
5. Kjør notifications.sql før game-api installeres. Daglig push kl. 08 UTC er frivillig for innloggede spillere. Nøkler opprettes automatisk i en serverbeskyttet tabell. Test på fysisk enhet. Maks 100 abonnement per kjøring.

Kampanje kan spilles uten Supabase; registrering, skyprogresjon, resultater og push krever at Supabase-oppsettet er fullført. Kampanjefremdriften er en klientstyrt personlig save og brukes aldri til konkurransestyrke. Global konkurranse er verifisert, men ikke botbeskyttet. Skjemasikkerhet og integrasjon må testes mot faktisk prosjekt før offentlig lansering.
Kampanjen bruker `docs/game.mjs`. Daily og vennedueller har egne versjoner av kampreglene. Ved en endring i felles regler, sammenlign de berørte kampene i alle tre modusene. Se [åpne saker](KNOWN-ISSUES.md).

## Øyoppdatering
Velg Shop for å bygge. Velg et eksisterende bygg for å flytte det eller forbedre det. De fire elementbyggene gir ekstra helse til sine egne drager. Smia og vakttårnet styrker hele laget i kampanjen. Redet er klart fra start. Glørhale + Moserygg gir Solrot. Skyflo og Jadestrøm krever henholdsvis seks og ti ulike seire. Parring tar 30 minutter. Klekking starter automatisk og tar 30 minutter til. Tid beregnes fra lagret starttid på enheten. Gamle ferdige egg kan hentes straks.

Velg Arena og lag rom under Friendly Duel. Del den åttesifrede heksadesimale koden med en venn. Den andre spilleren åpner Arena på en annen enhet eller i en separat nettleserprofil og skriver koden. Vennedueller bruker en lokal, tilfeldig spiller-ID som tilgangsnøkkel, ingen e-post. Behold samme nettleser og ikke slett nettstedsdata under kampen. Matchen varer maksimalt ett døgn. Serveren avgjør trekk, tur og resultat. PvP er uformelt, uten premie eller rangering. For ny installasjon kjøres duel.sql og funksjonen duel publiseres med egen romautentisering. Spillbalanse ligger i docs/game.mjs, kopieres til begge Edge Functions ved endringer.

## Tidehaven

Dra for å flytte kameraet, klyp for å zoome eller trykk på siktekorset for å få oversikt. Velg Edit for å se rutenettet. Trykk på en bygning for å flytte eller oppgradere den. Tidligere bygninger beholder nivåene sine. Nye hindringer ligger utenfor de gamle byggefeltene.

Three.js-scenen i `src/island.ts` bruker terreng og illustrasjoner og deler lagring med 2D-visningen. Kjør `npm run island` etter endringer og sjekk inn `docs/island.mjs` sammen med kilden. Øk versjonen i `docs/sw.js` ved publisering. Hvis WebGL ikke starter, brukes 2D-visningen automatisk.

## Illustrert Havly

Øya har 3D-terreng, animert hav og illustrerte figurer som vender mot kameraet. De to WebP-arkene ble laget med bildegenerering for dette prosjektet. Se [visuell håndbok](design/ART-DIRECTION.md) for arbeidsflyt og krav til nye arter. Den første versjonen har én parringsplass og bruker enhetens klokke. Spillet verifiserer ikke klokken på serveren.
