import {test} from 'node:test'
import assert from 'node:assert/strict'
import {BALANCE as B, act, createBattle, damage, dailyStage, DAILY_TEAM, result} from '../docs/game.mjs'
import * as server from '../supabase/functions/game-api/game.mjs'

function arena(){
  const b=createBattle({name:'Test', foes:['brook','fern','kite'],hp:140,atk:17,target:20},DAILY_TEAM)
  b.tactical=true
  return b
}

function reject(b,move){
  const before=structuredClone(b)
  assert.equal(act(b,move),false,JSON.stringify(move))
  assert.deepEqual(b,before)
}

test('A selected campaign target takes the hit and supplies the one counterattack',()=>{
  for(const type of ['attack','skill']){
    const b=arena(),p=b.players[0],e=b.enemies[1]
    p.focus=B.skillCost
    const cost=damage(p,e,type==='skill'?B.skillMultiplier:1)
    const counter=damage(e,p)
    assert.ok(act(b,{type,target:1}))
    assert.equal(b.turn,1)
    assert.equal(b.e,1)
    assert.equal(b.moves.length,1)
    assert.equal(b.moves[0].target,1)
    assert.equal(e.hp,e.max-cost)
    assert.equal(p.hp,p.max-counter)
    assert.equal(p.focus,type==='skill'?0:Math.min(B.skillCost+1,B.focusMax))
    for(const side of [b.enemies,b.players])for(const other of side)if(other!==e&&other!==p)assert.equal(other.hp,other.max)
    assert.ok(act(b,{type:'attack'}))
    assert.equal(b.e,1)
    assert.equal(e.hp,e.max-cost-damage(p,e)-(type==='skill'?B.signatures.ember.burn:0))
    assert.ok(act(b,{type:'attack',target:0}))
    assert.equal(b.e,0)
  }
})

test('Impossible targets, missing focus and defeated targets never spend a turn or change selection',()=>{
  const b=arena()
  reject(b,{type:'skill',target:1})
  reject(b,{type:'guard',target:1})
  reject(b,{type:'switch',index:1,target:1})
  b.players[0].focus=B.skillCost
  b.enemies[1].hp=0
  for(const type of ['attack','skill']){
    for(const target of [-1,1,3,0.7,'2',null,false,Infinity,NaN])reject(b,{type,target})
  }
})

test('Non-sequential knockouts skip retaliation and never revive fallen slots',()=>{
  const b=arena()
  for(const e of b.enemies)e.hp=1
  for(const target of [2,0,1]){
    assert.ok(act(b,{type:'attack',target}))
    assert.equal(b.enemies[target].hp,0)
    assert.equal(b.players[0].hp,b.players[0].max)
    if(b.turn<3){
      assert.equal(b.status,'active')
      assert.ok(b.enemies[b.e].hp>0)
    }
  }
  assert.equal(b.status,'won')
  assert.equal(b.turn,3)
  reject(b,{type:'attack',target:0})
})

test('Switching protects the incoming teammate and a knockout advances to a living ally',()=>{
  const b=arena()
  assert.ok(act(b,{type:'attack',target:2}))
  const p=b.players[0],hp=p.hp,incoming=b.players[1]
  assert.ok(act(b,{type:'switch',index:1}))
  assert.equal(incoming.hp,incoming.max-damage(b.enemies[2],incoming,B.switchReduction))
  assert.equal(p.hp,hp)
  assert.equal(b.p,1)
  incoming.hp=1
  assert.ok(act(b,{type:'attack',target:0}))
  assert.equal(incoming.hp,0)
  assert.ok(b.players[b.p].hp>0)
  reject(b,{type:'switch',index:1})
})

test('Perfect Guard grants an extra focus on power turns, with the normal cap',()=>{
  for(const turn of [1,2,3,4,5,6]){
    for(const initial of [0,B.focusMax-1,B.focusMax]){
      const b=arena(),p=b.players[0]
      b.turn=turn-1
      p.focus=initial
      assert.ok(act(b,{type:'guard'}))
      assert.equal(p.focus,Math.min(B.focusMax,initial+(turn%3===0?2:1)))
      assert.equal(b.turn,turn)
    }
  }
})

test('Daily guard, focus and score remain identical to server replay even on power turns',()=>{
  const date='2026-12-19'
  const b=createBattle(dailyStage(date),DAILY_TEAM)
  const replay=server.createBattle(server.dailyStage(date),server.DAILY_TEAM)
  reject(b,{type:'attack',target:1})
  for(let i=0;i<B.maxTurns&&b.status==='active';i++){
    const type=i===0?'switch':i%3===2?'guard':b.players[b.p].focus>=B.skillCost?'skill':'attack'
    const move=type==='switch'?{type,index:1}:{type}
    assert.ok(act(b,move))
    assert.ok(server.act(replay,move))
    assert.deepEqual(b.players,replay.players)
    assert.deepEqual(b.enemies,replay.enemies)
    assert.equal(b.e,replay.e)
    assert.equal(b.p,replay.p)
    assert.equal(b.status,replay.status)
  }
  assert.notEqual(b.status,'active')
  assert.deepEqual(result(b),server.result(replay))
})

