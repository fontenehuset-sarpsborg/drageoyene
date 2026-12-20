// Run node qa/emberfall-balance.mjs for the full sweep or add --quick for
// four founder trios. These are deterministic game policies, not player odds.
import assert from 'node:assert/strict'
import {ids,book} from '../docs/species.mjs'
import {encounter} from '../src/adventure/encounters.mjs'
import {intent,legal,preview} from '../src/adventure/combat.mjs'
import {emberQuests,solution} from '../src/adventure/story.mjs'
import {main,emberMain,emberAll,rosterOf,chapterOf,readAdventure,apply,buildFight,
  available,hasWing,par,level,reward,glassTypes} from '../src/adventure/progress.mjs'
import {choose} from './adventure-bot.mjs'

const quick=process.argv.includes('--quick')
const founders=rosterOf()
const orders=quick?[[0,1,2]]:[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]]
const parties=founders.map(omit=>founders.filter(id=>id!==omit)).reverse()
  .flatMap(team=>orders.map(order=>order.map(n=>team[n])))
const fights=emberAll.filter(id=>emberQuests[id].kind==='battle')
const counts={battles:0,draws:0,charges:0,interrupts:0}
const wins=games=>games.filter(g=>g.win).length
const hp=team=>team.reduce((sum,u)=>sum+u.hp,0)
const median=values=>[...values].sort((a,b)=>a-b)[Math.floor(values.length/2)]
function strike(s){
  return {actor:s.teams[0].findIndex(u=>u.hp),target:s.teams[1].findIndex(u=>u.hp),move:'attack'}
}
function cycle(s){
  const a=strike(s)
  a.move=s.teams[0][a.actor].focus===3?'ultimate':'mark'
  return a
}
function play(s,policy=choose){
  const moves=[],used=new Set()
  while(s.winner===null){
    assert.ok(s.turn<30)
    const action=policy(s)
    assert.ok(legal(s,action))
    used.add(s.teams[0][action.actor].id)
    moves.push(action)
    const reply=intent(s)
    const {beats,after}=preview(s,action)
    if(reply.charged)counts.charges++
    if(beats[0].interrupted)counts.interrupts++
    if(beats[1]){
      assert.equal(beats[1].actor,reply.actor)
      assert.equal(beats[1].charged,reply.charged)
    }
    for(const u of after.teams.flat()){
      assert.ok(u.hp>=0&&u.hp<=u.max&&Number.isInteger(u.hp))
      assert.ok(u.focus>=0&&u.focus<=3)
    }
    s=after
  }
  counts.battles++
  if(s.winner===2)counts.draws++
  return {win:s.winner===0,turns:s.turn,moves,used,alive:s.teams[0].every(d=>d.hp),
    margin:hp(s.teams[0])-hp(s.teams[1])}
}

// Take the shortest route through both stories, with no detours or replay XP.
function earnedXP(id){
  const s={records:{}}
  const route=[...main,...emberMain]
  const prior=emberMain.includes(id)?route.slice(0,route.indexOf(id)):route
  return Math.min(63,prior.reduce((sum,k)=>sum+reward(s,k),0))
}
function sample(party,id,{xp=earnedXP(id),mode='classic',glass=null,policy=choose,failures=0}={}){
  const records={e1:{wins:1},[id]:{failures}}
  const s={party,records,mode,glass,xp:Object.fromEntries(party.map(k=>[k,xp]))}
  return play(buildFight(s,id),policy)
}
const rows=fights.map(id=>{
  const scenario=opts=>parties.map(team=>sample(team,id,opts))
  const natural=scenario(),spam=scenario({policy:strike}),loop=scenario({policy:cycle})
  const story=scenario({xp:0,mode:'story'}),retry=scenario({xp:0,failures:5})
  const master=scenario({xp:63,mode:'master'})
  const stars=scenario({xp:63,mode:'story'}).filter(g=>g.win&&g.alive&&g.turns<=par(id))
  assert.equal(wins(story),parties.length,'No Story route at '+id)
  assert.equal(wins(retry),parties.length,'No assisted route at '+id)
  if(!quick||encounter(id).boss)assert.ok(wins(natural)>wins(spam),'No tactical advantage at '+id)
  assert.ok(wins(master)>0,'No trained starter victory on Master at '+id)
  assert.ok(stars.length,'No trained starter reaches three stars on Story at '+id)
  const beads=Object.fromEntries(glassTypes.map(glass=>[glass,wins(scenario({glass}))]))
  return {id,captain:book[encounter(id).foes[0]].name,level:level({xp:{ember:earnedXP(id)}},'ember'),
    strike:wins(spam),loop:wins(loop),classic:wins(natural),...beads,story:wins(story),retry:wins(retry),
    master:wins(master),stars:stars.length,turns:median(natural.map(g=>g.turns)),margin:median(natural.map(g=>g.margin))}
})
console.log('Wins per '+parties.length+' orders. Classic uses first-clear XP, Story and retry use level 1. Master and three-star Story use level 10.')
console.table(rows)
assert.ok(rows.some(row=>row.master<row.classic))
assert.ok(rows.some(row=>row.classic>row.loop))

