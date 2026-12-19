import {test} from 'node:test'
import assert from 'node:assert/strict'
import {identity, speciesStats, rivalStats, passiveText, traitFactor, aidTeam} from '../docs/identity.mjs'
import {BALANCE as B, DAILY_TEAM, act, createBattle, dailyStage, damage, dragon, multiplier,
  newSave, personalStats, startWild, hatch, ability} from '../docs/game.mjs'
import {forecastMove} from '../docs/abilities.mjs'
import {startLesson} from '../docs/lessons.mjs'
import * as daily from '../supabase/functions/game-api/game.mjs'
import * as duel from '../supabase/functions/duel/game.mjs'

const roles={
  Bruiser:['ember','thicket','jade','flint'],
  Tank:['fern','cinder','acorn','glacier'],
  Assassin:['kite','sprig','ribbon','comet'],
  Healer:['brook','sunroot','coral','orchid'],
  Mage:['opal','aurora','star','candle'],
  Controller:['skytide','puff','squall','eclipse']
}
const roster=B.dragons.map(d=>d.id)
function arena(team,foes){
  const b=createBattle({...B.stages[0],foes,hp:600,atk:20},team)
  b.tactical=true
  return b
}

test('All six roles keep their stat profiles through growth and every species has a distinct passive',()=>{
  assert.deepEqual(Object.values(roles).flat().sort(),[...roster].sort())
  assert.deepEqual(Object.keys(B.identity.species).sort(),[...roster].sort())
  assert.equal(new Set(B.dragons.map(d=>d.passive.name)).size,roster.length)
  for(const [role,ids] of Object.entries(roles)){
    assert.ok(B.identity.roles[role])
    for(const id of ids){
      const d=dragon(id)
      assert.equal(d.role,role,id)
      assert.ok(passiveText(id).includes(String(d.passive.amount)),id)
      assert.ok([d.hp,d.atk,d.hpStep,d.atkStep,d.passive.amount].every(n=>Number.isInteger(n)&&n>0),id)
      for(let level=1;level<=B.maxLevel;level++){
        const stats={hp:d.hp+(level-1)*d.hpStep,atk:d.atk+(level-1)*d.atkStep}
        assert.deepEqual(speciesStats(id,level),stats,id)
        const [p]=createBattle(B.stages[0],[id],{[id]:level}).players
        assert.deepEqual([p.max,p.hp,p.atk],[stats.hp,stats.hp,stats.atk],id)
      }
    }
  }
  for(let level=1;level<=B.maxLevel;level++){
    const values=(role,key)=>roles[role].map(id=>speciesStats(id,level)[key])
    assert.ok(Math.min(...values('Tank','hp'))>Math.max(...values('Assassin','hp')))
    assert.ok(Math.min(...values('Assassin','atk'))>Math.max(...values('Tank','atk')))
  }
})

test('Rival power follows species and region, independent of slot except for explicit boss bonuses',()=>{
  for(const stage of [...B.stages,...B.trials]){
    const b=createBattle(stage,DAILY_TEAM)
    assert.ok([...b.players,...b.enemies].every(u=>u.identity))
    for(const [i,e] of b.enemies.entries()){
      const {hp,atk}=rivalStats(e.id,stage)
      const bonus=stage.trait==='mini'?'mini':'boss'
      assert.equal(e.max,hp+(stage.boss===i?B.atlas[bonus+'Hp']:0))
      assert.equal(e.atk,atk+(stage.boss===i?B.atlas[bonus+'Atk']:0))
    }
  }
  for(const id of roster){
    const {enemies}=arena(DAILY_TEAM,[id,id,id])
    assert.deepEqual(enemies[0],enemies[1])
    assert.deepEqual(enemies[1],enemies[2])
  }
  const [tank,assassin]=arena(DAILY_TEAM,['fern','kite']).enemies
  assert.ok(tank.hp>assassin.hp&&tank.atk<assassin.atk)
})

test('A Wild hatchling inherits its species, keeps its own level and receives its genetic bonus once',()=>{
  const s=newSave()
  assert.ok(startWild(s,['fern','ember'],100,()=>0))
  const [id]=Object.keys(s.genes)
  assert.ok(hatch(s,id,100+2*B.phaseMs))
  assert.equal(id,'fern~1')
  s.genes[id].tier=4
  s.levels[id]=B.maxLevel
  assert.deepEqual(identity(id),identity('fern'))
  assert.equal(passiveText(id),passiveText('fern'))
  const {hp,atk}=speciesStats('fern',B.maxLevel)
  assert.deepEqual(personalStats(s,id),{hp:hp+B.genetics.hpBonus[4],atk:atk+B.genetics.atkBonus[4]})
  // The rival must survive the max-level hatchling's hit to trigger its defensive trait.
  const b=createBattle({...B.stages[1],hp:600},[id,'fern'],s.levels)
  assert.deepEqual(b.players.map(p=>p.hp),[hp,dragon('fern').hp])
  assert.ok(act(b,{type:'attack'}))
  assert.ok(b.traitEvents.some(e=>e.id===id&&e.def&&e.name===dragon('fern').passive.name))
})

