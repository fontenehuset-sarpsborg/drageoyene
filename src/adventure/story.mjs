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

export const quests=Object.fromEntries(route.map(([id,title,intro,outro,objective,puzzle])=>
 [id,{id,title,intro,outro,objective,kind:puzzle?'puzzle':'battle',...(puzzle?{puzzle}:{})}]))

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

export function puzzleState(id,answers=[]){
 const p=typeof id==='string'&&quests[id]?.puzzle
 if(!p||!Array.isArray(answers))return null
 const size=p.path?.length??(p.type==='lights'?9:p.type==='order'?p.notes.length:4)
 for(const n of answers)if(!Number.isInteger(n)||n<0||n>=size)return null
 if(p.type==='water')return channels(p,answers)
 if(p.type==='lights')return lanterns(p,answers)
 const match=answers.every((n,i)=>p.notes[i]===n)
 return {match,done:match&&answers.length===p.notes.length,next:p.notes[answers.length]}
}
export const solved=(id,answers)=>puzzleState(id,answers)?.done===true
export function solution(id){
 const p=typeof id==='string'&&quests[id]?.puzzle
 if(!p)return []
 if(p.type==='water')return p.path.flatMap(i=>Array(p.turns[i]).fill(i))
 return [...(p.notes||p.switches)]
}

