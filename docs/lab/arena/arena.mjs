var Ye=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var I0=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function af(n){let{trigger:e,amount:t}=Ic(n).passive;return k0[e](t)}var Et,Pc,Ic,k0,kc=Ye(()=>{Et=(n,e,t,i,r,s,o,a)=>({role:n,hp:e,atk:t,hpStep:i,atkStep:r,passive:{name:s,trigger:o,amount:a}}),Pc={enemy:{healthBase:120,powerBase:25,healthWeight:.68,powerWeight:.66},roles:{Bruiser:"Trade blows and stay in the fight.",Tank:"Switch in to absorb dangerous hits.",Assassin:"Pick a target and finish it before it strikes back.",Healer:"Restore injured teammates while fighting.",Mage:"Build focus for heavy elemental hits.",Controller:"Disrupt enemy attacks and limit their damage."},species:{ember:Et("Bruiser",116,24,6,1,"Last Ember","grit",22),brook:Et("Healer",104,23,5,1,"Spring Tide","aid",14),fern:Et("Tank",168,17,9,1,"Stone Shell","armor",18),kite:Et("Assassin",72,43,3,2,"Live Wire","ambush",12),cinder:Et("Tank",161,20,8,1,"Copper Guard","opening",40),opal:Et("Mage",96,31,4,2,"Moon Lens","magic",20),thicket:Et("Bruiser",146,26,7,1,"Antler Rush","heavy",18),aurora:Et("Mage",103,32,5,2,"Polar Lights","highMagic",26),star:Et("Mage",113,34,4,2,"Solar Crown","sun",18),sunroot:Et("Healer",132,22,6,1,"Bloom Chorus","chorus",8),skytide:Et("Controller",128,24,6,1,"Cloud Veil","dampen",35),jade:Et("Bruiser",149,28,7,1,"River Rush","flow",16),puff:Et("Controller",127,19,6,1,"Bubble Screen","mist",28),sprig:Et("Assassin",83,34,4,2,"Briar Ambush","prey",25),flint:Et("Bruiser",142,27,7,1,"Fault Line","breaker",18),ribbon:Et("Assassin",79,38,3,2,"Slipstream","clean",15),coral:Et("Healer",116,25,5,1,"Rescue Chime","rescue",20),acorn:Et("Tank",177,19,9,1,"Curl Up","curl",32),candle:Et("Mage",91,30,4,2,"Long Wick","evenMagic",30),squall:Et("Controller",135,25,7,1,"Wind Shear","shear",35),glacier:Et("Tank",186,20,9,1,"Ice Bastion","ice",27),orchid:Et("Healer",119,26,6,1,"Dew Mist","dew",7),comet:Et("Assassin",88,40,3,2,"Meteor Chase","finish",30),eclipse:Et("Controller",137,28,6,1,"Moonshadow","eclipse",45)}},Ic=n=>Pc.species[n.split("~")[0]],k0={grit:n=>"Deal "+n+"% more damage at half health or less.",aid:n=>"Spells restore "+n+" HP to the most injured teammate.",armor:n=>"Take "+n+"% less damage from direct hits.",ambush:n=>"Deal "+n+"% more damage to a full-health foe.",opening:n=>"Take "+n+"% less damage while at full health.",magic:n=>"Spells deal "+n+"% more damage.",heavy:n=>"Deal "+n+"% more damage to a foe with higher current HP.",highMagic:n=>"Spells deal "+n+"% more damage above half health.",sun:n=>"Deal "+n+"% more damage on strong elemental hits.",chorus:n=>"Spells restore "+n+" HP to each living teammate.",dampen:n=>"Cut strong elemental hits against you by "+n+"%.",flow:n=>"Deal "+n+"% more damage while above half health.",mist:n=>"Cut incoming hits by "+n+"% while above half health.",prey:n=>"Deal "+n+"% more damage to injured foes above half health.",breaker:n=>"Deal "+n+"% more damage to foes with higher max HP.",clean:n=>"Deal "+n+"% more damage while at full health.",rescue:n=>"On hit, restore "+n+" HP to the most injured teammate at half health or less.",curl:n=>"Take "+n+"% less damage at half health or less.",evenMagic:n=>"Spells deal "+n+"% more damage in neutral matchups.",shear:n=>"Cut incoming spells by "+n+"%.",ice:n=>"Take "+n+"% less damage from foes with lower max HP.",dew:n=>"Every hit restores "+n+" HP to the most injured teammate.",finish:n=>"Deal "+n+"% more damage to foes at half health or less.",eclipse:n=>"Cut incoming hits by "+n+"% on power turns."}});var lf,B_,O_,cf=Ye(()=>{lf={xp:10,pools:[[{id:"guard",title:"Stand firm",description:"Use Guard and win.",moves:["guard"]},{id:"switch",title:"Fresh wings",description:"Switch dragons and win.",moves:["switch"]},{id:"tag",title:"Wingmates",description:"Use a Tag Strike and win.",moves:["tag"]}],[{id:"technique",title:"First spark",description:"Cast a technique and win.",moves:["technique"]},{id:"skill",title:"Signature style",description:"Use a signature attack and win.",moves:["skill"]},{id:"ultimate",title:"At full power",description:"Cast an ultimate and win.",moves:["ultimate"]}],[{id:"relay",title:"Pass the torch",description:"Use both a technique and a Tag Strike to win.",moves:["technique","tag"]},{id:"closing",title:"Closing flourish",description:"Make a signature or ultimate your winning move.",finish:["skill","ultimate"]},{id:"handoff",title:"Changing tides",description:"Switch dragons and use a signature attack to win.",moves:["switch","skill"]},{id:"safe",title:"Safe passage",description:"Use Guard and win with all three dragons alive.",moves:["guard"],survive:!0}]]},B_=10080*60*1e3,O_=Date.UTC(1970,0,5)});var uf=Ye(()=>{Dc()});var D0,Ct,hf,Uc,Nc=Ye(()=>{D0={ember:[[71,44,48,58,23,66],[78,39,51,53,24,65],[80,36,51,52,23,64]],brook:[[76,43,59,53,33,64],[82,40,64,50,28,58],[85,41,63,54,30,57]],fern:[[77,43,53,55,30,63],[79,42,55,54,30,62],[83,42,56,53,30,60]],kite:[[79,48,63,53,35,58],[82,46,63,52,37,55],[87,47,68,50,36,54]],cinder:[[74,47,51,56,24,60],[78,48,54,55,22,60],[81,48,55,55,23,61]],opal:[[74,31,59,55,31,80],[79,36,60,56,29,77],[83,38,61,56,28,75]],thicket:[[77,43,52,55,28,69],[79,41,53,54,27,68],[80,39,54,53,27,72]],aurora:[[77,43,55,55,29,60],[80,35,57,53,27,64],[82,30,58,53,29,63]],star:[[71,41,50,54,34,74],[76,39,52,53,32,74],[77,35,54,54,33,73]],sunroot:[[72,42,52,57,24,76],[74,41,54,58,31,75],[78,40,57,58,31,76]],skytide:[[77,42,65,53,30,69],[81,42,66,51,33,73],[81,34,67,50,30,70]],jade:[[78,47,56,54,26,55],[81,44,56,54,28,55],[83,44,58,55,29,56]],puff:[[70,49,51,58,29,66],[78,44,53,56,26,64],[80,42,56,56,26,64]],sprig:[[75,43,55,56,29,49],[77,39,57,55,31,51],[80,40,58,54,30,48]],flint:[[72,43,54,54,30,54],[74,42,54,54,29,55],[78,41,56,54,29,54]],ribbon:[[80,49,64,55,33,54],[81,47,64,54,33,53],[85,46,64,53,32,56]],coral:[[75,41,57,54,30,62],[81,35,61,52,27,66],[83,38,61,52,28,63]],acorn:[[72,36,51,51,30,63],[77,36,53,52,29,65],[80,37,54,52,31,65]],candle:[[60,49,50,64,33,75],[68,44,53,60,33,73],[70,41,54,59,35,72]],squall:[[78,47,59,56,30,71],[80,44,59,55,29,73],[82,35,61,55,27,70]],glacier:[[76,46,53,55,29,66],[79,44,54,54,29,65],[84,41,55,53,29,64]],orchid:[[77,39,56,56,28,76],[81,34,58,55,28,73],[84,34,58,54,30,69]],comet:[[78,47,62,52,31,48],[80,45,62,52,29,47],[83,44,63,52,36,44]],eclipse:[[76,48,56,56,28,71],[78,44,56,55,27,70],[80,36,58,52,27,70]]},Ct=(n,e)=>D0[n][e].map(t=>t/100),hf=["Common","Uncommon","Rare","Epic","Legendary"],Uc={ember:[0,"Cinder bars","Rosefire",-30,"#fff27a",...Ct("ember",1),4.7],brook:[0,"Tide pearls","Deepwater",34,"#aeffff",...Ct("brook",1),3.6],fern:[0,"Fern veins","Autumn",-46,"#ffef91",...Ct("fern",1),3.1],kite:[1,"Thunder forks","Volt blue",-56,"#fffb98",...Ct("kite",1),5.7],cinder:[1,"Forge plates","Brass",27,"#fff4b0",...Ct("cinder",1),3.3],opal:[2,"Lunar crescents","Orchid ice",66,"#ffe8ff",...Ct("opal",1),3.7,"Pearl orbit"],thicket:[2,"Blossom rings","Redwood",-32,"#ffadcc",...Ct("thicket",1),2.8,"Petal orbit"],aurora:[3,"Peacock eyes","Borealis",-97,"#87fffd",...Ct("aurora",1),4.2,"Aurora crest"],star:[4,"Solar flares","White flame",-43,"#ffffca",...Ct("star",1),4.9,"Solar crown"],sunroot:[1,"Sun petals","Wild lilac",-88,"#ffeffc",...Ct("sunroot",1),3.2],skytide:[3,"Cloud spirals","Dusk",53,"#fff5bb",...Ct("skytide",1),3.5,"Cloud crest"],jade:[4,"Crystal facets","Royal sapphire",60,"#ffe997",...Ct("jade",1),3.9,"Jade crown"],puff:[0,"Bubble rings","Raspberry mist",141,"#efffff",...Ct("puff",1),3.8],sprig:[0,"Vine curls","Maple blush",-112,"#f0ff92",...Ct("sprig",1),4.2],flint:[1,"Fault lines","Blue basalt",-152,"#ffca69",...Ct("flint",1),2.7],ribbon:[1,"Kite knots","Seafoam",-107,"#fff5ac",...Ct("ribbon",1),5.9],coral:[2,"Shell fans","Lagoon",-52,"#ffdbbe",...Ct("coral",1),3.9,"Reef orbit"],acorn:[2,"Oak scales","Mulberry",-68,"#d8ff8f",...Ct("acorn",1),2.6,"Amber orbit"],candle:[1,"Wax drops","Ice lantern",159,"#fff4af",...Ct("candle",1),4.6],squall:[2,"Gale chevrons","Rose thunder",91,"#fff575",...Ct("squall",1),3.4,"Voltage orbit"],glacier:[3,"Frost spires","Polar violet",72,"#dbffff",...Ct("glacier",1),2.9,"Rime crest"],orchid:[3,"Orchid masks","Sunset garden",-83,"#ffb4ef",...Ct("orchid",1),3.7,"Bloom crest"],comet:[4,"Meteor trails","Ghost fire",-153,"#ffe981",...Ct("comet",1),5.1,"Meteor crown"],eclipse:[4,"Moon sigils","Crimson dusk",105,"#ffe899",...Ct("eclipse",1),3.8,"Lunar crown"]}});var ff,Pr,ab,lb,cb,ub,Dc=Ye(()=>{kc();cf();uf();Nc();ff=[["Nest",0,0],["Ember Den",30,0],["Tide Hall",35,1],["Root Grove",40,2],["Storm Spire",50,3],["Forge",60,4],["Watchtower",75,5]],Pr={identity:Pc,dailyTeam:{ember:[106,22],brook:[112,20],fern:[126,18]},collection:{pageSize:8,families:[{id:"first",name:"First Flight",members:["ember","brook","fern","kite"],coins:30,food:12},{id:"roots",name:"Sunlit Roots",members:["ember","fern","sunroot"],coins:30,food:14},{id:"shallows",name:"Reed Pool",members:["brook","puff","sprig"],coins:40,food:16},{id:"forge",name:"Ember Forge",members:["cinder","flint","candle"],coins:55,food:20},{id:"gale",name:"Wind Riders",members:["kite","ribbon","squall","skytide"],coins:65,food:24},{id:"reef",name:"Crystal Reef",members:["opal","coral","jade"],coins:75,food:28},{id:"bloom",name:"Old Canopy",members:["thicket","acorn","orchid"],coins:75,food:28},{id:"polar",name:"Polar Night",members:["aurora","glacier","eclipse"],coins:90,food:32},{id:"stars",name:"Star Seekers",members:["star","comet","jade","eclipse"],coins:120,food:40}]},journey:{week:lf,levelXP:100,ranks:["Deckhand","Scout","Wayfinder","Cloud Rider","Navigator","Pathfinder","Sky Captain","Star Seeker","Windcaller","Windfarer"],chapters:[{title:"First Light",intro:"I\u2019m Mira. My compass went dark in the storm. Let\u2019s feed your crew and look for its first spark on Reed Beach.",tasks:[["beach","A spark in the sand","Win at Reed Beach.","wins",1,"map",40,20,0],["meal","A hungry friend","Feed any dragon one meal.","meals",1,"care",30,0,8],["farm","Roots in Tidehaven","Build a Farm on your island.","farms",1,"buildings",30,15,0]]},{title:"Ember Trail",intro:"That spark points inland. A warm den will keep our little ones safe while we search Ember Cave.",tasks:[["grow","Growing wings","Raise a dragon to level 2.","level",2,"care",30,0,12],["den","A roof for the crew","Build any elemental habitat.","dens",1,"buildings",30,25,0],["cave","Follow the embers","Clear the first three expeditions.","wins",3,"map",40,30,0]]},{title:"The Reef Bell",intro:"Hear that bell under the waves? Jadestream guards the second spark. Train at the Academy before taking on Mist Reef.",tasks:[["school","School on the shore","Build the Dragon Academy.","school",1,"buildings",30,20,0],["practice","A lesson in courage","Complete one Academy lesson.","lessons",1,"academy",40,0,16],["reef","Ring the bell","Defeat Jadestream at Mist Reef.","wins",4,"map",50,40,0]]},{title:"Through the Canopy",intro:"The compass points to a green flame. Claim Cinder Ridge and follow the old roots to Starflare\u2019s temple.",tasks:[["ridge","A wider horizon","Unlock Cinder Ridge.","ridge",1,"islands",40,35,0],["upgrade","Room to grow","Upgrade a building to level 2.","buildingLevel",2,"upgrade",40,0,18],["temple","The hidden flame","Defeat Starflare at Root Temple.","wins",8,"map",50,45,0]]},{title:"Northern Lights",intro:"We\u2019ve found a trail of stars above the trees. We need a strong flier to cross the clouds at Aurora Peak.",tasks:[["adult","A seasoned flier","Raise a dragon to level 12.","level",12,"care",40,0,24],["stars","Read the sky","Earn 18 campaign stars.","stars",18,"stars",50,40,0],["peak","Into Northsail","Reach and clear Aurora Peak.","wins",9,"map",50,50,0]]},{title:"The Last Beacon",intro:"One spark left. We\u2019ll need every lesson and the light from a hidden vault to guide Eclipsewing home.",tasks:[["scholar","All three arts","Clear all three Academy lessons.","lessons",3,"academy",50,0,30],["vault","Beyond the chart","Win any hidden trial.","trials",1,"trial",60,50,0],["beacon","Light the beacon","Win the Sky Guardian expedition.","wins",12,"map",70,60,0]]}],ending:"The compass shines again. Every dragon can follow its light home. Keep the helm, Keeper. The next chart is yours to draw.",side:[["pair","Two of a kind","Start a pair in the Nest.","pairs",1,"nest",30,15,0],["hatch","A little miracle","Hatch your first dragon.","hatched",1,"nest",40,0,20],["wild","Wild at heart","Hatch a Wild dragon.","wild",1,"wild",40,25,0],["friend","My favorite","Star a friend in the Sanctuary.","favorite",1,"sanctuary",20,0,8],["decor","Make it yours","Place a decoration.","decor",1,"decor",20,10,0],["twelve","A colorful crew","Discover 12 distinct species.","species",12,"book",50,35,0],["bay","The other shore","Unlock Petal Bay.","bay",1,"islands",50,45,0],["flock","Full flight","Raise three dragons to level 3.","flock",3,"care",50,0,25],["alltrials","Secrets of the isles","Win all three hidden trials.","trials",3,"trial",60,60,0]],honors:[["pilot","Reef Pilot","Win your first expedition.","wins",1,14,"#127e9b"],["bloom","Dawn Bloom","Reach Keeper level 2.","rank",2,10,"#bb4562"],["keeper","Nest Keeper","Hatch a dragon.","hatched",1,7,"#9254bc"],["sage","Academy Sage","Master all three lessons.","lessons",3,12,"#266cba"],["pioneer","Isle Pioneer","Reach Keeper level 5.","rank",5,0,"#149775"],["aurora","Aurora Rider","Reach Keeper level 7.","rank",7,2,"#ae5b2f"],["voyager","Sky Warden","Defeat Eclipsewing.","wins",12,8,"#813390"],["crown","Star Crown","Earn all 36 campaign stars.","stars",36,11,"#c98213"],["legend","Windfarer","Reach Keeper level 10.","rank",10,4,"#c43b28"],["elder","Dragon Elder","Raise a dragon to level 20.","level",20,9,"#008879"],["master","Eclipse Master","Complete all 12 Master expeditions.","master",12,3,"#534dba"],["zenith","Zenith","Earn all 36 Master stars.","masterStars",36,13,"#a95027"]]},genetics:{odds:{"00":[80,16,3,.9,.1],"01":[58,30,9,2.5,.5],"02":[30,40,25,4,1],"03":[20,35,30,12,3],"04":[10,25,35,22,8],11:[28,50,17,4,1],12:[14,40,35,9,2],13:[7,27,41,20,5],14:[3,17,37,33,10],22:[0,15,60,22,3],23:[0,9,41,42,8],24:[0,4,31,50,15],33:[0,0,20,65,15],34:[0,0,12,53,35],44:[0,0,5,35,60]},mutations:{"Alternate color":15,"Rare markings":8,"Special horns":5,"Unique wings":3,"Elemental aura":2,Albino:.5,Prismatic:.1},inheritancePoints:25,legendaryPoints:1,guaranteeAt:20,rewardStars:36,hpBonus:[0,2,4,6,8],atkBonus:[0,0,1,1,2],nicknameLimit:20},care:{beds:[1,2,3],secondHabitatWins:4,farmWins:[0,4,8],startFood:16,meals:4,serving:[4,6,8,10,12,14,16,18,21,24,27,30,34,38,42,46,50,54,60],yieldPercent:[100,125,150],crops:[{name:"Rubyberries",level:1,minutes:3,coins:0,food:8},{name:"Sungrain",level:2,minutes:10,coins:6,food:24},{name:"Moonplums",level:3,minutes:30,coins:15,food:48}]},land:{regions:[["Tidehaven",0,0,470,512],["Cinder Ridge",100,4,1250,276],["Petal Bay",180,8,1190,714]],millBonus:8,goods:[...ff.map((n,e)=>[...n,e===6?2:3,e===6?2:3,"Buildings",e]),["Market",25,0,3,2,"Buildings",9],["Windmill",55,2,3,3,"Buildings",16],["Dragon Fountain",30,1,2,2,"Decor",10],["Blossom Tree",15,0,2,2,"Decor",12],["Amethyst",20,2,2,2,"Decor",13],["Lantern",6,0,1,1,"Decor",14],["Garden Fence",8,0,2,1,"Decor",15],["Sun Guardian",120,8,3,3,"Decor",17],["Ancient Arch",45,3,3,2,"Decor",11],["Brush",10,0,2,2,"Obstacle",7],["Boulders",25,0,2,2,"Obstacle",8],["Ruins",50,0,2,2,"Obstacle",11],["Farm",25,0,3,3,"Buildings",18],["Dragon Academy",60,1,3,3,"Buildings",21]]},academy:{building:20,power:1,vitality:6,recovery:2,alternatives:{Fire:{technique:{name:"Smoke Screen",scale:1.02,weaken:.38,counters:1},skill:{name:"Phoenix Feather",scale:1.52,heal:19,expose:.18},ultimate:{name:"Forge Heart",scale:2.05,heal:26,weaken:.42,counters:2}},Water:{technique:{name:"Brine Fang",scale:1.2,expose:.12},skill:{name:"Riptide Spear",scale:1.83,expose:.27},ultimate:{name:"Tidal Lance",scale:2.49,expose:.32,refund:1}},Nature:{technique:{name:"Nectar Sip",scale:1.03,heal:12},skill:{name:"Snaring Vines",scale:1.48,freeze:!0},ultimate:{name:"Briar Storm",scale:2.36,burn:8,ticks:2,expose:.24}},Storm:{technique:{name:"Rain Charm",scale:1.04,heal:10},skill:{name:"Chain Spark",scale:1.56,burn:6,ticks:2,refund:1},ultimate:{name:"Thunder Ward",scale:2,freeze:!0,heal:19}}},student:{hp:100,atk:20},lessons:[{name:"Element Relay",objective:"Mark a rival, then trigger a combo with Tag Strike.",target:4,minTurns:4,hp:220,atk:10,focus:0},{name:"Break the Cage",objective:"Stop Briar Cage with your signature.",target:2,minTurns:2,hp:360,atk:14,focus:1},{name:"Final Blow",objective:"Knock out the rival with a direct ultimate.",target:5,minTurns:4,hp:80,atk:24,focus:0}]},phaseMs:1800*1e3,removal:{Kratt:10,Stein:25},plots:ff,buildStep:35,buildMax:3,hpBuff:6,atkBuff:2,shotMs:350,specialMs:590,powerInterval:3,powerScale:1.3,perfectFocus:2,duelHp:100,duelAtk:24,duelLimit:60,duelPoll:2200,growth:[1,5,12],evolutionMs:3e3,maxLevel:20,progression:{version:3,legacy:[1,5,8,12,15],firstFood:[8,12,20,36,42,52,66,86,88,100,116,156],replayFood:[12,14,16,20,22,24,26,30,32,36,40,48],suggested:[1,1,2,3,3,4,5,6,6,7,8,9],masterFirstCoins:120,masterReplayCoins:60,masterStarCoins:30,goals:{tag:"Use Tag Strike twice",guard:"Land a Perfect Guard",signature:"Cast two signatures",technique:"Use a technique",relay:"Switch the lead twice",ultimate:"Cast an ultimate",break:"Interrupt the guardian",survive:"Keep all three alive"}},mastery:{ranks:3,pointLevels:[2,7,12,15,20],fang:{title:"Sunfang",atk:2,threshold:.5,hunt:1.15,koFocus:1},scale:{title:"Tideguard",hp:12,bonusHeal:6,surviveHp:1},wing:{title:"Stormwing",startFocus:1,entryScale:.75,share:1}},advantageous:1.45,disadvantaged:.76,guardReduction:.42,guardHeal:8,precision:{sweepMs:1500,good:1.1,perfect:1.22,goodRadius:.17,perfectRadius:.075,centers:[.58,.71,.48,.63],feedbackMs:510},signatures:{ember:{kind:"Burning",burn:7,ticks:2},brook:{kind:"Frozen",freeze:!0},fern:{kind:"Mend",heal:20},kite:{kind:"Exposed",expose:.45},cinder:{kind:"Burning",burn:5,ticks:2,heal:7},opal:{kind:"Weakened",weaken:.3,counters:2,heal:6},thicket:{kind:"Weakened",weaken:.5,counters:2},aurora:{kind:"Exposed",expose:.25,refund:1},star:{kind:"Burning",burn:6,ticks:3},sunroot:{kind:"Mend",heal:14,refund:1},skytide:{kind:"Weakened",weaken:.35,counters:2,expose:.2},jade:{kind:"Frozen",freeze:!0,heal:6},puff:{kind:"Weakened",weaken:.65,counters:1,refund:1},sprig:{kind:"Mend",heal:12,expose:.3},flint:{kind:"Exposed",expose:.35,burn:6,ticks:1},ribbon:{kind:"Exposed",expose:.55},coral:{kind:"Mend",heal:24},acorn:{kind:"Weakened",weaken:.45,counters:1,heal:14},candle:{kind:"Burning",burn:9,ticks:1,refund:1},squall:{kind:"Weakened",weaken:.35,counters:3},glacier:{kind:"Frozen",freeze:!0,expose:.15},orchid:{kind:"Mend",heal:10,weaken:.25,counters:3},comet:{kind:"Burning",burn:12,ticks:1,expose:.25},eclipse:{kind:"Exposed",expose:.35,weaken:.5,counters:1}},abilities:{techniqueCost:1,ultimateCost:3,ultimateMs:820,techniques:{ember:{name:"Cinder Fang",scale:1.14,expose:.2},brook:{name:"Foam Guard",scale:1.06,weaken:.35,counters:1},fern:{name:"Briar Snare",scale:1.12,weaken:.25,counters:1},kite:{name:"Arc Needle",scale:1.1,burn:6,ticks:1},cinder:{name:"Copper Bash",scale:1.08,weaken:.3,counters:1},opal:{name:"Pearl Lance",scale:1.08,expose:.25},thicket:{name:"Thorn Toss",scale:1.16,expose:.15},aurora:{name:"Dawn Wind",scale:1.08,heal:9},star:{name:"Flare Lens",scale:1.04,expose:.28},sunroot:{name:"Solar Seed",scale:1.06,burn:4,ticks:2},skytide:{name:"Sail Cutter",scale:1.18,expose:.14},jade:{name:"Jade Coil",scale:1.12,weaken:.2,counters:2},puff:{name:"Dew Drop",scale:1.04,heal:12},sprig:{name:"Root Hook",scale:1.1,weaken:.3,counters:1},flint:{name:"Magma Bite",scale:1.12,burn:5,ticks:1},ribbon:{name:"Silk Current",scale:1.06,weaken:.22,counters:2},coral:{name:"Shell Echo",scale:1.1,expose:.23},acorn:{name:"Oak Spur",scale:1.08,expose:.24},candle:{name:"Lantern Kiss",scale:1.07,heal:10},squall:{name:"Wind Shear",scale:1.06,expose:.27},glacier:{name:"Ice Mirror",scale:1.1,heal:8},orchid:{name:"Petal Dart",scale:1.16,expose:.18},comet:{name:"Tail Sweep",scale:1.12,weaken:.27,counters:1},eclipse:{name:"Night Spark",scale:1.08,burn:5,ticks:2}},ultimates:{ember:{name:"Crown of Embers",scale:2.35,burn:10,ticks:2,expose:.2},brook:{name:"Winter Tide",scale:2.08,freeze:!0,heal:14},fern:{name:"Heart of the Grove",scale:2.12,heal:30,weaken:.35,counters:2},kite:{name:"Forked Horizon",scale:2.4,expose:.5,refund:1},cinder:{name:"Molten Aegis",scale:2.22,burn:8,ticks:2,weaken:.45,counters:1},opal:{name:"Moonlit Abyss",scale:2.2,weaken:.55,counters:2,heal:15},thicket:{name:"Ancient Grasp",scale:2.04,freeze:!0,expose:.38},aurora:{name:"Polar Tempest",scale:2.28,expose:.35,heal:18},star:{name:"Supernova",scale:2.48,burn:12,ticks:1,refund:1},sunroot:{name:"Solstice Bloom",scale:2.26,heal:25,refund:1},skytide:{name:"Eye of the Storm",scale:2.14,freeze:!0,expose:.28},jade:{name:"Emerald Maelstrom",scale:2.1,freeze:!0,weaken:.3,counters:2},puff:{name:"Fogbound Sea",scale:2.16,weaken:.6,counters:2,refund:1},sprig:{name:"Bramble Rush",scale:2.32,heal:16,expose:.34},flint:{name:"Caldera Crash",scale:2.36,expose:.4,burn:7,ticks:2},ribbon:{name:"Tempest Waltz",scale:2.3,expose:.6,weaken:.28,counters:1},coral:{name:"Song of the Deep",scale:2.06,heal:36,expose:.25},acorn:{name:"Ironwood Oath",scale:2.14,heal:24,weaken:.45,counters:2},candle:{name:"Everflame",scale:2.2,burn:9,ticks:3,heal:12},squall:{name:"Hurricane Fang",scale:2.34,weaken:.45,counters:2,refund:1},glacier:{name:"Absolute Zero",scale:2.02,freeze:!0,refund:1},orchid:{name:"Garden of Dreams",scale:2.08,freeze:!0,heal:15},comet:{name:"Orbital Blaze",scale:2.55,burn:10,ticks:1,expose:.16},eclipse:{name:"Total Eclipse",scale:2.24,expose:.5,weaken:.4,counters:2}},combos:{FireWater:{name:"Steam Burst",bonus:18},FireNature:{name:"Wildfire",burn:10,ticks:2},FireStorm:{name:"Thunderclap",expose:.55},NatureWater:{name:"Bloom",heal:24},StormWater:{name:"Static Surge",weaken:.5,counters:2},NatureStorm:{name:"Tailwind",refund:1,heal:8}}},tag:{bannerMs:500,cost:1,opener:.55,finisher:.85,knockoutFocus:1},focusMax:3,skillCost:2,skillMultiplier:1.72,switchReduction:.78,victoryBase:40,firstClearBonus:40,medalReward:20,scoreBase:1e3,scorePerTurn:22,scorePerHp:3,maxTurns:70,elements:["Fire","Water","Nature","Storm"],strong:{Fire:"Nature",Nature:"Storm",Storm:"Water",Water:"Fire"},dragons:[{id:"ember",name:"Embertail",element:"Fire",skill:"Solar Burst",color:"#ee8254",accent:"#ffcf6d",unlock:0,form:0},{id:"brook",name:"Reedwing",element:"Water",skill:"Tidal Wave",color:"#55beca",accent:"#a7f5e9",unlock:0,form:1},{id:"fern",name:"Mossback",element:"Nature",skill:"Primal Force",color:"#80b56a",accent:"#dbec9b",unlock:0,form:2},{id:"kite",name:"Galespark",element:"Storm",skill:"Thunder Trail",color:"#a89ce5",accent:"#ecdeff",unlock:1,form:3},{id:"cinder",name:"Copperhide",element:"Fire",skill:"Flame Crown",color:"#c56751",accent:"#ffd083",unlock:3,form:2},{id:"opal",name:"Pearlfin",element:"Water",skill:"Moon Current",color:"#668cd6",accent:"#d2f8ff",unlock:5,form:3},{id:"thicket",name:"Barkhorn",element:"Nature",skill:"Giant Root",color:"#557e62",accent:"#c8f3a1",unlock:7,form:0},{id:"aurora",name:"Northsail",element:"Storm",skill:"Sky Rift",color:"#9775c8",accent:"#ffb9ec",unlock:9,form:1},{id:"star",name:"Starflare",element:"Fire",skill:"Starfall",color:"#ef9c6a",accent:"#fff5ba",unlock:12,form:3},{id:"sunroot",name:"Sunroot",element:"Nature",skill:"Sun Bloom",color:"#dbab67",accent:"#edecaa",unlock:0,form:2,recipe:["ember","fern"]},{id:"skytide",name:"Skytide",element:"Storm",skill:"Cloudburst",color:"#78b7d6",accent:"#e0c6ff",unlock:6,form:1,recipe:["brook","kite"]},{id:"jade",name:"Jadestream",element:"Water",skill:"Jade Flood",color:"#53bca0",accent:"#d8ffbb",unlock:10,form:0,recipe:["fern","opal"]},{id:"puff",name:"Mistpuff",element:"Water",skill:"Bubble Barrage",color:"#62cdc9",accent:"#d0ffff",unlock:0,form:1,recipe:["ember","brook"],lore:"Mistpuff carries fresh rain in its cheeks and sneezes tiny clouds when startled."},{id:"sprig",name:"Sprigstep",element:"Nature",skill:"Briar Leap",color:"#70cb9a",accent:"#dcffab",unlock:1,form:2,recipe:["brook","fern"],lore:"A trail of curled ferns marks every shortcut Sprigstep takes through the woods."},{id:"flint",name:"Flintjaw",element:"Fire",skill:"Basalt Break",color:"#e57848",accent:"#ffba6a",unlock:3,form:0,recipe:["ember","cinder"],lore:"Flintjaw taps its heavy tail against the cliffs to hear where the lava runs."},{id:"ribbon",name:"Ribbonbolt",element:"Storm",skill:"Static Spiral",color:"#b98ee4",accent:"#ffe7ff",unlock:2,form:3,recipe:["ember","kite"],lore:"Sailors watch its fluttering horns to spot a change of wind before the sails turn."},{id:"coral",name:"Coralbell",element:"Water",skill:"Reef Chime",color:"#5f8cdb",accent:"#ffaea7",unlock:5,form:1,recipe:["brook","opal"],lore:"The shell on its tail rings at low tide to guide stranded reef fish home."},{id:"acorn",name:"Acornshield",element:"Nature",skill:"Oakwall Roll",color:"#ab6939",accent:"#cded75",unlock:7,form:2,recipe:["fern","thicket"],lore:"Acornshield curls around fallen seeds until their first roots take hold."},{id:"candle",name:"Candlewick",element:"Fire",skill:"Wick Flare",color:"#eaa447",accent:"#fff1bc",unlock:4,form:0,recipe:["cinder","fern"],lore:"On foggy nights Candlewick perches on the pier and lights the last boat in."},{id:"squall",name:"Squallfin",element:"Storm",skill:"Gale Sweep",color:"#6168ba",accent:"#fff382",unlock:6,form:3,recipe:["kite","cinder"],lore:"One sweep of its fins parts a rainstorm just long enough for the gulls to pass."},{id:"glacier",name:"Glacierune",element:"Water",skill:"Crystal Surge",color:"#85bde5",accent:"#e3ffff",unlock:9,form:1,recipe:["opal","aurora"],lore:"Each winter a new blue line freezes into its crest, recording the coldest night."},{id:"orchid",name:"Orchidveil",element:"Nature",skill:"Petal Veil",color:"#53b897",accent:"#ff9dde",unlock:8,form:2,recipe:["thicket","opal"],lore:"When its frill opens at dusk, moths gather to dance in the perfumed air."},{id:"comet",name:"Cometmane",element:"Fire",skill:"Meteor Pounce",color:"#ed5355",accent:"#ffe88b",unlock:12,form:0,recipe:["star","cinder"],lore:"Its fiery mane sheds gold sparks that drift over Tidehaven like a shower of stars."},{id:"eclipse",name:"Eclipsewing",element:"Storm",skill:"Midnight Arc",color:"#625faa",accent:"#ffdd76",unlock:11,form:3,recipe:["aurora","kite"],lore:"At midnight it stretches its wings across the bay and traces lost constellations."}].map(n=>({...n,...Ic(n.id)})),atlas:{starsToReveal:6,trialFood:30,miniHp:12,miniAtk:2,bossHp:24,bossAtk:3,ward:.65,rootGuard:.8,stormFury:1.18},encounters:{threshold:.7,repeat:3,expose:.25,surgeMs:650,guardians:{ward:{name:"Riptide",window:1,scale:1.45,drain:1,hint:"Guard",element:"Water"},root:{name:"Briar Cage",window:2,scale:1.35,restore:10,hint:"Skill or Tag on Starflare",element:"Nature"},fury:{name:"Nightfall",window:1,scale:1.55,hint:"Switch or Tag",element:"Storm"}}},trials:[{name:"Sunken Vault",region:"Tidehaven",foes:["coral","puff","skytide"],hp:98,atk:24,target:15,boss:2,trial:0,coins:100},{name:"Thorn Maze",region:"Mosscrest",foes:["acorn","sunroot","orchid"],hp:175,atk:34,target:20,boss:2,trial:1,coins:160},{name:"Midnight Rift",region:"Northsail",foes:["glacier","squall","comet"],hp:245,atk:45,target:25,boss:2,trial:2,coins:220}],masterStages:[["Glasswater","puff sprig flint",218,43,22,10,60,156,"tag"],["Thunder Bay","aurora ribbon coral",226,45,23,10,66,182,"guard"],["Ashen Keep","candle jade cinder",231,46,25,11,72,208,"signature","mini"],["Tidal Crown","opal comet jade",250,47,24,12,80,234,"break","ward"],["Thornwatch","orchid acorn kite",256,49,25,12,86,254,"technique"],["Moon Garden","coral ember thicket",268,50,26,13,94,280,"relay"],["Blazing Grove","sunroot squall glacier",279,51,27,14,100,304,"ultimate","mini"],["Solar Thorn","ribbon opal star",290,52,27,15,108,336,"break","root"],["Frostline","glacier sprig squall",298,53,27,15,116,358,"signature"],["Falling Stars","star comet candle",300,55,26,16,124,390,"survive"],["Storm Citadel","skytide fern aurora",314,57,29,17,132,414,"tag","mini"],["Last Eclipse","jade star eclipse",326,59,30,18,148,480,"break","fury"]].map(([n,e,t,i,r,s,o,a,c,l],u)=>({name:n,foes:e.split(" "),hp:t,atk:i,target:r,level:s,food:o,firstFood:a,goal:c,master:u,region:["Tidehaven","Mosscrest","Northsail"][Math.floor(u/4)],...l?{trait:l,boss:2}:{}})),stages:[{name:"Reed Beach",region:"Tidehaven",foes:["brook","fern","ember"],hp:25,atk:15,target:7},{name:"Wind Pass",region:"Tidehaven",foes:["kite","fern","puff"],hp:53,atk:16,target:12},{name:"Ember Cave",boss:2,trait:"mini",region:"Tidehaven",foes:["ember","fern","flint"],hp:68,atk:21,target:13},{name:"Mist Reef",boss:2,trait:"ward",region:"Tidehaven",foes:["brook","kite","jade"],hp:86,atk:25,target:16},{name:"Verdant Ridge",region:"Mosscrest",foes:["fern","cinder","ribbon"],hp:102,atk:26,target:17},{name:"Pearl Strait",region:"Mosscrest",foes:["opal","kite","ember"],hp:123,atk:28,target:19},{name:"Scorched Woods",boss:2,trait:"mini",region:"Mosscrest",foes:["cinder","thicket","brook"],hp:144,atk:31,target:20},{name:"Root Temple",boss:2,trait:"root",region:"Mosscrest",foes:["thicket","fern","star"],hp:166,atk:34,target:22},{name:"Aurora Peak",region:"Northsail",foes:["aurora","kite","cinder"],hp:178,atk:36,target:22},{name:"Moon Lake",region:"Northsail",foes:["opal","aurora","thicket"],hp:197,atk:39,target:24},{name:"Stargate",boss:2,trait:"mini",region:"Northsail",foes:["star","opal","cinder"],hp:218,atk:43,target:25},{name:"Sky Guardian",boss:2,trait:"fury",region:"Northsail",foes:["thicket","aurora","eclipse"],hp:241,atk:46,target:27}]},ab=Pr.genetics,lb=Pr.mastery,cb=Pr.abilities,ub=Pr.academy});var df,U0,pf,ir,ct,fs=Ye(()=>{Dc();Nc();kc();df=Object.freeze([...hf]),U0={voltclaw:["Voltclaw",0,"Assassin","Forked Spark","Live Current","The first hit deals 12% more damage."],ashdrift:["Ashdrift",0,"Controller","Drifting Haze","Soft Landing","Reduce the first hit taken by 10%."],cinderwing:["Cinderwing",1,"Bruiser","Coal Fan","Afterburn","A successful spell leaves a 4 HP burn for two turns."],duskfire:["Duskfire",2,"Mage","Black Flame","Last Light","Spells deal 18% more damage against a burning target."],nightveil:["Nightveil",0,"Controller","Ghostlight","Cold Shadow","Reduce incoming spell damage by 10%."],wraith:["Wraith",3,"Controller","Veil of Mists","Fade Away","The first strike below half health deals 40% less damage."],sunburst:["Sunburst",2,"Mage","Arc Flash","Solar Flare","A full focus bar boosts spell damage by 18%."],tempest:["Tempest",2,"Controller","Charged Cloud","Static Fog","A marked rival deals 18% less damage."],nightbolt:["Nightbolt",3,"Assassin","Silent Bolt","Night Hunt","Deal 24% more damage to a rival below half health."],brine:["Brinespark",1,"Healer","Salt Surge","Conductivity","When a spell lands, restore 8 HP to the weakest ally."],briar:["Briarthorn",2,"Tank","Thorn Ward","Backlash","Reflect 8 HP on the first direct hit each turn."],umbra:["Umbracrown",4,"Mage","Total Eclipse","Crown of Dusk","Spells against marked foes deal 25% more damage and restore 12 HP."]},pf=[["ember","Fire",106,"","Banked heat","Attack","One of the two flame keepers in your first nest."],["brook","Water",103,"","River sense","HP","A spring healer in your first nest."],["fern","Nature",110,"","Thick hide","HP","A guardian from the first grove in your nest."],["voltclaw","Electric",108,"","Quick paws","Attack","The striped hunter in your first nest."],["ashdrift","Smoke",104,"ember brook","Soft wings","HP","Cool a flame with river water. Catch the smoke before it clears."],["cinderwing","Fire Smoke",133,"ember ember","Hot ash","Attack","Bring together two different Embertails. One flame smoulders inside the other."],["duskfire","Fire Dark",159,"ember cinderwing","Night sight","Attack","Return the smoky flame to a pure flame. The embers turn black."],["nightveil","Dark",111,"ashdrift duskfire","Silent flight","Attack","Let pure smoke smother the last light in a black flame."],["wraith","Smoke Dark",198,"ashdrift nightveil","Mist walker","HP","Give the drifting smoke a shadow of its own."],["sunburst","Fire Electric",163,"ember voltclaw","Superheated","Attack","Send a striped hunter\u2019s spark through a living flame."],["tempest","Smoke Electric",155,"ashdrift voltclaw","Cloud runner","Attack","Charge a cloud of pure smoke with the striped hunter."],["nightbolt","Dark Electric",202,"nightveil voltclaw","Silent strike","Attack","Send a spark through the blue ghost flame of the night."],["brine","Water Electric",129,"brook voltclaw","Salt scales","HP","A river healer and a striped hunter cross paths in the surf."],["briar","Nature Dark",166,"fern nightveil","Barbed hide","HP","Grow thorns where the forest meets the blue ghost flame."],["umbra","Dark Smoke Electric",248,"wraith nightbolt","Eclipse bearer","Attack","Bind the ghost of the mist to the lightning that hunts after dusk."],["kite","Storm",131,"brook tempest","Tailwind","Attack","Rain falls when a river meets a charged cloud. Follow the wind."],["cinder","Fire Earth",139,"ember ashdrift","Copper scales","HP","Temper glowing ash in the heat of an Embertail."],["opal","Water Light",161,"brook brine","Pearl scales","HP","Let a river healer wash the salt from a charged pearl."],["thicket","Nature Earth",165,"fern sunroot","Rooted","HP","Return the sun-warmed roots to the first grove to grow a horned oak."],["aurora","Storm Light",207,"kite opal","Polar wind","Attack","Carry the light of a pearl into a thundercloud."],["star","Fire Light",246,"sunburst aurora","Starlight","Attack","Bring the sun\u2019s electric flare to the northern lights."],["sunroot","Nature Fire",134,"ember fern","Sun fed","HP","Warm the forest guardian with a little living fire."],["skytide","Water Storm",194,"brook kite","Rain caller","HP","Lift river water on the wings of a storm."],["jade","Water Nature",242,"brook orchid","Jade scales","HP","Bathe the dusk orchid in the first river until its scales turn to jade."],["puff","Water Smoke",105,"brook ashdrift","Bubble breath","Attack","Send smoke back over the river until it becomes a fine mist."],["sprig","Nature Water",108,"brook fern","Spring step","Attack","Water the first grove to wake its smallest sprout."],["flint","Earth Fire",137,"ember cinder","Basalt hide","HP","Heat the copper guardian in a pure flame until the rocks split."],["ribbon","Storm Fire",132,"ember kite","Wind dancer","Attack","Let the storm catch a flame and pull it into a ribbon."],["coral","Water Light",158,"brook opal","Reef call","HP","A river healer can make a moon pearl ring like a bell."],["acorn","Nature Earth",164,"fern thicket","Oak plates","HP","Bring the horned oak back to its first grove for shelter."],["candle","Fire Nature",130,"cinder fern","Wax coat","HP","A copper spark and leaves can keep a tiny flame alive."],["squall","Storm Earth",168,"kite cinder","Gust rider","Attack","Let a storm catch the edge of a copper shell."],["glacier","Ice Light",199,"opal aurora","Glacial shell","HP","Chill a moon pearl under the northern lights."],["orchid","Nature Light",201,"thicket opal","Night bloom","HP","A horned tree flowers when a moon pearl opens."],["comet","Fire Earth Light",252,"star cinder","Meteor core","Attack","Wrap a burning star in copper and cast it across the sky."],["eclipse","Storm Dark Light",255,"aurora kite","Night sky","HP","Fold the northern lights back into their first storm."]],ir=Object.freeze(pf.map(n=>n[0])),ct=Object.freeze(Object.fromEntries(pf.map(([n,e,t,i,r,s,o],a)=>{let c=Pr.dragons.find(M=>M.id===n),[l,u,h,d,m,y]=c?[c.name,Uc[n][0],c.role,c.skill,c.passive.name,af(n)]:U0[n],g=Object.freeze(i?i.split(" "):[]),p=Object.freeze(e.split(" ")),f={Tank:.69,Bruiser:.57,Controller:.53,Mage:.41,Healer:.54,Assassin:.35}[h],w=(u+1)*(s==="HP"?4:1),b=Math.round(2*t*f)+(s==="HP"?w:0),x=Math.round(t*(1-f)/2)+(s==="Attack"?w:0);return[n,Object.freeze({id:n,no:a+1,name:l,tier:u,rarity:df[u],elements:p,role:h,skill:d,trait:r,traitStat:s,traitBonus:w,passive:m,effect:y,power:t,hp:b,attack:x,parents:g,hint:o})]})))});function N0(n,e){return!uo.has(n)||!uo.has(e)?null:Fc.get(gf(n,e))??null}function F0(){return{version:2,roster:Bc.map((e,t)=>({id:t+1,species:e,parents:[],generation:0}))}}function mf(n,e){if(!Number.isSafeInteger(e)||e<1||e>n.roster.length)return null;let t=n.roster[e-1];return t?.id!==e||!uo.has(t.species)||!Number.isSafeInteger(t.generation)||t.generation<0?null:t}function B0(n,e,t){if(!xf(n)||e===t)return null;let i=mf(n,e),r=mf(n,t);if(!i||!r)return null;let s=N0(i.species,r.species);return s?{id:n.roster.length+1,species:s,parents:[Math.min(e,t),Math.max(e,t)],generation:1+Math.max(i.generation,r.generation)}:null}function yf(n){let e=F0();try{let t=typeof n=="string"?JSON.parse(n):n;if(!xf(t))return e;for(let i of e.roster){let r=t.roster[i.id-1];if(r?.id!==i.id||r.species!==i.species||!Array.isArray(r.parents)||r.parents.length)return e}for(let i=Bc.length;i<t.roster.length;i++){let r=t.roster[i];if(r?.id!==i+1||!Array.isArray(r.parents)||r.parents.length!==2)break;let s=B0(e,r.parents[0],r.parents[1]);if(!s||r.species!==s.species)break;e.roster.push(s)}}catch{}return e}var Bc,uo,gf,Fc,xf,vf=Ye(()=>{fs();Bc=["ember","ember","brook","fern","voltclaw"],uo=new Set(ir),gf=(n,e)=>JSON.stringify(n<e?[n,e]:[e,n]),Fc=new Map;for(let n of ir){let{parents:e}=ct[n];if(!e.length)continue;let[t,i]=e,r=gf(t,i);if(e.length!==2||!uo.has(t)||!uo.has(i)||Fc.has(r))throw new Error("Invalid or duplicate family recipe for "+n);Fc.set(r,n)}xf=n=>n?.version===2&&Array.isArray(n.roster)&&n.roster.length>=Bc.length});function _f(n,e){if(n.physical)return 1;let t=ct[e.id].elements,i=n.element,r=t.some(o=>ca[i]?.includes(o)),s=t.some(o=>o===i||ca[o]?.includes(i));return r===s?1:r?Oc:zc}function ua(n,e){if(!n?.hp)return!1;if(!e)return!0;let t=ct[n.id].elements;return(!e.only||t.some(i=>e.only.includes(i)))&&!t.some(i=>e.except?.includes(i))}function bf(n,e,t){if(!t)return[];let i=n.map((r,s)=>s).filter(r=>r!==e&&ua(n[r],t.filter));return t.mode==="weakest"?i.sort((r,s)=>n[r].hp-n[s].hp).slice(0,1):i}var Oc,zc,ca,Vc=Ye(()=>{fs();Oc=1.45,zc=.76,ca=Object.freeze({Fire:["Nature"],Nature:["Electric"],Electric:["Water","Dark"],Water:["Fire"],Dark:["Smoke"],Smoke:["Nature"]})});var O0,Hc,Mf=Ye(()=>{O0={ember:{name:"Inferno",badge:"Inferno",element:"Fire",power:.94,ignite:7,kindle:18,hint:"Burning? +18 base",desc:"Add 18 base damage if already burning. Burn for 7 HP twice."},brook:{name:"Healing Rain",badge:"Rain",element:"Water",ally:!0,heal:26,splashHeal:6,veil:45,hint:"Heal team \xB7 45% Veil",desc:"Heal one ally for 26 and the others for 6. Give the target 45% Veil. Cleanse all burns, poison, Haze and Freeze. Your healing passive also triggers."},fern:{name:"Thorn Armor",badge:"Thorns",element:"Nature",ally:!0,ward:65,thorns:22,hint:"Block 65% \xB7 Return 22",desc:"Guard one ally against 65% of the next direct hit. Return 22 HP of damage to the attacker when hit."},voltclaw:{name:"Storm Cage",badge:"Stun",element:"Electric",power:.65,interrupt:!0,hint:"Stop the next attack",desc:"Stun the announced attacker to cancel its move. Against another rival, drain one focus instead."},ashdrift:{name:"Venom Cloud",badge:"Venom",element:"Smoke",power:.74,poison:9,hint:"Poison \xB7 9 HP \xD7 3",desc:"Poison a rival for 9 HP after each of its team\u2019s next three actions. Poison stacks with Burn."},cinderwing:{name:"Ember Slash",badge:"Slash",element:"Fire",power:.84,spread:{mode:"all",scale:.31},hint:"Cleave \xB7 Burn all hits",desc:"Cleave the whole enemy team. Each side hit uses 31% of attack. Each hit leaves a burn."},duskfire:{name:"Detonate",badge:"Burst",element:"Fire",power:1.03,detonate:18,hint:"Spend Burn or Poison",desc:"Consume all remaining Burn and Poison on one target. Add 18 plus their remaining damage to the base hit."},nightveil:{name:"Shadow Step",badge:"Step",element:"Dark",power:1.18,pierce:!0,hint:"Pierce all shields",desc:"Slip past Ward, Veil and Thorns. Strip all three before striking. Dodge can still evade it."},wraith:{name:"Frostbite",badge:"Frost",element:"Smoke",power:.91,freeze:!0,hint:"Next hit +40%",desc:"Freeze a rival. The next direct hit breaks the ice and deals 40% more damage, even from another dragon."},nightbolt:{name:"Storm Reap",badge:"Reap",element:"Electric",power:1.09,harvest:!0,hint:"KO \xB7 +1 team focus",desc:"A knockout gives each survivor on your team one focus. Your finisher passive applies below half HP."},umbra:{name:"Soul Tide",badge:"Drain",element:"Dark",power:.81,spread:{mode:"all",scale:.25},leech:7,hint:"Drain up to 7 per hit",desc:"Strike all rivals and drain up to 7 HP per foe hit. Each side hit uses 25% of attack."}},Hc=Object.freeze(Object.fromEntries(Object.entries(O0).map(([n,e])=>(e.spread&&Object.freeze(e.spread),[n,Object.freeze({...e,cost:1,cooldown:2})]))))});function Wt(n){if(!Ir.includes(n))throw new RangeError("Unknown arena species");return fa[n]}function wf(n){let{hp:e,attack:t}=Wt(n);return{id:n,hp:e,max:e,attack:t,focus:1,mark:null,markBy:null,burn:0,ticks:0,haze:!1,ward:0,veil:0,dodge:!1,struck:!1,hit:!1,faded:!1,cooldown:0,freeze:!1,poison:0,poisonTicks:0,thorns:0}}function da(n=["ember","brook","voltclaw"],e=0){if(!Number.isInteger(e)||!Fi[e])throw new RangeError("Unknown arena");if(!Array.isArray(n)||n.length!==3||new Set(n).size!==3||![...n].every(t=>Ir.includes(t)))throw new RangeError("Pick three different arena species");return{teams:[n.map(wf),Fi[e].foes.map(wf)],arena:e,turn:0,winner:null}}function Xc(n){if(!n.hp)return[];let e=[],t=(i,r)=>e.push({name:i,desc:r});return n.mark&&t(n.mark+" mark","The next spell gains 20% damage or triggers a combo."),n.freeze&&t("Freeze","The next direct hit breaks the ice for 40% more damage."),n.poisonTicks&&t("Poison","Lose "+n.poison+" HP after each action by your team. "+n.poisonTicks+" left."),n.thorns&&t("Thorns","Return "+n.thorns+" damage on the next direct hit."),n.ticks&&t("Burn","Lose "+n.burn+" HP after each action by your team. "+n.ticks+" left."),n.dodge&&t("Dodge","Avoid the next direct hit and its effects."),n.haze&&t("Haze","Next attack deals half damage."),n.ward&&t("Ward","Block "+n.ward+"% of the next hit."),n.veil&&t("Veil","Block "+n.veil+"% of the next spell."),e}function fo(n,e,t,i=0){return fa[n.teams[i][e].id].moves[t].ally?i:1-i}function Rf(n,e,t){let i=n?.teams?.[t]?.[e?.actor];if(n?.winner!==null||!Number.isInteger(e?.actor)||!Number.isInteger(e.target)||!ho.includes(e.move)||!i?.hp)return!1;let r=fa[i.id].moves[e.move],s=fo(n,e.actor,e.move,t);return(e.targetSide===void 0||e.targetSide===s)&&ua(n.teams[s][e.target],r.filter)&&i.focus>=r.cost&&(!r.cooldown||!i.cooldown)}function kr(n,e){return!!Rf(n,e,0)}function Af(n){let e=n.teams.map(t=>t.some(i=>i.hp));return!e[0]||!e[1]?e[0]?0:e[1]?1:2:null}function vi(n){let e=Q0(n);if(!e)return null;let t=n.teams[1][e.actor],i=t.id==="wraith"&&e.move==="skill"&&!t.mark&&!t.dodge;return n.arena>0&&n.turn%5===2&&!i&&!t.cooldown&&t.focus&&e.move!=="ultimate"&&!Hc[t.id].ally?{...e,move:"signature"}:e}function Q0(n){if(!n||n.winner!==null)return null;let[e,t]=n.teams,i=n.turn,r=Vn(t),s=Vn(e);if(!r.length||!s.length)return null;if(n.arena===0){let u=r[i%r.length],h=s[(i+1)%s.length],d=t[u],m=d.focus>=3?"ultimate":d.focus&&i%2?"skill":"attack";return{actor:u,target:h,move:m}}if(n.arena===1){let u=r[Math.floor(i/2)%r.length],h=s[Math.floor(i/2)%s.length],d=t[u];return{actor:u,target:h,move:i%6===2?"attack":d.focus>=3?"ultimate":d.focus&&e[h].mark?"skill":"mark"}}let o=s.sort((u,h)=>+!!e[h].mark-+!!e[u].mark||e[u].hp-e[h].hp)[0],a=r.find(u=>t[u].focus===3);if(a!==void 0)return{actor:a,target:o,move:"ultimate"};let c=r.find(u=>t[u].id==="nightbolt");if(c!==void 0&&e[o].hp<=t[c].attack*1.24)return{actor:c,target:o,move:"attack"};if(t[r[0]].id==="wraith"&&t[r[0]].focus)return{actor:r[0],target:o,move:"skill"};let l=r.find(u=>t[u].focus&&e[o].mark);return l!==void 0?{actor:l,target:o,move:"skill"}:{actor:r[i%r.length],target:o,move:"mark"}}function Ef(n,e,{actor:t,target:i,move:r},s=null){let o=W0(n),a=o.teams[e],c=o.teams[1-e],l=a[t],u=l.id,h=fa[u].moves[r],d=Z0(r),m=r==="ultimate",y=r==="signature",g=[],p={side:e,actor:t,target:i,move:r,element:h.element,targetSide:h.ally?e:1-e,after:o,events:g},f=(N,D,G,U=0)=>g.push({side:N,index:D,delta:U,label:G}),w=()=>f(e,t,ct[u].passive),b=(N,D,G)=>{let U=a[N];if(!U?.hp)return 0;let O=Math.min(D,Wc(U));return O?(U.hp+=O,f(e,N,G,O),O):0},x=(N,D,G,U,O)=>{let $=o.teams[N][D];if(!$.hp)return 0;let se=Math.min($.hp,Math.max(1,Math.round(G)));return $.hp-=se,f(N,D,U,-se),O!==void 0&&(g[g.length-1].factor=O),se},M=N=>{c[N]?.hp&&!c[N].haze&&(c[N].haze=!0,f(1-e,N,"Haze"))},_=(N,D,G)=>{for(let U of Vn(a))a[U][N]<D&&(a[U][N]=D,a[U][N+"By"]=u,f(e,U,G))},T=N=>{for(let D of N)D.cooldown&&D.cooldown--},E=N=>{for(let D of Vn(o.teams[N])){let G=o.teams[N][D];for(let[U,O,$]of[["ticks","burn","Burn"],["poisonTicks","poison","Poison"]])!G.hp||!G[U]||(x(N,D,G[O],$),g.at(-1).upkeep=!0,g.at(-1).source=G[O+"By"],--G[U]||(G[O]=0))}};if(T(a),l.cooldown=h.cooldown||l.cooldown,l.focus=Math.min(3,l.focus+(r==="attack"?1:r==="mark"?2:-h.cost)),h.ally){let N=a[i];if(h.ward&&(N.ward<h.ward&&(N.wardBy=u),N.ward=Math.max(N.ward,h.ward),N.thornsBy=u,N.thorns=h.thorns,f(e,i,"Thorns")),h.heal){for(let D of Vn(a)){let G=a[D];(G.ticks||G.poisonTicks||G.freeze||G.haze)&&(G.ticks=G.burn=G.poison=G.poisonTicks=0,G.haze=G.freeze=!1,f(e,D,"Cleanse")),b(D,D===i?h.heal:h.splashHeal,h.name)}N.veil<h.veil&&(N.veilBy=u),N.veil=Math.max(N.veil,h.veil),f(e,i,"Veil"),b(Tf(a),14,ct[u].passive)}return E(e),o.winner=Af(o),p}let v=l.haze;v&&(l.haze=!1,f(e,t,"Haze"));let S=0,A=0,R;function I(N,D,G,U=!1){let O=c[N];if(!O?.hp)return 0;let $=Me=>f(1-e,N,Me);if(O.dodge)return O.dodge=!1,$("Dodge"),0;let se=U&&d&&O.mark,de=O.ticks>0,oe=D;U&&h.kindle&&O.ticks&&(oe+=h.kindle,$("Kindle")),U&&h.detonate&&(O.ticks||O.poisonTicks)&&(oe+=h.detonate+O.burn*O.ticks+O.poison*O.poisonTicks,O.ticks=O.burn=O.poisonTicks=O.poison=0,$("Detonate")),O.freeze&&(O.freeze=!1,oe*=1.4,$("Shatter")),v&&(oe*=.5),u==="ember"&&l.hp*2<=l.max&&(oe*=1.22,w()),u==="voltclaw"&&!l.struck&&(oe*=1.12,w()),u==="nightbolt"&&Gc(O)&&(oe*=1.24,w()),u==="duskfire"&&d&&de&&(oe*=1.18,w()),u==="umbra"&&se&&(oe*=1.25,w()),l.struck=!0,se&&(p.combo=H0.get(Cf(se,h.element))||"Mark burst",oe*=p.combo==="Steam Burst"?1.5:1.2,O.markBy!==u&&a.some(Me=>Me.id===O.markBy)&&p.combo!=="Mark burst"&&(oe*=z0,p.critical=!0,p.setupBy=O.markBy),O.mark=O.markBy=null);let Q=1;O.id==="fern"&&(Q*=.82,$(ct.fern.passive)),O.id==="ashdrift"&&!O.hit&&(Q*=.9,$(ct.ashdrift.passive)),O.id==="nightveil"&&d&&(Q*=.9,$(ct.nightveil.passive)),O.id==="wraith"&&Gc(O)&&!O.faded&&(Q*=.6,O.faded=!0,$(ct.wraith.passive)),O.hit=!0,h.pierce&&(O.ward||O.veil||O.thorns)&&(O.ward=O.veil=O.thorns=0,$("Pierce")),O.thorns&&(R=O.thornsBy,S+=O.thorns,O.thorns=0);let j=_f(h,O),pe=()=>Math.min(O.hp,Math.max(1,Math.round(oe*Q*j))),ae=(Me,yt)=>{let F=pe();Q*=1-O[Me]/100,O[Me]=0,$(yt),Object.assign(g.at(-1),{source:O[Me+"By"],saved:F-pe()})};O.ward&&ae("ward","Ward"),O.veil&&d&&ae("veil","Veil");let me=x(1-e,N,oe*Q*j,G,j);if(U&&p.critical&&(g.at(-1).critical=!0),h.leech&&(A+=Math.min(me,h.leech)),u==="umbra"&&se&&b(t,12,ct.umbra.passive),!O.hp){if(U&&h.harvest)for(let Me of Vn(a))a[Me].focus>=3||(a[Me].focus++,f(e,Me,"+1 focus"));return u==="nightbolt"&&r==="skill"&&(l.focus++,f(e,t,"+1 focus")),me}if(r==="mark"&&(O.mark=h.element,O.markBy=u,$(h.element+" mark")),d){let Me=h.ignite||(u==="ember"?m?10:6:u==="cinderwing"?4:u==="duskfire"&&m?7:0);Me&&(O.burnBy=u,O.burn=Me,O.ticks=2,$(u==="cinderwing"?ct[u].passive:"Burn")),u==="duskfire"&&!m&&!y&&O.ticks&&(O.ticks++,$("+1 burn")),U&&(u==="ashdrift"&&!y||u==="wraith"&&m)&&M(N),U&&h.poison&&(O.poisonBy=u,O.poison=h.poison,O.poisonTicks=3,$("Poison")),U&&h.freeze&&(O.freeze=!0,$("Freeze")),U&&h.interrupt&&(s?.actor===N?(p.interrupted="Stun",$("Stun")):O.focus&&(O.focus--,$("\u22121 focus")))}return me}let B=u==="nightbolt"&&m&&Gc(c[i])?16:0,z=I(i,l.attack*h.power+B,"",!0),k=Vn(c).filter(N=>N!==i);if(d){if(u==="brook"){for(let U of Vn(a))a[U].ticks&&(a[U].burn=a[U].ticks=0,f(e,U,"Cleanse"));if(b(Tf(a),14,ct[u].passive),m)for(let U of Vn(a))b(U,12,h.name)}u==="fern"&&_("ward",m?55:30,"Ward"),u==="nightveil"&&!y&&_("veil",m?80:50,"Veil"),u==="wraith"&&!y&&!l.dodge&&(!l.mark||m)&&(l.dodge=!0,f(e,t,"Dodge")),u==="umbra"&&!y&&b(t,Math.min(z,m?18:10),"Drain");let N=h.spread,D=bf(c,i,N),G=X0(c,i);for(let U of k){let O=D.includes(U);O&&N.status==="Haze"&&M(U);let $=p.combo==="Flashover"?8:p.combo==="Shock"&&U===G?16:0,se=$+(O&&N.scale?N.scale*l.attack:0);N?.filter&&!ua(c[U],N.filter)&&g.push({side:1-e,index:U,label:"Immune",blocked:N.status||"spread",delta:0}),se&&I(U,se,$?p.combo:N.mode==="weakest"?"Chain":"Splash")}if(p.combo==="Blackout"&&M(i),p.combo==="Bloom")for(let U of Vn(a))b(U,10,"Bloom");A&&b(t,A,"Drain")}return S&&x(e,t,S,"Reflect")&&(g.at(-1).source=R),E(e),p.interrupted&&(T(c),E(1-e)),o.winner=Af(o),p}function ds(n,e){if(!kr(n,e))return null;let t=vi(n),i=Ef(n,0,e,t),r=[i];!i.interrupted&&Rf(i.after,t,1)&&r.push(Ef(i.after,1,t));let s=r.at(-1).after;return s.turn++,s.turn>=q0&&s.winner===null&&(s.winner=2),{after:s,beats:r}}var Ir,z0,V0,ho,Fi,ha,Cf,H0,G0,Sf,fa,W0,Vn,Wc,X0,Tf,Gc,Z0,q0,pa=Ye(()=>{fs();Vc();Mf();Ir=Object.freeze(["ember","brook","fern","voltclaw","ashdrift","cinderwing","duskfire","nightveil","wraith","nightbolt","umbra"]),z0=1.25,V0=Object.freeze(["attack","mark","skill","ultimate"]),ho=Object.freeze([...V0.slice(0,3),"signature","ultimate"]),Fi=[{name:"Sunlit Grove",foes:["fern","ashdrift","cinderwing"],hint:"Mark with Water, then cast Electric for a chain hit."},{name:"Phantom Falls",foes:["duskfire","nightveil","wraith"],hint:"Break mist with a free Strike. Use spells after the dodge."},{name:"Eclipse Peak",foes:["umbra","wraith","nightbolt"],hint:"Watch the next attacker. Knock them out to cancel their turn."}],ha=[{name:"Steam Burst",elements:["Fire","Water"],desc:"Deal 50% extra damage."},{name:"Flashover",elements:["Fire","Smoke"],desc:"Deal 20% more damage. Add 8 base damage to each other foe."},{name:"Shock",elements:["Water","Electric"],desc:"Deal 20% more damage. Chain 16 base damage to one other foe."},{name:"Blackout",elements:["Smoke","Dark"],desc:"Deal 20% more damage. Haze halves their next hit."},{name:"Bloom",elements:["Water","Nature"],desc:"Deal 20% more damage. Heal each ally by 10."}],Cf=(n,e)=>[n,e].sort().join("/"),H0=new Map(ha.map(n=>[Cf(...n.elements),n.name])),G0={ember:["Fire",1.18,"Burn for 6 HP twice.","Phoenix Flare","Fire",1.93,"Burn for 10 HP twice."],brook:["Water",1.16,"Wash burns off all allies.","Spring Surge","Water",1.6,"Heal each ally by 12. Clear all burns."],fern:["Nature",1.23,"Cut the next hit on each ally by 30%.","Wild Rampart","Nature",1.86,"Cut the next hit on each ally by 55%."],voltclaw:["Electric",1.12,"Chain 50% attack to one other foe.","Sky Breaker","Electric",1.58,"Chain 60% attack to both other foes."],ashdrift:["Smoke",1.13,"Haze halves the target\u2019s next hit.","Smoke Screen","Smoke",1.68,"Haze the target and all other rivals without Smoke."],cinderwing:["Smoke",1.08,"Hit one other foe for 40% attack.","Cinderstorm","Fire",1.5,"Hit both others for 50% attack."],duskfire:["Fire",1.36,"Extend an existing burn by one tick.","Obsidian Pyre","Dark",2.01,"Black fire burns for 7 HP twice."],nightveil:["Dark",1.18,"Cut the next spell on each ally by 50%.","Phantom Tide","Dark",1.78,"Cut the next spell on each ally by 80%."],wraith:["Smoke",1,"Dodge the next hit if Wraith is unmarked.","Moon Mirage","Dark",1.65,"Dodge even while marked. Haze the target."],nightbolt:["Dark",1.31,"Knock out a foe to refund 1 focus.","Thunder Hunt","Electric",1.97,"Deal 16 extra to a foe below half HP."],umbra:["Dark",1.19,"Drain up to 10 HP from the target.","Total Eclipse","Dark",1.55,"Drain up to 18 HP. Both others take 45% attack."]},Sf={voltclaw:{skill:{mode:"weakest",scale:.5},ultimate:{mode:"all",scale:.6}},cinderwing:{skill:{mode:"weakest",scale:.4},ultimate:{mode:"all",scale:.5}},umbra:{ultimate:{mode:"all",scale:.45}},ashdrift:{ultimate:{mode:"all",status:"Haze",filter:{except:["Smoke"]}}}},fa=Object.fromEntries(Ir.map(n=>{let e=ct[n],t=108/e.power,i=e.traitStat==="HP"?e.traitBonus:0,r=e.traitStat==="Attack"?e.traitBonus:0,s=67+Math.round(.57*(e.hp-i)*t)+i,o=16+Math.round(.5*(e.attack-r)*t)+r,[a,c,l,u,h,d,m]=G0[n],y={attack:{name:"Strike",desc:"Gain 1 focus. Physical hit.",cost:0,element:e.elements[0],power:1,physical:!0},mark:{name:"Mark",desc:"Gain 2 focus. Mark for the next spell to hit 20% harder or trigger a combo.",cost:0,element:e.elements[0],power:.65},skill:{name:n==="umbra"?"Dark Siphon":e.skill,element:a,power:c,desc:l,cost:1,spread:Sf[n]?.skill},signature:Hc[n],ultimate:{name:u,desc:m,cost:3,element:h,power:d,spread:Sf[n]?.ultimate}};return Object.values(y).forEach(Object.freeze),[n,Object.freeze({hp:s,attack:o,moves:Object.freeze(y)})]}));W0=n=>({...n,teams:n.teams.map(e=>e.map(t=>({...t})))});Vn=n=>[0,1,2].filter(e=>n[e].hp),Wc=n=>n.max-n.hp,X0=(n,e)=>Vn(n).filter(t=>t!==e).sort((t,i)=>n[t].hp-n[i].hp)[0],Tf=n=>Vn(n).sort((e,t)=>Wc(n[t])-Wc(n[e]))[0],Gc=n=>n.hp*2<n.max,Z0=n=>n==="skill"||n==="ultimate"||n==="signature",q0=30});function Lf(n,e,t){let{min:i,max:r}=Math,s=t-e,o=(e+t)/2,a=n/2,c=s>=n*.92,l=[[],[]],u=[],h,d=(m,y,g)=>({x:m,y,w:g});if(c){h=i(n*.166,s*.138,86),h=r(44,h);let m=i(h*1.16,n*.194);for(let x=0;x<5;x++)u.push({x:a+m*(x-2),y:o+((x-2)**2*.068-.123)*h});let y=i(n*.444,s*.252,248),g=i(n*.297,s*.185,176),p=i(n*.324,y*.997),f=s-h,w=i(20,Math.max(0,(f-360)*.066)),b=y*.81+h*.5;l[0].push(d(a,o+b+w*.64,y)),l[1].push(d(a,o-.59*h-y*.22-35-w*.2,y));for(let x of[-1,1])l[0].push(d(a+x*p,t-g*.225-30-w*.22,g)),l[1].push(d(a+x*p,e+.806*g+3+w*.34,g))}else{h=r(44,i(s*.175,n*.095,82));let m=i((s-h-6)/4,h*1.15),y=Math.sqrt(r(0,(h+5)**2-m**2))*.5;for(let x=0;x<5;x++)u.push({x:a+(y?x%2?y:-y:(.13-(x-2)**2*.066)*h),y:o+(x-2)*m});let g=i(n*.5,s*1.48,725),p=i(g*.51,s*.59,264),f=i(g*.365,s*.39,185),w=i(g*.48,r(h*.68+p*.48,g*.39)),b=i(g*.795,g-f*.535);for(let x of[0,1]){let M=x?1:-1;l[x]=[d(a+M*w,o+p*.24,p),d(a+M*b,o-s*.259+f*.265,f),d(a+M*b,o+s*.236+f*.265,f)]}}return{seats:l,belt:u,tall:c,size:h,width:n,top:e,bottom:t,mid:o}}var Pf=Ye(()=>{});function Y0([n,e]){let t=e.map((i,r)=>'<stop offset="'+r/(e.length-1)+'" stop-color="#'+i+'"/>');return'<linearGradient id="a5-paint-'+n+'" x1="36%" y1="0%" x2="56%" y2="100%">'+t.join("")+"</linearGradient>"}function ma(n){let e=String(n).toLowerCase();return Object.hasOwn(Df,e)?'<svg class="glyph" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><use href="#a5-icon-'+e+'"/></svg>':""}var we,Zc,If,kf,Z,Dr,on,_i,wt,Df,Uf,Nf=Ye(()=>{we="#101c39",Zc={gold:["ffffe5","ffe969","ffac24","bc5007"],metal:["fff","d9fff9","73cfff","5983c6"],flame:["ffef4c","ff9d0b","ff4117","be0d36"],heat:["fffdec","fff24e","ffac04"],ruby:["ffbb75","ff574c","eb205d","9f0b4c"],tide:["bfffff","41f6fd","2198ef","2347a5"],foam:["fff","adfff8","39d8ff"],sprout:["f3ff98","b3f52e","51cd28","098261"],fern:["a0f587","43c741","00845c"],flash:["fffde5","fff77b","ffcf13","ff7800"],ash:["fff4e4","ebdffd","a0a3cc","625b92"],shade:["c1adf8","8360cb","3d2f7c","151633"],night:["b0afff","755cef","4c2799","2f1853"],soul:["ffffff","7fffee","3bddff","5570f0"],prism:["ffe4c5","ff8af5","c143f4","7533ac"]};If=n=>Object.hasOwn(Zc,n)?"url(#a5-paint-"+n+") #"+Zc[n][1]:n,kf=(n,e,t)=>'fill="'+If(n)+'" stroke="'+(e?If(e):"none")+'" stroke-width="'+t+'"',Z=(n,e,t,i=3.2)=>'<path d="'+n+'" '+kf(e,t,i)+"/>",Dr=(n,e,t=2)=>Z(n,"none",e,t),on=(n,e,t,i,r,s=3.2)=>'<circle cx="'+n+'" cy="'+e+'" r="'+t+'" '+kf(i,r,s)+"/>",_i=n=>n+'<g transform="translate(64 0) scale(-1 1)">'+n+"</g>",wt=(n,e,t,i="#fff")=>'<g transform="translate('+n+" "+e+") scale("+t/8+')">'+Z("M0-8Q1-1 7 0Q1 1 0 8Q-1 1-7 0Q-1-1 0-8Z",i)+"</g>",Df={attack:Z("M13 51L9 47L21 34L30 43L17 55Z","night",we)+Dr("M12 46L18 51M16 42L22 47","#ffcf5a",2.5)+on(10,54,6.8,"gold",we)+on(10,54,3,"tide","#643c42",1.5)+Z("M17 34L42 9L60 4L55 22L30 47Z","metal",we)+Z("M21 34L43 11L57 7L23 40Z","#fff")+Z("M24 40L57 7L50 21L29 44Z","#5380c0")+Z("M30 38L57 7L50 21Z","#9ce5ff")+Z("M9 30L19 27L24 34L30 40L37 45L34 55L28 48L16 36Z","gold",we)+Dr("M13 30L18 30L21 34M31 43L34 46","#fffbd2",2.3)+Z("M17 40L18 33L26 31L33 38L31 46L24 47Z","gold","#41243e",2.3)+Z("M20 39L25 34L30 39L25 44Z","tide","#304878",1.7)+wt(43,13,7.5),mark:on(32,32,24,"ruby",we)+on(32,32,18,"metal","#93223e",1.7)+on(32,32,12,"ruby","#5b2241",2)+on(32,32,5,"flash")+Dr("M20 15Q25 11 34 11M45 48L48 45","#ffecc5",2.5)+[0,90,180,270].map(n=>'<g transform="rotate('+n+' 32 32)">'+Z("M27 4L37 4L35 14L32 21L29 14Z","gold",we,2.8)+Z("M29 6L32 6V16Z","#fff")+"</g>").join(""),fire:Z("M29 3C30 16 7 23 8 40C8 53 20 61 32 61C48 61 59 48 56 34Q55 27 50 22Q50 32 44 34C50 18 38 8 29 3Z","flame",we)+Z("M32 8C32 19 13 26 12 42C11 30 31 19 29 8Z","#fff399")+Z("M33 20C36 30 15 34 18 47C20 57 32 61 41 55Q51 49 50 39Q45 45 39 44C43 32 38 25 33 20Z","heat")+Z("M32 37C30 43 24 44 26 51C29 58 40 54 38 48Q36 43 32 37Z","#fffde1")+Z("M12 11Q9 14 10 21Q18 17 17 8Z","heat",we,2.4),water:Z("M32 3C24 17 8 26 9 40C9 53 19 61 32 61C46 61 57 52 55 37C54 26 40 15 32 3Z","tide",we)+Z("M32 8C28 17 12 28 13 40C16 33 29 26 32 8Z","#e7fffe")+Z("M14 44C22 52 32 50 40 44Q47 39 51 29C55 44 47 56 32 57Q18 56 14 44Z","foam")+Z("M18 48C29 56 41 49 49 42Q44 54 32 54Q24 54 18 48Z","#fff")+Dr("M23 28Q19 32 19 36","#fff",5.6)+on(26,22,2.2,"#fff")+wt(43,39,6),nature:Z("M6 59L10 45C1 14 28 11 57 5Q57 63 18 52L11 61Z","sprout",we)+Z("M16 45Q37 25 52 13Q42 60 16 45Z","fern")+Z("M13 38C16 17 37 19 52 9Q11 15 13 38Z","#fff6a9")+Z("M8 58Q16 33 48 15Q23 36 12 58Z","#fff1a2","#194e44",1.8)+Z("M19 37Q18 30 23 25L23 34ZM25 40Q33 38 39 33Q37 40 25 40Z","#fff698")+wt(41,14,6.4),electric:Z("M35 4H56L39 24H57L14 61L24 38H6Z","gold",we,3.8)+Z("M36 7H49L29 29H46L20 53L28 35H12Z","flash")+Z("M36 7H49L40 10L12 35Z","#fff")+Z("M31 30L46 28L22 50Z","#ffffae")+Z("M14 11L21 10L17 18L10 21Z","heat",we,2)+Z("M44 48L53 43L51 52L41 56Z","heat",we,2),smoke:Z("M12 48C-1 39 3 24 16 23C17 9 34 3 44 14Q56 12 57 24Q65 35 54 44Q59 58 44 58Q28 57 10 59Q19 56 20 50Z","ash",we)+Z("M9 40Q10 29 20 29C33 30 25 44 20 38C22 45 34 41 32 33C29 20 9 21 9 40Z","#fff")+Z("M21 22C23 10 38 10 41 18C46 18 52 18 52 26Q47 19 39 23Q35 13 21 22Z","#fffaf1")+Z("M52 39C49 48 39 47 35 42Q31 50 22 49Q26 55 15 57C24 54 33 54 42 55Q55 56 52 45L55 42Z","#68669f")+Z("M54 32C56 40 46 47 39 42C29 37 36 23 45 27Q51 30 47 35Q46 30 42 32Q38 37 45 39Q51 39 54 32Z","#fff")+Z("M26 51Q39 53 45 48Q45 53 26 51Z","#d1dbff"),dark:Z("M36 5Q10 6 6 30C3 48 21 62 37 59Q54 56 60 39C35 51 17 22 36 5Z","shade",we)+Z("M28 9C13 12 5 32 13 43Q9 28 22 20Q24 13 28 9Z","#c1ecff")+Z("M26 13C13 36 41 57 56 43C37 49 19 31 26 13Z","soul")+Z("M43 5Q44 19 57 21Q44 22 43 35Q41 22 30 21Q41 19 43 5Z","soul",we,2.6)+wt(43,20,7.5)+wt(54,31,4)+wt(22,46,5.8),ember:_i(Z("M31 32C24 19 13 24 4 5Q2 20 12 29L4 25Q7 37 18 40L11 41Q18 51 29 47L36 37Z","flame",we,3)+Z("M7 13Q11 28 26 32L13 24Q16 29 28 38Q17 37 11 32Q18 42 32 42Q27 25 22 24Q13 21 7 13Z","heat"))+Z("M26 38Q21 30 29 21L24 13L34 18Q41 16 43 23L37 24C31 32 47 38 33 60C33 53 24 55 22 47Z","flame",we,2.8)+Z("M30 26Q29 35 38 39L33 54L25 43Q30 43 30 26Z","heat")+Z("M32 19L37 21L35 23Z",we)+wt(32,42,7),brook:Z("M32 7C18 24 6 28 6 41C6 53 18 60 32 60C45 60 58 55 58 42C58 29 45 25 32 7Z","tide",we)+_i(Z("M31 55Q9 56 5 41Q15 48 17 42Q7 37 4 24Q13 29 22 25L34 38Z","tide",we,2.5)+Z("M7 28Q13 33 21 29L25 44Q11 40 7 28Z","foam")+Z("M11 47Q22 51 29 46L30 53Q17 54 11 47Z","#caffff"))+Z("M25 11H39V22H49V35H39V46H25V35H15V22H25Z","foam","#124680",3)+Z("M28 14H36V25H46V30H18V25H28Z","#fff")+wt(20,14,6,"#e8fff8"),fern:Z("M6 15L32 4L58 15Q56 47 32 61Q8 47 6 15Z","gold",we,3.8)+Z("M12 18L32 10L52 18Q48 44 32 54Q16 44 12 18Z","fern","#503736",2.8)+Z("M32 12L50 20Q45 42 32 53Z","#116959")+Z("M32 47Q22 39 19 39L15 25Q25 26 28 35Q20 24 32 14Q44 24 36 35Q39 26 49 25L45 39Q42 39 32 47Z","sprout","#154f42",2.5)+Z("M32 15Q30 26 32 43Q22 25 32 15Z","#fffcc2")+_i(Z("M16 27Q19 36 30 40Q25 32 16 27Z","#cfff69"))+Dr("M9 16L30 7M55 16L53 27","#fff7d0",2.4)+wt(16,14,6),voltclaw:Z("M14 37C2 39 0 19 13 18C13 0 35 0 41 12Q56 9 56 24Q64 34 53 40L18 40Z","shade",we)+Z("M7 27Q7 19 17 21C14 10 33 2 39 16Q22 11 23 26Q14 27 12 35Z","metal")+Z("M25 11L46 8L35 25L59 18L45 32L55 36L41 55L42 42L34 42L18 61L23 42L5 50L15 30L21 34L17 39L27 34L17 31Z","gold",we,3)+Z("M29 14L40 12L30 29L47 24L27 43L25 38L33 32L22 29Z","flash")+Z("M29 15L35 14L27 29L22 29Z","#fff")+wt(33,31,8),ashdrift:Z("M3 31C18 6 46 6 61 31Q31 63 3 31Z","ash",we)+on(32,29,15,"shade",we,2.5)+on(32,29,8,"#2c2043")+Z("M8 28Q28 14 54 25Q28 5 8 28Z","#fff3cf")+wt(27,23,6.5)+Z("M5 53Q8 46 20 45L7 40Q20 40 26 35Q32 30 38 33Q56 33 59 19C64 43 45 37 42 44L56 44Q52 49 43 50Q39 58 26 55Q13 51 5 53Z","ash",we,3)+Z("M16 41Q28 41 34 36Q43 38 53 33Q50 39 36 40Q27 44 16 41Z","#fff")+Z("M16 48Q37 50 46 45Q39 53 16 48Z","#f7eefe"),cinderwing:Z("M4 42Q4 22 38 7L31 20L60 4L51 31L46 26L41 44Q36 61 19 60C9 59 3 52 4 42Z","flame",we)+Z("M9 36L29 17L24 30L55 11L35 40L13 52Z","heat")+Z("M12 31L25 28L36 35L34 48L24 56L12 53L7 42Z","shade","#712136",2.5)+Z("M9 43L13 33L24 30L19 39Z","ruby")+Z("M24 31L33 36L28 43L21 39Z","#ffc255")+Z("M8 43L18 40L23 53L13 52Z","#6d2745")+Dr("M9 43L19 39L23 30M19 39L27 44L24 54M27 44L34 41","#ff9734",2.3)+Z("M45 49L60 31L53 52L43 57Z","flame",we,2.6)+Z("M7 17L22 6L10 24L5 24Z","heat",we,2.5)+wt(26,30,6),duskfire:Z("M15 50C4 42 3 28 11 16Q12 25 19 28Q14 13 36 3Q31 9 40 18Q47 25 43 34Q51 29 51 16C66 37 52 55 40 56Z","ruby",we,3.6)+Z("M17 45Q9 38 11 26Q15 34 26 36Q16 23 31 12C26 24 43 26 38 40Q48 38 54 28Q55 41 44 49Z","heat")+Z("M17 43L32 20L47 43L43 53L32 61L20 54Z","shade",we,2.8)+Z("M32 23L32 45L18 43Z","prism")+Z("M32 23L46 43L32 46Z","#3e214f")+Z("M20 45L32 46L33 58Z","#5e3479")+Z("M32 23L31 42L27 43Z","#ffbac3")+wt(28,32,6),nightveil:Z("M8 15L32 6L56 15Q56 46 32 60Q8 46 8 15Z","soul",we,3.5)+Z("M14 18L32 12L50 18Q48 43 32 54Q16 43 14 18Z","night","#274579",2.5)+Z("M32 14L49 19Q46 41 32 52Z","#251e4e")+Z("M30 45C21 42 14 36 21 24Q21 31 26 32Q24 21 36 16Q33 21 39 26Q44 33 39 38Q44 38 44 30Q48 42 30 45Z","soul")+Z("M32 23Q32 27 29 32Q27 37 33 41Q38 34 32 23Z","#fff")+_i(Z("M17 49C6 44 2 35 4 26L14 33L10 35Q12 42 17 49Z","soul",we,2.5))+wt(15,17,6),wraith:Z("M41 6C18 2 3 18 4 35Q8 62 40 58C53 55 61 41 59 30Q43 47 30 32Q20 18 41 6Z","night",we)+Z("M31 8C10 14 19 34 27 36C6 32 9 13 31 8Z","soul")+Z("M54 9Q56 15 62 16Q56 17 54 26Q52 17 46 16Q53 14 54 9Z","prism",we,2)+Z("M35 13Q37 23 54 27C58 36 50 49 40 50L34 57L28 50Q11 46 14 26Q28 26 35 13Z","shade",we,2.8)+Z("M35 17Q30 29 18 30Q30 29 34 40Q38 29 51 28Q38 26 35 17Z","prism")+Z("M17 30Q25 31 32 38L30 42Q21 43 17 30ZM51 30Q40 31 36 38L38 42Q46 43 51 30Z","soul",we,1.8)+wt(35,26,6),nightbolt:_i(Z("M28 20Q14 18 4 9C6 31 12 36 19 36L9 37Q12 45 24 48L36 35Z","night",we)+Z("M7 15Q13 25 29 25L30 34Q16 31 7 15Z","prism")+Z("M10 25Q20 34 29 34L28 40Q14 34 10 25Z","#a387ff"))+Z("M32 5L49 4L36 25L47 23L20 61L26 37L17 39Z","flash",we,3.4)+Z("M33 7L44 6L27 29L21 35Z","#fff")+Z("M27 48L32 34L41 28Z","#fffabd")+wt(33,21,6),umbra:Z("M32 2L40 13L53 10L51 25L62 32L51 40L53 53L40 51L32 62L24 51L11 53L13 40L2 32L13 25L11 10L24 13Z","flash",we,3)+on(32,32,21,"gold","#ae4c2e",1.5)+on(32,32,18.5,"prism","#fff3ad",2.3)+on(34,30,16,"#2a154b")+Z("M18 31Q24 10 43 18Q31 12 24 19Q19 22 18 31Z","#f3c4ff")+Z("M15 34Q23 56 46 47Q22 62 15 34Z","#fff3b2")+Z("M32 21L38 31L32 42L26 31Z","prism","#fdf3b4",1.8)+Z("M32 23L32 33L27 31Z","#fff9df")+wt(18,46,8)+wt(45,16,5),"sig-ember":Z("M20 38Q18 25 5 11Q17 11 24 21L22 4L38 3L36 22Q44 12 59 10Q46 24 44 38Z","flame",we)+Z("M27 33Q23 24 16 18L30 26L28 7L34 6L32 27L48 18Q39 27 38 35Z","heat")+Z("M20 31Q32 27 44 31Q47 44 61 55Q34 64 3 55Q15 45 20 31Z","shade",we)+Z("M21 35L9 54L22 46L18 55L32 42L37 56L56 54L42 34Z","#612449")+Z("M20 31Q33 27 44 31L49 44L38 38L32 57L26 37L15 44Z","flame","#7f1a39",2)+Z("M20 32Q31 28 44 32L35 35L32 47L29 35Z","#fff899")+_i(on(8,28,3.8,"heat",we,2)),"sig-brook":Z("M15 43C-2 43 0 19 15 20C21 0 47 4 49 20C63 21 65 43 49 43Z","tide",we)+Z("M8 32Q7 22 19 23Q24 5 41 14Q26 13 23 27Q11 25 8 32Z","#fff")+[14,32,50].map(n=>'<g transform="translate('+n+" "+(n===32?3:0)+')">'+Z("M0 42Q-11 54 0 57Q11 55 0 42Z","foam",we,2.6)+"</g>").join("")+Z("M25 5H39V16H50V30H39V41H25V30H14V16H25Z","fern","#073c52",3.4)+Z("M28 8H36V19H47V25H36V37H28V25H17V19H28Z","#eefff6"),"sig-fern":Z("M32 4L45 17L61 9L55 28L61 29L49 42L54 45L32 61L10 45L15 42L3 29L9 28L3 9L19 17Z","sprout",we)+_i(Z("M7 14L21 20L22 30L12 27ZM8 31L22 30L24 42L17 40Z","#fffbbe"))+Z("M13 24L32 12L51 24Q48 48 32 58Q16 48 13 24Z","fern","#123341",3)+Z("M32 15L48 25Q46 44 32 54Z","#17574f")+Z("M32 12L44 40L32 35L20 40Z","gold","#15403f",2.6)+Z("M32 15V31L23 36Z","#fffbd3")+wt(32,44,5),"sig-voltclaw":on(32,32,22,"night",we)+_i(Z("M20 5L3 36L13 34L9 54L25 25L15 28Z","gold",we,3)+Z("M17 14L7 33L14 32L19 29L11 31Z","#fffdeb"))+Z("M32 11L38 25L53 26L41 36L45 51L32 43L19 51L23 36L11 26L26 25Z","flash",we,3)+Z("M32 15L35 29L47 28L32 34L18 28L28 28Z","#ffffd2")+wt(32,32,7)+on(32,56,3.6,"flash",we,2),"sig-ashdrift":Z("M9 39C0 30 4 17 16 17C17 2 40 0 45 11C58 8 66 26 55 35Q65 47 50 49L13 49Q-2 47 9 39Z","ash",we)+Z("M7 30Q8 18 20 21Q21 5 39 10Q23 10 24 25Q12 21 7 30Z","#fff")+Z("M20 44C2 34 14 13 32 13C53 13 60 37 44 44V53Q44 56 40 56H36V60H28V56H24Q20 56 20 53Z","sprout",we)+_i(Z("M17 29L29 33Q29 42 22 41Q15 41 17 29Z","#332151"))+Z("M32 37L36 45H28Z","#332151")+Dr("M27 51V56M37 51V56",we,2.8)+Z("M18 26Q22 15 40 18Q25 19 18 26Z","#ffffce"),"sig-cinderwing":Z("M3 37Q6 12 42 3L24 18L30 18Z","flame",we)+Z("M26 61Q52 60 61 22L45 40L46 34Z","flame",we)+Z("M5 59Q9 29 34 16L31 25L59 5Q48 46 5 59Z","flame",we,3.5)+Z("M8 55L26 32L25 38L54 13Q34 46 8 55Z","heat")+Z("M7 29Q14 15 32 9L18 21L21 21ZM34 57Q49 51 55 33L43 48L43 43Z","#fff581")+wt(34,32,8),"sig-duskfire":Z("M32 3L40 19L56 9L50 25L62 29L49 37L56 55L39 48L32 61L24 48L7 55L14 38L2 30L15 25L8 9L24 19Z","ruby",we,3)+Z("M32 10L37 26L50 16L44 29L55 31L42 35L50 48L35 41L32 56L28 41L14 49L22 35L9 31L21 28L14 16L28 25Z","heat")+Z("M32 17L47 32L32 49L17 32Z","night","#761637",3)+Z("M32 19L31 34L19 32ZM44 32L34 35L32 46Z","prism")+Z("M32 15L36 28L49 32L35 35L32 49L29 35L15 32L28 29Z","#fff5a2")+wt(32,32,9),"sig-nightveil":Z("M4 48Q19 45 22 34L6 35L20 24L11 13L34 17L47 5L46 20L51 27L61 28L58 42L51 46L40 42L25 57L27 48Z","night",we)+Z("M23 30L35 21L44 12L41 24L29 33L34 34L12 47L26 34Z","soul")+Z("M32 46L39 27L44 21L50 30L58 30L56 40L50 43L40 38Z","#231744")+Z("M31 27L47 29Q46 43 31 27Z","#84fff7")+Z("M56 32L51 33L55 36Z","#a1fff9")+Z("M4 17L23 6L35 10L20 12ZM8 59L28 45L22 55Z","soul",we,2.5)+wt(42,31,5),"sig-wraith":[0,60,120,180,240,300].map(n=>'<g transform="rotate('+n+' 32 32)">'+Z("M32 3L38 11L36 15L42 12L42 18L36 23L36 33H28V23L22 18L22 12L28 15L26 11Z","soul",we,2.7)+Z("M32 5L32 27L29 21L25 16L32 19L29 11Z","#f6ffff")+"</g>").join("")+Z("M32 18L44 25V39L32 46L20 39V25Z","tide","#1e3d72",3)+Z("M32 20L36 29L43 32L36 35L32 44L28 35L21 32L28 29Z","#fff"),"sig-nightbolt":Z("M4 15L39 14L29 24L58 24L23 50L29 41L6 48L15 32L3 33L13 26Z","night",we)+Z("M7 18L33 17L18 23ZM8 31L22 26L18 32ZM10 44L27 34L25 39Z","#ce98ff")+Z("M24 6L61 30L20 58L31 39L10 41L29 24L41 27Z","flash",we,3.5)+Z("M30 12L57 30L43 34L20 37L31 27L48 32Z","#fffbde")+Z("M46 35L27 51L36 37Z","#ff9421")+wt(50,31,7),"sig-umbra":_i(Z("M29 55Q6 51 4 24L13 32Q11 15 24 4Q20 24 31 28Z","prism",we)+Z("M8 31L18 39Q10 21 21 11Q16 32 28 39L28 52Z","#6037ae"))+Z("M32 29C14 5 1 31 32 52C63 31 50 5 32 29Z","ruby",we,3)+Z("M17 30Q18 19 28 26Q20 24 17 30Z","#fff0ce")+Z("M17 8L27 12L32 3L37 12L47 8L42 19H22Z","gold",we,2.7)+Z("M21 49L32 55L43 49L32 61Z","gold",we,2.6)+wt(32,33,8,"#fff6d6")},Uf='<svg aria-hidden="true" focusable="false" width="0" height="0" style="position:absolute;width:0;height:0;pointer-events:none"><defs>'+Object.entries(Zc).map(Y0).join("")+Object.entries(Df).map(([n,e])=>'<g id="a5-icon-'+n+'" stroke-linecap="round" stroke-linejoin="round">'+e+"</g>").join("")+"</defs></svg>"});function Vs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]).toLowerCase()}function Ke(n,e,t){return Math.max(e,Math.min(t,n))}function Hu(n,e){return(n%e+e)%e}function J0(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function $0(n,e,t){return n!==e?(t-n)/(e-n):0}function vo(n,e,t){return(1-t)*n+t*e}function K0(n,e,t,i){return vo(n,e,1-Math.exp(-t*i))}function j0(n,e=1){return e-Math.abs(Hu(n,e*2)-e)}function eg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function tg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ng(n,e){return n+Math.floor(Math.random()*(e-n+1))}function ig(n,e){return n+Math.random()*(e-n)}function rg(n){return n*(.5-Math.random())}function sg(n){n!==void 0&&(Ff=n);let e=Ff+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function og(n){return n*yo}function ag(n){return n*Rs}function lg(n){return(n&n-1)===0&&n!==0}function cg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ug(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function hg(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),u=o((e+i)/2),h=s((e-i)/2),d=o((e-i)/2),m=s((i-e)/2),y=o((i-e)/2);switch(r){case"XYX":n.set(a*u,c*h,c*d,a*l);break;case"YZY":n.set(c*d,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*d,a*u,a*l);break;case"XZX":n.set(a*u,c*y,c*m,a*l);break;case"YXY":n.set(c*m,a*u,c*y,a*l);break;case"ZYZ":n.set(c*y,c*m,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function As(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function an(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function Wu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function So(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Hd(){let n=So("canvas");return n.style.display="block",n}function Ls(n){n in Of||(Of[n]=!0,console.warn(n))}function Gd(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function fg(){let n={enabled:!0,workingColorSpace:Hr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===dt&&(r.r=Gi(r.r),r.g=Gi(r.g),r.b=Gi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(r.r=Es(r.r),r.g=Es(r.g),r.b=Es(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Qi?bo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ls("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ls("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Hr]:{primaries:e,whitePoint:i,transfer:bo,toXYZ:zf,fromXYZ:Vf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:zf,fromXYZ:Vf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),n}function Gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Es(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function Yc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Va.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function $c(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Nr.fromArray(n,s);let a=r.x*Math.abs(Nr.x)+r.y*Math.abs(Nr.y)+r.z*Math.abs(Nr.z),c=e.dot(Nr),l=t.dot(Nr),u=i.dot(Nr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}function uu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function Tg(n,e,t,i,r,s,o,a){let c;if(e.side===cn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Wi,a),c===null)return null;La.copy(a),La.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(La);return l<t.near||l>t.far?null:{distance:l,point:La.clone(),object:n}}function Pa(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,Aa),n.getVertexPosition(c,Ea),n.getVertexPosition(l,Ca);let u=Tg(n,e,t,i,Aa,Ea,Ca,Kf);if(u){let h=new V;ur.getBarycoord(Kf,Aa,Ea,Ca,h),r&&(u.uv=ur.getInterpolatedAttribute(r,a,c,l,h,new st)),s&&(u.uv1=ur.getInterpolatedAttribute(s,a,c,l,h,new st)),o&&(u.normal=ur.getInterpolatedAttribute(o,a,c,l,h,new V),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new V,materialIndex:0};ur.getNormal(Aa,Ea,Ca,d.normal),u.face=d,u.barycoord=h}return u}function qr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function jt(n){let e={};for(let t=0;t<n.length;t++){let i=qr(n[t]);for(let r in i)e[r]=i[r]}return e}function Ag(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Xu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}function Zu(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let d=(o-s)/l-(a-s)/(l+u)+(a-o)/u,m=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,m*=u,r(o,a,d,m)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}function kg(n,e){let t=1-n;return t*t*t*e}function Dg(n,e){let t=1-n;return 3*t*t*n*e}function Ug(n,e){return 3*(1-n)*n*n*e}function Ng(n,e){return n*n*n*e}function xu(n,e,t,i,r){return kg(n,e)+Dg(n,t)+Ug(n,i)+Ng(n,r)}function Da(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Fg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Yu(n,e,t,i){let r=Zg(i);switch(t){case Uu:return n*e;case Fu:return n*e/r.components*r.byteLength;case yl:return n*e/r.components*r.byteLength;case Bu:return n*e*2/r.components*r.byteLength;case vl:return n*e*2/r.components*r.byteLength;case Nu:return n*e*3/r.components*r.byteLength;case Xn:return n*e*4/r.components*r.byteLength;case _l:return n*e*4/r.components*r.byteLength;case Bo:case Oo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case zo:case Vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ml:case wl:return Math.max(n,16)*Math.max(e,8)/4;case bl:case Sl:return Math.max(n,8)*Math.max(e,8)/2;case Tl:case Al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case El:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Il:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case kl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case zl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Vl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Hl:case Gl:case Wl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Xl:case Zl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ql:case Ql:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zg(n){switch(n){case wi:case Pu:return{byteLength:1,components:1};case Fs:case Iu:case Bs:return{byteLength:2,components:1};case gl:case xl:return{byteLength:2,components:4};case xr:case ml:case Ti:return{byteLength:4,components:1};case ku:case Du:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}var td,wu,nd,Tu,id,Mi,Wi,cn,pt,ui,zr,Au,Eu,Cu,rd,fr,sd,od,ad,ld,cd,ud,hd,fd,Na,Fa,dd,pd,md,gd,xd,yd,vd,_d,bd,sl,ol,al,Vr,ll,cl,ul,hl,Ru,Md,Sd,qi,wd,Td,Ad,Ed,Cd,Rd,Ld,Lu,Xr,Zr,fl,dl,No,Ba,hr,Oa,Gn,Pd,Fo,ai,pl,Si,wi,Pu,Iu,Fs,ml,xr,Ti,Bs,gl,xl,Os,ku,Du,Uu,Nu,Xn,Cs,zs,Fu,yl,Bu,vl,_l,Bo,Oo,zo,Vo,bl,Ml,Sl,wl,Tl,Al,El,Cl,Rl,Ll,Pl,Il,kl,Dl,Ul,Nl,Fl,Bl,Ol,zl,Vl,Hl,Gl,Wl,Xl,Zl,ql,Ql,_o,za,Ua,yu,vu,_u,Id,kd,Ou,Dd,Qi,Ln,Hr,bo,dt,Or,bu,Ud,Nd,Fd,zu,Bd,Od,zd,Vd,Mu,Vu,oi,Mo,Xi,$t,Ff,yo,Rs,Gu,st,Zi,V,qc,Bf,qe,Qc,Of,zf,Vf,rt,ps,Va,dg,Ps,pg,Jc,Pn,Rt,Ha,Wn,wo,Ga,dr,Bi,ii,ga,ms,gs,xs,rr,sr,Ur,po,xa,ya,Nr,mg,mo,Kc,Is,Oi,jc,va,or,eu,_a,tu,Wa,Dt,ys,ri,gg,xg,ar,ba,Cn,Hf,Gf,li,To,yg,Wf,vs,zi,Ma,go,vg,_g,Xf,Zf,qf,Qf,bg,_s,nu,Zt,si,Vi,iu,Hi,bs,Ms,Yf,ru,su,ou,au,lu,cu,ur,Wd,lr,Sa,ie,Kt,Mg,pr,ci,Bt,wa,Sg,zt,Ao,Eo,tt,wg,Hn,hu,Ss,Rn,xo,Xt,Lt,Jf,Fr,Ta,$f,Aa,Ea,Ca,fu,Ra,Kf,La,it,ks,Xd,Eg,Cg,ln,Co,cr,jf,ed,_n,ws,Ts,Xa,Ro,Za,Ft,Rg,Ds,Lo,du,Lg,Pg,bi,Br,Ig,Ia,Po,Io,ko,Do,ka,pu,mu,gu,Vt,Us,Gr,Qt,qa,Qa,Wr,Ya,Ja,$a,In,mr,Ka,ja,el,Uo,gr,tl,nl,Zd,il,Ns,rl,qu,Bg,Qu,Og,zg,Vg,Hg,Gg,Wg,Xg,Su,Tt,Eb,Ju=Ye(()=>{td=0,wu=1,nd=2,Tu=1,id=2,Mi=3,Wi=0,cn=1,pt=2,ui=0,zr=1,Au=2,Eu=3,Cu=4,rd=5,fr=100,sd=101,od=102,ad=103,ld=104,cd=200,ud=201,hd=202,fd=203,Na=204,Fa=205,dd=206,pd=207,md=208,gd=209,xd=210,yd=211,vd=212,_d=213,bd=214,sl=0,ol=1,al=2,Vr=3,ll=4,cl=5,ul=6,hl=7,Ru=0,Md=1,Sd=2,qi=0,wd=1,Td=2,Ad=3,Ed=4,Cd=5,Rd=6,Ld=7,Lu=300,Xr=301,Zr=302,fl=303,dl=304,No=306,Ba=1e3,hr=1001,Oa=1002,Gn=1003,Pd=1004,Fo=1005,ai=1006,pl=1007,Si=1008,wi=1009,Pu=1010,Iu=1011,Fs=1012,ml=1013,xr=1014,Ti=1015,Bs=1016,gl=1017,xl=1018,Os=1020,ku=35902,Du=35899,Uu=1021,Nu=1022,Xn=1023,Cs=1026,zs=1027,Fu=1028,yl=1029,Bu=1030,vl=1031,_l=1033,Bo=33776,Oo=33777,zo=33778,Vo=33779,bl=35840,Ml=35841,Sl=35842,wl=35843,Tl=36196,Al=37492,El=37496,Cl=37808,Rl=37809,Ll=37810,Pl=37811,Il=37812,kl=37813,Dl=37814,Ul=37815,Nl=37816,Fl=37817,Bl=37818,Ol=37819,zl=37820,Vl=37821,Hl=36492,Gl=36494,Wl=36495,Xl=36283,Zl=36284,ql=36285,Ql=36286,_o=2300,za=2301,Ua=2302,yu=2400,vu=2401,_u=2402,Id=3200,kd=3201,Ou=0,Dd=1,Qi="",Ln="srgb",Hr="srgb-linear",bo="linear",dt="srgb",Or=7680,bu=519,Ud=512,Nd=513,Fd=514,zu=515,Bd=516,Od=517,zd=518,Vd=519,Mu=35044,Vu="300 es",oi=2e3,Mo=2001,Xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ff=1234567,yo=Math.PI/180,Rs=180/Math.PI;Gu={DEG2RAD:yo,RAD2DEG:Rs,generateUUID:Vs,clamp:Ke,euclideanModulo:Hu,mapLinear:J0,inverseLerp:$0,lerp:vo,damp:K0,pingpong:j0,smoothstep:eg,smootherstep:tg,randInt:ng,randFloat:ig,randFloatSpread:rg,seededRandom:sg,degToRad:og,radToDeg:ag,isPowerOfTwo:lg,ceilPowerOfTwo:cg,floorPowerOfTwo:ug,setQuaternionFromProperEuler:hg,normalize:an,denormalize:As},st=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],h=i[r+3],d=s[o+0],m=s[o+1],y=s[o+2],g=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=m,e[t+2]=y,e[t+3]=g;return}if(h!==g||c!==d||l!==m||u!==y){let p=1-a,f=c*d+l*m+u*y+h*g,w=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){let M=Math.sqrt(b),_=Math.atan2(M,f*w);p=Math.sin(p*_)/M,a=Math.sin(a*_)/M}let x=a*w;if(c=c*p+d*x,l=l*p+m*x,u=u*p+y*x,h=h*p+g*x,p===1-a){let M=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=M,l*=M,u*=M,h*=M}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],h=s[o],d=s[o+1],m=s[o+2],y=s[o+3];return e[t]=a*y+u*h+c*m-l*d,e[t+1]=c*y+u*d+l*h-a*m,e[t+2]=l*y+u*m+a*d-c*h,e[t+3]=u*y-a*h-c*d-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),h=a(s/2),d=c(i/2),m=c(r/2),y=c(s/2);switch(o){case"XYZ":this._x=d*u*h+l*m*y,this._y=l*m*h-d*u*y,this._z=l*u*y+d*m*h,this._w=l*u*h-d*m*y;break;case"YXZ":this._x=d*u*h+l*m*y,this._y=l*m*h-d*u*y,this._z=l*u*y-d*m*h,this._w=l*u*h+d*m*y;break;case"ZXY":this._x=d*u*h-l*m*y,this._y=l*m*h+d*u*y,this._z=l*u*y+d*m*h,this._w=l*u*h-d*m*y;break;case"ZYX":this._x=d*u*h-l*m*y,this._y=l*m*h+d*u*y,this._z=l*u*y-d*m*h,this._w=l*u*h+d*m*y;break;case"YZX":this._x=d*u*h+l*m*y,this._y=l*m*h+d*u*y,this._z=l*u*y-d*m*h,this._w=l*u*h-d*m*y;break;case"XZY":this._x=d*u*h-l*m*y,this._y=l*m*h-d*u*y,this._z=l*u*y+d*m*h,this._w=l*u*h+d*m*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-c)*m,this._y=(s-l)*m,this._z=(o-r)*m}else if(i>a&&i>h){let m=2*Math.sqrt(1+i-a-h);this._w=(u-c)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+l)/m}else if(a>h){let m=2*Math.sqrt(1+a-i-h);this._w=(s-l)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+h-i-a);this._w=(o-r)/m,this._x=(s+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return qc.copy(this).projectOnVector(e),this.sub(qc)}reflect(e){return this.sub(qc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qc=new V,Bf=new Zi,qe=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],m=i[5],y=i[8],g=r[0],p=r[3],f=r[6],w=r[1],b=r[4],x=r[7],M=r[2],_=r[5],T=r[8];return s[0]=o*g+a*w+c*M,s[3]=o*p+a*b+c*_,s[6]=o*f+a*x+c*T,s[1]=l*g+u*w+h*M,s[4]=l*p+u*b+h*_,s[7]=l*f+u*x+h*T,s[2]=d*g+m*w+y*M,s[5]=d*p+m*b+y*_,s[8]=d*f+m*x+y*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*s,m=l*s-o*c,y=t*h+i*d+r*m;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/y;return e[0]=h*g,e[1]=(r*l-u*i)*g,e[2]=(a*i-r*o)*g,e[3]=d*g,e[4]=(u*t-r*c)*g,e[5]=(r*s-a*t)*g,e[6]=m*g,e[7]=(i*c-l*t)*g,e[8]=(o*t-i*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Qc.makeScale(e,t)),this}rotate(e){return this.premultiply(Qc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Qc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Qc=new qe;Of={};zf=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vf=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);rt=fg();Va=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ps===void 0&&(ps=So("canvas")),ps.width=e.width,ps.height=e.height;let r=ps.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ps}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=So("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Gi(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Gi(t[i]/255)*255):t[i]=Gi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},dg=0,Ps=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=Vs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Yc(r[o].image)):s.push(Yc(r[o]))}else s=Yc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};pg=0,Jc=new V,Pn=class n extends Xi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=hr,r=hr,s=ai,o=Si,a=Xn,c=wi,l=n.DEFAULT_ANISOTROPY,u=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=Vs(),this.name="",this.source=new Ps(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Jc).x}get height(){return this.source.getSize(Jc).y}get depth(){return this.source.getSize(Jc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ba:e.x=e.x-Math.floor(e.x);break;case hr:e.x=e.x<0?0:1;break;case Oa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ba:e.y=e.y-Math.floor(e.y);break;case hr:e.y=e.y<0?0:1;break;case Oa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=Lu;Pn.DEFAULT_ANISOTROPY=1;Rt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],m=c[5],y=c[9],g=c[2],p=c[6],f=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-g)<.01&&Math.abs(y-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+g)<.1&&Math.abs(y+p)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,x=(m+1)/2,M=(f+1)/2,_=(u+d)/4,T=(h+g)/4,E=(y+p)/4;return b>x&&b>M?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=_/i,s=T/i):x>M?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=_/r,s=E/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=T/s,r=E/s),this.set(i,r,s,t),this}let w=Math.sqrt((p-y)*(p-y)+(h-g)*(h-g)+(d-u)*(d-u));return Math.abs(w)<.001&&(w=1),this.x=(p-y)/w,this.y=(h-g)/w,this.z=(d-u)/w,this.w=Math.acos((l+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ha=class extends Xi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new Pn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ps(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends Ha{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},wo=class extends Pn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ga=class extends Pn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dr=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ii):ii.fromBufferAttribute(s,o),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ga.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ga.copy(i.boundingBox)),ga.applyMatrix4(e.matrixWorld),this.union(ga)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(po),xa.subVectors(this.max,po),ms.subVectors(e.a,po),gs.subVectors(e.b,po),xs.subVectors(e.c,po),rr.subVectors(gs,ms),sr.subVectors(xs,gs),Ur.subVectors(ms,xs);let t=[0,-rr.z,rr.y,0,-sr.z,sr.y,0,-Ur.z,Ur.y,rr.z,0,-rr.x,sr.z,0,-sr.x,Ur.z,0,-Ur.x,-rr.y,rr.x,0,-sr.y,sr.x,0,-Ur.y,Ur.x,0];return!$c(t,ms,gs,xs,xa)||(t=[1,0,0,0,1,0,0,0,1],!$c(t,ms,gs,xs,xa))?!1:(ya.crossVectors(rr,sr),t=[ya.x,ya.y,ya.z],$c(t,ms,gs,xs,xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Bi=[new V,new V,new V,new V,new V,new V,new V,new V],ii=new V,ga=new dr,ms=new V,gs=new V,xs=new V,rr=new V,sr=new V,Ur=new V,po=new V,xa=new V,ya=new V,Nr=new V;mg=new dr,mo=new V,Kc=new V,Is=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):mg.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mo.subVectors(e,this.center);let t=mo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(mo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mo.copy(e.center).add(Kc)),this.expandByPoint(mo.copy(e.center).sub(Kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Oi=new V,jc=new V,va=new V,or=new V,eu=new V,_a=new V,tu=new V,Wa=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){jc.copy(e).add(t).multiplyScalar(.5),va.copy(t).sub(e).normalize(),or.copy(this.origin).sub(jc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(va),a=or.dot(this.direction),c=-or.dot(va),l=or.lengthSq(),u=Math.abs(1-o*o),h,d,m,y;if(u>0)if(h=o*c-a,d=o*a-c,y=s*u,h>=0)if(d>=-y)if(d<=y){let g=1/u;h*=g,d*=g,m=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=s,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*c)+l;else d=-s,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*c)+l;else d<=-y?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-c),s),m=-h*h+d*(d+2*c)+l):d<=y?(h=0,d=Math.min(Math.max(-s,-c),s),m=d*(d+2*c)+l):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-c),s),m=-h*h+d*(d+2*c)+l);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(jc).addScaledVector(va,d),m}intersectSphere(e,t){Oi.subVectors(e.center,this.origin);let i=Oi.dot(this.direction),r=Oi.dot(Oi)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,i,r,s){eu.subVectors(t,e),_a.subVectors(i,e),tu.crossVectors(eu,_a);let o=this.direction.dot(tu),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;or.subVectors(this.origin,e);let c=a*this.direction.dot(_a.crossVectors(or,_a));if(c<0)return null;let l=a*this.direction.dot(eu.cross(or));if(l<0||c+l>o)return null;let u=-a*or.dot(tu);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dt=class n{constructor(e,t,i,r,s,o,a,c,l,u,h,d,m,y,g,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,h,d,m,y,g,p)}set(e,t,i,r,s,o,a,c,l,u,h,d,m,y,g,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=h,f[14]=d,f[3]=m,f[7]=y,f[11]=g,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/ys.setFromMatrixColumn(e,0).length(),s=1/ys.setFromMatrixColumn(e,1).length(),o=1/ys.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=o*u,m=o*h,y=a*u,g=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=m+y*l,t[5]=d-g*l,t[9]=-a*c,t[2]=g-d*l,t[6]=y+m*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,m=c*h,y=l*u,g=l*h;t[0]=d+g*a,t[4]=y*a-m,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=m*a-y,t[6]=g+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,m=c*h,y=l*u,g=l*h;t[0]=d-g*a,t[4]=-o*h,t[8]=y+m*a,t[1]=m+y*a,t[5]=o*u,t[9]=g-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,m=o*h,y=a*u,g=a*h;t[0]=c*u,t[4]=y*l-m,t[8]=d*l+g,t[1]=c*h,t[5]=g*l+d,t[9]=m*l-y,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,m=o*l,y=a*c,g=a*l;t[0]=c*u,t[4]=g-d*h,t[8]=y*h+m,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=m*h+y,t[10]=d-g*h}else if(e.order==="XZY"){let d=o*c,m=o*l,y=a*c,g=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+g,t[5]=o*u,t[9]=m*h-y,t[2]=y*h-m,t[6]=a*u,t[10]=g*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gg,e,xg)}lookAt(e,t,i){let r=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),ar.crossVectors(i,Cn),ar.lengthSq()===0&&(Math.abs(i.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),ar.crossVectors(i,Cn)),ar.normalize(),ba.crossVectors(Cn,ar),r[0]=ar.x,r[4]=ba.x,r[8]=Cn.x,r[1]=ar.y,r[5]=ba.y,r[9]=Cn.y,r[2]=ar.z,r[6]=ba.z,r[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],m=i[13],y=i[2],g=i[6],p=i[10],f=i[14],w=i[3],b=i[7],x=i[11],M=i[15],_=r[0],T=r[4],E=r[8],v=r[12],S=r[1],A=r[5],R=r[9],I=r[13],B=r[2],z=r[6],k=r[10],N=r[14],D=r[3],G=r[7],U=r[11],O=r[15];return s[0]=o*_+a*S+c*B+l*D,s[4]=o*T+a*A+c*z+l*G,s[8]=o*E+a*R+c*k+l*U,s[12]=o*v+a*I+c*N+l*O,s[1]=u*_+h*S+d*B+m*D,s[5]=u*T+h*A+d*z+m*G,s[9]=u*E+h*R+d*k+m*U,s[13]=u*v+h*I+d*N+m*O,s[2]=y*_+g*S+p*B+f*D,s[6]=y*T+g*A+p*z+f*G,s[10]=y*E+g*R+p*k+f*U,s[14]=y*v+g*I+p*N+f*O,s[3]=w*_+b*S+x*B+M*D,s[7]=w*T+b*A+x*z+M*G,s[11]=w*E+b*R+x*k+M*U,s[15]=w*v+b*I+x*N+M*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],m=e[14],y=e[3],g=e[7],p=e[11],f=e[15];return y*(+s*c*h-r*l*h-s*a*d+i*l*d+r*a*m-i*c*m)+g*(+t*c*m-t*l*d+s*o*d-r*o*m+r*l*u-s*c*u)+p*(+t*l*h-t*a*m-s*o*h+i*o*m+s*a*u-i*l*u)+f*(-r*a*u-t*c*h+t*a*d+r*o*h-i*o*d+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],m=e[11],y=e[12],g=e[13],p=e[14],f=e[15],w=h*p*l-g*d*l+g*c*m-a*p*m-h*c*f+a*d*f,b=y*d*l-u*p*l-y*c*m+o*p*m+u*c*f-o*d*f,x=u*g*l-y*h*l+y*a*m-o*g*m-u*a*f+o*h*f,M=y*h*c-u*g*c-y*a*d+o*g*d+u*a*p-o*h*p,_=t*w+i*b+r*x+s*M;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/_;return e[0]=w*T,e[1]=(g*d*s-h*p*s-g*r*m+i*p*m+h*r*f-i*d*f)*T,e[2]=(a*p*s-g*c*s+g*r*l-i*p*l-a*r*f+i*c*f)*T,e[3]=(h*c*s-a*d*s-h*r*l+i*d*l+a*r*m-i*c*m)*T,e[4]=b*T,e[5]=(u*p*s-y*d*s+y*r*m-t*p*m-u*r*f+t*d*f)*T,e[6]=(y*c*s-o*p*s-y*r*l+t*p*l+o*r*f-t*c*f)*T,e[7]=(o*d*s-u*c*s+u*r*l-t*d*l-o*r*m+t*c*m)*T,e[8]=x*T,e[9]=(y*h*s-u*g*s-y*i*m+t*g*m+u*i*f-t*h*f)*T,e[10]=(o*g*s-y*a*s+y*i*l-t*g*l-o*i*f+t*a*f)*T,e[11]=(u*a*s-o*h*s-u*i*l+t*h*l+o*i*m-t*a*m)*T,e[12]=M*T,e[13]=(u*g*r-y*h*r+y*i*d-t*g*d-u*i*p+t*h*p)*T,e[14]=(y*a*r-o*g*r-y*i*c+t*g*c+o*i*p-t*a*p)*T,e[15]=(o*h*r-u*a*r+u*i*c-t*h*c-o*i*d+t*a*d)*T,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,d=s*l,m=s*u,y=s*h,g=o*u,p=o*h,f=a*h,w=c*l,b=c*u,x=c*h,M=i.x,_=i.y,T=i.z;return r[0]=(1-(g+f))*M,r[1]=(m+x)*M,r[2]=(y-b)*M,r[3]=0,r[4]=(m-x)*_,r[5]=(1-(d+f))*_,r[6]=(p+w)*_,r[7]=0,r[8]=(y+b)*T,r[9]=(p-w)*T,r[10]=(1-(d+g))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=ys.set(r[0],r[1],r[2]).length(),o=ys.set(r[4],r[5],r[6]).length(),a=ys.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ri.copy(this);let l=1/s,u=1/o,h=1/a;return ri.elements[0]*=l,ri.elements[1]*=l,ri.elements[2]*=l,ri.elements[4]*=u,ri.elements[5]*=u,ri.elements[6]*=u,ri.elements[8]*=h,ri.elements[9]*=h,ri.elements[10]*=h,t.setFromRotationMatrix(ri),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=oi,c=!1){let l=this.elements,u=2*s/(t-e),h=2*s/(i-r),d=(t+e)/(t-e),m=(i+r)/(i-r),y,g;if(c)y=s/(o-s),g=o*s/(o-s);else if(a===oi)y=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Mo)y=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=y,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=oi,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-r),d=-(t+e)/(t-e),m=-(i+r)/(i-r),y,g;if(c)y=1/(o-s),g=o/(o-s);else if(a===oi)y=-2/(o-s),g=-(o+s)/(o-s);else if(a===Mo)y=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=y,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ys=new V,ri=new Dt,gg=new V(0,0,0),xg=new V(1,1,1),ar=new V,ba=new V,Cn=new V,Hf=new Dt,Gf=new Zi,li=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],d=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Hf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gf.setFromEuler(this),this.setFromQuaternion(Gf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";To=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},yg=0,Wf=new V,vs=new Zi,zi=new Dt,Ma=new V,go=new V,vg=new V,_g=new Zi,Xf=new V(1,0,0),Zf=new V(0,1,0),qf=new V(0,0,1),Qf={type:"added"},bg={type:"removed"},_s={type:"childadded",child:null},nu={type:"childremoved",child:null},Zt=class n extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=Vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new li,i=new Zi,r=new V(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Dt},normalMatrix:{value:new qe}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new To,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.multiply(vs),this}rotateOnWorldAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.premultiply(vs),this}rotateX(e){return this.rotateOnAxis(Xf,e)}rotateY(e){return this.rotateOnAxis(Zf,e)}rotateZ(e){return this.rotateOnAxis(qf,e)}translateOnAxis(e,t){return Wf.copy(e).applyQuaternion(this.quaternion),this.position.add(Wf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xf,e)}translateY(e){return this.translateOnAxis(Zf,e)}translateZ(e){return this.translateOnAxis(qf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ma.copy(e):Ma.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(go,Ma,this.up):zi.lookAt(Ma,go,this.up),this.quaternion.setFromRotationMatrix(zi),r&&(zi.extractRotation(r.matrixWorld),vs.setFromRotationMatrix(zi),this.quaternion.premultiply(vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qf),_s.child=e,this.dispatchEvent(_s),_s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bg),nu.child=e,this.dispatchEvent(nu),nu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qf),_s.child=e,this.dispatchEvent(_s),_s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,e,vg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,_g,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),m=o(e.animations),y=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),y.length>0&&(i.nodes=y)}return i.object=r,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Zt.DEFAULT_UP=new V(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;si=new V,Vi=new V,iu=new V,Hi=new V,bs=new V,Ms=new V,Yf=new V,ru=new V,su=new V,ou=new V,au=new Rt,lu=new Rt,cu=new Rt,ur=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),si.subVectors(e,t),r.cross(si);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){si.subVectors(r,t),Vi.subVectors(i,t),iu.subVectors(e,t);let o=si.dot(si),a=si.dot(Vi),c=si.dot(iu),l=Vi.dot(Vi),u=Vi.dot(iu),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,m=(l*c-a*u)*d,y=(o*u-a*c)*d;return s.set(1-m-y,y,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,Hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Hi.x),c.addScaledVector(o,Hi.y),c.addScaledVector(a,Hi.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return au.setScalar(0),lu.setScalar(0),cu.setScalar(0),au.fromBufferAttribute(e,t),lu.fromBufferAttribute(e,i),cu.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(au,s.x),o.addScaledVector(lu,s.y),o.addScaledVector(cu,s.z),o}static isFrontFacing(e,t,i,r){return si.subVectors(i,t),Vi.subVectors(e,t),si.cross(Vi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),si.cross(Vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;bs.subVectors(r,i),Ms.subVectors(s,i),ru.subVectors(e,i);let c=bs.dot(ru),l=Ms.dot(ru);if(c<=0&&l<=0)return t.copy(i);su.subVectors(e,r);let u=bs.dot(su),h=Ms.dot(su);if(u>=0&&h<=u)return t.copy(r);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(bs,o);ou.subVectors(e,s);let m=bs.dot(ou),y=Ms.dot(ou);if(y>=0&&m<=y)return t.copy(s);let g=m*l-c*y;if(g<=0&&l>=0&&y<=0)return a=l/(l-y),t.copy(i).addScaledVector(Ms,a);let p=u*y-m*h;if(p<=0&&h-u>=0&&m-y>=0)return Yf.subVectors(s,r),a=(h-u)/(h-u+(m-y)),t.copy(r).addScaledVector(Yf,a);let f=1/(p+g+d);return o=g*f,a=d*f,t.copy(i).addScaledVector(bs,o).addScaledVector(Ms,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},lr={h:0,s:0,l:0},Sa={h:0,s:0,l:0};ie=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,rt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=rt.workingColorSpace){if(e=Hu(e,1),t=Ke(t,0,1),i=Ke(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=uu(o,s,e+1/3),this.g=uu(o,s,e),this.b=uu(o,s,e-1/3)}return rt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ln){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ln){let i=Wd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=Es(e.r),this.g=Es(e.g),this.b=Es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ln){return rt.workingToColorSpace(Kt.copy(this),e),Math.round(Ke(Kt.r*255,0,255))*65536+Math.round(Ke(Kt.g*255,0,255))*256+Math.round(Ke(Kt.b*255,0,255))}getHexString(e=Ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(Kt.copy(this),t);let i=Kt.r,r=Kt.g,s=Kt.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=Ln){rt.workingToColorSpace(Kt.copy(this),e);let t=Kt.r,i=Kt.g,r=Kt.b;return e!==Ln?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(lr),this.setHSL(lr.h+e,lr.s+t,lr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(lr),e.getHSL(Sa);let i=vo(lr.h,Sa.h,t),r=vo(lr.s,Sa.s,t),s=vo(lr.l,Sa.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new ie;ie.NAMES=Wd;Mg=0,pr=class extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=Vs(),this.name="",this.type="Material",this.blending=zr,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Na,this.blendDst=Fa,this.blendEquation=fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=Vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Or,this.stencilZFail=Or,this.stencilZPass=Or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==zr&&(i.blending=this.blending),this.side!==Wi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Na&&(i.blendSrc=this.blendSrc),this.blendDst!==Fa&&(i.blendDst=this.blendDst),this.blendEquation!==fr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Vr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Or&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Or&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Or&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ci=class extends pr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Bt=new V,wa=new st,Sg=0,zt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Mu,this.updateRanges=[],this.gpuType=Ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXY(t,wa.x,wa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=As(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=an(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=As(t,this.array)),t}setX(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=As(t,this.array)),t}setY(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=As(t,this.array)),t}setZ(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=As(t,this.array)),t}setW(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),i=an(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),i=an(i,this.array),r=an(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),i=an(i,this.array),r=an(r,this.array),s=an(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Mu&&(e.usage=this.usage),e}},Ao=class extends zt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Eo=class extends zt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},tt=class extends zt{constructor(e,t,i){super(new Float32Array(e),t,i)}},wg=0,Hn=new Dt,hu=new Zt,Ss=new V,Rn=new dr,xo=new dr,Xt=new V,Lt=class n extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=Vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wu(e)?Eo:Ao)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new qe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,i){return Hn.makeTranslation(e,t,i),this.applyMatrix4(Hn),this}scale(e,t,i){return Hn.makeScale(e,t,i),this.applyMatrix4(Hn),this}lookAt(e){return hu.lookAt(e),hu.updateMatrix(),this.applyMatrix4(hu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Rn.setFromBufferAttribute(s),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Is);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];xo.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(Rn.min,xo.min),Rn.expandByPoint(Xt),Xt.addVectors(Rn.max,xo.max),Rn.expandByPoint(Xt)):(Rn.expandByPoint(xo.min),Rn.expandByPoint(xo.max))}Rn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Xt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Xt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Xt.fromBufferAttribute(a,l),c&&(Ss.fromBufferAttribute(e,l),Xt.add(Ss)),r=Math.max(r,i.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<i.count;E++)a[E]=new V,c[E]=new V;let l=new V,u=new V,h=new V,d=new st,m=new st,y=new st,g=new V,p=new V;function f(E,v,S){l.fromBufferAttribute(i,E),u.fromBufferAttribute(i,v),h.fromBufferAttribute(i,S),d.fromBufferAttribute(s,E),m.fromBufferAttribute(s,v),y.fromBufferAttribute(s,S),u.sub(l),h.sub(l),m.sub(d),y.sub(d);let A=1/(m.x*y.y-y.x*m.y);isFinite(A)&&(g.copy(u).multiplyScalar(y.y).addScaledVector(h,-m.y).multiplyScalar(A),p.copy(h).multiplyScalar(m.x).addScaledVector(u,-y.x).multiplyScalar(A),a[E].add(g),a[v].add(g),a[S].add(g),c[E].add(p),c[v].add(p),c[S].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let E=0,v=w.length;E<v;++E){let S=w[E],A=S.start,R=S.count;for(let I=A,B=A+R;I<B;I+=3)f(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let b=new V,x=new V,M=new V,_=new V;function T(E){M.fromBufferAttribute(r,E),_.copy(M);let v=a[E];b.copy(v),b.sub(M.multiplyScalar(M.dot(v))).normalize(),x.crossVectors(_,v);let A=x.dot(c[E])<0?-1:1;o.setXYZW(E,b.x,b.y,b.z,A)}for(let E=0,v=w.length;E<v;++E){let S=w[E],A=S.start,R=S.count;for(let I=A,B=A+R;I<B;I+=3)T(e.getX(I+0)),T(e.getX(I+1)),T(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let r=new V,s=new V,o=new V,a=new V,c=new V,l=new V,u=new V,h=new V;if(e)for(let d=0,m=e.count;d<m;d+=3){let y=e.getX(d+0),g=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,y),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,p),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,p),a.add(u),c.add(u),l.add(u),i.setXYZ(y,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,m=t.count;d<m;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),m=0,y=0;for(let g=0,p=c.length;g<p;g++){a.isInterleavedBufferAttribute?m=c[g]*a.data.stride+a.offset:m=c[g]*u;for(let f=0;f<u;f++)d[y++]=l[m++]}return new zt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],m=e(d,i);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let m=l[h];u.push(m.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let d=0,m=h.length;d<m;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jf=new Dt,Fr=new Wa,Ta=new Is,$f=new V,Aa=new V,Ea=new V,Ca=new V,fu=new V,Ra=new V,Kf=new V,La=new V,it=class extends Zt{constructor(e=new Lt,t=new ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ra.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],h=s[c];u!==0&&(fu.fromBufferAttribute(h,e),o?Ra.addScaledVector(fu,u):Ra.addScaledVector(fu.sub(t),u))}t.add(Ra)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ta.copy(i.boundingSphere),Ta.applyMatrix4(s),Fr.copy(e.ray).recast(e.near),!(Ta.containsPoint(Fr.origin)===!1&&(Fr.intersectSphere(Ta,$f)===null||Fr.origin.distanceToSquared($f)>(e.far-e.near)**2))&&(Jf.copy(s).invert(),Fr.copy(e.ray).applyMatrix4(Jf),!(i.boundingBox!==null&&Fr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Fr)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let y=0,g=d.length;y<g;y++){let p=d[y],f=o[p.materialIndex],w=Math.max(p.start,m.start),b=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let x=w,M=b;x<M;x+=3){let _=a.getX(x),T=a.getX(x+1),E=a.getX(x+2);r=Pa(this,f,e,i,l,u,h,_,T,E),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let y=Math.max(0,m.start),g=Math.min(a.count,m.start+m.count);for(let p=y,f=g;p<f;p+=3){let w=a.getX(p),b=a.getX(p+1),x=a.getX(p+2);r=Pa(this,o,e,i,l,u,h,w,b,x),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let y=0,g=d.length;y<g;y++){let p=d[y],f=o[p.materialIndex],w=Math.max(p.start,m.start),b=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let x=w,M=b;x<M;x+=3){let _=x,T=x+1,E=x+2;r=Pa(this,f,e,i,l,u,h,_,T,E),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let y=Math.max(0,m.start),g=Math.min(c.count,m.start+m.count);for(let p=y,f=g;p<f;p+=3){let w=p,b=p+1,x=p+2;r=Pa(this,o,e,i,l,u,h,w,b,x),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};ks=class n extends Lt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,m=0;y("z","y","x",-1,-1,i,t,e,o,s,0),y("z","y","x",1,-1,i,t,-e,o,s,1),y("x","z","y",1,1,e,i,t,r,o,2),y("x","z","y",1,-1,e,i,-t,r,o,3),y("x","y","z",1,-1,e,t,i,r,s,4),y("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(h,2));function y(g,p,f,w,b,x,M,_,T,E,v){let S=x/T,A=M/E,R=x/2,I=M/2,B=_/2,z=T+1,k=E+1,N=0,D=0,G=new V;for(let U=0;U<k;U++){let O=U*A-I;for(let $=0;$<z;$++){let se=$*S-R;G[g]=se*w,G[p]=O*b,G[f]=B,l.push(G.x,G.y,G.z),G[g]=0,G[p]=0,G[f]=_>0?1:-1,u.push(G.x,G.y,G.z),h.push($/T),h.push(1-U/E),N+=1}}for(let U=0;U<E;U++)for(let O=0;O<T;O++){let $=d+O+z*U,se=d+O+z*(U+1),de=d+(O+1)+z*(U+1),oe=d+(O+1)+z*U;c.push($,se,oe),c.push(se,de,oe),D+=6}a.addGroup(m,D,v),m+=D,d+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Xd={clone:qr,merge:jt},Eg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends pr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Eg,this.fragmentShader=Cg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qr(e.uniforms),this.uniformsGroups=Ag(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Co=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cr=new V,jf=new st,ed=new st,_n=class extends Co{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan(yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cr.x,cr.y).multiplyScalar(-e/cr.z),cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cr.x,cr.y).multiplyScalar(-e/cr.z)}getViewSize(e,t){return this.getViewBounds(e,jf,ed),t.subVectors(ed,jf)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ws=-90,Ts=1,Xa=class extends Zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new _n(ws,Ts,e,t);r.layers=this.layers,this.add(r);let s=new _n(ws,Ts,e,t);s.layers=this.layers,this.add(s);let o=new _n(ws,Ts,e,t);o.layers=this.layers,this.add(o);let a=new _n(ws,Ts,e,t);a.layers=this.layers,this.add(a);let c=new _n(ws,Ts,e,t);c.layers=this.layers,this.add(c);let l=new _n(ws,Ts,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===oi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Mo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,d,m),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},Ro=class extends Pn{constructor(e=[],t=Xr,i,r,s,o,a,c,l,u){super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Za=class extends Wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ro(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ks(5,5,5),s=new ln({name:"CubemapFromEquirect",uniforms:qr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:ui});s.uniforms.tEquirect.value=t;let o=new it(r,s),a=t.minFilter;return t.minFilter===Si&&(t.minFilter=ai),new Xa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Ft=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rg={type:"move"},Ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let g of e.hand.values()){let p=t.getJointPose(g,i),f=this._getHandJoint(l,g);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),m=.02,y=.005;l.inputState.pinching&&d>m+y?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=m-y&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rg)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ft;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Lo=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},du=new V,Lg=new V,Pg=new qe,bi=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=du.subVectors(i,t).cross(Lg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(du),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Pg.getNormalMatrix(e),r=this.coplanarPoint(du).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Br=new Is,Ig=new st(.5,.5),Ia=new V,Po=class{constructor(e=new bi,t=new bi,i=new bi,r=new bi,s=new bi,o=new bi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=oi,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],h=s[5],d=s[6],m=s[7],y=s[8],g=s[9],p=s[10],f=s[11],w=s[12],b=s[13],x=s[14],M=s[15];if(r[0].setComponents(l-o,m-u,f-y,M-w).normalize(),r[1].setComponents(l+o,m+u,f+y,M+w).normalize(),r[2].setComponents(l+a,m+h,f+g,M+b).normalize(),r[3].setComponents(l-a,m-h,f-g,M-b).normalize(),i)r[4].setComponents(c,d,p,x).normalize(),r[5].setComponents(l-c,m-d,f-p,M-x).normalize();else if(r[4].setComponents(l-c,m-d,f-p,M-x).normalize(),t===oi)r[5].setComponents(l+c,m+d,f+p,M+x).normalize();else if(t===Mo)r[5].setComponents(c,d,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Br.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Br)}intersectsSprite(e){Br.center.set(0,0,0);let t=Ig.distanceTo(e.center);return Br.radius=.7071067811865476+t,Br.applyMatrix4(e.matrixWorld),this.intersectsSphere(Br)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Ia.x=r.normal.x>0?e.max.x:e.min.x,Ia.y=r.normal.y>0?e.max.y:e.min.y,Ia.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Io=class extends Pn{constructor(e,t,i=xr,r,s,o,a=Gn,c=Gn,l,u=Cs,h=1){if(u!==Cs&&u!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ps(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ko=class extends Pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Do=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let u=i[r],d=i[r+1]-u,m=(o-u)/d;return(r+m)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new st:new V);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new V,r=[],s=[],o=[],a=new V,c=new Dt;for(let m=0;m<=e;m++){let y=m/e;r[m]=this.getTangentAt(y,new V)}s[0]=new V,o[0]=new V;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(r[m-1],r[m]),a.length()>Number.EPSILON){a.normalize();let y=Math.acos(Ke(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(c.makeRotationAxis(a,y))}o[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos(Ke(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(m=-m);for(let y=1;y<=e;y++)s[y].applyMatrix4(c.makeRotationAxis(r[y],m*y)),o[y].crossVectors(r[y],s[y])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};ka=new V,pu=new Zu,mu=new Zu,gu=new Zu,Vt=class extends Do{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new V){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(ka.subVectors(r[0],r[1]).add(r[0]),l=ka);let h=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(ka.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=ka),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,y=Math.pow(l.distanceToSquared(h),m),g=Math.pow(h.distanceToSquared(d),m),p=Math.pow(d.distanceToSquared(u),m);g<1e-4&&(g=1),y<1e-4&&(y=g),p<1e-4&&(p=g),pu.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,y,g,p),mu.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,y,g,p),gu.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,y,g,p)}else this.curveType==="catmullrom"&&(pu.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),mu.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),gu.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return i.set(pu.calc(c),mu.calc(c),gu.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new V().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Us=class extends Do{constructor(e=new V,t=new V,i=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new V){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(xu(e,r.x,s.x,o.x,a.x),xu(e,r.y,s.y,o.y,a.y),xu(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gr=class n extends Lt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,h=e/a,d=t/c,m=[],y=[],g=[],p=[];for(let f=0;f<u;f++){let w=f*d-o;for(let b=0;b<l;b++){let x=b*h-s;y.push(x,-w,0),g.push(0,0,1),p.push(b/a),p.push(1-f/c)}}for(let f=0;f<c;f++)for(let w=0;w<a;w++){let b=w+l*f,x=w+l*(f+1),M=w+1+l*(f+1),_=w+1+l*f;m.push(b,x,_),m.push(x,M,_)}this.setIndex(m),this.setAttribute("position",new tt(y,3)),this.setAttribute("normal",new tt(g,3)),this.setAttribute("uv",new tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Qt=class extends pr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ou,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},qa=class extends pr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qa=class extends pr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Wr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ya=class extends Wr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yu,endingEnd:yu}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case vu:s=e,a=2*t-i;break;case _u:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case vu:o=e,c=2*i-t;break;case _u:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,m=this._weightNext,y=(i-t)/(r-t),g=y*y,p=g*y,f=-d*p+2*d*g-d*y,w=(1+d)*p+(-1.5-2*d)*g+(-.5+d)*y+1,b=(-1-m)*p+(1.5+m)*g+.5*y,x=m*p-m*g;for(let M=0;M!==a;++M)s[M]=f*o[u+M]+w*o[l+M]+b*o[c+M]+x*o[h+M];return s}},Ja=class extends Wr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(r-t),h=1-u;for(let d=0;d!==a;++d)s[d]=o[l+d]*h+o[c+d]*u;return s}},$a=class extends Wr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},In=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Da(t,this.TimeBufferType),this.values=Da(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Da(e.times,Array),values:Da(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new $a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ya(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case _o:t=this.InterpolantFactoryMethodDiscrete;break;case za:t=this.InterpolantFactoryMethodLinear;break;case Ua:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _o;case this.InterpolantFactoryMethodLinear:return za;case this.InterpolantFactoryMethodSmooth:return Ua}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&Fg(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ua,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let h=a*i,d=h-i,m=h+i;for(let y=0;y!==i;++y){let g=t[h+y];if(g!==t[d+y]||g!==t[m+y]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let m=0;m!==i;++m)t[d+m]=t[h+m]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=za;mr=class extends In{constructor(e,t,i){super(e,t,i)}};mr.prototype.ValueTypeName="bool";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=_o;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;Ka=class extends In{constructor(e,t,i,r){super(e,t,i,r)}};Ka.prototype.ValueTypeName="color";ja=class extends In{constructor(e,t,i,r){super(e,t,i,r)}};ja.prototype.ValueTypeName="number";el=class extends Wr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)Zi.slerpFlat(s,0,o,l-a,o,l,c);return s}},Uo=class extends In{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new el(this.times,this.values,this.getValueSize(),e)}};Uo.prototype.ValueTypeName="quaternion";Uo.prototype.InterpolantFactoryMethodSmooth=void 0;gr=class extends In{constructor(e,t,i){super(e,t,i)}};gr.prototype.ValueTypeName="string";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=_o;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;tl=class extends In{constructor(e,t,i,r){super(e,t,i,r)}};tl.prototype.ValueTypeName="vector";nl=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let m=l[h],y=l[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return y}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Zd=new nl,il=class{constructor(e){this.manager=e!==void 0?e:Zd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};il.DEFAULT_MATERIAL_NAME="__DEFAULT";Ns=class extends Co{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rl=class extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},qu="\\[\\]\\.:\\/",Bg=new RegExp("["+qu+"]","g"),Qu="[^"+qu+"]",Og="[^"+qu.replace("\\.","")+"]",zg=/((?:WC+[\/:])*)/.source.replace("WC",Qu),Vg=/(WCOD+)?/.source.replace("WCOD",Og),Hg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qu),Gg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qu),Wg=new RegExp("^"+zg+Vg+Hg+Gg+"$"),Xg=["material","materials","bones","map"],Su=class{constructor(e,t,i){let r=i||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Bg,"")}static parseTrackName(e){let t=Wg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Xg.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=Su;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Eb=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function gp(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Qg(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),a.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((m,y)=>m.start-y.start);let d=0;for(let m=1;m<h.length;m++){let y=h[d],g=h[m];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++d,h[d]=g)}h.length=d+1;for(let m=0,y=h.length;m<y;m++){let g=h[m];n.bufferSubData(l,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}function Rx(n,e,t,i,r,s,o){let a=new ie(0),c=s===!0?0:1,l,u,h=null,d=0,m=null;function y(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?t:e).get(x)),x}function g(b){let x=!1,M=y(b);M===null?f(a,c):M&&M.isColor&&(f(M,1),x=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(b,x){let M=y(x);M&&(M.isCubeTexture||M.mapping===No)?(u===void 0&&(u=new it(new ks(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:qr(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(_,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Qr.copy(x.backgroundRotation),Qr.x*=-1,Qr.y*=-1,Qr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Qr.y*=-1,Qr.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Cx.makeRotationFromEuler(Qr)),u.material.toneMapped=rt.getTransfer(M.colorSpace)!==dt,(h!==M||d!==M.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,h=M,d=M.version,m=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new it(new Gr(2,2),new ln({name:"BackgroundMaterial",uniforms:qr(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=rt.getTransfer(M.colorSpace)!==dt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,m=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function f(b,x){b.getRGB(Yl,Xu(n)),i.buffers.color.setClear(Yl.r,Yl.g,Yl.b,x,o)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,x=1){a.set(b),c=x,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,f(a,c)},render:g,addToRenderList:p,dispose:w}}function Lx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(S,A,R,I,B){let z=!1,k=h(I,R,A);s!==k&&(s=k,l(s.object)),z=m(S,I,R,B),z&&y(S,I,R,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,x(S,A,R,I),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function h(S,A,R){let I=R.wireframe===!0,B=i[S.id];B===void 0&&(B={},i[S.id]=B);let z=B[A.id];z===void 0&&(z={},B[A.id]=z);let k=z[I];return k===void 0&&(k=d(c()),z[I]=k),k}function d(S){let A=[],R=[],I=[];for(let B=0;B<t;B++)A[B]=0,R[B]=0,I[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:R,attributeDivisors:I,object:S,attributes:{},index:null}}function m(S,A,R,I){let B=s.attributes,z=A.attributes,k=0,N=R.getAttributes();for(let D in N)if(N[D].location>=0){let U=B[D],O=z[D];if(O===void 0&&(D==="instanceMatrix"&&S.instanceMatrix&&(O=S.instanceMatrix),D==="instanceColor"&&S.instanceColor&&(O=S.instanceColor)),U===void 0||U.attribute!==O||O&&U.data!==O.data)return!0;k++}return s.attributesNum!==k||s.index!==I}function y(S,A,R,I){let B={},z=A.attributes,k=0,N=R.getAttributes();for(let D in N)if(N[D].location>=0){let U=z[D];U===void 0&&(D==="instanceMatrix"&&S.instanceMatrix&&(U=S.instanceMatrix),D==="instanceColor"&&S.instanceColor&&(U=S.instanceColor));let O={};O.attribute=U,U&&U.data&&(O.data=U.data),B[D]=O,k++}s.attributes=B,s.attributesNum=k,s.index=I}function g(){let S=s.newAttributes;for(let A=0,R=S.length;A<R;A++)S[A]=0}function p(S){f(S,0)}function f(S,A){let R=s.newAttributes,I=s.enabledAttributes,B=s.attributeDivisors;R[S]=1,I[S]===0&&(n.enableVertexAttribArray(S),I[S]=1),B[S]!==A&&(n.vertexAttribDivisor(S,A),B[S]=A)}function w(){let S=s.newAttributes,A=s.enabledAttributes;for(let R=0,I=A.length;R<I;R++)A[R]!==S[R]&&(n.disableVertexAttribArray(R),A[R]=0)}function b(S,A,R,I,B,z,k){k===!0?n.vertexAttribIPointer(S,A,R,B,z):n.vertexAttribPointer(S,A,R,I,B,z)}function x(S,A,R,I){g();let B=I.attributes,z=R.getAttributes(),k=A.defaultAttributeValues;for(let N in z){let D=z[N];if(D.location>=0){let G=B[N];if(G===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(G=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(G=S.instanceColor)),G!==void 0){let U=G.normalized,O=G.itemSize,$=e.get(G);if($===void 0)continue;let se=$.buffer,de=$.type,oe=$.bytesPerElement,Q=de===n.INT||de===n.UNSIGNED_INT||G.gpuType===ml;if(G.isInterleavedBufferAttribute){let j=G.data,pe=j.stride,ae=G.offset;if(j.isInstancedInterleavedBuffer){for(let me=0;me<D.locationSize;me++)f(D.location+me,j.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let me=0;me<D.locationSize;me++)p(D.location+me);n.bindBuffer(n.ARRAY_BUFFER,se);for(let me=0;me<D.locationSize;me++)b(D.location+me,O/D.locationSize,de,U,pe*oe,(ae+O/D.locationSize*me)*oe,Q)}else{if(G.isInstancedBufferAttribute){for(let j=0;j<D.locationSize;j++)f(D.location+j,G.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let j=0;j<D.locationSize;j++)p(D.location+j);n.bindBuffer(n.ARRAY_BUFFER,se);for(let j=0;j<D.locationSize;j++)b(D.location+j,O/D.locationSize,de,U,O*oe,O/D.locationSize*j*oe,Q)}}else if(k!==void 0){let U=k[N];if(U!==void 0)switch(U.length){case 2:n.vertexAttrib2fv(D.location,U);break;case 3:n.vertexAttrib3fv(D.location,U);break;case 4:n.vertexAttrib4fv(D.location,U);break;default:n.vertexAttrib1fv(D.location,U)}}}}w()}function M(){E();for(let S in i){let A=i[S];for(let R in A){let I=A[R];for(let B in I)u(I[B].object),delete I[B];delete A[R]}delete i[S]}}function _(S){if(i[S.id]===void 0)return;let A=i[S.id];for(let R in A){let I=A[R];for(let B in I)u(I[B].object),delete I[B];delete A[R]}delete i[S.id]}function T(S){for(let A in i){let R=i[A];if(R[S.id]===void 0)continue;let I=R[S.id];for(let B in I)u(I[B].object),delete I[B];delete R[S.id]}}function E(){v(),o=!0,s!==r&&(s=r,l(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:v,dispose:M,releaseStatesOfGeometry:_,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:p,disableUnusedAttributes:w}}function Px(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let m=0;for(let y=0;y<h;y++)m+=u[y];t.update(m,i,1)}function c(l,u,h,d){if(h===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let y=0;y<l.length;y++)o(l[y],u[y],d[y]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,u,0,d,0,h);let y=0;for(let g=0;g<h;g++)y+=u[g]*d[g];t.update(y,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Ix(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==Xn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let E=T===Bs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==wi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Ti&&!E)}function c(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=y>0,_=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:y,maxTextureSize:g,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:x,vertexTextures:M,maxSamples:_}}function kx(n){let e=this,t=null,i=0,r=!1,s=!1,o=new bi,a=new qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let m=h.length!==0||d||i!==0||r;return r=d,i=h.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,m){let y=h.clippingPlanes,g=h.clipIntersection,p=h.clipShadows,f=n.get(h);if(!r||y===null||y.length===0||s&&!p)s?u(null):l();else{let w=s?0:i,b=w*4,x=f.clippingState||null;c.value=x,x=u(y,d,b,m);for(let M=0;M!==b;++M)x[M]=t[M];f.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,m,y){let g=h!==null?h.length:0,p=null;if(g!==0){if(p=c.value,y!==!0||p===null){let f=m+g*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(p===null||p.length<f)&&(p=new Float32Array(f));for(let b=0,x=m;b!==g;++b,x+=4)o.copy(h[b]).applyMatrix4(w,a),o.normal.toArray(p,x),p[x+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function Dx(n){let e=new WeakMap;function t(o,a){return a===fl?o.mapping=Xr:a===dl&&(o.mapping=Zr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===fl||a===dl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Za(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}function Nx(n){let e=[],t=[],i=[],r=n,s=n-Gs+1+qd.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-Gs?c=qd[o-n+Gs-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,y=6,g=3,p=2,f=1,w=new Float32Array(g*y*m),b=new Float32Array(p*y*m),x=new Float32Array(f*y*m);for(let _=0;_<m;_++){let T=_%3*2/3-1,E=_>2?0:-1,v=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];w.set(v,g*y*_),b.set(d,p*y*_);let S=[_,_,_,_,_,_];x.set(S,f*y*_)}let M=new Lt;M.setAttribute("position",new zt(w,g)),M.setAttribute("uv",new zt(b,p)),M.setAttribute("faceIndex",new zt(x,f)),e.push(M),r>Gs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Jd(n,e,t){let i=new Wn(n,e,t);return i.texture.mapping=No,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Jl(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Fx(n,e,t){let i=new Float32Array($r),r=new V(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:$r,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:hh(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function $d(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hh(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Kd(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function hh(){return`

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
	`}function Bx(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===fl||c===dl,u=c===Xr||c===Zr;if(l||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Kl(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let m=a.image;return l&&m&&m.height>0||u&&m&&r(m)?(t===null&&(t=new Kl(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Ox(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Ls("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function zx(n,e,t,i){let r={},s=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let y in d.attributes)e.remove(d.attributes[y]);d.removeEventListener("dispose",o),delete r[d.id];let m=s.get(d);m&&(e.remove(m),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let m in d)e.update(d[m],n.ARRAY_BUFFER)}function l(h){let d=[],m=h.index,y=h.attributes.position,g=0;if(m!==null){let w=m.array;g=m.version;for(let b=0,x=w.length;b<x;b+=3){let M=w[b+0],_=w[b+1],T=w[b+2];d.push(M,_,_,T,T,M)}}else if(y!==void 0){let w=y.array;g=y.version;for(let b=0,x=w.length/3-1;b<x;b+=3){let M=b+0,_=b+1,T=b+2;d.push(M,_,_,T,T,M)}}else return;let p=new(Wu(d)?Eo:Ao)(d,1);p.version=g;let f=s.get(h);f&&e.remove(f),s.set(h,p)}function u(h){let d=s.get(h);if(d){let m=h.index;m!==null&&d.version<m.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Vx(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,m){n.drawElements(i,m,s,d*o),t.update(m,i,1)}function l(d,m,y){y!==0&&(n.drawElementsInstanced(i,m,s,d*o,y),t.update(m,i,y))}function u(d,m,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,d,0,y);let p=0;for(let f=0;f<y;f++)p+=m[f];t.update(p,i,1)}function h(d,m,y,g){if(y===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<d.length;f++)l(d[f]/o,m[f],g[f]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,s,d,0,g,0,y);let f=0;for(let w=0;w<y;w++)f+=m[w]*g[w];t.update(f,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Hx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Gx(n,e,t){let i=new WeakMap,r=new Rt;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let v=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],b=0;m===!0&&(b=1),y===!0&&(b=2),g===!0&&(b=3);let x=a.attributes.position.count*b,M=1;x>e.maxTextureSize&&(M=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let _=new Float32Array(x*M*4*h),T=new wo(_,x,M,h);T.type=Ti,T.needsUpdate=!0;let E=b*4;for(let S=0;S<h;S++){let A=p[S],R=f[S],I=w[S],B=x*M*4*S;for(let z=0;z<A.count;z++){let k=z*E;m===!0&&(r.fromBufferAttribute(A,z),_[B+k+0]=r.x,_[B+k+1]=r.y,_[B+k+2]=r.z,_[B+k+3]=0),y===!0&&(r.fromBufferAttribute(R,z),_[B+k+4]=r.x,_[B+k+5]=r.y,_[B+k+6]=r.z,_[B+k+7]=0),g===!0&&(r.fromBufferAttribute(I,z),_[B+k+8]=r.x,_[B+k+9]=r.y,_[B+k+10]=r.z,_[B+k+11]=I.itemSize===4?r.w:1)}}d={count:h,texture:T,size:new st(x,M)},i.set(a,d),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];let y=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",y),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Wx(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return h}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}function Xs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=ep[r];if(s===void 0&&(s=new Float32Array(r),ep[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Ht(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Gt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ec(n,e){let t=tp[e];t===void 0&&(t=new Int32Array(e),tp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Xx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Zx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2fv(this.addr,e),Gt(t,e)}}function qx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;n.uniform3fv(this.addr,e),Gt(t,e)}}function Qx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4fv(this.addr,e),Gt(t,e)}}function Yx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,i))return;rp.set(i),n.uniformMatrix2fv(this.addr,!1,rp),Gt(t,i)}}function Jx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,i))return;ip.set(i),n.uniformMatrix3fv(this.addr,!1,ip),Gt(t,i)}}function $x(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,i))return;np.set(i),n.uniformMatrix4fv(this.addr,!1,np),Gt(t,i)}}function Kx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function jx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2iv(this.addr,e),Gt(t,e)}}function ey(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3iv(this.addr,e),Gt(t,e)}}function ty(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4iv(this.addr,e),Gt(t,e)}}function ny(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function iy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2uiv(this.addr,e),Gt(t,e)}}function ry(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3uiv(this.addr,e),Gt(t,e)}}function sy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4uiv(this.addr,e),Gt(t,e)}}function oy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(jd.compareFunction=zu,s=jd):s=xp,t.setTexture2D(e||s,r)}function ay(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||vp,r)}function ly(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||_p,r)}function cy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||yp,r)}function uy(n){switch(n){case 5126:return Xx;case 35664:return Zx;case 35665:return qx;case 35666:return Qx;case 35674:return Yx;case 35675:return Jx;case 35676:return $x;case 5124:case 35670:return Kx;case 35667:case 35671:return jx;case 35668:case 35672:return ey;case 35669:case 35673:return ty;case 5125:return ny;case 36294:return iy;case 36295:return ry;case 36296:return sy;case 35678:case 36198:case 36298:case 36306:case 35682:return oy;case 35679:case 36299:case 36307:return ay;case 35680:case 36300:case 36308:case 36293:return ly;case 36289:case 36303:case 36311:case 36292:return cy}}function hy(n,e){n.uniform1fv(this.addr,e)}function fy(n,e){let t=Xs(e,this.size,2);n.uniform2fv(this.addr,t)}function dy(n,e){let t=Xs(e,this.size,3);n.uniform3fv(this.addr,t)}function py(n,e){let t=Xs(e,this.size,4);n.uniform4fv(this.addr,t)}function my(n,e){let t=Xs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function gy(n,e){let t=Xs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function xy(n,e){let t=Xs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function yy(n,e){n.uniform1iv(this.addr,e)}function vy(n,e){n.uniform2iv(this.addr,e)}function _y(n,e){n.uniform3iv(this.addr,e)}function by(n,e){n.uniform4iv(this.addr,e)}function My(n,e){n.uniform1uiv(this.addr,e)}function Sy(n,e){n.uniform2uiv(this.addr,e)}function wy(n,e){n.uniform3uiv(this.addr,e)}function Ty(n,e){n.uniform4uiv(this.addr,e)}function Ay(n,e,t){let i=this.cache,r=e.length,s=ec(t,r);Ht(i,s)||(n.uniform1iv(this.addr,s),Gt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||xp,s[o])}function Ey(n,e,t){let i=this.cache,r=e.length,s=ec(t,r);Ht(i,s)||(n.uniform1iv(this.addr,s),Gt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||vp,s[o])}function Cy(n,e,t){let i=this.cache,r=e.length,s=ec(t,r);Ht(i,s)||(n.uniform1iv(this.addr,s),Gt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||_p,s[o])}function Ry(n,e,t){let i=this.cache,r=e.length,s=ec(t,r);Ht(i,s)||(n.uniform1iv(this.addr,s),Gt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||yp,s[o])}function Ly(n){switch(n){case 5126:return hy;case 35664:return fy;case 35665:return dy;case 35666:return py;case 35674:return my;case 35675:return gy;case 35676:return xy;case 5124:case 35670:return yy;case 35667:case 35671:return vy;case 35668:case 35672:return _y;case 35669:case 35673:return by;case 5125:return My;case 36294:return Sy;case 36295:return wy;case 36296:return Ty;case 35678:case 36198:case 36298:case 36306:case 35682:return Ay;case 35679:case 36299:case 36307:return Ey;case 35680:case 36300:case 36308:case 36293:return Cy;case 36289:case 36303:case 36311:case 36292:return Ry}}function sp(n,e){n.seq.push(e),n.map[e.id]=e}function Py(n,e,t){let i=n.name,r=i.length;for(nh.lastIndex=0;;){let s=nh.exec(i),o=nh.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){sp(t,l===void 0?new ih(a,n,e):new rh(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new sh(a),sp(t,h)),t=h}}}function op(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function Dy(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function Uy(n){rt._getMatrix(ap,rt.workingColorSpace,n);let e=`mat3( ${ap.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(n)){case bo:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function lp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Dy(n.getShaderSource(e),a)}else return s}function Ny(n,e){let t=Uy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Fy(n,e){let t;switch(e){case wd:t="Linear";break;case Td:t="Reinhard";break;case Ad:t="Cineon";break;case Ed:t="ACESFilmic";break;case Rd:t="AgX";break;case Ld:t="Neutral";break;case Cd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function By(){rt.getLuminanceCoefficients($l);let n=$l.x.toFixed(4),e=$l.y.toFixed(4),t=$l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Oy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ho).join(`
`)}function zy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Vy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ho(n){return n!==""}function cp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function up(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function oh(n){return n.replace(Hy,Wy)}function Wy(n,e){let t=Je[e];if(t===void 0){let i=Gy.get(e);if(i!==void 0)t=Je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return oh(t)}function hp(n){return n.replace(Xy,Zy)}function Zy(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function fp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function qy(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Tu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===id?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Mi&&(e="SHADOWMAP_TYPE_VSM"),e}function Qy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Xr:case Zr:e="ENVMAP_TYPE_CUBE";break;case No:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Yy(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Zr&&(e="ENVMAP_MODE_REFRACTION"),e}function Jy(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ru:e="ENVMAP_BLENDING_MULTIPLY";break;case Md:e="ENVMAP_BLENDING_MIX";break;case Sd:e="ENVMAP_BLENDING_ADD";break}return e}function $y(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Ky(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=qy(t),l=Qy(t),u=Yy(t),h=Jy(t),d=$y(t),m=Oy(t),y=zy(s),g=r.createProgram(),p,f,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Ho).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Ho).join(`
`),f.length>0&&(f+=`
`)):(p=[fp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ho).join(`
`),f=[fp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?Je.tonemapping_pars_fragment:"",t.toneMapping!==qi?Fy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Ny("linearToOutputTexel",t.outputColorSpace),By(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ho).join(`
`)),o=oh(o),o=cp(o,t),o=up(o,t),a=oh(a),a=cp(a,t),a=up(a,t),o=hp(o),a=hp(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",t.glslVersion===Vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=w+p+o,x=w+f+a,M=op(r,r.VERTEX_SHADER,b),_=op(r,r.FRAGMENT_SHADER,x);r.attachShader(g,M),r.attachShader(g,_),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function T(A){if(n.debug.checkShaderErrors){let R=r.getProgramInfoLog(g)||"",I=r.getShaderInfoLog(M)||"",B=r.getShaderInfoLog(_)||"",z=R.trim(),k=I.trim(),N=B.trim(),D=!0,G=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,M,_);else{let U=lp(r,M,"vertex"),O=lp(r,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+z+`
`+U+`
`+O)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(k===""||N==="")&&(G=!1);G&&(A.diagnostics={runnable:D,programLog:z,vertexShader:{log:k,prefix:p},fragmentShader:{log:N,prefix:f}})}r.deleteShader(M),r.deleteShader(_),E=new Ws(r,g),v=Vy(r,g)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let v;this.getAttributes=function(){return v===void 0&&T(this),v};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(g,Iy)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ky++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=_,this}function ev(n,e,t,i,r,s,o){let a=new To,c=new ah,l=new Set,u=[],h=r.logarithmicDepthBuffer,d=r.vertexTextures,m=r.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,S,A,R,I){let B=R.fog,z=I.geometry,k=v.isMeshStandardMaterial?R.environment:null,N=(v.isMeshStandardMaterial?t:e).get(v.envMap||k),D=N&&N.mapping===No?N.image.height:null,G=y[v.type];v.precision!==null&&(m=r.getMaxPrecision(v.precision),m!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",m,"instead."));let U=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,O=U!==void 0?U.length:0,$=0;z.morphAttributes.position!==void 0&&($=1),z.morphAttributes.normal!==void 0&&($=2),z.morphAttributes.color!==void 0&&($=3);let se,de,oe,Q;if(G){let ft=Ai[G];se=ft.vertexShader,de=ft.fragmentShader}else se=v.vertexShader,de=v.fragmentShader,c.update(v),oe=c.getVertexShaderID(v),Q=c.getFragmentShaderID(v);let j=n.getRenderTarget(),pe=n.state.buffers.depth.getReversed(),ae=I.isInstancedMesh===!0,me=I.isBatchedMesh===!0,Me=!!v.map,yt=!!v.matcap,F=!!N,je=!!v.aoMap,Fe=!!v.lightMap,De=!!v.bumpMap,Ae=!!v.normalMap,ht=!!v.displacementMap,Ee=!!v.emissiveMap,Xe=!!v.metalnessMap,xe=!!v.roughnessMap,Ve=v.anisotropy>0,P=v.clearcoat>0,C=v.dispersion>0,q=v.iridescence>0,ee=v.sheen>0,ne=v.transmission>0,K=Ve&&!!v.anisotropyMap,Se=P&&!!v.clearcoatMap,ce=P&&!!v.clearcoatNormalMap,Re=P&&!!v.clearcoatRoughnessMap,Ie=q&&!!v.iridescenceMap,ue=q&&!!v.iridescenceThicknessMap,ye=ee&&!!v.sheenColorMap,He=ee&&!!v.sheenRoughnessMap,Le=!!v.specularMap,_e=!!v.specularColorMap,Qe=!!v.specularIntensityMap,H=ne&&!!v.transmissionMap,fe=ne&&!!v.thicknessMap,ge=!!v.gradientMap,Ce=!!v.alphaMap,le=v.alphaTest>0,te=!!v.alphaHash,ke=!!v.extensions,Ze=qi;v.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ze=n.toneMapping);let Mt={shaderID:G,shaderType:v.type,shaderName:v.name,vertexShader:se,fragmentShader:de,defines:v.defines,customVertexShaderID:oe,customFragmentShaderID:Q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:m,batching:me,batchingColor:me&&I._colorsTexture!==null,instancing:ae,instancingColor:ae&&I.instanceColor!==null,instancingMorph:ae&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Hr,alphaToCoverage:!!v.alphaToCoverage,map:Me,matcap:yt,envMap:F,envMapMode:F&&N.mapping,envMapCubeUVHeight:D,aoMap:je,lightMap:Fe,bumpMap:De,normalMap:Ae,displacementMap:d&&ht,emissiveMap:Ee,normalMapObjectSpace:Ae&&v.normalMapType===Dd,normalMapTangentSpace:Ae&&v.normalMapType===Ou,metalnessMap:Xe,roughnessMap:xe,anisotropy:Ve,anisotropyMap:K,clearcoat:P,clearcoatMap:Se,clearcoatNormalMap:ce,clearcoatRoughnessMap:Re,dispersion:C,iridescence:q,iridescenceMap:Ie,iridescenceThicknessMap:ue,sheen:ee,sheenColorMap:ye,sheenRoughnessMap:He,specularMap:Le,specularColorMap:_e,specularIntensityMap:Qe,transmission:ne,transmissionMap:H,thicknessMap:fe,gradientMap:ge,opaque:v.transparent===!1&&v.blending===zr&&v.alphaToCoverage===!1,alphaMap:Ce,alphaTest:le,alphaHash:te,combine:v.combine,mapUv:Me&&g(v.map.channel),aoMapUv:je&&g(v.aoMap.channel),lightMapUv:Fe&&g(v.lightMap.channel),bumpMapUv:De&&g(v.bumpMap.channel),normalMapUv:Ae&&g(v.normalMap.channel),displacementMapUv:ht&&g(v.displacementMap.channel),emissiveMapUv:Ee&&g(v.emissiveMap.channel),metalnessMapUv:Xe&&g(v.metalnessMap.channel),roughnessMapUv:xe&&g(v.roughnessMap.channel),anisotropyMapUv:K&&g(v.anisotropyMap.channel),clearcoatMapUv:Se&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:ce&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:He&&g(v.sheenRoughnessMap.channel),specularMapUv:Le&&g(v.specularMap.channel),specularColorMapUv:_e&&g(v.specularColorMap.channel),specularIntensityMapUv:Qe&&g(v.specularIntensityMap.channel),transmissionMapUv:H&&g(v.transmissionMap.channel),thicknessMapUv:fe&&g(v.thicknessMap.channel),alphaMapUv:Ce&&g(v.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Ae||Ve),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!z.attributes.uv&&(Me||Ce),fog:!!B,useFog:v.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:pe,skinning:I.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:$,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ze,decodeVideoTexture:Me&&v.map.isVideoTexture===!0&&rt.getTransfer(v.map.colorSpace)===dt,decodeVideoTextureEmissive:Ee&&v.emissiveMap.isVideoTexture===!0&&rt.getTransfer(v.emissiveMap.colorSpace)===dt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===pt,flipSided:v.side===cn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ke&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&v.extensions.multiDraw===!0||me)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Mt.vertexUv1s=l.has(1),Mt.vertexUv2s=l.has(2),Mt.vertexUv3s=l.has(3),l.clear(),Mt}function f(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let A in v.defines)S.push(A),S.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(w(S,v),b(S,v),S.push(n.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function w(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapCubeUVHeight),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.morphAttributeCount),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function b(v,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),v.push(a.mask)}function x(v){let S=y[v.type],A;if(S){let R=Ai[S];A=Xd.clone(R.uniforms)}else A=v.uniforms;return A}function M(v,S){let A;for(let R=0,I=u.length;R<I;R++){let B=u[R];if(B.cacheKey===S){A=B,++A.usedTimes;break}}return A===void 0&&(A=new Ky(n,S,v,s),u.push(A)),A}function _(v){if(--v.usedTimes===0){let S=u.indexOf(v);u[S]=u[u.length-1],u.pop(),v.destroy()}}function T(v){c.remove(v)}function E(){c.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:x,acquireProgram:M,releaseProgram:_,releaseShaderCache:T,programs:u,dispose:E}}function tv(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function nv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function dp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function pp(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h,d,m,y,g,p){let f=n[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:m,groupOrder:y,renderOrder:h.renderOrder,z:g,group:p},n[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=m,f.groupOrder=y,f.renderOrder=h.renderOrder,f.z=g,f.group=p),e++,f}function a(h,d,m,y,g,p){let f=o(h,d,m,y,g,p);m.transmission>0?i.push(f):m.transparent===!0?r.push(f):t.push(f)}function c(h,d,m,y,g,p){let f=o(h,d,m,y,g,p);m.transmission>0?i.unshift(f):m.transparent===!0?r.unshift(f):t.unshift(f)}function l(h,d){t.length>1&&t.sort(h||nv),i.length>1&&i.sort(d||dp),r.length>1&&r.sort(d||dp)}function u(){for(let h=e,d=n.length;h<d;h++){let m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function iv(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new pp,n.set(i,[o])):r>=s.length?(o=new pp,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function rv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new ie};break;case"SpotLight":t={position:new V,direction:new V,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":t={color:new ie,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function sv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function av(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function lv(n){let e=new rv,t=sv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new V);let r=new V,s=new Dt,o=new Dt;function a(l){let u=0,h=0,d=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let m=0,y=0,g=0,p=0,f=0,w=0,b=0,x=0,M=0,_=0,T=0;l.sort(av);for(let v=0,S=l.length;v<S;v++){let A=l[v],R=A.color,I=A.intensity,B=A.distance,z=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=R.r*I,h+=R.g*I,d+=R.b*I;else if(A.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(A.sh.coefficients[k],I);T++}else if(A.isDirectionalLight){let k=e.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let N=A.shadow,D=t.get(A);D.shadowIntensity=N.intensity,D.shadowBias=N.bias,D.shadowNormalBias=N.normalBias,D.shadowRadius=N.radius,D.shadowMapSize=N.mapSize,i.directionalShadow[m]=D,i.directionalShadowMap[m]=z,i.directionalShadowMatrix[m]=A.shadow.matrix,w++}i.directional[m]=k,m++}else if(A.isSpotLight){let k=e.get(A);k.position.setFromMatrixPosition(A.matrixWorld),k.color.copy(R).multiplyScalar(I),k.distance=B,k.coneCos=Math.cos(A.angle),k.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),k.decay=A.decay,i.spot[g]=k;let N=A.shadow;if(A.map&&(i.spotLightMap[M]=A.map,M++,N.updateMatrices(A),A.castShadow&&_++),i.spotLightMatrix[g]=N.matrix,A.castShadow){let D=t.get(A);D.shadowIntensity=N.intensity,D.shadowBias=N.bias,D.shadowNormalBias=N.normalBias,D.shadowRadius=N.radius,D.shadowMapSize=N.mapSize,i.spotShadow[g]=D,i.spotShadowMap[g]=z,x++}g++}else if(A.isRectAreaLight){let k=e.get(A);k.color.copy(R).multiplyScalar(I),k.halfWidth.set(A.width*.5,0,0),k.halfHeight.set(0,A.height*.5,0),i.rectArea[p]=k,p++}else if(A.isPointLight){let k=e.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),k.distance=A.distance,k.decay=A.decay,A.castShadow){let N=A.shadow,D=t.get(A);D.shadowIntensity=N.intensity,D.shadowBias=N.bias,D.shadowNormalBias=N.normalBias,D.shadowRadius=N.radius,D.shadowMapSize=N.mapSize,D.shadowCameraNear=N.camera.near,D.shadowCameraFar=N.camera.far,i.pointShadow[y]=D,i.pointShadowMap[y]=z,i.pointShadowMatrix[y]=A.shadow.matrix,b++}i.point[y]=k,y++}else if(A.isHemisphereLight){let k=e.get(A);k.skyColor.copy(A.color).multiplyScalar(I),k.groundColor.copy(A.groundColor).multiplyScalar(I),i.hemi[f]=k,f++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let E=i.hash;(E.directionalLength!==m||E.pointLength!==y||E.spotLength!==g||E.rectAreaLength!==p||E.hemiLength!==f||E.numDirectionalShadows!==w||E.numPointShadows!==b||E.numSpotShadows!==x||E.numSpotMaps!==M||E.numLightProbes!==T)&&(i.directional.length=m,i.spot.length=g,i.rectArea.length=p,i.point.length=y,i.hemi.length=f,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=x+M-_,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=T,E.directionalLength=m,E.pointLength=y,E.spotLength=g,E.rectAreaLength=p,E.hemiLength=f,E.numDirectionalShadows=w,E.numPointShadows=b,E.numSpotShadows=x,E.numSpotMaps=M,E.numLightProbes=T,i.version=ov++)}function c(l,u){let h=0,d=0,m=0,y=0,g=0,p=u.matrixWorldInverse;for(let f=0,w=l.length;f<w;f++){let b=l[f];if(b.isDirectionalLight){let x=i.directional[h];x.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(p),h++}else if(b.isSpotLight){let x=i.spot[m];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(p),m++}else if(b.isRectAreaLight){let x=i.rectArea[y];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(p),o.identity(),s.copy(b.matrixWorld),s.premultiply(p),o.extractRotation(s),x.halfWidth.set(b.width*.5,0,0),x.halfHeight.set(0,b.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),y++}else if(b.isPointLight){let x=i.point[d];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(p),d++}else if(b.isHemisphereLight){let x=i.hemi[g];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:i}}function mp(n){let e=new lv(n),t=[],i=[];function r(u){l.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function cv(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new mp(n),e.set(r,[a])):s>=o.length?(a=new mp(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function fv(n,e,t){let i=new Po,r=new st,s=new st,o=new Rt,a=new qa({depthPacking:kd}),c=new Qa,l={},u=t.maxTextureSize,h={[Wi]:cn,[cn]:Wi,[pt]:pt},d=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:uv,fragmentShader:hv}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let y=new Lt;y.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new it(y,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tu;let f=this.type;this.render=function(_,T,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||_.length===0)return;let v=n.getRenderTarget(),S=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),R=n.state;R.setBlending(ui),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let I=f!==Mi&&this.type===Mi,B=f===Mi&&this.type!==Mi;for(let z=0,k=_.length;z<k;z++){let N=_[z],D=N.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;r.copy(D.mapSize);let G=D.getFrameExtents();if(r.multiply(G),s.copy(D.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/G.x),r.x=s.x*G.x,D.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/G.y),r.y=s.y*G.y,D.mapSize.y=s.y)),D.map===null||I===!0||B===!0){let O=this.type!==Mi?{minFilter:Gn,magFilter:Gn}:{};D.map!==null&&D.map.dispose(),D.map=new Wn(r.x,r.y,O),D.map.texture.name=N.name+".shadowMap",D.camera.updateProjectionMatrix()}n.setRenderTarget(D.map),n.clear();let U=D.getViewportCount();for(let O=0;O<U;O++){let $=D.getViewport(O);o.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),R.viewport(o),D.updateMatrices(N,O),i=D.getFrustum(),x(T,E,D.camera,N,this.type)}D.isPointLightShadow!==!0&&this.type===Mi&&w(D,E),D.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(v,S,A)};function w(_,T){let E=e.update(g);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,m.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Wn(r.x,r.y)),d.uniforms.shadow_pass.value=_.map.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(T,null,E,d,g,null),m.uniforms.shadow_pass.value=_.mapPass.texture,m.uniforms.resolution.value=_.mapSize,m.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(T,null,E,m,g,null)}function b(_,T,E,v){let S=null,A=E.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(A!==void 0)S=A;else if(S=E.isPointLight===!0?c:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let R=S.uuid,I=T.uuid,B=l[R];B===void 0&&(B={},l[R]=B);let z=B[I];z===void 0&&(z=S.clone(),B[I]=z,T.addEventListener("dispose",M)),S=z}if(S.visible=T.visible,S.wireframe=T.wireframe,v===Mi?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:h[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,E.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let R=n.properties.get(S);R.light=E}return S}function x(_,T,E,v,S){if(_.visible===!1)return;if(_.layers.test(T.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&S===Mi)&&(!_.frustumCulled||i.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,_.matrixWorld);let I=e.update(_),B=_.material;if(Array.isArray(B)){let z=I.groups;for(let k=0,N=z.length;k<N;k++){let D=z[k],G=B[D.materialIndex];if(G&&G.visible){let U=b(_,G,v,S);_.onBeforeShadow(n,_,T,E,I,U,D),n.renderBufferDirect(E,null,I,U,_,D),_.onAfterShadow(n,_,T,E,I,U,D)}}}else if(B.visible){let z=b(_,B,v,S);_.onBeforeShadow(n,_,T,E,I,z,null),n.renderBufferDirect(E,null,I,z,_,null),_.onAfterShadow(n,_,T,E,I,z,null)}}let R=_.children;for(let I=0,B=R.length;I<B;I++)x(R[I],T,E,v,S)}function M(_){_.target.removeEventListener("dispose",M);for(let E in l){let v=l[E],S=_.target.uuid;S in v&&(v[S].dispose(),delete v[S])}}}function pv(n,e){function t(){let H=!1,fe=new Rt,ge=null,Ce=new Rt(0,0,0,0);return{setMask:function(le){ge!==le&&!H&&(n.colorMask(le,le,le,le),ge=le)},setLocked:function(le){H=le},setClear:function(le,te,ke,Ze,Mt){Mt===!0&&(le*=Ze,te*=Ze,ke*=Ze),fe.set(le,te,ke,Ze),Ce.equals(fe)===!1&&(n.clearColor(le,te,ke,Ze),Ce.copy(fe))},reset:function(){H=!1,ge=null,Ce.set(-1,0,0,0)}}}function i(){let H=!1,fe=!1,ge=null,Ce=null,le=null;return{setReversed:function(te){if(fe!==te){let ke=e.get("EXT_clip_control");te?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),fe=te;let Ze=le;le=null,this.setClear(Ze)}},getReversed:function(){return fe},setTest:function(te){te?j(n.DEPTH_TEST):pe(n.DEPTH_TEST)},setMask:function(te){ge!==te&&!H&&(n.depthMask(te),ge=te)},setFunc:function(te){if(fe&&(te=dv[te]),Ce!==te){switch(te){case sl:n.depthFunc(n.NEVER);break;case ol:n.depthFunc(n.ALWAYS);break;case al:n.depthFunc(n.LESS);break;case Vr:n.depthFunc(n.LEQUAL);break;case ll:n.depthFunc(n.EQUAL);break;case cl:n.depthFunc(n.GEQUAL);break;case ul:n.depthFunc(n.GREATER);break;case hl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ce=te}},setLocked:function(te){H=te},setClear:function(te){le!==te&&(fe&&(te=1-te),n.clearDepth(te),le=te)},reset:function(){H=!1,ge=null,Ce=null,le=null,fe=!1}}}function r(){let H=!1,fe=null,ge=null,Ce=null,le=null,te=null,ke=null,Ze=null,Mt=null;return{setTest:function(ft){H||(ft?j(n.STENCIL_TEST):pe(n.STENCIL_TEST))},setMask:function(ft){fe!==ft&&!H&&(n.stencilMask(ft),fe=ft)},setFunc:function(ft,Ni,yi){(ge!==ft||Ce!==Ni||le!==yi)&&(n.stencilFunc(ft,Ni,yi),ge=ft,Ce=Ni,le=yi)},setOp:function(ft,Ni,yi){(te!==ft||ke!==Ni||Ze!==yi)&&(n.stencilOp(ft,Ni,yi),te=ft,ke=Ni,Ze=yi)},setLocked:function(ft){H=ft},setClear:function(ft){Mt!==ft&&(n.clearStencil(ft),Mt=ft)},reset:function(){H=!1,fe=null,ge=null,Ce=null,le=null,te=null,ke=null,Ze=null,Mt=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,m=[],y=null,g=!1,p=null,f=null,w=null,b=null,x=null,M=null,_=null,T=new ie(0,0,0),E=0,v=!1,S=null,A=null,R=null,I=null,B=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,N=0,D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(D)[1]),k=N>=1):D.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),k=N>=2);let G=null,U={},O=n.getParameter(n.SCISSOR_BOX),$=n.getParameter(n.VIEWPORT),se=new Rt().fromArray(O),de=new Rt().fromArray($);function oe(H,fe,ge,Ce){let le=new Uint8Array(4),te=n.createTexture();n.bindTexture(H,te),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<ge;ke++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(fe,0,n.RGBA,1,1,Ce,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(fe+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return te}let Q={};Q[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(n.DEPTH_TEST),o.setFunc(Vr),De(!1),Ae(wu),j(n.CULL_FACE),je(ui);function j(H){u[H]!==!0&&(n.enable(H),u[H]=!0)}function pe(H){u[H]!==!1&&(n.disable(H),u[H]=!1)}function ae(H,fe){return h[H]!==fe?(n.bindFramebuffer(H,fe),h[H]=fe,H===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=fe),H===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=fe),!0):!1}function me(H,fe){let ge=m,Ce=!1;if(H){ge=d.get(fe),ge===void 0&&(ge=[],d.set(fe,ge));let le=H.textures;if(ge.length!==le.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let te=0,ke=le.length;te<ke;te++)ge[te]=n.COLOR_ATTACHMENT0+te;ge.length=le.length,Ce=!0}}else ge[0]!==n.BACK&&(ge[0]=n.BACK,Ce=!0);Ce&&n.drawBuffers(ge)}function Me(H){return y!==H?(n.useProgram(H),y=H,!0):!1}let yt={[fr]:n.FUNC_ADD,[sd]:n.FUNC_SUBTRACT,[od]:n.FUNC_REVERSE_SUBTRACT};yt[ad]=n.MIN,yt[ld]=n.MAX;let F={[cd]:n.ZERO,[ud]:n.ONE,[hd]:n.SRC_COLOR,[Na]:n.SRC_ALPHA,[xd]:n.SRC_ALPHA_SATURATE,[md]:n.DST_COLOR,[dd]:n.DST_ALPHA,[fd]:n.ONE_MINUS_SRC_COLOR,[Fa]:n.ONE_MINUS_SRC_ALPHA,[gd]:n.ONE_MINUS_DST_COLOR,[pd]:n.ONE_MINUS_DST_ALPHA,[yd]:n.CONSTANT_COLOR,[vd]:n.ONE_MINUS_CONSTANT_COLOR,[_d]:n.CONSTANT_ALPHA,[bd]:n.ONE_MINUS_CONSTANT_ALPHA};function je(H,fe,ge,Ce,le,te,ke,Ze,Mt,ft){if(H===ui){g===!0&&(pe(n.BLEND),g=!1);return}if(g===!1&&(j(n.BLEND),g=!0),H!==rd){if(H!==p||ft!==v){if((f!==fr||x!==fr)&&(n.blendEquation(n.FUNC_ADD),f=fr,x=fr),ft)switch(H){case zr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Au:n.blendFunc(n.ONE,n.ONE);break;case Eu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Cu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case zr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Au:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Eu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}w=null,b=null,M=null,_=null,T.set(0,0,0),E=0,p=H,v=ft}return}le=le||fe,te=te||ge,ke=ke||Ce,(fe!==f||le!==x)&&(n.blendEquationSeparate(yt[fe],yt[le]),f=fe,x=le),(ge!==w||Ce!==b||te!==M||ke!==_)&&(n.blendFuncSeparate(F[ge],F[Ce],F[te],F[ke]),w=ge,b=Ce,M=te,_=ke),(Ze.equals(T)===!1||Mt!==E)&&(n.blendColor(Ze.r,Ze.g,Ze.b,Mt),T.copy(Ze),E=Mt),p=H,v=!1}function Fe(H,fe){H.side===pt?pe(n.CULL_FACE):j(n.CULL_FACE);let ge=H.side===cn;fe&&(ge=!ge),De(ge),H.blending===zr&&H.transparent===!1?je(ui):je(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),s.setMask(H.colorWrite);let Ce=H.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ee(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):pe(n.SAMPLE_ALPHA_TO_COVERAGE)}function De(H){S!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),S=H)}function Ae(H){H!==td?(j(n.CULL_FACE),H!==A&&(H===wu?n.cullFace(n.BACK):H===nd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pe(n.CULL_FACE),A=H}function ht(H){H!==R&&(k&&n.lineWidth(H),R=H)}function Ee(H,fe,ge){H?(j(n.POLYGON_OFFSET_FILL),(I!==fe||B!==ge)&&(n.polygonOffset(fe,ge),I=fe,B=ge)):pe(n.POLYGON_OFFSET_FILL)}function Xe(H){H?j(n.SCISSOR_TEST):pe(n.SCISSOR_TEST)}function xe(H){H===void 0&&(H=n.TEXTURE0+z-1),G!==H&&(n.activeTexture(H),G=H)}function Ve(H,fe,ge){ge===void 0&&(G===null?ge=n.TEXTURE0+z-1:ge=G);let Ce=U[ge];Ce===void 0&&(Ce={type:void 0,texture:void 0},U[ge]=Ce),(Ce.type!==H||Ce.texture!==fe)&&(G!==ge&&(n.activeTexture(ge),G=ge),n.bindTexture(H,fe||Q[H]),Ce.type=H,Ce.texture=fe)}function P(){let H=U[G];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function C(){try{n.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function q(){try{n.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ee(){try{n.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ne(){try{n.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Se(){try{n.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ce(){try{n.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Re(){try{n.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ie(){try{n.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ue(){try{n.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ye(H){se.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),se.copy(H))}function He(H){de.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),de.copy(H))}function Le(H,fe){let ge=l.get(fe);ge===void 0&&(ge=new WeakMap,l.set(fe,ge));let Ce=ge.get(H);Ce===void 0&&(Ce=n.getUniformBlockIndex(fe,H.name),ge.set(H,Ce))}function _e(H,fe){let Ce=l.get(fe).get(H);c.get(fe)!==Ce&&(n.uniformBlockBinding(fe,Ce,H.__bindingPointIndex),c.set(fe,Ce))}function Qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},G=null,U={},h={},d=new WeakMap,m=[],y=null,g=!1,p=null,f=null,w=null,b=null,x=null,M=null,_=null,T=new ie(0,0,0),E=0,v=!1,S=null,A=null,R=null,I=null,B=null,se.set(0,0,n.canvas.width,n.canvas.height),de.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:j,disable:pe,bindFramebuffer:ae,drawBuffers:me,useProgram:Me,setBlending:je,setMaterial:Fe,setFlipSided:De,setCullFace:Ae,setLineWidth:ht,setPolygonOffset:Ee,setScissorTest:Xe,activeTexture:xe,bindTexture:Ve,unbindTexture:P,compressedTexImage2D:C,compressedTexImage3D:q,texImage2D:Ie,texImage3D:ue,updateUBOMapping:Le,uniformBlockBinding:_e,texStorage2D:ce,texStorage3D:Re,texSubImage2D:ee,texSubImage3D:ne,compressedTexSubImage2D:K,compressedTexSubImage3D:Se,scissor:ye,viewport:He,reset:Qe}}function mv(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new st,u=new WeakMap,h,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(P,C){return m?new OffscreenCanvas(P,C):So("canvas")}function g(P,C,q){let ee=1,ne=Ve(P);if((ne.width>q||ne.height>q)&&(ee=q/Math.max(ne.width,ne.height)),ee<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let K=Math.floor(ee*ne.width),Se=Math.floor(ee*ne.height);h===void 0&&(h=y(K,Se));let ce=C?y(K,Se):h;return ce.width=K,ce.height=Se,ce.getContext("2d").drawImage(P,0,0,K,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+K+"x"+Se+")."),ce}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),P;return P}function p(P){return P.generateMipmaps}function f(P){n.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(P,C,q,ee,ne=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let K=C;if(C===n.RED&&(q===n.FLOAT&&(K=n.R32F),q===n.HALF_FLOAT&&(K=n.R16F),q===n.UNSIGNED_BYTE&&(K=n.R8)),C===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(K=n.R8UI),q===n.UNSIGNED_SHORT&&(K=n.R16UI),q===n.UNSIGNED_INT&&(K=n.R32UI),q===n.BYTE&&(K=n.R8I),q===n.SHORT&&(K=n.R16I),q===n.INT&&(K=n.R32I)),C===n.RG&&(q===n.FLOAT&&(K=n.RG32F),q===n.HALF_FLOAT&&(K=n.RG16F),q===n.UNSIGNED_BYTE&&(K=n.RG8)),C===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(K=n.RG8UI),q===n.UNSIGNED_SHORT&&(K=n.RG16UI),q===n.UNSIGNED_INT&&(K=n.RG32UI),q===n.BYTE&&(K=n.RG8I),q===n.SHORT&&(K=n.RG16I),q===n.INT&&(K=n.RG32I)),C===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(K=n.RGB8UI),q===n.UNSIGNED_SHORT&&(K=n.RGB16UI),q===n.UNSIGNED_INT&&(K=n.RGB32UI),q===n.BYTE&&(K=n.RGB8I),q===n.SHORT&&(K=n.RGB16I),q===n.INT&&(K=n.RGB32I)),C===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),q===n.UNSIGNED_INT&&(K=n.RGBA32UI),q===n.BYTE&&(K=n.RGBA8I),q===n.SHORT&&(K=n.RGBA16I),q===n.INT&&(K=n.RGBA32I)),C===n.RGB&&(q===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),C===n.RGBA){let Se=ne?bo:rt.getTransfer(ee);q===n.FLOAT&&(K=n.RGBA32F),q===n.HALF_FLOAT&&(K=n.RGBA16F),q===n.UNSIGNED_BYTE&&(K=Se===dt?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(P,C){let q;return P?C===null||C===xr||C===Os?q=n.DEPTH24_STENCIL8:C===Ti?q=n.DEPTH32F_STENCIL8:C===Fs&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===xr||C===Os?q=n.DEPTH_COMPONENT24:C===Ti?q=n.DEPTH_COMPONENT32F:C===Fs&&(q=n.DEPTH_COMPONENT16),q}function M(P,C){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==Gn&&P.minFilter!==ai?Math.log2(Math.max(C.width,C.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?C.mipmaps.length:1}function _(P){let C=P.target;C.removeEventListener("dispose",_),E(C),C.isVideoTexture&&u.delete(C)}function T(P){let C=P.target;C.removeEventListener("dispose",T),S(C)}function E(P){let C=i.get(P);if(C.__webglInit===void 0)return;let q=P.source,ee=d.get(q);if(ee){let ne=ee[C.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&v(P),Object.keys(ee).length===0&&d.delete(q)}i.remove(P)}function v(P){let C=i.get(P);n.deleteTexture(C.__webglTexture);let q=P.source,ee=d.get(q);delete ee[C.__cacheKey],o.memory.textures--}function S(P){let C=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(C.__webglFramebuffer[ee]))for(let ne=0;ne<C.__webglFramebuffer[ee].length;ne++)n.deleteFramebuffer(C.__webglFramebuffer[ee][ne]);else n.deleteFramebuffer(C.__webglFramebuffer[ee]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[ee])}else{if(Array.isArray(C.__webglFramebuffer))for(let ee=0;ee<C.__webglFramebuffer.length;ee++)n.deleteFramebuffer(C.__webglFramebuffer[ee]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ee=0;ee<C.__webglColorRenderbuffer.length;ee++)C.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[ee]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let q=P.textures;for(let ee=0,ne=q.length;ee<ne;ee++){let K=i.get(q[ee]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(q[ee])}i.remove(P)}let A=0;function R(){A=0}function I(){let P=A;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),A+=1,P}function B(P){let C=[];return C.push(P.wrapS),C.push(P.wrapT),C.push(P.wrapR||0),C.push(P.magFilter),C.push(P.minFilter),C.push(P.anisotropy),C.push(P.internalFormat),C.push(P.format),C.push(P.type),C.push(P.generateMipmaps),C.push(P.premultiplyAlpha),C.push(P.flipY),C.push(P.unpackAlignment),C.push(P.colorSpace),C.join()}function z(P,C){let q=i.get(P);if(P.isVideoTexture&&Xe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let ee=P.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(q,P,C);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+C)}function k(P,C){let q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){Q(q,P,C);return}t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+C)}function N(P,C){let q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){Q(q,P,C);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+C)}function D(P,C){let q=i.get(P);if(P.version>0&&q.__version!==P.version){j(q,P,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+C)}let G={[Ba]:n.REPEAT,[hr]:n.CLAMP_TO_EDGE,[Oa]:n.MIRRORED_REPEAT},U={[Gn]:n.NEAREST,[Pd]:n.NEAREST_MIPMAP_NEAREST,[Fo]:n.NEAREST_MIPMAP_LINEAR,[ai]:n.LINEAR,[pl]:n.LINEAR_MIPMAP_NEAREST,[Si]:n.LINEAR_MIPMAP_LINEAR},O={[Ud]:n.NEVER,[Vd]:n.ALWAYS,[Nd]:n.LESS,[zu]:n.LEQUAL,[Fd]:n.EQUAL,[zd]:n.GEQUAL,[Bd]:n.GREATER,[Od]:n.NOTEQUAL};function $(P,C){if(C.type===Ti&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===ai||C.magFilter===pl||C.magFilter===Fo||C.magFilter===Si||C.minFilter===ai||C.minFilter===pl||C.minFilter===Fo||C.minFilter===Si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,G[C.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,G[C.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,G[C.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,U[C.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,U[C.minFilter]),C.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,O[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Gn||C.minFilter!==Fo&&C.minFilter!==Si||C.type===Ti&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function se(P,C){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,C.addEventListener("dispose",_));let ee=C.source,ne=d.get(ee);ne===void 0&&(ne={},d.set(ee,ne));let K=B(C);if(K!==P.__cacheKey){ne[K]===void 0&&(ne[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ne[K].usedTimes++;let Se=ne[P.__cacheKey];Se!==void 0&&(ne[P.__cacheKey].usedTimes--,Se.usedTimes===0&&v(C)),P.__cacheKey=K,P.__webglTexture=ne[K].texture}return q}function de(P,C,q){return Math.floor(Math.floor(P/q)/C)}function oe(P,C,q,ee){let K=P.updateRanges;if(K.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,q,ee,C.data);else{K.sort((ue,ye)=>ue.start-ye.start);let Se=0;for(let ue=1;ue<K.length;ue++){let ye=K[Se],He=K[ue],Le=ye.start+ye.count,_e=de(He.start,C.width,4),Qe=de(ye.start,C.width,4);He.start<=Le+1&&_e===Qe&&de(He.start+He.count-1,C.width,4)===_e?ye.count=Math.max(ye.count,He.start+He.count-ye.start):(++Se,K[Se]=He)}K.length=Se+1;let ce=n.getParameter(n.UNPACK_ROW_LENGTH),Re=n.getParameter(n.UNPACK_SKIP_PIXELS),Ie=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let ue=0,ye=K.length;ue<ye;ue++){let He=K[ue],Le=Math.floor(He.start/4),_e=Math.ceil(He.count/4),Qe=Le%C.width,H=Math.floor(Le/C.width),fe=_e,ge=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Qe),n.pixelStorei(n.UNPACK_SKIP_ROWS,H),t.texSubImage2D(n.TEXTURE_2D,0,Qe,H,fe,ge,q,ee,C.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ce),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Re),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ie)}}function Q(P,C,q){let ee=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ee=n.TEXTURE_3D);let ne=se(P,C),K=C.source;t.bindTexture(ee,P.__webglTexture,n.TEXTURE0+q);let Se=i.get(K);if(K.version!==Se.__version||ne===!0){t.activeTexture(n.TEXTURE0+q);let ce=rt.getPrimaries(rt.workingColorSpace),Re=C.colorSpace===Qi?null:rt.getPrimaries(C.colorSpace),Ie=C.colorSpace===Qi||ce===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let ue=g(C.image,!1,r.maxTextureSize);ue=xe(C,ue);let ye=s.convert(C.format,C.colorSpace),He=s.convert(C.type),Le=b(C.internalFormat,ye,He,C.colorSpace,C.isVideoTexture);$(ee,C);let _e,Qe=C.mipmaps,H=C.isVideoTexture!==!0,fe=Se.__version===void 0||ne===!0,ge=K.dataReady,Ce=M(C,ue);if(C.isDepthTexture)Le=x(C.format===zs,C.type),fe&&(H?t.texStorage2D(n.TEXTURE_2D,1,Le,ue.width,ue.height):t.texImage2D(n.TEXTURE_2D,0,Le,ue.width,ue.height,0,ye,He,null));else if(C.isDataTexture)if(Qe.length>0){H&&fe&&t.texStorage2D(n.TEXTURE_2D,Ce,Le,Qe[0].width,Qe[0].height);for(let le=0,te=Qe.length;le<te;le++)_e=Qe[le],H?ge&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,_e.width,_e.height,ye,He,_e.data):t.texImage2D(n.TEXTURE_2D,le,Le,_e.width,_e.height,0,ye,He,_e.data);C.generateMipmaps=!1}else H?(fe&&t.texStorage2D(n.TEXTURE_2D,Ce,Le,ue.width,ue.height),ge&&oe(C,ue,ye,He)):t.texImage2D(n.TEXTURE_2D,0,Le,ue.width,ue.height,0,ye,He,ue.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){H&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,Le,Qe[0].width,Qe[0].height,ue.depth);for(let le=0,te=Qe.length;le<te;le++)if(_e=Qe[le],C.format!==Xn)if(ye!==null)if(H){if(ge)if(C.layerUpdates.size>0){let ke=Yu(_e.width,_e.height,C.format,C.type);for(let Ze of C.layerUpdates){let Mt=_e.data.subarray(Ze*ke/_e.data.BYTES_PER_ELEMENT,(Ze+1)*ke/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,Ze,_e.width,_e.height,1,ye,Mt)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,_e.width,_e.height,ue.depth,ye,_e.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,Le,_e.width,_e.height,ue.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,_e.width,_e.height,ue.depth,ye,He,_e.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,Le,_e.width,_e.height,ue.depth,0,ye,He,_e.data)}else{H&&fe&&t.texStorage2D(n.TEXTURE_2D,Ce,Le,Qe[0].width,Qe[0].height);for(let le=0,te=Qe.length;le<te;le++)_e=Qe[le],C.format!==Xn?ye!==null?H?ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,_e.width,_e.height,ye,_e.data):t.compressedTexImage2D(n.TEXTURE_2D,le,Le,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?ge&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,_e.width,_e.height,ye,He,_e.data):t.texImage2D(n.TEXTURE_2D,le,Le,_e.width,_e.height,0,ye,He,_e.data)}else if(C.isDataArrayTexture)if(H){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,Le,ue.width,ue.height,ue.depth),ge)if(C.layerUpdates.size>0){let le=Yu(ue.width,ue.height,C.format,C.type);for(let te of C.layerUpdates){let ke=ue.data.subarray(te*le/ue.data.BYTES_PER_ELEMENT,(te+1)*le/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,ue.width,ue.height,1,ye,He,ke)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,ye,He,ue.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Le,ue.width,ue.height,ue.depth,0,ye,He,ue.data);else if(C.isData3DTexture)H?(fe&&t.texStorage3D(n.TEXTURE_3D,Ce,Le,ue.width,ue.height,ue.depth),ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,ye,He,ue.data)):t.texImage3D(n.TEXTURE_3D,0,Le,ue.width,ue.height,ue.depth,0,ye,He,ue.data);else if(C.isFramebufferTexture){if(fe)if(H)t.texStorage2D(n.TEXTURE_2D,Ce,Le,ue.width,ue.height);else{let le=ue.width,te=ue.height;for(let ke=0;ke<Ce;ke++)t.texImage2D(n.TEXTURE_2D,ke,Le,le,te,0,ye,He,null),le>>=1,te>>=1}}else if(Qe.length>0){if(H&&fe){let le=Ve(Qe[0]);t.texStorage2D(n.TEXTURE_2D,Ce,Le,le.width,le.height)}for(let le=0,te=Qe.length;le<te;le++)_e=Qe[le],H?ge&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ye,He,_e):t.texImage2D(n.TEXTURE_2D,le,Le,ye,He,_e);C.generateMipmaps=!1}else if(H){if(fe){let le=Ve(ue);t.texStorage2D(n.TEXTURE_2D,Ce,Le,le.width,le.height)}ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,He,ue)}else t.texImage2D(n.TEXTURE_2D,0,Le,ye,He,ue);p(C)&&f(ee),Se.__version=K.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function j(P,C,q){if(C.image.length!==6)return;let ee=se(P,C),ne=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+q);let K=i.get(ne);if(ne.version!==K.__version||ee===!0){t.activeTexture(n.TEXTURE0+q);let Se=rt.getPrimaries(rt.workingColorSpace),ce=C.colorSpace===Qi?null:rt.getPrimaries(C.colorSpace),Re=C.colorSpace===Qi||Se===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let Ie=C.isCompressedTexture||C.image[0].isCompressedTexture,ue=C.image[0]&&C.image[0].isDataTexture,ye=[];for(let te=0;te<6;te++)!Ie&&!ue?ye[te]=g(C.image[te],!0,r.maxCubemapSize):ye[te]=ue?C.image[te].image:C.image[te],ye[te]=xe(C,ye[te]);let He=ye[0],Le=s.convert(C.format,C.colorSpace),_e=s.convert(C.type),Qe=b(C.internalFormat,Le,_e,C.colorSpace),H=C.isVideoTexture!==!0,fe=K.__version===void 0||ee===!0,ge=ne.dataReady,Ce=M(C,He);$(n.TEXTURE_CUBE_MAP,C);let le;if(Ie){H&&fe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,Qe,He.width,He.height);for(let te=0;te<6;te++){le=ye[te].mipmaps;for(let ke=0;ke<le.length;ke++){let Ze=le[ke];C.format!==Xn?Le!==null?H?ge&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ke,0,0,Ze.width,Ze.height,Le,Ze.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ke,Qe,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ke,0,0,Ze.width,Ze.height,Le,_e,Ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ke,Qe,Ze.width,Ze.height,0,Le,_e,Ze.data)}}}else{if(le=C.mipmaps,H&&fe){le.length>0&&Ce++;let te=Ve(ye[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,Qe,te.width,te.height)}for(let te=0;te<6;te++)if(ue){H?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,ye[te].width,ye[te].height,Le,_e,ye[te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Qe,ye[te].width,ye[te].height,0,Le,_e,ye[te].data);for(let ke=0;ke<le.length;ke++){let Mt=le[ke].image[te].image;H?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ke+1,0,0,Mt.width,Mt.height,Le,_e,Mt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ke+1,Qe,Mt.width,Mt.height,0,Le,_e,Mt.data)}}else{H?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Le,_e,ye[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Qe,Le,_e,ye[te]);for(let ke=0;ke<le.length;ke++){let Ze=le[ke];H?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ke+1,0,0,Le,_e,Ze.image[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ke+1,Qe,Le,_e,Ze.image[te])}}}p(C)&&f(n.TEXTURE_CUBE_MAP),K.__version=ne.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function pe(P,C,q,ee,ne,K){let Se=s.convert(q.format,q.colorSpace),ce=s.convert(q.type),Re=b(q.internalFormat,Se,ce,q.colorSpace),Ie=i.get(C),ue=i.get(q);if(ue.__renderTarget=C,!Ie.__hasExternalTextures){let ye=Math.max(1,C.width>>K),He=Math.max(1,C.height>>K);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,K,Re,ye,He,C.depth,0,Se,ce,null):t.texImage2D(ne,K,Re,ye,He,0,Se,ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Ee(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,ne,ue.__webglTexture,0,ht(C)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,ne,ue.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(P,C,q){if(n.bindRenderbuffer(n.RENDERBUFFER,P),C.depthBuffer){let ee=C.depthTexture,ne=ee&&ee.isDepthTexture?ee.type:null,K=x(C.stencilBuffer,ne),Se=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=ht(C);Ee(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce,K,C.width,C.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,K,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,K,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,P)}else{let ee=C.textures;for(let ne=0;ne<ee.length;ne++){let K=ee[ne],Se=s.convert(K.format,K.colorSpace),ce=s.convert(K.type),Re=b(K.internalFormat,Se,ce,K.colorSpace),Ie=ht(C);q&&Ee(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,Re,C.width,C.height):Ee(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie,Re,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Re,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function me(P,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=i.get(C.depthTexture);ee.__renderTarget=C,(!ee.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),z(C.depthTexture,0);let ne=ee.__webglTexture,K=ht(C);if(C.depthTexture.format===Cs)Ee(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0);else if(C.depthTexture.format===zs)Ee(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Me(P){let C=i.get(P),q=P.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==P.depthTexture){let ee=P.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ee){let ne=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ee.removeEventListener("dispose",ne)};ee.addEventListener("dispose",ne),C.__depthDisposeCallback=ne}C.__boundDepthTexture=ee}if(P.depthTexture&&!C.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let ee=P.texture.mipmaps;ee&&ee.length>0?me(C.__webglFramebuffer[0],P):me(C.__webglFramebuffer,P)}else if(q){C.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[ee]),C.__webglDepthbuffer[ee]===void 0)C.__webglDepthbuffer[ee]=n.createRenderbuffer(),ae(C.__webglDepthbuffer[ee],P,!1);else{let ne=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=C.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,K)}}else{let ee=P.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),ae(C.__webglDepthbuffer,P,!1);else{let ne=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,K)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function yt(P,C,q){let ee=i.get(P);C!==void 0&&pe(ee.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Me(P)}function F(P){let C=P.texture,q=i.get(P),ee=i.get(C);P.addEventListener("dispose",T);let ne=P.textures,K=P.isWebGLCubeRenderTarget===!0,Se=ne.length>1;if(Se||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=C.version,o.memory.textures++),K){q.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(C.mipmaps&&C.mipmaps.length>0){q.__webglFramebuffer[ce]=[];for(let Re=0;Re<C.mipmaps.length;Re++)q.__webglFramebuffer[ce][Re]=n.createFramebuffer()}else q.__webglFramebuffer[ce]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){q.__webglFramebuffer=[];for(let ce=0;ce<C.mipmaps.length;ce++)q.__webglFramebuffer[ce]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Se)for(let ce=0,Re=ne.length;ce<Re;ce++){let Ie=i.get(ne[ce]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Ee(P)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ce=0;ce<ne.length;ce++){let Re=ne[ce];q.__webglColorRenderbuffer[ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[ce]);let Ie=s.convert(Re.format,Re.colorSpace),ue=s.convert(Re.type),ye=b(Re.internalFormat,Ie,ue,Re.colorSpace,P.isXRRenderTarget===!0),He=ht(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,He,ye,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,q.__webglColorRenderbuffer[ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),ae(q.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),$(n.TEXTURE_CUBE_MAP,C);for(let ce=0;ce<6;ce++)if(C.mipmaps&&C.mipmaps.length>0)for(let Re=0;Re<C.mipmaps.length;Re++)pe(q.__webglFramebuffer[ce][Re],P,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re);else pe(q.__webglFramebuffer[ce],P,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);p(C)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let ce=0,Re=ne.length;ce<Re;ce++){let Ie=ne[ce],ue=i.get(Ie),ye=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ye=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ye,ue.__webglTexture),$(ye,Ie),pe(q.__webglFramebuffer,P,Ie,n.COLOR_ATTACHMENT0+ce,ye,0),p(Ie)&&f(ye)}t.unbindTexture()}else{let ce=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ce=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,ee.__webglTexture),$(ce,C),C.mipmaps&&C.mipmaps.length>0)for(let Re=0;Re<C.mipmaps.length;Re++)pe(q.__webglFramebuffer[Re],P,C,n.COLOR_ATTACHMENT0,ce,Re);else pe(q.__webglFramebuffer,P,C,n.COLOR_ATTACHMENT0,ce,0);p(C)&&f(ce),t.unbindTexture()}P.depthBuffer&&Me(P)}function je(P){let C=P.textures;for(let q=0,ee=C.length;q<ee;q++){let ne=C[q];if(p(ne)){let K=w(P),Se=i.get(ne).__webglTexture;t.bindTexture(K,Se),f(K),t.unbindTexture()}}}let Fe=[],De=[];function Ae(P){if(P.samples>0){if(Ee(P)===!1){let C=P.textures,q=P.width,ee=P.height,ne=n.COLOR_BUFFER_BIT,K=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(P),ce=C.length>1;if(ce)for(let Ie=0;Ie<C.length;Ie++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);let Re=P.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Ie=0;Ie<C.length;Ie++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[Ie]);let ue=i.get(C[Ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ue,0)}n.blitFramebuffer(0,0,q,ee,0,0,q,ee,ne,n.NEAREST),c===!0&&(Fe.length=0,De.length=0,Fe.push(n.COLOR_ATTACHMENT0+Ie),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Fe.push(K),De.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,De)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ce)for(let Ie=0;Ie<C.length;Ie++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,Se.__webglColorRenderbuffer[Ie]);let ue=i.get(C[Ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,ue,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let C=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function ht(P){return Math.min(r.maxSamples,P.samples)}function Ee(P){let C=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Xe(P){let C=o.render.frame;u.get(P)!==C&&(u.set(P,C),P.update())}function xe(P,C){let q=P.colorSpace,ee=P.format,ne=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Hr&&q!==Qi&&(rt.getTransfer(q)===dt?(ee!==Xn||ne!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),C}function Ve(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=R,this.setTexture2D=z,this.setTexture2DArray=k,this.setTexture3D=N,this.setTextureCube=D,this.rebindTextures=yt,this.setupRenderTarget=F,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=Ee}function gv(n,e){function t(i,r=Qi){let s,o=rt.getTransfer(r);if(i===wi)return n.UNSIGNED_BYTE;if(i===gl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===xl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ku)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Du)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Pu)return n.BYTE;if(i===Iu)return n.SHORT;if(i===Fs)return n.UNSIGNED_SHORT;if(i===ml)return n.INT;if(i===xr)return n.UNSIGNED_INT;if(i===Ti)return n.FLOAT;if(i===Bs)return n.HALF_FLOAT;if(i===Uu)return n.ALPHA;if(i===Nu)return n.RGB;if(i===Xn)return n.RGBA;if(i===Cs)return n.DEPTH_COMPONENT;if(i===zs)return n.DEPTH_STENCIL;if(i===Fu)return n.RED;if(i===yl)return n.RED_INTEGER;if(i===Bu)return n.RG;if(i===vl)return n.RG_INTEGER;if(i===_l)return n.RGBA_INTEGER;if(i===Bo||i===Oo||i===zo||i===Vo)if(o===dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Bo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Vo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Bo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Vo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bl||i===Ml||i===Sl||i===wl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===bl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ml)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Tl||i===Al||i===El)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Tl||i===Al)return o===dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===El)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Cl||i===Rl||i===Ll||i===Pl||i===Il||i===kl||i===Dl||i===Ul||i===Nl||i===Fl||i===Bl||i===Ol||i===zl||i===Vl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Cl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ll)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Il)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===kl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Dl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ul)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Nl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ol)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hl||i===Gl||i===Wl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Hl)return o===dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xl||i===Zl||i===ql||i===Ql)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Xl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Zl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ql)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ql)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Os?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function _v(n,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,Xu(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function r(p,f,w,b,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(p,f):f.isMeshToonMaterial?(s(p,f),h(p,f)):f.isMeshPhongMaterial?(s(p,f),u(p,f)):f.isMeshStandardMaterial?(s(p,f),d(p,f),f.isMeshPhysicalMaterial&&m(p,f,x)):f.isMeshMatcapMaterial?(s(p,f),y(p,f)):f.isMeshDepthMaterial?s(p,f):f.isMeshDistanceMaterial?(s(p,f),g(p,f)):f.isMeshNormalMaterial?s(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?c(p,f,w,b):f.isSpriteMaterial?l(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===cn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===cn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let w=e.get(f),b=w.envMap,x=w.envMapRotation;b&&(p.envMap.value=b,Yr.copy(x),Yr.x*=-1,Yr.y*=-1,Yr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Yr.y*=-1,Yr.z*=-1),p.envMapRotation.value.setFromMatrix4(vv.makeRotationFromEuler(Yr)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function c(p,f,w,b){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*w,p.scale.value=b*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function u(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function h(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,w){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===cn&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function y(p,f){f.matcap&&(p.matcap.value=f.matcap)}function g(p,f){let w=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function bv(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,b){let x=b.program;i.uniformBlockBinding(w,x)}function l(w,b){let x=r[w.id];x===void 0&&(y(w),x=u(w),r[w.id]=x,w.addEventListener("dispose",p));let M=b.program;i.updateUBOMapping(w,M);let _=e.render.frame;s[w.id]!==_&&(d(w),s[w.id]=_)}function u(w){let b=h();w.__bindingPointIndex=b;let x=n.createBuffer(),M=w.__size,_=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,M,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,x),x}function h(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let b=r[w.id],x=w.uniforms,M=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let _=0,T=x.length;_<T;_++){let E=Array.isArray(x[_])?x[_]:[x[_]];for(let v=0,S=E.length;v<S;v++){let A=E[v];if(m(A,_,v,M)===!0){let R=A.__offset,I=Array.isArray(A.value)?A.value:[A.value],B=0;for(let z=0;z<I.length;z++){let k=I[z],N=g(k);typeof k=="number"||typeof k=="boolean"?(A.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,R+B,A.__data)):k.isMatrix3?(A.__data[0]=k.elements[0],A.__data[1]=k.elements[1],A.__data[2]=k.elements[2],A.__data[3]=0,A.__data[4]=k.elements[3],A.__data[5]=k.elements[4],A.__data[6]=k.elements[5],A.__data[7]=0,A.__data[8]=k.elements[6],A.__data[9]=k.elements[7],A.__data[10]=k.elements[8],A.__data[11]=0):(k.toArray(A.__data,B),B+=N.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(w,b,x,M){let _=w.value,T=b+"_"+x;if(M[T]===void 0)return typeof _=="number"||typeof _=="boolean"?M[T]=_:M[T]=_.clone(),!0;{let E=M[T];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return M[T]=_,!0}else if(E.equals(_)===!1)return E.copy(_),!0}return!1}function y(w){let b=w.uniforms,x=0,M=16;for(let T=0,E=b.length;T<E;T++){let v=Array.isArray(b[T])?b[T]:[b[T]];for(let S=0,A=v.length;S<A;S++){let R=v[S],I=Array.isArray(R.value)?R.value:[R.value];for(let B=0,z=I.length;B<z;B++){let k=I[B],N=g(k),D=x%M,G=D%N.boundary,U=D+G;x+=G,U!==0&&M-U<N.storage&&(x+=M-U),R.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=x,x+=N.storage}}}let _=x%M;return _>0&&(x+=M-_),w.__size=x,w.__cache={},this}function g(w){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function p(w){let b=w.target;b.removeEventListener("dispose",p);let x=o.indexOf(b.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function f(){for(let w in r)n.deleteBuffer(r[w]);o=[],r={},s={}}return{bind:c,update:l,dispose:f}}var Yg,Jg,$g,Kg,jg,e1,t1,n1,i1,r1,s1,o1,a1,l1,c1,u1,h1,f1,d1,p1,m1,g1,x1,y1,v1,_1,b1,M1,S1,w1,T1,A1,E1,C1,R1,L1,P1,I1,k1,D1,U1,N1,F1,B1,O1,z1,V1,H1,G1,W1,X1,Z1,q1,Q1,Y1,J1,$1,K1,j1,e2,t2,n2,i2,r2,s2,o2,a2,l2,c2,u2,h2,f2,d2,p2,m2,g2,x2,y2,v2,_2,b2,M2,S2,w2,T2,A2,E2,C2,R2,L2,P2,I2,k2,D2,U2,N2,F2,B2,O2,z2,V2,H2,G2,W2,X2,Z2,q2,Q2,Y2,J2,$2,K2,j2,ex,tx,nx,ix,rx,sx,ox,ax,lx,cx,ux,hx,fx,dx,px,mx,gx,xx,yx,vx,_x,bx,Mx,Sx,wx,Tx,Ax,Ex,Je,ve,Ai,Yl,Qr,Cx,Gs,qd,$r,$u,Qd,Ku,ju,eh,th,Jr,Hs,Yd,Ux,Kl,xp,jd,yp,vp,_p,ep,tp,np,ip,rp,ih,rh,sh,nh,Ws,Iy,ky,ap,$l,Hy,Gy,Xy,jy,ah,lh,ov,uv,hv,dv,xv,yv,ch,uh,Yr,vv,jl,kn=Ye(()=>{Ju();Ju();Yg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jg=`#ifdef USE_ALPHAHASH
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
#endif`,$g=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,e1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t1=`#ifdef USE_AOMAP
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
#endif`,n1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,i1=`#ifdef USE_BATCHING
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
#endif`,r1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,o1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,a1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,l1=`#ifdef USE_IRIDESCENCE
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
#endif`,c1=`#ifdef USE_BUMPMAP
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
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,h1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,d1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,p1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,m1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,g1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,x1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,y1=`#define PI 3.141592653589793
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
} // validated`,v1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_1=`vec3 transformedNormal = objectNormal;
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
#endif`,b1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,M1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T1="gl_FragColor = linearToOutputTexel( gl_FragColor );",A1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,E1=`#ifdef USE_ENVMAP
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
#endif`,C1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,R1=`#ifdef USE_ENVMAP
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
#endif`,L1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,P1=`#ifdef USE_ENVMAP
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
#endif`,I1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N1=`#ifdef USE_GRADIENTMAP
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
}`,F1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,B1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,z1=`uniform bool receiveShadow;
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
#endif`,V1=`#ifdef USE_ENVMAP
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
#endif`,H1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,G1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,X1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Z1=`PhysicalMaterial material;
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
#endif`,q1=`struct PhysicalMaterial {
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
}`,Q1=`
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
#endif`,Y1=`#if defined( RE_IndirectDiffuse )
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
#endif`,J1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r2=`#if defined( USE_POINTS_UV )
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
#endif`,s2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,c2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u2=`#ifdef USE_MORPHTARGETS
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
#endif`,h2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,d2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,x2=`#ifdef USE_NORMALMAP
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
#endif`,y2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,w2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,R2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,k2=`float getShadowMask() {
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
}`,D2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U2=`#ifdef USE_SKINNING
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
#endif`,N2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F2=`#ifdef USE_SKINNING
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
#endif`,B2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,z2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H2=`#ifdef USE_TRANSMISSION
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
#endif`,G2=`#ifdef USE_TRANSMISSION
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
#endif`,W2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Q2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y2=`uniform sampler2D t2D;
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
}`,J2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,K2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ex=`#include <common>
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
}`,tx=`#if DEPTH_PACKING == 3200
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
}`,nx=`#define DISTANCE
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
}`,ix=`#define DISTANCE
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
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ox=`uniform float scale;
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
}`,ax=`uniform vec3 diffuse;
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
}`,lx=`#include <common>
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
}`,cx=`uniform vec3 diffuse;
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
}`,ux=`#define LAMBERT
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
}`,hx=`#define LAMBERT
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
}`,fx=`#define MATCAP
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
}`,dx=`#define MATCAP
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
}`,px=`#define NORMAL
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
}`,mx=`#define NORMAL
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
}`,gx=`#define PHONG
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
}`,xx=`#define PHONG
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
}`,yx=`#define STANDARD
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
}`,vx=`#define STANDARD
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
}`,_x=`#define TOON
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
}`,bx=`#define TOON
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
}`,Mx=`uniform float size;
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
}`,Sx=`uniform vec3 diffuse;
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
}`,wx=`#include <common>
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
}`,Tx=`uniform vec3 color;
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
}`,Ax=`uniform float rotation;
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Yg,alphahash_pars_fragment:Jg,alphamap_fragment:$g,alphamap_pars_fragment:Kg,alphatest_fragment:jg,alphatest_pars_fragment:e1,aomap_fragment:t1,aomap_pars_fragment:n1,batching_pars_vertex:i1,batching_vertex:r1,begin_vertex:s1,beginnormal_vertex:o1,bsdfs:a1,iridescence_fragment:l1,bumpmap_pars_fragment:c1,clipping_planes_fragment:u1,clipping_planes_pars_fragment:h1,clipping_planes_pars_vertex:f1,clipping_planes_vertex:d1,color_fragment:p1,color_pars_fragment:m1,color_pars_vertex:g1,color_vertex:x1,common:y1,cube_uv_reflection_fragment:v1,defaultnormal_vertex:_1,displacementmap_pars_vertex:b1,displacementmap_vertex:M1,emissivemap_fragment:S1,emissivemap_pars_fragment:w1,colorspace_fragment:T1,colorspace_pars_fragment:A1,envmap_fragment:E1,envmap_common_pars_fragment:C1,envmap_pars_fragment:R1,envmap_pars_vertex:L1,envmap_physical_pars_fragment:V1,envmap_vertex:P1,fog_vertex:I1,fog_pars_vertex:k1,fog_fragment:D1,fog_pars_fragment:U1,gradientmap_pars_fragment:N1,lightmap_pars_fragment:F1,lights_lambert_fragment:B1,lights_lambert_pars_fragment:O1,lights_pars_begin:z1,lights_toon_fragment:H1,lights_toon_pars_fragment:G1,lights_phong_fragment:W1,lights_phong_pars_fragment:X1,lights_physical_fragment:Z1,lights_physical_pars_fragment:q1,lights_fragment_begin:Q1,lights_fragment_maps:Y1,lights_fragment_end:J1,logdepthbuf_fragment:$1,logdepthbuf_pars_fragment:K1,logdepthbuf_pars_vertex:j1,logdepthbuf_vertex:e2,map_fragment:t2,map_pars_fragment:n2,map_particle_fragment:i2,map_particle_pars_fragment:r2,metalnessmap_fragment:s2,metalnessmap_pars_fragment:o2,morphinstance_vertex:a2,morphcolor_vertex:l2,morphnormal_vertex:c2,morphtarget_pars_vertex:u2,morphtarget_vertex:h2,normal_fragment_begin:f2,normal_fragment_maps:d2,normal_pars_fragment:p2,normal_pars_vertex:m2,normal_vertex:g2,normalmap_pars_fragment:x2,clearcoat_normal_fragment_begin:y2,clearcoat_normal_fragment_maps:v2,clearcoat_pars_fragment:_2,iridescence_pars_fragment:b2,opaque_fragment:M2,packing:S2,premultiplied_alpha_fragment:w2,project_vertex:T2,dithering_fragment:A2,dithering_pars_fragment:E2,roughnessmap_fragment:C2,roughnessmap_pars_fragment:R2,shadowmap_pars_fragment:L2,shadowmap_pars_vertex:P2,shadowmap_vertex:I2,shadowmask_pars_fragment:k2,skinbase_vertex:D2,skinning_pars_vertex:U2,skinning_vertex:N2,skinnormal_vertex:F2,specularmap_fragment:B2,specularmap_pars_fragment:O2,tonemapping_fragment:z2,tonemapping_pars_fragment:V2,transmission_fragment:H2,transmission_pars_fragment:G2,uv_pars_fragment:W2,uv_pars_vertex:X2,uv_vertex:Z2,worldpos_vertex:q2,background_vert:Q2,background_frag:Y2,backgroundCube_vert:J2,backgroundCube_frag:$2,cube_vert:K2,cube_frag:j2,depth_vert:ex,depth_frag:tx,distanceRGBA_vert:nx,distanceRGBA_frag:ix,equirect_vert:rx,equirect_frag:sx,linedashed_vert:ox,linedashed_frag:ax,meshbasic_vert:lx,meshbasic_frag:cx,meshlambert_vert:ux,meshlambert_frag:hx,meshmatcap_vert:fx,meshmatcap_frag:dx,meshnormal_vert:px,meshnormal_frag:mx,meshphong_vert:gx,meshphong_frag:xx,meshphysical_vert:yx,meshphysical_frag:vx,meshtoon_vert:_x,meshtoon_frag:bx,points_vert:Mx,points_frag:Sx,shadow_vert:wx,shadow_frag:Tx,sprite_vert:Ax,sprite_frag:Ex},ve={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Ai={basic:{uniforms:jt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:jt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new ie(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:jt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:jt([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:jt([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new ie(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:jt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:jt([ve.points,ve.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:jt([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:jt([ve.common,ve.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:jt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:jt([ve.sprite,ve.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:jt([ve.common,ve.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:jt([ve.lights,ve.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Ai.physical={uniforms:jt([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};Yl={r:0,b:0,g:0},Qr=new li,Cx=new Dt;Gs=4,qd=[.125,.215,.35,.446,.526,.582],$r=20,$u=new Ns,Qd=new ie,Ku=null,ju=0,eh=0,th=!1,Jr=(1+Math.sqrt(5))/2,Hs=1/Jr,Yd=[new V(-Jr,Hs,0),new V(Jr,Hs,0),new V(-Hs,0,Jr),new V(Hs,0,Jr),new V(0,Jr,-Hs),new V(0,Jr,Hs),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Ux=new V,Kl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=Ux}=s;Ku=this._renderer.getRenderTarget(),ju=this._renderer.getActiveCubeFace(),eh=this._renderer.getActiveMipmapLevel(),th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$d(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ku,ju,eh),this._renderer.xr.enabled=th,e.scissorTest=!1,Jl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xr||e.mapping===Zr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ku=this._renderer.getRenderTarget(),ju=this._renderer.getActiveCubeFace(),eh=this._renderer.getActiveMipmapLevel(),th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:Bs,format:Xn,colorSpace:Hr,depthBuffer:!1},r=Jd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jd(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Nx(s)),this._blurMaterial=Fx(s,e,t)}return r}_compileMaterial(e){let t=new it(this._lodPlanes[0],e);this._renderer.compile(t,$u)}_sceneToCubeUV(e,t,i,r,s){let c=new _n(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,m=h.toneMapping;h.getClearColor(Qd),h.toneMapping=qi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));let g=new ci({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),p=new it(new ks,g),f=!1,w=e.background;w?w.isColor&&(g.color.copy(w),e.background=null,f=!0):(g.color.copy(Qd),f=!0);for(let b=0;b<6;b++){let x=b%3;x===0?(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[b],s.y,s.z)):x===1?(c.up.set(0,0,l[b]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[b],s.z)):(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[b]));let M=this._cubeSize;Jl(r,x*M,b>2?M:0,M,M),h.setRenderTarget(r),f&&h.render(p,c),h.render(e,c)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=m,h.autoClear=d,e.background=w}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Xr||e.mapping===Zr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$d());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new it(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Jl(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,$u)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Yd[(r-s-1)%Yd.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new it(this._lodPlanes[r],l),d=l.uniforms,m=this._sizeLods[i]-1,y=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*$r-1),g=s/y,p=isFinite(s)?1+Math.floor(u*g):$r;p>$r&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${$r}`);let f=[],w=0;for(let T=0;T<$r;++T){let E=T/g,v=Math.exp(-E*E/2);f.push(v),T===0?w+=v:T<p&&(w+=2*v)}for(let T=0;T<f.length;T++)f[T]=f[T]/w;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=y,d.mipInt.value=b-i;let x=this._sizeLods[r],M=3*x*(r>b-Gs?r-b+Gs:0),_=4*(this._cubeSize-x);Jl(t,M,_,3*x,2*x),c.setRenderTarget(t),c.render(h,$u)}};xp=new Pn,jd=new Io(1,1),yp=new wo,vp=new Ga,_p=new Ro,ep=[],tp=[],np=new Float32Array(16),ip=new Float32Array(9),rp=new Float32Array(4);ih=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=uy(t.type)}},rh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ly(t.type)}},sh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},nh=/(\w+)(\])?(\[|\.)?/g;Ws=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Py(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};Iy=37297,ky=0;ap=new qe;$l=new V;Hy=/^[ \t]*#include +<([\w\d./]+)>/gm;Gy=new Map;Xy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;jy=0,ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new lh(e),t.set(e,i)),i}},lh=class{constructor(e){this.id=jy++,this.code=e,this.usedTimes=0}};ov=0;uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hv=`uniform sampler2D shadow_pass;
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
}`;dv={[sl]:ol,[al]:ul,[ll]:hl,[Vr]:cl,[ol]:sl,[ul]:al,[hl]:ll,[cl]:Vr};xv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yv=`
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

}`,ch=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ko(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ln({vertexShader:xv,fragmentShader:yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new Gr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uh=class extends Xi{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,m=null,y=null,g=typeof XRWebGLBinding<"u",p=new ch,f={},w=t.getContextAttributes(),b=null,x=null,M=[],_=[],T=new st,E=null,v=new _n;v.viewport=new Rt;let S=new _n;S.viewport=new Rt;let A=[v,S],R=new rl,I=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let j=M[Q];return j===void 0&&(j=new Ds,M[Q]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Q){let j=M[Q];return j===void 0&&(j=new Ds,M[Q]=j),j.getGripSpace()},this.getHand=function(Q){let j=M[Q];return j===void 0&&(j=new Ds,M[Q]=j),j.getHandSpace()};function z(Q){let j=_.indexOf(Q.inputSource);if(j===-1)return;let pe=M[j];pe!==void 0&&(pe.update(Q.inputSource,Q.frame,l||o),pe.dispatchEvent({type:Q.type,data:Q.inputSource}))}function k(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",N);for(let Q=0;Q<M.length;Q++){let j=_[Q];j!==null&&(_[Q]=null,M[Q].disconnect(j))}I=null,B=null,p.reset();for(let Q in f)delete f[Q];e.setRenderTarget(b),m=null,d=null,h=null,r=null,x=null,oe.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",k),r.addEventListener("inputsourceschange",N),w.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,ae=null,me=null;w.depth&&(me=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=w.stencil?zs:Cs,ae=w.stencil?Os:xr);let Me={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Me),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Wn(d.textureWidth,d.textureHeight,{format:Xn,type:wi,depthTexture:new Io(d.textureWidth,d.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let pe={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,pe),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new Wn(m.framebufferWidth,m.framebufferHeight,{format:Xn,type:wi,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),oe.setContext(r),oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function N(Q){for(let j=0;j<Q.removed.length;j++){let pe=Q.removed[j],ae=_.indexOf(pe);ae>=0&&(_[ae]=null,M[ae].disconnect(pe))}for(let j=0;j<Q.added.length;j++){let pe=Q.added[j],ae=_.indexOf(pe);if(ae===-1){for(let Me=0;Me<M.length;Me++)if(Me>=_.length){_.push(pe),ae=Me;break}else if(_[Me]===null){_[Me]=pe,ae=Me;break}if(ae===-1)break}let me=M[ae];me&&me.connect(pe)}}let D=new V,G=new V;function U(Q,j,pe){D.setFromMatrixPosition(j.matrixWorld),G.setFromMatrixPosition(pe.matrixWorld);let ae=D.distanceTo(G),me=j.projectionMatrix.elements,Me=pe.projectionMatrix.elements,yt=me[14]/(me[10]-1),F=me[14]/(me[10]+1),je=(me[9]+1)/me[5],Fe=(me[9]-1)/me[5],De=(me[8]-1)/me[0],Ae=(Me[8]+1)/Me[0],ht=yt*De,Ee=yt*Ae,Xe=ae/(-De+Ae),xe=Xe*-De;if(j.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(xe),Q.translateZ(Xe),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),me[10]===-1)Q.projectionMatrix.copy(j.projectionMatrix),Q.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Ve=yt+Xe,P=F+Xe,C=ht-xe,q=Ee+(ae-xe),ee=je*F/P*Ve,ne=Fe*F/P*Ve;Q.projectionMatrix.makePerspective(C,q,ee,ne,Ve,P),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function O(Q,j){j===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(j.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let j=Q.near,pe=Q.far;p.texture!==null&&(p.depthNear>0&&(j=p.depthNear),p.depthFar>0&&(pe=p.depthFar)),R.near=S.near=v.near=j,R.far=S.far=v.far=pe,(I!==R.near||B!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),I=R.near,B=R.far),R.layers.mask=Q.layers.mask|6,v.layers.mask=R.layers.mask&3,S.layers.mask=R.layers.mask&5;let ae=Q.parent,me=R.cameras;O(R,ae);for(let Me=0;Me<me.length;Me++)O(me[Me],ae);me.length===2?U(R,v,S):R.projectionMatrix.copy(v.projectionMatrix),$(Q,R,ae)};function $(Q,j,pe){pe===null?Q.matrix.copy(j.matrixWorld):(Q.matrix.copy(pe.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(j.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(j.projectionMatrix),Q.projectionMatrixInverse.copy(j.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Rs*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(Q){c=Q,d!==null&&(d.fixedFoveation=Q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(R)},this.getCameraTexture=function(Q){return f[Q]};let se=null;function de(Q,j){if(u=j.getViewerPose(l||o),y=j,u!==null){let pe=u.views;m!==null&&(e.setRenderTargetFramebuffer(x,m.framebuffer),e.setRenderTarget(x));let ae=!1;pe.length!==R.cameras.length&&(R.cameras.length=0,ae=!0);for(let F=0;F<pe.length;F++){let je=pe[F],Fe=null;if(m!==null)Fe=m.getViewport(je);else{let Ae=h.getViewSubImage(d,je);Fe=Ae.viewport,F===0&&(e.setRenderTargetTextures(x,Ae.colorTexture,Ae.depthStencilTexture),e.setRenderTarget(x))}let De=A[F];De===void 0&&(De=new _n,De.layers.enable(F),De.viewport=new Rt,A[F]=De),De.matrix.fromArray(je.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(je.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),F===0&&(R.matrix.copy(De.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ae===!0&&R.cameras.push(De)}let me=r.enabledFeatures;if(me&&me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){h=i.getBinding();let F=h.getDepthInformation(pe[0]);F&&F.isValid&&F.texture&&p.init(F,r.renderState)}if(me&&me.includes("camera-access")&&g){e.state.unbindTexture(),h=i.getBinding();for(let F=0;F<pe.length;F++){let je=pe[F].camera;if(je){let Fe=f[je];Fe||(Fe=new ko,f[je]=Fe);let De=h.getCameraImage(je);Fe.sourceTexture=De}}}}for(let pe=0;pe<M.length;pe++){let ae=_[pe],me=M[pe];ae!==null&&me!==void 0&&me.update(ae,j,l||o)}se&&se(Q,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),y=null}let oe=new gp;oe.setAnimationLoop(de),this.setAnimationLoop=function(Q){se=Q},this.dispose=function(){}}},Yr=new li,vv=new Dt;jl=class{constructor(e={}){let{canvas:t=Hd(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let y=new Uint32Array(4),g=new Int32Array(4),p=null,f=null,w=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,M=!1;this._outputColorSpace=Ln;let _=0,T=0,E=null,v=-1,S=null,A=new Rt,R=new Rt,I=null,B=new ie(0),z=0,k=t.width,N=t.height,D=1,G=null,U=null,O=new Rt(0,0,k,N),$=new Rt(0,0,k,N),se=!1,de=new Po,oe=!1,Q=!1,j=new Dt,pe=new V,ae=new Rt,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function yt(){return E===null?D:1}let F=i;function je(L,W){return t.getContext(L,W)}try{let L={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",le,!1),F===null){let W="webgl2";if(F=je(W,L),F===null)throw je(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Fe,De,Ae,ht,Ee,Xe,xe,Ve,P,C,q,ee,ne,K,Se,ce,Re,Ie,ue,ye,He,Le,_e,Qe;function H(){Fe=new Ox(F),Fe.init(),Le=new gv(F,Fe),De=new Ix(F,Fe,e,Le),Ae=new pv(F,Fe),De.reversedDepthBuffer&&d&&Ae.buffers.depth.setReversed(!0),ht=new Hx(F),Ee=new tv,Xe=new mv(F,Fe,Ae,Ee,De,Le,ht),xe=new Dx(x),Ve=new Bx(x),P=new Qg(F),_e=new Lx(F,P),C=new zx(F,P,ht,_e),q=new Wx(F,C,P,ht),ue=new Gx(F,De,Xe),ce=new kx(Ee),ee=new ev(x,xe,Ve,Fe,De,_e,ce),ne=new _v(x,Ee),K=new iv,Se=new cv(Fe),Ie=new Rx(x,xe,Ve,Ae,q,m,c),Re=new fv(x,q,De),Qe=new bv(F,ht,De,Ae),ye=new Px(F,Fe,ht),He=new Vx(F,Fe,ht),ht.programs=ee.programs,x.capabilities=De,x.extensions=Fe,x.properties=Ee,x.renderLists=K,x.shadowMap=Re,x.state=Ae,x.info=ht}H();let fe=new uh(x,F);this.xr=fe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let L=Fe.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Fe.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(L){L!==void 0&&(D=L,this.setSize(k,N,!1))},this.getSize=function(L){return L.set(k,N)},this.setSize=function(L,W,Y=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=L,N=W,t.width=Math.floor(L*D),t.height=Math.floor(W*D),Y===!0&&(t.style.width=L+"px",t.style.height=W+"px"),this.setViewport(0,0,L,W)},this.getDrawingBufferSize=function(L){return L.set(k*D,N*D).floor()},this.setDrawingBufferSize=function(L,W,Y){k=L,N=W,D=Y,t.width=Math.floor(L*Y),t.height=Math.floor(W*Y),this.setViewport(0,0,L,W)},this.getCurrentViewport=function(L){return L.copy(A)},this.getViewport=function(L){return L.copy(O)},this.setViewport=function(L,W,Y,J){L.isVector4?O.set(L.x,L.y,L.z,L.w):O.set(L,W,Y,J),Ae.viewport(A.copy(O).multiplyScalar(D).round())},this.getScissor=function(L){return L.copy($)},this.setScissor=function(L,W,Y,J){L.isVector4?$.set(L.x,L.y,L.z,L.w):$.set(L,W,Y,J),Ae.scissor(R.copy($).multiplyScalar(D).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(L){Ae.setScissorTest(se=L)},this.setOpaqueSort=function(L){G=L},this.setTransparentSort=function(L){U=L},this.getClearColor=function(L){return L.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(L=!0,W=!0,Y=!0){let J=0;if(L){let X=!1;if(E!==null){let he=E.texture.format;X=he===_l||he===vl||he===yl}if(X){let he=E.texture.type,be=he===wi||he===xr||he===Fs||he===Os||he===gl||he===xl,Pe=Ie.getClearColor(),Te=Ie.getClearAlpha(),Ge=Pe.r,We=Pe.g,Be=Pe.b;be?(y[0]=Ge,y[1]=We,y[2]=Be,y[3]=Te,F.clearBufferuiv(F.COLOR,0,y)):(g[0]=Ge,g[1]=We,g[2]=Be,g[3]=Te,F.clearBufferiv(F.COLOR,0,g))}else J|=F.COLOR_BUFFER_BIT}W&&(J|=F.DEPTH_BUFFER_BIT),Y&&(J|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",le,!1),Ie.dispose(),K.dispose(),Se.dispose(),Ee.dispose(),xe.dispose(),Ve.dispose(),q.dispose(),_e.dispose(),Qe.dispose(),ee.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",yi),fe.removeEventListener("sessionend",ef),Rr.stop()};function ge(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let L=ht.autoReset,W=Re.enabled,Y=Re.autoUpdate,J=Re.needsUpdate,X=Re.type;H(),ht.autoReset=L,Re.enabled=W,Re.autoUpdate=Y,Re.needsUpdate=J,Re.type=X}function le(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function te(L){let W=L.target;W.removeEventListener("dispose",te),ke(W)}function ke(L){Ze(L),Ee.remove(L)}function Ze(L){let W=Ee.get(L).programs;W!==void 0&&(W.forEach(function(Y){ee.releaseProgram(Y)}),L.isShaderMaterial&&ee.releaseShaderCache(L))}this.renderBufferDirect=function(L,W,Y,J,X,he){W===null&&(W=me);let be=X.isMesh&&X.matrixWorld.determinant()<0,Pe=A0(L,W,Y,J,X);Ae.setMaterial(J,be);let Te=Y.index,Ge=1;if(J.wireframe===!0){if(Te=C.getWireframeAttribute(Y),Te===void 0)return;Ge=2}let We=Y.drawRange,Be=Y.attributes.position,et=We.start*Ge,vt=(We.start+We.count)*Ge;he!==null&&(et=Math.max(et,he.start*Ge),vt=Math.min(vt,(he.start+he.count)*Ge)),Te!==null?(et=Math.max(et,0),vt=Math.min(vt,Te.count)):Be!=null&&(et=Math.max(et,0),vt=Math.min(vt,Be.count));let Ut=vt-et;if(Ut<0||Ut===1/0)return;_e.setup(X,J,Pe,Y,Te);let St,_t=ye;if(Te!==null&&(St=P.get(Te),_t=He,_t.setIndex(St)),X.isMesh)J.wireframe===!0?(Ae.setLineWidth(J.wireframeLinewidth*yt()),_t.setMode(F.LINES)):_t.setMode(F.TRIANGLES);else if(X.isLine){let ze=J.linewidth;ze===void 0&&(ze=1),Ae.setLineWidth(ze*yt()),X.isLineSegments?_t.setMode(F.LINES):X.isLineLoop?_t.setMode(F.LINE_LOOP):_t.setMode(F.LINE_STRIP)}else X.isPoints?_t.setMode(F.POINTS):X.isSprite&&_t.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Ls("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Fe.get("WEBGL_multi_draw"))_t.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let ze=X._multiDrawStarts,It=X._multiDrawCounts,lt=X._multiDrawCount,An=Te?P.get(Te).bytesPerElement:1,hs=Ee.get(J).currentProgram.getUniforms();for(let En=0;En<lt;En++)hs.setValue(F,"_gl_DrawID",En),_t.render(ze[En]/An,It[En])}else if(X.isInstancedMesh)_t.renderInstances(et,Ut,X.count);else if(Y.isInstancedBufferGeometry){let ze=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,It=Math.min(Y.instanceCount,ze);_t.renderInstances(et,Ut,It)}else _t.render(et,Ut)};function Mt(L,W,Y){L.transparent===!0&&L.side===pt&&L.forceSinglePass===!1?(L.side=cn,L.needsUpdate=!0,la(L,W,Y),L.side=Wi,L.needsUpdate=!0,la(L,W,Y),L.side=pt):la(L,W,Y)}this.compile=function(L,W,Y=null){Y===null&&(Y=L),f=Se.get(Y),f.init(W),b.push(f),Y.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(f.pushLight(X),X.castShadow&&f.pushShadow(X))}),L!==Y&&L.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(f.pushLight(X),X.castShadow&&f.pushShadow(X))}),f.setupLights();let J=new Set;return L.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let he=X.material;if(he)if(Array.isArray(he))for(let be=0;be<he.length;be++){let Pe=he[be];Mt(Pe,Y,X),J.add(Pe)}else Mt(he,Y,X),J.add(he)}),f=b.pop(),J},this.compileAsync=function(L,W,Y=null){let J=this.compile(L,W,Y);return new Promise(X=>{function he(){if(J.forEach(function(be){Ee.get(be).currentProgram.isReady()&&J.delete(be)}),J.size===0){X(L);return}setTimeout(he,10)}Fe.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let ft=null;function Ni(L){ft&&ft(L)}function yi(){Rr.stop()}function ef(){Rr.start()}let Rr=new gp;Rr.setAnimationLoop(Ni),typeof self<"u"&&Rr.setContext(self),this.setAnimationLoop=function(L){ft=L,fe.setAnimationLoop(L),L===null?Rr.stop():Rr.start()},fe.addEventListener("sessionstart",yi),fe.addEventListener("sessionend",ef),this.render=function(L,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(W),W=fe.getCamera()),L.isScene===!0&&L.onBeforeRender(x,L,W,E),f=Se.get(L,b.length),f.init(W),b.push(f),j.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),de.setFromProjectionMatrix(j,oi,W.reversedDepth),Q=this.localClippingEnabled,oe=ce.init(this.clippingPlanes,Q),p=K.get(L,w.length),p.init(),w.push(p),fe.enabled===!0&&fe.isPresenting===!0){let he=x.xr.getDepthSensingMesh();he!==null&&Rc(he,W,-1/0,x.sortObjects)}Rc(L,W,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(G,U),Me=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,Me&&Ie.addToRenderList(p,L),this.info.render.frame++,oe===!0&&ce.beginShadows();let Y=f.state.shadowsArray;Re.render(Y,L,W),oe===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=p.opaque,X=p.transmissive;if(f.setupLights(),W.isArrayCamera){let he=W.cameras;if(X.length>0)for(let be=0,Pe=he.length;be<Pe;be++){let Te=he[be];nf(J,X,L,Te)}Me&&Ie.render(L);for(let be=0,Pe=he.length;be<Pe;be++){let Te=he[be];tf(p,L,Te,Te.viewport)}}else X.length>0&&nf(J,X,L,W),Me&&Ie.render(L),tf(p,L,W);E!==null&&T===0&&(Xe.updateMultisampleRenderTarget(E),Xe.updateRenderTargetMipmap(E)),L.isScene===!0&&L.onAfterRender(x,L,W),_e.resetDefaultState(),v=-1,S=null,b.pop(),b.length>0?(f=b[b.length-1],oe===!0&&ce.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?p=w[w.length-1]:p=null};function Rc(L,W,Y,J){if(L.visible===!1)return;if(L.layers.test(W.layers)){if(L.isGroup)Y=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(W);else if(L.isLight)f.pushLight(L),L.castShadow&&f.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||de.intersectsSprite(L)){J&&ae.setFromMatrixPosition(L.matrixWorld).applyMatrix4(j);let be=q.update(L),Pe=L.material;Pe.visible&&p.push(L,be,Pe,Y,ae.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||de.intersectsObject(L))){let be=q.update(L),Pe=L.material;if(J&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),ae.copy(L.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),ae.copy(be.boundingSphere.center)),ae.applyMatrix4(L.matrixWorld).applyMatrix4(j)),Array.isArray(Pe)){let Te=be.groups;for(let Ge=0,We=Te.length;Ge<We;Ge++){let Be=Te[Ge],et=Pe[Be.materialIndex];et&&et.visible&&p.push(L,be,et,Y,ae.z,Be)}}else Pe.visible&&p.push(L,be,Pe,Y,ae.z,null)}}let he=L.children;for(let be=0,Pe=he.length;be<Pe;be++)Rc(he[be],W,Y,J)}function tf(L,W,Y,J){let X=L.opaque,he=L.transmissive,be=L.transparent;f.setupLightsView(Y),oe===!0&&ce.setGlobalState(x.clippingPlanes,Y),J&&Ae.viewport(A.copy(J)),X.length>0&&aa(X,W,Y),he.length>0&&aa(he,W,Y),be.length>0&&aa(be,W,Y),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function nf(L,W,Y,J){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[J.id]===void 0&&(f.state.transmissionRenderTarget[J.id]=new Wn(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float")?Bs:wi,minFilter:Si,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));let he=f.state.transmissionRenderTarget[J.id],be=J.viewport||A;he.setSize(be.z*x.transmissionResolutionScale,be.w*x.transmissionResolutionScale);let Pe=x.getRenderTarget(),Te=x.getActiveCubeFace(),Ge=x.getActiveMipmapLevel();x.setRenderTarget(he),x.getClearColor(B),z=x.getClearAlpha(),z<1&&x.setClearColor(16777215,.5),x.clear(),Me&&Ie.render(Y);let We=x.toneMapping;x.toneMapping=qi;let Be=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),f.setupLightsView(J),oe===!0&&ce.setGlobalState(x.clippingPlanes,J),aa(L,Y,J),Xe.updateMultisampleRenderTarget(he),Xe.updateRenderTargetMipmap(he),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let vt=0,Ut=W.length;vt<Ut;vt++){let St=W[vt],_t=St.object,ze=St.geometry,It=St.material,lt=St.group;if(It.side===pt&&_t.layers.test(J.layers)){let An=It.side;It.side=cn,It.needsUpdate=!0,rf(_t,Y,J,ze,It,lt),It.side=An,It.needsUpdate=!0,et=!0}}et===!0&&(Xe.updateMultisampleRenderTarget(he),Xe.updateRenderTargetMipmap(he))}x.setRenderTarget(Pe,Te,Ge),x.setClearColor(B,z),Be!==void 0&&(J.viewport=Be),x.toneMapping=We}function aa(L,W,Y){let J=W.isScene===!0?W.overrideMaterial:null;for(let X=0,he=L.length;X<he;X++){let be=L[X],Pe=be.object,Te=be.geometry,Ge=be.group,We=be.material;We.allowOverride===!0&&J!==null&&(We=J),Pe.layers.test(Y.layers)&&rf(Pe,W,Y,Te,We,Ge)}}function rf(L,W,Y,J,X,he){L.onBeforeRender(x,W,Y,J,X,he),L.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),X.onBeforeRender(x,W,Y,J,L,he),X.transparent===!0&&X.side===pt&&X.forceSinglePass===!1?(X.side=cn,X.needsUpdate=!0,x.renderBufferDirect(Y,W,J,X,L,he),X.side=Wi,X.needsUpdate=!0,x.renderBufferDirect(Y,W,J,X,L,he),X.side=pt):x.renderBufferDirect(Y,W,J,X,L,he),L.onAfterRender(x,W,Y,J,X,he)}function la(L,W,Y){W.isScene!==!0&&(W=me);let J=Ee.get(L),X=f.state.lights,he=f.state.shadowsArray,be=X.state.version,Pe=ee.getParameters(L,X.state,he,W,Y),Te=ee.getProgramCacheKey(Pe),Ge=J.programs;J.environment=L.isMeshStandardMaterial?W.environment:null,J.fog=W.fog,J.envMap=(L.isMeshStandardMaterial?Ve:xe).get(L.envMap||J.environment),J.envMapRotation=J.environment!==null&&L.envMap===null?W.environmentRotation:L.envMapRotation,Ge===void 0&&(L.addEventListener("dispose",te),Ge=new Map,J.programs=Ge);let We=Ge.get(Te);if(We!==void 0){if(J.currentProgram===We&&J.lightsStateVersion===be)return of(L,Pe),We}else Pe.uniforms=ee.getUniforms(L),L.onBeforeCompile(Pe,x),We=ee.acquireProgram(Pe,Te),Ge.set(Te,We),J.uniforms=Pe.uniforms;let Be=J.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Be.clippingPlanes=ce.uniform),of(L,Pe),J.needsLights=C0(L),J.lightsStateVersion=be,J.needsLights&&(Be.ambientLightColor.value=X.state.ambient,Be.lightProbe.value=X.state.probe,Be.directionalLights.value=X.state.directional,Be.directionalLightShadows.value=X.state.directionalShadow,Be.spotLights.value=X.state.spot,Be.spotLightShadows.value=X.state.spotShadow,Be.rectAreaLights.value=X.state.rectArea,Be.ltc_1.value=X.state.rectAreaLTC1,Be.ltc_2.value=X.state.rectAreaLTC2,Be.pointLights.value=X.state.point,Be.pointLightShadows.value=X.state.pointShadow,Be.hemisphereLights.value=X.state.hemi,Be.directionalShadowMap.value=X.state.directionalShadowMap,Be.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Be.spotShadowMap.value=X.state.spotShadowMap,Be.spotLightMatrix.value=X.state.spotLightMatrix,Be.spotLightMap.value=X.state.spotLightMap,Be.pointShadowMap.value=X.state.pointShadowMap,Be.pointShadowMatrix.value=X.state.pointShadowMatrix),J.currentProgram=We,J.uniformsList=null,We}function sf(L){if(L.uniformsList===null){let W=L.currentProgram.getUniforms();L.uniformsList=Ws.seqWithValue(W.seq,L.uniforms)}return L.uniformsList}function of(L,W){let Y=Ee.get(L);Y.outputColorSpace=W.outputColorSpace,Y.batching=W.batching,Y.batchingColor=W.batchingColor,Y.instancing=W.instancing,Y.instancingColor=W.instancingColor,Y.instancingMorph=W.instancingMorph,Y.skinning=W.skinning,Y.morphTargets=W.morphTargets,Y.morphNormals=W.morphNormals,Y.morphColors=W.morphColors,Y.morphTargetsCount=W.morphTargetsCount,Y.numClippingPlanes=W.numClippingPlanes,Y.numIntersection=W.numClipIntersection,Y.vertexAlphas=W.vertexAlphas,Y.vertexTangents=W.vertexTangents,Y.toneMapping=W.toneMapping}function A0(L,W,Y,J,X){W.isScene!==!0&&(W=me),Xe.resetTextureUnits();let he=W.fog,be=J.isMeshStandardMaterial?W.environment:null,Pe=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Hr,Te=(J.isMeshStandardMaterial?Ve:xe).get(J.envMap||be),Ge=J.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,We=!!Y.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Be=!!Y.morphAttributes.position,et=!!Y.morphAttributes.normal,vt=!!Y.morphAttributes.color,Ut=qi;J.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ut=x.toneMapping);let St=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,_t=St!==void 0?St.length:0,ze=Ee.get(J),It=f.state.lights;if(oe===!0&&(Q===!0||L!==S)){let sn=L===S&&J.id===v;ce.setState(J,L,sn)}let lt=!1;J.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==It.state.version||ze.outputColorSpace!==Pe||X.isBatchedMesh&&ze.batching===!1||!X.isBatchedMesh&&ze.batching===!0||X.isBatchedMesh&&ze.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&ze.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&ze.instancing===!1||!X.isInstancedMesh&&ze.instancing===!0||X.isSkinnedMesh&&ze.skinning===!1||!X.isSkinnedMesh&&ze.skinning===!0||X.isInstancedMesh&&ze.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&ze.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&ze.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&ze.instancingMorph===!1&&X.morphTexture!==null||ze.envMap!==Te||J.fog===!0&&ze.fog!==he||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ce.numPlanes||ze.numIntersection!==ce.numIntersection)||ze.vertexAlphas!==Ge||ze.vertexTangents!==We||ze.morphTargets!==Be||ze.morphNormals!==et||ze.morphColors!==vt||ze.toneMapping!==Ut||ze.morphTargetsCount!==_t)&&(lt=!0):(lt=!0,ze.__version=J.version);let An=ze.currentProgram;lt===!0&&(An=la(J,W,X));let hs=!1,En=!1,co=!1,kt=An.getUniforms(),On=ze.uniforms;if(Ae.useProgram(An.program)&&(hs=!0,En=!0,co=!0),J.id!==v&&(v=J.id,En=!0),hs||S!==L){Ae.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),kt.setValue(F,"projectionMatrix",L.projectionMatrix),kt.setValue(F,"viewMatrix",L.matrixWorldInverse);let vn=kt.map.cameraPosition;vn!==void 0&&vn.setValue(F,pe.setFromMatrixPosition(L.matrixWorld)),De.logarithmicDepthBuffer&&kt.setValue(F,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&kt.setValue(F,"isOrthographic",L.isOrthographicCamera===!0),S!==L&&(S=L,En=!0,co=!0)}if(X.isSkinnedMesh){kt.setOptional(F,X,"bindMatrix"),kt.setOptional(F,X,"bindMatrixInverse");let sn=X.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),kt.setValue(F,"boneTexture",sn.boneTexture,Xe))}X.isBatchedMesh&&(kt.setOptional(F,X,"batchingTexture"),kt.setValue(F,"batchingTexture",X._matricesTexture,Xe),kt.setOptional(F,X,"batchingIdTexture"),kt.setValue(F,"batchingIdTexture",X._indirectTexture,Xe),kt.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&kt.setValue(F,"batchingColorTexture",X._colorsTexture,Xe));let zn=Y.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&ue.update(X,Y,An),(En||ze.receiveShadow!==X.receiveShadow)&&(ze.receiveShadow=X.receiveShadow,kt.setValue(F,"receiveShadow",X.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(On.envMap.value=Te,On.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&W.environment!==null&&(On.envMapIntensity.value=W.environmentIntensity),En&&(kt.setValue(F,"toneMappingExposure",x.toneMappingExposure),ze.needsLights&&E0(On,co),he&&J.fog===!0&&ne.refreshFogUniforms(On,he),ne.refreshMaterialUniforms(On,J,D,N,f.state.transmissionRenderTarget[L.id]),Ws.upload(F,sf(ze),On,Xe)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Ws.upload(F,sf(ze),On,Xe),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&kt.setValue(F,"center",X.center),kt.setValue(F,"modelViewMatrix",X.modelViewMatrix),kt.setValue(F,"normalMatrix",X.normalMatrix),kt.setValue(F,"modelMatrix",X.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let sn=J.uniformsGroups;for(let vn=0,Lc=sn.length;vn<Lc;vn++){let Lr=sn[vn];Qe.update(Lr,An),Qe.bind(Lr,An)}}return An}function E0(L,W){L.ambientLightColor.needsUpdate=W,L.lightProbe.needsUpdate=W,L.directionalLights.needsUpdate=W,L.directionalLightShadows.needsUpdate=W,L.pointLights.needsUpdate=W,L.pointLightShadows.needsUpdate=W,L.spotLights.needsUpdate=W,L.spotLightShadows.needsUpdate=W,L.rectAreaLights.needsUpdate=W,L.hemisphereLights.needsUpdate=W}function C0(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(L,W,Y){let J=Ee.get(L);J.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Ee.get(L.texture).__webglTexture=W,Ee.get(L.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Y,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,W){let Y=Ee.get(L);Y.__webglFramebuffer=W,Y.__useDefaultFramebuffer=W===void 0};let R0=F.createFramebuffer();this.setRenderTarget=function(L,W=0,Y=0){E=L,_=W,T=Y;let J=!0,X=null,he=!1,be=!1;if(L){let Te=Ee.get(L);if(Te.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(F.FRAMEBUFFER,null),J=!1;else if(Te.__webglFramebuffer===void 0)Xe.setupRenderTarget(L);else if(Te.__hasExternalTextures)Xe.rebindTextures(L,Ee.get(L.texture).__webglTexture,Ee.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Be=L.depthTexture;if(Te.__boundDepthTexture!==Be){if(Be!==null&&Ee.has(Be)&&(L.width!==Be.image.width||L.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(L)}}let Ge=L.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(be=!0);let We=Ee.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(We[W])?X=We[W][Y]:X=We[W],he=!0):L.samples>0&&Xe.useMultisampledRTT(L)===!1?X=Ee.get(L).__webglMultisampledFramebuffer:Array.isArray(We)?X=We[Y]:X=We,A.copy(L.viewport),R.copy(L.scissor),I=L.scissorTest}else A.copy(O).multiplyScalar(D).floor(),R.copy($).multiplyScalar(D).floor(),I=se;if(Y!==0&&(X=R0),Ae.bindFramebuffer(F.FRAMEBUFFER,X)&&J&&Ae.drawBuffers(L,X),Ae.viewport(A),Ae.scissor(R),Ae.setScissorTest(I),he){let Te=Ee.get(L.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+W,Te.__webglTexture,Y)}else if(be){let Te=W;for(let Ge=0;Ge<L.textures.length;Ge++){let We=Ee.get(L.textures[Ge]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ge,We.__webglTexture,Y,Te)}}else if(L!==null&&Y!==0){let Te=Ee.get(L.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Te.__webglTexture,Y)}v=-1},this.readRenderTargetPixels=function(L,W,Y,J,X,he,be,Pe=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Ee.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&be!==void 0&&(Te=Te[be]),Te){Ae.bindFramebuffer(F.FRAMEBUFFER,Te);try{let Ge=L.textures[Pe],We=Ge.format,Be=Ge.type;if(!De.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=L.width-J&&Y>=0&&Y<=L.height-X&&(L.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Pe),F.readPixels(W,Y,J,X,Le.convert(We),Le.convert(Be),he))}finally{let Ge=E!==null?Ee.get(E).__webglFramebuffer:null;Ae.bindFramebuffer(F.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(L,W,Y,J,X,he,be,Pe=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Ee.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&be!==void 0&&(Te=Te[be]),Te)if(W>=0&&W<=L.width-J&&Y>=0&&Y<=L.height-X){Ae.bindFramebuffer(F.FRAMEBUFFER,Te);let Ge=L.textures[Pe],We=Ge.format,Be=Ge.type;if(!De.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,et),F.bufferData(F.PIXEL_PACK_BUFFER,he.byteLength,F.STREAM_READ),L.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Pe),F.readPixels(W,Y,J,X,Le.convert(We),Le.convert(Be),0);let vt=E!==null?Ee.get(E).__webglFramebuffer:null;Ae.bindFramebuffer(F.FRAMEBUFFER,vt);let Ut=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Gd(F,Ut,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,et),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,he),F.deleteBuffer(et),F.deleteSync(Ut),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,W=null,Y=0){let J=Math.pow(2,-Y),X=Math.floor(L.image.width*J),he=Math.floor(L.image.height*J),be=W!==null?W.x:0,Pe=W!==null?W.y:0;Xe.setTexture2D(L,0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,be,Pe,X,he),Ae.unbindTexture()};let L0=F.createFramebuffer(),P0=F.createFramebuffer();this.copyTextureToTexture=function(L,W,Y=null,J=null,X=0,he=null){he===null&&(X!==0?(Ls("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=X,X=0):he=0);let be,Pe,Te,Ge,We,Be,et,vt,Ut,St=L.isCompressedTexture?L.mipmaps[he]:L.image;if(Y!==null)be=Y.max.x-Y.min.x,Pe=Y.max.y-Y.min.y,Te=Y.isBox3?Y.max.z-Y.min.z:1,Ge=Y.min.x,We=Y.min.y,Be=Y.isBox3?Y.min.z:0;else{let zn=Math.pow(2,-X);be=Math.floor(St.width*zn),Pe=Math.floor(St.height*zn),L.isDataArrayTexture?Te=St.depth:L.isData3DTexture?Te=Math.floor(St.depth*zn):Te=1,Ge=0,We=0,Be=0}J!==null?(et=J.x,vt=J.y,Ut=J.z):(et=0,vt=0,Ut=0);let _t=Le.convert(W.format),ze=Le.convert(W.type),It;W.isData3DTexture?(Xe.setTexture3D(W,0),It=F.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Xe.setTexture2DArray(W,0),It=F.TEXTURE_2D_ARRAY):(Xe.setTexture2D(W,0),It=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,W.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,W.unpackAlignment);let lt=F.getParameter(F.UNPACK_ROW_LENGTH),An=F.getParameter(F.UNPACK_IMAGE_HEIGHT),hs=F.getParameter(F.UNPACK_SKIP_PIXELS),En=F.getParameter(F.UNPACK_SKIP_ROWS),co=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,St.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,St.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ge),F.pixelStorei(F.UNPACK_SKIP_ROWS,We),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Be);let kt=L.isDataArrayTexture||L.isData3DTexture,On=W.isDataArrayTexture||W.isData3DTexture;if(L.isDepthTexture){let zn=Ee.get(L),sn=Ee.get(W),vn=Ee.get(zn.__renderTarget),Lc=Ee.get(sn.__renderTarget);Ae.bindFramebuffer(F.READ_FRAMEBUFFER,vn.__webglFramebuffer),Ae.bindFramebuffer(F.DRAW_FRAMEBUFFER,Lc.__webglFramebuffer);for(let Lr=0;Lr<Te;Lr++)kt&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ee.get(L).__webglTexture,X,Be+Lr),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ee.get(W).__webglTexture,he,Ut+Lr)),F.blitFramebuffer(Ge,We,be,Pe,et,vt,be,Pe,F.DEPTH_BUFFER_BIT,F.NEAREST);Ae.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||L.isRenderTargetTexture||Ee.has(L)){let zn=Ee.get(L),sn=Ee.get(W);Ae.bindFramebuffer(F.READ_FRAMEBUFFER,L0),Ae.bindFramebuffer(F.DRAW_FRAMEBUFFER,P0);for(let vn=0;vn<Te;vn++)kt?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,zn.__webglTexture,X,Be+vn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,zn.__webglTexture,X),On?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,sn.__webglTexture,he,Ut+vn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,sn.__webglTexture,he),X!==0?F.blitFramebuffer(Ge,We,be,Pe,et,vt,be,Pe,F.COLOR_BUFFER_BIT,F.NEAREST):On?F.copyTexSubImage3D(It,he,et,vt,Ut+vn,Ge,We,be,Pe):F.copyTexSubImage2D(It,he,et,vt,Ge,We,be,Pe);Ae.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else On?L.isDataTexture||L.isData3DTexture?F.texSubImage3D(It,he,et,vt,Ut,be,Pe,Te,_t,ze,St.data):W.isCompressedArrayTexture?F.compressedTexSubImage3D(It,he,et,vt,Ut,be,Pe,Te,_t,St.data):F.texSubImage3D(It,he,et,vt,Ut,be,Pe,Te,_t,ze,St):L.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,he,et,vt,be,Pe,_t,ze,St.data):L.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,he,et,vt,St.width,St.height,_t,St.data):F.texSubImage2D(F.TEXTURE_2D,he,et,vt,be,Pe,_t,ze,St);F.pixelStorei(F.UNPACK_ROW_LENGTH,lt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,An),F.pixelStorei(F.UNPACK_SKIP_PIXELS,hs),F.pixelStorei(F.UNPACK_SKIP_ROWS,En),F.pixelStorei(F.UNPACK_SKIP_IMAGES,co),he===0&&W.generateMipmaps&&F.generateMipmap(It),Ae.unbindTexture()},this.initRenderTarget=function(L){Ee.get(L).__webglFramebuffer===void 0&&Xe.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Xe.setTextureCube(L,0):L.isData3DTexture?Xe.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Xe.setTexture2DArray(L,0):Xe.setTexture2D(L,0),Ae.unbindTexture()},this.resetState=function(){_=0,T=0,E=null,Ae.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}}});function Wo(n,e){let t=jr(n.length-2,Math.floor(e)),i=e-t,r=n[fn(0,t-1)],s=n[t],o=n[t+1],a=n[jr(n.length-1,t+2)];return s.map((c,l)=>{let u=(o[l]-r[l])*.42,h=(a[l]-c)*.42,d=o[l]-c;return c+i*(u+i*(3*d-2*u-h+i*(u+h-2*d)))})}function mh(){let n=[],e=[],t=[],i=(o,a,c,l)=>{n.push(o,a,c),e.push(l.r,l.g,l.b)};function r(o,a,c,l=!1){let u=n.length/3;a.forEach((d,m)=>{let y=u+m*o;for(let g=0;g<o;g++){if(c(d,g*qs/o,i),!m)continue;let p=y+g,f=y+(g+1)%o;l?t.push(p-o,p,f,f,f-o,p-o):t.push(p-o,f-o,f,f,p,p-o)}});let h=n.length/3-o;for(let d=1;d<o-1;d++)l?t.push(u,u+d,u+d+1,h,h+d+1,h+d):t.push(u,u+d+1,u+d,h,h+d,h+d+1)}function s(o,a,c,l){let u=new Lt;u.setAttribute("position",new tt(n,3)),u.setAttribute("color",new tt(e,3)),u.setIndex(t),u.translate(-c[0],-c[1],-c[2]),u.computeVertexNormals();let h=new it(u,l);return h.name=o,h.position.set(...c),a.add(h),h}return{sweep:r,mesh:s}}function nc(n,e){return Array.from({length:(n.length-1)*e+1},(t,i)=>i/e)}function Av(n,e,t){let i=[[-1.72,1.74,-1.72,1.7,.024,1.2],[-1.53,2.16,-1.55,1.27,.49,1.2],[-1.17,2.45,-1.25,1.1,.73,1.23],[-.74,2.61,-.81,1.03,.88,1.26],[-.27,2.58,-.36,1.07,.85,1.23],[.16,2.5,.29,1.02,.8,1.22],[.54,2.48,.87,.95,.84,1.21],[.87,2.5,1.48,1.01,.93,1.16],[1.05,2.62,2.05,1.26,.91,1.04],[1.09,2.79,2.45,1.71,.8,.95],[1.08,3.01,2.48,2.3,.68,.89],[1.04,3.32,2.2,2.84,.565,.84],[1.09,3.63,2.13,3.29,.505,.84],[1.24,3.86,2.19,3.67,.47,.84],[1.43,4.02,2.1,3.93,.35,.81],[1.79,4.12,1.84,4.12,.025,.79]],r=e?24:40,s=e?5:8,o=nc(i,e?2:3),a=[5.2,6.62,7.96,9.13,10.18,11.11,12.01,12.84];for(let l of a)o.push(l-.038,l,l+.075);o.sort((l,u)=>l-u);let c=mh();return c.sweep(r,o,(l,u,h)=>{let d=Math.round(u/qs*r),m=jr(d,r-d),y=Wo(i,l)[5],g=m<=s,p=(d>r/2?-1:1)*(g?m*y/s:y+.018+(Kr-y-.018)*(m-s-1)/(r/2-s-1)),f=Yi(p),w=hn(p),b=un((l-3)/4)*un((14-l)/2)*fn(0,f),[x,M,_,T,E]=Wo(i,l-.33*b),v=1,S=Go.clone().lerp(ph,.18+.2*fn(0,1-f)*.3);if(g){let R=a.reduce((B,z)=>jr(B,Zs(l-z)),1),I=un(1-R/.106)*(.22+.09*Zs(w));v-=I*.046,S.copy(wv).lerp(Sp,I+.1*w*w)}else S.lerp(dh,.17+.23*fn(0,f)),S.multiplyScalar(1-.14*Mp(-((l-5)**2)/9)*Zs(w));let A=.5+.5*f*v;h(x+(_-x)*A,M+(T-M)*A,E*w*v,S)},!0),c.mesh("Breast and neck",n,[0,1.94,0],t)}function bp(n,e,t,i,r){let s=t>0,o=e?1.703:-.415,a=e?2.048:1.89,c=(e?.754:.675)*t,l=e?s?1.264:1.613:s?-1.12:-.79,u=e?1.1:.936,h=(e?.969:.874)*t,d=e?s?1.494:1.91:s?-1.245:-.78,m=.327,y=(e?1.014:.963)*t,g=e?1:.92,p=(e?"Front":"Hind")+(s?" R ":" L "),f=i?1:2;function w(k,N){let D=mh();return D.sweep(i?12:18,nc(k,f),(G,U,O)=>{let[$,se,de,oe,Q,j=0]=Wo(k,G),pe=Yi(U),ae=hn(U),me=G/(k.length-1),Me=Go.clone().lerp(dh,.08+.12*Yi((me-.37)*Kr)),yt=N==="arm"?.08+.12*fn(0,-ae*t)+.35*un((me-.62)/.38):.08+.3*un(1-me*4)+.07*un((me-.74)*4);Me.lerp(ph,yt),O($+pe*fn(.003,oe),se+j*pe,de+ae*fn(.003,Q),Me)}),D}let b=w(e?[[o-.075,a+.432,c,.014,.014,0],[o-.051,a+.382,c,.21,.19,0],[o-.024,a+.29,c,.389,.349,0],[o-.008,a+.11,c,.485,.44,.024],[o,a-.11,c+t*.034,.527,.466,.044],[o+(l-o)*.247,a-.341,c+t*.081,.495,.42,.068],[o+(l-o)*.743,u+.316,h-t*.062,.397,.37,.071],[l+.016,u+.095,h,.404,.381,.038],[l,u-.061,h,.346,.353,0],[l,u-.22,h,.228,.244,0],[l,u-.299,h,.015,.015,0]]:[[o,a+.507,c,.013,.016,0],[o,a+.448,c,.29,.263,.035],[o,a+.295,c,.525,.407,.094],[o,a+.061,c,.64,.494,.15],[o-.069,a-.226,c+t*.083,.648,.528,.175],[o+(l-o)*.389,a-.52,c+t*.144,.619,.508,.158],[o+(l-o)*.594,u+.213,h+t*.048,.516,.452,.156],[l+.181,u+.042,h+t*.027,.408,.388,.104],[l+.108,u-.128,h+t*.011,.283,.284,.053],[l,u-.216,h,.013,.014,0]],"arm").mesh(p+"upper",n,[o,a,c],r),x=d-(e?.115:.089),M=w([[l,u+.32,h,.015,.013,0],[l,u+.264,h,.2*g,.2*g,0],[l,u+.156,h,.343*g,.333*g,0],[l,u-.005,h,.391*g,.391*g,0],[l+(x-l)*.265,u-.148,h+(y-h)*.32,.411*g,.407*g,0],[l+(x-l)*.706,m+.263,h+(y-h)*.712,.407*g,.395*g,0],[x,m+.091,y,.394*g,.409*g,0],[x,m-.044,y,.371*g,.372*g,0],[x,m-.162,y,.305*g,.322*g,0],[x,m-.216,y,.012,.012,0]],"shin").mesh(p+"shank",b,[l,u,h],r);M.position.sub(b.position);let _=mh(),T=[[-.052,.603,.015,.017],[-.049,.573,.241,.294],[-.011,.508,.418,.432],[.019,.407,.501,.508],[.051,.274,.558,.596],[.074,.151,.584,.631],[.074,.061,.556,.612],[.066,.013,.506,.553],[.064,.007,.13,.133]];_.sweep(i?24:44,nc(T,f),(k,N,D)=>{let[G,U,O,$]=Wo(T,k),se=hn(N),de=Yi(N),oe=Mp(-(((Zs(se)-.351)/.111)**2))*un(de*2)*un((k-1)*.71)*un((7.9-k)/2.4),Q=Go.clone().lerp(ph,.11+oe*.84+.39*un((k-5)/2));Q.lerp(dh,.09*(1-oe)),D(d+(G+O*de-.129*oe)*g,U*g*(1-.235*oe),y+$*se*g,Q)});let E=[[.004,.323,.01,.012],[.01,.294,.089,.086],[.022,.236,.148,.122],[.056,.163,.173,.139],[.112,.091,.165,.121],[.181,.034,.126,.076],[.237,.008,.076,.039],[.251,.005,.009,.007]];for(let k of[-1,0,1])_.sweep(i?8:12,nc(E,f),(N,D,G)=>{let[U,O,$,se]=Wo(E,N),de=k?1.075:1.211,oe=(U+$*Yi(D))*de,Q=Tv.clone().lerp(Sp,.06+.38*un(-Yi(D))+.17*un((N-4)/2));G(d+g*((k?.348:.484)+oe),O*g*de-52e-5,y+g*(k*(.377+.206*oe)+se*hn(D)*de),Q)});let v=_.mesh(p+"paw",M,[d,m,y],r);v.position.sub(new V(l,u,h)),v.rotation.order="ZYX",v.rotation.y=-(e?.311:.384)*t;let S=new V(0,1,0);for(let k of[b,M,v]){let{normal:N,position:D,color:G}=k.geometry.attributes,U=new V,O=new V,$=new V,se=new ie,de=k===b?[o,a,c]:k===M?[l,u,h]:[d,m,y];for(let oe=0;oe<D.count;oe++){U.fromBufferAttribute(D,oe),k===v&&U.applyAxisAngle(S,v.rotation.y);let Q=U.x+de[0],j=U.y+de[1],pe=U.z+de[2];O.fromBufferAttribute(N,oe),se.fromBufferAttribute(G,oe);let ae=un(1-fn(0,Zs(j-u)-.11)/.28),me=un(1-fn(0,Zs(j-m-.054)-.068)/.195);if(ae>0&&($.set(Q-l,e?-.061:-(Q-l)*.32,pe-h).normalize(),O.lerp($,ae*.983).normalize(),se.lerp(Go,ae*.93)),me>0&&G.getY(oe)<.4){let Me=me*un((.496-(Q-d))/.29);$.set(Q-x,.065+fn(0,Q-x-.14)*.55,pe-y).normalize(),k===v&&$.applyAxisAngle(S,-v.rotation.y),O.lerp($,Me*.99).normalize(),se.lerp(Go,Me*.934)}N.setXYZ(oe,O.x,O.y,O.z),G.setXYZ(oe,se.r,se.g,se.b)}}let A=fh(l-o,u-a),R=fh(d-l,m-u),I=tc(u-a,l-o),B=tc(m-u,d-l);function z(k,N,D){let G=(D+(s?0:.5)+(e?0:.5))*qs,U=hn(G),O=0,$=0,se=0,de=0;k==="walk"?(O=-.307*Yi(G),$=.241*fn(0,U)**1.6,se=-.23*fn(0,U)**2*Yi(G),de=.027*hn(G*2)):k==="flight"?(O=e?-.34:-.46,$=(e?.55:.49)+.068*hn(G),se=-.53+.092*U):k==="strike"?(de=-.109*hn(Kr*D)**2,e&&s&&($=.23*hn(Kr*D)**4,O=.204*hn(Kr*D)**4)):de=(e?.021:.009)*hn(N*qs/3);let oe=d+O-o,Q=A+R-.006;b.position.y=jr(a+de,m+$+Math.sqrt(fn(.01,Q*Q-oe*oe)));let j=m+$-b.position.y,pe=fh(oe,j),ae=tc(j,oe)-Mv(fn(-1,jr(1,(A**2+pe**2-R**2)/(2*A*pe)))),me=tc(j-A*hn(ae),oe-A*Yi(ae));b.rotation.z=ae-I,M.rotation.z=me-B-b.rotation.z,v.rotation.z=se-(me-B)}return z}function wp(n,e){let t=new Qt({vertexColors:!0,roughness:.61,side:pt}),i=Av(n,e,t),r=[-1,1].flatMap(o=>[bp(n,!0,o,e,t),bp(n,!1,o,e,t)]),s=new Zt;return s.name="Neck joint",s.position.set(1.69,3.55-1.94,0),i.add(s),{anchor:s,pose(o,a,c){let l=hn(a*qs/3),u=o==="strike"?hn(Kr*c)**2:0,h=o==="idle"?l:0;i.scale.set(1+.003*h,1+.01*h-.013*u,1+.016*h),i.position.y=1.94-.057*u+(o==="walk"?.027*hn(c*qs*2):0);for(let d of r)d(o,a,c)}}}var hn,Yi,Kr,jr,fn,Zs,Mp,fh,tc,Mv,qs,Sv,un,Go,dh,ph,wv,Sp,Tv,Tp=Ye(()=>{kn();({sin:hn,cos:Yi,PI:Kr,min:jr,max:fn,abs:Zs,exp:Mp,hypot:fh,atan2:tc,acos:Mv}=Math),qs=Kr*2,Sv=n=>fn(0,jr(1,n)),un=n=>(n=Sv(n),n*n*(3-2*n)),Go=new ie(14434352),dh=new ie(15882547),ph=new ie(11413296),wv=new ie(16764551),Sp=new ie(14583614),Tv=new ie(16770220)});function Cv(n){let e=[],t=[],i=[],r=(g,p)=>{let f=e.length/3;return e.push(g.x-Ys[0],g.y-Ys[1],g.z-Ys[2]),t.push(p.r,p.g,p.b),f};function s(g,p,f,w){i.push(g,p,f,g,f,w)}function o(g,p,f,w=!1){let b=new V(0,0,1),x=0;for(let M=0;M<g.length;M++){let _=(g[M+1]||g[M]).clone().sub(g[M-1]||g[M]).normalize(),T=new V().crossVectors(b,_).normalize();b.crossVectors(_,T).normalize();let E=p[M],v=e.length/3;for(let S=0;S<f;S++){let A=2*Qs*S/f,R=T.clone().multiplyScalar(vh(A)).addScaledVector(b,Ci(A)),I=g[M].clone().addScaledVector(R,E),B=Math.max(0,R.y*.78+R.z*.62),z=Ei.red.clone().lerp(Ei.rim,w?.04:Math.max(0,.33-R.y*.46));if(z.lerp(Ei.sun,hi(B,2)*.49),w&&z.lerp(Ei.accent,.58*hi(M/(g.length-1),1.25)),r(I,z),M){let k=(S+1)%f;s(x+S,x+k,v+k,v+S)}}if(!M||M===g.length-1){let S=r(g[M],Ei.red);for(let A=0;A<f;A++){let R=v+A,I=v+(A+1)%f;M?i.push(S,R,I):i.push(S,I,R)}}x=v}}function a(g,p,f,w,b){let x=n?11:20,M=b===2?n?4:7:n?9:15,_=[];for(let v of[1,-1]){let S=[];for(let A=0;A<=x;A++){let R=[],I=.052+.948*(A/x),B=g(I),z=p(I);for(let k=0;k<=M;k++){let N=k/M,D=4*N*(1-N),G=f*D*I*I*I,U=B.clone().lerp(z,N);U.y+=G,U.z+=w*D*I*(1.36-I)+v*(.006+.016*D*Ci(Qs*I));let O=b===0?1:b===1?.93:.56,$=(1-hi(1-N,6)*.78)*(1-hi(N,7)*.56),se=O*$,de=Ei.rim.clone().lerp(Ei.rose,.23+.76*se);if(de.lerp(Ei.glow,Math.min(1,se*hi(I,1.12)*1.4)),de.lerp(Ei.haze,Math.min(1,O*hi(I,4))*.92),de.lerp(Ei.gold,O*hi(I,19)*.9),de.multiplyScalar(1+.82*O*hi(I,1.42)+.3*D*I),v<0&&de.multiplyScalar(.91),R.push(r(U,de)),A&&k){let oe=S[A-1];v===1?s(oe[k-1],R[k-1],R[k],oe[k]):s(oe[k-1],oe[k],R[k],R[k-1])}}S.push(R)}_.push(S)}let[T,E]=_;for(let v=0;v<M;v++)s(T[x][v+1],T[x][v],E[x][v],E[x][v+1]),s(T[0][v],T[0][v+1],E[0][v+1],E[0][v]);for(let v=0;v<x;v++)s(T[v+1][0],T[v][0],E[v][0],E[v+1][0]),s(T[v][M],T[v+1][M],E[v+1][M],E[v][M])}a(gh,xh,.403,.26,0),a(xh,Ap,.297,.228,1),a(Ap,yh,.052,.144,2);let c=n?12:21,l=[],u=[];for(let g=c;g>=1;g--){let p=g/c,f=.88*p+.12;l.push(yh(f)),u.push(.139+.066*f*f)}let h=new Us(yh(.12),qn([.699,3.674,1.016]),qn([.645,3.597,1.033]),gh(.118)),d=n?8:14;for(let g=0;g<=d;g++)l.push(h.getPoint(g/d)),u.push(.139-.009*g/d+.004*Ci(Qs*g/d));for(let g=1;g<=c;g++){let p=.118+.882*g/c;l.push(gh(p)),u.push(.008+.137*hi(1-p,.77))}o(l,u,n?9:16);let m=Array.from({length:c+1},(g,p)=>p/c);o(m.map(xh),m.map(g=>.01+.05*hi(1-g,.8)),n?6:10,!0);let y=new Lt;return y.setAttribute("position",new tt(e,3)),y.setAttribute("color",new tt(t,3)),y.setIndex(i),y.computeVertexNormals(),y}function Ep(n,e=!1){let t=Cv(e),i=new Qt({vertexColors:!0,side:pt,roughness:.57}),r=[1,-1].map(o=>{let a=o>0?t:t.clone().scale(1,1,-1);if(o<0){let l=a.index.array;for(let u=0;u<l.length;u+=3){let h=l[u];l[u]=l[u+1],l[u+1]=h}}let c=new it(a,i);return c.name=o>0?"Right wing":"Left wing",c.position.set(Ys[0],Ys[1],o*Ys[2]),n.add(c),c});function s(o,a,c){let l=2*Qs*c,u=0,h=0,d=0;if(o==="flight")u=.82+.09*vh(l),h=.155+.655*Ci(l-.3),d=-.17+.1*vh(l+.38);else if(o==="strike"){let m=hi(Ci(Qs*c),2);u=.54*m,h=m*(.18+.34*Ci(l-2.4)),d=-.11*m}else if(o==="walk")u=.042+.026*Ci(2*l),h=.066*Ci(2*l-.3),d=.035*Ci(2*l);else{let m=Ci(a*2*Qs/3);u=.028*m,h=.041*m,d=-.022*m}r.forEach((m,y)=>{let g=y?-1:1;m.rotation.set(g*h,g*u,d,"XYZ")})}return{pose:s}}var Qs,Ci,vh,hi,qn,_h,Ys,ic,gh,xh,Ap,Ev,yh,Ei,Cp=Ye(()=>{kn();({PI:Qs,sin:Ci,cos:vh,pow:hi}=Math),qn=n=>new V(...n),_h=(n,e,t,i)=>{let r=new Us(qn(n),qn(e),qn(t),qn(i));return s=>r.getPoint(s)},Ys=[1.08,2.24,.68],ic=[.65,3.58,1.02],gh=_h(ic,[-.13,3.62,1.19],[-1.55,2.9,1.44],[-1.71,1.925,1.32]),xh=_h(ic,[.13,3.2,1.26],[-.38,2.39,1.39],[-.47,1.76,1.27]),Ap=_h(ic,[.46,3.14,1.02],[.34,2.4,1.04],[.69,2,.92]),Ev=new Vt([qn(ic),qn([.527,3.25,1.025]),qn([.535,2.89,1]),qn([.622,2.73,.96]),qn([1.075,2.45,.795]),qn([1.236,2.085,.476])],!1,"catmullrom",.4),yh=n=>Ev.getPoint(n),Ei={red:new ie("#bd2e33"),sun:new ie("#f45d36"),rim:new ie("#851e2e"),rose:new ie("#db482b"),accent:new ie("#f57436"),glow:new ie("#ffb23e"),haze:new ie("#ffcc66"),gold:new ie("#ffdf86")}});function bh(n,e){let t=vr(n.length-2,Math.floor(e)),i=e-t;return n[t].map((r,s)=>{let o=n[Ri(0,t-1)][s],a=n[t+1][s],c=n[vr(n.length-1,t+2)][s];return r+i*.5*(a-o+i*(2*o-5*r+4*a-c+i*(3*(r-a)+c-o)))})}function Mh(n,e,t,i,r){let s=new Lt,o=[],a=[],c=[];for(let u=0;u<=e;u++)for(let h=0;h<t;h++){let[d,m]=r(u/e,h);if(o.push(d.x,d.y,d.z),a.push(m.r,m.g,m.b),u){let y=(u-1)*t+h,g=(u-1)*t+(h+1)%t;c.push(y,g,y+t,g,g+t,y+t)}}for(let u of[0,e*t]){let h=o.length/3,d=new V,m=new V;for(let y=0;y<t;y++){d.add(new V().fromArray(o,(u+y)*3)),m.add(new V().fromArray(a,(u+y)*3));let g=u+y,p=u+(y+1)%t;u?c.push(h,g,p):c.push(h,p,g)}o.push(...d.divideScalar(t).toArray()),a.push(...m.divideScalar(t).toArray())}s.setAttribute("position",new tt(o,3)),s.setAttribute("color",new tt(a,3)),s.setIndex(c),s.computeVertexNormals();let l=new it(s,i);return l.name=n,l}function Lp(n,e=!1){let t=new Qt({vertexColors:!0,roughness:.63,side:pt}),i=new ci({vertexColors:!0,side:pt,toneMapped:!1}),r=new Ft;r.name="Tail swivel",r.position.set(-1.21,1.68,0),n.add(r);let s=e?16:26,o=e?5:8,a=new Vt(Sh.map(x=>new V(x[0],x[1],x[2])),!1,"catmullrom",.5),c=Mh("Tapered tail",e?24:44,s,t,(x,M)=>{let _=a.getTangent(x),T=a.getPoint(x).sub(r.position),E=new V(-_.y*fi((x-.228)/.133),_.x,0).normalize(),v=_.clone().cross(E).normalize(),[,,,S,A,R]=bh(Sh,x*(Sh.length-1)),I=Ri(.04,R),B=e?.063:.029,z=M<=o,k=z?-I+2*I*M/o:I+B+(2*yr-2*(I+B))*(M-o-1)/(s-o-2);T.addScaledVector(E,Xo(k)*S).addScaledVector(v,bn(k)*A);let N=z?Qn(16764551).lerp(Qn(15898450),fi(x*.9)):Qn(14434352).lerp(Qn(11543345),fi((x-.38)*2.8));return z||(N.lerp(Qn(16535594),fi((x-.775)*5)),N.multiplyScalar(1-.16*Ri(0,-Xo(k))*fi(1-x*2))),z&&x>.72&&N.lerp(Qn(12396072),fi((x-.72)*8)),[T,N]});r.add(c);let l=new Ft;l.name="Wick",l.position.set(-2.488,2.806,.272).sub(r.position),r.add(l);let u=new Ft;u.name="Living ember",l.add(u);let h=new Zt;h.name="Ember centre",h.position.y=.897,u.add(h);let d=e?15:26,m=e?[0,3,4,6,7,8,9,10,11,12,15]:[0,5,6,9,10,13,16,17,20,21,26],y=[16744996,16734992,16753438,16765507,16774787,16777130,16772708,16763191,16758309,16747284,16735254].map(Qn),g=Mh("Flame",e?25:45,d*2,i,(x,M)=>{let[_,T,E,v,S,A,R,I,B]=bh(Rp,x*(Rp.length-1)),z=Ri(.3,E-T),k=me=>Rv(1-2*fi((me-T)/z)),N=M<=d?1:-1,D=M<=d?M:2*d-M,G=Ri(.18,vr(yr-.7,k(v))),U=vr(yr-.18,Ri(G+.48,k(S))),O=vr(U-.21,Ri(G+.104,k(A))),$=Ri(O+.11,vr(U-.1,k(R))),se=[0,G-.045,G,O-.04,O,(O+$)/2,$,$+.04,U,U+.04,yr],de=m.findIndex((me,Me)=>Me>0&&me>=D),oe=(D-m[de-1])/(m[de]-m[de-1]),Q=se[de-1]+oe*(se[de]-se[de-1]),j=y[de-1].clone().lerp(y[de],oe),pe=fi(1-vr(Q,yr-Q)/.44)**2;return j.lerp(Qn(16761143),pe*fi((161-_)/50)*.66),j.lerp(Qn(16271380),fi((_-114)/50)),j.lerp(Qn(16756780),.41*fi((_-133)/30)*pe),[new V((T+z*(1-Xo(Q))*.5)/100,_/100,(B+N*bn(Q)*Ri(.2,I))/100),j]});u.add(g);function p(x,M,_,T){let E=new Ft;E.position.set(_,T,0),u.add(E);let v=e?9:14,S=new Vt(M.map(R=>new V(R[0],R[1],R[2])),!1,"catmullrom",.5),A=Mh(x,e?10:16,v,i,(R,I)=>{let B=S.getTangent(R),z=S.getPoint(R).multiplyScalar(.01).sub(E.position),k=new V(-B.y,B.x,0).normalize(),N=B.clone().cross(k).normalize(),D=2*yr*I/v,G=bh(M,R*(M.length-1))[3]/100;z.addScaledVector(k,Xo(D)*G).addScaledVector(N,bn(D)*G*.84);let U=Qn(16738580).lerp(Qn(16748819),.5-.45*Xo(D));return[z,U]});return E.add(A),E}let f=p("Split flame",[[-11,84,-7,20],[-10,105,-8,17],[-19,116,-9,10],[-33,119,-10,6],[-42,114,-10,3],[-45,106,-10,.2]],-.05,.88),w=p("Ember curl",[[17,32,2,16],[37,28,4,13],[48,35,5,7],[52,40,5,3],[50,48,4,.2]],.2,.32);function b(x,M,_){let T=_*2*yr,E=x==="walk",v=x==="flight",A=x==="strike"?bn(_*yr)**2:0,R=(E?.195:v?.118:.102)*bn(T);r.rotation.set(.056*bn(T),R,-.05*bn(T)+(v?.112:0)+.094*A),l.rotation.set(-.074*bn(T),.598+.147*bn(T*2),-.081*bn(T*2)+.06*A);let I=.058*bn(T*3)+.021*bn(T*5);u.scale.set(1-I*.65+A*.12,1+I+A*.14,1+I*.4),f.rotation.z=.126*bn(T*3),w.rotation.z=.111*bn(T*2)}return b("idle",0,0),{pose:b,fire:h}}var bn,Xo,yr,Ri,vr,Rv,fi,Qn,Sh,Rp,Pp=Ye(()=>{kn();({sin:bn,cos:Xo,PI:yr,max:Ri,min:vr,acos:Rv}=Math),fi=n=>vr(1,Ri(0,n)),Qn=n=>new ie(n);Sh=[[-.68,1.84,0,.69,.78,1.27],[-.99,1.8,0,.74,.838,1.25],[-1.25,1.698,0,.682,.754,1.205],[-1.73,1.4,0,.465,.566,1.152],[-2.13,1.304,.062,.397,.448,1.108],[-2.49,1.369,.152,.394,.413,1.02],[-2.79,1.592,.193,.354,.359,.962],[-2.973,1.938,.209,.302,.312,.86],[-3.029,2.253,.216,.231,.251,.648],[-2.99,2.459,.23,.184,.199,.455],[-2.886,2.635,.26,.145,.156,.268],[-2.689,2.819,.303,.115,.121,.102],[-2.467,2.953,.392,.072,.078,.042],[-2.347,3.135,.489,.005,.005,.042]],Rp=[[2,-12,-11,-11.9,-11.3,-11.7,-11.4,.5,-3],[10,-12,15,-3,11,0,5,10,-2],[19,-14,36,-6,24,3,14,18,-3],[31,-20,49,1,29,8,22,26,-1],[44,-45,45,-13,25,-1,23,32,-4],[59,-53,42,-29,17,-8,16,39,-8],[69,-54,62,-33,26,-13,17,43,-9],[83,-50,81,-32,59,-12,30,47,-9],[99,-37,93,-26,72,-3,60,47,-5],[111,-21,95,-16,73,24,62,43,1],[120,12,93,17,69,37,55,39,6],[128,26,90,29,62,44,53,35,9],[141,21,83,29,51,43,46,30,11],[153,5,71,15,35,29,31,25,12],[164,-2,53,5,18,11,13,20,13],[175,-1,26,3,8,5,6,12,12],[187,7,15,9,12,10,11,5,9],[197,20,21,20.2,20.7,20.4,20.5,.5,6]]});function Fp(n,e){let t=0;for(;t<n.length-2&&e>n[t+1][0];)t++;let i=n[Ii(0,t-1)],r=n[t],s=n[t+1],o=n[Np(n.length-1,t+2)],a=s[0]-r[0],c=Pi((e-r[0])/a),l=1-c;return r.map((u,h)=>u*l*l*(1+2*c)+s[h]*c*c*(3-2*c)+a*c*l*(l*(s[h]-i[h])/(s[0]-i[0])-c*(o[h]-u)/(o[0]-r[0])))}function Js(n,e,t,i=!1,r=!1){let s=[],o=[],a=[],c=Zo(t);function l(d,m,y,g=1,p=!1){let f=s.length/3,w=p?d:d+1;for(let b=0;b<=m;b++)for(let x=0;x<w;x++){let[M,_]=y(x/d,b/m);if(s.push(...M.sub(c).toArray()),o.push(..._.toArray()),b<m&&x<d){let T=f+b*w+x,E=f+b*w+(x+1)%w;g>0?a.push(T,E,T+w,E,E+w,T+w):a.push(T,T+w,E,E,T+w,E+w)}}}function u(d,m,y,g=14,p=16,f=1,w=!1){let b=new Vt(d.map(([S,A,R])=>new V(S,A,R*f)),!1,"catmullrom",.45),x=new Vt(d.map(([,,,S,A])=>new V(S,A??S,0)),!1,"catmullrom",.45),M=new V(0,0,1),_=new V,T,E,v;l(g,p,(S,A)=>{S||(T=b.getTangent(A),E=b.getPoint(A),v=x.getPoint(A),_.crossVectors(M,T).normalize(),M.crossVectors(T,_).normalize());let R=w?1-.018*es(Ii(0,Li((A+.03)*dn*9)),12):1,I=E.clone().addScaledVector(_,Ii(5e-4,v.x)*Li(S*dn*2)*R).addScaledVector(M,Ii(5e-4,v.y)*Mn(S*dn*2)*R),B=di(m).lerp(di(y),A).multiplyScalar(R<.99?.88:1);return[I,B]},1,!0)}function h(){let d=new Lt;d.setAttribute("position",new tt(s,3)),d.setAttribute("color",new tt(o,3)),d.setIndex(a),d.computeVertexNormals();let m=i?new ci({vertexColors:!0,side:pt}):new Qt({vertexColors:!0,side:pt,roughness:r?.26:.64}),y=new it(d,m);return y.name=e,n.add(y),y}return{sweep:u,sheet:l,finish:h}}function Dp(n,e){let[,t,i,r]=Fp(Bp,n),s=Pi(2*(e-i)/(t-i)-1,-1,1);return r*es(Ii(0,1-es(Up(s),2.4)),1/2.4)}function Op(n,e=!1){let t=new Ft;t.name="Head",n.add(t);let i=[1.69,3.55,0],r=[1.91,3.685,0],s=Js(t,"Crown and muzzle",i),o=new Ft;o.name="Jaw",t.add(o),o.position.copy(Zo(r).sub(Zo(i)));let a=Js(o,"Chin",r),c=Js(t,"Mouth and teeth",i),l=Js(t,"Crests and horns",i),u=f=>e?Math.ceil(f*.61):f;function h(f,w,b,x,M){f.sheet(u(36),u(52),(_,T)=>{let E=_r(w[0][0],w.at(-1)[0],(1-Li(T*dn))*.5),[,v,S,A]=Fp(w,E),R=2*dn*_,I=_r(S,v,.5+kp(Mn(R),2/2.4)*.5),B=A*kp(Li(R),2/2.4),z=di(b).lerp(di(x),.5+.5*Mn(R));if(M){let k=Math.exp(-(((E-2.48)*4.5)**2+((I-4.066)*5.6)**2));z.multiplyScalar(1-.44*k)}return[new V(E,I,B),z]},-1,!0)}h(s,Bp,"c73323","ef4a2b",!0),h(a,Lv,"ffcf8c","ffe2a8",!1),h(c,[[1.92,3.75,3.73,.32],[2.15,3.785,3.625,.585],[2.44,3.711,3.49,.482],[2.76,3.641,3.385,.353],[2.945,3.61,3.322,.255],[3.067,3.566,3.39,.104],[3.095,3.489,3.489,1e-5]],"8c3027","300f1c",!1);for(let f of Ip){let w=(b,x,M,_,T=12,E=14,v=!1)=>b.sweep(x,M,_,u(T),u(E),f,v);w(l,[[1.898,4.27,.36,.264],[1.76,4.42,.51,.248],[1.55,4.51,.648,.195],[1.28,4.575,.793,.142],[1.068,4.759,.875,.096],[.977,4.967,.862,.024],[.976,4.995,.857,0]],"e5944b","fff2b9",19,42,!0),w(l,[[1.948,4.243,.343,.167],[1.69,4.203,.485,.252,.203],[1.384,4.231,.634,.166,.148],[1.031,4.109,.819,.02,.019],[1,4.101,.83,0]],"b8202b","f24a27"),w(l,[[2.062,4.077,.483,.171],[1.829,4.047,.61,.199,.15],[1.56,4.112,.731,.137,.1],[1.388,4.2,.844,0]],"bf2424","ff6732"),w(l,[[1.9,3.964,.399,.197],[1.66,3.907,.518,.203,.17],[1.41,3.766,.617,.133,.102],[1.267,3.544,.739,0]],"ae1724","e54425"),w(l,[[1.737,3.904,.363,.193],[1.556,3.703,.459,.172,.153],[1.506,3.477,.513,.081,.11],[1.54,3.3,.548,0]],"9e1c26","e94422"),w(l,[[2.18,4.301,.08,.084],[1.901,4.516,.171,.172,.164],[1.639,4.716,.247,.092,.095],[1.36,4.789,.285,0]],"b62224","a7202d"),w(l,[[2.695,4.042,.376,.006],[2.616,4.149,.465,.086,.082],[2.454,4.29,.568,.101,.117],[2.202,4.401,.623,.092,.073],[2.002,4.383,.662,.012]],"f47219","ffb135",16,20),w(l,[[2.51,4.267,.548,.047],[2.32,4.412,.551,.082],[2.064,4.544,.569,.001]],"f67218","fc9320"),w(c,[[2.647,3.666,.412,.046],[2.65,3.585,.423,.048],[2.68,3.486,.423,.002]],"ffdb8c","fff7cd",10,7),s.sheet(u(22),u(5),(b,x)=>{let M=3.041+.062*x*Li(2*b*dn),_=3.746-.048*x*Li(2*b*dn)+.032*x*Mn(2*b*dn);return[new V(M,_,f*(Dp(M,_)+.008)),di("481621").lerp(di("9d3022"),x*x)]},f,!0)}l.sweep([[2.44,4.283,0,.02],[2.31,4.421,0,.152,.21],[2.08,4.603,0,.149,.177],[1.929,4.739,0,.092],[1.756,4.854,0,0]],"ca3026","b8232c",u(14),u(14)),s.finish(),a.finish(),l.finish(),c.finish();let m=Js(o,"Tongue",r);h(m,[[1.855,3.71,3.69,.01],[2.22,3.788,3.51,.518],[2.53,3.624,3.459,.487],[2.737,3.538,3.386,.39],[2.98,3.422,3.35,.251],[3.033,3.372,3.368,.001]],"631d1b","b7332d",!1),m.finish();let y=[];for(let f of Ip){let T=function(E,v,S,A,R,I,B){x.sheet(u(R>=5?13:25),u(R>=5?4:10),(z,k)=>{let N=(z-.5)*dn,D=E+S*Mn(N),[G,U]=M(D),O=_r(G,U,.056),$=_r(G,U,.856),se=A*Ii(.001,Li(N)),de=_r(Pi(v-se,O,$),Pi(v+se,O,$),k);return[_(D,de,R),di(I).lerp(di(B),Pi(.5+.5*(de-v)/A))]},f)},w=new Ft;w.name=f>0?"Left eyelid":"Right eyelid";let b=[2.45,4.08,.58*f];w.position.copy(Zo(b).sub(Zo(i))),t.add(w),y.push(w);let x=Js(w,"Amber iris "+f,b,!0),M=E=>{let v=Pi((E-2.156)/.541),S=es(Ii(1e-5,Mn(dn*v)),.658),A=4.213-.218*v;return[A-.218*S,A+.132*S]},_=(E,v,S)=>{let[A,R]=M(E),I=Pi((v-A)/(R-A)),B=.046*es(Ii(0,Mn(dn*(E-2.156)/.541)),.64)*Mn(dn*I);return new V(E,v,f*(Dp(E,v)+.009+B+S*.0046))};for(let E of[0,1])x.sheet(u(30),u(8),(v,S)=>{let A=2.156+.541*_r(.078*E,1-.041*E,v),[R,I]=M(A),B=_r(R,I,_r(.044*E,1-.134*E,S));return[_(A,B,E),E?di("fff8cd").lerp(di("efb878"),S**3):di("3e1014")]},f);T(2.494,4.039,.16,.196,2,"7c2c0a","4d1607"),T(2.494,4.039,.144,.177,3,"ffc434","a33a07"),T(2.505,4.065,.087,.129,4,"461304","210d0a"),T(2.483,4.109,.024,.029,5,"fffbe3","ffffff"),T(2.557,3.976,.012,.013,5,"ffdd76","ffea98"),x.finish()}t.traverse(f=>{if(!(f instanceof it))return;let w=f.geometry.attributes.position;for(let b=0;b<w.count;b++){let x=w.getX(b),M=x+(f.parent===o?r[0]:f.parent===t?i[0]:2.45);w.setX(b,x-.145*Pi((M-2.699)/.51))}f.geometry.computeVertexNormals()});let g=new Zt;g.name="Breath socket",g.position.set(3.022-i[0],3.403-i[1],0),t.add(g);function p(f,w,b){let x=dn*2*b,M=Mn(x),_=f==="flight",T=f==="walk",E=f==="strike",v=E?Mn(dn*Pi(b/.46))**2:0,S=E?Mn(dn*Pi((b-.24)/.73))**2:0;t.rotation.set(0,-.206+.175*S+(T?.041*Mn(x):_?.017*Mn(x):.028*M),.027*M+(T?.051*Mn(2*x):0)+(_?.069*Li(x):0)+.18*v-.07*S,"YXZ"),o.rotation.z=-.006*(1-Li(x))-.278*S-.023*v,g.position.y=3.403-i[1]-.095*S;let A=f==="idle"?es(Ii(0,Li(x-4.72)),130):0;for(let R of y)R.scale.y=1-.99*A}return{pose:p,mouth:g}}var Li,Mn,dn,Up,Ii,Np,es,aw,di,Pi,_r,Zo,Ip,Bp,Lv,kp,zp=Ye(()=>{kn();({cos:Li,sin:Mn,PI:dn,abs:Up,max:Ii,min:Np,pow:es,sqrt:aw}=Math),di=n=>new ie("#"+n),Pi=(n,e=0,t=1)=>Np(t,Ii(e,n)),_r=(n,e,t)=>n+(e-n)*t,Zo=n=>new V(...n),Ip=[1,-1];Bp=[[1.17,4.016,4.009,.003],[1.27,4.3,3.75,.3],[1.53,4.52,3.49,.562],[1.81,4.64,3.47,.68],[2.06,4.67,3.57,.729],[2.29,4.6,3.624,.706],[2.49,4.46,3.548,.638],[2.66,4.2,3.493,.54],[2.765,3.978,3.47,.481],[2.92,3.935,3.445,.457],[3.085,3.864,3.441,.363],[3.168,3.78,3.493,.237],[3.205,3.635,3.635,1e-5]],Lv=[[1.55,3.667,3.648,.01],[1.73,3.91,3.45,.543],[1.96,3.88,3.364,.694],[2.16,3.836,3.336,.712],[2.4,3.674,3.281,.643],[2.74,3.504,3.208,.495],[2.96,3.416,3.206,.354],[3.06,3.401,3.233,.227],[3.113,3.328,3.328,1e-5]],kp=(n,e)=>Math.sign(n)*es(Up(n),e)});function Vp(n=!1){let e=new Ft;e.name="Embertail";let t=wp(e,n),i=Ep(e,n),r=Lp(e,n),s=new Ft;s.name="Neck",e.add(s);let o=Op(s,n);function a(c,l,u){t.pose(c,l,u),t.anchor.parent.updateMatrix(),s.position.copy(t.anchor.position).applyMatrix4(t.anchor.parent.matrix),s.rotation.set(0,0,0),o.pose(c,l,u),i.pose(c,l,u),r.pose(c,l,u)}return a("idle",0,0),{root:e,pose:a,mouth:o.mouth,fire:r.fire}}var Hp=Ye(()=>{kn();Tp();Cp();Pp();zp()});function nt(n,e,t,i,r,s){let[o,a,c,l,u,h,d,m,y]=s.split(" ").map(g=>"#"+g);wh[n]=Object.freeze({element:e,secondary:r===e?void 0:r,tip:i,wing:t,mark:r,main:o,shadow:a,light:c,belly:l,horn:u,accent:h,glow:d,ink:m,membrane:y})}function Wp(n){if(!Object.hasOwn(Gp,n))throw new RangeError("Unknown species");return Gp[n]}var wh,Gp,Xp=Ye(()=>{fs();wh={};nt("ember","fire","fire","fire","fire","dc4030 9d2330 fb6d39 ffd291 ffe3a5 ff9224 fff17b 8a1d2e ffa43b");nt("nightveil","dark","dark","dark","dark","383c50 181c31 535a6c 799abe b4eaff 4fc5fa 94faff 101228 33446d");nt("voltclaw","volt","volt","volt","volt","ffbf19 dd740e ffee50 fff0a2 383451 ffef3d fffdbb 19152e ffe33f");nt("ashdrift","smoke","smoke","smoke","smoke","897f94 4d435d bcb0c5 ebdccd d2c2c4 f2c3ab fff4df 3e334b b7a2bb");nt("cinderwing","fire","smoke","smoke","smoke","c85130 832833 ff8d3e ffc085 473549 ff9732 ffda87 46293a 92616d");nt("duskfire","fire","dark","fire","dark","722039 2e1830 c9393b e58e68 efb493 ff6232 ffd074 231731 481d3a");nt("wraith","smoke","smoke","dark","dark","574780 30254f 8e79ae c4c5ea e5d7ff b58df8 78fcf1 261e4a 635999");nt("sunburst","fire","fire","volt","volt","ef6824 b33318 ff9e20 ffe9a3 743d30 ffc821 fff894 853025 ffac26");nt("tempest","smoke","volt","smoke","volt","4b638e 29305b 8ea7bc efdfbc fcf0a7 ffd144 fff8ac 272543 929bc7");nt("nightbolt","dark","dark","volt","volt","33234f 211339 6747a0 9381cc e8e3ff bb77ff ffec8c 160e2f 58309e");nt("brook","smoke","water","water","smoke","27bccc 126487 62faf0 fdebc4 fff2c9 25f3e3 9bfffc 14508a 54efed");nt("fern","fire","leaf","leaf","smoke","88ac30 416220 bde748 ffde91 b18550 eadc4b f7ff9c 395c21 aed32e");nt("brine","volt","water","volt","volt","3988ad 1e497d 72e5ef f1dca0 404273 fbd16b fff0ab 152b5d 44bfc6");nt("briar","dark","leaf","stone","dark","326853 162a36 4b9979 acbfa0 e8b684 e18083 ffade8 2d1b41 6b2673");nt("umbra","dark","dark","dark","volt","251447 130c2c 572d76 8c638f c6a0ff fc56ba ffe5ab 140c33 9b307a");nt("kite","volt","volt","volt","volt","7543c1 43218a ad6dee f9da9d ffee9f eaff7f fff8bf 3a1d6f b588e4");nt("cinder","fire","stone","stone","fire","b95f39 622a28 df8851 f2b166 f5b95a edb051 ffef99 492332 b07034");nt("opal","smoke","water","ice","dark","637ed2 2c448c 78bcfb c3f1f8 fbe8ff c89ae7 fffbf9 2d3983 d5bbf4");nt("thicket","fire","leaf","stone","smoke","4d8444 234837 79bb51 e4e7a8 b7794e edbd58 f7eb94 533429 91b738");nt("aurora","volt","water","ice","smoke","654ac9 302178 9e8dfe dfcaff 95efff 62ffad e7ff8c 37267a e965d7");nt("star","fire","fire","fire","fire","e66331 aa3024 fda330 ffeaae fff5bb e8bd43 fffebb c74223 fcda50");nt("sunroot","fire","leaf","petal","fire","78a22e 525722 b3d33f f8df99 d0882f ff8334 fff86a 782a19 ffad25");nt("skytide","smoke","water","smoke","volt","5482c8 284a9d 86bbff ddeaff f3eeff ffc148 ffed91 3d346e 9bdcfb");nt("jade","smoke","leaf","water","smoke","119675 0f455d 3ae4a9 e0ffbf 9af5d4 85ffb5 f6ffcb 124d51 8df590");nt("puff","smoke","smoke","water","smoke","60c7ca 247389 8fe8ec fcf6d4 8c94ea f5afd7 fdeeff 3c6ea5 b7eefa");nt("sprig","fire","leaf","water","dark","5fbb8d 236847 8ae655 e8f0ae c7ee86 48d7cd d3fef9 23654a 8aee95");nt("flint","fire","stone","stone","dark","634647 3c252b 87605a e49d60 e3c490 ff6426 ffd657 281a27 cf4422");nt("ribbon","volt","smoke","fire","volt","d04d93 782356 f784be fde6a1 fdf183 fedd37 fffba5 702879 f87072");nt("coral","smoke","petal","water","fire","317cc3 253470 5bbee9 f8d6c0 ffaf90 ff836d ffe4bc 3b4173 f37d92");nt("acorn","fire","stone","leaf","smoke","985a31 553123 c28941 f3d684 f3c65d 99c54c eeff83 52271e b57631");nt("candle","fire","petal","fire","smoke","ef9233 ab431d f9c755 fff6be fff5ce ffda44 fff88c 6c3618 d45f23");nt("squall","volt","stone","volt","volt","4e5aa2 182a4c 839be1 e8c788 e9bd69 ffdf44 fdf4a8 2c2148 b78346");nt("glacier","smoke","ice","ice","dark","6babd0 355692 b6f5ff deffff f0edff 40d7ef fcffff 395b9e 99efff");nt("orchid","smoke","petal","petal","smoke","33a78f 1c5766 69edb1 f8fbc1 fcc0f4 f383cb ffdfd6 76377e f389bd");nt("comet","fire","stone","fire","volt","c6344c 7e1731 fd6d41 fcc584 f5d378 f58423 fff17b 501931 ea5738");nt("eclipse","dark","volt","dark","dark","40408b 251849 6d59bd c0acf4 efc559 fbd160 fcfabc 1a1446 9470de");Gp=Object.freeze(Object.fromEntries(ir.map(n=>{if(!wh[n])throw new Error("Missing visual recipe for "+n);let{tier:e,name:t,role:i}=ct[n];return[n,Object.freeze({...wh[n],id:n,name:t,tier:e,role:i})]})))});function Iv(n,e,t){let i=n.geometry;for(let r=0;r<t;r++){let y=function(g,p){let f=pi(g,p)*s.count+Ji(g,p);if(m.has(f))return m.get(f);let w=c.length/3,b=new V;for(let x=0;x<3;x++)c.push((c[g*3+x]+c[p*3+x])*.5),b.setComponent(x,(l[g*3+x]+l[p*3+x])*.5),u.push((u[g*3+x]+u[p*3+x])*.5);return l.push(...b.normalize().toArray()),m.set(f,w),w},{position:s,normal:o,color:a}=i.attributes,c=Array.from(s.array),l=Array.from(o.array),u=Array.from(a.array),h=i.index.array,d=[],m=new Map;for(let g=0;g<h.length;g+=3){let p=h[g],f=h[g+1],w=h[g+2];if([p,f,w].some(b=>e*c[3*b+2]>.21&&pn(c[3*b]+.186)<.52&&pn(c[3*b+1]+.198)<.44)){let b=y(p,f),x=y(f,w),M=y(w,p);d.push(p,b,M,b,f,x,M,x,w,b,x,M)}else d.push(p,f,w)}i.setIndex(d);for(let[g,p]of[["position",c],["normal",l],["color",u]])i.setAttribute(g,new tt(p,3))}}function rc(n,e,t){let i=n.geometry,r=i.attributes,s=i.index.array,o=[],a=[],c=[],l=[],u=[],h=({p:y,n:g,c:p},f)=>(o.push(...y.toArray()),a.push(...g.toArray()),c.push(...(f?t:p).toArray()),c.length/3-1);for(let y=0;y<r.position.count;y++){let g=new V().fromBufferAttribute(r.position,y),p={p:g,n:new V().fromBufferAttribute(r.normal,y),c:new ie().fromBufferAttribute(r.color,y),d:e(y,g)};u.push(p),h(p,p.d>=0)}let d=new Map;function m(y,g){let p=pi(y,g)*u.length+Ji(y,g);if(!d.has(p)){let f=u[y],w=u[g],b=f.d/(f.d-w.d),x={p:f.p.clone().lerp(w.p,b),n:f.n.clone().lerp(w.n,b).normalize(),c:f.c.clone().lerp(w.c,b),d:0};d.set(p,[h(x,!1),h(x,!0)])}return d.get(p)}for(let y=0;y<s.length;y+=3){let g=[[],[]];for(let p=0;p<3;p++){let f=s[y+p],w=s[y+(p+1)%3],b=+(u[f].d>=0);if(g[b].push(f),b!==+(u[w].d>=0)){let x=m(f,w);g[0].push(x[0]),g[1].push(x[1])}}for(let p of g)for(let f=2;f<p.length;f++)l.push(p[0],p[f-1],p[f])}i.setAttribute("position",new tt(o,3)),i.setAttribute("normal",new tt(a,3)),i.setAttribute("color",new tt(c,3)),i.setIndex(l)}function qp(n,e,t){let{root:i}=n,r=en(e.main),s=en(e.shadow),o=en(e.light),a=en(e.belly),c=en(e.horn),l=en(e.accent),u=en(e.glow),h=en(e.ink),d=e.id==="voltclaw",m=e.secondary==="volt"||d,y=e.element==="dark",g=e.element==="smoke",p=new ie,f=M=>M<.72?s.clone().lerp(r,br((M-.36)/.36)):r.clone().lerp(o,br((M-.72)/.29)),w=d?h:e.id==="duskfire"?en("#ff7345"):y?en("#60d2ff"):m?l:s;if(e.id!=="ember"&&i.traverse(M=>{if(!(M instanceof it))return;let _=M.name,T=M.geometry,E=T.attributes.color;if(/wing|flame|mouth|tongue|wisp|ember curl/i.test(_))return;let v=_==="Crests and horns",S=_.startsWith("Amber iris"),A=_.endsWith("paw"),R=_==="Tapered tail";for(let I=0;I<E.count;I++){p.fromBufferAttribute(E,I);let{r:B,g:z,b:k}=p,N;if(S){if(B>.96&&k>.43)continue;B>.75&&z>.35&&k>.13?N=en("#eaf7ff"):z<.04&&B<.2?N=en("#0d1025"):B<.27?N=h:N=(d?en("#eb6107"):l).clone().lerp(d?en("#ffe781"):u,br(z*1.5))}else if(_==="Chin")N=a.clone().lerp(en("#fff3e1"),.14);else if(v&&k>.057)N=c.clone().lerp(d?h:s,.65*br(1.16-z*1.35));else if(v&&z>.145)N=(d?h:l).clone().lerp(d?s:u,br(z*1.8-.25)*.37);else if(_==="Crown and muzzle"&&B<.32)N=h;else if(A&&z>.21)N=(d?h:c).clone().multiplyScalar(.72+.36*z);else if(!v&&(z>.205||R&&I%(t?16:26)<=(t?5:8)))N=a.clone().multiplyScalar(.52+.76*pi(1,z/.68)),R&&z<.24&&N.lerp(s,br(1-z*3.2));else if(N=f(B),v&&N.lerp(h,.11),R&&N.lerp(s,.42*br((I/E.count-.52)*2.6)),_.endsWith("shank")||A){let D=A?1:br(.6-T.attributes.position.getY(I)*1.3);d?N.lerp(h,D*D):(y||g)&&N.lerp(s,.56*D)}E.setXYZ(I,N.r,N.g,N.b)}if(R){let I=t?16:26,B=t?5:8,z=t?24:44;rc(M,(k,N)=>{let D=Math.floor(k/I)/z,G=k%I,U=pn(2*(G-B-1)/(I-B-2)-1);if(G<=B||D>.825||D<.218)return-.06;let O=D-.081*U*U;return m?Ji(...[.262,.421,.581,.731].map(($,se)=>.059-.008*se-.031*U-pn(O-$))):y||e.id==="duskfire"?Ji(...[.383,.558].map($=>.024-.023*U-pn(O-$))):.055-.033*U-pn(D-.625+.069*Zp(U*Pv*1.6))},w)}_==="Breast and neck"&&(m||y||e.id==="duskfire")&&rc(M,(I,B)=>{let z=B.x,k=B.y+1.94,N=pn(B.z),D=Ji(...[-.98,-.42,.12,.64].map(O=>.17-pn(z-O-.31*N)-.13*N));if(k<1.5)return-.2;let G=pi(D,k-1.88,1.06-z),U=pi(1.73-z,.147-pn(k-3.29+.42*(z-1.1)),.162-.2*(z-1.1));return Ji(G,U)},w)}),e.tier>=1){let M=i.getObjectByName("Tapered tail");rc(M,(_,T)=>pi(-T.x-1.04,.117-pn(T.y-.303+.32*(T.x+1.75))),u)}if(e.id==="ember"&&e.tier===0&&e.mark==="fire")return;let b={fire:"#ffae46",dark:"#67ddff",volt:"#ffe13b",smoke:"#ded3ed"}[e.mark],x=(d||e.id==="sunburst")&&e.mark==="volt"?h:en(b).lerp(e.tier>=2?u:r,e.tier>=2?.18:.14);i.traverse(M=>{if(!(M instanceof it)||!M.name.includes("Hind")||!M.name.endsWith("upper"))return;let _=M.name.includes(" R ")?1:-1;Iv(M,_,2),rc(M,(T,E)=>{let v=E.x+.186,S=E.y+.198,A=v-.46*S,R=E.z*_-.198,I=(z,k,N)=>pi(k-pn(A-z)-.21*pn(S),N-pn(S)),B=I(0,.144,.34);return e.mark==="fire"&&(B=Ji(I(-.04,.136,.32),I(.21,.081,.19))),e.mark==="dark"&&(B=pi(.297-Math.hypot(v,S),Math.hypot(v-.136,S-.115)-.236)),e.mark==="smoke"&&(B=pi(.315-pn(v),.119-pn(S+.105*Zp(9*v)))),e.mark==="volt"&&(B=Ji(I(-.165,.122,.36),I(.19,.104,.28))),pi(B,R)},x)})}var pi,Ji,Zp,pn,Pv,br,en,Qp=Ye(()=>{kn();({min:pi,max:Ji,sin:Zp,abs:pn,PI:Pv}=Math),br=n=>Ji(0,pi(1,n)),en=n=>new ie(n)});function kv(n,e,t){if(e===2)return 0;let i=(r,s,o)=>sc(0,Yp((t-r)/(s-r),(o-t)/(o-s)));return n==="dark"?e?.159*i(.32,.45,.54):.25*i(.18,.33,.43)+.108*i(.46,.54,.64):n==="volt"?(e?.233:.289)*i(0,.45,.53):n==="smoke"?(.12-.018*e)*mi(Yn(2*Jn*t),2)*(.6+t*.42)+.032*Yn(Jn*2*t):n==="water"?.13*mi(Yn(2*Jn*t),2)*(1-.38*t):n==="leaf"?.095*mi(Yn(Jn*t),3)*t:n==="ice"?(e?.13:.18)*(i(0,.26,.47)+i(.47,.75,1)):n==="petal"?.088*mi(Yn(Jn*t),14):0}function Jp(n,e,t){if(e.id==="ember"&&e.wing==="fire")return;let{wing:i,tier:r}=e,s=new ie(e.ink),o=new ie(e.glow),a=new ie(e.shadow),c=new ie(e.membrane),l=new ie(e.light),u=new ie(e.accent),h=t?11:20,d=t?[9,9,4]:[15,15,7],[m,y,g]=Dv[i],p=new ie,f=new V,w=new V;for(let b of["Right wing","Left wing"]){let M=n.root.getObjectByName(b).geometry,_=M.getAttribute("position"),T=M.getAttribute("color"),E=0;for(let[v,S]of d.entries())for(let A of[!0,!1]){for(let R=0;R<=S;R++){let I=R/S,B=4*I*(1-I),z=sc(0,kv(i,v,I)),k=(1-.8*mi(1-I,5))*(1-.77*mi(I,5)),N=v===2?0:m-(v===1&&i==="petal"?.104:0);for(let D=h;D>=0;D--){let G=E+D*(S+1)+R,U=D/h,O=D*(1-U*z),$=Math.floor(O),se=E+$*(S+1)+R;if(f.fromBufferAttribute(_,se),$<h&&f.lerp(w.fromBufferAttribute(_,se+S+1),O-$),v===0&&i==="volt"&&(f.x-=.338*z*U*U),v===0&&i==="ice"&&(f.x-=.195*z*U*U),f.y-=B*N*mi(O/h,3),v<2&&(i==="leaf"&&(f.y+=.14*Yn(2*Jn*I)*U*U*U,f.z+=Math.sign(f.z)*.074*B*U*U),i==="stone"&&(f.y+=.11*U*U*(sc(0,4*Th(I-.5)-1)-1)),i==="ice"&&(f.y-=.119*U*U*sc(0,1-4*Th(I-.47)))),_.setXYZ(G,f.x,f.y,f.z),p.copy(s).lerp(c,(.26+.74*k)*(.34+.66*U)),v<2){if(i==="volt")p.lerp(u,.48*k*mi(U,1.5)),p.multiplyScalar(1+.56*k*U),p.lerp(s,Mr(.72,.795,U));else{if(p.lerp(u,y*k*mi(U,2.8)),i==="leaf"){let de=1-Mr(0,.111,Th(I-.56+.295*U));p.lerp(o,de*(.2+.43*U))}i==="ice"&&p.lerp(o,.39*Mr(.42,.46,I)),i==="stone"&&(p.multiplyScalar(I<.48?.86:1.18),p.lerp(s,.82*Mr(.68,.76,U)),p.lerp(u,.45*Mr(.8,.92,U))),p.lerp(o,mi(U,g)*(i==="stone"?.26:.97)),p.multiplyScalar(1+.36*k*U)}A||p.multiplyScalar(.9)}else p.multiplyScalar(.76);T.setXYZ(G,p.r,p.g,p.b)}}E+=(h+1)*(S+1)}for(let v=E;v<_.count;v++){let S=Mr(.23,.84,T.getX(v));if(p.copy(s).lerp(a,(.16+.76*S)*(i==="volt"?.074:1)),p.lerp(l,mi(S,3)*(i==="volt"?.04:.36)),r>=3){let A=Mr(.84,1.4,_.getY(v));p.lerp(o,A*A*S*(r===4?.88:.53))}T.setXYZ(v,p.r,p.g,p.b)}for(let v=0;v<_.count;v++){let S=_.getX(v),A=_.getY(v),R=Mr(1.16,2.9,-S);i==="volt"&&_.setXY(v,S-.055*R,A+.42*R-.18*Yn(Jn*R)),i==="dark"&&_.setXY(v,S-.035*R,A+.102*R),i==="smoke"&&_.setXY(v,S+.046*R,A+.21*R+.13*Yn(Jn*R)),i==="water"&&_.setXY(v,S-.105*R,A+.173*R-.038*Yn(2*Jn*R)),i==="leaf"&&_.setXY(v,S+.026*R,A+.172*R+.155*Yn(Jn*R)),i==="petal"&&_.setXY(v,S+.184*R,A+.505*R+.14*Yn(Jn*R)),i==="stone"&&_.setXY(v,S+.211*R,A+.399*R+.132*Yp(R*2,2-R*2)),i==="ice"&&_.setXY(v,S-.065*R,A+.39*R-.105*Yn(Jn*R))}M.computeVertexNormals(),M.computeBoundingSphere(),_.needsUpdate=T.needsUpdate=!0}}var Yn,Jn,sc,Yp,mi,Th,Mr,Dv,$p=Ye(()=>{kn();({sin:Yn,PI:Jn,max:sc,min:Yp,pow:mi,abs:Th}=Math),Mr=(n,e,t)=>Gu.smoothstep(t,n,e);Dv={fire:[0,.8,12],smoke:[.146,.42,12],dark:[.095,.24,12],volt:[.265,0,0],water:[.015,.65,7],leaf:[.443,.52,16],stone:[.375,.16,15],ice:[.39,.37,6],petal:[.642,.44,5]}});function Kp(n,e,t,i,r,s){let o=[],a=[],c=[];for(let h=0;h<=e;h++){let[d,m,y]=r(h);for(let g=0;g<t;g++){let p=Eh(2*qo*g/t),f=$n(2*qo*g/t),w=d.clone().addScaledVector(m,p).addScaledVector(y,f);if(o.push(...w.toArray()),a.push(...s(h/e,p,f).toArray()),h<e){let b=h*t+g,x=h*t+(g+1)%t;c.push(b,b+t,x,x,b+t,x+t)}}if(h===0||h===e){let g=(e+1)*t+(h?1:0);for(let p=0;p<t;p++){let f=h*t+p,w=h*t+(p+1)%t;h?c.push(g,w,f):c.push(g,f,w)}}}for(let h of[0,e])o.push(...r(h)[0].toArray()),a.push(...s(h/e,0,0).toArray());let l=new Lt;l.setAttribute("position",new tt(o,3)),l.setAttribute("color",new tt(a,3)),l.setIndex(c),l.computeVertexNormals();let u=new it(l,i);return u.name=n,u}function oc(n,e,t,i,r,s=!1){let o=new Vt(e.map(([l,u,h])=>$s(l,u,h))),a=new Vt(e.map(([,,,l,u])=>$s(l,u,0)),!1,"catmullrom",.35),c=(e.length-1)*(t?2:4);return Kp(n,c,t?12:24,i,l=>{let u=l/c,h=o.getTangent(u),d=a.getPoint(u),m=$s(h.y,-h.x,0).normalize(),y=m.clone().cross(h).normalize(),g=s?.033*Dn((u-.1)*7)*Dn((.76-u)*7)*(1-Eh(54*u-1)):0;return d.x+=g,d.y+=g*.63,[o.getPoint(u).addScaledVector(m,g),m.multiplyScalar(Ah(.002,d.x)),y.multiplyScalar(Ah(.002,d.y))]},r)}function Fv(n,e){let t=new ie(2179991).lerp(new ie(n.shadow),.2),i=new ie(3727103).lerp(new ie(n.glow),.52);n.element==="smoke"&&(t.lerp(new ie(n.shadow),.85),i.lerp(new ie(n.accent),.78));let r=new ie(16056319),s=jp(),o=(u,h)=>{let d=Dn(1-Math.abs(h+.11*$n(8*u))**1.8);return t.clone().lerp(i,Dn(d*1.85)).lerp(r,Dn((d-.64)*4)*$n(qo*u)).lerp(i,.45*Dn((u-.69)*4))},a=oc("Ghost light",[[-.1,.02,.025,.025,.022],[.035,.21,.105,.21,.21],[.26,.44,.08,.31,.3],[.4,.72,.02,.308,.377],[.37,.97,-.09,.25,.31],[.168,1.21,-.136,.199,.233],[.065,1.472,-.079,.141,.173],[.14,1.726,.048,.092,.113],[.31,1.881,.099,.047,.05],[.51,1.969,.1,.003,.003]],e,s,o),c=oc("Ghost ribbon",[[0,.23,.088,.096,.09],[-.235,.404,.035,.157,.159],[-.41,.677,-.035,.129,.12],[-.394,.892,-.079,.099,.131],[-.294,1.085,-.082,.065,.077],[-.248,1.305,-.087,.04,.048],[-.359,1.536,-.126,.003,.003]],e,s,o),l=oc("Ghost curl",[[.26,.582,.014,.109,.091],[.534,.738,.044,.138,.153],[.753,.937,.085,.075,.09],[.822,1.128,.112,.044,.051],[.808,1.274,.117,.003,.003]],e,s,o);return a.add(c,l),a}function Bv(n,e){let t=new ie(4602207).lerp(new ie(n.shadow),.52),i=new ie(14671861).lerp(new ie(n.glow),.23),r=new ie(9866154).lerp(new ie(n.light),.38),s=new ie(n.accent);return oc("Billowing smoke",[[-.11,.024,.01,.04,.032],[.019,.2,.136,.204,.227],[.279,.405,.13,.183,.203],[.478,.718,.07,.209,.25],[.576,1.119,-.06,.254,.286],[.417,1.457,-.154,.257,.31],[.09,1.593,-.168,.243,.308],[-.228,1.536,-.108,.207,.245],[-.443,1.337,.018,.147,.214],[-.464,1.038,.17,.125,.179],[-.298,.839,.213,.114,.132],[-.064,.86,.191,.083,.092],[.043,1.04,.135,.051,.057],[.004,1.169,.086,.029,.037],[-.117,1.242,.068,.003,.003]],e,new Qt({vertexColors:!0,side:pt,roughness:.84}),(o,a)=>t.clone().lerp(r,Dn(.15+o+.36*a)).lerp(i,Dn(1.49*a-.45)*Dn(5*o)).lerp(s,.85*Dn(1-o*3.6)),!0)}function Ov(n,e){let t=[[-.145,.041,-.089,.023,.043,.031],[-.213,.342,.245,.188,.106,.197],[-.057,.715,.882,1.245,-.035,.251],[-.59,.648,.213,1.145,.03,.244],[.025,1.305,.464,1.515,.149,.196],[.692,2.016,.7,2.019,.092,.003]],i=new ie(14970880).lerp(new ie(n.ink),.33),r=new ie(16759296).lerp(new ie(n.accent),.17);n.element==="dark"&&(i.lerp(new ie(n.shadow),.86),r.lerp(new ie(n.accent),.94));let s=new ie(16776148),o=new ie(16776620).lerp(new ie(n.glow),.21);return Kp("Thunderbolt",t.length-1,e?16:32,jp(),a=>{let[c,l,u,h,d,m]=t[a];return[$s((c+u)*.5,(l+h)*.5,d),$s((u-c)*.5,(h-l)*.5,0),$s(0,0,m)]},(a,c,l)=>i.clone().lerp(r,Dn(l*l*2.7)).lerp(o,Dn((l*l-.55)*5)).lerp(s,.42*Dn(a*3-2)))}function em(n,e,t){if(e.tip==="fire")return()=>{};let i=n.fire.parent;for(let o of[...i.children])o!==n.fire&&i.remove(o);let r=e.tip==="dark"?Fv(e,t):e.tip==="volt"?Ov(e,t):Bv(e,t);i.add(r);function s(o,a,c){let l=2*qo*c,u=o==="strike"?$n(qo*c)**2:0,h=e.tip==="volt",d=e.tip==="dark",m=h?.042*Nv($n(3*l),8):d?.043*$n(2*l):.048*$n(l);i.scale.set(1-m*.56+u*.07,1+m+u*.092,1+m),r.rotation.set(.043*Eh(l),.068*$n(l),h?.019*$n(l*4):.06*$n(l)),d&&(r.children[0].rotation.z=.095*$n(2*l),r.children[1].rotation.z=.052*$n(3*l))}return s("idle",0,0),s}var qo,$n,Eh,Ah,Uv,Nv,Dn,$s,jp,tm=Ye(()=>{kn();({PI:qo,sin:$n,cos:Eh,max:Ah,min:Uv,pow:Nv}=Math),Dn=n=>Uv(1,Ah(0,n)),$s=(n,e,t)=>new V(n,e,t);jp=()=>new ci({vertexColors:!0,side:pt,toneMapped:!1})});function Vv(n,e,t,i,r,s){let o=i==="stone"||i==="ice",a=i==="leaf",c=(e.length-1)*(o?1:t?2:4),l=o?6:t?12:20,u=new Vt(e.map(([f,w,b])=>Ch(f,w,b))),h=new Vt(e.map(([,,,f,w])=>Ch(f,w,0)),!1,"catmullrom",.34),d=[],m=[],y=[];for(let f=0;f<=c;f++){let w=f/c,b=u.getPoint(w),x=u.getTangent(w),M=Ch(x.y,-x.x,0).normalize(),_=M.clone().cross(x).normalize(),T=h.getPoint(w);for(let E=0;E<l;E++){let v=cc*2*E/l+(o?.36:0),S=o?ac(v):nm(ac(v))*Ki(ac(v))**1.35,A=nm(Sr(v))*Math.sqrt(lc(0,1-S*S)),R=a?1-.56*Ki(S)+.15*tn(1-Ki(S)*8):1,I=b.clone().addScaledVector(M,S*lc(.002,T.x)).addScaledVector(_,A*lc(.002,T.y)*R);d.push(...I.toArray()),m.push(...r(w,S,A).toArray());let B=f*l+E,z=f*l+(E+1)%l;f<c&&y.push(B,B+l,z,z,B+l,z+l),f===0&&y.push((c+1)*l,B,z),f===c&&y.push((c+1)*l+1,z,B)}}for(let f of[0,1])d.push(...u.getPoint(f).toArray()),m.push(...r(f,0,0).toArray());let g=new Lt;g.setAttribute("position",new tt(d,3)),g.setAttribute("color",new tt(m,3)),g.setIndex(y),g.computeVertexNormals();let p=new it(g,s);return p.name=n,p}function Hv(n,e,t){let i=new Ft;i.name="Fin cluster";let r=n==="stone",s=n==="ice",o=n==="water",a=new Qt({vertexColors:!0,flatShading:r||s,roughness:r?.69:s?.26:.48,side:pt}),c=$i(e.shadow),l=$i(e.light),u=$i(e.main),h=$i(e.glow),d=$i(e.accent),m=$i("#fffcef");function y(g,p,f){i.add(Vv(g,p,t,n,f,a))}if(r||s){let g=c.clone().lerp(u,.22),p=s?$i("#54f1ff").lerp(h,.21):l.clone().lerp(d,.25),f=(w,b,x)=>{let M=s?tn((w-.36)*1.85):.42*w+.18;return g.clone().lerp(u,tn(w*3)).lerp(p,M).lerp(s?m:d,tn((w-.69)*4)*.75).multiplyScalar(s?1.24+.53*Ki(x)-.32*b:.78+.24*Ki(x)+.14*b)};if(s){y("Glacier peak",[[-.1,.056,.07,.074,.074],[.039,.343,.09,.218,.224],[.116,.827,.012,.277,.298],[.163,1.48,-.075,.197,.216],[.26,2.06,-.135,.004,.005]],f);for(let w of[-1,1]){let b=w>0?.17:0;y("Frost shard "+w,[[.01,.232,.073,.078,.071],[.084+w*.16,.49,.113,.181,.19],[.12+w*.5,.987+b,.128,.168,.19],[.12+w*.78,1.415+b,.053,.003,.003]],f)}y("Frost heart",[[.035,.273,.13,.1,.1],[.091,.592,.31,.19,.166],[.103,.835,.381,.126,.12],[.119,1.17,.512,.004,.004]],f)}else{y("Stone maul",[[-.117,.043,.028,.052,.057],[.024,.228,.125,.212,.207],[.113,.525,.104,.416,.391],[.145,.956,.008,.66,.517],[.169,1.336,-.046,.496,.444],[.095,1.607,-.052,.245,.214]],f);for(let w of[-1,1]){let b=w>0?.14:0;y("Basalt tooth "+w,[[.124,.422,.041,.111,.094],[.122+w*.393,.635,.085,.275,.273],[.122+w*.543,.96+b,.132,.358,.349],[.117+w*.53,1.285+b,.108,.246,.225]],f)}}}else if(o){let g=$i("#89ffff").lerp(h,.26),p=u.clone().lerp($i("#05afdd"),.57),f=(w,b,x)=>c.clone().lerp(p,tn((w-.03)*2.3)).lerp(g,tn(w*.44+.28*Ki(x)+.18*b)).lerp(m,.67*tn((Ki(b)-.83)*6)*tn(w*3)).multiplyScalar(1.16+.76*w);y("Wave crest",[[-.11,.043,.04,.048,.051],[.084,.247,.111,.197,.214],[.39,.54,.113,.244,.201],[.55,.975,.068,.263,.2],[.52,1.417,-.065,.21,.135],[.66,1.745,-.136,.129,.087],[.913,1.963,-.171,.003,.003]],f),y("Wave trough",[[.029,.157,.09,.093,.077],[-.266,.39,.114,.161,.152],[-.536,.648,.076,.197,.17],[-.679,.938,-.018,.134,.107],[-.673,1.191,-.091,.004,.004]],f),y("Wave fold",[[.066,.176,.134,.065,.063],[.176,.502,.297,.166,.122],[.082,.867,.329,.204,.145],[-.148,1.23,.301,.16,.131],[-.225,1.613,.204,.003,.003]],f)}else if(n==="leaf"){let g=l.clone().lerp(d,.3),p=g.clone().lerp(m,.46),f=(w,b)=>{let x=tn(1-Ki(b)*8),M=tn(1-Ki(4*(w-.17*b*b)-Math.round(4*(w-.17*b*b)))*7);return c.clone().lerp(u,tn(.22+w*1.32)).lerp(g,tn(.91*w+.24*b)).lerp(p,(x*.78+M*.29*(1-x))*Sr(cc*w)).multiplyScalar(1.18)};y("Spring leaf",[[-.11,.051,.031,.063,.056],[.056,.26,.119,.183,.208],[.208,.694,.02,.35,.23],[.304,1.107,-.102,.417,.267],[.391,1.486,-.141,.266,.17],[.471,1.796,-.135,.104,.078],[.573,1.948,-.095,.003,.003]],f),y("Left leaf",[[.004,.195,.071,.068,.064],[-.22,.439,.114,.23,.156],[-.479,.735,.122,.258,.153],[-.643,1.05,.029,.131,.091],[-.765,1.322,-.041,.003,.003]],f),y("Low leaf",[[.031,.192,.135,.09,.089],[.29,.408,.308,.186,.132],[.602,.568,.355,.212,.14],[.891,.745,.305,.092,.073],[1.068,.896,.182,.003,.003]],f)}else{let g=u.clone().lerp(d,.95),p=d.clone().lerp(h,.56),f=(w,b)=>c.clone().lerp(g,tn(2*w)).lerp(p,tn(.67*w+.18*b)).lerp(m,tn(5*(w-.78))*.83);y("Heart bud",[[-.107,.044,.041,.062,.065],[.025,.238,.118,.171,.206],[.106,.621,.063,.33,.3],[.149,1.09,.012,.36,.346],[.193,1.515,-.038,.244,.274],[.17,1.798,-.075,.006,.006]],(w,b)=>f(w,b,0).lerp(h,tn(w-.39)*.96));for(let w of[-1,1])y("High petal "+w,[[.026,.227,.088,.133,.123],[.1+w*.245,.595,.071,.285,.267],[.131+w*.44,.946,.026,.256,.291],[.141+w*.552,1.241,.02,.132,.132],[.101+w*.786,1.477,-.069,.005,.005]],f),y("Open petal "+w,[[.051,.277,.153,.036,.042],[.104+w*.17,.521,.299,.179,.161],[.11+w*.44,.619,.448,.184,.152],[.107+w*.728,.67,.461,.105,.089],[.128+w*.938,.738,.325,.004,.004]],f)}return i}function im(n,e,t){let i=n.fire.parent;for(let a of[...i.children])a!==n.fire&&i.remove(a);let r=e.tip,s=Hv(r,e,t);i.add(s);function o(a,c,l){let u=l*2*cc,h=a==="strike"?Sr(l*cc)**2:0,d=r==="stone"||r==="ice";i.scale.set(1,1,1),s.rotation.set(.031*Sr(2*u),.043*Sr(u),d?.055*Sr(u)+h*.094:.069*Sr(u)),d||s.children.forEach((m,y)=>{let g=y%2?-1:1;m.rotation.z=(y?g:0)*(.072*Sr(2*u+y*.63)-.106*h),m.rotation.x=.047*ac(u+y)})}return o("idle",0,0),o}var cc,ac,Sr,Ki,lc,zv,nm,tn,Ch,$i,rm=Ye(()=>{kn();({PI:cc,cos:ac,sin:Sr,abs:Ki,max:lc,min:zv,sign:nm}=Math),tn=n=>zv(1,lc(0,n)),Ch=(n,e,t)=>new V(n,e,t),$i=n=>new ie(n)});function um(n,e,t){let i=[],r=[],s=[];function o(c,l,u,h,d){let m=i.length/3;for(let y=0;y<=u;y++)for(let g=0;g<l;g++){let[p,f]=h(y,g*2*Gv/l);if(i.push(p.x-e[0],p.y-e[1],c*p.z-e[2]),r.push(f.r,f.g,f.b),!y)continue;let w=m+y*l+g,b=m+y*l+(g+1)%l;c>0?s.push(w-l,b-l,b,b,w,w-l):s.push(w-l,w,b,b,b-l,w-l)}if(d){let y=m+(d==="end"?l*u:0);for(let g=1;g<l-1;g++)d==="end"==c>0?s.push(y,y+g,y+g+1):s.push(y,y+g+1,y+g)}}function a(c){let l=new Lt;l.setAttribute("position",new tt(i,3)),l.setAttribute("color",new tt(r,3)),l.setIndex(s),l.computeVertexNormals();let u=new it(l,t);u.name=c,n.add(u)}return{loft:o,finish:a}}function fm(n,e,t){let i=e.tier;if(i===0)return cm;let r=n.root,s=r.getObjectByName("Head"),o=new Qt({vertexColors:!0,roughness:.38,metalness:.1,side:pt}),a=um(s,[1.69,3.55,0],o),c=i===4,l=!c&&(e.element==="smoke"||e.element==="dark"),u=E=>new ie(E),h=u(l?"#94c6de":c?"#ffba35":"#e48e47"),d=u(l?"#efffff":c?"#fff1a1":"#ffe5a7"),m=u(l?"#324868":c?"#9f4110":"#7d341b"),y=u(e.ink),g=u(e.shadow),p=u(e.glow),f=Kn(g,y,e.element==="volt"?.95:.35).multiplyScalar(.57),w=t?10:16,b=[[-.154,.192,m],[-.133,.255,m],[-.109,.263,d],[-.086,.253,h],[.096,.219,h],[.118,.222,d],[.143,.199,m],[.155,.154,m]],x=jn(-.843,.279,.46).normalize(),M=jn(0,0,1).cross(x).normalize(),_=x.clone().cross(M);for(let E of[-1,1])a.loft(E,w,b.length-1,(v,S)=>{let[A,R,I]=b[v],B=i===1&&(v===3||v===4)?u(e.horn).g<.1?p:f:I;return[jn(1.543,4.51,.651).addScaledVector(x,A).addScaledVector(M,R*mn(S)).addScaledVector(_,R*ts(S)),uc(B,.81-.19*mn(S))]});function T(E,v,S){let A=am(v.map(([G,U,O])=>jn(G,U,O))),R=am(v.map(([,,,G,U])=>jn(G,U??G,0))),I=t?8:14,B=(v.length-1)*(t?2:4),z=jn(0,0,1),k=jn(0,0,0),N,D;a.loft(E,I,B,(G,U)=>{let O=G/B;if(!U){let $=A.getTangent(O);k.crossVectors(z,$).normalize(),z.crossVectors($,k).normalize(),D=A.getPoint(O),N=R.getPoint(O)}return[D.clone().addScaledVector(k,ei(.001,N.x)*mn(U)).addScaledVector(z,ei(.001,N.y)*ts(U)),S(O,U)]},"end")}if(i>=2){let E=u(e.horn),v=Kn(g,u(e.main),.47),S=Kn(u(e.accent),p,.26),A=c?[[2.335,4.397,0,.17,.26],[2.248,4.621,0,.256,.272],...lm[e.element].crest]:[[2.284,4.366,0,.192,.212],[2.139,4.611,0,.215,.205],[1.936,4.914,0,.185,.167],[1.634,5.087,0,.119,.088],[1.455,5.335,0,.002,.002]];T(1,A,(R,I)=>{let B=mn(I),z=c?Kn(h,d,R*.8):Kn(v,S,R*1.3);return Kn(z,c?m:E,c?hc(B*.6+.04):R*R)})}if(c){for(let R of[-1,1])T(R,[[2.421,4.372,.058,.105,.155],[2.289,4.523,.312,.176,.147],[2.035,4.686,.521,.163,.132],...lm[e.element].guard],(I,B)=>Kn(Kn(h,d,I),m,.58*ei(0,mn(B))));let E=jn(.787,.617,0).normalize(),v=jn(-E.y,E.x,0),S=u(e.element==="fire"?"#e52b24":e.element==="volt"?"#176bde":e.element==="dark"?"#10b3ee":"#9b69e0"),A=[[1,0,m],[1,.058,h],[.93,.084,d],[.76,.083,h],[.71,.071,m],[.66,.081,uc(S,.39)],[.37,.147,S],[.006,.164,Kn(S,p,.28)]];a.loft(1,8,A.length-1,(R,I)=>{let[B,z,k]=A[R],N=B*(.88+.12*mn(4*I)),D=jn(2.456,4.548,0).addScaledVector(E,z+.115*ei(0,mn(I))*B+.017).addScaledVector(v,.306*N*mn(I));return D.z+=.249*N*ts(I),[D,R<5?k:Kn(k,d,ei(0,mn(I-.53))**6*.5)]},"end")}if(a.finish("Horn bands and crest"),i>=3)for(let E of[-1,1]){let v=r.getObjectByName(E>0?"Front R upper":"Front L upper"),S=um(v,[0,0,0],o),A=Kn(h,m,.27),R=[[.002,1,A],[.14,1,h],[.24,1,d],[.29,1,A],[.32,.978,f],[.52,.982,Kn(f,g,e.element==="volt"?.034:.16)],[.73,1,f],[.765,.99,y],[.787,1.025,m],[.82,1.034,d],[.91,1.04,h],[.936,1.035,d],[.978,.99,m],[1,.83,m]];if(S.loft(E,t?16:28,R.length-1,(I,B)=>{let[z,k,N]=R[I],D=mn(B),G=ts(B),U=1.46+.692*om(ei(0,1-sm(D)),1.3)*ei(0,G)-.82*ei(0,-G),O=z*U,$=.602*D*ts(O)*k,se=.561*mn(O)*k,de=.533*G*ts(O)*k;return[jn($-.038-.061*ei(0,-mn(O)),se+.033+$*.075,de+.044-.051*mn(O)),uc(N,.9+.15*mn(O)+.1*D)]},"start"),c){let I=[[0,.72,f],[.18,.97,f],[.31,1,m],[.4,1.015,h],[.7,1.02,h],[.82,1.023,d],[.91,1,m],[1,.79,f]];S.loft(E,t?20:32,I.length-1,(B,z)=>{let[k,N,D]=I[B],G=mn(z),U=ts(z),O=om(ei(0,1-sm(G)),1.26)*ei(U,0),$=.114+.062*G-(.279+.442*O)*k,se=hc((-$-.07)*2),de=hc(1.26+hm(0,U)*.58),oe=N*de,Q=(.549-.074*se*se)*G*oe-(E>0?.276:.059)*se,j=(.497-.106*se*se)*U*oe+.027+.094*se;return[jn(Q,$,j),uc(D,.75+.21*U+.13*G)]})}S.finish("Shoulder scale "+(E>0?"R":"L"))}return cm}var ts,mn,Gv,sm,ei,hm,om,hc,Kn,uc,jn,am,lm,cm,dm=Ye(()=>{kn();({sin:ts,cos:mn,PI:Gv,abs:sm,max:ei,min:hm,pow:om}=Math),hc=n=>hm(1,ei(0,n)),Kn=(n,e,t)=>n.clone().lerp(e,hc(t)),uc=(n,e)=>n.clone().multiplyScalar(e),jn=(n,e,t)=>new V(n,e,t),am=n=>new Vt(n,!1,"catmullrom",.45),lm={fire:{crest:[[2.038,4.977,0,.253,.187],[1.745,5.286,0,.148,.099],[1.663,5.644,0,.002]],guard:[[1.689,4.925,.729,.152,.094],[1.379,5.107,.869,.085,.056],[1.153,5.361,.96,.002]]},smoke:{crest:[[2.017,4.954,0,.248,.179],[1.918,5.305,0,.156,.107],[2.057,5.628,0,.002]],guard:[[1.661,4.866,.647,.155,.106],[1.366,5.096,.68,.094,.062],[1.29,5.387,.675,.002]]},dark:{crest:[[1.977,4.935,0,.203,.189],[1.814,5.176,0,.138,.109],[1.875,5.439,0,.002]],guard:[[1.739,4.924,.81,.173,.117],[1.607,5.254,.922,.102,.075],[1.66,5.594,.812,.002]]},volt:{crest:[[2.026,4.923,0,.219,.182],[1.69,5.193,0,.138,.101],[1.207,5.605,0,.002]],guard:[[1.667,4.96,.667,.138,.087],[1.303,5.111,.787,.081,.059],[.796,5.271,.931,.002]]}},cm=(n,e,t)=>{}});function pm(n,e=!1){let t=Wp(n),i=Vp(e);i.root.name=t.name,qp(i,t,e),Jp(i,t,e);let r=(["water","leaf","petal","ice","stone"].includes(t.tip)?im:em)(i,t,e),s=fm(i,t,e),o=(a,c,l)=>{i.pose(a,c,l),r(a,c,l),s(a,c,l)};return o("idle",0,0),{...i,look:t,pose:o}}var mm=Ye(()=>{Hp();Xp();Qp();$p();tm();rm();dm()});var gm,xm,Rw,Lw,ym=Ye(()=>{gm={idle:3,walk:1.1,flight:1.35,strike:1.42},xm=Math.atan2(5,11),Rw=Math.cos(xm),Lw=Math.sin(xm)});var vm,_m=Ye(()=>{vm={width:216,height:176,floor:161,size:192,ids:["ember","brook","fern","voltclaw","ashdrift","cinderwing","duskfire","nightveil","wraith","nightbolt","umbra"],anchors:{idle:[[68.0592,-87.7285],[68.5007,-88.4835],[68.8177,-89.0375],[68.9325,-89.2405],[68.8177,-89.0375],[68.5007,-88.4835],[68.0592,-87.7285],[67.6084,-86.9755],[67.2725,-86.4256],[67.1484,-86.2246],[67.2725,-86.4256],[67.6084,-86.9755]],strike:[[68.0592,-87.7285],[68.5427,-90.0334],[68.7641,-93.5826],[68.7925,-94.2307],[69.4876,-90.181],[70.2953,-84.667],[70.9146,-81.938],[71.0442,-80.7444],[70.5969,-81.0154],[69.6797,-82.6183],[68.5794,-84.869],[67.8798,-86.813]]}}});function bm(n){let e=new Wn(1,1,{count:2,samples:2,resolveDepthBuffer:!1}),[t,i]=e.textures;i.generateMipmaps=!0,i.minFilter=Si;let r={base:{value:t},mask:{value:i},stepUV:{value:new st},lod:{value:0}},s=new ln({uniforms:r,depthTest:!1,depthWrite:!1,blending:ui,vertexShader:`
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
    `}),o=new it(new Gr(2,2),s);return o.frustumCulled=!1,{render(a,c,l,u,h){e.setSize(l,u),n.setRenderTarget(e),n.render(a,c),n.setRenderTarget(null);let d=2.15*h;r.stepUV.value.set(d/l,d/u),r.lod.value=Math.max(0,Math.log2(3.7*d)),n.render(o,c)},dispose(){o.geometry.dispose(),s.dispose(),e.dispose()}}}function Mm(n,e){let t=new Map,i=document.createElement("canvas"),r=i.getContext("2d");function s(a,c,l,u,h,d){let m=Math.min(6,Math.max(1.5,Math.round(4.3/d)*.5)),y=[c,l,u,h,m].join("/"),g=t.get(y);if(g)return t.delete(y),t.set(y,g),g;let p=Math.ceil(m*3.5),f=document.createElement("canvas");f.width=n+2*p,f.height=e+2*p,i.width!==f.width&&(i.width=f.width,i.height=f.height),r.globalCompositeOperation="source-over",r.clearRect(0,0,i.width,i.height);for(let x=0;x<16;x++){let M=x*Math.PI/8;r.drawImage(a,l*n,u*e,n,e,p+m*Math.cos(M),p+m*Math.sin(M),n,e)}r.globalCompositeOperation="source-in",r.fillStyle=h,r.fillRect(0,0,i.width,i.height);let w=f.getContext("2d");w.shadowColor=h,w.shadowBlur=m*2.5,w.drawImage(i,0,0);let b={image:f,pad:p};if(t.size>=64){let x=t.keys().next().value;t.get(x).image.width=0,t.delete(x)}return t.set(y,b),b}function o(){for(let{image:a}of t.values())a.width=0;t.clear(),i.width=0}return{get:s,clear:o}}var Sm=Ye(()=>{kn()});function Xv(n){return new ln({side:pt,vertexColors:!0,uniforms:{joints:{value:new Float32Array(Rh*16)},facing:{value:1},rim:{value:new Rt}},vertexShader:`
      uniform mat4 joints[${Rh}];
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
    `})}function Zv(n){let e=pm(n,!0),t=[],i=0,r=0;if(e.root.traverseVisible(m=>{if(!(m instanceof it))return;t.push(m);let y=m.geometry,g=y.attributes.position.count;i+=g,r+=y.index?.count??g}),t.length>Rh)throw Error("Too many animated parts in "+n);let s=new Lt,o=new zt(new Float32Array(3*i),3),a=new zt(new Float32Array(3*i),3),c=new zt(new Float32Array(3*i),3),l=new zt(new Uint8Array(2*i),2),u=new(i>=65536?Uint32Array:Uint16Array)(r),h=0,d=0;return t.forEach((m,y)=>{let g=m.geometry,p=g.attributes,f=p.position.count;o.array.set(p.position.array,h*3),a.array.set(p.normal.array,h*3),c.array.set(p.color.array,h*3);let w=m.material,b=w.isMeshStandardMaterial?w.roughness<.45?19:3:0;for(let x=0;x<f;x++)l.setXY(h+x,y,b);for(let x=0;x<(g.index?.count??f);x++)u[d++]=h+(g.index?g.index.getX(x):x);h+=f}),s.setAttribute("position",o),s.setAttribute("normal",a),s.setAttribute("color",c),s.setAttribute("pivot",l),s.setIndex(new zt(u,1)),{geo:s,pose(m,y,g){e.pose(m.pose,gm[m.pose]*m.p,m.p),e.root.updateMatrixWorld(!0);for(let p=0;p<t.length;p++)t[p].matrixWorld.toArray(y,p*16);return g.setFromMatrixPosition(e.mouth.matrixWorld)}}}function Tm(n,e=!1){let t={alpha:!0,antialias:e,depth:e,powerPreference:"low-power",preserveDrawingBuffer:!0},i=n.getContext("webgl2",t);if(!i)throw Error("WebGL2 unavailable");let r=new jl({canvas:n,context:i,...t}),s=new Ns(0,1,1,0,.1,3e4);s.position.z=16e3;let o=new Lo,a=e?null:bm(r),c=new Map,l=[],u=new V,h=new Dt,d=new Dt().makeRotationX(7*wm);function m(g,p,f,w){let b=Math.round(g*f),x=Math.round(p*f);(n.width!==b||n.height!==x)&&r.setSize(b,x,!1),s.top=p,s.right=g,s.updateProjectionMatrix();for(let _=w.length;_<l.length;_++)l[_].visible=!1;let M=w.map((_,T)=>{let{id:E,dir:v,tilt:S=0,yaw:A=0,x:R,y:I}=_;c.has(E)||c.set(E,Zv(E));let B=c.get(E),z=l[T];z||(z=new it(B.geo,Xv(e)),z.frustumCulled=!1,z.matrixAutoUpdate=!1,o.add(z),l.push(z)),z.visible=!0,z.geometry=B.geo;let k=z.material.uniforms;if(k.facing.value=v,_.highlight){let G=parseInt(_.highlight.slice(1),16);k.rim.value.set((G>>16)/255,(G>>8&255)/255,(G&255)/255,1)}else k.rim.value.set(0,0,0,0);let N=B.pose(_,k.joints.value,u),D=_.w/Wv;return z.matrix.makeRotationZ(-S).multiply(h.makeScale(v*D,D,D)).multiply(d).multiply(h.makeRotationY(-(30+A)*wm)).setPosition(R,p-I,T*1024),z.matrixWorldNeedsUpdate=!0,N.applyMatrix4(z.matrix),{x:N.x,y:p-N.y}});return a?a.render(o,s,b,x,f):r.render(o,s),M}function y(){a?.dispose();for(let g of l)g.material.dispose();for(let g of c.values())g.geo.dispose();l.length=0,c.clear(),o.clear(),r.dispose()}return{render:m,dispose:y}}async function fc(n){let e=n.getContext("2d");if(!e)throw Error("Expected a fresh canvas for sprites");let{width:t,height:i,floor:r,size:s,ids:o,anchors:a}=vm;async function c(y){let g=new Image;if(g.src="crew-"+y+".webp",await g.decode(),g.width!==t*a[y].length||g.height!==i*o.length)throw Error("Mismatched sprite cells in "+y);return g}let[l,u]=await Promise.all([c("idle"),c("strike")]),h={idle:l,strike:u},d=Mm(t,i);function m(y,g,p,f){return(n.width!==Math.round(y*p)||n.height!==Math.round(g*p))&&(n.width=Math.round(y*p),n.height=Math.round(g*p)),e.resetTransform(),e.clearRect(0,0,n.width,n.height),f.map(({id:b,pose:x,p:M,w:_,tilt:T=0,dir:E,x:v,y:S,highlight:A})=>{let R=o.indexOf(b),I=a[x];if(R===-1)throw Error("Unbaked fighter "+b);let B=Math.round(M*I.length)%I.length,[z,k]=I[B],N=_/s,D=N*Math.cos(T),G=N*Math.sin(T);function U(){e.setTransform(D*E*p,G*E*p,-G*p,D*p,v*p,S*p)}if(A){let{image:O,pad:$}=d.get(h[x],x,B,R,A,N);U(),e.drawImage(O,-t/2-$,-r-$)}return{transform:U,pose:x,col:B,row:R,mouth:{x:v+D*E*z-G*k,y:S+G*E*z+D*k}}}).map(({transform:b,pose:x,col:M,row:_,mouth:T})=>(b(),e.drawImage(h[x],M*t,_*i,t,i,-t/2,-r,t,i),T))}return{render:m,dispose(){d.clear(),l.removeAttribute("src"),u.removeAttribute("src")}}}var wm,Wv,Rh,Lh=Ye(()=>{kn();mm();ym();_m();Sm();wm=Math.PI/180,Wv=6.93,Rh=32});function mt(n,e,t,i,r,s,o,a,c=.1){if(r<.35)return;let l=Ph[e]??(Ph[e]=new Path2D(qv[e]));n.save(),n.translate(t,i),n.rotate(s),n.scale(r,r),a&&(n.lineWidth=c,n.strokeStyle=a,n.stroke(l)),n.fillStyle=o,n.fill(l),n.restore()}function Em({stamp:n,halo:e,circle:t,bubble:i,leaf:r,eclipse:s,bolt:o,seed:a,ease:c}){function l(x,M,_,T){for(let E of[-1,1]){x.save(),x.scale(E,1);for(let v=0;v<4;v++){let S=.54-.71*T+v*.32,A=_*(1.45-v*.19);n(x,"feather",.07*_,0,A,S,M[1],M[0],.12),n(x,"feather",.07*_,0,A*.82,S-.06,M[2]),n(x,"feather",.07*_,0,A*.61,S-.09,M[3])}x.restore()}mt(x,"phoenix",0,0,_*.86,0,M[3],M[0]),mt(x,"phoenix",0,0,_*.55,0,M[4]),n(x,"blaze",0,_*.74,_*.54,-1.57,M[2],M[1])}function u(x,M,_,T){mt(x,"wave",0,0,_,0,M[1],M[0],.15),mt(x,"wave",0,-_*.07,_*.84,.09,M[2]),mt(x,"foam",0,0,_,0,M[4],M[0],.058);for(let E=0;E<5;E++){let v=3.75+E*.54;i(x,M,ns(v)*_*(1+T*.47),Ks(v)*_*(1.25+T*.46),_*(.093+.13*a(E)))}}function h(x,M,_,T){for(let E of[-1,1]){x.save(),x.scale(E,1);for(let v=0;v<3;v++){let S=1-v*.25;n(x,"thorn",_*.04,_*.57,_*S*(1.31+.38*T),v*.46-.23,M[1],M[0],.12),r(x,M,_*(.89+.3*T),_*(.24-v*.37),_*.57,.49-v*.62)}x.restore()}mt(x,"crownleaf",0,0,_,0,M[2],M[0],.13),mt(x,"crownleaf",0,_*.17,_*.63,0,M[3]),n(x,"shard",0,_*.17,_*.64,is*.5,M[1])}function d(x,M,_,T){mt(x,"cloud",0,-_*.56,_,0,M[0],M[1],.12),mt(x,"cloud",0,-_*.68,_*.81,.04,"#8961bc");for(let E of[-1,1])x.save(),x.scale(E,1),x.translate(_*(.8+T*.66),_*.84),x.rotate(1.01),o(x,M,_*1.19,_*.22,T*.17,!1),x.restore();n(x,"spark",-.03*_,.19*_,_,.14,M[2],M[0],.16),n(x,"spark",0,_*.14,.8*_,.14,M[3]),n(x,"spark",0,_*.1,.53*_,.14,M[4])}function m(x,M,_,T){for(let E=0;E<4;E++){let v=E*is*.5+T*.74,S=_*(1.06+T*.14);mt(x,"cloud",_*.72*ns(v),_*.61*Ks(v),S*.81,v+1.33,M[1],M[0]),mt(x,"cloud",_*.78*ns(v),_*.66*Ks(v),S*.74,v+1.33,M[2])}mt(x,"spiral",0,0,_,T*1.06,M[0],M[1]),mt(x,"spiral",0,0,_*.81,T*1.06,M[3]),n(x,"star",.35*_,-.43*_,_*.37,T,M[4])}function y(x,M,_,T){mt(x,"ember",0,0,_*1.4,T,M[1],M[0],.14),mt(x,"ember",0,0,_*1.25,T,M[2]),t(x,0,0,_*.69,M[0]),t(x,0,0,_*.73,M[3],_*.13),mt(x,"fracture",0,0,.63*_,T,M[2]),n(x,"star",.23*_,-.34*_,_*.34,.23,M[4])}function g(x,M,_,T){for(let E of[1,-1,0]){let v=_*E*(.59+.32*T),S=_*(E?.23:0),A=_*(E?.77:1.1);n(x,"blaze",v,S-.13*_,1.37*A,E*.45-is*.5,M[2],M[0],.094),mt(x,"basalt",v,S,A,E*.39,M[0],M[3],.08),mt(x,"fracture",v,S,A*.94,E*.39,M[2]),n(x,"shard",v,S+.11*_,A*.43,is*.5+E*.43,M[3])}}function p(x,M,_,T){for(let E of[-1,1])x.save(),x.scale(E,1),x.rotate(.37-.49*T),mt(x,"bat",0,0,.89*_,0,M[0],M[3]),mt(x,"bat",0,-.02*_,.76*_,0,M[1]),mt(x,"bat",0,-.03*_,.65*_,0,M[2]),x.restore();mt(x,"crownleaf",0,0,_*.79,is,M[0],M[3],.13);for(let E of[-1,1])x.save(),x.scale(E,1),mt(x,"eye",.02*_,.03*_,_*.7,0,M[4]),x.restore();n(x,"blaze",0,_*.5,_*.46,1.57,M[3],M[0],.12)}function f(x,M,_,T){for(let E=0;E<3;E++){let v=E*2*is/3+T*.91-.29;n(x,"star",ns(v)*_*1.55,Ks(v)*_*1.55,_*.28,v,M[4],M[1],.21)}mt(x,"crescent",0,0,_,-.48+T*.28,M[2],M[0],.17),mt(x,"crescent",_*.03,-_*.07,_*.93,-.48+T*.28,M[3]),mt(x,"crescent",_*.09,-_*.14,_*.85,-.48+T*.28,M[4]),n(x,"star",.49*_,-.42*_,_*.62,.23,M[3],M[0],.16),n(x,"star",.49*_,-.42*_,_*.34,.23,M[4])}function w(x,M,_,T){for(let E=-1;E<2;E++){let v=E*_*.31,S=E*_*(.43+.23*T),A=E?_*.74:_;mt(x,"claw",v,S,A,.08,M[1],M[0],.18),mt(x,"claw",v,S,A*.91,.08,M[3]),mt(x,"claw",v,S,A*.72,.08,M[4])}}function b(x,M,_,T,E,v=!1){if(T<.5)return;let S=v?.55-.43*ns(E*Am):c(E*3.5);if(x.save(),e(x,0,0,T*1.88,_[2]),M==="ember"&&l(x,_,T,S),M==="brook"&&u(x,_,T,S),M==="fern"&&h(x,_,T,S),M==="voltclaw"&&d(x,_,T,S),M==="ashdrift"&&m(x,_,T,E),M==="cinderwing"){if(!v)for(let A=0;A<3;A++){let R=2.095*A+E*1.95-.67;n(x,"blaze",T*1.12*ns(R),T*1.12*Ks(R),T*.64,R+.5,_[2],_[0],.11)}y(x,_,T*1.07,.68+E*.24)}if(M==="duskfire"&&g(x,_,T,S),M==="nightveil"&&p(x,_,T,S),M==="wraith"&&f(x,_,T,S),M==="nightbolt"&&w(x,_,T,S),M==="umbra"){let A=T*(1-c((E-.47)/.52));if(!v)for(let R=0;R<10;R++){let I=R*Am/10+E*.65;n(x,"shard",ns(I)*A*1.49,Ks(I)*A*1.49,A*.63,I,_[3],_[0],.12)}s(x,_,0,0,v?T:A,E,!0)}x.restore()}return{crest:b}}var Ks,ns,is,Am,qv,Ph,Cm=Ye(()=>{({sin:Ks,cos:ns,PI:is}=Math),Am=is*2,qv={phoenix:"M0 .93 Q-.28 .3 -.31 -.03 L-.62 -.45 Q-.38 -.5 -.22 -.42 L-.22 -.68 L-.52 -.89 Q-.13 -.87 0 -1.23 Q.13 -.87 .52 -.89 L.22 -.68 L.22 -.42 Q.38 -.5 .62 -.45 L.31 -.03 Q.28 .3 0 .93",wave:"M-1.42 .7Q-1 .55 -.91 -.23 Q-.81 -1.4 .42 -1.17 Q1.31 -1.05 1.24 .12 Q1 -.28 .79 -.22 Q.99 .05 .84 .32 Q.47 -.13 .2 .15 Q-.24 .65 .99 .81 Q.18 1.25 -1.42 .7",foam:"M-1.02 .11C-.92 -.8 -.27 -1.55 .62 -1.14 Q1.4 -.81 1.25 .17 Q1 -.16 .86 -.11 Q.98 .08 .9 .48 Q.35 -.14 .04 .37 Q-.09 -.28 .53 -.39 Q.08 -.81 -.47 -.2 Q-.16 -.71 .21 -.76 Q-.43 -.86 -1.02 .11",crownleaf:"M0 1.33 C-.21 .82 -1.12 .17 -.45 -.68 Q-.42 -.32 -.29 -.23 Q-.37 -.82 0 -1.27 Q.42 -.79 .26 -.22 Q.49 -.31 .45 -.74 C1.16 .21 .11 .86 0 1.33",cloud:"M-1.23 .36 Q-1.34 -.32 -.66 -.32 Q-.37 -1.19 .26 -.56 Q.74 -.91 .9 -.22 Q1.5 -.13 1.13 .42 Q.82 .7 -.12 .48 Q-.92 .84 -1.23 .36",spiral:"M-.35 .8C-1.35 .11 -.79 -1.04 .41 -.99 C1.54 -.94 1.31 .73 .32 .57 C-.32 .46 -.08 -.28 .31 -.07 C.19 -.28 .07 -.39 -.21 -.26 Q-.69 .09 -.35 .8",basalt:"M0 -1.22L.48 -.1L.34 .75L-.17 .94L-.54 .46L-.38 -.6Z",fracture:"M0 -1.18L.49 -.1L.24 .13L.44 .38L.13 .51L.32 .75L-.09 .9L-.27 .45L.04 .18L-.23 -.13L.11 -.36Z",bat:"M-.11 .36 Q.39 -.48 .86 -.52 Q1.68 -.81 2.15 -1.41 Q2.09 -.24 1.39 .35 Q1.28 .03 .91 .64 Q.71 .29 .29 .97Z",eye:"M.05 -.05Q.37 -.03 .64 -.33Q.55 .31 .05 -.05",claw:"M-1.29 .57Q-.13 -.07 .42 -.96 L.4 -.54L1.47 -1.29Q.77 .02 -.06 .37L.23 -.12Q-.3 .34 -1.29 .57",crescent:"M.83 -.91C-.17 -1.12 -.47 .42 .57 .48Q.96 .51 1.18 .25C.58 1.69 -1.32 1.18 -1.21 -.22C-1.1 -1.27 .14 -1.64 .83 -.91",ember:"M-.89 .45Q-.52 .12 -.11 -.69L-.04 -.38L.78 -1.19Q.48 -.57 .71 -.25 Q1.15 .4 .35 .94Q.66 .45 .4 .18Q.36 .55 -.35 .92Q-.12 .66 -.21 .39L-.89 .45"},Ph={}});function nn(n,e,t,i,r){let s=n.createRadialGradient(e,t,0,e,t,i);s.addColorStop(0,r+"dc"),s.addColorStop(.44,r+"78"),s.addColorStop(1,r+"00"),n.fillStyle=s,n.fillRect(e-i,t-i,i*2,i*2)}function at(n,e,t,i,r,s=0,o=0,a=$o){n.beginPath(),n.arc(e,t,i,o,a),s?(n.strokeStyle=r,n.lineWidth=s,n.stroke()):(n.fillStyle=r,n.fill())}function Pt(n,e,t,i){n.lineWidth=i,n.strokeStyle=t,n.stroke(e)}function re(n,e,t,i,r,s,o,a,c=.12){if(r<.2)return;let l=Ih[e]??(Ih[e]=new Path2D(Qv[e]));n.save(),n.translate(t,i),n.rotate(s),n.scale(r,r),a&&Pt(n,l,a,c),n.fillStyle=o,n.fill(l),n.restore()}function Un(n,e,t,i,r,s){if(r<.2)return;n.save(),n.translate(t,i),n.rotate(s);let o=n.createLinearGradient(-r,-r*.24,r,r*.32);o.addColorStop(0,e[1]),o.addColorStop(.52,e[2]),o.addColorStop(1,e[3]),re(n,"leaf",0,0,r,0,o,e[0],.19),re(n,"vein",0,0,r,0,e[3]),n.restore()}function ki(n,e,t,i,r){at(n,t,i,r,e[1]+"cf"),at(n,t,i,r*.82,e[2]),at(n,t-r*.23,i-r*.31,r*.34,e[4]),at(n,t,i,r*.78,e[3],r*.18,.24,1.4)}function pc(n,e,t,i){nn(n,0,0,t*1.9,e[2]),re(n,"star",0,0,t*.88,i,e[2],e[0],.06),re(n,"star",0,0,t*.56,i+.78,e[3]),re(n,"star",0,0,t*.67,i,e[4]),nn(n,0,0,t*.81,e[4])}function km(n,e,t,i,r,s){for(let o=0;o<3;o++){let a=i*(1.05-.34*o),c=t*(1-.12*o),l=$e(17*r+o*.6)*a*.38,u=n.createLinearGradient(-c,-a,0,a*.7);u.addColorStop(0,e[o+1]+"00"),u.addColorStop(.26,e[o+1]+"b8"),u.addColorStop(.71,e[o+2]),u.addColorStop(1,s?[e[2],e[1],e[0]][o]:e[o+1]),n.beginPath(),n.moveTo(-c,0),n.bezierCurveTo(-.81*c,-a-l,-.67*c,.12*a,-.52*c,-a*.43),n.quadraticCurveTo(-.49*c,-.83*a,-.58*c,-1.32*a),n.bezierCurveTo(-.39*c,-1.13*a,-.41*c,-.52*a,-.29*c,-.89*a),n.quadraticCurveTo(-.24*c,-1.12*a,-.33*c,-1.37*a),n.bezierCurveTo(-.09*c,-1.2*a,-.025*c,-.59*a,0,0),n.bezierCurveTo(-.043*c,1.43*a,-.19*c,.62*a,-.32*c,1.14*a),n.quadraticCurveTo(-.3*c,.64*a,-.24*c,.54*a),n.bezierCurveTo(-.35*c,.7*a,-.41*c,.37*a,-.66*c,a*1.27+l),n.quadraticCurveTo(-.59*c,.65*a,-.54*c,.42*a),n.bezierCurveTo(-.7*c,.04*a,-.71*c,.93*a-l,-c,0),o===0&&(n.strokeStyle=e[0]+"c0",n.lineWidth=1.4,n.stroke()),n.fillStyle=u,n.fill()}s?(re(n,"blaze",-i*.92,0,.86*i,0,e[0]),re(n,"drop",-.71*i,-.12*i,i*.41,-.27,e[2])):nn(n,-1.75*i,0,i*.97,e[4])}function Yv(n,e,t,i,r){let s=$e(19*r)*i*.27;n.beginPath(),n.moveTo(-t,0),n.bezierCurveTo(-t*.7,-i*1.5+s,-t*.72,1.2*i,-t*.43,-.13*i),n.bezierCurveTo(-t*.28,-i*1.46,-.75*i,-1.95*i,0,-.25*i),n.bezierCurveTo(-.86*i,-.87*i,-i*.95,1.17*i,-t*.36,i*.92),n.bezierCurveTo(-t*.7,1.44*i,-t*.72,-.27*i,-t,0);let o=n.createLinearGradient(0,-i,0,i);o.addColorStop(0,e[3]),o.addColorStop(.62,e[2]),o.addColorStop(1,e[1]),n.strokeStyle=e[0],n.lineWidth=2.5,n.stroke(),n.fillStyle=o,n.fill(),n.beginPath(),n.moveTo(-t*.81,-.51*i+s*.5),n.bezierCurveTo(-t*.64,.24*i,-t*.48,i*.88,-t*.31,-i*.21),n.quadraticCurveTo(-t*.47,1.44*i,-t*.81,-.51*i+s*.5),n.fillStyle=e[4],n.fill();for(let a=0;a<5;a++){let c=gt*(a*.14+.19);at(n,-i*(1.11-Ot(c)),-i*(.25+$e(c)),i*(.22+.05*$e(a*1.5+r*22)),e[4])}ki(n,e,-.61*i,-1.82*i,.21*i),ki(n,e,-1.54*i,-.12*i,.27*i)}function Jv(n,e,t,i,r){for(let s of[-1,1]){let o=new Path2D;o.moveTo(-t,0),o.bezierCurveTo(-t*.68,i*2*s,-t*.42,-i*2*s,0,0),Pt(n,o,e[0],ss(3,i*.46)),Pt(n,o,e[s>0?2:3],ss(1.5,i*.28)),Un(n,e,-t*.69,s*i*.66,i*.76,s*(.81+.22*Ot(r*17))),Un(n,e,-t*.3,-s*i*.79,i*.8,s*(-.76+.25*$e(r*20)))}Un(n,e,-i*.5,0,i*.91,r*3)}function jo(n,e,t,i,r,s){let o=new Path2D,a=new Path2D;o.moveTo(-t,0);for(let c=1;c<8;c++){let l=-t*(1-c*.125+.05*$e(2.43*c+r*5)),u=c%2===0?-1:1,h=u*i*(.53+.34*Ot(c*2.06+13*r));o.lineTo(l,h),(c===2||c===5)&&(a.moveTo(l,h),a.lineTo(l-i*.14,h*2),a.lineTo(l+i*.52,h*1.76),a.lineTo(l+i*.96,h+u*i*1.33))}o.lineTo(0,0);for(let[c,l]of[[a,.46],[o,1]])Pt(n,c,e[2]+"35",i*l*1.46),Pt(n,c,e[2]+"55",i*l*1.09),Pt(n,c,e[0],ss(1,i*l*.69)),Pt(n,c,e[2],i*l*.47),Pt(n,c,s?e[0]:e[3],i*l*.28),Pt(n,c,s?e[3]:e[4],i*l*(s?.085:.17));if(s&&t>i*5)for(let c of[-1,1])re(n,"shard",-1.98*i,c*i*.89,i*1.43,-c*.52,e[1],e[0],.11),re(n,"shard",-1.95*i,c*i*.84,i,-c*.52,e[3]);nn(n,-.48*i,0,i,e[3]),re(n,"star",0,0,i*.83,-.58,e[4])}function $v(n,e,t,i,r,s){for(let o of[-1,1]){let a=new Path2D,c=i*o,l=.9*$e(r*13)*i;a.moveTo(-t,0),a.bezierCurveTo(-t*.61,3.46*c,-t*.29,-2.74*c+l,0,0),a.bezierCurveTo(-t*.24,-c*.81+l,-t*.6,c*1.21,-t,0),Pt(n,a,e[0]+"b0",1.6);let u=n.createLinearGradient(-t,0,0,0);u.addColorStop(0,e[1]+"44"),u.addColorStop(.36,e[2]),u.addColorStop(.63,e[o>0?2:1]),u.addColorStop(1,e[3]),n.fillStyle=u,n.fill(a)}if(nn(n,-t*.48,0,i,e[2]),s){for(let o=0;o<3;o++){let a=o*2.094+r*9;re(n,"blaze",-i*(1.2+.7*Ot(a)),i*.72*$e(a),i*.68,a,e[2],e[1],.28)}re(n,"crescent",-.35*i,0,i*1.27,0,e[3],e[0],.13),nn(n,-i*.06,-.27*i,i,e[4])}else re(n,"blaze",-.64*i,0,i*1.14,0,e[2],e[0],.18),re(n,"blaze",-.47*i,0,i*.8,.1,e[4])}function mc(n,e,t,i,r){let s=$e(16*r)*i*.35,o=new Path2D;o.moveTo(-t,0),o.bezierCurveTo(-.75*t,-i*.87+s,-.8*t,i*.48,-.56*t,-i*.26+s),o.quadraticCurveTo(-.5*t,-1.22*i+s,-.39*t,-i*.84),o.bezierCurveTo(-.32*t,-1.48*i,-.25*t,-1.45*i,-1.55*i,-1.16*i),o.bezierCurveTo(-i*.32,-1.38*i,i*.2,-.68*i,0,0),o.bezierCurveTo(-.32*i,1.25*i,-.23*t,1.21*i,-.28*t,i*.71),o.bezierCurveTo(-.4*t,i*.93,-.37*t,i*.04-s,-.51*t,i*.4-s),o.bezierCurveTo(-.72*t,i*1.23-s,-.76*t,-i*.23,-t,0);let a=n.createLinearGradient(-i,-1.28*i,-i,i);a.addColorStop(0,e[3]),a.addColorStop(.57,e[2]),a.addColorStop(1,e[1]),Pt(n,o,e[0]+"bc",1.8),n.fillStyle=a,n.fill(o);for(let c of[1,-1]){let l=c>0?-i*1.2:-t*.52,u=c>0?-.15*i:-.08*i+s,h=i*(c>0?1:.67);nn(n,l,u,h*1.24,e[3]);let d=new Path2D;d.moveTo(l-h,u-.63*h),d.bezierCurveTo(l-.37*h,u-.78*h,l+.75*h,u-h*.72,l+.59*h,u+.05*h),d.bezierCurveTo(l+.52*h,u+h*.59,l-.26*h,u+.7*h,l-.28*h,u+.15*h),Pt(n,d,e[4],ss(.3,h*.134))}}function Kv(n,e,t,i,r){for(let s of[-1,1,0]){n.save();let o=$e(gt*xc(r)),a=i*(s?.49:.75),c=-a-Math.abs(s)*t*.21,l=s*i*1.64*o;n.translate(c,l);let u=ss(0,t+c),h=l*1.25,d=new Path2D;d.moveTo(-u,-l),d.bezierCurveTo(-u*.63,h-l,-u*.22,a*1.15,0,a*.83),d.lineTo(0,-a*.77),d.bezierCurveTo(-u*.22,-a,-u*.63,h-l,-u,-l);let m=n.createLinearGradient(-u,0,0,0);m.addColorStop(0,e[0]+"00"),m.addColorStop(.52,e[1]+"b8"),m.addColorStop(.89,e[2]),m.addColorStop(1,e[4]),n.fillStyle=m,n.fill(d),n.rotate(r*7+s*.8),nn(n,0,0,a*1.82,e[3]),at(n,0,0,a*.73,e[0]),at(n,0,0,a*.69,e[2]),re(n,"shard",0,0,a*.94,0,e[0],e[3],.18),re(n,"shard",0,0,a*.8,.82,e[0],e[2],.19),re(n,"star",-.28*a,.24*a,a*.59,.22,e[4]),n.restore()}}function Uh(n,e,t,i,r,s,o){if(r<.5)return;n.save(),n.translate(t,i),nn(n,0,0,r*2.23,e[2]);let a=n.createRadialGradient(-r*.21,-r*.18,0,0,0,r);a.addColorStop(0,"#0f0928"),a.addColorStop(.71,e[0]),a.addColorStop(.92,e[1]),a.addColorStop(1,e[2]),at(n,0,0,r,a),at(n,0,0,r,e[0],r*.22),at(n,0,0,r,e[3],r*.11),at(n,0,0,.98*r,e[4],.066*r,-1.83,-.43);let c=s*5;for(let l of[1,-1]){let u=c+(l<0?gt:0);at(n,0,0,r*1.24,e[1],.13*r,u,u+2.1),at(n,0,0,r*1.24,e[3],.07*r,u,u+1.82),re(n,"star",1.24*r*Ot(u),1.24*r*$e(u),r*.41,.19,e[4])}o&&(re(n,"crown",0,0,r,0,e[3],e[0],.12),re(n,"shard",0,-1.21*r,.21*r,1.57,e[2])),n.restore()}function Nh(n){let e=xc(n);return e*(.64+.36*e)}function kh(n,e,t,i,r,s){switch(t){case"ember":re(n,"blaze",i,r,s,-1.48,e[2],e[0],.2),re(n,"blaze",i,r+s*.17,s*.62,-1.56,e[4]);break;case"brook":re(n,"drop",i,r,s,1.57,e[2],e[0],.19),re(n,"drop",i-s*.14,r+s*.23,s*.38,1.57,e[4]);break;case"fern":Un(n,e,i,r,s,-.75);break;case"voltclaw":re(n,"spark",i,r,s*.89,.08,e[3],e[0],.18),re(n,"spark",i,r,s*.62,.08,e[4]);break;case"ashdrift":for(let[o,a]of[[-.38,.2],[.37,.15],[0,-.34]])at(n,i+s*o,r+s*a,s*.51,e[0]),at(n,i+s*o,r+s*a,s*.38,e[3]);break;default:re(n,"crescent",i+s*.18,r,s,3.7,e[3],e[0],.22),re(n,"star",i+s*.33,r-s*.21,s*.36,0,e[4],e[0],.12)}}function Rm(n,e,t,i,r,s){for(let o of[-1,1]){let a=o*i*(.72+.33*$e(11*r+o)),c=i*(.91+.44*Ot(r*10+o)),l=new Path2D;l.moveTo(-t,0),l.bezierCurveTo(-t*.69,a*3,-t*.31,-o*c*s,0,0),l.bezierCurveTo(-t*.32,-o*(c-i*.16)*s,-t*.69,a*2.19,-t,0);let u=n.createLinearGradient(-t,0,0,0);u.addColorStop(0,e[1]+"00"),u.addColorStop(.36,e[2]+"e6"),u.addColorStop(.85,e[3]),u.addColorStop(1,e[4]),n.fillStyle=u,n.fill(l)}}function jv(n,e,t,i,r){let s=Jo[e.element||""]||e.id,o=1-(1-r)**3;for(let a=0;a<5;a++){let c=a*$o/5-.61+r*.88,l=i*(.24+.15*Yt(a+3))*(1-.61*r),u=i*(.43+1.03*o),h=Ot(c)*u,d=$e(c)*u;s==="fern"?Un(n,t,h,d,l,c+r):s==="voltclaw"?re(n,"spark",h,d,l,c+gt*.5,t[3],t[0],.17):s==="brook"?re(n,"drop",h,d,l,c,t[3],t[1],.21):s==="ashdrift"?(at(n,h,d,l,t[0]+"b5"),at(n,h,d,l*.76,t[3])):s==="ember"?re(n,"blaze",h,d,l*1.4,c,t[3],t[1],.19):re(n,"crescent",h,d,l,c+.38,t[3],t[0],.2)}}function e_(n,e,t,i){let r=ot(i/.17),s=(2.13-r*1.28)*t;gc(n,e,0,0,t*(.55+r*.46),i*5);for(let o=0;o<6;o++){let a=o*gt/3-r*.75;re(n,"shard",Ot(a)*s,$e(a)*s,t*(.14+.23*(1-r)),a,e[3],e[0],.19)}}function t_(n,e,t,i,r){for(let s=-1;s<=1;s++){let o=i*(s?.64:1),a=t*(s?.78:1),c=i*s*(1+.22*$e(8*r)),l=n.createLinearGradient(-a,0,0,0);l.addColorStop(0,e[1]+"00"),l.addColorStop(.45,e[2]),l.addColorStop(1,e[4]),n.beginPath(),n.moveTo(-t,0),n.quadraticCurveTo(-a*.43,c*1.47+o*.87,0,c),n.quadraticCurveTo(-a*.43,c*1.47-o*.87,-t,0),n.fillStyle=l,n.fill(),re(n,"shard",-o*1.17-Math.abs(c),c,1.18*o,.02*s,e[3],e[0],.21),re(n,"shard",-o*.98-Math.abs(c),c,.79*o,.02*s,"#ffffff")}}function n_(n,e,t){let i=Ko((e.p-qt)/.31);if(i>=1)return;let r=e.reduced?.36:ot(i*2.45),s=t*(e.reduced?1.11:.7+.84*r);n.save(),n.translate(e.target.x,e.target.y),n.globalAlpha*=1-ot((i-.38)/.62);for(let a=0;a<4;a++){let c=gt*.5*a+.08,l=c+gt*.5-.16;at(n,0,0,s,"#8c380e",3.3,c,l),at(n,0,0,s,"#fff28c",1.7,c,l),re(n,"star",Ot(c-.08)*s,$e(c-.08)*s,t*.33,c+.12,"#ffec70","#7c2b18",.17)}let o=e.reduced?0:1-ot(i*2.46);if(o>0){let a=t*o*1.35;re(n,"star",0,0,a,.21,"#ffd34d","#792c1a",.054),re(n,"star",0,0,a*.72,.98,"#fff8a5"),re(n,"star",0,0,a*.8,.21,"#ffffff")}n.restore()}function r_(n,e,t,i,r){let{id:s,p:o,move:a}=e,c=xc(o),l=i*Nh(o),u=ji(l,(a==="ultimate"?15:12)*r)*(1-ot((o-qt)/.088));if(u<.5)return;r=ji(r,u*.28);let h=a==="attack"||a==="mark";n.save(),n.globalAlpha*=1-ot((o-qt)/.095),n.translate(l,0),nn(n,-r,0,r*2.16,t[2]);let d=Yo(e.target.y-e.source.y,e.target.x-e.source.x);if(a==="attack")t_(n,t,u,r,c);else if(a==="mark"){Rm(n,t,u,r*1.21,c,2.78);for(let m=0;m<5;m++){let y=(Yt(m)-c+1)%1;re(n,"star",-y*u,$e(gt*y*2)*r*.68,r*.36*$e(gt*y),m+c,t[4],t[1],.11)}n.save(),n.translate(-.81*r,0),n.rotate(-d),at(n,0,0,r*1.09,t[0]+"cd"),gc(n,t,0,0,r*1.13,c*1.34),kh(n,t,Jo[e.element||""]||s,0,0,r*.78),n.restore()}else{let m=a==="ultimate";Rm(n,t,u,r*(m?1.44:1.18),c,m?3.57:2.32),s==="ember"||s==="duskfire"?km(n,t,u,r,o,s==="duskfire"):s==="brook"?Yv(n,t,u,r,o):s==="fern"?Jv(n,t,u,r,o):s==="voltclaw"||s==="nightbolt"?jo(n,t,u,r,o,s==="nightbolt"):s==="ashdrift"?mc(n,t,u,r,o):s==="cinderwing"?(m||mc(n,t,u,r*.92,o),Kv(n,t,u,r*(m?1:.78),o)):($v(n,t,u,r,o,s==="wraith"),s==="umbra"&&!m&&(n.save(),n.translate(-r,0),n.rotate(-Yo(e.target.y-e.source.y,e.target.x-e.source.x)),Uh(n,t,0,0,r,o,!1),n.restore()))}if(a==="ultimate"&&o<qt&&(n.save(),n.translate(-r*.94,0),n.rotate(s==="ember"?gt*.5:-d),n.globalAlpha*=1-ot((o-.5)/.07),Dh(n,s,t,r*(.88+.42*ot(c*2)),c,!0),n.restore()),!h)for(let m=0;m<12;m++){let y=(Yt(m)-c*1.23+2)%1,g=$e(y*gt),p=-u*y,f=(m%2?-1:1)*r*(.97+Yt(m+3)*1.18)*g;s==="brook"?ki(n,t,p,f,g*r*.21):s==="fern"?Un(n,t,p,f,g*r*.33,m+c*5):m%3?at(n,p,f,g*r*.11,t[m%2+3]):re(n,"star",p,f,g*r*.33,m+c,t[4],t[1],.1)}n.restore()}function gc(n,e,t,i,r,s){at(n,t,i,r,e[0],2.9),at(n,t,i,r,e[3],1.55);for(let o=0;o<4;o++){let a=s+o*gt*.5;at(n,t,i,r*.78,e[4],1.6,a+.16,a+1.41),re(n,"shard",t+Ot(a)*r,i+$e(a)*r,r*.39,a,e[3],e[0],.19)}}function s_(n,e,t,i,r){let s=ot((e.p-.37)/.2);if(!s)return;let o=1-Nh(e.p),a=e.target.x+(e.source.x-e.target.x)*o,c=e.target.y+(e.source.y-e.target.y)*o,l=i.x-a,u=i.y-c,h=dc(l,u)*s;if(n.save(),n.translate(a+l*s,c+u*s),n.rotate(Yo(u,l)),n.globalAlpha*=1-ot((e.p-qt)/.12),e.id==="voltclaw"||e.id==="nightbolt")jo(n,t,h,r*.87*s,e.p,e.id==="nightbolt");else{let d=new Path2D;d.moveTo(-h,0),d.quadraticCurveTo(-h*.38,-r*1.42*s,0,0),Pt(n,d,t[2]+"55",r*.87*s),Pt(n,d,t[0],r*.37*s),Pt(n,d,t[2],r*.22*s),e.id==="umbra"?Uh(n,t,0,0,r*.93*s,e.p,!1):e.id==="ashdrift"?mc(n,t,ji(h,r*5),ji(r*s,h*.22),e.p):re(n,"star",0,0,r*.81*s,.2,t[3],t[1],.21)}n.restore()}function a_(n,e,t,i,r){if(!(i<1)){n.save(),n.translate(t.x,t.y),n.scale(1,.59),nn(n,0,0,i*1.65,e[2]),at(n,0,0,i,e[0]+"da"),at(n,0,0,i,e[3],2);for(let s=0;s<3;s++){let o=s*$o/3+r*8;re(n,"crescent",Ot(o)*i*.76,$e(o)*i*.76,i*.91,o,e[2],e[0],.064),re(n,"star",Ot(o)*i,$e(o)*i,i*.26,o,e[4])}n.restore()}}function Dm(n,e,t,i){re(n,"shield",0,0,t,0,e[0]+"dc",e[0],.2),re(n,"shield",0,0,t,0,e[1]+"ac",e[3],.11),re(n,"shield",0,0,t*.78,0,e[0],e[2],.06);for(let r of[-1,1]){n.save(),n.scale(r,1);for(let s=0;s<3;s++)re(n,"thorn",t*(.92-s*.11),t*(s*.47-.43),t*i*(.66-s*.08),-.15+s*.24,e[2],e[0],.13);n.restore()}Un(n,e,0,-t*.03,.66*t,-1.19)}function Um(n,e,t,i){re(n,"crystal",0,0,t,i,e[2],e[0],.15),re(n,"crystal",0,0,t*.92,i,e[1],e[3],.065),re(n,"facet",0,0,t,i,e[4]),re(n,"shard",-t*.13,0,t*.7,i+1.61,e[3])}function Qo(n,e,t,i){re(n,"slash",0,0,t,i,e[2],e[0],.15),re(n,"slash",0,0,t,i,e[3],e[2],.09),re(n,"slash",0,0,t*.9,i,e[4])}function l_(n,e,t,i){let r=e.source,s=e.target,o=xc(e.p),a=r.x<s.x?-1:1;n.save(),n.globalAlpha*=1-ot((e.p-qt)/.065);for(let c=6;c>=0;c--){let l=o-c*.055;if(l<0)continue;let u=1-l,h=u*u*r.x+2*l*u*(r.x+a*e.size*.25)+l*l*s.x,d=u*u*r.y+2*l*u*(s.y-e.size*.97)+l*l*s.y,m=i*(c===0?.92:.56-.079*c)*ot(o*5);m<.25||(c===0&&nn(n,h,d,i*2,t[2]),e.id==="brook"?ki(n,t,h,d,m*.79):Un(n,t,h,d,m,a*gt*(l-.42)))}n.restore()}function Lm(n,e,t,i,r){n.save(),n.globalAlpha*=ot((r-.16)/.22)*(1-ot((r-.55)/.29));for(let s=0;s<9;s++){let o=(Yt(s)+r*2.6)%1,a=t.x+((s-4)*.74+.4-o)*i,c=t.y+(o-.88)*i*5.3,l=i*(.29+.15*Yt(s+4))*$e(o*gt);re(n,"drop",a,c,l,1.78,e[2],e[0],.16),re(n,"drop",a,c,l*.53,1.78,e[4])}n.restore()}function c_(n,e,t,i,r){let{id:s,p:o}=e;if(s==="nightveil"&&o<.42)return;let a=s==="nightveil"?ot((o-.42)/.15):Nh(o),c=i*a,l=ji(c,r*10)*(1-ot((o-qt)/.08));if(!(l<.5)){if(r=ji(l*.31,r),n.save(),n.translate(c,0),n.globalAlpha*=1-ot((o-qt)/.08),nn(n,-r,0,2*r,t[3]),s==="voltclaw"||s==="nightbolt"){for(let u of[-1,1])n.save(),n.translate(0,u*r*.69*$e(a*gt)),jo(n,t,l,r*.74,o+.73*u,s==="nightbolt"),n.restore();s==="nightbolt"?Qo(n,t,1.38*r,.52):re(n,"spark",0,0,r*1.1,.68,t[3],t[0],.24)}else if(s==="cinderwing"||s==="nightveil"){let u=$e(gt*a);for(let h of[-1,1]){let d=h*r*(1.65*u+.34),m=new Path2D;m.moveTo(-l,0),m.quadraticCurveTo(-l*.52,-d,d*.38,d),Pt(n,m,t[0],r*.43),Pt(n,m,t[2],r*.29),Pt(n,m,t[3],r*.09),re(n,"crescent",0,d,1.23*r,-h*.29,t[2],t[0],.12),re(n,"crescent",0,d,r,-h*.29,t[4])}}else if(s==="ashdrift"){mc(n,t,l,r,o);for(let u=0;u<5;u++)ki(n,t,-l*Yt(u),r*(u%2?-1:1)*$e(u+o*6),r*.21)}else if(s==="ember"||s==="duskfire"){km(n,t,l,r*.85,o,s==="duskfire");for(let u=0;u<7;u++){let h=Yt(u),d=h*o*6+u*2.4,m=r*$e(h*gt)*1.43;re(n,"blaze",-h*l,m*Ot(d),r*(.24+.22*h),.1*$e(d),t[s==="ember"?3:1],t[s==="ember"?1:0],.26)}s==="duskfire"&&at(n,-.79*r,0,r*.53,t[0])}else{for(let u of[-1,1]){let h=u*r*(1.36+.82*$e(13*o)),d=new Path2D;d.moveTo(-l,0),d.bezierCurveTo(-l*.73,h*2,-l*.27,-h*2,0,0),Pt(n,d,t[0]+"b0",.52*r),Pt(n,d,t[2],.36*r),Pt(n,d,t[3],.13*r),re(n,"star",-l*.72,u*r*1.22,r*.32,o,t[4])}if(s==="brook"){for(let u=0;u<8;u++)ki(n,t,-Yt(u)*l,r*(u%2?-1:1)*(.62+.82*$e(o*13+u)),r*(.15+.16*Yt(u+3)));ki(n,t,-r*.52,0,r*.79)}else s==="fern"?(Un(n,t,-l*.39,r*.63,r*.92,-.87),Un(n,t,-l*.67,-r*.63,r*.92,.78),Dm(n,t,r*.73,1)):s==="wraith"?Um(n,t,r,1.57):(re(n,"shard",0,0,r*1.28,0,t[2],t[0],.28),re(n,"shard",0,0,r*.84,0,t[4]))}n.restore()}}function Pm(n,e,t,i,r,s,o){if(s<=0||s>=1)return;n.save(),n.translate(e.x,e.y);let a=t.x-e.x,c=t.y-e.y,l=ot(s);n.rotate(Yo(c,a));let u=dc(a,c),h=u*l,d=(o?-1:1)*$e(l*gt)*ji(u*.21,r*5);n.globalAlpha*=1-ot((s-.78)/.22);let m=new Path2D;m.moveTo(0,0),m.quadraticCurveTo(h*.57,d*1.6,h,d),Pt(n,m,i[0]+"bf",.54*r),Pt(n,m,i[2],.39*r),Pt(n,m,i[3],.12*r),nn(n,h,d,r*1.78,i[2]),o?(re(n,"thorn",h,d,1.48*r,.58,i[3],i[0],.16),Un(n,i,h-r*.77,d,r*.73,-.4)):(re(n,"shard",h,d,r*1.46,0,i[3],i[0],.22),re(n,"shard",h,d,r*.79,0,i[4])),n.restore()}function u_(n,e,t,i,r){let{id:s,reduced:o}=e,a=o?.25:r,c=ot(a*3.6);if(i*=o?.72:.88+c*.45,nn(n,0,0,i*1.7,t[2]),s==="brook"){for(let l=0;l<9;l++){let u=(Yt(l)+a*1.4)%1,h=(l-4)*i*.37,d=i*(u*2.17-1.26);re(n,"drop",h,d,i*.28*$e(u*gt),1.67,t[3],t[0])}re(n,"cross",0,-i*a*.36,i*.85,.04,t[2],t[0],.18),re(n,"cross",0,-i*a*.36,i*.63,.04,t[4])}else if(s==="fern")Dm(n,t,i,c);else if(s==="ember"||s==="duskfire"){let l=s==="duskfire",u=e.kindled?1.24:1,h=e.kindled?7:5;for(let d=0;d<h;d++){let m=d/(h-1)-.5,y=(.8+Ot(m*gt)*.55)*u,g=m*i*(l?3-2*c:1.74+c),p=i*(.82-c*y*.61+$e(d+a*6)*.14),f=-gt*.5+m*.41*(l?-1:1);re(n,"blaze",g,p,y*i*.75,f,t[l?0:2],t[l?2:0],.11),re(n,"blaze",g,p+.1*i,y*i*.51,f,t[l?2:3]),re(n,"blaze",g,p+.18*i,y*i*.27,f,t[l?3:4])}l&&pc(n,t,i*(.47+.4*c),a*3)}else if(s==="voltclaw"){for(let l=0;l<4;l++)n.save(),n.rotate(l*gt*.5+.43*a),n.translate(i*.96,i*.96),jo(n,t,i*1.92,i*.26,a*.48+l,!1),n.restore();re(n,"spark",0,0,i*.83,0,t[2],t[0],.22),re(n,"spark",0,0,i*.65,0,t[4])}else if(s==="ashdrift"){for(let l=0;l<6;l++){let u=l*2.4+a*.66,h=i*(.44+.16*Yt(l)),d=Ot(u)*i*.9,m=$e(u)*i*.53-a*i*.55;ki(n,t,d,m,h),re(n,"star",d+h*.46,m-h*.66,h*.45,u,t[3])}re(n,"drop",0,-i*.12,i*.74,gt*.5,t[3],t[0],.14),re(n,"drop",0,-i*.1,i*.41,gt*.5,t[4])}else if(s==="wraith")for(let l of[-1,1,0])n.save(),n.translate(i*l*.58,i*.12*l*l),n.rotate(l*.57),Um(n,t,i*(l?.81:1.08),0),n.restore();else if(s==="umbra"){for(let l=0;l<3;l++){let u=l*$o/3+a*3;re(n,"crescent",i*.45*Ot(u),i*.45*$e(u),i*.95,u+.61,t[2],t[0],.17),re(n,"crescent",i*.46*Ot(u),i*.46*$e(u),i*.79,u+.61,t[3])}re(n,"shard",0,0,i*.82,gt*.5,t[3],t[0],.11)}else if(s==="nightveil")for(let l=0;l<3;l++)Qo(n,t,i*1.05,l*gt*.33+a);else Qo(n,t,i*1.42,-.11),Qo(n,t,i*1.42,1.46),s==="nightbolt"?re(n,"spark",0,0,i*.94,0,t[3],t[0],.15):re(n,"blaze",0,0,i*.63,-1.51,t[3],t[1],.13)}function Im(n,e,t,i,r,s=!1){let{move:o,id:a,p:c,reduced:l}=e,u=o==="ultimate"&&!s,h=Ko((c-qt)/(1-qt)),d=1-(1-h)**3;if(n.save(),n.translate(i.x,i.y),n.globalAlpha*=1-ot((h-.31)/.69),e.dodged&&!s){if(!l)for(let p of[-1,1])re(n,"crescent",p*r*(.64+d),0,r*.9,p<0?gt:0,t[3],t[1]);n.restore();return}if(o==="signature"){if(u_(n,e,t,r,h),!l){let p=r*(1-ot(h*4.3));p>.5&&pc(n,t,p*.83,.34);for(let f=0;f<(s?4:8);f++){let w=f*2.4,b=r*(1-.83*h)*(.13+.13*Yt(f+4)),x=r*(.37+d*(1.47+Yt(f)*.74));re(n,f%2?"shard":"star",Ot(w)*x,$e(w)*x,b,w,t[3],t[1],.18)}}n.restore();return}if(l){o==="mark"?(gc(n,t,0,0,r*.76,0),kh(n,t,Jo[e.element||""]||a,0,0,r*.49)):u?(Dh(n,a,t,r*.59,.14),re(n,"star",0,0,r*.18,0,t[4])):o==="attack"?re(n,"slash",0,0,r*.81,-.21,t[3],t[0],.18):re(n,"star",0,0,r*.37,.24,t[3],t[0],.14),n.restore();return}let m=r*(.47+.7*d);if(u&&(n.save(),n.translate(0,r*d*.42),Dh(n,a,t,m*.86*(1-.25*ot((h-.43)/.46)),h),n.restore()),!u&&o!=="attack"&&o!=="mark"&&jv(n,e,t,r,h),o==="mark")at(n,0,0,r*(.69+d*.42),t[0]+"ab"),gc(n,t,0,0,r*(.69+d*.42),h*.78),kh(n,t,Jo[e.element||""]||a,0,0,r*.78);else if(o==="attack")for(let p=-1;p<=1;p++)Qo(n,t,r*(p?.97:1.34),-.07+p*.26);else if(u&&a==="umbra")at(n,0,0,m*1.48,t[3],1.7*(1-h));else for(let p of[.05,gt+.05])at(n,0,0,m*1.31,t[0]+"88",2.45*(1-h),p+h,p+h+1.93),at(n,0,0,m*1.31,t[3],1.65*(1-h),p+h,p+h+1.93);for(let p=0;p<(s?4:u?14:8);p++){let f=p*2.39996,w=r*(.38+d*(1.27+Yt(p*4)*.91)),b=r*(1-.87*h)*(.09+.089*Yt(p)),x=Ot(f)*w,M=$e(f)*w+h*h*r*.61;p%3===1?re(n,"star",x,M,b,f+h,t[4],t[1],.15):a==="fern"?Un(n,t,x,M,b*1.12,f+h*3):a==="brook"?ki(n,t,x,M,b*.66):a==="ashdrift"?at(n,x,M,b*.81,t[2],b*.32):re(n,"shard",x,M,b*1.46,f,t[3],t[1],.17)}let y=r*(1-ot(h*2.41)),g=u&&a==="umbra"?.36:o==="mark"||o==="attack"?.46:.77;y>.5&&pc(n,t,y*g,-.31),n.restore()}function Nm(n,e){let{id:t,p:i,source:r,target:s,size:o,move:a,reduced:c,others:l}=e;if(!(i>0&&i<1&&o>0))return;let u=s.x-r.x,h=s.y-r.y,d=a==="signature",m=a==="ultimate",y=Jo[e.element||""],g=d&&o_[t]||a==="mark"&&rs[y]||a==="skill"&&t==="cinderwing"&&rs.ashdrift||rs[t]||rs.ember,p=ss(11,ji(o*.104,21))*(m?1.32:a==="skill"||d?1:a==="mark"?.8:.67);if(n.save(),n.lineJoin=n.lineCap="round",!c){if(d&&t==="nightveil"&&e.home){let f=ot((i-.12)/.14)*(1-ot((i-.33)/.17))+ot((i-.67)/.12)*(1-ot((i-.81)/.19));a_(n,g,e.home,p*2.55*f,i)}if(i<.31){let f=ot(i/.13)*(1-ot((i-.14)/.17));n.save(),n.translate(r.x,r.y),n.globalAlpha*=f,m&&e_(n,g,p,i),pc(n,g,p*.68*f,.25),n.restore()}if(d&&t==="brook"){Lm(n,g,s,p,i);for(let f of l)Lm(n,g,f,p*.85,i)}else if(i>.37&&i<qt+.12)for(let f of l)s_(n,e,g,f,p*.68);if(i>.12&&i<qt+.095&&(d&&e.self?l_(n,e,g,p):(n.save(),n.translate(r.x,r.y),n.rotate(Yo(h,u)),e.dodged&&(n.globalAlpha*=1-ot((i-.34)/.23)),d?c_(n,e,g,dc(u,h),p):r_(n,e,g,dc(u,h),p),n.restore())),e.caster&&d&&t==="umbra"&&i>=qt)for(let f of e.dodged?l:[s,...l])Pm(n,f,e.caster,g,p*.83,(i-qt)/.4,!1);if(e.caster&&e.reflections?.length)for(let f of e.reflections)Pm(n,f,e.caster,rs.fern,p*.98,(i-qt)/.19,!0)}if(i>=qt){Im(n,e,g,s,p*1.47);for(let f of l)Im(n,e,g,f,p*.94,!0);if(e.critical&&!e.dodged&&n_(n,e,p*(m?1.73:1.49)),e.shattered?.length&&!c){let f=Ko((i-qt)/.32);for(let w of e.shattered)for(let b=0;b<6;b++){let x=b*$o/6+.38,M=p*(.6+(1-(1-f)**3)*2);re(n,"shard",w.x+M*Ot(x),w.y+M*$e(x)+f*f*p,p*.81*(1-f),x+f*2,"#adffff","#3255b2",.16)}}if(e.caster&&e.reflections?.length){n.save(),n.translate(e.caster.x,e.caster.y),n.globalAlpha*=1-ot((i-.76)/.19);for(let f of[-1,1])re(n,"thorn",-f*p*.35,p*.62,p*1.44,f<0?-1.58:0,rs.fern[3],rs.fern[0],.16);n.restore()}}n.restore()}var gt,$e,Ot,ji,ss,dc,Yo,$o,qt,Ko,ot,Yt,rs,Qv,Ih,xc,Jo,i_,Dh,o_,Fm=Ye(()=>{Cm();({PI:gt,sin:$e,cos:Ot,min:ji,max:ss,hypot:dc,atan2:Yo}=Math),$o=gt*2,qt=.57,Ko=n=>ji(1,ss(0,n)),ot=n=>(n=Ko(n),n*n*(3-2*n)),Yt=n=>(n+1)*.61803399%1,rs={ember:["#922340","#eb3419","#ff8c11","#ffe052","#fffbe1"],brook:["#153d9b","#067be3","#06d2f5","#83fff5","#f5fffe"],fern:["#114b45","#008143","#6dcd18","#cfff52","#ffffc8"],voltclaw:["#4c2868","#ce640f","#ffbc08","#ffef51","#fffdea"],ashdrift:["#463a60","#7a7092","#bbb0ce","#ffdac3","#fff4e7"],cinderwing:["#432546","#9b2536","#ff551f","#ffac3f","#ffefab"],duskfire:["#391433","#670849","#f42341","#ff773a","#ffdb89"],nightveil:["#162450","#2858aa","#2dcafa","#8fffff","#efffff"],wraith:["#221746","#6535b6","#bb92fa","#71fff0","#ebffff"],nightbolt:["#1e163e","#5330b1","#b559fc","#ffe353","#ffffca"],umbra:["#170b37","#571370","#c933a9","#ffd366","#fff7bf"]};Qv={star:"M-1 0Q-.12 -.07 0 -1.45Q.11 -.12 1 0Q.12 .07 0 1.45Q-.11 .12 -1 0",drop:"M-1 0Q.7 -1.05 .95 0Q.69 1.05 -1 0",leaf:"M-1 0Q-.38 -1.1 1 0Q-.35 1.1 -1 0",vein:"M-1 0Q-.39 -.92 1 0Q.03 -.18 -1 0",slash:"M-1 -.85Q.32 -.15 .83 1Q.16 .21 -1 -.85",shield:"M0 -1.1 Q.45 -.75 .91 -.78 Q.98 .51 0 1.12 Q-.98 .51 -.91 -.78 Q-.45 -.75 0 -1.1",cross:"M-.32 -.89H.32V-.32H.89V.32H.32V.89H-.32V.32H-.89V-.32H-.32Z",spark:"M.46 -1.19L-.88 .24H-.21L-.48 1.14L.83 -.32H.17Z",crystal:"M0 -1.27L.51 -.39L.36 .54L0 .92L-.36 .54L-.51 -.39Z",facet:"M0 -1.27L.51 -.39L0 -.18L-.51 -.39Z",shard:"M-1 0L.28 -.34 1 0 .25 .32Z",blaze:"M.5 -.7Q-.32 -.94 -1 -.12Q-.75 -.22 -.52 -.14Q-.85 0 -.93 .36Q-.38 .12 0 .37Q.4 .62 1 .25Q.54 .35 .39 -.01Q.62 -.03 .82 -.32Q.56 -.18 .22 -.38Q.16 -.51 .5 -.7",crescent:"M-.18 -1C.92 -.72 .92 .72 -.18 1C.23 .68 .23 -.68 -.18 -1",crown:"M-.55 -.76L-.75 -1.38L-.27 -1.1L0 -1.73L.27 -1.1L.75 -1.38L.55 -.76Q0 -.97 -.55 -.76Z",feather:"M0 0C.44 -.22 .80 -.8 1 -.99Q.95 -.41 .60 -.19Q.75 -.24 .82 -.24Q.54 .18 0 0Z",thorn:"M0 0Q.8 -.26 .98 -.84Q.91 .28 0 0"},Ih={};xc=n=>Ko((n-.12)/(qt-.12));Jo={Fire:"ember",Water:"brook",Nature:"fern",Electric:"voltclaw",Smoke:"ashdrift",Dark:"nightveil"};i_={stamp:re,halo:nn,circle:at,leaf:Un,bubble:ki,eclipse:Uh,bolt:jo,seed:Yt,ease:ot},{crest:Dh}=Em(i_);o_={brook:["#064e69","#048482","#1de8ba","#9affee","#f9ffff"],ashdrift:["#302352","#66428b","#9b5dc4","#c1fa83","#f5ffbf"],wraith:["#292664","#3255b2","#58cdff","#adffff","#ffffff"]}});function Bm(n,e,t,i){let r=n.find(m=>m.delta<0&&!m.upkeep),s=m=>n.some(y=>y.label===m),o=i&&(s("Ward")||s("Veil")),a=i&&s("Dodge"),c=!!r&&r.label==="Reflect",l=!!r?.critical,u=r?Fn(1,-r.delta/e):0,h=r?(.26+Math.sqrt(u)*.96)*(t?1:.7)*(o?.6:l?1.25:1):0,d=!i&&(s("Thorns")||s("Ward")||s("Veil")||n.some(m=>m.delta>0));return{events:n,hit:r,guard:o,dodge:a,reflect:c,critical:l,force:h,help:d}}function Om(n,e,t,i,r,s,o,a,c,l,u,h,d,m,y){let g=c==="attack",p=c==="ultimate",f=c==="mark",w=e.x-n.x,b=e.y-e.w*.39-(n.y-n.w*.39),x=gn(1,d_(w,b)),M=n.w,_=s&&!h,T=_?u<.17?u*.235/.17:u<.48?.235+(u-.17)*.39/.31:.625+(u-.48)*.375/.52:r,E=_?Nn(u,0,.135,.31):0,v=_?Nn(u,.135,g?.5:.38,.885):0,S=_?Nn(u,.67,.84,.99):0,A=_&&t==="nightveil"&&c==="signature",R=A?Nn(u,.15,.32,.48)+Nn(u,.65,.8,.98):0,I=A?wr((u-.3)/.05)*(1-wr((u-.78)/.05)):0,B=g?.44:p?.14:l?.07:f?.1:.25,z=v*(p?.156:l?.1:g?.055:f?.028:.07),N=v*Fn(M*B,x*(g?.235:.16))-Fn(x*.08,M*.05)*(E+S*.34)+I*x*.235,D=a.reflect?.71:.57,G=h?0:a.force*Nn(u,D,D+.085,.93),U=G-(h?0:.16*a.force*Nn(u,.765,.895,1)),O=h||!a.dodge?0:Nn(u,.36,.565,.88),$=h||!a.guard?0:Nn(u,.32,.53,.78),se=h||!a.help?0:Nn(u,.52,.71,.96),de=o&&!h?wr((u-.73)/.255):0,oe=.113*U+.07*de,Q=M*(1-de*.99)*(1-R*.999),j=n.x+w/x*(N-oe*M)-i*M*(O*.13+.023*U),pe=n.y+b/x*(N-oe*M),ae=(z-.027*E-.021*S+.079*G+.135*O-.024*$+.043*se+.14*de+.4*R)*M,Me=Math.atan2(b,Math.abs(w)+1)*.15*v-.073*E+.05*S-.164*U+.058*$+.09*O-.065*se+.68*de,yt=i*Me,F=9*E-12*v+18*O+8*G+5*$+11*de,je=Q*((_?.51:.475)+gn(0,-Me)*.57),Fe=Q*(.43+gn(0,Me-.08)*.45),De=i===1?je:Fe,Ae=i===1?Fe:je,ht=Q*((t==="umbra"?.8:.75)+Math.abs(Me)*.3),Ee=Ui(j,De+2,y-Ae-2),Xe=Ui(pe-ae,d+ht,m-Q*.16);return{gone:de,hidden:R,lift:n.y-Xe,move:{id:t,x:Ee,y:Xe,w:Q,dir:i,pose:_?"strike":"idle",p:T,tilt:yt,yaw:F,left:De,right:Ae,height:ht}}}function zm(n,e,t,i,r,s,o,a){let{w:c,h:l,top:u,bottom:h}=n,d=s==="ultimate",m=s==="signature",y=Nn(r,.02,.45,.965),g=Nn(r,.57,.616,.82),p=d?.086:m?.049:s==="mark"?.019:.03,f=a?0:Fn(1.45,o.force),w=1+y*p+g*f*(o.critical?.049:d?.036:.018),b=c,x=0,M=l,_=0;for(let{move:k,a:N}of e){b=Fn(b,k.x-k.left,N.x-N.w*.425),x=gn(x,k.x+k.right,N.x+N.w*.425),M=Fn(M,k.y-k.height);let D=Math.abs(N.x-c/2)>n.dockWidth/2+17;_=gn(_,k.y+.08*k.w,Fn(h,N.y+.19*N.w+(D?14:33)))}let T=gn(1,Fn(w,(c-4)/gn(1,x-b),(h-u)/gn(1,_-M))),E=wr((r-.21)/.36),v=t.x+(i.x-t.x)*E,S=(t.y-.4*t.w)*(1-E)+(i.y-.4*i.w)*E,A=g*f*(o.critical?3.4:d?2.8:1.65),R=(c/2-v)*(T-1)+h_(92*r)*A,I=(l/2-S)*(T-1)+f_(81*r)*A*.8,B=Ui(R,2-b+(c/2-b)*(T-1),c-2-x+(c/2-x)*(T-1)),z=Ui(I,u-M+(l/2-M)*(T-1),h-_+(l/2-_)*(T-1));return{scale:T,x:B,y:z,vignette:(d?.32:o.critical?.19:0)*y}}function p_(n,e,t){let{events:i,hit:r,critical:s,guard:o,reflect:a}=n,c=i.filter(_=>_.upkeep),l=-c.reduce((_,T)=>_+T.delta,0),u=i.reduce((_,T)=>_+gn(0,T.delta),0),h=i.find(_=>!_.upkeep&&["Thorns","Freeze","Poison","Cleanse","Shatter","Kindle","Detonate","Pierce","Stun","Immune","+1 focus","\u22121 focus"].includes(_.label))?.label,d=i.find(_=>["Dodge","Veil","Ward","Haze","Burn"].includes(_.label))?.label,m=u?"+"+u:r?"\u2212"+Math.abs(r.delta):l?"\u2212"+l:h||d;if(!m)return;let y=a&&u?"\u2212"+Math.abs(r.delta):"",g=r?.factor??1,p=g!==1&&!s?"\xD7"+g:"",f=e?a?"Reflect KO":"KO":a?"Reflect":o?"Guard":l&&!r&&!u?c[0].label:(r||u?h:"")||p,w=l&&(r||u)?"\u2212"+l:"",b=[s?"CRIT":"",f,y||w].filter(Boolean).join(" \xB7 "),x=e||a?Di.coral:s?Di.gold:u?Di.green:g>1?Di.gold:Di.ice,M=s?Di.gold:u?Di.green:r||l?t?"#fff1ac":"#ffbea3":Di.ice;return{title:b,value:m,color:x,ink:M,numeric:!!(r||l||u)}}function Vm(n,e,t,i,r,s,o){if(t<.57)return;let{scale:a,x:c,y:l}=o,{top:u,w:h,h:d,bottom:m}=s,y=i?.5:(t-.57)/.43,g=(w,b,x)=>b+(w-b-x)/a,{tall:p}=s,f=g(u+3,d/2,l);for(let w of e){let{a:b,reaction:x,primary:M,ko:_,move:T}=w;if(!x.events.length)continue;let E=p_(x,_,w.s!==r);if(!E)continue;let{title:v,value:S,color:A,ink:R,numeric:I}=E,B=b.w<100,z=i?1:1+.11*Nn(y,0,.145,.44),k=Ui(b.w*(M?.22:.18),B?16:20,M?34:28)*(I?1:.77)*(x.critical?1.12:1),N=Ui(k*.46,10,14),D=Fn(gn(60,b.w*.87),h*.3);n.save(),n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",n.font="900 "+N+"px system-ui,sans-serif";let G=v?Fn(D,n.measureText(v).width+12):0,U=v?N+6:0,O="900 "+k+"px system-ui,sans-serif";n.font=O;let $=gn(G,Fn(D,n.measureText(S).width))*.5*z+3,se=g(3,h/2,c)+$,de=g(h-3,h/2,c)-$,oe=.14*wr(y/.87),{reserve:Q}=w,j=p&&Q&&w.s===1,pe=!p&&Q&&m-u<430,ae=j?b.y+b.w*(.34-oe)+41+U+k*.45:b.y-b.w*((pe?.46:.97)+oe),me=Fn(g(m-8,d/2,l)-k/2,gn(ae,f+(U+k*.54)*z)),Me=Ui((me-ae)/gn(1,b.w*.29),0,1),yt=pe?Math.sign(h/2-b.x)*.585:!p&&!Q?T.dir*.055:j?0:-T.dir*(.035+Me*.16),F=Ui(b.x+yt*b.w,se,de);if(n.translate(F,me),n.scale(z,z),n.globalAlpha=1-wr((y-.78)/.22),n.lineWidth=gn(3.5,k*.16),n.strokeStyle=Di.navy,n.strokeText(S,0,0,D),n.fillStyle=R,n.fillText(S,0,0,D),v){let je=-k*.56-U/2;n.lineWidth=1.25,n.strokeStyle=A,n.fillStyle=Di.navy,n.beginPath(),n.roundRect(-G/2,je-U/2,G,U,6),n.fill(),n.stroke(),n.font="900 "+N+"px system-ui,sans-serif",n.fillStyle=A,n.fillText(v,0,je,G-8)}n.restore()}}var gn,Fn,h_,f_,d_,Ui,wr,Nn,Di,Hm=Ye(()=>{({max:gn,min:Fn,sin:h_,cos:f_,hypot:d_}=Math),Ui=(n,e,t)=>gn(e,Fn(t,n)),wr=n=>Ui(n,0,1)**2*(3-2*Ui(n,0,1)),Nn=(n,e,t,i)=>wr((n-e)/(t-e))*(1-wr((n-t)/(i-t)));Di={gold:"#ffda63",green:"#98ffc1",ice:"#b8f6ff",coral:"#ffa483",navy:"#0b2442"}});function Fh(n){return document.getElementById(n)}async function Xm(n,e){let t=Fh("floor"),i=Fh("magic"),r=document.getElementById("scene"),s=document.getElementById("field"),o=document.getElementById("sky"),a=t.getContext("2d"),c=i.getContext("2d"),l=new Image;l.src="../combat/ring.webp",await l.decode();let u=document.createElement("canvas");u.width=l.naturalWidth,u.height=l.naturalHeight;let h=u.getContext("2d");"filter"in h&&(h.filter="saturate(72%) brightness(.94)"),h.drawImage(l,0,0),h.globalCompositeOperation="source-atop",h.fillStyle="#223a721a",h.fillRect(0,0,u.width,u.height);let d=0,m=0,y=0,g=!1,p,f=0,w=0,b=1,x="",M=0,_,T=0;function E(){f=r.clientWidth,w=r.clientHeight,d=document.getElementById("top")?.getBoundingClientRect().bottom??0;let A=document.getElementById("dock")?.getBoundingClientRect();m=A?.top??w,y=A?.width??f,g=document.getElementById("board")?.dataset.axis==="tall",b=Wm(devicePixelRatio||1,2,Math.sqrt(15e5/(f*w)));for(let R of[t,i])R.width=Math.round(f*b),R.height=Math.round(w*b),R.getContext("2d").setTransform(b,0,0,b,0,0);x=""}async function v(A){let R=++M,I=document.createElement("canvas");I.id="actors",I.setAttribute("aria-hidden","true");let B;if(A)B=await fc(I);else{try{B=Tm(I)}catch{return v(!0)}I.addEventListener("webglcontextlost",z=>{z.preventDefault(),R===M&&v(!0)})}if(R!==M){B.dispose();return}p?.dispose(),p=B,Fh("actors").replaceWith(I),document.body.dataset.mode=A?"sprites":"live",x="",e()}E(),await v(n);function S({slots:A,state:R,active:I,target:B,clock:z,low:k,cast:N,highlights:D}){let G=k?0:z,U=N?.beat,O=U?.actor,$=U?.side,se=k?N?.p>=.57?.61:0:N?.p??0,de=U?.targetSide??1-$,oe=!!U&&de===$,Q={w:f,h:w,top:d,bottom:m,dockWidth:y,tall:g},j=[I,B,k,D?.flat().join(","),...A.flat().map(xe=>xe.x+","+xe.y+","+xe.w),...R.teams.flat().map(xe=>xe.hp)].join("/");if(U&&U===_&&se===T&&j===x)return;let pe=!!U||!!_||j!==x;x=j,_=U,T=se,pe&&a.clearRect(0,0,f,w);let ae=[];for(let xe=0;xe<2;xe++)for(let Ve=0;Ve<3;Ve++){let P=R.teams[xe][Ve];if(!P.hp)continue;let C=A[xe][Ve],q=!!U&&xe===$&&Ve===O,ee=!!U&&xe===de&&Ve===U.target,ne=U?.events.filter(Le=>Le.side===xe&&Le.index===Ve)??[],K=Bm(ne,P.max,ee,xe!==$),Se=!!U&&!U.after.teams[xe][Ve].hp,ce=A[1-xe][xe===0?B:I],Re=k?ce:q&&(!oe||Ve!==U.target)?A[de][U.target]:U&&xe!==$?A[$][O]:ce,Ie=Re.x>C.x+10?1:Re.x<C.x-10||xe?-1:1,ue=(G/3+.17*Ve+.32*xe)%1,ye=Om(C,Re,P.id,Ie,ue,q,Se,K,U?.move,oe,se,k,d,m,f),He=ye.gone>.38||ye.hidden>.62?null:D?.[xe]?.[Ve]??null;ae.push({s:xe,i:Ve,move:{...ye.move,highlight:He},a:C,acting:q,dir:Ie,gone:ye.gone,lift:ye.lift,reaction:K,ko:Se,primary:ee,reserve:A[xe].some(Le=>Le.w>C.w)})}let me=ae.find(xe=>xe.primary),Me=me&&!k?zm(Q,ae,A[$][O],me.a,se,U.move,me.reaction,oe):{scale:1,x:0,y:0,vignette:0},yt=me&&!k?"translate("+Me.x+"px,"+Me.y+"px) scale("+Me.scale+")":"";if((yt||r.style.transform)&&(r.style.transform=yt,s&&(s.style.transform=yt),o&&(o.style.boxShadow=Me.vignette?"inset 0 0 "+Wm(f,w)*.35+"px rgba(10,21,71,"+Me.vignette+")":"")),ae.sort((xe,Ve)=>Number(xe.acting)-Number(Ve.acting)||xe.a.y-Ve.a.y),pe)for(let{a:xe,s:Ve,i:P,gone:C,dir:q,lift:ee,move:ne}of ae){let K=!U&&P===(Ve?B:I)&&ne.highlight,Se=xe.w*.973;a.save(),a.translate(xe.x,xe.y),a.scale(q,1),a.globalAlpha=1-C,a.drawImage(u,-Se*.5,-Se*.268,Se,Se*.75),K&&(a.strokeStyle=K,a.lineWidth=Gm(1.4,Se*.013),a.globalAlpha*=.82,a.beginPath(),a.ellipse(0,0,Se*.446,Se*.215,0,0,m_*2),a.stroke()),a.translate(.012*Se+q*(ne.x-xe.x)*.38,0),a.scale(Se*.39,Se*.091);let ce=a.createRadialGradient(0,0,0,0,0,1);ce.addColorStop(0,"#0c1945bf"),ce.addColorStop(.55,"#122c606e"),ce.addColorStop(1,"#09143200"),a.globalAlpha*=Gm(.24,1-4*ee/Se),a.fillStyle=ce,a.fillRect(-1,-1,2,2),a.restore()}let F;try{F=p.render(f,w,b,ae.map(xe=>xe.move))}catch(xe){if(document.body.dataset.mode!=="live")throw xe;r.dataset.recovering||(r.dataset.recovering="yes",v(!0).finally(()=>delete r.dataset.recovering));return}if(c.clearRect(0,0,f,w),!U)return;let je=ae.map(({move:xe})=>({x:xe.x,y:xe.y-xe.w*.4})),Fe=ae.findIndex(xe=>xe.acting),De=ae.findIndex(xe=>xe.s===de&&xe.i===U.target),Ae=je.filter((xe,Ve)=>ae[Ve].s===de&&Ve!==De&&U.events.some(P=>P.side===de&&P.index===ae[Ve].i&&!P.upkeep&&(oe?P.delta>0||P.label==="Cleanse":P.delta<0||P.label==="Haze"||P.label==="Poison"))),ht=!oe&&U.events.some(xe=>xe.side===de&&xe.index===U.target&&xe.label==="Dodge"),Ee=U.events.some(xe=>xe.label==="Reflect"&&xe.delta<0)?je.filter((xe,Ve)=>ae[Ve].s!==$&&R.teams[1-$][ae[Ve].i].thorns&&U.events.some(P=>P.side!==$&&P.index===ae[Ve].i&&P.delta<0&&!P.upkeep)):[],Xe=je.filter((xe,Ve)=>U.events.some(P=>P.label==="Shatter"&&P.side===ae[Ve].s&&P.index===ae[Ve].i));Fe>=0&&De>=0&&Nm(c,{id:ae[Fe].move.id,move:U.move,p:se,source:F[Fe],target:ht?{x:ae[De].a.x,y:ae[De].a.y-ae[De].a.w*.4}:je[De],critical:!!U.critical,element:U.element??Wt(ae[Fe].move.id).moves[U.move].element,caster:je[Fe],self:Fe===De,home:{x:ae[Fe].a.x,y:ae[Fe].a.y-ae[Fe].a.w*.4},reflections:Ee,shattered:Xe,kindled:U.events.some(xe=>xe.label==="Kindle"||xe.label==="Detonate"),dodged:ht,others:Ae,size:ae[De].a.w,reduced:k}),Vm(c,ae,se,k,$,Q,Me)}return{draw:S,resize:E,renderer:v}}var Gm,Wm,m_,Zm=Ye(()=>{Lh();Fm();pa();Hm();({max:Gm,min:Wm,PI:m_}=Math)});function Bh(n,e){return e?.31:n==="ultimate"?1.52:n==="attack"?.82:1.08}function qm(n,e,t,i){let r=Bh(n.beat.move,i),s=n.p*r+e*t;if(!n.hit&&s>=.57*r)return n.hit=!0,n.p=i||n.soft?Math.min(1,s/r):.61,n.hold=i||n.soft?0:n.beat.critical?.096:n.ko?.082:n.beat.move==="ultimate"?.072:.032,!0;let o=i?0:Math.min(n.hold||0,e*t);return n.hold=i?0:Math.max(0,(n.hold||0)-o),n.p=Math.min(1,(s-o)/r),!1}var Oh=Ye(()=>{});function Qm(n,e){let t=n.map(r=>({id:r,dealt:0,healed:0,saved:0,assists:0,criticals:0,points:0})),i=r=>t.find(s=>s.id===r);for(let r of e)for(let s of r.beats){let o=s.side===0?t[s.actor]:null;if(o){if(s.critical){o.criticals++;let a=i(s.setupBy);a&&a!==o&&a.assists++}s.interrupted&&o.assists++}for(let a of s.events){if(a.side===1&&a.delta<0){let c=a.upkeep||a.label==="Reflect"?i(a.source):o;c&&(c.dealt-=a.delta)}if(a.side===0&&(a.delta>0&&o&&(o.healed+=a.delta),a.saved)){let c=i(a.source);c&&(c.saved+=a.saved)}}}for(let r of t)r.points=r.dealt+r.healed+r.saved+12*r.assists;return t.sort((r,s)=>s.points-r.points)}var Ym=Ye(()=>{});function Jm(){let n=document.createElement("canvas"),e=new Image;return e.src="../combat/ring.webp",Promise.all([fc(n),e.decode().catch(()=>{})]).then(([t])=>({layer:n,stone:e,sprites:t})).catch(()=>null)}function $m(n,e,t,i,r){let s=n.getContext("2d"),o=420,a=172,c=2;n.width=o*c,n.height=a*c,s.scale(c,c);let l,u,h,d=!1,m=0,y=0,g=0;function p(b,x,M){s.beginPath();for(let _=0;_<8;_++){let T=_*Math.PI/4,E=_%2?M*.32:M;s.lineTo(b+Math.sin(T)*E,x+Math.cos(T)*E*1.22)}s.closePath(),s.fill()}function f(b){s.clearRect(0,0,o,a),s.save(),s.translate(210,91),s.scale(1,.46);let x=s.createRadialGradient(0,0,6,0,0,173);if(x.addColorStop(0,t?"#fffad8":"#d0ecff"),x.addColorStop(.39,t?"#ffd477c2":"#95c1ff99"),x.addColorStop(1,"#227fff00"),s.fillStyle=x,s.fillRect(-175,-175,350,350),s.restore(),t){s.save(),s.translate(210,100),s.rotate(b*.085);let _=s.createRadialGradient(0,0,25,0,0,198);_.addColorStop(0,"#fffbdc59"),_.addColorStop(1,"#ffffde00"),s.fillStyle=_;for(let E=0;E<16;E++)s.rotate(Math.PI/8),s.beginPath(),s.moveTo(0,0),s.lineTo(226,-12),s.lineTo(226,19),s.fill();s.restore();let T=s.createLinearGradient(0,0,0,34);T.addColorStop(0,"#fff"),T.addColorStop(1,"#fff0"),s.globalCompositeOperation="destination-out",s.fillStyle=T,s.fillRect(0,0,o,34),s.globalCompositeOperation="source-over"}let M=[1,2,0].map(_=>{let T=!_,E=T?210:_===1?68:352,v=T?145:117,S=T?168:115,A=b-(T?.24:_===1?0:.47),R=Math.max(0,Math.min(1,A/.63)),I=t?Math.sin(R*Math.PI)*(T?16:10):0,B=S*1.26;u.naturalWidth&&s.drawImage(u,E-B*.5,v-B*.268,B,B*.75),s.fillStyle="#0e254c55",s.beginPath(),s.ellipse(E,v,S*.29-I*.36,6,0,0,Math.PI*2),s.fill();let z=t&&T&&A>0&&A<1.09;return{id:e[_],dir:_===2?-1:1,x:E,y:v-I,w:S,pose:z?"strike":"idle",p:z?A/1.09:(b/3.1+.21*_)%1,tilt:t?-I*.006*(_===2?-1:1):0,highlight:T&&t?"#ffdf75":null}});if(h?.render(o,a,c,M),h&&s.drawImage(l,0,0,o,a),!!t)for(let _=0;_<36;_++){let T=(_*137.51+21+8*Math.sin(b*2+_))%o,E=(_*61+b*(15+_%6*4))%a;if(E>37&&E<137&&Math.abs(T-210)<65)continue;let v=Math.sin(b*4+_)*.4+.65;s.fillStyle=_%3?"#ffe692":"#ffffec",p(T,E,(2+_%4)*v)}}function w(b){if(d)return;!(document.hidden||document.querySelector("dialog[open]:not(#result)"))&&(!y||b-y>=40)&&(y&&(g+=Math.min(.08,(b-y)/1e3)),y=b,f(i()?2:g)),i()||(m=requestAnimationFrame(w))}return r.then(b=>{if(d){b?.sprites.dispose();return}if(!b)throw Error("Portrait fallback");l=b.layer,u=b.stone,h=b.sprites,f(i()?2:0),n.dataset.ready="true",i()||(m=requestAnimationFrame(w))}).catch(()=>{d||(n.hidden=!0,n.insertAdjacentHTML("afterend",'<div class="endteam">'+[1,0,2].map(b=>'<img src="../bloodline/'+e[b]+'.webp" alt="">').join("")+"</div>"))}),()=>{d=!0,cancelAnimationFrame(m),h?.dispose(),h=void 0}}var Km=Ye(()=>{Lh()});function e0(){let n,e,t,i,r=-1;function s(a){try{if(!a){let l=e;if(e=void 0,l&&n){let u=n;l.gain.setTargetAtTime(0,u.currentTime,.003),setTimeout(()=>{l.disconnect(),!e&&u.state==="running"&&u.suspend&&u.suspend().catch(()=>{})},22)}return}let c=window.AudioContext||window.webkitAudioContext;if(!c)return;if(!n||n.state==="closed"){n=new c,e=void 0,i=void 0,r=-1,t=n.createBuffer(1,Math.ceil(1.1*n.sampleRate),n.sampleRate);let l=t.getChannelData(0);for(let u=0;u<l.length;u++)l[u]=2*Math.random()-1}i||(i=n.createDynamicsCompressor(),i.threshold.value=-14,i.knee.value=9,i.ratio.value=7,i.attack.value=.002,i.release.value=.09,i.connect(n.destination)),e||(e=n.createGain(),e.gain.value=.54,e.connect(i)),n.state!=="running"&&n.resume().catch(()=>{})}catch{e=void 0}}function o(a,c="ember",l="attack",u=1,h=!1){if(!e||!n||n.state!=="running"||!t)return;let d=n,m=e,y=t,g=d.currentTime,[p,f,w]=jm[c]??jm.ember,b=a==="cast",x=l==="ultimate",M=l==="signature",_=b?.57*Bh(l,h)/u:a==="tap"||a==="victory"||a==="defeat"?1:(h?.48:1)*(u===2?.62:1);function T(v,S,A,R,I,B=0,z=.006){let k=g+B*_,N=R*_,D=k+N,G=d.createGain();G.gain.setValueAtTime(0,k),G.gain.linearRampToValueAtTime(I,k+Math.min(N*.8,Math.max(.002,z*_))),G.gain.exponentialRampToValueAtTime(I*.002,D),G.connect(m);let U=O=>{O.setValueAtTime(S,k),O.exponentialRampToValueAtTime(A,k+N*.68)};if(v==="air"){let O=d.createBufferSource(),$=d.createBiquadFilter();$.type="bandpass",$.Q.value=.84,U($.frequency),O.buffer=y,O.connect($).connect(G),O.start(k,Math.random()*.1),O.stop(D)}else{let O=d.createOscillator();O.type=v,U(O.frequency),O.connect(G),O.start(k),O.stop(D)}}function E(v,S=0,A=.105,R=.36){T("sine",v*1.008,v,R,A,S),T("sine",v*2.015,v*2,R*.49,A*.26,S)}try{let A=function(R,I,B,z,k,N=0,D=.02){T(R,I,B,z*S,k,v+N*S,D*S)};switch(a){case"tap":if(g-r<.05)return;r=g,T("sine",590,860,.078,.115);return;case"combo":E(880,.055),E(1175,.126,.092,.36);return;case"ko":T("triangle",294,73,.33,.16,.065),T("air",870,170,.32,.38,.08),E(147,.195,.124,.31);return;case"victory":E(p,0,.142,.42),E(f,.115,.134,.4),E(w,.183,.136,.46),T("triangle",p*.5,p*.5,.59,.113,.29,.045),E(p,.3,.105,.55),E(p*1.5,.41,.117,.52),E(p*2,.55,.121,.62),T("air",1e3,3e3,.35,.106,.29,.105);return;case"defeat":[330,294,220,147].forEach((R,I)=>T("triangle",R,R*.99,.48,.115,.135*I,.027));return;case"dodge":T("air",660,3300,.21,.53,0,.055),T("sine",1020,368,.16,.077,.031,.018),T("air",2710,390,.26,.37,.082,.012);return;case"guard":if(c==="fern"&&M){for(let R of[0,1])T("triangle",p*2.5,p,.146,.19,.061*R),T("air",950,410,.113,.56,.061*R);E(p*2,.115,.143,.38)}else T("triangle",310,121,.13,.215),T("air",3360,800,.092,.441),E(730,.013,.126,.35),T("sine",1387,1380,.28,.056,.019);return;case"heal":T("air",510,1690,.36,.26,0,.056),[1,1.25,1.5,2].forEach((R,I)=>E(p*R,.057*I,.114,.41));return}if(b){if(l==="attack"){T("triangle",p*.78,p*.54,.37,.099,.02,.12),T("air",650,3280,.63,.55,.31,.26);return}if(l==="mark"){T("sine",p*.69,p*1.55,.83,.125,.03,.32),T("air",485,1850,.63,.31,.29,.18),E(f,.52,.08,.4);return}x?(T("triangle",p*.42,p,.88,.153,0,.56),T("air",280,2860,.91,.31,0,.67),E(p,0,.111,.51),E(f,.195,.1,.48),E(w,.34,.094,.47)):M&&(E(p,0,.114,.41),E(f,.15,.085,.33))}else{if(l==="mark"&&a!=="critical"){T("triangle",294,134,.129,.154),T("air",2110,640,.16,.29),E(p*1.5,.025,.137,.34);return}let R=x||a==="critical";if(T("sine",R?196:258,R?52:76,R?.36:.21,R?.306:.245,0,.004),T("triangle",440,108,.089,.12),T("air",2190,380,.155,.39),a==="critical"&&(T("air",3490,760,.094,.32,.036),E(988,.032,.092,.24),E(1480,.088,.061,.25)),l==="attack"||l==="mark"){T("sine",p*1.5,p*.92,.13,.092,.024);return}}let v=b?x?.41:M?.21:0:.018,S=b?.95-v:x?.52:M?.42:.35;switch(c){case"ember":A("air",b?430:2150,b?2160:240,1,.65,0,b?.56:.054),A("triangle",p,b?p*1.75:p*.48,.82,.113,.04,.14);for(let R of[0,.24,.37,.71])A("air",2700,890,.145,.31,R);M&&A("triangle",p*1.5,b?p*2:94,.94,.13,.06,.27);break;case"brook":A("air",480,2140,1,.31,0,.32);for(let R=0;R<3;R++)A("sine",p*(.58+R*.185),p*(1.56+R*.24),.38,.137,R*.26,.052);(M||x)&&A("sine",p*2,p*2,.49,.089,.51);break;case"fern":[1,1.5,2].forEach((R,I)=>{A("triangle",p*R*1.4,p*R,.45,.16,.25*I),A("air",880,300,.26,.52,.25*I)});break;case"voltclaw":case"nightbolt":{let R=c==="voltclaw",I=R?[0,.24,.52]:[0,.38];for(let B of I)A("triangle",p*(b?1.3:2),p*.42,.23,.14,B),A("air",3560,790,.18,.42,B);R||A("sine",p*.55,p*.21,1,.164,0,.13),(M||x)&&A("air",3900,540,.25,.43,.72);break}case"cinderwing":for(let R=0;R<3;R++)A("air",b?730:2350,b?3100:310,.47,.45,R*.26,b?.19:.04),A("triangle",p*(1+R*.18),p*.36,.35,.148,R*.26);break;case"duskfire":A("air",b?580:1510,b?1360:220,1,.56,0,b?.58:.055),A("sine",p*1.5,p*.54,.94,.148,.02,.15),A("triangle",b?84:170,b?245:58,.82,.179,.16,.17);break;case"ashdrift":if(A("air",b?470:1810,b?1530:390,1,.58,0,b?.54:.22),A("sine",p*1.5,p*.68,.93,.099,.04,.28),M)for(let R=0;R<4;R++)A("sine",p*(1+R*.13),p*(1.72+R*.26),.26,.118,R*.216);break;case"wraith":A("air",b?680:3600,b?2600:970,1,.38,0,b?.53:.088),M?[1,1.5,2,3].forEach((R,I)=>E(p*R,v+S*.165*I,.094,S*.5)):(A("sine",p*.99,p*1.51,.82,.1,0,.26),A("sine",p*1.01,p*1.49,.81,.094,.07,.24));break;case"nightveil":A("air",b?1800:3150,b?155:420,.91,.55,0,b?.36:.092),A("sine",b?p:p*3,p*.45,.85,.172),A("sine",p*1.014,p*1.5,.74,.085,.24,.23),M&&A("air",515,2700,.36,.34,.63,.16);break;case"umbra":A("air",b?1240:390,b?270:2210,.94,.48,0,.28);for(let R of[1,1.5,2])A("triangle",p*R*(b?2:.67),p*R*(b?1:2),.84,.096,.071*R,.22);x&&!b&&[4,3,2,1].forEach((R,I)=>E(R*p,I*.056,.092,.4));break}}catch{}}return{enable:s,play:o}}var jm,t0=Ye(()=>{Oh();jm={ember:[294,440,587],brook:[440,494,659],fern:[196,294,247],voltclaw:[587,880,740],ashdrift:[330,294,440],cinderwing:[392,494,784],duskfire:[220,165,330],nightveil:[247,370,294],wraith:[370,659,494],nightbolt:[494,370,740],umbra:[147,294,220]}});function n0(){let n=[],e=2;return{reset(){n.length=0,e=2},add(t){return!Number.isFinite(t)||t<=0?!1:e>0?(e--,!1):(n.push(t),n.length>16&&n.shift(),n.length>=6&&n.slice(-6).every(i=>i>=500)?!0:n.length===16&&n.filter(i=>i>=160).length>=12&&n.reduce((i,r)=>i+r,0)>=2500)}}}var i0=Ye(()=>{});function ea(n,e){return n.teams.map((t,i)=>t.map((r,s)=>{let o=e.events.filter(f=>!f.upkeep&&f.side===i&&f.index===s),a=o.find(f=>f.delta<0&&f.factor!==void 0),c=-o.reduce((f,w)=>f+Math.min(0,w.delta),0)||0,l=o.reduce((f,w)=>f+Math.max(0,w.delta),0),u=i!==e.side,h=e.targetSide===i&&e.target===s,d=o.find(f=>f.blocked)?.blocked,m=o.some(f=>f.label==="Dodge")&&u,y=(u?g_:x_).find(f=>o.some(w=>w.label===f)),g=m?"Dodge":d?"No "+d:y||"";return{role:d&&!c&&!m?"blocked":u?h?"primary":c||g?"secondary":"none":h||l||g?"support":"none",main:h,critical:!!a?.critical,status:g,loss:c,gain:l,hp:r.hp-c+l,factor:a?.factor??null}}))}function r0(n,e,t){let i=fo(n,e,t);return n.teams[i].map((r,s)=>{let o=ds(n,{actor:e,move:t,target:s});if(!o)return{plan:null,option:{role:r.hp?"blocked":"none",main:!1,status:"Immune",loss:0,gain:0,hp:r.hp,factor:null}};let a=ea(n,o.beats[0]);return{plan:o,rows:a,option:{...a[i][s],role:"option"}}})}var g_,x_,s0=Ye(()=>{pa();g_=["Stun","Poison","Freeze","Haze","Shatter","Pierce","Kindle","Detonate","\u22121 focus"],x_=["Thorns","Ward","Veil","Cleanse","Dodge","+1 focus","Reflect"]});var U_=I0(()=>{fs();vf();pa();Pf();Nf();Zm();Oh();Ym();Km();t0();i0();s0();Vc();var Ue=n=>document.getElementById(n),h0=n=>Ue(n),xi=n=>Ue(n),xn=(n,e)=>Ue(n).innerHTML=e,ut=(n,e)=>Ue(n).textContent=e,ls=(n,e)=>n.setAttribute("aria-pressed",String(e)),wc=(n,e)=>n.setAttribute("aria-label",e),ta=n=>'<span class="face" style="background-position:'+100*ir.indexOf(n)/(ir.length-1)+'% center"></span>',Tn=e0(),Tc=n0(),Jh=!0,eo=!1,Hh=!1,f0="windfarers-arena-v1",d0=n=>{try{return localStorage.getItem(n)}catch{return null}},p0=()=>new Set(yf(d0("windfarers-bloodline-v2")).roster.map(n=>n.species)),_c=matchMedia("(prefers-reduced-motion:reduce)"),bc=new URLSearchParams(location.search),v_=["ember","brook","voltclaw"],Ar={storm:{name:"Storm",team:["brook","voltclaw","ember"],hint:"Mark a rival with Reedwing. Tap Voltclaw and cast Shock on the same rival for a critical hit."},venom:{name:"Venom",team:["ashdrift","duskfire","cinderwing"],hint:"Use Venom, then Duskfire\u2019s Burst on the poisoned rival."},frost:{name:"Shatter",team:["wraith","ember","nightbolt"],hint:"Freeze a rival, then break the ice with Embertail\u2019s Skill."},guard:{name:"Guard",team:["fern","brook","voltclaw"],hint:"Drag Thorns to the ally facing the counter. Follow up with Rain or Stun."}},Bn=[...v_],yn=0,gi=1,ti=!0,Jt=_c.matches,na=!1;try{let n=JSON.parse(d0(f0)??"{}");da(n.squad,n.arena),Array.isArray(n.squad)&&(Bn=[...n.squad]),yn=n.arena??0,gi=n.speed===2?2:1,ti=n.mute!==!1,Jt=_c.matches||n.low===!0,na=n.sprites===!0}catch{}var zh=bc.get("team");zh&&Object.hasOwn(Ar,zh)&&(Bn=[...Ar[zh].team]);var yc=bc.get("species");yc&&Ir.includes(yc)&&(Bn=[yc,...Bn.filter(n=>n!==yc)].slice(0,3));["0","1","2"].includes(bc.get("arena"))&&(yn=Number(bc.get("arena")));var Nt=document.body.dataset,$h=()=>Nt.motion=Jt?"low":"full";$h();var Ne=da(Bn,yn),Oe={actor:0,target:0,move:"attack"},er,Er,At,Gh,o0=0,Wh=0,Sn=0,wn=null,xt=null,io=[],a0=0,sa=[[],[]],Mc=[],tr=()=>!!document.querySelector("dialog[open]"),ro=()=>Nt.phase==="ready"&&!tr(),Tr=()=>Ne.teams[0][Oe.actor],ia=n=>fo(Ne,Oe.actor,n),Cr=0;function oo(){try{localStorage.setItem(f0,JSON.stringify({squad:Bn,arena:yn,speed:gi,mute:ti,low:Jt,sprites:na}))}catch{as("Settings will last for this visit.")}}function ao(n){let e=h0(n);Tc.reset(),eo=!1,us(),Ue("bubble").hidden=!0,n!=="result"&&Tn.enable(!1),e.showModal(),e.scrollTop=0,Sn=0}var __='<svg viewBox="0 0 24 24"><path d="m5 5 14 14M5 19 19 5"/></svg>';document.querySelectorAll("[data-close]").forEach(n=>{n.textContent||(n.innerHTML=__),n.onclick=()=>n.closest("dialog").close()});for(let n of document.querySelectorAll("dialog"))n.addEventListener("close",()=>{!tr()&&!document.hidden&&!ti&&Tn.enable(!0),Sn=0,ni()}),n.addEventListener("cancel",e=>{n.id==="result"&&e.preventDefault()});xn("symbols",Uf);function ni(){!Wh&&Er&&!tr()&&!document.hidden&&(Wh=requestAnimationFrame(M_))}function as(n){ut("bubble",n),Ue("bubble").hidden=!1,clearTimeout(a0),a0=window.setTimeout(()=>{Ue("bubble").hidden=!0},2450)}function Xh(n,e,t){n.style.left=e+"px",n.style.top=t+"px"}function m0(){Tc.reset(),eo=!1;let n=Ue("board"),e=Ue("dock").getBoundingClientRect().top;At=Lf(n.clientWidth,Ue("top").getBoundingClientRect().bottom+4,e-6),n.dataset.axis=At.tall?"tall":"wide",n.style.setProperty("--diam",At.size+"px"),n.style.setProperty("--mid",At.mid+"px"),n.classList.toggle("tiny",At.size<60),Xh(Ue("bubble"),n.clientWidth/2,At.tall?At.mid+At.size*.65:e-29),n.classList.toggle("compact",!At.tall||At.bottom-At.top<At.width*1.38);for(let[t,i]of Mc.entries())Xh(i,At.belt[t].x,At.belt[t].y);g0(),Er?.resize(),ni()}function g0(){if(At){Gh=[[],[]];for(let n of[0,1]){let e=n?Math.max(0,Ne.teams[1].findIndex(i=>i.hp)):Oe.actor,t=[e,...[0,1,2].filter(i=>i!==e)];for(let i=0;i<3;i++){let r=t[i],s=At.seats[n][i],o=sa[n][r];Gh[n][r]=s;let a=s.w*.98+10;Xh(o,s.x,s.y-.79*s.w+a/2),o.style.width=Math.max(44,s.w*.95)+"px",o.style.height=a+"px",o.style.setProperty("--plate",Math.min(122,Math.max(54,s.w*.73))+"px");let c=!At.tall&&i===2&&At.bottom-At.top<390,l=c?s.w*(n?-.63:.63):0,u=At.tall&&!n&&!i?At.belt[2].y+At.size/2+18:At.top+15,h=Math.max(c?11:0,u-(s.y-.79*s.w));o.style.setProperty("--status","translate("+l+"px,"+h+"px)")}}}}async function b_(){Jh=!1,Hh=!0,xi("graphics").disabled=!0;try{await Er.renderer(!0),tr()?lo():!xt&&!wn&&as("Using 2.5D for smoother play. Change in Pause.")}catch{}finally{Hh=!1,xi("graphics").disabled=!1,Sn=0,ni()}}function M_(n){if(Wh=0,!Er||document.hidden||tr()||Hh){Sn=0;return}let e=Sn?Math.min(.12,(n-Sn)*.001):0;if(!wn&&Sn&&e<.039){ni();return}if(Jh&&Nt.mode==="live"&&Sn&&!Jt&&(eo=eo||Tc.add(n-Sn),eo&&ro()&&!xt)){b_();return}if(Sn=n,o0+=e,wn){let i=wn;qm(i,e,gi,Jt)&&E_(i.beat),i.p>=1&&C_()}let t=xt?.side===1?xt.target:null;Er.draw({slots:Gh,state:Ne,active:Oe.actor,target:t!=null&&t>=0?t:Cr,clock:o0,low:Jt,cast:wn,highlights:Sc}),!Jt||wn?ni():Sn=0}var Zh=()=>{},ra;function Ac(){Zh(),Zh=()=>{},ra?.then(n=>n?.sprites.dispose()),ra=void 0;for(let n of document.querySelectorAll("dialog[open]"))n.close();Ne=da(Bn,yn),wn=null,io=[],Sn=0,nr=!1,Cr=!yn&&Ar.storm.team.every((n,e)=>Bn[e]===n)?1:0,xi("commit").disabled=!1,Oe={actor:0,target:Cr,move:"attack"},Ue("board").dataset.arena=String(yn),ut("place",Fi[yn].name),Nt.phase="ready",Nt.ready="true",cs(),m0()}var S_='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7"/><path d="M12 1v6m0 10v6M1 12h6m10 0h6"/></svg>',qh='<svg viewBox="0 0 24 24"><path d="M4 3v6q0 6 6 6h10m-5-5 5 5-5 5"/></svg>',w_='<svg viewBox="0 0 24 24"><path d="M12 2 3 6v5q1 7 9 11 8-4 9-11V6Z"/><path d="M8 11h8m-4-4v8"/></svg>',Qh='<svg viewBox="0 0 24 24"><path d="m9 5-6 6 6 6M4 11h11q6 0 6 6v2"/></svg>',T_=n=>'<span class="factor">'+(n>1?"\u25B2 ":n<1?"\u25BC ":"")+"\xD7"+n+"</span>",Sc=[[],[]],nr=!1;function x0(n,e){Sc=e.map((t,i)=>t.map((r,s)=>i===n.side&&n.actor===s?"#ffd777":r.role==="primary"?"#ff7755":r.role==="secondary"?"#66ecff":r.role==="support"?r.loss?"#ff7755":"#82ffb3":null))}function Ec(n,e,t,i=null){let r=sa[n][e],s=ct[t.id];r.hidden=r.disabled=!t.hp;let{role:o="none",factor:a,status:c="",loss:l=0,gain:u=0}=i||{};if(Object.assign(r.dataset,{critical:String(!!i?.critical),impact:o,main:String(!!i?.main&&o!=="option"),loss:String(l),gain:String(u),factor:a==null?"":String(a),affinity:a>1?"up":a&&a<1?"down":"even"}),!t.hp)return;let h=t.focus;ls(r,n===0?Oe.actor===e:o==="primary");let d=n===1&&Nt.phase==="ready"&&(Nt.aim==="compare"?vi(Ne)?.actor===e:er.beats[1]?.actor===e),y=(Nt.aim==="target"||Nt.aim==="compare")&&o!=="none",g=u-l,p=y&&g?(g>0?"+":"\u2212")+Math.abs(g):String(t.hp),f=(i?.critical?", Critical hit, 25% bonus":"")+(a!=null?", \xD7"+a:"")+(l?", lose "+l+" HP":"")+(u?", gain "+u+" HP":"")+(c?", "+c:"");wc(r,s.name+", "+t.hp+" / "+t.max+" HP, "+h+" focus, "+(n?"rival":"ally")+(d?", next attacker":"")+(y?", "+o+f:""));let w=i?.hp??t.hp,b=w-t.hp,x=Xc(t).map(A=>A.name).filter(A=>!i?.critical||!A.endsWith(" mark"));y&&l&&c&&n&&(o==="secondary"||["Stun","Poison","Freeze","Shatter","Pierce","Kindle","Detonate","\u22121 focus"].includes(c))&&x.unshift(c),i?.critical&&x.unshift("CRIT +25%");let M=x.length?'<div class="ailments">'+x.slice(0,1).map(A=>"<i>"+A+"</i>").join("")+(x.length>1?"<i>+"+(x.length-1)+"</i>":"")+"</div>":"",_=o==="primary"?S_:o==="secondary"?qh:!n&&i?.main?w_:o==="option"&&d&&xt?.move==="signature"?Qh:"",T=d?vi(Ne)?.move:null,E=T==="signature"||T==="ultimate"?'<span class="threat">'+Cc(t.id,T)+"</span>":"",v=y?_+(a!=null?T_(a):c||(u?"Heal":s.name)):(d?Qh:"")+s.name+E,S=M+'<div class="plate"><span class="tag">'+v+'</span><span class="hp"><span><u class="'+(b>0?"heal":"loss")+'" style="width:'+100*Math.max(w,t.hp)/t.max+'%"></u><i style="width:'+100*Math.min(w,t.hp)/t.max+'%"></i></span>'+ma(s.elements[0])+"<b>"+p+'</b></span><span class="focus">'+[1,2,3].map(A=>'<i class="'+(A<=h?"on":"")+'"></i>').join("")+"</span></div>";r.dataset.html!==S&&(r.innerHTML=S,r.dataset.html=S)}var to=n=>-n.events.filter(e=>!e.upkeep&&e.side!==n.side&&e.delta<0).reduce((e,t)=>e+t.delta,0),y0=n=>n.events.filter(e=>e.side===n.side&&e.delta>0).reduce((e,t)=>e+t.delta,0),rn=(n,e)=>ct[Ne.teams[n][e].id].name,oa=n=>Wt(Ne.teams[n.side][n.actor].id).moves[n.move],Kh=n=>n.combo&&n.combo!=="Mark burst"?n.combo:oa(n).name,Cc=(n,e)=>ma(e==="signature"?"sig-"+n:e==="ultimate"?n:e==="skill"?Wt(n).moves.skill.element:e);function Yh(n,e){let t=n.targetSide,i=n.target,r=Ne.teams[t][i];return rn(t,i)+" \xB7 "+(e.hp!==r.hp?r.hp+" \u2192 "+e.hp:e.status||"No hit")}function v0(n,e){Nt.aim=n,Nt.side=String(e)}function _0(){v0("compare",xt.side);let n=Wt(Tr().id).moves[xt.move];Sc=[[],[]],Sc[0][Oe.actor]="#ffd777";for(let e of[0,1])for(let t=0;t<3;t++)Ec(e,t,Ne.teams[e][t],e===xt.side?xt.choices[t].option:null);ut("action",n.name),ut("reply",n.interrupt?"Stop "+rn(1,vi(Ne).actor)+"\u2019s turn":n.hint||(n.spread?"Aim to see extra targets":"Drag to choose a target")),ut("live",n.ally?"Choose an ally":(n.physical?"Physical":n.element)+" \xB7 Compare hits"),ut("commit","Aim"),ni()}function b0(n,e){let t=e?e.plan:ds(Ne,n);if(!t)return;er=t;let[i,r]=t.beats,s=oa(i),o=y0(i),a=t.after,c=e?.rows||ea(Ne,i);v0(xt||nr?"target":"idle",i.targetSide),x0(i,c);for(let m of[0,1])for(let y=0;y<3;y++){let g=c[m][y];Nt.aim==="idle"&&!m&&(g.hp=a.teams[m][y].hp),Ec(m,y,Ne.teams[m][y],g)}let l=Kh(i),u=to(i);xn("action",(i.critical?"<em>CRIT</em> ":"")+l+" <b>"+(s.ally?"":"\u2212"+u)+(o?(s.ally?"":" / ")+"+"+o:"")+"</b>");let h=r&&to(r),d=r?.events.find(m=>m.label==="Reflect");if(xn("reply",r?Qh+' <span class="caster">'+rn(1,r.actor)+" \u2192 </span>"+rn(0,r.target)+" <b>\u2212"+h+(h>0&&r.events.some(m=>m.side===0&&m.delta<0&&m.index!==r.target)?" total":"")+"</b>":a.winner===0?"Winning blow":a.winner===1?"Last stand":a.winner===2?"Draw":i.interrupted?"Stun \xB7 counter stopped":"Counter cancelled"),s.ally)xt&&ut("live",Yh(i,c[0][n.target])),d?ut("reply","Block "+s.ward+"% \xB7 Return "+-d.delta):xt&&ut("reply",s.ward?"Guard next hit \xB7 65%":"Cleanse team \xB7 Veil 45%");else if(xt){let m=c[1][n.target],y=c[1].flatMap((p,f)=>p.role==="secondary"?[{i:f,value:p.loss?"\u2212"+p.loss:p.status}]:[]),g=Ne.teams[1][n.target];ut("live",Yh(i,m)),y.length===1?xn("reply",qh+" "+rn(1,y[0].i)+" \xB7 "+y[0].value):y.length>1?xn("reply",qh+" "+y.length+" extra \xB7 "+(y.every(p=>p.value===y[0].value&&!p.value.startsWith("\u2212"))?y[0].value:y.map(p=>p.value).join(" / "))):!i.interrupted&&(m.status||i.after.teams[1][n.target].ticks>g.ticks)&&ut("reply",m.status==="Freeze"?"Next hit +40%":m.status==="Poison"?"Poison \xB7 9 HP \xD7 3":m.status||"Burn \xB7 "+i.after.teams[1][n.target].burn+" per turn")}ut("commit",xt?"Release":n.move==="attack"?"Strike":"Cast"),wc(Ue("commit"),(i.critical?"Critical ":"")+s.name+" on "+rn(i.targetSide,n.target)+(s.ally?", "+o+" healed":", "+u+" total damage")),ni()}var js=-1,vc="skill";function A_(){if(js=-1,vc="skill",er.beats[0].combo)return(er.beats[0].critical?"Critical \xB7 ":"")+er.beats[0].combo;if(Oe.move==="mark")return Wt(Tr().id).moves.mark.element+" mark \xB7 +2 focus";if(!Ne.turn&&!nr){if(!yn&&!Oe.actor&&Ar.storm.team.every((r,s)=>Bn[s]===r))return"Drag Mark to Ashdrift";let i=Wt(Tr().id).moves.signature;return i.ward?"Thorns \u2192 "+rn(0,vi(Ne).target):i.interrupt?"Stun \u2192 "+rn(1,vi(Ne).actor):"Drag "+i.badge+(i.ally?" to an ally":" to a rival")}if(nr){let i=er.beats[0];return Yh(i,ea(Ne,i)[i.targetSide][Oe.target])}let n=er.beats[1];if(n&&(n.move==="signature"||n.move==="ultimate"))return"\u21B6 "+oa(n).name;let e=Ne.teams[1][Oe.target];if(e.mark&&Oe.move==="attack"){let i;for(let r of["skill","signature","ultimate"]){for(let s of[Oe.actor,(Oe.actor+1)%3,(Oe.actor+2)%3]){let o=ds(Ne,{actor:s,target:Oe.target,move:r})?.beats[0];o?.combo&&o.combo!=="Mark burst"&&!i?.critical&&(!i||o.critical)&&(i=o)}if(i?.critical)break}if(i){js=i.actor,vc=i.move;let r=i.move==="signature"?Wt(Tr().id).moves.signature.badge:i.move==="skill"?"Skill":"Ult";return js===Oe.actor?r+" \u2192 "+i.combo:"Tap "+rn(0,js)+" for "+i.combo}}if(Oe.move==="attack"&&!e.dodge){let i=e.freeze?"ember":e.poisonTicks||e.ticks?"duskfire":"",r=Bn.indexOf(i),s=i==="ember"?"skill":"signature";if(r!==-1&&kr(Ne,{actor:r,move:s,target:Oe.target})){js=r,vc=s;let o=s==="skill"?"Skill":"Burst";return r===Oe.actor?o+" \u2192 "+(e.freeze?"Shatter":"Detonate"):"Tap "+rn(0,r)+" \xB7 "+o}}return Ne.turn===1&&Oe.move==="attack"?"Tap an ally to switch":""}function cs(){Ue("bubble").hidden=!0,g0(),ia(Oe.move)===1&&(Cr=Oe.target),Object.assign(Nt,{turn:String(Ne.turn),move:Oe.move,actor:String(Oe.actor),target:String(Oe.target)}),ut("round","Turn "+(Ne.turn+1));let n=Tr(),e=ct[n.id],t=Wt(n.id);xn("info",ta(n.id)),b0(Oe),ut("live",A_());for(let[i,r]of ho.entries()){let s=Mc[i],o=t.moves[r],a=o.cooldown?n.cooldown:0,c=!!a||n.focus<o.cost||!Ne.teams[ia(r)].some((l,u)=>kr(Ne,{actor:Oe.actor,target:u,move:r}));ls(s,Oe.move===r),s.setAttribute("aria-disabled",String(c)),s.dataset.cooldown=String(a),s.dataset.ally=String(!!o.ally),wc(s,o.name+" \xB7 "+(o.ally?"Ally \xB7 ":"")+(a?a+" turns left":o.cost?o.cost+" focus":o.desc)+" \xB7 "+e.name),s.classList.toggle("charged",r==="ultimate"&&!c),s.innerHTML=Cc(n.id,r)+"<b>"+["Strike","Mark","Skill",o.badge,'<span class="long">Ultimate</span><span class="short">Ult</span>'][i]+'</b><small class="'+(a?"wait":o.cost?"":"gain")+'">'+(a?a+"t":o.cost||"+"+(i+1))+"</small>"}ni()}function l0(){if(!ro()||xt||!kr(Ne,Oe))return;Ue("bubble").hidden=!0,Nt.phase="casting",Nt.aim="idle",Sn=0;let n=ds(Ne,Oe);n.after.winner!==null&&(ra=Jm()),io.push({turn:Ne.turn+1,beats:n.beats}),M0(n,0)}function M0(n,e){let t=n.beats[e],i=Ne.teams[t.side][t.actor].id,r=t.after.teams.some((l,u)=>l.some((h,d)=>!h.hp&&Ne.teams[u][d].hp)),s=t.targetSide===t.side,o=!s&&t.events.some(l=>l.side===t.targetSide&&l.index===t.target&&l.label==="Dodge");wn={plan:n,index:e,beat:t,p:0,hit:!1,ko:r,dodge:o,soft:o||s},x0(t,ea(Ne,t));let a=rn(t.side,t.actor),c=oa(t).name;Tn.play("cast",i,t.move,gi,Jt),ut("live",(t.critical?"Critical \xB7 ":"")+Kh(t)),ut("action",a+" \u2192 "+rn(t.targetSide,t.target)),ut("reply",(t.side?"Rival":"Ally")+" \xB7 "+c),xi("commit").disabled=!0,ut("commit","\u2022\u2022\u2022");for(let l of[0,1])for(let u=0;u<3;u++)Ec(l,u,Ne.teams[l][u]);ni()}function E_(n){let e=Ne.teams[n.side][n.actor].id,{ko:t,dodge:i}=wn,r=n.events.some(u=>u.side===n.targetSide&&u.index===n.target&&u.saved>0),s=i?"dodge":n.critical?"critical":n.targetSide===n.side?e==="brook"?"heal":"guard":r?"guard":"hit";Tn.play(s,e,n.move,gi,Jt),t?Tn.play("ko",e,n.move,gi,Jt):n.combo&&!n.critical&&Tn.play("combo",e,n.move,gi,Jt);for(let u of[0,1])for(let h=0;h<3;h++){let d=Ne.teams[u][h].hp,m=n.after.teams[u][h];Ec(u,h,m),!Jt&&m.hp&&d>m.hp&&sa[u][h].querySelector(".hp u")?.animate([{width:100*d/m.max+"%",background:"#fff5bb"},{width:100*m.hp/m.max+"%",background:"#ffb762"}],{duration:285/gi,easing:"ease-in"})}let o=n.events.find(u=>u.label==="Reflect"),a=to(n),c=y0(n),l=c?"\u2212"+a+" \xB7 +"+c+" HP":a+" damage";n.targetSide===n.side&&(l=c?"+"+c+" HP":"Guarded"),i&&!a&&(l="Dodged"),n.interrupted&&(l+=" \xB7 Stun"),t&&(l="KO \xB7 "+l),o&&(l=(n.after.teams[n.side][n.actor].hp?"Reflected":"Reflect KO")+" \xB7 \u2212"+-o.delta),ut("reply",l)}function C_(){let{plan:n,index:e,beat:t}=wn;if(Ne=t.after,wn=null,n.beats[e+1]){M0(n,e+1);return}if(xi("commit").disabled=!1,Nt.turn=String(Ne.turn),Ne.winner!==null){Nt.phase="ended",R_();return}Nt.phase="ready",Tr().hp||(Oe.actor=Ne.teams[0].findIndex(i=>i.hp)),Oe.target=Ne.teams[1][Cr].hp?Cr:Ne.teams[1].findIndex(i=>i.hp),Oe.move="attack",nr=!1,cs()}function R_(){let n=Ne.winner===0,e=Ne.winner===2,t=Qm(Bn,io),i=t[0],s=io.flatMap(c=>c.beats.filter(l=>!l.side)).reduce((c,l)=>to(l)>to(c)?l:c),o=t.reduce((c,l)=>c+l.criticals,0),a=h0("result");a.dataset.won=String(n),xn("score",'<div class="ceremony"><small>'+Fi[yn].name.toUpperCase()+" \xB7 "+Ne.turn+' TURNS</small><h2 id="ending">'+(n?"Victory!":e?"Draw":"Defeat")+'</h2><canvas id="podium" aria-hidden="true"></canvas><h3 data-mvp="'+i.id+'"><span>MVP</span> '+ct[i.id].name+'</h3></div><div class="breakdown"><div class="best">'+(n?"Best hit \xB7 "+Kh(s)+" \u2212"+to(s)+" &nbsp;\xB7&nbsp; "+o+" crit"+(o===1?"":"s"):Fi[yn].hint)+"</div>"+t.map(c=>{let l=[c.dealt+" dealt",c.healed?c.healed+" healed":"",c.saved?c.saved+" blocked":"",c.assists?c.assists+" assist"+(c.assists>1?"s":""):""].filter(Boolean).join(" \xB7 ");return'<div data-performance="'+c.id+'">'+ta(c.id)+"<div><b>"+ct[c.id].name+"</b><p>"+l+"</p></div><strong>"+c.points+"<small> PTS</small></strong></div>"}).join("")+"</div>"),Ue("advance").hidden=!n||yn===Fi.length-1,ut("live",""),ao("result"),Tn.play(n?"victory":"defeat",i.id),Zh=$m(Ue("podium"),t.map(c=>c.id),n,()=>Jt,ra),ra=void 0}function us(){let n=xt;n&&(xt=null,n.b.classList.remove("holding"),Ue("aim").setAttribute("hidden",""),xi("commit").disabled=!1,n.b.hasPointerCapture(n.id)&&n.b.releasePointerCapture(n.id),Nt.phase==="ready"&&cs())}function Vh(n){if(!ro()||xt)return;let e=Tr(),t=Wt(e.id).moves[n];if(t.cooldown&&e.cooldown){as(t.name+" ready in "+e.cooldown+(e.cooldown===1?" turn":" turns"));return}if(e.focus<t.cost){as(t.name+" needs "+t.cost+" focus. Try Mark.");return}if(t.ally&&Oe.move===n){Oe.move="attack",Oe.target=Cr,nr=!1,cs();return}let i=a=>kr(Ne,{actor:Oe.actor,target:a,move:n}),r=Ne.teams[ia(n)],s=t.ally?t.heal?r.reduce((a,c,l)=>c.hp&&c.max-c.hp>r[a].max-r[a].hp?l:a,vi(Ne).target):vi(Ne).target:t.interrupt?vi(Ne).actor:Cr,o=i(s)?s:r.findIndex((a,c)=>i(c));if(o<0){as("No eligible targets.");return}Oe.target=o,Oe.move=n,nr=!0,cs(),Tn.play("tap")}function c0(n){if(!xt||xt.id!==n.pointerId)return;let e=xt,{clientX:t,clientY:i}=n;if(!e.started&&Math.hypot(e.x-t,e.y-i)<9)return;e.started=!0;let r=Ue("aim");r.removeAttribute("hidden");let s=At.belt[ho.indexOf(e.move)],o="M"+s.x+" "+s.y+" Q"+(s.x+t)/2+" "+((s.y+i)/2-(At.tall?0:33))+" "+t+" "+i;for(let u of r.querySelectorAll("path"))u.setAttribute("d",o);let a=r.querySelector("circle");a.setAttribute("cx",String(t)),a.setAttribute("cy",String(i));let c=1/0,l=-1;for(let[u,h]of sa[e.side].entries()){if(h.hidden)continue;let d=h.getBoundingClientRect(),m=Math.hypot((t-d.x-d.width/2)/d.width,(i-d.y-d.height/2)/d.height);m<.61&&m<c&&(l=u,c=m)}if(e.target!==l){if(e.target=l,l===-1||!e.choices[l].plan){_0(),l!==-1&&ut("live",rn(e.side,l)+" \xB7 Immune");return}b0({...Oe,target:l,move:e.move},e.choices[l])}}function L_(){let n=!1;document.addEventListener("pointerdown",e=>{e.isPrimary&&(n=e.pointerType==="touch",Ue("field").classList.add("touching"))},{capture:!0});for(let e of[0,1])for(let t=0;t<3;t++){let r=function(){if(!(!ro()||xt||!Ne.teams[e][t].hp)){if(Tn.play("tap"),e===ia(Oe.move)){if(!kr(Ne,{...Oe,target:t})){as("This spell cannot target "+rn(e,t)+".");return}Oe.target=t}else if(e===1){as("Choose an ally or tap Strike to switch.");return}else if(Oe.actor===t){jh("stats"),ao("details");return}else Oe.actor=t,nr=t===js,Oe.move=nr?vc:"attack";cs()}},i=document.createElement("button");i.className="fighter",i.dataset[e?"rival":"friend"]=String(t);let s=null;i.onpointerdown=o=>{o.isPrimary&&o.pointerType==="touch"&&(s=o)},i.onpointerup=o=>{s?.pointerId===o.pointerId&&(Math.hypot(o.clientX-s.clientX,o.clientY-s.clientY)<11&&r(),s=null)},i.onpointercancel=()=>s=null,i.onclick=o=>{o.pointerType!=="touch"&&(!o.detail||!n)&&r()},Ue("field").append(i),sa[e].push(i)}for(let e of ho){let t=document.createElement("button");t.dataset.move=e,t.onpointerdown=i=>{if(!(!ro()||xt||!i.isPrimary||i.button)){if(i.preventDefault(),t.getAttribute("aria-disabled")==="true"){Vh(e);return}xt={b:t,id:i.pointerId,x:i.clientX,y:i.clientY,move:e,side:ia(e),started:!1,target:null,choices:r0(Ne,Oe.actor,e)},t.setPointerCapture(i.pointerId),Ue("bubble").hidden=!0,xi("commit").disabled=!0;for(let r of Mc)ls(r,r===t);t.classList.add("holding"),_0()}},t.onpointermove=c0,t.onpointerup=i=>{if(!xt||xt.id!==i.pointerId)return;c0(i);let{started:r,target:s,choices:o}=xt;if(us(),!r){Vh(e);return}o[s]?.plan&&(Oe.target=s,Oe.move=e,cs(),l0())},t.onpointercancel=t.onlostpointercapture=i=>{xt?.id===i.pointerId&&us()},t.onclick=i=>{!i.detail&&!i.pointerType&&Vh(e)},t.oncontextmenu=i=>i.preventDefault(),Ue("belt").append(t),Mc.push(t)}Ue("commit").onclick=l0}function S0(n){let e=n.after.teams,t=n.events.map(i=>{let r=ct[e[i.side][i.index].id];return'<span class="effect '+(i.delta>0?"plus":i.delta<0?"minus":"")+'">'+r.name+" "+(i.delta?(i.delta>0?"+":"")+i.delta+" HP":"")+(i.factor!=null?" \xB7 \xD7"+i.factor:"")+(i.critical?" \xB7 CRIT +25%":"")+(i.saved?" \xB7 "+i.saved+" blocked":"")+(i.blocked?" \xB7 No "+i.blocked:i.label?" \xB7 "+i.label:"")+"</span>"});return'<section class="event"><strong>'+(n.side?"Rival":"Ally")+" \xB7 "+rn(n.side,n.actor)+" \u2192 "+rn(n.targetSide,n.target)+"</strong><p>"+oa(n).name+(n.combo?" \xB7 "+n.combo:"")+(n.critical?" \xB7 Set up by "+ct[n.setupBy].name:"")+"</p>"+[...new Set(t)].join("")+"</section>"}function P_(){xn("entries",(Ne.winner!==null?"<p>Each HP dealt, restored or blocked by Ward or Veil earns one point. Setting up a critical hit or stopping a turn with Stun earns "+12+" points per assist. Ties follow squad order.</p>":"")+(io.length?[...io].reverse().map(n=>"<h3>Turn "+n.turn+"</h3>"+n.beats.map(S0).join("")).join(""):"<p>Cast a spell to record the first turn.</p>")),ao("record"),Ue("entries").scrollTop=0}function I_(n,e){let t=ct[n],i=Wt(n);return'<section class="bio"><div class="row">'+ta(n)+"<div><h3>"+t.name+"</h3><p>"+t.rarity+" \xB7 "+t.role+"</p></div></div><p>"+t.elements.join(" \xB7 ")+" &nbsp; "+(e?e.hp+"/":"")+i.hp+" HP \xB7 "+i.attack+" ATK"+(e?" \xB7 "+e.focus+" focus":"")+"</p>"+(e?Xc(e).map(r=>"<p><b>"+r.name+"</b> \xB7 "+r.desc+"</p>").join(""):"")+"<p><b>"+t.trait+"</b> \xB7 +"+t.traitBonus+" "+t.traitStat+" included</p><p><b>"+t.passive+"</b> \xB7 "+t.effect+"</p>"+["signature","skill","ultimate"].map(r=>'<div class="ability">'+Cc(n,r)+"<p><b>"+i.moves[r].name+"</b> \xB7 "+i.moves[r].element+" \xB7 "+i.moves[r].cost+" focus"+(r==="signature"?"<br>Signature \xB7 "+(i.moves[r].ally?"Ally":"Rival")+" \xB7 "+(e?.cooldown?e.cooldown+" turns left":"2 turns to recharge"):"")+"<br>"+i.moves[r].desc+"</p></div>").join("")+'<a class="booklink" target="_blank" rel="noopener" href="../bloodline/?species='+n+'">Open book page \u2197\uFE0E</a></section>'}var u0="<p><b>CRIT +25%</b> \xB7 Mark with one dragon and trigger a listed combo with a different dragon. Only the main hit gains this extra bonus. The HP preview already includes it.</p>";function jh(n){for(let e of document.querySelectorAll("[data-page]"))ls(e,e.dataset.page===n);if(n==="preview"){let e=Wt(Tr().id).moves[Oe.move],t=er.beats[1];xn("guide","<h3>"+e.name+"</h3><p>"+e.desc+"</p>"+er.beats.map(S0).join("")+u0+(t?"":"<p>No enemy counter this turn.</p>")+"<p>The fourth button is your dragon\u2019s signature. It costs one focus and rests for two turns, including turns on the bench. Drag Rain or Thorns onto an ally, including yourself. Tap the same support spell again to cancel.</p><p>Hold to compare possible hits. Aim to see the main target in coral, extra hits in cyan and team support in green. Stripes show the immediate amount. The curved arrow shows the counter.</p><p>\u25B2 \xD7"+Oc+" advantage \xB7 \u25BC \xD7"+zc+" resistance. The same element resists. Conflicting types cancel. Passive abilities and shields still affect the final number.</p>"+Object.entries(ca).map(([i,r])=>"<p><b>"+i+"</b> beats "+r.join(" and ")+"</p>").join(""))}else n==="stats"?xn("guide","<p>Equal training narrows differences in book power. Traits and passives stay with the species.</p>"+[0,1].map(e=>Ne.teams[e].map((t,i)=>({u:t,i})).sort((t,i)=>{let r=e?Oe.target:Oe.actor;return+(i.i===r)-+(t.i===r)}).map(({u:t})=>"<small>"+(e?"RIVAL":"ALLY")+"</small>"+I_(t.id,t)).join("")).join("")):xn("guide","<p>Mark a rival to gain 2 focus. Switch dragons for free, then hit that rival with a skill, offensive signature or ultimate. Other elemental pairs get 20% more damage.</p>"+u0+ha.map(e=>'<section class="event"><div class="ability">'+e.elements.map(ma).join("")+"<h3>"+e.name+"</h3></div><p>"+e.elements.join(" + ")+" \xB7 "+e.desc+"</p></section>").join(""));Ue("guide").scrollTop=0}document.querySelectorAll("[data-page]").forEach(n=>n.onclick=()=>jh(n.dataset.page));Ue("info").onclick=()=>{ro()&&(jh("preview"),ao("details"))};var bt=[],no=0,os=!1;function w0(){wn||(bt=[...Bn],no=yn,os=!1,so(),ao("editor"),document.querySelector(".editorbody").scrollTop=0)}function so(n=""){let e=p0(),t=Ir.filter(o=>!os||e.has(o));ls(Ue("all"),!os),ls(Ue("mine"),os),ut("mine","My nest \xB7 "+Ir.filter(o=>e.has(o)).length),xn("arenas",Fi.map((o,a)=>'<button data-arena="'+a+'" aria-pressed="'+(a===no)+'"><small>'+["Practice","Veteran","Expert"][a]+"</small>"+o.name+"</button>").join(""));let i=bt.includes("brook")&&bt.includes("voltclaw"),r=bt.length===3?ha.filter(o=>bt.some(a=>bt.some(c=>c!==a&&["skill","signature","ultimate"].some(l=>{let u=Wt(c).moves[l],h=Wt(a).moves.mark.element;return!u.ally&&h!==u.element&&o.elements.includes(h)&&o.elements.includes(u.element)})))):[];ut("arenaHint",bt.length===3?r.length?"Critical combos \xB7 "+r.map(o=>o.name).join(" \xB7 "):"No team combo. Marks still add 20% damage.":!no&&!i?"Pick a quick team or choose any three dragons.":Fi[no].hint),Ue("presets").hidden=os,xn("presets",Object.entries(Ar).map(([o,a])=>'<button data-preset="'+o+'" aria-pressed="'+a.team.every((c,l)=>c===bt[l])+'" aria-label="'+a.name+" team. "+a.hint+'"><span>'+a.team.map(ta).join("")+"</span>"+a.name+"</button>").join("")),xn("roster",t.map(o=>{let a=ct[o],c=bt.indexOf(o);return'<button data-team="'+o+'" aria-pressed="'+(c>=0)+'" class="tier'+a.tier+'"><img src="../bloodline/'+o+'.webp" alt="" draggable="false"><span class="order">'+(c<0?"":c+1)+'</span><span class="crest">'+Cc(o,"signature")+"</span><b>"+a.name+"</b><small>"+a.rarity+"</small></button>"}).join("")),xn("slots",[0,1,2].map(o=>bt[o]?'<button data-remove="'+bt[o]+'" aria-label="Remove '+ct[bt[o]].name+'">'+ta(bt[o])+"</button>":"<span>"+(o+1)+"</span>").join("")),xi("launch").disabled=bt.length!==3;let s=Object.values(Ar).find(o=>o.team.every((a,c)=>a===bt[c]));ut("selection",n||s?.hint||(bt.length===3?"Tap a selected dragon to swap it.":"Pick "+(3-bt.length)+" more. The first dragon leads."))}function k_(n){if(bt.includes(n))bt=bt.filter(t=>t!==n);else if(bt.length===3){ut("selection",ct[n].name+" \xB7 "+Wt(n).moves.signature.name+". Remove a dragon first.");return}else bt.push(n);let e=Wt(n);so(ct[n].name+" \xB7 "+ct[n].role+" \xB7 "+e.moves.signature.name)}Ue("editor").onclick=n=>{let e=n.target.closest("button")?.dataset;if(e)if(e.team||e.remove)k_(e.team||e.remove);else if(e.preset&&Object.hasOwn(Ar,e.preset)){let t=Ar[e.preset];bt=[...t.team],so(t.hint)}else e.arena!==void 0&&(no=Number(e.arena),so())};Ue("mine").onclick=()=>{os=!0;let n=p0();bt=bt.filter(e=>n.has(e)),so("Discovered in your Dragon Book on this device.")};Ue("all").onclick=()=>{os=!1,so("Try all 11, including loan dragons.")};Ue("launch").onclick=()=>{if(bt.length===3){Bn=[...bt],yn=no,oo();try{window.history.replaceState(null,"",location.pathname)}catch{}Ac()}};Ue("squad").onclick=w0;Ue("advance").onclick=()=>{yn++,oo(),Ac()};Ue("retry").onclick=Ue("restart").onclick=Ac;Ue("recruit").onclick=Ue("change").onclick=w0;Ue("report").onclick=Ue("log").onclick=P_;function lo(){ut("sound","Sound \xB7 "+(ti?"Off":"On")),ut("speed","Speed \xB7 "+gi+"\xD7"),ut("reduce","Motion \xB7 "+(Jt?"Low":"Full")),ut("graphics","Art \xB7 "+(Nt.mode==="live"?"3D":"2.5D")),ut("restart",wn?"Restart fight":"Restart"),xi("change").disabled=!!wn}Ue("pause").onclick=()=>{Er&&(lo(),ao("settings"))};function T0(){Ue("volume")&&(ls(Ue("volume"),!ti),wc(Ue("volume"),ti?"Turn sound on":"Turn sound off"))}T0();Ue("sound").onclick=()=>{ti=!ti,Tn.enable(!ti),Tn.play("tap"),oo(),T0(),lo()};Ue("volume")&&(Ue("volume").onclick=Ue("sound").onclick);Ue("speed").onclick=()=>{gi=gi===1?2:1,oo(),lo()};Ue("reduce").onclick=()=>{Jt=!Jt,$h(),oo(),lo()};Ue("graphics").onclick=async()=>{Jh=!1,xi("graphics").disabled=!0;let n=Nt.mode==="live";try{await Er.renderer(n),na=Nt.mode==="sprites",oo(),lo(),!n&&na&&ut("graphics","3D unavailable")}finally{xi("graphics").disabled=!1}};_c.addEventListener("change",()=>{_c.matches&&(Jt=!0,$h(),ni())});document.addEventListener("pointerdown",()=>{!ti&&!tr()&&Tn.enable(!0)},{capture:!0});document.addEventListener("visibilitychange",()=>{Tn.enable(!document.hidden&&!ti&&!tr()),us(),Tc.reset(),eo=!1,Sn=0,ni()});window.addEventListener("blur",us);window.addEventListener("keydown",n=>{n.key==="Tab"&&Ue("field").classList.remove("touching"),!ti&&!tr()&&(n.key==="Enter"||n.key===" ")&&Tn.enable(!0),n.key==="Escape"&&!tr()&&(n.preventDefault(),xt?us():Ue("pause").click())});async function D_(){L_(),"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js",{scope:"./"}).catch(()=>{}),Er=await Xm(na,ni),Ue("load").hidden=!0,Ac(),new ResizeObserver(()=>{us(),m0()}).observe(Ue("board"))}D_().catch(n=>{console.error(n),ut("load","Could not open the arena. Tap to retry."),Ue("load").onclick=()=>location.reload()})});export default U_();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
