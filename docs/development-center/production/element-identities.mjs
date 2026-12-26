import {el,fill} from '../ui.mjs'
import {ids,name} from './element-balance.mjs'

// A visual vocabulary for Species Creator, separate from combat and model files.
// Three named swatches and three interchangeable outlines per study. All paths
// share the horn socket (71,54), wing root (122,100) and tail tip (281,70).
export const looks={
  fire:{
    palette:[['Teglrød','#e4462b'],['Oransje','#ffa41e'],['Flammegul','#ffdf57']],
    head:'Lyse horn bøyer seg bakover over en spiss pannekam.',
    body:'Røde, glatte skjell går over i en kremfarget buk.',
    back:'Korte, mørke tagger følger nakken bak kinnene.',
    wing:'Gylne vingefelt med mørkerød kant.',
    tail:'En høy, delt flamme med lys kjerne.',
    motion:'Vekten vipper fremover før et raskt sprang.',
    effect:'Flammen bøyer seg i fart og sender ut glør.',
    rest:'Flammen krymper. Siste glo stiger i en røykring.',
    hornPath:'M66 53C75 33 100 42 106 17Q111 47 78 58Z',
    wingPath:'M122 100Q121 36 157 43Q208 51 235 108Q206 92 194 114Q166 91 151 108Z',
    tailPath:'M281 73C255 64 265 48 279 41Q271 35 274 13Q282 29 303 28L295 38Q320 56 281 73Z'
  },
  water:{
    palette:[['Havblå','#2174bb'],['Turkis','#2dd3c9'],['Skumhvit','#cffcf2']],
    head:'Flate horn bølger bakover som to strømmer.',
    body:'Små, overlappende skjell har lyse bånd langs sidene.',
    back:'En sammenhengende finne løper langs ryggen.',
    wing:'Runde svømmehudsfelt har en bølget bakkant.',
    tail:'En bred finne deler seg i to myke fliker.',
    motion:'En rolig bølge går fra skuldrene til hoftene.',
    effect:'Vanndråper følger finnen gjennom luften.',
    rest:'Finnen legger seg. Dråpene renner ned og forsvinner.',
    hornPath:'M66 53C76 24 99 49 110 25C101 58 87 38 78 58Z',
    wingPath:'M122 100C122 12 193 69 209 42Q222 66 234 88Q217 112 196 100Q175 124 147 105Z',
    tailPath:'M281 74Q276 43 252 29Q277 26 286 46Q299 26 316 30Q318 55 281 74Z'
  },
  nature:{
    palette:[['Bladgrønn','#489b51'],['Limegrønn','#a7d168'],['Honninggul','#ffd569']],
    head:'Korte gevir med to knopper ytterst.',
    body:'Fløyelsmyke skjell har fine årer som løv.',
    back:'En krans av brede blader ligger rundt nakken.',
    wing:'To overlappende blad med tydelig midtnerve.',
    tail:'En knopp mellom to sprikende blad.',
    motion:'Hodet løftes langsomt mot lyset.',
    effect:'Bladene på halen folder seg ut og slipper pollen.',
    rest:'Bladene lukker seg om knoppen. Pollenkorn daler ned.',
    hornPath:'M66 53L79 36L80 23Q84 18 86 35L97 29L104 17Q110 17 104 31L113 33L95 41L78 58Z',
    wingPath:'M122 100Q139 30 218 37Q203 59 173 74Q211 62 237 87Q189 128 122 100Z',
    tailPath:'M280 74Q246 67 254 39Q272 42 277 53Q270 26 291 16Q299 37 288 50Q302 37 315 43Q309 71 280 74Z'
  },
  electric:{
    palette:[['Indigo','#444ba2'],['Sitron','#ffe542'],['Isblå','#80eeff']],
    head:'To knekte spisser står med en smal glipe.',
    body:'Korte sikksakkstriper bryter den mørke huden.',
    back:'Tynne plater står parvis opp langs ryggen.',
    wing:'Vingene har skarpe knekk som et lyn.',
    tail:'En flat lynkile med to små mothaker.',
    motion:'Hodet rykker til før kroppen følger etter.',
    effect:'Små lysbuer hopper mellom hakene på halen.',
    rest:'Buene brytes til én kort gnist som slukker.',
    hornPath:'M66 53L88 23L88 34L113 14L95 45L88 43L78 58Z',
    wingPath:'M122 100L151 31L235 64L197 70L230 106L178 85L179 109Z',
    tailPath:'M278 76L284 52L260 56L286 14L280 37L306 32Z'
  },
  smoke:{
    palette:[['Askegrå','#716780'],['Lavendel','#a59ab8'],['Ravgul','#ffbd70']],
    head:'Krokete horn ruller innover som røyk.',
    body:'Matt sot ligger i brede, myke striper over skuldrene.',
    back:'Rekker med løse skjell ligner små luker.',
    wing:'Avrundede fliker danner lag som røykskyer.',
    tail:'En hul spiss ender i en spiral av sot.',
    motion:'Kroppen siger sidelengs mens hodet ligger lavt.',
    effect:'Røyken velter sakte opp av ryggskjellene.',
    rest:'Skjellene lukker seg. Siste røykslør blir gjennomsiktig.',
    hornPath:'M66 53C78 35 98 51 94 29C120 42 95 62 78 58Z',
    wingPath:'M122 100C109 63 135 36 159 52Q179 29 201 60Q227 53 223 79Q248 100 222 109Q200 93 184 112Q152 96 122 100Z',
    tailPath:'M282 74C261 58 319 44 283 41C240 39 276 12 295 18C259 29 283 26 301 39Q320 50 282 74Z'
  },
  dark:{
    palette:[['Nattfiolett','#534477'],['Plomme','#885087'],['Orkidé','#fc9bdc']],
    head:'Lange horn følger skallen tett før de bøyer ned.',
    body:'Mørke, matte skjell med blanke halvmåner rundt øynene.',
    back:'En myk krage skjermer sidene av halsen.',
    wing:'Dype buer skiller lange, draperte vingespisser.',
    tail:'En sigd med skarp innside.',
    motion:'Poter og skuldre senkes i et lydløst smygsteg.',
    effect:'En skygge følger vingekanten litt på etterskudd.',
    rest:'Skyggen trekkes inn i den sammenfoldede vingen.',
    hornPath:'M66 53Q104 20 111 68Q97 43 78 58Z',
    wingPath:'M122 100Q127 23 170 37Q219 55 234 129Q201 79 190 118Q168 72 151 113Z',
    tailPath:'M281 75Q233 34 293 13Q264 45 312 54Q289 62 281 75Z'
  },
  earth:{
    palette:[['Terrakotta','#ae5d3a'],['Oker','#d99755'],['Mosegrønn','#bdce7b']],
    head:'Butte horn med trinn som jordlag.',
    body:'Store leirplater med lyse sprekker og mørke føtter.',
    back:'Brede, flate ryggskjold ligger tett i tett.',
    wing:'Korte vinger med brede, vannrette felt.',
    tail:'En stamp med flat underside og grove lag.',
    motion:'Dragen skyver fra med hele foten og lav hofte.',
    effect:'Leirstøv drysser fra ryggplatene ved hvert steg.',
    rest:'Støvet legger seg mellom platene og på bakken.',
    hornPath:'M66 53L78 31L89 32L93 25L111 27L100 42L92 42L78 58Z',
    wingPath:'M122 100L135 53L164 45L212 64L211 81L222 95L186 107L164 101L146 108Z',
    tailPath:'M282 75L258 58L253 43L268 42L269 30L306 30L302 54Z'
  },
  light:{
    palette:[['Elfenben','#f9dfac'],['Gull','#ffc859'],['Kremhvit','#fffada']],
    head:'Et par åpne hornbuer danner en krone.',
    body:'Perlemorskjell med smale, forgylte furer.',
    back:'Lange nakkefjær står som en vifte rundt hodet.',
    wing:'Lyse fjær ender i en bred strålekrans.',
    tail:'En firspisset stjerne med rund kjerne.',
    motion:'Brystet løftes rolig og blikket søker opp.',
    effect:'Et lys vandrer fra haleroten ut i stjernen.',
    rest:'Stjernespissene slukker én etter én, kjernen sist.',
    hornPath:'M66 53Q61 21 92 14Q72 28 80 44Q105 39 104 21Q118 49 78 58Z',
    wingPath:'M122 100Q124 45 201 21L179 47L225 41L193 66L236 66L199 84L229 98L169 102Z',
    tailPath:'M281 75L272 52L249 44L273 34L285 10L293 35L317 42L292 51Z'
  },
  ice:{
    palette:[['Breblå','#579add'],['Isblå','#a2ecfa'],['Snøhvit','#f1fcff']],
    head:'Tre lange, kantede horn vokser i ulike vinkler.',
    body:'Gjennomsiktige skjell har striper av frost langs kantene.',
    back:'Høye isflak reiser seg mellom skuldrene.',
    wing:'Skarpe fasetter bryter lyset i trekanter.',
    tail:'Et knippe av lange iskrystaller.',
    motion:'Nakken står stille mens potene glir fremover.',
    effect:'Rim gror utover fra halekrystallene.',
    rest:'Rimet smuldrer. Krystallene blir matte.',
    hornPath:'M66 53L73 22L81 37L104 8L94 39L116 29L78 58Z',
    wingPath:'M122 100L140 23L163 49L193 28L198 68L233 51L209 107L179 94L157 112Z',
    tailPath:'M281 75L249 43L262 32L276 53L271 26L284 10L294 31L290 49L310 26L314 44Z'
  },
  wind:{
    palette:[['Sjøgrønn','#428fa0'],['Mint','#a3f4da'],['Skyhvit','#ecffff']],
    head:'Smale vingehorn peker rett bakover.',
    body:'Lange, glatte skjell danner striper langs flankene.',
    back:'En lav fjærkam ligger flatt i fart.',
    wing:'Svært lange fjær med smale åpninger mellom.',
    tail:'Tre bånd vrir seg ut fra samme feste.',
    motion:'Tyngden flyttes til tåspissene før et lett hopp.',
    effect:'Luftstriper følger båndene i korte buer.',
    rest:'Buene løser seg opp. Båndene legger seg flatt.',
    hornPath:'M66 53L124 22L102 42L117 42L78 58Z',
    wingPath:'M122 100Q143 44 243 22L178 59L242 45L179 80L232 71Q193 108 122 100Z',
    tailPath:'M281 74Q262 34 251 37Q265 33 279 50Q269 28 297 12Q282 30 287 51Q302 30 315 40Q293 43 281 74Z'
  },
  steam:{
    palette:[['Sjøgrønn','#3c9a9b'],['Perlehvit','#d3f1ee'],['Lysgull','#f7cf76']],
    head:'Runde mineralhorn med en myk bue.',
    body:'Sjøgrønne skjell med lys buk og striper av kondens.',
    back:'Avrundede nakkefinner og små ventiler med gullkant.',
    wing:'Perlemorsvinger har en jevn, avrundet kant.',
    tail:'En rund ventil med en lys ring rundt åpningen.',
    motion:'Brystet fylles og synker i lange drag.',
    effect:'Hvite dampskyer krøller seg over ryggen og halen.',
    rest:'Siste pust slipper ut. Skyene tynnes og forsvinner.',
    hornPath:'M66 53Q73 31 92 29Q105 24 102 17Q118 38 96 46L78 58Z',
    wingPath:'M122 100C118 35 161 34 192 55Q227 68 231 98Q220 113 193 103Q180 117 159 106Z',
    tailPath:'M281 74L269 54Q268 47 283 46Q299 44 301 51L296 68Z'
  },
  rock:{
    palette:[['Granittgrå','#788692'],['Skiferblå','#a6b7c7'],['Kvartsrosa','#ffcfc0']],
    head:'Tykke horn med flate bruddflater som basalt.',
    body:'Grovkornede plater med smale kvartsårer.',
    back:'Tre lave blokker dekker ryggsøylen.',
    wing:'Kompakte steinheller med kantede skjøter.',
    tail:'En sekskantet steinblokk med et avbrukket hjørne.',
    motion:'Tunge forbein lander før hoftene gynger etter.',
    effect:'Små steinbiter svever rundt haleblokken.',
    rest:'Bitene faller ned med et siste kort sprett.',
    hornPath:'M66 53L76 29L103 20L112 33L97 48L78 58Z',
    wingPath:'M122 100L127 61L155 39L202 54L221 79L211 103L173 108L156 96Z',
    tailPath:'M281 74L258 59L255 33L281 20L295 25L296 35L312 38L307 63Z'
  },
  metal:{
    palette:[['Stålblå','#587899'],['Sølv','#ccdce6'],['Kobber','#f3aa66']],
    head:'Polerte horn med en skarp, rett egg.',
    body:'Børstet metall med små nagler ved leddene.',
    back:'Smale plater glir over hverandre i nakken.',
    wing:'Leddelte stålfjær ligger i en forskjøvet vifte.',
    tail:'En dobbel økseform med en synlig nagle.',
    motion:'Leddene retter seg ut i to presise trinn.',
    effect:'Små gnister slår ut når stålfjærene møtes.',
    rest:'Fjærene låser seg. Den siste gnisten slukker.',
    hornPath:'M66 53L89 23L119 17L102 36L78 58Z',
    wingPath:'M122 100L146 38L235 43L204 55L239 66L201 72L233 88L191 91L211 107L167 99L159 109Z',
    tailPath:'M281 74L273 53L251 62Q261 42 254 24L282 35L307 17Q303 47 317 55L294 51Z'
  },
  sand:{
    palette:[['Kanelbrun','#bd7d47'],['Sandgul','#f0c276'],['Kritt','#fff1b9']],
    head:'Lave horn glir over i to myke bølger.',
    body:'Finkornet hud med lyse og mørke bølgebånd.',
    back:'Slake rygger ligger på skrå som små dyner.',
    wing:'Brede seil med en lang, glatt bue.',
    tail:'En tett, vifteformet dusk samler sandkorn.',
    motion:'Små sidesteg får buken til å sveipe lavt.',
    effect:'En tynn strøm av korn renner gjennom dusken.',
    rest:'Strømmen stanser. Resten drysser av spissen.',
    hornPath:'M66 53Q78 25 89 38Q99 48 116 26Q106 56 78 58Z',
    wingPath:'M122 100Q170 14 234 96Q213 115 194 103Q172 93 159 106Z',
    tailPath:'M281 75Q277 46 251 37Q281 18 313 39Q296 44 281 75Z'
  },
  lava:{
    palette:[['Kullgrå','#4e4149'],['Rust','#b55135'],['Glødoransje','#ff8e27']],
    head:'Sprukne horn med glød i dype hakk.',
    body:'En mørk skorpe sprekker opp i glødende årer.',
    back:'Hule steinkjegler reiser seg mellom vingene.',
    wing:'Mørke felt skilles av tykke, varme årer.',
    tail:'En klump basalt med synlig, flytende kjerne.',
    motion:'Skuldrene heves sakte før et brått utfall.',
    effect:'En varm stripe flyter rundt i halekulen.',
    rest:'Stripen mørkner og en hard skorpe blir igjen.',
    hornPath:'M66 53L78 19L92 32L97 23L111 19L101 38L93 37L94 45L78 58Z',
    wingPath:'M122 100L134 43L171 44L180 59L191 51L212 71L204 76L231 102L185 98L175 111L151 100Z',
    tailPath:'M281 74Q248 61 262 30L274 32L279 21Q314 19 309 55L299 54L302 65Z'
  },
  poison:{
    palette:[['Plomme','#773e86'],['Bladgrønn','#7fc14a'],['Syregul','#e2fa68']],
    head:'Tynne horn ender i små mothaker.',
    body:'Mørke skjell med runde, lyse varselprikker.',
    back:'Myke blærer ligger i par langs nakken.',
    wing:'Flikete vinger har store øyeflekker på tuppene.',
    tail:'En krokete brodd med en blank blære under.',
    motion:'Hodet vipper på skrå mens ryggen skyter opp.',
    effect:'En dråpe vokser og henger ytterst på brodden.',
    rest:'Dråpen faller. Blæren får en matt overflate.',
    hornPath:'M66 53L98 15L95 31L116 21L97 44L92 39L78 58Z',
    wingPath:'M122 100C129 34 160 23 185 42L183 57Q224 41 236 86L216 81Q221 128 184 101L156 114Z',
    tailPath:'M281 75C259 76 251 44 273 36Q288 30 303 10Q309 40 297 46Q307 65 281 75Z'
  },
  psychic:{
    palette:[['Ametyst','#9857bb'],['Syrin','#d6adfc'],['Rosa','#ffbad8']],
    head:'Ett fremtredende horn med en løs ring rundt.',
    body:'Korte skjell med sirkler som brer seg fra pannen.',
    back:'Halvmåner står opp langs nakken i stigende størrelse.',
    wing:'Vingefeltene krummer seg innover som en spiral.',
    tail:'En blank kule med to løse bøyler rundt.',
    motion:'Poter og hode løftes langsomt i samme takt.',
    effect:'Bøylene kretser i hver sin retning rundt kulen.',
    rest:'Bøylene legger seg flatt mot kulen og blir stille.',
    hornPath:'M66 53Q76 22 100 12Q93 40 78 58ZM66 30Q87 43 108 40Q86 52 66 30Z',
    wingPath:'M122 100C102 30 200 21 225 71C250 116 182 124 193 82Q184 109 163 97Z',
    tailPath:'M281 73C237 40 285 9 302 35Q318 56 281 73ZM253 54Q291 11 318 39Q284 22 253 54Z'
  },
  chaos:{
    palette:[['Bjørnebær','#5b356b'],['Korall','#fd6574'],['Turkis','#5be8d4']],
    head:'Ett horn deler seg mens det andre ender i en knekk.',
    body:'To ulike mønstre flettes over brystet i skarpe brudd.',
    back:'Ulike tagger veksler mellom venstre og høyre side.',
    wing:'Hakk og lange utstikk gir en ujevn vifte.',
    tail:'En kløvet spiss med et løst skår i midten.',
    motion:'Et kort, skjevt steg følges av et langt.',
    effect:'Skåret skifter vinkel mellom de to spissene.',
    rest:'Skåret glir ned i kløften og kileformen lukkes.',
    hornPath:'M66 53L72 19L83 34L110 13L97 36L117 36L78 58Z',
    wingPath:'M122 100L139 25L155 49L190 29L183 52L228 43L203 74L247 91L199 99L214 122L173 94L151 110Z',
    tailPath:'M281 75L254 28L282 50L306 15L300 48L314 47ZM279 17L289 26L277 40L271 25Z'
  }
}

