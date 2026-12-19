import test from 'node:test'
import assert from 'node:assert/strict'
import {BALANCE as B, newSave, unlocked, startPair, startWild, hatch, genes, rename, act, claim, createBattle} from '../docs/game.mjs'
import {tiers,traits} from '../docs/traits.mjs'
import {catalog,claimFamily,newSpecies} from '../docs/codex.mjs'

const reload=s=>JSON.parse(JSON.stringify(s))
const hour=3600000
const family=(s,id)=>catalog(s).families.find(f=>f.id===id)

function checkCounts(s){
 const book=catalog(s)
 const ids=unlocked(s).map(d=>d.id)
 const known=new Set(ids.map(id=>genes(s,id).species))
 assert.equal(book.found,known.size)
 assert.equal(book.entries.length,B.dragons.length)
 for(const d of B.dragons){
   const entry=book.entries.find(e=>e.id===d.id)
   assert.equal(entry.owned,known.has(d.id))
   assert.equal(entry.tier,traits[d.id][0])
   assert.equal(entry.element,d.element)
   assert.deepEqual(new Set(entry.ids),new Set(ids.filter(id=>genes(s,id).species===d.id)))
 }
 for(const [groups,names,match] of [
   [book.elements,B.elements,d=>d.element],
   [book.rarities,tiers,d=>tiers[traits[d.id][0]]]
 ]){
   assert.deepEqual(new Set(groups.map(g=>g.name)),new Set(names))
   for(const group of groups){
     const species=B.dragons.filter(d=>match(d)===group.name)
     assert.equal(group.total,species.length)
     assert.equal(group.found,species.filter(d=>known.has(d.id)).length)
   }
 }
}

test('Legacy saves derive species progress and family eligibility without rewriting the roster',()=>{
 const s=newSave()
 delete s.collection
 assert.equal(catalog(s).found,3)
 assert.equal(family(s,'first').ready,false)
 checkCounts(s)
 const old=unlocked(s)
 s.clears[0]={score:100,medals:2}
 assert.deepEqual(newSpecies(s,old).map(d=>d.id),['kite'])
 assert.deepEqual(newSpecies(s,unlocked(s)),[])
 s.hatched=['sunroot']
 s.looks={ember:1}
 assert.ok(rename(s,'ember','Brook'))
 const before=reload(s)
 checkCounts(s)
 assert.equal(catalog(s).found,5)
 assert.equal(catalog(s).colors.length,0)
 for(const id of ['first','roots']){
   assert.equal(family(s,id).ready,true)
   assert.equal(family(s,id).claimed,false)
 }
 assert.deepEqual(s,before)
})

test('A real first campaign win reveals Kite once, even after a save and replay',()=>{
 let s=newSave()
 for(let run=0;run<2;run++){
   const previous=unlocked(s)
   const b=createBattle(B.stages[0],s.team,s.levels)
   b.tactical=true
   while(b.status==='active')assert.ok(act(b,{type:'attack'}))
   assert.equal(b.status,'won')
   assert.ok(claim(s,0,b))
   s=reload(s)
   assert.deepEqual(newSpecies(s,previous).map(d=>d.id),run?[]:['kite'])
 }
})

test('Selective and Wild discoveries wait for hatch, preserve both timers and ignore duplicate species',()=>{
 const s=newSave(),initial=unlocked(s)
 assert.ok(startPair(s,'sunroot',0))
 assert.ok(startWild(s,['ember','brook'],hour/2,()=>0))
 const wild=s.egg
 assert.equal(genes(s,wild).mutations.length,Object.keys(B.genetics.mutations).length)
 assert.equal(hatch(s,'sunroot',hour-1),false)
 assert.equal(family(s,'roots').ready,false)
 assert.deepEqual(newSpecies(s,initial),[])
 assert.equal(catalog(s).colors.length,0)
 assert.ok(catalog(s).mutations.every(m=>m.ids.length===0))
 assert.ok(hatch(s,'sunroot',hour))
 assert.deepEqual(newSpecies(s,initial).map(d=>d.id),['sunroot'])
 assert.equal(family(s,'roots').ready,true)
 const previous=unlocked(s)
 assert.equal(hatch(s,wild,1.5*hour-1),false)
 assert.ok(hatch(s,wild,1.5*hour))
 assert.deepEqual(newSpecies(s,previous),[])
 const book=catalog(reload(s))
 assert.equal(book.found,4)
 assert.deepEqual(new Set(book.mutations.map(m=>m.name)),new Set(Object.keys(B.genetics.mutations)))
 for(const m of book.mutations)assert.deepEqual(m.ids,[wild])
 assert.equal(book.colors.length,1)
 assert.equal(book.colors[0].id,wild)
 checkCounts(s)
})

