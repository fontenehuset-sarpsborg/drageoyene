// Run node qa/adventure-balance.mjs or use --quick for the four basic trios.
// These are deterministic policy checks, not predictions of player win rates.
import assert from 'node:assert/strict'
import {ids,allMoves,legal,start,preview,intent,profile,targetSide} from '../src/adventure/combat.mjs'
import {encounter} from '../src/adventure/encounters.mjs'
import {all,main,level,needs,par,reward} from '../src/adventure/progress.mjs'
import {quests} from '../src/adventure/story.mjs'
import {choose} from './adventure-bot.mjs'

const routes='m2 m4 m5 m7 m8 m10 m12 m13 m14 m15 s2 s5 s7 s9 h5'.split(' ')
const starters=['ember','brook','fern','voltclaw']
const starterParties=starters.map((_,i)=>starters.filter((_,j)=>j!==i)).reverse()
const quick=process.argv.includes('--quick')
const slots=quick?[[0,1,2]]:[[0,1,2],[1,2,0],[2,0,1],[2,1,0],[0,2,1],[1,0,2]]
const orders=starterParties.flatMap(team=>slots.map(order=>order.map(i=>team[i])))
const living=u=>u.hp>0
const hp=t=>t.reduce((sum,u)=>sum+u.hp,0)
const wins=games=>games.filter(g=>g.win).length
const median=list=>[...list].sort((a,b)=>a-b)[Math.floor(list.length/2)]
const attacks=Object.fromEntries(allMoves.map(move=>[move,0]))
let trials=0,charges=0,replies=0,draws=0
const combos=new Set()

// Use first-clear rewards from the game, with no grinding and no nursery
// imports. A side fight can be attempted as soon as its path opens.
function naturalLevel(site){
  const first={records:{},xp:{ember:0}}
  const prior=site.startsWith('m')?main.slice(0,main.indexOf(site)):
    site.startsWith('s')?main.slice(0,main.indexOf(needs[site][0])+1):all.filter(k=>k!==site)
  first.xp.ember=prior.reduce((sum,key)=>sum+reward(first,key),0)
  return level(first,'ember')
}

function strike(s){
  return {actor:s.teams[0].findIndex(living),target:s.teams[1].findIndex(living),move:'attack'}
}

function repeat(s){
  const a=strike(s)
  a.move=s.teams[0][a.actor].focus===3?'ultimate':'mark'
  return a
}

function battle(team,site,{mode='classic',level=1,fails=0,policy=choose}={}){
  const opts=encounter(site,fails,mode)
  const levels=Object.fromEntries(team.map(id=>[id,level]))
  let s=start(team,opts.foes,{...opts,levels})
  const used=new Set()
  while(s.winner===null){
    assert.ok(s.turn<30,'Unresolved fight at '+site)
    const action=policy(s)
    assert.ok(legal(s,action),'No valid move at '+site+' for '+team)
    const {actor,move,target}=action
    const side=targetSide(s,actor,move)
    assert.equal(side,profile(team[actor]).moves[move].ally?0:1)
    assert.ok(s.teams[side][target].hp>0)
    const before=intent(s)
    const {beats,after}=preview(s,action)
    assert.equal(after.turn,s.turn+1)
    if(before?.charged)charges++
    if(beats.length===2){
      assert.equal(beats[1].actor,before.actor,'Forecast changed at '+site)
      replies++
    }
    for(const t of after.teams)for(const u of t){
      assert.ok(Number.isInteger(u.hp)&&u.hp>=0&&u.hp<=u.max,'Invalid health for '+u.id)
      assert.ok(u.focus>=0&&u.focus<=3,'Invalid focus for '+u.id)
    }
    attacks[move]++
    if(beats[0].combo)combos.add(beats[0].combo)
    used.add(team[actor])
    s=after
  }
  assert.ok([0,1,2].includes(s.winner))
  trials++
  if(s.winner===2)draws++
  return {win:s.winner===0,turns:s.turn,team,used,allAlive:s.teams[0].every(living),margin:hp(s.teams[0])-hp(s.teams[1])}
}

assert.deepEqual(all.filter(id=>quests[id].kind==='battle').sort(),[...routes].sort())
for(const id of all)if(quests[id].kind!=='battle')assert.equal(encounter(id),null)
assert.equal(encounter('m1'),null)
assert.equal(encounter('__proto__'),null)
const opponents=routes.flatMap(site=>{
  const e=encounter(site)
  assert.equal(e.boss,site==='m15'?2:['m4','m8','m12'].includes(site)?1:0)
  assert.ok(e.enemyName&&e.hint)
  assert.ok(e.foes.length===3&&e.foes.every(id=>ids.includes(id)))
  assert.ok(encounter(site,0,'story').difficulty<e.difficulty)
  assert.ok(encounter(site,0,'master').difficulty>e.difficulty)
  for(const mode of ['classic','story','master']){
    let prior=1.25
    for(let misses=0;misses<=8;misses++){
      const fight=encounter(site,misses,mode)
      assert.deepEqual(fight.foes,e.foes)
      assert.ok(fight.difficulty>=.7&&fight.difficulty<=prior)
      prior=fight.difficulty
    }
  }
  e.foes.splice(0)
  return encounter(site).foes
})
assert.equal(new Set(opponents).size,45)

