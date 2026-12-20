import test from 'node:test'
import assert from 'node:assert/strict'
import {migrateGrowth,newSave} from '../docs/game.mjs'
import {quests,emberQuests,allQuests,solution} from '../src/adventure/story.mjs'
import {encounter} from '../src/adventure/encounters.mjs'
import {preview} from '../src/adventure/combat.mjs'
import {choose} from './adventure-bot.mjs'
import {rosterOf,main,all,emberMain,emberSide,emberSecrets,emberAll,needs,chapterOf,isEmber,sitesFor,canTravel,
 readAdventure,apply,done,available,nextSite,buildFight,level,reward,resolve,glassWins,hasWing} from '../src/adventure/progress.mjs'

const roster=rosterOf()
const read=raw=>readAdventure(raw,roster)
const copy=x=>JSON.parse(JSON.stringify(x))
const change=(s,cmd)=>apply(s,cmd,roster)
const travel=(s,chapter)=>change(s,{action:'travel',chapter})
const equip=(s,glass)=>change(s,{action:'glass',glass})
const puzzle=id=>({action:'attempt',id,answers:solution(id)})
const records=ids=>Object.fromEntries(ids.map(id=>[id,{wins:1,bits:7}]))
const ready=(ids=[],fields={})=>read({records:records([...main,...ids]),mode:'story',chapter:1,...fields})
const wingSites=['e2','e4','e5','e7','e9','e10','e11','e13','e14','e15','d4','d6','d9','v1','v5']

// Produce only legitimate inputs. The host simulates them again, rather
// than trusting the expected result, state or party from the game frame.
function play(s,id,policy=choose){
 let fight=buildFight(s,id)
 if(!fight)return puzzle(id)
 const moves=[]
 while(fight.winner===null){
   assert.ok(moves.length<30,id)
   const move=policy(fight)
   moves.push(move)
   fight=preview(fight,move).state
 }
 return {action:'attempt',id,moves}
}

test('The four maps have independent records with stable IDs and mastery marks',()=>{
 assert.deepEqual(all,Object.keys(quests))
 assert.deepEqual(emberAll,Object.keys(emberQuests))
 assert.deepEqual([emberMain.length,emberSide.length,emberSecrets.length],[15,10,5])
 assert.deepEqual([0,1,2,3].map(c=>sitesFor(c).length),[30,9,11,10])
 const sites=[0,1,2,3].flatMap(sitesFor)
 assert.equal(new Set(sites).size,60)
 assert.deepEqual(new Set(sites),new Set(Object.keys(allQuests)))
 assert.deepEqual(new Set(Object.keys(needs)),new Set(sites))
 assert.deepEqual(emberAll.filter(id=>encounter(id)),wingSites)
 const gates=[1,3,4,6,7,8,9,11,12,14]
 for(const [i,id] of emberMain.entries())assert.deepEqual(needs[id],[i?'e'+i:'m15'])
 for(const [i,id] of emberSide.entries())assert.deepEqual(needs[id],['e'+gates[i]])
 assert.deepEqual(emberSecrets.map(id=>needs[id]),[
   ['e5','d1','d2','d3'],['d4','d5'],['d6','d7'],['d8','d9'],['e15','d10','v1','v2','v3','v4']
 ])
 for(const [chapter,prefixes] of [[0,['m','s','h']],[1,['e','d','v']],[2,['e','d','v']],[3,['e','d','v']]]){
   const ids=sitesFor(chapter)
   assert.deepEqual([...new Set(ids.map(id=>id[0]))],prefixes)
   for(const id of ids){
     assert.equal(chapterOf(id),chapter)
     assert.equal(isEmber(id),chapter>0)
   }
 }
 for(const id of ['m16','v0','e01','__proto__',null,{},['e1']]){
   assert.equal(chapterOf(id),-1)
   assert.equal(isEmber(id),false)
   assert.equal(available(read(),id),false)
 }
})

