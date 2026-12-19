import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFile,stat} from 'node:fs/promises'
import {BALANCE as B, newSave, unlocked, startPair, hatch, createBattle, act, result} from '../docs/game.mjs'

test('A collector can unlock every species without spending a coin on breeding',()=>{
  const recipes=B.dragons.filter(d=>d.recipe)
  assert.equal(new Set(recipes.map(d=>[...d.recipe].sort().join('+'))).size,recipes.length,
    'Ambiguous parent pairs need an explicit outcome selector')
  let s=newSave(),elapsed=0
  const balance=s.coins
  for(let wins=0;wins<=B.stages.length;wins++){
    if(wins)s.clears[wins-1]={medals:1,score:1}
    let next
    while((next=recipes.find(d=>startPair(s,d.id,elapsed)))){
      elapsed+=3600000
      s=JSON.parse(JSON.stringify(s))
      assert.ok(hatch(s,next.id,elapsed),next.name)
      if(s.hatched.length>recipes.length)assert.fail('Repeated species')
    }
  }
  assert.equal(s.coins,balance)
  assert.deepEqual(unlocked(s).map(d=>d.id).sort(),B.dragons.map(d=>d.id).sort())
})

test('Every species as lead can play every stage with finite damage and score',()=>{
  for(const [i,d] of B.dragons.entries()){
    const team=[0,1,2].map(n=>B.dragons[(i+n)%B.dragons.length].id)
    for(const stage of B.stages){
      const battle=createBattle(stage,team)
      while(battle.status==='active'){
        assert.ok(battle.turn<B.maxTurns,d.name)
        const lead=battle.players[battle.p]
        assert.ok(act(battle,{type:lead.focus>=B.skillCost?'skill':'attack'}))
        assert.ok([...battle.players,...battle.enemies].every(x=>Number.isFinite(x.hp)&&x.hp>=0))
      }
      assert.ok(Number.isFinite(result(battle).score),d.name)
    }
  }
})

test('Every offline shell entry ships in docs',async()=>{
  const sw=await readFile('docs/sw.js','utf8')
  const entries=[...sw.match(/const ASSETS\s*=\s*\[([^\]]+)\]/)[1].matchAll(/['"]\.\/([^'"]+)['"]/g)]
  assert.ok(entries.some(([,file])=>file==='index.html'))
  for(const [,file] of entries)assert.ok((await stat('docs/'+file)).size,file)
})
