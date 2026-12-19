// Run from the repository root with node qa-balance.mjs. No browser, credentials or writes.
import assert from 'node:assert/strict'
import { BALANCE as B, newSave, createBattle, act, claim, result, dragon, multiplier,
  DAILY_TEAM, dailyStage, unlocked, startPair, hatch } from './docs/game.mjs'
import { feed, serving, yieldFor } from './docs/care.mjs'
import { initialize, place, findSpace, purchaseAction, available } from './docs/land.mjs'
import * as server from './supabase/functions/game-api/game.mjs'
import * as duel from './supabase/functions/duel/game.mjs'

function orders(items, length = 3) {
  if (!length) return [[]]
  return items.flatMap(x => orders(items.filter(y => x !== y), length - 1).map(rest => [x, ...rest]))
}
function fight(b, policy) {
  while (b.status === 'active') {
    const p = b.players[b.p], foe = dragon(b.enemies[b.e].id)
    const power = unit => unit.hp > 0 ? unit.atk * multiplier(dragon(unit.id).element, foe.element) : 0
    const top = b.players.reduce((a, c) => power(c) > power(a) ? c : a)
    const move = policy === 'adaptive' && power(top) > 1.35 * power(p)
      ? {type:'switch', index:b.players.indexOf(top)}
      : {type:policy !== 'attack' && p.focus >= B.skillCost ? 'skill'
        : policy === 'adaptive' && (b.turn + 1) % 3 === 0 && p.hp < 45 ? 'guard' : 'attack'}
    assert.ok(act(b, move))
  }
  return b
}
function build(s) {
  for (const t of [5,6,1,2,3]) {
    if (!available(s,t)) {
      const spot = findSpace(s,t,10,11)
      if (spot) assert.ok(place(s,spot))
    }
    const i = s.sites.findIndex(p => p?.t === t)
    if (i >= 0) while (purchaseAction(s,i,'upgrade')) assert.ok(s.coins >= 0)
  }
}
function campaign(team, policy, builder) {
  const s = newSave()
  initialize(s)
  const level = t => Math.max(0,...s.sites.filter(p => p?.t === t && !p.stored).map(p => p.l))
  function attempt(index) {
    if (builder) build(s)
    for (;;) {
      const id = team.filter(id => !serving(s,id).max && serving(s,id).total <= s.food)
        .sort((a,b) => serving(s,a).level - serving(s,b).level)[0]
      if (!id) break
      assert.ok(feed(s,id,true))
    }
    const b = createBattle(B.stages[index],team,s.levels)
    b.tactical=true
    // Mirror campaign-only buffs from app.mjs start().
    for (const p of b.players) {
      p.max += (level(6) + level(1 + B.elements.indexOf(dragon(p.id).element))) * B.hpBuff
      p.hp = p.max
      p.atk += level(5) * B.atkBuff
    }
    if (fight(b,policy).status !== 'won') return false
    const before = s.food
    claim(s,index,b)
    assert.equal(s.food - before,B.care.victoryFood)
    return true
  }
  let replays = 0, firstLoss = null
  for (let i = 0; i < B.stages.length; i++) {
    while (!attempt(i)) {
      firstLoss ??= i + 1
      if (i === 0 || replays >= 50 || team.every(id => serving(s,id).max) && !builder)
        return {completed:i,firstLoss,replays}
      assert.ok(attempt(0))
      replays++
    }
  }
  return {completed:B.stages.length,firstLoss,replays}
}
const starters = orders(newSave().team)
for (const policy of ['attack','skill','adaptive']) {
  for (const builder of [false,true]) {
    const runs = starters.map(team => campaign(team,policy,builder))
    const wins = runs.filter(r => r.completed === B.stages.length)
    if (builder && policy === 'adaptive') {
      assert.equal(wins.length,starters.length,'Check campaign difficulty with starter teams')
      assert.ok(wins.every(r => !r.replays),'A starter team now requires extra food replays')
    }
    console.log({policy,builder,clears:wins.length,attempts:runs.length,
      firstLoss:runs.map(r => r.firstLoss),winningReplays:wins.map(r => r.replays)})
  }
}

// Simulated collection after all story stages. Test both parent availability and time boundaries.
const save = newSave()
B.stages.forEach((_,i) => { save.clears[i] = {medals:1,score:1} })
assert.equal(B.phaseMs,1800000)
let time = 0
for (;;) {
  const next = B.dragons.find(d => d.recipe && startPair(save,d.id,time))
  if (!next) break
  assert.equal(hatch(save,next.id,time+3599999),false)
  time += 3600000
  assert.ok(hatch(save,next.id,time))
}
assert.equal(unlocked(save).length,B.dragons.length,'Unreachable species after full campaign')
const beds = B.care.beds.at(-1)*2
console.log({reachable:unlocked(save).length,recipes:save.hatched.length,bedsPerElement:beds,
  rosterByElement:B.elements.map(e => [e,B.dragons.filter(d => d.element === e).length])})
assert.ok(B.care.crops.some(c => c.coins === 0 && c.level === 1))
for (const c of B.care.crops) {
  assert.ok(c.minutes > 0 && c.minutes <= 60)
  console.log(c.name,{maxFoodPerHour:yieldFor({l:B.buildMax},c)*60/c.minutes,coinsPerHour:c.coins*60/c.minutes})
}

// Replay the browser's exact sequence against the checked-in Daily server engine.
let victories = 0
for (let i = 0; i < 365; i++) {
  const date = new Date(Date.UTC(2026,0,i+1)).toISOString().slice(0,10)
  const b = fight(createBattle(dailyStage(date),DAILY_TEAM),'adaptive')
  const replay = server.createBattle(server.dailyStage(date),server.DAILY_TEAM)
  for (const move of b.moves) assert.ok(server.act(replay,move),date)
  assert.deepEqual(server.result(replay),result(b),date)
  if (b.status === 'won') victories++
}
assert.equal(victories,365,'Daily challenge regression')
console.log({dailyWins:victories,verifiedReplays:365})

// Local model of the friendly duel endpoint for two attack/skill-only players.
// One representative of each element. Both orders included to separate seat and team effects.
const D = duel.BALANCE
function duelWinner(host,guest) {
  const squads = [host,guest].map(team => team.map(element => ({element,hp:D.duelHp,focus:0})))
  for (let turn = 0; turn < D.duelLimit; turn++) {
    const me = turn % 2
    const [a,b] = [squads[me][0],squads[1-me][0]]
    const skill = a.focus >= D.skillCost
    a.focus += skill ? -D.skillCost : 1
    b.hp -= Math.round(D.duelAtk * duel.multiplier(a.element,b.element) * (skill ? D.skillMultiplier : 1))
    if (b.hp <= 0) squads[1-me].shift()
    if (!squads[1-me].length) return me
  }
  const [a,b] = squads.map(t => t.reduce((sum,d) => sum+d.hp,0))
  return a === b ? 2 : Number(a < b)
}
const squads = orders(D.elements), seats = [0,0,0], mirrors = [0,0,0]
for (const a of squads) for (const b of squads) {
  const winner = duelWinner(a,b)
  seats[winner]++
  if (a === b) mirrors[winner]++
}
console.log({order:'host / guest / draw',seats,mirrors,
  missingFromDuelServer:B.dragons.filter(d => !duel.dragon(d.id)).map(d => d.id)})
