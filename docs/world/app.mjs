var Ie=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var X2=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function Vp(n){let{trigger:e,amount:t}=Nu(n).passive;return q2[e](t)}var Pt,Du,Nu,q2,Fu=Ie(()=>{Pt=(n,e,t,i,r,s,o,a)=>({role:n,hp:e,atk:t,hpStep:i,atkStep:r,passive:{name:s,trigger:o,amount:a}}),Du={enemy:{healthBase:120,powerBase:25,healthWeight:.68,powerWeight:.66},roles:{Bruiser:"Trade blows and stay in the fight.",Tank:"Switch in to absorb dangerous hits.",Assassin:"Pick a target and finish it before it strikes back.",Healer:"Restore injured teammates while fighting.",Mage:"Build focus for heavy elemental hits.",Controller:"Disrupt enemy attacks and limit their damage."},species:{ember:Pt("Bruiser",116,24,6,1,"Last Ember","grit",22),brook:Pt("Healer",104,23,5,1,"Spring Tide","aid",14),fern:Pt("Tank",168,17,9,1,"Stone Shell","armor",18),kite:Pt("Assassin",72,43,3,2,"Live Wire","ambush",12),cinder:Pt("Tank",161,20,8,1,"Copper Guard","opening",40),opal:Pt("Mage",96,31,4,2,"Moon Lens","magic",20),thicket:Pt("Bruiser",146,26,7,1,"Antler Rush","heavy",18),aurora:Pt("Mage",103,32,5,2,"Polar Lights","highMagic",26),star:Pt("Mage",113,34,4,2,"Solar Crown","sun",18),sunroot:Pt("Healer",132,22,6,1,"Bloom Chorus","chorus",8),skytide:Pt("Controller",128,24,6,1,"Cloud Veil","dampen",35),jade:Pt("Bruiser",149,28,7,1,"River Rush","flow",16),puff:Pt("Controller",127,19,6,1,"Bubble Screen","mist",28),sprig:Pt("Assassin",83,34,4,2,"Briar Ambush","prey",25),flint:Pt("Bruiser",142,27,7,1,"Fault Line","breaker",18),ribbon:Pt("Assassin",79,38,3,2,"Slipstream","clean",15),coral:Pt("Healer",116,25,5,1,"Rescue Chime","rescue",20),acorn:Pt("Tank",177,19,9,1,"Curl Up","curl",32),candle:Pt("Mage",91,30,4,2,"Long Wick","evenMagic",30),squall:Pt("Controller",135,25,7,1,"Wind Shear","shear",35),glacier:Pt("Tank",186,20,9,1,"Ice Bastion","ice",27),orchid:Pt("Healer",119,26,6,1,"Dew Mist","dew",7),comet:Pt("Assassin",88,40,3,2,"Meteor Chase","finish",30),eclipse:Pt("Controller",137,28,6,1,"Moonshadow","eclipse",45)}},Nu=n=>Du.species[n.split("~")[0]],q2={grit:n=>"Deal "+n+"% more damage at half health or less.",aid:n=>"Spells restore "+n+" HP to the most injured teammate.",armor:n=>"Take "+n+"% less damage from direct hits.",ambush:n=>"Deal "+n+"% more damage to a full-health foe.",opening:n=>"Take "+n+"% less damage while at full health.",magic:n=>"Spells deal "+n+"% more damage.",heavy:n=>"Deal "+n+"% more damage to a foe with higher current HP.",highMagic:n=>"Spells deal "+n+"% more damage above half health.",sun:n=>"Deal "+n+"% more damage on strong elemental hits.",chorus:n=>"Spells restore "+n+" HP to each living teammate.",dampen:n=>"Cut strong elemental hits against you by "+n+"%.",flow:n=>"Deal "+n+"% more damage while above half health.",mist:n=>"Cut incoming hits by "+n+"% while above half health.",prey:n=>"Deal "+n+"% more damage to injured foes above half health.",breaker:n=>"Deal "+n+"% more damage to foes with higher max HP.",clean:n=>"Deal "+n+"% more damage while at full health.",rescue:n=>"On hit, restore "+n+" HP to the most injured teammate at half health or less.",curl:n=>"Take "+n+"% less damage at half health or less.",evenMagic:n=>"Spells deal "+n+"% more damage in neutral matchups.",shear:n=>"Cut incoming spells by "+n+"%.",ice:n=>"Take "+n+"% less damage from foes with lower max HP.",dew:n=>"Every hit restores "+n+" HP to the most injured teammate.",finish:n=>"Deal "+n+"% more damage to foes at half health or less.",eclipse:n=>"Cut incoming hits by "+n+"% on power turns."}});var Hp,rw,sw,Gp=Ie(()=>{Hp={xp:10,pools:[[{id:"guard",title:"Stand firm",description:"Use Guard and win.",moves:["guard"]},{id:"switch",title:"Fresh wings",description:"Switch dragons and win.",moves:["switch"]},{id:"tag",title:"Wingmates",description:"Use a Tag Strike and win.",moves:["tag"]}],[{id:"technique",title:"First spark",description:"Cast a technique and win.",moves:["technique"]},{id:"skill",title:"Signature style",description:"Use a signature attack and win.",moves:["skill"]},{id:"ultimate",title:"At full power",description:"Cast an ultimate and win.",moves:["ultimate"]}],[{id:"relay",title:"Pass the torch",description:"Use both a technique and a Tag Strike to win.",moves:["technique","tag"]},{id:"closing",title:"Closing flourish",description:"Make a signature or ultimate your winning move.",finish:["skill","ultimate"]},{id:"handoff",title:"Changing tides",description:"Switch dragons and use a signature attack to win.",moves:["switch","skill"]},{id:"safe",title:"Safe passage",description:"Use Guard and win with all three dragons alive.",moves:["guard"],survive:!0}]]},rw=10080*60*1e3,sw=Date.UTC(1970,0,5)});var Wp=Ie(()=>{Uu()});var Y2,kt,Zp,Bu,Ou=Ie(()=>{Y2={ember:[[71,44,48,58,23,66],[78,39,51,53,24,65],[80,36,51,52,23,64]],brook:[[76,43,59,53,33,64],[82,40,64,50,28,58],[85,41,63,54,30,57]],fern:[[77,43,53,55,30,63],[79,42,55,54,30,62],[83,42,56,53,30,60]],kite:[[79,48,63,53,35,58],[82,46,63,52,37,55],[87,47,68,50,36,54]],cinder:[[74,47,51,56,24,60],[78,48,54,55,22,60],[81,48,55,55,23,61]],opal:[[74,31,59,55,31,80],[79,36,60,56,29,77],[83,38,61,56,28,75]],thicket:[[77,43,52,55,28,69],[79,41,53,54,27,68],[80,39,54,53,27,72]],aurora:[[77,43,55,55,29,60],[80,35,57,53,27,64],[82,30,58,53,29,63]],star:[[71,41,50,54,34,74],[76,39,52,53,32,74],[77,35,54,54,33,73]],sunroot:[[72,42,52,57,24,76],[74,41,54,58,31,75],[78,40,57,58,31,76]],skytide:[[77,42,65,53,30,69],[81,42,66,51,33,73],[81,34,67,50,30,70]],jade:[[78,47,56,54,26,55],[81,44,56,54,28,55],[83,44,58,55,29,56]],puff:[[70,49,51,58,29,66],[78,44,53,56,26,64],[80,42,56,56,26,64]],sprig:[[75,43,55,56,29,49],[77,39,57,55,31,51],[80,40,58,54,30,48]],flint:[[72,43,54,54,30,54],[74,42,54,54,29,55],[78,41,56,54,29,54]],ribbon:[[80,49,64,55,33,54],[81,47,64,54,33,53],[85,46,64,53,32,56]],coral:[[75,41,57,54,30,62],[81,35,61,52,27,66],[83,38,61,52,28,63]],acorn:[[72,36,51,51,30,63],[77,36,53,52,29,65],[80,37,54,52,31,65]],candle:[[60,49,50,64,33,75],[68,44,53,60,33,73],[70,41,54,59,35,72]],squall:[[78,47,59,56,30,71],[80,44,59,55,29,73],[82,35,61,55,27,70]],glacier:[[76,46,53,55,29,66],[79,44,54,54,29,65],[84,41,55,53,29,64]],orchid:[[77,39,56,56,28,76],[81,34,58,55,28,73],[84,34,58,54,30,69]],comet:[[78,47,62,52,31,48],[80,45,62,52,29,47],[83,44,63,52,36,44]],eclipse:[[76,48,56,56,28,71],[78,44,56,55,27,70],[80,36,58,52,27,70]]},kt=(n,e)=>Y2[n][e].map(t=>t/100),Zp=["Common","Uncommon","Rare","Epic","Legendary"],Bu={ember:[0,"Cinder bars","Rosefire",-30,"#fff27a",...kt("ember",1),4.7],brook:[0,"Tide pearls","Deepwater",34,"#aeffff",...kt("brook",1),3.6],fern:[0,"Fern veins","Autumn",-46,"#ffef91",...kt("fern",1),3.1],kite:[1,"Thunder forks","Volt blue",-56,"#fffb98",...kt("kite",1),5.7],cinder:[1,"Forge plates","Brass",27,"#fff4b0",...kt("cinder",1),3.3],opal:[2,"Lunar crescents","Orchid ice",66,"#ffe8ff",...kt("opal",1),3.7,"Pearl orbit"],thicket:[2,"Blossom rings","Redwood",-32,"#ffadcc",...kt("thicket",1),2.8,"Petal orbit"],aurora:[3,"Peacock eyes","Borealis",-97,"#87fffd",...kt("aurora",1),4.2,"Aurora crest"],star:[4,"Solar flares","White flame",-43,"#ffffca",...kt("star",1),4.9,"Solar crown"],sunroot:[1,"Sun petals","Wild lilac",-88,"#ffeffc",...kt("sunroot",1),3.2],skytide:[3,"Cloud spirals","Dusk",53,"#fff5bb",...kt("skytide",1),3.5,"Cloud crest"],jade:[4,"Crystal facets","Royal sapphire",60,"#ffe997",...kt("jade",1),3.9,"Jade crown"],puff:[0,"Bubble rings","Raspberry mist",141,"#efffff",...kt("puff",1),3.8],sprig:[0,"Vine curls","Maple blush",-112,"#f0ff92",...kt("sprig",1),4.2],flint:[1,"Fault lines","Blue basalt",-152,"#ffca69",...kt("flint",1),2.7],ribbon:[1,"Kite knots","Seafoam",-107,"#fff5ac",...kt("ribbon",1),5.9],coral:[2,"Shell fans","Lagoon",-52,"#ffdbbe",...kt("coral",1),3.9,"Reef orbit"],acorn:[2,"Oak scales","Mulberry",-68,"#d8ff8f",...kt("acorn",1),2.6,"Amber orbit"],candle:[1,"Wax drops","Ice lantern",159,"#fff4af",...kt("candle",1),4.6],squall:[2,"Gale chevrons","Rose thunder",91,"#fff575",...kt("squall",1),3.4,"Voltage orbit"],glacier:[3,"Frost spires","Polar violet",72,"#dbffff",...kt("glacier",1),2.9,"Rime crest"],orchid:[3,"Orchid masks","Sunset garden",-83,"#ffb4ef",...kt("orchid",1),3.7,"Bloom crest"],comet:[4,"Meteor trails","Ghost fire",-153,"#ffe981",...kt("comet",1),5.1,"Meteor crown"],eclipse:[4,"Moon sigils","Crimson dusk",105,"#ffe899",...kt("eclipse",1),3.8,"Lunar crown"]}});var Qp,as,Ew,Cw,Lw,Rw,Uu=Ie(()=>{Fu();Gp();Wp();Ou();Qp=[["Nest",0,0],["Ember Den",30,0],["Tide Hall",35,1],["Root Grove",40,2],["Storm Spire",50,3],["Forge",60,4],["Watchtower",75,5]],as={identity:Du,dailyTeam:{ember:[106,22],brook:[112,20],fern:[126,18]},collection:{pageSize:8,families:[{id:"first",name:"First Flight",members:["ember","brook","fern","kite"],coins:30,food:12},{id:"roots",name:"Sunlit Roots",members:["ember","fern","sunroot"],coins:30,food:14},{id:"shallows",name:"Reed Pool",members:["brook","puff","sprig"],coins:40,food:16},{id:"forge",name:"Ember Forge",members:["cinder","flint","candle"],coins:55,food:20},{id:"gale",name:"Wind Riders",members:["kite","ribbon","squall","skytide"],coins:65,food:24},{id:"reef",name:"Crystal Reef",members:["opal","coral","jade"],coins:75,food:28},{id:"bloom",name:"Old Canopy",members:["thicket","acorn","orchid"],coins:75,food:28},{id:"polar",name:"Polar Night",members:["aurora","glacier","eclipse"],coins:90,food:32},{id:"stars",name:"Star Seekers",members:["star","comet","jade","eclipse"],coins:120,food:40}]},journey:{week:Hp,levelXP:100,ranks:["Deckhand","Scout","Wayfinder","Cloud Rider","Navigator","Pathfinder","Sky Captain","Star Seeker","Windcaller","Windfarer"],chapters:[{title:"First Light",intro:"I\u2019m Mira. My compass went dark in the storm. Let\u2019s feed your crew and look for its first spark on Reed Beach.",tasks:[["beach","A spark in the sand","Win at Reed Beach.","wins",1,"map",40,20,0],["meal","A hungry friend","Feed any dragon one meal.","meals",1,"care",30,0,8],["farm","Roots in Tidehaven","Build a Farm on your island.","farms",1,"buildings",30,15,0]]},{title:"Ember Trail",intro:"That spark points inland. A warm den will keep our little ones safe while we search Ember Cave.",tasks:[["grow","Growing wings","Raise a dragon to level 2.","level",2,"care",30,0,12],["den","A roof for the crew","Build any elemental habitat.","dens",1,"buildings",30,25,0],["cave","Follow the embers","Clear the first three expeditions.","wins",3,"map",40,30,0]]},{title:"The Reef Bell",intro:"Hear that bell under the waves? Jadestream guards the second spark. Train at the Academy before taking on Mist Reef.",tasks:[["school","School on the shore","Build the Dragon Academy.","school",1,"buildings",30,20,0],["practice","A lesson in courage","Complete one Academy lesson.","lessons",1,"academy",40,0,16],["reef","Ring the bell","Defeat Jadestream at Mist Reef.","wins",4,"map",50,40,0]]},{title:"Through the Canopy",intro:"The compass points to a green flame. Claim Cinder Ridge and follow the old roots to Starflare\u2019s temple.",tasks:[["ridge","A wider horizon","Unlock Cinder Ridge.","ridge",1,"islands",40,35,0],["upgrade","Room to grow","Upgrade a building to level 2.","buildingLevel",2,"upgrade",40,0,18],["temple","The hidden flame","Defeat Starflare at Root Temple.","wins",8,"map",50,45,0]]},{title:"Northern Lights",intro:"We\u2019ve found a trail of stars above the trees. We need a strong flier to cross the clouds at Aurora Peak.",tasks:[["adult","A seasoned flier","Raise a dragon to level 12.","level",12,"care",40,0,24],["stars","Read the sky","Earn 18 campaign stars.","stars",18,"stars",50,40,0],["peak","Into Northsail","Reach and clear Aurora Peak.","wins",9,"map",50,50,0]]},{title:"The Last Beacon",intro:"One spark left. We\u2019ll need every lesson and the light from a hidden vault to guide Eclipsewing home.",tasks:[["scholar","All three arts","Clear all three Academy lessons.","lessons",3,"academy",50,0,30],["vault","Beyond the chart","Win any hidden trial.","trials",1,"trial",60,50,0],["beacon","Light the beacon","Win the Sky Guardian expedition.","wins",12,"map",70,60,0]]}],ending:"The compass shines again. Every dragon can follow its light home. Keep the helm, Keeper. The next chart is yours to draw.",side:[["pair","Two of a kind","Start a pair in the Nest.","pairs",1,"nest",30,15,0],["hatch","A little miracle","Hatch your first dragon.","hatched",1,"nest",40,0,20],["wild","Wild at heart","Hatch a Wild dragon.","wild",1,"wild",40,25,0],["friend","My favorite","Star a friend in the Sanctuary.","favorite",1,"sanctuary",20,0,8],["decor","Make it yours","Place a decoration.","decor",1,"decor",20,10,0],["twelve","A colorful crew","Discover 12 distinct species.","species",12,"book",50,35,0],["bay","The other shore","Unlock Petal Bay.","bay",1,"islands",50,45,0],["flock","Full flight","Raise three dragons to level 3.","flock",3,"care",50,0,25],["alltrials","Secrets of the isles","Win all three hidden trials.","trials",3,"trial",60,60,0]],honors:[["pilot","Reef Pilot","Win your first expedition.","wins",1,14,"#127e9b"],["bloom","Dawn Bloom","Reach Keeper level 2.","rank",2,10,"#bb4562"],["keeper","Nest Keeper","Hatch a dragon.","hatched",1,7,"#9254bc"],["sage","Academy Sage","Master all three lessons.","lessons",3,12,"#266cba"],["pioneer","Isle Pioneer","Reach Keeper level 5.","rank",5,0,"#149775"],["aurora","Aurora Rider","Reach Keeper level 7.","rank",7,2,"#ae5b2f"],["voyager","Sky Warden","Defeat Eclipsewing.","wins",12,8,"#813390"],["crown","Star Crown","Earn all 36 campaign stars.","stars",36,11,"#c98213"],["legend","Windfarer","Reach Keeper level 10.","rank",10,4,"#c43b28"],["elder","Dragon Elder","Raise a dragon to level 20.","level",20,9,"#008879"],["master","Eclipse Master","Complete all 12 Master expeditions.","master",12,3,"#534dba"],["zenith","Zenith","Earn all 36 Master stars.","masterStars",36,13,"#a95027"]]},genetics:{odds:{"00":[80,16,3,.9,.1],"01":[58,30,9,2.5,.5],"02":[30,40,25,4,1],"03":[20,35,30,12,3],"04":[10,25,35,22,8],11:[28,50,17,4,1],12:[14,40,35,9,2],13:[7,27,41,20,5],14:[3,17,37,33,10],22:[0,15,60,22,3],23:[0,9,41,42,8],24:[0,4,31,50,15],33:[0,0,20,65,15],34:[0,0,12,53,35],44:[0,0,5,35,60]},mutations:{"Alternate color":15,"Rare markings":8,"Special horns":5,"Unique wings":3,"Elemental aura":2,Albino:.5,Prismatic:.1},inheritancePoints:25,legendaryPoints:1,guaranteeAt:20,rewardStars:36,hpBonus:[0,2,4,6,8],atkBonus:[0,0,1,1,2],nicknameLimit:20},care:{beds:[1,2,3],secondHabitatWins:4,farmWins:[0,4,8],startFood:16,meals:4,serving:[4,6,8,10,12,14,16,18,21,24,27,30,34,38,42,46,50,54,60],yieldPercent:[100,125,150],crops:[{name:"Rubyberries",level:1,minutes:3,coins:0,food:8},{name:"Sungrain",level:2,minutes:10,coins:6,food:24},{name:"Moonplums",level:3,minutes:30,coins:15,food:48}]},land:{regions:[["Tidehaven",0,0,470,512],["Cinder Ridge",100,4,1250,276],["Petal Bay",180,8,1190,714]],millBonus:8,goods:[...Qp.map((n,e)=>[...n,e===6?2:3,e===6?2:3,"Buildings",e]),["Market",25,0,3,2,"Buildings",9],["Windmill",55,2,3,3,"Buildings",16],["Dragon Fountain",30,1,2,2,"Decor",10],["Blossom Tree",15,0,2,2,"Decor",12],["Amethyst",20,2,2,2,"Decor",13],["Lantern",6,0,1,1,"Decor",14],["Garden Fence",8,0,2,1,"Decor",15],["Sun Guardian",120,8,3,3,"Decor",17],["Ancient Arch",45,3,3,2,"Decor",11],["Brush",10,0,2,2,"Obstacle",7],["Boulders",25,0,2,2,"Obstacle",8],["Ruins",50,0,2,2,"Obstacle",11],["Farm",25,0,3,3,"Buildings",18],["Dragon Academy",60,1,3,3,"Buildings",21]]},academy:{building:20,power:1,vitality:6,recovery:2,alternatives:{Fire:{technique:{name:"Smoke Screen",scale:1.02,weaken:.38,counters:1},skill:{name:"Phoenix Feather",scale:1.52,heal:19,expose:.18},ultimate:{name:"Forge Heart",scale:2.05,heal:26,weaken:.42,counters:2}},Water:{technique:{name:"Brine Fang",scale:1.2,expose:.12},skill:{name:"Riptide Spear",scale:1.83,expose:.27},ultimate:{name:"Tidal Lance",scale:2.49,expose:.32,refund:1}},Nature:{technique:{name:"Nectar Sip",scale:1.03,heal:12},skill:{name:"Snaring Vines",scale:1.48,freeze:!0},ultimate:{name:"Briar Storm",scale:2.36,burn:8,ticks:2,expose:.24}},Storm:{technique:{name:"Rain Charm",scale:1.04,heal:10},skill:{name:"Chain Spark",scale:1.56,burn:6,ticks:2,refund:1},ultimate:{name:"Thunder Ward",scale:2,freeze:!0,heal:19}}},student:{hp:100,atk:20},lessons:[{name:"Element Relay",objective:"Mark a rival, then trigger a combo with Tag Strike.",target:4,minTurns:4,hp:220,atk:10,focus:0},{name:"Break the Cage",objective:"Stop Briar Cage with your signature.",target:2,minTurns:2,hp:360,atk:14,focus:1},{name:"Final Blow",objective:"Knock out the rival with a direct ultimate.",target:5,minTurns:4,hp:80,atk:24,focus:0}]},phaseMs:1800*1e3,removal:{Kratt:10,Stein:25},plots:Qp,buildStep:35,buildMax:3,hpBuff:6,atkBuff:2,shotMs:350,specialMs:590,powerInterval:3,powerScale:1.3,perfectFocus:2,duelHp:100,duelAtk:24,duelLimit:60,duelPoll:2200,growth:[1,5,12],evolutionMs:3e3,maxLevel:20,progression:{version:3,legacy:[1,5,8,12,15],firstFood:[8,12,20,36,42,52,66,86,88,100,116,156],replayFood:[12,14,16,20,22,24,26,30,32,36,40,48],suggested:[1,1,2,3,3,4,5,6,6,7,8,9],masterFirstCoins:120,masterReplayCoins:60,masterStarCoins:30,goals:{tag:"Use Tag Strike twice",guard:"Land a Perfect Guard",signature:"Cast two signatures",technique:"Use a technique",relay:"Switch the lead twice",ultimate:"Cast an ultimate",break:"Interrupt the guardian",survive:"Keep all three alive"}},mastery:{ranks:3,pointLevels:[2,7,12,15,20],fang:{title:"Sunfang",atk:2,threshold:.5,hunt:1.15,koFocus:1},scale:{title:"Tideguard",hp:12,bonusHeal:6,surviveHp:1},wing:{title:"Stormwing",startFocus:1,entryScale:.75,share:1}},advantageous:1.45,disadvantaged:.76,guardReduction:.42,guardHeal:8,precision:{sweepMs:1500,good:1.1,perfect:1.22,goodRadius:.17,perfectRadius:.075,centers:[.58,.71,.48,.63],feedbackMs:510},signatures:{ember:{kind:"Burning",burn:7,ticks:2},brook:{kind:"Frozen",freeze:!0},fern:{kind:"Mend",heal:20},kite:{kind:"Exposed",expose:.45},cinder:{kind:"Burning",burn:5,ticks:2,heal:7},opal:{kind:"Weakened",weaken:.3,counters:2,heal:6},thicket:{kind:"Weakened",weaken:.5,counters:2},aurora:{kind:"Exposed",expose:.25,refund:1},star:{kind:"Burning",burn:6,ticks:3},sunroot:{kind:"Mend",heal:14,refund:1},skytide:{kind:"Weakened",weaken:.35,counters:2,expose:.2},jade:{kind:"Frozen",freeze:!0,heal:6},puff:{kind:"Weakened",weaken:.65,counters:1,refund:1},sprig:{kind:"Mend",heal:12,expose:.3},flint:{kind:"Exposed",expose:.35,burn:6,ticks:1},ribbon:{kind:"Exposed",expose:.55},coral:{kind:"Mend",heal:24},acorn:{kind:"Weakened",weaken:.45,counters:1,heal:14},candle:{kind:"Burning",burn:9,ticks:1,refund:1},squall:{kind:"Weakened",weaken:.35,counters:3},glacier:{kind:"Frozen",freeze:!0,expose:.15},orchid:{kind:"Mend",heal:10,weaken:.25,counters:3},comet:{kind:"Burning",burn:12,ticks:1,expose:.25},eclipse:{kind:"Exposed",expose:.35,weaken:.5,counters:1}},abilities:{techniqueCost:1,ultimateCost:3,ultimateMs:820,techniques:{ember:{name:"Cinder Fang",scale:1.14,expose:.2},brook:{name:"Foam Guard",scale:1.06,weaken:.35,counters:1},fern:{name:"Briar Snare",scale:1.12,weaken:.25,counters:1},kite:{name:"Arc Needle",scale:1.1,burn:6,ticks:1},cinder:{name:"Copper Bash",scale:1.08,weaken:.3,counters:1},opal:{name:"Pearl Lance",scale:1.08,expose:.25},thicket:{name:"Thorn Toss",scale:1.16,expose:.15},aurora:{name:"Dawn Wind",scale:1.08,heal:9},star:{name:"Flare Lens",scale:1.04,expose:.28},sunroot:{name:"Solar Seed",scale:1.06,burn:4,ticks:2},skytide:{name:"Sail Cutter",scale:1.18,expose:.14},jade:{name:"Jade Coil",scale:1.12,weaken:.2,counters:2},puff:{name:"Dew Drop",scale:1.04,heal:12},sprig:{name:"Root Hook",scale:1.1,weaken:.3,counters:1},flint:{name:"Magma Bite",scale:1.12,burn:5,ticks:1},ribbon:{name:"Silk Current",scale:1.06,weaken:.22,counters:2},coral:{name:"Shell Echo",scale:1.1,expose:.23},acorn:{name:"Oak Spur",scale:1.08,expose:.24},candle:{name:"Lantern Kiss",scale:1.07,heal:10},squall:{name:"Wind Shear",scale:1.06,expose:.27},glacier:{name:"Ice Mirror",scale:1.1,heal:8},orchid:{name:"Petal Dart",scale:1.16,expose:.18},comet:{name:"Tail Sweep",scale:1.12,weaken:.27,counters:1},eclipse:{name:"Night Spark",scale:1.08,burn:5,ticks:2}},ultimates:{ember:{name:"Crown of Embers",scale:2.35,burn:10,ticks:2,expose:.2},brook:{name:"Winter Tide",scale:2.08,freeze:!0,heal:14},fern:{name:"Heart of the Grove",scale:2.12,heal:30,weaken:.35,counters:2},kite:{name:"Forked Horizon",scale:2.4,expose:.5,refund:1},cinder:{name:"Molten Aegis",scale:2.22,burn:8,ticks:2,weaken:.45,counters:1},opal:{name:"Moonlit Abyss",scale:2.2,weaken:.55,counters:2,heal:15},thicket:{name:"Ancient Grasp",scale:2.04,freeze:!0,expose:.38},aurora:{name:"Polar Tempest",scale:2.28,expose:.35,heal:18},star:{name:"Supernova",scale:2.48,burn:12,ticks:1,refund:1},sunroot:{name:"Solstice Bloom",scale:2.26,heal:25,refund:1},skytide:{name:"Eye of the Storm",scale:2.14,freeze:!0,expose:.28},jade:{name:"Emerald Maelstrom",scale:2.1,freeze:!0,weaken:.3,counters:2},puff:{name:"Fogbound Sea",scale:2.16,weaken:.6,counters:2,refund:1},sprig:{name:"Bramble Rush",scale:2.32,heal:16,expose:.34},flint:{name:"Caldera Crash",scale:2.36,expose:.4,burn:7,ticks:2},ribbon:{name:"Tempest Waltz",scale:2.3,expose:.6,weaken:.28,counters:1},coral:{name:"Song of the Deep",scale:2.06,heal:36,expose:.25},acorn:{name:"Ironwood Oath",scale:2.14,heal:24,weaken:.45,counters:2},candle:{name:"Everflame",scale:2.2,burn:9,ticks:3,heal:12},squall:{name:"Hurricane Fang",scale:2.34,weaken:.45,counters:2,refund:1},glacier:{name:"Absolute Zero",scale:2.02,freeze:!0,refund:1},orchid:{name:"Garden of Dreams",scale:2.08,freeze:!0,heal:15},comet:{name:"Orbital Blaze",scale:2.55,burn:10,ticks:1,expose:.16},eclipse:{name:"Total Eclipse",scale:2.24,expose:.5,weaken:.4,counters:2}},combos:{FireWater:{name:"Steam Burst",bonus:18},FireNature:{name:"Wildfire",burn:10,ticks:2},FireStorm:{name:"Thunderclap",expose:.55},NatureWater:{name:"Bloom",heal:24},StormWater:{name:"Static Surge",weaken:.5,counters:2},NatureStorm:{name:"Tailwind",refund:1,heal:8}}},tag:{bannerMs:500,cost:1,opener:.55,finisher:.85,knockoutFocus:1},focusMax:3,skillCost:2,skillMultiplier:1.72,switchReduction:.78,victoryBase:40,firstClearBonus:40,medalReward:20,scoreBase:1e3,scorePerTurn:22,scorePerHp:3,maxTurns:70,elements:["Fire","Water","Nature","Storm"],strong:{Fire:"Nature",Nature:"Storm",Storm:"Water",Water:"Fire"},dragons:[{id:"ember",name:"Embertail",element:"Fire",skill:"Solar Burst",color:"#ee8254",accent:"#ffcf6d",unlock:0,form:0},{id:"brook",name:"Reedwing",element:"Water",skill:"Tidal Wave",color:"#55beca",accent:"#a7f5e9",unlock:0,form:1},{id:"fern",name:"Mossback",element:"Nature",skill:"Primal Force",color:"#80b56a",accent:"#dbec9b",unlock:0,form:2},{id:"kite",name:"Galespark",element:"Storm",skill:"Thunder Trail",color:"#a89ce5",accent:"#ecdeff",unlock:1,form:3},{id:"cinder",name:"Copperhide",element:"Fire",skill:"Flame Crown",color:"#c56751",accent:"#ffd083",unlock:3,form:2},{id:"opal",name:"Pearlfin",element:"Water",skill:"Moon Current",color:"#668cd6",accent:"#d2f8ff",unlock:5,form:3},{id:"thicket",name:"Barkhorn",element:"Nature",skill:"Giant Root",color:"#557e62",accent:"#c8f3a1",unlock:7,form:0},{id:"aurora",name:"Northsail",element:"Storm",skill:"Sky Rift",color:"#9775c8",accent:"#ffb9ec",unlock:9,form:1},{id:"star",name:"Starflare",element:"Fire",skill:"Starfall",color:"#ef9c6a",accent:"#fff5ba",unlock:12,form:3},{id:"sunroot",name:"Sunroot",element:"Nature",skill:"Sun Bloom",color:"#dbab67",accent:"#edecaa",unlock:0,form:2,recipe:["ember","fern"]},{id:"skytide",name:"Skytide",element:"Storm",skill:"Cloudburst",color:"#78b7d6",accent:"#e0c6ff",unlock:6,form:1,recipe:["brook","kite"]},{id:"jade",name:"Jadestream",element:"Water",skill:"Jade Flood",color:"#53bca0",accent:"#d8ffbb",unlock:10,form:0,recipe:["fern","opal"]},{id:"puff",name:"Mistpuff",element:"Water",skill:"Bubble Barrage",color:"#62cdc9",accent:"#d0ffff",unlock:0,form:1,recipe:["ember","brook"],lore:"Mistpuff carries fresh rain in its cheeks and sneezes tiny clouds when startled."},{id:"sprig",name:"Sprigstep",element:"Nature",skill:"Briar Leap",color:"#70cb9a",accent:"#dcffab",unlock:1,form:2,recipe:["brook","fern"],lore:"A trail of curled ferns marks every shortcut Sprigstep takes through the woods."},{id:"flint",name:"Flintjaw",element:"Fire",skill:"Basalt Break",color:"#e57848",accent:"#ffba6a",unlock:3,form:0,recipe:["ember","cinder"],lore:"Flintjaw taps its heavy tail against the cliffs to hear where the lava runs."},{id:"ribbon",name:"Ribbonbolt",element:"Storm",skill:"Static Spiral",color:"#b98ee4",accent:"#ffe7ff",unlock:2,form:3,recipe:["ember","kite"],lore:"Sailors watch its fluttering horns to spot a change of wind before the sails turn."},{id:"coral",name:"Coralbell",element:"Water",skill:"Reef Chime",color:"#5f8cdb",accent:"#ffaea7",unlock:5,form:1,recipe:["brook","opal"],lore:"The shell on its tail rings at low tide to guide stranded reef fish home."},{id:"acorn",name:"Acornshield",element:"Nature",skill:"Oakwall Roll",color:"#ab6939",accent:"#cded75",unlock:7,form:2,recipe:["fern","thicket"],lore:"Acornshield curls around fallen seeds until their first roots take hold."},{id:"candle",name:"Candlewick",element:"Fire",skill:"Wick Flare",color:"#eaa447",accent:"#fff1bc",unlock:4,form:0,recipe:["cinder","fern"],lore:"On foggy nights Candlewick perches on the pier and lights the last boat in."},{id:"squall",name:"Squallfin",element:"Storm",skill:"Gale Sweep",color:"#6168ba",accent:"#fff382",unlock:6,form:3,recipe:["kite","cinder"],lore:"One sweep of its fins parts a rainstorm just long enough for the gulls to pass."},{id:"glacier",name:"Glacierune",element:"Water",skill:"Crystal Surge",color:"#85bde5",accent:"#e3ffff",unlock:9,form:1,recipe:["opal","aurora"],lore:"Each winter a new blue line freezes into its crest, recording the coldest night."},{id:"orchid",name:"Orchidveil",element:"Nature",skill:"Petal Veil",color:"#53b897",accent:"#ff9dde",unlock:8,form:2,recipe:["thicket","opal"],lore:"When its frill opens at dusk, moths gather to dance in the perfumed air."},{id:"comet",name:"Cometmane",element:"Fire",skill:"Meteor Pounce",color:"#ed5355",accent:"#ffe88b",unlock:12,form:0,recipe:["star","cinder"],lore:"Its fiery mane sheds gold sparks that drift over Tidehaven like a shower of stars."},{id:"eclipse",name:"Eclipsewing",element:"Storm",skill:"Midnight Arc",color:"#625faa",accent:"#ffdd76",unlock:11,form:3,recipe:["aurora","kite"],lore:"At midnight it stretches its wings across the bay and traces lost constellations."}].map(n=>({...n,...Nu(n.id)})),atlas:{starsToReveal:6,trialFood:30,miniHp:12,miniAtk:2,bossHp:24,bossAtk:3,ward:.65,rootGuard:.8,stormFury:1.18},encounters:{threshold:.7,repeat:3,expose:.25,surgeMs:650,guardians:{ward:{name:"Riptide",window:1,scale:1.45,drain:1,hint:"Guard",element:"Water"},root:{name:"Briar Cage",window:2,scale:1.35,restore:10,hint:"Skill or Tag on Starflare",element:"Nature"},fury:{name:"Nightfall",window:1,scale:1.55,hint:"Switch or Tag",element:"Storm"}}},trials:[{name:"Sunken Vault",region:"Tidehaven",foes:["coral","puff","skytide"],hp:98,atk:24,target:15,boss:2,trial:0,coins:100},{name:"Thorn Maze",region:"Mosscrest",foes:["acorn","sunroot","orchid"],hp:175,atk:34,target:20,boss:2,trial:1,coins:160},{name:"Midnight Rift",region:"Northsail",foes:["glacier","squall","comet"],hp:245,atk:45,target:25,boss:2,trial:2,coins:220}],masterStages:[["Glasswater","puff sprig flint",218,43,22,10,60,156,"tag"],["Thunder Bay","aurora ribbon coral",226,45,23,10,66,182,"guard"],["Ashen Keep","candle jade cinder",231,46,25,11,72,208,"signature","mini"],["Tidal Crown","opal comet jade",250,47,24,12,80,234,"break","ward"],["Thornwatch","orchid acorn kite",256,49,25,12,86,254,"technique"],["Moon Garden","coral ember thicket",268,50,26,13,94,280,"relay"],["Blazing Grove","sunroot squall glacier",279,51,27,14,100,304,"ultimate","mini"],["Solar Thorn","ribbon opal star",290,52,27,15,108,336,"break","root"],["Frostline","glacier sprig squall",298,53,27,15,116,358,"signature"],["Falling Stars","star comet candle",300,55,26,16,124,390,"survive"],["Storm Citadel","skytide fern aurora",314,57,29,17,132,414,"tag","mini"],["Last Eclipse","jade star eclipse",326,59,30,18,148,480,"break","fury"]].map(([n,e,t,i,r,s,o,a,c,l],h)=>({name:n,foes:e.split(" "),hp:t,atk:i,target:r,level:s,food:o,firstFood:a,goal:c,master:h,region:["Tidehaven","Mosscrest","Northsail"][Math.floor(h/4)],...l?{trait:l,boss:2}:{}})),stages:[{name:"Reed Beach",region:"Tidehaven",foes:["brook","fern","ember"],hp:25,atk:15,target:7},{name:"Wind Pass",region:"Tidehaven",foes:["kite","fern","puff"],hp:53,atk:16,target:12},{name:"Ember Cave",boss:2,trait:"mini",region:"Tidehaven",foes:["ember","fern","flint"],hp:68,atk:21,target:13},{name:"Mist Reef",boss:2,trait:"ward",region:"Tidehaven",foes:["brook","kite","jade"],hp:86,atk:25,target:16},{name:"Verdant Ridge",region:"Mosscrest",foes:["fern","cinder","ribbon"],hp:102,atk:26,target:17},{name:"Pearl Strait",region:"Mosscrest",foes:["opal","kite","ember"],hp:123,atk:28,target:19},{name:"Scorched Woods",boss:2,trait:"mini",region:"Mosscrest",foes:["cinder","thicket","brook"],hp:144,atk:31,target:20},{name:"Root Temple",boss:2,trait:"root",region:"Mosscrest",foes:["thicket","fern","star"],hp:166,atk:34,target:22},{name:"Aurora Peak",region:"Northsail",foes:["aurora","kite","cinder"],hp:178,atk:36,target:22},{name:"Moon Lake",region:"Northsail",foes:["opal","aurora","thicket"],hp:197,atk:39,target:24},{name:"Stargate",boss:2,trait:"mini",region:"Northsail",foes:["star","opal","cinder"],hp:218,atk:43,target:25},{name:"Sky Guardian",boss:2,trait:"fury",region:"Northsail",foes:["thicket","aurora","eclipse"],hp:241,atk:46,target:27}]},Ew=as.genetics,Cw=as.mastery,Lw=as.abilities,Rw=as.academy});var ya,$2,Xp,je,We,ls=Ie(()=>{Uu();Ou();Fu();ya=Object.freeze([...Zp]),$2={voltclaw:["Voltclaw",0,"Assassin","Forked Spark","Live Current","The first hit deals 12% more damage."],ashdrift:["Ashdrift",0,"Controller","Drifting Haze","Soft Landing","Reduce the first hit taken by 10%."],cinderwing:["Cinderwing",1,"Bruiser","Coal Fan","Afterburn","A successful spell leaves a 4 HP burn for two turns."],duskfire:["Duskfire",2,"Mage","Black Flame","Last Light","Spells deal 18% more damage against a burning target."],nightveil:["Nightveil",0,"Controller","Ghostlight","Cold Shadow","Reduce incoming spell damage by 10%."],wraith:["Wraith",3,"Controller","Veil of Mists","Fade Away","The first strike below half health deals 40% less damage."],sunburst:["Sunburst",2,"Mage","Arc Flash","Solar Flare","A full focus bar boosts spell damage by 18%."],tempest:["Tempest",2,"Controller","Charged Cloud","Static Fog","A marked rival deals 18% less damage."],nightbolt:["Nightbolt",3,"Assassin","Silent Bolt","Night Hunt","Deal 24% more damage to a rival below half health."],brine:["Brinespark",1,"Healer","Salt Surge","Conductivity","When a spell lands, restore 8 HP to the weakest ally."],briar:["Briarthorn",2,"Tank","Thorn Ward","Backlash","Reflect 8 HP on the first direct hit each turn."],umbra:["Umbracrown",4,"Mage","Total Eclipse","Crown of Dusk","Spells against marked foes deal 25% more damage and restore 12 HP."],dew:["Dewdrop",0,"Healer","Dew Kiss","First Sip","The first heal on a wounded ally restores 5 extra HP."],soot:["Sootpaw",0,"Bruiser","Cinder Swipe","Warm Pads","Striking a burning rival restores 4 HP."],thimble:["Thimblethorn",1,"Tank","Burr Wall","Snag","The first rival to strike this dragon loses 6 HP."],glass:["Glasswing",1,"Assassin","Prism Cut","Fine Edge","Strikes deal 15% more damage to rivals at full HP."],nettle:["Nettlespark",1,"Bruiser","Stinging Lash","Static Barbs","After taking a spell hit, the next strike deals 9 extra damage."],moth:["Sunmoth",2,"Mage","Lantern Dust","Sunspots","Spells against marked rivals restore 10 focus."],bell:["Bellfrost",2,"Healer","Chime of Ice","Clear Note","Healing a marked ally also removes the mark."],hook:["Galehook",2,"Assassin","Scythe Dive","Crosswind","The first strike after switching in deals 20% more damage."],fox:["Foxfire",2,"Controller","Phantom Trail","Decoy","The first time a rival marks this dragon, that rival is also marked."],amber:["Amberkeep",3,"Tank","Resin Guard","Hardening","Each hit taken reduces the next hit by 5%, up to 20%. Switching out resets the reduction."],lace:["Moonlace",3,"Healer","Silver Thread","Moon Pool","Healing another dragon also restores 12 HP to Moonlace."],rime:["Rimefang",3,"Bruiser","Hail Bite","Cold Snap","The first strike below half HP deals 24 extra damage."],dawn:["Dawnchorus",4,"Healer","Morning Song","First Light","Once per battle, when an ally falls below half HP and survives, restore 25 HP to that ally."],solstice:["Solstice",4,"Tank","Sunwheel","Longest Day","Once per battle, a hit that would knock out Solstice leaves it at 1 HP."]},Xp=[["ember","Fire",106,"","Banked heat","Attack","One of the two flame keepers in your first nest."],["brook","Water",103,"","River sense","HP","A spring healer in your first nest."],["fern","Nature",110,"","Thick hide","HP","A guardian from the first grove in your nest."],["voltclaw","Electric",108,"","Quick paws","Attack","The striped hunter in your first nest."],["ashdrift","Smoke",104,"ember brook","Soft wings","HP","Cool a flame with river water. Catch the smoke before it clears."],["cinderwing","Fire Smoke",133,"ember ember","Hot ash","Attack","Bring together two different Embertails. One flame smoulders inside the other."],["duskfire","Fire Dark",159,"ember cinderwing","Night sight","Attack","Return the smoky flame to a pure flame. The embers turn black."],["nightveil","Dark",111,"ashdrift duskfire","Silent flight","Attack","Let pure smoke smother the last light in a black flame."],["wraith","Smoke Dark",198,"ashdrift nightveil","Mist walker","HP","Give the drifting smoke a shadow of its own."],["sunburst","Fire Electric",163,"ember voltclaw","Superheated","Attack","Send a striped hunter\u2019s spark through a living flame."],["tempest","Smoke Electric",155,"ashdrift voltclaw","Cloud runner","Attack","Charge a cloud of pure smoke with the striped hunter."],["nightbolt","Dark Electric",202,"nightveil voltclaw","Silent strike","Attack","Send a spark through the blue ghost flame of the night."],["brine","Water Electric",129,"brook voltclaw","Salt scales","HP","A river healer and a striped hunter cross paths in the surf."],["briar","Nature Dark",166,"fern nightveil","Barbed hide","HP","Grow thorns where the forest meets the blue ghost flame."],["umbra","Dark Smoke Electric",248,"wraith nightbolt","Eclipse bearer","Attack","Bind the ghost of the mist to the lightning that hunts after dusk."],["kite","Storm",131,"brook tempest","Tailwind","Attack","Rain falls when a river meets a charged cloud. Follow the wind."],["cinder","Fire Earth",139,"ember ashdrift","Copper scales","HP","Temper glowing ash in the heat of an Embertail."],["opal","Water Light",161,"brook brine","Pearl scales","HP","Let a river healer wash the salt from a charged pearl."],["thicket","Nature Earth",165,"fern sunroot","Rooted","HP","Return the sun-warmed roots to the first grove to grow a horned oak."],["aurora","Storm Light",207,"kite opal","Polar wind","Attack","Carry the light of a pearl into a thundercloud."],["star","Fire Light",246,"sunburst aurora","Starlight","Attack","Bring the sun\u2019s electric flare to the northern lights."],["sunroot","Nature Fire",134,"ember fern","Sun fed","HP","Warm the forest guardian with a little living fire."],["skytide","Water Storm",194,"brook kite","Rain caller","HP","Lift river water on the wings of a storm."],["jade","Water Nature",242,"brook orchid","Jade scales","HP","Bathe the dusk orchid in the first river until its scales turn to jade."],["puff","Water Smoke",105,"brook ashdrift","Bubble breath","Attack","Send smoke back over the river until it becomes a fine mist."],["sprig","Nature Water",108,"brook fern","Spring step","Attack","Water the first grove to wake its smallest sprout."],["flint","Earth Fire",137,"ember cinder","Basalt hide","HP","Heat the copper guardian in a pure flame until the rocks split."],["ribbon","Storm Fire",132,"ember kite","Wind dancer","Attack","Let the storm catch a flame and pull it into a ribbon."],["coral","Water Light",158,"brook opal","Reef call","HP","A river healer can make a moon pearl ring like a bell."],["acorn","Nature Earth",164,"fern thicket","Oak plates","HP","Bring the horned oak back to its first grove for shelter."],["candle","Fire Nature",130,"cinder fern","Wax coat","HP","A copper spark and leaves can keep a tiny flame alive."],["squall","Storm Earth",168,"kite cinder","Gust rider","Attack","Let a storm catch the edge of a copper shell."],["glacier","Ice Light",199,"opal aurora","Glacial shell","HP","Chill a moon pearl under the northern lights."],["orchid","Nature Light",201,"thicket opal","Night bloom","HP","A horned tree flowers when a moon pearl opens."],["comet","Fire Earth Light",252,"star cinder","Meteor core","Attack","Wrap a burning star in copper and cast it across the sky."],["eclipse","Storm Dark Light",255,"aurora kite","Night sky","HP","Fold the northern lights back into their first storm."],["dew","Water Nature",103,"sprig puff","Morning mist","HP","Catch a bead of river mist on the smallest sprout."],["soot","Fire Smoke",110,"candle ashdrift","Coal paws","Attack","Blow a soft cloud of ash over a tiny candle flame."],["thimble","Nature Earth",135,"acorn sprig","Burr shell","HP","Tuck a sprout under the round shield of an acorn."],["glass","Ice Earth",138,"flint glacier","Obsidian edge","Attack","Strike a flint against a glacier to cut a wing of glass."],["nettle","Nature Electric",131,"briar voltclaw","Prickly vines","Attack","Send the striped hunter\u2019s spark down a thorny briar."],["moth","Light Nature",157,"dew candle","Sun dust","Attack","A dewdrop catches a candle\u2019s glow. Something stirs in the leaves."],["bell","Water Ice",160,"coral glass","Frozen chime","HP","Ring a coral bell with the edge of a glass wing."],["hook","Storm Fire",166,"ribbon squall","Hooked tail","Attack","Let a squall curl a bright ribbon into a hook."],["fox","Smoke Dark",162,"soot nightveil","False trail","HP","Follow sooty paw prints into the night veil. Three lights lead you astray."],["amber","Earth Nature Electric",204,"thimble nettle","Amber plates","HP","Seal a stinging nettle in the resin of a thimble-shaped burr."],["lace","Light Dark",196,"moth fox","Silk mantle","HP","Guide a sunlit moth towards the fox\u2019s three ghost lights."],["rime","Ice Storm",206,"bell hook","Frost bite","Attack","Swing a frozen bell from the hook of a gale. Listen for the crack of hail."],["dawn","Nature Light",244,"lace amber","Song feathers","HP","Drape moonlit lace over an amber keep. The first note wakes the forest."],["solstice","Ice Light Storm",254,"dawn rime","Sun disc","HP","Let the dawn chorus reach the fangs of winter. The sun holds still above the ice."]],je=Object.freeze(Xp.map(n=>n[0])),We=Object.freeze(Object.fromEntries(Xp.map(([n,e,t,i,r,s,o],a)=>{let c=as.dragons.find(T=>T.id===n),[l,h,f,d,p,y]=c?[c.name,Bu[n][0],c.role,c.skill,c.passive.name,Vp(n)]:$2[n],g=Object.freeze(i?i.split(" "):[]),m=Object.freeze(e.split(" ")),u={Tank:.69,Bruiser:.57,Controller:.53,Mage:.41,Healer:.54,Assassin:.35}[f],x=(h+1)*(s==="HP"?4:1),b=Math.round(2*t*u)+(s==="HP"?x:0),v=Math.round(t*(1-u)/2)+(s==="Attack"?x:0);return[n,Object.freeze({id:n,no:a+1,name:l,tier:h,rarity:ya[h],elements:m,role:f,skill:d,trait:r,traitStat:s,traitBonus:x,passive:p,effect:y,power:t,hp:b,attack:v,parents:g,hint:o})]})))});function j2(n,e){return!Xs.has(n)||!Xs.has(e)?null:zu.get(Yp(n,e))??null}function xa(){return{version:2,roster:Vu.map((e,t)=>({id:t+1,species:e,parents:[],generation:0}))}}function qp(n,e){if(!Number.isSafeInteger(e)||e<1||e>n.roster.length)return null;let t=n.roster[e-1];return t?.id!==e||!Xs.has(t.species)||!Number.isSafeInteger(t.generation)||t.generation<0?null:t}function Gu(n,e,t){if(!Hu(n)||e===t)return null;let i=qp(n,e),r=qp(n,t);if(!i||!r)return null;let s=j2(i.species,r.species);return s?{id:n.roster.length+1,species:s,parents:[Math.min(e,t),Math.max(e,t)],generation:1+Math.max(i.generation,r.generation)}:null}function $p(n,e,t){let i=Gu(n,e,t);if(!i)return null;let{species:r}=i;return{species:r,fresh:!n.roster.some(s=>s.species===r),reason:We[r].hint}}function jp(n,e,t){let i=Gu(n,e,t);return i?{version:2,roster:[...n.roster,i]}:null}function Wu(n,e){if(!Hu(n))return null;let t=new Map;for(let o of n.roster){t.has(o.species)||t.set(o.species,[]);let a=t.get(o.species);a.length<2&&a.push(o.id)}let i=e===void 0?je.find(o=>!t.has(o)):e;if(!Xs.has(i)||t.has(i))return null;let r=new Set;function s(o){if(r.has(o))return null;r.add(o);let[a,c]=We[o].parents;if(!a||!c)return null;let l=t.get(a)?.[0];if(!l)return s(a);let h=t.get(c)?.[a===c?1:0];return h?{parents:[l,h],species:o,goal:i}:s(c)}return s(i)}function Jp(n){let e=xa();try{let t=typeof n=="string"?JSON.parse(n):n;if(!Hu(t))return e;for(let i of e.roster){let r=t.roster[i.id-1];if(r?.id!==i.id||r.species!==i.species||!Array.isArray(r.parents)||r.parents.length)return e}for(let i=Vu.length;i<t.roster.length;i++){let r=t.roster[i];if(r?.id!==i+1||!Array.isArray(r.parents)||r.parents.length!==2)break;let s=Gu(e,r.parents[0],r.parents[1]);if(!s||r.species!==s.species)break;e.roster.push(s)}}catch{}return e}var Vu,Xs,Yp,zu,Hu,Zu=Ie(()=>{ls();Vu=["ember","ember","brook","fern","voltclaw"],Xs=new Set(je),Yp=(n,e)=>JSON.stringify(n<e?[n,e]:[e,n]),zu=new Map;for(let n of je){let{parents:e}=We[n];if(!e.length)continue;let[t,i]=e,r=Yp(t,i);if(e.length!==2||!Xs.has(t)||!Xs.has(i)||zu.has(r))throw new Error("Invalid or duplicate family recipe for "+n);zu.set(r,n)}Hu=n=>n?.version===2&&Array.isArray(n.roster)&&n.roster.length>=Vu.length});function Ot(n,e=Date.now()){if(n.generation===0)return{age:2,remaining:0,lesson:!1,progress:1,duration:0};let t=n.species==="ashdrift"?12e4:K2[n.generation],i=rm(n.lessons),r=(i&1?t/3:0)+(i&2?t/6:0),s=Math.max(0,e-n.born),o=Math.min(t,Math.max(s+r,i&2?t/2:0)),a=o>=t?2:o>=t/3?1:0;return{age:a,remaining:t-o,lesson:a<2&&!(i&1<<a),progress:o/t,duration:t}}function Qu(n,e){if(!je.includes(n)||e!==0&&e!==1)return[];let t=We[n].no*29+e*103,i=t%4,r=[Kp[i]];for(t=Math.floor(t/4);r.length<(e===0?3:5);)i=(i+1+t%3)%4,r.push(Kp[i]),t=Math.floor(t/3);return r}function qs(n,e=Date.now()){let t=Dl(n);if(n.goal)return Wu(t,n.goal);let i=new Set(n.roster.map(o=>o.species)),r=new Set(n.roster.filter(o=>Ot(o,e).age===2).map(o=>o.species)),s=je.find(o=>!i.has(o)&&We[o].parents.every(a=>r.has(a)));return Wu(t,s)}function ba(n){if(!je.includes(n))return[];let{no:e,elements:t}=We[n],i=ey[t[0]],r=Object.keys(sm).filter(o=>o!==i),s=r.splice(e%3,1)[0];return[i,s,r[Math.floor(e/3)%2]]}function Nl(n,e){return!je.includes(n)||!Number.isInteger(e)||e<0||e>3?"":e===3?"The shell cracks. Ready to hatch!":sm[ba(n)[e]][e]}function om(n,e,t){let i=Ys(n,e,t);return i?.fresh?{parents:[Math.min(e,t),Math.max(e,t)],species:i.species,stage:0}:null}function _a(n){let e=Array.isArray(n?.roster)?n.roster:[],{roster:t}=Jp(Dl({roster:e.slice(0,J2)})),i=new Set(va.roster.map(o=>o.species));for(let o=va.roster.length;o<t.length;o++){let a=t[o].species;if(i.has(a)){t.length=o;break}i.add(a),t[o].born=im(e[o].born)?e[o].born:0,t[o].lessons=rm(e[o].lessons)}let r={roster:t,egg:null,goal:null,featured:null},s=n?.egg;if(e.length===t.length&&Array.isArray(s?.parents)&&s.parents.length===2&&va.roster.every(o=>e[o.id-1]?.id===o.id&&e[o.id-1].species===o.species&&Array.isArray(e[o.id-1].parents)&&e[o.id-1].parents.length===0)&&Number.isInteger(s.stage)&&s.stage>=0&&s.stage<=3){let o=om(r,...s.parents);o&&o.species===s.species&&(r.egg={...o,stage:s.stage})}return tm(r,n?.goal)&&(r.goal=n.goal),em(r,n?.featured)&&(r.featured=n.featured),r}function am(n,e,t=Date.now()){if(e?.event!=="brood"||!e.value||typeof e.value!="object"||Array.isArray(e.value))return n;let{action:i,a:r,b:s,species:o,stage:a,step:c,age:l,path:h}=e.value;if(i==="goal")return o===null||tm(n,o)?{...n,goal:o}:n;if(i==="feature")return o===null||em(n,o)?{...n,featured:o}:n;if(i==="lesson"){let d=n.roster.find(m=>m.species===o);if(!d||!Array.isArray(h))return n;let p=Ot(d,t);if(!p.lesson||p.age!==l)return n;let y=Qu(o,l);if(y.length!==h.length||!y.every((m,u)=>h[u]===m))return n;let g=n.roster.slice();return g[d.id-1]={...d,lessons:d.lessons|1<<l},{...n,roster:g}}if(i==="pair"&&!n.egg){let d=om(n,r,s);return!d||o!==void 0&&d.species!==o?n:d.parents.every(p=>Ot(n.roster[p-1],t).age===2)?{...n,egg:d}:n}let{egg:f}=n;if(!f||o!==f.species)return n;if(i==="release")return{...n,egg:null};if(i==="tend"&&f.stage<3&&a===f.stage&&c===ba(o)[a])return{...n,egg:{...f,stage:a+1}};if(i==="hatch"&&f.stage===3&&im(t)){let{roster:d}=jp(Dl(n),...f.parents);return Object.assign(d[d.length-1],{born:t,lessons:0}),{roster:d,egg:null,goal:n.goal===o?null:n.goal,featured:o}}return n}var va,J2,Dl,em,tm,nm,wr,K2,im,rm,Kp,Ys,ey,sm,Xu=Ie(()=>{Zu();ls();va=xa(),J2=va.roster.length+je.filter(n=>We[n].parents.length).length,Dl=n=>({version:va.version,roster:n.roster}),em=(n,e)=>n.roster.some(t=>t.generation>0&&t.species===e),tm=(n,e)=>je.includes(e)&&!n.roster.some(t=>t.species===e),nm=36e5,wr=nm*24,K2=[0,2*nm,wr,3*wr,5*wr,7*wr,10*wr,14*wr,18*wr,21*wr],im=n=>Number.isSafeInteger(n)&&n>=0&&n<=864e13,rm=n=>Number.isInteger(n)&&n>=0&&n<=3?n:0;Kp=["day","rain","night","dusk"];Ys=(n,e,t)=>$p(Dl(n),e,t),ey={Fire:"warm",Earth:"warm",Smoke:"warm",Water:"mist",Ice:"mist",Nature:"sing",Storm:"sing",Dark:"shine",Light:"shine",Electric:"shine"},sm={warm:["The cold shell shivers. It needs warmth.","A chill creeps back under the scales.","The seam feels icy. Warm it gently."],mist:["The shell feels dry. A fine mist would help.","The last drop dries up. The shell is thirsty.","The rim is parched. Sprinkle it with dew."],sing:["A soft hum waits for a voice to join in.","A little voice repeats the first note of a song.","The hatchling chirps half a tune. Finish the melody."],shine:["The markings fade in the dark. Let in more light.","A tiny face turns towards a ray of light.","The last star on the shell needs a little light."]}});var Sr,qu=Ie(()=>{Sr={sunburst:[["voltclaw","play","day","Voltclaw bats a spark across a sunlit rock. Can you catch it?"],["ember","fly","day","High in the blue sky, a second sun slips under Embertail\u2019s wing."]],tempest:[["ashdrift","fly","rain","Ashdrift loops through a rain cloud. A low growl follows every turn."],["nightbolt","play","night","By moonlight Nightbolt starts a game of thunder. The growl answers."]],brine:[["voltclaw","play","rain","Splash with Voltclaw in the rain. A little spark skips from wave to wave."]],briar:[["fern","play","dusk","At sunset Mossback rolls a seed into the shadows. Roll it back."],["nightveil","fly","rain","Nightveil soars above the rain. A trail of thorns grows from the seed."]],kite:[["nightbolt","fly","rain","Ride the rain with Nightbolt. A forked tail steers against the wind."]],cinder:[["cinderwing","play","dusk","Play a tapping game with Cinderwing at dusk. A copper shell taps back."]],opal:[["brook","play","night","Play marbles with Reedwing by moonlight. One rolls away against the tide."],["wraith","fly","dusk","Soar with Wraith at sunset. A pink fin carries the lost marble out to sea."]],thicket:[["fern","play","day","Mossback drums on a sunny stump. Join in and feel the roots stir."],["umbra","play","rain","Splash the roots with Umbracrown in the rain. Two little antlers rise."]],aurora:[["duskfire","fly","night","Duskfire glides under the stars. A green ribbon trails from the north."],["nightveil","play","dusk","At sunset, Nightveil catches one end of the ribbon. Tug the other."],["umbra","fly","dusk","Ride the last rays with Umbracrown. The ribbon unfolds into a sail."]],star:[["ember","fly","night","Embertail races the moon across the sky. One star falls behind."],["voltclaw","play","night","Voltclaw juggles the fallen star in the dark. A red tip begins to glow."],["cinderwing","fly","day","Fly with Cinderwing in full sunlight. The red star casts a winged shadow."]],sunroot:[["ember","play","rain","Join Embertail\u2019s puddle game in the rain. A warm root curls around a claw."]],skytide:[["brook","fly","dusk","Reedwing climbs at sunset. A stream rises from the sea in a perfect arc."],["wraith","play","rain","Wraith skips stones up the stream in the rain. Try for three skips."],["nightbolt","fly","day","From high above, Nightbolt sees a sunlit tide breaking across the clouds."]],jade:[["fern","fly","dusk","Glide over the river with Mossback at dusk. A flower floats upstream."],["brook","play","day","Reedwing nudges the flower into a sunny pool. Chase the green ripples."],["ashdrift","fly","night","In the moonlight, Ashdrift circles a green scale as wide as a lily pad."]],puff:[["ashdrift","play","rain","Play hide-and-seek with Ashdrift in the rain. A wisp of mist sneezes."]],sprig:[["brook","play","rain","Reedwing hops over puddles in the rain. Tiny leaves hop along behind."]],flint:[["ember","play","dusk","At sunset, Embertail bowls a hot pebble down the slope. Something bites it."]],ribbon:[["duskfire","fly","rain","Climb with Duskfire through the rain. A loose flame twists into a bow."]],coral:[["brook","play","dusk","Reedwing taps a hollow shell at sunset. Try the next note."],["wraith","fly","night","Wraith glides over the moonlit reef. The tune rises from a coral arch."]],acorn:[["fern","fly","rain","Fly beside Mossback in the rain. One little oak cap stays dry."],["nightveil","play","day","In the sunshine, Nightveil spins the cap like a top. A nose peeks out."]],candle:[["cinderwing","play","night","Cinderwing plays peekaboo by moonlight. A flame blinks between two leaves."]],squall:[["voltclaw","fly","rain","Race Voltclaw through the rain. A brass glint tumbles out of the clouds."],["cinderwing","play","rain","In a rainy game of tag, Cinderwing corners the glint. It sprouts fins."]],glacier:[["umbra","play","night","Spin a pearl with Umbracrown by moonlight. A tiny snowflake forms inside."],["wraith","fly","rain","Wraith climbs through the rain. Each drop freezes as the pearl passes."],["ashdrift","fly","day","Fly into the sun with Ashdrift. Blue letters shine inside the ice."]],orchid:[["fern","play","night","Under the stars, Mossback plays a lullaby on a leaf. A bud opens."],["nightveil","fly","dusk","Follow Nightveil over the treetops at sunset. Petals drift uphill."],["duskfire","play","day","Duskfire catches a petal in the sunshine. Two bright eyes open behind it."]],comet:[["cinderwing","fly","night","Cinderwing takes to the night sky. A copper ring spins around a star."],["ember","play","night","Play leapfrog with Embertail by moonlight. A mane slips through the ring."],["nightbolt","fly","dusk","Nightbolt streaks across the sunset. A second fiery trail keeps pace."]],eclipse:[["nightbolt","fly","night","Nightbolt glides past the moon. A dark feather drifts into the clouds."],["duskfire","play","rain","Chase the feather with Duskfire in the rain. It swallows every glint."],["umbra","fly","day","Umbracrown climbs into the sunlight. For a heartbeat, the sky goes dark."]],dew:[["brook","fly","day","Soar with Reedwing in sunshine. A bead of mist waves from a leaf below."]],soot:[["ashdrift","play","dusk","Join Ashdrift\u2019s game of tag at sunset. A trail of sooty prints joins in."]],thimble:[["fern","fly","day","Fly above the sunlit grove with Mossback. A sprout in a spiky cap salutes."]],glass:[["wraith","play","day","In sunlight, Wraith bounces a beam off the ice. A clear wing splits it."]],nettle:[["voltclaw","fly","day","Voltclaw swoops over sunlit nettles. One thorn throws a spark back."]],moth:[["ashdrift","play","day","In the sunshine, Ashdrift bats a bead of mist skyward. Gold dust spills out."],["duskfire","fly","dusk","Duskfire rides a golden cloud at sunset. Two soft wings beat inside."]],bell:[["wraith","play","dusk","Play a tune on the reef with Wraith at dusk. The last note hangs in the air."],["brook","fly","night","Fly with Reedwing under the moon. The note turns to ice above the reef."]],hook:[["ember","fly","rain","Embertail dives through the rain. The wind curls a flame into a hook."],["nightbolt","play","dusk","At sunset, Nightbolt starts a tug of war. The hook pulls back."]],fox:[["nightveil","play","rain","Play hide-and-seek with Nightveil in the rain. Three lights leave paw prints."],["ashdrift","play","night","Ashdrift chases three lights by moonlight. They vanish into a single tail."]],amber:[["voltclaw","play","dusk","Voltclaw flicks a thorn at sunset. It sticks in a drop of golden sap."],["cinderwing","fly","rain","Cinderwing circles the sap in the rain. A small tower rises around it."],["umbra","play","day","Play a knocking game with Umbracrown in the sun. A golden guard answers."]],lace:[["duskfire","play","night","Duskfire plays a string game by moonlight. Three lights dance on the thread."],["nightveil","fly","day","Nightveil glides through sunlight. The thread casts a net of tiny shadows."],["ember","fly","dusk","Soar beside Embertail at dusk. The net lifts on wings of silver thread."]],rime:[["umbra","fly","rain","Umbracrown flies through the rain. An icy chime swings from a curved claw."],["nightbolt","play","day","In the sun, Nightbolt bats a hailstone at the chime. A crack runs across it."],["voltclaw","fly","night","Voltclaw climbs into the starry sky. Two fangs gleam through the crack."]],dawn:[["nightveil","play","night","Nightveil tosses a silver veil over a tower by moonlight. A note rings out."],["fern","fly","night","Mossback glides under the stars. Branches echo the note one by one."],["cinderwing","fly","dusk","At dusk Cinderwing rises above the trees. A single throat sings every note."]],solstice:[["duskfire","fly","day","Duskfire soars through sunshine. A soft song drifts from a wall of ice."],["umbra","play","dusk","Play the tune with Umbracrown on the ice at dusk. The setting sun stops."],["wraith","fly","day","Wraith wheels in bright daylight. Beneath the still sun, winter takes wing."]]}});function $u(n,e){let t=[],i=new Set;function r(s){!je.includes(s)||i.has(s)||qt(n,s)||(i.add(s),Yt(s)&&We[s].parents.forEach(r),t.push(s))}return r(e),t}function fi(n){let e=$u(n,n.seek)[0];if(!e)return null;if(!Yt(e))return{id:e,host:e,step:0,steps:1};let t=n.traces[e]||0,[i,r,s,o]=Sr[e][t];return{id:e,step:t,host:i,action:r,sky:s,clue:o,steps:Sr[e].length}}function lm(n,e){if(n.traces={},e?.traces&&typeof e.traces=="object"){let i=function(r){if(!Yt(r)||t.has(r))return;t.add(r);let s=e.traces[r];!Number.isInteger(s)||s<1||s>Sr[r].length||(We[r].parents.forEach(i),Yu(n,r)&&(n.traces[r]=s))},t=new Set;je.forEach(i)}return n.seek=je.includes(e?.seek)&&!qt(n,e.seek)?e.seek:null,n.cover=qt(n,e?.cover)?e.cover:null,n}function cm(n,e){if(e?.event==="seek"&&(e.value===null||je.includes(e.value)&&!qt(n,e.value))&&(n.seek=e.value),e?.event==="cover"&&(e.value===null||qt(n,e.value))&&(n.cover=e.value),!n.seek||!["play","fly"].includes(e?.event))return;let t=fi(n);t?.action===e.event&&t.host===e.id&&t.sky===e.sky&&(n.sky==="auto"||e.sky===n.sky)&&(n.traces[t.id]=t.step+1)}var Yt,qt,$s,Yu,js=Ie(()=>{ls();qu();Yt=n=>Object.hasOwn(Sr,n),qt=(n,e)=>je.includes(e)&&(Yt(e)?n.traces?.[e]===Sr[e].length:n.book[e]===2),$s=n=>je.filter(e=>qt(n,e)).length,Yu=(n,e)=>je.includes(e)&&(!Yt(e)||We[e].parents.every(t=>qt(n,t)))});function um(n,e){if(!Number.isInteger(n?.since)||n.since<0||n.since>1e8)return null;let t={since:n.since,lights:{},active:null};return er.forEach((i,r)=>{let s=n.lights?.[r];Number.isInteger(s)&&s>0&&s<=i.length&&i.every(e)&&(t.lights[r]=s)}),Tr(t,n.active)&&(t.active=n.active),t}function fm(n,e,t,i){!n.charts&&e?.event==="stargaze"&&(n.charts={since:hm(i),lights:{},active:null});let r=n.charts;if(!r)return;let s=e?.value;e?.event==="display"&&(s===null||Tr(r,s))&&(r.active=s),!(e?.event!=="identify"||!ju(s)||Tr(r,s)||Fl(r,s,i)>0||!er[s].every(t))&&e.id===Ul(r,s)&&(r.lights[s]=(r.lights[s]||0)+1)}var er,ju,hm,Fl,Tr,Ul,Ju=Ie(()=>{er=[["ember","voltclaw","sunburst"],["brook","brine","puff","sprig"],["ashdrift","nightveil","wraith","nightbolt"],["cinderwing","cinder","duskfire","candle"],["fern","thicket","acorn","sunroot"],["tempest","kite","ribbon","squall"],["skytide","aurora","star","comet"],["opal","coral","glacier","jade"],["orchid","moth","lace","dew"],["soot","nettle","fox","briar"],["glass","bell","hook","rime"],["amber","dawn","thimble","flint"],["eclipse","umbra","solstice"]],ju=n=>Number.isInteger(n)&&n>=0&&n<er.length,hm=n=>Math.floor(n/864e5),Fl=(n,e,t=Date.now())=>Math.max(0,n.since+7*e-hm(t)),Tr=(n,e)=>ju(e)&&n?.lights[e]===er[e].length,Ul=(n,e)=>{if(!ju(e)||Tr(n,e))return null;let t=er[e];return t[(e+1+(n.lights[e]||0)*(t.length-1))%t.length]}});function tf(n){let e=Ol[n];if(!Number.isInteger(n)||!e)return"";let t=pm[n].map((r,s)=>'<path stroke="'+Bl[s]+'" d="'+r+'"/>').join(""),i=e[1].map(([r,s,o=1])=>{let a='<circle r="'+(o+1.75)+'" fill="#fffde4"/>',c=o===1?"":'<path fill="'+mm(o)+'" d="'+dm+'" transform="scale('+(gm[o]+1)+')"/>';return'<g transform="translate('+r+" "+s+')">'+c+a+"</g>"}).join("");return'<svg class="chartBadge" viewBox="0 0 200 110" aria-hidden="true"><g fill="none" stroke-linejoin="round" stroke-width="3">'+t+"</g>"+i+"</svg>"}function ym(n,e,t,i,r,s){let o=Ol[e];if(!Number.isInteger(e)||!o||!(r>0))return;let a=Ku[e]??(Ku[e]=pm[e].map(f=>new Path2D(f)));ef??(ef=new Path2D(dm));let c=n.globalAlpha,l=r/200;n.save(),n.translate(t,i),n.scale(l,l),n.translate(-100,-55),n.lineJoin=n.lineCap="round";let h=Math.max(1.2,Math.min(2.5,1.25/l));for(let f=0;f<3;f++){n.globalAlpha=c*[.38,.2,.95][f],n.lineWidth=h*[4.6,2.8,1][f];for(let d=0;d<a.length;d++)n.strokeStyle=f===0?"#081d50":Bl[d],n.stroke(a[d])}o[1].forEach(([f,d,p=1],y)=>{let g=(.5+.5*Math.sin(s*(1.25+y%3*.17)+2.4*y))**3,m=gm[p]*(.78+.22*g),u=mm(p);n.save(),n.translate(f,d);let x=Math.min(9.5,m*(p===1?2.55:1.7)),b=n.createRadialGradient(0,0,0,0,0,x);b.addColorStop(0,u+"ef"),b.addColorStop(.46,u+"64"),b.addColorStop(1,u+"00"),n.fillStyle=b,n.globalAlpha=c*(.73+.27*g),n.fillRect(-x,-x,x*2,x*2),n.fillStyle=u,n.globalAlpha=c,n.scale(m,m),n.fill(ef),n.fillStyle="#fffde5",n.beginPath(),n.arc(0,0,p===1?.87:.39,0,Math.PI*2),n.fill(),n.restore()}),n.restore()}var Ol,zl,Bl,dm,pm,mm,gm,Ku,ef,nf=Ie(()=>{Ol=[["First Flight",[[10,17,2],[57,22],[100,53,3],[143,22],[190,17,2],[155,47],[118,66],[130,95],[100,82,2],[70,95],[82,66],[45,47]],[[0,1,2,3,4,5,6,7,8,9,10,11,0]],[[10,2,6],[2,8]]],["Tide Runner",[[10,18,2],[54,55],[99,17,3],[149,23],[190,55,2],[146,87],[96,93,2],[10,92,2],[126,56],[158,48,2]],[[0,1,2,3,4,5,6,1,7,0]],[[3,8,5],[1,8]]],["Moon Sail",[[10,72,2],[100,72],[190,72,2],[150,97],[44,97],[100,12,3],[35,57],[100,57],[120,26],[165,57],[120,57],[64,17,2]],[[0,1,2,3,4,0],[1,7,5,6,7]],[[5,11],[8,9,10,8]]],["Ember Peak",[[10,92,2],[50,40],[68,61],[100,12,3],[138,64],[157,46],[190,92,2],[79,45],[94,51],[104,37,2],[121,42],[49,92],[158,92]],[[0,1,2],[4,5,6],[0,11,2,7,3,10,4,12,6]],[[7,8,9,10]]],["Twin Leaves",[[10,15,2],[57,17],[89,43],[100,77,3],[48,71],[21,51],[148,28],[190,20,2],[174,62],[142,79],[101,98,2],[51,43],[145,55]],[[0,1,2,3,4,5,0],[3,6,7,8,9,3]],[[0,11,3,12,7],[3,10]]],["Storm Arrow",[[10,88,2],[57,72],[82,39],[38,55],[66,98],[96,85],[131,45,2],[107,27],[190,12,3],[141,76]],[[0,3,2,1,4,5,1],[7,8,9,6,7]],[[0,1,6,8]]],["Sky Harp",[[10,31,2],[45,14,3],[79,27],[113,34],[150,27],[190,12,2],[131,94,3],[79,94],[48,78],[32,52],[113,94],[150,68]],[[0,1,2,3,4,5,11,6,10,7,8,9,0]],[[1,8],[2,7],[3,10],[4,11]]],["Pearl Shell",[[10,50,2],[29,28],[61,18],[100,11,3],[139,18],[171,28],[190,50,2],[129,82],[119,97],[81,97],[71,82],[100,79,2]],[[0,1,2,3,4,5,6,7,8,9,10,0],[1,10],[5,7]],[[2,11,4],[3,11],[10,11,7]]],["Night Moth",[[10,13,2],[60,28],[100,53,3],[140,28],[190,13,2],[174,55],[148,64],[162,87],[132,96],[100,75,2],[68,96],[38,87],[52,64],[26,55],[83,13],[117,13]],[[0,1,2,3,4,5,6,7,8,9,10,11,12,13,0],[12,2,6]],[[14,2,15],[2,9]]],["Star Fox",[[10,12,2],[72,34],[128,34],[190,12,2],[171,58],[184,69],[138,76],[100,97,3],[62,76],[16,69],[29,58],[66,57,2],[134,57,2]],[[0,1,2,3,4,5,6,7,8,9,10,0],[0,11],[3,12]],[[1,11,7,12,2]]],["Ice Crown",[[10,24,2],[55,54],[65,19,2],[82,43],[100,12,3],[118,43],[135,19,2],[145,54],[190,24,2],[165,94],[35,94],[29,77],[171,77],[100,78,2]],[[0,1,2,3,4,5,6,7,8,12,9,10,11,0]],[[11,13,12],[1,13,7]]],["Sun Wheel",[[10,55,2],[61,55],[73,28],[100,11,2],[127,28],[139,55],[127,82],[100,99,2],[73,82],[190,55,2],[100,55,3],[43,39],[43,71],[157,39],[157,71]],[[0,11,1,12,0],[1,2,3,4,5,6,7,8,1],[5,13,9,14,5]],[[1,10,5],[3,10,7],[2,10,6],[4,10,8]]],["Elder Dragon",[[10,47,2],[31,78],[64,83],[84,64],[54,17,2],[102,30],[124,54],[143,34],[135,11,2],[164,29,3],[190,48,2],[170,58],[154,55],[135,81],[100,98],[105,60,2],[40,48]],[[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,2],[0,16,1],[7,9]],[[4,15,6],[3,15,14],[5,15]]]],zl=Ol.map(([n])=>n),Bl=["#8eefff","#ffda78"],dm="M0 -1L.19 -.22L.92 0L.19 .22L0 1L-.19 .22L-.92 0L-.19 -.22Z",pm=Ol.map(([,n,...e])=>e.map(t=>t.map(i=>i.map((r,s)=>(s?"L":"M")+n[r][0]+" "+n[r][1]).join("")).join(""))),mm=n=>n===1?Bl[0]:Bl[1],gm=[0,2.25,5.6,8.2];Ku=[]});var Ma=Ie(()=>{ls()});function Hl(n){let e={};for(let r of zt)[1,2].includes(n?.book?.[r])&&(e[r]=n.book[r]);let t=lm({book:e,lodge:xm(e,n?.lodge)?n.lodge:null,fave:zt.includes(n?.fave)?n.fave:null,sky:Vl.includes(n?.sky)?n.sky:"auto"},n);n?.nursery&&(t.nursery=_a(n.nursery));let i=um(n?.charts,r=>qt(t,r));return i&&(t.charts=i),t}function vm(n,e,t=Date.now()){let i=Hl(n),r=e?.id;if(e?.event==="brood"){let c=i.nursery||_a(),l=am(c,e,t);return l!==c&&(i.nursery=l),i}if(cm(i,e),fm(i,e,c=>qt(i,c),t),e?.event==="sky"&&Vl.includes(e.value)&&(i.sky=e.value),e?.event==="fave"&&(r===null||zt.includes(r))&&(i.fave=r),e?.event==="lodge"&&(e.value===null||xm(i.book,e.value))&&(i.lodge=e.value),!zt.includes(r))return i;let[s,o,a]=Jn[r];return e.event==="feed"&&s===e.value&&!i.book[r]&&(i.book[r]=1),i.book[r]===1&&e.event===o&&a===e.sky&&(i.sky==="auto"||i.sky===a)&&(i.book[r]=2),qt(i,i.seek)&&(i.seek=null),i}var Jn,zt,Kn,Vl,wa,xm,rf,Ar,Gl=Ie(()=>{Xu();Ju();js();Jn={ember:["berry","play","day","Sniffs out red fruit even under a pile of leaves.","Chases the bright flecks in the waterfall."],brook:["pear","fly","rain","Waits for a green pear to drift downstream.","Skims the rain with the tips of those fins."],fern:["pear","play","rain","Follows the scent of pear blossoms.","Splashes in the puddles beneath the roots."],voltclaw:["sun","fly","dusk","Pounces on anything shaped like a small sun.","Leaves a gold trail in the last rays of light."],ashdrift:["berry","fly","dusk","Tints the smoke pink with crushed berries.","Weaves a ribbon of smoke through the sunset."],cinderwing:["sun","play","day","Roasts golden fruit on a warm stone.","Loves a game of catch on a sunny afternoon."],duskfire:["berry","play","dusk","A tiny red seed is stuck to one claw.","Tosses embers up to meet the setting sun."],nightveil:["pear","fly","night","Collects green fruit in a hollow log.","Hides among the stars as the moon rises."],wraith:["berry","play","night","A trail of red juice leads to the spring.","Paints ghostly rings in the moonlight."],nightbolt:["sun","play","rain","Sparks fly when a golden fruit rolls by.","Plays between the raindrops, quick as a flash."],umbra:["pear","fly","night","Saves the last green pear for a friend.","Unfurls a crown of stars above the dark sea."]},zt=Object.keys(Jn),Kn={fire:{name:"Ember Hollow",members:["ember","cinderwing","ashdrift","duskfire"],gift:"Ember lanterns"},tide:{name:"Pearl Lagoon",members:["brook","wraith"],gift:"Pearl fountain"},grove:{name:"Bloomwood",members:["fern"],gift:"Blossom trail"},star:{name:"Moonspire",members:["nightveil","voltclaw","nightbolt","umbra"],gift:"Moon crystals"}},Vl=["auto","day","dusk","night","rain"],wa={beach:"Sandy Cove",west:"Palm Point",east:"Pearl Bluff"},xm=(n,e)=>Object.values(n).includes(2)&&Object.keys(wa).includes(e);rf=(n,e)=>Kn[e].members.filter(t=>n.book[t]===2).length,Ar=(n,e)=>rf(n,e)===Kn[e].members.length});function Wl(n){return bm[n][0]}function _m(n,e){let t=f=>n.getObjectByName(f),i=t("Head"),r=t("Jaw"),s=t("Tail swivel"),o=t("Wick"),a=t("Right wing"),c=t("Left wing"),l=[t("Left eyelid"),t("Right eyelid")],[,...h]=bm[e];return h.push(ny),(f,d)=>{if(d<=0||d>=1)return;let p=d*100,y=ty,g=0;for(;h[g][0]<p;)y=h[g++];let m=h[g],u=(p-y[0])/(m[0]-y[0]),x=u*u*(3-2*u),b=f==="idle",A=b?1:f==="strike"?.42*Math.max(0,1-d/.43):f==="flight"?.3:.24,S=w=>(y[w]+(m[w]-y[w])*x)*iy*A;if(i.rotation.z+=S(1),i.rotation.y-=S(2),i.rotation.x+=S(3),b){r.rotation.z-=S(4);let w=(y[8]??0)*(1-x)+(m[8]??0)*x;for(let E of l)E.scale.y*=1-w}let L=S(5),_=S(6);a.rotation.y+=L,c.rotation.y-=_,a.rotation.z-=L*.35,c.rotation.z-=_*.35;let M=S(7);s.rotation.y+=M,o.rotation.x+=M*.39}}var bm,ty,ny,iy,sf=Ie(()=>{bm={ember:["Lifts its chin for two little puffs of heat.",[16,-6,4,0,0,1,1,-5],[28,9,6,1,9,13,13,7],[40,0,6,1,0,5,5,4],[49,6,5,0,6,10,10,8],[70,1,2,0,0,0,0,-3]],brook:["Tests the current with one wing, then the other.",[21,-5,9,6,0,18,2,-7],[41,-8,0,0,0,6,5,1],[63,-4,-9,-6,0,2,18,9],[84,3,-3,-1,0,2,2,-2]],fern:["Bows its heavy head and closes its eyes.",[17,3,0,0,0,3,3,0],[50,-14,4,3,0,0,0,-4,.96],[65,-14,4,3,0,0,0,-2,.96],[88,-2,1,0,0,0,0,1]],voltclaw:["Spots a spark and snaps its gaze after it.",[14,-4,-12,-3,0,2,7,6],[24,-4,-12,-3,0,2,7,8,.27],[35,8,16,4,2,16,4,-10],[51,5,13,1,0,6,1,-4],[72,2,10,0,0,1,1,2]],ashdrift:["Fans a lazy curl of smoke with both wings.",[27,3,3,-3,0,17,14,-4],[43,5,9,-4,2,21,21,2],[67,-2,6,1,0,5,9,11],[87,-3,1,2,0,0,1,4]],cinderwing:["Stokes the coals with two strong wingbeats.",[17,1,3,0,0,21,21,-5],[33,-6,4,0,0,1,1,5],[48,4,3,0,3,23,23,-7],[64,-4,2,0,0,1,1,7],[80,2,0,0,0,3,3,0]],duskfire:["Raises one wing and opens its jaws for a breath of fire.",[23,-4,13,-6,0,19,3,-7],[39,-4,15,-5,0,20,2,-4,.42],[58,6,4,1,10,5,10,10],[77,-1,0,0,0,1,4,4]],nightveil:["Turns slowly toward a sound and narrows its eyes.",[29,2,14,7,0,3,0,-5],[51,3,17,8,0,2,2,-7,.52],[64,0,16,2,0,1,2,-3,.45],[83,-2,9,-2,0,0,0,2]],wraith:["Sways from horn to tail like a wisp of mist.",[22,4,-7,8,0,4,12,-9],[43,7,4,3,0,11,11,-3],[70,-4,12,-8,0,13,3,10],[87,-3,3,-3,0,5,1,6]],sunburst:["Opens its wings wide and drinks in the sun.",[18,-4,2,0,0,0,0,4],[37,9,-3,1,5,23,23,-3],[58,12,-3,1,3,21,21,-7,.89],[83,3,0,0,0,4,4,4]],tempest:["Raises one wing to feel a change in the wind.",[14,2,-4,-1,0,3,1,3],[33,4,12,-6,0,22,2,-5],[55,0,15,-5,0,18,3,-8],[74,-3,5,0,0,6,0,5]],nightbolt:["Lowers its head, then flicks its tail twice.",[23,-11,5,0,0,5,5,-6,.3],[35,-11,5,0,0,6,6,11,.35],[46,-10,6,0,0,6,6,-9,.25],[58,-9,6,0,0,5,5,10],[82,2,1,0,0,1,1,-1]],brine:["Dips its snout as if tasting the spray.",[21,-11,5,4,5,5,9,-6],[33,-9,6,4,0,5,6,-3],[54,7,10,0,1,11,9,7,.55],[74,3,4,-2,0,3,2,1]],briar:["Guards its flank with a single outstretched wing.",[21,-3,-8,2,0,12,1,4],[42,-9,-11,4,0,23,2,8,.31],[64,-7,-10,4,0,22,2,5],[85,-1,-3,1,0,7,1,-5]],umbra:["Folds both wings into a slow royal bow.",[19,6,0,0,0,22,22,-2],[32,5,1,0,0,23,23,-5],[58,-13,1,0,0,1,1,3,.8],[69,-13,1,0,0,0,0,5,.8],[86,-2,0,0,0,1,1,0]],kite:["Leans into a gust, then banks the other way.",[18,3,9,-7,0,2,17,8],[36,2,11,-6,0,3,16,4],[57,-5,-10,8,0,19,1,-11],[79,2,-3,1,0,4,5,3]],cinder:["Shows its copper plates with a deliberate turn.",[26,3,11,-2,0,8,3,-5],[48,1,16,-4,0,14,3,-8],[64,-5,14,-2,0,8,1,-4,.32],[86,0,2,1,0,2,1,2]],opal:["Traces a crescent with the tip of its nose.",[22,3,-9,-3,0,0,6,4],[48,-10,1,2,0,7,7,0],[72,6,14,5,0,9,1,-7],[88,3,7,1,0,1,0,-4]],thicket:["Dips its horns and tosses them high.",[26,-11,1,0,0,3,3,2],[39,-13,0,0,0,5,5,3,.3],[54,11,-5,-3,2,15,15,-6],[68,4,0,1,0,7,6,1]],aurora:["Unfurls its wings in a wave of northern light.",[21,3,-2,-4,0,4,18,7],[42,8,2,-1,0,18,22,2],[62,6,8,4,0,21,5,-5],[84,-3,3,2,0,5,1,-6]],star:["Tilts its face skyward and follows a falling star.",[21,10,-7,0,0,11,11,1],[38,12,-8,2,0,13,12,3],[58,1,8,4,1,9,4,-4],[74,-10,12,3,0,4,1,-6]],sunroot:["Spreads its leaf wings to catch the morning light.",[29,4,2,0,0,19,19,-5],[42,7,4,1,0,22,22,-4,.58],[61,5,8,6,0,20,18,4,.44],[86,2,1,2,0,3,2,5]],skytide:["Dips and lifts its wings like an incoming tide.",[22,-5,2,-2,0,8,8,-7],[43,4,-1,1,0,15,15,6],[58,-4,2,1,0,4,4,2],[79,6,4,-1,0,21,21,-4]],jade:["Lets its gaze flow one way and its tail the other.",[23,-3,12,2,0,5,2,-9],[44,-7,13,6,0,6,1,-12],[63,-2,-3,-3,0,0,3,5],[82,2,-6,-4,0,1,6,9]],puff:["Puffs three times, lifting its nose higher each time.",[15,3,3,2,4,2,2,-1],[25,-3,4,1,0,0,0,2],[36,5,5,0,7,5,5,-4],[48,-3,5,-1,0,0,0,4],[62,9,6,-3,11,13,13,-6],[79,2,2,0,0,2,2,3]],sprig:["Checks both sides of the path and readies a leap.",[16,-5,14,6,0,8,1,-5],[28,-4,11,3,0,5,2,1],[41,-5,-10,-4,0,1,9,8],[56,-7,0,0,0,11,11,0],[69,3,0,0,0,4,4,-6]],flint:["Tips back its head and gives one sharp snap.",[22,-7,1,0,0,2,2,3],[43,8,6,2,12,10,10,-3],[52,4,6,2,12,9,9,-5],[61,-6,6,0,0,3,3,4],[77,-2,3,0,0,1,1,6]],ribbon:["Twists its head and tail through a figure of eight.",[16,6,9,6,0,9,2,-7],[31,-5,6,-5,0,6,1,4],[46,0,0,0,0,1,1,0],[61,6,-8,-6,0,2,9,8],[77,-5,-6,5,0,1,6,-4]],coral:["Cocks its head to listen, then answers with two notes.",[24,1,11,9,0,4,1,-4],[37,1,11,8,0,5,1,-3],[49,6,4,2,6,6,6,2],[58,2,4,2,0,4,4,3],[72,9,3,0,9,9,9,5]],acorn:["Tucks its chin under the shelter of its horns.",[21,2,6,0,0,6,6,-5],[39,-12,8,-1,0,0,0,4,.5],[66,-12,7,-2,0,0,0,5,.8],[86,-3,2,0,0,1,1,0]],candle:["Watches its flame flicker with a pair of quick head tilts.",[21,3,13,7,0,7,2,6],[35,3,13,-6,0,5,1,-3],[48,4,12,5,0,6,1,4],[62,4,12,-5,0,5,1,-3],[80,-1,8,0,0,2,1,0]],squall:["Flares one wing against a sudden crosswind.",[24,-4,6,0,0,1,2,3],[34,-6,10,7,0,4,23,-9],[47,-4,7,5,0,3,17,-6],[65,2,-3,-3,0,6,3,4]],glacier:["Turns to face the cold and gives a single slow blink.",[31,4,-8,0,0,8,8,6],[47,4,-9,0,0,8,8,4,.98],[58,4,-9,0,0,8,8,2,.98],[72,4,-7,0,0,5,5,-1,.05]],orchid:["Bows to a blossom and fans it with one wing.",[27,-11,9,4,0,3,2,-4],[41,-10,10,3,0,14,2,-6],[54,-9,10,3,0,3,1,-2],[69,-7,8,2,0,17,2,4],[83,-2,4,1,0,5,1,4]],comet:["Draws back, then dives after an imaginary meteor.",[29,8,-4,0,0,4,4,-6],[48,10,-5,-3,0,7,7,-7],[61,-10,8,4,2,22,18,8],[74,-7,6,1,0,6,5,5]],eclipse:["Veils its eyes while the wings slowly meet the light.",[26,1,4,1,0,7,6,-3,.3],[47,5,6,0,0,19,19,5,.96],[67,4,4,0,0,21,21,7,.88],[87,1,1,0,0,4,4,1]],dew:["Bobs twice like a dewdrop on a leaf.",[19,-6,4,1,0,1,1,3],[32,6,5,2,2,8,8,-3],[49,-8,6,3,0,1,1,6],[66,5,6,2,1,6,6,-4],[84,-2,2,0,0,2,2,0]],soot:["Shakes the soot from its muzzle after a sneeze.",[24,7,3,0,5,6,6,-4,.5],[37,-10,2,1,1,15,15,6,.95],[47,-4,11,5,0,7,6,-4],[57,-3,-8,-6,0,5,4,4],[67,0,5,3,0,2,2,-2]],thimble:["Flashes its thorns with a quick turn and a long stare.",[20,-3,16,4,0,11,3,-7],[31,-4,15,2,0,5,2,-6,.25],[60,-4,15,2,0,5,2,-6,.25],[82,-2,3,0,0,1,0,0]],glass:["Opens one wing at a time to catch a glint of light.",[16,2,-6,-3,0,2,15,5],[31,3,-4,-1,0,1,3,1],[52,4,8,4,0,19,1,-7],[72,1,5,2,0,4,2,-3]],nettle:["Twitches both wings three times in rapid succession.",[18,1,6,1,0,13,13,-3],[27,-4,6,0,0,1,1,3],[36,1,6,1,0,16,16,-3],[45,-4,6,0,0,1,1,3],[54,2,6,1,0,18,18,-5],[69,-2,4,0,0,2,2,4]],moth:["Flutters its wings, then settles with its face to the sun.",[13,0,3,0,0,16,12,2],[24,1,3,0,0,2,5,-1],[35,4,3,0,0,14,17,2],[46,5,3,0,0,5,4,-4],[64,10,3,1,0,9,9,4,.65],[80,8,2,0,0,6,6,5,.6]],bell:["Nods with each of three soft chimes.",[14,4,2,0,4,7,7,-3],[27,-7,2,0,0,2,2,3],[39,5,3,0,4,7,7,-3],[52,-6,3,0,0,2,2,3],[64,4,4,0,4,7,7,-3],[77,-5,3,0,0,2,2,3]],hook:["Follows a tight turn with one wing still raised.",[21,5,-9,-5,0,5,13,6],[37,-5,1,1,0,3,18,0],[55,-1,14,8,0,3,19,-8],[74,5,11,4,0,4,14,-6]],fox:["Flicks its smoky tail, then peeks sideways.",[19,-2,2,-2,0,1,2,-10],[34,-4,1,0,0,2,2,-12],[46,1,17,7,0,6,2,5],[62,1,16,7,0,6,2,4,.48],[78,2,6,0,0,2,2,3]],amber:["Slowly draws its wings in around its shoulders.",[29,5,2,0,0,17,17,-7],[53,-2,1,0,0,8,8,3],[72,-8,0,0,0,0,0,6,.37],[86,-5,0,0,0,0,0,2]],lace:["Raises its wings in turn, as if weaving moonbeams.",[15,3,7,3,0,14,2,-5],[35,-2,-5,-4,0,3,16,6],[54,5,8,6,0,18,3,-8],[73,-1,-4,-3,0,4,12,4]],rime:["Bares its fangs and tosses frost from its horns.",[19,-5,8,3,8,5,5,5],[34,-7,9,3,12,8,8,7],[48,9,-8,-7,4,15,17,-7],[62,6,4,4,0,8,6,4],[76,1,0,-1,0,2,2,0]],dawn:["Sings three rising notes with wings held wide.",[15,2,3,0,5,10,10,-3],[25,-1,3,0,0,12,12,1],[38,6,2,0,8,16,16,4],[49,1,2,0,0,17,17,1],[63,11,0,0,12,22,22,-6,.66],[76,10,0,0,8,21,21,-3,.53]],solstice:["Sweeps its sun disc from side to side in a solemn salute.",[21,-4,3,0,0,7,7,10],[36,-6,4,0,0,10,10,12],[58,5,-3,0,0,15,15,-9],[72,7,-4,0,0,13,13,-11],[85,2,1,0,0,8,8,2]]};ty=[0,0,0,0,0,0,0,0],ny=[100,0,0,0,0,0,0,0],iy=Math.PI/180});function ry([n,e]){let t=e.map((i,r)=>'<stop offset="'+r/(e.length-1)+'" stop-color="#'+i+'"/>');return'<linearGradient id="a5-paint-'+n+'" x1="36%" y1="0%" x2="56%" y2="100%">'+t.join("")+"</linearGradient>"}function Am(n){let e=String(n).toLowerCase();return Object.hasOwn(Sm,e)?'<svg class="glyph" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><use href="#a5-icon-'+e+'"/></svg>':""}var be,of,Mm,wm,Y,cs,mn,Ui,Et,Sm,Tm,Em=Ie(()=>{be="#101c39",of={gold:["ffffe5","ffe969","ffac24","bc5007"],metal:["fff","d9fff9","73cfff","5983c6"],flame:["ffef4c","ff9d0b","ff4117","be0d36"],heat:["fffdec","fff24e","ffac04"],ruby:["ffbb75","ff574c","eb205d","9f0b4c"],tide:["bfffff","41f6fd","2198ef","2347a5"],foam:["fff","adfff8","39d8ff"],sprout:["f3ff98","b3f52e","51cd28","098261"],fern:["a0f587","43c741","00845c"],flash:["fffde5","fff77b","ffcf13","ff7800"],ash:["fff4e4","ebdffd","a0a3cc","625b92"],shade:["c1adf8","8360cb","3d2f7c","151633"],night:["b0afff","755cef","4c2799","2f1853"],soul:["ffffff","7fffee","3bddff","5570f0"],prism:["ffe4c5","ff8af5","c143f4","7533ac"]};Mm=n=>Object.hasOwn(of,n)?"url(#a5-paint-"+n+") #"+of[n][1]:n,wm=(n,e,t)=>'fill="'+Mm(n)+'" stroke="'+(e?Mm(e):"none")+'" stroke-width="'+t+'"',Y=(n,e,t,i=3.2)=>'<path d="'+n+'" '+wm(e,t,i)+"/>",cs=(n,e,t=2)=>Y(n,"none",e,t),mn=(n,e,t,i,r,s=3.2)=>'<circle cx="'+n+'" cy="'+e+'" r="'+t+'" '+wm(i,r,s)+"/>",Ui=n=>n+'<g transform="translate(64 0) scale(-1 1)">'+n+"</g>",Et=(n,e,t,i="#fff")=>'<g transform="translate('+n+" "+e+") scale("+t/8+')">'+Y("M0-8Q1-1 7 0Q1 1 0 8Q-1 1-7 0Q-1-1 0-8Z",i)+"</g>",Sm={attack:Y("M13 51L9 47L21 34L30 43L17 55Z","night",be)+cs("M12 46L18 51M16 42L22 47","#ffcf5a",2.5)+mn(10,54,6.8,"gold",be)+mn(10,54,3,"tide","#643c42",1.5)+Y("M17 34L42 9L60 4L55 22L30 47Z","metal",be)+Y("M21 34L43 11L57 7L23 40Z","#fff")+Y("M24 40L57 7L50 21L29 44Z","#5380c0")+Y("M30 38L57 7L50 21Z","#9ce5ff")+Y("M9 30L19 27L24 34L30 40L37 45L34 55L28 48L16 36Z","gold",be)+cs("M13 30L18 30L21 34M31 43L34 46","#fffbd2",2.3)+Y("M17 40L18 33L26 31L33 38L31 46L24 47Z","gold","#41243e",2.3)+Y("M20 39L25 34L30 39L25 44Z","tide","#304878",1.7)+Et(43,13,7.5),mark:mn(32,32,24,"ruby",be)+mn(32,32,18,"metal","#93223e",1.7)+mn(32,32,12,"ruby","#5b2241",2)+mn(32,32,5,"flash")+cs("M20 15Q25 11 34 11M45 48L48 45","#ffecc5",2.5)+[0,90,180,270].map(n=>'<g transform="rotate('+n+' 32 32)">'+Y("M27 4L37 4L35 14L32 21L29 14Z","gold",be,2.8)+Y("M29 6L32 6V16Z","#fff")+"</g>").join(""),fire:Y("M29 3C30 16 7 23 8 40C8 53 20 61 32 61C48 61 59 48 56 34Q55 27 50 22Q50 32 44 34C50 18 38 8 29 3Z","flame",be)+Y("M32 8C32 19 13 26 12 42C11 30 31 19 29 8Z","#fff399")+Y("M33 20C36 30 15 34 18 47C20 57 32 61 41 55Q51 49 50 39Q45 45 39 44C43 32 38 25 33 20Z","heat")+Y("M32 37C30 43 24 44 26 51C29 58 40 54 38 48Q36 43 32 37Z","#fffde1")+Y("M12 11Q9 14 10 21Q18 17 17 8Z","heat",be,2.4),water:Y("M32 3C24 17 8 26 9 40C9 53 19 61 32 61C46 61 57 52 55 37C54 26 40 15 32 3Z","tide",be)+Y("M32 8C28 17 12 28 13 40C16 33 29 26 32 8Z","#e7fffe")+Y("M14 44C22 52 32 50 40 44Q47 39 51 29C55 44 47 56 32 57Q18 56 14 44Z","foam")+Y("M18 48C29 56 41 49 49 42Q44 54 32 54Q24 54 18 48Z","#fff")+cs("M23 28Q19 32 19 36","#fff",5.6)+mn(26,22,2.2,"#fff")+Et(43,39,6),nature:Y("M6 59L10 45C1 14 28 11 57 5Q57 63 18 52L11 61Z","sprout",be)+Y("M16 45Q37 25 52 13Q42 60 16 45Z","fern")+Y("M13 38C16 17 37 19 52 9Q11 15 13 38Z","#fff6a9")+Y("M8 58Q16 33 48 15Q23 36 12 58Z","#fff1a2","#194e44",1.8)+Y("M19 37Q18 30 23 25L23 34ZM25 40Q33 38 39 33Q37 40 25 40Z","#fff698")+Et(41,14,6.4),electric:Y("M35 4H56L39 24H57L14 61L24 38H6Z","gold",be,3.8)+Y("M36 7H49L29 29H46L20 53L28 35H12Z","flash")+Y("M36 7H49L40 10L12 35Z","#fff")+Y("M31 30L46 28L22 50Z","#ffffae")+Y("M14 11L21 10L17 18L10 21Z","heat",be,2)+Y("M44 48L53 43L51 52L41 56Z","heat",be,2),smoke:Y("M12 48C-1 39 3 24 16 23C17 9 34 3 44 14Q56 12 57 24Q65 35 54 44Q59 58 44 58Q28 57 10 59Q19 56 20 50Z","ash",be)+Y("M9 40Q10 29 20 29C33 30 25 44 20 38C22 45 34 41 32 33C29 20 9 21 9 40Z","#fff")+Y("M21 22C23 10 38 10 41 18C46 18 52 18 52 26Q47 19 39 23Q35 13 21 22Z","#fffaf1")+Y("M52 39C49 48 39 47 35 42Q31 50 22 49Q26 55 15 57C24 54 33 54 42 55Q55 56 52 45L55 42Z","#68669f")+Y("M54 32C56 40 46 47 39 42C29 37 36 23 45 27Q51 30 47 35Q46 30 42 32Q38 37 45 39Q51 39 54 32Z","#fff")+Y("M26 51Q39 53 45 48Q45 53 26 51Z","#d1dbff"),dark:Y("M36 5Q10 6 6 30C3 48 21 62 37 59Q54 56 60 39C35 51 17 22 36 5Z","shade",be)+Y("M28 9C13 12 5 32 13 43Q9 28 22 20Q24 13 28 9Z","#c1ecff")+Y("M26 13C13 36 41 57 56 43C37 49 19 31 26 13Z","soul")+Y("M43 5Q44 19 57 21Q44 22 43 35Q41 22 30 21Q41 19 43 5Z","soul",be,2.6)+Et(43,20,7.5)+Et(54,31,4)+Et(22,46,5.8),ember:Ui(Y("M31 32C24 19 13 24 4 5Q2 20 12 29L4 25Q7 37 18 40L11 41Q18 51 29 47L36 37Z","flame",be,3)+Y("M7 13Q11 28 26 32L13 24Q16 29 28 38Q17 37 11 32Q18 42 32 42Q27 25 22 24Q13 21 7 13Z","heat"))+Y("M26 38Q21 30 29 21L24 13L34 18Q41 16 43 23L37 24C31 32 47 38 33 60C33 53 24 55 22 47Z","flame",be,2.8)+Y("M30 26Q29 35 38 39L33 54L25 43Q30 43 30 26Z","heat")+Y("M32 19L37 21L35 23Z",be)+Et(32,42,7),brook:Y("M32 7C18 24 6 28 6 41C6 53 18 60 32 60C45 60 58 55 58 42C58 29 45 25 32 7Z","tide",be)+Ui(Y("M31 55Q9 56 5 41Q15 48 17 42Q7 37 4 24Q13 29 22 25L34 38Z","tide",be,2.5)+Y("M7 28Q13 33 21 29L25 44Q11 40 7 28Z","foam")+Y("M11 47Q22 51 29 46L30 53Q17 54 11 47Z","#caffff"))+Y("M25 11H39V22H49V35H39V46H25V35H15V22H25Z","foam","#124680",3)+Y("M28 14H36V25H46V30H18V25H28Z","#fff")+Et(20,14,6,"#e8fff8"),fern:Y("M6 15L32 4L58 15Q56 47 32 61Q8 47 6 15Z","gold",be,3.8)+Y("M12 18L32 10L52 18Q48 44 32 54Q16 44 12 18Z","fern","#503736",2.8)+Y("M32 12L50 20Q45 42 32 53Z","#116959")+Y("M32 47Q22 39 19 39L15 25Q25 26 28 35Q20 24 32 14Q44 24 36 35Q39 26 49 25L45 39Q42 39 32 47Z","sprout","#154f42",2.5)+Y("M32 15Q30 26 32 43Q22 25 32 15Z","#fffcc2")+Ui(Y("M16 27Q19 36 30 40Q25 32 16 27Z","#cfff69"))+cs("M9 16L30 7M55 16L53 27","#fff7d0",2.4)+Et(16,14,6),voltclaw:Y("M14 37C2 39 0 19 13 18C13 0 35 0 41 12Q56 9 56 24Q64 34 53 40L18 40Z","shade",be)+Y("M7 27Q7 19 17 21C14 10 33 2 39 16Q22 11 23 26Q14 27 12 35Z","metal")+Y("M25 11L46 8L35 25L59 18L45 32L55 36L41 55L42 42L34 42L18 61L23 42L5 50L15 30L21 34L17 39L27 34L17 31Z","gold",be,3)+Y("M29 14L40 12L30 29L47 24L27 43L25 38L33 32L22 29Z","flash")+Y("M29 15L35 14L27 29L22 29Z","#fff")+Et(33,31,8),ashdrift:Y("M3 31C18 6 46 6 61 31Q31 63 3 31Z","ash",be)+mn(32,29,15,"shade",be,2.5)+mn(32,29,8,"#2c2043")+Y("M8 28Q28 14 54 25Q28 5 8 28Z","#fff3cf")+Et(27,23,6.5)+Y("M5 53Q8 46 20 45L7 40Q20 40 26 35Q32 30 38 33Q56 33 59 19C64 43 45 37 42 44L56 44Q52 49 43 50Q39 58 26 55Q13 51 5 53Z","ash",be,3)+Y("M16 41Q28 41 34 36Q43 38 53 33Q50 39 36 40Q27 44 16 41Z","#fff")+Y("M16 48Q37 50 46 45Q39 53 16 48Z","#f7eefe"),cinderwing:Y("M4 42Q4 22 38 7L31 20L60 4L51 31L46 26L41 44Q36 61 19 60C9 59 3 52 4 42Z","flame",be)+Y("M9 36L29 17L24 30L55 11L35 40L13 52Z","heat")+Y("M12 31L25 28L36 35L34 48L24 56L12 53L7 42Z","shade","#712136",2.5)+Y("M9 43L13 33L24 30L19 39Z","ruby")+Y("M24 31L33 36L28 43L21 39Z","#ffc255")+Y("M8 43L18 40L23 53L13 52Z","#6d2745")+cs("M9 43L19 39L23 30M19 39L27 44L24 54M27 44L34 41","#ff9734",2.3)+Y("M45 49L60 31L53 52L43 57Z","flame",be,2.6)+Y("M7 17L22 6L10 24L5 24Z","heat",be,2.5)+Et(26,30,6),duskfire:Y("M15 50C4 42 3 28 11 16Q12 25 19 28Q14 13 36 3Q31 9 40 18Q47 25 43 34Q51 29 51 16C66 37 52 55 40 56Z","ruby",be,3.6)+Y("M17 45Q9 38 11 26Q15 34 26 36Q16 23 31 12C26 24 43 26 38 40Q48 38 54 28Q55 41 44 49Z","heat")+Y("M17 43L32 20L47 43L43 53L32 61L20 54Z","shade",be,2.8)+Y("M32 23L32 45L18 43Z","prism")+Y("M32 23L46 43L32 46Z","#3e214f")+Y("M20 45L32 46L33 58Z","#5e3479")+Y("M32 23L31 42L27 43Z","#ffbac3")+Et(28,32,6),nightveil:Y("M8 15L32 6L56 15Q56 46 32 60Q8 46 8 15Z","soul",be,3.5)+Y("M14 18L32 12L50 18Q48 43 32 54Q16 43 14 18Z","night","#274579",2.5)+Y("M32 14L49 19Q46 41 32 52Z","#251e4e")+Y("M30 45C21 42 14 36 21 24Q21 31 26 32Q24 21 36 16Q33 21 39 26Q44 33 39 38Q44 38 44 30Q48 42 30 45Z","soul")+Y("M32 23Q32 27 29 32Q27 37 33 41Q38 34 32 23Z","#fff")+Ui(Y("M17 49C6 44 2 35 4 26L14 33L10 35Q12 42 17 49Z","soul",be,2.5))+Et(15,17,6),wraith:Y("M41 6C18 2 3 18 4 35Q8 62 40 58C53 55 61 41 59 30Q43 47 30 32Q20 18 41 6Z","night",be)+Y("M31 8C10 14 19 34 27 36C6 32 9 13 31 8Z","soul")+Y("M54 9Q56 15 62 16Q56 17 54 26Q52 17 46 16Q53 14 54 9Z","prism",be,2)+Y("M35 13Q37 23 54 27C58 36 50 49 40 50L34 57L28 50Q11 46 14 26Q28 26 35 13Z","shade",be,2.8)+Y("M35 17Q30 29 18 30Q30 29 34 40Q38 29 51 28Q38 26 35 17Z","prism")+Y("M17 30Q25 31 32 38L30 42Q21 43 17 30ZM51 30Q40 31 36 38L38 42Q46 43 51 30Z","soul",be,1.8)+Et(35,26,6),nightbolt:Ui(Y("M28 20Q14 18 4 9C6 31 12 36 19 36L9 37Q12 45 24 48L36 35Z","night",be)+Y("M7 15Q13 25 29 25L30 34Q16 31 7 15Z","prism")+Y("M10 25Q20 34 29 34L28 40Q14 34 10 25Z","#a387ff"))+Y("M32 5L49 4L36 25L47 23L20 61L26 37L17 39Z","flash",be,3.4)+Y("M33 7L44 6L27 29L21 35Z","#fff")+Y("M27 48L32 34L41 28Z","#fffabd")+Et(33,21,6),umbra:Y("M32 2L40 13L53 10L51 25L62 32L51 40L53 53L40 51L32 62L24 51L11 53L13 40L2 32L13 25L11 10L24 13Z","flash",be,3)+mn(32,32,21,"gold","#ae4c2e",1.5)+mn(32,32,18.5,"prism","#fff3ad",2.3)+mn(34,30,16,"#2a154b")+Y("M18 31Q24 10 43 18Q31 12 24 19Q19 22 18 31Z","#f3c4ff")+Y("M15 34Q23 56 46 47Q22 62 15 34Z","#fff3b2")+Y("M32 21L38 31L32 42L26 31Z","prism","#fdf3b4",1.8)+Y("M32 23L32 33L27 31Z","#fff9df")+Et(18,46,8)+Et(45,16,5),"sig-ember":Y("M20 38Q18 25 5 11Q17 11 24 21L22 4L38 3L36 22Q44 12 59 10Q46 24 44 38Z","flame",be)+Y("M27 33Q23 24 16 18L30 26L28 7L34 6L32 27L48 18Q39 27 38 35Z","heat")+Y("M20 31Q32 27 44 31Q47 44 61 55Q34 64 3 55Q15 45 20 31Z","shade",be)+Y("M21 35L9 54L22 46L18 55L32 42L37 56L56 54L42 34Z","#612449")+Y("M20 31Q33 27 44 31L49 44L38 38L32 57L26 37L15 44Z","flame","#7f1a39",2)+Y("M20 32Q31 28 44 32L35 35L32 47L29 35Z","#fff899")+Ui(mn(8,28,3.8,"heat",be,2)),"sig-brook":Y("M15 43C-2 43 0 19 15 20C21 0 47 4 49 20C63 21 65 43 49 43Z","tide",be)+Y("M8 32Q7 22 19 23Q24 5 41 14Q26 13 23 27Q11 25 8 32Z","#fff")+[14,32,50].map(n=>'<g transform="translate('+n+" "+(n===32?3:0)+')">'+Y("M0 42Q-11 54 0 57Q11 55 0 42Z","foam",be,2.6)+"</g>").join("")+Y("M25 5H39V16H50V30H39V41H25V30H14V16H25Z","fern","#073c52",3.4)+Y("M28 8H36V19H47V25H36V37H28V25H17V19H28Z","#eefff6"),"sig-fern":Y("M32 4L45 17L61 9L55 28L61 29L49 42L54 45L32 61L10 45L15 42L3 29L9 28L3 9L19 17Z","sprout",be)+Ui(Y("M7 14L21 20L22 30L12 27ZM8 31L22 30L24 42L17 40Z","#fffbbe"))+Y("M13 24L32 12L51 24Q48 48 32 58Q16 48 13 24Z","fern","#123341",3)+Y("M32 15L48 25Q46 44 32 54Z","#17574f")+Y("M32 12L44 40L32 35L20 40Z","gold","#15403f",2.6)+Y("M32 15V31L23 36Z","#fffbd3")+Et(32,44,5),"sig-voltclaw":mn(32,32,22,"night",be)+Ui(Y("M20 5L3 36L13 34L9 54L25 25L15 28Z","gold",be,3)+Y("M17 14L7 33L14 32L19 29L11 31Z","#fffdeb"))+Y("M32 11L38 25L53 26L41 36L45 51L32 43L19 51L23 36L11 26L26 25Z","flash",be,3)+Y("M32 15L35 29L47 28L32 34L18 28L28 28Z","#ffffd2")+Et(32,32,7)+mn(32,56,3.6,"flash",be,2),"sig-ashdrift":Y("M9 39C0 30 4 17 16 17C17 2 40 0 45 11C58 8 66 26 55 35Q65 47 50 49L13 49Q-2 47 9 39Z","ash",be)+Y("M7 30Q8 18 20 21Q21 5 39 10Q23 10 24 25Q12 21 7 30Z","#fff")+Y("M20 44C2 34 14 13 32 13C53 13 60 37 44 44V53Q44 56 40 56H36V60H28V56H24Q20 56 20 53Z","sprout",be)+Ui(Y("M17 29L29 33Q29 42 22 41Q15 41 17 29Z","#332151"))+Y("M32 37L36 45H28Z","#332151")+cs("M27 51V56M37 51V56",be,2.8)+Y("M18 26Q22 15 40 18Q25 19 18 26Z","#ffffce"),"sig-cinderwing":Y("M3 37Q6 12 42 3L24 18L30 18Z","flame",be)+Y("M26 61Q52 60 61 22L45 40L46 34Z","flame",be)+Y("M5 59Q9 29 34 16L31 25L59 5Q48 46 5 59Z","flame",be,3.5)+Y("M8 55L26 32L25 38L54 13Q34 46 8 55Z","heat")+Y("M7 29Q14 15 32 9L18 21L21 21ZM34 57Q49 51 55 33L43 48L43 43Z","#fff581")+Et(34,32,8),"sig-duskfire":Y("M32 3L40 19L56 9L50 25L62 29L49 37L56 55L39 48L32 61L24 48L7 55L14 38L2 30L15 25L8 9L24 19Z","ruby",be,3)+Y("M32 10L37 26L50 16L44 29L55 31L42 35L50 48L35 41L32 56L28 41L14 49L22 35L9 31L21 28L14 16L28 25Z","heat")+Y("M32 17L47 32L32 49L17 32Z","night","#761637",3)+Y("M32 19L31 34L19 32ZM44 32L34 35L32 46Z","prism")+Y("M32 15L36 28L49 32L35 35L32 49L29 35L15 32L28 29Z","#fff5a2")+Et(32,32,9),"sig-nightveil":Y("M4 48Q19 45 22 34L6 35L20 24L11 13L34 17L47 5L46 20L51 27L61 28L58 42L51 46L40 42L25 57L27 48Z","night",be)+Y("M23 30L35 21L44 12L41 24L29 33L34 34L12 47L26 34Z","soul")+Y("M32 46L39 27L44 21L50 30L58 30L56 40L50 43L40 38Z","#231744")+Y("M31 27L47 29Q46 43 31 27Z","#84fff7")+Y("M56 32L51 33L55 36Z","#a1fff9")+Y("M4 17L23 6L35 10L20 12ZM8 59L28 45L22 55Z","soul",be,2.5)+Et(42,31,5),"sig-wraith":[0,60,120,180,240,300].map(n=>'<g transform="rotate('+n+' 32 32)">'+Y("M32 3L38 11L36 15L42 12L42 18L36 23L36 33H28V23L22 18L22 12L28 15L26 11Z","soul",be,2.7)+Y("M32 5L32 27L29 21L25 16L32 19L29 11Z","#f6ffff")+"</g>").join("")+Y("M32 18L44 25V39L32 46L20 39V25Z","tide","#1e3d72",3)+Y("M32 20L36 29L43 32L36 35L32 44L28 35L21 32L28 29Z","#fff"),"sig-nightbolt":Y("M4 15L39 14L29 24L58 24L23 50L29 41L6 48L15 32L3 33L13 26Z","night",be)+Y("M7 18L33 17L18 23ZM8 31L22 26L18 32ZM10 44L27 34L25 39Z","#ce98ff")+Y("M24 6L61 30L20 58L31 39L10 41L29 24L41 27Z","flash",be,3.5)+Y("M30 12L57 30L43 34L20 37L31 27L48 32Z","#fffbde")+Y("M46 35L27 51L36 37Z","#ff9421")+Et(50,31,7),"sig-umbra":Ui(Y("M29 55Q6 51 4 24L13 32Q11 15 24 4Q20 24 31 28Z","prism",be)+Y("M8 31L18 39Q10 21 21 11Q16 32 28 39L28 52Z","#6037ae"))+Y("M32 29C14 5 1 31 32 52C63 31 50 5 32 29Z","ruby",be,3)+Y("M17 30Q18 19 28 26Q20 24 17 30Z","#fff0ce")+Y("M17 8L27 12L32 3L37 12L47 8L42 19H22Z","gold",be,2.7)+Y("M21 49L32 55L43 49L32 61Z","gold",be,2.6)+Et(32,33,8,"#fff6d6")},Tm='<svg aria-hidden="true" focusable="false" width="0" height="0" style="position:absolute;width:0;height:0;pointer-events:none"><defs>'+Object.entries(of).map(ry).join("")+Object.entries(Sm).map(([n,e])=>'<g id="a5-icon-'+n+'" stroke-linecap="round" stroke-linejoin="round">'+e+"</g>").join("")+"</defs></svg>"});function it(n){return km[n]?'<svg aria-hidden="true" viewBox="0 0 64 64"><use href="#c-'+n+'"/></svg>':Am(n)}var ct,Sa,Rm,ut,di,Er,af,Pm,Cm,lf,Lm,sy,km,Im,Js=Ie(()=>{Em();Ma();ct=n=>We[n].name,Sa=n=>'<i class="portrait" style="background-size:'+100*je.length+"% 100%;background-position:"+100*je.indexOf(n)/(je.length-1)+'% center"></i>',Rm={honey:["fffdda","fff15e","ffad1f","d84d12"],leaf:["edff9c","afe831","40af3f","178662"],fruit:["fff4d2","ff7778","f82856","991a57"],ink:["fffddc","a9eeff","5993e1","3d449e"],aqua:["f4ffdf","60ffff","07c2de","0078c3"],violet:["fff4ff","edaaff","9745ff","5328af"],cloud:["ffffff","ffffff","c1e5ff","749ade"]},ut=(n,e,t=2.6)=>'<path d="'+n+'" fill="'+(e in Rm?"url(#cay"+e+")":e)+'" stroke-width="'+t+'"/>',di=(n,e,t,i)=>'<circle cx="'+n+'" cy="'+e+'" r="'+t+'" fill="url(#cay'+i+')" stroke-width="2.4"/>',Er=(n,e)=>'<ellipse cx="'+n+'" cy="'+e+'" rx="4.3" ry="2.5" transform="rotate(-36 '+n+" "+e+')" fill="#fffed8" stroke="none"/>',af=(n,e,t,i="honey")=>'<g transform="translate('+n+" "+e+") scale("+t/30+')">'+ut("M0 -30L9 -10L29 -9L14 5L18 25L0 16L-18 25L-14 5L-29 -9L-9 -10Z",i,3.3)+"</g>",Pm=(n,e)=>Array.from({length:n},(t,i)=>'<g transform="rotate('+i*360/n+' 32 32)">'+e+"</g>").join(""),Cm=ut("M30 26Q29 11 12 6Q9 26 30 26L27 15Q39 0 54 8Q49 25 30 26","leaf")+di(20,32,13,"fruit")+di(43,32,13,"fruit")+di(32,47,13,"fruit")+Er(16,27)+Er(39,27)+Er(28,42),lf=di(32,32,18,"honey")+Er(25,24)+Pm(8,ut("M27 10L32 2L37 10Z","honey",2)),Lm=ut("M18 52C2 53 2 33 13 31Q11 21 22 21C28 4 53 13 51 30C62 30 66 52 49 52Z","cloud"),sy=ut("M7 53Q1 20 58 6Q58 22 43 26L55 25Q50 38 36 39L43 41Q33 50 23 48L13 57Z","cloud")+ut("M10 54Q20 33 44 20Q30 32 21 46L15 57Z","honey",2),km={berry:Cm,pear:ut("M30 18Q31 7 43 4","none",5)+ut("M31 17Q19 19 10 6Q30 3 31 17","leaf")+ut("M20 26C21 11 42 11 43 26C44 33 56 37 53 48C50 63 13 63 10 48C7 36 19 34 20 26Z","leaf")+Er(21,39),sun:di(32,38,21,"honey")+ut("M32 17Q26 4 10 6Q16 22 32 17Q51 21 54 6Q36 6 32 17","leaf")+Er(23,30),day:lf,auto:lf+'<g transform="translate(16 22) scale(.7)">'+Lm+"</g>",night:ut("M42 6C14 -1 -4 36 18 53C32 65 56 55 60 37C38 51 18 24 42 6Z","honey")+af(47,19,11,"cloud"),rain:ut("M16 45L10 57M32 45L26 57M48 45L42 57","#6bdbff",6)+ut("M16 45L10 57M32 45L26 57M48 45L42 57","none",3).replace("stroke-width",'stroke="#89fbff" stroke-width')+'<g transform="translate(1 -8)">'+Lm+"</g>",dusk:'<g transform="translate(0 7)">'+lf+"</g>"+ut("M5 42H59V52H5Z","violet")+ut("M17 56H47","none",4),play:di(32,32,26,"fruit")+ut("M7 39Q23 34 27 19Q26 13 24 8Q36 4 46 11Q40 12 36 21Q38 36 58 33Q58 46 47 53Q43 37 33 31Q19 34 18 54Q9 49 7 39","honey",1.6)+di(31,23,8,"cloud")+Er(17,19),fly:sy,feed:Cm,heart:ut("M32 56Q3 38 5 21C6 5 24 4 32 17C41 4 59 6 59 22Q58 39 32 56Z","fruit")+Er(16,17),journal:'<g transform="rotate(10 32 32)">'+ut("M12 10Q12 6 19 6H53V55H18Q10 55 10 48Z","ink")+ut("M54 48H17Q9 50 16 57H54Z","cloud")+ut("M11 13Q11 6 20 6V48Q11 48 11 54Z","honey")+af(36,27,13)+ut("M33 49H43V62L38 58L33 62Z","fruit")+"</g>",crown:af(32,33,27),compass:di(32,32,28,"honey")+di(32,32,22,"aqua")+Pm(4,ut("M32 12L30 16H34Z","#fff",1))+'<g transform="rotate(35 32 32)">'+ut("M32 6L23 32L32 56L41 32Z","cloud")+ut("M32 6L23 32H41Z","fruit")+di(32,32,5,"honey")+"</g>",gear:ut("M26 2H38L40 10L45 12L52 8L60 18L54 24L55 29L63 32L61 44L52 44L48 49L50 56L39 62L34 55H29L24 62L13 56L15 48L11 44L3 44L1 32L9 29L10 24L4 18L12 8L19 12L24 10Z","cloud")+di(32,32,15,"ink")+ut("M22 32A10 10 0 1 0 42 32A10 10 0 1 0 22 32","#092346"),back:ut("M37 9L13 32L37 55L47 45L34 32L47 19Z","honey",3),next:ut("M24 9L48 32L24 55L14 45L27 32L14 19Z","honey",3),close:ut("M16 7L32 23L48 7L57 16L41 32L57 48L48 57L32 41L16 57L7 48L23 32L7 16Z","honey"),add:ut("M25 7H39V25H57V39H39V57H25V39H7V25H25Z","honey"),sub:ut("M7 25H57V39H7Z","honey"),sound:ut("M5 21H17L33 8V56L17 43H5Z","honey")+ut("M41 21Q52 32 41 43M48 10Q68 32 48 54","none",5).replace("stroke-width",'stroke="#fff5ab" stroke-width')};Im=Tm+'<svg class="art" width="0" height="0" aria-hidden="true"><defs>'+Object.entries(Rm).map(([n,e])=>'<linearGradient id="cay'+n+'" x2="0" y2="1">'+e.map((t,i)=>'<stop offset="'+i/3+'" stop-color="#'+t+'"/>').join("")+"</linearGradient>").join("")+Object.entries(km).map(([n,e])=>'<g stroke="#17223f" stroke-linejoin="round" stroke-linecap="round" id="c-'+n+'">'+e+"</g>").join("")+"</defs></svg>"});function Oe(n,e,t,i,r,s){let[o,a,c,l,h,f,d,p,y]=s.split(" ").map(g=>"#"+g);cf[n]=Object.freeze({element:e,secondary:r===e?void 0:r,tip:i,wing:t,mark:r,main:o,shadow:a,light:c,belly:l,horn:h,accent:f,glow:d,ink:p,membrane:y})}function Ks(n){if(!Object.hasOwn(Dm,n))throw new RangeError("Unknown species");return Dm[n]}var cf,Dm,Zl=Ie(()=>{Ma();cf={};Oe("ember","fire","fire","fire","fire","dc4030 9d2330 fb6d39 ffd291 ffe3a5 ff9224 fff17b 8a1d2e ffa43b");Oe("nightveil","dark","dark","dark","dark","383c50 181c31 535a6c 799abe b4eaff 4fc5fa 94faff 101228 33446d");Oe("voltclaw","volt","volt","volt","volt","ffbf19 dd740e ffee50 fff0a2 383451 ffef3d fffdbb 19152e ffe33f");Oe("ashdrift","smoke","smoke","smoke","smoke","897f94 4d435d bcb0c5 ebdccd d2c2c4 f2c3ab fff4df 3e334b b7a2bb");Oe("cinderwing","fire","smoke","smoke","smoke","c85130 832833 ff8d3e ffc085 473549 ff9732 ffda87 46293a 92616d");Oe("duskfire","fire","dark","fire","dark","722039 2e1830 c9393b e58e68 efb493 ff6232 ffd074 231731 481d3a");Oe("wraith","smoke","smoke","dark","dark","574780 30254f 8e79ae c4c5ea e5d7ff b58df8 78fcf1 261e4a 635999");Oe("sunburst","fire","fire","volt","volt","ef6824 b33318 ff9e20 ffe9a3 743d30 ffc821 fff894 853025 ffac26");Oe("tempest","smoke","volt","smoke","volt","4b638e 29305b 8ea7bc efdfbc fcf0a7 ffd144 fff8ac 272543 929bc7");Oe("nightbolt","dark","dark","volt","volt","33234f 211339 6747a0 9381cc e8e3ff bb77ff ffec8c 160e2f 58309e");Oe("brook","smoke","water","water","smoke","27bccc 126487 62faf0 fdebc4 fff2c9 25f3e3 9bfffc 14508a 54efed");Oe("fern","fire","leaf","leaf","smoke","88ac30 416220 bde748 ffde91 b18550 eadc4b f7ff9c 395c21 aed32e");Oe("brine","volt","water","volt","volt","3988ad 1e497d 72e5ef f1dca0 404273 fbd16b fff0ab 152b5d 44bfc6");Oe("briar","dark","leaf","stone","dark","326853 162a36 4b9979 acbfa0 e8b684 e18083 ffade8 2d1b41 6b2673");Oe("umbra","dark","dark","dark","volt","251447 130c2c 572d76 8c638f c6a0ff fc56ba ffe5ab 140c33 9b307a");Oe("kite","volt","volt","volt","volt","7543c1 43218a ad6dee f9da9d ffee9f eaff7f fff8bf 3a1d6f b588e4");Oe("cinder","fire","stone","stone","fire","b95f39 622a28 df8851 f2b166 f5b95a edb051 ffef99 492332 b07034");Oe("opal","smoke","water","ice","dark","637ed2 2c448c 78bcfb c3f1f8 fbe8ff c89ae7 fffbf9 2d3983 d5bbf4");Oe("thicket","fire","leaf","stone","smoke","4d8444 234837 79bb51 e4e7a8 b7794e edbd58 f7eb94 533429 91b738");Oe("aurora","volt","water","ice","smoke","654ac9 302178 9e8dfe dfcaff 95efff 62ffad e7ff8c 37267a e965d7");Oe("star","fire","fire","fire","fire","e66331 aa3024 fda330 ffeaae fff5bb e8bd43 fffebb c74223 fcda50");Oe("sunroot","fire","leaf","petal","fire","78a22e 525722 b3d33f f8df99 d0882f ff8334 fff86a 782a19 ffad25");Oe("skytide","smoke","water","smoke","volt","5482c8 284a9d 86bbff ddeaff f3eeff ffc148 ffed91 3d346e 9bdcfb");Oe("jade","smoke","leaf","water","smoke","119675 0f455d 3ae4a9 e0ffbf 9af5d4 85ffb5 f6ffcb 124d51 8df590");Oe("puff","smoke","smoke","water","smoke","60c7ca 247389 8fe8ec fcf6d4 8c94ea f5afd7 fdeeff 3c6ea5 b7eefa");Oe("sprig","fire","leaf","water","dark","5fbb8d 236847 8ae655 e8f0ae c7ee86 48d7cd d3fef9 23654a 8aee95");Oe("flint","fire","stone","stone","dark","634647 3c252b 87605a e49d60 e3c490 ff6426 ffd657 281a27 cf4422");Oe("ribbon","volt","smoke","fire","volt","d04d93 782356 f784be fde6a1 fdf183 fedd37 fffba5 702879 f87072");Oe("coral","smoke","petal","water","fire","317cc3 253470 5bbee9 f8d6c0 ffaf90 ff836d ffe4bc 3b4173 f37d92");Oe("acorn","fire","stone","leaf","smoke","985a31 553123 c28941 f3d684 f3c65d 99c54c eeff83 52271e b57631");Oe("candle","fire","petal","fire","smoke","ef9233 ab431d f9c755 fff6be fff5ce ffda44 fff88c 6c3618 d45f23");Oe("squall","volt","stone","volt","volt","4e5aa2 182a4c 839be1 e8c788 e9bd69 ffdf44 fdf4a8 2c2148 b78346");Oe("glacier","smoke","ice","ice","dark","6babd0 355692 b6f5ff deffff f0edff 40d7ef fcffff 395b9e 99efff");Oe("orchid","smoke","petal","petal","smoke","33a78f 1c5766 69edb1 f8fbc1 fcc0f4 f383cb ffdfd6 76377e f389bd");Oe("comet","fire","stone","fire","volt","c6344c 7e1731 fd6d41 fcc584 f5d378 f58423 fff17b 501931 ea5738");Oe("eclipse","dark","volt","dark","dark","40408b 251849 6d59bd c0acf4 efc559 fbd160 fcfabc 1a1446 9470de");Oe("dew","smoke","leaf","water","smoke","66d7b5 247680 a7f6c7 fff0c5 a7e87a 26e6ff dcffff 164864 76dca4");Oe("soot","fire","fire","smoke","smoke","614656 301e34 99654e f0b382 ffaf56 ff7130 ffdb62 20132c c95d35");Oe("thimble","fire","leaf","stone","dark","b37345 6d2f32 ebaa55 ffe49a c9e092 aed858 ffe586 502332 8aae35");Oe("glass","dark","ice","ice","dark","234c68 122234 478aa4 ddf1fb 8afcfb 5cdaff f8ffff 12243b 47cacf");Oe("nettle","volt","volt","leaf","volt","6db426 187160 c3e338 f6f7a4 195443 f3ff4f fffec5 10382c 87cf23");Oe("moth","fire","petal","petal","fire","ef812a b7391b ffcf53 fff2cf ffe1a1 fff064 fffff0 6a2831 ffbe22");Oe("bell","smoke","water","petal","dark","829df2 424d95 b2edff effcff f6deff df9adc fff7f0 302858 a4b6f4");Oe("hook","volt","dark","stone","fire","ac2248 5d163d f35533 fbd7a7 ffd485 f69432 fff756 491b37 f4614a");Oe("fox","dark","smoke","petal","dark","ca482f 501838 ff8340 ffdcaf fff6d6 54e6ea bdffff 38152c 682556");Oe("amber","fire","stone","stone","volt","db850e 8e3016 ffc448 fff3b2 55342b 6cf29d fff876 54231e fdaa28");Oe("lace","dark","petal","leaf","dark","614f9c 272049 a481de ebdfff efc3fc ff9cce fffbff 23194a bd96f2");Oe("rime","smoke","ice","stone","volt","3d65b2 182e5a 69affc d0effa c4f8ff 45f1df edfffc 112846 769fd7");Oe("dawn","fire","petal","petal","smoke","ea6480 982148 ffa591 fff1b7 ffd584 ffbc27 fffbb8 702541 f99f51");Oe("solstice","dark","ice","ice","volt","103d67 0d163a 18679b f4edd8 d7ffff ffb326 fffca9 0d1332 26abdb");Dm=Object.freeze(Object.fromEntries(je.map(n=>{if(!cf[n])throw new Error("Missing visual recipe for "+n);let{tier:e,name:t,role:i}=We[n];return[n,Object.freeze({...cf[n],id:n,name:t,tier:e,role:i})]})))});function eo(){return`<svg class="nestIcon" viewBox="0 0 64 64" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" stroke="#13294a" stroke-linejoin="round" stroke-width="3.3">
  <path fill="#4aaf84" d="M26 56Q5 53 4 31Q16 32 23 42M38 56Q59 53 60 31Q48 32 41 42"/>
  <path fill="#ffac26" d="M32 4C17 4 4 49 32 49C60 49 47 4 32 4Z"/>
  <path fill="#ffe380" stroke="none" d="M34 6C25 3 17 19 17 32Q31 34 34 6Z"/>
  <path fill="#fffbdc" stroke-width="2" d="M32 14L36 24L44 27L36 31L32 39L28 31L20 27L28 24Z"/>
  <path fill="#cb6d1e" d="M6 40Q32 49 58 40Q55 58 32 59Q9 58 6 40Z"/>
  <path fill="none" stroke="#ffdc6a" d="M11 45Q31 56 52 46M16 51Q31 45 48 51"/>
  <path fill="#60f8ec" stroke-width="2.5" d="M32 41L40 49L32 58L24 49Z"/>
 </svg>`}function hf(n,e,t="egg"){Object.hasOwn(We,n)||(n="ember");let i=Ks(n),r=We[n],s=oy[ay[n]||r.elements[0]],o=Math.max(0,Math.min(4,Math.floor(e)||0)),a="nest-"+t.replace(/[^a-zA-Z0-9_-]/g,"_")+"-",c="#142645",l=D=>"url(#"+a+D+")",h=(D,B="")=>`<use href="#${a+D}" transform="${B}"/>`,f=(D,B,N=!1)=>{let W=N?"radialGradient":"linearGradient",Z=N?'cx="30%" cy="22%" r="79%"':'x1="0" x2="0" y1="0" y2="1"',U=B.map((G,te)=>`<stop offset="${te/(B.length-1)}" stop-color="${G}"/>`).join("");return`<${W} id="${a+D}" ${Z}>${U}</${W}>`},d=l("gold"),p=l("reed"),y=l("frond"),g=l("paint"),m=l("fire"),u=l("halo"),x=`<defs>
   ${f("gold",["#ffffbf","#ffd360","#e98a1f","#a04618","#ffb332"])}
   ${f("reed",["#ffdf70","#db8327","#87371a","#501f20"])}
   ${f("frond",["#cbf672","#69c459","#158572","#085667"])}
   ${f("paint",[i.belly,i.light,i.main,i.shadow,i.ink],!0)}
   ${f("fire",["#ffffff",i.glow,i.accent])}
   <radialGradient id="${a}halo"><stop stop-color="#fff8b3"/><stop offset=".45" stop-color="${i.glow}" stop-opacity=".58"/><stop offset="1" stop-color="${i.accent}" stop-opacity="0"/></radialGradient>
   <clipPath id="${a}shell"><path d="${Nm}"/></clipPath>
   <clipPath id="${a}lid"><path d="${Ql}V0H97Z"/></clipPath>
   <clipPath id="${a}cup"><path d="${Ql}V176H97Z"/></clipPath>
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
  </g>${Xl(h("leaf","translate(82 158) rotate(-35) scale(1.21)")+h("leaf","translate(93 157) rotate(18) scale(1.38)")+h("leaf","translate(111 153) rotate(50) scale(.94 1.24)")+h("leaf","translate(80 161) rotate(-5) scale(1.11)")+'<path fill="#ffd143" stroke="#743019" stroke-width="2" d="M66 123Q49 120 48 108Q65 107 66 123Z"/>')}
  <ellipse cx="160" cy="149" rx="98" ry="28" fill="${p}" stroke="${c}" stroke-width="4"/>
  <ellipse cx="160" cy="148" rx="88" ry="20" fill="#662820" stroke="#ffda75" stroke-width="2.7"/>
  <ellipse cx="160" cy="150" rx="78" ry="15" fill="${u}"/>`,v={Electric:"M93 71L125 90L109 91L128 116L95 100Z",Storm:"M90 91Q125 58 127 94Q114 77 98 109Q121 92 123 109Q99 106 94 143Z",Water:"M94 63Q124 77 112 95Q109 82 102 90Q100 116 127 102Q113 129 94 106Z",Nature:"M94 45Q114 55 118 83Q104 78 94 69M94 88Q120 90 123 116Q102 114 94 88Z",Fire:"M93 49Q118 65 113 89Q120 88 121 77Q131 109 94 120Q111 92 93 81Z",Smoke:"M93 79Q122 60 122 88Q122 103 112 95Q122 77 106 84Q100 99 124 113Q97 122 93 96Z",Dark:"M90 57L120 79L115 88L92 79M96 87L124 107L118 115L92 101Z",Ice:"M94 63L113 77L106 90L95 79M95 85L125 102L114 117L94 109Z",Earth:"M92 63L116 72L116 91L92 81M92 89L120 98L124 115L92 106Z",Light:"M93 82L106 76L110 63L114 77L123 85L112 89L106 109L102 89Z"}[r.elements[1]||r.elements[0]],T=Array.from({length:i.tier+1},(D,B)=>{let N=(B-i.tier/2)*11;return Ta(160+N,42+N*N/100,5)}).join(""),A=`<path d="${Nm}" fill="${g}" stroke="${c}" stroke-width="4"/>
  <g clip-path="${l("shell")}">
   <path fill="${i.accent}" opacity=".6" d="M88 40Q160 86 232 40V48Q160 98 88 48ZM89 100Q160 172 231 100V183H89Z"/>
   ${Xl(`<path fill="${i.membrane}" opacity=".86" stroke="${i.ink}" stroke-width="1.7" d="${v}"/>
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
   <path d="${s}" fill-rule="evenodd" fill="${m}" stroke="${i.ink}" stroke-width="1.35" transform="scale(.89)"/>
   <path d="M-26 -2Q-21 -26 2 -26Q-21 -23 -26 -2" fill="#fff" opacity=".54"/>
  </g>
  <path d="M121 56Q131 35 146 34Q151 39 140 45Q132 51 126 58Z" fill="#fffdf4" opacity=".84"/>
  <circle cx="119" cy="64" r="3.1" fill="#fff" opacity=".83"/>
  ${Ta(184,71,6,"#fff")}`,S=o===1?"M101 71L117 61L129 70L145 57":Ql+"M129 70L131 83L123 94M180 51L177 40L186 34M187 66L195 89L189 99",L=`<g fill="none" clip-path="${l("shell")}">
   <path d="${S}" stroke="${i.ink}" stroke-width="${3+o}"/>
   <path d="${S}" stroke="#ffbd32" opacity=".44" stroke-width="${5+o}"/>
   <path d="${S}" stroke="#fffbd5" stroke-width="${1+o}"/>
  </g>`,_=`<path d="M69 139Q92 103 134 131L129 167L76 160Z" fill="${i.ink}" stroke="${i.glow}" stroke-width="3"/>
   <path d="M65 122L80 136L95 118L105 141L130 124L126 163Q85 174 65 122Z" fill="${g}" stroke="${i.ink}" stroke-width="3"/>
   <path d="M65 122L80 136L95 118L105 141L130 124" stroke="#fff4ae" fill="none" stroke-width="3"/>
   <path d="M80 146L111 153L122 146L120 166H97Z" fill="${d}"/>`,M=o===4?Xl(_):o===3?`<defs><g id="${a}body">${A+L}</g></defs>
    <path d="M105 67Q159 8 216 62L217 84Q160 118 103 86Z" fill="#ffe686"/>
    <g clip-path="${l("cup")}">${h("body")}</g>
    <g transform="translate(0 -13) rotate(-7 160 60)" clip-path="${l("lid")}">${h("body")}</g>
    <path d="${Ql}" clip-path="${l("shell")}" fill="none" stroke="#fffce9" stroke-width="4"/>`:A+(o?L:""),w=Array.from({length:14},(D,B)=>{let N=(B-6.5)*13.2,W=170-N*N*.0026;return`<g transform="translate(${160+N} ${W}) rotate(${-.3*N})">
    <path d="M-12 -8Q-5 -14 11 4L8 9Q2 -1 -12 -3Z" fill="${p}" stroke="#703010" stroke-width="1.6"/>
    <path d="M-12 7Q-9 -3 8 -7L11 -3Q-2 1 -7 10Z" fill="${d}" stroke="#793619" stroke-width="1.5"/>
   </g>`}).join(""),E=`<path d="M62 144Q156 191 258 144L235 180Q160 206 85 180Z" fill="${p}" stroke="${c}" stroke-width="4"/>
  <path d="M68 148Q160 186 252 148M81 174Q160 197 239 174" stroke="#ffbc44" stroke-width="4" fill="none"/>
  ${w}
  ${Xl(h("leaf","translate(108 178) rotate(-54) scale(.85)")+h("leaf","translate(97 178) rotate(-76) scale(.69)")+'<path d="M160 177Q118 192 94 168Q108 191 144 190L160 187Z" fill="'+d+'" stroke="#632618" stroke-width="1.7"/>')}
  <path fill="${d}" stroke="#59211d" stroke-width="2.5" d="M160 155L170 166L184 173L160 197L136 173L150 166Z"/>
  <path fill="${i.shadow}" stroke="#fff19b" stroke-width="1.3" d="M160 162L175 174L160 191L145 174Z"/>
  <path fill="${m}" d="M160 164L169 173L160 187L151 173Z"/>
  ${Ta(160,172,8,"#fff")}`,C=o<2?"":Array.from({length:o===4?16:9},(D,B)=>`<path transform="rotate(${(B%2?1:-1)*(23+B*5)} 160 104)" d="M157 73L${146+B%3*4} ${4+B*2}L164 60Z" fill="${i.glow}" opacity="${.055*o}"/>`).join(""),P=[[64,67],[255,96],[224,32],[90,48],[245,59],[77,103],[132,21],[280,114],[53,90],[195,15]].slice(0,2+2*o).map(([D,B],N)=>Ta(D,B,N%2?5:8,N%3?i.glow:"#fff")+Ta(D+9,B+8,3,"#fff")).join(""),k=o<3?"":[[90,70,-18],[231,77,39],[201,26,-12],[65,90,19],[255,48,52],[105,31,-42]].slice(0,o===4?6:2).map(([D,B,N])=>`<path transform="translate(${D} ${B}) rotate(${N})" d="M-6 -7L5 -2L1 9L-5 5Z" fill="${g}" stroke="${i.glow}" stroke-width="1.6"/>`).join("");return`<svg class="nurseryEgg" viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">
  ${x+b+C+M+E+P+k}
 </svg>`}var oy,ay,ly,Nm,Ql,Xl,Ta,uf=Ie(()=>{Zl();oy={Fire:"M1 -26Q19 -14 13 -4L20 -7Q25 16 2 23Q9 15 -2 1Q-2 11 -9 15L-7 22Q-27 11 -17 -9L-11 -2Q-2 -8 1 -26Z",Water:"M-24 12Q-15 13 -10 -3C-1 -32 25 -21 24 -7Q16 -16 10 -8C0 6 21 11 24 3C20 25 -10 24 -24 12Z",Nature:"M-12 19Q-34 -13 20 -23Q27 18 -5 20L9 -9Z",Dark:"M10 -22C-25 -27 -33 19 -2 23Q16 25 23 6C3 21 -18 -11 10 -22ZM11 -16L14 -7L22 -4L14 -1L11 7L8 -1L0 -4L8 -7Z",Electric:"M3 -24L20 -24L5 -6L19 -6L-10 25L-4 4H-20Z",Ice:"M0 -26L8 -6L22 -13L12 6L20 10L3 23L4 4L0 -8L-4 4L-3 23L-20 10L-12 6L-22 -13L-8 -6Z",Smoke:"M-21 21Q-4 15 -17 4C-35 -18 9 -34 19 -12C29 12 0 22 -7 4C-10 -7 6 -8 5 2Q15 -1 9 -9C1 -17 -17 -8 -8 5Q4 23 -21 21Z",Storm:"M-24 16C-22 -3 6 1 12 -11Q15 -20 4 -14Q17 -31 24 -14C29 1 -6 -1 -24 16ZM-14 21Q-1 4 23 4Q21 16 10 20Q15 8 -14 21Z",Earth:"M0 -23L22 -11L19 9L0 24L-19 9L-22 -11ZM0 -11L-11 -5L0 11L11 -5Z",Light:"M0 -26L6 -7L23 0L6 7L0 26L-6 7L-23 0L-6 -7Z",crown:"M-23 -14L-10 -4L0 -22L10 -4L23 -14L17 12H-17ZM-16 16H16L15 21H-15Z",bud:"M0 -24Q16 -14 5 4Q14 -12 23 -11Q23 9 6 14L0 22L-6 14Q-23 9 -23 -11Q-14 -12 -5 4Q-16 -14 0 -24Z",bell:"M-22 13Q-15 8 -15 -1Q-15 -15 -5 -16C-5 -27 5 -27 5 -16Q15 -15 15 -1Q15 8 22 13ZM-6 17H6Q0 30 -6 17Z",sun:"M0 -25L6 -13L18 -18L13 -6L25 0L13 6L18 18L6 13L0 25L-6 13L-18 18L-13 6L-25 0L-13 -6L-18 -18L-6 -13ZM0 -8A8 8 0 1 1 0 8A8 8 0 1 1 0 -8Z",droplet:"M0 -24C-9 -9 -19 -5 -18 6C-17 28 17 28 18 6Q19 -4 0 -24ZM-4 -5Q-11 7 -2 14Q-20 10 -4 -5Z",moth:"M0 -5Q-7 -19 -24 -21Q-26 -4 -15 2Q-25 8 -16 19Q-6 22 0 9Q6 22 16 19Q25 8 15 2Q26 -4 24 -21Q7 -19 0 -5ZM-17 -12L-6 -3L-17 -5ZM17 -12L17 -5L6 -3Z",burr:"M-21 -4Q-20 -14 -6 -15Q-4 -19 -9 -23L1 -24L5 -16Q19 -14 21 -4ZM-17 0H17Q18 15 0 23Q-18 15 -17 0Z",fox:"M-22 -22L-8 -13L8 -13L22 -22L18 -1L22 8L0 23L-22 8L-18 -1ZM-15 -3L-6 1L-3 9L-12 5ZM15 -3L12 5L3 9L6 1Z",hook:"M-7 -20H7L3 0Q6 16 15 1L9 0L21 -14Q27 17 6 22Q-14 23 -10 -4L-19 -1Z",feather:"M-18 21L-12 10Q-16 -19 20 -24L17 -10L6 -6L16 -5L11 6L-5 12L7 -8Z",comet:"M24 -23L16 -3Q16 17 0 18L-23 22L-11 9L-23 9L-1 -11L-1 -3ZM3 -3A8 8 0 1 0 4 -3Z",sprout:"M-2 22L-4 7Q-25 9 -23 -10Q-8 -10 0 1Q-1 -20 23 -22Q25 1 5 3L3 22Z",thorn:"M-14 22L-22 6L-15 8L-22 -7L-13 -3Q-13 -21 0 -22Q13 -21 13 -3L22 -7L15 8L22 6L14 22ZM0 -12L-5 -1L0 13L5 -1Z",fang:"M-23 -20L-2 -12L-7 20Q-24 5 -23 -20ZM23 -20L2 -12L7 20Q24 5 23 -20Z",paw:"M-14 12Q0 -16 14 12Q19 24 0 19Q-19 24 -14 12ZM-18 -9A5 7 0 1 0-17 -9ZM-7 -21A5 7 0 1 0-6 -21ZM6 -21A5 7 0 1 0 7 -21ZM18 -9A5 7 0 1 0 19 -9Z"},ay={cinderwing:"feather",wraith:"Smoke",sunburst:"sun",tempest:"Storm",nightbolt:"Electric",brine:"Electric",briar:"bud",umbra:"crown",cinder:"Earth",opal:"droplet",aurora:"Light",star:"Light",sunroot:"sprout",skytide:"Storm",jade:"Nature",sprig:"sprout",flint:"fang",coral:"bell",acorn:"burr",orchid:"bud",comet:"comet",eclipse:"Dark",dew:"droplet",soot:"paw",thimble:"thorn",nettle:"Electric",moth:"moth",bell:"bell",hook:"hook",fox:"fox",lace:"Dark",rime:"fang",dawn:"feather",solstice:"sun"},ly="M0 -10Q1 -1 8 0Q1 1 0 10Q-1 1 -8 0Q-1 -1 0 -10Z",Nm="M160 20C126 20 99 73 99 107C99 144 124 166 160 166C196 166 221 144 221 107C221 73 194 20 160 20Z",Ql="M97 72L117 61L129 70L145 57L157 67L180 51L187 66L205 58L224 75",Xl=n=>n+'<g transform="translate(320) scale(-1 1)">'+n+"</g>",Ta=(n,e,t,i="#fff6ac")=>`<path transform="translate(${n} ${e}) scale(${t/10})" d="${ly}" fill="${i}"/>`});function df(n,e){let t=e.book[n]||0;return'<span class="orb tier'+We[n].tier+'">'+Sa(n)+(t?it(t===2?"crown":"heart"):"")+"</span>"}function tr(n,e){let t=fi(e);if(t&&t.host===n&&Yt(t.id))return t.clue;let[i,r,s]=Jn[n],o=e.book[n]||0;return o===2?"Memory found \xB7 "+Kn[ql(n)].name:o===1?(r==="fly"?"Fly":"Play")+" "+cy[s]+" to make a memory.":Jn[n][3]}function Fm(n,e,t,i){let r=e.cover?'<span class="orb tier'+We[e.cover].tier+'">'+Sa(e.cover)+"</span>":it("journal"),s=n?"back":"leave";Ze("top").innerHTML='<div class="place"><button id="'+s+'" aria-label="'+(n?"Back to island":"Back to Tidehaven")+'">'+it("back")+"</button><div><small>"+(n?We[n].rarity:"Dragon Isles")+"</small><h1>"+(n?ct(n):"Starfall Cay")+'</h1></div></div><div id="tools">'+gn("weather",t,"Change weather")+(n?'<button class="medal" id="favorite" aria-pressed="'+(e.fave===n)+'" aria-label="Favourite dragon">'+it("heart")+"</button>":gn("settings","gear","Island settings"))+"</div>",Ze("bottom").innerHTML=n?'<div class="inspect"><div class="intro">'+gn("prev","back","Previous dragon")+'<button class="summary" id="entry"><span id="status"></span><span id="hint">'+tr(n,e)+"</span></button>"+gn("next","next","Next dragon")+'</div><div class="trio">'+ff("feed","feed","Feed")+ff("play","play","Play")+ff("fly","fly","Fly")+"</div></div>":'<nav><button id="dragons">'+df(e.fave||"ember",e)+"<span><small>"+zt.length+" residents</small>Dragons</span></button>"+gn("overview","compass","Frame entire island")+'<button id="journal">'+r+"<span><small>"+pi(e)+" / "+zt.length+"</small>Journal</span></button></nav>",Ze("lens").innerHTML=gn("plus","add","Zoom in")+gn("minus","sub","Zoom out"),Ze("snacks").innerHTML='<b>Choose a free treat</b><div class="trio">'+Object.keys(to).map(o=>'<button data-snack="'+o+'">'+it(o)+to[o]+"</button>").join("")+"</div>",document.body.dataset.focus=n||""}function Um(n,e,t,i,r,s){let o=(g,m)=>'<section class="panelhead"><div><small>'+m+"</small><h2>"+g+"</h2></div>"+gn("close","close","Close")+"</section>",a='<button class="hab bookLink" id="collection">'+it("journal")+"<span><b>Dragon Collection</b><small>"+$s(t)+" / "+je.length+" found \xB7 "+(t.seek?"Resume trail":"Follow clues")+"</small></span>"+it("next")+"</button>",c=t.nursery,l='<button class="hab bookLink" id="nursery">'+eo()+"<span><b>Starfall Nursery</b><small>"+(c?.egg?c.egg.stage===3?"Ready to hatch":"Care for your egg":io(c)+" / "+yn.length+" hatched \xB7 Pair dragons")+"</small></span>"+it("next")+"</button>",h=g=>t.book[g]===2?"Memory found":t.book[g]===1?"Friend":"Meet me",f=g=>'<button class="card" data-visit="'+g+'">'+df(g,t)+"<span>"+ct(g)+"</span><small>"+h(g)+"</small></button>",d=g=>'<div class="grid">'+g.map(f).join("")+"</div>",p=g=>{let m=Kn[g];return'<button class="hab" data-home="'+g+'"><i class="building '+g+'"></i><span><b>'+m.name+"</b><small>"+m.gift+" \xB7 "+(Ar(t,g)?"Lit":rf(t,g)+" / "+m.members.length)+"</small></span>"+it("next")+"</button>"};if(n==="dragons")return o("Dragons",zt.length+" residents")+a+l+"<p>Choose a dragon to follow. A heart marks a friend and a star marks a memory.</p>"+d(zt);if(n==="journal")return o("Island journal",pi(t)+" / "+zt.length+" memories")+a+l+'<p>Offer a favourite treat. Then play or fly in the right weather. Tap the sky button to change it any time.</p><div class="reward">'+it("crown")+"<div><b>"+(pi(t)===zt.length?"The beacon shines!":"Wake the beacon")+"</b><p>"+(pi(t)===zt.length?"Visit the falls at night to see the light above the island.":"Make a memory with every resident of a home to light it up. Light all four homes to restore the beacon.")+'</p></div></div><button id="chooseLodge" class="hab" '+(pi(t)?"":"disabled")+'><img src="lodge.webp" alt="" width="55" height="55"><span><b>Keeper\u2019s lodge</b><small>'+(t.lodge?"Move your lodge":pi(t)?"Choose a spot":"Unlock with your first memory")+"</small></span>"+it("next")+"</button>"+hs.map(p).join("")+'<button class="gold wide" id="find">'+(pi(t)===zt.length?"Visit the beacon":"Find next dragon")+"</button>";if(hs.includes(n)){let g=Kn[n];return o(g.name,"Habitat \xB7 "+g.members.length+(g.members.length===1?" resident":" residents"))+'<div class="reward">'+it(Ar(t,n)?"crown":"heart")+"<div><b>"+g.gift+"</b><p>"+(Ar(t,n)?"All memories found. This home is lit forever.":"Make a memory with each resident to light up this home.")+"</p></div></div>"+d(g.members)+'<button class="wide gold" data-look="'+n+'">See habitat</button>'}if(n==="weather")return o("Island sky","Time & weather")+"<p>"+(e?tr(e,t):"Auto cycles through sunny days, showers, sunsets and starry nights.")+'</p><div class="weathergrid">'+Vl.map(g=>'<button data-weather="'+g+'" aria-pressed="'+(t.sky===g)+'">'+it(g)+no[g]+(t.sky===g?" \u2713":"")+"</button>").join("")+"</div>";if(n==="entry"){let g=We[e];return o(ct(e),g.rarity+" \xB7 "+g.elements.join(" / "))+a+'<div class="reward">'+df(e,t)+"<div><b>"+h(e)+"</b><p>"+tr(e,t)+"</p></div></div><p>"+Jn[e][4]+"</p><p>"+(s.includes(e)?"Your Sky League crest is displayed beside this dragon.":"Win this dragon\u2019s trial in Sky League for a crest.")+"</p>"+p(ql(e))+'<button id="changeWeather" class="gold wide">Change weather</button>'}let y=(g,m,u)=>'<button data-pref="'+g+'" aria-pressed="'+u+'">'+m+"<b>"+(u?"On":"Off")+"</b></button>";return o("Island settings","Breeding & Discovery \xB7 10.0")+'<div class="settings">'+y("sound","Island sound",!r.muted)+y("low","Reduced motion",r.low)+'<button data-pref="graphics">Graphics <b>'+{auto:"Auto",live:"Live 3D",sprites:"2.5D"}[r.graphics]+'</b></button><button data-pref="photo">Hide controls '+it("next")+"</button></div><p>Drag to explore and pinch to zoom. Tap the compass for the full island. Tap a dragon or its home to visit.</p><p>These eleven residents stay on Starfall Cay. Treats are free. Memories brighten the island and leave combat stats unchanged.</p>"}var Ze,to,no,cy,yn,hy,io,hs,ql,pi,gn,ff,Yl=Ie(()=>{uf();js();Js();Ma();Zu();Gl();Ze=n=>document.getElementById(n),to={berry:"Berries",pear:"Pear",sun:"Sunfruit"},no={day:"Day",dusk:"Sunset",night:"Night",rain:"Rain",auto:"Auto"},cy={day:"in sunshine",night:"at night",rain:"in the rain",dusk:"at sunset"},yn=je.filter(n=>We[n].parents.length),hy=xa().roster.length,io=n=>n?n.roster.length-hy:0,hs=Object.keys(Kn),ql=n=>hs.find(e=>Kn[e].members.includes(n)),pi=n=>zt.filter(e=>n.book[e]===2).length,gn=(n,e,t)=>'<button class="medal" id="'+n+'" aria-label="'+t+'">'+it(e)+"</button>",ff=(n,e,t)=>'<button id="'+n+'">'+it(e)+"<span>"+t+"</span></button>"});function lr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function ot(n,e,t){return Math.max(e,Math.min(t,n))}function ud(n,e){return(n%e+e)%e}function uy(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function fy(n,e,t){return n!==e?(t-n)/(e-n):0}function Ua(n,e,t){return(1-t)*n+t*e}function dy(n,e,t,i){return Ua(n,e,1-Math.exp(-t*i))}function py(n,e=1){return e-Math.abs(ud(n,e*2)-e)}function my(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function gy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function yy(n,e){return n+Math.floor(Math.random()*(e-n+1))}function xy(n,e){return n+Math.random()*(e-n)}function vy(n){return n*(.5-Math.random())}function by(n){n!==void 0&&(Bm=n);let e=Bm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _y(n){return n*Fa}function My(n){return n*So}function wy(n){return(n&n-1)===0&&n!==0}function Sy(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ty(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ay(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),h=o((e+i)/2),f=s((e-i)/2),d=o((e-i)/2),p=s((i-e)/2),y=o((i-e)/2);switch(r){case"XYX":n.set(a*h,c*f,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*f,a*l);break;case"ZXZ":n.set(c*f,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*y,c*p,a*l);break;case"YXY":n.set(c*p,a*h,c*y,a*l);break;case"ZYZ":n.set(c*y,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function xi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function vt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function fd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Va(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Y0(){let n=Va("canvas");return n.style.display="block",n}function To(n){n in zm||(zm[n]=!0,console.warn(n))}function $0(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Ey(){let n={enabled:!0,workingColorSpace:xs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===bt&&(r.r=cr(r.r),r.g=cr(r.g),r.b=cr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===bt&&(r.r=Mo(r.r),r.g=Mo(r.g),r.b=Mo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===yr?Oa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return To("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return To("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[xs]:{primaries:e,whitePoint:i,transfer:Oa,toXYZ:Vm,fromXYZ:Hm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Hn},outputColorSpaceConfig:{drawingBufferColorSpace:Hn}},[Hn]:{primaries:e,whitePoint:i,transfer:bt,toXYZ:Vm,fromXYZ:Hm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Hn}}}),n}function cr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Mo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function gf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ac.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function xf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){fs.fromArray(n,s);let a=r.x*Math.abs(fs.x)+r.y*Math.abs(fs.y)+r.z*Math.abs(fs.z),c=e.dot(fs),l=t.dot(fs),h=i.dot(fs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}function Pf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function zy(n,e,t,i,r,s,o,a){let c;if(e.side===_n?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===hr,a),c===null)return null;hc.copy(a),hc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(hc);return l<t.near||l>t.far?null:{distance:l,point:hc.clone(),object:n}}function uc(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,oc),n.getVertexPosition(c,ac),n.getVertexPosition(l,lc);let h=zy(n,e,t,i,oc,ac,lc,Km);if(h){let f=new O;ar.getBarycoord(Km,oc,ac,lc,f),r&&(h.uv=ar.getInterpolatedAttribute(r,a,c,l,f,new Xe)),s&&(h.uv1=ar.getInterpolatedAttribute(s,a,c,l,f,new Xe)),o&&(h.normal=ar.getInterpolatedAttribute(o,a,c,l,f,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new O,materialIndex:0};ar.getNormal(oc,ac,lc,d.normal),h.face=d,h.barycoord=f}return h}function ws(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function hn(n){let e={};for(let t=0;t<n.length;t++){let i=ws(n[t]);for(let r in i)e[r]=i[r]}return e}function Vy(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function dd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}function pc(n,e,t,i,r,s){bo.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Pa.x=s*bo.x-r*bo.y,Pa.y=r*bo.x+s*bo.y):Pa.copy(bo),n.copy(e),n.x+=Pa.x,n.y+=Pa.y,n.applyMatrix4(K0)}function pd(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,f){let d=(o-s)/l-(a-s)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+f)+(c-a)/f;d*=h,p*=h,r(o,a,d,p)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}function Yy(n,e){let t=1-n;return t*t*t*e}function $y(n,e){let t=1-n;return 3*t*t*n*e}function jy(n,e){return 3*(1-n)*n*n*e}function Jy(n,e){return n*n*n*e}function Of(n,e,t,i,r){return Yy(n,e)+$y(n,t)+jy(n,i)+Jy(n,r)}function xc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ky(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function yd(n,e,t,i){let r=l3(i);switch(t){case sd:return n*e;case lh:return n*e/r.components*r.byteLength;case ch:return n*e/r.components*r.byteLength;case ad:return n*e*2/r.components*r.byteLength;case hh:return n*e*2/r.components*r.byteLength;case od:return n*e*3/r.components*r.byteLength;case ni:return n*e*4/r.components*r.byteLength;case uh:return n*e*4/r.components*r.byteLength;case al:case ll:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case cl:case hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dh:case mh:return Math.max(n,16)*Math.max(e,8)/4;case fh:case ph:return Math.max(n,8)*Math.max(e,8)/2;case gh:case yh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case _h:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Mh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case wh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Sh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Th:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ah:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Eh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ch:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Lh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Rh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ph:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case kh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ih:case Dh:case Nh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Fh:case Uh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Bh:case Oh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function l3(n){switch(n){case Ti:case td:return{byteLength:1,components:1};case No:case nd:case Fo:return{byteLength:2,components:1};case oh:case ah:return{byteLength:2,components:4};case Or:case sh:case Ai:return{byteLength:4,components:1};case id:case rd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}var c0,Yf,h0,$f,qc,zi,hr,_n,mt,Si,gs,rl,jf,Jf,u0,Nr,f0,d0,p0,m0,g0,y0,x0,v0,bc,_c,b0,_0,M0,w0,S0,T0,A0,E0,C0,Yc,$c,jc,ys,Jc,Kc,eh,th,Kf,L0,R0,gr,P0,k0,I0,D0,N0,F0,U0,ed,_s,Ms,nh,ih,sl,Mc,Dr,wc,kn,B0,ol,bi,rh,Vi,Ti,td,nd,No,sh,Or,Ai,Fo,oh,ah,Uo,id,rd,sd,od,ni,wo,Bo,lh,ch,ad,hh,uh,al,ll,cl,hl,fh,dh,ph,mh,gh,yh,xh,vh,bh,_h,Mh,wh,Sh,Th,Ah,Eh,Ch,Lh,Rh,Ph,kh,Ih,Dh,Nh,Fh,Uh,Bh,Oh,Ba,Sc,vc,Hf,Gf,Wf,O0,z0,ld,V0,yr,Hn,xs,Oa,bt,ms,Zf,H0,G0,W0,cd,Z0,Q0,X0,q0,Tc,hd,vi,za,ur,ln,Bm,Fa,So,Oo,Xe,fr,O,pf,Om,Je,mf,zm,Vm,Hm,ft,ro,Ac,Cy,Ao,Ly,yf,bn,gt,Ec,ti,Ha,Cc,Oi,nr,mi,$l,so,oo,ao,Cr,Lr,us,Aa,jl,Jl,fs,Ry,Ea,vf,Fr,ir,bf,Kl,Rr,_f,ec,Mf,Lc,xt,lo,gi,Py,ky,Pr,tc,zn,Gm,Wm,_i,Ga,Iy,Zm,co,rr,nc,Ca,Dy,Ny,Qm,Xm,qm,Ym,Fy,ho,wf,Rt,yi,sr,Sf,or,uo,fo,$m,Tf,Af,Ef,Cf,Lf,Rf,ar,j0,kr,ic,re,cn,Uy,dr,rn,Zt,rc,By,Vt,Wa,Za,Ue,Oy,ei,kf,po,Vn,La,Kt,ht,jm,ds,sc,Jm,oc,ac,lc,If,cc,Km,hc,ze,Eo,J0,Hy,Gy,sn,Qa,Ir,e0,t0,vn,mo,go,Rc,Xa,Pc,Lt,Wy,Co,pr,kc,xn,qa,Lo,yo,Ra,xo,vo,bo,Pa,K0,fc,ka,dc,n0,Df,i0,Ya,Ic,$a,_o,r0,mc,s0,Zy,Ia,Da,Ro,Nf,Qy,Xy,Bi,ps,qy,gc,Po,ja,Ja,Ka,Dc,el,yc,Ff,Uf,Bf,It,ko,tl,Mi,nl,Qt,Nc,Fc,vs,Uc,Bc,Oc,Gn,Ur,zc,Vc,Hc,il,Br,Gc,Wc,e1,Zc,Io,bs,zf,o0,a0,Qc,l0,Na,Vf,Qf,Do,wi,Xf,mr,Xc,md,e3,gd,t3,n3,i3,r3,s3,o3,a3,qf,Ct,m4,xd=Ie(()=>{c0=0,Yf=1,h0=2,$f=1,qc=2,zi=3,hr=0,_n=1,mt=2,Si=0,gs=1,rl=2,jf=3,Jf=4,u0=5,Nr=100,f0=101,d0=102,p0=103,m0=104,g0=200,y0=201,x0=202,v0=203,bc=204,_c=205,b0=206,_0=207,M0=208,w0=209,S0=210,T0=211,A0=212,E0=213,C0=214,Yc=0,$c=1,jc=2,ys=3,Jc=4,Kc=5,eh=6,th=7,Kf=0,L0=1,R0=2,gr=0,P0=1,k0=2,I0=3,D0=4,N0=5,F0=6,U0=7,ed=300,_s=301,Ms=302,nh=303,ih=304,sl=306,Mc=1e3,Dr=1001,wc=1002,kn=1003,B0=1004,ol=1005,bi=1006,rh=1007,Vi=1008,Ti=1009,td=1010,nd=1011,No=1012,sh=1013,Or=1014,Ai=1015,Fo=1016,oh=1017,ah=1018,Uo=1020,id=35902,rd=35899,sd=1021,od=1022,ni=1023,wo=1026,Bo=1027,lh=1028,ch=1029,ad=1030,hh=1031,uh=1033,al=33776,ll=33777,cl=33778,hl=33779,fh=35840,dh=35841,ph=35842,mh=35843,gh=36196,yh=37492,xh=37496,vh=37808,bh=37809,_h=37810,Mh=37811,wh=37812,Sh=37813,Th=37814,Ah=37815,Eh=37816,Ch=37817,Lh=37818,Rh=37819,Ph=37820,kh=37821,Ih=36492,Dh=36494,Nh=36495,Fh=36283,Uh=36284,Bh=36285,Oh=36286,Ba=2300,Sc=2301,vc=2302,Hf=2400,Gf=2401,Wf=2402,O0=3200,z0=3201,ld=0,V0=1,yr="",Hn="srgb",xs="srgb-linear",Oa="linear",bt="srgb",ms=7680,Zf=519,H0=512,G0=513,W0=514,cd=515,Z0=516,Q0=517,X0=518,q0=519,Tc=35044,hd="300 es",vi=2e3,za=2001,ur=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bm=1234567,Fa=Math.PI/180,So=180/Math.PI;Oo={DEG2RAD:Fa,RAD2DEG:So,generateUUID:lr,clamp:ot,euclideanModulo:ud,mapLinear:uy,inverseLerp:fy,lerp:Ua,damp:dy,pingpong:py,smoothstep:my,smootherstep:gy,randInt:yy,randFloat:xy,randFloatSpread:vy,seededRandom:by,degToRad:_y,radToDeg:My,isPowerOfTwo:wy,ceilPowerOfTwo:Sy,floorPowerOfTwo:Ty,setQuaternionFromProperEuler:Ay,normalize:vt,denormalize:xi},Xe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fr=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],h=i[r+2],f=i[r+3],d=s[o+0],p=s[o+1],y=s[o+2],g=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=y,e[t+3]=g;return}if(f!==g||c!==d||l!==p||h!==y){let m=1-a,u=c*d+l*p+h*y+f*g,x=u>=0?1:-1,b=1-u*u;if(b>Number.EPSILON){let T=Math.sqrt(b),A=Math.atan2(T,u*x);m=Math.sin(m*A)/T,a=Math.sin(a*A)/T}let v=a*x;if(c=c*m+d*v,l=l*m+p*v,h=h*m+y*v,f=f*m+g*v,m===1-a){let T=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=T,l*=T,h*=T,f*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],f=s[o],d=s[o+1],p=s[o+2],y=s[o+3];return e[t]=a*y+h*f+c*p-l*d,e[t+1]=c*y+h*d+l*f-a*p,e[t+2]=l*y+h*p+a*d-c*f,e[t+3]=h*y-a*f-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),f=a(s/2),d=c(i/2),p=c(r/2),y=c(s/2);switch(o){case"XYZ":this._x=d*h*f+l*p*y,this._y=l*p*f-d*h*y,this._z=l*h*y+d*p*f,this._w=l*h*f-d*p*y;break;case"YXZ":this._x=d*h*f+l*p*y,this._y=l*p*f-d*h*y,this._z=l*h*y-d*p*f,this._w=l*h*f+d*p*y;break;case"ZXY":this._x=d*h*f-l*p*y,this._y=l*p*f+d*h*y,this._z=l*h*y+d*p*f,this._w=l*h*f-d*p*y;break;case"ZYX":this._x=d*h*f-l*p*y,this._y=l*p*f+d*h*y,this._z=l*h*y-d*p*f,this._w=l*h*f+d*p*y;break;case"YZX":this._x=d*h*f+l*p*y,this._y=l*p*f+d*h*y,this._z=l*h*y-d*p*f,this._w=l*h*f-d*p*y;break;case"XZY":this._x=d*h*f-l*p*y,this._y=l*p*f-d*h*y,this._z=l*h*y+d*p*f,this._w=l*h*f+d*p*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],d=i+a+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(h-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-r*a,this._w=o*h-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Om.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Om.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),h=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+c*l+o*f-a*h,this.y=i+c*h+a*l-s*f,this.z=r+c*f+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return pf.copy(this).projectOnVector(e),this.sub(pf)}reflect(e){return this.sub(pf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pf=new O,Om=new fr,Je=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],d=i[2],p=i[5],y=i[8],g=r[0],m=r[3],u=r[6],x=r[1],b=r[4],v=r[7],T=r[2],A=r[5],S=r[8];return s[0]=o*g+a*x+c*T,s[3]=o*m+a*b+c*A,s[6]=o*u+a*v+c*S,s[1]=l*g+h*x+f*T,s[4]=l*m+h*b+f*A,s[7]=l*u+h*v+f*S,s[2]=d*g+p*x+y*T,s[5]=d*m+p*b+y*A,s[8]=d*u+p*v+y*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*s*h+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*o-a*l,d=a*c-h*s,p=l*s-o*c,y=t*f+i*d+r*p;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/y;return e[0]=f*g,e[1]=(r*l-h*i)*g,e[2]=(a*i-r*o)*g,e[3]=d*g,e[4]=(h*t-r*c)*g,e[5]=(r*s-a*t)*g,e[6]=p*g,e[7]=(i*c-l*t)*g,e[8]=(o*t-i*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(mf.makeScale(e,t)),this}rotate(e){return this.premultiply(mf.makeRotation(-e)),this}translate(e,t){return this.premultiply(mf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mf=new Je;zm={};Vm=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hm=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ft=Ey();Ac=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ro===void 0&&(ro=Va("canvas")),ro.width=e.width,ro.height=e.height;let r=ro.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ro}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Va("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=cr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(cr(t[i]/255)*255):t[i]=cr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cy=0,Ao=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cy++}),this.uuid=lr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(gf(r[o].image)):s.push(gf(r[o]))}else s=gf(r);i.url=s}return t||(e.images[this.uuid]=i),i}};Ly=0,yf=new O,bn=class n extends ur{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Dr,r=Dr,s=bi,o=Vi,a=ni,c=Ti,l=n.DEFAULT_ANISOTROPY,h=yr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ly++}),this.uuid=lr(),this.name="",this.source=new Ao(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(yf).x}get height(){return this.source.getSize(yf).y}get depth(){return this.source.getSize(yf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ed)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mc:e.x=e.x-Math.floor(e.x);break;case Dr:e.x=e.x<0?0:1;break;case wc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mc:e.y=e.y-Math.floor(e.y);break;case Dr:e.y=e.y<0?0:1;break;case wc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=ed;bn.DEFAULT_ANISOTROPY=1;gt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],h=c[4],f=c[8],d=c[1],p=c[5],y=c[9],g=c[2],m=c[6],u=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-g)<.01&&Math.abs(y-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+g)<.1&&Math.abs(y+m)<.1&&Math.abs(l+p+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,v=(p+1)/2,T=(u+1)/2,A=(h+d)/4,S=(f+g)/4,L=(y+m)/4;return b>v&&b>T?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=A/i,s=S/i):v>T?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=A/r,s=L/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=S/s,r=L/s),this.set(i,r,s,t),this}let x=Math.sqrt((m-y)*(m-y)+(f-g)*(f-g)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-y)/x,this.y=(f-g)/x,this.z=(d-h)/x,this.w=Math.acos((l+p+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ec=class extends ur{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new bn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:bi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ao(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends Ec{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ha=class extends bn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=kn,this.minFilter=kn,this.wrapR=Dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Cc=class extends bn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=kn,this.minFilter=kn,this.wrapR=Dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Oi=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,mi):mi.fromBufferAttribute(s,o),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$l.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$l.copy(i.boundingBox)),$l.applyMatrix4(e.matrixWorld),this.union($l)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Aa),jl.subVectors(this.max,Aa),so.subVectors(e.a,Aa),oo.subVectors(e.b,Aa),ao.subVectors(e.c,Aa),Cr.subVectors(oo,so),Lr.subVectors(ao,oo),us.subVectors(so,ao);let t=[0,-Cr.z,Cr.y,0,-Lr.z,Lr.y,0,-us.z,us.y,Cr.z,0,-Cr.x,Lr.z,0,-Lr.x,us.z,0,-us.x,-Cr.y,Cr.x,0,-Lr.y,Lr.x,0,-us.y,us.x,0];return!xf(t,so,oo,ao,jl)||(t=[1,0,0,0,1,0,0,0,1],!xf(t,so,oo,ao,jl))?!1:(Jl.crossVectors(Cr,Lr),t=[Jl.x,Jl.y,Jl.z],xf(t,so,oo,ao,jl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(nr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),nr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),nr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),nr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),nr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),nr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),nr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),nr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(nr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},nr=[new O,new O,new O,new O,new O,new O,new O,new O],mi=new O,$l=new Oi,so=new O,oo=new O,ao=new O,Cr=new O,Lr=new O,us=new O,Aa=new O,jl=new O,Jl=new O,fs=new O;Ry=new Oi,Ea=new O,vf=new O,Fr=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ry.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ea.subVectors(e,this.center);let t=Ea.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ea,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ea.copy(e.center).add(vf)),this.expandByPoint(Ea.copy(e.center).sub(vf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ir=new O,bf=new O,Kl=new O,Rr=new O,_f=new O,ec=new O,Mf=new O,Lc=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ir)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ir.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ir.copy(this.origin).addScaledVector(this.direction,t),ir.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){bf.copy(e).add(t).multiplyScalar(.5),Kl.copy(t).sub(e).normalize(),Rr.copy(this.origin).sub(bf);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Kl),a=Rr.dot(this.direction),c=-Rr.dot(Kl),l=Rr.lengthSq(),h=Math.abs(1-o*o),f,d,p,y;if(h>0)if(f=o*c-a,d=o*a-c,y=s*h,f>=0)if(d>=-y)if(d<=y){let g=1/h;f*=g,d*=g,p=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*c)+l;else d=-s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*c)+l;else d<=-y?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-c),s),p=-f*f+d*(d+2*c)+l):d<=y?(f=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+l):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-c),s),p=-f*f+d*(d+2*c)+l);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(bf).addScaledVector(Kl,d),p}intersectSphere(e,t){ir.subVectors(e.center,this.origin);let i=ir.dot(this.direction),r=ir.dot(ir)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ir)!==null}intersectTriangle(e,t,i,r,s){_f.subVectors(t,e),ec.subVectors(i,e),Mf.crossVectors(_f,ec);let o=this.direction.dot(Mf),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Rr.subVectors(this.origin,e);let c=a*this.direction.dot(ec.crossVectors(Rr,ec));if(c<0)return null;let l=a*this.direction.dot(_f.cross(Rr));if(l<0||c+l>o)return null;let h=-a*Rr.dot(Mf);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xt=class n{constructor(e,t,i,r,s,o,a,c,l,h,f,d,p,y,g,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,h,f,d,p,y,g,m)}set(e,t,i,r,s,o,a,c,l,h,f,d,p,y,g,m){let u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=r,u[1]=s,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=h,u[10]=f,u[14]=d,u[3]=p,u[7]=y,u[11]=g,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/lo.setFromMatrixColumn(e,0).length(),s=1/lo.setFromMatrixColumn(e,1).length(),o=1/lo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=o*h,p=o*f,y=a*h,g=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=p+y*l,t[5]=d-g*l,t[9]=-a*c,t[2]=g-d*l,t[6]=y+p*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,p=c*f,y=l*h,g=l*f;t[0]=d+g*a,t[4]=y*a-p,t[8]=o*l,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=p*a-y,t[6]=g+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,p=c*f,y=l*h,g=l*f;t[0]=d-g*a,t[4]=-o*f,t[8]=y+p*a,t[1]=p+y*a,t[5]=o*h,t[9]=g-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,p=o*f,y=a*h,g=a*f;t[0]=c*h,t[4]=y*l-p,t[8]=d*l+g,t[1]=c*f,t[5]=g*l+d,t[9]=p*l-y,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,p=o*l,y=a*c,g=a*l;t[0]=c*h,t[4]=g-d*f,t[8]=y*f+p,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=p*f+y,t[10]=d-g*f}else if(e.order==="XZY"){let d=o*c,p=o*l,y=a*c,g=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=d*f+g,t[5]=o*h,t[9]=p*f-y,t[2]=y*f-p,t[6]=a*h,t[10]=g*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Py,e,ky)}lookAt(e,t,i){let r=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),Pr.crossVectors(i,zn),Pr.lengthSq()===0&&(Math.abs(i.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),Pr.crossVectors(i,zn)),Pr.normalize(),tc.crossVectors(zn,Pr),r[0]=Pr.x,r[4]=tc.x,r[8]=zn.x,r[1]=Pr.y,r[5]=tc.y,r[9]=zn.y,r[2]=Pr.z,r[6]=tc.z,r[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],d=i[9],p=i[13],y=i[2],g=i[6],m=i[10],u=i[14],x=i[3],b=i[7],v=i[11],T=i[15],A=r[0],S=r[4],L=r[8],_=r[12],M=r[1],w=r[5],E=r[9],C=r[13],P=r[2],k=r[6],D=r[10],B=r[14],N=r[3],W=r[7],Z=r[11],U=r[15];return s[0]=o*A+a*M+c*P+l*N,s[4]=o*S+a*w+c*k+l*W,s[8]=o*L+a*E+c*D+l*Z,s[12]=o*_+a*C+c*B+l*U,s[1]=h*A+f*M+d*P+p*N,s[5]=h*S+f*w+d*k+p*W,s[9]=h*L+f*E+d*D+p*Z,s[13]=h*_+f*C+d*B+p*U,s[2]=y*A+g*M+m*P+u*N,s[6]=y*S+g*w+m*k+u*W,s[10]=y*L+g*E+m*D+u*Z,s[14]=y*_+g*C+m*B+u*U,s[3]=x*A+b*M+v*P+T*N,s[7]=x*S+b*w+v*k+T*W,s[11]=x*L+b*E+v*D+T*Z,s[15]=x*_+b*C+v*B+T*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],d=e[10],p=e[14],y=e[3],g=e[7],m=e[11],u=e[15];return y*(+s*c*f-r*l*f-s*a*d+i*l*d+r*a*p-i*c*p)+g*(+t*c*p-t*l*d+s*o*d-r*o*p+r*l*h-s*c*h)+m*(+t*l*f-t*a*p-s*o*f+i*o*p+s*a*h-i*l*h)+u*(-r*a*h-t*c*f+t*a*d+r*o*f-i*o*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],d=e[10],p=e[11],y=e[12],g=e[13],m=e[14],u=e[15],x=f*m*l-g*d*l+g*c*p-a*m*p-f*c*u+a*d*u,b=y*d*l-h*m*l-y*c*p+o*m*p+h*c*u-o*d*u,v=h*g*l-y*f*l+y*a*p-o*g*p-h*a*u+o*f*u,T=y*f*c-h*g*c-y*a*d+o*g*d+h*a*m-o*f*m,A=t*x+i*b+r*v+s*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/A;return e[0]=x*S,e[1]=(g*d*s-f*m*s-g*r*p+i*m*p+f*r*u-i*d*u)*S,e[2]=(a*m*s-g*c*s+g*r*l-i*m*l-a*r*u+i*c*u)*S,e[3]=(f*c*s-a*d*s-f*r*l+i*d*l+a*r*p-i*c*p)*S,e[4]=b*S,e[5]=(h*m*s-y*d*s+y*r*p-t*m*p-h*r*u+t*d*u)*S,e[6]=(y*c*s-o*m*s-y*r*l+t*m*l+o*r*u-t*c*u)*S,e[7]=(o*d*s-h*c*s+h*r*l-t*d*l-o*r*p+t*c*p)*S,e[8]=v*S,e[9]=(y*f*s-h*g*s-y*i*p+t*g*p+h*i*u-t*f*u)*S,e[10]=(o*g*s-y*a*s+y*i*l-t*g*l-o*i*u+t*a*u)*S,e[11]=(h*a*s-o*f*s-h*i*l+t*f*l+o*i*p-t*a*p)*S,e[12]=T*S,e[13]=(h*g*r-y*f*r+y*i*d-t*g*d-h*i*m+t*f*m)*S,e[14]=(y*a*r-o*g*r-y*i*c+t*g*c+o*i*m-t*a*m)*S,e[15]=(o*f*r-h*a*r+h*i*c-t*f*c-o*i*d+t*a*d)*S,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,f=a+a,d=s*l,p=s*h,y=s*f,g=o*h,m=o*f,u=a*f,x=c*l,b=c*h,v=c*f,T=i.x,A=i.y,S=i.z;return r[0]=(1-(g+u))*T,r[1]=(p+v)*T,r[2]=(y-b)*T,r[3]=0,r[4]=(p-v)*A,r[5]=(1-(d+u))*A,r[6]=(m+x)*A,r[7]=0,r[8]=(y+b)*S,r[9]=(m-x)*S,r[10]=(1-(d+g))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=lo.set(r[0],r[1],r[2]).length(),o=lo.set(r[4],r[5],r[6]).length(),a=lo.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],gi.copy(this);let l=1/s,h=1/o,f=1/a;return gi.elements[0]*=l,gi.elements[1]*=l,gi.elements[2]*=l,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=f,gi.elements[9]*=f,gi.elements[10]*=f,t.setFromRotationMatrix(gi),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=vi,c=!1){let l=this.elements,h=2*s/(t-e),f=2*s/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r),y,g;if(c)y=s/(o-s),g=o*s/(o-s);else if(a===vi)y=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===za)y=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=y,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=vi,c=!1){let l=this.elements,h=2/(t-e),f=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r),y,g;if(c)y=1/(o-s),g=o/(o-s);else if(a===vi)y=-2/(o-s),g=-(o+s)/(o-s);else if(a===za)y=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=y,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},lo=new O,gi=new xt,Py=new O(0,0,0),ky=new O(1,1,1),Pr=new O,tc=new O,zn=new O,Gm=new xt,Wm=new fr,_i=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],f=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ot(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Gm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wm.setFromEuler(this),this.setFromQuaternion(Wm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_i.DEFAULT_ORDER="XYZ";Ga=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Iy=0,Zm=new O,co=new fr,rr=new xt,nc=new O,Ca=new O,Dy=new O,Ny=new fr,Qm=new O(1,0,0),Xm=new O(0,1,0),qm=new O(0,0,1),Ym={type:"added"},Fy={type:"removed"},ho={type:"childadded",child:null},wf={type:"childremoved",child:null},Rt=class n extends ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Iy++}),this.uuid=lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new _i,i=new fr,r=new O(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new xt},normalMatrix:{value:new Je}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return co.setFromAxisAngle(e,t),this.quaternion.multiply(co),this}rotateOnWorldAxis(e,t){return co.setFromAxisAngle(e,t),this.quaternion.premultiply(co),this}rotateX(e){return this.rotateOnAxis(Qm,e)}rotateY(e){return this.rotateOnAxis(Xm,e)}rotateZ(e){return this.rotateOnAxis(qm,e)}translateOnAxis(e,t){return Zm.copy(e).applyQuaternion(this.quaternion),this.position.add(Zm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qm,e)}translateY(e){return this.translateOnAxis(Xm,e)}translateZ(e){return this.translateOnAxis(qm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?nc.copy(e):nc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rr.lookAt(Ca,nc,this.up):rr.lookAt(nc,Ca,this.up),this.quaternion.setFromRotationMatrix(rr),r&&(rr.extractRotation(r.matrixWorld),co.setFromRotationMatrix(rr),this.quaternion.premultiply(co.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ym),ho.child=e,this.dispatchEvent(ho),ho.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fy),wf.child=e,this.dispatchEvent(wf),wf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rr.multiply(e.parent.matrixWorld)),e.applyMatrix4(rr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ym),ho.child=e,this.dispatchEvent(ho),ho.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,e,Dy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,Ny,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),f=o(e.shapes),d=o(e.skeletons),p=o(e.animations),y=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),y.length>0&&(i.nodes=y)}return i.object=r,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Rt.DEFAULT_UP=new O(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;yi=new O,sr=new O,Sf=new O,or=new O,uo=new O,fo=new O,$m=new O,Tf=new O,Af=new O,Ef=new O,Cf=new gt,Lf=new gt,Rf=new gt,ar=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),yi.subVectors(e,t),r.cross(yi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){yi.subVectors(r,t),sr.subVectors(i,t),Sf.subVectors(e,t);let o=yi.dot(yi),a=yi.dot(sr),c=yi.dot(Sf),l=sr.dot(sr),h=sr.dot(Sf),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,p=(l*c-a*h)*d,y=(o*h-a*c)*d;return s.set(1-p-y,y,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,or)===null?!1:or.x>=0&&or.y>=0&&or.x+or.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,or)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,or.x),c.addScaledVector(o,or.y),c.addScaledVector(a,or.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Cf.setScalar(0),Lf.setScalar(0),Rf.setScalar(0),Cf.fromBufferAttribute(e,t),Lf.fromBufferAttribute(e,i),Rf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Cf,s.x),o.addScaledVector(Lf,s.y),o.addScaledVector(Rf,s.z),o}static isFrontFacing(e,t,i,r){return yi.subVectors(i,t),sr.subVectors(e,t),yi.cross(sr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),sr.subVectors(this.a,this.b),yi.cross(sr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;uo.subVectors(r,i),fo.subVectors(s,i),Tf.subVectors(e,i);let c=uo.dot(Tf),l=fo.dot(Tf);if(c<=0&&l<=0)return t.copy(i);Af.subVectors(e,r);let h=uo.dot(Af),f=fo.dot(Af);if(h>=0&&f<=h)return t.copy(r);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(uo,o);Ef.subVectors(e,s);let p=uo.dot(Ef),y=fo.dot(Ef);if(y>=0&&p<=y)return t.copy(s);let g=p*l-c*y;if(g<=0&&l>=0&&y<=0)return a=l/(l-y),t.copy(i).addScaledVector(fo,a);let m=h*y-p*f;if(m<=0&&f-h>=0&&p-y>=0)return $m.subVectors(s,r),a=(f-h)/(f-h+(p-y)),t.copy(r).addScaledVector($m,a);let u=1/(m+g+d);return o=g*u,a=d*u,t.copy(i).addScaledVector(uo,o).addScaledVector(fo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},j0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kr={h:0,s:0,l:0},ic={h:0,s:0,l:0};re=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,ft.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ft.workingColorSpace){if(e=ud(e,1),t=ot(t,0,1),i=ot(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Pf(o,s,e+1/3),this.g=Pf(o,s,e),this.b=Pf(o,s,e-1/3)}return ft.colorSpaceToWorking(this,r),this}setStyle(e,t=Hn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Hn){let i=j0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}copyLinearToSRGB(e){return this.r=Mo(e.r),this.g=Mo(e.g),this.b=Mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Hn){return ft.workingToColorSpace(cn.copy(this),e),Math.round(ot(cn.r*255,0,255))*65536+Math.round(ot(cn.g*255,0,255))*256+Math.round(ot(cn.b*255,0,255))}getHexString(e=Hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(cn.copy(this),t);let i=cn.r,r=cn.g,s=cn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-i)/f+2;break;case s:c=(i-r)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=Hn){ft.workingToColorSpace(cn.copy(this),e);let t=cn.r,i=cn.g,r=cn.b;return e!==Hn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(kr),this.setHSL(kr.h+e,kr.s+t,kr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(kr),e.getHSL(ic);let i=Ua(kr.h,ic.h,t),r=Ua(kr.s,ic.s,t),s=Ua(kr.l,ic.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new re;re.NAMES=j0;Uy=0,dr=class extends ur{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Uy++}),this.uuid=lr(),this.name="",this.type="Material",this.blending=gs,this.side=hr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=_c,this.blendEquation=Nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==gs&&(i.blending=this.blending),this.side!==hr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==bc&&(i.blendSrc=this.blendSrc),this.blendDst!==_c&&(i.blendDst=this.blendDst),this.blendEquation!==Nr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},rn=class extends dr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=Kf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Zt=new O,rc=new Xe,By=0,Vt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:By++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Tc,this.updateRanges=[],this.gpuType=Ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)rc.fromBufferAttribute(this,t),rc.applyMatrix3(e),this.setXY(t,rc.x,rc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=xi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=vt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xi(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xi(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xi(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),r=vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),r=vt(r,this.array),s=vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Tc&&(e.usage=this.usage),e}},Wa=class extends Vt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Za=class extends Vt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Ue=class extends Vt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Oy=0,ei=new xt,kf=new Rt,po=new O,Vn=new Oi,La=new Oi,Kt=new O,ht=class n extends ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Oy++}),this.uuid=lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fd(e)?Za:Wa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,i){return ei.makeTranslation(e,t,i),this.applyMatrix4(ei),this}scale(e,t,i){return ei.makeScale(e,t,i),this.applyMatrix4(ei),this}lookAt(e){return kf.lookAt(e),kf.updateMatrix(),this.applyMatrix4(kf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(po).negate(),this.translate(po.x,po.y,po.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ue(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Vn.setFromBufferAttribute(s),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(Vn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];La.setFromBufferAttribute(a),this.morphTargetsRelative?(Kt.addVectors(Vn.min,La.min),Vn.expandByPoint(Kt),Kt.addVectors(Vn.max,La.max),Vn.expandByPoint(Kt)):(Vn.expandByPoint(La.min),Vn.expandByPoint(La.max))}Vn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Kt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Kt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Kt.fromBufferAttribute(a,l),c&&(po.fromBufferAttribute(e,l),Kt.add(po)),r=Math.max(r,i.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Vt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<i.count;L++)a[L]=new O,c[L]=new O;let l=new O,h=new O,f=new O,d=new Xe,p=new Xe,y=new Xe,g=new O,m=new O;function u(L,_,M){l.fromBufferAttribute(i,L),h.fromBufferAttribute(i,_),f.fromBufferAttribute(i,M),d.fromBufferAttribute(s,L),p.fromBufferAttribute(s,_),y.fromBufferAttribute(s,M),h.sub(l),f.sub(l),p.sub(d),y.sub(d);let w=1/(p.x*y.y-y.x*p.y);isFinite(w)&&(g.copy(h).multiplyScalar(y.y).addScaledVector(f,-p.y).multiplyScalar(w),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-y.x).multiplyScalar(w),a[L].add(g),a[_].add(g),a[M].add(g),c[L].add(m),c[_].add(m),c[M].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let L=0,_=x.length;L<_;++L){let M=x[L],w=M.start,E=M.count;for(let C=w,P=w+E;C<P;C+=3)u(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let b=new O,v=new O,T=new O,A=new O;function S(L){T.fromBufferAttribute(r,L),A.copy(T);let _=a[L];b.copy(_),b.sub(T.multiplyScalar(T.dot(_))).normalize(),v.crossVectors(A,_);let w=v.dot(c[L])<0?-1:1;o.setXYZW(L,b.x,b.y,b.z,w)}for(let L=0,_=x.length;L<_;++L){let M=x[L],w=M.start,E=M.count;for(let C=w,P=w+E;C<P;C+=3)S(e.getX(C+0)),S(e.getX(C+1)),S(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new O,s=new O,o=new O,a=new O,c=new O,l=new O,h=new O,f=new O;if(e)for(let d=0,p=e.count;d<p;d+=3){let y=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,y),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(y,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),p=0,y=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?p=c[g]*a.data.stride+a.offset:p=c[g]*h;for(let u=0;u<h;u++)d[y++]=l[p++]}return new Vt(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],p=e(d,i);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let p=l[f];h.push(p.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],f=s[l];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jm=new xt,ds=new Lc,sc=new Fr,Jm=new O,oc=new O,ac=new O,lc=new O,If=new O,cc=new O,Km=new O,hc=new O,ze=class extends Rt{constructor(e=new ht,t=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){cc.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],f=s[c];h!==0&&(If.fromBufferAttribute(f,e),o?cc.addScaledVector(If,h):cc.addScaledVector(If.sub(t),h))}t.add(cc)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sc.copy(i.boundingSphere),sc.applyMatrix4(s),ds.copy(e.ray).recast(e.near),!(sc.containsPoint(ds.origin)===!1&&(ds.intersectSphere(sc,Jm)===null||ds.origin.distanceToSquared(Jm)>(e.far-e.near)**2))&&(jm.copy(s).invert(),ds.copy(e.ray).applyMatrix4(jm),!(i.boundingBox!==null&&ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let y=0,g=d.length;y<g;y++){let m=d[y],u=o[m.materialIndex],x=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=x,T=b;v<T;v+=3){let A=a.getX(v),S=a.getX(v+1),L=a.getX(v+2);r=uc(this,u,e,i,l,h,f,A,S,L),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let y=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let m=y,u=g;m<u;m+=3){let x=a.getX(m),b=a.getX(m+1),v=a.getX(m+2);r=uc(this,o,e,i,l,h,f,x,b,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let y=0,g=d.length;y<g;y++){let m=d[y],u=o[m.materialIndex],x=Math.max(m.start,p.start),b=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=x,T=b;v<T;v+=3){let A=v,S=v+1,L=v+2;r=uc(this,u,e,i,l,h,f,A,S,L),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let y=Math.max(0,p.start),g=Math.min(c.count,p.start+p.count);for(let m=y,u=g;m<u;m+=3){let x=m,b=m+1,v=m+2;r=uc(this,o,e,i,l,h,f,x,b,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};Eo=class n extends ht{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],f=[],d=0,p=0;y("z","y","x",-1,-1,i,t,e,o,s,0),y("z","y","x",1,-1,i,t,-e,o,s,1),y("x","z","y",1,1,e,i,t,r,o,2),y("x","z","y",1,-1,e,i,-t,r,o,3),y("x","y","z",1,-1,e,t,i,r,s,4),y("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(f,2));function y(g,m,u,x,b,v,T,A,S,L,_){let M=v/S,w=T/L,E=v/2,C=T/2,P=A/2,k=S+1,D=L+1,B=0,N=0,W=new O;for(let Z=0;Z<D;Z++){let U=Z*w-C;for(let G=0;G<k;G++){let te=G*M-E;W[g]=te*x,W[m]=U*b,W[u]=P,l.push(W.x,W.y,W.z),W[g]=0,W[m]=0,W[u]=A>0?1:-1,h.push(W.x,W.y,W.z),f.push(G/S),f.push(1-Z/L),B+=1}}for(let Z=0;Z<L;Z++)for(let U=0;U<S;U++){let G=d+U+k*Z,te=d+U+k*(Z+1),X=d+(U+1)+k*(Z+1),j=d+(U+1)+k*Z;c.push(G,te,j),c.push(te,X,j),N+=6}a.addGroup(p,N,_),p+=N,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};J0={clone:ws,merge:hn},Hy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends dr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hy,this.fragmentShader=Gy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ws(e.uniforms),this.uniformsGroups=Vy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Qa=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ir=new O,e0=new Xe,t0=new Xe,vn=class extends Qa{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=So*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return So*2*Math.atan(Math.tan(Fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ir.x,Ir.y).multiplyScalar(-e/Ir.z),Ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ir.x,Ir.y).multiplyScalar(-e/Ir.z)}getViewSize(e,t){return this.getViewBounds(e,e0,t0),t.subVectors(t0,e0)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fa*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mo=-90,go=1,Rc=class extends Rt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new vn(mo,go,e,t);r.layers=this.layers,this.add(r);let s=new vn(mo,go,e,t);s.layers=this.layers,this.add(s);let o=new vn(mo,go,e,t);o.layers=this.layers,this.add(o);let a=new vn(mo,go,e,t);a.layers=this.layers,this.add(a);let c=new vn(mo,go,e,t);c.layers=this.layers,this.add(c);let l=new vn(mo,go,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===vi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===za)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(f,d,p),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},Xa=class extends bn{constructor(e=[],t=_s,i,r,s,o,a,c,l,h){super(e,t,i,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pc=class extends ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Xa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Eo(5,5,5),s=new sn({name:"CubemapFromEquirect",uniforms:ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:Si});s.uniforms.tEquirect.value=t;let o=new ze(r,s),a=t.minFilter;return t.minFilter===Vi&&(t.minFilter=bi),new Rc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Lt=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wy={type:"move"},Co=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,i),u=this._getHandJoint(l,g);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,y=.005;l.inputState.pinching&&d>p+y?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-y&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wy)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Lt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},pr=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},kc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Tc,this.updateRanges=[],this.version=0,this.uuid=lr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=lr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=lr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},xn=new O,qa=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=xi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=vt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=xi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=xi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=xi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=xi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),r=vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),r=vt(r,this.array),s=vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Lo=class extends dr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ra=new O,xo=new O,vo=new O,bo=new Xe,Pa=new Xe,K0=new xt,fc=new O,ka=new O,dc=new O,n0=new Xe,Df=new Xe,i0=new Xe,Ya=class extends Rt{constructor(e=new Lo){if(super(),this.isSprite=!0,this.type="Sprite",yo===void 0){yo=new ht;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new kc(t,5);yo.setIndex([0,1,2,0,2,3]),yo.setAttribute("position",new qa(i,3,0,!1)),yo.setAttribute("uv",new qa(i,2,3,!1))}this.geometry=yo,this.material=e,this.center=new Xe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xo.setFromMatrixScale(this.matrixWorld),K0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),vo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xo.multiplyScalar(-vo.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;pc(fc.set(-.5,-.5,0),vo,o,xo,r,s),pc(ka.set(.5,-.5,0),vo,o,xo,r,s),pc(dc.set(.5,.5,0),vo,o,xo,r,s),n0.set(0,0),Df.set(1,0),i0.set(1,1);let a=e.ray.intersectTriangle(fc,ka,dc,!1,Ra);if(a===null&&(pc(ka.set(-.5,.5,0),vo,o,xo,r,s),Df.set(0,1),a=e.ray.intersectTriangle(fc,dc,ka,!1,Ra),a===null))return;let c=e.ray.origin.distanceTo(Ra);c<e.near||c>e.far||t.push({distance:c,point:Ra.clone(),uv:ar.getInterpolation(Ra,fc,ka,dc,n0,Df,i0,new Xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};Ic=class extends bn{constructor(e=null,t=1,i=1,r,s,o,a,c,l=kn,h=kn,f,d){super(null,o,a,c,l,h,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$a=class extends Vt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_o=new xt,r0=new xt,mc=[],s0=new Oi,Zy=new xt,Ia=new ze,Da=new Fr,Ro=class extends ze{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $a(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Zy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_o),s0.copy(e.boundingBox).applyMatrix4(_o),this.boundingBox.union(s0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_o),Da.copy(e.boundingSphere).applyMatrix4(_o),this.boundingSphere.union(Da)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Ia.geometry=this.geometry,Ia.material=this.material,Ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Da.copy(this.boundingSphere),Da.applyMatrix4(i),e.ray.intersectsSphere(Da)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,_o),r0.multiplyMatrices(i,_o),Ia.matrixWorld=r0,Ia.raycast(e,mc);for(let o=0,a=mc.length;o<a;o++){let c=mc[o];c.instanceId=s,c.object=this,t.push(c)}mc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new $a(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ic(new Float32Array(r*this.count),r,this.count,lh,Ai));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Nf=new O,Qy=new O,Xy=new Je,Bi=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Nf.subVectors(i,t).cross(Qy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Nf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Xy.getNormalMatrix(e),r=this.coplanarPoint(Nf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ps=new Fr,qy=new Xe(.5,.5),gc=new O,Po=class{constructor(e=new Bi,t=new Bi,i=new Bi,r=new Bi,s=new Bi,o=new Bi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=vi,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],f=s[5],d=s[6],p=s[7],y=s[8],g=s[9],m=s[10],u=s[11],x=s[12],b=s[13],v=s[14],T=s[15];if(r[0].setComponents(l-o,p-h,u-y,T-x).normalize(),r[1].setComponents(l+o,p+h,u+y,T+x).normalize(),r[2].setComponents(l+a,p+f,u+g,T+b).normalize(),r[3].setComponents(l-a,p-f,u-g,T-b).normalize(),i)r[4].setComponents(c,d,m,v).normalize(),r[5].setComponents(l-c,p-d,u-m,T-v).normalize();else if(r[4].setComponents(l-c,p-d,u-m,T-v).normalize(),t===vi)r[5].setComponents(l+c,p+d,u+m,T+v).normalize();else if(t===za)r[5].setComponents(c,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){ps.center.set(0,0,0);let t=qy.distanceTo(e.center);return ps.radius=.7071067811865476+t,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(gc.x=r.normal.x>0?e.max.x:e.min.x,gc.y=r.normal.y>0?e.max.y:e.min.y,gc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(gc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ja=class extends bn{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ja=class extends bn{constructor(e,t,i=Or,r,s,o,a=kn,c=kn,l,h=wo,f=1){if(h!==wo&&h!==Bo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,r,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ao(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ka=class extends bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Dc=class n extends ht{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),l(i),h(),this.setAttribute("position",new Ue(s,3)),this.setAttribute("normal",new Ue(s.slice(),3)),this.setAttribute("uv",new Ue(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let b=new O,v=new O,T=new O;for(let A=0;A<t.length;A+=3)p(t[A+0],b),p(t[A+1],v),p(t[A+2],T),c(b,v,T,x)}function c(x,b,v,T){let A=T+1,S=[];for(let L=0;L<=A;L++){S[L]=[];let _=x.clone().lerp(v,L/A),M=b.clone().lerp(v,L/A),w=A-L;for(let E=0;E<=w;E++)E===0&&L===A?S[L][E]=_:S[L][E]=_.clone().lerp(M,E/w)}for(let L=0;L<A;L++)for(let _=0;_<2*(A-L)-1;_++){let M=Math.floor(_/2);_%2===0?(d(S[L][M+1]),d(S[L+1][M]),d(S[L][M])):(d(S[L][M+1]),d(S[L+1][M+1]),d(S[L+1][M]))}}function l(x){let b=new O;for(let v=0;v<s.length;v+=3)b.x=s[v+0],b.y=s[v+1],b.z=s[v+2],b.normalize().multiplyScalar(x),s[v+0]=b.x,s[v+1]=b.y,s[v+2]=b.z}function h(){let x=new O;for(let b=0;b<s.length;b+=3){x.x=s[b+0],x.y=s[b+1],x.z=s[b+2];let v=m(x)/2/Math.PI+.5,T=u(x)/Math.PI+.5;o.push(v,1-T)}y(),f()}function f(){for(let x=0;x<o.length;x+=6){let b=o[x+0],v=o[x+2],T=o[x+4],A=Math.max(b,v,T),S=Math.min(b,v,T);A>.9&&S<.1&&(b<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),T<.2&&(o[x+4]+=1))}}function d(x){s.push(x.x,x.y,x.z)}function p(x,b){let v=x*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function y(){let x=new O,b=new O,v=new O,T=new O,A=new Xe,S=new Xe,L=new Xe;for(let _=0,M=0;_<s.length;_+=9,M+=6){x.set(s[_+0],s[_+1],s[_+2]),b.set(s[_+3],s[_+4],s[_+5]),v.set(s[_+6],s[_+7],s[_+8]),A.set(o[M+0],o[M+1]),S.set(o[M+2],o[M+3]),L.set(o[M+4],o[M+5]),T.copy(x).add(b).add(v).divideScalar(3);let w=m(T);g(A,M+0,x,w),g(S,M+2,b,w),g(L,M+4,v,w)}}function g(x,b,v,T){T<0&&x.x===1&&(o[b]=x.x-1),v.x===0&&v.z===0&&(o[b]=T/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function u(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},el=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let h=i[r],d=i[r+1]-h,p=(o-h)/d;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Xe:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new O,r=[],s=[],o=[],a=new O,c=new xt;for(let p=0;p<=e;p++){let y=p/e;r[p]=this.getTangentAt(y,new O)}s[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let y=Math.acos(ot(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(a,y))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(ot(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let y=1;y<=e;y++)s[y].applyMatrix4(c.makeRotationAxis(r[y],p*y)),o[y].crossVectors(r[y],s[y])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};yc=new O,Ff=new pd,Uf=new pd,Bf=new pd,It=class extends el{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new O){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(yc.subVectors(r[0],r[1]).add(r[0]),l=yc);let f=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(yc.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=yc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,y=Math.pow(l.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);g<1e-4&&(g=1),y<1e-4&&(y=g),m<1e-4&&(m=g),Ff.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,y,g,m),Uf.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,y,g,m),Bf.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,y,g,m)}else this.curveType==="catmullrom"&&(Ff.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),Uf.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),Bf.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return i.set(Ff.calc(c),Uf.calc(c),Bf.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new O().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};ko=class extends el{constructor(e=new O,t=new O,i=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new O){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Of(e,r.x,s.x,o.x,a.x),Of(e,r.y,s.y,o.y,a.y),Of(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tl=class n extends Dc{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Mi=class n extends ht{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,f=e/a,d=t/c,p=[],y=[],g=[],m=[];for(let u=0;u<h;u++){let x=u*d-o;for(let b=0;b<l;b++){let v=b*f-s;y.push(v,-x,0),g.push(0,0,1),m.push(b/a),m.push(1-u/c)}}for(let u=0;u<c;u++)for(let x=0;x<a;x++){let b=x+l*u,v=x+l*(u+1),T=x+1+l*(u+1),A=x+1+l*u;p.push(b,v,A),p.push(v,T,A)}this.setIndex(p),this.setAttribute("position",new Ue(y,3)),this.setAttribute("normal",new Ue(g,3)),this.setAttribute("uv",new Ue(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},nl=class n extends ht{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new O,d=new O,p=[],y=[],g=[],m=[];for(let u=0;u<=i;u++){let x=[],b=u/i,v=0;u===0&&o===0?v=.5/t:u===i&&c===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){let A=T/t;f.x=-e*Math.cos(r+A*s)*Math.sin(o+b*a),f.y=e*Math.cos(o+b*a),f.z=e*Math.sin(r+A*s)*Math.sin(o+b*a),y.push(f.x,f.y,f.z),d.copy(f).normalize(),g.push(d.x,d.y,d.z),m.push(A+v,1-b),x.push(l++)}h.push(x)}for(let u=0;u<i;u++)for(let x=0;x<t;x++){let b=h[u][x+1],v=h[u][x],T=h[u+1][x],A=h[u+1][x+1];(u!==0||o>0)&&p.push(b,v,A),(u!==i-1||c<Math.PI)&&p.push(v,T,A)}this.setIndex(p),this.setAttribute("position",new Ue(y,3)),this.setAttribute("normal",new Ue(g,3)),this.setAttribute("uv",new Ue(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Qt=class extends dr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ld,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Nc=class extends dr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=O0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fc=class extends dr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};vs=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Uc=class extends vs{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hf,endingEnd:Hf}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gf:s=e,a=2*t-i;break;case Wf:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Gf:o=e,c=2*i-t;break;case Wf:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,y=(i-t)/(r-t),g=y*y,m=g*y,u=-d*m+2*d*g-d*y,x=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*y+1,b=(-1-p)*m+(1.5+p)*g+.5*y,v=p*m-p*g;for(let T=0;T!==a;++T)s[T]=u*o[h+T]+x*o[l+T]+b*o[c+T]+v*o[f+T];return s}},Bc=class extends vs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(r-t),f=1-h;for(let d=0;d!==a;++d)s[d]=o[l+d]*f+o[c+d]*h;return s}},Oc=class extends vs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Gn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xc(t,this.TimeBufferType),this.values=xc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:xc(e.times,Array),values:xc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ba:t=this.InterpolantFactoryMethodDiscrete;break;case Sc:t=this.InterpolantFactoryMethodLinear;break;case vc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ba;case this.InterpolantFactoryMethodLinear:return Sc;case this.InterpolantFactoryMethodSmooth:return vc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&Ky(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===vc,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(r)c=!0;else{let f=a*i,d=f-i,p=f+i;for(let y=0;y!==i;++y){let g=t[f+y];if(g!==t[d+y]||g!==t[p+y]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*i,d=o*i;for(let p=0;p!==i;++p)t[d+p]=t[f+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=Sc;Ur=class extends Gn{constructor(e,t,i){super(e,t,i)}};Ur.prototype.ValueTypeName="bool";Ur.prototype.ValueBufferType=Array;Ur.prototype.DefaultInterpolation=Ba;Ur.prototype.InterpolantFactoryMethodLinear=void 0;Ur.prototype.InterpolantFactoryMethodSmooth=void 0;zc=class extends Gn{constructor(e,t,i,r){super(e,t,i,r)}};zc.prototype.ValueTypeName="color";Vc=class extends Gn{constructor(e,t,i,r){super(e,t,i,r)}};Vc.prototype.ValueTypeName="number";Hc=class extends vs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let h=l+a;l!==h;l+=4)fr.slerpFlat(s,0,o,l-a,o,l,c);return s}},il=class extends Gn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Hc(this.times,this.values,this.getValueSize(),e)}};il.prototype.ValueTypeName="quaternion";il.prototype.InterpolantFactoryMethodSmooth=void 0;Br=class extends Gn{constructor(e,t,i){super(e,t,i)}};Br.prototype.ValueTypeName="string";Br.prototype.ValueBufferType=Array;Br.prototype.DefaultInterpolation=Ba;Br.prototype.InterpolantFactoryMethodLinear=void 0;Br.prototype.InterpolantFactoryMethodSmooth=void 0;Gc=class extends Gn{constructor(e,t,i,r){super(e,t,i,r)}};Gc.prototype.ValueTypeName="vector";Wc=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let p=l[f],y=l[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return y}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},e1=new Wc,Zc=class{constructor(e){this.manager=e!==void 0?e:e1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Zc.DEFAULT_MATERIAL_NAME="__DEFAULT";Io=class extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},bs=class extends Io{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},zf=new xt,o0=new O,a0=new O,Qc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.mapType=Ti,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Po,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;o0.setFromMatrixPosition(e.matrixWorld),t.position.copy(o0),a0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(a0),t.updateMatrixWorld(),zf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(zf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},l0=new xt,Na=new O,Vf=new O,Qf=class extends Qc{constructor(){super(new vn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Xe(4,2),this._viewportCount=6,this._viewports=[new gt(2,1,1,1),new gt(0,1,1,1),new gt(3,1,1,1),new gt(1,1,1,1),new gt(3,0,1,1),new gt(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Na.setFromMatrixPosition(e.matrixWorld),i.position.copy(Na),Vf.copy(i.position),Vf.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Vf),i.updateMatrixWorld(),r.makeTranslation(-Na.x,-Na.y,-Na.z),l0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(l0,i.coordinateSystem,i.reversedDepth)}},Do=class extends Io{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Qf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},wi=class extends Qa{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xf=class extends Qc{constructor(){super(new wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mr=class extends Io{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new Xf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Xc=class extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},md="\\[\\]\\.:\\/",e3=new RegExp("["+md+"]","g"),gd="[^"+md+"]",t3="[^"+md.replace("\\.","")+"]",n3=/((?:WC+[\/:])*)/.source.replace("WC",gd),i3=/(WCOD+)?/.source.replace("WCOD",t3),r3=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gd),s3=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gd),o3=new RegExp("^"+n3+i3+r3+s3+"$"),a3=["material","materials","bones","map"],qf=class{constructor(e,t,i){let r=i||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ct=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(e3,"")}static parseTrackName(e){let t=o3.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);a3.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=qf;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];m4=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function S1(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function h3(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,f=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((p,y)=>p.start-y.start);let d=0;for(let p=1;p<f.length;p++){let y=f[d],g=f[p];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++d,f[d]=g)}f.length=d+1;for(let p=0,y=f.length;p<y;p++){let g=f[p];n.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}function Zv(n,e,t,i,r,s,o){let a=new re(0),c=s===!0?0:1,l,h,f=null,d=0,p=null;function y(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?t:e).get(v)),v}function g(b){let v=!1,T=y(b);T===null?u(a,c):T&&T.isColor&&(u(T,1),v=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,v){let T=y(v);T&&(T.isCubeTexture||T.mapping===sl)?(h===void 0&&(h=new ze(new Eo(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:ws(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,S,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Ss.copy(v.backgroundRotation),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Wv.makeRotationFromEuler(Ss)),h.material.toneMapped=ft.getTransfer(T.colorSpace)!==bt,(f!==T||d!==T.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,f=T,d=T.version,p=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new ze(new Mi(2,2),new sn({name:"BackgroundMaterial",uniforms:ws(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:hr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ft.getTransfer(T.colorSpace)!==bt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||d!==T.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,f=T,d=T.version,p=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function u(b,v){b.getRGB(zh,dd(n)),i.buffers.color.setClear(zh.r,zh.g,zh.b,v,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),c=v,u(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,u(a,c)},render:g,addToRenderList:m,dispose:x}}function Qv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(M,w,E,C,P){let k=!1,D=f(C,E,w);s!==D&&(s=D,l(s.object)),k=p(M,C,E,P),k&&y(M,C,E,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,v(M,w,E,C),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function f(M,w,E){let C=E.wireframe===!0,P=i[M.id];P===void 0&&(P={},i[M.id]=P);let k=P[w.id];k===void 0&&(k={},P[w.id]=k);let D=k[C];return D===void 0&&(D=d(c()),k[C]=D),D}function d(M){let w=[],E=[],C=[];for(let P=0;P<t;P++)w[P]=0,E[P]=0,C[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:E,attributeDivisors:C,object:M,attributes:{},index:null}}function p(M,w,E,C){let P=s.attributes,k=w.attributes,D=0,B=E.getAttributes();for(let N in B)if(B[N].location>=0){let Z=P[N],U=k[N];if(U===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(U=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(U=M.instanceColor)),Z===void 0||Z.attribute!==U||U&&Z.data!==U.data)return!0;D++}return s.attributesNum!==D||s.index!==C}function y(M,w,E,C){let P={},k=w.attributes,D=0,B=E.getAttributes();for(let N in B)if(B[N].location>=0){let Z=k[N];Z===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(Z=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(Z=M.instanceColor));let U={};U.attribute=Z,Z&&Z.data&&(U.data=Z.data),P[N]=U,D++}s.attributes=P,s.attributesNum=D,s.index=C}function g(){let M=s.newAttributes;for(let w=0,E=M.length;w<E;w++)M[w]=0}function m(M){u(M,0)}function u(M,w){let E=s.newAttributes,C=s.enabledAttributes,P=s.attributeDivisors;E[M]=1,C[M]===0&&(n.enableVertexAttribArray(M),C[M]=1),P[M]!==w&&(n.vertexAttribDivisor(M,w),P[M]=w)}function x(){let M=s.newAttributes,w=s.enabledAttributes;for(let E=0,C=w.length;E<C;E++)w[E]!==M[E]&&(n.disableVertexAttribArray(E),w[E]=0)}function b(M,w,E,C,P,k,D){D===!0?n.vertexAttribIPointer(M,w,E,P,k):n.vertexAttribPointer(M,w,E,C,P,k)}function v(M,w,E,C){g();let P=C.attributes,k=E.getAttributes(),D=w.defaultAttributeValues;for(let B in k){let N=k[B];if(N.location>=0){let W=P[B];if(W===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(W=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(W=M.instanceColor)),W!==void 0){let Z=W.normalized,U=W.itemSize,G=e.get(W);if(G===void 0)continue;let te=G.buffer,X=G.type,j=G.bytesPerElement,H=X===n.INT||X===n.UNSIGNED_INT||W.gpuType===sh;if(W.isInterleavedBufferAttribute){let J=W.data,oe=J.stride,fe=W.offset;if(J.isInstancedInterleavedBuffer){for(let me=0;me<N.locationSize;me++)u(N.location+me,J.meshPerAttribute);M.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let me=0;me<N.locationSize;me++)m(N.location+me);n.bindBuffer(n.ARRAY_BUFFER,te);for(let me=0;me<N.locationSize;me++)b(N.location+me,U/N.locationSize,X,Z,oe*j,(fe+U/N.locationSize*me)*j,H)}else{if(W.isInstancedBufferAttribute){for(let J=0;J<N.locationSize;J++)u(N.location+J,W.meshPerAttribute);M.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let J=0;J<N.locationSize;J++)m(N.location+J);n.bindBuffer(n.ARRAY_BUFFER,te);for(let J=0;J<N.locationSize;J++)b(N.location+J,U/N.locationSize,X,Z,U*j,U/N.locationSize*J*j,H)}}else if(D!==void 0){let Z=D[B];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(N.location,Z);break;case 3:n.vertexAttrib3fv(N.location,Z);break;case 4:n.vertexAttrib4fv(N.location,Z);break;default:n.vertexAttrib1fv(N.location,Z)}}}}x()}function T(){L();for(let M in i){let w=i[M];for(let E in w){let C=w[E];for(let P in C)h(C[P].object),delete C[P];delete w[E]}delete i[M]}}function A(M){if(i[M.id]===void 0)return;let w=i[M.id];for(let E in w){let C=w[E];for(let P in C)h(C[P].object),delete C[P];delete w[E]}delete i[M.id]}function S(M){for(let w in i){let E=i[w];if(E[M.id]===void 0)continue;let C=E[M.id];for(let P in C)h(C[P].object),delete C[P];delete E[M.id]}}function L(){_(),o=!0,s!==r&&(s=r,l(s.object))}function _(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:L,resetDefaultState:_,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:S,initAttributes:g,enableAttribute:m,disableUnusedAttributes:x}}function Xv(n,e,t){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),t.update(h,i,f))}function a(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let p=0;for(let y=0;y<f;y++)p+=h[y];t.update(p,i,1)}function c(l,h,f,d){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let y=0;y<l.length;y++)o(l[y],h[y],d[y]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,f);let y=0;for(let g=0;g<f;g++)y+=h[g]*d[g];t.update(y,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function qv(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(S){return!(S!==ni&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let L=S===Fo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Ti&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Ai&&!L)}function c(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=y>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:y,maxTextureSize:g,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:T,maxSamples:A}}function Yv(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Bi,a=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||i!==0||r;return r=d,i=f.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,p){let y=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,u=n.get(f);if(!r||y===null||y.length===0||s&&!m)s?h(null):l();else{let x=s?0:i,b=x*4,v=u.clippingState||null;c.value=v,v=h(y,d,b,p);for(let T=0;T!==b;++T)v[T]=t[T];u.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,d,p,y){let g=f!==null?f.length:0,m=null;if(g!==0){if(m=c.value,y!==!0||m===null){let u=p+g*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<u)&&(m=new Float32Array(u));for(let b=0,v=p;b!==g;++b,v+=4)o.copy(f[b]).applyMatrix4(x,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function $v(n){let e=new WeakMap;function t(o,a){return a===nh?o.mapping=_s:a===ih&&(o.mapping=Ms),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===nh||a===ih)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Pc(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}function Jv(n){let e=[],t=[],i=[],r=n,s=n-Vo+1+t1.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-Vo?c=t1[o-n+Vo-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,y=6,g=3,m=2,u=1,x=new Float32Array(g*y*p),b=new Float32Array(m*y*p),v=new Float32Array(u*y*p);for(let A=0;A<p;A++){let S=A%3*2/3-1,L=A>2?0:-1,_=[S,L,0,S+2/3,L,0,S+2/3,L+1,0,S,L,0,S+2/3,L+1,0,S,L+1,0];x.set(_,g*y*A),b.set(d,m*y*A);let M=[A,A,A,A,A,A];v.set(M,u*y*A)}let T=new ht;T.setAttribute("position",new Vt(x,g)),T.setAttribute("uv",new Vt(b,m)),T.setAttribute("faceIndex",new Vt(v,u)),e.push(T),r>Vo&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function r1(n,e,t){let i=new ti(n,e,t);return i.texture.mapping=sl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Vh(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Kv(n,e,t){let i=new Float32Array(Es),r=new O(0,1,0);return new sn({name:"SphericalGaussianBlur",defines:{n:Es,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Id(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function s1(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Id(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function o1(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Id(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Id(){return`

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
	`}function eb(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===nh||c===ih,h=c===_s||c===Ms;if(l||h){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Gh(n)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&r(p)?(t===null&&(t=new Gh(n)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function tb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&To("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function nb(n,e,t,i){let r={},s=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let y in d.attributes)e.remove(d.attributes[y]);d.removeEventListener("dispose",o),delete r[d.id];let p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function c(f){let d=f.attributes;for(let p in d)e.update(d[p],n.ARRAY_BUFFER)}function l(f){let d=[],p=f.index,y=f.attributes.position,g=0;if(p!==null){let x=p.array;g=p.version;for(let b=0,v=x.length;b<v;b+=3){let T=x[b+0],A=x[b+1],S=x[b+2];d.push(T,A,A,S,S,T)}}else if(y!==void 0){let x=y.array;g=y.version;for(let b=0,v=x.length/3-1;b<v;b+=3){let T=b+0,A=b+1,S=b+2;d.push(T,A,A,S,S,T)}}else return;let m=new(fd(d)?Za:Wa)(d,1);m.version=g;let u=s.get(f);u&&e.remove(u),s.set(f,m)}function h(f){let d=s.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function ib(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,p){n.drawElements(i,p,s,d*o),t.update(p,i,1)}function l(d,p,y){y!==0&&(n.drawElementsInstanced(i,p,s,d*o,y),t.update(p,i,y))}function h(d,p,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,y);let m=0;for(let u=0;u<y;u++)m+=p[u];t.update(m,i,1)}function f(d,p,y,g){if(y===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<d.length;u++)l(d[u]/o,p[u],g[u]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,g,0,y);let u=0;for(let x=0;x<y;x++)u+=p[x]*g[x];t.update(u,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function rb(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function sb(n,e,t){let i=new WeakMap,r=new gt;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==f){let _=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],b=0;p===!0&&(b=1),y===!0&&(b=2),g===!0&&(b=3);let v=a.attributes.position.count*b,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let A=new Float32Array(v*T*4*f),S=new Ha(A,v,T,f);S.type=Ai,S.needsUpdate=!0;let L=b*4;for(let M=0;M<f;M++){let w=m[M],E=u[M],C=x[M],P=v*T*4*M;for(let k=0;k<w.count;k++){let D=k*L;p===!0&&(r.fromBufferAttribute(w,k),A[P+D+0]=r.x,A[P+D+1]=r.y,A[P+D+2]=r.z,A[P+D+3]=0),y===!0&&(r.fromBufferAttribute(E,k),A[P+D+4]=r.x,A[P+D+5]=r.y,A[P+D+6]=r.z,A[P+D+7]=0),g===!0&&(r.fromBufferAttribute(C,k),A[P+D+8]=r.x,A[P+D+9]=r.y,A[P+D+10]=r.z,A[P+D+11]=C.itemSize===4?r.w:1)}}d={count:f,texture:S,size:new Xe(v,T)},i.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];let y=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",y),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function ob(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==l&&(e.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return f}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}function Go(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=l1[r];if(s===void 0&&(s=new Float32Array(r),l1[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function $t(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Wh(n,e){let t=c1[e];t===void 0&&(t=new Int32Array(e),c1[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ab(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function lb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2fv(this.addr,e),jt(t,e)}}function cb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;n.uniform3fv(this.addr,e),jt(t,e)}}function hb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4fv(this.addr,e),jt(t,e)}}function ub(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if($t(t,i))return;f1.set(i),n.uniformMatrix2fv(this.addr,!1,f1),jt(t,i)}}function fb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if($t(t,i))return;u1.set(i),n.uniformMatrix3fv(this.addr,!1,u1),jt(t,i)}}function db(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if($t(t,i))return;h1.set(i),n.uniformMatrix4fv(this.addr,!1,h1),jt(t,i)}}function pb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function mb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2iv(this.addr,e),jt(t,e)}}function gb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3iv(this.addr,e),jt(t,e)}}function yb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4iv(this.addr,e),jt(t,e)}}function xb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function vb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2uiv(this.addr,e),jt(t,e)}}function bb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3uiv(this.addr,e),jt(t,e)}}function _b(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4uiv(this.addr,e),jt(t,e)}}function Mb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(a1.compareFunction=cd,s=a1):s=T1,t.setTexture2D(e||s,r)}function wb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||E1,r)}function Sb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||C1,r)}function Tb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||A1,r)}function Ab(n){switch(n){case 5126:return ab;case 35664:return lb;case 35665:return cb;case 35666:return hb;case 35674:return ub;case 35675:return fb;case 35676:return db;case 5124:case 35670:return pb;case 35667:case 35671:return mb;case 35668:case 35672:return gb;case 35669:case 35673:return yb;case 5125:return xb;case 36294:return vb;case 36295:return bb;case 36296:return _b;case 35678:case 36198:case 36298:case 36306:case 35682:return Mb;case 35679:case 36299:case 36307:return wb;case 35680:case 36300:case 36308:case 36293:return Sb;case 36289:case 36303:case 36311:case 36292:return Tb}}function Eb(n,e){n.uniform1fv(this.addr,e)}function Cb(n,e){let t=Go(e,this.size,2);n.uniform2fv(this.addr,t)}function Lb(n,e){let t=Go(e,this.size,3);n.uniform3fv(this.addr,t)}function Rb(n,e){let t=Go(e,this.size,4);n.uniform4fv(this.addr,t)}function Pb(n,e){let t=Go(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function kb(n,e){let t=Go(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ib(n,e){let t=Go(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Db(n,e){n.uniform1iv(this.addr,e)}function Nb(n,e){n.uniform2iv(this.addr,e)}function Fb(n,e){n.uniform3iv(this.addr,e)}function Ub(n,e){n.uniform4iv(this.addr,e)}function Bb(n,e){n.uniform1uiv(this.addr,e)}function Ob(n,e){n.uniform2uiv(this.addr,e)}function zb(n,e){n.uniform3uiv(this.addr,e)}function Vb(n,e){n.uniform4uiv(this.addr,e)}function Hb(n,e,t){let i=this.cache,r=e.length,s=Wh(t,r);$t(i,s)||(n.uniform1iv(this.addr,s),jt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||T1,s[o])}function Gb(n,e,t){let i=this.cache,r=e.length,s=Wh(t,r);$t(i,s)||(n.uniform1iv(this.addr,s),jt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||E1,s[o])}function Wb(n,e,t){let i=this.cache,r=e.length,s=Wh(t,r);$t(i,s)||(n.uniform1iv(this.addr,s),jt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||C1,s[o])}function Zb(n,e,t){let i=this.cache,r=e.length,s=Wh(t,r);$t(i,s)||(n.uniform1iv(this.addr,s),jt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||A1,s[o])}function Qb(n){switch(n){case 5126:return Eb;case 35664:return Cb;case 35665:return Lb;case 35666:return Rb;case 35674:return Pb;case 35675:return kb;case 35676:return Ib;case 5124:case 35670:return Db;case 35667:case 35671:return Nb;case 35668:case 35672:return Fb;case 35669:case 35673:return Ub;case 5125:return Bb;case 36294:return Ob;case 36295:return zb;case 36296:return Vb;case 35678:case 36198:case 36298:case 36306:case 35682:return Hb;case 35679:case 36299:case 36307:return Gb;case 35680:case 36300:case 36308:case 36293:return Wb;case 36289:case 36303:case 36311:case 36292:return Zb}}function d1(n,e){n.seq.push(e),n.map[e.id]=e}function Xb(n,e,t){let i=n.name,r=i.length;for(Sd.lastIndex=0;;){let s=Sd.exec(i),o=Sd.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){d1(t,l===void 0?new Td(a,n,e):new Ad(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Ed(a),d1(t,f)),t=f}}}function p1(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function $b(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function jb(n){ft._getMatrix(m1,ft.workingColorSpace,n);let e=`mat3( ${m1.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(n)){case Oa:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function g1(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+$b(n.getShaderSource(e),a)}else return s}function Jb(n,e){let t=jb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Kb(n,e){let t;switch(e){case P0:t="Linear";break;case k0:t="Reinhard";break;case I0:t="Cineon";break;case D0:t="ACESFilmic";break;case F0:t="AgX";break;case U0:t="Neutral";break;case N0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function e_(){ft.getLuminanceCoefficients(Hh);let n=Hh.x.toFixed(4),e=Hh.y.toFixed(4),t=Hh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ul).join(`
`)}function n_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function i_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ul(n){return n!==""}function y1(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function x1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Cd(n){return n.replace(r_,o_)}function o_(n,e){let t=rt[e];if(t===void 0){let i=s_.get(e);if(i!==void 0)t=rt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Cd(t)}function v1(n){return n.replace(a_,l_)}function l_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function b1(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function c_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===$f?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===qc?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===zi&&(e="SHADOWMAP_TYPE_VSM"),e}function h_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case _s:case Ms:e="ENVMAP_TYPE_CUBE";break;case sl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function u_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ms&&(e="ENVMAP_MODE_REFRACTION"),e}function f_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Kf:e="ENVMAP_BLENDING_MULTIPLY";break;case L0:e="ENVMAP_BLENDING_MIX";break;case R0:e="ENVMAP_BLENDING_ADD";break}return e}function d_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function p_(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=c_(t),l=h_(t),h=u_(t),f=f_(t),d=d_(t),p=t_(t),y=n_(s),g=r.createProgram(),m,u,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(ul).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(ul).join(`
`),u.length>0&&(u+=`
`)):(m=[b1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ul).join(`
`),u=[b1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gr?"#define TONE_MAPPING":"",t.toneMapping!==gr?rt.tonemapping_pars_fragment:"",t.toneMapping!==gr?Kb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,Jb("linearToOutputTexel",t.outputColorSpace),e_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ul).join(`
`)),o=Cd(o),o=y1(o,t),o=x1(o,t),a=Cd(a),a=y1(a,t),a=x1(a,t),o=v1(o),a=v1(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",t.glslVersion===hd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let b=x+m+o,v=x+u+a,T=p1(r,r.VERTEX_SHADER,b),A=p1(r,r.FRAGMENT_SHADER,v);r.attachShader(g,T),r.attachShader(g,A),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function S(w){if(n.debug.checkShaderErrors){let E=r.getProgramInfoLog(g)||"",C=r.getShaderInfoLog(T)||"",P=r.getShaderInfoLog(A)||"",k=E.trim(),D=C.trim(),B=P.trim(),N=!0,W=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,T,A);else{let Z=g1(r,T,"vertex"),U=g1(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+k+`
`+Z+`
`+U)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(D===""||B==="")&&(W=!1);W&&(w.diagnostics={runnable:N,programLog:k,vertexShader:{log:D,prefix:m},fragmentShader:{log:B,prefix:u}})}r.deleteShader(T),r.deleteShader(A),L=new Ho(r,g),_=i_(r,g)}let L;this.getUniforms=function(){return L===void 0&&S(this),L};let _;this.getAttributes=function(){return _===void 0&&S(this),_};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(g,qb)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Yb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=A,this}function g_(n,e,t,i,r,s,o){let a=new Ga,c=new Ld,l=new Set,h=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,M,w,E,C){let P=E.fog,k=C.geometry,D=_.isMeshStandardMaterial?E.environment:null,B=(_.isMeshStandardMaterial?t:e).get(_.envMap||D),N=B&&B.mapping===sl?B.image.height:null,W=y[_.type];_.precision!==null&&(p=r.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));let Z=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,U=Z!==void 0?Z.length:0,G=0;k.morphAttributes.position!==void 0&&(G=1),k.morphAttributes.normal!==void 0&&(G=2),k.morphAttributes.color!==void 0&&(G=3);let te,X,j,H;if(W){let yt=Hi[W];te=yt.vertexShader,X=yt.fragmentShader}else te=_.vertexShader,X=_.fragmentShader,c.update(_),j=c.getVertexShaderID(_),H=c.getFragmentShaderID(_);let J=n.getRenderTarget(),oe=n.state.buffers.depth.getReversed(),fe=C.isInstancedMesh===!0,me=C.isBatchedMesh===!0,Pe=!!_.map,Ye=!!_.matcap,z=!!B,tt=!!_.aoMap,ke=!!_.lightMap,Ne=!!_.bumpMap,we=!!_.normalMap,He=!!_.displacementMap,_e=!!_.emissiveMap,qe=!!_.metalnessMap,Wt=!!_.roughnessMap,Dt=_.anisotropy>0,F=_.clearcoat>0,R=_.dispersion>0,$=_.iridescence>0,ie=_.sheen>0,ae=_.transmission>0,ne=Dt&&!!_.anisotropyMap,Re=F&&!!_.clearcoatMap,de=F&&!!_.clearcoatNormalMap,Ee=F&&!!_.clearcoatRoughnessMap,Ce=$&&!!_.iridescenceMap,he=$&&!!_.iridescenceThicknessMap,ve=ie&&!!_.sheenColorMap,Ge=ie&&!!_.sheenRoughnessMap,Le=!!_.specularMap,ye=!!_.specularColorMap,nt=!!_.specularIntensityMap,V=ae&&!!_.transmissionMap,ue=ae&&!!_.thicknessMap,pe=!!_.gradientMap,Se=!!_.alphaMap,le=_.alphaTest>0,se=!!_.alphaHash,Ae=!!_.extensions,$e=gr;_.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&($e=n.toneMapping);let St={shaderID:W,shaderType:_.type,shaderName:_.name,vertexShader:te,fragmentShader:X,defines:_.defines,customVertexShaderID:j,customFragmentShaderID:H,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:me,batchingColor:me&&C._colorsTexture!==null,instancing:fe,instancingColor:fe&&C.instanceColor!==null,instancingMorph:fe&&C.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:xs,alphaToCoverage:!!_.alphaToCoverage,map:Pe,matcap:Ye,envMap:z,envMapMode:z&&B.mapping,envMapCubeUVHeight:N,aoMap:tt,lightMap:ke,bumpMap:Ne,normalMap:we,displacementMap:d&&He,emissiveMap:_e,normalMapObjectSpace:we&&_.normalMapType===V0,normalMapTangentSpace:we&&_.normalMapType===ld,metalnessMap:qe,roughnessMap:Wt,anisotropy:Dt,anisotropyMap:ne,clearcoat:F,clearcoatMap:Re,clearcoatNormalMap:de,clearcoatRoughnessMap:Ee,dispersion:R,iridescence:$,iridescenceMap:Ce,iridescenceThicknessMap:he,sheen:ie,sheenColorMap:ve,sheenRoughnessMap:Ge,specularMap:Le,specularColorMap:ye,specularIntensityMap:nt,transmission:ae,transmissionMap:V,thicknessMap:ue,gradientMap:pe,opaque:_.transparent===!1&&_.blending===gs&&_.alphaToCoverage===!1,alphaMap:Se,alphaTest:le,alphaHash:se,combine:_.combine,mapUv:Pe&&g(_.map.channel),aoMapUv:tt&&g(_.aoMap.channel),lightMapUv:ke&&g(_.lightMap.channel),bumpMapUv:Ne&&g(_.bumpMap.channel),normalMapUv:we&&g(_.normalMap.channel),displacementMapUv:He&&g(_.displacementMap.channel),emissiveMapUv:_e&&g(_.emissiveMap.channel),metalnessMapUv:qe&&g(_.metalnessMap.channel),roughnessMapUv:Wt&&g(_.roughnessMap.channel),anisotropyMapUv:ne&&g(_.anisotropyMap.channel),clearcoatMapUv:Re&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:de&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:he&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&g(_.sheenRoughnessMap.channel),specularMapUv:Le&&g(_.specularMap.channel),specularColorMapUv:ye&&g(_.specularColorMap.channel),specularIntensityMapUv:nt&&g(_.specularIntensityMap.channel),transmissionMapUv:V&&g(_.transmissionMap.channel),thicknessMapUv:ue&&g(_.thicknessMap.channel),alphaMapUv:Se&&g(_.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(we||Dt),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!k.attributes.uv&&(Pe||Se),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:oe,skinning:C.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:G,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:$e,decodeVideoTexture:Pe&&_.map.isVideoTexture===!0&&ft.getTransfer(_.map.colorSpace)===bt,decodeVideoTextureEmissive:_e&&_.emissiveMap.isVideoTexture===!0&&ft.getTransfer(_.emissiveMap.colorSpace)===bt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===mt,flipSided:_.side===_n,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ae&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&_.extensions.multiDraw===!0||me)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return St.vertexUv1s=l.has(1),St.vertexUv2s=l.has(2),St.vertexUv3s=l.has(3),l.clear(),St}function u(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let w in _.defines)M.push(w),M.push(_.defines[w]);return _.isRawShaderMaterial===!1&&(x(M,_),b(M,_),M.push(n.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function x(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function b(_,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),_.push(a.mask)}function v(_){let M=y[_.type],w;if(M){let E=Hi[M];w=J0.clone(E.uniforms)}else w=_.uniforms;return w}function T(_,M){let w;for(let E=0,C=h.length;E<C;E++){let P=h[E];if(P.cacheKey===M){w=P,++w.usedTimes;break}}return w===void 0&&(w=new p_(n,M,_,s),h.push(w)),w}function A(_){if(--_.usedTimes===0){let M=h.indexOf(_);h[M]=h[h.length-1],h.pop(),_.destroy()}}function S(_){c.remove(_)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:v,acquireProgram:T,releaseProgram:A,releaseShaderCache:S,programs:h,dispose:L}}function y_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function x_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function _1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function M1(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,d,p,y,g,m){let u=n[e];return u===void 0?(u={id:f.id,object:f,geometry:d,material:p,groupOrder:y,renderOrder:f.renderOrder,z:g,group:m},n[e]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=p,u.groupOrder=y,u.renderOrder=f.renderOrder,u.z=g,u.group=m),e++,u}function a(f,d,p,y,g,m){let u=o(f,d,p,y,g,m);p.transmission>0?i.push(u):p.transparent===!0?r.push(u):t.push(u)}function c(f,d,p,y,g,m){let u=o(f,d,p,y,g,m);p.transmission>0?i.unshift(u):p.transparent===!0?r.unshift(u):t.unshift(u)}function l(f,d){t.length>1&&t.sort(f||x_),i.length>1&&i.sort(d||_1),r.length>1&&r.sort(d||_1)}function h(){for(let f=e,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function v_(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new M1,n.set(i,[o])):r>=s.length?(o=new M1,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function b_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new re};break;case"SpotLight":t={position:new O,direction:new O,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new re,groundColor:new re};break;case"RectAreaLight":t={color:new re,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function __(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function w_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function S_(n){let e=new b_,t=__(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new O);let r=new O,s=new xt,o=new xt;function a(l){let h=0,f=0,d=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let p=0,y=0,g=0,m=0,u=0,x=0,b=0,v=0,T=0,A=0,S=0;l.sort(w_);for(let _=0,M=l.length;_<M;_++){let w=l[_],E=w.color,C=w.intensity,P=w.distance,k=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=E.r*C,f+=E.g*C,d+=E.b*C;else if(w.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(w.sh.coefficients[D],C);S++}else if(w.isDirectionalLight){let D=e.get(w);if(D.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let B=w.shadow,N=t.get(w);N.shadowIntensity=B.intensity,N.shadowBias=B.bias,N.shadowNormalBias=B.normalBias,N.shadowRadius=B.radius,N.shadowMapSize=B.mapSize,i.directionalShadow[p]=N,i.directionalShadowMap[p]=k,i.directionalShadowMatrix[p]=w.shadow.matrix,x++}i.directional[p]=D,p++}else if(w.isSpotLight){let D=e.get(w);D.position.setFromMatrixPosition(w.matrixWorld),D.color.copy(E).multiplyScalar(C),D.distance=P,D.coneCos=Math.cos(w.angle),D.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),D.decay=w.decay,i.spot[g]=D;let B=w.shadow;if(w.map&&(i.spotLightMap[T]=w.map,T++,B.updateMatrices(w),w.castShadow&&A++),i.spotLightMatrix[g]=B.matrix,w.castShadow){let N=t.get(w);N.shadowIntensity=B.intensity,N.shadowBias=B.bias,N.shadowNormalBias=B.normalBias,N.shadowRadius=B.radius,N.shadowMapSize=B.mapSize,i.spotShadow[g]=N,i.spotShadowMap[g]=k,v++}g++}else if(w.isRectAreaLight){let D=e.get(w);D.color.copy(E).multiplyScalar(C),D.halfWidth.set(w.width*.5,0,0),D.halfHeight.set(0,w.height*.5,0),i.rectArea[m]=D,m++}else if(w.isPointLight){let D=e.get(w);if(D.color.copy(w.color).multiplyScalar(w.intensity),D.distance=w.distance,D.decay=w.decay,w.castShadow){let B=w.shadow,N=t.get(w);N.shadowIntensity=B.intensity,N.shadowBias=B.bias,N.shadowNormalBias=B.normalBias,N.shadowRadius=B.radius,N.shadowMapSize=B.mapSize,N.shadowCameraNear=B.camera.near,N.shadowCameraFar=B.camera.far,i.pointShadow[y]=N,i.pointShadowMap[y]=k,i.pointShadowMatrix[y]=w.shadow.matrix,b++}i.point[y]=D,y++}else if(w.isHemisphereLight){let D=e.get(w);D.skyColor.copy(w.color).multiplyScalar(C),D.groundColor.copy(w.groundColor).multiplyScalar(C),i.hemi[u]=D,u++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let L=i.hash;(L.directionalLength!==p||L.pointLength!==y||L.spotLength!==g||L.rectAreaLength!==m||L.hemiLength!==u||L.numDirectionalShadows!==x||L.numPointShadows!==b||L.numSpotShadows!==v||L.numSpotMaps!==T||L.numLightProbes!==S)&&(i.directional.length=p,i.spot.length=g,i.rectArea.length=m,i.point.length=y,i.hemi.length=u,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=v+T-A,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=S,L.directionalLength=p,L.pointLength=y,L.spotLength=g,L.rectAreaLength=m,L.hemiLength=u,L.numDirectionalShadows=x,L.numPointShadows=b,L.numSpotShadows=v,L.numSpotMaps=T,L.numLightProbes=S,i.version=M_++)}function c(l,h){let f=0,d=0,p=0,y=0,g=0,m=h.matrixWorldInverse;for(let u=0,x=l.length;u<x;u++){let b=l[u];if(b.isDirectionalLight){let v=i.directional[f];v.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),f++}else if(b.isSpotLight){let v=i.spot[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let v=i.rectArea[y];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(b.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),y++}else if(b.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let v=i.hemi[g];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:i}}function w1(n){let e=new S_(n),t=[],i=[];function r(h){l.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function T_(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new w1(n),e.set(r,[a])):s>=o.length?(a=new w1(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function C_(n,e,t){let i=new Po,r=new Xe,s=new Xe,o=new gt,a=new Nc({depthPacking:z0}),c=new Fc,l={},h=t.maxTextureSize,f={[hr]:_n,[_n]:hr,[mt]:mt},d=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:A_,fragmentShader:E_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let y=new ht;y.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ze(y,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$f;let u=this.type;this.render=function(A,S,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let _=n.getRenderTarget(),M=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),E=n.state;E.setBlending(Si),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let C=u!==zi&&this.type===zi,P=u===zi&&this.type!==zi;for(let k=0,D=A.length;k<D;k++){let B=A[k],N=B.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);let W=N.getFrameExtents();if(r.multiply(W),s.copy(N.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/W.x),r.x=s.x*W.x,N.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/W.y),r.y=s.y*W.y,N.mapSize.y=s.y)),N.map===null||C===!0||P===!0){let U=this.type!==zi?{minFilter:kn,magFilter:kn}:{};N.map!==null&&N.map.dispose(),N.map=new ti(r.x,r.y,U),N.map.texture.name=B.name+".shadowMap",N.camera.updateProjectionMatrix()}n.setRenderTarget(N.map),n.clear();let Z=N.getViewportCount();for(let U=0;U<Z;U++){let G=N.getViewport(U);o.set(s.x*G.x,s.y*G.y,s.x*G.z,s.y*G.w),E.viewport(o),N.updateMatrices(B,U),i=N.getFrustum(),v(S,L,N.camera,B,this.type)}N.isPointLightShadow!==!0&&this.type===zi&&x(N,L),N.needsUpdate=!1}u=this.type,m.needsUpdate=!1,n.setRenderTarget(_,M,w)};function x(A,S){let L=e.update(g);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ti(r.x,r.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(S,null,L,d,g,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(S,null,L,p,g,null)}function b(A,S,L,_){let M=null,w=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(w!==void 0)M=w;else if(M=L.isPointLight===!0?c:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let E=M.uuid,C=S.uuid,P=l[E];P===void 0&&(P={},l[E]=P);let k=P[C];k===void 0&&(k=M.clone(),P[C]=k,S.addEventListener("dispose",T)),M=k}if(M.visible=S.visible,M.wireframe=S.wireframe,_===zi?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:f[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let E=n.properties.get(M);E.light=L}return M}function v(A,S,L,_,M){if(A.visible===!1)return;if(A.layers.test(S.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===zi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);let C=e.update(A),P=A.material;if(Array.isArray(P)){let k=C.groups;for(let D=0,B=k.length;D<B;D++){let N=k[D],W=P[N.materialIndex];if(W&&W.visible){let Z=b(A,W,_,M);A.onBeforeShadow(n,A,S,L,C,Z,N),n.renderBufferDirect(L,null,C,Z,A,N),A.onAfterShadow(n,A,S,L,C,Z,N)}}}else if(P.visible){let k=b(A,P,_,M);A.onBeforeShadow(n,A,S,L,C,k,null),n.renderBufferDirect(L,null,C,k,A,null),A.onAfterShadow(n,A,S,L,C,k,null)}}let E=A.children;for(let C=0,P=E.length;C<P;C++)v(E[C],S,L,_,M)}function T(A){A.target.removeEventListener("dispose",T);for(let L in l){let _=l[L],M=A.target.uuid;M in _&&(_[M].dispose(),delete _[M])}}}function R_(n,e){function t(){let V=!1,ue=new gt,pe=null,Se=new gt(0,0,0,0);return{setMask:function(le){pe!==le&&!V&&(n.colorMask(le,le,le,le),pe=le)},setLocked:function(le){V=le},setClear:function(le,se,Ae,$e,St){St===!0&&(le*=$e,se*=$e,Ae*=$e),ue.set(le,se,Ae,$e),Se.equals(ue)===!1&&(n.clearColor(le,se,Ae,$e),Se.copy(ue))},reset:function(){V=!1,pe=null,Se.set(-1,0,0,0)}}}function i(){let V=!1,ue=!1,pe=null,Se=null,le=null;return{setReversed:function(se){if(ue!==se){let Ae=e.get("EXT_clip_control");se?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),ue=se;let $e=le;le=null,this.setClear($e)}},getReversed:function(){return ue},setTest:function(se){se?J(n.DEPTH_TEST):oe(n.DEPTH_TEST)},setMask:function(se){pe!==se&&!V&&(n.depthMask(se),pe=se)},setFunc:function(se){if(ue&&(se=L_[se]),Se!==se){switch(se){case Yc:n.depthFunc(n.NEVER);break;case $c:n.depthFunc(n.ALWAYS);break;case jc:n.depthFunc(n.LESS);break;case ys:n.depthFunc(n.LEQUAL);break;case Jc:n.depthFunc(n.EQUAL);break;case Kc:n.depthFunc(n.GEQUAL);break;case eh:n.depthFunc(n.GREATER);break;case th:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Se=se}},setLocked:function(se){V=se},setClear:function(se){le!==se&&(ue&&(se=1-se),n.clearDepth(se),le=se)},reset:function(){V=!1,pe=null,Se=null,le=null,ue=!1}}}function r(){let V=!1,ue=null,pe=null,Se=null,le=null,se=null,Ae=null,$e=null,St=null;return{setTest:function(yt){V||(yt?J(n.STENCIL_TEST):oe(n.STENCIL_TEST))},setMask:function(yt){ue!==yt&&!V&&(n.stencilMask(yt),ue=yt)},setFunc:function(yt,Ki,Fi){(pe!==yt||Se!==Ki||le!==Fi)&&(n.stencilFunc(yt,Ki,Fi),pe=yt,Se=Ki,le=Fi)},setOp:function(yt,Ki,Fi){(se!==yt||Ae!==Ki||$e!==Fi)&&(n.stencilOp(yt,Ki,Fi),se=yt,Ae=Ki,$e=Fi)},setLocked:function(yt){V=yt},setClear:function(yt){St!==yt&&(n.clearStencil(yt),St=yt)},reset:function(){V=!1,ue=null,pe=null,Se=null,le=null,se=null,Ae=null,$e=null,St=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap,h={},f={},d=new WeakMap,p=[],y=null,g=!1,m=null,u=null,x=null,b=null,v=null,T=null,A=null,S=new re(0,0,0),L=0,_=!1,M=null,w=null,E=null,C=null,P=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,B=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(N)[1]),D=B>=1):N.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),D=B>=2);let W=null,Z={},U=n.getParameter(n.SCISSOR_BOX),G=n.getParameter(n.VIEWPORT),te=new gt().fromArray(U),X=new gt().fromArray(G);function j(V,ue,pe,Se){let le=new Uint8Array(4),se=n.createTexture();n.bindTexture(V,se),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ae=0;Ae<pe;Ae++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(ue,0,n.RGBA,1,1,Se,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(ue+Ae,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return se}let H={};H[n.TEXTURE_2D]=j(n.TEXTURE_2D,n.TEXTURE_2D,1),H[n.TEXTURE_CUBE_MAP]=j(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[n.TEXTURE_2D_ARRAY]=j(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),H[n.TEXTURE_3D]=j(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(n.DEPTH_TEST),o.setFunc(ys),Ne(!1),we(Yf),J(n.CULL_FACE),tt(Si);function J(V){h[V]!==!0&&(n.enable(V),h[V]=!0)}function oe(V){h[V]!==!1&&(n.disable(V),h[V]=!1)}function fe(V,ue){return f[V]!==ue?(n.bindFramebuffer(V,ue),f[V]=ue,V===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ue),V===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ue),!0):!1}function me(V,ue){let pe=p,Se=!1;if(V){pe=d.get(ue),pe===void 0&&(pe=[],d.set(ue,pe));let le=V.textures;if(pe.length!==le.length||pe[0]!==n.COLOR_ATTACHMENT0){for(let se=0,Ae=le.length;se<Ae;se++)pe[se]=n.COLOR_ATTACHMENT0+se;pe.length=le.length,Se=!0}}else pe[0]!==n.BACK&&(pe[0]=n.BACK,Se=!0);Se&&n.drawBuffers(pe)}function Pe(V){return y!==V?(n.useProgram(V),y=V,!0):!1}let Ye={[Nr]:n.FUNC_ADD,[f0]:n.FUNC_SUBTRACT,[d0]:n.FUNC_REVERSE_SUBTRACT};Ye[p0]=n.MIN,Ye[m0]=n.MAX;let z={[g0]:n.ZERO,[y0]:n.ONE,[x0]:n.SRC_COLOR,[bc]:n.SRC_ALPHA,[S0]:n.SRC_ALPHA_SATURATE,[M0]:n.DST_COLOR,[b0]:n.DST_ALPHA,[v0]:n.ONE_MINUS_SRC_COLOR,[_c]:n.ONE_MINUS_SRC_ALPHA,[w0]:n.ONE_MINUS_DST_COLOR,[_0]:n.ONE_MINUS_DST_ALPHA,[T0]:n.CONSTANT_COLOR,[A0]:n.ONE_MINUS_CONSTANT_COLOR,[E0]:n.CONSTANT_ALPHA,[C0]:n.ONE_MINUS_CONSTANT_ALPHA};function tt(V,ue,pe,Se,le,se,Ae,$e,St,yt){if(V===Si){g===!0&&(oe(n.BLEND),g=!1);return}if(g===!1&&(J(n.BLEND),g=!0),V!==u0){if(V!==m||yt!==_){if((u!==Nr||v!==Nr)&&(n.blendEquation(n.FUNC_ADD),u=Nr,v=Nr),yt)switch(V){case gs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rl:n.blendFunc(n.ONE,n.ONE);break;case jf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case gs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case jf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}x=null,b=null,T=null,A=null,S.set(0,0,0),L=0,m=V,_=yt}return}le=le||ue,se=se||pe,Ae=Ae||Se,(ue!==u||le!==v)&&(n.blendEquationSeparate(Ye[ue],Ye[le]),u=ue,v=le),(pe!==x||Se!==b||se!==T||Ae!==A)&&(n.blendFuncSeparate(z[pe],z[Se],z[se],z[Ae]),x=pe,b=Se,T=se,A=Ae),($e.equals(S)===!1||St!==L)&&(n.blendColor($e.r,$e.g,$e.b,St),S.copy($e),L=St),m=V,_=!1}function ke(V,ue){V.side===mt?oe(n.CULL_FACE):J(n.CULL_FACE);let pe=V.side===_n;ue&&(pe=!pe),Ne(pe),V.blending===gs&&V.transparent===!1?tt(Si):tt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),s.setMask(V.colorWrite);let Se=V.stencilWrite;a.setTest(Se),Se&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),_e(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):oe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(V){M!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),M=V)}function we(V){V!==c0?(J(n.CULL_FACE),V!==w&&(V===Yf?n.cullFace(n.BACK):V===h0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):oe(n.CULL_FACE),w=V}function He(V){V!==E&&(D&&n.lineWidth(V),E=V)}function _e(V,ue,pe){V?(J(n.POLYGON_OFFSET_FILL),(C!==ue||P!==pe)&&(n.polygonOffset(ue,pe),C=ue,P=pe)):oe(n.POLYGON_OFFSET_FILL)}function qe(V){V?J(n.SCISSOR_TEST):oe(n.SCISSOR_TEST)}function Wt(V){V===void 0&&(V=n.TEXTURE0+k-1),W!==V&&(n.activeTexture(V),W=V)}function Dt(V,ue,pe){pe===void 0&&(W===null?pe=n.TEXTURE0+k-1:pe=W);let Se=Z[pe];Se===void 0&&(Se={type:void 0,texture:void 0},Z[pe]=Se),(Se.type!==V||Se.texture!==ue)&&(W!==pe&&(n.activeTexture(pe),W=pe),n.bindTexture(V,ue||H[V]),Se.type=V,Se.texture=ue)}function F(){let V=Z[W];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function R(){try{n.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function $(){try{n.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ie(){try{n.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ae(){try{n.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ne(){try{n.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Re(){try{n.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function de(){try{n.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ee(){try{n.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ce(){try{n.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function he(){try{n.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ve(V){te.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),te.copy(V))}function Ge(V){X.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),X.copy(V))}function Le(V,ue){let pe=l.get(ue);pe===void 0&&(pe=new WeakMap,l.set(ue,pe));let Se=pe.get(V);Se===void 0&&(Se=n.getUniformBlockIndex(ue,V.name),pe.set(V,Se))}function ye(V,ue){let Se=l.get(ue).get(V);c.get(ue)!==Se&&(n.uniformBlockBinding(ue,Se,V.__bindingPointIndex),c.set(ue,Se))}function nt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},W=null,Z={},f={},d=new WeakMap,p=[],y=null,g=!1,m=null,u=null,x=null,b=null,v=null,T=null,A=null,S=new re(0,0,0),L=0,_=!1,M=null,w=null,E=null,C=null,P=null,te.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:J,disable:oe,bindFramebuffer:fe,drawBuffers:me,useProgram:Pe,setBlending:tt,setMaterial:ke,setFlipSided:Ne,setCullFace:we,setLineWidth:He,setPolygonOffset:_e,setScissorTest:qe,activeTexture:Wt,bindTexture:Dt,unbindTexture:F,compressedTexImage2D:R,compressedTexImage3D:$,texImage2D:Ce,texImage3D:he,updateUBOMapping:Le,uniformBlockBinding:ye,texStorage2D:de,texStorage3D:Ee,texSubImage2D:ie,texSubImage3D:ae,compressedTexSubImage2D:ne,compressedTexSubImage3D:Re,scissor:ve,viewport:Ge,reset:nt}}function P_(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Xe,h=new WeakMap,f,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(F,R){return p?new OffscreenCanvas(F,R):Va("canvas")}function g(F,R,$){let ie=1,ae=Dt(F);if((ae.width>$||ae.height>$)&&(ie=$/Math.max(ae.width,ae.height)),ie<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let ne=Math.floor(ie*ae.width),Re=Math.floor(ie*ae.height);f===void 0&&(f=y(ne,Re));let de=R?y(ne,Re):f;return de.width=ne,de.height=Re,de.getContext("2d").drawImage(F,0,0,ne,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ne+"x"+Re+")."),de}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),F;return F}function m(F){return F.generateMipmaps}function u(F){n.generateMipmap(F)}function x(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(F,R,$,ie,ae=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let ne=R;if(R===n.RED&&($===n.FLOAT&&(ne=n.R32F),$===n.HALF_FLOAT&&(ne=n.R16F),$===n.UNSIGNED_BYTE&&(ne=n.R8)),R===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(ne=n.R8UI),$===n.UNSIGNED_SHORT&&(ne=n.R16UI),$===n.UNSIGNED_INT&&(ne=n.R32UI),$===n.BYTE&&(ne=n.R8I),$===n.SHORT&&(ne=n.R16I),$===n.INT&&(ne=n.R32I)),R===n.RG&&($===n.FLOAT&&(ne=n.RG32F),$===n.HALF_FLOAT&&(ne=n.RG16F),$===n.UNSIGNED_BYTE&&(ne=n.RG8)),R===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(ne=n.RG8UI),$===n.UNSIGNED_SHORT&&(ne=n.RG16UI),$===n.UNSIGNED_INT&&(ne=n.RG32UI),$===n.BYTE&&(ne=n.RG8I),$===n.SHORT&&(ne=n.RG16I),$===n.INT&&(ne=n.RG32I)),R===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(ne=n.RGB8UI),$===n.UNSIGNED_SHORT&&(ne=n.RGB16UI),$===n.UNSIGNED_INT&&(ne=n.RGB32UI),$===n.BYTE&&(ne=n.RGB8I),$===n.SHORT&&(ne=n.RGB16I),$===n.INT&&(ne=n.RGB32I)),R===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(ne=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(ne=n.RGBA16UI),$===n.UNSIGNED_INT&&(ne=n.RGBA32UI),$===n.BYTE&&(ne=n.RGBA8I),$===n.SHORT&&(ne=n.RGBA16I),$===n.INT&&(ne=n.RGBA32I)),R===n.RGB&&($===n.UNSIGNED_INT_5_9_9_9_REV&&(ne=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(ne=n.R11F_G11F_B10F)),R===n.RGBA){let Re=ae?Oa:ft.getTransfer(ie);$===n.FLOAT&&(ne=n.RGBA32F),$===n.HALF_FLOAT&&(ne=n.RGBA16F),$===n.UNSIGNED_BYTE&&(ne=Re===bt?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT_4_4_4_4&&(ne=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(ne=n.RGB5_A1)}return(ne===n.R16F||ne===n.R32F||ne===n.RG16F||ne===n.RG32F||ne===n.RGBA16F||ne===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function v(F,R){let $;return F?R===null||R===Or||R===Uo?$=n.DEPTH24_STENCIL8:R===Ai?$=n.DEPTH32F_STENCIL8:R===No&&($=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Or||R===Uo?$=n.DEPTH_COMPONENT24:R===Ai?$=n.DEPTH_COMPONENT32F:R===No&&($=n.DEPTH_COMPONENT16),$}function T(F,R){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==kn&&F.minFilter!==bi?Math.log2(Math.max(R.width,R.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?R.mipmaps.length:1}function A(F){let R=F.target;R.removeEventListener("dispose",A),L(R),R.isVideoTexture&&h.delete(R)}function S(F){let R=F.target;R.removeEventListener("dispose",S),M(R)}function L(F){let R=i.get(F);if(R.__webglInit===void 0)return;let $=F.source,ie=d.get($);if(ie){let ae=ie[R.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&_(F),Object.keys(ie).length===0&&d.delete($)}i.remove(F)}function _(F){let R=i.get(F);n.deleteTexture(R.__webglTexture);let $=F.source,ie=d.get($);delete ie[R.__cacheKey],o.memory.textures--}function M(F){let R=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(R.__webglFramebuffer[ie]))for(let ae=0;ae<R.__webglFramebuffer[ie].length;ae++)n.deleteFramebuffer(R.__webglFramebuffer[ie][ae]);else n.deleteFramebuffer(R.__webglFramebuffer[ie]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[ie])}else{if(Array.isArray(R.__webglFramebuffer))for(let ie=0;ie<R.__webglFramebuffer.length;ie++)n.deleteFramebuffer(R.__webglFramebuffer[ie]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ie=0;ie<R.__webglColorRenderbuffer.length;ie++)R.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[ie]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let $=F.textures;for(let ie=0,ae=$.length;ie<ae;ie++){let ne=i.get($[ie]);ne.__webglTexture&&(n.deleteTexture(ne.__webglTexture),o.memory.textures--),i.remove($[ie])}i.remove(F)}let w=0;function E(){w=0}function C(){let F=w;return F>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+r.maxTextures),w+=1,F}function P(F){let R=[];return R.push(F.wrapS),R.push(F.wrapT),R.push(F.wrapR||0),R.push(F.magFilter),R.push(F.minFilter),R.push(F.anisotropy),R.push(F.internalFormat),R.push(F.format),R.push(F.type),R.push(F.generateMipmaps),R.push(F.premultiplyAlpha),R.push(F.flipY),R.push(F.unpackAlignment),R.push(F.colorSpace),R.join()}function k(F,R){let $=i.get(F);if(F.isVideoTexture&&qe(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&$.__version!==F.version){let ie=F.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H($,F,R);return}}else F.isExternalTexture&&($.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+R)}function D(F,R){let $=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&$.__version!==F.version){H($,F,R);return}t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+R)}function B(F,R){let $=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&$.__version!==F.version){H($,F,R);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+R)}function N(F,R){let $=i.get(F);if(F.version>0&&$.__version!==F.version){J($,F,R);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+R)}let W={[Mc]:n.REPEAT,[Dr]:n.CLAMP_TO_EDGE,[wc]:n.MIRRORED_REPEAT},Z={[kn]:n.NEAREST,[B0]:n.NEAREST_MIPMAP_NEAREST,[ol]:n.NEAREST_MIPMAP_LINEAR,[bi]:n.LINEAR,[rh]:n.LINEAR_MIPMAP_NEAREST,[Vi]:n.LINEAR_MIPMAP_LINEAR},U={[H0]:n.NEVER,[q0]:n.ALWAYS,[G0]:n.LESS,[cd]:n.LEQUAL,[W0]:n.EQUAL,[X0]:n.GEQUAL,[Z0]:n.GREATER,[Q0]:n.NOTEQUAL};function G(F,R){if(R.type===Ai&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===bi||R.magFilter===rh||R.magFilter===ol||R.magFilter===Vi||R.minFilter===bi||R.minFilter===rh||R.minFilter===ol||R.minFilter===Vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,W[R.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,W[R.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,W[R.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,Z[R.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,Z[R.minFilter]),R.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,U[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===kn||R.minFilter!==ol&&R.minFilter!==Vi||R.type===Ai&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");n.texParameterf(F,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function te(F,R){let $=!1;F.__webglInit===void 0&&(F.__webglInit=!0,R.addEventListener("dispose",A));let ie=R.source,ae=d.get(ie);ae===void 0&&(ae={},d.set(ie,ae));let ne=P(R);if(ne!==F.__cacheKey){ae[ne]===void 0&&(ae[ne]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,$=!0),ae[ne].usedTimes++;let Re=ae[F.__cacheKey];Re!==void 0&&(ae[F.__cacheKey].usedTimes--,Re.usedTimes===0&&_(R)),F.__cacheKey=ne,F.__webglTexture=ae[ne].texture}return $}function X(F,R,$){return Math.floor(Math.floor(F/$)/R)}function j(F,R,$,ie){let ne=F.updateRanges;if(ne.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,$,ie,R.data);else{ne.sort((he,ve)=>he.start-ve.start);let Re=0;for(let he=1;he<ne.length;he++){let ve=ne[Re],Ge=ne[he],Le=ve.start+ve.count,ye=X(Ge.start,R.width,4),nt=X(ve.start,R.width,4);Ge.start<=Le+1&&ye===nt&&X(Ge.start+Ge.count-1,R.width,4)===ye?ve.count=Math.max(ve.count,Ge.start+Ge.count-ve.start):(++Re,ne[Re]=Ge)}ne.length=Re+1;let de=n.getParameter(n.UNPACK_ROW_LENGTH),Ee=n.getParameter(n.UNPACK_SKIP_PIXELS),Ce=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let he=0,ve=ne.length;he<ve;he++){let Ge=ne[he],Le=Math.floor(Ge.start/4),ye=Math.ceil(Ge.count/4),nt=Le%R.width,V=Math.floor(Le/R.width),ue=ye,pe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,nt),n.pixelStorei(n.UNPACK_SKIP_ROWS,V),t.texSubImage2D(n.TEXTURE_2D,0,nt,V,ue,pe,$,ie,R.data)}F.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,de),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ee),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ce)}}function H(F,R,$){let ie=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ie=n.TEXTURE_3D);let ae=te(F,R),ne=R.source;t.bindTexture(ie,F.__webglTexture,n.TEXTURE0+$);let Re=i.get(ne);if(ne.version!==Re.__version||ae===!0){t.activeTexture(n.TEXTURE0+$);let de=ft.getPrimaries(ft.workingColorSpace),Ee=R.colorSpace===yr?null:ft.getPrimaries(R.colorSpace),Ce=R.colorSpace===yr||de===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let he=g(R.image,!1,r.maxTextureSize);he=Wt(R,he);let ve=s.convert(R.format,R.colorSpace),Ge=s.convert(R.type),Le=b(R.internalFormat,ve,Ge,R.colorSpace,R.isVideoTexture);G(ie,R);let ye,nt=R.mipmaps,V=R.isVideoTexture!==!0,ue=Re.__version===void 0||ae===!0,pe=ne.dataReady,Se=T(R,he);if(R.isDepthTexture)Le=v(R.format===Bo,R.type),ue&&(V?t.texStorage2D(n.TEXTURE_2D,1,Le,he.width,he.height):t.texImage2D(n.TEXTURE_2D,0,Le,he.width,he.height,0,ve,Ge,null));else if(R.isDataTexture)if(nt.length>0){V&&ue&&t.texStorage2D(n.TEXTURE_2D,Se,Le,nt[0].width,nt[0].height);for(let le=0,se=nt.length;le<se;le++)ye=nt[le],V?pe&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ye.width,ye.height,ve,Ge,ye.data):t.texImage2D(n.TEXTURE_2D,le,Le,ye.width,ye.height,0,ve,Ge,ye.data);R.generateMipmaps=!1}else V?(ue&&t.texStorage2D(n.TEXTURE_2D,Se,Le,he.width,he.height),pe&&j(R,he,ve,Ge)):t.texImage2D(n.TEXTURE_2D,0,Le,he.width,he.height,0,ve,Ge,he.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){V&&ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,Le,nt[0].width,nt[0].height,he.depth);for(let le=0,se=nt.length;le<se;le++)if(ye=nt[le],R.format!==ni)if(ve!==null)if(V){if(pe)if(R.layerUpdates.size>0){let Ae=yd(ye.width,ye.height,R.format,R.type);for(let $e of R.layerUpdates){let St=ye.data.subarray($e*Ae/ye.data.BYTES_PER_ELEMENT,($e+1)*Ae/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,$e,ye.width,ye.height,1,ve,St)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,ye.width,ye.height,he.depth,ve,ye.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,Le,ye.width,ye.height,he.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,ye.width,ye.height,he.depth,ve,Ge,ye.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,Le,ye.width,ye.height,he.depth,0,ve,Ge,ye.data)}else{V&&ue&&t.texStorage2D(n.TEXTURE_2D,Se,Le,nt[0].width,nt[0].height);for(let le=0,se=nt.length;le<se;le++)ye=nt[le],R.format!==ni?ve!==null?V?pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,ye.width,ye.height,ve,ye.data):t.compressedTexImage2D(n.TEXTURE_2D,le,Le,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?pe&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ye.width,ye.height,ve,Ge,ye.data):t.texImage2D(n.TEXTURE_2D,le,Le,ye.width,ye.height,0,ve,Ge,ye.data)}else if(R.isDataArrayTexture)if(V){if(ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,Le,he.width,he.height,he.depth),pe)if(R.layerUpdates.size>0){let le=yd(he.width,he.height,R.format,R.type);for(let se of R.layerUpdates){let Ae=he.data.subarray(se*le/he.data.BYTES_PER_ELEMENT,(se+1)*le/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,se,he.width,he.height,1,ve,Ge,Ae)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,ve,Ge,he.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Le,he.width,he.height,he.depth,0,ve,Ge,he.data);else if(R.isData3DTexture)V?(ue&&t.texStorage3D(n.TEXTURE_3D,Se,Le,he.width,he.height,he.depth),pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,ve,Ge,he.data)):t.texImage3D(n.TEXTURE_3D,0,Le,he.width,he.height,he.depth,0,ve,Ge,he.data);else if(R.isFramebufferTexture){if(ue)if(V)t.texStorage2D(n.TEXTURE_2D,Se,Le,he.width,he.height);else{let le=he.width,se=he.height;for(let Ae=0;Ae<Se;Ae++)t.texImage2D(n.TEXTURE_2D,Ae,Le,le,se,0,ve,Ge,null),le>>=1,se>>=1}}else if(nt.length>0){if(V&&ue){let le=Dt(nt[0]);t.texStorage2D(n.TEXTURE_2D,Se,Le,le.width,le.height)}for(let le=0,se=nt.length;le<se;le++)ye=nt[le],V?pe&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ve,Ge,ye):t.texImage2D(n.TEXTURE_2D,le,Le,ve,Ge,ye);R.generateMipmaps=!1}else if(V){if(ue){let le=Dt(he);t.texStorage2D(n.TEXTURE_2D,Se,Le,le.width,le.height)}pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,Ge,he)}else t.texImage2D(n.TEXTURE_2D,0,Le,ve,Ge,he);m(R)&&u(ie),Re.__version=ne.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function J(F,R,$){if(R.image.length!==6)return;let ie=te(F,R),ae=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+$);let ne=i.get(ae);if(ae.version!==ne.__version||ie===!0){t.activeTexture(n.TEXTURE0+$);let Re=ft.getPrimaries(ft.workingColorSpace),de=R.colorSpace===yr?null:ft.getPrimaries(R.colorSpace),Ee=R.colorSpace===yr||Re===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Ce=R.isCompressedTexture||R.image[0].isCompressedTexture,he=R.image[0]&&R.image[0].isDataTexture,ve=[];for(let se=0;se<6;se++)!Ce&&!he?ve[se]=g(R.image[se],!0,r.maxCubemapSize):ve[se]=he?R.image[se].image:R.image[se],ve[se]=Wt(R,ve[se]);let Ge=ve[0],Le=s.convert(R.format,R.colorSpace),ye=s.convert(R.type),nt=b(R.internalFormat,Le,ye,R.colorSpace),V=R.isVideoTexture!==!0,ue=ne.__version===void 0||ie===!0,pe=ae.dataReady,Se=T(R,Ge);G(n.TEXTURE_CUBE_MAP,R);let le;if(Ce){V&&ue&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,nt,Ge.width,Ge.height);for(let se=0;se<6;se++){le=ve[se].mipmaps;for(let Ae=0;Ae<le.length;Ae++){let $e=le[Ae];R.format!==ni?Le!==null?V?pe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ae,0,0,$e.width,$e.height,Le,$e.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ae,nt,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ae,0,0,$e.width,$e.height,Le,ye,$e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ae,nt,$e.width,$e.height,0,Le,ye,$e.data)}}}else{if(le=R.mipmaps,V&&ue){le.length>0&&Se++;let se=Dt(ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,nt,se.width,se.height)}for(let se=0;se<6;se++)if(he){V?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,ve[se].width,ve[se].height,Le,ye,ve[se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,nt,ve[se].width,ve[se].height,0,Le,ye,ve[se].data);for(let Ae=0;Ae<le.length;Ae++){let St=le[Ae].image[se].image;V?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ae+1,0,0,St.width,St.height,Le,ye,St.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ae+1,nt,St.width,St.height,0,Le,ye,St.data)}}else{V?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Le,ye,ve[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,nt,Le,ye,ve[se]);for(let Ae=0;Ae<le.length;Ae++){let $e=le[Ae];V?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ae+1,0,0,Le,ye,$e.image[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ae+1,nt,Le,ye,$e.image[se])}}}m(R)&&u(n.TEXTURE_CUBE_MAP),ne.__version=ae.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function oe(F,R,$,ie,ae,ne){let Re=s.convert($.format,$.colorSpace),de=s.convert($.type),Ee=b($.internalFormat,Re,de,$.colorSpace),Ce=i.get(R),he=i.get($);if(he.__renderTarget=R,!Ce.__hasExternalTextures){let ve=Math.max(1,R.width>>ne),Ge=Math.max(1,R.height>>ne);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,ne,Ee,ve,Ge,R.depth,0,Re,de,null):t.texImage2D(ae,ne,Ee,ve,Ge,0,Re,de,null)}t.bindFramebuffer(n.FRAMEBUFFER,F),_e(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,ae,he.__webglTexture,0,He(R)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,ae,he.__webglTexture,ne),t.bindFramebuffer(n.FRAMEBUFFER,null)}function fe(F,R,$){if(n.bindRenderbuffer(n.RENDERBUFFER,F),R.depthBuffer){let ie=R.depthTexture,ae=ie&&ie.isDepthTexture?ie.type:null,ne=v(R.stencilBuffer,ae),Re=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=He(R);_e(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,de,ne,R.width,R.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,de,ne,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,ne,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,F)}else{let ie=R.textures;for(let ae=0;ae<ie.length;ae++){let ne=ie[ae],Re=s.convert(ne.format,ne.colorSpace),de=s.convert(ne.type),Ee=b(ne.internalFormat,Re,de,ne.colorSpace),Ce=He(R);$&&_e(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce,Ee,R.width,R.height):_e(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ce,Ee,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Ee,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function me(F,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,F),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=i.get(R.depthTexture);ie.__renderTarget=R,(!ie.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),k(R.depthTexture,0);let ae=ie.__webglTexture,ne=He(R);if(R.depthTexture.format===wo)_e(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0);else if(R.depthTexture.format===Bo)_e(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function Pe(F){let R=i.get(F),$=F.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==F.depthTexture){let ie=F.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ie){let ae=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ie.removeEventListener("dispose",ae)};ie.addEventListener("dispose",ae),R.__depthDisposeCallback=ae}R.__boundDepthTexture=ie}if(F.depthTexture&&!R.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");let ie=F.texture.mipmaps;ie&&ie.length>0?me(R.__webglFramebuffer[0],F):me(R.__webglFramebuffer,F)}else if($){R.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[ie]),R.__webglDepthbuffer[ie]===void 0)R.__webglDepthbuffer[ie]=n.createRenderbuffer(),fe(R.__webglDepthbuffer[ie],F,!1);else{let ae=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=R.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,ne)}}else{let ie=F.texture.mipmaps;if(ie&&ie.length>0?t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),fe(R.__webglDepthbuffer,F,!1);else{let ae=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,ne)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(F,R,$){let ie=i.get(F);R!==void 0&&oe(ie.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&Pe(F)}function z(F){let R=F.texture,$=i.get(F),ie=i.get(R);F.addEventListener("dispose",S);let ae=F.textures,ne=F.isWebGLCubeRenderTarget===!0,Re=ae.length>1;if(Re||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=R.version,o.memory.textures++),ne){$.__webglFramebuffer=[];for(let de=0;de<6;de++)if(R.mipmaps&&R.mipmaps.length>0){$.__webglFramebuffer[de]=[];for(let Ee=0;Ee<R.mipmaps.length;Ee++)$.__webglFramebuffer[de][Ee]=n.createFramebuffer()}else $.__webglFramebuffer[de]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){$.__webglFramebuffer=[];for(let de=0;de<R.mipmaps.length;de++)$.__webglFramebuffer[de]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(Re)for(let de=0,Ee=ae.length;de<Ee;de++){let Ce=i.get(ae[de]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=n.createTexture(),o.memory.textures++)}if(F.samples>0&&_e(F)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let de=0;de<ae.length;de++){let Ee=ae[de];$.__webglColorRenderbuffer[de]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[de]);let Ce=s.convert(Ee.format,Ee.colorSpace),he=s.convert(Ee.type),ve=b(Ee.internalFormat,Ce,he,Ee.colorSpace,F.isXRRenderTarget===!0),Ge=He(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge,ve,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,$.__webglColorRenderbuffer[de])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),fe($.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ne){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),G(n.TEXTURE_CUBE_MAP,R);for(let de=0;de<6;de++)if(R.mipmaps&&R.mipmaps.length>0)for(let Ee=0;Ee<R.mipmaps.length;Ee++)oe($.__webglFramebuffer[de][Ee],F,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ee);else oe($.__webglFramebuffer[de],F,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(R)&&u(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let de=0,Ee=ae.length;de<Ee;de++){let Ce=ae[de],he=i.get(Ce),ve=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ve=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,he.__webglTexture),G(ve,Ce),oe($.__webglFramebuffer,F,Ce,n.COLOR_ATTACHMENT0+de,ve,0),m(Ce)&&u(ve)}t.unbindTexture()}else{let de=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(de=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,ie.__webglTexture),G(de,R),R.mipmaps&&R.mipmaps.length>0)for(let Ee=0;Ee<R.mipmaps.length;Ee++)oe($.__webglFramebuffer[Ee],F,R,n.COLOR_ATTACHMENT0,de,Ee);else oe($.__webglFramebuffer,F,R,n.COLOR_ATTACHMENT0,de,0);m(R)&&u(de),t.unbindTexture()}F.depthBuffer&&Pe(F)}function tt(F){let R=F.textures;for(let $=0,ie=R.length;$<ie;$++){let ae=R[$];if(m(ae)){let ne=x(F),Re=i.get(ae).__webglTexture;t.bindTexture(ne,Re),u(ne),t.unbindTexture()}}}let ke=[],Ne=[];function we(F){if(F.samples>0){if(_e(F)===!1){let R=F.textures,$=F.width,ie=F.height,ae=n.COLOR_BUFFER_BIT,ne=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(F),de=R.length>1;if(de)for(let Ce=0;Ce<R.length;Ce++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);let Ee=F.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ce=0;Ce<R.length;Ce++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),de){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[Ce]);let he=i.get(R[Ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,he,0)}n.blitFramebuffer(0,0,$,ie,0,0,$,ie,ae,n.NEAREST),c===!0&&(ke.length=0,Ne.length=0,ke.push(n.COLOR_ATTACHMENT0+Ce),F.depthBuffer&&F.resolveDepthBuffer===!1&&(ke.push(ne),Ne.push(ne),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ne)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ke))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),de)for(let Ce=0;Ce<R.length;Ce++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,Re.__webglColorRenderbuffer[Ce]);let he=i.get(R[Ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,he,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){let R=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function He(F){return Math.min(r.maxSamples,F.samples)}function _e(F){let R=i.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function qe(F){let R=o.render.frame;h.get(F)!==R&&(h.set(F,R),F.update())}function Wt(F,R){let $=F.colorSpace,ie=F.format,ae=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||$!==xs&&$!==yr&&(ft.getTransfer($)===bt?(ie!==ni||ae!==Ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),R}function Dt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=E,this.setTexture2D=k,this.setTexture2DArray=D,this.setTexture3D=B,this.setTextureCube=N,this.rebindTextures=Ye,this.setupRenderTarget=z,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=_e}function k_(n,e){function t(i,r=yr){let s,o=ft.getTransfer(r);if(i===Ti)return n.UNSIGNED_BYTE;if(i===oh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ah)return n.UNSIGNED_SHORT_5_5_5_1;if(i===id)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===rd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===td)return n.BYTE;if(i===nd)return n.SHORT;if(i===No)return n.UNSIGNED_SHORT;if(i===sh)return n.INT;if(i===Or)return n.UNSIGNED_INT;if(i===Ai)return n.FLOAT;if(i===Fo)return n.HALF_FLOAT;if(i===sd)return n.ALPHA;if(i===od)return n.RGB;if(i===ni)return n.RGBA;if(i===wo)return n.DEPTH_COMPONENT;if(i===Bo)return n.DEPTH_STENCIL;if(i===lh)return n.RED;if(i===ch)return n.RED_INTEGER;if(i===ad)return n.RG;if(i===hh)return n.RG_INTEGER;if(i===uh)return n.RGBA_INTEGER;if(i===al||i===ll||i===cl||i===hl)if(o===bt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===al)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ll)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===cl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===hl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===al)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ll)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===cl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===hl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fh||i===dh||i===ph||i===mh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===fh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ph)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===mh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===gh||i===yh||i===xh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===gh||i===yh)return o===bt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===xh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===vh||i===bh||i===_h||i===Mh||i===wh||i===Sh||i===Th||i===Ah||i===Eh||i===Ch||i===Lh||i===Rh||i===Ph||i===kh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===vh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===bh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_h)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Mh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Th)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ah)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Eh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ch)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ph)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===kh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ih||i===Dh||i===Nh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ih)return o===bt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Nh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fh||i===Uh||i===Bh||i===Oh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Fh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Uh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Bh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Oh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Uo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function F_(n,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function i(m,u){u.color.getRGB(m.fogColor.value,dd(n)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function r(m,u,x,b,v){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(m,u):u.isMeshToonMaterial?(s(m,u),f(m,u)):u.isMeshPhongMaterial?(s(m,u),h(m,u)):u.isMeshStandardMaterial?(s(m,u),d(m,u),u.isMeshPhysicalMaterial&&p(m,u,v)):u.isMeshMatcapMaterial?(s(m,u),y(m,u)):u.isMeshDepthMaterial?s(m,u):u.isMeshDistanceMaterial?(s(m,u),g(m,u)):u.isMeshNormalMaterial?s(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?c(m,u,x,b):u.isSpriteMaterial?l(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===_n&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===_n&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let x=e.get(u),b=x.envMap,v=x.envMapRotation;b&&(m.envMap.value=b,Ts.copy(v),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),m.envMapRotation.value.setFromMatrix4(N_.makeRotationFromEuler(Ts)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function c(m,u,x,b){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*x,m.scale.value=b*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function l(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function f(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function d(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,x){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===_n&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function y(m,u){u.matcap&&(m.matcap.value=u.matcap)}function g(m,u){let x=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function U_(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,b){let v=b.program;i.uniformBlockBinding(x,v)}function l(x,b){let v=r[x.id];v===void 0&&(y(x),v=h(x),r[x.id]=v,x.addEventListener("dispose",m));let T=b.program;i.updateUBOMapping(x,T);let A=e.render.frame;s[x.id]!==A&&(d(x),s[x.id]=A)}function h(x){let b=f();x.__bindingPointIndex=b;let v=n.createBuffer(),T=x.__size,A=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,T,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,v),v}function f(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let b=r[x.id],v=x.uniforms,T=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let A=0,S=v.length;A<S;A++){let L=Array.isArray(v[A])?v[A]:[v[A]];for(let _=0,M=L.length;_<M;_++){let w=L[_];if(p(w,A,_,T)===!0){let E=w.__offset,C=Array.isArray(w.value)?w.value:[w.value],P=0;for(let k=0;k<C.length;k++){let D=C[k],B=g(D);typeof D=="number"||typeof D=="boolean"?(w.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,E+P,w.__data)):D.isMatrix3?(w.__data[0]=D.elements[0],w.__data[1]=D.elements[1],w.__data[2]=D.elements[2],w.__data[3]=0,w.__data[4]=D.elements[3],w.__data[5]=D.elements[4],w.__data[6]=D.elements[5],w.__data[7]=0,w.__data[8]=D.elements[6],w.__data[9]=D.elements[7],w.__data[10]=D.elements[8],w.__data[11]=0):(D.toArray(w.__data,P),P+=B.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,E,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(x,b,v,T){let A=x.value,S=b+"_"+v;if(T[S]===void 0)return typeof A=="number"||typeof A=="boolean"?T[S]=A:T[S]=A.clone(),!0;{let L=T[S];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return T[S]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function y(x){let b=x.uniforms,v=0,T=16;for(let S=0,L=b.length;S<L;S++){let _=Array.isArray(b[S])?b[S]:[b[S]];for(let M=0,w=_.length;M<w;M++){let E=_[M],C=Array.isArray(E.value)?E.value:[E.value];for(let P=0,k=C.length;P<k;P++){let D=C[P],B=g(D),N=v%T,W=N%B.boundary,Z=N+W;v+=W,Z!==0&&T-Z<B.storage&&(v+=T-Z),E.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=v,v+=B.storage}}}let A=v%T;return A>0&&(v+=T-A),x.__size=v,x.__cache={},this}function g(x){let b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=48,b.storage=48):x.isMatrix4?(b.boundary=64,b.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),b}function m(x){let b=x.target;b.removeEventListener("dispose",m);let v=o.indexOf(b.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function u(){for(let x in r)n.deleteBuffer(r[x]);o=[],r={},s={}}return{bind:c,update:l,dispose:u}}var u3,f3,d3,p3,m3,g3,y3,x3,v3,b3,_3,M3,w3,S3,T3,A3,E3,C3,L3,R3,P3,k3,I3,D3,N3,F3,U3,B3,O3,z3,V3,H3,G3,W3,Z3,Q3,X3,q3,Y3,$3,j3,J3,K3,ex,tx,nx,ix,rx,sx,ox,ax,lx,cx,hx,ux,fx,dx,px,mx,gx,yx,xx,vx,bx,_x,Mx,wx,Sx,Tx,Ax,Ex,Cx,Lx,Rx,Px,kx,Ix,Dx,Nx,Fx,Ux,Bx,Ox,zx,Vx,Hx,Gx,Wx,Zx,Qx,Xx,qx,Yx,$x,jx,Jx,Kx,ev,tv,nv,iv,rv,sv,ov,av,lv,cv,hv,uv,fv,dv,pv,mv,gv,yv,xv,vv,bv,_v,Mv,wv,Sv,Tv,Av,Ev,Cv,Lv,Rv,Pv,kv,Iv,Dv,Nv,Fv,Uv,Bv,Ov,zv,Vv,Hv,Gv,rt,ge,Hi,zh,Ss,Wv,Vo,t1,Es,vd,n1,bd,_d,Md,wd,As,zo,i1,jv,Gh,T1,a1,A1,E1,C1,l1,c1,h1,u1,f1,Td,Ad,Ed,Sd,Ho,qb,Yb,m1,Hh,r_,s_,a_,m_,Ld,Rd,M_,A_,E_,L_,I_,D_,Pd,kd,Ts,N_,zr,en=Ie(()=>{xd();xd();u3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,f3=`#ifdef USE_ALPHAHASH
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
#endif`,d3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,p3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,m3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,g3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,y3=`#ifdef USE_AOMAP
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
#endif`,x3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,v3=`#ifdef USE_BATCHING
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
#endif`,b3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,M3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,S3=`#ifdef USE_IRIDESCENCE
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
#endif`,T3=`#ifdef USE_BUMPMAP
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
#endif`,A3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,E3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,C3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,R3=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,P3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,k3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,I3=`#if defined( USE_COLOR_ALPHA )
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
#endif`,D3=`#define PI 3.141592653589793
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
} // validated`,N3=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,F3=`vec3 transformedNormal = objectNormal;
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
#endif`,U3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,B3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,z3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V3="gl_FragColor = linearToOutputTexel( gl_FragColor );",H3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,G3=`#ifdef USE_ENVMAP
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
#endif`,W3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Z3=`#ifdef USE_ENVMAP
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
#endif`,Q3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X3=`#ifdef USE_ENVMAP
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
#endif`,q3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,J3=`#ifdef USE_GRADIENTMAP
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
}`,K3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ex=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nx=`uniform bool receiveShadow;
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
#endif`,ix=`#ifdef USE_ENVMAP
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
#endif`,rx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ox=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lx=`PhysicalMaterial material;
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
#endif`,cx=`struct PhysicalMaterial {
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
}`,hx=`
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
#endif`,ux=`#if defined( RE_IndirectDiffuse )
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
#endif`,fx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,px=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bx=`#if defined( USE_POINTS_UV )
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
#endif`,_x=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ax=`#ifdef USE_MORPHTARGETS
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
#endif`,Ex=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ix=`#ifdef USE_NORMALMAP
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
#endif`,Dx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ux=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ox=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yx=`float getShadowMask() {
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
}`,$x=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jx=`#ifdef USE_SKINNING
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
#endif`,Jx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kx=`#ifdef USE_SKINNING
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
#endif`,ev=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rv=`#ifdef USE_TRANSMISSION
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
#endif`,sv=`#ifdef USE_TRANSMISSION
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
#endif`,ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uv=`uniform sampler2D t2D;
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
}`,fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gv=`#include <common>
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
}`,yv=`#if DEPTH_PACKING == 3200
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
}`,xv=`#define DISTANCE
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
}`,vv=`#define DISTANCE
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
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_v=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mv=`uniform float scale;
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
}`,wv=`uniform vec3 diffuse;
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
}`,Sv=`#include <common>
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
}`,Tv=`uniform vec3 diffuse;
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
}`,Av=`#define LAMBERT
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
}`,Ev=`#define LAMBERT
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
}`,Cv=`#define MATCAP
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
}`,Lv=`#define MATCAP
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
}`,Rv=`#define NORMAL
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
}`,Pv=`#define NORMAL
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
}`,kv=`#define PHONG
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
}`,Iv=`#define PHONG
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
}`,Dv=`#define STANDARD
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
}`,Nv=`#define STANDARD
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
}`,Fv=`#define TOON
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
}`,Uv=`#define TOON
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
}`,Bv=`uniform float size;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,zv=`#include <common>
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
}`,Vv=`uniform vec3 color;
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
}`,Hv=`uniform float rotation;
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
}`,Gv=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:u3,alphahash_pars_fragment:f3,alphamap_fragment:d3,alphamap_pars_fragment:p3,alphatest_fragment:m3,alphatest_pars_fragment:g3,aomap_fragment:y3,aomap_pars_fragment:x3,batching_pars_vertex:v3,batching_vertex:b3,begin_vertex:_3,beginnormal_vertex:M3,bsdfs:w3,iridescence_fragment:S3,bumpmap_pars_fragment:T3,clipping_planes_fragment:A3,clipping_planes_pars_fragment:E3,clipping_planes_pars_vertex:C3,clipping_planes_vertex:L3,color_fragment:R3,color_pars_fragment:P3,color_pars_vertex:k3,color_vertex:I3,common:D3,cube_uv_reflection_fragment:N3,defaultnormal_vertex:F3,displacementmap_pars_vertex:U3,displacementmap_vertex:B3,emissivemap_fragment:O3,emissivemap_pars_fragment:z3,colorspace_fragment:V3,colorspace_pars_fragment:H3,envmap_fragment:G3,envmap_common_pars_fragment:W3,envmap_pars_fragment:Z3,envmap_pars_vertex:Q3,envmap_physical_pars_fragment:ix,envmap_vertex:X3,fog_vertex:q3,fog_pars_vertex:Y3,fog_fragment:$3,fog_pars_fragment:j3,gradientmap_pars_fragment:J3,lightmap_pars_fragment:K3,lights_lambert_fragment:ex,lights_lambert_pars_fragment:tx,lights_pars_begin:nx,lights_toon_fragment:rx,lights_toon_pars_fragment:sx,lights_phong_fragment:ox,lights_phong_pars_fragment:ax,lights_physical_fragment:lx,lights_physical_pars_fragment:cx,lights_fragment_begin:hx,lights_fragment_maps:ux,lights_fragment_end:fx,logdepthbuf_fragment:dx,logdepthbuf_pars_fragment:px,logdepthbuf_pars_vertex:mx,logdepthbuf_vertex:gx,map_fragment:yx,map_pars_fragment:xx,map_particle_fragment:vx,map_particle_pars_fragment:bx,metalnessmap_fragment:_x,metalnessmap_pars_fragment:Mx,morphinstance_vertex:wx,morphcolor_vertex:Sx,morphnormal_vertex:Tx,morphtarget_pars_vertex:Ax,morphtarget_vertex:Ex,normal_fragment_begin:Cx,normal_fragment_maps:Lx,normal_pars_fragment:Rx,normal_pars_vertex:Px,normal_vertex:kx,normalmap_pars_fragment:Ix,clearcoat_normal_fragment_begin:Dx,clearcoat_normal_fragment_maps:Nx,clearcoat_pars_fragment:Fx,iridescence_pars_fragment:Ux,opaque_fragment:Bx,packing:Ox,premultiplied_alpha_fragment:zx,project_vertex:Vx,dithering_fragment:Hx,dithering_pars_fragment:Gx,roughnessmap_fragment:Wx,roughnessmap_pars_fragment:Zx,shadowmap_pars_fragment:Qx,shadowmap_pars_vertex:Xx,shadowmap_vertex:qx,shadowmask_pars_fragment:Yx,skinbase_vertex:$x,skinning_pars_vertex:jx,skinning_vertex:Jx,skinnormal_vertex:Kx,specularmap_fragment:ev,specularmap_pars_fragment:tv,tonemapping_fragment:nv,tonemapping_pars_fragment:iv,transmission_fragment:rv,transmission_pars_fragment:sv,uv_pars_fragment:ov,uv_pars_vertex:av,uv_vertex:lv,worldpos_vertex:cv,background_vert:hv,background_frag:uv,backgroundCube_vert:fv,backgroundCube_frag:dv,cube_vert:pv,cube_frag:mv,depth_vert:gv,depth_frag:yv,distanceRGBA_vert:xv,distanceRGBA_frag:vv,equirect_vert:bv,equirect_frag:_v,linedashed_vert:Mv,linedashed_frag:wv,meshbasic_vert:Sv,meshbasic_frag:Tv,meshlambert_vert:Av,meshlambert_frag:Ev,meshmatcap_vert:Cv,meshmatcap_frag:Lv,meshnormal_vert:Rv,meshnormal_frag:Pv,meshphong_vert:kv,meshphong_frag:Iv,meshphysical_vert:Dv,meshphysical_frag:Nv,meshtoon_vert:Fv,meshtoon_frag:Uv,points_vert:Bv,points_frag:Ov,shadow_vert:zv,shadow_frag:Vv,sprite_vert:Hv,sprite_frag:Gv},ge={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Hi={basic:{uniforms:hn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:hn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new re(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:hn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:hn([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:hn([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new re(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:hn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:hn([ge.points,ge.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:hn([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:hn([ge.common,ge.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:hn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:hn([ge.sprite,ge.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:hn([ge.common,ge.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:hn([ge.lights,ge.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Hi.physical={uniforms:hn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};zh={r:0,b:0,g:0},Ss=new _i,Wv=new xt;Vo=4,t1=[.125,.215,.35,.446,.526,.582],Es=20,vd=new wi,n1=new re,bd=null,_d=0,Md=0,wd=!1,As=(1+Math.sqrt(5))/2,zo=1/As,i1=[new O(-As,zo,0),new O(As,zo,0),new O(-zo,0,As),new O(zo,0,As),new O(0,As,-zo),new O(0,As,zo),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],jv=new O,Gh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=jv}=s;bd=this._renderer.getRenderTarget(),_d=this._renderer.getActiveCubeFace(),Md=this._renderer.getActiveMipmapLevel(),wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=o1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=s1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bd,_d,Md),this._renderer.xr.enabled=wd,e.scissorTest=!1,Vh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_s||e.mapping===Ms?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bd=this._renderer.getRenderTarget(),_d=this._renderer.getActiveCubeFace(),Md=this._renderer.getActiveMipmapLevel(),wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:bi,minFilter:bi,generateMipmaps:!1,type:Fo,format:ni,colorSpace:xs,depthBuffer:!1},r=r1(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=r1(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jv(s)),this._blurMaterial=Kv(s,e,t)}return r}_compileMaterial(e){let t=new ze(this._lodPlanes[0],e);this._renderer.compile(t,vd)}_sceneToCubeUV(e,t,i,r,s){let c=new vn(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(n1),f.toneMapping=gr,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let g=new rn({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),m=new ze(new Eo,g),u=!1,x=e.background;x?x.isColor&&(g.color.copy(x),e.background=null,u=!0):(g.color.copy(n1),u=!0);for(let b=0;b<6;b++){let v=b%3;v===0?(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[b],s.y,s.z)):v===1?(c.up.set(0,0,l[b]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[b],s.z)):(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[b]));let T=this._cubeSize;Vh(r,v*T,b>2?T:0,T,T),f.setRenderTarget(r),u&&f.render(m,c),f.render(e,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=d,e.background=x}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===_s||e.mapping===Ms;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=o1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=s1());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new ze(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Vh(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,vd)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=i1[(r-s-1)%i1.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ze(this._lodPlanes[r],l),d=l.uniforms,p=this._sizeLods[i]-1,y=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Es-1),g=s/y,m=isFinite(s)?1+Math.floor(h*g):Es;m>Es&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Es}`);let u=[],x=0;for(let S=0;S<Es;++S){let L=S/g,_=Math.exp(-L*L/2);u.push(_),S===0?x+=_:S<m&&(x+=2*_)}for(let S=0;S<u.length;S++)u[S]=u[S]/x;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=u,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=y,d.mipInt.value=b-i;let v=this._sizeLods[r],T=3*v*(r>b-Vo?r-b+Vo:0),A=4*(this._cubeSize-v);Vh(t,T,A,3*v,2*v),c.setRenderTarget(t),c.render(f,vd)}};T1=new bn,a1=new Ja(1,1),A1=new Ha,E1=new Cc,C1=new Xa,l1=[],c1=[],h1=new Float32Array(16),u1=new Float32Array(9),f1=new Float32Array(4);Td=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ab(t.type)}},Ad=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qb(t.type)}},Ed=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Sd=/(\w+)(\])?(\[|\.)?/g;Ho=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Xb(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};qb=37297,Yb=0;m1=new Je;Hh=new O;r_=/^[ \t]*#include +<([\w\d./]+)>/gm;s_=new Map;a_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;m_=0,Ld=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Rd(e),t.set(e,i)),i}},Rd=class{constructor(e){this.id=m_++,this.code=e,this.usedTimes=0}};M_=0;A_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E_=`uniform sampler2D shadow_pass;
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
}`;L_={[Yc]:$c,[jc]:eh,[Jc]:th,[ys]:Kc,[$c]:Yc,[eh]:jc,[th]:Jc,[Kc]:ys};I_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D_=`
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

}`,Pd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ka(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new sn({vertexShader:I_,fragmentShader:D_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ze(new Mi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kd=class extends ur{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,p=null,y=null,g=typeof XRWebGLBinding<"u",m=new Pd,u={},x=t.getContextAttributes(),b=null,v=null,T=[],A=[],S=new Xe,L=null,_=new vn;_.viewport=new gt;let M=new vn;M.viewport=new gt;let w=[_,M],E=new Xc,C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let J=T[H];return J===void 0&&(J=new Co,T[H]=J),J.getTargetRaySpace()},this.getControllerGrip=function(H){let J=T[H];return J===void 0&&(J=new Co,T[H]=J),J.getGripSpace()},this.getHand=function(H){let J=T[H];return J===void 0&&(J=new Co,T[H]=J),J.getHandSpace()};function k(H){let J=A.indexOf(H.inputSource);if(J===-1)return;let oe=T[J];oe!==void 0&&(oe.update(H.inputSource,H.frame,l||o),oe.dispatchEvent({type:H.type,data:H.inputSource}))}function D(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",B);for(let H=0;H<T.length;H++){let J=A[H];J!==null&&(A[H]=null,T[H].disconnect(J))}C=null,P=null,m.reset();for(let H in u)delete u[H];e.setRenderTarget(b),p=null,d=null,f=null,r=null,v=null,j.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){s=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",D),r.addEventListener("inputsourceschange",B),x.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(S),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,fe=null,me=null;x.depth&&(me=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=x.stencil?Bo:wo,fe=x.stencil?Uo:Or);let Pe={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(Pe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new ti(d.textureWidth,d.textureHeight,{format:ni,type:Ti,depthTexture:new Ja(d.textureWidth,d.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let oe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,oe),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new ti(p.framebufferWidth,p.framebufferHeight,{format:ni,type:Ti,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),j.setContext(r),j.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(H){for(let J=0;J<H.removed.length;J++){let oe=H.removed[J],fe=A.indexOf(oe);fe>=0&&(A[fe]=null,T[fe].disconnect(oe))}for(let J=0;J<H.added.length;J++){let oe=H.added[J],fe=A.indexOf(oe);if(fe===-1){for(let Pe=0;Pe<T.length;Pe++)if(Pe>=A.length){A.push(oe),fe=Pe;break}else if(A[Pe]===null){A[Pe]=oe,fe=Pe;break}if(fe===-1)break}let me=T[fe];me&&me.connect(oe)}}let N=new O,W=new O;function Z(H,J,oe){N.setFromMatrixPosition(J.matrixWorld),W.setFromMatrixPosition(oe.matrixWorld);let fe=N.distanceTo(W),me=J.projectionMatrix.elements,Pe=oe.projectionMatrix.elements,Ye=me[14]/(me[10]-1),z=me[14]/(me[10]+1),tt=(me[9]+1)/me[5],ke=(me[9]-1)/me[5],Ne=(me[8]-1)/me[0],we=(Pe[8]+1)/Pe[0],He=Ye*Ne,_e=Ye*we,qe=fe/(-Ne+we),Wt=qe*-Ne;if(J.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Wt),H.translateZ(qe),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),me[10]===-1)H.projectionMatrix.copy(J.projectionMatrix),H.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let Dt=Ye+qe,F=z+qe,R=He-Wt,$=_e+(fe-Wt),ie=tt*z/F*Dt,ae=ke*z/F*Dt;H.projectionMatrix.makePerspective(R,$,ie,ae,Dt,F),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function U(H,J){J===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(J.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;let J=H.near,oe=H.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(oe=m.depthFar)),E.near=M.near=_.near=J,E.far=M.far=_.far=oe,(C!==E.near||P!==E.far)&&(r.updateRenderState({depthNear:E.near,depthFar:E.far}),C=E.near,P=E.far),E.layers.mask=H.layers.mask|6,_.layers.mask=E.layers.mask&3,M.layers.mask=E.layers.mask&5;let fe=H.parent,me=E.cameras;U(E,fe);for(let Pe=0;Pe<me.length;Pe++)U(me[Pe],fe);me.length===2?Z(E,_,M):E.projectionMatrix.copy(_.projectionMatrix),G(H,E,fe)};function G(H,J,oe){oe===null?H.matrix.copy(J.matrixWorld):(H.matrix.copy(oe.matrixWorld),H.matrix.invert(),H.matrix.multiply(J.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(J.projectionMatrix),H.projectionMatrixInverse.copy(J.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=So*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(H){c=H,d!==null&&(d.fixedFoveation=H),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(E)},this.getCameraTexture=function(H){return u[H]};let te=null;function X(H,J){if(h=J.getViewerPose(l||o),y=J,h!==null){let oe=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let fe=!1;oe.length!==E.cameras.length&&(E.cameras.length=0,fe=!0);for(let z=0;z<oe.length;z++){let tt=oe[z],ke=null;if(p!==null)ke=p.getViewport(tt);else{let we=f.getViewSubImage(d,tt);ke=we.viewport,z===0&&(e.setRenderTargetTextures(v,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(v))}let Ne=w[z];Ne===void 0&&(Ne=new vn,Ne.layers.enable(z),Ne.viewport=new gt,w[z]=Ne),Ne.matrix.fromArray(tt.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(tt.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(ke.x,ke.y,ke.width,ke.height),z===0&&(E.matrix.copy(Ne.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),fe===!0&&E.cameras.push(Ne)}let me=r.enabledFeatures;if(me&&me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){f=i.getBinding();let z=f.getDepthInformation(oe[0]);z&&z.isValid&&z.texture&&m.init(z,r.renderState)}if(me&&me.includes("camera-access")&&g){e.state.unbindTexture(),f=i.getBinding();for(let z=0;z<oe.length;z++){let tt=oe[z].camera;if(tt){let ke=u[tt];ke||(ke=new Ka,u[tt]=ke);let Ne=f.getCameraImage(tt);ke.sourceTexture=Ne}}}}for(let oe=0;oe<T.length;oe++){let fe=A[oe],me=T[oe];fe!==null&&me!==void 0&&me.update(fe,J,l||o)}te&&te(H,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),y=null}let j=new S1;j.setAnimationLoop(X),this.setAnimationLoop=function(H){te=H},this.dispose=function(){}}},Ts=new _i,N_=new xt;zr=class{constructor(e={}){let{canvas:t=Y0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let y=new Uint32Array(4),g=new Int32Array(4),m=null,u=null,x=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,T=!1;this._outputColorSpace=Hn;let A=0,S=0,L=null,_=-1,M=null,w=new gt,E=new gt,C=null,P=new re(0),k=0,D=t.width,B=t.height,N=1,W=null,Z=null,U=new gt(0,0,D,B),G=new gt(0,0,D,B),te=!1,X=new Po,j=!1,H=!1,J=new xt,oe=new O,fe=new gt,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function Ye(){return L===null?N:1}let z=i;function tt(I,Q){return t.getContext(I,Q)}try{let I={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",le,!1),z===null){let Q="webgl2";if(z=tt(Q,I),z===null)throw tt(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let ke,Ne,we,He,_e,qe,Wt,Dt,F,R,$,ie,ae,ne,Re,de,Ee,Ce,he,ve,Ge,Le,ye,nt;function V(){ke=new tb(z),ke.init(),Le=new k_(z,ke),Ne=new qv(z,ke,e,Le),we=new R_(z,ke),Ne.reversedDepthBuffer&&d&&we.buffers.depth.setReversed(!0),He=new rb(z),_e=new y_,qe=new P_(z,ke,we,_e,Ne,Le,He),Wt=new $v(v),Dt=new eb(v),F=new h3(z),ye=new Qv(z,F),R=new nb(z,F,He,ye),$=new ob(z,R,F,He),he=new sb(z,Ne,qe),de=new Yv(_e),ie=new g_(v,Wt,Dt,ke,Ne,ye,de),ae=new F_(v,_e),ne=new v_,Re=new T_(ke),Ce=new Zv(v,Wt,Dt,we,$,p,c),Ee=new C_(v,$,Ne),nt=new U_(z,He,Ne,we),ve=new Xv(z,ke,He),Ge=new ib(z,ke,He),He.programs=ie.programs,v.capabilities=Ne,v.extensions=ke,v.properties=_e,v.renderLists=ne,v.shadowMap=Ee,v.state=we,v.info=He}V();let ue=new kd(v,z);this.xr=ue,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let I=ke.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ke.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(I){I!==void 0&&(N=I,this.setSize(D,B,!1))},this.getSize=function(I){return I.set(D,B)},this.setSize=function(I,Q,K=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=I,B=Q,t.width=Math.floor(I*N),t.height=Math.floor(Q*N),K===!0&&(t.style.width=I+"px",t.style.height=Q+"px"),this.setViewport(0,0,I,Q)},this.getDrawingBufferSize=function(I){return I.set(D*N,B*N).floor()},this.setDrawingBufferSize=function(I,Q,K){D=I,B=Q,N=K,t.width=Math.floor(I*K),t.height=Math.floor(Q*K),this.setViewport(0,0,I,Q)},this.getCurrentViewport=function(I){return I.copy(w)},this.getViewport=function(I){return I.copy(U)},this.setViewport=function(I,Q,K,ee){I.isVector4?U.set(I.x,I.y,I.z,I.w):U.set(I,Q,K,ee),we.viewport(w.copy(U).multiplyScalar(N).round())},this.getScissor=function(I){return I.copy(G)},this.setScissor=function(I,Q,K,ee){I.isVector4?G.set(I.x,I.y,I.z,I.w):G.set(I,Q,K,ee),we.scissor(E.copy(G).multiplyScalar(N).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(I){we.setScissorTest(te=I)},this.setOpaqueSort=function(I){W=I},this.setTransparentSort=function(I){Z=I},this.getClearColor=function(I){return I.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(I=!0,Q=!0,K=!0){let ee=0;if(I){let q=!1;if(L!==null){let ce=L.texture.format;q=ce===uh||ce===hh||ce===ch}if(q){let ce=L.texture.type,xe=ce===Ti||ce===Or||ce===No||ce===Uo||ce===oh||ce===ah,Te=Ce.getClearColor(),Me=Ce.getClearAlpha(),Ve=Te.r,Qe=Te.g,De=Te.b;xe?(y[0]=Ve,y[1]=Qe,y[2]=De,y[3]=Me,z.clearBufferuiv(z.COLOR,0,y)):(g[0]=Ve,g[1]=Qe,g[2]=De,g[3]=Me,z.clearBufferiv(z.COLOR,0,g))}else ee|=z.COLOR_BUFFER_BIT}Q&&(ee|=z.DEPTH_BUFFER_BIT),K&&(ee|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",le,!1),Ce.dispose(),ne.dispose(),Re.dispose(),_e.dispose(),Wt.dispose(),Dt.dispose(),$.dispose(),ye.dispose(),nt.dispose(),ie.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Fi),ue.removeEventListener("sessionend",Np),ss.stop()};function pe(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let I=He.autoReset,Q=Ee.enabled,K=Ee.autoUpdate,ee=Ee.needsUpdate,q=Ee.type;V(),He.autoReset=I,Ee.enabled=Q,Ee.autoUpdate=K,Ee.needsUpdate=ee,Ee.type=q}function le(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function se(I){let Q=I.target;Q.removeEventListener("dispose",se),Ae(Q)}function Ae(I){$e(I),_e.remove(I)}function $e(I){let Q=_e.get(I).programs;Q!==void 0&&(Q.forEach(function(K){ie.releaseProgram(K)}),I.isShaderMaterial&&ie.releaseShaderCache(I))}this.renderBufferDirect=function(I,Q,K,ee,q,ce){Q===null&&(Q=me);let xe=q.isMesh&&q.matrixWorld.determinant()<0,Te=V2(I,Q,K,ee,q);we.setMaterial(ee,xe);let Me=K.index,Ve=1;if(ee.wireframe===!0){if(Me=R.getWireframeAttribute(K),Me===void 0)return;Ve=2}let Qe=K.drawRange,De=K.attributes.position,lt=Qe.start*Ve,Mt=(Qe.start+Qe.count)*Ve;ce!==null&&(lt=Math.max(lt,ce.start*Ve),Mt=Math.min(Mt,(ce.start+ce.count)*Ve)),Me!==null?(lt=Math.max(lt,0),Mt=Math.min(Mt,Me.count)):De!=null&&(lt=Math.max(lt,0),Mt=Math.min(Mt,De.count));let Bt=Mt-lt;if(Bt<0||Bt===1/0)return;ye.setup(q,ee,Te,K,Me);let At,wt=ve;if(Me!==null&&(At=F.get(Me),wt=Ge,wt.setIndex(At)),q.isMesh)ee.wireframe===!0?(we.setLineWidth(ee.wireframeLinewidth*Ye()),wt.setMode(z.LINES)):wt.setMode(z.TRIANGLES);else if(q.isLine){let Fe=ee.linewidth;Fe===void 0&&(Fe=1),we.setLineWidth(Fe*Ye()),q.isLineSegments?wt.setMode(z.LINES):q.isLineLoop?wt.setMode(z.LINE_LOOP):wt.setMode(z.LINE_STRIP)}else q.isPoints?wt.setMode(z.POINTS):q.isSprite&&wt.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)To("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),wt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(ke.get("WEBGL_multi_draw"))wt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Fe=q._multiDrawStarts,Nt=q._multiDrawCounts,pt=q._multiDrawCount,Bn=Me?F.get(Me).bytesPerElement:1,Qs=_e.get(ee).currentProgram.getUniforms();for(let On=0;On<pt;On++)Qs.setValue(z,"_gl_DrawID",On),wt.render(Fe[On]/Bn,Nt[On])}else if(q.isInstancedMesh)wt.renderInstances(lt,Bt,q.count);else if(K.isInstancedBufferGeometry){let Fe=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Nt=Math.min(K.instanceCount,Fe);wt.renderInstances(lt,Bt,Nt)}else wt.render(lt,Bt)};function St(I,Q,K){I.transparent===!0&&I.side===mt&&I.forceSinglePass===!1?(I.side=_n,I.needsUpdate=!0,Il(I,Q,K),I.side=hr,I.needsUpdate=!0,Il(I,Q,K),I.side=mt):Il(I,Q,K)}this.compile=function(I,Q,K=null){K===null&&(K=I),u=Re.get(K),u.init(Q),b.push(u),K.traverseVisible(function(q){q.isLight&&q.layers.test(Q.layers)&&(u.pushLight(q),q.castShadow&&u.pushShadow(q))}),I!==K&&I.traverseVisible(function(q){q.isLight&&q.layers.test(Q.layers)&&(u.pushLight(q),q.castShadow&&u.pushShadow(q))}),u.setupLights();let ee=new Set;return I.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ce=q.material;if(ce)if(Array.isArray(ce))for(let xe=0;xe<ce.length;xe++){let Te=ce[xe];St(Te,K,q),ee.add(Te)}else St(ce,K,q),ee.add(ce)}),u=b.pop(),ee},this.compileAsync=function(I,Q,K=null){let ee=this.compile(I,Q,K);return new Promise(q=>{function ce(){if(ee.forEach(function(xe){_e.get(xe).currentProgram.isReady()&&ee.delete(xe)}),ee.size===0){q(I);return}setTimeout(ce,10)}ke.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let yt=null;function Ki(I){yt&&yt(I)}function Fi(){ss.stop()}function Np(){ss.start()}let ss=new S1;ss.setAnimationLoop(Ki),typeof self<"u"&&ss.setContext(self),this.setAnimationLoop=function(I){yt=I,ue.setAnimationLoop(I),I===null?ss.stop():ss.start()},ue.addEventListener("sessionstart",Fi),ue.addEventListener("sessionend",Np),this.render=function(I,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(Q),Q=ue.getCamera()),I.isScene===!0&&I.onBeforeRender(v,I,Q,L),u=Re.get(I,b.length),u.init(Q),b.push(u),J.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),X.setFromProjectionMatrix(J,vi,Q.reversedDepth),H=this.localClippingEnabled,j=de.init(this.clippingPlanes,H),m=ne.get(I,x.length),m.init(),x.push(m),ue.enabled===!0&&ue.isPresenting===!0){let ce=v.xr.getDepthSensingMesh();ce!==null&&ku(ce,Q,-1/0,v.sortObjects)}ku(I,Q,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(W,Z),Pe=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Pe&&Ce.addToRenderList(m,I),this.info.render.frame++,j===!0&&de.beginShadows();let K=u.state.shadowsArray;Ee.render(K,I,Q),j===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=m.opaque,q=m.transmissive;if(u.setupLights(),Q.isArrayCamera){let ce=Q.cameras;if(q.length>0)for(let xe=0,Te=ce.length;xe<Te;xe++){let Me=ce[xe];Up(ee,q,I,Me)}Pe&&Ce.render(I);for(let xe=0,Te=ce.length;xe<Te;xe++){let Me=ce[xe];Fp(m,I,Me,Me.viewport)}}else q.length>0&&Up(ee,q,I,Q),Pe&&Ce.render(I),Fp(m,I,Q);L!==null&&S===0&&(qe.updateMultisampleRenderTarget(L),qe.updateRenderTargetMipmap(L)),I.isScene===!0&&I.onAfterRender(v,I,Q),ye.resetDefaultState(),_=-1,M=null,b.pop(),b.length>0?(u=b[b.length-1],j===!0&&de.setGlobalState(v.clippingPlanes,u.state.camera)):u=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function ku(I,Q,K,ee){if(I.visible===!1)return;if(I.layers.test(Q.layers)){if(I.isGroup)K=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Q);else if(I.isLight)u.pushLight(I),I.castShadow&&u.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||X.intersectsSprite(I)){ee&&fe.setFromMatrixPosition(I.matrixWorld).applyMatrix4(J);let xe=$.update(I),Te=I.material;Te.visible&&m.push(I,xe,Te,K,fe.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||X.intersectsObject(I))){let xe=$.update(I),Te=I.material;if(ee&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),fe.copy(I.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),fe.copy(xe.boundingSphere.center)),fe.applyMatrix4(I.matrixWorld).applyMatrix4(J)),Array.isArray(Te)){let Me=xe.groups;for(let Ve=0,Qe=Me.length;Ve<Qe;Ve++){let De=Me[Ve],lt=Te[De.materialIndex];lt&&lt.visible&&m.push(I,xe,lt,K,fe.z,De)}}else Te.visible&&m.push(I,xe,Te,K,fe.z,null)}}let ce=I.children;for(let xe=0,Te=ce.length;xe<Te;xe++)ku(ce[xe],Q,K,ee)}function Fp(I,Q,K,ee){let q=I.opaque,ce=I.transmissive,xe=I.transparent;u.setupLightsView(K),j===!0&&de.setGlobalState(v.clippingPlanes,K),ee&&we.viewport(w.copy(ee)),q.length>0&&kl(q,Q,K),ce.length>0&&kl(ce,Q,K),xe.length>0&&kl(xe,Q,K),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function Up(I,Q,K,ee){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[ee.id]===void 0&&(u.state.transmissionRenderTarget[ee.id]=new ti(1,1,{generateMipmaps:!0,type:ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float")?Fo:Ti,minFilter:Vi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));let ce=u.state.transmissionRenderTarget[ee.id],xe=ee.viewport||w;ce.setSize(xe.z*v.transmissionResolutionScale,xe.w*v.transmissionResolutionScale);let Te=v.getRenderTarget(),Me=v.getActiveCubeFace(),Ve=v.getActiveMipmapLevel();v.setRenderTarget(ce),v.getClearColor(P),k=v.getClearAlpha(),k<1&&v.setClearColor(16777215,.5),v.clear(),Pe&&Ce.render(K);let Qe=v.toneMapping;v.toneMapping=gr;let De=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),u.setupLightsView(ee),j===!0&&de.setGlobalState(v.clippingPlanes,ee),kl(I,K,ee),qe.updateMultisampleRenderTarget(ce),qe.updateRenderTargetMipmap(ce),ke.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let Mt=0,Bt=Q.length;Mt<Bt;Mt++){let At=Q[Mt],wt=At.object,Fe=At.geometry,Nt=At.material,pt=At.group;if(Nt.side===mt&&wt.layers.test(ee.layers)){let Bn=Nt.side;Nt.side=_n,Nt.needsUpdate=!0,Bp(wt,K,ee,Fe,Nt,pt),Nt.side=Bn,Nt.needsUpdate=!0,lt=!0}}lt===!0&&(qe.updateMultisampleRenderTarget(ce),qe.updateRenderTargetMipmap(ce))}v.setRenderTarget(Te,Me,Ve),v.setClearColor(P,k),De!==void 0&&(ee.viewport=De),v.toneMapping=Qe}function kl(I,Q,K){let ee=Q.isScene===!0?Q.overrideMaterial:null;for(let q=0,ce=I.length;q<ce;q++){let xe=I[q],Te=xe.object,Me=xe.geometry,Ve=xe.group,Qe=xe.material;Qe.allowOverride===!0&&ee!==null&&(Qe=ee),Te.layers.test(K.layers)&&Bp(Te,Q,K,Me,Qe,Ve)}}function Bp(I,Q,K,ee,q,ce){I.onBeforeRender(v,Q,K,ee,q,ce),I.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),q.onBeforeRender(v,Q,K,ee,I,ce),q.transparent===!0&&q.side===mt&&q.forceSinglePass===!1?(q.side=_n,q.needsUpdate=!0,v.renderBufferDirect(K,Q,ee,q,I,ce),q.side=hr,q.needsUpdate=!0,v.renderBufferDirect(K,Q,ee,q,I,ce),q.side=mt):v.renderBufferDirect(K,Q,ee,q,I,ce),I.onAfterRender(v,Q,K,ee,q,ce)}function Il(I,Q,K){Q.isScene!==!0&&(Q=me);let ee=_e.get(I),q=u.state.lights,ce=u.state.shadowsArray,xe=q.state.version,Te=ie.getParameters(I,q.state,ce,Q,K),Me=ie.getProgramCacheKey(Te),Ve=ee.programs;ee.environment=I.isMeshStandardMaterial?Q.environment:null,ee.fog=Q.fog,ee.envMap=(I.isMeshStandardMaterial?Dt:Wt).get(I.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&I.envMap===null?Q.environmentRotation:I.envMapRotation,Ve===void 0&&(I.addEventListener("dispose",se),Ve=new Map,ee.programs=Ve);let Qe=Ve.get(Me);if(Qe!==void 0){if(ee.currentProgram===Qe&&ee.lightsStateVersion===xe)return zp(I,Te),Qe}else Te.uniforms=ie.getUniforms(I),I.onBeforeCompile(Te,v),Qe=ie.acquireProgram(Te,Me),Ve.set(Me,Qe),ee.uniforms=Te.uniforms;let De=ee.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(De.clippingPlanes=de.uniform),zp(I,Te),ee.needsLights=G2(I),ee.lightsStateVersion=xe,ee.needsLights&&(De.ambientLightColor.value=q.state.ambient,De.lightProbe.value=q.state.probe,De.directionalLights.value=q.state.directional,De.directionalLightShadows.value=q.state.directionalShadow,De.spotLights.value=q.state.spot,De.spotLightShadows.value=q.state.spotShadow,De.rectAreaLights.value=q.state.rectArea,De.ltc_1.value=q.state.rectAreaLTC1,De.ltc_2.value=q.state.rectAreaLTC2,De.pointLights.value=q.state.point,De.pointLightShadows.value=q.state.pointShadow,De.hemisphereLights.value=q.state.hemi,De.directionalShadowMap.value=q.state.directionalShadowMap,De.directionalShadowMatrix.value=q.state.directionalShadowMatrix,De.spotShadowMap.value=q.state.spotShadowMap,De.spotLightMatrix.value=q.state.spotLightMatrix,De.spotLightMap.value=q.state.spotLightMap,De.pointShadowMap.value=q.state.pointShadowMap,De.pointShadowMatrix.value=q.state.pointShadowMatrix),ee.currentProgram=Qe,ee.uniformsList=null,Qe}function Op(I){if(I.uniformsList===null){let Q=I.currentProgram.getUniforms();I.uniformsList=Ho.seqWithValue(Q.seq,I.uniforms)}return I.uniformsList}function zp(I,Q){let K=_e.get(I);K.outputColorSpace=Q.outputColorSpace,K.batching=Q.batching,K.batchingColor=Q.batchingColor,K.instancing=Q.instancing,K.instancingColor=Q.instancingColor,K.instancingMorph=Q.instancingMorph,K.skinning=Q.skinning,K.morphTargets=Q.morphTargets,K.morphNormals=Q.morphNormals,K.morphColors=Q.morphColors,K.morphTargetsCount=Q.morphTargetsCount,K.numClippingPlanes=Q.numClippingPlanes,K.numIntersection=Q.numClipIntersection,K.vertexAlphas=Q.vertexAlphas,K.vertexTangents=Q.vertexTangents,K.toneMapping=Q.toneMapping}function V2(I,Q,K,ee,q){Q.isScene!==!0&&(Q=me),qe.resetTextureUnits();let ce=Q.fog,xe=ee.isMeshStandardMaterial?Q.environment:null,Te=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:xs,Me=(ee.isMeshStandardMaterial?Dt:Wt).get(ee.envMap||xe),Ve=ee.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Qe=!!K.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),De=!!K.morphAttributes.position,lt=!!K.morphAttributes.normal,Mt=!!K.morphAttributes.color,Bt=gr;ee.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Bt=v.toneMapping);let At=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,wt=At!==void 0?At.length:0,Fe=_e.get(ee),Nt=u.state.lights;if(j===!0&&(H===!0||I!==M)){let pn=I===M&&ee.id===_;de.setState(ee,I,pn)}let pt=!1;ee.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==Nt.state.version||Fe.outputColorSpace!==Te||q.isBatchedMesh&&Fe.batching===!1||!q.isBatchedMesh&&Fe.batching===!0||q.isBatchedMesh&&Fe.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Fe.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Fe.instancing===!1||!q.isInstancedMesh&&Fe.instancing===!0||q.isSkinnedMesh&&Fe.skinning===!1||!q.isSkinnedMesh&&Fe.skinning===!0||q.isInstancedMesh&&Fe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Fe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Fe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Fe.instancingMorph===!1&&q.morphTexture!==null||Fe.envMap!==Me||ee.fog===!0&&Fe.fog!==ce||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==de.numPlanes||Fe.numIntersection!==de.numIntersection)||Fe.vertexAlphas!==Ve||Fe.vertexTangents!==Qe||Fe.morphTargets!==De||Fe.morphNormals!==lt||Fe.morphColors!==Mt||Fe.toneMapping!==Bt||Fe.morphTargetsCount!==wt)&&(pt=!0):(pt=!0,Fe.__version=ee.version);let Bn=Fe.currentProgram;pt===!0&&(Bn=Il(ee,Q,q));let Qs=!1,On=!1,ga=!1,Ft=Bn.getUniforms(),$n=Fe.uniforms;if(we.useProgram(Bn.program)&&(Qs=!0,On=!0,ga=!0),ee.id!==_&&(_=ee.id,On=!0),Qs||M!==I){we.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ft.setValue(z,"projectionMatrix",I.projectionMatrix),Ft.setValue(z,"viewMatrix",I.matrixWorldInverse);let Pn=Ft.map.cameraPosition;Pn!==void 0&&Pn.setValue(z,oe.setFromMatrixPosition(I.matrixWorld)),Ne.logarithmicDepthBuffer&&Ft.setValue(z,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Ft.setValue(z,"isOrthographic",I.isOrthographicCamera===!0),M!==I&&(M=I,On=!0,ga=!0)}if(q.isSkinnedMesh){Ft.setOptional(z,q,"bindMatrix"),Ft.setOptional(z,q,"bindMatrixInverse");let pn=q.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Ft.setValue(z,"boneTexture",pn.boneTexture,qe))}q.isBatchedMesh&&(Ft.setOptional(z,q,"batchingTexture"),Ft.setValue(z,"batchingTexture",q._matricesTexture,qe),Ft.setOptional(z,q,"batchingIdTexture"),Ft.setValue(z,"batchingIdTexture",q._indirectTexture,qe),Ft.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&Ft.setValue(z,"batchingColorTexture",q._colorsTexture,qe));let jn=K.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&he.update(q,K,Bn),(On||Fe.receiveShadow!==q.receiveShadow)&&(Fe.receiveShadow=q.receiveShadow,Ft.setValue(z,"receiveShadow",q.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&($n.envMap.value=Me,$n.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&Q.environment!==null&&($n.envMapIntensity.value=Q.environmentIntensity),On&&(Ft.setValue(z,"toneMappingExposure",v.toneMappingExposure),Fe.needsLights&&H2($n,ga),ce&&ee.fog===!0&&ae.refreshFogUniforms($n,ce),ae.refreshMaterialUniforms($n,ee,N,B,u.state.transmissionRenderTarget[I.id]),Ho.upload(z,Op(Fe),$n,qe)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Ho.upload(z,Op(Fe),$n,qe),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Ft.setValue(z,"center",q.center),Ft.setValue(z,"modelViewMatrix",q.modelViewMatrix),Ft.setValue(z,"normalMatrix",q.normalMatrix),Ft.setValue(z,"modelMatrix",q.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let pn=ee.uniformsGroups;for(let Pn=0,Iu=pn.length;Pn<Iu;Pn++){let os=pn[Pn];nt.update(os,Bn),nt.bind(os,Bn)}}return Bn}function H2(I,Q){I.ambientLightColor.needsUpdate=Q,I.lightProbe.needsUpdate=Q,I.directionalLights.needsUpdate=Q,I.directionalLightShadows.needsUpdate=Q,I.pointLights.needsUpdate=Q,I.pointLightShadows.needsUpdate=Q,I.spotLights.needsUpdate=Q,I.spotLightShadows.needsUpdate=Q,I.rectAreaLights.needsUpdate=Q,I.hemisphereLights.needsUpdate=Q}function G2(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(I,Q,K){let ee=_e.get(I);ee.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),_e.get(I.texture).__webglTexture=Q,_e.get(I.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:K,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Q){let K=_e.get(I);K.__webglFramebuffer=Q,K.__useDefaultFramebuffer=Q===void 0};let W2=z.createFramebuffer();this.setRenderTarget=function(I,Q=0,K=0){L=I,A=Q,S=K;let ee=!0,q=null,ce=!1,xe=!1;if(I){let Me=_e.get(I);if(Me.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(z.FRAMEBUFFER,null),ee=!1;else if(Me.__webglFramebuffer===void 0)qe.setupRenderTarget(I);else if(Me.__hasExternalTextures)qe.rebindTextures(I,_e.get(I.texture).__webglTexture,_e.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let De=I.depthTexture;if(Me.__boundDepthTexture!==De){if(De!==null&&_e.has(De)&&(I.width!==De.image.width||I.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(I)}}let Ve=I.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(xe=!0);let Qe=_e.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Qe[Q])?q=Qe[Q][K]:q=Qe[Q],ce=!0):I.samples>0&&qe.useMultisampledRTT(I)===!1?q=_e.get(I).__webglMultisampledFramebuffer:Array.isArray(Qe)?q=Qe[K]:q=Qe,w.copy(I.viewport),E.copy(I.scissor),C=I.scissorTest}else w.copy(U).multiplyScalar(N).floor(),E.copy(G).multiplyScalar(N).floor(),C=te;if(K!==0&&(q=W2),we.bindFramebuffer(z.FRAMEBUFFER,q)&&ee&&we.drawBuffers(I,q),we.viewport(w),we.scissor(E),we.setScissorTest(C),ce){let Me=_e.get(I.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me.__webglTexture,K)}else if(xe){let Me=Q;for(let Ve=0;Ve<I.textures.length;Ve++){let Qe=_e.get(I.textures[Ve]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ve,Qe.__webglTexture,K,Me)}}else if(I!==null&&K!==0){let Me=_e.get(I.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Me.__webglTexture,K)}_=-1},this.readRenderTargetPixels=function(I,Q,K,ee,q,ce,xe,Te=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=_e.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&xe!==void 0&&(Me=Me[xe]),Me){we.bindFramebuffer(z.FRAMEBUFFER,Me);try{let Ve=I.textures[Te],Qe=Ve.format,De=Ve.type;if(!Ne.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=I.width-ee&&K>=0&&K<=I.height-q&&(I.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Te),z.readPixels(Q,K,ee,q,Le.convert(Qe),Le.convert(De),ce))}finally{let Ve=L!==null?_e.get(L).__webglFramebuffer:null;we.bindFramebuffer(z.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(I,Q,K,ee,q,ce,xe,Te=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=_e.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&xe!==void 0&&(Me=Me[xe]),Me)if(Q>=0&&Q<=I.width-ee&&K>=0&&K<=I.height-q){we.bindFramebuffer(z.FRAMEBUFFER,Me);let Ve=I.textures[Te],Qe=Ve.format,De=Ve.type;if(!Ne.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,lt),z.bufferData(z.PIXEL_PACK_BUFFER,ce.byteLength,z.STREAM_READ),I.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Te),z.readPixels(Q,K,ee,q,Le.convert(Qe),Le.convert(De),0);let Mt=L!==null?_e.get(L).__webglFramebuffer:null;we.bindFramebuffer(z.FRAMEBUFFER,Mt);let Bt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await $0(z,Bt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,lt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ce),z.deleteBuffer(lt),z.deleteSync(Bt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,Q=null,K=0){let ee=Math.pow(2,-K),q=Math.floor(I.image.width*ee),ce=Math.floor(I.image.height*ee),xe=Q!==null?Q.x:0,Te=Q!==null?Q.y:0;qe.setTexture2D(I,0),z.copyTexSubImage2D(z.TEXTURE_2D,K,0,0,xe,Te,q,ce),we.unbindTexture()};let Z2=z.createFramebuffer(),Q2=z.createFramebuffer();this.copyTextureToTexture=function(I,Q,K=null,ee=null,q=0,ce=null){ce===null&&(q!==0?(To("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=q,q=0):ce=0);let xe,Te,Me,Ve,Qe,De,lt,Mt,Bt,At=I.isCompressedTexture?I.mipmaps[ce]:I.image;if(K!==null)xe=K.max.x-K.min.x,Te=K.max.y-K.min.y,Me=K.isBox3?K.max.z-K.min.z:1,Ve=K.min.x,Qe=K.min.y,De=K.isBox3?K.min.z:0;else{let jn=Math.pow(2,-q);xe=Math.floor(At.width*jn),Te=Math.floor(At.height*jn),I.isDataArrayTexture?Me=At.depth:I.isData3DTexture?Me=Math.floor(At.depth*jn):Me=1,Ve=0,Qe=0,De=0}ee!==null?(lt=ee.x,Mt=ee.y,Bt=ee.z):(lt=0,Mt=0,Bt=0);let wt=Le.convert(Q.format),Fe=Le.convert(Q.type),Nt;Q.isData3DTexture?(qe.setTexture3D(Q,0),Nt=z.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(qe.setTexture2DArray(Q,0),Nt=z.TEXTURE_2D_ARRAY):(qe.setTexture2D(Q,0),Nt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Q.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,Q.unpackAlignment);let pt=z.getParameter(z.UNPACK_ROW_LENGTH),Bn=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Qs=z.getParameter(z.UNPACK_SKIP_PIXELS),On=z.getParameter(z.UNPACK_SKIP_ROWS),ga=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,At.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,At.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Ve),z.pixelStorei(z.UNPACK_SKIP_ROWS,Qe),z.pixelStorei(z.UNPACK_SKIP_IMAGES,De);let Ft=I.isDataArrayTexture||I.isData3DTexture,$n=Q.isDataArrayTexture||Q.isData3DTexture;if(I.isDepthTexture){let jn=_e.get(I),pn=_e.get(Q),Pn=_e.get(jn.__renderTarget),Iu=_e.get(pn.__renderTarget);we.bindFramebuffer(z.READ_FRAMEBUFFER,Pn.__webglFramebuffer),we.bindFramebuffer(z.DRAW_FRAMEBUFFER,Iu.__webglFramebuffer);for(let os=0;os<Me;os++)Ft&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,_e.get(I).__webglTexture,q,De+os),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,_e.get(Q).__webglTexture,ce,Bt+os)),z.blitFramebuffer(Ve,Qe,xe,Te,lt,Mt,xe,Te,z.DEPTH_BUFFER_BIT,z.NEAREST);we.bindFramebuffer(z.READ_FRAMEBUFFER,null),we.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||I.isRenderTargetTexture||_e.has(I)){let jn=_e.get(I),pn=_e.get(Q);we.bindFramebuffer(z.READ_FRAMEBUFFER,Z2),we.bindFramebuffer(z.DRAW_FRAMEBUFFER,Q2);for(let Pn=0;Pn<Me;Pn++)Ft?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,jn.__webglTexture,q,De+Pn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,jn.__webglTexture,q),$n?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,pn.__webglTexture,ce,Bt+Pn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,pn.__webglTexture,ce),q!==0?z.blitFramebuffer(Ve,Qe,xe,Te,lt,Mt,xe,Te,z.COLOR_BUFFER_BIT,z.NEAREST):$n?z.copyTexSubImage3D(Nt,ce,lt,Mt,Bt+Pn,Ve,Qe,xe,Te):z.copyTexSubImage2D(Nt,ce,lt,Mt,Ve,Qe,xe,Te);we.bindFramebuffer(z.READ_FRAMEBUFFER,null),we.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else $n?I.isDataTexture||I.isData3DTexture?z.texSubImage3D(Nt,ce,lt,Mt,Bt,xe,Te,Me,wt,Fe,At.data):Q.isCompressedArrayTexture?z.compressedTexSubImage3D(Nt,ce,lt,Mt,Bt,xe,Te,Me,wt,At.data):z.texSubImage3D(Nt,ce,lt,Mt,Bt,xe,Te,Me,wt,Fe,At):I.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ce,lt,Mt,xe,Te,wt,Fe,At.data):I.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ce,lt,Mt,At.width,At.height,wt,At.data):z.texSubImage2D(z.TEXTURE_2D,ce,lt,Mt,xe,Te,wt,Fe,At);z.pixelStorei(z.UNPACK_ROW_LENGTH,pt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Bn),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Qs),z.pixelStorei(z.UNPACK_SKIP_ROWS,On),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ga),ce===0&&Q.generateMipmaps&&z.generateMipmap(Nt),we.unbindTexture()},this.initRenderTarget=function(I){_e.get(I).__webglFramebuffer===void 0&&qe.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?qe.setTextureCube(I,0):I.isData3DTexture?qe.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?qe.setTexture2DArray(I,0):qe.setTexture2D(I,0),we.unbindTexture()},this.resetState=function(){A=0,S=0,L=null,we.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}}});function dl(n,e){let t=Ls(n.length-2,Math.floor(e)),i=e-t,r=n[Sn(0,t-1)],s=n[t],o=n[t+1],a=n[Ls(n.length-1,t+2)];return s.map((c,l)=>{let h=(o[l]-r[l])*.42,f=(a[l]-c)*.42,d=o[l]-c;return c+i*(h+i*(3*d-2*h-f+i*(h+f-2*d)))})}function Ud(){let n=[],e=[],t=[],i=(o,a,c,l)=>{n.push(o,a,c),e.push(l.r,l.g,l.b)};function r(o,a,c,l=!1){let h=n.length/3;a.forEach((d,p)=>{let y=h+p*o;for(let g=0;g<o;g++){if(c(d,g*Zo/o,i),!p)continue;let m=y+g,u=y+(g+1)%o;l?t.push(m-o,m,u,u,u-o,m-o):t.push(m-o,u-o,u,u,m,m-o)}});let f=n.length/3-o;for(let d=1;d<o-1;d++)l?t.push(h,h+d,h+d+1,f,f+d+1,f+d):t.push(h,h+d+1,h+d,f,f+d,f+d+1)}function s(o,a,c,l){let h=new ht;h.setAttribute("position",new Ue(n,3)),h.setAttribute("color",new Ue(e,3)),h.setIndex(t),h.translate(-c[0],-c[1],-c[2]),h.computeVertexNormals();let f=new ze(h,l);return f.name=o,f.position.set(...c),a.add(f),f}return{sweep:r,mesh:s}}function Qh(n,e){return Array.from({length:(n.length-1)*e+1},(t,i)=>i/e)}function H_(n,e,t){let i=[[-1.72,1.74,-1.72,1.7,.024,1.2],[-1.53,2.16,-1.55,1.27,.49,1.2],[-1.17,2.45,-1.25,1.1,.73,1.23],[-.74,2.61,-.81,1.03,.88,1.26],[-.27,2.58,-.36,1.07,.85,1.23],[.16,2.5,.29,1.02,.8,1.22],[.54,2.48,.87,.95,.84,1.21],[.87,2.5,1.48,1.01,.93,1.16],[1.05,2.62,2.05,1.26,.91,1.04],[1.09,2.79,2.45,1.71,.8,.95],[1.08,3.01,2.48,2.3,.68,.89],[1.04,3.32,2.2,2.84,.565,.84],[1.09,3.63,2.13,3.29,.505,.84],[1.24,3.86,2.19,3.67,.47,.84],[1.43,4.02,2.1,3.93,.35,.81],[1.79,4.12,1.84,4.12,.025,.79]],r=e?24:40,s=e?5:8,o=Qh(i,e?2:3),a=[5.2,6.62,7.96,9.13,10.18,11.11,12.01,12.84];for(let l of a)o.push(l-.038,l,l+.075);o.sort((l,h)=>l-h);let c=Ud();return c.sweep(r,o,(l,h,f)=>{let d=Math.round(h/Zo*r),p=Ls(d,r-d),y=dl(i,l)[5],g=p<=s,m=(d>r/2?-1:1)*(g?p*y/s:y+.018+(Cs-y-.018)*(p-s-1)/(r/2-s-1)),u=xr(m),x=wn(m),b=Mn((l-3)/4)*Mn((14-l)/2)*Sn(0,u),[v,T,A,S,L]=dl(i,l-.33*b),_=1,M=fl.clone().lerp(Fd,.18+.2*Sn(0,1-u)*.3);if(g){let E=a.reduce((P,k)=>Ls(P,Wo(l-k)),1),C=Mn(1-E/.106)*(.22+.09*Wo(x));_-=C*.046,M.copy(z_).lerp(P1,C+.1*x*x)}else M.lerp(Nd,.17+.23*Sn(0,u)),M.multiplyScalar(1-.14*R1(-((l-5)**2)/9)*Wo(x));let w=.5+.5*u*_;f(v+(A-v)*w,T+(S-T)*w,L*x*_,M)},!0),c.mesh("Breast and neck",n,[0,1.94,0],t)}function L1(n,e,t,i,r){let s=t>0,o=e?1.703:-.415,a=e?2.048:1.89,c=(e?.754:.675)*t,l=e?s?1.264:1.613:s?-1.12:-.79,h=e?1.1:.936,f=(e?.969:.874)*t,d=e?s?1.494:1.91:s?-1.245:-.78,p=.327,y=(e?1.014:.963)*t,g=e?1:.92,m=(e?"Front":"Hind")+(s?" R ":" L "),u=i?1:2;function x(D,B){let N=Ud();return N.sweep(i?12:18,Qh(D,u),(W,Z,U)=>{let[G,te,X,j,H,J=0]=dl(D,W),oe=xr(Z),fe=wn(Z),me=W/(D.length-1),Pe=fl.clone().lerp(Nd,.08+.12*xr((me-.37)*Cs)),Ye=B==="arm"?.08+.12*Sn(0,-fe*t)+.35*Mn((me-.62)/.38):.08+.3*Mn(1-me*4)+.07*Mn((me-.74)*4);Pe.lerp(Fd,Ye),U(G+oe*Sn(.003,j),te+J*oe,X+fe*Sn(.003,H),Pe)}),N}let b=x(e?[[o-.075,a+.432,c,.014,.014,0],[o-.051,a+.382,c,.21,.19,0],[o-.024,a+.29,c,.389,.349,0],[o-.008,a+.11,c,.485,.44,.024],[o,a-.11,c+t*.034,.527,.466,.044],[o+(l-o)*.247,a-.341,c+t*.081,.495,.42,.068],[o+(l-o)*.743,h+.316,f-t*.062,.397,.37,.071],[l+.016,h+.095,f,.404,.381,.038],[l,h-.061,f,.346,.353,0],[l,h-.22,f,.228,.244,0],[l,h-.299,f,.015,.015,0]]:[[o,a+.507,c,.013,.016,0],[o,a+.448,c,.29,.263,.035],[o,a+.295,c,.525,.407,.094],[o,a+.061,c,.64,.494,.15],[o-.069,a-.226,c+t*.083,.648,.528,.175],[o+(l-o)*.389,a-.52,c+t*.144,.619,.508,.158],[o+(l-o)*.594,h+.213,f+t*.048,.516,.452,.156],[l+.181,h+.042,f+t*.027,.408,.388,.104],[l+.108,h-.128,f+t*.011,.283,.284,.053],[l,h-.216,f,.013,.014,0]],"arm").mesh(m+"upper",n,[o,a,c],r),v=d-(e?.115:.089),T=x([[l,h+.32,f,.015,.013,0],[l,h+.264,f,.2*g,.2*g,0],[l,h+.156,f,.343*g,.333*g,0],[l,h-.005,f,.391*g,.391*g,0],[l+(v-l)*.265,h-.148,f+(y-f)*.32,.411*g,.407*g,0],[l+(v-l)*.706,p+.263,f+(y-f)*.712,.407*g,.395*g,0],[v,p+.091,y,.394*g,.409*g,0],[v,p-.044,y,.371*g,.372*g,0],[v,p-.162,y,.305*g,.322*g,0],[v,p-.216,y,.012,.012,0]],"shin").mesh(m+"shank",b,[l,h,f],r);T.position.sub(b.position);let A=Ud(),S=[[-.052,.603,.015,.017],[-.049,.573,.241,.294],[-.011,.508,.418,.432],[.019,.407,.501,.508],[.051,.274,.558,.596],[.074,.151,.584,.631],[.074,.061,.556,.612],[.066,.013,.506,.553],[.064,.007,.13,.133]];A.sweep(i?24:44,Qh(S,u),(D,B,N)=>{let[W,Z,U,G]=dl(S,D),te=wn(B),X=xr(B),j=R1(-(((Wo(te)-.351)/.111)**2))*Mn(X*2)*Mn((D-1)*.71)*Mn((7.9-D)/2.4),H=fl.clone().lerp(Fd,.11+j*.84+.39*Mn((D-5)/2));H.lerp(Nd,.09*(1-j)),N(d+(W+U*X-.129*j)*g,Z*g*(1-.235*j),y+G*te*g,H)});let L=[[.004,.323,.01,.012],[.01,.294,.089,.086],[.022,.236,.148,.122],[.056,.163,.173,.139],[.112,.091,.165,.121],[.181,.034,.126,.076],[.237,.008,.076,.039],[.251,.005,.009,.007]];for(let D of[-1,0,1])A.sweep(i?8:12,Qh(L,u),(B,N,W)=>{let[Z,U,G,te]=dl(L,B),X=D?1.075:1.211,j=(Z+G*xr(N))*X,H=V_.clone().lerp(P1,.06+.38*Mn(-xr(N))+.17*Mn((B-4)/2));W(d+g*((D?.348:.484)+j),U*g*X-52e-5,y+g*(D*(.377+.206*j)+te*wn(N)*X),H)});let _=A.mesh(m+"paw",T,[d,p,y],r);_.position.sub(new O(l,h,f)),_.rotation.order="ZYX",_.rotation.y=-(e?.311:.384)*t;let M=new O(0,1,0);for(let D of[b,T,_]){let{normal:B,position:N,color:W}=D.geometry.attributes,Z=new O,U=new O,G=new O,te=new re,X=D===b?[o,a,c]:D===T?[l,h,f]:[d,p,y];for(let j=0;j<N.count;j++){Z.fromBufferAttribute(N,j),D===_&&Z.applyAxisAngle(M,_.rotation.y);let H=Z.x+X[0],J=Z.y+X[1],oe=Z.z+X[2];U.fromBufferAttribute(B,j),te.fromBufferAttribute(W,j);let fe=Mn(1-Sn(0,Wo(J-h)-.11)/.28),me=Mn(1-Sn(0,Wo(J-p-.054)-.068)/.195);if(fe>0&&(G.set(H-l,e?-.061:-(H-l)*.32,oe-f).normalize(),U.lerp(G,fe*.983).normalize(),te.lerp(fl,fe*.93)),me>0&&W.getY(j)<.4){let Pe=me*Mn((.496-(H-d))/.29);G.set(H-v,.065+Sn(0,H-v-.14)*.55,oe-y).normalize(),D===_&&G.applyAxisAngle(M,-_.rotation.y),U.lerp(G,Pe*.99).normalize(),te.lerp(fl,Pe*.934)}B.setXYZ(j,U.x,U.y,U.z),W.setXYZ(j,te.r,te.g,te.b)}}let w=Dd(l-o,h-a),E=Dd(d-l,p-h),C=Zh(h-a,l-o),P=Zh(p-h,d-l);function k(D,B,N){let W=(N+(s?0:.5)+(e?0:.5))*Zo,Z=wn(W),U=0,G=0,te=0,X=0;D==="walk"?(U=-.307*xr(W),G=.241*Sn(0,Z)**1.6,te=-.23*Sn(0,Z)**2*xr(W),X=.027*wn(W*2)):D==="flight"?(U=e?-.34:-.46,G=(e?.55:.49)+.068*wn(W),te=-.53+.092*Z):D==="strike"?(X=-.109*wn(Cs*N)**2,e&&s&&(G=.23*wn(Cs*N)**4,U=.204*wn(Cs*N)**4)):X=(e?.021:.009)*wn(B*Zo/3);let j=d+U-o,H=w+E-.006;b.position.y=Ls(a+X,p+G+Math.sqrt(Sn(.01,H*H-j*j)));let J=p+G-b.position.y,oe=Dd(j,J),fe=Zh(J,j)-B_(Sn(-1,Ls(1,(w**2+oe**2-E**2)/(2*w*oe)))),me=Zh(J-w*wn(fe),j-w*xr(fe));b.rotation.z=fe-C,T.rotation.z=me-P-b.rotation.z,_.rotation.z=te-(me-P)}return k}function k1(n,e){let t=new Qt({vertexColors:!0,roughness:.61,side:mt}),i=H_(n,e,t),r=[-1,1].flatMap(o=>[L1(n,!0,o,e,t),L1(n,!1,o,e,t)]),s=new Rt;return s.name="Neck joint",s.position.set(1.69,3.55-1.94,0),i.add(s),{anchor:s,pose(o,a,c){let l=wn(a*Zo/3),h=o==="strike"?wn(Cs*c)**2:0,f=o==="idle"?l:0;i.scale.set(1+.003*f,1+.01*f-.013*h,1+.016*f),i.position.y=1.94-.057*h+(o==="walk"?.027*wn(c*Zo*2):0);for(let d of r)d(o,a,c)}}}var wn,xr,Cs,Ls,Sn,Wo,R1,Dd,Zh,B_,Zo,O_,Mn,fl,Nd,Fd,z_,P1,V_,I1=Ie(()=>{en();({sin:wn,cos:xr,PI:Cs,min:Ls,max:Sn,abs:Wo,exp:R1,hypot:Dd,atan2:Zh,acos:B_}=Math),Zo=Cs*2,O_=n=>Sn(0,Ls(1,n)),Mn=n=>(n=O_(n),n*n*(3-2*n)),fl=new re(14434352),Nd=new re(15882547),Fd=new re(11413296),z_=new re(16764551),P1=new re(14583614),V_=new re(16770220)});function W_(n){let e=[],t=[],i=[],r=(g,m)=>{let u=e.length/3;return e.push(g.x-Xo[0],g.y-Xo[1],g.z-Xo[2]),t.push(m.r,m.g,m.b),u};function s(g,m,u,x){i.push(g,m,u,g,u,x)}function o(g,m,u,x=!1){let b=new O(0,0,1),v=0;for(let T=0;T<g.length;T++){let A=(g[T+1]||g[T]).clone().sub(g[T-1]||g[T]).normalize(),S=new O().crossVectors(b,A).normalize();b.crossVectors(A,S).normalize();let L=m[T],_=e.length/3;for(let M=0;M<u;M++){let w=2*Qo*M/u,E=S.clone().multiplyScalar(Vd(w)).addScaledVector(b,Wi(w)),C=g[T].clone().addScaledVector(E,L),P=Math.max(0,E.y*.78+E.z*.62),k=Gi.red.clone().lerp(Gi.rim,x?.04:Math.max(0,.33-E.y*.46));if(k.lerp(Gi.sun,Ei(P,2)*.49),x&&k.lerp(Gi.accent,.58*Ei(T/(g.length-1),1.25)),r(C,k),T){let D=(M+1)%u;s(v+M,v+D,_+D,_+M)}}if(!T||T===g.length-1){let M=r(g[T],Gi.red);for(let w=0;w<u;w++){let E=_+w,C=_+(w+1)%u;T?i.push(M,E,C):i.push(M,C,E)}}v=_}}function a(g,m,u,x,b){let v=n?11:20,T=b===2?n?4:7:n?9:15,A=[];for(let _ of[1,-1]){let M=[];for(let w=0;w<=v;w++){let E=[],C=.052+.948*(w/v),P=g(C),k=m(C);for(let D=0;D<=T;D++){let B=D/T,N=4*B*(1-B),W=u*N*C*C*C,Z=P.clone().lerp(k,B);Z.y+=W,Z.z+=x*N*C*(1.36-C)+_*(.006+.016*N*Wi(Qo*C));let U=b===0?1:b===1?.93:.56,G=(1-Ei(1-B,6)*.78)*(1-Ei(B,7)*.56),te=U*G,X=Gi.rim.clone().lerp(Gi.rose,.23+.76*te);if(X.lerp(Gi.glow,Math.min(1,te*Ei(C,1.12)*1.4)),X.lerp(Gi.haze,Math.min(1,U*Ei(C,4))*.92),X.lerp(Gi.gold,U*Ei(C,19)*.9),X.multiplyScalar(1+.82*U*Ei(C,1.42)+.3*N*C),_<0&&X.multiplyScalar(.91),E.push(r(Z,X)),w&&D){let j=M[w-1];_===1?s(j[D-1],E[D-1],E[D],j[D]):s(j[D-1],j[D],E[D],E[D-1])}}M.push(E)}A.push(M)}let[S,L]=A;for(let _=0;_<T;_++)s(S[v][_+1],S[v][_],L[v][_],L[v][_+1]),s(S[0][_],S[0][_+1],L[0][_+1],L[0][_]);for(let _=0;_<v;_++)s(S[_+1][0],S[_][0],L[_][0],L[_+1][0]),s(S[_][T],S[_+1][T],L[_+1][T],L[_][T])}a(Bd,Od,.403,.26,0),a(Od,D1,.297,.228,1),a(D1,zd,.052,.144,2);let c=n?12:21,l=[],h=[];for(let g=c;g>=1;g--){let m=g/c,u=.88*m+.12;l.push(zd(u)),h.push(.139+.066*u*u)}let f=new ko(zd(.12),ii([.699,3.674,1.016]),ii([.645,3.597,1.033]),Bd(.118)),d=n?8:14;for(let g=0;g<=d;g++)l.push(f.getPoint(g/d)),h.push(.139-.009*g/d+.004*Wi(Qo*g/d));for(let g=1;g<=c;g++){let m=.118+.882*g/c;l.push(Bd(m)),h.push(.008+.137*Ei(1-m,.77))}o(l,h,n?9:16);let p=Array.from({length:c+1},(g,m)=>m/c);o(p.map(Od),p.map(g=>.01+.05*Ei(1-g,.8)),n?6:10,!0);let y=new ht;return y.setAttribute("position",new Ue(e,3)),y.setAttribute("color",new Ue(t,3)),y.setIndex(i),y.computeVertexNormals(),y}function N1(n,e=!1){let t=W_(e),i=new Qt({vertexColors:!0,side:mt,roughness:.57}),r=[1,-1].map(o=>{let a=o>0?t:t.clone().scale(1,1,-1);if(o<0){let l=a.index.array;for(let h=0;h<l.length;h+=3){let f=l[h];l[h]=l[h+1],l[h+1]=f}}let c=new ze(a,i);return c.name=o>0?"Right wing":"Left wing",c.position.set(Xo[0],Xo[1],o*Xo[2]),n.add(c),c});function s(o,a,c){let l=2*Qo*c,h=0,f=0,d=0;if(o==="flight")h=.82+.09*Vd(l),f=.155+.655*Wi(l-.3),d=-.17+.1*Vd(l+.38);else if(o==="strike"){let p=Ei(Wi(Qo*c),2);h=.54*p,f=p*(.18+.34*Wi(l-2.4)),d=-.11*p}else if(o==="walk")h=.042+.026*Wi(2*l),f=.066*Wi(2*l-.3),d=.035*Wi(2*l);else{let p=Wi(a*2*Qo/3);h=.028*p,f=.041*p,d=-.022*p}r.forEach((p,y)=>{let g=y?-1:1;p.rotation.set(g*f,g*h,d,"XYZ")})}return{pose:s}}var Qo,Wi,Vd,Ei,ii,Hd,Xo,Xh,Bd,Od,D1,G_,zd,Gi,F1=Ie(()=>{en();({PI:Qo,sin:Wi,cos:Vd,pow:Ei}=Math),ii=n=>new O(...n),Hd=(n,e,t,i)=>{let r=new ko(ii(n),ii(e),ii(t),ii(i));return s=>r.getPoint(s)},Xo=[1.08,2.24,.68],Xh=[.65,3.58,1.02],Bd=Hd(Xh,[-.13,3.62,1.19],[-1.55,2.9,1.44],[-1.71,1.925,1.32]),Od=Hd(Xh,[.13,3.2,1.26],[-.38,2.39,1.39],[-.47,1.76,1.27]),D1=Hd(Xh,[.46,3.14,1.02],[.34,2.4,1.04],[.69,2,.92]),G_=new It([ii(Xh),ii([.527,3.25,1.025]),ii([.535,2.89,1]),ii([.622,2.73,.96]),ii([1.075,2.45,.795]),ii([1.236,2.085,.476])],!1,"catmullrom",.4),zd=n=>G_.getPoint(n),Gi={red:new re("#bd2e33"),sun:new re("#f45d36"),rim:new re("#851e2e"),rose:new re("#db482b"),accent:new re("#f57436"),glow:new re("#ffb23e"),haze:new re("#ffcc66"),gold:new re("#ffdf86")}});function Gd(n,e){let t=Hr(n.length-2,Math.floor(e)),i=e-t;return n[t].map((r,s)=>{let o=n[Zi(0,t-1)][s],a=n[t+1][s],c=n[Hr(n.length-1,t+2)][s];return r+i*.5*(a-o+i*(2*o-5*r+4*a-c+i*(3*(r-a)+c-o)))})}function Wd(n,e,t,i,r){let s=new ht,o=[],a=[],c=[];for(let h=0;h<=e;h++)for(let f=0;f<t;f++){let[d,p]=r(h/e,f);if(o.push(d.x,d.y,d.z),a.push(p.r,p.g,p.b),h){let y=(h-1)*t+f,g=(h-1)*t+(f+1)%t;c.push(y,g,y+t,g,g+t,y+t)}}for(let h of[0,e*t]){let f=o.length/3,d=new O,p=new O;for(let y=0;y<t;y++){d.add(new O().fromArray(o,(h+y)*3)),p.add(new O().fromArray(a,(h+y)*3));let g=h+y,m=h+(y+1)%t;h?c.push(f,g,m):c.push(f,m,g)}o.push(...d.divideScalar(t).toArray()),a.push(...p.divideScalar(t).toArray())}s.setAttribute("position",new Ue(o,3)),s.setAttribute("color",new Ue(a,3)),s.setIndex(c),s.computeVertexNormals();let l=new ze(s,i);return l.name=n,l}function B1(n,e=!1){let t=new Qt({vertexColors:!0,roughness:.63,side:mt}),i=new rn({vertexColors:!0,side:mt,toneMapped:!1}),r=new Lt;r.name="Tail swivel",r.position.set(-1.21,1.68,0),n.add(r);let s=e?16:26,o=e?5:8,a=new It(Zd.map(v=>new O(v[0],v[1],v[2])),!1,"catmullrom",.5),c=Wd("Tapered tail",e?24:44,s,t,(v,T)=>{let A=a.getTangent(v),S=a.getPoint(v).sub(r.position),L=new O(-A.y*Ci((v-.228)/.133),A.x,0).normalize(),_=A.clone().cross(L).normalize(),[,,,M,w,E]=Gd(Zd,v*(Zd.length-1)),C=Zi(.04,E),P=e?.063:.029,k=T<=o,D=k?-C+2*C*T/o:C+P+(2*Vr-2*(C+P))*(T-o-1)/(s-o-2);S.addScaledVector(L,pl(D)*M).addScaledVector(_,In(D)*w);let B=k?ri(16764551).lerp(ri(15898450),Ci(v*.9)):ri(14434352).lerp(ri(11543345),Ci((v-.38)*2.8));return k||(B.lerp(ri(16535594),Ci((v-.775)*5)),B.multiplyScalar(1-.16*Zi(0,-pl(D))*Ci(1-v*2))),k&&v>.72&&B.lerp(ri(12396072),Ci((v-.72)*8)),[S,B]});r.add(c);let l=new Lt;l.name="Wick",l.position.set(-2.488,2.806,.272).sub(r.position),r.add(l);let h=new Lt;h.name="Living ember",l.add(h);let f=new Rt;f.name="Ember centre",f.position.y=.897,h.add(f);let d=e?15:26,p=e?[0,3,4,6,7,8,9,10,11,12,15]:[0,5,6,9,10,13,16,17,20,21,26],y=[16744996,16734992,16753438,16765507,16774787,16777130,16772708,16763191,16758309,16747284,16735254].map(ri),g=Wd("Flame",e?25:45,d*2,i,(v,T)=>{let[A,S,L,_,M,w,E,C,P]=Gd(U1,v*(U1.length-1)),k=Zi(.3,L-S),D=me=>Z_(1-2*Ci((me-S)/k)),B=T<=d?1:-1,N=T<=d?T:2*d-T,W=Zi(.18,Hr(Vr-.7,D(_))),Z=Hr(Vr-.18,Zi(W+.48,D(M))),U=Hr(Z-.21,Zi(W+.104,D(w))),G=Zi(U+.11,Hr(Z-.1,D(E))),te=[0,W-.045,W,U-.04,U,(U+G)/2,G,G+.04,Z,Z+.04,Vr],X=p.findIndex((me,Pe)=>Pe>0&&me>=N),j=(N-p[X-1])/(p[X]-p[X-1]),H=te[X-1]+j*(te[X]-te[X-1]),J=y[X-1].clone().lerp(y[X],j),oe=Ci(1-Hr(H,Vr-H)/.44)**2;return J.lerp(ri(16761143),oe*Ci((161-A)/50)*.66),J.lerp(ri(16271380),Ci((A-114)/50)),J.lerp(ri(16756780),.41*Ci((A-133)/30)*oe),[new O((S+k*(1-pl(H))*.5)/100,A/100,(P+B*In(H)*Zi(.2,C))/100),J]});h.add(g);function m(v,T,A,S){let L=new Lt;L.position.set(A,S,0),h.add(L);let _=e?9:14,M=new It(T.map(E=>new O(E[0],E[1],E[2])),!1,"catmullrom",.5),w=Wd(v,e?10:16,_,i,(E,C)=>{let P=M.getTangent(E),k=M.getPoint(E).multiplyScalar(.01).sub(L.position),D=new O(-P.y,P.x,0).normalize(),B=P.clone().cross(D).normalize(),N=2*Vr*C/_,W=Gd(T,E*(T.length-1))[3]/100;k.addScaledVector(D,pl(N)*W).addScaledVector(B,In(N)*W*.84);let Z=ri(16738580).lerp(ri(16748819),.5-.45*pl(N));return[k,Z]});return L.add(w),L}let u=m("Split flame",[[-11,84,-7,20],[-10,105,-8,17],[-19,116,-9,10],[-33,119,-10,6],[-42,114,-10,3],[-45,106,-10,.2]],-.05,.88),x=m("Ember curl",[[17,32,2,16],[37,28,4,13],[48,35,5,7],[52,40,5,3],[50,48,4,.2]],.2,.32);function b(v,T,A){let S=A*2*Vr,L=v==="walk",_=v==="flight",w=v==="strike"?In(A*Vr)**2:0,E=(L?.195:_?.118:.102)*In(S);r.rotation.set(.056*In(S),E,-.05*In(S)+(_?.112:0)+.094*w),l.rotation.set(-.074*In(S),.598+.147*In(S*2),-.081*In(S*2)+.06*w);let C=.058*In(S*3)+.021*In(S*5);h.scale.set(1-C*.65+w*.12,1+C+w*.14,1+C*.4),u.rotation.z=.126*In(S*3),x.rotation.z=.111*In(S*2)}return b("idle",0,0),{pose:b,fire:f}}var In,pl,Vr,Zi,Hr,Z_,Ci,ri,Zd,U1,O1=Ie(()=>{en();({sin:In,cos:pl,PI:Vr,max:Zi,min:Hr,acos:Z_}=Math),Ci=n=>Hr(1,Zi(0,n)),ri=n=>new re(n);Zd=[[-.68,1.84,0,.69,.78,1.27],[-.99,1.8,0,.74,.838,1.25],[-1.25,1.698,0,.682,.754,1.205],[-1.73,1.4,0,.465,.566,1.152],[-2.13,1.304,.062,.397,.448,1.108],[-2.49,1.369,.152,.394,.413,1.02],[-2.79,1.592,.193,.354,.359,.962],[-2.973,1.938,.209,.302,.312,.86],[-3.029,2.253,.216,.231,.251,.648],[-2.99,2.459,.23,.184,.199,.455],[-2.886,2.635,.26,.145,.156,.268],[-2.689,2.819,.303,.115,.121,.102],[-2.467,2.953,.392,.072,.078,.042],[-2.347,3.135,.489,.005,.005,.042]],U1=[[2,-12,-11,-11.9,-11.3,-11.7,-11.4,.5,-3],[10,-12,15,-3,11,0,5,10,-2],[19,-14,36,-6,24,3,14,18,-3],[31,-20,49,1,29,8,22,26,-1],[44,-45,45,-13,25,-1,23,32,-4],[59,-53,42,-29,17,-8,16,39,-8],[69,-54,62,-33,26,-13,17,43,-9],[83,-50,81,-32,59,-12,30,47,-9],[99,-37,93,-26,72,-3,60,47,-5],[111,-21,95,-16,73,24,62,43,1],[120,12,93,17,69,37,55,39,6],[128,26,90,29,62,44,53,35,9],[141,21,83,29,51,43,46,30,11],[153,5,71,15,35,29,31,25,12],[164,-2,53,5,18,11,13,20,13],[175,-1,26,3,8,5,6,12,12],[187,7,15,9,12,10,11,5,9],[197,20,21,20.2,20.7,20.4,20.5,.5,6]]});function Z1(n,e){let t=0;for(;t<n.length-2&&e>n[t+1][0];)t++;let i=n[qi(0,t-1)],r=n[t],s=n[t+1],o=n[W1(n.length-1,t+2)],a=s[0]-r[0],c=Xi((e-r[0])/a),l=1-c;return r.map((h,f)=>h*l*l*(1+2*c)+s[f]*c*c*(3-2*c)+a*c*l*(l*(s[f]-i[f])/(s[0]-i[0])-c*(o[f]-h)/(o[0]-r[0])))}function qo(n,e,t,i=!1,r=!1){let s=[],o=[],a=[],c=ml(t);function l(d,p,y,g=1,m=!1){let u=s.length/3,x=m?d:d+1;for(let b=0;b<=p;b++)for(let v=0;v<x;v++){let[T,A]=y(v/d,b/p);if(s.push(...T.sub(c).toArray()),o.push(...A.toArray()),b<p&&v<d){let S=u+b*x+v,L=u+b*x+(v+1)%x;g>0?a.push(S,L,S+x,L,L+x,S+x):a.push(S,S+x,L,L,S+x,L+x)}}}function h(d,p,y,g=14,m=16,u=1,x=!1){let b=new It(d.map(([M,w,E])=>new O(M,w,E*u)),!1,"catmullrom",.45),v=new It(d.map(([,,,M,w])=>new O(M,w??M,0)),!1,"catmullrom",.45),T=new O(0,0,1),A=new O,S,L,_;l(g,m,(M,w)=>{M||(S=b.getTangent(w),L=b.getPoint(w),_=v.getPoint(w),A.crossVectors(T,S).normalize(),T.crossVectors(S,A).normalize());let E=x?1-.018*Rs(qi(0,Qi((w+.03)*Tn*9)),12):1,C=L.clone().addScaledVector(A,qi(5e-4,_.x)*Qi(M*Tn*2)*E).addScaledVector(T,qi(5e-4,_.y)*Dn(M*Tn*2)*E),P=Li(p).lerp(Li(y),w).multiplyScalar(E<.99?.88:1);return[C,P]},1,!0)}function f(){let d=new ht;d.setAttribute("position",new Ue(s,3)),d.setAttribute("color",new Ue(o,3)),d.setIndex(a),d.computeVertexNormals();let p=i?new rn({vertexColors:!0,side:mt}):new Qt({vertexColors:!0,side:mt,roughness:r?.26:.64}),y=new ze(d,p);return y.name=e,n.add(y),y}return{sweep:h,sheet:l,finish:f}}function H1(n,e){let[,t,i,r]=Z1(Q1,n),s=Xi(2*(e-i)/(t-i)-1,-1,1);return r*Rs(qi(0,1-Rs(G1(s),2.4)),1/2.4)}function X1(n,e=!1){let t=new Lt;t.name="Head",n.add(t);let i=[1.69,3.55,0],r=[1.91,3.685,0],s=qo(t,"Crown and muzzle",i),o=new Lt;o.name="Jaw",t.add(o),o.position.copy(ml(r).sub(ml(i)));let a=qo(o,"Chin",r),c=qo(t,"Mouth and teeth",i),l=qo(t,"Crests and horns",i),h=u=>e?Math.ceil(u*.61):u;function f(u,x,b,v,T){u.sheet(h(36),h(52),(A,S)=>{let L=Gr(x[0][0],x.at(-1)[0],(1-Qi(S*Tn))*.5),[,_,M,w]=Z1(x,L),E=2*Tn*A,C=Gr(M,_,.5+V1(Dn(E),2/2.4)*.5),P=w*V1(Qi(E),2/2.4),k=Li(b).lerp(Li(v),.5+.5*Dn(E));if(T){let D=Math.exp(-(((L-2.48)*4.5)**2+((C-4.066)*5.6)**2));k.multiplyScalar(1-.44*D)}return[new O(L,C,P),k]},-1,!0)}f(s,Q1,"c73323","ef4a2b",!0),f(a,Q_,"ffcf8c","ffe2a8",!1),f(c,[[1.92,3.75,3.73,.32],[2.15,3.785,3.625,.585],[2.44,3.711,3.49,.482],[2.76,3.641,3.385,.353],[2.945,3.61,3.322,.255],[3.067,3.566,3.39,.104],[3.095,3.489,3.489,1e-5]],"8c3027","300f1c",!1);for(let u of z1){let x=(b,v,T,A,S=12,L=14,_=!1)=>b.sweep(v,T,A,h(S),h(L),u,_);x(l,[[1.898,4.27,.36,.264],[1.76,4.42,.51,.248],[1.55,4.51,.648,.195],[1.28,4.575,.793,.142],[1.068,4.759,.875,.096],[.977,4.967,.862,.024],[.976,4.995,.857,0]],"e5944b","fff2b9",19,42,!0),x(l,[[1.948,4.243,.343,.167],[1.69,4.203,.485,.252,.203],[1.384,4.231,.634,.166,.148],[1.031,4.109,.819,.02,.019],[1,4.101,.83,0]],"b8202b","f24a27"),x(l,[[2.062,4.077,.483,.171],[1.829,4.047,.61,.199,.15],[1.56,4.112,.731,.137,.1],[1.388,4.2,.844,0]],"bf2424","ff6732"),x(l,[[1.9,3.964,.399,.197],[1.66,3.907,.518,.203,.17],[1.41,3.766,.617,.133,.102],[1.267,3.544,.739,0]],"ae1724","e54425"),x(l,[[1.737,3.904,.363,.193],[1.556,3.703,.459,.172,.153],[1.506,3.477,.513,.081,.11],[1.54,3.3,.548,0]],"9e1c26","e94422"),x(l,[[2.18,4.301,.08,.084],[1.901,4.516,.171,.172,.164],[1.639,4.716,.247,.092,.095],[1.36,4.789,.285,0]],"b62224","a7202d"),x(l,[[2.695,4.042,.376,.006],[2.616,4.149,.465,.086,.082],[2.454,4.29,.568,.101,.117],[2.202,4.401,.623,.092,.073],[2.002,4.383,.662,.012]],"f47219","ffb135",16,20),x(l,[[2.51,4.267,.548,.047],[2.32,4.412,.551,.082],[2.064,4.544,.569,.001]],"f67218","fc9320"),x(c,[[2.647,3.666,.412,.046],[2.65,3.585,.423,.048],[2.68,3.486,.423,.002]],"ffdb8c","fff7cd",10,7),s.sheet(h(22),h(5),(b,v)=>{let T=3.041+.062*v*Qi(2*b*Tn),A=3.746-.048*v*Qi(2*b*Tn)+.032*v*Dn(2*b*Tn);return[new O(T,A,u*(H1(T,A)+.008)),Li("481621").lerp(Li("9d3022"),v*v)]},u,!0)}l.sweep([[2.44,4.283,0,.02],[2.31,4.421,0,.152,.21],[2.08,4.603,0,.149,.177],[1.929,4.739,0,.092],[1.756,4.854,0,0]],"ca3026","b8232c",h(14),h(14)),s.finish(),a.finish(),l.finish(),c.finish();let p=qo(o,"Tongue",r);f(p,[[1.855,3.71,3.69,.01],[2.22,3.788,3.51,.518],[2.53,3.624,3.459,.487],[2.737,3.538,3.386,.39],[2.98,3.422,3.35,.251],[3.033,3.372,3.368,.001]],"631d1b","b7332d",!1),p.finish();let y=[];for(let u of z1){let S=function(L,_,M,w,E,C,P){v.sheet(h(E>=5?13:25),h(E>=5?4:10),(k,D)=>{let B=(k-.5)*Tn,N=L+M*Dn(B),[W,Z]=T(N),U=Gr(W,Z,.056),G=Gr(W,Z,.856),te=w*qi(.001,Qi(B)),X=Gr(Xi(_-te,U,G),Xi(_+te,U,G),D);return[A(N,X,E),Li(C).lerp(Li(P),Xi(.5+.5*(X-_)/w))]},u)},x=new Lt;x.name=u>0?"Left eyelid":"Right eyelid";let b=[2.45,4.08,.58*u];x.position.copy(ml(b).sub(ml(i))),t.add(x),y.push(x);let v=qo(x,"Amber iris "+u,b,!0),T=L=>{let _=Xi((L-2.156)/.541),M=Rs(qi(1e-5,Dn(Tn*_)),.658),w=4.213-.218*_;return[w-.218*M,w+.132*M]},A=(L,_,M)=>{let[w,E]=T(L),C=Xi((_-w)/(E-w)),P=.046*Rs(qi(0,Dn(Tn*(L-2.156)/.541)),.64)*Dn(Tn*C);return new O(L,_,u*(H1(L,_)+.009+P+M*.0046))};for(let L of[0,1])v.sheet(h(30),h(8),(_,M)=>{let w=2.156+.541*Gr(.078*L,1-.041*L,_),[E,C]=T(w),P=Gr(E,C,Gr(.044*L,1-.134*L,M));return[A(w,P,L),L?Li("fff8cd").lerp(Li("efb878"),M**3):Li("3e1014")]},u);S(2.494,4.039,.16,.196,2,"7c2c0a","4d1607"),S(2.494,4.039,.144,.177,3,"ffc434","a33a07"),S(2.505,4.065,.087,.129,4,"461304","210d0a"),S(2.483,4.109,.024,.029,5,"fffbe3","ffffff"),S(2.557,3.976,.012,.013,5,"ffdd76","ffea98"),v.finish()}t.traverse(u=>{if(!(u instanceof ze))return;let x=u.geometry.attributes.position;for(let b=0;b<x.count;b++){let v=x.getX(b),T=v+(u.parent===o?r[0]:u.parent===t?i[0]:2.45);x.setX(b,v-.145*Xi((T-2.699)/.51))}u.geometry.computeVertexNormals()});let g=new Rt;g.name="Breath socket",g.position.set(3.022-i[0],3.403-i[1],0),t.add(g);function m(u,x,b){let v=Tn*2*b,T=Dn(v),A=u==="flight",S=u==="walk",L=u==="strike",_=L?Dn(Tn*Xi(b/.46))**2:0,M=L?Dn(Tn*Xi((b-.24)/.73))**2:0;t.rotation.set(0,-.206+.175*M+(S?.041*Dn(v):A?.017*Dn(v):.028*T),.027*T+(S?.051*Dn(2*v):0)+(A?.069*Qi(v):0)+.18*_-.07*M,"YXZ"),o.rotation.z=-.006*(1-Qi(v))-.278*M-.023*_,g.position.y=3.403-i[1]-.095*M;let w=u==="idle"?Rs(qi(0,Qi(v-4.72)),130):0;for(let E of y)E.scale.y=1-.99*w}return{pose:m,mouth:g}}var Qi,Dn,Tn,G1,qi,W1,Rs,DT,Li,Xi,Gr,ml,z1,Q1,Q_,V1,q1=Ie(()=>{en();({cos:Qi,sin:Dn,PI:Tn,abs:G1,max:qi,min:W1,pow:Rs,sqrt:DT}=Math),Li=n=>new re("#"+n),Xi=(n,e=0,t=1)=>W1(t,qi(e,n)),Gr=(n,e,t)=>n+(e-n)*t,ml=n=>new O(...n),z1=[1,-1];Q1=[[1.17,4.016,4.009,.003],[1.27,4.3,3.75,.3],[1.53,4.52,3.49,.562],[1.81,4.64,3.47,.68],[2.06,4.67,3.57,.729],[2.29,4.6,3.624,.706],[2.49,4.46,3.548,.638],[2.66,4.2,3.493,.54],[2.765,3.978,3.47,.481],[2.92,3.935,3.445,.457],[3.085,3.864,3.441,.363],[3.168,3.78,3.493,.237],[3.205,3.635,3.635,1e-5]],Q_=[[1.55,3.667,3.648,.01],[1.73,3.91,3.45,.543],[1.96,3.88,3.364,.694],[2.16,3.836,3.336,.712],[2.4,3.674,3.281,.643],[2.74,3.504,3.208,.495],[2.96,3.416,3.206,.354],[3.06,3.401,3.233,.227],[3.113,3.328,3.328,1e-5]],V1=(n,e)=>Math.sign(n)*Rs(G1(n),e)});function Y1(n=!1){let e=new Lt;e.name="Embertail";let t=k1(e,n),i=N1(e,n),r=B1(e,n),s=new Lt;s.name="Neck",e.add(s);let o=X1(s,n);function a(c,l,h){t.pose(c,l,h),t.anchor.parent.updateMatrix(),s.position.copy(t.anchor.position).applyMatrix4(t.anchor.parent.matrix),s.rotation.set(0,0,0),o.pose(c,l,h),i.pose(c,l,h),r.pose(c,l,h)}return a("idle",0,0),{root:e,pose:a,mouth:o.mouth,fire:r.fire}}var $1=Ie(()=>{en();I1();F1();O1();q1()});function q_(n,e,t){let i=n.geometry;for(let r=0;r<t;r++){let y=function(g,m){let u=Ri(g,m)*s.count+vr(g,m);if(p.has(u))return p.get(u);let x=c.length/3,b=new O;for(let v=0;v<3;v++)c.push((c[g*3+v]+c[m*3+v])*.5),b.setComponent(v,(l[g*3+v]+l[m*3+v])*.5),h.push((h[g*3+v]+h[m*3+v])*.5);return l.push(...b.normalize().toArray()),p.set(u,x),x},{position:s,normal:o,color:a}=i.attributes,c=Array.from(s.array),l=Array.from(o.array),h=Array.from(a.array),f=i.index.array,d=[],p=new Map;for(let g=0;g<f.length;g+=3){let m=f[g],u=f[g+1],x=f[g+2];if([m,u,x].some(b=>e*c[3*b+2]>.21&&An(c[3*b]+.186)<.52&&An(c[3*b+1]+.198)<.44)){let b=y(m,u),v=y(u,x),T=y(x,m);d.push(m,b,T,b,u,v,T,v,x,b,v,T)}else d.push(m,u,x)}i.setIndex(d);for(let[g,m]of[["position",c],["normal",l],["color",h]])i.setAttribute(g,new Ue(m,3))}}function qh(n,e,t){let i=n.geometry,r=i.attributes,s=i.index.array,o=[],a=[],c=[],l=[],h=[],f=({p:y,n:g,c:m},u)=>(o.push(...y.toArray()),a.push(...g.toArray()),c.push(...(u?t:m).toArray()),c.length/3-1);for(let y=0;y<r.position.count;y++){let g=new O().fromBufferAttribute(r.position,y),m={p:g,n:new O().fromBufferAttribute(r.normal,y),c:new re().fromBufferAttribute(r.color,y),d:e(y,g)};h.push(m),f(m,m.d>=0)}let d=new Map;function p(y,g){let m=Ri(y,g)*h.length+vr(y,g);if(!d.has(m)){let u=h[y],x=h[g],b=u.d/(u.d-x.d),v={p:u.p.clone().lerp(x.p,b),n:u.n.clone().lerp(x.n,b).normalize(),c:u.c.clone().lerp(x.c,b),d:0};d.set(m,[f(v,!1),f(v,!0)])}return d.get(m)}for(let y=0;y<s.length;y+=3){let g=[[],[]];for(let m=0;m<3;m++){let u=s[y+m],x=s[y+(m+1)%3],b=+(h[u].d>=0);if(g[b].push(u),b!==+(h[x].d>=0)){let v=p(u,x);g[0].push(v[0]),g[1].push(v[1])}}for(let m of g)for(let u=2;u<m.length;u++)l.push(m[0],m[u-1],m[u])}i.setAttribute("position",new Ue(o,3)),i.setAttribute("normal",new Ue(a,3)),i.setAttribute("color",new Ue(c,3)),i.setIndex(l)}function J1(n,e,t){let{root:i}=n,r=un(e.main),s=un(e.shadow),o=un(e.light),a=un(e.belly),c=un(e.horn),l=un(e.accent),h=un(e.glow),f=un(e.ink),d=e.id==="voltclaw",p=e.secondary==="volt"||d,y=e.element==="dark",g=e.element==="smoke",m=new re,u=T=>T<.72?s.clone().lerp(r,Wr((T-.36)/.36)):r.clone().lerp(o,Wr((T-.72)/.29)),x=d?f:e.id==="duskfire"?un("#ff7345"):y?un("#60d2ff"):p?l:s;if(e.id!=="ember"&&i.traverse(T=>{if(!(T instanceof ze))return;let A=T.name,S=T.geometry,L=S.attributes.color;if(/wing|flame|mouth|tongue|wisp|ember curl/i.test(A))return;let _=A==="Crests and horns",M=A.startsWith("Amber iris"),w=A.endsWith("paw"),E=A==="Tapered tail";for(let C=0;C<L.count;C++){m.fromBufferAttribute(L,C);let{r:P,g:k,b:D}=m,B;if(M){if(P>.96&&D>.43)continue;P>.75&&k>.35&&D>.13?B=un("#eaf7ff"):k<.04&&P<.2?B=un("#0d1025"):P<.27?B=f:B=(d?un("#eb6107"):l).clone().lerp(d?un("#ffe781"):h,Wr(k*1.5))}else if(A==="Chin")B=a.clone().lerp(un("#fff3e1"),.14);else if(_&&D>.057)B=c.clone().lerp(d?f:s,.65*Wr(1.16-k*1.35));else if(_&&k>.145)B=(d?f:l).clone().lerp(d?s:h,Wr(k*1.8-.25)*.37);else if(A==="Crown and muzzle"&&P<.32)B=f;else if(w&&k>.21)B=(d?f:c).clone().multiplyScalar(.72+.36*k);else if(!_&&(k>.205||E&&C%(t?16:26)<=(t?5:8)))B=a.clone().multiplyScalar(.52+.76*Ri(1,k/.68)),E&&k<.24&&B.lerp(s,Wr(1-k*3.2));else if(B=u(P),_&&B.lerp(f,.11),E&&B.lerp(s,.42*Wr((C/L.count-.52)*2.6)),A.endsWith("shank")||w){let N=w?1:Wr(.6-S.attributes.position.getY(C)*1.3);d?B.lerp(f,N*N):(y||g)&&B.lerp(s,.56*N)}L.setXYZ(C,B.r,B.g,B.b)}if(E){let C=t?16:26,P=t?5:8,k=t?24:44;qh(T,(D,B)=>{let N=Math.floor(D/C)/k,W=D%C,Z=An(2*(W-P-1)/(C-P-2)-1);if(W<=P||N>.825||N<.218)return-.06;let U=N-.081*Z*Z;return p?vr(...[.262,.421,.581,.731].map((G,te)=>.059-.008*te-.031*Z-An(U-G))):y||e.id==="duskfire"?vr(...[.383,.558].map(G=>.024-.023*Z-An(U-G))):.055-.033*Z-An(N-.625+.069*j1(Z*X_*1.6))},x)}A==="Breast and neck"&&(p||y||e.id==="duskfire")&&qh(T,(C,P)=>{let k=P.x,D=P.y+1.94,B=An(P.z),N=vr(...[-.98,-.42,.12,.64].map(U=>.17-An(k-U-.31*B)-.13*B));if(D<1.5)return-.2;let W=Ri(N,D-1.88,1.06-k),Z=Ri(1.73-k,.147-An(D-3.29+.42*(k-1.1)),.162-.2*(k-1.1));return vr(W,Z)},x)}),e.tier>=1){let T=i.getObjectByName("Tapered tail");qh(T,(A,S)=>Ri(-S.x-1.04,.117-An(S.y-.303+.32*(S.x+1.75))),h)}if(e.id==="ember"&&e.tier===0&&e.mark==="fire")return;let b={fire:"#ffae46",dark:"#67ddff",volt:"#ffe13b",smoke:"#ded3ed"}[e.mark],v=(d||e.id==="sunburst")&&e.mark==="volt"?f:un(b).lerp(e.tier>=2?h:r,e.tier>=2?.18:.14);i.traverse(T=>{if(!(T instanceof ze)||!T.name.includes("Hind")||!T.name.endsWith("upper"))return;let A=T.name.includes(" R ")?1:-1;q_(T,A,2),qh(T,(S,L)=>{let _=L.x+.186,M=L.y+.198,w=_-.46*M,E=L.z*A-.198,C=(k,D,B)=>Ri(D-An(w-k)-.21*An(M),B-An(M)),P=C(0,.144,.34);return e.mark==="fire"&&(P=vr(C(-.04,.136,.32),C(.21,.081,.19))),e.mark==="dark"&&(P=Ri(.297-Math.hypot(_,M),Math.hypot(_-.136,M-.115)-.236)),e.mark==="smoke"&&(P=Ri(.315-An(_),.119-An(M+.105*j1(9*_)))),e.mark==="volt"&&(P=vr(C(-.165,.122,.36),C(.19,.104,.28))),Ri(P,E)},v)})}var Ri,vr,j1,An,X_,Wr,un,K1=Ie(()=>{en();({min:Ri,max:vr,sin:j1,abs:An,PI:X_}=Math),Wr=n=>vr(0,Ri(1,n)),un=n=>new re(n)});function Y_(n,e,t){if(e===2)return 0;let i=(r,s,o)=>$h(0,eg((t-r)/(s-r),(o-t)/(o-s)));return n==="dark"?e?.159*i(.32,.45,.54):.25*i(.18,.33,.43)+.108*i(.46,.54,.64):n==="volt"?(e?.233:.289)*i(0,.45,.53):n==="smoke"?(.12-.018*e)*Pi(En(2*Cn*t),2)*(.6+t*.42)+.032*En(Cn*2*t):n==="water"?.13*Pi(En(2*Cn*t),2)*(1-.38*t):n==="leaf"?.095*Pi(En(Cn*t),3)*t:n==="ice"?(e?.13:.18)*(i(0,.26,.47)+i(.47,.75,1)):n==="petal"?.088*Pi(En(Cn*t),14):0}function tg(n,e,t){if(e.id==="ember"&&e.wing==="fire")return;let{wing:i,tier:r}=e,s=j_[e.id],o=new re(e.ink),a=new re(e.glow),c=new re(e.shadow),l=new re(e.membrane),h=new re(e.light),f=new re(e.accent),d=t?11:20,p=t?[9,9,4]:[15,15,7],[y,g,m]=$_[i],u=new re,x=new O,b=new O;for(let v of["Right wing","Left wing"]){let A=n.root.getObjectByName(v).geometry,S=A.getAttribute("position"),L=A.getAttribute("color"),_=0;for(let[M,w]of p.entries())for(let E of[!0,!1]){for(let C=0;C<=w;C++){let P=C/w,k=4*P*(1-P),D=$h(0,Y_(i,M,P)),B=(1-.8*Pi(1-P,5))*(1-.77*Pi(P,5)),N=M===2?0:y-(M===1&&i==="petal"?.104:0);for(let W=d;W>=0;W--){let Z=_+W*(w+1)+C,U=W/d,G=W*(1-U*D),te=Math.floor(G),X=_+te*(w+1)+C;if(x.fromBufferAttribute(S,X),te<d&&x.lerp(b.fromBufferAttribute(S,X+w+1),G-te),M===0&&i==="volt"&&(x.x-=.338*D*U*U),M===0&&i==="ice"&&(x.x-=.195*D*U*U),x.y-=k*N*Pi(G/d,3),M<2&&(i==="leaf"&&(x.y+=.14*En(2*Cn*P)*U*U*U,x.z+=Math.sign(x.z)*.074*k*U*U),i==="stone"&&(x.y+=.11*U*U*($h(0,4*Yh(P-.5)-1)-1)),i==="ice"&&(x.y-=.119*U*U*$h(0,1-4*Yh(P-.47)))),S.setXYZ(Z,x.x,x.y,x.z),u.copy(o).lerp(l,(.26+.74*B)*(.34+.66*U)),M<2){if(i==="volt")u.lerp(f,.48*B*Pi(U,1.5)),u.multiplyScalar(1+.56*B*U),u.lerp(o,an(.72,.795,U));else{if(u.lerp(f,g*B*Pi(U,2.8)),i==="leaf"){let j=1-an(0,.111,Yh(P-.56+.295*U));u.lerp(a,j*(.2+.43*U))}i==="ice"&&u.lerp(a,.39*an(.42,.46,P)),i==="stone"&&(u.multiplyScalar(P<.48?.86:1.18),u.lerp(o,.82*an(.68,.76,U)),u.lerp(f,.45*an(.8,.92,U))),u.lerp(a,Pi(U,m)*(i==="stone"?.26:.97)),u.multiplyScalar(1+.36*B*U)}if(e.id==="moth"||e.id==="lace"){let j=Math.hypot((P-.5)*1.64,(U-.62)*2.47);if(e.id==="moth")u.lerp(o,1-an(.49,.62,j)),u.lerp(a,1-an(.32,.45,j)),u.lerp(o,1-an(.21,.28,j));else{let H=Yh(U-.75+.104*En(Cn*P));u.lerp(a,B*(1-an(.012,.082,H))),u.lerp(f,1-an(.13,.31,j))}}if(e.id==="solstice"||e.id==="dawn"){let j=e.id==="solstice",H=an(.3,.84,U+.14*En(3*Cn*P));u.lerp(j?h:f,H*B),u.lerp(j?f:a,an(.77,.91,U)),u.lerp(a,an(.92,.98,U))}E||u.multiplyScalar(.9)}else u.multiplyScalar(.76);L.setXYZ(Z,u.r,u.g,u.b)}}_+=(d+1)*(w+1)}for(let M=_;M<S.count;M++){let w=an(.23,.84,L.getX(M));if(u.copy(o).lerp(c,(.16+.76*w)*(i==="volt"?.074:1)),u.lerp(h,Pi(w,3)*(i==="volt"?.04:.36)),r>=3){let E=an(.84,1.4,S.getY(M));u.lerp(a,E*E*w*(r===4?.88:.53))}L.setXYZ(M,u.r,u.g,u.b)}for(let M=0;M<S.count;M++){let w=S.getX(M),E=S.getY(M),C=an(1.16,2.9,-w);if(i==="volt"&&S.setXY(M,w-.055*C,E+.42*C-.18*En(Cn*C)),i==="dark"&&S.setXY(M,w-.035*C,E+.102*C),i==="smoke"&&S.setXY(M,w+.046*C,E+.21*C+.13*En(Cn*C)),i==="water"&&S.setXY(M,w-.105*C,E+.173*C-.038*En(2*Cn*C)),i==="leaf"&&S.setXY(M,w+.026*C,E+.172*C+.155*En(Cn*C)),i==="petal"&&S.setXY(M,w+.184*C,E+.505*C+.14*En(Cn*C)),i==="stone"&&S.setXY(M,w+.211*C,E+.399*C+.132*eg(C*2,2-C*2)),i==="ice"&&S.setXY(M,w-.065*C,E+.39*C-.105*En(Cn*C)),s){let P=S.getX(M),k=S.getY(M),D=an(.35,2.54,-P);S.setXY(M,P+s[0]*D,k+s[1]*D+s[2]*En(Cn*D))}}A.computeVertexNormals(),A.computeBoundingSphere(),S.needsUpdate=L.needsUpdate=!0}}var En,Cn,$h,eg,Pi,Yh,an,$_,j_,ng=Ie(()=>{en();({sin:En,PI:Cn,max:$h,min:eg,pow:Pi,abs:Yh}=Math),an=(n,e,t)=>Oo.smoothstep(t,n,e);$_={fire:[0,.8,12],smoke:[.146,.42,12],dark:[.095,.24,12],volt:[.265,0,0],water:[.015,.65,7],leaf:[.443,.52,16],stone:[.375,.16,15],ice:[.39,.37,6],petal:[.642,.44,5]},j_={moth:[.52,.68,.04],lace:[.11,.29,0],hook:[.19,.58,-.38],dawn:[.64,.73,.15],glass:[.54,.735,-.04],nettle:[.44,.41,0],amber:[.21,.17,.34],thimble:[.21,.17,.34],solstice:[.43,.51,.16]}});function ig(n,e,t,i,r,s){let o=[],a=[],c=[];for(let f=0;f<=e;f++){let[d,p,y]=r(f);for(let g=0;g<t;g++){let m=Xd(2*gl*g/t),u=si(2*gl*g/t),x=d.clone().addScaledVector(p,m).addScaledVector(y,u);if(o.push(...x.toArray()),a.push(...s(f/e,m,u).toArray()),f<e){let b=f*t+g,v=f*t+(g+1)%t;c.push(b,b+t,v,v,b+t,v+t)}}if(f===0||f===e){let g=(e+1)*t+(f?1:0);for(let m=0;m<t;m++){let u=f*t+m,x=f*t+(m+1)%t;f?c.push(g,x,u):c.push(g,u,x)}}}for(let f of[0,e])o.push(...r(f)[0].toArray()),a.push(...s(f/e,0,0).toArray());let l=new ht;l.setAttribute("position",new Ue(o,3)),l.setAttribute("color",new Ue(a,3)),l.setIndex(c),l.computeVertexNormals();let h=new ze(l,i);return h.name=n,h}function jh(n,e,t,i,r,s=!1){let o=new It(e.map(([l,h,f])=>Yo(l,h,f))),a=new It(e.map(([,,,l,h])=>Yo(l,h,0)),!1,"catmullrom",.35),c=(e.length-1)*(t?2:4);return ig(n,c,t?12:24,i,l=>{let h=l/c,f=o.getTangent(h),d=a.getPoint(h),p=Yo(f.y,-f.x,0).normalize(),y=p.clone().cross(f).normalize(),g=s?.033*Wn((h-.1)*7)*Wn((.76-h)*7)*(1-Xd(54*h-1)):0;return d.x+=g,d.y+=g*.63,[o.getPoint(h).addScaledVector(p,g),p.multiplyScalar(Qd(.002,d.x)),y.multiplyScalar(Qd(.002,d.y))]},r)}function eM(n,e){let t=new re(2179991).lerp(new re(n.shadow),.2),i=new re(3727103).lerp(new re(n.glow),.52);n.element==="smoke"&&(t.lerp(new re(n.shadow),.85),i.lerp(new re(n.accent),.78));let r=new re(16056319),s=rg(),o=(h,f)=>{let d=Wn(1-Math.abs(f+.11*si(8*h))**1.8);return t.clone().lerp(i,Wn(d*1.85)).lerp(r,Wn((d-.64)*4)*si(gl*h)).lerp(i,.45*Wn((h-.69)*4))},a=jh("Ghost light",[[-.1,.02,.025,.025,.022],[.035,.21,.105,.21,.21],[.26,.44,.08,.31,.3],[.4,.72,.02,.308,.377],[.37,.97,-.09,.25,.31],[.168,1.21,-.136,.199,.233],[.065,1.472,-.079,.141,.173],[.14,1.726,.048,.092,.113],[.31,1.881,.099,.047,.05],[.51,1.969,.1,.003,.003]],e,s,o),c=jh("Ghost ribbon",[[0,.23,.088,.096,.09],[-.235,.404,.035,.157,.159],[-.41,.677,-.035,.129,.12],[-.394,.892,-.079,.099,.131],[-.294,1.085,-.082,.065,.077],[-.248,1.305,-.087,.04,.048],[-.359,1.536,-.126,.003,.003]],e,s,o),l=jh("Ghost curl",[[.26,.582,.014,.109,.091],[.534,.738,.044,.138,.153],[.753,.937,.085,.075,.09],[.822,1.128,.112,.044,.051],[.808,1.274,.117,.003,.003]],e,s,o);return a.add(c,l),a}function tM(n,e){let t=new re(4602207).lerp(new re(n.shadow),.52),i=new re(14671861).lerp(new re(n.glow),.23),r=new re(9866154).lerp(new re(n.light),.38),s=new re(n.accent);return jh("Billowing smoke",[[-.11,.024,.01,.04,.032],[.019,.2,.136,.204,.227],[.279,.405,.13,.183,.203],[.478,.718,.07,.209,.25],[.576,1.119,-.06,.254,.286],[.417,1.457,-.154,.257,.31],[.09,1.593,-.168,.243,.308],[-.228,1.536,-.108,.207,.245],[-.443,1.337,.018,.147,.214],[-.464,1.038,.17,.125,.179],[-.298,.839,.213,.114,.132],[-.064,.86,.191,.083,.092],[.043,1.04,.135,.051,.057],[.004,1.169,.086,.029,.037],[-.117,1.242,.068,.003,.003]],e,new Qt({vertexColors:!0,side:mt,roughness:.84}),(o,a)=>t.clone().lerp(r,Wn(.15+o+.36*a)).lerp(i,Wn(1.49*a-.45)*Wn(5*o)).lerp(s,.85*Wn(1-o*3.6)),!0)}function nM(n,e){let t=[[-.145,.041,-.089,.023,.043,.031],[-.213,.342,.245,.188,.106,.197],[-.057,.715,.882,1.245,-.035,.251],[-.59,.648,.213,1.145,.03,.244],[.025,1.305,.464,1.515,.149,.196],[.692,2.016,.7,2.019,.092,.003]],i=new re(14970880).lerp(new re(n.ink),.33),r=new re(16759296).lerp(new re(n.accent),.17);n.element==="dark"&&(i.lerp(new re(n.shadow),.86),r.lerp(new re(n.accent),.94));let s=new re(16776148),o=new re(16776620).lerp(new re(n.glow),.21);return ig("Thunderbolt",t.length-1,e?16:32,rg(),a=>{let[c,l,h,f,d,p]=t[a];return[Yo((c+h)*.5,(l+f)*.5,d),Yo((h-c)*.5,(f-l)*.5,0),Yo(0,0,p)]},(a,c,l)=>i.clone().lerp(r,Wn(l*l*2.7)).lerp(o,Wn((l*l-.55)*5)).lerp(s,.42*Wn(a*3-2)))}function sg(n,e,t){if(e.tip==="fire")return()=>{};let i=n.fire.parent;for(let o of[...i.children])o!==n.fire&&i.remove(o);let r=e.tip==="dark"?eM(e,t):e.tip==="volt"?nM(e,t):tM(e,t);i.add(r);function s(o,a,c){let l=2*gl*c,h=o==="strike"?si(gl*c)**2:0,f=e.tip==="volt",d=e.tip==="dark",p=f?.042*K_(si(3*l),8):d?.043*si(2*l):.048*si(l);i.scale.set(1-p*.56+h*.07,1+p+h*.092,1+p),r.rotation.set(.043*Xd(l),.068*si(l),f?.019*si(l*4):.06*si(l)),d&&(r.children[0].rotation.z=.095*si(2*l),r.children[1].rotation.z=.052*si(3*l))}return s("idle",0,0),s}var gl,si,Xd,Qd,J_,K_,Wn,Yo,rg,og=Ie(()=>{en();({PI:gl,sin:si,cos:Xd,max:Qd,min:J_,pow:K_}=Math),Wn=n=>J_(1,Qd(0,n)),Yo=(n,e,t)=>new O(n,e,t);rg=()=>new rn({vertexColors:!0,side:mt,toneMapped:!1})});function rM(n,e,t,i,r,s){let o=i==="stone"||i==="ice",a=i==="leaf",c=(e.length-1)*(o?1:t?2:4),l=o?6:t?12:20,h=new It(e.map(([u,x,b])=>qd(u,x,b))),f=new It(e.map(([,,,u,x])=>qd(u,x,0)),!1,"catmullrom",.34),d=[],p=[],y=[];for(let u=0;u<=c;u++){let x=u/c,b=h.getPoint(x),v=h.getTangent(x),T=qd(v.y,-v.x,0).normalize(),A=T.clone().cross(v).normalize(),S=f.getPoint(x);for(let L=0;L<l;L++){let _=xl*2*L/l+(o?.36:0),M=o?yl(_):ag(yl(_))*Yi(yl(_))**1.35,w=ag(br(_))*Math.sqrt(Jh(0,1-M*M)),E=a?1-.56*Yi(M)+.15*Tt(1-Yi(M)*8):1,C=b.clone().addScaledVector(T,M*Jh(.002,S.x)).addScaledVector(A,w*Jh(.002,S.y)*E);d.push(...C.toArray()),p.push(...r(x,M,w).toArray());let P=u*l+L,k=u*l+(L+1)%l;u<c&&y.push(P,P+l,k,k,P+l,k+l),u===0&&y.push((c+1)*l,P,k),u===c&&y.push((c+1)*l+1,k,P)}}for(let u of[0,1])d.push(...h.getPoint(u).toArray()),p.push(...r(u,0,0).toArray());let g=new ht;g.setAttribute("position",new Ue(d,3)),g.setAttribute("color",new Ue(p,3)),g.setIndex(y),g.computeVertexNormals();let m=new ze(g,s);return m.name=n,m}function sM(n,e,t){let i=new Lt;i.name="Fin cluster";let r=n==="stone",s=n==="ice",o=n==="water",a=new Qt({vertexColors:!0,flatShading:r||s,roughness:r?.69:s?.26:.48,side:mt}),c=Zn(e.shadow),l=Zn(e.light),h=Zn(e.main),f=Zn(e.glow),d=Zn(e.accent),p=Zn("#fffcef");function y(u,x,b,v=n){i.add(rM(u,x,t,v,b,a))}let g=(u,x,b)=>c.clone().lerp(d,Tt(.1+1.24*u+.3*b*b)).lerp(f,Tt(2.4*u-1.22+.27*x)),m=(u,x,b)=>d.clone().lerp(f,Tt(.21+.5*b*b+.12*x)).lerp(p,Tt(3*u-2.2));if(e.id==="dew"){for(let u of[-1,1])y("Cupped leaf "+u,[[-.1,.03,.05,.05,.05],[u*.18,.21,.09,.16,.15],[u*.49,.38,.11,.154,.165],[u*.71,.75,.07,.004,.004]],x=>c.clone().lerp(Zn(e.horn),x),"leaf");y("Dewdrop",[[0,.19,.08,.06,.06],[.05,.4,.11,.34,.34],[.1,.8,.08,.48,.48],[.127,1.18,0,.35,.35],[.18,1.51,-.03,.164,.164],[.33,1.89,-.04,.006,.006]],m)}else if(e.id==="thimble"){y("Burr",[[-.1,.04,.06,.06,.06],[.03,.4,.05,.46,.45],[.11,.87,.02,.57,.54],[.17,1.45,-.06,.36,.35],[.2,1.64,-.1,.05,.05]],u=>c.clone().lerp(l,u),"petal");for(let u of[-1,1])for(let x=0;x<3;x++){let b=.4+x*.35,v=.1+u*(.36-.03*x*x);y("Burr thorn "+u+" "+x,[[v,b,.04,.16,.19],[v+.17*u,b+.19,.06,.13,.16],[v+.41*u,b+.44,.035,.003,.003]],g)}}else if(e.id==="bell")y("Ice stem",[[-.09,.02,.02,.075,.06],[-.22,.54,.1,.105,.1],[-.33,1.35,.12,.09,.095],[-.1,1.78,.02,.084,.086],[.35,1.77,.02,.071,.067],[.476,1.4,0,.061,.065]],m),y("Bell cup",[[.47,1.54,0,.058,.05],[.47,1.38,.02,.28,.25],[.47,.98,.05,.307,.29],[.47,.76,.07,.489,.43],[.47,.69,.07,.46,.41]],g),y("Bell clapper",[[.47,.74,.07,.1,.1],[.47,.57,.07,.137,.125],[.47,.43,.07,.015,.015]],m);else if(e.id==="hook"||e.id==="lace"){let u=e.id==="hook";y(u?"Scythe":"Moon arc",[[-.08,.035,.04,.08,.09],[-.28,.4,.08,.214,.244],[-.46,.972,.05,.216,.213],[-.248,1.58,-.04,.197,.161],[.31,1.822,-.106,.151,.147],[.784,1.56,-.11,.088,.083],[.881,1.169,-.1,.003,.003]],g,"petal"),u?y("Hook barb",[[-.237,.423,.047,.136,.15],[.145,.503,.071,.122,.13],[.484,.752,.05,.003,.003]],m):y("Moonstone",[[.16,1.81,-.079,.03,.035],[.16,1.29,-.067,.029,.031],[.16,1.02,-.05,.246,.23],[.16,.709,.007,.003,.003]],m,"ice")}else if(e.id==="fox")for(let u of[0,-1,1]){let x=u?.73:1;y("Fox plume "+u,[[-.068,.032,.034,.054,.083],[.38*u,.52*x,.04,.17,.167],[.11+.57*u,1.07*x,.13,.23,.21],[.21+.71*u,1.47*x,.03,.126,.112],[.13+.72*u,1.89*x,-.07,.003,.003]],(b,v,T)=>c.clone().lerp(h,Tt(3*b)).lerp(m(b,v,T),Tt(8*b-3.15)))}else if(e.id==="amber"){y("Amber shield",[[-.11,.052,.046,.076,.067],[.01,.39,.024,.406,.267],[.08,.941,.013,.834,.41],[.13,1.561,-.073,.74,.324],[.16,1.786,-.069,.277,.138],[.176,1.883,-.081,.002,.002]],(u,x,b)=>c.clone().lerp(Zn("#ff9019"),Tt(.14+u+.44*b*b)).lerp(f,Tt(u*1.6-.86)));for(let u of[-1,1])y("Resin vein "+u,[[.08,.56,u*.298,.058,.067],[.08,.951,u*.359,.272,.077],[.13,1.288,u*.323,.04,.038]],g)}else if(e.id==="rime")for(let u of[-1,1]){let x=u>0?.25:0;y("Frost fang "+u,[[-.07,.04,.05,.072,.072],[u*.22,.44,.1,.274,.25],[u*.42,.9,.11,.239,.21],[u*.48,1.4+x,.01,.141,.138],[u*.28,1.78+x,-.12,.003,.003]],m)}else if(e.id==="dawn")for(let u of[0,-1,1,-2,2]){let x=Yi(u),b=1-.12*x*x;y("Sun plume "+u,[[-.06,.03,.03,.065,.061],[u*.2,.468*b,.08,.162,.14],[.045+u*.347,1.116*b,.05+x*.081,.23,.14],[.115+u*.401,1.583*b,.02,.167,.094],[.08+u*.461,2.013*b,-.08,.004,.004]],g,"leaf")}else if(e.id==="solstice"){let u=Zn("#ffad18"),x=Zn("#bbffff");for(let b=0;b<8;b++){let v=b*xl/4,T=b%2?.79:1.01,A=(S,L)=>[.05+T*S*br(v),1.04-T*S*yl(v),.028,L,L*.84];y("Ice ray "+b,b?[A(.22,.105),A(.56,.154),A(1,.004)]:[A(.22,.105),A(.56,.154),[-.081,.036,.028,.071,.061]],(S,L,_)=>l.clone().lerp(x,Tt(.23+1.3*S+.17*_*_)))}y("Sun disc",[[.05,.523,.03,.063,.043],[.05,.712,.03,.39,.244],[.05,1.04,.03,.546,.319],[.05,1.37,.03,.39,.244],[.05,1.56,.03,.063,.043]],(b,v,T)=>u.clone().lerp(f,Tt(1.53*T*T-.5)).multiplyScalar(1.32),"petal")}else if(r||s){let u=c.clone().lerp(h,.22),x=s?Zn("#54f1ff").lerp(f,.21):l.clone().lerp(d,.25),b=(v,T,A)=>{let S=s?Tt((v-.36)*1.85):.42*v+.18;return u.clone().lerp(h,Tt(v*3)).lerp(x,S).lerp(s?p:d,Tt((v-.69)*4)*.75).multiplyScalar(s?1.24+.53*Yi(A)-.32*T:.78+.24*Yi(A)+.14*T)};if(s){y("Glacier peak",[[-.1,.056,.07,.074,.074],[.039,.343,.09,.218,.224],[.116,.827,.012,.277,.298],[.163,1.48,-.075,.197,.216],[.26,2.06,-.135,.004,.005]],b);for(let v of[-1,1]){let T=v>0?.17:0;y("Frost shard "+v,[[.01,.232,.073,.078,.071],[.084+v*.16,.49,.113,.181,.19],[.12+v*.5,.987+T,.128,.168,.19],[.12+v*.78,1.415+T,.053,.003,.003]],b)}y("Frost heart",[[.035,.273,.13,.1,.1],[.091,.592,.31,.19,.166],[.103,.835,.381,.126,.12],[.119,1.17,.512,.004,.004]],b)}else{y("Stone maul",[[-.117,.043,.028,.052,.057],[.024,.228,.125,.212,.207],[.113,.525,.104,.416,.391],[.145,.956,.008,.66,.517],[.169,1.336,-.046,.496,.444],[.095,1.607,-.052,.245,.214]],b);for(let v of[-1,1]){let T=v>0?.14:0;y("Basalt tooth "+v,[[.124,.422,.041,.111,.094],[.122+v*.393,.635,.085,.275,.273],[.122+v*.543,.96+T,.132,.358,.349],[.117+v*.53,1.285+T,.108,.246,.225]],b)}}}else if(o){let u=Zn("#89ffff").lerp(f,.26),x=h.clone().lerp(Zn("#05afdd"),.57),b=(v,T,A)=>c.clone().lerp(x,Tt((v-.03)*2.3)).lerp(u,Tt(v*.44+.28*Yi(A)+.18*T)).lerp(p,.67*Tt((Yi(T)-.83)*6)*Tt(v*3)).multiplyScalar(1.16+.76*v);y("Wave crest",[[-.11,.043,.04,.048,.051],[.084,.247,.111,.197,.214],[.39,.54,.113,.244,.201],[.55,.975,.068,.263,.2],[.52,1.417,-.065,.21,.135],[.66,1.745,-.136,.129,.087],[.913,1.963,-.171,.003,.003]],b),y("Wave trough",[[.029,.157,.09,.093,.077],[-.266,.39,.114,.161,.152],[-.536,.648,.076,.197,.17],[-.679,.938,-.018,.134,.107],[-.673,1.191,-.091,.004,.004]],b),y("Wave fold",[[.066,.176,.134,.065,.063],[.176,.502,.297,.166,.122],[.082,.867,.329,.204,.145],[-.148,1.23,.301,.16,.131],[-.225,1.613,.204,.003,.003]],b)}else if(n==="leaf"){let u=l.clone().lerp(d,.3),x=u.clone().lerp(p,.46),b=(v,T)=>{let A=Tt(1-Yi(T)*8),S=Tt(1-Yi(4*(v-.17*T*T)-Math.round(4*(v-.17*T*T)))*7);return c.clone().lerp(h,Tt(.22+v*1.32)).lerp(u,Tt(.91*v+.24*T)).lerp(x,(A*.78+S*.29*(1-A))*br(xl*v)).multiplyScalar(1.18)};y("Spring leaf",[[-.11,.051,.031,.063,.056],[.056,.26,.119,.183,.208],[.208,.694,.02,.35,.23],[.304,1.107,-.102,.417,.267],[.391,1.486,-.141,.266,.17],[.471,1.796,-.135,.104,.078],[.573,1.948,-.095,.003,.003]],b),y("Left leaf",[[.004,.195,.071,.068,.064],[-.22,.439,.114,.23,.156],[-.479,.735,.122,.258,.153],[-.643,1.05,.029,.131,.091],[-.765,1.322,-.041,.003,.003]],b),y("Low leaf",[[.031,.192,.135,.09,.089],[.29,.408,.308,.186,.132],[.602,.568,.355,.212,.14],[.891,.745,.305,.092,.073],[1.068,.896,.182,.003,.003]],b)}else{let u=h.clone().lerp(d,.95),x=d.clone().lerp(f,.56),b=(v,T)=>c.clone().lerp(u,Tt(2*v)).lerp(x,Tt(.67*v+.18*T)).lerp(p,Tt(5*(v-.78))*.83);y("Heart bud",[[-.107,.044,.041,.062,.065],[.025,.238,.118,.171,.206],[.106,.621,.063,.33,.3],[.149,1.09,.012,.36,.346],[.193,1.515,-.038,.244,.274],[.17,1.798,-.075,.006,.006]],(v,T)=>b(v,T,0).lerp(f,Tt(v-.39)*.96));for(let v of[-1,1])y("High petal "+v,[[.026,.227,.088,.133,.123],[.1+v*.245,.595,.071,.285,.267],[.131+v*.44,.946,.026,.256,.291],[.141+v*.552,1.241,.02,.132,.132],[.101+v*.786,1.477,-.069,.005,.005]],b),y("Open petal "+v,[[.051,.277,.153,.036,.042],[.104+v*.17,.521,.299,.179,.161],[.11+v*.44,.619,.448,.184,.152],[.107+v*.728,.67,.461,.105,.089],[.128+v*.938,.738,.325,.004,.004]],b)}return i}function lg(n,e,t){let i=n.fire.parent;for(let a of[...i.children])a!==n.fire&&i.remove(a);let r=e.tip,s=sM(r,e,t);i.add(s);function o(a,c,l){let h=l*2*xl,f=a==="strike"?br(l*xl)**2:0,d=r==="stone"||r==="ice"||e.id==="bell"||e.id==="lace";i.scale.set(1,1,1),s.rotation.set(.031*br(2*h),.043*br(h),d?.055*br(h)+f*.094:.069*br(h)),d||s.children.forEach((p,y)=>{let g=y%2?-1:1;p.rotation.z=(y?g:0)*(.072*br(2*h+y*.63)-.106*f),p.rotation.x=.047*yl(h+y)})}return o("idle",0,0),o}var xl,yl,br,Yi,Jh,iM,ag,Tt,qd,Zn,cg=Ie(()=>{en();({PI:xl,cos:yl,sin:br,abs:Yi,max:Jh,min:iM,sign:ag}=Math),Tt=n=>iM(1,Jh(0,n)),qd=(n,e,t)=>new O(n,e,t),Zn=n=>new re(n)});function mg(n,e,t){let i=[],r=[],s=[];function o(c,l,h,f,d){let p=i.length/3;for(let y=0;y<=h;y++)for(let g=0;g<l;g++){let[m,u]=f(y,g*2*oM/l);if(i.push(m.x-e[0],m.y-e[1],c*m.z-e[2]),r.push(u.r,u.g,u.b),!y)continue;let x=p+y*l+g,b=p+y*l+(g+1)%l;c>0?s.push(x-l,b-l,b,b,x,x-l):s.push(x-l,x,b,b,b-l,x-l)}if(d){let y=p+(d==="end"?l*h:0);for(let g=1;g<l-1;g++)d==="end"==c>0?s.push(y,y+g,y+g+1):s.push(y,y+g+1,y+g)}}function a(c){let l=new ht;l.setAttribute("position",new Ue(i,3)),l.setAttribute("color",new Ue(r,3)),l.setIndex(s),l.computeVertexNormals();let h=new ze(l,t);h.name=c,n.add(h)}return{loft:o,finish:a}}function yg(n,e,t){let i=e.tier;if(i===0)return pg;let r=n.root,s=r.getObjectByName("Head"),o=new Qt({vertexColors:!0,roughness:.38,metalness:.1,side:mt}),a=mg(s,[1.69,3.55,0],o),c=i===4,l=!c&&(e.element==="smoke"||e.element==="dark"),h=L=>new re(L),f=h(l?"#94c6de":c?"#ffba35":"#e48e47"),d=h(l?"#efffff":c?"#fff1a1":"#ffe5a7"),p=h(l?"#324868":c?"#9f4110":"#7d341b"),y=h(e.ink),g=h(e.shadow),m=h(e.glow),u=oi(g,y,e.element==="volt"?.95:.35).multiplyScalar(.57),x=t?10:16,b=[[-.154,.192,p],[-.133,.255,p],[-.109,.263,d],[-.086,.253,f],[.096,.219,f],[.118,.222,d],[.143,.199,p],[.155,.154,p]],v=ai(-.843,.279,.46).normalize(),T=ai(0,0,1).cross(v).normalize(),A=v.clone().cross(T);for(let L of[-1,1])a.loft(L,x,b.length-1,(_,M)=>{let[w,E,C]=b[_],P=i===1&&(_===3||_===4)?h(e.horn).g<.1?m:u:C;return[ai(1.543,4.51,.651).addScaledVector(v,w).addScaledVector(T,E*Ln(M)).addScaledVector(A,E*Ps(M)),Kh(P,.81-.19*Ln(M))]});function S(L,_,M){let w=fg(_.map(([W,Z,U])=>ai(W,Z,U))),E=fg(_.map(([,,,W,Z])=>ai(W,Z??W,0))),C=t?8:14,P=(_.length-1)*(t?2:4),k=ai(0,0,1),D=ai(0,0,0),B,N;a.loft(L,C,P,(W,Z)=>{let U=W/P;if(!Z){let G=w.getTangent(U);D.crossVectors(k,G).normalize(),k.crossVectors(G,D).normalize(),N=w.getPoint(U),B=E.getPoint(U)}return[N.clone().addScaledVector(D,li(.001,B.x)*Ln(Z)).addScaledVector(k,li(.001,B.y)*Ps(Z)),M(U,Z)]},"end")}if(i>=2){let L=h(e.horn),_=oi(g,h(e.main),.47),M=oi(h(e.accent),m,.26),w=c?[[2.335,4.397,0,.17,.26],[2.248,4.621,0,.256,.272],...dg[e.element].crest]:[[2.284,4.366,0,.192,.212],[2.139,4.611,0,.215,.205],[1.936,4.914,0,.185,.167],[1.634,5.087,0,.119,.088],[1.455,5.335,0,.002,.002]];S(1,w,(E,C)=>{let P=Ln(C),k=c?oi(f,d,E*.8):oi(_,M,E*1.3);return oi(k,c?p:L,c?eu(P*.6+.04):E*E)})}if(c){for(let E of[-1,1])S(E,[[2.421,4.372,.058,.105,.155],[2.289,4.523,.312,.176,.147],[2.035,4.686,.521,.163,.132],...dg[e.element].guard],(C,P)=>oi(oi(f,d,C),p,.58*li(0,Ln(P))));let L=ai(.787,.617,0).normalize(),_=ai(-L.y,L.x,0),M=h(e.element==="fire"?"#e52b24":e.element==="volt"?"#176bde":e.element==="dark"?"#10b3ee":"#9b69e0"),w=[[1,0,p],[1,.058,f],[.93,.084,d],[.76,.083,f],[.71,.071,p],[.66,.081,Kh(M,.39)],[.37,.147,M],[.006,.164,oi(M,m,.28)]];a.loft(1,8,w.length-1,(E,C)=>{let[P,k,D]=w[E],B=P*(.88+.12*Ln(4*C)),N=ai(2.456,4.548,0).addScaledVector(L,k+.115*li(0,Ln(C))*P+.017).addScaledVector(_,.306*B*Ln(C));return N.z+=.249*B*Ps(C),[N,E<5?D:oi(D,d,li(0,Ln(C-.53))**6*.5)]},"end")}if(a.finish("Horn bands and crest"),i>=3)for(let L of[-1,1]){let _=r.getObjectByName(L>0?"Front R upper":"Front L upper"),M=mg(_,[0,0,0],o),w=oi(f,p,.27),E=[[.002,1,w],[.14,1,f],[.24,1,d],[.29,1,w],[.32,.978,u],[.52,.982,oi(u,g,e.element==="volt"?.034:.16)],[.73,1,u],[.765,.99,y],[.787,1.025,p],[.82,1.034,d],[.91,1.04,f],[.936,1.035,d],[.978,.99,p],[1,.83,p]];if(M.loft(L,t?16:28,E.length-1,(C,P)=>{let[k,D,B]=E[C],N=Ln(P),W=Ps(P),Z=1.46+.692*ug(li(0,1-hg(N)),1.3)*li(0,W)-.82*li(0,-W),U=k*Z,G=.602*N*Ps(U)*D,te=.561*Ln(U)*D,X=.533*W*Ps(U)*D;return[ai(G-.038-.061*li(0,-Ln(U)),te+.033+G*.075,X+.044-.051*Ln(U)),Kh(B,.9+.15*Ln(U)+.1*N)]},"start"),c){let C=[[0,.72,u],[.18,.97,u],[.31,1,p],[.4,1.015,f],[.7,1.02,f],[.82,1.023,d],[.91,1,p],[1,.79,u]];M.loft(L,t?20:32,C.length-1,(P,k)=>{let[D,B,N]=C[P],W=Ln(k),Z=Ps(k),U=ug(li(0,1-hg(W)),1.26)*li(Z,0),G=.114+.062*W-(.279+.442*U)*D,te=eu((-G-.07)*2),X=eu(1.26+gg(0,Z)*.58),j=B*X,H=(.549-.074*te*te)*W*j-(L>0?.276:.059)*te,J=(.497-.106*te*te)*Z*j+.027+.094*te;return[ai(H,G,J),Kh(N,.75+.21*Z+.13*W)]})}M.finish("Shoulder scale "+(L>0?"R":"L"))}return pg}var Ps,Ln,oM,hg,li,gg,ug,eu,oi,Kh,ai,fg,dg,pg,xg=Ie(()=>{en();({sin:Ps,cos:Ln,PI:oM,abs:hg,max:li,min:gg,pow:ug}=Math),eu=n=>gg(1,li(0,n)),oi=(n,e,t)=>n.clone().lerp(e,eu(t)),Kh=(n,e)=>n.clone().multiplyScalar(e),ai=(n,e,t)=>new O(n,e,t),fg=n=>new It(n,!1,"catmullrom",.45),dg={fire:{crest:[[2.038,4.977,0,.253,.187],[1.745,5.286,0,.148,.099],[1.663,5.644,0,.002]],guard:[[1.689,4.925,.729,.152,.094],[1.379,5.107,.869,.085,.056],[1.153,5.361,.96,.002]]},smoke:{crest:[[2.017,4.954,0,.248,.179],[1.918,5.305,0,.156,.107],[2.057,5.628,0,.002]],guard:[[1.661,4.866,.647,.155,.106],[1.366,5.096,.68,.094,.062],[1.29,5.387,.675,.002]]},dark:{crest:[[1.977,4.935,0,.203,.189],[1.814,5.176,0,.138,.109],[1.875,5.439,0,.002]],guard:[[1.739,4.924,.81,.173,.117],[1.607,5.254,.922,.102,.075],[1.66,5.594,.812,.002]]},volt:{crest:[[2.026,4.923,0,.219,.182],[1.69,5.193,0,.138,.101],[1.207,5.605,0,.002]],guard:[[1.667,4.96,.667,.138,.087],[1.303,5.111,.787,.081,.059],[.796,5.271,.931,.002]]}},pg=(n,e,t)=>{}});function aM(n,e,t){let i=[],r=[],s=[],o=_=>new re(_),a=o(n.main),c=o(n.shadow),l=o(n.light),h=o(n.accent),f=o(n.glow),d=o(n.horn),p=o(n.membrane),y=e?12:23,g=e?8:14;function m(_,M){i.push(_.x,_.y,_.z*t),r.push(M.r,M.g,M.b)}function u(_,M,w,E){s.push(_,M,w,_,w,E)}function x(_){let M=new ht;if(t<0)for(let w=0;w<s.length;w+=3)[s[w],s[w+1]]=[s[w+1],s[w]];return M.setAttribute("position",new Ue(i,3)),M.setAttribute("color",new Ue(r,3)),M.setIndex(s),M.translate(-_[0],-_[1],-_[2]*t),M.computeVertexNormals(),i.length=r.length=s.length=0,M}function b(_,M,w){let E=new O(0,0,1),C=new O;for(let P=0;P<=y;P++){let k=P/y,D=_.getTangent(k),B=_.getPoint(k);C.crossVectors(E,D).normalize(),E.crossVectors(D,C).normalize();let N=M(k),W=w(k),Z=i.length/3;for(let U=0;U<g;U++){let G=2*Zr*U/g,te=C.clone().multiplyScalar(Yd(G)).addScaledVector(E,ki(G));if(m(B.clone().addScaledVector(te,N),W.clone().multiplyScalar(.91+.18*te.y)),P){let X=Z+U,j=Z+(U+1)%g;u(X-g,j-g,j,X)}}if(P===0||P===y)for(let U=1;U<g-1;U++)P?s.push(Z,Z+U,Z+U+1):s.push(Z,Z+U+1,Z+U)}}let v=ks([1.34,2.23,.4],vl,[.798,1.935,1.016],tu,[.088,1.78,1.18]);b(v,_=>.012+.34*ki(Zr*_)**.37*(1.22-.52*_),_=>a.clone().lerp(c,.14+.62*_*_).lerp(l,.25*ki(_*Zr)));let T=x(vl),A=[ks($o,[-.1,4.22,1.35],[-.72,4.621,1.44],[-1.38,4.733,1.51],[-1.8,4.58,1.53]),ks($o,[-.352,3.666,1.46],[-.8,3.168,1.532],[-1.027,2.387,1.54]),ks($o,[-.081,3.216,1.437],[-.27,2.416,1.45],[-.35,1.72,1.413]),ks($o,[.432,3.33,1.32],[.252,2.55,1.35],[.31,1.911,1.14],tu,[.341,1.653,1.14])],S=e?9:16;for(let _=0;_<3;_++){let M=A[_],w=A[_+1],E=i.length/3;for(let P of[1,-1])for(let k=0;k<=y;k++){let D=.03+.97*k/y,B=M.getPoint(D),N=w.getPoint(D);for(let W=0;W<=S;W++){let Z=W/S,U=4*Z*(1-Z),G=B.clone().lerp(N,Z);G.lerp(nu($o),[.332,.294,.192][_]*U*D**4),G.z+=U*D*(.24-.115*D)+P*(.004+.024*ki(Zr*D)*U);let te=(1-.7*(1-Z)**6)*(1-.73*Z**6),X=c.clone().lerp(p,(.2+.8*D)*te);X.lerp(h,(.06+.66*te)*D*D),X.lerp(f,.89*D**12).multiplyScalar(P>0?1.12:.91);let j=i.length/3;m(G,X),k&&W&&(P>0?u(j-S-2,j-1,j,j-S-1):u(j-S-2,j-S-1,j,j-1))}}let C=(y+1)*(S+1);for(let P=0;P<S;P++){let k=E+P,D=E+y*(S+1)+P;u(k,k+1,k+C+1,k+C),u(D+1,D,D+C,D+C+1)}for(let P=0;P<y;P++){let k=E+P*(S+1),D=k+S;u(k+S+1,k,k+C,k+C+S+1),u(D,D+S+1,D+C+S+1,D+C)}}A.forEach((_,M)=>{M===3?b(_,w=>.141+.102*w*w-.24*w**24+.057*Math.exp(-((w-.06)**2)*115)-.117*(1-w)**23,w=>a.clone().lerp(c,.195+.286*w)):b(_,w=>.007+(M===0?.147:.071)*(1-w)**.66,w=>c.clone().lerp(a,.15+.64*w).lerp(h,.97*w**5))}),b(ks([.319,3.774,1.252],$o,[.415,4.127,1.237],[.392,4.35,1.23],[.298,4.491,1.227]),_=>.004+.138*(1-_)**.66,_=>h.clone().lerp(d,vg(1,_*1.67)));let L=A[3];return b(ks(...[.119,.145,.176,.196].map(_=>L.getPoint(_).toArray())),_=>.154+.017*ki(Zr*_)-.043*(2*_-1)**8,_=>c.clone().lerp(h,vg(1,_*5,(1-_)*5)).lerp(d,.69*ki(_*Zr)**2)),{upper:T,forearm:x(tu)}}function bg(n,e,t,i){let r=m=>n.root.getObjectByName(m),s=r("Breast and neck"),o=r("Neck"),a=r("Tail swivel"),c=i===2,l=i===1,h=s.geometry,f=h.attributes.position;for(let m=0;m<f.count;m++){let u=f.getX(m),x=f.getY(m),b=Oo.smoothstep(u,-.54,1.85)*(1-Oo.smoothstep(x,.16,1.76));f.setXYZ(m,u*.85+.086,x+.31*b,f.getZ(m)*.92)}h.computeVertexNormals(),h.computeBoundingSphere();let d=[1,-1].map(m=>{let u=r(m>0?"Right wing":"Left wing"),x=m>0?"Hind R":"Hind L",b=r(x+" upper"),v=r(x+" paw");r(m>0?"Front R upper":"Front L upper").visible=!1;let{upper:T,forearm:A}=aM(e,t,m);u.geometry.dispose(),u.geometry=T,u.position.x=vl[0]*(c?1.119:l?.936:.69),u.position.z=vl[2]*m*(c?1:l?.95:.84);let S=new ze(A,u.material);return S.name=m>0?"Right forewing":"Left forewing",S.position.copy(nu(tu).sub(nu(vl))),S.position.z*=m,u.add(S),b.position.x=c?.181:l?.132:.08,b.geometry.scale(c?1.115:l?1.27:1.36,1,1),v.scale.multiply(new O(c?1.15:l?1.32:1.45,1,1.067)),{wing:u,fore:S,hip:b,paw:v,side:m}});a.scale.y*=.706,a.scale.z*=.9,a.position.x+=.16,a.scale.x*=.982;let p=r("Wick"),y=.342,g=(m,u)=>m.position.x*(ki(u)-ki(u+y))+m.position.y*(Yd(u)-Yd(u+y));return(m,u,x)=>{let b=x*2*Zr,v=m==="flight",T=m==="strike"?ki(Zr*x)**2:0;o.position.x-=c?.162:l?.133:.095,a.rotation.z+=.19,p.rotation.z+=.132-.079*T;let A=v?1:T*.56,S=v?ki(b-.29):0;for(let{wing:L,fore:_,hip:M,paw:w,side:E}of d){let C=w.parent,P=M.rotation.z,k=C.rotation.z+P;M.position.y+=(g(C,P)+g(w,k))*M.scale.y,M.rotation.z+=y,w.rotation.z-=y,M.scale.x=M.scale.y,c&&(M.scale.z=1.07),L.rotation.x*=.36,L.rotation.y*=.27,c||(L.rotation.z+=l?.026:.103),L.rotation.z*=.64,_.rotation.set(E*(.033+.79*A+.526*S),E*.095*A,-.069*A+.033*ki(b),"XYZ")}}}var nu,Zr,ki,Yd,vg,vl,tu,$o,ks,_g=Ie(()=>{en();nu=n=>new O(...n),{PI:Zr,sin:ki,cos:Yd,min:vg}=Math,vl=[1.19,2.19,.605],tu=[.31,1.785,1.14],$o=[.317,3.91,1.258],ks=(...n)=>new It(n.map(nu),!1,"catmullrom",.48)});function ru(n,e,t,i,r,s,o,a=0){let c=t.map(([x,b,v])=>iu(x,b,v)),l=new It(c,!1,"catmullrom",.5),h=new It(t.map(([,,,x,b])=>iu(x,b??x,0)),!1,"catmullrom",.5),f=a?a*(r?8:16):(t.length-1)*(r?3:6),d=s==="fin"?r?10:16:30,p=[],y=[],g=[];for(let x=0;x<=f;x++){let b=x/f,v=l.getTangent(b),T=l.getPoint(b),A=h.getPoint(b),S=s==="coil"?iu(-v.z,0,v.x):iu(0,0,1),L=v.clone().cross(S).normalize();S.crossVectors(v,L).normalize();let _=b*a,M=.017+.298*Xr(1-$d(_-Math.floor(_)-.5)*2.667),w=1.63,E=w-M,C=w+M,P=[0,.38,.7,.94,.982,1.017,E-.055,E-.019,E,w-.42*M,w+.42*M,C,C+.019,C+.055,2.6,ou];for(let k=0;k<d;k++){let D=Mg(k,d-k),B=a?(k>d/2?-1:1)*P[D]:2*ou*k/d,N=T.clone().addScaledVector(L,jd(.002,A.x)*su(B)).addScaledVector(S,jd(.002,A.y)*Qr(B));if(p.push(...N.toArray()),y.push(...o(b,B,D).toArray()),x){let W=(x-1)*d+k,Z=(x-1)*d+(k+1)%d;g.push(W,Z,W+d,Z,Z+d,W+d)}}}for(let x of[0,1]){let b=x*f*d,v=p.length/3;p.push(...l.getPoint(x).toArray()),y.push(...o(x,0,0).toArray());for(let T=0;T<d;T++){let A=b+T,S=b+(T+1)%d;x?g.push(v,A,S):g.push(v,S,A)}}let m=new ht;m.setAttribute("position",new Ue(p,3)),m.setAttribute("color",new Ue(y,3)),m.setIndex(g),m.computeVertexNormals();let u=new ze(m,i);return u.name=e,n.add(u),u}function wg(n,e,t,i){let r=n.root,s=E=>r.getObjectByName(E);for(let E of["Breast and neck","Front L upper","Front R upper","Hind L upper","Hind R upper","Right wing","Left wing","Tapered tail"])s(E).visible=!1;let o=s("Neck"),a=s("Tail swivel"),c=s("Wick"),l=new re(e.main),h=new re(e.shadow),f=new re(e.light),d=new re(e.belly),p=new re(e.accent),y=new re(e.glow),g=new re(e.membrane),m=new re(e.ink),u=new Qt({vertexColors:!0,side:mt,roughness:.55}),x=new Qt({vertexColors:!0,side:mt,roughness:.38}),b=E=>(C,P,k)=>{if(k<4)return bl(d,p,.2*(1-su(P)));if(k===4)return bl(h,g,.4);let D=bl(l,f,-.61*su(P)),B=C*E,N=Xr((.377-$d(B-Math.floor(B)-.5))*22)*Xr((C-.12)*40)*Xr((.88-C)*40);return k===7||k===12?D.lerp(h,N*.64):k===8||k===11?D.lerp(p,N):k===9||k===10?D.lerp(y,N):D},v=new Lt;v.name="Serpent spine",r.add(v);let T=[.79,.9,1][i],A=[.84,.92,1][i];v.scale.set(T,A,T),ru(v,"Coiled body",[[.54,1.26,.22,.42],[.24,1.18,.15,.594],[-.55,1.02,.18,.63],[-1.29,.81,-.22,.61],[-1.22,.63,-1.06,.59],[-.35,.59,-1.47,.575],[.97,.58,-1.4,.56],[1.96,.55,-.73,.538],[2.19,.53,.15,.512],[1.59,.51,.99,.496],[.42,.48,1.3,.47],[-.9,.45,1.22,.43],[-1.74,.5,.94,.395],[-2.26,.76,.61,.362],[-2.4,.9,.48,.298]],u,t,"coil",b(11),11);let S=new Lt;S.name="Sway",S.position.set(.25,1.18,.15),v.add(S);let L=[.53,.78,1][i],_=[.9,.955,1][i],M=[[-.28,-.037,.01,.445],[0,0,0,.596],[.704,.256,.085,.54],[1.01,.73,.073,.464],[.61,1.26,-.051,.422],[.232,1.72,-.16,.4],[.5,2.16,-.25,.45],[1.01,2.36,-.25,.483],[1.64,2.465,-.085,.39]];for(let E of M)E[1]*=L,E[3]*=_;ru(S,"Serpentine neck",M,u,t,"neck",b(0),4),S.add(o),o.scale.set(1/T,1/A,1/T);let w=[1,-1].map(E=>{let C=new Lt,P=E===1?"R":"L";S.add(C),C.name="Mantle "+P,C.position.set(.37,1.45*L,E*.27-.146);let k=[.76,.855,1][i];C.scale.set(k,k,E*k);for(let D=0;D<3;D++){let B=[[.15,.09,0,.06,.024],[-.25,.23-.26*D,.28,.21,.095],[-.61,.48-.48*D,.49,.26-.022*D,.094],[-1.07,.66-.6*D,.58,.216-.025*D,.07],[-1.3,.94-.65*D,.49,.127-.023*D,.046],[-1.56+D*.058,1.24-.76*D,.35,.004,.003]];ru(C,D===0?"Sail "+P:"Streamer "+P+D,B,x,t,"fin",(N,W)=>{let Z=su(W),U=bl(h,g,.2+.83*N+.25*Z);return U.lerp(f,.53*Xr(1-$d(Z)*4)),U.lerp(m,.4*Xr((-Z-.58)*4)),U.lerp(bl(p,d,N),Xr((Z-.64)*9+N*N*N))})}return C});return v.add(a),ru(a,"Serpentine tail",[[.23,-.14,.184,.29],[0,0,0,.362],[-.366,.42,-.26,.308],[-.48,1.04,-.35,.245],[-.34,1.56,-.28,.19],[-.15,1.87,-.093,.12],[-.055,2.02,-.045,.022]],u,t,"neck",b(0),3),c.position.set(-.095,1.83,-.09),c.scale.set(.81,.86,.81),(E,C,P)=>{let k=2*ou*P,D=E==="flight",B=E==="walk",N=Qr(k),W=Qr(k-.6),Z=E==="strike"?Qr(ou*P)**2:0,U=(D?.145:B?.19:.058)*N;v.rotation.y=(B?.124:D?.082:0)*W,v.rotation.z=D?.088*Qr(k):0,S.rotation.set(.054*W,U,.026*N+.09*Z*Qr(k)-.032*Z),S.scale.y=1+.018*N+(D?.035*W:0),o.position.set(1.44,2.37*L,-.13),a.position.set(-2.26,.76,.61),a.scale.set(1,i===0?.78:i===1?.9:1,1),a.rotation.set(.05*W,.18*Qr(k+.41),.079*N+.023*Qr(2*k)-.08*Z),w.forEach((G,te)=>{let X=te?-1:1;G.rotation.set(X*(D?.42*N:.052*W),X*(.07+(D?.35:.08)*W+.22*Z),-.07*N-.14*Z)})}}var iu,ou,Qr,su,$d,Mg,jd,Xr,bl,Sg=Ie(()=>{en();iu=(n,e,t)=>new O(n,e,t),{PI:ou,sin:Qr,cos:su,abs:$d,min:Mg,max:jd}=Math,Xr=n=>jd(0,Mg(n,1)),bl=(n,e,t)=>n.clone().lerp(e,Xr(t))});function Eg(n){return Ks(n),Object.hasOwn(Tg,n)?Tg[n]:"classic"}var Ag,Tg,Cg=Ie(()=>{Zl();_g();Sg();Ag=Object.freeze({classic:{name:"Classic",fit:null},wyvern:{name:"Wyvern",fit:bg},serpent:{name:"Serpent",fit:wg}}),Tg=Object.freeze({hook:"wyvern",ribbon:"serpent"})});function cM(n,e,t,i){lu(n),n.clear(),n.position.set(.709,.516,e*(e>0?.627:.54));let r=i?.84:1;n.rotation.set(-e*.14,e*.41,.02,"YXZ");let s=[],o=[],a=[],c=new re("#1b1231"),l=new re("#100f2b"),h=new re(t).lerp(new re("#ffaa54"),.18),f=new re("#fffdf1");function d(y,g,m,u,x,b){let v=s.length/3,T=32;for(let A=0;A<=6;A++)for(let S=0;S<T;S++){let L=S*2*Kd/T,_=y+m*Jd(L)*A/6,M=g+u*jo(L)*A/6;if(s.push(r*_,r*M,e*(x-.77*_*_-.5*M*M)),o.push(...b(_,M).toArray()),A){let w=v+A*T+S,E=v+A*T+(S+1)%T;e<0?a.push(w-T,E-T,w,w,E-T,E):a.push(w-T,w,E-T,w,E,E-T)}}}d(0,0,.297,.317,.079,()=>c),d(0,-.005,.276,.288,.083,()=>f),d(.026,.009,.236,.274,.087,(y,g)=>h.clone().lerp(c,_l(.45+2.45*g))),d(.043,.035,.184,.218,.091,(y,g)=>l.clone().lerp(new re("#4d4373"),_l(2*g))),d(-.041,.115,.071,.073,.097,()=>f),d(.119,-.073,.032,.035,.095,()=>f);let p=new ht;p.setAttribute("position",new Ue(s,3)),p.setAttribute("color",new Ue(o,3)),p.setIndex(a),n.add(new ze(p,new rn({vertexColors:!0})))}function Lg(n,e,t){let i=t===1,r=t===2,{root:s}=n,o=m=>s.getObjectByName(m);if(r){let m=o("Right wing"),u=o("Left wing"),x=o("Head");return(b,v)=>{let T=Is(v/1.04),A=Is((v-.18)/.68);return m.rotation.y+=.46*T,u.rotation.y-=.46*T,m.rotation.z-=.19*T,u.rotation.z-=.19*T,x.rotation.z+=.08*A,s.position.y=.25*A,A}}let a=o("Breast and neck"),c=o("Neck"),l=o("Head"),h=o("Jaw"),f=o("Tail swivel"),d=[o("Right wing"),o("Left wing")],p=["Front R","Front L","Hind R","Hind L"].map((m,u)=>{let x=o(m+" upper");return o(m+" paw").scale.set(1.09,i?1.17:1.32,1.04),x.position.x*=i?.89:.78,x.position.z*=i?.94:.83,{upper:x,height:u<2?2.048:1.89}});for(let m of["Crown and muzzle","Chin","Tongue","Mouth and teeth","Crests and horns","Horn bands and crest"]){let u=o(m);if(!u)continue;let x=u.geometry,b=x.attributes.position,v=u.parent===h?h.position.x:0;for(let T=0;T<b.count;T++){let A=b.getX(T)+v,S=b.getY(T);b.setX(T,A-v-au(0,A-.83)*(i?.17:.35));let _=m==="Crests and horns"&&A>.35&&Math.abs(b.getZ(T))>.27?_l((A-.35)*2)*(i?.109:.195):0;b.setY(T,S-au(0,S-.92)*(i?.17:.36)+_)}x.computeVertexNormals()}let y=[o("Left eyelid"),o("Right eyelid")];y.forEach((m,u)=>cM(m,u?-1:1,e.accent,i)),i?l.scale.set(1.24,1.27,1.32):l.scale.set(1.55,1.57,1.79);for(let[m,u]of d.entries())i?u.scale.set(.8,.83,.85):u.scale.set(.55,.6,.7),u.position.set(i?.87:.64,1.45,(m?-1:1)*(i?.64:.56));i?f.scale.set(.95,.86,.9):f.scale.set(.84,.72,.78),f.position.set(i?-1.095:-.99,1.16,0);function g(m,u){let x=m*2*Kd/(i?2.93:2.65),b=jo(x),v=.022*b,T=Is(u/.21),A=Is((u-.62)/.29),S=_l((u-.16)/.52),L=4*S*(1-S),_=.115*T+.155*A,M=Is((u-.1)/.45)+.58*Is((u-.52)/.33);s.position.y=.35*L,a.position.y=(i?1.58:1.24)+v-_,i?a.scale.set(.88+.006*b,.815+v*.22,.94+.014*b):a.scale.set(.75+.006*b,.63+v*.22,.86+.014*b);for(let{upper:E,height:C}of p){let P=(i?.78:.59)-_/C+v*.18;E.position.y=C*P+(i?.04:.058)+.06*L,E.scale.set(i?.9:.75,P,i?.91:.79),E.rotation.z+=.1*L}c.position.set(i?1.45:1.15,(i?2.84:2.06)+.064*b-_,.04),l.rotation.y=(i?-.298:-.382)-.083*jo(.5*x)-.08*L,l.rotation.z=.012+.044*jo(x-.3)+.105*L-.092*A,l.rotation.x=.07*Jd(x*.5)+.105*M,h.rotation.z=-.048-.031*b-.137*L;let w=Is((m+1.02)%3.2/.19);for(let E of y)E.scale.y=1-.96*au(w,.84*T,.72*A);return d.forEach((E,C)=>{let P=C?-1:1;E.position.y=(i?1.88:1.45)+v-_,E.rotation.set(P*(.04+.07*b+.11*M),P*(.17+.072*b+.48*M),(i?-.12:-.27)-.07*b-.37*M)}),f.position.y=(i?1.41:1.16)+v-.75*_,f.rotation.set(.042*b,.17*jo(x+.55)+.11*M,.075+.072*Jd(x)+.1*L-.095*A),L}return g}function lu(n){let e=new Set;n.traverse(t=>{if(t instanceof ze){t.geometry.dispose();for(let i of Array.isArray(t.material)?t.material:[t.material])e.add(i)}}),e.forEach(t=>t.dispose())}var jo,Jd,Kd,lM,au,_l,Is,ep=Ie(()=>{en();({sin:jo,cos:Jd,PI:Kd,min:lM,max:au}=Math),_l=n=>lM(1,au(0,n)),Is=n=>jo(Kd*_l(n))**2});function Jo(n,e=!1,t=2){if(!Number.isInteger(t)||t<0||t>2)throw new RangeError("Unknown growth stage");let i=Ks(n),r=Y1(e);r.root.name=i.name,J1(r,i,e),tg(r,i,e);let s=(["water","leaf","petal","ice","stone"].includes(i.tip)?lg:sg)(r,i,e),o=yg(r,i,e),a=e?null:_m(r.root,n),c=Eg(n),l=Lg(r,i,t),h=Ag[c].fit?.(r,i,e,t),f=(d,p,y,g)=>{r.pose(d,p,y),s(d,p,y),o(d,p,y),a?.(d,y);let m=t===2&&g===void 0?0:l(p,g??2);return h?.(d,p,y),m};return f("idle",0,0),{...r,look:i,pose:f,family:c,stage:t}}var cu=Ie(()=>{$1();Zl();K1();ng();og();cg();xg();sf();Cg();ep()});var Ko,Rg,hA,uA,hu=Ie(()=>{Ko={idle:3,walk:1.1,flight:1.35,strike:1.42},Rg=Math.atan2(5,11),hA=Math.cos(Rg),uA=Math.sin(Rg)});function uM(n,e){return e==="flight"?n==="wyvern"?1.44:1.22:e==="strike"?1.135:1}function dM(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"#fff"),t.addColorStop(.2,"#ffffffcb"),t.addColorStop(.6,"#ffffff46"),t.addColorStop(1,"#ffffff00"),e.fillStyle=t,e.fillRect(0,0,128,128),new ja(n)}function kg(n,e=!1){let t={alpha:!0,antialias:!0,preserveDrawingBuffer:e},i=n.getContext("webgl2",t);if(!i)throw Error("WebGL2 unavailable");let r=new zr({canvas:n,context:i,...t});r.shadowMap.enabled=!0,r.shadowMap.type=qc;let s=new pr,o=new wi(-4,4,4,-4,.1,55),a=new bs("#fff6f2","#dacfee",1.37),c=new mr("#fff0d8",2.32),l=new mr("#ffefdf",3.5);c.castShadow=!0,c.shadow.mapSize.set(1024,1024),Object.assign(c.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.5,far:26}),c.shadow.camera.updateProjectionMatrix(),c.shadow.bias=-5e-4,c.shadow.normalBias=.029,c.target.position.y=2.2;let h=dM(),f=new Do(16777215,1.8,3.6),d=new Ya(new Lo({map:h,transparent:!0,depthWrite:!1,blending:rl}));d.scale.set(2.9,2.9,1),d.material.opacity=.29;function p(E,C){let P=new rn({map:h,transparent:!0,depthWrite:!1,color:1977177}),k=new ze(new Mi(E,C),P);return k.rotation.x=-ea/2,s.add(k),k}let y=p(7.3,3.9),g=Array.from({length:4},()=>p(1.87,1.41)),m=new Do(16777215,0,2.6),u=new Ro(new tl(1),new rn({depthWrite:!1,transparent:!0,opacity:.88}),13);u.frustumCulled=!1;let x=new Ro(new nl(1,12,8),new rn,14);x.frustumCulled=!1,s.add(a,c,c.target,l,f,d,m,x,u);let b=[],v=new O,T=new O,A=new Rt,S,L=1;function _(E,C=!1,P=2){if(S){s.remove(S.root);let B=new Set;S.root.traverse(N=>{N instanceof ze&&(N.geometry.dispose(),B.add(N.material))}),B.forEach(N=>N.dispose())}S=Jo(E,C,P);let k=S.look;s.add(S.root),f.color.set(k.accent),d.material.color.set(k.glow),m.color.set(k.glow),u.material.color.set(k.glow);let D=k.element==="dark"||k.element==="smoke";c.color.set(D?15266815:16773081),l.color.set(D?10152703:16772042),b.length=0,S.root.traverseVisible(B=>{B instanceof ze&&(B.name.endsWith("paw")&&b.push(B),B.material.isMeshStandardMaterial&&(B.castShadow=!0,B.receiveShadow=!0,B.material.onBeforeCompile=N=>{N.fragmentShader=N.fragmentShader.replace("#include <opaque_fragment>",`
           float edge = pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);
           outgoingLight+=vec3(.92,.85,.80)*edge*smoothstep(-.5,.75,normal.y-.4*normal.x);
           #include <opaque_fragment>
         `)}))}),g.forEach((B,N)=>B.visible=N<b.length);for(let B=0;B<x.count;B++){let N=new re(B%2?k.accent:k.glow);x.setColorAt(B,N.lerp(new re(k.light),.18*B/x.count))}return x.instanceColor.needsUpdate=!0,S}function M(E,C,P=1){L=E/C,r.setPixelRatio(fM(P,2.6,Math.sqrt(209e4/(E*C)))),r.setSize(E,C,!1)}function w(E="idle",C=0,P=tp,k=7,D=1,B=!1,N=0,W=2){let Z=S.look,U=P*Ns,G=E==="flight",te=E==="strike",X=S.stage;X===2?(S.pose(E,Ko[E]*C,C),S.root.position.y=G?.35+.18*Ds(2*ea*C):0):S.pose("idle",N,N%3/3,W),S.root.updateMatrixWorld(!0);let j=te?qr(0,Qn(ea*(C-.36)/.51))**2:0;if(S.fire.getWorldPosition(f.position),d.position.copy(f.position),f.intensity=Z.tier===4?2.35+.33*Qn(4*N):1.48,S.mouth.getWorldPosition(m.position),m.intensity=j*1.23,x.visible=j>.005,x.visible){for(let z=0;z<x.count;z++){let tt=z/(x.count-1);A.position.set(j*tt*1.27,j*tt*(.093*Qn(12*tt-21*C)-.091),0).applyMatrix4(S.mouth.matrixWorld);let ke=j*(.09+.145*Qn(ea*tt))*(1-.26*Qn(16*tt-36*C));A.scale.set(.16*j,ke,ke),A.updateMatrix(),x.setMatrixAt(z,A.matrix)}x.instanceMatrix.needsUpdate=!0}if(u.visible=Z.tier===4,u.visible){for(let z=0;z<u.count;z++){let tt=(z*.618+.23*N)%1,ke=z*2.399+.35*N;A.position.set(3.12*Ds(ke),.24+tt*2.7,1.54*Qn(ke)),A.scale.set(.03,.09,.03).multiplyScalar(Qn(tt*ea)**2),A.updateMatrix(),u.setMatrixAt(z,A.matrix)}u.instanceMatrix.needsUpdate=!0}y.material.opacity=G?.2:.44,b.forEach((z,tt)=>{z.getWorldPosition(v),g[tt].position.set(v.x+.08,.004,v.z),g[tt].material.opacity=qr(0,.81-(v.y-.33)*2)}),c.position.set(8*Qn(U-.62),11,8*Ds(U-.62)),l.position.set(-6*Qn(U+.28),3,-6*Ds(U+.28));let H=Z.tier>=4?.6:Z.tier>=2?.23:0,J=uM(S.family,E),oe=hM+.75*qr(0,1-Pg(Qn(U))/.535),fe=qr(6.11+H,(5.12+H)*Ds(k*Ns)+6.65*Qn(k*Ns)+.19),me=qr((Z.tier===4?3.84:3.39)/L,2.78+H,(2.1+H)*Ds(k*Ns)+3.07*Qn(k*Ns)+.08),Pe=X===2?qr(oe/L,fe)*J:qr([5.49,5.87][X]+H+qr(0,Qn(k*Ns)-.12)*3.3,([6.95,7.18][X]+.5*Pg(Ds(U)))/L),Ye=(B?me*[1.54,1.26,1][X]:Pe)*.5/D;o.left=-Ye*L,o.right=Ye*L,o.top=Ye,o.bottom=-Ye,o.updateProjectionMatrix(),X<2&&B?T.set(.68,.48,0).applyMatrix4(S.root.getObjectByName("Head").matrixWorld):X<2?T.set(-.04,[2.17,2.39][X]+H*.5,0):B?T.set(2.02,4+H*.48+S.root.position.y,.03):T.set(te?.28:0,(G?2.94:2.5)+H*.48,0),o.position.setFromSphericalCoords(17,(90-k)*Ns,U).add(T),o.lookAt(T),r.render(s,o)}return{select:_,resize:M,draw:w}}var tp,hM,fM,qr,Qn,Ds,Pg,ea,Ns,Ig=Ie(()=>{en();cu();hu();tp=30,hM=6.93;({min:fM,max:qr,sin:Qn,cos:Ds,abs:Pg,PI:ea}=Math),Ns=ea/180});function ta(){np(),np=()=>{}}function Dg(n,e,t,i,r){if(r==="sprites"||!e)return;try{Yr||(ci=document.createElement("canvas"),Yr=kg(ci),ci.addEventListener("webglcontextlost",T=>{T.preventDefault(),Yr=null,ta()},{once:!0})),Yr.select(n)}catch{Yr=null;return}let s=["idle","walk","flight","strike"],o=[0,.19,.9,.62],a=0,c=tp,l=0,h=0,f=0,d=!0,p=0,y=0,g=0,m=t.querySelector("#pose"),u=t.querySelector("#spin");function x(){d&&!l&&!document.hidden&&(l=requestAnimationFrame(b))}function b(T){if(l=0,!Yr||!d||!e.isConnected||!e.closest("dialog[open]"))return;let A=e.clientWidth,S=e.clientHeight;if(!A||!S)return;(A!==y||S!==g)&&(y=A,g=S,Yr.resize(y,g,Math.min(devicePixelRatio,1.7))),!i&&f&&(h+=Math.min((T-f)/1e3,.09)),f=T;let L=s[a];Yr.draw(L,i?o[a]:h/Ko[L]%1,c,8,1,!1,h),e.classList.add("live"),i||x()}ci.setAttribute("aria-label","Drag to turn the dragon"),ci.onpointerdown=T=>{ci.setPointerCapture(T.pointerId),p=T.clientX},ci.onpointermove=T=>{ci.hasPointerCapture(T.pointerId)&&(c-=(T.clientX-p)*.82,p=T.clientX,x())},e.append(ci),t.hidden=!1,m.onclick=()=>{a=(a+1)%s.length,h=f=0,m.textContent=["Idle","Walk","Flight","Strike"][a]+"  \u203A",x()},m.textContent="Idle  \u203A",u.onclick=()=>{c=(c+45)%360,x()};let v=new ResizeObserver(x);v.observe(e),document.addEventListener("visibilitychange",x),np=()=>{d=!1,cancelAnimationFrame(l),v.disconnect(),document.removeEventListener("visibilitychange",x),ci.onpointerdown=ci.onpointermove=null,ci.remove(),e.classList.remove("live"),t.hidden=!0},x()}var Yr,ci,np,ip=Ie(()=>{Ig();hu();Yr=null,np=()=>{}});function Ug(n,e){let t="all",i="",r="",s=0,o="",a="",c=!1,l=w=>n.querySelector("#"+w),h=w=>qt(e.log(),w),f=w=>Yu(e.log(),w),d=w=>h(w)?ct(w):na(w),p=()=>e.log().seek||je.find(w=>!h(w)&&Yt(w)&&f(w))||je.find(w=>!h(w));function y(w,E=!1){ta(),e.prepare(),n.className=E?"album spread":"album",n.setAttribute("aria-label","Dragon Collection"),n.innerHTML=w,n.open?l(E?"allPages":"close").focus({preventScroll:!0}):n.showModal(),n.scrollTop=0}function g(w){let E=We[w],C=h(w),P=e.log().traces[w]||0,k=C?E.rarity:P?P+" / "+Sr[w].length+" clues":Yt(w)?f(w)?"Trail open":"Unseen":"Resident";return'<button class="leaf grade'+E.tier+(C?"":" unknown")+'" data-page="'+w+'" aria-label="'+na(w)+" \xB7 "+(C?ct(w):"Unknown")+" \xB7 "+E.rarity+" \xB7 "+k+'"><span class="stamp">'+rp(w)+Ng(E)+"</span>"+$r(w)+"<b>"+(C?ct(w):E.elements[0])+"</b><small>"+k+"</small></button>"}function m(){let w=r.toLowerCase().trim(),E=je.filter(C=>{let P=We[C],k=h(C);return(!w||[na(C),...P.elements,P.role,k?ct(C):""].join(" ").toLowerCase().includes(w))&&(!i||P.tier===Number(i))&&(t==="all"||(t==="found"?k:t==="ready"?!k&&f(C):!k))});l("leaves").innerHTML=E.map(g).join("")||'<div class="noLeaves">No matching pages.<button id="clearFilter">Clear filters</button></div>',l("countResults").textContent=E.length+" "+(E.length===1?"page":"pages")}function u(w=!1){w&&(s=0,t="all",i=r="");let E=e.log(),C=$s(E),P=p(),k=E.cover||je.find(h)||"ember",D=P?E.seek?"Resume "+na(P):C?f(P)&&Yt(P)?"Follow a new trail":"Find another dragon":"Find your first dragon":"All "+je.length+" dragons found",B=P?C?Yt(P)?"Clues lead to a wild visitor.":"Make a memory on the island.":"Meet Embertail on the shore.":"Choose your journal cover.";o="",y(uu("Starfall Cay \xB7 "+C+" / "+je.length,"Dragon Collection")+'<div class="collectionBody"><div class="meter"><i style="width:'+C*100/je.length+'%"></i></div><button id="suggestion" data-open="'+(P||k)+'">'+$r(k)+"<span><b>"+D+"</b><em>"+B+"</em></span>"+it("next")+'</button><div class="sieves"><select id="shelf" aria-label="Discovery status">'+[["all","All pages"],["ready","Available"],["found","Discovered"],["new","Missing"]].map(([U,G])=>'<option value="'+U+'">'+G+"</option>").join("")+'</select><select id="grades" aria-label="Rarity"><option value="">All rarities</option>'+ya.map((U,G)=>'<option value="'+G+'">'+U+"</option>").join("")+'</select></div><div class="findBar"><input id="lookUp" type="search" placeholder="Name, role or element" aria-label="Search by known name, role or element" autocomplete="off"><small id="countResults" aria-live="polite"></small></div><div id="leaves"></div></div>');let N=l("shelf"),W=l("grades"),Z=l("lookUp");N.value=t,W.value=i,Z.value=r,N.onchange=()=>{t=N.value,m()},W.onchange=()=>{i=W.value,m()},Z.oninput=()=>{r=Z.value,m()},m(),n.scrollTop=s}let x=0;function b(){l("leaves")&&(s=n.scrollTop),e.log().charts||e.event("stargaze");let w=e.log().charts;y(uu(er.filter((E,C)=>Tr(w,C)).length+" / 13 patterns","Star charts",!0)+'<div class="maps"><p>Find each group, then match dragons to their field notes. A chart opens every week and stays open. Light it to decorate the night sky.</p><div class="chartList">'+er.map((E,C)=>{let P=Fl(w,C),k=Tr(w,C),D=k?w.active===C?"In the sky":"Lit":P?"In "+P+(P===1?" day":" days"):E.every(h)?"Solve chart":E.filter(h).length+" / "+E.length+" found";return'<button data-map="'+C+'" class="'+(k?"lit":P?"future":"")+'">'+tf(C)+"<b>"+zl[C]+"</b><small>"+D+"</small></button>"}).join("")+"</div></div>",!0)}function v(w,E=""){x=w;let C=e.log().charts,P=er[w],k=Fl(C,w),D=Tr(C,w),B=P.find(G=>!h(G)),N=Ul(C,w),W=!k&&!D&&!B,Z=D?"Every star shines. Choose this pattern to see it on a clear night.":B?"Discover the missing dragons first. Tap a silhouette for its trail.":k?"Your dragons are ready. Come back when this chart opens.":"Which dragon matches this field note?",U=D?"Chart complete":k?"Opens in "+k+(k===1?" day":" days"):B?"On the trail":"Star "+((C.lights[w]||0)+1)+" / "+P.length;y(uu("Week "+(w+1)+" \xB7 "+U,zl[w],!0)+'<section class="folio puzzle"><div class="front"><div class="previewChart">'+tf(w)+'</div><button class="wide" id="backMaps">All star charts</button></div><div class="facts"><p>'+Z+"</p>"+(W?'<p class="question">'+Wl(N)+"</p>":"")+'<div id="answer" role="status">'+E+"</div>"+(D?'<button class="gold wide" id="wearStars">'+it("night")+(C.active===w?"Take down pattern":"Show at night")+"</button>":"")+'<div class="matches">'+P.map(G=>"<button "+(W?"data-answer":"data-linked")+'="'+G+'">'+Fg(G,h(G))+"<span>"+d(G)+"</span></button>").join("")+"</div></div></section>",!0)}function T(w){let E=e.log();if(!Yt(w.id)){let[C,P,k]=Jn[w.id];return ct(w.id)+" \xB7 "+(E.book[w.id]?"":"Feed "+to[C]+" \xB7 ")+no[k]+" \xB7 "+(P==="fly"?"Fly":"Play")}return ct(w.host)+" \xB7 "+no[w.sky]+" \xB7 "+(w.action==="fly"?"Fly":"Play")}function A(w){let E=e.log(),C=fi({...E,seek:w});if(!C)return"";let P=C.clue||tr(C.id,E),k=$u(E,w).length-1;return'<section class="clue"><small>'+(k?na(C.id)+" first \xB7 "+k+(k===1?" step":" steps")+" to "+na(w):Yt(C.id)?"Clue "+(C.step+1)+" of "+C.steps:"Island memory")+"</small><p>"+P+'</p><button id="tip" aria-expanded="'+c+'">'+(c?T(C):"Show exact steps")+"</button></section>"}function S(w,E){let C=e.log(),P=$s(C),k=h(w)?C.seek:w;a=k||"";let D="";if(k){let B=fi({...C,seek:k});D='<button id="follow" class="gold wide">'+it("compass")+(h(w)?"Continue to ":Yt(B.id)?"Follow ":"Visit ")+ct(B.host)+"</button>"}else E&&P<je.length&&(D='<button id="moreTrails" class="gold wide">'+it("journal")+"Choose next trail</button>");if(!h(w)&&w===C.seek&&(D+='<button id="stopTrail" class="wide">Stop tracking</button>'),h(w)&&(D+='<button id="useCover" class="wide '+(D?"":"gold")+'">'+it("journal")+(C.cover===w?"Remove journal cover":"Use as journal cover")+"</button>"),We[w].parents.length){let B=C.nursery?.roster.some(N=>N.species===w);D+='<button class="wide" data-breed="'+w+'">'+(B?"Visit in nursery":"Plan this hatch")+"</button>"}return D}function L(w,E=!1){if(!je.includes(w))return;l("leaves")&&(s=n.scrollTop);let C=e.log(),P=We[w],k=h(w),D=$s(C);c=!1,o=w;let B=E?D===je.length?"Collection complete!":"New discovery \xB7 "+D+" / "+je.length:"N\xBA "+rp(w)+" \xB7 "+P.rarity,N=Yt(w)?'<div class="related"><small>Linked pages</small>'+P.parents.map(X=>'<button data-linked="'+X+'">'+Fg(X,h(X))+d(X)+"</button>").join("")+"</div>":"",W='<div class="exhibit grade'+P.tier+(k?"":" unknown")+(E?" reveal":"")+'"><div class="specArt" id="specArt">'+$r(w)+'</div><div class="ribbon">'+Ng(P)+" "+P.rarity+"</div></div>",Z='<div class="affinities">'+P.elements.join(" \xB7 ")+" <i></i> "+P.role+"</div>",U=k?'<div class="dataSheet"><p>'+Wl(w)+"</p><div><small>Skill</small><b>"+P.skill+"</b></div><div><small>Trait</small><b>"+P.trait+" \xB7 +"+P.traitBonus+" "+P.traitStat+"</b></div><h3>"+P.passive+"</h3><p>"+P.effect+'</p><p class="aside">Collection profile \xB7 Your battle team stays the same.</p></div>':"",G=h(w)?C.seek:w,te=!k&&Yt(w)?"Unknown dragon":ct(w);y(uu(B,te,!0)+'<div class="folio" '+(E?'data-revealed="'+w+'"':"")+'><div class="front">'+W+Z+(k?'<div id="motionRow" hidden><button id="pose">Idle</button><button id="spin">Turn</button></div>':"")+'</div><div class="facts">'+(G?A(G):"")+S(w,E)+(!k&&Yt(w)&&!f(w)?'<p class="linkHint">'+pM(w)+"</p>":"")+U+N+"</div></div>",!0),k&&Dg(w,l("specArt"),l("motionRow"),e.low(),e.graphics())}function _(w){L(w,!0)}function M(w){let{id:E,dataset:C}=w;if(E==="collection"||E==="clearFilter"||E==="moreTrails")return u(!0),!0;if(!n.open||!n.classList.contains("album"))return!1;if(E==="skyMaps"||E==="backMaps")b();else if(C.map!==void 0)v(Number(C.map));else if(C.answer){let P=e.log().charts;Ul(P,x)===C.answer?(e.event("identify",x,C.answer),e.chime(),v(x,ct(C.answer)+" \xB7 Star lit!")):l("answer").textContent=ct(C.answer)+" \xB7 "+Wl(C.answer)+" Try again."}else if(E==="wearStars"){let P=e.log().charts.active!==x;e.event("display",P?x:null),P?e.night(zl[x]):v(x)}else if(C.page||C.linked||C.open)L(C.page||C.linked||C.open);else if(E==="allPages")u();else if(E==="tip")c=!c,l("tip").setAttribute("aria-expanded",String(c)),l("tip").textContent=c?T(fi({...e.log(),seek:a})):"Show exact steps";else if(E==="follow"){let P=fi({...e.log(),seek:a});P?(e.event("seek",a),e.visit(P.host)):u()}else if(E==="stopTrail")e.event("seek",null),e.update(),u();else if(E==="useCover")e.event("cover",e.log().cover===o?null:o),e.update(),l("useCover").innerHTML=it("journal")+(e.log().cover?"Remove journal cover":"Use as journal cover");else return!1;return!0}return{grid:u,detail:L,input:M,success:_}}var rp,Ng,$r,na,uu,pM,Fg,sp=Ie(()=>{Ju();nf();Ma();js();qu();Gl();sf();Js();Yl();ip();rp=n=>String(We[n].no).padStart(2,"0"),Ng=n=>'<span class="stars" aria-hidden="true">'+"\u2726".repeat(n.tier+1)+"</span>",$r=n=>'<img class="specimen" src="../lab/bloodline/'+n+'.webp" alt="" draggable="false">',na=n=>"Page "+rp(n),uu=(n,e,t=!1)=>'<section class="panelhead">'+(t?gn("allPages","back","All pages"):"")+"<div><small>"+n+"</small><h2>"+e+"</h2></div>"+(t?"":gn("skyMaps","night","Star charts"))+gn("close","close","Close collection")+"</section>",pM=n=>Yt(n)?We[n].hint:Jn[n][3],Fg=(n,e)=>'<span class="cameo '+(e?"":"unknown")+'">'+$r(n)+"</span>"});function Bg(){let n="roost-"+ ++mM+"-",e=u=>"url(#"+n+u+")",t=(u,x,b,v=0,T=1,A=T)=>`<use href="#${n+u}" transform="translate(${x} ${b}) rotate(${v}) scale(${T} ${A})"/>`,i=u=>`<g transform="translate(600) scale(-1 1)">${u}</g>`,r=e("brass"),s=e("leaf"),o=e("fern"),a=`<defs>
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
   ${Array.from({length:5},(u,x)=>`<path transform="rotate(${72*x})" d="M0 1C-14 -9 -3 -17 0 -13C6 -18 12 -7 0 1Z" fill="currentColor" stroke="#783b32" stroke-width="1.2"/>`).join("")}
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
  ${[[83,220,1],[126,206,.8],[164,211,.5],[229,196,.76],[268,206,.44],[360,203,.6],[443,207,.56],[488,211,.75],[532,219,.91],[114,265,.73],[198,279,.62],[277,281,.45],[415,276,.67],[503,268,.92]].map(([u,x,b])=>t("grass",u,x,0,b)).join("")}
  <path d="M160 209h7m11 0h16m110 -6h19m10 1h7m94 7h18m-42 4h8M142 264h17m62 4h7m158 0h19m58 -6h8" fill="none" stroke="#ffffb7" stroke-width="3" opacity=".54"/>
`,g=u=>`${t("blade",1,280,37,1.29,1.5)}${t("frond",8,293,82,1,1.08)}
   ${t("blade",39,295,69,.9,1.08)}${t("blade",62,308,89,.98,1.22)}
   ${t("blade",6,320,65,1.47,1.63)}${t("blade",22,313,120,1.23,1.19)}
   <g color="${u}">${t("flower",45,279,-7,1.31)}${t("flower",12,254,12,.98)}</g>
   <g color="#fffbdc">${t("flower",83,289,14,.84)}${t("flower",101,301,-8,.51)}${t("flower",20,300,9,.67)}</g>`,m=[[45,116,1],[92,85,.6],[121,132,.85],[215,54,.78],[400,104,.74],[518,114,.94],[561,73,.76],[476,149,.66]];return`<svg xmlns="http://www.w3.org/2000/svg" class="roost" viewBox="0 0 600 320" preserveAspectRatio="none" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">
  ${a+h+f+y+d+i(d)+p+g("#ff735a")+i('<g transform="translate(-7 9) scale(.96 .96)">'+g("#ffae40")+"</g>")}
  ${m.map(([u,x,b])=>t("spark",u,x,0,b)).join("")}
 </svg>`}var mM,Og=Ie(()=>{mM=0});function gM(n,e){let t=Jo(n,e!==2,e);return{root:t.root,look:t.look,stage:e,pose(i,r){return t.pose("idle",i,i%3/3,r)}}}function yM(n,e=!1){let t={alpha:!0,antialias:!0,preserveDrawingBuffer:e},i=n.getContext("webgl2",t);if(!i)throw Error("WebGL2 unavailable");let r=new zr({canvas:n,context:i,...t}),s=new pr,o=new wi(-3,3,3,-3,.1,40),a=new mr("#fff0de",2.29),c=new mr("#aff3ff",3.61);a.position.set(-2.4,7,6),c.position.set(4,5,-7),s.add(a,c,new bs("#fffaf4","#dacaf9",1.61));let l=new ze(new Mi(5.6,3.2),new sn({transparent:!0,depthWrite:!1,uniforms:{strength:{value:1}},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float strength;void main(){float s=max(0.,1.-dot(v,v));gl_FragColor=vec4(.05,.07,.21,strength*s*s);}"}));l.rotation.x=-fu/2,s.add(l);let h=null;function f(y,g=0){h&&(s.remove(h.root),lu(h.root)),h=gM(y,g),s.add(h.root)}function d(y,g,m=0,u=2){if(!h||y<1||g<1)return;(n.width!==y||n.height!==g)&&r.setSize(y,g,!1);let x=h.pose(m,u);l.material.uniforms.strength.value=.46-.24*x;let b=30*fu/180,v=9*fu/180,T=h.look.tier===4?.46:h.look.tier>=2?.16:0,A=Vg([5.49,5.87,6.53][h.stage]+T,[6.55,7,7.85][h.stage]*g/y);o.top=A/2,o.bottom=-o.top,o.right=o.top*y/g,o.left=-o.right,o.updateProjectionMatrix();let S=new O(-.04,[2.17,2.39,2.64][h.stage]+T*.5,0);o.position.setFromSphericalCoords(16,fu/2-v,b).add(S),o.lookAt(S),r.render(s,o)}function p(){lu(s),r.dispose(),i.isContextLost()||r.forceContextLoss(),h=null}return{select:f,draw:d,dispose:p}}function Hg(n,e,t,i=0){let r=document.createElement("canvas");r.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none",r.setAttribute("aria-hidden","true");let s,o,a=0,c=!1,l=0,h=t?2:0,f=0;function d(){c||(c=!0,cancelAnimationFrame(a),o?.disconnect(),document.removeEventListener("visibilitychange",y),e.removeEventListener("click",g),r.removeEventListener("webglcontextlost",d),e.classList.remove("babyReady"),r.remove(),s?.dispose(),s=void 0)}function p(){!c&&!a&&!document.hidden&&(a=requestAnimationFrame(m))}function y(){f=0,p()}function g(){!t&&h>(i===2?1.04:.91)&&(h=0,p())}function m(u){if(a=0,!e.isConnected){d();return}if(c||document.hidden||!s)return;let x=e.clientWidth,b=e.clientHeight;if(!x||!b){f=0;return}let v=f?zg(.07,(u-f)/1e3):0;if(!t&&f&&v<.03){p();return}f=u,t||(l+=v,h+=v);let T=zg(devicePixelRatio,2.5,900/Vg(x,b));try{s.draw(Math.round(x*T),Math.round(b*T),l,h),e.classList.add("babyReady"),t||p()}catch{d()}}try{s=yM(r),r.addEventListener("webglcontextlost",d),s.select(n,i),e.append(r),o=new ResizeObserver(p),o.observe(e),document.addEventListener("visibilitychange",y),e.addEventListener("click",g),p()}catch{d()}return d}var zg,Vg,fu,Gg=Ie(()=>{en();cu();ep();({min:zg,max:Vg,PI:fu}=Math)});function bM(n){let e=n?["#291b62","#965ab7","#ff9178","#ffd884"]:["#0753a4","#20a7de","#76e3f5","#fffcda"],t=n?["#b981ab","#504492","#26225f"]:["#7dffe7","#10bace","#0d4a94"],i=n?["#1b2350","#42386c","#695192","#c17791"]:["#092e4d","#105779","#168b91","#96db59"],r=n?"#ffc1bc":"#f2ffff",s=(c,l)=>'<linearGradient id="fl-'+c+'" x2="0" y2="1">'+l.map((h,f)=>'<stop offset="'+f/(l.length-1)+'" stop-color="'+h+'"/>').join("")+"</linearGradient>",o=(c,l)=>Array.from({length:c},(h,f)=>l(f)).join(""),a=`<path fill="${i[0]}" d="M-16 219L46 219 116 239 145 248 130 272 110 274 103 321 90 315 87 354H-16Z"/>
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
 </svg>`}function Wg(n,e){let{path:t,low:i,age:r}=e,s=r===0?xM:vM,o=[],a=!1,c=!1,l=0,h=t.map((A,S)=>{let[L,_]=s[S],[M,w]=s[S+1],E="M"+L+" "+_+"C"+(L+6)+" "+_+" "+(M-6)+" "+w+" "+M+" "+w;return'<path d="'+E+'" stroke="#173a68"/><path d="'+E+'" stroke="#edffff" stroke-dasharray="1 3"/>'}).join("");n.innerHTML=`<section class="flTrip${i?" flStill":""}${r?" flHigher":""}" aria-label="${ct(e.species)}\u2019s flying lesson">
 <div class="flMap" aria-hidden="true">${bM(!!r)}
 <svg class="flTrack" viewBox="0 0 100 100" preserveAspectRatio="none">${h}</svg>
 ${t.map((A,S)=>'<div class="flGate" style="'+ap(s[S+1])+'">'+it(A)+"<b>"+(S+1)+"</b></div>").join("")}
 <div class="flMount" style="${ap(s[0])}">${e.portrait}</div>
 </div>
 <div class="flBoard">
 <div class="flTip" role="status" aria-live="polite" aria-atomic="true"><small></small><div></div></div>
 <div class="flKeys">${Object.keys(op).map(A=>'<button type="button" data-flight="'+A+'">'+it(A)+op[A]+"</button>").join("")}</div>
 <button type="button" class="flHide" aria-pressed="false"></button>
 </div>
 </section>`;let f=A=>n.querySelector(A),d=f(".flMap"),p=f(".flMount"),y=f(".flHide"),g=Array.from(n.querySelectorAll(".flGate")),m=f(".flTip small"),u=f(".flTip div"),x;function b(A=!1){let S=o.length;d.classList.toggle("flHidden",a),y.setAttribute("aria-pressed",String(a)),y.textContent=a?"Show clues":"Hide clues",g.forEach((L,_)=>{L.classList.toggle("flGold",_===S),L.classList.toggle("flPassed",_<S)}),m.textContent=c?"Perfect landing":(A?"Try again \xB7 ":"")+"Gate "+(S+1)+" of "+t.length,u.textContent=c?"Lesson complete!":a?"Recall the next sign.":"Tap "+op[t[S]]+" to fly."}function v(){let A=o.length,[S,L]=s[A];if(p.style.left=S+"%",p.style.top=L+"%",i)return;x?.cancel(),x=p.firstElementChild?.animate?.([{transform:"translateY(0)"},{transform:"translateY(-11px)",offset:.52},{transform:"translateY(0)"}],{duration:355,easing:"ease-in-out"});let _=document.createElement("span");_.className="flBurst",_.style.cssText=ap(s[A]);let M=c?16:8;for(let w=0;w<M;w++){let E=document.createElement("i");E.style.cssText="--ray:"+360*w/M+"deg;--reach:"+(c?58+w%3*14:35+w%2*10)+"px",_.append(E)}d.append(_),_.addEventListener("animationend",()=>_.remove(),{once:!0})}function T(A){let S=A.target.closest("button");if(!S||c)return;if(S===y){a=!a,b();return}let L=S.dataset.flight;if(L){if(L!==t[o.length]){b(!0);return}o.push(L),c=o.length===t.length,b(),v(),e.sound(),c&&(d.classList.add("flLanded"),l=window.setTimeout(()=>e.finish([...o]),i?140:880))}}return b(),n.addEventListener("click",T),()=>{c=!0,n.removeEventListener("click",T),clearTimeout(l),x?.cancel()}}var op,xM,vM,ap,Zg=Ie(()=>{Js();op={day:"Day",rain:"Rain",dusk:"Sunset",night:"Night"},xM=[[12,52],[36,27],[61,53],[86,31]],vM=[[11,45],[26,26],[41,49],[56,29],[72,51],[88,29]],ap=([n,e])=>"left:"+n+"%;top:"+e+"%"});function Yg(n,e){let t=()=>e.log().nursery||_a(),i=U=>t().roster[U-1],r=U=>t().roster.find(G=>G.species===U),s=U=>!!r(U)||qt(e.log(),U),o=U=>s(U)?ct(U):"Page "+lp(U),a=U=>n.querySelector("#"+U),c=(U,G={})=>e.event("brood",{action:U,...G}),l=1,h=3,f=0,d=0,p="",y=0,g=!1,m=!1,u=()=>{};function x(){clearInterval(y),u(),u=()=>{}}function b(U,G,te,X="nest",j=""){x(),e.prepare(),p=X,n.className="nursery",n.setAttribute("aria-label","Starfall Nursery");let H=j?"":'<div class="nestTabs">'+[["nestHome","Nest","nest"],["goals","Discover","goals"],["families","Family","family"]].map(([J,oe,fe])=>'<button id="'+J+'" aria-current="'+(X===fe?"page":"false")+'">'+oe+"</button>").join("")+"</div>";n.innerHTML='<section class="panelhead">'+(j?gn(j,"back","Go back"):"")+"<div><small>"+G+"</small><h2>"+U+"</h2></div>"+gn("close","close","Close nursery")+"</section>"+H+'<div class="nestInner">'+te+"</div>",n.open?a(j||"close").focus({preventScroll:!0}):n.showModal(),n.scrollTop=0}function v(U){let G=new Set;function te(X){if(!(r(X)||G.has(X))){for(let j of We[X].parents)te(j);G.add(X)}}return te(U),[...G]}function T(){let U=qs(t());U&&([l,h]=U.parents)}function A(){(!i(l)||!i(h))&&(l=1,h=3),!t().goal&&!t().egg&&!Ys(t(),l,h)?.fresh&&T(),g=!1,m=!1,L()}function S(U,G){return'<button id="pair'+G+'" aria-label="Change parent '+G+", "+$i(U)+'">'+$r(U.species)+"<span>"+$i(U)+'<i aria-hidden="true"></i></span></button>'}function L(){let U=t(),G=io(U);if(U.egg){M();return}if(G===yn.length){P();return}let te=Ys(U,l,h),X=qs(U),j=U.goal,H=i(l),J=i(h),oe=[H,J].filter(F=>Ot(F).age<2).sort((F,R)=>Ot(R).remaining-Ot(F).remaining)[0],fe=j&&X&&!m,me=fe?"Tracking "+o(j):G===0?"Your first pairing":"Choose two parents",Pe=fe?'<div class="pathNotice"><span>'+v(j).length+" to hatch \xB7 Next "+o(X.species)+'</span><button id="unpin">Clear goal</button></div>':"",Ye=te?.species===X?.species,z=fe||g,tt=te?.fresh?G?"A new egg! Can you guess what\u2019s inside?":"Start with fire and water, or tap a parent to swap.":te?"You\u2019ve already hatched "+ct(te.species)+". Choose another pair.":"These two share no recipe. Tap a parent to swap.",ke=fe&&!Ye?"Tap a parent to test your guess.":tt;fe&&Ye&&(ke="This pair follows your clue.");let Ne=X&&z?'<p class="recipeHint">'+We[X.species].hint+"</p>":"",we=Ii("autoPair",it("compass")+(Ye&&X&&!fe?g?"Hide pairing clue":"Read pairing clue":fe?"Show guided pair":"Suggest a pair")),He=Ii("layEgg",eo()+"Create egg",!0);(!te||!te.fresh||fe&&!Ye)&&(He=""),oe&&(!fe||Ye)&&(ke=$i(oe)+' grows up in <span id="waitTime">'+du(Ot(oe).remaining)+"</span>. Only adults can pair.",He='<button class="wide gold" data-kin="'+oe.id+'">Visit '+$i(oe)+"</button>");let _e=hp(S(H,"A")+'<span class="crossMark">'+it("heart")+"</span>"+S(J,"B"),"pairView"),qe=fe?qs({...U,goal:null}):null,Wt=fe&&qe&&qe.species!==X.species&&qe.parents.every(F=>Ot(i(F)).age===2)?Ii("availablePair","Try another line"):m&&j?Ii("returnGoal","Back to "+o(j)):"",Dt=U.featured?'<button class="nestPal" data-kin="'+r(U.featured).id+'">'+ia(U.featured,Ot(r(U.featured)).age)+"<span><small>Island companion</small><b>"+ct(U.featured)+"</b></span>"+it("next")+"</button>":"";b("Starfall Nursery",G+" / "+yn.length+" hatched \xB7 "+U.roster.length+" dragons",fp(_e,"<h3>"+me+"</h3>"+Pe+Ne+'<p id="pairNote">'+ke+"</p>"+He+(fe&&Ye&&g?"":we)+Wt)+Dt+'<details class="nestHelp"><summary>How breeding works</summary><p>Five adults start your family. Each successful pair has a single recipe. Hatch all '+yn.length+" species by raising new parents over nine generations. Changing a pair is free.</p><p>Dragons grow while you\u2019re away. Fly with a baby or a young dragon to help it grow faster. Wild trails and your battle team keep their own progress.</p></details>"),oe&&(!fe||Ye)&&(y=window.setInterval(()=>{let F=Ot(oe).remaining;F?a("waitTime").textContent=du(F):L()},1e3))}function _(U){f=U;let G=t(),te=f===0?h:l,X=G.roster.filter(H=>H.id!==te).map(H=>{let{age:J}=Ot(H),oe=Ys(G,H.id,te),fe=J===2&&oe?.fresh;return{d:H,usable:fe,p:oe,age:J}}).sort((H,J)=>Number(J.usable)-Number(H.usable)||J.age-H.age),j=X.filter(H=>H.usable).length;b("Choose a parent","With "+$i(i(te)),"<p>"+(j?j+" new "+(j===1?"pairing":"pairings")+" with "+$i(i(te))+".":"Try changing the other parent for more combinations.")+'</p><div class="nestCards">'+X.map(({d:H,usable:J,p:oe,age:fe})=>'<button data-parent="'+H.id+'" class="'+(J?"viable":"")+'">'+ia(H.species,fe)+"<b>"+$i(H)+"</b><small>"+(fe!==2?Ml[fe]:oe?J?"New pairing":"Hatched":"No recipe")+"</small></button>").join("")+"</div>","selection","nestHome")}function M(U=""){let G=t(),te=G.egg,X=te.species,j=te.stage,H=We[X],J=j===3,oe=ba(X).map((Ye,z)=>'<i class="'+(z<j?"done":z===j?"now":"")+'">'+(z<j?it(qg[Ye]):z+1)+"</i>").join(""),fe='<div id="tendEgg">'+Object.keys(cp).map(Ye=>'<button data-care="'+Ye+'">'+it(qg[Ye])+"<span>"+cp[Ye]+"</span></button>").join("")+"</div>";J&&(fe=Ii("hatch",eo()+"Hatch egg",!0));let me='<p id="careHint" role="status">'+(U||Nl(X,j))+"</p>",Pe='<div class="eggType">'+Xg(X)+"<span>"+H.elements[0]+"</span></div>";b("Care for your egg",H.rarity+" \xB7 "+H.elements[0]+" \xB7 "+j+" / 3",fp(hp(hf(X,j,"cayEgg"),"eggView eggPhase"+j)+Pe,'<div class="eggProgress">'+oe+"</div>"+me+fe+(J?"":'<button id="careTip">Show next move</button>'))+'<div class="parentsOf">'+te.parents.map(Ye=>'<button data-kin="'+Ye+'">'+Sa(i(Ye).species)+"<span>"+$i(i(Ye))+"</span></button>").join("<i>+</i>")+'</div><details class="nestHelp"><summary>Change this egg</summary><p>Returning the egg clears these three care steps. Your dragons stay in the family.</p>'+Ii("releaseEgg","Return egg to the lagoon")+"</details>")}function w(){let U=t(),G=yn.filter(X=>!r(X)),te=X=>We[X].parents.every(j=>r(j))?We[X].parents.every(j=>Ot(r(j)).age===2)?"Ready to pair":"Growing":"Find parents";b("Discover","Recipes \xB7 "+G.length+" left","<p>"+(G.length?"Choose a goal. Follow the clues or ask the compass to find the parents.":"All "+yn.length+" recipes discovered! Meet your dragons in Family.")+'</p><div class="nestCards">'+G.map(X=>'<button data-goal="'+X+'" class="grade'+We[X].tier+(s(X)?"":" unknown")+'"><small class="nnumber">'+lp(X)+" "+dp(X)+"</small>"+$r(X)+"<b>"+(s(X)?ct(X):We[X].elements[0])+"</b><small>"+te(X)+"</small></button>").join("")+"</div>","goals")}function E(U){if(r(U)){k(r(U).id);return}if(c("goal",{species:U}),g=!1,m=!1,t().egg){M();return}L()}function C(U,G){return'<button class="kinCard" data-kin="'+U.id+'">'+ia(U.species,Ot(U).age)+"<span><b>"+$i(U)+"</b><small>"+G+"</small></span></button>"}function P(){let U=t(),G=io(U),te=[...U.roster].reverse(),X=te.filter(J=>Ot(J).age===2).length,j=G===yn.length;b(j?"The whole family":G?"Family tree":"Five founders",G+" / "+yn.length+" hatched \xB7 "+X+" adults",'<div class="kinStats">'+it(j?"crown":"heart")+"<div><b>"+(j?"All nine generations!":"Follow a family line")+'</b><p>Tap a dragon to see its parents, offspring and lessons.</p></div></div><div class="kinList">'+te.map(J=>C(J,J.generation?Ml[Ot(J).age]+" \xB7 Gen "+J.generation:"Founder")).join("")+"</div>","family")}function k(U,G=!1,te=""){let X=t(),j=i(U);if(!j){L();return}d=U;let H=j.species,J=Ot(j),oe=J.age,fe=X.roster.filter(He=>He.parents.includes(U)),me=qt(e.log(),H),Pe=yn.filter(He=>We[He].parents.includes(H)&&!r(He)),Ye=io(X)===yn.length,z=hp((G?hf(H,4,"opened"):"")+'<button id="littleOne" aria-label="Greet '+ct(H)+'">'+ia(H,oe)+"</button>"+(G?'<div class="hatchGlints" aria-hidden="true">'+Array.from({length:12},(He,_e)=>'<i style="--angle:'+_e*30+'deg">\u2726</i>').join("")+"</div>":""),"babyView"+(G?" hatched":""))+'<div class="eggType">'+Xg(H)+"<span>"+We[H].elements.join(" \xB7 ")+"</span></div>",tt=J.lesson?Ii("lesson",it("fly")+(oe?"Sunset flight":"First flight"),!0):"",ke=j.generation?Ii("showBuddy",it("heart")+(H===X.featured?"Remove from island":"Show on island")):"",Ne=(te?'<p class="lessonWin" role="status">'+te+"</p>":"")+"<h3>"+Ml[oe]+" \xB7 "+up(j)+"</h3>"+(oe!==2?'<div class="growthMeter"><i id="growing" style="width:'+100*J.progress+'%"></i></div><p>Adult in <b id="timeLeft">'+du(J.remaining)+"</b>. "+(J.lesson?"Fly together to grow faster.":"Growing even while you\u2019re away.")+"</p>":"<p>"+(Pe.length?Pe.length+(Pe.length===1?" new pairing":" new pairings")+" to discover.":"All pairings found.")+"</p>")+tt+Ii("nextEgg",eo()+(Ye?"All "+yn.length+" hatchlings":X.egg?"Back to egg":"Next pairing"),!tt)+(j.generation&&X.featured===H?Ii("seeBuddy","Visit on Starfall Cay"):""),we='<section class="pedigree">'+(j.generation?'<h3>Parents</h3><div class="kinList">'+j.parents.map(He=>C(i(He),up(i(He)))).join("")+"</div>":"")+(fe.length?'<h3>Offspring</h3><div class="kinList">'+fe.map(He=>C(He,up(He))).join("")+"</div>":"")+(Pe.length?'<h3>Possible offspring</h3><div class="offspring">'+Pe.map(He=>'<button data-goal="'+He+'">'+o(He)+" "+dp(He)+"</button>").join("")+"</div>":"")+Ii("inWild",it("journal")+(me?"View field notes":"Find in the wild"))+ke+"</section>";b($i(j),G?"Just hatched \xB7 "+io(X)+" / "+yn.length:"N\xBA "+lp(H)+" \xB7 "+Ml[oe],fp(z,Ne)+we,"profile","nestHome"),e.graphics()==="live"&&(u=Hg(H,a("littleOne"),e.low(),oe)),oe!==2&&(y=window.setInterval(()=>{let He=Ot(i(U));if(He.age!==oe){let _e=n.scrollTop;k(U,!1,ct(H)+" grew up!"),n.scrollTop=_e,e.update();return}a("timeLeft").textContent=du(He.remaining),a("growing").style.width=He.progress*100+"%"},1e3))}function D(){let U=i(d),G=U.species,te=Ot(U);if(!te.lesson){k(d);return}let X=te.age;b(X?"Sunset flight":"First flight",ct(G)+" \xB7 "+Ml[X],'<div id="flightLesson"></div>',"lesson","backBaby"),u=Wg(a("flightLesson"),{species:G,age:X,path:Qu(G,X),portrait:ia(G,X),low:e.low(),sound:()=>e.play("gate",G),finish:j=>{if(!n.open||p!=="lesson")return;c("lesson",{species:G,age:X,path:j});let H=Ot(i(d));e.update(),e.play("memory",G),k(d,!1,i(d).lessons!==U.lessons?H.age>X?ct(G)+" grew into "+(H.age===1?"a young dragon!":"an adult!"):"Flight complete \xB7 Growth boosted!":"A birthday during your flight!")}})}function B(U){let G=r(t().featured);if(!G){U.hidden=!0,U.innerHTML="";return}U.innerHTML=ia(G.species,Ot(G).age),U.setAttribute("aria-label","Visit "+ct(G.species)+" in the nursery")}function N(){e.log().nursery?.featured&&B(document.getElementById("companion"))}function W(){let U=r(t().featured);U?k(U.id):A()}function Z(U){let{id:G,dataset:te}=U;if(G==="nursery")return A(),!0;if(te.breed)return E(te.breed),!0;if(!n.open||!n.classList.contains("nursery"))return!1;if(G==="nestHome")L();else if(G==="families")P();else if(G==="goals")w();else if(te.goal)E(te.goal);else if(G==="unpin")c("goal",{species:null}),g=!1,m=!1,T(),L();else if(G==="pairA"||G==="pairB")_(+(G==="pairB"));else if(te.parent)f?h=Number(te.parent):l=Number(te.parent),L();else if(G==="autoPair")t().goal&&!m?(g=!0,T()):Ys(t(),l,h)?.species===qs(t())?.species?g=!g:T(),L();else if(G==="availablePair"){let X=qs({...t(),goal:null});X&&([l,h]=X.parents,m=!0,g=!1),L()}else if(G==="returnGoal")m=!1,L();else if(G==="layEgg")c("pair",{a:l,b:h}),e.play("friend",i(l).species),L();else if(G==="careTip"){let X=t().egg;X&&(a("careHint").textContent="Try "+cp[ba(X.species)[X.stage]]+". "+Nl(X.species,X.stage))}else if(te.care){let{species:X,stage:j}=t().egg;c("tend",{species:X,stage:j,step:te.care}),t().egg.stage===j?(a("careHint").textContent="Try again. "+Nl(X,j),U.classList.add("wrong")):(e.play(te.care,X),M())}else if(G==="releaseEgg")c("release",{species:t().egg.species}),L();else if(G==="hatch"){let X=t().egg.species;c("hatch",{species:X}),t().egg||(e.play("hatch",X),e.update(),k(t().roster.length,!0))}else if(G==="nextEgg")g=!1,m=!1,t().goal||T(),L();else if(te.kin)k(Number(te.kin));else if(G==="lesson")D();else if(G==="backBaby")k(d);else if(G==="showBuddy"){let X=i(d).species;c("feature",{species:t().featured===X?null:X}),e.update(),k(d)}else if(G==="seeBuddy")e.returnToIsland();else if(G==="littleOne")e.play("select",i(d).species),!e.low()&&!U.classList.contains("babyReady")&&U.animate([{translate:"0 0"},{translate:"0 -10px",offset:.43},{translate:"0 0"}],{duration:420});else if(G==="inWild")e.trail(i(d).species);else return!1;return!0}return{open:A,featured:W,stop:x,input:Z,companion:B,refreshBuddy:N}}var wl,Qg,Ml,lp,dp,Xg,$i,qg,cp,du,ia,hp,up,fp,Ii,$g=Ie(()=>{ls();Xu();js();sp();Js();Yl();uf();Og();Gg();Zg();wl=8,Qg=Math.ceil(yn.length/wl),Ml=["Baby","Young","Adult"],lp=n=>String(We[n].no).padStart(2,"0"),dp=n=>'<span class="nstars" aria-hidden="true">'+"\u2726".repeat(We[n].tier+1)+"</span>",Xg=n=>'<span class="nrank grade'+We[n].tier+'">'+dp(n)+" "+We[n].rarity+"</span>",$i=n=>ct(n.species)+(n.species==="ember"?" "+(n.id===1?"I":"II"):""),qg={warm:"day",mist:"rain",sing:"sound",shine:"crown"},cp={warm:"Warm",mist:"Mist",sing:"Sing",shine:"Shine"},du=n=>{let e=Math.ceil(n/1e3),t=Math.ceil(e/60),i=Math.floor(t/60);return e<=0?"Ready":e<180?Math.floor(e/60)+"m "+String(e%60).padStart(2,"0")+"s":i>=24?Math.floor(i/24)+"d "+i%24+"h":i?i+"h "+t%60+"m":t+" min"},ia=(n,e)=>{let t=yn.indexOf(n);if(e===2||t<0)return $r(n);let i=t%wl*100/(wl-1),r=Math.floor(t/wl)*100/Math.max(1,Qg-1);return'<span class="nurMini age'+e+'" aria-hidden="true" style="background-size:'+wl*100+"% "+Qg*100+"%;background-position:"+i+"% "+r+'%"></span>'},hp=(n,e)=>'<div class="nestView '+e+'">'+Bg()+n+"</div>",up=n=>n.generation?"Generation "+n.generation:"Founder",fp=(n,e)=>'<div class="nestRow"><div class="nestLeft">'+n+'</div><div class="nestRight">'+e+"</div></div>",Ii=(n,e,t=!1)=>'<button id="'+n+'" class="wide'+(t?" gold":"")+'">'+e+"</button>"});var jg,Jg=Ie(()=>{jg={width:198,height:170,floor:148,size:166,ids:["ember","brook","fern","voltclaw","ashdrift","cinderwing","duskfire","nightveil","wraith","nightbolt","umbra"],frames:{idle:10,walk:12,flight:12,sleep:6,strike:10,play:10}}});function Kg(n){let e=new ti(1,1,{count:2,samples:2,resolveDepthBuffer:!1}),[t,i]=e.textures;i.generateMipmaps=!0,i.minFilter=Vi;let r={base:{value:t},mask:{value:i},stepUV:{value:new Xe},lod:{value:0}},s=new sn({uniforms:r,depthTest:!1,depthWrite:!1,blending:Si,vertexShader:`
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
    `}),o=new ze(new Mi(2,2),s);return o.frustumCulled=!1,{render(a,c,l,h,f){e.setSize(l,h),n.setRenderTarget(e),n.render(a,c),n.setRenderTarget(null);let d=2.15*f;r.stepUV.value.set(d/l,d/h),r.lod.value=Math.max(0,Math.log2(3.7*d)),n.render(o,c)},dispose(){o.geometry.dispose(),s.dispose(),e.dispose()}}}function e2(n,e){let t=new Map,i=document.createElement("canvas"),r=i.getContext("2d");function s(a,c,l,h,f,d){let p=Math.min(6,Math.max(1.5,Math.round(4.3/d)*.5)),y=[c,l,h,f,p].join("/"),g=t.get(y);if(g)return t.delete(y),t.set(y,g),g;let m=Math.ceil(p*3.5),u=document.createElement("canvas");u.width=n+2*m,u.height=e+2*m,i.width!==u.width&&(i.width=u.width,i.height=u.height),r.globalCompositeOperation="source-over",r.clearRect(0,0,i.width,i.height);for(let v=0;v<16;v++){let T=v*Math.PI/8;r.drawImage(a,l*n,h*e,n,e,m+p*Math.cos(T),m+p*Math.sin(T),n,e)}r.globalCompositeOperation="source-in",r.fillStyle=f,r.fillRect(0,0,i.width,i.height);let x=u.getContext("2d");x.shadowColor=f,x.shadowBlur=p*2.5,x.drawImage(i,0,0);let b={image:u,pad:m};if(t.size>=64){let v=t.keys().next().value;t.get(v).image.width=0,t.delete(v)}return t.set(y,b),b}function o(){for(let{image:a}of t.values())a.width=0;t.clear(),i.width=0}return{get:s,clear:o}}var t2=Ie(()=>{en()});function MM(n){return new sn({side:mt,vertexColors:!0,uniforms:{sleeping:{value:!1},joints:{value:new Float32Array(pp*16)},facing:{value:1},rim:{value:new gt}},vertexShader:`
      uniform bool sleeping;
      uniform mat4 joints[${pp}];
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
    `})}function wM(n){let e=l=>n.root.getObjectByName(l),t=e("Head"),i=e("Tail swivel"),r=e("Breast and neck"),s=e("Neck"),o=[e("Left wing"),e("Right wing")],a=[e("Left eyelid"),e("Right eyelid")],c=["Front L","Front R","Hind L","Hind R"].map((l,h)=>{let f=e(l+" upper"),d=e(l+" shank"),p=e(l+" paw"),{x:y,y:g}=d.position,{x:m,y:u}=p.position,x=Math.hypot(y,g),b=Math.hypot(m,u),v=y+m+(h<2?.5:.22);return T=>{f.position.y=h<2?2.048:1.89;let A=g+u+T,S=Math.hypot(v,A),L=Math.atan2(A,v)-Math.acos(Math.min(1,Math.max(-1,(x*x+S*S-b*b)/(2*x*S)))),_=Math.atan2(A-x*Math.sin(L),v-x*Math.cos(L));f.rotation.z=L-Math.atan2(g,y),d.rotation.z=_-Math.atan2(u,m)-f.rotation.z,p.rotation.z=-f.rotation.z-d.rotation.z}});return({pose:l,p:h})=>{let f=l==="play"?"strike":l==="sleep"?"idle":l;n.root.position.y=0,n.pose(f,Ko[f]*h,h);let d=Math.sin(Math.PI*2*h);if(l==="flight"){let p=.26*(Math.sin(2*Math.PI*h-.3)-1);o[0].rotation.x-=p,o[1].rotation.x+=p}else if(l==="sleep"){let p=.77-.021*d;n.root.position.y=-p;for(let y of c)y(p);r.scale.y*=.81,s.position.y-=.31,t.rotation.z=-.73+.032*d,t.rotation.y=-.34+.023*d;for(let y of a)y.scale.y=.19;for(let y of o)y.rotation.z+=.14;i.rotation.z+=.16}else if(l==="play"){let p=Math.sin(Math.PI*h)**2;t.rotation.z+=.42*p,t.rotation.y-=.18*p,o.forEach((y,g)=>{y.rotation.x+=(g?1:-1)*.34*p*Math.sin(Math.PI*4*h)}),i.rotation.z-=.18*p}}}function SM(n){let e=Jo(n,!0),t=wM(e),i=[],r=0,s=0;if(e.root.traverseVisible(g=>{if(!(g instanceof ze))return;i.push(g);let m=g.geometry,u=m.attributes.position.count;r+=u,s+=m.index?.count??u}),i.length>pp)throw Error("Too many animated parts in "+n);let o=new ht,a=new Vt(new Float32Array(3*r),3),c=new Vt(new Float32Array(3*r),3),l=new Vt(new Float32Array(3*r),3),h=new Vt(new Uint8Array(2*r),2),f=new(r>=65536?Uint32Array:Uint16Array)(s),d=new ht,p=0,y=0;return i.forEach((g,m)=>{let u=g.geometry,x=u.attributes,b=x.position.count;a.array.set(x.position.array,p*3),c.array.set(x.normal.array,p*3),l.array.set(x.color.array,p*3);let v=g.material,T=g.name.startsWith("Amber iris")?1:v.isMeshStandardMaterial?v.roughness<.45?19:3:0;for(let A=0;A<b;A++)h.setXY(p+A,m,T);for(let A=0;A<(u.index?.count??b);A++)f[y++]=p+(u.index?u.index.getX(A):A);p+=b,g.geometry=d}),o.setAttribute("position",a),o.setAttribute("normal",c),o.setAttribute("color",l),o.setAttribute("pivot",h),o.setIndex(new Vt(f,1)),{geo:o,pose(g,m){t(g),e.root.updateMatrixWorld(!0);for(let u=0;u<i.length;u++)i[u].matrixWorld.toArray(m,u*16)}}}function TM(n,e=!1,t=!1){let i={alpha:!0,antialias:e,depth:e,powerPreference:"low-power",preserveDrawingBuffer:!0},r=n.getContext("webgl2",i);if(!r)throw Error("WebGL2 unavailable");if(t){let g=r.getExtension("WEBGL_debug_renderer_info");if(g&&/swiftshader|llvmpipe|software rasterizer/i.test(r.getParameter(g.UNMASKED_RENDERER_WEBGL)))throw r.getExtension("WEBGL_lose_context")?.loseContext(),Error("Use the baked poses on software graphics")}let s=new zr({canvas:n,context:r,...i}),o=new wi(0,1,1,0,.1,3e4);o.position.z=16e3;let a=new pr,c=e?null:Kg(s),l=new Map,h=[],f=new xt,d=new xt().makeRotationX(15*n2);function p(g,m,u,x){let b=Math.round(g*u),v=Math.round(m*u);(n.width!==b||n.height!==v)&&s.setSize(b,v,!1),o.top=m,o.right=g,o.updateProjectionMatrix();for(let T=x.length;T<h.length;T++)h[T].visible=!1;x.forEach((T,A)=>{let{id:S,dir:L,tilt:_=0,x:M,y:w}=T;l.has(S)||l.set(S,SM(S));let E=l.get(S),C=h[A];C||(C=new ze(E.geo,MM(e)),C.frustumCulled=!1,C.matrixAutoUpdate=!1,a.add(C),h.push(C)),C.visible=!0,C.geometry=E.geo;let P=C.material.uniforms;if(P.facing.value=L,P.sleeping.value=T.pose==="sleep",T.highlight){let D=parseInt(T.highlight.slice(1),16);P.rim.value.set((D>>16)/255,(D>>8&255)/255,(D&255)/255,1)}else P.rim.value.set(0,0,0,0);E.pose(T,P.joints.value);let k=T.w/_M;C.matrix.makeRotationZ(-_).multiply(f.makeScale(L*k,k,k)).multiply(d).multiply(f.makeRotationY(-27*n2)).setPosition(M,m-w,A*1024),C.matrixWorldNeedsUpdate=!0}),c?c.render(a,o,b,v,u):s.render(a,o)}function y(){c?.dispose();for(let g of h)g.material.dispose();for(let g of l.values())g.geo.dispose();h.length=0,l.clear(),a.clear(),s.dispose()}return{render:p,dispose:y}}async function AM(n){let e=n.getContext("2d");if(!e)throw Error("Expected a fresh canvas for sprites");let{width:t,height:i,floor:r,size:s,ids:o,frames:a}=jg,c={};await Promise.all(Object.entries(a).map(async([f,d])=>{let p=new Image;if(p.src="flock-"+f+".webp",await p.decode(),p.width!==t*Number(d)||p.height!==i*o.length)throw Error("Mismatched world sprite cells in "+f);c[f]=p}));let l=e2(t,i);function h(f,d,p,y){(n.width!==Math.round(f*p)||n.height!==Math.round(d*p))&&(n.width=Math.round(f*p),n.height=Math.round(d*p)),e.resetTransform(),e.clearRect(0,0,n.width,n.height);let g=y.map(({id:m,pose:u,p:x,w:b,tilt:v=0,dir:T,x:A,y:S,highlight:L})=>{let _=o.indexOf(m);if(_===-1)throw Error("Unknown guest "+m);let M=Math.round((x-Math.floor(x))*a[u])%a[u],w=b/s,E=w*Math.cos(v),C=w*Math.sin(v),P=()=>e.setTransform(E*T*p,C*T*p,-C*p,E*p,A*p,S*p);if(L){let{image:k,pad:D}=l.get(c[u],u,M,_,L,w);P(),e.drawImage(k,-t/2-D,-r-D)}return{at:P,pose:u,row:_,col:M}});for(let{at:m,pose:u,row:x,col:b}of g)m(),e.drawImage(c[u],b*t,x*i,t,i,-t/2,-r,t,i)}return{render:h,dispose(){l.clear();for(let f of Object.values(c))f.removeAttribute("src")}}}async function i2(n,e,t=!1){return e?AM(n):TM(n,!1,t)}var n2,_M,pp,r2=Ie(()=>{en();cu();hu();Jg();t2();n2=Math.PI/180,_M=6.45,pp=32});function EM(n,e,t){let i=n.createGain();i.gain.value=0,i.gain.setTargetAtTime(.85,n.currentTime,.023),i.connect(n.destination);let r=n.createBuffer(1,Math.ceil(n.sampleRate*2.7),n.sampleRate),s=r.getChannelData(0);for(let S=0;S<s.length;S++)s[S]=Math.random()*2-1;let o=n.createStereoPanner?.(),a=n.createStereoPanner?.();o&&a&&(o.pan.value=-.68,a.pan.value=.68,o.connect(i),a.connect(i));let c=[];function l(S){let L=n.createBufferSource(),_=n.createBiquadFilter(),M=n.createBiquadFilter(),w=n.createGain();if(L.buffer=r,L.loop=!0,_.type="highpass",_.frequency.value=S?96:460,M.type="lowpass",M.frequency.value=S<0?820:S>0?1130:4400,_.Q.value=M.Q.value=.58,w.gain.value=S?.036:t*.037,L.connect(_).connect(M).connect(w).connect((S<0?o:S>0?a:null)??i),L.start(0,_r(0,2.6)),c.push(L),S){let E=n.createOscillator(),C=n.createGain();E.frequency.value=S<0?.11:.076,C.gain.value=S*.022,E.connect(C).connect(w.gain),E.start(),c.push(E)}return w.gain}l(-1),l(1);let h=l(0);function f(S,L,_,M,w,E="sine",C=i,P=.012){let k=n.currentTime+_,D=n.createGain();D.gain.setValueAtTime(0,k),D.gain.linearRampToValueAtTime(w,k+P),D.gain.exponentialRampToValueAtTime(w*.001,k+M),D.connect(C);function B(N){N.setValueAtTime(S,k),N.exponentialRampToValueAtTime(L,k+M*.61)}if(E==="air"){let N=n.createBufferSource(),W=n.createBiquadFilter();W.type="bandpass",W.Q.value=.78,B(W.frequency),N.buffer=r,N.connect(W).connect(D),N.start(k,_r(0,1.7)),N.stop(k+M)}else{let N=n.createOscillator();N.type=E,B(N.frequency),N.connect(D),N.start(k),N.stop(k+M)}}function d(S,L,_,M,w){f(S*1.004,S,L,_,M,"sine",w),f(S*2.02,S*2,L,_*.43,M*.21,"sine",w)}let p=n.currentTime+_r(1.2,3.8),y=n.currentTime+_r(11,23),g=-1,m=-1,u=-1,x=-1,b=-1;function v(S,L){let _=n.currentTime;if(L!==t&&(t=L,h.setTargetAtTime(L*.037,_,.38)),_>=p){let M=Math.random()<.5?o:a,w=(1-.72*L)*.011;if(S>.55){let E=_r(2700,3250);for(let C=0;C<6;C++)f(E,E*1.04,C*.068+(C>=3?.17:0),.062,w*.42,"sine",M)}else{let E=_r(1240,1690);f(E,E*1.56,0,.19,w,"sine",M,.055),f(E*1.31,E*.78,.174,.22,w*.86,"sine",M,.034),Math.random()<.55&&f(E*.9,E*1.2,.53,.17,w*.49,"sine",M,.04)}p=_+_r(4,11)+t*6}_>=y&&_-m>2&&_-u>2&&((S>.55?[494,740,587]:[587,880,659]).forEach((w,E)=>d(w,E*_r(.28,.44),1.65,.016-E*.002,E===1?a:o)),y=_+_r(21,44))}function T(S,L){let _=n.currentTime;if(S==="tap"){if(_-g<.075)return;g=_,f(620,815,0,.097,.075);return}let[M,w,E]=pu[L]||pu.ember;if(S==="hatch"){if(_-b<.48)return;b=_;for(let P of[0,.063])f(3100,660,P,.066,.108,"air",i,.002),f(760,245,P,.048,.04,"triangle",i,.003);f(w*.75,E,.105,.14,.047),[M,w,E,E*1.5].forEach((P,k)=>d(P,.18+.096*k,.54+k*.095,.072));return}if(S==="warm"||S==="mist"||S==="sing"||S==="shine"||S==="gate"){if(_-x<.046)return;x=m=_,S==="warm"?(f(245,1080,0,.34,.085,"air",i,.053),f(M*.6,M,.018,.39,.087,"triangle",i,.041)):S==="mist"?(f(2600,1300,0,.3,.077,"air",i,.036),f(w,w*2,.04,.11,.051),f(E,E*1.7,.122,.105,.044)):S==="sing"?(f(M*.95,M,.016,.24,.075),f(M,w,.116,.28,.062),f(E,E*1.014,.206,.285,.06)):S==="shine"?(d(w*1.5,.012,.28,.054),d(E*2,.084,.39,.048)):d(E,.012,.185,.064);return}if(S==="friend"||S==="memory"||S==="beacon"){if(_-u<.35)return;u=_,(S==="beacon"?[294,440,587,740,880,1175]:S==="memory"?[M,w,E,E*1.5]:[M,w,E]).forEach((P,k)=>d(P,.06+k*.136,.85,.094-k*.006));return}if(!(_-m<.092))if(m=_,S==="fly"){for(let C of[0,.36,.73])f(260,1640,C,.39,.17,"air",i,.132);d(w,.16,.42,.065),d(E,.42,.6,.075)}else if(S==="feed"){for(let C of[0,.14])f(325,130,C,.125,.087,"triangle"),f(1130,470,C,.1,.085,"air");f(M,w,.32,.28,.081)}else{let C=L==="voltclaw"||L==="nightbolt",P=L==="nightveil"||L==="wraith"||L==="umbra",k=C?.081:P?.15:.116;(S==="play"?[w,M,E,E*1.5]:[M,w,E]).forEach((B,N)=>{f(B*(C?1.23:.935),B,N*k,k*2.5,.088,P?"sine":"triangle"),f(B*2,B*2.03,N*k,k*2.1,.023)}),P?f(E*.5,E*.5,.15,.59,.06,"sine",i,.093):L==="brook"?f(M,M*2,.24,.18,.066):L==="fern"?f(490,170,.09,.21,.14,"air"):f(400,C?3300:1400,0,.36,.082,"air",i,.052)}}function A(){let S=n.currentTime;i.gain.setTargetAtTime(0,S,.003);for(let L of c)L.stop(S+.025);setTimeout(()=>i.disconnect(),33)}return{weather:v,play:T,hush:A}}function o2(){let n,e,t=0,i=0,r=!1;function s(l){if(!r)try{if(!l){if(!e)return;e.hush(),e=void 0;let h=n;setTimeout(()=>{!e&&h?.state==="running"&&h.suspend().catch(()=>{})},35);return}if(!n||n.state==="closed"){let h=window.AudioContext||window.webkitAudioContext;if(!h)return;n=new h,e=void 0}n.state!=="running"&&n.resume().catch(()=>{}),e??(e=EM(n,t,i))}catch{e=void 0}}function o(l,h){t=s2(l),i=s2(h),n?.state==="running"&&e?.weather(t,i)}function a(l,h="ember"){n?.state==="running"&&e?.play(l,h)}function c(){if(r)return;s(!1),r=!0;let l=n;n=void 0,l&&l.state!=="closed"&&setTimeout(()=>l.close().catch(()=>{}),39)}return{enable:s,weather:o,play:a,dispose:c}}var pu,mp,s2,_r,a2=Ie(()=>{ls();pu={ember:[294,440,587],brook:[440,494,659],fern:[196,294,247],voltclaw:[587,880,740],ashdrift:[330,294,440],cinderwing:[392,494,784],duskfire:[220,165,330],nightveil:[247,370,294],wraith:[370,659,494],nightbolt:[494,370,740],umbra:[147,294,220]},mp=[220,247,294,330,370,440,494,587,659,740,880,988,1175];je.forEach((n,e)=>{if(pu[n])return;let t=e%6,i=Math.floor(e/6);pu[n]=[mp[t],mp[t+1+i%3],mp[t+4+Math.floor(i/3)]]});s2=n=>Math.min(1,Math.max(0,n||0)),_r=(n,e)=>n+(e-n)*Math.random()});function Di(n,e,t,i,r,s){return Object.freeze({id:n,x:e,y:t,w:i,dir:r,kind:s})}function f2(n,e){n.pose="play",n.p=e;let t=Fs(yu*xu((e-.14)/.73))**2;n.lift=n.w*.103*t,n.tilt=-n.dir*.068*Fs(Sl*e)*t,n.status="Playing"}function LM(n,e,t){let i=Bs[n],[r,s,o,a,c,l,h,f]=gu[n],d=Us((e+s)/r)*r,p=u2.has(i.id),y={...i,pose:"idle",p:Us(e/3+n*.382),lift:0,tilt:0,status:t?p?"On night watch":"Resting":h};function g(m,u,x,b,v,T){let A=xu((d-m)/u),S=Os(A);y.x+=i.dir*Xn(x,b,S),y.y+=Xn(v,T,S)+l*.5*Fs(yu*S),y.dir=i.dir*Math.sign(b-x),A>0&&A<1&&(y.pose="walk",y.p=Us(S*h2(1,Math.round(Math.abs(b-x)/(.178*i.w)))),y.status=f)}if(d<8+c){g(.3+c,1.55,0,o,0,l);let m=d-(3.1+c);m>=0&&m<1.2&&f2(y,m/1.2)}else if(d<r-4){g(8.32+c,3.5,o,-a,l,-l*.5);let m=13.1+c;(t?!p:(gp((e+s)/r)+n)%4===0)&&d>=m&&d<r-5&&(y.pose="sleep",y.p=Us((d-m)/4),y.status="Napping")}else g(r-3.8,2.25,-a,0,-l*.5,0);return y}function c2(n,e,t,i,r=1){let s=Bs[e],[,,,,,,,,o,a,c]=gu[e],l=Fs(yu*t)**2,h=Os(ra(t,1-t)*4)*r,f=l**.78,d=Us(i/1.35);n.x=Xn(n.x,s.x+a*f,h),n.y=Xn(n.y,s.y+f*(20+24*Fs(Sl*t)),h),n.lift=Xn(n.lift,f*(c+20+24*Fs(Sl*t)+5*CM(Sl*d)),h),n.tilt=Xn(n.tilt,-Math.sign(a)*.138*Fs(Sl*t)*f,h),n.dir=Math.sign(a)*(t<.5?1:-1),n.pose="flight",n.p=d,n.status=o}function RM(n,e){let t=n[6];if(t.lift<25)return;let i=Os((t.lift-25)/128);for(let r=0;r<4;r++){let s=n[r],o=Math.sign(Bs[r].x);s.x=Xn(s.x,o*(r===1||r===2?202:338),i),r!==e&&i>0&&i<1&&s.pose!=="play"&&(s.pose="walk",s.p=Us(3*i),s.dir=o*(t.dir===1?1:-1),s.status="Following the flock")}}function mu(n){let e=gp((n-6)/19),t=n-6-e*19;return{index:t<d2?PM[(e%11+11)%11]:-1,seconds:t}}function IM(n,e,t){let{age:i,duration:r}=e,s=ra(.95,r*.21),o=l=>{let{index:h}=mu(l);return h!==-1&&h!==t?s:0},a=o(n-i),c=r-o(n-i+r);return{phase:xu((i-a)/(c-a)),remaining:i<a?1-Os(i/a):i>c?Os((i-c)/(r-c)):0}}function p2(n,e={}){Number.isFinite(n)||(n=0);let{night:t=!1,rain:i=!1,low:r=!1,action:s}=e,o=s&&kM.has(s.pose)&&Number.isFinite(s.age)&&Number.isFinite(s.duration)&&s.age>=0&&s.age<s.duration?Bs.findIndex(f=>f.id===s.id):-1,{index:a,seconds:c}=mu(n),l=o>=0&&s.pose==="flight"?IM(n,s,o):null,h=Bs.map((f,d)=>{if(r){let T=o===d?s.pose:t&&!u2.has(f.id)?"sleep":"idle",A={idle:0,sleep:.18,play:.41,strike:.59,flight:.88}[T],L={idle:i?l2[f.id]:t?"On night watch":gu[d][6],sleep:"Napping",play:"Playing",strike:"Practising",flight:gu[d][8]}[T];return{...f,pose:T,p:A,status:L,lift:0,tilt:0}}let p=LM(d,n,t);if(i&&p.pose==="idle"&&(p.status=l2[f.id]),d===a){let T=l&&d!==o?l.remaining:1;T>0&&c2(p,d,c/d2,c,T)}if(o!==d)return p;if(l)return l.remaining>0?p.status=l.phase===0?"Taking off":"Landing":c2(p,d,l.phase,s.age),p;let y=n-s.age,g=mu(y).index===d||mu(y+s.duration).index===d,m=g?0:Os(ra(s.age,s.duration-s.age)/ra(.58,s.duration*.35)),u=s.from;!g&&u?.id===f.id&&u.pose!=="flight"&&Number.isFinite(u.x)&&Number.isFinite(u.y)&&(p.x=Xn(p.x,u.x,m),p.y=Xn(p.y,u.y,m),(u.dir===1||u.dir===-1)&&(p.dir=u.dir));let x=s.age/s.duration,b=p.lift*(1-m),v=p.tilt*(1-m);return s.pose==="play"?(f2(p,x),p.lift+=b,p.tilt+=v):(p.lift=b,p.tilt=v,p.pose=s.pose,p.p=s.pose==="sleep"?Us(s.age/4):x,p.status=s.pose==="sleep"?"Napping":"Practising"),p});if(!r&&o>=0){let f=s.from,d=h[o];if(f?.id===d.id&&(f.pose==="flight"||f.lift>0)&&[f.x,f.y,f.lift,f.tilt].every(Number.isFinite)){let p=Os(s.age/ra(.78,s.duration*.65));d.x=Xn(f.x,d.x,p),d.y=Xn(f.y,d.y,p),d.lift=Xn(f.lift,d.lift,p),d.tilt=Xn(f.tilt,d.tilt,p)}}return RM(h,o),h}var Bs,gu,Fs,CM,yu,ra,h2,gp,Us,Xn,xu,Os,Sl,u2,l2,PM,d2,kM,m2=Ie(()=>{Bs=Object.freeze([Di("ashdrift",-310,-42,130,1,"fire"),Di("cinderwing",-105,-64,149,-1,"fire"),Di("brook",109,-69,158,1,"tide"),Di("nightveil",312,-43,133,-1,"star"),Di("fern",-221,100,164,1,"grove"),Di("voltclaw",221,102,163,-1,"star"),Di("ember",0,155,234,1,"fire"),Di("duskfire",-329,241,152,1,"fire"),Di("nightbolt",332,242,153,-1,"star"),Di("wraith",-145,315,149,-1,"tide"),Di("umbra",148,322,180,1,"star")]),gu=[[31,1,32,17,0,4,"Watching the embers","Following sparks","Riding the smoke",-55,46],[31,1,26,20,.6,6,"Warming up","Exploring","Circling the falls",91,150],[37,17,24,25,.6,2,"Listening to water","Following ripples","Skimming the pool",-91,149],[37,17,32,16,0,7,"On lookout","Patrolling","Gliding over the reef",69,42],[29,7,16,33,0,-4,"Sunbathing","Foraging","Gliding over flowers",14,28],[29,7,16,33,.6,-2,"Gathering sparks","Chasing sparks","Darting about",-20,27],[24,0,16,16,.3,-8,"Watching the flock","Exploring","Soaring over the pool",15,283],[33,11,18,20,.6,8,"Basking","Searching the shore","Riding a thermal",-145,22],[41,26,15,16,0,10,"On lookout","Patrolling","Banking by the shore",134,26],[33,11,18,42,0,-8,"Daydreaming","Following the mist","Drifting on a breeze",-24,44],[41,26,14,39,.6,-8,"Watching the tide","Inspecting the beach","Surveying the bay",22,44]],{sin:Fs,cos:CM,PI:yu,min:ra,max:h2,floor:gp}=Math,Us=n=>n-gp(n),Xn=(n,e,t)=>n+(e-n)*t,xu=n=>ra(1,h2(0,n)),Os=n=>{let e=xu(n);return e*e*(3-2*e)},Sl=2*yu,u2=new Set(["nightveil","nightbolt","umbra","wraith"]),l2={ashdrift:"Watching the mist",cinderwing:"Chasing steam",brook:"Catching raindrops",nightveil:"Listening to rain",fern:"Drinking from leaves",voltclaw:"Watching the storm",ember:"Keeping warm",duskfire:"Warming up",nightbolt:"Listening for thunder",wraith:"Blending into mist",umbra:"Watching the clouds"};PM=[2,7,5,1,10,0,6,8,4,3,9],d2=8.1,kM=new Set(["flight","play","sleep","strike"])});function sa(n,e){let t=e>n,i=Math.max(.145,Math.min((n-8)/1470,(e-(t?148:72))/1110)),r=Math.max(i,Math.min(n/(t?1150:1390),t?e/1300:(e-76)/925));return{fit:i,start:r,max:Math.max(1.65,Math.min(n,e)/245),x:n*.5,y:e*(t?.48:.47)}}function jr(n,e,t,i=!1){let r=sa(e,t),s=fn(n.z,r.fit,r.max),o=Math.max(0,810-e*.38/s),a=Math.max(0,665-t*.3/s);return{x:fn(n.x,-o,o),y:fn(n.y,-a,a),z:s}}function g2(n,e){let t=new Map,i=!1,r,s,o,a,c=([p,y])=>Math.max(12,Math.hypot(p.x-y.x,p.y-y.y)),l=([p,y])=>y?{x:(p.x+y.x)/2,y:(p.y+y.y)/2}:p;function h(){o=[...t.values()],r=l(o),s={...e.camera()}}let f=p=>({x:p.clientX,y:p.clientY});n.addEventListener("pointerdown",p=>{p.button===0&&(t.size||(i=!1,a=p.target.closest("button"),e.unlock()),t.set(p.pointerId,f(p)),t.size>1&&(i=!0),n.setPointerCapture(p.pointerId),h())}),n.addEventListener("pointermove",p=>{if(!t.has(p.pointerId))return;t.set(p.pointerId,f(p));let y=[...t.values()],g=l(y),m=g.x-r.x,u=g.y-r.y;if(!i&&Math.hypot(m,u)<7)return;i=!0;let x=sa(innerWidth,innerHeight),b=fn(s.z*(y.length<2?1:c(y)/c(o)),x.fit,x.max);e.move({x:s.x+(r.x-x.x)/s.z-(g.x-x.x)/b,y:s.y+(r.y-x.y)/s.z-(g.y-x.y)/b,z:b})});function d(p){if(t.delete(p.pointerId)){if(p.type!=="pointerup"&&(i=!0),t.size){h();return}i||e.tap(a,p.clientX,p.clientY),a=null}}for(let p of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(p,d);n.addEventListener("click",p=>{!p.detail&&!p.pointerType&&p.target.closest("button")&&e.tap(p.target.closest("button"))}),n.addEventListener("wheel",p=>{p.preventDefault();let y=sa(innerWidth,innerHeight),g=e.camera(),m=fn(g.z*Math.exp(-p.deltaY*.0017),y.fit,y.max);e.move({x:g.x+(p.clientX-y.x)*(1/g.z-1/m),y:g.y+(p.clientY-y.y)*(1/g.z-1/m),z:m})},{passive:!1}),window.addEventListener("blur",()=>{i=!0,t.clear()})}var fn,y2=Ie(()=>{fn=(n,e,t)=>Math.max(e,Math.min(t,n))});var oa,yp,xp=Ie(()=>{oa={fire:[-350,-196],tide:[350,-196],grove:[-468,95],star:[468,95]},yp={beach:[-113,415],west:[-489,221],east:[493,222]}});function at(n,e,t,i,r,s=1,o=i,a=0){n.fillStyle=r,n.globalAlpha=s,n.beginPath(),n.ellipse(e,t,i,o,a,0,aa),n.fill()}function Nn(n,e,t,i,r,s){if(s<.01)return;let o=n.createRadialGradient(e,t,0,e,t,i);o.addColorStop(0,r),o.addColorStop(.32,r+"9b"),o.addColorStop(1,r+"00"),n.globalAlpha=s,n.fillStyle=o,n.fillRect(e-i,t-i,i*2,i*2)}function Jr(n,e,t,i,r,s=Vs){n.globalAlpha=r,n.fillStyle=s,n.beginPath(),n.moveTo(e,t-i*1.3),n.quadraticCurveTo(e+i*.09,t-i*.1,e+i,t),n.quadraticCurveTo(e+i*.09,t+i*.1,e,t+i*1.3),n.quadraticCurveTo(e-i*.09,t+i*.1,e-i,t),n.quadraticCurveTo(e-i*.09,t-i*.1,e,t-i*1.3),n.fill()}function _p(n,e,t,i,r,s,o,a,c){n.beginPath(),n.ellipse(e,t,i,r,0,o,a),n.globalAlpha=s,n.strokeStyle=Kr,n.lineWidth=c,n.stroke()}function FM(n,e,t){let{rain:i,night:r,dusk:s}=t;for(let o=0;o<2;o++){let a=o?-332:-432,c=o?-246:-350,l=o?53:38,h=o?68:47,f=.55*r+.24*s;Nn(n,0,c,h*1.23,"#46ffff",f*.66);for(let d=0;d<15;d++){let p=Rn(e*(.94+d%6*.095)+d*.418+o*.2),y=.6*p+.4*p*p,g=(d-7)/7.35,m=(l+(h-l)*y*y*(3-2*y))*g+1.7*Ke(p*4+d*.8),u=a+(c-a)*y,x=d%3===0?3.1:1.3,b=bp(u-a,(18+8*tn(d))*p+9);n.fillStyle=d%4===0?"#22fcd7":"#edffff",n.globalAlpha=Ke(p*Fn)*(.38+f*.46+i*.18),n.beginPath(),n.moveTo(m-g*3,u-b),n.lineTo(m+x,u-2),n.lineTo(m,u+2),n.lineTo(m-x,u-6),n.fill()}for(let d=0;d<12;d++){let p=(d-5.5)/5.7,y=Rn(e*.92+d*.737),g=(8+5*Ke(d*4.9))*(1+y);at(n,p*(h-6+y*8),c+2+Ke(d*1.8)*5-y*6,g,Kr,.56*Ke(Fn*y),g*.76)}for(let d=0;d<(i>.4?24:17);d++){let p=Rn(e*(.95+.6*Rn(d*.832))+d*.607),y=(Rn(d*.38)-.5)*1.76*(h+30*p),g=c+6-4*p*(1-p)*(13+16*Rn(d*.433));at(n,y,g,1.3+1.42*Rn(d*.47),"#f8ffff",.88*Ke(Fn*p))}}for(let o=0;o<4;o++){let a=Rn(e*.42+o*.25);_p(n,0,-228,28+82*a,7+29*a,(1-a)*.76,.38+a,.8*Fn+a*.2,1.6)}for(let o=0;o<(i>.08?20:5);o++){let a=Rn(o*.712+e*(o<5?.5:1.5)),c=87*Ke(o*12.27),l=-204+27*tn(o*2.063);o<5?Jr(n,c,l,5*Ke(Fn*a),.86*Ke(Fn*a),Kr):_p(n,c,l,14*a,5*a,i*(1-a),0,aa,1.5)}}function vu(n,e,t,i,r){Nn(n,e,t,29,i,.18+r*.5),at(n,e,t,5.5,i,r*.92,5.8),at(n,e-1,t-1,3,Vs,r*.93,4.2)}function UM(n,e,t,i){for(let[o,[a,c]]of Object.entries(oa)){if(!i(a,c,110,56))continue;let l=a>0?-1:1,h=NM[o],f=o==="fire"||o==="star"?48:o==="grove"?41:43;for(let p of[-1,1])vu(n,a+l*10+p*f,c+12-p*l*4,h,t);let d=.94+.05*Ke(e*4+a);Nn(n,a+l*11,c+13,41,h,(.23+t*.6)*d),t>.02&&(Nn(n,a+l*11,c+14,19,Vs,t*.42),at(n,a+l*11,c+20,17,h,t*.38,4.1))}if(t>.01){for(let o of[-1,1])if(i(-468,52,115,60)&&(vu(n,-468+o*58+7,61-o*6,zs,t),vu(n,-468+o*79+2,30-o*8,"#ff9840",t)),i(0,380,82,95))for(let a of[330,441])vu(n,o*39,a,"#ffad3d",t)}i(344,-329,30,30)&&(Nn(n,344,-329,27,"#acffff",.24+t*.55),Jr(n,344,-332,11,.55+.44*Ke(e*2),Kr)),i(468,-89,46,46)&&(Nn(n,468,-89,42,"#ffbb32",.18+t*.38),Jr(n,482,-99,9,.59+.4*Ke(e*2+2)));let[r,s]=oa.fire;if(i(r,-310,92,140)){Nn(n,r+2,s-145,66,"#ffb11b",.22+.12*Ke(e*5)+.39*t),Nn(n,r+3,s-156,45,"#ff6620",.63*t),n.fillStyle="#fffab1",n.globalAlpha=.9,n.beginPath(),n.moveTo(r-5,s-123),n.bezierCurveTo(r-15,s-130,r+4,s-138,r+6*Ke(e*4.7),s-150-4*Ke(e*6)),n.quadraticCurveTo(r+22,s-119,r-5,s-123),n.fill();for(let o=0;o<9;o++){let a=Rn(o*.62+e*(.45+.14*Ke(o))),c=r+Ke(o*4)*32+a*18+7*tn(e*3+o),l=s-155-a*87;at(n,c,l,1.8+Ke(o),"#ffdf42",Ke(Fn*a),4,-.4)}for(let o of[-53,53])Nn(n,-342+o,-226,14,"#ffd255",t*.72)}}function BM(n,e,t){for(let i of[-1,1]){let r=-308+6*Ke(e*1.5+i),s=-350+i*118+5*tn(e*.69+i),o=-350+i*96;n.globalAlpha=1,n.strokeStyle="#834539",n.lineWidth=2,n.beginPath(),n.moveTo(o,-192),n.quadraticCurveTo(s,-215,s,r),n.stroke(),at(n,o,-191,10,"#633849",.62,4),at(n,o,-193,8,"#502c33",1,4),at(n,o,-195,7,zs,1,4),at(n,o,-198,5,"#9e3b20",1,5),at(n,o-1,-201,3,Vs,.86,2),Nn(n,s,r,48,"#ff7a25",.4+.36*t),at(n,s,r,18,"#9d2626",1,21),at(n,s,r-1,16,"#fb5223",1,19),at(n,s,r-1,11,"#ffac23",1,19),at(n,s,r-1,6,"#ffde55",1,18);for(let c of[-1,1])at(n,s,r+c*19,11,"#812f27",1,4),at(n,s,r+c*19-2,10,zs,1,3),at(n,s-2,r+c*19-3,5,Vs,.84,1.5);Jr(n,s,r,8,1);let a=s+3*Ke(e*2.4);at(n,a,r+29,3,"#d03826",1,7),at(n,a,r+34,2.8,zs)}}function OM(n,e){for(let t of[-1,1]){let i=344+t*119;n.beginPath(),n.moveTo(344+t*8,-332),n.bezierCurveTo(344+t*83,-432,i+t*16,-294,i,-205),n.lineWidth=7,n.globalAlpha=.72,n.strokeStyle="#00b9ea",n.stroke(),n.lineWidth=3,n.strokeStyle=Kr,n.stroke(),at(n,i+5,-187,29,"#0a3458",.39,8),at(n,i,-194,20,"#164e67",1,11),at(n,i,-192,18,zs,1,7),at(n,i,-197,20,"#087c8b",1,8),at(n,i,-201,26,"#13415f",1,10),at(n,i,-204,26,zs,1,10),at(n,i,-205,24,"#0f999f",1,8),at(n,i,-206,23,"#59fff5",.84,6),_p(n,i,-206,18+3*Ke(e*4),5,.85,.1,Fn,2);for(let r=0;r<10;r++){let s=Rn(r*.1+e*.49),o=1-s,a=8*o**3+249*o*o*s+405*o*s*s+119*s**3,c=-332*o**3-3*432*o*o*s-3*294*o*s*s-205*s**3,l=3+2*Ke(r*1.78);at(n,344+t*a,c,l,"#fffef9",.9);let h=Rn(r*.731+e*1.64);at(n,i+22*Ke(r*2.42)*h,-207-61*h*(1-h),2.6,Kr,Ke(h*Fn))}}}function zM(){let n=Array.from({length:9},()=>new Path2D);function e(t,i,r,s,o,a=0){let c=n[t];c.moveTo(i+s*tn(a),r+s*Ke(a)),c.ellipse(i,r,s,o,a,0,aa)}for(let t=0;t<19;t++){let i=t/18,r=-487+206*i,s=139+35*Ke(Fn*.91*i)+10*tn(t*2.6),o=6+5*Rn(t*.583);e(0,r+4,s+5,o*1.3,o*.83),e(1,r+8*tn(t),s+3,o*.92,o*.54,t),e(2,r-7*tn(t),s,o,o*.4,-t),e(3,r+1,s+1,o,o*.89);for(let a=0;a<5;a++){let c=aa*a/5+t;e(t%4===0?4:t%3===1?5:6,r+tn(c)*o*.59,s+Ke(c)*o*.57,o*.45,o*.56,c-1.57)}e(7,r,s,o*.38,o*.38),e(8,r-1,s-1,o*.3,o*.3)}return n}function VM(n,e,t){vp??(vp=zM());let i=["#553e56","#197339","#73af2b","#a53369","#fff7e6","#ffacc3","#ff6b9d","#ef7a1e","#ffec6b"];for(let r=0;r<i.length;r++)n.globalAlpha=r===0?.37:r<4?.88-t*.48:1-t*.31,n.fillStyle=i[r],n.fill(vp[r]);for(let r=0;r<17;r++){let s=Rn(.18*e+r*.467),o=-510+149*s+26*tn(r*.79+s*6),a=-57+213*s+32*Ke(r*2.3),c=Ke(s*Fn);at(n,o,a,6,r%3?"#ffb8ce":"#fff4ec",c,2.9,aa*s+r)}}function HM(n,e,t){for(let i of[-1,1]){let r=i<0?356:525,s=i<0?109:136;at(n,r,s+1,30,"#3f307d",.57,8),Nn(n,r,s-25,51,"#ae74ff",.4+t*.41);for(let o of[0,-1,1]){let a=r+o*15,c=s+(o?3:0),l=o?9:14,h=(o?38:60)*(i<0?1:.81),f=o*8,d=a+f;n.globalAlpha=1,n.fillStyle="#6332aa",n.beginPath(),n.moveTo(d,c-h),n.lineTo(d+l,c-h*.69),n.lineTo(a+l*.6,c),n.lineTo(a-l*.6,c),n.lineTo(d-l,c-h*.69),n.fill(),n.fillStyle=o===1?"#6676ff":"#e076fa",n.beginPath(),n.moveTo(d,c-h),n.lineTo(d-l,c-h*.69),n.lineTo(a-l*.6,c-1),n.lineTo(a,c),n.fill(),n.fillStyle="#96faff",n.beginPath(),n.moveTo(d,c-h),n.lineTo(d+l,c-h*.69),n.lineTo(d,c-h*.58),n.lineTo(d-l,c-h*.69),n.fill(),n.fillStyle="#f1faff",n.beginPath(),n.moveTo(d,c-h),n.lineTo(d,c-h*.58),n.lineTo(d-l,c-h*.69),n.fill(),n.fillStyle="#9a5ae4",n.beginPath(),n.moveTo(a-l*.6,c),n.lineTo(a,c-h*.22),n.lineTo(a+l*.6,c),n.fill();let p=.5+.5*Ke(3*e+1.7*o+i);Jr(n,d,c-h,4+5*p,p,Kr)}}}function GM(n,e){let t=.5+.5*Ke(e*1.8);n.save(),n.translate(0,-524),n.rotate(e*.13);let i=n.createRadialGradient(0,0,0,0,0,115);i.addColorStop(0,"#fff7ac"),i.addColorStop(1,"#ffda7300"),n.globalAlpha=.61,n.fillStyle=i,n.beginPath();for(let r=0;r<12;r++){let s=106+10*tn(2*r+e*.8),o=aa*r/12;n.moveTo(0,0),n.lineTo(s*tn(o-.1),s*Ke(o-.1)),n.lineTo(s*tn(o+.1),s*Ke(o+.1))}n.fill(),n.restore(),Nn(n,0,-524,105,zs,.62+.17*t),Nn(n,0,-524,43,Vs,.94),Jr(n,0,-524,28+9*t,1,"#ffffff"),Jr(n,0,-478,16,.52+.38*t,Kr);for(let r=0;r<9;r++){let s=Rn(r/9+e*.3);Jr(n,tn(r*6.98+2*s)*(18+s*94),-497-s*96,5*Ke(Fn*s),Ke(Fn*s))}}function WM(n,e,t,i,r,s){let o=(1-t)*(1-i);if(o>.05)for(let a=0;a<bu.length;a++){let[c,l,h,f]=bu[a],d=e*(.57+.07*(a%4))+a*2.31,p=c+h*Ke(d),y=l+f*.66*Ke(d*2)+6*tn(d*5);if(!s(p,y,22,22))continue;n.save(),n.translate(p,y),n.rotate(.78*tn(d)),n.scale(r,r);let g=.18+.82*Math.abs(Ke(a+8.3*e)),m=a%3===1?"#ff4e93":a%3===2?"#ffc523":"#36ecff";for(let u of[-1,1])at(n,u*g*3.5,-2,4.5*g,"#593c46",o,6.8,u*g*.59),at(n,u*g*3.5,-2,3.5*g,m,o,5.3,u*g*.59),at(n,u*g*3,3.7,3.4*g,m,o,3.7,-u*.46),at(n,u*g*5,-4,1,Vs,o,1.3);at(n,0,0,1.3,"#42344f",o,4.2),n.restore()}if(t>.05)for(let a=0;a<30;a++){let[c,l]=bu[a%bu.length],h=c+107*Ke(a*.83+e*.42)+14*tn(e*1.38+a),f=l+64*tn(.53*e+a*4.28)+9*Ke(e*2.2+a);if(!s(h,f,22,22))continue;let d=t*(.54+.46*Ke(a+e*2.2));Nn(n,h,f,14*r,"#caff50",d*.76),at(n,h,f,2.7*r,"#fffbbb",d)}}function x2(n,e){let{restored:t,scale:i,low:r,night:s,dusk:o,rain:a}=e,c=r?1.7:e.time,l=bp(1,s+o*.54+a*.37),h=bp(1.48,DM(1,.54/i)),f=n.getTransform(),d=-f.e/f.a,p=(n.canvas.width-f.e)/f.a,y=-f.f/f.d,g=(n.canvas.height-f.f)/f.d,m=(u,x,b,v)=>u+b>d&&u-b<p&&x+v>y&&x-v<g;n.save(),n.lineCap="round",m(0,-300,133,152)&&FM(n,c,e),UM(n,c,l,m),t.includes("fire")&&m(-350,-264,180,110)&&BM(n,c,l),t.includes("tide")&&m(344,-270,154,110)&&OM(n,c),t.includes("grove")&&m(-387,53,173,164)&&VM(n,c,l),t.includes("star")&&m(440,99,146,86)&&HM(n,c,l),t.length===4&&m(0,-524,127,127)&&GM(n,c),WM(n,c,l,a,h,m),n.restore()}var Ke,tn,Fn,DM,bp,aa,Rn,Vs,zs,Kr,NM,vp,bu,v2=Ie(()=>{xp();({sin:Ke,cos:tn,PI:Fn,max:DM,min:bp}=Math),aa=2*Fn,Rn=n=>n-Math.floor(n),Vs="#fff9c2",zs="#ffbd31",Kr="#cdffff",NM={fire:"#ff8833",grove:"#ffc550",tide:"#49f2ff",star:"#ad80ff"};bu=[[-254,-150,76,55],[-552,136,58,44],[308,197,85,41],[128,47,66,51],[-124,246,67,31],[497,-133,79,50],[-290,36,80,32]]});function Mu(n,e,t,i){let r=document.getElementById(n);(r.width!==Math.round(e*i)||r.height!==Math.round(t*i))&&(r.width=Math.round(e*i),r.height=Math.round(t*i));let s=r.getContext("2d");return s.setTransform(i,0,0,i,0,0),s.clearRect(0,0,e,t),s}function la(n,e,t,i,r){n.fillStyle=r,n.beginPath();for(let s=0;s<8;s++){let o=i*(s%2?.245:1);n.lineTo(e+o*ca(s*es/4),t+o*Ht(s*es/4)*1.2)}n.fill()}function w2(n,e,t,i,r,s,o){n.save(),n.translate(r,s),n.scale(o,o),n.translate(0,64),n.lineJoin="round";for(let[a,c]of["#0d86cc11","#70f8f61d","#78fff82d","#47fff434","#2cbfc481","#1275a6bb"].entries())n.strokeStyle=c,n.lineWidth=[238,185,136,88,54,24][a],n.stroke(Tl);n.fillStyle="#05789c",n.fill(Tl),n.globalCompositeOperation="screen";for(let a=0;a<3;a++){n.save();let c=ts(e*.17+a/3),l=1.093-.092*c;n.scale(l,l),n.globalAlpha=.76*Ht(c*es),n.strokeStyle="#dffff1",n.lineWidth=2.2+2*c,n.lineCap="round",n.setLineDash([22,6,7,13,15,10,68,24,4,6,18,5,5,19]),n.lineDashOffset=Ht(e*.95+a)*14+a*12,n.stroke(Tl),n.restore()}n.globalCompositeOperation="source-over";for(let a=0;a<20;a++){let c=ts(a*.618+e*.12);n.beginPath(),n.ellipse((a%2?1:-1)*39+Ht(a*12)*6,390+hi(a)*68,3+c*12,1+c*4,0,0,Hs),n.strokeStyle="rgba(195,255,240,"+.56*Ht(c*es)+")",n.lineWidth=2,n.stroke()}n.fillStyle="#00376555",n.beginPath(),n.ellipse(111,462,67,25,.45,0,Hs),n.fill();for(let a=0;a<25;a++){let c=Hs*ts(hi(a)*9+.001*e),l=1190*_u(ca(c)),h=610*_u(Ht(c)),f=Ht(a+e*.75)*.3;n.fillStyle="#01778b44",n.beginPath(),n.ellipse(l+13*ca(e+a),h+f*21,32,7,f,0,Hs),n.fill()}n.restore();for(let a=0;a<140;a++){let c=t*hi(a*3)+Ht(e*1.2+a)*7,l=i*(.14+.86*hi(a*3+1)),h=M2(_2(0,Ht(e*(1.45+hi(a))+a*21)),10);h<.03||(n.globalAlpha=h*.8,la(n,c,l,h*4+1,"#fffad8"))}n.globalAlpha=1}function S2(n,e,t,i,r){let{night:s,rain:o,dusk:a}=n,c="brightness("+(1-.37*s-.135*o-.06*a)+") saturate("+(1+.18*s+.24*a-.18*o)+")";e.style.filter=c,t.style.filter=c+" hue-rotate("+(a*18+s*24)+"deg)",i.style.background="linear-gradient(165deg,rgba(17,21,98,"+s*.74+"),rgba(49,29,98,"+s*.37+")),linear-gradient(135deg,rgba(255,116,25,"+a*.48+"),rgba(185,39,115,"+a*.26+")),rgba(35,73,138,"+o*.32+")",r.style.filter="brightness("+(1-s*.12-o*.06)+") saturate("+(1+.09*a)+")"}function T2(n,e,t,i,r,s){let{night:o,rain:a,dusk:c}=r;if(o>.025)for(let l=0;l<65;l++)n.globalAlpha=o*(.68+.27*Ht(e*1.4+l)),la(n,t*hi(l),hi(l*3)*i*.25,1.1+hi(l+2)*2.4,"#ffffd5");if(a>.03){n.strokeStyle="#d8fffe",n.lineWidth=1.3,n.lineCap="round";for(let l=0;l<3;l++){n.globalAlpha=a*(.14+l*.075),n.beginPath();for(let h=l;h<b2(340,t*i/1920);h+=3){let f=ts(hi(h)-e*.13)*t,d=ts(hi(h+55)+e*(1.18+.16*l))*i;n.moveTo(f,d),n.lineTo(f-2-.7*l,d+9+l*4)}n.stroke()}}n.globalAlpha=1}function A2(n,e,t,i){for(let r of e){let s=r.w*.45*(1-.36*Mp(r.lift/220));n.save(),n.translate(r.x,r.y-1),n.scale(s,s*.345);let o=n.createRadialGradient(0,0,.15,0,0,1);o.addColorStop(0,"#382036a1"),o.addColorStop(.68,"#38324968"),o.addColorStop(1,"#32204400"),n.globalAlpha=1-Mp(r.lift/280)*.65,n.fillStyle=o,n.fillRect(-1,-1,2,2),r.id===t&&(n.lineWidth=.037,n.strokeStyle="#fff5b4",n.beginPath(),n.arc(0,0,.95,0,Hs),n.stroke(),n.fillStyle="#ffdb5433",n.fill()),n.restore()}}function E2(n,e,t,i,r,s,o){if(!e)return;let{x:a,y:c,w:l}=e;if(o){n.save(),n.translate(a-e.dir*l*.32,c-l*.71);let h=Mp(l/220)*7+8;n.lineWidth=1.6,n.strokeStyle="#6b3714",n.fillStyle="#ffbf44",n.beginPath(),n.moveTo(-h,-h),n.lineTo(h,-h),n.quadraticCurveTo(h,h*.64,0,h*1.22),n.quadraticCurveTo(-h,h*.64,-h,-h),n.fill(),n.stroke(),n.fillStyle="#225194",n.beginPath(),n.arc(0,-h*.08,h*.72,0,Hs),n.fill(),la(n,0,-h*.08,h*.58,"#fff4a7"),n.restore()}if(s){let h=a-l*.34*e.dir+(o?23*e.dir:0),f=c-l*.66;la(n,h,f,10,"#ffbe1d"),la(n,h,f,5,"#fffac9")}if(!i&&!r&&e.pose==="sleep"){n.fillStyle="#fff7e1",n.strokeStyle="#234877",n.font="900 15px Georgia",n.lineWidth=3;for(let h=0;h<2;h++){let f=ts(h*.5+t*.51);n.globalAlpha=Ht(es*f);let d=a+e.dir*l*.32+Ht(f*4)*6,p=c-l*.46-f*38;n.strokeText("z",d,p),n.fillText("z",d,p)}}if(i&&e.id===i.id){let h=i.pose==="play"?["#ff466d","#fff3c2"]:["#fff6b1","#ffb334"],f=i.age/i.duration;for(let d=0;d<18;d++){let p=r?.6:ts(f*1.3+hi(d)),y=d*2.4,g=(.35+.21*p)*l;n.globalAlpha=Ht(p*es)*Ht(f*es),la(n,a+ca(y)*g,c-l*.35+Ht(y)*g*.74,l*(.016+.023*hi(d)),h[d%2])}}n.globalAlpha=1}var Ht,ca,es,b2,_2,M2,ZM,QM,Hs,ts,Mp,hi,Tl,_u,C2=Ie(()=>{({sin:Ht,cos:ca,PI:es,min:b2,max:_2,pow:M2,abs:ZM,sign:QM}=Math),Hs=es*2,ts=n=>n-Math.floor(n),Mp=n=>_2(0,b2(1,n)),hi=n=>ts(45113.248*Ht(n*48.393+.748)),Tl=new Path2D,_u=n=>QM(n)*M2(ZM(n),.89);for(let n=0;n<=300;n++){let e=Hs*n/300,t=1+.021*Ht(e*7+2)+.025*ca(e*5-.6)+.018*Ht(13*e)+.01*Ht(21*e+3)+.006*Ht(29*e+1),i=710*_u(ca(e))*t,r=396*_u(Ht(e))*t;Tl.lineTo(i,r)}Tl.closePath()});var tw=X2(()=>{$g();nf();sp();ip();js();r2();a2();Js();Yl();m2();y2();v2();C2();xp();Gl();var Pp=Ze("scene"),Tp=Ze("plate"),Ut=Ze("panel"),Un=o2(),R2="windfarers-starfall-settings",dn=document.body.dataset,P2=matchMedia("(prefers-reduced-motion: reduce)"),_t={graphics:"auto",low:P2.matches,muted:!0};try{let n=JSON.parse(localStorage.getItem(R2)||"{}");["live","sprites"].includes(n.graphics)&&(_t.graphics=n.graphics),!P2.matches&&typeof n.low=="boolean"&&(_t.low=n.low)}catch{}function k2(){try{localStorage.setItem(R2,JSON.stringify({graphics:_t.graphics,low:_t.low}))}catch{}}var Be=Hl({}),Au=[],El="",Ni="day",dt="",Pl="",nn=null,I2=0,ns=0,Ws=0,Gs=0,st=innerWidth,et=innerHeight,Cl=!1,Ll=!1,qn=sa(st,et),Gt={x:0,y:0,z:qn.start},Xt={...Gt},Eu={...Gt},ua,wu=Ze("flock"),Su=0,Al=[],is={day:1,night:0,dusk:0,rain:0},fa=[],rs=-1,L2="",Tu=0,Yn=!1,Cu=!1,Pu=(n,e={})=>{parent.postMessage({type:n,token:El,...e},location.origin)};function pa(n,e,t=dt){let i={event:n,value:e,id:t,sky:Ni,at:Date.now()};Be=vm(Be,i,i.at),fa=hs.filter(r=>Ar(Be,r)),Pu("cay-action",i)}function Mr(){clearTimeout(I2),Ze("note").classList.remove("visible")}function ji(n,e=2400){Mr(),Ze("note").textContent=n,Ze("note").classList.add("visible"),I2=window.setTimeout(Mr,e)}function ma(){Ze("snacks").hidden=!0,Fm(dt,Be,Be.sky==="auto"?"auto":Ni,!1)}function D2(){_t.muted||Un.enable(!0)}var Ap=!1,Ep=!1,da=Ug(Ut,{log:()=>Be,low:()=>_t.low,graphics:()=>dn.mode,prepare:()=>{Pl="album",Mr(),Ze("snacks").hidden=!0},visit:ui,event:pa,update:ma,chime:()=>Un.play("friend"),night:n=>{ui(""),F2("night"),Yn=!0,Xt={x:0,y:-15,z:qn.fit},ji(n+" \xB7 Look above the island",2900)}}),Ji=Yg(Ut,{log:()=>Be,event:pa,low:()=>_t.low,graphics:()=>dn.mode,play:Un.play,prepare:()=>{ta(),Pl="nursery",Mr(),Ze("snacks").hidden=!0},trail:n=>{Ji.stop(),da.detail(n)},returnToIsland:()=>{ui(""),Yn=!0,Xt=jr({x:106,y:343,z:Math.min(1.35,Math.max(.87,Math.min(st,et)/360))},st,et),ji(ct(Be.nursery.featured)+" \xB7 Tap to visit",2700)},update:()=>{rs=-1,ma(),Ji.companion(Ze("companion"))}});function kp(){Ji.stop(),ta(),Ut.className="",Ut.removeAttribute("aria-label")}Ut.addEventListener("close",()=>{Ut.open||(kp(),Ji.refreshBuddy(),Pl="")});function ha(n){kp(),Mr(),Ze("snacks").hidden=!0,Pl=n,Ut.innerHTML=Um(n,dt,Be,Ni,_t,Au),Ut.open||Ut.showModal(),Ut.scrollTop=0}function Zs(){Ut.close(),kp(),Pl=""}function ui(n){Ut.open&&Zs(),!dt&&n&&(Eu={...Gt}),dt=n,nn=null,Yn=!1,n||(Xt=jr(Eu,st,et)),ma(),Mr(),n&&Un.play("select",n)}function N2(){dt&&ui(""),Yn=!0,Xt={x:0,y:-15,z:Math.abs(qn.fit-Gt.z)<.008?qn.start:qn.fit}}function Cp(n){Yn=!0,Xt=jr({...Xt,z:n},st,et)}function F2(n){pa("sky",n),Ni=n==="auto"?Ip():n,Zs(),ma(),dt||ji(n==="auto"?"Following the island sky":no[n]+" on Starfall Cay",1800)}function Ip(){let n=Ws%300;return n<103?"day":n<156?"dusk":n<238?"night":n<272?"rain":"day"}function Lp(n,e){let t=dt,i=Be.book[t]||0;if(!t)return;let r=fi(Be),s=Be.seek,o=n==="feed",a=Jn[t][0]===e;Ze("snacks").hidden=!0;let c=o?"strike":n==="fly"?"flight":"play";nn={pose:c,id:t,value:e,start:Ws,age:0,duration:c==="strike"?1.42:c==="play"?1.2:5.4,from:Al.find(f=>f.id===t)},Ze("gift").innerHTML=c==="flight"?"":it(o?e:"play"),Yn=!1,pa(n,e);let l=Be.book[t]||0,h="";if(l===2&&i<2){let f=ql(t);h=fa.length===4?"The Starfall beacon is lit!":Ar(Be,f)?Kn[f].gift+" restored!":ct(t)+" \xB7 Memory found!",pi(Be)===1&&(h+=" \xB7 Lodge unlocked in Journal"),Un.play(fa.length===4?"beacon":"memory",t)}else o?(h=a?i?ct(t)+" loves "+to[e].toLowerCase()+"!":ct(t)+" is your friend!":"Try another treat \xB7 "+Jn[t][3],Un.play(a?"friend":"feed",t)):(Un.play(n,t),i===1&&(h=tr(t,Be)));if(s&&r&&(qt(Be,r.id)||Be.traces[r.id]>r.step)){r.action&&Un.play("memory",t),Ze("hint").textContent=tr(t,Be),qt(Be,r.id)?da.success(r.id):da.detail(s);return}r?.action&&r.host===t&&!o&&(h="Still searching \xB7 Tap the clue for a hint"),h&&ji(h,3100),Ze("hint").textContent=tr(t,Be)}function XM(n){_t.graphics=n,k2(),Ut.open&&ha("settings"),Rl(n==="sprites")}function qM(n){if(n==="photo"){Zs(),dn.photo="true";return}if(n==="graphics"){XM({auto:"live",live:"sprites",sprites:"auto"}[_t.graphics]);return}n==="sound"?(_t.muted=!_t.muted,Un.enable(!_t.muted),Pu("cay-action",{event:"sound",value:_t.muted})):n==="low"&&(_t.low=!_t.low,dn.low=String(_t.low),k2(),nn=null,rs=-1),ha("settings")}var Lu=new Image;Lu.src="lodge.webp";var Jt="",Ru=Gt;function U2(){let[n,e]=yp[Jt],t=st>et&&et<=600,i=fn(t?Math.min((st-275)/220,et/210):Math.min(st/280,(et-140)/215),.5,2.3),r=t?(st-270)/2:st/2,s=t?et/2:(et-134)/2;Xt={x:n+(qn.x-r)/i,y:e-33+(qn.y-s)/i,z:i},Ze("site").textContent=wa[Jt],Ze("place").textContent=Be.lodge===Jt?"Pack away":"Place here"}function Rp(n){if(!Jt){if(!pi(Be))return;Zs(),Ru={...Gt},Yn=!0,dn.build="true",Ze("placement").hidden=!1,Ze("westward").innerHTML=it("back"),Ze("eastward").innerHTML=it("next"),Jt=Be.lodge||"beach"}let e=Object.keys(wa);Jt=e[(e.indexOf(Jt)+n+e.length)%e.length],U2()}function B2(n){n&&(pa("lodge",Be.lodge===Jt?null:Jt),ji(Be.lodge?"Keeper\u2019s lodge \xB7 "+wa[Be.lodge]:"Lodge packed away"),Un.play("friend",Be.fave||"ember")),Jt="",dn.build="false",Ze("placement").hidden=!0,Xt=jr(Ru,st,et)}function YM(n,e,t,i){let r=Jt||Be.lodge;if(!r||!Lu.naturalWidth)return;let[s,o]=yp[r];if(n.save(),n.translate(s,o),Jt&&(n.beginPath(),n.ellipse(0,-3,66,25,0,0,2*Math.PI),n.lineWidth=2.5,n.strokeStyle="#fff8ab",n.fillStyle="#fff9c339",n.fill(),n.stroke()),n.drawImage(Lu,-60,-90,120,120),e+t+i>.01){n.globalCompositeOperation="source-atop",n.fillStyle="rgba(25,34,105,"+(e*.43+.17*i)+")",n.fillRect(-60,-90,120,120),n.globalCompositeOperation="lighter";let a=n.createRadialGradient(-6,-18,1,-6,-18,38);a.addColorStop(0,"rgba(251,145,28,"+(.86*e+.35*t)+")"),a.addColorStop(1,"#ffb34400"),n.fillStyle=a,n.fillRect(-48,-62,86,86)}n.restore()}function $M(n){let e=n.id,t=n.dataset;if(e==="collection"&&!Ap){Ut.innerHTML='<div class="panelhead"><h2>Update available</h2><button id="close">Close</button></div><p>Reopen Tidehaven online to sync the new collection with your island.</p>';return}if((e==="nursery"||t.breed)&&!Ep){Ut.innerHTML='<div class="panelhead"><h2>New nursery</h2><button id="close">Close</button></div><p>Reopen Tidehaven while online to finish installing the nursery.</p>';return}if(!Ji.input(n)){if(e==="entry"&&Be.seek){da.detail(Be.seek);return}if(!da.input(n)){if(e==="chooseLodge"){Rp(0);return}if(e==="westward"||e==="eastward"){Rp(e==="westward"?-1:1);return}if(e==="cancelLodge"||e==="place"){B2(e==="place");return}if(e==="cancel"||e==="leave"){Pu("cay-leave");return}if(e==="close"){Zs();return}if(e==="back"){ui("");return}if(e==="overview"){N2();return}if(e==="favorite"){pa("fave",void 0,Be.fave===dt?null:dt),ma(),ji(Be.fave?ct(dt)+" leads your flock":"Favourite cleared");return}if(e==="prev"||e==="next"){ui(zt[(zt.indexOf(dt)+(e==="next"?1:zt.length-1))%zt.length]);return}if(e==="changeWeather"){ha("weather");return}if(["dragons","journal","settings","weather","entry"].includes(e)){ha(e);return}if(e==="plus"||e==="minus"){Cp(Xt.z*(e==="plus"?1.38:1/1.38));return}if(e==="feed"){Ze("snacks").hidden=!Ze("snacks").hidden,Mr();return}if(t.snack){Lp("feed",t.snack);return}if(e==="play"||e==="fly"){Lp(e);return}if(t.visit){ui(t.visit);return}if(t.home){ha(t.home);return}if(t.weather){F2(t.weather);return}if(t.pref){qM(t.pref);return}if(e==="find"){let i=zt.find(r=>Be.book[r]===1)||zt.find(r=>!Be.book[r]);if(i){ui(i);return}}if(t.look||e==="find"){Zs(),dt&&ui("");let[i,r]=t.look?oa[t.look]:[0,-338];Yn=!0,Xt={x:i,y:r-62,z:Math.min(st/540,et/500)},ji(t.look?Kn[t.look].name:"The Starfall beacon")}}}}document.addEventListener("click",n=>{let e=n.target;if(e===Ut){let i=Ut.getBoundingClientRect();(n.clientX<i.left||n.clientX>i.right||n.clientY<i.top||n.clientY>i.bottom)&&Zs()}let t=e.closest("button");!t||Pp.contains(t)||t.disabled||(D2(),Un.play("tap"),$M(t))});window.addEventListener("keydown",n=>{if(!Ut.open){if(Jt){n.key==="Escape"&&B2(!1),(n.key==="ArrowLeft"||n.key==="ArrowRight")&&Rp(n.key==="ArrowLeft"?-1:1);return}n.key==="Escape"&&(dn.photo==="true"?dn.photo="false":Ze("snacks").hidden?dt?ui(""):Pu("cay-leave"):Ze("snacks").hidden=!0),(n.key==="+"||n.key==="=")&&Cp(Gt.z*1.3),n.key==="-"&&Cp(Gt.z/1.3),n.key==="0"&&N2(),(n.key==="ArrowRight"||n.key==="ArrowLeft")&&(dt?Ze(n.key==="ArrowRight"?"next":"prev").click():(Yn=!0,Xt=jr({...Xt,x:Xt.x+(n.key==="ArrowLeft"?-1:1)*72/Gt.z},st,et)))}});function jM(){return dn.photo==="true"?(dn.photo="false",!0):!1}g2(Pp,{camera:()=>Gt,unlock:D2,move:n=>{Jt||(Yn=!0,Ll=!0,Gt=Xt=jr(n,st,et),Mr())},tap:(n,e,t)=>{if(!(Jt||jM())){if(!Ze("snacks").hidden){Ze("snacks").hidden=!0;return}if(n?.id==="companion"){Ji.featured();return}n?.dataset.id?dt===n.dataset.id?Lp("play"):ui(n.dataset.id):n?.dataset.home?ha(n.dataset.home):dt?ui(""):Mr()}}});function O2(){st=innerWidth,et=innerHeight;let n=sa(st,et),e=t=>jr({...t,z:t.z/qn.start*n.start},st,et);Gt=Xt=e(Gt),Eu=e(Eu),qn=n,rs=-1,Jt&&(Ru=e(Ru),U2()),Ut.open&&ua&&!Cl&&Dp(0),dt&&(Yn=!1)}window.addEventListener("resize",O2);function JM(n,e){if(dt&&!Yn&&n){let i=st>et&&et<=600,r=i?Math.min(st-252,et*.83):Math.min(st*.72,(et-230)/.95),s=fn(r/n.w,.56,2.35),o=i?(st-218)/2:st/2,a=i?et*.54:et*.5-31;Xt={x:n.x+(qn.x-o)/s,y:n.y-n.w*.365-n.lift*.89+(qn.y-a)/s,z:s}}let t=_t.low?1:Math.min(1,1-Math.exp(-e*(Ll?22:7)));for(let i of["x","y","z"])Gt[i]+=t*(Xt[i]-Gt[i]);Ll=!1}function wp(n,e,t,i,r){let s=Math.max(44,i),o=Math.max(44,r);n.style.width=s+"px",n.style.height=o+"px",n.style.transform="translate3d("+(e-s/2)+"px,"+(t-o/2)+"px,0)"}function KM(n){let e=Ze("gift");if(e.hidden=!n||!nn||nn.pose==="flight",e.hidden)return;let t=nn.pose==="strike",i=_t.low?.39:nn.age/nn.duration,r=fn(i/.54,0,1),s=t?.33+.075*Math.sin(r*Math.PI):.38-.58*Math.sin(i*Math.PI)**2,o=t?-.12+.59*r+.3*Math.sin(r*Math.PI):.26+.63*Math.sin(i*Math.PI),a=fn(n.x+s*n.dir*n.w,24,st-24),c=fn(n.y-o*n.w,30,et-28),l=fn(n.w/317,.68,1.34)*(t?fn((.65-i)*6,0,1):fn((1-i)*8,0,1))*fn(i*10,0,1);e.style.transform="translate3d("+a+"px,"+c+"px,0) rotate("+(t?50*r-30:i*315)+"deg) scale("+l+")"}function Dp(n){let e=_t.low;e||(ns+=n),Ws+=n,nn&&(nn.age=Ws-nn.start,nn.age>nn.duration&&(nn=null)),Be.sky==="auto"&&(Ni=Ip());for(let g of Object.keys(is))is[g]+=((Ni===g?1:0)-is[g])*(e?1:1-Math.exp(-n*2.8));let{night:t,rain:i,dusk:r}=is;Al=p2(ns,{night:t>.5,rain:i>.5,low:e,action:nn});let s=Al.find(g=>g.id===dt);JM(s,n);let o=Gt.z,a=qn.x-Gt.x*o,c=qn.y-Gt.y*o,l=Math.min(devicePixelRatio,Math.max(1,Math.min(2,1600/Math.max(st,et))));Pp.dataset.zoom=o.toFixed(4),(rs<0||Ws-rs>.12||L2!==Ni)&&(S2(is,Tp,Ze("lagoon"),Ze("light"),wu),Un.weather(t,i),rs=Ws,L2=Ni),Ze("lagoon").style.backgroundPosition=50+Gt.x*.016+"% top",Tp.style.transform="translate3d("+(a-800*o)+"px,"+(c-600*o)+"px,0) scale("+o+")",(!dt||o<.85||Math.abs(Gt.x)>280||Math.abs(Gt.y)>235||st/o>970||et/o>630)&&w2(Mu("sea",st,et,Math.min(l,1.3)),ns,st,et,a,c,o);let h=Mu("floor",st,et,l);h.save(),h.translate(a,c),h.scale(o,o),x2(h,{time:ns,night:t,rain:i,dusk:r,low:e,restored:fa,scale:o}),YM(h,t,r,i),A2(h,Al,dt,ns),h.restore();for(let[g,[m,u]]of Object.entries(oa)){let x=Ze("h-"+g);x.hidden=!!dt,dt||wp(x,a+m*o,c+(u-95)*o,181*o,182*o)}let f=Ze("companion");if(f&&Be.nursery?.featured&&(f.hidden=!!dt||!!Jt,!f.hidden)){let g=fn(130*o,45,205);wp(f,a+119*o,c+403*o-g*.25,g,g*.82)}let d=[];for(let g of Al.sort((m,u)=>m.y+m.lift*5-u.y-u.lift*5)){let m=g.w*o,u=a+g.x*o,x=c+(g.y-g.lift)*o,b=Ze("d-"+g.id),v=u+m<0||u-m>st||x+m*.25<0||x-m>et;b.hidden=!!(dt&&g.id!==dt)||v,b.hidden||wp(b,u,x-m*.33,m*.75,m*.62),!v&&d.push({...g,x:u,y:x,w:m,highlight:g.id===dt?"#ffdc5c":null})}KM(d.find(g=>g.id===dt)),ua.render(st,et,dn.mode==="live"?Math.min(1.5,l):l,d);let p=Mu("fx",st,et,Math.min(1.5,l));T2(p,ns,st,et,is,e);let y=Be.charts?.active;if(y!=null&&!dt&&!Jt&&t>.05){let g=st>et,m=g?Math.min(st*.19,et*.31,204):Math.min(st*.51,et*.193,222),u=g?st*.218:st/2,x=g?Math.max(et*.205,64+m*.28):Math.max(et*.177,72+m*.28);p.globalAlpha=t,ym(p,y,u,x,m,ns),p.globalAlpha=1}for(let g of d)E2(p,g,ns,nn,e,Be.fave===g.id,Au.includes(g.id));if(s){let g=fi(Be),m=g?.host===dt&&g.action?"Clue "+(g.step+1)+" / "+g.steps+" \xB7 Tap for hint":(nn?.pose==="strike"?"Enjoying a treat":s.status)+(Au.includes(dt)?" \xB7 League crest":"");Ze("status").textContent!==m&&(Ze("status").textContent=m)}}async function Rl(n){let e=++Su;Cl=!0;let t=document.createElement("canvas");t.id="flock";let i;try{i=await i2(t,n,_t.graphics==="auto")}catch(s){if(n)throw Cl=!1,s;return Rl(!0)}if(e!==Su||Cu){i.dispose();return}let r=ua;ua=i,wu.replaceWith(t),wu=t,r?.dispose(),dn.mode=n?"sprites":"live",n||wu.addEventListener("webglcontextlost",s=>{s.preventDefault(),!Cu&&e===Su&&Rl(!0)},{once:!0}),Cl=!1,Tu=0,Gs=0,rs=-1}var Sp="";function z2(n){if(requestAnimationFrame(z2),Cu||document.hidden||Cl||!ua||Ut.open){Gs=0;return}let e=Gs?n-Gs:0;if(Gs&&e<(_t.low&&!Ll?65:24))return;if(dn.mode==="live"&&_t.graphics==="auto"&&e&&(Tu=Math.max(0,Tu+(e>(_t.low?129:78)?1:-.4)),Tu>=6)){Rl(!0);return}Gs=n;let t=Math.min(.1,e/1e3||1/60);if(_t.low&&!nn&&!Ll&&rs>=0){let i=[Su,st,et,dt,Yn,Xt.x,Xt.y,Xt.z,Be.sky,Be.sky==="auto"?Ip():Ni,Be.fave,Be.charts?.active,fa.join(),Be.lodge,Jt].join("|");if(Sp===i){Ws+=t;return}Sp=i}else Sp="";Dp(t)}async function ew(n){dn.low=String(_t.low),Ap=n.guide===9,Ep=n.brood===10,El=n.token,Be=Hl(n.progress),fa=hs.filter(e=>Ar(Be,e)),Ni=Be.sky==="auto"?"day":Be.sky;for(let e of Object.keys(is))is[e]=e===Ni?1:0;_t.muted=n.muted,Au=n.crests,document.body.insertAdjacentHTML("afterbegin",Im),Ze("targets").innerHTML=hs.map(e=>'<button id="h-'+e+'" data-home="'+e+'" aria-label="'+Kn[e].name+'"></button>').join("")+Bs.map(e=>'<button id="d-'+e.id+'" data-id="'+e.id+'" aria-label="'+ct(e.id)+'"></button>').join(""),Ze("targets").insertAdjacentHTML("beforeend",'<button id="companion" hidden></button>'),Ji.companion(Ze("companion")),ma();try{await Promise.all([Tp.decode(),Lu.decode(),Rl(_t.graphics==="sprites")]),O2(),Dp(.016),dn.ready="true",Ze("boot").hidden=!0,requestAnimationFrame(z2),n.nursery&&Ep?Ji.open():n.collection&&Ap?da.grid(!0):Be.seek?ji("Resume your trail in Dragons",3700):!pi(Be)&&(et>st||et>600)&&ji("Tap a dragon \xB7 Drag to explore",4600)}catch(e){console.error(e),Ze("boot").querySelector("p").textContent="Reconnect and try again to load the island."}}window.addEventListener("visibilitychange",()=>{Gs=0,!document.hidden&&dn.ready==="true"&&Ji.refreshBuddy(),Un.enable(!document.hidden&&!_t.muted)});window.addEventListener("pagehide",n=>{n.persisted||(Cu=!0,Ji.stop(),Un.dispose(),ua?.dispose())});top===self?location.replace("../#world"):(window.addEventListener("message",n=>{if(n.source!==parent||n.origin!==location.origin)return;let e=n.data;!El&&e?.type==="cay-start"&&e.token&&ew(e),El&&e?.token===El&&e.type==="cay-warning"&&(Ut.open?Ut.querySelector(".saveWarning")||Ut.querySelector(".panelhead")?.insertAdjacentHTML("afterend",'<p role="alert" class="saveWarning">Storage full \xB7 Changes last only this visit</p>'):ji("Storage full \xB7 Changes last only this visit"))}),"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js",{scope:"./"}).catch(()=>{}),parent.postMessage({type:"cay-ready"},location.origin))});export default tw();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
