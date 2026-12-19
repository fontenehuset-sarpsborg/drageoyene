// Deterministic PvE playtest. Run from the repository root with:
// node qa/identity-balance.mjs
// The two policies only see the current turn. They never use precision bonuses,
// inspect future moves, or consult species-specific scripts.
import assert from 'node:assert/strict'
import {BALANCE as B,newSave,createBattle,act,result,dragon,genes,claim,
  applyAcademy,applyMastery,trialOpen,claimTrial,guardianState,damage} from '../docs/game.mjs'
import {initialize,available,place,findSpace,purchaseAction} from '../docs/land.mjs'
import {feed,serving} from '../docs/care.mjs'

const stats=(xs,key)=>xs.reduce((n,x)=>n+x[key],0)
const injured=xs=>xs.filter(x=>!x.hp).length
const mean=(xs,key)=>Number((stats(xs,key)/xs.length).toFixed(1))
export const policies=[
  {name:'Attack',protect:.38,focus:5,mark:2,preview:0},
  {name:'Relay',protect:1,focus:7,mark:10,preview:.6}
]

// Match the app's campaign and trial bonuses, including the species rarity.
export function prepare(stage,s){
  const b=createBattle(stage,s.team,s.levels)
  b.tactical=true
  applyMastery(s,b)
  applyAcademy(s,b)
  const level=t=>Math.max(0,...s.sites.filter(p=>p?.t===t&&!p.stored).map(p=>p.l))
  for(const p of b.players){
    const g=genes(s,p.id)
    p.max+=(level(6)+level(1+B.elements.indexOf(dragon(p.id).element)))*B.hpBuff+g.hpBonus
    p.hp=p.max
    p.atk+=level(5)*B.atkBuff+g.atkBonus
  }
  return b
}

function* options(b){
  const lead=b.players[b.p]
  const reserves=b.players.flatMap((u,i)=>i!==b.p&&u.hp?[i]:[])
  for(const [target,e] of b.enemies.entries()){
    if(!e.hp)continue
    yield {type:'attack',target}
    if(lead.focus>=B.abilities.techniqueCost)yield {type:'technique',target}
    if(lead.focus>=B.skillCost)yield {type:'skill',target}
    if(!lead.ultimateUsed&&lead.focus>=B.abilities.ultimateCost)yield {type:'ultimate',target}
    if(lead.focus>=B.tag.cost)for(const index of reserves)yield {type:'tag',index,target}
  }
  yield {type:'guard'}
  for(const index of reserves)yield {type:'switch',index}
}

// Prefer damage and knockouts. Relay values damage prevented, marks and the
// incoming dragon's elemental matchup. A break beats a marginally stronger hit.
function plan(b,policy){
  const efficiency=(i,rivals)=>Math.max(0,...rivals.filter(e=>e.hp).map(e=>damage(b.players[i],e)))
  const warning=guardianState(b)
  const choices=Array.from(options(b))
  let best=-Infinity,pick
  for(const move of choices){
    const c=structuredClone(b)
    assert.ok(act(c,move),'Invalid combat option '+JSON.stringify(move))
    const gain=stats(b.enemies,'hp')-stats(c.enemies,'hp')
    const health=stats(c.players,'hp')-stats(b.players,'hp')
    const focus=stats(c.players,'focus')-stats(b.players,'focus')
    const knockout=injured(c.enemies)-injured(b.enemies)
    const casualty=injured(c.players)-injured(b.players)
    const interrupt=warning?.charging&&c.guardianBreaks!==b.guardianBreaks
    const swap=c.p!==b.p&&!casualty
    const matchup=swap?efficiency(c.p,c.enemies)-efficiency(b.p,c.enemies):0
    const mark=move.type==='technique'&&c.enemies[move.target].mark
    const score=gain+20*knockout+policy.protect*(health-90*casualty)+policy.focus*focus+
      policy.preview*matchup+(mark?policy.mark:0)+(interrupt?35:0)+(policy.goal?.(b,c,move)||0)+
      (c.status==='won'?1000:c.status==='lost'?-1000:0)
    if(score>best){pick=move;best=score}
  }
  return pick
}

const actions=new Map()
export function play(s,stage,policy){
  const b=prepare(stage,s)
  let leadHits=0,passive=false
  while(b.status==='active'){
    const move=plan(b,policy)
    const lead=b.p===0,previous=stats(b.enemies,'hp')
    assert.ok(act(b,move))
    if(b.traitEvents?.some(event=>!event.rival&&event.id===s.team[0]))passive=true
    if(lead&&move.target!==undefined&&stats(b.enemies,'hp')<previous)leadHits++
    assert.ok(b.turn<=B.maxTurns)
    for(const u of [...b.players,...b.enemies])assert.ok(Number.isInteger(u.hp)&&u.hp>=0&&u.hp<=u.max)
    for(const event of [move.type,...b.events.filter(e=>e.combo).map(()=>'combo')])
      actions.set(event,(actions.get(event)||0)+1)
  }
  const won=b.status==='won'
  return {b,won,turn:b.turn,stars:result(b).medals,breaks:b.guardianBreaks||0,leadHits,passive,
    survivors:3-injured(b.players),damage:stats(b.players,'max')-stats(b.players,'hp')}
}

