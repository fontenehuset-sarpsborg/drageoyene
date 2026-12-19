import {guardianHint} from '../docs/guardians.mjs'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {
  BALANCE as B, act, applyMastery, createBattle, DAILY_TEAM, dailyStage, damage,
  guardianState, genes, hatch, mastery, newSave, personalStats, rename, setMastery, startWild
} from '../docs/game.mjs'
import {feed} from '../docs/care.mjs'
import * as server from '../supabase/functions/game-api/game.mjs'

const ranks=(fang=0,scale=0,wing=0)=>({fang,scale,wing})
const pointsAt=level=>B.mastery.pointLevels.filter(at=>at<=level).length
const fullRation=()=>B.care.serving.reduce((n,price)=>n+B.care.meals*price,0)
function trained(){
  const s=newSave()
  for(const id of s.team)s.levels[id]=B.maxLevel
  return s
}
function fight(s,stage=B.stages[5]){
  const b=createBattle(stage,s.team,s.levels)
  b.tactical=true
  applyMastery(s,b)
  return b
}
function reject(s,id,allocation){
  const snapshot=structuredClone(s)
  assert.equal(setMastery(s,id,allocation),false)
  assert.deepEqual(s,snapshot)
}

test('Saved levels fund mastery retroactively and partial meals cannot grant milestone points',()=>{
  const s=newSave()
  delete s.mastery
  s.food=fullRation()
  s.levels.fern=15
  const old=structuredClone(s)
  assert.equal(mastery(s,'fern').free,4)
  assert.equal(mastery(s,'fern').spent,0)
  assert.equal(mastery(s,'fern').specialization,null)
  assert.deepEqual(s,old)
  for(let level=1;level<B.maxLevel;level++){
    assert.ok(feed(s,'ember'))
    assert.equal(mastery(s,'ember').earned,pointsAt(level))
    assert.ok(feed(s,'ember',true))
    assert.equal(mastery(s,'ember').earned,pointsAt(level+1))
    if(level===1)assert.ok(setMastery(s,'ember',ranks(1)))
    assert.equal(mastery(s,'ember').free,pointsAt(level+1)-1)
  }
  assert.equal(feed(s,'ember'),false)
  assert.equal(mastery(s,'ember').earned,5)
  assert.equal(mastery(s,'brook').free,0)
})

test('Only whole ranks for owned dragons within both budgets can be saved',()=>{
  const s=trained()
  for(const id of ['kite','eclipse','ember~1','missing']){
    s.levels[id]=5
    reject(s,id,ranks(1))
  }
  assert.ok(setMastery(s,'ember',ranks(1,2,1)))
  for(const invalid of [-1,4,1.5,'2',true,NaN,Infinity,null])reject(s,'ember',ranks(invalid))
  for(const invalid of [null,[],{},[1,0,0],{...ranks(),free:99}])reject(s,'ember',invalid)
  assert.ok(setMastery(s,'ember',ranks(3,2)))
  assert.ok(setMastery(s,'ember',ranks(2,2,1)))
  reject(s,'ember',ranks(3,3))
  reject(s,'ember',ranks(2,2,2))
  s.levels.brook=2
  reject(s,'brook',ranks(1,1))
})

test('Specialization and hybrid builds can be changed or reset free without affecting other save fields',()=>{
  const s=trained()
  s.clears[0]={score:1400,medals:3}
  const old=structuredClone(s)
  for(const [build,key] of [[ranks(3,2),'fang'],[ranks(0,3,2),'scale'],[ranks(2,0,3),'wing'],[ranks(2,1,2),null]]){
    assert.ok(setMastery(s,'ember',build))
    const m=mastery(JSON.parse(JSON.stringify(s)),'ember')
    assert.equal(m.free,0)
    assert.equal(m.spent,5)
    assert.equal(m.specialization,key)
    assert.deepEqual(ranks(m.fang,m.scale,m.wing),build)
    assert.equal(mastery(s,'fern').spent,0)
  }
  assert.ok(setMastery(s,'ember',ranks()))
  assert.equal(mastery(s,'ember').free,5)
  assert.equal(s.mastery?.ember,undefined)
  delete old.mastery
  delete s.mastery
  assert.deepEqual(s,old)
})

test('Two wild siblings and their founder inherit neither ranks nor unlocks from each other',()=>{
  const s=trained(),cycle=2*B.phaseMs
  const ids=[]
  s.food=2*fullRation()
  for(let i=0;i<2;i++){
    assert.ok(startWild(s,['ember','brook'],cycle*i,()=>.45))
    const id=s.egg
    assert.match(id,/^ember~/)
    reject(s,id,ranks(1))
    assert.ok(hatch(s,id,cycle*(i+1)))
    assert.equal(mastery(s,id).earned,0)
    for(let level=1;level<B.maxLevel;level++)assert.ok(feed(s,id,true))
    ids.push(id)
    assert.ok(setMastery(s,id,i===0?ranks(3):ranks(0,3)))
  }
  assert.ok(rename(s,ids[0],'Sol'))
  s.team=[...ids,'ember']
  const loaded=JSON.parse(JSON.stringify(s))
  const b=fight(loaded)
  assert.equal(mastery(loaded,ids[0]).specialization,'fang')
  assert.equal(mastery(loaded,ids[1]).specialization,'scale')
  assert.equal(mastery(loaded,'ember').free,5)
  assert.equal(b.players[0].atk,b.players[2].atk+2)
  assert.equal(b.players[1].max,b.players[2].max+12)
})

