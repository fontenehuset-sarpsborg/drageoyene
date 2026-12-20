import test from 'node:test'
import assert from 'node:assert/strict'
import {book} from '../docs/species.mjs'
import * as arena from '../docs/lab/arena/rules.mjs'
import {ids,profile,start,preview,allMoves,targetSide,legal,intent,statuses,affinity,combos} from '../src/adventure/combat.mjs'

const wing=['ember','brook','voltclaw']
const rivals=['puff','sprig','soot']
const action=(move='attack',actor=0,target=0)=>({actor,move,target})
const copy=s=>JSON.parse(JSON.stringify(s))
const group=id=>[id,...['dew','amber','puff'].filter(k=>k!==id).slice(0,2)]
const first=(s,move='attack',actor=0,target=0)=>preview(s,action(move,actor,target)).beats[0]

// Verify the visible events, not just the final result. Each animation beat
// must show the HP change on the correct dragon and finish at its forecast.
function verifyBeat(s,beat){
 for(const [side,team] of s.teams.entries())for(const [index,u] of team.entries()){
   const next=beat.after.teams[side][index]
   const delta=beat.events.filter(e=>e.side===side&&e.index===index).reduce((total,e)=>total+e.delta,0)
   assert.equal(next.hp,u.hp+delta,u.id)
   assert.ok(Number.isInteger(next.hp)&&next.hp>=0&&next.hp<=u.max)
   assert.ok(Number.isInteger(next.focus)&&next.focus>=0&&next.focus<=3)
   assert.ok(Number.isInteger(next.cooldown)&&next.cooldown>=0&&next.cooldown<=2)
   if(!u.hp)assert.equal(next.hp,0)
   else for(const status of statuses(next))assert.ok(status.name&&status.desc)
 }
}

test('All 50 Adventure species have five legal moves and consistent, replayable HP forecasts',()=>{
 assert.equal(ids.length,50)
 assert.equal(new Set(ids).size,50)
 assert.deepEqual(allMoves,['attack','mark','skill','signature','ultimate'])
 const titles=new Set(),finals=new Set()
 for(const [i,id] of ids.entries()){
   const p=profile(id),d=book[id]
   assert.equal(p.passive,d.passive)
   assert.ok(p.effect&&p.hp>0&&p.attack>0)
   assert.ok([p.moves.skill.name,p.moves.ultimate.name].includes(d.skill))
   titles.add(p.moves.signature.name)
   finals.add(p.moves.ultimate.name)
   const party=Array.from({length:6},(_,j)=>ids[(i+j)%50])
   const s=start(party.slice(0,3),party.slice(3))
   s.teams[0][0].focus=3
   for(const team of s.teams)for(const u of team)u.hp-=19
   const original=copy(s)
   for(const move of allMoves){
     const spell=p.moves[move]
     assert.ok(spell.name&&spell.element&&spell.desc&&Number.isInteger(spell.cost))
     const to=targetSide(s,0,move)
     assert.equal(to,spell.ally?0:1)
     for(let target=0;target<3;target++){
       const plan={...action(move,0,target),targetSide:to}
       assert.ok(legal(s,plan))
       assert.equal(preview(s,{...plan,targetSide:1-to}),null)
       const result=preview(s,plan)
       assert.deepEqual(s,original)
       assert.deepEqual(result,preview(copy(s),plan))
       assert.equal(result.state,result.after)
       assert.equal(result.after.turn,1)
       assert.equal(result.beats[0].targetSide,to)
       let previous=s
       for(const beat of result.beats){
         verifyBeat(previous,beat)
         previous=beat.after
       }
       assert.equal(previous,result.state)
     }
   }
 }
 assert.equal(titles.size,50)
 assert.equal(finals.size,50)
})

test('The original eleven retain their Combat 7.0 power and moves without changing the league',()=>{
 const baseline=arena.start(wing,0)
 const adventure=start(wing,baseline.teams[1].map(u=>u.id))
 for(const id of arena.ids){
   const a=arena.profile(id),p=profile(id)
   assert.deepEqual(p.moves,a.moves)
   assert.deepEqual([p.hp,p.attack],[a.hp,a.attack])
 }
 const original=copy(baseline)
 for(const move of ['attack','mark','skill','signature']){
   const old=arena.resolve(baseline,0,action(move))
   const current=first(adventure,move)
   assert.deepEqual(current.events,old.events)
 }
 assert.deepEqual(baseline,original)
 assert.equal(arena.ids.length,11)
 assert.throws(()=>arena.profile('solstice'))
})