test('Family claims are validated, credited once and restored alongside a running Wild job',()=>{
 let s=newSave()
 const initial=reload(s)
 for(const id of ['first','roots','unknown','constructor','__proto__',null]){
   assert.equal(claimFamily(s,id),false)
   assert.deepEqual(s,initial)
 }
 s.clears[0]={medals:1,score:7}
 assert.ok(startWild(s,['ember','brook'],1234,()=>.2))
 const expected=reload(s)
 for(const id of [['first'],{},'First','first ']){
   assert.equal(claimFamily(s,id),false)
   assert.deepEqual(s,expected)
 }
 expected.coins+=30
 expected.food+=12
 expected.collection={claimed:['first']}
 assert.equal(claimFamily(s,'first'),true)
 assert.deepEqual(s,expected)
 assert.equal(claimFamily(s,'first'),false)
 s=reload(s)
 assert.equal(family(s,'first').claimed,true)
 assert.equal(family(s,'first').ready,false)
 assert.equal(claimFamily(s,'first'),false)
 assert.deepEqual(s,expected)
 assert.ok(hatch(s,s.egg,1234+hour))
})

test('Every family can be completed with campaign and guaranteed recipes alone',()=>{
 const s=newSave()
 for(let i=0;i<B.stages.length;i++)s.clears[i]={medals:1,score:9}
 let now=0
 for(const d of B.dragons.filter(d=>d.recipe)){
   assert.ok(startPair(s,d.id,now),d.name)
   assert.ok(hatch(s,d.id,now+=hour))
 }
 checkCounts(s)
 const {families,found}=catalog(s)
 assert.equal(found,B.dragons.length)
 assert.deepEqual(new Set(families.flatMap(f=>f.members)),new Set(B.dragons.map(d=>d.id)))
 const coins=s.coins,food=s.food
 for(const f of families){
   assert.equal(new Set(f.members).size,f.members.length)
   assert.equal(f.found,f.members.length)
   assert.equal(f.ready,true)
   assert.ok(claimFamily(s,f.id))
 }
 assert.equal(s.coins,coins+families.reduce((total,f)=>total+f.coins,0))
 assert.equal(s.food,food+families.reduce((total,f)=>total+f.food,0))
 assert.ok(catalog(reload(s)).families.every(f=>f.claimed&&!f.ready))
})

test('Color variants distinguish species, signed inherited hue, Albino and Prismatic independently of rarity',()=>{
 const s=newSave()
 s.genes={}
 const add=(species,hue,mutations=[],tier=4)=>{
   const key=species+'~'+(s.hatched.length+1)
   s.hatched.push(key)
   s.genes[key]={species,hue,mutations,tier,parents:['ember','brook']}
 }
 add('ember',90,['Alternate color'])
 add('ember',90,[],0)
 add('brook',90)
 add('ember',-90)
 add('ember',90,['Prismatic'])
 add('ember',0,['Prismatic'])
 add('ember',0,['Albino'])
 add('ember',0,['Special horns'])
 const {colors,rarities}=catalog(s)
 assert.equal(colors.length,6)
 assert.equal(rarities.find(r=>r.name==='Legendary').found,0)
 for(const color of colors){
   const g=genes(s,color.id)
   assert.equal(color.species,g.species)
   assert.equal(color.hue,g.hue)
   assert.equal(color.albino,g.mutations.includes('Albino'))
   assert.equal(color.prismatic,g.mutations.includes('Prismatic'))
   assert.equal(color.count,g.species==='ember'&&g.hue===90&&!color.prismatic?2:1)
 }
 checkCounts(s)
})

test('One thousand Wild dragons and one pending egg count as three species without inflating the save',()=>{
 const s=newSave()
 s.genes={}
 for(let i=1;i<=1001;i++){
   const id='ember~'+i
   s.genes[id]={species:'ember',tier:4,mutations:['Rare markings'],hue:45+(i%100),parents:['ember','brook']}
   if(i<=1000)s.hatched.push(id)
   else s.egg=id
 }
 const payload=JSON.stringify(s)
 const book=catalog(s)
 assert.equal(book.found,3)
 assert.equal(book.entries.find(d=>d.id==='ember').ids.length,1001)
 assert.equal(book.mutations.find(m=>m.name==='Rare markings').ids.length,1000)
 assert.equal(book.colors.length,100)
 assert.ok(book.colors.every(c=>c.count===10&&c.id!==s.egg))
 assert.equal(JSON.stringify(s),payload)
})
