// Mira's trail. The map owns unlocks and rewards. Each episode also reads
// on its own so a keeper can return to an unfinished branch in any order.
const echo=notes=>({type:'echo',notes})
const order=(notes,clues)=>({type:'order',notes,clues})
const water=(width,path,turns)=>({type:'water',width,path,turns})
const lights=switches=>({type:'lights',switches})

const route=[
 ['m1','The Silent Bell',
  'Mira rings the harbour bell at dawn. For the first time in a hundred tides, Aster, the guardian of the river, gives no answer.',
  'A faint reply trembles up through the planks. Mira lifts a wet brass feather from the jetty.',
  'Echo the harbour call',echo([1,2,0])],
 ['m2','The Broken Jetty',
  'A sudden surge tears the jetty in two. Mistpuff and its flock are fighting over the last dry plank.',
  'The flock settles aboard Mira’s ferry. The feather fits a tiny lock in the water gauge.',
  'Clear a way to the gauge'],
 ['m3','Water Runs Uphill',
  'The gauge reads backwards. Its little channels once showed where each stream entered the harbour.',
  'Blue water traces a path to the old floodgate. The river is flowing back into the forest.',
  'Repair the water gauge',water(3,[0,1,2,5,4,3,6,7,8],[1,0,1,0,1,2,0,0,1])],
 ['m4','The Floodgate',
  'Copperhide braces against the buckling gate. To open the lock, you must draw the keeper off the wheel.',
  'Mira turns the wheel and eases the pressure. A silver scale drifts down from the flooded trees.',
  'Draw out the Sluice Keeper'],
 ['m5','Drowned Ferns',
  'Vines snarl the ferry’s rudder where a footpath used to be. Nettlespark races down the stems in a shower of green sparks.',
  'The runners loosen their grip. A trail of wet footprints leads to a ring of floating stones.',
  'Free the ferry from the vines'],
 ['m6','The Reed Crossing',
  'Mira knows the old crossing rhyme. Each line tells you which stone can carry your weight.',
  'The stones rise into a bridge. On the far bank a lantern sways, though the air is still.',
  'Find the order of the stones',
  order([2,0,3,1],['Rain goes first.','Leaf goes last.','Sun comes before Moon.'])],
 ['m7','Lantern Fen',
  'One lantern becomes three, then nine. Mira spots Foxfire’s tail behind a light moving against the wind.',
  'The false lights wink out. In their place, a single flame points towards a vast knot of thorns.',
  'Follow the true lantern'],
 ['m8','Heart of the Mire',
  'Briarthorn has woven a living dam around a nest of sleeping hatchlings. The next surge will roll right over it.',
  'With the nest safe on the ferry, the warden parts the thorns. Aster’s call pours through the gap from high above.',
  'Reach the nest behind the dam'],
 ['m9','The Rain Stair',
  'The falls have drowned the stairway. Mira finds a carved stream that could lead the water around the steps.',
  'The torrent splits, uncovering a hundred steps of blue stone. Each one bears a tiny brass feather.',
  'Divert the waterfall',water(4,[0,4,8,9,5,1,2,3,7,6,10,11],[0,1,1,0,1,0,0,1,2,1,1,2])],
 ['m10','Silver Cascade',
  'Bellfrost’s chimes freeze the spray into silver needles. Between the notes, Mira hears something struggling to breathe.',
  'As the ice melts, a voice whispers through the water. “I can hold it a little longer.”',
  'Break the spell of the ice'],
 ['m11','A Voice in the Falls',
  'Five notes drift through the curtain of water. Mira cups her hands around the feather and asks you to send them back.',
  'Aster answers clearly at last. “The spillway is sealed and the old tree is full to bursting.”',
  'Answer Aster’s call',echo([0,2,3,1,2])],
 ['m12','The Roaring Arch',
  'Skytide turns the mist into a storm above the last bridge. The arch is the only way into the towering tree.',
  'The storm breaks and the roots unfold. Inside the trunk, stone stairs spiral up through the heartwood.',
  'Cross the Storm Herald’s bridge'],
 ['m13','The Hollow Stair',
  'The stone lookouts wake at the sound of your steps. Acornshield rolls down the stairs like a loose boulder.',
  'The lookouts bow as you pass. Ruins gleam through the leaves, higher than the clouds.',
  'Climb past the stone lookouts'],
 ['m14','The Last Seal',
  'At the ruined arch, Eclipsewing spreads a shadow over the brass seal. A silver tail strains beneath the weight of the water.',
  'The shadow lifts and the feather turns in the seal. One final guardian stands beside the spillway wheel.',
  'Reach the seal in the ruins'],
 ['m15','Crown of the Tree',
  'Aster is holding back a whole river. The Crown Warden will only share the weight with a flight strong enough to turn the wheel.',
  'Together you lift the spillway and the forest draws breath. At dawn Mira rings the harbour bell, and this time Aster answers from the rail beside her.',
  'Win the Crown Warden’s trust'],

 ['s1','Beacon Bugs',
  'A family of glow beetles has settled in the harbour lamps. One bright little belly can wake all its neighbours.',
  'The ferry finds its berth by beetle light. One stowaway blinks in the pocket of Mira’s coat.',
  'Light every harbour lamp',lights([0,8])],
 ['s2','Net of Sparks',
  'A fishing net shivers with trapped sparks. The spark hunters think you have come to steal their catch.',
  'Sunburst lets you cut one knot. A school of tiny electric fish slips back into the bay.',
  'Free the spark hunters’ catch'],
 ['s3','A Picnic in the Rain',
  'A damp picnic basket hangs from a branch. Its four clasps bear the marks of a weather riddle.',
  'The basket springs open. Under a perfectly dry napkin are four warm berry buns.',
  'Open the picnic basket',
  order([1,3,2,0],['Sun comes last.','Moon follows Leaf directly.','Rain comes after Moon.'])],
 ['s4','The Thirsty Grove',
  'Even in a flood, the orchids at the top of the trees are thirsty. Their bamboo pipes have twisted in the wind.',
  'A single drop falls into each flower. The whole canopy opens at once.',
  'Water the high orchids',water(3,[2,5,8,7,4,1,0,3,6],[1,2,1,0,0,1,0,2,1])],
 ['s5','The Orchid Thief',
  'Orchidveil is plucking petals faster than the flowers can open. Follow the pink trail before the rain washes it away.',
  'You find a cold hatchling wrapped in petals. Mira offers her scarf, and the last orchid keeps its bloom.',
  'Catch up with Orchidveil'],
 ['s6','The Missing Verse',
  'Someone has carved the first verse of a lullaby beside the falls. The rest comes down in drops from the ledge.',
  'The ledge hums the last line. Far below, the hatchlings tuck their noses beneath their wings.',
  'Play the missing verse',echo([2,0,0,3])],
 ['s7','Under the Spray',
  'A wet bundle of letters is wedged behind a ledge. Ashdrift and the mist divers have claimed it as a pillow.',
  'The divers trade their pillow for a tuft of dry moss. Inside is a drawing of a tree full of boats.',
  'Recover the river mail'],
 ['s8','The Courier’s Pack',
  'A river courier left five parcels by the falls. The marks on the straps tell you how to stack them for the climb.',
  'The pack settles lightly on your shoulders. The top parcel smells of cinnamon.',
  'Pack the parcels in order',
  order([4,1,0,2,3],['Star is first and Moon last.','Leaf sits just before Sun.','Rain comes after Sun.'])],
 ['s9','A Nest in the Ruins',
  'Glacierune guards a clutch of eggs in the cracks of a crumbling wall. A safer shelf lies a wingbeat away.',
  'The keeper lets you carry the last egg. Its shell taps twice against your palm.',
  'Guide the keeper to safety'],
 ['s10','Letters Home',
  'Old couriers marked the way home with lanterns on the branches. A few are still burning after all these years.',
  'From the ground, the lit branches spell a single word in the old script. Mira reads it aloud, “Home.”',
  'Relight the courier route',lights([1,3,4,8])],

 ['h1','A Light Below',
  'Through a gap in the pier you see lamps under the water. A tiny gate swings shut whenever the lights go out.',
  'The gate opens on a miniature harbour built entirely from shells. A crab in a captain’s hat waves you through.',
  'Unlock the shell harbour',lights([2,3,7])],
 ['h2','The Singing Well',
  'Deep among the roots, an empty well sings up to the leaves. Its tune changes whenever the moon comes out.',
  'A brass bucket rises on its own. Inside, a single raindrop keeps singing.',
  'Return the well’s song',echo([3,2,1,3,0,1])],
 ['h3','Behind the Falls',
  'Hidden beneath a sheet of spray, a mosaic of channels surrounds an unopened stone flower.',
  'The stone petals spread. For one breath, every drop in the waterfall hangs still.',
  'Wake the stone flower',water(4,[3,2,1,0,4,5,6,7,11,10,9,8],[1,1,0,2,2,0,1,3,2,1,1,0])],
 ['h4','The Keeper’s Bench',
  'Five worn marks shine on a bench carved high in the tree. An inscription describes Aster’s favourite view.',
  'For a moment you see through Aster’s eyes. Every bend in the river holds a tiny memory.',
  'Read the marks on the bench',
  order([3,0,4,1,2],['Sun comes second.','Moon is before Sun.','Star follows Sun directly.','Leaf is before Rain.'])],
 ['h5','The Sunken Vault',
  'Far below the ruins a door of amber opens onto clear water. Solstice guards the last chamber in a pool of sunlight.',
  'The sentinel steps aside. Hundreds of brass feathers hang from the ceiling, one for every guardian who has watched over the river.',
  'Meet the Vault Sentinel']
]

