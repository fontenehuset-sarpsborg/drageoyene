var Ze=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var X0=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function pf(n){let{trigger:e,amount:t}=Uc(n).passive;return q0[e](t)}var Rt,Nc,Uc,q0,Fc=Ze(()=>{Rt=(n,e,t,i,r,s,o,a)=>({role:n,hp:e,atk:t,hpStep:i,atkStep:r,passive:{name:s,trigger:o,amount:a}}),Nc={enemy:{healthBase:120,powerBase:25,healthWeight:.68,powerWeight:.66},roles:{Bruiser:"Trade blows and stay in the fight.",Tank:"Switch in to absorb dangerous hits.",Assassin:"Pick a target and finish it before it strikes back.",Healer:"Restore injured teammates while fighting.",Mage:"Build focus for heavy elemental hits.",Controller:"Disrupt enemy attacks and limit their damage."},species:{ember:Rt("Bruiser",116,24,6,1,"Last Ember","grit",22),brook:Rt("Healer",104,23,5,1,"Spring Tide","aid",14),fern:Rt("Tank",168,17,9,1,"Stone Shell","armor",18),kite:Rt("Assassin",72,43,3,2,"Live Wire","ambush",12),cinder:Rt("Tank",161,20,8,1,"Copper Guard","opening",40),opal:Rt("Mage",96,31,4,2,"Moon Lens","magic",20),thicket:Rt("Bruiser",146,26,7,1,"Antler Rush","heavy",18),aurora:Rt("Mage",103,32,5,2,"Polar Lights","highMagic",26),star:Rt("Mage",113,34,4,2,"Solar Crown","sun",18),sunroot:Rt("Healer",132,22,6,1,"Bloom Chorus","chorus",8),skytide:Rt("Controller",128,24,6,1,"Cloud Veil","dampen",35),jade:Rt("Bruiser",149,28,7,1,"River Rush","flow",16),puff:Rt("Controller",127,19,6,1,"Bubble Screen","mist",28),sprig:Rt("Assassin",83,34,4,2,"Briar Ambush","prey",25),flint:Rt("Bruiser",142,27,7,1,"Fault Line","breaker",18),ribbon:Rt("Assassin",79,38,3,2,"Slipstream","clean",15),coral:Rt("Healer",116,25,5,1,"Rescue Chime","rescue",20),acorn:Rt("Tank",177,19,9,1,"Curl Up","curl",32),candle:Rt("Mage",91,30,4,2,"Long Wick","evenMagic",30),squall:Rt("Controller",135,25,7,1,"Wind Shear","shear",35),glacier:Rt("Tank",186,20,9,1,"Ice Bastion","ice",27),orchid:Rt("Healer",119,26,6,1,"Dew Mist","dew",7),comet:Rt("Assassin",88,40,3,2,"Meteor Chase","finish",30),eclipse:Rt("Controller",137,28,6,1,"Moonshadow","eclipse",45)}},Uc=n=>Nc.species[n.split("~")[0]],q0={grit:n=>"Deal "+n+"% more damage at half health or less.",aid:n=>"Spells restore "+n+" HP to the most injured teammate.",armor:n=>"Take "+n+"% less damage from direct hits.",ambush:n=>"Deal "+n+"% more damage to a full-health foe.",opening:n=>"Take "+n+"% less damage while at full health.",magic:n=>"Spells deal "+n+"% more damage.",heavy:n=>"Deal "+n+"% more damage to a foe with higher current HP.",highMagic:n=>"Spells deal "+n+"% more damage above half health.",sun:n=>"Deal "+n+"% more damage on strong elemental hits.",chorus:n=>"Spells restore "+n+" HP to each living teammate.",dampen:n=>"Cut strong elemental hits against you by "+n+"%.",flow:n=>"Deal "+n+"% more damage while above half health.",mist:n=>"Cut incoming hits by "+n+"% while above half health.",prey:n=>"Deal "+n+"% more damage to injured foes above half health.",breaker:n=>"Deal "+n+"% more damage to foes with higher max HP.",clean:n=>"Deal "+n+"% more damage while at full health.",rescue:n=>"On hit, restore "+n+" HP to the most injured teammate at half health or less.",curl:n=>"Take "+n+"% less damage at half health or less.",evenMagic:n=>"Spells deal "+n+"% more damage in neutral matchups.",shear:n=>"Cut incoming spells by "+n+"%.",ice:n=>"Take "+n+"% less damage from foes with lower max HP.",dew:n=>"Every hit restores "+n+" HP to the most injured teammate.",finish:n=>"Deal "+n+"% more damage to foes at half health or less.",eclipse:n=>"Cut incoming hits by "+n+"% on power turns."}});var mf,rb,sb,gf=Ze(()=>{mf={xp:10,pools:[[{id:"guard",title:"Stand firm",description:"Use Guard and win.",moves:["guard"]},{id:"switch",title:"Fresh wings",description:"Switch dragons and win.",moves:["switch"]},{id:"tag",title:"Wingmates",description:"Use a Tag Strike and win.",moves:["tag"]}],[{id:"technique",title:"First spark",description:"Cast a technique and win.",moves:["technique"]},{id:"skill",title:"Signature style",description:"Use a signature attack and win.",moves:["skill"]},{id:"ultimate",title:"At full power",description:"Cast an ultimate and win.",moves:["ultimate"]}],[{id:"relay",title:"Pass the torch",description:"Use both a technique and a Tag Strike to win.",moves:["technique","tag"]},{id:"closing",title:"Closing flourish",description:"Make a signature or ultimate your winning move.",finish:["skill","ultimate"]},{id:"handoff",title:"Changing tides",description:"Switch dragons and use a signature attack to win.",moves:["switch","skill"]},{id:"safe",title:"Safe passage",description:"Use Guard and win with all three dragons alive.",moves:["guard"],survive:!0}]]},rb=10080*60*1e3,sb=Date.UTC(1970,0,5)});var xf=Ze(()=>{Bc()});var Z0,Lt,yf,Oc,zc=Ze(()=>{Z0={ember:[[71,44,48,58,23,66],[78,39,51,53,24,65],[80,36,51,52,23,64]],brook:[[76,43,59,53,33,64],[82,40,64,50,28,58],[85,41,63,54,30,57]],fern:[[77,43,53,55,30,63],[79,42,55,54,30,62],[83,42,56,53,30,60]],kite:[[79,48,63,53,35,58],[82,46,63,52,37,55],[87,47,68,50,36,54]],cinder:[[74,47,51,56,24,60],[78,48,54,55,22,60],[81,48,55,55,23,61]],opal:[[74,31,59,55,31,80],[79,36,60,56,29,77],[83,38,61,56,28,75]],thicket:[[77,43,52,55,28,69],[79,41,53,54,27,68],[80,39,54,53,27,72]],aurora:[[77,43,55,55,29,60],[80,35,57,53,27,64],[82,30,58,53,29,63]],star:[[71,41,50,54,34,74],[76,39,52,53,32,74],[77,35,54,54,33,73]],sunroot:[[72,42,52,57,24,76],[74,41,54,58,31,75],[78,40,57,58,31,76]],skytide:[[77,42,65,53,30,69],[81,42,66,51,33,73],[81,34,67,50,30,70]],jade:[[78,47,56,54,26,55],[81,44,56,54,28,55],[83,44,58,55,29,56]],puff:[[70,49,51,58,29,66],[78,44,53,56,26,64],[80,42,56,56,26,64]],sprig:[[75,43,55,56,29,49],[77,39,57,55,31,51],[80,40,58,54,30,48]],flint:[[72,43,54,54,30,54],[74,42,54,54,29,55],[78,41,56,54,29,54]],ribbon:[[80,49,64,55,33,54],[81,47,64,54,33,53],[85,46,64,53,32,56]],coral:[[75,41,57,54,30,62],[81,35,61,52,27,66],[83,38,61,52,28,63]],acorn:[[72,36,51,51,30,63],[77,36,53,52,29,65],[80,37,54,52,31,65]],candle:[[60,49,50,64,33,75],[68,44,53,60,33,73],[70,41,54,59,35,72]],squall:[[78,47,59,56,30,71],[80,44,59,55,29,73],[82,35,61,55,27,70]],glacier:[[76,46,53,55,29,66],[79,44,54,54,29,65],[84,41,55,53,29,64]],orchid:[[77,39,56,56,28,76],[81,34,58,55,28,73],[84,34,58,54,30,69]],comet:[[78,47,62,52,31,48],[80,45,62,52,29,47],[83,44,63,52,36,44]],eclipse:[[76,48,56,56,28,71],[78,44,56,55,27,70],[80,36,58,52,27,70]]},Lt=(n,e)=>Z0[n][e].map(t=>t/100),yf=["Common","Uncommon","Rare","Epic","Legendary"],Oc={ember:[0,"Cinder bars","Rosefire",-30,"#fff27a",...Lt("ember",1),4.7],brook:[0,"Tide pearls","Deepwater",34,"#aeffff",...Lt("brook",1),3.6],fern:[0,"Fern veins","Autumn",-46,"#ffef91",...Lt("fern",1),3.1],kite:[1,"Thunder forks","Volt blue",-56,"#fffb98",...Lt("kite",1),5.7],cinder:[1,"Forge plates","Brass",27,"#fff4b0",...Lt("cinder",1),3.3],opal:[2,"Lunar crescents","Orchid ice",66,"#ffe8ff",...Lt("opal",1),3.7,"Pearl orbit"],thicket:[2,"Blossom rings","Redwood",-32,"#ffadcc",...Lt("thicket",1),2.8,"Petal orbit"],aurora:[3,"Peacock eyes","Borealis",-97,"#87fffd",...Lt("aurora",1),4.2,"Aurora crest"],star:[4,"Solar flares","White flame",-43,"#ffffca",...Lt("star",1),4.9,"Solar crown"],sunroot:[1,"Sun petals","Wild lilac",-88,"#ffeffc",...Lt("sunroot",1),3.2],skytide:[3,"Cloud spirals","Dusk",53,"#fff5bb",...Lt("skytide",1),3.5,"Cloud crest"],jade:[4,"Crystal facets","Royal sapphire",60,"#ffe997",...Lt("jade",1),3.9,"Jade crown"],puff:[0,"Bubble rings","Raspberry mist",141,"#efffff",...Lt("puff",1),3.8],sprig:[0,"Vine curls","Maple blush",-112,"#f0ff92",...Lt("sprig",1),4.2],flint:[1,"Fault lines","Blue basalt",-152,"#ffca69",...Lt("flint",1),2.7],ribbon:[1,"Kite knots","Seafoam",-107,"#fff5ac",...Lt("ribbon",1),5.9],coral:[2,"Shell fans","Lagoon",-52,"#ffdbbe",...Lt("coral",1),3.9,"Reef orbit"],acorn:[2,"Oak scales","Mulberry",-68,"#d8ff8f",...Lt("acorn",1),2.6,"Amber orbit"],candle:[1,"Wax drops","Ice lantern",159,"#fff4af",...Lt("candle",1),4.6],squall:[2,"Gale chevrons","Rose thunder",91,"#fff575",...Lt("squall",1),3.4,"Voltage orbit"],glacier:[3,"Frost spires","Polar violet",72,"#dbffff",...Lt("glacier",1),2.9,"Rime crest"],orchid:[3,"Orchid masks","Sunset garden",-83,"#ffb4ef",...Lt("orchid",1),3.7,"Bloom crest"],comet:[4,"Meteor trails","Ghost fire",-153,"#ffe981",...Lt("comet",1),5.1,"Meteor crown"],eclipse:[4,"Moon sigils","Crimson dusk",105,"#ffe899",...Lt("eclipse",1),3.8,"Lunar crown"]}});var vf,kr,Eb,Cb,Rb,Lb,Bc=Ze(()=>{Fc();gf();xf();zc();vf=[["Nest",0,0],["Ember Den",30,0],["Tide Hall",35,1],["Root Grove",40,2],["Storm Spire",50,3],["Forge",60,4],["Watchtower",75,5]],kr={identity:Nc,dailyTeam:{ember:[106,22],brook:[112,20],fern:[126,18]},collection:{pageSize:8,families:[{id:"first",name:"First Flight",members:["ember","brook","fern","kite"],coins:30,food:12},{id:"roots",name:"Sunlit Roots",members:["ember","fern","sunroot"],coins:30,food:14},{id:"shallows",name:"Reed Pool",members:["brook","puff","sprig"],coins:40,food:16},{id:"forge",name:"Ember Forge",members:["cinder","flint","candle"],coins:55,food:20},{id:"gale",name:"Wind Riders",members:["kite","ribbon","squall","skytide"],coins:65,food:24},{id:"reef",name:"Crystal Reef",members:["opal","coral","jade"],coins:75,food:28},{id:"bloom",name:"Old Canopy",members:["thicket","acorn","orchid"],coins:75,food:28},{id:"polar",name:"Polar Night",members:["aurora","glacier","eclipse"],coins:90,food:32},{id:"stars",name:"Star Seekers",members:["star","comet","jade","eclipse"],coins:120,food:40}]},journey:{week:mf,levelXP:100,ranks:["Deckhand","Scout","Wayfinder","Cloud Rider","Navigator","Pathfinder","Sky Captain","Star Seeker","Windcaller","Windfarer"],chapters:[{title:"First Light",intro:"I\u2019m Mira. My compass went dark in the storm. Let\u2019s feed your crew and look for its first spark on Reed Beach.",tasks:[["beach","A spark in the sand","Win at Reed Beach.","wins",1,"map",40,20,0],["meal","A hungry friend","Feed any dragon one meal.","meals",1,"care",30,0,8],["farm","Roots in Tidehaven","Build a Farm on your island.","farms",1,"buildings",30,15,0]]},{title:"Ember Trail",intro:"That spark points inland. A warm den will keep our little ones safe while we search Ember Cave.",tasks:[["grow","Growing wings","Raise a dragon to level 2.","level",2,"care",30,0,12],["den","A roof for the crew","Build any elemental habitat.","dens",1,"buildings",30,25,0],["cave","Follow the embers","Clear the first three expeditions.","wins",3,"map",40,30,0]]},{title:"The Reef Bell",intro:"Hear that bell under the waves? Jadestream guards the second spark. Train at the Academy before taking on Mist Reef.",tasks:[["school","School on the shore","Build the Dragon Academy.","school",1,"buildings",30,20,0],["practice","A lesson in courage","Complete one Academy lesson.","lessons",1,"academy",40,0,16],["reef","Ring the bell","Defeat Jadestream at Mist Reef.","wins",4,"map",50,40,0]]},{title:"Through the Canopy",intro:"The compass points to a green flame. Claim Cinder Ridge and follow the old roots to Starflare\u2019s temple.",tasks:[["ridge","A wider horizon","Unlock Cinder Ridge.","ridge",1,"islands",40,35,0],["upgrade","Room to grow","Upgrade a building to level 2.","buildingLevel",2,"upgrade",40,0,18],["temple","The hidden flame","Defeat Starflare at Root Temple.","wins",8,"map",50,45,0]]},{title:"Northern Lights",intro:"We\u2019ve found a trail of stars above the trees. We need a strong flier to cross the clouds at Aurora Peak.",tasks:[["adult","A seasoned flier","Raise a dragon to level 12.","level",12,"care",40,0,24],["stars","Read the sky","Earn 18 campaign stars.","stars",18,"stars",50,40,0],["peak","Into Northsail","Reach and clear Aurora Peak.","wins",9,"map",50,50,0]]},{title:"The Last Beacon",intro:"One spark left. We\u2019ll need every lesson and the light from a hidden vault to guide Eclipsewing home.",tasks:[["scholar","All three arts","Clear all three Academy lessons.","lessons",3,"academy",50,0,30],["vault","Beyond the chart","Win any hidden trial.","trials",1,"trial",60,50,0],["beacon","Light the beacon","Win the Sky Guardian expedition.","wins",12,"map",70,60,0]]}],ending:"The compass shines again. Every dragon can follow its light home. Keep the helm, Keeper. The next chart is yours to draw.",side:[["pair","Two of a kind","Start a pair in the Nest.","pairs",1,"nest",30,15,0],["hatch","A little miracle","Hatch your first dragon.","hatched",1,"nest",40,0,20],["wild","Wild at heart","Hatch a Wild dragon.","wild",1,"wild",40,25,0],["friend","My favorite","Star a friend in the Sanctuary.","favorite",1,"sanctuary",20,0,8],["decor","Make it yours","Place a decoration.","decor",1,"decor",20,10,0],["twelve","A colorful crew","Discover 12 distinct species.","species",12,"book",50,35,0],["bay","The other shore","Unlock Petal Bay.","bay",1,"islands",50,45,0],["flock","Full flight","Raise three dragons to level 3.","flock",3,"care",50,0,25],["alltrials","Secrets of the isles","Win all three hidden trials.","trials",3,"trial",60,60,0]],honors:[["pilot","Reef Pilot","Win your first expedition.","wins",1,14,"#127e9b"],["bloom","Dawn Bloom","Reach Keeper level 2.","rank",2,10,"#bb4562"],["keeper","Nest Keeper","Hatch a dragon.","hatched",1,7,"#9254bc"],["sage","Academy Sage","Master all three lessons.","lessons",3,12,"#266cba"],["pioneer","Isle Pioneer","Reach Keeper level 5.","rank",5,0,"#149775"],["aurora","Aurora Rider","Reach Keeper level 7.","rank",7,2,"#ae5b2f"],["voyager","Sky Warden","Defeat Eclipsewing.","wins",12,8,"#813390"],["crown","Star Crown","Earn all 36 campaign stars.","stars",36,11,"#c98213"],["legend","Windfarer","Reach Keeper level 10.","rank",10,4,"#c43b28"],["elder","Dragon Elder","Raise a dragon to level 20.","level",20,9,"#008879"],["master","Eclipse Master","Complete all 12 Master expeditions.","master",12,3,"#534dba"],["zenith","Zenith","Earn all 36 Master stars.","masterStars",36,13,"#a95027"]]},genetics:{odds:{"00":[80,16,3,.9,.1],"01":[58,30,9,2.5,.5],"02":[30,40,25,4,1],"03":[20,35,30,12,3],"04":[10,25,35,22,8],11:[28,50,17,4,1],12:[14,40,35,9,2],13:[7,27,41,20,5],14:[3,17,37,33,10],22:[0,15,60,22,3],23:[0,9,41,42,8],24:[0,4,31,50,15],33:[0,0,20,65,15],34:[0,0,12,53,35],44:[0,0,5,35,60]},mutations:{"Alternate color":15,"Rare markings":8,"Special horns":5,"Unique wings":3,"Elemental aura":2,Albino:.5,Prismatic:.1},inheritancePoints:25,legendaryPoints:1,guaranteeAt:20,rewardStars:36,hpBonus:[0,2,4,6,8],atkBonus:[0,0,1,1,2],nicknameLimit:20},care:{beds:[1,2,3],secondHabitatWins:4,farmWins:[0,4,8],startFood:16,meals:4,serving:[4,6,8,10,12,14,16,18,21,24,27,30,34,38,42,46,50,54,60],yieldPercent:[100,125,150],crops:[{name:"Rubyberries",level:1,minutes:3,coins:0,food:8},{name:"Sungrain",level:2,minutes:10,coins:6,food:24},{name:"Moonplums",level:3,minutes:30,coins:15,food:48}]},land:{regions:[["Tidehaven",0,0,470,512],["Cinder Ridge",100,4,1250,276],["Petal Bay",180,8,1190,714]],millBonus:8,goods:[...vf.map((n,e)=>[...n,e===6?2:3,e===6?2:3,"Buildings",e]),["Market",25,0,3,2,"Buildings",9],["Windmill",55,2,3,3,"Buildings",16],["Dragon Fountain",30,1,2,2,"Decor",10],["Blossom Tree",15,0,2,2,"Decor",12],["Amethyst",20,2,2,2,"Decor",13],["Lantern",6,0,1,1,"Decor",14],["Garden Fence",8,0,2,1,"Decor",15],["Sun Guardian",120,8,3,3,"Decor",17],["Ancient Arch",45,3,3,2,"Decor",11],["Brush",10,0,2,2,"Obstacle",7],["Boulders",25,0,2,2,"Obstacle",8],["Ruins",50,0,2,2,"Obstacle",11],["Farm",25,0,3,3,"Buildings",18],["Dragon Academy",60,1,3,3,"Buildings",21]]},academy:{building:20,power:1,vitality:6,recovery:2,alternatives:{Fire:{technique:{name:"Smoke Screen",scale:1.02,weaken:.38,counters:1},skill:{name:"Phoenix Feather",scale:1.52,heal:19,expose:.18},ultimate:{name:"Forge Heart",scale:2.05,heal:26,weaken:.42,counters:2}},Water:{technique:{name:"Brine Fang",scale:1.2,expose:.12},skill:{name:"Riptide Spear",scale:1.83,expose:.27},ultimate:{name:"Tidal Lance",scale:2.49,expose:.32,refund:1}},Nature:{technique:{name:"Nectar Sip",scale:1.03,heal:12},skill:{name:"Snaring Vines",scale:1.48,freeze:!0},ultimate:{name:"Briar Storm",scale:2.36,burn:8,ticks:2,expose:.24}},Storm:{technique:{name:"Rain Charm",scale:1.04,heal:10},skill:{name:"Chain Spark",scale:1.56,burn:6,ticks:2,refund:1},ultimate:{name:"Thunder Ward",scale:2,freeze:!0,heal:19}}},student:{hp:100,atk:20},lessons:[{name:"Element Relay",objective:"Mark a rival, then trigger a combo with Tag Strike.",target:4,minTurns:4,hp:220,atk:10,focus:0},{name:"Break the Cage",objective:"Stop Briar Cage with your signature.",target:2,minTurns:2,hp:360,atk:14,focus:1},{name:"Final Blow",objective:"Knock out the rival with a direct ultimate.",target:5,minTurns:4,hp:80,atk:24,focus:0}]},phaseMs:1800*1e3,removal:{Kratt:10,Stein:25},plots:vf,buildStep:35,buildMax:3,hpBuff:6,atkBuff:2,shotMs:350,specialMs:590,powerInterval:3,powerScale:1.3,perfectFocus:2,duelHp:100,duelAtk:24,duelLimit:60,duelPoll:2200,growth:[1,5,12],evolutionMs:3e3,maxLevel:20,progression:{version:3,legacy:[1,5,8,12,15],firstFood:[8,12,20,36,42,52,66,86,88,100,116,156],replayFood:[12,14,16,20,22,24,26,30,32,36,40,48],suggested:[1,1,2,3,3,4,5,6,6,7,8,9],masterFirstCoins:120,masterReplayCoins:60,masterStarCoins:30,goals:{tag:"Use Tag Strike twice",guard:"Land a Perfect Guard",signature:"Cast two signatures",technique:"Use a technique",relay:"Switch the lead twice",ultimate:"Cast an ultimate",break:"Interrupt the guardian",survive:"Keep all three alive"}},mastery:{ranks:3,pointLevels:[2,7,12,15,20],fang:{title:"Sunfang",atk:2,threshold:.5,hunt:1.15,koFocus:1},scale:{title:"Tideguard",hp:12,bonusHeal:6,surviveHp:1},wing:{title:"Stormwing",startFocus:1,entryScale:.75,share:1}},advantageous:1.45,disadvantaged:.76,guardReduction:.42,guardHeal:8,precision:{sweepMs:1500,good:1.1,perfect:1.22,goodRadius:.17,perfectRadius:.075,centers:[.58,.71,.48,.63],feedbackMs:510},signatures:{ember:{kind:"Burning",burn:7,ticks:2},brook:{kind:"Frozen",freeze:!0},fern:{kind:"Mend",heal:20},kite:{kind:"Exposed",expose:.45},cinder:{kind:"Burning",burn:5,ticks:2,heal:7},opal:{kind:"Weakened",weaken:.3,counters:2,heal:6},thicket:{kind:"Weakened",weaken:.5,counters:2},aurora:{kind:"Exposed",expose:.25,refund:1},star:{kind:"Burning",burn:6,ticks:3},sunroot:{kind:"Mend",heal:14,refund:1},skytide:{kind:"Weakened",weaken:.35,counters:2,expose:.2},jade:{kind:"Frozen",freeze:!0,heal:6},puff:{kind:"Weakened",weaken:.65,counters:1,refund:1},sprig:{kind:"Mend",heal:12,expose:.3},flint:{kind:"Exposed",expose:.35,burn:6,ticks:1},ribbon:{kind:"Exposed",expose:.55},coral:{kind:"Mend",heal:24},acorn:{kind:"Weakened",weaken:.45,counters:1,heal:14},candle:{kind:"Burning",burn:9,ticks:1,refund:1},squall:{kind:"Weakened",weaken:.35,counters:3},glacier:{kind:"Frozen",freeze:!0,expose:.15},orchid:{kind:"Mend",heal:10,weaken:.25,counters:3},comet:{kind:"Burning",burn:12,ticks:1,expose:.25},eclipse:{kind:"Exposed",expose:.35,weaken:.5,counters:1}},abilities:{techniqueCost:1,ultimateCost:3,ultimateMs:820,techniques:{ember:{name:"Cinder Fang",scale:1.14,expose:.2},brook:{name:"Foam Guard",scale:1.06,weaken:.35,counters:1},fern:{name:"Briar Snare",scale:1.12,weaken:.25,counters:1},kite:{name:"Arc Needle",scale:1.1,burn:6,ticks:1},cinder:{name:"Copper Bash",scale:1.08,weaken:.3,counters:1},opal:{name:"Pearl Lance",scale:1.08,expose:.25},thicket:{name:"Thorn Toss",scale:1.16,expose:.15},aurora:{name:"Dawn Wind",scale:1.08,heal:9},star:{name:"Flare Lens",scale:1.04,expose:.28},sunroot:{name:"Solar Seed",scale:1.06,burn:4,ticks:2},skytide:{name:"Sail Cutter",scale:1.18,expose:.14},jade:{name:"Jade Coil",scale:1.12,weaken:.2,counters:2},puff:{name:"Dew Drop",scale:1.04,heal:12},sprig:{name:"Root Hook",scale:1.1,weaken:.3,counters:1},flint:{name:"Magma Bite",scale:1.12,burn:5,ticks:1},ribbon:{name:"Silk Current",scale:1.06,weaken:.22,counters:2},coral:{name:"Shell Echo",scale:1.1,expose:.23},acorn:{name:"Oak Spur",scale:1.08,expose:.24},candle:{name:"Lantern Kiss",scale:1.07,heal:10},squall:{name:"Wind Shear",scale:1.06,expose:.27},glacier:{name:"Ice Mirror",scale:1.1,heal:8},orchid:{name:"Petal Dart",scale:1.16,expose:.18},comet:{name:"Tail Sweep",scale:1.12,weaken:.27,counters:1},eclipse:{name:"Night Spark",scale:1.08,burn:5,ticks:2}},ultimates:{ember:{name:"Crown of Embers",scale:2.35,burn:10,ticks:2,expose:.2},brook:{name:"Winter Tide",scale:2.08,freeze:!0,heal:14},fern:{name:"Heart of the Grove",scale:2.12,heal:30,weaken:.35,counters:2},kite:{name:"Forked Horizon",scale:2.4,expose:.5,refund:1},cinder:{name:"Molten Aegis",scale:2.22,burn:8,ticks:2,weaken:.45,counters:1},opal:{name:"Moonlit Abyss",scale:2.2,weaken:.55,counters:2,heal:15},thicket:{name:"Ancient Grasp",scale:2.04,freeze:!0,expose:.38},aurora:{name:"Polar Tempest",scale:2.28,expose:.35,heal:18},star:{name:"Supernova",scale:2.48,burn:12,ticks:1,refund:1},sunroot:{name:"Solstice Bloom",scale:2.26,heal:25,refund:1},skytide:{name:"Eye of the Storm",scale:2.14,freeze:!0,expose:.28},jade:{name:"Emerald Maelstrom",scale:2.1,freeze:!0,weaken:.3,counters:2},puff:{name:"Fogbound Sea",scale:2.16,weaken:.6,counters:2,refund:1},sprig:{name:"Bramble Rush",scale:2.32,heal:16,expose:.34},flint:{name:"Caldera Crash",scale:2.36,expose:.4,burn:7,ticks:2},ribbon:{name:"Tempest Waltz",scale:2.3,expose:.6,weaken:.28,counters:1},coral:{name:"Song of the Deep",scale:2.06,heal:36,expose:.25},acorn:{name:"Ironwood Oath",scale:2.14,heal:24,weaken:.45,counters:2},candle:{name:"Everflame",scale:2.2,burn:9,ticks:3,heal:12},squall:{name:"Hurricane Fang",scale:2.34,weaken:.45,counters:2,refund:1},glacier:{name:"Absolute Zero",scale:2.02,freeze:!0,refund:1},orchid:{name:"Garden of Dreams",scale:2.08,freeze:!0,heal:15},comet:{name:"Orbital Blaze",scale:2.55,burn:10,ticks:1,expose:.16},eclipse:{name:"Total Eclipse",scale:2.24,expose:.5,weaken:.4,counters:2}},combos:{FireWater:{name:"Steam Burst",bonus:18},FireNature:{name:"Wildfire",burn:10,ticks:2},FireStorm:{name:"Thunderclap",expose:.55},NatureWater:{name:"Bloom",heal:24},StormWater:{name:"Static Surge",weaken:.5,counters:2},NatureStorm:{name:"Tailwind",refund:1,heal:8}}},tag:{bannerMs:500,cost:1,opener:.55,finisher:.85,knockoutFocus:1},focusMax:3,skillCost:2,skillMultiplier:1.72,switchReduction:.78,victoryBase:40,firstClearBonus:40,medalReward:20,scoreBase:1e3,scorePerTurn:22,scorePerHp:3,maxTurns:70,elements:["Fire","Water","Nature","Storm"],strong:{Fire:"Nature",Nature:"Storm",Storm:"Water",Water:"Fire"},dragons:[{id:"ember",name:"Embertail",element:"Fire",skill:"Solar Burst",color:"#ee8254",accent:"#ffcf6d",unlock:0,form:0},{id:"brook",name:"Reedwing",element:"Water",skill:"Tidal Wave",color:"#55beca",accent:"#a7f5e9",unlock:0,form:1},{id:"fern",name:"Mossback",element:"Nature",skill:"Primal Force",color:"#80b56a",accent:"#dbec9b",unlock:0,form:2},{id:"kite",name:"Galespark",element:"Storm",skill:"Thunder Trail",color:"#a89ce5",accent:"#ecdeff",unlock:1,form:3},{id:"cinder",name:"Copperhide",element:"Fire",skill:"Flame Crown",color:"#c56751",accent:"#ffd083",unlock:3,form:2},{id:"opal",name:"Pearlfin",element:"Water",skill:"Moon Current",color:"#668cd6",accent:"#d2f8ff",unlock:5,form:3},{id:"thicket",name:"Barkhorn",element:"Nature",skill:"Giant Root",color:"#557e62",accent:"#c8f3a1",unlock:7,form:0},{id:"aurora",name:"Northsail",element:"Storm",skill:"Sky Rift",color:"#9775c8",accent:"#ffb9ec",unlock:9,form:1},{id:"star",name:"Starflare",element:"Fire",skill:"Starfall",color:"#ef9c6a",accent:"#fff5ba",unlock:12,form:3},{id:"sunroot",name:"Sunroot",element:"Nature",skill:"Sun Bloom",color:"#dbab67",accent:"#edecaa",unlock:0,form:2,recipe:["ember","fern"]},{id:"skytide",name:"Skytide",element:"Storm",skill:"Cloudburst",color:"#78b7d6",accent:"#e0c6ff",unlock:6,form:1,recipe:["brook","kite"]},{id:"jade",name:"Jadestream",element:"Water",skill:"Jade Flood",color:"#53bca0",accent:"#d8ffbb",unlock:10,form:0,recipe:["fern","opal"]},{id:"puff",name:"Mistpuff",element:"Water",skill:"Bubble Barrage",color:"#62cdc9",accent:"#d0ffff",unlock:0,form:1,recipe:["ember","brook"],lore:"Mistpuff carries fresh rain in its cheeks and sneezes tiny clouds when startled."},{id:"sprig",name:"Sprigstep",element:"Nature",skill:"Briar Leap",color:"#70cb9a",accent:"#dcffab",unlock:1,form:2,recipe:["brook","fern"],lore:"A trail of curled ferns marks every shortcut Sprigstep takes through the woods."},{id:"flint",name:"Flintjaw",element:"Fire",skill:"Basalt Break",color:"#e57848",accent:"#ffba6a",unlock:3,form:0,recipe:["ember","cinder"],lore:"Flintjaw taps its heavy tail against the cliffs to hear where the lava runs."},{id:"ribbon",name:"Ribbonbolt",element:"Storm",skill:"Static Spiral",color:"#b98ee4",accent:"#ffe7ff",unlock:2,form:3,recipe:["ember","kite"],lore:"Sailors watch its fluttering horns to spot a change of wind before the sails turn."},{id:"coral",name:"Coralbell",element:"Water",skill:"Reef Chime",color:"#5f8cdb",accent:"#ffaea7",unlock:5,form:1,recipe:["brook","opal"],lore:"The shell on its tail rings at low tide to guide stranded reef fish home."},{id:"acorn",name:"Acornshield",element:"Nature",skill:"Oakwall Roll",color:"#ab6939",accent:"#cded75",unlock:7,form:2,recipe:["fern","thicket"],lore:"Acornshield curls around fallen seeds until their first roots take hold."},{id:"candle",name:"Candlewick",element:"Fire",skill:"Wick Flare",color:"#eaa447",accent:"#fff1bc",unlock:4,form:0,recipe:["cinder","fern"],lore:"On foggy nights Candlewick perches on the pier and lights the last boat in."},{id:"squall",name:"Squallfin",element:"Storm",skill:"Gale Sweep",color:"#6168ba",accent:"#fff382",unlock:6,form:3,recipe:["kite","cinder"],lore:"One sweep of its fins parts a rainstorm just long enough for the gulls to pass."},{id:"glacier",name:"Glacierune",element:"Water",skill:"Crystal Surge",color:"#85bde5",accent:"#e3ffff",unlock:9,form:1,recipe:["opal","aurora"],lore:"Each winter a new blue line freezes into its crest, recording the coldest night."},{id:"orchid",name:"Orchidveil",element:"Nature",skill:"Petal Veil",color:"#53b897",accent:"#ff9dde",unlock:8,form:2,recipe:["thicket","opal"],lore:"When its frill opens at dusk, moths gather to dance in the perfumed air."},{id:"comet",name:"Cometmane",element:"Fire",skill:"Meteor Pounce",color:"#ed5355",accent:"#ffe88b",unlock:12,form:0,recipe:["star","cinder"],lore:"Its fiery mane sheds gold sparks that drift over Tidehaven like a shower of stars."},{id:"eclipse",name:"Eclipsewing",element:"Storm",skill:"Midnight Arc",color:"#625faa",accent:"#ffdd76",unlock:11,form:3,recipe:["aurora","kite"],lore:"At midnight it stretches its wings across the bay and traces lost constellations."}].map(n=>({...n,...Uc(n.id)})),atlas:{starsToReveal:6,trialFood:30,miniHp:12,miniAtk:2,bossHp:24,bossAtk:3,ward:.65,rootGuard:.8,stormFury:1.18},encounters:{threshold:.7,repeat:3,expose:.25,surgeMs:650,guardians:{ward:{name:"Riptide",window:1,scale:1.45,drain:1,hint:"Guard",element:"Water"},root:{name:"Briar Cage",window:2,scale:1.35,restore:10,hint:"Skill or Tag on Starflare",element:"Nature"},fury:{name:"Nightfall",window:1,scale:1.55,hint:"Switch or Tag",element:"Storm"}}},trials:[{name:"Sunken Vault",region:"Tidehaven",foes:["coral","puff","skytide"],hp:98,atk:24,target:15,boss:2,trial:0,coins:100},{name:"Thorn Maze",region:"Mosscrest",foes:["acorn","sunroot","orchid"],hp:175,atk:34,target:20,boss:2,trial:1,coins:160},{name:"Midnight Rift",region:"Northsail",foes:["glacier","squall","comet"],hp:245,atk:45,target:25,boss:2,trial:2,coins:220}],masterStages:[["Glasswater","puff sprig flint",218,43,22,10,60,156,"tag"],["Thunder Bay","aurora ribbon coral",226,45,23,10,66,182,"guard"],["Ashen Keep","candle jade cinder",231,46,25,11,72,208,"signature","mini"],["Tidal Crown","opal comet jade",250,47,24,12,80,234,"break","ward"],["Thornwatch","orchid acorn kite",256,49,25,12,86,254,"technique"],["Moon Garden","coral ember thicket",268,50,26,13,94,280,"relay"],["Blazing Grove","sunroot squall glacier",279,51,27,14,100,304,"ultimate","mini"],["Solar Thorn","ribbon opal star",290,52,27,15,108,336,"break","root"],["Frostline","glacier sprig squall",298,53,27,15,116,358,"signature"],["Falling Stars","star comet candle",300,55,26,16,124,390,"survive"],["Storm Citadel","skytide fern aurora",314,57,29,17,132,414,"tag","mini"],["Last Eclipse","jade star eclipse",326,59,30,18,148,480,"break","fury"]].map(([n,e,t,i,r,s,o,a,c,l],u)=>({name:n,foes:e.split(" "),hp:t,atk:i,target:r,level:s,food:o,firstFood:a,goal:c,master:u,region:["Tidehaven","Mosscrest","Northsail"][Math.floor(u/4)],...l?{trait:l,boss:2}:{}})),stages:[{name:"Reed Beach",region:"Tidehaven",foes:["brook","fern","ember"],hp:25,atk:15,target:7},{name:"Wind Pass",region:"Tidehaven",foes:["kite","fern","puff"],hp:53,atk:16,target:12},{name:"Ember Cave",boss:2,trait:"mini",region:"Tidehaven",foes:["ember","fern","flint"],hp:68,atk:21,target:13},{name:"Mist Reef",boss:2,trait:"ward",region:"Tidehaven",foes:["brook","kite","jade"],hp:86,atk:25,target:16},{name:"Verdant Ridge",region:"Mosscrest",foes:["fern","cinder","ribbon"],hp:102,atk:26,target:17},{name:"Pearl Strait",region:"Mosscrest",foes:["opal","kite","ember"],hp:123,atk:28,target:19},{name:"Scorched Woods",boss:2,trait:"mini",region:"Mosscrest",foes:["cinder","thicket","brook"],hp:144,atk:31,target:20},{name:"Root Temple",boss:2,trait:"root",region:"Mosscrest",foes:["thicket","fern","star"],hp:166,atk:34,target:22},{name:"Aurora Peak",region:"Northsail",foes:["aurora","kite","cinder"],hp:178,atk:36,target:22},{name:"Moon Lake",region:"Northsail",foes:["opal","aurora","thicket"],hp:197,atk:39,target:24},{name:"Stargate",boss:2,trait:"mini",region:"Northsail",foes:["star","opal","cinder"],hp:218,atk:43,target:25},{name:"Sky Guardian",boss:2,trait:"fury",region:"Northsail",foes:["thicket","aurora","eclipse"],hp:241,atk:46,target:27}]},Eb=kr.genetics,Cb=kr.mastery,Rb=kr.abilities,Lb=kr.academy});var Vc,Q0,_f,Ti,Ke,Hc=Ze(()=>{Bc();zc();Fc();Vc=Object.freeze([...yf]),Q0={voltclaw:["Voltclaw",0,"Assassin","Forked Spark","Live Current","The first hit deals 12% more damage."],ashdrift:["Ashdrift",0,"Controller","Drifting Haze","Soft Landing","Reduce the first hit taken by 10%."],cinderwing:["Cinderwing",1,"Bruiser","Coal Fan","Afterburn","A successful spell leaves a 4 HP burn for two turns."],duskfire:["Duskfire",2,"Mage","Black Flame","Last Light","Spells deal 18% more damage against a burning target."],nightveil:["Nightveil",0,"Controller","Ghostlight","Cold Shadow","Reduce incoming spell damage by 10%."],wraith:["Wraith",3,"Controller","Veil of Mists","Fade Away","The first strike below half health deals 40% less damage."],sunburst:["Sunburst",2,"Mage","Arc Flash","Solar Flare","A full focus bar boosts spell damage by 18%."],tempest:["Tempest",2,"Controller","Charged Cloud","Static Fog","A marked rival deals 18% less damage."],nightbolt:["Nightbolt",3,"Assassin","Silent Bolt","Night Hunt","Deal 24% more damage to a rival below half health."],brine:["Brinespark",1,"Healer","Salt Surge","Conductivity","When a spell lands, restore 8 HP to the weakest ally."],briar:["Briarthorn",2,"Tank","Thorn Ward","Backlash","Reflect 8 HP on the first direct hit each turn."],umbra:["Umbracrown",4,"Mage","Total Eclipse","Crown of Dusk","Spells against marked foes deal 25% more damage and restore 12 HP."],dew:["Dewdrop",0,"Healer","Dew Kiss","First Sip","The first heal on a wounded ally restores 5 extra HP."],soot:["Sootpaw",0,"Bruiser","Cinder Swipe","Warm Pads","Striking a burning rival restores 4 HP."],thimble:["Thimblethorn",1,"Tank","Burr Wall","Snag","The first rival to strike this dragon loses 6 HP."],glass:["Glasswing",1,"Assassin","Prism Cut","Fine Edge","Strikes deal 15% more damage to rivals at full HP."],nettle:["Nettlespark",1,"Bruiser","Stinging Lash","Static Barbs","After taking a spell hit, the next strike deals 9 extra damage."],moth:["Sunmoth",2,"Mage","Lantern Dust","Sunspots","Spells against marked rivals restore 10 focus."],bell:["Bellfrost",2,"Healer","Chime of Ice","Clear Note","Healing a marked ally also removes the mark."],hook:["Galehook",2,"Assassin","Scythe Dive","Crosswind","The first strike after switching in deals 20% more damage."],fox:["Foxfire",2,"Controller","Phantom Trail","Decoy","The first time a rival marks this dragon, that rival is also marked."],amber:["Amberkeep",3,"Tank","Resin Guard","Hardening","Each hit taken reduces the next hit by 5%, up to 20%. Switching out resets the reduction."],lace:["Moonlace",3,"Healer","Silver Thread","Moon Pool","Healing another dragon also restores 12 HP to Moonlace."],rime:["Rimefang",3,"Bruiser","Hail Bite","Cold Snap","The first strike below half HP deals 24 extra damage."],dawn:["Dawnchorus",4,"Healer","Morning Song","First Light","Once per battle, when an ally falls below half HP and survives, restore 25 HP to that ally."],solstice:["Solstice",4,"Tank","Sunwheel","Longest Day","Once per battle, a hit that would knock out Solstice leaves it at 1 HP."]},_f=[["ember","Fire",106,"","Banked heat","Attack","One of the two flame keepers in your first nest."],["brook","Water",103,"","River sense","HP","A spring healer in your first nest."],["fern","Nature",110,"","Thick hide","HP","A guardian from the first grove in your nest."],["voltclaw","Electric",108,"","Quick paws","Attack","The striped hunter in your first nest."],["ashdrift","Smoke",104,"ember brook","Soft wings","HP","Cool a flame with river water. Catch the smoke before it clears."],["cinderwing","Fire Smoke",133,"ember ember","Hot ash","Attack","Bring together two different Embertails. One flame smoulders inside the other."],["duskfire","Fire Dark",159,"ember cinderwing","Night sight","Attack","Return the smoky flame to a pure flame. The embers turn black."],["nightveil","Dark",111,"ashdrift duskfire","Silent flight","Attack","Let pure smoke smother the last light in a black flame."],["wraith","Smoke Dark",198,"ashdrift nightveil","Mist walker","HP","Give the drifting smoke a shadow of its own."],["sunburst","Fire Electric",163,"ember voltclaw","Superheated","Attack","Send a striped hunter\u2019s spark through a living flame."],["tempest","Smoke Electric",155,"ashdrift voltclaw","Cloud runner","Attack","Charge a cloud of pure smoke with the striped hunter."],["nightbolt","Dark Electric",202,"nightveil voltclaw","Silent strike","Attack","Send a spark through the blue ghost flame of the night."],["brine","Water Electric",129,"brook voltclaw","Salt scales","HP","A river healer and a striped hunter cross paths in the surf."],["briar","Nature Dark",166,"fern nightveil","Barbed hide","HP","Grow thorns where the forest meets the blue ghost flame."],["umbra","Dark Smoke Electric",248,"wraith nightbolt","Eclipse bearer","Attack","Bind the ghost of the mist to the lightning that hunts after dusk."],["kite","Storm",131,"brook tempest","Tailwind","Attack","Rain falls when a river meets a charged cloud. Follow the wind."],["cinder","Fire Earth",139,"ember ashdrift","Copper scales","HP","Temper glowing ash in the heat of an Embertail."],["opal","Water Light",161,"brook brine","Pearl scales","HP","Let a river healer wash the salt from a charged pearl."],["thicket","Nature Earth",165,"fern sunroot","Rooted","HP","Return the sun-warmed roots to the first grove to grow a horned oak."],["aurora","Storm Light",207,"kite opal","Polar wind","Attack","Carry the light of a pearl into a thundercloud."],["star","Fire Light",246,"sunburst aurora","Starlight","Attack","Bring the sun\u2019s electric flare to the northern lights."],["sunroot","Nature Fire",134,"ember fern","Sun fed","HP","Warm the forest guardian with a little living fire."],["skytide","Water Storm",194,"brook kite","Rain caller","HP","Lift river water on the wings of a storm."],["jade","Water Nature",242,"brook orchid","Jade scales","HP","Bathe the dusk orchid in the first river until its scales turn to jade."],["puff","Water Smoke",105,"brook ashdrift","Bubble breath","Attack","Send smoke back over the river until it becomes a fine mist."],["sprig","Nature Water",108,"brook fern","Spring step","Attack","Water the first grove to wake its smallest sprout."],["flint","Earth Fire",137,"ember cinder","Basalt hide","HP","Heat the copper guardian in a pure flame until the rocks split."],["ribbon","Storm Fire",132,"ember kite","Wind dancer","Attack","Let the storm catch a flame and pull it into a ribbon."],["coral","Water Light",158,"brook opal","Reef call","HP","A river healer can make a moon pearl ring like a bell."],["acorn","Nature Earth",164,"fern thicket","Oak plates","HP","Bring the horned oak back to its first grove for shelter."],["candle","Fire Nature",130,"cinder fern","Wax coat","HP","A copper spark and leaves can keep a tiny flame alive."],["squall","Storm Earth",168,"kite cinder","Gust rider","Attack","Let a storm catch the edge of a copper shell."],["glacier","Ice Light",199,"opal aurora","Glacial shell","HP","Chill a moon pearl under the northern lights."],["orchid","Nature Light",201,"thicket opal","Night bloom","HP","A horned tree flowers when a moon pearl opens."],["comet","Fire Earth Light",252,"star cinder","Meteor core","Attack","Wrap a burning star in copper and cast it across the sky."],["eclipse","Storm Dark Light",255,"aurora kite","Night sky","HP","Fold the northern lights back into their first storm."],["dew","Water Nature",103,"sprig puff","Morning mist","HP","Catch a bead of river mist on the smallest sprout."],["soot","Fire Smoke",110,"candle ashdrift","Coal paws","Attack","Blow a soft cloud of ash over a tiny candle flame."],["thimble","Nature Earth",135,"acorn sprig","Burr shell","HP","Tuck a sprout under the round shield of an acorn."],["glass","Ice Earth",138,"flint glacier","Obsidian edge","Attack","Strike a flint against a glacier to cut a wing of glass."],["nettle","Nature Electric",131,"briar voltclaw","Prickly vines","Attack","Send the striped hunter\u2019s spark down a thorny briar."],["moth","Light Nature",157,"dew candle","Sun dust","Attack","A dewdrop catches a candle\u2019s glow. Something stirs in the leaves."],["bell","Water Ice",160,"coral glass","Frozen chime","HP","Ring a coral bell with the edge of a glass wing."],["hook","Storm Fire",166,"ribbon squall","Hooked tail","Attack","Let a squall curl a bright ribbon into a hook."],["fox","Smoke Dark",162,"soot nightveil","False trail","HP","Follow sooty paw prints into the night veil. Three lights lead you astray."],["amber","Earth Nature Electric",204,"thimble nettle","Amber plates","HP","Seal a stinging nettle in the resin of a thimble-shaped burr."],["lace","Light Dark",196,"moth fox","Silk mantle","HP","Guide a sunlit moth towards the fox\u2019s three ghost lights."],["rime","Ice Storm",206,"bell hook","Frost bite","Attack","Swing a frozen bell from the hook of a gale. Listen for the crack of hail."],["dawn","Nature Light",244,"lace amber","Song feathers","HP","Drape moonlit lace over an amber keep. The first note wakes the forest."],["solstice","Ice Light Storm",254,"dawn rime","Sun disc","HP","Let the dawn chorus reach the fangs of winter. The sun holds still above the ice."]],Ti=Object.freeze(_f.map(n=>n[0])),Ke=Object.freeze(Object.fromEntries(_f.map(([n,e,t,i,r,s,o],a)=>{let c=kr.dragons.find(b=>b.id===n),[l,u,h,d,p,x]=c?[c.name,Oc[n][0],c.role,c.skill,c.passive.name,pf(n)]:Q0[n],y=Object.freeze(i?i.split(" "):[]),m=Object.freeze(e.split(" ")),f={Tank:.69,Bruiser:.57,Controller:.53,Mage:.41,Healer:.54,Assassin:.35}[h],w=(u+1)*(s==="HP"?4:1),v=Math.round(2*t*f)+(s==="HP"?w:0),g=Math.round(t*(1-f)/2)+(s==="Attack"?w:0);return[n,Object.freeze({id:n,no:a+1,name:l,tier:u,rarity:Vc[u],elements:m,role:h,skill:d,trait:r,traitStat:s,traitBonus:w,passive:p,effect:x,power:t,hp:v,attack:g,parents:y,hint:o})]})))});var ps=Ze(()=>{Hc()});function Y0(n,e){return!go.has(n)||!go.has(e)?null:Gc.get(Mf(n,e))??null}function J0(){return{version:2,roster:Wc.map((e,t)=>({id:t+1,species:e,parents:[],generation:0}))}}function bf(n,e){if(!Number.isSafeInteger(e)||e<1||e>n.roster.length)return null;let t=n.roster[e-1];return t?.id!==e||!go.has(t.species)||!Number.isSafeInteger(t.generation)||t.generation<0?null:t}function $0(n,e,t){if(!Sf(n)||e===t)return null;let i=bf(n,e),r=bf(n,t);if(!i||!r)return null;let s=Y0(i.species,r.species);return s?{id:n.roster.length+1,species:s,parents:[Math.min(e,t),Math.max(e,t)],generation:1+Math.max(i.generation,r.generation)}:null}function wf(n){let e=J0();try{let t=typeof n=="string"?JSON.parse(n):n;if(!Sf(t))return e;for(let i of e.roster){let r=t.roster[i.id-1];if(r?.id!==i.id||r.species!==i.species||!Array.isArray(r.parents)||r.parents.length)return e}for(let i=Wc.length;i<t.roster.length;i++){let r=t.roster[i];if(r?.id!==i+1||!Array.isArray(r.parents)||r.parents.length!==2)break;let s=$0(e,r.parents[0],r.parents[1]);if(!s||r.species!==s.species)break;e.roster.push(s)}}catch{}return e}var Wc,go,Mf,Gc,Sf,Tf=Ze(()=>{Hc();Wc=["ember","ember","brook","fern","voltclaw"],go=new Set(Ti),Mf=(n,e)=>JSON.stringify(n<e?[n,e]:[e,n]),Gc=new Map;for(let n of Ti){let{parents:e}=Ke[n];if(!e.length)continue;let[t,i]=e,r=Mf(t,i);if(e.length!==2||!go.has(t)||!go.has(i)||Gc.has(r))throw new Error("Invalid or duplicate family recipe for "+n);Gc.set(r,n)}Sf=n=>n?.version===2&&Array.isArray(n.roster)&&n.roster.length>=Wc.length});var Af=Ze(()=>{Tf()});function Ef(n,e){if(n.physical)return 1;let t=Ke[e.id].elements,i=n.element,r=t.some(o=>ga[i]?.includes(o)),s=t.some(o=>o===i||ga[o]?.includes(i));return r===s?1:r?Xc:qc}function xa(n,e){if(!n?.hp)return!1;if(!e)return!0;let t=Ke[n.id].elements;return(!e.only||t.some(i=>e.only.includes(i)))&&!t.some(i=>e.except?.includes(i))}function Cf(n,e,t){if(!t)return[];let i=n.map((r,s)=>s).filter(r=>r!==e&&xa(n[r],t.filter));return t.mode==="weakest"?i.sort((r,s)=>n[r].hp-n[s].hp).slice(0,1):i}var Xc,qc,ga,Zc=Ze(()=>{ps();Xc=1.45,qc=.76,ga=Object.freeze({Fire:["Nature"],Nature:["Electric"],Electric:["Water","Dark"],Water:["Fire"],Dark:["Smoke"],Smoke:["Nature"]})});var K0,Qc,Rf=Ze(()=>{K0={ember:{name:"Inferno",badge:"Inferno",element:"Fire",power:.94,ignite:7,kindle:18,hint:"Burning? +18 base",desc:"Add 18 base damage if already burning. Burn for 7 HP twice."},brook:{name:"Healing Rain",badge:"Rain",element:"Water",ally:!0,heal:26,splashHeal:6,veil:45,hint:"Heal team \xB7 45% Veil",desc:"Heal one ally for 26 and the others for 6. Give the target 45% Veil. Cleanse all burns, poison, Haze and Freeze. Your healing passive also triggers."},fern:{name:"Thorn Armor",badge:"Thorns",element:"Nature",ally:!0,ward:65,thorns:22,hint:"Block 65% \xB7 Return 22",desc:"Guard one ally against 65% of the next direct hit. Return 22 HP of damage to the attacker when hit."},voltclaw:{name:"Storm Cage",badge:"Stun",element:"Electric",power:.65,interrupt:!0,hint:"Stop the next attack",desc:"Stun the announced attacker to cancel its move. Against another rival, drain one focus instead."},ashdrift:{name:"Venom Cloud",badge:"Venom",element:"Smoke",power:.74,poison:9,hint:"Poison \xB7 9 HP \xD7 3",desc:"Poison a rival for 9 HP after each of its team\u2019s next three actions. Poison stacks with Burn."},cinderwing:{name:"Ember Slash",badge:"Slash",element:"Fire",power:.84,spread:{mode:"all",scale:.31},hint:"Cleave \xB7 Burn all hits",desc:"Cleave the whole enemy team. Each side hit uses 31% of attack. Each hit leaves a burn."},duskfire:{name:"Detonate",badge:"Burst",element:"Fire",power:1.03,detonate:18,hint:"Spend Burn or Poison",desc:"Consume all remaining Burn and Poison on one target. Add 18 plus their remaining damage to the base hit."},nightveil:{name:"Shadow Step",badge:"Step",element:"Dark",power:1.18,pierce:!0,hint:"Pierce all shields",desc:"Slip past Ward, Veil and Thorns. Strip all three before striking. Dodge can still evade it."},wraith:{name:"Frostbite",badge:"Frost",element:"Smoke",power:.91,freeze:!0,hint:"Next hit +40%",desc:"Freeze a rival. The next direct hit breaks the ice and deals 40% more damage, even from another dragon."},nightbolt:{name:"Storm Reap",badge:"Reap",element:"Electric",power:1.09,harvest:!0,hint:"KO \xB7 +1 team focus",desc:"A knockout gives each survivor on your team one focus. Your finisher passive applies below half HP."},umbra:{name:"Soul Tide",badge:"Drain",element:"Dark",power:.81,spread:{mode:"all",scale:.25},leech:7,hint:"Drain up to 7 per hit",desc:"Strike all rivals and drain up to 7 HP per foe hit. Each side hit uses 25% of attack."}},Qc=Object.freeze(Object.fromEntries(Object.entries(K0).map(([n,e])=>(e.spread&&Object.freeze(e.spread),[n,Object.freeze({...e,cost:1,cooldown:2})]))))});function qt(n){if(!Yn.includes(n))throw new RangeError("Unknown arena species");return va[n]}function Pf(n){let{hp:e,attack:t}=qt(n);return{id:n,hp:e,max:e,attack:t,focus:1,mark:null,markBy:null,burn:0,ticks:0,haze:!1,ward:0,veil:0,dodge:!1,struck:!1,hit:!1,faded:!1,cooldown:0,freeze:!1,poison:0,poisonTicks:0,thorns:0}}function _a(n=["ember","brook","voltclaw"],e=0,t=ci[e]?.foes){if(!Number.isInteger(e)||!ci[e])throw new RangeError("Unknown arena");if(!Array.isArray(n)||n.length!==3||new Set(n).size!==3||![...n].every(i=>Yn.includes(i)))throw new RangeError("Pick three different arena species");if(!Array.isArray(t)||t.length!==3||new Set(t).size!==3||![...t].every(i=>Yn.includes(i)))throw new RangeError("Pick three different rivals");return{teams:[n.map(Pf),t.map(Pf)],arena:e,turn:0,winner:null}}function $c(n){if(!n.hp)return[];let e=[],t=(i,r)=>e.push({name:i,desc:r});return n.mark&&t(n.mark+" mark","The next spell gains 20% damage or triggers a combo."),n.freeze&&t("Freeze","The next direct hit breaks the ice for 40% more damage."),n.poisonTicks&&t("Poison","Lose "+n.poison+" HP after each action by your team. "+n.poisonTicks+" left."),n.thorns&&t("Thorns","Return "+n.thorns+" damage on the next direct hit."),n.ticks&&t("Burn","Lose "+n.burn+" HP after each action by your team. "+n.ticks+" left."),n.dodge&&t("Dodge","Avoid the next direct hit and its effects."),n.haze&&t("Haze","Next attack deals half damage."),n.ward&&t("Ward","Block "+n.ward+"% of the next hit."),n.veil&&t("Veil","Block "+n.veil+"% of the next spell."),e}function yo(n,e,t,i=0){return va[n.teams[i][e].id].moves[t].ally?i:1-i}function Uf(n,e,t){let i=n?.teams?.[t]?.[e?.actor];if(n?.winner!==null||!Number.isInteger(e?.actor)||!Number.isInteger(e.target)||!xo.includes(e.move)||!i?.hp)return!1;let r=va[i.id].moves[e.move],s=yo(n,e.actor,e.move,t);return(e.targetSide===void 0||e.targetSide===s)&&xa(n.teams[s][e.target],r.filter)&&i.focus>=r.cost&&(!r.cooldown||!i.cooldown)}function Dr(n,e){return!!Uf(n,e,0)}function kf(n){let e=n.teams.map(t=>t.some(i=>i.hp));return!e[0]||!e[1]?e[0]?0:e[1]?1:2:null}function Ai(n){let e=ag(n);if(!e)return null;let t=n.teams[1][e.actor],i=t.id==="wraith"&&e.move==="skill"&&!t.mark&&!t.dodge;return n.arena>0&&n.turn%5===2&&!i&&!t.cooldown&&t.focus&&e.move!=="ultimate"&&!Qc[t.id].ally?{...e,move:"signature"}:e}function ag(n){if(!n||n.winner!==null)return null;let[e,t]=n.teams,i=n.turn,r=Qn(t),s=Qn(e);if(!r.length||!s.length)return null;if(n.arena===0){let u=r[i%r.length],h=s[(i+1)%s.length],d=t[u],p=d.focus>=3?"ultimate":d.focus&&i%2?"skill":"attack";return{actor:u,target:h,move:p}}if(n.arena===1){let u=r[Math.floor(i/2)%r.length],h=s[Math.floor(i/2)%s.length],d=t[u];return{actor:u,target:h,move:i%6===2?"attack":d.focus>=3?"ultimate":d.focus&&e[h].mark?"skill":"mark"}}let o=s.sort((u,h)=>+!!e[h].mark-+!!e[u].mark||e[u].hp-e[h].hp)[0],a=r.find(u=>t[u].focus===3);if(a!==void 0)return{actor:a,target:o,move:"ultimate"};let c=r.find(u=>t[u].id==="nightbolt");if(c!==void 0&&e[o].hp<=t[c].attack*1.24)return{actor:c,target:o,move:"attack"};if(t[r[0]].id==="wraith"&&t[r[0]].focus)return{actor:r[0],target:o,move:"skill"};let l=r.find(u=>t[u].focus&&e[o].mark);return l!==void 0?{actor:l,target:o,move:"skill"}:{actor:r[i%r.length],target:o,move:"mark"}}function Df(n,e,{actor:t,target:i,move:r},s=null){let o=ig(n),a=o.teams[e],c=o.teams[1-e],l=a[t],u=l.id,h=va[u].moves[r],d=sg(r),p=r==="ultimate",x=r==="signature",y=[],m={side:e,actor:t,target:i,move:r,element:h.element,targetSide:h.ally?e:1-e,after:o,events:y},f=(D,F,G,O=0)=>y.push({side:D,index:F,delta:O,label:G}),w=()=>f(e,t,Ke[u].passive),v=(D,F,G)=>{let O=a[D];if(!O?.hp)return 0;let N=Math.min(F,Jc(O));return N?(O.hp+=N,f(e,D,G,N),N):0},g=(D,F,G,O,N)=>{let $=o.teams[D][F];if(!$.hp)return 0;let oe=Math.min($.hp,Math.max(1,Math.round(G)));return $.hp-=oe,f(D,F,O,-oe),N!==void 0&&(y[y.length-1].factor=N),oe},b=D=>{c[D]?.hp&&!c[D].haze&&(c[D].haze=!0,f(1-e,D,"Haze"))},_=(D,F,G)=>{for(let O of Qn(a))a[O][D]<F&&(a[O][D]=F,a[O][D+"By"]=u,f(e,O,G))},T=D=>{for(let F of D)F.cooldown&&F.cooldown--},E=D=>{for(let F of Qn(o.teams[D])){let G=o.teams[D][F];for(let[O,N,$]of[["ticks","burn","Burn"],["poisonTicks","poison","Poison"]])!G.hp||!G[O]||(g(D,F,G[N],$),y.at(-1).upkeep=!0,y.at(-1).source=G[N+"By"],--G[O]||(G[N]=0))}};if(T(a),l.cooldown=h.cooldown||l.cooldown,l.focus=Math.min(3,l.focus+(r==="attack"?1:r==="mark"?2:-h.cost)),h.ally){let D=a[i];if(h.ward&&(D.ward<h.ward&&(D.wardBy=u),D.ward=Math.max(D.ward,h.ward),D.thornsBy=u,D.thorns=h.thorns,f(e,i,"Thorns")),h.heal){for(let F of Qn(a)){let G=a[F];(G.ticks||G.poisonTicks||G.freeze||G.haze)&&(G.ticks=G.burn=G.poison=G.poisonTicks=0,G.haze=G.freeze=!1,f(e,F,"Cleanse")),v(F,F===i?h.heal:h.splashHeal,h.name)}D.veil<h.veil&&(D.veilBy=u),D.veil=Math.max(D.veil,h.veil),f(e,i,"Veil"),v(If(a),14,Ke[u].passive)}return E(e),o.winner=kf(o),m}let M=l.haze;M&&(l.haze=!1,f(e,t,"Haze"));let S=0,A=0,L;function P(D,F,G,O=!1){let N=c[D];if(!N?.hp)return 0;let $=Me=>f(1-e,D,Me);if(N.dodge)return N.dodge=!1,$("Dodge"),0;let oe=O&&d&&N.mark,de=N.ticks>0,ie=F;O&&h.kindle&&N.ticks&&(ie+=h.kindle,$("Kindle")),O&&h.detonate&&(N.ticks||N.poisonTicks)&&(ie+=h.detonate+N.burn*N.ticks+N.poison*N.poisonTicks,N.ticks=N.burn=N.poisonTicks=N.poison=0,$("Detonate")),N.freeze&&(N.freeze=!1,ie*=1.4,$("Shatter")),M&&(ie*=.5),u==="ember"&&l.hp*2<=l.max&&(ie*=1.22,w()),u==="voltclaw"&&!l.struck&&(ie*=1.12,w()),u==="nightbolt"&&Yc(N)&&(ie*=1.24,w()),u==="duskfire"&&d&&de&&(ie*=1.18,w()),u==="umbra"&&oe&&(ie*=1.25,w()),l.struck=!0,oe&&(m.combo=tg.get(Nf(oe,h.element))||"Mark burst",ie*=m.combo==="Steam Burst"?1.5:1.2,N.markBy!==u&&a.some(Me=>Me.id===N.markBy)&&m.combo!=="Mark burst"&&(ie*=j0,m.critical=!0,m.setupBy=N.markBy),N.mark=N.markBy=null);let Q=1;N.id==="fern"&&(Q*=.82,$(Ke.fern.passive)),N.id==="ashdrift"&&!N.hit&&(Q*=.9,$(Ke.ashdrift.passive)),N.id==="nightveil"&&d&&(Q*=.9,$(Ke.nightveil.passive)),N.id==="wraith"&&Yc(N)&&!N.faded&&(Q*=.6,N.faded=!0,$(Ke.wraith.passive)),N.hit=!0,h.pierce&&(N.ward||N.veil||N.thorns)&&(N.ward=N.veil=N.thorns=0,$("Pierce")),N.thorns&&(L=N.thornsBy,S+=N.thorns,N.thorns=0);let j=Ef(h,N),pe=()=>Math.min(N.hp,Math.max(1,Math.round(ie*Q*j))),ae=(Me,_t)=>{let B=pe();Q*=1-N[Me]/100,N[Me]=0,$(_t),Object.assign(y.at(-1),{source:N[Me+"By"],saved:B-pe()})};N.ward&&ae("ward","Ward"),N.veil&&d&&ae("veil","Veil");let me=g(1-e,D,ie*Q*j,G,j);if(O&&m.critical&&(y.at(-1).critical=!0),h.leech&&(A+=Math.min(me,h.leech)),u==="umbra"&&oe&&v(t,12,Ke.umbra.passive),!N.hp){if(O&&h.harvest)for(let Me of Qn(a))a[Me].focus>=3||(a[Me].focus++,f(e,Me,"+1 focus"));return u==="nightbolt"&&r==="skill"&&(l.focus++,f(e,t,"+1 focus")),me}if(r==="mark"&&(N.mark=h.element,N.markBy=u,$(h.element+" mark")),d){let Me=h.ignite||(u==="ember"?p?10:6:u==="cinderwing"?4:u==="duskfire"&&p?7:0);Me&&(N.burnBy=u,N.burn=Me,N.ticks=2,$(u==="cinderwing"?Ke[u].passive:"Burn")),u==="duskfire"&&!p&&!x&&N.ticks&&(N.ticks++,$("+1 burn")),O&&(u==="ashdrift"&&!x||u==="wraith"&&p)&&b(D),O&&h.poison&&(N.poisonBy=u,N.poison=h.poison,N.poisonTicks=3,$("Poison")),O&&h.freeze&&(N.freeze=!0,$("Freeze")),O&&h.interrupt&&(s?.actor===D?(m.interrupted="Stun",$("Stun")):N.focus&&(N.focus--,$("\u22121 focus")))}return me}let U=u==="nightbolt"&&p&&Yc(c[i])?16:0,z=P(i,l.attack*h.power+U,"",!0),k=Qn(c).filter(D=>D!==i);if(d){if(u==="brook"){for(let O of Qn(a))a[O].ticks&&(a[O].burn=a[O].ticks=0,f(e,O,"Cleanse"));if(v(If(a),14,Ke[u].passive),p)for(let O of Qn(a))v(O,12,h.name)}u==="fern"&&_("ward",p?55:30,"Ward"),u==="nightveil"&&!x&&_("veil",p?80:50,"Veil"),u==="wraith"&&!x&&!l.dodge&&(!l.mark||p)&&(l.dodge=!0,f(e,t,"Dodge")),u==="umbra"&&!x&&v(t,Math.min(z,p?18:10),"Drain");let D=h.spread,F=Cf(c,i,D),G=rg(c,i);for(let O of k){let N=F.includes(O);N&&D.status==="Haze"&&b(O);let $=m.combo==="Flashover"?8:m.combo==="Shock"&&O===G?16:0,oe=$+(N&&D.scale?D.scale*l.attack:0);D?.filter&&!xa(c[O],D.filter)&&y.push({side:1-e,index:O,label:"Immune",blocked:D.status||"spread",delta:0}),oe&&P(O,oe,$?m.combo:D.mode==="weakest"?"Chain":"Splash")}if(m.combo==="Blackout"&&b(i),m.combo==="Bloom")for(let O of Qn(a))v(O,10,"Bloom");A&&v(t,A,"Drain")}return S&&g(e,t,S,"Reflect")&&(y.at(-1).source=L),E(e),m.interrupted&&(T(c),E(1-e)),o.winner=kf(o),m}function ms(n,e){if(!Dr(n,e))return null;let t=Ai(n),i=Df(n,0,e,t),r=[i];!i.interrupted&&Uf(i.after,t,1)&&r.push(Df(i.after,1,t));let s=r.at(-1).after;return s.turn++,s.turn>=og&&s.winner===null&&(s.winner=2),{after:s,beats:r}}var Yn,j0,eg,xo,ci,ya,Nf,tg,ng,Lf,va,ig,Qn,Jc,rg,If,Yc,sg,og,vo=Ze(()=>{ps();Zc();Rf();Yn=Object.freeze(["ember","brook","fern","voltclaw","ashdrift","cinderwing","duskfire","nightveil","wraith","nightbolt","umbra"]),j0=1.25,eg=Object.freeze(["attack","mark","skill","ultimate"]),xo=Object.freeze([...eg.slice(0,3),"signature","ultimate"]),ci=[{name:"Sunlit Grove",foes:["fern","ashdrift","cinderwing"],hint:"Mark with Water, then cast Electric for a chain hit."},{name:"Phantom Falls",foes:["duskfire","nightveil","wraith"],hint:"Break mist with a free Strike. Use spells after the dodge."},{name:"Eclipse Peak",foes:["umbra","wraith","nightbolt"],hint:"Watch the next attacker. Knock them out to cancel their turn."}],ya=[{name:"Steam Burst",elements:["Fire","Water"],desc:"Deal 50% extra damage."},{name:"Flashover",elements:["Fire","Smoke"],desc:"Deal 20% more damage. Add 8 base damage to each other foe."},{name:"Shock",elements:["Water","Electric"],desc:"Deal 20% more damage. Chain 16 base damage to one other foe."},{name:"Blackout",elements:["Smoke","Dark"],desc:"Deal 20% more damage. Haze halves their next hit."},{name:"Bloom",elements:["Water","Nature"],desc:"Deal 20% more damage. Heal each ally by 10."}],Nf=(n,e)=>[n,e].sort().join("/"),tg=new Map(ya.map(n=>[Nf(...n.elements),n.name])),ng={ember:["Fire",1.18,"Burn for 6 HP twice.","Phoenix Flare","Fire",1.93,"Burn for 10 HP twice."],brook:["Water",1.16,"Wash burns off all allies.","Spring Surge","Water",1.6,"Heal each ally by 12. Clear all burns."],fern:["Nature",1.23,"Cut the next hit on each ally by 30%.","Wild Rampart","Nature",1.86,"Cut the next hit on each ally by 55%."],voltclaw:["Electric",1.12,"Chain 50% attack to one other foe.","Sky Breaker","Electric",1.58,"Chain 60% attack to both other foes."],ashdrift:["Smoke",1.13,"Haze halves the target\u2019s next hit.","Smoke Screen","Smoke",1.68,"Haze the target and all other rivals without Smoke."],cinderwing:["Smoke",1.08,"Hit one other foe for 40% attack.","Cinderstorm","Fire",1.5,"Hit both others for 50% attack."],duskfire:["Fire",1.36,"Extend an existing burn by one tick.","Obsidian Pyre","Dark",2.01,"Black fire burns for 7 HP twice."],nightveil:["Dark",1.18,"Cut the next spell on each ally by 50%.","Phantom Tide","Dark",1.78,"Cut the next spell on each ally by 80%."],wraith:["Smoke",1,"Dodge the next hit if Wraith is unmarked.","Moon Mirage","Dark",1.65,"Dodge even while marked. Haze the target."],nightbolt:["Dark",1.31,"Knock out a foe to refund 1 focus.","Thunder Hunt","Electric",1.97,"Deal 16 extra to a foe below half HP."],umbra:["Dark",1.19,"Drain up to 10 HP from the target.","Total Eclipse","Dark",1.55,"Drain up to 18 HP. Both others take 45% attack."]},Lf={voltclaw:{skill:{mode:"weakest",scale:.5},ultimate:{mode:"all",scale:.6}},cinderwing:{skill:{mode:"weakest",scale:.4},ultimate:{mode:"all",scale:.5}},umbra:{ultimate:{mode:"all",scale:.45}},ashdrift:{ultimate:{mode:"all",status:"Haze",filter:{except:["Smoke"]}}}},va=Object.fromEntries(Yn.map(n=>{let e=Ke[n],t=108/e.power,i=e.traitStat==="HP"?e.traitBonus:0,r=e.traitStat==="Attack"?e.traitBonus:0,s=67+Math.round(.57*(e.hp-i)*t)+i,o=16+Math.round(.5*(e.attack-r)*t)+r,[a,c,l,u,h,d,p]=ng[n],x={attack:{name:"Strike",desc:"Gain 1 focus. Physical hit.",cost:0,element:e.elements[0],power:1,physical:!0},mark:{name:"Mark",desc:"Gain 2 focus. Mark for the next spell to hit 20% harder or trigger a combo.",cost:0,element:e.elements[0],power:.65},skill:{name:n==="umbra"?"Dark Siphon":e.skill,element:a,power:c,desc:l,cost:1,spread:Lf[n]?.skill},signature:Qc[n],ultimate:{name:u,desc:p,cost:3,element:h,power:d,spread:Lf[n]?.ultimate}};return Object.values(x).forEach(Object.freeze),[n,Object.freeze({hp:s,attack:o,moves:Object.freeze(x)})]}));ig=n=>({...n,teams:n.teams.map(e=>e.map(t=>({...t})))});Qn=n=>[0,1,2].filter(e=>n[e].hp),Jc=n=>n.max-n.hp,rg=(n,e)=>Qn(n).filter(t=>t!==e).sort((t,i)=>n[t].hp-n[i].hp)[0],If=n=>Qn(n).sort((e,t)=>Jc(n[t])-Jc(n[e]))[0],Yc=n=>n.hp*2<n.max,sg=n=>n==="skill"||n==="ultimate"||n==="signature",og=30});function Ff(n,e,t){let{min:i,max:r}=Math,s=t-e,o=(e+t)/2,a=n/2,c=s>=n*.92,l=[[],[]],u=[],h,d=(p,x,y)=>({x:p,y:x,w:y});if(c){h=i(n*.166,s*.138,86),h=r(44,h);let p=i(h*1.16,n*.194);for(let g=0;g<5;g++)u.push({x:a+p*(g-2),y:o+((g-2)**2*.068-.123)*h});let x=i(n*.444,s*.252,248),y=i(n*.297,s*.185,176),m=i(n*.324,x*.997),f=s-h,w=i(20,Math.max(0,(f-360)*.066)),v=x*.81+h*.5;l[0].push(d(a,o+v+w*.64,x)),l[1].push(d(a,o-.59*h-x*.22-35-w*.2,x));for(let g of[-1,1])l[0].push(d(a+g*m,t-y*.225-30-w*.22,y)),l[1].push(d(a+g*m,e+.806*y+3+w*.34,y))}else{h=r(44,i(s*.175,n*.095,82));let p=i((s-h-6)/4,h*1.15),x=Math.sqrt(r(0,(h+5)**2-p**2))*.5;for(let g=0;g<5;g++)u.push({x:a+(x?g%2?x:-x:(.13-(g-2)**2*.066)*h),y:o+(g-2)*p});let y=i(n*.5,s*1.48,725),m=i(y*.51,s*.59,264),f=i(y*.365,s*.39,185),w=i(y*.48,r(h*.68+m*.48,y*.39)),v=i(y*.795,y-f*.535);for(let g of[0,1]){let b=g?1:-1;l[g]=[d(a+b*w,o+m*.24,m),d(a+b*v,o-s*.259+f*.265,f),d(a+b*v,o+s*.236+f*.265,f)]}}return{seats:l,belt:u,tall:c,size:h,width:n,top:e,bottom:t,mid:o}}var Bf=Ze(()=>{});function lg([n,e]){let t=e.map((i,r)=>'<stop offset="'+r/(e.length-1)+'" stop-color="#'+i+'"/>');return'<linearGradient id="a5-paint-'+n+'" x1="36%" y1="0%" x2="56%" y2="100%">'+t.join("")+"</linearGradient>"}function gs(n){let e=String(n).toLowerCase();return Object.hasOwn(Vf,e)?'<svg class="glyph" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><use href="#a5-icon-'+e+'"/></svg>':""}var we,Kc,Of,zf,q,Nr,cn,Ei,At,Vf,Hf,jc=Ze(()=>{we="#101c39",Kc={gold:["ffffe5","ffe969","ffac24","bc5007"],metal:["fff","d9fff9","73cfff","5983c6"],flame:["ffef4c","ff9d0b","ff4117","be0d36"],heat:["fffdec","fff24e","ffac04"],ruby:["ffbb75","ff574c","eb205d","9f0b4c"],tide:["bfffff","41f6fd","2198ef","2347a5"],foam:["fff","adfff8","39d8ff"],sprout:["f3ff98","b3f52e","51cd28","098261"],fern:["a0f587","43c741","00845c"],flash:["fffde5","fff77b","ffcf13","ff7800"],ash:["fff4e4","ebdffd","a0a3cc","625b92"],shade:["c1adf8","8360cb","3d2f7c","151633"],night:["b0afff","755cef","4c2799","2f1853"],soul:["ffffff","7fffee","3bddff","5570f0"],prism:["ffe4c5","ff8af5","c143f4","7533ac"]};Of=n=>Object.hasOwn(Kc,n)?"url(#a5-paint-"+n+") #"+Kc[n][1]:n,zf=(n,e,t)=>'fill="'+Of(n)+'" stroke="'+(e?Of(e):"none")+'" stroke-width="'+t+'"',q=(n,e,t,i=3.2)=>'<path d="'+n+'" '+zf(e,t,i)+"/>",Nr=(n,e,t=2)=>q(n,"none",e,t),cn=(n,e,t,i,r,s=3.2)=>'<circle cx="'+n+'" cy="'+e+'" r="'+t+'" '+zf(i,r,s)+"/>",Ei=n=>n+'<g transform="translate(64 0) scale(-1 1)">'+n+"</g>",At=(n,e,t,i="#fff")=>'<g transform="translate('+n+" "+e+") scale("+t/8+')">'+q("M0-8Q1-1 7 0Q1 1 0 8Q-1 1-7 0Q-1-1 0-8Z",i)+"</g>",Vf={attack:q("M13 51L9 47L21 34L30 43L17 55Z","night",we)+Nr("M12 46L18 51M16 42L22 47","#ffcf5a",2.5)+cn(10,54,6.8,"gold",we)+cn(10,54,3,"tide","#643c42",1.5)+q("M17 34L42 9L60 4L55 22L30 47Z","metal",we)+q("M21 34L43 11L57 7L23 40Z","#fff")+q("M24 40L57 7L50 21L29 44Z","#5380c0")+q("M30 38L57 7L50 21Z","#9ce5ff")+q("M9 30L19 27L24 34L30 40L37 45L34 55L28 48L16 36Z","gold",we)+Nr("M13 30L18 30L21 34M31 43L34 46","#fffbd2",2.3)+q("M17 40L18 33L26 31L33 38L31 46L24 47Z","gold","#41243e",2.3)+q("M20 39L25 34L30 39L25 44Z","tide","#304878",1.7)+At(43,13,7.5),mark:cn(32,32,24,"ruby",we)+cn(32,32,18,"metal","#93223e",1.7)+cn(32,32,12,"ruby","#5b2241",2)+cn(32,32,5,"flash")+Nr("M20 15Q25 11 34 11M45 48L48 45","#ffecc5",2.5)+[0,90,180,270].map(n=>'<g transform="rotate('+n+' 32 32)">'+q("M27 4L37 4L35 14L32 21L29 14Z","gold",we,2.8)+q("M29 6L32 6V16Z","#fff")+"</g>").join(""),fire:q("M29 3C30 16 7 23 8 40C8 53 20 61 32 61C48 61 59 48 56 34Q55 27 50 22Q50 32 44 34C50 18 38 8 29 3Z","flame",we)+q("M32 8C32 19 13 26 12 42C11 30 31 19 29 8Z","#fff399")+q("M33 20C36 30 15 34 18 47C20 57 32 61 41 55Q51 49 50 39Q45 45 39 44C43 32 38 25 33 20Z","heat")+q("M32 37C30 43 24 44 26 51C29 58 40 54 38 48Q36 43 32 37Z","#fffde1")+q("M12 11Q9 14 10 21Q18 17 17 8Z","heat",we,2.4),water:q("M32 3C24 17 8 26 9 40C9 53 19 61 32 61C46 61 57 52 55 37C54 26 40 15 32 3Z","tide",we)+q("M32 8C28 17 12 28 13 40C16 33 29 26 32 8Z","#e7fffe")+q("M14 44C22 52 32 50 40 44Q47 39 51 29C55 44 47 56 32 57Q18 56 14 44Z","foam")+q("M18 48C29 56 41 49 49 42Q44 54 32 54Q24 54 18 48Z","#fff")+Nr("M23 28Q19 32 19 36","#fff",5.6)+cn(26,22,2.2,"#fff")+At(43,39,6),nature:q("M6 59L10 45C1 14 28 11 57 5Q57 63 18 52L11 61Z","sprout",we)+q("M16 45Q37 25 52 13Q42 60 16 45Z","fern")+q("M13 38C16 17 37 19 52 9Q11 15 13 38Z","#fff6a9")+q("M8 58Q16 33 48 15Q23 36 12 58Z","#fff1a2","#194e44",1.8)+q("M19 37Q18 30 23 25L23 34ZM25 40Q33 38 39 33Q37 40 25 40Z","#fff698")+At(41,14,6.4),electric:q("M35 4H56L39 24H57L14 61L24 38H6Z","gold",we,3.8)+q("M36 7H49L29 29H46L20 53L28 35H12Z","flash")+q("M36 7H49L40 10L12 35Z","#fff")+q("M31 30L46 28L22 50Z","#ffffae")+q("M14 11L21 10L17 18L10 21Z","heat",we,2)+q("M44 48L53 43L51 52L41 56Z","heat",we,2),smoke:q("M12 48C-1 39 3 24 16 23C17 9 34 3 44 14Q56 12 57 24Q65 35 54 44Q59 58 44 58Q28 57 10 59Q19 56 20 50Z","ash",we)+q("M9 40Q10 29 20 29C33 30 25 44 20 38C22 45 34 41 32 33C29 20 9 21 9 40Z","#fff")+q("M21 22C23 10 38 10 41 18C46 18 52 18 52 26Q47 19 39 23Q35 13 21 22Z","#fffaf1")+q("M52 39C49 48 39 47 35 42Q31 50 22 49Q26 55 15 57C24 54 33 54 42 55Q55 56 52 45L55 42Z","#68669f")+q("M54 32C56 40 46 47 39 42C29 37 36 23 45 27Q51 30 47 35Q46 30 42 32Q38 37 45 39Q51 39 54 32Z","#fff")+q("M26 51Q39 53 45 48Q45 53 26 51Z","#d1dbff"),dark:q("M36 5Q10 6 6 30C3 48 21 62 37 59Q54 56 60 39C35 51 17 22 36 5Z","shade",we)+q("M28 9C13 12 5 32 13 43Q9 28 22 20Q24 13 28 9Z","#c1ecff")+q("M26 13C13 36 41 57 56 43C37 49 19 31 26 13Z","soul")+q("M43 5Q44 19 57 21Q44 22 43 35Q41 22 30 21Q41 19 43 5Z","soul",we,2.6)+At(43,20,7.5)+At(54,31,4)+At(22,46,5.8),ember:Ei(q("M31 32C24 19 13 24 4 5Q2 20 12 29L4 25Q7 37 18 40L11 41Q18 51 29 47L36 37Z","flame",we,3)+q("M7 13Q11 28 26 32L13 24Q16 29 28 38Q17 37 11 32Q18 42 32 42Q27 25 22 24Q13 21 7 13Z","heat"))+q("M26 38Q21 30 29 21L24 13L34 18Q41 16 43 23L37 24C31 32 47 38 33 60C33 53 24 55 22 47Z","flame",we,2.8)+q("M30 26Q29 35 38 39L33 54L25 43Q30 43 30 26Z","heat")+q("M32 19L37 21L35 23Z",we)+At(32,42,7),brook:q("M32 7C18 24 6 28 6 41C6 53 18 60 32 60C45 60 58 55 58 42C58 29 45 25 32 7Z","tide",we)+Ei(q("M31 55Q9 56 5 41Q15 48 17 42Q7 37 4 24Q13 29 22 25L34 38Z","tide",we,2.5)+q("M7 28Q13 33 21 29L25 44Q11 40 7 28Z","foam")+q("M11 47Q22 51 29 46L30 53Q17 54 11 47Z","#caffff"))+q("M25 11H39V22H49V35H39V46H25V35H15V22H25Z","foam","#124680",3)+q("M28 14H36V25H46V30H18V25H28Z","#fff")+At(20,14,6,"#e8fff8"),fern:q("M6 15L32 4L58 15Q56 47 32 61Q8 47 6 15Z","gold",we,3.8)+q("M12 18L32 10L52 18Q48 44 32 54Q16 44 12 18Z","fern","#503736",2.8)+q("M32 12L50 20Q45 42 32 53Z","#116959")+q("M32 47Q22 39 19 39L15 25Q25 26 28 35Q20 24 32 14Q44 24 36 35Q39 26 49 25L45 39Q42 39 32 47Z","sprout","#154f42",2.5)+q("M32 15Q30 26 32 43Q22 25 32 15Z","#fffcc2")+Ei(q("M16 27Q19 36 30 40Q25 32 16 27Z","#cfff69"))+Nr("M9 16L30 7M55 16L53 27","#fff7d0",2.4)+At(16,14,6),voltclaw:q("M14 37C2 39 0 19 13 18C13 0 35 0 41 12Q56 9 56 24Q64 34 53 40L18 40Z","shade",we)+q("M7 27Q7 19 17 21C14 10 33 2 39 16Q22 11 23 26Q14 27 12 35Z","metal")+q("M25 11L46 8L35 25L59 18L45 32L55 36L41 55L42 42L34 42L18 61L23 42L5 50L15 30L21 34L17 39L27 34L17 31Z","gold",we,3)+q("M29 14L40 12L30 29L47 24L27 43L25 38L33 32L22 29Z","flash")+q("M29 15L35 14L27 29L22 29Z","#fff")+At(33,31,8),ashdrift:q("M3 31C18 6 46 6 61 31Q31 63 3 31Z","ash",we)+cn(32,29,15,"shade",we,2.5)+cn(32,29,8,"#2c2043")+q("M8 28Q28 14 54 25Q28 5 8 28Z","#fff3cf")+At(27,23,6.5)+q("M5 53Q8 46 20 45L7 40Q20 40 26 35Q32 30 38 33Q56 33 59 19C64 43 45 37 42 44L56 44Q52 49 43 50Q39 58 26 55Q13 51 5 53Z","ash",we,3)+q("M16 41Q28 41 34 36Q43 38 53 33Q50 39 36 40Q27 44 16 41Z","#fff")+q("M16 48Q37 50 46 45Q39 53 16 48Z","#f7eefe"),cinderwing:q("M4 42Q4 22 38 7L31 20L60 4L51 31L46 26L41 44Q36 61 19 60C9 59 3 52 4 42Z","flame",we)+q("M9 36L29 17L24 30L55 11L35 40L13 52Z","heat")+q("M12 31L25 28L36 35L34 48L24 56L12 53L7 42Z","shade","#712136",2.5)+q("M9 43L13 33L24 30L19 39Z","ruby")+q("M24 31L33 36L28 43L21 39Z","#ffc255")+q("M8 43L18 40L23 53L13 52Z","#6d2745")+Nr("M9 43L19 39L23 30M19 39L27 44L24 54M27 44L34 41","#ff9734",2.3)+q("M45 49L60 31L53 52L43 57Z","flame",we,2.6)+q("M7 17L22 6L10 24L5 24Z","heat",we,2.5)+At(26,30,6),duskfire:q("M15 50C4 42 3 28 11 16Q12 25 19 28Q14 13 36 3Q31 9 40 18Q47 25 43 34Q51 29 51 16C66 37 52 55 40 56Z","ruby",we,3.6)+q("M17 45Q9 38 11 26Q15 34 26 36Q16 23 31 12C26 24 43 26 38 40Q48 38 54 28Q55 41 44 49Z","heat")+q("M17 43L32 20L47 43L43 53L32 61L20 54Z","shade",we,2.8)+q("M32 23L32 45L18 43Z","prism")+q("M32 23L46 43L32 46Z","#3e214f")+q("M20 45L32 46L33 58Z","#5e3479")+q("M32 23L31 42L27 43Z","#ffbac3")+At(28,32,6),nightveil:q("M8 15L32 6L56 15Q56 46 32 60Q8 46 8 15Z","soul",we,3.5)+q("M14 18L32 12L50 18Q48 43 32 54Q16 43 14 18Z","night","#274579",2.5)+q("M32 14L49 19Q46 41 32 52Z","#251e4e")+q("M30 45C21 42 14 36 21 24Q21 31 26 32Q24 21 36 16Q33 21 39 26Q44 33 39 38Q44 38 44 30Q48 42 30 45Z","soul")+q("M32 23Q32 27 29 32Q27 37 33 41Q38 34 32 23Z","#fff")+Ei(q("M17 49C6 44 2 35 4 26L14 33L10 35Q12 42 17 49Z","soul",we,2.5))+At(15,17,6),wraith:q("M41 6C18 2 3 18 4 35Q8 62 40 58C53 55 61 41 59 30Q43 47 30 32Q20 18 41 6Z","night",we)+q("M31 8C10 14 19 34 27 36C6 32 9 13 31 8Z","soul")+q("M54 9Q56 15 62 16Q56 17 54 26Q52 17 46 16Q53 14 54 9Z","prism",we,2)+q("M35 13Q37 23 54 27C58 36 50 49 40 50L34 57L28 50Q11 46 14 26Q28 26 35 13Z","shade",we,2.8)+q("M35 17Q30 29 18 30Q30 29 34 40Q38 29 51 28Q38 26 35 17Z","prism")+q("M17 30Q25 31 32 38L30 42Q21 43 17 30ZM51 30Q40 31 36 38L38 42Q46 43 51 30Z","soul",we,1.8)+At(35,26,6),nightbolt:Ei(q("M28 20Q14 18 4 9C6 31 12 36 19 36L9 37Q12 45 24 48L36 35Z","night",we)+q("M7 15Q13 25 29 25L30 34Q16 31 7 15Z","prism")+q("M10 25Q20 34 29 34L28 40Q14 34 10 25Z","#a387ff"))+q("M32 5L49 4L36 25L47 23L20 61L26 37L17 39Z","flash",we,3.4)+q("M33 7L44 6L27 29L21 35Z","#fff")+q("M27 48L32 34L41 28Z","#fffabd")+At(33,21,6),umbra:q("M32 2L40 13L53 10L51 25L62 32L51 40L53 53L40 51L32 62L24 51L11 53L13 40L2 32L13 25L11 10L24 13Z","flash",we,3)+cn(32,32,21,"gold","#ae4c2e",1.5)+cn(32,32,18.5,"prism","#fff3ad",2.3)+cn(34,30,16,"#2a154b")+q("M18 31Q24 10 43 18Q31 12 24 19Q19 22 18 31Z","#f3c4ff")+q("M15 34Q23 56 46 47Q22 62 15 34Z","#fff3b2")+q("M32 21L38 31L32 42L26 31Z","prism","#fdf3b4",1.8)+q("M32 23L32 33L27 31Z","#fff9df")+At(18,46,8)+At(45,16,5),"sig-ember":q("M20 38Q18 25 5 11Q17 11 24 21L22 4L38 3L36 22Q44 12 59 10Q46 24 44 38Z","flame",we)+q("M27 33Q23 24 16 18L30 26L28 7L34 6L32 27L48 18Q39 27 38 35Z","heat")+q("M20 31Q32 27 44 31Q47 44 61 55Q34 64 3 55Q15 45 20 31Z","shade",we)+q("M21 35L9 54L22 46L18 55L32 42L37 56L56 54L42 34Z","#612449")+q("M20 31Q33 27 44 31L49 44L38 38L32 57L26 37L15 44Z","flame","#7f1a39",2)+q("M20 32Q31 28 44 32L35 35L32 47L29 35Z","#fff899")+Ei(cn(8,28,3.8,"heat",we,2)),"sig-brook":q("M15 43C-2 43 0 19 15 20C21 0 47 4 49 20C63 21 65 43 49 43Z","tide",we)+q("M8 32Q7 22 19 23Q24 5 41 14Q26 13 23 27Q11 25 8 32Z","#fff")+[14,32,50].map(n=>'<g transform="translate('+n+" "+(n===32?3:0)+')">'+q("M0 42Q-11 54 0 57Q11 55 0 42Z","foam",we,2.6)+"</g>").join("")+q("M25 5H39V16H50V30H39V41H25V30H14V16H25Z","fern","#073c52",3.4)+q("M28 8H36V19H47V25H36V37H28V25H17V19H28Z","#eefff6"),"sig-fern":q("M32 4L45 17L61 9L55 28L61 29L49 42L54 45L32 61L10 45L15 42L3 29L9 28L3 9L19 17Z","sprout",we)+Ei(q("M7 14L21 20L22 30L12 27ZM8 31L22 30L24 42L17 40Z","#fffbbe"))+q("M13 24L32 12L51 24Q48 48 32 58Q16 48 13 24Z","fern","#123341",3)+q("M32 15L48 25Q46 44 32 54Z","#17574f")+q("M32 12L44 40L32 35L20 40Z","gold","#15403f",2.6)+q("M32 15V31L23 36Z","#fffbd3")+At(32,44,5),"sig-voltclaw":cn(32,32,22,"night",we)+Ei(q("M20 5L3 36L13 34L9 54L25 25L15 28Z","gold",we,3)+q("M17 14L7 33L14 32L19 29L11 31Z","#fffdeb"))+q("M32 11L38 25L53 26L41 36L45 51L32 43L19 51L23 36L11 26L26 25Z","flash",we,3)+q("M32 15L35 29L47 28L32 34L18 28L28 28Z","#ffffd2")+At(32,32,7)+cn(32,56,3.6,"flash",we,2),"sig-ashdrift":q("M9 39C0 30 4 17 16 17C17 2 40 0 45 11C58 8 66 26 55 35Q65 47 50 49L13 49Q-2 47 9 39Z","ash",we)+q("M7 30Q8 18 20 21Q21 5 39 10Q23 10 24 25Q12 21 7 30Z","#fff")+q("M20 44C2 34 14 13 32 13C53 13 60 37 44 44V53Q44 56 40 56H36V60H28V56H24Q20 56 20 53Z","sprout",we)+Ei(q("M17 29L29 33Q29 42 22 41Q15 41 17 29Z","#332151"))+q("M32 37L36 45H28Z","#332151")+Nr("M27 51V56M37 51V56",we,2.8)+q("M18 26Q22 15 40 18Q25 19 18 26Z","#ffffce"),"sig-cinderwing":q("M3 37Q6 12 42 3L24 18L30 18Z","flame",we)+q("M26 61Q52 60 61 22L45 40L46 34Z","flame",we)+q("M5 59Q9 29 34 16L31 25L59 5Q48 46 5 59Z","flame",we,3.5)+q("M8 55L26 32L25 38L54 13Q34 46 8 55Z","heat")+q("M7 29Q14 15 32 9L18 21L21 21ZM34 57Q49 51 55 33L43 48L43 43Z","#fff581")+At(34,32,8),"sig-duskfire":q("M32 3L40 19L56 9L50 25L62 29L49 37L56 55L39 48L32 61L24 48L7 55L14 38L2 30L15 25L8 9L24 19Z","ruby",we,3)+q("M32 10L37 26L50 16L44 29L55 31L42 35L50 48L35 41L32 56L28 41L14 49L22 35L9 31L21 28L14 16L28 25Z","heat")+q("M32 17L47 32L32 49L17 32Z","night","#761637",3)+q("M32 19L31 34L19 32ZM44 32L34 35L32 46Z","prism")+q("M32 15L36 28L49 32L35 35L32 49L29 35L15 32L28 29Z","#fff5a2")+At(32,32,9),"sig-nightveil":q("M4 48Q19 45 22 34L6 35L20 24L11 13L34 17L47 5L46 20L51 27L61 28L58 42L51 46L40 42L25 57L27 48Z","night",we)+q("M23 30L35 21L44 12L41 24L29 33L34 34L12 47L26 34Z","soul")+q("M32 46L39 27L44 21L50 30L58 30L56 40L50 43L40 38Z","#231744")+q("M31 27L47 29Q46 43 31 27Z","#84fff7")+q("M56 32L51 33L55 36Z","#a1fff9")+q("M4 17L23 6L35 10L20 12ZM8 59L28 45L22 55Z","soul",we,2.5)+At(42,31,5),"sig-wraith":[0,60,120,180,240,300].map(n=>'<g transform="rotate('+n+' 32 32)">'+q("M32 3L38 11L36 15L42 12L42 18L36 23L36 33H28V23L22 18L22 12L28 15L26 11Z","soul",we,2.7)+q("M32 5L32 27L29 21L25 16L32 19L29 11Z","#f6ffff")+"</g>").join("")+q("M32 18L44 25V39L32 46L20 39V25Z","tide","#1e3d72",3)+q("M32 20L36 29L43 32L36 35L32 44L28 35L21 32L28 29Z","#fff"),"sig-nightbolt":q("M4 15L39 14L29 24L58 24L23 50L29 41L6 48L15 32L3 33L13 26Z","night",we)+q("M7 18L33 17L18 23ZM8 31L22 26L18 32ZM10 44L27 34L25 39Z","#ce98ff")+q("M24 6L61 30L20 58L31 39L10 41L29 24L41 27Z","flash",we,3.5)+q("M30 12L57 30L43 34L20 37L31 27L48 32Z","#fffbde")+q("M46 35L27 51L36 37Z","#ff9421")+At(50,31,7),"sig-umbra":Ei(q("M29 55Q6 51 4 24L13 32Q11 15 24 4Q20 24 31 28Z","prism",we)+q("M8 31L18 39Q10 21 21 11Q16 32 28 39L28 52Z","#6037ae"))+q("M32 29C14 5 1 31 32 52C63 31 50 5 32 29Z","ruby",we,3)+q("M17 30Q18 19 28 26Q20 24 17 30Z","#fff0ce")+q("M17 8L27 12L32 3L37 12L47 8L42 19H22Z","gold",we,2.7)+q("M21 49L32 55L43 49L32 61Z","gold",we,2.6)+At(32,33,8,"#fff6d6")},Hf='<svg aria-hidden="true" focusable="false" width="0" height="0" style="position:absolute;width:0;height:0;pointer-events:none"><defs>'+Object.entries(Kc).map(lg).join("")+Object.entries(Vf).map(([n,e])=>'<g id="a5-icon-'+n+'" stroke-linecap="round" stroke-linejoin="round">'+e+"</g>").join("")+"</defs></svg>"});function Ws(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function Yu(n,e){return(n%e+e)%e}function cg(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function ug(n,e,t){return n!==e?(t-n)/(e-n):0}function To(n,e,t){return(1-t)*n+t*e}function hg(n,e,t,i){return To(n,e,1-Math.exp(-t*i))}function fg(n,e=1){return e-Math.abs(Yu(n,e*2)-e)}function dg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function pg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function mg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function gg(n,e){return n+Math.random()*(e-n)}function xg(n){return n*(.5-Math.random())}function yg(n){n!==void 0&&(Gf=n);let e=Gf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vg(n){return n*wo}function _g(n){return n*Is}function bg(n){return(n&n-1)===0&&n!==0}function Mg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Sg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function wg(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),u=o((e+i)/2),h=s((e-i)/2),d=o((e-i)/2),p=s((i-e)/2),x=o((i-e)/2);switch(r){case"XYX":n.set(a*u,c*h,c*d,a*l);break;case"YZY":n.set(c*d,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*d,a*u,a*l);break;case"XZX":n.set(a*u,c*x,c*p,a*l);break;case"YXY":n.set(c*p,a*u,c*x,a*l);break;case"ZYZ":n.set(c*x,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Rs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function un(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function $u(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ro(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Qd(){let n=Ro("canvas");return n.style.display="block",n}function ks(n){n in Xf||(Xf[n]=!0,console.warn(n))}function Yd(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Tg(){let n={enabled:!0,workingColorSpace:Gr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===pt&&(r.r=Ji(r.r),r.g=Ji(r.g),r.b=Ji(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(r.r=Ls(r.r),r.g=Ls(r.g),r.b=Ls(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===tr?Eo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ks("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ks("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Gr]:{primaries:e,whitePoint:i,transfer:Eo,toXYZ:qf,fromXYZ:Zf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:e,whitePoint:i,transfer:pt,toXYZ:qf,fromXYZ:Zf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),n}function Ji(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ls(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function nu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?qa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function ru(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Fr.fromArray(n,s);let a=r.x*Math.abs(Fr.x)+r.y*Math.abs(Fr.y)+r.z*Math.abs(Fr.z),c=e.dot(Fr),l=t.dot(Fr),u=i.dot(Fr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}function xu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function Bg(n,e,t,i,r,s,o,a){let c;if(e.side===fn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===$i,a),c===null)return null;Na.copy(a),Na.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Na);return l<t.near||l>t.far?null:{distance:l,point:Na.clone(),object:n}}function Ua(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,Pa),n.getVertexPosition(c,Ia),n.getVertexPosition(l,ka);let u=Bg(n,e,t,i,Pa,Ia,ka,rd);if(u){let h=new V;xr.getBarycoord(rd,Pa,Ia,ka,h),r&&(u.uv=xr.getInterpolatedAttribute(r,a,c,l,h,new at)),s&&(u.uv1=xr.getInterpolatedAttribute(s,a,c,l,h,new at)),o&&(u.normal=xr.getInterpolatedAttribute(o,a,c,l,h,new V),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new V,materialIndex:0};xr.getNormal(Pa,Ia,ka,d.normal),u.face=d,u.barycoord=h}return u}function Qr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function nn(n){let e={};for(let t=0;t<n.length;t++){let i=Qr(n[t]);for(let r in i)e[r]=i[r]}return e}function Og(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ku(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}function ju(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let d=(o-s)/l-(a-s)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,p*=u,r(o,a,d,p)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}function qg(n,e){let t=1-n;return t*t*t*e}function Zg(n,e){let t=1-n;return 3*t*t*n*e}function Qg(n,e){return 3*(1-n)*n*n*e}function Yg(n,e){return n*n*n*e}function wu(n,e,t,i,r){return qg(n,e)+Zg(n,t)+Qg(n,i)+Yg(n,r)}function Oa(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Jg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function nh(n,e,t,i){let r=s1(i);switch(t){case Hu:return n*e;case Wu:return n*e/r.components*r.byteLength;case Sl:return n*e/r.components*r.byteLength;case Xu:return n*e*2/r.components*r.byteLength;case wl:return n*e*2/r.components*r.byteLength;case Gu:return n*e*3/r.components*r.byteLength;case jn:return n*e*4/r.components*r.byteLength;case Tl:return n*e*4/r.components*r.byteLength;case Wo:case Xo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case qo:case Zo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case El:case Rl:return Math.max(n,16)*Math.max(e,8)/4;case Al:case Cl:return Math.max(n,8)*Math.max(e,8)/2;case Ll:case Pl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Il:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case zl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Vl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Xl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ql:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Zl:case Ql:case Yl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Jl:case $l:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Kl:case jl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function s1(n){switch(n){case Pi:case Bu:return{byteLength:1,components:1};case zs:case Ou:case Vs:return{byteLength:2,components:1};case bl:case Ml:return{byteLength:2,components:4};case wr:case _l:case Ii:return{byteLength:4,components:1};case zu:case Vu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}var ad,Pu,ld,Iu,cd,Ri,$i,fn,mt,xi,Vr,ku,Du,Nu,ud,vr,hd,fd,dd,pd,md,gd,xd,yd,Va,Ha,vd,_d,bd,Md,Sd,wd,Td,Ad,Ed,ul,hl,fl,Hr,dl,pl,ml,gl,Uu,Cd,Rd,er,Ld,Pd,Id,kd,Dd,Nd,Ud,Fu,qr,Zr,xl,yl,Ho,Ga,yr,Wa,$n,Fd,Go,pi,vl,Li,Pi,Bu,Ou,zs,_l,wr,Ii,Vs,bl,Ml,Hs,zu,Vu,Hu,Gu,jn,Ps,Gs,Wu,Sl,Xu,wl,Tl,Wo,Xo,qo,Zo,Al,El,Cl,Rl,Ll,Pl,Il,kl,Dl,Nl,Ul,Fl,Bl,Ol,zl,Vl,Hl,Gl,Wl,Xl,ql,Zl,Ql,Yl,Jl,$l,Kl,jl,Ao,Xa,za,Tu,Au,Eu,Bd,Od,qu,zd,tr,Un,Gr,Eo,pt,zr,Cu,Vd,Hd,Gd,Zu,Wd,Xd,qd,Zd,Ru,Qu,di,Co,Ki,en,Gf,wo,Is,Ju,at,ji,V,eu,Wf,Ye,tu,Xf,qf,Zf,ot,xs,qa,Ag,Ds,Eg,iu,Fn,Pt,Za,Kn,Lo,Qa,_r,Xi,ui,ba,ys,vs,_s,hr,fr,Ur,_o,Ma,Sa,Fr,Cg,bo,su,Ns,qi,ou,wa,dr,au,Ta,lu,Ya,Ut,bs,hi,Rg,Lg,pr,Aa,Dn,Qf,Yf,mi,Po,Pg,Jf,Ms,Zi,Ea,Mo,Ig,kg,$f,Kf,jf,ed,Dg,Ss,cu,Qt,fi,Qi,uu,Yi,ws,Ts,td,hu,fu,du,pu,mu,gu,xr,Jd,mr,Ca,re,tn,Ng,br,gi,zt,Ra,Ug,Ht,Io,ko,rt,Fg,Jn,yu,As,Nn,So,Zt,It,nd,Br,La,id,Pa,Ia,ka,vu,Da,rd,Na,st,Us,$d,zg,Vg,hn,Do,gr,sd,od,An,Es,Cs,Ja,No,$a,Ot,Hg,Fs,Uo,_u,Gg,Wg,Ci,Or,Xg,Fa,Fo,Bo,Oo,zo,Ba,bu,Mu,Su,Gt,Bs,Wr,$t,Ka,ja,Xr,el,tl,nl,Bn,Mr,il,rl,sl,Vo,Sr,ol,al,Kd,ll,Os,cl,eh,$g,th,Kg,jg,e1,t1,n1,i1,r1,Lu,Et,$b,ih=Ze(()=>{ad=0,Pu=1,ld=2,Iu=1,cd=2,Ri=3,$i=0,fn=1,mt=2,xi=0,Vr=1,ku=2,Du=3,Nu=4,ud=5,vr=100,hd=101,fd=102,dd=103,pd=104,md=200,gd=201,xd=202,yd=203,Va=204,Ha=205,vd=206,_d=207,bd=208,Md=209,Sd=210,wd=211,Td=212,Ad=213,Ed=214,ul=0,hl=1,fl=2,Hr=3,dl=4,pl=5,ml=6,gl=7,Uu=0,Cd=1,Rd=2,er=0,Ld=1,Pd=2,Id=3,kd=4,Dd=5,Nd=6,Ud=7,Fu=300,qr=301,Zr=302,xl=303,yl=304,Ho=306,Ga=1e3,yr=1001,Wa=1002,$n=1003,Fd=1004,Go=1005,pi=1006,vl=1007,Li=1008,Pi=1009,Bu=1010,Ou=1011,zs=1012,_l=1013,wr=1014,Ii=1015,Vs=1016,bl=1017,Ml=1018,Hs=1020,zu=35902,Vu=35899,Hu=1021,Gu=1022,jn=1023,Ps=1026,Gs=1027,Wu=1028,Sl=1029,Xu=1030,wl=1031,Tl=1033,Wo=33776,Xo=33777,qo=33778,Zo=33779,Al=35840,El=35841,Cl=35842,Rl=35843,Ll=36196,Pl=37492,Il=37496,kl=37808,Dl=37809,Nl=37810,Ul=37811,Fl=37812,Bl=37813,Ol=37814,zl=37815,Vl=37816,Hl=37817,Gl=37818,Wl=37819,Xl=37820,ql=37821,Zl=36492,Ql=36494,Yl=36495,Jl=36283,$l=36284,Kl=36285,jl=36286,Ao=2300,Xa=2301,za=2302,Tu=2400,Au=2401,Eu=2402,Bd=3200,Od=3201,qu=0,zd=1,tr="",Un="srgb",Gr="srgb-linear",Eo="linear",pt="srgb",zr=7680,Cu=519,Vd=512,Hd=513,Gd=514,Zu=515,Wd=516,Xd=517,qd=518,Zd=519,Ru=35044,Qu="300 es",di=2e3,Co=2001,Ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gf=1234567,wo=Math.PI/180,Is=180/Math.PI;Ju={DEG2RAD:wo,RAD2DEG:Is,generateUUID:Ws,clamp:et,euclideanModulo:Yu,mapLinear:cg,inverseLerp:ug,lerp:To,damp:hg,pingpong:fg,smoothstep:dg,smootherstep:pg,randInt:mg,randFloat:gg,randFloatSpread:xg,seededRandom:yg,degToRad:vg,radToDeg:_g,isPowerOfTwo:bg,ceilPowerOfTwo:Mg,floorPowerOfTwo:Sg,setQuaternionFromProperEuler:wg,normalize:un,denormalize:Rs},at=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ji=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],h=i[r+3],d=s[o+0],p=s[o+1],x=s[o+2],y=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=x,e[t+3]=y;return}if(h!==y||c!==d||l!==p||u!==x){let m=1-a,f=c*d+l*p+u*x+h*y,w=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let b=Math.sqrt(v),_=Math.atan2(b,f*w);m=Math.sin(m*_)/b,a=Math.sin(a*_)/b}let g=a*w;if(c=c*m+d*g,l=l*m+p*g,u=u*m+x*g,h=h*m+y*g,m===1-a){let b=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=b,l*=b,u*=b,h*=b}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],h=s[o],d=s[o+1],p=s[o+2],x=s[o+3];return e[t]=a*x+u*h+c*p-l*d,e[t+1]=c*x+u*d+l*h-a*p,e[t+2]=l*x+u*p+a*d-c*h,e[t+3]=u*x-a*h-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),h=a(s/2),d=c(i/2),p=c(r/2),x=c(s/2);switch(o){case"XYZ":this._x=d*u*h+l*p*x,this._y=l*p*h-d*u*x,this._z=l*u*x+d*p*h,this._w=l*u*h-d*p*x;break;case"YXZ":this._x=d*u*h+l*p*x,this._y=l*p*h-d*u*x,this._z=l*u*x-d*p*h,this._w=l*u*h+d*p*x;break;case"ZXY":this._x=d*u*h-l*p*x,this._y=l*p*h+d*u*x,this._z=l*u*x+d*p*h,this._w=l*u*h-d*p*x;break;case"ZYX":this._x=d*u*h-l*p*x,this._y=l*p*h+d*u*x,this._z=l*u*x-d*p*h,this._w=l*u*h+d*p*x;break;case"YZX":this._x=d*u*h+l*p*x,this._y=l*p*h+d*u*x,this._z=l*u*x-d*p*h,this._w=l*u*h-d*p*x;break;case"XZY":this._x=d*u*h-l*p*x,this._y=l*p*h-d*u*x,this._z=l*u*x+d*p*h,this._w=l*u*h+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(i>a&&i>h){let p=2*Math.sqrt(1+i-a-h);this._w=(u-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>h){let p=2*Math.sqrt(1+a-i-h);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return eu.copy(this).projectOnVector(e),this.sub(eu)}reflect(e){return this.sub(eu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},eu=new V,Wf=new ji,Ye=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],p=i[5],x=i[8],y=r[0],m=r[3],f=r[6],w=r[1],v=r[4],g=r[7],b=r[2],_=r[5],T=r[8];return s[0]=o*y+a*w+c*b,s[3]=o*m+a*v+c*_,s[6]=o*f+a*g+c*T,s[1]=l*y+u*w+h*b,s[4]=l*m+u*v+h*_,s[7]=l*f+u*g+h*T,s[2]=d*y+p*w+x*b,s[5]=d*m+p*v+x*_,s[8]=d*f+p*g+x*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*s,p=l*s-o*c,x=t*h+i*d+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=h*y,e[1]=(r*l-u*i)*y,e[2]=(a*i-r*o)*y,e[3]=d*y,e[4]=(u*t-r*c)*y,e[5]=(r*s-a*t)*y,e[6]=p*y,e[7]=(i*c-l*t)*y,e[8]=(o*t-i*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(tu.makeScale(e,t)),this}rotate(e){return this.premultiply(tu.makeRotation(-e)),this}translate(e,t){return this.premultiply(tu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},tu=new Ye;Xf={};qf=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zf=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ot=Tg();qa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{xs===void 0&&(xs=Ro("canvas")),xs.width=e.width,xs.height=e.height;let r=xs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=xs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ro("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ji(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ji(t[i]/255)*255):t[i]=Ji(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ag=0,Ds=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=Ws(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(nu(r[o].image)):s.push(nu(r[o]))}else s=nu(r);i.url=s}return t||(e.images[this.uuid]=i),i}};Eg=0,iu=new V,Fn=class n extends Ki{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=yr,r=yr,s=pi,o=Li,a=jn,c=Pi,l=n.DEFAULT_ANISOTROPY,u=tr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=Ws(),this.name="",this.source=new Ds(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(iu).x}get height(){return this.source.getSize(iu).y}get depth(){return this.source.getSize(iu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ga:e.x=e.x-Math.floor(e.x);break;case yr:e.x=e.x<0?0:1;break;case Wa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ga:e.y=e.y-Math.floor(e.y);break;case yr:e.y=e.y<0?0:1;break;case Wa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=Fu;Fn.DEFAULT_ANISOTROPY=1;Pt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],p=c[5],x=c[9],y=c[2],m=c[6],f=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-y)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+y)<.1&&Math.abs(x+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,g=(p+1)/2,b=(f+1)/2,_=(u+d)/4,T=(h+y)/4,E=(x+m)/4;return v>g&&v>b?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=_/i,s=T/i):g>b?g<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(g),i=_/r,s=E/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=T/s,r=E/s),this.set(i,r,s,t),this}let w=Math.sqrt((m-x)*(m-x)+(h-y)*(h-y)+(d-u)*(d-u));return Math.abs(w)<.001&&(w=1),this.x=(m-x)/w,this.y=(h-y)/w,this.z=(d-u)/w,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Za=class extends Ki{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new Fn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:pi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ds(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kn=class extends Za{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Lo=class extends Fn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=$n,this.minFilter=$n,this.wrapR=yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Qa=class extends Fn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=$n,this.minFilter=$n,this.wrapR=yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_r=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ui):ui.fromBufferAttribute(s,o),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ba.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ba.copy(i.boundingBox)),ba.applyMatrix4(e.matrixWorld),this.union(ba)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_o),Ma.subVectors(this.max,_o),ys.subVectors(e.a,_o),vs.subVectors(e.b,_o),_s.subVectors(e.c,_o),hr.subVectors(vs,ys),fr.subVectors(_s,vs),Ur.subVectors(ys,_s);let t=[0,-hr.z,hr.y,0,-fr.z,fr.y,0,-Ur.z,Ur.y,hr.z,0,-hr.x,fr.z,0,-fr.x,Ur.z,0,-Ur.x,-hr.y,hr.x,0,-fr.y,fr.x,0,-Ur.y,Ur.x,0];return!ru(t,ys,vs,_s,Ma)||(t=[1,0,0,0,1,0,0,0,1],!ru(t,ys,vs,_s,Ma))?!1:(Sa.crossVectors(hr,fr),t=[Sa.x,Sa.y,Sa.z],ru(t,ys,vs,_s,Ma))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xi=[new V,new V,new V,new V,new V,new V,new V,new V],ui=new V,ba=new _r,ys=new V,vs=new V,_s=new V,hr=new V,fr=new V,Ur=new V,_o=new V,Ma=new V,Sa=new V,Fr=new V;Cg=new _r,bo=new V,su=new V,Ns=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Cg.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bo.subVectors(e,this.center);let t=bo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(bo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(su.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bo.copy(e.center).add(su)),this.expandByPoint(bo.copy(e.center).sub(su))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qi=new V,ou=new V,wa=new V,dr=new V,au=new V,Ta=new V,lu=new V,Ya=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,t),qi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ou.copy(e).add(t).multiplyScalar(.5),wa.copy(t).sub(e).normalize(),dr.copy(this.origin).sub(ou);let s=e.distanceTo(t)*.5,o=-this.direction.dot(wa),a=dr.dot(this.direction),c=-dr.dot(wa),l=dr.lengthSq(),u=Math.abs(1-o*o),h,d,p,x;if(u>0)if(h=o*c-a,d=o*a-c,x=s*u,h>=0)if(d>=-x)if(d<=x){let y=1/u;h*=y,d*=y,p=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;else d=-s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;else d<=-x?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-c),s),p=-h*h+d*(d+2*c)+l):d<=x?(h=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+l):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-c),s),p=-h*h+d*(d+2*c)+l);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(ou).addScaledVector(wa,d),p}intersectSphere(e,t){qi.subVectors(e.center,this.origin);let i=qi.dot(this.direction),r=qi.dot(qi)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,t,i,r,s){au.subVectors(t,e),Ta.subVectors(i,e),lu.crossVectors(au,Ta);let o=this.direction.dot(lu),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;dr.subVectors(this.origin,e);let c=a*this.direction.dot(Ta.crossVectors(dr,Ta));if(c<0)return null;let l=a*this.direction.dot(au.cross(dr));if(l<0||c+l>o)return null;let u=-a*dr.dot(lu);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ut=class n{constructor(e,t,i,r,s,o,a,c,l,u,h,d,p,x,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,h,d,p,x,y,m)}set(e,t,i,r,s,o,a,c,l,u,h,d,p,x,y,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=x,f[11]=y,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/bs.setFromMatrixColumn(e,0).length(),s=1/bs.setFromMatrixColumn(e,1).length(),o=1/bs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=o*u,p=o*h,x=a*u,y=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+x*l,t[5]=d-y*l,t[9]=-a*c,t[2]=y-d*l,t[6]=x+p*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,p=c*h,x=l*u,y=l*h;t[0]=d+y*a,t[4]=x*a-p,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-x,t[6]=y+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,p=c*h,x=l*u,y=l*h;t[0]=d-y*a,t[4]=-o*h,t[8]=x+p*a,t[1]=p+x*a,t[5]=o*u,t[9]=y-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,p=o*h,x=a*u,y=a*h;t[0]=c*u,t[4]=x*l-p,t[8]=d*l+y,t[1]=c*h,t[5]=y*l+d,t[9]=p*l-x,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,p=o*l,x=a*c,y=a*l;t[0]=c*u,t[4]=y-d*h,t[8]=x*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*h+x,t[10]=d-y*h}else if(e.order==="XZY"){let d=o*c,p=o*l,x=a*c,y=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+y,t[5]=o*u,t[9]=p*h-x,t[2]=x*h-p,t[6]=a*u,t[10]=y*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rg,e,Lg)}lookAt(e,t,i){let r=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),pr.crossVectors(i,Dn),pr.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),pr.crossVectors(i,Dn)),pr.normalize(),Aa.crossVectors(Dn,pr),r[0]=pr.x,r[4]=Aa.x,r[8]=Dn.x,r[1]=pr.y,r[5]=Aa.y,r[9]=Dn.y,r[2]=pr.z,r[6]=Aa.z,r[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],p=i[13],x=i[2],y=i[6],m=i[10],f=i[14],w=i[3],v=i[7],g=i[11],b=i[15],_=r[0],T=r[4],E=r[8],M=r[12],S=r[1],A=r[5],L=r[9],P=r[13],U=r[2],z=r[6],k=r[10],D=r[14],F=r[3],G=r[7],O=r[11],N=r[15];return s[0]=o*_+a*S+c*U+l*F,s[4]=o*T+a*A+c*z+l*G,s[8]=o*E+a*L+c*k+l*O,s[12]=o*M+a*P+c*D+l*N,s[1]=u*_+h*S+d*U+p*F,s[5]=u*T+h*A+d*z+p*G,s[9]=u*E+h*L+d*k+p*O,s[13]=u*M+h*P+d*D+p*N,s[2]=x*_+y*S+m*U+f*F,s[6]=x*T+y*A+m*z+f*G,s[10]=x*E+y*L+m*k+f*O,s[14]=x*M+y*P+m*D+f*N,s[3]=w*_+v*S+g*U+b*F,s[7]=w*T+v*A+g*z+b*G,s[11]=w*E+v*L+g*k+b*O,s[15]=w*M+v*P+g*D+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],p=e[14],x=e[3],y=e[7],m=e[11],f=e[15];return x*(+s*c*h-r*l*h-s*a*d+i*l*d+r*a*p-i*c*p)+y*(+t*c*p-t*l*d+s*o*d-r*o*p+r*l*u-s*c*u)+m*(+t*l*h-t*a*p-s*o*h+i*o*p+s*a*u-i*l*u)+f*(-r*a*u-t*c*h+t*a*d+r*o*h-i*o*d+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],p=e[11],x=e[12],y=e[13],m=e[14],f=e[15],w=h*m*l-y*d*l+y*c*p-a*m*p-h*c*f+a*d*f,v=x*d*l-u*m*l-x*c*p+o*m*p+u*c*f-o*d*f,g=u*y*l-x*h*l+x*a*p-o*y*p-u*a*f+o*h*f,b=x*h*c-u*y*c-x*a*d+o*y*d+u*a*m-o*h*m,_=t*w+i*v+r*g+s*b;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/_;return e[0]=w*T,e[1]=(y*d*s-h*m*s-y*r*p+i*m*p+h*r*f-i*d*f)*T,e[2]=(a*m*s-y*c*s+y*r*l-i*m*l-a*r*f+i*c*f)*T,e[3]=(h*c*s-a*d*s-h*r*l+i*d*l+a*r*p-i*c*p)*T,e[4]=v*T,e[5]=(u*m*s-x*d*s+x*r*p-t*m*p-u*r*f+t*d*f)*T,e[6]=(x*c*s-o*m*s-x*r*l+t*m*l+o*r*f-t*c*f)*T,e[7]=(o*d*s-u*c*s+u*r*l-t*d*l-o*r*p+t*c*p)*T,e[8]=g*T,e[9]=(x*h*s-u*y*s-x*i*p+t*y*p+u*i*f-t*h*f)*T,e[10]=(o*y*s-x*a*s+x*i*l-t*y*l-o*i*f+t*a*f)*T,e[11]=(u*a*s-o*h*s-u*i*l+t*h*l+o*i*p-t*a*p)*T,e[12]=b*T,e[13]=(u*y*r-x*h*r+x*i*d-t*y*d-u*i*m+t*h*m)*T,e[14]=(x*a*r-o*y*r-x*i*c+t*y*c+o*i*m-t*a*m)*T,e[15]=(o*h*r-u*a*r+u*i*c-t*h*c-o*i*d+t*a*d)*T,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,d=s*l,p=s*u,x=s*h,y=o*u,m=o*h,f=a*h,w=c*l,v=c*u,g=c*h,b=i.x,_=i.y,T=i.z;return r[0]=(1-(y+f))*b,r[1]=(p+g)*b,r[2]=(x-v)*b,r[3]=0,r[4]=(p-g)*_,r[5]=(1-(d+f))*_,r[6]=(m+w)*_,r[7]=0,r[8]=(x+v)*T,r[9]=(m-w)*T,r[10]=(1-(d+y))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=bs.set(r[0],r[1],r[2]).length(),o=bs.set(r[4],r[5],r[6]).length(),a=bs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],hi.copy(this);let l=1/s,u=1/o,h=1/a;return hi.elements[0]*=l,hi.elements[1]*=l,hi.elements[2]*=l,hi.elements[4]*=u,hi.elements[5]*=u,hi.elements[6]*=u,hi.elements[8]*=h,hi.elements[9]*=h,hi.elements[10]*=h,t.setFromRotationMatrix(hi),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=di,c=!1){let l=this.elements,u=2*s/(t-e),h=2*s/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r),x,y;if(c)x=s/(o-s),y=o*s/(o-s);else if(a===di)x=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===Co)x=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=di,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r),x,y;if(c)x=1/(o-s),y=o/(o-s);else if(a===di)x=-2/(o-s),y=-(o+s)/(o-s);else if(a===Co)x=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=x,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},bs=new V,hi=new Ut,Rg=new V(0,0,0),Lg=new V(1,1,1),pr=new V,Aa=new V,Dn=new V,Qf=new Ut,Yf=new ji,mi=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Qf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yf.setFromEuler(this),this.setFromQuaternion(Yf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";Po=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pg=0,Jf=new V,Ms=new ji,Zi=new Ut,Ea=new V,Mo=new V,Ig=new V,kg=new ji,$f=new V(1,0,0),Kf=new V(0,1,0),jf=new V(0,0,1),ed={type:"added"},Dg={type:"removed"},Ss={type:"childadded",child:null},cu={type:"childremoved",child:null},Qt=class n extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=Ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new mi,i=new ji,r=new V(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ut},normalMatrix:{value:new Ye}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.premultiply(Ms),this}rotateX(e){return this.rotateOnAxis($f,e)}rotateY(e){return this.rotateOnAxis(Kf,e)}rotateZ(e){return this.rotateOnAxis(jf,e)}translateOnAxis(e,t){return Jf.copy(e).applyQuaternion(this.quaternion),this.position.add(Jf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($f,e)}translateY(e){return this.translateOnAxis(Kf,e)}translateZ(e){return this.translateOnAxis(jf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ea.copy(e):Ea.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(Mo,Ea,this.up):Zi.lookAt(Ea,Mo,this.up),this.quaternion.setFromRotationMatrix(Zi),r&&(Zi.extractRotation(r.matrixWorld),Ms.setFromRotationMatrix(Zi),this.quaternion.premultiply(Ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ed),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dg),cu.child=e,this.dispatchEvent(cu),cu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ed),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,e,Ig),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,kg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=r,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Qt.DEFAULT_UP=new V(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;fi=new V,Qi=new V,uu=new V,Yi=new V,ws=new V,Ts=new V,td=new V,hu=new V,fu=new V,du=new V,pu=new Pt,mu=new Pt,gu=new Pt,xr=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),fi.subVectors(e,t),r.cross(fi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){fi.subVectors(r,t),Qi.subVectors(i,t),uu.subVectors(e,t);let o=fi.dot(fi),a=fi.dot(Qi),c=fi.dot(uu),l=Qi.dot(Qi),u=Qi.dot(uu),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,p=(l*c-a*u)*d,x=(o*u-a*c)*d;return s.set(1-p-x,x,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,Yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Yi.x),c.addScaledVector(o,Yi.y),c.addScaledVector(a,Yi.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return pu.setScalar(0),mu.setScalar(0),gu.setScalar(0),pu.fromBufferAttribute(e,t),mu.fromBufferAttribute(e,i),gu.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(pu,s.x),o.addScaledVector(mu,s.y),o.addScaledVector(gu,s.z),o}static isFrontFacing(e,t,i,r){return fi.subVectors(i,t),Qi.subVectors(e,t),fi.cross(Qi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),fi.cross(Qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;ws.subVectors(r,i),Ts.subVectors(s,i),hu.subVectors(e,i);let c=ws.dot(hu),l=Ts.dot(hu);if(c<=0&&l<=0)return t.copy(i);fu.subVectors(e,r);let u=ws.dot(fu),h=Ts.dot(fu);if(u>=0&&h<=u)return t.copy(r);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(ws,o);du.subVectors(e,s);let p=ws.dot(du),x=Ts.dot(du);if(x>=0&&p<=x)return t.copy(s);let y=p*l-c*x;if(y<=0&&l>=0&&x<=0)return a=l/(l-x),t.copy(i).addScaledVector(Ts,a);let m=u*x-p*h;if(m<=0&&h-u>=0&&p-x>=0)return td.subVectors(s,r),a=(h-u)/(h-u+(p-x)),t.copy(r).addScaledVector(td,a);let f=1/(m+y+d);return o=y*f,a=d*f,t.copy(i).addScaledVector(ws,o).addScaledVector(Ts,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mr={h:0,s:0,l:0},Ca={h:0,s:0,l:0};re=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ot.workingColorSpace){if(e=Yu(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=xu(o,s,e+1/3),this.g=xu(o,s,e),this.b=xu(o,s,e-1/3)}return ot.colorSpaceToWorking(this,r),this}setStyle(e,t=Un){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Un){let i=Jd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Un){return ot.workingToColorSpace(tn.copy(this),e),Math.round(et(tn.r*255,0,255))*65536+Math.round(et(tn.g*255,0,255))*256+Math.round(et(tn.b*255,0,255))}getHexString(e=Un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(tn.copy(this),t);let i=tn.r,r=tn.g,s=tn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=Un){ot.workingToColorSpace(tn.copy(this),e);let t=tn.r,i=tn.g,r=tn.b;return e!==Un?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(mr),this.setHSL(mr.h+e,mr.s+t,mr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(mr),e.getHSL(Ca);let i=To(mr.h,Ca.h,t),r=To(mr.s,Ca.s,t),s=To(mr.l,Ca.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new re;re.NAMES=Jd;Ng=0,br=class extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=Ws(),this.name="",this.type="Material",this.blending=Vr,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Va,this.blendDst=Ha,this.blendEquation=vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zr,this.stencilZFail=zr,this.stencilZPass=zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Vr&&(i.blending=this.blending),this.side!==$i&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Va&&(i.blendSrc=this.blendSrc),this.blendDst!==Ha&&(i.blendDst=this.blendDst),this.blendEquation!==vr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Hr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==zr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==zr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},gi=class extends br{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=Uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},zt=new V,Ra=new at,Ug=0,Ht=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ug++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ru,this.updateRanges=[],this.gpuType=Ii,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ra.fromBufferAttribute(this,t),Ra.applyMatrix3(e),this.setXY(t,Ra.x,Ra.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Rs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=un(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Rs(t,this.array)),t}setX(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Rs(t,this.array)),t}setY(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Rs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Rs(t,this.array)),t}setW(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),i=un(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),i=un(i,this.array),r=un(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),i=un(i,this.array),r=un(r,this.array),s=un(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ru&&(e.usage=this.usage),e}},Io=class extends Ht{constructor(e,t,i){super(new Uint16Array(e),t,i)}},ko=class extends Ht{constructor(e,t,i){super(new Uint32Array(e),t,i)}},rt=class extends Ht{constructor(e,t,i){super(new Float32Array(e),t,i)}},Fg=0,Jn=new Ut,yu=new Qt,As=new V,Nn=new _r,So=new _r,Zt=new V,It=class n extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=Ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($u(e)?ko:Io)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ye().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,i){return Jn.makeTranslation(e,t,i),this.applyMatrix4(Jn),this}scale(e,t,i){return Jn.makeScale(e,t,i),this.applyMatrix4(Jn),this}lookAt(e){return yu.lookAt(e),yu.updateMatrix(),this.applyMatrix4(yu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _r);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Nn.setFromBufferAttribute(s),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ns);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];So.setFromBufferAttribute(a),this.morphTargetsRelative?(Zt.addVectors(Nn.min,So.min),Nn.expandByPoint(Zt),Zt.addVectors(Nn.max,So.max),Nn.expandByPoint(Zt)):(Nn.expandByPoint(So.min),Nn.expandByPoint(So.max))}Nn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Zt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Zt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Zt.fromBufferAttribute(a,l),c&&(As.fromBufferAttribute(e,l),Zt.add(As)),r=Math.max(r,i.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<i.count;E++)a[E]=new V,c[E]=new V;let l=new V,u=new V,h=new V,d=new at,p=new at,x=new at,y=new V,m=new V;function f(E,M,S){l.fromBufferAttribute(i,E),u.fromBufferAttribute(i,M),h.fromBufferAttribute(i,S),d.fromBufferAttribute(s,E),p.fromBufferAttribute(s,M),x.fromBufferAttribute(s,S),u.sub(l),h.sub(l),p.sub(d),x.sub(d);let A=1/(p.x*x.y-x.x*p.y);isFinite(A)&&(y.copy(u).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(A),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(A),a[E].add(y),a[M].add(y),a[S].add(y),c[E].add(m),c[M].add(m),c[S].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let E=0,M=w.length;E<M;++E){let S=w[E],A=S.start,L=S.count;for(let P=A,U=A+L;P<U;P+=3)f(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let v=new V,g=new V,b=new V,_=new V;function T(E){b.fromBufferAttribute(r,E),_.copy(b);let M=a[E];v.copy(M),v.sub(b.multiplyScalar(b.dot(M))).normalize(),g.crossVectors(_,M);let A=g.dot(c[E])<0?-1:1;o.setXYZW(E,v.x,v.y,v.z,A)}for(let E=0,M=w.length;E<M;++E){let S=w[E],A=S.start,L=S.count;for(let P=A,U=A+L;P<U;P+=3)T(e.getX(P+0)),T(e.getX(P+1)),T(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new V,s=new V,o=new V,a=new V,c=new V,l=new V,u=new V,h=new V;if(e)for(let d=0,p=e.count;d<p;d+=3){let x=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),p=0,x=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?p=c[y]*a.data.stride+a.offset:p=c[y]*u;for(let f=0;f<u;f++)d[x++]=l[p++]}return new Ht(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],p=e(d,i);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nd=new Ut,Br=new Ya,La=new Ns,id=new V,Pa=new V,Ia=new V,ka=new V,vu=new V,Da=new V,rd=new V,Na=new V,st=class extends Qt{constructor(e=new It,t=new gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Da.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],h=s[c];u!==0&&(vu.fromBufferAttribute(h,e),o?Da.addScaledVector(vu,u):Da.addScaledVector(vu.sub(t),u))}t.add(Da)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),La.copy(i.boundingSphere),La.applyMatrix4(s),Br.copy(e.ray).recast(e.near),!(La.containsPoint(Br.origin)===!1&&(Br.intersectSphere(La,id)===null||Br.origin.distanceToSquared(id)>(e.far-e.near)**2))&&(nd.copy(s).invert(),Br.copy(e.ray).applyMatrix4(nd),!(i.boundingBox!==null&&Br.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Br)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=d.length;x<y;x++){let m=d[x],f=o[m.materialIndex],w=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let g=w,b=v;g<b;g+=3){let _=a.getX(g),T=a.getX(g+1),E=a.getX(g+2);r=Ua(this,f,e,i,l,u,h,_,T,E),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let x=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=x,f=y;m<f;m+=3){let w=a.getX(m),v=a.getX(m+1),g=a.getX(m+2);r=Ua(this,o,e,i,l,u,h,w,v,g),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,y=d.length;x<y;x++){let m=d[x],f=o[m.materialIndex],w=Math.max(m.start,p.start),v=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let g=w,b=v;g<b;g+=3){let _=g,T=g+1,E=g+2;r=Ua(this,f,e,i,l,u,h,_,T,E),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let x=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let m=x,f=y;m<f;m+=3){let w=m,v=m+1,g=m+2;r=Ua(this,o,e,i,l,u,h,w,v,g),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};Us=class n extends It{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,p=0;x("z","y","x",-1,-1,i,t,e,o,s,0),x("z","y","x",1,-1,i,t,-e,o,s,1),x("x","z","y",1,1,e,i,t,r,o,2),x("x","z","y",1,-1,e,i,-t,r,o,3),x("x","y","z",1,-1,e,t,i,r,s,4),x("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(h,2));function x(y,m,f,w,v,g,b,_,T,E,M){let S=g/T,A=b/E,L=g/2,P=b/2,U=_/2,z=T+1,k=E+1,D=0,F=0,G=new V;for(let O=0;O<k;O++){let N=O*A-P;for(let $=0;$<z;$++){let oe=$*S-L;G[y]=oe*w,G[m]=N*v,G[f]=U,l.push(G.x,G.y,G.z),G[y]=0,G[m]=0,G[f]=_>0?1:-1,u.push(G.x,G.y,G.z),h.push($/T),h.push(1-O/E),D+=1}}for(let O=0;O<E;O++)for(let N=0;N<T;N++){let $=d+N+z*O,oe=d+N+z*(O+1),de=d+(N+1)+z*(O+1),ie=d+(N+1)+z*O;c.push($,oe,ie),c.push(oe,de,ie),F+=6}a.addGroup(p,F,M),p+=F,d+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};$d={clone:Qr,merge:nn},zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends br{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zg,this.fragmentShader=Vg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qr(e.uniforms),this.uniformsGroups=Og(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Do=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gr=new V,sd=new at,od=new at,An=class extends Do{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gr.x,gr.y).multiplyScalar(-e/gr.z),gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gr.x,gr.y).multiplyScalar(-e/gr.z)}getViewSize(e,t){return this.getViewBounds(e,sd,od),t.subVectors(od,sd)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Es=-90,Cs=1,Ja=class extends Qt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new An(Es,Cs,e,t);r.layers=this.layers,this.add(r);let s=new An(Es,Cs,e,t);s.layers=this.layers,this.add(s);let o=new An(Es,Cs,e,t);o.layers=this.layers,this.add(o);let a=new An(Es,Cs,e,t);a.layers=this.layers,this.add(a);let c=new An(Es,Cs,e,t);c.layers=this.layers,this.add(c);let l=new An(Es,Cs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===di)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Co)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},No=class extends Fn{constructor(e=[],t=qr,i,r,s,o,a,c,l,u){super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$a=class extends Kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new No(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Us(5,5,5),s=new hn({name:"CubemapFromEquirect",uniforms:Qr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fn,blending:xi});s.uniforms.tEquirect.value=t;let o=new st(r,s),a=t.minFilter;return t.minFilter===Li&&(t.minFilter=pi),new Ja(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Ot=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hg={type:"move"},Fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),f=this._getHandJoint(l,y);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,x=.005;l.inputState.pinching&&d>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hg)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ot;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Uo=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},_u=new V,Gg=new V,Wg=new Ye,Ci=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=_u.subVectors(i,t).cross(Gg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(_u),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Wg.getNormalMatrix(e),r=this.coplanarPoint(_u).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Or=new Ns,Xg=new at(.5,.5),Fa=new V,Fo=class{constructor(e=new Ci,t=new Ci,i=new Ci,r=new Ci,s=new Ci,o=new Ci){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=di,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],h=s[5],d=s[6],p=s[7],x=s[8],y=s[9],m=s[10],f=s[11],w=s[12],v=s[13],g=s[14],b=s[15];if(r[0].setComponents(l-o,p-u,f-x,b-w).normalize(),r[1].setComponents(l+o,p+u,f+x,b+w).normalize(),r[2].setComponents(l+a,p+h,f+y,b+v).normalize(),r[3].setComponents(l-a,p-h,f-y,b-v).normalize(),i)r[4].setComponents(c,d,m,g).normalize(),r[5].setComponents(l-c,p-d,f-m,b-g).normalize();else if(r[4].setComponents(l-c,p-d,f-m,b-g).normalize(),t===di)r[5].setComponents(l+c,p+d,f+m,b+g).normalize();else if(t===Co)r[5].setComponents(c,d,m,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Or.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Or)}intersectsSprite(e){Or.center.set(0,0,0);let t=Xg.distanceTo(e.center);return Or.radius=.7071067811865476+t,Or.applyMatrix4(e.matrixWorld),this.intersectsSphere(Or)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Fa.x=r.normal.x>0?e.max.x:e.min.x,Fa.y=r.normal.y>0?e.max.y:e.min.y,Fa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Fa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bo=class extends Fn{constructor(e,t,i=wr,r,s,o,a=$n,c=$n,l,u=Ps,h=1){if(u!==Ps&&u!==Gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ds(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Oo=class extends Fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},zo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let u=i[r],d=i[r+1]-u,p=(o-u)/d;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new at:new V);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new V,r=[],s=[],o=[],a=new V,c=new Ut;for(let p=0;p<=e;p++){let x=p/e;r[p]=this.getTangentAt(x,new V)}s[0]=new V,o[0]=new V;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(et(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(a,x))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(et(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let x=1;x<=e;x++)s[x].applyMatrix4(c.makeRotationAxis(r[x],p*x)),o[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};Ba=new V,bu=new ju,Mu=new ju,Su=new ju,Gt=class extends zo{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new V){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(Ba.subVectors(r[0],r[1]).add(r[0]),l=Ba);let h=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Ba.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Ba),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(h),p),y=Math.pow(h.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(u),p);y<1e-4&&(y=1),x<1e-4&&(x=y),m<1e-4&&(m=y),bu.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,x,y,m),Mu.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,x,y,m),Su.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,x,y,m)}else this.curveType==="catmullrom"&&(bu.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),Mu.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),Su.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return i.set(bu.calc(c),Mu.calc(c),Su.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new V().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Bs=class extends zo{constructor(e=new V,t=new V,i=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new V){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(wu(e,r.x,s.x,o.x,a.x),wu(e,r.y,s.y,o.y,a.y),wu(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wr=class n extends It{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,h=e/a,d=t/c,p=[],x=[],y=[],m=[];for(let f=0;f<u;f++){let w=f*d-o;for(let v=0;v<l;v++){let g=v*h-s;x.push(g,-w,0),y.push(0,0,1),m.push(v/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let w=0;w<a;w++){let v=w+l*f,g=w+l*(f+1),b=w+1+l*(f+1),_=w+1+l*f;p.push(v,g,_),p.push(g,b,_)}this.setIndex(p),this.setAttribute("position",new rt(x,3)),this.setAttribute("normal",new rt(y,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},$t=class extends br{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qu,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ka=class extends br{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ja=class extends br{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Xr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},el=class extends Xr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tu,endingEnd:Tu}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Au:s=e,a=2*t-i;break;case Eu:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Au:o=e,c=2*i-t;break;case Eu:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(i-t)/(r-t),y=x*x,m=y*x,f=-d*m+2*d*y-d*x,w=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*x+1,v=(-1-p)*m+(1.5+p)*y+.5*x,g=p*m-p*y;for(let b=0;b!==a;++b)s[b]=f*o[u+b]+w*o[l+b]+v*o[c+b]+g*o[h+b];return s}},tl=class extends Xr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(r-t),h=1-u;for(let d=0;d!==a;++d)s[d]=o[l+d]*h+o[c+d]*u;return s}},nl=class extends Xr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Bn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Oa(t,this.TimeBufferType),this.values=Oa(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Oa(e.times,Array),values:Oa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new el(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ao:t=this.InterpolantFactoryMethodDiscrete;break;case Xa:t=this.InterpolantFactoryMethodLinear;break;case za:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ao;case this.InterpolantFactoryMethodLinear:return Xa;case this.InterpolantFactoryMethodSmooth:return za}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&Jg(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===za,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let h=a*i,d=h-i,p=h+i;for(let x=0;x!==i;++x){let y=t[h+x];if(y!==t[d+x]||y!==t[p+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let p=0;p!==i;++p)t[d+p]=t[h+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Xa;Mr=class extends Bn{constructor(e,t,i){super(e,t,i)}};Mr.prototype.ValueTypeName="bool";Mr.prototype.ValueBufferType=Array;Mr.prototype.DefaultInterpolation=Ao;Mr.prototype.InterpolantFactoryMethodLinear=void 0;Mr.prototype.InterpolantFactoryMethodSmooth=void 0;il=class extends Bn{constructor(e,t,i,r){super(e,t,i,r)}};il.prototype.ValueTypeName="color";rl=class extends Bn{constructor(e,t,i,r){super(e,t,i,r)}};rl.prototype.ValueTypeName="number";sl=class extends Xr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)ji.slerpFlat(s,0,o,l-a,o,l,c);return s}},Vo=class extends Bn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new sl(this.times,this.values,this.getValueSize(),e)}};Vo.prototype.ValueTypeName="quaternion";Vo.prototype.InterpolantFactoryMethodSmooth=void 0;Sr=class extends Bn{constructor(e,t,i){super(e,t,i)}};Sr.prototype.ValueTypeName="string";Sr.prototype.ValueBufferType=Array;Sr.prototype.DefaultInterpolation=Ao;Sr.prototype.InterpolantFactoryMethodLinear=void 0;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;ol=class extends Bn{constructor(e,t,i,r){super(e,t,i,r)}};ol.prototype.ValueTypeName="vector";al=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let p=l[h],x=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Kd=new al,ll=class{constructor(e){this.manager=e!==void 0?e:Kd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ll.DEFAULT_MATERIAL_NAME="__DEFAULT";Os=class extends Do{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cl=class extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},eh="\\[\\]\\.:\\/",$g=new RegExp("["+eh+"]","g"),th="[^"+eh+"]",Kg="[^"+eh.replace("\\.","")+"]",jg=/((?:WC+[\/:])*)/.source.replace("WC",th),e1=/(WCOD+)?/.source.replace("WCOD",Kg),t1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",th),n1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",th),i1=new RegExp("^"+jg+e1+t1+n1+"$"),r1=["material","materials","bones","map"],Lu=class{constructor(e,t,i){let r=i||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Et=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($g,"")}static parseTrackName(e){let t=i1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);r1.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Lu;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];$b=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function Mp(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function a1(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<h.length;p++){let x=h[d],y=h[p];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++d,h[d]=y)}h.length=d+1;for(let p=0,x=h.length;p<x;p++){let y=h[p];n.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}function Hx(n,e,t,i,r,s,o){let a=new re(0),c=s===!0?0:1,l,u,h=null,d=0,p=null;function x(v){let g=v.isScene===!0?v.background:null;return g&&g.isTexture&&(g=(v.backgroundBlurriness>0?t:e).get(g)),g}function y(v){let g=!1,b=x(v);b===null?f(a,c):b&&b.isColor&&(f(b,1),g=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,g){let b=x(g);b&&(b.isCubeTexture||b.mapping===Ho)?(u===void 0&&(u=new st(new Us(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:Qr(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(_,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Yr.copy(g.backgroundRotation),Yr.x*=-1,Yr.y*=-1,Yr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Yr.y*=-1,Yr.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Vx.makeRotationFromEuler(Yr)),u.material.toneMapped=ot.getTransfer(b.colorSpace)!==pt,(h!==b||d!==b.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=b,d=b.version,p=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new st(new Wr(2,2),new hn({name:"BackgroundMaterial",uniforms:Qr(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=ot.getTransfer(b.colorSpace)!==pt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,d=b.version,p=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function f(v,g){v.getRGB(ec,Ku(n)),i.buffers.color.setClear(ec.r,ec.g,ec.b,g,o)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,g=1){a.set(v),c=g,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,f(a,c)},render:y,addToRenderList:m,dispose:w}}function Gx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(S,A,L,P,U){let z=!1,k=h(P,L,A);s!==k&&(s=k,l(s.object)),z=p(S,P,L,U),z&&x(S,P,L,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,g(S,A,L,P),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function h(S,A,L){let P=L.wireframe===!0,U=i[S.id];U===void 0&&(U={},i[S.id]=U);let z=U[A.id];z===void 0&&(z={},U[A.id]=z);let k=z[P];return k===void 0&&(k=d(c()),z[P]=k),k}function d(S){let A=[],L=[],P=[];for(let U=0;U<t;U++)A[U]=0,L[U]=0,P[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:L,attributeDivisors:P,object:S,attributes:{},index:null}}function p(S,A,L,P){let U=s.attributes,z=A.attributes,k=0,D=L.getAttributes();for(let F in D)if(D[F].location>=0){let O=U[F],N=z[F];if(N===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(N=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(N=S.instanceColor)),O===void 0||O.attribute!==N||N&&O.data!==N.data)return!0;k++}return s.attributesNum!==k||s.index!==P}function x(S,A,L,P){let U={},z=A.attributes,k=0,D=L.getAttributes();for(let F in D)if(D[F].location>=0){let O=z[F];O===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(O=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(O=S.instanceColor));let N={};N.attribute=O,O&&O.data&&(N.data=O.data),U[F]=N,k++}s.attributes=U,s.attributesNum=k,s.index=P}function y(){let S=s.newAttributes;for(let A=0,L=S.length;A<L;A++)S[A]=0}function m(S){f(S,0)}function f(S,A){let L=s.newAttributes,P=s.enabledAttributes,U=s.attributeDivisors;L[S]=1,P[S]===0&&(n.enableVertexAttribArray(S),P[S]=1),U[S]!==A&&(n.vertexAttribDivisor(S,A),U[S]=A)}function w(){let S=s.newAttributes,A=s.enabledAttributes;for(let L=0,P=A.length;L<P;L++)A[L]!==S[L]&&(n.disableVertexAttribArray(L),A[L]=0)}function v(S,A,L,P,U,z,k){k===!0?n.vertexAttribIPointer(S,A,L,U,z):n.vertexAttribPointer(S,A,L,P,U,z)}function g(S,A,L,P){y();let U=P.attributes,z=L.getAttributes(),k=A.defaultAttributeValues;for(let D in z){let F=z[D];if(F.location>=0){let G=U[D];if(G===void 0&&(D==="instanceMatrix"&&S.instanceMatrix&&(G=S.instanceMatrix),D==="instanceColor"&&S.instanceColor&&(G=S.instanceColor)),G!==void 0){let O=G.normalized,N=G.itemSize,$=e.get(G);if($===void 0)continue;let oe=$.buffer,de=$.type,ie=$.bytesPerElement,Q=de===n.INT||de===n.UNSIGNED_INT||G.gpuType===_l;if(G.isInterleavedBufferAttribute){let j=G.data,pe=j.stride,ae=G.offset;if(j.isInstancedInterleavedBuffer){for(let me=0;me<F.locationSize;me++)f(F.location+me,j.meshPerAttribute);S.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let me=0;me<F.locationSize;me++)m(F.location+me);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let me=0;me<F.locationSize;me++)v(F.location+me,N/F.locationSize,de,O,pe*ie,(ae+N/F.locationSize*me)*ie,Q)}else{if(G.isInstancedBufferAttribute){for(let j=0;j<F.locationSize;j++)f(F.location+j,G.meshPerAttribute);S.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let j=0;j<F.locationSize;j++)m(F.location+j);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let j=0;j<F.locationSize;j++)v(F.location+j,N/F.locationSize,de,O,N*ie,N/F.locationSize*j*ie,Q)}}else if(k!==void 0){let O=k[D];if(O!==void 0)switch(O.length){case 2:n.vertexAttrib2fv(F.location,O);break;case 3:n.vertexAttrib3fv(F.location,O);break;case 4:n.vertexAttrib4fv(F.location,O);break;default:n.vertexAttrib1fv(F.location,O)}}}}w()}function b(){E();for(let S in i){let A=i[S];for(let L in A){let P=A[L];for(let U in P)u(P[U].object),delete P[U];delete A[L]}delete i[S]}}function _(S){if(i[S.id]===void 0)return;let A=i[S.id];for(let L in A){let P=A[L];for(let U in P)u(P[U].object),delete P[U];delete A[L]}delete i[S.id]}function T(S){for(let A in i){let L=i[A];if(L[S.id]===void 0)continue;let P=L[S.id];for(let U in P)u(P[U].object),delete P[U];delete L[S.id]}}function E(){M(),o=!0,s!==r&&(s=r,l(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:M,dispose:b,releaseStatesOfGeometry:_,releaseStatesOfProgram:T,initAttributes:y,enableAttribute:m,disableUnusedAttributes:w}}function Wx(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let p=0;for(let x=0;x<h;x++)p+=u[x];t.update(p,i,1)}function c(l,u,h,d){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<l.length;x++)o(l[x],u[x],d[x]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,d,0,h);let x=0;for(let y=0;y<h;y++)x+=u[y]*d[y];t.update(x,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Xx(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==jn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let E=T===Vs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Pi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Ii&&!E)}function c(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),g=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=x>0,_=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:v,maxFragmentUniforms:g,vertexTextures:b,maxSamples:_}}function qx(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Ci,a=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||i!==0||r;return r=d,i=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){let x=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,f=n.get(h);if(!r||x===null||x.length===0||s&&!m)s?u(null):l();else{let w=s?0:i,v=w*4,g=f.clippingState||null;c.value=g,g=u(x,d,v,p);for(let b=0;b!==v;++b)g[b]=t[b];f.clippingState=g,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,p,x){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=c.value,x!==!0||m===null){let f=p+y*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let v=0,g=p;v!==y;++v,g+=4)o.copy(h[v]).applyMatrix4(w,a),o.normal.toArray(m,g),m[g+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function Zx(n){let e=new WeakMap;function t(o,a){return a===xl?o.mapping=qr:a===yl&&(o.mapping=Zr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===xl||a===yl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new $a(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}function Yx(n){let e=[],t=[],i=[],r=n,s=n-qs+1+jd.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-qs?c=jd[o-n+qs-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,x=6,y=3,m=2,f=1,w=new Float32Array(y*x*p),v=new Float32Array(m*x*p),g=new Float32Array(f*x*p);for(let _=0;_<p;_++){let T=_%3*2/3-1,E=_>2?0:-1,M=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];w.set(M,y*x*_),v.set(d,m*x*_);let S=[_,_,_,_,_,_];g.set(S,f*x*_)}let b=new It;b.setAttribute("position",new Ht(w,y)),b.setAttribute("uv",new Ht(v,m)),b.setAttribute("faceIndex",new Ht(g,f)),e.push(b),r>qs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function np(n,e,t){let i=new Kn(n,e,t);return i.texture.mapping=Ho,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function tc(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Jx(n,e,t){let i=new Float32Array(Kr),r=new V(0,1,0);return new hn({name:"SphericalGaussianBlur",defines:{n:Kr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:yh(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function ip(){return new hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yh(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function rp(){return new hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function yh(){return`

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
	`}function $x(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===xl||c===yl,u=c===qr||c===Zr;if(l||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new ic(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new ic(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Kx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ks("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function jx(n,e,t,i){let r={},s=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",o),delete r[d.id];let p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let p in d)e.update(d[p],n.ARRAY_BUFFER)}function l(h){let d=[],p=h.index,x=h.attributes.position,y=0;if(p!==null){let w=p.array;y=p.version;for(let v=0,g=w.length;v<g;v+=3){let b=w[v+0],_=w[v+1],T=w[v+2];d.push(b,_,_,T,T,b)}}else if(x!==void 0){let w=x.array;y=x.version;for(let v=0,g=w.length/3-1;v<g;v+=3){let b=v+0,_=v+1,T=v+2;d.push(b,_,_,T,T,b)}}else return;let m=new($u(d)?ko:Io)(d,1);m.version=y;let f=s.get(h);f&&e.remove(f),s.set(h,m)}function u(h){let d=s.get(h);if(d){let p=h.index;p!==null&&d.version<p.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function ey(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,p){n.drawElements(i,p,s,d*o),t.update(p,i,1)}function l(d,p,x){x!==0&&(n.drawElementsInstanced(i,p,s,d*o,x),t.update(p,i,x))}function u(d,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,x);let m=0;for(let f=0;f<x;f++)m+=p[f];t.update(m,i,1)}function h(d,p,x,y){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/o,p[f],y[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,y,0,x);let f=0;for(let w=0;w<x;w++)f+=p[w]*y[w];t.update(f,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function ty(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function ny(n,e,t){let i=new WeakMap,r=new Pt;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let M=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],v=0;p===!0&&(v=1),x===!0&&(v=2),y===!0&&(v=3);let g=a.attributes.position.count*v,b=1;g>e.maxTextureSize&&(b=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let _=new Float32Array(g*b*4*h),T=new Lo(_,g,b,h);T.type=Ii,T.needsUpdate=!0;let E=v*4;for(let S=0;S<h;S++){let A=m[S],L=f[S],P=w[S],U=g*b*4*S;for(let z=0;z<A.count;z++){let k=z*E;p===!0&&(r.fromBufferAttribute(A,z),_[U+k+0]=r.x,_[U+k+1]=r.y,_[U+k+2]=r.z,_[U+k+3]=0),x===!0&&(r.fromBufferAttribute(L,z),_[U+k+4]=r.x,_[U+k+5]=r.y,_[U+k+6]=r.z,_[U+k+7]=0),y===!0&&(r.fromBufferAttribute(P,z),_[U+k+8]=r.x,_[U+k+9]=r.y,_[U+k+10]=r.z,_[U+k+11]=P.itemSize===4?r.w:1)}}d={count:h,texture:T,size:new at(g,b)},i.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let y=0;y<l.length;y++)p+=l[y];let x=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function iy(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return h}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}function Qs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=op[r];if(s===void 0&&(s=new Float32Array(r),op[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Wt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Xt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function sc(n,e){let t=ap[e];t===void 0&&(t=new Int32Array(e),ap[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ry(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function sy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2fv(this.addr,e),Xt(t,e)}}function oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;n.uniform3fv(this.addr,e),Xt(t,e)}}function ay(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4fv(this.addr,e),Xt(t,e)}}function ly(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,i))return;up.set(i),n.uniformMatrix2fv(this.addr,!1,up),Xt(t,i)}}function cy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,i))return;cp.set(i),n.uniformMatrix3fv(this.addr,!1,cp),Xt(t,i)}}function uy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,i))return;lp.set(i),n.uniformMatrix4fv(this.addr,!1,lp),Xt(t,i)}}function hy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function fy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2iv(this.addr,e),Xt(t,e)}}function dy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;n.uniform3iv(this.addr,e),Xt(t,e)}}function py(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4iv(this.addr,e),Xt(t,e)}}function my(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function gy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2uiv(this.addr,e),Xt(t,e)}}function xy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;n.uniform3uiv(this.addr,e),Xt(t,e)}}function yy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4uiv(this.addr,e),Xt(t,e)}}function vy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(sp.compareFunction=Zu,s=sp):s=Sp,t.setTexture2D(e||s,r)}function _y(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Tp,r)}function by(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Ap,r)}function My(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||wp,r)}function Sy(n){switch(n){case 5126:return ry;case 35664:return sy;case 35665:return oy;case 35666:return ay;case 35674:return ly;case 35675:return cy;case 35676:return uy;case 5124:case 35670:return hy;case 35667:case 35671:return fy;case 35668:case 35672:return dy;case 35669:case 35673:return py;case 5125:return my;case 36294:return gy;case 36295:return xy;case 36296:return yy;case 35678:case 36198:case 36298:case 36306:case 35682:return vy;case 35679:case 36299:case 36307:return _y;case 35680:case 36300:case 36308:case 36293:return by;case 36289:case 36303:case 36311:case 36292:return My}}function wy(n,e){n.uniform1fv(this.addr,e)}function Ty(n,e){let t=Qs(e,this.size,2);n.uniform2fv(this.addr,t)}function Ay(n,e){let t=Qs(e,this.size,3);n.uniform3fv(this.addr,t)}function Ey(n,e){let t=Qs(e,this.size,4);n.uniform4fv(this.addr,t)}function Cy(n,e){let t=Qs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ry(n,e){let t=Qs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ly(n,e){let t=Qs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Py(n,e){n.uniform1iv(this.addr,e)}function Iy(n,e){n.uniform2iv(this.addr,e)}function ky(n,e){n.uniform3iv(this.addr,e)}function Dy(n,e){n.uniform4iv(this.addr,e)}function Ny(n,e){n.uniform1uiv(this.addr,e)}function Uy(n,e){n.uniform2uiv(this.addr,e)}function Fy(n,e){n.uniform3uiv(this.addr,e)}function By(n,e){n.uniform4uiv(this.addr,e)}function Oy(n,e,t){let i=this.cache,r=e.length,s=sc(t,r);Wt(i,s)||(n.uniform1iv(this.addr,s),Xt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Sp,s[o])}function zy(n,e,t){let i=this.cache,r=e.length,s=sc(t,r);Wt(i,s)||(n.uniform1iv(this.addr,s),Xt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Tp,s[o])}function Vy(n,e,t){let i=this.cache,r=e.length,s=sc(t,r);Wt(i,s)||(n.uniform1iv(this.addr,s),Xt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Ap,s[o])}function Hy(n,e,t){let i=this.cache,r=e.length,s=sc(t,r);Wt(i,s)||(n.uniform1iv(this.addr,s),Xt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||wp,s[o])}function Gy(n){switch(n){case 5126:return wy;case 35664:return Ty;case 35665:return Ay;case 35666:return Ey;case 35674:return Cy;case 35675:return Ry;case 35676:return Ly;case 5124:case 35670:return Py;case 35667:case 35671:return Iy;case 35668:case 35672:return ky;case 35669:case 35673:return Dy;case 5125:return Ny;case 36294:return Uy;case 36295:return Fy;case 36296:return By;case 35678:case 36198:case 36298:case 36306:case 35682:return Oy;case 35679:case 36299:case 36307:return zy;case 35680:case 36300:case 36308:case 36293:return Vy;case 36289:case 36303:case 36311:case 36292:return Hy}}function hp(n,e){n.seq.push(e),n.map[e.id]=e}function Wy(n,e,t){let i=n.name,r=i.length;for(ch.lastIndex=0;;){let s=ch.exec(i),o=ch.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){hp(t,l===void 0?new uh(a,n,e):new hh(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new fh(a),hp(t,h)),t=h}}}function fp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function Zy(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function Qy(n){ot._getMatrix(dp,ot.workingColorSpace,n);let e=`mat3( ${dp.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case Eo:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function pp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Zy(n.getShaderSource(e),a)}else return s}function Yy(n,e){let t=Qy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Jy(n,e){let t;switch(e){case Ld:t="Linear";break;case Pd:t="Reinhard";break;case Id:t="Cineon";break;case kd:t="ACESFilmic";break;case Nd:t="AgX";break;case Ud:t="Neutral";break;case Dd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function $y(){ot.getLuminanceCoefficients(nc);let n=nc.x.toFixed(4),e=nc.y.toFixed(4),t=nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ky(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qo).join(`
`)}function jy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ev(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Qo(n){return n!==""}function mp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function gp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function dh(n){return n.replace(tv,iv)}function iv(n,e){let t=$e[e];if(t===void 0){let i=nv.get(e);if(i!==void 0)t=$e[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return dh(t)}function xp(n){return n.replace(rv,sv)}function sv(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function yp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function ov(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Iu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===cd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ri&&(e="SHADOWMAP_TYPE_VSM"),e}function av(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case qr:case Zr:e="ENVMAP_TYPE_CUBE";break;case Ho:e="ENVMAP_TYPE_CUBE_UV";break}return e}function lv(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Zr&&(e="ENVMAP_MODE_REFRACTION"),e}function cv(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Uu:e="ENVMAP_BLENDING_MULTIPLY";break;case Cd:e="ENVMAP_BLENDING_MIX";break;case Rd:e="ENVMAP_BLENDING_ADD";break}return e}function uv(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function hv(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=ov(t),l=av(t),u=lv(t),h=cv(t),d=uv(t),p=Ky(t),x=jy(s),y=r.createProgram(),m,f,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Qo).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Qo).join(`
`),f.length>0&&(f+=`
`)):(m=[yp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qo).join(`
`),f=[yp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==er?"#define TONE_MAPPING":"",t.toneMapping!==er?$e.tonemapping_pars_fragment:"",t.toneMapping!==er?Jy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,Yy("linearToOutputTexel",t.outputColorSpace),$y(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qo).join(`
`)),o=dh(o),o=mp(o,t),o=gp(o,t),a=dh(a),a=mp(a,t),a=gp(a,t),o=xp(o),a=xp(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Qu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=w+m+o,g=w+f+a,b=fp(r,r.VERTEX_SHADER,v),_=fp(r,r.FRAGMENT_SHADER,g);r.attachShader(y,b),r.attachShader(y,_),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function T(A){if(n.debug.checkShaderErrors){let L=r.getProgramInfoLog(y)||"",P=r.getShaderInfoLog(b)||"",U=r.getShaderInfoLog(_)||"",z=L.trim(),k=P.trim(),D=U.trim(),F=!0,G=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,y,b,_);else{let O=pp(r,b,"vertex"),N=pp(r,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+z+`
`+O+`
`+N)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(k===""||D==="")&&(G=!1);G&&(A.diagnostics={runnable:F,programLog:z,vertexShader:{log:k,prefix:m},fragmentShader:{log:D,prefix:f}})}r.deleteShader(b),r.deleteShader(_),E=new Zs(r,y),M=ev(r,y)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(y,Xy)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qy++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=b,this.fragmentShader=_,this}function dv(n,e,t,i,r,s,o){let a=new Po,c=new ph,l=new Set,u=[],h=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,S,A,L,P){let U=L.fog,z=P.geometry,k=M.isMeshStandardMaterial?L.environment:null,D=(M.isMeshStandardMaterial?t:e).get(M.envMap||k),F=D&&D.mapping===Ho?D.image.height:null,G=x[M.type];M.precision!==null&&(p=r.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let O=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,N=O!==void 0?O.length:0,$=0;z.morphAttributes.position!==void 0&&($=1),z.morphAttributes.normal!==void 0&&($=2),z.morphAttributes.color!==void 0&&($=3);let oe,de,ie,Q;if(G){let dt=ki[G];oe=dt.vertexShader,de=dt.fragmentShader}else oe=M.vertexShader,de=M.fragmentShader,c.update(M),ie=c.getVertexShaderID(M),Q=c.getFragmentShaderID(M);let j=n.getRenderTarget(),pe=n.state.buffers.depth.getReversed(),ae=P.isInstancedMesh===!0,me=P.isBatchedMesh===!0,Me=!!M.map,_t=!!M.matcap,B=!!D,nt=!!M.aoMap,Fe=!!M.lightMap,De=!!M.bumpMap,Ae=!!M.normalMap,ft=!!M.displacementMap,Ee=!!M.emissiveMap,qe=!!M.metalnessMap,xe=!!M.roughnessMap,Ve=M.anisotropy>0,I=M.clearcoat>0,C=M.dispersion>0,Z=M.iridescence>0,ee=M.sheen>0,ne=M.transmission>0,K=Ve&&!!M.anisotropyMap,Se=I&&!!M.clearcoatMap,ce=I&&!!M.clearcoatNormalMap,Re=I&&!!M.clearcoatRoughnessMap,Ie=Z&&!!M.iridescenceMap,ue=Z&&!!M.iridescenceThicknessMap,ye=ee&&!!M.sheenColorMap,He=ee&&!!M.sheenRoughnessMap,Le=!!M.specularMap,_e=!!M.specularColorMap,Je=!!M.specularIntensityMap,H=ne&&!!M.transmissionMap,fe=ne&&!!M.thicknessMap,ge=!!M.gradientMap,Ce=!!M.alphaMap,le=M.alphaTest>0,te=!!M.alphaHash,ke=!!M.extensions,Qe=er;M.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Qe=n.toneMapping);let St={shaderID:G,shaderType:M.type,shaderName:M.name,vertexShader:oe,fragmentShader:de,defines:M.defines,customVertexShaderID:ie,customFragmentShaderID:Q,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:me,batchingColor:me&&P._colorsTexture!==null,instancing:ae,instancingColor:ae&&P.instanceColor!==null,instancingMorph:ae&&P.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Gr,alphaToCoverage:!!M.alphaToCoverage,map:Me,matcap:_t,envMap:B,envMapMode:B&&D.mapping,envMapCubeUVHeight:F,aoMap:nt,lightMap:Fe,bumpMap:De,normalMap:Ae,displacementMap:d&&ft,emissiveMap:Ee,normalMapObjectSpace:Ae&&M.normalMapType===zd,normalMapTangentSpace:Ae&&M.normalMapType===qu,metalnessMap:qe,roughnessMap:xe,anisotropy:Ve,anisotropyMap:K,clearcoat:I,clearcoatMap:Se,clearcoatNormalMap:ce,clearcoatRoughnessMap:Re,dispersion:C,iridescence:Z,iridescenceMap:Ie,iridescenceThicknessMap:ue,sheen:ee,sheenColorMap:ye,sheenRoughnessMap:He,specularMap:Le,specularColorMap:_e,specularIntensityMap:Je,transmission:ne,transmissionMap:H,thicknessMap:fe,gradientMap:ge,opaque:M.transparent===!1&&M.blending===Vr&&M.alphaToCoverage===!1,alphaMap:Ce,alphaTest:le,alphaHash:te,combine:M.combine,mapUv:Me&&y(M.map.channel),aoMapUv:nt&&y(M.aoMap.channel),lightMapUv:Fe&&y(M.lightMap.channel),bumpMapUv:De&&y(M.bumpMap.channel),normalMapUv:Ae&&y(M.normalMap.channel),displacementMapUv:ft&&y(M.displacementMap.channel),emissiveMapUv:Ee&&y(M.emissiveMap.channel),metalnessMapUv:qe&&y(M.metalnessMap.channel),roughnessMapUv:xe&&y(M.roughnessMap.channel),anisotropyMapUv:K&&y(M.anisotropyMap.channel),clearcoatMapUv:Se&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:ce&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:He&&y(M.sheenRoughnessMap.channel),specularMapUv:Le&&y(M.specularMap.channel),specularColorMapUv:_e&&y(M.specularColorMap.channel),specularIntensityMapUv:Je&&y(M.specularIntensityMap.channel),transmissionMapUv:H&&y(M.transmissionMap.channel),thicknessMapUv:fe&&y(M.thicknessMap.channel),alphaMapUv:Ce&&y(M.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Ae||Ve),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!z.attributes.uv&&(Me||Ce),fog:!!U,useFog:M.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:pe,skinning:P.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:$,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Qe,decodeVideoTexture:Me&&M.map.isVideoTexture===!0&&ot.getTransfer(M.map.colorSpace)===pt,decodeVideoTextureEmissive:Ee&&M.emissiveMap.isVideoTexture===!0&&ot.getTransfer(M.emissiveMap.colorSpace)===pt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===mt,flipSided:M.side===fn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ke&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&M.extensions.multiDraw===!0||me)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return St.vertexUv1s=l.has(1),St.vertexUv2s=l.has(2),St.vertexUv3s=l.has(3),l.clear(),St}function f(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let A in M.defines)S.push(A),S.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(w(S,M),v(S,M),S.push(n.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function w(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function v(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function g(M){let S=x[M.type],A;if(S){let L=ki[S];A=$d.clone(L.uniforms)}else A=M.uniforms;return A}function b(M,S){let A;for(let L=0,P=u.length;L<P;L++){let U=u[L];if(U.cacheKey===S){A=U,++A.usedTimes;break}}return A===void 0&&(A=new hv(n,S,M,s),u.push(A)),A}function _(M){if(--M.usedTimes===0){let S=u.indexOf(M);u[S]=u[u.length-1],u.pop(),M.destroy()}}function T(M){c.remove(M)}function E(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:g,acquireProgram:b,releaseProgram:_,releaseShaderCache:T,programs:u,dispose:E}}function pv(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function mv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function vp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function _p(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h,d,p,x,y,m){let f=n[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:x,renderOrder:h.renderOrder,z:y,group:m},n[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=x,f.renderOrder=h.renderOrder,f.z=y,f.group=m),e++,f}function a(h,d,p,x,y,m){let f=o(h,d,p,x,y,m);p.transmission>0?i.push(f):p.transparent===!0?r.push(f):t.push(f)}function c(h,d,p,x,y,m){let f=o(h,d,p,x,y,m);p.transmission>0?i.unshift(f):p.transparent===!0?r.unshift(f):t.unshift(f)}function l(h,d){t.length>1&&t.sort(h||mv),i.length>1&&i.sort(d||vp),r.length>1&&r.sort(d||vp)}function u(){for(let h=e,d=n.length;h<d;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function gv(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new _p,n.set(i,[o])):r>=s.length?(o=new _p,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function xv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new re};break;case"SpotLight":t={position:new V,direction:new V,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new re,groundColor:new re};break;case"RectAreaLight":t={color:new re,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function yv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function _v(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function bv(n){let e=new xv,t=yv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new V);let r=new V,s=new Ut,o=new Ut;function a(l){let u=0,h=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let p=0,x=0,y=0,m=0,f=0,w=0,v=0,g=0,b=0,_=0,T=0;l.sort(_v);for(let M=0,S=l.length;M<S;M++){let A=l[M],L=A.color,P=A.intensity,U=A.distance,z=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=L.r*P,h+=L.g*P,d+=L.b*P;else if(A.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(A.sh.coefficients[k],P);T++}else if(A.isDirectionalLight){let k=e.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let D=A.shadow,F=t.get(A);F.shadowIntensity=D.intensity,F.shadowBias=D.bias,F.shadowNormalBias=D.normalBias,F.shadowRadius=D.radius,F.shadowMapSize=D.mapSize,i.directionalShadow[p]=F,i.directionalShadowMap[p]=z,i.directionalShadowMatrix[p]=A.shadow.matrix,w++}i.directional[p]=k,p++}else if(A.isSpotLight){let k=e.get(A);k.position.setFromMatrixPosition(A.matrixWorld),k.color.copy(L).multiplyScalar(P),k.distance=U,k.coneCos=Math.cos(A.angle),k.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),k.decay=A.decay,i.spot[y]=k;let D=A.shadow;if(A.map&&(i.spotLightMap[b]=A.map,b++,D.updateMatrices(A),A.castShadow&&_++),i.spotLightMatrix[y]=D.matrix,A.castShadow){let F=t.get(A);F.shadowIntensity=D.intensity,F.shadowBias=D.bias,F.shadowNormalBias=D.normalBias,F.shadowRadius=D.radius,F.shadowMapSize=D.mapSize,i.spotShadow[y]=F,i.spotShadowMap[y]=z,g++}y++}else if(A.isRectAreaLight){let k=e.get(A);k.color.copy(L).multiplyScalar(P),k.halfWidth.set(A.width*.5,0,0),k.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=k,m++}else if(A.isPointLight){let k=e.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),k.distance=A.distance,k.decay=A.decay,A.castShadow){let D=A.shadow,F=t.get(A);F.shadowIntensity=D.intensity,F.shadowBias=D.bias,F.shadowNormalBias=D.normalBias,F.shadowRadius=D.radius,F.shadowMapSize=D.mapSize,F.shadowCameraNear=D.camera.near,F.shadowCameraFar=D.camera.far,i.pointShadow[x]=F,i.pointShadowMap[x]=z,i.pointShadowMatrix[x]=A.shadow.matrix,v++}i.point[x]=k,x++}else if(A.isHemisphereLight){let k=e.get(A);k.skyColor.copy(A.color).multiplyScalar(P),k.groundColor.copy(A.groundColor).multiplyScalar(P),i.hemi[f]=k,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let E=i.hash;(E.directionalLength!==p||E.pointLength!==x||E.spotLength!==y||E.rectAreaLength!==m||E.hemiLength!==f||E.numDirectionalShadows!==w||E.numPointShadows!==v||E.numSpotShadows!==g||E.numSpotMaps!==b||E.numLightProbes!==T)&&(i.directional.length=p,i.spot.length=y,i.rectArea.length=m,i.point.length=x,i.hemi.length=f,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=g,i.spotShadowMap.length=g,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=g+b-_,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=T,E.directionalLength=p,E.pointLength=x,E.spotLength=y,E.rectAreaLength=m,E.hemiLength=f,E.numDirectionalShadows=w,E.numPointShadows=v,E.numSpotShadows=g,E.numSpotMaps=b,E.numLightProbes=T,i.version=vv++)}function c(l,u){let h=0,d=0,p=0,x=0,y=0,m=u.matrixWorldInverse;for(let f=0,w=l.length;f<w;f++){let v=l[f];if(v.isDirectionalLight){let g=i.directional[h];g.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(m),h++}else if(v.isSpotLight){let g=i.spot[p];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(m),g.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let g=i.rectArea[x];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),g.halfWidth.set(v.width*.5,0,0),g.halfHeight.set(0,v.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let g=i.point[d];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let g=i.hemi[y];g.direction.setFromMatrixPosition(v.matrixWorld),g.direction.transformDirection(m),y++}}}return{setup:a,setupView:c,state:i}}function bp(n){let e=new bv(n),t=[],i=[];function r(u){l.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Mv(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new bp(n),e.set(r,[a])):s>=o.length?(a=new bp(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function Tv(n,e,t){let i=new Fo,r=new at,s=new at,o=new Pt,a=new Ka({depthPacking:Od}),c=new ja,l={},u=t.maxTextureSize,h={[$i]:fn,[fn]:$i,[mt]:mt},d=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:Sv,fragmentShader:wv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new It;x.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new st(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Iu;let f=this.type;this.render=function(_,T,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;let M=n.getRenderTarget(),S=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),L=n.state;L.setBlending(xi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=f!==Ri&&this.type===Ri,U=f===Ri&&this.type!==Ri;for(let z=0,k=_.length;z<k;z++){let D=_[z],F=D.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",D,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);let G=F.getFrameExtents();if(r.multiply(G),s.copy(F.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/G.x),r.x=s.x*G.x,F.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/G.y),r.y=s.y*G.y,F.mapSize.y=s.y)),F.map===null||P===!0||U===!0){let N=this.type!==Ri?{minFilter:$n,magFilter:$n}:{};F.map!==null&&F.map.dispose(),F.map=new Kn(r.x,r.y,N),F.map.texture.name=D.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();let O=F.getViewportCount();for(let N=0;N<O;N++){let $=F.getViewport(N);o.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),L.viewport(o),F.updateMatrices(D,N),i=F.getFrustum(),g(T,E,F.camera,D,this.type)}F.isPointLightShadow!==!0&&this.type===Ri&&w(F,E),F.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(M,S,A)};function w(_,T){let E=e.update(y);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Kn(r.x,r.y)),d.uniforms.shadow_pass.value=_.map.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(T,null,E,d,y,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value=_.mapSize,p.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(T,null,E,p,y,null)}function v(_,T,E,M){let S=null,A=E.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(A!==void 0)S=A;else if(S=E.isPointLight===!0?c:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let L=S.uuid,P=T.uuid,U=l[L];U===void 0&&(U={},l[L]=U);let z=U[P];z===void 0&&(z=S.clone(),U[P]=z,T.addEventListener("dispose",b)),S=z}if(S.visible=T.visible,S.wireframe=T.wireframe,M===Ri?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:h[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,E.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let L=n.properties.get(S);L.light=E}return S}function g(_,T,E,M,S){if(_.visible===!1)return;if(_.layers.test(T.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&S===Ri)&&(!_.frustumCulled||i.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,_.matrixWorld);let P=e.update(_),U=_.material;if(Array.isArray(U)){let z=P.groups;for(let k=0,D=z.length;k<D;k++){let F=z[k],G=U[F.materialIndex];if(G&&G.visible){let O=v(_,G,M,S);_.onBeforeShadow(n,_,T,E,P,O,F),n.renderBufferDirect(E,null,P,O,_,F),_.onAfterShadow(n,_,T,E,P,O,F)}}}else if(U.visible){let z=v(_,U,M,S);_.onBeforeShadow(n,_,T,E,P,z,null),n.renderBufferDirect(E,null,P,z,_,null),_.onAfterShadow(n,_,T,E,P,z,null)}}let L=_.children;for(let P=0,U=L.length;P<U;P++)g(L[P],T,E,M,S)}function b(_){_.target.removeEventListener("dispose",b);for(let E in l){let M=l[E],S=_.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}function Ev(n,e){function t(){let H=!1,fe=new Pt,ge=null,Ce=new Pt(0,0,0,0);return{setMask:function(le){ge!==le&&!H&&(n.colorMask(le,le,le,le),ge=le)},setLocked:function(le){H=le},setClear:function(le,te,ke,Qe,St){St===!0&&(le*=Qe,te*=Qe,ke*=Qe),fe.set(le,te,ke,Qe),Ce.equals(fe)===!1&&(n.clearColor(le,te,ke,Qe),Ce.copy(fe))},reset:function(){H=!1,ge=null,Ce.set(-1,0,0,0)}}}function i(){let H=!1,fe=!1,ge=null,Ce=null,le=null;return{setReversed:function(te){if(fe!==te){let ke=e.get("EXT_clip_control");te?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),fe=te;let Qe=le;le=null,this.setClear(Qe)}},getReversed:function(){return fe},setTest:function(te){te?j(n.DEPTH_TEST):pe(n.DEPTH_TEST)},setMask:function(te){ge!==te&&!H&&(n.depthMask(te),ge=te)},setFunc:function(te){if(fe&&(te=Av[te]),Ce!==te){switch(te){case ul:n.depthFunc(n.NEVER);break;case hl:n.depthFunc(n.ALWAYS);break;case fl:n.depthFunc(n.LESS);break;case Hr:n.depthFunc(n.LEQUAL);break;case dl:n.depthFunc(n.EQUAL);break;case pl:n.depthFunc(n.GEQUAL);break;case ml:n.depthFunc(n.GREATER);break;case gl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ce=te}},setLocked:function(te){H=te},setClear:function(te){le!==te&&(fe&&(te=1-te),n.clearDepth(te),le=te)},reset:function(){H=!1,ge=null,Ce=null,le=null,fe=!1}}}function r(){let H=!1,fe=null,ge=null,Ce=null,le=null,te=null,ke=null,Qe=null,St=null;return{setTest:function(dt){H||(dt?j(n.STENCIL_TEST):pe(n.STENCIL_TEST))},setMask:function(dt){fe!==dt&&!H&&(n.stencilMask(dt),fe=dt)},setFunc:function(dt,Wi,wi){(ge!==dt||Ce!==Wi||le!==wi)&&(n.stencilFunc(dt,Wi,wi),ge=dt,Ce=Wi,le=wi)},setOp:function(dt,Wi,wi){(te!==dt||ke!==Wi||Qe!==wi)&&(n.stencilOp(dt,Wi,wi),te=dt,ke=Wi,Qe=wi)},setLocked:function(dt){H=dt},setClear:function(dt){St!==dt&&(n.clearStencil(dt),St=dt)},reset:function(){H=!1,fe=null,ge=null,Ce=null,le=null,te=null,ke=null,Qe=null,St=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,p=[],x=null,y=!1,m=null,f=null,w=null,v=null,g=null,b=null,_=null,T=new re(0,0,0),E=0,M=!1,S=null,A=null,L=null,P=null,U=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,D=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(F)[1]),k=D>=1):F.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),k=D>=2);let G=null,O={},N=n.getParameter(n.SCISSOR_BOX),$=n.getParameter(n.VIEWPORT),oe=new Pt().fromArray(N),de=new Pt().fromArray($);function ie(H,fe,ge,Ce){let le=new Uint8Array(4),te=n.createTexture();n.bindTexture(H,te),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<ge;ke++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(fe,0,n.RGBA,1,1,Ce,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(fe+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return te}let Q={};Q[n.TEXTURE_2D]=ie(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(n.DEPTH_TEST),o.setFunc(Hr),De(!1),Ae(Pu),j(n.CULL_FACE),nt(xi);function j(H){u[H]!==!0&&(n.enable(H),u[H]=!0)}function pe(H){u[H]!==!1&&(n.disable(H),u[H]=!1)}function ae(H,fe){return h[H]!==fe?(n.bindFramebuffer(H,fe),h[H]=fe,H===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=fe),H===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=fe),!0):!1}function me(H,fe){let ge=p,Ce=!1;if(H){ge=d.get(fe),ge===void 0&&(ge=[],d.set(fe,ge));let le=H.textures;if(ge.length!==le.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let te=0,ke=le.length;te<ke;te++)ge[te]=n.COLOR_ATTACHMENT0+te;ge.length=le.length,Ce=!0}}else ge[0]!==n.BACK&&(ge[0]=n.BACK,Ce=!0);Ce&&n.drawBuffers(ge)}function Me(H){return x!==H?(n.useProgram(H),x=H,!0):!1}let _t={[vr]:n.FUNC_ADD,[hd]:n.FUNC_SUBTRACT,[fd]:n.FUNC_REVERSE_SUBTRACT};_t[dd]=n.MIN,_t[pd]=n.MAX;let B={[md]:n.ZERO,[gd]:n.ONE,[xd]:n.SRC_COLOR,[Va]:n.SRC_ALPHA,[Sd]:n.SRC_ALPHA_SATURATE,[bd]:n.DST_COLOR,[vd]:n.DST_ALPHA,[yd]:n.ONE_MINUS_SRC_COLOR,[Ha]:n.ONE_MINUS_SRC_ALPHA,[Md]:n.ONE_MINUS_DST_COLOR,[_d]:n.ONE_MINUS_DST_ALPHA,[wd]:n.CONSTANT_COLOR,[Td]:n.ONE_MINUS_CONSTANT_COLOR,[Ad]:n.CONSTANT_ALPHA,[Ed]:n.ONE_MINUS_CONSTANT_ALPHA};function nt(H,fe,ge,Ce,le,te,ke,Qe,St,dt){if(H===xi){y===!0&&(pe(n.BLEND),y=!1);return}if(y===!1&&(j(n.BLEND),y=!0),H!==ud){if(H!==m||dt!==M){if((f!==vr||g!==vr)&&(n.blendEquation(n.FUNC_ADD),f=vr,g=vr),dt)switch(H){case Vr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ku:n.blendFunc(n.ONE,n.ONE);break;case Du:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ku:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Du:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}w=null,v=null,b=null,_=null,T.set(0,0,0),E=0,m=H,M=dt}return}le=le||fe,te=te||ge,ke=ke||Ce,(fe!==f||le!==g)&&(n.blendEquationSeparate(_t[fe],_t[le]),f=fe,g=le),(ge!==w||Ce!==v||te!==b||ke!==_)&&(n.blendFuncSeparate(B[ge],B[Ce],B[te],B[ke]),w=ge,v=Ce,b=te,_=ke),(Qe.equals(T)===!1||St!==E)&&(n.blendColor(Qe.r,Qe.g,Qe.b,St),T.copy(Qe),E=St),m=H,M=!1}function Fe(H,fe){H.side===mt?pe(n.CULL_FACE):j(n.CULL_FACE);let ge=H.side===fn;fe&&(ge=!ge),De(ge),H.blending===Vr&&H.transparent===!1?nt(xi):nt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),s.setMask(H.colorWrite);let Ce=H.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ee(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):pe(n.SAMPLE_ALPHA_TO_COVERAGE)}function De(H){S!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),S=H)}function Ae(H){H!==ad?(j(n.CULL_FACE),H!==A&&(H===Pu?n.cullFace(n.BACK):H===ld?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pe(n.CULL_FACE),A=H}function ft(H){H!==L&&(k&&n.lineWidth(H),L=H)}function Ee(H,fe,ge){H?(j(n.POLYGON_OFFSET_FILL),(P!==fe||U!==ge)&&(n.polygonOffset(fe,ge),P=fe,U=ge)):pe(n.POLYGON_OFFSET_FILL)}function qe(H){H?j(n.SCISSOR_TEST):pe(n.SCISSOR_TEST)}function xe(H){H===void 0&&(H=n.TEXTURE0+z-1),G!==H&&(n.activeTexture(H),G=H)}function Ve(H,fe,ge){ge===void 0&&(G===null?ge=n.TEXTURE0+z-1:ge=G);let Ce=O[ge];Ce===void 0&&(Ce={type:void 0,texture:void 0},O[ge]=Ce),(Ce.type!==H||Ce.texture!==fe)&&(G!==ge&&(n.activeTexture(ge),G=ge),n.bindTexture(H,fe||Q[H]),Ce.type=H,Ce.texture=fe)}function I(){let H=O[G];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function C(){try{n.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Z(){try{n.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ee(){try{n.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ne(){try{n.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Se(){try{n.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ce(){try{n.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Re(){try{n.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ie(){try{n.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ue(){try{n.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ye(H){oe.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),oe.copy(H))}function He(H){de.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),de.copy(H))}function Le(H,fe){let ge=l.get(fe);ge===void 0&&(ge=new WeakMap,l.set(fe,ge));let Ce=ge.get(H);Ce===void 0&&(Ce=n.getUniformBlockIndex(fe,H.name),ge.set(H,Ce))}function _e(H,fe){let Ce=l.get(fe).get(H);c.get(fe)!==Ce&&(n.uniformBlockBinding(fe,Ce,H.__bindingPointIndex),c.set(fe,Ce))}function Je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},G=null,O={},h={},d=new WeakMap,p=[],x=null,y=!1,m=null,f=null,w=null,v=null,g=null,b=null,_=null,T=new re(0,0,0),E=0,M=!1,S=null,A=null,L=null,P=null,U=null,oe.set(0,0,n.canvas.width,n.canvas.height),de.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:j,disable:pe,bindFramebuffer:ae,drawBuffers:me,useProgram:Me,setBlending:nt,setMaterial:Fe,setFlipSided:De,setCullFace:Ae,setLineWidth:ft,setPolygonOffset:Ee,setScissorTest:qe,activeTexture:xe,bindTexture:Ve,unbindTexture:I,compressedTexImage2D:C,compressedTexImage3D:Z,texImage2D:Ie,texImage3D:ue,updateUBOMapping:Le,uniformBlockBinding:_e,texStorage2D:ce,texStorage3D:Re,texSubImage2D:ee,texSubImage3D:ne,compressedTexSubImage2D:K,compressedTexSubImage3D:Se,scissor:ye,viewport:He,reset:Je}}function Cv(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new at,u=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,C){return p?new OffscreenCanvas(I,C):Ro("canvas")}function y(I,C,Z){let ee=1,ne=Ve(I);if((ne.width>Z||ne.height>Z)&&(ee=Z/Math.max(ne.width,ne.height)),ee<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let K=Math.floor(ee*ne.width),Se=Math.floor(ee*ne.height);h===void 0&&(h=x(K,Se));let ce=C?x(K,Se):h;return ce.width=K,ce.height=Se,ce.getContext("2d").drawImage(I,0,0,K,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+K+"x"+Se+")."),ce}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),I;return I}function m(I){return I.generateMipmaps}function f(I){n.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(I,C,Z,ee,ne=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let K=C;if(C===n.RED&&(Z===n.FLOAT&&(K=n.R32F),Z===n.HALF_FLOAT&&(K=n.R16F),Z===n.UNSIGNED_BYTE&&(K=n.R8)),C===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(K=n.R8UI),Z===n.UNSIGNED_SHORT&&(K=n.R16UI),Z===n.UNSIGNED_INT&&(K=n.R32UI),Z===n.BYTE&&(K=n.R8I),Z===n.SHORT&&(K=n.R16I),Z===n.INT&&(K=n.R32I)),C===n.RG&&(Z===n.FLOAT&&(K=n.RG32F),Z===n.HALF_FLOAT&&(K=n.RG16F),Z===n.UNSIGNED_BYTE&&(K=n.RG8)),C===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(K=n.RG8UI),Z===n.UNSIGNED_SHORT&&(K=n.RG16UI),Z===n.UNSIGNED_INT&&(K=n.RG32UI),Z===n.BYTE&&(K=n.RG8I),Z===n.SHORT&&(K=n.RG16I),Z===n.INT&&(K=n.RG32I)),C===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(K=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(K=n.RGB16UI),Z===n.UNSIGNED_INT&&(K=n.RGB32UI),Z===n.BYTE&&(K=n.RGB8I),Z===n.SHORT&&(K=n.RGB16I),Z===n.INT&&(K=n.RGB32I)),C===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),Z===n.UNSIGNED_INT&&(K=n.RGBA32UI),Z===n.BYTE&&(K=n.RGBA8I),Z===n.SHORT&&(K=n.RGBA16I),Z===n.INT&&(K=n.RGBA32I)),C===n.RGB&&(Z===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),C===n.RGBA){let Se=ne?Eo:ot.getTransfer(ee);Z===n.FLOAT&&(K=n.RGBA32F),Z===n.HALF_FLOAT&&(K=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(K=Se===pt?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function g(I,C){let Z;return I?C===null||C===wr||C===Hs?Z=n.DEPTH24_STENCIL8:C===Ii?Z=n.DEPTH32F_STENCIL8:C===zs&&(Z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===wr||C===Hs?Z=n.DEPTH_COMPONENT24:C===Ii?Z=n.DEPTH_COMPONENT32F:C===zs&&(Z=n.DEPTH_COMPONENT16),Z}function b(I,C){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==$n&&I.minFilter!==pi?Math.log2(Math.max(C.width,C.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?C.mipmaps.length:1}function _(I){let C=I.target;C.removeEventListener("dispose",_),E(C),C.isVideoTexture&&u.delete(C)}function T(I){let C=I.target;C.removeEventListener("dispose",T),S(C)}function E(I){let C=i.get(I);if(C.__webglInit===void 0)return;let Z=I.source,ee=d.get(Z);if(ee){let ne=ee[C.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&M(I),Object.keys(ee).length===0&&d.delete(Z)}i.remove(I)}function M(I){let C=i.get(I);n.deleteTexture(C.__webglTexture);let Z=I.source,ee=d.get(Z);delete ee[C.__cacheKey],o.memory.textures--}function S(I){let C=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(C.__webglFramebuffer[ee]))for(let ne=0;ne<C.__webglFramebuffer[ee].length;ne++)n.deleteFramebuffer(C.__webglFramebuffer[ee][ne]);else n.deleteFramebuffer(C.__webglFramebuffer[ee]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[ee])}else{if(Array.isArray(C.__webglFramebuffer))for(let ee=0;ee<C.__webglFramebuffer.length;ee++)n.deleteFramebuffer(C.__webglFramebuffer[ee]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ee=0;ee<C.__webglColorRenderbuffer.length;ee++)C.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[ee]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let Z=I.textures;for(let ee=0,ne=Z.length;ee<ne;ee++){let K=i.get(Z[ee]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(Z[ee])}i.remove(I)}let A=0;function L(){A=0}function P(){let I=A;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),A+=1,I}function U(I){let C=[];return C.push(I.wrapS),C.push(I.wrapT),C.push(I.wrapR||0),C.push(I.magFilter),C.push(I.minFilter),C.push(I.anisotropy),C.push(I.internalFormat),C.push(I.format),C.push(I.type),C.push(I.generateMipmaps),C.push(I.premultiplyAlpha),C.push(I.flipY),C.push(I.unpackAlignment),C.push(I.colorSpace),C.join()}function z(I,C){let Z=i.get(I);if(I.isVideoTexture&&qe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Z.__version!==I.version){let ee=I.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(Z,I,C);return}}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+C)}function k(I,C){let Z=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){Q(Z,I,C);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+C)}function D(I,C){let Z=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){Q(Z,I,C);return}t.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+C)}function F(I,C){let Z=i.get(I);if(I.version>0&&Z.__version!==I.version){j(Z,I,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+C)}let G={[Ga]:n.REPEAT,[yr]:n.CLAMP_TO_EDGE,[Wa]:n.MIRRORED_REPEAT},O={[$n]:n.NEAREST,[Fd]:n.NEAREST_MIPMAP_NEAREST,[Go]:n.NEAREST_MIPMAP_LINEAR,[pi]:n.LINEAR,[vl]:n.LINEAR_MIPMAP_NEAREST,[Li]:n.LINEAR_MIPMAP_LINEAR},N={[Vd]:n.NEVER,[Zd]:n.ALWAYS,[Hd]:n.LESS,[Zu]:n.LEQUAL,[Gd]:n.EQUAL,[qd]:n.GEQUAL,[Wd]:n.GREATER,[Xd]:n.NOTEQUAL};function $(I,C){if(C.type===Ii&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===pi||C.magFilter===vl||C.magFilter===Go||C.magFilter===Li||C.minFilter===pi||C.minFilter===vl||C.minFilter===Go||C.minFilter===Li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,G[C.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,G[C.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,G[C.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,O[C.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,O[C.minFilter]),C.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,N[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===$n||C.minFilter!==Go&&C.minFilter!==Li||C.type===Ii&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function oe(I,C){let Z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,C.addEventListener("dispose",_));let ee=C.source,ne=d.get(ee);ne===void 0&&(ne={},d.set(ee,ne));let K=U(C);if(K!==I.__cacheKey){ne[K]===void 0&&(ne[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),ne[K].usedTimes++;let Se=ne[I.__cacheKey];Se!==void 0&&(ne[I.__cacheKey].usedTimes--,Se.usedTimes===0&&M(C)),I.__cacheKey=K,I.__webglTexture=ne[K].texture}return Z}function de(I,C,Z){return Math.floor(Math.floor(I/Z)/C)}function ie(I,C,Z,ee){let K=I.updateRanges;if(K.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,Z,ee,C.data);else{K.sort((ue,ye)=>ue.start-ye.start);let Se=0;for(let ue=1;ue<K.length;ue++){let ye=K[Se],He=K[ue],Le=ye.start+ye.count,_e=de(He.start,C.width,4),Je=de(ye.start,C.width,4);He.start<=Le+1&&_e===Je&&de(He.start+He.count-1,C.width,4)===_e?ye.count=Math.max(ye.count,He.start+He.count-ye.start):(++Se,K[Se]=He)}K.length=Se+1;let ce=n.getParameter(n.UNPACK_ROW_LENGTH),Re=n.getParameter(n.UNPACK_SKIP_PIXELS),Ie=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let ue=0,ye=K.length;ue<ye;ue++){let He=K[ue],Le=Math.floor(He.start/4),_e=Math.ceil(He.count/4),Je=Le%C.width,H=Math.floor(Le/C.width),fe=_e,ge=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Je),n.pixelStorei(n.UNPACK_SKIP_ROWS,H),t.texSubImage2D(n.TEXTURE_2D,0,Je,H,fe,ge,Z,ee,C.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ce),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Re),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ie)}}function Q(I,C,Z){let ee=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ee=n.TEXTURE_3D);let ne=oe(I,C),K=C.source;t.bindTexture(ee,I.__webglTexture,n.TEXTURE0+Z);let Se=i.get(K);if(K.version!==Se.__version||ne===!0){t.activeTexture(n.TEXTURE0+Z);let ce=ot.getPrimaries(ot.workingColorSpace),Re=C.colorSpace===tr?null:ot.getPrimaries(C.colorSpace),Ie=C.colorSpace===tr||ce===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let ue=y(C.image,!1,r.maxTextureSize);ue=xe(C,ue);let ye=s.convert(C.format,C.colorSpace),He=s.convert(C.type),Le=v(C.internalFormat,ye,He,C.colorSpace,C.isVideoTexture);$(ee,C);let _e,Je=C.mipmaps,H=C.isVideoTexture!==!0,fe=Se.__version===void 0||ne===!0,ge=K.dataReady,Ce=b(C,ue);if(C.isDepthTexture)Le=g(C.format===Gs,C.type),fe&&(H?t.texStorage2D(n.TEXTURE_2D,1,Le,ue.width,ue.height):t.texImage2D(n.TEXTURE_2D,0,Le,ue.width,ue.height,0,ye,He,null));else if(C.isDataTexture)if(Je.length>0){H&&fe&&t.texStorage2D(n.TEXTURE_2D,Ce,Le,Je[0].width,Je[0].height);for(let le=0,te=Je.length;le<te;le++)_e=Je[le],H?ge&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,_e.width,_e.height,ye,He,_e.data):t.texImage2D(n.TEXTURE_2D,le,Le,_e.width,_e.height,0,ye,He,_e.data);C.generateMipmaps=!1}else H?(fe&&t.texStorage2D(n.TEXTURE_2D,Ce,Le,ue.width,ue.height),ge&&ie(C,ue,ye,He)):t.texImage2D(n.TEXTURE_2D,0,Le,ue.width,ue.height,0,ye,He,ue.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){H&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,Le,Je[0].width,Je[0].height,ue.depth);for(let le=0,te=Je.length;le<te;le++)if(_e=Je[le],C.format!==jn)if(ye!==null)if(H){if(ge)if(C.layerUpdates.size>0){let ke=nh(_e.width,_e.height,C.format,C.type);for(let Qe of C.layerUpdates){let St=_e.data.subarray(Qe*ke/_e.data.BYTES_PER_ELEMENT,(Qe+1)*ke/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,Qe,_e.width,_e.height,1,ye,St)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,_e.width,_e.height,ue.depth,ye,_e.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,Le,_e.width,_e.height,ue.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,_e.width,_e.height,ue.depth,ye,He,_e.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,Le,_e.width,_e.height,ue.depth,0,ye,He,_e.data)}else{H&&fe&&t.texStorage2D(n.TEXTURE_2D,Ce,Le,Je[0].width,Je[0].height);for(let le=0,te=Je.length;le<te;le++)_e=Je[le],C.format!==jn?ye!==null?H?ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,_e.width,_e.height,ye,_e.data):t.compressedTexImage2D(n.TEXTURE_2D,le,Le,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?ge&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,_e.width,_e.height,ye,He,_e.data):t.texImage2D(n.TEXTURE_2D,le,Le,_e.width,_e.height,0,ye,He,_e.data)}else if(C.isDataArrayTexture)if(H){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,Le,ue.width,ue.height,ue.depth),ge)if(C.layerUpdates.size>0){let le=nh(ue.width,ue.height,C.format,C.type);for(let te of C.layerUpdates){let ke=ue.data.subarray(te*le/ue.data.BYTES_PER_ELEMENT,(te+1)*le/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,ue.width,ue.height,1,ye,He,ke)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,ye,He,ue.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Le,ue.width,ue.height,ue.depth,0,ye,He,ue.data);else if(C.isData3DTexture)H?(fe&&t.texStorage3D(n.TEXTURE_3D,Ce,Le,ue.width,ue.height,ue.depth),ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,ye,He,ue.data)):t.texImage3D(n.TEXTURE_3D,0,Le,ue.width,ue.height,ue.depth,0,ye,He,ue.data);else if(C.isFramebufferTexture){if(fe)if(H)t.texStorage2D(n.TEXTURE_2D,Ce,Le,ue.width,ue.height);else{let le=ue.width,te=ue.height;for(let ke=0;ke<Ce;ke++)t.texImage2D(n.TEXTURE_2D,ke,Le,le,te,0,ye,He,null),le>>=1,te>>=1}}else if(Je.length>0){if(H&&fe){let le=Ve(Je[0]);t.texStorage2D(n.TEXTURE_2D,Ce,Le,le.width,le.height)}for(let le=0,te=Je.length;le<te;le++)_e=Je[le],H?ge&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ye,He,_e):t.texImage2D(n.TEXTURE_2D,le,Le,ye,He,_e);C.generateMipmaps=!1}else if(H){if(fe){let le=Ve(ue);t.texStorage2D(n.TEXTURE_2D,Ce,Le,le.width,le.height)}ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,He,ue)}else t.texImage2D(n.TEXTURE_2D,0,Le,ye,He,ue);m(C)&&f(ee),Se.__version=K.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function j(I,C,Z){if(C.image.length!==6)return;let ee=oe(I,C),ne=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+Z);let K=i.get(ne);if(ne.version!==K.__version||ee===!0){t.activeTexture(n.TEXTURE0+Z);let Se=ot.getPrimaries(ot.workingColorSpace),ce=C.colorSpace===tr?null:ot.getPrimaries(C.colorSpace),Re=C.colorSpace===tr||Se===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let Ie=C.isCompressedTexture||C.image[0].isCompressedTexture,ue=C.image[0]&&C.image[0].isDataTexture,ye=[];for(let te=0;te<6;te++)!Ie&&!ue?ye[te]=y(C.image[te],!0,r.maxCubemapSize):ye[te]=ue?C.image[te].image:C.image[te],ye[te]=xe(C,ye[te]);let He=ye[0],Le=s.convert(C.format,C.colorSpace),_e=s.convert(C.type),Je=v(C.internalFormat,Le,_e,C.colorSpace),H=C.isVideoTexture!==!0,fe=K.__version===void 0||ee===!0,ge=ne.dataReady,Ce=b(C,He);$(n.TEXTURE_CUBE_MAP,C);let le;if(Ie){H&&fe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,Je,He.width,He.height);for(let te=0;te<6;te++){le=ye[te].mipmaps;for(let ke=0;ke<le.length;ke++){let Qe=le[ke];C.format!==jn?Le!==null?H?ge&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ke,0,0,Qe.width,Qe.height,Le,Qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ke,Je,Qe.width,Qe.height,0,Qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ke,0,0,Qe.width,Qe.height,Le,_e,Qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ke,Je,Qe.width,Qe.height,0,Le,_e,Qe.data)}}}else{if(le=C.mipmaps,H&&fe){le.length>0&&Ce++;let te=Ve(ye[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,Je,te.width,te.height)}for(let te=0;te<6;te++)if(ue){H?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,ye[te].width,ye[te].height,Le,_e,ye[te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Je,ye[te].width,ye[te].height,0,Le,_e,ye[te].data);for(let ke=0;ke<le.length;ke++){let St=le[ke].image[te].image;H?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ke+1,0,0,St.width,St.height,Le,_e,St.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ke+1,Je,St.width,St.height,0,Le,_e,St.data)}}else{H?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Le,_e,ye[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Je,Le,_e,ye[te]);for(let ke=0;ke<le.length;ke++){let Qe=le[ke];H?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ke+1,0,0,Le,_e,Qe.image[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ke+1,Je,Le,_e,Qe.image[te])}}}m(C)&&f(n.TEXTURE_CUBE_MAP),K.__version=ne.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function pe(I,C,Z,ee,ne,K){let Se=s.convert(Z.format,Z.colorSpace),ce=s.convert(Z.type),Re=v(Z.internalFormat,Se,ce,Z.colorSpace),Ie=i.get(C),ue=i.get(Z);if(ue.__renderTarget=C,!Ie.__hasExternalTextures){let ye=Math.max(1,C.width>>K),He=Math.max(1,C.height>>K);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,K,Re,ye,He,C.depth,0,Se,ce,null):t.texImage2D(ne,K,Re,ye,He,0,Se,ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),Ee(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,ne,ue.__webglTexture,0,ft(C)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,ne,ue.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(I,C,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,I),C.depthBuffer){let ee=C.depthTexture,ne=ee&&ee.isDepthTexture?ee.type:null,K=g(C.stencilBuffer,ne),Se=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=ft(C);Ee(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce,K,C.width,C.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,K,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,K,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,I)}else{let ee=C.textures;for(let ne=0;ne<ee.length;ne++){let K=ee[ne],Se=s.convert(K.format,K.colorSpace),ce=s.convert(K.type),Re=v(K.internalFormat,Se,ce,K.colorSpace),Ie=ft(C);Z&&Ee(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,Re,C.width,C.height):Ee(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie,Re,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Re,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function me(I,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=i.get(C.depthTexture);ee.__renderTarget=C,(!ee.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),z(C.depthTexture,0);let ne=ee.__webglTexture,K=ft(C);if(C.depthTexture.format===Ps)Ee(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0);else if(C.depthTexture.format===Gs)Ee(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Me(I){let C=i.get(I),Z=I.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==I.depthTexture){let ee=I.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ee){let ne=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ee.removeEventListener("dispose",ne)};ee.addEventListener("dispose",ne),C.__depthDisposeCallback=ne}C.__boundDepthTexture=ee}if(I.depthTexture&&!C.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");let ee=I.texture.mipmaps;ee&&ee.length>0?me(C.__webglFramebuffer[0],I):me(C.__webglFramebuffer,I)}else if(Z){C.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[ee]),C.__webglDepthbuffer[ee]===void 0)C.__webglDepthbuffer[ee]=n.createRenderbuffer(),ae(C.__webglDepthbuffer[ee],I,!1);else{let ne=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=C.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,K)}}else{let ee=I.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),ae(C.__webglDepthbuffer,I,!1);else{let ne=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,K)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function _t(I,C,Z){let ee=i.get(I);C!==void 0&&pe(ee.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&Me(I)}function B(I){let C=I.texture,Z=i.get(I),ee=i.get(C);I.addEventListener("dispose",T);let ne=I.textures,K=I.isWebGLCubeRenderTarget===!0,Se=ne.length>1;if(Se||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=C.version,o.memory.textures++),K){Z.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(C.mipmaps&&C.mipmaps.length>0){Z.__webglFramebuffer[ce]=[];for(let Re=0;Re<C.mipmaps.length;Re++)Z.__webglFramebuffer[ce][Re]=n.createFramebuffer()}else Z.__webglFramebuffer[ce]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ce=0;ce<C.mipmaps.length;ce++)Z.__webglFramebuffer[ce]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Se)for(let ce=0,Re=ne.length;ce<Re;ce++){let Ie=i.get(ne[ce]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&Ee(I)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ce=0;ce<ne.length;ce++){let Re=ne[ce];Z.__webglColorRenderbuffer[ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[ce]);let Ie=s.convert(Re.format,Re.colorSpace),ue=s.convert(Re.type),ye=v(Re.internalFormat,Ie,ue,Re.colorSpace,I.isXRRenderTarget===!0),He=ft(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,He,ye,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,Z.__webglColorRenderbuffer[ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),ae(Z.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),$(n.TEXTURE_CUBE_MAP,C);for(let ce=0;ce<6;ce++)if(C.mipmaps&&C.mipmaps.length>0)for(let Re=0;Re<C.mipmaps.length;Re++)pe(Z.__webglFramebuffer[ce][Re],I,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re);else pe(Z.__webglFramebuffer[ce],I,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);m(C)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let ce=0,Re=ne.length;ce<Re;ce++){let Ie=ne[ce],ue=i.get(Ie),ye=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ye=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ye,ue.__webglTexture),$(ye,Ie),pe(Z.__webglFramebuffer,I,Ie,n.COLOR_ATTACHMENT0+ce,ye,0),m(Ie)&&f(ye)}t.unbindTexture()}else{let ce=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ce=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,ee.__webglTexture),$(ce,C),C.mipmaps&&C.mipmaps.length>0)for(let Re=0;Re<C.mipmaps.length;Re++)pe(Z.__webglFramebuffer[Re],I,C,n.COLOR_ATTACHMENT0,ce,Re);else pe(Z.__webglFramebuffer,I,C,n.COLOR_ATTACHMENT0,ce,0);m(C)&&f(ce),t.unbindTexture()}I.depthBuffer&&Me(I)}function nt(I){let C=I.textures;for(let Z=0,ee=C.length;Z<ee;Z++){let ne=C[Z];if(m(ne)){let K=w(I),Se=i.get(ne).__webglTexture;t.bindTexture(K,Se),f(K),t.unbindTexture()}}}let Fe=[],De=[];function Ae(I){if(I.samples>0){if(Ee(I)===!1){let C=I.textures,Z=I.width,ee=I.height,ne=n.COLOR_BUFFER_BIT,K=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(I),ce=C.length>1;if(ce)for(let Ie=0;Ie<C.length;Ie++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);let Re=I.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Ie=0;Ie<C.length;Ie++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[Ie]);let ue=i.get(C[Ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ue,0)}n.blitFramebuffer(0,0,Z,ee,0,0,Z,ee,ne,n.NEAREST),c===!0&&(Fe.length=0,De.length=0,Fe.push(n.COLOR_ATTACHMENT0+Ie),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Fe.push(K),De.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,De)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ce)for(let Ie=0;Ie<C.length;Ie++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,Se.__webglColorRenderbuffer[Ie]);let ue=i.get(C[Ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,ue,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let C=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function ft(I){return Math.min(r.maxSamples,I.samples)}function Ee(I){let C=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function qe(I){let C=o.render.frame;u.get(I)!==C&&(u.set(I,C),I.update())}function xe(I,C){let Z=I.colorSpace,ee=I.format,ne=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Z!==Gr&&Z!==tr&&(ot.getTransfer(Z)===pt?(ee!==jn||ne!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),C}function Ve(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=L,this.setTexture2D=z,this.setTexture2DArray=k,this.setTexture3D=D,this.setTextureCube=F,this.rebindTextures=_t,this.setupRenderTarget=B,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=Ee}function Rv(n,e){function t(i,r=tr){let s,o=ot.getTransfer(r);if(i===Pi)return n.UNSIGNED_BYTE;if(i===bl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ml)return n.UNSIGNED_SHORT_5_5_5_1;if(i===zu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bu)return n.BYTE;if(i===Ou)return n.SHORT;if(i===zs)return n.UNSIGNED_SHORT;if(i===_l)return n.INT;if(i===wr)return n.UNSIGNED_INT;if(i===Ii)return n.FLOAT;if(i===Vs)return n.HALF_FLOAT;if(i===Hu)return n.ALPHA;if(i===Gu)return n.RGB;if(i===jn)return n.RGBA;if(i===Ps)return n.DEPTH_COMPONENT;if(i===Gs)return n.DEPTH_STENCIL;if(i===Wu)return n.RED;if(i===Sl)return n.RED_INTEGER;if(i===Xu)return n.RG;if(i===wl)return n.RG_INTEGER;if(i===Tl)return n.RGBA_INTEGER;if(i===Wo||i===Xo||i===qo||i===Zo)if(o===pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Wo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Wo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Al||i===El||i===Cl||i===Rl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Al)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===El)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Cl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Rl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ll||i===Pl||i===Il)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ll||i===Pl)return o===pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Il)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===kl||i===Dl||i===Nl||i===Ul||i===Fl||i===Bl||i===Ol||i===zl||i===Vl||i===Hl||i===Gl||i===Wl||i===Xl||i===ql)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===kl)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Dl)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Nl)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ul)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Fl)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bl)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ol)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zl)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vl)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Hl)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Gl)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wl)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xl)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ql)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zl||i===Ql||i===Yl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Zl)return o===pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ql)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Jl||i===$l||i===Kl||i===jl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Jl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===$l)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Kl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===jl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Hs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function kv(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Ku(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,w,v,g){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),h(m,f)):f.isMeshPhongMaterial?(s(m,f),u(m,f)):f.isMeshStandardMaterial?(s(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,g)):f.isMeshMatcapMaterial?(s(m,f),x(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),y(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,w,v):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===fn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===fn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let w=e.get(f),v=w.envMap,g=w.envMapRotation;v&&(m.envMap.value=v,Jr.copy(g),Jr.x*=-1,Jr.y*=-1,Jr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Jr.y*=-1,Jr.z*=-1),m.envMapRotation.value.setFromMatrix4(Iv.makeRotationFromEuler(Jr)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,w,v){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=v*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===fn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,f){f.matcap&&(m.matcap.value=f.matcap)}function y(m,f){let w=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Dv(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,v){let g=v.program;i.uniformBlockBinding(w,g)}function l(w,v){let g=r[w.id];g===void 0&&(x(w),g=u(w),r[w.id]=g,w.addEventListener("dispose",m));let b=v.program;i.updateUBOMapping(w,b);let _=e.render.frame;s[w.id]!==_&&(d(w),s[w.id]=_)}function u(w){let v=h();w.__bindingPointIndex=v;let g=n.createBuffer(),b=w.__size,_=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,g),n.bufferData(n.UNIFORM_BUFFER,b,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,g),g}function h(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let v=r[w.id],g=w.uniforms,b=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let _=0,T=g.length;_<T;_++){let E=Array.isArray(g[_])?g[_]:[g[_]];for(let M=0,S=E.length;M<S;M++){let A=E[M];if(p(A,_,M,b)===!0){let L=A.__offset,P=Array.isArray(A.value)?A.value:[A.value],U=0;for(let z=0;z<P.length;z++){let k=P[z],D=y(k);typeof k=="number"||typeof k=="boolean"?(A.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,L+U,A.__data)):k.isMatrix3?(A.__data[0]=k.elements[0],A.__data[1]=k.elements[1],A.__data[2]=k.elements[2],A.__data[3]=0,A.__data[4]=k.elements[3],A.__data[5]=k.elements[4],A.__data[6]=k.elements[5],A.__data[7]=0,A.__data[8]=k.elements[6],A.__data[9]=k.elements[7],A.__data[10]=k.elements[8],A.__data[11]=0):(k.toArray(A.__data,U),U+=D.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(w,v,g,b){let _=w.value,T=v+"_"+g;if(b[T]===void 0)return typeof _=="number"||typeof _=="boolean"?b[T]=_:b[T]=_.clone(),!0;{let E=b[T];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return b[T]=_,!0}else if(E.equals(_)===!1)return E.copy(_),!0}return!1}function x(w){let v=w.uniforms,g=0,b=16;for(let T=0,E=v.length;T<E;T++){let M=Array.isArray(v[T])?v[T]:[v[T]];for(let S=0,A=M.length;S<A;S++){let L=M[S],P=Array.isArray(L.value)?L.value:[L.value];for(let U=0,z=P.length;U<z;U++){let k=P[U],D=y(k),F=g%b,G=F%D.boundary,O=F+G;g+=G,O!==0&&b-O<D.storage&&(g+=b-O),L.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=g,g+=D.storage}}}let _=g%b;return _>0&&(g+=b-_),w.__size=g,w.__cache={},this}function y(w){let v={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(v.boundary=4,v.storage=4):w.isVector2?(v.boundary=8,v.storage=8):w.isVector3||w.isColor?(v.boundary=16,v.storage=12):w.isVector4?(v.boundary=16,v.storage=16):w.isMatrix3?(v.boundary=48,v.storage=48):w.isMatrix4?(v.boundary=64,v.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),v}function m(w){let v=w.target;v.removeEventListener("dispose",m);let g=o.indexOf(v.__bindingPointIndex);o.splice(g,1),n.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function f(){for(let w in r)n.deleteBuffer(r[w]);o=[],r={},s={}}return{bind:c,update:l,dispose:f}}var l1,c1,u1,h1,f1,d1,p1,m1,g1,x1,y1,v1,_1,b1,M1,S1,w1,T1,A1,E1,C1,R1,L1,P1,I1,k1,D1,N1,U1,F1,B1,O1,z1,V1,H1,G1,W1,X1,q1,Z1,Q1,Y1,J1,$1,K1,j1,e2,t2,n2,i2,r2,s2,o2,a2,l2,c2,u2,h2,f2,d2,p2,m2,g2,x2,y2,v2,_2,b2,M2,S2,w2,T2,A2,E2,C2,R2,L2,P2,I2,k2,D2,N2,U2,F2,B2,O2,z2,V2,H2,G2,W2,X2,q2,Z2,Q2,Y2,J2,$2,K2,j2,ex,tx,nx,ix,rx,sx,ox,ax,lx,cx,ux,hx,fx,dx,px,mx,gx,xx,yx,vx,_x,bx,Mx,Sx,wx,Tx,Ax,Ex,Cx,Rx,Lx,Px,Ix,kx,Dx,Nx,Ux,Fx,Bx,Ox,zx,$e,ve,ki,ec,Yr,Vx,qs,jd,Kr,rh,ep,sh,oh,ah,lh,$r,Xs,tp,Qx,ic,Sp,sp,wp,Tp,Ap,op,ap,lp,cp,up,uh,hh,fh,ch,Zs,Xy,qy,dp,nc,tv,nv,rv,fv,ph,mh,vv,Sv,wv,Av,Lv,Pv,gh,xh,Jr,Iv,rc,On=Ze(()=>{ih();ih();l1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c1=`#ifdef USE_ALPHAHASH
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
#endif`,u1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p1=`#ifdef USE_AOMAP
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
#endif`,m1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g1=`#ifdef USE_BATCHING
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
#endif`,x1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,y1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,v1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,b1=`#ifdef USE_IRIDESCENCE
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
#endif`,M1=`#ifdef USE_BUMPMAP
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
#endif`,S1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,w1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,C1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,R1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,L1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,P1=`#define PI 3.141592653589793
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
} // validated`,I1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,k1=`vec3 transformedNormal = objectNormal;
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
#endif`,D1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,N1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,B1="gl_FragColor = linearToOutputTexel( gl_FragColor );",O1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z1=`#ifdef USE_ENVMAP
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
#endif`,V1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,H1=`#ifdef USE_ENVMAP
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
#endif`,G1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,W1=`#ifdef USE_ENVMAP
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
#endif`,X1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y1=`#ifdef USE_GRADIENTMAP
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
}`,J1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j1=`uniform bool receiveShadow;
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
#endif`,e2=`#ifdef USE_ENVMAP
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
#endif`,t2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s2=`PhysicalMaterial material;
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
#endif`,o2=`struct PhysicalMaterial {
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
}`,a2=`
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
#endif`,l2=`#if defined( RE_IndirectDiffuse )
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
#endif`,c2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,p2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,m2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,g2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,x2=`#if defined( USE_POINTS_UV )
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
#endif`,y2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,M2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S2=`#ifdef USE_MORPHTARGETS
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
#endif`,w2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,A2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,L2=`#ifdef USE_NORMALMAP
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
#endif`,P2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,U2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,z2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q2=`float getShadowMask() {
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
}`,Z2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q2=`#ifdef USE_SKINNING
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
#endif`,Y2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J2=`#ifdef USE_SKINNING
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
#endif`,$2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ex=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tx=`#ifdef USE_TRANSMISSION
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
#endif`,nx=`#ifdef USE_TRANSMISSION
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ox=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lx=`uniform sampler2D t2D;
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ux=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dx=`#include <common>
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
}`,px=`#if DEPTH_PACKING == 3200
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
}`,mx=`#define DISTANCE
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
}`,gx=`#define DISTANCE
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vx=`uniform float scale;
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
}`,_x=`uniform vec3 diffuse;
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
}`,bx=`#include <common>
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
}`,Mx=`uniform vec3 diffuse;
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
}`,Sx=`#define LAMBERT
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
}`,wx=`#define LAMBERT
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
}`,Tx=`#define MATCAP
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
}`,Ax=`#define MATCAP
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
}`,Ex=`#define NORMAL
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
}`,Cx=`#define NORMAL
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
}`,Rx=`#define PHONG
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
}`,Lx=`#define PHONG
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
}`,Px=`#define STANDARD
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
}`,Ix=`#define STANDARD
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
}`,kx=`#define TOON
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
}`,Dx=`#define TOON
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
}`,Nx=`uniform float size;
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
}`,Ux=`uniform vec3 diffuse;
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
}`,Fx=`#include <common>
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
}`,Bx=`uniform vec3 color;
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
}`,Ox=`uniform float rotation;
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
}`,zx=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:l1,alphahash_pars_fragment:c1,alphamap_fragment:u1,alphamap_pars_fragment:h1,alphatest_fragment:f1,alphatest_pars_fragment:d1,aomap_fragment:p1,aomap_pars_fragment:m1,batching_pars_vertex:g1,batching_vertex:x1,begin_vertex:y1,beginnormal_vertex:v1,bsdfs:_1,iridescence_fragment:b1,bumpmap_pars_fragment:M1,clipping_planes_fragment:S1,clipping_planes_pars_fragment:w1,clipping_planes_pars_vertex:T1,clipping_planes_vertex:A1,color_fragment:E1,color_pars_fragment:C1,color_pars_vertex:R1,color_vertex:L1,common:P1,cube_uv_reflection_fragment:I1,defaultnormal_vertex:k1,displacementmap_pars_vertex:D1,displacementmap_vertex:N1,emissivemap_fragment:U1,emissivemap_pars_fragment:F1,colorspace_fragment:B1,colorspace_pars_fragment:O1,envmap_fragment:z1,envmap_common_pars_fragment:V1,envmap_pars_fragment:H1,envmap_pars_vertex:G1,envmap_physical_pars_fragment:e2,envmap_vertex:W1,fog_vertex:X1,fog_pars_vertex:q1,fog_fragment:Z1,fog_pars_fragment:Q1,gradientmap_pars_fragment:Y1,lightmap_pars_fragment:J1,lights_lambert_fragment:$1,lights_lambert_pars_fragment:K1,lights_pars_begin:j1,lights_toon_fragment:t2,lights_toon_pars_fragment:n2,lights_phong_fragment:i2,lights_phong_pars_fragment:r2,lights_physical_fragment:s2,lights_physical_pars_fragment:o2,lights_fragment_begin:a2,lights_fragment_maps:l2,lights_fragment_end:c2,logdepthbuf_fragment:u2,logdepthbuf_pars_fragment:h2,logdepthbuf_pars_vertex:f2,logdepthbuf_vertex:d2,map_fragment:p2,map_pars_fragment:m2,map_particle_fragment:g2,map_particle_pars_fragment:x2,metalnessmap_fragment:y2,metalnessmap_pars_fragment:v2,morphinstance_vertex:_2,morphcolor_vertex:b2,morphnormal_vertex:M2,morphtarget_pars_vertex:S2,morphtarget_vertex:w2,normal_fragment_begin:T2,normal_fragment_maps:A2,normal_pars_fragment:E2,normal_pars_vertex:C2,normal_vertex:R2,normalmap_pars_fragment:L2,clearcoat_normal_fragment_begin:P2,clearcoat_normal_fragment_maps:I2,clearcoat_pars_fragment:k2,iridescence_pars_fragment:D2,opaque_fragment:N2,packing:U2,premultiplied_alpha_fragment:F2,project_vertex:B2,dithering_fragment:O2,dithering_pars_fragment:z2,roughnessmap_fragment:V2,roughnessmap_pars_fragment:H2,shadowmap_pars_fragment:G2,shadowmap_pars_vertex:W2,shadowmap_vertex:X2,shadowmask_pars_fragment:q2,skinbase_vertex:Z2,skinning_pars_vertex:Q2,skinning_vertex:Y2,skinnormal_vertex:J2,specularmap_fragment:$2,specularmap_pars_fragment:K2,tonemapping_fragment:j2,tonemapping_pars_fragment:ex,transmission_fragment:tx,transmission_pars_fragment:nx,uv_pars_fragment:ix,uv_pars_vertex:rx,uv_vertex:sx,worldpos_vertex:ox,background_vert:ax,background_frag:lx,backgroundCube_vert:cx,backgroundCube_frag:ux,cube_vert:hx,cube_frag:fx,depth_vert:dx,depth_frag:px,distanceRGBA_vert:mx,distanceRGBA_frag:gx,equirect_vert:xx,equirect_frag:yx,linedashed_vert:vx,linedashed_frag:_x,meshbasic_vert:bx,meshbasic_frag:Mx,meshlambert_vert:Sx,meshlambert_frag:wx,meshmatcap_vert:Tx,meshmatcap_frag:Ax,meshnormal_vert:Ex,meshnormal_frag:Cx,meshphong_vert:Rx,meshphong_frag:Lx,meshphysical_vert:Px,meshphysical_frag:Ix,meshtoon_vert:kx,meshtoon_frag:Dx,points_vert:Nx,points_frag:Ux,shadow_vert:Fx,shadow_frag:Bx,sprite_vert:Ox,sprite_frag:zx},ve={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},ki={basic:{uniforms:nn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:nn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new re(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:nn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:nn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:nn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new re(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:nn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:nn([ve.points,ve.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:nn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:nn([ve.common,ve.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:nn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:nn([ve.sprite,ve.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:nn([ve.common,ve.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:nn([ve.lights,ve.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};ki.physical={uniforms:nn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};ec={r:0,b:0,g:0},Yr=new mi,Vx=new Ut;qs=4,jd=[.125,.215,.35,.446,.526,.582],Kr=20,rh=new Os,ep=new re,sh=null,oh=0,ah=0,lh=!1,$r=(1+Math.sqrt(5))/2,Xs=1/$r,tp=[new V(-$r,Xs,0),new V($r,Xs,0),new V(-Xs,0,$r),new V(Xs,0,$r),new V(0,$r,-Xs),new V(0,$r,Xs),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Qx=new V,ic=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=Qx}=s;sh=this._renderer.getRenderTarget(),oh=this._renderer.getActiveCubeFace(),ah=this._renderer.getActiveMipmapLevel(),lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ip(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(sh,oh,ah),this._renderer.xr.enabled=lh,e.scissorTest=!1,tc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qr||e.mapping===Zr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sh=this._renderer.getRenderTarget(),oh=this._renderer.getActiveCubeFace(),ah=this._renderer.getActiveMipmapLevel(),lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:pi,minFilter:pi,generateMipmaps:!1,type:Vs,format:jn,colorSpace:Gr,depthBuffer:!1},r=np(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=np(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yx(s)),this._blurMaterial=Jx(s,e,t)}return r}_compileMaterial(e){let t=new st(this._lodPlanes[0],e);this._renderer.compile(t,rh)}_sceneToCubeUV(e,t,i,r,s){let c=new An(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(ep),h.toneMapping=er,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));let y=new gi({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),m=new st(new Us,y),f=!1,w=e.background;w?w.isColor&&(y.color.copy(w),e.background=null,f=!0):(y.color.copy(ep),f=!0);for(let v=0;v<6;v++){let g=v%3;g===0?(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[v],s.y,s.z)):g===1?(c.up.set(0,0,l[v]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[v],s.z)):(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[v]));let b=this._cubeSize;tc(r,g*b,v>2?b:0,b,b),h.setRenderTarget(r),f&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=d,e.background=w}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===qr||e.mapping===Zr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=rp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ip());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new st(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;tc(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,rh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=tp[(r-s-1)%tp.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new st(this._lodPlanes[r],l),d=l.uniforms,p=this._sizeLods[i]-1,x=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Kr-1),y=s/x,m=isFinite(s)?1+Math.floor(u*y):Kr;m>Kr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Kr}`);let f=[],w=0;for(let T=0;T<Kr;++T){let E=T/y,M=Math.exp(-E*E/2);f.push(M),T===0?w+=M:T<m&&(w+=2*M)}for(let T=0;T<f.length;T++)f[T]=f[T]/w;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=x,d.mipInt.value=v-i;let g=this._sizeLods[r],b=3*g*(r>v-qs?r-v+qs:0),_=4*(this._cubeSize-g);tc(t,b,_,3*g,2*g),c.setRenderTarget(t),c.render(h,rh)}};Sp=new Fn,sp=new Bo(1,1),wp=new Lo,Tp=new Qa,Ap=new No,op=[],ap=[],lp=new Float32Array(16),cp=new Float32Array(9),up=new Float32Array(4);uh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Sy(t.type)}},hh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Gy(t.type)}},fh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},ch=/(\w+)(\])?(\[|\.)?/g;Zs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Wy(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};Xy=37297,qy=0;dp=new Ye;nc=new V;tv=/^[ \t]*#include +<([\w\d./]+)>/gm;nv=new Map;rv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;fv=0,ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new mh(e),t.set(e,i)),i}},mh=class{constructor(e){this.id=fv++,this.code=e,this.usedTimes=0}};vv=0;Sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wv=`uniform sampler2D shadow_pass;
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
}`;Av={[ul]:hl,[fl]:ml,[dl]:gl,[Hr]:pl,[hl]:ul,[ml]:fl,[gl]:dl,[pl]:Hr};Lv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pv=`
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

}`,gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Oo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new hn({vertexShader:Lv,fragmentShader:Pv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new Wr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xh=class extends Ki{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,p=null,x=null,y=typeof XRWebGLBinding<"u",m=new gh,f={},w=t.getContextAttributes(),v=null,g=null,b=[],_=[],T=new at,E=null,M=new An;M.viewport=new Pt;let S=new An;S.viewport=new Pt;let A=[M,S],L=new cl,P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let j=b[Q];return j===void 0&&(j=new Fs,b[Q]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Q){let j=b[Q];return j===void 0&&(j=new Fs,b[Q]=j),j.getGripSpace()},this.getHand=function(Q){let j=b[Q];return j===void 0&&(j=new Fs,b[Q]=j),j.getHandSpace()};function z(Q){let j=_.indexOf(Q.inputSource);if(j===-1)return;let pe=b[j];pe!==void 0&&(pe.update(Q.inputSource,Q.frame,l||o),pe.dispatchEvent({type:Q.type,data:Q.inputSource}))}function k(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",D);for(let Q=0;Q<b.length;Q++){let j=_[Q];j!==null&&(_[Q]=null,b[Q].disconnect(j))}P=null,U=null,m.reset();for(let Q in f)delete f[Q];e.setRenderTarget(v),p=null,d=null,h=null,r=null,g=null,ie.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",k),r.addEventListener("inputsourceschange",D),w.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,ae=null,me=null;w.depth&&(me=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=w.stencil?Gs:Ps,ae=w.stencil?Hs:wr);let Me={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Me),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),g=new Kn(d.textureWidth,d.textureHeight,{format:jn,type:Pi,depthTexture:new Bo(d.textureWidth,d.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let pe={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,pe),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),g=new Kn(p.framebufferWidth,p.framebufferHeight,{format:jn,type:Pi,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),ie.setContext(r),ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function D(Q){for(let j=0;j<Q.removed.length;j++){let pe=Q.removed[j],ae=_.indexOf(pe);ae>=0&&(_[ae]=null,b[ae].disconnect(pe))}for(let j=0;j<Q.added.length;j++){let pe=Q.added[j],ae=_.indexOf(pe);if(ae===-1){for(let Me=0;Me<b.length;Me++)if(Me>=_.length){_.push(pe),ae=Me;break}else if(_[Me]===null){_[Me]=pe,ae=Me;break}if(ae===-1)break}let me=b[ae];me&&me.connect(pe)}}let F=new V,G=new V;function O(Q,j,pe){F.setFromMatrixPosition(j.matrixWorld),G.setFromMatrixPosition(pe.matrixWorld);let ae=F.distanceTo(G),me=j.projectionMatrix.elements,Me=pe.projectionMatrix.elements,_t=me[14]/(me[10]-1),B=me[14]/(me[10]+1),nt=(me[9]+1)/me[5],Fe=(me[9]-1)/me[5],De=(me[8]-1)/me[0],Ae=(Me[8]+1)/Me[0],ft=_t*De,Ee=_t*Ae,qe=ae/(-De+Ae),xe=qe*-De;if(j.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(xe),Q.translateZ(qe),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),me[10]===-1)Q.projectionMatrix.copy(j.projectionMatrix),Q.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Ve=_t+qe,I=B+qe,C=ft-xe,Z=Ee+(ae-xe),ee=nt*B/I*Ve,ne=Fe*B/I*Ve;Q.projectionMatrix.makePerspective(C,Z,ee,ne,Ve,I),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function N(Q,j){j===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(j.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let j=Q.near,pe=Q.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),L.near=S.near=M.near=j,L.far=S.far=M.far=pe,(P!==L.near||U!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),P=L.near,U=L.far),L.layers.mask=Q.layers.mask|6,M.layers.mask=L.layers.mask&3,S.layers.mask=L.layers.mask&5;let ae=Q.parent,me=L.cameras;N(L,ae);for(let Me=0;Me<me.length;Me++)N(me[Me],ae);me.length===2?O(L,M,S):L.projectionMatrix.copy(M.projectionMatrix),$(Q,L,ae)};function $(Q,j,pe){pe===null?Q.matrix.copy(j.matrixWorld):(Q.matrix.copy(pe.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(j.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(j.projectionMatrix),Q.projectionMatrixInverse.copy(j.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Is*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(Q){c=Q,d!==null&&(d.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(Q){return f[Q]};let oe=null;function de(Q,j){if(u=j.getViewerPose(l||o),x=j,u!==null){let pe=u.views;p!==null&&(e.setRenderTargetFramebuffer(g,p.framebuffer),e.setRenderTarget(g));let ae=!1;pe.length!==L.cameras.length&&(L.cameras.length=0,ae=!0);for(let B=0;B<pe.length;B++){let nt=pe[B],Fe=null;if(p!==null)Fe=p.getViewport(nt);else{let Ae=h.getViewSubImage(d,nt);Fe=Ae.viewport,B===0&&(e.setRenderTargetTextures(g,Ae.colorTexture,Ae.depthStencilTexture),e.setRenderTarget(g))}let De=A[B];De===void 0&&(De=new An,De.layers.enable(B),De.viewport=new Pt,A[B]=De),De.matrix.fromArray(nt.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(nt.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),B===0&&(L.matrix.copy(De.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ae===!0&&L.cameras.push(De)}let me=r.enabledFeatures;if(me&&me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){h=i.getBinding();let B=h.getDepthInformation(pe[0]);B&&B.isValid&&B.texture&&m.init(B,r.renderState)}if(me&&me.includes("camera-access")&&y){e.state.unbindTexture(),h=i.getBinding();for(let B=0;B<pe.length;B++){let nt=pe[B].camera;if(nt){let Fe=f[nt];Fe||(Fe=new Oo,f[nt]=Fe);let De=h.getCameraImage(nt);Fe.sourceTexture=De}}}}for(let pe=0;pe<b.length;pe++){let ae=_[pe],me=b[pe];ae!==null&&me!==void 0&&me.update(ae,j,l||o)}oe&&oe(Q,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),x=null}let ie=new Mp;ie.setAnimationLoop(de),this.setAnimationLoop=function(Q){oe=Q},this.dispose=function(){}}},Jr=new mi,Iv=new Ut;rc=class{constructor(e={}){let{canvas:t=Qd(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=new Uint32Array(4),y=new Int32Array(4),m=null,f=null,w=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=er,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let g=this,b=!1;this._outputColorSpace=Un;let _=0,T=0,E=null,M=-1,S=null,A=new Pt,L=new Pt,P=null,U=new re(0),z=0,k=t.width,D=t.height,F=1,G=null,O=null,N=new Pt(0,0,k,D),$=new Pt(0,0,k,D),oe=!1,de=new Fo,ie=!1,Q=!1,j=new Ut,pe=new V,ae=new Pt,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function _t(){return E===null?F:1}let B=i;function nt(R,W){return t.getContext(R,W)}try{let R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",le,!1),B===null){let W="webgl2";if(B=nt(W,R),B===null)throw nt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Fe,De,Ae,ft,Ee,qe,xe,Ve,I,C,Z,ee,ne,K,Se,ce,Re,Ie,ue,ye,He,Le,_e,Je;function H(){Fe=new Kx(B),Fe.init(),Le=new Rv(B,Fe),De=new Xx(B,Fe,e,Le),Ae=new Ev(B,Fe),De.reversedDepthBuffer&&d&&Ae.buffers.depth.setReversed(!0),ft=new ty(B),Ee=new pv,qe=new Cv(B,Fe,Ae,Ee,De,Le,ft),xe=new Zx(g),Ve=new $x(g),I=new a1(B),_e=new Gx(B,I),C=new jx(B,I,ft,_e),Z=new iy(B,C,I,ft),ue=new ny(B,De,qe),ce=new qx(Ee),ee=new dv(g,xe,Ve,Fe,De,_e,ce),ne=new kv(g,Ee),K=new gv,Se=new Mv(Fe),Ie=new Hx(g,xe,Ve,Ae,Z,p,c),Re=new Tv(g,Z,De),Je=new Dv(B,ft,De,Ae),ye=new Wx(B,Fe,ft),He=new ey(B,Fe,ft),ft.programs=ee.programs,g.capabilities=De,g.extensions=Fe,g.properties=Ee,g.renderLists=K,g.shadowMap=Re,g.state=Ae,g.info=ft}H();let fe=new xh(g,B);this.xr=fe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let R=Fe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Fe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(R){R!==void 0&&(F=R,this.setSize(k,D,!1))},this.getSize=function(R){return R.set(k,D)},this.setSize=function(R,W,Y=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=R,D=W,t.width=Math.floor(R*F),t.height=Math.floor(W*F),Y===!0&&(t.style.width=R+"px",t.style.height=W+"px"),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(k*F,D*F).floor()},this.setDrawingBufferSize=function(R,W,Y){k=R,D=W,F=Y,t.width=Math.floor(R*Y),t.height=Math.floor(W*Y),this.setViewport(0,0,R,W)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(N)},this.setViewport=function(R,W,Y,J){R.isVector4?N.set(R.x,R.y,R.z,R.w):N.set(R,W,Y,J),Ae.viewport(A.copy(N).multiplyScalar(F).round())},this.getScissor=function(R){return R.copy($)},this.setScissor=function(R,W,Y,J){R.isVector4?$.set(R.x,R.y,R.z,R.w):$.set(R,W,Y,J),Ae.scissor(L.copy($).multiplyScalar(F).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(R){Ae.setScissorTest(oe=R)},this.setOpaqueSort=function(R){G=R},this.setTransparentSort=function(R){O=R},this.getClearColor=function(R){return R.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,Y=!0){let J=0;if(R){let X=!1;if(E!==null){let he=E.texture.format;X=he===Tl||he===wl||he===Sl}if(X){let he=E.texture.type,be=he===Pi||he===wr||he===zs||he===Hs||he===bl||he===Ml,Pe=Ie.getClearColor(),Te=Ie.getClearAlpha(),We=Pe.r,Xe=Pe.g,Be=Pe.b;be?(x[0]=We,x[1]=Xe,x[2]=Be,x[3]=Te,B.clearBufferuiv(B.COLOR,0,x)):(y[0]=We,y[1]=Xe,y[2]=Be,y[3]=Te,B.clearBufferiv(B.COLOR,0,y))}else J|=B.COLOR_BUFFER_BIT}W&&(J|=B.DEPTH_BUFFER_BIT),Y&&(J|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",le,!1),Ie.dispose(),K.dispose(),Se.dispose(),Ee.dispose(),xe.dispose(),Ve.dispose(),Z.dispose(),_e.dispose(),Je.dispose(),ee.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",wi),fe.removeEventListener("sessionend",lf),Pr.stop()};function ge(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let R=ft.autoReset,W=Re.enabled,Y=Re.autoUpdate,J=Re.needsUpdate,X=Re.type;H(),ft.autoReset=R,Re.enabled=W,Re.autoUpdate=Y,Re.needsUpdate=J,Re.type=X}function le(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function te(R){let W=R.target;W.removeEventListener("dispose",te),ke(W)}function ke(R){Qe(R),Ee.remove(R)}function Qe(R){let W=Ee.get(R).programs;W!==void 0&&(W.forEach(function(Y){ee.releaseProgram(Y)}),R.isShaderMaterial&&ee.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,Y,J,X,he){W===null&&(W=me);let be=X.isMesh&&X.matrixWorld.determinant()<0,Pe=O0(R,W,Y,J,X);Ae.setMaterial(J,be);let Te=Y.index,We=1;if(J.wireframe===!0){if(Te=C.getWireframeAttribute(Y),Te===void 0)return;We=2}let Xe=Y.drawRange,Be=Y.attributes.position,it=Xe.start*We,bt=(Xe.start+Xe.count)*We;he!==null&&(it=Math.max(it,he.start*We),bt=Math.min(bt,(he.start+he.count)*We)),Te!==null?(it=Math.max(it,0),bt=Math.min(bt,Te.count)):Be!=null&&(it=Math.max(it,0),bt=Math.min(bt,Be.count));let Ft=bt-it;if(Ft<0||Ft===1/0)return;_e.setup(X,J,Pe,Y,Te);let Tt,Mt=ye;if(Te!==null&&(Tt=I.get(Te),Mt=He,Mt.setIndex(Tt)),X.isMesh)J.wireframe===!0?(Ae.setLineWidth(J.wireframeLinewidth*_t()),Mt.setMode(B.LINES)):Mt.setMode(B.TRIANGLES);else if(X.isLine){let ze=J.linewidth;ze===void 0&&(ze=1),Ae.setLineWidth(ze*_t()),X.isLineSegments?Mt.setMode(B.LINES):X.isLineLoop?Mt.setMode(B.LINE_LOOP):Mt.setMode(B.LINE_STRIP)}else X.isPoints?Mt.setMode(B.POINTS):X.isSprite&&Mt.setMode(B.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)ks("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Mt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Fe.get("WEBGL_multi_draw"))Mt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let ze=X._multiDrawStarts,Dt=X._multiDrawCounts,ut=X._multiDrawCount,In=Te?I.get(Te).bytesPerElement:1,ds=Ee.get(J).currentProgram.getUniforms();for(let kn=0;kn<ut;kn++)ds.setValue(B,"_gl_DrawID",kn),Mt.render(ze[kn]/In,Dt[kn])}else if(X.isInstancedMesh)Mt.renderInstances(it,Ft,X.count);else if(Y.isInstancedBufferGeometry){let ze=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Dt=Math.min(Y.instanceCount,ze);Mt.renderInstances(it,Ft,Dt)}else Mt.render(it,Ft)};function St(R,W,Y){R.transparent===!0&&R.side===mt&&R.forceSinglePass===!1?(R.side=fn,R.needsUpdate=!0,ma(R,W,Y),R.side=$i,R.needsUpdate=!0,ma(R,W,Y),R.side=mt):ma(R,W,Y)}this.compile=function(R,W,Y=null){Y===null&&(Y=R),f=Se.get(Y),f.init(W),v.push(f),Y.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(f.pushLight(X),X.castShadow&&f.pushShadow(X))}),R!==Y&&R.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(f.pushLight(X),X.castShadow&&f.pushShadow(X))}),f.setupLights();let J=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let he=X.material;if(he)if(Array.isArray(he))for(let be=0;be<he.length;be++){let Pe=he[be];St(Pe,Y,X),J.add(Pe)}else St(he,Y,X),J.add(he)}),f=v.pop(),J},this.compileAsync=function(R,W,Y=null){let J=this.compile(R,W,Y);return new Promise(X=>{function he(){if(J.forEach(function(be){Ee.get(be).currentProgram.isReady()&&J.delete(be)}),J.size===0){X(R);return}setTimeout(he,10)}Fe.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let dt=null;function Wi(R){dt&&dt(R)}function wi(){Pr.stop()}function lf(){Pr.start()}let Pr=new Mp;Pr.setAnimationLoop(Wi),typeof self<"u"&&Pr.setContext(self),this.setAnimationLoop=function(R){dt=R,fe.setAnimationLoop(R),R===null?Pr.stop():Pr.start()},fe.addEventListener("sessionstart",wi),fe.addEventListener("sessionend",lf),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(W),W=fe.getCamera()),R.isScene===!0&&R.onBeforeRender(g,R,W,E),f=Se.get(R,v.length),f.init(W),v.push(f),j.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),de.setFromProjectionMatrix(j,di,W.reversedDepth),Q=this.localClippingEnabled,ie=ce.init(this.clippingPlanes,Q),m=K.get(R,w.length),m.init(),w.push(m),fe.enabled===!0&&fe.isPresenting===!0){let he=g.xr.getDepthSensingMesh();he!==null&&kc(he,W,-1/0,g.sortObjects)}kc(R,W,0,g.sortObjects),m.finish(),g.sortObjects===!0&&m.sort(G,O),Me=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,Me&&Ie.addToRenderList(m,R),this.info.render.frame++,ie===!0&&ce.beginShadows();let Y=f.state.shadowsArray;Re.render(Y,R,W),ie===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,X=m.transmissive;if(f.setupLights(),W.isArrayCamera){let he=W.cameras;if(X.length>0)for(let be=0,Pe=he.length;be<Pe;be++){let Te=he[be];uf(J,X,R,Te)}Me&&Ie.render(R);for(let be=0,Pe=he.length;be<Pe;be++){let Te=he[be];cf(m,R,Te,Te.viewport)}}else X.length>0&&uf(J,X,R,W),Me&&Ie.render(R),cf(m,R,W);E!==null&&T===0&&(qe.updateMultisampleRenderTarget(E),qe.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(g,R,W),_e.resetDefaultState(),M=-1,S=null,v.pop(),v.length>0?(f=v[v.length-1],ie===!0&&ce.setGlobalState(g.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function kc(R,W,Y,J){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)Y=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)f.pushLight(R),R.castShadow&&f.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||de.intersectsSprite(R)){J&&ae.setFromMatrixPosition(R.matrixWorld).applyMatrix4(j);let be=Z.update(R),Pe=R.material;Pe.visible&&m.push(R,be,Pe,Y,ae.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||de.intersectsObject(R))){let be=Z.update(R),Pe=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ae.copy(R.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),ae.copy(be.boundingSphere.center)),ae.applyMatrix4(R.matrixWorld).applyMatrix4(j)),Array.isArray(Pe)){let Te=be.groups;for(let We=0,Xe=Te.length;We<Xe;We++){let Be=Te[We],it=Pe[Be.materialIndex];it&&it.visible&&m.push(R,be,it,Y,ae.z,Be)}}else Pe.visible&&m.push(R,be,Pe,Y,ae.z,null)}}let he=R.children;for(let be=0,Pe=he.length;be<Pe;be++)kc(he[be],W,Y,J)}function cf(R,W,Y,J){let X=R.opaque,he=R.transmissive,be=R.transparent;f.setupLightsView(Y),ie===!0&&ce.setGlobalState(g.clippingPlanes,Y),J&&Ae.viewport(A.copy(J)),X.length>0&&pa(X,W,Y),he.length>0&&pa(he,W,Y),be.length>0&&pa(be,W,Y),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function uf(R,W,Y,J){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[J.id]===void 0&&(f.state.transmissionRenderTarget[J.id]=new Kn(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float")?Vs:Pi,minFilter:Li,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let he=f.state.transmissionRenderTarget[J.id],be=J.viewport||A;he.setSize(be.z*g.transmissionResolutionScale,be.w*g.transmissionResolutionScale);let Pe=g.getRenderTarget(),Te=g.getActiveCubeFace(),We=g.getActiveMipmapLevel();g.setRenderTarget(he),g.getClearColor(U),z=g.getClearAlpha(),z<1&&g.setClearColor(16777215,.5),g.clear(),Me&&Ie.render(Y);let Xe=g.toneMapping;g.toneMapping=er;let Be=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),f.setupLightsView(J),ie===!0&&ce.setGlobalState(g.clippingPlanes,J),pa(R,Y,J),qe.updateMultisampleRenderTarget(he),qe.updateRenderTargetMipmap(he),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let bt=0,Ft=W.length;bt<Ft;bt++){let Tt=W[bt],Mt=Tt.object,ze=Tt.geometry,Dt=Tt.material,ut=Tt.group;if(Dt.side===mt&&Mt.layers.test(J.layers)){let In=Dt.side;Dt.side=fn,Dt.needsUpdate=!0,hf(Mt,Y,J,ze,Dt,ut),Dt.side=In,Dt.needsUpdate=!0,it=!0}}it===!0&&(qe.updateMultisampleRenderTarget(he),qe.updateRenderTargetMipmap(he))}g.setRenderTarget(Pe,Te,We),g.setClearColor(U,z),Be!==void 0&&(J.viewport=Be),g.toneMapping=Xe}function pa(R,W,Y){let J=W.isScene===!0?W.overrideMaterial:null;for(let X=0,he=R.length;X<he;X++){let be=R[X],Pe=be.object,Te=be.geometry,We=be.group,Xe=be.material;Xe.allowOverride===!0&&J!==null&&(Xe=J),Pe.layers.test(Y.layers)&&hf(Pe,W,Y,Te,Xe,We)}}function hf(R,W,Y,J,X,he){R.onBeforeRender(g,W,Y,J,X,he),R.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(g,W,Y,J,R,he),X.transparent===!0&&X.side===mt&&X.forceSinglePass===!1?(X.side=fn,X.needsUpdate=!0,g.renderBufferDirect(Y,W,J,X,R,he),X.side=$i,X.needsUpdate=!0,g.renderBufferDirect(Y,W,J,X,R,he),X.side=mt):g.renderBufferDirect(Y,W,J,X,R,he),R.onAfterRender(g,W,Y,J,X,he)}function ma(R,W,Y){W.isScene!==!0&&(W=me);let J=Ee.get(R),X=f.state.lights,he=f.state.shadowsArray,be=X.state.version,Pe=ee.getParameters(R,X.state,he,W,Y),Te=ee.getProgramCacheKey(Pe),We=J.programs;J.environment=R.isMeshStandardMaterial?W.environment:null,J.fog=W.fog,J.envMap=(R.isMeshStandardMaterial?Ve:xe).get(R.envMap||J.environment),J.envMapRotation=J.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,We===void 0&&(R.addEventListener("dispose",te),We=new Map,J.programs=We);let Xe=We.get(Te);if(Xe!==void 0){if(J.currentProgram===Xe&&J.lightsStateVersion===be)return df(R,Pe),Xe}else Pe.uniforms=ee.getUniforms(R),R.onBeforeCompile(Pe,g),Xe=ee.acquireProgram(Pe,Te),We.set(Te,Xe),J.uniforms=Pe.uniforms;let Be=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Be.clippingPlanes=ce.uniform),df(R,Pe),J.needsLights=V0(R),J.lightsStateVersion=be,J.needsLights&&(Be.ambientLightColor.value=X.state.ambient,Be.lightProbe.value=X.state.probe,Be.directionalLights.value=X.state.directional,Be.directionalLightShadows.value=X.state.directionalShadow,Be.spotLights.value=X.state.spot,Be.spotLightShadows.value=X.state.spotShadow,Be.rectAreaLights.value=X.state.rectArea,Be.ltc_1.value=X.state.rectAreaLTC1,Be.ltc_2.value=X.state.rectAreaLTC2,Be.pointLights.value=X.state.point,Be.pointLightShadows.value=X.state.pointShadow,Be.hemisphereLights.value=X.state.hemi,Be.directionalShadowMap.value=X.state.directionalShadowMap,Be.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Be.spotShadowMap.value=X.state.spotShadowMap,Be.spotLightMatrix.value=X.state.spotLightMatrix,Be.spotLightMap.value=X.state.spotLightMap,Be.pointShadowMap.value=X.state.pointShadowMap,Be.pointShadowMatrix.value=X.state.pointShadowMatrix),J.currentProgram=Xe,J.uniformsList=null,Xe}function ff(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=Zs.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function df(R,W){let Y=Ee.get(R);Y.outputColorSpace=W.outputColorSpace,Y.batching=W.batching,Y.batchingColor=W.batchingColor,Y.instancing=W.instancing,Y.instancingColor=W.instancingColor,Y.instancingMorph=W.instancingMorph,Y.skinning=W.skinning,Y.morphTargets=W.morphTargets,Y.morphNormals=W.morphNormals,Y.morphColors=W.morphColors,Y.morphTargetsCount=W.morphTargetsCount,Y.numClippingPlanes=W.numClippingPlanes,Y.numIntersection=W.numClipIntersection,Y.vertexAlphas=W.vertexAlphas,Y.vertexTangents=W.vertexTangents,Y.toneMapping=W.toneMapping}function O0(R,W,Y,J,X){W.isScene!==!0&&(W=me),qe.resetTextureUnits();let he=W.fog,be=J.isMeshStandardMaterial?W.environment:null,Pe=E===null?g.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Gr,Te=(J.isMeshStandardMaterial?Ve:xe).get(J.envMap||be),We=J.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Xe=!!Y.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Be=!!Y.morphAttributes.position,it=!!Y.morphAttributes.normal,bt=!!Y.morphAttributes.color,Ft=er;J.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ft=g.toneMapping);let Tt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Mt=Tt!==void 0?Tt.length:0,ze=Ee.get(J),Dt=f.state.lights;if(ie===!0&&(Q===!0||R!==S)){let ln=R===S&&J.id===M;ce.setState(J,R,ln)}let ut=!1;J.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==Dt.state.version||ze.outputColorSpace!==Pe||X.isBatchedMesh&&ze.batching===!1||!X.isBatchedMesh&&ze.batching===!0||X.isBatchedMesh&&ze.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&ze.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&ze.instancing===!1||!X.isInstancedMesh&&ze.instancing===!0||X.isSkinnedMesh&&ze.skinning===!1||!X.isSkinnedMesh&&ze.skinning===!0||X.isInstancedMesh&&ze.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&ze.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&ze.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&ze.instancingMorph===!1&&X.morphTexture!==null||ze.envMap!==Te||J.fog===!0&&ze.fog!==he||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ce.numPlanes||ze.numIntersection!==ce.numIntersection)||ze.vertexAlphas!==We||ze.vertexTangents!==Xe||ze.morphTargets!==Be||ze.morphNormals!==it||ze.morphColors!==bt||ze.toneMapping!==Ft||ze.morphTargetsCount!==Mt)&&(ut=!0):(ut=!0,ze.__version=J.version);let In=ze.currentProgram;ut===!0&&(In=ma(J,W,X));let ds=!1,kn=!1,mo=!1,Nt=In.getUniforms(),qn=ze.uniforms;if(Ae.useProgram(In.program)&&(ds=!0,kn=!0,mo=!0),J.id!==M&&(M=J.id,kn=!0),ds||S!==R){Ae.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Nt.setValue(B,"projectionMatrix",R.projectionMatrix),Nt.setValue(B,"viewMatrix",R.matrixWorldInverse);let Tn=Nt.map.cameraPosition;Tn!==void 0&&Tn.setValue(B,pe.setFromMatrixPosition(R.matrixWorld)),De.logarithmicDepthBuffer&&Nt.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Nt.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,kn=!0,mo=!0)}if(X.isSkinnedMesh){Nt.setOptional(B,X,"bindMatrix"),Nt.setOptional(B,X,"bindMatrixInverse");let ln=X.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),Nt.setValue(B,"boneTexture",ln.boneTexture,qe))}X.isBatchedMesh&&(Nt.setOptional(B,X,"batchingTexture"),Nt.setValue(B,"batchingTexture",X._matricesTexture,qe),Nt.setOptional(B,X,"batchingIdTexture"),Nt.setValue(B,"batchingIdTexture",X._indirectTexture,qe),Nt.setOptional(B,X,"batchingColorTexture"),X._colorsTexture!==null&&Nt.setValue(B,"batchingColorTexture",X._colorsTexture,qe));let Zn=Y.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&ue.update(X,Y,In),(kn||ze.receiveShadow!==X.receiveShadow)&&(ze.receiveShadow=X.receiveShadow,Nt.setValue(B,"receiveShadow",X.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(qn.envMap.value=Te,qn.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&W.environment!==null&&(qn.envMapIntensity.value=W.environmentIntensity),kn&&(Nt.setValue(B,"toneMappingExposure",g.toneMappingExposure),ze.needsLights&&z0(qn,mo),he&&J.fog===!0&&ne.refreshFogUniforms(qn,he),ne.refreshMaterialUniforms(qn,J,F,D,f.state.transmissionRenderTarget[R.id]),Zs.upload(B,ff(ze),qn,qe)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Zs.upload(B,ff(ze),qn,qe),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Nt.setValue(B,"center",X.center),Nt.setValue(B,"modelViewMatrix",X.modelViewMatrix),Nt.setValue(B,"normalMatrix",X.normalMatrix),Nt.setValue(B,"modelMatrix",X.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let ln=J.uniformsGroups;for(let Tn=0,Dc=ln.length;Tn<Dc;Tn++){let Ir=ln[Tn];Je.update(Ir,In),Je.bind(Ir,In)}}return In}function z0(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function V0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,W,Y){let J=Ee.get(R);J.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Ee.get(R.texture).__webglTexture=W,Ee.get(R.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Y,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){let Y=Ee.get(R);Y.__webglFramebuffer=W,Y.__useDefaultFramebuffer=W===void 0};let H0=B.createFramebuffer();this.setRenderTarget=function(R,W=0,Y=0){E=R,_=W,T=Y;let J=!0,X=null,he=!1,be=!1;if(R){let Te=Ee.get(R);if(Te.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(B.FRAMEBUFFER,null),J=!1;else if(Te.__webglFramebuffer===void 0)qe.setupRenderTarget(R);else if(Te.__hasExternalTextures)qe.rebindTextures(R,Ee.get(R.texture).__webglTexture,Ee.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Be=R.depthTexture;if(Te.__boundDepthTexture!==Be){if(Be!==null&&Ee.has(Be)&&(R.width!==Be.image.width||R.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(R)}}let We=R.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(be=!0);let Xe=Ee.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Xe[W])?X=Xe[W][Y]:X=Xe[W],he=!0):R.samples>0&&qe.useMultisampledRTT(R)===!1?X=Ee.get(R).__webglMultisampledFramebuffer:Array.isArray(Xe)?X=Xe[Y]:X=Xe,A.copy(R.viewport),L.copy(R.scissor),P=R.scissorTest}else A.copy(N).multiplyScalar(F).floor(),L.copy($).multiplyScalar(F).floor(),P=oe;if(Y!==0&&(X=H0),Ae.bindFramebuffer(B.FRAMEBUFFER,X)&&J&&Ae.drawBuffers(R,X),Ae.viewport(A),Ae.scissor(L),Ae.setScissorTest(P),he){let Te=Ee.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+W,Te.__webglTexture,Y)}else if(be){let Te=W;for(let We=0;We<R.textures.length;We++){let Xe=Ee.get(R.textures[We]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+We,Xe.__webglTexture,Y,Te)}}else if(R!==null&&Y!==0){let Te=Ee.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Te.__webglTexture,Y)}M=-1},this.readRenderTargetPixels=function(R,W,Y,J,X,he,be,Pe=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Ee.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&be!==void 0&&(Te=Te[be]),Te){Ae.bindFramebuffer(B.FRAMEBUFFER,Te);try{let We=R.textures[Pe],Xe=We.format,Be=We.type;if(!De.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-J&&Y>=0&&Y<=R.height-X&&(R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Pe),B.readPixels(W,Y,J,X,Le.convert(Xe),Le.convert(Be),he))}finally{let We=E!==null?Ee.get(E).__webglFramebuffer:null;Ae.bindFramebuffer(B.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(R,W,Y,J,X,he,be,Pe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Ee.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&be!==void 0&&(Te=Te[be]),Te)if(W>=0&&W<=R.width-J&&Y>=0&&Y<=R.height-X){Ae.bindFramebuffer(B.FRAMEBUFFER,Te);let We=R.textures[Pe],Xe=We.format,Be=We.type;if(!De.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,it),B.bufferData(B.PIXEL_PACK_BUFFER,he.byteLength,B.STREAM_READ),R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Pe),B.readPixels(W,Y,J,X,Le.convert(Xe),Le.convert(Be),0);let bt=E!==null?Ee.get(E).__webglFramebuffer:null;Ae.bindFramebuffer(B.FRAMEBUFFER,bt);let Ft=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Yd(B,Ft,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,it),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,he),B.deleteBuffer(it),B.deleteSync(Ft),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,Y=0){let J=Math.pow(2,-Y),X=Math.floor(R.image.width*J),he=Math.floor(R.image.height*J),be=W!==null?W.x:0,Pe=W!==null?W.y:0;qe.setTexture2D(R,0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,be,Pe,X,he),Ae.unbindTexture()};let G0=B.createFramebuffer(),W0=B.createFramebuffer();this.copyTextureToTexture=function(R,W,Y=null,J=null,X=0,he=null){he===null&&(X!==0?(ks("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=X,X=0):he=0);let be,Pe,Te,We,Xe,Be,it,bt,Ft,Tt=R.isCompressedTexture?R.mipmaps[he]:R.image;if(Y!==null)be=Y.max.x-Y.min.x,Pe=Y.max.y-Y.min.y,Te=Y.isBox3?Y.max.z-Y.min.z:1,We=Y.min.x,Xe=Y.min.y,Be=Y.isBox3?Y.min.z:0;else{let Zn=Math.pow(2,-X);be=Math.floor(Tt.width*Zn),Pe=Math.floor(Tt.height*Zn),R.isDataArrayTexture?Te=Tt.depth:R.isData3DTexture?Te=Math.floor(Tt.depth*Zn):Te=1,We=0,Xe=0,Be=0}J!==null?(it=J.x,bt=J.y,Ft=J.z):(it=0,bt=0,Ft=0);let Mt=Le.convert(W.format),ze=Le.convert(W.type),Dt;W.isData3DTexture?(qe.setTexture3D(W,0),Dt=B.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(qe.setTexture2DArray(W,0),Dt=B.TEXTURE_2D_ARRAY):(qe.setTexture2D(W,0),Dt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,W.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,W.unpackAlignment);let ut=B.getParameter(B.UNPACK_ROW_LENGTH),In=B.getParameter(B.UNPACK_IMAGE_HEIGHT),ds=B.getParameter(B.UNPACK_SKIP_PIXELS),kn=B.getParameter(B.UNPACK_SKIP_ROWS),mo=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Tt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Tt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,We),B.pixelStorei(B.UNPACK_SKIP_ROWS,Xe),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Be);let Nt=R.isDataArrayTexture||R.isData3DTexture,qn=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){let Zn=Ee.get(R),ln=Ee.get(W),Tn=Ee.get(Zn.__renderTarget),Dc=Ee.get(ln.__renderTarget);Ae.bindFramebuffer(B.READ_FRAMEBUFFER,Tn.__webglFramebuffer),Ae.bindFramebuffer(B.DRAW_FRAMEBUFFER,Dc.__webglFramebuffer);for(let Ir=0;Ir<Te;Ir++)Nt&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ee.get(R).__webglTexture,X,Be+Ir),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ee.get(W).__webglTexture,he,Ft+Ir)),B.blitFramebuffer(We,Xe,be,Pe,it,bt,be,Pe,B.DEPTH_BUFFER_BIT,B.NEAREST);Ae.bindFramebuffer(B.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(X!==0||R.isRenderTargetTexture||Ee.has(R)){let Zn=Ee.get(R),ln=Ee.get(W);Ae.bindFramebuffer(B.READ_FRAMEBUFFER,G0),Ae.bindFramebuffer(B.DRAW_FRAMEBUFFER,W0);for(let Tn=0;Tn<Te;Tn++)Nt?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Zn.__webglTexture,X,Be+Tn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Zn.__webglTexture,X),qn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ln.__webglTexture,he,Ft+Tn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ln.__webglTexture,he),X!==0?B.blitFramebuffer(We,Xe,be,Pe,it,bt,be,Pe,B.COLOR_BUFFER_BIT,B.NEAREST):qn?B.copyTexSubImage3D(Dt,he,it,bt,Ft+Tn,We,Xe,be,Pe):B.copyTexSubImage2D(Dt,he,it,bt,We,Xe,be,Pe);Ae.bindFramebuffer(B.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else qn?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(Dt,he,it,bt,Ft,be,Pe,Te,Mt,ze,Tt.data):W.isCompressedArrayTexture?B.compressedTexSubImage3D(Dt,he,it,bt,Ft,be,Pe,Te,Mt,Tt.data):B.texSubImage3D(Dt,he,it,bt,Ft,be,Pe,Te,Mt,ze,Tt):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,he,it,bt,be,Pe,Mt,ze,Tt.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,he,it,bt,Tt.width,Tt.height,Mt,Tt.data):B.texSubImage2D(B.TEXTURE_2D,he,it,bt,be,Pe,Mt,ze,Tt);B.pixelStorei(B.UNPACK_ROW_LENGTH,ut),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,In),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ds),B.pixelStorei(B.UNPACK_SKIP_ROWS,kn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,mo),he===0&&W.generateMipmaps&&B.generateMipmap(Dt),Ae.unbindTexture()},this.initRenderTarget=function(R){Ee.get(R).__webglFramebuffer===void 0&&qe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?qe.setTextureCube(R,0):R.isData3DTexture?qe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?qe.setTexture2DArray(R,0):qe.setTexture2D(R,0),Ae.unbindTexture()},this.resetState=function(){_=0,T=0,E=null,Ae.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}});function Jo(n,e){let t=es(n.length-2,Math.floor(e)),i=e-t,r=n[mn(0,t-1)],s=n[t],o=n[t+1],a=n[es(n.length-1,t+2)];return s.map((c,l)=>{let u=(o[l]-r[l])*.42,h=(a[l]-c)*.42,d=o[l]-c;return c+i*(u+i*(3*d-2*u-h+i*(u+h-2*d)))})}function Mh(){let n=[],e=[],t=[],i=(o,a,c,l)=>{n.push(o,a,c),e.push(l.r,l.g,l.b)};function r(o,a,c,l=!1){let u=n.length/3;a.forEach((d,p)=>{let x=u+p*o;for(let y=0;y<o;y++){if(c(d,y*Js/o,i),!p)continue;let m=x+y,f=x+(y+1)%o;l?t.push(m-o,m,f,f,f-o,m-o):t.push(m-o,f-o,f,f,m,m-o)}});let h=n.length/3-o;for(let d=1;d<o-1;d++)l?t.push(u,u+d,u+d+1,h,h+d+1,h+d):t.push(u,u+d+1,u+d,h,h+d,h+d+1)}function s(o,a,c,l){let u=new It;u.setAttribute("position",new rt(n,3)),u.setAttribute("color",new rt(e,3)),u.setIndex(t),u.translate(-c[0],-c[1],-c[2]),u.computeVertexNormals();let h=new st(u,l);return h.name=o,h.position.set(...c),a.add(h),h}return{sweep:r,mesh:s}}function ac(n,e){return Array.from({length:(n.length-1)*e+1},(t,i)=>i/e)}function Ov(n,e,t){let i=[[-1.72,1.74,-1.72,1.7,.024,1.2],[-1.53,2.16,-1.55,1.27,.49,1.2],[-1.17,2.45,-1.25,1.1,.73,1.23],[-.74,2.61,-.81,1.03,.88,1.26],[-.27,2.58,-.36,1.07,.85,1.23],[.16,2.5,.29,1.02,.8,1.22],[.54,2.48,.87,.95,.84,1.21],[.87,2.5,1.48,1.01,.93,1.16],[1.05,2.62,2.05,1.26,.91,1.04],[1.09,2.79,2.45,1.71,.8,.95],[1.08,3.01,2.48,2.3,.68,.89],[1.04,3.32,2.2,2.84,.565,.84],[1.09,3.63,2.13,3.29,.505,.84],[1.24,3.86,2.19,3.67,.47,.84],[1.43,4.02,2.1,3.93,.35,.81],[1.79,4.12,1.84,4.12,.025,.79]],r=e?24:40,s=e?5:8,o=ac(i,e?2:3),a=[5.2,6.62,7.96,9.13,10.18,11.11,12.01,12.84];for(let l of a)o.push(l-.038,l,l+.075);o.sort((l,u)=>l-u);let c=Mh();return c.sweep(r,o,(l,u,h)=>{let d=Math.round(u/Js*r),p=es(d,r-d),x=Jo(i,l)[5],y=p<=s,m=(d>r/2?-1:1)*(y?p*x/s:x+.018+(jr-x-.018)*(p-s-1)/(r/2-s-1)),f=nr(m),w=pn(m),v=dn((l-3)/4)*dn((14-l)/2)*mn(0,f),[g,b,_,T,E]=Jo(i,l-.33*v),M=1,S=Yo.clone().lerp(bh,.18+.2*mn(0,1-f)*.3);if(y){let L=a.reduce((U,z)=>es(U,Ys(l-z)),1),P=dn(1-L/.106)*(.22+.09*Ys(w));M-=P*.046,S.copy(Fv).lerp(Rp,P+.1*w*w)}else S.lerp(_h,.17+.23*mn(0,f)),S.multiplyScalar(1-.14*Cp(-((l-5)**2)/9)*Ys(w));let A=.5+.5*f*M;h(g+(_-g)*A,b+(T-b)*A,E*w*M,S)},!0),c.mesh("Breast and neck",n,[0,1.94,0],t)}function Ep(n,e,t,i,r){let s=t>0,o=e?1.703:-.415,a=e?2.048:1.89,c=(e?.754:.675)*t,l=e?s?1.264:1.613:s?-1.12:-.79,u=e?1.1:.936,h=(e?.969:.874)*t,d=e?s?1.494:1.91:s?-1.245:-.78,p=.327,x=(e?1.014:.963)*t,y=e?1:.92,m=(e?"Front":"Hind")+(s?" R ":" L "),f=i?1:2;function w(k,D){let F=Mh();return F.sweep(i?12:18,ac(k,f),(G,O,N)=>{let[$,oe,de,ie,Q,j=0]=Jo(k,G),pe=nr(O),ae=pn(O),me=G/(k.length-1),Me=Yo.clone().lerp(_h,.08+.12*nr((me-.37)*jr)),_t=D==="arm"?.08+.12*mn(0,-ae*t)+.35*dn((me-.62)/.38):.08+.3*dn(1-me*4)+.07*dn((me-.74)*4);Me.lerp(bh,_t),N($+pe*mn(.003,ie),oe+j*pe,de+ae*mn(.003,Q),Me)}),F}let v=w(e?[[o-.075,a+.432,c,.014,.014,0],[o-.051,a+.382,c,.21,.19,0],[o-.024,a+.29,c,.389,.349,0],[o-.008,a+.11,c,.485,.44,.024],[o,a-.11,c+t*.034,.527,.466,.044],[o+(l-o)*.247,a-.341,c+t*.081,.495,.42,.068],[o+(l-o)*.743,u+.316,h-t*.062,.397,.37,.071],[l+.016,u+.095,h,.404,.381,.038],[l,u-.061,h,.346,.353,0],[l,u-.22,h,.228,.244,0],[l,u-.299,h,.015,.015,0]]:[[o,a+.507,c,.013,.016,0],[o,a+.448,c,.29,.263,.035],[o,a+.295,c,.525,.407,.094],[o,a+.061,c,.64,.494,.15],[o-.069,a-.226,c+t*.083,.648,.528,.175],[o+(l-o)*.389,a-.52,c+t*.144,.619,.508,.158],[o+(l-o)*.594,u+.213,h+t*.048,.516,.452,.156],[l+.181,u+.042,h+t*.027,.408,.388,.104],[l+.108,u-.128,h+t*.011,.283,.284,.053],[l,u-.216,h,.013,.014,0]],"arm").mesh(m+"upper",n,[o,a,c],r),g=d-(e?.115:.089),b=w([[l,u+.32,h,.015,.013,0],[l,u+.264,h,.2*y,.2*y,0],[l,u+.156,h,.343*y,.333*y,0],[l,u-.005,h,.391*y,.391*y,0],[l+(g-l)*.265,u-.148,h+(x-h)*.32,.411*y,.407*y,0],[l+(g-l)*.706,p+.263,h+(x-h)*.712,.407*y,.395*y,0],[g,p+.091,x,.394*y,.409*y,0],[g,p-.044,x,.371*y,.372*y,0],[g,p-.162,x,.305*y,.322*y,0],[g,p-.216,x,.012,.012,0]],"shin").mesh(m+"shank",v,[l,u,h],r);b.position.sub(v.position);let _=Mh(),T=[[-.052,.603,.015,.017],[-.049,.573,.241,.294],[-.011,.508,.418,.432],[.019,.407,.501,.508],[.051,.274,.558,.596],[.074,.151,.584,.631],[.074,.061,.556,.612],[.066,.013,.506,.553],[.064,.007,.13,.133]];_.sweep(i?24:44,ac(T,f),(k,D,F)=>{let[G,O,N,$]=Jo(T,k),oe=pn(D),de=nr(D),ie=Cp(-(((Ys(oe)-.351)/.111)**2))*dn(de*2)*dn((k-1)*.71)*dn((7.9-k)/2.4),Q=Yo.clone().lerp(bh,.11+ie*.84+.39*dn((k-5)/2));Q.lerp(_h,.09*(1-ie)),F(d+(G+N*de-.129*ie)*y,O*y*(1-.235*ie),x+$*oe*y,Q)});let E=[[.004,.323,.01,.012],[.01,.294,.089,.086],[.022,.236,.148,.122],[.056,.163,.173,.139],[.112,.091,.165,.121],[.181,.034,.126,.076],[.237,.008,.076,.039],[.251,.005,.009,.007]];for(let k of[-1,0,1])_.sweep(i?8:12,ac(E,f),(D,F,G)=>{let[O,N,$,oe]=Jo(E,D),de=k?1.075:1.211,ie=(O+$*nr(F))*de,Q=Bv.clone().lerp(Rp,.06+.38*dn(-nr(F))+.17*dn((D-4)/2));G(d+y*((k?.348:.484)+ie),N*y*de-52e-5,x+y*(k*(.377+.206*ie)+oe*pn(F)*de),Q)});let M=_.mesh(m+"paw",b,[d,p,x],r);M.position.sub(new V(l,u,h)),M.rotation.order="ZYX",M.rotation.y=-(e?.311:.384)*t;let S=new V(0,1,0);for(let k of[v,b,M]){let{normal:D,position:F,color:G}=k.geometry.attributes,O=new V,N=new V,$=new V,oe=new re,de=k===v?[o,a,c]:k===b?[l,u,h]:[d,p,x];for(let ie=0;ie<F.count;ie++){O.fromBufferAttribute(F,ie),k===M&&O.applyAxisAngle(S,M.rotation.y);let Q=O.x+de[0],j=O.y+de[1],pe=O.z+de[2];N.fromBufferAttribute(D,ie),oe.fromBufferAttribute(G,ie);let ae=dn(1-mn(0,Ys(j-u)-.11)/.28),me=dn(1-mn(0,Ys(j-p-.054)-.068)/.195);if(ae>0&&($.set(Q-l,e?-.061:-(Q-l)*.32,pe-h).normalize(),N.lerp($,ae*.983).normalize(),oe.lerp(Yo,ae*.93)),me>0&&G.getY(ie)<.4){let Me=me*dn((.496-(Q-d))/.29);$.set(Q-g,.065+mn(0,Q-g-.14)*.55,pe-x).normalize(),k===M&&$.applyAxisAngle(S,-M.rotation.y),N.lerp($,Me*.99).normalize(),oe.lerp(Yo,Me*.934)}D.setXYZ(ie,N.x,N.y,N.z),G.setXYZ(ie,oe.r,oe.g,oe.b)}}let A=vh(l-o,u-a),L=vh(d-l,p-u),P=oc(u-a,l-o),U=oc(p-u,d-l);function z(k,D,F){let G=(F+(s?0:.5)+(e?0:.5))*Js,O=pn(G),N=0,$=0,oe=0,de=0;k==="walk"?(N=-.307*nr(G),$=.241*mn(0,O)**1.6,oe=-.23*mn(0,O)**2*nr(G),de=.027*pn(G*2)):k==="flight"?(N=e?-.34:-.46,$=(e?.55:.49)+.068*pn(G),oe=-.53+.092*O):k==="strike"?(de=-.109*pn(jr*F)**2,e&&s&&($=.23*pn(jr*F)**4,N=.204*pn(jr*F)**4)):de=(e?.021:.009)*pn(D*Js/3);let ie=d+N-o,Q=A+L-.006;v.position.y=es(a+de,p+$+Math.sqrt(mn(.01,Q*Q-ie*ie)));let j=p+$-v.position.y,pe=vh(ie,j),ae=oc(j,ie)-Nv(mn(-1,es(1,(A**2+pe**2-L**2)/(2*A*pe)))),me=oc(j-A*pn(ae),ie-A*nr(ae));v.rotation.z=ae-P,b.rotation.z=me-U-v.rotation.z,M.rotation.z=oe-(me-U)}return z}function Lp(n,e){let t=new $t({vertexColors:!0,roughness:.61,side:mt}),i=Ov(n,e,t),r=[-1,1].flatMap(o=>[Ep(n,!0,o,e,t),Ep(n,!1,o,e,t)]),s=new Qt;return s.name="Neck joint",s.position.set(1.69,3.55-1.94,0),i.add(s),{anchor:s,pose(o,a,c){let l=pn(a*Js/3),u=o==="strike"?pn(jr*c)**2:0,h=o==="idle"?l:0;i.scale.set(1+.003*h,1+.01*h-.013*u,1+.016*h),i.position.y=1.94-.057*u+(o==="walk"?.027*pn(c*Js*2):0);for(let d of r)d(o,a,c)}}}var pn,nr,jr,es,mn,Ys,Cp,vh,oc,Nv,Js,Uv,dn,Yo,_h,bh,Fv,Rp,Bv,Pp=Ze(()=>{On();({sin:pn,cos:nr,PI:jr,min:es,max:mn,abs:Ys,exp:Cp,hypot:vh,atan2:oc,acos:Nv}=Math),Js=jr*2,Uv=n=>mn(0,es(1,n)),dn=n=>(n=Uv(n),n*n*(3-2*n)),Yo=new re(14434352),_h=new re(15882547),bh=new re(11413296),Fv=new re(16764551),Rp=new re(14583614),Bv=new re(16770220)});function Vv(n){let e=[],t=[],i=[],r=(y,m)=>{let f=e.length/3;return e.push(y.x-Ks[0],y.y-Ks[1],y.z-Ks[2]),t.push(m.r,m.g,m.b),f};function s(y,m,f,w){i.push(y,m,f,y,f,w)}function o(y,m,f,w=!1){let v=new V(0,0,1),g=0;for(let b=0;b<y.length;b++){let _=(y[b+1]||y[b]).clone().sub(y[b-1]||y[b]).normalize(),T=new V().crossVectors(v,_).normalize();v.crossVectors(_,T).normalize();let E=m[b],M=e.length/3;for(let S=0;S<f;S++){let A=2*$s*S/f,L=T.clone().multiplyScalar(Ah(A)).addScaledVector(v,Ni(A)),P=y[b].clone().addScaledVector(L,E),U=Math.max(0,L.y*.78+L.z*.62),z=Di.red.clone().lerp(Di.rim,w?.04:Math.max(0,.33-L.y*.46));if(z.lerp(Di.sun,yi(U,2)*.49),w&&z.lerp(Di.accent,.58*yi(b/(y.length-1),1.25)),r(P,z),b){let k=(S+1)%f;s(g+S,g+k,M+k,M+S)}}if(!b||b===y.length-1){let S=r(y[b],Di.red);for(let A=0;A<f;A++){let L=M+A,P=M+(A+1)%f;b?i.push(S,L,P):i.push(S,P,L)}}g=M}}function a(y,m,f,w,v){let g=n?11:20,b=v===2?n?4:7:n?9:15,_=[];for(let M of[1,-1]){let S=[];for(let A=0;A<=g;A++){let L=[],P=.052+.948*(A/g),U=y(P),z=m(P);for(let k=0;k<=b;k++){let D=k/b,F=4*D*(1-D),G=f*F*P*P*P,O=U.clone().lerp(z,D);O.y+=G,O.z+=w*F*P*(1.36-P)+M*(.006+.016*F*Ni($s*P));let N=v===0?1:v===1?.93:.56,$=(1-yi(1-D,6)*.78)*(1-yi(D,7)*.56),oe=N*$,de=Di.rim.clone().lerp(Di.rose,.23+.76*oe);if(de.lerp(Di.glow,Math.min(1,oe*yi(P,1.12)*1.4)),de.lerp(Di.haze,Math.min(1,N*yi(P,4))*.92),de.lerp(Di.gold,N*yi(P,19)*.9),de.multiplyScalar(1+.82*N*yi(P,1.42)+.3*F*P),M<0&&de.multiplyScalar(.91),L.push(r(O,de)),A&&k){let ie=S[A-1];M===1?s(ie[k-1],L[k-1],L[k],ie[k]):s(ie[k-1],ie[k],L[k],L[k-1])}}S.push(L)}_.push(S)}let[T,E]=_;for(let M=0;M<b;M++)s(T[g][M+1],T[g][M],E[g][M],E[g][M+1]),s(T[0][M],T[0][M+1],E[0][M+1],E[0][M]);for(let M=0;M<g;M++)s(T[M+1][0],T[M][0],E[M][0],E[M+1][0]),s(T[M][b],T[M+1][b],E[M+1][b],E[M][b])}a(Sh,wh,.403,.26,0),a(wh,Ip,.297,.228,1),a(Ip,Th,.052,.144,2);let c=n?12:21,l=[],u=[];for(let y=c;y>=1;y--){let m=y/c,f=.88*m+.12;l.push(Th(f)),u.push(.139+.066*f*f)}let h=new Bs(Th(.12),ti([.699,3.674,1.016]),ti([.645,3.597,1.033]),Sh(.118)),d=n?8:14;for(let y=0;y<=d;y++)l.push(h.getPoint(y/d)),u.push(.139-.009*y/d+.004*Ni($s*y/d));for(let y=1;y<=c;y++){let m=.118+.882*y/c;l.push(Sh(m)),u.push(.008+.137*yi(1-m,.77))}o(l,u,n?9:16);let p=Array.from({length:c+1},(y,m)=>m/c);o(p.map(wh),p.map(y=>.01+.05*yi(1-y,.8)),n?6:10,!0);let x=new It;return x.setAttribute("position",new rt(e,3)),x.setAttribute("color",new rt(t,3)),x.setIndex(i),x.computeVertexNormals(),x}function kp(n,e=!1){let t=Vv(e),i=new $t({vertexColors:!0,side:mt,roughness:.57}),r=[1,-1].map(o=>{let a=o>0?t:t.clone().scale(1,1,-1);if(o<0){let l=a.index.array;for(let u=0;u<l.length;u+=3){let h=l[u];l[u]=l[u+1],l[u+1]=h}}let c=new st(a,i);return c.name=o>0?"Right wing":"Left wing",c.position.set(Ks[0],Ks[1],o*Ks[2]),n.add(c),c});function s(o,a,c){let l=2*$s*c,u=0,h=0,d=0;if(o==="flight")u=.82+.09*Ah(l),h=.155+.655*Ni(l-.3),d=-.17+.1*Ah(l+.38);else if(o==="strike"){let p=yi(Ni($s*c),2);u=.54*p,h=p*(.18+.34*Ni(l-2.4)),d=-.11*p}else if(o==="walk")u=.042+.026*Ni(2*l),h=.066*Ni(2*l-.3),d=.035*Ni(2*l);else{let p=Ni(a*2*$s/3);u=.028*p,h=.041*p,d=-.022*p}r.forEach((p,x)=>{let y=x?-1:1;p.rotation.set(y*h,y*u,d,"XYZ")})}return{pose:s}}var $s,Ni,Ah,yi,ti,Eh,Ks,lc,Sh,wh,Ip,zv,Th,Di,Dp=Ze(()=>{On();({PI:$s,sin:Ni,cos:Ah,pow:yi}=Math),ti=n=>new V(...n),Eh=(n,e,t,i)=>{let r=new Bs(ti(n),ti(e),ti(t),ti(i));return s=>r.getPoint(s)},Ks=[1.08,2.24,.68],lc=[.65,3.58,1.02],Sh=Eh(lc,[-.13,3.62,1.19],[-1.55,2.9,1.44],[-1.71,1.925,1.32]),wh=Eh(lc,[.13,3.2,1.26],[-.38,2.39,1.39],[-.47,1.76,1.27]),Ip=Eh(lc,[.46,3.14,1.02],[.34,2.4,1.04],[.69,2,.92]),zv=new Gt([ti(lc),ti([.527,3.25,1.025]),ti([.535,2.89,1]),ti([.622,2.73,.96]),ti([1.075,2.45,.795]),ti([1.236,2.085,.476])],!1,"catmullrom",.4),Th=n=>zv.getPoint(n),Di={red:new re("#bd2e33"),sun:new re("#f45d36"),rim:new re("#851e2e"),rose:new re("#db482b"),accent:new re("#f57436"),glow:new re("#ffb23e"),haze:new re("#ffcc66"),gold:new re("#ffdf86")}});function Ch(n,e){let t=Ar(n.length-2,Math.floor(e)),i=e-t;return n[t].map((r,s)=>{let o=n[Ui(0,t-1)][s],a=n[t+1][s],c=n[Ar(n.length-1,t+2)][s];return r+i*.5*(a-o+i*(2*o-5*r+4*a-c+i*(3*(r-a)+c-o)))})}function Rh(n,e,t,i,r){let s=new It,o=[],a=[],c=[];for(let u=0;u<=e;u++)for(let h=0;h<t;h++){let[d,p]=r(u/e,h);if(o.push(d.x,d.y,d.z),a.push(p.r,p.g,p.b),u){let x=(u-1)*t+h,y=(u-1)*t+(h+1)%t;c.push(x,y,x+t,y,y+t,x+t)}}for(let u of[0,e*t]){let h=o.length/3,d=new V,p=new V;for(let x=0;x<t;x++){d.add(new V().fromArray(o,(u+x)*3)),p.add(new V().fromArray(a,(u+x)*3));let y=u+x,m=u+(x+1)%t;u?c.push(h,y,m):c.push(h,m,y)}o.push(...d.divideScalar(t).toArray()),a.push(...p.divideScalar(t).toArray())}s.setAttribute("position",new rt(o,3)),s.setAttribute("color",new rt(a,3)),s.setIndex(c),s.computeVertexNormals();let l=new st(s,i);return l.name=n,l}function Up(n,e=!1){let t=new $t({vertexColors:!0,roughness:.63,side:mt}),i=new gi({vertexColors:!0,side:mt,toneMapped:!1}),r=new Ot;r.name="Tail swivel",r.position.set(-1.21,1.68,0),n.add(r);let s=e?16:26,o=e?5:8,a=new Gt(Lh.map(g=>new V(g[0],g[1],g[2])),!1,"catmullrom",.5),c=Rh("Tapered tail",e?24:44,s,t,(g,b)=>{let _=a.getTangent(g),T=a.getPoint(g).sub(r.position),E=new V(-_.y*vi((g-.228)/.133),_.x,0).normalize(),M=_.clone().cross(E).normalize(),[,,,S,A,L]=Ch(Lh,g*(Lh.length-1)),P=Ui(.04,L),U=e?.063:.029,z=b<=o,k=z?-P+2*P*b/o:P+U+(2*Tr-2*(P+U))*(b-o-1)/(s-o-2);T.addScaledVector(E,$o(k)*S).addScaledVector(M,En(k)*A);let D=z?ni(16764551).lerp(ni(15898450),vi(g*.9)):ni(14434352).lerp(ni(11543345),vi((g-.38)*2.8));return z||(D.lerp(ni(16535594),vi((g-.775)*5)),D.multiplyScalar(1-.16*Ui(0,-$o(k))*vi(1-g*2))),z&&g>.72&&D.lerp(ni(12396072),vi((g-.72)*8)),[T,D]});r.add(c);let l=new Ot;l.name="Wick",l.position.set(-2.488,2.806,.272).sub(r.position),r.add(l);let u=new Ot;u.name="Living ember",l.add(u);let h=new Qt;h.name="Ember centre",h.position.y=.897,u.add(h);let d=e?15:26,p=e?[0,3,4,6,7,8,9,10,11,12,15]:[0,5,6,9,10,13,16,17,20,21,26],x=[16744996,16734992,16753438,16765507,16774787,16777130,16772708,16763191,16758309,16747284,16735254].map(ni),y=Rh("Flame",e?25:45,d*2,i,(g,b)=>{let[_,T,E,M,S,A,L,P,U]=Ch(Np,g*(Np.length-1)),z=Ui(.3,E-T),k=me=>Hv(1-2*vi((me-T)/z)),D=b<=d?1:-1,F=b<=d?b:2*d-b,G=Ui(.18,Ar(Tr-.7,k(M))),O=Ar(Tr-.18,Ui(G+.48,k(S))),N=Ar(O-.21,Ui(G+.104,k(A))),$=Ui(N+.11,Ar(O-.1,k(L))),oe=[0,G-.045,G,N-.04,N,(N+$)/2,$,$+.04,O,O+.04,Tr],de=p.findIndex((me,Me)=>Me>0&&me>=F),ie=(F-p[de-1])/(p[de]-p[de-1]),Q=oe[de-1]+ie*(oe[de]-oe[de-1]),j=x[de-1].clone().lerp(x[de],ie),pe=vi(1-Ar(Q,Tr-Q)/.44)**2;return j.lerp(ni(16761143),pe*vi((161-_)/50)*.66),j.lerp(ni(16271380),vi((_-114)/50)),j.lerp(ni(16756780),.41*vi((_-133)/30)*pe),[new V((T+z*(1-$o(Q))*.5)/100,_/100,(U+D*En(Q)*Ui(.2,P))/100),j]});u.add(y);function m(g,b,_,T){let E=new Ot;E.position.set(_,T,0),u.add(E);let M=e?9:14,S=new Gt(b.map(L=>new V(L[0],L[1],L[2])),!1,"catmullrom",.5),A=Rh(g,e?10:16,M,i,(L,P)=>{let U=S.getTangent(L),z=S.getPoint(L).multiplyScalar(.01).sub(E.position),k=new V(-U.y,U.x,0).normalize(),D=U.clone().cross(k).normalize(),F=2*Tr*P/M,G=Ch(b,L*(b.length-1))[3]/100;z.addScaledVector(k,$o(F)*G).addScaledVector(D,En(F)*G*.84);let O=ni(16738580).lerp(ni(16748819),.5-.45*$o(F));return[z,O]});return E.add(A),E}let f=m("Split flame",[[-11,84,-7,20],[-10,105,-8,17],[-19,116,-9,10],[-33,119,-10,6],[-42,114,-10,3],[-45,106,-10,.2]],-.05,.88),w=m("Ember curl",[[17,32,2,16],[37,28,4,13],[48,35,5,7],[52,40,5,3],[50,48,4,.2]],.2,.32);function v(g,b,_){let T=_*2*Tr,E=g==="walk",M=g==="flight",A=g==="strike"?En(_*Tr)**2:0,L=(E?.195:M?.118:.102)*En(T);r.rotation.set(.056*En(T),L,-.05*En(T)+(M?.112:0)+.094*A),l.rotation.set(-.074*En(T),.598+.147*En(T*2),-.081*En(T*2)+.06*A);let P=.058*En(T*3)+.021*En(T*5);u.scale.set(1-P*.65+A*.12,1+P+A*.14,1+P*.4),f.rotation.z=.126*En(T*3),w.rotation.z=.111*En(T*2)}return v("idle",0,0),{pose:v,fire:h}}var En,$o,Tr,Ui,Ar,Hv,vi,ni,Lh,Np,Fp=Ze(()=>{On();({sin:En,cos:$o,PI:Tr,max:Ui,min:Ar,acos:Hv}=Math),vi=n=>Ar(1,Ui(0,n)),ni=n=>new re(n);Lh=[[-.68,1.84,0,.69,.78,1.27],[-.99,1.8,0,.74,.838,1.25],[-1.25,1.698,0,.682,.754,1.205],[-1.73,1.4,0,.465,.566,1.152],[-2.13,1.304,.062,.397,.448,1.108],[-2.49,1.369,.152,.394,.413,1.02],[-2.79,1.592,.193,.354,.359,.962],[-2.973,1.938,.209,.302,.312,.86],[-3.029,2.253,.216,.231,.251,.648],[-2.99,2.459,.23,.184,.199,.455],[-2.886,2.635,.26,.145,.156,.268],[-2.689,2.819,.303,.115,.121,.102],[-2.467,2.953,.392,.072,.078,.042],[-2.347,3.135,.489,.005,.005,.042]],Np=[[2,-12,-11,-11.9,-11.3,-11.7,-11.4,.5,-3],[10,-12,15,-3,11,0,5,10,-2],[19,-14,36,-6,24,3,14,18,-3],[31,-20,49,1,29,8,22,26,-1],[44,-45,45,-13,25,-1,23,32,-4],[59,-53,42,-29,17,-8,16,39,-8],[69,-54,62,-33,26,-13,17,43,-9],[83,-50,81,-32,59,-12,30,47,-9],[99,-37,93,-26,72,-3,60,47,-5],[111,-21,95,-16,73,24,62,43,1],[120,12,93,17,69,37,55,39,6],[128,26,90,29,62,44,53,35,9],[141,21,83,29,51,43,46,30,11],[153,5,71,15,35,29,31,25,12],[164,-2,53,5,18,11,13,20,13],[175,-1,26,3,8,5,6,12,12],[187,7,15,9,12,10,11,5,9],[197,20,21,20.2,20.7,20.4,20.5,.5,6]]});function Gp(n,e){let t=0;for(;t<n.length-2&&e>n[t+1][0];)t++;let i=n[Oi(0,t-1)],r=n[t],s=n[t+1],o=n[Hp(n.length-1,t+2)],a=s[0]-r[0],c=Bi((e-r[0])/a),l=1-c;return r.map((u,h)=>u*l*l*(1+2*c)+s[h]*c*c*(3-2*c)+a*c*l*(l*(s[h]-i[h])/(s[0]-i[0])-c*(o[h]-u)/(o[0]-r[0])))}function js(n,e,t,i=!1,r=!1){let s=[],o=[],a=[],c=Ko(t);function l(d,p,x,y=1,m=!1){let f=s.length/3,w=m?d:d+1;for(let v=0;v<=p;v++)for(let g=0;g<w;g++){let[b,_]=x(g/d,v/p);if(s.push(...b.sub(c).toArray()),o.push(..._.toArray()),v<p&&g<d){let T=f+v*w+g,E=f+v*w+(g+1)%w;y>0?a.push(T,E,T+w,E,E+w,T+w):a.push(T,T+w,E,E,T+w,E+w)}}}function u(d,p,x,y=14,m=16,f=1,w=!1){let v=new Gt(d.map(([S,A,L])=>new V(S,A,L*f)),!1,"catmullrom",.45),g=new Gt(d.map(([,,,S,A])=>new V(S,A??S,0)),!1,"catmullrom",.45),b=new V(0,0,1),_=new V,T,E,M;l(y,m,(S,A)=>{S||(T=v.getTangent(A),E=v.getPoint(A),M=g.getPoint(A),_.crossVectors(b,T).normalize(),b.crossVectors(T,_).normalize());let L=w?1-.018*ts(Oi(0,Fi((A+.03)*gn*9)),12):1,P=E.clone().addScaledVector(_,Oi(5e-4,M.x)*Fi(S*gn*2)*L).addScaledVector(b,Oi(5e-4,M.y)*Cn(S*gn*2)*L),U=_i(p).lerp(_i(x),A).multiplyScalar(L<.99?.88:1);return[P,U]},1,!0)}function h(){let d=new It;d.setAttribute("position",new rt(s,3)),d.setAttribute("color",new rt(o,3)),d.setIndex(a),d.computeVertexNormals();let p=i?new gi({vertexColors:!0,side:mt}):new $t({vertexColors:!0,side:mt,roughness:r?.26:.64}),x=new st(d,p);return x.name=e,n.add(x),x}return{sweep:u,sheet:l,finish:h}}function zp(n,e){let[,t,i,r]=Gp(Wp,n),s=Bi(2*(e-i)/(t-i)-1,-1,1);return r*ts(Oi(0,1-ts(Vp(s),2.4)),1/2.4)}function Xp(n,e=!1){let t=new Ot;t.name="Head",n.add(t);let i=[1.69,3.55,0],r=[1.91,3.685,0],s=js(t,"Crown and muzzle",i),o=new Ot;o.name="Jaw",t.add(o),o.position.copy(Ko(r).sub(Ko(i)));let a=js(o,"Chin",r),c=js(t,"Mouth and teeth",i),l=js(t,"Crests and horns",i),u=f=>e?Math.ceil(f*.61):f;function h(f,w,v,g,b){f.sheet(u(36),u(52),(_,T)=>{let E=Er(w[0][0],w.at(-1)[0],(1-Fi(T*gn))*.5),[,M,S,A]=Gp(w,E),L=2*gn*_,P=Er(S,M,.5+Op(Cn(L),2/2.4)*.5),U=A*Op(Fi(L),2/2.4),z=_i(v).lerp(_i(g),.5+.5*Cn(L));if(b){let k=Math.exp(-(((E-2.48)*4.5)**2+((P-4.066)*5.6)**2));z.multiplyScalar(1-.44*k)}return[new V(E,P,U),z]},-1,!0)}h(s,Wp,"c73323","ef4a2b",!0),h(a,Gv,"ffcf8c","ffe2a8",!1),h(c,[[1.92,3.75,3.73,.32],[2.15,3.785,3.625,.585],[2.44,3.711,3.49,.482],[2.76,3.641,3.385,.353],[2.945,3.61,3.322,.255],[3.067,3.566,3.39,.104],[3.095,3.489,3.489,1e-5]],"8c3027","300f1c",!1);for(let f of Bp){let w=(v,g,b,_,T=12,E=14,M=!1)=>v.sweep(g,b,_,u(T),u(E),f,M);w(l,[[1.898,4.27,.36,.264],[1.76,4.42,.51,.248],[1.55,4.51,.648,.195],[1.28,4.575,.793,.142],[1.068,4.759,.875,.096],[.977,4.967,.862,.024],[.976,4.995,.857,0]],"e5944b","fff2b9",19,42,!0),w(l,[[1.948,4.243,.343,.167],[1.69,4.203,.485,.252,.203],[1.384,4.231,.634,.166,.148],[1.031,4.109,.819,.02,.019],[1,4.101,.83,0]],"b8202b","f24a27"),w(l,[[2.062,4.077,.483,.171],[1.829,4.047,.61,.199,.15],[1.56,4.112,.731,.137,.1],[1.388,4.2,.844,0]],"bf2424","ff6732"),w(l,[[1.9,3.964,.399,.197],[1.66,3.907,.518,.203,.17],[1.41,3.766,.617,.133,.102],[1.267,3.544,.739,0]],"ae1724","e54425"),w(l,[[1.737,3.904,.363,.193],[1.556,3.703,.459,.172,.153],[1.506,3.477,.513,.081,.11],[1.54,3.3,.548,0]],"9e1c26","e94422"),w(l,[[2.18,4.301,.08,.084],[1.901,4.516,.171,.172,.164],[1.639,4.716,.247,.092,.095],[1.36,4.789,.285,0]],"b62224","a7202d"),w(l,[[2.695,4.042,.376,.006],[2.616,4.149,.465,.086,.082],[2.454,4.29,.568,.101,.117],[2.202,4.401,.623,.092,.073],[2.002,4.383,.662,.012]],"f47219","ffb135",16,20),w(l,[[2.51,4.267,.548,.047],[2.32,4.412,.551,.082],[2.064,4.544,.569,.001]],"f67218","fc9320"),w(c,[[2.647,3.666,.412,.046],[2.65,3.585,.423,.048],[2.68,3.486,.423,.002]],"ffdb8c","fff7cd",10,7),s.sheet(u(22),u(5),(v,g)=>{let b=3.041+.062*g*Fi(2*v*gn),_=3.746-.048*g*Fi(2*v*gn)+.032*g*Cn(2*v*gn);return[new V(b,_,f*(zp(b,_)+.008)),_i("481621").lerp(_i("9d3022"),g*g)]},f,!0)}l.sweep([[2.44,4.283,0,.02],[2.31,4.421,0,.152,.21],[2.08,4.603,0,.149,.177],[1.929,4.739,0,.092],[1.756,4.854,0,0]],"ca3026","b8232c",u(14),u(14)),s.finish(),a.finish(),l.finish(),c.finish();let p=js(o,"Tongue",r);h(p,[[1.855,3.71,3.69,.01],[2.22,3.788,3.51,.518],[2.53,3.624,3.459,.487],[2.737,3.538,3.386,.39],[2.98,3.422,3.35,.251],[3.033,3.372,3.368,.001]],"631d1b","b7332d",!1),p.finish();let x=[];for(let f of Bp){let T=function(E,M,S,A,L,P,U){g.sheet(u(L>=5?13:25),u(L>=5?4:10),(z,k)=>{let D=(z-.5)*gn,F=E+S*Cn(D),[G,O]=b(F),N=Er(G,O,.056),$=Er(G,O,.856),oe=A*Oi(.001,Fi(D)),de=Er(Bi(M-oe,N,$),Bi(M+oe,N,$),k);return[_(F,de,L),_i(P).lerp(_i(U),Bi(.5+.5*(de-M)/A))]},f)},w=new Ot;w.name=f>0?"Left eyelid":"Right eyelid";let v=[2.45,4.08,.58*f];w.position.copy(Ko(v).sub(Ko(i))),t.add(w),x.push(w);let g=js(w,"Amber iris "+f,v,!0),b=E=>{let M=Bi((E-2.156)/.541),S=ts(Oi(1e-5,Cn(gn*M)),.658),A=4.213-.218*M;return[A-.218*S,A+.132*S]},_=(E,M,S)=>{let[A,L]=b(E),P=Bi((M-A)/(L-A)),U=.046*ts(Oi(0,Cn(gn*(E-2.156)/.541)),.64)*Cn(gn*P);return new V(E,M,f*(zp(E,M)+.009+U+S*.0046))};for(let E of[0,1])g.sheet(u(30),u(8),(M,S)=>{let A=2.156+.541*Er(.078*E,1-.041*E,M),[L,P]=b(A),U=Er(L,P,Er(.044*E,1-.134*E,S));return[_(A,U,E),E?_i("fff8cd").lerp(_i("efb878"),S**3):_i("3e1014")]},f);T(2.494,4.039,.16,.196,2,"7c2c0a","4d1607"),T(2.494,4.039,.144,.177,3,"ffc434","a33a07"),T(2.505,4.065,.087,.129,4,"461304","210d0a"),T(2.483,4.109,.024,.029,5,"fffbe3","ffffff"),T(2.557,3.976,.012,.013,5,"ffdd76","ffea98"),g.finish()}t.traverse(f=>{if(!(f instanceof st))return;let w=f.geometry.attributes.position;for(let v=0;v<w.count;v++){let g=w.getX(v),b=g+(f.parent===o?r[0]:f.parent===t?i[0]:2.45);w.setX(v,g-.145*Bi((b-2.699)/.51))}f.geometry.computeVertexNormals()});let y=new Qt;y.name="Breath socket",y.position.set(3.022-i[0],3.403-i[1],0),t.add(y);function m(f,w,v){let g=gn*2*v,b=Cn(g),_=f==="flight",T=f==="walk",E=f==="strike",M=E?Cn(gn*Bi(v/.46))**2:0,S=E?Cn(gn*Bi((v-.24)/.73))**2:0;t.rotation.set(0,-.206+.175*S+(T?.041*Cn(g):_?.017*Cn(g):.028*b),.027*b+(T?.051*Cn(2*g):0)+(_?.069*Fi(g):0)+.18*M-.07*S,"YXZ"),o.rotation.z=-.006*(1-Fi(g))-.278*S-.023*M,y.position.y=3.403-i[1]-.095*S;let A=f==="idle"?ts(Oi(0,Fi(g-4.72)),130):0;for(let L of x)L.scale.y=1-.99*A}return{pose:m,mouth:y}}var Fi,Cn,gn,Vp,Oi,Hp,ts,Pw,_i,Bi,Er,Ko,Bp,Wp,Gv,Op,qp=Ze(()=>{On();({cos:Fi,sin:Cn,PI:gn,abs:Vp,max:Oi,min:Hp,pow:ts,sqrt:Pw}=Math),_i=n=>new re("#"+n),Bi=(n,e=0,t=1)=>Hp(t,Oi(e,n)),Er=(n,e,t)=>n+(e-n)*t,Ko=n=>new V(...n),Bp=[1,-1];Wp=[[1.17,4.016,4.009,.003],[1.27,4.3,3.75,.3],[1.53,4.52,3.49,.562],[1.81,4.64,3.47,.68],[2.06,4.67,3.57,.729],[2.29,4.6,3.624,.706],[2.49,4.46,3.548,.638],[2.66,4.2,3.493,.54],[2.765,3.978,3.47,.481],[2.92,3.935,3.445,.457],[3.085,3.864,3.441,.363],[3.168,3.78,3.493,.237],[3.205,3.635,3.635,1e-5]],Gv=[[1.55,3.667,3.648,.01],[1.73,3.91,3.45,.543],[1.96,3.88,3.364,.694],[2.16,3.836,3.336,.712],[2.4,3.674,3.281,.643],[2.74,3.504,3.208,.495],[2.96,3.416,3.206,.354],[3.06,3.401,3.233,.227],[3.113,3.328,3.328,1e-5]],Op=(n,e)=>Math.sign(n)*ts(Vp(n),e)});function Zp(n=!1){let e=new Ot;e.name="Embertail";let t=Lp(e,n),i=kp(e,n),r=Up(e,n),s=new Ot;s.name="Neck",e.add(s);let o=Xp(s,n);function a(c,l,u){t.pose(c,l,u),t.anchor.parent.updateMatrix(),s.position.copy(t.anchor.position).applyMatrix4(t.anchor.parent.matrix),s.rotation.set(0,0,0),o.pose(c,l,u),i.pose(c,l,u),r.pose(c,l,u)}return a("idle",0,0),{root:e,pose:a,mouth:o.mouth,fire:r.fire}}var Qp=Ze(()=>{On();Pp();Dp();Fp();qp()});function Ge(n,e,t,i,r,s){let[o,a,c,l,u,h,d,p,x]=s.split(" ").map(y=>"#"+y);Ph[n]=Object.freeze({element:e,secondary:r===e?void 0:r,tip:i,wing:t,mark:r,main:o,shadow:a,light:c,belly:l,horn:u,accent:h,glow:d,ink:p,membrane:x})}function Jp(n){if(!Object.hasOwn(Yp,n))throw new RangeError("Unknown species");return Yp[n]}var Ph,Yp,$p=Ze(()=>{ps();Ph={};Ge("ember","fire","fire","fire","fire","dc4030 9d2330 fb6d39 ffd291 ffe3a5 ff9224 fff17b 8a1d2e ffa43b");Ge("nightveil","dark","dark","dark","dark","383c50 181c31 535a6c 799abe b4eaff 4fc5fa 94faff 101228 33446d");Ge("voltclaw","volt","volt","volt","volt","ffbf19 dd740e ffee50 fff0a2 383451 ffef3d fffdbb 19152e ffe33f");Ge("ashdrift","smoke","smoke","smoke","smoke","897f94 4d435d bcb0c5 ebdccd d2c2c4 f2c3ab fff4df 3e334b b7a2bb");Ge("cinderwing","fire","smoke","smoke","smoke","c85130 832833 ff8d3e ffc085 473549 ff9732 ffda87 46293a 92616d");Ge("duskfire","fire","dark","fire","dark","722039 2e1830 c9393b e58e68 efb493 ff6232 ffd074 231731 481d3a");Ge("wraith","smoke","smoke","dark","dark","574780 30254f 8e79ae c4c5ea e5d7ff b58df8 78fcf1 261e4a 635999");Ge("sunburst","fire","fire","volt","volt","ef6824 b33318 ff9e20 ffe9a3 743d30 ffc821 fff894 853025 ffac26");Ge("tempest","smoke","volt","smoke","volt","4b638e 29305b 8ea7bc efdfbc fcf0a7 ffd144 fff8ac 272543 929bc7");Ge("nightbolt","dark","dark","volt","volt","33234f 211339 6747a0 9381cc e8e3ff bb77ff ffec8c 160e2f 58309e");Ge("brook","smoke","water","water","smoke","27bccc 126487 62faf0 fdebc4 fff2c9 25f3e3 9bfffc 14508a 54efed");Ge("fern","fire","leaf","leaf","smoke","88ac30 416220 bde748 ffde91 b18550 eadc4b f7ff9c 395c21 aed32e");Ge("brine","volt","water","volt","volt","3988ad 1e497d 72e5ef f1dca0 404273 fbd16b fff0ab 152b5d 44bfc6");Ge("briar","dark","leaf","stone","dark","326853 162a36 4b9979 acbfa0 e8b684 e18083 ffade8 2d1b41 6b2673");Ge("umbra","dark","dark","dark","volt","251447 130c2c 572d76 8c638f c6a0ff fc56ba ffe5ab 140c33 9b307a");Ge("kite","volt","volt","volt","volt","7543c1 43218a ad6dee f9da9d ffee9f eaff7f fff8bf 3a1d6f b588e4");Ge("cinder","fire","stone","stone","fire","b95f39 622a28 df8851 f2b166 f5b95a edb051 ffef99 492332 b07034");Ge("opal","smoke","water","ice","dark","637ed2 2c448c 78bcfb c3f1f8 fbe8ff c89ae7 fffbf9 2d3983 d5bbf4");Ge("thicket","fire","leaf","stone","smoke","4d8444 234837 79bb51 e4e7a8 b7794e edbd58 f7eb94 533429 91b738");Ge("aurora","volt","water","ice","smoke","654ac9 302178 9e8dfe dfcaff 95efff 62ffad e7ff8c 37267a e965d7");Ge("star","fire","fire","fire","fire","e66331 aa3024 fda330 ffeaae fff5bb e8bd43 fffebb c74223 fcda50");Ge("sunroot","fire","leaf","petal","fire","78a22e 525722 b3d33f f8df99 d0882f ff8334 fff86a 782a19 ffad25");Ge("skytide","smoke","water","smoke","volt","5482c8 284a9d 86bbff ddeaff f3eeff ffc148 ffed91 3d346e 9bdcfb");Ge("jade","smoke","leaf","water","smoke","119675 0f455d 3ae4a9 e0ffbf 9af5d4 85ffb5 f6ffcb 124d51 8df590");Ge("puff","smoke","smoke","water","smoke","60c7ca 247389 8fe8ec fcf6d4 8c94ea f5afd7 fdeeff 3c6ea5 b7eefa");Ge("sprig","fire","leaf","water","dark","5fbb8d 236847 8ae655 e8f0ae c7ee86 48d7cd d3fef9 23654a 8aee95");Ge("flint","fire","stone","stone","dark","634647 3c252b 87605a e49d60 e3c490 ff6426 ffd657 281a27 cf4422");Ge("ribbon","volt","smoke","fire","volt","d04d93 782356 f784be fde6a1 fdf183 fedd37 fffba5 702879 f87072");Ge("coral","smoke","petal","water","fire","317cc3 253470 5bbee9 f8d6c0 ffaf90 ff836d ffe4bc 3b4173 f37d92");Ge("acorn","fire","stone","leaf","smoke","985a31 553123 c28941 f3d684 f3c65d 99c54c eeff83 52271e b57631");Ge("candle","fire","petal","fire","smoke","ef9233 ab431d f9c755 fff6be fff5ce ffda44 fff88c 6c3618 d45f23");Ge("squall","volt","stone","volt","volt","4e5aa2 182a4c 839be1 e8c788 e9bd69 ffdf44 fdf4a8 2c2148 b78346");Ge("glacier","smoke","ice","ice","dark","6babd0 355692 b6f5ff deffff f0edff 40d7ef fcffff 395b9e 99efff");Ge("orchid","smoke","petal","petal","smoke","33a78f 1c5766 69edb1 f8fbc1 fcc0f4 f383cb ffdfd6 76377e f389bd");Ge("comet","fire","stone","fire","volt","c6344c 7e1731 fd6d41 fcc584 f5d378 f58423 fff17b 501931 ea5738");Ge("eclipse","dark","volt","dark","dark","40408b 251849 6d59bd c0acf4 efc559 fbd160 fcfabc 1a1446 9470de");Ge("dew","smoke","leaf","water","smoke","66d7b5 247680 a7f6c7 fff0c5 a7e87a 26e6ff dcffff 164864 76dca4");Ge("soot","fire","fire","smoke","smoke","614656 301e34 99654e f0b382 ffaf56 ff7130 ffdb62 20132c c95d35");Ge("thimble","fire","leaf","stone","dark","b37345 6d2f32 ebaa55 ffe49a c9e092 aed858 ffe586 502332 8aae35");Ge("glass","dark","ice","ice","dark","234c68 122234 478aa4 ddf1fb 8afcfb 5cdaff f8ffff 12243b 47cacf");Ge("nettle","volt","volt","leaf","volt","6db426 187160 c3e338 f6f7a4 195443 f3ff4f fffec5 10382c 87cf23");Ge("moth","fire","petal","petal","fire","ef812a b7391b ffcf53 fff2cf ffe1a1 fff064 fffff0 6a2831 ffbe22");Ge("bell","smoke","water","petal","dark","829df2 424d95 b2edff effcff f6deff df9adc fff7f0 302858 a4b6f4");Ge("hook","volt","dark","stone","fire","ac2248 5d163d f35533 fbd7a7 ffd485 f69432 fff756 491b37 f4614a");Ge("fox","dark","smoke","petal","dark","ca482f 501838 ff8340 ffdcaf fff6d6 54e6ea bdffff 38152c 682556");Ge("amber","fire","stone","stone","volt","db850e 8e3016 ffc448 fff3b2 55342b 6cf29d fff876 54231e fdaa28");Ge("lace","dark","petal","leaf","dark","614f9c 272049 a481de ebdfff efc3fc ff9cce fffbff 23194a bd96f2");Ge("rime","smoke","ice","stone","volt","3d65b2 182e5a 69affc d0effa c4f8ff 45f1df edfffc 112846 769fd7");Ge("dawn","fire","petal","petal","smoke","ea6480 982148 ffa591 fff1b7 ffd584 ffbc27 fffbb8 702541 f99f51");Ge("solstice","dark","ice","ice","volt","103d67 0d163a 18679b f4edd8 d7ffff ffb326 fffca9 0d1332 26abdb");Yp=Object.freeze(Object.fromEntries(Ti.map(n=>{if(!Ph[n])throw new Error("Missing visual recipe for "+n);let{tier:e,name:t,role:i}=Ke[n];return[n,Object.freeze({...Ph[n],id:n,name:t,tier:e,role:i})]})))});function Xv(n,e,t){let i=n.geometry;for(let r=0;r<t;r++){let x=function(y,m){let f=bi(y,m)*s.count+ir(y,m);if(p.has(f))return p.get(f);let w=c.length/3,v=new V;for(let g=0;g<3;g++)c.push((c[y*3+g]+c[m*3+g])*.5),v.setComponent(g,(l[y*3+g]+l[m*3+g])*.5),u.push((u[y*3+g]+u[m*3+g])*.5);return l.push(...v.normalize().toArray()),p.set(f,w),w},{position:s,normal:o,color:a}=i.attributes,c=Array.from(s.array),l=Array.from(o.array),u=Array.from(a.array),h=i.index.array,d=[],p=new Map;for(let y=0;y<h.length;y+=3){let m=h[y],f=h[y+1],w=h[y+2];if([m,f,w].some(v=>e*c[3*v+2]>.21&&xn(c[3*v]+.186)<.52&&xn(c[3*v+1]+.198)<.44)){let v=x(m,f),g=x(f,w),b=x(w,m);d.push(m,v,b,v,f,g,b,g,w,v,g,b)}else d.push(m,f,w)}i.setIndex(d);for(let[y,m]of[["position",c],["normal",l],["color",u]])i.setAttribute(y,new rt(m,3))}}function cc(n,e,t){let i=n.geometry,r=i.attributes,s=i.index.array,o=[],a=[],c=[],l=[],u=[],h=({p:x,n:y,c:m},f)=>(o.push(...x.toArray()),a.push(...y.toArray()),c.push(...(f?t:m).toArray()),c.length/3-1);for(let x=0;x<r.position.count;x++){let y=new V().fromBufferAttribute(r.position,x),m={p:y,n:new V().fromBufferAttribute(r.normal,x),c:new re().fromBufferAttribute(r.color,x),d:e(x,y)};u.push(m),h(m,m.d>=0)}let d=new Map;function p(x,y){let m=bi(x,y)*u.length+ir(x,y);if(!d.has(m)){let f=u[x],w=u[y],v=f.d/(f.d-w.d),g={p:f.p.clone().lerp(w.p,v),n:f.n.clone().lerp(w.n,v).normalize(),c:f.c.clone().lerp(w.c,v),d:0};d.set(m,[h(g,!1),h(g,!0)])}return d.get(m)}for(let x=0;x<s.length;x+=3){let y=[[],[]];for(let m=0;m<3;m++){let f=s[x+m],w=s[x+(m+1)%3],v=+(u[f].d>=0);if(y[v].push(f),v!==+(u[w].d>=0)){let g=p(f,w);y[0].push(g[0]),y[1].push(g[1])}}for(let m of y)for(let f=2;f<m.length;f++)l.push(m[0],m[f-1],m[f])}i.setAttribute("position",new rt(o,3)),i.setAttribute("normal",new rt(a,3)),i.setAttribute("color",new rt(c,3)),i.setIndex(l)}function jp(n,e,t){let{root:i}=n,r=rn(e.main),s=rn(e.shadow),o=rn(e.light),a=rn(e.belly),c=rn(e.horn),l=rn(e.accent),u=rn(e.glow),h=rn(e.ink),d=e.id==="voltclaw",p=e.secondary==="volt"||d,x=e.element==="dark",y=e.element==="smoke",m=new re,f=b=>b<.72?s.clone().lerp(r,Cr((b-.36)/.36)):r.clone().lerp(o,Cr((b-.72)/.29)),w=d?h:e.id==="duskfire"?rn("#ff7345"):x?rn("#60d2ff"):p?l:s;if(e.id!=="ember"&&i.traverse(b=>{if(!(b instanceof st))return;let _=b.name,T=b.geometry,E=T.attributes.color;if(/wing|flame|mouth|tongue|wisp|ember curl/i.test(_))return;let M=_==="Crests and horns",S=_.startsWith("Amber iris"),A=_.endsWith("paw"),L=_==="Tapered tail";for(let P=0;P<E.count;P++){m.fromBufferAttribute(E,P);let{r:U,g:z,b:k}=m,D;if(S){if(U>.96&&k>.43)continue;U>.75&&z>.35&&k>.13?D=rn("#eaf7ff"):z<.04&&U<.2?D=rn("#0d1025"):U<.27?D=h:D=(d?rn("#eb6107"):l).clone().lerp(d?rn("#ffe781"):u,Cr(z*1.5))}else if(_==="Chin")D=a.clone().lerp(rn("#fff3e1"),.14);else if(M&&k>.057)D=c.clone().lerp(d?h:s,.65*Cr(1.16-z*1.35));else if(M&&z>.145)D=(d?h:l).clone().lerp(d?s:u,Cr(z*1.8-.25)*.37);else if(_==="Crown and muzzle"&&U<.32)D=h;else if(A&&z>.21)D=(d?h:c).clone().multiplyScalar(.72+.36*z);else if(!M&&(z>.205||L&&P%(t?16:26)<=(t?5:8)))D=a.clone().multiplyScalar(.52+.76*bi(1,z/.68)),L&&z<.24&&D.lerp(s,Cr(1-z*3.2));else if(D=f(U),M&&D.lerp(h,.11),L&&D.lerp(s,.42*Cr((P/E.count-.52)*2.6)),_.endsWith("shank")||A){let F=A?1:Cr(.6-T.attributes.position.getY(P)*1.3);d?D.lerp(h,F*F):(x||y)&&D.lerp(s,.56*F)}E.setXYZ(P,D.r,D.g,D.b)}if(L){let P=t?16:26,U=t?5:8,z=t?24:44;cc(b,(k,D)=>{let F=Math.floor(k/P)/z,G=k%P,O=xn(2*(G-U-1)/(P-U-2)-1);if(G<=U||F>.825||F<.218)return-.06;let N=F-.081*O*O;return p?ir(...[.262,.421,.581,.731].map(($,oe)=>.059-.008*oe-.031*O-xn(N-$))):x||e.id==="duskfire"?ir(...[.383,.558].map($=>.024-.023*O-xn(N-$))):.055-.033*O-xn(F-.625+.069*Kp(O*Wv*1.6))},w)}_==="Breast and neck"&&(p||x||e.id==="duskfire")&&cc(b,(P,U)=>{let z=U.x,k=U.y+1.94,D=xn(U.z),F=ir(...[-.98,-.42,.12,.64].map(N=>.17-xn(z-N-.31*D)-.13*D));if(k<1.5)return-.2;let G=bi(F,k-1.88,1.06-z),O=bi(1.73-z,.147-xn(k-3.29+.42*(z-1.1)),.162-.2*(z-1.1));return ir(G,O)},w)}),e.tier>=1){let b=i.getObjectByName("Tapered tail");cc(b,(_,T)=>bi(-T.x-1.04,.117-xn(T.y-.303+.32*(T.x+1.75))),u)}if(e.id==="ember"&&e.tier===0&&e.mark==="fire")return;let v={fire:"#ffae46",dark:"#67ddff",volt:"#ffe13b",smoke:"#ded3ed"}[e.mark],g=(d||e.id==="sunburst")&&e.mark==="volt"?h:rn(v).lerp(e.tier>=2?u:r,e.tier>=2?.18:.14);i.traverse(b=>{if(!(b instanceof st)||!b.name.includes("Hind")||!b.name.endsWith("upper"))return;let _=b.name.includes(" R ")?1:-1;Xv(b,_,2),cc(b,(T,E)=>{let M=E.x+.186,S=E.y+.198,A=M-.46*S,L=E.z*_-.198,P=(z,k,D)=>bi(k-xn(A-z)-.21*xn(S),D-xn(S)),U=P(0,.144,.34);return e.mark==="fire"&&(U=ir(P(-.04,.136,.32),P(.21,.081,.19))),e.mark==="dark"&&(U=bi(.297-Math.hypot(M,S),Math.hypot(M-.136,S-.115)-.236)),e.mark==="smoke"&&(U=bi(.315-xn(M),.119-xn(S+.105*Kp(9*M)))),e.mark==="volt"&&(U=ir(P(-.165,.122,.36),P(.19,.104,.28))),bi(U,L)},g)})}var bi,ir,Kp,xn,Wv,Cr,rn,em=Ze(()=>{On();({min:bi,max:ir,sin:Kp,abs:xn,PI:Wv}=Math),Cr=n=>ir(0,bi(1,n)),rn=n=>new re(n)});function qv(n,e,t){if(e===2)return 0;let i=(r,s,o)=>hc(0,tm((t-r)/(s-r),(o-t)/(o-s)));return n==="dark"?e?.159*i(.32,.45,.54):.25*i(.18,.33,.43)+.108*i(.46,.54,.64):n==="volt"?(e?.233:.289)*i(0,.45,.53):n==="smoke"?(.12-.018*e)*Mi(yn(2*vn*t),2)*(.6+t*.42)+.032*yn(vn*2*t):n==="water"?.13*Mi(yn(2*vn*t),2)*(1-.38*t):n==="leaf"?.095*Mi(yn(vn*t),3)*t:n==="ice"?(e?.13:.18)*(i(0,.26,.47)+i(.47,.75,1)):n==="petal"?.088*Mi(yn(vn*t),14):0}function nm(n,e,t){if(e.id==="ember"&&e.wing==="fire")return;let{wing:i,tier:r}=e,s=Qv[e.id],o=new re(e.ink),a=new re(e.glow),c=new re(e.shadow),l=new re(e.membrane),u=new re(e.light),h=new re(e.accent),d=t?11:20,p=t?[9,9,4]:[15,15,7],[x,y,m]=Zv[i],f=new re,w=new V,v=new V;for(let g of["Right wing","Left wing"]){let _=n.root.getObjectByName(g).geometry,T=_.getAttribute("position"),E=_.getAttribute("color"),M=0;for(let[S,A]of p.entries())for(let L of[!0,!1]){for(let P=0;P<=A;P++){let U=P/A,z=4*U*(1-U),k=hc(0,qv(i,S,U)),D=(1-.8*Mi(1-U,5))*(1-.77*Mi(U,5)),F=S===2?0:x-(S===1&&i==="petal"?.104:0);for(let G=d;G>=0;G--){let O=M+G*(A+1)+P,N=G/d,$=G*(1-N*k),oe=Math.floor($),de=M+oe*(A+1)+P;if(w.fromBufferAttribute(T,de),oe<d&&w.lerp(v.fromBufferAttribute(T,de+A+1),$-oe),S===0&&i==="volt"&&(w.x-=.338*k*N*N),S===0&&i==="ice"&&(w.x-=.195*k*N*N),w.y-=z*F*Mi($/d,3),S<2&&(i==="leaf"&&(w.y+=.14*yn(2*vn*U)*N*N*N,w.z+=Math.sign(w.z)*.074*z*N*N),i==="stone"&&(w.y+=.11*N*N*(hc(0,4*uc(U-.5)-1)-1)),i==="ice"&&(w.y-=.119*N*N*hc(0,1-4*uc(U-.47)))),T.setXYZ(O,w.x,w.y,w.z),f.copy(o).lerp(l,(.26+.74*D)*(.34+.66*N)),S<2){if(i==="volt")f.lerp(h,.48*D*Mi(N,1.5)),f.multiplyScalar(1+.56*D*N),f.lerp(o,Kt(.72,.795,N));else{if(f.lerp(h,y*D*Mi(N,2.8)),i==="leaf"){let ie=1-Kt(0,.111,uc(U-.56+.295*N));f.lerp(a,ie*(.2+.43*N))}i==="ice"&&f.lerp(a,.39*Kt(.42,.46,U)),i==="stone"&&(f.multiplyScalar(U<.48?.86:1.18),f.lerp(o,.82*Kt(.68,.76,N)),f.lerp(h,.45*Kt(.8,.92,N))),f.lerp(a,Mi(N,m)*(i==="stone"?.26:.97)),f.multiplyScalar(1+.36*D*N)}if(e.id==="moth"||e.id==="lace"){let ie=Math.hypot((U-.5)*1.64,(N-.62)*2.47);if(e.id==="moth")f.lerp(o,1-Kt(.49,.62,ie)),f.lerp(a,1-Kt(.32,.45,ie)),f.lerp(o,1-Kt(.21,.28,ie));else{let Q=uc(N-.75+.104*yn(vn*U));f.lerp(a,D*(1-Kt(.012,.082,Q))),f.lerp(h,1-Kt(.13,.31,ie))}}if(e.id==="solstice"||e.id==="dawn"){let ie=e.id==="solstice",Q=Kt(.3,.84,N+.14*yn(3*vn*U));f.lerp(ie?u:h,Q*D),f.lerp(ie?h:a,Kt(.77,.91,N)),f.lerp(a,Kt(.92,.98,N))}L||f.multiplyScalar(.9)}else f.multiplyScalar(.76);E.setXYZ(O,f.r,f.g,f.b)}}M+=(d+1)*(A+1)}for(let S=M;S<T.count;S++){let A=Kt(.23,.84,E.getX(S));if(f.copy(o).lerp(c,(.16+.76*A)*(i==="volt"?.074:1)),f.lerp(u,Mi(A,3)*(i==="volt"?.04:.36)),r>=3){let L=Kt(.84,1.4,T.getY(S));f.lerp(a,L*L*A*(r===4?.88:.53))}E.setXYZ(S,f.r,f.g,f.b)}for(let S=0;S<T.count;S++){let A=T.getX(S),L=T.getY(S),P=Kt(1.16,2.9,-A);if(i==="volt"&&T.setXY(S,A-.055*P,L+.42*P-.18*yn(vn*P)),i==="dark"&&T.setXY(S,A-.035*P,L+.102*P),i==="smoke"&&T.setXY(S,A+.046*P,L+.21*P+.13*yn(vn*P)),i==="water"&&T.setXY(S,A-.105*P,L+.173*P-.038*yn(2*vn*P)),i==="leaf"&&T.setXY(S,A+.026*P,L+.172*P+.155*yn(vn*P)),i==="petal"&&T.setXY(S,A+.184*P,L+.505*P+.14*yn(vn*P)),i==="stone"&&T.setXY(S,A+.211*P,L+.399*P+.132*tm(P*2,2-P*2)),i==="ice"&&T.setXY(S,A-.065*P,L+.39*P-.105*yn(vn*P)),s){let U=T.getX(S),z=T.getY(S),k=Kt(.35,2.54,-U);T.setXY(S,U+s[0]*k,z+s[1]*k+s[2]*yn(vn*k))}}_.computeVertexNormals(),_.computeBoundingSphere(),T.needsUpdate=E.needsUpdate=!0}}var yn,vn,hc,tm,Mi,uc,Kt,Zv,Qv,im=Ze(()=>{On();({sin:yn,PI:vn,max:hc,min:tm,pow:Mi,abs:uc}=Math),Kt=(n,e,t)=>Ju.smoothstep(t,n,e);Zv={fire:[0,.8,12],smoke:[.146,.42,12],dark:[.095,.24,12],volt:[.265,0,0],water:[.015,.65,7],leaf:[.443,.52,16],stone:[.375,.16,15],ice:[.39,.37,6],petal:[.642,.44,5]},Qv={moth:[.52,.68,.04],lace:[.11,.29,0],hook:[.19,.58,-.38],dawn:[.64,.73,.15],glass:[.54,.735,-.04],nettle:[.44,.41,0],amber:[.21,.17,.34],thimble:[.21,.17,.34],solstice:[.43,.51,.16]}});function rm(n,e,t,i,r,s){let o=[],a=[],c=[];for(let h=0;h<=e;h++){let[d,p,x]=r(h);for(let y=0;y<t;y++){let m=kh(2*jo*y/t),f=ii(2*jo*y/t),w=d.clone().addScaledVector(p,m).addScaledVector(x,f);if(o.push(...w.toArray()),a.push(...s(h/e,m,f).toArray()),h<e){let v=h*t+y,g=h*t+(y+1)%t;c.push(v,v+t,g,g,v+t,g+t)}}if(h===0||h===e){let y=(e+1)*t+(h?1:0);for(let m=0;m<t;m++){let f=h*t+m,w=h*t+(m+1)%t;h?c.push(y,w,f):c.push(y,f,w)}}}for(let h of[0,e])o.push(...r(h)[0].toArray()),a.push(...s(h/e,0,0).toArray());let l=new It;l.setAttribute("position",new rt(o,3)),l.setAttribute("color",new rt(a,3)),l.setIndex(c),l.computeVertexNormals();let u=new st(l,i);return u.name=n,u}function fc(n,e,t,i,r,s=!1){let o=new Gt(e.map(([l,u,h])=>eo(l,u,h))),a=new Gt(e.map(([,,,l,u])=>eo(l,u,0)),!1,"catmullrom",.35),c=(e.length-1)*(t?2:4);return rm(n,c,t?12:24,i,l=>{let u=l/c,h=o.getTangent(u),d=a.getPoint(u),p=eo(h.y,-h.x,0).normalize(),x=p.clone().cross(h).normalize(),y=s?.033*zn((u-.1)*7)*zn((.76-u)*7)*(1-kh(54*u-1)):0;return d.x+=y,d.y+=y*.63,[o.getPoint(u).addScaledVector(p,y),p.multiplyScalar(Ih(.002,d.x)),x.multiplyScalar(Ih(.002,d.y))]},r)}function $v(n,e){let t=new re(2179991).lerp(new re(n.shadow),.2),i=new re(3727103).lerp(new re(n.glow),.52);n.element==="smoke"&&(t.lerp(new re(n.shadow),.85),i.lerp(new re(n.accent),.78));let r=new re(16056319),s=sm(),o=(u,h)=>{let d=zn(1-Math.abs(h+.11*ii(8*u))**1.8);return t.clone().lerp(i,zn(d*1.85)).lerp(r,zn((d-.64)*4)*ii(jo*u)).lerp(i,.45*zn((u-.69)*4))},a=fc("Ghost light",[[-.1,.02,.025,.025,.022],[.035,.21,.105,.21,.21],[.26,.44,.08,.31,.3],[.4,.72,.02,.308,.377],[.37,.97,-.09,.25,.31],[.168,1.21,-.136,.199,.233],[.065,1.472,-.079,.141,.173],[.14,1.726,.048,.092,.113],[.31,1.881,.099,.047,.05],[.51,1.969,.1,.003,.003]],e,s,o),c=fc("Ghost ribbon",[[0,.23,.088,.096,.09],[-.235,.404,.035,.157,.159],[-.41,.677,-.035,.129,.12],[-.394,.892,-.079,.099,.131],[-.294,1.085,-.082,.065,.077],[-.248,1.305,-.087,.04,.048],[-.359,1.536,-.126,.003,.003]],e,s,o),l=fc("Ghost curl",[[.26,.582,.014,.109,.091],[.534,.738,.044,.138,.153],[.753,.937,.085,.075,.09],[.822,1.128,.112,.044,.051],[.808,1.274,.117,.003,.003]],e,s,o);return a.add(c,l),a}function Kv(n,e){let t=new re(4602207).lerp(new re(n.shadow),.52),i=new re(14671861).lerp(new re(n.glow),.23),r=new re(9866154).lerp(new re(n.light),.38),s=new re(n.accent);return fc("Billowing smoke",[[-.11,.024,.01,.04,.032],[.019,.2,.136,.204,.227],[.279,.405,.13,.183,.203],[.478,.718,.07,.209,.25],[.576,1.119,-.06,.254,.286],[.417,1.457,-.154,.257,.31],[.09,1.593,-.168,.243,.308],[-.228,1.536,-.108,.207,.245],[-.443,1.337,.018,.147,.214],[-.464,1.038,.17,.125,.179],[-.298,.839,.213,.114,.132],[-.064,.86,.191,.083,.092],[.043,1.04,.135,.051,.057],[.004,1.169,.086,.029,.037],[-.117,1.242,.068,.003,.003]],e,new $t({vertexColors:!0,side:mt,roughness:.84}),(o,a)=>t.clone().lerp(r,zn(.15+o+.36*a)).lerp(i,zn(1.49*a-.45)*zn(5*o)).lerp(s,.85*zn(1-o*3.6)),!0)}function jv(n,e){let t=[[-.145,.041,-.089,.023,.043,.031],[-.213,.342,.245,.188,.106,.197],[-.057,.715,.882,1.245,-.035,.251],[-.59,.648,.213,1.145,.03,.244],[.025,1.305,.464,1.515,.149,.196],[.692,2.016,.7,2.019,.092,.003]],i=new re(14970880).lerp(new re(n.ink),.33),r=new re(16759296).lerp(new re(n.accent),.17);n.element==="dark"&&(i.lerp(new re(n.shadow),.86),r.lerp(new re(n.accent),.94));let s=new re(16776148),o=new re(16776620).lerp(new re(n.glow),.21);return rm("Thunderbolt",t.length-1,e?16:32,sm(),a=>{let[c,l,u,h,d,p]=t[a];return[eo((c+u)*.5,(l+h)*.5,d),eo((u-c)*.5,(h-l)*.5,0),eo(0,0,p)]},(a,c,l)=>i.clone().lerp(r,zn(l*l*2.7)).lerp(o,zn((l*l-.55)*5)).lerp(s,.42*zn(a*3-2)))}function om(n,e,t){if(e.tip==="fire")return()=>{};let i=n.fire.parent;for(let o of[...i.children])o!==n.fire&&i.remove(o);let r=e.tip==="dark"?$v(e,t):e.tip==="volt"?jv(e,t):Kv(e,t);i.add(r);function s(o,a,c){let l=2*jo*c,u=o==="strike"?ii(jo*c)**2:0,h=e.tip==="volt",d=e.tip==="dark",p=h?.042*Jv(ii(3*l),8):d?.043*ii(2*l):.048*ii(l);i.scale.set(1-p*.56+u*.07,1+p+u*.092,1+p),r.rotation.set(.043*kh(l),.068*ii(l),h?.019*ii(l*4):.06*ii(l)),d&&(r.children[0].rotation.z=.095*ii(2*l),r.children[1].rotation.z=.052*ii(3*l))}return s("idle",0,0),s}var jo,ii,kh,Ih,Yv,Jv,zn,eo,sm,am=Ze(()=>{On();({PI:jo,sin:ii,cos:kh,max:Ih,min:Yv,pow:Jv}=Math),zn=n=>Yv(1,Ih(0,n)),eo=(n,e,t)=>new V(n,e,t);sm=()=>new gi({vertexColors:!0,side:mt,toneMapped:!1})});function t_(n,e,t,i,r,s){let o=i==="stone"||i==="ice",a=i==="leaf",c=(e.length-1)*(o?1:t?2:4),l=o?6:t?12:20,u=new Gt(e.map(([f,w,v])=>Dh(f,w,v))),h=new Gt(e.map(([,,,f,w])=>Dh(f,w,0)),!1,"catmullrom",.34),d=[],p=[],x=[];for(let f=0;f<=c;f++){let w=f/c,v=u.getPoint(w),g=u.getTangent(w),b=Dh(g.y,-g.x,0).normalize(),_=b.clone().cross(g).normalize(),T=h.getPoint(w);for(let E=0;E<l;E++){let M=ta*2*E/l+(o?.36:0),S=o?ea(M):lm(ea(M))*zi(ea(M))**1.35,A=lm(rr(M))*Math.sqrt(dc(0,1-S*S)),L=a?1-.56*zi(S)+.15*wt(1-zi(S)*8):1,P=v.clone().addScaledVector(b,S*dc(.002,T.x)).addScaledVector(_,A*dc(.002,T.y)*L);d.push(...P.toArray()),p.push(...r(w,S,A).toArray());let U=f*l+E,z=f*l+(E+1)%l;f<c&&x.push(U,U+l,z,z,U+l,z+l),f===0&&x.push((c+1)*l,U,z),f===c&&x.push((c+1)*l+1,z,U)}}for(let f of[0,1])d.push(...u.getPoint(f).toArray()),p.push(...r(f,0,0).toArray());let y=new It;y.setAttribute("position",new rt(d,3)),y.setAttribute("color",new rt(p,3)),y.setIndex(x),y.computeVertexNormals();let m=new st(y,s);return m.name=n,m}function n_(n,e,t){let i=new Ot;i.name="Fin cluster";let r=n==="stone",s=n==="ice",o=n==="water",a=new $t({vertexColors:!0,flatShading:r||s,roughness:r?.69:s?.26:.48,side:mt}),c=Vn(e.shadow),l=Vn(e.light),u=Vn(e.main),h=Vn(e.glow),d=Vn(e.accent),p=Vn("#fffcef");function x(f,w,v,g=n){i.add(t_(f,w,t,g,v,a))}let y=(f,w,v)=>c.clone().lerp(d,wt(.1+1.24*f+.3*v*v)).lerp(h,wt(2.4*f-1.22+.27*w)),m=(f,w,v)=>d.clone().lerp(h,wt(.21+.5*v*v+.12*w)).lerp(p,wt(3*f-2.2));if(e.id==="dew"){for(let f of[-1,1])x("Cupped leaf "+f,[[-.1,.03,.05,.05,.05],[f*.18,.21,.09,.16,.15],[f*.49,.38,.11,.154,.165],[f*.71,.75,.07,.004,.004]],w=>c.clone().lerp(Vn(e.horn),w),"leaf");x("Dewdrop",[[0,.19,.08,.06,.06],[.05,.4,.11,.34,.34],[.1,.8,.08,.48,.48],[.127,1.18,0,.35,.35],[.18,1.51,-.03,.164,.164],[.33,1.89,-.04,.006,.006]],m)}else if(e.id==="thimble"){x("Burr",[[-.1,.04,.06,.06,.06],[.03,.4,.05,.46,.45],[.11,.87,.02,.57,.54],[.17,1.45,-.06,.36,.35],[.2,1.64,-.1,.05,.05]],f=>c.clone().lerp(l,f),"petal");for(let f of[-1,1])for(let w=0;w<3;w++){let v=.4+w*.35,g=.1+f*(.36-.03*w*w);x("Burr thorn "+f+" "+w,[[g,v,.04,.16,.19],[g+.17*f,v+.19,.06,.13,.16],[g+.41*f,v+.44,.035,.003,.003]],y)}}else if(e.id==="bell")x("Ice stem",[[-.09,.02,.02,.075,.06],[-.22,.54,.1,.105,.1],[-.33,1.35,.12,.09,.095],[-.1,1.78,.02,.084,.086],[.35,1.77,.02,.071,.067],[.476,1.4,0,.061,.065]],m),x("Bell cup",[[.47,1.54,0,.058,.05],[.47,1.38,.02,.28,.25],[.47,.98,.05,.307,.29],[.47,.76,.07,.489,.43],[.47,.69,.07,.46,.41]],y),x("Bell clapper",[[.47,.74,.07,.1,.1],[.47,.57,.07,.137,.125],[.47,.43,.07,.015,.015]],m);else if(e.id==="hook"||e.id==="lace"){let f=e.id==="hook";x(f?"Scythe":"Moon arc",[[-.08,.035,.04,.08,.09],[-.28,.4,.08,.214,.244],[-.46,.972,.05,.216,.213],[-.248,1.58,-.04,.197,.161],[.31,1.822,-.106,.151,.147],[.784,1.56,-.11,.088,.083],[.881,1.169,-.1,.003,.003]],y,"petal"),f?x("Hook barb",[[-.237,.423,.047,.136,.15],[.145,.503,.071,.122,.13],[.484,.752,.05,.003,.003]],m):x("Moonstone",[[.16,1.81,-.079,.03,.035],[.16,1.29,-.067,.029,.031],[.16,1.02,-.05,.246,.23],[.16,.709,.007,.003,.003]],m,"ice")}else if(e.id==="fox")for(let f of[0,-1,1]){let w=f?.73:1;x("Fox plume "+f,[[-.068,.032,.034,.054,.083],[.38*f,.52*w,.04,.17,.167],[.11+.57*f,1.07*w,.13,.23,.21],[.21+.71*f,1.47*w,.03,.126,.112],[.13+.72*f,1.89*w,-.07,.003,.003]],(v,g,b)=>c.clone().lerp(u,wt(3*v)).lerp(m(v,g,b),wt(8*v-3.15)))}else if(e.id==="amber"){x("Amber shield",[[-.11,.052,.046,.076,.067],[.01,.39,.024,.406,.267],[.08,.941,.013,.834,.41],[.13,1.561,-.073,.74,.324],[.16,1.786,-.069,.277,.138],[.176,1.883,-.081,.002,.002]],(f,w,v)=>c.clone().lerp(Vn("#ff9019"),wt(.14+f+.44*v*v)).lerp(h,wt(f*1.6-.86)));for(let f of[-1,1])x("Resin vein "+f,[[.08,.56,f*.298,.058,.067],[.08,.951,f*.359,.272,.077],[.13,1.288,f*.323,.04,.038]],y)}else if(e.id==="rime")for(let f of[-1,1]){let w=f>0?.25:0;x("Frost fang "+f,[[-.07,.04,.05,.072,.072],[f*.22,.44,.1,.274,.25],[f*.42,.9,.11,.239,.21],[f*.48,1.4+w,.01,.141,.138],[f*.28,1.78+w,-.12,.003,.003]],m)}else if(e.id==="dawn")for(let f of[0,-1,1,-2,2]){let w=zi(f),v=1-.12*w*w;x("Sun plume "+f,[[-.06,.03,.03,.065,.061],[f*.2,.468*v,.08,.162,.14],[.045+f*.347,1.116*v,.05+w*.081,.23,.14],[.115+f*.401,1.583*v,.02,.167,.094],[.08+f*.461,2.013*v,-.08,.004,.004]],y,"leaf")}else if(e.id==="solstice"){let f=Vn("#ffad18"),w=Vn("#bbffff");for(let v=0;v<8;v++){let g=v*ta/4,b=v%2?.79:1.01,_=(T,E)=>[.05+b*T*rr(g),1.04-b*T*ea(g),.028,E,E*.84];x("Ice ray "+v,v?[_(.22,.105),_(.56,.154),_(1,.004)]:[_(.22,.105),_(.56,.154),[-.081,.036,.028,.071,.061]],(T,E,M)=>l.clone().lerp(w,wt(.23+1.3*T+.17*M*M)))}x("Sun disc",[[.05,.523,.03,.063,.043],[.05,.712,.03,.39,.244],[.05,1.04,.03,.546,.319],[.05,1.37,.03,.39,.244],[.05,1.56,.03,.063,.043]],(v,g,b)=>f.clone().lerp(h,wt(1.53*b*b-.5)).multiplyScalar(1.32),"petal")}else if(r||s){let f=c.clone().lerp(u,.22),w=s?Vn("#54f1ff").lerp(h,.21):l.clone().lerp(d,.25),v=(g,b,_)=>{let T=s?wt((g-.36)*1.85):.42*g+.18;return f.clone().lerp(u,wt(g*3)).lerp(w,T).lerp(s?p:d,wt((g-.69)*4)*.75).multiplyScalar(s?1.24+.53*zi(_)-.32*b:.78+.24*zi(_)+.14*b)};if(s){x("Glacier peak",[[-.1,.056,.07,.074,.074],[.039,.343,.09,.218,.224],[.116,.827,.012,.277,.298],[.163,1.48,-.075,.197,.216],[.26,2.06,-.135,.004,.005]],v);for(let g of[-1,1]){let b=g>0?.17:0;x("Frost shard "+g,[[.01,.232,.073,.078,.071],[.084+g*.16,.49,.113,.181,.19],[.12+g*.5,.987+b,.128,.168,.19],[.12+g*.78,1.415+b,.053,.003,.003]],v)}x("Frost heart",[[.035,.273,.13,.1,.1],[.091,.592,.31,.19,.166],[.103,.835,.381,.126,.12],[.119,1.17,.512,.004,.004]],v)}else{x("Stone maul",[[-.117,.043,.028,.052,.057],[.024,.228,.125,.212,.207],[.113,.525,.104,.416,.391],[.145,.956,.008,.66,.517],[.169,1.336,-.046,.496,.444],[.095,1.607,-.052,.245,.214]],v);for(let g of[-1,1]){let b=g>0?.14:0;x("Basalt tooth "+g,[[.124,.422,.041,.111,.094],[.122+g*.393,.635,.085,.275,.273],[.122+g*.543,.96+b,.132,.358,.349],[.117+g*.53,1.285+b,.108,.246,.225]],v)}}}else if(o){let f=Vn("#89ffff").lerp(h,.26),w=u.clone().lerp(Vn("#05afdd"),.57),v=(g,b,_)=>c.clone().lerp(w,wt((g-.03)*2.3)).lerp(f,wt(g*.44+.28*zi(_)+.18*b)).lerp(p,.67*wt((zi(b)-.83)*6)*wt(g*3)).multiplyScalar(1.16+.76*g);x("Wave crest",[[-.11,.043,.04,.048,.051],[.084,.247,.111,.197,.214],[.39,.54,.113,.244,.201],[.55,.975,.068,.263,.2],[.52,1.417,-.065,.21,.135],[.66,1.745,-.136,.129,.087],[.913,1.963,-.171,.003,.003]],v),x("Wave trough",[[.029,.157,.09,.093,.077],[-.266,.39,.114,.161,.152],[-.536,.648,.076,.197,.17],[-.679,.938,-.018,.134,.107],[-.673,1.191,-.091,.004,.004]],v),x("Wave fold",[[.066,.176,.134,.065,.063],[.176,.502,.297,.166,.122],[.082,.867,.329,.204,.145],[-.148,1.23,.301,.16,.131],[-.225,1.613,.204,.003,.003]],v)}else if(n==="leaf"){let f=l.clone().lerp(d,.3),w=f.clone().lerp(p,.46),v=(g,b)=>{let _=wt(1-zi(b)*8),T=wt(1-zi(4*(g-.17*b*b)-Math.round(4*(g-.17*b*b)))*7);return c.clone().lerp(u,wt(.22+g*1.32)).lerp(f,wt(.91*g+.24*b)).lerp(w,(_*.78+T*.29*(1-_))*rr(ta*g)).multiplyScalar(1.18)};x("Spring leaf",[[-.11,.051,.031,.063,.056],[.056,.26,.119,.183,.208],[.208,.694,.02,.35,.23],[.304,1.107,-.102,.417,.267],[.391,1.486,-.141,.266,.17],[.471,1.796,-.135,.104,.078],[.573,1.948,-.095,.003,.003]],v),x("Left leaf",[[.004,.195,.071,.068,.064],[-.22,.439,.114,.23,.156],[-.479,.735,.122,.258,.153],[-.643,1.05,.029,.131,.091],[-.765,1.322,-.041,.003,.003]],v),x("Low leaf",[[.031,.192,.135,.09,.089],[.29,.408,.308,.186,.132],[.602,.568,.355,.212,.14],[.891,.745,.305,.092,.073],[1.068,.896,.182,.003,.003]],v)}else{let f=u.clone().lerp(d,.95),w=d.clone().lerp(h,.56),v=(g,b)=>c.clone().lerp(f,wt(2*g)).lerp(w,wt(.67*g+.18*b)).lerp(p,wt(5*(g-.78))*.83);x("Heart bud",[[-.107,.044,.041,.062,.065],[.025,.238,.118,.171,.206],[.106,.621,.063,.33,.3],[.149,1.09,.012,.36,.346],[.193,1.515,-.038,.244,.274],[.17,1.798,-.075,.006,.006]],(g,b)=>v(g,b,0).lerp(h,wt(g-.39)*.96));for(let g of[-1,1])x("High petal "+g,[[.026,.227,.088,.133,.123],[.1+g*.245,.595,.071,.285,.267],[.131+g*.44,.946,.026,.256,.291],[.141+g*.552,1.241,.02,.132,.132],[.101+g*.786,1.477,-.069,.005,.005]],v),x("Open petal "+g,[[.051,.277,.153,.036,.042],[.104+g*.17,.521,.299,.179,.161],[.11+g*.44,.619,.448,.184,.152],[.107+g*.728,.67,.461,.105,.089],[.128+g*.938,.738,.325,.004,.004]],v)}return i}function cm(n,e,t){let i=n.fire.parent;for(let a of[...i.children])a!==n.fire&&i.remove(a);let r=e.tip,s=n_(r,e,t);i.add(s);function o(a,c,l){let u=l*2*ta,h=a==="strike"?rr(l*ta)**2:0,d=r==="stone"||r==="ice"||e.id==="bell"||e.id==="lace";i.scale.set(1,1,1),s.rotation.set(.031*rr(2*u),.043*rr(u),d?.055*rr(u)+h*.094:.069*rr(u)),d||s.children.forEach((p,x)=>{let y=x%2?-1:1;p.rotation.z=(x?y:0)*(.072*rr(2*u+x*.63)-.106*h),p.rotation.x=.047*ea(u+x)})}return o("idle",0,0),o}var ta,ea,rr,zi,dc,e_,lm,wt,Dh,Vn,um=Ze(()=>{On();({PI:ta,cos:ea,sin:rr,abs:zi,max:dc,min:e_,sign:lm}=Math),wt=n=>e_(1,dc(0,n)),Dh=(n,e,t)=>new V(n,e,t),Vn=n=>new re(n)});function gm(n,e,t){let i=[],r=[],s=[];function o(c,l,u,h,d){let p=i.length/3;for(let x=0;x<=u;x++)for(let y=0;y<l;y++){let[m,f]=h(x,y*2*i_/l);if(i.push(m.x-e[0],m.y-e[1],c*m.z-e[2]),r.push(f.r,f.g,f.b),!x)continue;let w=p+x*l+y,v=p+x*l+(y+1)%l;c>0?s.push(w-l,v-l,v,v,w,w-l):s.push(w-l,w,v,v,v-l,w-l)}if(d){let x=p+(d==="end"?l*u:0);for(let y=1;y<l-1;y++)d==="end"==c>0?s.push(x,x+y,x+y+1):s.push(x,x+y+1,x+y)}}function a(c){let l=new It;l.setAttribute("position",new rt(i,3)),l.setAttribute("color",new rt(r,3)),l.setIndex(s),l.computeVertexNormals();let u=new st(l,t);u.name=c,n.add(u)}return{loft:o,finish:a}}function ym(n,e,t){let i=e.tier;if(i===0)return mm;let r=n.root,s=r.getObjectByName("Head"),o=new $t({vertexColors:!0,roughness:.38,metalness:.1,side:mt}),a=gm(s,[1.69,3.55,0],o),c=i===4,l=!c&&(e.element==="smoke"||e.element==="dark"),u=E=>new re(E),h=u(l?"#94c6de":c?"#ffba35":"#e48e47"),d=u(l?"#efffff":c?"#fff1a1":"#ffe5a7"),p=u(l?"#324868":c?"#9f4110":"#7d341b"),x=u(e.ink),y=u(e.shadow),m=u(e.glow),f=ri(y,x,e.element==="volt"?.95:.35).multiplyScalar(.57),w=t?10:16,v=[[-.154,.192,p],[-.133,.255,p],[-.109,.263,d],[-.086,.253,h],[.096,.219,h],[.118,.222,d],[.143,.199,p],[.155,.154,p]],g=si(-.843,.279,.46).normalize(),b=si(0,0,1).cross(g).normalize(),_=g.clone().cross(b);for(let E of[-1,1])a.loft(E,w,v.length-1,(M,S)=>{let[A,L,P]=v[M],U=i===1&&(M===3||M===4)?u(e.horn).g<.1?m:f:P;return[si(1.543,4.51,.651).addScaledVector(g,A).addScaledVector(b,L*_n(S)).addScaledVector(_,L*ns(S)),pc(U,.81-.19*_n(S))]});function T(E,M,S){let A=dm(M.map(([G,O,N])=>si(G,O,N))),L=dm(M.map(([,,,G,O])=>si(G,O??G,0))),P=t?8:14,U=(M.length-1)*(t?2:4),z=si(0,0,1),k=si(0,0,0),D,F;a.loft(E,P,U,(G,O)=>{let N=G/U;if(!O){let $=A.getTangent(N);k.crossVectors(z,$).normalize(),z.crossVectors($,k).normalize(),F=A.getPoint(N),D=L.getPoint(N)}return[F.clone().addScaledVector(k,oi(.001,D.x)*_n(O)).addScaledVector(z,oi(.001,D.y)*ns(O)),S(N,O)]},"end")}if(i>=2){let E=u(e.horn),M=ri(y,u(e.main),.47),S=ri(u(e.accent),m,.26),A=c?[[2.335,4.397,0,.17,.26],[2.248,4.621,0,.256,.272],...pm[e.element].crest]:[[2.284,4.366,0,.192,.212],[2.139,4.611,0,.215,.205],[1.936,4.914,0,.185,.167],[1.634,5.087,0,.119,.088],[1.455,5.335,0,.002,.002]];T(1,A,(L,P)=>{let U=_n(P),z=c?ri(h,d,L*.8):ri(M,S,L*1.3);return ri(z,c?p:E,c?mc(U*.6+.04):L*L)})}if(c){for(let L of[-1,1])T(L,[[2.421,4.372,.058,.105,.155],[2.289,4.523,.312,.176,.147],[2.035,4.686,.521,.163,.132],...pm[e.element].guard],(P,U)=>ri(ri(h,d,P),p,.58*oi(0,_n(U))));let E=si(.787,.617,0).normalize(),M=si(-E.y,E.x,0),S=u(e.element==="fire"?"#e52b24":e.element==="volt"?"#176bde":e.element==="dark"?"#10b3ee":"#9b69e0"),A=[[1,0,p],[1,.058,h],[.93,.084,d],[.76,.083,h],[.71,.071,p],[.66,.081,pc(S,.39)],[.37,.147,S],[.006,.164,ri(S,m,.28)]];a.loft(1,8,A.length-1,(L,P)=>{let[U,z,k]=A[L],D=U*(.88+.12*_n(4*P)),F=si(2.456,4.548,0).addScaledVector(E,z+.115*oi(0,_n(P))*U+.017).addScaledVector(M,.306*D*_n(P));return F.z+=.249*D*ns(P),[F,L<5?k:ri(k,d,oi(0,_n(P-.53))**6*.5)]},"end")}if(a.finish("Horn bands and crest"),i>=3)for(let E of[-1,1]){let M=r.getObjectByName(E>0?"Front R upper":"Front L upper"),S=gm(M,[0,0,0],o),A=ri(h,p,.27),L=[[.002,1,A],[.14,1,h],[.24,1,d],[.29,1,A],[.32,.978,f],[.52,.982,ri(f,y,e.element==="volt"?.034:.16)],[.73,1,f],[.765,.99,x],[.787,1.025,p],[.82,1.034,d],[.91,1.04,h],[.936,1.035,d],[.978,.99,p],[1,.83,p]];if(S.loft(E,t?16:28,L.length-1,(P,U)=>{let[z,k,D]=L[P],F=_n(U),G=ns(U),O=1.46+.692*fm(oi(0,1-hm(F)),1.3)*oi(0,G)-.82*oi(0,-G),N=z*O,$=.602*F*ns(N)*k,oe=.561*_n(N)*k,de=.533*G*ns(N)*k;return[si($-.038-.061*oi(0,-_n(N)),oe+.033+$*.075,de+.044-.051*_n(N)),pc(D,.9+.15*_n(N)+.1*F)]},"start"),c){let P=[[0,.72,f],[.18,.97,f],[.31,1,p],[.4,1.015,h],[.7,1.02,h],[.82,1.023,d],[.91,1,p],[1,.79,f]];S.loft(E,t?20:32,P.length-1,(U,z)=>{let[k,D,F]=P[U],G=_n(z),O=ns(z),N=fm(oi(0,1-hm(G)),1.26)*oi(O,0),$=.114+.062*G-(.279+.442*N)*k,oe=mc((-$-.07)*2),de=mc(1.26+xm(0,O)*.58),ie=D*de,Q=(.549-.074*oe*oe)*G*ie-(E>0?.276:.059)*oe,j=(.497-.106*oe*oe)*O*ie+.027+.094*oe;return[si(Q,$,j),pc(F,.75+.21*O+.13*G)]})}S.finish("Shoulder scale "+(E>0?"R":"L"))}return mm}var ns,_n,i_,hm,oi,xm,fm,mc,ri,pc,si,dm,pm,mm,vm=Ze(()=>{On();({sin:ns,cos:_n,PI:i_,abs:hm,max:oi,min:xm,pow:fm}=Math),mc=n=>xm(1,oi(0,n)),ri=(n,e,t)=>n.clone().lerp(e,mc(t)),pc=(n,e)=>n.clone().multiplyScalar(e),si=(n,e,t)=>new V(n,e,t),dm=n=>new Gt(n,!1,"catmullrom",.45),pm={fire:{crest:[[2.038,4.977,0,.253,.187],[1.745,5.286,0,.148,.099],[1.663,5.644,0,.002]],guard:[[1.689,4.925,.729,.152,.094],[1.379,5.107,.869,.085,.056],[1.153,5.361,.96,.002]]},smoke:{crest:[[2.017,4.954,0,.248,.179],[1.918,5.305,0,.156,.107],[2.057,5.628,0,.002]],guard:[[1.661,4.866,.647,.155,.106],[1.366,5.096,.68,.094,.062],[1.29,5.387,.675,.002]]},dark:{crest:[[1.977,4.935,0,.203,.189],[1.814,5.176,0,.138,.109],[1.875,5.439,0,.002]],guard:[[1.739,4.924,.81,.173,.117],[1.607,5.254,.922,.102,.075],[1.66,5.594,.812,.002]]},volt:{crest:[[2.026,4.923,0,.219,.182],[1.69,5.193,0,.138,.101],[1.207,5.605,0,.002]],guard:[[1.667,4.96,.667,.138,.087],[1.303,5.111,.787,.081,.059],[.796,5.271,.931,.002]]}},mm=(n,e,t)=>{}});function _m(n,e){let t=h=>n.getObjectByName(h),i=t("Head"),r=t("Jaw"),s=t("Tail swivel"),o=t("Wick"),a=t("Right wing"),c=t("Left wing"),l=[t("Left eyelid"),t("Right eyelid")],[,...u]=r_[e];return u.push(o_),(h,d)=>{if(d<=0||d>=1)return;let p=d*100,x=s_,y=0;for(;u[y][0]<p;)x=u[y++];let m=u[y],f=(p-x[0])/(m[0]-x[0]),w=f*f*(3-2*f),v=h==="idle",_=v?1:h==="strike"?.42*Math.max(0,1-d/.43):h==="flight"?.3:.24,T=A=>(x[A]+(m[A]-x[A])*w)*a_*_;if(i.rotation.z+=T(1),i.rotation.y-=T(2),i.rotation.x+=T(3),v){r.rotation.z-=T(4);let A=(x[8]??0)*(1-w)+(m[8]??0)*w;for(let L of l)L.scale.y*=1-A}let E=T(5),M=T(6);a.rotation.y+=E,c.rotation.y-=M,a.rotation.z-=E*.35,c.rotation.z-=M*.35;let S=T(7);s.rotation.y+=S,o.rotation.x+=S*.39}}var r_,s_,o_,a_,bm=Ze(()=>{r_={ember:["Lifts its chin for two little puffs of heat.",[16,-6,4,0,0,1,1,-5],[28,9,6,1,9,13,13,7],[40,0,6,1,0,5,5,4],[49,6,5,0,6,10,10,8],[70,1,2,0,0,0,0,-3]],brook:["Tests the current with one wing, then the other.",[21,-5,9,6,0,18,2,-7],[41,-8,0,0,0,6,5,1],[63,-4,-9,-6,0,2,18,9],[84,3,-3,-1,0,2,2,-2]],fern:["Bows its heavy head and closes its eyes.",[17,3,0,0,0,3,3,0],[50,-14,4,3,0,0,0,-4,.96],[65,-14,4,3,0,0,0,-2,.96],[88,-2,1,0,0,0,0,1]],voltclaw:["Spots a spark and snaps its gaze after it.",[14,-4,-12,-3,0,2,7,6],[24,-4,-12,-3,0,2,7,8,.27],[35,8,16,4,2,16,4,-10],[51,5,13,1,0,6,1,-4],[72,2,10,0,0,1,1,2]],ashdrift:["Fans a lazy curl of smoke with both wings.",[27,3,3,-3,0,17,14,-4],[43,5,9,-4,2,21,21,2],[67,-2,6,1,0,5,9,11],[87,-3,1,2,0,0,1,4]],cinderwing:["Stokes the coals with two strong wingbeats.",[17,1,3,0,0,21,21,-5],[33,-6,4,0,0,1,1,5],[48,4,3,0,3,23,23,-7],[64,-4,2,0,0,1,1,7],[80,2,0,0,0,3,3,0]],duskfire:["Raises one wing and opens its jaws for a breath of fire.",[23,-4,13,-6,0,19,3,-7],[39,-4,15,-5,0,20,2,-4,.42],[58,6,4,1,10,5,10,10],[77,-1,0,0,0,1,4,4]],nightveil:["Turns slowly toward a sound and narrows its eyes.",[29,2,14,7,0,3,0,-5],[51,3,17,8,0,2,2,-7,.52],[64,0,16,2,0,1,2,-3,.45],[83,-2,9,-2,0,0,0,2]],wraith:["Sways from horn to tail like a wisp of mist.",[22,4,-7,8,0,4,12,-9],[43,7,4,3,0,11,11,-3],[70,-4,12,-8,0,13,3,10],[87,-3,3,-3,0,5,1,6]],sunburst:["Opens its wings wide and drinks in the sun.",[18,-4,2,0,0,0,0,4],[37,9,-3,1,5,23,23,-3],[58,12,-3,1,3,21,21,-7,.89],[83,3,0,0,0,4,4,4]],tempest:["Raises one wing to feel a change in the wind.",[14,2,-4,-1,0,3,1,3],[33,4,12,-6,0,22,2,-5],[55,0,15,-5,0,18,3,-8],[74,-3,5,0,0,6,0,5]],nightbolt:["Lowers its head, then flicks its tail twice.",[23,-11,5,0,0,5,5,-6,.3],[35,-11,5,0,0,6,6,11,.35],[46,-10,6,0,0,6,6,-9,.25],[58,-9,6,0,0,5,5,10],[82,2,1,0,0,1,1,-1]],brine:["Dips its snout as if tasting the spray.",[21,-11,5,4,5,5,9,-6],[33,-9,6,4,0,5,6,-3],[54,7,10,0,1,11,9,7,.55],[74,3,4,-2,0,3,2,1]],briar:["Guards its flank with a single outstretched wing.",[21,-3,-8,2,0,12,1,4],[42,-9,-11,4,0,23,2,8,.31],[64,-7,-10,4,0,22,2,5],[85,-1,-3,1,0,7,1,-5]],umbra:["Folds both wings into a slow royal bow.",[19,6,0,0,0,22,22,-2],[32,5,1,0,0,23,23,-5],[58,-13,1,0,0,1,1,3,.8],[69,-13,1,0,0,0,0,5,.8],[86,-2,0,0,0,1,1,0]],kite:["Leans into a gust, then banks the other way.",[18,3,9,-7,0,2,17,8],[36,2,11,-6,0,3,16,4],[57,-5,-10,8,0,19,1,-11],[79,2,-3,1,0,4,5,3]],cinder:["Shows its copper plates with a deliberate turn.",[26,3,11,-2,0,8,3,-5],[48,1,16,-4,0,14,3,-8],[64,-5,14,-2,0,8,1,-4,.32],[86,0,2,1,0,2,1,2]],opal:["Traces a crescent with the tip of its nose.",[22,3,-9,-3,0,0,6,4],[48,-10,1,2,0,7,7,0],[72,6,14,5,0,9,1,-7],[88,3,7,1,0,1,0,-4]],thicket:["Dips its horns and tosses them high.",[26,-11,1,0,0,3,3,2],[39,-13,0,0,0,5,5,3,.3],[54,11,-5,-3,2,15,15,-6],[68,4,0,1,0,7,6,1]],aurora:["Unfurls its wings in a wave of northern light.",[21,3,-2,-4,0,4,18,7],[42,8,2,-1,0,18,22,2],[62,6,8,4,0,21,5,-5],[84,-3,3,2,0,5,1,-6]],star:["Tilts its face skyward and follows a falling star.",[21,10,-7,0,0,11,11,1],[38,12,-8,2,0,13,12,3],[58,1,8,4,1,9,4,-4],[74,-10,12,3,0,4,1,-6]],sunroot:["Spreads its leaf wings to catch the morning light.",[29,4,2,0,0,19,19,-5],[42,7,4,1,0,22,22,-4,.58],[61,5,8,6,0,20,18,4,.44],[86,2,1,2,0,3,2,5]],skytide:["Dips and lifts its wings like an incoming tide.",[22,-5,2,-2,0,8,8,-7],[43,4,-1,1,0,15,15,6],[58,-4,2,1,0,4,4,2],[79,6,4,-1,0,21,21,-4]],jade:["Lets its gaze flow one way and its tail the other.",[23,-3,12,2,0,5,2,-9],[44,-7,13,6,0,6,1,-12],[63,-2,-3,-3,0,0,3,5],[82,2,-6,-4,0,1,6,9]],puff:["Puffs three times, lifting its nose higher each time.",[15,3,3,2,4,2,2,-1],[25,-3,4,1,0,0,0,2],[36,5,5,0,7,5,5,-4],[48,-3,5,-1,0,0,0,4],[62,9,6,-3,11,13,13,-6],[79,2,2,0,0,2,2,3]],sprig:["Checks both sides of the path and readies a leap.",[16,-5,14,6,0,8,1,-5],[28,-4,11,3,0,5,2,1],[41,-5,-10,-4,0,1,9,8],[56,-7,0,0,0,11,11,0],[69,3,0,0,0,4,4,-6]],flint:["Tips back its head and gives one sharp snap.",[22,-7,1,0,0,2,2,3],[43,8,6,2,12,10,10,-3],[52,4,6,2,12,9,9,-5],[61,-6,6,0,0,3,3,4],[77,-2,3,0,0,1,1,6]],ribbon:["Twists its head and tail through a figure of eight.",[16,6,9,6,0,9,2,-7],[31,-5,6,-5,0,6,1,4],[46,0,0,0,0,1,1,0],[61,6,-8,-6,0,2,9,8],[77,-5,-6,5,0,1,6,-4]],coral:["Cocks its head to listen, then answers with two notes.",[24,1,11,9,0,4,1,-4],[37,1,11,8,0,5,1,-3],[49,6,4,2,6,6,6,2],[58,2,4,2,0,4,4,3],[72,9,3,0,9,9,9,5]],acorn:["Tucks its chin under the shelter of its horns.",[21,2,6,0,0,6,6,-5],[39,-12,8,-1,0,0,0,4,.5],[66,-12,7,-2,0,0,0,5,.8],[86,-3,2,0,0,1,1,0]],candle:["Watches its flame flicker with a pair of quick head tilts.",[21,3,13,7,0,7,2,6],[35,3,13,-6,0,5,1,-3],[48,4,12,5,0,6,1,4],[62,4,12,-5,0,5,1,-3],[80,-1,8,0,0,2,1,0]],squall:["Flares one wing against a sudden crosswind.",[24,-4,6,0,0,1,2,3],[34,-6,10,7,0,4,23,-9],[47,-4,7,5,0,3,17,-6],[65,2,-3,-3,0,6,3,4]],glacier:["Turns to face the cold and gives a single slow blink.",[31,4,-8,0,0,8,8,6],[47,4,-9,0,0,8,8,4,.98],[58,4,-9,0,0,8,8,2,.98],[72,4,-7,0,0,5,5,-1,.05]],orchid:["Bows to a blossom and fans it with one wing.",[27,-11,9,4,0,3,2,-4],[41,-10,10,3,0,14,2,-6],[54,-9,10,3,0,3,1,-2],[69,-7,8,2,0,17,2,4],[83,-2,4,1,0,5,1,4]],comet:["Draws back, then dives after an imaginary meteor.",[29,8,-4,0,0,4,4,-6],[48,10,-5,-3,0,7,7,-7],[61,-10,8,4,2,22,18,8],[74,-7,6,1,0,6,5,5]],eclipse:["Veils its eyes while the wings slowly meet the light.",[26,1,4,1,0,7,6,-3,.3],[47,5,6,0,0,19,19,5,.96],[67,4,4,0,0,21,21,7,.88],[87,1,1,0,0,4,4,1]],dew:["Bobs twice like a dewdrop on a leaf.",[19,-6,4,1,0,1,1,3],[32,6,5,2,2,8,8,-3],[49,-8,6,3,0,1,1,6],[66,5,6,2,1,6,6,-4],[84,-2,2,0,0,2,2,0]],soot:["Shakes the soot from its muzzle after a sneeze.",[24,7,3,0,5,6,6,-4,.5],[37,-10,2,1,1,15,15,6,.95],[47,-4,11,5,0,7,6,-4],[57,-3,-8,-6,0,5,4,4],[67,0,5,3,0,2,2,-2]],thimble:["Flashes its thorns with a quick turn and a long stare.",[20,-3,16,4,0,11,3,-7],[31,-4,15,2,0,5,2,-6,.25],[60,-4,15,2,0,5,2,-6,.25],[82,-2,3,0,0,1,0,0]],glass:["Opens one wing at a time to catch a glint of light.",[16,2,-6,-3,0,2,15,5],[31,3,-4,-1,0,1,3,1],[52,4,8,4,0,19,1,-7],[72,1,5,2,0,4,2,-3]],nettle:["Twitches both wings three times in rapid succession.",[18,1,6,1,0,13,13,-3],[27,-4,6,0,0,1,1,3],[36,1,6,1,0,16,16,-3],[45,-4,6,0,0,1,1,3],[54,2,6,1,0,18,18,-5],[69,-2,4,0,0,2,2,4]],moth:["Flutters its wings, then settles with its face to the sun.",[13,0,3,0,0,16,12,2],[24,1,3,0,0,2,5,-1],[35,4,3,0,0,14,17,2],[46,5,3,0,0,5,4,-4],[64,10,3,1,0,9,9,4,.65],[80,8,2,0,0,6,6,5,.6]],bell:["Nods with each of three soft chimes.",[14,4,2,0,4,7,7,-3],[27,-7,2,0,0,2,2,3],[39,5,3,0,4,7,7,-3],[52,-6,3,0,0,2,2,3],[64,4,4,0,4,7,7,-3],[77,-5,3,0,0,2,2,3]],hook:["Follows a tight turn with one wing still raised.",[21,5,-9,-5,0,5,13,6],[37,-5,1,1,0,3,18,0],[55,-1,14,8,0,3,19,-8],[74,5,11,4,0,4,14,-6]],fox:["Flicks its smoky tail, then peeks sideways.",[19,-2,2,-2,0,1,2,-10],[34,-4,1,0,0,2,2,-12],[46,1,17,7,0,6,2,5],[62,1,16,7,0,6,2,4,.48],[78,2,6,0,0,2,2,3]],amber:["Slowly draws its wings in around its shoulders.",[29,5,2,0,0,17,17,-7],[53,-2,1,0,0,8,8,3],[72,-8,0,0,0,0,0,6,.37],[86,-5,0,0,0,0,0,2]],lace:["Raises its wings in turn, as if weaving moonbeams.",[15,3,7,3,0,14,2,-5],[35,-2,-5,-4,0,3,16,6],[54,5,8,6,0,18,3,-8],[73,-1,-4,-3,0,4,12,4]],rime:["Bares its fangs and tosses frost from its horns.",[19,-5,8,3,8,5,5,5],[34,-7,9,3,12,8,8,7],[48,9,-8,-7,4,15,17,-7],[62,6,4,4,0,8,6,4],[76,1,0,-1,0,2,2,0]],dawn:["Sings three rising notes with wings held wide.",[15,2,3,0,5,10,10,-3],[25,-1,3,0,0,12,12,1],[38,6,2,0,8,16,16,4],[49,1,2,0,0,17,17,1],[63,11,0,0,12,22,22,-6,.66],[76,10,0,0,8,21,21,-3,.53]],solstice:["Sweeps its sun disc from side to side in a solemn salute.",[21,-4,3,0,0,7,7,10],[36,-6,4,0,0,10,10,12],[58,5,-3,0,0,15,15,-9],[72,7,-4,0,0,13,13,-11],[85,2,1,0,0,8,8,2]]},s_=[0,0,0,0,0,0,0,0],o_=[100,0,0,0,0,0,0,0],a_=Math.PI/180});function Mm(n,e=!1){let t=Jp(n),i=Zp(e);i.root.name=t.name,jp(i,t,e),nm(i,t,e);let r=(["water","leaf","petal","ice","stone"].includes(t.tip)?cm:om)(i,t,e),s=ym(i,t,e),o=e?null:_m(i.root,n),a=(c,l,u)=>{i.pose(c,l,u),r(c,l,u),s(c,l,u),o?.(c,u)};return a("idle",0,0),{...i,look:t,pose:a}}var Sm=Ze(()=>{Qp();$p();em();im();am();um();vm();bm()});var wm,Tm,t4,n4,Am=Ze(()=>{wm={idle:3,walk:1.1,flight:1.35,strike:1.42},Tm=Math.atan2(5,11),t4=Math.cos(Tm),n4=Math.sin(Tm)});var Em,Cm=Ze(()=>{Em={width:216,height:176,floor:161,size:192,ids:["ember","brook","fern","voltclaw","ashdrift","cinderwing","duskfire","nightveil","wraith","nightbolt","umbra"],anchors:{idle:[[68.0592,-87.7285],[68.5007,-88.4835],[68.8177,-89.0375],[68.9325,-89.2405],[68.8177,-89.0375],[68.5007,-88.4835],[68.0592,-87.7285],[67.6084,-86.9755],[67.2725,-86.4256],[67.1484,-86.2246],[67.2725,-86.4256],[67.6084,-86.9755]],strike:[[68.0592,-87.7285],[68.5427,-90.0334],[68.7641,-93.5826],[68.7925,-94.2307],[69.4876,-90.181],[70.2953,-84.667],[70.9146,-81.938],[71.0442,-80.7444],[70.5969,-81.0154],[69.6797,-82.6183],[68.5794,-84.869],[67.8798,-86.813]]}}});function Rm(n){let e=new Kn(1,1,{count:2,samples:2,resolveDepthBuffer:!1}),[t,i]=e.textures;i.generateMipmaps=!0,i.minFilter=Li;let r={base:{value:t},mask:{value:i},stepUV:{value:new at},lod:{value:0}},s=new hn({uniforms:r,depthTest:!1,depthWrite:!1,blending:xi,vertexShader:`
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
    `}),o=new st(new Wr(2,2),s);return o.frustumCulled=!1,{render(a,c,l,u,h){e.setSize(l,u),n.setRenderTarget(e),n.render(a,c),n.setRenderTarget(null);let d=2.15*h;r.stepUV.value.set(d/l,d/u),r.lod.value=Math.max(0,Math.log2(3.7*d)),n.render(o,c)},dispose(){o.geometry.dispose(),s.dispose(),e.dispose()}}}function Lm(n,e){let t=new Map,i=document.createElement("canvas"),r=i.getContext("2d");function s(a,c,l,u,h,d){let p=Math.min(6,Math.max(1.5,Math.round(4.3/d)*.5)),x=[c,l,u,h,p].join("/"),y=t.get(x);if(y)return t.delete(x),t.set(x,y),y;let m=Math.ceil(p*3.5),f=document.createElement("canvas");f.width=n+2*m,f.height=e+2*m,i.width!==f.width&&(i.width=f.width,i.height=f.height),r.globalCompositeOperation="source-over",r.clearRect(0,0,i.width,i.height);for(let g=0;g<16;g++){let b=g*Math.PI/8;r.drawImage(a,l*n,u*e,n,e,m+p*Math.cos(b),m+p*Math.sin(b),n,e)}r.globalCompositeOperation="source-in",r.fillStyle=h,r.fillRect(0,0,i.width,i.height);let w=f.getContext("2d");w.shadowColor=h,w.shadowBlur=p*2.5,w.drawImage(i,0,0);let v={image:f,pad:m};if(t.size>=64){let g=t.keys().next().value;t.get(g).image.width=0,t.delete(g)}return t.set(x,v),v}function o(){for(let{image:a}of t.values())a.width=0;t.clear(),i.width=0}return{get:s,clear:o}}var Pm=Ze(()=>{On()});function c_(n){return new hn({side:mt,vertexColors:!0,uniforms:{joints:{value:new Float32Array(Nh*16)},facing:{value:1},rim:{value:new Pt}},vertexShader:`
      uniform mat4 joints[${Nh}];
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
    `})}function u_(n){let e=Mm(n,!0),t=[],i=0,r=0;if(e.root.traverseVisible(p=>{if(!(p instanceof st))return;t.push(p);let x=p.geometry,y=x.attributes.position.count;i+=y,r+=x.index?.count??y}),t.length>Nh)throw Error("Too many animated parts in "+n);let s=new It,o=new Ht(new Float32Array(3*i),3),a=new Ht(new Float32Array(3*i),3),c=new Ht(new Float32Array(3*i),3),l=new Ht(new Uint8Array(2*i),2),u=new(i>=65536?Uint32Array:Uint16Array)(r),h=0,d=0;return t.forEach((p,x)=>{let y=p.geometry,m=y.attributes,f=m.position.count;o.array.set(m.position.array,h*3),a.array.set(m.normal.array,h*3),c.array.set(m.color.array,h*3);let w=p.material,v=w.isMeshStandardMaterial?w.roughness<.45?19:3:0;for(let g=0;g<f;g++)l.setXY(h+g,x,v);for(let g=0;g<(y.index?.count??f);g++)u[d++]=h+(y.index?y.index.getX(g):g);h+=f}),s.setAttribute("position",o),s.setAttribute("normal",a),s.setAttribute("color",c),s.setAttribute("pivot",l),s.setIndex(new Ht(u,1)),{geo:s,pose(p,x,y){e.pose(p.pose,wm[p.pose]*p.p,p.p),e.root.updateMatrixWorld(!0);for(let m=0;m<t.length;m++)t[m].matrixWorld.toArray(x,m*16);return y.setFromMatrixPosition(e.mouth.matrixWorld)}}}function km(n,e=!1){let t={alpha:!0,antialias:e,depth:e,powerPreference:"low-power",preserveDrawingBuffer:!0},i=n.getContext("webgl2",t);if(!i)throw Error("WebGL2 unavailable");let r=new rc({canvas:n,context:i,...t}),s=new Os(0,1,1,0,.1,3e4);s.position.z=16e3;let o=new Uo,a=e?null:Rm(r),c=new Map,l=[],u=new V,h=new Ut,d=new Ut().makeRotationX(7*Im);function p(y,m,f,w){let v=Math.round(y*f),g=Math.round(m*f);(n.width!==v||n.height!==g)&&r.setSize(v,g,!1),s.top=m,s.right=y,s.updateProjectionMatrix();for(let _=w.length;_<l.length;_++)l[_].visible=!1;let b=w.map((_,T)=>{let{id:E,dir:M,tilt:S=0,yaw:A=0,x:L,y:P}=_;c.has(E)||c.set(E,u_(E));let U=c.get(E),z=l[T];z||(z=new st(U.geo,c_(e)),z.frustumCulled=!1,z.matrixAutoUpdate=!1,o.add(z),l.push(z)),z.visible=!0,z.geometry=U.geo;let k=z.material.uniforms;if(k.facing.value=M,_.highlight){let G=parseInt(_.highlight.slice(1),16);k.rim.value.set((G>>16)/255,(G>>8&255)/255,(G&255)/255,1)}else k.rim.value.set(0,0,0,0);let D=U.pose(_,k.joints.value,u),F=_.w/l_;return z.matrix.makeRotationZ(-S).multiply(h.makeScale(M*F,F,F)).multiply(d).multiply(h.makeRotationY(-(30+A)*Im)).setPosition(L,m-P,T*1024),z.matrixWorldNeedsUpdate=!0,D.applyMatrix4(z.matrix),{x:D.x,y:m-D.y}});return a?a.render(o,s,v,g,f):r.render(o,s),b}function x(){a?.dispose();for(let y of l)y.material.dispose();for(let y of c.values())y.geo.dispose();l.length=0,c.clear(),o.clear(),r.dispose()}return{render:p,dispose:x}}async function gc(n){let e=n.getContext("2d");if(!e)throw Error("Expected a fresh canvas for sprites");let{width:t,height:i,floor:r,size:s,ids:o,anchors:a}=Em;async function c(x){let y=new Image;if(y.src="crew-"+x+".webp",await y.decode(),y.width!==t*a[x].length||y.height!==i*o.length)throw Error("Mismatched sprite cells in "+x);return y}let[l,u]=await Promise.all([c("idle"),c("strike")]),h={idle:l,strike:u},d=Lm(t,i);function p(x,y,m,f){return(n.width!==Math.round(x*m)||n.height!==Math.round(y*m))&&(n.width=Math.round(x*m),n.height=Math.round(y*m)),e.resetTransform(),e.clearRect(0,0,n.width,n.height),f.map(({id:v,pose:g,p:b,w:_,tilt:T=0,dir:E,x:M,y:S,highlight:A})=>{let L=o.indexOf(v),P=a[g];if(L===-1)throw Error("Unbaked fighter "+v);let U=Math.round(b*P.length)%P.length,[z,k]=P[U],D=_/s,F=D*Math.cos(T),G=D*Math.sin(T);function O(){e.setTransform(F*E*m,G*E*m,-G*m,F*m,M*m,S*m)}if(A){let{image:N,pad:$}=d.get(h[g],g,U,L,A,D);O(),e.drawImage(N,-t/2-$,-r-$)}return{transform:O,pose:g,col:U,row:L,mouth:{x:M+F*E*z-G*k,y:S+G*E*z+F*k}}}).map(({transform:v,pose:g,col:b,row:_,mouth:T})=>(v(),e.drawImage(h[g],b*t,_*i,t,i,-t/2,-r,t,i),T))}return{render:p,dispose(){d.clear(),l.removeAttribute("src"),u.removeAttribute("src")}}}var Im,l_,Nh,Uh=Ze(()=>{On();Sm();Am();Cm();Pm();Im=Math.PI/180,l_=6.93,Nh=32});function gt(n,e,t,i,r,s,o,a,c=.1){if(r<.35)return;let l=Fh[e]??(Fh[e]=new Path2D(h_[e]));n.save(),n.translate(t,i),n.rotate(s),n.scale(r,r),a&&(n.lineWidth=c,n.strokeStyle=a,n.stroke(l)),n.fillStyle=o,n.fill(l),n.restore()}function Nm({stamp:n,halo:e,circle:t,bubble:i,leaf:r,eclipse:s,bolt:o,seed:a,ease:c}){function l(g,b,_,T){for(let E of[-1,1]){g.save(),g.scale(E,1);for(let M=0;M<4;M++){let S=.54-.71*T+M*.32,A=_*(1.45-M*.19);n(g,"feather",.07*_,0,A,S,b[1],b[0],.12),n(g,"feather",.07*_,0,A*.82,S-.06,b[2]),n(g,"feather",.07*_,0,A*.61,S-.09,b[3])}g.restore()}gt(g,"phoenix",0,0,_*.86,0,b[3],b[0]),gt(g,"phoenix",0,0,_*.55,0,b[4]),n(g,"blaze",0,_*.74,_*.54,-1.57,b[2],b[1])}function u(g,b,_,T){gt(g,"wave",0,0,_,0,b[1],b[0],.15),gt(g,"wave",0,-_*.07,_*.84,.09,b[2]),gt(g,"foam",0,0,_,0,b[4],b[0],.058);for(let E=0;E<5;E++){let M=3.75+E*.54;i(g,b,is(M)*_*(1+T*.47),to(M)*_*(1.25+T*.46),_*(.093+.13*a(E)))}}function h(g,b,_,T){for(let E of[-1,1]){g.save(),g.scale(E,1);for(let M=0;M<3;M++){let S=1-M*.25;n(g,"thorn",_*.04,_*.57,_*S*(1.31+.38*T),M*.46-.23,b[1],b[0],.12),r(g,b,_*(.89+.3*T),_*(.24-M*.37),_*.57,.49-M*.62)}g.restore()}gt(g,"crownleaf",0,0,_,0,b[2],b[0],.13),gt(g,"crownleaf",0,_*.17,_*.63,0,b[3]),n(g,"shard",0,_*.17,_*.64,rs*.5,b[1])}function d(g,b,_,T){gt(g,"cloud",0,-_*.56,_,0,b[0],b[1],.12),gt(g,"cloud",0,-_*.68,_*.81,.04,"#8961bc");for(let E of[-1,1])g.save(),g.scale(E,1),g.translate(_*(.8+T*.66),_*.84),g.rotate(1.01),o(g,b,_*1.19,_*.22,T*.17,!1),g.restore();n(g,"spark",-.03*_,.19*_,_,.14,b[2],b[0],.16),n(g,"spark",0,_*.14,.8*_,.14,b[3]),n(g,"spark",0,_*.1,.53*_,.14,b[4])}function p(g,b,_,T){for(let E=0;E<4;E++){let M=E*rs*.5+T*.74,S=_*(1.06+T*.14);gt(g,"cloud",_*.72*is(M),_*.61*to(M),S*.81,M+1.33,b[1],b[0]),gt(g,"cloud",_*.78*is(M),_*.66*to(M),S*.74,M+1.33,b[2])}gt(g,"spiral",0,0,_,T*1.06,b[0],b[1]),gt(g,"spiral",0,0,_*.81,T*1.06,b[3]),n(g,"star",.35*_,-.43*_,_*.37,T,b[4])}function x(g,b,_,T){gt(g,"ember",0,0,_*1.4,T,b[1],b[0],.14),gt(g,"ember",0,0,_*1.25,T,b[2]),t(g,0,0,_*.69,b[0]),t(g,0,0,_*.73,b[3],_*.13),gt(g,"fracture",0,0,.63*_,T,b[2]),n(g,"star",.23*_,-.34*_,_*.34,.23,b[4])}function y(g,b,_,T){for(let E of[1,-1,0]){let M=_*E*(.59+.32*T),S=_*(E?.23:0),A=_*(E?.77:1.1);n(g,"blaze",M,S-.13*_,1.37*A,E*.45-rs*.5,b[2],b[0],.094),gt(g,"basalt",M,S,A,E*.39,b[0],b[3],.08),gt(g,"fracture",M,S,A*.94,E*.39,b[2]),n(g,"shard",M,S+.11*_,A*.43,rs*.5+E*.43,b[3])}}function m(g,b,_,T){for(let E of[-1,1])g.save(),g.scale(E,1),g.rotate(.37-.49*T),gt(g,"bat",0,0,.89*_,0,b[0],b[3]),gt(g,"bat",0,-.02*_,.76*_,0,b[1]),gt(g,"bat",0,-.03*_,.65*_,0,b[2]),g.restore();gt(g,"crownleaf",0,0,_*.79,rs,b[0],b[3],.13);for(let E of[-1,1])g.save(),g.scale(E,1),gt(g,"eye",.02*_,.03*_,_*.7,0,b[4]),g.restore();n(g,"blaze",0,_*.5,_*.46,1.57,b[3],b[0],.12)}function f(g,b,_,T){for(let E=0;E<3;E++){let M=E*2*rs/3+T*.91-.29;n(g,"star",is(M)*_*1.55,to(M)*_*1.55,_*.28,M,b[4],b[1],.21)}gt(g,"crescent",0,0,_,-.48+T*.28,b[2],b[0],.17),gt(g,"crescent",_*.03,-_*.07,_*.93,-.48+T*.28,b[3]),gt(g,"crescent",_*.09,-_*.14,_*.85,-.48+T*.28,b[4]),n(g,"star",.49*_,-.42*_,_*.62,.23,b[3],b[0],.16),n(g,"star",.49*_,-.42*_,_*.34,.23,b[4])}function w(g,b,_,T){for(let E=-1;E<2;E++){let M=E*_*.31,S=E*_*(.43+.23*T),A=E?_*.74:_;gt(g,"claw",M,S,A,.08,b[1],b[0],.18),gt(g,"claw",M,S,A*.91,.08,b[3]),gt(g,"claw",M,S,A*.72,.08,b[4])}}function v(g,b,_,T,E,M=!1){if(T<.5)return;let S=M?.55-.43*is(E*Dm):c(E*3.5);if(g.save(),e(g,0,0,T*1.88,_[2]),b==="ember"&&l(g,_,T,S),b==="brook"&&u(g,_,T,S),b==="fern"&&h(g,_,T,S),b==="voltclaw"&&d(g,_,T,S),b==="ashdrift"&&p(g,_,T,E),b==="cinderwing"){if(!M)for(let A=0;A<3;A++){let L=2.095*A+E*1.95-.67;n(g,"blaze",T*1.12*is(L),T*1.12*to(L),T*.64,L+.5,_[2],_[0],.11)}x(g,_,T*1.07,.68+E*.24)}if(b==="duskfire"&&y(g,_,T,S),b==="nightveil"&&m(g,_,T,S),b==="wraith"&&f(g,_,T,S),b==="nightbolt"&&w(g,_,T,S),b==="umbra"){let A=T*(1-c((E-.47)/.52));if(!M)for(let L=0;L<10;L++){let P=L*Dm/10+E*.65;n(g,"shard",is(P)*A*1.49,to(P)*A*1.49,A*.63,P,_[3],_[0],.12)}s(g,_,0,0,M?T:A,E,!0)}g.restore()}return{crest:v}}var to,is,rs,Dm,h_,Fh,Um=Ze(()=>{({sin:to,cos:is,PI:rs}=Math),Dm=rs*2,h_={phoenix:"M0 .93 Q-.28 .3 -.31 -.03 L-.62 -.45 Q-.38 -.5 -.22 -.42 L-.22 -.68 L-.52 -.89 Q-.13 -.87 0 -1.23 Q.13 -.87 .52 -.89 L.22 -.68 L.22 -.42 Q.38 -.5 .62 -.45 L.31 -.03 Q.28 .3 0 .93",wave:"M-1.42 .7Q-1 .55 -.91 -.23 Q-.81 -1.4 .42 -1.17 Q1.31 -1.05 1.24 .12 Q1 -.28 .79 -.22 Q.99 .05 .84 .32 Q.47 -.13 .2 .15 Q-.24 .65 .99 .81 Q.18 1.25 -1.42 .7",foam:"M-1.02 .11C-.92 -.8 -.27 -1.55 .62 -1.14 Q1.4 -.81 1.25 .17 Q1 -.16 .86 -.11 Q.98 .08 .9 .48 Q.35 -.14 .04 .37 Q-.09 -.28 .53 -.39 Q.08 -.81 -.47 -.2 Q-.16 -.71 .21 -.76 Q-.43 -.86 -1.02 .11",crownleaf:"M0 1.33 C-.21 .82 -1.12 .17 -.45 -.68 Q-.42 -.32 -.29 -.23 Q-.37 -.82 0 -1.27 Q.42 -.79 .26 -.22 Q.49 -.31 .45 -.74 C1.16 .21 .11 .86 0 1.33",cloud:"M-1.23 .36 Q-1.34 -.32 -.66 -.32 Q-.37 -1.19 .26 -.56 Q.74 -.91 .9 -.22 Q1.5 -.13 1.13 .42 Q.82 .7 -.12 .48 Q-.92 .84 -1.23 .36",spiral:"M-.35 .8C-1.35 .11 -.79 -1.04 .41 -.99 C1.54 -.94 1.31 .73 .32 .57 C-.32 .46 -.08 -.28 .31 -.07 C.19 -.28 .07 -.39 -.21 -.26 Q-.69 .09 -.35 .8",basalt:"M0 -1.22L.48 -.1L.34 .75L-.17 .94L-.54 .46L-.38 -.6Z",fracture:"M0 -1.18L.49 -.1L.24 .13L.44 .38L.13 .51L.32 .75L-.09 .9L-.27 .45L.04 .18L-.23 -.13L.11 -.36Z",bat:"M-.11 .36 Q.39 -.48 .86 -.52 Q1.68 -.81 2.15 -1.41 Q2.09 -.24 1.39 .35 Q1.28 .03 .91 .64 Q.71 .29 .29 .97Z",eye:"M.05 -.05Q.37 -.03 .64 -.33Q.55 .31 .05 -.05",claw:"M-1.29 .57Q-.13 -.07 .42 -.96 L.4 -.54L1.47 -1.29Q.77 .02 -.06 .37L.23 -.12Q-.3 .34 -1.29 .57",crescent:"M.83 -.91C-.17 -1.12 -.47 .42 .57 .48Q.96 .51 1.18 .25C.58 1.69 -1.32 1.18 -1.21 -.22C-1.1 -1.27 .14 -1.64 .83 -.91",ember:"M-.89 .45Q-.52 .12 -.11 -.69L-.04 -.38L.78 -1.19Q.48 -.57 .71 -.25 Q1.15 .4 .35 .94Q.66 .45 .4 .18Q.36 .55 -.35 .92Q-.12 .66 -.21 .39L-.89 .45"},Fh={}});function sn(n,e,t,i,r){let s=n.createRadialGradient(e,t,0,e,t,i);s.addColorStop(0,r+"dc"),s.addColorStop(.44,r+"78"),s.addColorStop(1,r+"00"),n.fillStyle=s,n.fillRect(e-i,t-i,i*2,i*2)}function ct(n,e,t,i,r,s=0,o=0,a=sa){n.beginPath(),n.arc(e,t,i,o,a),s?(n.strokeStyle=r,n.lineWidth=s,n.stroke()):(n.fillStyle=r,n.fill())}function kt(n,e,t,i){n.lineWidth=i,n.strokeStyle=t,n.stroke(e)}function se(n,e,t,i,r,s,o,a,c=.12){if(r<.2)return;let l=Bh[e]??(Bh[e]=new Path2D(f_[e]));n.save(),n.translate(t,i),n.rotate(s),n.scale(r,r),a&&kt(n,l,a,c),n.fillStyle=o,n.fill(l),n.restore()}function Hn(n,e,t,i,r,s){if(r<.2)return;n.save(),n.translate(t,i),n.rotate(s);let o=n.createLinearGradient(-r,-r*.24,r,r*.32);o.addColorStop(0,e[1]),o.addColorStop(.52,e[2]),o.addColorStop(1,e[3]),se(n,"leaf",0,0,r,0,o,e[0],.19),se(n,"vein",0,0,r,0,e[3]),n.restore()}function Vi(n,e,t,i,r){ct(n,t,i,r,e[1]+"cf"),ct(n,t,i,r*.82,e[2]),ct(n,t-r*.23,i-r*.31,r*.34,e[4]),ct(n,t,i,r*.78,e[3],r*.18,.24,1.4)}function yc(n,e,t,i){sn(n,0,0,t*1.9,e[2]),se(n,"star",0,0,t*.88,i,e[2],e[0],.06),se(n,"star",0,0,t*.56,i+.78,e[3]),se(n,"star",0,0,t*.67,i,e[4]),sn(n,0,0,t*.81,e[4])}function Vm(n,e,t,i,r,s){for(let o=0;o<3;o++){let a=i*(1.05-.34*o),c=t*(1-.12*o),l=je(17*r+o*.6)*a*.38,u=n.createLinearGradient(-c,-a,0,a*.7);u.addColorStop(0,e[o+1]+"00"),u.addColorStop(.26,e[o+1]+"b8"),u.addColorStop(.71,e[o+2]),u.addColorStop(1,s?[e[2],e[1],e[0]][o]:e[o+1]),n.beginPath(),n.moveTo(-c,0),n.bezierCurveTo(-.81*c,-a-l,-.67*c,.12*a,-.52*c,-a*.43),n.quadraticCurveTo(-.49*c,-.83*a,-.58*c,-1.32*a),n.bezierCurveTo(-.39*c,-1.13*a,-.41*c,-.52*a,-.29*c,-.89*a),n.quadraticCurveTo(-.24*c,-1.12*a,-.33*c,-1.37*a),n.bezierCurveTo(-.09*c,-1.2*a,-.025*c,-.59*a,0,0),n.bezierCurveTo(-.043*c,1.43*a,-.19*c,.62*a,-.32*c,1.14*a),n.quadraticCurveTo(-.3*c,.64*a,-.24*c,.54*a),n.bezierCurveTo(-.35*c,.7*a,-.41*c,.37*a,-.66*c,a*1.27+l),n.quadraticCurveTo(-.59*c,.65*a,-.54*c,.42*a),n.bezierCurveTo(-.7*c,.04*a,-.71*c,.93*a-l,-c,0),o===0&&(n.strokeStyle=e[0]+"c0",n.lineWidth=1.4,n.stroke()),n.fillStyle=u,n.fill()}s?(se(n,"blaze",-i*.92,0,.86*i,0,e[0]),se(n,"drop",-.71*i,-.12*i,i*.41,-.27,e[2])):sn(n,-1.75*i,0,i*.97,e[4])}function d_(n,e,t,i,r){let s=je(19*r)*i*.27;n.beginPath(),n.moveTo(-t,0),n.bezierCurveTo(-t*.7,-i*1.5+s,-t*.72,1.2*i,-t*.43,-.13*i),n.bezierCurveTo(-t*.28,-i*1.46,-.75*i,-1.95*i,0,-.25*i),n.bezierCurveTo(-.86*i,-.87*i,-i*.95,1.17*i,-t*.36,i*.92),n.bezierCurveTo(-t*.7,1.44*i,-t*.72,-.27*i,-t,0);let o=n.createLinearGradient(0,-i,0,i);o.addColorStop(0,e[3]),o.addColorStop(.62,e[2]),o.addColorStop(1,e[1]),n.strokeStyle=e[0],n.lineWidth=2.5,n.stroke(),n.fillStyle=o,n.fill(),n.beginPath(),n.moveTo(-t*.81,-.51*i+s*.5),n.bezierCurveTo(-t*.64,.24*i,-t*.48,i*.88,-t*.31,-i*.21),n.quadraticCurveTo(-t*.47,1.44*i,-t*.81,-.51*i+s*.5),n.fillStyle=e[4],n.fill();for(let a=0;a<5;a++){let c=xt*(a*.14+.19);ct(n,-i*(1.11-Vt(c)),-i*(.25+je(c)),i*(.22+.05*je(a*1.5+r*22)),e[4])}Vi(n,e,-.61*i,-1.82*i,.21*i),Vi(n,e,-1.54*i,-.12*i,.27*i)}function p_(n,e,t,i,r){for(let s of[-1,1]){let o=new Path2D;o.moveTo(-t,0),o.bezierCurveTo(-t*.68,i*2*s,-t*.42,-i*2*s,0,0),kt(n,o,e[0],os(3,i*.46)),kt(n,o,e[s>0?2:3],os(1.5,i*.28)),Hn(n,e,-t*.69,s*i*.66,i*.76,s*(.81+.22*Vt(r*17))),Hn(n,e,-t*.3,-s*i*.79,i*.8,s*(-.76+.25*je(r*20)))}Hn(n,e,-i*.5,0,i*.91,r*3)}function aa(n,e,t,i,r,s){let o=new Path2D,a=new Path2D;o.moveTo(-t,0);for(let c=1;c<8;c++){let l=-t*(1-c*.125+.05*je(2.43*c+r*5)),u=c%2===0?-1:1,h=u*i*(.53+.34*Vt(c*2.06+13*r));o.lineTo(l,h),(c===2||c===5)&&(a.moveTo(l,h),a.lineTo(l-i*.14,h*2),a.lineTo(l+i*.52,h*1.76),a.lineTo(l+i*.96,h+u*i*1.33))}o.lineTo(0,0);for(let[c,l]of[[a,.46],[o,1]])kt(n,c,e[2]+"35",i*l*1.46),kt(n,c,e[2]+"55",i*l*1.09),kt(n,c,e[0],os(1,i*l*.69)),kt(n,c,e[2],i*l*.47),kt(n,c,s?e[0]:e[3],i*l*.28),kt(n,c,s?e[3]:e[4],i*l*(s?.085:.17));if(s&&t>i*5)for(let c of[-1,1])se(n,"shard",-1.98*i,c*i*.89,i*1.43,-c*.52,e[1],e[0],.11),se(n,"shard",-1.95*i,c*i*.84,i,-c*.52,e[3]);sn(n,-.48*i,0,i,e[3]),se(n,"star",0,0,i*.83,-.58,e[4])}function m_(n,e,t,i,r,s){for(let o of[-1,1]){let a=new Path2D,c=i*o,l=.9*je(r*13)*i;a.moveTo(-t,0),a.bezierCurveTo(-t*.61,3.46*c,-t*.29,-2.74*c+l,0,0),a.bezierCurveTo(-t*.24,-c*.81+l,-t*.6,c*1.21,-t,0),kt(n,a,e[0]+"b0",1.6);let u=n.createLinearGradient(-t,0,0,0);u.addColorStop(0,e[1]+"44"),u.addColorStop(.36,e[2]),u.addColorStop(.63,e[o>0?2:1]),u.addColorStop(1,e[3]),n.fillStyle=u,n.fill(a)}if(sn(n,-t*.48,0,i,e[2]),s){for(let o=0;o<3;o++){let a=o*2.094+r*9;se(n,"blaze",-i*(1.2+.7*Vt(a)),i*.72*je(a),i*.68,a,e[2],e[1],.28)}se(n,"crescent",-.35*i,0,i*1.27,0,e[3],e[0],.13),sn(n,-i*.06,-.27*i,i,e[4])}else se(n,"blaze",-.64*i,0,i*1.14,0,e[2],e[0],.18),se(n,"blaze",-.47*i,0,i*.8,.1,e[4])}function vc(n,e,t,i,r){let s=je(16*r)*i*.35,o=new Path2D;o.moveTo(-t,0),o.bezierCurveTo(-.75*t,-i*.87+s,-.8*t,i*.48,-.56*t,-i*.26+s),o.quadraticCurveTo(-.5*t,-1.22*i+s,-.39*t,-i*.84),o.bezierCurveTo(-.32*t,-1.48*i,-.25*t,-1.45*i,-1.55*i,-1.16*i),o.bezierCurveTo(-i*.32,-1.38*i,i*.2,-.68*i,0,0),o.bezierCurveTo(-.32*i,1.25*i,-.23*t,1.21*i,-.28*t,i*.71),o.bezierCurveTo(-.4*t,i*.93,-.37*t,i*.04-s,-.51*t,i*.4-s),o.bezierCurveTo(-.72*t,i*1.23-s,-.76*t,-i*.23,-t,0);let a=n.createLinearGradient(-i,-1.28*i,-i,i);a.addColorStop(0,e[3]),a.addColorStop(.57,e[2]),a.addColorStop(1,e[1]),kt(n,o,e[0]+"bc",1.8),n.fillStyle=a,n.fill(o);for(let c of[1,-1]){let l=c>0?-i*1.2:-t*.52,u=c>0?-.15*i:-.08*i+s,h=i*(c>0?1:.67);sn(n,l,u,h*1.24,e[3]);let d=new Path2D;d.moveTo(l-h,u-.63*h),d.bezierCurveTo(l-.37*h,u-.78*h,l+.75*h,u-h*.72,l+.59*h,u+.05*h),d.bezierCurveTo(l+.52*h,u+h*.59,l-.26*h,u+.7*h,l-.28*h,u+.15*h),kt(n,d,e[4],os(.3,h*.134))}}function g_(n,e,t,i,r){for(let s of[-1,1,0]){n.save();let o=je(xt*bc(r)),a=i*(s?.49:.75),c=-a-Math.abs(s)*t*.21,l=s*i*1.64*o;n.translate(c,l);let u=os(0,t+c),h=l*1.25,d=new Path2D;d.moveTo(-u,-l),d.bezierCurveTo(-u*.63,h-l,-u*.22,a*1.15,0,a*.83),d.lineTo(0,-a*.77),d.bezierCurveTo(-u*.22,-a,-u*.63,h-l,-u,-l);let p=n.createLinearGradient(-u,0,0,0);p.addColorStop(0,e[0]+"00"),p.addColorStop(.52,e[1]+"b8"),p.addColorStop(.89,e[2]),p.addColorStop(1,e[4]),n.fillStyle=p,n.fill(d),n.rotate(r*7+s*.8),sn(n,0,0,a*1.82,e[3]),ct(n,0,0,a*.73,e[0]),ct(n,0,0,a*.69,e[2]),se(n,"shard",0,0,a*.94,0,e[0],e[3],.18),se(n,"shard",0,0,a*.8,.82,e[0],e[2],.19),se(n,"star",-.28*a,.24*a,a*.59,.22,e[4]),n.restore()}}function Vh(n,e,t,i,r,s,o){if(r<.5)return;n.save(),n.translate(t,i),sn(n,0,0,r*2.23,e[2]);let a=n.createRadialGradient(-r*.21,-r*.18,0,0,0,r);a.addColorStop(0,"#0f0928"),a.addColorStop(.71,e[0]),a.addColorStop(.92,e[1]),a.addColorStop(1,e[2]),ct(n,0,0,r,a),ct(n,0,0,r,e[0],r*.22),ct(n,0,0,r,e[3],r*.11),ct(n,0,0,.98*r,e[4],.066*r,-1.83,-.43);let c=s*5;for(let l of[1,-1]){let u=c+(l<0?xt:0);ct(n,0,0,r*1.24,e[1],.13*r,u,u+2.1),ct(n,0,0,r*1.24,e[3],.07*r,u,u+1.82),se(n,"star",1.24*r*Vt(u),1.24*r*je(u),r*.41,.19,e[4])}o&&(se(n,"crown",0,0,r,0,e[3],e[0],.12),se(n,"shard",0,-1.21*r,.21*r,1.57,e[2])),n.restore()}function Hh(n){let e=bc(n);return e*(.64+.36*e)}function Oh(n,e,t,i,r,s){switch(t){case"ember":se(n,"blaze",i,r,s,-1.48,e[2],e[0],.2),se(n,"blaze",i,r+s*.17,s*.62,-1.56,e[4]);break;case"brook":se(n,"drop",i,r,s,1.57,e[2],e[0],.19),se(n,"drop",i-s*.14,r+s*.23,s*.38,1.57,e[4]);break;case"fern":Hn(n,e,i,r,s,-.75);break;case"voltclaw":se(n,"spark",i,r,s*.89,.08,e[3],e[0],.18),se(n,"spark",i,r,s*.62,.08,e[4]);break;case"ashdrift":for(let[o,a]of[[-.38,.2],[.37,.15],[0,-.34]])ct(n,i+s*o,r+s*a,s*.51,e[0]),ct(n,i+s*o,r+s*a,s*.38,e[3]);break;default:se(n,"crescent",i+s*.18,r,s,3.7,e[3],e[0],.22),se(n,"star",i+s*.33,r-s*.21,s*.36,0,e[4],e[0],.12)}}function Fm(n,e,t,i,r,s){for(let o of[-1,1]){let a=o*i*(.72+.33*je(11*r+o)),c=i*(.91+.44*Vt(r*10+o)),l=new Path2D;l.moveTo(-t,0),l.bezierCurveTo(-t*.69,a*3,-t*.31,-o*c*s,0,0),l.bezierCurveTo(-t*.32,-o*(c-i*.16)*s,-t*.69,a*2.19,-t,0);let u=n.createLinearGradient(-t,0,0,0);u.addColorStop(0,e[1]+"00"),u.addColorStop(.36,e[2]+"e6"),u.addColorStop(.85,e[3]),u.addColorStop(1,e[4]),n.fillStyle=u,n.fill(l)}}function x_(n,e,t,i,r){let s=ra[e.element||""]||e.id,o=1-(1-r)**3;for(let a=0;a<5;a++){let c=a*sa/5-.61+r*.88,l=i*(.24+.15*jt(a+3))*(1-.61*r),u=i*(.43+1.03*o),h=Vt(c)*u,d=je(c)*u;s==="fern"?Hn(n,t,h,d,l,c+r):s==="voltclaw"?se(n,"spark",h,d,l,c+xt*.5,t[3],t[0],.17):s==="brook"?se(n,"drop",h,d,l,c,t[3],t[1],.21):s==="ashdrift"?(ct(n,h,d,l,t[0]+"b5"),ct(n,h,d,l*.76,t[3])):s==="ember"?se(n,"blaze",h,d,l*1.4,c,t[3],t[1],.19):se(n,"crescent",h,d,l,c+.38,t[3],t[0],.2)}}function y_(n,e,t,i){let r=lt(i/.17),s=(2.13-r*1.28)*t;_c(n,e,0,0,t*(.55+r*.46),i*5);for(let o=0;o<6;o++){let a=o*xt/3-r*.75;se(n,"shard",Vt(a)*s,je(a)*s,t*(.14+.23*(1-r)),a,e[3],e[0],.19)}}function v_(n,e,t,i,r){for(let s=-1;s<=1;s++){let o=i*(s?.64:1),a=t*(s?.78:1),c=i*s*(1+.22*je(8*r)),l=n.createLinearGradient(-a,0,0,0);l.addColorStop(0,e[1]+"00"),l.addColorStop(.45,e[2]),l.addColorStop(1,e[4]),n.beginPath(),n.moveTo(-t,0),n.quadraticCurveTo(-a*.43,c*1.47+o*.87,0,c),n.quadraticCurveTo(-a*.43,c*1.47-o*.87,-t,0),n.fillStyle=l,n.fill(),se(n,"shard",-o*1.17-Math.abs(c),c,1.18*o,.02*s,e[3],e[0],.21),se(n,"shard",-o*.98-Math.abs(c),c,.79*o,.02*s,"#ffffff")}}function __(n,e,t){let i=oa((e.p-Yt)/.31);if(i>=1)return;let r=e.reduced?.36:lt(i*2.45),s=t*(e.reduced?1.11:.7+.84*r);n.save(),n.translate(e.target.x,e.target.y),n.globalAlpha*=1-lt((i-.38)/.62);for(let a=0;a<4;a++){let c=xt*.5*a+.08,l=c+xt*.5-.16;ct(n,0,0,s,"#8c380e",3.3,c,l),ct(n,0,0,s,"#fff28c",1.7,c,l),se(n,"star",Vt(c-.08)*s,je(c-.08)*s,t*.33,c+.12,"#ffec70","#7c2b18",.17)}let o=e.reduced?0:1-lt(i*2.46);if(o>0){let a=t*o*1.35;se(n,"star",0,0,a,.21,"#ffd34d","#792c1a",.054),se(n,"star",0,0,a*.72,.98,"#fff8a5"),se(n,"star",0,0,a*.8,.21,"#ffffff")}n.restore()}function M_(n,e,t,i,r){let{id:s,p:o,move:a}=e,c=bc(o),l=i*Hh(o),u=sr(l,(a==="ultimate"?15:12)*r)*(1-lt((o-Yt)/.088));if(u<.5)return;r=sr(r,u*.28);let h=a==="attack"||a==="mark";n.save(),n.globalAlpha*=1-lt((o-Yt)/.095),n.translate(l,0),sn(n,-r,0,r*2.16,t[2]);let d=ia(e.target.y-e.source.y,e.target.x-e.source.x);if(a==="attack")v_(n,t,u,r,c);else if(a==="mark"){Fm(n,t,u,r*1.21,c,2.78);for(let p=0;p<5;p++){let x=(jt(p)-c+1)%1;se(n,"star",-x*u,je(xt*x*2)*r*.68,r*.36*je(xt*x),p+c,t[4],t[1],.11)}n.save(),n.translate(-.81*r,0),n.rotate(-d),ct(n,0,0,r*1.09,t[0]+"cd"),_c(n,t,0,0,r*1.13,c*1.34),Oh(n,t,ra[e.element||""]||s,0,0,r*.78),n.restore()}else{let p=a==="ultimate";Fm(n,t,u,r*(p?1.44:1.18),c,p?3.57:2.32),s==="ember"||s==="duskfire"?Vm(n,t,u,r,o,s==="duskfire"):s==="brook"?d_(n,t,u,r,o):s==="fern"?p_(n,t,u,r,o):s==="voltclaw"||s==="nightbolt"?aa(n,t,u,r,o,s==="nightbolt"):s==="ashdrift"?vc(n,t,u,r,o):s==="cinderwing"?(p||vc(n,t,u,r*.92,o),g_(n,t,u,r*(p?1:.78),o)):(m_(n,t,u,r,o,s==="wraith"),s==="umbra"&&!p&&(n.save(),n.translate(-r,0),n.rotate(-ia(e.target.y-e.source.y,e.target.x-e.source.x)),Vh(n,t,0,0,r,o,!1),n.restore()))}if(a==="ultimate"&&o<Yt&&(n.save(),n.translate(-r*.94,0),n.rotate(s==="ember"?xt*.5:-d),n.globalAlpha*=1-lt((o-.5)/.07),zh(n,s,t,r*(.88+.42*lt(c*2)),c,!0),n.restore()),!h)for(let p=0;p<12;p++){let x=(jt(p)-c*1.23+2)%1,y=je(x*xt),m=-u*x,f=(p%2?-1:1)*r*(.97+jt(p+3)*1.18)*y;s==="brook"?Vi(n,t,m,f,y*r*.21):s==="fern"?Hn(n,t,m,f,y*r*.33,p+c*5):p%3?ct(n,m,f,y*r*.11,t[p%2+3]):se(n,"star",m,f,y*r*.33,p+c,t[4],t[1],.1)}n.restore()}function _c(n,e,t,i,r,s){ct(n,t,i,r,e[0],2.9),ct(n,t,i,r,e[3],1.55);for(let o=0;o<4;o++){let a=s+o*xt*.5;ct(n,t,i,r*.78,e[4],1.6,a+.16,a+1.41),se(n,"shard",t+Vt(a)*r,i+je(a)*r,r*.39,a,e[3],e[0],.19)}}function S_(n,e,t,i,r){let s=lt((e.p-.37)/.2);if(!s)return;let o=1-Hh(e.p),a=e.target.x+(e.source.x-e.target.x)*o,c=e.target.y+(e.source.y-e.target.y)*o,l=i.x-a,u=i.y-c,h=xc(l,u)*s;if(n.save(),n.translate(a+l*s,c+u*s),n.rotate(ia(u,l)),n.globalAlpha*=1-lt((e.p-Yt)/.12),e.id==="voltclaw"||e.id==="nightbolt")aa(n,t,h,r*.87*s,e.p,e.id==="nightbolt");else{let d=new Path2D;d.moveTo(-h,0),d.quadraticCurveTo(-h*.38,-r*1.42*s,0,0),kt(n,d,t[2]+"55",r*.87*s),kt(n,d,t[0],r*.37*s),kt(n,d,t[2],r*.22*s),e.id==="umbra"?Vh(n,t,0,0,r*.93*s,e.p,!1):e.id==="ashdrift"?vc(n,t,sr(h,r*5),sr(r*s,h*.22),e.p):se(n,"star",0,0,r*.81*s,.2,t[3],t[1],.21)}n.restore()}function T_(n,e,t,i,r){if(!(i<1)){n.save(),n.translate(t.x,t.y),n.scale(1,.59),sn(n,0,0,i*1.65,e[2]),ct(n,0,0,i,e[0]+"da"),ct(n,0,0,i,e[3],2);for(let s=0;s<3;s++){let o=s*sa/3+r*8;se(n,"crescent",Vt(o)*i*.76,je(o)*i*.76,i*.91,o,e[2],e[0],.064),se(n,"star",Vt(o)*i,je(o)*i,i*.26,o,e[4])}n.restore()}}function Hm(n,e,t,i){se(n,"shield",0,0,t,0,e[0]+"dc",e[0],.2),se(n,"shield",0,0,t,0,e[1]+"ac",e[3],.11),se(n,"shield",0,0,t*.78,0,e[0],e[2],.06);for(let r of[-1,1]){n.save(),n.scale(r,1);for(let s=0;s<3;s++)se(n,"thorn",t*(.92-s*.11),t*(s*.47-.43),t*i*(.66-s*.08),-.15+s*.24,e[2],e[0],.13);n.restore()}Hn(n,e,0,-t*.03,.66*t,-1.19)}function Gm(n,e,t,i){se(n,"crystal",0,0,t,i,e[2],e[0],.15),se(n,"crystal",0,0,t*.92,i,e[1],e[3],.065),se(n,"facet",0,0,t,i,e[4]),se(n,"shard",-t*.13,0,t*.7,i+1.61,e[3])}function na(n,e,t,i){se(n,"slash",0,0,t,i,e[2],e[0],.15),se(n,"slash",0,0,t,i,e[3],e[2],.09),se(n,"slash",0,0,t*.9,i,e[4])}function A_(n,e,t,i){let r=e.source,s=e.target,o=bc(e.p),a=r.x<s.x?-1:1;n.save(),n.globalAlpha*=1-lt((e.p-Yt)/.065);for(let c=6;c>=0;c--){let l=o-c*.055;if(l<0)continue;let u=1-l,h=u*u*r.x+2*l*u*(r.x+a*e.size*.25)+l*l*s.x,d=u*u*r.y+2*l*u*(s.y-e.size*.97)+l*l*s.y,p=i*(c===0?.92:.56-.079*c)*lt(o*5);p<.25||(c===0&&sn(n,h,d,i*2,t[2]),e.id==="brook"?Vi(n,t,h,d,p*.79):Hn(n,t,h,d,p,a*xt*(l-.42)))}n.restore()}function Bm(n,e,t,i,r){n.save(),n.globalAlpha*=lt((r-.16)/.22)*(1-lt((r-.55)/.29));for(let s=0;s<9;s++){let o=(jt(s)+r*2.6)%1,a=t.x+((s-4)*.74+.4-o)*i,c=t.y+(o-.88)*i*5.3,l=i*(.29+.15*jt(s+4))*je(o*xt);se(n,"drop",a,c,l,1.78,e[2],e[0],.16),se(n,"drop",a,c,l*.53,1.78,e[4])}n.restore()}function E_(n,e,t,i,r){let{id:s,p:o}=e;if(s==="nightveil"&&o<.42)return;let a=s==="nightveil"?lt((o-.42)/.15):Hh(o),c=i*a,l=sr(c,r*10)*(1-lt((o-Yt)/.08));if(!(l<.5)){if(r=sr(l*.31,r),n.save(),n.translate(c,0),n.globalAlpha*=1-lt((o-Yt)/.08),sn(n,-r,0,2*r,t[3]),s==="voltclaw"||s==="nightbolt"){for(let u of[-1,1])n.save(),n.translate(0,u*r*.69*je(a*xt)),aa(n,t,l,r*.74,o+.73*u,s==="nightbolt"),n.restore();s==="nightbolt"?na(n,t,1.38*r,.52):se(n,"spark",0,0,r*1.1,.68,t[3],t[0],.24)}else if(s==="cinderwing"||s==="nightveil"){let u=je(xt*a);for(let h of[-1,1]){let d=h*r*(1.65*u+.34),p=new Path2D;p.moveTo(-l,0),p.quadraticCurveTo(-l*.52,-d,d*.38,d),kt(n,p,t[0],r*.43),kt(n,p,t[2],r*.29),kt(n,p,t[3],r*.09),se(n,"crescent",0,d,1.23*r,-h*.29,t[2],t[0],.12),se(n,"crescent",0,d,r,-h*.29,t[4])}}else if(s==="ashdrift"){vc(n,t,l,r,o);for(let u=0;u<5;u++)Vi(n,t,-l*jt(u),r*(u%2?-1:1)*je(u+o*6),r*.21)}else if(s==="ember"||s==="duskfire"){Vm(n,t,l,r*.85,o,s==="duskfire");for(let u=0;u<7;u++){let h=jt(u),d=h*o*6+u*2.4,p=r*je(h*xt)*1.43;se(n,"blaze",-h*l,p*Vt(d),r*(.24+.22*h),.1*je(d),t[s==="ember"?3:1],t[s==="ember"?1:0],.26)}s==="duskfire"&&ct(n,-.79*r,0,r*.53,t[0])}else{for(let u of[-1,1]){let h=u*r*(1.36+.82*je(13*o)),d=new Path2D;d.moveTo(-l,0),d.bezierCurveTo(-l*.73,h*2,-l*.27,-h*2,0,0),kt(n,d,t[0]+"b0",.52*r),kt(n,d,t[2],.36*r),kt(n,d,t[3],.13*r),se(n,"star",-l*.72,u*r*1.22,r*.32,o,t[4])}if(s==="brook"){for(let u=0;u<8;u++)Vi(n,t,-jt(u)*l,r*(u%2?-1:1)*(.62+.82*je(o*13+u)),r*(.15+.16*jt(u+3)));Vi(n,t,-r*.52,0,r*.79)}else s==="fern"?(Hn(n,t,-l*.39,r*.63,r*.92,-.87),Hn(n,t,-l*.67,-r*.63,r*.92,.78),Hm(n,t,r*.73,1)):s==="wraith"?Gm(n,t,r,1.57):(se(n,"shard",0,0,r*1.28,0,t[2],t[0],.28),se(n,"shard",0,0,r*.84,0,t[4]))}n.restore()}}function Om(n,e,t,i,r,s,o){if(s<=0||s>=1)return;n.save(),n.translate(e.x,e.y);let a=t.x-e.x,c=t.y-e.y,l=lt(s);n.rotate(ia(c,a));let u=xc(a,c),h=u*l,d=(o?-1:1)*je(l*xt)*sr(u*.21,r*5);n.globalAlpha*=1-lt((s-.78)/.22);let p=new Path2D;p.moveTo(0,0),p.quadraticCurveTo(h*.57,d*1.6,h,d),kt(n,p,i[0]+"bf",.54*r),kt(n,p,i[2],.39*r),kt(n,p,i[3],.12*r),sn(n,h,d,r*1.78,i[2]),o?(se(n,"thorn",h,d,1.48*r,.58,i[3],i[0],.16),Hn(n,i,h-r*.77,d,r*.73,-.4)):(se(n,"shard",h,d,r*1.46,0,i[3],i[0],.22),se(n,"shard",h,d,r*.79,0,i[4])),n.restore()}function C_(n,e,t,i,r){let{id:s,reduced:o}=e,a=o?.25:r,c=lt(a*3.6);if(i*=o?.72:.88+c*.45,sn(n,0,0,i*1.7,t[2]),s==="brook"){for(let l=0;l<9;l++){let u=(jt(l)+a*1.4)%1,h=(l-4)*i*.37,d=i*(u*2.17-1.26);se(n,"drop",h,d,i*.28*je(u*xt),1.67,t[3],t[0])}se(n,"cross",0,-i*a*.36,i*.85,.04,t[2],t[0],.18),se(n,"cross",0,-i*a*.36,i*.63,.04,t[4])}else if(s==="fern")Hm(n,t,i,c);else if(s==="ember"||s==="duskfire"){let l=s==="duskfire",u=e.kindled?1.24:1,h=e.kindled?7:5;for(let d=0;d<h;d++){let p=d/(h-1)-.5,x=(.8+Vt(p*xt)*.55)*u,y=p*i*(l?3-2*c:1.74+c),m=i*(.82-c*x*.61+je(d+a*6)*.14),f=-xt*.5+p*.41*(l?-1:1);se(n,"blaze",y,m,x*i*.75,f,t[l?0:2],t[l?2:0],.11),se(n,"blaze",y,m+.1*i,x*i*.51,f,t[l?2:3]),se(n,"blaze",y,m+.18*i,x*i*.27,f,t[l?3:4])}l&&yc(n,t,i*(.47+.4*c),a*3)}else if(s==="voltclaw"){for(let l=0;l<4;l++)n.save(),n.rotate(l*xt*.5+.43*a),n.translate(i*.96,i*.96),aa(n,t,i*1.92,i*.26,a*.48+l,!1),n.restore();se(n,"spark",0,0,i*.83,0,t[2],t[0],.22),se(n,"spark",0,0,i*.65,0,t[4])}else if(s==="ashdrift"){for(let l=0;l<6;l++){let u=l*2.4+a*.66,h=i*(.44+.16*jt(l)),d=Vt(u)*i*.9,p=je(u)*i*.53-a*i*.55;Vi(n,t,d,p,h),se(n,"star",d+h*.46,p-h*.66,h*.45,u,t[3])}se(n,"drop",0,-i*.12,i*.74,xt*.5,t[3],t[0],.14),se(n,"drop",0,-i*.1,i*.41,xt*.5,t[4])}else if(s==="wraith")for(let l of[-1,1,0])n.save(),n.translate(i*l*.58,i*.12*l*l),n.rotate(l*.57),Gm(n,t,i*(l?.81:1.08),0),n.restore();else if(s==="umbra"){for(let l=0;l<3;l++){let u=l*sa/3+a*3;se(n,"crescent",i*.45*Vt(u),i*.45*je(u),i*.95,u+.61,t[2],t[0],.17),se(n,"crescent",i*.46*Vt(u),i*.46*je(u),i*.79,u+.61,t[3])}se(n,"shard",0,0,i*.82,xt*.5,t[3],t[0],.11)}else if(s==="nightveil")for(let l=0;l<3;l++)na(n,t,i*1.05,l*xt*.33+a);else na(n,t,i*1.42,-.11),na(n,t,i*1.42,1.46),s==="nightbolt"?se(n,"spark",0,0,i*.94,0,t[3],t[0],.15):se(n,"blaze",0,0,i*.63,-1.51,t[3],t[1],.13)}function zm(n,e,t,i,r,s=!1){let{move:o,id:a,p:c,reduced:l}=e,u=o==="ultimate"&&!s,h=oa((c-Yt)/(1-Yt)),d=1-(1-h)**3;if(n.save(),n.translate(i.x,i.y),n.globalAlpha*=1-lt((h-.31)/.69),e.dodged&&!s){if(!l)for(let m of[-1,1])se(n,"crescent",m*r*(.64+d),0,r*.9,m<0?xt:0,t[3],t[1]);n.restore();return}if(o==="signature"){if(C_(n,e,t,r,h),!l){let m=r*(1-lt(h*4.3));m>.5&&yc(n,t,m*.83,.34);for(let f=0;f<(s?4:8);f++){let w=f*2.4,v=r*(1-.83*h)*(.13+.13*jt(f+4)),g=r*(.37+d*(1.47+jt(f)*.74));se(n,f%2?"shard":"star",Vt(w)*g,je(w)*g,v,w,t[3],t[1],.18)}}n.restore();return}if(l){o==="mark"?(_c(n,t,0,0,r*.76,0),Oh(n,t,ra[e.element||""]||a,0,0,r*.49)):u?(zh(n,a,t,r*.59,.14),se(n,"star",0,0,r*.18,0,t[4])):o==="attack"?se(n,"slash",0,0,r*.81,-.21,t[3],t[0],.18):se(n,"star",0,0,r*.37,.24,t[3],t[0],.14),n.restore();return}let p=r*(.47+.7*d);if(u&&(n.save(),n.translate(0,r*d*.42),zh(n,a,t,p*.86*(1-.25*lt((h-.43)/.46)),h),n.restore()),!u&&o!=="attack"&&o!=="mark"&&x_(n,e,t,r,h),o==="mark")ct(n,0,0,r*(.69+d*.42),t[0]+"ab"),_c(n,t,0,0,r*(.69+d*.42),h*.78),Oh(n,t,ra[e.element||""]||a,0,0,r*.78);else if(o==="attack")for(let m=-1;m<=1;m++)na(n,t,r*(m?.97:1.34),-.07+m*.26);else if(u&&a==="umbra")ct(n,0,0,p*1.48,t[3],1.7*(1-h));else for(let m of[.05,xt+.05])ct(n,0,0,p*1.31,t[0]+"88",2.45*(1-h),m+h,m+h+1.93),ct(n,0,0,p*1.31,t[3],1.65*(1-h),m+h,m+h+1.93);for(let m=0;m<(s?4:u?14:8);m++){let f=m*2.39996,w=r*(.38+d*(1.27+jt(m*4)*.91)),v=r*(1-.87*h)*(.09+.089*jt(m)),g=Vt(f)*w,b=je(f)*w+h*h*r*.61;m%3===1?se(n,"star",g,b,v,f+h,t[4],t[1],.15):a==="fern"?Hn(n,t,g,b,v*1.12,f+h*3):a==="brook"?Vi(n,t,g,b,v*.66):a==="ashdrift"?ct(n,g,b,v*.81,t[2],v*.32):se(n,"shard",g,b,v*1.46,f,t[3],t[1],.17)}let x=r*(1-lt(h*2.41)),y=u&&a==="umbra"?.36:o==="mark"||o==="attack"?.46:.77;x>.5&&yc(n,t,x*y,-.31),n.restore()}function Wm(n,e){let{id:t,p:i,source:r,target:s,size:o,move:a,reduced:c,others:l}=e;if(!(i>0&&i<1&&o>0))return;let u=s.x-r.x,h=s.y-r.y,d=a==="signature",p=a==="ultimate",x=ra[e.element||""],y=d&&w_[t]||a==="mark"&&ss[x]||a==="skill"&&t==="cinderwing"&&ss.ashdrift||ss[t]||ss.ember,m=os(11,sr(o*.104,21))*(p?1.32:a==="skill"||d?1:a==="mark"?.8:.67);if(n.save(),n.lineJoin=n.lineCap="round",!c){if(d&&t==="nightveil"&&e.home){let f=lt((i-.12)/.14)*(1-lt((i-.33)/.17))+lt((i-.67)/.12)*(1-lt((i-.81)/.19));T_(n,y,e.home,m*2.55*f,i)}if(i<.31){let f=lt(i/.13)*(1-lt((i-.14)/.17));n.save(),n.translate(r.x,r.y),n.globalAlpha*=f,p&&y_(n,y,m,i),yc(n,y,m*.68*f,.25),n.restore()}if(d&&t==="brook"){Bm(n,y,s,m,i);for(let f of l)Bm(n,y,f,m*.85,i)}else if(i>.37&&i<Yt+.12)for(let f of l)S_(n,e,y,f,m*.68);if(i>.12&&i<Yt+.095&&(d&&e.self?A_(n,e,y,m):(n.save(),n.translate(r.x,r.y),n.rotate(ia(h,u)),e.dodged&&(n.globalAlpha*=1-lt((i-.34)/.23)),d?E_(n,e,y,xc(u,h),m):M_(n,e,y,xc(u,h),m),n.restore())),e.caster&&d&&t==="umbra"&&i>=Yt)for(let f of e.dodged?l:[s,...l])Om(n,f,e.caster,y,m*.83,(i-Yt)/.4,!1);if(e.caster&&e.reflections?.length)for(let f of e.reflections)Om(n,f,e.caster,ss.fern,m*.98,(i-Yt)/.19,!0)}if(i>=Yt){zm(n,e,y,s,m*1.47);for(let f of l)zm(n,e,y,f,m*.94,!0);if(e.critical&&!e.dodged&&__(n,e,m*(p?1.73:1.49)),e.shattered?.length&&!c){let f=oa((i-Yt)/.32);for(let w of e.shattered)for(let v=0;v<6;v++){let g=v*sa/6+.38,b=m*(.6+(1-(1-f)**3)*2);se(n,"shard",w.x+b*Vt(g),w.y+b*je(g)+f*f*m,m*.81*(1-f),g+f*2,"#adffff","#3255b2",.16)}}if(e.caster&&e.reflections?.length){n.save(),n.translate(e.caster.x,e.caster.y),n.globalAlpha*=1-lt((i-.76)/.19);for(let f of[-1,1])se(n,"thorn",-f*m*.35,m*.62,m*1.44,f<0?-1.58:0,ss.fern[3],ss.fern[0],.16);n.restore()}}n.restore()}var xt,je,Vt,sr,os,xc,ia,sa,Yt,oa,lt,jt,ss,f_,Bh,bc,ra,b_,zh,w_,Xm=Ze(()=>{Um();({PI:xt,sin:je,cos:Vt,min:sr,max:os,hypot:xc,atan2:ia}=Math),sa=xt*2,Yt=.57,oa=n=>sr(1,os(0,n)),lt=n=>(n=oa(n),n*n*(3-2*n)),jt=n=>(n+1)*.61803399%1,ss={ember:["#922340","#eb3419","#ff8c11","#ffe052","#fffbe1"],brook:["#153d9b","#067be3","#06d2f5","#83fff5","#f5fffe"],fern:["#114b45","#008143","#6dcd18","#cfff52","#ffffc8"],voltclaw:["#4c2868","#ce640f","#ffbc08","#ffef51","#fffdea"],ashdrift:["#463a60","#7a7092","#bbb0ce","#ffdac3","#fff4e7"],cinderwing:["#432546","#9b2536","#ff551f","#ffac3f","#ffefab"],duskfire:["#391433","#670849","#f42341","#ff773a","#ffdb89"],nightveil:["#162450","#2858aa","#2dcafa","#8fffff","#efffff"],wraith:["#221746","#6535b6","#bb92fa","#71fff0","#ebffff"],nightbolt:["#1e163e","#5330b1","#b559fc","#ffe353","#ffffca"],umbra:["#170b37","#571370","#c933a9","#ffd366","#fff7bf"]};f_={star:"M-1 0Q-.12 -.07 0 -1.45Q.11 -.12 1 0Q.12 .07 0 1.45Q-.11 .12 -1 0",drop:"M-1 0Q.7 -1.05 .95 0Q.69 1.05 -1 0",leaf:"M-1 0Q-.38 -1.1 1 0Q-.35 1.1 -1 0",vein:"M-1 0Q-.39 -.92 1 0Q.03 -.18 -1 0",slash:"M-1 -.85Q.32 -.15 .83 1Q.16 .21 -1 -.85",shield:"M0 -1.1 Q.45 -.75 .91 -.78 Q.98 .51 0 1.12 Q-.98 .51 -.91 -.78 Q-.45 -.75 0 -1.1",cross:"M-.32 -.89H.32V-.32H.89V.32H.32V.89H-.32V.32H-.89V-.32H-.32Z",spark:"M.46 -1.19L-.88 .24H-.21L-.48 1.14L.83 -.32H.17Z",crystal:"M0 -1.27L.51 -.39L.36 .54L0 .92L-.36 .54L-.51 -.39Z",facet:"M0 -1.27L.51 -.39L0 -.18L-.51 -.39Z",shard:"M-1 0L.28 -.34 1 0 .25 .32Z",blaze:"M.5 -.7Q-.32 -.94 -1 -.12Q-.75 -.22 -.52 -.14Q-.85 0 -.93 .36Q-.38 .12 0 .37Q.4 .62 1 .25Q.54 .35 .39 -.01Q.62 -.03 .82 -.32Q.56 -.18 .22 -.38Q.16 -.51 .5 -.7",crescent:"M-.18 -1C.92 -.72 .92 .72 -.18 1C.23 .68 .23 -.68 -.18 -1",crown:"M-.55 -.76L-.75 -1.38L-.27 -1.1L0 -1.73L.27 -1.1L.75 -1.38L.55 -.76Q0 -.97 -.55 -.76Z",feather:"M0 0C.44 -.22 .80 -.8 1 -.99Q.95 -.41 .60 -.19Q.75 -.24 .82 -.24Q.54 .18 0 0Z",thorn:"M0 0Q.8 -.26 .98 -.84Q.91 .28 0 0"},Bh={};bc=n=>oa((n-.12)/(Yt-.12));ra={Fire:"ember",Water:"brook",Nature:"fern",Electric:"voltclaw",Smoke:"ashdrift",Dark:"nightveil"};b_={stamp:se,halo:sn,circle:ct,leaf:Hn,bubble:Vi,eclipse:Vh,bolt:aa,seed:jt,ease:lt},{crest:zh}=Nm(b_);w_={brook:["#064e69","#048482","#1de8ba","#9affee","#f9ffff"],ashdrift:["#302352","#66428b","#9b5dc4","#c1fa83","#f5ffbf"],wraith:["#292664","#3255b2","#58cdff","#adffff","#ffffff"]}});function qm(n,e,t,i){let r=n.find(p=>p.delta<0&&!p.upkeep),s=p=>n.some(x=>x.label===p),o=i&&(s("Ward")||s("Veil")),a=i&&s("Dodge"),c=!!r&&r.label==="Reflect",l=!!r?.critical,u=r?Wn(1,-r.delta/e):0,h=r?(.26+Math.sqrt(u)*.96)*(t?1:.7)*(o?.6:l?1.25:1):0,d=!i&&(s("Thorns")||s("Ward")||s("Veil")||n.some(p=>p.delta>0));return{events:n,hit:r,guard:o,dodge:a,reflect:c,critical:l,force:h,help:d}}function Zm(n,e,t,i,r,s,o,a,c,l,u,h,d,p,x){let y=c==="attack",m=c==="ultimate",f=c==="mark",w=e.x-n.x,v=e.y-e.w*.39-(n.y-n.w*.39),g=bn(1,P_(w,v)),b=n.w,_=s&&!h,T=_?u<.17?u*.235/.17:u<.48?.235+(u-.17)*.39/.31:.625+(u-.48)*.375/.52:r,E=_?Gn(u,0,.135,.31):0,M=_?Gn(u,.135,y?.5:.38,.885):0,S=_?Gn(u,.67,.84,.99):0,A=_&&t==="nightveil"&&c==="signature",L=A?Gn(u,.15,.32,.48)+Gn(u,.65,.8,.98):0,P=A?Rr((u-.3)/.05)*(1-Rr((u-.78)/.05)):0,U=y?.44:m?.14:l?.07:f?.1:.25,z=M*(m?.156:l?.1:y?.055:f?.028:.07),D=M*Wn(b*U,g*(y?.235:.16))-Wn(g*.08,b*.05)*(E+S*.34)+P*g*.235,F=a.reflect?.71:.57,G=h?0:a.force*Gn(u,F,F+.085,.93),O=G-(h?0:.16*a.force*Gn(u,.765,.895,1)),N=h||!a.dodge?0:Gn(u,.36,.565,.88),$=h||!a.guard?0:Gn(u,.32,.53,.78),oe=h||!a.help?0:Gn(u,.52,.71,.96),de=o&&!h?Rr((u-.73)/.255):0,ie=.113*O+.07*de,Q=b*(1-de*.99)*(1-L*.999),j=n.x+w/g*(D-ie*b)-i*b*(N*.13+.023*O),pe=n.y+v/g*(D-ie*b),ae=(z-.027*E-.021*S+.079*G+.135*N-.024*$+.043*oe+.14*de+.4*L)*b,Me=Math.atan2(v,Math.abs(w)+1)*.15*M-.073*E+.05*S-.164*O+.058*$+.09*N-.065*oe+.68*de,_t=i*Me,B=9*E-12*M+18*N+8*G+5*$+11*de,nt=Q*((_?.51:.475)+bn(0,-Me)*.57),Fe=Q*(.43+bn(0,Me-.08)*.45),De=i===1?nt:Fe,Ae=i===1?Fe:nt,ft=Q*((t==="umbra"?.8:.75)+Math.abs(Me)*.3),Ee=Gi(j,De+2,x-Ae-2),qe=Gi(pe-ae,d+ft,p-Q*.16);return{gone:de,hidden:L,lift:n.y-qe,move:{id:t,x:Ee,y:qe,w:Q,dir:i,pose:_?"strike":"idle",p:T,tilt:_t,yaw:B,left:De,right:Ae,height:ft}}}function Qm(n,e,t,i,r,s,o,a){let{w:c,h:l,top:u,bottom:h}=n,d=s==="ultimate",p=s==="signature",x=Gn(r,.02,.45,.965),y=Gn(r,.57,.616,.82),m=d?.086:p?.049:s==="mark"?.019:.03,f=a?0:Wn(1.45,o.force),w=1+x*m+y*f*(o.critical?.049:d?.036:.018),v=c,g=0,b=l,_=0;for(let{move:k,a:D}of e){v=Wn(v,k.x-k.left,D.x-D.w*.425),g=bn(g,k.x+k.right,D.x+D.w*.425),b=Wn(b,k.y-k.height);let F=Math.abs(D.x-c/2)>n.dockWidth/2+17;_=bn(_,k.y+.08*k.w,Wn(h,D.y+.19*D.w+(F?14:33)))}let T=bn(1,Wn(w,(c-4)/bn(1,g-v),(h-u)/bn(1,_-b))),E=Rr((r-.21)/.36),M=t.x+(i.x-t.x)*E,S=(t.y-.4*t.w)*(1-E)+(i.y-.4*i.w)*E,A=y*f*(o.critical?3.4:d?2.8:1.65),L=(c/2-M)*(T-1)+R_(92*r)*A,P=(l/2-S)*(T-1)+L_(81*r)*A*.8,U=Gi(L,2-v+(c/2-v)*(T-1),c-2-g+(c/2-g)*(T-1)),z=Gi(P,u-b+(l/2-b)*(T-1),h-_+(l/2-_)*(T-1));return{scale:T,x:U,y:z,vignette:(d?.32:o.critical?.19:0)*x}}function I_(n,e,t){let{events:i,hit:r,critical:s,guard:o,reflect:a}=n,c=i.filter(_=>_.upkeep),l=-c.reduce((_,T)=>_+T.delta,0),u=i.reduce((_,T)=>_+bn(0,T.delta),0),h=i.find(_=>!_.upkeep&&["Thorns","Freeze","Poison","Cleanse","Shatter","Kindle","Detonate","Pierce","Stun","Immune","+1 focus","\u22121 focus"].includes(_.label))?.label,d=i.find(_=>["Dodge","Veil","Ward","Haze","Burn"].includes(_.label))?.label,p=u?"+"+u:r?"\u2212"+Math.abs(r.delta):l?"\u2212"+l:h||d;if(!p)return;let x=a&&u?"\u2212"+Math.abs(r.delta):"",y=r?.factor??1,m=y!==1&&!s?"\xD7"+y:"",f=e?a?"Reflect KO":"KO":a?"Reflect":o?"Guard":l&&!r&&!u?c[0].label:(r||u?h:"")||m,w=l&&(r||u)?"\u2212"+l:"",v=[s?"CRIT":"",f,x||w].filter(Boolean).join(" \xB7 "),g=e||a?Hi.coral:s?Hi.gold:u?Hi.green:y>1?Hi.gold:Hi.ice,b=s?Hi.gold:u?Hi.green:r||l?t?"#fff1ac":"#ffbea3":Hi.ice;return{title:v,value:p,color:g,ink:b,numeric:!!(r||l||u)}}function Ym(n,e,t,i,r,s,o){if(t<.57)return;let{scale:a,x:c,y:l}=o,{top:u,w:h,h:d,bottom:p}=s,x=i?.5:(t-.57)/.43,y=(w,v,g)=>v+(w-v-g)/a,{tall:m}=s,f=y(u+3,d/2,l);for(let w of e){let{a:v,reaction:g,primary:b,ko:_,move:T}=w;if(!g.events.length)continue;let E=I_(g,_,w.s!==r);if(!E)continue;let{title:M,value:S,color:A,ink:L,numeric:P}=E,U=v.w<100,z=i?1:1+.11*Gn(x,0,.145,.44),k=Gi(v.w*(b?.22:.18),U?16:20,b?34:28)*(P?1:.77)*(g.critical?1.12:1),D=Gi(k*.46,10,14),F=Wn(bn(60,v.w*.87),h*.3);n.save(),n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",n.font="900 "+D+"px system-ui,sans-serif";let G=M?Wn(F,n.measureText(M).width+12):0,O=M?D+6:0,N="900 "+k+"px system-ui,sans-serif";n.font=N;let $=bn(G,Wn(F,n.measureText(S).width))*.5*z+3,oe=y(3,h/2,c)+$,de=y(h-3,h/2,c)-$,ie=.14*Rr(x/.87),{reserve:Q}=w,j=m&&Q&&w.s===1,pe=!m&&Q&&p-u<430,ae=j?v.y+v.w*(.34-ie)+41+O+k*.45:v.y-v.w*((pe?.46:.97)+ie),me=Wn(y(p-8,d/2,l)-k/2,bn(ae,f+(O+k*.54)*z)),Me=Gi((me-ae)/bn(1,v.w*.29),0,1),_t=pe?Math.sign(h/2-v.x)*.585:!m&&!Q?T.dir*.055:j?0:-T.dir*(.035+Me*.16),B=Gi(v.x+_t*v.w,oe,de);if(n.translate(B,me),n.scale(z,z),n.globalAlpha=1-Rr((x-.78)/.22),n.lineWidth=bn(3.5,k*.16),n.strokeStyle=Hi.navy,n.strokeText(S,0,0,F),n.fillStyle=L,n.fillText(S,0,0,F),M){let nt=-k*.56-O/2;n.lineWidth=1.25,n.strokeStyle=A,n.fillStyle=Hi.navy,n.beginPath(),n.roundRect(-G/2,nt-O/2,G,O,6),n.fill(),n.stroke(),n.font="900 "+D+"px system-ui,sans-serif",n.fillStyle=A,n.fillText(M,0,nt,G-8)}n.restore()}}var bn,Wn,R_,L_,P_,Gi,Rr,Gn,Hi,Jm=Ze(()=>{({max:bn,min:Wn,sin:R_,cos:L_,hypot:P_}=Math),Gi=(n,e,t)=>bn(e,Wn(t,n)),Rr=n=>Gi(n,0,1)**2*(3-2*Gi(n,0,1)),Gn=(n,e,t,i)=>Rr((n-e)/(t-e))*(1-Rr((n-t)/(i-t)));Hi={gold:"#ffda63",green:"#98ffc1",ice:"#b8f6ff",coral:"#ffa483",navy:"#0b2442"}});function Gh(n){return document.getElementById(n)}async function jm(n,e){let t=Gh("floor"),i=Gh("magic"),r=document.getElementById("scene"),s=document.getElementById("field"),o=document.getElementById("sky"),a=t.getContext("2d"),c=i.getContext("2d"),l=new Image;l.src="../combat/ring.webp",await l.decode();let u=document.createElement("canvas");u.width=l.naturalWidth,u.height=l.naturalHeight;let h=u.getContext("2d");"filter"in h&&(h.filter="saturate(72%) brightness(.94)"),h.drawImage(l,0,0),h.globalCompositeOperation="source-atop",h.fillStyle="#223a721a",h.fillRect(0,0,u.width,u.height);let d=0,p=0,x=0,y=!1,m,f=0,w=0,v=1,g="",b=0,_,T=0;function E(){f=r.clientWidth,w=r.clientHeight,d=document.getElementById("top")?.getBoundingClientRect().bottom??0;let A=document.getElementById("dock")?.getBoundingClientRect();p=A?.top??w,x=A?.width??f,y=document.getElementById("board")?.dataset.axis==="tall",v=Km(devicePixelRatio||1,2,Math.sqrt(15e5/(f*w)));for(let L of[t,i])L.width=Math.round(f*v),L.height=Math.round(w*v),L.getContext("2d").setTransform(v,0,0,v,0,0);g=""}async function M(A){let L=++b,P=document.createElement("canvas");P.id="actors",P.setAttribute("aria-hidden","true");let U;if(A)U=await gc(P);else{try{U=km(P)}catch{return M(!0)}P.addEventListener("webglcontextlost",z=>{z.preventDefault(),L===b&&M(!0)})}if(L!==b){U.dispose();return}m?.dispose(),m=U,Gh("actors").replaceWith(P),document.body.dataset.mode=A?"sprites":"live",g="",e()}E(),await M(n);function S({slots:A,state:L,active:P,target:U,clock:z,low:k,cast:D,highlights:F}){let G=k?0:z,O=D?.beat,N=O?.actor,$=O?.side,oe=k?D?.p>=.57?.61:0:D?.p??0,de=O?.targetSide??1-$,ie=!!O&&de===$,Q={w:f,h:w,top:d,bottom:p,dockWidth:x,tall:y},j=[P,U,k,F?.flat().join(","),...A.flat().map(xe=>xe.x+","+xe.y+","+xe.w),...L.teams.flat().map(xe=>xe.hp)].join("/");if(O&&O===_&&oe===T&&j===g)return;let pe=!!O||!!_||j!==g;g=j,_=O,T=oe,pe&&a.clearRect(0,0,f,w);let ae=[];for(let xe=0;xe<2;xe++)for(let Ve=0;Ve<3;Ve++){let I=L.teams[xe][Ve];if(!I.hp)continue;let C=A[xe][Ve],Z=!!O&&xe===$&&Ve===N,ee=!!O&&xe===de&&Ve===O.target,ne=O?.events.filter(Le=>Le.side===xe&&Le.index===Ve)??[],K=qm(ne,I.max,ee,xe!==$),Se=!!O&&!O.after.teams[xe][Ve].hp,ce=A[1-xe][xe===0?U:P],Re=k?ce:Z&&(!ie||Ve!==O.target)?A[de][O.target]:O&&xe!==$?A[$][N]:ce,Ie=Re.x>C.x+10?1:Re.x<C.x-10||xe?-1:1,ue=(G/3+.17*Ve+.32*xe)%1,ye=Zm(C,Re,I.id,Ie,ue,Z,Se,K,O?.move,ie,oe,k,d,p,f),He=ye.gone>.38||ye.hidden>.62?null:F?.[xe]?.[Ve]??null;ae.push({s:xe,i:Ve,move:{...ye.move,highlight:He},a:C,acting:Z,dir:Ie,gone:ye.gone,lift:ye.lift,reaction:K,ko:Se,primary:ee,reserve:A[xe].some(Le=>Le.w>C.w)})}let me=ae.find(xe=>xe.primary),Me=me&&!k?Qm(Q,ae,A[$][N],me.a,oe,O.move,me.reaction,ie):{scale:1,x:0,y:0,vignette:0},_t=me&&!k?"translate("+Me.x+"px,"+Me.y+"px) scale("+Me.scale+")":"";if((_t||r.style.transform)&&(r.style.transform=_t,s&&(s.style.transform=_t),o&&(o.style.boxShadow=Me.vignette?"inset 0 0 "+Km(f,w)*.35+"px rgba(10,21,71,"+Me.vignette+")":"")),ae.sort((xe,Ve)=>Number(xe.acting)-Number(Ve.acting)||xe.a.y-Ve.a.y),pe)for(let{a:xe,s:Ve,i:I,gone:C,dir:Z,lift:ee,move:ne}of ae){let K=!O&&I===(Ve?U:P)&&ne.highlight,Se=xe.w*.973;a.save(),a.translate(xe.x,xe.y),a.scale(Z,1),a.globalAlpha=1-C,a.drawImage(u,-Se*.5,-Se*.268,Se,Se*.75),K&&(a.strokeStyle=K,a.lineWidth=$m(1.4,Se*.013),a.globalAlpha*=.82,a.beginPath(),a.ellipse(0,0,Se*.446,Se*.215,0,0,k_*2),a.stroke()),a.translate(.012*Se+Z*(ne.x-xe.x)*.38,0),a.scale(Se*.39,Se*.091);let ce=a.createRadialGradient(0,0,0,0,0,1);ce.addColorStop(0,"#0c1945bf"),ce.addColorStop(.55,"#122c606e"),ce.addColorStop(1,"#09143200"),a.globalAlpha*=$m(.24,1-4*ee/Se),a.fillStyle=ce,a.fillRect(-1,-1,2,2),a.restore()}let B;try{B=m.render(f,w,v,ae.map(xe=>xe.move))}catch(xe){if(document.body.dataset.mode!=="live")throw xe;r.dataset.recovering||(r.dataset.recovering="yes",M(!0).finally(()=>delete r.dataset.recovering));return}if(c.clearRect(0,0,f,w),!O)return;let nt=ae.map(({move:xe})=>({x:xe.x,y:xe.y-xe.w*.4})),Fe=ae.findIndex(xe=>xe.acting),De=ae.findIndex(xe=>xe.s===de&&xe.i===O.target),Ae=nt.filter((xe,Ve)=>ae[Ve].s===de&&Ve!==De&&O.events.some(I=>I.side===de&&I.index===ae[Ve].i&&!I.upkeep&&(ie?I.delta>0||I.label==="Cleanse":I.delta<0||I.label==="Haze"||I.label==="Poison"))),ft=!ie&&O.events.some(xe=>xe.side===de&&xe.index===O.target&&xe.label==="Dodge"),Ee=O.events.some(xe=>xe.label==="Reflect"&&xe.delta<0)?nt.filter((xe,Ve)=>ae[Ve].s!==$&&L.teams[1-$][ae[Ve].i].thorns&&O.events.some(I=>I.side!==$&&I.index===ae[Ve].i&&I.delta<0&&!I.upkeep)):[],qe=nt.filter((xe,Ve)=>O.events.some(I=>I.label==="Shatter"&&I.side===ae[Ve].s&&I.index===ae[Ve].i));Fe>=0&&De>=0&&Wm(c,{id:ae[Fe].move.id,move:O.move,p:oe,source:B[Fe],target:ft?{x:ae[De].a.x,y:ae[De].a.y-ae[De].a.w*.4}:nt[De],critical:!!O.critical,element:O.element??qt(ae[Fe].move.id).moves[O.move].element,caster:nt[Fe],self:Fe===De,home:{x:ae[Fe].a.x,y:ae[Fe].a.y-ae[Fe].a.w*.4},reflections:Ee,shattered:qe,kindled:O.events.some(xe=>xe.label==="Kindle"||xe.label==="Detonate"),dodged:ft,others:Ae,size:ae[De].a.w,reduced:k}),Ym(c,ae,oe,k,$,Q,Me)}return{draw:S,resize:E,renderer:M}}var $m,Km,k_,e0=Ze(()=>{Uh();Xm();vo();Jm();({max:$m,min:Km,PI:k_}=Math)});function D_(n){let e=n.match;return e&&typeof e.id=="string"&&typeof n.token=="string"&&!!n.token&&typeof n.mute=="boolean"&&Number.isInteger(e.arena)&&ci[e.arena]&&t0(n.team)&&t0(e.foes)&&(!e.hero||Yn.includes(e.hero)&&n.team.includes(e.hero))&&(!n.crest||Yn.includes(n.crest))&&Array.isArray(e.goals)&&e.goals.length===2&&[e.name,e.hint,...e.goals].every(t=>typeof t=="string")}function n0(n){let e;Xn("board").inert=!0,window.addEventListener("message",t=>{if(t.origin!==location.origin||t.source!==parent)return;let i=t.data;if(i?.type==="sky-start"&&!e&&D_(i)){let r=N_(i);e=r.receipt,Xn("board").inert=!1,n(r)}else i?.type==="sky-receipt"&&e?.(i)}),parent.postMessage({type:"sky-ready",version:1},location.origin)}function N_({team:n,mute:e,match:t,token:i,crest:r}){let s=(w,v={})=>{parent.postMessage({type:w,token:i,...v},location.origin)},o=()=>{s("sky-exit")},a=t.hero,c=a?Ke[a].name+" must join and take a turn.":"";document.body.dataset.league="true",document.title=t.name+" \xB7 Sky League",Xn("board").setAttribute("aria-label",document.title),Xn("squad").setAttribute("aria-label","Choose squad and inspect goals"),Xn("arenas").hidden=!0,document.querySelector("#editor .filter").hidden=!0,document.querySelector("#settings small").textContent="SKY LEAGUE";let l=document.createElement("section");l.className="leagueGoals";let u=document.createElement("strong");if(u.textContent=t.name,l.append(u),a){let w=document.createElement("b");w.textContent=c,l.append(w)}for(let w of t.goals){let v=document.createElement("p");v.textContent=w,l.append(v)}let h=document.createElement("p");h.className="leagueHint",h.textContent=t.hint,l.append(h),Xn("arenas").after(l.cloneNode(!0)),Xn("help").replaceWith(l);let d=document.createElement("button");d.id="leagueExit",d.textContent="Sky League";let p=document.createElement("div");p.className="row leagueNav",Xn("log").before(p),p.append(Xn("log"),d);let x=document.createElement("button");x.id="leagueReturn",x.className="gold",x.textContent="Sky League",Xn("advance").after(x),x.onclick=d.onclick=o;let y=r?'<span id="leagueCrest" data-crest="'+r+'" title="'+Ke[r].name+' crest">'+gs(r)+"</span>":"";r&&Xn("info").setAttribute("aria-label","Inspect battle \xB7 "+Ke[r].name+" crest");let m=!1;function f(w){if(!m||w.token!==i||!Array.isArray(w.stars)||w.stars.length!==3||![...w.stars].every(g=>typeof g=="boolean")||typeof w.message!="string")return;m=!1;let v=Xn("leagueStars");v.textContent=w.stars.map(g=>g?"\u2605":"\u2606").join(""),v.setAttribute("aria-label",w.stars.filter(Boolean).length+" of 3 stars"),Xn("leagueMessage").textContent=w.message}return{match:t,team:n,mute:e,hero:a,needed:c,crestMark:y,receipt:f,exit:o,settings:(w,v)=>s("sky-settings",{team:w,mute:v}),begin:()=>{m=!1,s("sky-begin")},finish:(w,v)=>{m=!0,document.querySelector("#score .best").insertAdjacentHTML("afterbegin",'<div id="leagueReceipt" role="status"><span id="leagueStars" role="img"></span><span id="leagueMessage">Checking goals\u2026</span></div>'),document.querySelector("#score .ceremony small").textContent=t.name.toUpperCase()+" \xB7 "+v.length+" TURNS",s("sky-result",{team:w,moves:v})}}}var Xn,t0,as,i0=Ze(()=>{ps();vo();jc();Xn=n=>document.getElementById(n),t0=n=>Array.isArray(n)&&n.length===3&&new Set(n).size===3&&[...n].every(e=>Yn.includes(e));as=location.hash==="#sky"&&parent!==self&&location.origin!=="null"});function Wh(n,e){return e?.31:n==="ultimate"?1.52:n==="attack"?.82:1.08}function r0(n,e,t,i){let r=Wh(n.beat.move,i),s=n.p*r+e*t;if(!n.hit&&s>=.57*r)return n.hit=!0,n.p=i||n.soft?Math.min(1,s/r):.61,n.hold=i||n.soft?0:n.beat.critical?.096:n.ko?.082:n.beat.move==="ultimate"?.072:.032,!0;let o=i?0:Math.min(n.hold||0,e*t);return n.hold=i?0:Math.max(0,(n.hold||0)-o),n.p=Math.min(1,(s-o)/r),!1}var Xh=Ze(()=>{});function s0(n,e){let t=n.map(r=>({id:r,dealt:0,healed:0,saved:0,assists:0,criticals:0,points:0})),i=r=>t.find(s=>s.id===r);for(let r of e)for(let s of r.beats){let o=s.side===0?t[s.actor]:null;if(o){if(s.critical){o.criticals++;let a=i(s.setupBy);a&&a!==o&&a.assists++}s.interrupted&&o.assists++}for(let a of s.events){if(a.side===1&&a.delta<0){let c=a.upkeep||a.label==="Reflect"?i(a.source):o;c&&(c.dealt-=a.delta)}if(a.side===0&&(a.delta>0&&o&&(o.healed+=a.delta),a.saved)){let c=i(a.source);c&&(c.saved+=a.saved)}}}for(let r of t)r.points=r.dealt+r.healed+r.saved+12*r.assists;return t.sort((r,s)=>s.points-r.points)}var o0=Ze(()=>{});function a0(){let n=document.createElement("canvas"),e=new Image;return e.src="../combat/ring.webp",Promise.all([gc(n),e.decode().catch(()=>{})]).then(([t])=>({layer:n,stone:e,sprites:t})).catch(()=>null)}function l0(n,e,t,i,r){let s=n.getContext("2d"),o=420,a=172,c=2;n.width=o*c,n.height=a*c,s.scale(c,c);let l,u,h,d=!1,p=0,x=0,y=0;function m(v,g,b){s.beginPath();for(let _=0;_<8;_++){let T=_*Math.PI/4,E=_%2?b*.32:b;s.lineTo(v+Math.sin(T)*E,g+Math.cos(T)*E*1.22)}s.closePath(),s.fill()}function f(v){s.clearRect(0,0,o,a),s.save(),s.translate(210,91),s.scale(1,.46);let g=s.createRadialGradient(0,0,6,0,0,173);if(g.addColorStop(0,t?"#fffad8":"#d0ecff"),g.addColorStop(.39,t?"#ffd477c2":"#95c1ff99"),g.addColorStop(1,"#227fff00"),s.fillStyle=g,s.fillRect(-175,-175,350,350),s.restore(),t){s.save(),s.translate(210,100),s.rotate(v*.085);let _=s.createRadialGradient(0,0,25,0,0,198);_.addColorStop(0,"#fffbdc59"),_.addColorStop(1,"#ffffde00"),s.fillStyle=_;for(let E=0;E<16;E++)s.rotate(Math.PI/8),s.beginPath(),s.moveTo(0,0),s.lineTo(226,-12),s.lineTo(226,19),s.fill();s.restore();let T=s.createLinearGradient(0,0,0,34);T.addColorStop(0,"#fff"),T.addColorStop(1,"#fff0"),s.globalCompositeOperation="destination-out",s.fillStyle=T,s.fillRect(0,0,o,34),s.globalCompositeOperation="source-over"}let b=[1,2,0].map(_=>{let T=!_,E=T?210:_===1?68:352,M=T?145:117,S=T?168:115,A=v-(T?.24:_===1?0:.47),L=Math.max(0,Math.min(1,A/.63)),P=t?Math.sin(L*Math.PI)*(T?16:10):0,U=S*1.26;u.naturalWidth&&s.drawImage(u,E-U*.5,M-U*.268,U,U*.75),s.fillStyle="#0e254c55",s.beginPath(),s.ellipse(E,M,S*.29-P*.36,6,0,0,Math.PI*2),s.fill();let z=t&&T&&A>0&&A<1.09;return{id:e[_],dir:_===2?-1:1,x:E,y:M-P,w:S,pose:z?"strike":"idle",p:z?A/1.09:(v/3.1+.21*_)%1,tilt:t?-P*.006*(_===2?-1:1):0,highlight:T&&t?"#ffdf75":null}});if(h?.render(o,a,c,b),h&&s.drawImage(l,0,0,o,a),!!t)for(let _=0;_<36;_++){let T=(_*137.51+21+8*Math.sin(v*2+_))%o,E=(_*61+v*(15+_%6*4))%a;if(E>37&&E<137&&Math.abs(T-210)<65)continue;let M=Math.sin(v*4+_)*.4+.65;s.fillStyle=_%3?"#ffe692":"#ffffec",m(T,E,(2+_%4)*M)}}function w(v){if(d)return;!(document.hidden||document.querySelector("dialog[open]:not(#result)"))&&(!x||v-x>=40)&&(x&&(y+=Math.min(.08,(v-x)/1e3)),x=v,f(i()?2:y)),i()||(p=requestAnimationFrame(w))}return r.then(v=>{if(d){v?.sprites.dispose();return}if(!v)throw Error("Portrait fallback");l=v.layer,u=v.stone,h=v.sprites,f(i()?2:0),n.dataset.ready="true",i()||(p=requestAnimationFrame(w))}).catch(()=>{d||(n.hidden=!0,n.insertAdjacentHTML("afterend",'<div class="endteam">'+[1,0,2].map(v=>'<img src="../bloodline/'+e[v]+'.webp" alt="">').join("")+"</div>"))}),()=>{d=!0,cancelAnimationFrame(p),h?.dispose(),h=void 0}}var c0=Ze(()=>{Uh()});function h0(){let n,e,t,i,r=-1;function s(a){try{if(!a){let l=e;if(e=void 0,l&&n){let u=n;l.gain.setTargetAtTime(0,u.currentTime,.003),setTimeout(()=>{l.disconnect(),!e&&u.state==="running"&&u.suspend&&u.suspend().catch(()=>{})},22)}return}let c=window.AudioContext||window.webkitAudioContext;if(!c)return;if(!n||n.state==="closed"){n=new c,e=void 0,i=void 0,r=-1,t=n.createBuffer(1,Math.ceil(1.1*n.sampleRate),n.sampleRate);let l=t.getChannelData(0);for(let u=0;u<l.length;u++)l[u]=2*Math.random()-1}i||(i=n.createDynamicsCompressor(),i.threshold.value=-14,i.knee.value=9,i.ratio.value=7,i.attack.value=.002,i.release.value=.09,i.connect(n.destination)),e||(e=n.createGain(),e.gain.value=.54,e.connect(i)),n.state!=="running"&&n.resume().catch(()=>{})}catch{e=void 0}}function o(a,c="ember",l="attack",u=1,h=!1){if(!e||!n||n.state!=="running"||!t)return;let d=n,p=e,x=t,y=d.currentTime,[m,f,w]=u0[c]??u0.ember,v=a==="cast",g=l==="ultimate",b=l==="signature",_=v?.57*Wh(l,h)/u:a==="tap"||a==="victory"||a==="defeat"?1:(h?.48:1)*(u===2?.62:1);function T(M,S,A,L,P,U=0,z=.006){let k=y+U*_,D=L*_,F=k+D,G=d.createGain();G.gain.setValueAtTime(0,k),G.gain.linearRampToValueAtTime(P,k+Math.min(D*.8,Math.max(.002,z*_))),G.gain.exponentialRampToValueAtTime(P*.002,F),G.connect(p);let O=N=>{N.setValueAtTime(S,k),N.exponentialRampToValueAtTime(A,k+D*.68)};if(M==="air"){let N=d.createBufferSource(),$=d.createBiquadFilter();$.type="bandpass",$.Q.value=.84,O($.frequency),N.buffer=x,N.connect($).connect(G),N.start(k,Math.random()*.1),N.stop(F)}else{let N=d.createOscillator();N.type=M,O(N.frequency),N.connect(G),N.start(k),N.stop(F)}}function E(M,S=0,A=.105,L=.36){T("sine",M*1.008,M,L,A,S),T("sine",M*2.015,M*2,L*.49,A*.26,S)}try{let A=function(L,P,U,z,k,D=0,F=.02){T(L,P,U,z*S,k,M+D*S,F*S)};switch(a){case"tap":if(y-r<.05)return;r=y,T("sine",590,860,.078,.115);return;case"combo":E(880,.055),E(1175,.126,.092,.36);return;case"ko":T("triangle",294,73,.33,.16,.065),T("air",870,170,.32,.38,.08),E(147,.195,.124,.31);return;case"victory":E(m,0,.142,.42),E(f,.115,.134,.4),E(w,.183,.136,.46),T("triangle",m*.5,m*.5,.59,.113,.29,.045),E(m,.3,.105,.55),E(m*1.5,.41,.117,.52),E(m*2,.55,.121,.62),T("air",1e3,3e3,.35,.106,.29,.105);return;case"defeat":[330,294,220,147].forEach((L,P)=>T("triangle",L,L*.99,.48,.115,.135*P,.027));return;case"dodge":T("air",660,3300,.21,.53,0,.055),T("sine",1020,368,.16,.077,.031,.018),T("air",2710,390,.26,.37,.082,.012);return;case"guard":if(c==="fern"&&b){for(let L of[0,1])T("triangle",m*2.5,m,.146,.19,.061*L),T("air",950,410,.113,.56,.061*L);E(m*2,.115,.143,.38)}else T("triangle",310,121,.13,.215),T("air",3360,800,.092,.441),E(730,.013,.126,.35),T("sine",1387,1380,.28,.056,.019);return;case"heal":T("air",510,1690,.36,.26,0,.056),[1,1.25,1.5,2].forEach((L,P)=>E(m*L,.057*P,.114,.41));return}if(v){if(l==="attack"){T("triangle",m*.78,m*.54,.37,.099,.02,.12),T("air",650,3280,.63,.55,.31,.26);return}if(l==="mark"){T("sine",m*.69,m*1.55,.83,.125,.03,.32),T("air",485,1850,.63,.31,.29,.18),E(f,.52,.08,.4);return}g?(T("triangle",m*.42,m,.88,.153,0,.56),T("air",280,2860,.91,.31,0,.67),E(m,0,.111,.51),E(f,.195,.1,.48),E(w,.34,.094,.47)):b&&(E(m,0,.114,.41),E(f,.15,.085,.33))}else{if(l==="mark"&&a!=="critical"){T("triangle",294,134,.129,.154),T("air",2110,640,.16,.29),E(m*1.5,.025,.137,.34);return}let L=g||a==="critical";if(T("sine",L?196:258,L?52:76,L?.36:.21,L?.306:.245,0,.004),T("triangle",440,108,.089,.12),T("air",2190,380,.155,.39),a==="critical"&&(T("air",3490,760,.094,.32,.036),E(988,.032,.092,.24),E(1480,.088,.061,.25)),l==="attack"||l==="mark"){T("sine",m*1.5,m*.92,.13,.092,.024);return}}let M=v?g?.41:b?.21:0:.018,S=v?.95-M:g?.52:b?.42:.35;switch(c){case"ember":A("air",v?430:2150,v?2160:240,1,.65,0,v?.56:.054),A("triangle",m,v?m*1.75:m*.48,.82,.113,.04,.14);for(let L of[0,.24,.37,.71])A("air",2700,890,.145,.31,L);b&&A("triangle",m*1.5,v?m*2:94,.94,.13,.06,.27);break;case"brook":A("air",480,2140,1,.31,0,.32);for(let L=0;L<3;L++)A("sine",m*(.58+L*.185),m*(1.56+L*.24),.38,.137,L*.26,.052);(b||g)&&A("sine",m*2,m*2,.49,.089,.51);break;case"fern":[1,1.5,2].forEach((L,P)=>{A("triangle",m*L*1.4,m*L,.45,.16,.25*P),A("air",880,300,.26,.52,.25*P)});break;case"voltclaw":case"nightbolt":{let L=c==="voltclaw",P=L?[0,.24,.52]:[0,.38];for(let U of P)A("triangle",m*(v?1.3:2),m*.42,.23,.14,U),A("air",3560,790,.18,.42,U);L||A("sine",m*.55,m*.21,1,.164,0,.13),(b||g)&&A("air",3900,540,.25,.43,.72);break}case"cinderwing":for(let L=0;L<3;L++)A("air",v?730:2350,v?3100:310,.47,.45,L*.26,v?.19:.04),A("triangle",m*(1+L*.18),m*.36,.35,.148,L*.26);break;case"duskfire":A("air",v?580:1510,v?1360:220,1,.56,0,v?.58:.055),A("sine",m*1.5,m*.54,.94,.148,.02,.15),A("triangle",v?84:170,v?245:58,.82,.179,.16,.17);break;case"ashdrift":if(A("air",v?470:1810,v?1530:390,1,.58,0,v?.54:.22),A("sine",m*1.5,m*.68,.93,.099,.04,.28),b)for(let L=0;L<4;L++)A("sine",m*(1+L*.13),m*(1.72+L*.26),.26,.118,L*.216);break;case"wraith":A("air",v?680:3600,v?2600:970,1,.38,0,v?.53:.088),b?[1,1.5,2,3].forEach((L,P)=>E(m*L,M+S*.165*P,.094,S*.5)):(A("sine",m*.99,m*1.51,.82,.1,0,.26),A("sine",m*1.01,m*1.49,.81,.094,.07,.24));break;case"nightveil":A("air",v?1800:3150,v?155:420,.91,.55,0,v?.36:.092),A("sine",v?m:m*3,m*.45,.85,.172),A("sine",m*1.014,m*1.5,.74,.085,.24,.23),b&&A("air",515,2700,.36,.34,.63,.16);break;case"umbra":A("air",v?1240:390,v?270:2210,.94,.48,0,.28);for(let L of[1,1.5,2])A("triangle",m*L*(v?2:.67),m*L*(v?1:2),.84,.096,.071*L,.22);g&&!v&&[4,3,2,1].forEach((L,P)=>E(L*m,P*.056,.092,.4));break}}catch{}}return{enable:s,play:o}}var u0,f0=Ze(()=>{Xh();u0={ember:[294,440,587],brook:[440,494,659],fern:[196,294,247],voltclaw:[587,880,740],ashdrift:[330,294,440],cinderwing:[392,494,784],duskfire:[220,165,330],nightveil:[247,370,294],wraith:[370,659,494],nightbolt:[494,370,740],umbra:[147,294,220]}});function d0(){let n=[],e=2;return{reset(){n.length=0,e=2},add(t){return!Number.isFinite(t)||t<=0?!1:e>0?(e--,!1):(n.push(t),n.length>16&&n.shift(),n.length>=6&&n.slice(-6).every(i=>i>=500)?!0:n.length===16&&n.filter(i=>i>=160).length>=12&&n.reduce((i,r)=>i+r,0)>=2500)}}}var p0=Ze(()=>{});function la(n,e){return n.teams.map((t,i)=>t.map((r,s)=>{let o=e.events.filter(f=>!f.upkeep&&f.side===i&&f.index===s),a=o.find(f=>f.delta<0&&f.factor!==void 0),c=-o.reduce((f,w)=>f+Math.min(0,w.delta),0)||0,l=o.reduce((f,w)=>f+Math.max(0,w.delta),0),u=i!==e.side,h=e.targetSide===i&&e.target===s,d=o.find(f=>f.blocked)?.blocked,p=o.some(f=>f.label==="Dodge")&&u,x=(u?U_:F_).find(f=>o.some(w=>w.label===f)),y=p?"Dodge":d?"No "+d:x||"";return{role:d&&!c&&!p?"blocked":u?h?"primary":c||y?"secondary":"none":h||l||y?"support":"none",main:h,critical:!!a?.critical,status:y,loss:c,gain:l,hp:r.hp-c+l,factor:a?.factor??null}}))}function m0(n,e,t){let i=yo(n,e,t);return n.teams[i].map((r,s)=>{let o=ms(n,{actor:e,move:t,target:s});if(!o)return{plan:null,option:{role:r.hp?"blocked":"none",main:!1,status:"Immune",loss:0,gain:0,hp:r.hp,factor:null}};let a=la(n,o.beats[0]);return{plan:o,rows:a,option:{...a[i][s],role:"option"}}})}var U_,F_,g0=Ze(()=>{vo();U_=["Stun","Poison","Freeze","Haze","Shatter","Pierce","Kindle","Detonate","\u22121 focus"],F_=["Thorns","Ward","Veil","Cleanse","Dodge","+1 focus","Reflect"]});var tb=X0(()=>{ps();Af();vo();Bf();jc();e0();i0();Xh();o0();c0();f0();p0();g0();Zc();var Ne=n=>document.getElementById(n),S0=n=>Ne(n),Si=n=>Ne(n),Mn=(n,e)=>Ne(n).innerHTML=e,ht=(n,e)=>Ne(n).textContent=e,us=(n,e)=>n.setAttribute("aria-pressed",String(e)),Cc=(n,e)=>n.setAttribute("aria-label",e),ca=n=>'<span class="face" style="background-size:'+100*Ti.length+"% 100%;background-position:"+100*Ti.indexOf(n)/(Ti.length-1)+'% center"></span>',Pn=h0(),Rc=d0(),nf=!0,io=!1,Qh=!1,tt,w0=as?"windfarers-sky-prefs-v1":"windfarers-arena-v1",T0=n=>{try{return localStorage.getItem(n)}catch{return null}},A0=()=>new Set(wf(T0("windfarers-bloodline-v2")).roster.map(n=>n.species)),wc=matchMedia("(prefers-reduced-motion:reduce)"),Tc=new URLSearchParams(location.search),O_=["ember","brook","voltclaw"],oo={storm:{name:"Storm",team:["brook","voltclaw","ember"],hint:"Mark a rival with Reedwing. Tap Voltclaw and cast Shock on the same rival for a critical hit."},venom:{name:"Venom",team:["ashdrift","duskfire","cinderwing"],hint:"Use Venom, then Duskfire\u2019s Burst on the poisoned rival."},frost:{name:"Shatter",team:["wraith","ember","nightbolt"],hint:"Freeze a rival, then break the ice with Embertail\u2019s Skill."},guard:{name:"Guard",team:["fern","brook","voltclaw"],hint:"Drag Thorns to the ally facing the counter. Follow up with Rain or Stun."}},an=[...O_],wn=0,ai=1,Sn=!0,Jt=wc.matches,ao=!1;try{let n=JSON.parse(T0(w0)??"{}");_a(n.squad,n.arena),Array.isArray(n.squad)&&(an=[...n.squad]),wn=n.arena??0,ai=n.speed===2?2:1,Sn=n.mute!==!1,Jt=wc.matches||n.low===!0,ao=n.sprites===!0}catch{}var qh=Tc.get("team");!as&&qh&&Object.hasOwn(oo,qh)&&(an=[...oo[qh].team]);var Mc=Tc.get("species");!as&&Mc&&Yn.includes(Mc)&&(an=[Mc,...an.filter(n=>n!==Mc)].slice(0,3));!as&&["0","1","2"].includes(Tc.get("arena"))&&(wn=Number(Tc.get("arena")));var Bt=document.body.dataset,rf=()=>Bt.motion=Jt?"low":"full";rf();var Ue=_a(an,wn),Oe={actor:0,target:0,move:"attack"},or,lr,Ct,Yh,x0=0,Jh=0,Rn=0,Ln=null,vt=null,lo=[],y0=0,fa=[[],[]],Ac=[],cr=()=>!!document.querySelector("dialog[open]"),co=()=>Bt.phase==="ready"&&!cr(),ar=()=>Ue.teams[0][Oe.actor],ua=n=>yo(Ue,Oe.actor,n),Lr=0;function ho(){try{localStorage.setItem(w0,JSON.stringify(as?{speed:ai,low:Jt,sprites:ao}:{squad:an,arena:wn,speed:ai,mute:Sn,low:Jt,sprites:ao}))}catch{cs("Settings will last for this visit.")}}function fo(n){let e=S0(n);Rc.reset(),io=!1,fs(),Ne("bubble").hidden=!0,n!=="result"&&Pn.enable(!1),e.showModal(),e.scrollTop=0,Rn=0}var z_='<svg viewBox="0 0 24 24"><path d="m5 5 14 14M5 19 19 5"/></svg>';document.querySelectorAll("[data-close]").forEach(n=>{n.textContent||(n.innerHTML=z_),n.onclick=()=>n.closest("dialog").close()});for(let n of document.querySelectorAll("dialog"))n.addEventListener("close",()=>{!cr()&&!document.hidden&&!Sn&&Pn.enable(!0),Rn=0,li()}),n.addEventListener("cancel",e=>{n.id==="result"&&e.preventDefault()});Mn("symbols",Hf);function li(){!Jh&&lr&&!cr()&&!document.hidden&&(Jh=requestAnimationFrame(H_))}function cs(n){ht("bubble",n),Ne("bubble").hidden=!1,clearTimeout(y0),y0=window.setTimeout(()=>{Ne("bubble").hidden=!0},2450)}function $h(n,e,t){n.style.left=e+"px",n.style.top=t+"px"}function E0(){Rc.reset(),io=!1;let n=Ne("board"),e=Ne("dock").getBoundingClientRect().top;Ct=Ff(n.clientWidth,Ne("top").getBoundingClientRect().bottom+4,e-6),n.dataset.axis=Ct.tall?"tall":"wide",n.style.setProperty("--diam",Ct.size+"px"),n.style.setProperty("--mid",Ct.mid+"px"),n.classList.toggle("tiny",Ct.size<60),$h(Ne("bubble"),n.clientWidth/2,Ct.tall?Ct.mid+Ct.size*.65:e-29),n.classList.toggle("compact",!Ct.tall||Ct.bottom-Ct.top<Ct.width*1.38);for(let[t,i]of Ac.entries())$h(i,Ct.belt[t].x,Ct.belt[t].y);C0(),lr?.resize(),li()}function C0(){if(Ct){Yh=[[],[]];for(let n of[0,1]){let e=n?Math.max(0,Ue.teams[1].findIndex(i=>i.hp)):Oe.actor,t=[e,...[0,1,2].filter(i=>i!==e)];for(let i=0;i<3;i++){let r=t[i],s=Ct.seats[n][i],o=fa[n][r];Yh[n][r]=s;let a=s.w*.98+10;$h(o,s.x,s.y-.79*s.w+a/2),o.style.width=Math.max(44,s.w*.95)+"px",o.style.height=a+"px",o.style.setProperty("--plate",Math.min(122,Math.max(54,s.w*.73))+"px");let c=!Ct.tall&&i===2&&Ct.bottom-Ct.top<390,l=c?s.w*(n?-.63:.63):0,u=Ct.tall&&!n&&!i?Ct.belt[2].y+Ct.size/2+18:Ct.top+15,h=Math.max(c?11:0,u-(s.y-.79*s.w));o.style.setProperty("--status","translate("+l+"px,"+h+"px)")}}}}async function V_(){nf=!1,Qh=!0,Si("graphics").disabled=!0;try{await lr.renderer(!0),cr()?po():!vt&&!Ln&&cs("Using 2.5D for smoother play. Change in Pause.")}catch{}finally{Qh=!1,Si("graphics").disabled=!1,Rn=0,li()}}function H_(n){if(Jh=0,!lr||document.hidden||cr()||Qh){Rn=0;return}let e=Rn?Math.min(.12,(n-Rn)*.001):0;if(!Ln&&Rn&&e<.039){li();return}if(nf&&Bt.mode==="live"&&Rn&&!Jt&&(io=io||Rc.add(n-Rn),io&&co()&&!vt)){V_();return}if(Rn=n,x0+=e,Ln){let i=Ln;r0(i,e,ai,Jt)&&Z_(i.beat),i.p>=1&&Q_()}let t=vt?.side===1?vt.target:null;lr.draw({slots:Yh,state:Ue,active:Oe.actor,target:t!=null&&t>=0?t:Lr,clock:x0,low:Jt,cast:Ln,highlights:Ec}),!Jt||Ln?li():Rn=0}var Kh=()=>{},ha;function R0(){return wn===0&&!tt?.hero&&Ue.teams[1][1].id==="ashdrift"&&oo.storm.team.every((n,e)=>an[e]===n)}function Lc(){Kh(),Kh=()=>{},ha?.then(n=>n?.sprites.dispose()),ha=void 0;for(let n of document.querySelectorAll("dialog[open]"))n.close();Ue=_a(an,wn,tt?.match.foes),Ln=null,lo=[],Rn=0,ur=!1,Lr=R0()?1:0,Si("commit").disabled=!1,Oe={actor:0,target:Lr,move:"attack"},Ne("board").dataset.arena=String(wn),ht("place",tt?.match.name??ci[wn].name),Bt.phase="ready",Bt.ready="true",hs(),E0(),tt?.begin()}var G_='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7"/><path d="M12 1v6m0 10v6M1 12h6m10 0h6"/></svg>',jh='<svg viewBox="0 0 24 24"><path d="M4 3v6q0 6 6 6h10m-5-5 5 5-5 5"/></svg>',W_='<svg viewBox="0 0 24 24"><path d="M12 2 3 6v5q1 7 9 11 8-4 9-11V6Z"/><path d="M8 11h8m-4-4v8"/></svg>',ef='<svg viewBox="0 0 24 24"><path d="m9 5-6 6 6 6M4 11h11q6 0 6 6v2"/></svg>',X_=n=>'<span class="factor">'+(n>1?"\u25B2 ":n<1?"\u25BC ":"")+"\xD7"+n+"</span>",Ec=[[],[]],ur=!1;function L0(n,e){Ec=e.map((t,i)=>t.map((r,s)=>i===n.side&&n.actor===s?"#ffd777":r.role==="primary"?"#ff7755":r.role==="secondary"?"#66ecff":r.role==="support"?r.loss?"#ff7755":"#82ffb3":null))}function Pc(n,e,t,i=null){let r=fa[n][e],s=Ke[t.id];r.hidden=r.disabled=!t.hp;let{role:o="none",factor:a,status:c="",loss:l=0,gain:u=0}=i||{};if(Object.assign(r.dataset,{critical:String(!!i?.critical),impact:o,main:String(!!i?.main&&o!=="option"),loss:String(l),gain:String(u),factor:a==null?"":String(a),affinity:a>1?"up":a&&a<1?"down":"even"}),!t.hp)return;let h=t.focus;us(r,n===0?Oe.actor===e:o==="primary");let d=n===1&&Bt.phase==="ready"&&(Bt.aim==="compare"?Ai(Ue)?.actor===e:or.beats[1]?.actor===e),x=(Bt.aim==="target"||Bt.aim==="compare")&&o!=="none",y=u-l,m=x&&y?(y>0?"+":"\u2212")+Math.abs(y):String(t.hp),f=(i?.critical?", Critical hit, 25% bonus":"")+(a!=null?", \xD7"+a:"")+(l?", lose "+l+" HP":"")+(u?", gain "+u+" HP":"")+(c?", "+c:"");Cc(r,s.name+", "+t.hp+" / "+t.max+" HP, "+h+" focus, "+(n?"rival":"ally")+(d?", next attacker":"")+(x?", "+o+f:""));let w=i?.hp??t.hp,v=w-t.hp,g=$c(t).map(A=>A.name).filter(A=>!i?.critical||!A.endsWith(" mark"));x&&l&&c&&n&&(o==="secondary"||["Stun","Poison","Freeze","Shatter","Pierce","Kindle","Detonate","\u22121 focus"].includes(c))&&g.unshift(c),i?.critical&&g.unshift("CRIT +25%");let b=g.length?'<div class="ailments">'+g.slice(0,1).map(A=>"<i>"+A+"</i>").join("")+(g.length>1?"<i>+"+(g.length-1)+"</i>":"")+"</div>":"",_=o==="primary"?G_:o==="secondary"?jh:!n&&i?.main?W_:o==="option"&&d&&vt?.move==="signature"?ef:"",T=d?Ai(Ue)?.move:null,E=T==="signature"||T==="ultimate"?'<span class="threat">'+Ic(t.id,T)+"</span>":"",M=x?_+(a!=null?X_(a):c||(u?"Heal":s.name)):(d?ef:"")+s.name+E,S=b+'<div class="plate"><span class="tag">'+M+'</span><span class="hp"><span><u class="'+(v>0?"heal":"loss")+'" style="width:'+100*Math.max(w,t.hp)/t.max+'%"></u><i style="width:'+100*Math.min(w,t.hp)/t.max+'%"></i></span>'+gs(s.elements[0])+"<b>"+m+'</b></span><span class="focus">'+[1,2,3].map(A=>'<i class="'+(A<=h?"on":"")+'"></i>').join("")+"</span></div>";r.dataset.html!==S&&(r.innerHTML=S,r.dataset.html=S)}var ro=n=>-n.events.filter(e=>!e.upkeep&&e.side!==n.side&&e.delta<0).reduce((e,t)=>e+t.delta,0),P0=n=>n.events.filter(e=>e.side===n.side&&e.delta>0).reduce((e,t)=>e+t.delta,0),on=(n,e)=>Ke[Ue.teams[n][e].id].name,da=n=>qt(Ue.teams[n.side][n.actor].id).moves[n.move],sf=n=>n.combo&&n.combo!=="Mark burst"?n.combo:da(n).name,Ic=(n,e)=>gs(e==="signature"?"sig-"+n:e==="ultimate"?n:e==="skill"?qt(n).moves.skill.element:e);function tf(n,e){let t=n.targetSide,i=n.target,r=Ue.teams[t][i];return on(t,i)+" \xB7 "+(e.hp!==r.hp?r.hp+" \u2192 "+e.hp:e.status||"No hit")}function I0(n,e){Bt.aim=n,Bt.side=String(e)}function k0(){I0("compare",vt.side);let n=qt(ar().id).moves[vt.move];Ec=[[],[]],Ec[0][Oe.actor]="#ffd777";for(let e of[0,1])for(let t=0;t<3;t++)Pc(e,t,Ue.teams[e][t],e===vt.side?vt.choices[t].option:null);ht("action",n.name),ht("reply",n.interrupt?"Stop "+on(1,Ai(Ue).actor)+"\u2019s turn":n.hint||(n.spread?"Aim to see extra targets":"Drag to choose a target")),ht("live",n.ally?"Choose an ally":(n.physical?"Physical":n.element)+" \xB7 Compare hits"),ht("commit","Aim"),li()}function D0(n,e){let t=e?e.plan:ms(Ue,n);if(!t)return;or=t;let[i,r]=t.beats,s=da(i),o=P0(i),a=t.after,c=e?.rows||la(Ue,i);I0(vt||ur?"target":"idle",i.targetSide),L0(i,c);for(let p of[0,1])for(let x=0;x<3;x++){let y=c[p][x];Bt.aim==="idle"&&!p&&(y.hp=a.teams[p][x].hp),Pc(p,x,Ue.teams[p][x],y)}let l=sf(i),u=ro(i);Mn("action",(i.critical?"<em>CRIT</em> ":"")+l+" <b>"+(s.ally?"":"\u2212"+u)+(o?(s.ally?"":" / ")+"+"+o:"")+"</b>");let h=r&&ro(r),d=r?.events.find(p=>p.label==="Reflect");if(Mn("reply",r?ef+' <span class="caster">'+on(1,r.actor)+" \u2192 </span>"+on(0,r.target)+" <b>\u2212"+h+(h>0&&r.events.some(p=>p.side===0&&p.delta<0&&p.index!==r.target)?" total":"")+"</b>":a.winner===0?"Winning blow":a.winner===1?"Last stand":a.winner===2?"Draw":i.interrupted?"Stun \xB7 counter stopped":"Counter cancelled"),s.ally)vt&&ht("live",tf(i,c[0][n.target])),d?ht("reply","Block "+s.ward+"% \xB7 Return "+-d.delta):vt&&ht("reply",s.ward?"Guard next hit \xB7 65%":"Cleanse team \xB7 Veil 45%");else if(vt){let p=c[1][n.target],x=c[1].flatMap((m,f)=>m.role==="secondary"?[{i:f,value:m.loss?"\u2212"+m.loss:m.status}]:[]),y=Ue.teams[1][n.target];ht("live",tf(i,p)),x.length===1?Mn("reply",jh+" "+on(1,x[0].i)+" \xB7 "+x[0].value):x.length>1?Mn("reply",jh+" "+x.length+" extra \xB7 "+(x.every(m=>m.value===x[0].value&&!m.value.startsWith("\u2212"))?x[0].value:x.map(m=>m.value).join(" / "))):!i.interrupted&&(p.status||i.after.teams[1][n.target].ticks>y.ticks)&&ht("reply",p.status==="Freeze"?"Next hit +40%":p.status==="Poison"?"Poison \xB7 9 HP \xD7 3":p.status||"Burn \xB7 "+i.after.teams[1][n.target].burn+" per turn")}ht("commit",vt?"Release":n.move==="attack"?"Strike":"Cast"),Cc(Ne("commit"),(i.critical?"Critical ":"")+s.name+" on "+on(i.targetSide,n.target)+(s.ally?", "+o+" healed":", "+u+" total damage")),li()}var no=-1,Sc="skill";function q_(){if(no=-1,Sc="skill",or.beats[0].combo)return(or.beats[0].critical?"Critical \xB7 ":"")+or.beats[0].combo;if(Oe.move==="mark")return qt(ar().id).moves.mark.element+" mark \xB7 +2 focus";if(!Ue.turn&&!ur){if(tt?.hero&&ar().id!==tt.hero)return"Act with "+Ke[tt.hero].name;if(!Oe.actor&&R0())return"Drag Mark to Ashdrift";let i=qt(ar().id).moves.signature;return i.ward?"Thorns \u2192 "+on(0,Ai(Ue).target):i.interrupt?"Stun \u2192 "+on(1,Ai(Ue).actor):"Drag "+i.badge+(i.ally?" to an ally":" to a rival")}if(ur){let i=or.beats[0];return tf(i,la(Ue,i)[i.targetSide][Oe.target])}let n=or.beats[1];if(n&&(n.move==="signature"||n.move==="ultimate"))return"\u21B6 "+da(n).name;let e=Ue.teams[1][Oe.target];if(e.mark&&Oe.move==="attack"){let i;for(let r of["skill","signature","ultimate"]){for(let s of[Oe.actor,(Oe.actor+1)%3,(Oe.actor+2)%3]){let o=ms(Ue,{actor:s,target:Oe.target,move:r})?.beats[0];o?.combo&&o.combo!=="Mark burst"&&!i?.critical&&(!i||o.critical)&&(i=o)}if(i?.critical)break}if(i){no=i.actor,Sc=i.move;let r=i.move==="signature"?qt(ar().id).moves.signature.badge:i.move==="skill"?"Skill":"Ult";return no===Oe.actor?r+" \u2192 "+i.combo:"Tap "+on(0,no)+" for "+i.combo}}if(Oe.move==="attack"&&!e.dodge){let i=e.freeze?"ember":e.poisonTicks||e.ticks?"duskfire":"",r=an.indexOf(i),s=i==="ember"?"skill":"signature";if(r!==-1&&Dr(Ue,{actor:r,move:s,target:Oe.target})){no=r,Sc=s;let o=s==="skill"?"Skill":"Burst";return r===Oe.actor?o+" \u2192 "+(e.freeze?"Shatter":"Detonate"):"Tap "+on(0,r)+" \xB7 "+o}}return Ue.turn===1&&Oe.move==="attack"?"Tap an ally to switch":""}function hs(){Ne("bubble").hidden=!0,C0(),ua(Oe.move)===1&&(Lr=Oe.target),Object.assign(Bt,{turn:String(Ue.turn),move:Oe.move,actor:String(Oe.actor),target:String(Oe.target)}),ht("round","Turn "+(Ue.turn+1));let n=ar(),e=Ke[n.id],t=qt(n.id);Mn("info",ca(n.id)+(tt?.crestMark||"")),D0(Oe),ht("live",q_());for(let[i,r]of xo.entries()){let s=Ac[i],o=t.moves[r],a=o.cooldown?n.cooldown:0,c=!!a||n.focus<o.cost||!Ue.teams[ua(r)].some((l,u)=>Dr(Ue,{actor:Oe.actor,target:u,move:r}));us(s,Oe.move===r),s.setAttribute("aria-disabled",String(c)),s.dataset.cooldown=String(a),s.dataset.ally=String(!!o.ally),Cc(s,o.name+" \xB7 "+(o.ally?"Ally \xB7 ":"")+(a?a+" turns left":o.cost?o.cost+" focus":o.desc)+" \xB7 "+e.name),s.classList.toggle("charged",r==="ultimate"&&!c),s.innerHTML=Ic(n.id,r)+"<b>"+["Strike","Mark","Skill",o.badge,'<span class="long">Ultimate</span><span class="short">Ult</span>'][i]+'</b><small class="'+(a?"wait":o.cost?"":"gain")+'">'+(a?a+"t":o.cost||"+"+(i+1))+"</small>"}li()}function v0(){if(!co()||vt||!Dr(Ue,Oe))return;Ne("bubble").hidden=!0,Bt.phase="casting",Bt.aim="idle",Rn=0;let n=ms(Ue,Oe);n.after.winner!==null&&(ha=a0()),lo.push({turn:Ue.turn+1,beats:n.beats}),N0(n,0)}function N0(n,e){let t=n.beats[e],i=Ue.teams[t.side][t.actor].id,r=t.after.teams.some((l,u)=>l.some((h,d)=>!h.hp&&Ue.teams[u][d].hp)),s=t.targetSide===t.side,o=!s&&t.events.some(l=>l.side===t.targetSide&&l.index===t.target&&l.label==="Dodge");Ln={plan:n,index:e,beat:t,p:0,hit:!1,ko:r,dodge:o,soft:o||s},L0(t,la(Ue,t));let a=on(t.side,t.actor),c=da(t).name;Pn.play("cast",i,t.move,ai,Jt),ht("live",(t.critical?"Critical \xB7 ":"")+sf(t)),ht("action",a+" \u2192 "+on(t.targetSide,t.target)),ht("reply",(t.side?"Rival":"Ally")+" \xB7 "+c),Si("commit").disabled=!0,ht("commit","\u2022\u2022\u2022");for(let l of[0,1])for(let u=0;u<3;u++)Pc(l,u,Ue.teams[l][u]);li()}function Z_(n){let e=Ue.teams[n.side][n.actor].id,{ko:t,dodge:i}=Ln,r=n.events.some(u=>u.side===n.targetSide&&u.index===n.target&&u.saved>0),s=i?"dodge":n.critical?"critical":n.targetSide===n.side?e==="brook"?"heal":"guard":r?"guard":"hit";Pn.play(s,e,n.move,ai,Jt),t?Pn.play("ko",e,n.move,ai,Jt):n.combo&&!n.critical&&Pn.play("combo",e,n.move,ai,Jt);for(let u of[0,1])for(let h=0;h<3;h++){let d=Ue.teams[u][h].hp,p=n.after.teams[u][h];Pc(u,h,p),!Jt&&p.hp&&d>p.hp&&fa[u][h].querySelector(".hp u")?.animate([{width:100*d/p.max+"%",background:"#fff5bb"},{width:100*p.hp/p.max+"%",background:"#ffb762"}],{duration:285/ai,easing:"ease-in"})}let o=n.events.find(u=>u.label==="Reflect"),a=ro(n),c=P0(n),l=c?"\u2212"+a+" \xB7 +"+c+" HP":a+" damage";n.targetSide===n.side&&(l=c?"+"+c+" HP":"Guarded"),i&&!a&&(l="Dodged"),n.interrupted&&(l+=" \xB7 Stun"),t&&(l="KO \xB7 "+l),o&&(l=(n.after.teams[n.side][n.actor].hp?"Reflected":"Reflect KO")+" \xB7 \u2212"+-o.delta),ht("reply",l)}function Q_(){let{plan:n,index:e,beat:t}=Ln;if(Ue=t.after,Ln=null,n.beats[e+1]){N0(n,e+1);return}if(Si("commit").disabled=!1,Bt.turn=String(Ue.turn),Ue.winner!==null){Bt.phase="ended",Y_();return}Bt.phase="ready",ar().hp||(Oe.actor=Ue.teams[0].findIndex(i=>i.hp)),Oe.target=Ue.teams[1][Lr].hp?Lr:Ue.teams[1].findIndex(i=>i.hp),Oe.move="attack",ur=!1,hs()}function Y_(){let n=Ue.winner===0,e=Ue.winner===2,t=s0(an,lo),i=t[0],r=lo.flatMap(c=>c.beats.filter(l=>!l.side)),s=r.reduce((c,l)=>ro(l)>ro(c)?l:c),o=t.reduce((c,l)=>c+l.criticals,0),a=S0("result");a.dataset.won=String(n),Mn("score",'<div class="ceremony"><small>'+ci[wn].name.toUpperCase()+" \xB7 "+Ue.turn+' TURNS</small><h2 id="ending">'+(n?"Victory!":e?"Draw":"Defeat")+'</h2><canvas id="podium" aria-hidden="true"></canvas><h3 data-mvp="'+i.id+'"><span>MVP</span> '+Ke[i.id].name+'</h3></div><div class="breakdown"><div class="best">'+(n?"Best hit \xB7 "+sf(s)+" \u2212"+ro(s)+" &nbsp;\xB7&nbsp; "+o+" crit"+(o===1?"":"s"):ci[wn].hint)+"</div>"+t.map(c=>{let l=[c.dealt+" dealt",c.healed?c.healed+" healed":"",c.saved?c.saved+" blocked":"",c.assists?c.assists+" assist"+(c.assists>1?"s":""):""].filter(Boolean).join(" \xB7 ");return'<div data-performance="'+c.id+'">'+ca(c.id)+"<div><b>"+Ke[c.id].name+"</b><p>"+l+"</p></div><strong>"+c.points+"<small> PTS</small></strong></div>"}).join("")+"</div>"),Ne("advance").hidden=!!tt||!n||wn===ci.length-1,tt&&(n||(document.querySelector("#score .best").textContent=tt.match.hint),tt.finish(an,r.map(({actor:c,target:l,move:u})=>({actor:c,target:l,move:u})))),ht("live",""),fo("result"),Pn.play(n?"victory":"defeat",i.id),Kh=l0(Ne("podium"),t.map(c=>c.id),n,()=>Jt,ha),ha=void 0}function fs(){let n=vt;n&&(vt=null,n.b.classList.remove("holding"),Ne("aim").setAttribute("hidden",""),Si("commit").disabled=!1,n.b.hasPointerCapture(n.id)&&n.b.releasePointerCapture(n.id),Bt.phase==="ready"&&hs())}function Zh(n){if(!co()||vt)return;let e=ar(),t=qt(e.id).moves[n];if(t.cooldown&&e.cooldown){cs(t.name+" ready in "+e.cooldown+(e.cooldown===1?" turn":" turns"));return}if(e.focus<t.cost){cs(t.name+" needs "+t.cost+" focus. Try Mark.");return}if(t.ally&&Oe.move===n){Oe.move="attack",Oe.target=Lr,ur=!1,hs();return}let i=a=>Dr(Ue,{actor:Oe.actor,target:a,move:n}),r=Ue.teams[ua(n)],s=t.ally?t.heal?r.reduce((a,c,l)=>c.hp&&c.max-c.hp>r[a].max-r[a].hp?l:a,Ai(Ue).target):Ai(Ue).target:t.interrupt?Ai(Ue).actor:Lr,o=i(s)?s:r.findIndex((a,c)=>i(c));if(o<0){cs("No eligible targets.");return}Oe.target=o,Oe.move=n,ur=!0,hs(),Pn.play("tap")}function _0(n){if(!vt||vt.id!==n.pointerId)return;let e=vt,{clientX:t,clientY:i}=n;if(!e.started&&Math.hypot(e.x-t,e.y-i)<9)return;e.started=!0;let r=Ne("aim");r.removeAttribute("hidden");let s=Ct.belt[xo.indexOf(e.move)],o="M"+s.x+" "+s.y+" Q"+(s.x+t)/2+" "+((s.y+i)/2-(Ct.tall?0:33))+" "+t+" "+i;for(let u of r.querySelectorAll("path"))u.setAttribute("d",o);let a=r.querySelector("circle");a.setAttribute("cx",String(t)),a.setAttribute("cy",String(i));let c=1/0,l=-1;for(let[u,h]of fa[e.side].entries()){if(h.hidden)continue;let d=h.getBoundingClientRect(),p=Math.hypot((t-d.x-d.width/2)/d.width,(i-d.y-d.height/2)/d.height);p<.61&&p<c&&(l=u,c=p)}if(e.target!==l){if(e.target=l,l===-1||!e.choices[l].plan){k0(),l!==-1&&ht("live",on(e.side,l)+" \xB7 Immune");return}D0({...Oe,target:l,move:e.move},e.choices[l])}}function J_(){let n=!1;document.addEventListener("pointerdown",e=>{e.isPrimary&&(n=e.pointerType==="touch",Ne("field").classList.add("touching"))},{capture:!0});for(let e of[0,1])for(let t=0;t<3;t++){let r=function(){if(!(!co()||vt||!Ue.teams[e][t].hp)){if(Pn.play("tap"),e===ua(Oe.move)){if(!Dr(Ue,{...Oe,target:t})){cs("This spell cannot target "+on(e,t)+".");return}Oe.target=t}else if(e===1){cs("Choose an ally or tap Strike to switch.");return}else if(Oe.actor===t){of("stats"),fo("details");return}else Oe.actor=t,ur=t===no,Oe.move=ur?Sc:"attack";hs()}},i=document.createElement("button");i.className="fighter",i.dataset[e?"rival":"friend"]=String(t);let s=null;i.onpointerdown=o=>{o.isPrimary&&o.pointerType==="touch"&&(s=o)},i.onpointerup=o=>{s?.pointerId===o.pointerId&&(Math.hypot(o.clientX-s.clientX,o.clientY-s.clientY)<11&&r(),s=null)},i.onpointercancel=()=>s=null,i.onclick=o=>{o.pointerType!=="touch"&&(!o.detail||!n)&&r()},Ne("field").append(i),fa[e].push(i)}for(let e of xo){let t=document.createElement("button");t.dataset.move=e,t.onpointerdown=i=>{if(!(!co()||vt||!i.isPrimary||i.button)){if(i.preventDefault(),t.getAttribute("aria-disabled")==="true"){Zh(e);return}vt={b:t,id:i.pointerId,x:i.clientX,y:i.clientY,move:e,side:ua(e),started:!1,target:null,choices:m0(Ue,Oe.actor,e)},t.setPointerCapture(i.pointerId),Ne("bubble").hidden=!0,Si("commit").disabled=!0;for(let r of Ac)us(r,r===t);t.classList.add("holding"),k0()}},t.onpointermove=_0,t.onpointerup=i=>{if(!vt||vt.id!==i.pointerId)return;_0(i);let{started:r,target:s,choices:o}=vt;if(fs(),!r){Zh(e);return}o[s]?.plan&&(Oe.target=s,Oe.move=e,hs(),v0())},t.onpointercancel=t.onlostpointercapture=i=>{vt?.id===i.pointerId&&fs()},t.onclick=i=>{!i.detail&&!i.pointerType&&Zh(e)},t.oncontextmenu=i=>i.preventDefault(),Ne("belt").append(t),Ac.push(t)}Ne("commit").onclick=v0}function U0(n){let e=n.after.teams,t=n.events.map(i=>{let r=Ke[e[i.side][i.index].id];return'<span class="effect '+(i.delta>0?"plus":i.delta<0?"minus":"")+'">'+r.name+" "+(i.delta?(i.delta>0?"+":"")+i.delta+" HP":"")+(i.factor!=null?" \xB7 \xD7"+i.factor:"")+(i.critical?" \xB7 CRIT +25%":"")+(i.saved?" \xB7 "+i.saved+" blocked":"")+(i.blocked?" \xB7 No "+i.blocked:i.label?" \xB7 "+i.label:"")+"</span>"});return'<section class="event"><strong>'+(n.side?"Rival":"Ally")+" \xB7 "+on(n.side,n.actor)+" \u2192 "+on(n.targetSide,n.target)+"</strong><p>"+da(n).name+(n.combo?" \xB7 "+n.combo:"")+(n.critical?" \xB7 Set up by "+Ke[n.setupBy].name:"")+"</p>"+[...new Set(t)].join("")+"</section>"}function $_(){Mn("entries",(Ue.winner!==null?"<p>Each HP dealt, restored or blocked by Ward or Veil earns one point. Setting up a critical hit or stopping a turn with Stun earns "+12+" points per assist. Ties follow squad order.</p>":"")+(lo.length?[...lo].reverse().map(n=>"<h3>Turn "+n.turn+"</h3>"+n.beats.map(U0).join("")).join(""):"<p>Cast a spell to record the first turn.</p>")),fo("record"),Ne("entries").scrollTop=0}function K_(n,e){let t=Ke[n],i=qt(n);return'<section class="bio"><div class="row">'+ca(n)+"<div><h3>"+t.name+"</h3><p>"+t.rarity+" \xB7 "+t.role+"</p></div></div><p>"+t.elements.join(" \xB7 ")+" &nbsp; "+(e?e.hp+"/":"")+i.hp+" HP \xB7 "+i.attack+" ATK"+(e?" \xB7 "+e.focus+" focus":"")+"</p>"+(e?$c(e).map(r=>"<p><b>"+r.name+"</b> \xB7 "+r.desc+"</p>").join(""):"")+"<p><b>"+t.trait+"</b> \xB7 +"+t.traitBonus+" "+t.traitStat+" included</p><p><b>"+t.passive+"</b> \xB7 "+t.effect+"</p>"+["signature","skill","ultimate"].map(r=>'<div class="ability">'+Ic(n,r)+"<p><b>"+i.moves[r].name+"</b> \xB7 "+i.moves[r].element+" \xB7 "+i.moves[r].cost+" focus"+(r==="signature"?"<br>Signature \xB7 "+(i.moves[r].ally?"Ally":"Rival")+" \xB7 "+(e?.cooldown?e.cooldown+" turns left":"2 turns to recharge"):"")+"<br>"+i.moves[r].desc+"</p></div>").join("")+(tt?"":'<a class="booklink" target="_blank" rel="noopener" href="../bloodline/?species='+n+'">Open book page \u2197\uFE0E</a>')+"</section>"}var b0="<p><b>CRIT +25%</b> \xB7 Mark with one dragon and trigger a listed combo with a different dragon. Only the main hit gains this extra bonus. The HP preview already includes it.</p>";function of(n){for(let e of document.querySelectorAll("[data-page]"))us(e,e.dataset.page===n);if(n==="preview"){let e=qt(ar().id).moves[Oe.move],t=or.beats[1];Mn("guide","<h3>"+e.name+"</h3><p>"+e.desc+"</p>"+or.beats.map(U0).join("")+b0+(t?"":"<p>No enemy counter this turn.</p>")+"<p>The fourth button is your dragon\u2019s signature. It costs one focus and rests for two turns, including turns on the bench. Drag Rain or Thorns onto an ally, including yourself. Tap the same support spell again to cancel.</p><p>Hold to compare possible hits. Aim to see the main target in coral, extra hits in cyan and team support in green. Stripes show the immediate amount. The curved arrow shows the counter.</p><p>\u25B2 \xD7"+Xc+" advantage \xB7 \u25BC \xD7"+qc+" resistance. The same element resists. Conflicting types cancel. Passive abilities and shields still affect the final number.</p>"+Object.entries(ga).map(([i,r])=>"<p><b>"+i+"</b> beats "+r.join(" and ")+"</p>").join(""))}else n==="stats"?Mn("guide","<p>Equal training narrows differences in book power. Traits and passives stay with the species.</p>"+[0,1].map(e=>Ue.teams[e].map((t,i)=>({u:t,i})).sort((t,i)=>{let r=e?Oe.target:Oe.actor;return+(i.i===r)-+(t.i===r)}).map(({u:t})=>"<small>"+(e?"RIVAL":"ALLY")+"</small>"+K_(t.id,t)).join("")).join("")):Mn("guide","<p>Mark a rival to gain 2 focus. Switch dragons for free, then hit that rival with a skill, offensive signature or ultimate. Other elemental pairs get 20% more damage.</p>"+b0+ya.map(e=>'<section class="event"><div class="ability">'+e.elements.map(gs).join("")+"<h3>"+e.name+"</h3></div><p>"+e.elements.join(" + ")+" \xB7 "+e.desc+"</p></section>").join(""));Ne("guide").scrollTop=0}document.querySelectorAll("[data-page]").forEach(n=>n.onclick=()=>of(n.dataset.page));Ne("info").onclick=()=>{co()&&(of("preview"),fo("details"))};var yt=[],so=0,ls=!1;function F0(){Ln||!lr||(yt=[...an],so=wn,ls=!1,uo(),fo("editor"),document.querySelector(".editorbody").scrollTop=0)}function B0(){let n=tt?.hero;return n?Object.fromEntries(Object.entries(oo).map(([e,t])=>[e,t.team.includes(n)?t:{...t,team:[t.team[0],t.team[1],n],hint:t.name+" \xB7 "+Ke[n].name+" joins in slot 3."}])):oo}function uo(n=""){let e=tt?new Set:A0(),t=Yn.filter(c=>tt||!ls||e.has(c));us(Ne("all"),!ls),us(Ne("mine"),ls),ht("mine","My nest \xB7 "+Yn.filter(c=>e.has(c)).length),tt||Mn("arenas",ci.map((c,l)=>'<button data-arena="'+l+'" aria-pressed="'+(l===so)+'"><small>'+["Practice","Veteran","Expert"][l]+"</small>"+c.name+"</button>").join(""));let i=yt.includes("brook")&&yt.includes("voltclaw"),r=yt.length===3?ya.filter(c=>yt.some(l=>yt.some(u=>u!==l&&["skill","signature","ultimate"].some(h=>{let d=qt(u).moves[h],p=qt(l).moves.mark.element;return!d.ally&&p!==d.element&&c.elements.includes(p)&&c.elements.includes(d.element)})))):[];ht("arenaHint",yt.length===3?r.length?"Critical combos \xB7 "+r.map(c=>c.name).join(" \xB7 "):"No team combo. Marks still add 20% damage.":tt?tt.needed||"Choose any three. All 11 dragons are free.":!so&&!i?"Pick a quick team or choose any three dragons.":ci[so].hint),Ne("presets").hidden=ls;let s=B0();Mn("presets",Object.entries(s).map(([c,l])=>'<button data-preset="'+c+'" aria-pressed="'+l.team.every((u,h)=>u===yt[h])+'" aria-label="'+l.name+" team. "+l.hint+'"><span>'+l.team.map(ca).join("")+"</span>"+l.name+"</button>").join("")),Mn("roster",t.map(c=>{let l=Ke[c],u=yt.indexOf(c);return'<button data-team="'+c+'" aria-pressed="'+(u>=0)+'" class="tier'+l.tier+'"><img src="../bloodline/'+c+'.webp" alt="" draggable="false"><span class="order">'+(u<0?"":u+1)+'</span><span class="crest">'+Ic(c,"signature")+"</span><b>"+l.name+"</b><small>"+l.rarity+"</small></button>"}).join("")),Mn("slots",[0,1,2].map(c=>yt[c]?'<button data-remove="'+yt[c]+'" aria-label="Remove '+Ke[yt[c]].name+'">'+ca(yt[c])+"</button>":"<span>"+(c+1)+"</span>").join(""));let o=!!tt?.hero&&!yt.includes(tt.hero);Si("launch").disabled=o||yt.length!==3,o&&(n=tt.needed);let a=Object.values(s).find(c=>c.team.every((l,u)=>l===yt[u]));ht("selection",n||a?.hint||(yt.length===3?"Tap a selected dragon to swap it.":"Pick "+(3-yt.length)+" more. The first dragon leads."))}function j_(n){if(yt.includes(n))yt=yt.filter(t=>t!==n);else if(yt.length===3){ht("selection",Ke[n].name+" \xB7 "+qt(n).moves.signature.name+". Remove a dragon first.");return}else yt.push(n);let e=qt(n);uo(Ke[n].name+" \xB7 "+Ke[n].role+" \xB7 "+e.moves.signature.name)}Ne("editor").onclick=n=>{let e=n.target.closest("button")?.dataset;if(e)if(e.team||e.remove)j_(e.team||e.remove);else if(e.preset&&Object.hasOwn(oo,e.preset)){let t=B0()[e.preset];yt=[...t.team],uo(t.hint)}else!tt&&e.arena!==void 0&&(so=Number(e.arena),uo())};Ne("mine").onclick=()=>{if(tt)return;ls=!0;let n=A0();yt=yt.filter(e=>n.has(e)),uo("Discovered in your Dragon Book on this device.")};Ne("all").onclick=()=>{ls=!1,uo("Try all 11, including loan dragons.")};Ne("launch").onclick=()=>{if(!(yt.length!==3||tt?.hero&&!yt.includes(tt.hero))){if(an=[...yt],wn=tt?.match.arena??so,ho(),tt)tt.settings(an,Sn);else try{window.history.replaceState(null,"",location.pathname)}catch{}Lc()}};Ne("squad").onclick=F0;Ne("advance").onclick=()=>{tt||(wn++,ho(),Lc())};Ne("retry").onclick=Ne("restart").onclick=Lc;Ne("recruit").onclick=Ne("change").onclick=F0;Ne("report").onclick=Ne("log").onclick=$_;function po(){ht("sound","Sound \xB7 "+(Sn?"Off":"On")),ht("speed","Speed \xB7 "+ai+"\xD7"),ht("reduce","Motion \xB7 "+(Jt?"Low":"Full")),ht("graphics","Art \xB7 "+(Bt.mode==="live"?"3D":"2.5D")),ht("restart",Ln?"Restart fight":"Restart"),Si("change").disabled=!!Ln}Ne("pause").onclick=()=>{lr&&(po(),fo("settings"))};function af(){Ne("volume")&&(us(Ne("volume"),!Sn),Cc(Ne("volume"),Sn?"Turn sound on":"Turn sound off"))}af();Ne("sound").onclick=()=>{Sn=!Sn,Pn.enable(!Sn),Pn.play("tap"),ho(),af(),po(),tt?.settings(an,Sn)};Ne("volume")&&(Ne("volume").onclick=Ne("sound").onclick);Ne("speed").onclick=()=>{ai=ai===1?2:1,ho(),po()};Ne("reduce").onclick=()=>{Jt=!Jt,rf(),ho(),po()};Ne("graphics").onclick=async()=>{nf=!1,Si("graphics").disabled=!0;let n=Bt.mode==="live";try{await lr.renderer(n),ao=Bt.mode==="sprites",ho(),po(),!n&&ao&&ht("graphics","3D unavailable")}finally{Si("graphics").disabled=!1}};wc.addEventListener("change",()=>{wc.matches&&(Jt=!0,rf(),li())});document.addEventListener("pointerdown",()=>{!Sn&&!cr()&&Pn.enable(!0)},{capture:!0});document.addEventListener("visibilitychange",()=>{Pn.enable(!document.hidden&&!Sn&&!cr()),fs(),Rc.reset(),io=!1,Rn=0,li()});window.addEventListener("blur",fs);window.addEventListener("keydown",n=>{n.key==="Tab"&&Ne("field").classList.remove("touching"),!Sn&&!cr()&&(n.key==="Enter"||n.key===" ")&&Pn.enable(!0),n.key==="Escape"&&!cr()&&(n.preventDefault(),vt?fs():Ne("pause").click())});async function eb(){J_(),"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js",{scope:"./"}).catch(()=>{}),lr=await jm(ao,li),Ne("load").hidden=!0,Lc(),new ResizeObserver(()=>{fs(),E0()}).observe(Ne("board"))}function M0(){eb().catch(n=>{console.error(n),ht("load",tt?"Could not open the arena. Tap for Sky League.":"Could not open the arena. Tap to retry."),Ne("load").onclick=()=>tt?tt.exit():location.reload()})}as?n0(n=>{tt=n,an=[...tt.team],wn=tt.match.arena,Sn=tt.mute,af(),M0()}):M0()});export default tb();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
