import {test} from 'node:test'
import assert from 'node:assert/strict'
import {ids,arenas,moves,allMoves,intent,legal,preview,profile,resolve,start,statuses} from '../docs/lab/arena/rules.mjs'
import {alternatives,project} from '../docs/lab/arena/aim.mjs'
import {book} from '../docs/lab/bloodline/book.mjs'

const pick=(target=0,actor=0,move='signature')=>({actor,target,move})
const kit=id=>profile(id).moves.signature
const squad=id=>[id,...['brook','ember','voltclaw'].filter(x=>x!==id)].slice(0,3)
const duel=(id,foe='brook')=>{
 const s=start(squad(id))
 s.teams[1]=start(squad(foe)).teams[0]
 return s
}
const loss=(s,beat,target=0)=>s.teams[1][target].hp-beat.after.teams[1][target].hp
const hp=state=>state.teams.map(t=>t.map(u=>u.hp))

test('The eleven signature forecasts match the resolved side, deltas and actual targets',()=>{
 assert.deepEqual(allMoves.filter(m=>m!=='signature'),moves)
 assert.equal(new Set(ids.map(id=>kit(id).name)).size,11)
 for(const id of ids)for(const arena of arenas.keys()){
   const team=squad(id)
   const actor=arena%3
   ;[team[0],team[actor]]=[team[actor],team[0]]
   const s=start(team,arena)
   const support=id==='brook'||id==='fern'
   assert.equal(kit(id).cost,1)
   assert.equal(kit(id).cooldown,2)
   assert.equal(!!kit(id).ally,support)
   for(const u of s.teams.flat())u.hp-=15
   const before=structuredClone(s)
   const options=alternatives(s,actor,'signature')
   assert.equal(options.length,3)
   for(const [target,{option,rows,plan}] of options.entries()){
     const action=pick(target,actor)
     assert.ok(legal(s,action),id)
     assert.deepEqual(plan,preview(s,action))
     const [beat]=plan.beats,targetSide=support?0:1
     assert.equal(beat.targetSide,targetSide)
     assert.deepEqual(rows,project(s,beat))
     assert.equal(rows.flat().filter(r=>r.main).length,1)
     assert.equal(rows[targetSide][target].main,true)
     assert.equal(rows[targetSide][target].role,support?'support':'primary')
     assert.deepEqual(option,{...rows[targetSide][target],role:'option'})
     const expected=hp(s)
     for(const event of beat.events)expected[event.side][event.index]+=event.delta
     assert.deepEqual(hp(beat.after),expected)
     assert.deepEqual(rows.map(team=>team.map(r=>r.hp)),expected,id)
     // Swap whole teams, keep the action. Supporting the rival team should
     // target its own slot. Offence should always cross to the other side.
     const mirrored={...s,teams:[s.teams[1],s.teams[0]]}
     const counter=resolve(mirrored,1,action)
     assert.equal(counter.side,1)
     assert.equal(counter.targetSide,1-targetSide)
     assert.deepEqual(hp(counter.after),[expected[1],expected[0]],id+' mirrored')
     assert.equal(project(mirrored,counter)[1-targetSide][target].main,true)
   }
   assert.deepEqual(s,before)
 }
})

test('KO targets, insufficient focus and two bench turns gate each signature',()=>{
 for(const id of ids){
   const s=start(squad(id))
   const actor=s.teams[0][0],action=pick(1)
   const side=kit(id).ally?0:1
   assert.ok(legal(s,{...action,targetSide:side}))
   assert.equal(legal(s,{...action,targetSide:1-side}),false)
   assert.equal(resolve(s,0,{...action,targetSide:1-side}),null)
   actor.focus=0
   assert.equal(preview(s,action),null)
   actor.focus=3
   const down=structuredClone(s)
   down.teams[side][1].hp=0
   assert.equal(legal(down,action),false)
   assert.equal(alternatives(down,0,'signature')[1].plan,null)
   down.teams[side][1].hp=1
   down.teams[1-side][1].hp=0
   assert.equal(legal(down,action),true)
   const first=preview(s,action)
   assert.equal(first.beats[0].after.teams[0][0].focus,actor.focus-1)
   let state=first.after
   for(const cooldown of [2,1]){
     assert.equal(state.teams[0][0].cooldown,cooldown,id)
     assert.equal(preview(state,action),null)
     assert.ok(legal(state,pick(0,0,'skill')))
     state=preview(state,pick(0,1,'attack')).after
   }
   assert.equal(state.teams[0][0].cooldown,0)
   assert.ok(legal(state,action),id)
 }
})

