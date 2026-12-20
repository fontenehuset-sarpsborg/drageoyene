// The species book is authoritative. A hatch can only refer to a published
// species ID. Power, visual parts and rarity are never stored on individuals.
import {BALANCE} from './game.mjs'
import {traits,tiers} from './traits.mjs'
import {passiveText} from './identity.mjs'
export const rarities=Object.freeze([...tiers])

// New entries have their own combat identity. IDs already in the campaign
// retain their original names, roles, actions, passives and species tier.
const extra={
 voltclaw:['Voltclaw',0,'Assassin','Forked Spark','Live Current','The first hit deals 12% more damage.'],
 ashdrift:['Ashdrift',0,'Controller','Drifting Haze','Soft Landing','Reduce the first hit taken by 10%.'],
 cinderwing:['Cinderwing',1,'Bruiser','Coal Fan','Afterburn','A successful spell leaves a 4 HP burn for two turns.'],
 duskfire:['Duskfire',2,'Mage','Black Flame','Last Light','Spells deal 18% more damage against a burning target.'],
 nightveil:['Nightveil',0,'Controller','Ghostlight','Cold Shadow','Reduce incoming spell damage by 10%.'],
 wraith:['Wraith',3,'Controller','Veil of Mists','Fade Away','The first strike below half health deals 40% less damage.'],
 sunburst:['Sunburst',2,'Mage','Arc Flash','Solar Flare','A full focus bar boosts spell damage by 18%.'],
 tempest:['Tempest',2,'Controller','Charged Cloud','Static Fog','A marked rival deals 18% less damage.'],
 nightbolt:['Nightbolt',3,'Assassin','Silent Bolt','Night Hunt','Deal 24% more damage to a rival below half health.'],
 brine:['Brinespark',1,'Healer','Salt Surge','Conductivity','When a spell lands, restore 8 HP to the weakest ally.'],
 briar:['Briarthorn',2,'Tank','Thorn Ward','Backlash','Reflect 8 HP on the first direct hit each turn.'],
 umbra:['Umbracrown',4,'Mage','Total Eclipse','Crown of Dusk','Spells against marked foes deal 25% more damage and restore 12 HP.'],
 dew:['Dewdrop',0,'Healer','Dew Kiss','First Sip','The first heal on a wounded ally restores 5 extra HP.'],
 soot:['Sootpaw',0,'Bruiser','Cinder Swipe','Warm Pads','Striking a burning rival restores 4 HP.'],
 thimble:['Thimblethorn',1,'Tank','Burr Wall','Snag','The first rival to strike this dragon loses 6 HP.'],
 glass:['Glasswing',1,'Assassin','Prism Cut','Fine Edge','Strikes deal 15% more damage to rivals at full HP.'],
 nettle:['Nettlespark',1,'Bruiser','Stinging Lash','Static Barbs','After taking a spell hit, the next strike deals 9 extra damage.'],
 moth:['Sunmoth',2,'Mage','Lantern Dust','Sunspots','Spells against marked rivals restore 10 focus.'],
 bell:['Bellfrost',2,'Healer','Chime of Ice','Clear Note','Healing a marked ally also removes the mark.'],
 hook:['Galehook',2,'Assassin','Scythe Dive','Crosswind','The first strike after switching in deals 20% more damage.'],
 fox:['Foxfire',2,'Controller','Phantom Trail','Decoy','The first time a rival marks this dragon, that rival is also marked.'],
 amber:['Amberkeep',3,'Tank','Resin Guard','Hardening','Each hit taken reduces the next hit by 5%, up to 20%. Switching out resets the reduction.'],
 lace:['Moonlace',3,'Healer','Silver Thread','Moon Pool','Healing another dragon also restores 12 HP to Moonlace.'],
 rime:['Rimefang',3,'Bruiser','Hail Bite','Cold Snap','The first strike below half HP deals 24 extra damage.'],
 dawn:['Dawnchorus',4,'Healer','Morning Song','First Light','Once per battle, when an ally falls below half HP and survives, restore 25 HP to that ally.'],
 solstice:['Solstice',4,'Tank','Sunwheel','Longest Day','Once per battle, a hit that would knock out Solstice leaves it at 1 HP.']
}
// Each row is an authored discovery. The same elements can occur on many
// different species. Only the named parents on this page unlock this entry.
const rows=[
 ['ember','Fire',106,'','Banked heat','Attack','One of the two flame keepers in your first nest.'],
 ['brook','Water',103,'','River sense','HP','A spring healer in your first nest.'],
 ['fern','Nature',110,'','Thick hide','HP','A guardian from the first grove in your nest.'],
 ['voltclaw','Electric',108,'','Quick paws','Attack','The striped hunter in your first nest.'],
 ['ashdrift','Smoke',104,'ember brook','Soft wings','HP','Cool a flame with river water. Catch the smoke before it clears.'],
 ['cinderwing','Fire Smoke',133,'ember ember','Hot ash','Attack','Bring together two different Embertails. One flame smoulders inside the other.'],
 ['duskfire','Fire Dark',159,'ember cinderwing','Night sight','Attack','Return the smoky flame to a pure flame. The embers turn black.'],
 ['nightveil','Dark',111,'ashdrift duskfire','Silent flight','Attack','Let pure smoke smother the last light in a black flame.'],
 ['wraith','Smoke Dark',198,'ashdrift nightveil','Mist walker','HP','Give the drifting smoke a shadow of its own.'],
 ['sunburst','Fire Electric',163,'ember voltclaw','Superheated','Attack','Send a striped hunter’s spark through a living flame.'],
 ['tempest','Smoke Electric',155,'ashdrift voltclaw','Cloud runner','Attack','Charge a cloud of pure smoke with the striped hunter.'],
 ['nightbolt','Dark Electric',202,'nightveil voltclaw','Silent strike','Attack','Send a spark through the blue ghost flame of the night.'],
 ['brine','Water Electric',129,'brook voltclaw','Salt scales','HP','A river healer and a striped hunter cross paths in the surf.'],
 ['briar','Nature Dark',166,'fern nightveil','Barbed hide','HP','Grow thorns where the forest meets the blue ghost flame.'],
 ['umbra','Dark Smoke Electric',248,'wraith nightbolt','Eclipse bearer','Attack','Bind the ghost of the mist to the lightning that hunts after dusk.'],
 ['kite','Storm',131,'brook tempest','Tailwind','Attack','Rain falls when a river meets a charged cloud. Follow the wind.'],
 ['cinder','Fire Earth',139,'ember ashdrift','Copper scales','HP','Temper glowing ash in the heat of an Embertail.'],
 ['opal','Water Light',161,'brook brine','Pearl scales','HP','Let a river healer wash the salt from a charged pearl.'],
 ['thicket','Nature Earth',165,'fern sunroot','Rooted','HP','Return the sun-warmed roots to the first grove to grow a horned oak.'],
 ['aurora','Storm Light',207,'kite opal','Polar wind','Attack','Carry the light of a pearl into a thundercloud.'],
 ['star','Fire Light',246,'sunburst aurora','Starlight','Attack','Bring the sun’s electric flare to the northern lights.'],
 ['sunroot','Nature Fire',134,'ember fern','Sun fed','HP','Warm the forest guardian with a little living fire.'],
 ['skytide','Water Storm',194,'brook kite','Rain caller','HP','Lift river water on the wings of a storm.'],
 ['jade','Water Nature',242,'brook orchid','Jade scales','HP','Bathe the dusk orchid in the first river until its scales turn to jade.'],
 ['puff','Water Smoke',105,'brook ashdrift','Bubble breath','Attack','Send smoke back over the river until it becomes a fine mist.'],
 ['sprig','Nature Water',108,'brook fern','Spring step','Attack','Water the first grove to wake its smallest sprout.'],
 ['flint','Earth Fire',137,'ember cinder','Basalt hide','HP','Heat the copper guardian in a pure flame until the rocks split.'],
 ['ribbon','Storm Fire',132,'ember kite','Wind dancer','Attack','Let the storm catch a flame and pull it into a ribbon.'],
 ['coral','Water Light',158,'brook opal','Reef call','HP','A river healer can make a moon pearl ring like a bell.'],
 ['acorn','Nature Earth',164,'fern thicket','Oak plates','HP','Bring the horned oak back to its first grove for shelter.'],
 ['candle','Fire Nature',130,'cinder fern','Wax coat','HP','A copper spark and leaves can keep a tiny flame alive.'],
 ['squall','Storm Earth',168,'kite cinder','Gust rider','Attack','Let a storm catch the edge of a copper shell.'],
 ['glacier','Ice Light',199,'opal aurora','Glacial shell','HP','Chill a moon pearl under the northern lights.'],
 ['orchid','Nature Light',201,'thicket opal','Night bloom','HP','A horned tree flowers when a moon pearl opens.'],
 ['comet','Fire Earth Light',252,'star cinder','Meteor core','Attack','Wrap a burning star in copper and cast it across the sky.'],
 ['eclipse','Storm Dark Light',255,'aurora kite','Night sky','HP','Fold the northern lights back into their first storm.'],
 // Two trails meet at the last page. A common sprout and a lost ember
 // start the dawn line, while a new generation of ice leads to Rimefang.
 ['dew','Water Nature',103,'sprig puff','Morning mist','HP','Catch a bead of river mist on the smallest sprout.'],
 ['soot','Fire Smoke',110,'candle ashdrift','Coal paws','Attack','Blow a soft cloud of ash over a tiny candle flame.'],
 ['thimble','Nature Earth',135,'acorn sprig','Burr shell','HP','Tuck a sprout under the round shield of an acorn.'],
 ['glass','Ice Earth',138,'flint glacier','Obsidian edge','Attack','Strike a flint against a glacier to cut a wing of glass.'],
 ['nettle','Nature Electric',131,'briar voltclaw','Prickly vines','Attack','Send the striped hunter’s spark down a thorny briar.'],
 ['moth','Light Nature',157,'dew candle','Sun dust','Attack','A dewdrop catches a candle’s glow. Something stirs in the leaves.'],
 ['bell','Water Ice',160,'coral glass','Frozen chime','HP','Ring a coral bell with the edge of a glass wing.'],
 ['hook','Storm Fire',166,'ribbon squall','Hooked tail','Attack','Let a squall curl a bright ribbon into a hook.'],
 ['fox','Smoke Dark',162,'soot nightveil','False trail','HP','Follow sooty paw prints into the night veil. Three lights lead you astray.'],
 ['amber','Earth Nature Electric',204,'thimble nettle','Amber plates','HP','Seal a stinging nettle in the resin of a thimble-shaped burr.'],
 ['lace','Light Dark',196,'moth fox','Silk mantle','HP','Guide a sunlit moth towards the fox’s three ghost lights.'],
 ['rime','Ice Storm',206,'bell hook','Frost bite','Attack','Swing a frozen bell from the hook of a gale. Listen for the crack of hail.'],
 ['dawn','Nature Light',244,'lace amber','Song feathers','HP','Drape moonlit lace over an amber keep. The first note wakes the forest.'],
 ['solstice','Ice Light Storm',254,'dawn rime','Sun disc','HP','Let the dawn chorus reach the fangs of winter. The sun holds still above the ice.']
]
// Every listed unordered pair has one page.
export const ids=Object.freeze(rows.map(r=>r[0]))
export const book=Object.freeze(Object.fromEntries(rows.map(([id,affinity,power,pair,trait,traitStat,hint],index)=>{
 const original=BALANCE.dragons.find(d=>d.id===id)
 const [name,tier,role,skill,passive,effect]=original?
   [original.name,traits[id][0],original.role,original.skill,original.passive.name,passiveText(id)]:extra[id]
 const parents=Object.freeze(pair?pair.split(' '):[])
 const elements=Object.freeze(affinity.split(' '))
 // A fixed design budget, split by combat role. These figures are for
 // the book lab. No campaign balance or live save is modified here.
 const share={Tank:.69,Bruiser:.57,Controller:.53,Mage:.41,Healer:.54,Assassin:.35}[role]
 // The listed trait is a permanent part of the displayed stats. Four HP
 // cost the same as one attack point. Only species authors set the stat.
 const traitBonus=(tier+1)*(traitStat==='HP'?4:1)
 const hp=Math.round(2*power*share)+(traitStat==='HP'?traitBonus:0)
 const attack=Math.round(power*(1-share)/2)+(traitStat==='Attack'?traitBonus:0)
 return [id,Object.freeze({id,no:index+1,name,tier,rarity:rarities[tier],elements,role,skill,
   trait,traitStat,traitBonus,passive,effect,power,hp,attack,parents,hint})]
})))
