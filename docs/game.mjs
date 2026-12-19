import {IDENTITY,identity,speciesStats,rivalStats,traitFactor,aidTeam} from './identity.mjs'
import {WEEK_BALANCE} from './keeper-week.mjs'
import {evaluateLesson,startLesson} from './lessons.mjs'
import {traits} from './traits.mjs'
// Balance settings. All progression is earned in play.
const plots=[['Nest',0,0],['Ember Den',30,0],['Tide Hall',35,1],['Root Grove',40,2],['Storm Spire',50,3],['Forge',60,4],['Watchtower',75,5]]
export const BALANCE = {
  identity:IDENTITY,
  // The ranked Daily replay uses these fixed values on the server.
  dailyTeam:{ember:[106,22],brook:[112,20],fern:[126,18]},
  collection:{
    pageSize:8,
    // Permanent sets. Membership is by species, never rolled rarity or color.
    families:[
      {id:'first',name:'First Flight',members:['ember','brook','fern','kite'],coins:30,food:12},
      {id:'roots',name:'Sunlit Roots',members:['ember','fern','sunroot'],coins:30,food:14},
      {id:'shallows',name:'Reed Pool',members:['brook','puff','sprig'],coins:40,food:16},
      {id:'forge',name:'Ember Forge',members:['cinder','flint','candle'],coins:55,food:20},
      {id:'gale',name:'Wind Riders',members:['kite','ribbon','squall','skytide'],coins:65,food:24},
      {id:'reef',name:'Crystal Reef',members:['opal','coral','jade'],coins:75,food:28},
      {id:'bloom',name:'Old Canopy',members:['thicket','acorn','orchid'],coins:75,food:28},
      {id:'polar',name:'Polar Night',members:['aurora','glacier','eclipse'],coins:90,food:32},
      {id:'stars',name:'Star Seekers',members:['star','comet','jade','eclipse'],coins:120,food:40}
    ]
  },
  journey:{
    week:WEEK_BALANCE,
    levelXP:100,
    ranks:['Deckhand','Scout','Wayfinder','Cloud Rider','Navigator','Pathfinder','Sky Captain','Star Seeker','Windcaller','Windfarer'],
    // Stable ID, title, instruction, metric, goal, destination, XP, coins, food.
    chapters:[
      {title:'First Light',intro:'I’m Mira. My compass went dark in the storm. Let’s feed your crew and look for its first spark on Reed Beach.',tasks:[
        ['beach','A spark in the sand','Win at Reed Beach.','wins',1,'map',40,20,0],
        ['meal','A hungry friend','Feed any dragon one meal.','meals',1,'care',30,0,8],
        ['farm','Roots in Tidehaven','Build a Farm on your island.','farms',1,'buildings',30,15,0]
      ]},
      {title:'Ember Trail',intro:'That spark points inland. A warm den will keep our little ones safe while we search Ember Cave.',tasks:[
        ['grow','Growing wings','Raise a dragon to level 2.','level',2,'care',30,0,12],
        ['den','A roof for the crew','Build any elemental habitat.','dens',1,'buildings',30,25,0],
        ['cave','Follow the embers','Clear the first three expeditions.','wins',3,'map',40,30,0]
      ]},
      {title:'The Reef Bell',intro:'Hear that bell under the waves? Jadestream guards the second spark. Train at the Academy before taking on Mist Reef.',tasks:[
        ['school','School on the shore','Build the Dragon Academy.','school',1,'buildings',30,20,0],
        ['practice','A lesson in courage','Complete one Academy lesson.','lessons',1,'academy',40,0,16],
        ['reef','Ring the bell','Defeat Jadestream at Mist Reef.','wins',4,'map',50,40,0]
      ]},
      {title:'Through the Canopy',intro:'The compass points to a green flame. Claim Cinder Ridge and follow the old roots to Starflare’s temple.',tasks:[
        ['ridge','A wider horizon','Unlock Cinder Ridge.','ridge',1,'islands',40,35,0],
        ['upgrade','Room to grow','Upgrade a building to level 2.','buildingLevel',2,'upgrade',40,0,18],
        ['temple','The hidden flame','Defeat Starflare at Root Temple.','wins',8,'map',50,45,0]
      ]},
      {title:'Northern Lights',intro:'We’ve found a trail of stars above the trees. We need a strong flier to cross the clouds at Aurora Peak.',tasks:[
        ['adult','A seasoned flier','Raise a dragon to level 12.','level',12,'care',40,0,24],
        ['stars','Read the sky','Earn 18 campaign stars.','stars',18,'stars',50,40,0],
        ['peak','Into Northsail','Reach and clear Aurora Peak.','wins',9,'map',50,50,0]
      ]},
      {title:'The Last Beacon',intro:'One spark left. We’ll need every lesson and the light from a hidden vault to guide Eclipsewing home.',tasks:[
        ['scholar','All three arts','Clear all three Academy lessons.','lessons',3,'academy',50,0,30],
        ['vault','Beyond the chart','Win any hidden trial.','trials',1,'trial',60,50,0],
        ['beacon','Light the beacon','Win the Sky Guardian expedition.','wins',12,'map',70,60,0]
      ]}
    ],
    ending:'The compass shines again. Every dragon can follow its light home. Keep the helm, Keeper. The next chart is yours to draw.',
    side:[
      ['pair','Two of a kind','Start a pair in the Nest.','pairs',1,'nest',30,15,0],
      ['hatch','A little miracle','Hatch your first dragon.','hatched',1,'nest',40,0,20],
      ['wild','Wild at heart','Hatch a Wild dragon.','wild',1,'wild',40,25,0],
      ['friend','My favorite','Star a friend in the Sanctuary.','favorite',1,'sanctuary',20,0,8],
      ['decor','Make it yours','Place a decoration.','decor',1,'decor',20,10,0],
      ['twelve','A colorful crew','Discover 12 distinct species.','species',12,'book',50,35,0],
      ['bay','The other shore','Unlock Petal Bay.','bay',1,'islands',50,45,0],
      ['flock','Full flight','Raise three dragons to level 3.','flock',3,'care',50,0,25],
      ['alltrials','Secrets of the isles','Win all three hidden trials.','trials',3,'trial',60,60,0]
    ],
    // Cosmetic crests use the Windfarers emblem atlas. Each has a distinct enamel color.
    honors:[
      ['pilot','Reef Pilot','Win your first expedition.','wins',1,14,'#127e9b'],
      ['bloom','Dawn Bloom','Reach Keeper level 2.','rank',2,10,'#bb4562'],
      ['keeper','Nest Keeper','Hatch a dragon.','hatched',1,7,'#9254bc'],
      ['sage','Academy Sage','Master all three lessons.','lessons',3,12,'#266cba'],
      ['pioneer','Isle Pioneer','Reach Keeper level 5.','rank',5,0,'#149775'],
      ['aurora','Aurora Rider','Reach Keeper level 7.','rank',7,2,'#ae5b2f'],
      ['voyager','Sky Warden','Defeat Eclipsewing.','wins',12,8,'#813390'],
      ['crown','Star Crown','Earn all 36 campaign stars.','stars',36,11,'#c98213'],
      ['legend','Windfarer','Reach Keeper level 10.','rank',10,4,'#c43b28'],
      ['elder','Dragon Elder','Raise a dragon to level 20.','level',20,9,'#008879'],
      ['master','Eclipse Master','Complete all 12 Master expeditions.','master',12,3,'#534dba'],
      ['zenith','Zenith','Earn all 36 Master stars.','masterStars',36,13,'#a95027']
    ]
  },
  genetics:{
    // Unordered parent tiers indexed from 0 (Common) through 4 (Legendary).
    // All rows are percentages, low to high offspring tier.
    odds:{
      '00':[80,16,3,.9,.1], '01':[58,30,9,2.5,.5], '02':[30,40,25,4,1],
      '03':[20,35,30,12,3], '04':[10,25,35,22,8],
      '11':[28,50,17,4,1], '12':[14,40,35,9,2], '13':[7,27,41,20,5],
      '14':[3,17,37,33,10], '22':[0,15,60,22,3], '23':[0,9,41,42,8],
      '24':[0,4,31,50,15], '33':[0,0,20,65,15], '34':[0,0,12,53,35],
      '44':[0,0,5,35,60]
    },
    mutations:{'Alternate color':15,'Rare markings':8,'Special horns':5,
      'Unique wings':3,'Elemental aura':2,'Albino':.5,'Prismatic':.1},
    inheritancePoints:25, legendaryPoints:1, guaranteeAt:20, rewardStars:36,
    hpBonus:[0,2,4,6,8], atkBonus:[0,0,1,1,2], nicknameLimit:20
  },
  care:{
    beds:[1,2,3], secondHabitatWins:4, farmWins:[0,4,8],
    startFood:16, meals:4,
    // Four identical servings buy one level. Index zero is 1 → 2.
    serving:[4,6,8,10,12,14,16,18,21,24,27,30,34,38,42,46,50,54,60],
    yieldPercent:[100,125,150],
    crops:[
      {name:'Rubyberries',level:1,minutes:3,coins:0,food:8},
      {name:'Sungrain',level:2,minutes:10,coins:6,food:24},
      {name:'Moonplums',level:3,minutes:30,coins:15,food:48}
    ]
  },
  land:{
    regions:[['Tidehaven',0,0,470,512],['Cinder Ridge',100,4,1250,276],['Petal Bay',180,8,1190,714]],
    millBonus:8,
    // Name, coin price, required wins, width, height, category, sprite index.
    goods:[
      ...plots.map((p,i)=>[...p,i===6?2:3,i===6?2:3,'Buildings',i]),
      ['Market',25,0,3,2,'Buildings',9],['Windmill',55,2,3,3,'Buildings',16],
      ['Dragon Fountain',30,1,2,2,'Decor',10],['Blossom Tree',15,0,2,2,'Decor',12],
      ['Amethyst',20,2,2,2,'Decor',13],['Lantern',6,0,1,1,'Decor',14],
      ['Garden Fence',8,0,2,1,'Decor',15],['Sun Guardian',120,8,3,3,'Decor',17],
      ['Ancient Arch',45,3,3,2,'Decor',11],
      ['Brush',10,0,2,2,'Obstacle',7],['Boulders',25,0,2,2,'Obstacle',8],['Ruins',50,0,2,2,'Obstacle',11],
      ['Farm',25,0,3,3,'Buildings',18],['Dragon Academy',60,1,3,3,'Buildings',21]
    ]
  },
  academy:{
    building:20,power:1,vitality:6,recovery:2,
    // Elemental alternatives share the corresponding species slot's focus cost.
    alternatives:{
      Fire:{
        technique:{name:'Smoke Screen',scale:1.02,weaken:.38,counters:1},
        skill:{name:'Phoenix Feather',scale:1.52,heal:19,expose:.18},
        ultimate:{name:'Forge Heart',scale:2.05,heal:26,weaken:.42,counters:2}
      },
      Water:{
        technique:{name:'Brine Fang',scale:1.20,expose:.12},
        skill:{name:'Riptide Spear',scale:1.83,expose:.27},
        ultimate:{name:'Tidal Lance',scale:2.49,expose:.32,refund:1}
      },
      Nature:{
        technique:{name:'Nectar Sip',scale:1.03,heal:12},
        skill:{name:'Snaring Vines',scale:1.48,freeze:true},
        ultimate:{name:'Briar Storm',scale:2.36,burn:8,ticks:2,expose:.24}
      },
      Storm:{
        technique:{name:'Rain Charm',scale:1.04,heal:10},
        skill:{name:'Chain Spark',scale:1.56,burn:6,ticks:2,refund:1},
        ultimate:{name:'Thunder Ward',scale:2.00,freeze:true,heal:19}
      }
    },
    student:{hp:100,atk:20},
    lessons:[
      {name:'Element Relay',objective:'Mark a rival, then trigger a combo with Tag Strike.',target:4,minTurns:4,hp:220,atk:10,focus:0},
      {name:'Break the Cage',objective:'Stop Briar Cage with your signature.',target:2,minTurns:2,hp:360,atk:14,focus:1},
      {name:'Final Blow',objective:'Knock out the rival with a direct ultimate.',target:5,minTurns:4,hp:80,atk:24,focus:0}
    ]
  },
  phaseMs:30*60*1000,
  removal:{Kratt:10,Stein:25},
  plots,buildStep:35,buildMax:3,hpBuff:6,atkBuff:2,shotMs:350, specialMs:590, powerInterval:3, powerScale:1.3, perfectFocus:2,duelHp:100,duelAtk:24,duelLimit:60,duelPoll:2200,
  growth:[1,5,12], evolutionMs:3000, maxLevel:20,
  progression:{
    version:3,legacy:[1,5,8,12,15],
    // The first victory includes the replay amount. Later battles feed
    // late hatchlings without imposing a minimum level or a timer.
    firstFood: [8,12,20,36,42,52,66,86,88,100,116,156],
    replayFood:[12,14,16,20,22,24,26,30,32,36,40,48],
    suggested: [1,1,2,3,3,4,5,6,6,7,8,9],
    masterFirstCoins:120,masterReplayCoins:60,masterStarCoins:30,
    goals:{
      tag:'Use Tag Strike twice',guard:'Land a Perfect Guard',
      signature:'Cast two signatures',technique:'Use a technique',
      relay:'Switch the lead twice',ultimate:'Cast an ultimate',
      break:'Interrupt the guardian',survive:'Keep all three alive'
    }
  },
  mastery:{
    ranks:3,pointLevels:[2,7,12,15,20],
    fang:{title:'Sunfang',atk:2,threshold:.50,hunt:1.15,koFocus:1},
    scale:{title:'Tideguard',hp:12,bonusHeal:6,surviveHp:1},
    wing:{title:'Stormwing',startFocus:1,entryScale:.75,share:1}
  },
  advantageous: 1.45, disadvantaged: .76, guardReduction: .42, guardHeal: 8,
  precision:{sweepMs:1500,good:1.10,perfect:1.22,goodRadius:.17,perfectRadius:.075,
    centers:[.58,.71,.48,.63],feedbackMs:510},
  // Burn ticks on the next exchanges with this rival. Weakness counts counters.
  // Expose boosts the next hit only, including the opener of a tag.
  signatures:{
    ember:   {kind:'Burning',burn:7,ticks:2},
    brook:   {kind:'Frozen',freeze:true},
    fern:    {kind:'Mend',heal:20},
    kite:    {kind:'Exposed',expose:.45},
    cinder:  {kind:'Burning',burn:5,ticks:2,heal:7},
    opal:    {kind:'Weakened',weaken:.30,counters:2,heal:6},
    thicket: {kind:'Weakened',weaken:.50,counters:2},
    aurora:  {kind:'Exposed',expose:.25,refund:1},
    star:    {kind:'Burning',burn:6,ticks:3},
    sunroot: {kind:'Mend',heal:14,refund:1},
    skytide: {kind:'Weakened',weaken:.35,counters:2,expose:.20},
    jade:    {kind:'Frozen',freeze:true,heal:6},
    puff:    {kind:'Weakened',weaken:.65,counters:1,refund:1},
    sprig:   {kind:'Mend',heal:12,expose:.30},
    flint:   {kind:'Exposed',expose:.35,burn:6,ticks:1},
    ribbon:  {kind:'Exposed',expose:.55},
    coral:   {kind:'Mend',heal:24},
    acorn:   {kind:'Weakened',weaken:.45,counters:1,heal:14},
    candle:  {kind:'Burning',burn:9,ticks:1,refund:1},
    squall:  {kind:'Weakened',weaken:.35,counters:3},
    glacier: {kind:'Frozen',freeze:true,expose:.15},
    orchid:  {kind:'Mend',heal:10,weaken:.25,counters:3},
    comet:   {kind:'Burning',burn:12,ticks:1,expose:.25},
    eclipse: {kind:'Exposed',expose:.35,weaken:.50,counters:1}
  },
  // A technique plants the dragon's element. A different element can then
  // trigger one pair effect on that foe. Each ultimate is personal to its user.
  abilities:{
    techniqueCost:1,ultimateCost:3,ultimateMs:820,
    techniques:{
      ember:   {name:'Cinder Fang',scale:1.14,expose:.20},
      brook:   {name:'Foam Guard',scale:1.06,weaken:.35,counters:1},
      fern:    {name:'Briar Snare',scale:1.12,weaken:.25,counters:1},
      kite:    {name:'Arc Needle',scale:1.10,burn:6,ticks:1},
      cinder:  {name:'Copper Bash',scale:1.08,weaken:.30,counters:1},
      opal:    {name:'Pearl Lance',scale:1.08,expose:.25},
      thicket: {name:'Thorn Toss',scale:1.16,expose:.15},
      aurora:  {name:'Dawn Wind',scale:1.08,heal:9},
      star:    {name:'Flare Lens',scale:1.04,expose:.28},
      sunroot: {name:'Solar Seed',scale:1.06,burn:4,ticks:2},
      skytide: {name:'Sail Cutter',scale:1.18,expose:.14},
      jade:    {name:'Jade Coil',scale:1.12,weaken:.20,counters:2},
      puff:    {name:'Dew Drop',scale:1.04,heal:12},
      sprig:   {name:'Root Hook',scale:1.10,weaken:.30,counters:1},
      flint:   {name:'Magma Bite',scale:1.12,burn:5,ticks:1},
      ribbon:  {name:'Silk Current',scale:1.06,weaken:.22,counters:2},
      coral:   {name:'Shell Echo',scale:1.10,expose:.23},
      acorn:   {name:'Oak Spur',scale:1.08,expose:.24},
      candle:  {name:'Lantern Kiss',scale:1.07,heal:10},
      squall:  {name:'Wind Shear',scale:1.06,expose:.27},
      glacier: {name:'Ice Mirror',scale:1.10,heal:8},
      orchid:  {name:'Petal Dart',scale:1.16,expose:.18},
      comet:   {name:'Tail Sweep',scale:1.12,weaken:.27,counters:1},
      eclipse: {name:'Night Spark',scale:1.08,burn:5,ticks:2}
    },
    ultimates:{
      ember:   {name:'Crown of Embers',scale:2.35,burn:10,ticks:2,expose:.20},
      brook:   {name:'Winter Tide',scale:2.08,freeze:true,heal:14},
      fern:    {name:'Heart of the Grove',scale:2.12,heal:30,weaken:.35,counters:2},
      kite:    {name:'Forked Horizon',scale:2.40,expose:.50,refund:1},
      cinder:  {name:'Molten Aegis',scale:2.22,burn:8,ticks:2,weaken:.45,counters:1},
      opal:    {name:'Moonlit Abyss',scale:2.20,weaken:.55,counters:2,heal:15},
      thicket: {name:'Ancient Grasp',scale:2.04,freeze:true,expose:.38},
      aurora:  {name:'Polar Tempest',scale:2.28,expose:.35,heal:18},
      star:    {name:'Supernova',scale:2.48,burn:12,ticks:1,refund:1},
      sunroot: {name:'Solstice Bloom',scale:2.26,heal:25,refund:1},
      skytide: {name:'Eye of the Storm',scale:2.14,freeze:true,expose:.28},
      jade:    {name:'Emerald Maelstrom',scale:2.10,freeze:true,weaken:.30,counters:2},
      puff:    {name:'Fogbound Sea',scale:2.16,weaken:.60,counters:2,refund:1},
      sprig:   {name:'Bramble Rush',scale:2.32,heal:16,expose:.34},
      flint:   {name:'Caldera Crash',scale:2.36,expose:.40,burn:7,ticks:2},
      ribbon:  {name:'Tempest Waltz',scale:2.30,expose:.60,weaken:.28,counters:1},
      coral:   {name:'Song of the Deep',scale:2.06,heal:36,expose:.25},
      acorn:   {name:'Ironwood Oath',scale:2.14,heal:24,weaken:.45,counters:2},
      candle:  {name:'Everflame',scale:2.20,burn:9,ticks:3,heal:12},
      squall:  {name:'Hurricane Fang',scale:2.34,weaken:.45,counters:2,refund:1},
      glacier: {name:'Absolute Zero',scale:2.02,freeze:true,refund:1},
      orchid:  {name:'Garden of Dreams',scale:2.08,freeze:true,heal:15},
      comet:   {name:'Orbital Blaze',scale:2.55,burn:10,ticks:1,expose:.16},
      eclipse: {name:'Total Eclipse',scale:2.24,expose:.50,weaken:.40,counters:2}
    },
    // Pair keys are alphabetical, independent of who set up the mark.
    combos:{
      FireWater:   {name:'Steam Burst',bonus:18},
      FireNature:  {name:'Wildfire',burn:10,ticks:2},
      FireStorm:   {name:'Thunderclap',expose:.55},
      NatureWater: {name:'Bloom',heal:24},
      StormWater:  {name:'Static Surge',weaken:.50,counters:2},
      NatureStorm: {name:'Tailwind',refund:1,heal:8}
    }
  },
  tag:{bannerMs:500, cost:1, opener:.55, finisher:.85, knockoutFocus:1},
  focusMax: 3, skillCost: 2, skillMultiplier: 1.72, switchReduction: .78,
  victoryBase: 40, firstClearBonus: 40, medalReward: 20, scoreBase: 1000,
  scorePerTurn: 22, scorePerHp: 3, maxTurns: 70,
  elements: ['Fire','Water','Nature','Storm'],
  strong: {Fire:'Nature',Nature:'Storm',Storm:'Water',Water:'Fire'},
  dragons: [
    {id:'ember',name:'Embertail',element:'Fire',skill:'Solar Burst',color:'#ee8254',accent:'#ffcf6d',unlock:0,form:0},
    {id:'brook',name:'Reedwing',element:'Water',skill:'Tidal Wave',color:'#55beca',accent:'#a7f5e9',unlock:0,form:1},
    {id:'fern',name:'Mossback',element:'Nature',skill:'Primal Force',color:'#80b56a',accent:'#dbec9b',unlock:0,form:2},
    {id:'kite',name:'Galespark',element:'Storm',skill:'Thunder Trail',color:'#a89ce5',accent:'#ecdeff',unlock:1,form:3},
    {id:'cinder',name:'Copperhide',element:'Fire',skill:'Flame Crown',color:'#c56751',accent:'#ffd083',unlock:3,form:2},
    {id:'opal',name:'Pearlfin',element:'Water',skill:'Moon Current',color:'#668cd6',accent:'#d2f8ff',unlock:5,form:3},
    {id:'thicket',name:'Barkhorn',element:'Nature',skill:'Giant Root',color:'#557e62',accent:'#c8f3a1',unlock:7,form:0},
    {id:'aurora',name:'Northsail',element:'Storm',skill:'Sky Rift',color:'#9775c8',accent:'#ffb9ec',unlock:9,form:1},
    {id:'star',name:'Starflare',element:'Fire',skill:'Starfall',color:'#ef9c6a',accent:'#fff5ba',unlock:12,form:3},
    {id:'sunroot',name:'Sunroot',element:'Nature',skill:'Sun Bloom',color:'#dbab67',accent:'#edecaa',unlock:0,form:2,recipe:['ember','fern']},
    {id:'skytide',name:'Skytide',element:'Storm',skill:'Cloudburst',color:'#78b7d6',accent:'#e0c6ff',unlock:6,form:1,recipe:['brook','kite']},
    {id:'jade',name:'Jadestream',element:'Water',skill:'Jade Flood',color:'#53bca0',accent:'#d8ffbb',unlock:10,form:0,recipe:['fern','opal']},
    {id:'puff',name:'Mistpuff',element:'Water',skill:'Bubble Barrage',color:'#62cdc9',accent:'#d0ffff',unlock:0,form:1,recipe:['ember','brook'],
     lore:'Mistpuff carries fresh rain in its cheeks and sneezes tiny clouds when startled.'},
    {id:'sprig',name:'Sprigstep',element:'Nature',skill:'Briar Leap',color:'#70cb9a',accent:'#dcffab',unlock:1,form:2,recipe:['brook','fern'],
     lore:'A trail of curled ferns marks every shortcut Sprigstep takes through the woods.'},
    {id:'flint',name:'Flintjaw',element:'Fire',skill:'Basalt Break',color:'#e57848',accent:'#ffba6a',unlock:3,form:0,recipe:['ember','cinder'],
     lore:'Flintjaw taps its heavy tail against the cliffs to hear where the lava runs.'},
    {id:'ribbon',name:'Ribbonbolt',element:'Storm',skill:'Static Spiral',color:'#b98ee4',accent:'#ffe7ff',unlock:2,form:3,recipe:['ember','kite'],
     lore:'Sailors watch its fluttering horns to spot a change of wind before the sails turn.'},
    {id:'coral',name:'Coralbell',element:'Water',skill:'Reef Chime',color:'#5f8cdb',accent:'#ffaea7',unlock:5,form:1,recipe:['brook','opal'],
     lore:'The shell on its tail rings at low tide to guide stranded reef fish home.'},
    {id:'acorn',name:'Acornshield',element:'Nature',skill:'Oakwall Roll',color:'#ab6939',accent:'#cded75',unlock:7,form:2,recipe:['fern','thicket'],
     lore:'Acornshield curls around fallen seeds until their first roots take hold.'},
    {id:'candle',name:'Candlewick',element:'Fire',skill:'Wick Flare',color:'#eaa447',accent:'#fff1bc',unlock:4,form:0,recipe:['cinder','fern'],
     lore:'On foggy nights Candlewick perches on the pier and lights the last boat in.'},
    {id:'squall',name:'Squallfin',element:'Storm',skill:'Gale Sweep',color:'#6168ba',accent:'#fff382',unlock:6,form:3,recipe:['kite','cinder'],
     lore:'One sweep of its fins parts a rainstorm just long enough for the gulls to pass.'},
    {id:'glacier',name:'Glacierune',element:'Water',skill:'Crystal Surge',color:'#85bde5',accent:'#e3ffff',unlock:9,form:1,recipe:['opal','aurora'],
     lore:'Each winter a new blue line freezes into its crest, recording the coldest night.'},
    {id:'orchid',name:'Orchidveil',element:'Nature',skill:'Petal Veil',color:'#53b897',accent:'#ff9dde',unlock:8,form:2,recipe:['thicket','opal'],
     lore:'When its frill opens at dusk, moths gather to dance in the perfumed air.'},
    {id:'comet',name:'Cometmane',element:'Fire',skill:'Meteor Pounce',color:'#ed5355',accent:'#ffe88b',unlock:12,form:0,recipe:['star','cinder'],
     lore:'Its fiery mane sheds gold sparks that drift over Tidehaven like a shower of stars.'},
    {id:'eclipse',name:'Eclipsewing',element:'Storm',skill:'Midnight Arc',color:'#625faa',accent:'#ffdd76',unlock:11,form:3,recipe:['aurora','kite'],
     lore:'At midnight it stretches its wings across the bay and traces lost constellations.'}
  ].map(d=>({...d,...identity(d.id)})),
  atlas:{
    starsToReveal:6, trialFood:30, miniHp:12, miniAtk:2, bossHp:24, bossAtk:3,
    ward:.65, rootGuard:.8, stormFury:1.18
  },
  encounters:{
    threshold:.7, repeat:3, expose:.25, surgeMs:650,
    guardians:{
      ward:{name:'Riptide',window:1,scale:1.45,drain:1,hint:'Guard',element:'Water'},
      root:{name:'Briar Cage',window:2,scale:1.35,restore:10,hint:'Skill or Tag on Starflare',element:'Nature'},
      fury:{name:'Nightfall',window:1,scale:1.55,hint:'Switch or Tag',element:'Storm'}
    }
  },
  trials:[
    {name:'Sunken Vault',region:'Tidehaven',foes:['coral','puff','skytide'],hp:98,atk:24,target:15,boss:2,trial:0,coins:100},
    {name:'Thorn Maze',region:'Mosscrest',foes:['acorn','sunroot','orchid'],hp:175,atk:34,target:20,boss:2,trial:1,coins:160},
    {name:'Midnight Rift',region:'Northsail',foes:['glacier','squall','comet'],hp:245,atk:45,target:25,boss:2,trial:2,coins:220}
  ],
  // Master expeditions have their own formation, pace, stars and rewards.
  // Only the terrain and the established guardian break rules carry over.
  masterStages:[
    ['Glasswater','puff sprig flint',218,43,22,10,60,156,'tag'],
    ['Thunder Bay','aurora ribbon coral',226,45,23,10,66,182,'guard'],
    ['Ashen Keep','candle jade cinder',231,46,25,11,72,208,'signature','mini'],
    ['Tidal Crown','opal comet jade',250,47,24,12,80,234,'break','ward'],
    ['Thornwatch','orchid acorn kite',256,49,25,12,86,254,'technique'],
    ['Moon Garden','coral ember thicket',268,50,26,13,94,280,'relay'],
    ['Blazing Grove','sunroot squall glacier',279,51,27,14,100,304,'ultimate','mini'],
    ['Solar Thorn','ribbon opal star',290,52,27,15,108,336,'break','root'],
    ['Frostline','glacier sprig squall',298,53,27,15,116,358,'signature'],
    ['Falling Stars','star comet candle',300,55,26,16,124,390,'survive'],
    ['Storm Citadel','skytide fern aurora',314,57,29,17,132,414,'tag','mini'],
    ['Last Eclipse','jade star eclipse',326,59,30,18,148,480,'break','fury']
  ].map(([name,ids,hp,atk,target,level,food,firstFood,goal,trait],master)=>({
    name,foes:ids.split(' '),hp,atk,target,level,food,firstFood,goal,master,
    region:['Tidehaven','Mosscrest','Northsail'][Math.floor(master/4)],
    ...(trait?{trait,boss:2}:{})
  })),
  stages:[
    {name:'Reed Beach',region:'Tidehaven',foes:['brook','fern','ember'],hp:25,atk:15,target:7},
    {name:'Wind Pass',region:'Tidehaven',foes:['kite','fern','puff'],hp:53,atk:16,target:12},
    {name:'Ember Cave',boss:2,trait:'mini',region:'Tidehaven',foes:['ember','fern','flint'],hp:68,atk:21,target:13},
    {name:'Mist Reef',boss:2,trait:'ward',region:'Tidehaven',foes:['brook','kite','jade'],hp:86,atk:25,target:16},
    {name:'Verdant Ridge',region:'Mosscrest',foes:['fern','cinder','ribbon'],hp:102,atk:26,target:17},
    {name:'Pearl Strait',region:'Mosscrest',foes:['opal','kite','ember'],hp:123,atk:28,target:19},
    {name:'Scorched Woods',boss:2,trait:'mini',region:'Mosscrest',foes:['cinder','thicket','brook'],hp:144,atk:31,target:20},
    {name:'Root Temple',boss:2,trait:'root',region:'Mosscrest',foes:['thicket','fern','star'],hp:166,atk:34,target:22},
    {name:'Aurora Peak',region:'Northsail',foes:['aurora','kite','cinder'],hp:178,atk:36,target:22},
    {name:'Moon Lake',region:'Northsail',foes:['opal','aurora','thicket'],hp:197,atk:39,target:24},
    {name:'Stargate',boss:2,trait:'mini',region:'Northsail',foes:['star','opal','cinder'],hp:218,atk:43,target:25},
    {name:'Sky Guardian',boss:2,trait:'fury',region:'Northsail',foes:['thicket','aurora','eclipse'],hp:241,atk:46,target:27}
  ]
};
// The original member of each species keeps its historic ID. Additional
// individuals use a species prefix for detached battle and rendering lookups.
const G=BALANCE.genetics
const wildID=id=>typeof id==='string'&&/^[a-z]+~[1-9][0-9]*$/.test(id)
export function dragon(id){
  const species=wildID(id)?id.split('~')[0]:id
  const d=BALANCE.dragons.find(x=>x.id===species)
  return d&&id!==species?{...d,id}:d
}
export function dayKey(){ return new Date().toISOString().slice(0,10); }
export const DAILY_TEAM=['ember','brook','fern'];
export function dailyStage(date){
  let n=Array.from(date).reduce((a,c)=>((a*31+c.charCodeAt(0))>>>0),1);
  let pool=['kite','cinder','opal','thicket','aurora','star'];
  return {name:'Daily expedition',region:'Daily Arena',foes:[pool[n%6],pool[(n>>>5)%6],pool[(n>>>9)%6]],hp:94,atk:16,target:20};
}
export function multiplier(a,b){return BALANCE.strong[a]===b?BALANCE.advantageous:BALANCE.strong[b]===a?BALANCE.disadvantaged:1}
export function createBattle(stage,team,levels={}){
  const daily=stage.region==='Daily Arena'
  const profiled=BALANCE.stages.some(s=>s.region===stage.region)||stage.trial!==undefined
  const flags=profiled?{identity:true}:{}
  const players=team.map(id=>{
    const preset=daily&&BALANCE.dailyTeam[id]
    const {hp,atk}=preset?{hp:preset[0],atk:preset[1]}:speciesStats(id,levels[id]||1)
    return {id,max:hp,hp,atk,focus:0,...flags}
  })
  const enemies=stage.foes.map((id,i)=>{
    const boss=stage.boss===i,mini=stage.trait==='mini',cfg=BALANCE.atlas
    const base=profiled?rivalStats(id,stage):{hp:stage.hp+i*5,atk:stage.atk+i}
    const hp=base.hp+(boss?(mini?cfg.miniHp:cfg.bossHp):0)
    const atk=base.atk+(boss?(mini?cfg.miniAtk:cfg.bossAtk):0)
    return {id,max:hp,hp,atk,focus:0,...flags,...(boss?{boss:true,trait:stage.trait||'trial'}:{})}
  })
  return {stage,players,enemies,p:0,e:0,turn:0,status:'active',moves:[],log:['Choose your first move.'],events:[]};
}
const M=BALANCE.mastery
export const paths=['fang','scale','wing']
const emptyRanks=()=>({fang:0,scale:0,wing:0})
function earnedPoints(s,id){
  const level=s.levels?.[id]??1
  return Number.isInteger(level)?M.pointLevels.filter(n=>n<=level).length:0
}
function validRanks(r,earned){
  return !!r&&typeof r==='object'&&!Array.isArray(r)&&Object.keys(r).length===paths.length&&
    paths.every(k=>Object.hasOwn(r,k)&&Number.isInteger(r[k])&&r[k]>=0&&r[k]<=M.ranks)&&
    r.fang+r.scale+r.wing<=earned
}
// Derive the full budget from the existing level. Old saves require no migration.
// A proposed allocation can be read for a preview without touching the save.
export function mastery(s,id,proposed=s.mastery?.[id]){
  const earned=earnedPoints(s,id)
  const r=validRanks(proposed,earned)?proposed:emptyRanks()
  const spent=r.fang+r.scale+r.wing
  return {...r,earned,spent,free:earned-spent,specialization:paths.find(k=>r[k]===M.ranks)??null}
}
export function setMastery(s,id,ranks){
  if(!validRanks(ranks,earnedPoints(s,id))||!unlocked(s).some(d=>d.id===id))return false
  if(!ranks.fang&&!ranks.scale&&!ranks.wing){
    if(s.mastery)delete s.mastery[id]
  }else{
    s.mastery??={}
    s.mastery[id]={...ranks}
  }
  return true
}
export function personalStats(s,id,plan=mastery(s,id),training=academyPlan(s,id).build){
  const d=speciesStats(id,s.levels[id]||1),g=genes(s,id)
  return {hp:d.hp+g.hpBonus+(plan.scale?M.scale.hp:0)+training.vitality*school.vitality,
    atk:d.atk+g.atkBonus+(plan.fang?M.fang.atk:0)+training.power*school.power}
}
export function applyMastery(s,b){
  if(!b.tactical||b.stage.region==='Daily Arena'||b.turn!==0||b.status!=='active')return
  for(const p of b.players){
    const plan=mastery(s,p.id)
    if(!plan.spent||p.mastery)continue
    p.mastery=plan
    if(plan.fang)p.atk+=M.fang.atk
    if(plan.scale){p.max+=M.scale.hp;p.hp+=M.scale.hp}
    if(plan.wing)p.focus=Math.min(BALANCE.focusMax,p.focus+M.wing.startFocus)
  }
}
export const guardHealing=p=>BALANCE.guardHeal+(p.mastery?.scale>=2?M.scale.bonusHeal:0)+(p.training?.recovery||0)*school.recovery
const alive = list=>list.some(d=>d.hp>0);
export function damage(a,b,m=1,context={cast:m>1}){
 const cfg=BALANCE.atlas
 if(b.trait==='ward'&&b.hp===b.max)m*=cfg.ward
 const basic=m===1
 if(b.trait==='root'&&basic)m*=cfg.rootGuard
 if(basic&&a.mastery?.fang>=2&&b.hp<=b.max*M.fang.threshold)m*=M.fang.hunt
 if(a.trait==='fury'&&a.hp*2<=a.max)m*=cfg.stormFury
 const match=multiplier(dragon(a.id).element,dragon(b.id).element)
 return Math.max(1,Math.round(a.atk*m*match*traitFactor(a,b,match,context)))
}
const percent=n=>Math.round(n*100)+'%'
export function signature(id){
  const spec=BALANCE.signatures[wildID(id)?id.split('~')[0]:id]
  if(!spec)return null
  return {...spec,description:describeEffects(spec)}
}
function describeEffects(spec){
  return [
    spec.bonus&&'Deal '+spec.bonus+' extra damage.',
    spec.burn&&'Burn for '+spec.burn+' damage on the next '+(spec.ticks===1?'exchange':spec.ticks+' exchanges')+' with this foe.',
    spec.freeze&&'Freeze this foe to cancel its counter, even on a power turn.',
    spec.heal&&'Recover up to '+spec.heal+' HP before the counter.',
    spec.expose&&'The next hit deals '+percent(spec.expose)+' extra damage.',
    spec.weaken&&'Cut '+(spec.counters===1?'the next counter':'the next '+spec.counters+' counters')+' by '+percent(spec.weaken)+'.',
    spec.refund&&'Recover '+spec.refund+' focus.'
  ].filter(Boolean).join(' ')
}
const A=BALANCE.abilities
const effectName=spec=>spec.freeze?'Frozen':spec.burn?'Burning':spec.expose?'Exposed':spec.weaken?'Weakened':'Mend'
export function ability(id,type){
  const species=wildID(id)?id.split('~')[0]:id
  const d=dragon(species)
  if(!d)return null
  if(type==='skill')return {...signature(id),name:d.skill,cost:BALANCE.skillCost,scale:BALANCE.skillMultiplier}
  const tech=type==='technique'
  const spec=(tech?A.techniques:type==='ultimate'?A.ultimates:{})[species]
  if(!spec)return null
  const kind=effectName(spec)
  return {...spec,kind,cost:tech?A.techniqueCost:A.ultimateCost,description:describeEffects(spec)}
}

