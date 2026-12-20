import test from 'node:test'
import assert from 'node:assert/strict'
import {newSave,migrateGrowth,unlocked} from '../docs/game.mjs'
import {book,ids} from '../docs/lab/bloodline/book.mjs'
import {newNest,hatch,restore} from '../docs/lab/bloodline/nest.mjs'
import {trails} from '../docs/trails.mjs'
import {countPages,discovered,available,visitor,route,lead} from '../docs/field-guide.mjs'
import {residents,notes,record,readStarfall,visitCay} from '../docs/starfall.mjs'

const copy=x=>JSON.parse(JSON.stringify(x))
const reload=x=>readStarfall(copy(x))
const seek=(log,value)=>record(log,{event:'seek',value})
const cover=(log,value)=>record(log,{event:'cover',value})
const weather=['day','dusk','night','rain']
const actions=['play','fly']
const guests=ids.filter(id=>!residents.includes(id))
const sighting=([id,event,sky])=>({id,event,sky})
const memory=id=>({id,event:notes[id][1],sky:notes[id][2]})
const snack=id=>({id,event:'feed',value:notes[id][0]})
const legacy=()=>({book:Object.fromEntries(residents.map(id=>[id,2])),lodge:'west',fave:'brook',sky:'auto'})

// Compute required pages from the authored parents, independent of route and lead.
// Residents can always be met directly, even if the lab assigns them parents.
function prerequisites(goal,found=new Set()){
  if(found.has(goal))return found
  if(!residents.includes(goal))for(const id of book[goal].parents)prerequisites(id,found)
  return found.add(goal)
}

function advance(log){
  const l=lead(log)
  assert.ok(l,'A tracked, unfinished goal needs an actionable clue')
  assert.ok(available(log,l.id))
  assert.equal(discovered(log,l.id),false)
  if(residents.includes(l.id)){
    assert.equal(l.host,l.id)
    return record(record(log,snack(l.id)),memory(l.id))
  }
  const step=log.traces[l.id]||0
  assert.equal(l.step,step)
  assert.equal(l.steps,trails[l.id].length)
  assert.deepEqual([l.host,l.action,l.sky,l.clue],trails[l.id][step])
  return record(log,{id:l.host,event:l.action,sky:l.sky})
}

test('The 11 memories and 77 clues cover each resident, action and weather combination once',()=>{
  assert.equal(ids.length,50)
  assert.equal(guests.length,39)
  assert.deepEqual(Object.keys(trails).sort(),[...guests].sort())
  const pool=new Set(),clues=new Set()
  for(const id of residents)for(const action of actions)for(const sky of weather)pool.add([id,action,sky].join('/'))
  assert.equal(pool.size,88)
  for(const id of residents)assert.ok(pool.delete([id,...notes[id].slice(1,3)].join('/')))
  for(const id of guests){
    assert.ok(visitor(id))
    assert.equal(trails[id].length,[1,1,2,3,3][book[id].tier],id)
    for(const [host,action,sky,clue] of trails[id]){
      const combo=[host,action,sky].join('/')
      assert.ok(pool.delete(combo),id+' duplicate or invalid '+combo)
      assert.ok(clue.includes(book[host].name)&&!clue.includes(book[id].name),clue)
      assert.ok(clue.length<=84,clue)
      clues.add(clue)
    }
  }
  assert.equal(clues.size,77)
  assert.equal(pool.size,0)
})

test('Every page is reachable as the first goal, restoring after every observation',()=>{
  for(const goal of ids){
    let log=seek(readStarfall(null),goal)
    const required=prerequisites(goal)
    assert.deepEqual(route(log,goal),[...required],goal)
    for(const id of required){
      const before=countPages(log),n=trails[id]?.length||1
      for(let i=0;i<n;i++){
        assert.equal(log.seek,goal)
        assert.equal(lead(log).id,id)
        const next=advance(log)
        assert.equal(countPages(next),before+Number(i===n-1))
        assert.equal(discovered(next,id),i===n-1)
        assert.deepEqual(reload(next),next)
        log=reload(next)
      }
    }
    assert.equal(log.seek,null)
    assert.equal(lead(log),null)
    assert.deepEqual(route(log,goal),[])
    assert.deepEqual(new Set(ids.filter(id=>discovered(log,id))),required)
    assert.deepEqual(seek(log,goal),log)
  }
})