// The two maps keep separate IDs. The first five chapters of Emberfall
// follow the voyage from Aster's river into Glass Harbour.
const mirrors=(start,end,gems,angles,flips)=>({type:'mirrors',width:4,start,end,gems,angles,flips})
const emberRoute=[
 ['e1','Glass Tears',
  'With Aster flying again, Mira sails you from the Emerald Wilds to Emberfall. Every window in Glass Harbour is weeping beads of red glass.',
  'Cool water fills the glass flower under the quay. One last bead drops into Mira’s palm, ticking like a tiny clock.',
  'Cool the glassmakers’ quay',water(3,[2,1,0,3,4,5,8,7,6],[2,0,0,1,1,1,1,0,1])],
 ['e2','Up the Mast',
  'Sootpaw has chased a glassmaker up the mast of a fishing boat. Each tick sends the Ash Whiskers pouncing at her apron.',
  'Safe on deck, Iona recognises the beat of the forge pump. “But I shut it down last winter!”',
  'Bring the glassmaker down'],
 ['e3','The Caldera Lamps',
  'The pump sends heat from the caldera to every workshop in town. Only one of the nine lamps on its pressure gauge still burns.',
  'In the lamplight you see the needle bend against its stop. High on the crater rim a whistle shrieks, and the pump beats faster.',
  'Light the pressure gauge',lights([0,2,7])],
 ['e4','Glasswing’s Watch',
  'A single whistle calls the forge to life at the start of a shift. The sound is coming from a vent behind Glasswing’s outstretched wings.',
  'The Glasswatch Captain folds her wings, revealing a ship’s whistle jammed in the vent. Each puff of steam calls for more fire.',
  'Get a look inside the vent'],
 ['e5','The Runaway Forge',
  'Cometmane answers every call with a fresh blast of flame. Draw the Ember Warden away long enough for Mira to reach the whistle.',
  'Mira pulls the whistle free, the vent exhales and the windows of Glass Harbour stop weeping. Far beyond the reef, a ship whistles back.',
  'Draw Cometmane off the forge'],

 ['e6','Sun Through Stone',
  'Iona finds a tiny sun engraved on the whistle. Across the reef, the same mark glints on the mouth of a sea cave.',
  'The light slips through the rock. Beneath your boat a whole fleet of glass ships glows blue.',
  'Send sunlight into the cave',mirrors(8,3,[5,2],{9:1,1:1},[9,1])],
 ['e7','The Diving Bell',
  'Iona lends you a brass diving bell to reach the ships. Pearlfin and the Cave Divers have tied its chain to a reef.',
  'Down you go. Through the porthole, a girl on a sunken ship waves. She has a cup of tea in her hand.',
  'Free the diving bell'],
 ['e8','The Empty Berth',
  '“We dive below the storms,” says the girl, opening an airlock. “Only Skylark sails above them.” She offers you the keys to the ship register.',
  'Skylark is carrying six frost eggs to the Sky Kilns. Beside the entry, two whistles are stamped in red. One is missing.',
  'Open the ship register',
  order([4,2,3,0,1],['Rain follows Star directly.','Moon is third.','Leaf is last, just after Sun.'])],
 ['e9','Sails in the Mist',
  'A whistle sounds above the waves. Wraith sends a fleet of ghostly sails across your path. Only one leaves a wake.',
  'The last ghost fades. The wake leads to a broken spar with a fresh message scratched into it. “Light the way up.”',
  'Break through the false fleet'],
 ['e10','The Beacon Keeper',
  'Above the cavern, Skytide guards a lighthouse with its shutters clamped shut. Mira raises the spar so the keeper can see the message.',
  'The shutters open. A shaft of light spears the clouds and reveals a staircase of floating basalt islands.',
  'Win the keeper’s trust'],

 ['e11','Up the Chimney',
  'Mira rides the warm air above the lighthouse. Galespark dives past with a frosted rope tangled around one wing.',
  'Galespark shakes off the rope and leads you to three windmills. Their blades are crusted with ice.',
  'Loosen the frozen rope'],
 ['e12','The Windmills',
  'Three frozen sails block the warm draft to the Sky Kilns. Iona holds up a mirror. “We can borrow a little daylight.”',
  'The sails turn. Steam clears from an airship caught by its anchor in the uppermost wheel. Skylark is still up here!',
  'Thaw the windmill sails',mirrors(4,11,[1,6,10],{4:1,0:1,3:3,7:1,5:1,9:3},[4,3,5,9])],
 ['e13','Under the Hull',
  'Flintjaw braces a broken cradle under the listing ship. A little cloud of snow escapes through a split in the hull.',
  'The cradle holds. You hear six tiny sneezes inside the cargo bay. The eggs have already hatched.',
  'Get close enough to mend the cradle'],
 ['e14','Whistle in the Wind',
  'Tempest is caught in a storm of sparks around the ship’s boiler. A second brass whistle rattles on the safety valve.',
  'A flash of ice reveals the anchor chain. It runs through a vent all the way down to Glass Harbour.',
  'Quiet the storm at the valve'],
 ['e15','Skylark’s Last Line',
  'Northsail shields six shivering hatchlings. “Our first whistle fell down the vent. We’ve been calling for help ever since.”',
  'You catch the brood as Mira cuts the chain. Skylark sails free. One hatchling breathes a map of Frostspire onto the glass.',
  'Bring the hatchlings to safety'],

 ['d1','The Lensmaker’s Box',
  'Five rune stones rattle in a lensmaker’s box. A note tied to the handle explains how to set them in the lid.',
  'The box opens to reveal a blue lens. Through it, Mira spots a staircase cut into solid black rock.',
  'Set the stones in the lid',
  order([1,4,3,2,0],['Moon sits in the middle.','Star follows Leaf directly.','Sun goes last.'])],
 ['d2','A Tune in Glass',
  'Little glass bells hang across a sealed arch of black rock. Every breeze plays the same five notes.',
  'The arch shivers and a hidden latch clicks open. A sliver of blue light slips through the crack.',
  'Play the tune of the wind',echo([3,0,1,1,2])],
 ['d3','The Bottle Post',
  'Iona’s letters float in glass bottles. One is spinning in circles in a warm current beneath the quay.',
  'The bottle drifts ashore. Inside, a child has drawn a ship sailing upside down in a sky full of fish.',
  'Steer the bottle to shore',water(3,[0,1,2,5,4,3,6,7,8],[1,1,1,0,1,1,0,1,1])],

 ['d4','The Coral Cradle',
  'Jadestream circles a tiny reef. The tide is carrying a shard of hot glass straight towards the coral.',
  'Jadestream sweeps cool water over the shard. Inside the glass, a perfect spiral shell catches the light.',
  'Divert the hot shard'],
 ['d5','A Window of Salt',
  'Sea salt clouds the cave windows. A lantern crab taps three dark panes with one claw, then shields its eyes.',
  'A shaft of light reveals a spiral carving. The crab hops into your bucket and points down.',
  'Shine through the salt panes',mirrors(4,3,[6,10,2],{7:3,11:1,9:3,1:1},[7,9,1])],
 ['d6','The Glass Choir',
  'Coralbell sings notes so pure that the glass masts begin to crack. Mira covers her ears and points to a gap in the choir.',
  'One clear note hangs in the air. A bubble rises from a mast with a little silver key inside.',
  'Break the dangerous harmony'],
 ['d7','A Door of Pearls',
  'Five pearls seal a stair beneath the lighthouse. A sailor’s rhyme gives their order.',
  'The door rolls back. A thin line of bubbles climbs the steps and disappears through a silver keyhole.',
  'Read the pearl lock',
  order([3,1,0,4,2],['Leaf is second.','Sun follows Leaf directly.','Rain is last.','Star comes after Sun.'])],

 ['d8','A Hundred Sparks',
  'A gust scatters sparks across a basalt island. Iona needs every little furnace burning before the glass goes cold.',
  'A glassblower draws a long blue thread from the fire. It streams sideways in a wind you cannot feel.',
  'Wake the island furnaces',lights([0,1,3,5,7,8])],
 ['d9','The Kite Thief',
  'Galehook has snatched the miller’s kite. The little dragon clings to it with both feet, trying to stop it flying away.',
  'The kite comes down with a twist of blue thread around its tail. It tugs towards a gap between the islands.',
  'Help the miller land the kite'],
 ['d10','The Night Shift',
  'The last shift at the Sky Kilns plays a lullaby before putting out the fires. Six voices try to join in from the ship.',
  'A small handprint of frost blooms on the window. It fits a little silver bell that Mira found beside the boiler.',
  'Play the glassblowers’ lullaby',echo([2,1,0,3,3,1,2])],

 ['v1','The Drowned Fleet',
  'Past the arch, a staircase leads to a dark beacon. Starflare guards a round socket just the size of Mira’s lens.',
  'The beam picks out a fleet of glass ships beneath the waves. Only the berth marked “Skylark” lies empty.',
  'Fit the lens to the beacon'],
 ['v2','The Spiral Pool',
  'The spiral shell fits the carving. The lantern crab jumps into a hollow filled with tiny bubbles of trapped air.',
  'The bubbles rise into a dome. Below it lies a garden where sea stars grow on the branches of coral trees.',
  'Fill the garden pool',water(4,[3,2,1,0,4,5,6,7,11,10,9,8],[1,0,1,1,1,1,0,1,2,1,1,1])],
 ['v3','The Captain’s Room',
  'The key turns in the silver lock. Inside, a music box plays a message in the old harbour code.',
  'Mira translates it. “For anyone who misses the sun.” The ceiling turns into a blazing summer sky.',
  'Answer the music box',echo([1,3,1,2,0,2,3])],
 ['v4','Between the Isles',
  'The kite thread leads you out over open sky. Four sparks glitter where a bridge should be.',
  'The bridge appears one step at a time. Halfway across, you find a bell carved from ice that never melts.',
  'Reveal the invisible bridge',mirrors(8,11,[9,5,2,7],{10:1,6:3,4:3,0:1,3:3,11:3},[10,6,0,3,11])],
 ['v5','The Seventh Bell',
  'The silver bell rings six times. An ice bell answers with a seventh. Glacierune stands over a snowdrift on the hottest island in the sky.',
  'The snow falls away from a little brass compass. Its needle points to Frostspire and quivers at the sound of the brood.',
  'Earn the Frozen Sentinel’s gift']
]

