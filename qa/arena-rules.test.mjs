import {test} from 'node:test'
import assert from 'node:assert/strict'
import {book} from '../docs/lab/bloodline/book.mjs'
import {arenas,combos,ids,intent,legal,moves,preview,profile,start,statuses} from '../docs/lab/arena/rules.mjs'

const trio=id=>[id,...['brook','voltclaw','ember'].filter(s=>s!==id)].slice(0,3)
function clash(id,foe='brook'){
 const s=start(trio(id))
 s.teams[1]=start(trio(foe)).teams[0]
 s.teams[0][0].focus=3
 return s
}
const choice=(move,actor=0,target=0)=>({move,actor,target})
const cast=(s,move='attack',actor=0,target=0)=>preview(s,choice(move,actor,target)).beats[0]
const mainLoss=(s,move='attack')=>s.teams[1][0].hp-cast(s,move).after.teams[1][0].hp
const triggers=(b,id)=>b.events.filter(e=>e.label===book[id].passive)
const round=Math.round

test('The eleven identities share the book and preserve their built-in trait once',()=>{
 assert.equal(ids.length,11)
 assert.equal(new Set(ids).size,11)
 const skills=new Set(),ultimates=new Set()
 for(const id of ids){
   const p=profile(id),d=book[id],u=start(trio(id)).teams[0][0]
   const hp=d.traitStat==='HP'?d.traitBonus:0,attack=d.traitStat==='Attack'?d.traitBonus:0
   assert.equal(p.hp,67+round(.57*(d.hp-hp)*108/d.power)+hp)
   assert.equal(p.attack,16+round(.50*(d.attack-attack)*108/d.power)+attack)
   assert.equal(u.hp,u.max)
   assert.equal(u.hp,p.hp)
   assert.equal(u.attack,p.attack)
   assert.equal(u.focus,1)
   assert.equal(p.moves[id==='umbra'?'ultimate':'skill'].name,d.skill)
   assert.equal(p.moves.ultimate.cost,3)
   assert.equal(p.moves.skill.cost,1)
   skills.add(p.moves.skill.name)
   ultimates.add(p.moves.ultimate.name)
   for(const m of moves){
     const detail=p.moves[m]
     assert.ok(detail.desc&&d.elements.includes(detail.element)&&detail.power>0,id+' '+m)
     const s=clash(id),before=structuredClone(s),a=choice(m)
     const p1=preview(s,a),p2=preview(s,a)
     assert.deepEqual(p1,p2)
     assert.deepEqual(s,before)
     assert.equal(p1.beats[0].after.teams[0][0].focus,3-detail.cost)
     assert.ok(p1.beats[0].events.some(e=>e.side===1&&e.delta<0))
     assert.notEqual(p1.after.teams[0][0],s.teams[0][0])
   }
 }
 assert.equal(skills.size,11)
 assert.equal(ultimates.size,11)
 assert.equal(arenas.length,3)
 for(const a of arenas)assert.ok(a.name&&a.hint&&a.foes.length===3&&a.foes.every(id=>ids.includes(id)))
})

test('Reject duplicates, invalid slots, insufficient focus, fallen units and post-match casts',()=>{
 for(const team of [null,[],Array(3),['fern','fern','brook'],['fern','brook','star'],['fern','brook','__proto__']])
   assert.throws(()=>start(team),RangeError)
 for(const a of [null,-1,.5,'0',3])assert.throws(()=>start(trio('brook'),a),RangeError)
 assert.throws(()=>profile('constructor'),RangeError)
 const s=start()
 for(const a of [null,{},choice('ultimate'),choice('wild'),choice('skill',1.5),choice('attack',0,3),choice('mark','0'),choice('attack',-1),choice('attack',1,'1')]){
   assert.equal(legal(s,a),false)
   assert.equal(preview(s,a),null)
 }
 s.teams[1][1].hp=0
 s.teams[0][2].hp=0
 assert.equal(legal(s,choice('attack',0,1)),false)
 assert.equal(legal(s,choice('attack',2,0)),false)
 s.winner=0
 assert.equal(intent(s),null)
 assert.equal(legal(s,choice('attack')),false)
 assert.equal(preview(s,choice('attack')),null)
})

