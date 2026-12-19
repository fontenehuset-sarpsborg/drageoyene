import assert from 'node:assert/strict'
import test from 'node:test'
import {BALANCE as B,ageAt,newSave,createBattle,damage,act} from '../docs/game.mjs'
import {feed} from '../docs/care.mjs'
import {poseRect} from '../docs/atlas.mjs'
test('Every growth stage has its own portrait and fixed feeding thresholds',()=>{
 const coords=new Set()
 for(const {id} of B.dragons)for(const a of [0,1,2])coords.add(poseRect(id,a).join())
 assert.equal(coords.size,B.dragons.length*3)
 const s=newSave();s.food=500
 for(const age of [0,1,1,2,2]){
   assert.equal(ageAt(s.levels.ember),age)
   const canGrow=s.levels.ember<B.maxLevel
   assert.equal(feed(s,"ember",true),canGrow)
 }
})
test('Displayed hit amounts match campaign damage at all elemental matchups',()=>{
 for(const d of B.dragons)for(const enemy of B.dragons.slice(0,4))for(const skill of [false,true]){
  const b=createBattle({...B.stages[0],foes:[enemy.id],hp:500},[d.id],{[d.id]:5})
  const p=b.players[0],e=b.enemies[0]
  p.focus=B.skillCost
  const preview=damage(p,e,skill?B.skillMultiplier:1)
  assert.ok(act(b,{type:skill?'skill':'attack'}))
  assert.equal(e.max-e.hp,preview)
 }
})