// Each case names one active scenario and the nearest inactive boundaries.
// The two combatants start at 100/100, with no cast, power turn or advantage.
const offense={
  ember:[{hp:50},{hp:51}],
  kite:[{},{foe:99}],
  opal:[{cast:true},{}],
  thicket:[{hp:65,foe:66},{hp:65,foe:65}],
  aurora:[{cast:true,hp:51},{cast:true,hp:50},{hp:51}],
  star:[{match:B.advantageous},{},{match:B.disadvantaged}],
  jade:[{hp:51},{hp:50}],
  sprig:[{foe:51},{foe:50},{foe:100}],
  flint:[{max:100,foeMax:101,foe:80},{max:100,foeMax:100}],
  ribbon:[{},{hp:99}],
  candle:[{cast:true},{},{cast:true,match:B.advantageous},{cast:true,match:B.disadvantaged}],
  comet:[{foe:50},{foe:51}]
}
const defense={
  fern:[{}],
  cinder:[{},{hp:99}],
  skytide:[{match:B.advantageous},{},{match:B.disadvantaged}],
  puff:[{hp:51},{hp:50}],
  acorn:[{hp:50},{hp:51}],
  squall:[{cast:true},{power:true}],
  glacier:[{max:101,hp:80},{max:100}],
  eclipse:[{power:true},{cast:true}]
}
for(const [category,scenarios] of Object.entries({offense,defense})){
  test('Conditional '+category+' passives use the right side, threshold, factor and event',()=>{
    const def=category==='defense'
    for(const [id,cases] of Object.entries(scenarios)){
      const {amount,name}=dragon(id).passive
      for(const [index,{hp=100,max=100,foe=100,foeMax=100,match=1,cast=false,power=false}] of cases.entries()){
        const self={id,hp,max,identity:true},other={id:'brook',hp:foe,max:foeMax,identity:true}
        const [a,b]=def?[other,self]:[self,other]
        const procs=[],context={cast,power,procs}
        const active=index===0
        assert.equal(traitFactor(a,b,match,context),active?1+(def?-amount:amount)/100:1,name+' case '+index)
        assert.deepEqual(procs,active?[{id,name,def,rival:def}]:[])
        assert.equal(traitFactor(b,a,match,context),1,name+' reversed')
        self.identity=false
        assert.equal(traitFactor(a,b,match,context),1,name+' disabled')
        assert.equal(procs.length,Number(active))
      }
    }
  })
}

test('Spells combine offensive and defensive traits before rounding, on either side of the exchange',()=>{
  for(const rival of [false,true]){
    for(const type of rival?['attack','power']:['attack','technique','skill','ultimate']){
      const b=rival?arena(['squall'],['opal']):arena(['opal'],['squall'])
      const cast=type!=='attack'
      b.turn=rival&&cast?B.powerInterval-1:0
      b.players[0].focus=B.focusMax
      const scale=rival?(cast?B.powerScale:1):(cast?ability('opal',type).scale:1)
      const [a,d]=rival?[b.enemies[0],b.players[0]]:[b.players[0],b.enemies[0]]
      const factor=cast?(1+dragon('opal').passive.amount/100)*(1-dragon('squall').passive.amount/100):1
      const expected=Math.round(a.atk*scale*B.disadvantaged*factor)
      assert.ok(act(b,{type:rival?'attack':type}))
      assert.equal(d.max-d.hp,expected,type)
      assert.deepEqual(b.traitEvents.map(e=>[e.id,e.rival]),cast?[['opal',rival],['squall',!rival]]:[])
    }
  }
})

test('A tag opener can bring the foe into Meteor Chase range on the very same turn',()=>{
  const b=arena(['ember','comet'],['cinder'])
  const [lead,partner]=b.players,[foe]=b.enemies
  lead.focus=B.tag.cost
  const opener=Math.round(lead.atk*B.tag.opener)
  const finisher=Math.round(partner.atk*B.tag.finisher*(1+dragon('comet').passive.amount/100))
  Object.assign(foe,{max:200,hp:100+opener})
  assert.ok(act(b,{type:'tag',index:1,target:0}))
  assert.equal(b.events[0].hp,100)
  assert.equal(foe.hp,100-finisher)
  assert.deepEqual(b.traitEvents.map(e=>e.id),['comet'])
})

