// The Cay shares the book's recipes and ancestry rules, never its lab save.
import {newNest,restore,guide,predict,hatch} from './pairings.mjs'
import {book,ids} from './species.mjs'

const founders=newNest()
const capacity=founders.roster.length+ids.filter(id=>book[id].parents.length).length
const asNest=n=>({version:founders.version,roster:n.roster})
const hatched=(n,id)=>n.roster.some(d=>d.generation>0&&d.species===id)
const missing=(n,id)=>ids.includes(id)&&!n.roster.some(d=>d.species===id)

const hour=3600000,day=hour*24
const durations=[0,2*hour,day,3*day,5*day,7*day,10*day,14*day,18*day,21*day]
const timestamp=t=>Number.isSafeInteger(t)&&t>=0&&t<=8640000000000000
const lessonMask=bits=>Number.isInteger(bits)&&bits>=0&&bits<=3?bits:0
export function growth(individual,ms=Date.now()){
  if(individual.generation===0)return {age:2,remaining:0,lesson:false,progress:1,duration:0}
  const duration=individual.species==='ashdrift'?120000:durations[individual.generation]
  const lessons=lessonMask(individual.lessons)
  const bonus=(lessons&1?duration/3:0)+(lessons&2?duration/6:0)
  const elapsed=Math.max(0,ms-individual.born)
  // A completed second lesson proves the young stage was reached, even
  // if the device clock subsequently moves back before the hatch date.
  const grown=Math.min(duration,Math.max(elapsed+bonus,lessons&2?duration/2:0))
  const age=grown>=duration?2:grown>=duration/3?1:0
  return {age,remaining:duration-grown,lesson:age<2&&!(lessons&(1<<age)),progress:grown/duration,duration}
}

// One of four starting symbols, then one of the other three at each step.
// Permanent page numbers keep the path stable through reloads and new pages.
const symbols=['day','rain','night','dusk']
export function lessonPath(species,age){
  if(!ids.includes(species)||(age!==0&&age!==1))return []
  let code=book[species].no*29+age*103
  let index=code%4
  const path=[symbols[index]]
  code=Math.floor(code/4)
  while(path.length<(age===0?3:5)){
    index=(index+1+code%3)%4
    path.push(symbols[index])
    code=Math.floor(code/3)
  }
  return path
}

export function nextPair(n,ms=Date.now()){
  const nest=asNest(n)
  if(n.goal)return guide(nest,n.goal)
  const known=new Set(n.roster.map(d=>d.species))
  const adults=new Set(n.roster.filter(d=>growth(d,ms).age===2).map(d=>d.species))
  // Both members of the only same-species recipe are adult founders.
  const ready=ids.find(id=>!known.has(id)&&book[id].parents.every(p=>adults.has(p)))
  return guide(nest,ready)
}
export const pairPreview=(n,a,b)=>predict(asNest(n),a,b)

// The main element determines the first need. The permanent book number
// chooses one of the six ordered pairs of remaining actions for each egg.
const first={
  Fire:'warm',Earth:'warm',Smoke:'warm',Water:'mist',Ice:'mist',
  Nature:'sing',Storm:'sing',Dark:'shine',Light:'shine',Electric:'shine'
}
const clues={
  warm:['The cold shell shivers. It needs warmth.','A chill creeps back under the scales.','The seam feels icy. Warm it gently.'],
  mist:['The shell feels dry. A fine mist would help.','The last drop dries up. The shell is thirsty.','The rim is parched. Sprinkle it with dew.'],
  sing:['A soft hum waits for a voice to join in.','A little voice repeats the first note of a song.','The hatchling chirps half a tune. Finish the melody.'],
  shine:['The markings fade in the dark. Let in more light.','A tiny face turns towards a ray of light.','The last star on the shell needs a little light.']
}
export function careSteps(species){
  if(!ids.includes(species))return []
  const {no,elements}=book[species]
  const start=first[elements[0]]
  const rest=Object.keys(clues).filter(k=>k!==start)
  const middle=rest.splice(no%3,1)[0]
  return [start,middle,rest[Math.floor(no/3)%2]]
}
export function careClue(species,stage){
  if(!ids.includes(species)||!Number.isInteger(stage)||stage<0||stage>3)return ''
  if(stage===3)return 'The shell cracks. Ready to hatch!'
  return clues[careSteps(species)[stage]][stage]
}

