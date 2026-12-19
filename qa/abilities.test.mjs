import {test} from 'node:test'
import assert from 'node:assert/strict'
import {
  BALANCE as B, DAILY_TEAM, ability, act, combination, createBattle, dailyStage, damage,
  guardianState, signature
} from '../docs/game.mjs'

const costs={technique:1,skill:2,ultimate:3}
const base={...B.stages[0],hp:600,atk:3}
function arena(team=DAILY_TEAM,stage=base){
  const b=createBattle(stage,team)
  b.tactical=true
  for(const p of b.players)p.focus=B.focusMax
  return b
}
const combos=b=>b.events.filter(e=>e.combo)
function play(b,move){
  const turn=b.turn
  assert.ok(act(b,move),JSON.stringify(move))
  assert.equal(b.turn,turn+1)
  assert.deepEqual(b.moves.at(-1),move)
  assert.ok(b.events.filter(e=>e.target==='player'&&e.type==='hit').length<=1)
  for(const unit of [...b.players,...b.enemies]){
    assert.ok(Number.isInteger(unit.hp)&&unit.hp>=0&&unit.hp<=unit.max,unit.id)
    assert.ok(Number.isInteger(unit.focus)&&unit.focus>=0&&unit.focus<=B.focusMax,unit.id)
  }
}
function reject(b,move){
  const before=structuredClone(b)
  assert.equal(act(b,move),false,JSON.stringify(move))
  assert.deepEqual(b,before)
}

test('Every species and Wild individual can cast all three advertised abilities',()=>{
  for(const d of B.dragons){
    const id=d.id,wild=id+'~325'
    const names=new Set()
    for(const [type,cost] of Object.entries(costs)){
      const spec=ability(id,type)
      assert.ok(spec.name.trim()&&spec.kind.trim()&&spec.description.trim(),id)
      assert.ok(Number.isFinite(spec.scale)&&spec.scale>0,id)
      assert.equal(spec.cost,cost,id)
      assert.deepEqual(ability(wild,type),spec,id)
      names.add(spec.name)
      if(type==='skill'){
        assert.equal(spec.name,d.skill)
        assert.equal(spec.kind,signature(id).kind)
        assert.equal(spec.scale,B.skillMultiplier)
      }
      for(const actor of [id,wild]){
        const b=arena([actor]),p=b.players[0]
        p.focus=cost
        p.hp-=30
        const foe=b.enemies[2]
        const hp=Math.min(p.max,p.hp+(spec.heal||0))
        const counter=spec.freeze?0:damage(foe,p,1-(spec.weaken||0))
        const direct=damage(p,foe,spec.scale)
        const untargeted=structuredClone(b.enemies.slice(0,2))
        play(b,{type,target:2})
        assert.equal(b.e,2)
        assert.deepEqual(b.enemies.slice(0,2),untargeted)
        assert.equal(foe.max-foe.hp,direct)
        assert.equal(p.hp,hp-counter)
        assert.equal(foe.exposed,spec.expose)
        assert.deepEqual(foe.burning,spec.burn?{damage:spec.burn,turns:spec.ticks}:undefined)
        const left=spec.weaken?spec.counters-Number(!spec.freeze):0
        assert.deepEqual(foe.weakened,left?{amount:spec.weaken,turns:left}:undefined)
        assert.equal(p.focus,spec.refund||0)
        assert.equal(!!p.ultimateUsed,type==='ultimate')
        if(type==='technique')assert.equal(foe.mark,d.element)
      }
    }
    assert.equal(names.size,3,id)
  }
})

test('Invalid casts preserve focus, target, marks, ultimate availability and move history',()=>{
  const b=arena()
  play(b,{type:'technique',target:1})
  for(const type of ['technique','ultimate']){
    const p=b.players[0]
    p.focus=costs[type]-1
    reject(b,{type,target:0})
    p.focus=B.focusMax
    for(const target of [-1,3,.5,'1',false,null])reject(b,{type,target})
    b.enemies[2].hp=0
    reject(b,{type,target:2})
    for(const precision of [true,'Perfect','miss','',null])reject(b,{type,precision,target:0})
    const closed=structuredClone(b)
    closed.status='won'
    reject(closed,{type,target:0})
  }
})

