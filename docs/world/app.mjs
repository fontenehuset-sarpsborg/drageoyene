var Fe=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var f2=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function bp(n){let{trigger:e,amount:t}=mu(n).passive;return d2[e](t)}var Rt,pu,mu,d2,gu=Fe(()=>{Rt=(n,e,t,i,r,s,o,a)=>({role:n,hp:e,atk:t,hpStep:i,atkStep:r,passive:{name:s,trigger:o,amount:a}}),pu={enemy:{healthBase:120,powerBase:25,healthWeight:.68,powerWeight:.66},roles:{Bruiser:"Trade blows and stay in the fight.",Tank:"Switch in to absorb dangerous hits.",Assassin:"Pick a target and finish it before it strikes back.",Healer:"Restore injured teammates while fighting.",Mage:"Build focus for heavy elemental hits.",Controller:"Disrupt enemy attacks and limit their damage."},species:{ember:Rt("Bruiser",116,24,6,1,"Last Ember","grit",22),brook:Rt("Healer",104,23,5,1,"Spring Tide","aid",14),fern:Rt("Tank",168,17,9,1,"Stone Shell","armor",18),kite:Rt("Assassin",72,43,3,2,"Live Wire","ambush",12),cinder:Rt("Tank",161,20,8,1,"Copper Guard","opening",40),opal:Rt("Mage",96,31,4,2,"Moon Lens","magic",20),thicket:Rt("Bruiser",146,26,7,1,"Antler Rush","heavy",18),aurora:Rt("Mage",103,32,5,2,"Polar Lights","highMagic",26),star:Rt("Mage",113,34,4,2,"Solar Crown","sun",18),sunroot:Rt("Healer",132,22,6,1,"Bloom Chorus","chorus",8),skytide:Rt("Controller",128,24,6,1,"Cloud Veil","dampen",35),jade:Rt("Bruiser",149,28,7,1,"River Rush","flow",16),puff:Rt("Controller",127,19,6,1,"Bubble Screen","mist",28),sprig:Rt("Assassin",83,34,4,2,"Briar Ambush","prey",25),flint:Rt("Bruiser",142,27,7,1,"Fault Line","breaker",18),ribbon:Rt("Assassin",79,38,3,2,"Slipstream","clean",15),coral:Rt("Healer",116,25,5,1,"Rescue Chime","rescue",20),acorn:Rt("Tank",177,19,9,1,"Curl Up","curl",32),candle:Rt("Mage",91,30,4,2,"Long Wick","evenMagic",30),squall:Rt("Controller",135,25,7,1,"Wind Shear","shear",35),glacier:Rt("Tank",186,20,9,1,"Ice Bastion","ice",27),orchid:Rt("Healer",119,26,6,1,"Dew Mist","dew",7),comet:Rt("Assassin",88,40,3,2,"Meteor Chase","finish",30),eclipse:Rt("Controller",137,28,6,1,"Moonshadow","eclipse",45)}},mu=n=>pu.species[n.split("~")[0]],d2={grit:n=>"Deal "+n+"% more damage at half health or less.",aid:n=>"Spells restore "+n+" HP to the most injured teammate.",armor:n=>"Take "+n+"% less damage from direct hits.",ambush:n=>"Deal "+n+"% more damage to a full-health foe.",opening:n=>"Take "+n+"% less damage while at full health.",magic:n=>"Spells deal "+n+"% more damage.",heavy:n=>"Deal "+n+"% more damage to a foe with higher current HP.",highMagic:n=>"Spells deal "+n+"% more damage above half health.",sun:n=>"Deal "+n+"% more damage on strong elemental hits.",chorus:n=>"Spells restore "+n+" HP to each living teammate.",dampen:n=>"Cut strong elemental hits against you by "+n+"%.",flow:n=>"Deal "+n+"% more damage while above half health.",mist:n=>"Cut incoming hits by "+n+"% while above half health.",prey:n=>"Deal "+n+"% more damage to injured foes above half health.",breaker:n=>"Deal "+n+"% more damage to foes with higher max HP.",clean:n=>"Deal "+n+"% more damage while at full health.",rescue:n=>"On hit, restore "+n+" HP to the most injured teammate at half health or less.",curl:n=>"Take "+n+"% less damage at half health or less.",evenMagic:n=>"Spells deal "+n+"% more damage in neutral matchups.",shear:n=>"Cut incoming spells by "+n+"%.",ice:n=>"Take "+n+"% less damage from foes with lower max HP.",dew:n=>"Every hit restores "+n+" HP to the most injured teammate.",finish:n=>"Deal "+n+"% more damage to foes at half health or less.",eclipse:n=>"Cut incoming hits by "+n+"% on power turns."}});var _p,vM,bM,Mp=Fe(()=>{_p={xp:10,pools:[[{id:"guard",title:"Stand firm",description:"Use Guard and win.",moves:["guard"]},{id:"switch",title:"Fresh wings",description:"Switch dragons and win.",moves:["switch"]},{id:"tag",title:"Wingmates",description:"Use a Tag Strike and win.",moves:["tag"]}],[{id:"technique",title:"First spark",description:"Cast a technique and win.",moves:["technique"]},{id:"skill",title:"Signature style",description:"Use a signature attack and win.",moves:["skill"]},{id:"ultimate",title:"At full power",description:"Cast an ultimate and win.",moves:["ultimate"]}],[{id:"relay",title:"Pass the torch",description:"Use both a technique and a Tag Strike to win.",moves:["technique","tag"]},{id:"closing",title:"Closing flourish",description:"Make a signature or ultimate your winning move.",finish:["skill","ultimate"]},{id:"handoff",title:"Changing tides",description:"Switch dragons and use a signature attack to win.",moves:["switch","skill"]},{id:"safe",title:"Safe passage",description:"Use Guard and win with all three dragons alive.",moves:["guard"],survive:!0}]]},vM=10080*60*1e3,bM=Date.UTC(1970,0,5)});var wp=Fe(()=>{yu()});var p2,Pt,Sp,xu,vu=Fe(()=>{p2={ember:[[71,44,48,58,23,66],[78,39,51,53,24,65],[80,36,51,52,23,64]],brook:[[76,43,59,53,33,64],[82,40,64,50,28,58],[85,41,63,54,30,57]],fern:[[77,43,53,55,30,63],[79,42,55,54,30,62],[83,42,56,53,30,60]],kite:[[79,48,63,53,35,58],[82,46,63,52,37,55],[87,47,68,50,36,54]],cinder:[[74,47,51,56,24,60],[78,48,54,55,22,60],[81,48,55,55,23,61]],opal:[[74,31,59,55,31,80],[79,36,60,56,29,77],[83,38,61,56,28,75]],thicket:[[77,43,52,55,28,69],[79,41,53,54,27,68],[80,39,54,53,27,72]],aurora:[[77,43,55,55,29,60],[80,35,57,53,27,64],[82,30,58,53,29,63]],star:[[71,41,50,54,34,74],[76,39,52,53,32,74],[77,35,54,54,33,73]],sunroot:[[72,42,52,57,24,76],[74,41,54,58,31,75],[78,40,57,58,31,76]],skytide:[[77,42,65,53,30,69],[81,42,66,51,33,73],[81,34,67,50,30,70]],jade:[[78,47,56,54,26,55],[81,44,56,54,28,55],[83,44,58,55,29,56]],puff:[[70,49,51,58,29,66],[78,44,53,56,26,64],[80,42,56,56,26,64]],sprig:[[75,43,55,56,29,49],[77,39,57,55,31,51],[80,40,58,54,30,48]],flint:[[72,43,54,54,30,54],[74,42,54,54,29,55],[78,41,56,54,29,54]],ribbon:[[80,49,64,55,33,54],[81,47,64,54,33,53],[85,46,64,53,32,56]],coral:[[75,41,57,54,30,62],[81,35,61,52,27,66],[83,38,61,52,28,63]],acorn:[[72,36,51,51,30,63],[77,36,53,52,29,65],[80,37,54,52,31,65]],candle:[[60,49,50,64,33,75],[68,44,53,60,33,73],[70,41,54,59,35,72]],squall:[[78,47,59,56,30,71],[80,44,59,55,29,73],[82,35,61,55,27,70]],glacier:[[76,46,53,55,29,66],[79,44,54,54,29,65],[84,41,55,53,29,64]],orchid:[[77,39,56,56,28,76],[81,34,58,55,28,73],[84,34,58,54,30,69]],comet:[[78,47,62,52,31,48],[80,45,62,52,29,47],[83,44,63,52,36,44]],eclipse:[[76,48,56,56,28,71],[78,44,56,55,27,70],[80,36,58,52,27,70]]},Pt=(n,e)=>p2[n][e].map(t=>t/100),Sp=["Common","Uncommon","Rare","Epic","Legendary"],xu={ember:[0,"Cinder bars","Rosefire",-30,"#fff27a",...Pt("ember",1),4.7],brook:[0,"Tide pearls","Deepwater",34,"#aeffff",...Pt("brook",1),3.6],fern:[0,"Fern veins","Autumn",-46,"#ffef91",...Pt("fern",1),3.1],kite:[1,"Thunder forks","Volt blue",-56,"#fffb98",...Pt("kite",1),5.7],cinder:[1,"Forge plates","Brass",27,"#fff4b0",...Pt("cinder",1),3.3],opal:[2,"Lunar crescents","Orchid ice",66,"#ffe8ff",...Pt("opal",1),3.7,"Pearl orbit"],thicket:[2,"Blossom rings","Redwood",-32,"#ffadcc",...Pt("thicket",1),2.8,"Petal orbit"],aurora:[3,"Peacock eyes","Borealis",-97,"#87fffd",...Pt("aurora",1),4.2,"Aurora crest"],star:[4,"Solar flares","White flame",-43,"#ffffca",...Pt("star",1),4.9,"Solar crown"],sunroot:[1,"Sun petals","Wild lilac",-88,"#ffeffc",...Pt("sunroot",1),3.2],skytide:[3,"Cloud spirals","Dusk",53,"#fff5bb",...Pt("skytide",1),3.5,"Cloud crest"],jade:[4,"Crystal facets","Royal sapphire",60,"#ffe997",...Pt("jade",1),3.9,"Jade crown"],puff:[0,"Bubble rings","Raspberry mist",141,"#efffff",...Pt("puff",1),3.8],sprig:[0,"Vine curls","Maple blush",-112,"#f0ff92",...Pt("sprig",1),4.2],flint:[1,"Fault lines","Blue basalt",-152,"#ffca69",...Pt("flint",1),2.7],ribbon:[1,"Kite knots","Seafoam",-107,"#fff5ac",...Pt("ribbon",1),5.9],coral:[2,"Shell fans","Lagoon",-52,"#ffdbbe",...Pt("coral",1),3.9,"Reef orbit"],acorn:[2,"Oak scales","Mulberry",-68,"#d8ff8f",...Pt("acorn",1),2.6,"Amber orbit"],candle:[1,"Wax drops","Ice lantern",159,"#fff4af",...Pt("candle",1),4.6],squall:[2,"Gale chevrons","Rose thunder",91,"#fff575",...Pt("squall",1),3.4,"Voltage orbit"],glacier:[3,"Frost spires","Polar violet",72,"#dbffff",...Pt("glacier",1),2.9,"Rime crest"],orchid:[3,"Orchid masks","Sunset garden",-83,"#ffb4ef",...Pt("orchid",1),3.7,"Bloom crest"],comet:[4,"Meteor trails","Ghost fire",-153,"#ffe981",...Pt("comet",1),5.1,"Meteor crown"],eclipse:[4,"Moon sigils","Crimson dusk",105,"#ffe899",...Pt("eclipse",1),3.8,"Lunar crown"]}});var Tp,ts,HM,GM,WM,ZM,yu=Fe(()=>{gu();Mp();wp();vu();Tp=[["Nest",0,0],["Ember Den",30,0],["Tide Hall",35,1],["Root Grove",40,2],["Storm Spire",50,3],["Forge",60,4],["Watchtower",75,5]],ts={identity:pu,dailyTeam:{ember:[106,22],brook:[112,20],fern:[126,18]},collection:{pageSize:8,families:[{id:"first",name:"First Flight",members:["ember","brook","fern","kite"],coins:30,food:12},{id:"roots",name:"Sunlit Roots",members:["ember","fern","sunroot"],coins:30,food:14},{id:"shallows",name:"Reed Pool",members:["brook","puff","sprig"],coins:40,food:16},{id:"forge",name:"Ember Forge",members:["cinder","flint","candle"],coins:55,food:20},{id:"gale",name:"Wind Riders",members:["kite","ribbon","squall","skytide"],coins:65,food:24},{id:"reef",name:"Crystal Reef",members:["opal","coral","jade"],coins:75,food:28},{id:"bloom",name:"Old Canopy",members:["thicket","acorn","orchid"],coins:75,food:28},{id:"polar",name:"Polar Night",members:["aurora","glacier","eclipse"],coins:90,food:32},{id:"stars",name:"Star Seekers",members:["star","comet","jade","eclipse"],coins:120,food:40}]},journey:{week:_p,levelXP:100,ranks:["Deckhand","Scout","Wayfinder","Cloud Rider","Navigator","Pathfinder","Sky Captain","Star Seeker","Windcaller","Windfarer"],chapters:[{title:"First Light",intro:"I\u2019m Mira. My compass went dark in the storm. Let\u2019s feed your crew and look for its first spark on Reed Beach.",tasks:[["beach","A spark in the sand","Win at Reed Beach.","wins",1,"map",40,20,0],["meal","A hungry friend","Feed any dragon one meal.","meals",1,"care",30,0,8],["farm","Roots in Tidehaven","Build a Farm on your island.","farms",1,"buildings",30,15,0]]},{title:"Ember Trail",intro:"That spark points inland. A warm den will keep our little ones safe while we search Ember Cave.",tasks:[["grow","Growing wings","Raise a dragon to level 2.","level",2,"care",30,0,12],["den","A roof for the crew","Build any elemental habitat.","dens",1,"buildings",30,25,0],["cave","Follow the embers","Clear the first three expeditions.","wins",3,"map",40,30,0]]},{title:"The Reef Bell",intro:"Hear that bell under the waves? Jadestream guards the second spark. Train at the Academy before taking on Mist Reef.",tasks:[["school","School on the shore","Build the Dragon Academy.","school",1,"buildings",30,20,0],["practice","A lesson in courage","Complete one Academy lesson.","lessons",1,"academy",40,0,16],["reef","Ring the bell","Defeat Jadestream at Mist Reef.","wins",4,"map",50,40,0]]},{title:"Through the Canopy",intro:"The compass points to a green flame. Claim Cinder Ridge and follow the old roots to Starflare\u2019s temple.",tasks:[["ridge","A wider horizon","Unlock Cinder Ridge.","ridge",1,"islands",40,35,0],["upgrade","Room to grow","Upgrade a building to level 2.","buildingLevel",2,"upgrade",40,0,18],["temple","The hidden flame","Defeat Starflare at Root Temple.","wins",8,"map",50,45,0]]},{title:"Northern Lights",intro:"We\u2019ve found a trail of stars above the trees. We need a strong flier to cross the clouds at Aurora Peak.",tasks:[["adult","A seasoned flier","Raise a dragon to level 12.","level",12,"care",40,0,24],["stars","Read the sky","Earn 18 campaign stars.","stars",18,"stars",50,40,0],["peak","Into Northsail","Reach and clear Aurora Peak.","wins",9,"map",50,50,0]]},{title:"The Last Beacon",intro:"One spark left. We\u2019ll need every lesson and the light from a hidden vault to guide Eclipsewing home.",tasks:[["scholar","All three arts","Clear all three Academy lessons.","lessons",3,"academy",50,0,30],["vault","Beyond the chart","Win any hidden trial.","trials",1,"trial",60,50,0],["beacon","Light the beacon","Win the Sky Guardian expedition.","wins",12,"map",70,60,0]]}],ending:"The compass shines again. Every dragon can follow its light home. Keep the helm, Keeper. The next chart is yours to draw.",side:[["pair","Two of a kind","Start a pair in the Nest.","pairs",1,"nest",30,15,0],["hatch","A little miracle","Hatch your first dragon.","hatched",1,"nest",40,0,20],["wild","Wild at heart","Hatch a Wild dragon.","wild",1,"wild",40,25,0],["friend","My favorite","Star a friend in the Sanctuary.","favorite",1,"sanctuary",20,0,8],["decor","Make it yours","Place a decoration.","decor",1,"decor",20,10,0],["twelve","A colorful crew","Discover 12 distinct species.","species",12,"book",50,35,0],["bay","The other shore","Unlock Petal Bay.","bay",1,"islands",50,45,0],["flock","Full flight","Raise three dragons to level 3.","flock",3,"care",50,0,25],["alltrials","Secrets of the isles","Win all three hidden trials.","trials",3,"trial",60,60,0]],honors:[["pilot","Reef Pilot","Win your first expedition.","wins",1,14,"#127e9b"],["bloom","Dawn Bloom","Reach Keeper level 2.","rank",2,10,"#bb4562"],["keeper","Nest Keeper","Hatch a dragon.","hatched",1,7,"#9254bc"],["sage","Academy Sage","Master all three lessons.","lessons",3,12,"#266cba"],["pioneer","Isle Pioneer","Reach Keeper level 5.","rank",5,0,"#149775"],["aurora","Aurora Rider","Reach Keeper level 7.","rank",7,2,"#ae5b2f"],["voyager","Sky Warden","Defeat Eclipsewing.","wins",12,8,"#813390"],["crown","Star Crown","Earn all 36 campaign stars.","stars",36,11,"#c98213"],["legend","Windfarer","Reach Keeper level 10.","rank",10,4,"#c43b28"],["elder","Dragon Elder","Raise a dragon to level 20.","level",20,9,"#008879"],["master","Eclipse Master","Complete all 12 Master expeditions.","master",12,3,"#534dba"],["zenith","Zenith","Earn all 36 Master stars.","masterStars",36,13,"#a95027"]]},genetics:{odds:{"00":[80,16,3,.9,.1],"01":[58,30,9,2.5,.5],"02":[30,40,25,4,1],"03":[20,35,30,12,3],"04":[10,25,35,22,8],11:[28,50,17,4,1],12:[14,40,35,9,2],13:[7,27,41,20,5],14:[3,17,37,33,10],22:[0,15,60,22,3],23:[0,9,41,42,8],24:[0,4,31,50,15],33:[0,0,20,65,15],34:[0,0,12,53,35],44:[0,0,5,35,60]},mutations:{"Alternate color":15,"Rare markings":8,"Special horns":5,"Unique wings":3,"Elemental aura":2,Albino:.5,Prismatic:.1},inheritancePoints:25,legendaryPoints:1,guaranteeAt:20,rewardStars:36,hpBonus:[0,2,4,6,8],atkBonus:[0,0,1,1,2],nicknameLimit:20},care:{beds:[1,2,3],secondHabitatWins:4,farmWins:[0,4,8],startFood:16,meals:4,serving:[4,6,8,10,12,14,16,18,21,24,27,30,34,38,42,46,50,54,60],yieldPercent:[100,125,150],crops:[{name:"Rubyberries",level:1,minutes:3,coins:0,food:8},{name:"Sungrain",level:2,minutes:10,coins:6,food:24},{name:"Moonplums",level:3,minutes:30,coins:15,food:48}]},land:{regions:[["Tidehaven",0,0,470,512],["Cinder Ridge",100,4,1250,276],["Petal Bay",180,8,1190,714]],millBonus:8,goods:[...Tp.map((n,e)=>[...n,e===6?2:3,e===6?2:3,"Buildings",e]),["Market",25,0,3,2,"Buildings",9],["Windmill",55,2,3,3,"Buildings",16],["Dragon Fountain",30,1,2,2,"Decor",10],["Blossom Tree",15,0,2,2,"Decor",12],["Amethyst",20,2,2,2,"Decor",13],["Lantern",6,0,1,1,"Decor",14],["Garden Fence",8,0,2,1,"Decor",15],["Sun Guardian",120,8,3,3,"Decor",17],["Ancient Arch",45,3,3,2,"Decor",11],["Brush",10,0,2,2,"Obstacle",7],["Boulders",25,0,2,2,"Obstacle",8],["Ruins",50,0,2,2,"Obstacle",11],["Farm",25,0,3,3,"Buildings",18],["Dragon Academy",60,1,3,3,"Buildings",21]]},academy:{building:20,power:1,vitality:6,recovery:2,alternatives:{Fire:{technique:{name:"Smoke Screen",scale:1.02,weaken:.38,counters:1},skill:{name:"Phoenix Feather",scale:1.52,heal:19,expose:.18},ultimate:{name:"Forge Heart",scale:2.05,heal:26,weaken:.42,counters:2}},Water:{technique:{name:"Brine Fang",scale:1.2,expose:.12},skill:{name:"Riptide Spear",scale:1.83,expose:.27},ultimate:{name:"Tidal Lance",scale:2.49,expose:.32,refund:1}},Nature:{technique:{name:"Nectar Sip",scale:1.03,heal:12},skill:{name:"Snaring Vines",scale:1.48,freeze:!0},ultimate:{name:"Briar Storm",scale:2.36,burn:8,ticks:2,expose:.24}},Storm:{technique:{name:"Rain Charm",scale:1.04,heal:10},skill:{name:"Chain Spark",scale:1.56,burn:6,ticks:2,refund:1},ultimate:{name:"Thunder Ward",scale:2,freeze:!0,heal:19}}},student:{hp:100,atk:20},lessons:[{name:"Element Relay",objective:"Mark a rival, then trigger a combo with Tag Strike.",target:4,minTurns:4,hp:220,atk:10,focus:0},{name:"Break the Cage",objective:"Stop Briar Cage with your signature.",target:2,minTurns:2,hp:360,atk:14,focus:1},{name:"Final Blow",objective:"Knock out the rival with a direct ultimate.",target:5,minTurns:4,hp:80,atk:24,focus:0}]},phaseMs:1800*1e3,removal:{Kratt:10,Stein:25},plots:Tp,buildStep:35,buildMax:3,hpBuff:6,atkBuff:2,shotMs:350,specialMs:590,powerInterval:3,powerScale:1.3,perfectFocus:2,duelHp:100,duelAtk:24,duelLimit:60,duelPoll:2200,growth:[1,5,12],evolutionMs:3e3,maxLevel:20,progression:{version:3,legacy:[1,5,8,12,15],firstFood:[8,12,20,36,42,52,66,86,88,100,116,156],replayFood:[12,14,16,20,22,24,26,30,32,36,40,48],suggested:[1,1,2,3,3,4,5,6,6,7,8,9],masterFirstCoins:120,masterReplayCoins:60,masterStarCoins:30,goals:{tag:"Use Tag Strike twice",guard:"Land a Perfect Guard",signature:"Cast two signatures",technique:"Use a technique",relay:"Switch the lead twice",ultimate:"Cast an ultimate",break:"Interrupt the guardian",survive:"Keep all three alive"}},mastery:{ranks:3,pointLevels:[2,7,12,15,20],fang:{title:"Sunfang",atk:2,threshold:.5,hunt:1.15,koFocus:1},scale:{title:"Tideguard",hp:12,bonusHeal:6,surviveHp:1},wing:{title:"Stormwing",startFocus:1,entryScale:.75,share:1}},advantageous:1.45,disadvantaged:.76,guardReduction:.42,guardHeal:8,precision:{sweepMs:1500,good:1.1,perfect:1.22,goodRadius:.17,perfectRadius:.075,centers:[.58,.71,.48,.63],feedbackMs:510},signatures:{ember:{kind:"Burning",burn:7,ticks:2},brook:{kind:"Frozen",freeze:!0},fern:{kind:"Mend",heal:20},kite:{kind:"Exposed",expose:.45},cinder:{kind:"Burning",burn:5,ticks:2,heal:7},opal:{kind:"Weakened",weaken:.3,counters:2,heal:6},thicket:{kind:"Weakened",weaken:.5,counters:2},aurora:{kind:"Exposed",expose:.25,refund:1},star:{kind:"Burning",burn:6,ticks:3},sunroot:{kind:"Mend",heal:14,refund:1},skytide:{kind:"Weakened",weaken:.35,counters:2,expose:.2},jade:{kind:"Frozen",freeze:!0,heal:6},puff:{kind:"Weakened",weaken:.65,counters:1,refund:1},sprig:{kind:"Mend",heal:12,expose:.3},flint:{kind:"Exposed",expose:.35,burn:6,ticks:1},ribbon:{kind:"Exposed",expose:.55},coral:{kind:"Mend",heal:24},acorn:{kind:"Weakened",weaken:.45,counters:1,heal:14},candle:{kind:"Burning",burn:9,ticks:1,refund:1},squall:{kind:"Weakened",weaken:.35,counters:3},glacier:{kind:"Frozen",freeze:!0,expose:.15},orchid:{kind:"Mend",heal:10,weaken:.25,counters:3},comet:{kind:"Burning",burn:12,ticks:1,expose:.25},eclipse:{kind:"Exposed",expose:.35,weaken:.5,counters:1}},abilities:{techniqueCost:1,ultimateCost:3,ultimateMs:820,techniques:{ember:{name:"Cinder Fang",scale:1.14,expose:.2},brook:{name:"Foam Guard",scale:1.06,weaken:.35,counters:1},fern:{name:"Briar Snare",scale:1.12,weaken:.25,counters:1},kite:{name:"Arc Needle",scale:1.1,burn:6,ticks:1},cinder:{name:"Copper Bash",scale:1.08,weaken:.3,counters:1},opal:{name:"Pearl Lance",scale:1.08,expose:.25},thicket:{name:"Thorn Toss",scale:1.16,expose:.15},aurora:{name:"Dawn Wind",scale:1.08,heal:9},star:{name:"Flare Lens",scale:1.04,expose:.28},sunroot:{name:"Solar Seed",scale:1.06,burn:4,ticks:2},skytide:{name:"Sail Cutter",scale:1.18,expose:.14},jade:{name:"Jade Coil",scale:1.12,weaken:.2,counters:2},puff:{name:"Dew Drop",scale:1.04,heal:12},sprig:{name:"Root Hook",scale:1.1,weaken:.3,counters:1},flint:{name:"Magma Bite",scale:1.12,burn:5,ticks:1},ribbon:{name:"Silk Current",scale:1.06,weaken:.22,counters:2},coral:{name:"Shell Echo",scale:1.1,expose:.23},acorn:{name:"Oak Spur",scale:1.08,expose:.24},candle:{name:"Lantern Kiss",scale:1.07,heal:10},squall:{name:"Wind Shear",scale:1.06,expose:.27},glacier:{name:"Ice Mirror",scale:1.1,heal:8},orchid:{name:"Petal Dart",scale:1.16,expose:.18},comet:{name:"Tail Sweep",scale:1.12,weaken:.27,counters:1},eclipse:{name:"Night Spark",scale:1.08,burn:5,ticks:2}},ultimates:{ember:{name:"Crown of Embers",scale:2.35,burn:10,ticks:2,expose:.2},brook:{name:"Winter Tide",scale:2.08,freeze:!0,heal:14},fern:{name:"Heart of the Grove",scale:2.12,heal:30,weaken:.35,counters:2},kite:{name:"Forked Horizon",scale:2.4,expose:.5,refund:1},cinder:{name:"Molten Aegis",scale:2.22,burn:8,ticks:2,weaken:.45,counters:1},opal:{name:"Moonlit Abyss",scale:2.2,weaken:.55,counters:2,heal:15},thicket:{name:"Ancient Grasp",scale:2.04,freeze:!0,expose:.38},aurora:{name:"Polar Tempest",scale:2.28,expose:.35,heal:18},star:{name:"Supernova",scale:2.48,burn:12,ticks:1,refund:1},sunroot:{name:"Solstice Bloom",scale:2.26,heal:25,refund:1},skytide:{name:"Eye of the Storm",scale:2.14,freeze:!0,expose:.28},jade:{name:"Emerald Maelstrom",scale:2.1,freeze:!0,weaken:.3,counters:2},puff:{name:"Fogbound Sea",scale:2.16,weaken:.6,counters:2,refund:1},sprig:{name:"Bramble Rush",scale:2.32,heal:16,expose:.34},flint:{name:"Caldera Crash",scale:2.36,expose:.4,burn:7,ticks:2},ribbon:{name:"Tempest Waltz",scale:2.3,expose:.6,weaken:.28,counters:1},coral:{name:"Song of the Deep",scale:2.06,heal:36,expose:.25},acorn:{name:"Ironwood Oath",scale:2.14,heal:24,weaken:.45,counters:2},candle:{name:"Everflame",scale:2.2,burn:9,ticks:3,heal:12},squall:{name:"Hurricane Fang",scale:2.34,weaken:.45,counters:2,refund:1},glacier:{name:"Absolute Zero",scale:2.02,freeze:!0,refund:1},orchid:{name:"Garden of Dreams",scale:2.08,freeze:!0,heal:15},comet:{name:"Orbital Blaze",scale:2.55,burn:10,ticks:1,expose:.16},eclipse:{name:"Total Eclipse",scale:2.24,expose:.5,weaken:.4,counters:2}},combos:{FireWater:{name:"Steam Burst",bonus:18},FireNature:{name:"Wildfire",burn:10,ticks:2},FireStorm:{name:"Thunderclap",expose:.55},NatureWater:{name:"Bloom",heal:24},StormWater:{name:"Static Surge",weaken:.5,counters:2},NatureStorm:{name:"Tailwind",refund:1,heal:8}}},tag:{bannerMs:500,cost:1,opener:.55,finisher:.85,knockoutFocus:1},focusMax:3,skillCost:2,skillMultiplier:1.72,switchReduction:.78,victoryBase:40,firstClearBonus:40,medalReward:20,scoreBase:1e3,scorePerTurn:22,scorePerHp:3,maxTurns:70,elements:["Fire","Water","Nature","Storm"],strong:{Fire:"Nature",Nature:"Storm",Storm:"Water",Water:"Fire"},dragons:[{id:"ember",name:"Embertail",element:"Fire",skill:"Solar Burst",color:"#ee8254",accent:"#ffcf6d",unlock:0,form:0},{id:"brook",name:"Reedwing",element:"Water",skill:"Tidal Wave",color:"#55beca",accent:"#a7f5e9",unlock:0,form:1},{id:"fern",name:"Mossback",element:"Nature",skill:"Primal Force",color:"#80b56a",accent:"#dbec9b",unlock:0,form:2},{id:"kite",name:"Galespark",element:"Storm",skill:"Thunder Trail",color:"#a89ce5",accent:"#ecdeff",unlock:1,form:3},{id:"cinder",name:"Copperhide",element:"Fire",skill:"Flame Crown",color:"#c56751",accent:"#ffd083",unlock:3,form:2},{id:"opal",name:"Pearlfin",element:"Water",skill:"Moon Current",color:"#668cd6",accent:"#d2f8ff",unlock:5,form:3},{id:"thicket",name:"Barkhorn",element:"Nature",skill:"Giant Root",color:"#557e62",accent:"#c8f3a1",unlock:7,form:0},{id:"aurora",name:"Northsail",element:"Storm",skill:"Sky Rift",color:"#9775c8",accent:"#ffb9ec",unlock:9,form:1},{id:"star",name:"Starflare",element:"Fire",skill:"Starfall",color:"#ef9c6a",accent:"#fff5ba",unlock:12,form:3},{id:"sunroot",name:"Sunroot",element:"Nature",skill:"Sun Bloom",color:"#dbab67",accent:"#edecaa",unlock:0,form:2,recipe:["ember","fern"]},{id:"skytide",name:"Skytide",element:"Storm",skill:"Cloudburst",color:"#78b7d6",accent:"#e0c6ff",unlock:6,form:1,recipe:["brook","kite"]},{id:"jade",name:"Jadestream",element:"Water",skill:"Jade Flood",color:"#53bca0",accent:"#d8ffbb",unlock:10,form:0,recipe:["fern","opal"]},{id:"puff",name:"Mistpuff",element:"Water",skill:"Bubble Barrage",color:"#62cdc9",accent:"#d0ffff",unlock:0,form:1,recipe:["ember","brook"],lore:"Mistpuff carries fresh rain in its cheeks and sneezes tiny clouds when startled."},{id:"sprig",name:"Sprigstep",element:"Nature",skill:"Briar Leap",color:"#70cb9a",accent:"#dcffab",unlock:1,form:2,recipe:["brook","fern"],lore:"A trail of curled ferns marks every shortcut Sprigstep takes through the woods."},{id:"flint",name:"Flintjaw",element:"Fire",skill:"Basalt Break",color:"#e57848",accent:"#ffba6a",unlock:3,form:0,recipe:["ember","cinder"],lore:"Flintjaw taps its heavy tail against the cliffs to hear where the lava runs."},{id:"ribbon",name:"Ribbonbolt",element:"Storm",skill:"Static Spiral",color:"#b98ee4",accent:"#ffe7ff",unlock:2,form:3,recipe:["ember","kite"],lore:"Sailors watch its fluttering horns to spot a change of wind before the sails turn."},{id:"coral",name:"Coralbell",element:"Water",skill:"Reef Chime",color:"#5f8cdb",accent:"#ffaea7",unlock:5,form:1,recipe:["brook","opal"],lore:"The shell on its tail rings at low tide to guide stranded reef fish home."},{id:"acorn",name:"Acornshield",element:"Nature",skill:"Oakwall Roll",color:"#ab6939",accent:"#cded75",unlock:7,form:2,recipe:["fern","thicket"],lore:"Acornshield curls around fallen seeds until their first roots take hold."},{id:"candle",name:"Candlewick",element:"Fire",skill:"Wick Flare",color:"#eaa447",accent:"#fff1bc",unlock:4,form:0,recipe:["cinder","fern"],lore:"On foggy nights Candlewick perches on the pier and lights the last boat in."},{id:"squall",name:"Squallfin",element:"Storm",skill:"Gale Sweep",color:"#6168ba",accent:"#fff382",unlock:6,form:3,recipe:["kite","cinder"],lore:"One sweep of its fins parts a rainstorm just long enough for the gulls to pass."},{id:"glacier",name:"Glacierune",element:"Water",skill:"Crystal Surge",color:"#85bde5",accent:"#e3ffff",unlock:9,form:1,recipe:["opal","aurora"],lore:"Each winter a new blue line freezes into its crest, recording the coldest night."},{id:"orchid",name:"Orchidveil",element:"Nature",skill:"Petal Veil",color:"#53b897",accent:"#ff9dde",unlock:8,form:2,recipe:["thicket","opal"],lore:"When its frill opens at dusk, moths gather to dance in the perfumed air."},{id:"comet",name:"Cometmane",element:"Fire",skill:"Meteor Pounce",color:"#ed5355",accent:"#ffe88b",unlock:12,form:0,recipe:["star","cinder"],lore:"Its fiery mane sheds gold sparks that drift over Tidehaven like a shower of stars."},{id:"eclipse",name:"Eclipsewing",element:"Storm",skill:"Midnight Arc",color:"#625faa",accent:"#ffdd76",unlock:11,form:3,recipe:["aurora","kite"],lore:"At midnight it stretches its wings across the bay and traces lost constellations."}].map(n=>({...n,...mu(n.id)})),atlas:{starsToReveal:6,trialFood:30,miniHp:12,miniAtk:2,bossHp:24,bossAtk:3,ward:.65,rootGuard:.8,stormFury:1.18},encounters:{threshold:.7,repeat:3,expose:.25,surgeMs:650,guardians:{ward:{name:"Riptide",window:1,scale:1.45,drain:1,hint:"Guard",element:"Water"},root:{name:"Briar Cage",window:2,scale:1.35,restore:10,hint:"Skill or Tag on Starflare",element:"Nature"},fury:{name:"Nightfall",window:1,scale:1.55,hint:"Switch or Tag",element:"Storm"}}},trials:[{name:"Sunken Vault",region:"Tidehaven",foes:["coral","puff","skytide"],hp:98,atk:24,target:15,boss:2,trial:0,coins:100},{name:"Thorn Maze",region:"Mosscrest",foes:["acorn","sunroot","orchid"],hp:175,atk:34,target:20,boss:2,trial:1,coins:160},{name:"Midnight Rift",region:"Northsail",foes:["glacier","squall","comet"],hp:245,atk:45,target:25,boss:2,trial:2,coins:220}],masterStages:[["Glasswater","puff sprig flint",218,43,22,10,60,156,"tag"],["Thunder Bay","aurora ribbon coral",226,45,23,10,66,182,"guard"],["Ashen Keep","candle jade cinder",231,46,25,11,72,208,"signature","mini"],["Tidal Crown","opal comet jade",250,47,24,12,80,234,"break","ward"],["Thornwatch","orchid acorn kite",256,49,25,12,86,254,"technique"],["Moon Garden","coral ember thicket",268,50,26,13,94,280,"relay"],["Blazing Grove","sunroot squall glacier",279,51,27,14,100,304,"ultimate","mini"],["Solar Thorn","ribbon opal star",290,52,27,15,108,336,"break","root"],["Frostline","glacier sprig squall",298,53,27,15,116,358,"signature"],["Falling Stars","star comet candle",300,55,26,16,124,390,"survive"],["Storm Citadel","skytide fern aurora",314,57,29,17,132,414,"tag","mini"],["Last Eclipse","jade star eclipse",326,59,30,18,148,480,"break","fury"]].map(([n,e,t,i,r,s,o,a,c,l],h)=>({name:n,foes:e.split(" "),hp:t,atk:i,target:r,level:s,food:o,firstFood:a,goal:c,master:h,region:["Tidehaven","Mosscrest","Northsail"][Math.floor(h/4)],...l?{trait:l,boss:2}:{}})),stages:[{name:"Reed Beach",region:"Tidehaven",foes:["brook","fern","ember"],hp:25,atk:15,target:7},{name:"Wind Pass",region:"Tidehaven",foes:["kite","fern","puff"],hp:53,atk:16,target:12},{name:"Ember Cave",boss:2,trait:"mini",region:"Tidehaven",foes:["ember","fern","flint"],hp:68,atk:21,target:13},{name:"Mist Reef",boss:2,trait:"ward",region:"Tidehaven",foes:["brook","kite","jade"],hp:86,atk:25,target:16},{name:"Verdant Ridge",region:"Mosscrest",foes:["fern","cinder","ribbon"],hp:102,atk:26,target:17},{name:"Pearl Strait",region:"Mosscrest",foes:["opal","kite","ember"],hp:123,atk:28,target:19},{name:"Scorched Woods",boss:2,trait:"mini",region:"Mosscrest",foes:["cinder","thicket","brook"],hp:144,atk:31,target:20},{name:"Root Temple",boss:2,trait:"root",region:"Mosscrest",foes:["thicket","fern","star"],hp:166,atk:34,target:22},{name:"Aurora Peak",region:"Northsail",foes:["aurora","kite","cinder"],hp:178,atk:36,target:22},{name:"Moon Lake",region:"Northsail",foes:["opal","aurora","thicket"],hp:197,atk:39,target:24},{name:"Stargate",boss:2,trait:"mini",region:"Northsail",foes:["star","opal","cinder"],hp:218,atk:43,target:25},{name:"Sky Guardian",boss:2,trait:"fury",region:"Northsail",foes:["thicket","aurora","eclipse"],hp:241,atk:46,target:27}]},HM=ts.genetics,GM=ts.mastery,WM=ts.abilities,ZM=ts.academy});var ca,m2,Ap,tt,He,ns=Fe(()=>{yu();vu();gu();ca=Object.freeze([...Sp]),m2={voltclaw:["Voltclaw",0,"Assassin","Forked Spark","Live Current","The first hit deals 12% more damage."],ashdrift:["Ashdrift",0,"Controller","Drifting Haze","Soft Landing","Reduce the first hit taken by 10%."],cinderwing:["Cinderwing",1,"Bruiser","Coal Fan","Afterburn","A successful spell leaves a 4 HP burn for two turns."],duskfire:["Duskfire",2,"Mage","Black Flame","Last Light","Spells deal 18% more damage against a burning target."],nightveil:["Nightveil",0,"Controller","Ghostlight","Cold Shadow","Reduce incoming spell damage by 10%."],wraith:["Wraith",3,"Controller","Veil of Mists","Fade Away","The first strike below half health deals 40% less damage."],sunburst:["Sunburst",2,"Mage","Arc Flash","Solar Flare","A full focus bar boosts spell damage by 18%."],tempest:["Tempest",2,"Controller","Charged Cloud","Static Fog","A marked rival deals 18% less damage."],nightbolt:["Nightbolt",3,"Assassin","Silent Bolt","Night Hunt","Deal 24% more damage to a rival below half health."],brine:["Brinespark",1,"Healer","Salt Surge","Conductivity","When a spell lands, restore 8 HP to the weakest ally."],briar:["Briarthorn",2,"Tank","Thorn Ward","Backlash","Reflect 8 HP on the first direct hit each turn."],umbra:["Umbracrown",4,"Mage","Total Eclipse","Crown of Dusk","Spells against marked foes deal 25% more damage and restore 12 HP."],dew:["Dewdrop",0,"Healer","Dew Kiss","First Sip","The first heal on a wounded ally restores 5 extra HP."],soot:["Sootpaw",0,"Bruiser","Cinder Swipe","Warm Pads","Striking a burning rival restores 4 HP."],thimble:["Thimblethorn",1,"Tank","Burr Wall","Snag","The first rival to strike this dragon loses 6 HP."],glass:["Glasswing",1,"Assassin","Prism Cut","Fine Edge","Strikes deal 15% more damage to rivals at full HP."],nettle:["Nettlespark",1,"Bruiser","Stinging Lash","Static Barbs","After taking a spell hit, the next strike deals 9 extra damage."],moth:["Sunmoth",2,"Mage","Lantern Dust","Sunspots","Spells against marked rivals restore 10 focus."],bell:["Bellfrost",2,"Healer","Chime of Ice","Clear Note","Healing a marked ally also removes the mark."],hook:["Galehook",2,"Assassin","Scythe Dive","Crosswind","The first strike after switching in deals 20% more damage."],fox:["Foxfire",2,"Controller","Phantom Trail","Decoy","The first time a rival marks this dragon, that rival is also marked."],amber:["Amberkeep",3,"Tank","Resin Guard","Hardening","Each hit taken reduces the next hit by 5%, up to 20%. Switching out resets the reduction."],lace:["Moonlace",3,"Healer","Silver Thread","Moon Pool","Healing another dragon also restores 12 HP to Moonlace."],rime:["Rimefang",3,"Bruiser","Hail Bite","Cold Snap","The first strike below half HP deals 24 extra damage."],dawn:["Dawnchorus",4,"Healer","Morning Song","First Light","Once per battle, when an ally falls below half HP and survives, restore 25 HP to that ally."],solstice:["Solstice",4,"Tank","Sunwheel","Longest Day","Once per battle, a hit that would knock out Solstice leaves it at 1 HP."]},Ap=[["ember","Fire",106,"","Banked heat","Attack","One of the two flame keepers in your first nest."],["brook","Water",103,"","River sense","HP","A spring healer in your first nest."],["fern","Nature",110,"","Thick hide","HP","A guardian from the first grove in your nest."],["voltclaw","Electric",108,"","Quick paws","Attack","The striped hunter in your first nest."],["ashdrift","Smoke",104,"ember brook","Soft wings","HP","Cool a flame with river water. Catch the smoke before it clears."],["cinderwing","Fire Smoke",133,"ember ember","Hot ash","Attack","Bring together two different Embertails. One flame smoulders inside the other."],["duskfire","Fire Dark",159,"ember cinderwing","Night sight","Attack","Return the smoky flame to a pure flame. The embers turn black."],["nightveil","Dark",111,"ashdrift duskfire","Silent flight","Attack","Let pure smoke smother the last light in a black flame."],["wraith","Smoke Dark",198,"ashdrift nightveil","Mist walker","HP","Give the drifting smoke a shadow of its own."],["sunburst","Fire Electric",163,"ember voltclaw","Superheated","Attack","Send a striped hunter\u2019s spark through a living flame."],["tempest","Smoke Electric",155,"ashdrift voltclaw","Cloud runner","Attack","Charge a cloud of pure smoke with the striped hunter."],["nightbolt","Dark Electric",202,"nightveil voltclaw","Silent strike","Attack","Send a spark through the blue ghost flame of the night."],["brine","Water Electric",129,"brook voltclaw","Salt scales","HP","A river healer and a striped hunter cross paths in the surf."],["briar","Nature Dark",166,"fern nightveil","Barbed hide","HP","Grow thorns where the forest meets the blue ghost flame."],["umbra","Dark Smoke Electric",248,"wraith nightbolt","Eclipse bearer","Attack","Bind the ghost of the mist to the lightning that hunts after dusk."],["kite","Storm",131,"brook tempest","Tailwind","Attack","Rain falls when a river meets a charged cloud. Follow the wind."],["cinder","Fire Earth",139,"ember ashdrift","Copper scales","HP","Temper glowing ash in the heat of an Embertail."],["opal","Water Light",161,"brook brine","Pearl scales","HP","Let a river healer wash the salt from a charged pearl."],["thicket","Nature Earth",165,"fern sunroot","Rooted","HP","Return the sun-warmed roots to the first grove to grow a horned oak."],["aurora","Storm Light",207,"kite opal","Polar wind","Attack","Carry the light of a pearl into a thundercloud."],["star","Fire Light",246,"sunburst aurora","Starlight","Attack","Bring the sun\u2019s electric flare to the northern lights."],["sunroot","Nature Fire",134,"ember fern","Sun fed","HP","Warm the forest guardian with a little living fire."],["skytide","Water Storm",194,"brook kite","Rain caller","HP","Lift river water on the wings of a storm."],["jade","Water Nature",242,"brook orchid","Jade scales","HP","Bathe the dusk orchid in the first river until its scales turn to jade."],["puff","Water Smoke",105,"brook ashdrift","Bubble breath","Attack","Send smoke back over the river until it becomes a fine mist."],["sprig","Nature Water",108,"brook fern","Spring step","Attack","Water the first grove to wake its smallest sprout."],["flint","Earth Fire",137,"ember cinder","Basalt hide","HP","Heat the copper guardian in a pure flame until the rocks split."],["ribbon","Storm Fire",132,"ember kite","Wind dancer","Attack","Let the storm catch a flame and pull it into a ribbon."],["coral","Water Light",158,"brook opal","Reef call","HP","A river healer can make a moon pearl ring like a bell."],["acorn","Nature Earth",164,"fern thicket","Oak plates","HP","Bring the horned oak back to its first grove for shelter."],["candle","Fire Nature",130,"cinder fern","Wax coat","HP","A copper spark and leaves can keep a tiny flame alive."],["squall","Storm Earth",168,"kite cinder","Gust rider","Attack","Let a storm catch the edge of a copper shell."],["glacier","Ice Light",199,"opal aurora","Glacial shell","HP","Chill a moon pearl under the northern lights."],["orchid","Nature Light",201,"thicket opal","Night bloom","HP","A horned tree flowers when a moon pearl opens."],["comet","Fire Earth Light",252,"star cinder","Meteor core","Attack","Wrap a burning star in copper and cast it across the sky."],["eclipse","Storm Dark Light",255,"aurora kite","Night sky","HP","Fold the northern lights back into their first storm."],["dew","Water Nature",103,"sprig puff","Morning mist","HP","Catch a bead of river mist on the smallest sprout."],["soot","Fire Smoke",110,"candle ashdrift","Coal paws","Attack","Blow a soft cloud of ash over a tiny candle flame."],["thimble","Nature Earth",135,"acorn sprig","Burr shell","HP","Tuck a sprout under the round shield of an acorn."],["glass","Ice Earth",138,"flint glacier","Obsidian edge","Attack","Strike a flint against a glacier to cut a wing of glass."],["nettle","Nature Electric",131,"briar voltclaw","Prickly vines","Attack","Send the striped hunter\u2019s spark down a thorny briar."],["moth","Light Nature",157,"dew candle","Sun dust","Attack","A dewdrop catches a candle\u2019s glow. Something stirs in the leaves."],["bell","Water Ice",160,"coral glass","Frozen chime","HP","Ring a coral bell with the edge of a glass wing."],["hook","Storm Fire",166,"ribbon squall","Hooked tail","Attack","Let a squall curl a bright ribbon into a hook."],["fox","Smoke Dark",162,"soot nightveil","False trail","HP","Follow sooty paw prints into the night veil. Three lights lead you astray."],["amber","Earth Nature Electric",204,"thimble nettle","Amber plates","HP","Seal a stinging nettle in the resin of a thimble-shaped burr."],["lace","Light Dark",196,"moth fox","Silk mantle","HP","Guide a sunlit moth towards the fox\u2019s three ghost lights."],["rime","Ice Storm",206,"bell hook","Frost bite","Attack","Swing a frozen bell from the hook of a gale. Listen for the crack of hail."],["dawn","Nature Light",244,"lace amber","Song feathers","HP","Drape moonlit lace over an amber keep. The first note wakes the forest."],["solstice","Ice Light Storm",254,"dawn rime","Sun disc","HP","Let the dawn chorus reach the fangs of winter. The sun holds still above the ice."]],tt=Object.freeze(Ap.map(n=>n[0])),He=Object.freeze(Object.fromEntries(Ap.map(([n,e,t,i,r,s,o],a)=>{let c=ts.dragons.find(T=>T.id===n),[l,h,f,d,p,y]=c?[c.name,xu[n][0],c.role,c.skill,c.passive.name,bp(n)]:m2[n],m=Object.freeze(i?i.split(" "):[]),g=Object.freeze(e.split(" ")),u={Tank:.69,Bruiser:.57,Controller:.53,Mage:.41,Healer:.54,Assassin:.35}[f],v=(h+1)*(s==="HP"?4:1),b=Math.round(2*t*u)+(s==="HP"?v:0),x=Math.round(t*(1-u)/2)+(s==="Attack"?v:0);return[n,Object.freeze({id:n,no:a+1,name:l,tier:h,rarity:ca[h],elements:g,role:f,skill:d,trait:r,traitStat:s,traitBonus:v,passive:p,effect:y,power:t,hp:b,attack:x,parents:m,hint:o})]})))});function g2(n,e){return!Os.has(n)||!Os.has(e)?null:bu.get(Cp(n,e))??null}function Mu(){return{version:2,roster:_u.map((e,t)=>({id:t+1,species:e,parents:[],generation:0}))}}function Ep(n,e){if(!Number.isSafeInteger(e)||e<1||e>n.roster.length)return null;let t=n.roster[e-1];return t?.id!==e||!Os.has(t.species)||!Number.isSafeInteger(t.generation)||t.generation<0?null:t}function Su(n,e,t){if(!wu(n)||e===t)return null;let i=Ep(n,e),r=Ep(n,t);if(!i||!r)return null;let s=g2(i.species,r.species);return s?{id:n.roster.length+1,species:s,parents:[Math.min(e,t),Math.max(e,t)],generation:1+Math.max(i.generation,r.generation)}:null}function Lp(n,e,t){let i=Su(n,e,t);if(!i)return null;let{species:r}=i;return{species:r,fresh:!n.roster.some(s=>s.species===r),reason:He[r].hint}}function Rp(n,e,t){let i=Su(n,e,t);return i?{version:2,roster:[...n.roster,i]}:null}function Tu(n,e){if(!wu(n))return null;let t=new Map;for(let o of n.roster){t.has(o.species)||t.set(o.species,[]);let a=t.get(o.species);a.length<2&&a.push(o.id)}let i=e===void 0?tt.find(o=>!t.has(o)):e;if(!Os.has(i)||t.has(i))return null;let r=new Set;function s(o){if(r.has(o))return null;r.add(o);let[a,c]=He[o].parents;if(!a||!c)return null;let l=t.get(a)?.[0];if(!l)return s(a);let h=t.get(c)?.[a===c?1:0];return h?{parents:[l,h],species:o,goal:i}:s(c)}return s(i)}function Pp(n){let e=Mu();try{let t=typeof n=="string"?JSON.parse(n):n;if(!wu(t))return e;for(let i of e.roster){let r=t.roster[i.id-1];if(r?.id!==i.id||r.species!==i.species||!Array.isArray(r.parents)||r.parents.length)return e}for(let i=_u.length;i<t.roster.length;i++){let r=t.roster[i];if(r?.id!==i+1||!Array.isArray(r.parents)||r.parents.length!==2)break;let s=Su(e,r.parents[0],r.parents[1]);if(!s||r.species!==s.species)break;e.roster.push(s)}}catch{}return e}var _u,Os,Cp,bu,wu,Ip=Fe(()=>{ns();_u=["ember","ember","brook","fern","voltclaw"],Os=new Set(tt),Cp=(n,e)=>JSON.stringify(n<e?[n,e]:[e,n]),bu=new Map;for(let n of tt){let{parents:e}=He[n];if(!e.length)continue;let[t,i]=e,r=Cp(t,i);if(e.length!==2||!Os.has(t)||!Os.has(i)||bu.has(r))throw new Error("Invalid or duplicate family recipe for "+n);bu.set(r,n)}wu=n=>n?.version===2&&Array.isArray(n.roster)&&n.roster.length>=_u.length});function Ut(n,e=Date.now()){if(n.generation===0)return{age:2,remaining:0,lesson:!1,progress:1,duration:0};let t=n.species==="ashdrift"?12e4:x2[n.generation],i=Bp(n.lessons),r=(i&1?t/3:0)+(i&2?t/6:0),s=Math.max(0,e-n.born),o=Math.min(t,Math.max(s+r,i&2?t/2:0)),a=o>=t?2:o>=t/3?1:0;return{age:a,remaining:t-o,lesson:a<2&&!(i&1<<a),progress:o/t,duration:t}}function Au(n,e){if(!tt.includes(n)||e!==0&&e!==1)return[];let t=He[n].no*29+e*103,i=t%4,r=[kp[i]];for(t=Math.floor(t/4);r.length<(e===0?3:5);)i=(i+1+t%3)%4,r.push(kp[i]),t=Math.floor(t/3);return r}function zs(n,e=Date.now()){let t=Ml(n);if(n.goal)return Tu(t,n.goal);let i=new Set(n.roster.map(o=>o.species)),r=new Set(n.roster.filter(o=>Ut(o,e).age===2).map(o=>o.species)),s=tt.find(o=>!i.has(o)&&He[o].parents.every(a=>r.has(a)));return Tu(t,s)}function ua(n){if(!tt.includes(n))return[];let{no:e,elements:t}=He[n],i=v2[t[0]],r=Object.keys(Op).filter(o=>o!==i),s=r.splice(e%3,1)[0];return[i,s,r[Math.floor(e/3)%2]]}function wl(n,e){return!tt.includes(n)||!Number.isInteger(e)||e<0||e>3?"":e===3?"The shell cracks. Ready to hatch!":Op[ua(n)[e]][e]}function zp(n,e,t){let i=Vs(n,e,t);return i?.fresh?{parents:[Math.min(e,t),Math.max(e,t)],species:i.species,stage:0}:null}function fa(n){let e=Array.isArray(n?.roster)?n.roster:[],{roster:t}=Pp(Ml({roster:e.slice(0,y2)})),i=new Set(ha.roster.map(o=>o.species));for(let o=ha.roster.length;o<t.length;o++){let a=t[o].species;if(i.has(a)){t.length=o;break}i.add(a),t[o].born=Up(e[o].born)?e[o].born:0,t[o].lessons=Bp(e[o].lessons)}let r={roster:t,egg:null,goal:null,featured:null},s=n?.egg;if(e.length===t.length&&Array.isArray(s?.parents)&&s.parents.length===2&&ha.roster.every(o=>e[o.id-1]?.id===o.id&&e[o.id-1].species===o.species&&Array.isArray(e[o.id-1].parents)&&e[o.id-1].parents.length===0)&&Number.isInteger(s.stage)&&s.stage>=0&&s.stage<=3){let o=zp(r,...s.parents);o&&o.species===s.species&&(r.egg={...o,stage:s.stage})}return Np(r,n?.goal)&&(r.goal=n.goal),Dp(r,n?.featured)&&(r.featured=n.featured),r}function Vp(n,e,t=Date.now()){if(e?.event!=="brood"||!e.value||typeof e.value!="object"||Array.isArray(e.value))return n;let{action:i,a:r,b:s,species:o,stage:a,step:c,age:l,path:h}=e.value;if(i==="goal")return o===null||Np(n,o)?{...n,goal:o}:n;if(i==="feature")return o===null||Dp(n,o)?{...n,featured:o}:n;if(i==="lesson"){let d=n.roster.find(g=>g.species===o);if(!d||!Array.isArray(h))return n;let p=Ut(d,t);if(!p.lesson||p.age!==l)return n;let y=Au(o,l);if(y.length!==h.length||!y.every((g,u)=>h[u]===g))return n;let m=n.roster.slice();return m[d.id-1]={...d,lessons:d.lessons|1<<l},{...n,roster:m}}if(i==="pair"&&!n.egg){let d=zp(n,r,s);return!d||o!==void 0&&d.species!==o?n:d.parents.every(p=>Ut(n.roster[p-1],t).age===2)?{...n,egg:d}:n}let{egg:f}=n;if(!f||o!==f.species)return n;if(i==="release")return{...n,egg:null};if(i==="tend"&&f.stage<3&&a===f.stage&&c===ua(o)[a])return{...n,egg:{...f,stage:a+1}};if(i==="hatch"&&f.stage===3&&Up(t)){let{roster:d}=Rp(Ml(n),...f.parents);return Object.assign(d[d.length-1],{born:t,lessons:0}),{roster:d,egg:null,goal:n.goal===o?null:n.goal,featured:o}}return n}var ha,y2,Ml,Dp,Np,Fp,_r,x2,Up,Bp,kp,Vs,v2,Op,Eu=Fe(()=>{Ip();ns();ha=Mu(),y2=ha.roster.length+tt.filter(n=>He[n].parents.length).length,Ml=n=>({version:ha.version,roster:n.roster}),Dp=(n,e)=>n.roster.some(t=>t.generation>0&&t.species===e),Np=(n,e)=>tt.includes(e)&&!n.roster.some(t=>t.species===e),Fp=36e5,_r=Fp*24,x2=[0,2*Fp,_r,3*_r,5*_r,7*_r,10*_r,14*_r,18*_r,21*_r],Up=n=>Number.isSafeInteger(n)&&n>=0&&n<=864e13,Bp=n=>Number.isInteger(n)&&n>=0&&n<=3?n:0;kp=["day","rain","night","dusk"];Vs=(n,e,t)=>Lp(Ml(n),e,t),v2={Fire:"warm",Earth:"warm",Smoke:"warm",Water:"mist",Ice:"mist",Nature:"sing",Storm:"sing",Dark:"shine",Light:"shine",Electric:"shine"},Op={warm:["The cold shell shivers. It needs warmth.","A chill creeps back under the scales.","The seam feels icy. Warm it gently."],mist:["The shell feels dry. A fine mist would help.","The last drop dries up. The shell is thirsty.","The rim is parched. Sprinkle it with dew."],sing:["A soft hum waits for a voice to join in.","A little voice repeats the first note of a song.","The hatchling chirps half a tune. Finish the melody."],shine:["The markings fade in the dark. Let in more light.","A tiny face turns towards a ray of light.","The last star on the shell needs a little light."]}});var Mr,Cu=Fe(()=>{Mr={sunburst:[["voltclaw","play","day","Voltclaw bats a spark across a sunlit rock. Can you catch it?"],["ember","fly","day","High in the blue sky, a second sun slips under Embertail\u2019s wing."]],tempest:[["ashdrift","fly","rain","Ashdrift loops through a rain cloud. A low growl follows every turn."],["nightbolt","play","night","By moonlight Nightbolt starts a game of thunder. The growl answers."]],brine:[["voltclaw","play","rain","Splash with Voltclaw in the rain. A little spark skips from wave to wave."]],briar:[["fern","play","dusk","At sunset Mossback rolls a seed into the shadows. Roll it back."],["nightveil","fly","rain","Nightveil soars above the rain. A trail of thorns grows from the seed."]],kite:[["nightbolt","fly","rain","Ride the rain with Nightbolt. A forked tail steers against the wind."]],cinder:[["cinderwing","play","dusk","Play a tapping game with Cinderwing at dusk. A copper shell taps back."]],opal:[["brook","play","night","Play marbles with Reedwing by moonlight. One rolls away against the tide."],["wraith","fly","dusk","Soar with Wraith at sunset. A pink fin carries the lost marble out to sea."]],thicket:[["fern","play","day","Mossback drums on a sunny stump. Join in and feel the roots stir."],["umbra","play","rain","Splash the roots with Umbracrown in the rain. Two little antlers rise."]],aurora:[["duskfire","fly","night","Duskfire glides under the stars. A green ribbon trails from the north."],["nightveil","play","dusk","At sunset, Nightveil catches one end of the ribbon. Tug the other."],["umbra","fly","dusk","Ride the last rays with Umbracrown. The ribbon unfolds into a sail."]],star:[["ember","fly","night","Embertail races the moon across the sky. One star falls behind."],["voltclaw","play","night","Voltclaw juggles the fallen star in the dark. A red tip begins to glow."],["cinderwing","fly","day","Fly with Cinderwing in full sunlight. The red star casts a winged shadow."]],sunroot:[["ember","play","rain","Join Embertail\u2019s puddle game in the rain. A warm root curls around a claw."]],skytide:[["brook","fly","dusk","Reedwing climbs at sunset. A stream rises from the sea in a perfect arc."],["wraith","play","rain","Wraith skips stones up the stream in the rain. Try for three skips."],["nightbolt","fly","day","From high above, Nightbolt sees a sunlit tide breaking across the clouds."]],jade:[["fern","fly","dusk","Glide over the river with Mossback at dusk. A flower floats upstream."],["brook","play","day","Reedwing nudges the flower into a sunny pool. Chase the green ripples."],["ashdrift","fly","night","In the moonlight, Ashdrift circles a green scale as wide as a lily pad."]],puff:[["ashdrift","play","rain","Play hide-and-seek with Ashdrift in the rain. A wisp of mist sneezes."]],sprig:[["brook","play","rain","Reedwing hops over puddles in the rain. Tiny leaves hop along behind."]],flint:[["ember","play","dusk","At sunset, Embertail bowls a hot pebble down the slope. Something bites it."]],ribbon:[["duskfire","fly","rain","Climb with Duskfire through the rain. A loose flame twists into a bow."]],coral:[["brook","play","dusk","Reedwing taps a hollow shell at sunset. Try the next note."],["wraith","fly","night","Wraith glides over the moonlit reef. The tune rises from a coral arch."]],acorn:[["fern","fly","rain","Fly beside Mossback in the rain. One little oak cap stays dry."],["nightveil","play","day","In the sunshine, Nightveil spins the cap like a top. A nose peeks out."]],candle:[["cinderwing","play","night","Cinderwing plays peekaboo by moonlight. A flame blinks between two leaves."]],squall:[["voltclaw","fly","rain","Race Voltclaw through the rain. A brass glint tumbles out of the clouds."],["cinderwing","play","rain","In a rainy game of tag, Cinderwing corners the glint. It sprouts fins."]],glacier:[["umbra","play","night","Spin a pearl with Umbracrown by moonlight. A tiny snowflake forms inside."],["wraith","fly","rain","Wraith climbs through the rain. Each drop freezes as the pearl passes."],["ashdrift","fly","day","Fly into the sun with Ashdrift. Blue letters shine inside the ice."]],orchid:[["fern","play","night","Under the stars, Mossback plays a lullaby on a leaf. A bud opens."],["nightveil","fly","dusk","Follow Nightveil over the treetops at sunset. Petals drift uphill."],["duskfire","play","day","Duskfire catches a petal in the sunshine. Two bright eyes open behind it."]],comet:[["cinderwing","fly","night","Cinderwing takes to the night sky. A copper ring spins around a star."],["ember","play","night","Play leapfrog with Embertail by moonlight. A mane slips through the ring."],["nightbolt","fly","dusk","Nightbolt streaks across the sunset. A second fiery trail keeps pace."]],eclipse:[["nightbolt","fly","night","Nightbolt glides past the moon. A dark feather drifts into the clouds."],["duskfire","play","rain","Chase the feather with Duskfire in the rain. It swallows every glint."],["umbra","fly","day","Umbracrown climbs into the sunlight. For a heartbeat, the sky goes dark."]],dew:[["brook","fly","day","Soar with Reedwing in sunshine. A bead of mist waves from a leaf below."]],soot:[["ashdrift","play","dusk","Join Ashdrift\u2019s game of tag at sunset. A trail of sooty prints joins in."]],thimble:[["fern","fly","day","Fly above the sunlit grove with Mossback. A sprout in a spiky cap salutes."]],glass:[["wraith","play","day","In sunlight, Wraith bounces a beam off the ice. A clear wing splits it."]],nettle:[["voltclaw","fly","day","Voltclaw swoops over sunlit nettles. One thorn throws a spark back."]],moth:[["ashdrift","play","day","In the sunshine, Ashdrift bats a bead of mist skyward. Gold dust spills out."],["duskfire","fly","dusk","Duskfire rides a golden cloud at sunset. Two soft wings beat inside."]],bell:[["wraith","play","dusk","Play a tune on the reef with Wraith at dusk. The last note hangs in the air."],["brook","fly","night","Fly with Reedwing under the moon. The note turns to ice above the reef."]],hook:[["ember","fly","rain","Embertail dives through the rain. The wind curls a flame into a hook."],["nightbolt","play","dusk","At sunset, Nightbolt starts a tug of war. The hook pulls back."]],fox:[["nightveil","play","rain","Play hide-and-seek with Nightveil in the rain. Three lights leave paw prints."],["ashdrift","play","night","Ashdrift chases three lights by moonlight. They vanish into a single tail."]],amber:[["voltclaw","play","dusk","Voltclaw flicks a thorn at sunset. It sticks in a drop of golden sap."],["cinderwing","fly","rain","Cinderwing circles the sap in the rain. A small tower rises around it."],["umbra","play","day","Play a knocking game with Umbracrown in the sun. A golden guard answers."]],lace:[["duskfire","play","night","Duskfire plays a string game by moonlight. Three lights dance on the thread."],["nightveil","fly","day","Nightveil glides through sunlight. The thread casts a net of tiny shadows."],["ember","fly","dusk","Soar beside Embertail at dusk. The net lifts on wings of silver thread."]],rime:[["umbra","fly","rain","Umbracrown flies through the rain. An icy chime swings from a curved claw."],["nightbolt","play","day","In the sun, Nightbolt bats a hailstone at the chime. A crack runs across it."],["voltclaw","fly","night","Voltclaw climbs into the starry sky. Two fangs gleam through the crack."]],dawn:[["nightveil","play","night","Nightveil tosses a silver veil over a tower by moonlight. A note rings out."],["fern","fly","night","Mossback glides under the stars. Branches echo the note one by one."],["cinderwing","fly","dusk","At dusk Cinderwing rises above the trees. A single throat sings every note."]],solstice:[["duskfire","fly","day","Duskfire soars through sunshine. A soft song drifts from a wall of ice."],["umbra","play","dusk","Play the tune with Umbracrown on the ice at dusk. The setting sun stops."],["wraith","fly","day","Wraith wheels in bright daylight. Beneath the still sun, winter takes wing."]]}});function Ru(n,e){let t=[],i=new Set;function r(s){!tt.includes(s)||i.has(s)||Zt(n,s)||(i.add(s),Qt(s)&&He[s].parents.forEach(r),t.push(s))}return r(e),t}function ui(n){let e=Ru(n,n.seek)[0];if(!e)return null;if(!Qt(e))return{id:e,host:e,step:0,steps:1};let t=n.traces[e]||0,[i,r,s,o]=Mr[e][t];return{id:e,step:t,host:i,action:r,sky:s,clue:o,steps:Mr[e].length}}function Hp(n,e){if(n.traces={},e?.traces&&typeof e.traces=="object"){let i=function(r){if(!Qt(r)||t.has(r))return;t.add(r);let s=e.traces[r];!Number.isInteger(s)||s<1||s>Mr[r].length||(He[r].parents.forEach(i),Lu(n,r)&&(n.traces[r]=s))},t=new Set;tt.forEach(i)}return n.seek=tt.includes(e?.seek)&&!Zt(n,e.seek)?e.seek:null,n.cover=Zt(n,e?.cover)?e.cover:null,n}function Gp(n,e){if(e?.event==="seek"&&(e.value===null||tt.includes(e.value)&&!Zt(n,e.value))&&(n.seek=e.value),e?.event==="cover"&&(e.value===null||Zt(n,e.value))&&(n.cover=e.value),!n.seek||!["play","fly"].includes(e?.event))return;let t=ui(n);t?.action===e.event&&t.host===e.id&&t.sky===e.sky&&(n.sky==="auto"||e.sky===n.sky)&&(n.traces[t.id]=t.step+1)}var Qt,Zt,Hs,Lu,Gs=Fe(()=>{ns();Cu();Qt=n=>Object.hasOwn(Mr,n),Zt=(n,e)=>tt.includes(e)&&(Qt(e)?n.traces?.[e]===Mr[e].length:n.book[e]===2),Hs=n=>tt.filter(e=>Zt(n,e)).length,Lu=(n,e)=>tt.includes(e)&&(!Qt(e)||He[e].parents.every(t=>Zt(n,t)))});function Zp(n,e){if(!Number.isInteger(n?.since)||n.since<0||n.since>1e8)return null;let t={since:n.since,lights:{},active:null};return Ji.forEach((i,r)=>{let s=n.lights?.[r];Number.isInteger(s)&&s>0&&s<=i.length&&i.every(e)&&(t.lights[r]=s)}),wr(t,n.active)&&(t.active=n.active),t}function Qp(n,e,t,i){!n.charts&&e?.event==="stargaze"&&(n.charts={since:Wp(i),lights:{},active:null});let r=n.charts;if(!r)return;let s=e?.value;e?.event==="display"&&(s===null||wr(r,s))&&(r.active=s),!(e?.event!=="identify"||!Pu(s)||wr(r,s)||Sl(r,s,i)>0||!Ji[s].every(t))&&e.id===Tl(r,s)&&(r.lights[s]=(r.lights[s]||0)+1)}var Ji,Pu,Wp,Sl,wr,Tl,Iu=Fe(()=>{Ji=[["ember","voltclaw","sunburst"],["brook","brine","puff","sprig"],["ashdrift","nightveil","wraith","nightbolt"],["cinderwing","cinder","duskfire","candle"],["fern","thicket","acorn","sunroot"],["tempest","kite","ribbon","squall"],["skytide","aurora","star","comet"],["opal","coral","glacier","jade"],["orchid","moth","lace","dew"],["soot","nettle","fox","briar"],["glass","bell","hook","rime"],["amber","dawn","thimble","flint"],["eclipse","umbra","solstice"]],Pu=n=>Number.isInteger(n)&&n>=0&&n<Ji.length,Wp=n=>Math.floor(n/864e5),Sl=(n,e,t=Date.now())=>Math.max(0,n.since+7*e-Wp(t)),wr=(n,e)=>Pu(e)&&n?.lights[e]===Ji[e].length,Tl=(n,e)=>{if(!Pu(e)||wr(n,e))return null;let t=Ji[e];return t[(e+1+(n.lights[e]||0)*(t.length-1))%t.length]}});function Nu(n){let e=El[n];if(!Number.isInteger(n)||!e)return"";let t=qp[n].map((r,s)=>'<path stroke="'+Al[s]+'" d="'+r+'"/>').join(""),i=e[1].map(([r,s,o=1])=>{let a='<circle r="'+(o+1.75)+'" fill="#fffde4"/>',c=o===1?"":'<path fill="'+Yp(o)+'" d="'+Xp+'" transform="scale('+($p[o]+1)+')"/>';return'<g transform="translate('+r+" "+s+')">'+c+a+"</g>"}).join("");return'<svg class="chartBadge" viewBox="0 0 200 110" aria-hidden="true"><g fill="none" stroke-linejoin="round" stroke-width="3">'+t+"</g>"+i+"</svg>"}function jp(n,e,t,i,r,s){let o=El[e];if(!Number.isInteger(e)||!o||!(r>0))return;let a=ku[e]??(ku[e]=qp[e].map(f=>new Path2D(f)));Du??(Du=new Path2D(Xp));let c=n.globalAlpha,l=r/200;n.save(),n.translate(t,i),n.scale(l,l),n.translate(-100,-55),n.lineJoin=n.lineCap="round";let h=Math.max(1.2,Math.min(2.5,1.25/l));for(let f=0;f<3;f++){n.globalAlpha=c*[.38,.2,.95][f],n.lineWidth=h*[4.6,2.8,1][f];for(let d=0;d<a.length;d++)n.strokeStyle=f===0?"#081d50":Al[d],n.stroke(a[d])}o[1].forEach(([f,d,p=1],y)=>{let m=(.5+.5*Math.sin(s*(1.25+y%3*.17)+2.4*y))**3,g=$p[p]*(.78+.22*m),u=Yp(p);n.save(),n.translate(f,d);let v=Math.min(9.5,g*(p===1?2.55:1.7)),b=n.createRadialGradient(0,0,0,0,0,v);b.addColorStop(0,u+"ef"),b.addColorStop(.46,u+"64"),b.addColorStop(1,u+"00"),n.fillStyle=b,n.globalAlpha=c*(.73+.27*m),n.fillRect(-v,-v,v*2,v*2),n.fillStyle=u,n.globalAlpha=c,n.scale(g,g),n.fill(Du),n.fillStyle="#fffde5",n.beginPath(),n.arc(0,0,p===1?.87:.39,0,Math.PI*2),n.fill(),n.restore()}),n.restore()}var El,Cl,Al,Xp,qp,Yp,$p,ku,Du,Fu=Fe(()=>{El=[["First Flight",[[10,17,2],[57,22],[100,53,3],[143,22],[190,17,2],[155,47],[118,66],[130,95],[100,82,2],[70,95],[82,66],[45,47]],[[0,1,2,3,4,5,6,7,8,9,10,11,0]],[[10,2,6],[2,8]]],["Tide Runner",[[10,18,2],[54,55],[99,17,3],[149,23],[190,55,2],[146,87],[96,93,2],[10,92,2],[126,56],[158,48,2]],[[0,1,2,3,4,5,6,1,7,0]],[[3,8,5],[1,8]]],["Moon Sail",[[10,72,2],[100,72],[190,72,2],[150,97],[44,97],[100,12,3],[35,57],[100,57],[120,26],[165,57],[120,57],[64,17,2]],[[0,1,2,3,4,0],[1,7,5,6,7]],[[5,11],[8,9,10,8]]],["Ember Peak",[[10,92,2],[50,40],[68,61],[100,12,3],[138,64],[157,46],[190,92,2],[79,45],[94,51],[104,37,2],[121,42],[49,92],[158,92]],[[0,1,2],[4,5,6],[0,11,2,7,3,10,4,12,6]],[[7,8,9,10]]],["Twin Leaves",[[10,15,2],[57,17],[89,43],[100,77,3],[48,71],[21,51],[148,28],[190,20,2],[174,62],[142,79],[101,98,2],[51,43],[145,55]],[[0,1,2,3,4,5,0],[3,6,7,8,9,3]],[[0,11,3,12,7],[3,10]]],["Storm Arrow",[[10,88,2],[57,72],[82,39],[38,55],[66,98],[96,85],[131,45,2],[107,27],[190,12,3],[141,76]],[[0,3,2,1,4,5,1],[7,8,9,6,7]],[[0,1,6,8]]],["Sky Harp",[[10,31,2],[45,14,3],[79,27],[113,34],[150,27],[190,12,2],[131,94,3],[79,94],[48,78],[32,52],[113,94],[150,68]],[[0,1,2,3,4,5,11,6,10,7,8,9,0]],[[1,8],[2,7],[3,10],[4,11]]],["Pearl Shell",[[10,50,2],[29,28],[61,18],[100,11,3],[139,18],[171,28],[190,50,2],[129,82],[119,97],[81,97],[71,82],[100,79,2]],[[0,1,2,3,4,5,6,7,8,9,10,0],[1,10],[5,7]],[[2,11,4],[3,11],[10,11,7]]],["Night Moth",[[10,13,2],[60,28],[100,53,3],[140,28],[190,13,2],[174,55],[148,64],[162,87],[132,96],[100,75,2],[68,96],[38,87],[52,64],[26,55],[83,13],[117,13]],[[0,1,2,3,4,5,6,7,8,9,10,11,12,13,0],[12,2,6]],[[14,2,15],[2,9]]],["Star Fox",[[10,12,2],[72,34],[128,34],[190,12,2],[171,58],[184,69],[138,76],[100,97,3],[62,76],[16,69],[29,58],[66,57,2],[134,57,2]],[[0,1,2,3,4,5,6,7,8,9,10,0],[0,11],[3,12]],[[1,11,7,12,2]]],["Ice Crown",[[10,24,2],[55,54],[65,19,2],[82,43],[100,12,3],[118,43],[135,19,2],[145,54],[190,24,2],[165,94],[35,94],[29,77],[171,77],[100,78,2]],[[0,1,2,3,4,5,6,7,8,12,9,10,11,0]],[[11,13,12],[1,13,7]]],["Sun Wheel",[[10,55,2],[61,55],[73,28],[100,11,2],[127,28],[139,55],[127,82],[100,99,2],[73,82],[190,55,2],[100,55,3],[43,39],[43,71],[157,39],[157,71]],[[0,11,1,12,0],[1,2,3,4,5,6,7,8,1],[5,13,9,14,5]],[[1,10,5],[3,10,7],[2,10,6],[4,10,8]]],["Elder Dragon",[[10,47,2],[31,78],[64,83],[84,64],[54,17,2],[102,30],[124,54],[143,34],[135,11,2],[164,29,3],[190,48,2],[170,58],[154,55],[135,81],[100,98],[105,60,2],[40,48]],[[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,2],[0,16,1],[7,9]],[[4,15,6],[3,15,14],[5,15]]]],Cl=El.map(([n])=>n),Al=["#8eefff","#ffda78"],Xp="M0 -1L.19 -.22L.92 0L.19 .22L0 1L-.19 .22L-.92 0L-.19 -.22Z",qp=El.map(([,n,...e])=>e.map(t=>t.map(i=>i.map((r,s)=>(s?"L":"M")+n[r][0]+" "+n[r][1]).join("")).join(""))),Yp=n=>n===1?Al[0]:Al[1],$p=[0,2.25,5.6,8.2];ku=[]});var da=Fe(()=>{ns()});function Rl(n){let e={};for(let r of Ln)[1,2].includes(n?.book?.[r])&&(e[r]=n.book[r]);let t=Hp({book:e,lodge:Jp(e,n?.lodge)?n.lodge:null,fave:Ln.includes(n?.fave)?n.fave:null,sky:Ll.includes(n?.sky)?n.sky:"auto"},n);n?.nursery&&(t.nursery=fa(n.nursery));let i=Zp(n?.charts,r=>Zt(t,r));return i&&(t.charts=i),t}function Kp(n,e,t=Date.now()){let i=Rl(n),r=e?.id;if(e?.event==="brood"){let c=i.nursery||fa(),l=Vp(c,e,t);return l!==c&&(i.nursery=l),i}if(Gp(i,e),Qp(i,e,c=>Zt(i,c),t),e?.event==="sky"&&Ll.includes(e.value)&&(i.sky=e.value),e?.event==="fave"&&(r===null||Ln.includes(r))&&(i.fave=r),e?.event==="lodge"&&(e.value===null||Jp(i.book,e.value))&&(i.lodge=e.value),!Ln.includes(r))return i;let[s,o,a]=$n[r];return e.event==="feed"&&s===e.value&&!i.book[r]&&(i.book[r]=1),i.book[r]===1&&e.event===o&&a===e.sky&&(i.sky==="auto"||i.sky===a)&&(i.book[r]=2),Zt(i,i.seek)&&(i.seek=null),i}var $n,Ln,jn,Ll,pa,Jp,Uu,Sr,Pl=Fe(()=>{Eu();Iu();Gs();$n={ember:["berry","play","day","Sniffs out red fruit even under a pile of leaves.","Chases the bright flecks in the waterfall."],brook:["pear","fly","rain","Waits for a green pear to drift downstream.","Skims the rain with the tips of those fins."],fern:["pear","play","rain","Follows the scent of pear blossoms.","Splashes in the puddles beneath the roots."],voltclaw:["sun","fly","dusk","Pounces on anything shaped like a small sun.","Leaves a gold trail in the last rays of light."],ashdrift:["berry","fly","dusk","Tints the smoke pink with crushed berries.","Weaves a ribbon of smoke through the sunset."],cinderwing:["sun","play","day","Roasts golden fruit on a warm stone.","Loves a game of catch on a sunny afternoon."],duskfire:["berry","play","dusk","A tiny red seed is stuck to one claw.","Tosses embers up to meet the setting sun."],nightveil:["pear","fly","night","Collects green fruit in a hollow log.","Hides among the stars as the moon rises."],wraith:["berry","play","night","A trail of red juice leads to the spring.","Paints ghostly rings in the moonlight."],nightbolt:["sun","play","rain","Sparks fly when a golden fruit rolls by.","Plays between the raindrops, quick as a flash."],umbra:["pear","fly","night","Saves the last green pear for a friend.","Unfurls a crown of stars above the dark sea."]},Ln=Object.keys($n),jn={fire:{name:"Ember Hollow",members:["ember","cinderwing","ashdrift","duskfire"],gift:"Ember lanterns"},tide:{name:"Pearl Lagoon",members:["brook","wraith"],gift:"Pearl fountain"},grove:{name:"Bloomwood",members:["fern"],gift:"Blossom trail"},star:{name:"Moonspire",members:["nightveil","voltclaw","nightbolt","umbra"],gift:"Moon crystals"}},Ll=["auto","day","dusk","night","rain"],pa={beach:"Sandy Cove",west:"Palm Point",east:"Pearl Bluff"},Jp=(n,e)=>Object.values(n).includes(2)&&Object.keys(pa).includes(e);Uu=(n,e)=>jn[e].members.filter(t=>n.book[t]===2).length,Sr=(n,e)=>Uu(n,e)===jn[e].members.length});function Il(n){return em[n][0]}function tm(n,e){let t=f=>n.getObjectByName(f),i=t("Head"),r=t("Jaw"),s=t("Tail swivel"),o=t("Wick"),a=t("Right wing"),c=t("Left wing"),l=[t("Left eyelid"),t("Right eyelid")],[,...h]=em[e];return h.push(_2),(f,d)=>{if(d<=0||d>=1)return;let p=d*100,y=b2,m=0;for(;h[m][0]<p;)y=h[m++];let g=h[m],u=(p-y[0])/(g[0]-y[0]),v=u*u*(3-2*u),b=f==="idle",A=b?1:f==="strike"?.42*Math.max(0,1-d/.43):f==="flight"?.3:.24,S=w=>(y[w]+(g[w]-y[w])*v)*M2*A;if(i.rotation.z+=S(1),i.rotation.y-=S(2),i.rotation.x+=S(3),b){r.rotation.z-=S(4);let w=(y[8]??0)*(1-v)+(g[8]??0)*v;for(let L of l)L.scale.y*=1-w}let C=S(5),M=S(6);a.rotation.y+=C,c.rotation.y-=M,a.rotation.z-=C*.35,c.rotation.z-=M*.35;let _=S(7);s.rotation.y+=_,o.rotation.x+=_*.39}}var em,b2,_2,M2,Bu=Fe(()=>{em={ember:["Lifts its chin for two little puffs of heat.",[16,-6,4,0,0,1,1,-5],[28,9,6,1,9,13,13,7],[40,0,6,1,0,5,5,4],[49,6,5,0,6,10,10,8],[70,1,2,0,0,0,0,-3]],brook:["Tests the current with one wing, then the other.",[21,-5,9,6,0,18,2,-7],[41,-8,0,0,0,6,5,1],[63,-4,-9,-6,0,2,18,9],[84,3,-3,-1,0,2,2,-2]],fern:["Bows its heavy head and closes its eyes.",[17,3,0,0,0,3,3,0],[50,-14,4,3,0,0,0,-4,.96],[65,-14,4,3,0,0,0,-2,.96],[88,-2,1,0,0,0,0,1]],voltclaw:["Spots a spark and snaps its gaze after it.",[14,-4,-12,-3,0,2,7,6],[24,-4,-12,-3,0,2,7,8,.27],[35,8,16,4,2,16,4,-10],[51,5,13,1,0,6,1,-4],[72,2,10,0,0,1,1,2]],ashdrift:["Fans a lazy curl of smoke with both wings.",[27,3,3,-3,0,17,14,-4],[43,5,9,-4,2,21,21,2],[67,-2,6,1,0,5,9,11],[87,-3,1,2,0,0,1,4]],cinderwing:["Stokes the coals with two strong wingbeats.",[17,1,3,0,0,21,21,-5],[33,-6,4,0,0,1,1,5],[48,4,3,0,3,23,23,-7],[64,-4,2,0,0,1,1,7],[80,2,0,0,0,3,3,0]],duskfire:["Raises one wing and opens its jaws for a breath of fire.",[23,-4,13,-6,0,19,3,-7],[39,-4,15,-5,0,20,2,-4,.42],[58,6,4,1,10,5,10,10],[77,-1,0,0,0,1,4,4]],nightveil:["Turns slowly toward a sound and narrows its eyes.",[29,2,14,7,0,3,0,-5],[51,3,17,8,0,2,2,-7,.52],[64,0,16,2,0,1,2,-3,.45],[83,-2,9,-2,0,0,0,2]],wraith:["Sways from horn to tail like a wisp of mist.",[22,4,-7,8,0,4,12,-9],[43,7,4,3,0,11,11,-3],[70,-4,12,-8,0,13,3,10],[87,-3,3,-3,0,5,1,6]],sunburst:["Opens its wings wide and drinks in the sun.",[18,-4,2,0,0,0,0,4],[37,9,-3,1,5,23,23,-3],[58,12,-3,1,3,21,21,-7,.89],[83,3,0,0,0,4,4,4]],tempest:["Raises one wing to feel a change in the wind.",[14,2,-4,-1,0,3,1,3],[33,4,12,-6,0,22,2,-5],[55,0,15,-5,0,18,3,-8],[74,-3,5,0,0,6,0,5]],nightbolt:["Lowers its head, then flicks its tail twice.",[23,-11,5,0,0,5,5,-6,.3],[35,-11,5,0,0,6,6,11,.35],[46,-10,6,0,0,6,6,-9,.25],[58,-9,6,0,0,5,5,10],[82,2,1,0,0,1,1,-1]],brine:["Dips its snout as if tasting the spray.",[21,-11,5,4,5,5,9,-6],[33,-9,6,4,0,5,6,-3],[54,7,10,0,1,11,9,7,.55],[74,3,4,-2,0,3,2,1]],briar:["Guards its flank with a single outstretched wing.",[21,-3,-8,2,0,12,1,4],[42,-9,-11,4,0,23,2,8,.31],[64,-7,-10,4,0,22,2,5],[85,-1,-3,1,0,7,1,-5]],umbra:["Folds both wings into a slow royal bow.",[19,6,0,0,0,22,22,-2],[32,5,1,0,0,23,23,-5],[58,-13,1,0,0,1,1,3,.8],[69,-13,1,0,0,0,0,5,.8],[86,-2,0,0,0,1,1,0]],kite:["Leans into a gust, then banks the other way.",[18,3,9,-7,0,2,17,8],[36,2,11,-6,0,3,16,4],[57,-5,-10,8,0,19,1,-11],[79,2,-3,1,0,4,5,3]],cinder:["Shows its copper plates with a deliberate turn.",[26,3,11,-2,0,8,3,-5],[48,1,16,-4,0,14,3,-8],[64,-5,14,-2,0,8,1,-4,.32],[86,0,2,1,0,2,1,2]],opal:["Traces a crescent with the tip of its nose.",[22,3,-9,-3,0,0,6,4],[48,-10,1,2,0,7,7,0],[72,6,14,5,0,9,1,-7],[88,3,7,1,0,1,0,-4]],thicket:["Dips its horns and tosses them high.",[26,-11,1,0,0,3,3,2],[39,-13,0,0,0,5,5,3,.3],[54,11,-5,-3,2,15,15,-6],[68,4,0,1,0,7,6,1]],aurora:["Unfurls its wings in a wave of northern light.",[21,3,-2,-4,0,4,18,7],[42,8,2,-1,0,18,22,2],[62,6,8,4,0,21,5,-5],[84,-3,3,2,0,5,1,-6]],star:["Tilts its face skyward and follows a falling star.",[21,10,-7,0,0,11,11,1],[38,12,-8,2,0,13,12,3],[58,1,8,4,1,9,4,-4],[74,-10,12,3,0,4,1,-6]],sunroot:["Spreads its leaf wings to catch the morning light.",[29,4,2,0,0,19,19,-5],[42,7,4,1,0,22,22,-4,.58],[61,5,8,6,0,20,18,4,.44],[86,2,1,2,0,3,2,5]],skytide:["Dips and lifts its wings like an incoming tide.",[22,-5,2,-2,0,8,8,-7],[43,4,-1,1,0,15,15,6],[58,-4,2,1,0,4,4,2],[79,6,4,-1,0,21,21,-4]],jade:["Lets its gaze flow one way and its tail the other.",[23,-3,12,2,0,5,2,-9],[44,-7,13,6,0,6,1,-12],[63,-2,-3,-3,0,0,3,5],[82,2,-6,-4,0,1,6,9]],puff:["Puffs three times, lifting its nose higher each time.",[15,3,3,2,4,2,2,-1],[25,-3,4,1,0,0,0,2],[36,5,5,0,7,5,5,-4],[48,-3,5,-1,0,0,0,4],[62,9,6,-3,11,13,13,-6],[79,2,2,0,0,2,2,3]],sprig:["Checks both sides of the path and readies a leap.",[16,-5,14,6,0,8,1,-5],[28,-4,11,3,0,5,2,1],[41,-5,-10,-4,0,1,9,8],[56,-7,0,0,0,11,11,0],[69,3,0,0,0,4,4,-6]],flint:["Tips back its head and gives one sharp snap.",[22,-7,1,0,0,2,2,3],[43,8,6,2,12,10,10,-3],[52,4,6,2,12,9,9,-5],[61,-6,6,0,0,3,3,4],[77,-2,3,0,0,1,1,6]],ribbon:["Twists its head and tail through a figure of eight.",[16,6,9,6,0,9,2,-7],[31,-5,6,-5,0,6,1,4],[46,0,0,0,0,1,1,0],[61,6,-8,-6,0,2,9,8],[77,-5,-6,5,0,1,6,-4]],coral:["Cocks its head to listen, then answers with two notes.",[24,1,11,9,0,4,1,-4],[37,1,11,8,0,5,1,-3],[49,6,4,2,6,6,6,2],[58,2,4,2,0,4,4,3],[72,9,3,0,9,9,9,5]],acorn:["Tucks its chin under the shelter of its horns.",[21,2,6,0,0,6,6,-5],[39,-12,8,-1,0,0,0,4,.5],[66,-12,7,-2,0,0,0,5,.8],[86,-3,2,0,0,1,1,0]],candle:["Watches its flame flicker with a pair of quick head tilts.",[21,3,13,7,0,7,2,6],[35,3,13,-6,0,5,1,-3],[48,4,12,5,0,6,1,4],[62,4,12,-5,0,5,1,-3],[80,-1,8,0,0,2,1,0]],squall:["Flares one wing against a sudden crosswind.",[24,-4,6,0,0,1,2,3],[34,-6,10,7,0,4,23,-9],[47,-4,7,5,0,3,17,-6],[65,2,-3,-3,0,6,3,4]],glacier:["Turns to face the cold and gives a single slow blink.",[31,4,-8,0,0,8,8,6],[47,4,-9,0,0,8,8,4,.98],[58,4,-9,0,0,8,8,2,.98],[72,4,-7,0,0,5,5,-1,.05]],orchid:["Bows to a blossom and fans it with one wing.",[27,-11,9,4,0,3,2,-4],[41,-10,10,3,0,14,2,-6],[54,-9,10,3,0,3,1,-2],[69,-7,8,2,0,17,2,4],[83,-2,4,1,0,5,1,4]],comet:["Draws back, then dives after an imaginary meteor.",[29,8,-4,0,0,4,4,-6],[48,10,-5,-3,0,7,7,-7],[61,-10,8,4,2,22,18,8],[74,-7,6,1,0,6,5,5]],eclipse:["Veils its eyes while the wings slowly meet the light.",[26,1,4,1,0,7,6,-3,.3],[47,5,6,0,0,19,19,5,.96],[67,4,4,0,0,21,21,7,.88],[87,1,1,0,0,4,4,1]],dew:["Bobs twice like a dewdrop on a leaf.",[19,-6,4,1,0,1,1,3],[32,6,5,2,2,8,8,-3],[49,-8,6,3,0,1,1,6],[66,5,6,2,1,6,6,-4],[84,-2,2,0,0,2,2,0]],soot:["Shakes the soot from its muzzle after a sneeze.",[24,7,3,0,5,6,6,-4,.5],[37,-10,2,1,1,15,15,6,.95],[47,-4,11,5,0,7,6,-4],[57,-3,-8,-6,0,5,4,4],[67,0,5,3,0,2,2,-2]],thimble:["Flashes its thorns with a quick turn and a long stare.",[20,-3,16,4,0,11,3,-7],[31,-4,15,2,0,5,2,-6,.25],[60,-4,15,2,0,5,2,-6,.25],[82,-2,3,0,0,1,0,0]],glass:["Opens one wing at a time to catch a glint of light.",[16,2,-6,-3,0,2,15,5],[31,3,-4,-1,0,1,3,1],[52,4,8,4,0,19,1,-7],[72,1,5,2,0,4,2,-3]],nettle:["Twitches both wings three times in rapid succession.",[18,1,6,1,0,13,13,-3],[27,-4,6,0,0,1,1,3],[36,1,6,1,0,16,16,-3],[45,-4,6,0,0,1,1,3],[54,2,6,1,0,18,18,-5],[69,-2,4,0,0,2,2,4]],moth:["Flutters its wings, then settles with its face to the sun.",[13,0,3,0,0,16,12,2],[24,1,3,0,0,2,5,-1],[35,4,3,0,0,14,17,2],[46,5,3,0,0,5,4,-4],[64,10,3,1,0,9,9,4,.65],[80,8,2,0,0,6,6,5,.6]],bell:["Nods with each of three soft chimes.",[14,4,2,0,4,7,7,-3],[27,-7,2,0,0,2,2,3],[39,5,3,0,4,7,7,-3],[52,-6,3,0,0,2,2,3],[64,4,4,0,4,7,7,-3],[77,-5,3,0,0,2,2,3]],hook:["Follows a tight turn with one wing still raised.",[21,5,-9,-5,0,5,13,6],[37,-5,1,1,0,3,18,0],[55,-1,14,8,0,3,19,-8],[74,5,11,4,0,4,14,-6]],fox:["Flicks its smoky tail, then peeks sideways.",[19,-2,2,-2,0,1,2,-10],[34,-4,1,0,0,2,2,-12],[46,1,17,7,0,6,2,5],[62,1,16,7,0,6,2,4,.48],[78,2,6,0,0,2,2,3]],amber:["Slowly draws its wings in around its shoulders.",[29,5,2,0,0,17,17,-7],[53,-2,1,0,0,8,8,3],[72,-8,0,0,0,0,0,6,.37],[86,-5,0,0,0,0,0,2]],lace:["Raises its wings in turn, as if weaving moonbeams.",[15,3,7,3,0,14,2,-5],[35,-2,-5,-4,0,3,16,6],[54,5,8,6,0,18,3,-8],[73,-1,-4,-3,0,4,12,4]],rime:["Bares its fangs and tosses frost from its horns.",[19,-5,8,3,8,5,5,5],[34,-7,9,3,12,8,8,7],[48,9,-8,-7,4,15,17,-7],[62,6,4,4,0,8,6,4],[76,1,0,-1,0,2,2,0]],dawn:["Sings three rising notes with wings held wide.",[15,2,3,0,5,10,10,-3],[25,-1,3,0,0,12,12,1],[38,6,2,0,8,16,16,4],[49,1,2,0,0,17,17,1],[63,11,0,0,12,22,22,-6,.66],[76,10,0,0,8,21,21,-3,.53]],solstice:["Sweeps its sun disc from side to side in a solemn salute.",[21,-4,3,0,0,7,7,10],[36,-6,4,0,0,10,10,12],[58,5,-3,0,0,15,15,-9],[72,7,-4,0,0,13,13,-11],[85,2,1,0,0,8,8,2]]};b2=[0,0,0,0,0,0,0,0],_2=[100,0,0,0,0,0,0,0],M2=Math.PI/180});function w2([n,e]){let t=e.map((i,r)=>'<stop offset="'+r/(e.length-1)+'" stop-color="#'+i+'"/>');return'<linearGradient id="a5-paint-'+n+'" x1="36%" y1="0%" x2="56%" y2="100%">'+t.join("")+"</linearGradient>"}function om(n){let e=String(n).toLowerCase();return Object.hasOwn(rm,e)?'<svg class="glyph" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><use href="#a5-icon-'+e+'"/></svg>':""}var be,Ou,nm,im,Q,is,fn,Ni,Et,rm,sm,am=Fe(()=>{be="#101c39",Ou={gold:["ffffe5","ffe969","ffac24","bc5007"],metal:["fff","d9fff9","73cfff","5983c6"],flame:["ffef4c","ff9d0b","ff4117","be0d36"],heat:["fffdec","fff24e","ffac04"],ruby:["ffbb75","ff574c","eb205d","9f0b4c"],tide:["bfffff","41f6fd","2198ef","2347a5"],foam:["fff","adfff8","39d8ff"],sprout:["f3ff98","b3f52e","51cd28","098261"],fern:["a0f587","43c741","00845c"],flash:["fffde5","fff77b","ffcf13","ff7800"],ash:["fff4e4","ebdffd","a0a3cc","625b92"],shade:["c1adf8","8360cb","3d2f7c","151633"],night:["b0afff","755cef","4c2799","2f1853"],soul:["ffffff","7fffee","3bddff","5570f0"],prism:["ffe4c5","ff8af5","c143f4","7533ac"]};nm=n=>Object.hasOwn(Ou,n)?"url(#a5-paint-"+n+") #"+Ou[n][1]:n,im=(n,e,t)=>'fill="'+nm(n)+'" stroke="'+(e?nm(e):"none")+'" stroke-width="'+t+'"',Q=(n,e,t,i=3.2)=>'<path d="'+n+'" '+im(e,t,i)+"/>",is=(n,e,t=2)=>Q(n,"none",e,t),fn=(n,e,t,i,r,s=3.2)=>'<circle cx="'+n+'" cy="'+e+'" r="'+t+'" '+im(i,r,s)+"/>",Ni=n=>n+'<g transform="translate(64 0) scale(-1 1)">'+n+"</g>",Et=(n,e,t,i="#fff")=>'<g transform="translate('+n+" "+e+") scale("+t/8+')">'+Q("M0-8Q1-1 7 0Q1 1 0 8Q-1 1-7 0Q-1-1 0-8Z",i)+"</g>",rm={attack:Q("M13 51L9 47L21 34L30 43L17 55Z","night",be)+is("M12 46L18 51M16 42L22 47","#ffcf5a",2.5)+fn(10,54,6.8,"gold",be)+fn(10,54,3,"tide","#643c42",1.5)+Q("M17 34L42 9L60 4L55 22L30 47Z","metal",be)+Q("M21 34L43 11L57 7L23 40Z","#fff")+Q("M24 40L57 7L50 21L29 44Z","#5380c0")+Q("M30 38L57 7L50 21Z","#9ce5ff")+Q("M9 30L19 27L24 34L30 40L37 45L34 55L28 48L16 36Z","gold",be)+is("M13 30L18 30L21 34M31 43L34 46","#fffbd2",2.3)+Q("M17 40L18 33L26 31L33 38L31 46L24 47Z","gold","#41243e",2.3)+Q("M20 39L25 34L30 39L25 44Z","tide","#304878",1.7)+Et(43,13,7.5),mark:fn(32,32,24,"ruby",be)+fn(32,32,18,"metal","#93223e",1.7)+fn(32,32,12,"ruby","#5b2241",2)+fn(32,32,5,"flash")+is("M20 15Q25 11 34 11M45 48L48 45","#ffecc5",2.5)+[0,90,180,270].map(n=>'<g transform="rotate('+n+' 32 32)">'+Q("M27 4L37 4L35 14L32 21L29 14Z","gold",be,2.8)+Q("M29 6L32 6V16Z","#fff")+"</g>").join(""),fire:Q("M29 3C30 16 7 23 8 40C8 53 20 61 32 61C48 61 59 48 56 34Q55 27 50 22Q50 32 44 34C50 18 38 8 29 3Z","flame",be)+Q("M32 8C32 19 13 26 12 42C11 30 31 19 29 8Z","#fff399")+Q("M33 20C36 30 15 34 18 47C20 57 32 61 41 55Q51 49 50 39Q45 45 39 44C43 32 38 25 33 20Z","heat")+Q("M32 37C30 43 24 44 26 51C29 58 40 54 38 48Q36 43 32 37Z","#fffde1")+Q("M12 11Q9 14 10 21Q18 17 17 8Z","heat",be,2.4),water:Q("M32 3C24 17 8 26 9 40C9 53 19 61 32 61C46 61 57 52 55 37C54 26 40 15 32 3Z","tide",be)+Q("M32 8C28 17 12 28 13 40C16 33 29 26 32 8Z","#e7fffe")+Q("M14 44C22 52 32 50 40 44Q47 39 51 29C55 44 47 56 32 57Q18 56 14 44Z","foam")+Q("M18 48C29 56 41 49 49 42Q44 54 32 54Q24 54 18 48Z","#fff")+is("M23 28Q19 32 19 36","#fff",5.6)+fn(26,22,2.2,"#fff")+Et(43,39,6),nature:Q("M6 59L10 45C1 14 28 11 57 5Q57 63 18 52L11 61Z","sprout",be)+Q("M16 45Q37 25 52 13Q42 60 16 45Z","fern")+Q("M13 38C16 17 37 19 52 9Q11 15 13 38Z","#fff6a9")+Q("M8 58Q16 33 48 15Q23 36 12 58Z","#fff1a2","#194e44",1.8)+Q("M19 37Q18 30 23 25L23 34ZM25 40Q33 38 39 33Q37 40 25 40Z","#fff698")+Et(41,14,6.4),electric:Q("M35 4H56L39 24H57L14 61L24 38H6Z","gold",be,3.8)+Q("M36 7H49L29 29H46L20 53L28 35H12Z","flash")+Q("M36 7H49L40 10L12 35Z","#fff")+Q("M31 30L46 28L22 50Z","#ffffae")+Q("M14 11L21 10L17 18L10 21Z","heat",be,2)+Q("M44 48L53 43L51 52L41 56Z","heat",be,2),smoke:Q("M12 48C-1 39 3 24 16 23C17 9 34 3 44 14Q56 12 57 24Q65 35 54 44Q59 58 44 58Q28 57 10 59Q19 56 20 50Z","ash",be)+Q("M9 40Q10 29 20 29C33 30 25 44 20 38C22 45 34 41 32 33C29 20 9 21 9 40Z","#fff")+Q("M21 22C23 10 38 10 41 18C46 18 52 18 52 26Q47 19 39 23Q35 13 21 22Z","#fffaf1")+Q("M52 39C49 48 39 47 35 42Q31 50 22 49Q26 55 15 57C24 54 33 54 42 55Q55 56 52 45L55 42Z","#68669f")+Q("M54 32C56 40 46 47 39 42C29 37 36 23 45 27Q51 30 47 35Q46 30 42 32Q38 37 45 39Q51 39 54 32Z","#fff")+Q("M26 51Q39 53 45 48Q45 53 26 51Z","#d1dbff"),dark:Q("M36 5Q10 6 6 30C3 48 21 62 37 59Q54 56 60 39C35 51 17 22 36 5Z","shade",be)+Q("M28 9C13 12 5 32 13 43Q9 28 22 20Q24 13 28 9Z","#c1ecff")+Q("M26 13C13 36 41 57 56 43C37 49 19 31 26 13Z","soul")+Q("M43 5Q44 19 57 21Q44 22 43 35Q41 22 30 21Q41 19 43 5Z","soul",be,2.6)+Et(43,20,7.5)+Et(54,31,4)+Et(22,46,5.8),ember:Ni(Q("M31 32C24 19 13 24 4 5Q2 20 12 29L4 25Q7 37 18 40L11 41Q18 51 29 47L36 37Z","flame",be,3)+Q("M7 13Q11 28 26 32L13 24Q16 29 28 38Q17 37 11 32Q18 42 32 42Q27 25 22 24Q13 21 7 13Z","heat"))+Q("M26 38Q21 30 29 21L24 13L34 18Q41 16 43 23L37 24C31 32 47 38 33 60C33 53 24 55 22 47Z","flame",be,2.8)+Q("M30 26Q29 35 38 39L33 54L25 43Q30 43 30 26Z","heat")+Q("M32 19L37 21L35 23Z",be)+Et(32,42,7),brook:Q("M32 7C18 24 6 28 6 41C6 53 18 60 32 60C45 60 58 55 58 42C58 29 45 25 32 7Z","tide",be)+Ni(Q("M31 55Q9 56 5 41Q15 48 17 42Q7 37 4 24Q13 29 22 25L34 38Z","tide",be,2.5)+Q("M7 28Q13 33 21 29L25 44Q11 40 7 28Z","foam")+Q("M11 47Q22 51 29 46L30 53Q17 54 11 47Z","#caffff"))+Q("M25 11H39V22H49V35H39V46H25V35H15V22H25Z","foam","#124680",3)+Q("M28 14H36V25H46V30H18V25H28Z","#fff")+Et(20,14,6,"#e8fff8"),fern:Q("M6 15L32 4L58 15Q56 47 32 61Q8 47 6 15Z","gold",be,3.8)+Q("M12 18L32 10L52 18Q48 44 32 54Q16 44 12 18Z","fern","#503736",2.8)+Q("M32 12L50 20Q45 42 32 53Z","#116959")+Q("M32 47Q22 39 19 39L15 25Q25 26 28 35Q20 24 32 14Q44 24 36 35Q39 26 49 25L45 39Q42 39 32 47Z","sprout","#154f42",2.5)+Q("M32 15Q30 26 32 43Q22 25 32 15Z","#fffcc2")+Ni(Q("M16 27Q19 36 30 40Q25 32 16 27Z","#cfff69"))+is("M9 16L30 7M55 16L53 27","#fff7d0",2.4)+Et(16,14,6),voltclaw:Q("M14 37C2 39 0 19 13 18C13 0 35 0 41 12Q56 9 56 24Q64 34 53 40L18 40Z","shade",be)+Q("M7 27Q7 19 17 21C14 10 33 2 39 16Q22 11 23 26Q14 27 12 35Z","metal")+Q("M25 11L46 8L35 25L59 18L45 32L55 36L41 55L42 42L34 42L18 61L23 42L5 50L15 30L21 34L17 39L27 34L17 31Z","gold",be,3)+Q("M29 14L40 12L30 29L47 24L27 43L25 38L33 32L22 29Z","flash")+Q("M29 15L35 14L27 29L22 29Z","#fff")+Et(33,31,8),ashdrift:Q("M3 31C18 6 46 6 61 31Q31 63 3 31Z","ash",be)+fn(32,29,15,"shade",be,2.5)+fn(32,29,8,"#2c2043")+Q("M8 28Q28 14 54 25Q28 5 8 28Z","#fff3cf")+Et(27,23,6.5)+Q("M5 53Q8 46 20 45L7 40Q20 40 26 35Q32 30 38 33Q56 33 59 19C64 43 45 37 42 44L56 44Q52 49 43 50Q39 58 26 55Q13 51 5 53Z","ash",be,3)+Q("M16 41Q28 41 34 36Q43 38 53 33Q50 39 36 40Q27 44 16 41Z","#fff")+Q("M16 48Q37 50 46 45Q39 53 16 48Z","#f7eefe"),cinderwing:Q("M4 42Q4 22 38 7L31 20L60 4L51 31L46 26L41 44Q36 61 19 60C9 59 3 52 4 42Z","flame",be)+Q("M9 36L29 17L24 30L55 11L35 40L13 52Z","heat")+Q("M12 31L25 28L36 35L34 48L24 56L12 53L7 42Z","shade","#712136",2.5)+Q("M9 43L13 33L24 30L19 39Z","ruby")+Q("M24 31L33 36L28 43L21 39Z","#ffc255")+Q("M8 43L18 40L23 53L13 52Z","#6d2745")+is("M9 43L19 39L23 30M19 39L27 44L24 54M27 44L34 41","#ff9734",2.3)+Q("M45 49L60 31L53 52L43 57Z","flame",be,2.6)+Q("M7 17L22 6L10 24L5 24Z","heat",be,2.5)+Et(26,30,6),duskfire:Q("M15 50C4 42 3 28 11 16Q12 25 19 28Q14 13 36 3Q31 9 40 18Q47 25 43 34Q51 29 51 16C66 37 52 55 40 56Z","ruby",be,3.6)+Q("M17 45Q9 38 11 26Q15 34 26 36Q16 23 31 12C26 24 43 26 38 40Q48 38 54 28Q55 41 44 49Z","heat")+Q("M17 43L32 20L47 43L43 53L32 61L20 54Z","shade",be,2.8)+Q("M32 23L32 45L18 43Z","prism")+Q("M32 23L46 43L32 46Z","#3e214f")+Q("M20 45L32 46L33 58Z","#5e3479")+Q("M32 23L31 42L27 43Z","#ffbac3")+Et(28,32,6),nightveil:Q("M8 15L32 6L56 15Q56 46 32 60Q8 46 8 15Z","soul",be,3.5)+Q("M14 18L32 12L50 18Q48 43 32 54Q16 43 14 18Z","night","#274579",2.5)+Q("M32 14L49 19Q46 41 32 52Z","#251e4e")+Q("M30 45C21 42 14 36 21 24Q21 31 26 32Q24 21 36 16Q33 21 39 26Q44 33 39 38Q44 38 44 30Q48 42 30 45Z","soul")+Q("M32 23Q32 27 29 32Q27 37 33 41Q38 34 32 23Z","#fff")+Ni(Q("M17 49C6 44 2 35 4 26L14 33L10 35Q12 42 17 49Z","soul",be,2.5))+Et(15,17,6),wraith:Q("M41 6C18 2 3 18 4 35Q8 62 40 58C53 55 61 41 59 30Q43 47 30 32Q20 18 41 6Z","night",be)+Q("M31 8C10 14 19 34 27 36C6 32 9 13 31 8Z","soul")+Q("M54 9Q56 15 62 16Q56 17 54 26Q52 17 46 16Q53 14 54 9Z","prism",be,2)+Q("M35 13Q37 23 54 27C58 36 50 49 40 50L34 57L28 50Q11 46 14 26Q28 26 35 13Z","shade",be,2.8)+Q("M35 17Q30 29 18 30Q30 29 34 40Q38 29 51 28Q38 26 35 17Z","prism")+Q("M17 30Q25 31 32 38L30 42Q21 43 17 30ZM51 30Q40 31 36 38L38 42Q46 43 51 30Z","soul",be,1.8)+Et(35,26,6),nightbolt:Ni(Q("M28 20Q14 18 4 9C6 31 12 36 19 36L9 37Q12 45 24 48L36 35Z","night",be)+Q("M7 15Q13 25 29 25L30 34Q16 31 7 15Z","prism")+Q("M10 25Q20 34 29 34L28 40Q14 34 10 25Z","#a387ff"))+Q("M32 5L49 4L36 25L47 23L20 61L26 37L17 39Z","flash",be,3.4)+Q("M33 7L44 6L27 29L21 35Z","#fff")+Q("M27 48L32 34L41 28Z","#fffabd")+Et(33,21,6),umbra:Q("M32 2L40 13L53 10L51 25L62 32L51 40L53 53L40 51L32 62L24 51L11 53L13 40L2 32L13 25L11 10L24 13Z","flash",be,3)+fn(32,32,21,"gold","#ae4c2e",1.5)+fn(32,32,18.5,"prism","#fff3ad",2.3)+fn(34,30,16,"#2a154b")+Q("M18 31Q24 10 43 18Q31 12 24 19Q19 22 18 31Z","#f3c4ff")+Q("M15 34Q23 56 46 47Q22 62 15 34Z","#fff3b2")+Q("M32 21L38 31L32 42L26 31Z","prism","#fdf3b4",1.8)+Q("M32 23L32 33L27 31Z","#fff9df")+Et(18,46,8)+Et(45,16,5),"sig-ember":Q("M20 38Q18 25 5 11Q17 11 24 21L22 4L38 3L36 22Q44 12 59 10Q46 24 44 38Z","flame",be)+Q("M27 33Q23 24 16 18L30 26L28 7L34 6L32 27L48 18Q39 27 38 35Z","heat")+Q("M20 31Q32 27 44 31Q47 44 61 55Q34 64 3 55Q15 45 20 31Z","shade",be)+Q("M21 35L9 54L22 46L18 55L32 42L37 56L56 54L42 34Z","#612449")+Q("M20 31Q33 27 44 31L49 44L38 38L32 57L26 37L15 44Z","flame","#7f1a39",2)+Q("M20 32Q31 28 44 32L35 35L32 47L29 35Z","#fff899")+Ni(fn(8,28,3.8,"heat",be,2)),"sig-brook":Q("M15 43C-2 43 0 19 15 20C21 0 47 4 49 20C63 21 65 43 49 43Z","tide",be)+Q("M8 32Q7 22 19 23Q24 5 41 14Q26 13 23 27Q11 25 8 32Z","#fff")+[14,32,50].map(n=>'<g transform="translate('+n+" "+(n===32?3:0)+')">'+Q("M0 42Q-11 54 0 57Q11 55 0 42Z","foam",be,2.6)+"</g>").join("")+Q("M25 5H39V16H50V30H39V41H25V30H14V16H25Z","fern","#073c52",3.4)+Q("M28 8H36V19H47V25H36V37H28V25H17V19H28Z","#eefff6"),"sig-fern":Q("M32 4L45 17L61 9L55 28L61 29L49 42L54 45L32 61L10 45L15 42L3 29L9 28L3 9L19 17Z","sprout",be)+Ni(Q("M7 14L21 20L22 30L12 27ZM8 31L22 30L24 42L17 40Z","#fffbbe"))+Q("M13 24L32 12L51 24Q48 48 32 58Q16 48 13 24Z","fern","#123341",3)+Q("M32 15L48 25Q46 44 32 54Z","#17574f")+Q("M32 12L44 40L32 35L20 40Z","gold","#15403f",2.6)+Q("M32 15V31L23 36Z","#fffbd3")+Et(32,44,5),"sig-voltclaw":fn(32,32,22,"night",be)+Ni(Q("M20 5L3 36L13 34L9 54L25 25L15 28Z","gold",be,3)+Q("M17 14L7 33L14 32L19 29L11 31Z","#fffdeb"))+Q("M32 11L38 25L53 26L41 36L45 51L32 43L19 51L23 36L11 26L26 25Z","flash",be,3)+Q("M32 15L35 29L47 28L32 34L18 28L28 28Z","#ffffd2")+Et(32,32,7)+fn(32,56,3.6,"flash",be,2),"sig-ashdrift":Q("M9 39C0 30 4 17 16 17C17 2 40 0 45 11C58 8 66 26 55 35Q65 47 50 49L13 49Q-2 47 9 39Z","ash",be)+Q("M7 30Q8 18 20 21Q21 5 39 10Q23 10 24 25Q12 21 7 30Z","#fff")+Q("M20 44C2 34 14 13 32 13C53 13 60 37 44 44V53Q44 56 40 56H36V60H28V56H24Q20 56 20 53Z","sprout",be)+Ni(Q("M17 29L29 33Q29 42 22 41Q15 41 17 29Z","#332151"))+Q("M32 37L36 45H28Z","#332151")+is("M27 51V56M37 51V56",be,2.8)+Q("M18 26Q22 15 40 18Q25 19 18 26Z","#ffffce"),"sig-cinderwing":Q("M3 37Q6 12 42 3L24 18L30 18Z","flame",be)+Q("M26 61Q52 60 61 22L45 40L46 34Z","flame",be)+Q("M5 59Q9 29 34 16L31 25L59 5Q48 46 5 59Z","flame",be,3.5)+Q("M8 55L26 32L25 38L54 13Q34 46 8 55Z","heat")+Q("M7 29Q14 15 32 9L18 21L21 21ZM34 57Q49 51 55 33L43 48L43 43Z","#fff581")+Et(34,32,8),"sig-duskfire":Q("M32 3L40 19L56 9L50 25L62 29L49 37L56 55L39 48L32 61L24 48L7 55L14 38L2 30L15 25L8 9L24 19Z","ruby",be,3)+Q("M32 10L37 26L50 16L44 29L55 31L42 35L50 48L35 41L32 56L28 41L14 49L22 35L9 31L21 28L14 16L28 25Z","heat")+Q("M32 17L47 32L32 49L17 32Z","night","#761637",3)+Q("M32 19L31 34L19 32ZM44 32L34 35L32 46Z","prism")+Q("M32 15L36 28L49 32L35 35L32 49L29 35L15 32L28 29Z","#fff5a2")+Et(32,32,9),"sig-nightveil":Q("M4 48Q19 45 22 34L6 35L20 24L11 13L34 17L47 5L46 20L51 27L61 28L58 42L51 46L40 42L25 57L27 48Z","night",be)+Q("M23 30L35 21L44 12L41 24L29 33L34 34L12 47L26 34Z","soul")+Q("M32 46L39 27L44 21L50 30L58 30L56 40L50 43L40 38Z","#231744")+Q("M31 27L47 29Q46 43 31 27Z","#84fff7")+Q("M56 32L51 33L55 36Z","#a1fff9")+Q("M4 17L23 6L35 10L20 12ZM8 59L28 45L22 55Z","soul",be,2.5)+Et(42,31,5),"sig-wraith":[0,60,120,180,240,300].map(n=>'<g transform="rotate('+n+' 32 32)">'+Q("M32 3L38 11L36 15L42 12L42 18L36 23L36 33H28V23L22 18L22 12L28 15L26 11Z","soul",be,2.7)+Q("M32 5L32 27L29 21L25 16L32 19L29 11Z","#f6ffff")+"</g>").join("")+Q("M32 18L44 25V39L32 46L20 39V25Z","tide","#1e3d72",3)+Q("M32 20L36 29L43 32L36 35L32 44L28 35L21 32L28 29Z","#fff"),"sig-nightbolt":Q("M4 15L39 14L29 24L58 24L23 50L29 41L6 48L15 32L3 33L13 26Z","night",be)+Q("M7 18L33 17L18 23ZM8 31L22 26L18 32ZM10 44L27 34L25 39Z","#ce98ff")+Q("M24 6L61 30L20 58L31 39L10 41L29 24L41 27Z","flash",be,3.5)+Q("M30 12L57 30L43 34L20 37L31 27L48 32Z","#fffbde")+Q("M46 35L27 51L36 37Z","#ff9421")+Et(50,31,7),"sig-umbra":Ni(Q("M29 55Q6 51 4 24L13 32Q11 15 24 4Q20 24 31 28Z","prism",be)+Q("M8 31L18 39Q10 21 21 11Q16 32 28 39L28 52Z","#6037ae"))+Q("M32 29C14 5 1 31 32 52C63 31 50 5 32 29Z","ruby",be,3)+Q("M17 30Q18 19 28 26Q20 24 17 30Z","#fff0ce")+Q("M17 8L27 12L32 3L37 12L47 8L42 19H22Z","gold",be,2.7)+Q("M21 49L32 55L43 49L32 61Z","gold",be,2.6)+Et(32,33,8,"#fff6d6")},sm='<svg aria-hidden="true" focusable="false" width="0" height="0" style="position:absolute;width:0;height:0;pointer-events:none"><defs>'+Object.entries(Ou).map(w2).join("")+Object.entries(rm).map(([n,e])=>'<g id="a5-icon-'+n+'" stroke-linecap="round" stroke-linejoin="round">'+e+"</g>").join("")+"</defs></svg>"});function nt(n){return fm[n]?'<svg aria-hidden="true" viewBox="0 0 64 64"><use href="#c-'+n+'"/></svg>':om(n)}var lt,ma,hm,ct,fi,Tr,zu,um,lm,Vu,cm,S2,fm,dm,Ws=Fe(()=>{am();da();lt=n=>He[n].name,ma=n=>'<i class="portrait" style="background-size:'+100*tt.length+"% 100%;background-position:"+100*tt.indexOf(n)/(tt.length-1)+'% center"></i>',hm={honey:["fffdda","fff15e","ffad1f","d84d12"],leaf:["edff9c","afe831","40af3f","178662"],fruit:["fff4d2","ff7778","f82856","991a57"],ink:["fffddc","a9eeff","5993e1","3d449e"],aqua:["f4ffdf","60ffff","07c2de","0078c3"],violet:["fff4ff","edaaff","9745ff","5328af"],cloud:["ffffff","ffffff","c1e5ff","749ade"]},ct=(n,e,t=2.6)=>'<path d="'+n+'" fill="'+(e in hm?"url(#cay"+e+")":e)+'" stroke-width="'+t+'"/>',fi=(n,e,t,i)=>'<circle cx="'+n+'" cy="'+e+'" r="'+t+'" fill="url(#cay'+i+')" stroke-width="2.4"/>',Tr=(n,e)=>'<ellipse cx="'+n+'" cy="'+e+'" rx="4.3" ry="2.5" transform="rotate(-36 '+n+" "+e+')" fill="#fffed8" stroke="none"/>',zu=(n,e,t,i="honey")=>'<g transform="translate('+n+" "+e+") scale("+t/30+')">'+ct("M0 -30L9 -10L29 -9L14 5L18 25L0 16L-18 25L-14 5L-29 -9L-9 -10Z",i,3.3)+"</g>",um=(n,e)=>Array.from({length:n},(t,i)=>'<g transform="rotate('+i*360/n+' 32 32)">'+e+"</g>").join(""),lm=ct("M30 26Q29 11 12 6Q9 26 30 26L27 15Q39 0 54 8Q49 25 30 26","leaf")+fi(20,32,13,"fruit")+fi(43,32,13,"fruit")+fi(32,47,13,"fruit")+Tr(16,27)+Tr(39,27)+Tr(28,42),Vu=fi(32,32,18,"honey")+Tr(25,24)+um(8,ct("M27 10L32 2L37 10Z","honey",2)),cm=ct("M18 52C2 53 2 33 13 31Q11 21 22 21C28 4 53 13 51 30C62 30 66 52 49 52Z","cloud"),S2=ct("M7 53Q1 20 58 6Q58 22 43 26L55 25Q50 38 36 39L43 41Q33 50 23 48L13 57Z","cloud")+ct("M10 54Q20 33 44 20Q30 32 21 46L15 57Z","honey",2),fm={berry:lm,pear:ct("M30 18Q31 7 43 4","none",5)+ct("M31 17Q19 19 10 6Q30 3 31 17","leaf")+ct("M20 26C21 11 42 11 43 26C44 33 56 37 53 48C50 63 13 63 10 48C7 36 19 34 20 26Z","leaf")+Tr(21,39),sun:fi(32,38,21,"honey")+ct("M32 17Q26 4 10 6Q16 22 32 17Q51 21 54 6Q36 6 32 17","leaf")+Tr(23,30),day:Vu,auto:Vu+'<g transform="translate(16 22) scale(.7)">'+cm+"</g>",night:ct("M42 6C14 -1 -4 36 18 53C32 65 56 55 60 37C38 51 18 24 42 6Z","honey")+zu(47,19,11,"cloud"),rain:ct("M16 45L10 57M32 45L26 57M48 45L42 57","#6bdbff",6)+ct("M16 45L10 57M32 45L26 57M48 45L42 57","none",3).replace("stroke-width",'stroke="#89fbff" stroke-width')+'<g transform="translate(1 -8)">'+cm+"</g>",dusk:'<g transform="translate(0 7)">'+Vu+"</g>"+ct("M5 42H59V52H5Z","violet")+ct("M17 56H47","none",4),play:fi(32,32,26,"fruit")+ct("M7 39Q23 34 27 19Q26 13 24 8Q36 4 46 11Q40 12 36 21Q38 36 58 33Q58 46 47 53Q43 37 33 31Q19 34 18 54Q9 49 7 39","honey",1.6)+fi(31,23,8,"cloud")+Tr(17,19),fly:S2,feed:lm,heart:ct("M32 56Q3 38 5 21C6 5 24 4 32 17C41 4 59 6 59 22Q58 39 32 56Z","fruit")+Tr(16,17),journal:'<g transform="rotate(10 32 32)">'+ct("M12 10Q12 6 19 6H53V55H18Q10 55 10 48Z","ink")+ct("M54 48H17Q9 50 16 57H54Z","cloud")+ct("M11 13Q11 6 20 6V48Q11 48 11 54Z","honey")+zu(36,27,13)+ct("M33 49H43V62L38 58L33 62Z","fruit")+"</g>",crown:zu(32,33,27),compass:fi(32,32,28,"honey")+fi(32,32,22,"aqua")+um(4,ct("M32 12L30 16H34Z","#fff",1))+'<g transform="rotate(35 32 32)">'+ct("M32 6L23 32L32 56L41 32Z","cloud")+ct("M32 6L23 32H41Z","fruit")+fi(32,32,5,"honey")+"</g>",gear:ct("M26 2H38L40 10L45 12L52 8L60 18L54 24L55 29L63 32L61 44L52 44L48 49L50 56L39 62L34 55H29L24 62L13 56L15 48L11 44L3 44L1 32L9 29L10 24L4 18L12 8L19 12L24 10Z","cloud")+fi(32,32,15,"ink")+ct("M22 32A10 10 0 1 0 42 32A10 10 0 1 0 22 32","#092346"),back:ct("M37 9L13 32L37 55L47 45L34 32L47 19Z","honey",3),next:ct("M24 9L48 32L24 55L14 45L27 32L14 19Z","honey",3),close:ct("M16 7L32 23L48 7L57 16L41 32L57 48L48 57L32 41L16 57L7 48L23 32L7 16Z","honey"),add:ct("M25 7H39V25H57V39H39V57H25V39H7V25H25Z","honey"),sub:ct("M7 25H57V39H7Z","honey"),sound:ct("M5 21H17L33 8V56L17 43H5Z","honey")+ct("M41 21Q52 32 41 43M48 10Q68 32 48 54","none",5).replace("stroke-width",'stroke="#fff5ab" stroke-width')};dm=sm+'<svg class="art" width="0" height="0" aria-hidden="true"><defs>'+Object.entries(hm).map(([n,e])=>'<linearGradient id="cay'+n+'" x2="0" y2="1">'+e.map((t,i)=>'<stop offset="'+i/3+'" stop-color="#'+t+'"/>').join("")+"</linearGradient>").join("")+Object.entries(fm).map(([n,e])=>'<g stroke="#17223f" stroke-linejoin="round" stroke-linecap="round" id="c-'+n+'">'+e+"</g>").join("")+"</defs></svg>"});function Ue(n,e,t,i,r,s){let[o,a,c,l,h,f,d,p,y]=s.split(" ").map(m=>"#"+m);Hu[n]=Object.freeze({element:e,secondary:r===e?void 0:r,tip:i,wing:t,mark:r,main:o,shadow:a,light:c,belly:l,horn:h,accent:f,glow:d,ink:p,membrane:y})}function kl(n){if(!Object.hasOwn(pm,n))throw new RangeError("Unknown species");return pm[n]}var Hu,pm,Gu=Fe(()=>{da();Hu={};Ue("ember","fire","fire","fire","fire","dc4030 9d2330 fb6d39 ffd291 ffe3a5 ff9224 fff17b 8a1d2e ffa43b");Ue("nightveil","dark","dark","dark","dark","383c50 181c31 535a6c 799abe b4eaff 4fc5fa 94faff 101228 33446d");Ue("voltclaw","volt","volt","volt","volt","ffbf19 dd740e ffee50 fff0a2 383451 ffef3d fffdbb 19152e ffe33f");Ue("ashdrift","smoke","smoke","smoke","smoke","897f94 4d435d bcb0c5 ebdccd d2c2c4 f2c3ab fff4df 3e334b b7a2bb");Ue("cinderwing","fire","smoke","smoke","smoke","c85130 832833 ff8d3e ffc085 473549 ff9732 ffda87 46293a 92616d");Ue("duskfire","fire","dark","fire","dark","722039 2e1830 c9393b e58e68 efb493 ff6232 ffd074 231731 481d3a");Ue("wraith","smoke","smoke","dark","dark","574780 30254f 8e79ae c4c5ea e5d7ff b58df8 78fcf1 261e4a 635999");Ue("sunburst","fire","fire","volt","volt","ef6824 b33318 ff9e20 ffe9a3 743d30 ffc821 fff894 853025 ffac26");Ue("tempest","smoke","volt","smoke","volt","4b638e 29305b 8ea7bc efdfbc fcf0a7 ffd144 fff8ac 272543 929bc7");Ue("nightbolt","dark","dark","volt","volt","33234f 211339 6747a0 9381cc e8e3ff bb77ff ffec8c 160e2f 58309e");Ue("brook","smoke","water","water","smoke","27bccc 126487 62faf0 fdebc4 fff2c9 25f3e3 9bfffc 14508a 54efed");Ue("fern","fire","leaf","leaf","smoke","88ac30 416220 bde748 ffde91 b18550 eadc4b f7ff9c 395c21 aed32e");Ue("brine","volt","water","volt","volt","3988ad 1e497d 72e5ef f1dca0 404273 fbd16b fff0ab 152b5d 44bfc6");Ue("briar","dark","leaf","stone","dark","326853 162a36 4b9979 acbfa0 e8b684 e18083 ffade8 2d1b41 6b2673");Ue("umbra","dark","dark","dark","volt","251447 130c2c 572d76 8c638f c6a0ff fc56ba ffe5ab 140c33 9b307a");Ue("kite","volt","volt","volt","volt","7543c1 43218a ad6dee f9da9d ffee9f eaff7f fff8bf 3a1d6f b588e4");Ue("cinder","fire","stone","stone","fire","b95f39 622a28 df8851 f2b166 f5b95a edb051 ffef99 492332 b07034");Ue("opal","smoke","water","ice","dark","637ed2 2c448c 78bcfb c3f1f8 fbe8ff c89ae7 fffbf9 2d3983 d5bbf4");Ue("thicket","fire","leaf","stone","smoke","4d8444 234837 79bb51 e4e7a8 b7794e edbd58 f7eb94 533429 91b738");Ue("aurora","volt","water","ice","smoke","654ac9 302178 9e8dfe dfcaff 95efff 62ffad e7ff8c 37267a e965d7");Ue("star","fire","fire","fire","fire","e66331 aa3024 fda330 ffeaae fff5bb e8bd43 fffebb c74223 fcda50");Ue("sunroot","fire","leaf","petal","fire","78a22e 525722 b3d33f f8df99 d0882f ff8334 fff86a 782a19 ffad25");Ue("skytide","smoke","water","smoke","volt","5482c8 284a9d 86bbff ddeaff f3eeff ffc148 ffed91 3d346e 9bdcfb");Ue("jade","smoke","leaf","water","smoke","119675 0f455d 3ae4a9 e0ffbf 9af5d4 85ffb5 f6ffcb 124d51 8df590");Ue("puff","smoke","smoke","water","smoke","60c7ca 247389 8fe8ec fcf6d4 8c94ea f5afd7 fdeeff 3c6ea5 b7eefa");Ue("sprig","fire","leaf","water","dark","5fbb8d 236847 8ae655 e8f0ae c7ee86 48d7cd d3fef9 23654a 8aee95");Ue("flint","fire","stone","stone","dark","634647 3c252b 87605a e49d60 e3c490 ff6426 ffd657 281a27 cf4422");Ue("ribbon","volt","smoke","fire","volt","d04d93 782356 f784be fde6a1 fdf183 fedd37 fffba5 702879 f87072");Ue("coral","smoke","petal","water","fire","317cc3 253470 5bbee9 f8d6c0 ffaf90 ff836d ffe4bc 3b4173 f37d92");Ue("acorn","fire","stone","leaf","smoke","985a31 553123 c28941 f3d684 f3c65d 99c54c eeff83 52271e b57631");Ue("candle","fire","petal","fire","smoke","ef9233 ab431d f9c755 fff6be fff5ce ffda44 fff88c 6c3618 d45f23");Ue("squall","volt","stone","volt","volt","4e5aa2 182a4c 839be1 e8c788 e9bd69 ffdf44 fdf4a8 2c2148 b78346");Ue("glacier","smoke","ice","ice","dark","6babd0 355692 b6f5ff deffff f0edff 40d7ef fcffff 395b9e 99efff");Ue("orchid","smoke","petal","petal","smoke","33a78f 1c5766 69edb1 f8fbc1 fcc0f4 f383cb ffdfd6 76377e f389bd");Ue("comet","fire","stone","fire","volt","c6344c 7e1731 fd6d41 fcc584 f5d378 f58423 fff17b 501931 ea5738");Ue("eclipse","dark","volt","dark","dark","40408b 251849 6d59bd c0acf4 efc559 fbd160 fcfabc 1a1446 9470de");Ue("dew","smoke","leaf","water","smoke","66d7b5 247680 a7f6c7 fff0c5 a7e87a 26e6ff dcffff 164864 76dca4");Ue("soot","fire","fire","smoke","smoke","614656 301e34 99654e f0b382 ffaf56 ff7130 ffdb62 20132c c95d35");Ue("thimble","fire","leaf","stone","dark","b37345 6d2f32 ebaa55 ffe49a c9e092 aed858 ffe586 502332 8aae35");Ue("glass","dark","ice","ice","dark","234c68 122234 478aa4 ddf1fb 8afcfb 5cdaff f8ffff 12243b 47cacf");Ue("nettle","volt","volt","leaf","volt","6db426 187160 c3e338 f6f7a4 195443 f3ff4f fffec5 10382c 87cf23");Ue("moth","fire","petal","petal","fire","ef812a b7391b ffcf53 fff2cf ffe1a1 fff064 fffff0 6a2831 ffbe22");Ue("bell","smoke","water","petal","dark","829df2 424d95 b2edff effcff f6deff df9adc fff7f0 302858 a4b6f4");Ue("hook","volt","dark","stone","fire","ac2248 5d163d f35533 fbd7a7 ffd485 f69432 fff756 491b37 f4614a");Ue("fox","dark","smoke","petal","dark","ca482f 501838 ff8340 ffdcaf fff6d6 54e6ea bdffff 38152c 682556");Ue("amber","fire","stone","stone","volt","db850e 8e3016 ffc448 fff3b2 55342b 6cf29d fff876 54231e fdaa28");Ue("lace","dark","petal","leaf","dark","614f9c 272049 a481de ebdfff efc3fc ff9cce fffbff 23194a bd96f2");Ue("rime","smoke","ice","stone","volt","3d65b2 182e5a 69affc d0effa c4f8ff 45f1df edfffc 112846 769fd7");Ue("dawn","fire","petal","petal","smoke","ea6480 982148 ffa591 fff1b7 ffd584 ffbc27 fffbb8 702541 f99f51");Ue("solstice","dark","ice","ice","volt","103d67 0d163a 18679b f4edd8 d7ffff ffb326 fffca9 0d1332 26abdb");pm=Object.freeze(Object.fromEntries(tt.map(n=>{if(!Hu[n])throw new Error("Missing visual recipe for "+n);let{tier:e,name:t,role:i}=He[n];return[n,Object.freeze({...Hu[n],id:n,name:t,tier:e,role:i})]})))});function Zs(){return`<svg class="nestIcon" viewBox="0 0 64 64" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" stroke="#13294a" stroke-linejoin="round" stroke-width="3.3">
  <path fill="#4aaf84" d="M26 56Q5 53 4 31Q16 32 23 42M38 56Q59 53 60 31Q48 32 41 42"/>
  <path fill="#ffac26" d="M32 4C17 4 4 49 32 49C60 49 47 4 32 4Z"/>
  <path fill="#ffe380" stroke="none" d="M34 6C25 3 17 19 17 32Q31 34 34 6Z"/>
  <path fill="#fffbdc" stroke-width="2" d="M32 14L36 24L44 27L36 31L32 39L28 31L20 27L28 24Z"/>
  <path fill="#cb6d1e" d="M6 40Q32 49 58 40Q55 58 32 59Q9 58 6 40Z"/>
  <path fill="none" stroke="#ffdc6a" d="M11 45Q31 56 52 46M16 51Q31 45 48 51"/>
  <path fill="#60f8ec" stroke-width="2.5" d="M32 41L40 49L32 58L24 49Z"/>
 </svg>`}function Wu(n,e,t="egg"){Object.hasOwn(He,n)||(n="ember");let i=kl(n),r=He[n],s=T2[A2[n]||r.elements[0]],o=Math.max(0,Math.min(4,Math.floor(e)||0)),a="nest-"+t.replace(/[^a-zA-Z0-9_-]/g,"_")+"-",c="#142645",l=D=>"url(#"+a+D+")",h=(D,z="")=>`<use href="#${a+D}" transform="${z}"/>`,f=(D,z,U=!1)=>{let X=U?"radialGradient":"linearGradient",$=U?'cx="30%" cy="22%" r="79%"':'x1="0" x2="0" y1="0" y2="1"',B=z.map((G,ee)=>`<stop offset="${ee/(z.length-1)}" stop-color="${G}"/>`).join("");return`<${X} id="${a+D}" ${$}>${B}</${X}>`},d=l("gold"),p=l("reed"),y=l("frond"),m=l("paint"),g=l("fire"),u=l("halo"),v=`<defs>
   ${f("gold",["#ffffbf","#ffd360","#e98a1f","#a04618","#ffb332"])}
   ${f("reed",["#ffdf70","#db8327","#87371a","#501f20"])}
   ${f("frond",["#cbf672","#69c459","#158572","#085667"])}
   ${f("paint",[i.belly,i.light,i.main,i.shadow,i.ink],!0)}
   ${f("fire",["#ffffff",i.glow,i.accent])}
   <radialGradient id="${a}halo"><stop stop-color="#fff8b3"/><stop offset=".45" stop-color="${i.glow}" stop-opacity=".58"/><stop offset="1" stop-color="${i.accent}" stop-opacity="0"/></radialGradient>
   <clipPath id="${a}shell"><path d="${mm}"/></clipPath>
   <clipPath id="${a}lid"><path d="${Dl}V0H97Z"/></clipPath>
   <clipPath id="${a}cup"><path d="${Dl}V176H97Z"/></clipPath>
   <g id="${a}leaf">
    <path fill="${y}" d="M0 0Q-27 -1 -35 -41Q-4 -39 0 0Z" stroke="${c}" stroke-width="2.4"/>
    <path fill="#b9ff87" opacity=".64" d="M0 0L-30 -36Q-7 -26 0 0Z"/>
    <path fill="none" stroke="#156957" stroke-width="1.4" d="M0 0L-30 -36M-7 -9L-18 -12M-16 -20L-18 -28"/>
   </g>
  </defs>`,b=`<ellipse fill="${u}" opacity="${.37+.145*o}" cx="160" cy="99" rx="142" ry="102"/>
  <ellipse cx="160" cy="175" rx="148" ry="28" fill="#2bdbe5" opacity=".19"/>
  <ellipse cx="160" cy="177" rx="124" ry="19" fill="#001335" opacity=".48"/>
  <g stroke="#71fff0" fill="none" stroke-width="1.8" opacity=".8">
   <path d="M49 158C-18 170 16 191 91 197M109 201Q174 208 230 199M251 194C316 187 331 168 268 159"/>
   <path d="M13 159L29 158M36 182L60 185M261 182L298 174M241 202L252 201M274 157L298 159"/>
  </g>${Nl(h("leaf","translate(82 158) rotate(-35) scale(1.21)")+h("leaf","translate(93 157) rotate(18) scale(1.38)")+h("leaf","translate(111 153) rotate(50) scale(.94 1.24)")+h("leaf","translate(80 161) rotate(-5) scale(1.11)")+'<path fill="#ffd143" stroke="#743019" stroke-width="2" d="M66 123Q49 120 48 108Q65 107 66 123Z"/>')}
  <ellipse cx="160" cy="149" rx="98" ry="28" fill="${p}" stroke="${c}" stroke-width="4"/>
  <ellipse cx="160" cy="148" rx="88" ry="20" fill="#662820" stroke="#ffda75" stroke-width="2.7"/>
  <ellipse cx="160" cy="150" rx="78" ry="15" fill="${u}"/>`,x={Electric:"M93 71L125 90L109 91L128 116L95 100Z",Storm:"M90 91Q125 58 127 94Q114 77 98 109Q121 92 123 109Q99 106 94 143Z",Water:"M94 63Q124 77 112 95Q109 82 102 90Q100 116 127 102Q113 129 94 106Z",Nature:"M94 45Q114 55 118 83Q104 78 94 69M94 88Q120 90 123 116Q102 114 94 88Z",Fire:"M93 49Q118 65 113 89Q120 88 121 77Q131 109 94 120Q111 92 93 81Z",Smoke:"M93 79Q122 60 122 88Q122 103 112 95Q122 77 106 84Q100 99 124 113Q97 122 93 96Z",Dark:"M90 57L120 79L115 88L92 79M96 87L124 107L118 115L92 101Z",Ice:"M94 63L113 77L106 90L95 79M95 85L125 102L114 117L94 109Z",Earth:"M92 63L116 72L116 91L92 81M92 89L120 98L124 115L92 106Z",Light:"M93 82L106 76L110 63L114 77L123 85L112 89L106 109L102 89Z"}[r.elements[1]||r.elements[0]],T=Array.from({length:i.tier+1},(D,z)=>{let U=(z-i.tier/2)*11;return ga(160+U,42+U*U/100,5)}).join(""),A=`<path d="${mm}" fill="${m}" stroke="${c}" stroke-width="4"/>
  <g clip-path="${l("shell")}">
   <path fill="${i.accent}" opacity=".6" d="M88 40Q160 86 232 40V48Q160 98 88 48ZM89 100Q160 172 231 100V183H89Z"/>
   ${Nl(`<path fill="${i.membrane}" opacity=".86" stroke="${i.ink}" stroke-width="1.7" d="${x}"/>
    <path d="M105 101Q114 113 126 119L121 131L109 125Z" fill="${i.light}"/>
    <circle cx="122" cy="76" r="3.2" fill="${i.glow}"/>`)}
   <path d="M84 91Q107 122 135 124L160 139L185 124Q213 122 236 91L239 141L160 158L81 146Z" fill="${i.ink}" opacity=".89"/>
   <path d="M89 103Q120 136 160 137Q200 136 231 103L215 136L160 155L105 136Z" fill="${d}"/>
   <path d="M110 98Q111 41 154 23C101 25 86 111 117 135Z" fill="#fffed2" opacity=".24"/>
   <path d="M173 23Q215 66 204 113Q200 138 157 157Q227 155 229 104L200 31Z" fill="#0e1f57" opacity=".24"/>
   <path d="M187 34Q212 55 217 99" fill="none" stroke="${i.glow}" opacity=".56" stroke-width="3.5"/>
  </g>
  ${T}
  <g transform="translate(159 97)">
   <path d="M0 -37L14 -27L28 -23L32 4L22 24L0 36L-22 24L-32 4L-28 -23L-14 -27Z" fill="${d}" stroke="${i.ink}" stroke-width="2.8"/>
   <circle r="27.6" fill="${i.shadow}" stroke="#fff9b1" stroke-width="1.8"/>
   <circle r="24" fill="${i.ink}" opacity=".7"/>
   <path d="${s}" fill-rule="evenodd" fill="${g}" stroke="${i.ink}" stroke-width="1.35" transform="scale(.89)"/>
   <path d="M-26 -2Q-21 -26 2 -26Q-21 -23 -26 -2" fill="#fff" opacity=".54"/>
  </g>
  <path d="M121 56Q131 35 146 34Q151 39 140 45Q132 51 126 58Z" fill="#fffdf4" opacity=".84"/>
  <circle cx="119" cy="64" r="3.1" fill="#fff" opacity=".83"/>
  ${ga(184,71,6,"#fff")}`,S=o===1?"M101 71L117 61L129 70L145 57":Dl+"M129 70L131 83L123 94M180 51L177 40L186 34M187 66L195 89L189 99",C=`<g fill="none" clip-path="${l("shell")}">
   <path d="${S}" stroke="${i.ink}" stroke-width="${3+o}"/>
   <path d="${S}" stroke="#ffbd32" opacity=".44" stroke-width="${5+o}"/>
   <path d="${S}" stroke="#fffbd5" stroke-width="${1+o}"/>
  </g>`,M=`<path d="M69 139Q92 103 134 131L129 167L76 160Z" fill="${i.ink}" stroke="${i.glow}" stroke-width="3"/>
   <path d="M65 122L80 136L95 118L105 141L130 124L126 163Q85 174 65 122Z" fill="${m}" stroke="${i.ink}" stroke-width="3"/>
   <path d="M65 122L80 136L95 118L105 141L130 124" stroke="#fff4ae" fill="none" stroke-width="3"/>
   <path d="M80 146L111 153L122 146L120 166H97Z" fill="${d}"/>`,_=o===4?Nl(M):o===3?`<defs><g id="${a}body">${A+C}</g></defs>
    <path d="M105 67Q159 8 216 62L217 84Q160 118 103 86Z" fill="#ffe686"/>
    <g clip-path="${l("cup")}">${h("body")}</g>
    <g transform="translate(0 -13) rotate(-7 160 60)" clip-path="${l("lid")}">${h("body")}</g>
    <path d="${Dl}" clip-path="${l("shell")}" fill="none" stroke="#fffce9" stroke-width="4"/>`:A+(o?C:""),w=Array.from({length:14},(D,z)=>{let U=(z-6.5)*13.2,X=170-U*U*.0026;return`<g transform="translate(${160+U} ${X}) rotate(${-.3*U})">
    <path d="M-12 -8Q-5 -14 11 4L8 9Q2 -1 -12 -3Z" fill="${p}" stroke="#703010" stroke-width="1.6"/>
    <path d="M-12 7Q-9 -3 8 -7L11 -3Q-2 1 -7 10Z" fill="${d}" stroke="#793619" stroke-width="1.5"/>
   </g>`}).join(""),L=`<path d="M62 144Q156 191 258 144L235 180Q160 206 85 180Z" fill="${p}" stroke="${c}" stroke-width="4"/>
  <path d="M68 148Q160 186 252 148M81 174Q160 197 239 174" stroke="#ffbc44" stroke-width="4" fill="none"/>
  ${w}
  ${Nl(h("leaf","translate(108 178) rotate(-54) scale(.85)")+h("leaf","translate(97 178) rotate(-76) scale(.69)")+'<path d="M160 177Q118 192 94 168Q108 191 144 190L160 187Z" fill="'+d+'" stroke="#632618" stroke-width="1.7"/>')}
  <path fill="${d}" stroke="#59211d" stroke-width="2.5" d="M160 155L170 166L184 173L160 197L136 173L150 166Z"/>
  <path fill="${i.shadow}" stroke="#fff19b" stroke-width="1.3" d="M160 162L175 174L160 191L145 174Z"/>
  <path fill="${g}" d="M160 164L169 173L160 187L151 173Z"/>
  ${ga(160,172,8,"#fff")}`,E=o<2?"":Array.from({length:o===4?16:9},(D,z)=>`<path transform="rotate(${(z%2?1:-1)*(23+z*5)} 160 104)" d="M157 73L${146+z%3*4} ${4+z*2}L164 60Z" fill="${i.glow}" opacity="${.055*o}"/>`).join(""),I=[[64,67],[255,96],[224,32],[90,48],[245,59],[77,103],[132,21],[280,114],[53,90],[195,15]].slice(0,2+2*o).map(([D,z],U)=>ga(D,z,U%2?5:8,U%3?i.glow:"#fff")+ga(D+9,z+8,3,"#fff")).join(""),k=o<3?"":[[90,70,-18],[231,77,39],[201,26,-12],[65,90,19],[255,48,52],[105,31,-42]].slice(0,o===4?6:2).map(([D,z,U])=>`<path transform="translate(${D} ${z}) rotate(${U})" d="M-6 -7L5 -2L1 9L-5 5Z" fill="${m}" stroke="${i.glow}" stroke-width="1.6"/>`).join("");return`<svg class="nurseryEgg" viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">
  ${v+b+E+_+L+I+k}
 </svg>`}var T2,A2,E2,mm,Dl,Nl,ga,Zu=Fe(()=>{Gu();T2={Fire:"M1 -26Q19 -14 13 -4L20 -7Q25 16 2 23Q9 15 -2 1Q-2 11 -9 15L-7 22Q-27 11 -17 -9L-11 -2Q-2 -8 1 -26Z",Water:"M-24 12Q-15 13 -10 -3C-1 -32 25 -21 24 -7Q16 -16 10 -8C0 6 21 11 24 3C20 25 -10 24 -24 12Z",Nature:"M-12 19Q-34 -13 20 -23Q27 18 -5 20L9 -9Z",Dark:"M10 -22C-25 -27 -33 19 -2 23Q16 25 23 6C3 21 -18 -11 10 -22ZM11 -16L14 -7L22 -4L14 -1L11 7L8 -1L0 -4L8 -7Z",Electric:"M3 -24L20 -24L5 -6L19 -6L-10 25L-4 4H-20Z",Ice:"M0 -26L8 -6L22 -13L12 6L20 10L3 23L4 4L0 -8L-4 4L-3 23L-20 10L-12 6L-22 -13L-8 -6Z",Smoke:"M-21 21Q-4 15 -17 4C-35 -18 9 -34 19 -12C29 12 0 22 -7 4C-10 -7 6 -8 5 2Q15 -1 9 -9C1 -17 -17 -8 -8 5Q4 23 -21 21Z",Storm:"M-24 16C-22 -3 6 1 12 -11Q15 -20 4 -14Q17 -31 24 -14C29 1 -6 -1 -24 16ZM-14 21Q-1 4 23 4Q21 16 10 20Q15 8 -14 21Z",Earth:"M0 -23L22 -11L19 9L0 24L-19 9L-22 -11ZM0 -11L-11 -5L0 11L11 -5Z",Light:"M0 -26L6 -7L23 0L6 7L0 26L-6 7L-23 0L-6 -7Z",crown:"M-23 -14L-10 -4L0 -22L10 -4L23 -14L17 12H-17ZM-16 16H16L15 21H-15Z",bud:"M0 -24Q16 -14 5 4Q14 -12 23 -11Q23 9 6 14L0 22L-6 14Q-23 9 -23 -11Q-14 -12 -5 4Q-16 -14 0 -24Z",bell:"M-22 13Q-15 8 -15 -1Q-15 -15 -5 -16C-5 -27 5 -27 5 -16Q15 -15 15 -1Q15 8 22 13ZM-6 17H6Q0 30 -6 17Z",sun:"M0 -25L6 -13L18 -18L13 -6L25 0L13 6L18 18L6 13L0 25L-6 13L-18 18L-13 6L-25 0L-13 -6L-18 -18L-6 -13ZM0 -8A8 8 0 1 1 0 8A8 8 0 1 1 0 -8Z",droplet:"M0 -24C-9 -9 -19 -5 -18 6C-17 28 17 28 18 6Q19 -4 0 -24ZM-4 -5Q-11 7 -2 14Q-20 10 -4 -5Z",moth:"M0 -5Q-7 -19 -24 -21Q-26 -4 -15 2Q-25 8 -16 19Q-6 22 0 9Q6 22 16 19Q25 8 15 2Q26 -4 24 -21Q7 -19 0 -5ZM-17 -12L-6 -3L-17 -5ZM17 -12L17 -5L6 -3Z",burr:"M-21 -4Q-20 -14 -6 -15Q-4 -19 -9 -23L1 -24L5 -16Q19 -14 21 -4ZM-17 0H17Q18 15 0 23Q-18 15 -17 0Z",fox:"M-22 -22L-8 -13L8 -13L22 -22L18 -1L22 8L0 23L-22 8L-18 -1ZM-15 -3L-6 1L-3 9L-12 5ZM15 -3L12 5L3 9L6 1Z",hook:"M-7 -20H7L3 0Q6 16 15 1L9 0L21 -14Q27 17 6 22Q-14 23 -10 -4L-19 -1Z",feather:"M-18 21L-12 10Q-16 -19 20 -24L17 -10L6 -6L16 -5L11 6L-5 12L7 -8Z",comet:"M24 -23L16 -3Q16 17 0 18L-23 22L-11 9L-23 9L-1 -11L-1 -3ZM3 -3A8 8 0 1 0 4 -3Z",sprout:"M-2 22L-4 7Q-25 9 -23 -10Q-8 -10 0 1Q-1 -20 23 -22Q25 1 5 3L3 22Z",thorn:"M-14 22L-22 6L-15 8L-22 -7L-13 -3Q-13 -21 0 -22Q13 -21 13 -3L22 -7L15 8L22 6L14 22ZM0 -12L-5 -1L0 13L5 -1Z",fang:"M-23 -20L-2 -12L-7 20Q-24 5 -23 -20ZM23 -20L2 -12L7 20Q24 5 23 -20Z",paw:"M-14 12Q0 -16 14 12Q19 24 0 19Q-19 24 -14 12ZM-18 -9A5 7 0 1 0-17 -9ZM-7 -21A5 7 0 1 0-6 -21ZM6 -21A5 7 0 1 0 7 -21ZM18 -9A5 7 0 1 0 19 -9Z"},A2={cinderwing:"feather",wraith:"Smoke",sunburst:"sun",tempest:"Storm",nightbolt:"Electric",brine:"Electric",briar:"bud",umbra:"crown",cinder:"Earth",opal:"droplet",aurora:"Light",star:"Light",sunroot:"sprout",skytide:"Storm",jade:"Nature",sprig:"sprout",flint:"fang",coral:"bell",acorn:"burr",orchid:"bud",comet:"comet",eclipse:"Dark",dew:"droplet",soot:"paw",thimble:"thorn",nettle:"Electric",moth:"moth",bell:"bell",hook:"hook",fox:"fox",lace:"Dark",rime:"fang",dawn:"feather",solstice:"sun"},E2="M0 -10Q1 -1 8 0Q1 1 0 10Q-1 1 -8 0Q-1 -1 0 -10Z",mm="M160 20C126 20 99 73 99 107C99 144 124 166 160 166C196 166 221 144 221 107C221 73 194 20 160 20Z",Dl="M97 72L117 61L129 70L145 57L157 67L180 51L187 66L205 58L224 75",Nl=n=>n+'<g transform="translate(320) scale(-1 1)">'+n+"</g>",ga=(n,e,t,i="#fff6ac")=>`<path transform="translate(${n} ${e}) scale(${t/10})" d="${E2}" fill="${i}"/>`});function Xu(n,e){let t=e.book[n]||0;return'<span class="orb tier'+He[n].tier+'">'+ma(n)+(t?nt(t===2?"crown":"heart"):"")+"</span>"}function Ki(n,e){let t=ui(e);if(t&&t.host===n&&Qt(t.id))return t.clue;let[i,r,s]=$n[n],o=e.book[n]||0;return o===2?"Memory found \xB7 "+jn[Fl(n)].name:o===1?(r==="fly"?"Fly":"Play")+" "+C2[s]+" to make a memory.":$n[n][3]}function gm(n,e,t,i){let r=e.cover?'<span class="orb tier'+He[e.cover].tier+'">'+ma(e.cover)+"</span>":nt("journal"),s=n?"back":"leave";Ge("top").innerHTML='<div class="place"><button id="'+s+'" aria-label="'+(n?"Back to island":"Back to Tidehaven")+'">'+nt("back")+"</button><div><small>"+(n?He[n].rarity:"Dragon Isles")+"</small><h1>"+(n?lt(n):"Starfall Cay")+'</h1></div></div><div id="tools">'+dn("weather",t,"Change weather")+(n?'<button class="medal" id="favorite" aria-pressed="'+(e.fave===n)+'" aria-label="Favourite dragon">'+nt("heart")+"</button>":dn("settings","gear","Island settings"))+"</div>",Ge("bottom").innerHTML=n?'<div class="inspect"><div class="intro">'+dn("prev","back","Previous dragon")+'<button class="summary" id="entry"><span id="status"></span><span id="hint">'+Ki(n,e)+"</span></button>"+dn("next","next","Next dragon")+'</div><div class="trio">'+Qu("feed","feed","Feed")+Qu("play","play","Play")+Qu("fly","fly","Fly")+"</div></div>":'<nav><button id="dragons">'+Xu(e.fave||"ember",e)+"<span><small>11 residents</small>Dragons</span></button>"+dn("overview","compass","Frame entire island")+'<button id="journal">'+r+"<span><small>"+di(e)+" / 11</small>Journal</span></button></nav>",Ge("lens").innerHTML=dn("plus","add","Zoom in")+dn("minus","sub","Zoom out"),Ge("snacks").innerHTML='<b>Choose a free treat</b><div class="trio">'+Object.keys(Qs).map(o=>'<button data-snack="'+o+'">'+nt(o)+Qs[o]+"</button>").join("")+"</div>",document.body.dataset.focus=n||""}function ym(n,e,t,i,r,s){let o=(m,g)=>'<section class="panelhead"><div><small>'+g+"</small><h2>"+m+"</h2></div>"+dn("close","close","Close")+"</section>",a='<button class="hab bookLink" id="collection">'+nt("journal")+"<span><b>Dragon Collection</b><small>"+Hs(t)+" / 50 found \xB7 "+(t.seek?"Resume trail":"Follow clues")+"</small></span>"+nt("next")+"</button>",c=t.nursery,l='<button class="hab bookLink" id="nursery">'+Zs()+"<span><b>Starfall Nursery</b><small>"+(c?.egg?c.egg.stage===3?"Ready to hatch":"Care for your egg":(c?.roster.length||5)-5+" / 46 hatched \xB7 Pair dragons")+"</small></span>"+nt("next")+"</button>",h=m=>t.book[m]===2?"Memory found":t.book[m]===1?"Friend":"Meet me",f=m=>'<button class="card" data-visit="'+m+'">'+Xu(m,t)+"<span>"+lt(m)+"</span><small>"+h(m)+"</small></button>",d=m=>'<div class="grid">'+m.map(f).join("")+"</div>",p=m=>{let g=jn[m];return'<button class="hab" data-home="'+m+'"><i class="building '+m+'"></i><span><b>'+g.name+"</b><small>"+g.gift+" \xB7 "+(Sr(t,m)?"Lit":Uu(t,m)+" / "+g.members.length)+"</small></span>"+nt("next")+"</button>"};if(n==="dragons")return o("Dragons","11 residents")+a+l+"<p>Choose a dragon to follow. A heart marks a friend and a star marks a memory.</p>"+d(Ln);if(n==="journal")return o("Island journal",di(t)+" / 11 memories")+a+l+'<p>Offer a favourite treat. Then play or fly in the right weather. Tap the sky button to change it any time.</p><div class="reward">'+nt("crown")+"<div><b>"+(di(t)===11?"The beacon shines!":"Wake the beacon")+"</b><p>"+(di(t)===11?"Visit the falls at night to see the light above the island.":"Make a memory with every resident of a home to light it up. Light all four homes to restore the beacon.")+'</p></div></div><button id="chooseLodge" class="hab" '+(di(t)?"":"disabled")+'><img src="lodge.webp" alt="" width="55" height="55"><span><b>Keeper\u2019s lodge</b><small>'+(t.lodge?"Move your lodge":di(t)?"Choose a spot":"Unlock with your first memory")+"</small></span>"+nt("next")+"</button>"+rs.map(p).join("")+'<button class="gold wide" id="find">'+(di(t)===11?"Visit the beacon":"Find next dragon")+"</button>";if(rs.includes(n)){let m=jn[n];return o(m.name,"Habitat \xB7 "+m.members.length+(m.members.length===1?" resident":" residents"))+'<div class="reward">'+nt(Sr(t,n)?"crown":"heart")+"<div><b>"+m.gift+"</b><p>"+(Sr(t,n)?"All memories found. This home is lit forever.":"Make a memory with each resident to light up this home.")+"</p></div></div>"+d(m.members)+'<button class="wide gold" data-look="'+n+'">See habitat</button>'}if(n==="weather")return o("Island sky","Time & weather")+"<p>"+(e?Ki(e,t):"Auto cycles through sunny days, showers, sunsets and starry nights.")+'</p><div class="weathergrid">'+Ll.map(m=>'<button data-weather="'+m+'" aria-pressed="'+(t.sky===m)+'">'+nt(m)+Xs[m]+(t.sky===m?" \u2713":"")+"</button>").join("")+"</div>";if(n==="entry"){let m=He[e];return o(lt(e),m.rarity+" \xB7 "+m.elements.join(" / "))+a+'<div class="reward">'+Xu(e,t)+"<div><b>"+h(e)+"</b><p>"+Ki(e,t)+"</p></div></div><p>"+$n[e][4]+"</p><p>"+(s.includes(e)?"Your Sky League crest is displayed beside this dragon.":"Win this dragon\u2019s trial in Sky League for a crest.")+"</p>"+p(Fl(e))+'<button id="changeWeather" class="gold wide">Change weather</button>'}let y=(m,g,u)=>'<button data-pref="'+m+'" aria-pressed="'+u+'">'+g+"<b>"+(u?"On":"Off")+"</b></button>";return o("Island settings","Breeding & Discovery \xB7 10.0")+'<div class="settings">'+y("sound","Island sound",!r.muted)+y("low","Reduced motion",r.low)+'<button data-pref="graphics">Graphics <b>'+{auto:"Auto",live:"Live 3D",sprites:"2.5D"}[r.graphics]+'</b></button><button data-pref="photo">Hide controls '+nt("next")+"</button></div><p>Drag to explore and pinch to zoom. Tap the compass for the full island. Tap a dragon or its home to visit.</p><p>These eleven residents stay on Starfall Cay. Treats are free. Memories brighten the island and leave combat stats unchanged.</p>"}var Ge,Qs,Xs,C2,rs,Fl,di,dn,Qu,Ul=Fe(()=>{Zu();Gs();Ws();da();Pl();Ge=n=>document.getElementById(n),Qs={berry:"Berries",pear:"Pear",sun:"Sunfruit"},Xs={day:"Day",dusk:"Sunset",night:"Night",rain:"Rain",auto:"Auto"},C2={day:"in sunshine",night:"at night",rain:"in the rain",dusk:"at sunset"},rs=Object.keys(jn),Fl=n=>rs.find(e=>jn[e].members.includes(n)),di=n=>Ln.filter(e=>n.book[e]===2).length,dn=(n,e,t)=>'<button class="medal" id="'+n+'" aria-label="'+t+'">'+nt(e)+"</button>",Qu=(n,e,t)=>'<button id="'+n+'">'+nt(e)+"<span>"+t+"</span></button>"});function or(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function st(n,e,t){return Math.max(e,Math.min(t,n))}function Qf(n,e){return(n%e+e)%e}function L2(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function R2(n,e,t){return n!==e?(t-n)/(e-n):0}function Ca(n,e,t){return(1-t)*n+t*e}function P2(n,e,t,i){return Ca(n,e,1-Math.exp(-t*i))}function I2(n,e=1){return e-Math.abs(Qf(n,e*2)-e)}function k2(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function D2(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function N2(n,e){return n+Math.floor(Math.random()*(e-n+1))}function F2(n,e){return n+Math.random()*(e-n)}function U2(n){return n*(.5-Math.random())}function B2(n){n!==void 0&&(xm=n);let e=xm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function O2(n){return n*Ea}function z2(n){return n*po}function V2(n){return(n&n-1)===0&&n!==0}function H2(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function G2(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function W2(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),h=o((e+i)/2),f=s((e-i)/2),d=o((e-i)/2),p=s((i-e)/2),y=o((i-e)/2);switch(r){case"XYX":n.set(a*h,c*f,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*f,a*l);break;case"ZXZ":n.set(c*f,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*y,c*p,a*l);break;case"YXY":n.set(c*p,a*h,c*y,a*l);break;case"ZYZ":n.set(c*y,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function yi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function xt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function qf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ia(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function L0(){let n=Ia("canvas");return n.style.display="block",n}function mo(n){n in bm||(bm[n]=!0,console.warn(n))}function R0(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Z2(){let n={enabled:!0,workingColorSpace:fs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===vt&&(r.r=ar(r.r),r.g=ar(r.g),r.b=ar(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(r.r=uo(r.r),r.g=uo(r.g),r.b=uo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===mr?Ra:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return mo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return mo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[fs]:{primaries:e,whitePoint:i,transfer:Ra,toXYZ:_m,fromXYZ:Mm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vn},outputColorSpaceConfig:{drawingBufferColorSpace:Vn}},[Vn]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:_m,fromXYZ:Mm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vn}}}),n}function ar(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function uo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function $u(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?pc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Ju(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){os.fromArray(n,s);let a=r.x*Math.abs(os.x)+r.y*Math.abs(os.y)+r.z*Math.abs(os.z),c=e.dot(os),l=t.dot(os),h=i.dot(os);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}function ff(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function ry(n,e,t,i,r,s,o,a){let c;if(e.side===yn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===lr,a),c===null)return null;Jl.copy(a),Jl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Jl);return l<t.near||l>t.far?null:{distance:l,point:Jl.clone(),object:n}}function Kl(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,ql),n.getVertexPosition(c,Yl),n.getVertexPosition(l,$l);let h=ry(n,e,t,i,ql,Yl,$l,km);if(h){let f=new F;sr.getBarycoord(km,ql,Yl,$l,f),r&&(h.uv=sr.getInterpolatedAttribute(r,a,c,l,f,new Ze)),s&&(h.uv1=sr.getInterpolatedAttribute(s,a,c,l,f,new Ze)),o&&(h.normal=sr.getInterpolatedAttribute(o,a,c,l,f,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new F,materialIndex:0};sr.getNormal(ql,Yl,$l,d.normal),h.face=d,h.barycoord=f}return h}function ys(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function an(n){let e={};for(let t=0;t<n.length;t++){let i=ys(n[t]);for(let r in i)e[r]=i[r]}return e}function sy(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Yf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}function nc(n,e,t,i,r,s){co.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Ma.x=s*co.x-r*co.y,Ma.y=r*co.x+s*co.y):Ma.copy(co),n.copy(e),n.x+=Ma.x,n.y+=Ma.y,n.applyMatrix4(k0)}function $f(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,f){let d=(o-s)/l-(a-s)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+f)+(c-a)/f;d*=h,p*=h,r(o,a,d,p)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}function dy(n,e){let t=1-n;return t*t*t*e}function py(n,e){let t=1-n;return 3*t*t*n*e}function my(n,e){return 3*(1-n)*n*n*e}function gy(n,e){return n*n*n*e}function bf(n,e,t,i,r){return dy(n,e)+py(n,t)+my(n,i)+gy(n,r)}function oc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function yy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Kf(n,e,t,i){let r=Ay(i);switch(t){case zf:return n*e;case $c:return n*e/r.components*r.byteLength;case jc:return n*e/r.components*r.byteLength;case Hf:return n*e*2/r.components*r.byteLength;case Jc:return n*e*2/r.components*r.byteLength;case Vf:return n*e*3/r.components*r.byteLength;case ei:return n*e*4/r.components*r.byteLength;case Kc:return n*e*4/r.components*r.byteLength;case Ja:case Ka:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case el:case tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case th:case ih:return Math.max(n,16)*Math.max(e,8)/4;case eh:case nh:return Math.max(n,8)*Math.max(e,8)/2;case rh:case sh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case oh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ah:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ch:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case hh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case uh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case fh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case dh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ph:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case mh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case gh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case yh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case xh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case vh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case bh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case _h:case Mh:case wh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Sh:case Th:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ah:case Eh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ay(n){switch(n){case Si:case Ff:return{byteLength:1,components:1};case To:case Uf:case Ao:return{byteLength:2,components:1};case qc:case Yc:return{byteLength:2,components:4};case Ur:case Xc:case Ti:return{byteLength:4,components:1};case Bf:case Of:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}var Gm,Rf,Wm,Pf,Fc,Bi,lr,yn,bt,wi,hs,Ya,If,kf,Zm,kr,Qm,Xm,qm,Ym,$m,jm,Jm,Km,lc,cc,e0,t0,n0,i0,r0,s0,o0,a0,l0,Uc,Bc,Oc,us,zc,Vc,Hc,Gc,Df,c0,h0,pr,u0,f0,d0,p0,m0,g0,y0,Nf,ms,gs,Wc,Zc,$a,hc,Ir,uc,Rn,x0,ja,vi,Qc,Oi,Si,Ff,Uf,To,Xc,Ur,Ti,Ao,qc,Yc,Eo,Bf,Of,zf,Vf,ei,fo,Co,$c,jc,Hf,Jc,Kc,Ja,Ka,el,tl,eh,th,nh,ih,rh,sh,oh,ah,lh,ch,hh,uh,fh,dh,ph,mh,gh,yh,xh,vh,bh,_h,Mh,wh,Sh,Th,Ah,Eh,La,fc,ac,wf,Sf,Tf,v0,b0,Gf,_0,mr,Vn,fs,Ra,vt,cs,Af,M0,w0,S0,Wf,T0,A0,E0,C0,dc,Zf,xi,Pa,cr,sn,xm,Ea,po,Xf,Ze,hr,F,qu,vm,je,Yu,bm,_m,Mm,ht,qs,pc,Q2,go,X2,ju,gn,dt,mc,Kn,ka,gc,Ui,er,pi,Bl,Ys,$s,js,Ar,Er,ss,ya,Ol,zl,os,q2,xa,Ku,Dr,tr,ef,Vl,Cr,tf,Hl,nf,yc,mt,Js,mi,Y2,$2,Lr,Gl,On,wm,Sm,bi,Da,j2,Tm,Ks,nr,Wl,va,J2,K2,Am,Em,Cm,Lm,ey,eo,rf,Lt,gi,ir,sf,rr,to,no,Rm,of,af,lf,cf,hf,uf,sr,P0,Rr,Zl,se,on,ty,ur,en,Gt,Ql,ny,Ot,Na,Fa,Qe,iy,Jn,df,io,zn,ba,jt,gt,Pm,as,Xl,Im,ql,Yl,$l,pf,jl,km,Jl,Xe,yo,I0,oy,ay,tn,Ua,Pr,Dm,Nm,mn,ro,so,xc,Ba,vc,Bt,ly,xo,fr,bc,pn,Oa,vo,oo,_a,ao,lo,co,Ma,k0,ec,wa,tc,Fm,mf,Um,za,_c,Va,ho,Bm,ic,Om,cy,Sa,Ta,bo,gf,hy,uy,Fi,ls,fy,rc,_o,Ha,Ga,Wa,Mc,Za,sc,yf,xf,vf,Xt,Mo,Qa,_i,Xa,nn,wc,Sc,ds,Tc,Ac,Ec,Hn,Nr,Cc,Lc,Rc,qa,Fr,Pc,Ic,D0,kc,wo,ps,_f,zm,Vm,Dc,Hm,Aa,Mf,Ef,So,Mi,Cf,dr,Nc,jf,xy,Jf,vy,by,_y,My,wy,Sy,Ty,Lf,Ct,Lw,ed=Fe(()=>{Gm=0,Rf=1,Wm=2,Pf=1,Fc=2,Bi=3,lr=0,yn=1,bt=2,wi=0,hs=1,Ya=2,If=3,kf=4,Zm=5,kr=100,Qm=101,Xm=102,qm=103,Ym=104,$m=200,jm=201,Jm=202,Km=203,lc=204,cc=205,e0=206,t0=207,n0=208,i0=209,r0=210,s0=211,o0=212,a0=213,l0=214,Uc=0,Bc=1,Oc=2,us=3,zc=4,Vc=5,Hc=6,Gc=7,Df=0,c0=1,h0=2,pr=0,u0=1,f0=2,d0=3,p0=4,m0=5,g0=6,y0=7,Nf=300,ms=301,gs=302,Wc=303,Zc=304,$a=306,hc=1e3,Ir=1001,uc=1002,Rn=1003,x0=1004,ja=1005,vi=1006,Qc=1007,Oi=1008,Si=1009,Ff=1010,Uf=1011,To=1012,Xc=1013,Ur=1014,Ti=1015,Ao=1016,qc=1017,Yc=1018,Eo=1020,Bf=35902,Of=35899,zf=1021,Vf=1022,ei=1023,fo=1026,Co=1027,$c=1028,jc=1029,Hf=1030,Jc=1031,Kc=1033,Ja=33776,Ka=33777,el=33778,tl=33779,eh=35840,th=35841,nh=35842,ih=35843,rh=36196,sh=37492,oh=37496,ah=37808,lh=37809,ch=37810,hh=37811,uh=37812,fh=37813,dh=37814,ph=37815,mh=37816,gh=37817,yh=37818,xh=37819,vh=37820,bh=37821,_h=36492,Mh=36494,wh=36495,Sh=36283,Th=36284,Ah=36285,Eh=36286,La=2300,fc=2301,ac=2302,wf=2400,Sf=2401,Tf=2402,v0=3200,b0=3201,Gf=0,_0=1,mr="",Vn="srgb",fs="srgb-linear",Ra="linear",vt="srgb",cs=7680,Af=519,M0=512,w0=513,S0=514,Wf=515,T0=516,A0=517,E0=518,C0=519,dc=35044,Zf="300 es",xi=2e3,Pa=2001,cr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xm=1234567,Ea=Math.PI/180,po=180/Math.PI;Xf={DEG2RAD:Ea,RAD2DEG:po,generateUUID:or,clamp:st,euclideanModulo:Qf,mapLinear:L2,inverseLerp:R2,lerp:Ca,damp:P2,pingpong:I2,smoothstep:k2,smootherstep:D2,randInt:N2,randFloat:F2,randFloatSpread:U2,seededRandom:B2,degToRad:O2,radToDeg:z2,isPowerOfTwo:V2,ceilPowerOfTwo:H2,floorPowerOfTwo:G2,setQuaternionFromProperEuler:W2,normalize:xt,denormalize:yi},Ze=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hr=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],h=i[r+2],f=i[r+3],d=s[o+0],p=s[o+1],y=s[o+2],m=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=y,e[t+3]=m;return}if(f!==m||c!==d||l!==p||h!==y){let g=1-a,u=c*d+l*p+h*y+f*m,v=u>=0?1:-1,b=1-u*u;if(b>Number.EPSILON){let T=Math.sqrt(b),A=Math.atan2(T,u*v);g=Math.sin(g*A)/T,a=Math.sin(a*A)/T}let x=a*v;if(c=c*g+d*x,l=l*g+p*x,h=h*g+y*x,f=f*g+m*x,g===1-a){let T=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=T,l*=T,h*=T,f*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],f=s[o],d=s[o+1],p=s[o+2],y=s[o+3];return e[t]=a*y+h*f+c*p-l*d,e[t+1]=c*y+h*d+l*f-a*p,e[t+2]=l*y+h*p+a*d-c*f,e[t+3]=h*y-a*f-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),f=a(s/2),d=c(i/2),p=c(r/2),y=c(s/2);switch(o){case"XYZ":this._x=d*h*f+l*p*y,this._y=l*p*f-d*h*y,this._z=l*h*y+d*p*f,this._w=l*h*f-d*p*y;break;case"YXZ":this._x=d*h*f+l*p*y,this._y=l*p*f-d*h*y,this._z=l*h*y-d*p*f,this._w=l*h*f+d*p*y;break;case"ZXY":this._x=d*h*f-l*p*y,this._y=l*p*f+d*h*y,this._z=l*h*y+d*p*f,this._w=l*h*f-d*p*y;break;case"ZYX":this._x=d*h*f-l*p*y,this._y=l*p*f+d*h*y,this._z=l*h*y-d*p*f,this._w=l*h*f+d*p*y;break;case"YZX":this._x=d*h*f+l*p*y,this._y=l*p*f+d*h*y,this._z=l*h*y-d*p*f,this._w=l*h*f-d*p*y;break;case"XZY":this._x=d*h*f-l*p*y,this._y=l*p*f-d*h*y,this._z=l*h*y+d*p*f,this._w=l*h*f+d*p*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],d=i+a+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(h-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-r*a,this._w=o*h-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),h=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+c*l+o*f-a*h,this.y=i+c*h+a*l-s*f,this.z=r+c*f+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return qu.copy(this).projectOnVector(e),this.sub(qu)}reflect(e){return this.sub(qu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qu=new F,vm=new hr,je=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],d=i[2],p=i[5],y=i[8],m=r[0],g=r[3],u=r[6],v=r[1],b=r[4],x=r[7],T=r[2],A=r[5],S=r[8];return s[0]=o*m+a*v+c*T,s[3]=o*g+a*b+c*A,s[6]=o*u+a*x+c*S,s[1]=l*m+h*v+f*T,s[4]=l*g+h*b+f*A,s[7]=l*u+h*x+f*S,s[2]=d*m+p*v+y*T,s[5]=d*g+p*b+y*A,s[8]=d*u+p*x+y*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*s*h+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*o-a*l,d=a*c-h*s,p=l*s-o*c,y=t*f+i*d+r*p;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/y;return e[0]=f*m,e[1]=(r*l-h*i)*m,e[2]=(a*i-r*o)*m,e[3]=d*m,e[4]=(h*t-r*c)*m,e[5]=(r*s-a*t)*m,e[6]=p*m,e[7]=(i*c-l*t)*m,e[8]=(o*t-i*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Yu.makeScale(e,t)),this}rotate(e){return this.premultiply(Yu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Yu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Yu=new je;bm={};_m=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mm=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ht=Z2();pc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{qs===void 0&&(qs=Ia("canvas")),qs.width=e.width,qs.height=e.height;let r=qs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=qs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ia("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ar(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ar(t[i]/255)*255):t[i]=ar(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Q2=0,go=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Q2++}),this.uuid=or(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push($u(r[o].image)):s.push($u(r[o]))}else s=$u(r);i.url=s}return t||(e.images[this.uuid]=i),i}};X2=0,ju=new F,gn=class n extends cr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ir,r=Ir,s=vi,o=Oi,a=ei,c=Si,l=n.DEFAULT_ANISOTROPY,h=mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:X2++}),this.uuid=or(),this.name="",this.source=new go(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ju).x}get height(){return this.source.getSize(ju).y}get depth(){return this.source.getSize(ju).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hc:e.x=e.x-Math.floor(e.x);break;case Ir:e.x=e.x<0?0:1;break;case uc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hc:e.y=e.y-Math.floor(e.y);break;case Ir:e.y=e.y<0?0:1;break;case uc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Nf;gn.DEFAULT_ANISOTROPY=1;dt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],h=c[4],f=c[8],d=c[1],p=c[5],y=c[9],m=c[2],g=c[6],u=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-m)<.01&&Math.abs(y-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+m)<.1&&Math.abs(y+g)<.1&&Math.abs(l+p+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,x=(p+1)/2,T=(u+1)/2,A=(h+d)/4,S=(f+m)/4,C=(y+g)/4;return b>x&&b>T?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=A/i,s=S/i):x>T?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=A/r,s=C/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=S/s,r=C/s),this.set(i,r,s,t),this}let v=Math.sqrt((g-y)*(g-y)+(f-m)*(f-m)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-y)/v,this.y=(f-m)/v,this.z=(d-h)/v,this.w=Math.acos((l+p+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mc=class extends cr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new gn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:vi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new go(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kn=class extends mc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ka=class extends gn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},gc=class extends gn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ui=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,pi):pi.fromBufferAttribute(s,o),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bl.copy(i.boundingBox)),Bl.applyMatrix4(e.matrixWorld),this.union(Bl)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ya),Ol.subVectors(this.max,ya),Ys.subVectors(e.a,ya),$s.subVectors(e.b,ya),js.subVectors(e.c,ya),Ar.subVectors($s,Ys),Er.subVectors(js,$s),ss.subVectors(Ys,js);let t=[0,-Ar.z,Ar.y,0,-Er.z,Er.y,0,-ss.z,ss.y,Ar.z,0,-Ar.x,Er.z,0,-Er.x,ss.z,0,-ss.x,-Ar.y,Ar.x,0,-Er.y,Er.x,0,-ss.y,ss.x,0];return!Ju(t,Ys,$s,js,Ol)||(t=[1,0,0,0,1,0,0,0,1],!Ju(t,Ys,$s,js,Ol))?!1:(zl.crossVectors(Ar,Er),t=[zl.x,zl.y,zl.z],Ju(t,Ys,$s,js,Ol))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(er),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},er=[new F,new F,new F,new F,new F,new F,new F,new F],pi=new F,Bl=new Ui,Ys=new F,$s=new F,js=new F,Ar=new F,Er=new F,ss=new F,ya=new F,Ol=new F,zl=new F,os=new F;q2=new Ui,xa=new F,Ku=new F,Dr=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):q2.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xa.subVectors(e,this.center);let t=xa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(xa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ku.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xa.copy(e.center).add(Ku)),this.expandByPoint(xa.copy(e.center).sub(Ku))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},tr=new F,ef=new F,Vl=new F,Cr=new F,tf=new F,Hl=new F,nf=new F,yc=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,tr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=tr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(tr.copy(this.origin).addScaledVector(this.direction,t),tr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ef.copy(e).add(t).multiplyScalar(.5),Vl.copy(t).sub(e).normalize(),Cr.copy(this.origin).sub(ef);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Vl),a=Cr.dot(this.direction),c=-Cr.dot(Vl),l=Cr.lengthSq(),h=Math.abs(1-o*o),f,d,p,y;if(h>0)if(f=o*c-a,d=o*a-c,y=s*h,f>=0)if(d>=-y)if(d<=y){let m=1/h;f*=m,d*=m,p=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*c)+l;else d=-s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*c)+l;else d<=-y?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-c),s),p=-f*f+d*(d+2*c)+l):d<=y?(f=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+l):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-c),s),p=-f*f+d*(d+2*c)+l);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(ef).addScaledVector(Vl,d),p}intersectSphere(e,t){tr.subVectors(e.center,this.origin);let i=tr.dot(this.direction),r=tr.dot(tr)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,tr)!==null}intersectTriangle(e,t,i,r,s){tf.subVectors(t,e),Hl.subVectors(i,e),nf.crossVectors(tf,Hl);let o=this.direction.dot(nf),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Cr.subVectors(this.origin,e);let c=a*this.direction.dot(Hl.crossVectors(Cr,Hl));if(c<0)return null;let l=a*this.direction.dot(tf.cross(Cr));if(l<0||c+l>o)return null;let h=-a*Cr.dot(nf);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mt=class n{constructor(e,t,i,r,s,o,a,c,l,h,f,d,p,y,m,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,h,f,d,p,y,m,g)}set(e,t,i,r,s,o,a,c,l,h,f,d,p,y,m,g){let u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=r,u[1]=s,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=h,u[10]=f,u[14]=d,u[3]=p,u[7]=y,u[11]=m,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Js.setFromMatrixColumn(e,0).length(),s=1/Js.setFromMatrixColumn(e,1).length(),o=1/Js.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=o*h,p=o*f,y=a*h,m=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=p+y*l,t[5]=d-m*l,t[9]=-a*c,t[2]=m-d*l,t[6]=y+p*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,p=c*f,y=l*h,m=l*f;t[0]=d+m*a,t[4]=y*a-p,t[8]=o*l,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=p*a-y,t[6]=m+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,p=c*f,y=l*h,m=l*f;t[0]=d-m*a,t[4]=-o*f,t[8]=y+p*a,t[1]=p+y*a,t[5]=o*h,t[9]=m-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,p=o*f,y=a*h,m=a*f;t[0]=c*h,t[4]=y*l-p,t[8]=d*l+m,t[1]=c*f,t[5]=m*l+d,t[9]=p*l-y,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,p=o*l,y=a*c,m=a*l;t[0]=c*h,t[4]=m-d*f,t[8]=y*f+p,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=p*f+y,t[10]=d-m*f}else if(e.order==="XZY"){let d=o*c,p=o*l,y=a*c,m=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=d*f+m,t[5]=o*h,t[9]=p*f-y,t[2]=y*f-p,t[6]=a*h,t[10]=m*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Y2,e,$2)}lookAt(e,t,i){let r=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),Lr.crossVectors(i,On),Lr.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Lr.crossVectors(i,On)),Lr.normalize(),Gl.crossVectors(On,Lr),r[0]=Lr.x,r[4]=Gl.x,r[8]=On.x,r[1]=Lr.y,r[5]=Gl.y,r[9]=On.y,r[2]=Lr.z,r[6]=Gl.z,r[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],d=i[9],p=i[13],y=i[2],m=i[6],g=i[10],u=i[14],v=i[3],b=i[7],x=i[11],T=i[15],A=r[0],S=r[4],C=r[8],M=r[12],_=r[1],w=r[5],L=r[9],E=r[13],I=r[2],k=r[6],D=r[10],z=r[14],U=r[3],X=r[7],$=r[11],B=r[15];return s[0]=o*A+a*_+c*I+l*U,s[4]=o*S+a*w+c*k+l*X,s[8]=o*C+a*L+c*D+l*$,s[12]=o*M+a*E+c*z+l*B,s[1]=h*A+f*_+d*I+p*U,s[5]=h*S+f*w+d*k+p*X,s[9]=h*C+f*L+d*D+p*$,s[13]=h*M+f*E+d*z+p*B,s[2]=y*A+m*_+g*I+u*U,s[6]=y*S+m*w+g*k+u*X,s[10]=y*C+m*L+g*D+u*$,s[14]=y*M+m*E+g*z+u*B,s[3]=v*A+b*_+x*I+T*U,s[7]=v*S+b*w+x*k+T*X,s[11]=v*C+b*L+x*D+T*$,s[15]=v*M+b*E+x*z+T*B,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],d=e[10],p=e[14],y=e[3],m=e[7],g=e[11],u=e[15];return y*(+s*c*f-r*l*f-s*a*d+i*l*d+r*a*p-i*c*p)+m*(+t*c*p-t*l*d+s*o*d-r*o*p+r*l*h-s*c*h)+g*(+t*l*f-t*a*p-s*o*f+i*o*p+s*a*h-i*l*h)+u*(-r*a*h-t*c*f+t*a*d+r*o*f-i*o*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],d=e[10],p=e[11],y=e[12],m=e[13],g=e[14],u=e[15],v=f*g*l-m*d*l+m*c*p-a*g*p-f*c*u+a*d*u,b=y*d*l-h*g*l-y*c*p+o*g*p+h*c*u-o*d*u,x=h*m*l-y*f*l+y*a*p-o*m*p-h*a*u+o*f*u,T=y*f*c-h*m*c-y*a*d+o*m*d+h*a*g-o*f*g,A=t*v+i*b+r*x+s*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/A;return e[0]=v*S,e[1]=(m*d*s-f*g*s-m*r*p+i*g*p+f*r*u-i*d*u)*S,e[2]=(a*g*s-m*c*s+m*r*l-i*g*l-a*r*u+i*c*u)*S,e[3]=(f*c*s-a*d*s-f*r*l+i*d*l+a*r*p-i*c*p)*S,e[4]=b*S,e[5]=(h*g*s-y*d*s+y*r*p-t*g*p-h*r*u+t*d*u)*S,e[6]=(y*c*s-o*g*s-y*r*l+t*g*l+o*r*u-t*c*u)*S,e[7]=(o*d*s-h*c*s+h*r*l-t*d*l-o*r*p+t*c*p)*S,e[8]=x*S,e[9]=(y*f*s-h*m*s-y*i*p+t*m*p+h*i*u-t*f*u)*S,e[10]=(o*m*s-y*a*s+y*i*l-t*m*l-o*i*u+t*a*u)*S,e[11]=(h*a*s-o*f*s-h*i*l+t*f*l+o*i*p-t*a*p)*S,e[12]=T*S,e[13]=(h*m*r-y*f*r+y*i*d-t*m*d-h*i*g+t*f*g)*S,e[14]=(y*a*r-o*m*r-y*i*c+t*m*c+o*i*g-t*a*g)*S,e[15]=(o*f*r-h*a*r+h*i*c-t*f*c-o*i*d+t*a*d)*S,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,f=a+a,d=s*l,p=s*h,y=s*f,m=o*h,g=o*f,u=a*f,v=c*l,b=c*h,x=c*f,T=i.x,A=i.y,S=i.z;return r[0]=(1-(m+u))*T,r[1]=(p+x)*T,r[2]=(y-b)*T,r[3]=0,r[4]=(p-x)*A,r[5]=(1-(d+u))*A,r[6]=(g+v)*A,r[7]=0,r[8]=(y+b)*S,r[9]=(g-v)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Js.set(r[0],r[1],r[2]).length(),o=Js.set(r[4],r[5],r[6]).length(),a=Js.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],mi.copy(this);let l=1/s,h=1/o,f=1/a;return mi.elements[0]*=l,mi.elements[1]*=l,mi.elements[2]*=l,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=f,mi.elements[9]*=f,mi.elements[10]*=f,t.setFromRotationMatrix(mi),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=xi,c=!1){let l=this.elements,h=2*s/(t-e),f=2*s/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r),y,m;if(c)y=s/(o-s),m=o*s/(o-s);else if(a===xi)y=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===Pa)y=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=y,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=xi,c=!1){let l=this.elements,h=2/(t-e),f=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r),y,m;if(c)y=1/(o-s),m=o/(o-s);else if(a===xi)y=-2/(o-s),m=-(o+s)/(o-s);else if(a===Pa)y=-1/(o-s),m=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=y,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Js=new F,mi=new mt,Y2=new F(0,0,0),$2=new F(1,1,1),Lr=new F,Gl=new F,On=new F,wm=new mt,Sm=new hr,bi=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],f=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-st(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return wm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sm.setFromEuler(this),this.setFromQuaternion(Sm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bi.DEFAULT_ORDER="XYZ";Da=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},j2=0,Tm=new F,Ks=new hr,nr=new mt,Wl=new F,va=new F,J2=new F,K2=new hr,Am=new F(1,0,0),Em=new F(0,1,0),Cm=new F(0,0,1),Lm={type:"added"},ey={type:"removed"},eo={type:"childadded",child:null},rf={type:"childremoved",child:null},Lt=class n extends cr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:j2++}),this.uuid=or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new bi,i=new hr,r=new F(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new mt},normalMatrix:{value:new je}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.premultiply(Ks),this}rotateX(e){return this.rotateOnAxis(Am,e)}rotateY(e){return this.rotateOnAxis(Em,e)}rotateZ(e){return this.rotateOnAxis(Cm,e)}translateOnAxis(e,t){return Tm.copy(e).applyQuaternion(this.quaternion),this.position.add(Tm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Am,e)}translateY(e){return this.translateOnAxis(Em,e)}translateZ(e){return this.translateOnAxis(Cm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(nr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Wl.copy(e):Wl.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nr.lookAt(va,Wl,this.up):nr.lookAt(Wl,va,this.up),this.quaternion.setFromRotationMatrix(nr),r&&(nr.extractRotation(r.matrixWorld),Ks.setFromRotationMatrix(nr),this.quaternion.premultiply(Ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lm),eo.child=e,this.dispatchEvent(eo),eo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ey),rf.child=e,this.dispatchEvent(rf),rf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),nr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),nr.multiply(e.parent.matrixWorld)),e.applyMatrix4(nr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lm),eo.child=e,this.dispatchEvent(eo),eo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,e,J2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,K2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),f=o(e.shapes),d=o(e.skeletons),p=o(e.animations),y=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),y.length>0&&(i.nodes=y)}return i.object=r,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Lt.DEFAULT_UP=new F(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;gi=new F,ir=new F,sf=new F,rr=new F,to=new F,no=new F,Rm=new F,of=new F,af=new F,lf=new F,cf=new dt,hf=new dt,uf=new dt,sr=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),gi.subVectors(e,t),r.cross(gi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){gi.subVectors(r,t),ir.subVectors(i,t),sf.subVectors(e,t);let o=gi.dot(gi),a=gi.dot(ir),c=gi.dot(sf),l=ir.dot(ir),h=ir.dot(sf),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,p=(l*c-a*h)*d,y=(o*h-a*c)*d;return s.set(1-p-y,y,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,rr)===null?!1:rr.x>=0&&rr.y>=0&&rr.x+rr.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,rr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,rr.x),c.addScaledVector(o,rr.y),c.addScaledVector(a,rr.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return cf.setScalar(0),hf.setScalar(0),uf.setScalar(0),cf.fromBufferAttribute(e,t),hf.fromBufferAttribute(e,i),uf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(cf,s.x),o.addScaledVector(hf,s.y),o.addScaledVector(uf,s.z),o}static isFrontFacing(e,t,i,r){return gi.subVectors(i,t),ir.subVectors(e,t),gi.cross(ir).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),ir.subVectors(this.a,this.b),gi.cross(ir).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;to.subVectors(r,i),no.subVectors(s,i),of.subVectors(e,i);let c=to.dot(of),l=no.dot(of);if(c<=0&&l<=0)return t.copy(i);af.subVectors(e,r);let h=to.dot(af),f=no.dot(af);if(h>=0&&f<=h)return t.copy(r);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(to,o);lf.subVectors(e,s);let p=to.dot(lf),y=no.dot(lf);if(y>=0&&p<=y)return t.copy(s);let m=p*l-c*y;if(m<=0&&l>=0&&y<=0)return a=l/(l-y),t.copy(i).addScaledVector(no,a);let g=h*y-p*f;if(g<=0&&f-h>=0&&p-y>=0)return Rm.subVectors(s,r),a=(f-h)/(f-h+(p-y)),t.copy(r).addScaledVector(Rm,a);let u=1/(g+m+d);return o=m*u,a=d*u,t.copy(i).addScaledVector(to,o).addScaledVector(no,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},P0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rr={h:0,s:0,l:0},Zl={h:0,s:0,l:0};se=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ht.workingColorSpace){if(e=Qf(e,1),t=st(t,0,1),i=st(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=ff(o,s,e+1/3),this.g=ff(o,s,e),this.b=ff(o,s,e-1/3)}return ht.colorSpaceToWorking(this,r),this}setStyle(e,t=Vn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vn){let i=P0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}copyLinearToSRGB(e){return this.r=uo(e.r),this.g=uo(e.g),this.b=uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vn){return ht.workingToColorSpace(on.copy(this),e),Math.round(st(on.r*255,0,255))*65536+Math.round(st(on.g*255,0,255))*256+Math.round(st(on.b*255,0,255))}getHexString(e=Vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(on.copy(this),t);let i=on.r,r=on.g,s=on.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-i)/f+2;break;case s:c=(i-r)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=Vn){ht.workingToColorSpace(on.copy(this),e);let t=on.r,i=on.g,r=on.b;return e!==Vn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Rr),this.setHSL(Rr.h+e,Rr.s+t,Rr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Rr),e.getHSL(Zl);let i=Ca(Rr.h,Zl.h,t),r=Ca(Rr.s,Zl.s,t),s=Ca(Rr.l,Zl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new se;se.NAMES=P0;ty=0,ur=class extends cr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ty++}),this.uuid=or(),this.name="",this.type="Material",this.blending=hs,this.side=lr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lc,this.blendDst=cc,this.blendEquation=kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Af,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cs,this.stencilZFail=cs,this.stencilZPass=cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(i.blending=this.blending),this.side!==lr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==lc&&(i.blendSrc=this.blendSrc),this.blendDst!==cc&&(i.blendDst=this.blendDst),this.blendEquation!==kr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==us&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Af&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==cs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==cs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},en=class extends ur{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=Df,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gt=new F,Ql=new Ze,ny=0,Ot=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ny++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=dc,this.updateRanges=[],this.gpuType=Ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ql.fromBufferAttribute(this,t),Ql.applyMatrix3(e),this.setXY(t,Ql.x,Ql.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=yi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=xt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yi(t,this.array)),t}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yi(t,this.array)),t}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yi(t,this.array)),t}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),i=xt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),i=xt(i,this.array),r=xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),i=xt(i,this.array),r=xt(r,this.array),s=xt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==dc&&(e.usage=this.usage),e}},Na=class extends Ot{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Fa=class extends Ot{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Qe=class extends Ot{constructor(e,t,i){super(new Float32Array(e),t,i)}},iy=0,Jn=new mt,df=new Lt,io=new F,zn=new Ui,ba=new Ui,jt=new F,gt=class n extends cr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iy++}),this.uuid=or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qf(e)?Fa:Na)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,i){return Jn.makeTranslation(e,t,i),this.applyMatrix4(Jn),this}scale(e,t,i){return Jn.makeScale(e,t,i),this.applyMatrix4(Jn),this}lookAt(e){return df.lookAt(e),df.updateMatrix(),this.applyMatrix4(df.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(io).negate(),this.translate(io.x,io.y,io.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qe(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];zn.setFromBufferAttribute(s),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ba.setFromBufferAttribute(a),this.morphTargetsRelative?(jt.addVectors(zn.min,ba.min),zn.expandByPoint(jt),jt.addVectors(zn.max,ba.max),zn.expandByPoint(jt)):(zn.expandByPoint(ba.min),zn.expandByPoint(ba.max))}zn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)jt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(jt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)jt.fromBufferAttribute(a,l),c&&(io.fromBufferAttribute(e,l),jt.add(io)),r=Math.max(r,i.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ot(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new F,c[C]=new F;let l=new F,h=new F,f=new F,d=new Ze,p=new Ze,y=new Ze,m=new F,g=new F;function u(C,M,_){l.fromBufferAttribute(i,C),h.fromBufferAttribute(i,M),f.fromBufferAttribute(i,_),d.fromBufferAttribute(s,C),p.fromBufferAttribute(s,M),y.fromBufferAttribute(s,_),h.sub(l),f.sub(l),p.sub(d),y.sub(d);let w=1/(p.x*y.y-y.x*p.y);isFinite(w)&&(m.copy(h).multiplyScalar(y.y).addScaledVector(f,-p.y).multiplyScalar(w),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-y.x).multiplyScalar(w),a[C].add(m),a[M].add(m),a[_].add(m),c[C].add(g),c[M].add(g),c[_].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,M=v.length;C<M;++C){let _=v[C],w=_.start,L=_.count;for(let E=w,I=w+L;E<I;E+=3)u(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let b=new F,x=new F,T=new F,A=new F;function S(C){T.fromBufferAttribute(r,C),A.copy(T);let M=a[C];b.copy(M),b.sub(T.multiplyScalar(T.dot(M))).normalize(),x.crossVectors(A,M);let w=x.dot(c[C])<0?-1:1;o.setXYZW(C,b.x,b.y,b.z,w)}for(let C=0,M=v.length;C<M;++C){let _=v[C],w=_.start,L=_.count;for(let E=w,I=w+L;E<I;E+=3)S(e.getX(E+0)),S(e.getX(E+1)),S(e.getX(E+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new F,s=new F,o=new F,a=new F,c=new F,l=new F,h=new F,f=new F;if(e)for(let d=0,p=e.count;d<p;d+=3){let y=e.getX(d+0),m=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(t,y),s.fromBufferAttribute(t,m),o.fromBufferAttribute(t,g),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(y,a.x,a.y,a.z),i.setXYZ(m,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),p=0,y=0;for(let m=0,g=c.length;m<g;m++){a.isInterleavedBufferAttribute?p=c[m]*a.data.stride+a.offset:p=c[m]*h;for(let u=0;u<h;u++)d[y++]=l[p++]}return new Ot(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],p=e(d,i);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let p=l[f];h.push(p.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],f=s[l];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pm=new mt,as=new yc,Xl=new Dr,Im=new F,ql=new F,Yl=new F,$l=new F,pf=new F,jl=new F,km=new F,Jl=new F,Xe=class extends Lt{constructor(e=new gt,t=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){jl.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],f=s[c];h!==0&&(pf.fromBufferAttribute(f,e),o?jl.addScaledVector(pf,h):jl.addScaledVector(pf.sub(t),h))}t.add(jl)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xl.copy(i.boundingSphere),Xl.applyMatrix4(s),as.copy(e.ray).recast(e.near),!(Xl.containsPoint(as.origin)===!1&&(as.intersectSphere(Xl,Im)===null||as.origin.distanceToSquared(Im)>(e.far-e.near)**2))&&(Pm.copy(s).invert(),as.copy(e.ray).applyMatrix4(Pm),!(i.boundingBox!==null&&as.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,as)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let y=0,m=d.length;y<m;y++){let g=d[y],u=o[g.materialIndex],v=Math.max(g.start,p.start),b=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let x=v,T=b;x<T;x+=3){let A=a.getX(x),S=a.getX(x+1),C=a.getX(x+2);r=Kl(this,u,e,i,l,h,f,A,S,C),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let y=Math.max(0,p.start),m=Math.min(a.count,p.start+p.count);for(let g=y,u=m;g<u;g+=3){let v=a.getX(g),b=a.getX(g+1),x=a.getX(g+2);r=Kl(this,o,e,i,l,h,f,v,b,x),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let y=0,m=d.length;y<m;y++){let g=d[y],u=o[g.materialIndex],v=Math.max(g.start,p.start),b=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let x=v,T=b;x<T;x+=3){let A=x,S=x+1,C=x+2;r=Kl(this,u,e,i,l,h,f,A,S,C),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let y=Math.max(0,p.start),m=Math.min(c.count,p.start+p.count);for(let g=y,u=m;g<u;g+=3){let v=g,b=g+1,x=g+2;r=Kl(this,o,e,i,l,h,f,v,b,x),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};yo=class n extends gt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],f=[],d=0,p=0;y("z","y","x",-1,-1,i,t,e,o,s,0),y("z","y","x",1,-1,i,t,-e,o,s,1),y("x","z","y",1,1,e,i,t,r,o,2),y("x","z","y",1,-1,e,i,-t,r,o,3),y("x","y","z",1,-1,e,t,i,r,s,4),y("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(f,2));function y(m,g,u,v,b,x,T,A,S,C,M){let _=x/S,w=T/C,L=x/2,E=T/2,I=A/2,k=S+1,D=C+1,z=0,U=0,X=new F;for(let $=0;$<D;$++){let B=$*w-E;for(let G=0;G<k;G++){let ee=G*_-L;X[m]=ee*v,X[g]=B*b,X[u]=I,l.push(X.x,X.y,X.z),X[m]=0,X[g]=0,X[u]=A>0?1:-1,h.push(X.x,X.y,X.z),f.push(G/S),f.push(1-$/C),z+=1}}for(let $=0;$<C;$++)for(let B=0;B<S;B++){let G=d+B+k*$,ee=d+B+k*($+1),q=d+(B+1)+k*($+1),te=d+(B+1)+k*$;c.push(G,ee,te),c.push(ee,q,te),U+=6}a.addGroup(p,U,M),p+=U,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};I0={clone:ys,merge:an},oy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ay=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends ur{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=oy,this.fragmentShader=ay,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ys(e.uniforms),this.uniformsGroups=sy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ua=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pr=new F,Dm=new Ze,Nm=new Ze,mn=class extends Ua{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=po*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ea*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return po*2*Math.atan(Math.tan(Ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Pr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pr.x,Pr.y).multiplyScalar(-e/Pr.z),Pr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pr.x,Pr.y).multiplyScalar(-e/Pr.z)}getViewSize(e,t){return this.getViewBounds(e,Dm,Nm),t.subVectors(Nm,Dm)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ea*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ro=-90,so=1,xc=class extends Lt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new mn(ro,so,e,t);r.layers=this.layers,this.add(r);let s=new mn(ro,so,e,t);s.layers=this.layers,this.add(s);let o=new mn(ro,so,e,t);o.layers=this.layers,this.add(o);let a=new mn(ro,so,e,t);a.layers=this.layers,this.add(a);let c=new mn(ro,so,e,t);c.layers=this.layers,this.add(c);let l=new mn(ro,so,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===xi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Pa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let m=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=m,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(f,d,p),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},Ba=class extends gn{constructor(e=[],t=ms,i,r,s,o,a,c,l,h){super(e,t,i,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vc=class extends Kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ba(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new yo(5,5,5),s=new tn({name:"CubemapFromEquirect",uniforms:ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:wi});s.uniforms.tEquirect.value=t;let o=new Xe(r,s),a=t.minFilter;return t.minFilter===Oi&&(t.minFilter=vi),new xc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Bt=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ly={type:"move"},xo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let m of e.hand.values()){let g=t.getJointPose(m,i),u=this._getHandJoint(l,m);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,y=.005;l.inputState.pinching&&d>p+y?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-y&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ly)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Bt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},fr=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},bc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=dc,this.updateRanges=[],this.version=0,this.uuid=or()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=or()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=or()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},pn=new F,Oa=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=yi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=xt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=yi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=yi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=yi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=yi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),i=xt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),i=xt(i,this.array),r=xt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),i=xt(i,this.array),r=xt(r,this.array),s=xt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},vo=class extends ur{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_a=new F,ao=new F,lo=new F,co=new Ze,Ma=new Ze,k0=new mt,ec=new F,wa=new F,tc=new F,Fm=new Ze,mf=new Ze,Um=new Ze,za=class extends Lt{constructor(e=new vo){if(super(),this.isSprite=!0,this.type="Sprite",oo===void 0){oo=new gt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new bc(t,5);oo.setIndex([0,1,2,0,2,3]),oo.setAttribute("position",new Oa(i,3,0,!1)),oo.setAttribute("uv",new Oa(i,2,3,!1))}this.geometry=oo,this.material=e,this.center=new Ze(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ao.setFromMatrixScale(this.matrixWorld),k0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),lo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ao.multiplyScalar(-lo.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;nc(ec.set(-.5,-.5,0),lo,o,ao,r,s),nc(wa.set(.5,-.5,0),lo,o,ao,r,s),nc(tc.set(.5,.5,0),lo,o,ao,r,s),Fm.set(0,0),mf.set(1,0),Um.set(1,1);let a=e.ray.intersectTriangle(ec,wa,tc,!1,_a);if(a===null&&(nc(wa.set(-.5,.5,0),lo,o,ao,r,s),mf.set(0,1),a=e.ray.intersectTriangle(ec,tc,wa,!1,_a),a===null))return;let c=e.ray.origin.distanceTo(_a);c<e.near||c>e.far||t.push({distance:c,point:_a.clone(),uv:sr.getInterpolation(_a,ec,wa,tc,Fm,mf,Um,new Ze),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};_c=class extends gn{constructor(e=null,t=1,i=1,r,s,o,a,c,l=Rn,h=Rn,f,d){super(null,o,a,c,l,h,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Va=class extends Ot{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ho=new mt,Bm=new mt,ic=[],Om=new Ui,cy=new mt,Sa=new Xe,Ta=new Dr,bo=class extends Xe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Va(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,cy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ho),Om.copy(e.boundingBox).applyMatrix4(ho),this.boundingBox.union(Om)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ho),Ta.copy(e.boundingSphere).applyMatrix4(ho),this.boundingSphere.union(Ta)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Sa.geometry=this.geometry,Sa.material=this.material,Sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ta.copy(this.boundingSphere),Ta.applyMatrix4(i),e.ray.intersectsSphere(Ta)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ho),Bm.multiplyMatrices(i,ho),Sa.matrixWorld=Bm,Sa.raycast(e,ic);for(let o=0,a=ic.length;o<a;o++){let c=ic[o];c.instanceId=s,c.object=this,t.push(c)}ic.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Va(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new _c(new Float32Array(r*this.count),r,this.count,$c,Ti));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gf=new F,hy=new F,uy=new je,Fi=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=gf.subVectors(i,t).cross(hy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(gf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||uy.getNormalMatrix(e),r=this.coplanarPoint(gf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ls=new Dr,fy=new Ze(.5,.5),rc=new F,_o=class{constructor(e=new Fi,t=new Fi,i=new Fi,r=new Fi,s=new Fi,o=new Fi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=xi,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],f=s[5],d=s[6],p=s[7],y=s[8],m=s[9],g=s[10],u=s[11],v=s[12],b=s[13],x=s[14],T=s[15];if(r[0].setComponents(l-o,p-h,u-y,T-v).normalize(),r[1].setComponents(l+o,p+h,u+y,T+v).normalize(),r[2].setComponents(l+a,p+f,u+m,T+b).normalize(),r[3].setComponents(l-a,p-f,u-m,T-b).normalize(),i)r[4].setComponents(c,d,g,x).normalize(),r[5].setComponents(l-c,p-d,u-g,T-x).normalize();else if(r[4].setComponents(l-c,p-d,u-g,T-x).normalize(),t===xi)r[5].setComponents(l+c,p+d,u+g,T+x).normalize();else if(t===Pa)r[5].setComponents(c,d,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(e){ls.center.set(0,0,0);let t=fy.distanceTo(e.center);return ls.radius=.7071067811865476+t,ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(rc.x=r.normal.x>0?e.max.x:e.min.x,rc.y=r.normal.y>0?e.max.y:e.min.y,rc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(rc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ha=class extends gn{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ga=class extends gn{constructor(e,t,i=Ur,r,s,o,a=Rn,c=Rn,l,h=fo,f=1){if(h!==fo&&h!==Co)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,r,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new go(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Wa=class extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Mc=class n extends gt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),l(i),h(),this.setAttribute("position",new Qe(s,3)),this.setAttribute("normal",new Qe(s.slice(),3)),this.setAttribute("uv",new Qe(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let b=new F,x=new F,T=new F;for(let A=0;A<t.length;A+=3)p(t[A+0],b),p(t[A+1],x),p(t[A+2],T),c(b,x,T,v)}function c(v,b,x,T){let A=T+1,S=[];for(let C=0;C<=A;C++){S[C]=[];let M=v.clone().lerp(x,C/A),_=b.clone().lerp(x,C/A),w=A-C;for(let L=0;L<=w;L++)L===0&&C===A?S[C][L]=M:S[C][L]=M.clone().lerp(_,L/w)}for(let C=0;C<A;C++)for(let M=0;M<2*(A-C)-1;M++){let _=Math.floor(M/2);M%2===0?(d(S[C][_+1]),d(S[C+1][_]),d(S[C][_])):(d(S[C][_+1]),d(S[C+1][_+1]),d(S[C+1][_]))}}function l(v){let b=new F;for(let x=0;x<s.length;x+=3)b.x=s[x+0],b.y=s[x+1],b.z=s[x+2],b.normalize().multiplyScalar(v),s[x+0]=b.x,s[x+1]=b.y,s[x+2]=b.z}function h(){let v=new F;for(let b=0;b<s.length;b+=3){v.x=s[b+0],v.y=s[b+1],v.z=s[b+2];let x=g(v)/2/Math.PI+.5,T=u(v)/Math.PI+.5;o.push(x,1-T)}y(),f()}function f(){for(let v=0;v<o.length;v+=6){let b=o[v+0],x=o[v+2],T=o[v+4],A=Math.max(b,x,T),S=Math.min(b,x,T);A>.9&&S<.1&&(b<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function d(v){s.push(v.x,v.y,v.z)}function p(v,b){let x=v*3;b.x=e[x+0],b.y=e[x+1],b.z=e[x+2]}function y(){let v=new F,b=new F,x=new F,T=new F,A=new Ze,S=new Ze,C=new Ze;for(let M=0,_=0;M<s.length;M+=9,_+=6){v.set(s[M+0],s[M+1],s[M+2]),b.set(s[M+3],s[M+4],s[M+5]),x.set(s[M+6],s[M+7],s[M+8]),A.set(o[_+0],o[_+1]),S.set(o[_+2],o[_+3]),C.set(o[_+4],o[_+5]),T.copy(v).add(b).add(x).divideScalar(3);let w=g(T);m(A,_+0,v,w),m(S,_+2,b,w),m(C,_+4,x,w)}}function m(v,b,x,T){T<0&&v.x===1&&(o[b]=v.x-1),x.x===0&&x.z===0&&(o[b]=T/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function u(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Za=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let h=i[r],d=i[r+1]-h,p=(o-h)/d;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Ze:new F);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new F,r=[],s=[],o=[],a=new F,c=new mt;for(let p=0;p<=e;p++){let y=p/e;r[p]=this.getTangentAt(y,new F)}s[0]=new F,o[0]=new F;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let y=Math.acos(st(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(a,y))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(st(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let y=1;y<=e;y++)s[y].applyMatrix4(c.makeRotationAxis(r[y],p*y)),o[y].crossVectors(r[y],s[y])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};sc=new F,yf=new $f,xf=new $f,vf=new $f,Xt=class extends Za{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new F){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(sc.subVectors(r[0],r[1]).add(r[0]),l=sc);let f=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(sc.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=sc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,y=Math.pow(l.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(h),p);m<1e-4&&(m=1),y<1e-4&&(y=m),g<1e-4&&(g=m),yf.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,y,m,g),xf.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,y,m,g),vf.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,y,m,g)}else this.curveType==="catmullrom"&&(yf.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),xf.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),vf.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return i.set(yf.calc(c),xf.calc(c),vf.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new F().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Mo=class extends Za{constructor(e=new F,t=new F,i=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new F){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(bf(e,r.x,s.x,o.x,a.x),bf(e,r.y,s.y,o.y,a.y),bf(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qa=class n extends Mc{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},_i=class n extends gt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,f=e/a,d=t/c,p=[],y=[],m=[],g=[];for(let u=0;u<h;u++){let v=u*d-o;for(let b=0;b<l;b++){let x=b*f-s;y.push(x,-v,0),m.push(0,0,1),g.push(b/a),g.push(1-u/c)}}for(let u=0;u<c;u++)for(let v=0;v<a;v++){let b=v+l*u,x=v+l*(u+1),T=v+1+l*(u+1),A=v+1+l*u;p.push(b,x,A),p.push(x,T,A)}this.setIndex(p),this.setAttribute("position",new Qe(y,3)),this.setAttribute("normal",new Qe(m,3)),this.setAttribute("uv",new Qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Xa=class n extends gt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new F,d=new F,p=[],y=[],m=[],g=[];for(let u=0;u<=i;u++){let v=[],b=u/i,x=0;u===0&&o===0?x=.5/t:u===i&&c===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){let A=T/t;f.x=-e*Math.cos(r+A*s)*Math.sin(o+b*a),f.y=e*Math.cos(o+b*a),f.z=e*Math.sin(r+A*s)*Math.sin(o+b*a),y.push(f.x,f.y,f.z),d.copy(f).normalize(),m.push(d.x,d.y,d.z),g.push(A+x,1-b),v.push(l++)}h.push(v)}for(let u=0;u<i;u++)for(let v=0;v<t;v++){let b=h[u][v+1],x=h[u][v],T=h[u+1][v],A=h[u+1][v+1];(u!==0||o>0)&&p.push(b,x,A),(u!==i-1||c<Math.PI)&&p.push(x,T,A)}this.setIndex(p),this.setAttribute("position",new Qe(y,3)),this.setAttribute("normal",new Qe(m,3)),this.setAttribute("uv",new Qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},nn=class extends ur{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gf,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wc=class extends ur{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=v0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sc=class extends ur{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};ds=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Tc=class extends ds{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wf,endingEnd:wf}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Sf:s=e,a=2*t-i;break;case Tf:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Sf:o=e,c=2*i-t;break;case Tf:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,y=(i-t)/(r-t),m=y*y,g=m*y,u=-d*g+2*d*m-d*y,v=(1+d)*g+(-1.5-2*d)*m+(-.5+d)*y+1,b=(-1-p)*g+(1.5+p)*m+.5*y,x=p*g-p*m;for(let T=0;T!==a;++T)s[T]=u*o[h+T]+v*o[l+T]+b*o[c+T]+x*o[f+T];return s}},Ac=class extends ds{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(r-t),f=1-h;for(let d=0;d!==a;++d)s[d]=o[l+d]*f+o[c+d]*h;return s}},Ec=class extends ds{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Hn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=oc(t,this.TimeBufferType),this.values=oc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:oc(e.times,Array),values:oc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case La:t=this.InterpolantFactoryMethodDiscrete;break;case fc:t=this.InterpolantFactoryMethodLinear;break;case ac:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return La;case this.InterpolantFactoryMethodLinear:return fc;case this.InterpolantFactoryMethodSmooth:return ac}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&yy(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ac,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(r)c=!0;else{let f=a*i,d=f-i,p=f+i;for(let y=0;y!==i;++y){let m=t[f+y];if(m!==t[d+y]||m!==t[p+y]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*i,d=o*i;for(let p=0;p!==i;++p)t[d+p]=t[f+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=fc;Nr=class extends Hn{constructor(e,t,i){super(e,t,i)}};Nr.prototype.ValueTypeName="bool";Nr.prototype.ValueBufferType=Array;Nr.prototype.DefaultInterpolation=La;Nr.prototype.InterpolantFactoryMethodLinear=void 0;Nr.prototype.InterpolantFactoryMethodSmooth=void 0;Cc=class extends Hn{constructor(e,t,i,r){super(e,t,i,r)}};Cc.prototype.ValueTypeName="color";Lc=class extends Hn{constructor(e,t,i,r){super(e,t,i,r)}};Lc.prototype.ValueTypeName="number";Rc=class extends ds{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let h=l+a;l!==h;l+=4)hr.slerpFlat(s,0,o,l-a,o,l,c);return s}},qa=class extends Hn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Rc(this.times,this.values,this.getValueSize(),e)}};qa.prototype.ValueTypeName="quaternion";qa.prototype.InterpolantFactoryMethodSmooth=void 0;Fr=class extends Hn{constructor(e,t,i){super(e,t,i)}};Fr.prototype.ValueTypeName="string";Fr.prototype.ValueBufferType=Array;Fr.prototype.DefaultInterpolation=La;Fr.prototype.InterpolantFactoryMethodLinear=void 0;Fr.prototype.InterpolantFactoryMethodSmooth=void 0;Pc=class extends Hn{constructor(e,t,i,r){super(e,t,i,r)}};Pc.prototype.ValueTypeName="vector";Ic=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let p=l[f],y=l[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return y}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},D0=new Ic,kc=class{constructor(e){this.manager=e!==void 0?e:D0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};kc.DEFAULT_MATERIAL_NAME="__DEFAULT";wo=class extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new se(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ps=class extends wo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},_f=new mt,zm=new F,Vm=new F,Dc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.mapType=Si,this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _o,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;zm.setFromMatrixPosition(e.matrixWorld),t.position.copy(zm),Vm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vm),t.updateMatrixWorld(),_f.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_f,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(_f)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Hm=new mt,Aa=new F,Mf=new F,Ef=class extends Dc{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ze(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Aa.setFromMatrixPosition(e.matrixWorld),i.position.copy(Aa),Mf.copy(i.position),Mf.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Mf),i.updateMatrixWorld(),r.makeTranslation(-Aa.x,-Aa.y,-Aa.z),Hm.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hm,i.coordinateSystem,i.reversedDepth)}},So=class extends wo{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Ef}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Mi=class extends Ua{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cf=class extends Dc{constructor(){super(new Mi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dr=class extends wo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new Cf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Nc=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},jf="\\[\\]\\.:\\/",xy=new RegExp("["+jf+"]","g"),Jf="[^"+jf+"]",vy="[^"+jf.replace("\\.","")+"]",by=/((?:WC+[\/:])*)/.source.replace("WC",Jf),_y=/(WCOD+)?/.source.replace("WCOD",vy),My=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jf),wy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jf),Sy=new RegExp("^"+by+_y+My+wy+"$"),Ty=["material","materials","bones","map"],Lf=class{constructor(e,t,i){let r=i||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ct=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xy,"")}static parseTrackName(e){let t=Sy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Ty.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=Lf;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Lw=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function r1(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Cy(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,f=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((p,y)=>p.start-y.start);let d=0;for(let p=1;p<f.length;p++){let y=f[d],m=f[p];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,y=f.length;p<y;p++){let m=f[p];n.bufferSubData(l,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}function cv(n,e,t,i,r,s,o){let a=new se(0),c=s===!0?0:1,l,h,f=null,d=0,p=null;function y(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?t:e).get(x)),x}function m(b){let x=!1,T=y(b);T===null?u(a,c):T&&T.isColor&&(u(T,1),x=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(b,x){let T=y(x);T&&(T.isCubeTexture||T.mapping===$a)?(h===void 0&&(h=new Xe(new yo(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:ys(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,S,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),xs.copy(x.backgroundRotation),xs.x*=-1,xs.y*=-1,xs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(lv.makeRotationFromEuler(xs)),h.material.toneMapped=ht.getTransfer(T.colorSpace)!==vt,(f!==T||d!==T.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,f=T,d=T.version,p=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Xe(new _i(2,2),new tn({name:"BackgroundMaterial",uniforms:ys(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:lr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ht.getTransfer(T.colorSpace)!==vt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||d!==T.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,f=T,d=T.version,p=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function u(b,x){b.getRGB(Ch,Yf(n)),i.buffers.color.setClear(Ch.r,Ch.g,Ch.b,x,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,x=1){a.set(b),c=x,u(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,u(a,c)},render:m,addToRenderList:g,dispose:v}}function hv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(_,w,L,E,I){let k=!1,D=f(E,L,w);s!==D&&(s=D,l(s.object)),k=p(_,E,L,I),k&&y(_,E,L,I),I!==null&&e.update(I,n.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,x(_,w,L,E),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function c(){return n.createVertexArray()}function l(_){return n.bindVertexArray(_)}function h(_){return n.deleteVertexArray(_)}function f(_,w,L){let E=L.wireframe===!0,I=i[_.id];I===void 0&&(I={},i[_.id]=I);let k=I[w.id];k===void 0&&(k={},I[w.id]=k);let D=k[E];return D===void 0&&(D=d(c()),k[E]=D),D}function d(_){let w=[],L=[],E=[];for(let I=0;I<t;I++)w[I]=0,L[I]=0,E[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:L,attributeDivisors:E,object:_,attributes:{},index:null}}function p(_,w,L,E){let I=s.attributes,k=w.attributes,D=0,z=L.getAttributes();for(let U in z)if(z[U].location>=0){let $=I[U],B=k[U];if(B===void 0&&(U==="instanceMatrix"&&_.instanceMatrix&&(B=_.instanceMatrix),U==="instanceColor"&&_.instanceColor&&(B=_.instanceColor)),$===void 0||$.attribute!==B||B&&$.data!==B.data)return!0;D++}return s.attributesNum!==D||s.index!==E}function y(_,w,L,E){let I={},k=w.attributes,D=0,z=L.getAttributes();for(let U in z)if(z[U].location>=0){let $=k[U];$===void 0&&(U==="instanceMatrix"&&_.instanceMatrix&&($=_.instanceMatrix),U==="instanceColor"&&_.instanceColor&&($=_.instanceColor));let B={};B.attribute=$,$&&$.data&&(B.data=$.data),I[U]=B,D++}s.attributes=I,s.attributesNum=D,s.index=E}function m(){let _=s.newAttributes;for(let w=0,L=_.length;w<L;w++)_[w]=0}function g(_){u(_,0)}function u(_,w){let L=s.newAttributes,E=s.enabledAttributes,I=s.attributeDivisors;L[_]=1,E[_]===0&&(n.enableVertexAttribArray(_),E[_]=1),I[_]!==w&&(n.vertexAttribDivisor(_,w),I[_]=w)}function v(){let _=s.newAttributes,w=s.enabledAttributes;for(let L=0,E=w.length;L<E;L++)w[L]!==_[L]&&(n.disableVertexAttribArray(L),w[L]=0)}function b(_,w,L,E,I,k,D){D===!0?n.vertexAttribIPointer(_,w,L,I,k):n.vertexAttribPointer(_,w,L,E,I,k)}function x(_,w,L,E){m();let I=E.attributes,k=L.getAttributes(),D=w.defaultAttributeValues;for(let z in k){let U=k[z];if(U.location>=0){let X=I[z];if(X===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(X=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(X=_.instanceColor)),X!==void 0){let $=X.normalized,B=X.itemSize,G=e.get(X);if(G===void 0)continue;let ee=G.buffer,q=G.type,te=G.bytesPerElement,H=q===n.INT||q===n.UNSIGNED_INT||X.gpuType===Xc;if(X.isInterleavedBufferAttribute){let J=X.data,oe=J.stride,ce=X.offset;if(J.isInstancedInterleavedBuffer){for(let ue=0;ue<U.locationSize;ue++)u(U.location+ue,J.meshPerAttribute);_.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ue=0;ue<U.locationSize;ue++)g(U.location+ue);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let ue=0;ue<U.locationSize;ue++)b(U.location+ue,B/U.locationSize,q,$,oe*te,(ce+B/U.locationSize*ue)*te,H)}else{if(X.isInstancedBufferAttribute){for(let J=0;J<U.locationSize;J++)u(U.location+J,X.meshPerAttribute);_.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let J=0;J<U.locationSize;J++)g(U.location+J);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let J=0;J<U.locationSize;J++)b(U.location+J,B/U.locationSize,q,$,B*te,B/U.locationSize*J*te,H)}}else if(D!==void 0){let $=D[z];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(U.location,$);break;case 3:n.vertexAttrib3fv(U.location,$);break;case 4:n.vertexAttrib4fv(U.location,$);break;default:n.vertexAttrib1fv(U.location,$)}}}}v()}function T(){C();for(let _ in i){let w=i[_];for(let L in w){let E=w[L];for(let I in E)h(E[I].object),delete E[I];delete w[L]}delete i[_]}}function A(_){if(i[_.id]===void 0)return;let w=i[_.id];for(let L in w){let E=w[L];for(let I in E)h(E[I].object),delete E[I];delete w[L]}delete i[_.id]}function S(_){for(let w in i){let L=i[w];if(L[_.id]===void 0)continue;let E=L[_.id];for(let I in E)h(E[I].object),delete E[I];delete L[_.id]}}function C(){M(),o=!0,s!==r&&(s=r,l(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:S,initAttributes:m,enableAttribute:g,disableUnusedAttributes:v}}function uv(n,e,t){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),t.update(h,i,f))}function a(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let p=0;for(let y=0;y<f;y++)p+=h[y];t.update(p,i,1)}function c(l,h,f,d){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let y=0;y<l.length;y++)o(l[y],h[y],d[y]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,f);let y=0;for(let m=0;m<f;m++)y+=h[m]*d[m];t.update(y,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function fv(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(S){return!(S!==ei&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let C=S===Ao&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Si&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Ti&&!C)}function c(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=y>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:y,maxTextureSize:m,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:x,vertexTextures:T,maxSamples:A}}function dv(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Fi,a=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||i!==0||r;return r=d,i=f.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,p){let y=f.clippingPlanes,m=f.clipIntersection,g=f.clipShadows,u=n.get(f);if(!r||y===null||y.length===0||s&&!g)s?h(null):l();else{let v=s?0:i,b=v*4,x=u.clippingState||null;c.value=x,x=h(y,d,b,p);for(let T=0;T!==b;++T)x[T]=t[T];u.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,d,p,y){let m=f!==null?f.length:0,g=null;if(m!==0){if(g=c.value,y!==!0||g===null){let u=p+m*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<u)&&(g=new Float32Array(u));for(let b=0,x=p;b!==m;++b,x+=4)o.copy(f[b]).applyMatrix4(v,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,g}}function pv(n){let e=new WeakMap;function t(o,a){return a===Wc?o.mapping=ms:a===Zc&&(o.mapping=gs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Wc||a===Zc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new vc(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}function gv(n){let e=[],t=[],i=[],r=n,s=n-Ro+1+N0.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-Ro?c=N0[o-n+Ro-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,y=6,m=3,g=2,u=1,v=new Float32Array(m*y*p),b=new Float32Array(g*y*p),x=new Float32Array(u*y*p);for(let A=0;A<p;A++){let S=A%3*2/3-1,C=A>2?0:-1,M=[S,C,0,S+2/3,C,0,S+2/3,C+1,0,S,C,0,S+2/3,C+1,0,S,C+1,0];v.set(M,m*y*A),b.set(d,g*y*A);let _=[A,A,A,A,A,A];x.set(_,u*y*A)}let T=new gt;T.setAttribute("position",new Ot(v,m)),T.setAttribute("uv",new Ot(b,g)),T.setAttribute("faceIndex",new Ot(x,u)),e.push(T),r>Ro&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function B0(n,e,t){let i=new Kn(n,e,t);return i.texture.mapping=$a,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Lh(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function yv(n,e,t){let i=new Float32Array(_s),r=new F(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:_s,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:md(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function O0(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:md(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function z0(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:md(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function md(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function xv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Wc||c===Zc,h=c===ms||c===gs;if(l||h){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Ph(n)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&r(p)?(t===null&&(t=new Ph(n)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function vv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&mo("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function bv(n,e,t,i){let r={},s=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let y in d.attributes)e.remove(d.attributes[y]);d.removeEventListener("dispose",o),delete r[d.id];let p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function c(f){let d=f.attributes;for(let p in d)e.update(d[p],n.ARRAY_BUFFER)}function l(f){let d=[],p=f.index,y=f.attributes.position,m=0;if(p!==null){let v=p.array;m=p.version;for(let b=0,x=v.length;b<x;b+=3){let T=v[b+0],A=v[b+1],S=v[b+2];d.push(T,A,A,S,S,T)}}else if(y!==void 0){let v=y.array;m=y.version;for(let b=0,x=v.length/3-1;b<x;b+=3){let T=b+0,A=b+1,S=b+2;d.push(T,A,A,S,S,T)}}else return;let g=new(qf(d)?Fa:Na)(d,1);g.version=m;let u=s.get(f);u&&e.remove(u),s.set(f,g)}function h(f){let d=s.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function _v(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,p){n.drawElements(i,p,s,d*o),t.update(p,i,1)}function l(d,p,y){y!==0&&(n.drawElementsInstanced(i,p,s,d*o,y),t.update(p,i,y))}function h(d,p,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,y);let g=0;for(let u=0;u<y;u++)g+=p[u];t.update(g,i,1)}function f(d,p,y,m){if(y===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let u=0;u<d.length;u++)l(d[u]/o,p[u],m[u]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,m,0,y);let u=0;for(let v=0;v<y;v++)u+=p[v]*m[v];t.update(u,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Mv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function wv(n,e,t){let i=new WeakMap,r=new dt;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==f){let M=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;p===!0&&(b=1),y===!0&&(b=2),m===!0&&(b=3);let x=a.attributes.position.count*b,T=1;x>e.maxTextureSize&&(T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let A=new Float32Array(x*T*4*f),S=new ka(A,x,T,f);S.type=Ti,S.needsUpdate=!0;let C=b*4;for(let _=0;_<f;_++){let w=g[_],L=u[_],E=v[_],I=x*T*4*_;for(let k=0;k<w.count;k++){let D=k*C;p===!0&&(r.fromBufferAttribute(w,k),A[I+D+0]=r.x,A[I+D+1]=r.y,A[I+D+2]=r.z,A[I+D+3]=0),y===!0&&(r.fromBufferAttribute(L,k),A[I+D+4]=r.x,A[I+D+5]=r.y,A[I+D+6]=r.z,A[I+D+7]=0),m===!0&&(r.fromBufferAttribute(E,k),A[I+D+8]=r.x,A[I+D+9]=r.y,A[I+D+10]=r.z,A[I+D+11]=E.itemSize===4?r.w:1)}}d={count:f,texture:S,size:new Ze(x,T)},i.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let m=0;m<l.length;m++)p+=l[m];let y=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",y),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Sv(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==l&&(e.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return f}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}function Io(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=H0[r];if(s===void 0&&(s=new Float32Array(r),H0[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Yt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ih(n,e){let t=G0[e];t===void 0&&(t=new Int32Array(e),G0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Tv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Av(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2fv(this.addr,e),Yt(t,e)}}function Ev(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;n.uniform3fv(this.addr,e),Yt(t,e)}}function Cv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4fv(this.addr,e),Yt(t,e)}}function Lv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;Q0.set(i),n.uniformMatrix2fv(this.addr,!1,Q0),Yt(t,i)}}function Rv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;Z0.set(i),n.uniformMatrix3fv(this.addr,!1,Z0),Yt(t,i)}}function Pv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;W0.set(i),n.uniformMatrix4fv(this.addr,!1,W0),Yt(t,i)}}function Iv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function kv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2iv(this.addr,e),Yt(t,e)}}function Dv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3iv(this.addr,e),Yt(t,e)}}function Nv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4iv(this.addr,e),Yt(t,e)}}function Fv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Uv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2uiv(this.addr,e),Yt(t,e)}}function Bv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3uiv(this.addr,e),Yt(t,e)}}function Ov(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4uiv(this.addr,e),Yt(t,e)}}function zv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(V0.compareFunction=Wf,s=V0):s=s1,t.setTexture2D(e||s,r)}function Vv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||a1,r)}function Hv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||l1,r)}function Gv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||o1,r)}function Wv(n){switch(n){case 5126:return Tv;case 35664:return Av;case 35665:return Ev;case 35666:return Cv;case 35674:return Lv;case 35675:return Rv;case 35676:return Pv;case 5124:case 35670:return Iv;case 35667:case 35671:return kv;case 35668:case 35672:return Dv;case 35669:case 35673:return Nv;case 5125:return Fv;case 36294:return Uv;case 36295:return Bv;case 36296:return Ov;case 35678:case 36198:case 36298:case 36306:case 35682:return zv;case 35679:case 36299:case 36307:return Vv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return Gv}}function Zv(n,e){n.uniform1fv(this.addr,e)}function Qv(n,e){let t=Io(e,this.size,2);n.uniform2fv(this.addr,t)}function Xv(n,e){let t=Io(e,this.size,3);n.uniform3fv(this.addr,t)}function qv(n,e){let t=Io(e,this.size,4);n.uniform4fv(this.addr,t)}function Yv(n,e){let t=Io(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function $v(n,e){let t=Io(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function jv(n,e){let t=Io(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Jv(n,e){n.uniform1iv(this.addr,e)}function Kv(n,e){n.uniform2iv(this.addr,e)}function eb(n,e){n.uniform3iv(this.addr,e)}function tb(n,e){n.uniform4iv(this.addr,e)}function nb(n,e){n.uniform1uiv(this.addr,e)}function ib(n,e){n.uniform2uiv(this.addr,e)}function rb(n,e){n.uniform3uiv(this.addr,e)}function sb(n,e){n.uniform4uiv(this.addr,e)}function ob(n,e,t){let i=this.cache,r=e.length,s=Ih(t,r);qt(i,s)||(n.uniform1iv(this.addr,s),Yt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||s1,s[o])}function ab(n,e,t){let i=this.cache,r=e.length,s=Ih(t,r);qt(i,s)||(n.uniform1iv(this.addr,s),Yt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||a1,s[o])}function lb(n,e,t){let i=this.cache,r=e.length,s=Ih(t,r);qt(i,s)||(n.uniform1iv(this.addr,s),Yt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||l1,s[o])}function cb(n,e,t){let i=this.cache,r=e.length,s=Ih(t,r);qt(i,s)||(n.uniform1iv(this.addr,s),Yt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||o1,s[o])}function hb(n){switch(n){case 5126:return Zv;case 35664:return Qv;case 35665:return Xv;case 35666:return qv;case 35674:return Yv;case 35675:return $v;case 35676:return jv;case 5124:case 35670:return Jv;case 35667:case 35671:return Kv;case 35668:case 35672:return eb;case 35669:case 35673:return tb;case 5125:return nb;case 36294:return ib;case 36295:return rb;case 36296:return sb;case 35678:case 36198:case 36298:case 36306:case 35682:return ob;case 35679:case 36299:case 36307:return ab;case 35680:case 36300:case 36308:case 36293:return lb;case 36289:case 36303:case 36311:case 36292:return cb}}function X0(n,e){n.seq.push(e),n.map[e.id]=e}function ub(n,e,t){let i=n.name,r=i.length;for(od.lastIndex=0;;){let s=od.exec(i),o=od.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){X0(t,l===void 0?new ad(a,n,e):new ld(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new cd(a),X0(t,f)),t=f}}}function q0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function pb(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function mb(n){ht._getMatrix(Y0,ht.workingColorSpace,n);let e=`mat3( ${Y0.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(n)){case Ra:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function $0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+pb(n.getShaderSource(e),a)}else return s}function gb(n,e){let t=mb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function yb(n,e){let t;switch(e){case u0:t="Linear";break;case f0:t="Reinhard";break;case d0:t="Cineon";break;case p0:t="ACESFilmic";break;case g0:t="AgX";break;case y0:t="Neutral";break;case m0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function xb(){ht.getLuminanceCoefficients(Rh);let n=Rh.x.toFixed(4),e=Rh.y.toFixed(4),t=Rh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nl).join(`
`)}function bb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function _b(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function nl(n){return n!==""}function j0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function J0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function hd(n){return n.replace(Mb,Sb)}function Sb(n,e){let t=it[e];if(t===void 0){let i=wb.get(e);if(i!==void 0)t=it[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return hd(t)}function K0(n){return n.replace(Tb,Ab)}function Ab(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function e1(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Eb(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Pf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Fc?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Bi&&(e="SHADOWMAP_TYPE_VSM"),e}function Cb(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ms:case gs:e="ENVMAP_TYPE_CUBE";break;case $a:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Lb(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===gs&&(e="ENVMAP_MODE_REFRACTION"),e}function Rb(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Df:e="ENVMAP_BLENDING_MULTIPLY";break;case c0:e="ENVMAP_BLENDING_MIX";break;case h0:e="ENVMAP_BLENDING_ADD";break}return e}function Pb(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Ib(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Eb(t),l=Cb(t),h=Lb(t),f=Rb(t),d=Pb(t),p=vb(t),y=bb(s),m=r.createProgram(),g,u,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(nl).join(`
`),g.length>0&&(g+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(nl).join(`
`),u.length>0&&(u+=`
`)):(g=[e1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nl).join(`
`),u=[e1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pr?"#define TONE_MAPPING":"",t.toneMapping!==pr?it.tonemapping_pars_fragment:"",t.toneMapping!==pr?yb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,gb("linearToOutputTexel",t.outputColorSpace),xb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(nl).join(`
`)),o=hd(o),o=j0(o,t),o=J0(o,t),a=hd(a),a=j0(a,t),a=J0(a,t),o=K0(o),a=K0(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,u=["#define varying in",t.glslVersion===Zf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let b=v+g+o,x=v+u+a,T=q0(r,r.VERTEX_SHADER,b),A=q0(r,r.FRAGMENT_SHADER,x);r.attachShader(m,T),r.attachShader(m,A),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function S(w){if(n.debug.checkShaderErrors){let L=r.getProgramInfoLog(m)||"",E=r.getShaderInfoLog(T)||"",I=r.getShaderInfoLog(A)||"",k=L.trim(),D=E.trim(),z=I.trim(),U=!0,X=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,T,A);else{let $=$0(r,T,"vertex"),B=$0(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+k+`
`+$+`
`+B)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(D===""||z==="")&&(X=!1);X&&(w.diagnostics={runnable:U,programLog:k,vertexShader:{log:D,prefix:g},fragmentShader:{log:z,prefix:u}})}r.deleteShader(T),r.deleteShader(A),C=new Po(r,m),M=_b(r,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(m,fb)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=db++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=A,this}function Db(n,e,t,i,r,s,o){let a=new Da,c=new ud,l=new Set,h=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,_,w,L,E){let I=L.fog,k=E.geometry,D=M.isMeshStandardMaterial?L.environment:null,z=(M.isMeshStandardMaterial?t:e).get(M.envMap||D),U=z&&z.mapping===$a?z.image.height:null,X=y[M.type];M.precision!==null&&(p=r.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let $=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,B=$!==void 0?$.length:0,G=0;k.morphAttributes.position!==void 0&&(G=1),k.morphAttributes.normal!==void 0&&(G=2),k.morphAttributes.color!==void 0&&(G=3);let ee,q,te,H;if(X){let pt=zi[X];ee=pt.vertexShader,q=pt.fragmentShader}else ee=M.vertexShader,q=M.fragmentShader,c.update(M),te=c.getVertexShaderID(M),H=c.getFragmentShaderID(M);let J=n.getRenderTarget(),oe=n.state.buffers.depth.getReversed(),ce=E.isInstancedMesh===!0,ue=E.isBatchedMesh===!0,we=!!M.map,qe=!!M.matcap,O=!!z,yt=!!M.aoMap,Oe=!!M.lightMap,ke=!!M.bumpMap,Se=!!M.normalMap,ze=!!M.displacementMap,_e=!!M.emissiveMap,Ye=!!M.metalnessMap,Ht=!!M.roughnessMap,It=M.anisotropy>0,N=M.clearcoat>0,R=M.dispersion>0,Y=M.iridescence>0,ie=M.sheen>0,ae=M.transmission>0,ne=It&&!!M.anisotropyMap,Pe=N&&!!M.clearcoatMap,pe=N&&!!M.clearcoatNormalMap,Ce=N&&!!M.clearcoatRoughnessMap,Le=Y&&!!M.iridescenceMap,fe=Y&&!!M.iridescenceThicknessMap,ve=ie&&!!M.sheenColorMap,Ve=ie&&!!M.sheenRoughnessMap,Re=!!M.specularMap,ye=!!M.specularColorMap,et=!!M.specularIntensityMap,V=ae&&!!M.transmissionMap,de=ae&&!!M.thicknessMap,me=!!M.gradientMap,Te=!!M.alphaMap,le=M.alphaTest>0,re=!!M.alphaHash,Ee=!!M.extensions,$e=pr;M.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&($e=n.toneMapping);let St={shaderID:X,shaderType:M.type,shaderName:M.name,vertexShader:ee,fragmentShader:q,defines:M.defines,customVertexShaderID:te,customFragmentShaderID:H,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:ue,batchingColor:ue&&E._colorsTexture!==null,instancing:ce,instancingColor:ce&&E.instanceColor!==null,instancingMorph:ce&&E.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:fs,alphaToCoverage:!!M.alphaToCoverage,map:we,matcap:qe,envMap:O,envMapMode:O&&z.mapping,envMapCubeUVHeight:U,aoMap:yt,lightMap:Oe,bumpMap:ke,normalMap:Se,displacementMap:d&&ze,emissiveMap:_e,normalMapObjectSpace:Se&&M.normalMapType===_0,normalMapTangentSpace:Se&&M.normalMapType===Gf,metalnessMap:Ye,roughnessMap:Ht,anisotropy:It,anisotropyMap:ne,clearcoat:N,clearcoatMap:Pe,clearcoatNormalMap:pe,clearcoatRoughnessMap:Ce,dispersion:R,iridescence:Y,iridescenceMap:Le,iridescenceThicknessMap:fe,sheen:ie,sheenColorMap:ve,sheenRoughnessMap:Ve,specularMap:Re,specularColorMap:ye,specularIntensityMap:et,transmission:ae,transmissionMap:V,thicknessMap:de,gradientMap:me,opaque:M.transparent===!1&&M.blending===hs&&M.alphaToCoverage===!1,alphaMap:Te,alphaTest:le,alphaHash:re,combine:M.combine,mapUv:we&&m(M.map.channel),aoMapUv:yt&&m(M.aoMap.channel),lightMapUv:Oe&&m(M.lightMap.channel),bumpMapUv:ke&&m(M.bumpMap.channel),normalMapUv:Se&&m(M.normalMap.channel),displacementMapUv:ze&&m(M.displacementMap.channel),emissiveMapUv:_e&&m(M.emissiveMap.channel),metalnessMapUv:Ye&&m(M.metalnessMap.channel),roughnessMapUv:Ht&&m(M.roughnessMap.channel),anisotropyMapUv:ne&&m(M.anisotropyMap.channel),clearcoatMapUv:Pe&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:pe&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&m(M.sheenRoughnessMap.channel),specularMapUv:Re&&m(M.specularMap.channel),specularColorMapUv:ye&&m(M.specularColorMap.channel),specularIntensityMapUv:et&&m(M.specularIntensityMap.channel),transmissionMapUv:V&&m(M.transmissionMap.channel),thicknessMapUv:de&&m(M.thicknessMap.channel),alphaMapUv:Te&&m(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Se||It),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!k.attributes.uv&&(we||Te),fog:!!I,useFog:M.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:oe,skinning:E.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:G,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:$e,decodeVideoTexture:we&&M.map.isVideoTexture===!0&&ht.getTransfer(M.map.colorSpace)===vt,decodeVideoTextureEmissive:_e&&M.emissiveMap.isVideoTexture===!0&&ht.getTransfer(M.emissiveMap.colorSpace)===vt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===bt,flipSided:M.side===yn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ee&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&M.extensions.multiDraw===!0||ue)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return St.vertexUv1s=l.has(1),St.vertexUv2s=l.has(2),St.vertexUv3s=l.has(3),l.clear(),St}function u(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let w in M.defines)_.push(w),_.push(M.defines[w]);return M.isRawShaderMaterial===!1&&(v(_,M),b(_,M),_.push(n.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function v(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function b(M,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){let _=y[M.type],w;if(_){let L=zi[_];w=I0.clone(L.uniforms)}else w=M.uniforms;return w}function T(M,_){let w;for(let L=0,E=h.length;L<E;L++){let I=h[L];if(I.cacheKey===_){w=I,++w.usedTimes;break}}return w===void 0&&(w=new Ib(n,_,M,s),h.push(w)),w}function A(M){if(--M.usedTimes===0){let _=h.indexOf(M);h[_]=h[h.length-1],h.pop(),M.destroy()}}function S(M){c.remove(M)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:u,getUniforms:x,acquireProgram:T,releaseProgram:A,releaseShaderCache:S,programs:h,dispose:C}}function Nb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Fb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function t1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function n1(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,d,p,y,m,g){let u=n[e];return u===void 0?(u={id:f.id,object:f,geometry:d,material:p,groupOrder:y,renderOrder:f.renderOrder,z:m,group:g},n[e]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=p,u.groupOrder=y,u.renderOrder=f.renderOrder,u.z=m,u.group=g),e++,u}function a(f,d,p,y,m,g){let u=o(f,d,p,y,m,g);p.transmission>0?i.push(u):p.transparent===!0?r.push(u):t.push(u)}function c(f,d,p,y,m,g){let u=o(f,d,p,y,m,g);p.transmission>0?i.unshift(u):p.transparent===!0?r.unshift(u):t.unshift(u)}function l(f,d){t.length>1&&t.sort(f||Fb),i.length>1&&i.sort(d||t1),r.length>1&&r.sort(d||t1)}function h(){for(let f=e,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function Ub(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new n1,n.set(i,[o])):r>=s.length?(o=new n1,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Bb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new se};break;case"SpotLight":t={position:new F,direction:new F,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new se,groundColor:new se};break;case"RectAreaLight":t={color:new se,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function Ob(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function Vb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Hb(n){let e=new Bb,t=Ob(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new F);let r=new F,s=new mt,o=new mt;function a(l){let h=0,f=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let p=0,y=0,m=0,g=0,u=0,v=0,b=0,x=0,T=0,A=0,S=0;l.sort(Vb);for(let M=0,_=l.length;M<_;M++){let w=l[M],L=w.color,E=w.intensity,I=w.distance,k=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=L.r*E,f+=L.g*E,d+=L.b*E;else if(w.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(w.sh.coefficients[D],E);S++}else if(w.isDirectionalLight){let D=e.get(w);if(D.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let z=w.shadow,U=t.get(w);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,i.directionalShadow[p]=U,i.directionalShadowMap[p]=k,i.directionalShadowMatrix[p]=w.shadow.matrix,v++}i.directional[p]=D,p++}else if(w.isSpotLight){let D=e.get(w);D.position.setFromMatrixPosition(w.matrixWorld),D.color.copy(L).multiplyScalar(E),D.distance=I,D.coneCos=Math.cos(w.angle),D.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),D.decay=w.decay,i.spot[m]=D;let z=w.shadow;if(w.map&&(i.spotLightMap[T]=w.map,T++,z.updateMatrices(w),w.castShadow&&A++),i.spotLightMatrix[m]=z.matrix,w.castShadow){let U=t.get(w);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,i.spotShadow[m]=U,i.spotShadowMap[m]=k,x++}m++}else if(w.isRectAreaLight){let D=e.get(w);D.color.copy(L).multiplyScalar(E),D.halfWidth.set(w.width*.5,0,0),D.halfHeight.set(0,w.height*.5,0),i.rectArea[g]=D,g++}else if(w.isPointLight){let D=e.get(w);if(D.color.copy(w.color).multiplyScalar(w.intensity),D.distance=w.distance,D.decay=w.decay,w.castShadow){let z=w.shadow,U=t.get(w);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,U.shadowCameraNear=z.camera.near,U.shadowCameraFar=z.camera.far,i.pointShadow[y]=U,i.pointShadowMap[y]=k,i.pointShadowMatrix[y]=w.shadow.matrix,b++}i.point[y]=D,y++}else if(w.isHemisphereLight){let D=e.get(w);D.skyColor.copy(w.color).multiplyScalar(E),D.groundColor.copy(w.groundColor).multiplyScalar(E),i.hemi[u]=D,u++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let C=i.hash;(C.directionalLength!==p||C.pointLength!==y||C.spotLength!==m||C.rectAreaLength!==g||C.hemiLength!==u||C.numDirectionalShadows!==v||C.numPointShadows!==b||C.numSpotShadows!==x||C.numSpotMaps!==T||C.numLightProbes!==S)&&(i.directional.length=p,i.spot.length=m,i.rectArea.length=g,i.point.length=y,i.hemi.length=u,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=x+T-A,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=S,C.directionalLength=p,C.pointLength=y,C.spotLength=m,C.rectAreaLength=g,C.hemiLength=u,C.numDirectionalShadows=v,C.numPointShadows=b,C.numSpotShadows=x,C.numSpotMaps=T,C.numLightProbes=S,i.version=zb++)}function c(l,h){let f=0,d=0,p=0,y=0,m=0,g=h.matrixWorldInverse;for(let u=0,v=l.length;u<v;u++){let b=l[u];if(b.isDirectionalLight){let x=i.directional[f];x.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(g),f++}else if(b.isSpotLight){let x=i.spot[p];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let x=i.rectArea[y];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(g),o.identity(),s.copy(b.matrixWorld),s.premultiply(g),o.extractRotation(s),x.halfWidth.set(b.width*.5,0,0),x.halfHeight.set(0,b.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),y++}else if(b.isPointLight){let x=i.point[d];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let x=i.hemi[m];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:i}}function i1(n){let e=new Hb(n),t=[],i=[];function r(h){l.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Gb(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new i1(n),e.set(r,[a])):s>=o.length?(a=new i1(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function Qb(n,e,t){let i=new _o,r=new Ze,s=new Ze,o=new dt,a=new wc({depthPacking:b0}),c=new Sc,l={},h=t.maxTextureSize,f={[lr]:yn,[yn]:lr,[bt]:bt},d=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:Wb,fragmentShader:Zb}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let y=new gt;y.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Xe(y,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pf;let u=this.type;this.render=function(A,S,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let M=n.getRenderTarget(),_=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),L=n.state;L.setBlending(wi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let E=u!==Bi&&this.type===Bi,I=u===Bi&&this.type!==Bi;for(let k=0,D=A.length;k<D;k++){let z=A[k],U=z.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);let X=U.getFrameExtents();if(r.multiply(X),s.copy(U.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/X.x),r.x=s.x*X.x,U.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/X.y),r.y=s.y*X.y,U.mapSize.y=s.y)),U.map===null||E===!0||I===!0){let B=this.type!==Bi?{minFilter:Rn,magFilter:Rn}:{};U.map!==null&&U.map.dispose(),U.map=new Kn(r.x,r.y,B),U.map.texture.name=z.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();let $=U.getViewportCount();for(let B=0;B<$;B++){let G=U.getViewport(B);o.set(s.x*G.x,s.y*G.y,s.x*G.z,s.y*G.w),L.viewport(o),U.updateMatrices(z,B),i=U.getFrustum(),x(S,C,U.camera,z,this.type)}U.isPointLightShadow!==!0&&this.type===Bi&&v(U,C),U.needsUpdate=!1}u=this.type,g.needsUpdate=!1,n.setRenderTarget(M,_,w)};function v(A,S){let C=e.update(m);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Kn(r.x,r.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(S,null,C,d,m,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(S,null,C,p,m,null)}function b(A,S,C,M){let _=null,w=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(w!==void 0)_=w;else if(_=C.isPointLight===!0?c:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let L=_.uuid,E=S.uuid,I=l[L];I===void 0&&(I={},l[L]=I);let k=I[E];k===void 0&&(k=_.clone(),I[E]=k,S.addEventListener("dispose",T)),_=k}if(_.visible=S.visible,_.wireframe=S.wireframe,M===Bi?_.side=S.shadowSide!==null?S.shadowSide:S.side:_.side=S.shadowSide!==null?S.shadowSide:f[S.side],_.alphaMap=S.alphaMap,_.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,_.map=S.map,_.clipShadows=S.clipShadows,_.clippingPlanes=S.clippingPlanes,_.clipIntersection=S.clipIntersection,_.displacementMap=S.displacementMap,_.displacementScale=S.displacementScale,_.displacementBias=S.displacementBias,_.wireframeLinewidth=S.wireframeLinewidth,_.linewidth=S.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let L=n.properties.get(_);L.light=C}return _}function x(A,S,C,M,_){if(A.visible===!1)return;if(A.layers.test(S.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===Bi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);let E=e.update(A),I=A.material;if(Array.isArray(I)){let k=E.groups;for(let D=0,z=k.length;D<z;D++){let U=k[D],X=I[U.materialIndex];if(X&&X.visible){let $=b(A,X,M,_);A.onBeforeShadow(n,A,S,C,E,$,U),n.renderBufferDirect(C,null,E,$,A,U),A.onAfterShadow(n,A,S,C,E,$,U)}}}else if(I.visible){let k=b(A,I,M,_);A.onBeforeShadow(n,A,S,C,E,k,null),n.renderBufferDirect(C,null,E,k,A,null),A.onAfterShadow(n,A,S,C,E,k,null)}}let L=A.children;for(let E=0,I=L.length;E<I;E++)x(L[E],S,C,M,_)}function T(A){A.target.removeEventListener("dispose",T);for(let C in l){let M=l[C],_=A.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}function qb(n,e){function t(){let V=!1,de=new dt,me=null,Te=new dt(0,0,0,0);return{setMask:function(le){me!==le&&!V&&(n.colorMask(le,le,le,le),me=le)},setLocked:function(le){V=le},setClear:function(le,re,Ee,$e,St){St===!0&&(le*=$e,re*=$e,Ee*=$e),de.set(le,re,Ee,$e),Te.equals(de)===!1&&(n.clearColor(le,re,Ee,$e),Te.copy(de))},reset:function(){V=!1,me=null,Te.set(-1,0,0,0)}}}function i(){let V=!1,de=!1,me=null,Te=null,le=null;return{setReversed:function(re){if(de!==re){let Ee=e.get("EXT_clip_control");re?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),de=re;let $e=le;le=null,this.setClear($e)}},getReversed:function(){return de},setTest:function(re){re?J(n.DEPTH_TEST):oe(n.DEPTH_TEST)},setMask:function(re){me!==re&&!V&&(n.depthMask(re),me=re)},setFunc:function(re){if(de&&(re=Xb[re]),Te!==re){switch(re){case Uc:n.depthFunc(n.NEVER);break;case Bc:n.depthFunc(n.ALWAYS);break;case Oc:n.depthFunc(n.LESS);break;case us:n.depthFunc(n.LEQUAL);break;case zc:n.depthFunc(n.EQUAL);break;case Vc:n.depthFunc(n.GEQUAL);break;case Hc:n.depthFunc(n.GREATER);break;case Gc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Te=re}},setLocked:function(re){V=re},setClear:function(re){le!==re&&(de&&(re=1-re),n.clearDepth(re),le=re)},reset:function(){V=!1,me=null,Te=null,le=null,de=!1}}}function r(){let V=!1,de=null,me=null,Te=null,le=null,re=null,Ee=null,$e=null,St=null;return{setTest:function(pt){V||(pt?J(n.STENCIL_TEST):oe(n.STENCIL_TEST))},setMask:function(pt){de!==pt&&!V&&(n.stencilMask(pt),de=pt)},setFunc:function(pt,ji,Di){(me!==pt||Te!==ji||le!==Di)&&(n.stencilFunc(pt,ji,Di),me=pt,Te=ji,le=Di)},setOp:function(pt,ji,Di){(re!==pt||Ee!==ji||$e!==Di)&&(n.stencilOp(pt,ji,Di),re=pt,Ee=ji,$e=Di)},setLocked:function(pt){V=pt},setClear:function(pt){St!==pt&&(n.clearStencil(pt),St=pt)},reset:function(){V=!1,de=null,me=null,Te=null,le=null,re=null,Ee=null,$e=null,St=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap,h={},f={},d=new WeakMap,p=[],y=null,m=!1,g=null,u=null,v=null,b=null,x=null,T=null,A=null,S=new se(0,0,0),C=0,M=!1,_=null,w=null,L=null,E=null,I=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,z=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(U)[1]),D=z>=1):U.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),D=z>=2);let X=null,$={},B=n.getParameter(n.SCISSOR_BOX),G=n.getParameter(n.VIEWPORT),ee=new dt().fromArray(B),q=new dt().fromArray(G);function te(V,de,me,Te){let le=new Uint8Array(4),re=n.createTexture();n.bindTexture(V,re),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ee=0;Ee<me;Ee++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(de,0,n.RGBA,1,1,Te,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(de+Ee,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return re}let H={};H[n.TEXTURE_2D]=te(n.TEXTURE_2D,n.TEXTURE_2D,1),H[n.TEXTURE_CUBE_MAP]=te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[n.TEXTURE_2D_ARRAY]=te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),H[n.TEXTURE_3D]=te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(n.DEPTH_TEST),o.setFunc(us),ke(!1),Se(Rf),J(n.CULL_FACE),yt(wi);function J(V){h[V]!==!0&&(n.enable(V),h[V]=!0)}function oe(V){h[V]!==!1&&(n.disable(V),h[V]=!1)}function ce(V,de){return f[V]!==de?(n.bindFramebuffer(V,de),f[V]=de,V===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=de),V===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=de),!0):!1}function ue(V,de){let me=p,Te=!1;if(V){me=d.get(de),me===void 0&&(me=[],d.set(de,me));let le=V.textures;if(me.length!==le.length||me[0]!==n.COLOR_ATTACHMENT0){for(let re=0,Ee=le.length;re<Ee;re++)me[re]=n.COLOR_ATTACHMENT0+re;me.length=le.length,Te=!0}}else me[0]!==n.BACK&&(me[0]=n.BACK,Te=!0);Te&&n.drawBuffers(me)}function we(V){return y!==V?(n.useProgram(V),y=V,!0):!1}let qe={[kr]:n.FUNC_ADD,[Qm]:n.FUNC_SUBTRACT,[Xm]:n.FUNC_REVERSE_SUBTRACT};qe[qm]=n.MIN,qe[Ym]=n.MAX;let O={[$m]:n.ZERO,[jm]:n.ONE,[Jm]:n.SRC_COLOR,[lc]:n.SRC_ALPHA,[r0]:n.SRC_ALPHA_SATURATE,[n0]:n.DST_COLOR,[e0]:n.DST_ALPHA,[Km]:n.ONE_MINUS_SRC_COLOR,[cc]:n.ONE_MINUS_SRC_ALPHA,[i0]:n.ONE_MINUS_DST_COLOR,[t0]:n.ONE_MINUS_DST_ALPHA,[s0]:n.CONSTANT_COLOR,[o0]:n.ONE_MINUS_CONSTANT_COLOR,[a0]:n.CONSTANT_ALPHA,[l0]:n.ONE_MINUS_CONSTANT_ALPHA};function yt(V,de,me,Te,le,re,Ee,$e,St,pt){if(V===wi){m===!0&&(oe(n.BLEND),m=!1);return}if(m===!1&&(J(n.BLEND),m=!0),V!==Zm){if(V!==g||pt!==M){if((u!==kr||x!==kr)&&(n.blendEquation(n.FUNC_ADD),u=kr,x=kr),pt)switch(V){case hs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ya:n.blendFunc(n.ONE,n.ONE);break;case If:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case kf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case hs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ya:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case If:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}v=null,b=null,T=null,A=null,S.set(0,0,0),C=0,g=V,M=pt}return}le=le||de,re=re||me,Ee=Ee||Te,(de!==u||le!==x)&&(n.blendEquationSeparate(qe[de],qe[le]),u=de,x=le),(me!==v||Te!==b||re!==T||Ee!==A)&&(n.blendFuncSeparate(O[me],O[Te],O[re],O[Ee]),v=me,b=Te,T=re,A=Ee),($e.equals(S)===!1||St!==C)&&(n.blendColor($e.r,$e.g,$e.b,St),S.copy($e),C=St),g=V,M=!1}function Oe(V,de){V.side===bt?oe(n.CULL_FACE):J(n.CULL_FACE);let me=V.side===yn;de&&(me=!me),ke(me),V.blending===hs&&V.transparent===!1?yt(wi):yt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),s.setMask(V.colorWrite);let Te=V.stencilWrite;a.setTest(Te),Te&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),_e(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):oe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ke(V){_!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),_=V)}function Se(V){V!==Gm?(J(n.CULL_FACE),V!==w&&(V===Rf?n.cullFace(n.BACK):V===Wm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):oe(n.CULL_FACE),w=V}function ze(V){V!==L&&(D&&n.lineWidth(V),L=V)}function _e(V,de,me){V?(J(n.POLYGON_OFFSET_FILL),(E!==de||I!==me)&&(n.polygonOffset(de,me),E=de,I=me)):oe(n.POLYGON_OFFSET_FILL)}function Ye(V){V?J(n.SCISSOR_TEST):oe(n.SCISSOR_TEST)}function Ht(V){V===void 0&&(V=n.TEXTURE0+k-1),X!==V&&(n.activeTexture(V),X=V)}function It(V,de,me){me===void 0&&(X===null?me=n.TEXTURE0+k-1:me=X);let Te=$[me];Te===void 0&&(Te={type:void 0,texture:void 0},$[me]=Te),(Te.type!==V||Te.texture!==de)&&(X!==me&&(n.activeTexture(me),X=me),n.bindTexture(V,de||H[V]),Te.type=V,Te.texture=de)}function N(){let V=$[X];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function R(){try{n.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Y(){try{n.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ie(){try{n.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ae(){try{n.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ne(){try{n.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Pe(){try{n.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pe(){try{n.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ce(){try{n.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Le(){try{n.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function fe(){try{n.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ve(V){ee.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),ee.copy(V))}function Ve(V){q.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),q.copy(V))}function Re(V,de){let me=l.get(de);me===void 0&&(me=new WeakMap,l.set(de,me));let Te=me.get(V);Te===void 0&&(Te=n.getUniformBlockIndex(de,V.name),me.set(V,Te))}function ye(V,de){let Te=l.get(de).get(V);c.get(de)!==Te&&(n.uniformBlockBinding(de,Te,V.__bindingPointIndex),c.set(de,Te))}function et(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},X=null,$={},f={},d=new WeakMap,p=[],y=null,m=!1,g=null,u=null,v=null,b=null,x=null,T=null,A=null,S=new se(0,0,0),C=0,M=!1,_=null,w=null,L=null,E=null,I=null,ee.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:J,disable:oe,bindFramebuffer:ce,drawBuffers:ue,useProgram:we,setBlending:yt,setMaterial:Oe,setFlipSided:ke,setCullFace:Se,setLineWidth:ze,setPolygonOffset:_e,setScissorTest:Ye,activeTexture:Ht,bindTexture:It,unbindTexture:N,compressedTexImage2D:R,compressedTexImage3D:Y,texImage2D:Le,texImage3D:fe,updateUBOMapping:Re,uniformBlockBinding:ye,texStorage2D:pe,texStorage3D:Ce,texSubImage2D:ie,texSubImage3D:ae,compressedTexSubImage2D:ne,compressedTexSubImage3D:Pe,scissor:ve,viewport:Ve,reset:et}}function Yb(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ze,h=new WeakMap,f,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(N,R){return p?new OffscreenCanvas(N,R):Ia("canvas")}function m(N,R,Y){let ie=1,ae=It(N);if((ae.width>Y||ae.height>Y)&&(ie=Y/Math.max(ae.width,ae.height)),ie<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ne=Math.floor(ie*ae.width),Pe=Math.floor(ie*ae.height);f===void 0&&(f=y(ne,Pe));let pe=R?y(ne,Pe):f;return pe.width=ne,pe.height=Pe,pe.getContext("2d").drawImage(N,0,0,ne,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ne+"x"+Pe+")."),pe}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),N;return N}function g(N){return N.generateMipmaps}function u(N){n.generateMipmap(N)}function v(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(N,R,Y,ie,ae=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ne=R;if(R===n.RED&&(Y===n.FLOAT&&(ne=n.R32F),Y===n.HALF_FLOAT&&(ne=n.R16F),Y===n.UNSIGNED_BYTE&&(ne=n.R8)),R===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ne=n.R8UI),Y===n.UNSIGNED_SHORT&&(ne=n.R16UI),Y===n.UNSIGNED_INT&&(ne=n.R32UI),Y===n.BYTE&&(ne=n.R8I),Y===n.SHORT&&(ne=n.R16I),Y===n.INT&&(ne=n.R32I)),R===n.RG&&(Y===n.FLOAT&&(ne=n.RG32F),Y===n.HALF_FLOAT&&(ne=n.RG16F),Y===n.UNSIGNED_BYTE&&(ne=n.RG8)),R===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ne=n.RG8UI),Y===n.UNSIGNED_SHORT&&(ne=n.RG16UI),Y===n.UNSIGNED_INT&&(ne=n.RG32UI),Y===n.BYTE&&(ne=n.RG8I),Y===n.SHORT&&(ne=n.RG16I),Y===n.INT&&(ne=n.RG32I)),R===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ne=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(ne=n.RGB16UI),Y===n.UNSIGNED_INT&&(ne=n.RGB32UI),Y===n.BYTE&&(ne=n.RGB8I),Y===n.SHORT&&(ne=n.RGB16I),Y===n.INT&&(ne=n.RGB32I)),R===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ne=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(ne=n.RGBA16UI),Y===n.UNSIGNED_INT&&(ne=n.RGBA32UI),Y===n.BYTE&&(ne=n.RGBA8I),Y===n.SHORT&&(ne=n.RGBA16I),Y===n.INT&&(ne=n.RGBA32I)),R===n.RGB&&(Y===n.UNSIGNED_INT_5_9_9_9_REV&&(ne=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(ne=n.R11F_G11F_B10F)),R===n.RGBA){let Pe=ae?Ra:ht.getTransfer(ie);Y===n.FLOAT&&(ne=n.RGBA32F),Y===n.HALF_FLOAT&&(ne=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(ne=Pe===vt?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(ne=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(ne=n.RGB5_A1)}return(ne===n.R16F||ne===n.R32F||ne===n.RG16F||ne===n.RG32F||ne===n.RGBA16F||ne===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function x(N,R){let Y;return N?R===null||R===Ur||R===Eo?Y=n.DEPTH24_STENCIL8:R===Ti?Y=n.DEPTH32F_STENCIL8:R===To&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ur||R===Eo?Y=n.DEPTH_COMPONENT24:R===Ti?Y=n.DEPTH_COMPONENT32F:R===To&&(Y=n.DEPTH_COMPONENT16),Y}function T(N,R){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==Rn&&N.minFilter!==vi?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function A(N){let R=N.target;R.removeEventListener("dispose",A),C(R),R.isVideoTexture&&h.delete(R)}function S(N){let R=N.target;R.removeEventListener("dispose",S),_(R)}function C(N){let R=i.get(N);if(R.__webglInit===void 0)return;let Y=N.source,ie=d.get(Y);if(ie){let ae=ie[R.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&M(N),Object.keys(ie).length===0&&d.delete(Y)}i.remove(N)}function M(N){let R=i.get(N);n.deleteTexture(R.__webglTexture);let Y=N.source,ie=d.get(Y);delete ie[R.__cacheKey],o.memory.textures--}function _(N){let R=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(R.__webglFramebuffer[ie]))for(let ae=0;ae<R.__webglFramebuffer[ie].length;ae++)n.deleteFramebuffer(R.__webglFramebuffer[ie][ae]);else n.deleteFramebuffer(R.__webglFramebuffer[ie]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[ie])}else{if(Array.isArray(R.__webglFramebuffer))for(let ie=0;ie<R.__webglFramebuffer.length;ie++)n.deleteFramebuffer(R.__webglFramebuffer[ie]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ie=0;ie<R.__webglColorRenderbuffer.length;ie++)R.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[ie]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Y=N.textures;for(let ie=0,ae=Y.length;ie<ae;ie++){let ne=i.get(Y[ie]);ne.__webglTexture&&(n.deleteTexture(ne.__webglTexture),o.memory.textures--),i.remove(Y[ie])}i.remove(N)}let w=0;function L(){w=0}function E(){let N=w;return N>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),w+=1,N}function I(N){let R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function k(N,R){let Y=i.get(N);if(N.isVideoTexture&&Ye(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Y.__version!==N.version){let ie=N.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(Y,N,R);return}}else N.isExternalTexture&&(Y.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+R)}function D(N,R){let Y=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Y.__version!==N.version){H(Y,N,R);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+R)}function z(N,R){let Y=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Y.__version!==N.version){H(Y,N,R);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+R)}function U(N,R){let Y=i.get(N);if(N.version>0&&Y.__version!==N.version){J(Y,N,R);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+R)}let X={[hc]:n.REPEAT,[Ir]:n.CLAMP_TO_EDGE,[uc]:n.MIRRORED_REPEAT},$={[Rn]:n.NEAREST,[x0]:n.NEAREST_MIPMAP_NEAREST,[ja]:n.NEAREST_MIPMAP_LINEAR,[vi]:n.LINEAR,[Qc]:n.LINEAR_MIPMAP_NEAREST,[Oi]:n.LINEAR_MIPMAP_LINEAR},B={[M0]:n.NEVER,[C0]:n.ALWAYS,[w0]:n.LESS,[Wf]:n.LEQUAL,[S0]:n.EQUAL,[E0]:n.GEQUAL,[T0]:n.GREATER,[A0]:n.NOTEQUAL};function G(N,R){if(R.type===Ti&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===vi||R.magFilter===Qc||R.magFilter===ja||R.magFilter===Oi||R.minFilter===vi||R.minFilter===Qc||R.minFilter===ja||R.minFilter===Oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,X[R.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,X[R.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,X[R.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,$[R.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,$[R.minFilter]),R.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,B[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Rn||R.minFilter!==ja&&R.minFilter!==Oi||R.type===Ti&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function ee(N,R){let Y=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",A));let ie=R.source,ae=d.get(ie);ae===void 0&&(ae={},d.set(ie,ae));let ne=I(R);if(ne!==N.__cacheKey){ae[ne]===void 0&&(ae[ne]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ae[ne].usedTimes++;let Pe=ae[N.__cacheKey];Pe!==void 0&&(ae[N.__cacheKey].usedTimes--,Pe.usedTimes===0&&M(R)),N.__cacheKey=ne,N.__webglTexture=ae[ne].texture}return Y}function q(N,R,Y){return Math.floor(Math.floor(N/Y)/R)}function te(N,R,Y,ie){let ne=N.updateRanges;if(ne.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,Y,ie,R.data);else{ne.sort((fe,ve)=>fe.start-ve.start);let Pe=0;for(let fe=1;fe<ne.length;fe++){let ve=ne[Pe],Ve=ne[fe],Re=ve.start+ve.count,ye=q(Ve.start,R.width,4),et=q(ve.start,R.width,4);Ve.start<=Re+1&&ye===et&&q(Ve.start+Ve.count-1,R.width,4)===ye?ve.count=Math.max(ve.count,Ve.start+Ve.count-ve.start):(++Pe,ne[Pe]=Ve)}ne.length=Pe+1;let pe=n.getParameter(n.UNPACK_ROW_LENGTH),Ce=n.getParameter(n.UNPACK_SKIP_PIXELS),Le=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let fe=0,ve=ne.length;fe<ve;fe++){let Ve=ne[fe],Re=Math.floor(Ve.start/4),ye=Math.ceil(Ve.count/4),et=Re%R.width,V=Math.floor(Re/R.width),de=ye,me=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,et),n.pixelStorei(n.UNPACK_SKIP_ROWS,V),t.texSubImage2D(n.TEXTURE_2D,0,et,V,de,me,Y,ie,R.data)}N.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,pe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ce),n.pixelStorei(n.UNPACK_SKIP_ROWS,Le)}}function H(N,R,Y){let ie=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ie=n.TEXTURE_3D);let ae=ee(N,R),ne=R.source;t.bindTexture(ie,N.__webglTexture,n.TEXTURE0+Y);let Pe=i.get(ne);if(ne.version!==Pe.__version||ae===!0){t.activeTexture(n.TEXTURE0+Y);let pe=ht.getPrimaries(ht.workingColorSpace),Ce=R.colorSpace===mr?null:ht.getPrimaries(R.colorSpace),Le=R.colorSpace===mr||pe===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let fe=m(R.image,!1,r.maxTextureSize);fe=Ht(R,fe);let ve=s.convert(R.format,R.colorSpace),Ve=s.convert(R.type),Re=b(R.internalFormat,ve,Ve,R.colorSpace,R.isVideoTexture);G(ie,R);let ye,et=R.mipmaps,V=R.isVideoTexture!==!0,de=Pe.__version===void 0||ae===!0,me=ne.dataReady,Te=T(R,fe);if(R.isDepthTexture)Re=x(R.format===Co,R.type),de&&(V?t.texStorage2D(n.TEXTURE_2D,1,Re,fe.width,fe.height):t.texImage2D(n.TEXTURE_2D,0,Re,fe.width,fe.height,0,ve,Ve,null));else if(R.isDataTexture)if(et.length>0){V&&de&&t.texStorage2D(n.TEXTURE_2D,Te,Re,et[0].width,et[0].height);for(let le=0,re=et.length;le<re;le++)ye=et[le],V?me&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ye.width,ye.height,ve,Ve,ye.data):t.texImage2D(n.TEXTURE_2D,le,Re,ye.width,ye.height,0,ve,Ve,ye.data);R.generateMipmaps=!1}else V?(de&&t.texStorage2D(n.TEXTURE_2D,Te,Re,fe.width,fe.height),me&&te(R,fe,ve,Ve)):t.texImage2D(n.TEXTURE_2D,0,Re,fe.width,fe.height,0,ve,Ve,fe.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){V&&de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,Re,et[0].width,et[0].height,fe.depth);for(let le=0,re=et.length;le<re;le++)if(ye=et[le],R.format!==ei)if(ve!==null)if(V){if(me)if(R.layerUpdates.size>0){let Ee=Kf(ye.width,ye.height,R.format,R.type);for(let $e of R.layerUpdates){let St=ye.data.subarray($e*Ee/ye.data.BYTES_PER_ELEMENT,($e+1)*Ee/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,$e,ye.width,ye.height,1,ve,St)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,ye.width,ye.height,fe.depth,ve,ye.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,Re,ye.width,ye.height,fe.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,ye.width,ye.height,fe.depth,ve,Ve,ye.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,Re,ye.width,ye.height,fe.depth,0,ve,Ve,ye.data)}else{V&&de&&t.texStorage2D(n.TEXTURE_2D,Te,Re,et[0].width,et[0].height);for(let le=0,re=et.length;le<re;le++)ye=et[le],R.format!==ei?ve!==null?V?me&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,ye.width,ye.height,ve,ye.data):t.compressedTexImage2D(n.TEXTURE_2D,le,Re,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?me&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ye.width,ye.height,ve,Ve,ye.data):t.texImage2D(n.TEXTURE_2D,le,Re,ye.width,ye.height,0,ve,Ve,ye.data)}else if(R.isDataArrayTexture)if(V){if(de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,Re,fe.width,fe.height,fe.depth),me)if(R.layerUpdates.size>0){let le=Kf(fe.width,fe.height,R.format,R.type);for(let re of R.layerUpdates){let Ee=fe.data.subarray(re*le/fe.data.BYTES_PER_ELEMENT,(re+1)*le/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,re,fe.width,fe.height,1,ve,Ve,Ee)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,ve,Ve,fe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Re,fe.width,fe.height,fe.depth,0,ve,Ve,fe.data);else if(R.isData3DTexture)V?(de&&t.texStorage3D(n.TEXTURE_3D,Te,Re,fe.width,fe.height,fe.depth),me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,ve,Ve,fe.data)):t.texImage3D(n.TEXTURE_3D,0,Re,fe.width,fe.height,fe.depth,0,ve,Ve,fe.data);else if(R.isFramebufferTexture){if(de)if(V)t.texStorage2D(n.TEXTURE_2D,Te,Re,fe.width,fe.height);else{let le=fe.width,re=fe.height;for(let Ee=0;Ee<Te;Ee++)t.texImage2D(n.TEXTURE_2D,Ee,Re,le,re,0,ve,Ve,null),le>>=1,re>>=1}}else if(et.length>0){if(V&&de){let le=It(et[0]);t.texStorage2D(n.TEXTURE_2D,Te,Re,le.width,le.height)}for(let le=0,re=et.length;le<re;le++)ye=et[le],V?me&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ve,Ve,ye):t.texImage2D(n.TEXTURE_2D,le,Re,ve,Ve,ye);R.generateMipmaps=!1}else if(V){if(de){let le=It(fe);t.texStorage2D(n.TEXTURE_2D,Te,Re,le.width,le.height)}me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,Ve,fe)}else t.texImage2D(n.TEXTURE_2D,0,Re,ve,Ve,fe);g(R)&&u(ie),Pe.__version=ne.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function J(N,R,Y){if(R.image.length!==6)return;let ie=ee(N,R),ae=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+Y);let ne=i.get(ae);if(ae.version!==ne.__version||ie===!0){t.activeTexture(n.TEXTURE0+Y);let Pe=ht.getPrimaries(ht.workingColorSpace),pe=R.colorSpace===mr?null:ht.getPrimaries(R.colorSpace),Ce=R.colorSpace===mr||Pe===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let Le=R.isCompressedTexture||R.image[0].isCompressedTexture,fe=R.image[0]&&R.image[0].isDataTexture,ve=[];for(let re=0;re<6;re++)!Le&&!fe?ve[re]=m(R.image[re],!0,r.maxCubemapSize):ve[re]=fe?R.image[re].image:R.image[re],ve[re]=Ht(R,ve[re]);let Ve=ve[0],Re=s.convert(R.format,R.colorSpace),ye=s.convert(R.type),et=b(R.internalFormat,Re,ye,R.colorSpace),V=R.isVideoTexture!==!0,de=ne.__version===void 0||ie===!0,me=ae.dataReady,Te=T(R,Ve);G(n.TEXTURE_CUBE_MAP,R);let le;if(Le){V&&de&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,et,Ve.width,Ve.height);for(let re=0;re<6;re++){le=ve[re].mipmaps;for(let Ee=0;Ee<le.length;Ee++){let $e=le[Ee];R.format!==ei?Re!==null?V?me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ee,0,0,$e.width,$e.height,Re,$e.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ee,et,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ee,0,0,$e.width,$e.height,Re,ye,$e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ee,et,$e.width,$e.height,0,Re,ye,$e.data)}}}else{if(le=R.mipmaps,V&&de){le.length>0&&Te++;let re=It(ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,et,re.width,re.height)}for(let re=0;re<6;re++)if(fe){V?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ve[re].width,ve[re].height,Re,ye,ve[re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,et,ve[re].width,ve[re].height,0,Re,ye,ve[re].data);for(let Ee=0;Ee<le.length;Ee++){let St=le[Ee].image[re].image;V?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ee+1,0,0,St.width,St.height,Re,ye,St.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ee+1,et,St.width,St.height,0,Re,ye,St.data)}}else{V?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Re,ye,ve[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,et,Re,ye,ve[re]);for(let Ee=0;Ee<le.length;Ee++){let $e=le[Ee];V?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ee+1,0,0,Re,ye,$e.image[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ee+1,et,Re,ye,$e.image[re])}}}g(R)&&u(n.TEXTURE_CUBE_MAP),ne.__version=ae.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function oe(N,R,Y,ie,ae,ne){let Pe=s.convert(Y.format,Y.colorSpace),pe=s.convert(Y.type),Ce=b(Y.internalFormat,Pe,pe,Y.colorSpace),Le=i.get(R),fe=i.get(Y);if(fe.__renderTarget=R,!Le.__hasExternalTextures){let ve=Math.max(1,R.width>>ne),Ve=Math.max(1,R.height>>ne);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,ne,Ce,ve,Ve,R.depth,0,Pe,pe,null):t.texImage2D(ae,ne,Ce,ve,Ve,0,Pe,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),_e(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,ae,fe.__webglTexture,0,ze(R)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,ae,fe.__webglTexture,ne),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(N,R,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,N),R.depthBuffer){let ie=R.depthTexture,ae=ie&&ie.isDepthTexture?ie.type:null,ne=x(R.stencilBuffer,ae),Pe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=ze(R);_e(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,ne,R.width,R.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,ne,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,ne,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,N)}else{let ie=R.textures;for(let ae=0;ae<ie.length;ae++){let ne=ie[ae],Pe=s.convert(ne.format,ne.colorSpace),pe=s.convert(ne.type),Ce=b(ne.internalFormat,Pe,pe,ne.colorSpace),Le=ze(R);Y&&_e(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,Ce,R.width,R.height):_e(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le,Ce,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Ce,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ue(N,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=i.get(R.depthTexture);ie.__renderTarget=R,(!ie.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),k(R.depthTexture,0);let ae=ie.__webglTexture,ne=ze(R);if(R.depthTexture.format===fo)_e(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0);else if(R.depthTexture.format===Co)_e(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function we(N){let R=i.get(N),Y=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){let ie=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ie){let ae=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ie.removeEventListener("dispose",ae)};ie.addEventListener("dispose",ae),R.__depthDisposeCallback=ae}R.__boundDepthTexture=ie}if(N.depthTexture&&!R.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");let ie=N.texture.mipmaps;ie&&ie.length>0?ue(R.__webglFramebuffer[0],N):ue(R.__webglFramebuffer,N)}else if(Y){R.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[ie]),R.__webglDepthbuffer[ie]===void 0)R.__webglDepthbuffer[ie]=n.createRenderbuffer(),ce(R.__webglDepthbuffer[ie],N,!1);else{let ae=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=R.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,ne)}}else{let ie=N.texture.mipmaps;if(ie&&ie.length>0?t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),ce(R.__webglDepthbuffer,N,!1);else{let ae=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,ne)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function qe(N,R,Y){let ie=i.get(N);R!==void 0&&oe(ie.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&we(N)}function O(N){let R=N.texture,Y=i.get(N),ie=i.get(R);N.addEventListener("dispose",S);let ae=N.textures,ne=N.isWebGLCubeRenderTarget===!0,Pe=ae.length>1;if(Pe||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=R.version,o.memory.textures++),ne){Y.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(R.mipmaps&&R.mipmaps.length>0){Y.__webglFramebuffer[pe]=[];for(let Ce=0;Ce<R.mipmaps.length;Ce++)Y.__webglFramebuffer[pe][Ce]=n.createFramebuffer()}else Y.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){Y.__webglFramebuffer=[];for(let pe=0;pe<R.mipmaps.length;pe++)Y.__webglFramebuffer[pe]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let pe=0,Ce=ae.length;pe<Ce;pe++){let Le=i.get(ae[pe]);Le.__webglTexture===void 0&&(Le.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&_e(N)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let pe=0;pe<ae.length;pe++){let Ce=ae[pe];Y.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[pe]);let Le=s.convert(Ce.format,Ce.colorSpace),fe=s.convert(Ce.type),ve=b(Ce.internalFormat,Le,fe,Ce.colorSpace,N.isXRRenderTarget===!0),Ve=ze(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,ve,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,Y.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),ce(Y.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ne){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),G(n.TEXTURE_CUBE_MAP,R);for(let pe=0;pe<6;pe++)if(R.mipmaps&&R.mipmaps.length>0)for(let Ce=0;Ce<R.mipmaps.length;Ce++)oe(Y.__webglFramebuffer[pe][Ce],N,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ce);else oe(Y.__webglFramebuffer[pe],N,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);g(R)&&u(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let pe=0,Ce=ae.length;pe<Ce;pe++){let Le=ae[pe],fe=i.get(Le),ve=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ve=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,fe.__webglTexture),G(ve,Le),oe(Y.__webglFramebuffer,N,Le,n.COLOR_ATTACHMENT0+pe,ve,0),g(Le)&&u(ve)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(pe=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,ie.__webglTexture),G(pe,R),R.mipmaps&&R.mipmaps.length>0)for(let Ce=0;Ce<R.mipmaps.length;Ce++)oe(Y.__webglFramebuffer[Ce],N,R,n.COLOR_ATTACHMENT0,pe,Ce);else oe(Y.__webglFramebuffer,N,R,n.COLOR_ATTACHMENT0,pe,0);g(R)&&u(pe),t.unbindTexture()}N.depthBuffer&&we(N)}function yt(N){let R=N.textures;for(let Y=0,ie=R.length;Y<ie;Y++){let ae=R[Y];if(g(ae)){let ne=v(N),Pe=i.get(ae).__webglTexture;t.bindTexture(ne,Pe),u(ne),t.unbindTexture()}}}let Oe=[],ke=[];function Se(N){if(N.samples>0){if(_e(N)===!1){let R=N.textures,Y=N.width,ie=N.height,ae=n.COLOR_BUFFER_BIT,ne=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(N),pe=R.length>1;if(pe)for(let Le=0;Le<R.length;Le++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);let Ce=N.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Le=0;Le<R.length;Le++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Le]);let fe=i.get(R[Le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,fe,0)}n.blitFramebuffer(0,0,Y,ie,0,0,Y,ie,ae,n.NEAREST),c===!0&&(Oe.length=0,ke.length=0,Oe.push(n.COLOR_ATTACHMENT0+Le),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Oe.push(ne),ke.push(ne),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ke)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let Le=0;Le<R.length;Le++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Le]);let fe=i.get(R[Le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,fe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let R=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function ze(N){return Math.min(r.maxSamples,N.samples)}function _e(N){let R=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ye(N){let R=o.render.frame;h.get(N)!==R&&(h.set(N,R),N.update())}function Ht(N,R){let Y=N.colorSpace,ie=N.format,ae=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Y!==fs&&Y!==mr&&(ht.getTransfer(Y)===vt?(ie!==ei||ae!==Si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),R}function It(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=E,this.resetTextureUnits=L,this.setTexture2D=k,this.setTexture2DArray=D,this.setTexture3D=z,this.setTextureCube=U,this.rebindTextures=qe,this.setupRenderTarget=O,this.updateRenderTargetMipmap=yt,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=_e}function $b(n,e){function t(i,r=mr){let s,o=ht.getTransfer(r);if(i===Si)return n.UNSIGNED_BYTE;if(i===qc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Yc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Bf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Of)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ff)return n.BYTE;if(i===Uf)return n.SHORT;if(i===To)return n.UNSIGNED_SHORT;if(i===Xc)return n.INT;if(i===Ur)return n.UNSIGNED_INT;if(i===Ti)return n.FLOAT;if(i===Ao)return n.HALF_FLOAT;if(i===zf)return n.ALPHA;if(i===Vf)return n.RGB;if(i===ei)return n.RGBA;if(i===fo)return n.DEPTH_COMPONENT;if(i===Co)return n.DEPTH_STENCIL;if(i===$c)return n.RED;if(i===jc)return n.RED_INTEGER;if(i===Hf)return n.RG;if(i===Jc)return n.RG_INTEGER;if(i===Kc)return n.RGBA_INTEGER;if(i===Ja||i===Ka||i===el||i===tl)if(o===vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ja)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ka)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===el)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===tl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ja)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ka)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===el)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===tl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===eh||i===th||i===nh||i===ih)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===eh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===th)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ih)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===rh||i===sh||i===oh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===rh||i===sh)return o===vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===oh)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ah||i===lh||i===ch||i===hh||i===uh||i===fh||i===dh||i===ph||i===mh||i===gh||i===yh||i===xh||i===vh||i===bh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ah)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===lh)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ch)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hh)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===uh)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fh)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===dh)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ph)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===mh)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gh)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yh)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xh)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vh)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bh)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_h||i===Mh||i===wh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===_h)return o===vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sh||i===Th||i===Ah||i===Eh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Sh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Th)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ah)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Eh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Eo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function e_(n,e){function t(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function i(g,u){u.color.getRGB(g.fogColor.value,Yf(n)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function r(g,u,v,b,x){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(g,u):u.isMeshToonMaterial?(s(g,u),f(g,u)):u.isMeshPhongMaterial?(s(g,u),h(g,u)):u.isMeshStandardMaterial?(s(g,u),d(g,u),u.isMeshPhysicalMaterial&&p(g,u,x)):u.isMeshMatcapMaterial?(s(g,u),y(g,u)):u.isMeshDepthMaterial?s(g,u):u.isMeshDistanceMaterial?(s(g,u),m(g,u)):u.isMeshNormalMaterial?s(g,u):u.isLineBasicMaterial?(o(g,u),u.isLineDashedMaterial&&a(g,u)):u.isPointsMaterial?c(g,u,v,b):u.isSpriteMaterial?l(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,t(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,t(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,t(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===yn&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,t(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===yn&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,t(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,t(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);let v=e.get(u),b=v.envMap,x=v.envMapRotation;b&&(g.envMap.value=b,vs.copy(x),vs.x*=-1,vs.y*=-1,vs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),g.envMapRotation.value.setFromMatrix4(Kb.makeRotationFromEuler(vs)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,g.aoMapTransform))}function o(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,t(u.map,g.mapTransform))}function a(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function c(g,u,v,b){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*v,g.scale.value=b*.5,u.map&&(g.map.value=u.map,t(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,t(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function l(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,t(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,t(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function h(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function f(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function d(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function p(g,u,v){g.ior.value=u.ior,u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===yn&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,g.specularIntensityMapTransform))}function y(g,u){u.matcap&&(g.matcap.value=u.matcap)}function m(g,u){let v=e.get(u).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function t_(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,b){let x=b.program;i.uniformBlockBinding(v,x)}function l(v,b){let x=r[v.id];x===void 0&&(y(v),x=h(v),r[v.id]=x,v.addEventListener("dispose",g));let T=b.program;i.updateUBOMapping(v,T);let A=e.render.frame;s[v.id]!==A&&(d(v),s[v.id]=A)}function h(v){let b=f();v.__bindingPointIndex=b;let x=n.createBuffer(),T=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,T,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,x),x}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let b=r[v.id],x=v.uniforms,T=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let A=0,S=x.length;A<S;A++){let C=Array.isArray(x[A])?x[A]:[x[A]];for(let M=0,_=C.length;M<_;M++){let w=C[M];if(p(w,A,M,T)===!0){let L=w.__offset,E=Array.isArray(w.value)?w.value:[w.value],I=0;for(let k=0;k<E.length;k++){let D=E[k],z=m(D);typeof D=="number"||typeof D=="boolean"?(w.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,L+I,w.__data)):D.isMatrix3?(w.__data[0]=D.elements[0],w.__data[1]=D.elements[1],w.__data[2]=D.elements[2],w.__data[3]=0,w.__data[4]=D.elements[3],w.__data[5]=D.elements[4],w.__data[6]=D.elements[5],w.__data[7]=0,w.__data[8]=D.elements[6],w.__data[9]=D.elements[7],w.__data[10]=D.elements[8],w.__data[11]=0):(D.toArray(w.__data,I),I+=z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(v,b,x,T){let A=v.value,S=b+"_"+x;if(T[S]===void 0)return typeof A=="number"||typeof A=="boolean"?T[S]=A:T[S]=A.clone(),!0;{let C=T[S];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return T[S]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function y(v){let b=v.uniforms,x=0,T=16;for(let S=0,C=b.length;S<C;S++){let M=Array.isArray(b[S])?b[S]:[b[S]];for(let _=0,w=M.length;_<w;_++){let L=M[_],E=Array.isArray(L.value)?L.value:[L.value];for(let I=0,k=E.length;I<k;I++){let D=E[I],z=m(D),U=x%T,X=U%z.boundary,$=U+X;x+=X,$!==0&&T-$<z.storage&&(x+=T-$),L.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=z.storage}}}let A=x%T;return A>0&&(x+=T-A),v.__size=x,v.__cache={},this}function m(v){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),b}function g(v){let b=v.target;b.removeEventListener("dispose",g);let x=o.indexOf(b.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function u(){for(let v in r)n.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:c,update:l,dispose:u}}var Ly,Ry,Py,Iy,ky,Dy,Ny,Fy,Uy,By,Oy,zy,Vy,Hy,Gy,Wy,Zy,Qy,Xy,qy,Yy,$y,jy,Jy,Ky,e3,t3,n3,i3,r3,s3,o3,a3,l3,c3,h3,u3,f3,d3,p3,m3,g3,y3,x3,v3,b3,_3,M3,w3,S3,T3,A3,E3,C3,L3,R3,P3,I3,k3,D3,N3,F3,U3,B3,O3,z3,V3,H3,G3,W3,Z3,Q3,X3,q3,Y3,$3,j3,J3,K3,ex,tx,nx,ix,rx,sx,ox,ax,lx,cx,hx,ux,fx,dx,px,mx,gx,yx,xx,vx,bx,_x,Mx,wx,Sx,Tx,Ax,Ex,Cx,Lx,Rx,Px,Ix,kx,Dx,Nx,Fx,Ux,Bx,Ox,zx,Vx,Hx,Gx,Wx,Zx,Qx,Xx,qx,Yx,$x,jx,Jx,Kx,ev,tv,nv,iv,rv,sv,ov,av,it,ge,zi,Ch,xs,lv,Ro,N0,_s,td,F0,nd,id,rd,sd,bs,Lo,U0,mv,Ph,s1,V0,o1,a1,l1,H0,G0,W0,Z0,Q0,ad,ld,cd,od,Po,fb,db,Y0,Rh,Mb,wb,Tb,kb,ud,fd,zb,Wb,Zb,Xb,jb,Jb,dd,pd,vs,Kb,Br,xn=Fe(()=>{ed();ed();Ly=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ry=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Py=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Iy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ky=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ny=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Fy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Uy=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,By=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Oy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vy=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Hy=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Gy=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Wy=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Zy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$y=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jy=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Jy=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ky=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,e3=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,t3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,n3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,i3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,r3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s3="gl_FragColor = linearToOutputTexel( gl_FragColor );",o3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,a3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,l3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,c3=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,h3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,u3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,f3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,d3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,p3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,m3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,g3=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,y3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,v3=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,b3=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,_3=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,M3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w3=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,S3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T3=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,A3=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,E3=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,C3=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,L3=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,R3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,P3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,I3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,N3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,F3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,B3=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,O3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,z3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,V3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,H3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,G3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W3=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Z3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,X3=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,q3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,j3=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,J3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ex=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ix=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,rx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ox=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ax=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ux=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,fx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,dx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,px=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,gx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,xx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_x=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,wx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ex=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Px=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Nx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Fx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ux=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ox=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Vx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Gx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Xx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Yx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,$x=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Kx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ev=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,iv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ov=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,av=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,it={alphahash_fragment:Ly,alphahash_pars_fragment:Ry,alphamap_fragment:Py,alphamap_pars_fragment:Iy,alphatest_fragment:ky,alphatest_pars_fragment:Dy,aomap_fragment:Ny,aomap_pars_fragment:Fy,batching_pars_vertex:Uy,batching_vertex:By,begin_vertex:Oy,beginnormal_vertex:zy,bsdfs:Vy,iridescence_fragment:Hy,bumpmap_pars_fragment:Gy,clipping_planes_fragment:Wy,clipping_planes_pars_fragment:Zy,clipping_planes_pars_vertex:Qy,clipping_planes_vertex:Xy,color_fragment:qy,color_pars_fragment:Yy,color_pars_vertex:$y,color_vertex:jy,common:Jy,cube_uv_reflection_fragment:Ky,defaultnormal_vertex:e3,displacementmap_pars_vertex:t3,displacementmap_vertex:n3,emissivemap_fragment:i3,emissivemap_pars_fragment:r3,colorspace_fragment:s3,colorspace_pars_fragment:o3,envmap_fragment:a3,envmap_common_pars_fragment:l3,envmap_pars_fragment:c3,envmap_pars_vertex:h3,envmap_physical_pars_fragment:_3,envmap_vertex:u3,fog_vertex:f3,fog_pars_vertex:d3,fog_fragment:p3,fog_pars_fragment:m3,gradientmap_pars_fragment:g3,lightmap_pars_fragment:y3,lights_lambert_fragment:x3,lights_lambert_pars_fragment:v3,lights_pars_begin:b3,lights_toon_fragment:M3,lights_toon_pars_fragment:w3,lights_phong_fragment:S3,lights_phong_pars_fragment:T3,lights_physical_fragment:A3,lights_physical_pars_fragment:E3,lights_fragment_begin:C3,lights_fragment_maps:L3,lights_fragment_end:R3,logdepthbuf_fragment:P3,logdepthbuf_pars_fragment:I3,logdepthbuf_pars_vertex:k3,logdepthbuf_vertex:D3,map_fragment:N3,map_pars_fragment:F3,map_particle_fragment:U3,map_particle_pars_fragment:B3,metalnessmap_fragment:O3,metalnessmap_pars_fragment:z3,morphinstance_vertex:V3,morphcolor_vertex:H3,morphnormal_vertex:G3,morphtarget_pars_vertex:W3,morphtarget_vertex:Z3,normal_fragment_begin:Q3,normal_fragment_maps:X3,normal_pars_fragment:q3,normal_pars_vertex:Y3,normal_vertex:$3,normalmap_pars_fragment:j3,clearcoat_normal_fragment_begin:J3,clearcoat_normal_fragment_maps:K3,clearcoat_pars_fragment:ex,iridescence_pars_fragment:tx,opaque_fragment:nx,packing:ix,premultiplied_alpha_fragment:rx,project_vertex:sx,dithering_fragment:ox,dithering_pars_fragment:ax,roughnessmap_fragment:lx,roughnessmap_pars_fragment:cx,shadowmap_pars_fragment:hx,shadowmap_pars_vertex:ux,shadowmap_vertex:fx,shadowmask_pars_fragment:dx,skinbase_vertex:px,skinning_pars_vertex:mx,skinning_vertex:gx,skinnormal_vertex:yx,specularmap_fragment:xx,specularmap_pars_fragment:vx,tonemapping_fragment:bx,tonemapping_pars_fragment:_x,transmission_fragment:Mx,transmission_pars_fragment:wx,uv_pars_fragment:Sx,uv_pars_vertex:Tx,uv_vertex:Ax,worldpos_vertex:Ex,background_vert:Cx,background_frag:Lx,backgroundCube_vert:Rx,backgroundCube_frag:Px,cube_vert:Ix,cube_frag:kx,depth_vert:Dx,depth_frag:Nx,distanceRGBA_vert:Fx,distanceRGBA_frag:Ux,equirect_vert:Bx,equirect_frag:Ox,linedashed_vert:zx,linedashed_frag:Vx,meshbasic_vert:Hx,meshbasic_frag:Gx,meshlambert_vert:Wx,meshlambert_frag:Zx,meshmatcap_vert:Qx,meshmatcap_frag:Xx,meshnormal_vert:qx,meshnormal_frag:Yx,meshphong_vert:$x,meshphong_frag:jx,meshphysical_vert:Jx,meshphysical_frag:Kx,meshtoon_vert:ev,meshtoon_frag:tv,points_vert:nv,points_frag:iv,shadow_vert:rv,shadow_frag:sv,sprite_vert:ov,sprite_frag:av},ge={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},zi={basic:{uniforms:an([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:an([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new se(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:an([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:an([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:an([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new se(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:an([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:an([ge.points,ge.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:an([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:an([ge.common,ge.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:an([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:an([ge.sprite,ge.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:an([ge.common,ge.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:an([ge.lights,ge.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};zi.physical={uniforms:an([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};Ch={r:0,b:0,g:0},xs=new bi,lv=new mt;Ro=4,N0=[.125,.215,.35,.446,.526,.582],_s=20,td=new Mi,F0=new se,nd=null,id=0,rd=0,sd=!1,bs=(1+Math.sqrt(5))/2,Lo=1/bs,U0=[new F(-bs,Lo,0),new F(bs,Lo,0),new F(-Lo,0,bs),new F(Lo,0,bs),new F(0,bs,-Lo),new F(0,bs,Lo),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],mv=new F,Ph=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=mv}=s;nd=this._renderer.getRenderTarget(),id=this._renderer.getActiveCubeFace(),rd=this._renderer.getActiveMipmapLevel(),sd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=z0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=O0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(nd,id,rd),this._renderer.xr.enabled=sd,e.scissorTest=!1,Lh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ms||e.mapping===gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nd=this._renderer.getRenderTarget(),id=this._renderer.getActiveCubeFace(),rd=this._renderer.getActiveMipmapLevel(),sd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:vi,minFilter:vi,generateMipmaps:!1,type:Ao,format:ei,colorSpace:fs,depthBuffer:!1},r=B0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=B0(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gv(s)),this._blurMaterial=yv(s,e,t)}return r}_compileMaterial(e){let t=new Xe(this._lodPlanes[0],e);this._renderer.compile(t,td)}_sceneToCubeUV(e,t,i,r,s){let c=new mn(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(F0),f.toneMapping=pr,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let m=new en({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),g=new Xe(new yo,m),u=!1,v=e.background;v?v.isColor&&(m.color.copy(v),e.background=null,u=!0):(m.color.copy(F0),u=!0);for(let b=0;b<6;b++){let x=b%3;x===0?(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[b],s.y,s.z)):x===1?(c.up.set(0,0,l[b]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[b],s.z)):(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[b]));let T=this._cubeSize;Lh(r,x*T,b>2?T:0,T,T),f.setRenderTarget(r),u&&f.render(g,c),f.render(e,c)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=p,f.autoClear=d,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===ms||e.mapping===gs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=z0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=O0());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Xe(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Lh(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,td)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=U0[(r-s-1)%U0.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Xe(this._lodPlanes[r],l),d=l.uniforms,p=this._sizeLods[i]-1,y=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*_s-1),m=s/y,g=isFinite(s)?1+Math.floor(h*m):_s;g>_s&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${_s}`);let u=[],v=0;for(let S=0;S<_s;++S){let C=S/m,M=Math.exp(-C*C/2);u.push(M),S===0?v+=M:S<g&&(v+=2*M)}for(let S=0;S<u.length;S++)u[S]=u[S]/v;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=u,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=y,d.mipInt.value=b-i;let x=this._sizeLods[r],T=3*x*(r>b-Ro?r-b+Ro:0),A=4*(this._cubeSize-x);Lh(t,T,A,3*x,2*x),c.setRenderTarget(t),c.render(f,td)}};s1=new gn,V0=new Ga(1,1),o1=new ka,a1=new gc,l1=new Ba,H0=[],G0=[],W0=new Float32Array(16),Z0=new Float32Array(9),Q0=new Float32Array(4);ad=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Wv(t.type)}},ld=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hb(t.type)}},cd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},od=/(\w+)(\])?(\[|\.)?/g;Po=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);ub(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};fb=37297,db=0;Y0=new je;Rh=new F;Mb=/^[ \t]*#include +<([\w\d./]+)>/gm;wb=new Map;Tb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;kb=0,ud=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new fd(e),t.set(e,i)),i}},fd=class{constructor(e){this.id=kb++,this.code=e,this.usedTimes=0}};zb=0;Wb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;Xb={[Uc]:Bc,[Oc]:Hc,[zc]:Gc,[us]:Vc,[Bc]:Uc,[Hc]:Oc,[Gc]:zc,[Vc]:us};jb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,dd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Wa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new tn({vertexShader:jb,fragmentShader:Jb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new _i(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pd=class extends cr{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,p=null,y=null,m=typeof XRWebGLBinding<"u",g=new dd,u={},v=t.getContextAttributes(),b=null,x=null,T=[],A=[],S=new Ze,C=null,M=new mn;M.viewport=new dt;let _=new mn;_.viewport=new dt;let w=[M,_],L=new Nc,E=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let J=T[H];return J===void 0&&(J=new xo,T[H]=J),J.getTargetRaySpace()},this.getControllerGrip=function(H){let J=T[H];return J===void 0&&(J=new xo,T[H]=J),J.getGripSpace()},this.getHand=function(H){let J=T[H];return J===void 0&&(J=new xo,T[H]=J),J.getHandSpace()};function k(H){let J=A.indexOf(H.inputSource);if(J===-1)return;let oe=T[J];oe!==void 0&&(oe.update(H.inputSource,H.frame,l||o),oe.dispatchEvent({type:H.type,data:H.inputSource}))}function D(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",z);for(let H=0;H<T.length;H++){let J=A[H];J!==null&&(A[H]=null,T[H].disconnect(J))}E=null,I=null,g.reset();for(let H in u)delete u[H];e.setRenderTarget(b),p=null,d=null,f=null,r=null,x=null,te.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){s=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&m&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",D),r.addEventListener("inputsourceschange",z),v.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,ce=null,ue=null;v.depth&&(ue=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=v.stencil?Co:fo,ce=v.stencil?Eo:Ur);let we={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(we),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Kn(d.textureWidth,d.textureHeight,{format:ei,type:Si,depthTexture:new Ga(d.textureWidth,d.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let oe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,oe),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Kn(p.framebufferWidth,p.framebufferHeight,{format:ei,type:Si,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),te.setContext(r),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(H){for(let J=0;J<H.removed.length;J++){let oe=H.removed[J],ce=A.indexOf(oe);ce>=0&&(A[ce]=null,T[ce].disconnect(oe))}for(let J=0;J<H.added.length;J++){let oe=H.added[J],ce=A.indexOf(oe);if(ce===-1){for(let we=0;we<T.length;we++)if(we>=A.length){A.push(oe),ce=we;break}else if(A[we]===null){A[we]=oe,ce=we;break}if(ce===-1)break}let ue=T[ce];ue&&ue.connect(oe)}}let U=new F,X=new F;function $(H,J,oe){U.setFromMatrixPosition(J.matrixWorld),X.setFromMatrixPosition(oe.matrixWorld);let ce=U.distanceTo(X),ue=J.projectionMatrix.elements,we=oe.projectionMatrix.elements,qe=ue[14]/(ue[10]-1),O=ue[14]/(ue[10]+1),yt=(ue[9]+1)/ue[5],Oe=(ue[9]-1)/ue[5],ke=(ue[8]-1)/ue[0],Se=(we[8]+1)/we[0],ze=qe*ke,_e=qe*Se,Ye=ce/(-ke+Se),Ht=Ye*-ke;if(J.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Ht),H.translateZ(Ye),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),ue[10]===-1)H.projectionMatrix.copy(J.projectionMatrix),H.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let It=qe+Ye,N=O+Ye,R=ze-Ht,Y=_e+(ce-Ht),ie=yt*O/N*It,ae=Oe*O/N*It;H.projectionMatrix.makePerspective(R,Y,ie,ae,It,N),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function B(H,J){J===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(J.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;let J=H.near,oe=H.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(oe=g.depthFar)),L.near=_.near=M.near=J,L.far=_.far=M.far=oe,(E!==L.near||I!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),E=L.near,I=L.far),L.layers.mask=H.layers.mask|6,M.layers.mask=L.layers.mask&3,_.layers.mask=L.layers.mask&5;let ce=H.parent,ue=L.cameras;B(L,ce);for(let we=0;we<ue.length;we++)B(ue[we],ce);ue.length===2?$(L,M,_):L.projectionMatrix.copy(M.projectionMatrix),G(H,L,ce)};function G(H,J,oe){oe===null?H.matrix.copy(J.matrixWorld):(H.matrix.copy(oe.matrixWorld),H.matrix.invert(),H.matrix.multiply(J.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(J.projectionMatrix),H.projectionMatrixInverse.copy(J.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=po*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(H){c=H,d!==null&&(d.fixedFoveation=H),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=H)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(H){return u[H]};let ee=null;function q(H,J){if(h=J.getViewerPose(l||o),y=J,h!==null){let oe=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let ce=!1;oe.length!==L.cameras.length&&(L.cameras.length=0,ce=!0);for(let O=0;O<oe.length;O++){let yt=oe[O],Oe=null;if(p!==null)Oe=p.getViewport(yt);else{let Se=f.getViewSubImage(d,yt);Oe=Se.viewport,O===0&&(e.setRenderTargetTextures(x,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(x))}let ke=w[O];ke===void 0&&(ke=new mn,ke.layers.enable(O),ke.viewport=new dt,w[O]=ke),ke.matrix.fromArray(yt.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(yt.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),O===0&&(L.matrix.copy(ke.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ce===!0&&L.cameras.push(ke)}let ue=r.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&m){f=i.getBinding();let O=f.getDepthInformation(oe[0]);O&&O.isValid&&O.texture&&g.init(O,r.renderState)}if(ue&&ue.includes("camera-access")&&m){e.state.unbindTexture(),f=i.getBinding();for(let O=0;O<oe.length;O++){let yt=oe[O].camera;if(yt){let Oe=u[yt];Oe||(Oe=new Wa,u[yt]=Oe);let ke=f.getCameraImage(yt);Oe.sourceTexture=ke}}}}for(let oe=0;oe<T.length;oe++){let ce=A[oe],ue=T[oe];ce!==null&&ue!==void 0&&ue.update(ce,J,l||o)}ee&&ee(H,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),y=null}let te=new r1;te.setAnimationLoop(q),this.setAnimationLoop=function(H){ee=H},this.dispose=function(){}}},vs=new bi,Kb=new mt;Br=class{constructor(e={}){let{canvas:t=L0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let y=new Uint32Array(4),m=new Int32Array(4),g=null,u=null,v=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,T=!1;this._outputColorSpace=Vn;let A=0,S=0,C=null,M=-1,_=null,w=new dt,L=new dt,E=null,I=new se(0),k=0,D=t.width,z=t.height,U=1,X=null,$=null,B=new dt(0,0,D,z),G=new dt(0,0,D,z),ee=!1,q=new _o,te=!1,H=!1,J=new mt,oe=new F,ce=new dt,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function qe(){return C===null?U:1}let O=i;function yt(P,W){return t.getContext(P,W)}try{let P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",le,!1),O===null){let W="webgl2";if(O=yt(W,P),O===null)throw yt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Oe,ke,Se,ze,_e,Ye,Ht,It,N,R,Y,ie,ae,ne,Pe,pe,Ce,Le,fe,ve,Ve,Re,ye,et;function V(){Oe=new vv(O),Oe.init(),Re=new $b(O,Oe),ke=new fv(O,Oe,e,Re),Se=new qb(O,Oe),ke.reversedDepthBuffer&&d&&Se.buffers.depth.setReversed(!0),ze=new Mv(O),_e=new Nb,Ye=new Yb(O,Oe,Se,_e,ke,Re,ze),Ht=new pv(x),It=new xv(x),N=new Cy(O),ye=new hv(O,N),R=new bv(O,N,ze,ye),Y=new Sv(O,R,N,ze),fe=new wv(O,ke,Ye),pe=new dv(_e),ie=new Db(x,Ht,It,Oe,ke,ye,pe),ae=new e_(x,_e),ne=new Ub,Pe=new Gb(Oe),Le=new cv(x,Ht,It,Se,Y,p,c),Ce=new Qb(x,Y,ke),et=new t_(O,ze,ke,Se),ve=new uv(O,Oe,ze),Ve=new _v(O,Oe,ze),ze.programs=ie.programs,x.capabilities=ke,x.extensions=Oe,x.properties=_e,x.renderLists=ne,x.shadowMap=Ce,x.state=Se,x.info=ze}V();let de=new pd(x,O);this.xr=de,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let P=Oe.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Oe.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(P){P!==void 0&&(U=P,this.setSize(D,z,!1))},this.getSize=function(P){return P.set(D,z)},this.setSize=function(P,W,j=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=P,z=W,t.width=Math.floor(P*U),t.height=Math.floor(W*U),j===!0&&(t.style.width=P+"px",t.style.height=W+"px"),this.setViewport(0,0,P,W)},this.getDrawingBufferSize=function(P){return P.set(D*U,z*U).floor()},this.setDrawingBufferSize=function(P,W,j){D=P,z=W,U=j,t.width=Math.floor(P*j),t.height=Math.floor(W*j),this.setViewport(0,0,P,W)},this.getCurrentViewport=function(P){return P.copy(w)},this.getViewport=function(P){return P.copy(B)},this.setViewport=function(P,W,j,K){P.isVector4?B.set(P.x,P.y,P.z,P.w):B.set(P,W,j,K),Se.viewport(w.copy(B).multiplyScalar(U).round())},this.getScissor=function(P){return P.copy(G)},this.setScissor=function(P,W,j,K){P.isVector4?G.set(P.x,P.y,P.z,P.w):G.set(P,W,j,K),Se.scissor(L.copy(G).multiplyScalar(U).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(P){Se.setScissorTest(ee=P)},this.setOpaqueSort=function(P){X=P},this.setTransparentSort=function(P){$=P},this.getClearColor=function(P){return P.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(P=!0,W=!0,j=!0){let K=0;if(P){let Z=!1;if(C!==null){let he=C.texture.format;Z=he===Kc||he===Jc||he===jc}if(Z){let he=C.texture.type,xe=he===Si||he===Ur||he===To||he===Eo||he===qc||he===Yc,Ae=Le.getClearColor(),Me=Le.getClearAlpha(),Be=Ae.r,We=Ae.g,Ie=Ae.b;xe?(y[0]=Be,y[1]=We,y[2]=Ie,y[3]=Me,O.clearBufferuiv(O.COLOR,0,y)):(m[0]=Be,m[1]=We,m[2]=Ie,m[3]=Me,O.clearBufferiv(O.COLOR,0,m))}else K|=O.COLOR_BUFFER_BIT}W&&(K|=O.DEPTH_BUFFER_BIT),j&&(K|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",le,!1),Le.dispose(),ne.dispose(),Pe.dispose(),_e.dispose(),Ht.dispose(),It.dispose(),Y.dispose(),ye.dispose(),et.dispose(),ie.dispose(),de.dispose(),de.removeEventListener("sessionstart",Di),de.removeEventListener("sessionend",pp),Kr.stop()};function me(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let P=ze.autoReset,W=Ce.enabled,j=Ce.autoUpdate,K=Ce.needsUpdate,Z=Ce.type;V(),ze.autoReset=P,Ce.enabled=W,Ce.autoUpdate=j,Ce.needsUpdate=K,Ce.type=Z}function le(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function re(P){let W=P.target;W.removeEventListener("dispose",re),Ee(W)}function Ee(P){$e(P),_e.remove(P)}function $e(P){let W=_e.get(P).programs;W!==void 0&&(W.forEach(function(j){ie.releaseProgram(j)}),P.isShaderMaterial&&ie.releaseShaderCache(P))}this.renderBufferDirect=function(P,W,j,K,Z,he){W===null&&(W=ue);let xe=Z.isMesh&&Z.matrixWorld.determinant()<0,Ae=o2(P,W,j,K,Z);Se.setMaterial(K,xe);let Me=j.index,Be=1;if(K.wireframe===!0){if(Me=R.getWireframeAttribute(j),Me===void 0)return;Be=2}let We=j.drawRange,Ie=j.attributes.position,at=We.start*Be,Mt=(We.start+We.count)*Be;he!==null&&(at=Math.max(at,he.start*Be),Mt=Math.min(Mt,(he.start+he.count)*Be)),Me!==null?(at=Math.max(at,0),Mt=Math.min(Mt,Me.count)):Ie!=null&&(at=Math.max(at,0),Mt=Math.min(Mt,Ie.count));let Ft=Mt-at;if(Ft<0||Ft===1/0)return;ye.setup(Z,K,Ae,j,Me);let At,wt=ve;if(Me!==null&&(At=N.get(Me),wt=Ve,wt.setIndex(At)),Z.isMesh)K.wireframe===!0?(Se.setLineWidth(K.wireframeLinewidth*qe()),wt.setMode(O.LINES)):wt.setMode(O.TRIANGLES);else if(Z.isLine){let De=K.linewidth;De===void 0&&(De=1),Se.setLineWidth(De*qe()),Z.isLineSegments?wt.setMode(O.LINES):Z.isLineLoop?wt.setMode(O.LINE_LOOP):wt.setMode(O.LINE_STRIP)}else Z.isPoints?wt.setMode(O.POINTS):Z.isSprite&&wt.setMode(O.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)mo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),wt.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Oe.get("WEBGL_multi_draw"))wt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let De=Z._multiDrawStarts,kt=Z._multiDrawCounts,ft=Z._multiDrawCount,Un=Me?N.get(Me).bytesPerElement:1,Bs=_e.get(K).currentProgram.getUniforms();for(let Bn=0;Bn<ft;Bn++)Bs.setValue(O,"_gl_DrawID",Bn),wt.render(De[Bn]/Un,kt[Bn])}else if(Z.isInstancedMesh)wt.renderInstances(at,Ft,Z.count);else if(j.isInstancedBufferGeometry){let De=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,kt=Math.min(j.instanceCount,De);wt.renderInstances(at,Ft,kt)}else wt.render(at,Ft)};function St(P,W,j){P.transparent===!0&&P.side===bt&&P.forceSinglePass===!1?(P.side=yn,P.needsUpdate=!0,_l(P,W,j),P.side=lr,P.needsUpdate=!0,_l(P,W,j),P.side=bt):_l(P,W,j)}this.compile=function(P,W,j=null){j===null&&(j=P),u=Pe.get(j),u.init(W),b.push(u),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(W.layers)&&(u.pushLight(Z),Z.castShadow&&u.pushShadow(Z))}),P!==j&&P.traverseVisible(function(Z){Z.isLight&&Z.layers.test(W.layers)&&(u.pushLight(Z),Z.castShadow&&u.pushShadow(Z))}),u.setupLights();let K=new Set;return P.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let he=Z.material;if(he)if(Array.isArray(he))for(let xe=0;xe<he.length;xe++){let Ae=he[xe];St(Ae,j,Z),K.add(Ae)}else St(he,j,Z),K.add(he)}),u=b.pop(),K},this.compileAsync=function(P,W,j=null){let K=this.compile(P,W,j);return new Promise(Z=>{function he(){if(K.forEach(function(xe){_e.get(xe).currentProgram.isReady()&&K.delete(xe)}),K.size===0){Z(P);return}setTimeout(he,10)}Oe.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let pt=null;function ji(P){pt&&pt(P)}function Di(){Kr.stop()}function pp(){Kr.start()}let Kr=new r1;Kr.setAnimationLoop(ji),typeof self<"u"&&Kr.setContext(self),this.setAnimationLoop=function(P){pt=P,de.setAnimationLoop(P),P===null?Kr.stop():Kr.start()},de.addEventListener("sessionstart",Di),de.addEventListener("sessionend",pp),this.render=function(P,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(W),W=de.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,W,C),u=Pe.get(P,b.length),u.init(W),b.push(u),J.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),q.setFromProjectionMatrix(J,xi,W.reversedDepth),H=this.localClippingEnabled,te=pe.init(this.clippingPlanes,H),g=ne.get(P,v.length),g.init(),v.push(g),de.enabled===!0&&de.isPresenting===!0){let he=x.xr.getDepthSensingMesh();he!==null&&fu(he,W,-1/0,x.sortObjects)}fu(P,W,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(X,$),we=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,we&&Le.addToRenderList(g,P),this.info.render.frame++,te===!0&&pe.beginShadows();let j=u.state.shadowsArray;Ce.render(j,P,W),te===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=g.opaque,Z=g.transmissive;if(u.setupLights(),W.isArrayCamera){let he=W.cameras;if(Z.length>0)for(let xe=0,Ae=he.length;xe<Ae;xe++){let Me=he[xe];gp(K,Z,P,Me)}we&&Le.render(P);for(let xe=0,Ae=he.length;xe<Ae;xe++){let Me=he[xe];mp(g,P,Me,Me.viewport)}}else Z.length>0&&gp(K,Z,P,W),we&&Le.render(P),mp(g,P,W);C!==null&&S===0&&(Ye.updateMultisampleRenderTarget(C),Ye.updateRenderTargetMipmap(C)),P.isScene===!0&&P.onAfterRender(x,P,W),ye.resetDefaultState(),M=-1,_=null,b.pop(),b.length>0?(u=b[b.length-1],te===!0&&pe.setGlobalState(x.clippingPlanes,u.state.camera)):u=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function fu(P,W,j,K){if(P.visible===!1)return;if(P.layers.test(W.layers)){if(P.isGroup)j=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(W);else if(P.isLight)u.pushLight(P),P.castShadow&&u.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||q.intersectsSprite(P)){K&&ce.setFromMatrixPosition(P.matrixWorld).applyMatrix4(J);let xe=Y.update(P),Ae=P.material;Ae.visible&&g.push(P,xe,Ae,j,ce.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||q.intersectsObject(P))){let xe=Y.update(P),Ae=P.material;if(K&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ce.copy(P.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),ce.copy(xe.boundingSphere.center)),ce.applyMatrix4(P.matrixWorld).applyMatrix4(J)),Array.isArray(Ae)){let Me=xe.groups;for(let Be=0,We=Me.length;Be<We;Be++){let Ie=Me[Be],at=Ae[Ie.materialIndex];at&&at.visible&&g.push(P,xe,at,j,ce.z,Ie)}}else Ae.visible&&g.push(P,xe,Ae,j,ce.z,null)}}let he=P.children;for(let xe=0,Ae=he.length;xe<Ae;xe++)fu(he[xe],W,j,K)}function mp(P,W,j,K){let Z=P.opaque,he=P.transmissive,xe=P.transparent;u.setupLightsView(j),te===!0&&pe.setGlobalState(x.clippingPlanes,j),K&&Se.viewport(w.copy(K)),Z.length>0&&bl(Z,W,j),he.length>0&&bl(he,W,j),xe.length>0&&bl(xe,W,j),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function gp(P,W,j,K){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[K.id]===void 0&&(u.state.transmissionRenderTarget[K.id]=new Kn(1,1,{generateMipmaps:!0,type:Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float")?Ao:Si,minFilter:Oi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));let he=u.state.transmissionRenderTarget[K.id],xe=K.viewport||w;he.setSize(xe.z*x.transmissionResolutionScale,xe.w*x.transmissionResolutionScale);let Ae=x.getRenderTarget(),Me=x.getActiveCubeFace(),Be=x.getActiveMipmapLevel();x.setRenderTarget(he),x.getClearColor(I),k=x.getClearAlpha(),k<1&&x.setClearColor(16777215,.5),x.clear(),we&&Le.render(j);let We=x.toneMapping;x.toneMapping=pr;let Ie=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),u.setupLightsView(K),te===!0&&pe.setGlobalState(x.clippingPlanes,K),bl(P,j,K),Ye.updateMultisampleRenderTarget(he),Ye.updateRenderTargetMipmap(he),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let Mt=0,Ft=W.length;Mt<Ft;Mt++){let At=W[Mt],wt=At.object,De=At.geometry,kt=At.material,ft=At.group;if(kt.side===bt&&wt.layers.test(K.layers)){let Un=kt.side;kt.side=yn,kt.needsUpdate=!0,yp(wt,j,K,De,kt,ft),kt.side=Un,kt.needsUpdate=!0,at=!0}}at===!0&&(Ye.updateMultisampleRenderTarget(he),Ye.updateRenderTargetMipmap(he))}x.setRenderTarget(Ae,Me,Be),x.setClearColor(I,k),Ie!==void 0&&(K.viewport=Ie),x.toneMapping=We}function bl(P,W,j){let K=W.isScene===!0?W.overrideMaterial:null;for(let Z=0,he=P.length;Z<he;Z++){let xe=P[Z],Ae=xe.object,Me=xe.geometry,Be=xe.group,We=xe.material;We.allowOverride===!0&&K!==null&&(We=K),Ae.layers.test(j.layers)&&yp(Ae,W,j,Me,We,Be)}}function yp(P,W,j,K,Z,he){P.onBeforeRender(x,W,j,K,Z,he),P.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Z.onBeforeRender(x,W,j,K,P,he),Z.transparent===!0&&Z.side===bt&&Z.forceSinglePass===!1?(Z.side=yn,Z.needsUpdate=!0,x.renderBufferDirect(j,W,K,Z,P,he),Z.side=lr,Z.needsUpdate=!0,x.renderBufferDirect(j,W,K,Z,P,he),Z.side=bt):x.renderBufferDirect(j,W,K,Z,P,he),P.onAfterRender(x,W,j,K,Z,he)}function _l(P,W,j){W.isScene!==!0&&(W=ue);let K=_e.get(P),Z=u.state.lights,he=u.state.shadowsArray,xe=Z.state.version,Ae=ie.getParameters(P,Z.state,he,W,j),Me=ie.getProgramCacheKey(Ae),Be=K.programs;K.environment=P.isMeshStandardMaterial?W.environment:null,K.fog=W.fog,K.envMap=(P.isMeshStandardMaterial?It:Ht).get(P.envMap||K.environment),K.envMapRotation=K.environment!==null&&P.envMap===null?W.environmentRotation:P.envMapRotation,Be===void 0&&(P.addEventListener("dispose",re),Be=new Map,K.programs=Be);let We=Be.get(Me);if(We!==void 0){if(K.currentProgram===We&&K.lightsStateVersion===xe)return vp(P,Ae),We}else Ae.uniforms=ie.getUniforms(P),P.onBeforeCompile(Ae,x),We=ie.acquireProgram(Ae,Me),Be.set(Me,We),K.uniforms=Ae.uniforms;let Ie=K.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ie.clippingPlanes=pe.uniform),vp(P,Ae),K.needsLights=l2(P),K.lightsStateVersion=xe,K.needsLights&&(Ie.ambientLightColor.value=Z.state.ambient,Ie.lightProbe.value=Z.state.probe,Ie.directionalLights.value=Z.state.directional,Ie.directionalLightShadows.value=Z.state.directionalShadow,Ie.spotLights.value=Z.state.spot,Ie.spotLightShadows.value=Z.state.spotShadow,Ie.rectAreaLights.value=Z.state.rectArea,Ie.ltc_1.value=Z.state.rectAreaLTC1,Ie.ltc_2.value=Z.state.rectAreaLTC2,Ie.pointLights.value=Z.state.point,Ie.pointLightShadows.value=Z.state.pointShadow,Ie.hemisphereLights.value=Z.state.hemi,Ie.directionalShadowMap.value=Z.state.directionalShadowMap,Ie.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ie.spotShadowMap.value=Z.state.spotShadowMap,Ie.spotLightMatrix.value=Z.state.spotLightMatrix,Ie.spotLightMap.value=Z.state.spotLightMap,Ie.pointShadowMap.value=Z.state.pointShadowMap,Ie.pointShadowMatrix.value=Z.state.pointShadowMatrix),K.currentProgram=We,K.uniformsList=null,We}function xp(P){if(P.uniformsList===null){let W=P.currentProgram.getUniforms();P.uniformsList=Po.seqWithValue(W.seq,P.uniforms)}return P.uniformsList}function vp(P,W){let j=_e.get(P);j.outputColorSpace=W.outputColorSpace,j.batching=W.batching,j.batchingColor=W.batchingColor,j.instancing=W.instancing,j.instancingColor=W.instancingColor,j.instancingMorph=W.instancingMorph,j.skinning=W.skinning,j.morphTargets=W.morphTargets,j.morphNormals=W.morphNormals,j.morphColors=W.morphColors,j.morphTargetsCount=W.morphTargetsCount,j.numClippingPlanes=W.numClippingPlanes,j.numIntersection=W.numClipIntersection,j.vertexAlphas=W.vertexAlphas,j.vertexTangents=W.vertexTangents,j.toneMapping=W.toneMapping}function o2(P,W,j,K,Z){W.isScene!==!0&&(W=ue),Ye.resetTextureUnits();let he=W.fog,xe=K.isMeshStandardMaterial?W.environment:null,Ae=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:fs,Me=(K.isMeshStandardMaterial?It:Ht).get(K.envMap||xe),Be=K.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,We=!!j.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ie=!!j.morphAttributes.position,at=!!j.morphAttributes.normal,Mt=!!j.morphAttributes.color,Ft=pr;K.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ft=x.toneMapping);let At=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,wt=At!==void 0?At.length:0,De=_e.get(K),kt=u.state.lights;if(te===!0&&(H===!0||P!==_)){let un=P===_&&K.id===M;pe.setState(K,P,un)}let ft=!1;K.version===De.__version?(De.needsLights&&De.lightsStateVersion!==kt.state.version||De.outputColorSpace!==Ae||Z.isBatchedMesh&&De.batching===!1||!Z.isBatchedMesh&&De.batching===!0||Z.isBatchedMesh&&De.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&De.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&De.instancing===!1||!Z.isInstancedMesh&&De.instancing===!0||Z.isSkinnedMesh&&De.skinning===!1||!Z.isSkinnedMesh&&De.skinning===!0||Z.isInstancedMesh&&De.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&De.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&De.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&De.instancingMorph===!1&&Z.morphTexture!==null||De.envMap!==Me||K.fog===!0&&De.fog!==he||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==pe.numPlanes||De.numIntersection!==pe.numIntersection)||De.vertexAlphas!==Be||De.vertexTangents!==We||De.morphTargets!==Ie||De.morphNormals!==at||De.morphColors!==Mt||De.toneMapping!==Ft||De.morphTargetsCount!==wt)&&(ft=!0):(ft=!0,De.__version=K.version);let Un=De.currentProgram;ft===!0&&(Un=_l(K,W,Z));let Bs=!1,Bn=!1,la=!1,Dt=Un.getUniforms(),qn=De.uniforms;if(Se.useProgram(Un.program)&&(Bs=!0,Bn=!0,la=!0),K.id!==M&&(M=K.id,Bn=!0),Bs||_!==P){Se.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Dt.setValue(O,"projectionMatrix",P.projectionMatrix),Dt.setValue(O,"viewMatrix",P.matrixWorldInverse);let Cn=Dt.map.cameraPosition;Cn!==void 0&&Cn.setValue(O,oe.setFromMatrixPosition(P.matrixWorld)),ke.logarithmicDepthBuffer&&Dt.setValue(O,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Dt.setValue(O,"isOrthographic",P.isOrthographicCamera===!0),_!==P&&(_=P,Bn=!0,la=!0)}if(Z.isSkinnedMesh){Dt.setOptional(O,Z,"bindMatrix"),Dt.setOptional(O,Z,"bindMatrixInverse");let un=Z.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Dt.setValue(O,"boneTexture",un.boneTexture,Ye))}Z.isBatchedMesh&&(Dt.setOptional(O,Z,"batchingTexture"),Dt.setValue(O,"batchingTexture",Z._matricesTexture,Ye),Dt.setOptional(O,Z,"batchingIdTexture"),Dt.setValue(O,"batchingIdTexture",Z._indirectTexture,Ye),Dt.setOptional(O,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Dt.setValue(O,"batchingColorTexture",Z._colorsTexture,Ye));let Yn=j.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&fe.update(Z,j,Un),(Bn||De.receiveShadow!==Z.receiveShadow)&&(De.receiveShadow=Z.receiveShadow,Dt.setValue(O,"receiveShadow",Z.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(qn.envMap.value=Me,qn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&W.environment!==null&&(qn.envMapIntensity.value=W.environmentIntensity),Bn&&(Dt.setValue(O,"toneMappingExposure",x.toneMappingExposure),De.needsLights&&a2(qn,la),he&&K.fog===!0&&ae.refreshFogUniforms(qn,he),ae.refreshMaterialUniforms(qn,K,U,z,u.state.transmissionRenderTarget[P.id]),Po.upload(O,xp(De),qn,Ye)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Po.upload(O,xp(De),qn,Ye),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Dt.setValue(O,"center",Z.center),Dt.setValue(O,"modelViewMatrix",Z.modelViewMatrix),Dt.setValue(O,"normalMatrix",Z.normalMatrix),Dt.setValue(O,"modelMatrix",Z.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let un=K.uniformsGroups;for(let Cn=0,du=un.length;Cn<du;Cn++){let es=un[Cn];et.update(es,Un),et.bind(es,Un)}}return Un}function a2(P,W){P.ambientLightColor.needsUpdate=W,P.lightProbe.needsUpdate=W,P.directionalLights.needsUpdate=W,P.directionalLightShadows.needsUpdate=W,P.pointLights.needsUpdate=W,P.pointLightShadows.needsUpdate=W,P.spotLights.needsUpdate=W,P.spotLightShadows.needsUpdate=W,P.rectAreaLights.needsUpdate=W,P.hemisphereLights.needsUpdate=W}function l2(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(P,W,j){let K=_e.get(P);K.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),_e.get(P.texture).__webglTexture=W,_e.get(P.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:j,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,W){let j=_e.get(P);j.__webglFramebuffer=W,j.__useDefaultFramebuffer=W===void 0};let c2=O.createFramebuffer();this.setRenderTarget=function(P,W=0,j=0){C=P,A=W,S=j;let K=!0,Z=null,he=!1,xe=!1;if(P){let Me=_e.get(P);if(Me.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(O.FRAMEBUFFER,null),K=!1;else if(Me.__webglFramebuffer===void 0)Ye.setupRenderTarget(P);else if(Me.__hasExternalTextures)Ye.rebindTextures(P,_e.get(P.texture).__webglTexture,_e.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Ie=P.depthTexture;if(Me.__boundDepthTexture!==Ie){if(Ie!==null&&_e.has(Ie)&&(P.width!==Ie.image.width||P.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(P)}}let Be=P.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(xe=!0);let We=_e.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(We[W])?Z=We[W][j]:Z=We[W],he=!0):P.samples>0&&Ye.useMultisampledRTT(P)===!1?Z=_e.get(P).__webglMultisampledFramebuffer:Array.isArray(We)?Z=We[j]:Z=We,w.copy(P.viewport),L.copy(P.scissor),E=P.scissorTest}else w.copy(B).multiplyScalar(U).floor(),L.copy(G).multiplyScalar(U).floor(),E=ee;if(j!==0&&(Z=c2),Se.bindFramebuffer(O.FRAMEBUFFER,Z)&&K&&Se.drawBuffers(P,Z),Se.viewport(w),Se.scissor(L),Se.setScissorTest(E),he){let Me=_e.get(P.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+W,Me.__webglTexture,j)}else if(xe){let Me=W;for(let Be=0;Be<P.textures.length;Be++){let We=_e.get(P.textures[Be]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Be,We.__webglTexture,j,Me)}}else if(P!==null&&j!==0){let Me=_e.get(P.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Me.__webglTexture,j)}M=-1},this.readRenderTargetPixels=function(P,W,j,K,Z,he,xe,Ae=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=_e.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&xe!==void 0&&(Me=Me[xe]),Me){Se.bindFramebuffer(O.FRAMEBUFFER,Me);try{let Be=P.textures[Ae],We=Be.format,Ie=Be.type;if(!ke.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ke.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=P.width-K&&j>=0&&j<=P.height-Z&&(P.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ae),O.readPixels(W,j,K,Z,Re.convert(We),Re.convert(Ie),he))}finally{let Be=C!==null?_e.get(C).__webglFramebuffer:null;Se.bindFramebuffer(O.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(P,W,j,K,Z,he,xe,Ae=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=_e.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&xe!==void 0&&(Me=Me[xe]),Me)if(W>=0&&W<=P.width-K&&j>=0&&j<=P.height-Z){Se.bindFramebuffer(O.FRAMEBUFFER,Me);let Be=P.textures[Ae],We=Be.format,Ie=Be.type;if(!ke.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ke.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,at),O.bufferData(O.PIXEL_PACK_BUFFER,he.byteLength,O.STREAM_READ),P.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ae),O.readPixels(W,j,K,Z,Re.convert(We),Re.convert(Ie),0);let Mt=C!==null?_e.get(C).__webglFramebuffer:null;Se.bindFramebuffer(O.FRAMEBUFFER,Mt);let Ft=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await R0(O,Ft,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,at),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,he),O.deleteBuffer(at),O.deleteSync(Ft),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,W=null,j=0){let K=Math.pow(2,-j),Z=Math.floor(P.image.width*K),he=Math.floor(P.image.height*K),xe=W!==null?W.x:0,Ae=W!==null?W.y:0;Ye.setTexture2D(P,0),O.copyTexSubImage2D(O.TEXTURE_2D,j,0,0,xe,Ae,Z,he),Se.unbindTexture()};let h2=O.createFramebuffer(),u2=O.createFramebuffer();this.copyTextureToTexture=function(P,W,j=null,K=null,Z=0,he=null){he===null&&(Z!==0?(mo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=Z,Z=0):he=0);let xe,Ae,Me,Be,We,Ie,at,Mt,Ft,At=P.isCompressedTexture?P.mipmaps[he]:P.image;if(j!==null)xe=j.max.x-j.min.x,Ae=j.max.y-j.min.y,Me=j.isBox3?j.max.z-j.min.z:1,Be=j.min.x,We=j.min.y,Ie=j.isBox3?j.min.z:0;else{let Yn=Math.pow(2,-Z);xe=Math.floor(At.width*Yn),Ae=Math.floor(At.height*Yn),P.isDataArrayTexture?Me=At.depth:P.isData3DTexture?Me=Math.floor(At.depth*Yn):Me=1,Be=0,We=0,Ie=0}K!==null?(at=K.x,Mt=K.y,Ft=K.z):(at=0,Mt=0,Ft=0);let wt=Re.convert(W.format),De=Re.convert(W.type),kt;W.isData3DTexture?(Ye.setTexture3D(W,0),kt=O.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Ye.setTexture2DArray(W,0),kt=O.TEXTURE_2D_ARRAY):(Ye.setTexture2D(W,0),kt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,W.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,W.unpackAlignment);let ft=O.getParameter(O.UNPACK_ROW_LENGTH),Un=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Bs=O.getParameter(O.UNPACK_SKIP_PIXELS),Bn=O.getParameter(O.UNPACK_SKIP_ROWS),la=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,At.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,At.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Be),O.pixelStorei(O.UNPACK_SKIP_ROWS,We),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ie);let Dt=P.isDataArrayTexture||P.isData3DTexture,qn=W.isDataArrayTexture||W.isData3DTexture;if(P.isDepthTexture){let Yn=_e.get(P),un=_e.get(W),Cn=_e.get(Yn.__renderTarget),du=_e.get(un.__renderTarget);Se.bindFramebuffer(O.READ_FRAMEBUFFER,Cn.__webglFramebuffer),Se.bindFramebuffer(O.DRAW_FRAMEBUFFER,du.__webglFramebuffer);for(let es=0;es<Me;es++)Dt&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,_e.get(P).__webglTexture,Z,Ie+es),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,_e.get(W).__webglTexture,he,Ft+es)),O.blitFramebuffer(Be,We,xe,Ae,at,Mt,xe,Ae,O.DEPTH_BUFFER_BIT,O.NEAREST);Se.bindFramebuffer(O.READ_FRAMEBUFFER,null),Se.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Z!==0||P.isRenderTargetTexture||_e.has(P)){let Yn=_e.get(P),un=_e.get(W);Se.bindFramebuffer(O.READ_FRAMEBUFFER,h2),Se.bindFramebuffer(O.DRAW_FRAMEBUFFER,u2);for(let Cn=0;Cn<Me;Cn++)Dt?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Yn.__webglTexture,Z,Ie+Cn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Yn.__webglTexture,Z),qn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,un.__webglTexture,he,Ft+Cn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,un.__webglTexture,he),Z!==0?O.blitFramebuffer(Be,We,xe,Ae,at,Mt,xe,Ae,O.COLOR_BUFFER_BIT,O.NEAREST):qn?O.copyTexSubImage3D(kt,he,at,Mt,Ft+Cn,Be,We,xe,Ae):O.copyTexSubImage2D(kt,he,at,Mt,Be,We,xe,Ae);Se.bindFramebuffer(O.READ_FRAMEBUFFER,null),Se.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else qn?P.isDataTexture||P.isData3DTexture?O.texSubImage3D(kt,he,at,Mt,Ft,xe,Ae,Me,wt,De,At.data):W.isCompressedArrayTexture?O.compressedTexSubImage3D(kt,he,at,Mt,Ft,xe,Ae,Me,wt,At.data):O.texSubImage3D(kt,he,at,Mt,Ft,xe,Ae,Me,wt,De,At):P.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,he,at,Mt,xe,Ae,wt,De,At.data):P.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,he,at,Mt,At.width,At.height,wt,At.data):O.texSubImage2D(O.TEXTURE_2D,he,at,Mt,xe,Ae,wt,De,At);O.pixelStorei(O.UNPACK_ROW_LENGTH,ft),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Un),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Bs),O.pixelStorei(O.UNPACK_SKIP_ROWS,Bn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,la),he===0&&W.generateMipmaps&&O.generateMipmap(kt),Se.unbindTexture()},this.initRenderTarget=function(P){_e.get(P).__webglFramebuffer===void 0&&Ye.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Ye.setTextureCube(P,0):P.isData3DTexture?Ye.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Ye.setTexture2DArray(P,0):Ye.setTexture2D(P,0),Se.unbindTexture()},this.resetState=function(){A=0,S=0,C=null,Se.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}}});function rl(n,e){let t=ws(n.length-2,Math.floor(e)),i=e-t,r=n[_n(0,t-1)],s=n[t],o=n[t+1],a=n[ws(n.length-1,t+2)];return s.map((c,l)=>{let h=(o[l]-r[l])*.42,f=(a[l]-c)*.42,d=o[l]-c;return c+i*(h+i*(3*d-2*h-f+i*(h+f-2*d)))})}function vd(){let n=[],e=[],t=[],i=(o,a,c,l)=>{n.push(o,a,c),e.push(l.r,l.g,l.b)};function r(o,a,c,l=!1){let h=n.length/3;a.forEach((d,p)=>{let y=h+p*o;for(let m=0;m<o;m++){if(c(d,m*Do/o,i),!p)continue;let g=y+m,u=y+(m+1)%o;l?t.push(g-o,g,u,u,u-o,g-o):t.push(g-o,u-o,u,u,g,g-o)}});let f=n.length/3-o;for(let d=1;d<o-1;d++)l?t.push(h,h+d,h+d+1,f,f+d+1,f+d):t.push(h,h+d+1,h+d,f,f+d,f+d+1)}function s(o,a,c,l){let h=new gt;h.setAttribute("position",new Qe(n,3)),h.setAttribute("color",new Qe(e,3)),h.setIndex(t),h.translate(-c[0],-c[1],-c[2]),h.computeVertexNormals();let f=new Xe(h,l);return f.name=o,f.position.set(...c),a.add(f),f}return{sweep:r,mesh:s}}function Dh(n,e){return Array.from({length:(n.length-1)*e+1},(t,i)=>i/e)}function o_(n,e,t){let i=[[-1.72,1.74,-1.72,1.7,.024,1.2],[-1.53,2.16,-1.55,1.27,.49,1.2],[-1.17,2.45,-1.25,1.1,.73,1.23],[-.74,2.61,-.81,1.03,.88,1.26],[-.27,2.58,-.36,1.07,.85,1.23],[.16,2.5,.29,1.02,.8,1.22],[.54,2.48,.87,.95,.84,1.21],[.87,2.5,1.48,1.01,.93,1.16],[1.05,2.62,2.05,1.26,.91,1.04],[1.09,2.79,2.45,1.71,.8,.95],[1.08,3.01,2.48,2.3,.68,.89],[1.04,3.32,2.2,2.84,.565,.84],[1.09,3.63,2.13,3.29,.505,.84],[1.24,3.86,2.19,3.67,.47,.84],[1.43,4.02,2.1,3.93,.35,.81],[1.79,4.12,1.84,4.12,.025,.79]],r=e?24:40,s=e?5:8,o=Dh(i,e?2:3),a=[5.2,6.62,7.96,9.13,10.18,11.11,12.01,12.84];for(let l of a)o.push(l-.038,l,l+.075);o.sort((l,h)=>l-h);let c=vd();return c.sweep(r,o,(l,h,f)=>{let d=Math.round(h/Do*r),p=ws(d,r-d),y=rl(i,l)[5],m=p<=s,g=(d>r/2?-1:1)*(m?p*y/s:y+.018+(Ms-y-.018)*(p-s-1)/(r/2-s-1)),u=gr(g),v=bn(g),b=vn((l-3)/4)*vn((14-l)/2)*_n(0,u),[x,T,A,S,C]=rl(i,l-.33*b),M=1,_=il.clone().lerp(xd,.18+.2*_n(0,1-u)*.3);if(m){let L=a.reduce((I,k)=>ws(I,ko(l-k)),1),E=vn(1-L/.106)*(.22+.09*ko(v));M-=E*.046,_.copy(r_).lerp(u1,E+.1*v*v)}else _.lerp(yd,.17+.23*_n(0,u)),_.multiplyScalar(1-.14*h1(-((l-5)**2)/9)*ko(v));let w=.5+.5*u*M;f(x+(A-x)*w,T+(S-T)*w,C*v*M,_)},!0),c.mesh("Breast and neck",n,[0,1.94,0],t)}function c1(n,e,t,i,r){let s=t>0,o=e?1.703:-.415,a=e?2.048:1.89,c=(e?.754:.675)*t,l=e?s?1.264:1.613:s?-1.12:-.79,h=e?1.1:.936,f=(e?.969:.874)*t,d=e?s?1.494:1.91:s?-1.245:-.78,p=.327,y=(e?1.014:.963)*t,m=e?1:.92,g=(e?"Front":"Hind")+(s?" R ":" L "),u=i?1:2;function v(D,z){let U=vd();return U.sweep(i?12:18,Dh(D,u),(X,$,B)=>{let[G,ee,q,te,H,J=0]=rl(D,X),oe=gr($),ce=bn($),ue=X/(D.length-1),we=il.clone().lerp(yd,.08+.12*gr((ue-.37)*Ms)),qe=z==="arm"?.08+.12*_n(0,-ce*t)+.35*vn((ue-.62)/.38):.08+.3*vn(1-ue*4)+.07*vn((ue-.74)*4);we.lerp(xd,qe),B(G+oe*_n(.003,te),ee+J*oe,q+ce*_n(.003,H),we)}),U}let b=v(e?[[o-.075,a+.432,c,.014,.014,0],[o-.051,a+.382,c,.21,.19,0],[o-.024,a+.29,c,.389,.349,0],[o-.008,a+.11,c,.485,.44,.024],[o,a-.11,c+t*.034,.527,.466,.044],[o+(l-o)*.247,a-.341,c+t*.081,.495,.42,.068],[o+(l-o)*.743,h+.316,f-t*.062,.397,.37,.071],[l+.016,h+.095,f,.404,.381,.038],[l,h-.061,f,.346,.353,0],[l,h-.22,f,.228,.244,0],[l,h-.299,f,.015,.015,0]]:[[o,a+.507,c,.013,.016,0],[o,a+.448,c,.29,.263,.035],[o,a+.295,c,.525,.407,.094],[o,a+.061,c,.64,.494,.15],[o-.069,a-.226,c+t*.083,.648,.528,.175],[o+(l-o)*.389,a-.52,c+t*.144,.619,.508,.158],[o+(l-o)*.594,h+.213,f+t*.048,.516,.452,.156],[l+.181,h+.042,f+t*.027,.408,.388,.104],[l+.108,h-.128,f+t*.011,.283,.284,.053],[l,h-.216,f,.013,.014,0]],"arm").mesh(g+"upper",n,[o,a,c],r),x=d-(e?.115:.089),T=v([[l,h+.32,f,.015,.013,0],[l,h+.264,f,.2*m,.2*m,0],[l,h+.156,f,.343*m,.333*m,0],[l,h-.005,f,.391*m,.391*m,0],[l+(x-l)*.265,h-.148,f+(y-f)*.32,.411*m,.407*m,0],[l+(x-l)*.706,p+.263,f+(y-f)*.712,.407*m,.395*m,0],[x,p+.091,y,.394*m,.409*m,0],[x,p-.044,y,.371*m,.372*m,0],[x,p-.162,y,.305*m,.322*m,0],[x,p-.216,y,.012,.012,0]],"shin").mesh(g+"shank",b,[l,h,f],r);T.position.sub(b.position);let A=vd(),S=[[-.052,.603,.015,.017],[-.049,.573,.241,.294],[-.011,.508,.418,.432],[.019,.407,.501,.508],[.051,.274,.558,.596],[.074,.151,.584,.631],[.074,.061,.556,.612],[.066,.013,.506,.553],[.064,.007,.13,.133]];A.sweep(i?24:44,Dh(S,u),(D,z,U)=>{let[X,$,B,G]=rl(S,D),ee=bn(z),q=gr(z),te=h1(-(((ko(ee)-.351)/.111)**2))*vn(q*2)*vn((D-1)*.71)*vn((7.9-D)/2.4),H=il.clone().lerp(xd,.11+te*.84+.39*vn((D-5)/2));H.lerp(yd,.09*(1-te)),U(d+(X+B*q-.129*te)*m,$*m*(1-.235*te),y+G*ee*m,H)});let C=[[.004,.323,.01,.012],[.01,.294,.089,.086],[.022,.236,.148,.122],[.056,.163,.173,.139],[.112,.091,.165,.121],[.181,.034,.126,.076],[.237,.008,.076,.039],[.251,.005,.009,.007]];for(let D of[-1,0,1])A.sweep(i?8:12,Dh(C,u),(z,U,X)=>{let[$,B,G,ee]=rl(C,z),q=D?1.075:1.211,te=($+G*gr(U))*q,H=s_.clone().lerp(u1,.06+.38*vn(-gr(U))+.17*vn((z-4)/2));X(d+m*((D?.348:.484)+te),B*m*q-52e-5,y+m*(D*(.377+.206*te)+ee*bn(U)*q),H)});let M=A.mesh(g+"paw",T,[d,p,y],r);M.position.sub(new F(l,h,f)),M.rotation.order="ZYX",M.rotation.y=-(e?.311:.384)*t;let _=new F(0,1,0);for(let D of[b,T,M]){let{normal:z,position:U,color:X}=D.geometry.attributes,$=new F,B=new F,G=new F,ee=new se,q=D===b?[o,a,c]:D===T?[l,h,f]:[d,p,y];for(let te=0;te<U.count;te++){$.fromBufferAttribute(U,te),D===M&&$.applyAxisAngle(_,M.rotation.y);let H=$.x+q[0],J=$.y+q[1],oe=$.z+q[2];B.fromBufferAttribute(z,te),ee.fromBufferAttribute(X,te);let ce=vn(1-_n(0,ko(J-h)-.11)/.28),ue=vn(1-_n(0,ko(J-p-.054)-.068)/.195);if(ce>0&&(G.set(H-l,e?-.061:-(H-l)*.32,oe-f).normalize(),B.lerp(G,ce*.983).normalize(),ee.lerp(il,ce*.93)),ue>0&&X.getY(te)<.4){let we=ue*vn((.496-(H-d))/.29);G.set(H-x,.065+_n(0,H-x-.14)*.55,oe-y).normalize(),D===M&&G.applyAxisAngle(_,-M.rotation.y),B.lerp(G,we*.99).normalize(),ee.lerp(il,we*.934)}z.setXYZ(te,B.x,B.y,B.z),X.setXYZ(te,ee.r,ee.g,ee.b)}}let w=gd(l-o,h-a),L=gd(d-l,p-h),E=kh(h-a,l-o),I=kh(p-h,d-l);function k(D,z,U){let X=(U+(s?0:.5)+(e?0:.5))*Do,$=bn(X),B=0,G=0,ee=0,q=0;D==="walk"?(B=-.307*gr(X),G=.241*_n(0,$)**1.6,ee=-.23*_n(0,$)**2*gr(X),q=.027*bn(X*2)):D==="flight"?(B=e?-.34:-.46,G=(e?.55:.49)+.068*bn(X),ee=-.53+.092*$):D==="strike"?(q=-.109*bn(Ms*U)**2,e&&s&&(G=.23*bn(Ms*U)**4,B=.204*bn(Ms*U)**4)):q=(e?.021:.009)*bn(z*Do/3);let te=d+B-o,H=w+L-.006;b.position.y=ws(a+q,p+G+Math.sqrt(_n(.01,H*H-te*te)));let J=p+G-b.position.y,oe=gd(te,J),ce=kh(J,te)-n_(_n(-1,ws(1,(w**2+oe**2-L**2)/(2*w*oe)))),ue=kh(J-w*bn(ce),te-w*gr(ce));b.rotation.z=ce-E,T.rotation.z=ue-I-b.rotation.z,M.rotation.z=ee-(ue-I)}return k}function f1(n,e){let t=new nn({vertexColors:!0,roughness:.61,side:bt}),i=o_(n,e,t),r=[-1,1].flatMap(o=>[c1(n,!0,o,e,t),c1(n,!1,o,e,t)]),s=new Lt;return s.name="Neck joint",s.position.set(1.69,3.55-1.94,0),i.add(s),{anchor:s,pose(o,a,c){let l=bn(a*Do/3),h=o==="strike"?bn(Ms*c)**2:0,f=o==="idle"?l:0;i.scale.set(1+.003*f,1+.01*f-.013*h,1+.016*f),i.position.y=1.94-.057*h+(o==="walk"?.027*bn(c*Do*2):0);for(let d of r)d(o,a,c)}}}var bn,gr,Ms,ws,_n,ko,h1,gd,kh,n_,Do,i_,vn,il,yd,xd,r_,u1,s_,d1=Fe(()=>{xn();({sin:bn,cos:gr,PI:Ms,min:ws,max:_n,abs:ko,exp:h1,hypot:gd,atan2:kh,acos:n_}=Math),Do=Ms*2,i_=n=>_n(0,ws(1,n)),vn=n=>(n=i_(n),n*n*(3-2*n)),il=new se(14434352),yd=new se(15882547),xd=new se(11413296),r_=new se(16764551),u1=new se(14583614),s_=new se(16770220)});function l_(n){let e=[],t=[],i=[],r=(m,g)=>{let u=e.length/3;return e.push(m.x-Fo[0],m.y-Fo[1],m.z-Fo[2]),t.push(g.r,g.g,g.b),u};function s(m,g,u,v){i.push(m,g,u,m,u,v)}function o(m,g,u,v=!1){let b=new F(0,0,1),x=0;for(let T=0;T<m.length;T++){let A=(m[T+1]||m[T]).clone().sub(m[T-1]||m[T]).normalize(),S=new F().crossVectors(b,A).normalize();b.crossVectors(A,S).normalize();let C=g[T],M=e.length/3;for(let _=0;_<u;_++){let w=2*No*_/u,L=S.clone().multiplyScalar(wd(w)).addScaledVector(b,Hi(w)),E=m[T].clone().addScaledVector(L,C),I=Math.max(0,L.y*.78+L.z*.62),k=Vi.red.clone().lerp(Vi.rim,v?.04:Math.max(0,.33-L.y*.46));if(k.lerp(Vi.sun,Ai(I,2)*.49),v&&k.lerp(Vi.accent,.58*Ai(T/(m.length-1),1.25)),r(E,k),T){let D=(_+1)%u;s(x+_,x+D,M+D,M+_)}}if(!T||T===m.length-1){let _=r(m[T],Vi.red);for(let w=0;w<u;w++){let L=M+w,E=M+(w+1)%u;T?i.push(_,L,E):i.push(_,E,L)}}x=M}}function a(m,g,u,v,b){let x=n?11:20,T=b===2?n?4:7:n?9:15,A=[];for(let M of[1,-1]){let _=[];for(let w=0;w<=x;w++){let L=[],E=.052+.948*(w/x),I=m(E),k=g(E);for(let D=0;D<=T;D++){let z=D/T,U=4*z*(1-z),X=u*U*E*E*E,$=I.clone().lerp(k,z);$.y+=X,$.z+=v*U*E*(1.36-E)+M*(.006+.016*U*Hi(No*E));let B=b===0?1:b===1?.93:.56,G=(1-Ai(1-z,6)*.78)*(1-Ai(z,7)*.56),ee=B*G,q=Vi.rim.clone().lerp(Vi.rose,.23+.76*ee);if(q.lerp(Vi.glow,Math.min(1,ee*Ai(E,1.12)*1.4)),q.lerp(Vi.haze,Math.min(1,B*Ai(E,4))*.92),q.lerp(Vi.gold,B*Ai(E,19)*.9),q.multiplyScalar(1+.82*B*Ai(E,1.42)+.3*U*E),M<0&&q.multiplyScalar(.91),L.push(r($,q)),w&&D){let te=_[w-1];M===1?s(te[D-1],L[D-1],L[D],te[D]):s(te[D-1],te[D],L[D],L[D-1])}}_.push(L)}A.push(_)}let[S,C]=A;for(let M=0;M<T;M++)s(S[x][M+1],S[x][M],C[x][M],C[x][M+1]),s(S[0][M],S[0][M+1],C[0][M+1],C[0][M]);for(let M=0;M<x;M++)s(S[M+1][0],S[M][0],C[M][0],C[M+1][0]),s(S[M][T],S[M+1][T],C[M+1][T],C[M][T])}a(bd,_d,.403,.26,0),a(_d,p1,.297,.228,1),a(p1,Md,.052,.144,2);let c=n?12:21,l=[],h=[];for(let m=c;m>=1;m--){let g=m/c,u=.88*g+.12;l.push(Md(u)),h.push(.139+.066*u*u)}let f=new Mo(Md(.12),ti([.699,3.674,1.016]),ti([.645,3.597,1.033]),bd(.118)),d=n?8:14;for(let m=0;m<=d;m++)l.push(f.getPoint(m/d)),h.push(.139-.009*m/d+.004*Hi(No*m/d));for(let m=1;m<=c;m++){let g=.118+.882*m/c;l.push(bd(g)),h.push(.008+.137*Ai(1-g,.77))}o(l,h,n?9:16);let p=Array.from({length:c+1},(m,g)=>g/c);o(p.map(_d),p.map(m=>.01+.05*Ai(1-m,.8)),n?6:10,!0);let y=new gt;return y.setAttribute("position",new Qe(e,3)),y.setAttribute("color",new Qe(t,3)),y.setIndex(i),y.computeVertexNormals(),y}function m1(n,e=!1){let t=l_(e),i=new nn({vertexColors:!0,side:bt,roughness:.57}),r=[1,-1].map(o=>{let a=o>0?t:t.clone().scale(1,1,-1);if(o<0){let l=a.index.array;for(let h=0;h<l.length;h+=3){let f=l[h];l[h]=l[h+1],l[h+1]=f}}let c=new Xe(a,i);return c.name=o>0?"Right wing":"Left wing",c.position.set(Fo[0],Fo[1],o*Fo[2]),n.add(c),c});function s(o,a,c){let l=2*No*c,h=0,f=0,d=0;if(o==="flight")h=.82+.09*wd(l),f=.155+.655*Hi(l-.3),d=-.17+.1*wd(l+.38);else if(o==="strike"){let p=Ai(Hi(No*c),2);h=.54*p,f=p*(.18+.34*Hi(l-2.4)),d=-.11*p}else if(o==="walk")h=.042+.026*Hi(2*l),f=.066*Hi(2*l-.3),d=.035*Hi(2*l);else{let p=Hi(a*2*No/3);h=.028*p,f=.041*p,d=-.022*p}r.forEach((p,y)=>{let m=y?-1:1;p.rotation.set(m*f,m*h,d,"XYZ")})}return{pose:s}}var No,Hi,wd,Ai,ti,Sd,Fo,Nh,bd,_d,p1,a_,Md,Vi,g1=Fe(()=>{xn();({PI:No,sin:Hi,cos:wd,pow:Ai}=Math),ti=n=>new F(...n),Sd=(n,e,t,i)=>{let r=new Mo(ti(n),ti(e),ti(t),ti(i));return s=>r.getPoint(s)},Fo=[1.08,2.24,.68],Nh=[.65,3.58,1.02],bd=Sd(Nh,[-.13,3.62,1.19],[-1.55,2.9,1.44],[-1.71,1.925,1.32]),_d=Sd(Nh,[.13,3.2,1.26],[-.38,2.39,1.39],[-.47,1.76,1.27]),p1=Sd(Nh,[.46,3.14,1.02],[.34,2.4,1.04],[.69,2,.92]),a_=new Xt([ti(Nh),ti([.527,3.25,1.025]),ti([.535,2.89,1]),ti([.622,2.73,.96]),ti([1.075,2.45,.795]),ti([1.236,2.085,.476])],!1,"catmullrom",.4),Md=n=>a_.getPoint(n),Vi={red:new se("#bd2e33"),sun:new se("#f45d36"),rim:new se("#851e2e"),rose:new se("#db482b"),accent:new se("#f57436"),glow:new se("#ffb23e"),haze:new se("#ffcc66"),gold:new se("#ffdf86")}});function Td(n,e){let t=zr(n.length-2,Math.floor(e)),i=e-t;return n[t].map((r,s)=>{let o=n[Gi(0,t-1)][s],a=n[t+1][s],c=n[zr(n.length-1,t+2)][s];return r+i*.5*(a-o+i*(2*o-5*r+4*a-c+i*(3*(r-a)+c-o)))})}function Ad(n,e,t,i,r){let s=new gt,o=[],a=[],c=[];for(let h=0;h<=e;h++)for(let f=0;f<t;f++){let[d,p]=r(h/e,f);if(o.push(d.x,d.y,d.z),a.push(p.r,p.g,p.b),h){let y=(h-1)*t+f,m=(h-1)*t+(f+1)%t;c.push(y,m,y+t,m,m+t,y+t)}}for(let h of[0,e*t]){let f=o.length/3,d=new F,p=new F;for(let y=0;y<t;y++){d.add(new F().fromArray(o,(h+y)*3)),p.add(new F().fromArray(a,(h+y)*3));let m=h+y,g=h+(y+1)%t;h?c.push(f,m,g):c.push(f,g,m)}o.push(...d.divideScalar(t).toArray()),a.push(...p.divideScalar(t).toArray())}s.setAttribute("position",new Qe(o,3)),s.setAttribute("color",new Qe(a,3)),s.setIndex(c),s.computeVertexNormals();let l=new Xe(s,i);return l.name=n,l}function x1(n,e=!1){let t=new nn({vertexColors:!0,roughness:.63,side:bt}),i=new en({vertexColors:!0,side:bt,toneMapped:!1}),r=new Bt;r.name="Tail swivel",r.position.set(-1.21,1.68,0),n.add(r);let s=e?16:26,o=e?5:8,a=new Xt(Ed.map(x=>new F(x[0],x[1],x[2])),!1,"catmullrom",.5),c=Ad("Tapered tail",e?24:44,s,t,(x,T)=>{let A=a.getTangent(x),S=a.getPoint(x).sub(r.position),C=new F(-A.y*Ei((x-.228)/.133),A.x,0).normalize(),M=A.clone().cross(C).normalize(),[,,,_,w,L]=Td(Ed,x*(Ed.length-1)),E=Gi(.04,L),I=e?.063:.029,k=T<=o,D=k?-E+2*E*T/o:E+I+(2*Or-2*(E+I))*(T-o-1)/(s-o-2);S.addScaledVector(C,sl(D)*_).addScaledVector(M,In(D)*w);let z=k?ni(16764551).lerp(ni(15898450),Ei(x*.9)):ni(14434352).lerp(ni(11543345),Ei((x-.38)*2.8));return k||(z.lerp(ni(16535594),Ei((x-.775)*5)),z.multiplyScalar(1-.16*Gi(0,-sl(D))*Ei(1-x*2))),k&&x>.72&&z.lerp(ni(12396072),Ei((x-.72)*8)),[S,z]});r.add(c);let l=new Bt;l.name="Wick",l.position.set(-2.488,2.806,.272).sub(r.position),r.add(l);let h=new Bt;h.name="Living ember",l.add(h);let f=new Lt;f.name="Ember centre",f.position.y=.897,h.add(f);let d=e?15:26,p=e?[0,3,4,6,7,8,9,10,11,12,15]:[0,5,6,9,10,13,16,17,20,21,26],y=[16744996,16734992,16753438,16765507,16774787,16777130,16772708,16763191,16758309,16747284,16735254].map(ni),m=Ad("Flame",e?25:45,d*2,i,(x,T)=>{let[A,S,C,M,_,w,L,E,I]=Td(y1,x*(y1.length-1)),k=Gi(.3,C-S),D=ue=>c_(1-2*Ei((ue-S)/k)),z=T<=d?1:-1,U=T<=d?T:2*d-T,X=Gi(.18,zr(Or-.7,D(M))),$=zr(Or-.18,Gi(X+.48,D(_))),B=zr($-.21,Gi(X+.104,D(w))),G=Gi(B+.11,zr($-.1,D(L))),ee=[0,X-.045,X,B-.04,B,(B+G)/2,G,G+.04,$,$+.04,Or],q=p.findIndex((ue,we)=>we>0&&ue>=U),te=(U-p[q-1])/(p[q]-p[q-1]),H=ee[q-1]+te*(ee[q]-ee[q-1]),J=y[q-1].clone().lerp(y[q],te),oe=Ei(1-zr(H,Or-H)/.44)**2;return J.lerp(ni(16761143),oe*Ei((161-A)/50)*.66),J.lerp(ni(16271380),Ei((A-114)/50)),J.lerp(ni(16756780),.41*Ei((A-133)/30)*oe),[new F((S+k*(1-sl(H))*.5)/100,A/100,(I+z*In(H)*Gi(.2,E))/100),J]});h.add(m);function g(x,T,A,S){let C=new Bt;C.position.set(A,S,0),h.add(C);let M=e?9:14,_=new Xt(T.map(L=>new F(L[0],L[1],L[2])),!1,"catmullrom",.5),w=Ad(x,e?10:16,M,i,(L,E)=>{let I=_.getTangent(L),k=_.getPoint(L).multiplyScalar(.01).sub(C.position),D=new F(-I.y,I.x,0).normalize(),z=I.clone().cross(D).normalize(),U=2*Or*E/M,X=Td(T,L*(T.length-1))[3]/100;k.addScaledVector(D,sl(U)*X).addScaledVector(z,In(U)*X*.84);let $=ni(16738580).lerp(ni(16748819),.5-.45*sl(U));return[k,$]});return C.add(w),C}let u=g("Split flame",[[-11,84,-7,20],[-10,105,-8,17],[-19,116,-9,10],[-33,119,-10,6],[-42,114,-10,3],[-45,106,-10,.2]],-.05,.88),v=g("Ember curl",[[17,32,2,16],[37,28,4,13],[48,35,5,7],[52,40,5,3],[50,48,4,.2]],.2,.32);function b(x,T,A){let S=A*2*Or,C=x==="walk",M=x==="flight",w=x==="strike"?In(A*Or)**2:0,L=(C?.195:M?.118:.102)*In(S);r.rotation.set(.056*In(S),L,-.05*In(S)+(M?.112:0)+.094*w),l.rotation.set(-.074*In(S),.598+.147*In(S*2),-.081*In(S*2)+.06*w);let E=.058*In(S*3)+.021*In(S*5);h.scale.set(1-E*.65+w*.12,1+E+w*.14,1+E*.4),u.rotation.z=.126*In(S*3),v.rotation.z=.111*In(S*2)}return b("idle",0,0),{pose:b,fire:f}}var In,sl,Or,Gi,zr,c_,Ei,ni,Ed,y1,v1=Fe(()=>{xn();({sin:In,cos:sl,PI:Or,max:Gi,min:zr,acos:c_}=Math),Ei=n=>zr(1,Gi(0,n)),ni=n=>new se(n);Ed=[[-.68,1.84,0,.69,.78,1.27],[-.99,1.8,0,.74,.838,1.25],[-1.25,1.698,0,.682,.754,1.205],[-1.73,1.4,0,.465,.566,1.152],[-2.13,1.304,.062,.397,.448,1.108],[-2.49,1.369,.152,.394,.413,1.02],[-2.79,1.592,.193,.354,.359,.962],[-2.973,1.938,.209,.302,.312,.86],[-3.029,2.253,.216,.231,.251,.648],[-2.99,2.459,.23,.184,.199,.455],[-2.886,2.635,.26,.145,.156,.268],[-2.689,2.819,.303,.115,.121,.102],[-2.467,2.953,.392,.072,.078,.042],[-2.347,3.135,.489,.005,.005,.042]],y1=[[2,-12,-11,-11.9,-11.3,-11.7,-11.4,.5,-3],[10,-12,15,-3,11,0,5,10,-2],[19,-14,36,-6,24,3,14,18,-3],[31,-20,49,1,29,8,22,26,-1],[44,-45,45,-13,25,-1,23,32,-4],[59,-53,42,-29,17,-8,16,39,-8],[69,-54,62,-33,26,-13,17,43,-9],[83,-50,81,-32,59,-12,30,47,-9],[99,-37,93,-26,72,-3,60,47,-5],[111,-21,95,-16,73,24,62,43,1],[120,12,93,17,69,37,55,39,6],[128,26,90,29,62,44,53,35,9],[141,21,83,29,51,43,46,30,11],[153,5,71,15,35,29,31,25,12],[164,-2,53,5,18,11,13,20,13],[175,-1,26,3,8,5,6,12,12],[187,7,15,9,12,10,11,5,9],[197,20,21,20.2,20.7,20.4,20.5,.5,6]]});function T1(n,e){let t=0;for(;t<n.length-2&&e>n[t+1][0];)t++;let i=n[Qi(0,t-1)],r=n[t],s=n[t+1],o=n[S1(n.length-1,t+2)],a=s[0]-r[0],c=Zi((e-r[0])/a),l=1-c;return r.map((h,f)=>h*l*l*(1+2*c)+s[f]*c*c*(3-2*c)+a*c*l*(l*(s[f]-i[f])/(s[0]-i[0])-c*(o[f]-h)/(o[0]-r[0])))}function Uo(n,e,t,i=!1,r=!1){let s=[],o=[],a=[],c=ol(t);function l(d,p,y,m=1,g=!1){let u=s.length/3,v=g?d:d+1;for(let b=0;b<=p;b++)for(let x=0;x<v;x++){let[T,A]=y(x/d,b/p);if(s.push(...T.sub(c).toArray()),o.push(...A.toArray()),b<p&&x<d){let S=u+b*v+x,C=u+b*v+(x+1)%v;m>0?a.push(S,C,S+v,C,C+v,S+v):a.push(S,S+v,C,C,S+v,C+v)}}}function h(d,p,y,m=14,g=16,u=1,v=!1){let b=new Xt(d.map(([_,w,L])=>new F(_,w,L*u)),!1,"catmullrom",.45),x=new Xt(d.map(([,,,_,w])=>new F(_,w??_,0)),!1,"catmullrom",.45),T=new F(0,0,1),A=new F,S,C,M;l(m,g,(_,w)=>{_||(S=b.getTangent(w),C=b.getPoint(w),M=x.getPoint(w),A.crossVectors(T,S).normalize(),T.crossVectors(S,A).normalize());let L=v?1-.018*Ss(Qi(0,Wi((w+.03)*Mn*9)),12):1,E=C.clone().addScaledVector(A,Qi(5e-4,M.x)*Wi(_*Mn*2)*L).addScaledVector(T,Qi(5e-4,M.y)*kn(_*Mn*2)*L),I=Ci(p).lerp(Ci(y),w).multiplyScalar(L<.99?.88:1);return[E,I]},1,!0)}function f(){let d=new gt;d.setAttribute("position",new Qe(s,3)),d.setAttribute("color",new Qe(o,3)),d.setIndex(a),d.computeVertexNormals();let p=i?new en({vertexColors:!0,side:bt}):new nn({vertexColors:!0,side:bt,roughness:r?.26:.64}),y=new Xe(d,p);return y.name=e,n.add(y),y}return{sweep:h,sheet:l,finish:f}}function M1(n,e){let[,t,i,r]=T1(A1,n),s=Zi(2*(e-i)/(t-i)-1,-1,1);return r*Ss(Qi(0,1-Ss(w1(s),2.4)),1/2.4)}function E1(n,e=!1){let t=new Bt;t.name="Head",n.add(t);let i=[1.69,3.55,0],r=[1.91,3.685,0],s=Uo(t,"Crown and muzzle",i),o=new Bt;o.name="Jaw",t.add(o),o.position.copy(ol(r).sub(ol(i)));let a=Uo(o,"Chin",r),c=Uo(t,"Mouth and teeth",i),l=Uo(t,"Crests and horns",i),h=u=>e?Math.ceil(u*.61):u;function f(u,v,b,x,T){u.sheet(h(36),h(52),(A,S)=>{let C=Vr(v[0][0],v.at(-1)[0],(1-Wi(S*Mn))*.5),[,M,_,w]=T1(v,C),L=2*Mn*A,E=Vr(_,M,.5+_1(kn(L),2/2.4)*.5),I=w*_1(Wi(L),2/2.4),k=Ci(b).lerp(Ci(x),.5+.5*kn(L));if(T){let D=Math.exp(-(((C-2.48)*4.5)**2+((E-4.066)*5.6)**2));k.multiplyScalar(1-.44*D)}return[new F(C,E,I),k]},-1,!0)}f(s,A1,"c73323","ef4a2b",!0),f(a,h_,"ffcf8c","ffe2a8",!1),f(c,[[1.92,3.75,3.73,.32],[2.15,3.785,3.625,.585],[2.44,3.711,3.49,.482],[2.76,3.641,3.385,.353],[2.945,3.61,3.322,.255],[3.067,3.566,3.39,.104],[3.095,3.489,3.489,1e-5]],"8c3027","300f1c",!1);for(let u of b1){let v=(b,x,T,A,S=12,C=14,M=!1)=>b.sweep(x,T,A,h(S),h(C),u,M);v(l,[[1.898,4.27,.36,.264],[1.76,4.42,.51,.248],[1.55,4.51,.648,.195],[1.28,4.575,.793,.142],[1.068,4.759,.875,.096],[.977,4.967,.862,.024],[.976,4.995,.857,0]],"e5944b","fff2b9",19,42,!0),v(l,[[1.948,4.243,.343,.167],[1.69,4.203,.485,.252,.203],[1.384,4.231,.634,.166,.148],[1.031,4.109,.819,.02,.019],[1,4.101,.83,0]],"b8202b","f24a27"),v(l,[[2.062,4.077,.483,.171],[1.829,4.047,.61,.199,.15],[1.56,4.112,.731,.137,.1],[1.388,4.2,.844,0]],"bf2424","ff6732"),v(l,[[1.9,3.964,.399,.197],[1.66,3.907,.518,.203,.17],[1.41,3.766,.617,.133,.102],[1.267,3.544,.739,0]],"ae1724","e54425"),v(l,[[1.737,3.904,.363,.193],[1.556,3.703,.459,.172,.153],[1.506,3.477,.513,.081,.11],[1.54,3.3,.548,0]],"9e1c26","e94422"),v(l,[[2.18,4.301,.08,.084],[1.901,4.516,.171,.172,.164],[1.639,4.716,.247,.092,.095],[1.36,4.789,.285,0]],"b62224","a7202d"),v(l,[[2.695,4.042,.376,.006],[2.616,4.149,.465,.086,.082],[2.454,4.29,.568,.101,.117],[2.202,4.401,.623,.092,.073],[2.002,4.383,.662,.012]],"f47219","ffb135",16,20),v(l,[[2.51,4.267,.548,.047],[2.32,4.412,.551,.082],[2.064,4.544,.569,.001]],"f67218","fc9320"),v(c,[[2.647,3.666,.412,.046],[2.65,3.585,.423,.048],[2.68,3.486,.423,.002]],"ffdb8c","fff7cd",10,7),s.sheet(h(22),h(5),(b,x)=>{let T=3.041+.062*x*Wi(2*b*Mn),A=3.746-.048*x*Wi(2*b*Mn)+.032*x*kn(2*b*Mn);return[new F(T,A,u*(M1(T,A)+.008)),Ci("481621").lerp(Ci("9d3022"),x*x)]},u,!0)}l.sweep([[2.44,4.283,0,.02],[2.31,4.421,0,.152,.21],[2.08,4.603,0,.149,.177],[1.929,4.739,0,.092],[1.756,4.854,0,0]],"ca3026","b8232c",h(14),h(14)),s.finish(),a.finish(),l.finish(),c.finish();let p=Uo(o,"Tongue",r);f(p,[[1.855,3.71,3.69,.01],[2.22,3.788,3.51,.518],[2.53,3.624,3.459,.487],[2.737,3.538,3.386,.39],[2.98,3.422,3.35,.251],[3.033,3.372,3.368,.001]],"631d1b","b7332d",!1),p.finish();let y=[];for(let u of b1){let S=function(C,M,_,w,L,E,I){x.sheet(h(L>=5?13:25),h(L>=5?4:10),(k,D)=>{let z=(k-.5)*Mn,U=C+_*kn(z),[X,$]=T(U),B=Vr(X,$,.056),G=Vr(X,$,.856),ee=w*Qi(.001,Wi(z)),q=Vr(Zi(M-ee,B,G),Zi(M+ee,B,G),D);return[A(U,q,L),Ci(E).lerp(Ci(I),Zi(.5+.5*(q-M)/w))]},u)},v=new Bt;v.name=u>0?"Left eyelid":"Right eyelid";let b=[2.45,4.08,.58*u];v.position.copy(ol(b).sub(ol(i))),t.add(v),y.push(v);let x=Uo(v,"Amber iris "+u,b,!0),T=C=>{let M=Zi((C-2.156)/.541),_=Ss(Qi(1e-5,kn(Mn*M)),.658),w=4.213-.218*M;return[w-.218*_,w+.132*_]},A=(C,M,_)=>{let[w,L]=T(C),E=Zi((M-w)/(L-w)),I=.046*Ss(Qi(0,kn(Mn*(C-2.156)/.541)),.64)*kn(Mn*E);return new F(C,M,u*(M1(C,M)+.009+I+_*.0046))};for(let C of[0,1])x.sheet(h(30),h(8),(M,_)=>{let w=2.156+.541*Vr(.078*C,1-.041*C,M),[L,E]=T(w),I=Vr(L,E,Vr(.044*C,1-.134*C,_));return[A(w,I,C),C?Ci("fff8cd").lerp(Ci("efb878"),_**3):Ci("3e1014")]},u);S(2.494,4.039,.16,.196,2,"7c2c0a","4d1607"),S(2.494,4.039,.144,.177,3,"ffc434","a33a07"),S(2.505,4.065,.087,.129,4,"461304","210d0a"),S(2.483,4.109,.024,.029,5,"fffbe3","ffffff"),S(2.557,3.976,.012,.013,5,"ffdd76","ffea98"),x.finish()}t.traverse(u=>{if(!(u instanceof Xe))return;let v=u.geometry.attributes.position;for(let b=0;b<v.count;b++){let x=v.getX(b),T=x+(u.parent===o?r[0]:u.parent===t?i[0]:2.45);v.setX(b,x-.145*Zi((T-2.699)/.51))}u.geometry.computeVertexNormals()});let m=new Lt;m.name="Breath socket",m.position.set(3.022-i[0],3.403-i[1],0),t.add(m);function g(u,v,b){let x=Mn*2*b,T=kn(x),A=u==="flight",S=u==="walk",C=u==="strike",M=C?kn(Mn*Zi(b/.46))**2:0,_=C?kn(Mn*Zi((b-.24)/.73))**2:0;t.rotation.set(0,-.206+.175*_+(S?.041*kn(x):A?.017*kn(x):.028*T),.027*T+(S?.051*kn(2*x):0)+(A?.069*Wi(x):0)+.18*M-.07*_,"YXZ"),o.rotation.z=-.006*(1-Wi(x))-.278*_-.023*M,m.position.y=3.403-i[1]-.095*_;let w=u==="idle"?Ss(Qi(0,Wi(x-4.72)),130):0;for(let L of y)L.scale.y=1-.99*w}return{pose:g,mouth:m}}var Wi,kn,Mn,w1,Qi,S1,Ss,q5,Ci,Zi,Vr,ol,b1,A1,h_,_1,C1=Fe(()=>{xn();({cos:Wi,sin:kn,PI:Mn,abs:w1,max:Qi,min:S1,pow:Ss,sqrt:q5}=Math),Ci=n=>new se("#"+n),Zi=(n,e=0,t=1)=>S1(t,Qi(e,n)),Vr=(n,e,t)=>n+(e-n)*t,ol=n=>new F(...n),b1=[1,-1];A1=[[1.17,4.016,4.009,.003],[1.27,4.3,3.75,.3],[1.53,4.52,3.49,.562],[1.81,4.64,3.47,.68],[2.06,4.67,3.57,.729],[2.29,4.6,3.624,.706],[2.49,4.46,3.548,.638],[2.66,4.2,3.493,.54],[2.765,3.978,3.47,.481],[2.92,3.935,3.445,.457],[3.085,3.864,3.441,.363],[3.168,3.78,3.493,.237],[3.205,3.635,3.635,1e-5]],h_=[[1.55,3.667,3.648,.01],[1.73,3.91,3.45,.543],[1.96,3.88,3.364,.694],[2.16,3.836,3.336,.712],[2.4,3.674,3.281,.643],[2.74,3.504,3.208,.495],[2.96,3.416,3.206,.354],[3.06,3.401,3.233,.227],[3.113,3.328,3.328,1e-5]],_1=(n,e)=>Math.sign(n)*Ss(w1(n),e)});function L1(n=!1){let e=new Bt;e.name="Embertail";let t=f1(e,n),i=m1(e,n),r=x1(e,n),s=new Bt;s.name="Neck",e.add(s);let o=E1(s,n);function a(c,l,h){t.pose(c,l,h),t.anchor.parent.updateMatrix(),s.position.copy(t.anchor.position).applyMatrix4(t.anchor.parent.matrix),s.rotation.set(0,0,0),o.pose(c,l,h),i.pose(c,l,h),r.pose(c,l,h)}return a("idle",0,0),{root:e,pose:a,mouth:o.mouth,fire:r.fire}}var R1=Fe(()=>{xn();d1();g1();v1();C1()});function f_(n,e,t){let i=n.geometry;for(let r=0;r<t;r++){let y=function(m,g){let u=Li(m,g)*s.count+yr(m,g);if(p.has(u))return p.get(u);let v=c.length/3,b=new F;for(let x=0;x<3;x++)c.push((c[m*3+x]+c[g*3+x])*.5),b.setComponent(x,(l[m*3+x]+l[g*3+x])*.5),h.push((h[m*3+x]+h[g*3+x])*.5);return l.push(...b.normalize().toArray()),p.set(u,v),v},{position:s,normal:o,color:a}=i.attributes,c=Array.from(s.array),l=Array.from(o.array),h=Array.from(a.array),f=i.index.array,d=[],p=new Map;for(let m=0;m<f.length;m+=3){let g=f[m],u=f[m+1],v=f[m+2];if([g,u,v].some(b=>e*c[3*b+2]>.21&&wn(c[3*b]+.186)<.52&&wn(c[3*b+1]+.198)<.44)){let b=y(g,u),x=y(u,v),T=y(v,g);d.push(g,b,T,b,u,x,T,x,v,b,x,T)}else d.push(g,u,v)}i.setIndex(d);for(let[m,g]of[["position",c],["normal",l],["color",h]])i.setAttribute(m,new Qe(g,3))}}function Fh(n,e,t){let i=n.geometry,r=i.attributes,s=i.index.array,o=[],a=[],c=[],l=[],h=[],f=({p:y,n:m,c:g},u)=>(o.push(...y.toArray()),a.push(...m.toArray()),c.push(...(u?t:g).toArray()),c.length/3-1);for(let y=0;y<r.position.count;y++){let m=new F().fromBufferAttribute(r.position,y),g={p:m,n:new F().fromBufferAttribute(r.normal,y),c:new se().fromBufferAttribute(r.color,y),d:e(y,m)};h.push(g),f(g,g.d>=0)}let d=new Map;function p(y,m){let g=Li(y,m)*h.length+yr(y,m);if(!d.has(g)){let u=h[y],v=h[m],b=u.d/(u.d-v.d),x={p:u.p.clone().lerp(v.p,b),n:u.n.clone().lerp(v.n,b).normalize(),c:u.c.clone().lerp(v.c,b),d:0};d.set(g,[f(x,!1),f(x,!0)])}return d.get(g)}for(let y=0;y<s.length;y+=3){let m=[[],[]];for(let g=0;g<3;g++){let u=s[y+g],v=s[y+(g+1)%3],b=+(h[u].d>=0);if(m[b].push(u),b!==+(h[v].d>=0)){let x=p(u,v);m[0].push(x[0]),m[1].push(x[1])}}for(let g of m)for(let u=2;u<g.length;u++)l.push(g[0],g[u-1],g[u])}i.setAttribute("position",new Qe(o,3)),i.setAttribute("normal",new Qe(a,3)),i.setAttribute("color",new Qe(c,3)),i.setIndex(l)}function I1(n,e,t){let{root:i}=n,r=ln(e.main),s=ln(e.shadow),o=ln(e.light),a=ln(e.belly),c=ln(e.horn),l=ln(e.accent),h=ln(e.glow),f=ln(e.ink),d=e.id==="voltclaw",p=e.secondary==="volt"||d,y=e.element==="dark",m=e.element==="smoke",g=new se,u=T=>T<.72?s.clone().lerp(r,Hr((T-.36)/.36)):r.clone().lerp(o,Hr((T-.72)/.29)),v=d?f:e.id==="duskfire"?ln("#ff7345"):y?ln("#60d2ff"):p?l:s;if(e.id!=="ember"&&i.traverse(T=>{if(!(T instanceof Xe))return;let A=T.name,S=T.geometry,C=S.attributes.color;if(/wing|flame|mouth|tongue|wisp|ember curl/i.test(A))return;let M=A==="Crests and horns",_=A.startsWith("Amber iris"),w=A.endsWith("paw"),L=A==="Tapered tail";for(let E=0;E<C.count;E++){g.fromBufferAttribute(C,E);let{r:I,g:k,b:D}=g,z;if(_){if(I>.96&&D>.43)continue;I>.75&&k>.35&&D>.13?z=ln("#eaf7ff"):k<.04&&I<.2?z=ln("#0d1025"):I<.27?z=f:z=(d?ln("#eb6107"):l).clone().lerp(d?ln("#ffe781"):h,Hr(k*1.5))}else if(A==="Chin")z=a.clone().lerp(ln("#fff3e1"),.14);else if(M&&D>.057)z=c.clone().lerp(d?f:s,.65*Hr(1.16-k*1.35));else if(M&&k>.145)z=(d?f:l).clone().lerp(d?s:h,Hr(k*1.8-.25)*.37);else if(A==="Crown and muzzle"&&I<.32)z=f;else if(w&&k>.21)z=(d?f:c).clone().multiplyScalar(.72+.36*k);else if(!M&&(k>.205||L&&E%(t?16:26)<=(t?5:8)))z=a.clone().multiplyScalar(.52+.76*Li(1,k/.68)),L&&k<.24&&z.lerp(s,Hr(1-k*3.2));else if(z=u(I),M&&z.lerp(f,.11),L&&z.lerp(s,.42*Hr((E/C.count-.52)*2.6)),A.endsWith("shank")||w){let U=w?1:Hr(.6-S.attributes.position.getY(E)*1.3);d?z.lerp(f,U*U):(y||m)&&z.lerp(s,.56*U)}C.setXYZ(E,z.r,z.g,z.b)}if(L){let E=t?16:26,I=t?5:8,k=t?24:44;Fh(T,(D,z)=>{let U=Math.floor(D/E)/k,X=D%E,$=wn(2*(X-I-1)/(E-I-2)-1);if(X<=I||U>.825||U<.218)return-.06;let B=U-.081*$*$;return p?yr(...[.262,.421,.581,.731].map((G,ee)=>.059-.008*ee-.031*$-wn(B-G))):y||e.id==="duskfire"?yr(...[.383,.558].map(G=>.024-.023*$-wn(B-G))):.055-.033*$-wn(U-.625+.069*P1($*u_*1.6))},v)}A==="Breast and neck"&&(p||y||e.id==="duskfire")&&Fh(T,(E,I)=>{let k=I.x,D=I.y+1.94,z=wn(I.z),U=yr(...[-.98,-.42,.12,.64].map(B=>.17-wn(k-B-.31*z)-.13*z));if(D<1.5)return-.2;let X=Li(U,D-1.88,1.06-k),$=Li(1.73-k,.147-wn(D-3.29+.42*(k-1.1)),.162-.2*(k-1.1));return yr(X,$)},v)}),e.tier>=1){let T=i.getObjectByName("Tapered tail");Fh(T,(A,S)=>Li(-S.x-1.04,.117-wn(S.y-.303+.32*(S.x+1.75))),h)}if(e.id==="ember"&&e.tier===0&&e.mark==="fire")return;let b={fire:"#ffae46",dark:"#67ddff",volt:"#ffe13b",smoke:"#ded3ed"}[e.mark],x=(d||e.id==="sunburst")&&e.mark==="volt"?f:ln(b).lerp(e.tier>=2?h:r,e.tier>=2?.18:.14);i.traverse(T=>{if(!(T instanceof Xe)||!T.name.includes("Hind")||!T.name.endsWith("upper"))return;let A=T.name.includes(" R ")?1:-1;f_(T,A,2),Fh(T,(S,C)=>{let M=C.x+.186,_=C.y+.198,w=M-.46*_,L=C.z*A-.198,E=(k,D,z)=>Li(D-wn(w-k)-.21*wn(_),z-wn(_)),I=E(0,.144,.34);return e.mark==="fire"&&(I=yr(E(-.04,.136,.32),E(.21,.081,.19))),e.mark==="dark"&&(I=Li(.297-Math.hypot(M,_),Math.hypot(M-.136,_-.115)-.236)),e.mark==="smoke"&&(I=Li(.315-wn(M),.119-wn(_+.105*P1(9*M)))),e.mark==="volt"&&(I=yr(E(-.165,.122,.36),E(.19,.104,.28))),Li(I,L)},x)})}var Li,yr,P1,wn,u_,Hr,ln,k1=Fe(()=>{xn();({min:Li,max:yr,sin:P1,abs:wn,PI:u_}=Math),Hr=n=>yr(0,Li(1,n)),ln=n=>new se(n)});function d_(n,e,t){if(e===2)return 0;let i=(r,s,o)=>Bh(0,D1((t-r)/(s-r),(o-t)/(o-s)));return n==="dark"?e?.159*i(.32,.45,.54):.25*i(.18,.33,.43)+.108*i(.46,.54,.64):n==="volt"?(e?.233:.289)*i(0,.45,.53):n==="smoke"?(.12-.018*e)*Ri(Sn(2*Tn*t),2)*(.6+t*.42)+.032*Sn(Tn*2*t):n==="water"?.13*Ri(Sn(2*Tn*t),2)*(1-.38*t):n==="leaf"?.095*Ri(Sn(Tn*t),3)*t:n==="ice"?(e?.13:.18)*(i(0,.26,.47)+i(.47,.75,1)):n==="petal"?.088*Ri(Sn(Tn*t),14):0}function N1(n,e,t){if(e.id==="ember"&&e.wing==="fire")return;let{wing:i,tier:r}=e,s=m_[e.id],o=new se(e.ink),a=new se(e.glow),c=new se(e.shadow),l=new se(e.membrane),h=new se(e.light),f=new se(e.accent),d=t?11:20,p=t?[9,9,4]:[15,15,7],[y,m,g]=p_[i],u=new se,v=new F,b=new F;for(let x of["Right wing","Left wing"]){let A=n.root.getObjectByName(x).geometry,S=A.getAttribute("position"),C=A.getAttribute("color"),M=0;for(let[_,w]of p.entries())for(let L of[!0,!1]){for(let E=0;E<=w;E++){let I=E/w,k=4*I*(1-I),D=Bh(0,d_(i,_,I)),z=(1-.8*Ri(1-I,5))*(1-.77*Ri(I,5)),U=_===2?0:y-(_===1&&i==="petal"?.104:0);for(let X=d;X>=0;X--){let $=M+X*(w+1)+E,B=X/d,G=X*(1-B*D),ee=Math.floor(G),q=M+ee*(w+1)+E;if(v.fromBufferAttribute(S,q),ee<d&&v.lerp(b.fromBufferAttribute(S,q+w+1),G-ee),_===0&&i==="volt"&&(v.x-=.338*D*B*B),_===0&&i==="ice"&&(v.x-=.195*D*B*B),v.y-=k*U*Ri(G/d,3),_<2&&(i==="leaf"&&(v.y+=.14*Sn(2*Tn*I)*B*B*B,v.z+=Math.sign(v.z)*.074*k*B*B),i==="stone"&&(v.y+=.11*B*B*(Bh(0,4*Uh(I-.5)-1)-1)),i==="ice"&&(v.y-=.119*B*B*Bh(0,1-4*Uh(I-.47)))),S.setXYZ($,v.x,v.y,v.z),u.copy(o).lerp(l,(.26+.74*z)*(.34+.66*B)),_<2){if(i==="volt")u.lerp(f,.48*z*Ri(B,1.5)),u.multiplyScalar(1+.56*z*B),u.lerp(o,rn(.72,.795,B));else{if(u.lerp(f,m*z*Ri(B,2.8)),i==="leaf"){let te=1-rn(0,.111,Uh(I-.56+.295*B));u.lerp(a,te*(.2+.43*B))}i==="ice"&&u.lerp(a,.39*rn(.42,.46,I)),i==="stone"&&(u.multiplyScalar(I<.48?.86:1.18),u.lerp(o,.82*rn(.68,.76,B)),u.lerp(f,.45*rn(.8,.92,B))),u.lerp(a,Ri(B,g)*(i==="stone"?.26:.97)),u.multiplyScalar(1+.36*z*B)}if(e.id==="moth"||e.id==="lace"){let te=Math.hypot((I-.5)*1.64,(B-.62)*2.47);if(e.id==="moth")u.lerp(o,1-rn(.49,.62,te)),u.lerp(a,1-rn(.32,.45,te)),u.lerp(o,1-rn(.21,.28,te));else{let H=Uh(B-.75+.104*Sn(Tn*I));u.lerp(a,z*(1-rn(.012,.082,H))),u.lerp(f,1-rn(.13,.31,te))}}if(e.id==="solstice"||e.id==="dawn"){let te=e.id==="solstice",H=rn(.3,.84,B+.14*Sn(3*Tn*I));u.lerp(te?h:f,H*z),u.lerp(te?f:a,rn(.77,.91,B)),u.lerp(a,rn(.92,.98,B))}L||u.multiplyScalar(.9)}else u.multiplyScalar(.76);C.setXYZ($,u.r,u.g,u.b)}}M+=(d+1)*(w+1)}for(let _=M;_<S.count;_++){let w=rn(.23,.84,C.getX(_));if(u.copy(o).lerp(c,(.16+.76*w)*(i==="volt"?.074:1)),u.lerp(h,Ri(w,3)*(i==="volt"?.04:.36)),r>=3){let L=rn(.84,1.4,S.getY(_));u.lerp(a,L*L*w*(r===4?.88:.53))}C.setXYZ(_,u.r,u.g,u.b)}for(let _=0;_<S.count;_++){let w=S.getX(_),L=S.getY(_),E=rn(1.16,2.9,-w);if(i==="volt"&&S.setXY(_,w-.055*E,L+.42*E-.18*Sn(Tn*E)),i==="dark"&&S.setXY(_,w-.035*E,L+.102*E),i==="smoke"&&S.setXY(_,w+.046*E,L+.21*E+.13*Sn(Tn*E)),i==="water"&&S.setXY(_,w-.105*E,L+.173*E-.038*Sn(2*Tn*E)),i==="leaf"&&S.setXY(_,w+.026*E,L+.172*E+.155*Sn(Tn*E)),i==="petal"&&S.setXY(_,w+.184*E,L+.505*E+.14*Sn(Tn*E)),i==="stone"&&S.setXY(_,w+.211*E,L+.399*E+.132*D1(E*2,2-E*2)),i==="ice"&&S.setXY(_,w-.065*E,L+.39*E-.105*Sn(Tn*E)),s){let I=S.getX(_),k=S.getY(_),D=rn(.35,2.54,-I);S.setXY(_,I+s[0]*D,k+s[1]*D+s[2]*Sn(Tn*D))}}A.computeVertexNormals(),A.computeBoundingSphere(),S.needsUpdate=C.needsUpdate=!0}}var Sn,Tn,Bh,D1,Ri,Uh,rn,p_,m_,F1=Fe(()=>{xn();({sin:Sn,PI:Tn,max:Bh,min:D1,pow:Ri,abs:Uh}=Math),rn=(n,e,t)=>Xf.smoothstep(t,n,e);p_={fire:[0,.8,12],smoke:[.146,.42,12],dark:[.095,.24,12],volt:[.265,0,0],water:[.015,.65,7],leaf:[.443,.52,16],stone:[.375,.16,15],ice:[.39,.37,6],petal:[.642,.44,5]},m_={moth:[.52,.68,.04],lace:[.11,.29,0],hook:[.19,.58,-.38],dawn:[.64,.73,.15],glass:[.54,.735,-.04],nettle:[.44,.41,0],amber:[.21,.17,.34],thimble:[.21,.17,.34],solstice:[.43,.51,.16]}});function U1(n,e,t,i,r,s){let o=[],a=[],c=[];for(let f=0;f<=e;f++){let[d,p,y]=r(f);for(let m=0;m<t;m++){let g=Ld(2*al*m/t),u=ii(2*al*m/t),v=d.clone().addScaledVector(p,g).addScaledVector(y,u);if(o.push(...v.toArray()),a.push(...s(f/e,g,u).toArray()),f<e){let b=f*t+m,x=f*t+(m+1)%t;c.push(b,b+t,x,x,b+t,x+t)}}if(f===0||f===e){let m=(e+1)*t+(f?1:0);for(let g=0;g<t;g++){let u=f*t+g,v=f*t+(g+1)%t;f?c.push(m,v,u):c.push(m,u,v)}}}for(let f of[0,e])o.push(...r(f)[0].toArray()),a.push(...s(f/e,0,0).toArray());let l=new gt;l.setAttribute("position",new Qe(o,3)),l.setAttribute("color",new Qe(a,3)),l.setIndex(c),l.computeVertexNormals();let h=new Xe(l,i);return h.name=n,h}function Oh(n,e,t,i,r,s=!1){let o=new Xt(e.map(([l,h,f])=>Bo(l,h,f))),a=new Xt(e.map(([,,,l,h])=>Bo(l,h,0)),!1,"catmullrom",.35),c=(e.length-1)*(t?2:4);return U1(n,c,t?12:24,i,l=>{let h=l/c,f=o.getTangent(h),d=a.getPoint(h),p=Bo(f.y,-f.x,0).normalize(),y=p.clone().cross(f).normalize(),m=s?.033*Gn((h-.1)*7)*Gn((.76-h)*7)*(1-Ld(54*h-1)):0;return d.x+=m,d.y+=m*.63,[o.getPoint(h).addScaledVector(p,m),p.multiplyScalar(Cd(.002,d.x)),y.multiplyScalar(Cd(.002,d.y))]},r)}function x_(n,e){let t=new se(2179991).lerp(new se(n.shadow),.2),i=new se(3727103).lerp(new se(n.glow),.52);n.element==="smoke"&&(t.lerp(new se(n.shadow),.85),i.lerp(new se(n.accent),.78));let r=new se(16056319),s=B1(),o=(h,f)=>{let d=Gn(1-Math.abs(f+.11*ii(8*h))**1.8);return t.clone().lerp(i,Gn(d*1.85)).lerp(r,Gn((d-.64)*4)*ii(al*h)).lerp(i,.45*Gn((h-.69)*4))},a=Oh("Ghost light",[[-.1,.02,.025,.025,.022],[.035,.21,.105,.21,.21],[.26,.44,.08,.31,.3],[.4,.72,.02,.308,.377],[.37,.97,-.09,.25,.31],[.168,1.21,-.136,.199,.233],[.065,1.472,-.079,.141,.173],[.14,1.726,.048,.092,.113],[.31,1.881,.099,.047,.05],[.51,1.969,.1,.003,.003]],e,s,o),c=Oh("Ghost ribbon",[[0,.23,.088,.096,.09],[-.235,.404,.035,.157,.159],[-.41,.677,-.035,.129,.12],[-.394,.892,-.079,.099,.131],[-.294,1.085,-.082,.065,.077],[-.248,1.305,-.087,.04,.048],[-.359,1.536,-.126,.003,.003]],e,s,o),l=Oh("Ghost curl",[[.26,.582,.014,.109,.091],[.534,.738,.044,.138,.153],[.753,.937,.085,.075,.09],[.822,1.128,.112,.044,.051],[.808,1.274,.117,.003,.003]],e,s,o);return a.add(c,l),a}function v_(n,e){let t=new se(4602207).lerp(new se(n.shadow),.52),i=new se(14671861).lerp(new se(n.glow),.23),r=new se(9866154).lerp(new se(n.light),.38),s=new se(n.accent);return Oh("Billowing smoke",[[-.11,.024,.01,.04,.032],[.019,.2,.136,.204,.227],[.279,.405,.13,.183,.203],[.478,.718,.07,.209,.25],[.576,1.119,-.06,.254,.286],[.417,1.457,-.154,.257,.31],[.09,1.593,-.168,.243,.308],[-.228,1.536,-.108,.207,.245],[-.443,1.337,.018,.147,.214],[-.464,1.038,.17,.125,.179],[-.298,.839,.213,.114,.132],[-.064,.86,.191,.083,.092],[.043,1.04,.135,.051,.057],[.004,1.169,.086,.029,.037],[-.117,1.242,.068,.003,.003]],e,new nn({vertexColors:!0,side:bt,roughness:.84}),(o,a)=>t.clone().lerp(r,Gn(.15+o+.36*a)).lerp(i,Gn(1.49*a-.45)*Gn(5*o)).lerp(s,.85*Gn(1-o*3.6)),!0)}function b_(n,e){let t=[[-.145,.041,-.089,.023,.043,.031],[-.213,.342,.245,.188,.106,.197],[-.057,.715,.882,1.245,-.035,.251],[-.59,.648,.213,1.145,.03,.244],[.025,1.305,.464,1.515,.149,.196],[.692,2.016,.7,2.019,.092,.003]],i=new se(14970880).lerp(new se(n.ink),.33),r=new se(16759296).lerp(new se(n.accent),.17);n.element==="dark"&&(i.lerp(new se(n.shadow),.86),r.lerp(new se(n.accent),.94));let s=new se(16776148),o=new se(16776620).lerp(new se(n.glow),.21);return U1("Thunderbolt",t.length-1,e?16:32,B1(),a=>{let[c,l,h,f,d,p]=t[a];return[Bo((c+h)*.5,(l+f)*.5,d),Bo((h-c)*.5,(f-l)*.5,0),Bo(0,0,p)]},(a,c,l)=>i.clone().lerp(r,Gn(l*l*2.7)).lerp(o,Gn((l*l-.55)*5)).lerp(s,.42*Gn(a*3-2)))}function O1(n,e,t){if(e.tip==="fire")return()=>{};let i=n.fire.parent;for(let o of[...i.children])o!==n.fire&&i.remove(o);let r=e.tip==="dark"?x_(e,t):e.tip==="volt"?b_(e,t):v_(e,t);i.add(r);function s(o,a,c){let l=2*al*c,h=o==="strike"?ii(al*c)**2:0,f=e.tip==="volt",d=e.tip==="dark",p=f?.042*y_(ii(3*l),8):d?.043*ii(2*l):.048*ii(l);i.scale.set(1-p*.56+h*.07,1+p+h*.092,1+p),r.rotation.set(.043*Ld(l),.068*ii(l),f?.019*ii(l*4):.06*ii(l)),d&&(r.children[0].rotation.z=.095*ii(2*l),r.children[1].rotation.z=.052*ii(3*l))}return s("idle",0,0),s}var al,ii,Ld,Cd,g_,y_,Gn,Bo,B1,z1=Fe(()=>{xn();({PI:al,sin:ii,cos:Ld,max:Cd,min:g_,pow:y_}=Math),Gn=n=>g_(1,Cd(0,n)),Bo=(n,e,t)=>new F(n,e,t);B1=()=>new en({vertexColors:!0,side:bt,toneMapped:!1})});function M_(n,e,t,i,r,s){let o=i==="stone"||i==="ice",a=i==="leaf",c=(e.length-1)*(o?1:t?2:4),l=o?6:t?12:20,h=new Xt(e.map(([u,v,b])=>Rd(u,v,b))),f=new Xt(e.map(([,,,u,v])=>Rd(u,v,0)),!1,"catmullrom",.34),d=[],p=[],y=[];for(let u=0;u<=c;u++){let v=u/c,b=h.getPoint(v),x=h.getTangent(v),T=Rd(x.y,-x.x,0).normalize(),A=T.clone().cross(x).normalize(),S=f.getPoint(v);for(let C=0;C<l;C++){let M=cl*2*C/l+(o?.36:0),_=o?ll(M):V1(ll(M))*Xi(ll(M))**1.35,w=V1(xr(M))*Math.sqrt(zh(0,1-_*_)),L=a?1-.56*Xi(_)+.15*Tt(1-Xi(_)*8):1,E=b.clone().addScaledVector(T,_*zh(.002,S.x)).addScaledVector(A,w*zh(.002,S.y)*L);d.push(...E.toArray()),p.push(...r(v,_,w).toArray());let I=u*l+C,k=u*l+(C+1)%l;u<c&&y.push(I,I+l,k,k,I+l,k+l),u===0&&y.push((c+1)*l,I,k),u===c&&y.push((c+1)*l+1,k,I)}}for(let u of[0,1])d.push(...h.getPoint(u).toArray()),p.push(...r(u,0,0).toArray());let m=new gt;m.setAttribute("position",new Qe(d,3)),m.setAttribute("color",new Qe(p,3)),m.setIndex(y),m.computeVertexNormals();let g=new Xe(m,s);return g.name=n,g}function w_(n,e,t){let i=new Bt;i.name="Fin cluster";let r=n==="stone",s=n==="ice",o=n==="water",a=new nn({vertexColors:!0,flatShading:r||s,roughness:r?.69:s?.26:.48,side:bt}),c=Wn(e.shadow),l=Wn(e.light),h=Wn(e.main),f=Wn(e.glow),d=Wn(e.accent),p=Wn("#fffcef");function y(u,v,b,x=n){i.add(M_(u,v,t,x,b,a))}let m=(u,v,b)=>c.clone().lerp(d,Tt(.1+1.24*u+.3*b*b)).lerp(f,Tt(2.4*u-1.22+.27*v)),g=(u,v,b)=>d.clone().lerp(f,Tt(.21+.5*b*b+.12*v)).lerp(p,Tt(3*u-2.2));if(e.id==="dew"){for(let u of[-1,1])y("Cupped leaf "+u,[[-.1,.03,.05,.05,.05],[u*.18,.21,.09,.16,.15],[u*.49,.38,.11,.154,.165],[u*.71,.75,.07,.004,.004]],v=>c.clone().lerp(Wn(e.horn),v),"leaf");y("Dewdrop",[[0,.19,.08,.06,.06],[.05,.4,.11,.34,.34],[.1,.8,.08,.48,.48],[.127,1.18,0,.35,.35],[.18,1.51,-.03,.164,.164],[.33,1.89,-.04,.006,.006]],g)}else if(e.id==="thimble"){y("Burr",[[-.1,.04,.06,.06,.06],[.03,.4,.05,.46,.45],[.11,.87,.02,.57,.54],[.17,1.45,-.06,.36,.35],[.2,1.64,-.1,.05,.05]],u=>c.clone().lerp(l,u),"petal");for(let u of[-1,1])for(let v=0;v<3;v++){let b=.4+v*.35,x=.1+u*(.36-.03*v*v);y("Burr thorn "+u+" "+v,[[x,b,.04,.16,.19],[x+.17*u,b+.19,.06,.13,.16],[x+.41*u,b+.44,.035,.003,.003]],m)}}else if(e.id==="bell")y("Ice stem",[[-.09,.02,.02,.075,.06],[-.22,.54,.1,.105,.1],[-.33,1.35,.12,.09,.095],[-.1,1.78,.02,.084,.086],[.35,1.77,.02,.071,.067],[.476,1.4,0,.061,.065]],g),y("Bell cup",[[.47,1.54,0,.058,.05],[.47,1.38,.02,.28,.25],[.47,.98,.05,.307,.29],[.47,.76,.07,.489,.43],[.47,.69,.07,.46,.41]],m),y("Bell clapper",[[.47,.74,.07,.1,.1],[.47,.57,.07,.137,.125],[.47,.43,.07,.015,.015]],g);else if(e.id==="hook"||e.id==="lace"){let u=e.id==="hook";y(u?"Scythe":"Moon arc",[[-.08,.035,.04,.08,.09],[-.28,.4,.08,.214,.244],[-.46,.972,.05,.216,.213],[-.248,1.58,-.04,.197,.161],[.31,1.822,-.106,.151,.147],[.784,1.56,-.11,.088,.083],[.881,1.169,-.1,.003,.003]],m,"petal"),u?y("Hook barb",[[-.237,.423,.047,.136,.15],[.145,.503,.071,.122,.13],[.484,.752,.05,.003,.003]],g):y("Moonstone",[[.16,1.81,-.079,.03,.035],[.16,1.29,-.067,.029,.031],[.16,1.02,-.05,.246,.23],[.16,.709,.007,.003,.003]],g,"ice")}else if(e.id==="fox")for(let u of[0,-1,1]){let v=u?.73:1;y("Fox plume "+u,[[-.068,.032,.034,.054,.083],[.38*u,.52*v,.04,.17,.167],[.11+.57*u,1.07*v,.13,.23,.21],[.21+.71*u,1.47*v,.03,.126,.112],[.13+.72*u,1.89*v,-.07,.003,.003]],(b,x,T)=>c.clone().lerp(h,Tt(3*b)).lerp(g(b,x,T),Tt(8*b-3.15)))}else if(e.id==="amber"){y("Amber shield",[[-.11,.052,.046,.076,.067],[.01,.39,.024,.406,.267],[.08,.941,.013,.834,.41],[.13,1.561,-.073,.74,.324],[.16,1.786,-.069,.277,.138],[.176,1.883,-.081,.002,.002]],(u,v,b)=>c.clone().lerp(Wn("#ff9019"),Tt(.14+u+.44*b*b)).lerp(f,Tt(u*1.6-.86)));for(let u of[-1,1])y("Resin vein "+u,[[.08,.56,u*.298,.058,.067],[.08,.951,u*.359,.272,.077],[.13,1.288,u*.323,.04,.038]],m)}else if(e.id==="rime")for(let u of[-1,1]){let v=u>0?.25:0;y("Frost fang "+u,[[-.07,.04,.05,.072,.072],[u*.22,.44,.1,.274,.25],[u*.42,.9,.11,.239,.21],[u*.48,1.4+v,.01,.141,.138],[u*.28,1.78+v,-.12,.003,.003]],g)}else if(e.id==="dawn")for(let u of[0,-1,1,-2,2]){let v=Xi(u),b=1-.12*v*v;y("Sun plume "+u,[[-.06,.03,.03,.065,.061],[u*.2,.468*b,.08,.162,.14],[.045+u*.347,1.116*b,.05+v*.081,.23,.14],[.115+u*.401,1.583*b,.02,.167,.094],[.08+u*.461,2.013*b,-.08,.004,.004]],m,"leaf")}else if(e.id==="solstice"){let u=Wn("#ffad18"),v=Wn("#bbffff");for(let b=0;b<8;b++){let x=b*cl/4,T=b%2?.79:1.01,A=(S,C)=>[.05+T*S*xr(x),1.04-T*S*ll(x),.028,C,C*.84];y("Ice ray "+b,b?[A(.22,.105),A(.56,.154),A(1,.004)]:[A(.22,.105),A(.56,.154),[-.081,.036,.028,.071,.061]],(S,C,M)=>l.clone().lerp(v,Tt(.23+1.3*S+.17*M*M)))}y("Sun disc",[[.05,.523,.03,.063,.043],[.05,.712,.03,.39,.244],[.05,1.04,.03,.546,.319],[.05,1.37,.03,.39,.244],[.05,1.56,.03,.063,.043]],(b,x,T)=>u.clone().lerp(f,Tt(1.53*T*T-.5)).multiplyScalar(1.32),"petal")}else if(r||s){let u=c.clone().lerp(h,.22),v=s?Wn("#54f1ff").lerp(f,.21):l.clone().lerp(d,.25),b=(x,T,A)=>{let S=s?Tt((x-.36)*1.85):.42*x+.18;return u.clone().lerp(h,Tt(x*3)).lerp(v,S).lerp(s?p:d,Tt((x-.69)*4)*.75).multiplyScalar(s?1.24+.53*Xi(A)-.32*T:.78+.24*Xi(A)+.14*T)};if(s){y("Glacier peak",[[-.1,.056,.07,.074,.074],[.039,.343,.09,.218,.224],[.116,.827,.012,.277,.298],[.163,1.48,-.075,.197,.216],[.26,2.06,-.135,.004,.005]],b);for(let x of[-1,1]){let T=x>0?.17:0;y("Frost shard "+x,[[.01,.232,.073,.078,.071],[.084+x*.16,.49,.113,.181,.19],[.12+x*.5,.987+T,.128,.168,.19],[.12+x*.78,1.415+T,.053,.003,.003]],b)}y("Frost heart",[[.035,.273,.13,.1,.1],[.091,.592,.31,.19,.166],[.103,.835,.381,.126,.12],[.119,1.17,.512,.004,.004]],b)}else{y("Stone maul",[[-.117,.043,.028,.052,.057],[.024,.228,.125,.212,.207],[.113,.525,.104,.416,.391],[.145,.956,.008,.66,.517],[.169,1.336,-.046,.496,.444],[.095,1.607,-.052,.245,.214]],b);for(let x of[-1,1]){let T=x>0?.14:0;y("Basalt tooth "+x,[[.124,.422,.041,.111,.094],[.122+x*.393,.635,.085,.275,.273],[.122+x*.543,.96+T,.132,.358,.349],[.117+x*.53,1.285+T,.108,.246,.225]],b)}}}else if(o){let u=Wn("#89ffff").lerp(f,.26),v=h.clone().lerp(Wn("#05afdd"),.57),b=(x,T,A)=>c.clone().lerp(v,Tt((x-.03)*2.3)).lerp(u,Tt(x*.44+.28*Xi(A)+.18*T)).lerp(p,.67*Tt((Xi(T)-.83)*6)*Tt(x*3)).multiplyScalar(1.16+.76*x);y("Wave crest",[[-.11,.043,.04,.048,.051],[.084,.247,.111,.197,.214],[.39,.54,.113,.244,.201],[.55,.975,.068,.263,.2],[.52,1.417,-.065,.21,.135],[.66,1.745,-.136,.129,.087],[.913,1.963,-.171,.003,.003]],b),y("Wave trough",[[.029,.157,.09,.093,.077],[-.266,.39,.114,.161,.152],[-.536,.648,.076,.197,.17],[-.679,.938,-.018,.134,.107],[-.673,1.191,-.091,.004,.004]],b),y("Wave fold",[[.066,.176,.134,.065,.063],[.176,.502,.297,.166,.122],[.082,.867,.329,.204,.145],[-.148,1.23,.301,.16,.131],[-.225,1.613,.204,.003,.003]],b)}else if(n==="leaf"){let u=l.clone().lerp(d,.3),v=u.clone().lerp(p,.46),b=(x,T)=>{let A=Tt(1-Xi(T)*8),S=Tt(1-Xi(4*(x-.17*T*T)-Math.round(4*(x-.17*T*T)))*7);return c.clone().lerp(h,Tt(.22+x*1.32)).lerp(u,Tt(.91*x+.24*T)).lerp(v,(A*.78+S*.29*(1-A))*xr(cl*x)).multiplyScalar(1.18)};y("Spring leaf",[[-.11,.051,.031,.063,.056],[.056,.26,.119,.183,.208],[.208,.694,.02,.35,.23],[.304,1.107,-.102,.417,.267],[.391,1.486,-.141,.266,.17],[.471,1.796,-.135,.104,.078],[.573,1.948,-.095,.003,.003]],b),y("Left leaf",[[.004,.195,.071,.068,.064],[-.22,.439,.114,.23,.156],[-.479,.735,.122,.258,.153],[-.643,1.05,.029,.131,.091],[-.765,1.322,-.041,.003,.003]],b),y("Low leaf",[[.031,.192,.135,.09,.089],[.29,.408,.308,.186,.132],[.602,.568,.355,.212,.14],[.891,.745,.305,.092,.073],[1.068,.896,.182,.003,.003]],b)}else{let u=h.clone().lerp(d,.95),v=d.clone().lerp(f,.56),b=(x,T)=>c.clone().lerp(u,Tt(2*x)).lerp(v,Tt(.67*x+.18*T)).lerp(p,Tt(5*(x-.78))*.83);y("Heart bud",[[-.107,.044,.041,.062,.065],[.025,.238,.118,.171,.206],[.106,.621,.063,.33,.3],[.149,1.09,.012,.36,.346],[.193,1.515,-.038,.244,.274],[.17,1.798,-.075,.006,.006]],(x,T)=>b(x,T,0).lerp(f,Tt(x-.39)*.96));for(let x of[-1,1])y("High petal "+x,[[.026,.227,.088,.133,.123],[.1+x*.245,.595,.071,.285,.267],[.131+x*.44,.946,.026,.256,.291],[.141+x*.552,1.241,.02,.132,.132],[.101+x*.786,1.477,-.069,.005,.005]],b),y("Open petal "+x,[[.051,.277,.153,.036,.042],[.104+x*.17,.521,.299,.179,.161],[.11+x*.44,.619,.448,.184,.152],[.107+x*.728,.67,.461,.105,.089],[.128+x*.938,.738,.325,.004,.004]],b)}return i}function H1(n,e,t){let i=n.fire.parent;for(let a of[...i.children])a!==n.fire&&i.remove(a);let r=e.tip,s=w_(r,e,t);i.add(s);function o(a,c,l){let h=l*2*cl,f=a==="strike"?xr(l*cl)**2:0,d=r==="stone"||r==="ice"||e.id==="bell"||e.id==="lace";i.scale.set(1,1,1),s.rotation.set(.031*xr(2*h),.043*xr(h),d?.055*xr(h)+f*.094:.069*xr(h)),d||s.children.forEach((p,y)=>{let m=y%2?-1:1;p.rotation.z=(y?m:0)*(.072*xr(2*h+y*.63)-.106*f),p.rotation.x=.047*ll(h+y)})}return o("idle",0,0),o}var cl,ll,xr,Xi,zh,__,V1,Tt,Rd,Wn,G1=Fe(()=>{xn();({PI:cl,cos:ll,sin:xr,abs:Xi,max:zh,min:__,sign:V1}=Math),Tt=n=>__(1,zh(0,n)),Rd=(n,e,t)=>new F(n,e,t),Wn=n=>new se(n)});function Y1(n,e,t){let i=[],r=[],s=[];function o(c,l,h,f,d){let p=i.length/3;for(let y=0;y<=h;y++)for(let m=0;m<l;m++){let[g,u]=f(y,m*2*S_/l);if(i.push(g.x-e[0],g.y-e[1],c*g.z-e[2]),r.push(u.r,u.g,u.b),!y)continue;let v=p+y*l+m,b=p+y*l+(m+1)%l;c>0?s.push(v-l,b-l,b,b,v,v-l):s.push(v-l,v,b,b,b-l,v-l)}if(d){let y=p+(d==="end"?l*h:0);for(let m=1;m<l-1;m++)d==="end"==c>0?s.push(y,y+m,y+m+1):s.push(y,y+m+1,y+m)}}function a(c){let l=new gt;l.setAttribute("position",new Qe(i,3)),l.setAttribute("color",new Qe(r,3)),l.setIndex(s),l.computeVertexNormals();let h=new Xe(l,t);h.name=c,n.add(h)}return{loft:o,finish:a}}function j1(n,e,t){let i=e.tier;if(i===0)return q1;let r=n.root,s=r.getObjectByName("Head"),o=new nn({vertexColors:!0,roughness:.38,metalness:.1,side:bt}),a=Y1(s,[1.69,3.55,0],o),c=i===4,l=!c&&(e.element==="smoke"||e.element==="dark"),h=C=>new se(C),f=h(l?"#94c6de":c?"#ffba35":"#e48e47"),d=h(l?"#efffff":c?"#fff1a1":"#ffe5a7"),p=h(l?"#324868":c?"#9f4110":"#7d341b"),y=h(e.ink),m=h(e.shadow),g=h(e.glow),u=ri(m,y,e.element==="volt"?.95:.35).multiplyScalar(.57),v=t?10:16,b=[[-.154,.192,p],[-.133,.255,p],[-.109,.263,d],[-.086,.253,f],[.096,.219,f],[.118,.222,d],[.143,.199,p],[.155,.154,p]],x=si(-.843,.279,.46).normalize(),T=si(0,0,1).cross(x).normalize(),A=x.clone().cross(T);for(let C of[-1,1])a.loft(C,v,b.length-1,(M,_)=>{let[w,L,E]=b[M],I=i===1&&(M===3||M===4)?h(e.horn).g<.1?g:u:E;return[si(1.543,4.51,.651).addScaledVector(x,w).addScaledVector(T,L*An(_)).addScaledVector(A,L*Ts(_)),Vh(I,.81-.19*An(_))]});function S(C,M,_){let w=Q1(M.map(([X,$,B])=>si(X,$,B))),L=Q1(M.map(([,,,X,$])=>si(X,$??X,0))),E=t?8:14,I=(M.length-1)*(t?2:4),k=si(0,0,1),D=si(0,0,0),z,U;a.loft(C,E,I,(X,$)=>{let B=X/I;if(!$){let G=w.getTangent(B);D.crossVectors(k,G).normalize(),k.crossVectors(G,D).normalize(),U=w.getPoint(B),z=L.getPoint(B)}return[U.clone().addScaledVector(D,oi(.001,z.x)*An($)).addScaledVector(k,oi(.001,z.y)*Ts($)),_(B,$)]},"end")}if(i>=2){let C=h(e.horn),M=ri(m,h(e.main),.47),_=ri(h(e.accent),g,.26),w=c?[[2.335,4.397,0,.17,.26],[2.248,4.621,0,.256,.272],...X1[e.element].crest]:[[2.284,4.366,0,.192,.212],[2.139,4.611,0,.215,.205],[1.936,4.914,0,.185,.167],[1.634,5.087,0,.119,.088],[1.455,5.335,0,.002,.002]];S(1,w,(L,E)=>{let I=An(E),k=c?ri(f,d,L*.8):ri(M,_,L*1.3);return ri(k,c?p:C,c?Hh(I*.6+.04):L*L)})}if(c){for(let L of[-1,1])S(L,[[2.421,4.372,.058,.105,.155],[2.289,4.523,.312,.176,.147],[2.035,4.686,.521,.163,.132],...X1[e.element].guard],(E,I)=>ri(ri(f,d,E),p,.58*oi(0,An(I))));let C=si(.787,.617,0).normalize(),M=si(-C.y,C.x,0),_=h(e.element==="fire"?"#e52b24":e.element==="volt"?"#176bde":e.element==="dark"?"#10b3ee":"#9b69e0"),w=[[1,0,p],[1,.058,f],[.93,.084,d],[.76,.083,f],[.71,.071,p],[.66,.081,Vh(_,.39)],[.37,.147,_],[.006,.164,ri(_,g,.28)]];a.loft(1,8,w.length-1,(L,E)=>{let[I,k,D]=w[L],z=I*(.88+.12*An(4*E)),U=si(2.456,4.548,0).addScaledVector(C,k+.115*oi(0,An(E))*I+.017).addScaledVector(M,.306*z*An(E));return U.z+=.249*z*Ts(E),[U,L<5?D:ri(D,d,oi(0,An(E-.53))**6*.5)]},"end")}if(a.finish("Horn bands and crest"),i>=3)for(let C of[-1,1]){let M=r.getObjectByName(C>0?"Front R upper":"Front L upper"),_=Y1(M,[0,0,0],o),w=ri(f,p,.27),L=[[.002,1,w],[.14,1,f],[.24,1,d],[.29,1,w],[.32,.978,u],[.52,.982,ri(u,m,e.element==="volt"?.034:.16)],[.73,1,u],[.765,.99,y],[.787,1.025,p],[.82,1.034,d],[.91,1.04,f],[.936,1.035,d],[.978,.99,p],[1,.83,p]];if(_.loft(C,t?16:28,L.length-1,(E,I)=>{let[k,D,z]=L[E],U=An(I),X=Ts(I),$=1.46+.692*Z1(oi(0,1-W1(U)),1.3)*oi(0,X)-.82*oi(0,-X),B=k*$,G=.602*U*Ts(B)*D,ee=.561*An(B)*D,q=.533*X*Ts(B)*D;return[si(G-.038-.061*oi(0,-An(B)),ee+.033+G*.075,q+.044-.051*An(B)),Vh(z,.9+.15*An(B)+.1*U)]},"start"),c){let E=[[0,.72,u],[.18,.97,u],[.31,1,p],[.4,1.015,f],[.7,1.02,f],[.82,1.023,d],[.91,1,p],[1,.79,u]];_.loft(C,t?20:32,E.length-1,(I,k)=>{let[D,z,U]=E[I],X=An(k),$=Ts(k),B=Z1(oi(0,1-W1(X)),1.26)*oi($,0),G=.114+.062*X-(.279+.442*B)*D,ee=Hh((-G-.07)*2),q=Hh(1.26+$1(0,$)*.58),te=z*q,H=(.549-.074*ee*ee)*X*te-(C>0?.276:.059)*ee,J=(.497-.106*ee*ee)*$*te+.027+.094*ee;return[si(H,G,J),Vh(U,.75+.21*$+.13*X)]})}_.finish("Shoulder scale "+(C>0?"R":"L"))}return q1}var Ts,An,S_,W1,oi,$1,Z1,Hh,ri,Vh,si,Q1,X1,q1,J1=Fe(()=>{xn();({sin:Ts,cos:An,PI:S_,abs:W1,max:oi,min:$1,pow:Z1}=Math),Hh=n=>$1(1,oi(0,n)),ri=(n,e,t)=>n.clone().lerp(e,Hh(t)),Vh=(n,e)=>n.clone().multiplyScalar(e),si=(n,e,t)=>new F(n,e,t),Q1=n=>new Xt(n,!1,"catmullrom",.45),X1={fire:{crest:[[2.038,4.977,0,.253,.187],[1.745,5.286,0,.148,.099],[1.663,5.644,0,.002]],guard:[[1.689,4.925,.729,.152,.094],[1.379,5.107,.869,.085,.056],[1.153,5.361,.96,.002]]},smoke:{crest:[[2.017,4.954,0,.248,.179],[1.918,5.305,0,.156,.107],[2.057,5.628,0,.002]],guard:[[1.661,4.866,.647,.155,.106],[1.366,5.096,.68,.094,.062],[1.29,5.387,.675,.002]]},dark:{crest:[[1.977,4.935,0,.203,.189],[1.814,5.176,0,.138,.109],[1.875,5.439,0,.002]],guard:[[1.739,4.924,.81,.173,.117],[1.607,5.254,.922,.102,.075],[1.66,5.594,.812,.002]]},volt:{crest:[[2.026,4.923,0,.219,.182],[1.69,5.193,0,.138,.101],[1.207,5.605,0,.002]],guard:[[1.667,4.96,.667,.138,.087],[1.303,5.111,.787,.081,.059],[.796,5.271,.931,.002]]}},q1=(n,e,t)=>{}});function Oo(n,e=!1){let t=kl(n),i=L1(e);i.root.name=t.name,I1(i,t,e),N1(i,t,e);let r=(["water","leaf","petal","ice","stone"].includes(t.tip)?H1:O1)(i,t,e),s=j1(i,t,e),o=e?null:tm(i.root,n),a=(c,l,h)=>{i.pose(c,l,h),r(c,l,h),s(c,l,h),o?.(c,h)};return a("idle",0,0),{...i,look:t,pose:a}}var Gh=Fe(()=>{R1();Gu();k1();F1();z1();G1();J1();Bu()});var zo,K1,mT,gT,Wh=Fe(()=>{zo={idle:3,walk:1.1,flight:1.35,strike:1.42},K1=Math.atan2(5,11),mT=Math.cos(K1),gT=Math.sin(K1)});function E_(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"#fff"),t.addColorStop(.2,"#ffffffcb"),t.addColorStop(.6,"#ffffff46"),t.addColorStop(1,"#ffffff00"),e.fillStyle=t,e.fillRect(0,0,128,128),new Ha(n)}function eg(n,e=!1){let t={alpha:!0,antialias:!0,preserveDrawingBuffer:e},i=n.getContext("webgl2",t);if(!i)throw Error("WebGL2 unavailable");let r=new Br({canvas:n,context:i,...t});r.shadowMap.enabled=!0,r.shadowMap.type=Fc;let s=new fr,o=new Mi(-4,4,4,-4,.1,55),a=new ps("#fff6f2","#dacfee",1.37),c=new dr("#fff0d8",2.32),l=new dr("#ffefdf",3.5);c.castShadow=!0,c.shadow.mapSize.set(1024,1024),Object.assign(c.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.5,far:26}),c.shadow.camera.updateProjectionMatrix(),c.shadow.bias=-5e-4,c.shadow.normalBias=.029,c.target.position.y=2.2;let h=E_(),f=new So(16777215,1.8,3.6),d=new za(new vo({map:h,transparent:!0,depthWrite:!1,blending:Ya}));d.scale.set(2.9,2.9,1),d.material.opacity=.29;function p(L,E){let I=new en({map:h,transparent:!0,depthWrite:!1,color:1977177}),k=new Xe(new _i(L,E),I);return k.rotation.x=-Wo/2,s.add(k),k}let y=p(7.3,3.9),m=Array.from({length:4},()=>p(1.87,1.41)),g=new So(16777215,0,2.6),u=new bo(new Qa(1),new en({depthWrite:!1,transparent:!0,opacity:.88}),13);u.frustumCulled=!1;let v=new bo(new Xa(1,12,8),new en,14);v.frustumCulled=!1,s.add(a,c,c.target,l,f,d,g,v,u);let b=[],x=new F,T=new F,A=new Lt,S,C=1;function M(L,E=!1){if(S){s.remove(S.root);let D=new Set;S.root.traverse(z=>{z instanceof Xe&&(z.geometry.dispose(),D.add(z.material))}),D.forEach(z=>z.dispose())}S=Oo(L,E);let I=S.look;s.add(S.root),f.color.set(I.accent),d.material.color.set(I.glow),g.color.set(I.glow),u.material.color.set(I.glow);let k=I.element==="dark"||I.element==="smoke";c.color.set(k?15266815:16773081),l.color.set(k?10152703:16772042),b.length=0,S.root.traverse(D=>{D instanceof Xe&&(D.name.endsWith("paw")&&b.push(D),D.material.isMeshStandardMaterial&&(D.castShadow=!0,D.receiveShadow=!0,D.material.onBeforeCompile=z=>{z.fragmentShader=z.fragmentShader.replace("#include <opaque_fragment>",`
           float edge = pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);
           outgoingLight+=vec3(.92,.85,.80)*edge*smoothstep(-.5,.75,normal.y-.4*normal.x);
           #include <opaque_fragment>
         `)}))});for(let D=0;D<v.count;D++){let z=new se(D%2?I.accent:I.glow);v.setColorAt(D,z.lerp(new se(I.light),.18*D/v.count))}return v.instanceColor.needsUpdate=!0,S}function _(L,E,I=1){C=L/E,r.setPixelRatio(T_(I,2.6,Math.sqrt(209e4/(L*E)))),r.setSize(L,E,!1)}function w(L="idle",E=0,I=Pd,k=7,D=1,z=!1,U=0){let X=S.look,$=I*Go,B=L==="flight",G=L==="strike";S.pose(L,zo[L]*E,E),S.root.position.y=B?.35+.18*Ho(2*Wo*E):0,S.root.updateMatrixWorld(!0);let ee=G?Vo(0,ai(Wo*(E-.36)/.51))**2:0;if(S.fire.getWorldPosition(f.position),d.position.copy(f.position),f.intensity=X.tier===4?2.35+.33*ai(4*U):1.48,S.mouth.getWorldPosition(g.position),g.intensity=ee*1.23,v.visible=ee>.005,v.visible){for(let ue=0;ue<v.count;ue++){let we=ue/(v.count-1);A.position.set(ee*we*1.27,ee*we*(.093*ai(12*we-21*E)-.091),0).applyMatrix4(S.mouth.matrixWorld);let qe=ee*(.09+.145*ai(Wo*we))*(1-.26*ai(16*we-36*E));A.scale.set(.16*ee,qe,qe),A.updateMatrix(),v.setMatrixAt(ue,A.matrix)}v.instanceMatrix.needsUpdate=!0}if(u.visible=X.tier===4,u.visible){for(let ue=0;ue<u.count;ue++){let we=(ue*.618+.23*U)%1,qe=ue*2.399+.35*U;A.position.set(3.12*Ho(qe),.24+we*2.7,1.54*ai(qe)),A.scale.set(.03,.09,.03).multiplyScalar(ai(we*Wo)**2),A.updateMatrix(),u.setMatrixAt(ue,A.matrix)}u.instanceMatrix.needsUpdate=!0}y.material.opacity=B?.2:.44,b.forEach((ue,we)=>{ue.getWorldPosition(x),m[we].position.set(x.x+.08,.004,x.z),m[we].material.opacity=Vo(0,.81-(x.y-.33)*2)}),c.position.set(8*ai($-.62),11,8*Ho($-.62)),l.position.set(-6*ai($+.28),3,-6*Ho($+.28));let q=X.tier>=4?.6:X.tier>=2?.23:0,te=B?1.22:G?1.135:1,H=6.93+.75*Vo(0,1-A_(ai($))/.535),J=Vo(6.11+q,(5.12+q)*Ho(k*Go)+6.65*ai(k*Go)+.19),oe=Vo((X.tier===4?3.84:3.39)/C,2.78+q,(2.1+q)*Ho(k*Go)+3.07*ai(k*Go)+.08),ce=(z?oe:Vo(H/C,J)*te)*.5/D;o.left=-ce*C,o.right=ce*C,o.top=ce,o.bottom=-ce,o.updateProjectionMatrix(),z?T.set(2.02,4+q*.48+S.root.position.y,.03):T.set(G?.28:0,(B?2.94:2.5)+q*.48,0),o.position.setFromSphericalCoords(17,(90-k)*Go,$).add(T),o.lookAt(T),r.render(s,o)}return{select:M,resize:_,draw:w}}var Pd,T_,Vo,ai,Ho,A_,Wo,Go,tg=Fe(()=>{xn();Gh();Wh();Pd=30,{min:T_,max:Vo,sin:ai,cos:Ho,abs:A_,PI:Wo}=Math,Go=Wo/180});function Zo(){Id(),Id=()=>{}}function ng(n,e,t,i,r){if(r==="sprites"||!e)return;try{Gr||(li=document.createElement("canvas"),Gr=eg(li),li.addEventListener("webglcontextlost",T=>{T.preventDefault(),Gr=null,Zo()},{once:!0})),Gr.select(n)}catch{Gr=null;return}let s=["idle","walk","flight","strike"],o=[0,.19,.9,.62],a=0,c=Pd,l=0,h=0,f=0,d=!0,p=0,y=0,m=0,g=t.querySelector("#pose"),u=t.querySelector("#spin");function v(){d&&!l&&!document.hidden&&(l=requestAnimationFrame(b))}function b(T){if(l=0,!Gr||!d||!e.isConnected||!e.closest("dialog[open]"))return;let A=e.clientWidth,S=e.clientHeight;if(!A||!S)return;(A!==y||S!==m)&&(y=A,m=S,Gr.resize(y,m,Math.min(devicePixelRatio,1.7))),!i&&f&&(h+=Math.min((T-f)/1e3,.09)),f=T;let C=s[a];Gr.draw(C,i?o[a]:h/zo[C]%1,c,8,1,!1,h),e.classList.add("live"),i||v()}li.setAttribute("aria-label","Drag to turn the dragon"),li.onpointerdown=T=>{li.setPointerCapture(T.pointerId),p=T.clientX},li.onpointermove=T=>{li.hasPointerCapture(T.pointerId)&&(c-=(T.clientX-p)*.82,p=T.clientX,v())},e.append(li),t.hidden=!1,g.onclick=()=>{a=(a+1)%s.length,h=f=0,g.textContent=["Idle","Walk","Flight","Strike"][a]+"  \u203A",v()},g.textContent="Idle  \u203A",u.onclick=()=>{c=(c+45)%360,v()};let x=new ResizeObserver(v);x.observe(e),document.addEventListener("visibilitychange",v),Id=()=>{d=!1,cancelAnimationFrame(l),x.disconnect(),document.removeEventListener("visibilitychange",v),li.onpointerdown=li.onpointermove=null,li.remove(),e.classList.remove("live"),t.hidden=!0},v()}var Gr,li,Id,kd=Fe(()=>{tg();Wh();Gr=null,Id=()=>{}});function sg(n,e){let t="all",i="",r="",s=0,o="",a="",c=!1,l=w=>n.querySelector("#"+w),h=w=>Zt(e.log(),w),f=w=>Lu(e.log(),w),d=w=>h(w)?lt(w):Qo(w),p=()=>e.log().seek||tt.find(w=>!h(w)&&Qt(w)&&f(w))||tt.find(w=>!h(w));function y(w,L=!1){Zo(),e.prepare(),n.className=L?"album spread":"album",n.setAttribute("aria-label","Dragon Collection"),n.innerHTML=w,n.open?l(L?"allPages":"close").focus({preventScroll:!0}):n.showModal(),n.scrollTop=0}function m(w){let L=He[w],E=h(w),I=e.log().traces[w]||0,k=E?L.rarity:I?I+" / "+Mr[w].length+" clues":Qt(w)?f(w)?"Trail open":"Unseen":"Resident";return'<button class="leaf grade'+L.tier+(E?"":" unknown")+'" data-page="'+w+'" aria-label="'+Qo(w)+" \xB7 "+(E?lt(w):"Unknown")+" \xB7 "+L.rarity+" \xB7 "+k+'"><span class="stamp">'+Dd(w)+ig(L)+"</span>"+Wr(w)+"<b>"+(E?lt(w):L.elements[0])+"</b><small>"+k+"</small></button>"}function g(){let w=r.toLowerCase().trim(),L=tt.filter(E=>{let I=He[E],k=h(E);return(!w||[Qo(E),...I.elements,I.role,k?lt(E):""].join(" ").toLowerCase().includes(w))&&(!i||I.tier===Number(i))&&(t==="all"||(t==="found"?k:t==="ready"?!k&&f(E):!k))});l("leaves").innerHTML=L.map(m).join("")||'<div class="noLeaves">No matching pages.<button id="clearFilter">Clear filters</button></div>',l("countResults").textContent=L.length+" "+(L.length===1?"page":"pages")}function u(w=!1){w&&(s=0,t="all",i=r="");let L=e.log(),E=Hs(L),I=p(),k=L.cover||tt.find(h)||"ember",D=I?L.seek?"Resume "+Qo(I):E?f(I)&&Qt(I)?"Follow a new trail":"Find another dragon":"Find your first dragon":"All 50 dragons found",z=I?E?Qt(I)?"Clues lead to a wild visitor.":"Make a memory on the island.":"Meet Embertail on the shore.":"Choose your journal cover.";o="",y(Zh("Starfall Cay \xB7 "+E+" / "+tt.length,"Dragon Collection")+'<div class="collectionBody"><div class="meter"><i style="width:'+E*100/tt.length+'%"></i></div><button id="suggestion" data-open="'+(I||k)+'">'+Wr(k)+"<span><b>"+D+"</b><em>"+z+"</em></span>"+nt("next")+'</button><div class="sieves"><select id="shelf" aria-label="Discovery status">'+[["all","All pages"],["ready","Available"],["found","Discovered"],["new","Missing"]].map(([B,G])=>'<option value="'+B+'">'+G+"</option>").join("")+'</select><select id="grades" aria-label="Rarity"><option value="">All rarities</option>'+ca.map((B,G)=>'<option value="'+G+'">'+B+"</option>").join("")+'</select></div><div class="findBar"><input id="lookUp" type="search" placeholder="Name, role or element" aria-label="Search by known name, role or element" autocomplete="off"><small id="countResults" aria-live="polite"></small></div><div id="leaves"></div></div>');let U=l("shelf"),X=l("grades"),$=l("lookUp");U.value=t,X.value=i,$.value=r,U.onchange=()=>{t=U.value,g()},X.onchange=()=>{i=X.value,g()},$.oninput=()=>{r=$.value,g()},g(),n.scrollTop=s}let v=0;function b(){l("leaves")&&(s=n.scrollTop),e.log().charts||e.event("stargaze");let w=e.log().charts;y(Zh(Ji.filter((L,E)=>wr(w,E)).length+" / 13 patterns","Star charts",!0)+'<div class="maps"><p>Find each group, then match dragons to their field notes. A chart opens every week and stays open. Light it to decorate the night sky.</p><div class="chartList">'+Ji.map((L,E)=>{let I=Sl(w,E),k=wr(w,E),D=k?w.active===E?"In the sky":"Lit":I?"In "+I+(I===1?" day":" days"):L.every(h)?"Solve chart":L.filter(h).length+" / "+L.length+" found";return'<button data-map="'+E+'" class="'+(k?"lit":I?"future":"")+'">'+Nu(E)+"<b>"+Cl[E]+"</b><small>"+D+"</small></button>"}).join("")+"</div></div>",!0)}function x(w,L=""){v=w;let E=e.log().charts,I=Ji[w],k=Sl(E,w),D=wr(E,w),z=I.find(G=>!h(G)),U=Tl(E,w),X=!k&&!D&&!z,$=D?"Every star shines. Choose this pattern to see it on a clear night.":z?"Discover the missing dragons first. Tap a silhouette for its trail.":k?"Your dragons are ready. Come back when this chart opens.":"Which dragon matches this field note?",B=D?"Chart complete":k?"Opens in "+k+(k===1?" day":" days"):z?"On the trail":"Star "+((E.lights[w]||0)+1)+" / "+I.length;y(Zh("Week "+(w+1)+" \xB7 "+B,Cl[w],!0)+'<section class="folio puzzle"><div class="front"><div class="previewChart">'+Nu(w)+'</div><button class="wide" id="backMaps">All star charts</button></div><div class="facts"><p>'+$+"</p>"+(X?'<p class="question">'+Il(U)+"</p>":"")+'<div id="answer" role="status">'+L+"</div>"+(D?'<button class="gold wide" id="wearStars">'+nt("night")+(E.active===w?"Take down pattern":"Show at night")+"</button>":"")+'<div class="matches">'+I.map(G=>"<button "+(X?"data-answer":"data-linked")+'="'+G+'">'+rg(G,h(G))+"<span>"+d(G)+"</span></button>").join("")+"</div></div></section>",!0)}function T(w){let L=e.log();if(!Qt(w.id)){let[E,I,k]=$n[w.id];return lt(w.id)+" \xB7 "+(L.book[w.id]?"":"Feed "+Qs[E]+" \xB7 ")+Xs[k]+" \xB7 "+(I==="fly"?"Fly":"Play")}return lt(w.host)+" \xB7 "+Xs[w.sky]+" \xB7 "+(w.action==="fly"?"Fly":"Play")}function A(w){let L=e.log(),E=ui({...L,seek:w});if(!E)return"";let I=E.clue||Ki(E.id,L),k=Ru(L,w).length-1;return'<section class="clue"><small>'+(k?Qo(E.id)+" first \xB7 "+k+(k===1?" step":" steps")+" to "+Qo(w):Qt(E.id)?"Clue "+(E.step+1)+" of "+E.steps:"Island memory")+"</small><p>"+I+'</p><button id="tip" aria-expanded="'+c+'">'+(c?T(E):"Show exact steps")+"</button></section>"}function S(w,L){let E=e.log(),I=Hs(E),k=h(w)?E.seek:w;a=k||"";let D="";if(k){let z=ui({...E,seek:k});D='<button id="follow" class="gold wide">'+nt("compass")+(h(w)?"Continue to ":Qt(z.id)?"Follow ":"Visit ")+lt(z.host)+"</button>"}else L&&I<tt.length&&(D='<button id="moreTrails" class="gold wide">'+nt("journal")+"Choose next trail</button>");if(!h(w)&&w===E.seek&&(D+='<button id="stopTrail" class="wide">Stop tracking</button>'),h(w)&&(D+='<button id="useCover" class="wide '+(D?"":"gold")+'">'+nt("journal")+(E.cover===w?"Remove journal cover":"Use as journal cover")+"</button>"),He[w].parents.length){let z=E.nursery?.roster.some(U=>U.species===w);D+='<button class="wide" data-breed="'+w+'">'+(z?"Visit in nursery":"Plan this hatch")+"</button>"}return D}function C(w,L=!1){if(!tt.includes(w))return;l("leaves")&&(s=n.scrollTop);let E=e.log(),I=He[w],k=h(w),D=Hs(E);c=!1,o=w;let z=L?D===tt.length?"Collection complete!":"New discovery \xB7 "+D+" / "+tt.length:"N\xBA "+Dd(w)+" \xB7 "+I.rarity,U=Qt(w)?'<div class="related"><small>Linked pages</small>'+I.parents.map(q=>'<button data-linked="'+q+'">'+rg(q,h(q))+d(q)+"</button>").join("")+"</div>":"",X='<div class="exhibit grade'+I.tier+(k?"":" unknown")+(L?" reveal":"")+'"><div class="specArt" id="specArt">'+Wr(w)+'</div><div class="ribbon">'+ig(I)+" "+I.rarity+"</div></div>",$='<div class="affinities">'+I.elements.join(" \xB7 ")+" <i></i> "+I.role+"</div>",B=k?'<div class="dataSheet"><p>'+Il(w)+"</p><div><small>Skill</small><b>"+I.skill+"</b></div><div><small>Trait</small><b>"+I.trait+" \xB7 +"+I.traitBonus+" "+I.traitStat+"</b></div><h3>"+I.passive+"</h3><p>"+I.effect+'</p><p class="aside">Collection profile \xB7 Your battle team stays the same.</p></div>':"",G=h(w)?E.seek:w,ee=!k&&Qt(w)?"Unknown dragon":lt(w);y(Zh(z,ee,!0)+'<div class="folio" '+(L?'data-revealed="'+w+'"':"")+'><div class="front">'+X+$+(k?'<div id="motionRow" hidden><button id="pose">Idle</button><button id="spin">Turn</button></div>':"")+'</div><div class="facts">'+(G?A(G):"")+S(w,L)+(!k&&Qt(w)&&!f(w)?'<p class="linkHint">'+C_(w)+"</p>":"")+B+U+"</div></div>",!0),k&&ng(w,l("specArt"),l("motionRow"),e.low(),e.graphics())}function M(w){C(w,!0)}function _(w){let{id:L,dataset:E}=w;if(L==="collection"||L==="clearFilter"||L==="moreTrails")return u(!0),!0;if(!n.open||!n.classList.contains("album"))return!1;if(L==="skyMaps"||L==="backMaps")b();else if(E.map!==void 0)x(Number(E.map));else if(E.answer){let I=e.log().charts;Tl(I,v)===E.answer?(e.event("identify",v,E.answer),e.chime(),x(v,lt(E.answer)+" \xB7 Star lit!")):l("answer").textContent=lt(E.answer)+" \xB7 "+Il(E.answer)+" Try again."}else if(L==="wearStars"){let I=e.log().charts.active!==v;e.event("display",I?v:null),I?e.night(Cl[v]):x(v)}else if(E.page||E.linked||E.open)C(E.page||E.linked||E.open);else if(L==="allPages")u();else if(L==="tip")c=!c,l("tip").setAttribute("aria-expanded",String(c)),l("tip").textContent=c?T(ui({...e.log(),seek:a})):"Show exact steps";else if(L==="follow"){let I=ui({...e.log(),seek:a});I?(e.event("seek",a),e.visit(I.host)):u()}else if(L==="stopTrail")e.event("seek",null),e.update(),u();else if(L==="useCover")e.event("cover",e.log().cover===o?null:o),e.update(),l("useCover").innerHTML=nt("journal")+(e.log().cover?"Remove journal cover":"Use as journal cover");else return!1;return!0}return{grid:u,detail:C,input:_,success:M}}var Dd,ig,Wr,Qo,Zh,C_,rg,Nd=Fe(()=>{Iu();Fu();da();Gs();Cu();Pl();Bu();Ws();Ul();kd();Dd=n=>String(He[n].no).padStart(2,"0"),ig=n=>'<span class="stars" aria-hidden="true">'+"\u2726".repeat(n.tier+1)+"</span>",Wr=n=>'<img class="specimen" src="../lab/bloodline/'+n+'.webp" alt="" draggable="false">',Qo=n=>"Page "+Dd(n),Zh=(n,e,t=!1)=>'<section class="panelhead">'+(t?dn("allPages","back","All pages"):"")+"<div><small>"+n+"</small><h2>"+e+"</h2></div>"+(t?"":dn("skyMaps","night","Star charts"))+dn("close","close","Close collection")+"</section>",C_=n=>Qt(n)?He[n].hint:$n[n][3],rg=(n,e)=>'<span class="cameo '+(e?"":"unknown")+'">'+Wr(n)+"</span>"});function og(){let n="roost-"+ ++L_+"-",e=u=>"url(#"+n+u+")",t=(u,v,b,x=0,T=1,A=T)=>`<use href="#${n+u}" transform="translate(${v} ${b}) rotate(${x}) scale(${T} ${A})"/>`,i=u=>`<g transform="translate(600) scale(-1 1)">${u}</g>`,r=e("brass"),s=e("leaf"),o=e("fern"),a=`<defs>
  <linearGradient id="${n}basalt" x2="0" y2="1">
   <stop stop-color="#497289"/><stop offset=".54" stop-color="#255872"/><stop offset="1" stop-color="#163e57"/>
  </linearGradient>
  <linearGradient id="${n}brass" x2=".07" y2="1">
   <stop stop-color="#fffab4"/><stop offset=".28" stop-color="#ffda63"/><stop offset=".56" stop-color="#df892a"/>
   <stop offset=".76" stop-color="#ffc94c"/><stop offset="1" stop-color="#9b4b1c"/>
  </linearGradient>
  <radialGradient id="${n}meadow" cx=".46" cy=".38" r=".63">
   <stop stop-color="#e7f38b"/><stop offset=".46" stop-color="#b4dd61"/><stop offset=".8" stop-color="#77c654"/>
   <stop offset="1" stop-color="#3c9f56"/>
  </radialGradient>
  <linearGradient id="${n}moss" x2="0" y2="1">
   <stop stop-color="#75b138"/><stop offset=".49" stop-color="#3e944b"/><stop offset="1" stop-color="#13584f"/>
  </linearGradient>
  <linearGradient id="${n}leaf" x1=".3" y1="0" x2=".7" y2="1">
   <stop stop-color="#bfe956"/><stop offset=".36" stop-color="#69cd49"/><stop offset=".65" stop-color="#23a765"/>
   <stop offset="1" stop-color="#067574"/>
  </linearGradient>
  <linearGradient id="${n}fern" x1=".2" y1="0" x2=".9" y2="1">
   <stop stop-color="#d8ef67"/><stop offset=".46" stop-color="#68c54d"/><stop offset="1" stop-color="#207d62"/>
  </linearGradient>
  <radialGradient id="${n}glow">
   <stop stop-color="#fff7a1"/><stop offset=".36" stop-color="#ffe76d" stop-opacity=".5"/>
   <stop offset="1" stop-color="#fff377" stop-opacity="0"/>
  </radialGradient>
  <g id="${n}blade">
   <path fill="${s}" stroke="#105359" stroke-width="2.5"
    d="M0 0C-23 -6 -19 -40 -4 -59Q-1 -43 9 -34L5 -32L12 -29Q18 -10 0 0Z"/>
   <path fill="#e2ff87" opacity=".42" d="M-4 -54Q-11 -23 0 -3Q-26 -23 -4 -54"/>
   <path stroke="#38944e" fill="none" stroke-width="1.5" d="M0 -1Q-8 -17 -5 -43M-3 -11L-12 -18M-4 -19L6 -26"/>
  </g>
  <g id="${n}frond">
   <path d="M0 0Q-4 -33 -39 -50Q-28 -24 0 0Z" fill="#146654"/>
   <path d="M0 0Q-18 -31 -39 -50Q-4 -42 0 0Z" fill="${o}"/>
   <path d="M-4 -7Q-22 -22 -30 -24Q-29 -13 -4 -7M-10 -16Q-29 -31 -37 -32Q-34 -22 -10 -16M-20 -28Q-36 -39 -44 -39Q-40 -32 -20 -28M-26 -36Q-37 -47 -47 -46Q-39 -38 -26 -36" fill="${o}" stroke="#206c51" stroke-width="1.4"/>
   <path d="M-6 -10Q0 -32 -7 -39Q-14 -33 -6 -10M-14 -23Q-11 -45 -20 -48Q-23 -40 -14 -23M-24 -33Q-24 -53 -32 -55Q-31 -44 -24 -33M-34 -43Q-40 -59 -53 -56Q-45 -48 -34 -43" fill="${o}" stroke="#227c52" stroke-width="1.4"/>
   <path stroke="#caf087" stroke-width="1.4" fill="none" d="M0 0Q-17 -31 -41 -50"/>
  </g>
  <g id="${n}flower">
   ${Array.from({length:5},(u,v)=>`<path transform="rotate(${72*v})" d="M0 1C-14 -9 -3 -17 0 -13C6 -18 12 -7 0 1Z" fill="currentColor" stroke="#783b32" stroke-width="1.2"/>`).join("")}
   <circle r="6" fill="#eb7225"/><circle cy="-1.8" r="4.5" fill="#ffdc45"/><circle cx="-1" cy="-3" r="1.7" fill="#fffcd7"/>
  </g>
  <path id="${n}grass" fill="#d9f776" d="M0 0L-9 -7Q-5 -7 -2 -4L-3 -12Q1 -10 2 -5L8 -8L5 -1Z"/>
  <g id="${n}spark">
   <circle r="13" fill="${e("glow")}"/>
   <path d="M0 -7Q1 -1 6 0Q1 1 0 7Q-1 1 -6 0Q-1 -1 0 -7Z" fill="#fffbd7"/>
  </g>
 </defs>`,c=`<path d="M-8 65Q15 44 39 27T124 -9" stroke="#573b31" stroke-width="7" fill="none"/>
  <path d="M-8 61Q15 40 39 25T124 -11" stroke="#bc8642" stroke-width="2.5" fill="none"/>
  ${t("blade",12,43,167,1.07)}${t("blade",39,25,147,.85,1.12)}
  ${t("blade",66,11,122,.9,1.01)}${t("blade",101,0,106,.72,.84)}
  <path d="M8 2Q31 45 69 24Q48 -2 8 2Z" fill="#0d7471" stroke="#15535c" stroke-width="2"/>
  ${t("blade",-8,-6,133,1.35,1.14)}${t("blade",50,-6,112,1.08,1)}
  <g color="#ff7c67">${t("flower",33,18,-17,.82)}${t("flower",48,9,12,.49)}</g>`,l=`${t("blade",18,225,0,1.38,1.73)}${t("blade",21,239,50,1.14,1.22)}
  ${t("frond",33,227,57,.97,1.23)}${t("blade",40,219,66,.77,1.03)}
  ${t("blade",77,210,49,.6,.66)}${t("blade",74,215,82,.61,.73)}
  ${t("frond",30,237,38,1.34,1.6)}`,h='<g transform="scale(.89 .86)">'+c+"</g>"+i(`<g transform="translate(-12 4) scale(.86 .93)">${c}</g>`)+l+i(`<g transform="translate(-8 -6) scale(.95 1.04)">${l}</g>`),f=`<path fill="${e("basalt")}" d="M0 243H600V320H0Z"/>
  <path fill="#153952" opacity=".76" d="M0 298L45 266L61 304L106 288L134 320H0M166 320L183 297L214 320M425 320L441 299L454 320M492 320L529 289L541 311L568 276L600 296V320"/>
  <path fill="#6bb6bc" opacity=".4" d="M58 318L79 291L105 286L90 308ZM158 319L194 298L168 319ZM482 320L506 307L529 290L507 319ZM550 302L567 277L570 288Z"/>
  <path d="M-10 267Q300 333 610 267" stroke="#112f4a" stroke-width="14" fill="none"/>
  <path d="M-10 267Q300 333 610 267" stroke="${r}" stroke-width="9" fill="none"/>
  <path d="M-10 266Q300 332 610 266" stroke="#ffec92" stroke-width="2" fill="none"/>`,d=`<path d="M303 298C225 298 207 323 164 309C145 302 164 286 174 297C181 307 164 309 163 300M273 301Q237 318 209 312M160 307Q147 298 122 298Q130 312 160 307" fill="none" stroke="${r}" stroke-width="4.2"/>
  <path fill="#ffde6c" d="M294 304Q272 322 251 317Q263 307 294 304M112 294L122 297L109 300L101 295Z"/>`,p=`<path fill="${r}" stroke="#683d29" stroke-width="2" d="M300 288L327 301L300 319L273 301Z"/>
  <path d="M300 293L317 301L300 313L283 301Z" fill="#146475" stroke="#ffe99b" stroke-width="2"/>
  <path fill="#36ecb2" d="M300 295L311 302L300 309L289 302Z"/>
  <path fill="#eaffbf" d="M300 295L311 302L300 301L289 302Z"/>`,y=`<path fill="${e("moss")}" stroke="#17594f" stroke-width="3"
   d="M-5 215Q261 161 605 215V268Q584 277 554 272Q531 292 501 283Q475 296 452 289Q423 300 385 292Q365 305 335 297Q280 307 251 296Q225 301 196 291Q160 300 128 285Q104 295 76 279Q46 286 28 270Q14 274 -5 266Z"/>
  <path fill="${e("meadow")}" stroke="#96e04d" stroke-width="2.7"
   d="M-8 225Q49 202 122 201Q148 192 189 195Q218 189 265 192Q306 186 336 192Q363 189 400 194Q445 191 483 200Q543 200 608 225V254Q573 269 530 265Q493 281 439 277Q402 291 345 285Q299 293 246 285Q194 290 155 277Q111 279 75 265Q15 264 -8 248Z"/>
  <path fill="#ecffad" opacity=".7" d="M40 215Q166 184 304 192Q445 192 553 214Q323 183 40 215Z"/>
  <path fill="#ffffb3" opacity=".32" d="M124 220Q201 197 401 209Q239 204 124 220M343 219Q407 215 463 231Q414 221 343 219"/>
  <path fill="#479f4c" opacity=".23" d="M4 248Q70 276 168 265Q222 285 339 278Q466 273 497 258Q516 267 600 249Q571 266 528 265Q493 281 439 277Q402 291 345 285Q299 293 246 285Q194 290 155 277Q111 279 75 265Q15 264 4 248Z"/>
  ${[[83,220,1],[126,206,.8],[164,211,.5],[229,196,.76],[268,206,.44],[360,203,.6],[443,207,.56],[488,211,.75],[532,219,.91],[114,265,.73],[198,279,.62],[277,281,.45],[415,276,.67],[503,268,.92]].map(([u,v,b])=>t("grass",u,v,0,b)).join("")}
  <path d="M160 209h7m11 0h16m110 -6h19m10 1h7m94 7h18m-42 4h8M142 264h17m62 4h7m158 0h19m58 -6h8" fill="none" stroke="#ffffb7" stroke-width="3" opacity=".54"/>
`,m=u=>`${t("blade",1,280,37,1.29,1.5)}${t("frond",8,293,82,1,1.08)}
   ${t("blade",39,295,69,.9,1.08)}${t("blade",62,308,89,.98,1.22)}
   ${t("blade",6,320,65,1.47,1.63)}${t("blade",22,313,120,1.23,1.19)}
   <g color="${u}">${t("flower",45,279,-7,1.31)}${t("flower",12,254,12,.98)}</g>
   <g color="#fffbdc">${t("flower",83,289,14,.84)}${t("flower",101,301,-8,.51)}${t("flower",20,300,9,.67)}</g>`,g=[[45,116,1],[92,85,.6],[121,132,.85],[215,54,.78],[400,104,.74],[518,114,.94],[561,73,.76],[476,149,.66]];return`<svg xmlns="http://www.w3.org/2000/svg" class="roost" viewBox="0 0 600 320" preserveAspectRatio="none" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">
  ${a+h+f+y+d+i(d)+p+m("#ff735a")+i('<g transform="translate(-7 9) scale(.96 .96)">'+m("#ffae40")+"</g>")}
  ${g.map(([u,v,b])=>t("spark",u,v,0,b)).join("")}
 </svg>`}var L_,ag=Fe(()=>{L_=0});function R_(n,e,t,i){Bd(n),n.clear(),n.position.set(.709,.516,e*(e>0?.627:.54));let r=i?.84:1;n.rotation.set(-e*.14,e*.41,.02,"YXZ");let s=[],o=[],a=[],c=new se("#1b1231"),l=new se("#100f2b"),h=new se(t).lerp(new se("#ffaa54"),.18),f=new se("#fffdf1");function d(y,m,g,u,v,b){let x=s.length/3,T=32;for(let A=0;A<=6;A++)for(let S=0;S<T;S++){let C=S*2*Es/T,M=y+g*Fd(C)*A/6,_=m+u*Xo(C)*A/6;if(s.push(r*M,r*_,e*(v-.77*M*M-.5*_*_)),o.push(...b(M,_).toArray()),A){let w=x+A*T+S,L=x+A*T+(S+1)%T;e<0?a.push(w-T,L-T,w,w,L-T,L):a.push(w-T,w,L-T,w,L,L-T)}}}d(0,0,.297,.317,.079,()=>c),d(0,-.005,.276,.288,.083,()=>f),d(.026,.009,.236,.274,.087,(y,m)=>h.clone().lerp(c,hl(.45+2.45*m))),d(.043,.035,.184,.218,.091,(y,m)=>l.clone().lerp(new se("#4d4373"),hl(2*m))),d(-.041,.115,.071,.073,.097,()=>f),d(.119,-.073,.032,.035,.095,()=>f);let p=new gt;p.setAttribute("position",new Qe(s,3)),p.setAttribute("color",new Qe(o,3)),p.setIndex(a),n.add(new Xe(p,new en({vertexColors:!0})))}function P_(n,e){let t=e===1,i=e===2,r=Oo(n,!i),{root:s,look:o}=r,a=u=>s.getObjectByName(u);if(i){let u=a("Right wing"),v=a("Left wing"),b=a("Head");return{root:s,look:o,stage:e,pose(x,T){r.pose("idle",x,x%3/3);let A=As(T/1.04),S=As((T-.18)/.68);return u.rotation.y+=.46*A,v.rotation.y-=.46*A,u.rotation.z-=.19*A,v.rotation.z-=.19*A,b.rotation.z+=.08*S,s.position.y=.25*S,S}}}let c=a("Breast and neck"),l=a("Neck"),h=a("Head"),f=a("Jaw"),d=a("Tail swivel"),p=[a("Right wing"),a("Left wing")],y=["Front R","Front L","Hind R","Hind L"].map((u,v)=>{let b=a(u+" upper");return a(u+" paw").scale.set(1.09,t?1.17:1.32,1.04),b.position.x*=t?.89:.78,b.position.z*=t?.94:.83,{upper:b,height:v<2?2.048:1.89}});for(let u of["Crown and muzzle","Chin","Tongue","Mouth and teeth","Crests and horns","Horn bands and crest"]){let v=a(u);if(!v)continue;let b=v.geometry,x=b.attributes.position,T=v.parent===f?f.position.x:0;for(let A=0;A<x.count;A++){let S=x.getX(A)+T,C=x.getY(A);x.setX(A,S-T-qo(0,S-.83)*(t?.17:.35));let _=u==="Crests and horns"&&S>.35&&Math.abs(x.getZ(A))>.27?hl((S-.35)*2)*(t?.109:.195):0;x.setY(A,C-qo(0,C-.92)*(t?.17:.36)+_)}b.computeVertexNormals()}let m=[a("Left eyelid"),a("Right eyelid")];m.forEach((u,v)=>R_(u,v?-1:1,o.accent,t)),t?h.scale.set(1.24,1.27,1.32):h.scale.set(1.55,1.57,1.79);for(let[u,v]of p.entries())t?v.scale.set(.8,.83,.85):v.scale.set(.55,.6,.7),v.position.set(t?.87:.64,1.45,(u?-1:1)*(t?.64:.56));t?d.scale.set(.95,.86,.9):d.scale.set(.84,.72,.78),d.position.set(t?-1.095:-.99,1.16,0);function g(u,v){let b=u*2*Es/(t?2.93:2.65),x=Xo(b),T=.022*x,A=As(v/.21),S=As((v-.62)/.29),C=hl((v-.16)/.52),M=4*C*(1-C),_=.115*A+.155*S,w=As((v-.1)/.45)+.58*As((v-.52)/.33);r.pose("idle",u,u%3/3),s.position.y=.35*M,c.position.y=(t?1.58:1.24)+T-_,t?c.scale.set(.88+.006*x,.815+T*.22,.94+.014*x):c.scale.set(.75+.006*x,.63+T*.22,.86+.014*x);for(let{upper:E,height:I}of y){let k=(t?.78:.59)-_/I+T*.18;E.position.y=I*k+(t?.04:.058)+.06*M,E.scale.set(t?.9:.75,k,t?.91:.79),E.rotation.z+=.1*M}l.position.set(t?1.45:1.15,(t?2.84:2.06)+.064*x-_,.04),h.rotation.y=(t?-.298:-.382)-.083*Xo(.5*b)-.08*M,h.rotation.z=.012+.044*Xo(b-.3)+.105*M-.092*S,h.rotation.x=.07*Fd(b*.5)+.105*w,f.rotation.z=-.048-.031*x-.137*M;let L=As((u+1.02)%3.2/.19);for(let E of m)E.scale.y=1-.96*qo(L,.84*A,.72*S);return p.forEach((E,I)=>{let k=I?-1:1;E.position.y=(t?1.88:1.45)+T-_,E.rotation.set(k*(.04+.07*x+.11*w),k*(.17+.072*x+.48*w),(t?-.12:-.27)-.07*x-.37*w)}),d.position.y=(t?1.41:1.16)+T-.75*_,d.rotation.set(.042*x,.17*Xo(b+.55)+.11*w,.075+.072*Fd(b)+.1*M-.095*S),M}return{root:s,pose:g,look:o,stage:e}}function Bd(n){let e=new Set;n.traverse(t=>{if(t instanceof Xe){t.geometry.dispose();for(let i of Array.isArray(t.material)?t.material:[t.material])e.add(i)}}),e.forEach(t=>t.dispose())}function I_(n,e=!1){let t={alpha:!0,antialias:!0,preserveDrawingBuffer:e},i=n.getContext("webgl2",t);if(!i)throw Error("WebGL2 unavailable");let r=new Br({canvas:n,context:i,...t}),s=new fr,o=new Mi(-3,3,3,-3,.1,40),a=new dr("#fff0de",2.29),c=new dr("#aff3ff",3.61);a.position.set(-2.4,7,6),c.position.set(4,5,-7),s.add(a,c,new ps("#fffaf4","#dacaf9",1.61));let l=new Xe(new _i(5.6,3.2),new tn({transparent:!0,depthWrite:!1,uniforms:{strength:{value:1}},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float strength;void main(){float s=max(0.,1.-dot(v,v));gl_FragColor=vec4(.05,.07,.21,strength*s*s);}"}));l.rotation.x=-Es/2,s.add(l);let h=null;function f(y,m=0){h&&(s.remove(h.root),Bd(h.root)),h=P_(y,m),s.add(h.root)}function d(y,m,g=0,u=2){if(!h||y<1||m<1)return;(n.width!==y||n.height!==m)&&r.setSize(y,m,!1);let v=h.pose(g,u);l.material.uniforms.strength.value=.46-.24*v;let b=30*Es/180,x=9*Es/180,T=h.look.tier===4?.46:h.look.tier>=2?.16:0,A=qo([5.49,5.87,6.53][h.stage]+T,[6.55,7,7.85][h.stage]*m/y);o.top=A/2,o.bottom=-o.top,o.right=o.top*y/m,o.left=-o.right,o.updateProjectionMatrix();let S=new F(-.04,[2.17,2.39,2.64][h.stage]+T*.5,0);o.position.setFromSphericalCoords(16,Es/2-x,b).add(S),o.lookAt(S),r.render(s,o)}function p(){Bd(s),r.dispose(),i.isContextLost()||r.forceContextLoss(),h=null}return{select:f,draw:d,dispose:p}}function lg(n,e,t,i=0){let r=document.createElement("canvas");r.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none",r.setAttribute("aria-hidden","true");let s,o,a=0,c=!1,l=0,h=t?2:0,f=0;function d(){c||(c=!0,cancelAnimationFrame(a),o?.disconnect(),document.removeEventListener("visibilitychange",y),e.removeEventListener("click",m),r.removeEventListener("webglcontextlost",d),e.classList.remove("babyReady"),r.remove(),s?.dispose(),s=void 0)}function p(){!c&&!a&&!document.hidden&&(a=requestAnimationFrame(g))}function y(){f=0,p()}function m(){!t&&h>(i===2?1.04:.91)&&(h=0,p())}function g(u){if(a=0,!e.isConnected){d();return}if(c||document.hidden||!s)return;let v=e.clientWidth,b=e.clientHeight;if(!v||!b){f=0;return}let x=f?Ud(.07,(u-f)/1e3):0;if(!t&&f&&x<.03){p();return}f=u,t||(l+=x,h+=x);let T=Ud(devicePixelRatio,2.5,900/qo(v,b));try{s.draw(Math.round(v*T),Math.round(b*T),l,h),e.classList.add("babyReady"),t||p()}catch{d()}}try{s=I_(r),r.addEventListener("webglcontextlost",d),s.select(n,i),e.append(r),o=new ResizeObserver(p),o.observe(e),document.addEventListener("visibilitychange",y),e.addEventListener("click",m),p()}catch{d()}return d}var Xo,Fd,Es,Ud,qo,hl,As,cg=Fe(()=>{xn();Gh();({sin:Xo,cos:Fd,PI:Es,min:Ud,max:qo}=Math),hl=n=>Ud(1,qo(0,n)),As=n=>Xo(Es*hl(n))**2});function N_(n){let e=n?["#291b62","#965ab7","#ff9178","#ffd884"]:["#0753a4","#20a7de","#76e3f5","#fffcda"],t=n?["#b981ab","#504492","#26225f"]:["#7dffe7","#10bace","#0d4a94"],i=n?["#1b2350","#42386c","#695192","#c17791"]:["#092e4d","#105779","#168b91","#96db59"],r=n?"#ffc1bc":"#f2ffff",s=(c,l)=>'<linearGradient id="fl-'+c+'" x2="0" y2="1">'+l.map((h,f)=>'<stop offset="'+f/(l.length-1)+'" stop-color="'+h+'"/>').join("")+"</linearGradient>",o=(c,l)=>Array.from({length:c},(h,f)=>l(f)).join(""),a=`<path fill="${i[0]}" d="M-16 219L46 219 116 239 145 248 130 272 110 274 103 321 90 315 87 354H-16Z"/>
 <path fill="${i[1]}" d="M-8 321L14 244 54 257 48 345 70 287 86 266 72 356H-8ZM92 261L137 248 112 267 99 303Z"/>
 <path fill="${i[2]}" d="M-12 238L10 205 42 214 72 196 100 230 120 220 151 248 122 256 99 254 87 265 33 244Z"/>
 <path fill="${i[3]}" d="M2 221L33 217 66 233 97 228 115 239 132 236 149 247 125 244 112 249 90 241 86 249 36 235Z"/>
 <path fill="${i[0]}" d="M17 235L21 203 2 221 18 191 4 202 20 166 12 176 25 129 41 177 33 172 50 205 36 196 58 223 29 210 29 242Z"/>
 <path fill="${i[1]}" d="M60 233V200L46 211 58 186 51 189 65 157 77 191 70 187 86 214 68 205V234Z"/>`;return`<svg class="flPanorama" viewBox="0 0 640 350" preserveAspectRatio="none" aria-hidden="true">
 <defs>${s("sky",e)+s("water",t)}
 <radialGradient id="fl-light"><stop stop-color="#fffad1"/><stop offset="1" stop-color="#ffee8f" stop-opacity="0"/></radialGradient>
 <g id="fl-cloud"><path d="M0 0Q6 -12 20 -10Q29 -33 52 -25C65 -59 118 -40 112 -19Q134 -22 146 -9Q163 -10 178 0Z" fill="${r}"/>
 <path fill="${e[2]}" opacity=".8" d="M10 1Q39 -3 47 -14Q67 -9 85 -27Q92 -12 109 -11L132 -10 156 1Z"/></g>
 <g id="fl-cliff">${a}</g></defs>
 <path d="M0 0H640V238H0Z" fill="url(#fl-sky)"/>
 <g fill="#fffdd2">${o(n?42:12,c=>'<path transform="translate('+(c*173+47)%640+" "+(9+c*31%103)+") scale("+(c%5===0?1:.45)+')" d="M0 -5L1 -1 5 0 1 1 0 5 -1 1 -5 0 -1 -1Z"/>')}</g>
 <circle cx="315" cy="220" r="109" fill="url(#fl-light)"/><circle cx="315" cy="220" r="35" fill="#fffacc"/>
 <g opacity=".68"><use href="#fl-cloud" transform="translate(-58 148) scale(1.6)"/><use href="#fl-cloud" transform="translate(75 174) scale(.63)"/>
 <use href="#fl-cloud" transform="translate(425 183) scale(1.75)"/><use href="#fl-cloud" transform="translate(295 87) scale(.54)"/></g>
 <path fill="${i[2]}" opacity=".49" d="M0 236V193L95 165 148 210 191 169 226 213 258 207 286 236H371L415 201 438 204 497 158 511 181 554 156 640 200V237Z"/>
 <path fill="url(#fl-water)" d="M0 235H640V350H0Z"/>
 <path fill="#fff7b5" opacity=".43" d="M287 235H343L365 350H277Z"/>
 <g fill="#fffbd3">${o(42,c=>'<ellipse cx="'+(90+c*57%450)+'" cy="'+(237+c*13%110)+'" rx="'+(3+c%15)+'" ry="'+(1+c%2*.5)+'" opacity="'+(.25+c%4*.14)+'"/>')}</g>
 <use href="#fl-cliff"/><use href="#fl-cliff" transform="translate(640 57) scale(-1.2 .91)"/>
 <g transform="translate(511 240)" stroke="#103250" stroke-width="3"><path fill="#fff8c9" d="M-17 34L-9 -14H9L17 34Z"/><path fill="#e45143" stroke="none" d="M-13 20L11 -1 13 13 -8 33H-15Z"/>
 <path fill="#ffeb72" d="M-10 -37H10V-16H-10Z"/><path fill="#da7542" d="M-16 -37L0 -55 16 -37Z"/><path d="M-14 -16H14" stroke-width="7"/></g>
 <circle cx="511" cy="213" r="31" fill="url(#fl-light)"/>
 <path d="M0 350Q44 280 97 328Q139 300 193 350M414 350Q444 319 494 322Q536 281 581 318Q612 289 640 316V350Z" fill="${i[0]}"/>
 </svg>`}function hg(n,e){let{path:t,low:i,age:r}=e,s=r===0?k_:D_,o=[],a=!1,c=!1,l=0,h=t.map((A,S)=>{let[C,M]=s[S],[_,w]=s[S+1],L="M"+C+" "+M+"C"+(C+6)+" "+M+" "+(_-6)+" "+w+" "+_+" "+w;return'<path d="'+L+'" stroke="#173a68"/><path d="'+L+'" stroke="#edffff" stroke-dasharray="1 3"/>'}).join("");n.innerHTML=`<section class="flTrip${i?" flStill":""}${r?" flHigher":""}" aria-label="${lt(e.species)}\u2019s flying lesson">
 <div class="flMap" aria-hidden="true">${N_(!!r)}
 <svg class="flTrack" viewBox="0 0 100 100" preserveAspectRatio="none">${h}</svg>
 ${t.map((A,S)=>'<div class="flGate" style="'+zd(s[S+1])+'">'+nt(A)+"<b>"+(S+1)+"</b></div>").join("")}
 <div class="flMount" style="${zd(s[0])}">${e.portrait}</div>
 </div>
 <div class="flBoard">
 <div class="flTip" role="status" aria-live="polite" aria-atomic="true"><small></small><div></div></div>
 <div class="flKeys">${Object.keys(Od).map(A=>'<button type="button" data-flight="'+A+'">'+nt(A)+Od[A]+"</button>").join("")}</div>
 <button type="button" class="flHide" aria-pressed="false"></button>
 </div>
 </section>`;let f=A=>n.querySelector(A),d=f(".flMap"),p=f(".flMount"),y=f(".flHide"),m=Array.from(n.querySelectorAll(".flGate")),g=f(".flTip small"),u=f(".flTip div"),v;function b(A=!1){let S=o.length;d.classList.toggle("flHidden",a),y.setAttribute("aria-pressed",String(a)),y.textContent=a?"Show clues":"Hide clues",m.forEach((C,M)=>{C.classList.toggle("flGold",M===S),C.classList.toggle("flPassed",M<S)}),g.textContent=c?"Perfect landing":(A?"Try again \xB7 ":"")+"Gate "+(S+1)+" of "+t.length,u.textContent=c?"Lesson complete!":a?"Recall the next sign.":"Tap "+Od[t[S]]+" to fly."}function x(){let A=o.length,[S,C]=s[A];if(p.style.left=S+"%",p.style.top=C+"%",i)return;v?.cancel(),v=p.firstElementChild?.animate?.([{transform:"translateY(0)"},{transform:"translateY(-11px)",offset:.52},{transform:"translateY(0)"}],{duration:355,easing:"ease-in-out"});let M=document.createElement("span");M.className="flBurst",M.style.cssText=zd(s[A]);let _=c?16:8;for(let w=0;w<_;w++){let L=document.createElement("i");L.style.cssText="--ray:"+360*w/_+"deg;--reach:"+(c?58+w%3*14:35+w%2*10)+"px",M.append(L)}d.append(M),M.addEventListener("animationend",()=>M.remove(),{once:!0})}function T(A){let S=A.target.closest("button");if(!S||c)return;if(S===y){a=!a,b();return}let C=S.dataset.flight;if(C){if(C!==t[o.length]){b(!0);return}o.push(C),c=o.length===t.length,b(),x(),e.sound(),c&&(d.classList.add("flLanded"),l=window.setTimeout(()=>e.finish([...o]),i?140:880))}}return b(),n.addEventListener("click",T),()=>{c=!0,n.removeEventListener("click",T),clearTimeout(l),v?.cancel()}}var Od,k_,D_,zd,ug=Fe(()=>{Ws();Od={day:"Day",rain:"Rain",dusk:"Sunset",night:"Night"},k_=[[12,52],[36,27],[61,53],[86,31]],D_=[[11,45],[26,26],[41,49],[56,29],[72,51],[88,29]],zd=([n,e])=>"left:"+n+"%;top:"+e+"%"});function pg(n,e){let t=()=>e.log().nursery||fa(),i=B=>t().roster[B-1],r=B=>t().roster.find(G=>G.species===B),s=B=>!!r(B)||Zt(e.log(),B),o=B=>s(B)?lt(B):"Page "+Vd(B),a=B=>n.querySelector("#"+B),c=(B,G={})=>e.event("brood",{action:B,...G}),l=1,h=3,f=0,d=0,p="",y=0,m=!1,g=!1,u=()=>{};function v(){clearInterval(y),u(),u=()=>{}}function b(B,G,ee,q="nest",te=""){v(),e.prepare(),p=q,n.className="nursery",n.setAttribute("aria-label","Starfall Nursery");let H=te?"":'<div class="nestTabs">'+[["nestHome","Nest","nest"],["goals","Discover","goals"],["families","Family","family"]].map(([J,oe,ce])=>'<button id="'+J+'" aria-current="'+(q===ce?"page":"false")+'">'+oe+"</button>").join("")+"</div>";n.innerHTML='<section class="panelhead">'+(te?dn(te,"back","Go back"):"")+"<div><small>"+G+"</small><h2>"+B+"</h2></div>"+dn("close","close","Close nursery")+"</section>"+H+'<div class="nestInner">'+ee+"</div>",n.open?a(te||"close").focus({preventScroll:!0}):n.showModal(),n.scrollTop=0}function x(B){let G=new Set;function ee(q){if(!(r(q)||G.has(q))){for(let te of He[q].parents)ee(te);G.add(q)}}return ee(B),[...G]}function T(){let B=zs(t());B&&([l,h]=B.parents)}function A(){(!i(l)||!i(h))&&(l=1,h=3),!t().goal&&!t().egg&&!Vs(t(),l,h)?.fresh&&T(),m=!1,g=!1,C()}function S(B,G){return'<button id="pair'+G+'" aria-label="Change parent '+G+", "+qi(B)+'">'+Wr(B.species)+"<span>"+qi(B)+'<i aria-hidden="true"></i></span></button>'}function C(){let B=t(),G=B.roster.length-5;if(B.egg){_();return}if(G===Xh.length){I();return}let ee=Vs(B,l,h),q=zs(B),te=B.goal,H=i(l),J=i(h),oe=[H,J].filter(N=>Ut(N).age<2).sort((N,R)=>Ut(R).remaining-Ut(N).remaining)[0],ce=te&&q&&!g,ue=ce?"Tracking "+o(te):G===0?"Your first pairing":"Choose two parents",we=ce?'<div class="pathNotice"><span>'+x(te).length+" to hatch \xB7 Next "+o(q.species)+'</span><button id="unpin">Clear goal</button></div>':"",qe=ee?.species===q?.species,O=ce||m,yt=ee?.fresh?G?"A new egg! Can you guess what\u2019s inside?":"Start with fire and water, or tap a parent to swap.":ee?"You\u2019ve already hatched "+lt(ee.species)+". Choose another pair.":"These two share no recipe. Tap a parent to swap.",Oe=ce&&!qe?"Tap a parent to test your guess.":yt;ce&&qe&&(Oe="This pair follows your clue.");let ke=q&&O?'<p class="recipeHint">'+He[q.species].hint+"</p>":"",Se=Pi("autoPair",nt("compass")+(qe&&q&&!ce?m?"Hide pairing clue":"Read pairing clue":ce?"Show guided pair":"Suggest a pair")),ze=Pi("layEgg",Zs()+"Create egg",!0);(!ee||!ee.fresh||ce&&!qe)&&(ze=""),oe&&(!ce||qe)&&(Oe=qi(oe)+' grows up in <span id="waitTime">'+Qh(Ut(oe).remaining)+"</span>. Only adults can pair.",ze='<button class="wide gold" data-kin="'+oe.id+'">Visit '+qi(oe)+"</button>");let _e=Gd(S(H,"A")+'<span class="crossMark">'+nt("heart")+"</span>"+S(J,"B"),"pairView"),Ye=ce?zs({...B,goal:null}):null,Ht=ce&&Ye&&Ye.species!==q.species&&Ye.parents.every(N=>Ut(i(N)).age===2)?Pi("availablePair","Try another line"):g&&te?Pi("returnGoal","Back to "+o(te)):"",It=B.featured?'<button class="nestPal" data-kin="'+r(B.featured).id+'">'+Yo(B.featured,Ut(r(B.featured)).age)+"<span><small>Island companion</small><b>"+lt(B.featured)+"</b></span>"+nt("next")+"</button>":"";b("Starfall Nursery",G+" / 46 hatched \xB7 "+B.roster.length+" dragons",Zd(_e,"<h3>"+ue+"</h3>"+we+ke+'<p id="pairNote">'+Oe+"</p>"+ze+(ce&&qe&&m?"":Se)+Ht)+It+'<details class="nestHelp"><summary>How breeding works</summary><p>Five adults start your family. Each successful pair has a single recipe. Hatch all 46 species by raising new parents over nine generations. Changing a pair is free.</p><p>Dragons grow while you\u2019re away. Fly with a baby or a young dragon to help it grow faster. Wild trails and your battle team keep their own progress.</p></details>'),oe&&(!ce||qe)&&(y=window.setInterval(()=>{let N=Ut(oe).remaining;N?a("waitTime").textContent=Qh(N):C()},1e3))}function M(B){f=B;let G=t(),ee=f===0?h:l,q=G.roster.filter(H=>H.id!==ee).map(H=>{let{age:J}=Ut(H),oe=Vs(G,H.id,ee),ce=J===2&&oe?.fresh;return{d:H,usable:ce,p:oe,age:J}}).sort((H,J)=>Number(J.usable)-Number(H.usable)||J.age-H.age),te=q.filter(H=>H.usable).length;b("Choose a parent","With "+qi(i(ee)),"<p>"+(te?te+" new "+(te===1?"pairing":"pairings")+" with "+qi(i(ee))+".":"Try changing the other parent for more combinations.")+'</p><div class="nestCards">'+q.map(({d:H,usable:J,p:oe,age:ce})=>'<button data-parent="'+H.id+'" class="'+(J?"viable":"")+'">'+Yo(H.species,ce)+"<b>"+qi(H)+"</b><small>"+(ce!==2?ul[ce]:oe?J?"New pairing":"Hatched":"No recipe")+"</small></button>").join("")+"</div>","selection","nestHome")}function _(B=""){let G=t(),ee=G.egg,q=ee.species,te=ee.stage,H=He[q],J=te===3,oe=ua(q).map((qe,O)=>'<i class="'+(O<te?"done":O===te?"now":"")+'">'+(O<te?nt(dg[qe]):O+1)+"</i>").join(""),ce='<div id="tendEgg">'+Object.keys(Hd).map(qe=>'<button data-care="'+qe+'">'+nt(dg[qe])+"<span>"+Hd[qe]+"</span></button>").join("")+"</div>";J&&(ce=Pi("hatch",Zs()+"Hatch egg",!0));let ue='<p id="careHint" role="status">'+(B||wl(q,te))+"</p>",we='<div class="eggType">'+fg(q)+"<span>"+H.elements[0]+"</span></div>";b("Care for your egg",H.rarity+" \xB7 "+H.elements[0]+" \xB7 "+te+" / 3",Zd(Gd(Wu(q,te,"cayEgg"),"eggView eggPhase"+te)+we,'<div class="eggProgress">'+oe+"</div>"+ue+ce+(J?"":'<button id="careTip">Show next move</button>'))+'<div class="parentsOf">'+ee.parents.map(qe=>'<button data-kin="'+qe+'">'+ma(i(qe).species)+"<span>"+qi(i(qe))+"</span></button>").join("<i>+</i>")+'</div><details class="nestHelp"><summary>Change this egg</summary><p>Returning the egg clears these three care steps. Your dragons stay in the family.</p>'+Pi("releaseEgg","Return egg to the lagoon")+"</details>")}function w(){let B=t(),G=Xh.filter(q=>!r(q)),ee=q=>He[q].parents.every(te=>r(te))?He[q].parents.every(te=>Ut(r(te)).age===2)?"Ready to pair":"Growing":"Find parents";b("Discover","Recipes \xB7 "+G.length+" left","<p>"+(G.length?"Choose a goal. Follow the clues or ask the compass to find the parents.":"All 46 recipes discovered! Meet your dragons in Family.")+'</p><div class="nestCards">'+G.map(q=>'<button data-goal="'+q+'" class="grade'+He[q].tier+(s(q)?"":" unknown")+'"><small class="nnumber">'+Vd(q)+" "+Qd(q)+"</small>"+Wr(q)+"<b>"+(s(q)?lt(q):He[q].elements[0])+"</b><small>"+ee(q)+"</small></button>").join("")+"</div>","goals")}function L(B){if(r(B)){k(r(B).id);return}if(c("goal",{species:B}),m=!1,g=!1,t().egg){_();return}C()}function E(B,G){return'<button class="kinCard" data-kin="'+B.id+'">'+Yo(B.species,Ut(B).age)+"<span><b>"+qi(B)+"</b><small>"+G+"</small></span></button>"}function I(){let B=t(),G=B.roster.length-5,ee=[...B.roster].reverse(),q=ee.filter(H=>Ut(H).age===2).length;b(G===46?"The whole family":G?"Family tree":"Five founders",G+" / 46 hatched \xB7 "+q+" adults",'<div class="kinStats">'+nt(G===46?"crown":"heart")+"<div><b>"+(G===46?"All nine generations!":"Follow a family line")+'</b><p>Tap a dragon to see its parents, offspring and lessons.</p></div></div><div class="kinList">'+ee.map(H=>E(H,H.generation?ul[Ut(H).age]+" \xB7 Gen "+H.generation:"Founder")).join("")+"</div>","family")}function k(B,G=!1,ee=""){let q=t(),te=i(B);if(!te){C();return}d=B;let H=te.species,J=Ut(te),oe=J.age,ce=q.roster.filter(ze=>ze.parents.includes(B)),ue=Zt(e.log(),H),we=Xh.filter(ze=>He[ze].parents.includes(H)&&!r(ze)),qe=q.roster.length===51,O=Gd((G?Wu(H,4,"opened"):"")+'<button id="littleOne" aria-label="Greet '+lt(H)+'">'+Yo(H,oe)+"</button>"+(G?'<div class="hatchGlints" aria-hidden="true">'+Array.from({length:12},(ze,_e)=>'<i style="--angle:'+_e*30+'deg">\u2726</i>').join("")+"</div>":""),"babyView"+(G?" hatched":""))+'<div class="eggType">'+fg(H)+"<span>"+He[H].elements.join(" \xB7 ")+"</span></div>",yt=J.lesson?Pi("lesson",nt("fly")+(oe?"Sunset flight":"First flight"),!0):"",Oe=te.generation?Pi("showBuddy",nt("heart")+(H===q.featured?"Remove from island":"Show on island")):"",ke=(ee?'<p class="lessonWin" role="status">'+ee+"</p>":"")+"<h3>"+ul[oe]+" \xB7 "+Wd(te)+"</h3>"+(oe!==2?'<div class="growthMeter"><i id="growing" style="width:'+100*J.progress+'%"></i></div><p>Adult in <b id="timeLeft">'+Qh(J.remaining)+"</b>. "+(J.lesson?"Fly together to grow faster.":"Growing even while you\u2019re away.")+"</p>":"<p>"+(we.length?we.length+(we.length===1?" new pairing":" new pairings")+" to discover.":"All pairings found.")+"</p>")+yt+Pi("nextEgg",Zs()+(qe?"All 46 hatchlings":q.egg?"Back to egg":"Next pairing"),!yt)+(te.generation&&q.featured===H?Pi("seeBuddy","Visit on Starfall Cay"):""),Se='<section class="pedigree">'+(te.generation?'<h3>Parents</h3><div class="kinList">'+te.parents.map(ze=>E(i(ze),Wd(i(ze)))).join("")+"</div>":"")+(ce.length?'<h3>Offspring</h3><div class="kinList">'+ce.map(ze=>E(ze,Wd(ze))).join("")+"</div>":"")+(we.length?'<h3>Possible offspring</h3><div class="offspring">'+we.map(ze=>'<button data-goal="'+ze+'">'+o(ze)+" "+Qd(ze)+"</button>").join("")+"</div>":"")+Pi("inWild",nt("journal")+(ue?"View field notes":"Find in the wild"))+Oe+"</section>";b(qi(te),G?"Just hatched \xB7 "+(q.roster.length-5)+" / 46":"N\xBA "+Vd(H)+" \xB7 "+ul[oe],Zd(O,ke)+Se,"profile","nestHome"),e.graphics()==="live"&&(u=lg(H,a("littleOne"),e.low(),oe)),oe!==2&&(y=window.setInterval(()=>{let ze=Ut(i(B));if(ze.age!==oe){let _e=n.scrollTop;k(B,!1,lt(H)+" grew up!"),n.scrollTop=_e,e.update();return}a("timeLeft").textContent=Qh(ze.remaining),a("growing").style.width=ze.progress*100+"%"},1e3))}function D(){let B=i(d),G=B.species,ee=Ut(B);if(!ee.lesson){k(d);return}let q=ee.age;b(q?"Sunset flight":"First flight",lt(G)+" \xB7 "+ul[q],'<div id="flightLesson"></div>',"lesson","backBaby"),u=hg(a("flightLesson"),{species:G,age:q,path:Au(G,q),portrait:Yo(G,q),low:e.low(),sound:()=>e.play("gate",G),finish:te=>{if(!n.open||p!=="lesson")return;c("lesson",{species:G,age:q,path:te});let H=Ut(i(d));e.update(),e.play("memory",G),k(d,!1,i(d).lessons!==B.lessons?H.age>q?lt(G)+" grew into "+(H.age===1?"a young dragon!":"an adult!"):"Flight complete \xB7 Growth boosted!":"A birthday during your flight!")}})}function z(B){let G=r(t().featured);if(!G){B.hidden=!0,B.innerHTML="";return}B.innerHTML=Yo(G.species,Ut(G).age),B.setAttribute("aria-label","Visit "+lt(G.species)+" in the nursery")}function U(){e.log().nursery?.featured&&z(document.getElementById("companion"))}function X(){let B=r(t().featured);B?k(B.id):A()}function $(B){let{id:G,dataset:ee}=B;if(G==="nursery")return A(),!0;if(ee.breed)return L(ee.breed),!0;if(!n.open||!n.classList.contains("nursery"))return!1;if(G==="nestHome")C();else if(G==="families")I();else if(G==="goals")w();else if(ee.goal)L(ee.goal);else if(G==="unpin")c("goal",{species:null}),m=!1,g=!1,T(),C();else if(G==="pairA"||G==="pairB")M(+(G==="pairB"));else if(ee.parent)f?h=Number(ee.parent):l=Number(ee.parent),C();else if(G==="autoPair")t().goal&&!g?(m=!0,T()):Vs(t(),l,h)?.species===zs(t())?.species?m=!m:T(),C();else if(G==="availablePair"){let q=zs({...t(),goal:null});q&&([l,h]=q.parents,g=!0,m=!1),C()}else if(G==="returnGoal")g=!1,C();else if(G==="layEgg")c("pair",{a:l,b:h}),e.play("friend",i(l).species),C();else if(G==="careTip"){let q=t().egg;q&&(a("careHint").textContent="Try "+Hd[ua(q.species)[q.stage]]+". "+wl(q.species,q.stage))}else if(ee.care){let{species:q,stage:te}=t().egg;c("tend",{species:q,stage:te,step:ee.care}),t().egg.stage===te?(a("careHint").textContent="Try again. "+wl(q,te),B.classList.add("wrong")):(e.play(ee.care,q),_())}else if(G==="releaseEgg")c("release",{species:t().egg.species}),C();else if(G==="hatch"){let q=t().egg.species;c("hatch",{species:q}),t().egg||(e.play("hatch",q),e.update(),k(t().roster.length,!0))}else if(G==="nextEgg")m=!1,g=!1,t().goal||T(),C();else if(ee.kin)k(Number(ee.kin));else if(G==="lesson")D();else if(G==="backBaby")k(d);else if(G==="showBuddy"){let q=i(d).species;c("feature",{species:t().featured===q?null:q}),e.update(),k(d)}else if(G==="seeBuddy")e.returnToIsland();else if(G==="littleOne")e.play("select",i(d).species),!e.low()&&!B.classList.contains("babyReady")&&B.animate([{translate:"0 0"},{translate:"0 -10px",offset:.43},{translate:"0 0"}],{duration:420});else if(G==="inWild")e.trail(i(d).species);else return!1;return!0}return{open:A,featured:X,stop:v,input:$,companion:z,refreshBuddy:U}}var Xh,ul,Vd,Qd,fg,qi,dg,Hd,Qh,Yo,Gd,Wd,Zd,Pi,mg=Fe(()=>{ns();Eu();Gs();Nd();Ws();Ul();Zu();ag();cg();ug();Xh=tt.filter(n=>He[n].parents.length),ul=["Baby","Young","Adult"],Vd=n=>String(He[n].no).padStart(2,"0"),Qd=n=>'<span class="nstars" aria-hidden="true">'+"\u2726".repeat(He[n].tier+1)+"</span>",fg=n=>'<span class="nrank grade'+He[n].tier+'">'+Qd(n)+" "+He[n].rarity+"</span>",qi=n=>lt(n.species)+(n.species==="ember"?" "+(n.id===1?"I":"II"):""),dg={warm:"day",mist:"rain",sing:"sound",shine:"crown"},Hd={warm:"Warm",mist:"Mist",sing:"Sing",shine:"Shine"},Qh=n=>{let e=Math.ceil(n/1e3),t=Math.ceil(e/60),i=Math.floor(t/60);return e<=0?"Ready":e<180?Math.floor(e/60)+"m "+String(e%60).padStart(2,"0")+"s":i>=24?Math.floor(i/24)+"d "+i%24+"h":i?i+"h "+t%60+"m":t+" min"},Yo=(n,e)=>{let t=Xh.indexOf(n);return e===2||t<0?Wr(n):'<span class="nurMini age'+e+'" aria-hidden="true" style="background-position:'+t%8*100/7+"% "+Math.floor(t/8)*20+'%"></span>'},Gd=(n,e)=>'<div class="nestView '+e+'">'+og()+n+"</div>",Wd=n=>n.generation?"Generation "+n.generation:"Founder",Zd=(n,e)=>'<div class="nestRow"><div class="nestLeft">'+n+'</div><div class="nestRight">'+e+"</div></div>",Pi=(n,e,t=!1)=>'<button id="'+n+'" class="wide'+(t?" gold":"")+'">'+e+"</button>"});var gg,yg=Fe(()=>{gg={width:198,height:170,floor:148,size:166,ids:["ember","brook","fern","voltclaw","ashdrift","cinderwing","duskfire","nightveil","wraith","nightbolt","umbra"],frames:{idle:10,walk:12,flight:12,sleep:6,strike:10,play:10}}});function xg(n){let e=new Kn(1,1,{count:2,samples:2,resolveDepthBuffer:!1}),[t,i]=e.textures;i.generateMipmaps=!0,i.minFilter=Oi;let r={base:{value:t},mask:{value:i},stepUV:{value:new Ze},lod:{value:0}},s=new tn({uniforms:r,depthTest:!1,depthWrite:!1,blending:wi,vertexShader:`
      varying vec2 at;
      void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}
    `,fragmentShader:`
      uniform sampler2D base,mask;
      uniform vec2 stepUV;
      uniform float lod;
      varying vec2 at;
      void main(){
        vec4 actor=texture2D(base,at);
        gl_FragColor=actor;
        if(actor.a>=1.)return;
        vec4 glow=textureLod(mask,at,lod);
        if(glow.a<=0.)return;
        vec4 edge=vec4(0.);
        vec2 d=vec2(1.,0.);
        for(int i=0;i<12;i++){
          vec4 tap=textureLod(mask,at+d*stepUV,0.);
          if(tap.a>edge.a)edge=tap;
          d=mat2(.8660254,.5,-.5,.8660254)*d;
        }
        vec3 ink=edge.a>0.?edge.rgb/edge.a:glow.rgb/glow.a;
        float soft=.63*smoothstep(0.,.36,glow.a);
        float opacity=mix(soft,1.,smoothstep(0.,1.,edge.a));
        gl_FragColor+=vec4(ink,1.)*(1.-actor.a)*opacity;
      }
    `}),o=new Xe(new _i(2,2),s);return o.frustumCulled=!1,{render(a,c,l,h,f){e.setSize(l,h),n.setRenderTarget(e),n.render(a,c),n.setRenderTarget(null);let d=2.15*f;r.stepUV.value.set(d/l,d/h),r.lod.value=Math.max(0,Math.log2(3.7*d)),n.render(o,c)},dispose(){o.geometry.dispose(),s.dispose(),e.dispose()}}}function vg(n,e){let t=new Map,i=document.createElement("canvas"),r=i.getContext("2d");function s(a,c,l,h,f,d){let p=Math.min(6,Math.max(1.5,Math.round(4.3/d)*.5)),y=[c,l,h,f,p].join("/"),m=t.get(y);if(m)return t.delete(y),t.set(y,m),m;let g=Math.ceil(p*3.5),u=document.createElement("canvas");u.width=n+2*g,u.height=e+2*g,i.width!==u.width&&(i.width=u.width,i.height=u.height),r.globalCompositeOperation="source-over",r.clearRect(0,0,i.width,i.height);for(let x=0;x<16;x++){let T=x*Math.PI/8;r.drawImage(a,l*n,h*e,n,e,g+p*Math.cos(T),g+p*Math.sin(T),n,e)}r.globalCompositeOperation="source-in",r.fillStyle=f,r.fillRect(0,0,i.width,i.height);let v=u.getContext("2d");v.shadowColor=f,v.shadowBlur=p*2.5,v.drawImage(i,0,0);let b={image:u,pad:g};if(t.size>=64){let x=t.keys().next().value;t.get(x).image.width=0,t.delete(x)}return t.set(y,b),b}function o(){for(let{image:a}of t.values())a.width=0;t.clear(),i.width=0}return{get:s,clear:o}}var bg=Fe(()=>{xn()});function U_(n){return new tn({side:bt,vertexColors:!0,uniforms:{sleeping:{value:!1},joints:{value:new Float32Array(Xd*16)},facing:{value:1},rim:{value:new dt}},vertexShader:`
      uniform bool sleeping;
      uniform mat4 joints[${Xd}];
      uniform float facing;
      attribute vec2 pivot;
      varying vec3 pigment;
      varying vec3 normalView;
      varying float gloss;
      void main(){
        mat4 joint=joints[int(pivot.x+.5)];
        gl_Position=projectionMatrix*modelViewMatrix*joint*vec4(position,1.);
        normalView=normalMatrix*mat3(joint)*normal;
        normalView.x*=facing;
        pigment=color;
        gloss=pivot.y*0.01-0.005;
        // Flattened pupils keep a dark lid line even at extreme zoom.
        if(pivot.y==1.0){
          gloss=-.005;
          if(sleeping)pigment=vec3(.031,.011,.015);
        }
      }
    `,fragmentShader:`
      ${n?"":"layout(location=1) out vec4 silhouette; uniform vec4 rim;"}
      varying vec3 pigment;
      varying vec3 normalView;
      varying float gloss;
      void main(){
        vec3 n=normalize(normalView);
        if(n.z<0.)n=-n;
        vec3 sun=normalize(vec3(-.50,.83,.62));
        vec3 halfVec=normalize(sun+vec3(0.,0.,1.));
        float high=smoothstep(-.14,.93,dot(n,sun));
        float kick=max(0.,dot(n,vec3(.49,.57,-.66)));
        float edge=pow(1.-min(n.z,1.),4.)*smoothstep(-.45,.82,n.y-.39*n.x);
        vec3 sky=mix(vec3(.22,.24,.39),vec3(.59,.62,.70),.5+.5*n.y);
        vec3 light=sky+vec3(.72,.63,.5)*high+vec3(1.,.84,.65)*kick;
        float spec=gloss*pow(max(0.,dot(n,halfVec)),31.);
        vec3 lit=pigment*light+spec+vec3(.68,.60,.52)*edge;
        gl_FragColor=vec4(gloss<0.?pigment:lit,1.);
        gl_FragColor=sRGBTransferOETF(gl_FragColor);
        ${n?"":"silhouette=rim;"}
      }
    `})}function B_(n){let e=l=>n.root.getObjectByName(l),t=e("Head"),i=e("Tail swivel"),r=e("Breast and neck"),s=e("Neck"),o=[e("Left wing"),e("Right wing")],a=[e("Left eyelid"),e("Right eyelid")],c=["Front L","Front R","Hind L","Hind R"].map((l,h)=>{let f=e(l+" upper"),d=e(l+" shank"),p=e(l+" paw"),{x:y,y:m}=d.position,{x:g,y:u}=p.position,v=Math.hypot(y,m),b=Math.hypot(g,u),x=y+g+(h<2?.5:.22);return T=>{f.position.y=h<2?2.048:1.89;let A=m+u+T,S=Math.hypot(x,A),C=Math.atan2(A,x)-Math.acos(Math.min(1,Math.max(-1,(v*v+S*S-b*b)/(2*v*S)))),M=Math.atan2(A-v*Math.sin(C),x-v*Math.cos(C));f.rotation.z=C-Math.atan2(m,y),d.rotation.z=M-Math.atan2(u,g)-f.rotation.z,p.rotation.z=-f.rotation.z-d.rotation.z}});return({pose:l,p:h})=>{let f=l==="play"?"strike":l==="sleep"?"idle":l;n.root.position.y=0,n.pose(f,zo[f]*h,h);let d=Math.sin(Math.PI*2*h);if(l==="flight"){let p=.26*(Math.sin(2*Math.PI*h-.3)-1);o[0].rotation.x-=p,o[1].rotation.x+=p}else if(l==="sleep"){let p=.77-.021*d;n.root.position.y=-p;for(let y of c)y(p);r.scale.y*=.81,s.position.y-=.31,t.rotation.z=-.73+.032*d,t.rotation.y=-.34+.023*d;for(let y of a)y.scale.y=.19;for(let y of o)y.rotation.z+=.14;i.rotation.z+=.16}else if(l==="play"){let p=Math.sin(Math.PI*h)**2;t.rotation.z+=.42*p,t.rotation.y-=.18*p,o.forEach((y,m)=>{y.rotation.x+=(m?1:-1)*.34*p*Math.sin(Math.PI*4*h)}),i.rotation.z-=.18*p}}}function O_(n){let e=Oo(n,!0),t=B_(e),i=[],r=0,s=0;if(e.root.traverseVisible(m=>{if(!(m instanceof Xe))return;i.push(m);let g=m.geometry,u=g.attributes.position.count;r+=u,s+=g.index?.count??u}),i.length>Xd)throw Error("Too many animated parts in "+n);let o=new gt,a=new Ot(new Float32Array(3*r),3),c=new Ot(new Float32Array(3*r),3),l=new Ot(new Float32Array(3*r),3),h=new Ot(new Uint8Array(2*r),2),f=new(r>=65536?Uint32Array:Uint16Array)(s),d=new gt,p=0,y=0;return i.forEach((m,g)=>{let u=m.geometry,v=u.attributes,b=v.position.count;a.array.set(v.position.array,p*3),c.array.set(v.normal.array,p*3),l.array.set(v.color.array,p*3);let x=m.material,T=m.name.startsWith("Amber iris")?1:x.isMeshStandardMaterial?x.roughness<.45?19:3:0;for(let A=0;A<b;A++)h.setXY(p+A,g,T);for(let A=0;A<(u.index?.count??b);A++)f[y++]=p+(u.index?u.index.getX(A):A);p+=b,m.geometry=d}),o.setAttribute("position",a),o.setAttribute("normal",c),o.setAttribute("color",l),o.setAttribute("pivot",h),o.setIndex(new Ot(f,1)),{geo:o,pose(m,g){t(m),e.root.updateMatrixWorld(!0);for(let u=0;u<i.length;u++)i[u].matrixWorld.toArray(g,u*16)}}}function z_(n,e=!1,t=!1){let i={alpha:!0,antialias:e,depth:e,powerPreference:"low-power",preserveDrawingBuffer:!0},r=n.getContext("webgl2",i);if(!r)throw Error("WebGL2 unavailable");if(t){let m=r.getExtension("WEBGL_debug_renderer_info");if(m&&/swiftshader|llvmpipe|software rasterizer/i.test(r.getParameter(m.UNMASKED_RENDERER_WEBGL)))throw r.getExtension("WEBGL_lose_context")?.loseContext(),Error("Use the baked poses on software graphics")}let s=new Br({canvas:n,context:r,...i}),o=new Mi(0,1,1,0,.1,3e4);o.position.z=16e3;let a=new fr,c=e?null:xg(s),l=new Map,h=[],f=new mt,d=new mt().makeRotationX(15*_g);function p(m,g,u,v){let b=Math.round(m*u),x=Math.round(g*u);(n.width!==b||n.height!==x)&&s.setSize(b,x,!1),o.top=g,o.right=m,o.updateProjectionMatrix();for(let T=v.length;T<h.length;T++)h[T].visible=!1;v.forEach((T,A)=>{let{id:S,dir:C,tilt:M=0,x:_,y:w}=T;l.has(S)||l.set(S,O_(S));let L=l.get(S),E=h[A];E||(E=new Xe(L.geo,U_(e)),E.frustumCulled=!1,E.matrixAutoUpdate=!1,a.add(E),h.push(E)),E.visible=!0,E.geometry=L.geo;let I=E.material.uniforms;if(I.facing.value=C,I.sleeping.value=T.pose==="sleep",T.highlight){let D=parseInt(T.highlight.slice(1),16);I.rim.value.set((D>>16)/255,(D>>8&255)/255,(D&255)/255,1)}else I.rim.value.set(0,0,0,0);L.pose(T,I.joints.value);let k=T.w/F_;E.matrix.makeRotationZ(-M).multiply(f.makeScale(C*k,k,k)).multiply(d).multiply(f.makeRotationY(-27*_g)).setPosition(_,g-w,A*1024),E.matrixWorldNeedsUpdate=!0}),c?c.render(a,o,b,x,u):s.render(a,o)}function y(){c?.dispose();for(let m of h)m.material.dispose();for(let m of l.values())m.geo.dispose();h.length=0,l.clear(),a.clear(),s.dispose()}return{render:p,dispose:y}}async function V_(n){let e=n.getContext("2d");if(!e)throw Error("Expected a fresh canvas for sprites");let{width:t,height:i,floor:r,size:s,ids:o,frames:a}=gg,c={};await Promise.all(Object.entries(a).map(async([f,d])=>{let p=new Image;if(p.src="flock-"+f+".webp",await p.decode(),p.width!==t*Number(d)||p.height!==i*o.length)throw Error("Mismatched world sprite cells in "+f);c[f]=p}));let l=vg(t,i);function h(f,d,p,y){(n.width!==Math.round(f*p)||n.height!==Math.round(d*p))&&(n.width=Math.round(f*p),n.height=Math.round(d*p)),e.resetTransform(),e.clearRect(0,0,n.width,n.height);let m=y.map(({id:g,pose:u,p:v,w:b,tilt:x=0,dir:T,x:A,y:S,highlight:C})=>{let M=o.indexOf(g);if(M===-1)throw Error("Unknown guest "+g);let _=Math.round((v-Math.floor(v))*a[u])%a[u],w=b/s,L=w*Math.cos(x),E=w*Math.sin(x),I=()=>e.setTransform(L*T*p,E*T*p,-E*p,L*p,A*p,S*p);if(C){let{image:k,pad:D}=l.get(c[u],u,_,M,C,w);I(),e.drawImage(k,-t/2-D,-r-D)}return{at:I,pose:u,row:M,col:_}});for(let{at:g,pose:u,row:v,col:b}of m)g(),e.drawImage(c[u],b*t,v*i,t,i,-t/2,-r,t,i)}return{render:h,dispose(){l.clear();for(let f of Object.values(c))f.removeAttribute("src")}}}async function Mg(n,e,t=!1){return e?V_(n):z_(n,!1,t)}var _g,F_,Xd,wg=Fe(()=>{xn();Gh();Wh();yg();bg();_g=Math.PI/180,F_=6.45,Xd=32});function H_(n,e,t){let i=n.createGain();i.gain.value=0,i.gain.setTargetAtTime(.85,n.currentTime,.023),i.connect(n.destination);let r=n.createBuffer(1,Math.ceil(n.sampleRate*2.7),n.sampleRate),s=r.getChannelData(0);for(let S=0;S<s.length;S++)s[S]=Math.random()*2-1;let o=n.createStereoPanner?.(),a=n.createStereoPanner?.();o&&a&&(o.pan.value=-.68,a.pan.value=.68,o.connect(i),a.connect(i));let c=[];function l(S){let C=n.createBufferSource(),M=n.createBiquadFilter(),_=n.createBiquadFilter(),w=n.createGain();if(C.buffer=r,C.loop=!0,M.type="highpass",M.frequency.value=S?96:460,_.type="lowpass",_.frequency.value=S<0?820:S>0?1130:4400,M.Q.value=_.Q.value=.58,w.gain.value=S?.036:t*.037,C.connect(M).connect(_).connect(w).connect((S<0?o:S>0?a:null)??i),C.start(0,vr(0,2.6)),c.push(C),S){let L=n.createOscillator(),E=n.createGain();L.frequency.value=S<0?.11:.076,E.gain.value=S*.022,L.connect(E).connect(w.gain),L.start(),c.push(L)}return w.gain}l(-1),l(1);let h=l(0);function f(S,C,M,_,w,L="sine",E=i,I=.012){let k=n.currentTime+M,D=n.createGain();D.gain.setValueAtTime(0,k),D.gain.linearRampToValueAtTime(w,k+I),D.gain.exponentialRampToValueAtTime(w*.001,k+_),D.connect(E);function z(U){U.setValueAtTime(S,k),U.exponentialRampToValueAtTime(C,k+_*.61)}if(L==="air"){let U=n.createBufferSource(),X=n.createBiquadFilter();X.type="bandpass",X.Q.value=.78,z(X.frequency),U.buffer=r,U.connect(X).connect(D),U.start(k,vr(0,1.7)),U.stop(k+_)}else{let U=n.createOscillator();U.type=L,z(U.frequency),U.connect(D),U.start(k),U.stop(k+_)}}function d(S,C,M,_,w){f(S*1.004,S,C,M,_,"sine",w),f(S*2.02,S*2,C,M*.43,_*.21,"sine",w)}let p=n.currentTime+vr(1.2,3.8),y=n.currentTime+vr(11,23),m=-1,g=-1,u=-1,v=-1,b=-1;function x(S,C){let M=n.currentTime;if(C!==t&&(t=C,h.setTargetAtTime(C*.037,M,.38)),M>=p){let _=Math.random()<.5?o:a,w=(1-.72*C)*.011;if(S>.55){let L=vr(2700,3250);for(let E=0;E<6;E++)f(L,L*1.04,E*.068+(E>=3?.17:0),.062,w*.42,"sine",_)}else{let L=vr(1240,1690);f(L,L*1.56,0,.19,w,"sine",_,.055),f(L*1.31,L*.78,.174,.22,w*.86,"sine",_,.034),Math.random()<.55&&f(L*.9,L*1.2,.53,.17,w*.49,"sine",_,.04)}p=M+vr(4,11)+t*6}M>=y&&M-g>2&&M-u>2&&((S>.55?[494,740,587]:[587,880,659]).forEach((w,L)=>d(w,L*vr(.28,.44),1.65,.016-L*.002,L===1?a:o)),y=M+vr(21,44))}function T(S,C){let M=n.currentTime;if(S==="tap"){if(M-m<.075)return;m=M,f(620,815,0,.097,.075);return}let[_,w,L]=qh[C]||qh.ember;if(S==="hatch"){if(M-b<.48)return;b=M;for(let I of[0,.063])f(3100,660,I,.066,.108,"air",i,.002),f(760,245,I,.048,.04,"triangle",i,.003);f(w*.75,L,.105,.14,.047),[_,w,L,L*1.5].forEach((I,k)=>d(I,.18+.096*k,.54+k*.095,.072));return}if(S==="warm"||S==="mist"||S==="sing"||S==="shine"||S==="gate"){if(M-v<.046)return;v=g=M,S==="warm"?(f(245,1080,0,.34,.085,"air",i,.053),f(_*.6,_,.018,.39,.087,"triangle",i,.041)):S==="mist"?(f(2600,1300,0,.3,.077,"air",i,.036),f(w,w*2,.04,.11,.051),f(L,L*1.7,.122,.105,.044)):S==="sing"?(f(_*.95,_,.016,.24,.075),f(_,w,.116,.28,.062),f(L,L*1.014,.206,.285,.06)):S==="shine"?(d(w*1.5,.012,.28,.054),d(L*2,.084,.39,.048)):d(L,.012,.185,.064);return}if(S==="friend"||S==="memory"||S==="beacon"){if(M-u<.35)return;u=M,(S==="beacon"?[294,440,587,740,880,1175]:S==="memory"?[_,w,L,L*1.5]:[_,w,L]).forEach((I,k)=>d(I,.06+k*.136,.85,.094-k*.006));return}if(!(M-g<.092))if(g=M,S==="fly"){for(let E of[0,.36,.73])f(260,1640,E,.39,.17,"air",i,.132);d(w,.16,.42,.065),d(L,.42,.6,.075)}else if(S==="feed"){for(let E of[0,.14])f(325,130,E,.125,.087,"triangle"),f(1130,470,E,.1,.085,"air");f(_,w,.32,.28,.081)}else{let E=C==="voltclaw"||C==="nightbolt",I=C==="nightveil"||C==="wraith"||C==="umbra",k=E?.081:I?.15:.116;(S==="play"?[w,_,L,L*1.5]:[_,w,L]).forEach((z,U)=>{f(z*(E?1.23:.935),z,U*k,k*2.5,.088,I?"sine":"triangle"),f(z*2,z*2.03,U*k,k*2.1,.023)}),I?f(L*.5,L*.5,.15,.59,.06,"sine",i,.093):C==="brook"?f(_,_*2,.24,.18,.066):C==="fern"?f(490,170,.09,.21,.14,"air"):f(400,E?3300:1400,0,.36,.082,"air",i,.052)}}function A(){let S=n.currentTime;i.gain.setTargetAtTime(0,S,.003);for(let C of c)C.stop(S+.025);setTimeout(()=>i.disconnect(),33)}return{weather:x,play:T,hush:A}}function Tg(){let n,e,t=0,i=0,r=!1;function s(l){if(!r)try{if(!l){if(!e)return;e.hush(),e=void 0;let h=n;setTimeout(()=>{!e&&h?.state==="running"&&h.suspend().catch(()=>{})},35);return}if(!n||n.state==="closed"){let h=window.AudioContext||window.webkitAudioContext;if(!h)return;n=new h,e=void 0}n.state!=="running"&&n.resume().catch(()=>{}),e??(e=H_(n,t,i))}catch{e=void 0}}function o(l,h){t=Sg(l),i=Sg(h),n?.state==="running"&&e?.weather(t,i)}function a(l,h="ember"){n?.state==="running"&&e?.play(l,h)}function c(){if(r)return;s(!1),r=!0;let l=n;n=void 0,l&&l.state!=="closed"&&setTimeout(()=>l.close().catch(()=>{}),39)}return{enable:s,weather:o,play:a,dispose:c}}var qh,qd,Sg,vr,Ag=Fe(()=>{ns();qh={ember:[294,440,587],brook:[440,494,659],fern:[196,294,247],voltclaw:[587,880,740],ashdrift:[330,294,440],cinderwing:[392,494,784],duskfire:[220,165,330],nightveil:[247,370,294],wraith:[370,659,494],nightbolt:[494,370,740],umbra:[147,294,220]},qd=[220,247,294,330,370,440,494,587,659,740,880,988,1175];tt.forEach((n,e)=>{if(qh[n])return;let t=e%6,i=Math.floor(e/6);qh[n]=[qd[t],qd[t+1+i%3],qd[t+4+Math.floor(i/3)]]});Sg=n=>Math.min(1,Math.max(0,n||0)),vr=(n,e)=>n+(e-n)*Math.random()});function Ii(n,e,t,i,r,s){return Object.freeze({id:n,x:e,y:t,w:i,dir:r,kind:s})}function Pg(n,e){n.pose="play",n.p=e;let t=Cs(jh*Jh((e-.14)/.73))**2;n.lift=n.w*.103*t,n.tilt=-n.dir*.068*Cs(fl*e)*t,n.status="Playing"}function W_(n,e,t){let i=Rs[n],[r,s,o,a,c,l,h,f]=$h[n],d=Ls((e+s)/r)*r,p=Rg.has(i.id),y={...i,pose:"idle",p:Ls(e/3+n*.382),lift:0,tilt:0,status:t?p?"On night watch":"Resting":h};function m(g,u,v,b,x,T){let A=Jh((d-g)/u),S=Ps(A);y.x+=i.dir*Zn(v,b,S),y.y+=Zn(x,T,S)+l*.5*Cs(jh*S),y.dir=i.dir*Math.sign(b-v),A>0&&A<1&&(y.pose="walk",y.p=Ls(S*Lg(1,Math.round(Math.abs(b-v)/(.178*i.w)))),y.status=f)}if(d<8+c){m(.3+c,1.55,0,o,0,l);let g=d-(3.1+c);g>=0&&g<1.2&&Pg(y,g/1.2)}else if(d<r-4){m(8.32+c,3.5,o,-a,l,-l*.5);let g=13.1+c;(t?!p:(Yd((e+s)/r)+n)%4===0)&&d>=g&&d<r-5&&(y.pose="sleep",y.p=Ls((d-g)/4),y.status="Napping")}else m(r-3.8,2.25,-a,0,-l*.5,0);return y}function Cg(n,e,t,i,r=1){let s=Rs[e],[,,,,,,,,o,a,c]=$h[e],l=Cs(jh*t)**2,h=Ps($o(t,1-t)*4)*r,f=l**.78,d=Ls(i/1.35);n.x=Zn(n.x,s.x+a*f,h),n.y=Zn(n.y,s.y+f*(20+24*Cs(fl*t)),h),n.lift=Zn(n.lift,f*(c+20+24*Cs(fl*t)+5*G_(fl*d)),h),n.tilt=Zn(n.tilt,-Math.sign(a)*.138*Cs(fl*t)*f,h),n.dir=Math.sign(a)*(t<.5?1:-1),n.pose="flight",n.p=d,n.status=o}function Z_(n,e){let t=n[6];if(t.lift<25)return;let i=Ps((t.lift-25)/128);for(let r=0;r<4;r++){let s=n[r],o=Math.sign(Rs[r].x);s.x=Zn(s.x,o*(r===1||r===2?202:338),i),r!==e&&i>0&&i<1&&s.pose!=="play"&&(s.pose="walk",s.p=Ls(3*i),s.dir=o*(t.dir===1?1:-1),s.status="Following the flock")}}function Yh(n){let e=Yd((n-6)/19),t=n-6-e*19;return{index:t<Ig?Q_[(e%11+11)%11]:-1,seconds:t}}function q_(n,e,t){let{age:i,duration:r}=e,s=$o(.95,r*.21),o=l=>{let{index:h}=Yh(l);return h!==-1&&h!==t?s:0},a=o(n-i),c=r-o(n-i+r);return{phase:Jh((i-a)/(c-a)),remaining:i<a?1-Ps(i/a):i>c?Ps((i-c)/(r-c)):0}}function kg(n,e={}){Number.isFinite(n)||(n=0);let{night:t=!1,rain:i=!1,low:r=!1,action:s}=e,o=s&&X_.has(s.pose)&&Number.isFinite(s.age)&&Number.isFinite(s.duration)&&s.age>=0&&s.age<s.duration?Rs.findIndex(f=>f.id===s.id):-1,{index:a,seconds:c}=Yh(n),l=o>=0&&s.pose==="flight"?q_(n,s,o):null,h=Rs.map((f,d)=>{if(r){let T=o===d?s.pose:t&&!Rg.has(f.id)?"sleep":"idle",A={idle:0,sleep:.18,play:.41,strike:.59,flight:.88}[T],C={idle:i?Eg[f.id]:t?"On night watch":$h[d][6],sleep:"Napping",play:"Playing",strike:"Practising",flight:$h[d][8]}[T];return{...f,pose:T,p:A,status:C,lift:0,tilt:0}}let p=W_(d,n,t);if(i&&p.pose==="idle"&&(p.status=Eg[f.id]),d===a){let T=l&&d!==o?l.remaining:1;T>0&&Cg(p,d,c/Ig,c,T)}if(o!==d)return p;if(l)return l.remaining>0?p.status=l.phase===0?"Taking off":"Landing":Cg(p,d,l.phase,s.age),p;let y=n-s.age,m=Yh(y).index===d||Yh(y+s.duration).index===d,g=m?0:Ps($o(s.age,s.duration-s.age)/$o(.58,s.duration*.35)),u=s.from;!m&&u?.id===f.id&&u.pose!=="flight"&&Number.isFinite(u.x)&&Number.isFinite(u.y)&&(p.x=Zn(p.x,u.x,g),p.y=Zn(p.y,u.y,g),(u.dir===1||u.dir===-1)&&(p.dir=u.dir));let v=s.age/s.duration,b=p.lift*(1-g),x=p.tilt*(1-g);return s.pose==="play"?(Pg(p,v),p.lift+=b,p.tilt+=x):(p.lift=b,p.tilt=x,p.pose=s.pose,p.p=s.pose==="sleep"?Ls(s.age/4):v,p.status=s.pose==="sleep"?"Napping":"Practising"),p});if(!r&&o>=0){let f=s.from,d=h[o];if(f?.id===d.id&&(f.pose==="flight"||f.lift>0)&&[f.x,f.y,f.lift,f.tilt].every(Number.isFinite)){let p=Ps(s.age/$o(.78,s.duration*.65));d.x=Zn(f.x,d.x,p),d.y=Zn(f.y,d.y,p),d.lift=Zn(f.lift,d.lift,p),d.tilt=Zn(f.tilt,d.tilt,p)}}return Z_(h,o),h}var Rs,$h,Cs,G_,jh,$o,Lg,Yd,Ls,Zn,Jh,Ps,fl,Rg,Eg,Q_,Ig,X_,Dg=Fe(()=>{Rs=Object.freeze([Ii("ashdrift",-310,-42,130,1,"fire"),Ii("cinderwing",-105,-64,149,-1,"fire"),Ii("brook",109,-69,158,1,"tide"),Ii("nightveil",312,-43,133,-1,"star"),Ii("fern",-221,100,164,1,"grove"),Ii("voltclaw",221,102,163,-1,"star"),Ii("ember",0,155,234,1,"fire"),Ii("duskfire",-329,241,152,1,"fire"),Ii("nightbolt",332,242,153,-1,"star"),Ii("wraith",-145,315,149,-1,"tide"),Ii("umbra",148,322,180,1,"star")]),$h=[[31,1,32,17,0,4,"Watching the embers","Following sparks","Riding the smoke",-55,46],[31,1,26,20,.6,6,"Warming up","Exploring","Circling the falls",91,150],[37,17,24,25,.6,2,"Listening to water","Following ripples","Skimming the pool",-91,149],[37,17,32,16,0,7,"On lookout","Patrolling","Gliding over the reef",69,42],[29,7,16,33,0,-4,"Sunbathing","Foraging","Gliding over flowers",14,28],[29,7,16,33,.6,-2,"Gathering sparks","Chasing sparks","Darting about",-20,27],[24,0,16,16,.3,-8,"Watching the flock","Exploring","Soaring over the pool",15,283],[33,11,18,20,.6,8,"Basking","Searching the shore","Riding a thermal",-145,22],[41,26,15,16,0,10,"On lookout","Patrolling","Banking by the shore",134,26],[33,11,18,42,0,-8,"Daydreaming","Following the mist","Drifting on a breeze",-24,44],[41,26,14,39,.6,-8,"Watching the tide","Inspecting the beach","Surveying the bay",22,44]],{sin:Cs,cos:G_,PI:jh,min:$o,max:Lg,floor:Yd}=Math,Ls=n=>n-Yd(n),Zn=(n,e,t)=>n+(e-n)*t,Jh=n=>$o(1,Lg(0,n)),Ps=n=>{let e=Jh(n);return e*e*(3-2*e)},fl=2*jh,Rg=new Set(["nightveil","nightbolt","umbra","wraith"]),Eg={ashdrift:"Watching the mist",cinderwing:"Chasing steam",brook:"Catching raindrops",nightveil:"Listening to rain",fern:"Drinking from leaves",voltclaw:"Watching the storm",ember:"Keeping warm",duskfire:"Warming up",nightbolt:"Listening for thunder",wraith:"Blending into mist",umbra:"Watching the clouds"};Q_=[2,7,5,1,10,0,6,8,4,3,9],Ig=8.1,X_=new Set(["flight","play","sleep","strike"])});function jo(n,e){let t=e>n,i=Math.max(.145,Math.min((n-8)/1470,(e-(t?148:72))/1110)),r=Math.max(i,Math.min(n/(t?1150:1390),t?e/1300:(e-76)/925));return{fit:i,start:r,max:Math.max(1.65,Math.min(n,e)/245),x:n*.5,y:e*(t?.48:.47)}}function Zr(n,e,t,i=!1){let r=jo(e,t),s=cn(n.z,r.fit,r.max),o=Math.max(0,810-e*.38/s),a=Math.max(0,665-t*.3/s);return{x:cn(n.x,-o,o),y:cn(n.y,-a,a),z:s}}function Ng(n,e){let t=new Map,i=!1,r,s,o,a,c=([p,y])=>Math.max(12,Math.hypot(p.x-y.x,p.y-y.y)),l=([p,y])=>y?{x:(p.x+y.x)/2,y:(p.y+y.y)/2}:p;function h(){o=[...t.values()],r=l(o),s={...e.camera()}}let f=p=>({x:p.clientX,y:p.clientY});n.addEventListener("pointerdown",p=>{p.button===0&&(t.size||(i=!1,a=p.target.closest("button"),e.unlock()),t.set(p.pointerId,f(p)),t.size>1&&(i=!0),n.setPointerCapture(p.pointerId),h())}),n.addEventListener("pointermove",p=>{if(!t.has(p.pointerId))return;t.set(p.pointerId,f(p));let y=[...t.values()],m=l(y),g=m.x-r.x,u=m.y-r.y;if(!i&&Math.hypot(g,u)<7)return;i=!0;let v=jo(innerWidth,innerHeight),b=cn(s.z*(y.length<2?1:c(y)/c(o)),v.fit,v.max);e.move({x:s.x+(r.x-v.x)/s.z-(m.x-v.x)/b,y:s.y+(r.y-v.y)/s.z-(m.y-v.y)/b,z:b})});function d(p){if(t.delete(p.pointerId)){if(p.type!=="pointerup"&&(i=!0),t.size){h();return}i||e.tap(a,p.clientX,p.clientY),a=null}}for(let p of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(p,d);n.addEventListener("click",p=>{!p.detail&&!p.pointerType&&p.target.closest("button")&&e.tap(p.target.closest("button"))}),n.addEventListener("wheel",p=>{p.preventDefault();let y=jo(innerWidth,innerHeight),m=e.camera(),g=cn(m.z*Math.exp(-p.deltaY*.0017),y.fit,y.max);e.move({x:m.x+(p.clientX-y.x)*(1/m.z-1/g),y:m.y+(p.clientY-y.y)*(1/m.z-1/g),z:g})},{passive:!1}),window.addEventListener("blur",()=>{i=!0,t.clear()})}var cn,Fg=Fe(()=>{cn=(n,e,t)=>Math.max(e,Math.min(t,n))});var Jo,$d,jd=Fe(()=>{Jo={fire:[-350,-196],tide:[350,-196],grove:[-468,95],star:[468,95]},$d={beach:[-113,415],west:[-489,221],east:[493,222]}});function ot(n,e,t,i,r,s=1,o=i,a=0){n.fillStyle=r,n.globalAlpha=s,n.beginPath(),n.ellipse(e,t,i,o,a,0,Ko),n.fill()}function Dn(n,e,t,i,r,s){if(s<.01)return;let o=n.createRadialGradient(e,t,0,e,t,i);o.addColorStop(0,r),o.addColorStop(.32,r+"9b"),o.addColorStop(1,r+"00"),n.globalAlpha=s,n.fillStyle=o,n.fillRect(e-i,t-i,i*2,i*2)}function Qr(n,e,t,i,r,s=ks){n.globalAlpha=r,n.fillStyle=s,n.beginPath(),n.moveTo(e,t-i*1.3),n.quadraticCurveTo(e+i*.09,t-i*.1,e+i,t),n.quadraticCurveTo(e+i*.09,t+i*.1,e,t+i*1.3),n.quadraticCurveTo(e-i*.09,t+i*.1,e-i,t),n.quadraticCurveTo(e-i*.09,t-i*.1,e,t-i*1.3),n.fill()}function ep(n,e,t,i,r,s,o,a,c){n.beginPath(),n.ellipse(e,t,i,r,0,o,a),n.globalAlpha=s,n.strokeStyle=Xr,n.lineWidth=c,n.stroke()}function j_(n,e,t){let{rain:i,night:r,dusk:s}=t;for(let o=0;o<2;o++){let a=o?-332:-432,c=o?-246:-350,l=o?53:38,h=o?68:47,f=.55*r+.24*s;Dn(n,0,c,h*1.23,"#46ffff",f*.66);for(let d=0;d<15;d++){let p=En(e*(.94+d%6*.095)+d*.418+o*.2),y=.6*p+.4*p*p,m=(d-7)/7.35,g=(l+(h-l)*y*y*(3-2*y))*m+1.7*Je(p*4+d*.8),u=a+(c-a)*y,v=d%3===0?3.1:1.3,b=Kd(u-a,(18+8*Jt(d))*p+9);n.fillStyle=d%4===0?"#22fcd7":"#edffff",n.globalAlpha=Je(p*Nn)*(.38+f*.46+i*.18),n.beginPath(),n.moveTo(g-m*3,u-b),n.lineTo(g+v,u-2),n.lineTo(g,u+2),n.lineTo(g-v,u-6),n.fill()}for(let d=0;d<12;d++){let p=(d-5.5)/5.7,y=En(e*.92+d*.737),m=(8+5*Je(d*4.9))*(1+y);ot(n,p*(h-6+y*8),c+2+Je(d*1.8)*5-y*6,m,Xr,.56*Je(Nn*y),m*.76)}for(let d=0;d<(i>.4?24:17);d++){let p=En(e*(.95+.6*En(d*.832))+d*.607),y=(En(d*.38)-.5)*1.76*(h+30*p),m=c+6-4*p*(1-p)*(13+16*En(d*.433));ot(n,y,m,1.3+1.42*En(d*.47),"#f8ffff",.88*Je(Nn*p))}}for(let o=0;o<4;o++){let a=En(e*.42+o*.25);ep(n,0,-228,28+82*a,7+29*a,(1-a)*.76,.38+a,.8*Nn+a*.2,1.6)}for(let o=0;o<(i>.08?20:5);o++){let a=En(o*.712+e*(o<5?.5:1.5)),c=87*Je(o*12.27),l=-204+27*Jt(o*2.063);o<5?Qr(n,c,l,5*Je(Nn*a),.86*Je(Nn*a),Xr):ep(n,c,l,14*a,5*a,i*(1-a),0,Ko,1.5)}}function Kh(n,e,t,i,r){Dn(n,e,t,29,i,.18+r*.5),ot(n,e,t,5.5,i,r*.92,5.8),ot(n,e-1,t-1,3,ks,r*.93,4.2)}function J_(n,e,t,i){for(let[o,[a,c]]of Object.entries(Jo)){if(!i(a,c,110,56))continue;let l=a>0?-1:1,h=$_[o],f=o==="fire"||o==="star"?48:o==="grove"?41:43;for(let p of[-1,1])Kh(n,a+l*10+p*f,c+12-p*l*4,h,t);let d=.94+.05*Je(e*4+a);Dn(n,a+l*11,c+13,41,h,(.23+t*.6)*d),t>.02&&(Dn(n,a+l*11,c+14,19,ks,t*.42),ot(n,a+l*11,c+20,17,h,t*.38,4.1))}if(t>.01){for(let o of[-1,1])if(i(-468,52,115,60)&&(Kh(n,-468+o*58+7,61-o*6,Is,t),Kh(n,-468+o*79+2,30-o*8,"#ff9840",t)),i(0,380,82,95))for(let a of[330,441])Kh(n,o*39,a,"#ffad3d",t)}i(344,-329,30,30)&&(Dn(n,344,-329,27,"#acffff",.24+t*.55),Qr(n,344,-332,11,.55+.44*Je(e*2),Xr)),i(468,-89,46,46)&&(Dn(n,468,-89,42,"#ffbb32",.18+t*.38),Qr(n,482,-99,9,.59+.4*Je(e*2+2)));let[r,s]=Jo.fire;if(i(r,-310,92,140)){Dn(n,r+2,s-145,66,"#ffb11b",.22+.12*Je(e*5)+.39*t),Dn(n,r+3,s-156,45,"#ff6620",.63*t),n.fillStyle="#fffab1",n.globalAlpha=.9,n.beginPath(),n.moveTo(r-5,s-123),n.bezierCurveTo(r-15,s-130,r+4,s-138,r+6*Je(e*4.7),s-150-4*Je(e*6)),n.quadraticCurveTo(r+22,s-119,r-5,s-123),n.fill();for(let o=0;o<9;o++){let a=En(o*.62+e*(.45+.14*Je(o))),c=r+Je(o*4)*32+a*18+7*Jt(e*3+o),l=s-155-a*87;ot(n,c,l,1.8+Je(o),"#ffdf42",Je(Nn*a),4,-.4)}for(let o of[-53,53])Dn(n,-342+o,-226,14,"#ffd255",t*.72)}}function K_(n,e,t){for(let i of[-1,1]){let r=-308+6*Je(e*1.5+i),s=-350+i*118+5*Jt(e*.69+i),o=-350+i*96;n.globalAlpha=1,n.strokeStyle="#834539",n.lineWidth=2,n.beginPath(),n.moveTo(o,-192),n.quadraticCurveTo(s,-215,s,r),n.stroke(),ot(n,o,-191,10,"#633849",.62,4),ot(n,o,-193,8,"#502c33",1,4),ot(n,o,-195,7,Is,1,4),ot(n,o,-198,5,"#9e3b20",1,5),ot(n,o-1,-201,3,ks,.86,2),Dn(n,s,r,48,"#ff7a25",.4+.36*t),ot(n,s,r,18,"#9d2626",1,21),ot(n,s,r-1,16,"#fb5223",1,19),ot(n,s,r-1,11,"#ffac23",1,19),ot(n,s,r-1,6,"#ffde55",1,18);for(let c of[-1,1])ot(n,s,r+c*19,11,"#812f27",1,4),ot(n,s,r+c*19-2,10,Is,1,3),ot(n,s-2,r+c*19-3,5,ks,.84,1.5);Qr(n,s,r,8,1);let a=s+3*Je(e*2.4);ot(n,a,r+29,3,"#d03826",1,7),ot(n,a,r+34,2.8,Is)}}function eM(n,e){for(let t of[-1,1]){let i=344+t*119;n.beginPath(),n.moveTo(344+t*8,-332),n.bezierCurveTo(344+t*83,-432,i+t*16,-294,i,-205),n.lineWidth=7,n.globalAlpha=.72,n.strokeStyle="#00b9ea",n.stroke(),n.lineWidth=3,n.strokeStyle=Xr,n.stroke(),ot(n,i+5,-187,29,"#0a3458",.39,8),ot(n,i,-194,20,"#164e67",1,11),ot(n,i,-192,18,Is,1,7),ot(n,i,-197,20,"#087c8b",1,8),ot(n,i,-201,26,"#13415f",1,10),ot(n,i,-204,26,Is,1,10),ot(n,i,-205,24,"#0f999f",1,8),ot(n,i,-206,23,"#59fff5",.84,6),ep(n,i,-206,18+3*Je(e*4),5,.85,.1,Nn,2);for(let r=0;r<10;r++){let s=En(r*.1+e*.49),o=1-s,a=8*o**3+249*o*o*s+405*o*s*s+119*s**3,c=-332*o**3-3*432*o*o*s-3*294*o*s*s-205*s**3,l=3+2*Je(r*1.78);ot(n,344+t*a,c,l,"#fffef9",.9);let h=En(r*.731+e*1.64);ot(n,i+22*Je(r*2.42)*h,-207-61*h*(1-h),2.6,Xr,Je(h*Nn))}}}function tM(){let n=Array.from({length:9},()=>new Path2D);function e(t,i,r,s,o,a=0){let c=n[t];c.moveTo(i+s*Jt(a),r+s*Je(a)),c.ellipse(i,r,s,o,a,0,Ko)}for(let t=0;t<19;t++){let i=t/18,r=-487+206*i,s=139+35*Je(Nn*.91*i)+10*Jt(t*2.6),o=6+5*En(t*.583);e(0,r+4,s+5,o*1.3,o*.83),e(1,r+8*Jt(t),s+3,o*.92,o*.54,t),e(2,r-7*Jt(t),s,o,o*.4,-t),e(3,r+1,s+1,o,o*.89);for(let a=0;a<5;a++){let c=Ko*a/5+t;e(t%4===0?4:t%3===1?5:6,r+Jt(c)*o*.59,s+Je(c)*o*.57,o*.45,o*.56,c-1.57)}e(7,r,s,o*.38,o*.38),e(8,r-1,s-1,o*.3,o*.3)}return n}function nM(n,e,t){Jd??(Jd=tM());let i=["#553e56","#197339","#73af2b","#a53369","#fff7e6","#ffacc3","#ff6b9d","#ef7a1e","#ffec6b"];for(let r=0;r<i.length;r++)n.globalAlpha=r===0?.37:r<4?.88-t*.48:1-t*.31,n.fillStyle=i[r],n.fill(Jd[r]);for(let r=0;r<17;r++){let s=En(.18*e+r*.467),o=-510+149*s+26*Jt(r*.79+s*6),a=-57+213*s+32*Je(r*2.3),c=Je(s*Nn);ot(n,o,a,6,r%3?"#ffb8ce":"#fff4ec",c,2.9,Ko*s+r)}}function iM(n,e,t){for(let i of[-1,1]){let r=i<0?356:525,s=i<0?109:136;ot(n,r,s+1,30,"#3f307d",.57,8),Dn(n,r,s-25,51,"#ae74ff",.4+t*.41);for(let o of[0,-1,1]){let a=r+o*15,c=s+(o?3:0),l=o?9:14,h=(o?38:60)*(i<0?1:.81),f=o*8,d=a+f;n.globalAlpha=1,n.fillStyle="#6332aa",n.beginPath(),n.moveTo(d,c-h),n.lineTo(d+l,c-h*.69),n.lineTo(a+l*.6,c),n.lineTo(a-l*.6,c),n.lineTo(d-l,c-h*.69),n.fill(),n.fillStyle=o===1?"#6676ff":"#e076fa",n.beginPath(),n.moveTo(d,c-h),n.lineTo(d-l,c-h*.69),n.lineTo(a-l*.6,c-1),n.lineTo(a,c),n.fill(),n.fillStyle="#96faff",n.beginPath(),n.moveTo(d,c-h),n.lineTo(d+l,c-h*.69),n.lineTo(d,c-h*.58),n.lineTo(d-l,c-h*.69),n.fill(),n.fillStyle="#f1faff",n.beginPath(),n.moveTo(d,c-h),n.lineTo(d,c-h*.58),n.lineTo(d-l,c-h*.69),n.fill(),n.fillStyle="#9a5ae4",n.beginPath(),n.moveTo(a-l*.6,c),n.lineTo(a,c-h*.22),n.lineTo(a+l*.6,c),n.fill();let p=.5+.5*Je(3*e+1.7*o+i);Qr(n,d,c-h,4+5*p,p,Xr)}}}function rM(n,e){let t=.5+.5*Je(e*1.8);n.save(),n.translate(0,-524),n.rotate(e*.13);let i=n.createRadialGradient(0,0,0,0,0,115);i.addColorStop(0,"#fff7ac"),i.addColorStop(1,"#ffda7300"),n.globalAlpha=.61,n.fillStyle=i,n.beginPath();for(let r=0;r<12;r++){let s=106+10*Jt(2*r+e*.8),o=Ko*r/12;n.moveTo(0,0),n.lineTo(s*Jt(o-.1),s*Je(o-.1)),n.lineTo(s*Jt(o+.1),s*Je(o+.1))}n.fill(),n.restore(),Dn(n,0,-524,105,Is,.62+.17*t),Dn(n,0,-524,43,ks,.94),Qr(n,0,-524,28+9*t,1,"#ffffff"),Qr(n,0,-478,16,.52+.38*t,Xr);for(let r=0;r<9;r++){let s=En(r/9+e*.3);Qr(n,Jt(r*6.98+2*s)*(18+s*94),-497-s*96,5*Je(Nn*s),Je(Nn*s))}}function sM(n,e,t,i,r,s){let o=(1-t)*(1-i);if(o>.05)for(let a=0;a<eu.length;a++){let[c,l,h,f]=eu[a],d=e*(.57+.07*(a%4))+a*2.31,p=c+h*Je(d),y=l+f*.66*Je(d*2)+6*Jt(d*5);if(!s(p,y,22,22))continue;n.save(),n.translate(p,y),n.rotate(.78*Jt(d)),n.scale(r,r);let m=.18+.82*Math.abs(Je(a+8.3*e)),g=a%3===1?"#ff4e93":a%3===2?"#ffc523":"#36ecff";for(let u of[-1,1])ot(n,u*m*3.5,-2,4.5*m,"#593c46",o,6.8,u*m*.59),ot(n,u*m*3.5,-2,3.5*m,g,o,5.3,u*m*.59),ot(n,u*m*3,3.7,3.4*m,g,o,3.7,-u*.46),ot(n,u*m*5,-4,1,ks,o,1.3);ot(n,0,0,1.3,"#42344f",o,4.2),n.restore()}if(t>.05)for(let a=0;a<30;a++){let[c,l]=eu[a%eu.length],h=c+107*Je(a*.83+e*.42)+14*Jt(e*1.38+a),f=l+64*Jt(.53*e+a*4.28)+9*Je(e*2.2+a);if(!s(h,f,22,22))continue;let d=t*(.54+.46*Je(a+e*2.2));Dn(n,h,f,14*r,"#caff50",d*.76),ot(n,h,f,2.7*r,"#fffbbb",d)}}function Ug(n,e){let{restored:t,scale:i,low:r,night:s,dusk:o,rain:a}=e,c=r?1.7:e.time,l=Kd(1,s+o*.54+a*.37),h=Kd(1.48,Y_(1,.54/i)),f=n.getTransform(),d=-f.e/f.a,p=(n.canvas.width-f.e)/f.a,y=-f.f/f.d,m=(n.canvas.height-f.f)/f.d,g=(u,v,b,x)=>u+b>d&&u-b<p&&v+x>y&&v-x<m;n.save(),n.lineCap="round",g(0,-300,133,152)&&j_(n,c,e),J_(n,c,l,g),t.includes("fire")&&g(-350,-264,180,110)&&K_(n,c,l),t.includes("tide")&&g(344,-270,154,110)&&eM(n,c),t.includes("grove")&&g(-387,53,173,164)&&nM(n,c,l),t.includes("star")&&g(440,99,146,86)&&iM(n,c,l),t.length===4&&g(0,-524,127,127)&&rM(n,c),sM(n,c,l,a,h,g),n.restore()}var Je,Jt,Nn,Y_,Kd,Ko,En,ks,Is,Xr,$_,Jd,eu,Bg=Fe(()=>{jd();({sin:Je,cos:Jt,PI:Nn,max:Y_,min:Kd}=Math),Ko=2*Nn,En=n=>n-Math.floor(n),ks="#fff9c2",Is="#ffbd31",Xr="#cdffff",$_={fire:"#ff8833",grove:"#ffc550",tide:"#49f2ff",star:"#ad80ff"};eu=[[-254,-150,76,55],[-552,136,58,44],[308,197,85,41],[128,47,66,51],[-124,246,67,31],[497,-133,79,50],[-290,36,80,32]]});function nu(n,e,t,i){let r=document.getElementById(n);(r.width!==Math.round(e*i)||r.height!==Math.round(t*i))&&(r.width=Math.round(e*i),r.height=Math.round(t*i));let s=r.getContext("2d");return s.setTransform(i,0,0,i,0,0),s.clearRect(0,0,e,t),s}function ea(n,e,t,i,r){n.fillStyle=r,n.beginPath();for(let s=0;s<8;s++){let o=i*(s%2?.245:1);n.lineTo(e+o*ta(s*qr/4),t+o*zt(s*qr/4)*1.2)}n.fill()}function Hg(n,e,t,i,r,s,o){n.save(),n.translate(r,s),n.scale(o,o),n.translate(0,64),n.lineJoin="round";for(let[a,c]of["#0d86cc11","#70f8f61d","#78fff82d","#47fff434","#2cbfc481","#1275a6bb"].entries())n.strokeStyle=c,n.lineWidth=[238,185,136,88,54,24][a],n.stroke(dl);n.fillStyle="#05789c",n.fill(dl),n.globalCompositeOperation="screen";for(let a=0;a<3;a++){n.save();let c=Yr(e*.17+a/3),l=1.093-.092*c;n.scale(l,l),n.globalAlpha=.76*zt(c*qr),n.strokeStyle="#dffff1",n.lineWidth=2.2+2*c,n.lineCap="round",n.setLineDash([22,6,7,13,15,10,68,24,4,6,18,5,5,19]),n.lineDashOffset=zt(e*.95+a)*14+a*12,n.stroke(dl),n.restore()}n.globalCompositeOperation="source-over";for(let a=0;a<20;a++){let c=Yr(a*.618+e*.12);n.beginPath(),n.ellipse((a%2?1:-1)*39+zt(a*12)*6,390+ci(a)*68,3+c*12,1+c*4,0,0,Ds),n.strokeStyle="rgba(195,255,240,"+.56*zt(c*qr)+")",n.lineWidth=2,n.stroke()}n.fillStyle="#00376555",n.beginPath(),n.ellipse(111,462,67,25,.45,0,Ds),n.fill();for(let a=0;a<25;a++){let c=Ds*Yr(ci(a)*9+.001*e),l=1190*tu(ta(c)),h=610*tu(zt(c)),f=zt(a+e*.75)*.3;n.fillStyle="#01778b44",n.beginPath(),n.ellipse(l+13*ta(e+a),h+f*21,32,7,f,0,Ds),n.fill()}n.restore();for(let a=0;a<140;a++){let c=t*ci(a*3)+zt(e*1.2+a)*7,l=i*(.14+.86*ci(a*3+1)),h=Vg(zg(0,zt(e*(1.45+ci(a))+a*21)),10);h<.03||(n.globalAlpha=h*.8,ea(n,c,l,h*4+1,"#fffad8"))}n.globalAlpha=1}function Gg(n,e,t,i,r){let{night:s,rain:o,dusk:a}=n,c="brightness("+(1-.37*s-.135*o-.06*a)+") saturate("+(1+.18*s+.24*a-.18*o)+")";e.style.filter=c,t.style.filter=c+" hue-rotate("+(a*18+s*24)+"deg)",i.style.background="linear-gradient(165deg,rgba(17,21,98,"+s*.74+"),rgba(49,29,98,"+s*.37+")),linear-gradient(135deg,rgba(255,116,25,"+a*.48+"),rgba(185,39,115,"+a*.26+")),rgba(35,73,138,"+o*.32+")",r.style.filter="brightness("+(1-s*.12-o*.06)+") saturate("+(1+.09*a)+")"}function Wg(n,e,t,i,r,s){let{night:o,rain:a,dusk:c}=r;if(o>.025)for(let l=0;l<65;l++)n.globalAlpha=o*(.68+.27*zt(e*1.4+l)),ea(n,t*ci(l),ci(l*3)*i*.25,1.1+ci(l+2)*2.4,"#ffffd5");if(a>.03){n.strokeStyle="#d8fffe",n.lineWidth=1.3,n.lineCap="round";for(let l=0;l<3;l++){n.globalAlpha=a*(.14+l*.075),n.beginPath();for(let h=l;h<Og(340,t*i/1920);h+=3){let f=Yr(ci(h)-e*.13)*t,d=Yr(ci(h+55)+e*(1.18+.16*l))*i;n.moveTo(f,d),n.lineTo(f-2-.7*l,d+9+l*4)}n.stroke()}}n.globalAlpha=1}function Zg(n,e,t,i){for(let r of e){let s=r.w*.45*(1-.36*tp(r.lift/220));n.save(),n.translate(r.x,r.y-1),n.scale(s,s*.345);let o=n.createRadialGradient(0,0,.15,0,0,1);o.addColorStop(0,"#382036a1"),o.addColorStop(.68,"#38324968"),o.addColorStop(1,"#32204400"),n.globalAlpha=1-tp(r.lift/280)*.65,n.fillStyle=o,n.fillRect(-1,-1,2,2),r.id===t&&(n.lineWidth=.037,n.strokeStyle="#fff5b4",n.beginPath(),n.arc(0,0,.95,0,Ds),n.stroke(),n.fillStyle="#ffdb5433",n.fill()),n.restore()}}function Qg(n,e,t,i,r,s,o){if(!e)return;let{x:a,y:c,w:l}=e;if(o){n.save(),n.translate(a-e.dir*l*.32,c-l*.71);let h=tp(l/220)*7+8;n.lineWidth=1.6,n.strokeStyle="#6b3714",n.fillStyle="#ffbf44",n.beginPath(),n.moveTo(-h,-h),n.lineTo(h,-h),n.quadraticCurveTo(h,h*.64,0,h*1.22),n.quadraticCurveTo(-h,h*.64,-h,-h),n.fill(),n.stroke(),n.fillStyle="#225194",n.beginPath(),n.arc(0,-h*.08,h*.72,0,Ds),n.fill(),ea(n,0,-h*.08,h*.58,"#fff4a7"),n.restore()}if(s){let h=a-l*.34*e.dir+(o?23*e.dir:0),f=c-l*.66;ea(n,h,f,10,"#ffbe1d"),ea(n,h,f,5,"#fffac9")}if(!i&&!r&&e.pose==="sleep"){n.fillStyle="#fff7e1",n.strokeStyle="#234877",n.font="900 15px Georgia",n.lineWidth=3;for(let h=0;h<2;h++){let f=Yr(h*.5+t*.51);n.globalAlpha=zt(qr*f);let d=a+e.dir*l*.32+zt(f*4)*6,p=c-l*.46-f*38;n.strokeText("z",d,p),n.fillText("z",d,p)}}if(i&&e.id===i.id){let h=i.pose==="play"?["#ff466d","#fff3c2"]:["#fff6b1","#ffb334"],f=i.age/i.duration;for(let d=0;d<18;d++){let p=r?.6:Yr(f*1.3+ci(d)),y=d*2.4,m=(.35+.21*p)*l;n.globalAlpha=zt(p*qr)*zt(f*qr),ea(n,a+ta(y)*m,c-l*.35+zt(y)*m*.74,l*(.016+.023*ci(d)),h[d%2])}}n.globalAlpha=1}var zt,ta,qr,Og,zg,Vg,oM,aM,Ds,Yr,tp,ci,dl,tu,Xg=Fe(()=>{({sin:zt,cos:ta,PI:qr,min:Og,max:zg,pow:Vg,abs:oM,sign:aM}=Math),Ds=qr*2,Yr=n=>n-Math.floor(n),tp=n=>zg(0,Og(1,n)),ci=n=>Yr(45113.248*zt(n*48.393+.748)),dl=new Path2D,tu=n=>aM(n)*Vg(oM(n),.89);for(let n=0;n<=300;n++){let e=Ds*n/300,t=1+.021*zt(e*7+2)+.025*ta(e*5-.6)+.018*zt(13*e)+.01*zt(21*e+3)+.006*zt(29*e+1),i=710*tu(ta(e))*t,r=396*tu(zt(e))*t;dl.lineTo(i,r)}dl.closePath()});var gM=f2(()=>{mg();Fu();Nd();kd();Gs();wg();Ag();Ws();Ul();Dg();Fg();Bg();Xg();jd();Pl();var hp=Ge("scene"),rp=Ge("plate"),Nt=Ge("panel"),Fn=Tg(),Yg="windfarers-starfall-settings",hn=document.body.dataset,$g=matchMedia("(prefers-reduced-motion: reduce)"),_t={graphics:"auto",low:$g.matches,muted:!0};try{let n=JSON.parse(localStorage.getItem(Yg)||"{}");["live","sprites"].includes(n.graphics)&&(_t.graphics=n.graphics),!$g.matches&&typeof n.low=="boolean"&&(_t.low=n.low)}catch{}function jg(){try{localStorage.setItem(Yg,JSON.stringify({graphics:_t.graphics,low:_t.low}))}catch{}}var Ne=Rl({}),ou=[],ml="",ki="day",ut="",vl="",Kt=null,Jg=0,$r=0,Fs=0,Ns=0,rt=innerWidth,Ke=innerHeight,gl=!1,yl=!1,Qn=jo(rt,Ke),Vt={x:0,y:0,z:Qn.start},Wt={...Vt},au={...Vt},ia,iu=Ge("flock"),ru=0,pl=[],jr={day:1,night:0,dusk:0,rain:0},ra=[],Jr=-1,qg="",su=0,Xn=!1,lu=!1,uu=(n,e={})=>{parent.postMessage({type:n,token:ml,...e},location.origin)};function oa(n,e,t=ut){let i={event:n,value:e,id:t,sky:ki,at:Date.now()};Ne=Kp(Ne,i,i.at),ra=rs.filter(r=>Sr(Ne,r)),uu("cay-action",i)}function br(){clearTimeout(Jg),Ge("note").classList.remove("visible")}function Yi(n,e=2400){br(),Ge("note").textContent=n,Ge("note").classList.add("visible"),Jg=window.setTimeout(br,e)}function aa(){Ge("snacks").hidden=!0,gm(ut,Ne,Ne.sky==="auto"?"auto":ki,!1)}function Kg(){_t.muted||Fn.enable(!0)}var sp=!1,op=!1,sa=sg(Nt,{log:()=>Ne,low:()=>_t.low,graphics:()=>hn.mode,prepare:()=>{vl="album",br(),Ge("snacks").hidden=!0},visit:hi,event:oa,update:aa,chime:()=>Fn.play("friend"),night:n=>{hi(""),t2("night"),Xn=!0,Wt={x:0,y:-15,z:Qn.fit},Yi(n+" \xB7 Look above the island",2900)}}),$i=pg(Nt,{log:()=>Ne,event:oa,low:()=>_t.low,graphics:()=>hn.mode,play:Fn.play,prepare:()=>{Zo(),vl="nursery",br(),Ge("snacks").hidden=!0},trail:n=>{$i.stop(),sa.detail(n)},returnToIsland:()=>{hi(""),Xn=!0,Wt=Zr({x:106,y:343,z:Math.min(1.35,Math.max(.87,Math.min(rt,Ke)/360))},rt,Ke),Yi(lt(Ne.nursery.featured)+" \xB7 Tap to visit",2700)},update:()=>{Jr=-1,aa(),$i.companion(Ge("companion"))}});function up(){$i.stop(),Zo(),Nt.className="",Nt.removeAttribute("aria-label")}Nt.addEventListener("close",()=>{Nt.open||(up(),$i.refreshBuddy(),vl="")});function na(n){up(),br(),Ge("snacks").hidden=!0,vl=n,Nt.innerHTML=ym(n,ut,Ne,ki,_t,ou),Nt.open||Nt.showModal(),Nt.scrollTop=0}function Us(){Nt.close(),up(),vl=""}function hi(n){Nt.open&&Us(),!ut&&n&&(au={...Vt}),ut=n,Kt=null,Xn=!1,n||(Wt=Zr(au,rt,Ke)),aa(),br(),n&&Fn.play("select",n)}function e2(){ut&&hi(""),Xn=!0,Wt={x:0,y:-15,z:Math.abs(Qn.fit-Vt.z)<.008?Qn.start:Qn.fit}}function ap(n){Xn=!0,Wt=Zr({...Wt,z:n},rt,Ke)}function t2(n){oa("sky",n),ki=n==="auto"?fp():n,Us(),aa(),ut||Yi(n==="auto"?"Following the island sky":Xs[n]+" on Starfall Cay",1800)}function fp(){let n=Fs%300;return n<103?"day":n<156?"dusk":n<238?"night":n<272?"rain":"day"}function lp(n,e){let t=ut,i=Ne.book[t]||0;if(!t)return;let r=ui(Ne),s=Ne.seek,o=n==="feed",a=$n[t][0]===e;Ge("snacks").hidden=!0;let c=o?"strike":n==="fly"?"flight":"play";Kt={pose:c,id:t,value:e,start:Fs,age:0,duration:c==="strike"?1.42:c==="play"?1.2:5.4,from:pl.find(f=>f.id===t)},Ge("gift").innerHTML=c==="flight"?"":nt(o?e:"play"),Xn=!1,oa(n,e);let l=Ne.book[t]||0,h="";if(l===2&&i<2){let f=Fl(t);h=ra.length===4?"The Starfall beacon is lit!":Sr(Ne,f)?jn[f].gift+" restored!":lt(t)+" \xB7 Memory found!",di(Ne)===1&&(h+=" \xB7 Lodge unlocked in Journal"),Fn.play(ra.length===4?"beacon":"memory",t)}else o?(h=a?i?lt(t)+" loves "+Qs[e].toLowerCase()+"!":lt(t)+" is your friend!":"Try another treat \xB7 "+$n[t][3],Fn.play(a?"friend":"feed",t)):(Fn.play(n,t),i===1&&(h=Ki(t,Ne)));if(s&&r&&(Zt(Ne,r.id)||Ne.traces[r.id]>r.step)){r.action&&Fn.play("memory",t),Ge("hint").textContent=Ki(t,Ne),Zt(Ne,r.id)?sa.success(r.id):sa.detail(s);return}r?.action&&r.host===t&&!o&&(h="Still searching \xB7 Tap the clue for a hint"),h&&Yi(h,3100),Ge("hint").textContent=Ki(t,Ne)}function lM(n){_t.graphics=n,jg(),Nt.open&&na("settings"),xl(n==="sprites")}function cM(n){if(n==="photo"){Us(),hn.photo="true";return}if(n==="graphics"){lM({auto:"live",live:"sprites",sprites:"auto"}[_t.graphics]);return}n==="sound"?(_t.muted=!_t.muted,Fn.enable(!_t.muted),uu("cay-action",{event:"sound",value:_t.muted})):n==="low"&&(_t.low=!_t.low,hn.low=String(_t.low),jg(),Kt=null,Jr=-1),na("settings")}var cu=new Image;cu.src="lodge.webp";var $t="",hu=Vt;function n2(){let[n,e]=$d[$t],t=rt>Ke&&Ke<=600,i=cn(t?Math.min((rt-275)/220,Ke/210):Math.min(rt/280,(Ke-140)/215),.5,2.3),r=t?(rt-270)/2:rt/2,s=t?Ke/2:(Ke-134)/2;Wt={x:n+(Qn.x-r)/i,y:e-33+(Qn.y-s)/i,z:i},Ge("site").textContent=pa[$t],Ge("place").textContent=Ne.lodge===$t?"Pack away":"Place here"}function cp(n){if(!$t){if(!di(Ne))return;Us(),hu={...Vt},Xn=!0,hn.build="true",Ge("placement").hidden=!1,Ge("westward").innerHTML=nt("back"),Ge("eastward").innerHTML=nt("next"),$t=Ne.lodge||"beach"}let e=Object.keys(pa);$t=e[(e.indexOf($t)+n+e.length)%e.length],n2()}function i2(n){n&&(oa("lodge",Ne.lodge===$t?null:$t),Yi(Ne.lodge?"Keeper\u2019s lodge \xB7 "+pa[Ne.lodge]:"Lodge packed away"),Fn.play("friend",Ne.fave||"ember")),$t="",hn.build="false",Ge("placement").hidden=!0,Wt=Zr(hu,rt,Ke)}function hM(n,e,t,i){let r=$t||Ne.lodge;if(!r||!cu.naturalWidth)return;let[s,o]=$d[r];if(n.save(),n.translate(s,o),$t&&(n.beginPath(),n.ellipse(0,-3,66,25,0,0,2*Math.PI),n.lineWidth=2.5,n.strokeStyle="#fff8ab",n.fillStyle="#fff9c339",n.fill(),n.stroke()),n.drawImage(cu,-60,-90,120,120),e+t+i>.01){n.globalCompositeOperation="source-atop",n.fillStyle="rgba(25,34,105,"+(e*.43+.17*i)+")",n.fillRect(-60,-90,120,120),n.globalCompositeOperation="lighter";let a=n.createRadialGradient(-6,-18,1,-6,-18,38);a.addColorStop(0,"rgba(251,145,28,"+(.86*e+.35*t)+")"),a.addColorStop(1,"#ffb34400"),n.fillStyle=a,n.fillRect(-48,-62,86,86)}n.restore()}function uM(n){let e=n.id,t=n.dataset;if(e==="collection"&&!sp){Nt.innerHTML='<div class="panelhead"><h2>Update available</h2><button id="close">Close</button></div><p>Reopen Tidehaven online to sync the new collection with your island.</p>';return}if((e==="nursery"||t.breed)&&!op){Nt.innerHTML='<div class="panelhead"><h2>New nursery</h2><button id="close">Close</button></div><p>Reopen Tidehaven while online to finish installing the nursery.</p>';return}if(!$i.input(n)){if(e==="entry"&&Ne.seek){sa.detail(Ne.seek);return}if(!sa.input(n)){if(e==="chooseLodge"){cp(0);return}if(e==="westward"||e==="eastward"){cp(e==="westward"?-1:1);return}if(e==="cancelLodge"||e==="place"){i2(e==="place");return}if(e==="cancel"||e==="leave"){uu("cay-leave");return}if(e==="close"){Us();return}if(e==="back"){hi("");return}if(e==="overview"){e2();return}if(e==="favorite"){oa("fave",void 0,Ne.fave===ut?null:ut),aa(),Yi(Ne.fave?lt(ut)+" leads your flock":"Favourite cleared");return}if(e==="prev"||e==="next"){hi(Ln[(Ln.indexOf(ut)+(e==="next"?1:Ln.length-1))%Ln.length]);return}if(e==="changeWeather"){na("weather");return}if(["dragons","journal","settings","weather","entry"].includes(e)){na(e);return}if(e==="plus"||e==="minus"){ap(Wt.z*(e==="plus"?1.38:1/1.38));return}if(e==="feed"){Ge("snacks").hidden=!Ge("snacks").hidden,br();return}if(t.snack){lp("feed",t.snack);return}if(e==="play"||e==="fly"){lp(e);return}if(t.visit){hi(t.visit);return}if(t.home){na(t.home);return}if(t.weather){t2(t.weather);return}if(t.pref){cM(t.pref);return}if(e==="find"){let i=Ln.find(r=>Ne.book[r]===1)||Ln.find(r=>!Ne.book[r]);if(i){hi(i);return}}if(t.look||e==="find"){Us(),ut&&hi("");let[i,r]=t.look?Jo[t.look]:[0,-338];Xn=!0,Wt={x:i,y:r-62,z:Math.min(rt/540,Ke/500)},Yi(t.look?jn[t.look].name:"The Starfall beacon")}}}}document.addEventListener("click",n=>{let e=n.target;if(e===Nt){let i=Nt.getBoundingClientRect();(n.clientX<i.left||n.clientX>i.right||n.clientY<i.top||n.clientY>i.bottom)&&Us()}let t=e.closest("button");!t||hp.contains(t)||t.disabled||(Kg(),Fn.play("tap"),uM(t))});window.addEventListener("keydown",n=>{if(!Nt.open){if($t){n.key==="Escape"&&i2(!1),(n.key==="ArrowLeft"||n.key==="ArrowRight")&&cp(n.key==="ArrowLeft"?-1:1);return}n.key==="Escape"&&(hn.photo==="true"?hn.photo="false":Ge("snacks").hidden?ut?hi(""):uu("cay-leave"):Ge("snacks").hidden=!0),(n.key==="+"||n.key==="=")&&ap(Vt.z*1.3),n.key==="-"&&ap(Vt.z/1.3),n.key==="0"&&e2(),(n.key==="ArrowRight"||n.key==="ArrowLeft")&&(ut?Ge(n.key==="ArrowRight"?"next":"prev").click():(Xn=!0,Wt=Zr({...Wt,x:Wt.x+(n.key==="ArrowLeft"?-1:1)*72/Vt.z},rt,Ke)))}});function fM(){return hn.photo==="true"?(hn.photo="false",!0):!1}Ng(hp,{camera:()=>Vt,unlock:Kg,move:n=>{$t||(Xn=!0,yl=!0,Vt=Wt=Zr(n,rt,Ke),br())},tap:(n,e,t)=>{if(!($t||fM())){if(!Ge("snacks").hidden){Ge("snacks").hidden=!0;return}if(n?.id==="companion"){$i.featured();return}n?.dataset.id?ut===n.dataset.id?lp("play"):hi(n.dataset.id):n?.dataset.home?na(n.dataset.home):ut?hi(""):br()}}});function r2(){rt=innerWidth,Ke=innerHeight;let n=jo(rt,Ke),e=t=>Zr({...t,z:t.z/Qn.start*n.start},rt,Ke);Vt=Wt=e(Vt),au=e(au),Qn=n,Jr=-1,$t&&(hu=e(hu),n2()),Nt.open&&ia&&!gl&&dp(0),ut&&(Xn=!1)}window.addEventListener("resize",r2);function dM(n,e){if(ut&&!Xn&&n){let i=rt>Ke&&Ke<=600,r=i?Math.min(rt-252,Ke*.83):Math.min(rt*.72,(Ke-230)/.95),s=cn(r/n.w,.56,2.35),o=i?(rt-218)/2:rt/2,a=i?Ke*.54:Ke*.5-31;Wt={x:n.x+(Qn.x-o)/s,y:n.y-n.w*.365-n.lift*.89+(Qn.y-a)/s,z:s}}let t=_t.low?1:Math.min(1,1-Math.exp(-e*(yl?22:7)));for(let i of["x","y","z"])Vt[i]+=t*(Wt[i]-Vt[i]);yl=!1}function np(n,e,t,i,r){let s=Math.max(44,i),o=Math.max(44,r);n.style.width=s+"px",n.style.height=o+"px",n.style.transform="translate3d("+(e-s/2)+"px,"+(t-o/2)+"px,0)"}function pM(n){let e=Ge("gift");if(e.hidden=!n||!Kt||Kt.pose==="flight",e.hidden)return;let t=Kt.pose==="strike",i=_t.low?.39:Kt.age/Kt.duration,r=cn(i/.54,0,1),s=t?.33+.075*Math.sin(r*Math.PI):.38-.58*Math.sin(i*Math.PI)**2,o=t?-.12+.59*r+.3*Math.sin(r*Math.PI):.26+.63*Math.sin(i*Math.PI),a=cn(n.x+s*n.dir*n.w,24,rt-24),c=cn(n.y-o*n.w,30,Ke-28),l=cn(n.w/317,.68,1.34)*(t?cn((.65-i)*6,0,1):cn((1-i)*8,0,1))*cn(i*10,0,1);e.style.transform="translate3d("+a+"px,"+c+"px,0) rotate("+(t?50*r-30:i*315)+"deg) scale("+l+")"}function dp(n){let e=_t.low;e||($r+=n),Fs+=n,Kt&&(Kt.age=Fs-Kt.start,Kt.age>Kt.duration&&(Kt=null)),Ne.sky==="auto"&&(ki=fp());for(let m of Object.keys(jr))jr[m]+=((ki===m?1:0)-jr[m])*(e?1:1-Math.exp(-n*2.8));let{night:t,rain:i,dusk:r}=jr;pl=kg($r,{night:t>.5,rain:i>.5,low:e,action:Kt});let s=pl.find(m=>m.id===ut);dM(s,n);let o=Vt.z,a=Qn.x-Vt.x*o,c=Qn.y-Vt.y*o,l=Math.min(devicePixelRatio,Math.max(1,Math.min(2,1600/Math.max(rt,Ke))));hp.dataset.zoom=o.toFixed(4),(Jr<0||Fs-Jr>.12||qg!==ki)&&(Gg(jr,rp,Ge("lagoon"),Ge("light"),iu),Fn.weather(t,i),Jr=Fs,qg=ki),Ge("lagoon").style.backgroundPosition=50+Vt.x*.016+"% top",rp.style.transform="translate3d("+(a-800*o)+"px,"+(c-600*o)+"px,0) scale("+o+")",(!ut||o<.85||Math.abs(Vt.x)>280||Math.abs(Vt.y)>235||rt/o>970||Ke/o>630)&&Hg(nu("sea",rt,Ke,Math.min(l,1.3)),$r,rt,Ke,a,c,o);let h=nu("floor",rt,Ke,l);h.save(),h.translate(a,c),h.scale(o,o),Ug(h,{time:$r,night:t,rain:i,dusk:r,low:e,restored:ra,scale:o}),hM(h,t,r,i),Zg(h,pl,ut,$r),h.restore();for(let[m,[g,u]]of Object.entries(Jo)){let v=Ge("h-"+m);v.hidden=!!ut,ut||np(v,a+g*o,c+(u-95)*o,181*o,182*o)}let f=Ge("companion");if(f&&Ne.nursery?.featured&&(f.hidden=!!ut||!!$t,!f.hidden)){let m=cn(130*o,45,205);np(f,a+119*o,c+403*o-m*.25,m,m*.82)}let d=[];for(let m of pl.sort((g,u)=>g.y+g.lift*5-u.y-u.lift*5)){let g=m.w*o,u=a+m.x*o,v=c+(m.y-m.lift)*o,b=Ge("d-"+m.id),x=u+g<0||u-g>rt||v+g*.25<0||v-g>Ke;b.hidden=!!(ut&&m.id!==ut)||x,b.hidden||np(b,u,v-g*.33,g*.75,g*.62),!x&&d.push({...m,x:u,y:v,w:g,highlight:m.id===ut?"#ffdc5c":null})}pM(d.find(m=>m.id===ut)),ia.render(rt,Ke,hn.mode==="live"?Math.min(1.5,l):l,d);let p=nu("fx",rt,Ke,Math.min(1.5,l));Wg(p,$r,rt,Ke,jr,e);let y=Ne.charts?.active;if(y!=null&&!ut&&!$t&&t>.05){let m=rt>Ke,g=m?Math.min(rt*.19,Ke*.31,204):Math.min(rt*.51,Ke*.193,222),u=m?rt*.218:rt/2,v=m?Math.max(Ke*.205,64+g*.28):Math.max(Ke*.177,72+g*.28);p.globalAlpha=t,jp(p,y,u,v,g,$r),p.globalAlpha=1}for(let m of d)Qg(p,m,$r,Kt,e,Ne.fave===m.id,ou.includes(m.id));if(s){let m=ui(Ne),g=m?.host===ut&&m.action?"Clue "+(m.step+1)+" / "+m.steps+" \xB7 Tap for hint":(Kt?.pose==="strike"?"Enjoying a treat":s.status)+(ou.includes(ut)?" \xB7 League crest":"");Ge("status").textContent!==g&&(Ge("status").textContent=g)}}async function xl(n){let e=++ru;gl=!0;let t=document.createElement("canvas");t.id="flock";let i;try{i=await Mg(t,n,_t.graphics==="auto")}catch(s){if(n)throw gl=!1,s;return xl(!0)}if(e!==ru||lu){i.dispose();return}let r=ia;ia=i,iu.replaceWith(t),iu=t,r?.dispose(),hn.mode=n?"sprites":"live",n||iu.addEventListener("webglcontextlost",s=>{s.preventDefault(),!lu&&e===ru&&xl(!0)},{once:!0}),gl=!1,su=0,Ns=0,Jr=-1}var ip="";function s2(n){if(requestAnimationFrame(s2),lu||document.hidden||gl||!ia||Nt.open){Ns=0;return}let e=Ns?n-Ns:0;if(Ns&&e<(_t.low&&!yl?65:24))return;if(hn.mode==="live"&&_t.graphics==="auto"&&e&&(su=Math.max(0,su+(e>(_t.low?129:78)?1:-.4)),su>=6)){xl(!0);return}Ns=n;let t=Math.min(.1,e/1e3||1/60);if(_t.low&&!Kt&&!yl&&Jr>=0){let i=[ru,rt,Ke,ut,Xn,Wt.x,Wt.y,Wt.z,Ne.sky,Ne.sky==="auto"?fp():ki,Ne.fave,Ne.charts?.active,ra.join(),Ne.lodge,$t].join("|");if(ip===i){Fs+=t;return}ip=i}else ip="";dp(t)}async function mM(n){hn.low=String(_t.low),sp=n.guide===9,op=n.brood===10,ml=n.token,Ne=Rl(n.progress),ra=rs.filter(e=>Sr(Ne,e)),ki=Ne.sky==="auto"?"day":Ne.sky;for(let e of Object.keys(jr))jr[e]=e===ki?1:0;_t.muted=n.muted,ou=n.crests,document.body.insertAdjacentHTML("afterbegin",dm),Ge("targets").innerHTML=rs.map(e=>'<button id="h-'+e+'" data-home="'+e+'" aria-label="'+jn[e].name+'"></button>').join("")+Rs.map(e=>'<button id="d-'+e.id+'" data-id="'+e.id+'" aria-label="'+lt(e.id)+'"></button>').join(""),Ge("targets").insertAdjacentHTML("beforeend",'<button id="companion" hidden></button>'),$i.companion(Ge("companion")),aa();try{await Promise.all([rp.decode(),cu.decode(),xl(_t.graphics==="sprites")]),r2(),dp(.016),hn.ready="true",Ge("boot").hidden=!0,requestAnimationFrame(s2),n.nursery&&op?$i.open():n.collection&&sp?sa.grid(!0):Ne.seek?Yi("Resume your trail in Dragons",3700):!di(Ne)&&(Ke>rt||Ke>600)&&Yi("Tap a dragon \xB7 Drag to explore",4600)}catch(e){console.error(e),Ge("boot").querySelector("p").textContent="Reconnect and try again to load the island."}}window.addEventListener("visibilitychange",()=>{Ns=0,!document.hidden&&hn.ready==="true"&&$i.refreshBuddy(),Fn.enable(!document.hidden&&!_t.muted)});window.addEventListener("pagehide",n=>{n.persisted||(lu=!0,$i.stop(),Fn.dispose(),ia?.dispose())});top===self?location.replace("../#world"):(window.addEventListener("message",n=>{if(n.source!==parent||n.origin!==location.origin)return;let e=n.data;!ml&&e?.type==="cay-start"&&e.token&&mM(e),ml&&e?.token===ml&&e.type==="cay-warning"&&(Nt.open?Nt.querySelector(".saveWarning")||Nt.querySelector(".panelhead")?.insertAdjacentHTML("afterend",'<p role="alert" class="saveWarning">Storage full \xB7 Changes last only this visit</p>'):Yi("Storage full \xB7 Changes last only this visit"))}),"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js",{scope:"./"}).catch(()=>{}),parent.postMessage({type:"cay-ready"},location.origin))});export default gM();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