const indexQuests=rows=>Object.fromEntries(rows.map(([id,title,intro,outro,objective,puzzle])=>
 [id,{id,title,intro,outro,objective,kind:puzzle?'puzzle':'battle',...(puzzle?{puzzle}:{})}]))

export const quests=indexQuests(route)
export const emberQuests=indexQuests(emberRoute)
export const allQuests={...quests,...emberQuests}

// North, east, south, west. A wet tile must accept flow from its
// neighbour. A matching outlet alone would permit bypassing whole rows.
const rotate=(mask,n)=>((mask<<n)|(mask>>(4-n)))&15
function channels({width:w,path,turns},answers){
 const size=path.length,start=path[0],end=path.at(-1)
 const delta=[-w,1,w,-1]
 const goal=Array(size)
 path.forEach((n,i)=>{
   const inlet=i===0?1:1<<delta.indexOf(path[i-1]-n)
   const outlet=i===size-1?4:1<<delta.indexOf(path[i+1]-n)
   goal[n]=inlet|outlet
 })
 const tiles=goal.map((mask,i)=>rotate(mask,(4-turns[i])%4))
 for(const n of answers)tiles[n]=rotate(tiles[n],1)
 const wet=new Set()
 let n=start,entry=1,done=false
 while(n>=0&&n<size&&(tiles[n]&entry)&&!wet.has(n)){
   wet.add(n)
   const exit=tiles[n]^entry
   if(n===end&&exit===4){done=wet.size===size;break}
   if((exit===2&&n%w===w-1)||(exit===8&&n%w===0))break
   n+=delta[Math.log2(exit)]
   entry=rotate(exit,2)
 }
 return {tiles,wet,done,start,end,next:path.find(i=>tiles[i]!==goal[i])}
}