test('All 77 steps reject wrong hosts, actions, weather, stale events and untracked observations',()=>{
  let log=readStarfall(legacy())
  const waiting=new Set(guests)
  while(waiting.size){
    const id=[...waiting].find(key=>book[key].parents.every(p=>discovered(log,p)))
    assert.ok(id,'A missing parent or cycle has blocked the remaining pages')
    waiting.delete(id)
    log=seek(log,id)
    for(const step of trails[id]){
      const d=sighting(step),previous=copy(log)
      for(const host of residents.filter(k=>k!==d.id))assert.deepEqual(record(log,{...d,id:host}),previous)
      for(const event of actions.filter(k=>k!==d.event))assert.deepEqual(record(log,{...d,event}),previous)
      for(const sky of [...weather.filter(k=>k!==d.sky),'auto',undefined])assert.deepEqual(record(log,{...d,sky}),previous)
      const fixed=record(log,{event:'sky',value:weather.find(k=>k!==d.sky)})
      assert.deepEqual(record(fixed,d),fixed,'The reported sky conflicts with the chosen sky')
      const paused=seek(log,null)
      assert.deepEqual(record(paused,d),paused)
      const exact=record(log,{event:'sky',value:d.sky})
      const next=record(exact,d)
      assert.equal(next.traces[id],(log.traces[id]||0)+1)
      assert.deepEqual(record(next,d),next,'Duplicate event')
      assert.deepEqual(log,previous)
      log=record(next,{event:'sky',value:'auto'})
    }
    assert.equal(log.seek,null)
    assert.ok(discovered(log,id))
  }
  assert.equal(countPages(reload(log)),50)
  const {book:memories,lodge,fave,sky}=log
  assert.deepEqual({book:memories,lodge,fave,sky},legacy())
})

test('A deep trail resumes midway after following and pausing a different trail',()=>{
  let log=seek(readStarfall(null),'solstice')
  assert.equal(route(log,'solstice').length,38)
  for(let i=0;i<88&&log.traces.lace!==1;i++)log=advance(log)
  assert.equal(log.traces.lace,1)
  const pending=lead(log)
  assert.equal(pending.id,'lace')
  const interrupted=reload(seek(log,'sunburst'))
  assert.deepEqual(record(interrupted,sighting(trails.lace[1])),interrupted)
  log=interrupted
  for(let i=0;i<5&&log.traces.sunburst!==1;i++)log=advance(log)
  assert.equal(log.traces.sunburst,1)
  log=reload(seek(log,null))
  assert.equal(lead(log),null)
  log=reload(seek(log,'solstice'))
  assert.deepEqual(lead(log),pending)
  for(let i=0;i<88&&log.seek;i++)log=reload(advance(log))
  assert.ok(discovered(log,'solstice'))
  assert.equal(log.traces.sunburst,1)
  log=advance(seek(log,'sunburst'))
  assert.ok(discovered(log,'sunburst'))
  assert.ok(discovered(log,'solstice'))
})

test('Old memories unlock covers immediately, but friends and incomplete trails do not',()=>{
  const old={book:{ember:2,voltclaw:1},lodge:'east',sky:'auto',fave:'voltclaw'}
  let log=readStarfall(old)
  assert.equal(countPages(log),1)
  assert.deepEqual(cover(log,'voltclaw'),log)
  log=seek(cover(log,'ember'),'sunburst')
  assert.equal(lead(log).id,'voltclaw')
  assert.deepEqual(record(log,sighting(trails.sunburst[0])),log)
  log=record(log,memory('voltclaw'))
  assert.deepEqual(log.traces,{})
  assert.equal(log.cover,'ember')
  log=advance(log)
  assert.deepEqual(cover(log,'sunburst'),log)
  log=reload(cover(advance(log),'sunburst'))
  assert.equal(log.cover,'sunburst')
  assert.equal(log.fave,old.fave)
  assert.equal(log.lodge,old.lodge)
  assert.deepEqual(record(log,{event:'fave',id:'sunburst'}),log)
  assert.equal(cover(log,null).cover,null)
  assert.equal(countPages(log),3)
})

