// node qa/progression-balance.mjs [--quick]
// A quick run uses the default order. The full run repeats the same decisions
// with each permutation of the starter team. No timers, boosts or seeded gear.
import assert from 'node:assert/strict'
import {BALANCE as B,newSave,claim,claimMaster,masterOpen,masterGoal,mastery,setMastery} from '../docs/game.mjs'
import {initialize} from '../docs/land.mjs'
import {feed,serving} from '../docs/care.mjs'
import {play,policies,orders,invest} from './identity-balance.mjs'

const quick=process.argv.includes('--quick')
const starters=newSave().team
const teams=quick?[starters]:[...orders(starters)]
const levels=s=>s.team.map(id=>s.levels[id]).join('/')
const legs=[B.stages,B.masterStages]
const maxReplays=8

// Isolate level scaling from equipment, buildings and mastery. Each cell is
// wins / attempts, from a new fight at the same level across the whole team.
function scaling(level){
  const row={level}
  for(const [leg,stages] of legs.entries()){
    for(const [index,stage] of stages.entries()){
      if(!B.encounters.guardians[stage.trait])continue
      let wins=0
      for(const team of teams){
        const s=newSave()
        initialize(s)
        s.team=team
        for(const id of team)s.levels[id]=level
        for(const policy of policies)if(play(s,stage,policy).won)wins++
      }
      row[(leg?'Master ':'Story ')+(index+1)]=wins+'/'+(teams.length*policies.length)
    }
  }
  return row
}

// Allocate only earned points. Both policies invest across all three paths
// before specializing. The other runs in identity-balance omit mastery.
function train(s,policy){
  invest(s)
  for(const id of s.team){
    const ranks={fang:0,scale:0,wing:0}
    const path=policy.name==='Attack'?'fang':'wing'
    const plan=[path,'scale',path==='fang'?'wing':'fang',path,path]
    for(const key of plan.slice(0,mastery(s,id).earned))ranks[key]++
    assert.ok(setMastery(s,id,ranks))
  }
}

// Dedicated feeding is a stronger early rush than spreading meals evenly.
function focusedLevel(food){
  const s=newSave(),id=s.team[0]
  s.food=food
  while(!serving(s,id).max&&serving(s,id).total<=s.food)assert.ok(feed(s,id,true))
  return s.levels[id]
}

// The optional third star is worth changing tactics for. Reward progress
// toward the displayed objective, never a particular stage or move sequence.
function goal(b,next,move){
  if(masterGoal(b))return 0
  if(masterGoal(next))return 90
  const step={tag:'tag',relay:'switch',signature:'skill'}
  return move.type===step[b.stage.goal]?90:0
}

function revisit(s,policy){
  let attempts=0
  for(const [index,stage] of B.masterStages.entries()){
    if(s.masterClears[index].medals===3)continue
    attempts++
    const protect=stage.goal==='survive'?1.35:policy.protect
    const r=play(s,stage,{...policy,protect,goal})
    if(!r.won)continue
    const before=s.food
    assert.ok(claimMaster(s,index,r.b)>0)
    assert.equal(s.food-before,stage.food,'Repeated Master win should not repay first-clear food')
    train(s,policy)
  }
  return attempts
}
const medals=records=>Object.values(records).reduce((n,r)=>n+r.medals,0)

function run(team,policy,trace){
  const s=newSave()
  initialize(s)
  s.team=team
  train(s,policy)
  let earned=B.care.startFood
  const row={policy:policy.name,team:team.join(' '),story:0,master:0,replays:0,losses:0}
  const cleared=[]
  function win(leg,index,replay){
    const stage=legs[leg][index]
    if(leg)assert.ok(masterOpen(s,index),'Missing Master unlock after clearing preceding fights')
    const {b,won,stars,turn}=play(s,stage,policy)
    const before=s.food
    const reward=(leg?claimMaster:claim)(s,index,b)
    if(!won){
      assert.equal(reward,0)
      assert.equal(s.food,before)
      row.losses++
      return false
    }
    const bonus=leg?stage.firstFood:B.progression.firstFood[index]
    const base=leg?stage.food:B.progression.replayFood[index]
    assert.equal(s.food-before,base+(replay?0:bonus),stage.name+' food payout')
    assert.ok((leg?s.masterClears:s.clears)[index]?.medals>=stars)
    earned+=s.food-before
    train(s,policy)
    if(trace)trace.push({policy:policy.name,leg:leg?'Master':'Story',node:index+1,
      replay,turn,stars,levels:levels(s),totalFood:earned,left:s.food})
    return true
  }
  for(const [leg,stages] of legs.entries()){
    for(const index of stages.keys()){
      while(!win(leg,index,false)){
        // Replay the most recent winnable fight. No extra credit for failed
        // attempts, no granting food or levels to get past a blocked stage.
        if(row.replays>=maxReplays||!cleared.some(([l,i])=>win(l,i,true)))return row
        row.replays++
      }
      cleared.unshift([leg,index])
      if(!leg&&index===2){
        row.afterThree=levels(s)
        row.focused=focusedLevel(earned)
      }
      row[leg?'master':'story']++
    }
    row[leg?'end':'mid']=levels(s)
  }
  row.initialStars=medals(s.masterClears)
  row.goalAttempts=revisit(s,policy)
  row.finalStars=medals(s.masterClears)
  return row
}

assert.equal(B.maxLevel,20)
assert.equal(B.care.serving.length,B.maxLevel-1)
assert.ok(B.care.serving.every(price=>Number.isInteger(price)&&price>0))
assert.equal(B.masterStages.length,B.stages.length)
console.log('Food for a single dragon to reach the cap',B.care.meals*B.care.serving.reduce((sum,n)=>sum+n,0))
console.log('Guardian wins by team level, without buildings or mastery')
console.table([1,4,8,12,16,20].map(scaling))
const trace=[]
const runs=teams.flatMap((team,i)=>policies.map(policy=>run(team,policy,i?null:trace)))
console.log('Levels after feeding from victories, default starting order')
console.table(trace)
console.log('Fresh saves with buildings and mastery. Master stars before and after one retry per missed goal.')
console.table(runs)
assert.ok(runs.every(r=>r.focused<B.growth[1]),'The first three wins must leave room for the first evolution')
for(const policy of policies)assert.ok(runs.some(r=>r.policy===policy.name&&r.master===B.masterStages.length),
  policy.name+' failed to clear Master within '+maxReplays+' replays')
if(!quick)assert.ok(runs.some(r=>r.finalStars===B.masterStages.length*3),
  'No starter team completed all Master objectives after revisiting missed stars')