export function combination(from,to){
  const effect=from&&to&&A.combos[[from,to].sort().join('')]
  if(!effect)return null
  return {...effect,from,to,description:describeEffects(effect)}
}

// Resolve the pair once per action. For a Tag Strike the incoming partner
// receives any healing or focus, even if the opener consumed the mark.
function applyCombo(b,p,e,combo){
  if(!combo)return
  const oldBurn=e.burning,oldWeak=e.weakened,oldExpose=e.exposed
  applySignature(b,p,e,combo)
  if(!e.hp)return
  if(combo.expose&&oldExpose)e.exposed=Math.max(oldExpose,e.exposed)
  if(combo.burn&&oldBurn){
    e.burning.damage=Math.max(oldBurn.damage,e.burning.damage)
    e.burning.turns=Math.max(oldBurn.turns,e.burning.turns)
  }
  if(combo.weaken&&oldWeak){
    e.weakened.amount=Math.max(oldWeak.amount,e.weakened.amount)
    e.weakened.turns=Math.max(oldWeak.turns,e.weakened.turns)
  }
}

export function timingGrade(position,center){
  if(![position,center].every(x=>Number.isFinite(x)&&x>=0&&x<=1))return null
  const gap=Math.abs(position-center)-Number.EPSILON
  return gap<=BALANCE.precision.perfectRadius?'perfect':gap<=BALANCE.precision.goodRadius?'good':null
}
function applySignature(b,p,e,spec){
  if(spec.heal&&p.hp<p.max){
    const gain=Math.min(p.max-p.hp,spec.heal)
    p.hp+=gain
    b.events.push({target:'player',type:'heal',text:'+'+gain,hp:p.hp})
  }
  if(spec.refund)p.focus=Math.min(BALANCE.focusMax,p.focus+spec.refund)
  if(!e.hp)return
  if(spec.burn)e.burning={turns:spec.ticks,damage:spec.burn}
  if(spec.weaken)e.weakened={turns:spec.counters,amount:spec.weaken}
  if(spec.expose)e.exposed=spec.expose
}
// The warning is measured in committed player actions. Aiming, pausing and
// previewing a move cannot shorten it. A healed guardian stays in phase II.
export function guardianState(b){
  if(!b?.tactical||b.status!=='active'||b.stage.trial!==undefined)return null
  const index=b.stage.boss,unit=b.enemies[index],cfg=BALANCE.encounters
  const spec=cfg.guardians[unit?.trait]
  if(!unit?.boss||!unit.hp||!spec)return null
  const remaining=b.guardianTurn===undefined?0:b.guardianTurn-b.turn
  const solo=b.players.every((x,i)=>i===b.p||!x.hp)
  const hint=unit.trait==='fury'&&solo?'Guard':spec.hint
  return {...spec,index,trait:unit.trait,phase:remaining?2:1,remaining,
    charging:remaining>0&&remaining<=spec.window,solo,hint}
}