test('Side, focus, cooldown, reserve and invalid input constraints cannot be bypassed',()=>{
 const s=start(wing,rivals)
 for(const bad of [[],null,[...wing,'dew'],['dew','dew','fern'],['dew','fern','constructor'],new Array(3)]){
   assert.throws(()=>start(bad,rivals))
   assert.throws(()=>start(wing,bad))
 }
 for(const a of [null,{},action('__proto__'),action('ultimate'),action('attack','0'),action('skill',2.1),action('mark',0,3),
   {...action('attack'),targetSide:0},{...action('signature',1),targetSide:1}]){
   assert.equal(legal(s,a),false)
   assert.equal(preview(s,a),null)
 }
 s.teams[0][0].hp=0
 s.teams[1][1].hp=0
 assert.equal(preview(s,action()),null)
 assert.equal(preview(s,action('skill',2,1)),null)
 assert.equal(preview(s,action('signature',1,0)),null)
 const ready=start(wing,rivals)
 ready.teams[0][1].focus=3
 let next=first(ready,'signature',1,0).after
 assert.equal(next.active[0],1)
 assert.equal(next.teams[0][1].cooldown,2)
 for(let i=0;i<2;i++){
   assert.ok(!legal(next,action('signature',1)))
   next=first(next,'attack',2,1).after
 }
 assert.ok(legal(next,action('signature',1)))
})

test('Scaling uses only the selected training, difficulty and lead captain rank',()=>{
 const options={difficulty:1.25,boss:2,levels:{ember:10,brook:0,puff:10}}
 const s=start(wing,rivals,options)
 const relaxed=start(wing,rivals,{difficulty:.70})
 assert.equal(s.teams[0][0].level,10)
 assert.ok(s.teams[0][0].max>relaxed.teams[0][0].max)
 assert.ok(s.teams[0][0].attack>relaxed.teams[0][0].attack)
 assert.deepEqual(s.teams[0].slice(1),relaxed.teams[0].slice(1))
 assert.deepEqual(s.teams[1].map(u=>u.boss),[2,0,0])
 assert.ok(s.teams[1].every((u,i)=>u.level===1&&u.max>relaxed.teams[1][i].max))
 assert.equal(s.teams[1][0].max,Math.round(1.3*1.25*profile('puff').hp))
 assert.equal(start(wing,rivals,{difficulty:10}).difficulty,1.25)
 assert.equal(start(wing,rivals,{difficulty:-5}).difficulty,.70)
 assert.equal(start(wing,rivals,{levels:{ember:200}}).teams[0][0].level,10)
})

test('Every third captain reply is locked, empowered and stoppable, including on a reserve cast',()=>{
 const s=start(wing,rivals,{boss:2})
 for(let t=0;t<6;t++){
   s.turn=t
   assert.equal(intent(s).charged,t%3===2)
 }
 s.turn=2
 const plan=intent(s)
 assert.equal(plan.actor,0)
 const counter=preview(s,action('attack',0,2)).beats[1]
 assert.equal(counter.charged,true)
 for(const key of ['actor','move','target','targetSide','element'])assert.equal(counter[key],plan[key])
 const plain=start(wing,rivals)
 plain.turn=s.turn
 plain.teams[1][1].hp=plain.teams[1][2].hp=0
 // Match the forecasted actor and move on a non-captain for damage comparison.
 plain.teams[1][0].focus=2
 const reduced=preview(plain,action('attack',0,0)).beats[1]
 assert.equal(reduced.move,counter.move)
 assert.equal(reduced.target,counter.target)
 const damage=b=>b.events.find(e=>e.side===0&&e.delta<0).delta
 assert.ok(damage(counter)<damage(reduced))
 s.teams[1][1].ticks=2
 s.teams[1][1].burn=5
 const stun=preview(s,action('signature',2,0))
 assert.equal(stun.beats.length,1)
 assert.equal(stun.beats[0].interrupted,'Stun')
 assert.equal(stun.after.teams[1][1].ticks,1)
 s.teams[1][0].hp=1
 const kill=preview(s,action('attack',0,0))
 assert.equal(kill.beats.length,1)
 assert.notEqual(intent(kill.after).actor,0)
})

