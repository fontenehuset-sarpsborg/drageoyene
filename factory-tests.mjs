import {test} from 'node:test'
import assert from 'node:assert/strict'
import {BALANCE as B,dragon,unlocked,newSave,startPair,nestJobs,hatch,createBattle,act} from './docs/game.mjs'
import {traits,tiers,rarity,coat} from './docs/traits.mjs'
import {prepare,feed} from './docs/care.mjs'

const wave='puff sprig flint ribbon coral acorn candle squall glacier orchid comet eclipse'.split(' ').map(dragon)
const recipes=B.dragons.filter(d=>d.recipe)
function progress(wins){
 const s=newSave()
 for(let i=0;i<wins;i++)s.clears[i]={score:10,medals:1}
 return s
}

test('Collection catalog has unique names, unordered recipes and reachable parents',()=>{
 for(const key of ['name','id','skill'])assert.equal(new Set(B.dragons.map(d=>d[key])).size,B.dragons.length,key)
 assert.equal(new Set(recipes.map(d=>[...d.recipe].sort().join('/'))).size,recipes.length)
 const reachable=new Set(B.dragons.filter(d=>!d.recipe).map(d=>d.id))
 for(const d of recipes){
  assert.equal(d.recipe.length,2)
  assert.ok(d.unlock<=B.stages.length)
  assert.ok(d.recipe.every(id=>reachable.has(id)&&dragon(id).unlock<=d.unlock),d.name)
  assert.ok(d.recipe.some(id=>dragon(id).element===d.element))
  reachable.add(d.id)
 }
 assert.deepEqual(new Set(wave.map(d=>rarity(d.id))),new Set(tiers))
 for(const e of B.elements)assert.equal(wave.filter(d=>d.element===e).length,3)
})

test('Breed at the advertised gate, hatch after an hour, feed and use a skill',()=>{
 for(const d of wave){
  assert.ok(d.lore?.endsWith('.'))
  if(d.unlock)assert.equal(startPair(progress(d.unlock-1),d.id,0),false)
  const s=progress(d.unlock)
  assert.ok(startPair(s,d.id,0),d.name)
  assert.equal(hatch(s,d.id,3599999),false)
  assert.ok(hatch(s,d.id,3600000))
  assert.equal(s.food,B.care.startFood)
  prepare(s)
  assert.equal(s.homes[d.id],-1)
  assert.ok(feed(s,d.id,true))
  const b=createBattle(B.stages[0],[d.id],s.levels)
  assert.equal(b.players[0].hp,d.hp+B.levelHp)
  for(const type of ['guard','guard','skill'])assert.ok(act(b,{type}))
  assert.ok(b.enemies[0].hp<b.enemies[0].max)
 }
})

test('Every recipe can share one save and survive offline collection in reverse order',()=>{
 const s=progress(B.stages.length)
 recipes.forEach((d,i)=>assert.ok(startPair(s,d.id,i*B.phaseMs)))
 const t=JSON.parse(JSON.stringify(s)),now=(recipes.length+1)*B.phaseMs
 assert.equal(nestJobs(t,now).length,recipes.length)
 for(const d of [...recipes].reverse())assert.ok(hatch(t,d.id,now))
 assert.equal(unlocked(t).length,B.dragons.length)
 assert.equal(nestJobs(t,now).length,0)
})

test('Each species draws three looks with a distinct marking and actual hue shift',t=>{
 const paths=new Set()
 const ctx={drawImage(){},getImageData(){return {data:new Uint8ClampedArray([220,102,10,255])}},
   putImageData(p){this.pixel=p.data},save(){},restore(){},translate(){},scale(){},stroke(){},fill(){}}
 const prior=[globalThis.document,globalThis.Path2D]
 t.after(()=>{[globalThis.document,globalThis.Path2D]=prior})
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 globalThis.Path2D=class{constructor(path){assert.match(path,/^M/);paths.add(path)}}
 for(const d of B.dragons){
  const id=d.id
  assert.ok(traits[id][1]&&traits[id][2])
  for(let style=0;style<3;style++){
   ctx.pixel=null
   coat(id,{},[0,0,1,1],style)
   if(style===2)assert.notDeepEqual([...ctx.pixel],[220,102,10,255])
   else assert.equal(ctx.pixel,null)
  }
 }
 assert.equal(paths.size,B.dragons.length)
})
