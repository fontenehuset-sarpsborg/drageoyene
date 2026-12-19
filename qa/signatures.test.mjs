import {test} from 'node:test'
import assert from 'node:assert/strict'
import {BALANCE as B, DAILY_TEAM, act, createBattle, dailyStage, damage, result, signature, timingGrade} from '../docs/game.mjs'
import * as server from '../supabase/functions/game-api/game.mjs'

function charged(id='ember',stage={foes:['opal','kite','ember'],hp:450,atk:6,target:30}){
  const team=[id,...DAILY_TEAM.filter(other=>other!==id).slice(0,2)]
  const b=createBattle(stage,team)
  b.tactical=true
  b.players[0].focus=B.skillCost
  return b
}

function reject(b,move){
  const before=structuredClone(b)
  assert.equal(act(b,move),false,JSON.stringify(move))
  assert.deepEqual(b,before)
}

test('Every species and wild counterpart can cast the same signature with bounded combat stats',()=>{
  for(const {id} of B.dragons){
    const spec=signature(id)
    assert.ok(spec.kind && typeof spec.kind==='string',id)
    assert.ok(spec.description.trim(),id)
    const wild=id+'~731'
    assert.deepEqual(signature(wild),spec,id)
    const first=charged(id),second=charged(wild)
    for(const b of [first,second]){
      b.players[0].hp-=35
      assert.ok(act(b,{type:'skill',target:1,precision:'perfect'}),id)
      assert.ok(b.enemies[1].hp<b.enemies[1].max,id)
      for(const u of [...b.players,...b.enemies]){
        assert.ok(Number.isInteger(u.hp)&&u.hp>=0&&u.hp<=u.max,id)
        assert.ok(Number.isInteger(u.focus)&&u.focus>=0&&u.focus<=B.focusMax,id)
      }
    }
    assert.deepEqual(first.enemies,second.enemies,id)
    assert.deepEqual({...second.players[0],id},first.players[0],id)
  }
})

test('Precision rejects invalid grades, free casts, unrelated actions and Daily submissions before mutation',()=>{
  const b=charged()
  for(const precision of [false,true,3,'','bad','Perfect','__proto__',null,{},['perfect']])
    reject(b,{type:'skill',target:1,precision})
  for(const type of ['attack','guard','switch','tag'])
    reject(b,{type,index:1,precision:'perfect'})
  b.players[0].focus=0
  reject(b,{type:'skill',target:2,precision:'perfect'})
  const date='2026-12-19'
  const daily=createBattle(dailyStage(date),DAILY_TEAM)
  const replay=server.createBattle(server.dailyStage(date),DAILY_TEAM)
  for(const move of [{type:'guard'},{type:'guard'},{type:'skill'}]){
    if(move.type==='skill')for(const precision of ['good','perfect'])reject(daily,{...move,precision})
    assert.ok(act(daily,move))
    assert.ok(server.act(replay,move))
    assert.deepEqual(daily.players,replay.players)
    assert.deepEqual(daily.enemies,replay.enemies)
    assert.deepEqual(result(daily),server.result(replay))
  }
})

test('A precisely timed skill still respects the guardian’s first-hit ward and spends normal focus',()=>{
  const totals=[]
  for(const precision of [undefined,'good','perfect']){
    const b=charged('ember',B.stages.find(s=>s.trait==='ward'))
    const e=b.enemies[b.stage.boss],p=b.players[0]
    const move={type:'skill',target:b.stage.boss}
    if(precision)move.precision=precision
    const expected=damage(p,e,B.skillMultiplier*(precision?B.precision[precision]:1))
    assert.ok(act(b,move))
    assert.equal(e.max-e.hp,expected)
    assert.equal(p.focus,0)
    assert.equal(b.turn,1)
    assert.deepEqual(b.moves,[move])
    totals.push(expected)
  }
  assert.ok(totals[0]<totals[1]&&totals[1]<totals[2])
})

test('Burning follows the marked rival, waits on the bench, and expires after two exchanges',()=>{
  const b=charged(),e=b.enemies[1],p=b.players[0]
  assert.ok(act(b,{type:'skill',target:1}))
  assert.equal(e.burning.turns,2)
  const tick=e.burning.damage,hp=e.hp
  assert.ok(tick>0)
  assert.ok(act(b,{type:'attack',target:2}))
  assert.equal(e.hp,hp)
  assert.equal(e.burning.turns,2)
  assert.ok(act(b,{type:'attack',target:1}))
  assert.equal(e.hp,hp-damage(p,e)-tick)
  assert.equal(e.burning.turns,1)
  assert.ok(act(b,{type:'guard'}))
  assert.equal(e.hp,hp-damage(p,e)-2*tick)
  assert.ok(!e.burning)
  const end=e.hp
  assert.ok(act(b,{type:'guard'}))
  assert.equal(e.hp,end)
})

