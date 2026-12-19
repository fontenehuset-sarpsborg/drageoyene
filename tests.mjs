import {test} from 'node:test';
import assert from 'node:assert/strict';
import {BALANCE as B,clearField,createBattle,act,dragon,multiplier,dailyStage,DAILY_TEAM,result,newSave,claim,unlocked,upgradeCost,startPair,eggPhase,hatch} from './docs/game.mjs';
export function play(b){while(b.status==='active'){let p=b.players[b.p],e=b.enemies[b.e],m=multiplier(dragon(p.id).element,dragon(e.id).element),best=b.players.map((x,i)=>({i,v:x.hp>0?x.atk*multiplier(dragon(x.id).element,dragon(e.id).element):0})).sort((a,b)=>b.v-a.v)[0];let move=best.i!==b.p&&best.v>p.atk*m*1.35?{type:'switch',index:best.i}:p.focus>=2?{type:'skill'}:(b.turn+1)%3===0&&p.hp<45?{type:'guard'}:{type:'attack'};act(b,move)}return b}
test('element cycle and illegal action checks',()=>{assert.equal(multiplier('Fire','Nature'),B.advantageous);assert.equal(multiplier('Nature','Fire'),B.disadvantaged);let b=createBattle(B.stages[0],DAILY_TEAM);assert.equal(act(b,{type:'skill'}),false);assert.equal(act(b,{type:'switch',index:20}),false);assert.equal(act(b,{type:'guard'}),true);assert.equal(b.players[0].focus,1);assert.equal(b.turn,1)});
test('all 365 daily seeds are winnable with a simple strategy',()=>{for(let i=0;i<365;i++){let date=new Date(Date.UTC(2026,0,i+1)).toISOString().slice(0,10),b=play(createBattle(dailyStage(date),DAILY_TEAM));assert.equal(b.status,'won',date);let replay=createBattle(dailyStage(date),DAILY_TEAM);for(let m of b.moves)assert.ok(act(replay,m));assert.deepEqual(result(replay),result(b))}});
test('campaign 12 stages can be completed using only earned coins',()=>{let s=newSave();for(let i=0;i<12;i++){let u=unlocked(s).filter(x=>!x.recipe);let team=[u[0].id,u[1].id,u.at(-1).id];while(s.coins>=Math.min(...team.map(id=>(s.levels[id]||1)<B.maxLevel?upgradeCost(s.levels[id]||1):Infinity))){let id=team.filter(id=>(s.levels[id]||1)<B.maxLevel).sort((a,b)=>(s.levels[a]||1)-(s.levels[b]||1))[0];s.coins-=upgradeCost(s.levels[id]||1);s.levels[id]=(s.levels[id]||1)+1;}let b=play(createBattle(B.stages[i],team,s.levels));if(b.status!=='won'){for(let j=0;j<10&&b.status!=='won';j++){let easy=play(createBattle(B.stages[0],team,s.levels));assert.equal(easy.status,'won');claim(s,0,easy);for(let id of team){let l=s.levels[id]||1;if(l<B.maxLevel&&s.coins>=upgradeCost(l)){s.coins-=upgradeCost(l);s.levels[id]=l+1}}b=play(createBattle(B.stages[i],team,s.levels))}}assert.equal(b.status,'won',B.stages[i].name);assert.ok(claim(s,i,b)>0);assert.ok(s.coins>=0)}assert.equal(Object.keys(s.clears).length,12);assert.ok(unlocked(s).some(d=>d.id==='star'));assert.ok(startPair(s,'sunroot',0));assert.equal(hatch(s,'sunroot',3600000),true);assert.equal(hatch(s,'sunroot'),false);assert.ok(unlocked(s).some(d=>d.id==='sunroot'))});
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
