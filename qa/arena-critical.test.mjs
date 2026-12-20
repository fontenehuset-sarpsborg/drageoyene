import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as rules from '../docs/lab/arena/rules.mjs'
import {alternatives,project} from '../docs/lab/arena/aim.mjs'

const {start,preview,resolve,profile}=rules
const act=(actor,move='skill',target=0)=>({actor,move,target})

test('A named pair from teammates guarantees a primary critical on either team',()=>{
 assert.equal(rules.criticalMultiplier,1.25)
 const pairs=[
   ['brook','ember','Steam Burst'],['ashdrift','ember','Flashover'],
   ['brook','voltclaw','Shock'],['ashdrift','nightveil','Blackout'],
   ['brook','fern','Bloom']
 ]
 for(const [first,second,name] of pairs)for(const side of [0,1]){
   for(const [marker,caster] of [[first,second],[second,first]]){
     const s=start([marker,caster,'umbra'])
     if(side)s.teams.reverse()
     const mark=resolve(s,side,act(0,'mark'))
     const victim=mark.after.teams[1-side][0]
     assert.equal(victim.markBy,marker)
     const hit=resolve(mark.after,side,act(1))
     assert.equal(hit.combo,name)
     assert.ok(hit.critical,name)
     assert.equal(hit.setupBy,marker)
     const critical=hit.events.filter(e=>e.critical)
     assert.equal(critical.length,1)
     assert.equal(critical[0].side,1-side)
     assert.equal(critical[0].index,0)
     assert.ok(critical[0].delta<0)
     const rows=project(mark.after,hit)
     assert.equal(rows.flat().filter(r=>r.critical).length,1)
     assert.ok(rows[1-side][0].critical)
     const after=hit.after.teams[1-side][0]
     assert.equal(after.mark,null)
     assert.equal(after.markBy,null)
   }
 }
})

test('Skill, signature and ultimate multiply the combo before rounding, separately from affinity',()=>{
 const s=start()
 s.teams[0][0].focus=3
 for(const [target,factor] of [1.45,1,.76].entries()){
   const state=resolve(s,0,act(1,'mark',target)).after
   const victim=state.teams[1][target]
   // Mossback has permanent armor. Ashdrift used Soft Landing on the mark.
   const defense=target===0 ? .82 : 1
   for(const move of ['skill','signature','ultimate']){
     const spell=profile('ember').moves[move]
     const beat=resolve(state,0,act(0,move,target))
     const damage=Math.round(state.teams[0][0].attack*spell.power*1.5*1.25*factor*defense)
     assert.equal(beat.combo,'Steam Burst')
     assert.ok(beat.critical)
     const [event]=beat.events.filter(e=>e.critical)
     assert.equal(event.factor,factor)
     assert.equal(event.delta,-damage)
     const row=project(state,beat)[1][target]
     assert.equal(row.factor,factor)
     assert.equal(row.loss,damage)
     assert.equal(row.hp,victim.hp-damage)
   }
 }
})

test('Holding, changing targets and replaying a forecast never reroll a Shock or boost its chain',()=>{
 const first=resolve(start(),0,act(1,'mark',1)).after
 const s=resolve(first,0,act(1,'mark',2)).after
 const before=structuredClone(s)
 const cast=act(2,'skill',1)
 const options=alternatives(s,2,'skill')
 assert.deepEqual(options.map(o=>!!o.option.critical),[false,true,true])
 const {rows,plan}=options[1]
 const [beat]=plan.beats
 assert.equal(beat.combo,'Shock')
 assert.deepEqual(rows[1].map(r=>!!r.critical),[false,true,false])
 const hit=beat.events.find(e=>e.critical)
 assert.equal(hit.index,1)
 assert.equal(rows[1][1].loss,-hit.delta)
 const attack=s.teams[0][2].attack
 const spark=profile('voltclaw').moves.skill
 assert.equal(-hit.delta,Math.round(attack*spark.power*1.12*1.2*1.25))
 const guarded=structuredClone(s)
 Object.assign(guarded.teams[1][1],{ward:65,veil:45})
 const screened=alternatives(guarded,2,'skill')[1].option
 assert.ok(screened.critical)
 assert.equal(screened.loss,Math.round(attack*spark.power*1.12*1.2*1.25*.35*.55))
 assert.equal(rows[1][2].loss,Math.round(attack*.50+16))
 const reserve=beat.after.teams[1][2]
 assert.equal(reserve.mark,'Water')
 assert.equal(reserve.markBy,'brook')
 for(let n=0;n<4;n++){
   assert.deepEqual(preview(s,cast),plan)
   assert.deepEqual(alternatives(s,2,'skill'),options)
 }
 assert.deepEqual(s,before)
})

