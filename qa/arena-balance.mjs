// Combat Lab 7.0 sweeps. These win counts describe deterministic policies.
// --quick checks one seating per trio.
import assert from 'node:assert/strict'
import {ids,arenas,allMoves,legal,start,preview,intent,profile} from '../docs/lab/arena/rules.mjs'

const trios=[]
for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++)for(let k=j+1;k<ids.length;k++){
  trios.push([ids[i],ids[j],ids[k]])
}
assert.equal(new Set(ids).size,11)
assert.equal(trios.length,165)
const starters=new Set(['ember','brook','fern','voltclaw'])
const quick=process.argv.includes('--quick')
// Both rotations and mirror order matter for a policy targeting the first
// surviving slot. A trio containing the legendary tests every lead position.
const seats=quick?[[0,1,2]]:[[0,1,2],[1,2,0],[2,0,1],[0,2,1],[2,1,0],[1,0,2]]
const hp=units=>units.reduce((sum,u)=>sum+u.hp,0)
const ready=unit=>unit.hp>0

// A player who keeps tapping the first attack, and a player who repeats
// the same focus loop with the lead dragon. Neither consults a forecast.
function lead(s,cycle){
  const actor=s.teams[0].findIndex(ready),target=s.teams[1].findIndex(ready)
  const options=cycle?['ultimate','mark','attack']:['attack']
  for(const move of options){
    const action={actor,target,move}
    if(legal(s,action))return preview(s,action)
  }
}

// A greedy player with the same information as the forecast. Reward removing
// a threat and keeping a teammate alive. Value energy and setting up a mark
// without looking more than one turn ahead.
function value(team){
  let score=0
  for(const u of team){
    if(!ready(u))continue
    // Discount delayed damage, since a cleanse or an early knockout can
    // erase it. Estimate a shatter on a 30 HP hit and a partial Haze benefit.
    const pending=.7*(u.burn*u.ticks+u.poison*u.poisonTicks)+(u.freeze?12:0)+(u.haze?5:0)
    score+=u.hp-Math.min(u.hp,pending)+22+u.focus*4+u.attack*.55
  }
  return score
}
function tactical(s){
  let best,bestScore=-Infinity
  // Each spell resolves its own target side. Compare both teams after healing,
  // upkeep and any remaining counter, so interrupted and reflected hits count.
  for(let actor=0;actor<3;actor++)for(let target=0;target<3;target++)for(const move of allMoves){
    const action={actor,target,move}
    if(!legal(s,action))continue
    const result=preview(s,action)
    const {teams,winner}=result.after
    let score=value(teams[0])-value(teams[1])
    if(winner===0)score+=10000
    if(winner===1)score-=10000
    if(move==='mark'&&teams[1][target].hp)score+=8
    if(score>bestScore){best=result;bestScore=score}
  }
  return best
}

// The health numbers that float over the actors must account exactly for
// every point of damage and healing, including side effects and counters.
function checkBeats(state,{beats,after}){
  assert.equal(after.turn,state.turn+1)
  assert.ok(beats.length===1||beats.length===2)
  for(let n=0;n<beats.length;n++){
    const beat=beats[n]
    assert.equal(beat.side,n)
    const expected=state.teams.flatMap(team=>team.map(u=>u.hp))
    assert.ok(expected[3*n+beat.actor]>0)
    const ally=profile(state.teams[n][beat.actor].id).moves[beat.move].ally
    assert.equal(beat.targetSide,ally?n:1-n)
    assert.ok(expected[3*beat.targetSide+beat.target]>0)
    for(const e of beat.events){
      assert.ok((e.side===0||e.side===1)&&[0,1,2].includes(e.index)&&Number.isInteger(e.delta))
      expected[3*e.side+e.index]+=e.delta
    }
    state=beat.after
    for(let side=0;side<2;side++)for(let i=0;i<3;i++){
      const u=state.teams[side][i]
      assert.equal(expected[3*side+i],u.hp)
      assert.ok(u.hp>=0&&u.hp<=u.max&&u.focus>=0&&u.focus<=3)
    }
  }
  for(let side=0;side<2;side++)for(let i=0;i<3;i++){
    assert.equal(state.teams[side][i].hp,after.teams[side][i].hp)
  }
}

function play(team,arena,choose){
  const used=new Set(),combos=new Set(),casts=Object.fromEntries(allMoves.map(m=>[m,0]))
  const signatures=new Map()
  let state=start(team,arena)
  while(state.winner==null){
    assert.ok(state.turn<100,'No resolution after 100 turns')
    const p=choose(state)
    assert.ok(p,'No legal action in live fight')
    checkBeats(state,p)
    const b=p.beats[0]
    used.add(team[b.actor])
    if(b.move==='signature'){
      const id=team[b.actor]
      assert.ok(state.turn>=(signatures.get(id)??0),id+' reused its signature before two other turns')
      signatures.set(id,state.turn+3)
    }
    if(b.combo)combos.add(b.combo)
    casts[b.move]++
    state=p.after
  }
  const [allies,foes]=state.teams
  assert.ok([0,1,2].includes(state.winner))
  return {win:state.winner===0,draw:state.winner===2,rounds:state.turn,margin:hp(allies)-hp(foes),team,used,combos,casts,signatures}
}

