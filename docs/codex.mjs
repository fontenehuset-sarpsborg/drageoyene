import {BALANCE as B,genes,unlocked} from './game.mjs'
import {traits,tiers} from './traits.mjs'

// A rolled egg already has a genome. Only count individuals on the playable roster.
export function newSpecies(s,before){
 const seen=new Set(before.map(d=>genes(s,d.id).species))
 return unlocked(s).filter(d=>{
   const key=genes(s,d.id).species
   if(seen.has(key))return false
   seen.add(key)
   return true
 })
}

export function catalog(s){
 const entries=B.dragons.map((d,i)=>({...d,no:i+1,tier:traits[d.id][0],ids:[],owned:false}))
 const index=new Map(entries.map(e=>[e.id,e]))
 const carriers=new Map(Object.keys(B.genetics.mutations).map(name=>[name,[]]))
 const variants=new Map()
 let found=0
 for(const {id} of unlocked(s)){
   const g=genes(s,id),e=index.get(g.species)
   if(!e.owned)found++
   e.owned=true
   e.ids.push(id)
   if(g.mode!=='wild')continue
   const flags=new Set(g.mutations)
   for(const flag of flags)carriers.get(flag)?.push(id)
   // Color inheritance is independent of whether Alternate color rolled again.
   const albino=flags.has('Albino'),prismatic=flags.has('Prismatic')
   const hue=Number.isFinite(g.hue)?g.hue:0
   if(!hue&&!albino&&!prismatic)continue
   const key=[g.species,hue,albino,prismatic].join('/')
   if(!variants.has(key))variants.set(key,{species:g.species,id,count:0,hue,albino,prismatic})
   variants.get(key).count++
 }
 const breakdown=(names,field)=>names.map((name,i)=>{
   const group=entries.filter(e=>e[field]===(field==='tier'?i:name))
   return {name,total:group.length,found:group.filter(e=>e.owned).length}
 })
 const claimed=new Set(Array.isArray(s.collection?.claimed)?s.collection.claimed:[])
 const families=B.collection.families.map(f=>{
   const found=f.members.filter(id=>index.get(id)?.owned).length
   return {...f,found,claimed:claimed.has(f.id),ready:found===f.members.length&&!claimed.has(f.id)}
 })
 const mutations=Array.from(carriers,([name,ids])=>({name,ids}))
 return {entries,index,found,elements:breakdown(B.elements,'element'),rarities:breakdown(tiers,'tier'),
   families,mutations,colors:[...variants.values()]}
}

export function claimFamily(s,id){
 const f=catalog(s).families.find(f=>f.id===id)
 if(!f?.ready)return false
 const claimed=Array.isArray(s.collection?.claimed)?s.collection.claimed:[]
 s.collection={...s.collection,claimed:[...claimed,id]}
 s.coins+=f.coins
 s.food=(s.food??B.care.startFood)+f.food
 return true
}
