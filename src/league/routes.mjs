// A league route changes the opposing lineup and gives the player two
// optional objectives. The same resolver and stats apply to every crew.
// The caller controls win eligibility, chapter access and saved receipts.
export const goalText=Object.freeze({
 crit:'Land a critical hit',
 team:'Act with all 3 allies',
 sig:'Use a signature',
 ult:'Cast an ultimate',
 splash:'Damage 2+ foes at once',
 all:'Damage 3 foes at once',
 switch:'Switch casters twice',
 full:'Keep all 3 allies alive',
 shield:'Block 10 HP with shields',
 reflect:'Reflect damage',
 stun:'Stop a turn with Stun',
 poison:'Deal 2 Poison ticks',
 burn:'Deal 2 Burn ticks',
 break:'Shatter ice',
 burst:'Detonate a status',
 pierce:'Pierce a shield',
 heal:'Restore 24 HP',
 shock:'Trigger Shock',
 steam:'Trigger Steam Burst',
 flash:'Trigger Flashover',
 bloom:'Trigger Bloom',
 black:'Trigger Blackout',
 double:'Land 2 criticals',
 triple:'Land 3 criticals',
 duo:'Trigger 2 unique combos',
 big:'Deal 80 damage in 1 cast',
 swift:'Win in 14 turns or less',
 fast:'Win in 11 turns or less',
 noUlt:'Win without an ultimate',
 sigPack:'Use all 3 signatures',
 heroSig:'Use the featured signature',
 heroUlt:'Cast the featured ultimate'
})

export function earned(match,history,finalState){
 const beats=history.flatMap(h=>h.beats)
 const turns=beats.filter(b=>b.side===0)
 if(!turns.length)return [false,false]
 const events=beats.flatMap(b=>b.events)
 const applied=turns.flatMap(b=>b.events).filter(e=>e.side===1)
 const damage=b=>b.events.filter(e=>e.side===1&&e.delta<0&&e.factor!=null)
 const casts=move=>turns.filter(b=>b.move===move)
 const hero=move=>!!match.hero&&casts(move).some(b=>finalState.teams[0][b.actor].id===match.hero)
 const ticks=key=>events.filter(e=>e.side===1&&e.upkeep&&e.label===key&&e.delta<0).length
 const count=turns.filter(b=>b.critical).length
 const combos=new Set(turns.map(b=>b.combo).filter(n=>n&&n!=='Mark burst'))
 const checks={
   crit:count>=1,
   team:new Set(turns.map(b=>b.actor)).size===3,
   sig:casts('signature').length>0,
   ult:casts('ultimate').length>0,
   splash:turns.some(b=>damage(b).length>=2),
   all:turns.some(b=>damage(b).length===3),
   switch:turns.filter((b,i)=>i>0&&b.actor!==turns[i-1].actor).length>=2,
   full:finalState.teams[0].every(u=>u.hp>0),
   shield:events.reduce((n,e)=>n+(e.side===0&&e.saved?e.saved:0),0)>=10,
   reflect:events.some(e=>e.side===1&&e.label==='Reflect'&&e.delta<0),
   stun:turns.some(b=>b.interrupted==='Stun'),
   poison:ticks('Poison')>=2,
   burn:ticks('Burn')>=2,
   break:applied.some(e=>e.label==='Shatter'),
   burst:applied.some(e=>e.label==='Detonate'),
   pierce:applied.some(e=>e.label==='Pierce'),
   heal:events.reduce((n,e)=>n+(e.side===0&&e.delta>0?e.delta:0),0)>=24,
   shock:combos.has('Shock'),
   steam:combos.has('Steam Burst'),
   flash:combos.has('Flashover'),
   bloom:combos.has('Bloom'),
   black:combos.has('Blackout'),
   double:count>=2,
   triple:count>=3,
   duo:combos.size>=2,
   big:turns.some(b=>damage(b).reduce((total,e)=>total-e.delta,0)>=80),
   swift:finalState.winner===0&&finalState.turn<=14,
   fast:finalState.winner===0&&finalState.turn<=11,
   noUlt:finalState.winner===0&&!casts('ultimate').length,
   sigPack:new Set(casts('signature').map(b=>b.actor)).size===3,
   heroSig:hero('signature'),
   heroUlt:hero('ultimate')
 }
 return match.goals.map(id=>checks[id]===true)
}

