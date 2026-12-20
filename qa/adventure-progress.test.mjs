import test from 'node:test'
import assert from 'node:assert/strict'
import {newSave,migrateGrowth} from '../docs/game.mjs'
import {readStarfall,record} from '../docs/starfall.mjs'
import {careSteps} from '../docs/nursery.mjs'
import {main,side,secrets,all,modes,needs,rosterOf,readAdventure,available,done,nextSite,
  level,reward,countStars,par,buildFight,resolve,apply} from '../src/adventure/progress.mjs'
import {visitWilds} from '../src/adventure/bridge.mjs'
import {quests,solution} from '../src/adventure/story.mjs'
import {encounter} from '../src/adventure/encounters.mjs'
import {preview,legal} from '../src/adventure/combat.mjs'
import {choose} from './adventure-bot.mjs'

const roster=rosterOf(null)
const copy=x=>JSON.parse(JSON.stringify(x))
const fresh=()=>readAdventure(undefined,roster)
const puzzle=id=>({action:'attempt',id,answers:solution(id)})
const change=(s,mode)=>apply(s,{action:'mode',mode},roster)
const jetty=()=>apply(fresh(),puzzle('m1'),roster)

// Generate an actual input transcript for the host validator. No winning
// state, experience, difficulty or roster is supplied by the frame.
function play(s,id,policy=choose){
 let state=buildFight(s,id)
 const moves=[]
 while(state.winner===null){
   assert.ok(moves.length<30,id)
   const a=policy(state)
   assert.ok(legal(state,a),id)
   moves.push(a)
   state=preview(state,a).state
 }
 const cmd={action:'attempt',id,moves}
 const result=resolve(s,cmd)
 assert.equal(result.turns,moves.length)
 assert.equal(result.won,state.winner===0)
 assert.equal(result.draw,state.winner===2)
 const partyLives=state.teams[0].every(u=>u.hp>0)
 assert.equal(result.bits,result.won?1+2*Number(partyLives)+4*Number(moves.length<=par(id)):0)
 return cmd
}
const simple=(moves,priority=[0,1,2])=>battle=>{
 const actor=battle.teams[0].findIndex(u=>u.hp)
 const target=priority.find(i=>battle.teams[1][i].hp)
 return moves.map(move=>({actor,target,move})).find(a=>legal(battle,a))
}

test('A returning keeper gets four founders plus verified nursery births, never wild sightings or campaign unlocks',()=>{
 assert.deepEqual(roster,['ember','brook','fern','voltclaw'])
 const legacy=readStarfall({book:{wraith:2,ember:2,voltclaw:2},traces:{sunburst:2},cover:'sunburst'})
 assert.deepEqual(rosterOf(legacy),roster)
 let log=legacy
 function send(action,fields){log=record(log,{event:'brood',value:{action,...fields}},1700000000000)}
 send('pair',{a:1,b:3})
 const species='ashdrift'
 for(const [stage,step] of careSteps(species).entries())send('tend',{species,step,stage})
 assert.deepEqual(rosterOf(log),roster)
 send('hatch',{species})
 const expanded=rosterOf(log)
 assert.deepEqual(expanded,[...roster,species])
 const fake=copy(log)
 fake.nursery.roster.push({id:7,species:'solstice',parents:[1,3],generation:9})
 assert.deepEqual(rosterOf(fake),expanded)
 const s=readAdventure(jetty(),expanded)
 assert.equal(s.xp.ashdrift,0)
 assert.deepEqual(s.records,jetty().records)
 const party=['ashdrift','voltclaw','fern']
 assert.deepEqual(apply(s,{action:'party',party},expanded).party,party)
 assert.deepEqual(readAdventure({...s,party},roster).party,roster.slice(0,3))
})