// First clear from a fresh save. Spend only campaign rewards on feeding,
// Forge, Watchtower and habitats. No repeat battles, timers or extra income.
export function invest(s,builder=true){
  if(builder)for(const t of [5,6,1,2,3]){
    if(!available(s,t)){
      const spot=findSpace(s,t,10,11)
      if(spot)assert.ok(place(s,spot))
    }
    const i=s.sites.findIndex(p=>p?.t===t)
    while(i>=0&&purchaseAction(s,i,'upgrade'))assert.ok(s.coins>=0)
  }
  for(;;){
    const id=s.team.filter(id=>!serving(s,id).max&&serving(s,id).total<=s.food)
      .sort((a,b)=>s.levels[a]-s.levels[b])[0]
    if(!id)break
    assert.ok(feed(s,id,true))
  }
}

export function* orders(ids){
  if(!ids.length)yield []
  for(const id of ids)for(const rest of orders(ids.filter(other=>other!==id)))yield [id,...rest]
}

function journey(team,policy){
  const s=newSave()
  s.team=team
  initialize(s)
  const run=[]
  for(const [index,stage] of B.stages.entries()){
    invest(s)
    const r=play(s,stage,policy)
    if(!r.won)break
    run.push(r)
    claim(s,index,r.b)
  }
  invest(s)
  // Hidden trials have a hard turn limit. Prioritize a fast knockout there.
  let trials=0
  for(const stage of B.trials){
    if(!trialOpen(s,stage.trial))continue
    const r=play(s,stage,policies[0])
    if(!r.won)continue
    assert.ok(claimTrial(s,stage.trial,r.b)>0)
    trials++
    invest(s)
  }
  return {policy:policy.name,team:team.join(' '),wins:run.length,stars:stats(run,'stars'),
    breaks:stats(run,'breaks'),trials}
}

// Fixed comparison fixture, not a progression run. Put each species in front
// of two contrasting pairs across all guardians and hidden trials. Omit any
// pair containing the lead, since an original cannot fill two slots.
const encounters=[...B.stages.filter(stage=>B.encounters.guardians[stage.trait]),...B.trials]
const pairs=[['ember','brook'],['fern','kite']]
function sample({id,name,role},level){
  const runs=[],openings=[]
  for(const pair of pairs){
    if(pair.includes(id))continue
    const s=newSave()
    initialize(s)
    s.team=[id,...pair]
    s.levels=Object.fromEntries(s.team.map(d=>[d,level]))
    for(const stage of encounters){
      // Test a basic first hit against each foe, independently, to separate
      // the leader's own exposure from other team members' performance.
      for(const target of stage.foes.keys()){
        const b=prepare(stage,s),lead=b.players[0],foe=b.enemies[target]
        assert.ok(act(b,{type:'attack',target}))
        openings.push({hit:foe.max-foe.hp,risk:100*(lead.max-lead.hp)/lead.max})
      }
      for(const policy of policies)runs.push(play(s,stage,policy))
    }
  }
  const wins=runs.filter(r=>r.won)
  // A same-species rival can emit the same passive event as our leader.
  const distinct=runs.filter(r=>!r.b.stage.foes.includes(id))
  const triggered=distinct.filter(r=>r.passive).length
  return {name,role,hit:mean(openings,'hit'),risk:mean(openings,'risk'),attempts:runs.length,
    wins:wins.length,contributed:wins.filter(r=>r.leadHits).length,
    triggered,eligible:distinct.length,
    fullCrew:wins.filter(r=>r.survivors===3).length,turns:wins.length?mean(wins,'turn'):null,
    netHpLost:wins.length?mean(wins,'damage'):null}
}

if(import.meta.main){
  const first=policies.flatMap(policy=>Array.from(orders(newSave().team),team=>journey(team,policy)))
  console.log('First clear from a fresh save. Timed trials use Attack after the last win.')
  console.table(first)

  const adult=B.growth[2],young=B.growth[1]
  console.log('Opening basic attack vs each foe: hit is mean HP removed, risk is % of lead HP lost.')
  console.log('Contributed counts wins with a damaging action led by the candidate. Turns and net HP lost use wins only.')
  console.log('Triggered counts fights where the lead passive activated. Eligible excludes mirror matches.')
  const activated=new Set()
  for(const level of [young,adult]){
    const rows=B.dragons.map(d=>sample(d,level))
    for(const r of rows)if(r.triggered>0)activated.add(r.name)
    console.log('Level '+level+' without building or training bonuses', {
      wins:stats(rows,'wins'),attempts:stats(rows,'attempts'),fullCrew:stats(rows,'fullCrew'),
      contributors:rows.filter(r=>r.contributed>0).length
    })
    if(level===adult){
      console.table(rows)
      assert.ok(rows.every(r=>r.contributed>0),'A lead failed to contribute to any guardian or trial win')
    }
  }
  console.log('Action and combo totals',Object.fromEntries(actions))
  assert.ok(first.some(r=>r.stars===B.stages.length*3&&r.trials===B.trials.length),'No starter run earned all stars and cleared all trials')
  for(const d of B.dragons)if(d.passive)assert.ok(activated.has(d.name),d.name+' never triggered '+d.passive.name)
}
