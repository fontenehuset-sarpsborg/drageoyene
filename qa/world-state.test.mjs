import test from 'node:test'
import assert from 'node:assert/strict'
import {newSave,migrateGrowth,unlocked} from '../docs/game.mjs'
import {ids as fighters} from '../docs/lab/arena/rules.mjs'
import {book} from '../docs/lab/bloodline/book.mjs'
import {visitCay,readStarfall,record,notes,residents,districts,skies,memories,restored} from '../docs/starfall.mjs'

const copy=value=>JSON.parse(JSON.stringify(value))
const reload=log=>readStarfall(copy(log))
const visit=(log,event,id,value,sky)=>record(log,{event,id,value,sky})
const foods=['berry','pear','sun']
const actions=['play','fly']
const weather=['day','night','rain','dusk']
const districtsFor=id=>Object.keys(districts).filter(k=>districts[k].members.includes(id))

test('Every reserve dragon maps to one named book entry, one habitat and a reachable memory',()=>{
  assert.equal(residents.length,11)
  assert.deepEqual([...residents].sort(),[...fighters].sort())
  assert.deepEqual(Object.values(districts).flatMap(d=>d.members).sort(),[...residents].sort())
  assert.equal(new Set(residents.map(id=>book[id].name)).size,11)
  for(const id of residents){
    assert.equal(book[id].id,id)
    assert.ok(book[id].name&&book[id].rarity)
    const [food,action,sky,hint,story]=notes[id]
    assert.ok(foods.includes(food)&&actions.includes(action)&&weather.includes(sky),id)
    assert.ok(skies.includes(sky)&&hint.trim()&&story.trim(),id)
  }
  for(const district of Object.values(districts)){
    assert.ok(district.name.trim()&&district.gift.trim()&&district.members.length)
  }
})

test('Old, partial and malformed journals retain only valid progress and settings',()=>{
  const empty=readStarfall({})
  assert.deepEqual(empty.book,{})
  assert.equal(empty.fave,null)
  assert.equal(empty.sky,'auto')
  for(const raw of [null,undefined,0,false,[],{book:null},{book:'none'},{book:[1,2]}]){
    assert.deepEqual(readStarfall(raw),empty)
  }
  const raw={
    book:{ember:1,brook:2,fern:'2',ashdrift:0,wraith:-1,nightbolt:true,nightveil:3,
      voltclaw:1.5,umbra:{tier:2},cinderwing:[1],star:2,unlisted:2},
    fave:'star',sky:'hurricane',levels:{ember:99},coins:50000
  }
  assert.ok(book.star&&!residents.includes('star'),'Exercise an existing non-resident species')
  const clean=readStarfall(raw)
  assert.deepEqual(clean.book,{ember:1,brook:2})
  assert.equal(clean.fave,null)
  assert.equal(clean.sky,'auto')
  assert.ok(!('levels' in clean)&&!('coins' in clean))
  assert.deepEqual(reload(clean),clean)
  raw.book.ember=2
  assert.equal(clean.book.ember,1)
})

test('Food, action and weather are checked separately for all eleven species',()=>{
  const empty=readStarfall({})
  for(const id of residents){
    const [food,action,sky]=notes[id]
    const wrongSky=weather.find(s=>s!==sky)
    assert.deepEqual(visit(empty,action,id,null,sky),empty,'Missing friendship for '+id)
    for(const other of foods.filter(f=>f!==food)){
      assert.deepEqual(visit(empty,'feed',id,other),empty)
    }
    const friend=reload(visit(empty,'feed',id,food))
    assert.deepEqual(friend.book,{[id]:1})
    assert.deepEqual(visit(friend,'feed',id,food),friend)
    assert.deepEqual(visit(friend,actions.find(a=>a!==action),id,null,sky),friend)
    for(const s of [undefined,'auto','storm',...weather.filter(s=>s!==sky)]){
      assert.deepEqual(visit(friend,action,id,null,s),friend)
    }
    const fixed=visit(friend,'sky',null,wrongSky)
    assert.deepEqual(visit(fixed,action,id,null,sky),fixed,'Selected sky must agree with event')
    assert.deepEqual(visit(friend,action,id,null,sky).book,{[id]:2},'Auto follows current weather')
    assert.deepEqual(friend.book,{[id]:1},'Events must not mutate the previous state')
  }
  assert.deepEqual(empty.book,{})
})