// One possible blend. The species designer can eventually override each part.
// Body and stance follow the first type. The second supplies appendages and FX.
export function sketch(first,second=''){
  if(!ids.includes(first)||second!==''&&(!ids.includes(second)||first===second))throw Error('Velg én eller to ulike typer.')
  const base=looks[first],parts=looks[second||first]
  const result={
    ...parts,first,second,
    defense:ids.filter(id=>id===first||id===second).join('+'),
    classic:[first,second].every(id=>!id||id==='fire'||id==='steam'),
    head:base.head,hornPath:base.hornPath,body:base.body,motion:base.motion,
    palette:[base.palette[0],parts.palette[1],parts.palette[2]],
    tailType:second||first
  }
  // A deliberately authored exception, matching the dedicated Classic trial.
  if(first==='fire'&&second==='steam')Object.assign(result,{
    palette:[['Skifergrå','#465164'],['Ravgul','#ffac39'],['Flammegul','#ffdf57']],
    body:'Lyse mineralspor følger de mørke skiferskjellene.',
    wing:'Varme gylne felt mellom mørke vingeribber.',
    tailType:'fire',tail:base.tail,tailPath:base.tailPath,
    effect:'Ryggventilene slipper ut damp over den levende haleflammen.',
    rest:'Flammen slukker og den siste dampskyen løser seg opp.'
  })
  return result
}

