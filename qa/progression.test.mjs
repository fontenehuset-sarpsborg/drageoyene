import test from 'node:test'
import assert from 'node:assert/strict'
import {BALANCE as B, DAILY_TEAM, act, ageAt, claim, createBattle, dailyStage, mastery,
  migrateGrowth, newSave, personalStats, unlocked, victoryFood} from '../docs/game.mjs'
import {FARM, feed, serving} from '../docs/care.mjs'
import {journey} from '../docs/journey.mjs'
import * as server from '../supabase/functions/game-api/game.mjs'

const reload=s=>JSON.parse(JSON.stringify(s))

test('New saves remain on the new curve, including levels with the same numbers as legacy adults',()=>{
  assert.equal(B.maxLevel,20)
  assert.deepEqual(B.mastery.pointLevels,[2,7,12,15,20])
  assert.equal(B.care.meals,4)
  assert.equal(B.care.serving.length,B.maxLevel-1)
  assert.ok(B.care.serving.every(n=>Number.isSafeInteger(n)&&n>0))
  const s=newSave()
  assert.equal(s.version,1)
  assert.equal(s.growthVersion,3)
  for(let level=1;level<=B.maxLevel;level++){
    s.levels.ember=level
    assert.deepEqual(migrateGrowth(reload(s)),s)
  }
})

test('A serialized legacy save migrates every stage once, preserving earned ranks and story rewards',()=>{
  const old=newSave()
  delete old.growthVersion
  old.clears=Object.fromEntries(B.stages.map((_,i)=>[i,{medals:3,score:1700+i}]))
  old.trials={0:true,1:true,2:true}
  old.isles=[1,2]
  old.sites=[{t:FARM,l:2},{t:B.academy.building,l:1},{t:1,l:1}]
  old.academy={ember:{best:[4,2,4]}}
  old.hatched=['sunroot','fern~1']
  old.genes={'fern~1':{species:'fern',parents:['fern','brook'],name:'Moss',tier:4,mutations:['Albino']}}
  old.team=['kite','sunroot','fern~1']
  old.levels={ember:1,brook:2,fern:3,kite:4,sunroot:5,'fern~1':5}
  old.meals={ember:1,brook:2,fern:3,kite:1,sunroot:0,'fern~1':0}
  old.mastery={
    brook:{fang:1,scale:0,wing:0},fern:{fang:0,scale:2,wing:0},kite:{fang:0,scale:0,wing:3},
    sunroot:{fang:2,scale:1,wing:1},'fern~1':{fang:1,scale:3,wing:0}
  }
  old.journey={claimed:B.journey.chapters.flatMap(c=>c.tasks.map(t=>t[0])),worn:'pilot'}
  old.food=193
  old.egg='sprig'
  old.pairedAt=12345
  const expected={...old,growthVersion:3,levels:{ember:1,brook:5,fern:8,kite:12,sunroot:15,'fern~1':15}}
  const s=reload(old)
  assert.equal(migrateGrowth(s),s)
  assert.deepEqual(s,expected)
  assert.deepEqual(migrateGrowth(reload(s)),expected)
  assert.deepEqual(unlocked(s),unlocked(old))
  for(const [id,level] of Object.entries(old.levels)){
    assert.equal(ageAt(s.levels[id]),level>=4?2:level>=2?1:0,id)
    assert.equal(mastery(s,id).spent,level-1,id)
    assert.equal(mastery(s,id).free,0,id)
  }
  const log=journey(s)
  assert.ok(log.complete)
  assert.ok(log.chapters.every(c=>c.tasks.every(q=>q.claimed)))
  assert.equal(log.worn,'pilot')
  assert.equal(victoryFood(s,0),B.progression.replayFood[0])
  const price=serving(s,'fern').price
  assert.ok(feed(s,'fern'))
  assert.equal(s.levels.fern,9)
  assert.equal(s.food,old.food-price)
  assert.deepEqual(migrateGrowth(reload(s)),s)
})

test('A thousand Wild individuals migrate independently and fit the 1 MiB cloud save budget',()=>{
  const s=newSave()
  delete s.growthVersion
  s.genes={}
  s.mastery={}
  for(let i=1;i<=1000;i++){
    const id='ember~'+i
    s.hatched.push(id)
    s.genes[id]={species:'ember',name:'Fláme '+i,tier:4,mutations:Object.keys(B.genetics.mutations),
      parents:[i===1?'ember':'ember~'+(i-1),'brook']}
    s.levels[id]=1+i%5
    if(s.levels[id]===5)s.mastery[id]={fang:3,scale:1,wing:0}
  }
  const current=migrateGrowth(reload(s))
  assert.deepEqual(current.genes,s.genes)
  assert.deepEqual(current.mastery,s.mastery)
  for(const id of s.hatched)assert.equal(current.levels[id],[1,5,8,12,15][s.levels[id]-1],id)
  const payload=JSON.stringify(current)
  // Allow for the spaces PostgreSQL adds to jsonb text after delimiters.
  assert.ok(Buffer.byteLength(payload.replace(/[,:]/g,'$& '))<=1048576)
  assert.deepEqual(migrateGrowth(JSON.parse(payload)),current)
})

