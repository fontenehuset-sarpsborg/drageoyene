import {test} from 'node:test'
import assert from 'node:assert/strict'
import {
  BALANCE as B, academyPlan, setAcademy, claimLesson, academyAbility, applyAcademy, battleAbility,
  newSave, createBattle, ability, act, guardHealing, applyMastery, setMastery, dailyStage, DAILY_TEAM,
  damage, personalStats, claim, claimTrial, hatch, startWild, rename
} from '../docs/game.mjs'
import {startLesson} from '../docs/lessons.mjs'
import {initialize,findSpace,place,storeItems} from '../docs/land.mjs'
import {forecastMove} from '../docs/abilities.mjs'

const slots=['technique','skill','ultimate']
const build=(changes={})=>({power:0,vitality:0,recovery:0,technique:false,skill:false,ultimate:false,...changes})
const allMoves={technique:true,skill:true,ultimate:true}
const reload=s=>JSON.parse(JSON.stringify(s))
const solutions=[
  ['guard','guard','technique',{type:'tag',index:1}],
  ['attack','skill'],
  ['attack','attack','guard','ultimate']
]
function school(){
  const s=newSave()
  initialize(s)
  s.clears[0]={score:1350,medals:3}
  assert.ok(place(s,findSpace(s,B.academy.building,11,14)))
  return s
}
function pass(s,id,index){
  const b=startLesson(s,id,index)
  for(const step of solutions[index])assert.ok(act(b,typeof step==='string'?{type:step}:step))
  assert.equal(b.status,'won',id+' course '+index)
  return b
}
function graduate(s,id){
  for(const i of slots.keys())assert.ok(claimLesson(s,pass(s,id,i)))
}
function combat(s,stage=B.stages[2]){
  const b=createBattle(stage,s.team,s.levels)
  b.tactical=true
  applyMastery(s,b)
  applyAcademy(s,b)
  return b
}
function rejectBuild(s,id,value){
  const old=structuredClone(s)
  assert.equal(setAcademy(s,id,value),false)
  assert.deepEqual(s,old)
}

test('Old saves have no training and cannot edit a loadout without a placed Academy',()=>{
  const s=newSave(),old=structuredClone(s),plan=academyPlan(s,'ember')
  assert.deepEqual(plan.build,build())
  assert.deepEqual(plan.best,[0,0,0])
  assert.deepEqual(plan.unlocked,[false,false,false])
  assert.equal(plan.free,0)
  assert.equal(plan.earned,0)
  rejectBuild(s,'ember',build())
  const b=createBattle(B.stages[1],s.team,s.levels)
  b.tactical=true
  const prior=structuredClone(b)
  applyAcademy(s,b)
  assert.deepEqual(b,prior)
  assert.deepEqual(s,old)
})

test('A valid replay unlocks a move for every dragon, but awards a point only to that student',()=>{
  const s=school(),baseline=structuredClone(s)
  for(const [index,id] of ['ember','fern','brook'].entries()){
    const result=pass(s,id,index)
    assert.ok(claimLesson(s,reload(result)))
    const first=structuredClone(s)
    assert.ok(claimLesson(s,result))
    assert.deepEqual(s,first,'Repeat wins must not create more points')
    const plan=academyPlan(s,id)
    assert.equal(plan.earned,1)
    assert.equal(plan.free,1)
    assert.equal(plan.best[index],result.turn)
    const shared=slots.map((_,i)=>i<=index)
    for(const student of s.team)assert.deepEqual(academyPlan(s,student).unlocked,shared)
    if(index===0){
      assert.ok(setAcademy(s,'brook',build({technique:true})))
      rejectBuild(s,'brook',build({power:1}))
      assert.equal(academyPlan(s,'brook').earned,0)
      rejectBuild(s,'ember',build({skill:true}))
    }
  }
  const copy=reload(s)
  for(const id of s.team)assert.deepEqual(academyPlan(copy,id),academyPlan(s,id))
  for(const [key,value] of Object.entries(baseline))assert.deepEqual(s[key],value,key)
})

test('Failed, truncated, altered and overlong lesson replays cannot grant records or currency',()=>{
  const s=school(),b=pass(s,'ember',0),before=structuredClone(s)
  for(const mutate of [
    x=>{x.status='lost'},
    x=>{x.lesson.index=2},
    x=>{x.lesson.id='unowned'},
    x=>{x.lesson.id='brook'},
    x=>{x.stage.region='Tidehaven'},
    x=>{x.moves=[]},
    x=>{x.moves[1]={type:'ultimate'}},
    x=>{x.moves[2]={type:'attack'}},
    x=>{x.moves.pop()},
    x=>{x.moves.push({type:'attack'})},
    x=>{x.moves[1]=null},
    x=>{x.moves[3].index=5}
  ]){
    const altered=structuredClone(b)
    mutate(altered)
    assert.equal(claimLesson(s,altered),false)
    assert.deepEqual(s,before)
  }
  assert.equal(claimLesson(s,combat(s)),false)
  assert.equal(claim(s,1,b),0)
  assert.equal(claimTrial(s,0,b),0)
  assert.deepEqual(s,before)
})

