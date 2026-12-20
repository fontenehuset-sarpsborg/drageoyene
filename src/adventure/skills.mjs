import {ids,book} from '../../docs/species.mjs'
import * as arena from '../../docs/lab/arena/rules.mjs'

// Action descriptors double as the player-facing spellbook and the resolver's
// instructions. Extra hits share one impact and the same defensive pipeline.
const wave=scale=>({spread:{mode:'all',scale}})
const chain=scale=>({spread:{mode:'weakest',scale}})
const shield=(ward,thorns=0)=>({ally:true,ward,thorns})
const rain=(heal,splashHeal,veil=0)=>({ally:true,heal,splashHeal,veil,cleanse:true})
const fire=ignite=>({ignite})
const ice={freeze:true},mist={haze:true},pierce={pierce:true},shock={interrupt:true}
const drain=leech=>({leech})
const poison=poison=>({poison})
const guard=teamWard=>({teamWard})
const mend=mending=>({mending})
const merge=(...rules)=>Object.assign({},...rules)
// [Skill power, effect, signature name / power / effect, ultimate name / power / effect]
const skills={
 sunburst:[1.12,fire(6),'Corona',.82,chain(.67),'Solar Storm',1.55,merge(wave(.44),fire(5))],
 tempest:[1.06,mist,'Static Lock',.60,shock,'Thunderhead',1.58,merge(wave(.35),mist)],
 brine:[1.08,chain(.38),'Salt Wash',0,rain(31,7,35),'Living Current',1.62,merge(chain(.50),mend(9))],
 briar:[1.12,guard(24),'Briar Wall',0,shield(47,31),'Hedge Maze',1.67,merge(guard(42),poison(7))],
 kite:[1.13,chain(.37),'Slip Cut',1.21,pierce,'Sky Lance',2.03,chain(.36)],
 cinder:[1.17,guard(27),'Molten Plate',0,shield(72,16),'Caldera',1.63,merge(wave(.49),guard(32))],
 opal:[1.04,drain(12),'Prism',.90,ice,'Pearl Tide',1.51,merge(wave(.39),drain(5))],
 thicket:[1.11,guard(20),'Root Snare',.70,shock,'Timberfall',1.90,merge(pierce,guard(26))],
 aurora:[.96,chain(.44),'Polar Arc',.91,ice,'Curtain of Light',1.43,wave(.49)],
 star:[1.02,fire(6),'Nova',.91,{detonate:13},'First Sun',1.60,merge(wave(.41),fire(4))],
 sunroot:[1.13,fire(4),'Seed Song',0,rain(20,4,50),'Orchard Blaze',1.63,merge(mend(9),fire(6))],
 skytide:[1.11,mist,'Riptide',.94,ice,'Cloud Ocean',1.60,merge(wave(.32),{teamVeil:55})],
 jade:[1.19,drain(10),'Emerald Spray',.91,poison(7),'Floodplain',1.71,merge(chain(.67),drain(12))],
 puff:[1.00,wave(.28),'Bubble Trap',.73,shock,'Mist Bank',1.59,merge(mist,{teamVeil:50})],
 sprig:[1.14,poison(5),'Leaf Dash',1.08,{harvest:true},'Thorn Volley',1.63,wave(.41)],
 flint:[1.26,pierce,'Spark Stone',.92,fire(8),'Fault Rupture',1.78,merge(wave(.37),pierce)],
 ribbon:[1.15,fire(5),'Fire Twist',.84,chain(.66),'Cyclone',1.65,merge(chain(.62),fire(6))],
 coral:[1.05,mend(5),'Reef Hymn',0,rain(25,9,40),'Resonance',1.49,merge(mend(8),{teamVeil:32})],
 acorn:[1.16,guard(27),'Bark Guard',0,shield(78,12),'Great Oak',1.76,merge(guard(50),drain(16))],
 candle:[1.03,fire(6),'Flame Dance',.93,{kindle:20},'Bonfire',1.55,merge(wave(.42),fire(4))],
 squall:[1.08,mist,'Dust Devil',.65,shock,'Gale Wall',1.62,merge(wave(.36),guard(25))],
 glacier:[1.10,ice,'Ice Wall',0,shield(60,20),'Frozen Lake',1.70,merge(ice,guard(40))],
 orchid:[1.10,mend(5),'Lotus Pool',0,rain(30,8,35),'Petal Storm',1.53,merge(wave(.37),mend(9))],
 comet:[1.17,pierce,'Meteor Tail',.92,fire(7),'Impact Crater',1.86,merge(chain(.47),{harvest:true})],
 eclipse:[1.13,{teamVeil:42},'Dark Sky',.80,mist,'Moonfall',1.64,merge(wave(.37),pierce)],
 dew:[1.07,mend(6),'Morning Rain',0,rain(37,6,32),'Fresh Spring',1.61,merge(mend(16),{cleanse:true})],
 soot:[1.11,fire(6),'Coal Rush',.95,{kindle:19},'Ash Heap',1.64,merge(wave(.40),fire(5))],
 thimble:[1.15,guard(28),'Burr Coat',0,shield(51,27),'Hollow Tree',1.75,merge(mist,guard(40))],
 glass:[1.17,pierce,'Cut Crystal',.96,ice,'Mirror Shards',1.69,merge(pierce,chain(.52))],
 nettle:[1.06,poison(6),'Live Thorn',.64,shock,'Briar Bolt',1.62,merge(chain(.52),poison(8))],
 moth:[1.10,mist,'Moon Dust',.85,poison(8),'Daybreak',1.57,merge(wave(.42),{teamVeil:35})],
 bell:[1.04,mend(7),'Frost Song',0,rain(34,9,24),'Glacier Chime',1.57,merge(ice,mend(13))],
 hook:[1.16,{harvest:true},'Sky Hook',.61,shock,'Blazing Talon',1.77,merge(pierce,fire(8))],
 fox:[1.06,mist,'False Flame',.84,{evade:true},'Three Lanterns',1.55,merge(wave(.32),fire(5))],
 amber:[1.20,guard(28),'Resin Coat',0,shield(70,19),'Golden Citadel',1.74,merge(guard(43),chain(.41))],
 lace:[1.12,mend(6),'Lunar Web',0,rain(31,5,51),'Night Blossom',1.58,merge(mend(14),{teamVeil:40})],
 rime:[1.08,ice,'Frost Fang',1.08,pierce,'Hailstorm',1.69,merge(ice,wave(.33))],
 dawn:[1.05,mend(6),'Sun Hymn',0,rain(29,8,41),'First Chorus',1.58,merge(mend(12),guard(23))],
 solstice:[1.14,guard(25),'Ice Halo',0,shield(62,24),'Midnight Sun',1.70,merge(guard(38),wave(.36))]
}

