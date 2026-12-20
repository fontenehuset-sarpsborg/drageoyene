import test from 'node:test'
import assert from 'node:assert/strict'
import {chapters,trials,goalText,earned} from '../src/league/routes.mjs'
import {ids,start,preview} from '../docs/lab/arena/rules.mjs'

const matches=[...chapters.flatMap(c=>c.matches),...trials]
const unique=values=>new Set(values).size===values.length

test('Sky League offers 72 encounters and one permanent trial per species',()=>{
 assert.equal(chapters.length,12)
 assert.ok(chapters.every(c=>c.name&&c.story&&c.matches.length===6))
 assert.deepEqual(trials.map(m=>m.hero),ids)
 assert.ok(unique(matches.map(m=>m.id)))
 assert.ok(unique(matches.map(m=>m.name)))
 // Even ignoring slot order, neither the rival trio nor the pair of optional
 // objectives is recycled. All three arenas reuse equal-training stats.
 assert.ok(unique(matches.map(m=>m.foes.slice().sort().join('/'))))
 assert.ok(unique(matches.map(m=>m.goals.slice().sort().join('/'))))
 assert.deepEqual(new Set(matches.flatMap(m=>m.goals)),new Set(Object.keys(goalText)))
 for(const m of matches){
   assert.ok(m.name.length<=16&&m.name.length>0&&m.hint,m.id)
   assert.ok([0,1,2].includes(m.arena),m.id)
   assert.ok(m.goals.length===2&&unique(m.goals)&&m.goals.every(k=>goalText[k]),m.id)
   const state=start(undefined,m.arena,m.foes)
   assert.deepEqual(state.teams[1].map(u=>u.id),m.foes,m.id)
 }
})

