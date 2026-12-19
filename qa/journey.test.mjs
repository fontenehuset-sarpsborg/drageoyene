import {test} from 'node:test'
import assert from 'node:assert/strict'
import {BALANCE as B,act,claim,createBattle,newSave,personalStats,startWild,startPair,hatch} from '../docs/game.mjs'
import {initialize,findSpace,place,purchaseAction,storeItems,unlock} from '../docs/land.mjs'
import {FARM,feed} from '../docs/care.mjs'
import {journey,collectQuest,wearHonor,rememberBond} from '../docs/journey.mjs'

const reload=s=>JSON.parse(JSON.stringify(s))
const quests=j=>[...j.chapters.flatMap(c=>c.tasks),...j.side]
const task=(s,id)=>quests(journey(s)).find(q=>q.id===id)
const fresh=()=>{
  const s=newSave()
  initialize(s)
  return s
}

function buy(s,type){
  assert.ok(place(s,findSpace(s,type,11,14)))
  return s.sites.length-1
}

function beach(s){
  const b=createBattle(B.stages[0],s.team,s.levels)
  b.tactical=true
  while(b.status==='active')assert.ok(act(b,{type:'attack'}))
  assert.equal(b.status,'won')
  assert.ok(claim(s,0,b))
}

function reject(s,id,fn=collectQuest){
  const before=structuredClone(s)
  assert.equal(fn(s,id),false)
  assert.deepEqual(s,before)
}

test('Opening the journal is read-only and a new keeper must earn every reward',()=>{
  const s=fresh(),before=structuredClone(s),j=journey(s)
  assert.equal(j.level,1)
  assert.equal(j.xp,0)
  assert.equal(j.ready.length,0)
  assert.equal(j.chapters.length,6)
  assert.equal(j.chapters.filter(c=>c.open).length,1)
  assert.ok(j.chapters.every(c=>c.tasks.length===3&&!c.done))
  const ids=quests(j).map(q=>q.id)
  assert.equal(new Set(ids).size,ids.length)
  for(const id of [...ids,'all','constructor','__proto__','',null,{},['beach']])reject(s,id)
  for(const id of ['pilot','unknown','toString'])reject(s,id,wearHonor)
  assert.deepEqual(s,before)
})

test('Quest rewards can be collected once across victories, restarts and repeated taps',()=>{
  const s=fresh()
  beach(s)
  assert.ok(task(s,'beach').done)
  const {coins,food}=s
  assert.ok(collectQuest(s,'beach'))
  assert.equal(s.coins,coins+20)
  assert.equal(s.food,food)
  assert.equal(journey(s).xp,40)
  assert.ok(task(s,'beach').claimed)
  reject(s,'beach')
  const back=reload(s)
  beach(back)
  reject(back,'beach')
  assert.equal(journey(back).xp,40)
  assert.ok(feed(back,'ember'))
  const left=back.food
  assert.ok(collectQuest(back,'meal'))
  assert.equal(back.food,left+8)
  assert.equal(journey(back).xp,70)
  reject(reload(back),'meal')
})

test('Past achievements count before claiming, including finished meals and a stored farm',()=>{
  const s=fresh()
  assert.ok(feed(s,'fern',true))
  assert.equal(s.meals.fern,0)
  assert.ok(task(s,'meal').done)
  const i=buy(s,FARM)
  assert.ok(storeItems(s,[i]))
  beach(s)
  const legacy=reload(s)
  delete legacy.journey
  const before=structuredClone(legacy),j=journey(legacy)
  assert.ok(j.chapters[0].done&&j.chapters[1].open)
  assert.equal(j.xp,0)
  assert.deepEqual(legacy,before)
  for(const id of ['meal','farm','beach'])assert.ok(collectQuest(legacy,id))
  assert.equal(journey(legacy).level,2)
  assert.equal(journey(legacy).xp,100)
  assert.equal(journey(reload(legacy)).xp,100)
})

test('Complete objectives in future chapters cannot be collected through an early claim',()=>{
  const s=fresh()
  for(let i=0;i<B.stages.length;i++)s.clears[i]={medals:3,score:1500}
  const j=journey(s)
  assert.ok(!j.chapters[1].open)
  const later=j.chapters.slice(1).flatMap(c=>c.tasks)
  for(const q of later)reject(s,q.id)
  assert.ok(collectQuest(s,'all'))
  assert.ok(!later.some(q=>s.journey.claimed.includes(q.id)))
  reject(s,'all')
  buy(s,FARM)
  assert.ok(feed(s,'ember',true))
  assert.ok(journey(s).chapters[1].open)
  assert.ok(journey(s).chapters[1].tasks.some(q=>q.done&&!q.claimed))
})

