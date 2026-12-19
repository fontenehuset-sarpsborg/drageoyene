import test from 'node:test'
import assert from 'node:assert/strict'
import {BALANCE, newSave, genes, hatch, rename, startWild, unlocked} from '../docs/game.mjs'
import {initialize, place, findSpace, purchaseAction} from '../docs/land.mjs'
import {prepare, moveIn, feed, residents} from '../docs/care.mjs'

test('1,000 Wild dragons retain favorites, lineage, housing and meals across JSON reloads', t=>{
 const state=newSave()
 initialize(state)
 state.coins=1000
 const habitat=state.sites.length
 assert.ok(place(state,findSpace(state,1,9,10)))
 assert.ok(purchaseAction(state,habitat,'upgrade'))
 const ids=[]
 const cycle=2*BALANCE.phaseMs
 for(let n=0;n<1000;n++){
   const previous=ids.at(-1)??'ember'
   // Inherit Fire consistently. Every tenth dragon carries all mutations.
   const rng=()=>n%10===0?0:.45
   assert.ok(startWild(state,[previous,'brook'],n*cycle,rng))
   const id=state.egg
   assert.ok(hatch(state,id,(n+1)*cycle))
   assert.ok(rename(state,id,'Fláme '+(n+1)))
   ids.push(id)
 }
 assert.equal(new Set(ids).size,1000)
 prepare(state)
 const last=ids.at(-1)
 state.favorites=[last,ids[499],ids[0]]
 assert.ok(moveIn(state,ids[0],-1))
 assert.ok(moveIn(state,last,habitat))
 assert.ok(feed(state,last,true))
 const payload=JSON.stringify(state)
 const bytes=Buffer.byteLength(payload,'utf8')
 t.diagnostic('Compact JSON size for 1,000 named Wild dragons: '+bytes+' bytes')
 assert.ok(bytes>100000,'Exercise a save larger than the original cloud limit')
 const restored=JSON.parse(payload)
 initialize(restored)
 assert.deepEqual(restored.favorites,[last,ids[499],ids[0]])
 assert.equal(unlocked(restored).length,1003)
 assert.deepEqual(residents(restored,habitat).sort(),['ember',last].sort())
 assert.equal(restored.levels[last],2)
 assert.equal(restored.levels[ids[998]],1)
 assert.equal(restored.homes[ids[998]],-1)
 assert.equal(genes(restored,last).name,'Fláme 1000')
 assert.deepEqual(genes(restored,ids[990]).mutations,Object.keys(BALANCE.genetics.mutations))
 for(const [n,id] of ids.entries()){
   assert.deepEqual(genes(restored,id).parents,[n===0?'ember':ids[n-1],'brook'])
 }
 const children=unlocked(restored).filter(d=>genes(restored,d.id).parents.includes(ids[499]))
 assert.deepEqual(children.map(d=>d.id),[ids[500]])
 assert.ok(startWild(restored,[last,ids[499]],1000*cycle,()=>.2))
 assert.ok(!ids.includes(restored.egg))
 assert.deepEqual(genes(restored,restored.egg).parents,[last,ids[499]])
})
