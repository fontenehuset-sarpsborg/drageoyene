import test from 'node:test'
import assert from 'node:assert/strict'
import {
 BALANCE as B, newSave, genes, dragon, rename, unlocked, startPair, startWild,
 nestJobs, eggPhase, hatch, wildOdds, mutationOdds, wildRewardReady, createBattle
} from '../docs/game.mjs'
import {initialize,place,findSpace,purchaseAction} from '../docs/land.mjs'
import {feed,moveIn,prepare} from '../docs/care.mjs'
const reload=s=>JSON.parse(JSON.stringify(s))
const pair=['ember','brook'],hour=3600000
const has=(s,id)=>unlocked(s).some(d=>d.id===id)
function sequence(...values){return ()=>values.shift()??.99}

test('Published base odds are symmetric for all fifteen combinations, with exact Common boundaries',()=>{
 const s=newSave()
 const tiers=['ember','kite','opal','aurora','star']
 for(const [i,a] of tiers.entries())for(const b of tiers.slice(i)){
   const row=wildOdds(s,[a,b])
   assert.equal(row.length,5)
   assert.ok(row.every(n=>n>=0&&n<=100))
   assert.equal(row.reduce((sum,x)=>sum+Math.round(x*10),0),1000)
   assert.deepEqual(row,wildOdds(s,[b,a]))
 }
 assert.deepEqual(wildOdds(s,pair),[80,16,3,.9,.1])
 assert.deepEqual(wildOdds(s,['ember','opal']),[30,40,25,4,1])
 assert.deepEqual(wildOdds(s,['opal','opal']),[0,15,60,22,3])
 assert.deepEqual(wildOdds(s,['aurora','aurora']),[0,0,20,65,15])
 assert.deepEqual(wildOdds(s,['star','star']),[0,0,5,35,60])
 const counts=[0,0,0,0,0]
 for(let i=0;i<1000;i++){
   const state=newSave()
   assert.ok(startWild(state,pair,0,sequence((i+.5)/1000)))
   counts[genes(state,state.egg).tier]++
 }
 assert.deepEqual(counts,[800,160,30,9,1])
})

test('Legacy, Selective and Wild jobs share one den with offline transfer and immutable outcomes',()=>{
 let s=newSave()
 s.egg='sunroot'
 assert.deepEqual(genes(s,'sunroot').parents,['ember','fern'])
 assert.ok(startWild(s,pair,0,sequence(.9995,.1)))
 const id=s.egg
 assert.equal(id,'ember~1')
 assert.equal(has(s,id),false)
 const outcome=genes(s,id)
 assert.equal(outcome.tier,4)
 assert.deepEqual(outcome.parents,pair)
 assert.equal(eggPhase(s,1799999).name,'Breeding')
 assert.ok(!startPair(s,'puff',1799999))
 assert.ok(!startWild(s,pair,1799999))
 assert.ok(!hatch(s,id,3599999))
 assert.ok(startPair(s,'puff',1800000))
 assert.deepEqual(nestJobs(s,1800000).map(j=>[j.mode,j.name]),[
   ['selective','Ready'],['wild','Hatching'],['selective','Breeding']])
 s=reload(s)
 assert.ok(hatch(s,'puff',5400000))
 assert.ok(hatch(s,'sunroot',5400000))
 assert.ok(hatch(s,id,5400000))
 assert.ok(!hatch(s,id,5400000))
 assert.deepEqual(genes(s,id),outcome)
 assert.equal(has(s,id),true)
 assert.equal(nestJobs(s).length,0)
})

test('Individual housing, meals, levels, names and parents survive a round trip',()=>{
 const s=newSave();initialize(s);s.coins=1000
 assert.ok(startWild(s,pair,0,sequence(.95,.1)))
 const id=s.egg
 assert.ok(!rename(s,id,'Unhatched'))
 assert.ok(hatch(s,id,hour))
 prepare(s)
 const i=s.sites.length
 assert.ok(place(s,findSpace(s,1,9,10)))
 assert.ok(!moveIn(s,id,i))
 assert.ok(purchaseAction(s,i,'upgrade'))
 assert.ok(moveIn(s,id,i))
 assert.ok(feed(s,id,true))
 assert.equal(s.levels[id],2)
 assert.equal(s.levels.ember,1)
 assert.equal(dragon(id).element,dragon('ember').element)
 assert.ok(rename(s,id,'  Fíra  '))
 assert.ok(rename(s,'ember','Red'))
 for(const bad of ['','  ','<img>','x'.repeat(21)])assert.ok(!rename(s,id,bad))
 assert.ok(startWild(s,['ember',id],hour,sequence(.1,.8)))
 const second=s.egg
 assert.equal(second,'ember~2')
 assert.ok(hatch(s,second,2*hour))
 const t=reload(s)
 assert.equal(t.homes[id],i)
 assert.equal(genes(t,id).name,'Fíra')
 assert.equal(genes(t,'ember').name,'Red')
 assert.deepEqual(genes(t,second).parents,['ember',id])
 assert.equal(genes(t,second).species,'ember')
 assert.equal(t.levels[second],1)
 assert.equal(createBattle(B.stages[0],[id],t.levels).players[0].id,id)
})