function guardianAction(b,warning,move,target,spell,actor,log){
  if(!warning)return
  const cfg=BALANCE.encounters,boss=b.enemies[warning.index]
  if(!boss.hp)return
  if(warning.phase===1){
    if(boss.hp<=Math.floor(boss.max*cfg.threshold))b.guardianTurn=b.turn+warning.window
    return
  }
  if(!warning.charging)return
  const hitBoss=target===boss
  const stop=hitBoss&&spell?.freeze||
    (warning.trait==='ward'&&move.type==='guard')||
    (warning.trait==='root'&&hitBoss&&['tag','skill','ultimate'].includes(move.type))||
    (warning.trait==='fury'&&(warning.solo?move.type==='guard':['tag','switch'].includes(move.type)))
  if(!stop&&warning.remaining>1)return
  b.guardianTurn=b.turn+cfg.repeat
  if(stop){
    boss.exposed=Math.max(boss.exposed||0,cfg.expose)
    b.guardianBreaks=(b.guardianBreaks||0)+1
    b.events.push({target:'player',type:'heal',text:'BREAK',hp:actor.hp,interrupted:warning.name})
    log(warning.name+' stopped · '+dragon(boss.id).name+' exposed')
    return 'blocked'
  }
  return 'cast'
}

export function act(b,move){
  const accepted=resolveTurn(b,move)
  if(accepted&&b.lesson)evaluateLesson(b,move)
  return accepted
}
function resolveTurn(b,move){
  if(b.status!=='active')return false;
  let p=b.players[b.p],e=b.enemies[b.e];
  const type=move.type,castingAbility=['technique','skill','ultimate'].includes(type)
  if(!castingAbility&&!['attack','guard','switch','tag'].includes(type))return false
  const advanced=b.tactical&&b.stage.region!=='Daily Arena'
  if((type==='technique'||type==='ultimate')&&!advanced)return false
  if(type==='ultimate'&&p.ultimateUsed)return false
  if(move.precision!==undefined&&(!advanced||!['skill','ultimate'].includes(type)||!['good','perfect'].includes(move.precision)))return false
  const spell=advanced&&castingAbility?battleAbility(p,type):null
  if(castingAbility&&p.focus<(spell?.cost??BALANCE.skillCost))return false
  if(move.type==='tag'&&(!b.tactical||p.focus<BALANCE.tag.cost))return false;
  if(['switch','tag'].includes(move.type)&&(!Number.isInteger(move.index)||move.index===b.p||!b.players[move.index]||b.players[move.index].hp<=0))return false;
  if(move.target!==undefined){
    if(!b.tactical||!['attack','skill','tag','technique','ultimate'].includes(move.type)||!Number.isInteger(move.target)||!(b.enemies[move.target]?.hp>0))return false
    b.e=move.target;e=b.enemies[b.e]
  }
  const warning=guardianState(b)
  b.events=[]; b.moves.push({...move});b.turn++;
  const procs=[]
  if(p.identity)b.traitEvents=procs
  const powerTurn=b.turn%BALANCE.powerInterval===0
  let reduction=1
  let combo=null
  const hit=(unit,scale)=>{
    const trigger=advanced&&e.mark&&combination(e.mark,dragon(unit.id).element)
    if(trigger){
      combo=trigger
      delete e.mark
    }
    const n=Math.round(damage(unit,e,scale,{cast:castingAbility,power:powerTurn,procs})*(1+(e.exposed||0)))+(trigger?.bonus||0)
    delete e.exposed
    e.hp=Math.max(0,e.hp-n)
    aidTeam(unit,b.players,castingAbility,procs)
    return n
  }
  const log=t=>{b.log.unshift(t);b.log=b.log.slice(0,6)};
  if(move.type==='switch'){b.p=move.index;p=b.players[b.p];reduction=BALANCE.switchReduction;log(dragon(p.id).name+' takes over.')}
  else if(move.type==='guard'){const perfect=b.tactical&&b.turn%BALANCE.powerInterval===0;reduction=BALANCE.guardReduction;p.focus=Math.min(BALANCE.focusMax,p.focus+(perfect?BALANCE.perfectFocus:1));p.hp=Math.min(p.max,p.hp+guardHealing(p));log(perfect?'Perfect Guard!':'Guard restores focus and health.');b.events.push({target:'player',text:perfect?'PERFECT':'GUARD',type:'heal'})}
  else if(move.type==='tag'){
    const cfg=BALANCE.tag
    p.focus-=cfg.cost
    const strike=(unit,scale,type)=>{
      const before=combo,n=hit(unit,scale)
      b.events.push({target:'enemy',text:'−'+n,type,hp:e.hp,source:b.p,...(combo!==before?{combo}:{})})
    }
    strike(p,cfg.opener,'hit')
    const leader=p
    b.p=move.index
    p=b.players[b.p]
    if(leader.mastery?.wing===M.ranks&&!leader.sharedFocus){
      leader.sharedFocus=true
      p.focus=Math.min(BALANCE.focusMax,p.focus+M.wing.share)
      b.events[0].passive=M.wing.title
    }
    if(e.hp)strike(p,cfg.finisher,'special')
    if(!e.hp)p.focus=Math.min(BALANCE.focusMax,p.focus+cfg.knockoutFocus)
    log(dragon(p.id).name+(e.hp?' takes the lead!':' · Tag KO! +1 focus'))
  }
  else {
    const special=castingAbility
    if(type==='ultimate')p.ultimateUsed=true
    const boost=move.precision?BALANCE.precision[move.precision]:1
    const hpBefore=e.hp
    const n=hit(p,special?(spell?.scale??BALANCE.skillMultiplier)*boost:1)
    p.focus=special?p.focus-(spell?.cost??BALANCE.skillCost):Math.min(BALANCE.focusMax,p.focus+1)
    // Reward the actor for direct hits only, before resolving lingering effects.
    const finish=!e.hp&&p.mastery?.fang===M.ranks
    if(finish)p.focus=Math.min(BALANCE.focusMax,p.focus+M.fang.koFocus)
    log(dragon(p.id).name+' hits for '+n+'.')
    b.events.push({target:'enemy',text:'−'+Math.min(n,hpBefore),type:special?'special':'hit',hp:e.hp,grade:move.precision,effect:spell?.kind,...(combo?{combo}:{}),...(spell?{ability:type}:{}),amount:Math.min(hpBefore,n),...(finish?{passive:M.fang.title}:{})})
  }
  // Only the rival involved in this exchange advances its effects. Tick the
  // old burn before refreshing it. A lethal tick cancels retaliation.
  if(e.burning&&e.hp){
    const tick=e.burning.damage
    e.hp=Math.max(0,e.hp-tick)
    b.events.push({target:'enemy',type:'burn',text:'−'+tick,hp:e.hp})
    if(!--e.burning.turns)delete e.burning
    if(!e.hp&&move.type==='tag')p.focus=Math.min(BALANCE.focusMax,p.focus+BALANCE.tag.knockoutFocus)
  }
  if(spell)applySignature(b,p,e,spell)
  applyCombo(b,p,e,combo)
  if(combo)log(combo.name+' · '+combo.description)
  if(type==='technique'&&e.hp)e.mark=dragon(p.id).element
  if(!e.hp){delete e.burning;delete e.exposed;delete e.weakened;delete e.mark}
  if(!alive(b.enemies)){b.status='won';return true}
  if(b.turn>=(b.stage.trial!==undefined?b.stage.target:BALANCE.maxTurns)){b.status='lost';return true}
  const outcome=guardianAction(b,warning,move,e,spell,p,log)
  if(!e.hp){
    b.e=b.enemies.findIndex(x=>x.hp>0)
    log('Next opponent: '+dragon(b.enemies[b.e].id).name)
    if(!outcome)return true
  }
  if(outcome==='blocked')return true
  // A telegraphed attack takes the one counter slot even from the back row.
  // It never stacks with a scheduled power strike or a second enemy's attack.
  const casting=outcome==='cast',attacker=casting?b.enemies[warning.index]:e
  const powerful=!casting&&b.turn%BALANCE.powerInterval===0
  if(powerful&&move.type==='tag'&&multiplier(dragon(p.id).element,dragon(e.id).element)>1){
    log('Power Break! '+dragon(p.id).name+' stopped the counter.')
    b.events.push({target:'player',type:'heal',text:'BREAK'})
    return true
  }
  if(!casting&&spell?.freeze){
    log(dragon(e.id).name+' is Frozen · counter stopped.')
    return true
  }
  if(attacker.weakened){
    reduction*=1-attacker.weakened.amount
    if(!--attacker.weakened.turns)delete attacker.weakened
  }
  if((move.type==='switch'||move.type==='tag')&&p.mastery?.wing>=2)reduction*=M.wing.entryScale
  const scale=casting?warning.scale:powerful?BALANCE.powerScale:1
  let n=damage(attacker,p,scale*reduction,{cast:casting||powerful,power:powerTurn,procs,counter:true})
  aidTeam(attacker,b.enemies,casting||powerful,procs,true)
  const rescue=n>=p.hp&&p.mastery?.scale===M.ranks&&!p.savedByScale
  if(rescue){
    n=Math.max(0,p.hp-M.scale.surviveHp)
    p.savedByScale=true
  }
  p.hp=Math.max(0,p.hp-n)
  const event={target:'player',text:'−'+n,type:'hit',amount:n,...(rescue?{passive:M.scale.title}:{})}
  if(casting){
    event.guardian=warning.name
    event.caster=warning.index
    let penalty=''
    if(warning.drain&&p.focus){
      const lost=Math.min(p.focus,warning.drain)
      p.focus-=lost
      penalty=' · −'+lost+' focus'
    }
    if(warning.restore){
      const gained=Math.min(attacker.max-attacker.hp,warning.restore)
      attacker.hp+=gained
      event.restored=gained
      penalty=' · Boss +'+gained+' HP'
    }
    log(warning.name+' hits for '+n+penalty)
  }else log(dragon(attacker.id).name+(powerful?' uses a power strike':' attacks')+' for '+n+'.')
  b.events.push(event)
  if(!alive(b.players)||b.turn>=BALANCE.maxTurns){b.status='lost';return true}
  if(p.hp===0){b.p=b.players.findIndex(x=>x.hp>0);log(dragon(b.players[b.p].id).name+' takes over automatically.')}
  return true;
}
export function masterGoal(b){
  const count=type=>b.moves.filter(m=>m.type===type).length
  switch(b.stage.goal){
    case 'tag':return count('tag')>=2
    case 'guard':return b.moves.some((m,i)=>m.type==='guard'&&(i+1)%BALANCE.powerInterval===0)
    case 'signature':return count('skill')>=2
    case 'technique':return count('technique')>0
    case 'relay':return count('switch')>=2
    case 'ultimate':return count('ultimate')>0
    case 'break':return b.guardianBreaks>0
    case 'survive':return b.players.every(p=>p.hp>0)
    default:return false
  }
}
export function result(b){
  if(b.status!=='won')return {score:0,medals:0};
  let hp=b.players.reduce((s,p)=>s+p.hp,0),count=b.players.filter(p=>p.hp>0).length;
  return {score:Math.max(1,BALANCE.scoreBase-b.turn*BALANCE.scorePerTurn+hp*BALANCE.scorePerHp),medals:1+Number(b.turn<=b.stage.target)+Number(b.stage?.master!==undefined?masterGoal(b):count===3)};
}
// Retain the storage envelope, including cloud revisions and player IDs.
export function migrateGrowth(s){
  const cfg=BALANCE.progression
  if(s.growthVersion>=cfg.version)return s
  for(const [id,level] of Object.entries(s.levels||{})){
    if(Number.isInteger(level)&&level>=1&&level<=cfg.legacy.length)s.levels[id]=cfg.legacy[level-1]
  }
  s.growthVersion=cfg.version
  return s
}
export function newSave(){return {version:1,growthVersion:BALANCE.progression.version,food:BALANCE.care.startFood,meals:{},debris:{0:"Kratt",8:"Stein"},coins:90,hatched:[],clears:{},levels:{ember:1,brook:1,fern:1},team:[...DAILY_TEAM],muted:false,high:0,name:'',daily:{},playerId:globalThis.crypto?.randomUUID?.()||Math.random().toString(36).slice(2)}}
export function unlocked(s){
 const hatched=new Set(s.hatched||[]),wins=Object.keys(s.clears).length
 const result=BALANCE.dragons.filter(d=>d.unlock<=wins&&(!d.recipe||hatched.has(d.id)))
 for(const id of hatched){
   if(!wildID(id)||!s.genes?.[id])continue
   const d=dragon(id)
   if(d)result.push(d)
 }
 return result
}
export function masterOpen(s,index){
 return Number.isInteger(index)&&!!BALANCE.masterStages[index]&&
   BALANCE.stages.every((_,i)=>s.clears?.[i]?.medals>=1)&&
   BALANCE.masterStages.slice(0,index).every((_,i)=>s.masterClears?.[i]?.medals>=1)
}
export function victoryFood(s,index,master=false){
 const cfg=BALANCE.progression,stage=BALANCE.masterStages[index]
 if(master)return stage.food+(s.masterClears?.[index]?0:stage.firstFood)
 return cfg.replayFood[index]+(s.clears[index]?0:cfg.firstFood[index])
}
function awardExpedition(s,index,b,master){
 const stage=(master?BALANCE.masterStages:BALANCE.stages)[index]
 if(!Number.isInteger(index)||!stage||b?.lesson||b?.status!=='won'||b.stage?.name!==stage.name||
   b.stage?.master!==stage.master||b.stage?.trial!==undefined||b.stage?.region!==stage.region||
   !Array.isArray(b.enemies)||b.enemies.length!==stage.foes.length||b.enemies.some(e=>!(e.hp<=0)))return 0
 if(master?!masterOpen(s,index):index>0&&!s.clears[index-1])return 0
 const records=master?(s.masterClears??={}):s.clears
 const cfg=BALANCE.progression,r=result(b),old=records[index]
 const stars=Math.max(0,r.medals-(old?.medals||0))
 const mill=s.sites?.some(p=>p?.t===8&&!p.stored)?BALANCE.land.millBonus:0
 const coins=mill+(master?cfg.masterReplayCoins+(old?0:cfg.masterFirstCoins)+stars*cfg.masterStarCoins:
   BALANCE.victoryBase+(old?0:BALANCE.firstClearBonus)+stars*BALANCE.medalReward)
 s.coins+=coins
 s.food=(s.food??BALANCE.care.startFood)+victoryFood(s,index,master)
 records[index]={medals:Math.max(old?.medals||0,r.medals),score:Math.max(old?.score||0,r.score)}
 s.high=Math.max(s.high,r.score)
 return coins
}
export const claim=(s,index,b)=>awardExpedition(s,index,b,false)
export const claimMaster=(s,index,b)=>awardExpedition(s,index,b,true)

