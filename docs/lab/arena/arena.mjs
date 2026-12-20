var nt=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var Km=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function Xh(n){let{trigger:e,amount:t}=xc(n).passive;return jm[e](t)}var St,gc,xc,jm,_c=nt(()=>{St=(n,e,t,i,r,s,o,a)=>({role:n,hp:e,atk:t,hpStep:i,atkStep:r,passive:{name:s,trigger:o,amount:a}}),gc={enemy:{healthBase:120,powerBase:25,healthWeight:.68,powerWeight:.66},roles:{Bruiser:"Trade blows and stay in the fight.",Tank:"Switch in to absorb dangerous hits.",Assassin:"Pick a target and finish it before it strikes back.",Healer:"Restore injured teammates while fighting.",Mage:"Build focus for heavy elemental hits.",Controller:"Disrupt enemy attacks and limit their damage."},species:{ember:St("Bruiser",116,24,6,1,"Last Ember","grit",22),brook:St("Healer",104,23,5,1,"Spring Tide","aid",14),fern:St("Tank",168,17,9,1,"Stone Shell","armor",18),kite:St("Assassin",72,43,3,2,"Live Wire","ambush",12),cinder:St("Tank",161,20,8,1,"Copper Guard","opening",40),opal:St("Mage",96,31,4,2,"Moon Lens","magic",20),thicket:St("Bruiser",146,26,7,1,"Antler Rush","heavy",18),aurora:St("Mage",103,32,5,2,"Polar Lights","highMagic",26),star:St("Mage",113,34,4,2,"Solar Crown","sun",18),sunroot:St("Healer",132,22,6,1,"Bloom Chorus","chorus",8),skytide:St("Controller",128,24,6,1,"Cloud Veil","dampen",35),jade:St("Bruiser",149,28,7,1,"River Rush","flow",16),puff:St("Controller",127,19,6,1,"Bubble Screen","mist",28),sprig:St("Assassin",83,34,4,2,"Briar Ambush","prey",25),flint:St("Bruiser",142,27,7,1,"Fault Line","breaker",18),ribbon:St("Assassin",79,38,3,2,"Slipstream","clean",15),coral:St("Healer",116,25,5,1,"Rescue Chime","rescue",20),acorn:St("Tank",177,19,9,1,"Curl Up","curl",32),candle:St("Mage",91,30,4,2,"Long Wick","evenMagic",30),squall:St("Controller",135,25,7,1,"Wind Shear","shear",35),glacier:St("Tank",186,20,9,1,"Ice Bastion","ice",27),orchid:St("Healer",119,26,6,1,"Dew Mist","dew",7),comet:St("Assassin",88,40,3,2,"Meteor Chase","finish",30),eclipse:St("Controller",137,28,6,1,"Moonshadow","eclipse",45)}},xc=n=>gc.species[n.split("~")[0]],jm={grit:n=>"Deal "+n+"% more damage at half health or less.",aid:n=>"Spells restore "+n+" HP to the most injured teammate.",armor:n=>"Take "+n+"% less damage from direct hits.",ambush:n=>"Deal "+n+"% more damage to a full-health foe.",opening:n=>"Take "+n+"% less damage while at full health.",magic:n=>"Spells deal "+n+"% more damage.",heavy:n=>"Deal "+n+"% more damage to a foe with higher current HP.",highMagic:n=>"Spells deal "+n+"% more damage above half health.",sun:n=>"Deal "+n+"% more damage on strong elemental hits.",chorus:n=>"Spells restore "+n+" HP to each living teammate.",dampen:n=>"Cut strong elemental hits against you by "+n+"%.",flow:n=>"Deal "+n+"% more damage while above half health.",mist:n=>"Cut incoming hits by "+n+"% while above half health.",prey:n=>"Deal "+n+"% more damage to injured foes above half health.",breaker:n=>"Deal "+n+"% more damage to foes with higher max HP.",clean:n=>"Deal "+n+"% more damage while at full health.",rescue:n=>"On hit, restore "+n+" HP to the most injured teammate at half health or less.",curl:n=>"Take "+n+"% less damage at half health or less.",evenMagic:n=>"Spells deal "+n+"% more damage in neutral matchups.",shear:n=>"Cut incoming spells by "+n+"%.",ice:n=>"Take "+n+"% less damage from foes with lower max HP.",dew:n=>"Every hit restores "+n+" HP to the most injured teammate.",finish:n=>"Deal "+n+"% more damage to foes at half health or less.",eclipse:n=>"Cut incoming hits by "+n+"% on power turns."}});var qh,Jv,$v,Zh=nt(()=>{qh={xp:10,pools:[[{id:"guard",title:"Stand firm",description:"Use Guard and win.",moves:["guard"]},{id:"switch",title:"Fresh wings",description:"Switch dragons and win.",moves:["switch"]},{id:"tag",title:"Wingmates",description:"Use a Tag Strike and win.",moves:["tag"]}],[{id:"technique",title:"First spark",description:"Cast a technique and win.",moves:["technique"]},{id:"skill",title:"Signature style",description:"Use a signature attack and win.",moves:["skill"]},{id:"ultimate",title:"At full power",description:"Cast an ultimate and win.",moves:["ultimate"]}],[{id:"relay",title:"Pass the torch",description:"Use both a technique and a Tag Strike to win.",moves:["technique","tag"]},{id:"closing",title:"Closing flourish",description:"Make a signature or ultimate your winning move.",finish:["skill","ultimate"]},{id:"handoff",title:"Changing tides",description:"Switch dragons and use a signature attack to win.",moves:["switch","skill"]},{id:"safe",title:"Safe passage",description:"Use Guard and win with all three dragons alive.",moves:["guard"],survive:!0}]]},Jv=10080*60*1e3,$v=Date.UTC(1970,0,5)});var Yh=nt(()=>{yc()});var e0,wt,Qh,vc,bc=nt(()=>{e0={ember:[[71,44,48,58,23,66],[78,39,51,53,24,65],[80,36,51,52,23,64]],brook:[[76,43,59,53,33,64],[82,40,64,50,28,58],[85,41,63,54,30,57]],fern:[[77,43,53,55,30,63],[79,42,55,54,30,62],[83,42,56,53,30,60]],kite:[[79,48,63,53,35,58],[82,46,63,52,37,55],[87,47,68,50,36,54]],cinder:[[74,47,51,56,24,60],[78,48,54,55,22,60],[81,48,55,55,23,61]],opal:[[74,31,59,55,31,80],[79,36,60,56,29,77],[83,38,61,56,28,75]],thicket:[[77,43,52,55,28,69],[79,41,53,54,27,68],[80,39,54,53,27,72]],aurora:[[77,43,55,55,29,60],[80,35,57,53,27,64],[82,30,58,53,29,63]],star:[[71,41,50,54,34,74],[76,39,52,53,32,74],[77,35,54,54,33,73]],sunroot:[[72,42,52,57,24,76],[74,41,54,58,31,75],[78,40,57,58,31,76]],skytide:[[77,42,65,53,30,69],[81,42,66,51,33,73],[81,34,67,50,30,70]],jade:[[78,47,56,54,26,55],[81,44,56,54,28,55],[83,44,58,55,29,56]],puff:[[70,49,51,58,29,66],[78,44,53,56,26,64],[80,42,56,56,26,64]],sprig:[[75,43,55,56,29,49],[77,39,57,55,31,51],[80,40,58,54,30,48]],flint:[[72,43,54,54,30,54],[74,42,54,54,29,55],[78,41,56,54,29,54]],ribbon:[[80,49,64,55,33,54],[81,47,64,54,33,53],[85,46,64,53,32,56]],coral:[[75,41,57,54,30,62],[81,35,61,52,27,66],[83,38,61,52,28,63]],acorn:[[72,36,51,51,30,63],[77,36,53,52,29,65],[80,37,54,52,31,65]],candle:[[60,49,50,64,33,75],[68,44,53,60,33,73],[70,41,54,59,35,72]],squall:[[78,47,59,56,30,71],[80,44,59,55,29,73],[82,35,61,55,27,70]],glacier:[[76,46,53,55,29,66],[79,44,54,54,29,65],[84,41,55,53,29,64]],orchid:[[77,39,56,56,28,76],[81,34,58,55,28,73],[84,34,58,54,30,69]],comet:[[78,47,62,52,31,48],[80,45,62,52,29,47],[83,44,63,52,36,44]],eclipse:[[76,48,56,56,28,71],[78,44,56,55,27,70],[80,36,58,52,27,70]]},wt=(n,e)=>e0[n][e].map(t=>t/100),Qh=["Common","Uncommon","Rare","Epic","Legendary"],vc={ember:[0,"Cinder bars","Rosefire",-30,"#fff27a",...wt("ember",1),4.7],brook:[0,"Tide pearls","Deepwater",34,"#aeffff",...wt("brook",1),3.6],fern:[0,"Fern veins","Autumn",-46,"#ffef91",...wt("fern",1),3.1],kite:[1,"Thunder forks","Volt blue",-56,"#fffb98",...wt("kite",1),5.7],cinder:[1,"Forge plates","Brass",27,"#fff4b0",...wt("cinder",1),3.3],opal:[2,"Lunar crescents","Orchid ice",66,"#ffe8ff",...wt("opal",1),3.7,"Pearl orbit"],thicket:[2,"Blossom rings","Redwood",-32,"#ffadcc",...wt("thicket",1),2.8,"Petal orbit"],aurora:[3,"Peacock eyes","Borealis",-97,"#87fffd",...wt("aurora",1),4.2,"Aurora crest"],star:[4,"Solar flares","White flame",-43,"#ffffca",...wt("star",1),4.9,"Solar crown"],sunroot:[1,"Sun petals","Wild lilac",-88,"#ffeffc",...wt("sunroot",1),3.2],skytide:[3,"Cloud spirals","Dusk",53,"#fff5bb",...wt("skytide",1),3.5,"Cloud crest"],jade:[4,"Crystal facets","Royal sapphire",60,"#ffe997",...wt("jade",1),3.9,"Jade crown"],puff:[0,"Bubble rings","Raspberry mist",141,"#efffff",...wt("puff",1),3.8],sprig:[0,"Vine curls","Maple blush",-112,"#f0ff92",...wt("sprig",1),4.2],flint:[1,"Fault lines","Blue basalt",-152,"#ffca69",...wt("flint",1),2.7],ribbon:[1,"Kite knots","Seafoam",-107,"#fff5ac",...wt("ribbon",1),5.9],coral:[2,"Shell fans","Lagoon",-52,"#ffdbbe",...wt("coral",1),3.9,"Reef orbit"],acorn:[2,"Oak scales","Mulberry",-68,"#d8ff8f",...wt("acorn",1),2.6,"Amber orbit"],candle:[1,"Wax drops","Ice lantern",159,"#fff4af",...wt("candle",1),4.6],squall:[2,"Gale chevrons","Rose thunder",91,"#fff575",...wt("squall",1),3.4,"Voltage orbit"],glacier:[3,"Frost spires","Polar violet",72,"#dbffff",...wt("glacier",1),2.9,"Rime crest"],orchid:[3,"Orchid masks","Sunset garden",-83,"#ffb4ef",...wt("orchid",1),3.7,"Bloom crest"],comet:[4,"Meteor trails","Ghost fire",-153,"#ffe981",...wt("comet",1),5.1,"Meteor crown"],eclipse:[4,"Moon sigils","Crimson dusk",105,"#ffe899",...wt("eclipse",1),3.8,"Lunar crown"]}});var Jh,_r,y2,v2,b2,M2,yc=nt(()=>{_c();Zh();Yh();bc();Jh=[["Nest",0,0],["Ember Den",30,0],["Tide Hall",35,1],["Root Grove",40,2],["Storm Spire",50,3],["Forge",60,4],["Watchtower",75,5]],_r={identity:gc,dailyTeam:{ember:[106,22],brook:[112,20],fern:[126,18]},collection:{pageSize:8,families:[{id:"first",name:"First Flight",members:["ember","brook","fern","kite"],coins:30,food:12},{id:"roots",name:"Sunlit Roots",members:["ember","fern","sunroot"],coins:30,food:14},{id:"shallows",name:"Reed Pool",members:["brook","puff","sprig"],coins:40,food:16},{id:"forge",name:"Ember Forge",members:["cinder","flint","candle"],coins:55,food:20},{id:"gale",name:"Wind Riders",members:["kite","ribbon","squall","skytide"],coins:65,food:24},{id:"reef",name:"Crystal Reef",members:["opal","coral","jade"],coins:75,food:28},{id:"bloom",name:"Old Canopy",members:["thicket","acorn","orchid"],coins:75,food:28},{id:"polar",name:"Polar Night",members:["aurora","glacier","eclipse"],coins:90,food:32},{id:"stars",name:"Star Seekers",members:["star","comet","jade","eclipse"],coins:120,food:40}]},journey:{week:qh,levelXP:100,ranks:["Deckhand","Scout","Wayfinder","Cloud Rider","Navigator","Pathfinder","Sky Captain","Star Seeker","Windcaller","Windfarer"],chapters:[{title:"First Light",intro:"I\u2019m Mira. My compass went dark in the storm. Let\u2019s feed your crew and look for its first spark on Reed Beach.",tasks:[["beach","A spark in the sand","Win at Reed Beach.","wins",1,"map",40,20,0],["meal","A hungry friend","Feed any dragon one meal.","meals",1,"care",30,0,8],["farm","Roots in Tidehaven","Build a Farm on your island.","farms",1,"buildings",30,15,0]]},{title:"Ember Trail",intro:"That spark points inland. A warm den will keep our little ones safe while we search Ember Cave.",tasks:[["grow","Growing wings","Raise a dragon to level 2.","level",2,"care",30,0,12],["den","A roof for the crew","Build any elemental habitat.","dens",1,"buildings",30,25,0],["cave","Follow the embers","Clear the first three expeditions.","wins",3,"map",40,30,0]]},{title:"The Reef Bell",intro:"Hear that bell under the waves? Jadestream guards the second spark. Train at the Academy before taking on Mist Reef.",tasks:[["school","School on the shore","Build the Dragon Academy.","school",1,"buildings",30,20,0],["practice","A lesson in courage","Complete one Academy lesson.","lessons",1,"academy",40,0,16],["reef","Ring the bell","Defeat Jadestream at Mist Reef.","wins",4,"map",50,40,0]]},{title:"Through the Canopy",intro:"The compass points to a green flame. Claim Cinder Ridge and follow the old roots to Starflare\u2019s temple.",tasks:[["ridge","A wider horizon","Unlock Cinder Ridge.","ridge",1,"islands",40,35,0],["upgrade","Room to grow","Upgrade a building to level 2.","buildingLevel",2,"upgrade",40,0,18],["temple","The hidden flame","Defeat Starflare at Root Temple.","wins",8,"map",50,45,0]]},{title:"Northern Lights",intro:"We\u2019ve found a trail of stars above the trees. We need a strong flier to cross the clouds at Aurora Peak.",tasks:[["adult","A seasoned flier","Raise a dragon to level 12.","level",12,"care",40,0,24],["stars","Read the sky","Earn 18 campaign stars.","stars",18,"stars",50,40,0],["peak","Into Northsail","Reach and clear Aurora Peak.","wins",9,"map",50,50,0]]},{title:"The Last Beacon",intro:"One spark left. We\u2019ll need every lesson and the light from a hidden vault to guide Eclipsewing home.",tasks:[["scholar","All three arts","Clear all three Academy lessons.","lessons",3,"academy",50,0,30],["vault","Beyond the chart","Win any hidden trial.","trials",1,"trial",60,50,0],["beacon","Light the beacon","Win the Sky Guardian expedition.","wins",12,"map",70,60,0]]}],ending:"The compass shines again. Every dragon can follow its light home. Keep the helm, Keeper. The next chart is yours to draw.",side:[["pair","Two of a kind","Start a pair in the Nest.","pairs",1,"nest",30,15,0],["hatch","A little miracle","Hatch your first dragon.","hatched",1,"nest",40,0,20],["wild","Wild at heart","Hatch a Wild dragon.","wild",1,"wild",40,25,0],["friend","My favorite","Star a friend in the Sanctuary.","favorite",1,"sanctuary",20,0,8],["decor","Make it yours","Place a decoration.","decor",1,"decor",20,10,0],["twelve","A colorful crew","Discover 12 distinct species.","species",12,"book",50,35,0],["bay","The other shore","Unlock Petal Bay.","bay",1,"islands",50,45,0],["flock","Full flight","Raise three dragons to level 3.","flock",3,"care",50,0,25],["alltrials","Secrets of the isles","Win all three hidden trials.","trials",3,"trial",60,60,0]],honors:[["pilot","Reef Pilot","Win your first expedition.","wins",1,14,"#127e9b"],["bloom","Dawn Bloom","Reach Keeper level 2.","rank",2,10,"#bb4562"],["keeper","Nest Keeper","Hatch a dragon.","hatched",1,7,"#9254bc"],["sage","Academy Sage","Master all three lessons.","lessons",3,12,"#266cba"],["pioneer","Isle Pioneer","Reach Keeper level 5.","rank",5,0,"#149775"],["aurora","Aurora Rider","Reach Keeper level 7.","rank",7,2,"#ae5b2f"],["voyager","Sky Warden","Defeat Eclipsewing.","wins",12,8,"#813390"],["crown","Star Crown","Earn all 36 campaign stars.","stars",36,11,"#c98213"],["legend","Windfarer","Reach Keeper level 10.","rank",10,4,"#c43b28"],["elder","Dragon Elder","Raise a dragon to level 20.","level",20,9,"#008879"],["master","Eclipse Master","Complete all 12 Master expeditions.","master",12,3,"#534dba"],["zenith","Zenith","Earn all 36 Master stars.","masterStars",36,13,"#a95027"]]},genetics:{odds:{"00":[80,16,3,.9,.1],"01":[58,30,9,2.5,.5],"02":[30,40,25,4,1],"03":[20,35,30,12,3],"04":[10,25,35,22,8],11:[28,50,17,4,1],12:[14,40,35,9,2],13:[7,27,41,20,5],14:[3,17,37,33,10],22:[0,15,60,22,3],23:[0,9,41,42,8],24:[0,4,31,50,15],33:[0,0,20,65,15],34:[0,0,12,53,35],44:[0,0,5,35,60]},mutations:{"Alternate color":15,"Rare markings":8,"Special horns":5,"Unique wings":3,"Elemental aura":2,Albino:.5,Prismatic:.1},inheritancePoints:25,legendaryPoints:1,guaranteeAt:20,rewardStars:36,hpBonus:[0,2,4,6,8],atkBonus:[0,0,1,1,2],nicknameLimit:20},care:{beds:[1,2,3],secondHabitatWins:4,farmWins:[0,4,8],startFood:16,meals:4,serving:[4,6,8,10,12,14,16,18,21,24,27,30,34,38,42,46,50,54,60],yieldPercent:[100,125,150],crops:[{name:"Rubyberries",level:1,minutes:3,coins:0,food:8},{name:"Sungrain",level:2,minutes:10,coins:6,food:24},{name:"Moonplums",level:3,minutes:30,coins:15,food:48}]},land:{regions:[["Tidehaven",0,0,470,512],["Cinder Ridge",100,4,1250,276],["Petal Bay",180,8,1190,714]],millBonus:8,goods:[...Jh.map((n,e)=>[...n,e===6?2:3,e===6?2:3,"Buildings",e]),["Market",25,0,3,2,"Buildings",9],["Windmill",55,2,3,3,"Buildings",16],["Dragon Fountain",30,1,2,2,"Decor",10],["Blossom Tree",15,0,2,2,"Decor",12],["Amethyst",20,2,2,2,"Decor",13],["Lantern",6,0,1,1,"Decor",14],["Garden Fence",8,0,2,1,"Decor",15],["Sun Guardian",120,8,3,3,"Decor",17],["Ancient Arch",45,3,3,2,"Decor",11],["Brush",10,0,2,2,"Obstacle",7],["Boulders",25,0,2,2,"Obstacle",8],["Ruins",50,0,2,2,"Obstacle",11],["Farm",25,0,3,3,"Buildings",18],["Dragon Academy",60,1,3,3,"Buildings",21]]},academy:{building:20,power:1,vitality:6,recovery:2,alternatives:{Fire:{technique:{name:"Smoke Screen",scale:1.02,weaken:.38,counters:1},skill:{name:"Phoenix Feather",scale:1.52,heal:19,expose:.18},ultimate:{name:"Forge Heart",scale:2.05,heal:26,weaken:.42,counters:2}},Water:{technique:{name:"Brine Fang",scale:1.2,expose:.12},skill:{name:"Riptide Spear",scale:1.83,expose:.27},ultimate:{name:"Tidal Lance",scale:2.49,expose:.32,refund:1}},Nature:{technique:{name:"Nectar Sip",scale:1.03,heal:12},skill:{name:"Snaring Vines",scale:1.48,freeze:!0},ultimate:{name:"Briar Storm",scale:2.36,burn:8,ticks:2,expose:.24}},Storm:{technique:{name:"Rain Charm",scale:1.04,heal:10},skill:{name:"Chain Spark",scale:1.56,burn:6,ticks:2,refund:1},ultimate:{name:"Thunder Ward",scale:2,freeze:!0,heal:19}}},student:{hp:100,atk:20},lessons:[{name:"Element Relay",objective:"Mark a rival, then trigger a combo with Tag Strike.",target:4,minTurns:4,hp:220,atk:10,focus:0},{name:"Break the Cage",objective:"Stop Briar Cage with your signature.",target:2,minTurns:2,hp:360,atk:14,focus:1},{name:"Final Blow",objective:"Knock out the rival with a direct ultimate.",target:5,minTurns:4,hp:80,atk:24,focus:0}]},phaseMs:1800*1e3,removal:{Kratt:10,Stein:25},plots:Jh,buildStep:35,buildMax:3,hpBuff:6,atkBuff:2,shotMs:350,specialMs:590,powerInterval:3,powerScale:1.3,perfectFocus:2,duelHp:100,duelAtk:24,duelLimit:60,duelPoll:2200,growth:[1,5,12],evolutionMs:3e3,maxLevel:20,progression:{version:3,legacy:[1,5,8,12,15],firstFood:[8,12,20,36,42,52,66,86,88,100,116,156],replayFood:[12,14,16,20,22,24,26,30,32,36,40,48],suggested:[1,1,2,3,3,4,5,6,6,7,8,9],masterFirstCoins:120,masterReplayCoins:60,masterStarCoins:30,goals:{tag:"Use Tag Strike twice",guard:"Land a Perfect Guard",signature:"Cast two signatures",technique:"Use a technique",relay:"Switch the lead twice",ultimate:"Cast an ultimate",break:"Interrupt the guardian",survive:"Keep all three alive"}},mastery:{ranks:3,pointLevels:[2,7,12,15,20],fang:{title:"Sunfang",atk:2,threshold:.5,hunt:1.15,koFocus:1},scale:{title:"Tideguard",hp:12,bonusHeal:6,surviveHp:1},wing:{title:"Stormwing",startFocus:1,entryScale:.75,share:1}},advantageous:1.45,disadvantaged:.76,guardReduction:.42,guardHeal:8,precision:{sweepMs:1500,good:1.1,perfect:1.22,goodRadius:.17,perfectRadius:.075,centers:[.58,.71,.48,.63],feedbackMs:510},signatures:{ember:{kind:"Burning",burn:7,ticks:2},brook:{kind:"Frozen",freeze:!0},fern:{kind:"Mend",heal:20},kite:{kind:"Exposed",expose:.45},cinder:{kind:"Burning",burn:5,ticks:2,heal:7},opal:{kind:"Weakened",weaken:.3,counters:2,heal:6},thicket:{kind:"Weakened",weaken:.5,counters:2},aurora:{kind:"Exposed",expose:.25,refund:1},star:{kind:"Burning",burn:6,ticks:3},sunroot:{kind:"Mend",heal:14,refund:1},skytide:{kind:"Weakened",weaken:.35,counters:2,expose:.2},jade:{kind:"Frozen",freeze:!0,heal:6},puff:{kind:"Weakened",weaken:.65,counters:1,refund:1},sprig:{kind:"Mend",heal:12,expose:.3},flint:{kind:"Exposed",expose:.35,burn:6,ticks:1},ribbon:{kind:"Exposed",expose:.55},coral:{kind:"Mend",heal:24},acorn:{kind:"Weakened",weaken:.45,counters:1,heal:14},candle:{kind:"Burning",burn:9,ticks:1,refund:1},squall:{kind:"Weakened",weaken:.35,counters:3},glacier:{kind:"Frozen",freeze:!0,expose:.15},orchid:{kind:"Mend",heal:10,weaken:.25,counters:3},comet:{kind:"Burning",burn:12,ticks:1,expose:.25},eclipse:{kind:"Exposed",expose:.35,weaken:.5,counters:1}},abilities:{techniqueCost:1,ultimateCost:3,ultimateMs:820,techniques:{ember:{name:"Cinder Fang",scale:1.14,expose:.2},brook:{name:"Foam Guard",scale:1.06,weaken:.35,counters:1},fern:{name:"Briar Snare",scale:1.12,weaken:.25,counters:1},kite:{name:"Arc Needle",scale:1.1,burn:6,ticks:1},cinder:{name:"Copper Bash",scale:1.08,weaken:.3,counters:1},opal:{name:"Pearl Lance",scale:1.08,expose:.25},thicket:{name:"Thorn Toss",scale:1.16,expose:.15},aurora:{name:"Dawn Wind",scale:1.08,heal:9},star:{name:"Flare Lens",scale:1.04,expose:.28},sunroot:{name:"Solar Seed",scale:1.06,burn:4,ticks:2},skytide:{name:"Sail Cutter",scale:1.18,expose:.14},jade:{name:"Jade Coil",scale:1.12,weaken:.2,counters:2},puff:{name:"Dew Drop",scale:1.04,heal:12},sprig:{name:"Root Hook",scale:1.1,weaken:.3,counters:1},flint:{name:"Magma Bite",scale:1.12,burn:5,ticks:1},ribbon:{name:"Silk Current",scale:1.06,weaken:.22,counters:2},coral:{name:"Shell Echo",scale:1.1,expose:.23},acorn:{name:"Oak Spur",scale:1.08,expose:.24},candle:{name:"Lantern Kiss",scale:1.07,heal:10},squall:{name:"Wind Shear",scale:1.06,expose:.27},glacier:{name:"Ice Mirror",scale:1.1,heal:8},orchid:{name:"Petal Dart",scale:1.16,expose:.18},comet:{name:"Tail Sweep",scale:1.12,weaken:.27,counters:1},eclipse:{name:"Night Spark",scale:1.08,burn:5,ticks:2}},ultimates:{ember:{name:"Crown of Embers",scale:2.35,burn:10,ticks:2,expose:.2},brook:{name:"Winter Tide",scale:2.08,freeze:!0,heal:14},fern:{name:"Heart of the Grove",scale:2.12,heal:30,weaken:.35,counters:2},kite:{name:"Forked Horizon",scale:2.4,expose:.5,refund:1},cinder:{name:"Molten Aegis",scale:2.22,burn:8,ticks:2,weaken:.45,counters:1},opal:{name:"Moonlit Abyss",scale:2.2,weaken:.55,counters:2,heal:15},thicket:{name:"Ancient Grasp",scale:2.04,freeze:!0,expose:.38},aurora:{name:"Polar Tempest",scale:2.28,expose:.35,heal:18},star:{name:"Supernova",scale:2.48,burn:12,ticks:1,refund:1},sunroot:{name:"Solstice Bloom",scale:2.26,heal:25,refund:1},skytide:{name:"Eye of the Storm",scale:2.14,freeze:!0,expose:.28},jade:{name:"Emerald Maelstrom",scale:2.1,freeze:!0,weaken:.3,counters:2},puff:{name:"Fogbound Sea",scale:2.16,weaken:.6,counters:2,refund:1},sprig:{name:"Bramble Rush",scale:2.32,heal:16,expose:.34},flint:{name:"Caldera Crash",scale:2.36,expose:.4,burn:7,ticks:2},ribbon:{name:"Tempest Waltz",scale:2.3,expose:.6,weaken:.28,counters:1},coral:{name:"Song of the Deep",scale:2.06,heal:36,expose:.25},acorn:{name:"Ironwood Oath",scale:2.14,heal:24,weaken:.45,counters:2},candle:{name:"Everflame",scale:2.2,burn:9,ticks:3,heal:12},squall:{name:"Hurricane Fang",scale:2.34,weaken:.45,counters:2,refund:1},glacier:{name:"Absolute Zero",scale:2.02,freeze:!0,refund:1},orchid:{name:"Garden of Dreams",scale:2.08,freeze:!0,heal:15},comet:{name:"Orbital Blaze",scale:2.55,burn:10,ticks:1,expose:.16},eclipse:{name:"Total Eclipse",scale:2.24,expose:.5,weaken:.4,counters:2}},combos:{FireWater:{name:"Steam Burst",bonus:18},FireNature:{name:"Wildfire",burn:10,ticks:2},FireStorm:{name:"Thunderclap",expose:.55},NatureWater:{name:"Bloom",heal:24},StormWater:{name:"Static Surge",weaken:.5,counters:2},NatureStorm:{name:"Tailwind",refund:1,heal:8}}},tag:{bannerMs:500,cost:1,opener:.55,finisher:.85,knockoutFocus:1},focusMax:3,skillCost:2,skillMultiplier:1.72,switchReduction:.78,victoryBase:40,firstClearBonus:40,medalReward:20,scoreBase:1e3,scorePerTurn:22,scorePerHp:3,maxTurns:70,elements:["Fire","Water","Nature","Storm"],strong:{Fire:"Nature",Nature:"Storm",Storm:"Water",Water:"Fire"},dragons:[{id:"ember",name:"Embertail",element:"Fire",skill:"Solar Burst",color:"#ee8254",accent:"#ffcf6d",unlock:0,form:0},{id:"brook",name:"Reedwing",element:"Water",skill:"Tidal Wave",color:"#55beca",accent:"#a7f5e9",unlock:0,form:1},{id:"fern",name:"Mossback",element:"Nature",skill:"Primal Force",color:"#80b56a",accent:"#dbec9b",unlock:0,form:2},{id:"kite",name:"Galespark",element:"Storm",skill:"Thunder Trail",color:"#a89ce5",accent:"#ecdeff",unlock:1,form:3},{id:"cinder",name:"Copperhide",element:"Fire",skill:"Flame Crown",color:"#c56751",accent:"#ffd083",unlock:3,form:2},{id:"opal",name:"Pearlfin",element:"Water",skill:"Moon Current",color:"#668cd6",accent:"#d2f8ff",unlock:5,form:3},{id:"thicket",name:"Barkhorn",element:"Nature",skill:"Giant Root",color:"#557e62",accent:"#c8f3a1",unlock:7,form:0},{id:"aurora",name:"Northsail",element:"Storm",skill:"Sky Rift",color:"#9775c8",accent:"#ffb9ec",unlock:9,form:1},{id:"star",name:"Starflare",element:"Fire",skill:"Starfall",color:"#ef9c6a",accent:"#fff5ba",unlock:12,form:3},{id:"sunroot",name:"Sunroot",element:"Nature",skill:"Sun Bloom",color:"#dbab67",accent:"#edecaa",unlock:0,form:2,recipe:["ember","fern"]},{id:"skytide",name:"Skytide",element:"Storm",skill:"Cloudburst",color:"#78b7d6",accent:"#e0c6ff",unlock:6,form:1,recipe:["brook","kite"]},{id:"jade",name:"Jadestream",element:"Water",skill:"Jade Flood",color:"#53bca0",accent:"#d8ffbb",unlock:10,form:0,recipe:["fern","opal"]},{id:"puff",name:"Mistpuff",element:"Water",skill:"Bubble Barrage",color:"#62cdc9",accent:"#d0ffff",unlock:0,form:1,recipe:["ember","brook"],lore:"Mistpuff carries fresh rain in its cheeks and sneezes tiny clouds when startled."},{id:"sprig",name:"Sprigstep",element:"Nature",skill:"Briar Leap",color:"#70cb9a",accent:"#dcffab",unlock:1,form:2,recipe:["brook","fern"],lore:"A trail of curled ferns marks every shortcut Sprigstep takes through the woods."},{id:"flint",name:"Flintjaw",element:"Fire",skill:"Basalt Break",color:"#e57848",accent:"#ffba6a",unlock:3,form:0,recipe:["ember","cinder"],lore:"Flintjaw taps its heavy tail against the cliffs to hear where the lava runs."},{id:"ribbon",name:"Ribbonbolt",element:"Storm",skill:"Static Spiral",color:"#b98ee4",accent:"#ffe7ff",unlock:2,form:3,recipe:["ember","kite"],lore:"Sailors watch its fluttering horns to spot a change of wind before the sails turn."},{id:"coral",name:"Coralbell",element:"Water",skill:"Reef Chime",color:"#5f8cdb",accent:"#ffaea7",unlock:5,form:1,recipe:["brook","opal"],lore:"The shell on its tail rings at low tide to guide stranded reef fish home."},{id:"acorn",name:"Acornshield",element:"Nature",skill:"Oakwall Roll",color:"#ab6939",accent:"#cded75",unlock:7,form:2,recipe:["fern","thicket"],lore:"Acornshield curls around fallen seeds until their first roots take hold."},{id:"candle",name:"Candlewick",element:"Fire",skill:"Wick Flare",color:"#eaa447",accent:"#fff1bc",unlock:4,form:0,recipe:["cinder","fern"],lore:"On foggy nights Candlewick perches on the pier and lights the last boat in."},{id:"squall",name:"Squallfin",element:"Storm",skill:"Gale Sweep",color:"#6168ba",accent:"#fff382",unlock:6,form:3,recipe:["kite","cinder"],lore:"One sweep of its fins parts a rainstorm just long enough for the gulls to pass."},{id:"glacier",name:"Glacierune",element:"Water",skill:"Crystal Surge",color:"#85bde5",accent:"#e3ffff",unlock:9,form:1,recipe:["opal","aurora"],lore:"Each winter a new blue line freezes into its crest, recording the coldest night."},{id:"orchid",name:"Orchidveil",element:"Nature",skill:"Petal Veil",color:"#53b897",accent:"#ff9dde",unlock:8,form:2,recipe:["thicket","opal"],lore:"When its frill opens at dusk, moths gather to dance in the perfumed air."},{id:"comet",name:"Cometmane",element:"Fire",skill:"Meteor Pounce",color:"#ed5355",accent:"#ffe88b",unlock:12,form:0,recipe:["star","cinder"],lore:"Its fiery mane sheds gold sparks that drift over Tidehaven like a shower of stars."},{id:"eclipse",name:"Eclipsewing",element:"Storm",skill:"Midnight Arc",color:"#625faa",accent:"#ffdd76",unlock:11,form:3,recipe:["aurora","kite"],lore:"At midnight it stretches its wings across the bay and traces lost constellations."}].map(n=>({...n,...xc(n.id)})),atlas:{starsToReveal:6,trialFood:30,miniHp:12,miniAtk:2,bossHp:24,bossAtk:3,ward:.65,rootGuard:.8,stormFury:1.18},encounters:{threshold:.7,repeat:3,expose:.25,surgeMs:650,guardians:{ward:{name:"Riptide",window:1,scale:1.45,drain:1,hint:"Guard",element:"Water"},root:{name:"Briar Cage",window:2,scale:1.35,restore:10,hint:"Skill or Tag on Starflare",element:"Nature"},fury:{name:"Nightfall",window:1,scale:1.55,hint:"Switch or Tag",element:"Storm"}}},trials:[{name:"Sunken Vault",region:"Tidehaven",foes:["coral","puff","skytide"],hp:98,atk:24,target:15,boss:2,trial:0,coins:100},{name:"Thorn Maze",region:"Mosscrest",foes:["acorn","sunroot","orchid"],hp:175,atk:34,target:20,boss:2,trial:1,coins:160},{name:"Midnight Rift",region:"Northsail",foes:["glacier","squall","comet"],hp:245,atk:45,target:25,boss:2,trial:2,coins:220}],masterStages:[["Glasswater","puff sprig flint",218,43,22,10,60,156,"tag"],["Thunder Bay","aurora ribbon coral",226,45,23,10,66,182,"guard"],["Ashen Keep","candle jade cinder",231,46,25,11,72,208,"signature","mini"],["Tidal Crown","opal comet jade",250,47,24,12,80,234,"break","ward"],["Thornwatch","orchid acorn kite",256,49,25,12,86,254,"technique"],["Moon Garden","coral ember thicket",268,50,26,13,94,280,"relay"],["Blazing Grove","sunroot squall glacier",279,51,27,14,100,304,"ultimate","mini"],["Solar Thorn","ribbon opal star",290,52,27,15,108,336,"break","root"],["Frostline","glacier sprig squall",298,53,27,15,116,358,"signature"],["Falling Stars","star comet candle",300,55,26,16,124,390,"survive"],["Storm Citadel","skytide fern aurora",314,57,29,17,132,414,"tag","mini"],["Last Eclipse","jade star eclipse",326,59,30,18,148,480,"break","fury"]].map(([n,e,t,i,r,s,o,a,c,l],u)=>({name:n,foes:e.split(" "),hp:t,atk:i,target:r,level:s,food:o,firstFood:a,goal:c,master:u,region:["Tidehaven","Mosscrest","Northsail"][Math.floor(u/4)],...l?{trait:l,boss:2}:{}})),stages:[{name:"Reed Beach",region:"Tidehaven",foes:["brook","fern","ember"],hp:25,atk:15,target:7},{name:"Wind Pass",region:"Tidehaven",foes:["kite","fern","puff"],hp:53,atk:16,target:12},{name:"Ember Cave",boss:2,trait:"mini",region:"Tidehaven",foes:["ember","fern","flint"],hp:68,atk:21,target:13},{name:"Mist Reef",boss:2,trait:"ward",region:"Tidehaven",foes:["brook","kite","jade"],hp:86,atk:25,target:16},{name:"Verdant Ridge",region:"Mosscrest",foes:["fern","cinder","ribbon"],hp:102,atk:26,target:17},{name:"Pearl Strait",region:"Mosscrest",foes:["opal","kite","ember"],hp:123,atk:28,target:19},{name:"Scorched Woods",boss:2,trait:"mini",region:"Mosscrest",foes:["cinder","thicket","brook"],hp:144,atk:31,target:20},{name:"Root Temple",boss:2,trait:"root",region:"Mosscrest",foes:["thicket","fern","star"],hp:166,atk:34,target:22},{name:"Aurora Peak",region:"Northsail",foes:["aurora","kite","cinder"],hp:178,atk:36,target:22},{name:"Moon Lake",region:"Northsail",foes:["opal","aurora","thicket"],hp:197,atk:39,target:24},{name:"Stargate",boss:2,trait:"mini",region:"Northsail",foes:["star","opal","cinder"],hp:218,atk:43,target:25},{name:"Sky Guardian",boss:2,trait:"fury",region:"Northsail",foes:["thicket","aurora","eclipse"],hp:241,atk:46,target:27}]},y2=_r.genetics,v2=_r.mastery,b2=_r.abilities,M2=_r.academy});var $h,t0,Kh,Zi,ut,jr=nt(()=>{yc();bc();_c();$h=Object.freeze([...Qh]),t0={voltclaw:["Voltclaw",0,"Assassin","Forked Spark","Live Current","The first hit deals 12% more damage."],ashdrift:["Ashdrift",0,"Controller","Drifting Haze","Soft Landing","Reduce the first hit taken by 10%."],cinderwing:["Cinderwing",1,"Bruiser","Coal Fan","Afterburn","A successful spell leaves a 4 HP burn for two turns."],duskfire:["Duskfire",2,"Mage","Black Flame","Last Light","Spells deal 18% more damage against a burning target."],nightveil:["Nightveil",0,"Controller","Ghostlight","Cold Shadow","Reduce incoming spell damage by 10%."],wraith:["Wraith",3,"Controller","Veil of Mists","Fade Away","The first strike below half health deals 40% less damage."],sunburst:["Sunburst",2,"Mage","Arc Flash","Solar Flare","A full focus bar boosts spell damage by 18%."],tempest:["Tempest",2,"Controller","Charged Cloud","Static Fog","A marked rival deals 18% less damage."],nightbolt:["Nightbolt",3,"Assassin","Silent Bolt","Night Hunt","Deal 24% more damage to a rival below half health."],brine:["Brinespark",1,"Healer","Salt Surge","Conductivity","When a spell lands, restore 8 HP to the weakest ally."],briar:["Briarthorn",2,"Tank","Thorn Ward","Backlash","Reflect 8 HP on the first direct hit each turn."],umbra:["Umbracrown",4,"Mage","Total Eclipse","Crown of Dusk","Spells against marked foes deal 25% more damage and restore 12 HP."]},Kh=[["ember","Fire",106,"","Banked heat","Attack","One of the two flame keepers in your first nest."],["brook","Water",103,"","River sense","HP","A spring healer in your first nest."],["fern","Nature",110,"","Thick hide","HP","A guardian from the first grove in your nest."],["voltclaw","Electric",108,"","Quick paws","Attack","The striped hunter in your first nest."],["ashdrift","Smoke",104,"ember brook","Soft wings","HP","Cool a flame with river water. Catch the smoke before it clears."],["cinderwing","Fire Smoke",133,"ember ember","Hot ash","Attack","Bring together two different Embertails. One flame smoulders inside the other."],["duskfire","Fire Dark",159,"ember cinderwing","Night sight","Attack","Return the smoky flame to a pure flame. The embers turn black."],["nightveil","Dark",111,"ashdrift duskfire","Silent flight","Attack","Let pure smoke smother the last light in a black flame."],["wraith","Smoke Dark",198,"ashdrift nightveil","Mist walker","HP","Give the drifting smoke a shadow of its own."],["sunburst","Fire Electric",163,"ember voltclaw","Superheated","Attack","Send a striped hunter\u2019s spark through a living flame."],["tempest","Smoke Electric",155,"ashdrift voltclaw","Cloud runner","Attack","Charge a cloud of pure smoke with the striped hunter."],["nightbolt","Dark Electric",202,"nightveil voltclaw","Silent strike","Attack","Send a spark through the blue ghost flame of the night."],["brine","Water Electric",129,"brook voltclaw","Salt scales","HP","A river healer and a striped hunter cross paths in the surf."],["briar","Nature Dark",166,"fern nightveil","Barbed hide","HP","Grow thorns where the forest meets the blue ghost flame."],["umbra","Dark Smoke Electric",248,"wraith nightbolt","Eclipse bearer","Attack","Bind the ghost of the mist to the lightning that hunts after dusk."],["kite","Storm",131,"brook tempest","Tailwind","Attack","Rain falls when a river meets a charged cloud. Follow the wind."],["cinder","Fire Earth",139,"ember ashdrift","Copper scales","HP","Temper glowing ash in the heat of an Embertail."],["opal","Water Light",161,"brook brine","Pearl scales","HP","Let a river healer wash the salt from a charged pearl."],["thicket","Nature Earth",165,"fern sunroot","Rooted","HP","Return the sun-warmed roots to the first grove to grow a horned oak."],["aurora","Storm Light",207,"kite opal","Polar wind","Attack","Carry the light of a pearl into a thundercloud."],["star","Fire Light",246,"sunburst aurora","Starlight","Attack","Bring the sun\u2019s electric flare to the northern lights."],["sunroot","Nature Fire",134,"ember fern","Sun fed","HP","Warm the forest guardian with a little living fire."],["skytide","Water Storm",194,"brook kite","Rain caller","HP","Lift river water on the wings of a storm."],["jade","Water Nature",242,"brook orchid","Jade scales","HP","Bathe the dusk orchid in the first river until its scales turn to jade."],["puff","Water Smoke",105,"brook ashdrift","Bubble breath","Attack","Send smoke back over the river until it becomes a fine mist."],["sprig","Nature Water",108,"brook fern","Spring step","Attack","Water the first grove to wake its smallest sprout."],["flint","Earth Fire",137,"ember cinder","Basalt hide","HP","Heat the copper guardian in a pure flame until the rocks split."],["ribbon","Storm Fire",132,"ember kite","Wind dancer","Attack","Let the storm catch a flame and pull it into a ribbon."],["coral","Water Light",158,"brook opal","Reef call","HP","A river healer can make a moon pearl ring like a bell."],["acorn","Nature Earth",164,"fern thicket","Oak plates","HP","Bring the horned oak back to its first grove for shelter."],["candle","Fire Nature",130,"cinder fern","Wax coat","HP","A copper spark and leaves can keep a tiny flame alive."],["squall","Storm Earth",168,"kite cinder","Gust rider","Attack","Let a storm catch the edge of a copper shell."],["glacier","Ice Light",199,"opal aurora","Glacial shell","HP","Chill a moon pearl under the northern lights."],["orchid","Nature Light",201,"thicket opal","Night bloom","HP","A horned tree flowers when a moon pearl opens."],["comet","Fire Earth Light",252,"star cinder","Meteor core","Attack","Wrap a burning star in copper and cast it across the sky."],["eclipse","Storm Dark Light",255,"aurora kite","Night sky","HP","Fold the northern lights back into their first storm."]],Zi=Object.freeze(Kh.map(n=>n[0])),ut=Object.freeze(Object.fromEntries(Kh.map(([n,e,t,i,r,s,o],a)=>{let c=_r.dragons.find(w=>w.id===n),[l,u,h,f,m,g]=c?[c.name,vc[n][0],c.role,c.skill,c.passive.name,Xh(n)]:t0[n],x=Object.freeze(i?i.split(" "):[]),p=Object.freeze(e.split(" ")),d={Tank:.69,Bruiser:.57,Controller:.53,Mage:.41,Healer:.54,Assassin:.35}[h],y=(u+1)*(s==="HP"?4:1),v=Math.round(2*t*d)+(s==="HP"?y:0),_=Math.round(t*(1-d)/2)+(s==="Attack"?y:0);return[n,Object.freeze({id:n,no:a+1,name:l,tier:u,rarity:$h[u],elements:p,role:h,skill:f,trait:r,traitStat:s,traitBonus:y,passive:m,effect:g,power:t,hp:v,attack:_,parents:x,hint:o})]})))});function n0(n,e){return!js.has(n)||!js.has(e)?null:Mc.get(ef(n,e))??null}function i0(){return{version:2,roster:Sc.map((e,t)=>({id:t+1,species:e,parents:[],generation:0}))}}function jh(n,e){if(!Number.isSafeInteger(e)||e<1||e>n.roster.length)return null;let t=n.roster[e-1];return t?.id!==e||!js.has(t.species)||!Number.isSafeInteger(t.generation)||t.generation<0?null:t}function r0(n,e,t){if(!tf(n)||e===t)return null;let i=jh(n,e),r=jh(n,t);if(!i||!r)return null;let s=n0(i.species,r.species);return s?{id:n.roster.length+1,species:s,parents:[Math.min(e,t),Math.max(e,t)],generation:1+Math.max(i.generation,r.generation)}:null}function nf(n){let e=i0();try{let t=typeof n=="string"?JSON.parse(n):n;if(!tf(t))return e;for(let i of e.roster){let r=t.roster[i.id-1];if(r?.id!==i.id||r.species!==i.species||!Array.isArray(r.parents)||r.parents.length)return e}for(let i=Sc.length;i<t.roster.length;i++){let r=t.roster[i];if(r?.id!==i+1||!Array.isArray(r.parents)||r.parents.length!==2)break;let s=r0(e,r.parents[0],r.parents[1]);if(!s||r.species!==s.species)break;e.roster.push(s)}}catch{}return e}var Sc,js,ef,Mc,tf,rf=nt(()=>{jr();Sc=["ember","ember","brook","fern","voltclaw"],js=new Set(Zi),ef=(n,e)=>JSON.stringify(n<e?[n,e]:[e,n]),Mc=new Map;for(let n of Zi){let{parents:e}=ut[n];if(!e.length)continue;let[t,i]=e,r=ef(t,i);if(e.length!==2||!js.has(t)||!js.has(i)||Mc.has(r))throw new Error("Invalid or duplicate family recipe for "+n);Mc.set(r,n)}tf=n=>n?.version===2&&Array.isArray(n.roster)&&n.roster.length>=Sc.length});function sf(n,e){if(n.physical)return 1;let t=ut[e.id].elements,i=n.element,r=t.some(o=>Yo[i]?.includes(o)),s=t.some(o=>o===i||Yo[o]?.includes(i));return r===s?1:r?wc:Tc}function Qo(n,e){if(!n?.hp)return!1;if(!e)return!0;let t=ut[n.id].elements;return(!e.only||t.some(i=>e.only.includes(i)))&&!t.some(i=>e.except?.includes(i))}function of(n,e,t){if(!t)return[];let i=n.map((r,s)=>s).filter(r=>r!==e&&Qo(n[r],t.filter));return t.mode==="weakest"?i.sort((r,s)=>n[r].hp-n[s].hp).slice(0,1):i}var wc,Tc,Yo,Ac=nt(()=>{jr();wc=1.45,Tc=.76,Yo=Object.freeze({Fire:["Nature"],Nature:["Electric"],Electric:["Water","Dark"],Water:["Fire"],Dark:["Smoke"],Smoke:["Nature"]})});var s0,Ec,af=nt(()=>{s0={ember:{name:"Inferno",badge:"Inferno",element:"Fire",power:.94,ignite:7,kindle:18,hint:"Burning? +18 base",desc:"Add 18 base damage if already burning. Burn for 7 HP twice."},brook:{name:"Healing Rain",badge:"Rain",element:"Water",ally:!0,heal:26,splashHeal:6,veil:45,hint:"Heal team \xB7 45% Veil",desc:"Heal one ally for 26 and the others for 6. Give the target 45% Veil. Cleanse all burns, poison, Haze and Freeze. Your healing passive also triggers."},fern:{name:"Thorn Armor",badge:"Thorns",element:"Nature",ally:!0,ward:65,thorns:22,hint:"Block 65% \xB7 Return 22",desc:"Guard one ally against 65% of the next direct hit. Return 22 HP of damage to the attacker when hit."},voltclaw:{name:"Storm Cage",badge:"Stun",element:"Electric",power:.65,interrupt:!0,hint:"Stop the next attack",desc:"Stun the announced attacker to cancel its move. Against another rival, drain one focus instead."},ashdrift:{name:"Venom Cloud",badge:"Venom",element:"Smoke",power:.74,poison:9,hint:"Poison \xB7 9 HP \xD7 3",desc:"Poison a rival for 9 HP after each of its team\u2019s next three actions. Poison stacks with Burn."},cinderwing:{name:"Ember Slash",badge:"Slash",element:"Fire",power:.84,spread:{mode:"all",scale:.31},hint:"Cleave \xB7 Burn all hits",desc:"Cleave the whole enemy team. Each side hit uses 31% of attack. Each hit leaves a burn."},duskfire:{name:"Detonate",badge:"Burst",element:"Fire",power:1.03,detonate:18,hint:"Spend Burn or Poison",desc:"Consume all remaining Burn and Poison on one target. Add 18 plus their remaining damage to the base hit."},nightveil:{name:"Shadow Step",badge:"Step",element:"Dark",power:1.18,pierce:!0,hint:"Pierce all shields",desc:"Slip past Ward, Veil and Thorns. Strip all three before striking. Dodge can still evade it."},wraith:{name:"Frostbite",badge:"Frost",element:"Smoke",power:.91,freeze:!0,hint:"Next hit +40%",desc:"Freeze a rival. The next direct hit breaks the ice and deals 40% more damage, even from another dragon."},nightbolt:{name:"Storm Reap",badge:"Reap",element:"Electric",power:1.09,harvest:!0,hint:"KO \xB7 +1 team focus",desc:"A knockout gives each survivor on your team one focus. Your finisher passive applies below half HP."},umbra:{name:"Soul Tide",badge:"Drain",element:"Dark",power:.81,spread:{mode:"all",scale:.25},leech:7,hint:"Drain up to 7 per hit",desc:"Strike all rivals and drain up to 7 HP per foe hit. Each side hit uses 25% of attack."}},Ec=Object.freeze(Object.fromEntries(Object.entries(s0).map(([n,e])=>(e.spread&&Object.freeze(e.spread),[n,Object.freeze({...e,cost:1,cooldown:2})]))))});function bn(n){if(!yr.includes(n))throw new RangeError("Unknown arena species");return Jo[n]}function cf(n){let{hp:e,attack:t}=bn(n);return{id:n,hp:e,max:e,attack:t,focus:1,mark:null,burn:0,ticks:0,haze:!1,ward:0,veil:0,dodge:!1,struck:!1,hit:!1,faded:!1,cooldown:0,freeze:!1,poison:0,poisonTicks:0,thorns:0}}function $o(n=["ember","brook","voltclaw"],e=0){if(!Number.isInteger(e)||!Ci[e])throw new RangeError("Unknown arena");if(!Array.isArray(n)||n.length!==3||new Set(n).size!==3||![...n].every(t=>yr.includes(t)))throw new RangeError("Pick three different arena species");return{teams:[n.map(cf),Ci[e].foes.map(cf)],arena:e,turn:0,winner:null}}function Pc(n){if(!n.hp)return[];let e=[],t=(i,r)=>e.push({name:i,desc:r});return n.mark&&t(n.mark+" mark","The next spell gains 20% damage or triggers a combo."),n.freeze&&t("Freeze","The next direct hit breaks the ice for 40% more damage."),n.poisonTicks&&t("Poison","Lose "+n.poison+" HP after each action by your team. "+n.poisonTicks+" left."),n.thorns&&t("Thorns","Return "+n.thorns+" damage on the next direct hit."),n.ticks&&t("Burn","Lose "+n.burn+" HP after each action by your team. "+n.ticks+" left."),n.dodge&&t("Dodge","Avoid the next direct hit and its effects."),n.haze&&t("Haze","Next attack deals half damage."),n.ward&&t("Ward","Block "+n.ward+"% of the next hit."),n.veil&&t("Veil","Block "+n.veil+"% of the next spell."),e}function to(n,e,t,i=0){return Jo[n.teams[i][e].id].moves[t].ally?i:1-i}function pf(n,e,t){let i=n?.teams?.[t]?.[e?.actor];if(n?.winner!==null||!Number.isInteger(e?.actor)||!Number.isInteger(e.target)||!eo.includes(e.move)||!i?.hp)return!1;let r=Jo[i.id].moves[e.move],s=to(n,e.actor,e.move,t);return(e.targetSide===void 0||e.targetSide===s)&&Qo(n.teams[s][e.target],r.filter)&&i.focus>=r.cost&&(!r.cooldown||!i.cooldown)}function vr(n,e){return!!pf(n,e,0)}function hf(n){let e=n.teams.map(t=>t.some(i=>i.hp));return!e[0]||!e[1]?e[0]?0:e[1]?1:2:null}function ui(n){let e=d0(n);if(!e)return null;let t=n.teams[1][e.actor],i=t.id==="wraith"&&e.move==="skill"&&!t.mark&&!t.dodge;return n.arena>0&&n.turn%5===2&&!i&&!t.cooldown&&t.focus&&e.move!=="ultimate"&&!Ec[t.id].ally?{...e,move:"signature"}:e}function d0(n){if(!n||n.winner!==null)return null;let[e,t]=n.teams,i=n.turn,r=kn(t),s=kn(e);if(!r.length||!s.length)return null;if(n.arena===0){let u=r[i%r.length],h=s[(i+1)%s.length],f=t[u],m=f.focus>=3?"ultimate":f.focus&&i%2?"skill":"attack";return{actor:u,target:h,move:m}}if(n.arena===1){let u=r[Math.floor(i/2)%r.length],h=s[Math.floor(i/2)%s.length],f=t[u];return{actor:u,target:h,move:i%6===2?"attack":f.focus>=3?"ultimate":f.focus&&e[h].mark?"skill":"mark"}}let o=s.sort((u,h)=>+!!e[h].mark-+!!e[u].mark||e[u].hp-e[h].hp)[0],a=r.find(u=>t[u].focus===3);if(a!==void 0)return{actor:a,target:o,move:"ultimate"};let c=r.find(u=>t[u].id==="nightbolt");if(c!==void 0&&e[o].hp<=t[c].attack*1.24)return{actor:c,target:o,move:"attack"};if(t[r[0]].id==="wraith"&&t[r[0]].focus)return{actor:r[0],target:o,move:"skill"};let l=r.find(u=>t[u].focus&&e[o].mark);return l!==void 0?{actor:l,target:o,move:"skill"}:{actor:r[i%r.length],target:o,move:"mark"}}function ff(n,e,{actor:t,target:i,move:r},s=null){let o=c0(n),a=o.teams[e],c=o.teams[1-e],l=a[t],u=l.id,h=Jo[u].moves[r],f=h0(r),m=r==="ultimate",g=r==="signature",x=[],p={side:e,actor:t,target:i,move:r,targetSide:h.ally?e:1-e,after:o,events:x},d=(I,z,D,H=0)=>x.push({side:I,index:z,delta:H,label:D}),y=()=>d(e,t,ut[u].passive),v=(I,z,D)=>{let H=a[I];if(!H?.hp)return 0;let U=Math.min(z,Rc(H));return U?(H.hp+=U,d(e,I,D,U),U):0},_=(I,z,D,H,U)=>{let Y=o.teams[I][z];if(!Y.hp)return 0;let re=Math.min(Y.hp,Math.max(1,Math.round(D)));return Y.hp-=re,d(I,z,H,-re),U!==void 0&&(x[x.length-1].factor=U),re},w=I=>{c[I]?.hp&&!c[I].haze&&(c[I].haze=!0,d(1-e,I,"Haze"))},A=(I,z,D)=>{for(let H of kn(a))a[H][I]<z&&(a[H][I]=z,d(e,H,D))},L=I=>{for(let z of I)z.cooldown&&z.cooldown--},R=I=>{for(let z of kn(o.teams[I])){let D=o.teams[I][z];for(let[H,U,Y]of[["ticks","burn","Burn"],["poisonTicks","poison","Poison"]])!D.hp||!D[H]||(_(I,z,D[U],Y),x.at(-1).upkeep=!0,--D[H]||(D[U]=0))}};if(L(a),l.cooldown=h.cooldown||l.cooldown,l.focus=Math.min(3,l.focus+(r==="attack"?1:r==="mark"?2:-h.cost)),h.ally){let I=a[i];if(h.ward&&(I.ward=Math.max(I.ward,h.ward),I.thorns=h.thorns,d(e,i,"Thorns")),h.heal){for(let z of kn(a)){let D=a[z];(D.ticks||D.poisonTicks||D.freeze||D.haze)&&(D.ticks=D.burn=D.poison=D.poisonTicks=0,D.haze=D.freeze=!1,d(e,z,"Cleanse")),v(z,z===i?h.heal:h.splashHeal,h.name)}I.veil=Math.max(I.veil,h.veil),d(e,i,"Veil"),v(uf(a),14,ut[u].passive)}return R(e),o.winner=hf(o),p}let b=l.haze;b&&(l.haze=!1,d(e,t,"Haze"));let M=0,E=0;function C(I,z,D,H=!1){let U=c[I];if(!U?.hp)return 0;let Y=oe=>d(1-e,I,oe);if(U.dodge)return U.dodge=!1,Y("Dodge"),0;let re=H&&f&&U.mark,ve=U.ticks>0,ne=z;H&&h.kindle&&U.ticks&&(ne+=h.kindle,Y("Kindle")),H&&h.detonate&&(U.ticks||U.poisonTicks)&&(ne+=h.detonate+U.burn*U.ticks+U.poison*U.poisonTicks,U.ticks=U.burn=U.poisonTicks=U.poison=0,Y("Detonate")),U.freeze&&(U.freeze=!1,ne*=1.4,Y("Shatter")),b&&(ne*=.5),u==="ember"&&l.hp*2<=l.max&&(ne*=1.22,y()),u==="voltclaw"&&!l.struck&&(ne*=1.12,y()),u==="nightbolt"&&Cc(U)&&(ne*=1.24,y()),u==="duskfire"&&f&&ve&&(ne*=1.18,y()),u==="umbra"&&re&&(ne*=1.25,y()),l.struck=!0,re&&(p.combo=a0.get(df(re,h.element))||"Mark burst",ne*=p.combo==="Steam Burst"?1.5:1.2,U.mark=null);let xe=1;U.id==="fern"&&(xe*=.82,Y(ut.fern.passive)),U.id==="ashdrift"&&!U.hit&&(xe*=.9,Y(ut.ashdrift.passive)),U.id==="nightveil"&&f&&(xe*=.9,Y(ut.nightveil.passive)),U.id==="wraith"&&Cc(U)&&!U.faded&&(xe*=.6,U.faded=!0,Y(ut.wraith.passive)),U.hit=!0,h.pierce&&(U.ward||U.veil||U.thorns)&&(U.ward=U.veil=U.thorns=0,Y("Pierce")),U.thorns&&(M+=U.thorns,U.thorns=0),U.ward&&(xe*=1-U.ward/100,U.ward=0,Y("Ward")),U.veil&&f&&(xe*=1-U.veil/100,U.veil=0,Y("Veil"));let Q=sf(h,U),K=_(1-e,I,ne*xe*Q,D,Q);if(h.leech&&(E+=Math.min(K,h.leech)),u==="umbra"&&re&&v(t,12,ut.umbra.passive),!U.hp){if(H&&h.harvest)for(let oe of kn(a))a[oe].focus>=3||(a[oe].focus++,d(e,oe,"+1 focus"));return u==="nightbolt"&&r==="skill"&&(l.focus++,d(e,t,"+1 focus")),K}if(r==="mark"&&(U.mark=h.element,Y(h.element+" mark")),f){let oe=h.ignite||(u==="ember"?m?10:6:u==="cinderwing"?4:u==="duskfire"&&m?7:0);oe&&(U.burn=oe,U.ticks=2,Y(u==="cinderwing"?ut[u].passive:"Burn")),u==="duskfire"&&!m&&!g&&U.ticks&&(U.ticks++,Y("+1 burn")),H&&(u==="ashdrift"&&!g||u==="wraith"&&m)&&w(I),H&&h.poison&&(U.poison=h.poison,U.poisonTicks=3,Y("Poison")),H&&h.freeze&&(U.freeze=!0,Y("Freeze")),H&&h.interrupt&&(s?.actor===I?(p.interrupted="Stun",Y("Stun")):U.focus&&(U.focus--,Y("\u22121 focus")))}return K}let k=u==="nightbolt"&&m&&Cc(c[i])?16:0,F=C(i,l.attack*h.power+k,"",!0),B=kn(c).filter(I=>I!==i);if(f){if(u==="brook"){for(let H of kn(a))a[H].ticks&&(a[H].burn=a[H].ticks=0,d(e,H,"Cleanse"));if(v(uf(a),14,ut[u].passive),m)for(let H of kn(a))v(H,12,h.name)}u==="fern"&&A("ward",m?55:30,"Ward"),u==="nightveil"&&!g&&A("veil",m?80:50,"Veil"),u==="wraith"&&!g&&!l.dodge&&(!l.mark||m)&&(l.dodge=!0,d(e,t,"Dodge")),u==="umbra"&&!g&&v(t,Math.min(F,m?18:10),"Drain");let I=h.spread,z=of(c,i,I),D=u0(c,i);for(let H of B){let U=z.includes(H);U&&I.status==="Haze"&&w(H);let Y=p.combo==="Flashover"?8:p.combo==="Shock"&&H===D?16:0,re=Y+(U&&I.scale?I.scale*l.attack:0);I?.filter&&!Qo(c[H],I.filter)&&x.push({side:1-e,index:H,label:"Immune",blocked:I.status||"spread",delta:0}),re&&C(H,re,Y?p.combo:I.mode==="weakest"?"Chain":"Splash")}if(p.combo==="Blackout"&&w(i),p.combo==="Bloom")for(let H of kn(a))v(H,10,"Bloom");E&&v(t,E,"Drain")}return M&&_(e,t,M,"Reflect"),R(e),p.interrupted&&(L(c),R(1-e)),o.winner=hf(o),p}function es(n,e){if(!vr(n,e))return null;let t=ui(n),i=ff(n,0,e,t),r=[i];!i.interrupted&&pf(i.after,t,1)&&r.push(ff(i.after,1,t));let s=r.at(-1).after;return s.turn++,s.turn>=f0&&s.winner===null&&(s.winner=2),{after:s,beats:r}}var yr,o0,eo,Ci,Lc,df,a0,l0,lf,Jo,c0,kn,Rc,u0,uf,Cc,h0,f0,Ic=nt(()=>{jr();Ac();af();yr=Object.freeze(["ember","brook","fern","voltclaw","ashdrift","cinderwing","duskfire","nightveil","wraith","nightbolt","umbra"]),o0=Object.freeze(["attack","mark","skill","ultimate"]),eo=Object.freeze([...o0.slice(0,3),"signature","ultimate"]),Ci=[{name:"Sunlit Grove",foes:["fern","ashdrift","cinderwing"],hint:"Mark with Water, then cast Electric for a chain hit."},{name:"Phantom Falls",foes:["duskfire","nightveil","wraith"],hint:"Break mist with a free Strike. Use spells after the dodge."},{name:"Eclipse Peak",foes:["umbra","wraith","nightbolt"],hint:"Watch the next attacker. Knock them out to cancel their turn."}],Lc=[{name:"Steam Burst",elements:["Fire","Water"],desc:"Deal 50% extra damage."},{name:"Flashover",elements:["Fire","Smoke"],desc:"Deal 20% more damage. Add 8 base damage to each other foe."},{name:"Shock",elements:["Water","Electric"],desc:"Deal 20% more damage. Chain 16 base damage to one other foe."},{name:"Blackout",elements:["Smoke","Dark"],desc:"Deal 20% more damage. Haze halves their next hit."},{name:"Bloom",elements:["Water","Nature"],desc:"Deal 20% more damage. Heal each ally by 10."}],df=(n,e)=>[n,e].sort().join("/"),a0=new Map(Lc.map(n=>[df(...n.elements),n.name])),l0={ember:["Fire",1.18,"Burn for 6 HP twice.","Phoenix Flare","Fire",1.93,"Burn for 10 HP twice."],brook:["Water",1.16,"Wash burns off all allies.","Spring Surge","Water",1.6,"Heal each ally by 12. Clear all burns."],fern:["Nature",1.23,"Cut the next hit on each ally by 30%.","Wild Rampart","Nature",1.86,"Cut the next hit on each ally by 55%."],voltclaw:["Electric",1.12,"Chain 50% attack to one other foe.","Sky Breaker","Electric",1.58,"Chain 60% attack to both other foes."],ashdrift:["Smoke",1.13,"Haze halves the target\u2019s next hit.","Smoke Screen","Smoke",1.68,"Haze the target and all other rivals without Smoke."],cinderwing:["Smoke",1.08,"Hit one other foe for 40% attack.","Cinderstorm","Fire",1.5,"Hit both others for 50% attack."],duskfire:["Fire",1.36,"Extend an existing burn by one tick.","Obsidian Pyre","Dark",2.01,"Black fire burns for 7 HP twice."],nightveil:["Dark",1.18,"Cut the next spell on each ally by 50%.","Phantom Tide","Dark",1.78,"Cut the next spell on each ally by 80%."],wraith:["Smoke",1,"Dodge the next hit if Wraith is unmarked.","Moon Mirage","Dark",1.65,"Dodge even while marked. Haze the target."],nightbolt:["Dark",1.31,"Knock out a foe to refund 1 focus.","Thunder Hunt","Electric",1.97,"Deal 16 extra to a foe below half HP."],umbra:["Dark",1.19,"Drain up to 10 HP from the target.","Total Eclipse","Dark",1.55,"Drain up to 18 HP. Both others take 45% attack."]},lf={voltclaw:{skill:{mode:"weakest",scale:.5},ultimate:{mode:"all",scale:.6}},cinderwing:{skill:{mode:"weakest",scale:.4},ultimate:{mode:"all",scale:.5}},umbra:{ultimate:{mode:"all",scale:.45}},ashdrift:{ultimate:{mode:"all",status:"Haze",filter:{except:["Smoke"]}}}},Jo=Object.fromEntries(yr.map(n=>{let e=ut[n],t=108/e.power,i=e.traitStat==="HP"?e.traitBonus:0,r=e.traitStat==="Attack"?e.traitBonus:0,s=67+Math.round(.57*(e.hp-i)*t)+i,o=16+Math.round(.5*(e.attack-r)*t)+r,[a,c,l,u,h,f,m]=l0[n],g={attack:{name:"Strike",desc:"Gain 1 focus. Physical hit.",cost:0,element:e.elements[0],power:1,physical:!0},mark:{name:"Mark",desc:"Gain 2 focus. Mark for the next spell to hit 20% harder or trigger a combo.",cost:0,element:e.elements[0],power:.65},skill:{name:n==="umbra"?"Dark Siphon":e.skill,element:a,power:c,desc:l,cost:1,spread:lf[n]?.skill},signature:Ec[n],ultimate:{name:u,desc:m,cost:3,element:h,power:f,spread:lf[n]?.ultimate}};return Object.values(g).forEach(Object.freeze),[n,Object.freeze({hp:s,attack:o,moves:Object.freeze(g)})]}));c0=n=>({...n,teams:n.teams.map(e=>e.map(t=>({...t})))});kn=n=>[0,1,2].filter(e=>n[e].hp),Rc=n=>n.max-n.hp,u0=(n,e)=>kn(n).filter(t=>t!==e).sort((t,i)=>n[t].hp-n[i].hp)[0],uf=n=>kn(n).sort((e,t)=>Rc(n[t])-Rc(n[e]))[0],Cc=n=>n.hp*2<n.max,h0=n=>n==="skill"||n==="ultimate"||n==="signature",f0=30});function mf(n,e,t){let{min:i,max:r}=Math,s=t-e,o=(e+t)/2,a=n/2,c=s>=n*.92,l=[[],[]],u=[],h,f=(m,g,x)=>({x:m,y:g,w:x});if(c){h=i(n*.166,s*.138,86),h=r(44,h);let m=i(h*1.16,n*.194);for(let _=0;_<5;_++)u.push({x:a+m*(_-2),y:o+((_-2)**2*.068-.123)*h});let g=i(n*.444,s*.252,248),x=i(n*.297,s*.185,176),p=i(n*.324,g*.997),d=s-h,y=i(20,Math.max(0,(d-360)*.066)),v=g*.81+h*.5;l[0].push(f(a,o+v+y*.64,g)),l[1].push(f(a,o-.59*h-g*.22-35-y*.2,g));for(let _ of[-1,1])l[0].push(f(a+_*p,t-x*.225-30-y*.22,x)),l[1].push(f(a+_*p,e+.806*x+3+y*.34,x))}else{h=r(44,i(s*.175,n*.095,82));let m=i((s-h-6)/4,h*1.15),g=Math.sqrt(r(0,(h+5)**2-m**2))*.5;for(let _=0;_<5;_++)u.push({x:a+(g?_%2?g:-g:(.13-(_-2)**2*.066)*h),y:o+(_-2)*m});let x=i(n*.5,s*1.48,725),p=i(x*.51,s*.59,264),d=i(x*.365,s*.39,185),y=i(x*.48,r(h*.68+p*.48,x*.39)),v=i(x*.795,x-d*.535);for(let _ of[0,1]){let w=_?1:-1;l[_]=[f(a+w*y,o+p*.24,p),f(a+w*v,o-s*.259+d*.265,d),f(a+w*v,o+s*.236+d*.265,d)]}}return{seats:l,belt:u,tall:c,size:h,width:n,top:e,bottom:t,mid:o}}var gf=nt(()=>{});function p0([n,e]){let t=e.map((i,r)=>'<stop offset="'+r/(e.length-1)+'" stop-color="#'+i+'"/>');return'<linearGradient id="a5-paint-'+n+'" x1="36%" y1="0%" x2="56%" y2="100%">'+t.join("")+"</linearGradient>"}function Ko(n){let e=String(n).toLowerCase();return Object.hasOwn(yf,e)?'<svg class="glyph" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><use href="#a5-icon-'+e+'"/></svg>':""}var Te,kc,xf,_f,q,br,en,hi,yt,yf,vf,bf=nt(()=>{Te="#101c39",kc={gold:["ffffe5","ffe969","ffac24","bc5007"],metal:["fff","d9fff9","73cfff","5983c6"],flame:["ffef4c","ff9d0b","ff4117","be0d36"],heat:["fffdec","fff24e","ffac04"],ruby:["ffbb75","ff574c","eb205d","9f0b4c"],tide:["bfffff","41f6fd","2198ef","2347a5"],foam:["fff","adfff8","39d8ff"],sprout:["f3ff98","b3f52e","51cd28","098261"],fern:["a0f587","43c741","00845c"],flash:["fffde5","fff77b","ffcf13","ff7800"],ash:["fff4e4","ebdffd","a0a3cc","625b92"],shade:["c1adf8","8360cb","3d2f7c","151633"],night:["b0afff","755cef","4c2799","2f1853"],soul:["ffffff","7fffee","3bddff","5570f0"],prism:["ffe4c5","ff8af5","c143f4","7533ac"]};xf=n=>Object.hasOwn(kc,n)?"url(#a5-paint-"+n+") #"+kc[n][1]:n,_f=(n,e,t)=>'fill="'+xf(n)+'" stroke="'+(e?xf(e):"none")+'" stroke-width="'+t+'"',q=(n,e,t,i=3.2)=>'<path d="'+n+'" '+_f(e,t,i)+"/>",br=(n,e,t=2)=>q(n,"none",e,t),en=(n,e,t,i,r,s=3.2)=>'<circle cx="'+n+'" cy="'+e+'" r="'+t+'" '+_f(i,r,s)+"/>",hi=n=>n+'<g transform="translate(64 0) scale(-1 1)">'+n+"</g>",yt=(n,e,t,i="#fff")=>'<g transform="translate('+n+" "+e+") scale("+t/8+')">'+q("M0-8Q1-1 7 0Q1 1 0 8Q-1 1-7 0Q-1-1 0-8Z",i)+"</g>",yf={attack:q("M13 51L9 47L21 34L30 43L17 55Z","night",Te)+br("M12 46L18 51M16 42L22 47","#ffcf5a",2.5)+en(10,54,6.8,"gold",Te)+en(10,54,3,"tide","#643c42",1.5)+q("M17 34L42 9L60 4L55 22L30 47Z","metal",Te)+q("M21 34L43 11L57 7L23 40Z","#fff")+q("M24 40L57 7L50 21L29 44Z","#5380c0")+q("M30 38L57 7L50 21Z","#9ce5ff")+q("M9 30L19 27L24 34L30 40L37 45L34 55L28 48L16 36Z","gold",Te)+br("M13 30L18 30L21 34M31 43L34 46","#fffbd2",2.3)+q("M17 40L18 33L26 31L33 38L31 46L24 47Z","gold","#41243e",2.3)+q("M20 39L25 34L30 39L25 44Z","tide","#304878",1.7)+yt(43,13,7.5),mark:en(32,32,24,"ruby",Te)+en(32,32,18,"metal","#93223e",1.7)+en(32,32,12,"ruby","#5b2241",2)+en(32,32,5,"flash")+br("M20 15Q25 11 34 11M45 48L48 45","#ffecc5",2.5)+[0,90,180,270].map(n=>'<g transform="rotate('+n+' 32 32)">'+q("M27 4L37 4L35 14L32 21L29 14Z","gold",Te,2.8)+q("M29 6L32 6V16Z","#fff")+"</g>").join(""),fire:q("M29 3C30 16 7 23 8 40C8 53 20 61 32 61C48 61 59 48 56 34Q55 27 50 22Q50 32 44 34C50 18 38 8 29 3Z","flame",Te)+q("M32 8C32 19 13 26 12 42C11 30 31 19 29 8Z","#fff399")+q("M33 20C36 30 15 34 18 47C20 57 32 61 41 55Q51 49 50 39Q45 45 39 44C43 32 38 25 33 20Z","heat")+q("M32 37C30 43 24 44 26 51C29 58 40 54 38 48Q36 43 32 37Z","#fffde1")+q("M12 11Q9 14 10 21Q18 17 17 8Z","heat",Te,2.4),water:q("M32 3C24 17 8 26 9 40C9 53 19 61 32 61C46 61 57 52 55 37C54 26 40 15 32 3Z","tide",Te)+q("M32 8C28 17 12 28 13 40C16 33 29 26 32 8Z","#e7fffe")+q("M14 44C22 52 32 50 40 44Q47 39 51 29C55 44 47 56 32 57Q18 56 14 44Z","foam")+q("M18 48C29 56 41 49 49 42Q44 54 32 54Q24 54 18 48Z","#fff")+br("M23 28Q19 32 19 36","#fff",5.6)+en(26,22,2.2,"#fff")+yt(43,39,6),nature:q("M6 59L10 45C1 14 28 11 57 5Q57 63 18 52L11 61Z","sprout",Te)+q("M16 45Q37 25 52 13Q42 60 16 45Z","fern")+q("M13 38C16 17 37 19 52 9Q11 15 13 38Z","#fff6a9")+q("M8 58Q16 33 48 15Q23 36 12 58Z","#fff1a2","#194e44",1.8)+q("M19 37Q18 30 23 25L23 34ZM25 40Q33 38 39 33Q37 40 25 40Z","#fff698")+yt(41,14,6.4),electric:q("M35 4H56L39 24H57L14 61L24 38H6Z","gold",Te,3.8)+q("M36 7H49L29 29H46L20 53L28 35H12Z","flash")+q("M36 7H49L40 10L12 35Z","#fff")+q("M31 30L46 28L22 50Z","#ffffae")+q("M14 11L21 10L17 18L10 21Z","heat",Te,2)+q("M44 48L53 43L51 52L41 56Z","heat",Te,2),smoke:q("M12 48C-1 39 3 24 16 23C17 9 34 3 44 14Q56 12 57 24Q65 35 54 44Q59 58 44 58Q28 57 10 59Q19 56 20 50Z","ash",Te)+q("M9 40Q10 29 20 29C33 30 25 44 20 38C22 45 34 41 32 33C29 20 9 21 9 40Z","#fff")+q("M21 22C23 10 38 10 41 18C46 18 52 18 52 26Q47 19 39 23Q35 13 21 22Z","#fffaf1")+q("M52 39C49 48 39 47 35 42Q31 50 22 49Q26 55 15 57C24 54 33 54 42 55Q55 56 52 45L55 42Z","#68669f")+q("M54 32C56 40 46 47 39 42C29 37 36 23 45 27Q51 30 47 35Q46 30 42 32Q38 37 45 39Q51 39 54 32Z","#fff")+q("M26 51Q39 53 45 48Q45 53 26 51Z","#d1dbff"),dark:q("M36 5Q10 6 6 30C3 48 21 62 37 59Q54 56 60 39C35 51 17 22 36 5Z","shade",Te)+q("M28 9C13 12 5 32 13 43Q9 28 22 20Q24 13 28 9Z","#c1ecff")+q("M26 13C13 36 41 57 56 43C37 49 19 31 26 13Z","soul")+q("M43 5Q44 19 57 21Q44 22 43 35Q41 22 30 21Q41 19 43 5Z","soul",Te,2.6)+yt(43,20,7.5)+yt(54,31,4)+yt(22,46,5.8),ember:hi(q("M31 32C24 19 13 24 4 5Q2 20 12 29L4 25Q7 37 18 40L11 41Q18 51 29 47L36 37Z","flame",Te,3)+q("M7 13Q11 28 26 32L13 24Q16 29 28 38Q17 37 11 32Q18 42 32 42Q27 25 22 24Q13 21 7 13Z","heat"))+q("M26 38Q21 30 29 21L24 13L34 18Q41 16 43 23L37 24C31 32 47 38 33 60C33 53 24 55 22 47Z","flame",Te,2.8)+q("M30 26Q29 35 38 39L33 54L25 43Q30 43 30 26Z","heat")+q("M32 19L37 21L35 23Z",Te)+yt(32,42,7),brook:q("M32 7C18 24 6 28 6 41C6 53 18 60 32 60C45 60 58 55 58 42C58 29 45 25 32 7Z","tide",Te)+hi(q("M31 55Q9 56 5 41Q15 48 17 42Q7 37 4 24Q13 29 22 25L34 38Z","tide",Te,2.5)+q("M7 28Q13 33 21 29L25 44Q11 40 7 28Z","foam")+q("M11 47Q22 51 29 46L30 53Q17 54 11 47Z","#caffff"))+q("M25 11H39V22H49V35H39V46H25V35H15V22H25Z","foam","#124680",3)+q("M28 14H36V25H46V30H18V25H28Z","#fff")+yt(20,14,6,"#e8fff8"),fern:q("M6 15L32 4L58 15Q56 47 32 61Q8 47 6 15Z","gold",Te,3.8)+q("M12 18L32 10L52 18Q48 44 32 54Q16 44 12 18Z","fern","#503736",2.8)+q("M32 12L50 20Q45 42 32 53Z","#116959")+q("M32 47Q22 39 19 39L15 25Q25 26 28 35Q20 24 32 14Q44 24 36 35Q39 26 49 25L45 39Q42 39 32 47Z","sprout","#154f42",2.5)+q("M32 15Q30 26 32 43Q22 25 32 15Z","#fffcc2")+hi(q("M16 27Q19 36 30 40Q25 32 16 27Z","#cfff69"))+br("M9 16L30 7M55 16L53 27","#fff7d0",2.4)+yt(16,14,6),voltclaw:q("M14 37C2 39 0 19 13 18C13 0 35 0 41 12Q56 9 56 24Q64 34 53 40L18 40Z","shade",Te)+q("M7 27Q7 19 17 21C14 10 33 2 39 16Q22 11 23 26Q14 27 12 35Z","metal")+q("M25 11L46 8L35 25L59 18L45 32L55 36L41 55L42 42L34 42L18 61L23 42L5 50L15 30L21 34L17 39L27 34L17 31Z","gold",Te,3)+q("M29 14L40 12L30 29L47 24L27 43L25 38L33 32L22 29Z","flash")+q("M29 15L35 14L27 29L22 29Z","#fff")+yt(33,31,8),ashdrift:q("M3 31C18 6 46 6 61 31Q31 63 3 31Z","ash",Te)+en(32,29,15,"shade",Te,2.5)+en(32,29,8,"#2c2043")+q("M8 28Q28 14 54 25Q28 5 8 28Z","#fff3cf")+yt(27,23,6.5)+q("M5 53Q8 46 20 45L7 40Q20 40 26 35Q32 30 38 33Q56 33 59 19C64 43 45 37 42 44L56 44Q52 49 43 50Q39 58 26 55Q13 51 5 53Z","ash",Te,3)+q("M16 41Q28 41 34 36Q43 38 53 33Q50 39 36 40Q27 44 16 41Z","#fff")+q("M16 48Q37 50 46 45Q39 53 16 48Z","#f7eefe"),cinderwing:q("M4 42Q4 22 38 7L31 20L60 4L51 31L46 26L41 44Q36 61 19 60C9 59 3 52 4 42Z","flame",Te)+q("M9 36L29 17L24 30L55 11L35 40L13 52Z","heat")+q("M12 31L25 28L36 35L34 48L24 56L12 53L7 42Z","shade","#712136",2.5)+q("M9 43L13 33L24 30L19 39Z","ruby")+q("M24 31L33 36L28 43L21 39Z","#ffc255")+q("M8 43L18 40L23 53L13 52Z","#6d2745")+br("M9 43L19 39L23 30M19 39L27 44L24 54M27 44L34 41","#ff9734",2.3)+q("M45 49L60 31L53 52L43 57Z","flame",Te,2.6)+q("M7 17L22 6L10 24L5 24Z","heat",Te,2.5)+yt(26,30,6),duskfire:q("M15 50C4 42 3 28 11 16Q12 25 19 28Q14 13 36 3Q31 9 40 18Q47 25 43 34Q51 29 51 16C66 37 52 55 40 56Z","ruby",Te,3.6)+q("M17 45Q9 38 11 26Q15 34 26 36Q16 23 31 12C26 24 43 26 38 40Q48 38 54 28Q55 41 44 49Z","heat")+q("M17 43L32 20L47 43L43 53L32 61L20 54Z","shade",Te,2.8)+q("M32 23L32 45L18 43Z","prism")+q("M32 23L46 43L32 46Z","#3e214f")+q("M20 45L32 46L33 58Z","#5e3479")+q("M32 23L31 42L27 43Z","#ffbac3")+yt(28,32,6),nightveil:q("M8 15L32 6L56 15Q56 46 32 60Q8 46 8 15Z","soul",Te,3.5)+q("M14 18L32 12L50 18Q48 43 32 54Q16 43 14 18Z","night","#274579",2.5)+q("M32 14L49 19Q46 41 32 52Z","#251e4e")+q("M30 45C21 42 14 36 21 24Q21 31 26 32Q24 21 36 16Q33 21 39 26Q44 33 39 38Q44 38 44 30Q48 42 30 45Z","soul")+q("M32 23Q32 27 29 32Q27 37 33 41Q38 34 32 23Z","#fff")+hi(q("M17 49C6 44 2 35 4 26L14 33L10 35Q12 42 17 49Z","soul",Te,2.5))+yt(15,17,6),wraith:q("M41 6C18 2 3 18 4 35Q8 62 40 58C53 55 61 41 59 30Q43 47 30 32Q20 18 41 6Z","night",Te)+q("M31 8C10 14 19 34 27 36C6 32 9 13 31 8Z","soul")+q("M54 9Q56 15 62 16Q56 17 54 26Q52 17 46 16Q53 14 54 9Z","prism",Te,2)+q("M35 13Q37 23 54 27C58 36 50 49 40 50L34 57L28 50Q11 46 14 26Q28 26 35 13Z","shade",Te,2.8)+q("M35 17Q30 29 18 30Q30 29 34 40Q38 29 51 28Q38 26 35 17Z","prism")+q("M17 30Q25 31 32 38L30 42Q21 43 17 30ZM51 30Q40 31 36 38L38 42Q46 43 51 30Z","soul",Te,1.8)+yt(35,26,6),nightbolt:hi(q("M28 20Q14 18 4 9C6 31 12 36 19 36L9 37Q12 45 24 48L36 35Z","night",Te)+q("M7 15Q13 25 29 25L30 34Q16 31 7 15Z","prism")+q("M10 25Q20 34 29 34L28 40Q14 34 10 25Z","#a387ff"))+q("M32 5L49 4L36 25L47 23L20 61L26 37L17 39Z","flash",Te,3.4)+q("M33 7L44 6L27 29L21 35Z","#fff")+q("M27 48L32 34L41 28Z","#fffabd")+yt(33,21,6),umbra:q("M32 2L40 13L53 10L51 25L62 32L51 40L53 53L40 51L32 62L24 51L11 53L13 40L2 32L13 25L11 10L24 13Z","flash",Te,3)+en(32,32,21,"gold","#ae4c2e",1.5)+en(32,32,18.5,"prism","#fff3ad",2.3)+en(34,30,16,"#2a154b")+q("M18 31Q24 10 43 18Q31 12 24 19Q19 22 18 31Z","#f3c4ff")+q("M15 34Q23 56 46 47Q22 62 15 34Z","#fff3b2")+q("M32 21L38 31L32 42L26 31Z","prism","#fdf3b4",1.8)+q("M32 23L32 33L27 31Z","#fff9df")+yt(18,46,8)+yt(45,16,5),"sig-ember":q("M20 38Q18 25 5 11Q17 11 24 21L22 4L38 3L36 22Q44 12 59 10Q46 24 44 38Z","flame",Te)+q("M27 33Q23 24 16 18L30 26L28 7L34 6L32 27L48 18Q39 27 38 35Z","heat")+q("M20 31Q32 27 44 31Q47 44 61 55Q34 64 3 55Q15 45 20 31Z","shade",Te)+q("M21 35L9 54L22 46L18 55L32 42L37 56L56 54L42 34Z","#612449")+q("M20 31Q33 27 44 31L49 44L38 38L32 57L26 37L15 44Z","flame","#7f1a39",2)+q("M20 32Q31 28 44 32L35 35L32 47L29 35Z","#fff899")+hi(en(8,28,3.8,"heat",Te,2)),"sig-brook":q("M15 43C-2 43 0 19 15 20C21 0 47 4 49 20C63 21 65 43 49 43Z","tide",Te)+q("M8 32Q7 22 19 23Q24 5 41 14Q26 13 23 27Q11 25 8 32Z","#fff")+[14,32,50].map(n=>'<g transform="translate('+n+" "+(n===32?3:0)+')">'+q("M0 42Q-11 54 0 57Q11 55 0 42Z","foam",Te,2.6)+"</g>").join("")+q("M25 5H39V16H50V30H39V41H25V30H14V16H25Z","fern","#073c52",3.4)+q("M28 8H36V19H47V25H36V37H28V25H17V19H28Z","#eefff6"),"sig-fern":q("M32 4L45 17L61 9L55 28L61 29L49 42L54 45L32 61L10 45L15 42L3 29L9 28L3 9L19 17Z","sprout",Te)+hi(q("M7 14L21 20L22 30L12 27ZM8 31L22 30L24 42L17 40Z","#fffbbe"))+q("M13 24L32 12L51 24Q48 48 32 58Q16 48 13 24Z","fern","#123341",3)+q("M32 15L48 25Q46 44 32 54Z","#17574f")+q("M32 12L44 40L32 35L20 40Z","gold","#15403f",2.6)+q("M32 15V31L23 36Z","#fffbd3")+yt(32,44,5),"sig-voltclaw":en(32,32,22,"night",Te)+hi(q("M20 5L3 36L13 34L9 54L25 25L15 28Z","gold",Te,3)+q("M17 14L7 33L14 32L19 29L11 31Z","#fffdeb"))+q("M32 11L38 25L53 26L41 36L45 51L32 43L19 51L23 36L11 26L26 25Z","flash",Te,3)+q("M32 15L35 29L47 28L32 34L18 28L28 28Z","#ffffd2")+yt(32,32,7)+en(32,56,3.6,"flash",Te,2),"sig-ashdrift":q("M9 39C0 30 4 17 16 17C17 2 40 0 45 11C58 8 66 26 55 35Q65 47 50 49L13 49Q-2 47 9 39Z","ash",Te)+q("M7 30Q8 18 20 21Q21 5 39 10Q23 10 24 25Q12 21 7 30Z","#fff")+q("M20 44C2 34 14 13 32 13C53 13 60 37 44 44V53Q44 56 40 56H36V60H28V56H24Q20 56 20 53Z","sprout",Te)+hi(q("M17 29L29 33Q29 42 22 41Q15 41 17 29Z","#332151"))+q("M32 37L36 45H28Z","#332151")+br("M27 51V56M37 51V56",Te,2.8)+q("M18 26Q22 15 40 18Q25 19 18 26Z","#ffffce"),"sig-cinderwing":q("M3 37Q6 12 42 3L24 18L30 18Z","flame",Te)+q("M26 61Q52 60 61 22L45 40L46 34Z","flame",Te)+q("M5 59Q9 29 34 16L31 25L59 5Q48 46 5 59Z","flame",Te,3.5)+q("M8 55L26 32L25 38L54 13Q34 46 8 55Z","heat")+q("M7 29Q14 15 32 9L18 21L21 21ZM34 57Q49 51 55 33L43 48L43 43Z","#fff581")+yt(34,32,8),"sig-duskfire":q("M32 3L40 19L56 9L50 25L62 29L49 37L56 55L39 48L32 61L24 48L7 55L14 38L2 30L15 25L8 9L24 19Z","ruby",Te,3)+q("M32 10L37 26L50 16L44 29L55 31L42 35L50 48L35 41L32 56L28 41L14 49L22 35L9 31L21 28L14 16L28 25Z","heat")+q("M32 17L47 32L32 49L17 32Z","night","#761637",3)+q("M32 19L31 34L19 32ZM44 32L34 35L32 46Z","prism")+q("M32 15L36 28L49 32L35 35L32 49L29 35L15 32L28 29Z","#fff5a2")+yt(32,32,9),"sig-nightveil":q("M4 48Q19 45 22 34L6 35L20 24L11 13L34 17L47 5L46 20L51 27L61 28L58 42L51 46L40 42L25 57L27 48Z","night",Te)+q("M23 30L35 21L44 12L41 24L29 33L34 34L12 47L26 34Z","soul")+q("M32 46L39 27L44 21L50 30L58 30L56 40L50 43L40 38Z","#231744")+q("M31 27L47 29Q46 43 31 27Z","#84fff7")+q("M56 32L51 33L55 36Z","#a1fff9")+q("M4 17L23 6L35 10L20 12ZM8 59L28 45L22 55Z","soul",Te,2.5)+yt(42,31,5),"sig-wraith":[0,60,120,180,240,300].map(n=>'<g transform="rotate('+n+' 32 32)">'+q("M32 3L38 11L36 15L42 12L42 18L36 23L36 33H28V23L22 18L22 12L28 15L26 11Z","soul",Te,2.7)+q("M32 5L32 27L29 21L25 16L32 19L29 11Z","#f6ffff")+"</g>").join("")+q("M32 18L44 25V39L32 46L20 39V25Z","tide","#1e3d72",3)+q("M32 20L36 29L43 32L36 35L32 44L28 35L21 32L28 29Z","#fff"),"sig-nightbolt":q("M4 15L39 14L29 24L58 24L23 50L29 41L6 48L15 32L3 33L13 26Z","night",Te)+q("M7 18L33 17L18 23ZM8 31L22 26L18 32ZM10 44L27 34L25 39Z","#ce98ff")+q("M24 6L61 30L20 58L31 39L10 41L29 24L41 27Z","flash",Te,3.5)+q("M30 12L57 30L43 34L20 37L31 27L48 32Z","#fffbde")+q("M46 35L27 51L36 37Z","#ff9421")+yt(50,31,7),"sig-umbra":hi(q("M29 55Q6 51 4 24L13 32Q11 15 24 4Q20 24 31 28Z","prism",Te)+q("M8 31L18 39Q10 21 21 11Q16 32 28 39L28 52Z","#6037ae"))+q("M32 29C14 5 1 31 32 52C63 31 50 5 32 29Z","ruby",Te,3)+q("M17 30Q18 19 28 26Q20 24 17 30Z","#fff0ce")+q("M17 8L27 12L32 3L37 12L47 8L42 19H22Z","gold",Te,2.7)+q("M21 49L32 55L43 49L32 61Z","gold",Te,2.6)+yt(32,33,8,"#fff6d6")},vf='<svg aria-hidden="true" focusable="false" width="0" height="0" style="position:absolute;width:0;height:0;pointer-events:none"><defs>'+Object.entries(kc).map(p0).join("")+Object.entries(yf).map(([n,e])=>'<g id="a5-icon-'+n+'" stroke-linecap="round" stroke-linejoin="round">'+e+"</g>").join("")+"</defs></svg>"});function Cs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]).toLowerCase()}function $e(n,e,t){return Math.max(e,Math.min(t,n))}function Ru(n,e){return(n%e+e)%e}function m0(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function g0(n,e,t){return n!==e?(t-n)/(e-n):0}function ao(n,e,t){return(1-t)*n+t*e}function x0(n,e,t,i){return ao(n,e,1-Math.exp(-t*i))}function _0(n,e=1){return e-Math.abs(Ru(n,e*2)-e)}function y0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function v0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function b0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function M0(n,e){return n+Math.random()*(e-n)}function S0(n){return n*(.5-Math.random())}function w0(n){n!==void 0&&(Mf=n);let e=Mf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function T0(n){return n*oo}function A0(n){return n*gs}function E0(n){return(n&n-1)===0&&n!==0}function C0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function R0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function L0(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),u=o((e+i)/2),h=s((e-i)/2),f=o((e-i)/2),m=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*u,c*h,c*f,a*l);break;case"YZY":n.set(c*f,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*f,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*m,a*l);break;case"YXY":n.set(c*m,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*m,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ds(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function tn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function Pu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ho(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ed(){let n=ho("canvas");return n.style.display="block",n}function xs(n){n in wf||(wf[n]=!0,console.warn(n))}function Cd(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function P0(){let n={enabled:!0,workingColorSpace:Rr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ht&&(r.r=Di(r.r),r.g=Di(r.g),r.b=Di(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ht&&(r.r=ps(r.r),r.g=ps(r.g),r.b=ps(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Oi?co:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return xs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return xs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Rr]:{primaries:e,whitePoint:i,transfer:co,toXYZ:Tf,fromXYZ:Af,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:Tf,fromXYZ:Af,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),n}function Di(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ps(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function Nc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?wa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Bc(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Sr.fromArray(n,s);let a=r.x*Math.abs(Sr.x)+r.y*Math.abs(Sr.y)+r.z*Math.abs(Sr.z),c=e.dot(Sr),l=t.dot(Sr),u=i.dot(Sr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}function $c(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function W0(n,e,t,i,r,s,o,a){let c;if(e.side===rn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Ui,a),c===null)return null;da.copy(a),da.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(da);return l<t.near||l>t.far?null:{distance:l,point:da.clone(),object:n}}function pa(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,ca),n.getVertexPosition(c,ua),n.getVertexPosition(l,ha);let u=W0(n,e,t,i,ca,ua,ha,Ff);if(u){let h=new O;er.getBarycoord(Ff,ca,ua,ha,h),r&&(u.uv=er.getInterpolatedAttribute(r,a,c,l,h,new st)),s&&(u.uv1=er.getInterpolatedAttribute(s,a,c,l,h,new st)),o&&(u.normal=er.getInterpolatedAttribute(o,a,c,l,h,new O),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new O,materialIndex:0};er.getNormal(ca,ua,ha,f.normal),u.face=f,u.barycoord=h}return u}function Dr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Qt(n){let e={};for(let t=0;t<n.length;t++){let i=Dr(n[t]);for(let r in i)e[r]=i[r]}return e}function X0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Iu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}function ku(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let f=(o-s)/l-(a-s)/(l+u)+(a-o)/u,m=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,m*=u,r(o,a,f,m)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}function K0(n,e){let t=1-n;return t*t*t*e}function j0(n,e){let t=1-n;return 3*t*t*n*e}function eg(n,e){return 3*(1-n)*n*n*e}function tg(n,e){return n*n*n*e}function ru(n,e,t,i,r){return K0(n,e)+j0(n,t)+eg(n,i)+tg(n,r)}function xa(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ng(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Nu(n,e,t,i){let r=hg(i);switch(t){case Mu:return n*e;case wu:return n*e/r.components*r.byteLength;case tl:return n*e/r.components*r.byteLength;case Tu:return n*e*2/r.components*r.byteLength;case nl:return n*e*2/r.components*r.byteLength;case Su:return n*e*3/r.components*r.byteLength;case Fn:return n*e*4/r.components*r.byteLength;case il:return n*e*4/r.components*r.byteLength;case Eo:case Co:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ro:case Lo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sl:case al:return Math.max(n,16)*Math.max(e,8)/4;case rl:case ol:return Math.max(n,8)*Math.max(e,8)/2;case ll:case cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case dl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case pl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ml:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case gl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case xl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case _l:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case yl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case vl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case bl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Sl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case wl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Tl:case Al:case El:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Cl:case Rl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ll:case Pl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hg(n){switch(n){case mi:case _u:return{byteLength:1,components:1};case ws:case yu:case Ts:return{byteLength:2,components:1};case ja:case el:return{byteLength:2,components:4};case ar:case Ka:case gi:return{byteLength:4,components:1};case vu:case bu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}var zf,hu,Vf,fu,Hf,di,Ui,rn,ft,ti,Er,du,pu,mu,Gf,nr,Wf,Xf,qf,Zf,Yf,Qf,Jf,$f,ya,va,Kf,jf,ed,td,nd,id,rd,sd,od,Ha,Ga,Wa,Cr,Xa,qa,Za,Ya,gu,ad,ld,Bi,cd,ud,hd,fd,dd,pd,md,xu,Ir,kr,Qa,Ja,To,ba,tr,Ma,Un,gd,Ao,Kn,$a,pi,mi,_u,yu,ws,Ka,ar,gi,Ts,ja,el,As,vu,bu,Mu,Su,Fn,ms,Es,wu,tl,Tu,nl,il,Eo,Co,Ro,Lo,rl,sl,ol,al,ll,cl,ul,hl,fl,dl,pl,ml,gl,xl,_l,yl,vl,bl,Ml,Sl,wl,Tl,Al,El,Cl,Rl,Ll,Pl,lo,Sa,_a,su,ou,au,xd,_d,Au,yd,Oi,wn,Rr,co,ht,Ar,lu,vd,bd,Md,Eu,Sd,wd,Td,Ad,cu,Cu,$n,uo,Ni,Zt,Mf,oo,gs,Lu,st,Fi,O,Dc,Sf,Qe,Uc,wf,Tf,Af,rt,ts,wa,I0,_s,k0,Fc,Tn,Tt,Ta,Nn,fo,Aa,ir,Ri,Yn,jo,ns,is,rs,Yi,Qi,Mr,no,ea,ta,Sr,D0,io,Oc,ys,Li,zc,na,Ji,Vc,ia,Hc,Ea,Pt,ss,Qn,U0,N0,$i,ra,Mn,Ef,Cf,jn,po,F0,Rf,os,Pi,sa,ro,B0,O0,Lf,Pf,If,kf,z0,as,Gc,Wt,Jn,Ii,Wc,ki,ls,cs,Df,Xc,qc,Zc,Yc,Qc,Jc,er,Rd,Ki,oa,se,Yt,V0,rr,ei,Bt,aa,H0,Ot,mo,go,et,G0,Dn,Kc,us,Sn,so,Gt,At,Uf,wr,la,Nf,ca,ua,ha,jc,fa,Ff,da,it,vs,Ld,q0,Z0,nn,xo,ji,Bf,Of,pn,hs,fs,Ca,_o,Ra,Ut,Y0,bs,yo,eu,Q0,J0,fi,Tr,$0,ma,vo,bo,Mo,So,ga,tu,nu,iu,zt,Ms,Lr,Xt,La,Pa,Pr,Ia,ka,Da,An,sr,Ua,Na,Fa,wo,or,Ba,Oa,Pd,za,Ss,Va,Du,ig,Uu,rg,sg,og,ag,lg,cg,ug,uu,vt,O2,Fu=nt(()=>{zf=0,hu=1,Vf=2,fu=1,Hf=2,di=3,Ui=0,rn=1,ft=2,ti=0,Er=1,du=2,pu=3,mu=4,Gf=5,nr=100,Wf=101,Xf=102,qf=103,Zf=104,Yf=200,Qf=201,Jf=202,$f=203,ya=204,va=205,Kf=206,jf=207,ed=208,td=209,nd=210,id=211,rd=212,sd=213,od=214,Ha=0,Ga=1,Wa=2,Cr=3,Xa=4,qa=5,Za=6,Ya=7,gu=0,ad=1,ld=2,Bi=0,cd=1,ud=2,hd=3,fd=4,dd=5,pd=6,md=7,xu=300,Ir=301,kr=302,Qa=303,Ja=304,To=306,ba=1e3,tr=1001,Ma=1002,Un=1003,gd=1004,Ao=1005,Kn=1006,$a=1007,pi=1008,mi=1009,_u=1010,yu=1011,ws=1012,Ka=1013,ar=1014,gi=1015,Ts=1016,ja=1017,el=1018,As=1020,vu=35902,bu=35899,Mu=1021,Su=1022,Fn=1023,ms=1026,Es=1027,wu=1028,tl=1029,Tu=1030,nl=1031,il=1033,Eo=33776,Co=33777,Ro=33778,Lo=33779,rl=35840,sl=35841,ol=35842,al=35843,ll=36196,cl=37492,ul=37496,hl=37808,fl=37809,dl=37810,pl=37811,ml=37812,gl=37813,xl=37814,_l=37815,yl=37816,vl=37817,bl=37818,Ml=37819,Sl=37820,wl=37821,Tl=36492,Al=36494,El=36495,Cl=36283,Rl=36284,Ll=36285,Pl=36286,lo=2300,Sa=2301,_a=2302,su=2400,ou=2401,au=2402,xd=3200,_d=3201,Au=0,yd=1,Oi="",wn="srgb",Rr="srgb-linear",co="linear",ht="srgb",Ar=7680,lu=519,vd=512,bd=513,Md=514,Eu=515,Sd=516,wd=517,Td=518,Ad=519,cu=35044,Cu="300 es",$n=2e3,uo=2001,Ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mf=1234567,oo=Math.PI/180,gs=180/Math.PI;Lu={DEG2RAD:oo,RAD2DEG:gs,generateUUID:Cs,clamp:$e,euclideanModulo:Ru,mapLinear:m0,inverseLerp:g0,lerp:ao,damp:x0,pingpong:_0,smoothstep:y0,smootherstep:v0,randInt:b0,randFloat:M0,randFloatSpread:S0,seededRandom:w0,degToRad:T0,radToDeg:A0,isPowerOfTwo:E0,ceilPowerOfTwo:C0,floorPowerOfTwo:R0,setQuaternionFromProperEuler:L0,normalize:tn,denormalize:ds},st=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],h=i[r+3],f=s[o+0],m=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=x;return}if(h!==x||c!==f||l!==m||u!==g){let p=1-a,d=c*f+l*m+u*g+h*x,y=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let w=Math.sqrt(v),A=Math.atan2(w,d*y);p=Math.sin(p*A)/w,a=Math.sin(a*A)/w}let _=a*y;if(c=c*p+f*_,l=l*p+m*_,u=u*p+g*_,h=h*p+x*_,p===1-a){let w=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=w,l*=w,u*=w,h*=w}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],h=s[o],f=s[o+1],m=s[o+2],g=s[o+3];return e[t]=a*g+u*h+c*m-l*f,e[t+1]=c*g+u*f+l*h-a*m,e[t+2]=l*g+u*m+a*f-c*h,e[t+3]=u*g-a*h-c*f-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),h=a(s/2),f=c(i/2),m=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=f*u*h+l*m*g,this._y=l*m*h-f*u*g,this._z=l*u*g+f*m*h,this._w=l*u*h-f*m*g;break;case"YXZ":this._x=f*u*h+l*m*g,this._y=l*m*h-f*u*g,this._z=l*u*g-f*m*h,this._w=l*u*h+f*m*g;break;case"ZXY":this._x=f*u*h-l*m*g,this._y=l*m*h+f*u*g,this._z=l*u*g+f*m*h,this._w=l*u*h-f*m*g;break;case"ZYX":this._x=f*u*h-l*m*g,this._y=l*m*h+f*u*g,this._z=l*u*g-f*m*h,this._w=l*u*h+f*m*g;break;case"YZX":this._x=f*u*h+l*m*g,this._y=l*m*h+f*u*g,this._z=l*u*g-f*m*h,this._w=l*u*h-f*m*g;break;case"XZY":this._x=f*u*h-l*m*g,this._y=l*m*h-f*u*g,this._z=l*u*g+f*m*h,this._w=l*u*h+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-c)*m,this._y=(s-l)*m,this._z=(o-r)*m}else if(i>a&&i>h){let m=2*Math.sqrt(1+i-a-h);this._w=(u-c)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+l)/m}else if(a>h){let m=2*Math.sqrt(1+a-i-h);this._w=(s-l)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+h-i-a);this._w=(o-r)/m,this._x=(s+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Dc.copy(this).projectOnVector(e),this.sub(Dc)}reflect(e){return this.sub(Dc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dc=new O,Sf=new Fi,Qe=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],m=i[5],g=i[8],x=r[0],p=r[3],d=r[6],y=r[1],v=r[4],_=r[7],w=r[2],A=r[5],L=r[8];return s[0]=o*x+a*y+c*w,s[3]=o*p+a*v+c*A,s[6]=o*d+a*_+c*L,s[1]=l*x+u*y+h*w,s[4]=l*p+u*v+h*A,s[7]=l*d+u*_+h*L,s[2]=f*x+m*y+g*w,s[5]=f*p+m*v+g*A,s[8]=f*d+m*_+g*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*s,m=l*s-o*c,g=t*h+i*f+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(r*l-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=f*x,e[4]=(u*t-r*c)*x,e[5]=(r*s-a*t)*x,e[6]=m*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Uc.makeScale(e,t)),this}rotate(e){return this.premultiply(Uc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Uc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Uc=new Qe;wf={};Tf=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Af=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);rt=P0();wa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ts===void 0&&(ts=ho("canvas")),ts.width=e.width,ts.height=e.height;let r=ts.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ts}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ho("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Di(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Di(t[i]/255)*255):t[i]=Di(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},I0=0,_s=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Cs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Nc(r[o].image)):s.push(Nc(r[o]))}else s=Nc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};k0=0,Fc=new O,Tn=class n extends Ni{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=tr,r=tr,s=Kn,o=pi,a=Fn,c=mi,l=n.DEFAULT_ANISOTROPY,u=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Cs(),this.name="",this.source=new _s(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fc).x}get height(){return this.source.getSize(Fc).y}get depth(){return this.source.getSize(Fc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ba:e.x=e.x-Math.floor(e.x);break;case tr:e.x=e.x<0?0:1;break;case Ma:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ba:e.y=e.y-Math.floor(e.y);break;case tr:e.y=e.y<0?0:1;break;case Ma:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=xu;Tn.DEFAULT_ANISOTROPY=1;Tt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],m=c[5],g=c[9],x=c[2],p=c[6],d=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,_=(m+1)/2,w=(d+1)/2,A=(u+f)/4,L=(h+x)/4,R=(g+p)/4;return v>_&&v>w?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=A/i,s=L/i):_>w?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=A/r,s=R/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=L/s,r=R/s),this.set(i,r,s,t),this}let y=Math.sqrt((p-g)*(p-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(h-x)/y,this.z=(f-u)/y,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ta=class extends Ni{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new Tn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new _s(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends Ta{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},fo=class extends Tn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Un,this.minFilter=Un,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Aa=class extends Tn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Un,this.minFilter=Un,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ir=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Yn):Yn.fromBufferAttribute(s,o),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jo.copy(i.boundingBox)),jo.applyMatrix4(e.matrixWorld),this.union(jo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(no),ea.subVectors(this.max,no),ns.subVectors(e.a,no),is.subVectors(e.b,no),rs.subVectors(e.c,no),Yi.subVectors(is,ns),Qi.subVectors(rs,is),Mr.subVectors(ns,rs);let t=[0,-Yi.z,Yi.y,0,-Qi.z,Qi.y,0,-Mr.z,Mr.y,Yi.z,0,-Yi.x,Qi.z,0,-Qi.x,Mr.z,0,-Mr.x,-Yi.y,Yi.x,0,-Qi.y,Qi.x,0,-Mr.y,Mr.x,0];return!Bc(t,ns,is,rs,ea)||(t=[1,0,0,0,1,0,0,0,1],!Bc(t,ns,is,rs,ea))?!1:(ta.crossVectors(Yi,Qi),t=[ta.x,ta.y,ta.z],Bc(t,ns,is,rs,ea))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ri=[new O,new O,new O,new O,new O,new O,new O,new O],Yn=new O,jo=new ir,ns=new O,is=new O,rs=new O,Yi=new O,Qi=new O,Mr=new O,no=new O,ea=new O,ta=new O,Sr=new O;D0=new ir,io=new O,Oc=new O,ys=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):D0.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;io.subVectors(e,this.center);let t=io.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(io,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(io.copy(e.center).add(Oc)),this.expandByPoint(io.copy(e.center).sub(Oc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Li=new O,zc=new O,na=new O,Ji=new O,Vc=new O,ia=new O,Hc=new O,Ea=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,t),Li.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){zc.copy(e).add(t).multiplyScalar(.5),na.copy(t).sub(e).normalize(),Ji.copy(this.origin).sub(zc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(na),a=Ji.dot(this.direction),c=-Ji.dot(na),l=Ji.lengthSq(),u=Math.abs(1-o*o),h,f,m,g;if(u>0)if(h=o*c-a,f=o*a-c,g=s*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,m=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=s,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-c),s),m=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-s,-c),s),m=f*(f+2*c)+l):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-c),s),m=-h*h+f*(f+2*c)+l);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(zc).addScaledVector(na,f),m}intersectSphere(e,t){Li.subVectors(e.center,this.origin);let i=Li.dot(this.direction),r=Li.dot(Li)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,t,i,r,s){Vc.subVectors(t,e),ia.subVectors(i,e),Hc.crossVectors(Vc,ia);let o=this.direction.dot(Hc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ji.subVectors(this.origin,e);let c=a*this.direction.dot(ia.crossVectors(Ji,ia));if(c<0)return null;let l=a*this.direction.dot(Vc.cross(Ji));if(l<0||c+l>o)return null;let u=-a*Ji.dot(Hc);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pt=class n{constructor(e,t,i,r,s,o,a,c,l,u,h,f,m,g,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,h,f,m,g,x,p)}set(e,t,i,r,s,o,a,c,l,u,h,f,m,g,x,p){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=h,d[14]=f,d[3]=m,d[7]=g,d[11]=x,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/ss.setFromMatrixColumn(e,0).length(),s=1/ss.setFromMatrixColumn(e,1).length(),o=1/ss.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,m=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=m+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+m*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,m=c*h,g=l*u,x=l*h;t[0]=f+x*a,t[4]=g*a-m,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=m*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,m=c*h,g=l*u,x=l*h;t[0]=f-x*a,t[4]=-o*h,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,m=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=g*l-m,t[8]=f*l+x,t[1]=c*h,t[5]=x*l+f,t[9]=m*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,m=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-f*h,t[8]=g*h+m,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=m*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*c,m=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+x,t[5]=o*u,t[9]=m*h-g,t[2]=g*h-m,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(U0,e,N0)}lookAt(e,t,i){let r=this.elements;return Mn.subVectors(e,t),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),$i.crossVectors(i,Mn),$i.lengthSq()===0&&(Math.abs(i.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),$i.crossVectors(i,Mn)),$i.normalize(),ra.crossVectors(Mn,$i),r[0]=$i.x,r[4]=ra.x,r[8]=Mn.x,r[1]=$i.y,r[5]=ra.y,r[9]=Mn.y,r[2]=$i.z,r[6]=ra.z,r[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],m=i[13],g=i[2],x=i[6],p=i[10],d=i[14],y=i[3],v=i[7],_=i[11],w=i[15],A=r[0],L=r[4],R=r[8],b=r[12],M=r[1],E=r[5],C=r[9],k=r[13],F=r[2],B=r[6],I=r[10],z=r[14],D=r[3],H=r[7],U=r[11],Y=r[15];return s[0]=o*A+a*M+c*F+l*D,s[4]=o*L+a*E+c*B+l*H,s[8]=o*R+a*C+c*I+l*U,s[12]=o*b+a*k+c*z+l*Y,s[1]=u*A+h*M+f*F+m*D,s[5]=u*L+h*E+f*B+m*H,s[9]=u*R+h*C+f*I+m*U,s[13]=u*b+h*k+f*z+m*Y,s[2]=g*A+x*M+p*F+d*D,s[6]=g*L+x*E+p*B+d*H,s[10]=g*R+x*C+p*I+d*U,s[14]=g*b+x*k+p*z+d*Y,s[3]=y*A+v*M+_*F+w*D,s[7]=y*L+v*E+_*B+w*H,s[11]=y*R+v*C+_*I+w*U,s[15]=y*b+v*k+_*z+w*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],m=e[14],g=e[3],x=e[7],p=e[11],d=e[15];return g*(+s*c*h-r*l*h-s*a*f+i*l*f+r*a*m-i*c*m)+x*(+t*c*m-t*l*f+s*o*f-r*o*m+r*l*u-s*c*u)+p*(+t*l*h-t*a*m-s*o*h+i*o*m+s*a*u-i*l*u)+d*(-r*a*u-t*c*h+t*a*f+r*o*h-i*o*f+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],m=e[11],g=e[12],x=e[13],p=e[14],d=e[15],y=h*p*l-x*f*l+x*c*m-a*p*m-h*c*d+a*f*d,v=g*f*l-u*p*l-g*c*m+o*p*m+u*c*d-o*f*d,_=u*x*l-g*h*l+g*a*m-o*x*m-u*a*d+o*h*d,w=g*h*c-u*x*c-g*a*f+o*x*f+u*a*p-o*h*p,A=t*y+i*v+r*_+s*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/A;return e[0]=y*L,e[1]=(x*f*s-h*p*s-x*r*m+i*p*m+h*r*d-i*f*d)*L,e[2]=(a*p*s-x*c*s+x*r*l-i*p*l-a*r*d+i*c*d)*L,e[3]=(h*c*s-a*f*s-h*r*l+i*f*l+a*r*m-i*c*m)*L,e[4]=v*L,e[5]=(u*p*s-g*f*s+g*r*m-t*p*m-u*r*d+t*f*d)*L,e[6]=(g*c*s-o*p*s-g*r*l+t*p*l+o*r*d-t*c*d)*L,e[7]=(o*f*s-u*c*s+u*r*l-t*f*l-o*r*m+t*c*m)*L,e[8]=_*L,e[9]=(g*h*s-u*x*s-g*i*m+t*x*m+u*i*d-t*h*d)*L,e[10]=(o*x*s-g*a*s+g*i*l-t*x*l-o*i*d+t*a*d)*L,e[11]=(u*a*s-o*h*s-u*i*l+t*h*l+o*i*m-t*a*m)*L,e[12]=w*L,e[13]=(u*x*r-g*h*r+g*i*f-t*x*f-u*i*p+t*h*p)*L,e[14]=(g*a*r-o*x*r-g*i*c+t*x*c+o*i*p-t*a*p)*L,e[15]=(o*h*r-u*a*r+u*i*c-t*h*c-o*i*f+t*a*f)*L,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,f=s*l,m=s*u,g=s*h,x=o*u,p=o*h,d=a*h,y=c*l,v=c*u,_=c*h,w=i.x,A=i.y,L=i.z;return r[0]=(1-(x+d))*w,r[1]=(m+_)*w,r[2]=(g-v)*w,r[3]=0,r[4]=(m-_)*A,r[5]=(1-(f+d))*A,r[6]=(p+y)*A,r[7]=0,r[8]=(g+v)*L,r[9]=(p-y)*L,r[10]=(1-(f+x))*L,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=ss.set(r[0],r[1],r[2]).length(),o=ss.set(r[4],r[5],r[6]).length(),a=ss.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Qn.copy(this);let l=1/s,u=1/o,h=1/a;return Qn.elements[0]*=l,Qn.elements[1]*=l,Qn.elements[2]*=l,Qn.elements[4]*=u,Qn.elements[5]*=u,Qn.elements[6]*=u,Qn.elements[8]*=h,Qn.elements[9]*=h,Qn.elements[10]*=h,t.setFromRotationMatrix(Qn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=$n,c=!1){let l=this.elements,u=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),m=(i+r)/(i-r),g,x;if(c)g=s/(o-s),x=o*s/(o-s);else if(a===$n)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===uo)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=$n,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-r),f=-(t+e)/(t-e),m=-(i+r)/(i-r),g,x;if(c)g=1/(o-s),x=o/(o-s);else if(a===$n)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===uo)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ss=new O,Qn=new Pt,U0=new O(0,0,0),N0=new O(1,1,1),$i=new O,ra=new O,Mn=new O,Ef=new Pt,Cf=new Fi,jn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],f=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin($e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin($e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-$e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ef.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ef,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cf.setFromEuler(this),this.setFromQuaternion(Cf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";po=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},F0=0,Rf=new O,os=new Fi,Pi=new Pt,sa=new O,ro=new O,B0=new O,O0=new Fi,Lf=new O(1,0,0),Pf=new O(0,1,0),If=new O(0,0,1),kf={type:"added"},z0={type:"removed"},as={type:"childadded",child:null},Gc={type:"childremoved",child:null},Wt=class n extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new jn,i=new Fi,r=new O(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Pt},normalMatrix:{value:new Qe}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.multiply(os),this}rotateOnWorldAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.premultiply(os),this}rotateX(e){return this.rotateOnAxis(Lf,e)}rotateY(e){return this.rotateOnAxis(Pf,e)}rotateZ(e){return this.rotateOnAxis(If,e)}translateOnAxis(e,t){return Rf.copy(e).applyQuaternion(this.quaternion),this.position.add(Rf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lf,e)}translateY(e){return this.translateOnAxis(Pf,e)}translateZ(e){return this.translateOnAxis(If,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?sa.copy(e):sa.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(ro,sa,this.up):Pi.lookAt(sa,ro,this.up),this.quaternion.setFromRotationMatrix(Pi),r&&(Pi.extractRotation(r.matrixWorld),os.setFromRotationMatrix(Pi),this.quaternion.premultiply(os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kf),as.child=e,this.dispatchEvent(as),as.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(z0),Gc.child=e,this.dispatchEvent(Gc),Gc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kf),as.child=e,this.dispatchEvent(as),as.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,e,B0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,O0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Wt.DEFAULT_UP=new O(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Jn=new O,Ii=new O,Wc=new O,ki=new O,ls=new O,cs=new O,Df=new O,Xc=new O,qc=new O,Zc=new O,Yc=new Tt,Qc=new Tt,Jc=new Tt,er=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Jn.subVectors(e,t),r.cross(Jn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Jn.subVectors(r,t),Ii.subVectors(i,t),Wc.subVectors(e,t);let o=Jn.dot(Jn),a=Jn.dot(Ii),c=Jn.dot(Wc),l=Ii.dot(Ii),u=Ii.dot(Wc),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,m=(l*c-a*u)*f,g=(o*u-a*c)*f;return s.set(1-m-g,g,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ki.x),c.addScaledVector(o,ki.y),c.addScaledVector(a,ki.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Yc.setScalar(0),Qc.setScalar(0),Jc.setScalar(0),Yc.fromBufferAttribute(e,t),Qc.fromBufferAttribute(e,i),Jc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Yc,s.x),o.addScaledVector(Qc,s.y),o.addScaledVector(Jc,s.z),o}static isFrontFacing(e,t,i,r){return Jn.subVectors(i,t),Ii.subVectors(e,t),Jn.cross(Ii).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),Jn.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;ls.subVectors(r,i),cs.subVectors(s,i),Xc.subVectors(e,i);let c=ls.dot(Xc),l=cs.dot(Xc);if(c<=0&&l<=0)return t.copy(i);qc.subVectors(e,r);let u=ls.dot(qc),h=cs.dot(qc);if(u>=0&&h<=u)return t.copy(r);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(ls,o);Zc.subVectors(e,s);let m=ls.dot(Zc),g=cs.dot(Zc);if(g>=0&&m<=g)return t.copy(s);let x=m*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(cs,a);let p=u*g-m*h;if(p<=0&&h-u>=0&&m-g>=0)return Df.subVectors(s,r),a=(h-u)/(h-u+(m-g)),t.copy(r).addScaledVector(Df,a);let d=1/(p+x+f);return o=x*d,a=f*d,t.copy(i).addScaledVector(ls,o).addScaledVector(cs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},oa={h:0,s:0,l:0};se=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,rt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=rt.workingColorSpace){if(e=Ru(e,1),t=$e(t,0,1),i=$e(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=$c(o,s,e+1/3),this.g=$c(o,s,e),this.b=$c(o,s,e-1/3)}return rt.colorSpaceToWorking(this,r),this}setStyle(e,t=wn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wn){let i=Rd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wn){return rt.workingToColorSpace(Yt.copy(this),e),Math.round($e(Yt.r*255,0,255))*65536+Math.round($e(Yt.g*255,0,255))*256+Math.round($e(Yt.b*255,0,255))}getHexString(e=wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(Yt.copy(this),t);let i=Yt.r,r=Yt.g,s=Yt.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=wn){rt.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,i=Yt.g,r=Yt.b;return e!==wn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ki),this.setHSL(Ki.h+e,Ki.s+t,Ki.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ki),e.getHSL(oa);let i=ao(Ki.h,oa.h,t),r=ao(Ki.s,oa.s,t),s=ao(Ki.l,oa.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new se;se.NAMES=Rd;V0=0,rr=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=Er,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ya,this.blendDst=va,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=Cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ar,this.stencilZFail=Ar,this.stencilZPass=Ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Er&&(i.blending=this.blending),this.side!==Ui&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ya&&(i.blendSrc=this.blendSrc),this.blendDst!==va&&(i.blendDst=this.blendDst),this.blendEquation!==nr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Cr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ar&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ar&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ar&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ei=class extends rr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Bt=new O,aa=new st,H0=0,Ot=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:H0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=cu,this.updateRanges=[],this.gpuType=gi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)aa.fromBufferAttribute(this,t),aa.applyMatrix3(e),this.setXY(t,aa.x,aa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ds(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=tn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ds(t,this.array)),t}setX(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ds(t,this.array)),t}setY(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ds(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ds(t,this.array)),t}setW(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array),r=tn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array),r=tn(r,this.array),s=tn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==cu&&(e.usage=this.usage),e}},mo=class extends Ot{constructor(e,t,i){super(new Uint16Array(e),t,i)}},go=class extends Ot{constructor(e,t,i){super(new Uint32Array(e),t,i)}},et=class extends Ot{constructor(e,t,i){super(new Float32Array(e),t,i)}},G0=0,Dn=new Pt,Kc=new Wt,us=new O,Sn=new ir,so=new ir,Gt=new O,At=class n extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pu(e)?go:mo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Qe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,i){return Dn.makeTranslation(e,t,i),this.applyMatrix4(Dn),this}scale(e,t,i){return Dn.makeScale(e,t,i),this.applyMatrix4(Dn),this}lookAt(e){return Kc.lookAt(e),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new et(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ir);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Sn.setFromBufferAttribute(s),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ys);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];so.setFromBufferAttribute(a),this.morphTargetsRelative?(Gt.addVectors(Sn.min,so.min),Sn.expandByPoint(Gt),Gt.addVectors(Sn.max,so.max),Sn.expandByPoint(Gt)):(Sn.expandByPoint(so.min),Sn.expandByPoint(so.max))}Sn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Gt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Gt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Gt.fromBufferAttribute(a,l),c&&(us.fromBufferAttribute(e,l),Gt.add(us)),r=Math.max(r,i.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ot(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new O,c[R]=new O;let l=new O,u=new O,h=new O,f=new st,m=new st,g=new st,x=new O,p=new O;function d(R,b,M){l.fromBufferAttribute(i,R),u.fromBufferAttribute(i,b),h.fromBufferAttribute(i,M),f.fromBufferAttribute(s,R),m.fromBufferAttribute(s,b),g.fromBufferAttribute(s,M),u.sub(l),h.sub(l),m.sub(f),g.sub(f);let E=1/(m.x*g.y-g.x*m.y);isFinite(E)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-m.y).multiplyScalar(E),p.copy(h).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(E),a[R].add(x),a[b].add(x),a[M].add(x),c[R].add(p),c[b].add(p),c[M].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,b=y.length;R<b;++R){let M=y[R],E=M.start,C=M.count;for(let k=E,F=E+C;k<F;k+=3)d(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let v=new O,_=new O,w=new O,A=new O;function L(R){w.fromBufferAttribute(r,R),A.copy(w);let b=a[R];v.copy(b),v.sub(w.multiplyScalar(w.dot(b))).normalize(),_.crossVectors(A,b);let E=_.dot(c[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,E)}for(let R=0,b=y.length;R<b;++R){let M=y[R],E=M.start,C=M.count;for(let k=E,F=E+C;k<F;k+=3)L(e.getX(k+0)),L(e.getX(k+1)),L(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let r=new O,s=new O,o=new O,a=new O,c=new O,l=new O,u=new O,h=new O;if(e)for(let f=0,m=e.count;f<m;f+=3){let g=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,p),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,m=t.count;f<m;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),m=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?m=c[x]*a.data.stride+a.offset:m=c[x]*u;for(let d=0;d<u;d++)f[g++]=l[m++]}return new Ot(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],m=e(f,i);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let m=l[h];u.push(m.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let f=0,m=h.length;f<m;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uf=new Pt,wr=new Ea,la=new ys,Nf=new O,ca=new O,ua=new O,ha=new O,jc=new O,fa=new O,Ff=new O,da=new O,it=class extends Wt{constructor(e=new At,t=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){fa.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],h=s[c];u!==0&&(jc.fromBufferAttribute(h,e),o?fa.addScaledVector(jc,u):fa.addScaledVector(jc.sub(t),u))}t.add(fa)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),la.copy(i.boundingSphere),la.applyMatrix4(s),wr.copy(e.ray).recast(e.near),!(la.containsPoint(wr.origin)===!1&&(wr.intersectSphere(la,Nf)===null||wr.origin.distanceToSquared(Nf)>(e.far-e.near)**2))&&(Uf.copy(s).invert(),wr.copy(e.ray).applyMatrix4(Uf),!(i.boundingBox!==null&&wr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,wr)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],d=o[p.materialIndex],y=Math.max(p.start,m.start),v=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let _=y,w=v;_<w;_+=3){let A=a.getX(_),L=a.getX(_+1),R=a.getX(_+2);r=pa(this,d,e,i,l,u,h,A,L,R),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=g,d=x;p<d;p+=3){let y=a.getX(p),v=a.getX(p+1),_=a.getX(p+2);r=pa(this,o,e,i,l,u,h,y,v,_),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],d=o[p.materialIndex],y=Math.max(p.start,m.start),v=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let _=y,w=v;_<w;_+=3){let A=_,L=_+1,R=_+2;r=pa(this,d,e,i,l,u,h,A,L,R),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let p=g,d=x;p<d;p+=3){let y=p,v=p+1,_=p+2;r=pa(this,o,e,i,l,u,h,y,v,_),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};vs=class n extends At{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,m=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(h,2));function g(x,p,d,y,v,_,w,A,L,R,b){let M=_/L,E=w/R,C=_/2,k=w/2,F=A/2,B=L+1,I=R+1,z=0,D=0,H=new O;for(let U=0;U<I;U++){let Y=U*E-k;for(let re=0;re<B;re++){let ve=re*M-C;H[x]=ve*y,H[p]=Y*v,H[d]=F,l.push(H.x,H.y,H.z),H[x]=0,H[p]=0,H[d]=A>0?1:-1,u.push(H.x,H.y,H.z),h.push(re/L),h.push(1-U/R),z+=1}}for(let U=0;U<R;U++)for(let Y=0;Y<L;Y++){let re=f+Y+B*U,ve=f+Y+B*(U+1),ne=f+(Y+1)+B*(U+1),xe=f+(Y+1)+B*U;c.push(re,ve,xe),c.push(ve,ne,xe),D+=6}a.addGroup(m,D,b),m+=D,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Ld={clone:Dr,merge:Qt},q0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Z0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends rr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=q0,this.fragmentShader=Z0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Dr(e.uniforms),this.uniformsGroups=X0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},xo=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ji=new O,Bf=new st,Of=new st,pn=class extends xo{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gs*2*Math.atan(Math.tan(oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ji.x,ji.y).multiplyScalar(-e/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ji.x,ji.y).multiplyScalar(-e/ji.z)}getViewSize(e,t){return this.getViewBounds(e,Bf,Of),t.subVectors(Of,Bf)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hs=-90,fs=1,Ca=class extends Wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new pn(hs,fs,e,t);r.layers=this.layers,this.add(r);let s=new pn(hs,fs,e,t);s.layers=this.layers,this.add(s);let o=new pn(hs,fs,e,t);o.layers=this.layers,this.add(o);let a=new pn(hs,fs,e,t);a.layers=this.layers,this.add(a);let c=new pn(hs,fs,e,t);c.layers=this.layers,this.add(c);let l=new pn(hs,fs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===$n)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===uo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,f,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},_o=class extends Tn{constructor(e=[],t=Ir,i,r,s,o,a,c,l,u){super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ra=class extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new _o(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new vs(5,5,5),s=new nn({name:"CubemapFromEquirect",uniforms:Dr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:rn,blending:ti});s.uniforms.tEquirect.value=t;let o=new it(r,s),a=t.minFilter;return t.minFilter===pi&&(t.minFilter=Kn),new Ca(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Ut=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Y0={type:"move"},bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),d=this._getHandJoint(l,x);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),m=.02,g=.005;l.inputState.pinching&&f>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Y0)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ut;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},yo=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},eu=new O,Q0=new O,J0=new Qe,fi=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=eu.subVectors(i,t).cross(Q0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(eu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||J0.getNormalMatrix(e),r=this.coplanarPoint(eu).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Tr=new ys,$0=new st(.5,.5),ma=new O,vo=class{constructor(e=new fi,t=new fi,i=new fi,r=new fi,s=new fi,o=new fi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=$n,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],h=s[5],f=s[6],m=s[7],g=s[8],x=s[9],p=s[10],d=s[11],y=s[12],v=s[13],_=s[14],w=s[15];if(r[0].setComponents(l-o,m-u,d-g,w-y).normalize(),r[1].setComponents(l+o,m+u,d+g,w+y).normalize(),r[2].setComponents(l+a,m+h,d+x,w+v).normalize(),r[3].setComponents(l-a,m-h,d-x,w-v).normalize(),i)r[4].setComponents(c,f,p,_).normalize(),r[5].setComponents(l-c,m-f,d-p,w-_).normalize();else if(r[4].setComponents(l-c,m-f,d-p,w-_).normalize(),t===$n)r[5].setComponents(l+c,m+f,d+p,w+_).normalize();else if(t===uo)r[5].setComponents(c,f,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Tr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Tr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Tr)}intersectsSprite(e){Tr.center.set(0,0,0);let t=$0.distanceTo(e.center);return Tr.radius=.7071067811865476+t,Tr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Tr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(ma.x=r.normal.x>0?e.max.x:e.min.x,ma.y=r.normal.y>0?e.max.y:e.min.y,ma.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ma)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bo=class extends Tn{constructor(e,t,i=ar,r,s,o,a=Un,c=Un,l,u=ms,h=1){if(u!==ms&&u!==Es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _s(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Mo=class extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},So=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let u=i[r],f=i[r+1]-u,m=(o-u)/f;return(r+m)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new st:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new O,r=[],s=[],o=[],a=new O,c=new Pt;for(let m=0;m<=e;m++){let g=m/e;r[m]=this.getTangentAt(g,new O)}s[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(r[m-1],r[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos($e(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(c.makeRotationAxis(a,g))}o[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos($e(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(m=-m);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],m*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};ga=new O,tu=new ku,nu=new ku,iu=new ku,zt=class extends So{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new O){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(ga.subVectors(r[0],r[1]).add(r[0]),l=ga);let h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(ga.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=ga),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),m),x=Math.pow(h.distanceToSquared(f),m),p=Math.pow(f.distanceToSquared(u),m);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),tu.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,x,p),nu.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,x,p),iu.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,x,p)}else this.curveType==="catmullrom"&&(tu.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),nu.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),iu.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return i.set(tu.calc(c),nu.calc(c),iu.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new O().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Ms=class extends So{constructor(e=new O,t=new O,i=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new O){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ru(e,r.x,s.x,o.x,a.x),ru(e,r.y,s.y,o.y,a.y),ru(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lr=class n extends At{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,h=e/a,f=t/c,m=[],g=[],x=[],p=[];for(let d=0;d<u;d++){let y=d*f-o;for(let v=0;v<l;v++){let _=v*h-s;g.push(_,-y,0),x.push(0,0,1),p.push(v/a),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let y=0;y<a;y++){let v=y+l*d,_=y+l*(d+1),w=y+1+l*(d+1),A=y+1+l*d;m.push(v,_,A),m.push(_,w,A)}this.setIndex(m),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(x,3)),this.setAttribute("uv",new et(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Xt=class extends rr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Au,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},La=class extends rr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Pa=class extends rr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Pr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ia=class extends Pr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:su,endingEnd:su}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case ou:s=e,a=2*t-i;break;case au:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ou:o=e,c=2*i-t;break;case au:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(i-t)/(r-t),x=g*g,p=x*g,d=-f*p+2*f*x-f*g,y=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-m)*p+(1.5+m)*x+.5*g,_=m*p-m*x;for(let w=0;w!==a;++w)s[w]=d*o[u+w]+y*o[l+w]+v*o[c+w]+_*o[h+w];return s}},ka=class extends Pr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[l+f]*h+o[c+f]*u;return s}},Da=class extends Pr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},An=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xa(t,this.TimeBufferType),this.values=xa(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:xa(e.times,Array),values:xa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ia(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case lo:t=this.InterpolantFactoryMethodDiscrete;break;case Sa:t=this.InterpolantFactoryMethodLinear;break;case _a:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lo;case this.InterpolantFactoryMethodLinear:return Sa;case this.InterpolantFactoryMethodSmooth:return _a}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&ng(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===_a,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let h=a*i,f=h-i,m=h+i;for(let g=0;g!==i;++g){let x=t[h+g];if(x!==t[f+g]||x!==t[m+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let m=0;m!==i;++m)t[f+m]=t[h+m]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Sa;sr=class extends An{constructor(e,t,i){super(e,t,i)}};sr.prototype.ValueTypeName="bool";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=lo;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;Ua=class extends An{constructor(e,t,i,r){super(e,t,i,r)}};Ua.prototype.ValueTypeName="color";Na=class extends An{constructor(e,t,i,r){super(e,t,i,r)}};Na.prototype.ValueTypeName="number";Fa=class extends Pr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)Fi.slerpFlat(s,0,o,l-a,o,l,c);return s}},wo=class extends An{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Fa(this.times,this.values,this.getValueSize(),e)}};wo.prototype.ValueTypeName="quaternion";wo.prototype.InterpolantFactoryMethodSmooth=void 0;or=class extends An{constructor(e,t,i){super(e,t,i)}};or.prototype.ValueTypeName="string";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=lo;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;Ba=class extends An{constructor(e,t,i,r){super(e,t,i,r)}};Ba.prototype.ValueTypeName="vector";Oa=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let m=l[h],g=l[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Pd=new Oa,za=class{constructor(e){this.manager=e!==void 0?e:Pd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};za.DEFAULT_MATERIAL_NAME="__DEFAULT";Ss=class extends xo{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Va=class extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Du="\\[\\]\\.:\\/",ig=new RegExp("["+Du+"]","g"),Uu="[^"+Du+"]",rg="[^"+Du.replace("\\.","")+"]",sg=/((?:WC+[\/:])*)/.source.replace("WC",Uu),og=/(WCOD+)?/.source.replace("WCOD",rg),ag=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uu),lg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uu),cg=new RegExp("^"+sg+og+ag+lg+"$"),ug=["material","materials","bones","map"],uu=class{constructor(e,t,i){let r=i||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},vt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ig,"")}static parseTrackName(e){let t=cg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);ug.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=uu;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];O2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function tp(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function dg(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),a.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<h.length;m++){let g=h[f],x=h[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let m=0,g=h.length;m<g;m++){let x=h[m];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}function Yx(n,e,t,i,r,s,o){let a=new se(0),c=s===!0?0:1,l,u,h=null,f=0,m=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function x(v){let _=!1,w=g(v);w===null?d(a,c):w&&w.isColor&&(d(w,1),_=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(v,_){let w=g(_);w&&(w.isCubeTexture||w.mapping===To)?(u===void 0&&(u=new it(new vs(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:Dr(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Ur.copy(_.backgroundRotation),Ur.x*=-1,Ur.y*=-1,Ur.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ur.y*=-1,Ur.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Zx.makeRotationFromEuler(Ur)),u.material.toneMapped=rt.getTransfer(w.colorSpace)!==ht,(h!==w||f!==w.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,h=w,f=w.version,m=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new it(new Lr(2,2),new nn({name:"BackgroundMaterial",uniforms:Dr(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=rt.getTransfer(w.colorSpace)!==ht,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||f!==w.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,h=w,f=w.version,m=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function d(v,_){v.getRGB(Il,Iu(n)),i.buffers.color.setClear(Il.r,Il.g,Il.b,_,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,d(a,c)},render:x,addToRenderList:p,dispose:y}}function Qx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(M,E,C,k,F){let B=!1,I=h(k,C,E);s!==I&&(s=I,l(s.object)),B=m(M,k,C,F),B&&g(M,k,C,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,_(M,E,C,k),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function h(M,E,C){let k=C.wireframe===!0,F=i[M.id];F===void 0&&(F={},i[M.id]=F);let B=F[E.id];B===void 0&&(B={},F[E.id]=B);let I=B[k];return I===void 0&&(I=f(c()),B[k]=I),I}function f(M){let E=[],C=[],k=[];for(let F=0;F<t;F++)E[F]=0,C[F]=0,k[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:C,attributeDivisors:k,object:M,attributes:{},index:null}}function m(M,E,C,k){let F=s.attributes,B=E.attributes,I=0,z=C.getAttributes();for(let D in z)if(z[D].location>=0){let U=F[D],Y=B[D];if(Y===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(Y=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(Y=M.instanceColor)),U===void 0||U.attribute!==Y||Y&&U.data!==Y.data)return!0;I++}return s.attributesNum!==I||s.index!==k}function g(M,E,C,k){let F={},B=E.attributes,I=0,z=C.getAttributes();for(let D in z)if(z[D].location>=0){let U=B[D];U===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(U=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(U=M.instanceColor));let Y={};Y.attribute=U,U&&U.data&&(Y.data=U.data),F[D]=Y,I++}s.attributes=F,s.attributesNum=I,s.index=k}function x(){let M=s.newAttributes;for(let E=0,C=M.length;E<C;E++)M[E]=0}function p(M){d(M,0)}function d(M,E){let C=s.newAttributes,k=s.enabledAttributes,F=s.attributeDivisors;C[M]=1,k[M]===0&&(n.enableVertexAttribArray(M),k[M]=1),F[M]!==E&&(n.vertexAttribDivisor(M,E),F[M]=E)}function y(){let M=s.newAttributes,E=s.enabledAttributes;for(let C=0,k=E.length;C<k;C++)E[C]!==M[C]&&(n.disableVertexAttribArray(C),E[C]=0)}function v(M,E,C,k,F,B,I){I===!0?n.vertexAttribIPointer(M,E,C,F,B):n.vertexAttribPointer(M,E,C,k,F,B)}function _(M,E,C,k){x();let F=k.attributes,B=C.getAttributes(),I=E.defaultAttributeValues;for(let z in B){let D=B[z];if(D.location>=0){let H=F[z];if(H===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(H=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(H=M.instanceColor)),H!==void 0){let U=H.normalized,Y=H.itemSize,re=e.get(H);if(re===void 0)continue;let ve=re.buffer,ne=re.type,xe=re.bytesPerElement,Q=ne===n.INT||ne===n.UNSIGNED_INT||H.gpuType===Ka;if(H.isInterleavedBufferAttribute){let K=H.data,oe=K.stride,ke=H.offset;if(K.isInstancedInterleavedBuffer){for(let be=0;be<D.locationSize;be++)d(D.location+be,K.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let be=0;be<D.locationSize;be++)p(D.location+be);n.bindBuffer(n.ARRAY_BUFFER,ve);for(let be=0;be<D.locationSize;be++)v(D.location+be,Y/D.locationSize,ne,U,oe*xe,(ke+Y/D.locationSize*be)*xe,Q)}else{if(H.isInstancedBufferAttribute){for(let K=0;K<D.locationSize;K++)d(D.location+K,H.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let K=0;K<D.locationSize;K++)p(D.location+K);n.bindBuffer(n.ARRAY_BUFFER,ve);for(let K=0;K<D.locationSize;K++)v(D.location+K,Y/D.locationSize,ne,U,Y*xe,Y/D.locationSize*K*xe,Q)}}else if(I!==void 0){let U=I[z];if(U!==void 0)switch(U.length){case 2:n.vertexAttrib2fv(D.location,U);break;case 3:n.vertexAttrib3fv(D.location,U);break;case 4:n.vertexAttrib4fv(D.location,U);break;default:n.vertexAttrib1fv(D.location,U)}}}}y()}function w(){R();for(let M in i){let E=i[M];for(let C in E){let k=E[C];for(let F in k)u(k[F].object),delete k[F];delete E[C]}delete i[M]}}function A(M){if(i[M.id]===void 0)return;let E=i[M.id];for(let C in E){let k=E[C];for(let F in k)u(k[F].object),delete k[F];delete E[C]}delete i[M.id]}function L(M){for(let E in i){let C=i[E];if(C[M.id]===void 0)continue;let k=C[M.id];for(let F in k)u(k[F].object),delete k[F];delete C[M.id]}}function R(){b(),o=!0,s!==r&&(s=r,l(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function Jx(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let m=0;for(let g=0;g<h;g++)m+=u[g];t.update(m,i,1)}function c(l,u,h,f){if(h===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function $x(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(L){return!(L!==Fn&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let R=L===Ts&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==mi&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==gi&&!R)}function c(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:w,maxSamples:A}}function Kx(n){let e=this,t=null,i=0,r=!1,s=!1,o=new fi,a=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let m=h.length!==0||f||i!==0||r;return r=f,i=h.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,m){let g=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,d=n.get(h);if(!r||g===null||g.length===0||s&&!p)s?u(null):l();else{let y=s?0:i,v=y*4,_=d.clippingState||null;c.value=_,_=u(g,f,v,m);for(let w=0;w!==v;++w)_[w]=t[w];d.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,m,g){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let d=m+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<d)&&(p=new Float32Array(d));for(let v=0,_=m;v!==x;++v,_+=4)o.copy(h[v]).applyMatrix4(y,a),o.normal.toArray(p,_),p[_+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function jx(n){let e=new WeakMap;function t(o,a){return a===Qa?o.mapping=Ir:a===Ja&&(o.mapping=kr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Qa||a===Ja)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ra(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}function t_(n){let e=[],t=[],i=[],r=n,s=n-Ls+1+Id.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-Ls?c=Id[o-n+Ls-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,g=6,x=3,p=2,d=1,y=new Float32Array(x*g*m),v=new Float32Array(p*g*m),_=new Float32Array(d*g*m);for(let A=0;A<m;A++){let L=A%3*2/3-1,R=A>2?0:-1,b=[L,R,0,L+2/3,R,0,L+2/3,R+1,0,L,R,0,L+2/3,R+1,0,L,R+1,0];y.set(b,x*g*A),v.set(f,p*g*A);let M=[A,A,A,A,A,A];_.set(M,d*g*A)}let w=new At;w.setAttribute("position",new Ot(y,x)),w.setAttribute("uv",new Ot(v,p)),w.setAttribute("faceIndex",new Ot(_,d)),e.push(w),r>Ls&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Ud(n,e,t){let i=new Nn(n,e,t);return i.texture.mapping=To,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function kl(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function n_(n,e,t){let i=new Float32Array(Br),r=new O(0,1,0);return new nn({name:"SphericalGaussianBlur",defines:{n:Br,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ku(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Nd(){return new nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ku(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Fd(){return new nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ku(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Ku(){return`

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
	`}function i_(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Qa||c===Ja,u=c===Ir||c===kr;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Ul(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let m=a.image;return l&&m&&m.height>0||u&&m&&r(m)?(t===null&&(t=new Ul(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function r_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&xs("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function s_(n,e,t,i){let r={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];let m=s.get(f);m&&(e.remove(m),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let m in f)e.update(f[m],n.ARRAY_BUFFER)}function l(h){let f=[],m=h.index,g=h.attributes.position,x=0;if(m!==null){let y=m.array;x=m.version;for(let v=0,_=y.length;v<_;v+=3){let w=y[v+0],A=y[v+1],L=y[v+2];f.push(w,A,A,L,L,w)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let w=v+0,A=v+1,L=v+2;f.push(w,A,A,L,L,w)}}else return;let p=new(Pu(f)?go:mo)(f,1);p.version=x;let d=s.get(h);d&&e.remove(d),s.set(h,p)}function u(h){let f=s.get(h);if(f){let m=h.index;m!==null&&f.version<m.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function o_(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,m){n.drawElements(i,m,s,f*o),t.update(m,i,1)}function l(f,m,g){g!==0&&(n.drawElementsInstanced(i,m,s,f*o,g),t.update(m,i,g))}function u(f,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,f,0,g);let p=0;for(let d=0;d<g;d++)p+=m[d];t.update(p,i,1)}function h(f,m,g,x){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)l(f[d]/o,m[d],x[d]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,s,f,0,x,0,g);let d=0;for(let y=0;y<g;y++)d+=m[y]*x[y];t.update(d,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function a_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function l_(n,e,t){let i=new WeakMap,r=new Tt;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let b=function(){L.dispose(),i.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;m===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let A=new Float32Array(_*w*4*h),L=new fo(A,_,w,h);L.type=gi,L.needsUpdate=!0;let R=v*4;for(let M=0;M<h;M++){let E=p[M],C=d[M],k=y[M],F=_*w*4*M;for(let B=0;B<E.count;B++){let I=B*R;m===!0&&(r.fromBufferAttribute(E,B),A[F+I+0]=r.x,A[F+I+1]=r.y,A[F+I+2]=r.z,A[F+I+3]=0),g===!0&&(r.fromBufferAttribute(C,B),A[F+I+4]=r.x,A[F+I+5]=r.y,A[F+I+6]=r.z,A[F+I+7]=0),x===!0&&(r.fromBufferAttribute(k,B),A[F+I+8]=r.x,A[F+I+9]=r.y,A[F+I+10]=r.z,A[F+I+11]=k.itemSize===4?r.w:1)}}f={count:h,texture:L,size:new st(_,w)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let x=0;x<l.length;x++)m+=l[x];let g=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function c_(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return h}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}function Is(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Od[r];if(s===void 0&&(s=new Float32Array(r),Od[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Vt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ht(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Fl(n,e){let t=zd[e];t===void 0&&(t=new Int32Array(e),zd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function u_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function h_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2fv(this.addr,e),Ht(t,e)}}function f_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;n.uniform3fv(this.addr,e),Ht(t,e)}}function d_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4fv(this.addr,e),Ht(t,e)}}function p_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,i))return;Gd.set(i),n.uniformMatrix2fv(this.addr,!1,Gd),Ht(t,i)}}function m_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,i))return;Hd.set(i),n.uniformMatrix3fv(this.addr,!1,Hd),Ht(t,i)}}function g_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,i))return;Vd.set(i),n.uniformMatrix4fv(this.addr,!1,Vd),Ht(t,i)}}function x_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function __(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2iv(this.addr,e),Ht(t,e)}}function y_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3iv(this.addr,e),Ht(t,e)}}function v_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4iv(this.addr,e),Ht(t,e)}}function b_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function M_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2uiv(this.addr,e),Ht(t,e)}}function S_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3uiv(this.addr,e),Ht(t,e)}}function w_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4uiv(this.addr,e),Ht(t,e)}}function T_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Bd.compareFunction=Eu,s=Bd):s=np,t.setTexture2D(e||s,r)}function A_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||rp,r)}function E_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||sp,r)}function C_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||ip,r)}function R_(n){switch(n){case 5126:return u_;case 35664:return h_;case 35665:return f_;case 35666:return d_;case 35674:return p_;case 35675:return m_;case 35676:return g_;case 5124:case 35670:return x_;case 35667:case 35671:return __;case 35668:case 35672:return y_;case 35669:case 35673:return v_;case 5125:return b_;case 36294:return M_;case 36295:return S_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return T_;case 35679:case 36299:case 36307:return A_;case 35680:case 36300:case 36308:case 36293:return E_;case 36289:case 36303:case 36311:case 36292:return C_}}function L_(n,e){n.uniform1fv(this.addr,e)}function P_(n,e){let t=Is(e,this.size,2);n.uniform2fv(this.addr,t)}function I_(n,e){let t=Is(e,this.size,3);n.uniform3fv(this.addr,t)}function k_(n,e){let t=Is(e,this.size,4);n.uniform4fv(this.addr,t)}function D_(n,e){let t=Is(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function U_(n,e){let t=Is(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function N_(n,e){let t=Is(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function F_(n,e){n.uniform1iv(this.addr,e)}function B_(n,e){n.uniform2iv(this.addr,e)}function O_(n,e){n.uniform3iv(this.addr,e)}function z_(n,e){n.uniform4iv(this.addr,e)}function V_(n,e){n.uniform1uiv(this.addr,e)}function H_(n,e){n.uniform2uiv(this.addr,e)}function G_(n,e){n.uniform3uiv(this.addr,e)}function W_(n,e){n.uniform4uiv(this.addr,e)}function X_(n,e,t){let i=this.cache,r=e.length,s=Fl(t,r);Vt(i,s)||(n.uniform1iv(this.addr,s),Ht(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||np,s[o])}function q_(n,e,t){let i=this.cache,r=e.length,s=Fl(t,r);Vt(i,s)||(n.uniform1iv(this.addr,s),Ht(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||rp,s[o])}function Z_(n,e,t){let i=this.cache,r=e.length,s=Fl(t,r);Vt(i,s)||(n.uniform1iv(this.addr,s),Ht(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||sp,s[o])}function Y_(n,e,t){let i=this.cache,r=e.length,s=Fl(t,r);Vt(i,s)||(n.uniform1iv(this.addr,s),Ht(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||ip,s[o])}function Q_(n){switch(n){case 5126:return L_;case 35664:return P_;case 35665:return I_;case 35666:return k_;case 35674:return D_;case 35675:return U_;case 35676:return N_;case 5124:case 35670:return F_;case 35667:case 35671:return B_;case 35668:case 35672:return O_;case 35669:case 35673:return z_;case 5125:return V_;case 36294:return H_;case 36295:return G_;case 36296:return W_;case 35678:case 36198:case 36298:case 36306:case 35682:return X_;case 35679:case 36299:case 36307:return q_;case 35680:case 36300:case 36308:case 36293:return Z_;case 36289:case 36303:case 36311:case 36292:return Y_}}function Wd(n,e){n.seq.push(e),n.map[e.id]=e}function J_(n,e,t){let i=n.name,r=i.length;for(Gu.lastIndex=0;;){let s=Gu.exec(i),o=Gu.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Wd(t,l===void 0?new Wu(a,n,e):new Xu(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new qu(a),Wd(t,h)),t=h}}}function Xd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function j_(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function ey(n){rt._getMatrix(qd,rt.workingColorSpace,n);let e=`mat3( ${qd.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(n)){case co:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Zd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+j_(n.getShaderSource(e),a)}else return s}function ty(n,e){let t=ey(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ny(n,e){let t;switch(e){case cd:t="Linear";break;case ud:t="Reinhard";break;case hd:t="Cineon";break;case fd:t="ACESFilmic";break;case pd:t="AgX";break;case md:t="Neutral";break;case dd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function iy(){rt.getLuminanceCoefficients(Dl);let n=Dl.x.toFixed(4),e=Dl.y.toFixed(4),t=Dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ry(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Po).join(`
`)}function sy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function oy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Po(n){return n!==""}function Yd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Zu(n){return n.replace(ay,cy)}function cy(n,e){let t=Je[e];if(t===void 0){let i=ly.get(e);if(i!==void 0)t=Je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Zu(t)}function Jd(n){return n.replace(uy,hy)}function hy(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function $d(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function fy(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===fu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Hf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===di&&(e="SHADOWMAP_TYPE_VSM"),e}function dy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ir:case kr:e="ENVMAP_TYPE_CUBE";break;case To:e="ENVMAP_TYPE_CUBE_UV";break}return e}function py(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===kr&&(e="ENVMAP_MODE_REFRACTION"),e}function my(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case gu:e="ENVMAP_BLENDING_MULTIPLY";break;case ad:e="ENVMAP_BLENDING_MIX";break;case ld:e="ENVMAP_BLENDING_ADD";break}return e}function gy(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function xy(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=fy(t),l=dy(t),u=py(t),h=my(t),f=gy(t),m=ry(t),g=sy(s),x=r.createProgram(),p,d,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Po).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Po).join(`
`),d.length>0&&(d+=`
`)):(p=[$d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Po).join(`
`),d=[$d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bi?"#define TONE_MAPPING":"",t.toneMapping!==Bi?Je.tonemapping_pars_fragment:"",t.toneMapping!==Bi?ny("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,ty("linearToOutputTexel",t.outputColorSpace),iy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Po).join(`
`)),o=Zu(o),o=Yd(o,t),o=Qd(o,t),a=Zu(a),a=Yd(a,t),a=Qd(a,t),o=Jd(o),a=Jd(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===Cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=y+p+o,_=y+d+a,w=Xd(r,r.VERTEX_SHADER,v),A=Xd(r,r.FRAGMENT_SHADER,_);r.attachShader(x,w),r.attachShader(x,A),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function L(E){if(n.debug.checkShaderErrors){let C=r.getProgramInfoLog(x)||"",k=r.getShaderInfoLog(w)||"",F=r.getShaderInfoLog(A)||"",B=C.trim(),I=k.trim(),z=F.trim(),D=!0,H=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,w,A);else{let U=Zd(r,w,"vertex"),Y=Zd(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+B+`
`+U+`
`+Y)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(I===""||z==="")&&(H=!1);H&&(E.diagnostics={runnable:D,programLog:B,vertexShader:{log:I,prefix:p},fragmentShader:{log:z,prefix:d}})}r.deleteShader(w),r.deleteShader(A),R=new Ps(r,x),b=oy(r,x)}let R;this.getUniforms=function(){return R===void 0&&L(this),R};let b;this.getAttributes=function(){return b===void 0&&L(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(x,$_)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=K_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=A,this}function yy(n,e,t,i,r,s,o){let a=new po,c=new Yu,l=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures,m=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,M,E,C,k){let F=C.fog,B=k.geometry,I=b.isMeshStandardMaterial?C.environment:null,z=(b.isMeshStandardMaterial?t:e).get(b.envMap||I),D=z&&z.mapping===To?z.image.height:null,H=g[b.type];b.precision!==null&&(m=r.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));let U=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Y=U!==void 0?U.length:0,re=0;B.morphAttributes.position!==void 0&&(re=1),B.morphAttributes.normal!==void 0&&(re=2),B.morphAttributes.color!==void 0&&(re=3);let ve,ne,xe,Q;if(H){let ct=xi[H];ve=ct.vertexShader,ne=ct.fragmentShader}else ve=b.vertexShader,ne=b.fragmentShader,c.update(b),xe=c.getVertexShaderID(b),Q=c.getFragmentShaderID(b);let K=n.getRenderTarget(),oe=n.state.buffers.depth.getReversed(),ke=k.isInstancedMesh===!0,be=k.isBatchedMesh===!0,Xe=!!b.map,Ft=!!b.matcap,N=!!z,ue=!!b.aoMap,ge=!!b.lightMap,pe=!!b.bumpMap,he=!!b.normalMap,We=!!b.displacementMap,Se=!!b.emissiveMap,Ne=!!b.metalnessMap,lt=!!b.roughnessMap,qe=b.anisotropy>0,P=b.clearcoat>0,S=b.dispersion>0,X=b.iridescence>0,j=b.sheen>0,te=b.transmission>0,Z=qe&&!!b.anisotropyMap,Ce=P&&!!b.clearcoatMap,fe=P&&!!b.clearcoatNormalMap,Re=P&&!!b.clearcoatRoughnessMap,Le=X&&!!b.iridescenceMap,ae=X&&!!b.iridescenceThicknessMap,Me=j&&!!b.sheenColorMap,Oe=j&&!!b.sheenRoughnessMap,De=!!b.specularMap,_e=!!b.specularColorMap,Ze=!!b.specularIntensityMap,V=te&&!!b.transmissionMap,le=te&&!!b.thicknessMap,me=!!b.gradientMap,Ae=!!b.alphaMap,ie=b.alphaTest>0,ee=!!b.alphaHash,Ie=!!b.extensions,Ye=Bi;b.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ye=n.toneMapping);let gt={shaderID:H,shaderType:b.type,shaderName:b.name,vertexShader:ve,fragmentShader:ne,defines:b.defines,customVertexShaderID:xe,customFragmentShaderID:Q,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:be,batchingColor:be&&k._colorsTexture!==null,instancing:ke,instancingColor:ke&&k.instanceColor!==null,instancingMorph:ke&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Rr,alphaToCoverage:!!b.alphaToCoverage,map:Xe,matcap:Ft,envMap:N,envMapMode:N&&z.mapping,envMapCubeUVHeight:D,aoMap:ue,lightMap:ge,bumpMap:pe,normalMap:he,displacementMap:f&&We,emissiveMap:Se,normalMapObjectSpace:he&&b.normalMapType===yd,normalMapTangentSpace:he&&b.normalMapType===Au,metalnessMap:Ne,roughnessMap:lt,anisotropy:qe,anisotropyMap:Z,clearcoat:P,clearcoatMap:Ce,clearcoatNormalMap:fe,clearcoatRoughnessMap:Re,dispersion:S,iridescence:X,iridescenceMap:Le,iridescenceThicknessMap:ae,sheen:j,sheenColorMap:Me,sheenRoughnessMap:Oe,specularMap:De,specularColorMap:_e,specularIntensityMap:Ze,transmission:te,transmissionMap:V,thicknessMap:le,gradientMap:me,opaque:b.transparent===!1&&b.blending===Er&&b.alphaToCoverage===!1,alphaMap:Ae,alphaTest:ie,alphaHash:ee,combine:b.combine,mapUv:Xe&&x(b.map.channel),aoMapUv:ue&&x(b.aoMap.channel),lightMapUv:ge&&x(b.lightMap.channel),bumpMapUv:pe&&x(b.bumpMap.channel),normalMapUv:he&&x(b.normalMap.channel),displacementMapUv:We&&x(b.displacementMap.channel),emissiveMapUv:Se&&x(b.emissiveMap.channel),metalnessMapUv:Ne&&x(b.metalnessMap.channel),roughnessMapUv:lt&&x(b.roughnessMap.channel),anisotropyMapUv:Z&&x(b.anisotropyMap.channel),clearcoatMapUv:Ce&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:fe&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&x(b.sheenRoughnessMap.channel),specularMapUv:De&&x(b.specularMap.channel),specularColorMapUv:_e&&x(b.specularColorMap.channel),specularIntensityMapUv:Ze&&x(b.specularIntensityMap.channel),transmissionMapUv:V&&x(b.transmissionMap.channel),thicknessMapUv:le&&x(b.thicknessMap.channel),alphaMapUv:Ae&&x(b.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(he||qe),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!B.attributes.uv&&(Xe||Ae),fog:!!F,useFog:b.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:oe,skinning:k.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:re,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ye,decodeVideoTexture:Xe&&b.map.isVideoTexture===!0&&rt.getTransfer(b.map.colorSpace)===ht,decodeVideoTextureEmissive:Se&&b.emissiveMap.isVideoTexture===!0&&rt.getTransfer(b.emissiveMap.colorSpace)===ht,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ft,flipSided:b.side===rn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ie&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&b.extensions.multiDraw===!0||be)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return gt.vertexUv1s=l.has(1),gt.vertexUv2s=l.has(2),gt.vertexUv3s=l.has(3),l.clear(),gt}function d(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let E in b.defines)M.push(E),M.push(b.defines[E]);return b.isRawShaderMaterial===!1&&(y(M,b),v(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function y(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let M=g[b.type],E;if(M){let C=xi[M];E=Ld.clone(C.uniforms)}else E=b.uniforms;return E}function w(b,M){let E;for(let C=0,k=u.length;C<k;C++){let F=u[C];if(F.cacheKey===M){E=F,++E.usedTimes;break}}return E===void 0&&(E=new xy(n,M,b,s),u.push(E)),E}function A(b){if(--b.usedTimes===0){let M=u.indexOf(b);u[M]=u[u.length-1],u.pop(),b.destroy()}}function L(b){c.remove(b)}function R(){c.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:_,acquireProgram:w,releaseProgram:A,releaseShaderCache:L,programs:u,dispose:R}}function vy(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function by(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Kd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function jd(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h,f,m,g,x,p){let d=n[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:m,groupOrder:g,renderOrder:h.renderOrder,z:x,group:p},n[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=m,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=x,d.group=p),e++,d}function a(h,f,m,g,x,p){let d=o(h,f,m,g,x,p);m.transmission>0?i.push(d):m.transparent===!0?r.push(d):t.push(d)}function c(h,f,m,g,x,p){let d=o(h,f,m,g,x,p);m.transmission>0?i.unshift(d):m.transparent===!0?r.unshift(d):t.unshift(d)}function l(h,f){t.length>1&&t.sort(h||by),i.length>1&&i.sort(f||Kd),r.length>1&&r.sort(f||Kd)}function u(){for(let h=e,f=n.length;h<f;h++){let m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function My(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new jd,n.set(i,[o])):r>=s.length?(o=new jd,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Sy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new se};break;case"SpotLight":t={position:new O,direction:new O,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new se,groundColor:new se};break;case"RectAreaLight":t={color:new se,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function wy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function Ay(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ey(n){let e=new Sy,t=wy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new O);let r=new O,s=new Pt,o=new Pt;function a(l){let u=0,h=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let m=0,g=0,x=0,p=0,d=0,y=0,v=0,_=0,w=0,A=0,L=0;l.sort(Ay);for(let b=0,M=l.length;b<M;b++){let E=l[b],C=E.color,k=E.intensity,F=E.distance,B=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=C.r*k,h+=C.g*k,f+=C.b*k;else if(E.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(E.sh.coefficients[I],k);L++}else if(E.isDirectionalLight){let I=e.get(E);if(I.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let z=E.shadow,D=t.get(E);D.shadowIntensity=z.intensity,D.shadowBias=z.bias,D.shadowNormalBias=z.normalBias,D.shadowRadius=z.radius,D.shadowMapSize=z.mapSize,i.directionalShadow[m]=D,i.directionalShadowMap[m]=B,i.directionalShadowMatrix[m]=E.shadow.matrix,y++}i.directional[m]=I,m++}else if(E.isSpotLight){let I=e.get(E);I.position.setFromMatrixPosition(E.matrixWorld),I.color.copy(C).multiplyScalar(k),I.distance=F,I.coneCos=Math.cos(E.angle),I.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),I.decay=E.decay,i.spot[x]=I;let z=E.shadow;if(E.map&&(i.spotLightMap[w]=E.map,w++,z.updateMatrices(E),E.castShadow&&A++),i.spotLightMatrix[x]=z.matrix,E.castShadow){let D=t.get(E);D.shadowIntensity=z.intensity,D.shadowBias=z.bias,D.shadowNormalBias=z.normalBias,D.shadowRadius=z.radius,D.shadowMapSize=z.mapSize,i.spotShadow[x]=D,i.spotShadowMap[x]=B,_++}x++}else if(E.isRectAreaLight){let I=e.get(E);I.color.copy(C).multiplyScalar(k),I.halfWidth.set(E.width*.5,0,0),I.halfHeight.set(0,E.height*.5,0),i.rectArea[p]=I,p++}else if(E.isPointLight){let I=e.get(E);if(I.color.copy(E.color).multiplyScalar(E.intensity),I.distance=E.distance,I.decay=E.decay,E.castShadow){let z=E.shadow,D=t.get(E);D.shadowIntensity=z.intensity,D.shadowBias=z.bias,D.shadowNormalBias=z.normalBias,D.shadowRadius=z.radius,D.shadowMapSize=z.mapSize,D.shadowCameraNear=z.camera.near,D.shadowCameraFar=z.camera.far,i.pointShadow[g]=D,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=E.shadow.matrix,v++}i.point[g]=I,g++}else if(E.isHemisphereLight){let I=e.get(E);I.skyColor.copy(E.color).multiplyScalar(k),I.groundColor.copy(E.groundColor).multiplyScalar(k),i.hemi[d]=I,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let R=i.hash;(R.directionalLength!==m||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==p||R.hemiLength!==d||R.numDirectionalShadows!==y||R.numPointShadows!==v||R.numSpotShadows!==_||R.numSpotMaps!==w||R.numLightProbes!==L)&&(i.directional.length=m,i.spot.length=x,i.rectArea.length=p,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+w-A,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=L,R.directionalLength=m,R.pointLength=g,R.spotLength=x,R.rectAreaLength=p,R.hemiLength=d,R.numDirectionalShadows=y,R.numPointShadows=v,R.numSpotShadows=_,R.numSpotMaps=w,R.numLightProbes=L,i.version=Ty++)}function c(l,u){let h=0,f=0,m=0,g=0,x=0,p=u.matrixWorldInverse;for(let d=0,y=l.length;d<y;d++){let v=l[d];if(v.isDirectionalLight){let _=i.directional[h];_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(p),h++}else if(v.isSpotLight){let _=i.spot[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(p),m++}else if(v.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),o.identity(),s.copy(v.matrixWorld),s.premultiply(p),o.extractRotation(s),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:i}}function ep(n){let e=new Ey(n),t=[],i=[];function r(u){l.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Cy(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new ep(n),e.set(r,[a])):s>=o.length?(a=new ep(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function Py(n,e,t){let i=new vo,r=new st,s=new st,o=new Tt,a=new La({depthPacking:_d}),c=new Pa,l={},u=t.maxTextureSize,h={[Ui]:rn,[rn]:Ui,[ft]:ft},f=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:Ry,fragmentShader:Ly}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new At;g.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new it(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fu;let d=this.type;this.render=function(A,L,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;let b=n.getRenderTarget(),M=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),C=n.state;C.setBlending(ti),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let k=d!==di&&this.type===di,F=d===di&&this.type!==di;for(let B=0,I=A.length;B<I;B++){let z=A[B],D=z.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;r.copy(D.mapSize);let H=D.getFrameExtents();if(r.multiply(H),s.copy(D.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/H.x),r.x=s.x*H.x,D.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/H.y),r.y=s.y*H.y,D.mapSize.y=s.y)),D.map===null||k===!0||F===!0){let Y=this.type!==di?{minFilter:Un,magFilter:Un}:{};D.map!==null&&D.map.dispose(),D.map=new Nn(r.x,r.y,Y),D.map.texture.name=z.name+".shadowMap",D.camera.updateProjectionMatrix()}n.setRenderTarget(D.map),n.clear();let U=D.getViewportCount();for(let Y=0;Y<U;Y++){let re=D.getViewport(Y);o.set(s.x*re.x,s.y*re.y,s.x*re.z,s.y*re.w),C.viewport(o),D.updateMatrices(z,Y),i=D.getFrustum(),_(L,R,D.camera,z,this.type)}D.isPointLightShadow!==!0&&this.type===di&&y(D,R),D.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(b,M,E)};function y(A,L){let R=e.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Nn(r.x,r.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(L,null,R,f,x,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(L,null,R,m,x,null)}function v(A,L,R,b){let M=null,E=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(E!==void 0)M=E;else if(M=R.isPointLight===!0?c:a,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let C=M.uuid,k=L.uuid,F=l[C];F===void 0&&(F={},l[C]=F);let B=F[k];B===void 0&&(B=M.clone(),F[k]=B,L.addEventListener("dispose",w)),M=B}if(M.visible=L.visible,M.wireframe=L.wireframe,b===di?M.side=L.shadowSide!==null?L.shadowSide:L.side:M.side=L.shadowSide!==null?L.shadowSide:h[L.side],M.alphaMap=L.alphaMap,M.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,M.map=L.map,M.clipShadows=L.clipShadows,M.clippingPlanes=L.clippingPlanes,M.clipIntersection=L.clipIntersection,M.displacementMap=L.displacementMap,M.displacementScale=L.displacementScale,M.displacementBias=L.displacementBias,M.wireframeLinewidth=L.wireframeLinewidth,M.linewidth=L.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let C=n.properties.get(M);C.light=R}return M}function _(A,L,R,b,M){if(A.visible===!1)return;if(A.layers.test(L.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===di)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);let k=e.update(A),F=A.material;if(Array.isArray(F)){let B=k.groups;for(let I=0,z=B.length;I<z;I++){let D=B[I],H=F[D.materialIndex];if(H&&H.visible){let U=v(A,H,b,M);A.onBeforeShadow(n,A,L,R,k,U,D),n.renderBufferDirect(R,null,k,U,A,D),A.onAfterShadow(n,A,L,R,k,U,D)}}}else if(F.visible){let B=v(A,F,b,M);A.onBeforeShadow(n,A,L,R,k,B,null),n.renderBufferDirect(R,null,k,B,A,null),A.onAfterShadow(n,A,L,R,k,B,null)}}let C=A.children;for(let k=0,F=C.length;k<F;k++)_(C[k],L,R,b,M)}function w(A){A.target.removeEventListener("dispose",w);for(let R in l){let b=l[R],M=A.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}function ky(n,e){function t(){let V=!1,le=new Tt,me=null,Ae=new Tt(0,0,0,0);return{setMask:function(ie){me!==ie&&!V&&(n.colorMask(ie,ie,ie,ie),me=ie)},setLocked:function(ie){V=ie},setClear:function(ie,ee,Ie,Ye,gt){gt===!0&&(ie*=Ye,ee*=Ye,Ie*=Ye),le.set(ie,ee,Ie,Ye),Ae.equals(le)===!1&&(n.clearColor(ie,ee,Ie,Ye),Ae.copy(le))},reset:function(){V=!1,me=null,Ae.set(-1,0,0,0)}}}function i(){let V=!1,le=!1,me=null,Ae=null,ie=null;return{setReversed:function(ee){if(le!==ee){let Ie=e.get("EXT_clip_control");ee?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),le=ee;let Ye=ie;ie=null,this.setClear(Ye)}},getReversed:function(){return le},setTest:function(ee){ee?K(n.DEPTH_TEST):oe(n.DEPTH_TEST)},setMask:function(ee){me!==ee&&!V&&(n.depthMask(ee),me=ee)},setFunc:function(ee){if(le&&(ee=Iy[ee]),Ae!==ee){switch(ee){case Ha:n.depthFunc(n.NEVER);break;case Ga:n.depthFunc(n.ALWAYS);break;case Wa:n.depthFunc(n.LESS);break;case Cr:n.depthFunc(n.LEQUAL);break;case Xa:n.depthFunc(n.EQUAL);break;case qa:n.depthFunc(n.GEQUAL);break;case Za:n.depthFunc(n.GREATER);break;case Ya:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ae=ee}},setLocked:function(ee){V=ee},setClear:function(ee){ie!==ee&&(le&&(ee=1-ee),n.clearDepth(ee),ie=ee)},reset:function(){V=!1,me=null,Ae=null,ie=null,le=!1}}}function r(){let V=!1,le=null,me=null,Ae=null,ie=null,ee=null,Ie=null,Ye=null,gt=null;return{setTest:function(ct){V||(ct?K(n.STENCIL_TEST):oe(n.STENCIL_TEST))},setMask:function(ct){le!==ct&&!V&&(n.stencilMask(ct),le=ct)},setFunc:function(ct,Ei,ci){(me!==ct||Ae!==Ei||ie!==ci)&&(n.stencilFunc(ct,Ei,ci),me=ct,Ae=Ei,ie=ci)},setOp:function(ct,Ei,ci){(ee!==ct||Ie!==Ei||Ye!==ci)&&(n.stencilOp(ct,Ei,ci),ee=ct,Ie=Ei,Ye=ci)},setLocked:function(ct){V=ct},setClear:function(ct){gt!==ct&&(n.clearStencil(ct),gt=ct)},reset:function(){V=!1,le=null,me=null,Ae=null,ie=null,ee=null,Ie=null,Ye=null,gt=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,m=[],g=null,x=!1,p=null,d=null,y=null,v=null,_=null,w=null,A=null,L=new se(0,0,0),R=0,b=!1,M=null,E=null,C=null,k=null,F=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,z=0,D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(D)[1]),I=z>=1):D.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),I=z>=2);let H=null,U={},Y=n.getParameter(n.SCISSOR_BOX),re=n.getParameter(n.VIEWPORT),ve=new Tt().fromArray(Y),ne=new Tt().fromArray(re);function xe(V,le,me,Ae){let ie=new Uint8Array(4),ee=n.createTexture();n.bindTexture(V,ee),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<me;Ie++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,Ae,0,n.RGBA,n.UNSIGNED_BYTE,ie):n.texImage2D(le+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ie);return ee}let Q={};Q[n.TEXTURE_2D]=xe(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=xe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=xe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=xe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(n.DEPTH_TEST),o.setFunc(Cr),pe(!1),he(hu),K(n.CULL_FACE),ue(ti);function K(V){u[V]!==!0&&(n.enable(V),u[V]=!0)}function oe(V){u[V]!==!1&&(n.disable(V),u[V]=!1)}function ke(V,le){return h[V]!==le?(n.bindFramebuffer(V,le),h[V]=le,V===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=le),V===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=le),!0):!1}function be(V,le){let me=m,Ae=!1;if(V){me=f.get(le),me===void 0&&(me=[],f.set(le,me));let ie=V.textures;if(me.length!==ie.length||me[0]!==n.COLOR_ATTACHMENT0){for(let ee=0,Ie=ie.length;ee<Ie;ee++)me[ee]=n.COLOR_ATTACHMENT0+ee;me.length=ie.length,Ae=!0}}else me[0]!==n.BACK&&(me[0]=n.BACK,Ae=!0);Ae&&n.drawBuffers(me)}function Xe(V){return g!==V?(n.useProgram(V),g=V,!0):!1}let Ft={[nr]:n.FUNC_ADD,[Wf]:n.FUNC_SUBTRACT,[Xf]:n.FUNC_REVERSE_SUBTRACT};Ft[qf]=n.MIN,Ft[Zf]=n.MAX;let N={[Yf]:n.ZERO,[Qf]:n.ONE,[Jf]:n.SRC_COLOR,[ya]:n.SRC_ALPHA,[nd]:n.SRC_ALPHA_SATURATE,[ed]:n.DST_COLOR,[Kf]:n.DST_ALPHA,[$f]:n.ONE_MINUS_SRC_COLOR,[va]:n.ONE_MINUS_SRC_ALPHA,[td]:n.ONE_MINUS_DST_COLOR,[jf]:n.ONE_MINUS_DST_ALPHA,[id]:n.CONSTANT_COLOR,[rd]:n.ONE_MINUS_CONSTANT_COLOR,[sd]:n.CONSTANT_ALPHA,[od]:n.ONE_MINUS_CONSTANT_ALPHA};function ue(V,le,me,Ae,ie,ee,Ie,Ye,gt,ct){if(V===ti){x===!0&&(oe(n.BLEND),x=!1);return}if(x===!1&&(K(n.BLEND),x=!0),V!==Gf){if(V!==p||ct!==b){if((d!==nr||_!==nr)&&(n.blendEquation(n.FUNC_ADD),d=nr,_=nr),ct)switch(V){case Er:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case du:n.blendFunc(n.ONE,n.ONE);break;case pu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Er:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case du:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case pu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}y=null,v=null,w=null,A=null,L.set(0,0,0),R=0,p=V,b=ct}return}ie=ie||le,ee=ee||me,Ie=Ie||Ae,(le!==d||ie!==_)&&(n.blendEquationSeparate(Ft[le],Ft[ie]),d=le,_=ie),(me!==y||Ae!==v||ee!==w||Ie!==A)&&(n.blendFuncSeparate(N[me],N[Ae],N[ee],N[Ie]),y=me,v=Ae,w=ee,A=Ie),(Ye.equals(L)===!1||gt!==R)&&(n.blendColor(Ye.r,Ye.g,Ye.b,gt),L.copy(Ye),R=gt),p=V,b=!1}function ge(V,le){V.side===ft?oe(n.CULL_FACE):K(n.CULL_FACE);let me=V.side===rn;le&&(me=!me),pe(me),V.blending===Er&&V.transparent===!1?ue(ti):ue(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),s.setMask(V.colorWrite);let Ae=V.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Se(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):oe(n.SAMPLE_ALPHA_TO_COVERAGE)}function pe(V){M!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),M=V)}function he(V){V!==zf?(K(n.CULL_FACE),V!==E&&(V===hu?n.cullFace(n.BACK):V===Vf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):oe(n.CULL_FACE),E=V}function We(V){V!==C&&(I&&n.lineWidth(V),C=V)}function Se(V,le,me){V?(K(n.POLYGON_OFFSET_FILL),(k!==le||F!==me)&&(n.polygonOffset(le,me),k=le,F=me)):oe(n.POLYGON_OFFSET_FILL)}function Ne(V){V?K(n.SCISSOR_TEST):oe(n.SCISSOR_TEST)}function lt(V){V===void 0&&(V=n.TEXTURE0+B-1),H!==V&&(n.activeTexture(V),H=V)}function qe(V,le,me){me===void 0&&(H===null?me=n.TEXTURE0+B-1:me=H);let Ae=U[me];Ae===void 0&&(Ae={type:void 0,texture:void 0},U[me]=Ae),(Ae.type!==V||Ae.texture!==le)&&(H!==me&&(n.activeTexture(me),H=me),n.bindTexture(V,le||Q[V]),Ae.type=V,Ae.texture=le)}function P(){let V=U[H];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function X(){try{n.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function j(){try{n.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function te(){try{n.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ce(){try{n.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function fe(){try{n.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Re(){try{n.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Le(){try{n.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ae(){try{n.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Me(V){ve.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),ve.copy(V))}function Oe(V){ne.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),ne.copy(V))}function De(V,le){let me=l.get(le);me===void 0&&(me=new WeakMap,l.set(le,me));let Ae=me.get(V);Ae===void 0&&(Ae=n.getUniformBlockIndex(le,V.name),me.set(V,Ae))}function _e(V,le){let Ae=l.get(le).get(V);c.get(le)!==Ae&&(n.uniformBlockBinding(le,Ae,V.__bindingPointIndex),c.set(le,Ae))}function Ze(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},H=null,U={},h={},f=new WeakMap,m=[],g=null,x=!1,p=null,d=null,y=null,v=null,_=null,w=null,A=null,L=new se(0,0,0),R=0,b=!1,M=null,E=null,C=null,k=null,F=null,ve.set(0,0,n.canvas.width,n.canvas.height),ne.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:K,disable:oe,bindFramebuffer:ke,drawBuffers:be,useProgram:Xe,setBlending:ue,setMaterial:ge,setFlipSided:pe,setCullFace:he,setLineWidth:We,setPolygonOffset:Se,setScissorTest:Ne,activeTexture:lt,bindTexture:qe,unbindTexture:P,compressedTexImage2D:S,compressedTexImage3D:X,texImage2D:Le,texImage3D:ae,updateUBOMapping:De,uniformBlockBinding:_e,texStorage2D:fe,texStorage3D:Re,texSubImage2D:j,texSubImage3D:te,compressedTexSubImage2D:Z,compressedTexSubImage3D:Ce,scissor:Me,viewport:Oe,reset:Ze}}function Dy(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new st,u=new WeakMap,h,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return m?new OffscreenCanvas(P,S):ho("canvas")}function x(P,S,X){let j=1,te=qe(P);if((te.width>X||te.height>X)&&(j=X/Math.max(te.width,te.height)),j<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Z=Math.floor(j*te.width),Ce=Math.floor(j*te.height);h===void 0&&(h=g(Z,Ce));let fe=S?g(Z,Ce):h;return fe.width=Z,fe.height=Ce,fe.getContext("2d").drawImage(P,0,0,Z,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+Z+"x"+Ce+")."),fe}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),P;return P}function p(P){return P.generateMipmaps}function d(P){n.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(P,S,X,j,te=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Z=S;if(S===n.RED&&(X===n.FLOAT&&(Z=n.R32F),X===n.HALF_FLOAT&&(Z=n.R16F),X===n.UNSIGNED_BYTE&&(Z=n.R8)),S===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(Z=n.R8UI),X===n.UNSIGNED_SHORT&&(Z=n.R16UI),X===n.UNSIGNED_INT&&(Z=n.R32UI),X===n.BYTE&&(Z=n.R8I),X===n.SHORT&&(Z=n.R16I),X===n.INT&&(Z=n.R32I)),S===n.RG&&(X===n.FLOAT&&(Z=n.RG32F),X===n.HALF_FLOAT&&(Z=n.RG16F),X===n.UNSIGNED_BYTE&&(Z=n.RG8)),S===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(Z=n.RG8UI),X===n.UNSIGNED_SHORT&&(Z=n.RG16UI),X===n.UNSIGNED_INT&&(Z=n.RG32UI),X===n.BYTE&&(Z=n.RG8I),X===n.SHORT&&(Z=n.RG16I),X===n.INT&&(Z=n.RG32I)),S===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),X===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),X===n.UNSIGNED_INT&&(Z=n.RGB32UI),X===n.BYTE&&(Z=n.RGB8I),X===n.SHORT&&(Z=n.RGB16I),X===n.INT&&(Z=n.RGB32I)),S===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),X===n.UNSIGNED_INT&&(Z=n.RGBA32UI),X===n.BYTE&&(Z=n.RGBA8I),X===n.SHORT&&(Z=n.RGBA16I),X===n.INT&&(Z=n.RGBA32I)),S===n.RGB&&(X===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),S===n.RGBA){let Ce=te?co:rt.getTransfer(j);X===n.FLOAT&&(Z=n.RGBA32F),X===n.HALF_FLOAT&&(Z=n.RGBA16F),X===n.UNSIGNED_BYTE&&(Z=Ce===ht?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function _(P,S){let X;return P?S===null||S===ar||S===As?X=n.DEPTH24_STENCIL8:S===gi?X=n.DEPTH32F_STENCIL8:S===ws&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ar||S===As?X=n.DEPTH_COMPONENT24:S===gi?X=n.DEPTH_COMPONENT32F:S===ws&&(X=n.DEPTH_COMPONENT16),X}function w(P,S){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==Un&&P.minFilter!==Kn?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function A(P){let S=P.target;S.removeEventListener("dispose",A),R(S),S.isVideoTexture&&u.delete(S)}function L(P){let S=P.target;S.removeEventListener("dispose",L),M(S)}function R(P){let S=i.get(P);if(S.__webglInit===void 0)return;let X=P.source,j=f.get(X);if(j){let te=j[S.__cacheKey];te.usedTimes--,te.usedTimes===0&&b(P),Object.keys(j).length===0&&f.delete(X)}i.remove(P)}function b(P){let S=i.get(P);n.deleteTexture(S.__webglTexture);let X=P.source,j=f.get(X);delete j[S.__cacheKey],o.memory.textures--}function M(P){let S=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let te=0;te<S.__webglFramebuffer[j].length;te++)n.deleteFramebuffer(S.__webglFramebuffer[j][te]);else n.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)n.deleteFramebuffer(S.__webglFramebuffer[j]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let X=P.textures;for(let j=0,te=X.length;j<te;j++){let Z=i.get(X[j]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(X[j])}i.remove(P)}let E=0;function C(){E=0}function k(){let P=E;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),E+=1,P}function F(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function B(P,S){let X=i.get(P);if(P.isVideoTexture&&Ne(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&X.__version!==P.version){let j=P.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(X,P,S);return}}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+S)}function I(P,S){let X=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){Q(X,P,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+S)}function z(P,S){let X=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){Q(X,P,S);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+S)}function D(P,S){let X=i.get(P);if(P.version>0&&X.__version!==P.version){K(X,P,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+S)}let H={[ba]:n.REPEAT,[tr]:n.CLAMP_TO_EDGE,[Ma]:n.MIRRORED_REPEAT},U={[Un]:n.NEAREST,[gd]:n.NEAREST_MIPMAP_NEAREST,[Ao]:n.NEAREST_MIPMAP_LINEAR,[Kn]:n.LINEAR,[$a]:n.LINEAR_MIPMAP_NEAREST,[pi]:n.LINEAR_MIPMAP_LINEAR},Y={[vd]:n.NEVER,[Ad]:n.ALWAYS,[bd]:n.LESS,[Eu]:n.LEQUAL,[Md]:n.EQUAL,[Td]:n.GEQUAL,[Sd]:n.GREATER,[wd]:n.NOTEQUAL};function re(P,S){if(S.type===gi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Kn||S.magFilter===$a||S.magFilter===Ao||S.magFilter===pi||S.minFilter===Kn||S.minFilter===$a||S.minFilter===Ao||S.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,H[S.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,H[S.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,H[S.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,U[S.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,U[S.minFilter]),S.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Y[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Un||S.minFilter!==Ao&&S.minFilter!==pi||S.type===gi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function ve(P,S){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",A));let j=S.source,te=f.get(j);te===void 0&&(te={},f.set(j,te));let Z=F(S);if(Z!==P.__cacheKey){te[Z]===void 0&&(te[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),te[Z].usedTimes++;let Ce=te[P.__cacheKey];Ce!==void 0&&(te[P.__cacheKey].usedTimes--,Ce.usedTimes===0&&b(S)),P.__cacheKey=Z,P.__webglTexture=te[Z].texture}return X}function ne(P,S,X){return Math.floor(Math.floor(P/X)/S)}function xe(P,S,X,j){let Z=P.updateRanges;if(Z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,X,j,S.data);else{Z.sort((ae,Me)=>ae.start-Me.start);let Ce=0;for(let ae=1;ae<Z.length;ae++){let Me=Z[Ce],Oe=Z[ae],De=Me.start+Me.count,_e=ne(Oe.start,S.width,4),Ze=ne(Me.start,S.width,4);Oe.start<=De+1&&_e===Ze&&ne(Oe.start+Oe.count-1,S.width,4)===_e?Me.count=Math.max(Me.count,Oe.start+Oe.count-Me.start):(++Ce,Z[Ce]=Oe)}Z.length=Ce+1;let fe=n.getParameter(n.UNPACK_ROW_LENGTH),Re=n.getParameter(n.UNPACK_SKIP_PIXELS),Le=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let ae=0,Me=Z.length;ae<Me;ae++){let Oe=Z[ae],De=Math.floor(Oe.start/4),_e=Math.ceil(Oe.count/4),Ze=De%S.width,V=Math.floor(De/S.width),le=_e,me=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ze),n.pixelStorei(n.UNPACK_SKIP_ROWS,V),t.texSubImage2D(n.TEXTURE_2D,0,Ze,V,le,me,X,j,S.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,fe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Re),n.pixelStorei(n.UNPACK_SKIP_ROWS,Le)}}function Q(P,S,X){let j=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(j=n.TEXTURE_3D);let te=ve(P,S),Z=S.source;t.bindTexture(j,P.__webglTexture,n.TEXTURE0+X);let Ce=i.get(Z);if(Z.version!==Ce.__version||te===!0){t.activeTexture(n.TEXTURE0+X);let fe=rt.getPrimaries(rt.workingColorSpace),Re=S.colorSpace===Oi?null:rt.getPrimaries(S.colorSpace),Le=S.colorSpace===Oi||fe===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let ae=x(S.image,!1,r.maxTextureSize);ae=lt(S,ae);let Me=s.convert(S.format,S.colorSpace),Oe=s.convert(S.type),De=v(S.internalFormat,Me,Oe,S.colorSpace,S.isVideoTexture);re(j,S);let _e,Ze=S.mipmaps,V=S.isVideoTexture!==!0,le=Ce.__version===void 0||te===!0,me=Z.dataReady,Ae=w(S,ae);if(S.isDepthTexture)De=_(S.format===Es,S.type),le&&(V?t.texStorage2D(n.TEXTURE_2D,1,De,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,De,ae.width,ae.height,0,Me,Oe,null));else if(S.isDataTexture)if(Ze.length>0){V&&le&&t.texStorage2D(n.TEXTURE_2D,Ae,De,Ze[0].width,Ze[0].height);for(let ie=0,ee=Ze.length;ie<ee;ie++)_e=Ze[ie],V?me&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,_e.width,_e.height,Me,Oe,_e.data):t.texImage2D(n.TEXTURE_2D,ie,De,_e.width,_e.height,0,Me,Oe,_e.data);S.generateMipmaps=!1}else V?(le&&t.texStorage2D(n.TEXTURE_2D,Ae,De,ae.width,ae.height),me&&xe(S,ae,Me,Oe)):t.texImage2D(n.TEXTURE_2D,0,De,ae.width,ae.height,0,Me,Oe,ae.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){V&&le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,De,Ze[0].width,Ze[0].height,ae.depth);for(let ie=0,ee=Ze.length;ie<ee;ie++)if(_e=Ze[ie],S.format!==Fn)if(Me!==null)if(V){if(me)if(S.layerUpdates.size>0){let Ie=Nu(_e.width,_e.height,S.format,S.type);for(let Ye of S.layerUpdates){let gt=_e.data.subarray(Ye*Ie/_e.data.BYTES_PER_ELEMENT,(Ye+1)*Ie/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,Ye,_e.width,_e.height,1,Me,gt)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,_e.width,_e.height,ae.depth,Me,_e.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,De,_e.width,_e.height,ae.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,_e.width,_e.height,ae.depth,Me,Oe,_e.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,De,_e.width,_e.height,ae.depth,0,Me,Oe,_e.data)}else{V&&le&&t.texStorage2D(n.TEXTURE_2D,Ae,De,Ze[0].width,Ze[0].height);for(let ie=0,ee=Ze.length;ie<ee;ie++)_e=Ze[ie],S.format!==Fn?Me!==null?V?me&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,_e.width,_e.height,Me,_e.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,De,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?me&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,_e.width,_e.height,Me,Oe,_e.data):t.texImage2D(n.TEXTURE_2D,ie,De,_e.width,_e.height,0,Me,Oe,_e.data)}else if(S.isDataArrayTexture)if(V){if(le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,De,ae.width,ae.height,ae.depth),me)if(S.layerUpdates.size>0){let ie=Nu(ae.width,ae.height,S.format,S.type);for(let ee of S.layerUpdates){let Ie=ae.data.subarray(ee*ie/ae.data.BYTES_PER_ELEMENT,(ee+1)*ie/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,ae.width,ae.height,1,Me,Oe,Ie)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Me,Oe,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,De,ae.width,ae.height,ae.depth,0,Me,Oe,ae.data);else if(S.isData3DTexture)V?(le&&t.texStorage3D(n.TEXTURE_3D,Ae,De,ae.width,ae.height,ae.depth),me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Me,Oe,ae.data)):t.texImage3D(n.TEXTURE_3D,0,De,ae.width,ae.height,ae.depth,0,Me,Oe,ae.data);else if(S.isFramebufferTexture){if(le)if(V)t.texStorage2D(n.TEXTURE_2D,Ae,De,ae.width,ae.height);else{let ie=ae.width,ee=ae.height;for(let Ie=0;Ie<Ae;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,De,ie,ee,0,Me,Oe,null),ie>>=1,ee>>=1}}else if(Ze.length>0){if(V&&le){let ie=qe(Ze[0]);t.texStorage2D(n.TEXTURE_2D,Ae,De,ie.width,ie.height)}for(let ie=0,ee=Ze.length;ie<ee;ie++)_e=Ze[ie],V?me&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Me,Oe,_e):t.texImage2D(n.TEXTURE_2D,ie,De,Me,Oe,_e);S.generateMipmaps=!1}else if(V){if(le){let ie=qe(ae);t.texStorage2D(n.TEXTURE_2D,Ae,De,ie.width,ie.height)}me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,Oe,ae)}else t.texImage2D(n.TEXTURE_2D,0,De,Me,Oe,ae);p(S)&&d(j),Ce.__version=Z.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function K(P,S,X){if(S.image.length!==6)return;let j=ve(P,S),te=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+X);let Z=i.get(te);if(te.version!==Z.__version||j===!0){t.activeTexture(n.TEXTURE0+X);let Ce=rt.getPrimaries(rt.workingColorSpace),fe=S.colorSpace===Oi?null:rt.getPrimaries(S.colorSpace),Re=S.colorSpace===Oi||Ce===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let Le=S.isCompressedTexture||S.image[0].isCompressedTexture,ae=S.image[0]&&S.image[0].isDataTexture,Me=[];for(let ee=0;ee<6;ee++)!Le&&!ae?Me[ee]=x(S.image[ee],!0,r.maxCubemapSize):Me[ee]=ae?S.image[ee].image:S.image[ee],Me[ee]=lt(S,Me[ee]);let Oe=Me[0],De=s.convert(S.format,S.colorSpace),_e=s.convert(S.type),Ze=v(S.internalFormat,De,_e,S.colorSpace),V=S.isVideoTexture!==!0,le=Z.__version===void 0||j===!0,me=te.dataReady,Ae=w(S,Oe);re(n.TEXTURE_CUBE_MAP,S);let ie;if(Le){V&&le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,Ze,Oe.width,Oe.height);for(let ee=0;ee<6;ee++){ie=Me[ee].mipmaps;for(let Ie=0;Ie<ie.length;Ie++){let Ye=ie[Ie];S.format!==Fn?De!==null?V?me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie,0,0,Ye.width,Ye.height,De,Ye.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie,Ze,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie,0,0,Ye.width,Ye.height,De,_e,Ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie,Ze,Ye.width,Ye.height,0,De,_e,Ye.data)}}}else{if(ie=S.mipmaps,V&&le){ie.length>0&&Ae++;let ee=qe(Me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,Ze,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(ae){V?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Me[ee].width,Me[ee].height,De,_e,Me[ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ze,Me[ee].width,Me[ee].height,0,De,_e,Me[ee].data);for(let Ie=0;Ie<ie.length;Ie++){let gt=ie[Ie].image[ee].image;V?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie+1,0,0,gt.width,gt.height,De,_e,gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie+1,Ze,gt.width,gt.height,0,De,_e,gt.data)}}else{V?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,De,_e,Me[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ze,De,_e,Me[ee]);for(let Ie=0;Ie<ie.length;Ie++){let Ye=ie[Ie];V?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie+1,0,0,De,_e,Ye.image[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie+1,Ze,De,_e,Ye.image[ee])}}}p(S)&&d(n.TEXTURE_CUBE_MAP),Z.__version=te.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function oe(P,S,X,j,te,Z){let Ce=s.convert(X.format,X.colorSpace),fe=s.convert(X.type),Re=v(X.internalFormat,Ce,fe,X.colorSpace),Le=i.get(S),ae=i.get(X);if(ae.__renderTarget=S,!Le.__hasExternalTextures){let Me=Math.max(1,S.width>>Z),Oe=Math.max(1,S.height>>Z);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,Z,Re,Me,Oe,S.depth,0,Ce,fe,null):t.texImage2D(te,Z,Re,Me,Oe,0,Ce,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Se(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,te,ae.__webglTexture,0,We(S)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,te,ae.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(P,S,X){if(n.bindRenderbuffer(n.RENDERBUFFER,P),S.depthBuffer){let j=S.depthTexture,te=j&&j.isDepthTexture?j.type:null,Z=_(S.stencilBuffer,te),Ce=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=We(S);Se(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,Z,S.width,S.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,Z,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Z,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,P)}else{let j=S.textures;for(let te=0;te<j.length;te++){let Z=j[te],Ce=s.convert(Z.format,Z.colorSpace),fe=s.convert(Z.type),Re=v(Z.internalFormat,Ce,fe,Z.colorSpace),Le=We(S);X&&Se(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,Re,S.width,S.height):Se(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le,Re,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Re,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function be(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(S.depthTexture);j.__renderTarget=S,(!j.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),B(S.depthTexture,0);let te=j.__webglTexture,Z=We(S);if(S.depthTexture.format===ms)Se(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0);else if(S.depthTexture.format===Es)Se(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function Xe(P){let S=i.get(P),X=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let j=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),j){let te=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,j.removeEventListener("dispose",te)};j.addEventListener("dispose",te),S.__depthDisposeCallback=te}S.__boundDepthTexture=j}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let j=P.texture.mipmaps;j&&j.length>0?be(S.__webglFramebuffer[0],P):be(S.__webglFramebuffer,P)}else if(X){S.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[j]),S.__webglDepthbuffer[j]===void 0)S.__webglDepthbuffer[j]=n.createRenderbuffer(),ke(S.__webglDepthbuffer[j],P,!1);else{let te=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,Z)}}else{let j=P.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ke(S.__webglDepthbuffer,P,!1);else{let te=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,Z)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ft(P,S,X){let j=i.get(P);S!==void 0&&oe(j.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Xe(P)}function N(P){let S=P.texture,X=i.get(P),j=i.get(S);P.addEventListener("dispose",L);let te=P.textures,Z=P.isWebGLCubeRenderTarget===!0,Ce=te.length>1;if(Ce||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=S.version,o.memory.textures++),Z){X.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer[fe]=[];for(let Re=0;Re<S.mipmaps.length;Re++)X.__webglFramebuffer[fe][Re]=n.createFramebuffer()}else X.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer=[];for(let fe=0;fe<S.mipmaps.length;fe++)X.__webglFramebuffer[fe]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let fe=0,Re=te.length;fe<Re;fe++){let Le=i.get(te[fe]);Le.__webglTexture===void 0&&(Le.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Se(P)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let fe=0;fe<te.length;fe++){let Re=te[fe];X.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[fe]);let Le=s.convert(Re.format,Re.colorSpace),ae=s.convert(Re.type),Me=v(Re.internalFormat,Le,ae,Re.colorSpace,P.isXRRenderTarget===!0),Oe=We(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,Me,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,X.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),ke(X.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),re(n.TEXTURE_CUBE_MAP,S);for(let fe=0;fe<6;fe++)if(S.mipmaps&&S.mipmaps.length>0)for(let Re=0;Re<S.mipmaps.length;Re++)oe(X.__webglFramebuffer[fe][Re],P,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Re);else oe(X.__webglFramebuffer[fe],P,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);p(S)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let fe=0,Re=te.length;fe<Re;fe++){let Le=te[fe],ae=i.get(Le),Me=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Me=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Me,ae.__webglTexture),re(Me,Le),oe(X.__webglFramebuffer,P,Le,n.COLOR_ATTACHMENT0+fe,Me,0),p(Le)&&d(Me)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(fe=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,j.__webglTexture),re(fe,S),S.mipmaps&&S.mipmaps.length>0)for(let Re=0;Re<S.mipmaps.length;Re++)oe(X.__webglFramebuffer[Re],P,S,n.COLOR_ATTACHMENT0,fe,Re);else oe(X.__webglFramebuffer,P,S,n.COLOR_ATTACHMENT0,fe,0);p(S)&&d(fe),t.unbindTexture()}P.depthBuffer&&Xe(P)}function ue(P){let S=P.textures;for(let X=0,j=S.length;X<j;X++){let te=S[X];if(p(te)){let Z=y(P),Ce=i.get(te).__webglTexture;t.bindTexture(Z,Ce),d(Z),t.unbindTexture()}}}let ge=[],pe=[];function he(P){if(P.samples>0){if(Se(P)===!1){let S=P.textures,X=P.width,j=P.height,te=n.COLOR_BUFFER_BIT,Z=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(P),fe=S.length>1;if(fe)for(let Le=0;Le<S.length;Le++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);let Re=P.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Le=0;Le<S.length;Le++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Le]);let ae=i.get(S[Le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ae,0)}n.blitFramebuffer(0,0,X,j,0,0,X,j,te,n.NEAREST),c===!0&&(ge.length=0,pe.length=0,ge.push(n.COLOR_ATTACHMENT0+Le),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ge.push(Z),pe.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,pe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let Le=0;Le<S.length;Le++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Le]);let ae=i.get(S[Le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let S=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function We(P){return Math.min(r.maxSamples,P.samples)}function Se(P){let S=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ne(P){let S=o.render.frame;u.get(P)!==S&&(u.set(P,S),P.update())}function lt(P,S){let X=P.colorSpace,j=P.format,te=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==Rr&&X!==Oi&&(rt.getTransfer(X)===ht?(j!==Fn||te!==mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),S}function qe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=C,this.setTexture2D=B,this.setTexture2DArray=I,this.setTexture3D=z,this.setTextureCube=D,this.rebindTextures=Ft,this.setupRenderTarget=N,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=Se}function Uy(n,e){function t(i,r=Oi){let s,o=rt.getTransfer(r);if(i===mi)return n.UNSIGNED_BYTE;if(i===ja)return n.UNSIGNED_SHORT_4_4_4_4;if(i===el)return n.UNSIGNED_SHORT_5_5_5_1;if(i===vu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===bu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===_u)return n.BYTE;if(i===yu)return n.SHORT;if(i===ws)return n.UNSIGNED_SHORT;if(i===Ka)return n.INT;if(i===ar)return n.UNSIGNED_INT;if(i===gi)return n.FLOAT;if(i===Ts)return n.HALF_FLOAT;if(i===Mu)return n.ALPHA;if(i===Su)return n.RGB;if(i===Fn)return n.RGBA;if(i===ms)return n.DEPTH_COMPONENT;if(i===Es)return n.DEPTH_STENCIL;if(i===wu)return n.RED;if(i===tl)return n.RED_INTEGER;if(i===Tu)return n.RG;if(i===nl)return n.RG_INTEGER;if(i===il)return n.RGBA_INTEGER;if(i===Eo||i===Co||i===Ro||i===Lo)if(o===ht)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Eo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Co)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ro)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Lo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Eo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Co)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ro)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Lo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rl||i===sl||i===ol||i===al)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===rl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ol)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===al)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ll||i===cl||i===ul)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ll||i===cl)return o===ht?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ul)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===hl||i===fl||i===dl||i===pl||i===ml||i===gl||i===xl||i===_l||i===yl||i===vl||i===bl||i===Ml||i===Sl||i===wl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===hl)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fl)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===dl)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===pl)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ml)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gl)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xl)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_l)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yl)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vl)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bl)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ml)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sl)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wl)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Tl||i===Al||i===El)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Tl)return o===ht?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Al)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===El)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Cl||i===Rl||i===Ll||i===Pl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Cl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Rl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ll)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Pl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===As?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function Oy(n,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,Iu(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function r(p,d,y,v,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(p,d):d.isMeshToonMaterial?(s(p,d),h(p,d)):d.isMeshPhongMaterial?(s(p,d),u(p,d)):d.isMeshStandardMaterial?(s(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,_)):d.isMeshMatcapMaterial?(s(p,d),g(p,d)):d.isMeshDepthMaterial?s(p,d):d.isMeshDistanceMaterial?(s(p,d),x(p,d)):d.isMeshNormalMaterial?s(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?c(p,d,y,v):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===rn&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===rn&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let y=e.get(d),v=y.envMap,_=y.envMapRotation;v&&(p.envMap.value=v,Nr.copy(_),Nr.x*=-1,Nr.y*=-1,Nr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Nr.y*=-1,Nr.z*=-1),p.envMapRotation.value.setFromMatrix4(By.makeRotationFromEuler(Nr)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,y,v){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*y,p.scale.value=v*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function h(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,y){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===rn&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function x(p,d){let y=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function zy(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){let _=v.program;i.uniformBlockBinding(y,_)}function l(y,v){let _=r[y.id];_===void 0&&(g(y),_=u(y),r[y.id]=_,y.addEventListener("dispose",p));let w=v.program;i.updateUBOMapping(y,w);let A=e.render.frame;s[y.id]!==A&&(f(y),s[y.id]=A)}function u(y){let v=h();y.__bindingPointIndex=v;let _=n.createBuffer(),w=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,w,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,_),_}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let v=r[y.id],_=y.uniforms,w=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let A=0,L=_.length;A<L;A++){let R=Array.isArray(_[A])?_[A]:[_[A]];for(let b=0,M=R.length;b<M;b++){let E=R[b];if(m(E,A,b,w)===!0){let C=E.__offset,k=Array.isArray(E.value)?E.value:[E.value],F=0;for(let B=0;B<k.length;B++){let I=k[B],z=x(I);typeof I=="number"||typeof I=="boolean"?(E.__data[0]=I,n.bufferSubData(n.UNIFORM_BUFFER,C+F,E.__data)):I.isMatrix3?(E.__data[0]=I.elements[0],E.__data[1]=I.elements[1],E.__data[2]=I.elements[2],E.__data[3]=0,E.__data[4]=I.elements[3],E.__data[5]=I.elements[4],E.__data[6]=I.elements[5],E.__data[7]=0,E.__data[8]=I.elements[6],E.__data[9]=I.elements[7],E.__data[10]=I.elements[8],E.__data[11]=0):(I.toArray(E.__data,F),F+=z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(y,v,_,w){let A=y.value,L=v+"_"+_;if(w[L]===void 0)return typeof A=="number"||typeof A=="boolean"?w[L]=A:w[L]=A.clone(),!0;{let R=w[L];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return w[L]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function g(y){let v=y.uniforms,_=0,w=16;for(let L=0,R=v.length;L<R;L++){let b=Array.isArray(v[L])?v[L]:[v[L]];for(let M=0,E=b.length;M<E;M++){let C=b[M],k=Array.isArray(C.value)?C.value:[C.value];for(let F=0,B=k.length;F<B;F++){let I=k[F],z=x(I),D=_%w,H=D%z.boundary,U=D+H;_+=H,U!==0&&w-U<z.storage&&(_+=w-U),C.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=_,_+=z.storage}}}let A=_%w;return A>0&&(_+=w-A),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function p(y){let v=y.target;v.removeEventListener("dispose",p);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function d(){for(let y in r)n.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:c,update:l,dispose:d}}var pg,mg,gg,xg,_g,yg,vg,bg,Mg,Sg,wg,Tg,Ag,Eg,Cg,Rg,Lg,Pg,Ig,kg,Dg,Ug,Ng,Fg,Bg,Og,zg,Vg,Hg,Gg,Wg,Xg,qg,Zg,Yg,Qg,Jg,$g,Kg,jg,e1,t1,n1,i1,r1,s1,o1,a1,l1,c1,u1,h1,f1,d1,p1,m1,g1,x1,_1,y1,v1,b1,M1,S1,w1,T1,A1,E1,C1,R1,L1,P1,I1,k1,D1,U1,N1,F1,B1,O1,z1,V1,H1,G1,W1,X1,q1,Z1,Y1,Q1,J1,$1,K1,j1,ex,tx,nx,ix,rx,sx,ox,ax,lx,cx,ux,hx,fx,dx,px,mx,gx,xx,_x,yx,vx,bx,Mx,Sx,wx,Tx,Ax,Ex,Cx,Rx,Lx,Px,Ix,kx,Dx,Ux,Nx,Fx,Bx,Ox,zx,Vx,Hx,Gx,Wx,Xx,qx,Je,ye,xi,Il,Ur,Zx,Ls,Id,Br,Bu,kd,Ou,zu,Vu,Hu,Fr,Rs,Dd,e_,Ul,np,Bd,ip,rp,sp,Od,zd,Vd,Hd,Gd,Wu,Xu,qu,Gu,Ps,$_,K_,qd,Dl,ay,ly,uy,_y,Yu,Qu,Ty,Ry,Ly,Iy,Ny,Fy,Ju,$u,Nr,By,Nl,En=nt(()=>{Fu();Fu();pg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mg=`#ifdef USE_ALPHAHASH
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
#endif`,gg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_g=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vg=`#ifdef USE_AOMAP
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
#endif`,bg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mg=`#ifdef USE_BATCHING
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
#endif`,Sg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ag=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Eg=`#ifdef USE_IRIDESCENCE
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
#endif`,Cg=`#ifdef USE_BUMPMAP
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
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ug=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ng=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fg=`#define PI 3.141592653589793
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
} // validated`,Bg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Og=`vec3 transformedNormal = objectNormal;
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
#endif`,zg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qg=`#ifdef USE_ENVMAP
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
#endif`,Zg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jg=`#ifdef USE_ENVMAP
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
#endif`,$g=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t1=`#ifdef USE_GRADIENTMAP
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
}`,n1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s1=`uniform bool receiveShadow;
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
#endif`,o1=`#ifdef USE_ENVMAP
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
#endif`,a1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h1=`PhysicalMaterial material;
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
#endif`,f1=`struct PhysicalMaterial {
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
}`,d1=`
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
#endif`,p1=`#if defined( RE_IndirectDiffuse )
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
#endif`,m1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S1=`#if defined( USE_POINTS_UV )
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
#endif`,w1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,C1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R1=`#ifdef USE_MORPHTARGETS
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
#endif`,L1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,N1=`#ifdef USE_NORMALMAP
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
#endif`,F1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,K1=`float getShadowMask() {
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
}`,j1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ex=`#ifdef USE_SKINNING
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
#endif`,tx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nx=`#ifdef USE_SKINNING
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
#endif`,ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ox=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ax=`#ifdef USE_TRANSMISSION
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
#endif`,lx=`#ifdef USE_TRANSMISSION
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
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,px=`uniform sampler2D t2D;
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_x=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yx=`#include <common>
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
}`,vx=`#if DEPTH_PACKING == 3200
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
}`,bx=`#define DISTANCE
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
}`,Mx=`#define DISTANCE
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`uniform float scale;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Ex=`#include <common>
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Rx=`#define LAMBERT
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
}`,Lx=`#define LAMBERT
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
}`,Px=`#define MATCAP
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
}`,Ix=`#define MATCAP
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
}`,kx=`#define NORMAL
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
}`,Dx=`#define NORMAL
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
}`,Ux=`#define PHONG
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
}`,Nx=`#define PHONG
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
}`,Fx=`#define STANDARD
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
}`,Bx=`#define STANDARD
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
}`,Ox=`#define TOON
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
}`,zx=`#define TOON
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
}`,Vx=`uniform float size;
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
}`,Hx=`uniform vec3 diffuse;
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
}`,Gx=`#include <common>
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
}`,Wx=`uniform vec3 color;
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
}`,Xx=`uniform float rotation;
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
}`,qx=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:pg,alphahash_pars_fragment:mg,alphamap_fragment:gg,alphamap_pars_fragment:xg,alphatest_fragment:_g,alphatest_pars_fragment:yg,aomap_fragment:vg,aomap_pars_fragment:bg,batching_pars_vertex:Mg,batching_vertex:Sg,begin_vertex:wg,beginnormal_vertex:Tg,bsdfs:Ag,iridescence_fragment:Eg,bumpmap_pars_fragment:Cg,clipping_planes_fragment:Rg,clipping_planes_pars_fragment:Lg,clipping_planes_pars_vertex:Pg,clipping_planes_vertex:Ig,color_fragment:kg,color_pars_fragment:Dg,color_pars_vertex:Ug,color_vertex:Ng,common:Fg,cube_uv_reflection_fragment:Bg,defaultnormal_vertex:Og,displacementmap_pars_vertex:zg,displacementmap_vertex:Vg,emissivemap_fragment:Hg,emissivemap_pars_fragment:Gg,colorspace_fragment:Wg,colorspace_pars_fragment:Xg,envmap_fragment:qg,envmap_common_pars_fragment:Zg,envmap_pars_fragment:Yg,envmap_pars_vertex:Qg,envmap_physical_pars_fragment:o1,envmap_vertex:Jg,fog_vertex:$g,fog_pars_vertex:Kg,fog_fragment:jg,fog_pars_fragment:e1,gradientmap_pars_fragment:t1,lightmap_pars_fragment:n1,lights_lambert_fragment:i1,lights_lambert_pars_fragment:r1,lights_pars_begin:s1,lights_toon_fragment:a1,lights_toon_pars_fragment:l1,lights_phong_fragment:c1,lights_phong_pars_fragment:u1,lights_physical_fragment:h1,lights_physical_pars_fragment:f1,lights_fragment_begin:d1,lights_fragment_maps:p1,lights_fragment_end:m1,logdepthbuf_fragment:g1,logdepthbuf_pars_fragment:x1,logdepthbuf_pars_vertex:_1,logdepthbuf_vertex:y1,map_fragment:v1,map_pars_fragment:b1,map_particle_fragment:M1,map_particle_pars_fragment:S1,metalnessmap_fragment:w1,metalnessmap_pars_fragment:T1,morphinstance_vertex:A1,morphcolor_vertex:E1,morphnormal_vertex:C1,morphtarget_pars_vertex:R1,morphtarget_vertex:L1,normal_fragment_begin:P1,normal_fragment_maps:I1,normal_pars_fragment:k1,normal_pars_vertex:D1,normal_vertex:U1,normalmap_pars_fragment:N1,clearcoat_normal_fragment_begin:F1,clearcoat_normal_fragment_maps:B1,clearcoat_pars_fragment:O1,iridescence_pars_fragment:z1,opaque_fragment:V1,packing:H1,premultiplied_alpha_fragment:G1,project_vertex:W1,dithering_fragment:X1,dithering_pars_fragment:q1,roughnessmap_fragment:Z1,roughnessmap_pars_fragment:Y1,shadowmap_pars_fragment:Q1,shadowmap_pars_vertex:J1,shadowmap_vertex:$1,shadowmask_pars_fragment:K1,skinbase_vertex:j1,skinning_pars_vertex:ex,skinning_vertex:tx,skinnormal_vertex:nx,specularmap_fragment:ix,specularmap_pars_fragment:rx,tonemapping_fragment:sx,tonemapping_pars_fragment:ox,transmission_fragment:ax,transmission_pars_fragment:lx,uv_pars_fragment:cx,uv_pars_vertex:ux,uv_vertex:hx,worldpos_vertex:fx,background_vert:dx,background_frag:px,backgroundCube_vert:mx,backgroundCube_frag:gx,cube_vert:xx,cube_frag:_x,depth_vert:yx,depth_frag:vx,distanceRGBA_vert:bx,distanceRGBA_frag:Mx,equirect_vert:Sx,equirect_frag:wx,linedashed_vert:Tx,linedashed_frag:Ax,meshbasic_vert:Ex,meshbasic_frag:Cx,meshlambert_vert:Rx,meshlambert_frag:Lx,meshmatcap_vert:Px,meshmatcap_frag:Ix,meshnormal_vert:kx,meshnormal_frag:Dx,meshphong_vert:Ux,meshphong_frag:Nx,meshphysical_vert:Fx,meshphysical_frag:Bx,meshtoon_vert:Ox,meshtoon_frag:zx,points_vert:Vx,points_frag:Hx,shadow_vert:Gx,shadow_frag:Wx,sprite_vert:Xx,sprite_frag:qx},ye={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},xi={basic:{uniforms:Qt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Qt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new se(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Qt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Qt([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Qt([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new se(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Qt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Qt([ye.points,ye.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Qt([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Qt([ye.common,ye.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Qt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Qt([ye.sprite,ye.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:Qt([ye.common,ye.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:Qt([ye.lights,ye.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};xi.physical={uniforms:Qt([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};Il={r:0,b:0,g:0},Ur=new jn,Zx=new Pt;Ls=4,Id=[.125,.215,.35,.446,.526,.582],Br=20,Bu=new Ss,kd=new se,Ou=null,zu=0,Vu=0,Hu=!1,Fr=(1+Math.sqrt(5))/2,Rs=1/Fr,Dd=[new O(-Fr,Rs,0),new O(Fr,Rs,0),new O(-Rs,0,Fr),new O(Rs,0,Fr),new O(0,Fr,-Rs),new O(0,Fr,Rs),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],e_=new O,Ul=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=e_}=s;Ou=this._renderer.getRenderTarget(),zu=this._renderer.getActiveCubeFace(),Vu=this._renderer.getActiveMipmapLevel(),Hu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ou,zu,Vu),this._renderer.xr.enabled=Hu,e.scissorTest=!1,kl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ir||e.mapping===kr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ou=this._renderer.getRenderTarget(),zu=this._renderer.getActiveCubeFace(),Vu=this._renderer.getActiveMipmapLevel(),Hu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Kn,minFilter:Kn,generateMipmaps:!1,type:Ts,format:Fn,colorSpace:Rr,depthBuffer:!1},r=Ud(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ud(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=t_(s)),this._blurMaterial=n_(s,e,t)}return r}_compileMaterial(e){let t=new it(this._lodPlanes[0],e);this._renderer.compile(t,Bu)}_sceneToCubeUV(e,t,i,r,s){let c=new pn(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,m=h.toneMapping;h.getClearColor(kd),h.toneMapping=Bi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));let x=new ei({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),p=new it(new vs,x),d=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,d=!0):(x.color.copy(kd),d=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[v],s.y,s.z)):_===1?(c.up.set(0,0,l[v]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[v],s.z)):(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[v]));let w=this._cubeSize;kl(r,_*w,v>2?w:0,w,w),h.setRenderTarget(r),d&&h.render(p,c),h.render(e,c)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=m,h.autoClear=f,e.background=y}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Ir||e.mapping===kr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nd());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new it(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;kl(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Bu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Dd[(r-s-1)%Dd.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new it(this._lodPlanes[r],l),f=l.uniforms,m=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Br-1),x=s/g,p=isFinite(s)?1+Math.floor(u*x):Br;p>Br&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Br}`);let d=[],y=0;for(let L=0;L<Br;++L){let R=L/x,b=Math.exp(-R*R/2);d.push(b),L===0?y+=b:L<p&&(y+=2*b)}for(let L=0;L<d.length;L++)d[L]=d[L]/y;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-i;let _=this._sizeLods[r],w=3*_*(r>v-Ls?r-v+Ls:0),A=4*(this._cubeSize-_);kl(t,w,A,3*_,2*_),c.setRenderTarget(t),c.render(h,Bu)}};np=new Tn,Bd=new bo(1,1),ip=new fo,rp=new Aa,sp=new _o,Od=[],zd=[],Vd=new Float32Array(16),Hd=new Float32Array(9),Gd=new Float32Array(4);Wu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=R_(t.type)}},Xu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Q_(t.type)}},qu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Gu=/(\w+)(\])?(\[|\.)?/g;Ps=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);J_(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};$_=37297,K_=0;qd=new Qe;Dl=new O;ay=/^[ \t]*#include +<([\w\d./]+)>/gm;ly=new Map;uy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;_y=0,Yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Qu(e),t.set(e,i)),i}},Qu=class{constructor(e){this.id=_y++,this.code=e,this.usedTimes=0}};Ty=0;Ry=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ly=`uniform sampler2D shadow_pass;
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
}`;Iy={[Ha]:Ga,[Wa]:Za,[Xa]:Ya,[Cr]:qa,[Ga]:Ha,[Za]:Wa,[Ya]:Xa,[qa]:Cr};Ny=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fy=`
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

}`,Ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Mo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new nn({vertexShader:Ny,fragmentShader:Fy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new Lr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$u=class extends Ni{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,m=null,g=null,x=typeof XRWebGLBinding<"u",p=new Ju,d={},y=t.getContextAttributes(),v=null,_=null,w=[],A=[],L=new st,R=null,b=new pn;b.viewport=new Tt;let M=new pn;M.viewport=new Tt;let E=[b,M],C=new Va,k=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let K=w[Q];return K===void 0&&(K=new bs,w[Q]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Q){let K=w[Q];return K===void 0&&(K=new bs,w[Q]=K),K.getGripSpace()},this.getHand=function(Q){let K=w[Q];return K===void 0&&(K=new bs,w[Q]=K),K.getHandSpace()};function B(Q){let K=A.indexOf(Q.inputSource);if(K===-1)return;let oe=w[K];oe!==void 0&&(oe.update(Q.inputSource,Q.frame,l||o),oe.dispatchEvent({type:Q.type,data:Q.inputSource}))}function I(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",I),r.removeEventListener("inputsourceschange",z);for(let Q=0;Q<w.length;Q++){let K=A[Q];K!==null&&(A[Q]=null,w[Q].disconnect(K))}k=null,F=null,p.reset();for(let Q in d)delete d[Q];e.setRenderTarget(v),m=null,f=null,h=null,r=null,_=null,xe.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",I),r.addEventListener("inputsourceschange",z),y.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(L),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,ke=null,be=null;y.depth&&(be=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=y.stencil?Es:ms,ke=y.stencil?As:ar);let Xe={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Xe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Nn(f.textureWidth,f.textureHeight,{format:Fn,type:mi,depthTexture:new bo(f.textureWidth,f.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let oe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,oe),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new Nn(m.framebufferWidth,m.framebufferHeight,{format:Fn,type:mi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),xe.setContext(r),xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function z(Q){for(let K=0;K<Q.removed.length;K++){let oe=Q.removed[K],ke=A.indexOf(oe);ke>=0&&(A[ke]=null,w[ke].disconnect(oe))}for(let K=0;K<Q.added.length;K++){let oe=Q.added[K],ke=A.indexOf(oe);if(ke===-1){for(let Xe=0;Xe<w.length;Xe++)if(Xe>=A.length){A.push(oe),ke=Xe;break}else if(A[Xe]===null){A[Xe]=oe,ke=Xe;break}if(ke===-1)break}let be=w[ke];be&&be.connect(oe)}}let D=new O,H=new O;function U(Q,K,oe){D.setFromMatrixPosition(K.matrixWorld),H.setFromMatrixPosition(oe.matrixWorld);let ke=D.distanceTo(H),be=K.projectionMatrix.elements,Xe=oe.projectionMatrix.elements,Ft=be[14]/(be[10]-1),N=be[14]/(be[10]+1),ue=(be[9]+1)/be[5],ge=(be[9]-1)/be[5],pe=(be[8]-1)/be[0],he=(Xe[8]+1)/Xe[0],We=Ft*pe,Se=Ft*he,Ne=ke/(-pe+he),lt=Ne*-pe;if(K.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(lt),Q.translateZ(Ne),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),be[10]===-1)Q.projectionMatrix.copy(K.projectionMatrix),Q.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let qe=Ft+Ne,P=N+Ne,S=We-lt,X=Se+(ke-lt),j=ue*N/P*qe,te=ge*N/P*qe;Q.projectionMatrix.makePerspective(S,X,j,te,qe,P),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function Y(Q,K){K===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(K.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let K=Q.near,oe=Q.far;p.texture!==null&&(p.depthNear>0&&(K=p.depthNear),p.depthFar>0&&(oe=p.depthFar)),C.near=M.near=b.near=K,C.far=M.far=b.far=oe,(k!==C.near||F!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),k=C.near,F=C.far),C.layers.mask=Q.layers.mask|6,b.layers.mask=C.layers.mask&3,M.layers.mask=C.layers.mask&5;let ke=Q.parent,be=C.cameras;Y(C,ke);for(let Xe=0;Xe<be.length;Xe++)Y(be[Xe],ke);be.length===2?U(C,b,M):C.projectionMatrix.copy(b.projectionMatrix),re(Q,C,ke)};function re(Q,K,oe){oe===null?Q.matrix.copy(K.matrixWorld):(Q.matrix.copy(oe.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(K.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(K.projectionMatrix),Q.projectionMatrixInverse.copy(K.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=gs*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(Q){c=Q,f!==null&&(f.fixedFoveation=Q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(C)},this.getCameraTexture=function(Q){return d[Q]};let ve=null;function ne(Q,K){if(u=K.getViewerPose(l||o),g=K,u!==null){let oe=u.views;m!==null&&(e.setRenderTargetFramebuffer(_,m.framebuffer),e.setRenderTarget(_));let ke=!1;oe.length!==C.cameras.length&&(C.cameras.length=0,ke=!0);for(let N=0;N<oe.length;N++){let ue=oe[N],ge=null;if(m!==null)ge=m.getViewport(ue);else{let he=h.getViewSubImage(f,ue);ge=he.viewport,N===0&&(e.setRenderTargetTextures(_,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(_))}let pe=E[N];pe===void 0&&(pe=new pn,pe.layers.enable(N),pe.viewport=new Tt,E[N]=pe),pe.matrix.fromArray(ue.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(ue.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(ge.x,ge.y,ge.width,ge.height),N===0&&(C.matrix.copy(pe.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ke===!0&&C.cameras.push(pe)}let be=r.enabledFeatures;if(be&&be.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let N=h.getDepthInformation(oe[0]);N&&N.isValid&&N.texture&&p.init(N,r.renderState)}if(be&&be.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let N=0;N<oe.length;N++){let ue=oe[N].camera;if(ue){let ge=d[ue];ge||(ge=new Mo,d[ue]=ge);let pe=h.getCameraImage(ue);ge.sourceTexture=pe}}}}for(let oe=0;oe<w.length;oe++){let ke=A[oe],be=w[oe];ke!==null&&be!==void 0&&be.update(ke,K,l||o)}ve&&ve(Q,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}let xe=new tp;xe.setAnimationLoop(ne),this.setAnimationLoop=function(Q){ve=Q},this.dispose=function(){}}},Nr=new jn,By=new Pt;Nl=class{constructor(e={}){let{canvas:t=Ed(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),x=new Int32Array(4),p=null,d=null,y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,w=!1;this._outputColorSpace=wn;let A=0,L=0,R=null,b=-1,M=null,E=new Tt,C=new Tt,k=null,F=new se(0),B=0,I=t.width,z=t.height,D=1,H=null,U=null,Y=new Tt(0,0,I,z),re=new Tt(0,0,I,z),ve=!1,ne=new vo,xe=!1,Q=!1,K=new Pt,oe=new O,ke=new Tt,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function Ft(){return R===null?D:1}let N=i;function ue(T,G){return t.getContext(T,G)}try{let T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",ie,!1),N===null){let G="webgl2";if(N=ue(G,T),N===null)throw ue(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ge,pe,he,We,Se,Ne,lt,qe,P,S,X,j,te,Z,Ce,fe,Re,Le,ae,Me,Oe,De,_e,Ze;function V(){ge=new r_(N),ge.init(),De=new Uy(N,ge),pe=new $x(N,ge,e,De),he=new ky(N,ge),pe.reversedDepthBuffer&&f&&he.buffers.depth.setReversed(!0),We=new a_(N),Se=new vy,Ne=new Dy(N,ge,he,Se,pe,De,We),lt=new jx(_),qe=new i_(_),P=new dg(N),_e=new Qx(N,P),S=new s_(N,P,We,_e),X=new c_(N,S,P,We),ae=new l_(N,pe,Ne),fe=new Kx(Se),j=new yy(_,lt,qe,ge,pe,_e,fe),te=new Oy(_,Se),Z=new My,Ce=new Cy(ge),Le=new Yx(_,lt,qe,he,X,m,c),Re=new Py(_,X,pe),Ze=new zy(N,We,pe,he),Me=new Jx(N,ge,We),Oe=new o_(N,ge,We),We.programs=j.programs,_.capabilities=pe,_.extensions=ge,_.properties=Se,_.renderLists=Z,_.shadowMap=Re,_.state=he,_.info=We}V();let le=new $u(_,N);this.xr=le,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let T=ge.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ge.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(T){T!==void 0&&(D=T,this.setSize(I,z,!1))},this.getSize=function(T){return T.set(I,z)},this.setSize=function(T,G,J=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=T,z=G,t.width=Math.floor(T*D),t.height=Math.floor(G*D),J===!0&&(t.style.width=T+"px",t.style.height=G+"px"),this.setViewport(0,0,T,G)},this.getDrawingBufferSize=function(T){return T.set(I*D,z*D).floor()},this.setDrawingBufferSize=function(T,G,J){I=T,z=G,D=J,t.width=Math.floor(T*J),t.height=Math.floor(G*J),this.setViewport(0,0,T,G)},this.getCurrentViewport=function(T){return T.copy(E)},this.getViewport=function(T){return T.copy(Y)},this.setViewport=function(T,G,J,$){T.isVector4?Y.set(T.x,T.y,T.z,T.w):Y.set(T,G,J,$),he.viewport(E.copy(Y).multiplyScalar(D).round())},this.getScissor=function(T){return T.copy(re)},this.setScissor=function(T,G,J,$){T.isVector4?re.set(T.x,T.y,T.z,T.w):re.set(T,G,J,$),he.scissor(C.copy(re).multiplyScalar(D).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(T){he.setScissorTest(ve=T)},this.setOpaqueSort=function(T){H=T},this.setTransparentSort=function(T){U=T},this.getClearColor=function(T){return T.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(T=!0,G=!0,J=!0){let $=0;if(T){let W=!1;if(R!==null){let ce=R.texture.format;W=ce===il||ce===nl||ce===tl}if(W){let ce=R.texture.type,we=ce===mi||ce===ar||ce===ws||ce===As||ce===ja||ce===el,Pe=Le.getClearColor(),Ee=Le.getClearAlpha(),Ve=Pe.r,Ge=Pe.g,Fe=Pe.b;we?(g[0]=Ve,g[1]=Ge,g[2]=Fe,g[3]=Ee,N.clearBufferuiv(N.COLOR,0,g)):(x[0]=Ve,x[1]=Ge,x[2]=Fe,x[3]=Ee,N.clearBufferiv(N.COLOR,0,x))}else $|=N.COLOR_BUFFER_BIT}G&&($|=N.DEPTH_BUFFER_BIT),J&&($|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),Le.dispose(),Z.dispose(),Ce.dispose(),Se.dispose(),lt.dispose(),qe.dispose(),X.dispose(),_e.dispose(),Ze.dispose(),j.dispose(),le.dispose(),le.removeEventListener("sessionstart",ci),le.removeEventListener("sessionend",Oh),gr.stop()};function me(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let T=We.autoReset,G=Re.enabled,J=Re.autoUpdate,$=Re.needsUpdate,W=Re.type;V(),We.autoReset=T,Re.enabled=G,Re.autoUpdate=J,Re.needsUpdate=$,Re.type=W}function ie(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ee(T){let G=T.target;G.removeEventListener("dispose",ee),Ie(G)}function Ie(T){Ye(T),Se.remove(T)}function Ye(T){let G=Se.get(T).programs;G!==void 0&&(G.forEach(function(J){j.releaseProgram(J)}),T.isShaderMaterial&&j.releaseShaderCache(T))}this.renderBufferDirect=function(T,G,J,$,W,ce){G===null&&(G=be);let we=W.isMesh&&W.matrixWorld.determinant()<0,Pe=qm(T,G,J,$,W);he.setMaterial($,we);let Ee=J.index,Ve=1;if($.wireframe===!0){if(Ee=S.getWireframeAttribute(J),Ee===void 0)return;Ve=2}let Ge=J.drawRange,Fe=J.attributes.position,je=Ge.start*Ve,pt=(Ge.start+Ge.count)*Ve;ce!==null&&(je=Math.max(je,ce.start*Ve),pt=Math.min(pt,(ce.start+ce.count)*Ve)),Ee!==null?(je=Math.max(je,0),pt=Math.min(pt,Ee.count)):Fe!=null&&(je=Math.max(je,0),pt=Math.min(pt,Fe.count));let kt=pt-je;if(kt<0||kt===1/0)return;_e.setup(W,$,Pe,J,Ee);let _t,mt=Me;if(Ee!==null&&(_t=P.get(Ee),mt=Oe,mt.setIndex(_t)),W.isMesh)$.wireframe===!0?(he.setLineWidth($.wireframeLinewidth*Ft()),mt.setMode(N.LINES)):mt.setMode(N.TRIANGLES);else if(W.isLine){let ze=$.linewidth;ze===void 0&&(ze=1),he.setLineWidth(ze*Ft()),W.isLineSegments?mt.setMode(N.LINES):W.isLineLoop?mt.setMode(N.LINE_LOOP):mt.setMode(N.LINE_STRIP)}else W.isPoints?mt.setMode(N.POINTS):W.isSprite&&mt.setMode(N.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)xs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ge.get("WEBGL_multi_draw"))mt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let ze=W._multiDrawStarts,Rt=W._multiDrawCounts,ot=W._multiDrawCount,yn=Ee?P.get(Ee).bytesPerElement:1,Kr=Se.get($).currentProgram.getUniforms();for(let vn=0;vn<ot;vn++)Kr.setValue(N,"_gl_DrawID",vn),mt.render(ze[vn]/yn,Rt[vn])}else if(W.isInstancedMesh)mt.renderInstances(je,kt,W.count);else if(J.isInstancedBufferGeometry){let ze=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Rt=Math.min(J.instanceCount,ze);mt.renderInstances(je,kt,Rt)}else mt.render(je,kt)};function gt(T,G,J){T.transparent===!0&&T.side===ft&&T.forceSinglePass===!1?(T.side=rn,T.needsUpdate=!0,Zo(T,G,J),T.side=Ui,T.needsUpdate=!0,Zo(T,G,J),T.side=ft):Zo(T,G,J)}this.compile=function(T,G,J=null){J===null&&(J=T),d=Ce.get(J),d.init(G),v.push(d),J.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),T!==J&&T.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),d.setupLights();let $=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ce=W.material;if(ce)if(Array.isArray(ce))for(let we=0;we<ce.length;we++){let Pe=ce[we];gt(Pe,J,W),$.add(Pe)}else gt(ce,J,W),$.add(ce)}),d=v.pop(),$},this.compileAsync=function(T,G,J=null){let $=this.compile(T,G,J);return new Promise(W=>{function ce(){if($.forEach(function(we){Se.get(we).currentProgram.isReady()&&$.delete(we)}),$.size===0){W(T);return}setTimeout(ce,10)}ge.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let ct=null;function Ei(T){ct&&ct(T)}function ci(){gr.stop()}function Oh(){gr.start()}let gr=new tp;gr.setAnimationLoop(Ei),typeof self<"u"&&gr.setContext(self),this.setAnimationLoop=function(T){ct=T,le.setAnimationLoop(T),T===null?gr.stop():gr.start()},le.addEventListener("sessionstart",ci),le.addEventListener("sessionend",Oh),this.render=function(T,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(G),G=le.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,G,R),d=Ce.get(T,v.length),d.init(G),v.push(d),K.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),ne.setFromProjectionMatrix(K,$n,G.reversedDepth),Q=this.localClippingEnabled,xe=fe.init(this.clippingPlanes,Q),p=Z.get(T,y.length),p.init(),y.push(p),le.enabled===!0&&le.isPresenting===!0){let ce=_.xr.getDepthSensingMesh();ce!==null&&pc(ce,G,-1/0,_.sortObjects)}pc(T,G,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(H,U),Xe=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Xe&&Le.addToRenderList(p,T),this.info.render.frame++,xe===!0&&fe.beginShadows();let J=d.state.shadowsArray;Re.render(J,T,G),xe===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=p.opaque,W=p.transmissive;if(d.setupLights(),G.isArrayCamera){let ce=G.cameras;if(W.length>0)for(let we=0,Pe=ce.length;we<Pe;we++){let Ee=ce[we];Vh($,W,T,Ee)}Xe&&Le.render(T);for(let we=0,Pe=ce.length;we<Pe;we++){let Ee=ce[we];zh(p,T,Ee,Ee.viewport)}}else W.length>0&&Vh($,W,T,G),Xe&&Le.render(T),zh(p,T,G);R!==null&&L===0&&(Ne.updateMultisampleRenderTarget(R),Ne.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(_,T,G),_e.resetDefaultState(),b=-1,M=null,v.pop(),v.length>0?(d=v[v.length-1],xe===!0&&fe.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function pc(T,G,J,$){if(T.visible===!1)return;if(T.layers.test(G.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(G);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||ne.intersectsSprite(T)){$&&ke.setFromMatrixPosition(T.matrixWorld).applyMatrix4(K);let we=X.update(T),Pe=T.material;Pe.visible&&p.push(T,we,Pe,J,ke.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||ne.intersectsObject(T))){let we=X.update(T),Pe=T.material;if($&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ke.copy(T.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),ke.copy(we.boundingSphere.center)),ke.applyMatrix4(T.matrixWorld).applyMatrix4(K)),Array.isArray(Pe)){let Ee=we.groups;for(let Ve=0,Ge=Ee.length;Ve<Ge;Ve++){let Fe=Ee[Ve],je=Pe[Fe.materialIndex];je&&je.visible&&p.push(T,we,je,J,ke.z,Fe)}}else Pe.visible&&p.push(T,we,Pe,J,ke.z,null)}}let ce=T.children;for(let we=0,Pe=ce.length;we<Pe;we++)pc(ce[we],G,J,$)}function zh(T,G,J,$){let W=T.opaque,ce=T.transmissive,we=T.transparent;d.setupLightsView(J),xe===!0&&fe.setGlobalState(_.clippingPlanes,J),$&&he.viewport(E.copy($)),W.length>0&&qo(W,G,J),ce.length>0&&qo(ce,G,J),we.length>0&&qo(we,G,J),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Vh(T,G,J,$){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[$.id]===void 0&&(d.state.transmissionRenderTarget[$.id]=new Nn(1,1,{generateMipmaps:!0,type:ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float")?Ts:mi,minFilter:pi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));let ce=d.state.transmissionRenderTarget[$.id],we=$.viewport||E;ce.setSize(we.z*_.transmissionResolutionScale,we.w*_.transmissionResolutionScale);let Pe=_.getRenderTarget(),Ee=_.getActiveCubeFace(),Ve=_.getActiveMipmapLevel();_.setRenderTarget(ce),_.getClearColor(F),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),Xe&&Le.render(J);let Ge=_.toneMapping;_.toneMapping=Bi;let Fe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),d.setupLightsView($),xe===!0&&fe.setGlobalState(_.clippingPlanes,$),qo(T,J,$),Ne.updateMultisampleRenderTarget(ce),Ne.updateRenderTargetMipmap(ce),ge.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let pt=0,kt=G.length;pt<kt;pt++){let _t=G[pt],mt=_t.object,ze=_t.geometry,Rt=_t.material,ot=_t.group;if(Rt.side===ft&&mt.layers.test($.layers)){let yn=Rt.side;Rt.side=rn,Rt.needsUpdate=!0,Hh(mt,J,$,ze,Rt,ot),Rt.side=yn,Rt.needsUpdate=!0,je=!0}}je===!0&&(Ne.updateMultisampleRenderTarget(ce),Ne.updateRenderTargetMipmap(ce))}_.setRenderTarget(Pe,Ee,Ve),_.setClearColor(F,B),Fe!==void 0&&($.viewport=Fe),_.toneMapping=Ge}function qo(T,G,J){let $=G.isScene===!0?G.overrideMaterial:null;for(let W=0,ce=T.length;W<ce;W++){let we=T[W],Pe=we.object,Ee=we.geometry,Ve=we.group,Ge=we.material;Ge.allowOverride===!0&&$!==null&&(Ge=$),Pe.layers.test(J.layers)&&Hh(Pe,G,J,Ee,Ge,Ve)}}function Hh(T,G,J,$,W,ce){T.onBeforeRender(_,G,J,$,W,ce),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(_,G,J,$,T,ce),W.transparent===!0&&W.side===ft&&W.forceSinglePass===!1?(W.side=rn,W.needsUpdate=!0,_.renderBufferDirect(J,G,$,W,T,ce),W.side=Ui,W.needsUpdate=!0,_.renderBufferDirect(J,G,$,W,T,ce),W.side=ft):_.renderBufferDirect(J,G,$,W,T,ce),T.onAfterRender(_,G,J,$,W,ce)}function Zo(T,G,J){G.isScene!==!0&&(G=be);let $=Se.get(T),W=d.state.lights,ce=d.state.shadowsArray,we=W.state.version,Pe=j.getParameters(T,W.state,ce,G,J),Ee=j.getProgramCacheKey(Pe),Ve=$.programs;$.environment=T.isMeshStandardMaterial?G.environment:null,$.fog=G.fog,$.envMap=(T.isMeshStandardMaterial?qe:lt).get(T.envMap||$.environment),$.envMapRotation=$.environment!==null&&T.envMap===null?G.environmentRotation:T.envMapRotation,Ve===void 0&&(T.addEventListener("dispose",ee),Ve=new Map,$.programs=Ve);let Ge=Ve.get(Ee);if(Ge!==void 0){if($.currentProgram===Ge&&$.lightsStateVersion===we)return Wh(T,Pe),Ge}else Pe.uniforms=j.getUniforms(T),T.onBeforeCompile(Pe,_),Ge=j.acquireProgram(Pe,Ee),Ve.set(Ee,Ge),$.uniforms=Pe.uniforms;let Fe=$.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Fe.clippingPlanes=fe.uniform),Wh(T,Pe),$.needsLights=Ym(T),$.lightsStateVersion=we,$.needsLights&&(Fe.ambientLightColor.value=W.state.ambient,Fe.lightProbe.value=W.state.probe,Fe.directionalLights.value=W.state.directional,Fe.directionalLightShadows.value=W.state.directionalShadow,Fe.spotLights.value=W.state.spot,Fe.spotLightShadows.value=W.state.spotShadow,Fe.rectAreaLights.value=W.state.rectArea,Fe.ltc_1.value=W.state.rectAreaLTC1,Fe.ltc_2.value=W.state.rectAreaLTC2,Fe.pointLights.value=W.state.point,Fe.pointLightShadows.value=W.state.pointShadow,Fe.hemisphereLights.value=W.state.hemi,Fe.directionalShadowMap.value=W.state.directionalShadowMap,Fe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Fe.spotShadowMap.value=W.state.spotShadowMap,Fe.spotLightMatrix.value=W.state.spotLightMatrix,Fe.spotLightMap.value=W.state.spotLightMap,Fe.pointShadowMap.value=W.state.pointShadowMap,Fe.pointShadowMatrix.value=W.state.pointShadowMatrix),$.currentProgram=Ge,$.uniformsList=null,Ge}function Gh(T){if(T.uniformsList===null){let G=T.currentProgram.getUniforms();T.uniformsList=Ps.seqWithValue(G.seq,T.uniforms)}return T.uniformsList}function Wh(T,G){let J=Se.get(T);J.outputColorSpace=G.outputColorSpace,J.batching=G.batching,J.batchingColor=G.batchingColor,J.instancing=G.instancing,J.instancingColor=G.instancingColor,J.instancingMorph=G.instancingMorph,J.skinning=G.skinning,J.morphTargets=G.morphTargets,J.morphNormals=G.morphNormals,J.morphColors=G.morphColors,J.morphTargetsCount=G.morphTargetsCount,J.numClippingPlanes=G.numClippingPlanes,J.numIntersection=G.numClipIntersection,J.vertexAlphas=G.vertexAlphas,J.vertexTangents=G.vertexTangents,J.toneMapping=G.toneMapping}function qm(T,G,J,$,W){G.isScene!==!0&&(G=be),Ne.resetTextureUnits();let ce=G.fog,we=$.isMeshStandardMaterial?G.environment:null,Pe=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Rr,Ee=($.isMeshStandardMaterial?qe:lt).get($.envMap||we),Ve=$.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Ge=!!J.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Fe=!!J.morphAttributes.position,je=!!J.morphAttributes.normal,pt=!!J.morphAttributes.color,kt=Bi;$.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(kt=_.toneMapping);let _t=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,mt=_t!==void 0?_t.length:0,ze=Se.get($),Rt=d.state.lights;if(xe===!0&&(Q===!0||T!==M)){let jt=T===M&&$.id===b;fe.setState($,T,jt)}let ot=!1;$.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==Rt.state.version||ze.outputColorSpace!==Pe||W.isBatchedMesh&&ze.batching===!1||!W.isBatchedMesh&&ze.batching===!0||W.isBatchedMesh&&ze.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&ze.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&ze.instancing===!1||!W.isInstancedMesh&&ze.instancing===!0||W.isSkinnedMesh&&ze.skinning===!1||!W.isSkinnedMesh&&ze.skinning===!0||W.isInstancedMesh&&ze.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&ze.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&ze.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&ze.instancingMorph===!1&&W.morphTexture!==null||ze.envMap!==Ee||$.fog===!0&&ze.fog!==ce||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==fe.numPlanes||ze.numIntersection!==fe.numIntersection)||ze.vertexAlphas!==Ve||ze.vertexTangents!==Ge||ze.morphTargets!==Fe||ze.morphNormals!==je||ze.morphColors!==pt||ze.toneMapping!==kt||ze.morphTargetsCount!==mt)&&(ot=!0):(ot=!0,ze.__version=$.version);let yn=ze.currentProgram;ot===!0&&(yn=Zo($,G,W));let Kr=!1,vn=!1,Ks=!1,Lt=yn.getUniforms(),Pn=ze.uniforms;if(he.useProgram(yn.program)&&(Kr=!0,vn=!0,Ks=!0),$.id!==b&&(b=$.id,vn=!0),Kr||M!==T){he.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Lt.setValue(N,"projectionMatrix",T.projectionMatrix),Lt.setValue(N,"viewMatrix",T.matrixWorldInverse);let dn=Lt.map.cameraPosition;dn!==void 0&&dn.setValue(N,oe.setFromMatrixPosition(T.matrixWorld)),pe.logarithmicDepthBuffer&&Lt.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Lt.setValue(N,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,vn=!0,Ks=!0)}if(W.isSkinnedMesh){Lt.setOptional(N,W,"bindMatrix"),Lt.setOptional(N,W,"bindMatrixInverse");let jt=W.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),Lt.setValue(N,"boneTexture",jt.boneTexture,Ne))}W.isBatchedMesh&&(Lt.setOptional(N,W,"batchingTexture"),Lt.setValue(N,"batchingTexture",W._matricesTexture,Ne),Lt.setOptional(N,W,"batchingIdTexture"),Lt.setValue(N,"batchingIdTexture",W._indirectTexture,Ne),Lt.setOptional(N,W,"batchingColorTexture"),W._colorsTexture!==null&&Lt.setValue(N,"batchingColorTexture",W._colorsTexture,Ne));let In=J.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&ae.update(W,J,yn),(vn||ze.receiveShadow!==W.receiveShadow)&&(ze.receiveShadow=W.receiveShadow,Lt.setValue(N,"receiveShadow",W.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Pn.envMap.value=Ee,Pn.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&G.environment!==null&&(Pn.envMapIntensity.value=G.environmentIntensity),vn&&(Lt.setValue(N,"toneMappingExposure",_.toneMappingExposure),ze.needsLights&&Zm(Pn,Ks),ce&&$.fog===!0&&te.refreshFogUniforms(Pn,ce),te.refreshMaterialUniforms(Pn,$,D,z,d.state.transmissionRenderTarget[T.id]),Ps.upload(N,Gh(ze),Pn,Ne)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ps.upload(N,Gh(ze),Pn,Ne),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Lt.setValue(N,"center",W.center),Lt.setValue(N,"modelViewMatrix",W.modelViewMatrix),Lt.setValue(N,"normalMatrix",W.normalMatrix),Lt.setValue(N,"modelMatrix",W.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let jt=$.uniformsGroups;for(let dn=0,mc=jt.length;dn<mc;dn++){let xr=jt[dn];Ze.update(xr,yn),Ze.bind(xr,yn)}}return yn}function Zm(T,G){T.ambientLightColor.needsUpdate=G,T.lightProbe.needsUpdate=G,T.directionalLights.needsUpdate=G,T.directionalLightShadows.needsUpdate=G,T.pointLights.needsUpdate=G,T.pointLightShadows.needsUpdate=G,T.spotLights.needsUpdate=G,T.spotLightShadows.needsUpdate=G,T.rectAreaLights.needsUpdate=G,T.hemisphereLights.needsUpdate=G}function Ym(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,G,J){let $=Se.get(T);$.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Se.get(T.texture).__webglTexture=G,Se.get(T.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:J,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,G){let J=Se.get(T);J.__webglFramebuffer=G,J.__useDefaultFramebuffer=G===void 0};let Qm=N.createFramebuffer();this.setRenderTarget=function(T,G=0,J=0){R=T,A=G,L=J;let $=!0,W=null,ce=!1,we=!1;if(T){let Ee=Se.get(T);if(Ee.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(N.FRAMEBUFFER,null),$=!1;else if(Ee.__webglFramebuffer===void 0)Ne.setupRenderTarget(T);else if(Ee.__hasExternalTextures)Ne.rebindTextures(T,Se.get(T.texture).__webglTexture,Se.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Fe=T.depthTexture;if(Ee.__boundDepthTexture!==Fe){if(Fe!==null&&Se.has(Fe)&&(T.width!==Fe.image.width||T.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(T)}}let Ve=T.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(we=!0);let Ge=Se.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ge[G])?W=Ge[G][J]:W=Ge[G],ce=!0):T.samples>0&&Ne.useMultisampledRTT(T)===!1?W=Se.get(T).__webglMultisampledFramebuffer:Array.isArray(Ge)?W=Ge[J]:W=Ge,E.copy(T.viewport),C.copy(T.scissor),k=T.scissorTest}else E.copy(Y).multiplyScalar(D).floor(),C.copy(re).multiplyScalar(D).floor(),k=ve;if(J!==0&&(W=Qm),he.bindFramebuffer(N.FRAMEBUFFER,W)&&$&&he.drawBuffers(T,W),he.viewport(E),he.scissor(C),he.setScissorTest(k),ce){let Ee=Se.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ee.__webglTexture,J)}else if(we){let Ee=G;for(let Ve=0;Ve<T.textures.length;Ve++){let Ge=Se.get(T.textures[Ve]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ve,Ge.__webglTexture,J,Ee)}}else if(T!==null&&J!==0){let Ee=Se.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ee.__webglTexture,J)}b=-1},this.readRenderTargetPixels=function(T,G,J,$,W,ce,we,Pe=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Se.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&we!==void 0&&(Ee=Ee[we]),Ee){he.bindFramebuffer(N.FRAMEBUFFER,Ee);try{let Ve=T.textures[Pe],Ge=Ve.format,Fe=Ve.type;if(!pe.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pe.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=T.width-$&&J>=0&&J<=T.height-W&&(T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Pe),N.readPixels(G,J,$,W,De.convert(Ge),De.convert(Fe),ce))}finally{let Ve=R!==null?Se.get(R).__webglFramebuffer:null;he.bindFramebuffer(N.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(T,G,J,$,W,ce,we,Pe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Se.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&we!==void 0&&(Ee=Ee[we]),Ee)if(G>=0&&G<=T.width-$&&J>=0&&J<=T.height-W){he.bindFramebuffer(N.FRAMEBUFFER,Ee);let Ve=T.textures[Pe],Ge=Ve.format,Fe=Ve.type;if(!pe.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pe.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,je),N.bufferData(N.PIXEL_PACK_BUFFER,ce.byteLength,N.STREAM_READ),T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Pe),N.readPixels(G,J,$,W,De.convert(Ge),De.convert(Fe),0);let pt=R!==null?Se.get(R).__webglFramebuffer:null;he.bindFramebuffer(N.FRAMEBUFFER,pt);let kt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Cd(N,kt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,je),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ce),N.deleteBuffer(je),N.deleteSync(kt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,G=null,J=0){let $=Math.pow(2,-J),W=Math.floor(T.image.width*$),ce=Math.floor(T.image.height*$),we=G!==null?G.x:0,Pe=G!==null?G.y:0;Ne.setTexture2D(T,0),N.copyTexSubImage2D(N.TEXTURE_2D,J,0,0,we,Pe,W,ce),he.unbindTexture()};let Jm=N.createFramebuffer(),$m=N.createFramebuffer();this.copyTextureToTexture=function(T,G,J=null,$=null,W=0,ce=null){ce===null&&(W!==0?(xs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=W,W=0):ce=0);let we,Pe,Ee,Ve,Ge,Fe,je,pt,kt,_t=T.isCompressedTexture?T.mipmaps[ce]:T.image;if(J!==null)we=J.max.x-J.min.x,Pe=J.max.y-J.min.y,Ee=J.isBox3?J.max.z-J.min.z:1,Ve=J.min.x,Ge=J.min.y,Fe=J.isBox3?J.min.z:0;else{let In=Math.pow(2,-W);we=Math.floor(_t.width*In),Pe=Math.floor(_t.height*In),T.isDataArrayTexture?Ee=_t.depth:T.isData3DTexture?Ee=Math.floor(_t.depth*In):Ee=1,Ve=0,Ge=0,Fe=0}$!==null?(je=$.x,pt=$.y,kt=$.z):(je=0,pt=0,kt=0);let mt=De.convert(G.format),ze=De.convert(G.type),Rt;G.isData3DTexture?(Ne.setTexture3D(G,0),Rt=N.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ne.setTexture2DArray(G,0),Rt=N.TEXTURE_2D_ARRAY):(Ne.setTexture2D(G,0),Rt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,G.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,G.unpackAlignment);let ot=N.getParameter(N.UNPACK_ROW_LENGTH),yn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Kr=N.getParameter(N.UNPACK_SKIP_PIXELS),vn=N.getParameter(N.UNPACK_SKIP_ROWS),Ks=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,_t.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,_t.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ve),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ge),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Fe);let Lt=T.isDataArrayTexture||T.isData3DTexture,Pn=G.isDataArrayTexture||G.isData3DTexture;if(T.isDepthTexture){let In=Se.get(T),jt=Se.get(G),dn=Se.get(In.__renderTarget),mc=Se.get(jt.__renderTarget);he.bindFramebuffer(N.READ_FRAMEBUFFER,dn.__webglFramebuffer),he.bindFramebuffer(N.DRAW_FRAMEBUFFER,mc.__webglFramebuffer);for(let xr=0;xr<Ee;xr++)Lt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Se.get(T).__webglTexture,W,Fe+xr),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Se.get(G).__webglTexture,ce,kt+xr)),N.blitFramebuffer(Ve,Ge,we,Pe,je,pt,we,Pe,N.DEPTH_BUFFER_BIT,N.NEAREST);he.bindFramebuffer(N.READ_FRAMEBUFFER,null),he.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||Se.has(T)){let In=Se.get(T),jt=Se.get(G);he.bindFramebuffer(N.READ_FRAMEBUFFER,Jm),he.bindFramebuffer(N.DRAW_FRAMEBUFFER,$m);for(let dn=0;dn<Ee;dn++)Lt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,In.__webglTexture,W,Fe+dn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,In.__webglTexture,W),Pn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,jt.__webglTexture,ce,kt+dn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,jt.__webglTexture,ce),W!==0?N.blitFramebuffer(Ve,Ge,we,Pe,je,pt,we,Pe,N.COLOR_BUFFER_BIT,N.NEAREST):Pn?N.copyTexSubImage3D(Rt,ce,je,pt,kt+dn,Ve,Ge,we,Pe):N.copyTexSubImage2D(Rt,ce,je,pt,Ve,Ge,we,Pe);he.bindFramebuffer(N.READ_FRAMEBUFFER,null),he.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Pn?T.isDataTexture||T.isData3DTexture?N.texSubImage3D(Rt,ce,je,pt,kt,we,Pe,Ee,mt,ze,_t.data):G.isCompressedArrayTexture?N.compressedTexSubImage3D(Rt,ce,je,pt,kt,we,Pe,Ee,mt,_t.data):N.texSubImage3D(Rt,ce,je,pt,kt,we,Pe,Ee,mt,ze,_t):T.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ce,je,pt,we,Pe,mt,ze,_t.data):T.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ce,je,pt,_t.width,_t.height,mt,_t.data):N.texSubImage2D(N.TEXTURE_2D,ce,je,pt,we,Pe,mt,ze,_t);N.pixelStorei(N.UNPACK_ROW_LENGTH,ot),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,yn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Kr),N.pixelStorei(N.UNPACK_SKIP_ROWS,vn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ks),ce===0&&G.generateMipmaps&&N.generateMipmap(Rt),he.unbindTexture()},this.initRenderTarget=function(T){Se.get(T).__webglFramebuffer===void 0&&Ne.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ne.setTextureCube(T,0):T.isData3DTexture?Ne.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ne.setTexture2DArray(T,0):Ne.setTexture2D(T,0),he.unbindTexture()},this.resetState=function(){A=0,L=0,R=null,he.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}}});function ko(n,e){let t=zr(n.length-2,Math.floor(e)),i=e-t,r=n[an(0,t-1)],s=n[t],o=n[t+1],a=n[zr(n.length-1,t+2)];return s.map((c,l)=>{let u=(o[l]-r[l])*.42,h=(a[l]-c)*.42,f=o[l]-c;return c+i*(u+i*(3*f-2*u-h+i*(u+h-2*f)))})}function nh(){let n=[],e=[],t=[],i=(o,a,c,l)=>{n.push(o,a,c),e.push(l.r,l.g,l.b)};function r(o,a,c,l=!1){let u=n.length/3;a.forEach((f,m)=>{let g=u+m*o;for(let x=0;x<o;x++){if(c(f,x*Ds/o,i),!m)continue;let p=g+x,d=g+(x+1)%o;l?t.push(p-o,p,d,d,d-o,p-o):t.push(p-o,d-o,d,d,p,p-o)}});let h=n.length/3-o;for(let f=1;f<o-1;f++)l?t.push(u,u+f,u+f+1,h,h+f+1,h+f):t.push(u,u+f+1,u+f,h,h+f,h+f+1)}function s(o,a,c,l){let u=new At;u.setAttribute("position",new et(n,3)),u.setAttribute("color",new et(e,3)),u.setIndex(t),u.translate(-c[0],-c[1],-c[2]),u.computeVertexNormals();let h=new it(u,l);return h.name=o,h.position.set(...c),a.add(h),h}return{sweep:r,mesh:s}}function Ol(n,e){return Array.from({length:(n.length-1)*e+1},(t,i)=>i/e)}function Xy(n,e,t){let i=[[-1.72,1.74,-1.72,1.7,.024,1.2],[-1.53,2.16,-1.55,1.27,.49,1.2],[-1.17,2.45,-1.25,1.1,.73,1.23],[-.74,2.61,-.81,1.03,.88,1.26],[-.27,2.58,-.36,1.07,.85,1.23],[.16,2.5,.29,1.02,.8,1.22],[.54,2.48,.87,.95,.84,1.21],[.87,2.5,1.48,1.01,.93,1.16],[1.05,2.62,2.05,1.26,.91,1.04],[1.09,2.79,2.45,1.71,.8,.95],[1.08,3.01,2.48,2.3,.68,.89],[1.04,3.32,2.2,2.84,.565,.84],[1.09,3.63,2.13,3.29,.505,.84],[1.24,3.86,2.19,3.67,.47,.84],[1.43,4.02,2.1,3.93,.35,.81],[1.79,4.12,1.84,4.12,.025,.79]],r=e?24:40,s=e?5:8,o=Ol(i,e?2:3),a=[5.2,6.62,7.96,9.13,10.18,11.11,12.01,12.84];for(let l of a)o.push(l-.038,l,l+.075);o.sort((l,u)=>l-u);let c=nh();return c.sweep(r,o,(l,u,h)=>{let f=Math.round(u/Ds*r),m=zr(f,r-f),g=ko(i,l)[5],x=m<=s,p=(f>r/2?-1:1)*(x?m*g/s:g+.018+(Or-g-.018)*(m-s-1)/(r/2-s-1)),d=zi(p),y=on(p),v=sn((l-3)/4)*sn((14-l)/2)*an(0,d),[_,w,A,L,R]=ko(i,l-.33*v),b=1,M=Io.clone().lerp(th,.18+.2*an(0,1-d)*.3);if(x){let C=a.reduce((F,B)=>zr(F,ks(l-B)),1),k=sn(1-C/.106)*(.22+.09*ks(y));b-=k*.046,M.copy(Gy).lerp(lp,k+.1*y*y)}else M.lerp(eh,.17+.23*an(0,d)),M.multiplyScalar(1-.14*ap(-((l-5)**2)/9)*ks(y));let E=.5+.5*d*b;h(_+(A-_)*E,w+(L-w)*E,R*y*b,M)},!0),c.mesh("Breast and neck",n,[0,1.94,0],t)}function op(n,e,t,i,r){let s=t>0,o=e?1.703:-.415,a=e?2.048:1.89,c=(e?.754:.675)*t,l=e?s?1.264:1.613:s?-1.12:-.79,u=e?1.1:.936,h=(e?.969:.874)*t,f=e?s?1.494:1.91:s?-1.245:-.78,m=.327,g=(e?1.014:.963)*t,x=e?1:.92,p=(e?"Front":"Hind")+(s?" R ":" L "),d=i?1:2;function y(I,z){let D=nh();return D.sweep(i?12:18,Ol(I,d),(H,U,Y)=>{let[re,ve,ne,xe,Q,K=0]=ko(I,H),oe=zi(U),ke=on(U),be=H/(I.length-1),Xe=Io.clone().lerp(eh,.08+.12*zi((be-.37)*Or)),Ft=z==="arm"?.08+.12*an(0,-ke*t)+.35*sn((be-.62)/.38):.08+.3*sn(1-be*4)+.07*sn((be-.74)*4);Xe.lerp(th,Ft),Y(re+oe*an(.003,xe),ve+K*oe,ne+ke*an(.003,Q),Xe)}),D}let v=y(e?[[o-.075,a+.432,c,.014,.014,0],[o-.051,a+.382,c,.21,.19,0],[o-.024,a+.29,c,.389,.349,0],[o-.008,a+.11,c,.485,.44,.024],[o,a-.11,c+t*.034,.527,.466,.044],[o+(l-o)*.247,a-.341,c+t*.081,.495,.42,.068],[o+(l-o)*.743,u+.316,h-t*.062,.397,.37,.071],[l+.016,u+.095,h,.404,.381,.038],[l,u-.061,h,.346,.353,0],[l,u-.22,h,.228,.244,0],[l,u-.299,h,.015,.015,0]]:[[o,a+.507,c,.013,.016,0],[o,a+.448,c,.29,.263,.035],[o,a+.295,c,.525,.407,.094],[o,a+.061,c,.64,.494,.15],[o-.069,a-.226,c+t*.083,.648,.528,.175],[o+(l-o)*.389,a-.52,c+t*.144,.619,.508,.158],[o+(l-o)*.594,u+.213,h+t*.048,.516,.452,.156],[l+.181,u+.042,h+t*.027,.408,.388,.104],[l+.108,u-.128,h+t*.011,.283,.284,.053],[l,u-.216,h,.013,.014,0]],"arm").mesh(p+"upper",n,[o,a,c],r),_=f-(e?.115:.089),w=y([[l,u+.32,h,.015,.013,0],[l,u+.264,h,.2*x,.2*x,0],[l,u+.156,h,.343*x,.333*x,0],[l,u-.005,h,.391*x,.391*x,0],[l+(_-l)*.265,u-.148,h+(g-h)*.32,.411*x,.407*x,0],[l+(_-l)*.706,m+.263,h+(g-h)*.712,.407*x,.395*x,0],[_,m+.091,g,.394*x,.409*x,0],[_,m-.044,g,.371*x,.372*x,0],[_,m-.162,g,.305*x,.322*x,0],[_,m-.216,g,.012,.012,0]],"shin").mesh(p+"shank",v,[l,u,h],r);w.position.sub(v.position);let A=nh(),L=[[-.052,.603,.015,.017],[-.049,.573,.241,.294],[-.011,.508,.418,.432],[.019,.407,.501,.508],[.051,.274,.558,.596],[.074,.151,.584,.631],[.074,.061,.556,.612],[.066,.013,.506,.553],[.064,.007,.13,.133]];A.sweep(i?24:44,Ol(L,d),(I,z,D)=>{let[H,U,Y,re]=ko(L,I),ve=on(z),ne=zi(z),xe=ap(-(((ks(ve)-.351)/.111)**2))*sn(ne*2)*sn((I-1)*.71)*sn((7.9-I)/2.4),Q=Io.clone().lerp(th,.11+xe*.84+.39*sn((I-5)/2));Q.lerp(eh,.09*(1-xe)),D(f+(H+Y*ne-.129*xe)*x,U*x*(1-.235*xe),g+re*ve*x,Q)});let R=[[.004,.323,.01,.012],[.01,.294,.089,.086],[.022,.236,.148,.122],[.056,.163,.173,.139],[.112,.091,.165,.121],[.181,.034,.126,.076],[.237,.008,.076,.039],[.251,.005,.009,.007]];for(let I of[-1,0,1])A.sweep(i?8:12,Ol(R,d),(z,D,H)=>{let[U,Y,re,ve]=ko(R,z),ne=I?1.075:1.211,xe=(U+re*zi(D))*ne,Q=Wy.clone().lerp(lp,.06+.38*sn(-zi(D))+.17*sn((z-4)/2));H(f+x*((I?.348:.484)+xe),Y*x*ne-52e-5,g+x*(I*(.377+.206*xe)+ve*on(D)*ne),Q)});let b=A.mesh(p+"paw",w,[f,m,g],r);b.position.sub(new O(l,u,h)),b.rotation.order="ZYX",b.rotation.y=-(e?.311:.384)*t;let M=new O(0,1,0);for(let I of[v,w,b]){let{normal:z,position:D,color:H}=I.geometry.attributes,U=new O,Y=new O,re=new O,ve=new se,ne=I===v?[o,a,c]:I===w?[l,u,h]:[f,m,g];for(let xe=0;xe<D.count;xe++){U.fromBufferAttribute(D,xe),I===b&&U.applyAxisAngle(M,b.rotation.y);let Q=U.x+ne[0],K=U.y+ne[1],oe=U.z+ne[2];Y.fromBufferAttribute(z,xe),ve.fromBufferAttribute(H,xe);let ke=sn(1-an(0,ks(K-u)-.11)/.28),be=sn(1-an(0,ks(K-m-.054)-.068)/.195);if(ke>0&&(re.set(Q-l,e?-.061:-(Q-l)*.32,oe-h).normalize(),Y.lerp(re,ke*.983).normalize(),ve.lerp(Io,ke*.93)),be>0&&H.getY(xe)<.4){let Xe=be*sn((.496-(Q-f))/.29);re.set(Q-_,.065+an(0,Q-_-.14)*.55,oe-g).normalize(),I===b&&re.applyAxisAngle(M,-b.rotation.y),Y.lerp(re,Xe*.99).normalize(),ve.lerp(Io,Xe*.934)}z.setXYZ(xe,Y.x,Y.y,Y.z),H.setXYZ(xe,ve.r,ve.g,ve.b)}}let E=ju(l-o,u-a),C=ju(f-l,m-u),k=Bl(u-a,l-o),F=Bl(m-u,f-l);function B(I,z,D){let H=(D+(s?0:.5)+(e?0:.5))*Ds,U=on(H),Y=0,re=0,ve=0,ne=0;I==="walk"?(Y=-.307*zi(H),re=.241*an(0,U)**1.6,ve=-.23*an(0,U)**2*zi(H),ne=.027*on(H*2)):I==="flight"?(Y=e?-.34:-.46,re=(e?.55:.49)+.068*on(H),ve=-.53+.092*U):I==="strike"?(ne=-.109*on(Or*D)**2,e&&s&&(re=.23*on(Or*D)**4,Y=.204*on(Or*D)**4)):ne=(e?.021:.009)*on(z*Ds/3);let xe=f+Y-o,Q=E+C-.006;v.position.y=zr(a+ne,m+re+Math.sqrt(an(.01,Q*Q-xe*xe)));let K=m+re-v.position.y,oe=ju(xe,K),ke=Bl(K,xe)-Vy(an(-1,zr(1,(E**2+oe**2-C**2)/(2*E*oe)))),be=Bl(K-E*on(ke),xe-E*zi(ke));v.rotation.z=ke-k,w.rotation.z=be-F-v.rotation.z,b.rotation.z=ve-(be-F)}return B}function cp(n,e){let t=new Xt({vertexColors:!0,roughness:.61,side:ft}),i=Xy(n,e,t),r=[-1,1].flatMap(o=>[op(n,!0,o,e,t),op(n,!1,o,e,t)]),s=new Wt;return s.name="Neck joint",s.position.set(1.69,3.55-1.94,0),i.add(s),{anchor:s,pose(o,a,c){let l=on(a*Ds/3),u=o==="strike"?on(Or*c)**2:0,h=o==="idle"?l:0;i.scale.set(1+.003*h,1+.01*h-.013*u,1+.016*h),i.position.y=1.94-.057*u+(o==="walk"?.027*on(c*Ds*2):0);for(let f of r)f(o,a,c)}}}var on,zi,Or,zr,an,ks,ap,ju,Bl,Vy,Ds,Hy,sn,Io,eh,th,Gy,lp,Wy,up=nt(()=>{En();({sin:on,cos:zi,PI:Or,min:zr,max:an,abs:ks,exp:ap,hypot:ju,atan2:Bl,acos:Vy}=Math),Ds=Or*2,Hy=n=>an(0,zr(1,n)),sn=n=>(n=Hy(n),n*n*(3-2*n)),Io=new se(14434352),eh=new se(15882547),th=new se(11413296),Gy=new se(16764551),lp=new se(14583614),Wy=new se(16770220)});function Zy(n){let e=[],t=[],i=[],r=(x,p)=>{let d=e.length/3;return e.push(x.x-Ns[0],x.y-Ns[1],x.z-Ns[2]),t.push(p.r,p.g,p.b),d};function s(x,p,d,y){i.push(x,p,d,x,d,y)}function o(x,p,d,y=!1){let v=new O(0,0,1),_=0;for(let w=0;w<x.length;w++){let A=(x[w+1]||x[w]).clone().sub(x[w-1]||x[w]).normalize(),L=new O().crossVectors(v,A).normalize();v.crossVectors(A,L).normalize();let R=p[w],b=e.length/3;for(let M=0;M<d;M++){let E=2*Us*M/d,C=L.clone().multiplyScalar(oh(E)).addScaledVector(v,yi(E)),k=x[w].clone().addScaledVector(C,R),F=Math.max(0,C.y*.78+C.z*.62),B=_i.red.clone().lerp(_i.rim,y?.04:Math.max(0,.33-C.y*.46));if(B.lerp(_i.sun,ni(F,2)*.49),y&&B.lerp(_i.accent,.58*ni(w/(x.length-1),1.25)),r(k,B),w){let I=(M+1)%d;s(_+M,_+I,b+I,b+M)}}if(!w||w===x.length-1){let M=r(x[w],_i.red);for(let E=0;E<d;E++){let C=b+E,k=b+(E+1)%d;w?i.push(M,C,k):i.push(M,k,C)}}_=b}}function a(x,p,d,y,v){let _=n?11:20,w=v===2?n?4:7:n?9:15,A=[];for(let b of[1,-1]){let M=[];for(let E=0;E<=_;E++){let C=[],k=.052+.948*(E/_),F=x(k),B=p(k);for(let I=0;I<=w;I++){let z=I/w,D=4*z*(1-z),H=d*D*k*k*k,U=F.clone().lerp(B,z);U.y+=H,U.z+=y*D*k*(1.36-k)+b*(.006+.016*D*yi(Us*k));let Y=v===0?1:v===1?.93:.56,re=(1-ni(1-z,6)*.78)*(1-ni(z,7)*.56),ve=Y*re,ne=_i.rim.clone().lerp(_i.rose,.23+.76*ve);if(ne.lerp(_i.glow,Math.min(1,ve*ni(k,1.12)*1.4)),ne.lerp(_i.haze,Math.min(1,Y*ni(k,4))*.92),ne.lerp(_i.gold,Y*ni(k,19)*.9),ne.multiplyScalar(1+.82*Y*ni(k,1.42)+.3*D*k),b<0&&ne.multiplyScalar(.91),C.push(r(U,ne)),E&&I){let xe=M[E-1];b===1?s(xe[I-1],C[I-1],C[I],xe[I]):s(xe[I-1],xe[I],C[I],C[I-1])}}M.push(C)}A.push(M)}let[L,R]=A;for(let b=0;b<w;b++)s(L[_][b+1],L[_][b],R[_][b],R[_][b+1]),s(L[0][b],L[0][b+1],R[0][b+1],R[0][b]);for(let b=0;b<_;b++)s(L[b+1][0],L[b][0],R[b][0],R[b+1][0]),s(L[b][w],L[b+1][w],R[b+1][w],R[b][w])}a(ih,rh,.403,.26,0),a(rh,hp,.297,.228,1),a(hp,sh,.052,.144,2);let c=n?12:21,l=[],u=[];for(let x=c;x>=1;x--){let p=x/c,d=.88*p+.12;l.push(sh(d)),u.push(.139+.066*d*d)}let h=new Ms(sh(.12),On([.699,3.674,1.016]),On([.645,3.597,1.033]),ih(.118)),f=n?8:14;for(let x=0;x<=f;x++)l.push(h.getPoint(x/f)),u.push(.139-.009*x/f+.004*yi(Us*x/f));for(let x=1;x<=c;x++){let p=.118+.882*x/c;l.push(ih(p)),u.push(.008+.137*ni(1-p,.77))}o(l,u,n?9:16);let m=Array.from({length:c+1},(x,p)=>p/c);o(m.map(rh),m.map(x=>.01+.05*ni(1-x,.8)),n?6:10,!0);let g=new At;return g.setAttribute("position",new et(e,3)),g.setAttribute("color",new et(t,3)),g.setIndex(i),g.computeVertexNormals(),g}function fp(n,e=!1){let t=Zy(e),i=new Xt({vertexColors:!0,side:ft,roughness:.57}),r=[1,-1].map(o=>{let a=o>0?t:t.clone().scale(1,1,-1);if(o<0){let l=a.index.array;for(let u=0;u<l.length;u+=3){let h=l[u];l[u]=l[u+1],l[u+1]=h}}let c=new it(a,i);return c.name=o>0?"Right wing":"Left wing",c.position.set(Ns[0],Ns[1],o*Ns[2]),n.add(c),c});function s(o,a,c){let l=2*Us*c,u=0,h=0,f=0;if(o==="flight")u=.82+.09*oh(l),h=.155+.655*yi(l-.3),f=-.17+.1*oh(l+.38);else if(o==="strike"){let m=ni(yi(Us*c),2);u=.54*m,h=m*(.18+.34*yi(l-2.4)),f=-.11*m}else if(o==="walk")u=.042+.026*yi(2*l),h=.066*yi(2*l-.3),f=.035*yi(2*l);else{let m=yi(a*2*Us/3);u=.028*m,h=.041*m,f=-.022*m}r.forEach((m,g)=>{let x=g?-1:1;m.rotation.set(x*h,x*u,f,"XYZ")})}return{pose:s}}var Us,yi,oh,ni,On,ah,Ns,zl,ih,rh,hp,qy,sh,_i,dp=nt(()=>{En();({PI:Us,sin:yi,cos:oh,pow:ni}=Math),On=n=>new O(...n),ah=(n,e,t,i)=>{let r=new Ms(On(n),On(e),On(t),On(i));return s=>r.getPoint(s)},Ns=[1.08,2.24,.68],zl=[.65,3.58,1.02],ih=ah(zl,[-.13,3.62,1.19],[-1.55,2.9,1.44],[-1.71,1.925,1.32]),rh=ah(zl,[.13,3.2,1.26],[-.38,2.39,1.39],[-.47,1.76,1.27]),hp=ah(zl,[.46,3.14,1.02],[.34,2.4,1.04],[.69,2,.92]),qy=new zt([On(zl),On([.527,3.25,1.025]),On([.535,2.89,1]),On([.622,2.73,.96]),On([1.075,2.45,.795]),On([1.236,2.085,.476])],!1,"catmullrom",.4),sh=n=>qy.getPoint(n),_i={red:new se("#bd2e33"),sun:new se("#f45d36"),rim:new se("#851e2e"),rose:new se("#db482b"),accent:new se("#f57436"),glow:new se("#ffb23e"),haze:new se("#ffcc66"),gold:new se("#ffdf86")}});function lh(n,e){let t=cr(n.length-2,Math.floor(e)),i=e-t;return n[t].map((r,s)=>{let o=n[vi(0,t-1)][s],a=n[t+1][s],c=n[cr(n.length-1,t+2)][s];return r+i*.5*(a-o+i*(2*o-5*r+4*a-c+i*(3*(r-a)+c-o)))})}function ch(n,e,t,i,r){let s=new At,o=[],a=[],c=[];for(let u=0;u<=e;u++)for(let h=0;h<t;h++){let[f,m]=r(u/e,h);if(o.push(f.x,f.y,f.z),a.push(m.r,m.g,m.b),u){let g=(u-1)*t+h,x=(u-1)*t+(h+1)%t;c.push(g,x,g+t,x,x+t,g+t)}}for(let u of[0,e*t]){let h=o.length/3,f=new O,m=new O;for(let g=0;g<t;g++){f.add(new O().fromArray(o,(u+g)*3)),m.add(new O().fromArray(a,(u+g)*3));let x=u+g,p=u+(g+1)%t;u?c.push(h,x,p):c.push(h,p,x)}o.push(...f.divideScalar(t).toArray()),a.push(...m.divideScalar(t).toArray())}s.setAttribute("position",new et(o,3)),s.setAttribute("color",new et(a,3)),s.setIndex(c),s.computeVertexNormals();let l=new it(s,i);return l.name=n,l}function mp(n,e=!1){let t=new Xt({vertexColors:!0,roughness:.63,side:ft}),i=new ei({vertexColors:!0,side:ft,toneMapped:!1}),r=new Ut;r.name="Tail swivel",r.position.set(-1.21,1.68,0),n.add(r);let s=e?16:26,o=e?5:8,a=new zt(uh.map(_=>new O(_[0],_[1],_[2])),!1,"catmullrom",.5),c=ch("Tapered tail",e?24:44,s,t,(_,w)=>{let A=a.getTangent(_),L=a.getPoint(_).sub(r.position),R=new O(-A.y*ii((_-.228)/.133),A.x,0).normalize(),b=A.clone().cross(R).normalize(),[,,,M,E,C]=lh(uh,_*(uh.length-1)),k=vi(.04,C),F=e?.063:.029,B=w<=o,I=B?-k+2*k*w/o:k+F+(2*lr-2*(k+F))*(w-o-1)/(s-o-2);L.addScaledVector(R,Do(I)*M).addScaledVector(b,mn(I)*E);let z=B?zn(16764551).lerp(zn(15898450),ii(_*.9)):zn(14434352).lerp(zn(11543345),ii((_-.38)*2.8));return B||(z.lerp(zn(16535594),ii((_-.775)*5)),z.multiplyScalar(1-.16*vi(0,-Do(I))*ii(1-_*2))),B&&_>.72&&z.lerp(zn(12396072),ii((_-.72)*8)),[L,z]});r.add(c);let l=new Ut;l.name="Wick",l.position.set(-2.488,2.806,.272).sub(r.position),r.add(l);let u=new Ut;u.name="Living ember",l.add(u);let h=new Wt;h.name="Ember centre",h.position.y=.897,u.add(h);let f=e?15:26,m=e?[0,3,4,6,7,8,9,10,11,12,15]:[0,5,6,9,10,13,16,17,20,21,26],g=[16744996,16734992,16753438,16765507,16774787,16777130,16772708,16763191,16758309,16747284,16735254].map(zn),x=ch("Flame",e?25:45,f*2,i,(_,w)=>{let[A,L,R,b,M,E,C,k,F]=lh(pp,_*(pp.length-1)),B=vi(.3,R-L),I=be=>Yy(1-2*ii((be-L)/B)),z=w<=f?1:-1,D=w<=f?w:2*f-w,H=vi(.18,cr(lr-.7,I(b))),U=cr(lr-.18,vi(H+.48,I(M))),Y=cr(U-.21,vi(H+.104,I(E))),re=vi(Y+.11,cr(U-.1,I(C))),ve=[0,H-.045,H,Y-.04,Y,(Y+re)/2,re,re+.04,U,U+.04,lr],ne=m.findIndex((be,Xe)=>Xe>0&&be>=D),xe=(D-m[ne-1])/(m[ne]-m[ne-1]),Q=ve[ne-1]+xe*(ve[ne]-ve[ne-1]),K=g[ne-1].clone().lerp(g[ne],xe),oe=ii(1-cr(Q,lr-Q)/.44)**2;return K.lerp(zn(16761143),oe*ii((161-A)/50)*.66),K.lerp(zn(16271380),ii((A-114)/50)),K.lerp(zn(16756780),.41*ii((A-133)/30)*oe),[new O((L+B*(1-Do(Q))*.5)/100,A/100,(F+z*mn(Q)*vi(.2,k))/100),K]});u.add(x);function p(_,w,A,L){let R=new Ut;R.position.set(A,L,0),u.add(R);let b=e?9:14,M=new zt(w.map(C=>new O(C[0],C[1],C[2])),!1,"catmullrom",.5),E=ch(_,e?10:16,b,i,(C,k)=>{let F=M.getTangent(C),B=M.getPoint(C).multiplyScalar(.01).sub(R.position),I=new O(-F.y,F.x,0).normalize(),z=F.clone().cross(I).normalize(),D=2*lr*k/b,H=lh(w,C*(w.length-1))[3]/100;B.addScaledVector(I,Do(D)*H).addScaledVector(z,mn(D)*H*.84);let U=zn(16738580).lerp(zn(16748819),.5-.45*Do(D));return[B,U]});return R.add(E),R}let d=p("Split flame",[[-11,84,-7,20],[-10,105,-8,17],[-19,116,-9,10],[-33,119,-10,6],[-42,114,-10,3],[-45,106,-10,.2]],-.05,.88),y=p("Ember curl",[[17,32,2,16],[37,28,4,13],[48,35,5,7],[52,40,5,3],[50,48,4,.2]],.2,.32);function v(_,w,A){let L=A*2*lr,R=_==="walk",b=_==="flight",E=_==="strike"?mn(A*lr)**2:0,C=(R?.195:b?.118:.102)*mn(L);r.rotation.set(.056*mn(L),C,-.05*mn(L)+(b?.112:0)+.094*E),l.rotation.set(-.074*mn(L),.598+.147*mn(L*2),-.081*mn(L*2)+.06*E);let k=.058*mn(L*3)+.021*mn(L*5);u.scale.set(1-k*.65+E*.12,1+k+E*.14,1+k*.4),d.rotation.z=.126*mn(L*3),y.rotation.z=.111*mn(L*2)}return v("idle",0,0),{pose:v,fire:h}}var mn,Do,lr,vi,cr,Yy,ii,zn,uh,pp,gp=nt(()=>{En();({sin:mn,cos:Do,PI:lr,max:vi,min:cr,acos:Yy}=Math),ii=n=>cr(1,vi(0,n)),zn=n=>new se(n);uh=[[-.68,1.84,0,.69,.78,1.27],[-.99,1.8,0,.74,.838,1.25],[-1.25,1.698,0,.682,.754,1.205],[-1.73,1.4,0,.465,.566,1.152],[-2.13,1.304,.062,.397,.448,1.108],[-2.49,1.369,.152,.394,.413,1.02],[-2.79,1.592,.193,.354,.359,.962],[-2.973,1.938,.209,.302,.312,.86],[-3.029,2.253,.216,.231,.251,.648],[-2.99,2.459,.23,.184,.199,.455],[-2.886,2.635,.26,.145,.156,.268],[-2.689,2.819,.303,.115,.121,.102],[-2.467,2.953,.392,.072,.078,.042],[-2.347,3.135,.489,.005,.005,.042]],pp=[[2,-12,-11,-11.9,-11.3,-11.7,-11.4,.5,-3],[10,-12,15,-3,11,0,5,10,-2],[19,-14,36,-6,24,3,14,18,-3],[31,-20,49,1,29,8,22,26,-1],[44,-45,45,-13,25,-1,23,32,-4],[59,-53,42,-29,17,-8,16,39,-8],[69,-54,62,-33,26,-13,17,43,-9],[83,-50,81,-32,59,-12,30,47,-9],[99,-37,93,-26,72,-3,60,47,-5],[111,-21,95,-16,73,24,62,43,1],[120,12,93,17,69,37,55,39,6],[128,26,90,29,62,44,53,35,9],[141,21,83,29,51,43,46,30,11],[153,5,71,15,35,29,31,25,12],[164,-2,53,5,18,11,13,20,13],[175,-1,26,3,8,5,6,12,12],[187,7,15,9,12,10,11,5,9],[197,20,21,20.2,20.7,20.4,20.5,.5,6]]});function Mp(n,e){let t=0;for(;t<n.length-2&&e>n[t+1][0];)t++;let i=n[Si(0,t-1)],r=n[t],s=n[t+1],o=n[bp(n.length-1,t+2)],a=s[0]-r[0],c=Mi((e-r[0])/a),l=1-c;return r.map((u,h)=>u*l*l*(1+2*c)+s[h]*c*c*(3-2*c)+a*c*l*(l*(s[h]-i[h])/(s[0]-i[0])-c*(o[h]-u)/(o[0]-r[0])))}function Fs(n,e,t,i=!1,r=!1){let s=[],o=[],a=[],c=Uo(t);function l(f,m,g,x=1,p=!1){let d=s.length/3,y=p?f:f+1;for(let v=0;v<=m;v++)for(let _=0;_<y;_++){let[w,A]=g(_/f,v/m);if(s.push(...w.sub(c).toArray()),o.push(...A.toArray()),v<m&&_<f){let L=d+v*y+_,R=d+v*y+(_+1)%y;x>0?a.push(L,R,L+y,R,R+y,L+y):a.push(L,L+y,R,R,L+y,R+y)}}}function u(f,m,g,x=14,p=16,d=1,y=!1){let v=new zt(f.map(([M,E,C])=>new O(M,E,C*d)),!1,"catmullrom",.45),_=new zt(f.map(([,,,M,E])=>new O(M,E??M,0)),!1,"catmullrom",.45),w=new O(0,0,1),A=new O,L,R,b;l(x,p,(M,E)=>{M||(L=v.getTangent(E),R=v.getPoint(E),b=_.getPoint(E),A.crossVectors(w,L).normalize(),w.crossVectors(L,A).normalize());let C=y?1-.018*Vr(Si(0,bi((E+.03)*ln*9)),12):1,k=R.clone().addScaledVector(A,Si(5e-4,b.x)*bi(M*ln*2)*C).addScaledVector(w,Si(5e-4,b.y)*gn(M*ln*2)*C),F=ri(m).lerp(ri(g),E).multiplyScalar(C<.99?.88:1);return[k,F]},1,!0)}function h(){let f=new At;f.setAttribute("position",new et(s,3)),f.setAttribute("color",new et(o,3)),f.setIndex(a),f.computeVertexNormals();let m=i?new ei({vertexColors:!0,side:ft}):new Xt({vertexColors:!0,side:ft,roughness:r?.26:.64}),g=new it(f,m);return g.name=e,n.add(g),g}return{sweep:u,sheet:l,finish:h}}function yp(n,e){let[,t,i,r]=Mp(Sp,n),s=Mi(2*(e-i)/(t-i)-1,-1,1);return r*Vr(Si(0,1-Vr(vp(s),2.4)),1/2.4)}function wp(n,e=!1){let t=new Ut;t.name="Head",n.add(t);let i=[1.69,3.55,0],r=[1.91,3.685,0],s=Fs(t,"Crown and muzzle",i),o=new Ut;o.name="Jaw",t.add(o),o.position.copy(Uo(r).sub(Uo(i)));let a=Fs(o,"Chin",r),c=Fs(t,"Mouth and teeth",i),l=Fs(t,"Crests and horns",i),u=d=>e?Math.ceil(d*.61):d;function h(d,y,v,_,w){d.sheet(u(36),u(52),(A,L)=>{let R=ur(y[0][0],y.at(-1)[0],(1-bi(L*ln))*.5),[,b,M,E]=Mp(y,R),C=2*ln*A,k=ur(M,b,.5+_p(gn(C),2/2.4)*.5),F=E*_p(bi(C),2/2.4),B=ri(v).lerp(ri(_),.5+.5*gn(C));if(w){let I=Math.exp(-(((R-2.48)*4.5)**2+((k-4.066)*5.6)**2));B.multiplyScalar(1-.44*I)}return[new O(R,k,F),B]},-1,!0)}h(s,Sp,"c73323","ef4a2b",!0),h(a,Qy,"ffcf8c","ffe2a8",!1),h(c,[[1.92,3.75,3.73,.32],[2.15,3.785,3.625,.585],[2.44,3.711,3.49,.482],[2.76,3.641,3.385,.353],[2.945,3.61,3.322,.255],[3.067,3.566,3.39,.104],[3.095,3.489,3.489,1e-5]],"8c3027","300f1c",!1);for(let d of xp){let y=(v,_,w,A,L=12,R=14,b=!1)=>v.sweep(_,w,A,u(L),u(R),d,b);y(l,[[1.898,4.27,.36,.264],[1.76,4.42,.51,.248],[1.55,4.51,.648,.195],[1.28,4.575,.793,.142],[1.068,4.759,.875,.096],[.977,4.967,.862,.024],[.976,4.995,.857,0]],"e5944b","fff2b9",19,42,!0),y(l,[[1.948,4.243,.343,.167],[1.69,4.203,.485,.252,.203],[1.384,4.231,.634,.166,.148],[1.031,4.109,.819,.02,.019],[1,4.101,.83,0]],"b8202b","f24a27"),y(l,[[2.062,4.077,.483,.171],[1.829,4.047,.61,.199,.15],[1.56,4.112,.731,.137,.1],[1.388,4.2,.844,0]],"bf2424","ff6732"),y(l,[[1.9,3.964,.399,.197],[1.66,3.907,.518,.203,.17],[1.41,3.766,.617,.133,.102],[1.267,3.544,.739,0]],"ae1724","e54425"),y(l,[[1.737,3.904,.363,.193],[1.556,3.703,.459,.172,.153],[1.506,3.477,.513,.081,.11],[1.54,3.3,.548,0]],"9e1c26","e94422"),y(l,[[2.18,4.301,.08,.084],[1.901,4.516,.171,.172,.164],[1.639,4.716,.247,.092,.095],[1.36,4.789,.285,0]],"b62224","a7202d"),y(l,[[2.695,4.042,.376,.006],[2.616,4.149,.465,.086,.082],[2.454,4.29,.568,.101,.117],[2.202,4.401,.623,.092,.073],[2.002,4.383,.662,.012]],"f47219","ffb135",16,20),y(l,[[2.51,4.267,.548,.047],[2.32,4.412,.551,.082],[2.064,4.544,.569,.001]],"f67218","fc9320"),y(c,[[2.647,3.666,.412,.046],[2.65,3.585,.423,.048],[2.68,3.486,.423,.002]],"ffdb8c","fff7cd",10,7),s.sheet(u(22),u(5),(v,_)=>{let w=3.041+.062*_*bi(2*v*ln),A=3.746-.048*_*bi(2*v*ln)+.032*_*gn(2*v*ln);return[new O(w,A,d*(yp(w,A)+.008)),ri("481621").lerp(ri("9d3022"),_*_)]},d,!0)}l.sweep([[2.44,4.283,0,.02],[2.31,4.421,0,.152,.21],[2.08,4.603,0,.149,.177],[1.929,4.739,0,.092],[1.756,4.854,0,0]],"ca3026","b8232c",u(14),u(14)),s.finish(),a.finish(),l.finish(),c.finish();let m=Fs(o,"Tongue",r);h(m,[[1.855,3.71,3.69,.01],[2.22,3.788,3.51,.518],[2.53,3.624,3.459,.487],[2.737,3.538,3.386,.39],[2.98,3.422,3.35,.251],[3.033,3.372,3.368,.001]],"631d1b","b7332d",!1),m.finish();let g=[];for(let d of xp){let L=function(R,b,M,E,C,k,F){_.sheet(u(C>=5?13:25),u(C>=5?4:10),(B,I)=>{let z=(B-.5)*ln,D=R+M*gn(z),[H,U]=w(D),Y=ur(H,U,.056),re=ur(H,U,.856),ve=E*Si(.001,bi(z)),ne=ur(Mi(b-ve,Y,re),Mi(b+ve,Y,re),I);return[A(D,ne,C),ri(k).lerp(ri(F),Mi(.5+.5*(ne-b)/E))]},d)},y=new Ut;y.name=d>0?"Left eyelid":"Right eyelid";let v=[2.45,4.08,.58*d];y.position.copy(Uo(v).sub(Uo(i))),t.add(y),g.push(y);let _=Fs(y,"Amber iris "+d,v,!0),w=R=>{let b=Mi((R-2.156)/.541),M=Vr(Si(1e-5,gn(ln*b)),.658),E=4.213-.218*b;return[E-.218*M,E+.132*M]},A=(R,b,M)=>{let[E,C]=w(R),k=Mi((b-E)/(C-E)),F=.046*Vr(Si(0,gn(ln*(R-2.156)/.541)),.64)*gn(ln*k);return new O(R,b,d*(yp(R,b)+.009+F+M*.0046))};for(let R of[0,1])_.sheet(u(30),u(8),(b,M)=>{let E=2.156+.541*ur(.078*R,1-.041*R,b),[C,k]=w(E),F=ur(C,k,ur(.044*R,1-.134*R,M));return[A(E,F,R),R?ri("fff8cd").lerp(ri("efb878"),M**3):ri("3e1014")]},d);L(2.494,4.039,.16,.196,2,"7c2c0a","4d1607"),L(2.494,4.039,.144,.177,3,"ffc434","a33a07"),L(2.505,4.065,.087,.129,4,"461304","210d0a"),L(2.483,4.109,.024,.029,5,"fffbe3","ffffff"),L(2.557,3.976,.012,.013,5,"ffdd76","ffea98"),_.finish()}t.traverse(d=>{if(!(d instanceof it))return;let y=d.geometry.attributes.position;for(let v=0;v<y.count;v++){let _=y.getX(v),w=_+(d.parent===o?r[0]:d.parent===t?i[0]:2.45);y.setX(v,_-.145*Mi((w-2.699)/.51))}d.geometry.computeVertexNormals()});let x=new Wt;x.name="Breath socket",x.position.set(3.022-i[0],3.403-i[1],0),t.add(x);function p(d,y,v){let _=ln*2*v,w=gn(_),A=d==="flight",L=d==="walk",R=d==="strike",b=R?gn(ln*Mi(v/.46))**2:0,M=R?gn(ln*Mi((v-.24)/.73))**2:0;t.rotation.set(0,-.206+.175*M+(L?.041*gn(_):A?.017*gn(_):.028*w),.027*w+(L?.051*gn(2*_):0)+(A?.069*bi(_):0)+.18*b-.07*M,"YXZ"),o.rotation.z=-.006*(1-bi(_))-.278*M-.023*b,x.position.y=3.403-i[1]-.095*M;let E=d==="idle"?Vr(Si(0,bi(_-4.72)),130):0;for(let C of g)C.scale.y=1-.99*E}return{pose:p,mouth:x}}var bi,gn,ln,vp,Si,bp,Vr,yS,ri,Mi,ur,Uo,xp,Sp,Qy,_p,Tp=nt(()=>{En();({cos:bi,sin:gn,PI:ln,abs:vp,max:Si,min:bp,pow:Vr,sqrt:yS}=Math),ri=n=>new se("#"+n),Mi=(n,e=0,t=1)=>bp(t,Si(e,n)),ur=(n,e,t)=>n+(e-n)*t,Uo=n=>new O(...n),xp=[1,-1];Sp=[[1.17,4.016,4.009,.003],[1.27,4.3,3.75,.3],[1.53,4.52,3.49,.562],[1.81,4.64,3.47,.68],[2.06,4.67,3.57,.729],[2.29,4.6,3.624,.706],[2.49,4.46,3.548,.638],[2.66,4.2,3.493,.54],[2.765,3.978,3.47,.481],[2.92,3.935,3.445,.457],[3.085,3.864,3.441,.363],[3.168,3.78,3.493,.237],[3.205,3.635,3.635,1e-5]],Qy=[[1.55,3.667,3.648,.01],[1.73,3.91,3.45,.543],[1.96,3.88,3.364,.694],[2.16,3.836,3.336,.712],[2.4,3.674,3.281,.643],[2.74,3.504,3.208,.495],[2.96,3.416,3.206,.354],[3.06,3.401,3.233,.227],[3.113,3.328,3.328,1e-5]],_p=(n,e)=>Math.sign(n)*Vr(vp(n),e)});function Ap(n=!1){let e=new Ut;e.name="Embertail";let t=cp(e,n),i=fp(e,n),r=mp(e,n),s=new Ut;s.name="Neck",e.add(s);let o=wp(s,n);function a(c,l,u){t.pose(c,l,u),t.anchor.parent.updateMatrix(),s.position.copy(t.anchor.position).applyMatrix4(t.anchor.parent.matrix),s.rotation.set(0,0,0),o.pose(c,l,u),i.pose(c,l,u),r.pose(c,l,u)}return a("idle",0,0),{root:e,pose:a,mouth:o.mouth,fire:r.fire}}var Ep=nt(()=>{En();up();dp();gp();Tp()});function tt(n,e,t,i,r,s){let[o,a,c,l,u,h,f,m,g]=s.split(" ").map(x=>"#"+x);hh[n]=Object.freeze({element:e,secondary:r===e?void 0:r,tip:i,wing:t,mark:r,main:o,shadow:a,light:c,belly:l,horn:u,accent:h,glow:f,ink:m,membrane:g})}function Rp(n){if(!Object.hasOwn(Cp,n))throw new RangeError("Unknown species");return Cp[n]}var hh,Cp,Lp=nt(()=>{jr();hh={};tt("ember","fire","fire","fire","fire","dc4030 9d2330 fb6d39 ffd291 ffe3a5 ff9224 fff17b 8a1d2e ffa43b");tt("nightveil","dark","dark","dark","dark","383c50 181c31 535a6c 799abe b4eaff 4fc5fa 94faff 101228 33446d");tt("voltclaw","volt","volt","volt","volt","ffbf19 dd740e ffee50 fff0a2 383451 ffef3d fffdbb 19152e ffe33f");tt("ashdrift","smoke","smoke","smoke","smoke","897f94 4d435d bcb0c5 ebdccd d2c2c4 f2c3ab fff4df 3e334b b7a2bb");tt("cinderwing","fire","smoke","smoke","smoke","c85130 832833 ff8d3e ffc085 473549 ff9732 ffda87 46293a 92616d");tt("duskfire","fire","dark","fire","dark","722039 2e1830 c9393b e58e68 efb493 ff6232 ffd074 231731 481d3a");tt("wraith","smoke","smoke","dark","dark","574780 30254f 8e79ae c4c5ea e5d7ff b58df8 78fcf1 261e4a 635999");tt("sunburst","fire","fire","volt","volt","ef6824 b33318 ff9e20 ffe9a3 743d30 ffc821 fff894 853025 ffac26");tt("tempest","smoke","volt","smoke","volt","4b638e 29305b 8ea7bc efdfbc fcf0a7 ffd144 fff8ac 272543 929bc7");tt("nightbolt","dark","dark","volt","volt","33234f 211339 6747a0 9381cc e8e3ff bb77ff ffec8c 160e2f 58309e");tt("brook","smoke","water","water","smoke","27bccc 126487 62faf0 fdebc4 fff2c9 25f3e3 9bfffc 14508a 54efed");tt("fern","fire","leaf","leaf","smoke","88ac30 416220 bde748 ffde91 b18550 eadc4b f7ff9c 395c21 aed32e");tt("brine","volt","water","volt","volt","3988ad 1e497d 72e5ef f1dca0 404273 fbd16b fff0ab 152b5d 44bfc6");tt("briar","dark","leaf","stone","dark","326853 162a36 4b9979 acbfa0 e8b684 e18083 ffade8 2d1b41 6b2673");tt("umbra","dark","dark","dark","volt","251447 130c2c 572d76 8c638f c6a0ff fc56ba ffe5ab 140c33 9b307a");tt("kite","volt","volt","volt","volt","7543c1 43218a ad6dee f9da9d ffee9f eaff7f fff8bf 3a1d6f b588e4");tt("cinder","fire","stone","stone","fire","b95f39 622a28 df8851 f2b166 f5b95a edb051 ffef99 492332 b07034");tt("opal","smoke","water","ice","dark","637ed2 2c448c 78bcfb c3f1f8 fbe8ff c89ae7 fffbf9 2d3983 d5bbf4");tt("thicket","fire","leaf","stone","smoke","4d8444 234837 79bb51 e4e7a8 b7794e edbd58 f7eb94 533429 91b738");tt("aurora","volt","water","ice","smoke","654ac9 302178 9e8dfe dfcaff 95efff 62ffad e7ff8c 37267a e965d7");tt("star","fire","fire","fire","fire","e66331 aa3024 fda330 ffeaae fff5bb e8bd43 fffebb c74223 fcda50");tt("sunroot","fire","leaf","petal","fire","78a22e 525722 b3d33f f8df99 d0882f ff8334 fff86a 782a19 ffad25");tt("skytide","smoke","water","smoke","volt","5482c8 284a9d 86bbff ddeaff f3eeff ffc148 ffed91 3d346e 9bdcfb");tt("jade","smoke","leaf","water","smoke","119675 0f455d 3ae4a9 e0ffbf 9af5d4 85ffb5 f6ffcb 124d51 8df590");tt("puff","smoke","smoke","water","smoke","60c7ca 247389 8fe8ec fcf6d4 8c94ea f5afd7 fdeeff 3c6ea5 b7eefa");tt("sprig","fire","leaf","water","dark","5fbb8d 236847 8ae655 e8f0ae c7ee86 48d7cd d3fef9 23654a 8aee95");tt("flint","fire","stone","stone","dark","634647 3c252b 87605a e49d60 e3c490 ff6426 ffd657 281a27 cf4422");tt("ribbon","volt","smoke","fire","volt","d04d93 782356 f784be fde6a1 fdf183 fedd37 fffba5 702879 f87072");tt("coral","smoke","petal","water","fire","317cc3 253470 5bbee9 f8d6c0 ffaf90 ff836d ffe4bc 3b4173 f37d92");tt("acorn","fire","stone","leaf","smoke","985a31 553123 c28941 f3d684 f3c65d 99c54c eeff83 52271e b57631");tt("candle","fire","petal","fire","smoke","ef9233 ab431d f9c755 fff6be fff5ce ffda44 fff88c 6c3618 d45f23");tt("squall","volt","stone","volt","volt","4e5aa2 182a4c 839be1 e8c788 e9bd69 ffdf44 fdf4a8 2c2148 b78346");tt("glacier","smoke","ice","ice","dark","6babd0 355692 b6f5ff deffff f0edff 40d7ef fcffff 395b9e 99efff");tt("orchid","smoke","petal","petal","smoke","33a78f 1c5766 69edb1 f8fbc1 fcc0f4 f383cb ffdfd6 76377e f389bd");tt("comet","fire","stone","fire","volt","c6344c 7e1731 fd6d41 fcc584 f5d378 f58423 fff17b 501931 ea5738");tt("eclipse","dark","volt","dark","dark","40408b 251849 6d59bd c0acf4 efc559 fbd160 fcfabc 1a1446 9470de");Cp=Object.freeze(Object.fromEntries(Zi.map(n=>{if(!hh[n])throw new Error("Missing visual recipe for "+n);let{tier:e,name:t,role:i}=ut[n];return[n,Object.freeze({...hh[n],id:n,name:t,tier:e,role:i})]})))});function $y(n,e,t){let i=n.geometry;for(let r=0;r<t;r++){let g=function(x,p){let d=si(x,p)*s.count+Vi(x,p);if(m.has(d))return m.get(d);let y=c.length/3,v=new O;for(let _=0;_<3;_++)c.push((c[x*3+_]+c[p*3+_])*.5),v.setComponent(_,(l[x*3+_]+l[p*3+_])*.5),u.push((u[x*3+_]+u[p*3+_])*.5);return l.push(...v.normalize().toArray()),m.set(d,y),y},{position:s,normal:o,color:a}=i.attributes,c=Array.from(s.array),l=Array.from(o.array),u=Array.from(a.array),h=i.index.array,f=[],m=new Map;for(let x=0;x<h.length;x+=3){let p=h[x],d=h[x+1],y=h[x+2];if([p,d,y].some(v=>e*c[3*v+2]>.21&&cn(c[3*v]+.186)<.52&&cn(c[3*v+1]+.198)<.44)){let v=g(p,d),_=g(d,y),w=g(y,p);f.push(p,v,w,v,d,_,w,_,y,v,_,w)}else f.push(p,d,y)}i.setIndex(f);for(let[x,p]of[["position",c],["normal",l],["color",u]])i.setAttribute(x,new et(p,3))}}function Vl(n,e,t){let i=n.geometry,r=i.attributes,s=i.index.array,o=[],a=[],c=[],l=[],u=[],h=({p:g,n:x,c:p},d)=>(o.push(...g.toArray()),a.push(...x.toArray()),c.push(...(d?t:p).toArray()),c.length/3-1);for(let g=0;g<r.position.count;g++){let x=new O().fromBufferAttribute(r.position,g),p={p:x,n:new O().fromBufferAttribute(r.normal,g),c:new se().fromBufferAttribute(r.color,g),d:e(g,x)};u.push(p),h(p,p.d>=0)}let f=new Map;function m(g,x){let p=si(g,x)*u.length+Vi(g,x);if(!f.has(p)){let d=u[g],y=u[x],v=d.d/(d.d-y.d),_={p:d.p.clone().lerp(y.p,v),n:d.n.clone().lerp(y.n,v).normalize(),c:d.c.clone().lerp(y.c,v),d:0};f.set(p,[h(_,!1),h(_,!0)])}return f.get(p)}for(let g=0;g<s.length;g+=3){let x=[[],[]];for(let p=0;p<3;p++){let d=s[g+p],y=s[g+(p+1)%3],v=+(u[d].d>=0);if(x[v].push(d),v!==+(u[y].d>=0)){let _=m(d,y);x[0].push(_[0]),x[1].push(_[1])}}for(let p of x)for(let d=2;d<p.length;d++)l.push(p[0],p[d-1],p[d])}i.setAttribute("position",new et(o,3)),i.setAttribute("normal",new et(a,3)),i.setAttribute("color",new et(c,3)),i.setIndex(l)}function Ip(n,e,t){let{root:i}=n,r=Jt(e.main),s=Jt(e.shadow),o=Jt(e.light),a=Jt(e.belly),c=Jt(e.horn),l=Jt(e.accent),u=Jt(e.glow),h=Jt(e.ink),f=e.id==="voltclaw",m=e.secondary==="volt"||f,g=e.element==="dark",x=e.element==="smoke",p=new se,d=w=>w<.72?s.clone().lerp(r,hr((w-.36)/.36)):r.clone().lerp(o,hr((w-.72)/.29)),y=f?h:e.id==="duskfire"?Jt("#ff7345"):g?Jt("#60d2ff"):m?l:s;if(e.id!=="ember"&&i.traverse(w=>{if(!(w instanceof it))return;let A=w.name,L=w.geometry,R=L.attributes.color;if(/wing|flame|mouth|tongue|wisp|ember curl/i.test(A))return;let b=A==="Crests and horns",M=A.startsWith("Amber iris"),E=A.endsWith("paw"),C=A==="Tapered tail";for(let k=0;k<R.count;k++){p.fromBufferAttribute(R,k);let{r:F,g:B,b:I}=p,z;if(M){if(F>.96&&I>.43)continue;F>.75&&B>.35&&I>.13?z=Jt("#eaf7ff"):B<.04&&F<.2?z=Jt("#0d1025"):F<.27?z=h:z=(f?Jt("#eb6107"):l).clone().lerp(f?Jt("#ffe781"):u,hr(B*1.5))}else if(A==="Chin")z=a.clone().lerp(Jt("#fff3e1"),.14);else if(b&&I>.057)z=c.clone().lerp(f?h:s,.65*hr(1.16-B*1.35));else if(b&&B>.145)z=(f?h:l).clone().lerp(f?s:u,hr(B*1.8-.25)*.37);else if(A==="Crown and muzzle"&&F<.32)z=h;else if(E&&B>.21)z=(f?h:c).clone().multiplyScalar(.72+.36*B);else if(!b&&(B>.205||C&&k%(t?16:26)<=(t?5:8)))z=a.clone().multiplyScalar(.52+.76*si(1,B/.68)),C&&B<.24&&z.lerp(s,hr(1-B*3.2));else if(z=d(F),b&&z.lerp(h,.11),C&&z.lerp(s,.42*hr((k/R.count-.52)*2.6)),A.endsWith("shank")||E){let D=E?1:hr(.6-L.attributes.position.getY(k)*1.3);f?z.lerp(h,D*D):(g||x)&&z.lerp(s,.56*D)}R.setXYZ(k,z.r,z.g,z.b)}if(C){let k=t?16:26,F=t?5:8,B=t?24:44;Vl(w,(I,z)=>{let D=Math.floor(I/k)/B,H=I%k,U=cn(2*(H-F-1)/(k-F-2)-1);if(H<=F||D>.825||D<.218)return-.06;let Y=D-.081*U*U;return m?Vi(...[.262,.421,.581,.731].map((re,ve)=>.059-.008*ve-.031*U-cn(Y-re))):g||e.id==="duskfire"?Vi(...[.383,.558].map(re=>.024-.023*U-cn(Y-re))):.055-.033*U-cn(D-.625+.069*Pp(U*Jy*1.6))},y)}A==="Breast and neck"&&(m||g||e.id==="duskfire")&&Vl(w,(k,F)=>{let B=F.x,I=F.y+1.94,z=cn(F.z),D=Vi(...[-.98,-.42,.12,.64].map(Y=>.17-cn(B-Y-.31*z)-.13*z));if(I<1.5)return-.2;let H=si(D,I-1.88,1.06-B),U=si(1.73-B,.147-cn(I-3.29+.42*(B-1.1)),.162-.2*(B-1.1));return Vi(H,U)},y)}),e.tier>=1){let w=i.getObjectByName("Tapered tail");Vl(w,(A,L)=>si(-L.x-1.04,.117-cn(L.y-.303+.32*(L.x+1.75))),u)}if(e.id==="ember"&&e.tier===0&&e.mark==="fire")return;let v={fire:"#ffae46",dark:"#67ddff",volt:"#ffe13b",smoke:"#ded3ed"}[e.mark],_=(f||e.id==="sunburst")&&e.mark==="volt"?h:Jt(v).lerp(e.tier>=2?u:r,e.tier>=2?.18:.14);i.traverse(w=>{if(!(w instanceof it)||!w.name.includes("Hind")||!w.name.endsWith("upper"))return;let A=w.name.includes(" R ")?1:-1;$y(w,A,2),Vl(w,(L,R)=>{let b=R.x+.186,M=R.y+.198,E=b-.46*M,C=R.z*A-.198,k=(B,I,z)=>si(I-cn(E-B)-.21*cn(M),z-cn(M)),F=k(0,.144,.34);return e.mark==="fire"&&(F=Vi(k(-.04,.136,.32),k(.21,.081,.19))),e.mark==="dark"&&(F=si(.297-Math.hypot(b,M),Math.hypot(b-.136,M-.115)-.236)),e.mark==="smoke"&&(F=si(.315-cn(b),.119-cn(M+.105*Pp(9*b)))),e.mark==="volt"&&(F=Vi(k(-.165,.122,.36),k(.19,.104,.28))),si(F,C)},_)})}var si,Vi,Pp,cn,Jy,hr,Jt,kp=nt(()=>{En();({min:si,max:Vi,sin:Pp,abs:cn,PI:Jy}=Math),hr=n=>Vi(0,si(1,n)),Jt=n=>new se(n)});function Ky(n,e,t){if(e===2)return 0;let i=(r,s,o)=>Hl(0,Dp((t-r)/(s-r),(o-t)/(o-s)));return n==="dark"?e?.159*i(.32,.45,.54):.25*i(.18,.33,.43)+.108*i(.46,.54,.64):n==="volt"?(e?.233:.289)*i(0,.45,.53):n==="smoke"?(.12-.018*e)*oi(Vn(2*Hn*t),2)*(.6+t*.42)+.032*Vn(Hn*2*t):n==="water"?.13*oi(Vn(2*Hn*t),2)*(1-.38*t):n==="leaf"?.095*oi(Vn(Hn*t),3)*t:n==="ice"?(e?.13:.18)*(i(0,.26,.47)+i(.47,.75,1)):n==="petal"?.088*oi(Vn(Hn*t),14):0}function Up(n,e,t){if(e.id==="ember"&&e.wing==="fire")return;let{wing:i,tier:r}=e,s=new se(e.ink),o=new se(e.glow),a=new se(e.shadow),c=new se(e.membrane),l=new se(e.light),u=new se(e.accent),h=t?11:20,f=t?[9,9,4]:[15,15,7],[m,g,x]=jy[i],p=new se,d=new O,y=new O;for(let v of["Right wing","Left wing"]){let w=n.root.getObjectByName(v).geometry,A=w.getAttribute("position"),L=w.getAttribute("color"),R=0;for(let[b,M]of f.entries())for(let E of[!0,!1]){for(let C=0;C<=M;C++){let k=C/M,F=4*k*(1-k),B=Hl(0,Ky(i,b,k)),I=(1-.8*oi(1-k,5))*(1-.77*oi(k,5)),z=b===2?0:m-(b===1&&i==="petal"?.104:0);for(let D=h;D>=0;D--){let H=R+D*(M+1)+C,U=D/h,Y=D*(1-U*B),re=Math.floor(Y),ve=R+re*(M+1)+C;if(d.fromBufferAttribute(A,ve),re<h&&d.lerp(y.fromBufferAttribute(A,ve+M+1),Y-re),b===0&&i==="volt"&&(d.x-=.338*B*U*U),b===0&&i==="ice"&&(d.x-=.195*B*U*U),d.y-=F*z*oi(Y/h,3),b<2&&(i==="leaf"&&(d.y+=.14*Vn(2*Hn*k)*U*U*U,d.z+=Math.sign(d.z)*.074*F*U*U),i==="stone"&&(d.y+=.11*U*U*(Hl(0,4*fh(k-.5)-1)-1)),i==="ice"&&(d.y-=.119*U*U*Hl(0,1-4*fh(k-.47)))),A.setXYZ(H,d.x,d.y,d.z),p.copy(s).lerp(c,(.26+.74*I)*(.34+.66*U)),b<2){if(i==="volt")p.lerp(u,.48*I*oi(U,1.5)),p.multiplyScalar(1+.56*I*U),p.lerp(s,fr(.72,.795,U));else{if(p.lerp(u,g*I*oi(U,2.8)),i==="leaf"){let ne=1-fr(0,.111,fh(k-.56+.295*U));p.lerp(o,ne*(.2+.43*U))}i==="ice"&&p.lerp(o,.39*fr(.42,.46,k)),i==="stone"&&(p.multiplyScalar(k<.48?.86:1.18),p.lerp(s,.82*fr(.68,.76,U)),p.lerp(u,.45*fr(.8,.92,U))),p.lerp(o,oi(U,x)*(i==="stone"?.26:.97)),p.multiplyScalar(1+.36*I*U)}E||p.multiplyScalar(.9)}else p.multiplyScalar(.76);L.setXYZ(H,p.r,p.g,p.b)}}R+=(h+1)*(M+1)}for(let b=R;b<A.count;b++){let M=fr(.23,.84,L.getX(b));if(p.copy(s).lerp(a,(.16+.76*M)*(i==="volt"?.074:1)),p.lerp(l,oi(M,3)*(i==="volt"?.04:.36)),r>=3){let E=fr(.84,1.4,A.getY(b));p.lerp(o,E*E*M*(r===4?.88:.53))}L.setXYZ(b,p.r,p.g,p.b)}for(let b=0;b<A.count;b++){let M=A.getX(b),E=A.getY(b),C=fr(1.16,2.9,-M);i==="volt"&&A.setXY(b,M-.055*C,E+.42*C-.18*Vn(Hn*C)),i==="dark"&&A.setXY(b,M-.035*C,E+.102*C),i==="smoke"&&A.setXY(b,M+.046*C,E+.21*C+.13*Vn(Hn*C)),i==="water"&&A.setXY(b,M-.105*C,E+.173*C-.038*Vn(2*Hn*C)),i==="leaf"&&A.setXY(b,M+.026*C,E+.172*C+.155*Vn(Hn*C)),i==="petal"&&A.setXY(b,M+.184*C,E+.505*C+.14*Vn(Hn*C)),i==="stone"&&A.setXY(b,M+.211*C,E+.399*C+.132*Dp(C*2,2-C*2)),i==="ice"&&A.setXY(b,M-.065*C,E+.39*C-.105*Vn(Hn*C))}w.computeVertexNormals(),w.computeBoundingSphere(),A.needsUpdate=L.needsUpdate=!0}}var Vn,Hn,Hl,Dp,oi,fh,fr,jy,Np=nt(()=>{En();({sin:Vn,PI:Hn,max:Hl,min:Dp,pow:oi,abs:fh}=Math),fr=(n,e,t)=>Lu.smoothstep(t,n,e);jy={fire:[0,.8,12],smoke:[.146,.42,12],dark:[.095,.24,12],volt:[.265,0,0],water:[.015,.65,7],leaf:[.443,.52,16],stone:[.375,.16,15],ice:[.39,.37,6],petal:[.642,.44,5]}});function Fp(n,e,t,i,r,s){let o=[],a=[],c=[];for(let h=0;h<=e;h++){let[f,m,g]=r(h);for(let x=0;x<t;x++){let p=ph(2*No*x/t),d=Gn(2*No*x/t),y=f.clone().addScaledVector(m,p).addScaledVector(g,d);if(o.push(...y.toArray()),a.push(...s(h/e,p,d).toArray()),h<e){let v=h*t+x,_=h*t+(x+1)%t;c.push(v,v+t,_,_,v+t,_+t)}}if(h===0||h===e){let x=(e+1)*t+(h?1:0);for(let p=0;p<t;p++){let d=h*t+p,y=h*t+(p+1)%t;h?c.push(x,y,d):c.push(x,d,y)}}}for(let h of[0,e])o.push(...r(h)[0].toArray()),a.push(...s(h/e,0,0).toArray());let l=new At;l.setAttribute("position",new et(o,3)),l.setAttribute("color",new et(a,3)),l.setIndex(c),l.computeVertexNormals();let u=new it(l,i);return u.name=n,u}function Gl(n,e,t,i,r,s=!1){let o=new zt(e.map(([l,u,h])=>Bs(l,u,h))),a=new zt(e.map(([,,,l,u])=>Bs(l,u,0)),!1,"catmullrom",.35),c=(e.length-1)*(t?2:4);return Fp(n,c,t?12:24,i,l=>{let u=l/c,h=o.getTangent(u),f=a.getPoint(u),m=Bs(h.y,-h.x,0).normalize(),g=m.clone().cross(h).normalize(),x=s?.033*Cn((u-.1)*7)*Cn((.76-u)*7)*(1-ph(54*u-1)):0;return f.x+=x,f.y+=x*.63,[o.getPoint(u).addScaledVector(m,x),m.multiplyScalar(dh(.002,f.x)),g.multiplyScalar(dh(.002,f.y))]},r)}function nv(n,e){let t=new se(2179991).lerp(new se(n.shadow),.2),i=new se(3727103).lerp(new se(n.glow),.52);n.element==="smoke"&&(t.lerp(new se(n.shadow),.85),i.lerp(new se(n.accent),.78));let r=new se(16056319),s=Bp(),o=(u,h)=>{let f=Cn(1-Math.abs(h+.11*Gn(8*u))**1.8);return t.clone().lerp(i,Cn(f*1.85)).lerp(r,Cn((f-.64)*4)*Gn(No*u)).lerp(i,.45*Cn((u-.69)*4))},a=Gl("Ghost light",[[-.1,.02,.025,.025,.022],[.035,.21,.105,.21,.21],[.26,.44,.08,.31,.3],[.4,.72,.02,.308,.377],[.37,.97,-.09,.25,.31],[.168,1.21,-.136,.199,.233],[.065,1.472,-.079,.141,.173],[.14,1.726,.048,.092,.113],[.31,1.881,.099,.047,.05],[.51,1.969,.1,.003,.003]],e,s,o),c=Gl("Ghost ribbon",[[0,.23,.088,.096,.09],[-.235,.404,.035,.157,.159],[-.41,.677,-.035,.129,.12],[-.394,.892,-.079,.099,.131],[-.294,1.085,-.082,.065,.077],[-.248,1.305,-.087,.04,.048],[-.359,1.536,-.126,.003,.003]],e,s,o),l=Gl("Ghost curl",[[.26,.582,.014,.109,.091],[.534,.738,.044,.138,.153],[.753,.937,.085,.075,.09],[.822,1.128,.112,.044,.051],[.808,1.274,.117,.003,.003]],e,s,o);return a.add(c,l),a}function iv(n,e){let t=new se(4602207).lerp(new se(n.shadow),.52),i=new se(14671861).lerp(new se(n.glow),.23),r=new se(9866154).lerp(new se(n.light),.38),s=new se(n.accent);return Gl("Billowing smoke",[[-.11,.024,.01,.04,.032],[.019,.2,.136,.204,.227],[.279,.405,.13,.183,.203],[.478,.718,.07,.209,.25],[.576,1.119,-.06,.254,.286],[.417,1.457,-.154,.257,.31],[.09,1.593,-.168,.243,.308],[-.228,1.536,-.108,.207,.245],[-.443,1.337,.018,.147,.214],[-.464,1.038,.17,.125,.179],[-.298,.839,.213,.114,.132],[-.064,.86,.191,.083,.092],[.043,1.04,.135,.051,.057],[.004,1.169,.086,.029,.037],[-.117,1.242,.068,.003,.003]],e,new Xt({vertexColors:!0,side:ft,roughness:.84}),(o,a)=>t.clone().lerp(r,Cn(.15+o+.36*a)).lerp(i,Cn(1.49*a-.45)*Cn(5*o)).lerp(s,.85*Cn(1-o*3.6)),!0)}function rv(n,e){let t=[[-.145,.041,-.089,.023,.043,.031],[-.213,.342,.245,.188,.106,.197],[-.057,.715,.882,1.245,-.035,.251],[-.59,.648,.213,1.145,.03,.244],[.025,1.305,.464,1.515,.149,.196],[.692,2.016,.7,2.019,.092,.003]],i=new se(14970880).lerp(new se(n.ink),.33),r=new se(16759296).lerp(new se(n.accent),.17);n.element==="dark"&&(i.lerp(new se(n.shadow),.86),r.lerp(new se(n.accent),.94));let s=new se(16776148),o=new se(16776620).lerp(new se(n.glow),.21);return Fp("Thunderbolt",t.length-1,e?16:32,Bp(),a=>{let[c,l,u,h,f,m]=t[a];return[Bs((c+u)*.5,(l+h)*.5,f),Bs((u-c)*.5,(h-l)*.5,0),Bs(0,0,m)]},(a,c,l)=>i.clone().lerp(r,Cn(l*l*2.7)).lerp(o,Cn((l*l-.55)*5)).lerp(s,.42*Cn(a*3-2)))}function Op(n,e,t){if(e.tip==="fire")return()=>{};let i=n.fire.parent;for(let o of[...i.children])o!==n.fire&&i.remove(o);let r=e.tip==="dark"?nv(e,t):e.tip==="volt"?rv(e,t):iv(e,t);i.add(r);function s(o,a,c){let l=2*No*c,u=o==="strike"?Gn(No*c)**2:0,h=e.tip==="volt",f=e.tip==="dark",m=h?.042*tv(Gn(3*l),8):f?.043*Gn(2*l):.048*Gn(l);i.scale.set(1-m*.56+u*.07,1+m+u*.092,1+m),r.rotation.set(.043*ph(l),.068*Gn(l),h?.019*Gn(l*4):.06*Gn(l)),f&&(r.children[0].rotation.z=.095*Gn(2*l),r.children[1].rotation.z=.052*Gn(3*l))}return s("idle",0,0),s}var No,Gn,ph,dh,ev,tv,Cn,Bs,Bp,zp=nt(()=>{En();({PI:No,sin:Gn,cos:ph,max:dh,min:ev,pow:tv}=Math),Cn=n=>ev(1,dh(0,n)),Bs=(n,e,t)=>new O(n,e,t);Bp=()=>new ei({vertexColors:!0,side:ft,toneMapped:!1})});function ov(n,e,t,i,r,s){let o=i==="stone"||i==="ice",a=i==="leaf",c=(e.length-1)*(o?1:t?2:4),l=o?6:t?12:20,u=new zt(e.map(([d,y,v])=>mh(d,y,v))),h=new zt(e.map(([,,,d,y])=>mh(d,y,0)),!1,"catmullrom",.34),f=[],m=[],g=[];for(let d=0;d<=c;d++){let y=d/c,v=u.getPoint(y),_=u.getTangent(y),w=mh(_.y,-_.x,0).normalize(),A=w.clone().cross(_).normalize(),L=h.getPoint(y);for(let R=0;R<l;R++){let b=ql*2*R/l+(o?.36:0),M=o?Wl(b):Vp(Wl(b))*Gi(Wl(b))**1.35,E=Vp(dr(b))*Math.sqrt(Xl(0,1-M*M)),C=a?1-.56*Gi(M)+.15*$t(1-Gi(M)*8):1,k=v.clone().addScaledVector(w,M*Xl(.002,L.x)).addScaledVector(A,E*Xl(.002,L.y)*C);f.push(...k.toArray()),m.push(...r(y,M,E).toArray());let F=d*l+R,B=d*l+(R+1)%l;d<c&&g.push(F,F+l,B,B,F+l,B+l),d===0&&g.push((c+1)*l,F,B),d===c&&g.push((c+1)*l+1,B,F)}}for(let d of[0,1])f.push(...u.getPoint(d).toArray()),m.push(...r(d,0,0).toArray());let x=new At;x.setAttribute("position",new et(f,3)),x.setAttribute("color",new et(m,3)),x.setIndex(g),x.computeVertexNormals();let p=new it(x,s);return p.name=n,p}function av(n,e,t){let i=new Ut;i.name="Fin cluster";let r=n==="stone",s=n==="ice",o=n==="water",a=new Xt({vertexColors:!0,flatShading:r||s,roughness:r?.69:s?.26:.48,side:ft}),c=Hi(e.shadow),l=Hi(e.light),u=Hi(e.main),h=Hi(e.glow),f=Hi(e.accent),m=Hi("#fffcef");function g(x,p,d){i.add(ov(x,p,t,n,d,a))}if(r||s){let x=c.clone().lerp(u,.22),p=s?Hi("#54f1ff").lerp(h,.21):l.clone().lerp(f,.25),d=(y,v,_)=>{let w=s?$t((y-.36)*1.85):.42*y+.18;return x.clone().lerp(u,$t(y*3)).lerp(p,w).lerp(s?m:f,$t((y-.69)*4)*.75).multiplyScalar(s?1.24+.53*Gi(_)-.32*v:.78+.24*Gi(_)+.14*v)};if(s){g("Glacier peak",[[-.1,.056,.07,.074,.074],[.039,.343,.09,.218,.224],[.116,.827,.012,.277,.298],[.163,1.48,-.075,.197,.216],[.26,2.06,-.135,.004,.005]],d);for(let y of[-1,1]){let v=y>0?.17:0;g("Frost shard "+y,[[.01,.232,.073,.078,.071],[.084+y*.16,.49,.113,.181,.19],[.12+y*.5,.987+v,.128,.168,.19],[.12+y*.78,1.415+v,.053,.003,.003]],d)}g("Frost heart",[[.035,.273,.13,.1,.1],[.091,.592,.31,.19,.166],[.103,.835,.381,.126,.12],[.119,1.17,.512,.004,.004]],d)}else{g("Stone maul",[[-.117,.043,.028,.052,.057],[.024,.228,.125,.212,.207],[.113,.525,.104,.416,.391],[.145,.956,.008,.66,.517],[.169,1.336,-.046,.496,.444],[.095,1.607,-.052,.245,.214]],d);for(let y of[-1,1]){let v=y>0?.14:0;g("Basalt tooth "+y,[[.124,.422,.041,.111,.094],[.122+y*.393,.635,.085,.275,.273],[.122+y*.543,.96+v,.132,.358,.349],[.117+y*.53,1.285+v,.108,.246,.225]],d)}}}else if(o){let x=Hi("#89ffff").lerp(h,.26),p=u.clone().lerp(Hi("#05afdd"),.57),d=(y,v,_)=>c.clone().lerp(p,$t((y-.03)*2.3)).lerp(x,$t(y*.44+.28*Gi(_)+.18*v)).lerp(m,.67*$t((Gi(v)-.83)*6)*$t(y*3)).multiplyScalar(1.16+.76*y);g("Wave crest",[[-.11,.043,.04,.048,.051],[.084,.247,.111,.197,.214],[.39,.54,.113,.244,.201],[.55,.975,.068,.263,.2],[.52,1.417,-.065,.21,.135],[.66,1.745,-.136,.129,.087],[.913,1.963,-.171,.003,.003]],d),g("Wave trough",[[.029,.157,.09,.093,.077],[-.266,.39,.114,.161,.152],[-.536,.648,.076,.197,.17],[-.679,.938,-.018,.134,.107],[-.673,1.191,-.091,.004,.004]],d),g("Wave fold",[[.066,.176,.134,.065,.063],[.176,.502,.297,.166,.122],[.082,.867,.329,.204,.145],[-.148,1.23,.301,.16,.131],[-.225,1.613,.204,.003,.003]],d)}else if(n==="leaf"){let x=l.clone().lerp(f,.3),p=x.clone().lerp(m,.46),d=(y,v)=>{let _=$t(1-Gi(v)*8),w=$t(1-Gi(4*(y-.17*v*v)-Math.round(4*(y-.17*v*v)))*7);return c.clone().lerp(u,$t(.22+y*1.32)).lerp(x,$t(.91*y+.24*v)).lerp(p,(_*.78+w*.29*(1-_))*dr(ql*y)).multiplyScalar(1.18)};g("Spring leaf",[[-.11,.051,.031,.063,.056],[.056,.26,.119,.183,.208],[.208,.694,.02,.35,.23],[.304,1.107,-.102,.417,.267],[.391,1.486,-.141,.266,.17],[.471,1.796,-.135,.104,.078],[.573,1.948,-.095,.003,.003]],d),g("Left leaf",[[.004,.195,.071,.068,.064],[-.22,.439,.114,.23,.156],[-.479,.735,.122,.258,.153],[-.643,1.05,.029,.131,.091],[-.765,1.322,-.041,.003,.003]],d),g("Low leaf",[[.031,.192,.135,.09,.089],[.29,.408,.308,.186,.132],[.602,.568,.355,.212,.14],[.891,.745,.305,.092,.073],[1.068,.896,.182,.003,.003]],d)}else{let x=u.clone().lerp(f,.95),p=f.clone().lerp(h,.56),d=(y,v)=>c.clone().lerp(x,$t(2*y)).lerp(p,$t(.67*y+.18*v)).lerp(m,$t(5*(y-.78))*.83);g("Heart bud",[[-.107,.044,.041,.062,.065],[.025,.238,.118,.171,.206],[.106,.621,.063,.33,.3],[.149,1.09,.012,.36,.346],[.193,1.515,-.038,.244,.274],[.17,1.798,-.075,.006,.006]],(y,v)=>d(y,v,0).lerp(h,$t(y-.39)*.96));for(let y of[-1,1])g("High petal "+y,[[.026,.227,.088,.133,.123],[.1+y*.245,.595,.071,.285,.267],[.131+y*.44,.946,.026,.256,.291],[.141+y*.552,1.241,.02,.132,.132],[.101+y*.786,1.477,-.069,.005,.005]],d),g("Open petal "+y,[[.051,.277,.153,.036,.042],[.104+y*.17,.521,.299,.179,.161],[.11+y*.44,.619,.448,.184,.152],[.107+y*.728,.67,.461,.105,.089],[.128+y*.938,.738,.325,.004,.004]],d)}return i}function Hp(n,e,t){let i=n.fire.parent;for(let a of[...i.children])a!==n.fire&&i.remove(a);let r=e.tip,s=av(r,e,t);i.add(s);function o(a,c,l){let u=l*2*ql,h=a==="strike"?dr(l*ql)**2:0,f=r==="stone"||r==="ice";i.scale.set(1,1,1),s.rotation.set(.031*dr(2*u),.043*dr(u),f?.055*dr(u)+h*.094:.069*dr(u)),f||s.children.forEach((m,g)=>{let x=g%2?-1:1;m.rotation.z=(g?x:0)*(.072*dr(2*u+g*.63)-.106*h),m.rotation.x=.047*Wl(u+g)})}return o("idle",0,0),o}var ql,Wl,dr,Gi,Xl,sv,Vp,$t,mh,Hi,Gp=nt(()=>{En();({PI:ql,cos:Wl,sin:dr,abs:Gi,max:Xl,min:sv,sign:Vp}=Math),$t=n=>sv(1,Xl(0,n)),mh=(n,e,t)=>new O(n,e,t),Hi=n=>new se(n)});function Qp(n,e,t){let i=[],r=[],s=[];function o(c,l,u,h,f){let m=i.length/3;for(let g=0;g<=u;g++)for(let x=0;x<l;x++){let[p,d]=h(g,x*2*lv/l);if(i.push(p.x-e[0],p.y-e[1],c*p.z-e[2]),r.push(d.r,d.g,d.b),!g)continue;let y=m+g*l+x,v=m+g*l+(x+1)%l;c>0?s.push(y-l,v-l,v,v,y,y-l):s.push(y-l,y,v,v,v-l,y-l)}if(f){let g=m+(f==="end"?l*u:0);for(let x=1;x<l-1;x++)f==="end"==c>0?s.push(g,g+x,g+x+1):s.push(g,g+x+1,g+x)}}function a(c){let l=new At;l.setAttribute("position",new et(i,3)),l.setAttribute("color",new et(r,3)),l.setIndex(s),l.computeVertexNormals();let u=new it(l,t);u.name=c,n.add(u)}return{loft:o,finish:a}}function $p(n,e,t){let i=e.tier;if(i===0)return Yp;let r=n.root,s=r.getObjectByName("Head"),o=new Xt({vertexColors:!0,roughness:.38,metalness:.1,side:ft}),a=Qp(s,[1.69,3.55,0],o),c=i===4,l=!c&&(e.element==="smoke"||e.element==="dark"),u=R=>new se(R),h=u(l?"#94c6de":c?"#ffba35":"#e48e47"),f=u(l?"#efffff":c?"#fff1a1":"#ffe5a7"),m=u(l?"#324868":c?"#9f4110":"#7d341b"),g=u(e.ink),x=u(e.shadow),p=u(e.glow),d=Wn(x,g,e.element==="volt"?.95:.35).multiplyScalar(.57),y=t?10:16,v=[[-.154,.192,m],[-.133,.255,m],[-.109,.263,f],[-.086,.253,h],[.096,.219,h],[.118,.222,f],[.143,.199,m],[.155,.154,m]],_=Xn(-.843,.279,.46).normalize(),w=Xn(0,0,1).cross(_).normalize(),A=_.clone().cross(w);for(let R of[-1,1])a.loft(R,y,v.length-1,(b,M)=>{let[E,C,k]=v[b],F=i===1&&(b===3||b===4)?u(e.horn).g<.1?p:d:k;return[Xn(1.543,4.51,.651).addScaledVector(_,E).addScaledVector(w,C*un(M)).addScaledVector(A,C*Hr(M)),Zl(F,.81-.19*un(M))]});function L(R,b,M){let E=qp(b.map(([H,U,Y])=>Xn(H,U,Y))),C=qp(b.map(([,,,H,U])=>Xn(H,U??H,0))),k=t?8:14,F=(b.length-1)*(t?2:4),B=Xn(0,0,1),I=Xn(0,0,0),z,D;a.loft(R,k,F,(H,U)=>{let Y=H/F;if(!U){let re=E.getTangent(Y);I.crossVectors(B,re).normalize(),B.crossVectors(re,I).normalize(),D=E.getPoint(Y),z=C.getPoint(Y)}return[D.clone().addScaledVector(I,qn(.001,z.x)*un(U)).addScaledVector(B,qn(.001,z.y)*Hr(U)),M(Y,U)]},"end")}if(i>=2){let R=u(e.horn),b=Wn(x,u(e.main),.47),M=Wn(u(e.accent),p,.26),E=c?[[2.335,4.397,0,.17,.26],[2.248,4.621,0,.256,.272],...Zp[e.element].crest]:[[2.284,4.366,0,.192,.212],[2.139,4.611,0,.215,.205],[1.936,4.914,0,.185,.167],[1.634,5.087,0,.119,.088],[1.455,5.335,0,.002,.002]];L(1,E,(C,k)=>{let F=un(k),B=c?Wn(h,f,C*.8):Wn(b,M,C*1.3);return Wn(B,c?m:R,c?Yl(F*.6+.04):C*C)})}if(c){for(let C of[-1,1])L(C,[[2.421,4.372,.058,.105,.155],[2.289,4.523,.312,.176,.147],[2.035,4.686,.521,.163,.132],...Zp[e.element].guard],(k,F)=>Wn(Wn(h,f,k),m,.58*qn(0,un(F))));let R=Xn(.787,.617,0).normalize(),b=Xn(-R.y,R.x,0),M=u(e.element==="fire"?"#e52b24":e.element==="volt"?"#176bde":e.element==="dark"?"#10b3ee":"#9b69e0"),E=[[1,0,m],[1,.058,h],[.93,.084,f],[.76,.083,h],[.71,.071,m],[.66,.081,Zl(M,.39)],[.37,.147,M],[.006,.164,Wn(M,p,.28)]];a.loft(1,8,E.length-1,(C,k)=>{let[F,B,I]=E[C],z=F*(.88+.12*un(4*k)),D=Xn(2.456,4.548,0).addScaledVector(R,B+.115*qn(0,un(k))*F+.017).addScaledVector(b,.306*z*un(k));return D.z+=.249*z*Hr(k),[D,C<5?I:Wn(I,f,qn(0,un(k-.53))**6*.5)]},"end")}if(a.finish("Horn bands and crest"),i>=3)for(let R of[-1,1]){let b=r.getObjectByName(R>0?"Front R upper":"Front L upper"),M=Qp(b,[0,0,0],o),E=Wn(h,m,.27),C=[[.002,1,E],[.14,1,h],[.24,1,f],[.29,1,E],[.32,.978,d],[.52,.982,Wn(d,x,e.element==="volt"?.034:.16)],[.73,1,d],[.765,.99,g],[.787,1.025,m],[.82,1.034,f],[.91,1.04,h],[.936,1.035,f],[.978,.99,m],[1,.83,m]];if(M.loft(R,t?16:28,C.length-1,(k,F)=>{let[B,I,z]=C[k],D=un(F),H=Hr(F),U=1.46+.692*Xp(qn(0,1-Wp(D)),1.3)*qn(0,H)-.82*qn(0,-H),Y=B*U,re=.602*D*Hr(Y)*I,ve=.561*un(Y)*I,ne=.533*H*Hr(Y)*I;return[Xn(re-.038-.061*qn(0,-un(Y)),ve+.033+re*.075,ne+.044-.051*un(Y)),Zl(z,.9+.15*un(Y)+.1*D)]},"start"),c){let k=[[0,.72,d],[.18,.97,d],[.31,1,m],[.4,1.015,h],[.7,1.02,h],[.82,1.023,f],[.91,1,m],[1,.79,d]];M.loft(R,t?20:32,k.length-1,(F,B)=>{let[I,z,D]=k[F],H=un(B),U=Hr(B),Y=Xp(qn(0,1-Wp(H)),1.26)*qn(U,0),re=.114+.062*H-(.279+.442*Y)*I,ve=Yl((-re-.07)*2),ne=Yl(1.26+Jp(0,U)*.58),xe=z*ne,Q=(.549-.074*ve*ve)*H*xe-(R>0?.276:.059)*ve,K=(.497-.106*ve*ve)*U*xe+.027+.094*ve;return[Xn(Q,re,K),Zl(D,.75+.21*U+.13*H)]})}M.finish("Shoulder scale "+(R>0?"R":"L"))}return Yp}var Hr,un,lv,Wp,qn,Jp,Xp,Yl,Wn,Zl,Xn,qp,Zp,Yp,Kp=nt(()=>{En();({sin:Hr,cos:un,PI:lv,abs:Wp,max:qn,min:Jp,pow:Xp}=Math),Yl=n=>Jp(1,qn(0,n)),Wn=(n,e,t)=>n.clone().lerp(e,Yl(t)),Zl=(n,e)=>n.clone().multiplyScalar(e),Xn=(n,e,t)=>new O(n,e,t),qp=n=>new zt(n,!1,"catmullrom",.45),Zp={fire:{crest:[[2.038,4.977,0,.253,.187],[1.745,5.286,0,.148,.099],[1.663,5.644,0,.002]],guard:[[1.689,4.925,.729,.152,.094],[1.379,5.107,.869,.085,.056],[1.153,5.361,.96,.002]]},smoke:{crest:[[2.017,4.954,0,.248,.179],[1.918,5.305,0,.156,.107],[2.057,5.628,0,.002]],guard:[[1.661,4.866,.647,.155,.106],[1.366,5.096,.68,.094,.062],[1.29,5.387,.675,.002]]},dark:{crest:[[1.977,4.935,0,.203,.189],[1.814,5.176,0,.138,.109],[1.875,5.439,0,.002]],guard:[[1.739,4.924,.81,.173,.117],[1.607,5.254,.922,.102,.075],[1.66,5.594,.812,.002]]},volt:{crest:[[2.026,4.923,0,.219,.182],[1.69,5.193,0,.138,.101],[1.207,5.605,0,.002]],guard:[[1.667,4.96,.667,.138,.087],[1.303,5.111,.787,.081,.059],[.796,5.271,.931,.002]]}},Yp=(n,e,t)=>{}});function jp(n,e=!1){let t=Rp(n),i=Ap(e);i.root.name=t.name,Ip(i,t,e),Up(i,t,e);let r=(["water","leaf","petal","ice","stone"].includes(t.tip)?Hp:Op)(i,t,e),s=$p(i,t,e),o=(a,c,l)=>{i.pose(a,c,l),r(a,c,l),s(a,c,l)};return o("idle",0,0),{...i,look:t,pose:o}}var em=nt(()=>{Ep();Lp();kp();Np();zp();Gp();Kp()});var tm,nm,VS,HS,im=nt(()=>{tm={idle:3,walk:1.1,flight:1.35,strike:1.42},nm=Math.atan2(5,11),VS=Math.cos(nm),HS=Math.sin(nm)});var rm,sm=nt(()=>{rm={width:216,height:176,floor:161,size:192,ids:["ember","brook","fern","voltclaw","ashdrift","cinderwing","duskfire","nightveil","wraith","nightbolt","umbra"],anchors:{idle:[[68.0592,-87.7285],[68.5007,-88.4835],[68.8177,-89.0375],[68.9325,-89.2405],[68.8177,-89.0375],[68.5007,-88.4835],[68.0592,-87.7285],[67.6084,-86.9755],[67.2725,-86.4256],[67.1484,-86.2246],[67.2725,-86.4256],[67.6084,-86.9755]],strike:[[68.0592,-87.7285],[68.5427,-90.0334],[68.7641,-93.5826],[68.7925,-94.2307],[69.4876,-90.181],[70.2953,-84.667],[70.9146,-81.938],[71.0442,-80.7444],[70.5969,-81.0154],[69.6797,-82.6183],[68.5794,-84.869],[67.8798,-86.813]]}}});function om(n){let e=new Nn(1,1,{count:2,samples:2,resolveDepthBuffer:!1}),[t,i]=e.textures;i.generateMipmaps=!0,i.minFilter=pi;let r={base:{value:t},mask:{value:i},stepUV:{value:new st},lod:{value:0}},s=new nn({uniforms:r,depthTest:!1,depthWrite:!1,blending:ti,vertexShader:`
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
    `}),o=new it(new Lr(2,2),s);return o.frustumCulled=!1,{render(a,c,l,u,h){e.setSize(l,u),n.setRenderTarget(e),n.render(a,c),n.setRenderTarget(null);let f=2.15*h;r.stepUV.value.set(f/l,f/u),r.lod.value=Math.max(0,Math.log2(3.7*f)),n.render(o,c)},dispose(){o.geometry.dispose(),s.dispose(),e.dispose()}}}function am(n,e){let t=new Map,i=document.createElement("canvas"),r=i.getContext("2d");function s(a,c,l,u,h,f){let m=Math.min(6,Math.max(1.5,Math.round(4.3/f)*.5)),g=[c,l,u,h,m].join("/"),x=t.get(g);if(x)return t.delete(g),t.set(g,x),x;let p=Math.ceil(m*3.5),d=document.createElement("canvas");d.width=n+2*p,d.height=e+2*p,i.width!==d.width&&(i.width=d.width,i.height=d.height),r.globalCompositeOperation="source-over",r.clearRect(0,0,i.width,i.height);for(let _=0;_<16;_++){let w=_*Math.PI/8;r.drawImage(a,l*n,u*e,n,e,p+m*Math.cos(w),p+m*Math.sin(w),n,e)}r.globalCompositeOperation="source-in",r.fillStyle=h,r.fillRect(0,0,i.width,i.height);let y=d.getContext("2d");y.shadowColor=h,y.shadowBlur=m*2.5,y.drawImage(i,0,0);let v={image:d,pad:p};if(t.size>=64){let _=t.keys().next().value;t.get(_).image.width=0,t.delete(_)}return t.set(g,v),v}function o(){for(let{image:a}of t.values())a.width=0;t.clear(),i.width=0}return{get:s,clear:o}}var lm=nt(()=>{En()});function uv(n){return new nn({side:ft,vertexColors:!0,uniforms:{joints:{value:new Float32Array(gh*16)},facing:{value:1},rim:{value:new Tt}},vertexShader:`
      uniform mat4 joints[${gh}];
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
    `})}function hv(n){let e=jp(n,!0),t=[],i=0,r=0;if(e.root.traverseVisible(m=>{if(!(m instanceof it))return;t.push(m);let g=m.geometry,x=g.attributes.position.count;i+=x,r+=g.index?.count??x}),t.length>gh)throw Error("Too many animated parts in "+n);let s=new At,o=new Ot(new Float32Array(3*i),3),a=new Ot(new Float32Array(3*i),3),c=new Ot(new Float32Array(3*i),3),l=new Ot(new Uint8Array(2*i),2),u=new(i>=65536?Uint32Array:Uint16Array)(r),h=0,f=0;return t.forEach((m,g)=>{let x=m.geometry,p=x.attributes,d=p.position.count;o.array.set(p.position.array,h*3),a.array.set(p.normal.array,h*3),c.array.set(p.color.array,h*3);let y=m.material,v=y.isMeshStandardMaterial?y.roughness<.45?19:3:0;for(let _=0;_<d;_++)l.setXY(h+_,g,v);for(let _=0;_<(x.index?.count??d);_++)u[f++]=h+(x.index?x.index.getX(_):_);h+=d}),s.setAttribute("position",o),s.setAttribute("normal",a),s.setAttribute("color",c),s.setAttribute("pivot",l),s.setIndex(new Ot(u,1)),{geo:s,pose(m,g,x){e.pose(m.pose,tm[m.pose]*m.p,m.p),e.root.updateMatrixWorld(!0);for(let p=0;p<t.length;p++)t[p].matrixWorld.toArray(g,p*16);return x.setFromMatrixPosition(e.mouth.matrixWorld)}}}function um(n,e=!1){let t={alpha:!0,antialias:e,depth:e,powerPreference:"low-power",preserveDrawingBuffer:!0},i=n.getContext("webgl2",t);if(!i)throw Error("WebGL2 unavailable");let r=new Nl({canvas:n,context:i,...t}),s=new Ss(0,1,1,0,.1,3e4);s.position.z=16e3;let o=new yo,a=e?null:om(r),c=new Map,l=[],u=new O,h=new Pt,f=new Pt().makeRotationX(7*cm);function m(x,p,d,y){let v=Math.round(x*d),_=Math.round(p*d);(n.width!==v||n.height!==_)&&r.setSize(v,_,!1),s.top=p,s.right=x,s.updateProjectionMatrix();for(let A=y.length;A<l.length;A++)l[A].visible=!1;let w=y.map((A,L)=>{let{id:R,dir:b,tilt:M=0,yaw:E=0,x:C,y:k}=A;c.has(R)||c.set(R,hv(R));let F=c.get(R),B=l[L];B||(B=new it(F.geo,uv(e)),B.frustumCulled=!1,B.matrixAutoUpdate=!1,o.add(B),l.push(B)),B.visible=!0,B.geometry=F.geo;let I=B.material.uniforms;if(I.facing.value=b,A.highlight){let H=parseInt(A.highlight.slice(1),16);I.rim.value.set((H>>16)/255,(H>>8&255)/255,(H&255)/255,1)}else I.rim.value.set(0,0,0,0);let z=F.pose(A,I.joints.value,u),D=A.w/cv;return B.matrix.makeRotationZ(-M).multiply(h.makeScale(b*D,D,D)).multiply(f).multiply(h.makeRotationY(-(30+E)*cm)).setPosition(C,p-k,L*1024),B.matrixWorldNeedsUpdate=!0,z.applyMatrix4(B.matrix),{x:z.x,y:p-z.y}});return a?a.render(o,s,v,_,d):r.render(o,s),w}function g(){a?.dispose();for(let x of l)x.material.dispose();for(let x of c.values())x.geo.dispose();l.length=0,c.clear(),o.clear(),r.dispose()}return{render:m,dispose:g}}async function hm(n){let e=n.getContext("2d");if(!e)throw Error("Expected a fresh canvas for sprites");let{width:t,height:i,floor:r,size:s,ids:o,anchors:a}=rm;async function c(g){let x=new Image;if(x.src="crew-"+g+".webp",await x.decode(),x.width!==t*a[g].length||x.height!==i*o.length)throw Error("Mismatched sprite cells in "+g);return x}let[l,u]=await Promise.all([c("idle"),c("strike")]),h={idle:l,strike:u},f=am(t,i);function m(g,x,p,d){return(n.width!==Math.round(g*p)||n.height!==Math.round(x*p))&&(n.width=Math.round(g*p),n.height=Math.round(x*p)),e.resetTransform(),e.clearRect(0,0,n.width,n.height),d.map(({id:v,pose:_,p:w,w:A,tilt:L=0,dir:R,x:b,y:M,highlight:E})=>{let C=o.indexOf(v),k=a[_];if(C===-1)throw Error("Unbaked fighter "+v);let F=Math.round(w*k.length)%k.length,[B,I]=k[F],z=A/s,D=z*Math.cos(L),H=z*Math.sin(L);function U(){e.setTransform(D*R*p,H*R*p,-H*p,D*p,b*p,M*p)}if(E){let{image:Y,pad:re}=f.get(h[_],_,F,C,E,z);U(),e.drawImage(Y,-t/2-re,-r-re)}return{transform:U,pose:_,col:F,row:C,mouth:{x:b+D*R*B-H*I,y:M+H*R*B+D*I}}}).map(({transform:v,pose:_,col:w,row:A,mouth:L})=>(v(),e.drawImage(h[_],w*t,A*i,t,i,-t/2,-r,t,i),L))}return{render:m,dispose(){f.clear(),l.removeAttribute("src"),u.removeAttribute("src")}}}var cm,cv,gh,fm=nt(()=>{En();em();im();sm();lm();cm=Math.PI/180,cv=6.93,gh=32});function hn(n,e,t,i,r){let s=n.createRadialGradient(e,t,0,e,t,i);s.addColorStop(0,r+"dc"),s.addColorStop(.44,r+"78"),s.addColorStop(1,r+"00"),n.fillStyle=s,n.fillRect(e-i,t-i,i*2,i*2)}function Et(n,e,t,i,r,s=0,o=0,a=jl){n.beginPath(),n.arc(e,t,i,o,a),s?(n.strokeStyle=r,n.lineWidth=s,n.stroke()):(n.fillStyle=r,n.fill())}function Ct(n,e,t,i){n.lineWidth=i,n.strokeStyle=t,n.stroke(e)}function de(n,e,t,i,r,s,o,a,c=.12){if(r<.2)return;let l=xh[e]??(xh[e]=new Path2D(fv[e]));n.save(),n.translate(t,i),n.rotate(s),n.scale(r,r),a&&Ct(n,l,a,c),n.fillStyle=o,n.fill(l),n.restore()}function wi(n,e,t,i,r,s){if(r<.2)return;n.save(),n.translate(t,i),n.rotate(s);let o=n.createLinearGradient(-r,-r*.24,r,r*.32);o.addColorStop(0,e[1]),o.addColorStop(.52,e[2]),o.addColorStop(1,e[3]),de(n,"leaf",0,0,r,0,o,e[0],.19),de(n,"vein",0,0,r,0,e[3]),n.restore()}function Wi(n,e,t,i,r){Et(n,t,i,r,e[1]+"cf"),Et(n,t,i,r*.82,e[2]),Et(n,t-r*.23,i-r*.31,r*.34,e[4]),Et(n,t,i,r*.78,e[3],r*.18,.24,1.4)}function $l(n,e,t,i){hn(n,0,0,t*1.9,e[2]),de(n,"star",0,0,t*.88,i,e[2],e[0],.06),de(n,"star",0,0,t*.56,i+.78,e[3]),de(n,"star",0,0,t*.67,i,e[4]),hn(n,0,0,t*.81,e[4])}function xm(n,e,t,i,r,s){for(let o=0;o<3;o++){let a=i*(1.05-.34*o),c=t*(1-.12*o),l=Ke(17*r+o*.6)*a*.38,u=n.createLinearGradient(-c,-a,0,a*.7);u.addColorStop(0,e[o+1]+"00"),u.addColorStop(.26,e[o+1]+"b8"),u.addColorStop(.71,e[o+2]),u.addColorStop(1,s?[e[2],e[1],e[0]][o]:e[o+1]),n.beginPath(),n.moveTo(-c,0),n.bezierCurveTo(-.81*c,-a-l,-.67*c,.12*a,-.52*c,-a*.43),n.quadraticCurveTo(-.49*c,-.83*a,-.58*c,-1.32*a),n.bezierCurveTo(-.39*c,-1.13*a,-.41*c,-.52*a,-.29*c,-.89*a),n.quadraticCurveTo(-.24*c,-1.12*a,-.33*c,-1.37*a),n.bezierCurveTo(-.09*c,-1.2*a,-.025*c,-.59*a,0,0),n.bezierCurveTo(-.043*c,1.43*a,-.19*c,.62*a,-.32*c,1.14*a),n.quadraticCurveTo(-.3*c,.64*a,-.24*c,.54*a),n.bezierCurveTo(-.35*c,.7*a,-.41*c,.37*a,-.66*c,a*1.27+l),n.quadraticCurveTo(-.59*c,.65*a,-.54*c,.42*a),n.bezierCurveTo(-.7*c,.04*a,-.71*c,.93*a-l,-c,0),o===0&&(n.strokeStyle=e[0]+"c0",n.lineWidth=1.4,n.stroke()),n.fillStyle=u,n.fill()}s?(de(n,"blaze",-i*.92,0,.86*i,0,e[0]),de(n,"drop",-.71*i,-.12*i,i*.41,-.27,e[2])):hn(n,-1.75*i,0,i*.97,e[4])}function dv(n,e,t,i,r){let s=Ke(19*r)*i*.27;n.beginPath(),n.moveTo(-t,0),n.bezierCurveTo(-t*.7,-i*1.5+s,-t*.72,1.2*i,-t*.43,-.13*i),n.bezierCurveTo(-t*.28,-i*1.46,-.75*i,-1.95*i,0,-.25*i),n.bezierCurveTo(-.86*i,-.87*i,-i*.95,1.17*i,-t*.36,i*.92),n.bezierCurveTo(-t*.7,1.44*i,-t*.72,-.27*i,-t,0);let o=n.createLinearGradient(0,-i,0,i);o.addColorStop(0,e[3]),o.addColorStop(.62,e[2]),o.addColorStop(1,e[1]),n.strokeStyle=e[0],n.lineWidth=2.5,n.stroke(),n.fillStyle=o,n.fill(),n.beginPath(),n.moveTo(-t*.81,-.51*i+s*.5),n.bezierCurveTo(-t*.64,.24*i,-t*.48,i*.88,-t*.31,-i*.21),n.quadraticCurveTo(-t*.47,1.44*i,-t*.81,-.51*i+s*.5),n.fillStyle=e[4],n.fill();for(let a=0;a<5;a++){let c=bt*(a*.14+.19);Et(n,-i*(1.11-Dt(c)),-i*(.25+Ke(c)),i*(.22+.05*Ke(a*1.5+r*22)),e[4])}Wi(n,e,-.61*i,-1.82*i,.21*i),Wi(n,e,-1.54*i,-.12*i,.27*i)}function pv(n,e,t,i,r){for(let s of[-1,1]){let o=new Path2D;o.moveTo(-t,0),o.bezierCurveTo(-t*.68,i*2*s,-t*.42,-i*2*s,0,0),Ct(n,o,e[0],Gr(3,i*.46)),Ct(n,o,e[s>0?2:3],Gr(1.5,i*.28)),wi(n,e,-t*.69,s*i*.66,i*.76,s*(.81+.22*Dt(r*17))),wi(n,e,-t*.3,-s*i*.79,i*.8,s*(-.76+.25*Ke(r*20)))}wi(n,e,-i*.5,0,i*.91,r*3)}function Bo(n,e,t,i,r,s){let o=new Path2D,a=new Path2D;o.moveTo(-t,0);for(let c=1;c<8;c++){let l=-t*(1-c*.125+.05*Ke(2.43*c+r*5)),u=c%2===0?-1:1,h=u*i*(.53+.34*Dt(c*2.06+13*r));o.lineTo(l,h),(c===2||c===5)&&(a.moveTo(l,h),a.lineTo(l-i*.14,h*2),a.lineTo(l+i*.52,h*1.76),a.lineTo(l+i*.96,h+u*i*1.33))}o.lineTo(0,0);for(let[c,l]of[[a,.46],[o,1]])Ct(n,c,e[2]+"35",i*l*1.46),Ct(n,c,e[2]+"55",i*l*1.09),Ct(n,c,e[0],Gr(1,i*l*.69)),Ct(n,c,e[2],i*l*.47),Ct(n,c,s?e[0]:e[3],i*l*.28),Ct(n,c,s?e[3]:e[4],i*l*(s?.085:.17));if(s&&t>i*5)for(let c of[-1,1])de(n,"shard",-1.98*i,c*i*.89,i*1.43,-c*.52,e[1],e[0],.11),de(n,"shard",-1.95*i,c*i*.84,i,-c*.52,e[3]);hn(n,-.48*i,0,i,e[3]),de(n,"star",0,0,i*.83,-.58,e[4])}function mv(n,e,t,i,r,s){for(let o of[-1,1]){let a=new Path2D,c=i*o,l=.9*Ke(r*13)*i;a.moveTo(-t,0),a.bezierCurveTo(-t*.61,3.46*c,-t*.29,-2.74*c+l,0,0),a.bezierCurveTo(-t*.24,-c*.81+l,-t*.6,c*1.21,-t,0),Ct(n,a,e[0]+"b0",1.6);let u=n.createLinearGradient(-t,0,0,0);u.addColorStop(0,e[1]+"44"),u.addColorStop(.36,e[2]),u.addColorStop(.63,e[o>0?2:1]),u.addColorStop(1,e[3]),n.fillStyle=u,n.fill(a)}if(hn(n,-t*.48,0,i,e[2]),s){for(let o=0;o<3;o++){let a=o*2.094+r*9;de(n,"blaze",-i*(1.2+.7*Dt(a)),i*.72*Ke(a),i*.68,a,e[2],e[1],.28)}de(n,"crescent",-.35*i,0,i*1.27,0,e[3],e[0],.13),hn(n,-i*.06,-.27*i,i,e[4])}else de(n,"blaze",-.64*i,0,i*1.14,0,e[2],e[0],.18),de(n,"blaze",-.47*i,0,i*.8,.1,e[4])}function yh(n,e,t,i,r){let s=Ke(16*r)*i*.35,o=new Path2D;o.moveTo(-t,0),o.bezierCurveTo(-.75*t,-i*.87+s,-.8*t,i*.48,-.56*t,-i*.26+s),o.quadraticCurveTo(-.5*t,-1.22*i+s,-.39*t,-i*.84),o.bezierCurveTo(-.32*t,-1.48*i,-.25*t,-1.45*i,-1.55*i,-1.16*i),o.bezierCurveTo(-i*.32,-1.38*i,i*.2,-.68*i,0,0),o.bezierCurveTo(-.32*i,1.25*i,-.23*t,1.21*i,-.28*t,i*.71),o.bezierCurveTo(-.4*t,i*.93,-.37*t,i*.04-s,-.51*t,i*.4-s),o.bezierCurveTo(-.72*t,i*1.23-s,-.76*t,-i*.23,-t,0);let a=n.createLinearGradient(-i,-1.28*i,-i,i);a.addColorStop(0,e[3]),a.addColorStop(.57,e[2]),a.addColorStop(1,e[1]),Ct(n,o,e[0]+"bc",1.8),n.fillStyle=a,n.fill(o);for(let c of[1,-1]){let l=c>0?-i*1.2:-t*.52,u=c>0?-.15*i:-.08*i+s,h=i*(c>0?1:.67);hn(n,l,u,h*1.24,e[3]);let f=new Path2D;f.moveTo(l-h,u-.63*h),f.bezierCurveTo(l-.37*h,u-.78*h,l+.75*h,u-h*.72,l+.59*h,u+.05*h),f.bezierCurveTo(l+.52*h,u+h*.59,l-.26*h,u+.7*h,l-.28*h,u+.15*h),Ct(n,f,e[4],Gr(.3,h*.134))}}function gv(n,e,t,i,r){for(let s of[-1,1,0]){n.save();let o=Ke(bt*tc(r)),a=i*(s?.49:.75),c=-a-Math.abs(s)*t*.21,l=s*i*1.64*o;n.translate(c,l);let u=Gr(0,t+c),h=l*1.25,f=new Path2D;f.moveTo(-u,-l),f.bezierCurveTo(-u*.63,h-l,-u*.22,a*1.15,0,a*.83),f.lineTo(0,-a*.77),f.bezierCurveTo(-u*.22,-a,-u*.63,h-l,-u,-l);let m=n.createLinearGradient(-u,0,0,0);m.addColorStop(0,e[0]+"00"),m.addColorStop(.52,e[1]+"b8"),m.addColorStop(.89,e[2]),m.addColorStop(1,e[4]),n.fillStyle=m,n.fill(f),n.rotate(r*7+s*.8),hn(n,0,0,a*1.82,e[3]),Et(n,0,0,a*.73,e[0]),Et(n,0,0,a*.69,e[2]),de(n,"shard",0,0,a*.94,0,e[0],e[3],.18),de(n,"shard",0,0,a*.8,.82,e[0],e[2],.19),de(n,"star",-.28*a,.24*a,a*.59,.22,e[4]),n.restore()}}function vh(n,e,t,i,r,s,o){if(r<.5)return;n.save(),n.translate(t,i),hn(n,0,0,r*2.23,e[2]);let a=n.createRadialGradient(-r*.21,-r*.18,0,0,0,r);a.addColorStop(0,"#0f0928"),a.addColorStop(.71,e[0]),a.addColorStop(.92,e[1]),a.addColorStop(1,e[2]),Et(n,0,0,r,a),Et(n,0,0,r,e[0],r*.22),Et(n,0,0,r,e[3],r*.11),Et(n,0,0,.98*r,e[4],.066*r,-1.83,-.43);let c=s*5;for(let l of[1,-1]){let u=c+(l<0?bt:0);Et(n,0,0,r*1.24,e[1],.13*r,u,u+2.1),Et(n,0,0,r*1.24,e[3],.07*r,u,u+1.82),de(n,"star",1.24*r*Dt(u),1.24*r*Ke(u),r*.41,.19,e[4])}o&&(de(n,"crown",0,0,r,0,e[3],e[0],.12),de(n,"shard",0,-1.21*r,.21*r,1.57,e[2])),n.restore()}function bh(n){let e=tc(n);return e*(.64+.36*e)}function xv(n,e,t,i,r){let{id:s,p:o,move:a}=e,c=tc(o),l=i*bh(o),u=Xi(l,11*r)*(1-xt((o-Kt)/.088));if(u<.5)return;r=Xi(r,u*.28);let h=a==="attack"||a==="mark";if(n.save(),n.globalAlpha*=1-xt((o-Kt)/.095),n.translate(l,0),hn(n,-r,0,r*2.16,t[2]),h){let f=new Path2D;f.moveTo(-u,0),f.quadraticCurveTo(-u*.4,-r*1.22,0,0),f.quadraticCurveTo(-u*.36,r*1.22,-u,0);let m=n.createLinearGradient(-u,0,0,0);m.addColorStop(0,t[2]+"00"),m.addColorStop(.55,t[1]),m.addColorStop(1,t[3]),n.fillStyle=m,n.fill(f),de(n,a==="mark"?"star":"shard",-.72*r,0,.94*r,a==="mark"?o*5:0,t[4],t[0],.13)}else s==="ember"||s==="duskfire"?xm(n,t,u,r,o,s==="duskfire"):s==="brook"?dv(n,t,u,r,o):s==="fern"?pv(n,t,u,r,o):s==="voltclaw"||s==="nightbolt"?Bo(n,t,u,r,o,s==="nightbolt"):s==="ashdrift"?yh(n,t,u,r,o):s==="cinderwing"?gv(n,t,u,r,o):(mv(n,t,u,r,o,s==="wraith"),s==="umbra"&&(n.save(),n.translate(-r,0),n.rotate(-Kl(e.target.y-e.source.y,e.target.x-e.source.x)),vh(n,t,0,0,r,o,a==="ultimate"),n.restore()));if(!h)for(let f=0;f<12;f++){let m=(xn(f)-c*1.23+2)%1,g=Ke(m*bt),x=-u*m,p=(f%2?-1:1)*r*(.97+xn(f+3)*1.18)*g;s==="brook"?Wi(n,t,x,p,g*r*.21):s==="fern"?wi(n,t,x,p,g*r*.33,f+c*5):f%3?Et(n,x,p,g*r*.11,t[f%2+3]):de(n,"star",x,p,g*r*.33,f+c,t[4],t[1],.1)}n.restore()}function _h(n,e,t,i,r,s){Et(n,t,i,r,e[0],2.9),Et(n,t,i,r,e[3],1.55);for(let o=0;o<4;o++){let a=s+o*bt*.5;Et(n,t,i,r*.78,e[4],1.6,a+.16,a+1.41),de(n,"shard",t+Dt(a)*r,i+Ke(a)*r,r*.39,a,e[3],e[0],.19)}}function _v(n,e,t,i,r){let s=xt((e.p-.37)/.2);if(!s)return;let o=1-bh(e.p),a=e.target.x+(e.source.x-e.target.x)*o,c=e.target.y+(e.source.y-e.target.y)*o,l=i.x-a,u=i.y-c,h=Jl(l,u)*s;if(n.save(),n.translate(a+l*s,c+u*s),n.rotate(Kl(u,l)),n.globalAlpha*=1-xt((e.p-Kt)/.12),e.id==="voltclaw"||e.id==="nightbolt")Bo(n,t,h,r*.87*s,e.p,e.id==="nightbolt");else{let f=new Path2D;f.moveTo(-h,0),f.quadraticCurveTo(-h*.38,-r*1.42*s,0,0),Ct(n,f,t[2]+"55",r*.87*s),Ct(n,f,t[0],r*.37*s),Ct(n,f,t[2],r*.22*s),e.id==="umbra"?vh(n,t,0,0,r*.93*s,e.p,!1):e.id==="ashdrift"?yh(n,t,Xi(h,r*5),Xi(r*s,h*.22),e.p):de(n,"star",0,0,r*.81*s,.2,t[3],t[1],.21)}n.restore()}function dm(n,e,t,i,r){let s=r*1.22;if(e==="umbra")vh(n,t,0,0,i*.88*(1-xt((r-.35)/.55)),.57+r*.43,!0);else if(e==="ember"){for(let o of[-1,1]){n.save(),n.scale(o,1);for(let a=0;a<3;a++){let c=.23+r*.86-a*.29;de(n,"feather",0,0,i*(1.24-a*.19),c,t[a+1],t[0],.044)}n.restore()}de(n,"blaze",0,0,i*.76,-1.38,t[3])}else if(e==="brook"||e==="ashdrift")for(let o=0;o<4;o++){let a=o*bt*.5+s;de(n,"crescent",i*.63*Dt(a),i*.63*Ke(a),i*.83,a+.62,t[2],t[0],.075),de(n,"crescent",i*.68*Dt(a),i*.68*Ke(a),i*.57,a+.62,t[3])}else if(e==="wraith"||e==="nightveil")for(let o of[1,-1]){let a=(o===1?0:bt)+s;de(n,"crescent",Dt(a)*i*.51,Ke(a)*i*.51,i,a,t[2],t[0],.08),e==="nightveil"?de(n,"blaze",o*.75*i,-.6*i,i*.76,-1.6,t[3],t[1],.11):de(n,"star",-.76*i*Ke(a),.76*i*Dt(a),i*.32,0,t[3],t[1],.16)}else for(let o=0;o<6;o++){let a=o*bt/3+s;e==="fern"?de(n,"thorn",i*.3*Dt(a),i*.3*Ke(a),i*.83,a,t[2],t[0],.071):e==="duskfire"||e==="cinderwing"?de(n,"blaze",i*.54*Dt(a),i*.54*Ke(a),i*.73,a,t[1],t[2],.19):(n.save(),n.rotate(a),n.translate(1.17*i,0),Bo(n,t,i*.7,i*.14,r*.55,e==="nightbolt"),n.restore())}}function vv(n,e,t,i,r){if(!(i<1)){n.save(),n.translate(t.x,t.y),n.scale(1,.59),hn(n,0,0,i*1.65,e[2]),Et(n,0,0,i,e[0]+"da"),Et(n,0,0,i,e[3],2);for(let s=0;s<3;s++){let o=s*jl/3+r*8;de(n,"crescent",Dt(o)*i*.76,Ke(o)*i*.76,i*.91,o,e[2],e[0],.064),de(n,"star",Dt(o)*i,Ke(o)*i,i*.26,o,e[4])}n.restore()}}function _m(n,e,t,i){de(n,"shield",0,0,t,0,e[0]+"dc",e[0],.2),de(n,"shield",0,0,t,0,e[1]+"ac",e[3],.11),de(n,"shield",0,0,t*.78,0,e[0],e[2],.06);for(let r of[-1,1]){n.save(),n.scale(r,1);for(let s=0;s<3;s++)de(n,"thorn",t*(.92-s*.11),t*(s*.47-.43),t*i*(.66-s*.08),-.15+s*.24,e[2],e[0],.13);n.restore()}wi(n,e,0,-t*.03,.66*t,-1.19)}function ym(n,e,t,i){de(n,"crystal",0,0,t,i,e[2],e[0],.15),de(n,"crystal",0,0,t*.92,i,e[1],e[3],.065),de(n,"facet",0,0,t,i,e[4]),de(n,"shard",-t*.13,0,t*.7,i+1.61,e[3])}function Ql(n,e,t,i){de(n,"slash",0,0,t,i,e[2],e[0],.15),de(n,"slash",0,0,t,i,e[3],e[2],.09),de(n,"slash",0,0,t*.9,i,e[4])}function bv(n,e,t,i){let r=e.source,s=e.target,o=tc(e.p),a=r.x<s.x?-1:1;n.save(),n.globalAlpha*=1-xt((e.p-Kt)/.065);for(let c=6;c>=0;c--){let l=o-c*.055;if(l<0)continue;let u=1-l,h=u*u*r.x+2*l*u*(r.x+a*e.size*.25)+l*l*s.x,f=u*u*r.y+2*l*u*(s.y-e.size*.97)+l*l*s.y,m=i*(c===0?.92:.56-.079*c)*xt(o*5);m<.25||(c===0&&hn(n,h,f,i*2,t[2]),e.id==="brook"?Wi(n,t,h,f,m*.79):wi(n,t,h,f,m,a*bt*(l-.42)))}n.restore()}function pm(n,e,t,i,r){n.save(),n.globalAlpha*=xt((r-.16)/.22)*(1-xt((r-.55)/.29));for(let s=0;s<9;s++){let o=(xn(s)+r*2.6)%1,a=t.x+((s-4)*.74+.4-o)*i,c=t.y+(o-.88)*i*5.3,l=i*(.29+.15*xn(s+4))*Ke(o*bt);de(n,"drop",a,c,l,1.78,e[2],e[0],.16),de(n,"drop",a,c,l*.53,1.78,e[4])}n.restore()}function Mv(n,e,t,i,r){let{id:s,p:o}=e;if(s==="nightveil"&&o<.42)return;let a=s==="nightveil"?xt((o-.42)/.15):bh(o),c=i*a,l=Xi(c,r*10)*(1-xt((o-Kt)/.08));if(!(l<.5)){if(r=Xi(l*.31,r),n.save(),n.translate(c,0),n.globalAlpha*=1-xt((o-Kt)/.08),hn(n,-r,0,2*r,t[3]),s==="voltclaw"||s==="nightbolt"){for(let u of[-1,1])n.save(),n.translate(0,u*r*.69*Ke(a*bt)),Bo(n,t,l,r*.74,o+.73*u,s==="nightbolt"),n.restore();s==="nightbolt"?Ql(n,t,1.38*r,.52):de(n,"spark",0,0,r*1.1,.68,t[3],t[0],.24)}else if(s==="cinderwing"||s==="nightveil"){let u=Ke(bt*a);for(let h of[-1,1]){let f=h*r*(1.65*u+.34),m=new Path2D;m.moveTo(-l,0),m.quadraticCurveTo(-l*.52,-f,f*.38,f),Ct(n,m,t[0],r*.43),Ct(n,m,t[2],r*.29),Ct(n,m,t[3],r*.09),de(n,"crescent",0,f,1.23*r,-h*.29,t[2],t[0],.12),de(n,"crescent",0,f,r,-h*.29,t[4])}}else if(s==="ashdrift"){yh(n,t,l,r,o);for(let u=0;u<5;u++)Wi(n,t,-l*xn(u),r*(u%2?-1:1)*Ke(u+o*6),r*.21)}else if(s==="ember"||s==="duskfire"){xm(n,t,l,r*.85,o,s==="duskfire");for(let u=0;u<7;u++){let h=xn(u),f=h*o*6+u*2.4,m=r*Ke(h*bt)*1.43;de(n,"blaze",-h*l,m*Dt(f),r*(.24+.22*h),.1*Ke(f),t[s==="ember"?3:1],t[s==="ember"?1:0],.26)}s==="duskfire"&&Et(n,-.79*r,0,r*.53,t[0])}else{for(let u of[-1,1]){let h=u*r*(1.36+.82*Ke(13*o)),f=new Path2D;f.moveTo(-l,0),f.bezierCurveTo(-l*.73,h*2,-l*.27,-h*2,0,0),Ct(n,f,t[0]+"b0",.52*r),Ct(n,f,t[2],.36*r),Ct(n,f,t[3],.13*r),de(n,"star",-l*.72,u*r*1.22,r*.32,o,t[4])}if(s==="brook"){for(let u=0;u<8;u++)Wi(n,t,-xn(u)*l,r*(u%2?-1:1)*(.62+.82*Ke(o*13+u)),r*(.15+.16*xn(u+3)));Wi(n,t,-r*.52,0,r*.79)}else s==="fern"?(wi(n,t,-l*.39,r*.63,r*.92,-.87),wi(n,t,-l*.67,-r*.63,r*.92,.78),_m(n,t,r*.73,1)):s==="wraith"?ym(n,t,r,1.57):(de(n,"shard",0,0,r*1.28,0,t[2],t[0],.28),de(n,"shard",0,0,r*.84,0,t[4]))}n.restore()}}function mm(n,e,t,i,r,s,o){if(s<=0||s>=1)return;n.save(),n.translate(e.x,e.y);let a=t.x-e.x,c=t.y-e.y,l=xt(s);n.rotate(Kl(c,a));let u=Jl(a,c),h=u*l,f=(o?-1:1)*Ke(l*bt)*Xi(u*.21,r*5);n.globalAlpha*=1-xt((s-.78)/.22);let m=new Path2D;m.moveTo(0,0),m.quadraticCurveTo(h*.57,f*1.6,h,f),Ct(n,m,i[0]+"bf",.54*r),Ct(n,m,i[2],.39*r),Ct(n,m,i[3],.12*r),hn(n,h,f,r*1.78,i[2]),o?(de(n,"thorn",h,f,1.48*r,.58,i[3],i[0],.16),wi(n,i,h-r*.77,f,r*.73,-.4)):(de(n,"shard",h,f,r*1.46,0,i[3],i[0],.22),de(n,"shard",h,f,r*.79,0,i[4])),n.restore()}function Sv(n,e,t,i,r){let{id:s,reduced:o}=e,a=o?.25:r,c=xt(a*3.6);if(i*=o?.72:.88+c*.45,hn(n,0,0,i*1.7,t[2]),s==="brook"){for(let l=0;l<9;l++){let u=(xn(l)+a*1.4)%1,h=(l-4)*i*.37,f=i*(u*2.17-1.26);de(n,"drop",h,f,i*.28*Ke(u*bt),1.67,t[3],t[0])}de(n,"cross",0,-i*a*.36,i*.85,.04,t[2],t[0],.18),de(n,"cross",0,-i*a*.36,i*.63,.04,t[4])}else if(s==="fern")_m(n,t,i,c);else if(s==="ember"||s==="duskfire"){let l=s==="duskfire",u=e.kindled?1.24:1,h=e.kindled?7:5;for(let f=0;f<h;f++){let m=f/(h-1)-.5,g=(.8+Dt(m*bt)*.55)*u,x=m*i*(l?3-2*c:1.74+c),p=i*(.82-c*g*.61+Ke(f+a*6)*.14),d=-bt*.5+m*.41*(l?-1:1);de(n,"blaze",x,p,g*i*.75,d,t[l?0:2],t[l?2:0],.11),de(n,"blaze",x,p+.1*i,g*i*.51,d,t[l?2:3]),de(n,"blaze",x,p+.18*i,g*i*.27,d,t[l?3:4])}l&&$l(n,t,i*(.47+.4*c),a*3)}else if(s==="voltclaw"){for(let l=0;l<4;l++)n.save(),n.rotate(l*bt*.5+.43*a),n.translate(i*.96,i*.96),Bo(n,t,i*1.92,i*.26,a*.48+l,!1),n.restore();de(n,"spark",0,0,i*.83,0,t[2],t[0],.22),de(n,"spark",0,0,i*.65,0,t[4])}else if(s==="ashdrift"){for(let l=0;l<6;l++){let u=l*2.4+a*.66,h=i*(.44+.16*xn(l)),f=Dt(u)*i*.9,m=Ke(u)*i*.53-a*i*.55;Wi(n,t,f,m,h),de(n,"star",f+h*.46,m-h*.66,h*.45,u,t[3])}de(n,"drop",0,-i*.12,i*.74,bt*.5,t[3],t[0],.14),de(n,"drop",0,-i*.1,i*.41,bt*.5,t[4])}else if(s==="wraith")for(let l of[-1,1,0])n.save(),n.translate(i*l*.58,i*.12*l*l),n.rotate(l*.57),ym(n,t,i*(l?.81:1.08),0),n.restore();else if(s==="umbra"){for(let l=0;l<3;l++){let u=l*jl/3+a*3;de(n,"crescent",i*.45*Dt(u),i*.45*Ke(u),i*.95,u+.61,t[2],t[0],.17),de(n,"crescent",i*.46*Dt(u),i*.46*Ke(u),i*.79,u+.61,t[3])}de(n,"shard",0,0,i*.82,bt*.5,t[3],t[0],.11)}else if(s==="nightveil")for(let l=0;l<3;l++)Ql(n,t,i*1.05,l*bt*.33+a);else Ql(n,t,i*1.42,-.11),Ql(n,t,i*1.42,1.46),s==="nightbolt"?de(n,"spark",0,0,i*.94,0,t[3],t[0],.15):de(n,"blaze",0,0,i*.63,-1.51,t[3],t[1],.13)}function gm(n,e,t,i,r,s=!1){let{move:o,id:a,p:c,reduced:l}=e,u=o==="ultimate"&&!s,h=ec((c-Kt)/(1-Kt)),f=1-(1-h)**3;if(n.save(),n.translate(i.x,i.y),n.globalAlpha*=1-xt((h-.31)/.69),e.dodged&&!s){if(!l)for(let p of[-1,1])de(n,"crescent",p*r*(.64+f),0,r*.9,p<0?bt:0,t[3],t[1]);n.restore();return}if(o==="signature"){if(Sv(n,e,t,r,h),!l){let p=r*(1-xt(h*4.3));p>.5&&$l(n,t,p*.83,.34);for(let d=0;d<(s?4:8);d++){let y=d*2.4,v=r*(1-.83*h)*(.13+.13*xn(d+4)),_=r*(.37+f*(1.47+xn(d)*.74));de(n,d%2?"shard":"star",Dt(y)*_,Ke(y)*_,v,y,t[3],t[1],.18)}}n.restore();return}if(l){o==="mark"?_h(n,t,0,0,r*.65,0):u?(dm(n,a,t,r*.48,.14),de(n,"star",0,0,r*.18,0,t[4])):o==="attack"?de(n,"slash",0,0,r*.81,-.21,t[3],t[0],.18):de(n,"star",0,0,r*.37,.24,t[3],t[0],.14),n.restore();return}let m=r*(.47+.7*f);if(u&&dm(n,a,t,m,h),o==="mark")_h(n,t,0,0,r*(.69+f*.42),h*.78);else if(o==="attack")for(let p=-1;p<=1;p++){let d=(h-.3)*r*.45+p*r*.45;de(n,"slash",d,-p*r*.27,r*1.06,-.07,t[4],t[0],.15)}else if(u&&a==="umbra")Et(n,0,0,m*1.48,t[3],1.7*(1-h));else for(let p of[.05,bt+.05])Et(n,0,0,m*1.31,t[0]+"88",2.45*(1-h),p+h,p+h+1.93),Et(n,0,0,m*1.31,t[3],1.65*(1-h),p+h,p+h+1.93);for(let p=0;p<(s?4:u?14:8);p++){let d=p*2.39996,y=r*(.38+f*(1.27+xn(p*4)*.91)),v=r*(1-.87*h)*(.09+.089*xn(p)),_=Dt(d)*y,w=Ke(d)*y+h*h*r*.61;p%3===1?de(n,"star",_,w,v,d+h,t[4],t[1],.15):a==="fern"?wi(n,t,_,w,v*1.12,d+h*3):a==="brook"?Wi(n,t,_,w,v*.66):a==="ashdrift"?Et(n,_,w,v*.81,t[2],v*.32):de(n,"shard",_,w,v*1.46,d,t[3],t[1],.17)}let g=r*(1-xt(h*2.41)),x=u&&a==="umbra"?.36:o==="mark"||o==="attack"?.46:.77;g>.5&&$l(n,t,g*x,-.31),n.restore()}function vm(n,e){let{id:t,p:i,source:r,target:s,size:o,move:a,reduced:c,others:l}=e;if(!(i>0&&i<1&&o>0))return;let u=s.x-r.x,h=s.y-r.y,f=a==="signature",m=a==="ultimate",g=f&&yv[t]||Fo[t]||Fo.ember,x=Gr(11,Xi(o*.104,21))*(m?1.32:a==="skill"||f?1:a==="mark"?.8:.67);if(n.save(),n.lineJoin=n.lineCap="round",!c){if(f&&t==="nightveil"&&e.home){let p=xt((i-.12)/.14)*(1-xt((i-.33)/.17))+xt((i-.67)/.12)*(1-xt((i-.81)/.19));vv(n,g,e.home,x*2.55*p,i)}if(i<.31){let p=xt(i/.13)*(1-xt((i-.14)/.17));n.save(),n.translate(r.x,r.y),n.globalAlpha*=p,m&&_h(n,g,0,0,x*1.02,i*4),$l(n,g,x*.68*p,.25),n.restore()}if(f&&t==="brook"){pm(n,g,s,x,i);for(let p of l)pm(n,g,p,x*.85,i)}else if(i>.37&&i<Kt+.12)for(let p of l)_v(n,e,g,p,x*.68);if(i>.12&&i<Kt+.095&&(f&&e.self?bv(n,e,g,x):(n.save(),n.translate(r.x,r.y),n.rotate(Kl(h,u)),e.dodged&&(n.globalAlpha*=1-xt((i-.34)/.23)),f?Mv(n,e,g,Jl(u,h),x):xv(n,e,g,Jl(u,h),x),n.restore())),e.caster&&f&&t==="umbra"&&i>=Kt)for(let p of e.dodged?l:[s,...l])mm(n,p,e.caster,g,x*.83,(i-Kt)/.4,!1);if(e.caster&&e.reflections?.length)for(let p of e.reflections)mm(n,p,e.caster,Fo.fern,x*.98,(i-Kt)/.19,!0)}if(i>=Kt){gm(n,e,g,s,x*1.47);for(let p of l)gm(n,e,g,p,x*.94,!0);if(e.shattered?.length&&!c){let p=ec((i-Kt)/.32);for(let d of e.shattered)for(let y=0;y<6;y++){let v=y*jl/6+.38,_=x*(.6+(1-(1-p)**3)*2);de(n,"shard",d.x+_*Dt(v),d.y+_*Ke(v)+p*p*x,x*.81*(1-p),v+p*2,"#adffff","#3255b2",.16)}}if(e.caster&&e.reflections?.length){n.save(),n.translate(e.caster.x,e.caster.y),n.globalAlpha*=1-xt((i-.76)/.19);for(let p of[-1,1])de(n,"thorn",-p*x*.35,x*.62,x*1.44,p<0?-1.58:0,Fo.fern[3],Fo.fern[0],.16);n.restore()}}n.restore()}var bt,Ke,Dt,Xi,Gr,Jl,Kl,jl,Kt,ec,xt,xn,Fo,fv,xh,tc,yv,bm=nt(()=>{({PI:bt,sin:Ke,cos:Dt,min:Xi,max:Gr,hypot:Jl,atan2:Kl}=Math),jl=bt*2,Kt=.57,ec=n=>Xi(1,Gr(0,n)),xt=n=>(n=ec(n),n*n*(3-2*n)),xn=n=>(n+1)*.61803399%1,Fo={ember:["#922340","#eb3419","#ff8c11","#ffe052","#fffbe1"],brook:["#153d9b","#067be3","#06d2f5","#83fff5","#f5fffe"],fern:["#114b45","#008143","#6dcd18","#cfff52","#ffffc8"],voltclaw:["#4c2868","#ce640f","#ffbc08","#ffef51","#fffdea"],ashdrift:["#463a60","#7a7092","#bbb0ce","#ffdac3","#fff4e7"],cinderwing:["#432546","#9b2536","#ff551f","#ffac3f","#ffefab"],duskfire:["#391433","#670849","#f42341","#ff773a","#ffdb89"],nightveil:["#162450","#2858aa","#2dcafa","#8fffff","#efffff"],wraith:["#221746","#6535b6","#bb92fa","#71fff0","#ebffff"],nightbolt:["#1e163e","#5330b1","#b559fc","#ffe353","#ffffca"],umbra:["#170b37","#571370","#c933a9","#ffd366","#fff7bf"]};fv={star:"M-1 0Q-.12 -.07 0 -1.45Q.11 -.12 1 0Q.12 .07 0 1.45Q-.11 .12 -1 0",drop:"M-1 0Q.7 -1.05 .95 0Q.69 1.05 -1 0",leaf:"M-1 0Q-.38 -1.1 1 0Q-.35 1.1 -1 0",vein:"M-1 0Q-.39 -.92 1 0Q.03 -.18 -1 0",slash:"M-1 -.85Q.32 -.15 .83 1Q.16 .21 -1 -.85",shield:"M0 -1.1 Q.45 -.75 .91 -.78 Q.98 .51 0 1.12 Q-.98 .51 -.91 -.78 Q-.45 -.75 0 -1.1",cross:"M-.32 -.89H.32V-.32H.89V.32H.32V.89H-.32V.32H-.89V-.32H-.32Z",spark:"M.46 -1.19L-.88 .24H-.21L-.48 1.14L.83 -.32H.17Z",crystal:"M0 -1.27L.51 -.39L.36 .54L0 .92L-.36 .54L-.51 -.39Z",facet:"M0 -1.27L.51 -.39L0 -.18L-.51 -.39Z",shard:"M-1 0L.28 -.34 1 0 .25 .32Z",blaze:"M.5 -.7Q-.32 -.94 -1 -.12Q-.75 -.22 -.52 -.14Q-.85 0 -.93 .36Q-.38 .12 0 .37Q.4 .62 1 .25Q.54 .35 .39 -.01Q.62 -.03 .82 -.32Q.56 -.18 .22 -.38Q.16 -.51 .5 -.7",crescent:"M-.18 -1C.92 -.72 .92 .72 -.18 1C.23 .68 .23 -.68 -.18 -1",crown:"M-.55 -.76L-.75 -1.38L-.27 -1.1L0 -1.73L.27 -1.1L.75 -1.38L.55 -.76Q0 -.97 -.55 -.76Z",feather:"M0 0C.44 -.22 .80 -.8 1 -.99Q.95 -.41 .60 -.19Q.75 -.24 .82 -.24Q.54 .18 0 0Z",thorn:"M0 0Q.8 -.26 .98 -.84Q.91 .28 0 0"},xh={};tc=n=>ec((n-.12)/(Kt-.12));yv={brook:["#064e69","#048482","#1de8ba","#9affee","#f9ffff"],ashdrift:["#302352","#66428b","#9b5dc4","#c1fa83","#f5ffbf"],wraith:["#292664","#3255b2","#58cdff","#adffff","#ffffff"]}});function Mh(n){return document.getElementById(n)}async function Mm(n,e){let t=Mh("floor"),i=Mh("magic"),r=document.getElementById("scene"),s=t.getContext("2d"),o=i.getContext("2d"),a=new Image;a.src="../combat/ring.webp",await a.decode();let c=document.createElement("canvas");c.width=a.naturalWidth,c.height=a.naturalHeight;let l=c.getContext("2d");"filter"in l&&(l.filter="saturate(72%) brightness(.94)"),l.drawImage(a,0,0),l.globalCompositeOperation="source-atop",l.fillStyle="#223a721a",l.fillRect(0,0,c.width,c.height);let u,h=0,f=0,m=1,g="",x=0;function p(){h=r.clientWidth,f=r.clientHeight,m=Sh(devicePixelRatio||1,2,Math.sqrt(15e5/(h*f)));for(let v of[t,i])v.width=Math.round(h*m),v.height=Math.round(f*m),v.getContext("2d").setTransform(m,0,0,m,0,0);g=""}async function d(v){let _=++x,w=document.createElement("canvas");w.id="actors",w.setAttribute("aria-hidden","true");let A;if(v)A=await hm(w);else{try{A=um(w)}catch{return d(!0)}w.addEventListener("webglcontextlost",L=>{L.preventDefault(),_===x&&d(!0)})}if(_!==x){A.dispose();return}u?.dispose(),u=A,Mh("actors").replaceWith(w),document.body.dataset.mode=v?"sprites":"live",g="",e()}p(),await d(n);function y({slots:v,state:_,active:w,target:A,clock:L,low:R,cast:b,highlights:M}){let E=R?0:L,C=b?.beat,k=b?.p??0,F=C?.actor,B=C?.side,I=C?.move==="ultimate",z=C?.targetSide??1-B,D=!!C&&z===B,H=R||D?0:Os(k,.56,.625,.88),Y=1+(R?0:Os(k,.03,.42,.87))*(I?.093:.023)+H*(I?.065:.019);if(C&&!R){let ue=v[B][F],ge=v[z][C.target],pe=Wr((k-.23)/.36),he=(I?4.5:1.6)*H,We=(h/2-ue.x-(ge.x-ue.x)*pe)*(Y-1)+wv(81*k)*he,Se=(f/2-ue.y-(ge.y-ue.y)*pe+ge.w*.37)*(Y-1)+Tv(90*k)*he;r.style.transform="translate("+We+"px,"+Se+"px) scale("+Y+")"}else r.style.transform="";let re=[w,A,M?.flat().join(","),...v.flat().map(ue=>ue.x+","+ue.y+","+ue.w),..._.teams.flat().map(ue=>ue.hp)].join("/"),ve=!!C||re!==g;g=C?"":re,ve&&s.clearRect(0,0,h,f);let ne=[];for(let ue=0;ue<2;ue++)for(let ge=0;ge<3;ge++){let pe=_.teams[ue][ge];if(!pe.hp)continue;let he=v[ue][ge],We=!!C&&ue===B&&ge===F,Se=C&&ue===z&&ge===C.target,Ne=C?.events.some(ie=>ie.side===ue&&ie.index===ge&&ie.delta<0&&!ie.upkeep),qe=C&&!C.after.teams[ue][ge].hp?Wr((k-.7)/.29):0,P=We?v[z][C.target]:v[1-ue][ue===0?A:w],S=P.x>he.x+10?1:P.x<he.x-10||ue?-1:1,X=We&&!R?Os(k,.12,.42,.91):0,j=We?Math.atan2(P.y-he.y,Math.abs(P.x-he.x)+1)*X:0,te=We&&pe.id==="nightveil"&&C.move==="signature"&&!R,Z=te?Os(k,.15,.32,.48)+Os(k,.65,.8,.98):0,fe=(te?Wr((k-.3)/.05)*(1-Wr((k-.78)/.05)):0)*.24+(We?X*(I?.091:D?.057:.128):0),Re=Ne?H*(Se?.065:.034):0,Le=!R&&Se&&C.events.some(ie=>ie.side===ue&&ie.index===ge&&ie.label==="Dodge")?Os(k,.37,.57,.94):0,ae=(P.x-he.x)*fe-(Re+Le*.1)*S*he.w,Me=(P.y-he.y)*fe-Re*he.w*.55,Oe=(X*(I?.17:.045)+qe*.17+Le*.12)*he.w,De=he.x+ae,_e=he.y+Me-Oe-Z*.4*he.w,Ze=We&&!R?k:(E/3+.17*ge+.32*ue)%1,V=We?-10*X:22*Le,le=S*(Re*-.92+j*.17+(R?0:qe*.66)),me=qe>.38||Z>.62?null:M?.[ue]?.[ge]??null,Ae={id:pe.id,x:De,y:_e,w:he.w*(1-qe*.99)*(1-Z*.999),dir:S,pose:We&&!R?"strike":"idle",p:Ze,tilt:le,yaw:V,highlight:me};ne.push({s:ue,i:ge,move:Ae,a:he,acting:We,dir:S,gone:qe,lift:Oe})}if(ne.sort((ue,ge)=>Number(ue.acting)-Number(ge.acting)||ue.a.y-ge.a.y),ve)for(let{a:ue,s:ge,i:pe,gone:he,dir:We,lift:Se,move:Ne}of ne){let lt=!C&&pe===(ge?A:w)&&Ne.highlight,qe=ue.w*.973;s.save(),s.translate(ue.x,ue.y),s.scale(We,1),s.globalAlpha=1-he,s.drawImage(c,-qe*.5,-qe*.268,qe,qe*.75),lt&&(s.strokeStyle=lt,s.lineWidth=zs(1.4,qe*.013),s.globalAlpha*=.82,s.beginPath(),s.ellipse(0,0,qe*.446,qe*.215,0,0,Av*2),s.stroke()),s.translate(.012*qe,0),s.scale(qe*.39,qe*.091);let P=s.createRadialGradient(0,0,0,0,0,1);P.addColorStop(0,"#0c1945bf"),P.addColorStop(.55,"#122c606e"),P.addColorStop(1,"#09143200"),s.globalAlpha*=zs(.24,1-4*Se/qe),s.fillStyle=P,s.fillRect(-1,-1,2,2),s.restore()}let xe;try{xe=u.render(h,f,m,ne.map(ue=>ue.move))}catch(ue){if(document.body.dataset.mode!=="live")throw ue;r.dataset.recovering||(r.dataset.recovering="yes",d(!0).finally(()=>delete r.dataset.recovering));return}if(o.clearRect(0,0,h,f),!C)return;let Q=ne.map(({move:ue})=>({x:ue.x,y:ue.y-ue.w*.4})),K=ne.findIndex(ue=>ue.acting),oe=ne.findIndex(ue=>ue.s===z&&ue.i===C.target),ke=Q.filter((ue,ge)=>ne[ge].s===z&&ge!==oe&&C.events.some(pe=>pe.side===z&&pe.index===ne[ge].i&&!pe.upkeep&&(D?pe.delta>0||pe.label==="Cleanse":pe.delta<0||pe.label==="Haze"||pe.label==="Poison"))),be=!D&&C.events.some(ue=>ue.side===z&&ue.index===C.target&&ue.label==="Dodge"),Xe=C.events.some(ue=>ue.label==="Reflect"&&ue.delta<0)?Q.filter((ue,ge)=>ne[ge].s!==B&&_.teams[1-B][ne[ge].i].thorns&&C.events.some(pe=>pe.side!==B&&pe.index===ne[ge].i&&pe.delta<0&&!pe.upkeep)):[],Ft=Q.filter((ue,ge)=>C.events.some(pe=>pe.label==="Shatter"&&pe.side===ne[ge].s&&pe.index===ne[ge].i));if(K>=0&&oe>=0&&vm(o,{id:ne[K].move.id,move:C.move,p:k,source:xe[K],target:be?{x:ne[oe].a.x,y:ne[oe].a.y-ne[oe].a.w*.4}:Q[oe],caster:Q[K],self:K===oe,home:{x:ne[K].a.x,y:ne[K].a.y-ne[K].a.w*.4},reflections:Xe,shattered:Ft,kindled:C.events.some(ue=>ue.label==="Kindle"||ue.label==="Detonate"),dodged:be,others:ke,size:ne[oe].a.w,reduced:R}),k<.57)return;let N=wh((k-.57)/.43);for(let{s:ue,i:ge,a:pe}of ne){let he=C.events.filter(Z=>Z.side===ue&&Z.index===ge);if(!he.length)continue;let We=he.reduce((Z,Ce)=>Z+(Ce.upkeep?Ce.delta:0),0),Se=he.reduce((Z,Ce)=>Z+Ce.delta,0)-We,Ne=Se||We,lt=he.find(Z=>Z.label==="Reflect"&&Z.delta<0),qe=lt?"Reflect":he.some(Z=>Z.label==="Stun")?"Stun":he.find(Z=>!Z.upkeep&&["Thorns","Freeze","Poison","Cleanse","Shatter","Kindle","Detonate","Pierce","+1 focus","\u22121 focus"].includes(Z.label))?.label,P=qe||he.find(Z=>["Dodge","Ward","Haze","Veil","Burn"].includes(Z.label))?.label;if(!Ne&&!P)continue;o.save();let S=zs(15,Sh(35,pe.w*.245)),X=pe.x,j=zs(S,pe.y-pe.w*(R?.72:.76+.19*N));o.globalAlpha=1-Wr((N-.77)/.23),o.textAlign="center",o.textBaseline="middle",o.lineJoin="round";let te=lt&&Se>lt.delta?"+"+(Se-lt.delta)+" / \u2212"+-lt.delta:Ne?(Ne>0?"+":"\u2212")+Math.abs(Ne):P;if(o.font="900 "+S*(Ne?1:.73)+"px system-ui,sans-serif",o.strokeStyle="#101938",o.lineWidth=4.5,o.strokeText(te,X,j,pe.w),o.fillStyle=Ne>0?"#98ffbe":ue===B&&Ne?"#ffcc9a":"#fff1a8",o.fillText(te,X,j,pe.w),Ne&&(qe||We)||lt){let Z=lt&&!We&&!C.after.teams[ue][ge].hp?"Reflect KO":[qe||(Se?"":he.find(Ce=>Ce.upkeep)?.label),Se&&We?"\u2212"+Math.abs(We):""].filter(Boolean).join(" \xB7 ");o.font="900 "+zs(11,S*.52)+"px system-ui,sans-serif",o.strokeText(Z,X,j+S*.76,pe.w*.94),o.fillStyle=lt?"#deff91":"#bff8ff",o.fillText(Z,X,j+S*.76,pe.w*.94)}o.restore()}}return{draw:y,resize:p,renderer:d}}var zs,Sh,wv,Tv,Av,wh,Wr,Os,Sm=nt(()=>{fm();bm();({max:zs,min:Sh,sin:wv,cos:Tv,PI:Av}=Math),wh=n=>Sh(1,zs(0,n)),Wr=n=>wh(n)**2*(3-2*wh(n)),Os=(n,e,t,i)=>Wr((n-e)/(t-e))*(1-Wr((n-t)/(i-t)))});function wm(){let n,e,t,i,r=-1;function s(a){try{if(!a){let l=e;if(e=void 0,l&&n){let u=n;l.gain.setTargetAtTime(0,u.currentTime,.003),setTimeout(()=>{l.disconnect(),!e&&u.state==="running"&&u.suspend&&u.suspend().catch(()=>{})},22)}return}let c=window.AudioContext||window.webkitAudioContext;if(!c)return;if(!n||n.state==="closed"){n=new c,e=void 0,i=void 0,r=-1,t=n.createBuffer(1,Math.ceil(.6*n.sampleRate),n.sampleRate);let l=t.getChannelData(0);for(let u=0;u<l.length;u++)l[u]=2*Math.random()-1}i||(i=n.createDynamicsCompressor(),i.threshold.value=-14,i.knee.value=9,i.ratio.value=7,i.attack.value=.002,i.release.value=.09,i.connect(n.destination)),e||(e=n.createGain(),e.gain.value=.66,e.connect(i)),n.state!=="running"&&n.resume().catch(()=>{})}catch{e=void 0}}function o(a,c="ember",l="attack"){if(!e||!n||n.state!=="running"||!t)return;let u=n,h=e,f=t,m=u.currentTime;function g(y,v,_,w,A,L=0,R=.006){let b=m+L,M=b+w,E=u.createGain();E.gain.setValueAtTime(0,b),E.gain.linearRampToValueAtTime(A,b+R),E.gain.exponentialRampToValueAtTime(A*.003,M),E.connect(h);let C=k=>{k.setValueAtTime(v,b),k.exponentialRampToValueAtTime(_,b+w*.7)};if(y==="air"){let k=u.createBufferSource(),F=u.createBiquadFilter();F.type="bandpass",F.Q.value=.76,C(F.frequency),k.buffer=f,k.connect(F).connect(E),k.start(b,Math.random()*.08),k.stop(M)}else{let k=u.createOscillator();k.type=y,C(k.frequency),k.connect(E),k.start(b),k.stop(M)}}function x(y,v=0,_=.105,w=.36){g("sine",y*1.008,y,w,_,v),g("sine",y*2.015,y*2,w*.49,_*.26,v)}let p=Ev[c]||294,d=l==="ultimate";try{switch(a){case"tap":if(m-r<.05)return;r=m,g("sine",590,860,.078,.115);return;case"combo":x(880,.038),x(1175,.116,.092,.41);return;case"ko":g("triangle",294,73,.31,.14,.035),g("air",820,170,.32,.39,.01);return;case"victory":[294,370,440,587,880].forEach((v,_)=>x(v,.101*_,.135,.54)),g("triangle",147,147,.63,.12,.3,.06);return;case"defeat":[330,294,220,147].forEach((v,_)=>g("triangle",v,v*.99,.48,.115,.135*_,.027));return}let y=a==="hit";if(l==="attack"){y?(g("triangle",340,77,.175,.24),g("air",2350,490,.145,.55),g("sine",p*1.5,p*.92,.13,.082,.02)):g("air",800,3150,.206,.47,.018,.045);return}if(l==="mark"){y?x(p*1.5,.025,.14):g("sine",p*.7,p*1.6,.23,.115,.02,.043),g("air",y?2100:450,y?620:1750,.21,.29);return}if(l==="signature"){if(c==="brook"){g("air",510,1480,.34,.26,.01,.09),(y?[1,1.25,1.5,2]:[.75,1,1.5]).forEach((_,w)=>x(p*_,w*.046,.1,.39));return}if(c==="fern"){for(let v=0;v<3;v++)g("air",y?1180:620,y?380:2e3,.115,.49,.064*v),g("triangle",p*(1.5+.25*v),p*(1+.5*v),.14,.156,.064*v);y&&x(p*2,.04,.13);return}if(c==="wraith"){g("air",y?3600:680,y?1140:2700,.36,.42,0,y?.009:.078),[1,1.5,2,3].forEach((v,_)=>x(p*v,y?_*.031:_*.071,.11,.29));return}if(c==="nightveil"){g("air",y?3400:1800,y?420:155,.29,.65,.01,y?.008:.048),g("sine",y?p*3:p,p*.45,.255,.2),y&&x(p*2,.071,.095,.29);return}if(c==="ashdrift"){g("air",y?1890:450,y?480:1610,.39,.6,0,.055);for(let v=0;v<4;v++)g("sine",p*(1+v*.13),p*(1.72+v*.26),.11,.12,v*.067);return}if(c==="umbra"){g("air",y?390:1240,y?2210:270,.39,.54,0,.062);for(let v of[1,1.5,2])g("triangle",p*v*(y?.67:2),p*v*(y?2:1),.371,.117,.021*v,.077);y&&x(p*4,.158,.13);return}c==="voltclaw"&&g("triangle",p*2,p*.67,.184,.115,.045),c==="nightbolt"&&g("air",480,3580,.14,.54,.059),c==="cinderwing"&&g("sine",p*3,210,.174,.129,.084),c==="ember"&&g("triangle",p*1.5,y?94:p*2,.36,.145,.06),c==="duskfire"&&g("sine",y?184:88,y?48:244,.4,.224,.03)}switch(y?(g("sine",d?235:260,d?55:78,d?.34:.2,d?.34:.26),g("air",1520,310,.19,.43)):d&&(g("triangle",110,220,.36,.128,0,.135),[1,1.5,2].forEach((v,_)=>x(p*v,.058*_,.081,.29))),c){case"ember":case"duskfire":{let v=c==="duskfire";if(g("air",y?2150:430,y?240:2160,.36,.71,0,y?.01:.082),g("triangle",p,y?p*.48:p*1.75,.28,.102,.018,.028),v)g("sine",p*1.5,p*.5,.43,.14,.026,.052);else for(let _=0;_<3;_++)g("air",2450,920,.069,.35,_*.055);break}case"brook":g("air",480,2140,.32,.31,.01,.08);for(let v=0;v<3;v++)g("sine",p*(.58+v*.185),p*(1.56+v*.24),.142,.12,.05*v);break;case"fern":[1,1.5,2].forEach((v,_)=>{g("triangle",p*v*1.4,p*v,.178,.15,.055*_),g("air",690,300,.08,.52,.055*_)});break;case"voltclaw":case"nightbolt":{let v=c==="voltclaw"?3:2;for(let _=0;_<v;_++)g("triangle",p*(y?2:1.3),p*.42,.099,.13,_*.064),g("air",3650,790,.079,.38,_*.064);v===2&&g("sine",p*.5,p*.24,.36,.15);break}case"cinderwing":for(let v=0;v<3;v++)g("air",1790,310,.19,.53,v*.057),g("triangle",p*(1+v*.18),p*.28,.14,.15,v*.057);break;case"ashdrift":g("air",y?1640:480,y?410:1840,.46,.64,0,.075),g("sine",p*1.5,p*.68,.39,.073,.026,.108);break;default:{let v=c==="wraith";for(let _ of[1,1.014])g("sine",p*_,(y?.75:1.5)*p*_,.46,.084,0,.077);g("air",1150,380,.36,.37,.02,.092),v&&x(p*2,.134,.062,.38),c==="umbra"&&(g("triangle",294,y?73:440,.38,.143,0,.037),d&&y&&[4,3,2,1].forEach((_,w)=>x(_*p,w*.058,.108,.51)))}}}catch{}}return{enable:s,play:o}}var Ev,Tm=nt(()=>{Ev={ember:294,brook:440,fern:196,voltclaw:587,ashdrift:330,cinderwing:392,duskfire:220,nightveil:247,wraith:370,nightbolt:494,umbra:147}});function Am(){let n=[],e=2;return{reset(){n.length=0,e=2},add(t){return!Number.isFinite(t)||t<=0?!1:e>0?(e--,!1):(n.push(t),n.length>16&&n.shift(),n.length>=6&&n.slice(-6).every(i=>i>=500)?!0:n.length===16&&n.filter(i=>i>=160).length>=12&&n.reduce((i,r)=>i+r,0)>=2500)}}}var Em=nt(()=>{});function Oo(n,e){return n.teams.map((t,i)=>t.map((r,s)=>{let o=e.events.filter(d=>!d.upkeep&&d.side===i&&d.index===s),a=o.find(d=>d.delta<0&&d.factor!==void 0),c=-o.reduce((d,y)=>d+Math.min(0,y.delta),0)||0,l=o.reduce((d,y)=>d+Math.max(0,y.delta),0),u=i!==e.side,h=e.targetSide===i&&e.target===s,f=o.find(d=>d.blocked)?.blocked,m=o.some(d=>d.label==="Dodge")&&u,g=(u?Cv:Rv).find(d=>o.some(y=>y.label===d)),x=m?"Dodge":f?"No "+f:g||"";return{role:f&&!c&&!m?"blocked":u?h?"primary":c||x?"secondary":"none":h||l||x?"support":"none",main:h,status:x,loss:c,gain:l,hp:r.hp-c+l,factor:a?.factor??null}}))}function Cm(n,e,t){let i=to(n,e,t);return n.teams[i].map((r,s)=>{let o=es(n,{actor:e,move:t,target:s});if(!o)return{plan:null,option:{role:r.hp?"blocked":"none",main:!1,status:"Immune",loss:0,gain:0,hp:r.hp,factor:null}};let a=Oo(n,o.beats[0]);return{plan:o,rows:a,option:{...a[i][s],role:"option"}}})}var Cv,Rv,Rm=nt(()=>{Ic();Cv=["Stun","Poison","Freeze","Haze","Shatter","Pierce","Kindle","Detonate","\u22121 focus"],Rv=["Thorns","Ward","Veil","Cleanse","Dodge","+1 focus","Reflect"]});var Zv=Km(()=>{jr();rf();Ic();gf();bf();Sm();Tm();Em();Rm();Ac();var He=n=>document.getElementById(n),Lv=n=>He(n),ai=n=>He(n),fn=(n,e)=>He(n).innerHTML=e,at=(n,e)=>He(n).textContent=e,Ws=(n,e)=>n.setAttribute("aria-pressed",String(e)),Uh=(n,e)=>n.setAttribute("aria-label",e),rc=n=>'<span class="face" style="background-position:'+100*Zi.indexOf(n)/(Zi.length-1)+'% center"></span>',Ai=wm(),cc=Am(),Nh=!0,Vs=!1,Eh=!1,Dm="windfarers-arena-v1",Um=n=>{try{return localStorage.getItem(n)}catch{return null}},Nm=()=>new Set(nf(Um("windfarers-bloodline-v2")).roster.map(n=>n.species)),sc=matchMedia("(prefers-reduced-motion:reduce)"),oc=new URLSearchParams(location.search),Pv=["ember","brook","voltclaw"],Xs={venom:{name:"Venom",team:["ashdrift","duskfire","cinderwing"],hint:"Use Venom, then Duskfire\u2019s Burst on the poisoned rival."},frost:{name:"Shatter",team:["wraith","ember","nightbolt"],hint:"Freeze a rival, then break the ice with Embertail\u2019s Skill."},guard:{name:"Guard",team:["fern","brook","voltclaw"],hint:"Drag Thorns to the ally facing the counter. Follow up with Rain or Stun."}},li=[...Pv],Ln=0,qs=1,qr=!0,Ti=sc.matches,Vo=!1;try{let n=JSON.parse(Um(Dm)??"{}");$o(n.squad,n.arena),Array.isArray(n.squad)&&(li=[...n.squad]),Ln=n.arena??0,qs=n.speed===2?2:1,qr=n.mute!==!1,Ti=sc.matches||n.low===!0,Vo=n.sprites===!0}catch{}var Th=oc.get("team");Th&&Object.hasOwn(Xs,Th)&&(li=[...Xs[Th].team]);var nc=oc.get("species");nc&&yr.includes(nc)&&(li=[nc,...li.filter(n=>n!==nc)].slice(0,3));["0","1","2"].includes(oc.get("arena"))&&(Ln=Number(oc.get("arena")));var Nt=document.body.dataset,Ue=$o(li,Ln),Be={actor:0,target:0,move:"attack"},pr,mr,Mt,Ch,Lm=0,Rh=0,_n=0,Rn=null,dt=null,Ho=[],Pm=0,uc=[[],[]],ac=[],Wo=()=>!!document.querySelector("dialog[open]"),Zs=()=>Nt.phase==="ready"&&!Wo(),Yr=()=>Ue.teams[0][Be.actor],Go=n=>to(Ue,Be.actor,n),Qr=0;function Qs(){try{localStorage.setItem(Dm,JSON.stringify({squad:li,arena:Ln,speed:qs,mute:qr,low:Ti,sprites:Vo}))}catch{Zr("Settings will last for this visit.")}}function Js(n){let e=Lv(n);cc.reset(),Vs=!1,$r(),He("bubble").hidden=!0,e.showModal(),e.scrollTop=0,_n=0}var Iv='<svg viewBox="0 0 24 24"><path d="m5 5 14 14M5 19 19 5"/></svg>';document.querySelectorAll("[data-close]").forEach(n=>{n.textContent||(n.innerHTML=Iv),n.onclick=()=>n.closest("dialog").close()});for(let n of document.querySelectorAll("dialog"))n.addEventListener("close",()=>{_n=0,Zn()}),n.addEventListener("cancel",e=>{n.id==="result"&&e.preventDefault()});fn("symbols",vf);function Zn(){!Rh&&mr&&!Wo()&&!document.hidden&&(Rh=requestAnimationFrame(Dv))}function Zr(n){at("bubble",n),He("bubble").hidden=!1,clearTimeout(Pm),Pm=window.setTimeout(()=>{He("bubble").hidden=!0},2450)}function Lh(n,e,t){n.style.left=e+"px",n.style.top=t+"px"}function Fm(){cc.reset(),Vs=!1;let n=He("board"),e=He("dock").getBoundingClientRect().top;Mt=mf(n.clientWidth,He("top").getBoundingClientRect().bottom+4,e-6),n.dataset.axis=Mt.tall?"tall":"wide",n.style.setProperty("--diam",Mt.size+"px"),n.style.setProperty("--mid",Mt.mid+"px"),n.classList.toggle("tiny",Mt.size<60),Lh(He("bubble"),n.clientWidth/2,Mt.tall?Mt.mid+Mt.size*.65:e-29),n.classList.toggle("compact",!Mt.tall||Mt.bottom-Mt.top<Mt.width*1.38);for(let[t,i]of ac.entries())Lh(i,Mt.belt[t].x,Mt.belt[t].y);Bm(),mr?.resize(),Zn()}function Bm(){if(Mt){Ch=[[],[]];for(let n of[0,1]){let e=n?Math.max(0,Ue.teams[1].findIndex(i=>i.hp)):Be.actor,t=[e,...[0,1,2].filter(i=>i!==e)];for(let i=0;i<3;i++){let r=t[i],s=Mt.seats[n][i],o=uc[n][r];Ch[n][r]=s;let a=s.w*.98+10;Lh(o,s.x,s.y-.79*s.w+a/2),o.style.width=Math.max(44,s.w*.95)+"px",o.style.height=a+"px",o.style.setProperty("--plate",Math.min(122,Math.max(54,s.w*.73))+"px");let c=!Mt.tall&&i===2&&Mt.bottom-Mt.top<390,l=c?s.w*(n?-.63:.63):0,u=Mt.tall&&!n&&!i?Mt.belt[2].y+Mt.size/2+18:Mt.top+15,h=Math.max(c?11:0,u-(s.y-.79*s.w));o.style.setProperty("--status","translate("+l+"px,"+h+"px)")}}}}async function kv(){Nh=!1,Eh=!0,ai("graphics").disabled=!0;try{await mr.renderer(!0),Wo()?$s():!dt&&!Rn&&Zr("Using 2.5D for smoother play. Change in Pause.")}catch{}finally{Eh=!1,ai("graphics").disabled=!1,_n=0,Zn()}}function Dv(n){if(Rh=0,!mr||document.hidden||Wo()||Eh){_n=0;return}let e=_n?Math.min(.12,(n-_n)*.001):0;if(!Rn&&_n&&e<.039){Zn();return}if(Nh&&Nt.mode==="live"&&_n&&!Ti&&(Vs=Vs||cc.add(n-_n),Vs&&Zs()&&!dt)){kv();return}if(_n=n,Lm+=e,Rn){let i=Rn,r=Ti?.31:i.beat.move==="ultimate"?1.52:i.beat.move==="attack"?.82:1.08;i.p=Math.min(1,i.p+e*qs/r),!i.hit&&i.p>=.57&&(i.hit=!0,Ov(i.beat)),i.p>=1&&zv()}let t=dt?.side===1?dt.target:null;mr.draw({slots:Ch,state:Ue,active:Be.actor,target:t!=null&&t>=0?t:Qr,clock:Lm,low:Ti,cast:Rn,highlights:lc}),!Ti||Rn?Zn():_n=0}function hc(){for(let n of document.querySelectorAll("dialog[open]"))n.close();Ue=$o(li,Ln),Rn=null,Ho=[],_n=0,qi=!1,Qr=0,ai("commit").disabled=!1,Be={actor:0,target:0,move:"attack"},He("board").dataset.arena=String(Ln),at("place",Ci[Ln].name),Nt.phase="ready",Nt.ready="true",Jr(),Fm()}var Uv='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7"/><path d="M12 1v6m0 10v6M1 12h6m10 0h6"/></svg>',Ph='<svg viewBox="0 0 24 24"><path d="M4 3v6q0 6 6 6h10m-5-5 5 5-5 5"/></svg>',Nv='<svg viewBox="0 0 24 24"><path d="M12 2 3 6v5q1 7 9 11 8-4 9-11V6Z"/><path d="M8 11h8m-4-4v8"/></svg>',Ih='<svg viewBox="0 0 24 24"><path d="m9 5-6 6 6 6M4 11h11q6 0 6 6v2"/></svg>',Fv=n=>'<span class="factor">'+(n>1?"\u25B2 ":n<1?"\u25BC ":"")+"\xD7"+n+"</span>",lc=[[],[]],qi=!1;function Om(n,e){lc=e.map((t,i)=>t.map((r,s)=>i===n.side&&n.actor===s?"#ffd777":r.role==="primary"?"#ff7755":r.role==="secondary"?"#66ecff":r.role==="support"?r.loss?"#ff7755":"#82ffb3":null))}function fc(n,e,t,i=null){let r=uc[n][e],s=ut[t.id];r.hidden=r.disabled=!t.hp;let{role:o="none",factor:a,status:c="",loss:l=0,gain:u=0}=i||{};if(Object.assign(r.dataset,{impact:o,main:String(!!i?.main&&o!=="option"),loss:String(l),gain:String(u),factor:a==null?"":String(a),affinity:a>1?"up":a&&a<1?"down":"even"}),!t.hp)return;let h=t.focus;Ws(r,n===0?Be.actor===e:o==="primary");let f=n===1&&Nt.phase==="ready"&&(Nt.aim==="compare"?ui(Ue)?.actor===e:pr.beats[1]?.actor===e),g=(Nt.aim==="target"||Nt.aim==="compare")&&o!=="none",x=u-l,p=g&&x?(x>0?"+":"\u2212")+Math.abs(x):String(t.hp),d=(a!=null?", \xD7"+a:"")+(l?", lose "+l+" HP":"")+(u?", gain "+u+" HP":"")+(c?", "+c:"");Uh(r,s.name+", "+t.hp+" / "+t.max+" HP, "+h+" focus, "+(n?"rival":"ally")+(f?", next attacker":"")+(g?", "+o+d:""));let y=i?.hp??t.hp,v=y-t.hp,_=Pc(t).map(E=>E.name);g&&l&&c&&n&&(o==="secondary"||["Stun","Poison","Freeze","Shatter","Pierce","Kindle","Detonate","\u22121 focus"].includes(c))&&_.unshift(c);let w=_.length?'<div class="ailments">'+_.slice(0,1).map(E=>"<i>"+E+"</i>").join("")+(_.length>1?"<i>+"+(_.length-1)+"</i>":"")+"</div>":"",A=o==="primary"?Uv:o==="secondary"?Ph:!n&&i?.main?Nv:o==="option"&&f&&dt?.move==="signature"?Ih:"",L=f?ui(Ue)?.move:null,R=L==="signature"||L==="ultimate"?'<span class="threat">'+dc(t.id,L)+"</span>":"",b=g?A+(a!=null?Fv(a):c||(u?"Heal":s.name)):(f?Ih:"")+s.name+R,M=w+'<div class="plate"><span class="tag">'+b+'</span><span class="hp"><span><u class="'+(v>0?"heal":"loss")+'" style="width:'+100*Math.max(y,t.hp)/t.max+'%"></u><i style="width:'+100*Math.min(y,t.hp)/t.max+'%"></i></span>'+Ko(s.elements[0])+"<b>"+p+'</b></span><span class="focus">'+[1,2,3].map(E=>'<i class="'+(E<=h?"on":"")+'"></i>').join("")+"</span></div>";r.dataset.html!==M&&(r.innerHTML=M,r.dataset.html=M)}var Hs=n=>-n.events.filter(e=>!e.upkeep&&e.side!==n.side&&e.delta<0).reduce((e,t)=>e+t.delta,0),zo=n=>n.events.filter(e=>e.side===n.side&&e.delta>0).reduce((e,t)=>e+t.delta,0),qt=(n,e)=>ut[Ue.teams[n][e].id].name,Xo=n=>bn(Ue.teams[n.side][n.actor].id).moves[n.move],Fh=n=>n.combo&&n.combo!=="Mark burst"?n.combo:Xo(n).name,dc=(n,e)=>Ko(e==="signature"?"sig-"+n:e==="ultimate"?n:e==="skill"?bn(n).moves.skill.element:e);function kh(n,e){let t=n.targetSide,i=n.target,r=Ue.teams[t][i];return qt(t,i)+" \xB7 "+(e.hp!==r.hp?r.hp+" \u2192 "+e.hp:e.status||"No hit")}function zm(n,e){Nt.aim=n,Nt.side=String(e)}function Vm(){zm("compare",dt.side);let n=bn(Yr().id).moves[dt.move];lc=[[],[]],lc[0][Be.actor]="#ffd777";for(let e of[0,1])for(let t=0;t<3;t++)fc(e,t,Ue.teams[e][t],e===dt.side?dt.choices[t].option:null);at("action",n.name),at("reply",n.interrupt?"Stop "+qt(1,ui(Ue).actor)+"\u2019s turn":n.hint||(n.spread?"Aim to see extra targets":"Drag to choose a target")),at("live",n.ally?"Choose an ally":(n.physical?"Physical":n.element)+" \xB7 Compare hits"),at("commit","Aim"),Zn()}function Hm(n,e){let t=e?e.plan:es(Ue,n);if(!t)return;pr=t;let[i,r]=t.beats,s=Xo(i),o=zo(i),a=t.after,c=e?.rows||Oo(Ue,i);zm(dt||qi?"target":"idle",i.targetSide),Om(i,c);for(let m of[0,1])for(let g=0;g<3;g++){let x=c[m][g];Nt.aim==="idle"&&!m&&(x.hp=a.teams[m][g].hp),fc(m,g,Ue.teams[m][g],x)}let l=Fh(i),u=Hs(i);fn("action",l+" <b>"+(s.ally?"":"\u2212"+u)+(o?(s.ally?"":" / ")+"+"+o:"")+"</b>");let h=r&&Hs(r),f=r?.events.find(m=>m.label==="Reflect");if(fn("reply",r?Ih+' <span class="caster">'+qt(1,r.actor)+" \u2192 </span>"+qt(0,r.target)+" <b>\u2212"+h+(h>0&&r.events.some(m=>m.side===0&&m.delta<0&&m.index!==r.target)?" total":"")+"</b>":a.winner===0?"Winning blow":a.winner===1?"Last stand":a.winner===2?"Draw":i.interrupted?"Stun \xB7 counter stopped":"Counter cancelled"),s.ally)dt&&at("live",kh(i,c[0][n.target])),f?at("reply","Block "+s.ward+"% \xB7 Return "+-f.delta):dt&&at("reply",s.ward?"Guard next hit \xB7 65%":"Cleanse team \xB7 Veil 45%");else if(dt){let m=c[1][n.target],g=c[1].flatMap((p,d)=>p.role==="secondary"?[{i:d,value:p.loss?"\u2212"+p.loss:p.status}]:[]),x=Ue.teams[1][n.target];at("live",kh(i,m)),g.length===1?fn("reply",Ph+" "+qt(1,g[0].i)+" \xB7 "+g[0].value):g.length>1?fn("reply",Ph+" "+g.length+" extra \xB7 "+(g.every(p=>p.value===g[0].value&&!p.value.startsWith("\u2212"))?g[0].value:g.map(p=>p.value).join(" / "))):!i.interrupted&&(m.status||i.after.teams[1][n.target].ticks>x.ticks)&&at("reply",m.status==="Freeze"?"Next hit +40%":m.status==="Poison"?"Poison \xB7 9 HP \xD7 3":m.status||"Burn \xB7 "+i.after.teams[1][n.target].burn+" per turn")}at("commit",dt?"Release":n.move==="attack"?"Strike":"Cast"),Uh(He("commit"),s.name+" on "+qt(i.targetSide,n.target)+(s.ally?", "+o+" healed":", "+u+" total damage")),Zn()}var ic=-1,Dh="skill";function Bv(){if(ic=-1,Dh="skill",pr.beats[0].combo)return pr.beats[0].combo;if(Be.move==="mark")return bn(Yr().id).moves.mark.element+" mark \xB7 +2 focus";if(!Ue.turn&&!qi){let i=bn(Yr().id).moves.signature;return i.ward?"Thorns \u2192 "+qt(0,ui(Ue).target):i.interrupt?"Stun \u2192 "+qt(1,ui(Ue).actor):"Drag "+i.badge+(i.ally?" to an ally":" to a rival")}if(qi){let i=pr.beats[0];return kh(i,Oo(Ue,i)[i.targetSide][Be.target])}let n=pr.beats[1];if(n&&(n.move==="signature"||n.move==="ultimate"))return"\u21B6 "+Xo(n).name;let e=Ue.teams[1][Be.target];if(e.mark&&Be.move==="attack")for(let i of[Be.actor,(Be.actor+1)%3,(Be.actor+2)%3]){let s=es(Ue,{actor:i,target:Be.target,move:"skill"})?.beats[0].combo;if(s&&s!=="Mark burst")return ic=i,i===Be.actor?"Skill \u2192 "+s:"Tap "+qt(0,i)+" for "+s}if(Be.move==="attack"&&!e.dodge){let i=e.freeze?"ember":e.poisonTicks||e.ticks?"duskfire":"",r=li.indexOf(i),s=i==="ember"?"skill":"signature";if(r!==-1&&vr(Ue,{actor:r,move:s,target:Be.target})){ic=r,Dh=s;let o=s==="skill"?"Skill":"Burst";return r===Be.actor?o+" \u2192 "+(e.freeze?"Shatter":"Detonate"):"Tap "+qt(0,r)+" \xB7 "+o}}return Ue.turn===1&&Be.move==="attack"?"Tap an ally to switch":""}function Jr(){He("bubble").hidden=!0,Bm(),Go(Be.move)===1&&(Qr=Be.target),Object.assign(Nt,{turn:String(Ue.turn),move:Be.move,actor:String(Be.actor),target:String(Be.target)}),at("round","Turn "+(Ue.turn+1));let n=Yr(),e=ut[n.id],t=bn(n.id);fn("info",rc(n.id)),Hm(Be),at("live",Bv());for(let[i,r]of eo.entries()){let s=ac[i],o=t.moves[r],a=o.cooldown?n.cooldown:0,c=!!a||n.focus<o.cost||!Ue.teams[Go(r)].some((l,u)=>vr(Ue,{actor:Be.actor,target:u,move:r}));Ws(s,Be.move===r),s.setAttribute("aria-disabled",String(c)),s.dataset.cooldown=String(a),s.dataset.ally=String(!!o.ally),Uh(s,o.name+" \xB7 "+(o.ally?"Ally \xB7 ":"")+(a?a+" turns left":o.cost?o.cost+" focus":o.desc)+" \xB7 "+e.name),s.classList.toggle("charged",r==="ultimate"&&!c),s.innerHTML=dc(n.id,r)+"<b>"+["Strike","Mark","Skill",o.badge,'<span class="long">Ultimate</span><span class="short">Ult</span>'][i]+'</b><small class="'+(a?"wait":o.cost?"":"gain")+'">'+(a?a+"t":o.cost||"+"+(i+1))+"</small>"}Zn()}function Im(){if(!Zs()||dt||!vr(Ue,Be))return;He("bubble").hidden=!0,Nt.phase="casting",Nt.aim="idle",_n=0;let n=es(Ue,Be);Ho.push({turn:Ue.turn+1,beats:n.beats}),Gm(n,0)}function Gm(n,e){let t=n.beats[e],i=Ue.teams[t.side][t.actor].id;Rn={plan:n,index:e,beat:t,p:0,hit:!1},Om(t,Oo(Ue,t));let r=qt(t.side,t.actor),s=Xo(t).name;Ai.play("cast",i,t.move),at("live",Fh(t)),at("action",r+" \u2192 "+qt(t.targetSide,t.target)),at("reply",(t.side?"Rival":"Ally")+" \xB7 "+s),ai("commit").disabled=!0,at("commit","\u2022\u2022\u2022");for(let o of[0,1])for(let a=0;a<3;a++)fc(o,a,Ue.teams[o][a]);Zn()}function Ov(n){let e=Ue.teams[n.side][n.actor].id,t=n.after.teams.some((r,s)=>r.some((o,a)=>!o.hp&&Ue.teams[s][a].hp));Ai.play("hit",e,n.move),t?Ai.play("ko",e,n.move):n.combo&&Ai.play("combo",e,n.move);for(let r of[0,1])for(let s=0;s<3;s++)fc(r,s,n.after.teams[r][s]);let i=n.events.find(r=>r.label==="Reflect");at("reply",i?(n.after.teams[n.side][n.actor].hp?"Reflected":"Reflect KO")+" \xB7 \u2212"+-i.delta:(t?"Knockout \xB7 ":"")+(n.targetSide===n.side?zo(n)?"+"+zo(n)+" HP":"Guarded":Hs(n)+" damage"+(zo(n)?" \xB7 +"+zo(n)+" healed":n.interrupted?" \xB7 Stun":"")))}function zv(){let{plan:n,index:e,beat:t}=Rn;if(Ue=t.after,Rn=null,n.beats[e+1]){Gm(n,e+1);return}if(ai("commit").disabled=!1,Nt.turn=String(Ue.turn),Ue.winner!==null){Nt.phase="ended",Vv();return}Nt.phase="ready",Yr().hp||(Be.actor=Ue.teams[0].findIndex(i=>i.hp)),Be.target=Ue.teams[1][Qr].hp?Qr:Ue.teams[1].findIndex(i=>i.hp),Be.move="attack",qi=!1,Jr()}function Vv(){let n=Ue.winner===0;Ai.play(n?"victory":"defeat");let e=Ho.flatMap(i=>i.beats.filter(r=>!r.side)),t=e.reduce((i,r)=>Hs(r)>Hs(i)?r:i);fn("score","<small>"+Ci[Ln].name.toUpperCase()+" \xB7 "+Ue.turn+' TURNS</small><h2 id="ending">'+(n?"Victory!":Ue.winner===2?"Draw":"Defeat")+'</h2><div class="endteam">'+li.map(i=>'<img src="../bloodline/'+i+'.webp" alt="'+ut[i].name+'">').join("")+"</div><h3>"+qt(0,t.actor)+" \xB7 "+Fh(t)+"</h3><p>Best hit "+Hs(t)+" \xB7 "+e.filter(i=>i.combo&&i.combo!=="Mark burst").length+" combos</p>"+(n?"":"<p>"+Ci[Ln].hint+"</p>")),He("advance").hidden=!n||Ln===Ci.length-1,at("live",""),Js("result")}function $r(){let n=dt;n&&(dt=null,n.b.classList.remove("holding"),He("aim").setAttribute("hidden",""),ai("commit").disabled=!1,n.b.hasPointerCapture(n.id)&&n.b.releasePointerCapture(n.id),Nt.phase==="ready"&&Jr())}function Ah(n){if(!Zs()||dt)return;let e=Yr(),t=bn(e.id).moves[n];if(t.cooldown&&e.cooldown){Zr(t.name+" ready in "+e.cooldown+(e.cooldown===1?" turn":" turns"));return}if(e.focus<t.cost){Zr(t.name+" needs "+t.cost+" focus. Try Mark.");return}if(t.ally&&Be.move===n){Be.move="attack",Be.target=Qr,qi=!1,Jr();return}let i=a=>vr(Ue,{actor:Be.actor,target:a,move:n}),r=Ue.teams[Go(n)],s=t.ally?t.heal?r.reduce((a,c,l)=>c.hp&&c.max-c.hp>r[a].max-r[a].hp?l:a,ui(Ue).target):ui(Ue).target:t.interrupt?ui(Ue).actor:Qr,o=i(s)?s:r.findIndex((a,c)=>i(c));if(o<0){Zr("No eligible targets.");return}Be.target=o,Be.move=n,qi=!0,Jr(),Ai.play("tap")}function km(n){if(!dt||dt.id!==n.pointerId)return;let e=dt,{clientX:t,clientY:i}=n;if(!e.started&&Math.hypot(e.x-t,e.y-i)<9)return;e.started=!0;let r=He("aim");r.removeAttribute("hidden");let s=Mt.belt[eo.indexOf(e.move)],o="M"+s.x+" "+s.y+" Q"+(s.x+t)/2+" "+((s.y+i)/2-(Mt.tall?0:33))+" "+t+" "+i;for(let u of r.querySelectorAll("path"))u.setAttribute("d",o);let a=r.querySelector("circle");a.setAttribute("cx",String(t)),a.setAttribute("cy",String(i));let c=1/0,l=-1;for(let[u,h]of uc[e.side].entries()){if(h.hidden)continue;let f=h.getBoundingClientRect(),m=Math.hypot((t-f.x-f.width/2)/f.width,(i-f.y-f.height/2)/f.height);m<.61&&m<c&&(l=u,c=m)}if(e.target!==l){if(e.target=l,l===-1||!e.choices[l].plan){Vm(),l!==-1&&at("live",qt(e.side,l)+" \xB7 Immune");return}Hm({...Be,target:l,move:e.move},e.choices[l])}}function Hv(){let n=!1;document.addEventListener("pointerdown",e=>{e.isPrimary&&(n=e.pointerType==="touch")},{capture:!0});for(let e of[0,1])for(let t=0;t<3;t++){let r=function(){if(!(!Zs()||dt||!Ue.teams[e][t].hp)){if(Ai.play("tap"),e===Go(Be.move)){if(!vr(Ue,{...Be,target:t})){Zr("This spell cannot target "+qt(e,t)+".");return}Be.target=t}else if(e===1){Zr("Choose an ally or tap Strike to switch.");return}else if(Be.actor===t){Bh("stats"),Js("details");return}else Be.actor=t,qi=t===ic,Be.move=qi?Dh:"attack";Jr()}},i=document.createElement("button");i.className="fighter",i.dataset[e?"rival":"friend"]=String(t);let s=null;i.onpointerdown=o=>{o.isPrimary&&o.pointerType==="touch"&&(s=o)},i.onpointerup=o=>{s?.pointerId===o.pointerId&&(Math.hypot(o.clientX-s.clientX,o.clientY-s.clientY)<11&&r(),s=null)},i.onpointercancel=()=>s=null,i.onclick=o=>{o.pointerType!=="touch"&&(!o.detail||!n)&&r()},He("field").append(i),uc[e].push(i)}for(let e of eo){let t=document.createElement("button");t.dataset.move=e,t.onpointerdown=i=>{if(!(!Zs()||dt||!i.isPrimary||i.button)){if(i.preventDefault(),t.getAttribute("aria-disabled")==="true"){Ah(e);return}dt={b:t,id:i.pointerId,x:i.clientX,y:i.clientY,move:e,side:Go(e),started:!1,target:null,choices:Cm(Ue,Be.actor,e)},t.setPointerCapture(i.pointerId),He("bubble").hidden=!0,ai("commit").disabled=!0;for(let r of ac)Ws(r,r===t);t.classList.add("holding"),Vm()}},t.onpointermove=km,t.onpointerup=i=>{if(!dt||dt.id!==i.pointerId)return;km(i);let{started:r,target:s,choices:o}=dt;if($r(),!r){Ah(e);return}o[s]?.plan&&(Be.target=s,Be.move=e,Jr(),Im())},t.onpointercancel=t.onlostpointercapture=i=>{dt?.id===i.pointerId&&$r()},t.onclick=i=>{!i.detail&&!i.pointerType&&Ah(e)},t.oncontextmenu=i=>i.preventDefault(),He("belt").append(t),ac.push(t)}He("commit").onclick=Im}function Wm(n){let e=n.after.teams,t=n.events.map(i=>{let r=ut[e[i.side][i.index].id];return'<span class="effect '+(i.delta>0?"plus":i.delta<0?"minus":"")+'">'+r.name+" "+(i.delta?(i.delta>0?"+":"")+i.delta+" HP":"")+(i.factor!=null?" \xB7 \xD7"+i.factor:"")+(i.blocked?" \xB7 No "+i.blocked:i.label?" \xB7 "+i.label:"")+"</span>"});return'<section class="event"><strong>'+(n.side?"Rival":"Ally")+" \xB7 "+qt(n.side,n.actor)+" \u2192 "+qt(n.targetSide,n.target)+"</strong><p>"+Xo(n).name+(n.combo?" \xB7 "+n.combo:"")+"</p>"+[...new Set(t)].join("")+"</section>"}function Gv(){fn("entries",Ho.length?[...Ho].reverse().map(n=>"<h3>Turn "+n.turn+"</h3>"+n.beats.map(Wm).join("")).join(""):"<p>Cast a spell to record the first turn.</p>"),Js("record"),He("entries").scrollTop=0}function Wv(n,e){let t=ut[n],i=bn(n);return'<section class="bio"><div class="row">'+rc(n)+"<div><h3>"+t.name+"</h3><p>"+t.rarity+" \xB7 "+t.role+"</p></div></div><p>"+t.elements.join(" \xB7 ")+" &nbsp; "+(e?e.hp+"/":"")+i.hp+" HP \xB7 "+i.attack+" ATK"+(e?" \xB7 "+e.focus+" focus":"")+"</p>"+(e?Pc(e).map(r=>"<p><b>"+r.name+"</b> \xB7 "+r.desc+"</p>").join(""):"")+"<p><b>"+t.trait+"</b> \xB7 +"+t.traitBonus+" "+t.traitStat+" included</p><p><b>"+t.passive+"</b> \xB7 "+t.effect+"</p>"+["signature","skill","ultimate"].map(r=>'<div class="ability">'+dc(n,r)+"<p><b>"+i.moves[r].name+"</b> \xB7 "+i.moves[r].element+" \xB7 "+i.moves[r].cost+" focus"+(r==="signature"?"<br>Signature \xB7 "+(i.moves[r].ally?"Ally":"Rival")+" \xB7 "+(e?.cooldown?e.cooldown+" turns left":"2 turns to recharge"):"")+"<br>"+i.moves[r].desc+"</p></div>").join("")+'<a class="booklink" target="_blank" rel="noopener" href="../bloodline/?species='+n+'">Open book page \u2197\uFE0E</a></section>'}function Bh(n){for(let e of document.querySelectorAll("[data-page]"))Ws(e,e.dataset.page===n);if(n==="preview"){let e=bn(Yr().id).moves[Be.move],t=pr.beats[1];fn("guide","<h3>"+e.name+"</h3><p>"+e.desc+"</p>"+pr.beats.map(Wm).join("")+(t?"":"<p>No enemy counter this turn.</p>")+"<p>The fourth button is your dragon\u2019s signature. It costs one focus and rests for two turns, including turns on the bench. Drag Rain or Thorns onto an ally, including yourself. Tap the same support spell again to cancel.</p><p>Hold to compare possible hits. Aim to see the main target in coral, extra hits in cyan and team support in green. Stripes show the immediate amount. The curved arrow shows the counter.</p><p>\u25B2 \xD7"+wc+" advantage \xB7 \u25BC \xD7"+Tc+" resistance. The same element resists. Conflicting types cancel. Passive abilities and shields still affect the final number.</p>"+Object.entries(Yo).map(([i,r])=>"<p><b>"+i+"</b> beats "+r.join(" and ")+"</p>").join(""))}else n==="stats"?fn("guide","<p>Equal training narrows differences in book power. Traits and passives stay with the species.</p>"+[0,1].map(e=>Ue.teams[e].map((t,i)=>({u:t,i})).sort((t,i)=>{let r=e?Be.target:Be.actor;return+(i.i===r)-+(t.i===r)}).map(({u:t})=>"<small>"+(e?"RIVAL":"ALLY")+"</small>"+Wv(t.id,t)).join("")).join("")):fn("guide","<p>Mark a rival to gain 2 focus. Switch dragons for free, then hit that rival with a skill, offensive signature or ultimate. Other elemental pairs get 20% more damage.</p>"+Lc.map(e=>'<section class="event"><div class="ability">'+e.elements.map(Ko).join("")+"<h3>"+e.name+"</h3></div><p>"+e.elements.join(" + ")+" \xB7 "+e.desc+"</p></section>").join(""));He("guide").scrollTop=0}document.querySelectorAll("[data-page]").forEach(n=>n.onclick=()=>Bh(n.dataset.page));He("info").onclick=()=>{Zs()&&(Bh("preview"),Js("details"))};var It=[],Gs=0,Xr=!1;function Xm(){Rn||(It=[...li],Gs=Ln,Xr=!1,Ys(),Js("editor"),document.querySelector(".editorbody").scrollTop=0)}function Ys(n=""){let e=Nm(),t=yr.filter(s=>!Xr||e.has(s));Ws(He("all"),!Xr),Ws(He("mine"),Xr),at("mine","My nest \xB7 "+yr.filter(s=>e.has(s)).length),fn("arenas",Ci.map((s,o)=>'<button data-arena="'+o+'" aria-pressed="'+(o===Gs)+'"><small>'+["Practice","Veteran","Expert"][o]+"</small>"+s.name+"</button>").join(""));let i=It.includes("brook")&&It.includes("voltclaw");at("arenaHint",!Gs&&!i?"Pick a quick team or choose any three dragons.":Ci[Gs].hint),He("presets").hidden=Xr,fn("presets",Object.entries(Xs).map(([s,o])=>'<button data-preset="'+s+'" aria-pressed="'+o.team.every((a,c)=>a===It[c])+'" aria-label="'+o.name+" team. "+o.hint+'"><span>'+o.team.map(rc).join("")+"</span>"+o.name+"</button>").join("")),fn("roster",t.map(s=>{let o=ut[s],a=It.indexOf(s);return'<button data-team="'+s+'" aria-pressed="'+(a>=0)+'" class="tier'+o.tier+'"><img src="../bloodline/'+s+'.webp" alt="" draggable="false"><span class="order">'+(a<0?"":a+1)+'</span><span class="crest">'+dc(s,"signature")+"</span><b>"+o.name+"</b><small>"+o.rarity+"</small></button>"}).join("")),fn("slots",[0,1,2].map(s=>It[s]?'<button data-remove="'+It[s]+'" aria-label="Remove '+ut[It[s]].name+'">'+rc(It[s])+"</button>":"<span>"+(s+1)+"</span>").join("")),ai("launch").disabled=It.length!==3;let r=Object.values(Xs).find(s=>s.team.every((o,a)=>o===It[a]));at("selection",n||r?.hint||(It.length===3?"Tap a selected dragon to swap it.":"Pick "+(3-It.length)+" more. The first dragon leads."))}function Xv(n){if(It.includes(n))It=It.filter(t=>t!==n);else if(It.length===3){at("selection",ut[n].name+" \xB7 "+bn(n).moves.signature.name+". Remove a dragon first.");return}else It.push(n);let e=bn(n);Ys(ut[n].name+" \xB7 "+ut[n].role+" \xB7 "+e.moves.signature.name)}He("editor").onclick=n=>{let e=n.target.closest("button")?.dataset;if(e)if(e.team||e.remove)Xv(e.team||e.remove);else if(e.preset&&Object.hasOwn(Xs,e.preset)){let t=Xs[e.preset];It=[...t.team],Ys(t.hint)}else e.arena!==void 0&&(Gs=Number(e.arena),Ys())};He("mine").onclick=()=>{Xr=!0;let n=Nm();It=It.filter(e=>n.has(e)),Ys("Discovered in your Dragon Book on this device.")};He("all").onclick=()=>{Xr=!1,Ys("Try all 11, including loan dragons.")};He("launch").onclick=()=>{if(It.length===3){li=[...It],Ln=Gs,Qs();try{window.history.replaceState(null,"",location.pathname)}catch{}hc()}};He("squad").onclick=Xm;He("advance").onclick=()=>{Ln++,Qs(),hc()};He("retry").onclick=He("restart").onclick=hc;He("recruit").onclick=He("change").onclick=Xm;He("report").onclick=He("log").onclick=Gv;function $s(){at("sound","Sound \xB7 "+(qr?"Off":"On")),at("speed","Speed \xB7 "+qs+"\xD7"),at("reduce","Motion \xB7 "+(Ti?"Low":"Full")),at("graphics","Art \xB7 "+(Nt.mode==="live"?"3D":"2.5D")),at("restart",Rn?"Restart fight":"Restart"),ai("change").disabled=!!Rn}He("pause").onclick=()=>{mr&&($s(),Js("settings"))};He("sound").onclick=()=>{qr=!qr,Ai.enable(!qr),Ai.play("tap"),Qs(),$s()};He("speed").onclick=()=>{qs=qs===1?2:1,Qs(),$s()};He("reduce").onclick=()=>{Ti=!Ti,Qs(),$s()};He("graphics").onclick=async()=>{Nh=!1,ai("graphics").disabled=!0;let n=Nt.mode==="live";try{await mr.renderer(n),Vo=Nt.mode==="sprites",Qs(),$s(),!n&&Vo&&at("graphics","3D unavailable")}finally{ai("graphics").disabled=!1}};sc.addEventListener("change",()=>{sc.matches&&(Ti=!0,Zn())});document.addEventListener("pointerdown",()=>{qr||Ai.enable(!0)},{capture:!0});document.addEventListener("visibilitychange",()=>{$r(),cc.reset(),Vs=!1,_n=0,Zn()});window.addEventListener("blur",$r);window.addEventListener("keydown",n=>{n.key==="Escape"&&!Wo()&&(n.preventDefault(),dt?$r():He("pause").click())});async function qv(){Hv(),"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js",{scope:"./"}).catch(()=>{}),mr=await Mm(Vo,Zn),He("load").hidden=!0,hc(),new ResizeObserver(()=>{$r(),Fm()}).observe(He("board"))}qv().catch(n=>{console.error(n),at("load","Could not open the arena. Tap to retry."),He("load").onclick=()=>location.reload()})});export default Zv();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