function match(id,[name,arena,foes,goals,hint]){
 return {id,name,arena,foes:foes.split(' '),goals:goals.split(' '),hint}
}

// Encounter numbers are persistent save IDs. Append new chapters at the end.
function route(n,name,story,lineups){
 return {name,story,matches:lineups.map((row,i)=>match('c'+n+'m'+(i+1),row))}
}
function trial(hero,...row){
 return {...match('t-'+hero,row),hero}
}

export const chapters=[
 route(1,'First Light',
   'Mira spots a flare above the grove. Follow the couriers to the eastern cliffs.',[
     ['Sunlit Grove',0,'fern ashdrift cinderwing','crit team','Mark Ashdrift with Reedwing, then use Voltclaw’s Skill.'],
     ['Tide Scouts',0,'ember brook voltclaw','splash sig','Voltclaw’s Skill hits two rivals. Stun is a signature.'],
     ['Root Watch',0,'fern ember cinderwing','heal ult','Let Reedwing restore HP after the first hit.'],
     ['Spray Riders',0,'brook voltclaw ashdrift','shock team','Pair Water and Electric on one target.'],
     ['Torch Relay',0,'ember cinderwing voltclaw','switch full','Rotate attackers and keep Reedwing ready.'],
     ['Cliff Guard',1,'ashdrift fern wraith','steam ult','Combine a Water mark with Fire on Mossback.']
   ]),
 route(2,'The Bell Reef',
   'A bell rings below the waves. Its bronze shell hides the first piece of a chart.',[
     ['Reef Skippers',0,'brook nightveil voltclaw','team shield','Mossback’s Skill protects the entire team.'],
     ['Red Wake',0,'ember duskfire cinderwing','steam heal','Reedwing clears burns when casting a skill.'],
     ['Salt Sails',0,'cinderwing ashdrift nightveil','all sig','Hit the whole formation with Ember Slash.'],
     ['River Keepers',1,'fern duskfire brook','reflect full','Give Thorns to the ally under attack.'],
     ['Flash Shoal',0,'ember voltclaw nightbolt','stun ult','Use Voltclaw’s Stun on the next attacker.'],
     ['Bell Divers',1,'cinderwing brook duskfire','crit swift','Focus Reedwing before it can heal the team.']
   ]),
 route(3,'Smoke Signal',
   'Ash drifts against the wind. A trail of smoke leads up through the flooded kiln.',[
     ['Coal Runners',0,'ashdrift nightbolt fern','poison team','Venom keeps ticking after Ashdrift switches.'],
     ['Coal Crows',1,'duskfire ashdrift nightbolt','flash sig','Use a Smoke mark, then cast a Fire spell.'],
     ['Kiln Keepers',0,'voltclaw cinderwing wraith','burn splash','Cinderwing’s Slash leaves a burn on each hit.'],
     ['Pale Embers',1,'wraith brook nightveil','break full','Strike through Dodge before using Frostbite.'],
     ['Ash Patrol',1,'duskfire cinderwing nightveil','burst team','Follow Venom with Duskfire’s Detonate.'],
     ['Chimney Kings',1,'cinderwing ashdrift nightbolt','duo heal','Use Reedwing with both Embertail and Voltclaw.']
   ]),
 route(4,'The Quiet Wood',
   'The forest has gone silent. Three scouts carry a bell seed to the last green tree.',[
     ['Briar Scouts',0,'nightbolt ashdrift nightveil','bloom switch','Combine Water and Nature after the team takes damage.'],
     ['Moss Keepers',1,'cinderwing fern wraith','shield heal','Pair Mossback and Reedwing to keep the team healthy.'],
     ['Canopy Choir',1,'ember brook nightveil','black full','Try a Smoke mark followed by Dark magic.'],
     ['Leaf Runners',1,'ember voltclaw duskfire','reflect stun','Reflect a hit, then stop the next attacker.'],
     ['Willow Guard',1,'cinderwing fern brook','pierce crit','Let Mossback cast Ward. Nightveil’s Step tears it down.'],
     ['Silent Court',2,'cinderwing brook wraith','team ult','Mark Wraith before it can hide in mist.']
   ]),
 route(5,'Moonlit Falls',
   'The bell seed sprouts at dusk. Its leaves point to a tunnel behind the falls.',[
     ['Foam Riders',0,'ember wraith brook','stun all','Use Storm Cage before Embertail can burn an ally.'],
     ['Blue Lanterns',1,'brook wraith ashdrift','black sig','Ashdrift and Nightveil can cloud the enemy’s aim.'],
     ['Night Garden',1,'fern duskfire nightbolt','bloom reflect','Pair Water with Nature and save Thorns for a big hit.'],
     ['Star Watch',1,'nightveil ashdrift voltclaw','double full','Twice, mark with Reedwing and cast with Voltclaw.'],
     ['Mist Wing',2,'cinderwing ember nightbolt','fast heal','Break through the flames with Water.'],
     ['Moon Keepers',2,'voltclaw cinderwing nightbolt','big team','Charge an ultimate, then mark with a different dragon.']
   ]),
 route(6,'Black Sands',
   'Mira finds the missing compass needle in a nest of black glass. It points straight up.',[
     ['Glass Divers',1,'nightveil duskfire ashdrift','burst splash','Slash to burn the pack, then Detonate one target.'],
     ['Heat Haze',1,'voltclaw nightveil ember','flash shield','Cover a Smoke and Fire pair with Mossback’s Ward.'],
     ['Obsidian Wing',1,'fern nightbolt cinderwing','steam all','Reedwing and Cinderwing can trigger Steam Burst.'],
     ['Dune Sentries',1,'brook cinderwing nightbolt','burn fast','Focus the healer. Leave the reserves burning.'],
     ['Cinder Fleet',2,'nightbolt duskfire wraith','crit stun','Mark with Water before casting an Electric spell.'],
     ['Glass Titans',2,'cinderwing brook ember','duo full','Try two different combos with Reedwing in the middle.']
   ]),
 route(7,'The High Wire',
   'A chain of broken kites hangs between the islands. Carry a spark across each gap.',[
     ['Wire Walkers',1,'nightbolt wraith nightveil','shock swift','Aim Electric attacks at Nightveil and Wraith.'],
     ['Rain Chasers',1,'voltclaw ashdrift fern','double heal','Spend Water marks with a teammate’s spell.'],
     ['Storm Drums',1,'duskfire umbra wraith','all switch','Slash or Sky Breaker can hit all three at once.'],
     ['Beacon Birds',2,'fern ember wraith','break sig','Follow Wraith’s Frostbite with a direct hit.'],
     ['Sky Couriers',2,'cinderwing nightveil voltclaw','stun full','Stop Cinderwing’s next attack to prevent burns.'],
     ['Thunder Guard',2,'brook nightveil duskfire','duo big','Chain Shock and Steam Burst with a Water partner.']
   ]),
 route(8,'Crown Shadow',
   'An eclipse covers the islands. Follow the shadow to the crown’s lost observatory.',[
     ['Dusk Fleet',1,'cinderwing umbra ember','poison swift','Keep Venom running while a teammate attacks.'],
     ['Copper Stars',2,'ember umbra nightbolt','shock shield','Protect Voltclaw while it chains lightning.'],
     ['Mist Keepers',1,'nightveil wraith umbra','black team','Break Dodge with Strike. Follow with Smoke and Dark.'],
     ['Skyglass',2,'duskfire nightveil voltclaw','burn burst','Embertail lights the target for Duskfire.'],
     ['Orchard Guard',2,'fern brook nightbolt','bloom stun','Mossback and Reedwing restore the team with Bloom.'],
     ['Crown Watch',2,'umbra cinderwing duskfire','double swift','Pair Ashdrift with a Fire or Dark caster.']
   ]),
 route(9,'The North Wind',
   'An old lens reveals a second sun in the ice. Reach it before the storm turns.',[
     ['North Sails',1,'duskfire nightveil ember','flash full','Trigger Flashover while all rivals are alive.'],
     ['Cloud Trappers',2,'wraith voltclaw brook','break crit','Mark with Dark, use Frostbite, then shatter the ice.'],
     ['Ice Cutters',1,'nightbolt umbra brook','all double','Voltclaw and Reedwing can repeat Shock.'],
     ['Gale Sisters',2,'ember wraith duskfire','steam reflect','Guard the weakest ally with Thorns.'],
     ['Frost Guard',2,'ashdrift umbra voltclaw','poison big','Venom weakens your target before a charged attack.'],
     ['Sun Chasers',2,'umbra fern voltclaw','ult fast','A Water mark can boost a Fire ultimate against Mossback.']
   ]),
 route(10,'The Sun Vault',
   'The second sun is a vault door. Its three seals respond to the cries of dragons.',[
     ['Door Wardens',1,'ember ashdrift wraith','black break','Pair Nightveil with Wraith for mist and ice.'],
     ['Rune Makers',2,'nightveil umbra duskfire','pierce team','Cast Shadow Step on a rival with Veil.'],
     ['Gold Hunters',1,'cinderwing voltclaw brook','shock noUlt','Use regular skills and signatures to trigger Shock.'],
     ['Veil Patrol',2,'ashdrift nightveil wraith','burn heal','Spread burns and keep a healer in reserve.'],
     ['Lock Keepers',2,'nightbolt brook voltclaw','sigPack full','Use each dragon’s fourth spell and protect your lead.'],
     ['Solar Court',2,'umbra fern ember','duo fast','Try Reedwing, Embertail and Voltclaw for two combos.']
   ]),
 route(11,'Homeward Tide',
   'A new star breaks free. Guide it past the last reefs and back to Tidehaven.',[
     ['Shadow Flight',2,'ember umbra wraith','break shield','Shatter a frozen rival while Ward protects your allies.'],
     ['Bay Patrol',1,'brook nightbolt ashdrift','poison burst','Let Venom tick twice before using Detonate.'],
     ['Heat Seekers',2,'cinderwing duskfire voltclaw','steam sigPack','Bring Water and Fire. Cast all three fourth spells.'],
     ['Last Lanterns',2,'cinderwing ember nightveil','black all','Try Smoke and Dark alongside a wide attack.'],
     ['Whisper Fleet',2,'umbra wraith brook','shock ult','Mark with Water. Use Sky Breaker on a Dark rival.'],
     ['Harbor Guard',2,'umbra fern nightveil','triple team','Alternate marks and spells between compatible dragons.']
   ]),
 route(12,'The Dawn Race',
   'The new star hangs over Tidehaven. Bring the fleet home to light a path for every island.',[
     ['Dawn Patrol',1,'umbra cinderwing ashdrift','flash fast','Pair a Fire mark with Smoke while all three rivals stand.'],
     ['First Chorus',2,'brook nightbolt wraith','duo shield','Reedwing can combine with both Mossback and Voltclaw.'],
     ['Solar Wings',2,'umbra ember ashdrift','big noUlt','Start with a Water mark on Umbracrown. Chain Forked Spark.'],
     ['Crest Bearers',2,'nightveil fern duskfire','pierce steam','Nightveil can strip Ward before a Steam Burst.'],
     ['Wind Riders',2,'umbra duskfire fern','triple heal','Build three criticals around Reedwing’s Water marks.'],
     ['Eclipse Crown',2,'umbra wraith nightbolt','duo triple','Mark with Reedwing. Alternate Nature and Electric spells.']
   ])
]