test('Healing Rain restores a primary and reserves, applies Veil and cleanses before upkeep',()=>{
 const s=duel('brook')
 const allies=s.teams[0],rain=kit('brook')
 for(const ally of allies){
   ally.hp-=45
   Object.assign(ally,{burn:6,ticks:2,poison:9,poisonTicks:3,haze:true,freeze:true})
 }
 allies[1].hp-=45
 allies[1].mark='Fire'
 const beat=resolve(s,0,pick(1))
 assert.deepEqual(beat.after.teams[1],s.teams[1])
 assert.deepEqual(beat.after.teams[0].map(u=>u.veil),[0,rain.veil,0])
 assert.equal(beat.after.teams[0][1].mark,'Fire')
 const spring=beat.events.find(e=>e.label===book.brook.passive&&e.delta>0)
 assert.equal(spring.index,1)
 for(const [i,u] of beat.after.teams[0].entries()){
   assert.equal(u.hp-allies[i].hp,i===1?rain.heal+spring.delta:rain.splashHeal)
   assert.ok(!u.burn&&!u.ticks&&!u.poison&&!u.poisonTicks&&!u.haze&&!u.freeze)
 }
 allies[1].hp=0
 const self=resolve(s,0,pick())
 assert.equal(self.after.teams[0][0].veil,rain.veil)
 assert.equal(self.after.teams[0][1].hp,0)
})

test('Thorn Armor protects one ally, reflects once and can knock out the attacker',()=>{
 const s=start(squad('fern'))
 const {actor,target}=intent(s),armor=kit('fern')
 const protectedUnit=s.teams[0][target],enemy=s.teams[1][actor]
 const [defence,response]=preview(s,pick(target)).beats
 assert.equal(defence.after.teams[0][target].ward,armor.ward)
 assert.equal(defence.after.teams[0][target].thorns,armor.thorns)
 assert.ok(defence.after.teams[0].every((u,i)=>i===target||(!u.ward&&!u.thorns)))
 const struck=response.after.teams[0][target]
 assert.equal(protectedUnit.hp-struck.hp,Math.round(enemy.attack*(1-armor.ward/100)))
 assert.equal(loss(s,response,actor),armor.thorns)
 assert.ok(!struck.ward&&!struck.thorns)
 const again=resolve(response.after,1,pick(target,actor,'attack'))
 assert.equal(loss(response.after,again,actor),0)
 enemy.hp=1
 const reflected=preview(s,pick(target))
 assert.equal(reflected.after.teams[1][actor].hp,0)
 assert.equal(reflected.after.winner,null)
})

test('Storm Cage cancels only the announced response, including on a poisoned turn',()=>{
 const s=start(squad('voltclaw'))
 const {actor}=intent(s),reserve=(actor+1)%3
 const bystander=s.teams[1][reserve]
 Object.assign(bystander,{burn:4,ticks:2,poison:9,poisonTicks:3})
 const stun=preview(s,pick(actor))
 assert.equal(stun.beats[0].interrupted,'Stun')
 assert.equal(stun.beats.length,1)
 assert.equal(stun.after.teams[1][reserve].hp,bystander.hp-bystander.burn-bystander.poison)
 assert.equal(stun.after.teams[1][reserve].poisonTicks,2)
 assert.equal(stun.after.teams[1][reserve].ticks,1)
 assert.equal(project(s,stun.beats[0])[1][reserve].hp,bystander.hp)
 const drain=preview(s,pick(reserve))
 assert.equal(drain.beats.length,2)
 assert.equal(drain.beats[1].actor,actor)
 assert.equal(drain.after.teams[1][reserve].focus,bystander.focus-1)
 s.teams[1][actor].dodge=true
 assert.equal(preview(s,pick(actor)).beats.length,2)
})

