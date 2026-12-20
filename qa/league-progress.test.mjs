import {test} from 'node:test'
import assert from 'node:assert/strict'
import {newSave,migrateGrowth} from '../docs/game.mjs'
import {start,preview,ids,intent} from '../docs/lab/arena/rules.mjs'
import {chapters,trials} from '../src/league/routes.mjs'
import {openLeague,available,settle,equip,week,badge,teamFor,totals} from '../src/league/progress.mjs'

const now=Date.UTC(2026,11,20,13,26,11)
const first=chapters[0].matches
const opening=first[0],second=chapters[1].matches[0]
const starters=['ember','brook','fern']
const bit=id=>1<<ids.indexOf(id)
const entry=(bits,actors=bit('ember'))=>({bits,best:15,actors})
function fresh(){
 const save=newSave()
 openLeague(save,now)
 return save
}

// Replays contain decisions only. Verify fixture outcomes directly against
// the combat engine before asking the persistent league to score them.
const actions=rows=>rows.map(([actor,move,target])=>({actor,move,target}))
function verify(match,team,moves,expected){
 let s=start(team,match.arena,match.foes)
 for(const action of moves){
   const plan=preview(s,action)
   assert.ok(plan,match.id+' · illegal fixture move '+(s.turn+1))
   s=plan.after
 }
 assert.equal(s.winner,expected,match.id)
}
const win=actions([
 [0,'skill',0],[1,'skill',2],[1,'mark',2],[1,'skill',2],[2,'mark',2],
 [1,'signature',0],[2,'signature',1],[0,'mark',0],[0,'skill',0],[0,'mark',0],
 [0,'ultimate',1],[2,'signature',0],[0,'mark',1],[0,'skill',1],[1,'mark',1]
])
function play(match,team,choose){
 let s=start(team,match.arena,match.foes)
 const moves=[]
 while(s.winner===null){
   const action=choose(s)
   const plan=preview(s,action)
   assert.ok(plan)
   moves.push(action)
   s=plan.after
 }
 return moves
}

test('Opening the league and saving a result preserve a migrated island, jobs, scores and campaign team',()=>{
 const island=newSave()
 Object.assign(island,{growthVersion:0,clears:{0:{medals:3,score:761}},playerId:'old-island',name:'Mira',
   daily:{'2026-12-20':{score:119}},sites:[{t:8,level:3}],hatched:['puff'],egg:'sunroot',pairedAt:now-30000})
 const save=migrateGrowth(island)
 const before=structuredClone(save)
 const league=openLeague(save,now)
 assert.equal(league,save.skyLeague)
 assert.equal(opening.id,'c1m1')
 assert.equal(league.since,now)
 assert.equal(league.crest,null)
 assert.deepEqual(league.records,{})
 verify(opening,starters,win,0)
 const result=settle(save,opening.id,starters,win,now)
 assert.equal(result.won,true)
 assert.equal(typeof result.message,'string')
 assert.ok(result.message.length)
 const reloaded=migrateGrowth(JSON.parse(JSON.stringify(save)))
 assert.deepEqual(openLeague(reloaded,now+10),save.skyLeague)
 const {skyLeague,...unchanged}=reloaded
 assert.deepEqual(unchanged,before)
 assert.deepEqual(skyLeague.team,league.team)
 assert.equal(unchanged.version,1)
})

test('The personal seven-day clock catches up, resists rollback and keeps missed chapters playable',()=>{
 assert.equal(week,604800000)
 const save=fresh()
 const initial=save.skyLeague
 assert.equal(initial.open,1)
 assert.equal(available(initial,opening),true)
 assert.equal(available(initial,first[1]),false)
 assert.equal(available(initial,second),false)
 assert.equal(available(initial,{id:'unknown'}),false)
 for(const trial of trials)assert.equal(available(initial,trial),true)
 assert.equal(openLeague(save,now+week-1).open,1)
 const unlocked=openLeague(save,now+week)
 assert.equal(unlocked.open,2)
 assert.equal(available(unlocked,second),true)
 assert.equal(available(unlocked,chapters[1].matches[1]),false)
 assert.equal(openLeague(save,now-week).open,2)
 assert.equal(openLeague(save,now+5*week).open,6)
 assert.equal(openLeague(save,now+52*week).open,chapters.length)
 assert.equal(openLeague(save,now).open,chapters.length)
 assert.ok(chapters.every(c=>available(save.skyLeague,c.matches[0])))
 assert.deepEqual(save.skyLeague.records,{})
 assert.equal(save.skyLeague.since,now)
})