function eligible(s,id){
 const d=dragon(id),owned=new Set(unlocked(s).map(x=>x.id))
 return !wildID(id) && !!d?.recipe && d.unlock<=Object.keys(s.clears).length && !owned.has(id) && d.recipe.every(parent=>owned.has(parent))
}
// The newest pair keeps the original save fields. Older eggs retain their
// start times, so no background callback is required to transfer an egg.
export function nestJobs(s,now=Date.now()){
 const slots=s.egg?[...(s.clutch||[]),{egg:s.egg,pairedAt:s.pairedAt}] : (s.clutch||[])
 return slots.map(slot=>{
   const {mode,parents}=genes(s,slot.egg)
   return {...slot,mode,parents,...eggPhase(slot,now)}
 })
}
export function startPair(s,id,now=Date.now()){
 const jobs=nestJobs(s,now)
 if(!Number.isFinite(now)||!eligible(s,id)||jobs.some(j=>j.egg===id||j.name==='Breeding'))return false
 return queue(s,id,now)
}
function queue(s,id,now){
 if(s.egg)(s.clutch??=[]).push({egg:s.egg,pairedAt:s.pairedAt})
 s.egg=id
 s.pairedAt=now
 return true
}
export function eggPhase(s,now=Date.now()){
 if(!s.egg)return null
 // An egg in a v5 save had already completed both phases.
 const elapsed=Number.isFinite(s.pairedAt)?Math.max(0,now-s.pairedAt):Infinity
 const duration=BALANCE.phaseMs
 if(elapsed>=2*duration)return {name:'Ready',remaining:0}
 const pairing=elapsed<duration
 return {name:pairing?'Breeding':'Hatching',remaining:(pairing?duration:2*duration)-elapsed}
}
export function hatch(s,id,now=Date.now()){
 const job=nestJobs(s,now).find(j=>j.egg===id)
 if(job?.name!=='Ready'||(s.hatched||[]).includes(id))return false
 if(wildID(id)){
   if(!s.genes?.[id]||!dragon(id))return false
 }else if(!eligible(s,id))return false
 s.hatched??=[]
 s.hatched.push(id)
 s.levels[id]=1
 if(s.egg===id){
   const previous=s.clutch?.pop()
   s.egg=previous?.egg??null
   if(previous)s.pairedAt=previous.pairedAt
   else delete s.pairedAt
 }else s.clutch=s.clutch.filter(j=>j.egg!==id)
 return true
}

