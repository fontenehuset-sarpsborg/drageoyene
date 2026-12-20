import type {Group} from 'three'

// A field note describes the idle gesture. Each beat is a pose on the
// three-second idle timeline. Positive turn faces the viewer. The two
// wings can lead independently, e.g. Reedwing testing a current.
type Beat = [
  percent:number, pitch:number, turn:number, tilt:number, gape:number,
  right:number, left:number, tail:number, squint?:number
]
type Phrase = [note:string, ...beats:Beat[]]
const phrases:Record<string,Phrase>={
  ember:['Lifts its chin for two little puffs of heat.',
    [16,-6,4,0,0,1,1,-5],[28,9,6,1,9,13,13,7],[40,0,6,1,0,5,5,4],
    [49,6,5,0,6,10,10,8],[70,1,2,0,0,0,0,-3]],
  brook:['Tests the current with one wing, then the other.',
    [21,-5,9,6,0,18,2,-7],[41,-8,0,0,0,6,5,1],
    [63,-4,-9,-6,0,2,18,9],[84,3,-3,-1,0,2,2,-2]],
  fern:['Bows its heavy head and closes its eyes.',
    [17,3,0,0,0,3,3,0],[50,-14,4,3,0,0,0,-4,.96],
    [65,-14,4,3,0,0,0,-2,.96],[88,-2,1,0,0,0,0,1]],
  voltclaw:['Spots a spark and snaps its gaze after it.',
    [14,-4,-12,-3,0,2,7,6],[24,-4,-12,-3,0,2,7,8,.27],
    [35,8,16,4,2,16,4,-10],[51,5,13,1,0,6,1,-4],[72,2,10,0,0,1,1,2]],
  ashdrift:['Fans a lazy curl of smoke with both wings.',
    [27,3,3,-3,0,17,14,-4],[43,5,9,-4,2,21,21,2],
    [67,-2,6,1,0,5,9,11],[87,-3,1,2,0,0,1,4]],
  cinderwing:['Stokes the coals with two strong wingbeats.',
    [17,1,3,0,0,21,21,-5],[33,-6,4,0,0,1,1,5],
    [48,4,3,0,3,23,23,-7],[64,-4,2,0,0,1,1,7],[80,2,0,0,0,3,3,0]],
  duskfire:['Raises one wing and opens its jaws for a breath of fire.',
    [23,-4,13,-6,0,19,3,-7],[39,-4,15,-5,0,20,2,-4,.42],
    [58,6,4,1,10,5,10,10],[77,-1,0,0,0,1,4,4]],
  nightveil:['Turns slowly toward a sound and narrows its eyes.',
    [29,2,14,7,0,3,0,-5],[51,3,17,8,0,2,2,-7,.52],
    [64,0,16,2,0,1,2,-3,.45],[83,-2,9,-2,0,0,0,2]],
  wraith:['Sways from horn to tail like a wisp of mist.',
    [22,4,-7,8,0,4,12,-9],[43,7,4,3,0,11,11,-3],
    [70,-4,12,-8,0,13,3,10],[87,-3,3,-3,0,5,1,6]],
  sunburst:['Opens its wings wide and drinks in the sun.',
    [18,-4,2,0,0,0,0,4],[37,9,-3,1,5,23,23,-3],
    [58,12,-3,1,3,21,21,-7,.89],[83,3,0,0,0,4,4,4]],
  tempest:['Raises one wing to feel a change in the wind.',
    [14,2,-4,-1,0,3,1,3],[33,4,12,-6,0,22,2,-5],
    [55,0,15,-5,0,18,3,-8],[74,-3,5,0,0,6,0,5]],
  nightbolt:['Lowers its head, then flicks its tail twice.',
    [23,-11,5,0,0,5,5,-6,.3],[35,-11,5,0,0,6,6,11,.35],
    [46,-10,6,0,0,6,6,-9,.25],[58,-9,6,0,0,5,5,10],[82,2,1,0,0,1,1,-1]],
  brine:['Dips its snout as if tasting the spray.',
    [21,-11,5,4,5,5,9,-6],[33,-9,6,4,0,5,6,-3],
    [54,7,10,0,1,11,9,7,.55],[74,3,4,-2,0,3,2,1]],
  briar:['Guards its flank with a single outstretched wing.',
    [21,-3,-8,2,0,12,1,4],[42,-9,-11,4,0,23,2,8,.31],
    [64,-7,-10,4,0,22,2,5],[85,-1,-3,1,0,7,1,-5]],
  umbra:['Folds both wings into a slow royal bow.',
    [19,6,0,0,0,22,22,-2],[32,5,1,0,0,23,23,-5],
    [58,-13,1,0,0,1,1,3,.8],[69,-13,1,0,0,0,0,5,.8],[86,-2,0,0,0,1,1,0]],
  kite:['Leans into a gust, then banks the other way.',
    [18,3,9,-7,0,2,17,8],[36,2,11,-6,0,3,16,4],
    [57,-5,-10,8,0,19,1,-11],[79,2,-3,1,0,4,5,3]],
  cinder:['Shows its copper plates with a deliberate turn.',
    [26,3,11,-2,0,8,3,-5],[48,1,16,-4,0,14,3,-8],
    [64,-5,14,-2,0,8,1,-4,.32],[86,0,2,1,0,2,1,2]],
  opal:['Traces a crescent with the tip of its nose.',
    [22,3,-9,-3,0,0,6,4],[48,-10,1,2,0,7,7,0],
    [72,6,14,5,0,9,1,-7],[88,3,7,1,0,1,0,-4]],
  thicket:['Dips its horns and tosses them high.',
    [26,-11,1,0,0,3,3,2],[39,-13,0,0,0,5,5,3,.3],
    [54,11,-5,-3,2,15,15,-6],[68,4,0,1,0,7,6,1]],
  aurora:['Unfurls its wings in a wave of northern light.',
    [21,3,-2,-4,0,4,18,7],[42,8,2,-1,0,18,22,2],
    [62,6,8,4,0,21,5,-5],[84,-3,3,2,0,5,1,-6]],
  star:['Tilts its face skyward and follows a falling star.',
    [21,10,-7,0,0,11,11,1],[38,12,-8,2,0,13,12,3],
    [58,1,8,4,1,9,4,-4],[74,-10,12,3,0,4,1,-6]],
  sunroot:['Spreads its leaf wings to catch the morning light.',
    [29,4,2,0,0,19,19,-5],[42,7,4,1,0,22,22,-4,.58],
    [61,5,8,6,0,20,18,4,.44],[86,2,1,2,0,3,2,5]],
  skytide:['Dips and lifts its wings like an incoming tide.',
    [22,-5,2,-2,0,8,8,-7],[43,4,-1,1,0,15,15,6],
    [58,-4,2,1,0,4,4,2],[79,6,4,-1,0,21,21,-4]],
  jade:['Lets its gaze flow one way and its tail the other.',
    [23,-3,12,2,0,5,2,-9],[44,-7,13,6,0,6,1,-12],
    [63,-2,-3,-3,0,0,3,5],[82,2,-6,-4,0,1,6,9]],
  puff:['Puffs three times, lifting its nose higher each time.',
    [15,3,3,2,4,2,2,-1],[25,-3,4,1,0,0,0,2],
    [36,5,5,0,7,5,5,-4],[48,-3,5,-1,0,0,0,4],
    [62,9,6,-3,11,13,13,-6],[79,2,2,0,0,2,2,3]],
  sprig:['Checks both sides of the path and readies a leap.',
    [16,-5,14,6,0,8,1,-5],[28,-4,11,3,0,5,2,1],
    [41,-5,-10,-4,0,1,9,8],[56,-7,0,0,0,11,11,0],[69,3,0,0,0,4,4,-6]],
  flint:['Tips back its head and gives one sharp snap.',
    [22,-7,1,0,0,2,2,3],[43,8,6,2,12,10,10,-3],
    [52,4,6,2,12,9,9,-5],[61,-6,6,0,0,3,3,4],[77,-2,3,0,0,1,1,6]],
  ribbon:['Twists its head and tail through a figure of eight.',
    [16,6,9,6,0,9,2,-7],[31,-5,6,-5,0,6,1,4],
    [46,0,0,0,0,1,1,0],[61,6,-8,-6,0,2,9,8],[77,-5,-6,5,0,1,6,-4]],
  coral:['Cocks its head to listen, then answers with two notes.',
    [24,1,11,9,0,4,1,-4],[37,1,11,8,0,5,1,-3],
    [49,6,4,2,6,6,6,2],[58,2,4,2,0,4,4,3],[72,9,3,0,9,9,9,5]],
  acorn:['Tucks its chin under the shelter of its horns.',
    [21,2,6,0,0,6,6,-5],[39,-12,8,-1,0,0,0,4,.5],
    [66,-12,7,-2,0,0,0,5,.8],[86,-3,2,0,0,1,1,0]],
  candle:['Watches its flame flicker with a pair of quick head tilts.',
    [21,3,13,7,0,7,2,6],[35,3,13,-6,0,5,1,-3],
    [48,4,12,5,0,6,1,4],[62,4,12,-5,0,5,1,-3],[80,-1,8,0,0,2,1,0]],
  squall:['Flares one wing against a sudden crosswind.',
    [24,-4,6,0,0,1,2,3],[34,-6,10,7,0,4,23,-9],
    [47,-4,7,5,0,3,17,-6],[65,2,-3,-3,0,6,3,4]],
  glacier:['Turns to face the cold and gives a single slow blink.',
    [31,4,-8,0,0,8,8,6],[47,4,-9,0,0,8,8,4,.98],
    [58,4,-9,0,0,8,8,2,.98],[72,4,-7,0,0,5,5,-1,.05]],
  orchid:['Bows to a blossom and fans it with one wing.',
    [27,-11,9,4,0,3,2,-4],[41,-10,10,3,0,14,2,-6],
    [54,-9,10,3,0,3,1,-2],[69,-7,8,2,0,17,2,4],[83,-2,4,1,0,5,1,4]],
  comet:['Draws back, then dives after an imaginary meteor.',
    [29,8,-4,0,0,4,4,-6],[48,10,-5,-3,0,7,7,-7],
    [61,-10,8,4,2,22,18,8],[74,-7,6,1,0,6,5,5]],
  eclipse:['Veils its eyes while the wings slowly meet the light.',
    [26,1,4,1,0,7,6,-3,.3],[47,5,6,0,0,19,19,5,.96],
    [67,4,4,0,0,21,21,7,.88],[87,1,1,0,0,4,4,1]],
  dew:['Bobs twice like a dewdrop on a leaf.',
    [19,-6,4,1,0,1,1,3],[32,6,5,2,2,8,8,-3],
    [49,-8,6,3,0,1,1,6],[66,5,6,2,1,6,6,-4],[84,-2,2,0,0,2,2,0]],
  soot:['Shakes the soot from its muzzle after a sneeze.',
    [24,7,3,0,5,6,6,-4,.5],[37,-10,2,1,1,15,15,6,.95],
    [47,-4,11,5,0,7,6,-4],[57,-3,-8,-6,0,5,4,4],[67,0,5,3,0,2,2,-2]],
  thimble:['Flashes its thorns with a quick turn and a long stare.',
    [20,-3,16,4,0,11,3,-7],[31,-4,15,2,0,5,2,-6,.25],
    [60,-4,15,2,0,5,2,-6,.25],[82,-2,3,0,0,1,0,0]],
  glass:['Opens one wing at a time to catch a glint of light.',
    [16,2,-6,-3,0,2,15,5],[31,3,-4,-1,0,1,3,1],
    [52,4,8,4,0,19,1,-7],[72,1,5,2,0,4,2,-3]],
  nettle:['Twitches both wings three times in rapid succession.',
    [18,1,6,1,0,13,13,-3],[27,-4,6,0,0,1,1,3],
    [36,1,6,1,0,16,16,-3],[45,-4,6,0,0,1,1,3],
    [54,2,6,1,0,18,18,-5],[69,-2,4,0,0,2,2,4]],
  moth:['Flutters its wings, then settles with its face to the sun.',
    [13,0,3,0,0,16,12,2],[24,1,3,0,0,2,5,-1],
    [35,4,3,0,0,14,17,2],[46,5,3,0,0,5,4,-4],
    [64,10,3,1,0,9,9,4,.65],[80,8,2,0,0,6,6,5,.6]],
  bell:['Nods with each of three soft chimes.',
    [14,4,2,0,4,7,7,-3],[27,-7,2,0,0,2,2,3],
    [39,5,3,0,4,7,7,-3],[52,-6,3,0,0,2,2,3],
    [64,4,4,0,4,7,7,-3],[77,-5,3,0,0,2,2,3]],
  hook:['Follows a tight turn with one wing still raised.',
    [21,5,-9,-5,0,5,13,6],[37,-5,1,1,0,3,18,0],
    [55,-1,14,8,0,3,19,-8],[74,5,11,4,0,4,14,-6]],
  fox:['Flicks its smoky tail, then peeks sideways.',
    [19,-2,2,-2,0,1,2,-10],[34,-4,1,0,0,2,2,-12],
    [46,1,17,7,0,6,2,5],[62,1,16,7,0,6,2,4,.48],[78,2,6,0,0,2,2,3]],
  amber:['Slowly draws its wings in around its shoulders.',
    [29,5,2,0,0,17,17,-7],[53,-2,1,0,0,8,8,3],
    [72,-8,0,0,0,0,0,6,.37],[86,-5,0,0,0,0,0,2]],
  lace:['Raises its wings in turn, as if weaving moonbeams.',
    [15,3,7,3,0,14,2,-5],[35,-2,-5,-4,0,3,16,6],
    [54,5,8,6,0,18,3,-8],[73,-1,-4,-3,0,4,12,4]],
  rime:['Bares its fangs and tosses frost from its horns.',
    [19,-5,8,3,8,5,5,5],[34,-7,9,3,12,8,8,7],
    [48,9,-8,-7,4,15,17,-7],[62,6,4,4,0,8,6,4],[76,1,0,-1,0,2,2,0]],
  dawn:['Sings three rising notes with wings held wide.',
    [15,2,3,0,5,10,10,-3],[25,-1,3,0,0,12,12,1],
    [38,6,2,0,8,16,16,4],[49,1,2,0,0,17,17,1],
    [63,11,0,0,12,22,22,-6,.66],[76,10,0,0,8,21,21,-3,.53]],
  solstice:['Sweeps its sun disc from side to side in a solemn salute.',
    [21,-4,3,0,0,7,7,10],[36,-6,4,0,0,10,10,12],
    [58,5,-3,0,0,15,15,-9],[72,7,-4,0,0,13,13,-11],[85,2,1,0,0,8,8,2]]
}

