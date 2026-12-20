import test from 'node:test'
import assert from 'node:assert/strict'
import {honors,assistPoints} from '../docs/lab/arena/honors.mjs'
import {start,preview,resolve} from '../docs/lab/arena/rules.mjs'
import {advanceCast,duration} from '../src/lab/arena/feel.mjs'

const move=(actor,move,target)=>({actor,move,target})
const score=(s,...beats)=>honors(s.teams[0].map(u=>u.id),[{beats}])
const row=(rows,id)=>rows.find(r=>r.id===id)

test('The Storm opener credits the marker and counts every HP only once',()=>{
 const s=start(['brook','voltclaw','ember'])
 const mark=preview(s,move(0,'mark',1))
 const shock=preview(mark.after,move(1,'skill',1))
 const rows=score(s,...mark.beats,...shock.beats)
 assert.equal(rows[0].id,'voltclaw')
 assert.equal(rows[0].criticals,1)
 assert.equal(rows[0].points,66+34)
 assert.equal(rows[1].dealt,17)
 assert.equal(rows[1].points,17+assistPoints)
 assert.equal(rows[2].points,0)
})
test('A defender receives credit for saved HP and reflection. Healing stops at full HP',()=>{
 const s=start(['fern','brook','voltclaw'])
 const thorns=preview(s,move(0,'signature',1))
 const rain=preview(thorns.after,move(1,'signature',1))
 const rows=score(s,...thorns.beats,rain.beats[0])
 assert.equal(rows[0].saved,16)
 assert.equal(rows[0].dealt,22)
 assert.equal(rows[0].points,38)
 assert.equal(rows[1].healed,8)
 assert.equal(rows[1].saved,0)
 assert.equal(rows[1].points,8)
})
test('Stacked shields credit their owners in order. Lethal overkill earns no protection',()=>{
 const s=start(['fern','brook','voltclaw'])
 const target=s.teams[0][2]
 Object.assign(target,{ward:30,wardBy:'fern',veil:45,veilBy:'brook'})
 const hit=()=>resolve(s,1,move(1,'skill',2))
 const guarded=hit()
 const rows=score(s,guarded)
 target.veil=target.ward=0
 const clean=hit()
 const final=b=>b.after.teams[0][2].hp
 assert.equal(rows.reduce((a,r)=>a+r.saved,0),final(guarded)-final(clean))
 assert.ok(rows[0].saved>0&&rows[1].saved>0)
 Object.assign(target,{hp:1,ward:30,veil:45})
 assert.equal(score(s,hit()).reduce((a,r)=>a+r.points,0),0)
})
test('Burn and Poison keep their source through a mirror match and a Stun',()=>{
 const s=start(['ashdrift','cinderwing','voltclaw'])
 const poison=resolve(s,0,move(0,'signature',2))
 const flame=resolve(poison.after,0,move(1,'signature',2))
 const stun=resolve(flame.after,0,move(2,'signature',0))
 const before=score(s,poison,flame)
 const rows=score(s,poison,flame,stun)
 assert.equal(row(rows,'ashdrift').dealt-row(before,'ashdrift').dealt,9)
 assert.equal(row(rows,'cinderwing').dealt-row(before,'cinderwing').dealt,12)
 assert.equal(row(rows,'voltclaw').assists,1)
 const cast=resolve(s,1,move(1,'signature',1))
 const hurt=resolve(cast.after,0,move(1,'attack',0))
 assert.equal(row(score(s,cast,hurt),'ashdrift').dealt,0)
})
test('Ties are stable. Simultaneous KOs count only actual HP removed',()=>{
 const names=['voltclaw','fern','nightbolt'],s=start(names)
 assert.deepEqual(honors(names,[]).map(r=>r.id),names)
 for(const team of s.teams)team.forEach((u,i)=>u.hp=+(i===0))
 Object.assign(s.teams[1][0],{thorns:22,thornsBy:'fern'})
 const last=preview(s,move(0,'attack',0))
 assert.equal(last.after.winner,2)
 const rows=score(s,...last.beats)
 assert.deepEqual(rows.map(r=>r.points),[1,0,0])
})
test('All cast timelines make contact once even across a hitch or motion change',()=>{
 for(const move of ['mark','skill','attack','signature','ultimate'])for(const speed of [1,2])
 for(const low of [true,false])for(const step of [1/60,.12]){
   const cast={beat:{move,critical:true},p:0,hit:false}
   let contacts=0,frames=0
   while(cast.p<1&&frames<150){
     const prev=cast.p
     if(advanceCast(cast,step,speed,low)){
       contacts++
       assert.ok(prev<.57&&cast.p>=.57)
       if(!low){
         const held=cast.p
         assert.equal(advanceCast(cast,.01,2,false),false)
         assert.equal(cast.p,held)
       }
     }
     assert.ok(cast.p>=prev-1e-8)
     frames++
   }
   assert.equal(contacts,1)
   assert.equal(cast.p,1)
 }
 const cast={beat:{move:'ultimate'},p:.56,hit:false}
 assert.equal(advanceCast(cast,duration('ultimate',false)*.02,1,false),true)
 assert.equal(advanceCast(cast,.12,2,true),false)
 assert.equal(cast.p,1)
})
