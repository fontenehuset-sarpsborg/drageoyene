import test from 'node:test'
import assert from 'node:assert/strict'
import {book,ids} from '../docs/species.mjs'
import {encounter} from '../src/adventure/encounters.mjs'
import {emberQuests,quests} from '../src/adventure/story.mjs'
import {start,intent,preview} from '../src/adventure/combat.mjs'
import {choose} from './adventure-bot.mjs'

const battles=Object.keys(emberQuests).filter(id=>emberQuests[id].kind==='battle')
const ranks={e4:1,e5:1,e10:1,e15:2}
const founders=['ember','brook','fern']

test('Each Emberfall fight has three fresh opponents and the captain named in the story',()=>{
  assert.equal(battles.length,15)
  const rivals=new Set()
  for(const [id,quest] of Object.entries(emberQuests)){
    assert.ok(!Object.hasOwn(quests,id))
    const fight=encounter(id)
    if(quest.kind!=='battle'){
      assert.equal(fight,null)
      continue
    }
    assert.equal(fight.boss,ranks[id]||0)
    assert.ok(fight.enemyName&&fight.hint)
    assert.equal(fight.foes.length,3)
    for(const foe of fight.foes){
      assert.ok(ids.includes(foe))
      assert.ok(!rivals.has(foe),'Repeated rival '+foe)
      rivals.add(foe)
    }
    assert.ok(quest.intro.includes(book[fight.foes[0]].name),'Captain mismatch at '+id)
    fight.foes.pop()
    assert.equal(encounter(id).foes.length,3,'One preview modified another')
  }
  assert.equal(rivals.size,45)
  for(const id of ['e0','e16','d11','v6','constructor','__proto__',null])assert.equal(encounter(id),null)
})

test('Story and Classic offer retry help while Emberfall Master stays fixed',()=>{
  for(const id of battles){
    const classic=encounter(id).difficulty
    const story=encounter(id,0,'story').difficulty
    const master=encounter(id,0,'master').difficulty
    assert.ok(story<.86&&story<classic&&classic<master&&master<=1.25)
    for(const mode of ['story','classic','master']){
      const initial=encounter(id,0,mode)
      for(const x of [NaN,null,Infinity,-1,1.25,'4'])assert.deepEqual(encounter(id,x,mode),initial)
      let previous=initial.difficulty
      for(let n=1;n<=5;n++){
        const {difficulty,foes}=encounter(id,n,mode)
        assert.deepEqual(foes,initial.foes)
        assert.ok(difficulty>=.7&&difficulty<=previous)
        if(mode==='master')assert.equal(difficulty,master)
        previous=difficulty
      }
      if(mode!=='master')assert.ok(previous<initial.difficulty)
      assert.equal(encounter(id,99,mode).difficulty,previous)
    }
  }
})

test('Glasswatch, the forge, the lighthouse and Skylark telegraph their first charged reply',()=>{
  for(const id of Object.keys(ranks)){
    const spec=encounter(id)
    let s=start(founders,spec.foes,spec)
    assert.deepEqual(s.teams[1].map(u=>u.boss),[ranks[id],0,0])
    for(let turn=0;turn<3;turn++){
      const announced=intent(s)
      assert.equal(announced.charged,turn===2,id)
      if(turn===2)assert.equal(announced.actor,0)
      const {beats,after}=preview(s,{move:'attack',actor:turn,target:2})
      assert.equal(beats[1].actor,announced.actor)
      assert.equal(beats[1].charged,announced.charged)
      s=after
    }
  }
})

test('A fresh trio can finish every Emberfall battle on Story without a glass bead',()=>{
  for(const id of battles){
    const spec=encounter(id,0,'story')
    let s=start(founders,spec.foes,spec)
    while(s.winner===null){
      assert.ok(s.turn<30)
      s=preview(s,choose(s)).after
    }
    assert.equal(s.winner,0,id)
  }
})