export const trials=[
 trial('ember','Emberheart',1,'brook nightveil ashdrift','burn heroUlt','Keep Embertail in the lead and charge Phoenix Flare.'),
 trial('brook','Spring Tide',1,'ashdrift fern ember','heal heroSig','Wait for damage before using Healing Rain.'),
 trial('fern','Deep Roots',0,'fern duskfire voltclaw','reflect heroUlt','Protect the ally facing the next hit with Thorn Armor.'),
 trial('voltclaw','Storm Runner',1,'ember umbra voltclaw','stun shock','Mark with Water and stop the next attacker.'),
 trial('ashdrift','Venom Mist',1,'nightveil cinderwing umbra','poison heroUlt','Leave Venom on a rival while charging Smoke Screen.'),
 trial('cinderwing','Wildfire',0,'ashdrift cinderwing wraith','all flash','Hit all three with Slash. Trigger Flashover on a Smoke mark.'),
 trial('duskfire','Black Forge',1,'wraith nightveil fern','burst heroUlt','Burn or poison a target before using Detonate.'),
 trial('nightveil','Veil Breaker',1,'nightveil brook fern','pierce heroUlt','Use Shadow Step after the enemy casts Veil.'),
 trial('wraith','Ice Mirror',1,'voltclaw nightbolt duskfire','break heroUlt','Freeze a rival and shatter the ice before Moon Mirage.'),
 trial('nightbolt','Storm Hunter',1,'duskfire cinderwing fern','heroSig heroUlt','Save Storm Reap for a knockout and hunt the next rival.'),
 trial('umbra','Eclipse Lord',2,'umbra brook fern','all heroUlt','Use Soul Tide early. Build focus for Total Eclipse.')
]