export function clearField(save,i){
  const price=BALANCE.removal[save.debris?.[i]]
  if(!Number.isInteger(i)||i<0||i>=9||!price||save.sites?.[i]||save.coins<price)return false
  save.coins-=price
  delete save.debris[i]
  return true
}

export function ageAt(level=1){
 return BALANCE.growth.reduce((stage,threshold,n)=>level>=threshold?n:stage,0)
}

// Founder records are derived from the catalogue until renamed. Only rolled
// traits are persisted. Bonuses are computed, not passed into ranked rules.
export function genes(s,id){
 const species=wildID(id)?id.split('~')[0]:id
 const d=dragon(species)
 if(!d)return {}
 const g=s.genes?.[id], tier=g?.tier??traits[species][0]
 return {
   species,tier,mode:wildID(id)?'wild':d.recipe?'selective':'founder',
   name:g?.name||d.name,parents:[...(g?.parents??d.recipe??[])],
   mutations:[...(g?.mutations??[])],hue:g?.hue??0,ink:g?.ink??traits[species][4],
   hpBonus:G.hpBonus[tier],atkBonus:G.atkBonus[tier]
 }
}
export function rename(s,id,name){
 if(typeof name!=='string'||!unlocked(s).some(d=>d.id===id))return false
 name=name.trim().normalize('NFC')
 if(!name||[...name].length>G.nicknameLimit||/[<>\x00-\x1f\x7f]/.test(name))return false
 s.genes??={}
 s.genes[id]={...s.genes[id],name}
 return true
}
export function wildRewardReady(s){
 return !s.wildRewardUsed&&BALANCE.stages.reduce((sum,_,i)=>sum+(s.clears[i]?.medals||0),0)>=G.rewardStars
}
export function wildOdds(s,parents){
 const key=parents.map(id=>genes(s,id).tier).sort().join('')
 const odds=G.odds[key]
 if(!odds)return []
 const misses=s.wildMiss||0
 if(misses>=G.guaranteeAt-1||wildRewardReady(s))return [0,0,0,0,100]
 // Move probability from the weakest available result first. Use integer
 // tenths so the odds displayed and the roll share identical cutoffs.
 const row=odds.map(p=>Math.round(10*p))
 let points=misses*G.legendaryPoints*10
 for(let i=0;i<4&&points>0;i++){
   const n=Math.min(points,row[i])
   row[i]-=n
   row[4]+=n
   points-=n
 }
 return row.map(n=>n/10)
}
export function mutationOdds(s,parents){
 const carriers=parents.map(id=>genes(s,id).mutations||[])
 return Object.fromEntries(Object.entries(G.mutations).map(([trait,base])=>{
   const count=carriers.filter(list=>list.includes(trait)).length
   return [trait,Math.min(100,base+G.inheritancePoints*count)]
 }))
}
export function startWild(s,parents,now=Date.now(),rng=Math.random){
 if(!Array.isArray(parents)||parents.length!==2||parents[0]===parents[1]||
    !Number.isFinite(now)||typeof rng!=='function'||nestJobs(s,now).some(j=>j.name==='Breeding'))return false
 const ids=new Set(unlocked(s).map(d=>d.id))
 if(!ids.has(parents[0])||!ids.has(parents[1]))return false

 const odds=wildOdds(s,parents)
 let roll=Math.floor(rng()*1000),tier=0
 while(tier<4&&roll>=Math.round(odds[tier]*10)){
   roll-=Math.round(odds[tier]*10)
   tier++
 }
 const pair=parents.map(id=>genes(s,id))
 const {species}=pair[rng()<.5?0:1]
 const mutations=Object.entries(mutationOdds(s,parents))
   .filter(([,percent])=>rng()*100<percent).map(([trait])=>trait)
 let hue=pair[rng()<.5?0:1].hue
 if(mutations.includes('Alternate color')){
   hue=(rng()<.5?-1:1)*(45+Math.floor(rng()*116))
 }
 const ink=pair[rng()<.5?0:1].ink

 // One atomic start fixes the outcome, lineage, timer and guarantee counter.
 // Neither opening the nest nor claiming eggs consumes randomness.
 let serial=(s.wildSerial||0)+1
 while(s.genes?.[species+'~'+serial])serial++
 const id=species+'~'+serial
 s.genes??={}
 s.genes[id]={species,tier,parents:[...parents],mutations,hue,ink}
 s.wildSerial=serial
 if(wildRewardReady(s))s.wildRewardUsed=true
 s.wildMiss=tier===4?0:(s.wildMiss||0)+1
 return queue(s,id,now)
}


