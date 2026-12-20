import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile,stat} from 'node:fs/promises'
import {BALANCE,act,guardianState} from '../docs/game.mjs'
import {stages,start,preview} from '../docs/lab/combat/duel.mjs'

const roster=['ember','brook','fern','kite']
const attack={type:'attack'}
const guard={type:'guard'}

test('Combat Lab keeps its offline cache and practice state separate from the campaign',async()=>{
  const path=name=>new URL('../docs/lab/combat/'+name,import.meta.url)
  const worker=await readFile(path('sw.js'),'utf8')
  const files=JSON.parse(worker.match(/const files=(.+)/)[1].replaceAll("'",'"'))
  for(const entry of files)assert.ok((await stat(path(entry==='./'?'index.html':entry))).size,entry)
  for(const name of ['index.html','combat.css','ring.webp','sky.webp','rig.mjs','battle.mjs','effects.mjs','stage.mjs','duel.mjs','../../game.mjs']){
    assert.ok(files.includes(name),name+' missing from offline cache')
  }
  for(const name of ['battle.mjs','duel.mjs','stage.mjs','effects.mjs']){
    assert.doesNotMatch(await readFile(path(name),'utf8'),/localStorage|indexedDB|supabase|player_progress/)
  }
  assert.doesNotMatch(await readFile(path('../../sw.js'),'utf8'),/lab\/combat/)
})
const run=(stage,...moves)=>moves.reduce((b,m)=>preview(b,m).after,start(stage))
const sum=(units,key)=>units.reduce((s,x)=>s+x[key],0)

test('Combat Lab previews are exact independent campaign turns',()=>{
  const b=start(),old=structuredClone(b)
  assert.deepEqual(b.players.map(x=>x.focus),[1,1,1])
  assert.equal(b.enemies[0].id,'fern')
  assert.equal(b.players[0].id,'ember')
  assert.ok([...b.players,...b.enemies].every(x=>x.identity))
  for(const move of [attack,guard,{type:'tag',index:2,target:1},{type:'switch',index:1},{type:'technique',target:2}]){
    const p=preview(b,move)
    const committed=structuredClone(b)
    assert.ok(act(committed,move))
    assert.deepEqual(p.after,committed)
    p.after.stage.foes.length=0
    p.after.players[0].hp=0
    p.after.moves[0].type='other'
  }
  assert.deepEqual(b,old)
  assert.deepEqual(start(),old)
  assert.deepEqual(preview(b,attack).traits,['Stone Shell'])
  for(const move of [null,{}, {type:'ultimate'}, {type:'skill'}, {type:'tag',index:0},
    {type:'switch',index:-1},{type:'attack',target:3},{type:'guard',target:0},{type:'attack',precision:'perfect'}])
    assert.equal(preview(b,move),null)
  assert.throws(()=>start(-1),RangeError)
  assert.throws(()=>start(1,['ember','ember','kite']),RangeError)
})

test('A first ultimate knocks out the opening rival on the power turn and cannot be repeated',()=>{
  const b=run(0,attack,attack),m={type:'ultimate'}
  assert.equal(b.turn,2)
  for(const precision of [undefined,'good','perfect']){
    const p=preview(b,{...m,precision})
    assert.equal(p.damage,b.enemies[0].hp)
    assert.equal(p.counter,0)
    assert.equal(p.after.e,1)
    assert.equal(p.after.players[0].ultimateUsed,true)
    p.after.players[0].focus=BALANCE.focusMax
    assert.equal(preview(p.after,m),null)
    assert.equal(preview(p.after,{type:'attack',target:0}),null)
  }
})

test('Mark and tag resolve exactly once, even if the first or second hit wins',()=>{
  const b=run(0,attack,{type:'technique'})
  assert.equal(b.enemies[0].mark,'Fire')
  const tag={type:'tag',index:1,target:0}
  const p=preview(b,tag)
  assert.equal(p.combo,'Steam Burst')
  assert.equal(p.after.p,1)
  assert.equal(p.after.events.filter(e=>e.combo).length,1)
  assert.equal(p.after.enemies[0].mark,undefined)
  assert.equal(p.damage,b.enemies[0].hp-p.after.enemies[0].hp)
  for(const [hp,hits] of [[1,1],[40,2]]){
    const last=structuredClone(b)
    last.enemies.forEach((e,i)=>e.hp=i?0:hp)
    const q=preview(last,tag)
    assert.equal(q.after.events.filter(e=>e.target==='enemy').length,hits)
    assert.equal(q.after.status,'won')
    assert.equal(q.damage,hp)
    assert.equal(q.counter,0)
    assert.equal(q.after.players[1].focus,b.players[1].focus+BALANCE.tag.knockoutFocus)
    assert.equal(preview(q.after,attack),null)
  }
})

