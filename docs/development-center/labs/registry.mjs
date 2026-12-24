import * as combat from '../combat/config.mjs'
// Add a laboratory by adding an entry here. Every lab gets the same eight tabs.
// A lab with its own "module" fills in Play, Configuration and Design itself.
// "rules" is a pure module with seeds(), changes() and designChanges().
export const tabs=Object.freeze([['play','Play / Test'],['configuration','Configuration'],['design','Design'],['inspiration','Inspiration'],['versions','Versions'],['feedback','Feedback'],['documentation','Documentation'],['approval','Approval']])
export const labs=Object.freeze([
  {id:'combat',name:'Combat',about:'Test kamper, regler og kampskjerm.',module:'../combat/lab.mjs',rules:combat,
    today:'Arena er tre mot tre med 11 drager. Hver drage har fem angrep, og motstanderens neste trekk vises på forhånd. Kampene har ingen tilfeldighet.',
    code:{placement:['src/devcenter/combat/layout.ts','docs/lab/arena/layout.mjs','docs/development-center/combat/skins.css'],settings:['docs/development-center/combat/config.mjs'],rules:['docs/development-center/combat/engine.mjs','studio/development-center/combat-engine.cjs'],screen:['docs/development-center/combat/lab.mjs']},style:['design/ART-DIRECTION.md#combat-70--battle-feel','design/ART-DIRECTION.md#shared-design-system'],issues:['K09','K10','K11'],
    addVersion:'Add an entry in seeds() in docs/development-center/combat/config.mjs with a new id and letter. Never change an existing entry. The look may differ from the game; list how in the note.',
    sources:['docs/lab/arena/rules.mjs','docs/lab/arena/matchups.mjs','src/lab/arena/app.ts','src/adventure/combat.mjs'],
    sets:['Combat UI Concepts','Attack Selection','Dragon Positioning','Boss Battles','Health Bars','Spell Effects','Camera Angles'],
    docs:[['Kampmotoren','Laboratoriet bruker spillets egen kampmotor. Når pakken bygges, blir faste tall byttet ut med innstillingene dine. Med standardoppsettet gir motoren samme resultat som spillet, tur for tur. Det kontrolleres av en automatisk test.'],
      ['Mekanikk og utseende','Hver versjon har to deler: reglene og visningen. De lagres hver for seg, så du kan kombinere reglene fra én versjon med visningen fra en annen.'],
      ['Nivåer','Arena har ikke nivåer i spillet. Laboratoriet øker liv med 5,4 % og angrep med 4,8 % per nivå. Det er omtrent like mye som for startdragene på øya.'],
      ['Målingen','En automatisk spiller velger som regel det beste trekket, og av og til et annet. Tallene sammenligner versjoner. De sier ikke hvor gøy kampen er.'],
      ['Lagring','Kampen kjører i en egen ramme med midlertidig lagring. Den leser og skriver aldri spillerdata.']]},
  {id:'farming',name:'Farming',about:'Finn en mer aktiv måte å dyrke på.',
    today:'Spillet har i dag tre vekster som vokser på tid og høstes når de er ferdige: Rubyberries, Sungrain og Moonplums. Eieren ønsker en ny retning, så dagens tidsbaserte løsning er bare et sammenligningsgrunnlag.',
    sources:['docs/game.mjs','docs/grove.mjs'],seed:['Existing Farming','Dagens tidsbaserte dyrking. Skal ikke styre den nye retningen.'],
    questions:['Hva gjør spilleren med hendene mens noe vokser?','Hvilken rolle har dragene på åkeren?','Hva får spilleren til å komme tilbake uten at en klokke bestemmer?']},
  {id:'breeding',name:'Breeding & Hatching',about:'Parring, egg og de første stegene.',
    today:'Starfall Nursery har spor, dragepar, klekking i fem steg og stell gjennom tre livsstadier. Tidehaven har egne tidsregler.',
    sources:['docs/pairings.mjs','docs/nursery.mjs','src/world/egg.ts','src/world/nursery.ts'],links:[['egg','Se eggene'],['drager','Se babyer og ungdrager i 3D']],seed:['Existing Hatching','Klekkingen slik den er i Starfall Nursery.']},
  {id:'minigames',name:'Mini Games',about:'Korte spill med drager.',
    today:'Spillet har isbanene i Frostspire og gåtene i Adventure.',
    sources:['docs/frostspire','src/adventure/puzzles.ts'],seed:['Existing Puzzles','Isbanene og gåtene som finnes i spillet.']},
  {id:'events',name:'Events',about:'Ukens mål og spesielle dager.',
    today:'Spillet har en ukesplan for spilleren og en daglig ekspedisjon.',sources:['docs/keeper-week.mjs','docs/game.mjs'],seed:['Existing Week','Dagens ukesplan og daglige ekspedisjon.']},
  {id:'island',name:'Island & Building',about:'Øya, bygninger og plassering.',
    today:'Starfall Cay har fire habitater, en lodge og en havn. Tidehaven har bygninger som kan oppgraderes.',sources:['docs/town.mjs','src/world/habitats.ts','src/world/lodge.ts'],
    links:[['bygg','Se bygningene i 3D']],seed:['Existing Island','Øya og bygningene slik de er i spillet.']},
  {id:'progression',name:'Progression',about:'Nivåer, mål og belønninger.',
    today:'Spilleren får nivåer og mål gjennom reisen, og dragene kan trenes videre.',sources:['docs/progression.mjs','docs/journey.mjs','docs/mastery.mjs'],seed:['Existing Progression','Dagens nivåer, mål og trening.']},
  {id:'adventure',name:'Adventure',about:'Kart, historie og oppdrag.',
    today:'Adventure har fire kart med kamper og gåter: Emerald Wilds, Glass Harbour, Drowned Fleet og Sky Kilns.',sources:['src/adventure/story.mjs','src/adventure/encounters.mjs','src/adventure/progress.mjs'],seed:['Existing Adventure','De fire kartene i Adventure.']},
  {id:'abilities',name:'Dragon Abilities',about:'Angrep, evner og effekter.',
    today:'Elleve drager har fem kampangrep hver. Femti arter har ferdighet, særtrekk og passiv evne i drageboka.',sources:['docs/lab/arena/signatures.mjs','src/lab/arena/magic.ts','docs/lab/bloodline/book.mjs'],
    links:[['effekter','Se de 55 kampeffektene'],['lab/combat/configuration','Endre evner i Combat Lab']],seed:['Existing Abilities','Evnene slik de er i Arena og drageboka.']},
  {id:'ui',name:'UI & Interactions',about:'Knapper, paneler og bevegelser.',
    today:'Spillet bruker marineblå emalje, messingkanter, gylne hovedknapper og en varm seriff.',sources:['docs/lab/arena/arena.css','docs/world/world.css','design/ART-DIRECTION.md'],
    links:[['system','Åpne designsystemet']],seed:['Existing UI','Grensesnittet slik det er i spillet.']},
  {id:'experimental',name:'Experimental Features',about:'Ideer som ikke passer andre steder.',today:'Her finnes ingen ferdige funksjoner ennå.',sources:[]}
])
export const lab=id=>labs.find(l=>l.id===id)
