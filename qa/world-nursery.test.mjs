import test from 'node:test'
import assert from 'node:assert/strict'
import {book,ids} from '../docs/species.mjs'
import {newSave,migrateGrowth} from '../docs/game.mjs'
import {record,readStarfall} from '../docs/starfall.mjs'
import {countPages} from '../docs/field-guide.mjs'
import {newNest,hatch,restore} from '../docs/lab/bloodline/nest.mjs'
import {readNursery,nurseryEvent,nextPair,pairPreview,careSteps,careClue,growth,lessonPath} from '../docs/nursery.mjs'

const copy=x=>JSON.parse(JSON.stringify(x))
const fresh=()=>readNursery(null)
const event=(action,fields)=>({event:'brood',value:{action,...fields}})
const act=(n,action,fields)=>nurseryEvent(n,event(action,fields))
const pair=(n,a,b)=>act(n,'pair',{a,b})
const goal=(n,species)=>act(n,'goal',{species})
const feature=(n,species)=>act(n,'feature',{species})
const release=(n,species)=>act(n,'release',{species})
const born=(n,species)=>act(n,'hatch',{species})
const options=['warm','mist','sing','shine']
const epoch=Date.UTC(2026,11,20),day=86400000
const wait=(n,pair,ms)=>Math.max(...pair.parents.map(id=>growth(n.roster[id-1],ms).remaining))

// Exercise the public event contract across an actual save/load boundary.
function commit(n,action,fields,ms=epoch){
  const before=copy(n),message=event(action,fields)
  const next=nurseryEvent(n,message,ms)
  assert.deepEqual(n,before,'The previous save was mutated')
  assert.notDeepEqual(next,before,'Action failed: '+action)
  const restored=readNursery(copy(next))
  assert.deepEqual(restored,next)
  assert.deepEqual(nurseryEvent(restored,message,ms),restored,'Duplicate '+action)
  return restored
}

function complete(n,ms=epoch){
  const {species,parents:[a,b]}=nextPair(n,ms)
  const preview={species,fresh:true,reason:book[species].hint}
  assert.deepEqual(pairPreview(n,a,b),preview)
  assert.deepEqual(pairPreview(n,b,a),preview)
  const parents=[a,b].sort((x,y)=>x-y)
  const before=n.roster
  n=commit(n,'pair',{b:a,a:b},ms)
  for(const [stage,step] of careSteps(species).entries()){
    assert.deepEqual(n.egg,{species,parents,stage})
    assert.deepEqual(n.roster,before)
    assert.deepEqual(born(n,species),n)
    n=commit(n,'tend',{stage,step,species},ms)
  }
  assert.equal(n.egg.stage,3)
  assert.deepEqual(n.roster,before)
  n=commit(n,'hatch',{species},ms)
  assert.equal(n.egg,null)
  assert.equal(n.featured,species)
  assert.deepEqual(n.roster.slice(0,-1),before)
  const generation=1+Math.max(before[a-1].generation,before[b-1].generation)
  assert.deepEqual(n.roster.at(-1),{species,id:before.length+1,parents,generation,born:ms,lessons:0})
  assert.deepEqual(pairPreview(n,a,b),{...preview,fresh:false})
  assert.deepEqual(pair(n,a,b),n,'One birth per recipe')
  return n
}

test('Five founders lead to 46 unique hatches with all progress restored at every step',()=>{
  let n=fresh()
  assert.deepEqual(n,{roster:newNest().roster,egg:null,goal:null,featured:null})
  assert.deepEqual(nextPair(n),{parents:[1,3],species:'ashdrift',goal:'ashdrift'})
  assert.deepEqual(careSteps('ashdrift'),['warm','shine','sing'])
  let ms=epoch
  const durations=[0,7200000,day,3*day,5*day,7*day,10*day,14*day,18*day,21*day]
  for(let i=0;i<46;i++){
    const next=nextPair(n,ms)
    const delay=wait(n,next,ms)
    if(delay){
      const [a,b]=next.parents
      assert.deepEqual(nurseryEvent(n,event('pair',{a,b}),ms+delay-1),n)
      ms+=delay
    }
    n=complete(n,ms)
    const d=n.roster.at(-1)
    const duration=d.species==='ashdrift'?120000:durations[d.generation]
    assert.deepEqual(growth(d,ms),{age:0,progress:0,lesson:true,remaining:duration,duration})
    assert.equal(growth(d,ms+duration/3-1).age,0)
    assert.equal(growth(d,ms+duration/3).age,1)
    assert.equal(growth(d,ms+duration-1).age,1)
    assert.equal(growth(d,ms+duration).age,2)
    assert.equal(growth(d,ms+duration+day).remaining,0)
  }
  assert.ok(ms>epoch+21*day)
  assert.equal(n.roster.length,51)
  assert.deepEqual(new Set(n.roster.map(d=>d.species)),new Set(ids))
  assert.equal(nextPair(n),null)
  assert.deepEqual(n.roster.filter(d=>d.species==='ember').map(d=>d.id),[1,2])
  assert.deepEqual(n.roster.find(d=>d.species==='cinderwing').parents,[1,2])
  assert.deepEqual(pair(n,2,3),n,'Changing the Embertail cannot duplicate Ashdrift')
})