test('Daily and non-tactical fights refuse techniques and ultimates even at full focus',()=>{
  for(const stage of [dailyStage('2026-12-19'),B.stages[1]]){
    const b=arena(DAILY_TEAM,stage)
    b.tactical=false
    for(const type of ['technique','ultimate']){
      reject(b,{type})
      reject(b,{type,target:1})
      if(stage.region==='Daily Arena')reject({...b,tactical:true},{type})
    }
  }
})

test('Each individual owns a separate ultimate use that survives switching but resets on retry',()=>{
  const team=['ember','ember~231','brook']
  const b=arena(team)
  play(b,{type:'ultimate',target:2})
  assert.ok(b.players[0].ultimateUsed)
  assert.ok(!b.players[1].ultimateUsed)
  play(b,{type:'switch',index:1})
  play(b,{type:'ultimate',target:1})
  play(b,{type:'switch',index:0})
  for(const p of b.players)p.focus=B.focusMax
  reject(b,{type:'ultimate',target:2,precision:'perfect'})
  play(b,{type:'switch',index:1})
  reject(b,{type:'ultimate',target:2})
  const retry=arena(team)
  play(retry,{type:'ultimate',target:1})
})

test('Ultimate precision boosts the direct hit in trials without adding a turn',()=>{
  let prior=0
  for(const precision of [undefined,'good','perfect']){
    const b=arena(DAILY_TEAM,{...B.trials[0],hp:600})
    const p=b.players[0],foe=b.enemies[1]
    const scale=ability(p.id,'ultimate').scale*(precision?B.precision[precision]:1)
    const expected=damage(p,foe,scale)
    play(b,{type:'ultimate',target:1,...(precision?{precision}:{})})
    assert.equal(foe.max-foe.hp,expected)
    assert.ok(expected>prior)
    prior=expected
  }
})

test('Marks stay on their own rival across switches, same-element hits, Guard and burn ticks',()=>{
  const b=arena(),e=b.enemies[2]
  play(b,{type:'technique',target:2})
  play(b,{type:'attack',target:2})
  assert.equal(combos(b).length,0)
  play(b,{type:'switch',index:1})
  assert.equal(combos(b).length,0)
  e.burning={damage:3,turns:1}
  const hp=e.hp
  play(b,{type:'guard'})
  assert.equal(e.hp,hp-3)
  assert.equal(combos(b).length,0)
  play(b,{type:'attack',target:1})
  assert.equal(combos(b).length,0)
  assert.equal(e.mark,'Fire')
  play(b,{type:'attack',target:2})
  assert.equal(combos(b).length,1)
  assert.equal(combos(b)[0].combo.from,'Fire')
  assert.ok(!e.mark)
  play(b,{type:'attack',target:2})
  assert.equal(combos(b).length,0)
})

test('Six elemental pairs work in both orders, including Wild allies',()=>{
  const pairs=new Map()
  for(const a of B.elements)for(const z of B.elements){
    if(a===z)continue
    const team=[a,z].map(el=>B.dragons.find(d=>d.element===el).id+'~29')
    const b=arena(team)
    play(b,{type:'technique',target:1})
    play(b,{type:'switch',index:1})
    const forecast=structuredClone(b),move={type:'attack',target:1}
    play(forecast,move)
    play(b,move)
    assert.deepEqual(b,forecast)
    assert.equal(combos(b).length,1)
    const {combo}=combos(b)[0]
    assert.equal(combo.from,a)
    assert.ok(combo.name.trim())
    assert.ok(!b.enemies[1].mark)
    const key=[a,z].sort().join('+')
    if(pairs.has(key))assert.equal(combo.name,pairs.get(key))
    pairs.set(key,combo.name)
  }
  assert.equal(new Set(pairs.values()).size,6)
})