test('A lethal burn skips retaliation, advances the lead or wins on the last allowed trial turn',()=>{
  for(const last of [false,true]){
    const b=charged('ember',{...B.trials[0],hp:450,target:2})
    const e=b.enemies[0],p=b.players[0]
    assert.ok(act(b,{type:'skill'}))
    if(last)b.enemies[1].hp=b.enemies[2].hp=0
    e.hp=e.burning.damage
    const hp=p.hp
    assert.ok(act(b,{type:'guard'}))
    assert.equal(e.hp,0)
    assert.equal(p.hp,Math.min(p.max,hp+B.guardHeal))
    assert.equal(b.status,last?'won':'lost')
  }
  const b=charged()
  assert.ok(act(b,{type:'skill'}))
  b.enemies[0].hp=1
  assert.ok(act(b,{type:'guard'}))
  assert.equal(b.status,'active')
  assert.equal(b.e,1)
})

test('Reedwing freezes the current counter even on a power turn, then normal combat resumes',()=>{
  const b=charged('brook'),p=b.players[0],e=b.enemies[0]
  b.turn=B.powerInterval-1
  assert.ok(act(b,{type:'skill'}))
  assert.equal(p.hp,p.max)
  assert.ok(act(b,{type:'attack'}))
  assert.equal(p.max-p.hp,damage(e,p))
})

test('Mossback recovers lost health without exceeding its cap',()=>{
  for(const missing of [0,1,45]){
    const b=charged('fern'),p=b.players[0],e=b.enemies[0]
    p.hp-=missing
    const recovered=Math.min(p.max,p.hp+signature(p.id).heal)
    assert.ok(act(b,{type:'skill'}))
    assert.equal(p.hp,recovered-damage(e,p))
  }
})

test('Precision ratings include both painted edges and reject coordinates off the meter',()=>{
  const {centers,perfectRadius,goodRadius}=B.precision
  for(const center of centers){
    assert.equal(timingGrade(center,center),'perfect')
    for(const sign of [-1,1]){
      assert.equal(timingGrade(center+sign*perfectRadius,center),'perfect')
      assert.equal(timingGrade(center+sign*(perfectRadius+.001),center),'good')
      assert.equal(timingGrade(center+sign*goodRadius,center),'good')
      assert.equal(timingGrade(center+sign*(goodRadius+.001),center),null)
    }
  }
  for(const [bad,valid] of [[-.01,0],[1.01,1],[NaN,0],[Infinity,1],[null,0],['0.5',.5]]){
    assert.equal(timingGrade(bad,valid),null)
    assert.equal(timingGrade(valid,bad),null)
  }
})

test('Weakened counts actual counters, including the first, then expires after a guarded power turn',()=>{
  const b=charged('thicket'),e=b.enemies[0],p=b.players[0]
  const reduction=1-signature('thicket').weaken
  b.turn=B.powerInterval-2
  e.atk=32
  assert.ok(act(b,{type:'skill'}))
  assert.equal(p.hp,p.max-damage(e,p,reduction))
  assert.equal(e.weakened.turns,1)
  const recovered=Math.min(p.max,p.hp+B.guardHeal)
  assert.ok(act(b,{type:'guard'}))
  assert.equal(p.hp,recovered-damage(e,p,B.powerScale*B.guardReduction*reduction))
  assert.ok(!e.weakened)
  const hp=p.hp
  assert.ok(act(b,{type:'attack'}))
  assert.equal(p.hp,hp-damage(e,p))
})

test('Exposed survives a guard and enhances only the opener of a two-hit Tag Strike',()=>{
  const b=charged('aurora'),e=b.enemies[0],p=b.players[0]
  const spec=signature('aurora')
  assert.ok(act(b,{type:'skill'}))
  assert.equal(p.focus,spec.refund)
  assert.equal(e.exposed,spec.expose)
  assert.ok(act(b,{type:'guard'}))
  const hp=e.hp
  const opening=Math.round(damage(p,e,B.tag.opener)*(1+spec.expose))
  const second=damage(b.players[1],e,B.tag.finisher)
  assert.ok(act(b,{type:'tag',index:1}))
  assert.equal(hp-e.hp,opening+second)
  assert.ok(!e.exposed)
})

test('A refreshed burn pays its old tick once before the new duration begins',()=>{
  const b=charged(),e=b.enemies[0],p=b.players[0]
  assert.ok(act(b,{type:'skill'}))
  const first=structuredClone(e.burning)
  p.focus=B.skillCost
  const hp=e.hp
  assert.ok(act(b,{type:'skill'}))
  assert.equal(hp-e.hp,damage(p,e,B.skillMultiplier)+first.damage)
  assert.deepEqual(e.burning,first)
})
