import {test} from 'node:test'
import assert from 'node:assert/strict'
import {ids,book,rarities} from '../docs/lab/bloodline/book.mjs'
import {newNest,recipe,predict,hatch,guide,restore} from '../docs/lab/bloodline/nest.mjs'

const last=n=>n.roster.at(-1)
const owned=n=>new Set(n.roster.map(d=>d.species))
const starters=['ember','ember','brook','fern','voltclaw']
const firstSteps=['ashdrift','cinderwing','duskfire','nightveil','wraith']
const index=(n,species)=>n.roster.find(d=>d.species===species)?.id
const canonical=d=>assert.deepEqual(Object.keys(d).sort(),['generation','id','parents','species'])

function follow(nest,goal){
  const hatches=[]
  for(let step=guide(nest,goal);step;step=guide(nest,goal)){
    const {species,parents}=step
    assert.equal(step.goal,goal??ids.find(id=>!owned(nest).has(id)))
    assert.ok(hatches.length<ids.length,'guide must terminate')
    assert.notEqual(parents[0],parents[1])
    const expected={species,fresh:true,reason:book[species].hint}
    assert.deepEqual(predict(nest,...parents),expected)
    nest=hatch(nest,...parents)
    const d=last(nest)
    canonical(d)
    assert.equal(d.species,species)
    assert.deepEqual(d.parents,[...parents].sort((a,b)=>a-b))
    assert.ok(d.parents.every(id=>id<d.id))
    assert.equal(d.generation,1+Math.max(...parents.map(id=>nest.roster[id-1].generation)))
    hatches.push(d.species)
    assert.deepEqual(restore(JSON.stringify(nest)),nest)
  }
  return {nest,hatches}
}

test('Four starter species and 46 named discoveries make a closed family tree',()=>{
  const n=newNest()
  assert.equal(n.version,2)
  assert.deepEqual(n.roster.map(d=>d.species),starters)
  assert.deepEqual(n.roster.map(d=>d.id),[1,2,3,4,5])
  for(const d of n.roster){
    canonical(d)
    assert.deepEqual(d.parents,[])
    assert.equal(d.generation,0)
  }
  assert.equal(ids.length,50)
  assert.equal(new Set(ids).size,50)
  assert.deepEqual(new Set(Object.keys(book)),new Set(ids))
  assert.deepEqual(rarities.map((_,i)=>ids.filter(id=>book[id].tier===i).length),[10,11,13,9,7])
  for(const [i,id] of ids.entries()){
    const d=book[id]
    assert.equal(d.id,id)
    assert.equal(d.no,i+1)
    assert.ok(d.name.trim())
    assert.equal(d.parents.length,starters.includes(id)?0:2)
    if(d.parents.length){
      assert.ok(d.hint.trim())
      assert.equal(recipe(...d.parents),id)
      if(d.parents[0]===d.parents[1])assert.deepEqual(d.parents,['ember','ember'])
    }
  }
  const {nest,hatches}=follow(n)
  assert.deepEqual(hatches.slice(0,5),firstSteps)
  assert.equal(hatches.length,46)
  assert.equal(nest.roster.length,51)
  assert.deepEqual(owned(nest),new Set(ids))
  assert.equal(guide(nest),null)
})

test('Every entry owns its fixed rarity, elements and combat profile',()=>{
  for(const field of ['name','skill','trait','passive']){
    const values=ids.map(id=>book[id][field])
    assert.ok(values.every(value=>typeof value==='string'&&value.trim()),field)
    assert.equal(new Set(values).size,ids.length,field)
  }
  for(const id of ids){
    const d=book[id]
    assert.ok(Object.isFrozen(d)&&Object.isFrozen(d.elements)&&Object.isFrozen(d.parents))
    assert.equal(d.rarity,rarities[d.tier])
    assert.ok(d.elements.length>0&&d.role.trim()&&d.effect.trim())
    for(const value of [d.power,d.hp,d.attack])assert.ok(Number.isInteger(value)&&value>0)
  }
})