test('Malformed saves and messages cannot inject guest pages, crests, cover art or rewards',()=>{
  const raw={book:{ember:2,voltclaw:2,solstice:2},traces:{sunburst:1,solstice:3,brine:1,ember:1},
    seek:'solstice',cover:'solstice',crests:['ember'],found:50,coins:1000}
  const clean=readStarfall(raw)
  assert.deepEqual(clean.traces,{sunburst:1})
  assert.equal(countPages(clean),2)
  assert.equal(clean.cover,null)
  assert.equal(clean.seek,'solstice')
  assert.ok(!('crests' in clean)&&!('coins' in clean)&&!('found' in clean))
  for(const n of [-1,0,1.5,3,NaN,Infinity,true,null,'2',[2],{steps:2}]){
    const log=readStarfall({...legacy(),traces:{sunburst:n},cover:'sunburst'})
    assert.deepEqual(log.traces,{})
    assert.equal(log.cover,null)
  }
  for(const id of [false,1,['ember'],{},'constructor','__proto__','unknown']){
    assert.deepEqual(cover(clean,id),clean)
    assert.deepEqual(seek(clean,id),clean)
    assert.deepEqual(route(clean,id),[])
    assert.equal(discovered(clean,id),false)
    assert.equal(available(clean,id),false)
  }
  for(const event of ['complete','unlock','reward','crest','grant','observe']){
    assert.deepEqual(record(clean,{event,id:'solstice',value:3,traces:{solstice:3},cover:'solstice'}),clean)
  }
  // Removing a founding page invalidates dependent traces, even across multiple generations.
  const all=Object.fromEntries(guests.map(id=>[id,trails[id].length]))
  const damaged=readStarfall({...legacy(),book:{...legacy().book,brook:1},traces:all,cover:'solstice'})
  assert.equal(damaged.cover,null)
  for(const id of guests)assert.equal(discovered(damaged,id),!prerequisites(id).has('brook'),id)
  assert.deepEqual(reload(damaged),damaged)
})

test('An actual Cay visit can finish all 50 pages without importing lab births or altering campaign and league saves',t=>{
  const origin='https://starfall.invalid'
  const nest=hatch(newNest(),1,3),labKey='windfarers-bloodline-v2',lab=JSON.stringify(nest)
  const storage=new Map([[labKey,lab]])
  const owner=migrateGrowth({...newSave(),coins:900,food:7,egg:'sunroot',pairedAt:123456,
    hatched:['puff'],collection:{claimed:['fire']},skyLeague:{records:{'t-fern':{bits:1,best:7,actors:4}}}})
  const initial=copy(owner),priorRoster=unlocked(owner).map(d=>d.id)
  let receive,start,close,saves=0
  const child={postMessage(data){start=copy(data)}}
  const frame={contentWindow:child,style:{},setAttribute(){},focus(){},remove(){}}
  const root={firstElementChild:{},querySelector:()=>({}),append(){}}
  const globals={window:{addEventListener(type,fn){if(type==='message')receive=fn},removeEventListener(){}},
    document:{createElement:()=>frame},location:{origin,hash:'#collection'},
    localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)}}
  t.after(()=>close?.())
  for(const [key,value] of Object.entries(globals)){
    const old=Object.getOwnPropertyDescriptor(globalThis,key)
    Object.defineProperty(globalThis,key,{configurable:true,value})
    t.after(()=>{if(old)Object.defineProperty(globalThis,key,old);else delete globalThis[key]})
  }
  close=visitCay(root,owner,()=>{saves++;return true},()=>true,()=>{})
  receive({origin,source:child,data:{type:'cay-ready'}})
  assert.deepEqual(start.crests,['fern'])
  assert.equal(start.collection,true)
  assert.equal(countPages(start.progress),0)
  const send=d=>receive({origin,source:child,data:{type:'cay-action',token:start.token,...d}})
  send({event:'crest',value:'umbra',crests:residents,coins:100000})
  for(const id of residents){send(snack(id));send(memory(id))}
  assert.equal(countPages(owner.starfall),11)
  for(const goal of [...guests].reverse()){
    if(discovered(owner.starfall,goal))continue
    send({event:'seek',value:goal})
    for(let i=0;i<77&&owner.starfall.seek;i++){
      const {id,step}=lead(owner.starfall)
      send(sighting(trails[id][step]))
    }
    assert.ok(discovered(owner.starfall,goal))
  }
  send({event:'cover',value:'solstice'})
  assert.ok(saves>=11*2+77)
  const {starfall,...campaign}=migrateGrowth(copy(owner))
  assert.equal(countPages(reload(starfall)),50)
  assert.equal(starfall.cover,'solstice')
  assert.deepEqual(campaign,initial)
  assert.deepEqual(unlocked(owner).map(d=>d.id),priorRoster)
  assert.equal(storage.get(labKey),lab)
  assert.deepEqual(restore(storage.get(labKey)),nest)
})