test('Wild offspring inherit real parent traits and use the disclosed mutation odds',()=>{
 const s=newSave()
 const base=mutationOdds(s,pair)
 assert.deepEqual(base,B.genetics.mutations)
 assert.ok(startWild(s,pair,0,()=>0))
 const first=s.egg,firstGenes=genes(s,first)
 assert.ok(firstGenes.hue<=-45)
 assert.deepEqual(firstGenes.mutations,Object.keys(base))
 assert.ok(hatch(s,first,hour))
 const parents=[first,'brook']
 const chance=mutationOdds(s,parents)
 for(const [trait,value] of Object.entries(base))assert.equal(chance[trait],value+25)
 assert.ok(startWild(s,parents,hour,sequence(.5,.7,...Array(7).fill(.95),.1,.1)))
 const second=s.egg,g=genes(s,second)
 assert.equal(g.species,'brook')
 assert.equal(g.hue,firstGenes.hue)
 assert.equal(g.ink,firstGenes.ink)
 assert.deepEqual(g.mutations,[])
 assert.ok(hatch(s,second,2*hour))
 assert.ok(startWild(s,parents,2*hour,()=>0))
 assert.ok(hatch(s,s.egg,3*hour))
 const both=mutationOdds(s,[first,'ember~3'])
 for(const [trait,value] of Object.entries(base))assert.equal(both[trait],value+50)
})

test('Miss protection is independent of collection order and cannot be spent on invalid requests',()=>{
 const s=newSave()
 for(const bad of [[],['ember'],['ember','ember'],['ember','star'],['brook','ember~1'],['ember','fern','brook']]){
   assert.ok(!startWild(s,bad,0))
 }
 assert.deepEqual(Object.keys(s).filter(k=>k.startsWith('wild')),[])
 for(let i=0;i<19;i++){
   assert.ok(startWild(s,pair,i*B.phaseMs,sequence(0)))
   assert.equal(s.wildMiss,i+1)
   const h=reload(s)
   assert.ok(!startWild(s,pair,i*B.phaseMs+1))
   assert.deepEqual(s,h)
 }
 assert.deepEqual(wildOdds(s,pair),[0,0,0,0,100])
 assert.ok(startWild(s,pair,19*B.phaseMs,sequence(0)))
 assert.equal(genes(s,s.egg).tier,4)
 assert.equal(s.wildMiss,0)
 assert.equal(new Set(nestJobs(s,22*B.phaseMs).map(j=>j.egg)).size,20)
 assert.equal(s.coins,90);assert.equal(s.food,16)
})

test('Perfect campaign guarantees one legendary, independent of egg level or rarity',()=>{
 const s=newSave()
 B.stages.forEach((_,i)=>s.clears[i]={medals:3,score:100})
 assert.ok(wildRewardReady(s))
 assert.ok(!startWild(s,['ember','ember'],0))
 assert.ok(wildRewardReady(s))
 assert.ok(startPair(s,'jade',0))
 assert.ok(wildRewardReady(s))
 assert.ok(startWild(s,pair,B.phaseMs,()=>0))
 assert.equal(wildRewardReady(s),false)
 assert.equal(genes(s,s.egg).tier,4)
 assert.equal(genes(s,s.egg).hpBonus,8)
 assert.equal(genes(s,s.egg).atkBonus,2)
 assert.equal(eggPhase(s,3*B.phaseMs-1).remaining,1)
 assert.ok(hatch(s,s.egg,3*B.phaseMs))
 assert.deepEqual(wildOdds(reload(s),pair),[80,16,3,.9,.1])
})
