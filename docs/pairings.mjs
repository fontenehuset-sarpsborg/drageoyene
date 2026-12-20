// The field guide owns each species' appearance, rarity and battle abilities.
// The nest records only which individuals hatched and who their parents were.
import {book,ids} from './species.mjs'

const starters=['ember','ember','brook','fern','voltclaw']
const known=new Set(ids)
const key=(a,b)=>JSON.stringify(a<b?[a,b]:[b,a])
const pairings=new Map()
for(const id of ids){
  const {parents}=book[id]
  if(!parents.length)continue
  const [a,b]=parents
  const pair=key(a,b)
  if(parents.length!==2||!known.has(a)||!known.has(b)||pairings.has(pair)){
    throw new Error('Invalid or duplicate family recipe for '+id)
  }
  pairings.set(pair,id)
}

export function recipe(a,b){
  if(!known.has(a)||!known.has(b))return null
  return pairings.get(key(a,b))??null
}

export function newNest(){
  const roster=starters.map((species,index)=>({id:index+1,species,parents:[],generation:0}))
  return {version:2,roster}
}

const isNest=n=>n?.version===2&&Array.isArray(n.roster)&&n.roster.length>=starters.length
function individual(nest,id){
  if(!Number.isSafeInteger(id)||id<1||id>nest.roster.length)return null
  const d=nest.roster[id-1]
  if(d?.id!==id||!known.has(d.species)||!Number.isSafeInteger(d.generation)||d.generation<0)return null
  return d
}

// Only a listed pair of distinct individuals can produce an egg. Reversing
// the slots leaves the species, generation and saved family tree unchanged.
function offspring(nest,a,b){
  if(!isNest(nest)||a===b)return null
  const first=individual(nest,a),second=individual(nest,b)
  if(!first||!second)return null
  const species=recipe(first.species,second.species)
  if(!species)return null
  return {
    id:nest.roster.length+1,species,parents:[Math.min(a,b),Math.max(a,b)],
    generation:1+Math.max(first.generation,second.generation)
  }
}

export function predict(nest,a,b){
  const baby=offspring(nest,a,b)
  if(!baby)return null
  const {species}=baby
  return {species,fresh:!nest.roster.some(d=>d.species===species),reason:book[species].hint}
}

export function hatch(nest,a,b){
  const baby=offspring(nest,a,b)
  return baby?{version:2,roster:[...nest.roster,baby]}:null
}

// Follow only the requested branch. For a missing grandparent return the
// first hatchable pair on that path, keeping the final goal for the UI.
export function guide(nest,goalId){
  if(!isNest(nest))return null
  const owned=new Map()
  for(const d of nest.roster){
    if(!owned.has(d.species))owned.set(d.species,[])
    const copies=owned.get(d.species)
    if(copies.length<2)copies.push(d.id)
  }
  const goal=goalId===undefined?ids.find(id=>!owned.has(id)):goalId
  if(!known.has(goal)||owned.has(goal))return null
  const visited=new Set()
  function next(species){
    if(visited.has(species))return null
    visited.add(species)
    const [left,right]=book[species].parents
    if(!left||!right)return null
    const a=owned.get(left)?.[0]
    if(!a)return next(left)
    const b=owned.get(right)?.[left===right?1:0]
    if(!b)return next(right)
    return {parents:[a,b],species,goal}
  }
  return next(goal)
}

// Replay births in order. This rejects self-links, future parents and forged
// species. Recompute generation and discard any old cosmetic or stat fields.
export function restore(data){
  const nest=newNest()
  try{
    const raw=typeof data==='string'?JSON.parse(data):data
    if(!isNest(raw))return nest
    for(const founder of nest.roster){
      const d=raw.roster[founder.id-1]
      if(d?.id!==founder.id||d.species!==founder.species||
         !Array.isArray(d.parents)||d.parents.length)return nest
    }
    for(let i=starters.length;i<raw.roster.length;i++){
      const d=raw.roster[i]
      if(d?.id!==i+1||!Array.isArray(d.parents)||d.parents.length!==2)break
      const baby=offspring(nest,d.parents[0],d.parents[1])
      if(!baby||d.species!==baby.species)break
      nest.roster.push(baby)
    }
  }catch{/* Keep the verified prefix if the saved data is unreadable. */}
  return nest
}