export function fieldNote(id:string):string {
  return phrases[id][0]
}

const start:Beat=[0,0,0,0,0,0,0,0],end:Beat=[100,0,0,0,0,0,0,0]
const rad=Math.PI/180

// The regular gait, reach, blink and wing stroke are solved by the base
// rig before this pass. Local rotations are additive, so the muzzle,
// crest, fire socket and moving eyelids all follow the same head.
export function movement(root:Group,id:string){
  const joint=(name:string)=>root.getObjectByName(name)!
  const head=joint('Head'),jaw=joint('Jaw'),tail=joint('Tail swivel'),wick=joint('Wick')
  const right=joint('Right wing'),left=joint('Left wing')
  const eyes=[joint('Left eyelid'),joint('Right eyelid')]
  const [, ...beats]=phrases[id]
  beats.push(end)
  return (mode:string,p:number)=>{
    // Preserve the portrait frame and the exact loop seam for every clip.
    if(p<=0||p>=1)return
    const phase=p*100
    let a=start,i=0
    while(beats[i][0]<phase)a=beats[i++]
    const b=beats[i],u=(phase-a[0])/(b[0]-a[0])
    const t=u*u*(3-2*u)
    const idle=mode==='idle',flight=mode==='flight',strike=mode==='strike'
    // Tone down shorter clips. Let the head settle on its mark before
    // the breath leaves the mouth, retaining the original jaw timing.
    const weight=idle ? 1 : strike ? .42*Math.max(0,1-p/.43) : flight ? .30 : .24
    const angle=(n:1|2|3|4|5|6|7)=>(a[n]+(b[n]-a[n])*t)*rad*weight
    head.rotation.z+=angle(1)
    head.rotation.y-=angle(2)
    head.rotation.x+=angle(3)
    if(idle){
      jaw.rotation.z-=angle(4)
      const squint=(a[8]??0)*(1-t)+(b[8]??0)*t
      for(const eye of eyes)eye.scale.y*=1-squint
    }
    const r=angle(5),l=angle(6)
    right.rotation.y+=r
    left.rotation.y-=l
    right.rotation.z-=r*.35
    left.rotation.z-=l*.35
    const sweep=angle(7)
    tail.rotation.y+=sweep
    wick.rotation.x+=sweep*.39
  }
}