test('Every egg has three different repeatable care actions with a readable clue',()=>{
  const orders=new Set()
  for(const id of ids.filter(id=>book[id].parents.length)){
    const steps=careSteps(id)
    assert.equal(steps.length,3)
    assert.equal(new Set(steps).size,3)
    orders.add(steps.join('/'))
    for(const [stage,step] of steps.entries()){
      assert.ok(options.includes(step))
      const clue=careClue(id,stage)
      assert.ok(clue.length>6&&clue.length<=80)
      assert.match(clue,{warm:/cold|warm|chill/i,mist:/dry|thirst|dew/,sing:/voice|tune/,shine:/light/}[step])
    }
    assert.match(careClue(id,3),/hatch/)
    steps[0]='tampered'
    assert.notEqual(careSteps(id)[0],'tampered')
  }
  assert.ok(orders.size>=16)
  for(const bad of ['__proto__','constructor',null,['ashdrift'],'unknown']){
    assert.deepEqual(careSteps(bad),[])
    assert.equal(careClue(bad,0),'')
  }
})

test('The Solstice route survives changing the goal with an egg in progress',()=>{
  let n=goal(fresh(),'solstice')
  const first=nextPair(n)
  n=pair(n,...first.parents)
  const egg=copy(n.egg)
  n=goal(n,'umbra')
  assert.equal(nextPair(n).goal,'umbra')
  assert.deepEqual(n.egg,egg)
  n=release(n,egg.species)
  assert.equal(n.goal,'umbra')
  assert.equal(n.egg,null)
  n=goal(n,'solstice')
  let ms=epoch
  for(let i=0;i<36;i++){
    assert.equal(n.goal,'solstice')
    const next=nextPair(n,ms)
    assert.equal(next.goal,'solstice')
    ms+=wait(n,next,ms)
    n=complete(n,ms)
  }
  assert.equal(n.goal,null)
  assert.equal(n.featured,'solstice')
  assert.equal(n.roster.at(-1).generation,9)
  assert.ok(nextPair(n),'Other missing branches are still offered')
  assert.deepEqual(goal(n,'solstice'),n)
  const previous=n.roster[5].species
  assert.equal(feature(n,previous).featured,previous)
  assert.equal(feature(n,null).featured,null)
  assert.equal(goal(goal(n,'eclipse'),null).goal,null)
})

test('Only the active egg can be tended or returned, in the correct order and once per stage',()=>{
  const n=fresh()
  for(const bad of [null,undefined,{},[],true,0,-1,1,2.5,6,'3',Infinity,[3]]){
    assert.equal(pairPreview(n,1,bad),null)
    assert.deepEqual(pair(n,1,bad),n)
  }
  assert.equal(pairPreview(n,4,5),null,'No recipe for this pair')
  assert.deepEqual(act(n,'pair',{a:1,b:3,species:'solstice'}),n)
  assert.deepEqual(feature(n,'ember'),n)
  assert.deepEqual(feature(n,'ashdrift'),n)
  assert.deepEqual(goal(n,'ember'),n)
  for(const d of [null,{},'pair',{event:'pair',a:1,b:3},{event:'brood',value:null},
    event('grant',{roster:['solstice']}),event('hatch',{species:'ashdrift',stage:3})]){
    assert.deepEqual(nurseryEvent(n,d),n)
  }
  const species='ashdrift'
  let state=pair(n,1,3)
  for(let stage=0;stage<=3;stage++){
    assert.deepEqual(pair(state,1,2),state)
    assert.deepEqual(pair(state,2,3),state)
    assert.deepEqual(release(state,'other'),state)
    assert.deepEqual(born(state,'other'),state)
    assert.deepEqual(release(state,species),n)
    const step=careSteps(species)[stage]
    for(const wrong of [...options,undefined,'unlock',{},[step]].filter(k=>k!==step||stage===3)){
      assert.deepEqual(act(state,'tend',{stage,step:wrong,species}),state)
    }
    for(const bad of [stage-1,stage+1,String(stage),null]){
      assert.deepEqual(act(state,'tend',{stage:bad,step,species}),state)
    }
    assert.deepEqual(act(state,'tend',{stage,step,species:'solstice'}),state)
    if(stage<3)state=act(state,'tend',{stage,step,species})
  }
  assert.equal(born(state,species).roster.length,6)
})