test('Overwriting a mark changes its author even when its element stays the same',()=>{
 const s=start(['ember','cinderwing','brook'])
 assert.ok(s.teams.flat().every(u=>u.markBy===null))
 const original=resolve(s,0,act(0,'mark')).after
 const water=resolve(original,0,act(2,'mark')).after
 assert.equal(water.teams[1][0].mark,'Water')
 assert.equal(water.teams[1][0].markBy,'brook')
 assert.ok(resolve(water,0,act(0)).critical)
 const preserved=resolve(original,0,act(2,'attack')).after
 assert.equal(preserved.teams[1][0].markBy,'ember')
 assert.ok(resolve(preserved,0,act(1)).critical)
 const replacement=resolve(preserved,0,act(1,'mark'))
 assert.ok(!replacement.critical)
 const victim=replacement.after.teams[1][0]
 assert.equal(victim.mark,'Fire')
 assert.equal(victim.markBy,'cinderwing')
 const self=resolve(replacement.after,0,act(1))
 assert.equal(self.combo,'Flashover')
 assert.ok(!self.critical&&!self.events.some(e=>e.critical))
 assert.ok(!project(replacement.after,self).flat().some(r=>r.critical))
 const power=profile('cinderwing').moves.skill.power
 const loss=Math.round(s.teams[0][1].attack*power*1.2*1.45*.82)
 assert.equal(victim.hp-self.after.teams[1][0].hp,loss)
 assert.equal(self.after.teams[1][0].markBy,null)
})

test('Generic bursts, unauthored marks, opposing authors and support spells cannot crit',()=>{
 const s=start(['ember','fern','brook'])
 const marked=resolve(s,0,act(1,'mark')).after
 const generic=resolve(marked,0,act(0))
 assert.equal(generic.combo,'Mark burst')
 assert.ok(!generic.critical)
 assert.equal(generic.after.teams[1][0].markBy,null)
 for(const by of [null,'ashdrift']){
   const victim=s.teams[1][0]
   Object.assign(victim,{mark:'Smoke',markBy:by})
   const hit=resolve(s,0,act(0))
   assert.equal(hit.combo,'Flashover')
   assert.ok(!hit.critical&&!hit.events.some(e=>e.critical))
 }
 const own=resolve(s,1,act(0,'mark')).after
 for(const healer of [1,2]){
   const support=resolve(own,0,act(healer,'signature'))
   assert.ok(!support.critical)
   assert.equal(support.after.teams[0][0].markBy,own.teams[0][0].markBy)
   assert.equal(support.after.teams[1][0].markBy,own.teams[1][0].markBy)
 }
})

test('A dodge preserves the setup. A lethal follow-up clips HP, clears the mark and cancels the response',()=>{
 const s=resolve(start(),0,act(1,'mark')).after
 s.teams[1][0].dodge=true
 const missed=preview(s,act(0))
 const [beat]=missed.beats
 assert.ok(!beat.critical&&!beat.events.some(e=>e.critical))
 assert.equal(beat.after.teams[1][0].markBy,'brook')
 assert.equal(beat.after.teams[1][0].mark,'Water')
 assert.equal(project(s,beat)[1][0].status,'Dodge')
 assert.ok(!alternatives(s,0,'skill')[0].option.critical)
 assert.deepEqual(preview(s,act(0)),missed)
 const retry=beat.after
 const target=retry.teams[1][0]
 assert.ok(!target.dodge)
 target.hp=1
 target.thorns=22
 Object.assign(retry.teams[0][0],{focus:1,poisonTicks:1,poison:9})
 const kill=preview(retry,act(0))
 assert.equal(kill.beats.length,1)
 const [lethal]=kill.beats
 assert.ok(lethal.critical)
 assert.deepEqual(lethal.events.filter(e=>e.critical).map(e=>e.delta),[-1])
 assert.equal(kill.after.teams[1][0].hp,0)
 assert.equal(kill.after.teams[1][0].markBy,null)
 const rows=project(retry,lethal)
 assert.equal(rows[1][0].loss,1)
 assert.ok(rows[1][0].critical&&!rows[0][0].critical)
 assert.equal(rows[0][0].loss,22)
})

test('A rival can follow its teammate’s mark with a critical counter',()=>{
 const s=start(undefined,1)
 const marked=resolve(s,1,act(2,'mark')).after
 marked.turn=1
 const [player,rival]=preview(marked,act(0,'attack')).beats
 assert.ok(!player.critical)
 assert.equal(rival.side,1)
 assert.equal(rival.actor,0)
 assert.equal(rival.combo,'Flashover')
 assert.ok(rival.critical)
 assert.deepEqual(project(player.after,rival)[0].map(r=>!!r.critical),[true,false,false])
 assert.equal(rival.after.teams[0][0].markBy,null)
 // Simultaneous setups should credit the correct teammate on each beat.
 const both=resolve(marked,0,act(1,'mark',1)).after
 const exchange=preview(both,act(0,'skill',1))
 assert.deepEqual(exchange.beats.map(b=>b.setupBy),['brook','wraith'])
 assert.deepEqual(exchange.beats.map(b=>b.combo),['Steam Burst','Flashover'])
 assert.ok(exchange.beats.every(b=>b.critical&&b.events.filter(e=>e.critical).length===1))
})