test('Four separate meals and one full serving reach identical levels, stats and costs without gates',()=>{
  const single=newSave(),bulk=reload(single)
  const budget=B.care.serving.reduce((sum,price)=>sum+price*B.care.meals,0)
  single.food=bulk.food=budget
  for(let level=1;level<B.maxLevel;level++){
    const price=B.care.serving[level-1],before=personalStats(single,'ember')
    for(let n=0;n<B.care.meals;n++){
      const v=serving(single,'ember')
      assert.equal(v.level,level)
      assert.equal(v.done,n)
      assert.equal(v.price,price)
      assert.equal(v.total,(B.care.meals-n)*price)
      assert.deepEqual(personalStats(single,'ember'),before)
      const food=single.food
      assert.ok(feed(single,'ember'))
      assert.equal(single.food,food-price)
    }
    assert.ok(feed(bulk,'ember',true))
    assert.equal(bulk.levels.ember,level+1)
    assert.equal(bulk.meals.ember,0)
    assert.deepEqual(single,bulk)
    const after=personalStats(single,'ember')
    assert.ok(after.hp>before.hp&&after.atk>before.atk)
  }
  assert.equal(single.food,0)
  single.food=budget
  const capped=structuredClone(single)
  assert.equal(feed(single,'ember'),false)
  assert.equal(feed(single,'ember',true),false)
  assert.deepEqual(single,capped)
})

test('Unaffordable meals never spend food, reset partial progress or cross an evolution boundary',()=>{
  for(const level of [4,11,19]){
    const s=newSave()
    s.levels.ember=level
    s.meals.ember=2
    for(const all of [false,true]){
      const v=serving(s,'ember')
      s.food=(all?v.total:v.price)-1
      const before=structuredClone(s)
      assert.equal(feed(s,'ember',all),false)
      assert.deepEqual(s,before)
    }
    s.food++
    assert.ok(feed(s,'ember',true))
    assert.equal(s.levels.ember,level+1)
    assert.equal(s.food,0)
  }
})

function victory(stage){
  const b=createBattle(stage,DAILY_TEAM)
  b.tactical=true
  for(const e of b.enemies)e.hp=1
  while(b.status==='active')assert.ok(act(b,{type:'attack'}))
  assert.equal(b.status,'won')
  return b
}

test('Even a single favorite cannot reach adulthood in three opening wins or the cap from story wins alone',()=>{
  const s=newSave()
  for(const [index,stage] of B.stages.entries()){
    assert.ok(claim(s,index,victory(stage)))
    while(!serving(s,'ember').max&&serving(s,'ember').total<=s.food)assert.ok(feed(s,'ember',true))
    if(index===2)assert.ok(s.levels.ember<B.growth[2])
  }
  assert.ok(s.levels.ember>=B.growth[2])
  assert.ok(s.levels.ember<B.maxLevel)
})

test('Campaign food pays the stage amount on every win, with one first-clear bonus across reloads',()=>{
  let s=newSave()
  const {firstFood,replayFood}=B.progression
  assert.equal(firstFood.length,B.stages.length)
  assert.equal(replayFood.length,B.stages.length)
  for(const [index,stage] of B.stages.entries()){
    assert.ok(Number.isSafeInteger(replayFood[index])&&replayFood[index]>0)
    assert.ok(Number.isSafeInteger(firstFood[index])&&firstFood[index]>=0)
    for(const extra of [firstFood[index],0,0]){
      const before=s.food
      assert.equal(victoryFood(s,index),replayFood[index]+extra)
      assert.ok(claim(s,index,victory(stage)))
      assert.equal(s.food,before+replayFood[index]+extra,stage.name)
      s=migrateGrowth(reload(s))
    }
  }
})

test('An invalid, locked, mismatched or unfinished expedition cannot grant food or create a clear',()=>{
  const s=newSave(),before=structuredClone(s),win=victory(B.stages[0]),next=victory(B.stages[1])
  for(const [i,b] of [
    [-1,win],['0',win],[0.5,win],[B.stages.length,win],[1,next],[0,next],
    [0,{...win,lesson:{index:0}}],[0,{...win,status:'lost'}],[0,{...win,status:'active'}],
    [0,{...win,enemies:[{hp:1}]}],[0,{...win,stage:{...win.stage,trial:0}}]
  ]){
    assert.equal(claim(s,i,b),0)
    assert.deepEqual(s,before)
  }
})

test('Level 20 founders cannot leak personal growth into any Daily opening lineup',()=>{
  const levels=Object.fromEntries(DAILY_TEAM.map(id=>[id,B.maxLevel]))
  for(let i=0;i<365;i++){
    const day=new Date(Date.UTC(2026,0,i+1)).toISOString().slice(0,10)
    const local=createBattle(dailyStage(day),DAILY_TEAM,levels)
    const ranked=server.createBattle(server.dailyStage(day),server.DAILY_TEAM)
    assert.deepEqual(local.players,ranked.players,day)
    assert.deepEqual(local.enemies,ranked.enemies,day)
  }
})