test('Invalid allocations and locked alternatives cannot replace a valid personal build',()=>{
  const s=school()
  assert.ok(claimLesson(s,pass(s,'ember',1)))
  assert.ok(setAcademy(s,'ember',build({skill:true,power:1})))
  for(const id of ['eclipse','unknown','ember~2'])rejectBuild(s,id,build({skill:true}))
  for(const slot of ['technique','ultimate'])rejectBuild(s,'ember',build({[slot]:true}))
  for(const value of [null,[],{},build({free:5}),build({power:1,vitality:1})])rejectBuild(s,'ember',value)
  for(const stat of ['power','vitality','recovery']){
    for(const value of [-1,.5,2,NaN,Infinity,'1',true,null])rejectBuild(s,'ember',build({[stat]:value}))
  }
  for(const slot of slots)for(const value of [1,'true',null])rejectBuild(s,'ember',build({[slot]:value}))
})

test('Wild siblings keep separate personal records, points and mixed loadouts after renaming and reloading',()=>{
  const s=school(),ids=[]
  for(let n=0;n<2;n++){
    const start=n*2*B.phaseMs
    assert.ok(startWild(s,['ember','brook'],start,()=>.45))
    const id=s.egg
    assert.match(id,/^ember~/)
    rejectBuild(s,id,build())
    assert.ok(hatch(s,id,start+2*B.phaseMs))
    ids.push(id)
  }
  const [a,b]=ids
  graduate(s,a)
  assert.ok(claimLesson(s,pass(s,b,1)))
  assert.ok(setAcademy(s,a,build({power:2,recovery:1,skill:true,ultimate:true})))
  assert.ok(setAcademy(s,b,build({vitality:1,technique:true})))
  assert.ok(rename(s,a,'Solis'))
  s.team=[a,b,'ember']
  const next=reload(s)
  assert.deepEqual(next.team.map(id=>academyPlan(next,id).earned),[3,1,0])
  const battle=combat(next)
  for(const p of battle.players)for(const type of slots){
    const alt=academyPlan(next,p.id).build[type]
    assert.deepEqual(battleAbility(p,type),academyAbility('ember',type,alt))
  }
  assert.ok(setAcademy(next,a,build()))
  assert.equal(academyPlan(next,a).free,3)
  assert.deepEqual(academyPlan(next,b),academyPlan(s,b))
  assert.deepEqual(battleAbility(battle.players[0],'skill'),academyAbility('ember','skill',true))
})

test('All eight combinations equip independently, can be reset for free and survive storage',()=>{
  const s=school()
  graduate(s,'ember')
  const {coins,food}=s
  for(let mask=0;mask<8;mask++){
    const choices=Object.fromEntries(slots.map((k,i)=>[k,!!(mask&(1<<i))]))
    const draft=build({...choices,power:1,vitality:1,recovery:1})
    assert.ok(setAcademy(s,'ember',draft))
    assert.equal(academyPlan(s,'ember').free,0)
    draft.power=99
    const loaded=reload(s)
    const p=combat(loaded).players[0]
    for(const type of slots)assert.deepEqual(battleAbility(p,type),academyAbility('ember',type,choices[type]))
    assert.equal(academyPlan(loaded,'ember').build.power,1)
  }
  const full=combat(s)
  assert.ok(storeItems(s,[s.sites.findIndex(p=>p?.t===B.academy.building)]))
  assert.deepEqual(combat(reload(s)),full)
  rejectBuild(s,'ember',build())
  assert.equal(s.coins,coins)
  assert.equal(s.food,food)
})