test('Burn is independent of the active unit, expires twice, and can be cleansed or prolonged',()=>{
 const s=clash('ember')
 const [u]=s.teams[0]
 u.hp=Math.floor(u.max/2)
 assert.equal(mainLoss(s),round(u.attack*1.22))
 assert.ok(triggers(cast(s),'ember').length)
 const p=preview(s,choice('skill'))
 assert.equal(p.beats[0].after.teams[1][0].ticks,2)
 assert.equal(p.after.teams[1][0].ticks,1)
 const q=preview(p.after,choice('attack',0,1))
 assert.equal(q.after.teams[1][0].hp,p.after.teams[1][0].hp-6)
 assert.equal(q.after.teams[1][0].ticks,0)
 assert.equal(q.after.teams[1][0].burn,0)
 const coal=cast(clash('cinderwing'),'skill')
 assert.ok(triggers(coal,'cinderwing').length)
 assert.equal(coal.after.teams[1].filter(t=>t.burn===4&&t.ticks===2).length,2)
 const dusk=clash('duskfire'),r=dusk.teams[1][0]
 r.burn=4
 r.ticks=1
 const black=cast(dusk,'skill')
 assert.equal(mainLoss(dusk,'skill'),round(profile('duskfire').moves.skill.power*dusk.teams[0][0].attack*1.18*.76))
 assert.equal(black.after.teams[1][0].ticks,2)
 assert.ok(triggers(black,'duskfire').length)
})

test('Reedwing cleanses before damage, heals the most injured living unit and never resurrects',()=>{
 const s=clash('brook')
 const [self,ally,other]=s.teams[0]
 self.hp-=2
 ally.hp-=30
 ally.burn=4
 ally.ticks=2
 other.hp=0
 const b=cast(s,'skill')
 assert.equal(b.after.teams[0][1].hp,ally.hp+14)
 assert.equal(b.after.teams[0][1].burn,0)
 assert.equal(b.after.teams[0][1].ticks,0)
 assert.equal(triggers(b,'brook')[0].delta,14)
 const ult=cast(s,'ultimate').after.teams[0]
 assert.equal(ult[0].hp,self.max)
 assert.equal(ult[1].hp,ally.hp+14+12)
 assert.equal(ult[2].hp,0)
})

test('First hits, mark setup, targeted finishers and Crown of Dusk have exact triggers',()=>{
 const s=clash('voltclaw','ashdrift')
 const [u]=s.teams[0]
 assert.equal(mainLoss(s),round(u.attack*1.12*.9))
 const initial=cast(s)
 assert.ok(triggers(initial,'voltclaw').length)
 assert.ok(triggers(initial,'ashdrift').length)
 assert.equal(mainLoss(initial.after),u.attack)
 assert.equal(triggers(cast(initial.after),'voltclaw').length,0)
 const n=clash('nightbolt','fern')
 const [victim]=n.teams[1]
 victim.hp=victim.max/2
 assert.equal(mainLoss(n),round(n.teams[0][0].attack*.82))
 victim.hp--
 assert.equal(mainLoss(n),round(n.teams[0][0].attack*.82*1.24))
 assert.ok(triggers(cast(n),'nightbolt').length)
 assert.ok(triggers(cast(n),'fern').length)
 victim.hp=1
 assert.equal(cast(n,'skill').after.teams[0][0].focus,3)
 const e=clash('umbra')
 const [mage]=e.teams[0]
 mage.hp-=40
 e.teams[1][0].mark='Fire'
 const eclipse=cast(e,'ultimate')
 assert.equal(mainLoss(e,'ultimate'),round(mage.attack*profile('umbra').moves.ultimate.power*1.25*1.2))
 assert.equal(eclipse.after.teams[0][0].hp,mage.hp+12+18)
 assert.equal(eclipse.after.teams[1][0].mark,null)
 assert.equal(eclipse.after.teams[1].filter(u=>u.hp<u.max).length,3)
 assert.equal(triggers(cast(e),'umbra').length,0)
 assert.equal(triggers(eclipse,'umbra').filter(p=>p.delta>0)[0].delta,12)
})