test('The mastery shortcut needs every win and twelve stars from that chapter, with no time gate',()=>{
 assert.equal(first.length,6)
 const save=fresh(),records=save.skyLeague.records
 for(const m of first.slice(0,5))records[m.id]=entry(7)
 assert.equal(openLeague(save,now).open,1,'15 stars on five wins are insufficient')
 assert.equal(available(save.skyLeague,first[5]),true)
 for(const [i,m] of first.entries())save.skyLeague.records[m.id]=entry(i===5?1:3)
 const trial=trials[0]
 save.skyLeague.records[trial.id]=entry(7,bit(trial.hero))
 assert.deepEqual(totals(save.skyLeague,first),{wins:6,stars:11})
 assert.equal(openLeague(save,now).open,1,'Trial stars cannot fill the gap')
 save.skyLeague.records[first[5].id].bits=5
 assert.equal(openLeague(save,now).open,2)
 assert.equal(available(save.skyLeague,second),true)
 assert.equal(openLeague(save,now+week).open,2,'Calendar and mastery do not double-count a chapter')
 for(const m of chapters[1].matches)save.skyLeague.records[m.id]=entry(3)
 assert.equal(openLeague(save,now+week).open,3)
})

test('Unknown, locked, incomplete, overlong, illegal and forged results cannot change progress',()=>{
 const save=fresh(),before=structuredClone(save)
 const attempt=(moves,team=starters,id=opening.id)=>{
   assert.equal(settle(save,id,team,moves,now),null)
   assert.deepEqual(save,before)
 }
 for(const id of [first[1].id,second.id,'__proto__','unknown'])attempt(win,starters,id)
 for(const team of [null,{},['ember'],['ember','ember','fern'],['ember','brook','kite']])attempt(win,team)
 for(const moves of [null,[],{},[null],win.slice(0,-1),[...win,win[0]],Array(31).fill(win[0])])attempt(moves)
 for(const bad of [{actor:3},{target:-1},{actor:'0'},{target:1.5},{move:'ultimate'},{move:'free-win'},{targetSide:0}]){
   attempt([{...win[0],...bad},...win.slice(1)])
 }
 attempt([{winner:0,stars:[true,true,true],hp:999,after:{winner:0}}])
})

test('A real defeat and a 30-turn draw yield no stars and never erase a prior win',()=>{
 const save=fresh()
 assert.equal(settle(save,opening.id,starters,win,now).won,true)
 const before=structuredClone(save)
 const defeat=play(opening,starters,s=>({actor:s.teams[0].findIndex(u=>u.hp),
   move:'attack',target:s.teams[1].findIndex(u=>u.hp)}))
 const defenders=['brook','fern','nightveil']
 const draw=actions([
   [0,'signature',0],[1,'signature',0],[2,'mark',0],[1,'mark',0],[1,'signature',0],
   [1,'mark',0],[0,'mark',1],[0,'signature',2],[1,'signature',1],[1,'mark',2],
   [0,'signature',0],[1,'signature',1],[1,'mark',0],[1,'skill',1],[1,'signature',1],
   [1,'mark',2],[0,'mark',0],[0,'signature',0],[1,'signature',0],[1,'mark',1],
   [0,'signature',0],[1,'signature',0],[1,'skill',0],[1,'mark',1],[1,'signature',0],
   [1,'mark',2],[0,'mark',2],[0,'signature',0],[1,'signature',0],[1,'mark',0]
 ])
 for(const [team,moves,winner] of [[starters,defeat,1],[defenders,draw,2]]){
   verify(opening,team,moves,winner)
   const attempt=settle(save,opening.id,team,moves.map(a=>({...a,winner:0,bits:7})),now)
   assert.equal(attempt.won,false)
   assert.deepEqual(attempt.stars,[false,false,false])
   assert.deepEqual(save,before)
 }
})

