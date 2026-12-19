import {test} from 'node:test'
import assert from 'node:assert/strict'
import {BALANCE as B,act,createBattle,newSave,dailyStage} from '../docs/game.mjs'
import {weekly,recordWeek,WEEK_BALANCE} from '../docs/keeper-week.mjs'

const monday=Date.UTC(2026,11,14)
const week=7*86400000

function play(route='',stage=B.stages[0]){
  const b=createBattle(stage,newSave().team)
  b.tactical=true
  for(const type of route.split(' ').filter(Boolean)){
    const move=['switch','tag'].includes(type)?{type,index:(b.p+1)%3}:{type}
    assert.ok(act(b,move),type)
  }
  while(b.status==='active')assert.ok(act(b,{type:'attack'}))
  return b
}
const reload=s=>JSON.parse(JSON.stringify(s))
const relay=()=>play('switch guard guard skill')

test('Weekly reads are pure and historical clears grant no free XP',()=>{
  const s=newSave()
  s.clears={0:{medals:3,score:1200}}
  const initial=structuredClone(s)
  const current=weekly(s,monday+week-1)
  assert.equal(current.key,'2026-12-14')
  assert.equal(current.endsAt,monday+week)
  assert.deepEqual(current,weekly(s,monday))
  assert.ok(current.tasks.every(t=>t.goal===1&&t.progress===0&&!t.done&&t.xp===10))
  assert.deepEqual(s,initial)

  // No eligible move, despite winning with all three dragons.
  const basic=play()
  assert.equal(basic.status,'won')
  assert.equal(recordWeek(s,basic,0,monday),0)
  assert.deepEqual(s,initial)
})

test('All twelve rotations are possible for fresh starters on Reed Beach, including replays',()=>{
  const rotations=new Set(),seen=new Set()
  const battles=[
    play('guard guard technique tag'),
    relay(),
    play('guard guard guard ultimate'),
    play('guard guard attack attack attack attack skill')
  ]
  for(const b of battles)assert.equal(b.status,'won')
  for(let n=0;n<12;n++){
    const at=monday+n*week,s=newSave()
    const {tasks}=weekly(s,at)
    assert.equal(tasks.length,3)
    assert.equal(new Set(tasks.map(t=>t.id)).size,3)
    rotations.add(tasks.map(t=>t.id).join())
    for(const t of tasks){
      assert.ok(t.title.length<=20&&t.description.length<=55)
      seen.add(t.id)
    }
    const total=battles.reduce((xp,b)=>xp+recordWeek(s,b,0,at),0)
    assert.equal(total,30)
    assert.equal(s.journey.weekXP,30)
    assert.ok(weekly(s,at).tasks.every(t=>t.done&&t.progress===1))
    const committed=structuredClone(s)
    for(const b of battles)assert.equal(recordWeek(s,b,0,at),0)
    assert.deepEqual(s,committed)
  }
  assert.equal(rotations.size,12)
  assert.equal(seen.size,WEEK_BALANCE.pools.flat().length)
})

test('Partial weekly rewards survive reload and multiple qualifying moves pay only once',()=>{
  let s=newSave()
  s.journey={title:'Skipper',records:{0:true}}
  const before=structuredClone(s),b=relay(),battle=structuredClone(b)
  assert.equal(recordWeek(s,play('guard guard'),0,monday),10)
  s=reload(s)
  assert.equal(recordWeek(s,b,0,monday),20)
  assert.deepEqual(b,battle)
  const after=reload(s)
  assert.equal(recordWeek(s,b,0,monday+week-1),0)
  assert.deepEqual(s,after)
  assert.equal(s.journey.weekXP,30)
  delete after.journey.weekXP
  delete after.journey.week
  assert.deepEqual(after,before)
})

test('Monday UTC rotates exactly at midnight without clearing lifetime XP or paying older weeks again',()=>{
  const s=newSave(),next=monday+week
  assert.equal(recordWeek(s,relay(),0,next-1),30)
  assert.equal(weekly(s,next).key,'2026-12-21')
  assert.ok(weekly(s,next).tasks.every(t=>!t.done))
  assert.equal(recordWeek(s,play(),0,next),0)
  assert.equal(s.journey.weekXP,30)
  assert.equal(recordWeek(s,play('guard guard guard ultimate'),0,next),10)
  const before=structuredClone(s)
  assert.equal(recordWeek(s,relay(),0,next-1),0)
  assert.equal(recordWeek(s,play('guard guard technique tag'),0,monday-7*week),0)
  assert.deepEqual(s,before)
  assert.equal(recordWeek(s,play('guard guard guard ultimate'),0,next+1),0)
  assert.equal(s.journey.weekXP,40)
  assert.equal(recordWeek(s,relay(),0,monday+120*week),30)
  assert.equal(s.journey.weekXP,70)
})

test('Only committed actions in won campaign fights count, including every survivor in Safe passage',()=>{
  const s=newSave(),b=relay()
  s.clears={0:{medals:3,score:1200}}
  const before=structuredClone(s)
  const casualty=play('guard',B.stages[1])
  assert.equal(casualty.status,'won')
  assert.equal(casualty.players[0].hp,0)
  assert.equal(recordWeek(s,casualty,1,monday),0)
  const lost=play('guard',B.stages[11])
  assert.equal(lost.status,'lost')
  assert.equal(recordWeek(s,lost,11,monday),0)
  for(const battle of [lost,{...b,status:'active'},{...b,lesson:{index:0}},
    {...b,stage:B.trials[0]},{...b,stage:dailyStage('2026-12-16')},
    {...b,tactical:false},{...b,moves:[]},{...b,enemies:[{hp:1}]},null]){
    assert.equal(recordWeek(s,battle,0,monday),0)
  }
  for(const index of [-1,1.5,3,'0',undefined])assert.equal(recordWeek(s,b,index,monday),0)
  assert.deepEqual(s,before)
})

test('Malformed weekly fields cannot count as completed goals or propagate invalid XP',()=>{
  for(const weekXP of [-20,1.5,17,'500',null,{},NaN,Number.MAX_SAFE_INTEGER]){
    const s=newSave()
    s.journey={week:{key:'bad date',done:['safe','skill','switch']},weekXP}
    assert.ok(weekly(s,monday).tasks.every(t=>!t.done))
    assert.equal(recordWeek(s,relay(),0,monday),30)
    assert.equal(s.journey.weekXP,30)
  }
  const s=newSave()
  s.journey={week:{key:'2026-12-14',done:['safe','safe','extra']},weekXP:10}
  assert.equal(recordWeek(s,relay(),0,monday),20)
  assert.equal(s.journey.weekXP,30)
  assert.equal(s.journey.week.done.length,3)
  s.journey.week.key='2027-02-29' // Date.parse would normalize this to a future Monday.
  assert.equal(weekly(s,monday).key,'2026-12-14')
  s.journey.week.key='2026-12-14'
  s.journey.week.done='safe'
  assert.ok(weekly(s,monday).tasks.every(t=>!t.done))
})