test('An incoming ability can consume a mark, and a technique sets the next mark',()=>{
  for(const type of Object.keys(costs)){
    const b=arena()
    play(b,{type:'technique',target:0})
    play(b,{type:'switch',index:1})
    play(b,{type,target:0})
    assert.equal(combos(b).length,1)
    assert.equal(combos(b)[0].combo.from,'Fire')
    if(type==='technique')assert.equal(b.enemies[0].mark,'Water')
    else assert.ok(!b.enemies[0].mark)
  }
})

test('Tag Strike consumes a mark exactly once on the first matching hit, never on an absent finisher',()=>{
  for(const opener of [true,false]){
    const b=arena()
    play(b,{type:'technique',target:1})
    if(opener)play(b,{type:'switch',index:1})
    play(b,{type:'tag',index:opener?2:1,target:1})
    assert.equal(combos(b).length,1)
    assert.equal(combos(b)[0].source,1)
    assert.ok(!b.enemies[1].mark)
  }
  const b=arena()
  play(b,{type:'technique',target:1})
  b.enemies[1].hp=1
  play(b,{type:'tag',index:1,target:1})
  assert.equal(b.enemies[1].hp,0)
  assert.ok(!b.enemies[1].mark)
  assert.equal(combos(b).length,0)
})

test('Briar Cage distinguishes an ultimate or skill on the boss from a technique or a hit elsewhere',()=>{
  for(const [type,onBoss,interrupt] of [['ultimate',true,true],['skill',true,true],['technique',true,false],['ultimate',false,false]]){
    const b=arena(DAILY_TEAM,B.stages.find(s=>s.trait==='root'))
    const index=b.stage.boss
    b.players[0].atk=5
    b.enemies[index].hp=Math.floor(b.enemies[index].max*B.encounters.threshold)
    play(b,{type:'attack',target:index})
    assert.ok(guardianState(b).charging)
    play(b,{type,target:onBoss?index:0})
    assert.equal(!!b.guardianBreaks,interrupt)
    assert.equal(b.events.some(e=>e.interrupted==='Briar Cage'),interrupt)
    if(interrupt)assert.ok(b.enemies[index].exposed>=B.encounters.expose)
  }
})

test('An ability can resolve a trial on its final action without an extra counter or residual mark',()=>{
  for(const type of ['technique','ultimate']){
    for(const lethal of [false,true]){
      const b=arena(DAILY_TEAM,{...B.trials[0],target:1,hp:600})
      b.enemies[0].hp=b.enemies[1].hp=0
      b.e=2
      if(lethal)b.enemies[2].hp=1
      play(b,{type,target:2})
      assert.equal(b.status,lethal?'won':'lost')
      assert.ok(!b.events.some(e=>e.type==='hit'&&e.target==='player'))
      if(lethal)assert.ok(!b.enemies[2].mark)
      reject(b,{type:'guard'})
    }
  }
})

test('A sequence of marks, a Tag combo and an ultimate replays from turn zero',()=>{
  const begin=()=>{
    const b=createBattle(base,DAILY_TEAM)
    b.tactical=true
    return b
  }
  const original=begin()
  for(const move of [
    {type:'guard'},{type:'technique',target:1},{type:'attack',target:2},
    {type:'tag',index:1,target:1},{type:'guard'},{type:'guard'},{type:'guard'},
    {type:'ultimate',target:2,precision:'perfect'}
  ])play(original,move)
  const replay=begin()
  for(const move of JSON.parse(JSON.stringify(original.moves)))play(replay,move)
  assert.deepEqual(replay,original)
  assert.ok(replay.players[1].ultimateUsed)
})

test('Steam Burst adds its flat bonus once after Exposed, including a lethal opener',()=>{
  const spec=combination('Water','Fire')
  for(const lethal of [false,true]){
    const b=arena(),p=b.players[0],foe=b.enemies[0]
    foe.mark='Water'
    foe.exposed=.25
    const expected=Math.round(damage(p,foe,B.tag.opener)*(1+foe.exposed))+spec.bonus
    if(lethal)foe.hp=expected
    const hp=foe.hp
    play(b,{type:'tag',index:1,target:0})
    const hits=b.events.filter(e=>e.target==='enemy')
    assert.equal(hits.length,lethal?1:2)
    assert.equal(hits[0].hp,hp-expected)
    assert.equal(hits[0].combo.name,'Steam Burst')
    assert.equal(combos(b).length,1)
    if(!lethal)assert.equal(foe.hp,hp-expected-damage(b.players[1],foe,B.tag.finisher))
  }
})

