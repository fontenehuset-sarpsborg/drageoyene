import {test} from 'node:test';
import assert from 'node:assert/strict';
import {BALANCE as B,clearField,createBattle,act,dragon,multiplier,dailyStage,DAILY_TEAM,result,newSave,migrateGrowth,claim,unlocked,startPair,eggPhase,hatch} from './docs/game.mjs';
import {orders,play as playTactically,policies} from './qa/identity-balance.mjs'
export function play(b){if(b.stage.region!=='Daily Arena')b.tactical=true;while(b.status==='active'){let p=b.players[b.p],e=b.enemies[b.e],m=multiplier(dragon(p.id).element,dragon(e.id).element),best=b.players.map((x,i)=>({i,v:x.hp>0?x.atk*multiplier(dragon(x.id).element,dragon(e.id).element):0})).sort((a,b)=>b.v-a.v)[0];let move=best.i!==b.p&&best.v>p.atk*m*1.35?{type:'switch',index:best.i}:p.focus>=2?{type:'skill'}:(b.turn+1)%3===0&&p.hp<45?{type:'guard'}:{type:'attack'};act(b,move)}return b}
test('element cycle and illegal action checks',()=>{assert.equal(multiplier('Fire','Nature'),B.advantageous);assert.equal(multiplier('Nature','Fire'),B.disadvantaged);let b=createBattle(B.stages[0],DAILY_TEAM);assert.equal(act(b,{type:'skill'}),false);assert.equal(act(b,{type:'switch',index:20}),false);assert.equal(act(b,{type:'guard'}),true);assert.equal(b.players[0].focus,1);assert.equal(b.turn,1)});
test('all 365 daily seeds are winnable with a simple strategy',()=>{for(let i=0;i<365;i++){let date=new Date(Date.UTC(2026,0,i+1)).toISOString().slice(0,10),b=play(createBattle(dailyStage(date),DAILY_TEAM));assert.equal(b.status,'won',date);let replay=createBattle(dailyStage(date),DAILY_TEAM);for(let m of b.moves)assert.ok(act(replay,m));assert.deepEqual(result(replay),result(b))}});
import {capacity,residents,moveIn,feed,plant,harvest,FARM,prepare,serving,cropStatus} from './docs/care.mjs'
test('The newest recruit can finish each stage on the starter ration and first wins alone',()=>{
 const s=newSave()
 const relay=policies.find(p=>p.name==='Relay')
 for(let i=0;i<B.stages.length;i++){
   const u=unlocked(s).filter(x=>!x.recipe),team=[u[0].id,u[1].id,u.at(-1).id]
   let id
   while((id=team.filter(id=>!serving(s,id).max&&serving(s,id).total<=s.food)
     .sort((a,b)=>serving(s,a).level-serving(s,b).level)[0]))assert.ok(feed(s,id,true))
   let b=play(createBattle(B.stages[i],team,s.levels))
   // On a loss, try changing the lead and using tactical moves before earning any more food.
   for(const order of orders(team)){
     if(b.status==='won')break
     b=playTactically({...s,team:order,sites:[]},B.stages[i],relay).b
   }
   assert.equal(b.status,'won',B.stages[i].name);assert.ok(claim(s,i,b)>0)
   assert.ok(s.food>=0)
   // Test a starter replay on a copy, keeping the main run free of repeat rewards.
   const replay=structuredClone(s),easy=play(createBattle(B.stages[0],team,s.levels))
   assert.equal(easy.status,'won')
   assert.ok(claim(replay,0,easy)>0)
   assert.equal(replay.food,s.food+B.progression.replayFood[0])
 }
 assert.equal(Object.keys(s.clears).length,12)
 assert.ok(unlocked(s).some(d=>d.id==='star'))
})
test('locked recipes, no duplicate unlock, no reward for defeat',()=>{let s=newSave();assert.equal(hatch(s,'jade'),false);let b=createBattle(B.stages[0],DAILY_TEAM);assert.equal(claim(s,0,b),0);assert.equal(s.coins,90)});
test('Clearing costs once and never overwrites an existing building',()=>{
 const s=newSave()
 assert.equal(clearField(s,0),true)
 assert.equal(clearField(s,0),false)
 assert.equal(s.coins,80)
 s.sites={8:{t:1,l:1}}
 assert.equal(clearField(s,8),false)
 s.sites={};s.coins=24
 assert.equal(clearField(s,8),false)
 assert.equal(s.coins,24)
 s.coins=25
 assert.equal(clearField(s,8),true)
 assert.equal(s.coins,0)
 assert.equal(clearField({coins:90},0),false)
})
import {portraits,buildings} from './docs/atlas.mjs'
test('Both phases survive reloading and cannot be claimed early or twice',()=>{
 let s=newSave()
 assert.equal(startPair(s,'jade',0),false)
 assert.equal(startPair(s,'sunroot',0),true)
 assert.equal(startPair(s,'sunroot',10),false)
 s=JSON.parse(JSON.stringify(s))
 for(const [sec,phase] of [[0,'Breeding'],[1799,'Breeding'],[1800,'Hatching'],[3599,'Hatching'],[3600,'Ready']]){
  assert.equal(eggPhase(s,sec*1000).name,phase)
  if(sec<3600)assert.equal(hatch(s,'sunroot',sec*1000),false)
 }
 assert.equal(hatch(s,'jade',3600000),false)
 assert.ok(hatch(s,'sunroot',3600000))
 assert.equal(hatch(s,'sunroot',3600000),false)
 assert.equal(eggPhase(s),null)
 assert.ok(hatch({...newSave(),egg:'sunroot'},'sunroot'))
})
test('All species have unique portraits and valid parents, all plots have art',()=>{
 const ids=B.dragons.map(d=>d.id)
 assert.deepEqual(Object.keys(portraits).sort(),ids.sort())
 assert.equal(new Set(Object.values(portraits).map(x=>x.join())).size,ids.length)
 for(const d of B.dragons)if(d.recipe){
  assert.equal(new Set(d.recipe).size,2)
  assert.ok(d.recipe.every(id=>ids.includes(id)&&id!==d.id))
 }
 assert.ok(B.plots.every((_,i)=>buildings[i]))
})
import {traits,rarity,tiers} from './docs/traits.mjs'
test('Every species has a distinct marking and palette, a tier, and valid rig pivots',()=>{
 const ids=B.dragons.map(d=>d.id)
 assert.deepEqual(Object.keys(traits).sort(),ids.sort())
 assert.deepEqual(new Set(ids.map(rarity)),new Set(tiers))
 for(const key of [1,2])assert.equal(new Set(ids.map(id=>traits[id][key])).size,ids.length)
 for(const id of ids){
  const values=traits[id]
  assert.ok(values.slice(5,11).every(x=>x>0&&x<1))
  assert.ok(values[11]>0)
  if(values[0]>=2)assert.ok(values[12])
 }
})
test('Looks have no effect on combat and survive a save round trip',()=>{
 const s=newSave(),before=createBattle(B.stages[0],s.team,s.levels)
 s.looks={ember:2,fern:1}
 const loaded=JSON.parse(JSON.stringify(s))
 assert.deepEqual(loaded.looks,s.looks)
 assert.deepEqual(createBattle(B.stages[0],loaded.team,loaded.levels),before)
})
import {cells,initialize,blocked,reason,place,unlock,storeItems,swap,findSpace,purchaseAction,moveGroup,groupPlan} from './docs/land.mjs'
function townSave(wins=0){
 const s=newSave()
 for(let i=0;i<wins;i++)s.clears[i]={score:10,medals:1}
 initialize(s);return s
}
test('Old plots preserve every index, level, cleared obstacle and breeding clock',()=>{
 const s=newSave()
 delete s.debris
 s.sites=Array.from({length:9},(_,i)=>({t:i===4?0:1,l:1+i%3}))
 s.pairedAt=123;s.egg='sunroot'
 initialize(s)
 const copy=structuredClone(s)
 initialize(s)
 assert.deepEqual(copy,s)
 assert.equal(s.pairedAt,123)
 for(let i=0;i<9;i++){
  assert.equal(s.sites[i].l,1+i%3)
  assert.equal(blocked(s,s.sites[i],[i]),'')
 }
 assert.equal(s.coins,90)
})
test('New game, bounds, obstacles, collisions, duplicate buildings and exact price',()=>{
 const s=townSave()
 const i=s.sites.length
 assert.equal(cells.size,278)
 for(const [x,y] of [[-2,0],[11,14],[8,10],[30,6],[7,9]]){
   assert.equal(place(s,{t:1,x,y}),false)
   assert.equal(s.coins,90)
 }
 assert.ok(purchaseAction(s,0,'clear'))
 assert.ok(!purchaseAction(s,0,'clear'))
 assert.ok(place(s,{t:1,x:8,y:10,l:3}))
 assert.equal(s.coins,50)
 assert.equal(s.sites[i].l,1)
 assert.ok(!place(s,{t:1,x:14,y:10}))
 assert.ok(!purchaseAction(s,i,'upgrade'))
 s.coins=65
 assert.ok(purchaseAction(s,i,'upgrade'))
 assert.ok(storeItems(s,[i]))
 assert.ok(!storeItems(s,[4]))
 assert.ok(place(s,{t:1,x:14,y:10},i))
 assert.equal(s.sites[i].l,2)
 assert.equal(s.coins,0)
})
test('Expansion requires wins and coins, unlocks just once and accepts free cross-island moves',()=>{
 const s=townSave(3);s.coins=280
 assert.ok(!unlock(s,1))
 s.clears[3]={}
 assert.ok(unlock(s,1))
 assert.ok(!unlock(s,1))
 assert.ok(!unlock(s,2))
 const p=findSpace(s,0,30,6)
 assert.ok(p.x>=27)
 assert.ok(place(s,p,4))
 for(let i=4;i<8;i++)s.clears[i]={}
 assert.ok(unlock(s,2))
 assert.equal(s.coins,0)
 assert.ok(place(s,findSpace(s,0,27,21),4))
})
test('Move and store multiple items atomically, swap only compatible footprints',()=>{
 const s=townSave()
 const i=s.sites.length
 for(const x of [10,12])assert.ok(place(s,{t:13,x,y:13}))
 const before=structuredClone(s)
 assert.ok(!moveGroup(s,[i,i+1],11,14))
 assert.ok(!storeItems(s,[4,i]))
 assert.ok(!swap(s,i,4))
 assert.deepEqual(s,before)
 assert.ok(moveGroup(s,[i,i+1],8,17))
 assert.equal(s.sites[i+1].x,10)
 assert.ok(swap(s,i,i+1))
 assert.ok(storeItems(s,[i,i+1]))
 assert.equal(s.coins,74)
})
test('Windmill grants campaign coins only when placed',()=>{
 const s=townSave(2)
 assert.ok(place(s,findSpace(s,8,14,10)))
 const i=s.sites.length-1
 const b=play(createBattle(B.stages[0],DAILY_TEAM))
 const other=structuredClone(s);storeItems(other,[i])
 assert.equal(claim(s,0,b)-claim(other,0,b),B.land.millBonus)
})
test('Homes keep individual capacity, element and occupancy across moves and storage',()=>{
 const s=townSave(12);s.coins=2000
 const i=s.sites.length
 assert.ok(place(s,findSpace(s,1,10,11)))
 assert.deepEqual(residents(s,i),['ember'])
 assert.ok(!moveIn(s,'cinder',i))
 for(const [id,n] of [['cinder',2],['star',3]]){
   assert.ok(purchaseAction(s,i,'upgrade'))
   assert.equal(capacity(s.sites[i]),n)
   assert.ok(!moveIn(s,'brook',i))
   assert.ok(moveIn(s,id,i))
 }
 assert.ok(place(s,findSpace(s,1,14,11)))
 assert.ok(moveIn(s,'star',i+1))
 assert.deepEqual(residents(s,i),['ember','cinder'])
 assert.ok(storeItems(s,[i]))
 prepare(s)
 assert.equal(s.homes.ember,-1)
 assert.equal(s.homes.star,i+1)
 assert.ok(!moveIn(s,'ember',i))
})
test('Legacy saves get a single starter ration, with instant partial and full meals',()=>{
 const s=townSave();delete s.food;delete s.meals;delete s.growthVersion
 migrateGrowth(s);prepare(s)
 assert.ok(!feed(s,'star'))
 assert.ok(feed(s,'ember'))
 assert.equal(serving(s,'ember').total,12)
 assert.ok(feed(s,'ember',true))
 assert.equal(s.levels.ember,2)
 prepare(s);assert.equal(s.food,0)
 assert.ok(!feed(s,'ember'))
 const cost=B.care.serving.slice(1,B.maxLevel-1).reduce((sum,price)=>sum+B.care.meals*price,0)
 s.food=cost+B.care.startFood
 for(let i=2;i<B.maxLevel;i++){
   assert.equal(s.levels.ember,i)
   const before=s.food
   assert.ok(feed(s,'ember',true))
   assert.equal(before-s.food,B.care.meals*B.care.serving[i-1])
 }
 assert.equal(s.food,B.care.startFood)
 assert.equal(s.levels.ember,20)
 assert.ok(serving(s,'ember').max)
 const capped=structuredClone(s)
 assert.ok(!feed(s,'ember'))
 assert.ok(!feed(s,'ember',true))
 assert.deepEqual(s,capped)
})
test('Crops preserve planting yield, survive relocation and reload, pay out once',()=>{
 const s=townSave();s.coins=1000
 const i=s.sites.length
 assert.ok(place(s,findSpace(s,FARM,10,11)))
 assert.ok(!place(s,findSpace(s,FARM,14,11)))
 const balance=s.coins
 assert.ok(!plant(s,i,1,0))
 assert.ok(plant(s,i,0,0))
 assert.ok(!plant(s,i,0,0))
 assert.equal(s.coins,balance)
 assert.ok(!storeItems(s,[i]))
 assert.ok(place(s,findSpace(s,FARM,14,11),i))
 assert.ok(purchaseAction(s,i,'upgrade'))
 const t=JSON.parse(JSON.stringify(s));initialize(t)
 assert.equal(cropStatus(t.sites[i],0),'3:00')
 assert.equal(harvest(t,i,179999),0)
 assert.equal(harvest(t,i,180000),8)
 assert.equal(harvest(t,i,180001),0)
 t.coins=5;assert.ok(!plant(t,i,1,0))
 t.coins=6;assert.ok(plant(t,i,1,0))
 assert.equal(t.coins,0)
 assert.equal(harvest(t,i,600000),30)
 assert.ok(storeItems(t,[i]))
})
import {nestJobs} from './docs/game.mjs'
test('Every breedable rarity gets exactly two half-hours including offline time',()=>{
 for(const d of B.dragons.filter(d=>d.recipe)){
   const s=townSave(12),start=12345
   assert.ok(startPair(s,d.id,start))
   for(const [ms,name,remaining] of [[0,'Breeding',1800000],[1799999,'Breeding',1],[1800000,'Hatching',1800000],[3599999,'Hatching',1],[3600000,'Ready',0]]){
     const [j]=nestJobs(JSON.parse(JSON.stringify(s)),start+ms)
     assert.deepEqual([j.name,j.remaining],[name,remaining])
   }
   assert.ok(hatch(s,d.id,start+3600000))
   assert.ok(!startPair(s,d.id,start+3600000))
 }
})
test('Den reopens at transfer, delayed claims survive reload and collection in any order',()=>{
 const s=townSave(12)
 assert.ok(startPair(s,'sunroot',0))
 assert.ok(!startPair(s,'jade',1799999))
 assert.ok(startPair(s,'jade',1800000))
 assert.ok(!startPair(s,'sunroot',3600000))
 assert.ok(startPair(s,'skytide',3600000))
 assert.deepEqual(nestJobs(s,3600000).map(j=>j.name),['Ready','Hatching','Breeding'])
 assert.ok(!hatch(s,'jade',3600000))
 for(const first of ['jade','sunroot','skytide']){
   const t=JSON.parse(JSON.stringify(s))
   for(const id of [first,...['jade','sunroot','skytide'].filter(v=>v!==first)]){
     assert.ok(hatch(t,id,86400000))
     assert.ok(!hatch(t,id,86400000))
   }
   assert.deepEqual(nestJobs(t),[])
 }
})
test('Full matching habitat sends new hatchling to Nursery without displacing a resident',()=>{
 const s=townSave(2),i=s.sites.length
 assert.ok(place(s,findSpace(s,3,10,11)))
 assert.ok(startPair(s,'sunroot',0))
 assert.ok(hatch(s,'sunroot',3600000))
 initialize(s)
 assert.equal(s.homes.sunroot,-1)
 assert.deepEqual(residents(s,i),['fern'])
 assert.ok(feed(s,'sunroot'))
})