test('Invalid actions cannot add friendship, change a favourite or forge a finished book',()=>{
  const log=visit(visit(visit(null,'feed','ember','berry'),'fave','fern'),'sky',null,'day')
  for(const event of [null,undefined,{},'play',{event:'fave',id:'star'},{event:'sky',value:'blizzard'},
    {event:'feed',id:'__proto__',value:'berry'},{event:'feed',id:'star',value:'berry'},
    {event:'feed',id:'brook',value:['pear']},{event:'play',id:'Embertail',sky:'day'},
    {event:'complete',id:'ember',sky:'day',book:{ember:2},value:2},
    {event:'feed',id:'ember',value:'berry',sky:'day',level:2}]){
    assert.deepEqual(record(log,event),log)
  }
  assert.equal(reload(log).fave,'fern')
  assert.equal(visit(log,'fave',null).fave,null)
})

test('All memories and habitat gifts persist through real save migrations without changing the campaign or league',()=>{
  const island=migrateGrowth({...newSave(),growthVersion:0,playerId:'returning-keeper',
    food:203,coins:713,egg:'sunroot',pairedAt:1777777777000,hatched:['puff'],
    daily:{'2026-12-20':{score:211}},clears:{0:{medals:3,score:761}},
    skyLeague:{open:2,team:['brook','voltclaw','ember'],records:{c1m1:{bits:7,best:12,actors:11}}}
  })
  const before=copy(island),roster=unlocked(before).map(d=>d.id)
  let save=copy(island)
  const counts=Object.fromEntries(Object.keys(districts).map(k=>[k,0]))
  for(const id of residents){
    const [food,action,sky]=notes[id]
    const [kind]=districtsFor(id)
    save.starfall=visit(save.starfall,'feed',id,food)
    save=migrateGrowth(copy(save))
    assert.equal(memories(save.starfall,kind),counts[kind])
    assert.equal(restored(save.starfall,kind),false)
    save.starfall=visit(save.starfall,'sky',null,sky)
    save.starfall=visit(save.starfall,action,id,null,sky)
    save=migrateGrowth(copy(save))
    const log=readStarfall(save.starfall)
    counts[kind]++
    for(const [k,n] of Object.entries(counts)){
      assert.equal(memories(log,k),n)
      assert.equal(restored(log,k),n===districts[k].members.length)
    }
    assert.deepEqual(visit(log,action,id,null,sky),log)
    assert.deepEqual(visit(log,'feed',id,food),log)
    const {starfall,...campaign}=save
    assert.deepEqual(campaign,before)
    assert.deepEqual(unlocked(save).map(d=>d.id),roster)
  }
  const final=reload(visit(save.starfall,'fave','umbra'))
  assert.equal(final.fave,'umbra')
  assert.deepEqual(final.book,Object.fromEntries(residents.map(id=>[id,2])))
  for(const k of Object.keys(districts))assert.ok(restored(final,k))
  assert.deepEqual(readStarfall(newSave().starfall).book,{})
})