test('Venom Cloud and Inferno use separate timers. Detonate spends both',()=>{
 const s=duel('ashdrift')
 const poisoned=resolve(s,0,pick()).after
 const victim=poisoned.teams[1][0]
 assert.equal(victim.poisonTicks,3)
 assert.equal(victim.poison,kit('ashdrift').poison)
 assert.ok(statuses(victim).some(e=>e.name==='Poison'))
 const ignited=resolve(poisoned,0,pick(0,2)).after
 const both=ignited.teams[1][0]
 assert.equal(both.ticks,2)
 assert.equal(both.burn,kit('ember').ignite)
 assert.equal(both.poisonTicks,3)
 let state=ignited
 for(const n of [1,2,3]){
   const step=resolve(state,1,pick(0,1,'attack'))
   assert.equal(loss(state,step),both.poison+(n<=2?both.burn:0))
   state=step.after
 }
 assert.ok(!state.teams[1][0].poison&&!state.teams[1][0].burn)

 const fresh=duel('ember'),burning=structuredClone(fresh)
 Object.assign(burning.teams[1][0],{ticks:1,burn:4})
 assert.ok(loss(burning,resolve(burning,0,pick()))>loss(fresh,resolve(fresh,0,pick())))
 const detonate=duel('duskfire','voltclaw')
 Object.assign(detonate.teams[1][0],{ticks:2,burn:6,poison:9,poisonTicks:2})
 const burst=resolve(detonate,0,pick())
 const after=burst.after.teams[1][0]
 assert.ok(!after.burn&&!after.ticks&&!after.poison&&!after.poisonTicks)
 const source=detonate.teams[1][0]
 const base=detonate.teams[0][0].attack*kit('duskfire').power
 const extra=kit('duskfire').detonate+source.burn*source.ticks+source.poison*source.poisonTicks
 assert.equal(loss(detonate,burst),Math.round((base+extra)*1.18))
 assert.ok(burst.events.some(e=>e.label===book.duskfire.passive))
 const poisonOnly=structuredClone(detonate)
 poisonOnly.teams[1][0].ticks=poisonOnly.teams[1][0].burn=0
 const cleanBurn=resolve(poisonOnly,0,pick())
 assert.ok(!cleanBurn.events.some(e=>e.label===book.duskfire.passive))
 assert.equal(loss(poisonOnly,cleanBurn),Math.round(base+kit('duskfire').detonate+source.poison*source.poisonTicks))
 for(const key of ['ticks','poisonTicks']){
   const fewer=structuredClone(detonate)
   fewer.teams[1][0][key]--
   assert.ok(loss(fewer,resolve(fewer,0,pick()))<loss(detonate,burst))
 }
})

test('Ember Slash cleaves each living rival using its own affinity and only the primary mark',()=>{
 const s=duel('cinderwing','fern')
 const foes=s.teams[1],primary=foes[0]
 primary.mark='Water'
 foes[1].mark='Smoke'
 foes[2].dodge=true
 const beat=resolve(s,0,pick()),[front,side,dodge]=beat.after.teams[1]
 assert.equal(beat.combo,'Steam Burst')
 assert.equal(front.mark,null)
 assert.equal(side.mark,'Smoke')
 assert.ok(loss(s,beat)>loss(s,beat,1)&&loss(s,beat,1)>0)
 assert.deepEqual(beat.events.filter(e=>e.delta<0).map(e=>e.factor),[1.45,.76])
 assert.ok(front.ticks&&side.ticks)
 assert.equal(dodge.hp,foes[2].hp)
 assert.ok(!dodge.ticks&&!dodge.dodge)
})