function startEgg(n,a,b){
  const preview=pairPreview(n,a,b)
  if(!preview?.fresh)return null
  return {parents:[Math.min(a,b),Math.max(a,b)],species:preview.species,stage:0}
}

export function readNursery(raw){
  // Bound the replay before processing external data. The lab permits siblings,
  // but the Cay needs a continuous history of unique births after the founders.
  const saved=Array.isArray(raw?.roster)?raw.roster:[]
  const {roster}=restore(asNest({roster:saved.slice(0,capacity)}))
  const known=new Set(founders.roster.map(d=>d.species))
  for(let i=founders.roster.length;i<roster.length;i++){
    const id=roster[i].species
    if(known.has(id)){roster.length=i;break}
    known.add(id)
    // Restore verified lineages independently of today's clock. A rollback
    // must not discard a hatch or an already paired egg. Pre-growth births
    // use epoch zero and are adults on current devices.
    roster[i].born=timestamp(saved[i].born)?saved[i].born:0
    roster[i].lessons=lessonMask(saved[i].lessons)
  }
  const n={roster,egg:null,goal:null,featured:null}
  const egg=raw?.egg
  if(saved.length===roster.length&&Array.isArray(egg?.parents)&&egg.parents.length===2&&
    founders.roster.every(d=>saved[d.id-1]?.id===d.id&&saved[d.id-1].species===d.species&&
      Array.isArray(saved[d.id-1].parents)&&saved[d.id-1].parents.length===0)&&
    Number.isInteger(egg.stage)&&egg.stage>=0&&egg.stage<=3){
    const valid=startEgg(n,...egg.parents)
    if(valid&&valid.species===egg.species)n.egg={...valid,stage:egg.stage}
  }
  if(missing(n,raw?.goal))n.goal=raw.goal
  if(hatched(n,raw?.featured))n.featured=raw.featured
  return n
}

// The host and island apply the same events to a validated nursery. Only
// a successful hatch appends an individual. No incoming roster is trusted.
export function nurseryEvent(n,d,ms=Date.now()){
  if(d?.event!=='brood'||!d.value||typeof d.value!=='object'||Array.isArray(d.value))return n
  const {action,a,b,species,stage,step,age,path}=d.value
  if(action==='goal')return species===null||missing(n,species)?{...n,goal:species}:n
  if(action==='feature')return species===null||hatched(n,species)?{...n,featured:species}:n
  if(action==='lesson'){
    const student=n.roster.find(x=>x.species===species)
    if(!student||!Array.isArray(path))return n
    const status=growth(student,ms)
    if(!status.lesson||status.age!==age)return n
    const expected=lessonPath(species,age)
    if(expected.length!==path.length||!expected.every((key,i)=>path[i]===key))return n
    const roster=n.roster.slice()
    roster[student.id-1]={...student,lessons:student.lessons|(1<<age)}
    return {...n,roster}
  }
  if(action==='pair'&&!n.egg){
    const egg=startEgg(n,a,b)
    if(!egg||(species!==undefined&&egg.species!==species))return n
    return egg.parents.every(id=>growth(n.roster[id-1],ms).age===2)?{...n,egg}:n
  }
  const {egg}=n
  if(!egg||species!==egg.species)return n
  if(action==='release')return {...n,egg:null}
  if(action==='tend'&&egg.stage<3&&stage===egg.stage&&step===careSteps(species)[stage]){
    return {...n,egg:{...egg,stage:stage+1}}
  }
  if(action==='hatch'&&egg.stage===3&&timestamp(ms)){
    const {roster}=hatch(asNest(n),...egg.parents)
    Object.assign(roster[roster.length-1],{born:ms,lessons:0})
    return {roster,egg:null,goal:n.goal===species?null:n.goal,featured:species}
  }
  return n
}