test('Defaults, capped XP and gated records survive reload. Invalid fields cannot order a new team or award stars',()=>{
 assert.deepEqual(fresh(),{party:['ember','brook','fern'],mode:'classic',chapter:0,glass:null,wings:{},records:{},xp:{ember:0,brook:0,fern:0,voltclaw:0}})
 for(const raw of [null,'',[],true,{party:['ember','brook','brook'],mode:'easy',records:{m2:{wins:5},h5:{wins:99}}}]){
   assert.deepEqual(readAdventure(raw,roster),fresh())
 }
 const raw={party:['fern','brook','voltclaw'],mode:'story',
   xp:{ember:9999,fern:7,brook:'35',voltclaw:-1,solstice:10},
   records:{m1:{wins:1,master:true,turns:15,failures:2},m2:{wins:2,stars:99,bits:999,turns:999,failures:99},
     m3:{wins:0},m4:{wins:20},h1:{wins:1},unknown:{wins:10}}}
 const s=readAdventure(raw,roster)
 assert.deepEqual(s.party,raw.party)
 assert.equal(s.mode,'story')
 assert.deepEqual(s.xp,{ember:63,fern:7,brook:0,voltclaw:0})
 assert.deepEqual(roster.map(id=>level(s,id)),[10,1,2,1])
 assert.deepEqual(Object.keys(s.records),['m1','m2'])
 assert.deepEqual(s.records.m1,{wins:1,bits:7,stars:3,turns:0,failures:0,master:false})
 assert.equal(s.records.m2.bits,1)
 assert.equal(s.records.m2.stars,1)
 assert.equal(s.records.m2.failures,5)
 assert.ok(s.records.m2.turns<=30)
 raw.party[0]='solstice'
 raw.records.m1.wins=0
 assert.equal(s.party[0],'fern')
 assert.equal(s.records.m1.wins,1)
 assert.deepEqual(readAdventure(copy(s),roster),s)
})

test('The map enforces the whole story, every detour and all five secret gates',()=>{
 assert.deepEqual([main.length,side.length,secrets.length],[15,10,5])
 assert.equal(new Set(all).size,30)
 assert.deepEqual(new Set(all),new Set(Object.keys(quests)))
 assert.deepEqual(all.filter(id=>available(fresh(),id)),['m1'])
 assert.equal(nextSite(fresh()),'m1')
 const requirements={}
 main.forEach((id,i)=>requirements[id]=i?['m'+i]:[])
 side.forEach((id,i)=>requirements[id]=['m'+[1,3,5,6,8,9,10,11,13,14][i]])
 Object.assign(requirements,{h1:['s1','s2'],h2:['s3','s4','s5'],h3:['s6','s7','s8'],h4:['s9','s10'],h5:['m15','h1','h2','h3','h4']})
 assert.deepEqual(Object.fromEntries(all.map(id=>[id,needs[id]])),requirements)
 for(const id of all){
   const s=fresh()
   for(const req of requirements[id])s.records[req]={wins:1}
   assert.ok(available(s,id))
   for(const req of requirements[id]){
     s.records[req].wins=0
     assert.ok(!available(s,id))
     assert.equal(resolve(s,puzzle(id)),null)
     assert.equal(apply(s,puzzle(id),roster),s)
     s.records[req].wins=1
   }
 }
})

test('Forged parties, puzzle answers, impossible turns and asserted combat outcomes are rejected',()=>{
 const s=fresh()
 for(const party of [undefined,null,{},new Array(3),['ember','fern'],roster,['ember','ember','fern'],
   ['ember','ashdrift','fern'],['ember','constructor','brook'],['fern',1,'brook']]){
   assert.equal(apply(s,{action:'party',party},roster),s)
 }
 for(const mode of ['easy','MASTER',1,{},null])assert.equal(change(s,mode),s)
 for(const id of ['m2','m15','h5','__proto__','constructor','',false,['m1']]){
   assert.equal(apply(s,{...puzzle('m1'),id},roster),s)
 }
 for(const answers of [null,{},'120',[],[0,1,2],[1,2,0,0],new Array(3),[1,2,'0'],Array(4097).fill(0)]){
   assert.equal(apply(s,{...puzzle('m1'),answers,wins:1},roster),s)
 }
 const before=jetty(),valid=play(before,'m2')
 for(const moves of [null,[],{},new Array(31),[{}],valid.moves.slice(0,-1),
   [...valid.moves,valid.moves[0]],[{actor:1,move:'ultimate',target:2},...valid.moves],
   [{actor:1,move:'signature',target:2,targetSide:1},...valid.moves]]){
   const cmd={action:'attempt',id:'m2',moves,answers:[1,2,0],winner:0,won:true,bits:7,xp:63}
   assert.equal(resolve(before,cmd),null)
   assert.equal(apply(before,cmd,roster),before)
 }
 assert.equal(apply(before,{...valid,action:'reward'},roster),before)
})