test('Campaign and hidden trials apply the same initial bonuses exactly once',()=>{
  const s=trained()
  assert.ok(setMastery(s,'ember',ranks(1,1,1)))
  for(const stage of [B.stages[3],B.trials[2]]){
    const b=fight(s,stage),p=b.players[0]
    const base=createBattle(stage,s.team,s.levels)
    assert.equal(p.atk,base.players[0].atk+2)
    assert.equal(p.hp,base.players[0].hp+12)
    assert.equal(p.max,p.hp)
    assert.equal(p.focus,1)
    assert.deepEqual(b.enemies,base.enemies)
    const ready=structuredClone(b)
    applyMastery(s,b)
    assert.deepEqual(b,ready)
  }
})

test('Daily progression, damage, guard and focus remain identical to a server replay',()=>{
  const date='2026-12-19',s=trained()
  assert.ok(setMastery(s,'ember',ranks(1,2,1)))
  const b=createBattle(dailyStage(date),DAILY_TEAM,s.levels)
  const replay=server.createBattle(server.dailyStage(date),DAILY_TEAM)
  applyMastery(s,b)
  assert.deepEqual(b.players,replay.players)
  for(const type of ['attack','guard','skill','attack']){
    assert.ok(act(b,{type}))
    assert.ok(server.act(replay,{type}))
    assert.deepEqual(b.players,replay.players)
    assert.deepEqual(b.enemies,replay.enemies)
  }
})

test('Fang amplifies only basic hits at half HP or below and refunds focus only on a direct KO',()=>{
  const s=trained()
  assert.ok(setMastery(s,'ember',ranks(3)))
  for(const type of ['attack','skill']){
    for(const hp of [101,100,1]){
      const b=fight(s),p=b.players[0],e=b.enemies[2]
      e.max=200
      e.hp=hp
      p.focus=type==='attack'?0:B.skillCost
      const scale=type==='skill'?B.skillMultiplier:hp<=100?1.15:1
      const expected=Math.round(p.atk*scale) // Same-element target.
      assert.ok(act(b,{type,target:2}))
      assert.equal(e.hp,Math.max(0,hp-expected))
      assert.equal(p.focus,Number(type==='attack')+Number(hp===1))
    }
  }
  const b=fight(s),p=b.players[0],e=b.enemies[2]
  e.max=400
  e.hp=Math.round(p.atk*1.15)+1
  e.burning={turns:1,damage:2}
  assert.ok(act(b,{type:'attack',target:2}))
  assert.equal(e.hp,0)
  assert.equal(p.focus,1,'An old burn is not a direct knockout')
})

test('Scale heals on Guard and survives a lethal counter only once, independently of forecast clones',()=>{
  const s=trained()
  assert.ok(setMastery(s,'ember',ranks(0,3)))
  const b=fight(s),p=b.players[0],e=b.enemies[0]
  e.hp=e.max=500
  p.hp=40
  assert.ok(act(b,{type:'guard'}))
  assert.equal(p.hp,40+B.guardHeal+6-damage(e,p,B.guardReduction))
  p.hp=5
  e.atk=500
  const preview=structuredClone(b)
  assert.ok(act(preview,{type:'attack'}))
  assert.equal(p.hp,5)
  assert.ok(act(b,{type:'attack'}))
  assert.deepEqual(b,preview)
  assert.equal(p.hp,1)
  assert.ok(p.savedByScale)
  assert.equal(b.p,0)
  assert.ok(act(b,{type:'attack'}))
  assert.equal(p.hp,0)
  assert.equal(b.p,1)
  const retry=fight(s)
  retry.players[0].hp=2
  assert.ok(act(retry,{type:'attack'}))
  assert.equal(retry.players[0].hp,1)
})

test('Wing mitigates a switch or tag on entry, and the leading specialist passes focus on a tag',()=>{
  const s=trained()
  assert.ok(setMastery(s,'ember',ranks(0,0,3)))
  assert.ok(setMastery(s,'brook',ranks(0,0,2)))
  for(const type of ['switch','tag']){
    const b=fight(s),[lead,ally]=b.players,e=b.enemies[0]
    e.atk=40
    e.hp=e.max=400
    assert.equal(lead.focus,1)
    assert.equal(ally.focus,1)
    assert.ok(act(b,{type,index:1}))
    const reduction=(type==='switch'?B.switchReduction:1)*.75
    assert.equal(ally.max-ally.hp,damage(e,ally,reduction))
    assert.equal(ally.focus,type==='tag'?2:1)
    assert.equal(lead.focus,type==='tag'?0:1)
    const hp=ally.hp
    assert.ok(act(b,{type:'attack'}))
    assert.equal(ally.hp,hp-damage(e,ally))
  }
  const b=fight(s)
  b.enemies[0].hp=1
  b.players[1].focus=B.focusMax-1
  assert.ok(act(b,{type:'tag',index:1}))
  assert.equal(b.players[1].focus,B.focusMax)
})