export function regionStars(s,region){
 return BALANCE.stages.slice(region*4,region*4+4).reduce((sum,_,i)=>sum+(s.clears[region*4+i]?.medals||0),0)
}
export function trialOpen(s,region){
 return Number.isInteger(region)&&!!BALANCE.trials[region]&&regionStars(s,region)>=BALANCE.atlas.starsToReveal
}
export function claimTrial(s,region,b){
 const stage=BALANCE.trials[region]
 if(b?.lesson||!trialOpen(s,region)||s.trials?.[region]||b?.status!=='won'||b.stage?.trial!==region||b.turn>stage.target)return 0
 s.trials??={}
 s.trials[region]=true
 s.coins+=stage.coins
 s.food=(s.food??BALANCE.care.startFood)+BALANCE.atlas.trialFood
 return stage.coins
}


// Each lesson unlocks an elemental choice for the whole academy. Best turns
// belong to the student and determine their personal point budget.
const school=BALANCE.academy
export const academySlots=['technique','skill','ultimate']
export const academyStats=['power','vitality','recovery']
export const academyOpen=s=>!!s.sites?.some(p=>p?.t===school.building&&!p.stored)
const freshTraining=()=>({power:0,vitality:0,recovery:0,technique:false,skill:false,ultimate:false})
const validBest=(record,i)=>{
  const turns=record?.best?.[i]
  return Number.isInteger(turns)&&turns>=school.lessons[i].minTurns&&turns<=school.lessons[i].target?turns:0
}
function costOf(build){
  return academyStats.reduce((sum,key)=>sum+build[key],0)
}
function validBuild(build,earned,available){
  return !!build&&typeof build==='object'&&!Array.isArray(build)&&Object.keys(build).length===6&&
    academyStats.every(k=>Object.hasOwn(build,k)&&Number.isInteger(build[k])&&build[k]>=0&&build[k]<=earned)&&
    academySlots.every((k,i)=>Object.hasOwn(build,k)&&typeof build[k]==='boolean'&&(!build[k]||available[i]))&&
    costOf(build)<=earned
}
export function academyPlan(s,id){
  const roster=s.academy?unlocked(s):[]
  const entry=roster.some(d=>d.id===id)?s.academy[id]:null
  const records=roster.map(d=>s.academy[d.id])
  const best=school.lessons.map((_,i)=>validBest(entry,i))
  const earned=best.filter(Boolean).length
  const available=school.lessons.map((_,i)=>records.some(r=>validBest(r,i)))
  const build=validBuild(entry?.build,earned,available)?{...entry.build}:freshTraining()
  return {best,earned,free:earned-costOf(build),unlocked:available,build}
}
export function setAcademy(s,id,build){
  if(!academyOpen(s)||!unlocked(s).some(d=>d.id===id))return false
  const plan=academyPlan(s,id)
  if(!validBuild(build,plan.earned,plan.unlocked))return false
  s.academy??={}
  if(!plan.earned&&!academySlots.some(k=>build[k]))delete s.academy[id]
  else s.academy[id]={best:plan.best,build:{...build}}
  return true
}
export function claimLesson(s,b){
  if(!b?.lesson||b.status!=='won'||!Array.isArray(b.moves)||!b.moves.length||b.turn!==b.moves.length)return false
  const {id,index}=b.lesson
  if(b.players?.[0]?.id!==id||b.stage?.region!=='Academy')return false
  const check=startLesson(s,id,index)
  if(!check||b.moves.length>check.stage.target)return false
  for(const move of b.moves){
    if(!move||typeof move!=='object'||!act(check,move))return false
  }
  if(check.status!=='won')return false
  const {best,build}=academyPlan(s,id)
  best[index]=Math.min(best[index]||check.turn,check.turn)
  s.academy??={}
  s.academy[id]={best,build}
  return true
}
export function academyAbility(id,type,alternative=false){
  if(!alternative)return ability(id,type)
  const spec=school.alternatives[dragon(id)?.element]?.[type]
  if(!spec||!academySlots.includes(type))return null
  return {...spec,kind:effectName(spec),cost:ability(id,type).cost,description:describeEffects(spec)}
}
export const battleAbility=(p,type)=>academyAbility(p.id,type,p.training?.[type]===true)
export function applyAcademy(s,b){
  if(!b.tactical||b.stage.region==='Daily Arena'||b.lesson||b.turn||b.status!=='active')return
  for(const p of b.players){
    if(p.training||!s.academy?.[p.id])continue
    const {build}=academyPlan(s,p.id)
    if(!costOf(build)&&!academySlots.some(k=>build[k]))continue
    p.training=build
    p.max+=build.vitality*school.vitality
    p.hp+=build.vitality*school.vitality
    p.atk+=build.power*school.power
  }
}
