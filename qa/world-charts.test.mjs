import test from 'node:test'
import assert from 'node:assert/strict'
import {ids} from '../docs/species.mjs'
import {families,clueAt,remaining,complete} from '../docs/star-charts.mjs'
import {record,readStarfall,residents} from '../docs/starfall.mjs'
import {countPages} from '../docs/field-guide.mjs'
import {trails} from '../docs/trails.mjs'

const DAY=86400000,now=Date.UTC(2026,11,20,12)
const all=()=>readStarfall({book:Object.fromEntries(residents.map(id=>[id,2])),
 traces:Object.fromEntries(Object.entries(trails).map(([id,steps])=>[id,steps.length]))})
const enter=log=>record(log,{event:'stargaze'},now)
const answer=(log,i,id,time=now)=>record(log,{event:'identify',value:i,id},time)
test('Thirteen optional charts cover each page exactly once. All pages can be found before the calendar opens',()=>{
 assert.deepEqual(families.flat().sort(),[...ids].sort())
 assert.equal(families.length,13)
 assert.equal(countPages(all()),50)
 assert.equal(all().charts,undefined)
 const a=enter(all())
 assert.equal(remaining(a.charts,0,now),0)
 assert.equal(remaining(a.charts,1,now),7)
 assert.deepEqual(enter(a),a)
 assert.deepEqual(answer(a,1,clueAt(a.charts,1),now+6*DAY),a)
 assert.equal(answer(a,1,clueAt(a.charts,1),now+7*DAY).charts.lights[1],1)
})
test('Each constellation requires the matching observations and field notes. A long break keeps all past weeks playable',()=>{
 const fresh=enter(null)
 assert.deepEqual(answer(fresh,0,clueAt(fresh.charts,0)),fresh)
 let log=enter(all())
 const later=now+180*DAY
 for(const [i,group] of families.entries()){
   const todo=new Set(group)
   while(todo.size){
     const id=clueAt(log.charts,i)
     assert.ok(todo.delete(id))
     assert.deepEqual(answer(log,i,group.find(k=>k!==id),later),log)
     log=readStarfall(JSON.parse(JSON.stringify(answer(log,i,id,later))))
   }
   assert.equal(complete(log.charts,i),true)
   assert.equal(clueAt(log.charts,i),null)
   assert.deepEqual(answer(log,i,null,later),log)
   log=record(log,{event:'display',value:i},later)
   assert.equal(log.charts.active,i)
 }
 assert.equal(countPages(log),50)
 assert.deepEqual(log.traces,all().traces)
 assert.equal(record(log,{event:'display',value:null}).charts.active,null)
 const restored=readStarfall({...log,book:{},traces:{}})
 assert.deepEqual(restored.charts.lights,{})
 assert.equal(restored.charts.active,null)
})
test('The profile owns the clock. Invalid chart selections and future answers cannot grant a sky',()=>{
 const log=enter(all())
 for(const value of [-1,13,0.5,'1',true,{},['0'],'__proto__']){
   assert.deepEqual(answer(log,value,'ember'),log)
   assert.deepEqual(record(log,{event:'display',value}),log)
 }
 assert.deepEqual(record(log,{event:'display',value:0}),log)
 assert.deepEqual(record(log,{event:'stargaze',since:0}),log)
 assert.equal(readStarfall({charts:{since:'0',active:1}}).charts,undefined)
})