// Exercise actual host handling even for messages too early or too late to
// reproduce reliably by tapping a live iframe. No real users or remote saves.
test('Only a current Cay visit can save progress to its own island profile',t=>{
  const origin='https://island.invalid'
  const sent=[],writes=[]
  const child={postMessage(data,target){assert.equal(target,origin);sent.push(copy(data))}}
  const frame={style:{},contentWindow:child,setAttribute(){},focus(){},remove(){}}
  const root={firstElementChild:{},querySelector:()=>({}),append(){}}
  let receive,close,active=true,storage=true,left=false
  const host={
    addEventListener(type,fn){if(type==='message')receive=fn},
    removeEventListener(type,fn){if(type==='message'&&receive===fn)receive=null}
  }
  const globals={window:host,location:{origin},document:{createElement:()=>frame}}
  for(const [key,value] of Object.entries(globals)){
    const original=Object.getOwnPropertyDescriptor(globalThis,key)
    Object.defineProperty(globalThis,key,{configurable:true,value})
    t.after(()=>{
      if(original)Object.defineProperty(globalThis,key,original)
      else delete globalThis[key]
    })
  }
  const island={...newSave(),muted:true,starfall:{book:{ember:1}},
    skyLeague:{records:{'t-fern':{bits:1},'t-voltclaw':{bits:0},'t-star':{bits:1}}}}
  const before=copy(island)
  close=visitCay(root,island,()=>{writes.push(copy(island));return storage},()=>active,()=>{left=true})
  t.after(()=>close?.())
  const deliver=(data,meta={})=>receive({origin,source:child,data,...meta})
  const action={type:'cay-action',event:'play',id:'ember',sky:'day'}
  deliver(action)
  deliver({type:'cay-ready'},{source:{}})
  assert.equal(sent.length,0)
  deliver({type:'cay-ready'})
  assert.equal(sent.length,1)
  const start=sent[0]
  assert.equal(start.type,'cay-start')
  assert.ok(start.token)
  assert.deepEqual(start.progress,readStarfall(island.starfall))
  assert.deepEqual(start.crests,['fern'])
  assert.equal(start.muted,true)
  assert.ok(!('coins' in start)&&!('skyLeague' in start)&&!('team' in start))

  const message={...action,token:start.token}
  deliver(message,{origin:'https://other.invalid'})
  deliver(message,{source:{}})
  deliver({...message,token:'expired'})
  active=false
  deliver(message)
  assert.equal(writes.length,0)
  assert.deepEqual(island,before)
  active=true
  deliver(message)
  assert.equal(writes.length,1)
  assert.equal(writes[0].starfall.book.ember,2)
  assert.deepEqual(writes[0].skyLeague,before.skyLeague)
  storage=false
  deliver({...message,event:'sound',value:false})
  assert.equal(island.muted,false)
  assert.equal(sent.at(-1).type,'cay-warning')
  deliver({type:'cay-leave',token:start.token})
  assert.ok(left)
  const late=receive
  close()
  close=null
  assert.equal(receive,null)
  late({origin,source:child,data:message})
  assert.equal(writes.length,2)
})

test('One memory unlocks the lodge, and moving or removing it preserves discoveries',()=>{
  const sites=['west','east','beach']
  const place=(log,value)=>record(log,{event:'lodge',value})
  const empty=readStarfall({})
  assert.equal(empty.lodge,null)
  for(const book of [{},{fern:1},{fern:'2'},{star:2},{unknown:2}]){
    const locked=readStarfall({book,lodge:'west'})
    assert.equal(locked.lodge,null)
    for(const site of sites)assert.deepEqual(place(locked,site),locked)
  }
  // Restore an existing journal from before the lodge existed.
  const old={book:{nightbolt:2,brook:1},sky:'rain',fave:'brook'}
  let log=readStarfall(old)
  assert.equal(log.lodge,null)
  for(const site of sites){
    log=reload(place(log,site))
    assert.equal(log.lodge,site)
    assert.deepEqual(place(log,site),log)
    for(const value of [false,1,{},['west'],'north','WEST','__proto__',{x:150,y:240}]){
      assert.deepEqual(place(log,value),log)
      assert.equal(readStarfall({...old,lodge:value}).lodge,null)
    }
    assert.deepEqual(log.book,old.book)
    assert.equal(log.sky,old.sky)
    assert.equal(log.fave,old.fave)
  }
  assert.deepEqual(reload(place(log,null)),readStarfall(old))
})