test('Two Wing specialists cannot perpetuate a free tag loop by alternating leaders',()=>{
  const s=trained()
  for(const id of s.team)assert.ok(setMastery(s,id,ranks(0,0,3)))
  const b=fight(s)
  const e=b.enemies[0]
  e.max=e.hp=5000
  e.atk=1
  const [lead,partner]=b.players
  assert.equal(lead.mastery.wing,3)
  assert.ok(act(b,{type:'tag',index:1}))
  assert.ok(lead.sharedFocus)
  assert.ok(!partner.sharedFocus)
  assert.equal(partner.focus,2)
  assert.ok(act(b,{type:'tag',index:0}))
  assert.ok(partner.sharedFocus)
  assert.equal(lead.focus,1)
  assert.equal(partner.focus,1)
  assert.ok(act(b,{type:'tag',index:1}))
  assert.equal(partner.focus,1,'Second tag from this leader cannot transfer a focus')
  assert.ok(act(b,{type:'tag',index:0}))
  assert.equal(lead.focus,0)
  const after=structuredClone(b)
  assert.equal(act(b,{type:'tag',index:1}),false)
  assert.deepEqual(b,after)
})

test('Every legal allocation round-trips by level, with at most one specialization',()=>{
  const s=newSave()
  for(let level=1;level<=B.maxLevel;level++){
    s.levels.ember=level
    const budget=pointsAt(level)
    for(let fang=0;fang<=3;fang++)for(let scale=0;scale<=3;scale++)for(let wing=0;wing<=3;wing++){
      const build=ranks(fang,scale,wing),spent=fang+scale+wing
      if(spent>budget){
        reject(s,'ember',build)
        continue
      }
      assert.ok(setMastery(s,'ember',build))
      const m=mastery(JSON.parse(JSON.stringify(s)),'ember')
      assert.deepEqual(ranks(m.fang,m.scale,m.wing),build)
      assert.equal(m.spent,spent)
      assert.equal(m.free,budget-spent)
      assert.equal(m.specialization,Object.keys(build).find(branch=>build[branch]===3)??null)
    }
  }
})

test('Build previews agree with all 24 species before building buffs and never modify the save',()=>{
  const s=trained()
  s.clears=Object.fromEntries(B.stages.map((_,i)=>[i,{medals:3}]))
  s.hatched=B.dragons.filter(d=>d.recipe).map(d=>d.id)
  for(const d of B.dragons){
    const id=d.id
    s.levels[id]=B.maxLevel
    s.team=[id,...DAILY_TEAM.filter(x=>x!==id).slice(0,2)]
    const draft=ranks(1,2,1),before=structuredClone(s)
    const preview=personalStats(s,id,mastery(s,id,draft))
    assert.deepEqual(s,before)
    assert.ok(setMastery(s,id,draft))
    draft.fang=0
    assert.equal(mastery(s,id).fang,1,'Stored build must be independent of its draft')
    const p=fight(s).players[0],g=genes(s,id)
    assert.equal(preview.hp,p.max+g.hpBonus,id)
    assert.equal(preview.atk,p.atk+g.atkBonus,id)
  }
})

test('An invalid stored build grants no passives and can be replaced safely',()=>{
  const s=trained()
  s.mastery={ember:ranks(3,3,3),brook:ranks(1.5),fern:{scale:3}}
  const b=fight(s)
  const plain=createBattle(b.stage,s.team,s.levels)
  assert.deepEqual(b.players,plain.players)
  for(const id of s.team){
    assert.equal(mastery(s,id).free,5)
    assert.ok(setMastery(s,id,ranks(0,3,1)))
  }
  const playing=fight(s)
  assert.ok(act(playing,{type:'attack'}))
  assert.ok(setMastery(s,'ember',ranks(3)))
  const before=structuredClone(playing)
  applyMastery(s,playing)
  assert.deepEqual(playing,before)
})

test('Tideguard survives a 1 HP Riptide without blocking the spell or its focus drain',()=>{
  const s=trained()
  assert.ok(setMastery(s,'ember',ranks(0,3)))
  const b=fight(s,B.stages[3]),p=b.players[0]
  const boss=b.enemies[b.stage.boss]
  boss.hp=Math.floor(boss.max*B.encounters.threshold)+1
  assert.ok(act(b,{type:'attack',target:b.stage.boss}))
  p.hp=1
  p.focus=1
  const warning=guardianState(b)
  assert.ok(act(b,{type:'attack',target:0}))
  assert.equal(p.hp,1)
  assert.ok(p.savedByScale)
  assert.equal(p.focus,1)
  const counter=b.events.find(e=>e.guardian)
  assert.equal(counter.guardian,'Riptide')
  assert.equal(counter.amount,0)
  assert.equal(counter.passive,B.mastery.scale.title)
  assert.match(guardianHint(warning,{counter:counter.amount,rescue:counter.passive}),/Tideguard.*1 HP.*focus/)
  assert.ok(!b.guardianBreaks)
})