test('Replays merge participation, stars and best turns without granting duplicate credit',()=>{
 const save=fresh(),team=['ember','brook','voltclaw']
 const alternate=play(opening,team,s=>{
   const actor=s.teams[0][2].hp?2:s.teams[0].findIndex(d=>d.hp)
   const f=s.teams[0][actor].focus
   return {actor,move:f===3?'ultimate':f===0?'attack':'mark',target:intent(s).actor}
 })
 verify(opening,team,alternate,0)
 const run=settle(save,opening.id,team,alternate,now)
 assert.equal(run.won,true)
 const record=save.skyLeague.records[opening.id]
 assert.equal(record.actors,bit('ember')|bit('voltclaw'),'A teammate who never acted must not count')
 assert.equal(record.best,12)
 assert.deepEqual(run.stars,[true,!!(record.bits&2),!!(record.bits&4)])
 assert.equal(available(save.skyLeague,first[1]),true)
 assert.equal(available(save.skyLeague,first[2]),false)
 const rerun=settle(save,opening.id,starters,win,now)
 const merged=save.skyLeague.records[opening.id]
 assert.equal(merged.best,12)
 assert.equal(merged.actors,record.actors|bit('brook')|bit('fern'))
 assert.equal(merged.bits&record.bits,record.bits)
 assert.deepEqual(rerun.stars,[true,!!(merged.bits&2),!!(merged.bits&4)])
 const snapshot=structuredClone(save)
 for(let i=0;i<5;i++)assert.equal(settle(save,opening.id,starters,win,now).won,true)
 assert.deepEqual(save,snapshot)
 const reverse=fresh()
 settle(reverse,opening.id,starters,win,now)
 settle(reverse,opening.id,team,alternate,now)
 assert.deepEqual(reverse.skyLeague.records,save.skyLeague.records)
 assert.equal(totals(save.skyLeague).wins,1)
})

test('Two genuine wins can earn complementary goals without having to redo both in one attempt',()=>{
 const save=fresh(),team=['brook','voltclaw','ember']
 const critical=actions([
   [0,'mark',0],[1,'skill',0],[0,'ultimate',2],[0,'attack',0],[0,'mark',1],
   [0,'ultimate',2],[0,'attack',0],[0,'mark',1],[0,'ultimate',2],[0,'attack',1],
   [0,'mark',0],[0,'ultimate',1],[0,'attack',0],[0,'mark',0],[0,'ultimate',0]
 ])
 verify(opening,team,critical,0)
 assert.deepEqual(settle(save,opening.id,team,critical,now).stars,[true,true,false])
 assert.deepEqual(settle(fresh(),opening.id,starters,win,now).stars,[true,false,true])
 assert.deepEqual(settle(save,opening.id,starters,win,now).stars,[true,true,true])
 assert.deepEqual(totals(save.skyLeague),{wins:1,stars:3})
})

test('A crest requires the featured dragon to take a turn. Only an earned crest can be worn',()=>{
 const trial=trials.find(t=>t.hero==='ember')
 const save=fresh(),team=['ember','brook','voltclaw']
 const bench=actions([
   [2,'mark',0],[2,'ultimate',0],[2,'attack',1],[2,'mark',1],[2,'ultimate',2],
   [2,'attack',1],[2,'mark',2],[2,'ultimate',2],[2,'attack',2]
 ])
 const active=actions([
   [2,'skill',0],[1,'signature',0],[2,'mark',0],[2,'skill',0],[2,'skill',1],
   [2,'mark',1],[0,'mark',1],[2,'signature',2],[0,'ultimate',2],[2,'skill',2]
 ])
 verify(trial,team,bench,0)
 verify(trial,team,active,0)
 const before=structuredClone(save)
 assert.equal(equip(save,'ember'),false)
 assert.equal(equip(save,'unknown'),false)
 assert.equal(settle(save,trial.id,['fern','brook','voltclaw'],bench,now),null)
 const benched=settle(save,trial.id,team,bench,now)
 assert.equal(benched.won,false)
 assert.deepEqual(benched.stars,[false,false,false])
 assert.deepEqual(save,before)
 const clear=settle(save,trial.id,team,active,now)
 assert.equal(clear.won,true)
 assert.deepEqual(clear.stars,[true,true,true])
 assert.equal(save.skyLeague.crest,'ember')
 assert.equal(badge(save.skyLeague,'ember').count,1)
 assert.equal(equip(save,'brook'),false)
 assert.equal(save.skyLeague.crest,'ember')
 assert.equal(equip(save,null),true)
 assert.equal(save.skyLeague.crest,null)
 settle(save,trial.id,team,active,now)
 assert.equal(save.skyLeague.crest,null,'A replay should not override an unequipped crest')
 assert.equal(equip(save,'ember'),true)
 const reloaded=JSON.parse(JSON.stringify(save))
 assert.equal(openLeague(reloaded,now+week).crest,'ember')
 assert.deepEqual(reloaded.skyLeague.records,save.skyLeague.records)
})