// A real player carries three trained dragons over from Emerald Wilds.
// Use only commands a player can send. Re-open the save after every attempt.
function complete(s,sites,bead=null){
  let retries=0
  for(const id of sites){
    const chapter=chapterOf(id)
    if(chapter!==s.chapter)s=apply(s,{action:'travel',chapter},founders)
    assert.ok(s.chapter===chapter&&available(s,id),'Cannot reach '+id)
    if(chapter&&id!=='e1'&&s.glass!==bead)s=apply(s,{action:'glass',glass:bead},founders)
    assert.equal(s.glass,chapter&&id!=='e1'?bead:null)
    for(let attempt=0;attempt<=5;attempt++){
      const fight=buildFight(s,id)
      const input=fight?{moves:play(fight).moves}:{answers:solution(id)}
      const next=apply(s,{action:'attempt',id,...input},founders)
      assert.notEqual(next,s,'Attempt rejected at '+id)
      s=readAdventure(JSON.parse(JSON.stringify(next)),founders)
      if(s.records[id].wins)break
      retries++
    }
    assert.ok(s.records[id].wins,'Blocked at '+id+' with '+s.party)
  }
  return {s,retries}
}
const routes=[null,...glassTypes].map(bead=>({bead:bead||'none',retries:0,perfectRuns:0}))
for(const party of parties){
  const fresh=readAdventure({party},founders)
  const {s:prior}=complete(fresh,main)
  assert.ok(party.every(id=>level(prior,id)===8))
  for(const route of routes){
    const {s,retries}=complete(prior,emberAll,route.bead==='none'?null:route.bead)
    for(const id of main)assert.deepEqual(s.records[id],prior.records[id])
    assert.deepEqual(s.party,party)
    assert.ok(party.every(id=>hasWing(s,id)))
    assert.equal(Object.keys(s.records).length,main.length+emberAll.length)
    route.retries+=retries
    if(!retries)route.perfectRuns++
  }
}
console.log('Emberfall rematches and first-attempt clears after the 15 Emerald chapters')
console.table(routes)

if(!quick){
  // Check the entire book as a guest in the lead slot with two founders.
  // A species must act in at least one victory to count as a contributor.
  const sites=['e4','e5','e9','e10','e14','e15','v5']
  const records=ids.map(id=>{
    const partners=founders.filter(k=>k!==id).slice(0,2)
    const team=[id,...partners]
    const games=sites.map(site=>sample(team,site,{xp:63}))
    const acting=games.filter(g=>g.used.has(id))
    const solo=sites.map(site=>sample(team,site,{xp:63,policy:cycle})).filter(g=>g.used.size===1&&g.win)
    assert.ok(wins(acting)>0,id+' never contributed to a win')
    assert.ok(solo.length<sites.length,id+' solved all trials with the same solo loop')
    return {id,wins:wins(games),contribution:wins(acting),solo:solo.length}
  })
  console.log('Species acting in at least one victory',records.length,'of',ids.length)
}
assert.ok(counts.charges&&counts.interrupts)
console.log('PASS',counts)
