import test from 'node:test'
import assert from 'node:assert/strict'
import {quests,puzzleState,solution,solved} from '../src/adventure/story.mjs'
import {encounter} from '../src/adventure/encounters.mjs'

const ids=Object.keys(quests)
const boards=ids.filter(id=>quests[id].kind==='puzzle')
const family=type=>boards.filter(id=>quests[id].puzzle.type===type)

test('Thirty distinct adventures lead from the harbour to the Crown Warden',()=>{
 const group=(prefix,count)=>Array.from({length:count},(_,i)=>prefix+(i+1))
 assert.deepEqual(ids,[...group('m',15),...group('s',10),...group('h',5)])
 assert.equal(boards.length,15)
 for(const key of ['title','intro','outro','objective']){
   const lines=ids.map(id=>quests[id][key].trim())
   assert.ok(lines.every(Boolean))
   assert.equal(new Set(lines).size,ids.length,key)
 }
 assert.match(quests.m1.intro,/Mira.*harbour/)
 assert.match(quests.m15.outro,/Aster answers/)
 assert.equal(new Set(boards.map(id=>JSON.stringify(quests[id].puzzle))).size,boards.length)
 for(const id of ids){
   const q=quests[id]
   assert.equal(q.id,id)
   assert.ok(q.title.length<=22,q.title)
   assert.equal(q.kind,encounter(id)?'battle':'puzzle',id)
   assert.equal(Boolean(q.puzzle),!encounter(id))
 }
})

test('All fifteen puzzles accept a complete replay and reject malformed or partial moves',()=>{
 for(const id of boards){
   const moves=solution(id)
   assert.ok(moves.length>1,id)
   assert.equal(solved(id,moves),true,id)
   for(let i=0;i<moves.length;i++){
     const partial=moves.slice(0,i)
     assert.equal(solved(id,partial),false,id)
     assert.ok(Number.isInteger(puzzleState(id,partial).next))
   }
   for(const n of [NaN,Infinity,-1,0.4,'1',null,undefined,{},true,12])
     assert.equal(solved(id,[...moves,n]),false,id)
   for(const bad of [null,undefined,'',{},new Array(3),{length:1,0:1}])
     assert.equal(solved(id,bad),false,id)
   moves.push(0)
   assert.equal(solved(id,moves),false,id)
   assert.equal(solved(id,solution(id)),true,id)
 }
 for(const id of [null,'__proto__','constructor','m0','m16',['m1'],...ids.filter(id=>encounter(id))]){
   assert.equal(puzzleState(id),null)
   assert.equal(solved(id,solution('m1')),false)
   assert.deepEqual(solution(id),[])
 }
})

test('Each inscription identifies one permutation of its stones',()=>{
 function permutations(a){
   if(a.length===0)return [[]]
   return a.flatMap(first=>permutations(a.filter(i=>i!==first)).map(tail=>[first,...tail]))
 }
 // Convert stone sequences to the position occupied by each named stone.
 const rules={
   m6:([sun,leaf,rain,moon])=>rain===0&&leaf===3&&sun<moon,
   s3:([sun,leaf,rain,moon])=>sun===3&&moon===leaf+1&&rain>moon,
   s8:([sun,leaf,rain,moon,star])=>star===0&&moon===4&&leaf===sun-1&&rain>sun,
   h4:([sun,leaf,rain,moon,star])=>sun===1&&moon<sun&&star===sun+1&&leaf<rain
 }
 for(const id of family('order')){
   const stones=solution(id).map((_,i)=>i)
   const answers=permutations(stones).filter(a=>rules[id](stones.map(n=>a.indexOf(n))))
   assert.deepEqual(answers,[solution(id)],id)
   assert.equal(puzzleState(id,[0,0]).match,false)
 }
})

test('Echo melodies can repeat a bell, and a wrong note never counts as the next step',()=>{
 const lengths=[]
 for(const id of family('echo')){
   const song=solution(id)
   lengths.push(song.length)
   for(const [i,note] of song.entries()){
     const prefix=song.slice(0,i)
     assert.equal(puzzleState(id,prefix).next,note)
     assert.equal(puzzleState(id,[...prefix,(note+1)%4]).match,false)
     assert.equal(solved(id,[...prefix,note,...song.slice(i+1)]),true)
   }
 }
 assert.deepEqual(lengths.sort(),[3,4,5,6])
 assert.ok(solution('s6').some((n,i,a)=>n===a[i+1]))
})

function followClues(id,moves,limit){
 for(let i=0;i<limit;i++){
   const s=puzzleState(id,moves)
   if(s.done)break
   assert.ok(Number.isInteger(s.next),id)
   moves.push(s.next)
 }
 assert.equal(solved(id,moves),true,id)
}

test('Lantern switches only affect direct neighbours and every board can be rescued',()=>{
 for(const id of family('lights')){
   const initial=puzzleState(id).lit
   for(let n=0;n<9;n++){
     const lit=puzzleState(id,[n]).lit
     for(let i=0;i<9;i++){
       const dx=Math.abs(i%3-n%3),dy=Math.abs(Math.floor(i/3)-Math.floor(n/3))
       assert.equal(lit[i]!==initial[i],dx+dy<=1)
     }
     assert.deepEqual(puzzleState(id,[n,n]).lit,initial)
   }
   const layouts=new Set()
   for(let bits=0;bits<512;bits++){
     const taps=initial.map((_,i)=>i).filter(i=>bits&(1<<i))
     layouts.add(puzzleState(id,taps).lit.map(Number).join(''))
     followClues(id,taps,9)
   }
   assert.equal(layouts.size,512,id)
 }
})

test('Channels must connect from spring to flower across every tile and recover after rotations',()=>{
 for(const id of family('water')){
   const {width:w,path}=quests[id].puzzle
   const size=path.length,final=puzzleState(id,solution(id))
   assert.equal(size,3*w)
   assert.deepEqual([...final.wet],path)
   assert.equal(new Set(path).size,size)
   assert.ok(final.start<w&&final.end>=size-w)
   for(const [i,n] of path.entries()){
     const mask=final.tiles[n]
     assert.ok([3,5,6,9,10,12].includes(mask))
     const prev=i?path[i-1]:n-w,next=i===size-1?n+w:path[i+1]
     for(const neighbour of [prev,next]){
       assert.equal(Math.abs((neighbour+w)%w-n%w)+Math.abs(Math.floor(neighbour/w)-Math.floor(n/w)),1)
       assert.ok(mask&(1<<[-w,1,w,-1].indexOf(neighbour-n)))
     }
     assert.equal(solved(id,[...solution(id),n]),false)
     assert.equal(solved(id,[...solution(id),n,n,n,n]),true)
   }
   // Deterministic sample of interrupted games, including corrections.
   let seed=1917
   for(let trial=0;trial<80;trial++){
     const moves=Array.from({length:trial},()=>((seed=(seed*16807)%2147483647)%size))
     followClues(id,moves,3*size)
   }
 }
})