const wins=games=>games.filter(g=>g.win).length
const pct=(n,total)=>total?Math.round(100*n/total)+'%':'–'
const methods={attack:s=>lead(s,false),cycle:s=>lead(s,true),tactical}
const all=[]
for(const [arena,a] of arenas.entries()){
  const results={}
  for(const [name,choose] of Object.entries(methods)){
    const runs=[]
    for(const trio of trios)for(const seat of seats){
      const team=seat.map(i=>trio[i])
      try{
        runs.push(play(team,arena,choose))
      }catch(error){
        console.error({arena:name+' / '+a.name,team})
        throw error
      }
    }
    results[name]=runs
  }
  const games=results.tactical,total=games.length
  const initial=games.filter(g=>g.team.every(id=>starters.has(id)))
  const withLegend=games.filter(g=>g.team.includes('umbra'))
  const withoutLegend=games.filter(g=>!g.team.includes('umbra'))
  const turns=games.map(g=>g.rounds).sort((a,b)=>a-b)
  const winsByStyle=Object.entries(results).map(([s,r])=>s+' '+wins(r)+'/'+total).join(', ')
  console.log(a.name+' · '+winsByStyle+
    ' · tactical draws '+games.filter(g=>g.draw).length+' · tactical turns min/median/max '+[turns[0],turns[Math.floor(total/2)],turns.at(-1)].join('/')+
    ' · starters '+wins(initial)+'/'+initial.length+
    ' · with/without Umbracrown '+pct(wins(withLegend),withLegend.length)+'/'+pct(wins(withoutLegend),withoutLegend.length))
  if(!quick){
    const counts=allMoves.map(move=>move+' '+games.reduce((sum,g)=>sum+g.casts[move],0))
    const combos=[...new Set(games.flatMap(g=>[...g.combos]))]
    console.log('  Tactical casts · '+counts.join(', ')+' · combos '+combos.join(', '))
    const bySpecies=ids.map(id=>{
      const runs=games.filter(g=>g.team.includes(id))
      const used=runs.filter(g=>g.used.has(id)).length
      const signed=runs.filter(g=>g.signatures.has(id)).length
      return id+' '+[wins(runs),used,signed].map(n=>pct(n,runs.length)).join('/')
    })
    console.log('  Team wins / used / signature cast when present · '+bySpecies.join(', '))
  }
  all.push(results)
}
for(const [i,r] of all.entries()){
  assert.ok(wins(r.tactical)>wins(r.attack),'Checking forecasts should beat basic attack spam in '+arenas[i].name)
  for(const move of allMoves)assert.ok(r.tactical.some(g=>g.casts[move]),'No tactical '+move+' in '+arenas[i].name)
  for(const id of ids)assert.ok(r.tactical.some(g=>g.win&&g.used.has(id)),id+' should contribute to a win in '+arenas[i].name)
}
assert.ok(all[0].tactical.some(g=>g.win&&g.team.every(id=>starters.has(id))),'A starter team should beat practice')
assert.ok(all.at(-1).attack.some(g=>!g.win),'Last arena should resist Attack spam')
for(const id of ids){
  assert.ok(all.some(r=>r.tactical.some(g=>g.win&&g.signatures.has(id))),
    id+' should contribute its signature to a winning strategy')
}
console.log('PASS '+trios.length+' trios × '+arenas.length+' arenas × '+seats.length+' seatings × '+Object.keys(methods).length+' policies')

// This exact loop used to clear Eclipse Peak with every possible reserve
// pair, without ever choosing a reserve. Marking Wraith now breaks the loop.
function huntCaster(s){
  const actor=s.teams[0].findIndex(ready),target=intent(s).actor
  for(const move of ['ultimate','skill','mark','attack']){
    const action={actor,target,move}
    if(legal(s,action))return preview(s,action)
  }
}
const reserves=ids.filter(id=>id!=='wraith')
const hunts=[]
for(const left of reserves)for(const right of reserves){
  if(left!==right)hunts.push(play(['wraith',left,right],arenas.length-1,huntCaster))
}
const solo=hunts.filter(g=>g.win&&g.used.size===1).length
assert.equal(hunts.length,90)
assert.ok(solo<hunts.length,'A single repeated dodge loop bypassed the entire final arena')
console.log('PASS Wraith hit the announced caster · solo clears '+solo+'/'+hunts.length)