function svg(tag,props,...children){
  const node=document.createElementNS('http://www.w3.org/2000/svg',tag)
  for(const [key,value] of Object.entries(props))node.setAttribute(key,value)
  node.append(...children)
  return node
}

// The pattern on the hind leg stays with the body when the wings change.
const marks={
  fire:'M170 139Q159 129 176 119Q170 131 185 119Q181 135 170 139Z',
  water:'M165 127Q173 117 190 124Q179 122 165 131ZM168 135Q176 126 191 130Q178 130 168 139Z',
  nature:'M167 139Q160 118 191 119Q184 135 170 135L181 125Z',
  electric:'M178 117L164 131L175 130L170 141L190 125L179 125L185 117Z',
  smoke:'M164 130Q180 118 173 123T187 125T167 136Q185 126 174 131T164 130Z',
  dark:'M182 117C155 119 165 147 187 135Q160 133 182 117Z',
  earth:'M165 125L182 119L190 122L179 123L185 133L176 125L164 130ZM167 132L181 136L174 139Z',
  light:'M178 115L181 125L191 128L181 131L178 141L175 131L165 128L175 125Z',
  ice:'M169 121L181 117L175 131L167 136ZM178 137L188 119L188 129Z',
  wind:'M165 126Q166 119 196 120L180 123L190 125L167 129L175 125Z',
  steam:'M176 117Q154 139 178 135Q185 131 176 117ZM185 124Q178 136 187 133Q191 132 185 124Z',
  rock:'M167 125L171 120L181 119L188 127L181 136L170 135Z',
  metal:'M166 124L182 118L190 122L168 127ZM168 130L191 125L186 130L172 134Z',
  sand:'M165 126Q173 118 182 122T197 119Q195 128 185 126T165 126ZM168 132Q176 125 191 132Q176 130 168 137Z',
  lava:'M169 120L178 125L191 118L182 128L192 137L179 131L167 141L173 127Z',
  poison:'M165 125a5 5 0 1 0 10 0a5 5 0 1 0-10 0M179 131a4 4 0 1 0 8 0a4 4 0 1 0-8 0M185 121a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
  psychic:'M165 129Q179 111 193 129Q179 145 165 129ZM173 129a5 5 0 1 1 10 0a5 5 0 1 1-10 0',
  chaos:'M166 121L176 129L168 137ZM179 128L185 119L190 127L185 136Z'
}