test('Academy training stacks once with mastery in campaigns and trials without affecting training or Daily',()=>{
  const s=school()
  s.levels.ember=B.maxLevel
  assert.ok(setMastery(s,'ember',{fang:1,scale:2,wing:1}))
  graduate(s,'ember')
  const stats=personalStats(s,'ember')
  const stages=[B.stages[4],B.trials[0]],before=stages.map(stage=>combat(s,stage))
  const lesson=startLesson(s,'ember',1)
  assert.ok(setAcademy(s,'ember',build({...allMoves,power:1,recovery:1,vitality:1})))
  assert.deepEqual(personalStats(s,'ember'),{hp:stats.hp+6,atk:stats.atk+1})
  for(const [i,stage] of stages.entries()){
    const b=combat(s,stage),p=b.players[0],old=before[i].players[0]
    assert.equal(p.atk,old.atk+1)
    assert.equal(p.max,old.max+6)
    assert.equal(p.hp,p.max)
    assert.equal(guardHealing(p),guardHealing(old)+2)
    assert.deepEqual(b.players.slice(1),before[i].players.slice(1))
    const fresh=structuredClone(b)
    applyAcademy(s,b)
    assert.deepEqual(b,fresh)
    p.hp-=25
    const damaged=structuredClone(b)
    assert.ok(act(b,{type:'guard'}))
    const counter=b.events.find(e=>e.target==='player'&&e.type==='hit')
    assert.equal(p.hp,damaged.players[0].hp+guardHealing(p)-(counter?.amount||0))
    const after=structuredClone(b)
    applyAcademy(s,b)
    assert.deepEqual(b,after)
  }
  const daily=createBattle(dailyStage('2026-12-19'),DAILY_TEAM)
  for(const b of [lesson,createBattle(B.stages[0],s.team),daily,{...daily,tactical:true}]){
    const original=structuredClone(b)
    applyAcademy(s,b)
    assert.deepEqual(b,original)
  }
  assert.deepEqual(startLesson(s,'ember',1),lesson)
})

test('An improved record updates best turns without resetting training or awarding extra points',()=>{
  const s=school(),id='ember',slow=startLesson(s,id,2)
  for(const type of ['guard','attack','guard','attack','ultimate'])assert.ok(act(slow,{type}))
  assert.ok(claimLesson(s,slow))
  assert.deepEqual(academyPlan(s,id).best,[0,0,5])
  const saved=build({vitality:1,ultimate:true})
  assert.ok(setAcademy(s,id,saved))
  assert.ok(claimLesson(s,pass(s,id,2)))
  assert.ok(claimLesson(s,slow))
  const plan=academyPlan(s,id)
  assert.deepEqual(plan.best,[0,0,4])
  assert.deepEqual(plan.build,saved)
  assert.equal(plan.free,0)
  assert.equal(plan.earned,1)
})

test('Corrupt records and over-budget saved builds do not grant extra powers or modify the save',()=>{
  const s=school()
  s.academy={
    ember:{best:[5,-1,'1'],build:build({...allMoves,power:3})},
    unowned:{best:[4,2,4]},'brook~25':{best:[4,2,4]},eclipse:{best:[4,2,4]}
  }
  const before=structuredClone(s)
  const plan=academyPlan(s,'ember')
  assert.deepEqual(plan.best,[0,0,0])
  assert.deepEqual(plan.unlocked,[false,false,false])
  assert.deepEqual(plan.build,build())
  assert.deepEqual(s,before)
  assert.ok(claimLesson(s,pass(s,'ember',1)))
  s.academy.ember.build=build({skill:true,vitality:2})
  assert.deepEqual(academyPlan(s,'ember').build,build())
  assert.equal(combat(s).players[0].training,undefined)
  assert.ok(setAcademy(s,'ember',build({skill:true,vitality:1})))
})

test('All 12 elemental alternatives resolve their advertised effects and forecast across species and Wild variants',()=>{
  const names=new Set()
  for(const {id,element} of B.dragons)for(const type of slots){
    const native=ability(id,type),alt=academyAbility(id,type,true)
    assert.deepEqual(academyAbility(id,type,false),native)
    assert.equal(alt.cost,native.cost)
    assert.notEqual(alt.name,native.name)
    assert.equal(alt.name,B.academy.alternatives[element][type].name)
    assert.ok(alt.name.trim()&&alt.kind.trim()&&alt.description.trim())
    names.add(alt.name)
    for(const actor of [id,id+'~25']){
      const b=createBattle({...B.stages[1],hp:400,atk:8},[actor])
      b.tactical=true
      const p=b.players[0],foe=b.enemies[1]
      p.training=build(allMoves)
      p.focus=alt.cost
      p.hp-=35
      assert.deepEqual(battleAbility(p,type),alt)
      const direct=damage(p,foe,alt.scale)
      const counter=alt.freeze?0:damage(foe,p,1-(alt.weaken||0))
      const before=structuredClone(b),preview=forecastMove(b,1,type)
      assert.deepEqual(b,before)
      assert.equal(preview.hit,direct)
      assert.equal(preview.counter,counter)
      assert.ok(act(b,{type,target:1}))
      assert.equal(p.hp,p.max-35+(alt.heal||0)-counter)
      assert.equal(foe.hp,foe.max-direct)
      assert.equal(foe.mark,type==='technique'?element:undefined)
      assert.equal(foe.exposed,alt.expose)
      assert.deepEqual(foe.burning,alt.burn?{damage:alt.burn,turns:alt.ticks}:undefined)
      assert.equal(foe.weakened?.turns,(alt.counters-1)||undefined)
      assert.equal(p.focus,alt.refund||0)
      assert.equal(!!p.ultimateUsed,type==='ultimate')
    }
  }
  assert.equal(names.size,12)
})