test('Wards, haze, vanishing and the below-half reduction expire on the correct hit',()=>{
 const mist=clash('ashdrift')
 const haze=preview(mist,choice('skill'))
 assert.equal(haze.beats[0].after.teams[1][0].haze,true)
 assert.equal(haze.after.teams[1][0].haze,false)
 assert.equal(mist.teams[0][1].hp-haze.after.teams[0][1].hp,round(mist.teams[1][0].attack*.5))
 for(const id of ['fern','nightveil']){
   const b=cast(clash(id),'skill')
   assert.ok(b.after.teams[0].every(u=>statuses(u).length===1))
 }
 const s=clash('ember','nightveil'),[u]=s.teams[0],[rival]=s.teams[1]
 rival.veil=50
 assert.equal(mainLoss(s),u.attack)
 assert.equal(cast(s).after.teams[1][0].veil,50)
 assert.equal(mainLoss(s,'skill'),round(u.attack*profile('ember').moves.skill.power*.5*.90))
 assert.ok(triggers(cast(s,'skill'),'nightveil').length)
 assert.equal(cast(s,'skill').after.teams[1][0].veil,0)
 const w=clash('wraith')
 assert.ok(cast(w,'skill').after.teams[0][0].dodge)
 const d=clash('ember','wraith')
 const [shadow]=d.teams[1]
 shadow.hp=shadow.max/2
 assert.equal(mainLoss(d),u.attack)
 shadow.hp--
 shadow.dodge=true
 shadow.mark='Smoke'
 const slip=cast(d,'skill').after
 assert.equal(mainLoss(d,'skill'),0)
 assert.equal(slip.teams[1][0].dodge,false)
 assert.equal(slip.teams[1][0].faded,false)
 assert.equal(slip.teams[1][0].mark,'Smoke')
 assert.equal(slip.teams[1][0].burn,0)
 assert.equal(mainLoss(slip),round(u.attack*.6))
 assert.ok(triggers(cast(slip),'wraith').length)
 assert.equal(mainLoss(cast(slip).after),u.attack)
})

test('A mark reveals Wraith through Veil of Mists but Moon Mirage still dodges',()=>{
 const fresh=clash('wraith')
 assert.equal(cast(fresh,'skill').after.teams[0][0].dodge,true)
 const s=start(trio('wraith'),1)
 const marked=preview(s,choice('attack')).after
 const [wraith]=marked.teams[0]
 assert.equal(wraith.mark,'Fire')
 const mist=preview(marked,choice('skill'))
 assert.equal(mist.beats[0].after.teams[0][0].dodge,false)
 assert.equal(mist.beats[0].after.teams[0][0].mark,'Fire')
 assert.equal(mist.after.teams[0][0].mark,null)
 assert.ok(mist.after.teams[0][0].hp<wraith.hp)
 wraith.focus=3
 const moon=preview(marked,choice('ultimate'))
 assert.equal(moon.beats[0].after.teams[0][0].dodge,true)
 assert.equal(moon.beats[0].after.teams[1][0].haze,true)
 assert.equal(moon.after.teams[0][0].dodge,false)
 assert.equal(moon.after.teams[0][0].mark,'Fire')
 assert.equal(moon.after.teams[0][0].hp,wraith.hp)
 assert.equal(moon.beats[1].events.filter(e=>e.label==='Dodge').length,1)
})

test('All five reactions are reachable from real marks and respect defensive effects',()=>{
 const cases=[
   ['ember','brook','Steam Burst'],
   ['ashdrift','ember','Flashover'],
   ['brook','voltclaw','Shock'],
   ['ashdrift','nightveil','Blackout'],
   ['fern','brook','Bloom']
 ]
 assert.equal(combos.length,cases.length)
 for(const [a,b,name] of cases){
   const s=start([a,b,'umbra'])
   // Make sure the reaction targets a healthy survivor in the tutorial.
   const marked=preview(s,choice('mark',0,1)).after
   assert.equal(marked.teams[0][0].focus,3)
   assert.equal(marked.teams[1][1].mark,book[a].elements[0])
   assert.equal(cast(marked,'attack',1,1).after.teams[1][1].mark,book[a].elements[0])
   marked.teams[0][2].hp-=20
   const effect=cast(marked,'skill',1,1)
   assert.equal(effect.combo,name)
   assert.equal(effect.after.teams[1][1].mark,null)
   if(name==='Blackout')assert.ok(effect.after.teams[1][1].haze)
   if(name==='Bloom')assert.ok(effect.events.some(e=>e.delta===10&&e.label==='Bloom'))
   if(name==='Shock')assert.equal(effect.after.teams[1].filter(u=>u.hp<u.max).length,2)
   if(name==='Flashover')assert.equal(effect.after.teams[1].filter(u=>u.hp<u.max).length,3)
 }
 // A combo plus chain is one incoming hit for a reserve.
 const s=clash('voltclaw')
 s.teams[1][0].mark='Water'
 s.teams[1][1]=clash('wraith').teams[0][0]
 const shadow=s.teams[1][1]
 shadow.dodge=true
 shadow.hp=45
 const effect=cast(s,'skill')
 assert.equal(effect.combo,'Shock')
 assert.equal(effect.after.teams[1][1].hp,shadow.hp)
 assert.equal(effect.after.teams[1][1].dodge,false)
 assert.equal(effect.events.filter(e=>e.side===1&&e.index===1).length,1)
})