test('A damaged roster keeps only verified births and reconstructs generation and appearance',()=>{
  const empty=fresh()
  for(const raw of [null,{},'broken',[],{roster:{}},{roster:[42]},{featured:'ember',goal:'fern'},
    {egg:{species:'ashdrift',parents:[1,3],stage:3}},{roster:[],goal:'__proto__',featured:'constructor'}]){
    assert.deepEqual(readNursery(raw),empty)
  }
  const one=complete(empty),two=complete(one)
  const forged=copy(two)
  Object.assign(forged.roster[5],{tier:5,attack:99,generation:44,colour:'gold'})
  assert.deepEqual(readNursery(forged),two)
  const base={...one,featured:null}
  for(const bad of [{id:8},{species:'solstice'},{parents:[1,1]},{parents:[1,7]},{parents:[6,8]},
    {parents:[1,'2']},{parents:[1,3],species:'ashdrift'},{parents:['__proto__',1]}]){
    const raw=copy(two)
    Object.assign(raw.roster[6],bad)
    raw.roster.push({id:8,species:'duskfire',parents:[1,7]})
    assert.deepEqual(readNursery(raw),base)
  }
  const start=pair(empty,1,3)
  for(const bad of [{parents:[1,1]},{parents:[1,6]},{parents:[1,2]},{parents:'13'},
    {stage:'3'},{stage:-1},{stage:1.5},{stage:4},{species:'ember'},{species:'solstice'}]){
    assert.deepEqual(readNursery({...start,egg:{...start.egg,...bad}}),empty)
  }
  assert.deepEqual(readNursery({...one,egg:start.egg}),one)
  const damaged=copy(start)
  damaged.roster[1].species='solstice'
  assert.deepEqual(readNursery(damaged),empty)
})

test('Cay hatch limits never change the independent lab sibling rules or the lab roster',()=>{
  const lab=hatch(hatch(newNest(),1,3),2,3)
  const saved=JSON.stringify(lab)
  assert.equal(lab.roster.length,7)
  assert.equal(fresh().roster.length,5)
  const n=complete(fresh())
  assert.deepEqual(pair(n,2,3),n)
  assert.deepEqual(restore(saved),lab)
  assert.equal(hatch(lab,1,3).roster.length,8)
})

test('A chosen goal can point to young parents while automatic suggestions prefer adults',()=>{
  const base=complete(complete(fresh()))
  assert.equal(nextPair(base,epoch).species,'sunburst')
  const n=goal(base,'duskfire')
  assert.deepEqual(nextPair(n,epoch),{goal:'duskfire',species:'duskfire',parents:[1,7]})
  assert.ok(pairPreview(n,1,7).fresh)
  const pairMessage=event('pair',{a:1,b:7})
  assert.deepEqual(nurseryEvent(n,pairMessage,epoch+7200000-1),n)
  const egg=commit(n,'pair',pairMessage.value,epoch+7200000)
  // A valid egg survives a device clock correction. The earlier verified
  // descendants also survive even if their parents now look young.
  const restored=readNursery(copy(egg))
  assert.equal(growth(restored.roster[6],epoch-day).age,0)
  assert.equal(restored.egg.species,'duskfire')
  const family=complete(n,epoch+7200000)
  const replayed=readNursery(copy(family))
  assert.deepEqual(replayed,family)
  assert.equal(growth(replayed.roster[6],epoch-day).remaining,7200000)
  assert.equal(replayed.roster.at(-1).species,'duskfire')
  let auto=base
  for(let i=0;i<10&&!wait(auto,nextPair(auto,epoch),epoch);i++)auto=complete(auto)
  assert.equal(nextPair(auto,epoch).species,'duskfire')
  assert.equal(wait(auto,nextPair(auto,epoch),epoch),7200000)
})

