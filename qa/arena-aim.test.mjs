import {test} from 'node:test'
import assert from 'node:assert/strict'
import {ids,start,moves,arenas,preview} from '../docs/lab/arena/rules.mjs'
import {project,alternatives} from '../docs/lab/arena/aim.mjs'
import {accepts,recipients} from '../docs/lab/arena/matchups.mjs'

test('Holding a spell compares separate primary hits. Aiming shows exactly one cast',()=>{
 let n=0
 for(const id of ids)for(const arena of arenas.keys()){
   const squad=[id,...ids.filter(i=>i!==id).slice(0,2)]
   const state=start(squad,arena)
   state.teams[0][0].focus=3
   const snapshot=structuredClone(state)
   for(const move of moves){
     const choices=alternatives(state,0,move)
     for(const [target,{option,rows,plan}] of choices.entries()){
       const expected=preview(state,{actor:0,target,move})
       assert.deepEqual(plan,expected)
       const [beat]=expected.beats
       assert.equal(option.role,'option')
       assert.deepEqual({...option,role:'primary'},rows[1][target])
       for(const [i,u] of state.teams[1].entries()){
         const row=rows[1][i]
         assert.equal(row.hp,beat.after.teams[1][i].hp)
         assert.equal(row.loss,u.hp-row.hp)
         assert.equal(row.role==='primary',i===target)
         assert.equal(row.factor!==null,!!row.loss)
       }
       assert.ok(rows[0].every(r=>!r.loss),'No counter on the forecast bars')
       n++
     }
   }
   assert.deepEqual(state,snapshot)
 }
 assert.equal(n,396)
})

test('Stripes use actual HP lost including shields, overkill and Dodge',()=>{
 const s=start()
 const foes=s.teams[1]
 foes[0].ward=55
 foes[1].hp=2
 foes[2].dodge=true
 const [ward,ko,dodge]=alternatives(s,0,'skill').map(x=>x.option)
 assert.ok(ward.loss>0&&ward.loss<41)
 assert.equal(ward.factor,1.45)
 assert.equal(ko.loss,2)
 assert.equal(ko.hp,0)
 assert.equal(dodge.status,'Dodge')
 assert.equal(dodge.loss,0)
 assert.equal(dodge.factor,null)
 foes[1].hp=0
 const dead=alternatives(s,0,'skill')[1]
 assert.equal(dead.plan,null)
 assert.equal(dead.option.role,'none')
})

test('A chain respects a different defense on each reserve and retargets independently',()=>{
 const s=start()
 const a=alternatives(s,2,'skill')
 assert.deepEqual(a[1].rows[1].map(x=>x.loss),[0,40,18])
 assert.deepEqual(a[2].rows[1].map(x=>x.loss),[0,16,44])
 s.teams[1][2].dodge=true
 const rows=alternatives(s,2,'skill')[1].rows[1]
 assert.equal(rows[2].role,'secondary')
 assert.equal(rows[2].status,'Dodge')
 assert.equal(rows[2].loss,0)
})

test('Support and healing exclude unrelated burn upkeep and the next enemy action',()=>{
 const s=start(['brook','fern','voltclaw'])
 const allies=s.teams[0]
 allies[0].hp-=40
 Object.assign(allies[2],{burn:7,ticks:2})
 const ward=alternatives(s,1,'skill')[0]
 assert.deepEqual(ward.rows[0].map(x=>x.status),['Ward','Ward','Ward'])
 assert.equal(ward.rows[0][2].hp,allies[2].hp)
 assert.equal(ward.plan.beats[0].after.teams[0][2].hp,allies[2].hp-7)
 const heal=alternatives(s,0,'skill')[0]
 assert.deepEqual(heal.rows[0].map(x=>x.gain),[14,0,0])
 assert.equal(heal.rows[0][2].status,'Cleanse')
 allies[0].hp=1
 s.teams[1][0].mark='Water'
 Object.assign(allies[0],{burn:5,ticks:1})
 const bloom=alternatives(s,1,'skill')[0]
 const cast=bloom.plan.beats[0]
 assert.equal(cast.combo,'Bloom')
 assert.equal(project(s,cast)[0][0].hp,11)
 assert.equal(cast.after.teams[0][0].hp,6)
})

test('A status-only reserve can resist Haze and still take a separate Flashover hit',()=>{
 const s=start(['ashdrift','fern','voltclaw'],1)
 s.teams[0][0].focus=3
 const effect=alternatives(s,0,'ultimate')[0].rows[1]
 assert.deepEqual(effect.map(r=>r.role),['primary','secondary','blocked'])
 assert.deepEqual(effect.map(r=>r.status),['Haze','Haze','No Haze'])
 assert.equal(effect[1].loss+effect[2].loss,0)
 s.teams[1][0].mark='Fire'
 const flash=alternatives(s,0,'ultimate')[0].rows[1]
 assert.ok(flash[2].loss>0)
 assert.equal(flash[2].role,'secondary')
 assert.equal(flash[2].status,'No Haze')
 assert.equal(flash[1].status,'Haze')
})

test('A type rule checks all elements before choosing the weakest eligible reserve',()=>{
 const team=start(['cinderwing','ember','ashdrift']).teams[0]
 team[0].hp=1
 team[1].hp=2
 const only=['Fire'],except=['Smoke']
 assert.equal(accepts(team[0],{only}),true)
 assert.equal(accepts(team[0],{only,except}),false)
 assert.deepEqual(recipients(team,2,{mode:'weakest',filter:{only,except}}),[1])
 assert.deepEqual(recipients(team,1,{mode:'all',filter:{only:['Smoke']}}),[0,2])
 team[1].hp=0
 assert.deepEqual(recipients(team,2,{mode:'weakest',filter:{only,except}}),[])
})