test('Every campaign stage can award three stars with just the leveled founders and ordinary buildings',()=>{
  const levels=Object.fromEntries(DAILY_TEAM.map(id=>[id,B.maxLevel]))
  for(const stage of B.stages){
    assert.equal(stage.foes.length,3)
    const b=createBattle(stage,DAILY_TEAM,levels)
    b.tactical=true
    for(const p of b.players){
      // One matching habitat, Watchtower and Forge. No genetic bonuses.
      p.max+=2*B.hpBuff*B.buildMax
      p.hp=p.max
      p.atk+=B.atkBuff*B.buildMax
    }
    while(b.status==='active'){
      const p=b.players[b.p],skill=p.focus>=B.skillCost
      // Finish weakened foes first. Otherwise favor the best damage exchange.
      const options=b.enemies.map((enemy,i)=>{
        const hit=damage(p,enemy,skill?B.skillMultiplier:1)
        return {i,alive:enemy.hp>0,finisher:enemy.hp<=hit,hp:enemy.hp,ratio:hit/damage(enemy,p)}
      }).filter(o=>o.alive)
      const target=options.sort((a,c)=>Number(c.finisher)-Number(a.finisher)||
        (a.finisher?c.hp-a.hp:c.ratio-a.ratio))[0]
      const healthiest=b.players.reduce((a,c)=>a.hp>=c.hp?a:c)
      const move=p.hp<64&&healthiest!==p&&!target.finisher
        ?{type:'switch',index:b.players.indexOf(healthiest)}
        :{type:skill?'skill':'attack',target:target.i}
      assert.ok(act(b,move),stage.name)
    }
    assert.equal(result(b).medals,3,stage.name)
  }
})

test('Every species has a distinct special and all campaign stages field three opponents',async()=>{
  const {signatures}=await import('../docs/spells.mjs')
  const profiles=new Set()
  for(const {id} of B.dragons){
    const profile=signatures[id]
    assert.ok(profile,id)
    assert.ok(profile.slice(0,4).every(Number.isFinite))
    assert.ok(profile[3]>0)
    profiles.add(JSON.stringify(profile))
  }
  assert.equal(profiles.size,B.dragons.length)
  for(const stage of B.stages)assert.equal(new Set(stage.foes).size,3)
})

test('Tag Strike requires tactical mode, a living partner and focus, without side effects on rejection',()=>{
  const b=arena()
  const tag={type:'tag',index:1,target:0}
  reject(b,tag)
  b.players[0].focus=1
  for(const index of [0,-1,3,'1',null])reject(b,{...tag,index})
  b.players[2].hp=0
  reject(b,{...tag,index:2})
  reject(b,{...tag,target:3})
  b.tactical=false
  reject(b,tag)
})

test('Tag strikes once per dragon, transfers the lead, and only the new lead receives the counter',()=>{
  const b=arena(),[p,,ally]=b.players,e=b.enemies[1]
  p.focus=2
  const first=damage(p,e,B.tag.opener),second=damage(ally,e,B.tag.finisher)
  assert.ok(act(b,{type:'tag',index:2,target:1}))
  assert.equal(b.p,2)
  assert.equal(b.turn,1)
  assert.equal(p.focus,1)
  assert.equal(e.hp,e.max-first-second)
  assert.equal(p.hp,p.max)
  assert.equal(ally.hp,ally.max-damage(e,ally))
  assert.deepEqual(b.events.slice(0,2).map(x=>x.source),[0,2])
})

test('Elemental partner breaks power only on the right matchup and turn',()=>{
  for(const [turn,index,broken] of [[2,2,true],[2,1,false],[1,2,false]]){
    const b=arena()
    b.turn=turn
    b.players[0].focus=1
    assert.ok(act(b,{type:'tag',index,target:2}))
    assert.equal(b.events.at(-1).text==='BREAK',broken)
    assert.equal(b.players[index].hp===b.players[index].max,broken)
  }
})

test('A knockout on either tag hit earns capped focus and cannot draw a counter',()=>{
  for(const hits of [1,2]){
    const b=arena()
    b.players[0].focus=1
    b.players[1].focus=hits===1?0:B.focusMax
    b.enemies[1].hp=hits===1?1:damage(b.players[0],b.enemies[1],B.tag.opener)+1
    assert.ok(act(b,{type:'tag',index:1,target:1}))
    assert.equal(b.enemies[1].hp,0)
    assert.equal(b.events.length,hits)
    assert.equal(b.players[1].focus,hits===1?1:B.focusMax)
  }
})
