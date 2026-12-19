import {test} from 'node:test'
import assert from 'node:assert/strict'
import {BALANCE as B, DAILY_TEAM, act, createBattle, dailyStage, damage, guardianState} from '../docs/game.mjs'

const encounters=[
  {index:3,name:'Riptide',delay:1},
  {index:7,name:'Briar Cage',delay:2},
  {index:11,name:'Nightfall',delay:1}
]
const boss=b=>b.enemies[b.stage.boss]
const incoming=b=>b.events.filter(e=>e.type==='hit'&&e.target==='player')
const play=(b,move)=>assert.ok(act(b,move),JSON.stringify(move))
const attack=target=>({type:'attack',target})
const guard={type:'guard'}

function encounter(index,lead='ember'){
  const b=createBattle(B.stages[index],[lead,...DAILY_TEAM.filter(id=>id!==lead)].slice(0,3))
  b.tactical=true
  // Isolate the phase boundary. The first attack lands at the last HP in phase II.
  for(const p of b.players){p.max=p.hp=500;p.atk=10;p.focus=B.skillCost}
  const e=boss(b)
  e.hp=Math.floor(e.max*.70)
  e.hp+=damage(b.players[0],e)
  return b
}
function phaseTwo(index,lead){
  const b=encounter(index,lead)
  play(b,attack(b.stage.boss))
  assert.equal(guardianState(b).phase,2)
  return b
}
function checkBreak(b,move,exposure=.25){
  const count=b.guardianBreaks||0
  play(b,move)
  assert.equal(b.guardianBreaks,count+1)
  assert.equal(boss(b).exposed,exposure)
  assert.deepEqual(incoming(b),[])
  assert.equal(guardianState(b).remaining,3)
}

test('Only living campaign guardians have a phase and a special',()=>{
  for(const stage of [...B.stages,...B.trials,dailyStage('2026-12-19')]){
    const b=createBattle(stage,DAILY_TEAM)
    assert.equal(guardianState(b),null)
    b.tactical=true
    if(encounters.some(({index})=>stage===B.stages[index])){
      assert.equal(guardianState(b).phase,1)
      b.status='lost'
      assert.equal(guardianState(b),null)
      b.status='active'
      boss(b).hp=0
    }
    assert.equal(guardianState(b),null,stage.name)
  }
})

test('The 70% boundary gives a full warning and the triggering attack never fires the special',()=>{
  for(const {index,name,delay} of encounters){
    for(const above of [0,1]){
      const b=encounter(index)
      boss(b).hp+=above
      assert.equal(guardianState(b).phase,1)
      play(b,attack(b.stage.boss))
      assert.equal(boss(b).hp,Math.floor(boss(b).max*.70)+above)
      const state=guardianState(b)
      assert.equal(state.phase,above?1:2)
      assert.equal(state.remaining,above?0:delay)
      assert.equal(state.name,name)
      assert.ok(state.hint.trim())
      assert.equal(incoming(b).length,1)
      assert.ok(!incoming(b)[0].guardian)
    }
  }
})

test('A warning is stable across previews, rejected input and battle clones',()=>{
  for(const {index} of encounters){
    const b=phaseTwo(index)
    const before=structuredClone(b)
    assert.deepEqual(guardianState(b),guardianState(before))
    for(const move of [{type:'switch',index:b.p},{type:'guard',target:0},attack(-1)]){
      assert.equal(act(b,move),false)
      assert.deepEqual(b,before)
    }
    play(b,attack(0))
    play(before,attack(0))
    assert.deepEqual(b,before)
  }
})

test('Special replaces the entire counter even when a different rival was targeted on a power turn',()=>{
  for(const {index,name,delay} of encounters){
    const amounts=[]
    for(const power of [true,false]){
      const b=encounter(index)
      // Offset the trigger so the same special lands both on and off a power turn.
      b.turn=B.powerInterval-(1+delay)+(power?0:1)
      // Account for Moonshadow on the opening strike when the offset changes.
      const e=boss(b)
      e.hp=Math.floor(e.max*.70)+damage(b.players[0],e,1,{power:(b.turn+1)%B.powerInterval===0})
      play(b,attack(b.stage.boss))
      if(delay===2)play(b,attack(0))
      assert.equal(guardianState(b).remaining,1)
      const p=b.players[b.p],hp=p.hp
      play(b,attack(0))
      assert.equal(b.turn%B.powerInterval===0,power)
      assert.equal(incoming(b).length,1)
      assert.equal(incoming(b)[0].guardian,name)
      assert.equal(incoming(b)[0].amount,hp-p.hp)
      assert.ok(hp>p.hp)
      assert.equal(guardianState(b).remaining,3)
      amounts.push(hp-p.hp)
      for(const left of [2,1]){
        play(b,attack(1))
        assert.equal(guardianState(b).remaining,left)
        assert.ok(!incoming(b).some(e=>e.guardian))
      }
      play(b,attack(1))
      assert.equal(incoming(b)[0].guardian,name)
    }
    assert.equal(amounts[0],amounts[1],name+' stacks with a power strike')
  }
})

test('Riptide can be guarded twice, and the exposed mark is consumed by the next hit only',()=>{
  const b=phaseTwo(3)
  checkBreak(b,guard)
  const e=boss(b),p=b.players[b.p]
  const hp=e.hp,normal=damage(p,e)
  play(b,attack(b.stage.boss))
  assert.equal(hp-e.hp,Math.round(normal*1.25))
  assert.ok(!e.exposed)
  play(b,attack(0))
  checkBreak(b,guard)
})