// One simultaneous three-star win for every lineup. Store only player inputs.
// A token like 2X3 means ally 2 uses its signature on slot 3. The resolver
// decides which side, whether the move is legal and how the enemy responds.
const moves={A:'attack',M:'mark',S:'skill',X:'signature',U:'ultimate'}
const replays=[
 ['c1m1','brook voltclaw ember','1M2 2S2 3S1 1U3 1M3 2M3 1X2 2X2 2S2 1X1 3M1 3S1 3X1 1M1'],
 ['c1m2','cinderwing duskfire voltclaw','1X3 3X2 3M2 3S2 3X1 2S3 1M3 3M1 3X1 3A1 3M1'],
 ['c1m3','brook ember fern','1M2 1U2 1A2 1S3 2S1 1M3 1S3 1M3 1U1 2M1 2S1 2M1'],
 ['c1m4','brook voltclaw nightbolt','2M1 1S1 3X1 1X2 3S3 3M3 3M3 2X2 3U2 2A2'],
 ['c1m5','ember brook umbra','3S2 2S1 3M2 3X2 3A3 3S1 3S1 1S3 1M3'],
 ['c1m6','brook ember fern','2M2 2U2 2M2 1S2 2S3 3X3 2S3 1M1 1X1 1S1 1M1 1S1 1X1 1M3 1S3 1X2 2M3 2S3'],
 ['c2m1','fern voltclaw duskfire','1X2 2S1 3A1 1M1 2M2 2X3 1S3 3S3 2M2 1X2 2M2 1M2'],
 ['c2m2','brook ember duskfire','1M1 1U1 1M1 2S1 1S2 1S2 1M2 1S3 1S3 1M3 1S3'],
 ['c2m3','cinderwing voltclaw umbra','3X1 2S3 1X2 2M3 2S1 2M1 2X2 2A2 2A2'],
 ['c2m4','fern brook ember','1X1 2S2 2M2 2S2 2X2 3M1 3U1 3M1 3S1 1M1 1X3 1S3 3A3 3A3 3U3 1M3'],
 ['c2m5','voltclaw nightveil nightbolt','1X1 3M1 3U1 3A2 3A2 3X2 1X3 1A3 1A3 1M3'],
 ['c2m6','brook ember voltclaw','3S2 3M2 1S2 3S3 3S1 3A1 3A1 1A1'],
 ['c3m1','ashdrift fern duskfire','1X3 3S3 2S2 3M3 1M3 1S2 3S2 3S1 1S1 1A1 1S1 3A1'],
 ['c3m2','ashdrift ember duskfire','2X3 1S1 1M1 3S1 1A1 1U2 2M2 2S2 2A2 2S3 3A3'],
 ['c3m3','cinderwing umbra brook','1X1 2X2 3S2 2M2 2S3 2S3 2A1 2S1 1M3 2M3 2S3'],
 ['c3m4','wraith ember brook','1X2 3S2 2S3 2M3 2S3 2A3 3A2 3X2 1M2 2S2 2M2 3M1 2U1 3X1 2M1 3S1 3M1 3X3 3M1 3U1 2S1'],
 ['c3m5','ashdrift duskfire fern','1X2 2X2 3X3 2A2 2M3 2U1 2A3 2A3 2A1 2M1 2A3 3M3'],
 ['c3m6','brook ember voltclaw','1M1 3X1 1M1 2S1 1U2 3A2 3X3 3A2 3S2 3A3 3A3'],
 ['c4m1','fern brook umbra','1M1 2S1 1U1 3S2 3M2 3S2 3M2 3A3 3A3 3A3 1A3'],
 ['c4m2','fern brook wraith','1X1 2S1 2M1 2X1 2S1 3X2 2M3 2X1 3M2 3X2 2X1 3M2 3X2 2A2 2X1 1M3 1S3 1X3 3M3 1M3 3U3 1X2 2M3 2X3 1X1 2M3 2U3'],
 ['c4m3','nightveil ashdrift ember','1M1 2X1 1U1 1M1 2M2 3S2 2X2 1A2 2M2 3M3 3A3 3A3 1A3'],
 ['c4m4','fern voltclaw ember','2X1 1X1 2M3 2S3 2M3 2X1 2S1 2M1 2X2 3S2 2A2'],
 ['c4m5','nightveil brook ember','2M1 3S1 2U1 1M3 1U3 1M3 1X3 3M2 3S2 3X2 1X2 1M2'],
 ['c4m6','umbra voltclaw wraith','2M2 2U2 1X1 3A1 1M1 1X3 1S3 1M3 1S3 1M3'],
 ['c5m1','voltclaw cinderwing umbra','1X1 2X2 3S1 1M3 1S3 1S1 1M2 1S2 1M2 1U2 1M2 2M2'],
 ['c5m2','ashdrift nightveil nightbolt','3X1 3M1 1X1 3M1 3U2 2S3 2M3 2S3 3M2 3X2'],
 ['c5m3','fern brook wraith','1X1 1M3 2S3 1S3 2A3 2X2 1X1 2M2 2S2 2M2 2U1 3X1 3M1 3S1 3M1 2M1'],
 ['c5m4','brook voltclaw ember','2M1 1S1 1M1 3S1 1M1 1X3 2X3 2A2 1X1 2X2 2A2 1X3 2S3 2S3 2A3 1A2'],
 ['c5m5','brook ember nightbolt','3S1 1S2 3M1 1M1 1S2 1S2 2S3 2A3 2S3'],
 ['c5m6','voltclaw ember brook','3M2 1S2 2S3 3U2 2M1 2S1 2M1 2U3'],
 ['c6m1','cinderwing duskfire ashdrift','1X1 2X3 2A1 2A1 2A1 3S2 2U2 3A2 2M2 2A3 3A3'],
 ['c6m2','ashdrift cinderwing fern','3X1 2M1 2S1 2X1 2S3 1S2 2M2 2A2 3M2 2A3 3X3 3A3'],
 ['c6m3','brook cinderwing ashdrift','2X1 2M1 1S1 2X1 2S1 3S2 1M3 1S3 1M3 1U2 1M2'],
 ['c6m4','cinderwing voltclaw nightveil','1X3 2X1 3S2 2M1 2S1 2S2 3M2 2A3 2A3'],
 ['c6m5','voltclaw brook wraith','1X1 1M2 2S2 1S3 2M3 2X2 2S1 3A1 3A1 3U3 3M3 3M3 3U3'],
 ['c6m6','fern brook ember','2M3 1S3 2U1 2M1 3S1 2X2 2S3 2M3 2S3 2X2 1M2 1S2 3A2 1X2 2A2 2X2 3S2 3A2'],
 ['c7m1','voltclaw brook nightbolt','1S2 1M2 2S2 1S3 1S3 1M3 3A1 3X1'],
 ['c7m2','brook voltclaw fern','2M2 1X1 1M3 2U3 1S2 1X3 3X1 2M2 2A2 2X1 2A1 1M1 1X1 1M3 1U3 2X3 2A3 1A3'],
 ['c7m3','cinderwing ember umbra','1X2 2X2 3A2 3A1 3U3 3A1 3M1 2M3 2S3 2X3'],
 ['c7m4','wraith ember brook','1X1 2S1 3X2 3M2 3S2 3S2 3M2 1M2 3X2 2M1 2S1 3X2 2M3 2U3 2A3 3M3 3X3 3M3 3U3 3M3 3S3'],
 ['c7m5','fern brook voltclaw','3X1 2M1 2U1 1A1 3M2 2A3 3X2 2X3 3A2 3X2 3M2 3A3 1X3 2A3'],
 ['c7m6','brook ember voltclaw','3S1 3M1 1S1 3S1 3S3 1M2 2S2 1S2 1S2 1M2'],
 ['c8m1','ashdrift duskfire nightveil','1X3 3S1 2A1 2S2 2S2 2M2 2A1 2U3 2M1 3M3'],
 ['c8m2','voltclaw fern brook','2X1 3M1 1S1 3M1 2M3 3U3 2X3 2S2 2M2 2X2 2S2 2M2 2S2 2M2'],
 ['c8m3','ashdrift nightveil nightbolt','3M2 1X2 2M2 3A1 3A1 2U2 3X2 3A1 2M1 2U3 3U3 3A3 3M3'],
 ['c8m4','ember duskfire ashdrift','1S3 2X3 2A1 2S2 1M2 1S2 1A2 1A1 1U1'],
 ['c8m5','fern brook voltclaw','3X1 1M2 2S2 1U3 3A2 1M2 1X2 1M3 2A3 2S2 1U2 1M1 1X2 1M1 1U1 1A1 1X1 1M1 1A1 1S1 1S1'],
 ['c8m6','ashdrift cinderwing nightveil','3M2 3U2 2X2 2M1 1X1 1M1 2X1 2A3 2A3 2M3'],
 ['c9m1','cinderwing ashdrift ember','1M1 2S1 1U2 3X3 1M2 1S2 3A1 1X2 3X3'],
 ['c9m2','wraith nightveil ember','1X2 1M2 2S2 3M2 3U3 1X3 1A3 3M3 1M1 3M1 1U1 1M1 1M1 1U1 1M1 1M1 1U1 1M1 1A1'],
 ['c9m3','cinderwing brook voltclaw','1X1 3M3 2S3 2M1 3U1 2X1 3A2 3X2 2X3 3M2 3X2 3A2'],
 ['c9m4','ember brook fern','3X1 2M1 1S1 2U1 2M3 2S3 2S3 1M2 1S2 2M2 2X2 2M2 3M2 2U2 3X2 2M2 2X2 3X2 2M2 2X2 3M2 3X2'],
 ['c9m5','ashdrift duskfire voltclaw','1X3 3M2 2M2 2U2 2A1 2S3 1M3 1X1 2M1 2X1'],
 ['c9m6','ember brook voltclaw','3M1 3U1 1S2 2S2 3A1 1A1 1M1 1U2 1A3 1S3 1M3'],
 ['c10m1','nightveil wraith ember','2X1 2M1 1S1 3S1 1M2 1S2 1M2 1U2 1M3 1A3 3M3 1U3 1M3 3S3 3A3'],
 ['c10m2','nightveil voltclaw brook','2S3 3S3 1X3 2M1 2X2 2M1 1M2 1S2 1M2 1U2 1A1 1A1 1M1'],
 ['c10m3','brook voltclaw cinderwing','2M3 1S3 2S3 3X2 2S1 1M1 1S1 1X1 2A2 1M2'],
 ['c10m4','cinderwing brook umbra','1X3 3X1 2X3 3M1 3X1 3A2 1M2 1A2 2M2 2X3 3A3 2S3 2M3 2M3 2U3 2M3 2S3'],
 ['c10m5','brook voltclaw fern','2X2 3X2 1X2 2M1 2X1 2S1 2A2 2S2 1A3 1A3 1X2 2A3 1M3'],
 ['c10m6','brook ember voltclaw','1M3 3S3 1U3 1M2 2S2 2M2 1S2 2S1 2X1 1S1 1A1'],
 ['c11m1','wraith fern nightveil','2X3 1X1 3S1 3A3 3S1 1M1 1A3 1U2 1A3 1X2 1A2 1S2 2M2 2S2 2X2 2M3 2S3 2X2 2M3 2M3'],
 ['c11m2','ashdrift duskfire cinderwing','1X1 2A1 2X1 3X2 1A1 1S2 2S2 1M2 1S3 1X3 1A3 1A3'],
 ['c11m3','brook ember cinderwing','3X3 2X3 1X1 1A3 3M1 1S1 3S1 3A2 3A2 2A2'],
 ['c11m4','ashdrift cinderwing umbra','3X1 3M1 2S1 3X1 3S2 1X2 2M3 2S2 2M3 2U3'],
 ['c11m5','voltclaw brook fern','1M2 1U2 1M3 2S3 3M1 3U2 2A3 2S3 3M1 3X2 2A1 3S1 3A1 3M1 3S1'],
 ['c11m6','brook voltclaw ember','2M1 1S1 3S2 2U3 1A3 3M1 1S1 1A1 1M2 3S2 3X3'],
 ['c12m1','cinderwing ashdrift ember','3M1 2S1 3U3 1X1 3A3 1M3 1S2 3X1 2A2 2S2 3A2'],
 ['c12m2','brook fern voltclaw','3M1 2X3 1S1 3U1 3M3 3X2 3S3 1A3 2M2 1S2'],
 ['c12m3','brook voltclaw fern','2M1 2X1 3X2 1S2 2X1 1M2 2S2 1X1 3M2 3X1 1X1 1M3 3S3 1S3 1S3 1M1 1X1 1S1 3A1 3S1 3M1 3X3 3S1'],
 ['c12m4','nightveil brook ember','2M3 3S3 1X2 1A3 2U2 3M2 1X2 3S2 2M2 2X2 2M1 3M1 2X2 2A1 2U1 2M1 3U1'],
 ['c12m5','brook voltclaw ember','2M2 1S2 1M1 2U1 1X3 3M3 1S3 3U3 3M1 3S1 3S1'],
 ['c12m6','brook fern voltclaw','3M1 1S1 3U2 1M3 2S3 2M1 1S1 1A1 1X1 2X1 1M2 1X1 2X1 1M2 1X1 1S2 2M2 1X1 2X1 1M2 2M2 2M2'],
 ['t-ember','ember voltclaw duskfire','1S2 2X1 1M2 1M2 1U2 2M1 2S1 2S1 2A3 2X3 2A3 1A3'],
 ['t-brook','brook cinderwing wraith','1X2 2S2 2M1 2S1 2X2 3M2 3U1 3M2 1M3 1X3 1S3 1M3 1S3'],
 ['t-fern','fern duskfire brook','1X2 1M3 1M3 1U3 3X1 2S1 2M1 2S1 3M2 3S2 3S2'],
 ['t-voltclaw','voltclaw brook ember','1X1 1M1 2S1 1S2 1S2 3S3 1A2 1S2 1A3'],
 ['t-ashdrift','ashdrift fern nightbolt','1X2 2X1 1M1 1M1 1U3 3M2 3U3 3A3 3M2 3M2 3A1 3A1'],
 ['t-cinderwing','cinderwing duskfire ashdrift','1X3 2M1 3X1 2X1 2S3 2A2 2A2 2U2 1M3 2M3 2S3'],
 ['t-duskfire','duskfire cinderwing brook','1M2 1U1 3S2 2X3 3M2 2M2 2S3 3X1 2S1 1A1 1X3'],
 ['t-nightveil','nightveil voltclaw brook','1M2 1U2 2M2 1M2 1X3 3X2 2M1 2M1 2X1 2S1 2S3 1S3 1M3 2A3 1X3'],
 ['t-wraith','wraith ember brook','1X1 1M1 2S1 1M2 1U2 2A2 3S3 3M3 3M3'],
 ['t-nightbolt','nightbolt cinderwing voltclaw','1X1 3S1 1M2 1S2 1M3 1U3 2S3 1M3 1S3'],
 ['t-umbra','umbra brook nightveil','1X1 3S1 1M1 1S1 2X1 1M2 1U2 1A2 2A2 3M3 3S3 2X3 2M3 3X3 2X3 2S3 3M3 3X3']
]
function run(id,crew,sequence){
 const match=matches.find(m=>m.id===id)
 const team=crew.split(' ')
 let state=start(team,match.arena,match.foes)
 const history=[]
 for(const [source,key,slot] of sequence.split(' ')){
   const action={actor:Number(source)-1,move:moves[key],target:Number(slot)-1}
   const p=preview(state,action)
   assert.ok(p,id+' illegal move on turn '+(state.turn+1))
   history.push({beats:p.beats})
   state=p.after
 }
 return {match,team,history,state}
}