test('Seven elemental combinations distinguish team criticals from self setups',()=>{
 for(const combo of combos){
   const [left,right]=combo.elements
   const actor=ids.find(id=>profile(id).moves.skill.element===right)
   const marker=ids.find(id=>profile(id).moves.mark.element===left&&id!==actor)
   assert.ok(marker&&actor,combo.name)
   const ally=ids.find(id=>id!==actor&&id!==marker)
   const s=start([marker,actor,ally],['solstice','puff','dew'])
   const marked=first(s,'mark').after
   const finish=first(marked,'skill',1)
   assert.equal(finish.combo,combo.name)
   assert.ok(finish.critical)
   assert.equal(finish.setupBy,marker)
   assert.equal(finish.after.teams[1][0].mark,null)
   assert.equal(finish.events.filter(e=>e.critical).length,1)
   marked.teams[1][0].markBy=actor
   assert.ok(!first(marked,'skill',1).critical)
   marked.teams[1][0].dodge=true
   const dodge=first(marked,'skill',1)
   assert.equal(dodge.after.teams[1][0].mark,left)
   assert.equal(dodge.combo,undefined)
 }
 assert.equal(affinity(profile('ember').moves.attack,{id:'fern'}),1)
 assert.equal(affinity(profile('glass').moves.skill,{id:'kite'}),1.45)
 assert.equal(affinity(profile('kite').moves.skill,{id:'glass'}),.76)
})

test('Each named passive can trigger on an actual impact, defensive hit or support cast',()=>{
 const covered=new Set()
 function check(id,beat){
   assert.ok(beat.events.some(e=>e.label===book[id].passive),id+' · '+JSON.stringify(beat.events))
   covered.add(id)
 }
 function attack(id,move='skill',setup=()=>{},foe='dew'){
   const s=start(group(id),group(foe))
   const u=s.teams[0][0],v=s.teams[1][0]
   u.focus=3
   setup(u,v,s)
   check(id,first(s,move))
 }
 function defend(id,move='skill',setup=()=>{},attacker='ember'){
   const s=start(group(attacker),group(id))
   setup(s.teams[1][0],s.teams[0][0],s)
   check(id,first(s,move))
 }
 const wounded=u=>{u.hp=25}
 const marked=(u,v)=>{v.mark='Water'}
 const burning=(u,v)=>{v.burn=4;v.ticks=2}
 const bruise=(u,v,s)=>{s.teams[0][1].hp=20}
 attack('ember','attack',wounded)
 attack('brook','skill',bruise)
 defend('fern')
 attack('voltclaw')
 defend('ashdrift')
 attack('cinderwing')
 attack('duskfire','skill',burning)
 defend('nightveil')
 defend('wraith','attack',wounded)
 attack('sunburst')
 defend('tempest','skill',(v,u)=>{u.mark='Electric'})
 attack('nightbolt','attack',(u,v)=>wounded(v))
 attack('brine','skill',bruise)
 defend('briar')
 attack('umbra','skill',marked)
 attack('kite')
 defend('cinder')
 attack('opal')
 attack('thicket','attack',wounded)
 attack('aurora')
 attack('star','skill',undefined,'fern')
 attack('sunroot','skill',bruise)
 defend('skytide','skill',undefined,'voltclaw')
 attack('jade')
 defend('puff')
 attack('sprig','attack',(u,v)=>{v.hp--})
 attack('flint','attack',undefined,'amber')
 attack('ribbon')
 attack('coral','attack',bruise)
 defend('acorn','attack',wounded)
 attack('candle','skill',undefined,'voltclaw')
 defend('squall')
 defend('glacier')
 attack('orchid','skill',bruise)
 attack('comet','skill',(u,v)=>wounded(v))
 defend('eclipse','attack',(v,u,s)=>{s.turn=2})
 attack('dew','skill',bruise)
 attack('soot','attack',(u,v)=>{burning(u,v);wounded(u)})
 defend('thimble')
 attack('glass')
 defend('nettle')
 attack('moth','skill',marked)
 attack('bell','skill',(u,v,s)=>{bruise(u,v,s);s.teams[0][1].mark='Fire'})
 attack('hook','attack',(u,v,s)=>{s.active[0]=1})
 defend('fox','mark')
 defend('amber','attack',v=>{v.armor=5})
 attack('lace','skill',(u,v,s)=>{wounded(u);bruise(u,v,s)})
 attack('rime','skill',wounded)
 defend('dawn','attack',v=>{v.hp=Math.ceil(v.max/2)})
 defend('solstice','attack',wounded)
 assert.deepEqual(covered,new Set(ids))
})