test('Loading an 11.0 island preserves stars and training. Orphaned quests, travel and awards are discarded',()=>{
 const legacy={
   party:['voltclaw','fern','brook'],mode:'master',xp:{ember:63,brook:22,voltclaw:29,fern:63},
   records:records([...all].reverse())
 }
 legacy.records.m2={wins:3,bits:5,turns:9,master:true,failures:2}
 const restored=read(legacy)
 assert.deepEqual(restored.party,legacy.party)
 assert.deepEqual(restored.xp,legacy.xp)
 assert.equal(restored.mode,'master')
 assert.deepEqual(restored.records.m2,{...legacy.records.m2,stars:2})
 assert.deepEqual(Object.keys(restored.records),all)
 assert.equal(restored.chapter,0)
 assert.equal(restored.glass,null)
 assert.deepEqual(restored.wings,{})
 assert.ok(canTravel(restored,1))
 assert.equal(nextSite(restored,1),'e1')
 assert.equal(nextSite(restored),undefined)
 const orphan=read({...legacy,chapter:3,glass:'tide',wings:{ember:32767},records:{...records(emberAll),...legacy.records,m14:{wins:0}}})
 assert.equal(orphan.chapter,0)
 assert.deepEqual(orphan.wings,{})
 assert.equal(orphan.glass,null)
 for(const id of ['m15','h5',...emberAll])assert.equal(orphan.records[id],undefined,id)
 const valid=read({...legacy,chapter:3,glass:'sun',records:{...records([...emberAll].reverse()),...legacy.records}})
 assert.deepEqual(read(copy(valid)),valid)
 assert.equal(valid.chapter,3)
 assert.equal(valid.glass,'sun')
 assert.deepEqual(valid.records.m2,restored.records.m2)
 assert.notEqual(valid.records.e2,valid.records.m2)
 for(const id of emberAll){
   for(const req of needs[id]){
     const broken=copy(valid)
     delete broken.records[req]
     assert.equal(read(broken).records[id],undefined,id+' needs '+req)
   }
 }
})

test('Only the current map accepts transcripts, including when another map is open for travel',()=>{
 const blank=read(),open=ready()
 assert.ok(canTravel(blank))
 assert.equal(nextSite(blank,1),undefined)
 for(const chapter of [1,2,3,4,-1,'1',NaN,Infinity,{},[],['1'],null,undefined]){
   assert.equal(travel(blank,chapter),blank)
   if(![1,2,3].includes(chapter))assert.deepEqual(sitesFor(chapter),[])
 }
 assert.equal(change(blank,puzzle('e1')),blank)
 assert.equal(equip(open,'sun'),open)
 assert.equal(travel(open,2),open)
 const home=travel(open,0)
 assert.equal(resolve(home,puzzle('e1')),null)
 assert.equal(change(home,puzzle('e1')),home)
 assert.equal(change(open,puzzle('m1')),open)
 const s=change(open,puzzle('e1'))
 assert.ok(done(s,'e1'))
 assert.equal(change(s,puzzle('e3')),s)
 assert.equal(change(s,{...puzzle('e1'),answers:solution('m1')}),s)
 const early=ready(emberMain.slice(0,4))
 const onward=ready(emberMain.slice(0,5))
 assert.equal(travel(early,2),early)
 assert.equal(change(onward,puzzle('e6')),onward)
 assert.equal(travel(onward,2).chapter,2)
 assert.equal(travel(onward,3),onward)
 const last=ready(emberMain.slice(0,10))
 assert.equal(travel(last,3).chapter,3)
 assert.equal(change(last,play(travel(last,3),'e11')),last)
 const waiting=ready([...emberMain,...emberSide,'v4'],{chapter:3})
 assert.equal(nextSite(waiting,3),undefined)
 assert.ok(!available(waiting,'v5')&&available(waiting,'v1'))
})

test('Beads are optional, exclusive, reusable and inert in Emerald Wilds',()=>{
 const start=ready(['e1'])
 const sun=equip(start,'sun'),tide=equip(sun,'tide')
 const loadout=(s,id='e2')=>buildFight(s,id).teams.map(side=>side.map(u=>[u.focus,u.ward]))
 const standard=[[1,0],[1,0],[1,0]]
 assert.deepEqual(loadout(start),[standard,standard])
 assert.deepEqual(loadout(sun),[[[2,0],[1,0],[1,0]],standard])
 assert.deepEqual(loadout(tide),[[[1,20],[1,20],[1,20]],standard])
 assert.deepEqual(loadout(equip(tide,null)),loadout(start))
 assert.deepEqual(loadout(equip(tide,'sun')),loadout(sun))
 assert.deepEqual(loadout(tide,'m2'),loadout(start,'m2'))
 assert.equal(read({...sun,glass:'both'}).glass,null)
 for(const invalid of ['both','wave',1,true,{},[],['tide'],undefined])assert.equal(equip(sun,invalid),sun)
 const home=read(travel(tide,0))
 assert.equal(home.glass,'tide')
 assert.equal(equip(home,'sun'),home)
 assert.deepEqual(loadout(travel(home,1)),loadout(tide))
 assert.deepEqual(loadout(home,'m2'),[standard,standard])
 for(const active of [sun,tide]){
   const command=play(active,'e2')
   const victory=change(active,command)
   assert.equal(victory.records.e2.wins,1)
   assert.deepEqual(loadout(read(copy(victory))),loadout(active))
 }
})