test('Every route including all 11 trials can win both objectives in one run',()=>{
 assert.deepEqual(replays.map(([id])=>id),matches.map(m=>m.id))
 for(const replay of replays){
   const {match,team,history,state}=run(...replay)
   assert.equal(state.winner,0,match.id)
   if(match.hero)assert.ok(history.some(h=>team[h.beats[0].actor]===match.hero),match.id)
   assert.deepEqual(earned(match,history,state),[true,true],match.id+' '+match.goals.join(' + '))
 }
})

test('Opening Shock gives no credit for a preview or an idle third teammate',()=>{
 const match=chapters[0].matches[0]
 assert.deepEqual(match.goals,['crit','team'])
 const setup=run(match.id,'brook voltclaw ember','1M2')
 const forecast=preview(setup.state,{actor:1,move:'skill',target:1})
 assert.equal(forecast.beats[0].critical,true)
 assert.deepEqual(earned(match,setup.history,setup.state),[false,false])
 const hit=run(match.id,'brook voltclaw ember','1M2 2S2')
 assert.deepEqual(earned(match,hit.history,hit.state),[true,false])
 assert.deepEqual(earned({goals:['all','big']},hit.history,hit.state),[false,true])
 assert.deepEqual(earned({goals:['duo','double']},hit.history,hit.state),[false,false])
 const self=run(match.id,'brook voltclaw ember','1M2 1S2')
 assert.deepEqual(earned(match,self.history,self.state),[false,false])
})