test('Trial lineup preparation inserts a missing dragon without overwriting the regular lineup',()=>{
 const save=fresh(),original=[...save.skyLeague.team]
 for(const t of trials){
   const team=teamFor(save.skyLeague,t)
   assert.ok(team.includes(t.hero))
   assert.equal(team.length,3)
   assert.equal(new Set(team).size,3)
   if(original.includes(t.hero))assert.deepEqual(team,original)
   else assert.deepEqual(team,[t.hero,...original.slice(0,2)])
   team.pop()
   assert.deepEqual(save.skyLeague.team,original)
 }
})

test('Crest rank counts distinct victories with the featured dragon, including its trial',()=>{
 const save=fresh()
 const trial=trials.find(t=>t.hero==='ember')
 const league=openLeague(save,now+52*week)
 league.records[trial.id]=entry(1)
 const fixture=chapters.flatMap(c=>c.matches)
 for(let count=1;count<=37;count++){
   const expected=count>=36?'Crown':count>=18?'Gold':count>=6?'Silver':'Bronze'
   assert.equal(badge(league,'ember').name,expected)
   assert.equal(badge(league,'ember').count,count)
   league.records[fixture[count-1].id]=entry(7)
 }
 league.records[fixture[37].id]=entry(7,bit('brook'))
 assert.equal(badge(league,'ember').count,38)
 assert.equal(badge(league,'brook'),null,'Winning unrelated fights cannot mint a trial crest')
})

test('Malformed and obsolete league data cannot mint stars, unearned crests or new species',()=>{
 const save=fresh(),valid=entry(3,bit('fern'))
 const trial=trials.find(t=>t.hero==='ember')
 save.skyLeague={
   since:'yesterday',open:999,team:['ember','ember','old-dragon'],crest:'ember',
   records:{
     [opening.id]:{...valid,transcript:['do not retain']},
     [first[1].id]:entry(2),[first[2].id]:entry(8),[first[3].id]:{...entry(7),best:31},
     [first[4].id]:{...entry(7),best:0},[first[5].id]:{...entry(7),best:1.5},
     [trial.id]:entry(7,bit('brook')),missing:entry(7)
   }
 }
 const league=openLeague(save,now)
 assert.equal(league.since,now)
 assert.equal(league.open,1)
 assert.deepEqual(league.team,fresh().skyLeague.team)
 assert.equal(league.crest,null)
 assert.deepEqual(league.records,{[opening.id]:valid})
 const snapshot=structuredClone(save)
 openLeague(save,now)
 assert.deepEqual(save,snapshot)
})

test('Even the full season stays bounded inside the existing player save',()=>{
 const save=fresh(),all=chapters.flatMap(c=>c.matches).concat(trials)
 const league=openLeague(save,now+52*week)
 const everyone=(1<<ids.length)-1
 for(const m of all)league.records[m.id]={bits:7,best:30,actors:everyone}
 const restored=openLeague(JSON.parse(JSON.stringify(save)),now)
 assert.deepEqual(totals(restored),{wins:all.length,stars:all.length*3})
 assert.ok(Buffer.byteLength(JSON.stringify(restored))<16384,'Store compact receipts rather than every move')
})

test('An earned twelfth star opens Chapter 2 in the same receipt and remains open after reload',()=>{
 const save=fresh(),team=['brook','voltclaw','ember']
 const match=first.at(-1)
 for(const m of first.slice(0,-1))save.skyLeague.records[m.id]=entry(3)
 assert.equal(available(save.skyLeague,match),true)
 const finish=actions([
   [1,'skill',2],[1,'mark',2],[0,'signature',0],[1,'skill',2],[1,'skill',0],
   [2,'skill',1],[1,'attack',0],[1,'mark',0],[0,'mark',0],[0,'signature',1],
   [2,'mark',1],[0,'skill',1],[2,'skill',1],[0,'mark',1]
 ])
 verify(match,team,finish,0)
 const receipt=settle(save,match.id,team,finish,now)
 assert.deepEqual(receipt.stars,[true,true,false])
 assert.deepEqual(totals(save.skyLeague),{wins:6,stars:12})
 assert.equal(save.skyLeague.open,2)
 assert.ok(available(save.skyLeague,second))
 assert.equal(openLeague(JSON.parse(JSON.stringify(save)),now).open,2)
})