// A flat, front-lit shape study, not a capture of a generated model.
function profile(s){
  const [[,skin],[,membrane],[,accent]]=s.palette
  const ink='#1b2340',pearl='#fff0c6',rim='#fffdfa'
  const path=(d,fill,stroke='none',width=0)=>svg('path',{d,fill,stroke,'stroke-width':width})
  const dot=(cx,cy,r,fill)=>svg('circle',{cx,cy,r,fill})
  const shade=(color,amount)=>'rgb('+color.slice(1).match(/../g).map(pair=>Math.round(parseInt(pair,16)*amount)).join(',')+')'
  const dark=shade(skin,.53),edge=shade(skin,.73),deep=shade(membrane,.74)
  const dragon=svg('g',{'stroke-linejoin':'round','stroke-linecap':'round'})
  dragon.append(
    // Legs on the far side and crest behind the forehead.
    path('M72 114L91 121L85 157Q89 173 58 169Q54 161 65 157Z',edge,ink,2),
    path('M143 123L179 130L160 165Q136 171 131 165Q129 158 144 155Z',edge,ink,2),
    path('M51 62Q39 43 49 25Q53 41 70 55Z',pearl,ink,2),
    // The tail follows the same gentle S as the reference.
    path('M171 98C213 87 244 144 270 107Q282 88 276 66L287 66Q312 174 183 146Z',skin,ink,2.4),
    path('M187 134Q279 163 287 92Q287 174 181 145Z',edge),
    path('M224 115Q264 132 275 102Q263 140 224 121Z',accent),
    path(s.tailPath,s.tailType==='fire'?'#f55823':accent,ink,2.2))
  if(s.tailType==='fire')dragon.append(
    path('M282 72Q264 60 282 48L280 33Q313 56 282 72Z',accent),
    path('M282 72Q276 65 289 54Q294 67 282 72Z','#fffad4'))
  if(s.tailType==='steam')dragon.append(
    path('M272 55L297 52L293 67L280 72Z',edge),
    path('M282 44C260 37 276 30 260 24Q244 14 267 9Q273 15 279 12Q294 8 299 19Q307 29 291 31Z',rim,'#97c4d9',1.5))
  if(s.tailType==='lava'||s.tailType==='psychic'||s.tailType==='metal')
    dragon.append(dot(282,46,10,deep),dot(282,46,7,accent),dot(280,44,3,rim))
  const vents=(s.second||s.first)==='steam'
  dragon.append(
    path('M68 72Q60 135 106 150Q134 158 188 149C245 142 207 76 151 94Q111 99 97 67Z',skin,ink,2.4),
    path('M70 87Q87 106 93 124Q102 150 171 148Q112 161 85 137Q70 124 70 87Z',pearl),
    path('M194 104Q215 121 203 145Q222 172 195 172L169 172Q161 164 177 157Q162 150 155 141Q147 122 171 108',skin,ink,2.2),
    path('M158 126Q163 144 187 149L198 160L181 158Q153 145 158 126Z',edge),
    svg('path',{d:marks[s.first],fill:s.first==='fire'&&vents?'#cedae3':looks[s.first].palette[2][1],
      opacity:s.first==='fire'&&!vents ? .25 : .82,'fill-rule':'evenodd'}),
    path('M166 171Q164 161 175 164L178 171ZM180 171Q179 159 189 163L192 171Z',pearl,ink,1.4),
    path('M95 109Q83 120 99 153Q75 167 93 173L125 173Q133 166 119 157L124 117',skin,ink,2.3),
    path('M100 114Q92 120 104 141Q102 115 122 114Z',edge),
    path('M89 173Q85 160 98 163L102 173ZM103 173Q100 160 111 164L116 173Z',pearl,ink,1.4),
    path(vents?'M91 85C93 71 125 55 115 80Q133 72 125 99Q103 103 91 85Z':'M86 83L122 60L114 79L133 74L120 104L89 94Z',
      vents?'#b3e6ed':edge,ink,2),
    // Wing membrane and structural leading edge.
    path(s.wingPath,membrane,ink,2.5),
    path('M122 100Q126 61 151 53Q170 48 191 61Q161 54 146 72L138 98Z',edge,ink,1.8),
    path('M143 80Q159 67 199 82Q165 78 143 89Z',deep),
    path('M143 73Q161 59 181 67Q152 67 143 73Z',rim))
  if(vents)dragon.append(
    path('M160 46Q153 39 153 29Q163 26 173 31L173 48ZM188 56L189 40L207 46L200 63Z',dark,ink,2),
    path('M152 30L174 34M188 42L207 48','none','#f7cf76',5),
    path('M162 25Q161 19 154 17Q141 14 149 9Q162 2 169 13Q171 20 162 25ZM198 36Q196 29 187 28Q175 16 193 16Q210 16 198 36Z',rim,'#97c4d9',1.3))
  dragon.append(
    // Keep the eye, muzzle and smile readable when the silhouette changes.
    path('M41 73Q42 43 69 42L79 30L83 48Q95 54 99 70L114 70L99 83L109 91L85 91Q69 107 45 105Q18 102 18 86Q18 74 41 73Z',skin,ink,2.5),
    path('M51 50L62 35L72 44L84 26L85 49Q67 40 51 50Z',edge,ink,1.7),
    path('M23 94Q45 101 73 87Q60 108 37 102Q28 100 23 94Z',pearl),
    path('M22 93Q47 102 71 87','none',ink,2),
    path('M75 75Q90 65 107 72L85 82L96 84L76 89Z',edge),
    path('M51 51L62 37L67 43L58 44Z',accent),
    path(s.hornPath,pearl,ink,2.1),
    path('M43 67Q55 56 73 58Q71 80 58 80Q45 81 43 67Z',rim,ink,2),
    dot(55,69,9,deep),dot(53,69,6.7,ink),dot(55,65,3.2,rim),dot(50,72,1.2,rim),
    path('M39 67Q57 46 74 54Q56 56 45 69Z',accent,ink,1.5),
    path('M26 85Q29 80 33 84','none',dark,3),
    path('M23 82Q27 75 41 76Q29 77 23 82Z',pearl))
  return svg('svg',{class:'look-drawing',viewBox:'0 0 330 188',role:'img',
    'aria-label':'Formskisse. '+s.head+' '+s.wing+' '+s.tail},
    svg('ellipse',{cx:142,cy:168,rx:109,ry:10,fill:'#cedbe6'}),dragon)
}