function describe(r){
 const parts=[],hints=[]
 const note=(hint,detail=hint)=>{hints.push(hint);parts.push(detail)}
 if(r.spread){
   const all=r.spread.mode==='all',amount=Math.round(100*r.spread.scale)+'%'
   note((all?'Splash ':'Chain ')+amount,'Hit '+(all?'both other foes':'the weakest other foe')+' for '+amount+' ATK')
 }
 if(r.ignite)note('Burn '+r.ignite+' × 2','Burn each target for '+r.ignite+' HP twice')
 if(r.poison)note('Poison '+r.poison+' × 3','Poison for '+r.poison+' HP three times')
 if(r.freeze)note('Freeze +40%','Freeze for +40% on the next hit')
 if(r.haze)note('Halve the next attack')
 if(r.interrupt)note('Stun caster or drain 1 focus','Stun the announced caster or drain 1 focus')
 if(r.evade)note('Dodge the next hit')
 if(r.pierce)note('Pierce','Break Ward, Veil and Thorns')
 if(r.harvest)note('KO +1 team focus','On knockout, give the team 1 focus')
 if(r.kindle)note('Burning foes +'+r.kindle,'Add '+r.kindle+' base damage against burning foes')
 if(r.detonate)note('Burst Burn or Poison +'+r.detonate,'Consume Burn and Poison for their remaining damage +'+r.detonate)
 if(r.ward)note('Ward '+r.ward+'% · Reflect '+r.thorns,'Ward one ally for '+r.ward+'% and reflect '+r.thorns+' HP')
 if(r.teamWard)note('Team Ward '+r.teamWard+'%','Block '+r.teamWard+'% of the next hit on each ally')
 if(r.teamVeil)note('Team Veil '+r.teamVeil+'%','Block '+r.teamVeil+'% of the next spell on each ally')
 if(r.leech)note('Drain '+r.leech,'Drain up to '+r.leech+' HP per hit')
 if(r.heal)note('Heal '+r.heal+' · Veil '+r.veil+'%','Heal '+r.heal+' HP and give '+r.veil+'% Veil. Others heal '+r.splashHeal)
 if(r.mending)note('Team heal '+r.mending,'Heal all allies for '+r.mending+' HP')
 if(r.cleanse)note('Cleanse','Cleanse the team')
 return {hint:hints.join(' · '),desc:parts.join('. ')+'.'}
}
const spell=(name,power,cost,element,rule)=>Object.freeze({name,power,cost,element,...rule,...describe(rule)})
function build(id){
 const d=book[id]
 const info={passive:d.passive,effect:id==='moth'?'Spells against marked rivals restore 1 focus.':
   id==='eclipse'?'Cut incoming hits by 45% every third turn.':d.effect}
 if(arena.ids.includes(id)){
   const original=arena.profile(id)
   return Object.freeze({...original,moves:Object.freeze({...original.moves}),...info})
 }
 const [p,r,label,q,s,final,z,t]=skills[id]
 const [main,secondary=main]=d.elements
 const base=arena.profile('ember').moves
 const moves={
   attack:Object.freeze({...base.attack,element:main}),
   mark:Object.freeze({...base.mark,element:main}),
   skill:spell(d.skill,p,1,main,r),
   signature:spell(label,q,1,secondary,{...s,cooldown:2,badge:label}),
   ultimate:spell(final,z,3,d.elements.at(-1),t)
 }
 const hpBonus=d.traitStat==='HP'?d.traitBonus:0,atkBonus=d.traitStat==='Attack'?d.traitBonus:0
 const ratio=108/d.power
 const hp=67+Math.round(.57*(d.hp-hpBonus)*ratio)+hpBonus
 const attack=16+Math.round(.50*(d.attack-atkBonus)*ratio)+atkBonus
 return Object.freeze({hp,attack,moves:Object.freeze(moves),...info})
}
const profiles=new Map(ids.map(id=>[id,build(id)]))
export function profile(id){
 if(!profiles.has(id))throw new RangeError('Unknown adventure species')
 return profiles.get(id)
}
