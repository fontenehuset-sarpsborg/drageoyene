import test from 'node:test'
import assert from 'node:assert/strict'
import {BALANCE as B, DAILY_TEAM, act, claim, claimMaster, createBattle, masterGoal, masterOpen, newSave, result, victoryFood} from '../docs/game.mjs'

function completedStory(){
 const s=newSave()
 for(const i of B.stages.keys())s.clears[i]={medals:1,score:500}
 return s
}

// Short encounters isolate the reward rules. Full-strength runs are in progression-balance.
function win(stage){
 const b=createBattle(stage,DAILY_TEAM)
 b.tactical=true
 for(const e of b.enemies)e.hp=1
 for(let i=0;i<stage.foes.length;i++)assert.ok(act(b,{type:'attack'}))
 assert.equal(b.status,'won')
 return b
}

test('Master requires all Story wins, follows the chart and has no effect on Story records',()=>{
 const s=completedStory()
 const story=structuredClone(s.clears)
 assert.equal(B.masterStages.length,12)
 assert.equal(new Set(B.masterStages.map(t=>t.name)).size,12)
 assert.equal(masterOpen(s,-1),false)
 s.clears[5].medals=0
 assert.equal(masterOpen(s,0),false)
 s.clears[5].medals=1
 for(const [i,t] of B.masterStages.entries()){
   assert.equal(t.master,i)
   assert.ok(t.foes.every(id=>B.dragons.some(d=>d.id===id)))
   assert.ok(B.progression.goals[t.goal])
   assert.ok(t.level<=B.maxLevel&&t.level>=1)
   assert.ok(masterOpen(s,i))
   assert.equal(masterOpen(s,i+1),false)
   const b=win(t),food=s.food
   assert.equal(claim(s,i,b),0)
   assert.equal(victoryFood(s,i,true),t.food+t.firstFood)
   assert.ok(claimMaster(s,i,b)>0)
   assert.equal(s.food,food+t.food+t.firstFood)
   assert.equal(victoryFood(s,i,true),t.food)
   assert.deepEqual(s.clears,story)
 }
 delete s.masterClears[4]
 assert.equal(masterOpen(s,11),false)
})

test('Unfinished encounters, wrong routes and locked stages cannot pay',()=>{
 const s=completedStory(),before=structuredClone(s)
 const b=win(B.masterStages[0])
 for(const battle of [undefined,win(B.stages[0]),win(B.masterStages[1]),{...b,status:'lost'},{...b,lesson:{}},
   {...b,enemies:[]},{...b,enemies:[{hp:1},{hp:0},{hp:0}]}])assert.equal(claimMaster(s,0,battle),0)
 assert.equal(claimMaster(s,1,win(B.masterStages[1])),0)
 assert.deepEqual(s,before)
})

test('Glasswater pays the first bonus once and only awards stars above the previous best',()=>{
 const s=completedStory(),t=B.masterStages[0],b=win(t)
 assert.equal(result(b).medals,2)
 assert.equal(claimMaster(s,0,b),240)
 const best=s.masterClears[0].score
 const repeat=win(t)
 repeat.moves.push({type:'tag'},{type:'tag'})
 repeat.turn=repeat.moves.length
 assert.equal(result(repeat).medals,3)
 assert.equal(claimMaster(s,0,repeat),90)
 assert.equal(claimMaster(s,0,win(t)),60)
 assert.deepEqual(s.masterClears[0],{medals:3,score:best})
 assert.equal(s.food,B.care.startFood+216+60+60)
})

test('Every tactical star uses its own move or survival condition and requires a win',()=>{
 const checks={
   tag:[['tag'],['tag','tag']], guard:[['guard'],['attack','attack','guard']],
   signature:[['skill'],['skill','skill']], technique:[['skill'],['technique']],
   relay:[['switch','tag'],['switch','switch']],ultimate:[['technique'],['ultimate']],
   break:[[],[]],survive:[[],[]]
 }
 assert.deepEqual(new Set(B.masterStages.map(t=>t.goal)),new Set(Object.keys(checks)))
 for(const [goal,[no,yes]] of Object.entries(checks)){
   const stage=B.masterStages.find(t=>t.goal===goal)
   const b=createBattle(stage,DAILY_TEAM)
   if(goal==='survive')b.players[1].hp=0
   b.moves=no.map(type=>({type}))
   assert.equal(masterGoal(b),false,goal)
   b.moves=yes.map(type=>({type}))
   b.players[1].hp=1
   b.guardianBreaks=1
   assert.equal(masterGoal(b),true,goal)
   assert.equal(result(b).medals,0,goal)
   b.status='won'
   b.turn=stage.target+1
   assert.equal(result(b).medals,2,goal)
   b.turn=stage.target
   assert.equal(result(b).medals,3,goal)
 }
})