function lanterns({switches},answers){
 // Each switch flips its own lamp and its orthogonal neighbours. Switching
 // twice cancels, so even a tangled position has a short route home.
 const missing=new Set(switches)
 for(const n of answers){
   if(missing.has(n))missing.delete(n)
   else missing.add(n)
 }
 const lit=Array(9).fill(true)
 for(const n of missing){
   lit[n]=!lit[n]
   if(n%3!==0)lit[n-1]=!lit[n-1]
   if(n%3!==2)lit[n+1]=!lit[n+1]
   if(n>=3)lit[n-3]=!lit[n-3]
   if(n<6)lit[n+3]=!lit[n+3]
 }
 return {lit,done:lit.every(Boolean),next:missing.values().next().value}
}

// Sunlight travels east from the left edge. A sloping mirror reverses
// one component of the ray and swaps axes. Track both cell and direction
// so beams can cross, without ever allowing a closed loop to hang a replay.
function sunlight({width,start,end,gems,angles,flips},answers){
 const faces={...angles}
 for(const i of [...flips,...answers]){
   if(!Object.hasOwn(faces,i))return null
   faces[i]^=2
 }
 const size=3*width,seen=new Set(),rays=Array(size).fill(0)
 let i=start,d=1,next,exit=false
 while(i>=0&&i<size&&!seen.has(i*4+d)){
   seen.add(i*4+d)
   if(next===undefined&&faces[i]!==angles[i])next=i
   rays[i]|=1<<(d^2)
   if(faces[i])d^=faces[i]
   rays[i]|=1<<d
   if(d===1&&i%width===width-1){exit=i===end;break}
   if(d===3&&i%width===0)break
   i+=[-width,1,width,-1][d]
 }
 const count=gems.filter(i=>rays[i]).length
 return {rays,faces,count,exit,next,done:exit&&count===gems.length}
}

export function puzzleState(id,answers=[]){
 const p=typeof id==='string'&&allQuests[id]?.puzzle
 if(!p||!Array.isArray(answers))return null
 const size=p.type==='mirrors'?12:p.path?.length??(p.type==='lights'?9:p.type==='order'?p.notes.length:4)
 for(const n of answers)if(!Number.isInteger(n)||n<0||n>=size)return null
 if(p.type==='mirrors')return sunlight(p,answers)
 if(p.type==='water')return channels(p,answers)
 if(p.type==='lights')return lanterns(p,answers)
 const match=answers.every((n,i)=>p.notes[i]===n)
 return {match,done:match&&answers.length===p.notes.length,next:p.notes[answers.length]}
}
export const solved=(id,answers)=>puzzleState(id,answers)?.done===true
export function solution(id){
 const p=typeof id==='string'&&allQuests[id]?.puzzle
 if(!p)return []
 if(p.type==='water')return p.path.flatMap(i=>Array(p.turns[i]).fill(i))
 return [...(p.notes||p.switches||p.flips)]
}