test('The fire line leads to shadow and smoke with no rarity roll or chance gate',()=>{
  const n=newNest()
  assert.equal(recipe('ember','ember'),'cinderwing')
  assert.equal(recipe('ember','cinderwing'),'duskfire')
  assert.equal(recipe('ashdrift','duskfire'),'nightveil')
  assert.equal(recipe('ashdrift','nightveil'),'wraith')
  const {nest,hatches}=follow(n,'wraith')
  assert.deepEqual(hatches,firstSteps)
  assert.deepEqual(nest.roster.slice(5).map(d=>d.parents),[[1,3],[1,2],[1,7],[6,8],[6,9]])
  assert.deepEqual(nest.roster.slice(5).map(d=>d.generation),[1,1,2,3,4])
  assert.equal(guide(nest,'wraith'),null)
  assert.equal(guide(nest,'ashdrift'),null)
  assert.equal(guide(nest).goal,'sunburst')
})

test('A selected goal hatches only required ancestors and stops on discovery for all 50 species',()=>{
  function dependencies(id,ancestors=new Set()){
    assert.ok(!ancestors.has(id),'No recipe cycle at '+id)
    if(starters.includes(id))return []
    const previous=new Set(ancestors).add(id)
    return [...book[id].parents.flatMap(p=>dependencies(p,previous)),id]
  }
  assert.deepEqual(follow(newNest(),'thicket').hatches,['sunroot','thicket'])
  for(const goal of ids){
    const required=[...new Set(dependencies(goal))]
    const {nest,hatches}=follow(newNest(),goal)
    assert.deepEqual(hatches,required,goal)
    assert.ok(owned(nest).has(goal))
    assert.equal(guide(nest,goal),null)
    assert.deepEqual(owned(follow(nest).nest),new Set(ids))
  }
})

test('A complete 36-page save keeps every birth and can reach Solstice without repeating any discovery',()=>{
  // Frozen from the original v2 guide. Rebuilding this fixture from today's
  // recipes would hide broken parent links or a change of species ID.
  const births=[
    ['ashdrift',1,3,1],['cinderwing',1,2,1],['duskfire',1,7,2],['nightveil',6,8,3],
    ['wraith',6,9,4],['sunburst',1,5,1],['tempest',5,6,2],['nightbolt',5,9,4],
    ['brine',3,5,1],['briar',4,9,4],['umbra',10,13,5],['kite',3,12,3],
    ['cinder',1,6,2],['opal',3,14,2],['sunroot',1,4,1],['thicket',4,20,2],
    ['aurora',17,19,4],['star',11,22,5],['skytide',3,17,4],['orchid',19,21,3],
    ['jade',3,25,4],['puff',3,6,2],['sprig',3,4,1],['flint',1,18,3],
    ['ribbon',1,17,4],['coral',3,19,3],['acorn',4,21,3],['candle',4,18,3],
    ['squall',17,18,4],['glacier',19,22,5],['comet',18,23,6],['eclipse',17,22,5]
  ]
  const old={version:2,roster:[
    ...starters.map((species,i)=>({id:i+1,species,parents:[],generation:0})),
    ...births.map(([species,a,b,generation],i)=>({id:i+6,species,parents:[a,b],generation}))
  ]}
  const restored=restore(JSON.stringify(old))
  assert.deepEqual(restored,old)
  assert.deepEqual(owned(restored),new Set(ids.slice(0,36)))
  assert.equal(guide(restored).species,'dew')
  assert.equal(guide(restored,'eclipse'),null)
  const {nest,hatches}=follow(restored,'solstice')
  assert.equal(hatches.length,14)
  assert.deepEqual(new Set(hatches),new Set(ids.slice(36)))
  assert.deepEqual(nest.roster.slice(0,37),old.roster)
  assert.equal(guide(nest),null)
  assert.deepEqual(restore(JSON.stringify(nest)),nest)
})

test('The last page brings together the two new branches in generation nine',()=>{
  assert.equal(ids.at(-1),'solstice')
  assert.equal(book.solstice.rarity,'Legendary')
  assert.equal(recipe('lace','amber'),'dawn')
  assert.equal(recipe('bell','hook'),'rime')
  assert.equal(recipe('dawn','rime'),'solstice')
  const {nest,hatches}=follow(newNest(),'solstice')
  assert.equal(hatches.length,36)
  assert.deepEqual(last(nest),{id:41,species:'solstice',parents:[index(nest,'dawn'),index(nest,'rime')],generation:9})
})