test('An announced attack is either resolved exactly or interrupted. HP changes reconcile every beat',()=>{
 for(const [arena] of arenas.entries())for(const id of ids){
   const s=start(trio(id),arena),plan=intent(s)
   const first=preview(s,choice('attack'))
   assert.equal(first.after.turn,1)
   for(const key of ['actor','target','move'])assert.equal(first.beats[1][key],plan[key])
   const doomed=s.teams[1][plan.actor]
   doomed.hp=1
   const denied=preview(s,choice('attack',0,plan.actor))
   assert.equal(denied.beats.length,1)
   assert.equal(denied.after.winner,null)
   assert.equal(denied.after.turn,1)
   assert.ok(intent(denied.after))
   let battle=start(trio(id),arena)
   while(battle.winner===null){
     assert.ok(battle.turn<30)
     const actor=battle.teams[0].findIndex(u=>u.hp)
     const target=battle.teams[1].findIndex(u=>u.hp)
     const move=battle.teams[0][actor].focus>=3?'ultimate':'mark'
     const {after,beats}=preview(battle,{actor,target,move})
     assert.equal(after.turn,battle.turn+1)
     for(const b of beats){
       const ledger=battle.teams.map(t=>t.map(u=>u.hp))
       assert.ok(ledger[b.side][b.actor]>0)
       assert.ok(ledger[1-b.side][b.target]>0)
       for(const e of b.events){
         const hp=ledger[e.side][e.index]+=e.delta
         assert.ok(Number.isInteger(e.delta)&&hp>=0&&hp<=battle.teams[e.side][e.index].max)
       }
       battle=b.after
       assert.deepEqual(ledger,battle.teams.map(t=>t.map(u=>u.hp)))
     }
     assert.deepEqual(battle,after)
   }
 }
})

test('Last-breath wins, simultaneous knockouts and the round limit end cleanly',()=>{
 const s=start()
 s.teams[1].forEach((u,i)=>u.hp=i===0?1:0)
 assert.equal(preview(s,choice('attack')).after.winner,0)
 s.teams[0].forEach((u,i)=>u.hp=i===0?1:0)
 Object.assign(s.teams[0][0],{ticks:1,burn:4})
 assert.equal(preview(s,choice('attack')).after.winner,2)
 const limit=start()
 limit.turn=29
 assert.equal(preview(limit,choice('attack')).after.winner,2)
})

test('Every species uses the move element against the whole target, once per direct hit',()=>{
 // Columns follow the defenders below. Repeated weaknesses never stack.
 // A defender with both a weakness and a resistance takes a neutral hit.
 const defenders=['ember','brook','fern','voltclaw','ashdrift','nightveil','cinderwing','duskfire','wraith','nightbolt','umbra']
 const advantage=1.45,resist=.76
 const matrix={
   Fire:    [-1,-1, 1, 0, 0, 0, -1,-1, 0, 0, 0],
   Water:   [ 1,-1, 0,-1, 0, 0,  1, 1, 0,-1,-1],
   Nature:  [-1, 0,-1, 1,-1, 0, -1,-1,-1, 1, 0],
   Electric:[ 0, 1,-1,-1, 0, 1,  0, 1, 1, 0, 0],
   Smoke:   [ 0, 0, 1, 0,-1,-1, -1,-1,-1,-1,-1],
   Dark:    [ 0, 0, 0,-1, 1,-1,  1,-1, 0,-1, 0]
 }
 for(const id of ids)for(const [column,foe] of defenders.entries()){
   const s=clash(id,foe)
   const actor=s.teams[0][0]
   actor.struck=true
   s.teams[1][0].hit=true
   for(const move of moves){
     const spell=profile(id).moves[move]
     const edge=move==='attack'?0:matrix[spell.element][column]
     const multiplier=edge>0?advantage:edge<0?resist:1
     const defence=foe==='fern' ? .82 : foe==='nightveil'&&(move==='skill'||move==='ultimate') ? .90 : 1
     const expected=round(actor.attack*spell.power*multiplier*defence)
     const hit=cast(s,move),label=id+' '+move+' vs '+foe
     assert.equal(s.teams[1][0].hp-hit.after.teams[1][0].hp,expected,label)
     const damage=hit.events.find(e=>e.side===1&&e.index===0&&e.delta<0)
     assert.equal(damage.factor,multiplier,label)
   }
 }
 // Cinderwing's Smoke skill and Fire ultimate use different affinities.
 const cinder=clash('cinderwing','brook')
 const power=cinder.teams[0][0].attack
 assert.equal(mainLoss(cinder,'skill'),round(power*1.08))
 assert.equal(mainLoss(cinder,'ultimate'),round(power*1.50*.76))
})