test('Burn damage bypasses Stone Shell and does not generate a direct-hit event',()=>{
  const b=arena(['ember'],['fern'])
  const [foe]=b.enemies
  foe.burning={turns:1,damage:12}
  assert.ok(act(b,{type:'guard'}))
  assert.equal(foe.hp,foe.max-12)
  assert.deepEqual(b.traitEvents,[])
})

test('Mirror matches attribute identical passives to separate teams',()=>{
  const b=arena(['kite'],['kite'])
  assert.ok(act(b,{type:'attack'}))
  assert.deepEqual(b.traitEvents.map(e=>[e.id,e.rival]),[['kite',false],['kite',true]])
})

test('Both teams heal only eligible reserves, with the same thresholds, spell rules and HP caps',()=>{
  for(const id of roles.Healer)for(const rival of [false,true])for(const cast of [false,true]){
    const team=[id,'kite','ember']
    const b=rival?arena(['fern'],team):arena(team,['fern'])
    const [actor,other,hurt]=rival?b.enemies:b.players
    Object.assign(hurt,{hp:50,max:100})
    Object.assign(other,{hp:98,max:100})
    b.turn=rival&&cast?B.powerInterval-1:0
    actor.focus=B.focusMax
    const heals=cast||id==='orchid'||id==='coral'
    const {amount,name}=dragon(id).passive
    assert.ok(act(b,{type:cast&&!rival?'technique':'attack'}))
    assert.equal(hurt.hp,50+(heals?amount:0),id)
    assert.equal(other.hp,98+(cast&&id==='sunroot'?2:0),id)
    const expected=heals?[{id,name,rival,recipient:'ember',heal:amount}]:[]
    if(cast&&id==='sunroot')expected.unshift({id,name,rival,recipient:'kite',heal:2})
    assert.deepEqual(b.traitEvents.filter(e=>e.id===id),expected)
  }
  for(const id of roles.Healer){
    const actor={id,identity:true,hp:1,max:100},team=[actor,{hp:0,max:100},{hp:id==='coral'?51:100,max:100}]
    const before=structuredClone(team),procs=[]
    aidTeam(actor,team,true,procs)
    assert.deepEqual(team,before)
    assert.deepEqual(procs,[])
  }
})

test('Forecasting and rejected actions never spend a passive, change targets or erase pending feedback',()=>{
  const b=arena(['kite'],['fern','cinder'])
  assert.ok(act(b,{type:'attack'}))
  const before=structuredClone(b)
  assert.ok(b.traitEvents.length)
  assert.equal(forecastMove(b,1,'ultimate'),null)
  assert.equal(act(b,{type:'skill',target:1}),false)
  assert.equal(act(b,{type:'attack',target:2}),false)
  const forecast=forecastMove(b,1,'attack')
  assert.deepEqual(b,before)
  assert.ok(act(b,{type:'attack',target:1}))
  assert.deepEqual(b.traitEvents.map(e=>e.id),['kite','cinder'])
  assert.equal(forecast.hit,b.enemies[1].max-b.enemies[1].hp)
  assert.equal(forecast.counter,before.players[0].hp-b.players[0].hp)
  assert.ok(act(b,{type:'attack',target:1}))
  assert.deepEqual(b.traitEvents,[])
})

test('Daily and Academy use their fixed presets without species traits',()=>{
  const day='2026-12-19'
  const b=createBattle(dailyStage(day),DAILY_TEAM,{fern:B.maxLevel})
  const replay=daily.createBattle(daily.dailyStage(day),daily.DAILY_TEAM)
  assert.deepEqual(b.players,replay.players)
  assert.deepEqual(b.enemies,replay.enemies)
  const s=newSave()
  s.sites=[{t:B.academy.building,l:1}]
  for(const match of [b,...B.academy.lessons.map((_,i)=>startLesson(s,'fern',i))]){
    assert.ok([...match.players,...match.enemies].every(u=>!u.identity))
    if(match.lesson)assert.equal(match.players[0].max,B.academy.student.hp)
    assert.ok(act(match,{type:'attack'}))
    assert.equal(match.traitEvents,undefined)
  }
})

test('Normalized PvP damage matches the duel server for every matchup with no species modifiers',()=>{
  assert.equal(B.duelHp,duel.BALANCE.duelHp)
  assert.equal(B.duelAtk,duel.BALANCE.duelAtk)
  const unit=id=>({id,atk:B.duelAtk,hp:B.duelHp,max:B.duelHp})
  for(const a of roster)for(const b of roster){
    const match=duel.multiplier(duel.dragon(a).element,duel.dragon(b).element)
    assert.equal(multiplier(dragon(a).element,dragon(b).element),match)
    assert.equal(damage(unit(a),unit(b)),Math.round(B.duelAtk*match),a+' vs '+b)
  }
})