test('Wildfire preserves the stronger burn and longer duration after the old tick',()=>{
  const b=arena(['star']),foe=b.enemies[0],p=b.players[0]
  const spell=ability(p.id,'ultimate'),combo=combination('Nature','Fire')
  foe.mark='Nature'
  foe.burning={damage:3,turns:1}
  const hp=foe.hp
  play(b,{type:'ultimate'})
  assert.equal(foe.hp,hp-damage(p,foe,spell.scale)-3)
  const burn={damage:Math.max(spell.burn,combo.burn),turns:Math.max(spell.ticks,combo.ticks)}
  assert.deepEqual(foe.burning,burn)
  const before=foe.hp
  play(b,{type:'guard'})
  assert.equal(foe.hp,before-burn.damage)
  assert.equal(foe.burning.turns,burn.turns-1)
})

test('Thunderclap keeps the larger exposure and applies it to exactly one future hit',()=>{
  for(const id of ['ribbon','kite']){
    const b=arena([id]),foe=b.enemies[0],p=b.players[0]
    foe.mark='Fire'
    const exposure=Math.max(ability(id,'ultimate').expose,combination('Fire','Storm').expose)
    play(b,{type:'ultimate'})
    assert.equal(foe.exposed,exposure)
    const hp=foe.hp
    play(b,{type:'attack'})
    assert.equal(hp-foe.hp,Math.round(damage(p,foe)*(1+exposure)))
    assert.ok(!foe.exposed)
  }
})

test('Static Surge and a freeze on the same hit wait for a real counter',()=>{
  const b=arena(['jade'],{...base,atk:20}),p=b.players[0],foe=b.enemies[0]
  const spec=combination('Storm','Water')
  foe.mark='Storm'
  play(b,{type:'ultimate'})
  assert.equal(p.hp,p.max)
  assert.deepEqual(foe.weakened,{amount:spec.weaken,turns:spec.counters})
  play(b,{type:'attack'})
  assert.equal(p.hp,p.max-damage(foe,p,1-spec.weaken))
  assert.equal(foe.weakened.turns,spec.counters-1)
  play(b,{type:'attack'})
  assert.ok(!foe.weakened)
})

test('Bloom and Tailwind benefit the incoming Tag partner even on an opener knockout',()=>{
  for(const element of ['Water','Storm']){
    const b=arena(['fern','ember']),[lead,partner]=b.players
    const combo=combination(element,'Nature')
    b.enemies[0].mark=element
    b.enemies[0].hp=1
    lead.hp-=35
    partner.hp-=35
    partner.focus=0
    play(b,{type:'tag',index:1})
    assert.equal(combos(b)[0].source,0)
    assert.equal(lead.hp,lead.max-35)
    assert.equal(lead.focus,B.focusMax-B.tag.cost)
    assert.equal(partner.hp,partner.max-35+combo.heal)
    assert.equal(partner.focus,B.tag.knockoutFocus+(combo.refund||0))
  }
})

test('One-focus techniques do not accept a precision boost, and a freezing ultimate can stop Riptide',()=>{
  const b=arena(['brook'],B.stages.find(s=>s.trait==='ward'))
  const target=b.stage.boss
  b.players[0].atk=4
  b.enemies[target].hp=Math.floor(b.enemies[target].max*B.encounters.threshold)
  play(b,{type:'attack',target})
  assert.equal(guardianState(b).remaining,1)
  reject(b,{type:'technique',target,precision:'perfect'})
  play(b,{type:'ultimate',target,precision:'perfect'})
  assert.equal(b.guardianBreaks,1)
  assert.equal(b.events.find(e=>e.interrupted)?.interrupted,'Riptide')
  assert.ok(!b.events.some(e=>e.guardian))
})
