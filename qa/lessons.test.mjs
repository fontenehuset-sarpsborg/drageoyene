import test from 'node:test'
import assert from 'node:assert/strict'
import {BALANCE as B, act, dragon, guardianState, newSave} from '../docs/game.mjs'
import {lessonHint, startLesson} from '../docs/lessons.mjs'

function island(){
  const s=newSave()
  s.clears=Object.fromEntries(B.stages.map((_,i)=>[i,{medals:3,score:1000}]))
  s.sites=[{t:B.academy.building,x:11,y:11,l:1}]
  s.hatched=B.dragons.filter(d=>d.recipe).map(d=>d.id)
  s.genes={}
  for(const {id} of B.dragons){
    const wild=id+'~7'
    s.hatched.push(wild)
    s.genes[wild]={tier:4,name:'Sparring pupil'}
    s.levels[wild]=B.maxLevel
  }
  return s
}

const routes=[
  ['guard','guard','technique','tag'],
  ['attack','skill'],
  ['attack','attack','guard','ultimate']
]
function play(b,step){
  const move=typeof step==='string'?step==='tag'?{type:step,index:1}:{type:step}:step
  assert.equal(b.status,'active')
  assert.ok(lessonHint(b))
  const turn=b.turn
  assert.ok(act(b,move),JSON.stringify(move))
  assert.equal(b.turn,turn+1)
  return b.status
}
function reject(b,move){
  const before=structuredClone(b)
  assert.equal(act(b,move),false)
  assert.deepEqual(b,before)
}

test('An active Academy, a valid course and an owned student are required',()=>{
  const s=newSave()
  assert.equal(startLesson(s,'ember',0),null)
  s.sites=[{t:B.academy.building,stored:true}]
  assert.equal(startLesson(s,'ember',0),null)
  s.sites[0].stored=false
  for(const id of ['jade','ember~8','unknown','__proto__',undefined])assert.equal(startLesson(s,id,1),null)
  for(const index of [-1,3,0.5,'0',undefined,null,NaN])assert.equal(startLesson(s,'ember',index),null)
})

test('Every species and Wild student can pass all drills with ordinary timing and replay the same turns',()=>{
  const s=island(),before=structuredClone(s)
  for(const d of B.dragons)for(const id of [d.id,d.id+'~7']){
    for(const [index,route] of routes.entries()){
      const b=startLesson(s,id,index)
      assert.equal(b.stage.region,'Academy')
      assert.ok(b.tactical)
      assert.equal(b.players[0].id,id)
      assert.equal(b.players[0].max,B.academy.student.hp)
      assert.equal(b.players[0].atk,B.academy.student.atk)
      assert.equal(b.players[0].focus,B.academy.lessons[index].focus)
      if(index===0)assert.notEqual(d.element,dragon(b.players[1].id).element)
      if(index===2)assert.equal(d.element,dragon(b.enemies[0].id).element)
      for(const step of route)play(b,step)
      assert.equal(b.status,'won',id+' '+b.stage.name)
      assert.ok(lessonHint(b))
      reject(b,{type:'guard'})
      const replay=startLesson(s,id,index)
      for(const m of JSON.parse(JSON.stringify(b.moves)))play(replay,m)
      assert.deepEqual(replay,b)
    }
  }
  assert.deepEqual(s,before,'practice must not touch the island or invent a reward')
})

test('Rejected moves cost no turns, and waiting past the action budget fails the drill',()=>{
  for(const [index,course] of B.academy.lessons.entries()){
    const b=startLesson(island(),'ember',index)
    reject(b,{type:'ultimate'})
    reject(b,{type:'attack',target:1})
    reject(b,{type:'move'})
    for(let n=0;n<course.target;n++)play(b,'guard')
    assert.equal(b.status,'lost')
    assert.ok(lessonHint(b))
    reject(b,{type:'attack'})
  }
})

test('Element Relay checks the student mark and the incoming Tag hit, not a switch or a bare Tag',()=>{
  const s=island()
  for(const route of [
    ['guard','attack','attack','tag'],
    ['guard','guard','technique',{type:'switch',index:1}],
    [{type:'switch',index:1},'guard','technique',{type:'tag',index:0}]
  ]){
    const b=startLesson(s,'ember',0)
    if(typeof route[0]==='object')b.players[1].focus=1 // Deliberately enable a reversed relay.
    for(const step of route)play(b,step)
    assert.equal(b.status,'lost')
  }
  const b=startLesson(s,'ember',0)
  for(const step of ['attack','technique','guard','tag'])play(b,step)
  assert.equal(b.status,'won')
  assert.ok(b.events.some(event=>event.combo?.name==='Steam Burst'))
})

test('Break the Cage awards a real signature interrupt on the last warning turn',()=>{
  const s=island()
  for(const type of ['skill','technique','attack']){
    const b=startLesson(s,'brook',1)
    assert.equal(guardianState(b).remaining,2)
    play(b,'guard')
    assert.equal(guardianState(b).remaining,1)
    play(b,type)
    assert.equal(b.status,type==='skill'?'won':'lost')
    assert.equal(b.events.some(e=>e.interrupted==='Briar Cage'),type==='skill')
    assert.equal(b.events.some(e=>e.guardian==='Briar Cage'),type!=='skill')
  }
})

test('Final Blow requires a direct ultimate KO, not a basic hit, a burn tick or an early ultimate',()=>{
  const s=island()
  for(const last of ['attack','guard']){
    const b=startLesson(s,'brook',2)
    for(const step of ['attack','attack','attack',last])play(b,step)
    if(last==='guard')play(b,'attack')
    assert.equal(b.enemies[0].hp,0)
    assert.equal(b.status,'lost')
  }
  const miss=startLesson(s,'brook',2)
  for(const step of ['guard','guard','guard','ultimate'])play(miss,step)
  assert.ok(miss.enemies[0].hp>0)
  assert.equal(miss.status,'lost')
  const tick=startLesson(s,'brook',2)
  for(const step of ['guard','guard','guard'])play(tick,step)
  tick.enemies[0].hp=48
  tick.enemies[0].burning={turns:1,damage:10}
  play(tick,'ultimate')
  assert.equal(tick.enemies[0].hp,0)
  assert.equal(tick.status,'lost')
  const finalTurn=startLesson(s,'brook',2)
  for(const step of ['attack','attack','guard','guard',{type:'ultimate',precision:'perfect'}])play(finalTurn,step)
  assert.equal(finalTurn.turn,finalTurn.stage.target)
  assert.equal(finalTurn.status,'won')
})