test('All 1275 unordered pairs are symmetric and only the 46 listed pairs produce eggs',()=>{
  let {nest}=follow(newNest())
  // Make two real siblings for every discovered species. Brook, Fern and
  // Voltclaw have just one founder, so their diagonals cannot breed.
  for(const id of ids){
    const d=nest.roster[index(nest,id)-1]
    if(d.parents.length)nest=hatch(nest,...d.parents)
  }
  const saved=JSON.stringify(nest),catalogue=JSON.stringify(book)
  const copies=species=>nest.roster.filter(d=>d.species===species)
  let combinations=0,eligible=0
  for(const [i,a] of ids.entries())for(const b of ids.slice(i)){
    const parents=[a,b].sort()
    const match=ids.filter(id=>book[id].parents.length===2&&
      [...book[id].parents].sort().every((s,j)=>s===parents[j]))
    assert.ok(match.length<=1)
    const target=match[0]??null
    assert.equal(recipe(a,b),target)
    assert.equal(recipe(b,a),target)
    const left=copies(a)[0].id,right=(a===b?copies(b).at(-1):copies(b)[0]).id
    const preview=predict(nest,left,right)
    const next=hatch(nest,left,right)
    assert.deepEqual(preview,predict(nest,right,left))
    assert.deepEqual(next,hatch(nest,right,left))
    if(target){
      eligible++
      assert.deepEqual(preview,{species:target,fresh:false,reason:book[target].hint})
      const baby=last(next)
      canonical(baby)
      assert.equal(baby.species,target)
      assert.equal(baby.id,nest.roster.length+1)
      assert.deepEqual(restore(next),next)
    }else{
      assert.equal(preview,null)
      assert.equal(next,null)
    }
    combinations++
  }
  assert.equal(combinations,1275)
  assert.equal(eligible,46)
  assert.equal(JSON.stringify(nest),saved)
  assert.equal(JSON.stringify(book),catalogue)
})

test('Siblings remain distinct individuals, never variants of the same species',()=>{
  let n=newNest()
  const parent=JSON.stringify(n)
  assert.equal(predict(n,1,2).fresh,true)
  const first=hatch(n,1,2)
  assert.equal(JSON.stringify(n),parent)
  n=first
  for(let i=0;i<100;i++){
    assert.equal(predict(n,2,1).fresh,false)
    n=hatch(n,2,1)
    const baby=last(n)
    canonical(baby)
    assert.equal(baby.id,7+i)
    assert.equal(baby.species,'cinderwing')
    assert.equal(book[baby.species],book[last(first).species])
    assert.deepEqual(baby.parents,[1,2])
  }
  const youngest=last(n)
  const child=last(hatch(n,2,youngest.id))
  assert.deepEqual(child.parents,[2,youngest.id])
  assert.equal(child.generation,2)
  assert.equal(child.species,'duskfire')
  assert.equal(guide(n,'duskfire').species,'duskfire')
})

test('Bad IDs, unlisted pairs and self-pairing cannot create individuals',()=>{
  const n=newNest()
  for(const id of [null,0,1,'2',6,1.5,Infinity,NaN,{},[],true,'__proto__']){
    assert.equal(predict(n,1,id),null)
    assert.equal(hatch(n,id,1),null)
  }
  for(const species of ['toString','constructor','__proto__',null,{},[],1,'unlisted']){
    assert.equal(recipe(species,'ember'),null)
    assert.equal(guide(n,species),null)
  }
  assert.equal(hatch(n,3,3),null)
  assert.deepEqual(n,newNest())
})

test('Version 2 restores individuals by replay and strips all variation fields',()=>{
  const {nest}=follow(newNest(),'wraith')
  for(const value of [null,undefined,'{',[],{},false,{...nest,version:1}])assert.deepEqual(restore(value),newNest())
  const tampered=structuredClone(nest)
  tampered.misses=19
  for(const d of tampered.roster){
    Object.assign(d,{generation:120,tier:4,mark:'volt',skill:'fake',stats:{hp:999},trait:'forged'})
    d.parents.reverse()
  }
  assert.deepEqual(restore(tampered),nest)
  const prefix=hatch(newNest(),1,3)
  for(const patch of [{id:1},{species:'__proto__'},{species:'wraith'},
    {parents:[1,1]},{parents:[1,7]},{parents:[1,8]},{parents:[1]}]){
    const broken=structuredClone(nest)
    Object.assign(broken.roster[6],patch)
    assert.deepEqual(restore(broken),prefix)
  }
  const forged=structuredClone(nest)
  forged.roster[0].species='wraith'
  assert.deepEqual(restore(forged),newNest())
})