test('Flight lessons have distinct adjacent cues, reject forged paths and credit each stage once',()=>{
  for(const species of ids)for(const age of [0,1]){
    const path=lessonPath(species,age)
    assert.equal(path.length,age?5:3)
    assert.ok(path.every((key,i)=>['day','rain','night','dusk'].includes(key)&&key!==path[i-1]))
    assert.deepEqual(lessonPath(species,age),path)
  }
  const n=complete(fresh()),species='ashdrift'
  const baby={species,age:0,path:lessonPath(species,0)}
  const young={species,age:1,path:lessonPath(species,1)}
  assert.equal(growth(n.roster[0],epoch).age,2)
  assert.equal(growth(n.roster[0],epoch).lesson,false)
  for(const invalid of [young,{...baby,age:'0'},{...baby,species:'ember'},
    {...baby,species:'solstice'},{...baby,path:[]},{...baby,path:new Array(3)},
    {...baby,path:[...baby.path,'rain']},{...baby,path:[...baby.path].reverse()},
    {...baby,path:baby.path.join(',')},{...baby,path:null}]){
    assert.deepEqual(nurseryEvent(n,event('lesson',invalid),epoch),n)
  }
  const first=commit(n,'lesson',baby)
  assert.equal(first.roster.at(-1).lessons,1)
  assert.deepEqual(growth(first.roster.at(-1),epoch),
    {age:1,progress:1/3,remaining:80000,duration:120000,lesson:true})
  const both=commit(first,'lesson',young)
  const d=both.roster.at(-1)
  assert.equal(d.lessons,3)
  assert.deepEqual(growth(d,epoch),{age:1,progress:.5,remaining:60000,duration:120000,lesson:false})
  assert.equal(growth(d,epoch+59999).age,1)
  assert.equal(growth(d,epoch+60000).age,2)
  assert.deepEqual(nurseryEvent(both,event('lesson',baby),epoch-1000),both)
  assert.deepEqual(nurseryEvent(n,event('lesson',young),epoch+120000),n)
  const late=commit(n,'lesson',young,epoch+40000)
  assert.equal(late.roster.at(-1).lessons,2)
  assert.equal(growth(late.roster.at(-1),epoch+40000).remaining,60000)
  assert.deepEqual(nurseryEvent(late,event('lesson',baby),epoch-1000),late)
  const earlyPair=event('pair',{a:1,b:6})
  assert.deepEqual(nurseryEvent(both,earlyPair,epoch+59999),both)
  assert.equal(nurseryEvent(both,earlyPair,epoch+60000).egg.species,'cinder')
})

test('Only trusted event time sets a birth date. Growth metadata survives reload without leaking into the lab',()=>{
  let n=pair(fresh(),1,3)
  const species='ashdrift'
  for(const [stage,step] of careSteps(species).entries())n=commit(n,'tend',{species,step,stage})
  n=commit(n,'hatch',{species,born:0,lessons:3,generation:9,age:2})
  assert.equal(n.roster.at(-1).born,epoch)
  assert.equal(n.roster.at(-1).lessons,0)
  for(const lessons of [true,-1,'3',1.5,4,NaN,[],[1]]){
    const raw=copy(n)
    raw.roster.at(-1).lessons=lessons
    assert.deepEqual(readNursery(raw),n)
  }
  const legacy=restore({version:2,roster:n.roster})
  assert.ok(!('born' in legacy.roster.at(-1)))
  assert.equal(growth(readNursery(legacy).roster.at(-1),epoch).age,2)
  assert.equal(growth(n.roster.at(-1),epoch-day).remaining,120000)
})

test('All 46 hatchlings can learn twice on a real island save without granting wild or campaign rewards',()=>{
  const campaign=newSave()
  campaign.egg='sunroot'
  campaign.pairedAt=epoch
  campaign.skyLeague={records:{'t-fern':{bits:1,best:7,actors:4}}}
  const prior=readStarfall({book:{ember:2,voltclaw:2},traces:{sunburst:2},cover:'sunburst',
    sky:'night',lodge:'east',fave:'voltclaw',seek:'solstice',charts:{since:1,lights:{0:3},active:0}})
  let save={...copy(campaign),starfall:copy(prior)},ms=epoch
  function send(action,fields){
    const message={...event(action,fields),id:'ember',book:{},sky:'day',coins:0,at:0}
    save.starfall=record(save.starfall,message,ms)
    save=migrateGrowth(copy(save))
    const {nursery,...rest}=readStarfall(save.starfall)
    assert.deepEqual(rest,prior)
    assert.ok(nursery)
    return nursery
  }
  let n=send('goal',{species:'solstice'})
  for(let i=0;i<46;i++){
    const next=nextPair(n,ms)
    const {species,parents:[a,b]}=next
    ms+=wait(n,next,ms)
    n=send('pair',{a,b})
    for(const [stage,step] of careSteps(species).entries())n=send('tend',{stage,step,species})
    n=send('hatch',{species})
    for(const age of [0,1])n=send('lesson',{species,age,path:lessonPath(species,age)})
    const student=n.roster.at(-1)
    assert.equal(student.species,species)
    assert.equal(student.lessons,3)
    assert.equal(growth(student,ms).progress,.5)
  }
  assert.equal(n.roster.length,51)
  assert.equal(countPages(save.starfall),3)
  const {starfall,...after}=save
  assert.deepEqual(after,campaign)
  assert.deepEqual(readStarfall(starfall).nursery,n)
})