test('Glass Wings require five different victories starting at level ten, never a puzzle, a loss or a repeated fight',()=>{
 let s=ready([...emberMain,...emberSide,...emberSecrets],{xp:{ember:63,brook:62,fern:63,voltclaw:63}})
 const next=(id)=>{s=change(s,play(s,id));assert.ok(done(s,id))}
 next('e2')
 assert.equal(glassWins(s,'ember'),1)
 assert.equal(level(s,'brook'),10)
 assert.equal(glassWins(s,'brook'),0)
 next('e2')
 assert.equal(glassWins(s,'brook'),1)
 assert.equal(glassWins(s,'ember'),1)
 next('e1')
 assert.equal(glassWins(s,'ember'),1)
 next('e4');next('e5');next('v1')
 assert.equal(glassWins(s,'ember'),4)
 assert.equal(hasWing(s,'ember'),false)
 s=travel(s,2)
 s=change(s,{action:'party',party:['ember','brook','voltclaw']})
 next('e7')
 assert.deepEqual(roster.map(id=>glassWins(s,id)),[5,5,4,1])
 assert.deepEqual(roster.map(id=>hasWing(s,id)),[true,true,false,false])
 const home=travel(s,0)
 assert.deepEqual(change(home,play(home,'m2')).wings,s.wings)
 const defeat=change(travel(s,3),{action:'mode',mode:'master'})
 const cmd=play(defeat,'v5',state=>({actor:state.teams[0].findIndex(u=>u.hp),move:'mark',target:state.teams[1].findIndex(u=>u.hp)}))
 assert.equal(resolve(defeat,cmd).won,false)
 assert.deepEqual(change(defeat,cmd).wings,s.wings)
 assert.deepEqual(read(copy(s)),s)
 const hostile=ready(['e1','e2'],{xp:{ember:63,brook:62,fern:63,voltclaw:63},
  wings:{ember:32767,brook:1,fern:65535,voltclaw:'5',solstice:1}})
 assert.deepEqual(hostile.wings,{ember:1})
})

test('Both campaigns play through all 60 sites with founder dragons, preserving each map on every reload',()=>{
 for(const [mode,glass] of [['story','sun'],['classic','tide']]){
   let s=read({mode})
   const island={...newSave(),coins:471,food:12,egg:'sunroot',pairedAt:1777777777000,
     skyLeague:{team:['ember','brook','voltclaw'],records:{'t-ember':{bits:1,best:8,actors:1}}}}
   let previous=null
   for(const chapter of [0,1,2,3]){
     s=travel(s,chapter)
     assert.equal(s.chapter,chapter)
     for(const id of sitesFor(chapter)){
       assert.equal(nextSite(s,chapter),id)
       assert.ok(available(s,id))
       const amount=emberSide.includes(id)?2:emberSecrets.includes(id)||encounter(id)?.boss?4:3
       if(isEmber(id))assert.equal(reward(s,id),amount)
       for(let i=0;i<6&&!done(s,id);i++){
         const before=copy(s)
         const result=change(s,play(s,id))
         assert.notEqual(result,s)
         assert.deepEqual(before,s)
         const {adventure,...rest}=migrateGrowth(copy({...island,adventure:result}))
         assert.deepEqual(rest,island)
         s=read(adventure)
         assert.deepEqual(s,result)
         assert.equal(s.chapter,chapter)
       }
       assert.ok(done(s,id),mode+' '+id)
       if(id==='e1')s=equip(s,glass)
       if(previous)for(const old of all)assert.deepEqual(s.records[old],previous[old])
     }
     if(!chapter)previous=copy(s.records)
     assert.equal(nextSite(s,chapter),undefined)
   }
   assert.equal(Object.keys(s.records).length,60)
   assert.deepEqual(roster.map(id=>glassWins(s,id)),[15,15,15,0])
   assert.deepEqual(roster.map(id=>level(s,id)),[10,10,10,1])
   assert.equal(s.glass,glass)
   assert.deepEqual(travel(travel(s,0),3),s)
 }
})