const baseline=routes.map(site=>{
  const run=options=>orders.map(team=>battle(team,site,options))
  const xp=naturalLevel(site)
  const attack=run({policy:strike,level:xp})
  const paced=run({level:xp})
  const classic=run({})
  const relaxed=run({mode:'story'})
  const retry=run({fails:5})
  const master=run({mode:'master'})
  const trained=run({mode:'master',level:10})
  const stars=run({mode:'story',level:10}).filter(g=>g.win&&g.allAlive&&g.turns<=par(site))
  assert.ok(stars.length,'No trained starter lineup can earn three stars at '+site)
  assert.ok(wins(relaxed)>=orders.length*.9,'Story exceeds its initial difficulty at '+site)
  assert.equal(wins(retry),orders.length,'The final Classic retry did not help at '+site)
  assert.ok(wins(trained)>0,'No trained starter win on Master at '+site)
  assert.ok(wins(paced)>=orders.length/2,'A main-path team has too few routes through '+site)

  const usedSets=new Set(classic.filter(g=>g.win).map(g=>[...g.team].sort().join(' ')))
  assert.ok(usedSets.size>=2,'At least two starter trios should win at level 1 on '+site)
  const encounterData=encounter(site)
  return {site,captain:encounterData.foes[0],difficulty:encounterData.difficulty,
    level:xp,attack:wins(attack),tactics:wins(paced),
    classic:wins(classic),trios:usedSets.size,story:wins(relaxed),retry:wins(retry),
    master:wins(master),trained:wins(trained),stars:stars.length,turns:median(paced.map(g=>g.turns)),hpMargin:median(paced.map(g=>g.margin))}
})
console.log('Wins per '+orders.length+' starter lineups. Attack and tactics use first-clear levels on Classic. Turns and HP margin are tactical medians.')
console.log('Classic, Story, retry and Master start at level 1. Trained and three-star Story wins use level 10.')
console.table(baseline)
assert.ok(baseline[0].attack>0,'The opening fight must be accessible to a new player')
for(const row of baseline.filter(row=>['m8','m12','m15','h5'].includes(row.site))){
  assert.ok(row.tactics>row.attack,'No advantage for tactics at '+row.site)
}
assert.ok(baseline.some(r=>r.master<r.classic),'Master needs a meaningful challenge')

if(!quick){
  // Rotate the same independent support pairs through the full book. Place
  // the candidate up front so a low HP teammate is never deliberately hidden.
  const companions=[['ember','brook'],['fern','voltclaw'],['ashdrift','cinderwing']]
  const sites=['m7','m8','m10','m12','m13','m14','m15','s9','h5']
  const records=ids.map(id=>{
    const games=companions.filter(pair=>!pair.includes(id)).flatMap(pair=>
      sites.map(site=>battle([id,...pair],site)))
    const tookPart=games.filter(g=>g.used.has(id))
    // Deliberately abuse the same mark/ultimate loop from the front slot.
    const pair=companions.find(line=>!line.includes(id))
    const solo=sites.map(site=>battle([id,...pair],site,{policy:repeat})).filter(g=>g.win&&g.used.size===1)
    assert.ok(solo.length<sites.length,id+' can bypass every late fight with one loop')
    assert.ok(wins(tookPart)>0,id+' never contributes to a win')
    assert.ok(wins(games)<games.length,id+' never loses in the paired sweep')
    return {id,played:games.length,acted:tookPart.length,wins:wins(games),
      contribution:wins(tookPart),solo:solo.length,margin:median(games.map(g=>g.margin))}
  }).sort((a,b)=>a.margin-b.margin)
  console.log('Book sweep. Median HP margin in the same nine fights, lowest and highest five.')
  console.table([...records.slice(0,5),...records.slice(-5)])
  console.log('Dragons acting in at least one victory',records.filter(r=>r.contribution).length)
}
assert.ok(replies&&charges,'Check announced and charged replies')
assert.ok(Object.values(attacks).every(n=>n>0),'Every move should have a use')
assert.ok(combos.has('Shock')&&combos.has('Bloom')&&combos.has('Steam Burst'))
console.log('Casts',attacks,'Reactions',[...combos])
console.log({trials,draws,charges,replies})