test('A loss never grants XP. Story and Classic offer retry help. Master stays fixed.',()=>{
 assert.deepEqual(modes,['story','classic','master'])
 const original=jetty()
 const lose=s=>apply(s,{...play(s,'m2',simple(['mark'])),won:true,xp:999,bits:7},roster)
 for(const mode of modes){
   const s=change(original,mode),after=lose(s)
   assert.deepEqual(after.xp,original.xp)
   assert.ok(!done(after,'m2')&&!available(after,'m3'))
   assert.deepEqual(after.records.m2,{wins:0,turns:0,bits:0,stars:0,failures:1,master:false})
   assert.deepEqual(readAdventure(copy(after),roster),after)
   const prev=buildFight(s,'m2').difficulty,now=buildFight(after,'m2').difficulty
   assert.equal(now,mode==='master'?prev:Math.max(.7,Math.round((prev-.065)*1000)/1000))
 }
 let master=change(original,'master')
 for(let i=0;i<7;i++)master=lose(master)
 assert.equal(master.records.m2.failures,5)
 const classic=change(master,'classic')
 assert.equal(buildFight(classic,'m2').difficulty,.7)
 const recovered=apply(classic,play(classic,'m2'),roster)
 assert.equal(recovered.records.m2.failures,0)
 assert.ok(available(recovered,'m3'))
})

test('A quick win and a full-party Master victory combine stars, best turns and a permanent Master seal',()=>{
 let s=jetty()
 const quick=play(s,'m2',simple(['skill','attack'],[0,2,1]))
 const a=resolve(s,quick)
 assert.equal(a.bits,5)
 s=apply(s,quick,roster)
 assert.deepEqual(s.xp,{ember:6,brook:6,fern:6,voltclaw:0})
 assert.equal(s.records.m2.stars,2)
 s=change(s,'master')
 const full=play(s,'m2'),b=resolve(s,full)
 assert.equal(b.bits,3)
 assert.equal(reward(s,'m2'),1)
 s=apply(s,full,roster)
 assert.deepEqual(s.xp,{ember:7,brook:7,fern:7,voltclaw:0})
 assert.equal(level(s,'ember'),2)
 assert.equal(buildFight(s,'m2').teams[0][0].level,2)
 const best={wins:2,bits:7,stars:3,turns:Math.min(a.turns,b.turns),failures:0,master:true}
 assert.deepEqual(s.records.m2,best)
 const loss=play(s,'m2',simple(['mark']))
 s=apply(s,loss,roster)
 assert.deepEqual(s.records.m2,{...best,failures:1})
 assert.equal(s.xp.ember,7)
 assert.ok(available(s,'m3'))
 const party=['voltclaw','brook','fern']
 s=apply(change(s,'story'),{action:'party',party},roster)
 s=apply(s,play(s,'m2'),roster)
 assert.equal(s.records.m2.master,true)
 assert.deepEqual(s.xp,{ember:7,brook:8,fern:8,voltclaw:1})
})

