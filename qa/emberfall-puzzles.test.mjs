import test from 'node:test'
import assert from 'node:assert/strict'
import {book} from '../docs/species.mjs'
import {encounter} from '../src/adventure/encounters.mjs'
import {quests,emberQuests,allQuests,puzzleState,solution,solved} from '../src/adventure/story.mjs'

const ids=Object.keys(emberQuests)
const boards=ids.filter(id=>emberQuests[id].kind==='puzzle')
const family=type=>boards.filter(id=>emberQuests[id].puzzle.type===type)
const battles=['e2','e4','e5','e7','e9','e10','e11','e13','e14','e15','d4','d6','d9','v1','v5']

test('Emberfall keeps a separate 30-quest journal and matches all fifteen captains',()=>{
 const group=(prefix,count)=>Array.from({length:count},(_,i)=>prefix+(i+1))
 assert.deepEqual(ids,[...group('e',15),...group('d',10),...group('v',5)])
 assert.equal(Object.keys(quests).length,30)
 assert.equal(Object.keys(allQuests).length,60)
 assert.deepEqual(ids.filter(id=>!boards.includes(id)),battles)
 assert.equal(new Set(boards.map(id=>JSON.stringify(emberQuests[id].puzzle))).size,15)
 for(const field of ['title','intro','outro','objective']){
   const lines=Object.values(allQuests).map(q=>q[field].trim())
   assert.ok(lines.every(Boolean),field)
   assert.equal(new Set(lines).size,60,field)
 }
 for(const id of ids){
   const q=allQuests[id],fight=encounter(id)
   assert.equal(q,emberQuests[id])
   assert.equal(q.id,id)
   assert.ok(q.title.length<=22,q.title)
   assert.equal(q.kind,fight?'battle':'puzzle',id)
   assert.equal(Boolean(q.puzzle),!fight)
   if(fight)assert.ok(q.intro.includes(book[fight.foes[0]].name),id)
 }
 assert.match(emberQuests.e1.intro,/Emerald Wilds to Emberfall/)
 assert.match(emberQuests.e5.outro,/whistles back/)
 assert.match(emberQuests.e15.intro,/first whistle/)
 assert.match(emberQuests.e15.outro,/Skylark.*Frostspire/)
})

test('Every Emberfall board can be replayed from clues, with bad or partial answers rejected',()=>{
 for(const id of boards){
   const steps=solution(id)
   assert.ok(steps.length>1,id)
   for(const [i,step] of steps.entries()){
     const prefix=steps.slice(0,i)
     assert.equal(solved(id,prefix),false,id)
     assert.equal(puzzleState(id,prefix).next,step,id)
   }
   assert.equal(solved(id,steps),true,id)
   assert.equal(puzzleState(id,steps).next,undefined,id)
   for(const n of [true,NaN,null,undefined,'1',{},Infinity,-1,.25,12])
     assert.equal(solved(id,[...steps,n]),false,id)
   for(const bad of [null,undefined,'',{},new Array(3),{length:1,0:2}])
     assert.equal(solved(id,bad),false,id)
   steps.push(steps[0])
   assert.equal(solved(id,steps),false,id)
   assert.equal(solved(id,solution(id)),true,id)
 }
 for(const id of [null,'__proto__','constructor','e0','v6',['d2'],...battles]){
   assert.deepEqual(solution(id),[])
   assert.equal(puzzleState(id),null)
   assert.equal(solved(id,solution('d2')),false)
 }
})

function rescue(id,taps,limit){
 const moves=taps.slice()
 for(let i=0;i<limit;i++){
   const state=puzzleState(id,moves)
   if(state.done)break
   assert.ok(Number.isInteger(state.next),id)
   moves.push(state.next)
 }
 assert.ok(solved(id,moves),id)
}