export function identities(primary,secondary){
  const options=()=>ids.map(id=>el('option',{value:id},name(id)))
  const select=(id,...extra)=>el('select',{id,onchange:draw},extra,options())
  const first=select('look-first'),second=select('look-second',el('option',{value:''},'Ingen'))
  if(ids.includes(primary))first.value=primary
  if(ids.includes(secondary)&&first.value!==secondary)second.value=secondary
  const balance=el('a',{class:'look-balance'},'Sjekk forsvaret i Profiler ›')
  const swap=el('button',{id:'look-swap',type:'button','aria-label':'Bytt rekkefølge',title:'Bytt rekkefølge',onclick:()=>{
    const a=first.value
    first.value=second.value
    second.value=a
    draw()
  }},'⇄')
  const silhouette=el('input',{type:'checkbox',id:'look-shadow',onchange:()=>art.classList.toggle('silhouette',silhouette.checked)})
  const art=el('div',{class:'look-art'})
  const title=el('h2',{id:'look-title','aria-live':'polite'})
  const colors=el('div',{class:'look-swatches'})
  const breakdown=el('dl',{class:'look-fields'})
  const classic=el('a',{class:'look-classic button',href:'#classic/elementer'},'Prøv Ild og Damp i 3D')
  const info=el('p',{class:'look-note'})
  const page=el('div',{class:'look-study'},
    el('div',{class:'look-choices'},
      el('label',{},'Grunntype',first),swap,el('label',{},'Tilleggstype',second)),
    el('div',{class:'look-recipe'},
      el('div',{class:'look-preview'},
        el('div',{class:'look-head'},title,el('span',{},'2D-SKISSE')),
        art,
        el('label',{class:'look-shadow'},silhouette,'Vis silhuett'),
        colors,
        info,balance,classic),
      el('div',{class:'look-description'},
        el('h3',{},'Forslag til Species Creator'),breakdown)))
  function draw(){
    if(second.value===first.value)second.value=''
    for(const opt of second.options)opt.disabled=opt.value===first.value
    swap.disabled=!second.value
    const s=sketch(first.value,second.value)
    title.textContent=[first.value,second.value].filter(Boolean).map(name).join(' + ')
    fill(art,profile(s))
    fill(colors,s.palette.map(([label,color],i)=>el('div',{},
      el('i',{'aria-hidden':true,style:'background:'+color}),
      el('span',{},el('small',{},['Kropp','Vinger','Detalj'][i]),label))))
    info.textContent=second.value?'Bytt rekkefølge for et annet utseende. Forsvaret er det samme.':
      'Velg en tilleggstype for å prøve andre vinger, rygg og hale.'
    balance.href='#elementer/profiler?d='+first.value+'&b='+second.value
    classic.hidden=!s.classic
    const row=(label,text)=>el('div',{},el('dt',{},label),el('dd',{},text))
    fill(breakdown,row('Hode',s.head),row('Skjell',s.body),row('Nakke og rygg',s.back),row('Vinger',s.wing),row('Hale',s.tail),
      row('Bevegelse',s.motion),row('Levende effekt',s.effect),row('Ved nederlag',s.rest))
  }
  draw()
  return page
}