test('A counter, an untriggered shield and an unused hero each earn no credit',()=>{
 const m={goals:['shield','reflect']}
 const missed=run('c1m1','fern brook voltclaw','1X3')
 assert.deepEqual(earned(m,missed.history,missed.state),[false,false])
 const guard=run('c1m1','fern brook voltclaw','1X2')
 assert.deepEqual(earned(m,guard.history,guard.state),[true,true])
 const hero={hero:'brook',goals:['heroSig','heroUlt']}
 assert.deepEqual(earned(hero,guard.history,guard.state),[false,false])
 // Swap the roles of player and rival in the actual counter events.
 const [{beats}]=guard.history
 const counter=beats.map(b=>({...b,side:1-b.side,events:b.events.map(e=>({...e,side:1-e.side}))}))
 assert.deepEqual(earned(m,[{beats:counter}],guard.state),[false,false])
})

test('Only completed wins can earn turn limits or no-ultimate credit',()=>{
 const {history,state}=run('c1m1','brook voltclaw ember','1M2 2S2')
 assert.deepEqual(earned({goals:['fast','noUlt']},history,state),[false,false])
 const goal={goals:['fast','swift']}
 for(const [turn,expected] of [[11,[true,true]],[12,[false,true]],[14,[false,true]],[15,[false,false]]]){
   assert.deepEqual(earned(goal,history,{...state,winner:0,turn}),expected)
 }
})