test('An earned honor is freely wearable and changes neither combat nor the island inventory',()=>{
  const s=fresh()
  beach(s)
  assert.ok(journey(s).honors.some(h=>h.id==='pilot'&&h.open))
  const before=structuredClone(s),stats=s.team.map(id=>personalStats(s,id))
  assert.ok(wearHonor(s,'pilot'))
  assert.equal(s.journey.worn,'pilot')
  assert.equal(journey(reload(s)).worn,'pilot')
  assert.deepEqual(s.team.map(id=>personalStats(s,id)),stats)
  for(const [key,value] of Object.entries(before))if(key!=='journey')assert.deepEqual(s[key],value,key)
  reject(s,'forged',wearHonor)
  assert.equal(journey(s).xp,0)
})

function veteran(){
  const s=fresh()
  s.coins=5000
  for(let i=0;i<B.stages.length;i++)s.clears[i]={medals:3,score:1900}
  s.trials=Object.fromEntries(B.trials.map((_,i)=>[i,true]))
  for(const r of [1,2])assert.ok(unlock(s,r))
  for(const t of [FARM,B.academy.building,1,2,3,4,5,9])buy(s,t)
  assert.ok(purchaseAction(s,s.sites.findIndex(p=>p?.t===FARM),'upgrade'))
  s.levels.ember=B.maxLevel
  s.academy={ember:{best:[4,2,4]}}
  s.favorites=['fern']
  delete s.journey
  return s
}

test('Keeper goals separate the first level, a level-three flock and adult evolution',()=>{
  const s=veteran()
  s.levels.ember=1
  assert.equal(task(s,'grow').done,false)
  s.levels.ember=2
  assert.ok(task(s,'grow').done)
  s.levels.fern=s.levels.brook=3
  assert.equal(task(s,'flock').progress,2)
  s.levels.ember=3
  assert.ok(task(s,'flock').done)
  s.levels.ember=11
  const adult=task(s,'adult')
  assert.ok(adult.open)
  assert.equal(adult.goal,B.growth[2])
  assert.equal(adult.progress,11)
  reject(s,'adult')
  s.levels.ember=12
  assert.ok(collectQuest(s,'adult'))
  reject(reload(s),'adult')
})

test('A veteran save can finish the story retroactively and collecting all preserves previous rewards',()=>{
  const s=veteran()
  assert.ok(startWild(s,['ember','fern'],0,()=>.4))
  assert.ok(hatch(s,s.egg,2*B.phaseMs))
  const j=journey(s)
  assert.ok(j.chapters.every(c=>c.open&&c.done))
  assert.ok(collectQuest(s,'meal'))
  const snapshot=reload(s)
  const pending=quests(j).filter(q=>q.done&&q.id!=='meal')
  const sum=key=>pending.reduce((a,q)=>a+(q[key]||0),0)
  assert.ok(collectQuest(s,'all'))
  assert.equal(s.coins,snapshot.coins+sum('coins'))
  assert.equal(s.food,snapshot.food+sum('food'))
  assert.equal(journey(s).xp,30+sum('xp'))
  assert.equal(journey(s).ready.length,0)
  assert.equal(new Set(s.journey.claimed).size,pending.length+1)
  for(const key of Object.keys(snapshot))if(!['coins','food','journey'].includes(key))assert.deepEqual(s[key],snapshot[key],key)
  const restored=reload(s)
  reject(restored,'all')
  for(const q of pending)reject(restored,q.id)
})

test('Duplicate claim IDs, unknown ids and invalid weekly records cannot multiply earned XP',()=>{
  const s=fresh()
  beach(s)
  s.journey={claimed:['beach','beach','forged','__proto__'],weekXP:20}
  assert.equal(journey(s).xp,60)
  reject(s,'beach')
  for(const value of [null,-10,0.5,'20',NaN,Infinity]){
    s.journey.weekXP=value
    assert.equal(journey(s).xp,40)
  }
})

test('The final Keeper rank is attainable without a timer, weekly XP or a specific hatch',()=>{
  const s=veteran()
  s.levels.fern=s.levels.brook=3
  assert.ok(collectQuest(s,'all'))
  const j=journey(s)
  assert.ok(j.complete)
  assert.equal(j.level,B.journey.ranks.length)
  assert.equal(j.rank,B.journey.ranks.at(-1))
  assert.ok(j.xp>B.journey.levelXP*(j.level-1))
  assert.ok(wearHonor(s,'legend'))
  assert.equal(journey(s).worn,'legend')
  assert.ok(wearHonor(s,''))
  assert.equal(journey(s).worn,'')
  assert.ok(!s.journey.weekXP&&!s.egg&&!s.hatched.length)
})