test('Each sun mirror board has a single solution and every arrangement can be rescued',()=>{
 assert.deepEqual(family('mirrors'),['e6','e12','d5','v4'])
 assert.equal(puzzleState('d5',solution('d5')).rays[5],15,'Crossing beams pass through each other')
 for(const id of family('mirrors')){
   const {start,end,gems,angles,width}=emberQuests[id].puzzle
   const mirrors=Object.keys(angles).map(Number)
   assert.equal(start%width,0)
   assert.equal(end%width,width-1)
   assert.equal(new Set([...mirrors,...gems]).size,mirrors.length+gems.length)
   for(let n=0;n<12;n++){
     if(mirrors.includes(n))assert.deepEqual(puzzleState(id,[n,n]),puzzleState(id))
     else assert.equal(puzzleState(id,[n]),null)
   }
   const solutions=[]
   for(let mask=0;mask<2**mirrors.length;mask++){
     const taps=mirrors.filter((n,i)=>mask&(1<<i))
     const state=puzzleState(id,taps)
     // Check the rendered compass bits independently of the ray traversal.
     // Rising mirrors reflect N to W or S to E, falling mirrors N to E or S to W.
     for(const [i,ray] of state.rays.entries()){
       const allowed=state.faces[i]===1?[9,6]:state.faces[i]===3?[3,12]:[5,10]
       assert.ok(ray===0||ray===15||allowed.includes(ray),id)
       if(i%width)assert.equal(!!(ray&8),!!(state.rays[i-1]&2),id)
       if(i>=width)assert.equal(!!(ray&1),!!(state.rays[i-width]&4),id)
     }
     assert.ok(state.rays[start]&8)
     assert.equal(state.exit,!!(state.rays[end]&2))
     assert.equal(state.count,gems.filter(n=>state.rays[n]).length)
     assert.equal(state.done,state.exit&&state.count===gems.length)
     if(state.done)solutions.push(taps)
     rescue(id,taps,mirrors.length)
   }
   assert.deepEqual(solutions,[solution(id).sort((a,b)=>a-b)])
 }
})

test('Each of the three written riddles has exactly one valid stone order',()=>{
 const rules={
   d1:([sun,leaf,rain,moon,star])=>moon===2&&star===leaf+1&&sun===4,
   e8:([sun,leaf,rain,moon,star])=>rain===star+1&&moon===2&&leaf===4&&leaf===sun+1,
   d7:([sun,leaf,rain,moon,star])=>leaf===1&&sun===leaf+1&&rain===4&&star>sun
 }
 function permutations(stones){
   if(!stones.length)return [[]]
   return stones.flatMap(n=>permutations(stones.filter(s=>s!==n)).map(rest=>[n,...rest]))
 }
 const stones=[0,1,2,3,4],orders=permutations(stones)
 for(const id of family('order')){
   const valid=orders.filter(order=>rules[id](stones.map(n=>order.indexOf(n))))
   assert.deepEqual(valid,[solution(id)],id)
   for(const order of orders)assert.equal(solved(id,order),valid.includes(order),id)
 }
})

test('The glass bells accept each repeated note and reject wrong notes at any step',()=>{
 assert.deepEqual(solution('d2'),[3,0,1,1,2])
 for(const id of family('echo')){
   const tune=solution(id)
   for(const [i,note] of tune.entries()){
     const wrong=tune.slice()
     wrong[i]=(note+1)%4
     assert.equal(puzzleState(id,wrong).match,false)
     assert.equal(solved(id,wrong),false)
     assert.equal(puzzleState(id,wrong.slice(0,i)).next,note)
   }
 }
})

test('All gauge and furnace light patterns can be recovered',()=>{
 assert.equal(puzzleState('e3').lit.filter(Boolean).length,1)
 for(const id of family('lights')){
   const layouts=new Set()
   for(let mask=0;mask<512;mask++){
     const taps=Array.from({length:9},(_,i)=>i).filter(i=>mask&(1<<i))
     layouts.add(puzzleState(id,taps).lit.map(Number).join(''))
     rescue(id,taps,9)
   }
   assert.equal(layouts.size,512,id)
 }
})

test('Every glass and coral channel carries water across the whole board',()=>{
 assert.deepEqual([...puzzleState('e1',solution('e1')).wet],[2,1,0,3,4,5,8,7,6])
 for(const id of family('water')){
   const {path,width}=emberQuests[id].puzzle
   const steps=solution(id),final=puzzleState(id,steps)
   assert.equal(path.length,3*width)
   assert.deepEqual([...final.wet],path)
   assert.ok(final.start<width&&final.end>=2*width)
   for(const n of path){
     assert.equal(solved(id,[...steps,n]),false)
     assert.equal(solved(id,[...steps,n,n,n,n]),true)
   }
   for(let mask=0;mask<2**path.length;mask++)
     rescue(id,path.filter(n=>mask&(1<<n)),3*path.length)
 }
})
