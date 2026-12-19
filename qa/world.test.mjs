import {test} from 'node:test'
import assert from 'node:assert/strict'
import {
  BALANCE as B, DAILY_TEAM, act, claimTrial, createBattle, damage,
  newSave, trialOpen, wildRewardReady
} from '../docs/game.mjs'
import {rarity} from '../docs/traits.mjs'

function fight(stage){
  const levels=Object.fromEntries(DAILY_TEAM.map(id=>[id,B.maxLevel]))
  const battle=createBattle(stage,DAILY_TEAM,levels)
  battle.tactical=true
  for(const p of battle.players){
    p.max+=2*B.hpBuff*B.buildMax
    p.hp=p.max
    p.atk+=B.atkBuff*B.buildMax
  }
  while(battle.status==='active'){
    const actor=battle.players[battle.p]
    const skill=actor.focus>=B.skillCost
    const target=battle.enemies.map((enemy,index)=>{
      const hit=damage(actor,enemy,skill?B.skillMultiplier:1)
      return {index,life:enemy.hp,score:hit>=enemy.hp?1000+enemy.hp:hit/damage(enemy,actor)}
    }).filter(e=>e.life>0).sort((a,b)=>b.score-a.score)[0]
    assert.ok(act(battle,{type:skill?'skill':'attack',target:target.index}))
  }
  assert.equal(battle.status,'won',stage.name)
  return battle
}

test('The third and fourth fights in each region have a stronger boss in a single slot',()=>{
  assert.equal(B.stages.length,12)
  for(const [index,stage] of B.stages.entries()){
    const b=createBattle(stage,DAILY_TEAM)
    assert.equal(b.enemies.length,3)
    if(index%4>=2){
      assert.ok(Number.isInteger(stage.boss)&&b.enemies[stage.boss],stage.name)
      if(index%4===3)assert.equal(rarity(stage.foes[stage.boss]),'Legendary',stage.name)
    }
    const normal=createBattle({...stage,boss:undefined},DAILY_TEAM).enemies
    for(const [slot,e] of b.enemies.entries()){
      assert.equal(e.hp,e.max)
      if(index%4>=2&&slot===stage.boss){
        assert.equal(e.max,normal[slot].max+(index%4===2?B.atlas.miniHp:B.atlas.bossHp))
        assert.equal(e.atk,normal[slot].atk+(index%4===2?B.atlas.miniAtk:B.atlas.bossAtk))
      }else{
        assert.equal(e.max,normal[slot].max)
        assert.equal(e.atk,normal[slot].atk)
      }
    }
  }
})

test('Only six regional stars reveal a trial, including on legacy saves',()=>{
  assert.equal(B.trials.length,3)
  for(let region=0;region<3;region++){
    const s=newSave()
    for(const [i] of B.stages.entries())if(Math.floor(i/4)!==region)s.clears[i]={medals:3}
    s.clears[region*4]={medals:3}
    s.clears[region*4+1]={medals:2}
    assert.equal(trialOpen(s,region),false)
    s.clears[region*4+1].medals=3
    assert.equal(trialOpen(s,region),true)
    for(const other of [-1,3,1.5])assert.equal(trialOpen(s,other),false)
  }
})

test('Trials pay once, preserve campaign unlocks, and cannot be claimed using other victories',()=>{
  const wins=B.trials.map(fight)
  const standard=fight(B.stages[0])
  let s=newSave()
  const reject=(region,b)=>{
    const before=structuredClone(s)
    assert.equal(claimTrial(s,region,b),0)
    assert.deepEqual(s,before)
  }
  for(const [region,win] of wins.entries()){
    reject(region,win)
    for(let i=0;i<4;i++)s.clears[region*4+i]={medals:2,score:150}
    const clears=structuredClone(s.clears)
    reject(region,standard)
    reject(region,wins[(region+1)%3])
    reject(region,createBattle(B.trials[region],DAILY_TEAM))
    reject(region,{...win,status:'lost'})
    reject(region,{...win,turn:B.trials[region].target+1})
    const {coins,food}=s
    const reward=claimTrial(s,region,win)
    assert.equal(reward,B.trials[region].coins)
    assert.equal(s.food,food+B.atlas.trialFood)
    assert.equal(s.coins,coins+reward)
    assert.deepEqual(s.clears,clears)
    assert.equal(wildRewardReady(s),false)
    s=JSON.parse(JSON.stringify(s))
    assert.ok(trialOpen(s,region))
    reject(region,fight(B.trials[region]))
  }
})

test('The last trial turn must finish all opponents, while campaign targets allow overtime',()=>{
  for(const stage of B.trials){
    for(const survivors of [1,2]){
      const b=createBattle(stage,DAILY_TEAM)
      b.turn=stage.target-1
      for(const [i,enemy] of b.enemies.entries())enemy.hp=i<survivors?1:0
      assert.ok(act(b,{type:'attack'}))
      assert.equal(b.status,survivors===1?'won':'lost')
      assert.equal(b.turn,stage.target)
      assert.equal(act(b,{type:'attack'}),false)
    }
  }
  const b=createBattle(B.stages[0],DAILY_TEAM)
  b.turn=b.stage.target-1
  assert.ok(act(b,{type:'guard'}))
  assert.equal(b.status,'active')
})

test('Ward mitigates only the first hit, and Root mitigates normal hits but not skills',()=>{
  for(const [index,trait] of [[3,'ward'],[7,'root']]){
    for(const type of ['attack','skill']){
      const stage=B.stages[index]
      const b=createBattle(stage,DAILY_TEAM)
      b.tactical=true
      const target=stage.boss,e=b.enemies[target],p=b.players[0]
      assert.equal(e.trait,trait)
      p.focus=B.skillCost
      const scale=type==='skill'?B.skillMultiplier:1
      const mitigation=trait==='ward'?B.atlas.ward:type==='attack'?B.atlas.rootGuard:1
      const plain={...e,trait:null}
      const expected=damage(p,plain,scale*mitigation)
      assert.equal(damage(p,e,scale),expected)
      assert.ok(act(b,{type,target}))
      assert.equal(e.max-e.hp,expected)
      assert.equal(damage(p,e,scale),damage(p,plain,scale*(trait==='ward'?1:mitigation)))
    }
  }
})

test('Fury triggers on the hit crossing half HP and amplifies power strikes as well',()=>{
  const stage=B.stages[11]
  for(const power of [false,true]){
    const b=createBattle(stage,DAILY_TEAM)
    b.tactical=true
    b.turn=power?B.powerInterval-1:0
    const target=stage.boss,e=b.enemies[target],p=b.players[0],plain={...e,trait:null}
    const scale=power?B.powerScale:1
    assert.equal(e.trait,'fury')
    e.hp=Math.floor(e.max/2)+1
    assert.equal(damage(e,p,scale),damage(plain,p,scale))
    assert.ok(act(b,{type:'attack',target}))
    assert.ok(e.hp>0&&e.hp<=e.max/2)
    assert.equal(p.max-p.hp,damage(plain,p,scale*B.atlas.stormFury))
  }
})