test('Switching, limited saves, defensive layers and reflected damage all persist for the documented duration',()=>{
 const party=['amber','fern','voltclaw']
 let s=start(party,['soot','fox','thicket'])
 s.teams[0][0].armor=20
 s=first(s,'signature',1).after
 assert.equal(s.teams[0][0].armor,0)
 assert.ok(statuses(s.teams[0][0]).some(st=>st.name==='Ward'))
 assert.ok(statuses(s.teams[0][0]).some(st=>st.name==='Thorns'))
 s=start(wing,['solstice','amber','fox'])
 s.teams[1][0].hp=10
 const rescue=first(s).after
 assert.equal(rescue.teams[1][0].hp,1)
 assert.equal(first(rescue).after.teams[1][0].hp,0)
 const tank=start(wing,party)
 for(let i=1;i<=5;i++){
   const beat=first(tank)
   assert.equal(beat.after.teams[1][0].armor,Math.min(20,i*5))
   tank.teams=beat.after.teams
 }
 const mirror=start(['fox','glass','dew'],['fox','amber','lace'])
 const firstMark=first(mirror,'mark').after
 assert.equal(firstMark.teams[0][0].mark,'Smoke')
 firstMark.teams[0][0].mark=null
 assert.equal(first(firstMark,'mark').after.teams[0][0].mark,null)
 const nettle=start(['nettle','lace','dew'],['soot','puff','fox'],{difficulty:.75})
 const charged=preview(nettle,action('attack',0,2)).after
 const victim=charged.teams[0].findIndex(u=>u.barbs)
 // Easy AI's first response hits seat 1. Put the nettle there and verify that
 // the charge applies to exactly one stroke, including after changing seats.
 assert.equal(victim,-1)
 const switched=start(['lace','nettle','dew'],['soot','puff','fox'],{difficulty:.75})
 const hurt=preview(switched,action('attack',0,2)).after
 assert.equal(hurt.teams[0][1].barbs,true)
 const strike=first(hurt,'attack',1,0)
 assert.equal(strike.after.teams[0][1].barbs,false)
 assert.equal(strike.events.find(e=>e.delta<0).delta,-(hurt.teams[0][1].attack+9))
})

test('Every order of play is bounded, with no post-victory action, including a simultaneous knockout',()=>{
 const double=start(['ember','lace','fern'],['briar','glass','soot'])
 for(const team of double.teams){
   team[0].hp=1
   team[1].hp=team[2].hp=0
 }
 const draw=preview(double,action())
 assert.equal(draw.state.winner,2)
 assert.equal(draw.beats.length,1)
 assert.equal(intent(draw.state),null)
 assert.equal(preview(draw.state,action()),null)
 const late=start(wing,rivals)
 late.turn=29
 assert.equal(preview(late,action()).after.winner,2)
 const victory=start(wing,rivals)
 victory.teams[1][0].hp=1
 victory.teams[1][1].hp=victory.teams[1][2].hp=0
 const won=preview(victory,action()).after
 assert.equal(won.winner,0)
 assert.ok(!legal(won,action()))
 const defeat=start(wing,rivals)
 defeat.teams[0][0].hp=1
 defeat.teams[0][1].hp=defeat.teams[0][2].hp=0
 const lost=preview(defeat,action()).after
 assert.equal(lost.winner,1)
 assert.equal(intent(lost),null)
})