test('An egg counts for pairing immediately, but needs both phases before rewards for hatching',()=>{
  const s=fresh(),start=Date.UTC(2026,11,19)
  assert.ok(startPair(s,'sunroot',start))
  assert.ok(collectQuest(s,'pair'))
  const before=structuredClone(s)
  assert.equal(hatch(s,'sunroot',start+2*B.phaseMs-1),false)
  reject(s,'hatch')
  reject(s,'wild')
  assert.deepEqual(s,before)
  assert.ok(hatch(s,'sunroot',start+2*B.phaseMs))
  assert.ok(collectQuest(s,'hatch'))
  reject(s,'pair')
  reject(s,'wild')
  assert.ok(journey(s).honors.some(h=>h.id==='keeper'&&h.open))
  const count=task(s,'twelve').progress
  for(let n=1;n<=3;n++){
    assert.ok(startWild(s,['ember','fern'],start+2*n*B.phaseMs,()=>.4))
    assert.ok(hatch(s,s.egg,start+2*(n+1)*B.phaseMs))
  }
  assert.equal(task(s,'twelve').progress,count)
  assert.ok(collectQuest(s,'wild'))
  reject(reload(s),'wild')
})

test('An unstarred friend still counts and removing the favorite cannot reset the reward',()=>{
  const s=fresh()
  s.favorites=['missing']
  rememberBond(s)
  reject(s,'friend')
  s.favorites=['brook']
  rememberBond(s)
  s.favorites=[]
  const back=reload(s)
  assert.ok(collectQuest(back,'friend'))
  back.favorites=['brook']
  rememberBond(back)
  reject(back,'friend')
})

test('One level is earned per 100 XP and eligibility for each Keeper crest survives reload',()=>{
  const s=fresh(),ranks=B.journey.ranks
  for(let i=0;i<ranks.length;i++){
    const level=i+1
    s.journey={weekXP:i*B.journey.levelXP}
    const j=journey(reload(s))
    assert.equal(j.level,level)
    assert.equal(j.rank,ranks[i])
    for(const [id,,,metric,goal] of B.journey.honors){
      if(metric!=='rank')continue
      assert.equal(j.honors.find(h=>h.id===id).open,level>=goal)
    }
    s.journey.weekXP+=B.journey.levelXP-B.journey.week.xp
    assert.equal(journey(s).level,level)
  }
  s.journey.weekXP+=B.journey.week.xp
  assert.equal(journey(s).level,ranks.length)
})

test('Every permanent objective is achievable and individual payouts equal Collect all',()=>{
  const s=veteran()
  s.levels.ember=19
  s.levels.fern=s.levels.brook=3
  let now=0
  for(const id of ['sunroot','skytide','jade']){
    assert.ok(startPair(s,id,now))
    now+=2*B.phaseMs
    assert.ok(hatch(s,id,now))
  }
  assert.ok(startWild(s,['ember','fern'],now,()=>.4))
  assert.ok(hatch(s,s.egg,now+2*B.phaseMs))
  const all=reload(s),tasks=quests(journey(s))
  assert.equal(tasks.length,27)
  assert.equal(journey(s).ready.length,tasks.length)
  assert.ok(collectQuest(all,'all'))
  for(const q of tasks.reverse())assert.ok(collectQuest(s,q.id))
  assert.deepEqual(new Set(all.journey.claimed),new Set(s.journey.claimed))
  assert.equal(s.food,all.food)
  assert.equal(s.coins,all.coins)
  assert.equal(journey(s).xp,journey(all).xp)
  const honors=journey(s).honors
  assert.equal(honors.length,12)
  assert.deepEqual(honors.filter(h=>h.open).map(h=>h.id),
    ['pilot','bloom','keeper','sage','pioneer','aurora','voyager','crown','legend'])
  s.levels.ember=20
  s.masterClears=Object.fromEntries(B.masterStages.map((_,i)=>[i,{medals:3,score:1900}]))
  assert.ok(journey(reload(s)).honors.every(h=>h.open))
  reject(reload(all),'all')
})

test('Elder, Master and Zenith require their own level, win and star milestones',()=>{
  const s=veteran()
  s.levels.ember=19
  const crest=id=>journey(reload(s)).honors.find(h=>h.id===id)
  for(const id of ['elder','master','zenith'])reject(s,id,wearHonor)
  assert.equal(crest('elder').progress,19)
  s.levels.ember=20
  assert.ok(wearHonor(s,'elder'))
  assert.equal(journey(reload(s)).worn,'elder')

  s.masterClears={}
  for(let i=0;i<11;i++)s.masterClears[i]={medals:3,score:1900}
  assert.equal(crest('master').progress,11)
  assert.equal(crest('zenith').progress,33)
  reject(s,'master',wearHonor)
  reject(s,'zenith',wearHonor)
  s.masterClears[11]={medals:2,score:1700}
  assert.ok(wearHonor(s,'master'))
  assert.equal(journey(reload(s)).worn,'master')
  assert.equal(crest('zenith').progress,35)
  reject(s,'zenith',wearHonor)
  s.masterClears[11].medals=3
  assert.ok(wearHonor(s,'zenith'))
  assert.equal(journey(reload(s)).worn,'zenith')
})

test('A forged receipt alone cannot unlock a chapter or grant Keeper levels',()=>{
  const s=fresh()
  s.journey={claimed:['meal','beach','farm']}
  const j=journey(s)
  assert.equal(j.level,1)
  assert.equal(j.xp,0)
  assert.equal(j.chapters[1].open,false)
})