test('Shadow Step strips Ward, Veil and Thorns on a hit and leaves them intact on a dodge',()=>{
 const s=duel('nightveil')
 const clear=resolve(s,0,pick())
 const protection={ward:65,thorns:22,veil:50}
 Object.assign(s.teams[1][0],protection)
 const pierced=resolve(s,0,pick())
 assert.deepEqual(hp(pierced.after),hp(clear.after))
 assert.ok(pierced.after.teams[0].every(u=>!u.veil))
 s.teams[1][0].dodge=true
 const missed=resolve(s,0,pick())
 assert.deepEqual(hp(missed.after),hp(s))
 for(const [key,value] of Object.entries(protection)){
   assert.equal(pierced.after.teams[1][0][key],0)
   assert.equal(missed.after.teams[1][0][key],value)
 }
})

test('Frostbite survives poison and a dodge until another dragon breaks the ice',()=>{
 const s=duel('wraith')
 const frozen=resolve(s,0,pick()).after
 assert.equal(frozen.teams[1][0].freeze,true)
 assert.equal(frozen.teams[0][0].dodge,false)
 Object.assign(frozen.teams[1][0],{poison:4,poisonTicks:1})
 const tick=resolve(frozen,1,pick(0,1,'attack')).after
 assert.equal(tick.teams[1][0].freeze,true)
 tick.teams[1][0].dodge=true
 const strike=pick(0,1,'attack')
 const missed=resolve(tick,0,strike).after
 assert.equal(missed.teams[1][0].freeze,true)
 const shatter=resolve(missed,0,strike)
 const dmg=missed.teams[0][1].attack
 assert.equal(loss(missed,shatter),Math.round(dmg*1.4))
 assert.equal(shatter.after.teams[1][0].freeze,false)
 assert.equal(loss(shatter.after,resolve(shatter.after,0,strike)),dmg)
})

test('Storm Reap grants focus only on a KO, respects the cap and skips dead allies',()=>{
 const s=duel('nightbolt','ember')
 const [self,ally,fallen]=s.teams[0]
 self.focus=3
 ally.focus=2
 fallen.hp=0
 assert.deepEqual(resolve(s,0,pick()).after.teams[0].map(u=>u.focus),[2,2,fallen.focus])
 s.teams[1][0].hp=1
 const kill=preview(s,pick())
 assert.equal(kill.beats.length,1)
 assert.deepEqual(kill.after.teams[0].map(u=>u.focus),[3,3,fallen.focus])
 ally.focus=3
 assert.equal(resolve(s,0,pick()).after.teams[0][1].focus,3)
 s.teams[1][1].hp=s.teams[1][2].hp=0
 assert.equal(preview(s,pick()).after.winner,0)
})

test('Soul Tide drains only damage dealt. Thorns reflect after healing and cannot ricochet',()=>{
 const s=duel('umbra')
 const hero=s.teams[0][0],[,weak,dodger]=s.teams[1],{leech}=kit('umbra')
 hero.hp=10
 hero.thorns=kit('fern').thorns
 weak.hp=1
 dodger.dodge=true
 const cast=resolve(s,0,pick())
 assert.ok(loss(s,cast)>=leech)
 assert.equal(loss(s,cast,1),1)
 assert.equal(loss(s,cast,2),0)
 assert.equal(cast.after.teams[0][0].hp,hero.hp+leech+1)
 hero.hp=kit('fern').thorns
 weak.thorns=kit('fern').thorns
 const backlash=resolve(s,0,pick())
 const remaining=backlash.after.teams[0][0]
 assert.equal(remaining.hp,leech+1)
 assert.equal(remaining.thorns,hero.thorns)
 assert.equal(project(s,backlash)[0][0].hp,remaining.hp)
})

test('An advanced arena announces the rival signature, observes cooldown and cancels on KO',()=>{
 const s=start(squad('ember'),1)
 s.turn=2
 const action=intent(s)
 assert.equal(action.move,'signature')
 const rival=s.teams[1][action.actor],attack=pick(action.actor,0,'attack')
 const turn=preview(s,attack),answer=turn.beats[1]
 assert.equal(answer.actor,action.actor)
 assert.equal(answer.move,action.move)
 assert.equal(answer.targetSide,0)
 assert.equal(answer.after.teams[1][action.actor].cooldown,2)
 rival.cooldown=1
 assert.notEqual(intent(s).move,'signature')
 rival.cooldown=0
 rival.hp=1
 assert.equal(preview(s,attack).beats.length,1)
})