test('Reaction bonuses, chain damage and shields are resolved separately for each defender',()=>{
 const s=clash('voltclaw')
 s.teams[1]=start(['brook','fern','nightveil']).teams[0]
 const bolt=s.teams[0][0]
 bolt.struck=true
 const [primary,tank,shadow]=s.teams[1]
 primary.mark='Water'
 tank.mark='Fire'
 shadow.ward=30
 shadow.veil=50
 // Nightveil has the least HP of the two reserves. Shock and the normal
 // splash land as a single hit, which uses both shields exactly once.
 assert.ok(shadow.hp<tank.hp)
 const event=cast(s,'ultimate')
 const [hit,left,right]=event.after.teams[1]
 assert.equal(event.combo,'Shock')
 assert.equal(primary.hp-hit.hp,round(bolt.attack*1.58*1.2*1.45))
 assert.equal(tank.hp-left.hp,round(bolt.attack*.6*.76*.82))
 assert.equal(shadow.hp-right.hp,round((bolt.attack*.6+16)*1.45*.90*.70*.5))
 assert.equal(event.events.filter(e=>e.side===1&&e.index===2&&e.delta<0).length,1)
 assert.equal(hit.mark,null)
 assert.equal(left.mark,'Fire')
 assert.equal(right.ward,0)
 assert.equal(right.veil,0)

 const fire=clash('ember','fern')
 const hero=fire.teams[0][0],victim=fire.teams[1][0]
 victim.mark='Water'
 const steam=preview(fire,choice('skill'))
 assert.equal(steam.beats[0].combo,'Steam Burst')
 assert.equal(victim.hp-steam.beats[0].after.teams[1][0].hp,round(hero.attack*1.18*1.5*1.45*.82))
 assert.equal(steam.beats[0].after.teams[1][0].hp-steam.after.teams[1][0].hp,6)
 victim.mark='Smoke'
 const flash=cast(fire,'skill')
 assert.equal(flash.combo,'Flashover')
 assert.equal(fire.teams[1][1].hp-flash.after.teams[1][1].hp,round(8*.76))
 assert.equal(fire.teams[1][2].hp-flash.after.teams[1][2].hp,8)
})

test('Smoke Screen filters only secondary Haze by every element of a living target',()=>{
 for(const id of ['ashdrift','cinderwing','wraith','umbra']){
   const s=clash('ashdrift')
   s.teams[1]=start([id,'brook','fern']).teams[0]
   const targeted=cast(s,'ultimate')
   assert.equal(targeted.after.teams[1][0].haze,true,id+' takes a direct Haze')
   assert.ok(targeted.after.teams[1][0].hp<s.teams[1][0].hp)
   const area=cast(s,'ultimate',0,1)
   assert.deepEqual(area.after.teams[1].map(u=>u.haze),[false,true,true])
   assert.equal(area.after.teams[1][0].hp,s.teams[1][0].hp)
   assert.equal(area.after.teams[1][2].hp,s.teams[1][2].hp)
   assert.deepEqual(area.events.filter(e=>e.side===1&&e.label==='Haze').map(e=>e.index).sort(),[1,2])
   assert.deepEqual(area.events.filter(e=>e.side===1&&e.label==='Immune').map(e=>e.index),[0])
   s.teams[1][2].hp=0
   const dead=cast(s,'ultimate',0,1)
   assert.equal(dead.after.teams[1][2].haze,false)
 }
})

test('Flashover still hits a Smoke reserve without bypassing its secondary Haze immunity',()=>{
 const s=clash('ashdrift')
 s.teams[1]=start(['brook','cinderwing','fern']).teams[0]
 s.teams[1][0].mark='Fire'
 const spell=cast(s,'ultimate')
 assert.equal(spell.combo,'Flashover')
 assert.equal(s.teams[1][1].hp-spell.after.teams[1][1].hp,round(8*.76))
 assert.equal(s.teams[1][2].hp-spell.after.teams[1][2].hp,round(8*1.45*.82))
 assert.deepEqual(spell.after.teams[1].map(u=>u.haze),[true,false,true])
})

test('An enemy Smoke Screen uses the same damage and secondary status rules',()=>{
 const s=start(['wraith','brook','fern'])
 s.turn=1
 s.teams[1][1].focus=3
 const [ours,theirs]=preview(s,choice('attack')).beats
 assert.equal(theirs.move,'ultimate')
 assert.equal(theirs.target,2)
 const caster=s.teams[1][theirs.actor]
 assert.equal(caster.id,'ashdrift')
 assert.equal(ours.after.teams[0][2].hp-theirs.after.teams[0][2].hp,round(caster.attack*1.68*1.45*.82))
 assert.deepEqual(theirs.after.teams[0].map(u=>u.haze),[false,true,true])
})