test('Healing, spent focus, burns and overkill agree with actual HP changes',()=>{
  const b=start(0,['brook','ember','fern'])
  b.players[0].hp-=4
  b.players[1].hp-=30
  b.players[0].focus=BALANCE.focusMax
  const tide=preview(b,{type:'ultimate'})
  assert.equal(tide.heal,18)
  assert.ok(tide.traits.includes('Spring Tide'))
  assert.equal(tide.counter,0)
  assert.equal(tide.after.players[0].focus,0)
  assert.equal(tide.after.players[1].hp-b.players[1].hp,14)
  const last=start()
  last.players.forEach((p,i)=>p.hp=i?0:1)
  const loss=preview(last,guard)
  assert.equal(loss.heal,BALANCE.guardHeal)
  assert.equal(loss.counter,Math.min(1+loss.heal,loss.after.events.find(e=>e.type==='hit').amount))
  const ko=preview(last,attack)
  assert.equal(ko.counter,1)
  assert.equal(ko.after.status,'lost')
  const burn=start()
  burn.enemies[0].hp=2
  burn.enemies[0].burning={damage:10,turns:1}
  const tick=preview(burn,guard)
  assert.equal(tick.damage,2)
  assert.equal(tick.counter,0)
  assert.equal(tick.after.e,1)
})

test('The active guardian can be broken or hit from the back row, without advancing on preview',()=>{
  for(const [stage,n,stop] of [[1,3,guard],[2,2,{type:'switch',index:1}]]){
    const b=run(stage,...Array(n).fill(attack))
    const warning=guardianState(b)
    assert.ok(warning.charging)
    const breakTurn=preview(b,stop)
    assert.equal(breakTurn.after.guardianBreaks,1)
    assert.equal(breakTurn.counter,0)
    const fail=preview(b,{type:'attack',target:2})
    assert.equal(fail.after.events.filter(e=>e.target==='player'&&e.type==='hit').length,1)
    assert.equal(fail.after.events.find(e=>e.guardian)?.guardian,warning.name)
    assert.deepEqual(guardianState(b),warning)
  }
})

// Both policies are deterministic. The tactical policy can see only the same
// legal previews available to the player. It never requests a timing bonus.
function* choices(b){
  const reserves=b.players.flatMap((u,i)=>u.hp&&i!==b.p?[i]:[])
  yield guard
  for(const index of reserves)yield {type:'switch',index}
  for(const [target,e] of b.enemies.entries()){
    if(!e.hp)continue
    for(const type of ['attack','skill','ultimate','technique'])yield {type,target}
    for(const index of reserves)yield {type:'tag',index,target}
  }
}
const alive=units=>units.filter(u=>u.hp>0).length
function bestTurn(b){
  let best=-Infinity,choice
  for(const m of choices(b)){
    const p=preview(b,m)
    if(!p)continue
    const c=p.after
    const score=p.damage-.8*p.counter+.8*p.heal+
      50*(alive(c.players)-alive(b.players))+20*(alive(b.enemies)-alive(c.enemies))+
      5*(sum(c.players,'focus')-sum(b.players,'focus'))+
      (c.guardianBreaks!==b.guardianBreaks?50:0)+(m.type==='technique'?10:0)-
      (['switch','guard'].includes(m.type)?18:0)+(c.status==='won'?500:c.status==='lost'?-500:0)
    if(score>best){best=score;choice=p}
  }
  return choice
}

test('All 24 ordered lineups can clear each arena, and the last punishes basic attack spam',t=>{
  const lineups=[]
  for(const a of roster)for(const b of roster)for(const c of roster)
    if(new Set([a,b,c]).size===3)lineups.push([a,b,c])
  assert.equal(lineups.length,24)
  const basicWins=[]
  for(const [i,stage] of stages.entries()){
    let basic=0,tactical=0
    for(const team of lineups)for(const useTactics of [false,true]){
      let b=start(i,team)
      while(b.status==='active'){
        const p=useTactics?bestTurn(b):preview(b,attack)
        const c=p.after
        assert.equal(c.turn,b.turn+1)
        assert.ok(c.turn<=BALANCE.maxTurns)
        assert.ok(p.damage>=0&&p.heal>=0&&p.counter>=0)
        assert.equal(sum(b.players,'hp')+p.heal-p.counter,sum(c.players,'hp'))
        assert.ok([...c.players,...c.enemies].every(u=>u.hp>=0&&u.hp<=u.max&&u.focus>=0&&u.focus<=BALANCE.focusMax))
        b=c
      }
      if(b.status==='won')useTactics?tactical++:basic++
    }
    t.diagnostic(stage.name+' | attack only '+basic+'/24 | tactical '+tactical+'/24')
    assert.equal(tactical,lineups.length)
    basicWins.push(basic)
  }
  assert.equal(basicWins[0],lineups.length)
  assert.ok(basicWins[0]>basicWins[1]&&basicWins[1]>basicWins[2]&&basicWins[2]<lineups.length/2)
})