test('Briar Cage requires the guardian as target, with an early or last-turn interrupt',()=>{
  for(const type of ['skill','tag']){
    for(const early of [true,false]){
      const b=phaseTwo(7)
      if(!early)play(b,attack(0))
      const move=type==='skill'?{type}:{type,index:1}
      checkBreak(b,{...move,target:b.stage.boss})
    }
    const other=phaseTwo(7)
    play(other,attack(0))
    play(other,{type,target:0,...(type==='tag'?{index:1}:{})})
    assert.equal(incoming(other)[0].guardian,'Briar Cage')
  }
  const strong=phaseTwo(7,'kite')
  checkBreak(strong,{type:'skill',target:strong.stage.boss},B.signatures.kite.expose)
})

test('Nightfall rewards a lead change, and Guard is a fallback only for a lone survivor',()=>{
  for(const type of ['tag','switch']){
    const b=phaseTwo(11)
    checkBreak(b,{type,index:1})
    assert.equal(b.p,1)
  }
  const b=phaseTwo(11)
  play(b,guard)
  assert.equal(incoming(b)[0].guardian,'Nightfall')
  const solo=phaseTwo(11)
  solo.players[1].hp=solo.players[2].hp=0
  checkBreak(solo,guard)
})

test('Freezing the guardian interrupts the special even on its final charge turn',()=>{
  for(const {index,delay} of encounters){
    const b=phaseTwo(index,'brook')
    if(delay===2)play(b,attack(0))
    checkBreak(b,{type:'skill',target:b.stage.boss})
  }
})

test('A lethal hit or burn removes the guardian before the scheduled special can land',()=>{
  for(const {index,delay} of encounters){
    for(const burn of [true,false]){
      const b=phaseTwo(index)
      if(delay===2)play(b,attack(b.stage.boss))
      const e=boss(b)
      e.hp=1
      if(burn)e.burning={turns:1,damage:1}
      play(b,burn?guard:attack(b.stage.boss))
      assert.equal(e.hp,0)
      assert.equal(b.status,'active')
      assert.equal(guardianState(b),null)
      assert.deepEqual(incoming(b),[])
      assert.ok(b.enemies[b.e].hp>0)
    }
  }
})

test('Riptide drains only the current lead and cannot take focus below zero',()=>{
  const drain=B.encounters.guardians.ward.drain
  for(const starting of [0,B.focusMax]){
    const b=phaseTwo(3)
    b.players[1].focus=starting
    const former=b.players[0].focus
    play(b,{type:'switch',index:1})
    assert.equal(incoming(b)[0].guardian,'Riptide')
    assert.equal(b.players[1].focus,Math.max(0,starting-drain))
    assert.equal(b.players[0].focus,former)
  }
  const b=phaseTwo(3)
  b.players[0].focus=0
  checkBreak(b,guard)
  assert.equal(b.players[0].focus,1)
})

test('Briar Cage heals Starflare, not the chosen rival, and cannot return it to phase I',()=>{
  for(const missing of [1,90]){
    const b=phaseTwo(7),e=boss(b),decoy=b.enemies[0]
    play(b,attack(0))
    e.hp=e.max-missing
    const hp=decoy.hp
    play(b,attack(0))
    assert.equal(incoming(b)[0].guardian,'Briar Cage')
    assert.equal(decoy.hp,hp-damage(b.players[0],decoy))
    assert.equal(e.hp,Math.min(e.max,e.max-missing+B.encounters.guardians.root.restore))
    assert.equal(guardianState(b).phase,2)
    assert.equal(guardianState(b).remaining,3)
  }
})

test('A decoy knockout or freeze does not suppress a pending special from a living guardian',()=>{
  for(const knockout of [true,false]){
    const b=phaseTwo(3,'brook')
    if(knockout)b.enemies[0].hp=1
    play(b,{type:'skill',target:0})
    assert.equal(incoming(b).length,1)
    assert.equal(incoming(b)[0].guardian,'Riptide')
    assert.equal(incoming(b)[0].caster,b.stage.boss)
    assert.ok(b.enemies[b.e].hp>0)
    assert.equal(guardianState(b).remaining,3)
  }
})

test('Weakness on the casting guardian reduces Nightfall, consuming one counter only on a hit',()=>{
  for(const interrupt of [false,true]){
    const b=phaseTwo(11),e=boss(b),p=b.players[b.p]
    e.weakened={amount:.35,turns:2}
    b.enemies[0].weakened={amount:.50,turns:2}
    if(interrupt)checkBreak(b,{type:'switch',index:1})
    else{
      const hp=p.hp
      play(b,attack(0))
      assert.equal(hp-p.hp,damage(e,p,B.encounters.guardians.fury.scale*.65))
    }
    assert.equal(e.weakened.turns,interrupt?2:1)
    assert.equal(b.enemies[0].weakened.turns,2)
  }
})

test('Guardian previews match committed moves and full replays, with phase state local to the fight',()=>{
  for(const {index} of encounters){
    const b=encounter(index)
    const initial=structuredClone(b)
    let casts=0
    for(const move of [attack(b.stage.boss),attack(0),attack(1),guard,attack(1),attack(0)]){
      const before=structuredClone(b)
      const preview=structuredClone(b)
      play(preview,move)
      assert.deepEqual(b,before)
      play(b,move)
      assert.deepEqual(b,preview)
      casts+=incoming(b).filter(e=>e.guardian).length
    }
    assert.ok(casts>=1)
    for(const move of b.moves)play(initial,move)
    assert.deepEqual(b,initial)
    const retry=encounter(index)
    assert.equal(guardianState(retry).phase,1)
    assert.equal(retry.guardianBreaks||0,0)
  }
})