test('A keeper can finish 30 quests in Story and Classic using only the original trio and authentic transcripts',()=>{
 for(const mode of ['story','classic']){
   const owner={...newSave(),coins:837,food:231,egg:'sunroot',pairedAt:1777777777000,
     skyLeague:{team:['ember','brook','voltclaw'],records:{'t-ember':{bits:1,best:8,actors:1}}},
     starfall:readStarfall({book:{ember:2},fave:'ember',lodge:'beach'}),clears:{0:{score:135}}}
   const prior=copy(owner)
   let s=change(fresh(),mode),xp=0,fights=0
   for(const id of all){
     assert.equal(nextSite(s),id)
     assert.ok(available(s,id))
     const fight=encounter(id)
     const command=fight?play(s,id):puzzle(id)
     if(fight)fights++
     const result=resolve(s,command)
     assert.ok(result?.won,mode+' '+id)
     const rewardXP=id[0]==='s'?2:id[0]==='h'||fight?.boss?4:3
     assert.equal(reward(s,id),rewardXP)
     const before=copy(s)
     const next=apply(s,command,roster)
     assert.deepEqual(s,before)
     assert.ok(done(next,id))
     xp=Math.min(63,xp+rewardXP)
     assert.deepEqual(next.xp,{ember:xp,brook:xp,fern:xp,voltclaw:0})
     const r=next.records[id]
     assert.equal(r.stars,countStars(result.bits))
     assert.equal(r.bits,result.bits)
     assert.equal(r.wins,1)
     assert.equal(r.turns,result.turns)
     const {adventure,...unchanged}=migrateGrowth(copy({...owner,adventure:next}))
     assert.deepEqual(unchanged,prior)
     s=readAdventure(adventure,rosterOf(unchanged.starfall))
     assert.deepEqual(s,next)
   }
   assert.equal(fights,15)
   assert.equal(nextSite(s),undefined)
   assert.equal(level(s,'ember'),10)
   assert.equal(level(s,'voltclaw'),1)
   assert.equal(Object.keys(s.records).length,30)
 }
})

test('Only in-order commands from the current frame may advance this player’s save',t=>{
 const origin='https://adventure.invalid'
 let receive,close,current=true,online=true,writes=0
 const owner={...newSave(),coins:300,muted:true},original=copy(owner),messages=[]
 const child={postMessage(data,to){assert.equal(to,origin);messages.push(copy(data))}}
 const frame={contentWindow:child,style:{},setAttribute(){},focus(){},remove(){}}
 const root={firstElementChild:{},querySelector:()=>({}),append(){}}
 const globals={window:{addEventListener(type,fn){if(type==='message')receive=fn},removeEventListener(){}},
   location:{origin},document:{createElement:()=>frame}}
 t.after(()=>close?.())
 for(const [key,value] of Object.entries(globals)){
   const old=Object.getOwnPropertyDescriptor(globalThis,key)
   Object.defineProperty(globalThis,key,{configurable:true,value})
   t.after(()=>{if(old)Object.defineProperty(globalThis,key,old);else delete globalThis[key]})
 }
 close=visitWilds(root,owner,()=>{writes++;return online},()=>current,()=>{})
 const deliver=(data,overrides)=>receive({origin,source:child,data,...overrides})
 const ready={type:'wilds-ready'}
 deliver(ready,{source:{}})
 assert.equal(messages.length,0)
 deliver(ready)
 const intro=messages[0]
 assert.equal(intro.type,'wilds-start')
 assert.deepEqual(intro.progress,fresh())
 assert.deepEqual(intro.roster,roster)
 assert.ok(!('coins' in intro)&&!('playerId' in intro))
 const step=(seq,cmd)=>({type:'wilds-step',token:intro.token,cmd:{seq,...cmd}})
 const first=step(1,puzzle('m1'))
 deliver(first,{origin:'https://other.invalid'})
 deliver(first,{source:{}})
 deliver({...first,token:'stale'})
 deliver(step(2,puzzle('m1')))
 current=false
 deliver(first)
 current=true
 assert.equal(writes,0)
 assert.deepEqual(owner,original)
 deliver(first)
 deliver(first)
 assert.equal(writes,1)
 assert.deepEqual(owner.adventure,jetty())
 deliver(step(2,{action:'attempt',id:'m2',winner:0,bits:7,xp:63,moves:[]}))
 assert.equal(messages.at(-1).type,'wilds-reset')
 assert.equal(messages.at(-1).seq,2)
 assert.deepEqual(messages.at(-1).progress,jetty())
 assert.equal(writes,1)
 online=false
 deliver(step(3,play(jetty(),'m2')))
 assert.equal(messages.at(-1).type,'wilds-warning')
 assert.equal(writes,2)
 const {adventure,...unchanged}=owner
 assert.ok(done(adventure,'m2'))
 assert.deepEqual(unchanged,original)
 close()
 close=undefined
 deliver(step(4,puzzle('m3')))
 assert.equal(writes,2)
})
