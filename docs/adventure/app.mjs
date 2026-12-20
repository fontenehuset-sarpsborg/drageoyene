var K1=Object.defineProperty;var Ze=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var eg=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},tg=(n,e)=>{for(var t in e)K1(n,t,{get:e[t],enumerable:!0})};function nd(n){let{trigger:e,amount:t}=Rs(n).passive;return ng[e](t)}function ig(n,e,t,i,r,s){switch(n){case"grit":case"curl":return e.hp*2<=e.max;case"armor":return!0;case"ambush":return t.hp===t.max;case"clean":case"opening":return e.hp===e.max;case"magic":case"shear":return r;case"heavy":return t.hp>e.hp;case"highMagic":return r&&e.hp*2>e.max;case"sun":case"dampen":return i>1;case"flow":case"mist":return e.hp*2>e.max;case"prey":return t.hp<t.max&&t.hp*2>t.max;case"finish":return t.hp*2<=t.max;case"breaker":return t.max>e.max;case"evenMagic":return r&&i===1;case"ice":return t.max<e.max;case"eclipse":return s;default:return!1}}function yu(n,e,t,{cast:i=!1,power:r=!1,procs:s,counter:a=!1}={}){let o=1;for(let u of[n,e]){if(!u.identity)continue;let l=u===e,{trigger:c,name:h,amount:f}=Rs(u.id).passive;rg.has(c)!==l||!ig(c,u,l?n:e,t,i,r)||(o*=1+(l?-f:f)/100,s&&s.push({id:u.id,name:h,def:l,rival:a!==l}))}return o}var St,vu,Rs,ng,rg,Vo=Ze(()=>{St=(n,e,t,i,r,s,a,o)=>({role:n,hp:e,atk:t,hpStep:i,atkStep:r,passive:{name:s,trigger:a,amount:o}}),vu={enemy:{healthBase:120,powerBase:25,healthWeight:.68,powerWeight:.66},roles:{Bruiser:"Trade blows and stay in the fight.",Tank:"Switch in to absorb dangerous hits.",Assassin:"Pick a target and finish it before it strikes back.",Healer:"Restore injured teammates while fighting.",Mage:"Build focus for heavy elemental hits.",Controller:"Disrupt enemy attacks and limit their damage."},species:{ember:St("Bruiser",116,24,6,1,"Last Ember","grit",22),brook:St("Healer",104,23,5,1,"Spring Tide","aid",14),fern:St("Tank",168,17,9,1,"Stone Shell","armor",18),kite:St("Assassin",72,43,3,2,"Live Wire","ambush",12),cinder:St("Tank",161,20,8,1,"Copper Guard","opening",40),opal:St("Mage",96,31,4,2,"Moon Lens","magic",20),thicket:St("Bruiser",146,26,7,1,"Antler Rush","heavy",18),aurora:St("Mage",103,32,5,2,"Polar Lights","highMagic",26),star:St("Mage",113,34,4,2,"Solar Crown","sun",18),sunroot:St("Healer",132,22,6,1,"Bloom Chorus","chorus",8),skytide:St("Controller",128,24,6,1,"Cloud Veil","dampen",35),jade:St("Bruiser",149,28,7,1,"River Rush","flow",16),puff:St("Controller",127,19,6,1,"Bubble Screen","mist",28),sprig:St("Assassin",83,34,4,2,"Briar Ambush","prey",25),flint:St("Bruiser",142,27,7,1,"Fault Line","breaker",18),ribbon:St("Assassin",79,38,3,2,"Slipstream","clean",15),coral:St("Healer",116,25,5,1,"Rescue Chime","rescue",20),acorn:St("Tank",177,19,9,1,"Curl Up","curl",32),candle:St("Mage",91,30,4,2,"Long Wick","evenMagic",30),squall:St("Controller",135,25,7,1,"Wind Shear","shear",35),glacier:St("Tank",186,20,9,1,"Ice Bastion","ice",27),orchid:St("Healer",119,26,6,1,"Dew Mist","dew",7),comet:St("Assassin",88,40,3,2,"Meteor Chase","finish",30),eclipse:St("Controller",137,28,6,1,"Moonshadow","eclipse",45)}},Rs=n=>vu.species[n.split("~")[0]],ng={grit:n=>"Deal "+n+"% more damage at half health or less.",aid:n=>"Spells restore "+n+" HP to the most injured teammate.",armor:n=>"Take "+n+"% less damage from direct hits.",ambush:n=>"Deal "+n+"% more damage to a full-health foe.",opening:n=>"Take "+n+"% less damage while at full health.",magic:n=>"Spells deal "+n+"% more damage.",heavy:n=>"Deal "+n+"% more damage to a foe with higher current HP.",highMagic:n=>"Spells deal "+n+"% more damage above half health.",sun:n=>"Deal "+n+"% more damage on strong elemental hits.",chorus:n=>"Spells restore "+n+" HP to each living teammate.",dampen:n=>"Cut strong elemental hits against you by "+n+"%.",flow:n=>"Deal "+n+"% more damage while above half health.",mist:n=>"Cut incoming hits by "+n+"% while above half health.",prey:n=>"Deal "+n+"% more damage to injured foes above half health.",breaker:n=>"Deal "+n+"% more damage to foes with higher max HP.",clean:n=>"Deal "+n+"% more damage while at full health.",rescue:n=>"On hit, restore "+n+" HP to the most injured teammate at half health or less.",curl:n=>"Take "+n+"% less damage at half health or less.",evenMagic:n=>"Spells deal "+n+"% more damage in neutral matchups.",shear:n=>"Cut incoming spells by "+n+"%.",ice:n=>"Take "+n+"% less damage from foes with lower max HP.",dew:n=>"Every hit restores "+n+" HP to the most injured teammate.",finish:n=>"Deal "+n+"% more damage to foes at half health or less.",eclipse:n=>"Cut incoming hits by "+n+"% on power turns."};rg=new Set(["armor","opening","dampen","mist","curl","shear","ice","eclipse"])});var id,J_,K_,rd=Ze(()=>{id={xp:10,pools:[[{id:"guard",title:"Stand firm",description:"Use Guard and win.",moves:["guard"]},{id:"switch",title:"Fresh wings",description:"Switch dragons and win.",moves:["switch"]},{id:"tag",title:"Wingmates",description:"Use a Tag Strike and win.",moves:["tag"]}],[{id:"technique",title:"First spark",description:"Cast a technique and win.",moves:["technique"]},{id:"skill",title:"Signature style",description:"Use a signature attack and win.",moves:["skill"]},{id:"ultimate",title:"At full power",description:"Cast an ultimate and win.",moves:["ultimate"]}],[{id:"relay",title:"Pass the torch",description:"Use both a technique and a Tag Strike to win.",moves:["technique","tag"]},{id:"closing",title:"Closing flourish",description:"Make a signature or ultimate your winning move.",finish:["skill","ultimate"]},{id:"handoff",title:"Changing tides",description:"Switch dragons and use a signature attack to win.",moves:["switch","skill"]},{id:"safe",title:"Safe passage",description:"Use Guard and win with all three dragons alive.",moves:["guard"],survive:!0}]]},J_=10080*60*1e3,K_=Date.UTC(1970,0,5)});var sd=Ze(()=>{bu()});var sg,Tt,ad,xu,_u=Ze(()=>{sg={ember:[[71,44,48,58,23,66],[78,39,51,53,24,65],[80,36,51,52,23,64]],brook:[[76,43,59,53,33,64],[82,40,64,50,28,58],[85,41,63,54,30,57]],fern:[[77,43,53,55,30,63],[79,42,55,54,30,62],[83,42,56,53,30,60]],kite:[[79,48,63,53,35,58],[82,46,63,52,37,55],[87,47,68,50,36,54]],cinder:[[74,47,51,56,24,60],[78,48,54,55,22,60],[81,48,55,55,23,61]],opal:[[74,31,59,55,31,80],[79,36,60,56,29,77],[83,38,61,56,28,75]],thicket:[[77,43,52,55,28,69],[79,41,53,54,27,68],[80,39,54,53,27,72]],aurora:[[77,43,55,55,29,60],[80,35,57,53,27,64],[82,30,58,53,29,63]],star:[[71,41,50,54,34,74],[76,39,52,53,32,74],[77,35,54,54,33,73]],sunroot:[[72,42,52,57,24,76],[74,41,54,58,31,75],[78,40,57,58,31,76]],skytide:[[77,42,65,53,30,69],[81,42,66,51,33,73],[81,34,67,50,30,70]],jade:[[78,47,56,54,26,55],[81,44,56,54,28,55],[83,44,58,55,29,56]],puff:[[70,49,51,58,29,66],[78,44,53,56,26,64],[80,42,56,56,26,64]],sprig:[[75,43,55,56,29,49],[77,39,57,55,31,51],[80,40,58,54,30,48]],flint:[[72,43,54,54,30,54],[74,42,54,54,29,55],[78,41,56,54,29,54]],ribbon:[[80,49,64,55,33,54],[81,47,64,54,33,53],[85,46,64,53,32,56]],coral:[[75,41,57,54,30,62],[81,35,61,52,27,66],[83,38,61,52,28,63]],acorn:[[72,36,51,51,30,63],[77,36,53,52,29,65],[80,37,54,52,31,65]],candle:[[60,49,50,64,33,75],[68,44,53,60,33,73],[70,41,54,59,35,72]],squall:[[78,47,59,56,30,71],[80,44,59,55,29,73],[82,35,61,55,27,70]],glacier:[[76,46,53,55,29,66],[79,44,54,54,29,65],[84,41,55,53,29,64]],orchid:[[77,39,56,56,28,76],[81,34,58,55,28,73],[84,34,58,54,30,69]],comet:[[78,47,62,52,31,48],[80,45,62,52,29,47],[83,44,63,52,36,44]],eclipse:[[76,48,56,56,28,71],[78,44,56,55,27,70],[80,36,58,52,27,70]]},Tt=(n,e)=>sg[n][e].map(t=>t/100),ad=["Common","Uncommon","Rare","Epic","Legendary"],xu={ember:[0,"Cinder bars","Rosefire",-30,"#fff27a",...Tt("ember",1),4.7],brook:[0,"Tide pearls","Deepwater",34,"#aeffff",...Tt("brook",1),3.6],fern:[0,"Fern veins","Autumn",-46,"#ffef91",...Tt("fern",1),3.1],kite:[1,"Thunder forks","Volt blue",-56,"#fffb98",...Tt("kite",1),5.7],cinder:[1,"Forge plates","Brass",27,"#fff4b0",...Tt("cinder",1),3.3],opal:[2,"Lunar crescents","Orchid ice",66,"#ffe8ff",...Tt("opal",1),3.7,"Pearl orbit"],thicket:[2,"Blossom rings","Redwood",-32,"#ffadcc",...Tt("thicket",1),2.8,"Petal orbit"],aurora:[3,"Peacock eyes","Borealis",-97,"#87fffd",...Tt("aurora",1),4.2,"Aurora crest"],star:[4,"Solar flares","White flame",-43,"#ffffca",...Tt("star",1),4.9,"Solar crown"],sunroot:[1,"Sun petals","Wild lilac",-88,"#ffeffc",...Tt("sunroot",1),3.2],skytide:[3,"Cloud spirals","Dusk",53,"#fff5bb",...Tt("skytide",1),3.5,"Cloud crest"],jade:[4,"Crystal facets","Royal sapphire",60,"#ffe997",...Tt("jade",1),3.9,"Jade crown"],puff:[0,"Bubble rings","Raspberry mist",141,"#efffff",...Tt("puff",1),3.8],sprig:[0,"Vine curls","Maple blush",-112,"#f0ff92",...Tt("sprig",1),4.2],flint:[1,"Fault lines","Blue basalt",-152,"#ffca69",...Tt("flint",1),2.7],ribbon:[1,"Kite knots","Seafoam",-107,"#fff5ac",...Tt("ribbon",1),5.9],coral:[2,"Shell fans","Lagoon",-52,"#ffdbbe",...Tt("coral",1),3.9,"Reef orbit"],acorn:[2,"Oak scales","Mulberry",-68,"#d8ff8f",...Tt("acorn",1),2.6,"Amber orbit"],candle:[1,"Wax drops","Ice lantern",159,"#fff4af",...Tt("candle",1),4.6],squall:[2,"Gale chevrons","Rose thunder",91,"#fff575",...Tt("squall",1),3.4,"Voltage orbit"],glacier:[3,"Frost spires","Polar violet",72,"#dbffff",...Tt("glacier",1),2.9,"Rime crest"],orchid:[3,"Orchid masks","Sunset garden",-83,"#ffb4ef",...Tt("orchid",1),3.7,"Bloom crest"],comet:[4,"Meteor trails","Ghost fire",-153,"#ffe981",...Tt("comet",1),5.1,"Meteor crown"],eclipse:[4,"Moon sigils","Crimson dusk",105,"#ffe899",...Tt("eclipse",1),3.8,"Lunar crown"]}});var od,Gr,xM,_M,MM,wM,bu=Ze(()=>{Vo();rd();sd();_u();od=[["Nest",0,0],["Ember Den",30,0],["Tide Hall",35,1],["Root Grove",40,2],["Storm Spire",50,3],["Forge",60,4],["Watchtower",75,5]],Gr={identity:vu,dailyTeam:{ember:[106,22],brook:[112,20],fern:[126,18]},collection:{pageSize:8,families:[{id:"first",name:"First Flight",members:["ember","brook","fern","kite"],coins:30,food:12},{id:"roots",name:"Sunlit Roots",members:["ember","fern","sunroot"],coins:30,food:14},{id:"shallows",name:"Reed Pool",members:["brook","puff","sprig"],coins:40,food:16},{id:"forge",name:"Ember Forge",members:["cinder","flint","candle"],coins:55,food:20},{id:"gale",name:"Wind Riders",members:["kite","ribbon","squall","skytide"],coins:65,food:24},{id:"reef",name:"Crystal Reef",members:["opal","coral","jade"],coins:75,food:28},{id:"bloom",name:"Old Canopy",members:["thicket","acorn","orchid"],coins:75,food:28},{id:"polar",name:"Polar Night",members:["aurora","glacier","eclipse"],coins:90,food:32},{id:"stars",name:"Star Seekers",members:["star","comet","jade","eclipse"],coins:120,food:40}]},journey:{week:id,levelXP:100,ranks:["Deckhand","Scout","Wayfinder","Cloud Rider","Navigator","Pathfinder","Sky Captain","Star Seeker","Windcaller","Windfarer"],chapters:[{title:"First Light",intro:"I\u2019m Mira. My compass went dark in the storm. Let\u2019s feed your crew and look for its first spark on Reed Beach.",tasks:[["beach","A spark in the sand","Win at Reed Beach.","wins",1,"map",40,20,0],["meal","A hungry friend","Feed any dragon one meal.","meals",1,"care",30,0,8],["farm","Roots in Tidehaven","Build a Farm on your island.","farms",1,"buildings",30,15,0]]},{title:"Ember Trail",intro:"That spark points inland. A warm den will keep our little ones safe while we search Ember Cave.",tasks:[["grow","Growing wings","Raise a dragon to level 2.","level",2,"care",30,0,12],["den","A roof for the crew","Build any elemental habitat.","dens",1,"buildings",30,25,0],["cave","Follow the embers","Clear the first three expeditions.","wins",3,"map",40,30,0]]},{title:"The Reef Bell",intro:"Hear that bell under the waves? Jadestream guards the second spark. Train at the Academy before taking on Mist Reef.",tasks:[["school","School on the shore","Build the Dragon Academy.","school",1,"buildings",30,20,0],["practice","A lesson in courage","Complete one Academy lesson.","lessons",1,"academy",40,0,16],["reef","Ring the bell","Defeat Jadestream at Mist Reef.","wins",4,"map",50,40,0]]},{title:"Through the Canopy",intro:"The compass points to a green flame. Claim Cinder Ridge and follow the old roots to Starflare\u2019s temple.",tasks:[["ridge","A wider horizon","Unlock Cinder Ridge.","ridge",1,"islands",40,35,0],["upgrade","Room to grow","Upgrade a building to level 2.","buildingLevel",2,"upgrade",40,0,18],["temple","The hidden flame","Defeat Starflare at Root Temple.","wins",8,"map",50,45,0]]},{title:"Northern Lights",intro:"We\u2019ve found a trail of stars above the trees. We need a strong flier to cross the clouds at Aurora Peak.",tasks:[["adult","A seasoned flier","Raise a dragon to level 12.","level",12,"care",40,0,24],["stars","Read the sky","Earn 18 campaign stars.","stars",18,"stars",50,40,0],["peak","Into Northsail","Reach and clear Aurora Peak.","wins",9,"map",50,50,0]]},{title:"The Last Beacon",intro:"One spark left. We\u2019ll need every lesson and the light from a hidden vault to guide Eclipsewing home.",tasks:[["scholar","All three arts","Clear all three Academy lessons.","lessons",3,"academy",50,0,30],["vault","Beyond the chart","Win any hidden trial.","trials",1,"trial",60,50,0],["beacon","Light the beacon","Win the Sky Guardian expedition.","wins",12,"map",70,60,0]]}],ending:"The compass shines again. Every dragon can follow its light home. Keep the helm, Keeper. The next chart is yours to draw.",side:[["pair","Two of a kind","Start a pair in the Nest.","pairs",1,"nest",30,15,0],["hatch","A little miracle","Hatch your first dragon.","hatched",1,"nest",40,0,20],["wild","Wild at heart","Hatch a Wild dragon.","wild",1,"wild",40,25,0],["friend","My favorite","Star a friend in the Sanctuary.","favorite",1,"sanctuary",20,0,8],["decor","Make it yours","Place a decoration.","decor",1,"decor",20,10,0],["twelve","A colorful crew","Discover 12 distinct species.","species",12,"book",50,35,0],["bay","The other shore","Unlock Petal Bay.","bay",1,"islands",50,45,0],["flock","Full flight","Raise three dragons to level 3.","flock",3,"care",50,0,25],["alltrials","Secrets of the isles","Win all three hidden trials.","trials",3,"trial",60,60,0]],honors:[["pilot","Reef Pilot","Win your first expedition.","wins",1,14,"#127e9b"],["bloom","Dawn Bloom","Reach Keeper level 2.","rank",2,10,"#bb4562"],["keeper","Nest Keeper","Hatch a dragon.","hatched",1,7,"#9254bc"],["sage","Academy Sage","Master all three lessons.","lessons",3,12,"#266cba"],["pioneer","Isle Pioneer","Reach Keeper level 5.","rank",5,0,"#149775"],["aurora","Aurora Rider","Reach Keeper level 7.","rank",7,2,"#ae5b2f"],["voyager","Sky Warden","Defeat Eclipsewing.","wins",12,8,"#813390"],["crown","Star Crown","Earn all 36 campaign stars.","stars",36,11,"#c98213"],["legend","Windfarer","Reach Keeper level 10.","rank",10,4,"#c43b28"],["elder","Dragon Elder","Raise a dragon to level 20.","level",20,9,"#008879"],["master","Eclipse Master","Complete all 12 Master expeditions.","master",12,3,"#534dba"],["zenith","Zenith","Earn all 36 Master stars.","masterStars",36,13,"#a95027"]]},genetics:{odds:{"00":[80,16,3,.9,.1],"01":[58,30,9,2.5,.5],"02":[30,40,25,4,1],"03":[20,35,30,12,3],"04":[10,25,35,22,8],11:[28,50,17,4,1],12:[14,40,35,9,2],13:[7,27,41,20,5],14:[3,17,37,33,10],22:[0,15,60,22,3],23:[0,9,41,42,8],24:[0,4,31,50,15],33:[0,0,20,65,15],34:[0,0,12,53,35],44:[0,0,5,35,60]},mutations:{"Alternate color":15,"Rare markings":8,"Special horns":5,"Unique wings":3,"Elemental aura":2,Albino:.5,Prismatic:.1},inheritancePoints:25,legendaryPoints:1,guaranteeAt:20,rewardStars:36,hpBonus:[0,2,4,6,8],atkBonus:[0,0,1,1,2],nicknameLimit:20},care:{beds:[1,2,3],secondHabitatWins:4,farmWins:[0,4,8],startFood:16,meals:4,serving:[4,6,8,10,12,14,16,18,21,24,27,30,34,38,42,46,50,54,60],yieldPercent:[100,125,150],crops:[{name:"Rubyberries",level:1,minutes:3,coins:0,food:8},{name:"Sungrain",level:2,minutes:10,coins:6,food:24},{name:"Moonplums",level:3,minutes:30,coins:15,food:48}]},land:{regions:[["Tidehaven",0,0,470,512],["Cinder Ridge",100,4,1250,276],["Petal Bay",180,8,1190,714]],millBonus:8,goods:[...od.map((n,e)=>[...n,e===6?2:3,e===6?2:3,"Buildings",e]),["Market",25,0,3,2,"Buildings",9],["Windmill",55,2,3,3,"Buildings",16],["Dragon Fountain",30,1,2,2,"Decor",10],["Blossom Tree",15,0,2,2,"Decor",12],["Amethyst",20,2,2,2,"Decor",13],["Lantern",6,0,1,1,"Decor",14],["Garden Fence",8,0,2,1,"Decor",15],["Sun Guardian",120,8,3,3,"Decor",17],["Ancient Arch",45,3,3,2,"Decor",11],["Brush",10,0,2,2,"Obstacle",7],["Boulders",25,0,2,2,"Obstacle",8],["Ruins",50,0,2,2,"Obstacle",11],["Farm",25,0,3,3,"Buildings",18],["Dragon Academy",60,1,3,3,"Buildings",21]]},academy:{building:20,power:1,vitality:6,recovery:2,alternatives:{Fire:{technique:{name:"Smoke Screen",scale:1.02,weaken:.38,counters:1},skill:{name:"Phoenix Feather",scale:1.52,heal:19,expose:.18},ultimate:{name:"Forge Heart",scale:2.05,heal:26,weaken:.42,counters:2}},Water:{technique:{name:"Brine Fang",scale:1.2,expose:.12},skill:{name:"Riptide Spear",scale:1.83,expose:.27},ultimate:{name:"Tidal Lance",scale:2.49,expose:.32,refund:1}},Nature:{technique:{name:"Nectar Sip",scale:1.03,heal:12},skill:{name:"Snaring Vines",scale:1.48,freeze:!0},ultimate:{name:"Briar Storm",scale:2.36,burn:8,ticks:2,expose:.24}},Storm:{technique:{name:"Rain Charm",scale:1.04,heal:10},skill:{name:"Chain Spark",scale:1.56,burn:6,ticks:2,refund:1},ultimate:{name:"Thunder Ward",scale:2,freeze:!0,heal:19}}},student:{hp:100,atk:20},lessons:[{name:"Element Relay",objective:"Mark a rival, then trigger a combo with Tag Strike.",target:4,minTurns:4,hp:220,atk:10,focus:0},{name:"Break the Cage",objective:"Stop Briar Cage with your signature.",target:2,minTurns:2,hp:360,atk:14,focus:1},{name:"Final Blow",objective:"Knock out the rival with a direct ultimate.",target:5,minTurns:4,hp:80,atk:24,focus:0}]},phaseMs:1800*1e3,removal:{Kratt:10,Stein:25},plots:od,buildStep:35,buildMax:3,hpBuff:6,atkBuff:2,shotMs:350,specialMs:590,powerInterval:3,powerScale:1.3,perfectFocus:2,duelHp:100,duelAtk:24,duelLimit:60,duelPoll:2200,growth:[1,5,12],evolutionMs:3e3,maxLevel:20,progression:{version:3,legacy:[1,5,8,12,15],firstFood:[8,12,20,36,42,52,66,86,88,100,116,156],replayFood:[12,14,16,20,22,24,26,30,32,36,40,48],suggested:[1,1,2,3,3,4,5,6,6,7,8,9],masterFirstCoins:120,masterReplayCoins:60,masterStarCoins:30,goals:{tag:"Use Tag Strike twice",guard:"Land a Perfect Guard",signature:"Cast two signatures",technique:"Use a technique",relay:"Switch the lead twice",ultimate:"Cast an ultimate",break:"Interrupt the guardian",survive:"Keep all three alive"}},mastery:{ranks:3,pointLevels:[2,7,12,15,20],fang:{title:"Sunfang",atk:2,threshold:.5,hunt:1.15,koFocus:1},scale:{title:"Tideguard",hp:12,bonusHeal:6,surviveHp:1},wing:{title:"Stormwing",startFocus:1,entryScale:.75,share:1}},advantageous:1.45,disadvantaged:.76,guardReduction:.42,guardHeal:8,precision:{sweepMs:1500,good:1.1,perfect:1.22,goodRadius:.17,perfectRadius:.075,centers:[.58,.71,.48,.63],feedbackMs:510},signatures:{ember:{kind:"Burning",burn:7,ticks:2},brook:{kind:"Frozen",freeze:!0},fern:{kind:"Mend",heal:20},kite:{kind:"Exposed",expose:.45},cinder:{kind:"Burning",burn:5,ticks:2,heal:7},opal:{kind:"Weakened",weaken:.3,counters:2,heal:6},thicket:{kind:"Weakened",weaken:.5,counters:2},aurora:{kind:"Exposed",expose:.25,refund:1},star:{kind:"Burning",burn:6,ticks:3},sunroot:{kind:"Mend",heal:14,refund:1},skytide:{kind:"Weakened",weaken:.35,counters:2,expose:.2},jade:{kind:"Frozen",freeze:!0,heal:6},puff:{kind:"Weakened",weaken:.65,counters:1,refund:1},sprig:{kind:"Mend",heal:12,expose:.3},flint:{kind:"Exposed",expose:.35,burn:6,ticks:1},ribbon:{kind:"Exposed",expose:.55},coral:{kind:"Mend",heal:24},acorn:{kind:"Weakened",weaken:.45,counters:1,heal:14},candle:{kind:"Burning",burn:9,ticks:1,refund:1},squall:{kind:"Weakened",weaken:.35,counters:3},glacier:{kind:"Frozen",freeze:!0,expose:.15},orchid:{kind:"Mend",heal:10,weaken:.25,counters:3},comet:{kind:"Burning",burn:12,ticks:1,expose:.25},eclipse:{kind:"Exposed",expose:.35,weaken:.5,counters:1}},abilities:{techniqueCost:1,ultimateCost:3,ultimateMs:820,techniques:{ember:{name:"Cinder Fang",scale:1.14,expose:.2},brook:{name:"Foam Guard",scale:1.06,weaken:.35,counters:1},fern:{name:"Briar Snare",scale:1.12,weaken:.25,counters:1},kite:{name:"Arc Needle",scale:1.1,burn:6,ticks:1},cinder:{name:"Copper Bash",scale:1.08,weaken:.3,counters:1},opal:{name:"Pearl Lance",scale:1.08,expose:.25},thicket:{name:"Thorn Toss",scale:1.16,expose:.15},aurora:{name:"Dawn Wind",scale:1.08,heal:9},star:{name:"Flare Lens",scale:1.04,expose:.28},sunroot:{name:"Solar Seed",scale:1.06,burn:4,ticks:2},skytide:{name:"Sail Cutter",scale:1.18,expose:.14},jade:{name:"Jade Coil",scale:1.12,weaken:.2,counters:2},puff:{name:"Dew Drop",scale:1.04,heal:12},sprig:{name:"Root Hook",scale:1.1,weaken:.3,counters:1},flint:{name:"Magma Bite",scale:1.12,burn:5,ticks:1},ribbon:{name:"Silk Current",scale:1.06,weaken:.22,counters:2},coral:{name:"Shell Echo",scale:1.1,expose:.23},acorn:{name:"Oak Spur",scale:1.08,expose:.24},candle:{name:"Lantern Kiss",scale:1.07,heal:10},squall:{name:"Wind Shear",scale:1.06,expose:.27},glacier:{name:"Ice Mirror",scale:1.1,heal:8},orchid:{name:"Petal Dart",scale:1.16,expose:.18},comet:{name:"Tail Sweep",scale:1.12,weaken:.27,counters:1},eclipse:{name:"Night Spark",scale:1.08,burn:5,ticks:2}},ultimates:{ember:{name:"Crown of Embers",scale:2.35,burn:10,ticks:2,expose:.2},brook:{name:"Winter Tide",scale:2.08,freeze:!0,heal:14},fern:{name:"Heart of the Grove",scale:2.12,heal:30,weaken:.35,counters:2},kite:{name:"Forked Horizon",scale:2.4,expose:.5,refund:1},cinder:{name:"Molten Aegis",scale:2.22,burn:8,ticks:2,weaken:.45,counters:1},opal:{name:"Moonlit Abyss",scale:2.2,weaken:.55,counters:2,heal:15},thicket:{name:"Ancient Grasp",scale:2.04,freeze:!0,expose:.38},aurora:{name:"Polar Tempest",scale:2.28,expose:.35,heal:18},star:{name:"Supernova",scale:2.48,burn:12,ticks:1,refund:1},sunroot:{name:"Solstice Bloom",scale:2.26,heal:25,refund:1},skytide:{name:"Eye of the Storm",scale:2.14,freeze:!0,expose:.28},jade:{name:"Emerald Maelstrom",scale:2.1,freeze:!0,weaken:.3,counters:2},puff:{name:"Fogbound Sea",scale:2.16,weaken:.6,counters:2,refund:1},sprig:{name:"Bramble Rush",scale:2.32,heal:16,expose:.34},flint:{name:"Caldera Crash",scale:2.36,expose:.4,burn:7,ticks:2},ribbon:{name:"Tempest Waltz",scale:2.3,expose:.6,weaken:.28,counters:1},coral:{name:"Song of the Deep",scale:2.06,heal:36,expose:.25},acorn:{name:"Ironwood Oath",scale:2.14,heal:24,weaken:.45,counters:2},candle:{name:"Everflame",scale:2.2,burn:9,ticks:3,heal:12},squall:{name:"Hurricane Fang",scale:2.34,weaken:.45,counters:2,refund:1},glacier:{name:"Absolute Zero",scale:2.02,freeze:!0,refund:1},orchid:{name:"Garden of Dreams",scale:2.08,freeze:!0,heal:15},comet:{name:"Orbital Blaze",scale:2.55,burn:10,ticks:1,expose:.16},eclipse:{name:"Total Eclipse",scale:2.24,expose:.5,weaken:.4,counters:2}},combos:{FireWater:{name:"Steam Burst",bonus:18},FireNature:{name:"Wildfire",burn:10,ticks:2},FireStorm:{name:"Thunderclap",expose:.55},NatureWater:{name:"Bloom",heal:24},StormWater:{name:"Static Surge",weaken:.5,counters:2},NatureStorm:{name:"Tailwind",refund:1,heal:8}}},tag:{bannerMs:500,cost:1,opener:.55,finisher:.85,knockoutFocus:1},focusMax:3,skillCost:2,skillMultiplier:1.72,switchReduction:.78,victoryBase:40,firstClearBonus:40,medalReward:20,scoreBase:1e3,scorePerTurn:22,scorePerHp:3,maxTurns:70,elements:["Fire","Water","Nature","Storm"],strong:{Fire:"Nature",Nature:"Storm",Storm:"Water",Water:"Fire"},dragons:[{id:"ember",name:"Embertail",element:"Fire",skill:"Solar Burst",color:"#ee8254",accent:"#ffcf6d",unlock:0,form:0},{id:"brook",name:"Reedwing",element:"Water",skill:"Tidal Wave",color:"#55beca",accent:"#a7f5e9",unlock:0,form:1},{id:"fern",name:"Mossback",element:"Nature",skill:"Primal Force",color:"#80b56a",accent:"#dbec9b",unlock:0,form:2},{id:"kite",name:"Galespark",element:"Storm",skill:"Thunder Trail",color:"#a89ce5",accent:"#ecdeff",unlock:1,form:3},{id:"cinder",name:"Copperhide",element:"Fire",skill:"Flame Crown",color:"#c56751",accent:"#ffd083",unlock:3,form:2},{id:"opal",name:"Pearlfin",element:"Water",skill:"Moon Current",color:"#668cd6",accent:"#d2f8ff",unlock:5,form:3},{id:"thicket",name:"Barkhorn",element:"Nature",skill:"Giant Root",color:"#557e62",accent:"#c8f3a1",unlock:7,form:0},{id:"aurora",name:"Northsail",element:"Storm",skill:"Sky Rift",color:"#9775c8",accent:"#ffb9ec",unlock:9,form:1},{id:"star",name:"Starflare",element:"Fire",skill:"Starfall",color:"#ef9c6a",accent:"#fff5ba",unlock:12,form:3},{id:"sunroot",name:"Sunroot",element:"Nature",skill:"Sun Bloom",color:"#dbab67",accent:"#edecaa",unlock:0,form:2,recipe:["ember","fern"]},{id:"skytide",name:"Skytide",element:"Storm",skill:"Cloudburst",color:"#78b7d6",accent:"#e0c6ff",unlock:6,form:1,recipe:["brook","kite"]},{id:"jade",name:"Jadestream",element:"Water",skill:"Jade Flood",color:"#53bca0",accent:"#d8ffbb",unlock:10,form:0,recipe:["fern","opal"]},{id:"puff",name:"Mistpuff",element:"Water",skill:"Bubble Barrage",color:"#62cdc9",accent:"#d0ffff",unlock:0,form:1,recipe:["ember","brook"],lore:"Mistpuff carries fresh rain in its cheeks and sneezes tiny clouds when startled."},{id:"sprig",name:"Sprigstep",element:"Nature",skill:"Briar Leap",color:"#70cb9a",accent:"#dcffab",unlock:1,form:2,recipe:["brook","fern"],lore:"A trail of curled ferns marks every shortcut Sprigstep takes through the woods."},{id:"flint",name:"Flintjaw",element:"Fire",skill:"Basalt Break",color:"#e57848",accent:"#ffba6a",unlock:3,form:0,recipe:["ember","cinder"],lore:"Flintjaw taps its heavy tail against the cliffs to hear where the lava runs."},{id:"ribbon",name:"Ribbonbolt",element:"Storm",skill:"Static Spiral",color:"#b98ee4",accent:"#ffe7ff",unlock:2,form:3,recipe:["ember","kite"],lore:"Sailors watch its fluttering horns to spot a change of wind before the sails turn."},{id:"coral",name:"Coralbell",element:"Water",skill:"Reef Chime",color:"#5f8cdb",accent:"#ffaea7",unlock:5,form:1,recipe:["brook","opal"],lore:"The shell on its tail rings at low tide to guide stranded reef fish home."},{id:"acorn",name:"Acornshield",element:"Nature",skill:"Oakwall Roll",color:"#ab6939",accent:"#cded75",unlock:7,form:2,recipe:["fern","thicket"],lore:"Acornshield curls around fallen seeds until their first roots take hold."},{id:"candle",name:"Candlewick",element:"Fire",skill:"Wick Flare",color:"#eaa447",accent:"#fff1bc",unlock:4,form:0,recipe:["cinder","fern"],lore:"On foggy nights Candlewick perches on the pier and lights the last boat in."},{id:"squall",name:"Squallfin",element:"Storm",skill:"Gale Sweep",color:"#6168ba",accent:"#fff382",unlock:6,form:3,recipe:["kite","cinder"],lore:"One sweep of its fins parts a rainstorm just long enough for the gulls to pass."},{id:"glacier",name:"Glacierune",element:"Water",skill:"Crystal Surge",color:"#85bde5",accent:"#e3ffff",unlock:9,form:1,recipe:["opal","aurora"],lore:"Each winter a new blue line freezes into its crest, recording the coldest night."},{id:"orchid",name:"Orchidveil",element:"Nature",skill:"Petal Veil",color:"#53b897",accent:"#ff9dde",unlock:8,form:2,recipe:["thicket","opal"],lore:"When its frill opens at dusk, moths gather to dance in the perfumed air."},{id:"comet",name:"Cometmane",element:"Fire",skill:"Meteor Pounce",color:"#ed5355",accent:"#ffe88b",unlock:12,form:0,recipe:["star","cinder"],lore:"Its fiery mane sheds gold sparks that drift over Tidehaven like a shower of stars."},{id:"eclipse",name:"Eclipsewing",element:"Storm",skill:"Midnight Arc",color:"#625faa",accent:"#ffdd76",unlock:11,form:3,recipe:["aurora","kite"],lore:"At midnight it stretches its wings across the bay and traces lost constellations."}].map(n=>({...n,...Rs(n.id)})),atlas:{starsToReveal:6,trialFood:30,miniHp:12,miniAtk:2,bossHp:24,bossAtk:3,ward:.65,rootGuard:.8,stormFury:1.18},encounters:{threshold:.7,repeat:3,expose:.25,surgeMs:650,guardians:{ward:{name:"Riptide",window:1,scale:1.45,drain:1,hint:"Guard",element:"Water"},root:{name:"Briar Cage",window:2,scale:1.35,restore:10,hint:"Skill or Tag on Starflare",element:"Nature"},fury:{name:"Nightfall",window:1,scale:1.55,hint:"Switch or Tag",element:"Storm"}}},trials:[{name:"Sunken Vault",region:"Tidehaven",foes:["coral","puff","skytide"],hp:98,atk:24,target:15,boss:2,trial:0,coins:100},{name:"Thorn Maze",region:"Mosscrest",foes:["acorn","sunroot","orchid"],hp:175,atk:34,target:20,boss:2,trial:1,coins:160},{name:"Midnight Rift",region:"Northsail",foes:["glacier","squall","comet"],hp:245,atk:45,target:25,boss:2,trial:2,coins:220}],masterStages:[["Glasswater","puff sprig flint",218,43,22,10,60,156,"tag"],["Thunder Bay","aurora ribbon coral",226,45,23,10,66,182,"guard"],["Ashen Keep","candle jade cinder",231,46,25,11,72,208,"signature","mini"],["Tidal Crown","opal comet jade",250,47,24,12,80,234,"break","ward"],["Thornwatch","orchid acorn kite",256,49,25,12,86,254,"technique"],["Moon Garden","coral ember thicket",268,50,26,13,94,280,"relay"],["Blazing Grove","sunroot squall glacier",279,51,27,14,100,304,"ultimate","mini"],["Solar Thorn","ribbon opal star",290,52,27,15,108,336,"break","root"],["Frostline","glacier sprig squall",298,53,27,15,116,358,"signature"],["Falling Stars","star comet candle",300,55,26,16,124,390,"survive"],["Storm Citadel","skytide fern aurora",314,57,29,17,132,414,"tag","mini"],["Last Eclipse","jade star eclipse",326,59,30,18,148,480,"break","fury"]].map(([n,e,t,i,r,s,a,o,u,l],c)=>({name:n,foes:e.split(" "),hp:t,atk:i,target:r,level:s,food:a,firstFood:o,goal:u,master:c,region:["Tidehaven","Mosscrest","Northsail"][Math.floor(c/4)],...l?{trait:l,boss:2}:{}})),stages:[{name:"Reed Beach",region:"Tidehaven",foes:["brook","fern","ember"],hp:25,atk:15,target:7},{name:"Wind Pass",region:"Tidehaven",foes:["kite","fern","puff"],hp:53,atk:16,target:12},{name:"Ember Cave",boss:2,trait:"mini",region:"Tidehaven",foes:["ember","fern","flint"],hp:68,atk:21,target:13},{name:"Mist Reef",boss:2,trait:"ward",region:"Tidehaven",foes:["brook","kite","jade"],hp:86,atk:25,target:16},{name:"Verdant Ridge",region:"Mosscrest",foes:["fern","cinder","ribbon"],hp:102,atk:26,target:17},{name:"Pearl Strait",region:"Mosscrest",foes:["opal","kite","ember"],hp:123,atk:28,target:19},{name:"Scorched Woods",boss:2,trait:"mini",region:"Mosscrest",foes:["cinder","thicket","brook"],hp:144,atk:31,target:20},{name:"Root Temple",boss:2,trait:"root",region:"Mosscrest",foes:["thicket","fern","star"],hp:166,atk:34,target:22},{name:"Aurora Peak",region:"Northsail",foes:["aurora","kite","cinder"],hp:178,atk:36,target:22},{name:"Moon Lake",region:"Northsail",foes:["opal","aurora","thicket"],hp:197,atk:39,target:24},{name:"Stargate",boss:2,trait:"mini",region:"Northsail",foes:["star","opal","cinder"],hp:218,atk:43,target:25},{name:"Sky Guardian",boss:2,trait:"fury",region:"Northsail",foes:["thicket","aurora","eclipse"],hp:241,atk:46,target:27}]},xM=Gr.genetics,_M=Gr.mastery,MM=Gr.abilities,wM=Gr.academy});var Mu,ag,ld,wn,De,_i=Ze(()=>{bu();_u();Vo();Mu=Object.freeze([...ad]),ag={voltclaw:["Voltclaw",0,"Assassin","Forked Spark","Live Current","The first hit deals 12% more damage."],ashdrift:["Ashdrift",0,"Controller","Drifting Haze","Soft Landing","Reduce the first hit taken by 10%."],cinderwing:["Cinderwing",1,"Bruiser","Coal Fan","Afterburn","A successful spell leaves a 4 HP burn for two turns."],duskfire:["Duskfire",2,"Mage","Black Flame","Last Light","Spells deal 18% more damage against a burning target."],nightveil:["Nightveil",0,"Controller","Ghostlight","Cold Shadow","Reduce incoming spell damage by 10%."],wraith:["Wraith",3,"Controller","Veil of Mists","Fade Away","The first strike below half health deals 40% less damage."],sunburst:["Sunburst",2,"Mage","Arc Flash","Solar Flare","A full focus bar boosts spell damage by 18%."],tempest:["Tempest",2,"Controller","Charged Cloud","Static Fog","A marked rival deals 18% less damage."],nightbolt:["Nightbolt",3,"Assassin","Silent Bolt","Night Hunt","Deal 24% more damage to a rival below half health."],brine:["Brinespark",1,"Healer","Salt Surge","Conductivity","When a spell lands, restore 8 HP to the weakest ally."],briar:["Briarthorn",2,"Tank","Thorn Ward","Backlash","Reflect 8 HP on the first direct hit each turn."],umbra:["Umbracrown",4,"Mage","Total Eclipse","Crown of Dusk","Spells against marked foes deal 25% more damage and restore 12 HP."],dew:["Dewdrop",0,"Healer","Dew Kiss","First Sip","The first heal on a wounded ally restores 5 extra HP."],soot:["Sootpaw",0,"Bruiser","Cinder Swipe","Warm Pads","Striking a burning rival restores 4 HP."],thimble:["Thimblethorn",1,"Tank","Burr Wall","Snag","The first rival to strike this dragon loses 6 HP."],glass:["Glasswing",1,"Assassin","Prism Cut","Fine Edge","Strikes deal 15% more damage to rivals at full HP."],nettle:["Nettlespark",1,"Bruiser","Stinging Lash","Static Barbs","After taking a spell hit, the next strike deals 9 extra damage."],moth:["Sunmoth",2,"Mage","Lantern Dust","Sunspots","Spells against marked rivals restore 10 focus."],bell:["Bellfrost",2,"Healer","Chime of Ice","Clear Note","Healing a marked ally also removes the mark."],hook:["Galehook",2,"Assassin","Scythe Dive","Crosswind","The first strike after switching in deals 20% more damage."],fox:["Foxfire",2,"Controller","Phantom Trail","Decoy","The first time a rival marks this dragon, that rival is also marked."],amber:["Amberkeep",3,"Tank","Resin Guard","Hardening","Each hit taken reduces the next hit by 5%, up to 20%. Switching out resets the reduction."],lace:["Moonlace",3,"Healer","Silver Thread","Moon Pool","Healing another dragon also restores 12 HP to Moonlace."],rime:["Rimefang",3,"Bruiser","Hail Bite","Cold Snap","The first strike below half HP deals 24 extra damage."],dawn:["Dawnchorus",4,"Healer","Morning Song","First Light","Once per battle, when an ally falls below half HP and survives, restore 25 HP to that ally."],solstice:["Solstice",4,"Tank","Sunwheel","Longest Day","Once per battle, a hit that would knock out Solstice leaves it at 1 HP."]},ld=[["ember","Fire",106,"","Banked heat","Attack","One of the two flame keepers in your first nest."],["brook","Water",103,"","River sense","HP","A spring healer in your first nest."],["fern","Nature",110,"","Thick hide","HP","A guardian from the first grove in your nest."],["voltclaw","Electric",108,"","Quick paws","Attack","The striped hunter in your first nest."],["ashdrift","Smoke",104,"ember brook","Soft wings","HP","Cool a flame with river water. Catch the smoke before it clears."],["cinderwing","Fire Smoke",133,"ember ember","Hot ash","Attack","Bring together two different Embertails. One flame smoulders inside the other."],["duskfire","Fire Dark",159,"ember cinderwing","Night sight","Attack","Return the smoky flame to a pure flame. The embers turn black."],["nightveil","Dark",111,"ashdrift duskfire","Silent flight","Attack","Let pure smoke smother the last light in a black flame."],["wraith","Smoke Dark",198,"ashdrift nightveil","Mist walker","HP","Give the drifting smoke a shadow of its own."],["sunburst","Fire Electric",163,"ember voltclaw","Superheated","Attack","Send a striped hunter\u2019s spark through a living flame."],["tempest","Smoke Electric",155,"ashdrift voltclaw","Cloud runner","Attack","Charge a cloud of pure smoke with the striped hunter."],["nightbolt","Dark Electric",202,"nightveil voltclaw","Silent strike","Attack","Send a spark through the blue ghost flame of the night."],["brine","Water Electric",129,"brook voltclaw","Salt scales","HP","A river healer and a striped hunter cross paths in the surf."],["briar","Nature Dark",166,"fern nightveil","Barbed hide","HP","Grow thorns where the forest meets the blue ghost flame."],["umbra","Dark Smoke Electric",248,"wraith nightbolt","Eclipse bearer","Attack","Bind the ghost of the mist to the lightning that hunts after dusk."],["kite","Storm",131,"brook tempest","Tailwind","Attack","Rain falls when a river meets a charged cloud. Follow the wind."],["cinder","Fire Earth",139,"ember ashdrift","Copper scales","HP","Temper glowing ash in the heat of an Embertail."],["opal","Water Light",161,"brook brine","Pearl scales","HP","Let a river healer wash the salt from a charged pearl."],["thicket","Nature Earth",165,"fern sunroot","Rooted","HP","Return the sun-warmed roots to the first grove to grow a horned oak."],["aurora","Storm Light",207,"kite opal","Polar wind","Attack","Carry the light of a pearl into a thundercloud."],["star","Fire Light",246,"sunburst aurora","Starlight","Attack","Bring the sun\u2019s electric flare to the northern lights."],["sunroot","Nature Fire",134,"ember fern","Sun fed","HP","Warm the forest guardian with a little living fire."],["skytide","Water Storm",194,"brook kite","Rain caller","HP","Lift river water on the wings of a storm."],["jade","Water Nature",242,"brook orchid","Jade scales","HP","Bathe the dusk orchid in the first river until its scales turn to jade."],["puff","Water Smoke",105,"brook ashdrift","Bubble breath","Attack","Send smoke back over the river until it becomes a fine mist."],["sprig","Nature Water",108,"brook fern","Spring step","Attack","Water the first grove to wake its smallest sprout."],["flint","Earth Fire",137,"ember cinder","Basalt hide","HP","Heat the copper guardian in a pure flame until the rocks split."],["ribbon","Storm Fire",132,"ember kite","Wind dancer","Attack","Let the storm catch a flame and pull it into a ribbon."],["coral","Water Light",158,"brook opal","Reef call","HP","A river healer can make a moon pearl ring like a bell."],["acorn","Nature Earth",164,"fern thicket","Oak plates","HP","Bring the horned oak back to its first grove for shelter."],["candle","Fire Nature",130,"cinder fern","Wax coat","HP","A copper spark and leaves can keep a tiny flame alive."],["squall","Storm Earth",168,"kite cinder","Gust rider","Attack","Let a storm catch the edge of a copper shell."],["glacier","Ice Light",199,"opal aurora","Glacial shell","HP","Chill a moon pearl under the northern lights."],["orchid","Nature Light",201,"thicket opal","Night bloom","HP","A horned tree flowers when a moon pearl opens."],["comet","Fire Earth Light",252,"star cinder","Meteor core","Attack","Wrap a burning star in copper and cast it across the sky."],["eclipse","Storm Dark Light",255,"aurora kite","Night sky","HP","Fold the northern lights back into their first storm."],["dew","Water Nature",103,"sprig puff","Morning mist","HP","Catch a bead of river mist on the smallest sprout."],["soot","Fire Smoke",110,"candle ashdrift","Coal paws","Attack","Blow a soft cloud of ash over a tiny candle flame."],["thimble","Nature Earth",135,"acorn sprig","Burr shell","HP","Tuck a sprout under the round shield of an acorn."],["glass","Ice Earth",138,"flint glacier","Obsidian edge","Attack","Strike a flint against a glacier to cut a wing of glass."],["nettle","Nature Electric",131,"briar voltclaw","Prickly vines","Attack","Send the striped hunter\u2019s spark down a thorny briar."],["moth","Light Nature",157,"dew candle","Sun dust","Attack","A dewdrop catches a candle\u2019s glow. Something stirs in the leaves."],["bell","Water Ice",160,"coral glass","Frozen chime","HP","Ring a coral bell with the edge of a glass wing."],["hook","Storm Fire",166,"ribbon squall","Hooked tail","Attack","Let a squall curl a bright ribbon into a hook."],["fox","Smoke Dark",162,"soot nightveil","False trail","HP","Follow sooty paw prints into the night veil. Three lights lead you astray."],["amber","Earth Nature Electric",204,"thimble nettle","Amber plates","HP","Seal a stinging nettle in the resin of a thimble-shaped burr."],["lace","Light Dark",196,"moth fox","Silk mantle","HP","Guide a sunlit moth towards the fox\u2019s three ghost lights."],["rime","Ice Storm",206,"bell hook","Frost bite","Attack","Swing a frozen bell from the hook of a gale. Listen for the crack of hail."],["dawn","Nature Light",244,"lace amber","Song feathers","HP","Drape moonlit lace over an amber keep. The first note wakes the forest."],["solstice","Ice Light Storm",254,"dawn rime","Sun disc","HP","Let the dawn chorus reach the fangs of winter. The sun holds still above the ice."]],wn=Object.freeze(ld.map(n=>n[0])),De=Object.freeze(Object.fromEntries(ld.map(([n,e,t,i,r,s,a],o)=>{let u=Gr.dragons.find(b=>b.id===n),[l,c,h,f,p,g]=u?[u.name,xu[n][0],u.role,u.skill,u.passive.name,nd(n)]:ag[n],y=Object.freeze(i?i.split(" "):[]),m=Object.freeze(e.split(" ")),d={Tank:.69,Bruiser:.57,Controller:.53,Mage:.41,Healer:.54,Assassin:.35}[h],T=(c+1)*(s==="HP"?4:1),_=Math.round(2*t*d)+(s==="HP"?T:0),v=Math.round(t*(1-d)/2)+(s==="Attack"?T:0);return[n,Object.freeze({id:n,no:o+1,name:l,tier:c,rarity:Mu[c],elements:m,role:h,skill:f,trait:r,traitStat:s,traitBonus:T,passive:p,effect:g,power:t,hp:_,attack:v,parents:y,hint:a})]})))});function og(n,e,t){let i=n.createGain();i.gain.value=0,i.gain.setTargetAtTime(.85,n.currentTime,.023),i.connect(n.destination);let r=n.createBuffer(1,Math.ceil(n.sampleRate*2.7),n.sampleRate),s=r.getChannelData(0);for(let S=0;S<s.length;S++)s[S]=Math.random()*2-1;let a=n.createStereoPanner?.(),o=n.createStereoPanner?.();a&&o&&(a.pan.value=-.68,o.pan.value=.68,a.connect(i),o.connect(i));let u=[];function l(S){let E=n.createBufferSource(),x=n.createBiquadFilter(),w=n.createBiquadFilter(),A=n.createGain();if(E.buffer=r,E.loop=!0,x.type="highpass",x.frequency.value=S?96:460,w.type="lowpass",w.frequency.value=S<0?820:S>0?1130:4400,x.Q.value=w.Q.value=.58,A.gain.value=S?.036:t*.037,E.connect(x).connect(w).connect(A).connect((S<0?a:S>0?o:null)??i),E.start(0,Wi(0,2.6)),u.push(E),S){let C=n.createOscillator(),k=n.createGain();C.frequency.value=S<0?.11:.076,k.gain.value=S*.022,C.connect(k).connect(A.gain),C.start(),u.push(C)}return A.gain}l(-1),l(1);let c=l(0);function h(S,E,x,w,A,C="sine",k=i,B=.012){let O=n.currentTime+x,I=n.createGain();I.gain.setValueAtTime(0,O),I.gain.linearRampToValueAtTime(A,O+B),I.gain.exponentialRampToValueAtTime(A*.001,O+w),I.connect(k);function P(N){N.setValueAtTime(S,O),N.exponentialRampToValueAtTime(E,O+w*.61)}if(C==="air"){let N=n.createBufferSource(),H=n.createBiquadFilter();H.type="bandpass",H.Q.value=.78,P(H.frequency),N.buffer=r,N.connect(H).connect(I),N.start(O,Wi(0,1.7)),N.stop(O+w)}else{let N=n.createOscillator();N.type=C,P(N.frequency),N.connect(I),N.start(O),N.stop(O+w)}}function f(S,E,x,w,A){h(S*1.004,S,E,x,w,"sine",A),h(S*2.02,S*2,E,x*.43,w*.21,"sine",A)}let p=n.currentTime+Wi(1.2,3.8),g=n.currentTime+Wi(11,23),y=-1,m=-1,d=-1,T=-1,_=-1;function v(S,E){let x=n.currentTime;if(E!==t&&(t=E,c.setTargetAtTime(E*.037,x,.38)),x>=p){let w=Math.random()<.5?a:o,A=(1-.72*E)*.011;if(S>.55){let C=Wi(2700,3250);for(let k=0;k<6;k++)h(C,C*1.04,k*.068+(k>=3?.17:0),.062,A*.42,"sine",w)}else{let C=Wi(1240,1690);h(C,C*1.56,0,.19,A,"sine",w,.055),h(C*1.31,C*.78,.174,.22,A*.86,"sine",w,.034),Math.random()<.55&&h(C*.9,C*1.2,.53,.17,A*.49,"sine",w,.04)}p=x+Wi(4,11)+t*6}x>=g&&x-m>2&&x-d>2&&((S>.55?[494,740,587]:[587,880,659]).forEach((A,C)=>f(A,C*Wi(.28,.44),1.65,.016-C*.002,C===1?o:a)),g=x+Wi(21,44))}function b(S,E){let x=n.currentTime;if(S==="tap"){if(x-y<.075)return;y=x,h(620,815,0,.097,.075);return}let[w,A,C]=Go[E]||Go.ember;if(S==="hatch"){if(x-_<.48)return;_=x;for(let B of[0,.063])h(3100,660,B,.066,.108,"air",i,.002),h(760,245,B,.048,.04,"triangle",i,.003);h(A*.75,C,.105,.14,.047),[w,A,C,C*1.5].forEach((B,O)=>f(B,.18+.096*O,.54+O*.095,.072));return}if(S==="warm"||S==="mist"||S==="sing"||S==="shine"||S==="gate"){if(x-T<.046)return;T=m=x,S==="warm"?(h(245,1080,0,.34,.085,"air",i,.053),h(w*.6,w,.018,.39,.087,"triangle",i,.041)):S==="mist"?(h(2600,1300,0,.3,.077,"air",i,.036),h(A,A*2,.04,.11,.051),h(C,C*1.7,.122,.105,.044)):S==="sing"?(h(w*.95,w,.016,.24,.075),h(w,A,.116,.28,.062),h(C,C*1.014,.206,.285,.06)):S==="shine"?(f(A*1.5,.012,.28,.054),f(C*2,.084,.39,.048)):f(C,.012,.185,.064);return}if(S==="friend"||S==="memory"||S==="beacon"){if(x-d<.35)return;d=x,(S==="beacon"?[294,440,587,740,880,1175]:S==="memory"?[w,A,C,C*1.5]:[w,A,C]).forEach((B,O)=>f(B,.06+O*.136,.85,.094-O*.006));return}if(!(x-m<.092))if(m=x,S==="fly"){for(let k of[0,.36,.73])h(260,1640,k,.39,.17,"air",i,.132);f(A,.16,.42,.065),f(C,.42,.6,.075)}else if(S==="feed"){for(let k of[0,.14])h(325,130,k,.125,.087,"triangle"),h(1130,470,k,.1,.085,"air");h(w,A,.32,.28,.081)}else{let k=E==="voltclaw"||E==="nightbolt",B=E==="nightveil"||E==="wraith"||E==="umbra",O=k?.081:B?.15:.116;(S==="play"?[A,w,C,C*1.5]:[w,A,C]).forEach((P,N)=>{h(P*(k?1.23:.935),P,N*O,O*2.5,.088,B?"sine":"triangle"),h(P*2,P*2.03,N*O,O*2.1,.023)}),B?h(C*.5,C*.5,.15,.59,.06,"sine",i,.093):E==="brook"?h(w,w*2,.24,.18,.066):E==="fern"?h(490,170,.09,.21,.14,"air"):h(400,k?3300:1400,0,.36,.082,"air",i,.052)}}function M(){let S=n.currentTime;i.gain.setTargetAtTime(0,S,.003);for(let E of u)E.stop(S+.025);setTimeout(()=>i.disconnect(),33)}return{weather:v,play:b,hush:M}}function ud(){let n,e,t=0,i=0,r=!1;function s(l){if(!r)try{if(!l){if(!e)return;e.hush(),e=void 0;let c=n;setTimeout(()=>{!e&&c?.state==="running"&&c.suspend().catch(()=>{})},35);return}if(!n||n.state==="closed"){let c=window.AudioContext||window.webkitAudioContext;if(!c)return;n=new c,e=void 0}n.state!=="running"&&n.resume().catch(()=>{}),e??(e=og(n,t,i))}catch{e=void 0}}function a(l,c){t=cd(l),i=cd(c),n?.state==="running"&&e?.weather(t,i)}function o(l,c="ember"){n?.state==="running"&&e?.play(l,c)}function u(){if(r)return;s(!1),r=!0;let l=n;n=void 0,l&&l.state!=="closed"&&setTimeout(()=>l.close().catch(()=>{}),39)}return{enable:s,weather:a,play:o,dispose:u}}var Go,wu,cd,Wi,hd=Ze(()=>{_i();Go={ember:[294,440,587],brook:[440,494,659],fern:[196,294,247],voltclaw:[587,880,740],ashdrift:[330,294,440],cinderwing:[392,494,784],duskfire:[220,165,330],nightveil:[247,370,294],wraith:[370,659,494],nightbolt:[494,370,740],umbra:[147,294,220]},wu=[220,247,294,330,370,440,494,587,659,740,880,988,1175];wn.forEach((n,e)=>{if(Go[n])return;let t=e%6,i=Math.floor(e/6);Go[n]=[wu[t],wu[t+1+i%3],wu[t+4+Math.floor(i/3)]]});cd=n=>Math.min(1,Math.max(0,n||0)),Wi=(n,e)=>n+(e-n)*Math.random()});function fg({width:n,path:e,turns:t},i){let r=e.length,s=e[0],a=e.at(-1),o=[-n,1,n,-1],u=Array(r);e.forEach((g,y)=>{let m=y===0?1:1<<o.indexOf(e[y-1]-g),d=y===r-1?4:1<<o.indexOf(e[y+1]-g);u[g]=m|d});let l=u.map((g,y)=>Su(g,(4-t[y])%4));for(let g of i)l[g]=Su(l[g],1);let c=new Set,h=s,f=1,p=!1;for(;h>=0&&h<r&&l[h]&f&&!c.has(h);){c.add(h);let g=l[h]^f;if(h===a&&g===4){p=c.size===r;break}if(g===2&&h%n===n-1||g===8&&h%n===0)break;h+=o[Math.log2(g)],f=Su(g,2)}return{tiles:l,wet:c,done:p,start:s,end:a,next:e.find(g=>l[g]!==u[g])}}function dg({switches:n},e){let t=new Set(n);for(let r of e)t.has(r)?t.delete(r):t.add(r);let i=Array(9).fill(!0);for(let r of t)i[r]=!i[r],r%3!==0&&(i[r-1]=!i[r-1]),r%3!==2&&(i[r+1]=!i[r+1]),r>=3&&(i[r-3]=!i[r-3]),r<6&&(i[r+3]=!i[r+3]);return{lit:i,done:i.every(Boolean),next:t.values().next().value}}function pg({width:n,start:e,end:t,gems:i,angles:r,flips:s},a){let o={...r};for(let m of[...s,...a]){if(!Object.hasOwn(o,m))return null;o[m]^=2}let u=3*n,l=new Set,c=Array(u).fill(0),h=e,f=1,p,g=!1;for(;h>=0&&h<u&&!l.has(h*4+f);){if(l.add(h*4+f),p===void 0&&o[h]!==r[h]&&(p=h),c[h]|=1<<(f^2),o[h]&&(f^=o[h]),c[h]|=1<<f,f===1&&h%n===n-1){g=h===t;break}if(f===3&&h%n===0)break;h+=[-n,1,n,-1][f]}let y=i.filter(m=>c[m]).length;return{rays:c,faces:o,count:y,exit:g,next:p,done:g&&y===i.length}}function Xo(n,e=[]){let t=typeof n=="string"&&Ln[n]?.puzzle;if(!t||!Array.isArray(e))return null;let i=t.type==="mirrors"?12:t.path?.length??(t.type==="lights"?9:t.type==="order"?t.notes.length:4);for(let s of e)if(!Number.isInteger(s)||s<0||s>=i)return null;if(t.type==="mirrors")return pg(t,e);if(t.type==="water")return fg(t,e);if(t.type==="lights")return dg(t,e);let r=e.every((s,a)=>t.notes[a]===s);return{match:r,done:r&&e.length===t.notes.length,next:t.notes[e.length]}}var Wr,Xr,qr,Ra,lg,Wo,cg,fd,ug,hg,Ln,Su,dd,La=Ze(()=>{Wr=n=>({type:"echo",notes:n}),Xr=(n,e)=>({type:"order",notes:n,clues:e}),qr=(n,e,t)=>({type:"water",width:n,path:e,turns:t}),Ra=n=>({type:"lights",switches:n}),lg=[["m1","The Silent Bell","Mira rings the harbour bell at dawn. For the first time in a hundred tides, Aster, the guardian of the river, gives no answer.","A faint reply trembles up through the planks. Mira lifts a wet brass feather from the jetty.","Echo the harbour call",Wr([1,2,0])],["m2","The Broken Jetty","A sudden surge tears the jetty in two. Mistpuff and its flock are fighting over the last dry plank.","The flock settles aboard Mira\u2019s ferry. The feather fits a tiny lock in the water gauge.","Clear a way to the gauge"],["m3","Water Runs Uphill","The gauge reads backwards. Its little channels once showed where each stream entered the harbour.","Blue water traces a path to the old floodgate. The river is flowing back into the forest.","Repair the water gauge",qr(3,[0,1,2,5,4,3,6,7,8],[1,0,1,0,1,2,0,0,1])],["m4","The Floodgate","Copperhide braces against the buckling gate. To open the lock, you must draw the keeper off the wheel.","Mira turns the wheel and eases the pressure. A silver scale drifts down from the flooded trees.","Draw out the Sluice Keeper"],["m5","Drowned Ferns","Vines snarl the ferry\u2019s rudder where a footpath used to be. Nettlespark races down the stems in a shower of green sparks.","The runners loosen their grip. A trail of wet footprints leads to a ring of floating stones.","Free the ferry from the vines"],["m6","The Reed Crossing","Mira knows the old crossing rhyme. Each line tells you which stone can carry your weight.","The stones rise into a bridge. On the far bank a lantern sways, though the air is still.","Find the order of the stones",Xr([2,0,3,1],["Rain goes first.","Leaf goes last.","Sun comes before Moon."])],["m7","Lantern Fen","One lantern becomes three, then nine. Mira spots Foxfire\u2019s tail behind a light moving against the wind.","The false lights wink out. In their place, a single flame points towards a vast knot of thorns.","Follow the true lantern"],["m8","Heart of the Mire","Briarthorn has woven a living dam around a nest of sleeping hatchlings. The next surge will roll right over it.","With the nest safe on the ferry, the warden parts the thorns. Aster\u2019s call pours through the gap from high above.","Reach the nest behind the dam"],["m9","The Rain Stair","The falls have drowned the stairway. Mira finds a carved stream that could lead the water around the steps.","The torrent splits, uncovering a hundred steps of blue stone. Each one bears a tiny brass feather.","Divert the waterfall",qr(4,[0,4,8,9,5,1,2,3,7,6,10,11],[0,1,1,0,1,0,0,1,2,1,1,2])],["m10","Silver Cascade","Bellfrost\u2019s chimes freeze the spray into silver needles. Between the notes, Mira hears something struggling to breathe.","As the ice melts, a voice whispers through the water. \u201CI can hold it a little longer.\u201D","Break the spell of the ice"],["m11","A Voice in the Falls","Five notes drift through the curtain of water. Mira cups her hands around the feather and asks you to send them back.","Aster answers clearly at last. \u201CThe spillway is sealed and the old tree is full to bursting.\u201D","Answer Aster\u2019s call",Wr([0,2,3,1,2])],["m12","The Roaring Arch","Skytide turns the mist into a storm above the last bridge. The arch is the only way into the towering tree.","The storm breaks and the roots unfold. Inside the trunk, stone stairs spiral up through the heartwood.","Cross the Storm Herald\u2019s bridge"],["m13","The Hollow Stair","The stone lookouts wake at the sound of your steps. Acornshield rolls down the stairs like a loose boulder.","The lookouts bow as you pass. Ruins gleam through the leaves, higher than the clouds.","Climb past the stone lookouts"],["m14","The Last Seal","At the ruined arch, Eclipsewing spreads a shadow over the brass seal. A silver tail strains beneath the weight of the water.","The shadow lifts and the feather turns in the seal. One final guardian stands beside the spillway wheel.","Reach the seal in the ruins"],["m15","Crown of the Tree","Aster is holding back a whole river. The Crown Warden will only share the weight with a flight strong enough to turn the wheel.","Together you lift the spillway and the forest draws breath. At dawn Mira rings the harbour bell, and this time Aster answers from the rail beside her.","Win the Crown Warden\u2019s trust"],["s1","Beacon Bugs","A family of glow beetles has settled in the harbour lamps. One bright little belly can wake all its neighbours.","The ferry finds its berth by beetle light. One stowaway blinks in the pocket of Mira\u2019s coat.","Light every harbour lamp",Ra([0,8])],["s2","Net of Sparks","A fishing net shivers with trapped sparks. The spark hunters think you have come to steal their catch.","Sunburst lets you cut one knot. A school of tiny electric fish slips back into the bay.","Free the spark hunters\u2019 catch"],["s3","A Picnic in the Rain","A damp picnic basket hangs from a branch. Its four clasps bear the marks of a weather riddle.","The basket springs open. Under a perfectly dry napkin are four warm berry buns.","Open the picnic basket",Xr([1,3,2,0],["Sun comes last.","Moon follows Leaf directly.","Rain comes after Moon."])],["s4","The Thirsty Grove","Even in a flood, the orchids at the top of the trees are thirsty. Their bamboo pipes have twisted in the wind.","A single drop falls into each flower. The whole canopy opens at once.","Water the high orchids",qr(3,[2,5,8,7,4,1,0,3,6],[1,2,1,0,0,1,0,2,1])],["s5","The Orchid Thief","Orchidveil is plucking petals faster than the flowers can open. Follow the pink trail before the rain washes it away.","You find a cold hatchling wrapped in petals. Mira offers her scarf, and the last orchid keeps its bloom.","Catch up with Orchidveil"],["s6","The Missing Verse","Someone has carved the first verse of a lullaby beside the falls. The rest comes down in drops from the ledge.","The ledge hums the last line. Far below, the hatchlings tuck their noses beneath their wings.","Play the missing verse",Wr([2,0,0,3])],["s7","Under the Spray","A wet bundle of letters is wedged behind a ledge. Ashdrift and the mist divers have claimed it as a pillow.","The divers trade their pillow for a tuft of dry moss. Inside is a drawing of a tree full of boats.","Recover the river mail"],["s8","The Courier\u2019s Pack","A river courier left five parcels by the falls. The marks on the straps tell you how to stack them for the climb.","The pack settles lightly on your shoulders. The top parcel smells of cinnamon.","Pack the parcels in order",Xr([4,1,0,2,3],["Star is first and Moon last.","Leaf sits just before Sun.","Rain comes after Sun."])],["s9","A Nest in the Ruins","Glacierune guards a clutch of eggs in the cracks of a crumbling wall. A safer shelf lies a wingbeat away.","The keeper lets you carry the last egg. Its shell taps twice against your palm.","Guide the keeper to safety"],["s10","Letters Home","Old couriers marked the way home with lanterns on the branches. A few are still burning after all these years.","From the ground, the lit branches spell a single word in the old script. Mira reads it aloud, \u201CHome.\u201D","Relight the courier route",Ra([1,3,4,8])],["h1","A Light Below","Through a gap in the pier you see lamps under the water. A tiny gate swings shut whenever the lights go out.","The gate opens on a miniature harbour built entirely from shells. A crab in a captain\u2019s hat waves you through.","Unlock the shell harbour",Ra([2,3,7])],["h2","The Singing Well","Deep among the roots, an empty well sings up to the leaves. Its tune changes whenever the moon comes out.","A brass bucket rises on its own. Inside, a single raindrop keeps singing.","Return the well\u2019s song",Wr([3,2,1,3,0,1])],["h3","Behind the Falls","Hidden beneath a sheet of spray, a mosaic of channels surrounds an unopened stone flower.","The stone petals spread. For one breath, every drop in the waterfall hangs still.","Wake the stone flower",qr(4,[3,2,1,0,4,5,6,7,11,10,9,8],[1,1,0,2,2,0,1,3,2,1,1,0])],["h4","The Keeper\u2019s Bench","Five worn marks shine on a bench carved high in the tree. An inscription describes Aster\u2019s favourite view.","For a moment you see through Aster\u2019s eyes. Every bend in the river holds a tiny memory.","Read the marks on the bench",Xr([3,0,4,1,2],["Sun comes second.","Moon is before Sun.","Star follows Sun directly.","Leaf is before Rain."])],["h5","The Sunken Vault","Far below the ruins a door of amber opens onto clear water. Solstice guards the last chamber in a pool of sunlight.","The sentinel steps aside. Hundreds of brass feathers hang from the ceiling, one for every guardian who has watched over the river.","Meet the Vault Sentinel"]],Wo=(n,e,t,i,r)=>({type:"mirrors",width:4,start:n,end:e,gems:t,angles:i,flips:r}),cg=[["e1","Glass Tears","With Aster flying again, Mira sails you from the Emerald Wilds to Emberfall. Every window in Glass Harbour is weeping beads of red glass.","Cool water fills the glass flower under the quay. One last bead drops into Mira\u2019s palm, ticking like a tiny clock.","Cool the glassmakers\u2019 quay",qr(3,[2,1,0,3,4,5,8,7,6],[2,0,0,1,1,1,1,0,1])],["e2","Up the Mast","Sootpaw has chased a glassmaker up the mast of a fishing boat. Each tick sends the Ash Whiskers pouncing at her apron.","Safe on deck, Iona recognises the beat of the forge pump. \u201CBut I shut it down last winter!\u201D","Bring the glassmaker down"],["e3","The Caldera Lamps","The pump sends heat from the caldera to every workshop in town. Only one of the nine lamps on its pressure gauge still burns.","In the lamplight you see the needle bend against its stop. High on the crater rim a whistle shrieks, and the pump beats faster.","Light the pressure gauge",Ra([0,2,7])],["e4","Glasswing\u2019s Watch","A single whistle calls the forge to life at the start of a shift. The sound is coming from a vent behind Glasswing\u2019s outstretched wings.","The Glasswatch Captain folds her wings, revealing a ship\u2019s whistle jammed in the vent. Each puff of steam calls for more fire.","Get a look inside the vent"],["e5","The Runaway Forge","Cometmane answers every call with a fresh blast of flame. Draw the Ember Warden away long enough for Mira to reach the whistle.","Mira pulls the whistle free, the vent exhales and the windows of Glass Harbour stop weeping. Far beyond the reef, a ship whistles back.","Draw Cometmane off the forge"],["e6","Sun Through Stone","Iona finds a tiny sun engraved on the whistle. Across the reef, the same mark glints on the mouth of a sea cave.","The light slips through the rock. Beneath your boat a whole fleet of glass ships glows blue.","Send sunlight into the cave",Wo(8,3,[5,2],{9:1,1:1},[9,1])],["e7","The Diving Bell","Iona lends you a brass diving bell to reach the ships. Pearlfin and the Cave Divers have tied its chain to a reef.","Down you go. Through the porthole, a girl on a sunken ship waves. She has a cup of tea in her hand.","Free the diving bell"],["e8","The Empty Berth","\u201CWe dive below the storms,\u201D says the girl, opening an airlock. \u201COnly Skylark sails above them.\u201D She offers you the keys to the ship register.","Skylark is carrying six frost eggs to the Sky Kilns. Beside the entry, two whistles are stamped in red. One is missing.","Open the ship register",Xr([4,2,3,0,1],["Rain follows Star directly.","Moon is third.","Leaf is last, just after Sun."])],["e9","Sails in the Mist","A whistle sounds above the waves. Wraith sends a fleet of ghostly sails across your path. Only one leaves a wake.","The last ghost fades. The wake leads to a broken spar with a fresh message scratched into it. \u201CLight the way up.\u201D","Break through the false fleet"],["e10","The Beacon Keeper","Above the cavern, Skytide guards a lighthouse with its shutters clamped shut. Mira raises the spar so the keeper can see the message.","The shutters open. A shaft of light spears the clouds and reveals a staircase of floating basalt islands.","Win the keeper\u2019s trust"],["e11","Up the Chimney","Mira rides the warm air above the lighthouse. Galespark dives past with a frosted rope tangled around one wing.","Galespark shakes off the rope and leads you to three windmills. Their blades are crusted with ice.","Loosen the frozen rope"],["e12","The Windmills","Three frozen sails block the warm draft to the Sky Kilns. Iona holds up a mirror. \u201CWe can borrow a little daylight.\u201D","The sails turn. Steam clears from an airship caught by its anchor in the uppermost wheel. Skylark is still up here!","Thaw the windmill sails",Wo(4,11,[1,6,10],{4:1,0:1,3:3,7:1,5:1,9:3},[4,3,5,9])],["e13","Under the Hull","Flintjaw braces a broken cradle under the listing ship. A little cloud of snow escapes through a split in the hull.","The cradle holds. You hear six tiny sneezes inside the cargo bay. The eggs have already hatched.","Get close enough to mend the cradle"],["e14","Whistle in the Wind","Tempest is caught in a storm of sparks around the ship\u2019s boiler. A second brass whistle rattles on the safety valve.","A flash of ice reveals the anchor chain. It runs through a vent all the way down to Glass Harbour.","Quiet the storm at the valve"],["e15","Skylark\u2019s Last Line","Northsail shields six shivering hatchlings. \u201COur first whistle fell down the vent. We\u2019ve been calling for help ever since.\u201D","You catch the brood as Mira cuts the chain. Skylark sails free. One hatchling breathes a map of Frostspire onto the glass.","Bring the hatchlings to safety"],["d1","The Lensmaker\u2019s Box","Five rune stones rattle in a lensmaker\u2019s box. A note tied to the handle explains how to set them in the lid.","The box opens to reveal a blue lens. Through it, Mira spots a staircase cut into solid black rock.","Set the stones in the lid",Xr([1,4,3,2,0],["Moon sits in the middle.","Star follows Leaf directly.","Sun goes last."])],["d2","A Tune in Glass","Little glass bells hang across a sealed arch of black rock. Every breeze plays the same five notes.","The arch shivers and a hidden latch clicks open. A sliver of blue light slips through the crack.","Play the tune of the wind",Wr([3,0,1,1,2])],["d3","The Bottle Post","Iona\u2019s letters float in glass bottles. One is spinning in circles in a warm current beneath the quay.","The bottle drifts ashore. Inside, a child has drawn a ship sailing upside down in a sky full of fish.","Steer the bottle to shore",qr(3,[0,1,2,5,4,3,6,7,8],[1,1,1,0,1,1,0,1,1])],["d4","The Coral Cradle","Jadestream circles a tiny reef. The tide is carrying a shard of hot glass straight towards the coral.","Jadestream sweeps cool water over the shard. Inside the glass, a perfect spiral shell catches the light.","Divert the hot shard"],["d5","A Window of Salt","Sea salt clouds the cave windows. A lantern crab taps three dark panes with one claw, then shields its eyes.","A shaft of light reveals a spiral carving. The crab hops into your bucket and points down.","Shine through the salt panes",Wo(4,3,[6,10,2],{7:3,11:1,9:3,1:1},[7,9,1])],["d6","The Glass Choir","Coralbell sings notes so pure that the glass masts begin to crack. Mira covers her ears and points to a gap in the choir.","One clear note hangs in the air. A bubble rises from a mast with a little silver key inside.","Break the dangerous harmony"],["d7","A Door of Pearls","Five pearls seal a stair beneath the lighthouse. A sailor\u2019s rhyme gives their order.","The door rolls back. A thin line of bubbles climbs the steps and disappears through a silver keyhole.","Read the pearl lock",Xr([3,1,0,4,2],["Leaf is second.","Sun follows Leaf directly.","Rain is last.","Star comes after Sun."])],["d8","A Hundred Sparks","A gust scatters sparks across a basalt island. Iona needs every little furnace burning before the glass goes cold.","A glassblower draws a long blue thread from the fire. It streams sideways in a wind you cannot feel.","Wake the island furnaces",Ra([0,1,3,5,7,8])],["d9","The Kite Thief","Galehook has snatched the miller\u2019s kite. The little dragon clings to it with both feet, trying to stop it flying away.","The kite comes down with a twist of blue thread around its tail. It tugs towards a gap between the islands.","Help the miller land the kite"],["d10","The Night Shift","The last shift at the Sky Kilns plays a lullaby before putting out the fires. Six voices try to join in from the ship.","A small handprint of frost blooms on the window. It fits a little silver bell that Mira found beside the boiler.","Play the glassblowers\u2019 lullaby",Wr([2,1,0,3,3,1,2])],["v1","The Drowned Fleet","Past the arch, a staircase leads to a dark beacon. Starflare guards a round socket just the size of Mira\u2019s lens.","The beam picks out a fleet of glass ships beneath the waves. Only the berth marked \u201CSkylark\u201D lies empty.","Fit the lens to the beacon"],["v2","The Spiral Pool","The spiral shell fits the carving. The lantern crab jumps into a hollow filled with tiny bubbles of trapped air.","The bubbles rise into a dome. Below it lies a garden where sea stars grow on the branches of coral trees.","Fill the garden pool",qr(4,[3,2,1,0,4,5,6,7,11,10,9,8],[1,0,1,1,1,1,0,1,2,1,1,1])],["v3","The Captain\u2019s Room","The key turns in the silver lock. Inside, a music box plays a message in the old harbour code.","Mira translates it. \u201CFor anyone who misses the sun.\u201D The ceiling turns into a blazing summer sky.","Answer the music box",Wr([1,3,1,2,0,2,3])],["v4","Between the Isles","The kite thread leads you out over open sky. Four sparks glitter where a bridge should be.","The bridge appears one step at a time. Halfway across, you find a bell carved from ice that never melts.","Reveal the invisible bridge",Wo(8,11,[9,5,2,7],{10:1,6:3,4:3,0:1,3:3,11:3},[10,6,0,3,11])],["v5","The Seventh Bell","The silver bell rings six times. An ice bell answers with a seventh. Glacierune stands over a snowdrift on the hottest island in the sky.","The snow falls away from a little brass compass. Its needle points to Frostspire and quivers at the sound of the brood.","Earn the Frozen Sentinel\u2019s gift"]],fd=n=>Object.fromEntries(n.map(([e,t,i,r,s,a])=>[e,{id:e,title:t,intro:i,outro:r,objective:s,kind:a?"puzzle":"battle",...a?{puzzle:a}:{}}])),ug=fd(lg),hg=fd(cg),Ln={...ug,...hg},Su=(n,e)=>(n<<e|n>>4-e)&15;dd=(n,e)=>Xo(n,e)?.done===!0});function qo(n,e=24,t=24,i=1){return`<g transform="translate(${e} ${t}) scale(${i})" color="${mg[n]}" fill="currentColor" stroke-linecap="round">${yg[n]}</g>`}function Sg(n){let e=(t,...i)=>`<linearGradient id="${n+t}" x2="0" y2="1">${i.map((r,s)=>`<stop stop-color="${r}" offset="${s/(i.length-1)}"/>`).join("")}</linearGradient>`;return`<svg class="pqDefs" viewBox="0 0 1 1" width="0" height="0" aria-hidden="true"><defs>
  ${e("gold","#ffffa4","#ffa437","#e6691a","#ffc052")}
  ${e("silver","#d4f9ff","#7eacca","#38578c","#81b0bc")}
  ${e("lamp","#fffce1","#ffef72","#ffa20c")}
  ${e("gem","#baffff","#49faff","#0093ec")}
 </defs></svg>`}function Tg(n,e,t){let i=`url(#${t}gold)`;return`<svg viewBox="0 0 80 80" aria-hidden="true"><g stroke="#112540" stroke-linejoin="round" stroke-width="3.4">${e?`<circle cx="40" cy="14" r="9" fill="none" stroke="${i}" stroke-width="6"/>
  <circle cx="40" cy="70" r="8" fill="${i}"/>
  <path fill="${i}" d="M7 66C22 50 7 15 40 15C73 15 58 50 73 66Z"/>
  <path fill="#ffc55d" d="M15 58Q40 52 65 58Q73 57 75 68Q40 77 5 68Q5 58 15 58Z"/>
  <path fill="none" stroke="#fff3a2" stroke-width="3.4" d="M13 62Q40 57 67 62"/>`:`<path fill="url(#${t}silver)" d="M6 61L10 22L24 9L52 5L68 18L74 61L63 73L20 75Z"/>
  <path fill="#39477a" stroke="none" d="M8 56L29 65L71 53L70 63L60 71L18 72Z"/>
  <path d="M18 19L28 12L47 10" stroke="#fff8cb" stroke-width="3"/>`}
  <circle cx="40" cy="39" r="21" fill="#142a4c" stroke="${i}" stroke-width="2.9"/></g>${qo(n,40,39,.82)}</svg><span>${Ls[n]}</span>`}function Ag(n,e){let t=`url(#${e}${n?"gold":"silver"})`;return`<svg viewBox="0 0 72 72" aria-hidden="true"><g stroke="#12203c" stroke-width="3" stroke-linejoin="round">
   <circle cx="36" cy="13" r="8" fill="none" stroke="${t}" stroke-width="4"/>
   <path fill="${n?"url(#"+e+"lamp)":"#153455"}" d="M15 26L22 55L36 61L50 55L57 26Z"/>
   <path fill="${t}" d="M11 26L23 17L36 14L49 17L61 26Q36 31 11 26ZM22 54Q36 58 50 54L53 61Q36 68 19 61Z"/>
   <path stroke="${t}" fill="none" stroke-width="3.3" d="M19 28L24 53M53 28L48 53"/>
   <path fill="${n?"#fff":"#7599ab"}" stroke="none" d="${n?"M36 27L40 38L48 41L40 44L36 55L32 44L24 41L32 38Z":"M44 34Q32 37 40 46Q42 48 46 46Q34 56 28 44Q24 32 37 32Z"}"/>
  </g></svg>`}function Eg(n,e){let t=n===5||n===10,i={3:0,6:90,12:180,9:270,5:0,10:90}[n],r=t?"M35 -2V72":"M35 -2V17Q35 35 53 35H72";return`<svg viewBox="0 0 70 70" preserveAspectRatio="none" aria-hidden="true">
   <g fill="none" transform="rotate(${i} 35 35)">
    <path d="${r}" stroke="#c99855" stroke-width="32"/>
    <path d="${r}" stroke="#0b1c35" stroke-width="27"/>
    <path d="${r}" stroke="${e?"#15b9ff":"#3f5973"}" stroke-width="21"/>
    <path d="${r}" stroke="${e?"#74fff4":"#70959d"}" stroke-width="${e?12:4}"/>
    ${e?'<path d="'+r+'" stroke="#dbffff" stroke-width="3" stroke-dasharray="10 13" stroke-linecap="round"/>':""}
   </g>
   <path d="M8 12V8H12M58 62H62V58" fill="none" stroke="#adcbc4" stroke-width="2" opacity=".64"/>
  </svg>`}function pd(n,e,t){return`<div class="pqPort ${n?"pqSpring":"pqFlower"}" style="left:${(e+.5)*100/t}%">
   <svg viewBox="0 0 48 48" aria-label="${n?"Spring":"Flower"}" role="img">${n?qo(2):'<path fill="#ff9491" d="M17 14C12 -2 36 -2 31 14C49 8 51 32 35 29C49 45 26 53 24 35C21 53 0 44 13 29C-4 32 -1 8 17 14Z"/><circle cx="24" cy="23" r="9" fill="#ffe473"/>'}</svg>
 </div>`}function md(n,e,t,i){let s=["36 -2","74 36","36 74","-2 36"].map((c,h)=>n&1<<h?"M36 36L"+c:"").join(""),a=n?`<g stroke-linecap="round" fill="none">
    <path d="${s}" stroke="#f8ad34" stroke-width="16" opacity=".45"/>
    <path d="${s}" stroke="#ffb32c" stroke-width="9"/>
    <path d="${s}" stroke="#fff9a7" stroke-width="5"/>
    <path d="${s}" stroke="white" stroke-width="2"/>
  </g>`:"",o="url(#"+i+"gold)",u="url(#"+i+"silver)",l=e?`<g transform="rotate(${e===1?-45:45} 36 36)">
   <rect x="7" y="27" width="58" height="18" rx="6" fill="${o}" stroke="#09213b" stroke-width="2"/>
   <rect x="10" y="30" width="52" height="12" rx="4" fill="url(#${i}gem)" stroke="#023461" stroke-width="2"/>
   <path stroke="white" stroke-width="2" d="M14 33H58"/>
   <path fill="#ebffff" opacity=".78" d="M21 31h7l-7 10h-7zm32 0h5l-7 10h-5z"/>
   <circle cx="36" cy="36" r="4" fill="#fff4b0" stroke="#985217"/>
  </g>`:t?`<path d="M36 11 57 36 36 61 15 36Z" fill="${n?o:u}" stroke="#09213b" stroke-width="3"/>
   <path fill="${n?"#ffed75":"#78cce2"}" d="M36 17 51 36 36 55 21 36Z"/>
   <path fill="${n?"#f59024":"#19689e"}" d="M21 36H51L36 55Z"/>
   <path fill="${n?"#fff":"#d5fbff"}" d="M36 17 43 36 36 55 29 36Z"/>
   ${n?'<path d="M51 6 54 15 63 18 54 21 51 30 48 21 39 18 48 15Z" fill="#fffbd7"/>':""}`:n?"":'<circle cx="36" cy="36" r="3" fill="#507690"/>';return`<svg viewBox="0 0 72 72" preserveAspectRatio="none" aria-hidden="true">${a}${l}</svg>`}function gd(n,e){return`<div class="pqSunPort ${n?"pqSun":"pqStar"}" style="--row:${e}">
   <svg viewBox="0 0 48 48" aria-label="${n?"Sunlight from left":"Star on right"}, row ${e+1}" role="img">${qo(n?0:4)}</svg>
 </div>`}function Cg(n){let e;function t(i){if(!(n||document.hidden))try{e??(e=new AudioContext),e.state==="suspended"&&e.resume().catch(()=>{});let r=e.currentTime;for(let s of[1,2.01]){let a=e.createOscillator(),o=e.createGain();a.frequency.value=(gg[i]||294)*s,o.gain.value=0,o.gain.linearRampToValueAtTime(.076/s,r+.009),o.gain.exponentialRampToValueAtTime(1e-4,r+.47/s),a.connect(o).connect(e.destination),a.start(),a.stop(r+.49/s)}}catch{}}return{note:t,dispose(){e&&e.state!=="closed"&&e.close().catch(()=>{})}}}function vd(n,e){let{id:t,low:i,muted:r}=e,s=Ln[t];if(!s?.puzzle)throw new Error("Unknown puzzle");let a=s.puzzle,o=a.type,u=o==="echo",l=o==="order",c=o==="water",h=o==="mirrors",[f,p,g]=vg[o],y="puzzle"+ ++wg+"-",m=Cg(r),d=h?a.gems.length+1:a.path?.length??a.notes?.length??9,T=u?4:l?d:a.width||3,_=h?12:u||l?T:d,v=Xo(t),b=document.createElement("section");b.className="advPuzzle pq-"+o,b.dataset.puzzleId=t,b.dataset.low=String(i),b.style.setProperty("--cols",String(T));let M=u||l?`<div class="pqSequence" role="group" aria-label="Your sequence">${a.notes.map(()=>'<span role="img"></span>').join("")}</div>`:"",S=h?gd(!0,a.start/T)+gd(!1,Math.floor(a.end/T)):c?pd(!0,v.start%T,T)+pd(!1,v.end%T,T):"",E=Array.from({length:_},(Q,ue)=>h&&!a.angles[ue]?'<span class="pqCrystal" data-cell="'+ue+'"></span>':`<button data-piece="${ue}">${u||l?Tg(ue,u,y):""}</button>`).join("");b.innerHTML=`${Sg(y)}
  <div class="pqHeader">
   <button data-puzzle="back" aria-label="Back to quest">${bg}</button>
   <div><small>${f}</small><h2>${s.title}</h2></div>
   <button data-puzzle="clue" aria-pressed="false" aria-label="Show next clue">${xg}<span>Clue</span></button>
  </div>
  <div class="pqMain">
   <div class="pqCard">
    <h3>${s.objective}</h3>
    ${l?"<ol>"+a.clues.map(Q=>"<li>"+Q+"</li>").join("")+"</ol>":"<p>"+p+"</p>"}
    ${M}
    <div class="pqGuide"><span class="pqStatus" role="status" aria-live="polite"></span><b class="pqTotal"></b></div>
   </div>
   <div class="pqStage">
    <div class="pqBoard" role="group" aria-label="${f}">${S}${E}</div>
   </div>
  </div>
  <div class="pqFoot">
   <button data-puzzle="reset" aria-label="Reset puzzle">${Mg}Reset</button>
   ${u?'<button data-puzzle="replay" class="pqGold">'+_g+"Replay</button>":""}
   <button data-puzzle="finish" class="pqGold" hidden>Continue</button>
  </div>`,n.replaceChildren(b);let x=Q=>b.querySelector('[data-puzzle="'+Q+'"]'),w=Array.from(b.querySelectorAll("[data-piece]")),A=Array.from(b.querySelectorAll("[data-cell]")),C=Array.from(b.querySelectorAll(".pqSequence span")),k=b.querySelector(".pqStatus"),B=b.querySelector(".pqTotal"),O=["north","east","south","west"],I=[],P=v,N=!1,H=!1,V=!1,U=-1,se;function pe(){window.clearTimeout(se),U=-1}function j(Q=""){let{done:ue,next:Pe}=P;b.dataset.solved=String(ue),x("finish").hidden=!ue,x("reset").hidden=ue,x("clue").disabled=ue,x("clue").setAttribute("aria-pressed",String(N&&!ue)),u&&(x("replay").hidden=ue);let D=h?P.count+Number(P.exit):c?P.wet.size:P.lit?P.lit.filter(Boolean).length:I.length;B.textContent=D+" / "+d;let We=h?P.count===a.gems.length?"Aim for the star":P.exit?"Light the missing gems":"Follow the sunbeam":u?"Your turn \xB7 Tap a bell":l?"Tap the next stone":c?"Turn a tile clockwise":I.length?"Light every lamp":"Tap a lantern to begin",Fe="Row "+(1+Math.floor(Pe/T))+", column "+(1+Pe%T),Oe=u||l?"Next \xB7 "+Ls[Pe]:Fe;if(k.textContent=ue?g:Q||(N?Oe:We),h){b.dataset.star=String(P.exit);for(let ve of A){let Le=Number(ve.dataset.cell),ge=a.gems.includes(Le);ve.innerHTML=md(P.rays[Le],0,ge,y),ge&&(ve.setAttribute("role","img"),ve.setAttribute("aria-label","Gem at row "+(1+Math.floor(Le/T))+", column "+(1+Le%T)+(P.rays[Le]?", lit":", unlit")))}}for(let ve of w){let Le=Number(ve.dataset.piece),ge=!ue&&(U>=0?Le===a.notes[U]:N&&Le===Pe);if(ve.classList.toggle("pqMark",ge),ve.disabled=ue||l&&I.includes(Le),h)ve.innerHTML=md(P.rays[Le],P.faces[Le],!1,y),ve.setAttribute("aria-label","Mirror at row "+(1+Math.floor(Le/T))+", column "+(1+Le%T)+(P.faces[Le]===1?", rising right":", falling right")+(P.rays[Le]?", lit":", dark")+". Flip mirror");else if(c){let Ne=P.tiles[Le],st=P.wet.has(Le);ve.innerHTML=Eg(Ne,st),ve.setAttribute("aria-label","Row "+(Math.floor(Le/T)+1)+", column "+(Le%T+1)+(Le===P.start?", spring":Le===P.end?", flower":"")+(st?", flowing":", dry")+", "+O.filter((ft,F)=>Ne&1<<F).join(" to ")+". Turn clockwise")}else P.lit?(ve.innerHTML=Ag(P.lit[Le],y),ve.setAttribute("aria-pressed",String(P.lit[Le])),ve.setAttribute("aria-label","Lamp "+(Le+1)+(P.lit[Le]?" \xB7 On":" \xB7 Off")),ve.classList.toggle("pqLit",P.lit[Le])):ve.setAttribute("aria-label",Ls[Le]+(u?" bell":" stone"))}for(let[ve,Le]of C.entries()){let ge=ve<I.length,Ne=u&&(i||U>=0&&ve<=U),st=ge?I[ve]:Ne?a.notes[ve]:-1;Le.className=ge?"placed":Ne?"heard":"",Le.innerHTML=st===-1?String(ve+1):`<svg aria-hidden="true" viewBox="0 0 48 48">${qo(st)}</svg>`,Le.setAttribute("aria-label",ve+1+" \xB7 "+(st<0?"empty":Ls[st]))}}function ne(Q=!1){pe();let ue=!Q||navigator.userActivation?.isActive;if(i&&Q&&(!ue||r)){j("Follow the symbols");return}function Pe(D){if(!(H||V)){if(D===d){pe(),j();return}U=D,j(D+1+" \xB7 "+Ls[a.notes[D]]),ue&&m.note(a.notes[D]),se=window.setTimeout(()=>Pe(D+1),720)}}Pe(0)}function q(Q){if(P.done)return;pe();let ue=[...I,Q],Pe=Xo(t,ue);if(!Pe||Pe.match===!1){j("Try again \xB7 "+(N?Ls[P.next]:"Same step")),m.note(-1);return}if(c||h||P.lit){let D=c&&![5,10].includes(P.tiles[Q])?4:2;I=ue.filter(We=>We===Q).length===D?I.filter(We=>We!==Q):ue}else I=ue;P=Pe,m.note(c||h||P.lit?Q%5:Q),j(),P.done&&x("finish").focus({preventScroll:!0})}function W(Q=!1){V||H||(V=!0,pe(),Q?e.finish([...I]):e.leave())}function X(Q){let ue=Q.target.closest("button");if(H||V||!ue||ue.disabled)return;let Pe=ue.dataset.puzzle;if(Pe==="back")return W();if(Pe==="finish"&&P.done)return W(!0);if(!P.done){if(Pe==="clue"){pe(),N=!N,j();return}if(Pe==="reset"){pe(),I=[],P=v,u?ne():j();return}if(Pe==="replay"){ne();return}ue.dataset.piece!==void 0&&q(Number(ue.dataset.piece))}}function me(Q){Q.key==="Escape"&&!Q.defaultPrevented&&(Q.preventDefault(),W())}return b.addEventListener("click",X),b.addEventListener("keydown",me),x("back").focus({preventScroll:!0}),u?ne(!0):j(),()=>{H||(H=!0,pe(),b.removeEventListener("click",X),b.removeEventListener("keydown",me),b.remove(),m.dispose())}}var Ls,mg,gg,vg,yg,Zo,bg,xg,_g,Mg,wg,yd=Ze(()=>{La();Ls=["Sun","Leaf","Rain","Moon","Star"],mg=["#ffab29","#72d951","#2adbfd","#c5a1ff","#ff6685"],gg=[392,494,587,740,880],vg={mirrors:["Sun mirrors","Tap mirrors to turn the beam. Light every gem and reach the star.","The star shines!"],echo:["Echo bells","Repeat the tune from left to right. A bell can ring twice.","The melody rings true!"],order:["Rune stones","Tap the stones in the order these clues describe.","The last rune glows!"],water:["River channels","Tap to turn the channels. Lead water through every tile to the flower.","The stream reaches the flower!"],lights:["River lanterns","Light every lantern. A tap flips it and its neighbours up, down, left and right.","Every lantern is shining!"]},yg=['<circle r="10"/><path d="M0 -13V-20M0 13V20M-13 0H-20M13 0H20M10 -10L14 -14M-10 10L-14 14M10 10L14 14M-10 -10L-14 -14" stroke="currentColor" stroke-width="4"/>','<path d="M-12 14Q-28 -9 17 -18Q23 16 -8 16L7 -7Z"/>','<path d="M0 -20C-8 -8 -16 -4 -16 5C-16 23 16 23 16 5Q16 -3 0 -20Z"/><path fill="#fff" d="M-6 -3Q-10 7 -1 11Q-14 11 -6 -3Z"/>','<path d="M6 -18C-23 -22 -27 17 -4 19Q12 21 19 6C2 16 -16 -7 6 -18ZM10 -14L12 -8L18 -6L12 -4L10 2L8 -4L2 -6L8 -8Z"/>','<path d="M0 -20L6 -7L20 -5L10 5L12 19L0 12L-12 19L-10 5L-20 -5L-6 -7Z"/>'];Zo=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${n}" fill="none" stroke="#fff2bd" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,bg=Zo("M20 12H4M12 4L4 12L12 20"),xg=Zo("M9 18H15M10 22H14M9 14C9 12 5 12 5 8A7 6 0 0 1 19 8C19 12 15 12 15 14"),_g=Zo("M3 12C5 18 9 18 9 14V6L19 4V12C19 16 15 16 13 13L19 12M9 14L3 12"),Mg=Zo("M4 3V10H11M4 10A8.5 8.5 0 1 1 6 18"),wg=0});function bd(n,e,t){let{min:i,max:r}=Math,s=t-e,a=(e+t)/2,o=n/2,u=s>=n*.92,l=[[],[]],c=[],h,f=(p,g,y)=>({x:p,y:g,w:y});if(u){h=i(n*.166,s*.138,86),h=r(44,h);let p=i(h*1.16,n*.194);for(let v=0;v<5;v++)c.push({x:o+p*(v-2),y:a+((v-2)**2*.068-.123)*h});let g=i(n*.444,s*.252,248),y=i(n*.297,s*.185,176),m=i(n*.324,g*.997),d=s-h,T=i(20,Math.max(0,(d-360)*.066)),_=g*.81+h*.5;l[0].push(f(o,a+_+T*.64,g)),l[1].push(f(o,a-.59*h-g*.22-35-T*.2,g));for(let v of[-1,1])l[0].push(f(o+v*m,t-y*.225-30-T*.22,y)),l[1].push(f(o+v*m,e+.806*y+3+T*.34,y))}else{h=r(44,i(s*.175,n*.095,82));let p=i((s-h-6)/4,h*1.15),g=Math.sqrt(r(0,(h+5)**2-p**2))*.5;for(let v=0;v<5;v++)c.push({x:o+(g?v%2?g:-g:(.13-(v-2)**2*.066)*h),y:a+(v-2)*p});let y=i(n*.5,s*1.48,725),m=i(y*.51,s*.59,264),d=i(y*.365,s*.39,185),T=i(y*.48,r(h*.68+m*.48,y*.39)),_=i(y*.795,y-d*.535);for(let v of[0,1]){let b=v?1:-1;l[v]=[f(o+b*T,a+m*.24,m),f(o+b*_,a-s*.259+d*.265,d),f(o+b*_,a+s*.236+d*.265,d)]}}return{seats:l,belt:c,tall:u,size:h,width:n,top:e,bottom:t,mid:a}}var xd=Ze(()=>{});function Rg([n,e]){let t=e.map((i,r)=>'<stop offset="'+r/(e.length-1)+'" stop-color="#'+i+'"/>');return'<linearGradient id="a5-paint-'+n+'" x1="36%" y1="0%" x2="56%" y2="100%">'+t.join("")+"</linearGradient>"}function Xi(n){let e=String(n).toLowerCase();return Object.hasOwn(wd,e)?'<svg class="glyph" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><use href="#a5-icon-'+e+'"/></svg>':""}var ke,Tu,_d,Md,J,Zr,ln,Mi,Mt,wd,Sd,Td=Ze(()=>{ke="#101c39",Tu={gold:["ffffe5","ffe969","ffac24","bc5007"],metal:["fff","d9fff9","73cfff","5983c6"],flame:["ffef4c","ff9d0b","ff4117","be0d36"],heat:["fffdec","fff24e","ffac04"],ruby:["ffbb75","ff574c","eb205d","9f0b4c"],tide:["bfffff","41f6fd","2198ef","2347a5"],foam:["fff","adfff8","39d8ff"],sprout:["f3ff98","b3f52e","51cd28","098261"],fern:["a0f587","43c741","00845c"],flash:["fffde5","fff77b","ffcf13","ff7800"],ash:["fff4e4","ebdffd","a0a3cc","625b92"],shade:["c1adf8","8360cb","3d2f7c","151633"],night:["b0afff","755cef","4c2799","2f1853"],soul:["ffffff","7fffee","3bddff","5570f0"],prism:["ffe4c5","ff8af5","c143f4","7533ac"]};_d=n=>Object.hasOwn(Tu,n)?"url(#a5-paint-"+n+") #"+Tu[n][1]:n,Md=(n,e,t)=>'fill="'+_d(n)+'" stroke="'+(e?_d(e):"none")+'" stroke-width="'+t+'"',J=(n,e,t,i=3.2)=>'<path d="'+n+'" '+Md(e,t,i)+"/>",Zr=(n,e,t=2)=>J(n,"none",e,t),ln=(n,e,t,i,r,s=3.2)=>'<circle cx="'+n+'" cy="'+e+'" r="'+t+'" '+Md(i,r,s)+"/>",Mi=n=>n+'<g transform="translate(64 0) scale(-1 1)">'+n+"</g>",Mt=(n,e,t,i="#fff")=>'<g transform="translate('+n+" "+e+") scale("+t/8+')">'+J("M0-8Q1-1 7 0Q1 1 0 8Q-1 1-7 0Q-1-1 0-8Z",i)+"</g>",wd={attack:J("M13 51L9 47L21 34L30 43L17 55Z","night",ke)+Zr("M12 46L18 51M16 42L22 47","#ffcf5a",2.5)+ln(10,54,6.8,"gold",ke)+ln(10,54,3,"tide","#643c42",1.5)+J("M17 34L42 9L60 4L55 22L30 47Z","metal",ke)+J("M21 34L43 11L57 7L23 40Z","#fff")+J("M24 40L57 7L50 21L29 44Z","#5380c0")+J("M30 38L57 7L50 21Z","#9ce5ff")+J("M9 30L19 27L24 34L30 40L37 45L34 55L28 48L16 36Z","gold",ke)+Zr("M13 30L18 30L21 34M31 43L34 46","#fffbd2",2.3)+J("M17 40L18 33L26 31L33 38L31 46L24 47Z","gold","#41243e",2.3)+J("M20 39L25 34L30 39L25 44Z","tide","#304878",1.7)+Mt(43,13,7.5),mark:ln(32,32,24,"ruby",ke)+ln(32,32,18,"metal","#93223e",1.7)+ln(32,32,12,"ruby","#5b2241",2)+ln(32,32,5,"flash")+Zr("M20 15Q25 11 34 11M45 48L48 45","#ffecc5",2.5)+[0,90,180,270].map(n=>'<g transform="rotate('+n+' 32 32)">'+J("M27 4L37 4L35 14L32 21L29 14Z","gold",ke,2.8)+J("M29 6L32 6V16Z","#fff")+"</g>").join(""),fire:J("M29 3C30 16 7 23 8 40C8 53 20 61 32 61C48 61 59 48 56 34Q55 27 50 22Q50 32 44 34C50 18 38 8 29 3Z","flame",ke)+J("M32 8C32 19 13 26 12 42C11 30 31 19 29 8Z","#fff399")+J("M33 20C36 30 15 34 18 47C20 57 32 61 41 55Q51 49 50 39Q45 45 39 44C43 32 38 25 33 20Z","heat")+J("M32 37C30 43 24 44 26 51C29 58 40 54 38 48Q36 43 32 37Z","#fffde1")+J("M12 11Q9 14 10 21Q18 17 17 8Z","heat",ke,2.4),water:J("M32 3C24 17 8 26 9 40C9 53 19 61 32 61C46 61 57 52 55 37C54 26 40 15 32 3Z","tide",ke)+J("M32 8C28 17 12 28 13 40C16 33 29 26 32 8Z","#e7fffe")+J("M14 44C22 52 32 50 40 44Q47 39 51 29C55 44 47 56 32 57Q18 56 14 44Z","foam")+J("M18 48C29 56 41 49 49 42Q44 54 32 54Q24 54 18 48Z","#fff")+Zr("M23 28Q19 32 19 36","#fff",5.6)+ln(26,22,2.2,"#fff")+Mt(43,39,6),nature:J("M6 59L10 45C1 14 28 11 57 5Q57 63 18 52L11 61Z","sprout",ke)+J("M16 45Q37 25 52 13Q42 60 16 45Z","fern")+J("M13 38C16 17 37 19 52 9Q11 15 13 38Z","#fff6a9")+J("M8 58Q16 33 48 15Q23 36 12 58Z","#fff1a2","#194e44",1.8)+J("M19 37Q18 30 23 25L23 34ZM25 40Q33 38 39 33Q37 40 25 40Z","#fff698")+Mt(41,14,6.4),electric:J("M35 4H56L39 24H57L14 61L24 38H6Z","gold",ke,3.8)+J("M36 7H49L29 29H46L20 53L28 35H12Z","flash")+J("M36 7H49L40 10L12 35Z","#fff")+J("M31 30L46 28L22 50Z","#ffffae")+J("M14 11L21 10L17 18L10 21Z","heat",ke,2)+J("M44 48L53 43L51 52L41 56Z","heat",ke,2),smoke:J("M12 48C-1 39 3 24 16 23C17 9 34 3 44 14Q56 12 57 24Q65 35 54 44Q59 58 44 58Q28 57 10 59Q19 56 20 50Z","ash",ke)+J("M9 40Q10 29 20 29C33 30 25 44 20 38C22 45 34 41 32 33C29 20 9 21 9 40Z","#fff")+J("M21 22C23 10 38 10 41 18C46 18 52 18 52 26Q47 19 39 23Q35 13 21 22Z","#fffaf1")+J("M52 39C49 48 39 47 35 42Q31 50 22 49Q26 55 15 57C24 54 33 54 42 55Q55 56 52 45L55 42Z","#68669f")+J("M54 32C56 40 46 47 39 42C29 37 36 23 45 27Q51 30 47 35Q46 30 42 32Q38 37 45 39Q51 39 54 32Z","#fff")+J("M26 51Q39 53 45 48Q45 53 26 51Z","#d1dbff"),dark:J("M36 5Q10 6 6 30C3 48 21 62 37 59Q54 56 60 39C35 51 17 22 36 5Z","shade",ke)+J("M28 9C13 12 5 32 13 43Q9 28 22 20Q24 13 28 9Z","#c1ecff")+J("M26 13C13 36 41 57 56 43C37 49 19 31 26 13Z","soul")+J("M43 5Q44 19 57 21Q44 22 43 35Q41 22 30 21Q41 19 43 5Z","soul",ke,2.6)+Mt(43,20,7.5)+Mt(54,31,4)+Mt(22,46,5.8),ember:Mi(J("M31 32C24 19 13 24 4 5Q2 20 12 29L4 25Q7 37 18 40L11 41Q18 51 29 47L36 37Z","flame",ke,3)+J("M7 13Q11 28 26 32L13 24Q16 29 28 38Q17 37 11 32Q18 42 32 42Q27 25 22 24Q13 21 7 13Z","heat"))+J("M26 38Q21 30 29 21L24 13L34 18Q41 16 43 23L37 24C31 32 47 38 33 60C33 53 24 55 22 47Z","flame",ke,2.8)+J("M30 26Q29 35 38 39L33 54L25 43Q30 43 30 26Z","heat")+J("M32 19L37 21L35 23Z",ke)+Mt(32,42,7),brook:J("M32 7C18 24 6 28 6 41C6 53 18 60 32 60C45 60 58 55 58 42C58 29 45 25 32 7Z","tide",ke)+Mi(J("M31 55Q9 56 5 41Q15 48 17 42Q7 37 4 24Q13 29 22 25L34 38Z","tide",ke,2.5)+J("M7 28Q13 33 21 29L25 44Q11 40 7 28Z","foam")+J("M11 47Q22 51 29 46L30 53Q17 54 11 47Z","#caffff"))+J("M25 11H39V22H49V35H39V46H25V35H15V22H25Z","foam","#124680",3)+J("M28 14H36V25H46V30H18V25H28Z","#fff")+Mt(20,14,6,"#e8fff8"),fern:J("M6 15L32 4L58 15Q56 47 32 61Q8 47 6 15Z","gold",ke,3.8)+J("M12 18L32 10L52 18Q48 44 32 54Q16 44 12 18Z","fern","#503736",2.8)+J("M32 12L50 20Q45 42 32 53Z","#116959")+J("M32 47Q22 39 19 39L15 25Q25 26 28 35Q20 24 32 14Q44 24 36 35Q39 26 49 25L45 39Q42 39 32 47Z","sprout","#154f42",2.5)+J("M32 15Q30 26 32 43Q22 25 32 15Z","#fffcc2")+Mi(J("M16 27Q19 36 30 40Q25 32 16 27Z","#cfff69"))+Zr("M9 16L30 7M55 16L53 27","#fff7d0",2.4)+Mt(16,14,6),voltclaw:J("M14 37C2 39 0 19 13 18C13 0 35 0 41 12Q56 9 56 24Q64 34 53 40L18 40Z","shade",ke)+J("M7 27Q7 19 17 21C14 10 33 2 39 16Q22 11 23 26Q14 27 12 35Z","metal")+J("M25 11L46 8L35 25L59 18L45 32L55 36L41 55L42 42L34 42L18 61L23 42L5 50L15 30L21 34L17 39L27 34L17 31Z","gold",ke,3)+J("M29 14L40 12L30 29L47 24L27 43L25 38L33 32L22 29Z","flash")+J("M29 15L35 14L27 29L22 29Z","#fff")+Mt(33,31,8),ashdrift:J("M3 31C18 6 46 6 61 31Q31 63 3 31Z","ash",ke)+ln(32,29,15,"shade",ke,2.5)+ln(32,29,8,"#2c2043")+J("M8 28Q28 14 54 25Q28 5 8 28Z","#fff3cf")+Mt(27,23,6.5)+J("M5 53Q8 46 20 45L7 40Q20 40 26 35Q32 30 38 33Q56 33 59 19C64 43 45 37 42 44L56 44Q52 49 43 50Q39 58 26 55Q13 51 5 53Z","ash",ke,3)+J("M16 41Q28 41 34 36Q43 38 53 33Q50 39 36 40Q27 44 16 41Z","#fff")+J("M16 48Q37 50 46 45Q39 53 16 48Z","#f7eefe"),cinderwing:J("M4 42Q4 22 38 7L31 20L60 4L51 31L46 26L41 44Q36 61 19 60C9 59 3 52 4 42Z","flame",ke)+J("M9 36L29 17L24 30L55 11L35 40L13 52Z","heat")+J("M12 31L25 28L36 35L34 48L24 56L12 53L7 42Z","shade","#712136",2.5)+J("M9 43L13 33L24 30L19 39Z","ruby")+J("M24 31L33 36L28 43L21 39Z","#ffc255")+J("M8 43L18 40L23 53L13 52Z","#6d2745")+Zr("M9 43L19 39L23 30M19 39L27 44L24 54M27 44L34 41","#ff9734",2.3)+J("M45 49L60 31L53 52L43 57Z","flame",ke,2.6)+J("M7 17L22 6L10 24L5 24Z","heat",ke,2.5)+Mt(26,30,6),duskfire:J("M15 50C4 42 3 28 11 16Q12 25 19 28Q14 13 36 3Q31 9 40 18Q47 25 43 34Q51 29 51 16C66 37 52 55 40 56Z","ruby",ke,3.6)+J("M17 45Q9 38 11 26Q15 34 26 36Q16 23 31 12C26 24 43 26 38 40Q48 38 54 28Q55 41 44 49Z","heat")+J("M17 43L32 20L47 43L43 53L32 61L20 54Z","shade",ke,2.8)+J("M32 23L32 45L18 43Z","prism")+J("M32 23L46 43L32 46Z","#3e214f")+J("M20 45L32 46L33 58Z","#5e3479")+J("M32 23L31 42L27 43Z","#ffbac3")+Mt(28,32,6),nightveil:J("M8 15L32 6L56 15Q56 46 32 60Q8 46 8 15Z","soul",ke,3.5)+J("M14 18L32 12L50 18Q48 43 32 54Q16 43 14 18Z","night","#274579",2.5)+J("M32 14L49 19Q46 41 32 52Z","#251e4e")+J("M30 45C21 42 14 36 21 24Q21 31 26 32Q24 21 36 16Q33 21 39 26Q44 33 39 38Q44 38 44 30Q48 42 30 45Z","soul")+J("M32 23Q32 27 29 32Q27 37 33 41Q38 34 32 23Z","#fff")+Mi(J("M17 49C6 44 2 35 4 26L14 33L10 35Q12 42 17 49Z","soul",ke,2.5))+Mt(15,17,6),wraith:J("M41 6C18 2 3 18 4 35Q8 62 40 58C53 55 61 41 59 30Q43 47 30 32Q20 18 41 6Z","night",ke)+J("M31 8C10 14 19 34 27 36C6 32 9 13 31 8Z","soul")+J("M54 9Q56 15 62 16Q56 17 54 26Q52 17 46 16Q53 14 54 9Z","prism",ke,2)+J("M35 13Q37 23 54 27C58 36 50 49 40 50L34 57L28 50Q11 46 14 26Q28 26 35 13Z","shade",ke,2.8)+J("M35 17Q30 29 18 30Q30 29 34 40Q38 29 51 28Q38 26 35 17Z","prism")+J("M17 30Q25 31 32 38L30 42Q21 43 17 30ZM51 30Q40 31 36 38L38 42Q46 43 51 30Z","soul",ke,1.8)+Mt(35,26,6),nightbolt:Mi(J("M28 20Q14 18 4 9C6 31 12 36 19 36L9 37Q12 45 24 48L36 35Z","night",ke)+J("M7 15Q13 25 29 25L30 34Q16 31 7 15Z","prism")+J("M10 25Q20 34 29 34L28 40Q14 34 10 25Z","#a387ff"))+J("M32 5L49 4L36 25L47 23L20 61L26 37L17 39Z","flash",ke,3.4)+J("M33 7L44 6L27 29L21 35Z","#fff")+J("M27 48L32 34L41 28Z","#fffabd")+Mt(33,21,6),umbra:J("M32 2L40 13L53 10L51 25L62 32L51 40L53 53L40 51L32 62L24 51L11 53L13 40L2 32L13 25L11 10L24 13Z","flash",ke,3)+ln(32,32,21,"gold","#ae4c2e",1.5)+ln(32,32,18.5,"prism","#fff3ad",2.3)+ln(34,30,16,"#2a154b")+J("M18 31Q24 10 43 18Q31 12 24 19Q19 22 18 31Z","#f3c4ff")+J("M15 34Q23 56 46 47Q22 62 15 34Z","#fff3b2")+J("M32 21L38 31L32 42L26 31Z","prism","#fdf3b4",1.8)+J("M32 23L32 33L27 31Z","#fff9df")+Mt(18,46,8)+Mt(45,16,5),"sig-ember":J("M20 38Q18 25 5 11Q17 11 24 21L22 4L38 3L36 22Q44 12 59 10Q46 24 44 38Z","flame",ke)+J("M27 33Q23 24 16 18L30 26L28 7L34 6L32 27L48 18Q39 27 38 35Z","heat")+J("M20 31Q32 27 44 31Q47 44 61 55Q34 64 3 55Q15 45 20 31Z","shade",ke)+J("M21 35L9 54L22 46L18 55L32 42L37 56L56 54L42 34Z","#612449")+J("M20 31Q33 27 44 31L49 44L38 38L32 57L26 37L15 44Z","flame","#7f1a39",2)+J("M20 32Q31 28 44 32L35 35L32 47L29 35Z","#fff899")+Mi(ln(8,28,3.8,"heat",ke,2)),"sig-brook":J("M15 43C-2 43 0 19 15 20C21 0 47 4 49 20C63 21 65 43 49 43Z","tide",ke)+J("M8 32Q7 22 19 23Q24 5 41 14Q26 13 23 27Q11 25 8 32Z","#fff")+[14,32,50].map(n=>'<g transform="translate('+n+" "+(n===32?3:0)+')">'+J("M0 42Q-11 54 0 57Q11 55 0 42Z","foam",ke,2.6)+"</g>").join("")+J("M25 5H39V16H50V30H39V41H25V30H14V16H25Z","fern","#073c52",3.4)+J("M28 8H36V19H47V25H36V37H28V25H17V19H28Z","#eefff6"),"sig-fern":J("M32 4L45 17L61 9L55 28L61 29L49 42L54 45L32 61L10 45L15 42L3 29L9 28L3 9L19 17Z","sprout",ke)+Mi(J("M7 14L21 20L22 30L12 27ZM8 31L22 30L24 42L17 40Z","#fffbbe"))+J("M13 24L32 12L51 24Q48 48 32 58Q16 48 13 24Z","fern","#123341",3)+J("M32 15L48 25Q46 44 32 54Z","#17574f")+J("M32 12L44 40L32 35L20 40Z","gold","#15403f",2.6)+J("M32 15V31L23 36Z","#fffbd3")+Mt(32,44,5),"sig-voltclaw":ln(32,32,22,"night",ke)+Mi(J("M20 5L3 36L13 34L9 54L25 25L15 28Z","gold",ke,3)+J("M17 14L7 33L14 32L19 29L11 31Z","#fffdeb"))+J("M32 11L38 25L53 26L41 36L45 51L32 43L19 51L23 36L11 26L26 25Z","flash",ke,3)+J("M32 15L35 29L47 28L32 34L18 28L28 28Z","#ffffd2")+Mt(32,32,7)+ln(32,56,3.6,"flash",ke,2),"sig-ashdrift":J("M9 39C0 30 4 17 16 17C17 2 40 0 45 11C58 8 66 26 55 35Q65 47 50 49L13 49Q-2 47 9 39Z","ash",ke)+J("M7 30Q8 18 20 21Q21 5 39 10Q23 10 24 25Q12 21 7 30Z","#fff")+J("M20 44C2 34 14 13 32 13C53 13 60 37 44 44V53Q44 56 40 56H36V60H28V56H24Q20 56 20 53Z","sprout",ke)+Mi(J("M17 29L29 33Q29 42 22 41Q15 41 17 29Z","#332151"))+J("M32 37L36 45H28Z","#332151")+Zr("M27 51V56M37 51V56",ke,2.8)+J("M18 26Q22 15 40 18Q25 19 18 26Z","#ffffce"),"sig-cinderwing":J("M3 37Q6 12 42 3L24 18L30 18Z","flame",ke)+J("M26 61Q52 60 61 22L45 40L46 34Z","flame",ke)+J("M5 59Q9 29 34 16L31 25L59 5Q48 46 5 59Z","flame",ke,3.5)+J("M8 55L26 32L25 38L54 13Q34 46 8 55Z","heat")+J("M7 29Q14 15 32 9L18 21L21 21ZM34 57Q49 51 55 33L43 48L43 43Z","#fff581")+Mt(34,32,8),"sig-duskfire":J("M32 3L40 19L56 9L50 25L62 29L49 37L56 55L39 48L32 61L24 48L7 55L14 38L2 30L15 25L8 9L24 19Z","ruby",ke,3)+J("M32 10L37 26L50 16L44 29L55 31L42 35L50 48L35 41L32 56L28 41L14 49L22 35L9 31L21 28L14 16L28 25Z","heat")+J("M32 17L47 32L32 49L17 32Z","night","#761637",3)+J("M32 19L31 34L19 32ZM44 32L34 35L32 46Z","prism")+J("M32 15L36 28L49 32L35 35L32 49L29 35L15 32L28 29Z","#fff5a2")+Mt(32,32,9),"sig-nightveil":J("M4 48Q19 45 22 34L6 35L20 24L11 13L34 17L47 5L46 20L51 27L61 28L58 42L51 46L40 42L25 57L27 48Z","night",ke)+J("M23 30L35 21L44 12L41 24L29 33L34 34L12 47L26 34Z","soul")+J("M32 46L39 27L44 21L50 30L58 30L56 40L50 43L40 38Z","#231744")+J("M31 27L47 29Q46 43 31 27Z","#84fff7")+J("M56 32L51 33L55 36Z","#a1fff9")+J("M4 17L23 6L35 10L20 12ZM8 59L28 45L22 55Z","soul",ke,2.5)+Mt(42,31,5),"sig-wraith":[0,60,120,180,240,300].map(n=>'<g transform="rotate('+n+' 32 32)">'+J("M32 3L38 11L36 15L42 12L42 18L36 23L36 33H28V23L22 18L22 12L28 15L26 11Z","soul",ke,2.7)+J("M32 5L32 27L29 21L25 16L32 19L29 11Z","#f6ffff")+"</g>").join("")+J("M32 18L44 25V39L32 46L20 39V25Z","tide","#1e3d72",3)+J("M32 20L36 29L43 32L36 35L32 44L28 35L21 32L28 29Z","#fff"),"sig-nightbolt":J("M4 15L39 14L29 24L58 24L23 50L29 41L6 48L15 32L3 33L13 26Z","night",ke)+J("M7 18L33 17L18 23ZM8 31L22 26L18 32ZM10 44L27 34L25 39Z","#ce98ff")+J("M24 6L61 30L20 58L31 39L10 41L29 24L41 27Z","flash",ke,3.5)+J("M30 12L57 30L43 34L20 37L31 27L48 32Z","#fffbde")+J("M46 35L27 51L36 37Z","#ff9421")+Mt(50,31,7),"sig-umbra":Mi(J("M29 55Q6 51 4 24L13 32Q11 15 24 4Q20 24 31 28Z","prism",ke)+J("M8 31L18 39Q10 21 21 11Q16 32 28 39L28 52Z","#6037ae"))+J("M32 29C14 5 1 31 32 52C63 31 50 5 32 29Z","ruby",ke,3)+J("M17 30Q18 19 28 26Q20 24 17 30Z","#fff0ce")+J("M17 8L27 12L32 3L37 12L47 8L42 19H22Z","gold",ke,2.7)+J("M21 49L32 55L43 49L32 61Z","gold",ke,2.6)+Mt(32,33,8,"#fff6d6")},Sd='<svg aria-hidden="true" focusable="false" width="0" height="0" style="position:absolute;width:0;height:0;pointer-events:none"><defs>'+Object.entries(Tu).map(Rg).join("")+Object.entries(wd).map(([n,e])=>'<g id="a5-icon-'+n+'" stroke-linecap="round" stroke-linejoin="round">'+e+"</g>").join("")+"</defs></svg>"});var Qo=Ze(()=>{_i()});function Ad(n,e){if(n.physical)return 1;let t=De[e.id].elements,i=n.element,r=t.some(a=>Yo[i]?.includes(a)),s=t.some(a=>a===i||Yo[a]?.includes(i));return r===s?1:r?Au:Eu}function Qr(n,e){if(!n?.hp)return!1;if(!e)return!0;let t=De[n.id].elements;return(!e.only||t.some(i=>e.only.includes(i)))&&!t.some(i=>e.except?.includes(i))}function $o(n,e,t){if(!t)return[];let i=n.map((r,s)=>s).filter(r=>r!==e&&Qr(n[r],t.filter));return t.mode==="weakest"?i.sort((r,s)=>n[r].hp-n[s].hp).slice(0,1):i}var Au,Eu,Yo,Cu=Ze(()=>{Qo();Au=1.45,Eu=.76,Yo=Object.freeze({Fire:["Nature"],Nature:["Electric"],Electric:["Water","Dark"],Water:["Fire"],Dark:["Smoke"],Smoke:["Nature"]})});var Lg,Ru,Ed=Ze(()=>{Lg={ember:{name:"Inferno",badge:"Inferno",element:"Fire",power:.94,ignite:7,kindle:18,hint:"Burning? +18 base",desc:"Add 18 base damage if already burning. Burn for 7 HP twice."},brook:{name:"Healing Rain",badge:"Rain",element:"Water",ally:!0,heal:26,splashHeal:6,veil:45,hint:"Heal team \xB7 45% Veil",desc:"Heal one ally for 26 and the others for 6. Give the target 45% Veil. Cleanse all burns, poison, Haze and Freeze. Your healing passive also triggers."},fern:{name:"Thorn Armor",badge:"Thorns",element:"Nature",ally:!0,ward:65,thorns:22,hint:"Block 65% \xB7 Return 22",desc:"Guard one ally against 65% of the next direct hit. Return 22 HP of damage to the attacker when hit."},voltclaw:{name:"Storm Cage",badge:"Stun",element:"Electric",power:.65,interrupt:!0,hint:"Stop the next attack",desc:"Stun the announced attacker to cancel its move. Against another rival, drain one focus instead."},ashdrift:{name:"Venom Cloud",badge:"Venom",element:"Smoke",power:.74,poison:9,hint:"Poison \xB7 9 HP \xD7 3",desc:"Poison a rival for 9 HP after each of its team\u2019s next three actions. Poison stacks with Burn."},cinderwing:{name:"Ember Slash",badge:"Slash",element:"Fire",power:.84,spread:{mode:"all",scale:.31},hint:"Cleave \xB7 Burn all hits",desc:"Cleave the whole enemy team. Each side hit uses 31% of attack. Each hit leaves a burn."},duskfire:{name:"Detonate",badge:"Burst",element:"Fire",power:1.03,detonate:18,hint:"Spend Burn or Poison",desc:"Consume all remaining Burn and Poison on one target. Add 18 plus their remaining damage to the base hit."},nightveil:{name:"Shadow Step",badge:"Step",element:"Dark",power:1.18,pierce:!0,hint:"Pierce all shields",desc:"Slip past Ward, Veil and Thorns. Strip all three before striking. Dodge can still evade it."},wraith:{name:"Frostbite",badge:"Frost",element:"Smoke",power:.91,freeze:!0,hint:"Next hit +40%",desc:"Freeze a rival. The next direct hit breaks the ice and deals 40% more damage, even from another dragon."},nightbolt:{name:"Storm Reap",badge:"Reap",element:"Electric",power:1.09,harvest:!0,hint:"KO \xB7 +1 team focus",desc:"A knockout gives each survivor on your team one focus. Your finisher passive applies below half HP."},umbra:{name:"Soul Tide",badge:"Drain",element:"Dark",power:.81,spread:{mode:"all",scale:.25},leech:7,hint:"Drain up to 7 per hit",desc:"Strike all rivals and drain up to 7 HP per foe hit. Each side hit uses 25% of attack."}},Ru=Object.freeze(Object.fromEntries(Object.entries(Lg).map(([n,e])=>(e.spread&&Object.freeze(e.spread),[n,Object.freeze({...e,cost:1,cooldown:2})]))))});var Ko={};tg(Ko,{allMoves:()=>Dd,arenas:()=>ku,combos:()=>jo,criticalMultiplier:()=>Pd,ids:()=>wi,intent:()=>Uu,legal:()=>Nd,moves:()=>Id,preview:()=>Ud,profile:()=>ka,resolve:()=>Bu,start:()=>Ig,statuses:()=>Du,targetSide:()=>Fu});function ka(n){if(!wi.includes(n))throw new RangeError("Unknown arena species");return Jo[n]}function Rd(n){let{hp:e,attack:t}=ka(n);return{id:n,hp:e,max:e,attack:t,focus:1,mark:null,markBy:null,burn:0,ticks:0,haze:!1,ward:0,veil:0,dodge:!1,struck:!1,hit:!1,faded:!1,cooldown:0,freeze:!1,poison:0,poisonTicks:0,thorns:0}}function Ig(n=["ember","brook","voltclaw"],e=0,t=ku[e]?.foes){if(!Number.isInteger(e)||!ku[e])throw new RangeError("Unknown arena");if(!Array.isArray(n)||n.length!==3||new Set(n).size!==3||![...n].every(i=>wi.includes(i)))throw new RangeError("Pick three different arena species");if(!Array.isArray(t)||t.length!==3||new Set(t).size!==3||![...t].every(i=>wi.includes(i)))throw new RangeError("Pick three different rivals");return{teams:[n.map(Rd),t.map(Rd)],arena:e,turn:0,winner:null}}function Du(n){if(!n.hp)return[];let e=[],t=(i,r)=>e.push({name:i,desc:r});return n.mark&&t(n.mark+" mark","The next spell gains 20% damage or triggers a combo."),n.freeze&&t("Freeze","The next direct hit breaks the ice for 40% more damage."),n.poisonTicks&&t("Poison","Lose "+n.poison+" HP after each action by your team. "+n.poisonTicks+" left."),n.thorns&&t("Thorns","Return "+n.thorns+" damage on the next direct hit."),n.ticks&&t("Burn","Lose "+n.burn+" HP after each action by your team. "+n.ticks+" left."),n.dodge&&t("Dodge","Avoid the next direct hit and its effects."),n.haze&&t("Haze","Next attack deals half damage."),n.ward&&t("Ward","Block "+n.ward+"% of the next hit."),n.veil&&t("Veil","Block "+n.veil+"% of the next spell."),e}function Fu(n,e,t,i=0){return Jo[n.teams[i][e].id].moves[t].ally?i:1-i}function Nu(n,e,t){let i=n?.teams?.[t]?.[e?.actor];if(n?.winner!==null||!Number.isInteger(e?.actor)||!Number.isInteger(e.target)||!Dd.includes(e.move)||!i?.hp)return!1;let r=Jo[i.id].moves[e.move],s=Fu(n,e.actor,e.move,t);return(e.targetSide===void 0||e.targetSide===s)&&Qr(n.teams[s][e.target],r.filter)&&i.focus>=r.cost&&(!r.cooldown||!i.cooldown)}function Nd(n,e){return!!Nu(n,e,0)}function kd(n){let e=n.teams.map(t=>t.some(i=>i.hp));return!e[0]||!e[1]?e[0]?0:e[1]?1:2:null}function Uu(n){let e=Bg(n);if(!e)return null;let t=n.teams[1][e.actor],i=t.id==="wraith"&&e.move==="skill"&&!t.mark&&!t.dodge;return n.arena>0&&n.turn%5===2&&!i&&!t.cooldown&&t.focus&&e.move!=="ultimate"&&!Ru[t.id].ally?{...e,move:"signature"}:e}function Bg(n){if(!n||n.winner!==null)return null;let[e,t]=n.teams,i=n.turn,r=qn(t),s=qn(e);if(!r.length||!s.length)return null;if(n.arena===0){let c=r[i%r.length],h=s[(i+1)%s.length],f=t[c],p=f.focus>=3?"ultimate":f.focus&&i%2?"skill":"attack";return{actor:c,target:h,move:p}}if(n.arena===1){let c=r[Math.floor(i/2)%r.length],h=s[Math.floor(i/2)%s.length],f=t[c];return{actor:c,target:h,move:i%6===2?"attack":f.focus>=3?"ultimate":f.focus&&e[h].mark?"skill":"mark"}}let a=s.sort((c,h)=>+!!e[h].mark-+!!e[c].mark||e[c].hp-e[h].hp)[0],o=r.find(c=>t[c].focus===3);if(o!==void 0)return{actor:o,target:a,move:"ultimate"};let u=r.find(c=>t[c].id==="nightbolt");if(u!==void 0&&e[a].hp<=t[u].attack*1.24)return{actor:u,target:a,move:"attack"};if(t[r[0]].id==="wraith"&&t[r[0]].focus)return{actor:r[0],target:a,move:"skill"};let l=r.find(c=>t[c].focus&&e[a].mark);return l!==void 0?{actor:l,target:a,move:"skill"}:{actor:r[i%r.length],target:a,move:"mark"}}function Bu(n,e,t){return Nu(n,t,e)?Iu(n,e,t,e===0?Uu(n):null):null}function Iu(n,e,{actor:t,target:i,move:r},s=null){let a=Dg(n),o=a.teams[e],u=a.teams[1-e],l=o[t],c=l.id,h=Jo[c].moves[r],f=Ng(r),p=r==="ultimate",g=r==="signature",y=[],m={side:e,actor:t,target:i,move:r,element:h.element,targetSide:h.ally?e:1-e,after:a,events:y},d=(P,N,H,V=0)=>y.push({side:P,index:N,delta:V,label:H}),T=()=>d(e,t,De[c].passive),_=(P,N,H)=>{let V=o[P];if(!V?.hp)return 0;let U=Math.min(N,Pu(V));return U?(V.hp+=U,d(e,P,H,U),U):0},v=(P,N,H,V,U)=>{let se=a.teams[P][N];if(!se.hp)return 0;let pe=Math.min(se.hp,Math.max(1,Math.round(H)));return se.hp-=pe,d(P,N,V,-pe),U!==void 0&&(y[y.length-1].factor=U),pe},b=P=>{u[P]?.hp&&!u[P].haze&&(u[P].haze=!0,d(1-e,P,"Haze"))},M=(P,N,H)=>{for(let V of qn(o))o[V][P]<N&&(o[V][P]=N,o[V][P+"By"]=c,d(e,V,H))},S=P=>{for(let N of P)N.cooldown&&N.cooldown--},E=P=>{for(let N of qn(a.teams[P])){let H=a.teams[P][N];for(let[V,U,se]of[["ticks","burn","Burn"],["poisonTicks","poison","Poison"]])!H.hp||!H[V]||(v(P,N,H[U],se),y.at(-1).upkeep=!0,y.at(-1).source=H[U+"By"],--H[V]||(H[U]=0))}};if(S(o),l.cooldown=h.cooldown||l.cooldown,l.focus=Math.min(3,l.focus+(r==="attack"?1:r==="mark"?2:-h.cost)),h.ally){let P=o[i];if(h.ward&&(P.ward<h.ward&&(P.wardBy=c),P.ward=Math.max(P.ward,h.ward),P.thornsBy=c,P.thorns=h.thorns,d(e,i,"Thorns")),h.heal){for(let N of qn(o)){let H=o[N];(H.ticks||H.poisonTicks||H.freeze||H.haze)&&(H.ticks=H.burn=H.poison=H.poisonTicks=0,H.haze=H.freeze=!1,d(e,N,"Cleanse")),_(N,N===i?h.heal:h.splashHeal,h.name)}P.veil<h.veil&&(P.veilBy=c),P.veil=Math.max(P.veil,h.veil),d(e,i,"Veil"),_(Ld(o),14,De[c].passive)}return E(e),a.winner=kd(a),m}let x=l.haze;x&&(l.haze=!1,d(e,t,"Haze"));let w=0,A=0,C;function k(P,N,H,V=!1){let U=u[P];if(!U?.hp)return 0;let se=ue=>d(1-e,P,ue);if(U.dodge)return U.dodge=!1,se("Dodge"),0;let pe=V&&f&&U.mark,j=U.ticks>0,ne=N;V&&h.kindle&&U.ticks&&(ne+=h.kindle,se("Kindle")),V&&h.detonate&&(U.ticks||U.poisonTicks)&&(ne+=h.detonate+U.burn*U.ticks+U.poison*U.poisonTicks,U.ticks=U.burn=U.poisonTicks=U.poison=0,se("Detonate")),U.freeze&&(U.freeze=!1,ne*=1.4,se("Shatter")),x&&(ne*=.5),c==="ember"&&l.hp*2<=l.max&&(ne*=1.22,T()),c==="voltclaw"&&!l.struck&&(ne*=1.12,T()),c==="nightbolt"&&Lu(U)&&(ne*=1.24,T()),c==="duskfire"&&f&&j&&(ne*=1.18,T()),c==="umbra"&&pe&&(ne*=1.25,T()),l.struck=!0,pe&&(m.combo=kg.get(Fd(pe,h.element))||"Mark burst",ne*=m.combo==="Steam Burst"?1.5:1.2,U.markBy!==c&&o.some(ue=>ue.id===U.markBy)&&m.combo!=="Mark burst"&&(ne*=Pd,m.critical=!0,m.setupBy=U.markBy),U.mark=U.markBy=null);let q=1;U.id==="fern"&&(q*=.82,se(De.fern.passive)),U.id==="ashdrift"&&!U.hit&&(q*=.9,se(De.ashdrift.passive)),U.id==="nightveil"&&f&&(q*=.9,se(De.nightveil.passive)),U.id==="wraith"&&Lu(U)&&!U.faded&&(q*=.6,U.faded=!0,se(De.wraith.passive)),U.hit=!0,h.pierce&&(U.ward||U.veil||U.thorns)&&(U.ward=U.veil=U.thorns=0,se("Pierce")),U.thorns&&(C=U.thornsBy,w+=U.thorns,U.thorns=0);let W=Ad(h,U),X=()=>Math.min(U.hp,Math.max(1,Math.round(ne*q*W))),me=(ue,Pe)=>{let D=X();q*=1-U[ue]/100,U[ue]=0,se(Pe),Object.assign(y.at(-1),{source:U[ue+"By"],saved:D-X()})};U.ward&&me("ward","Ward"),U.veil&&f&&me("veil","Veil");let Q=v(1-e,P,ne*q*W,H,W);if(V&&m.critical&&(y.at(-1).critical=!0),h.leech&&(A+=Math.min(Q,h.leech)),c==="umbra"&&pe&&_(t,12,De.umbra.passive),!U.hp){if(V&&h.harvest)for(let ue of qn(o))o[ue].focus>=3||(o[ue].focus++,d(e,ue,"+1 focus"));return c==="nightbolt"&&r==="skill"&&(l.focus++,d(e,t,"+1 focus")),Q}if(r==="mark"&&(U.mark=h.element,U.markBy=c,se(h.element+" mark")),f){let ue=h.ignite||(c==="ember"?p?10:6:c==="cinderwing"?4:c==="duskfire"&&p?7:0);ue&&(U.burnBy=c,U.burn=ue,U.ticks=2,se(c==="cinderwing"?De[c].passive:"Burn")),c==="duskfire"&&!p&&!g&&U.ticks&&(U.ticks++,se("+1 burn")),V&&(c==="ashdrift"&&!g||c==="wraith"&&p)&&b(P),V&&h.poison&&(U.poisonBy=c,U.poison=h.poison,U.poisonTicks=3,se("Poison")),V&&h.freeze&&(U.freeze=!0,se("Freeze")),V&&h.interrupt&&(s?.actor===P?(m.interrupted="Stun",se("Stun")):U.focus&&(U.focus--,se("\u22121 focus")))}return Q}let B=c==="nightbolt"&&p&&Lu(u[i])?16:0,O=k(i,l.attack*h.power+B,"",!0),I=qn(u).filter(P=>P!==i);if(f){if(c==="brook"){for(let V of qn(o))o[V].ticks&&(o[V].burn=o[V].ticks=0,d(e,V,"Cleanse"));if(_(Ld(o),14,De[c].passive),p)for(let V of qn(o))_(V,12,h.name)}c==="fern"&&M("ward",p?55:30,"Ward"),c==="nightveil"&&!g&&M("veil",p?80:50,"Veil"),c==="wraith"&&!g&&!l.dodge&&(!l.mark||p)&&(l.dodge=!0,d(e,t,"Dodge")),c==="umbra"&&!g&&_(t,Math.min(O,p?18:10),"Drain");let P=h.spread,N=$o(u,i,P),H=Fg(u,i);for(let V of I){let U=N.includes(V);U&&P.status==="Haze"&&b(V);let se=m.combo==="Flashover"?8:m.combo==="Shock"&&V===H?16:0,pe=se+(U&&P.scale?P.scale*l.attack:0);P?.filter&&!Qr(u[V],P.filter)&&y.push({side:1-e,index:V,label:"Immune",blocked:P.status||"spread",delta:0}),pe&&k(V,pe,se?m.combo:P.mode==="weakest"?"Chain":"Splash")}if(m.combo==="Blackout"&&b(i),m.combo==="Bloom")for(let V of qn(o))_(V,10,"Bloom");A&&_(t,A,"Drain")}return w&&v(e,t,w,"Reflect")&&(y.at(-1).source=C),E(e),m.interrupted&&(S(u),E(1-e)),a.winner=kd(a),m}function Ud(n,e){if(!Nd(n,e))return null;let t=Uu(n),i=Iu(n,0,e,t),r=[i];!i.interrupted&&Nu(i.after,t,1)&&r.push(Iu(i.after,1,t));let s=r.at(-1).after;return s.turn++,s.turn>=Ug&&s.winner===null&&(s.winner=2),{after:s,beats:r}}var wi,Pd,Id,Dd,ku,jo,Fd,kg,Pg,Cd,Jo,Dg,qn,Pu,Fg,Ld,Lu,Ng,Ug,el=Ze(()=>{Qo();Cu();Ed();wi=Object.freeze(["ember","brook","fern","voltclaw","ashdrift","cinderwing","duskfire","nightveil","wraith","nightbolt","umbra"]),Pd=1.25,Id=Object.freeze(["attack","mark","skill","ultimate"]),Dd=Object.freeze([...Id.slice(0,3),"signature","ultimate"]),ku=[{name:"Sunlit Grove",foes:["fern","ashdrift","cinderwing"],hint:"Mark with Water, then cast Electric for a chain hit."},{name:"Phantom Falls",foes:["duskfire","nightveil","wraith"],hint:"Break mist with a free Strike. Use spells after the dodge."},{name:"Eclipse Peak",foes:["umbra","wraith","nightbolt"],hint:"Watch the next attacker. Knock them out to cancel their turn."}],jo=[{name:"Steam Burst",elements:["Fire","Water"],desc:"Deal 50% extra damage."},{name:"Flashover",elements:["Fire","Smoke"],desc:"Deal 20% more damage. Add 8 base damage to each other foe."},{name:"Shock",elements:["Water","Electric"],desc:"Deal 20% more damage. Chain 16 base damage to one other foe."},{name:"Blackout",elements:["Smoke","Dark"],desc:"Deal 20% more damage. Haze halves their next hit."},{name:"Bloom",elements:["Water","Nature"],desc:"Deal 20% more damage. Heal each ally by 10."}],Fd=(n,e)=>[n,e].sort().join("/"),kg=new Map(jo.map(n=>[Fd(...n.elements),n.name])),Pg={ember:["Fire",1.18,"Burn for 6 HP twice.","Phoenix Flare","Fire",1.93,"Burn for 10 HP twice."],brook:["Water",1.16,"Wash burns off all allies.","Spring Surge","Water",1.6,"Heal each ally by 12. Clear all burns."],fern:["Nature",1.23,"Cut the next hit on each ally by 30%.","Wild Rampart","Nature",1.86,"Cut the next hit on each ally by 55%."],voltclaw:["Electric",1.12,"Chain 50% attack to one other foe.","Sky Breaker","Electric",1.58,"Chain 60% attack to both other foes."],ashdrift:["Smoke",1.13,"Haze halves the target\u2019s next hit.","Smoke Screen","Smoke",1.68,"Haze the target and all other rivals without Smoke."],cinderwing:["Smoke",1.08,"Hit one other foe for 40% attack.","Cinderstorm","Fire",1.5,"Hit both others for 50% attack."],duskfire:["Fire",1.36,"Extend an existing burn by one tick.","Obsidian Pyre","Dark",2.01,"Black fire burns for 7 HP twice."],nightveil:["Dark",1.18,"Cut the next spell on each ally by 50%.","Phantom Tide","Dark",1.78,"Cut the next spell on each ally by 80%."],wraith:["Smoke",1,"Dodge the next hit if Wraith is unmarked.","Moon Mirage","Dark",1.65,"Dodge even while marked. Haze the target."],nightbolt:["Dark",1.31,"Knock out a foe to refund 1 focus.","Thunder Hunt","Electric",1.97,"Deal 16 extra to a foe below half HP."],umbra:["Dark",1.19,"Drain up to 10 HP from the target.","Total Eclipse","Dark",1.55,"Drain up to 18 HP. Both others take 45% attack."]},Cd={voltclaw:{skill:{mode:"weakest",scale:.5},ultimate:{mode:"all",scale:.6}},cinderwing:{skill:{mode:"weakest",scale:.4},ultimate:{mode:"all",scale:.5}},umbra:{ultimate:{mode:"all",scale:.45}},ashdrift:{ultimate:{mode:"all",status:"Haze",filter:{except:["Smoke"]}}}},Jo=Object.fromEntries(wi.map(n=>{let e=De[n],t=108/e.power,i=e.traitStat==="HP"?e.traitBonus:0,r=e.traitStat==="Attack"?e.traitBonus:0,s=67+Math.round(.57*(e.hp-i)*t)+i,a=16+Math.round(.5*(e.attack-r)*t)+r,[o,u,l,c,h,f,p]=Pg[n],g={attack:{name:"Strike",desc:"Gain 1 focus. Physical hit.",cost:0,element:e.elements[0],power:1,physical:!0},mark:{name:"Mark",desc:"Gain 2 focus. Mark for the next spell to hit 20% harder or trigger a combo.",cost:0,element:e.elements[0],power:.65},skill:{name:n==="umbra"?"Dark Siphon":e.skill,element:o,power:u,desc:l,cost:1,spread:Cd[n]?.skill},signature:Ru[n],ultimate:{name:c,desc:p,cost:3,element:h,power:f,spread:Cd[n]?.ultimate}};return Object.values(g).forEach(Object.freeze),[n,Object.freeze({hp:s,attack:a,moves:Object.freeze(g)})]}));Dg=n=>({...n,teams:n.teams.map(e=>e.map(t=>({...t})))});qn=n=>[0,1,2].filter(e=>n[e].hp),Pu=n=>n.max-n.hp,Fg=(n,e)=>qn(n).filter(t=>t!==e).sort((t,i)=>n[t].hp-n[i].hp)[0],Ld=n=>qn(n).sort((e,t)=>Pu(n[t])-Pu(n[e]))[0],Lu=n=>n.hp*2<n.max,Ng=n=>n==="skill"||n==="ultimate"||n==="signature",Ug=30});function Bd(n,e){return n.teams.map((t,i)=>t.map((r,s)=>{let a=e.events.filter(d=>!d.upkeep&&d.side===i&&d.index===s),o=a.find(d=>d.delta<0&&d.factor!==void 0),u=-a.reduce((d,T)=>d+Math.min(0,T.delta),0)||0,l=a.reduce((d,T)=>d+Math.max(0,T.delta),0),c=i!==e.side,h=e.targetSide===i&&e.target===s,f=a.find(d=>d.blocked)?.blocked,p=a.some(d=>d.label==="Dodge")&&c,g=(c?Og:zg).find(d=>a.some(T=>T.label===d)),y=p?"Dodge":f?"No "+f:g||"";return{role:f&&!u&&!p?"blocked":c?h?"primary":u||y?"secondary":"none":h||l||y?"support":"none",main:h,critical:!!o?.critical,status:y,loss:u,gain:l,hp:r.hp-u+l,factor:o?.factor??null}}))}var Og,zg,Od=Ze(()=>{el();Og=["Stun","Poison","Freeze","Haze","Shatter","Pierce","Kindle","Detonate","\u22121 focus"],zg=["Thorns","Ward","Veil","Cleanse","Dodge","+1 focus","Reflect"]});function Ou(n,e){return e?.31:n==="ultimate"?1.52:n==="attack"?.82:1.08}function zd(n,e,t,i){let r=Ou(n.beat.move,i),s=n.p*r+e*t;if(!n.hit&&s>=.57*r)return n.hit=!0,n.p=i||n.soft?Math.min(1,s/r):.61,n.hold=i||n.soft?0:n.beat.critical?.096:n.ko?.082:n.beat.move==="ultimate"?.072:.032,!0;let a=i?0:Math.min(n.hold||0,e*t);return n.hold=i?0:Math.max(0,(n.hold||0)-a),n.p=Math.min(1,(s-a)/r),!1}var zu=Ze(()=>{});function Vd(){let n,e,t,i,r=-1;function s(o){try{if(!o){let l=e;if(e=void 0,l&&n){let c=n;l.gain.setTargetAtTime(0,c.currentTime,.003),setTimeout(()=>{l.disconnect(),!e&&c.state==="running"&&c.suspend&&c.suspend().catch(()=>{})},22)}return}let u=window.AudioContext||window.webkitAudioContext;if(!u)return;if(!n||n.state==="closed"){n=new u,e=void 0,i=void 0,r=-1,t=n.createBuffer(1,Math.ceil(1.1*n.sampleRate),n.sampleRate);let l=t.getChannelData(0);for(let c=0;c<l.length;c++)l[c]=2*Math.random()-1}i||(i=n.createDynamicsCompressor(),i.threshold.value=-14,i.knee.value=9,i.ratio.value=7,i.attack.value=.002,i.release.value=.09,i.connect(n.destination)),e||(e=n.createGain(),e.gain.value=.54,e.connect(i)),n.state!=="running"&&n.resume().catch(()=>{})}catch{e=void 0}}function a(o,u="ember",l="attack",c=1,h=!1){if(!e||!n||n.state!=="running"||!t)return;let f=n,p=e,g=t,y=f.currentTime,[m,d,T]=Hd[u]??Hd.ember,_=o==="cast",v=l==="ultimate",b=l==="signature",M=_?.57*Ou(l,h)/c:o==="tap"||o==="victory"||o==="defeat"?1:(h?.48:1)*(c===2?.62:1);function S(x,w,A,C,k,B=0,O=.006){let I=y+B*M,P=C*M,N=I+P,H=f.createGain();H.gain.setValueAtTime(0,I),H.gain.linearRampToValueAtTime(k,I+Math.min(P*.8,Math.max(.002,O*M))),H.gain.exponentialRampToValueAtTime(k*.002,N),H.connect(p);let V=U=>{U.setValueAtTime(w,I),U.exponentialRampToValueAtTime(A,I+P*.68)};if(x==="air"){let U=f.createBufferSource(),se=f.createBiquadFilter();se.type="bandpass",se.Q.value=.84,V(se.frequency),U.buffer=g,U.connect(se).connect(H),U.start(I,Math.random()*.1),U.stop(N)}else{let U=f.createOscillator();U.type=x,V(U.frequency),U.connect(H),U.start(I),U.stop(N)}}function E(x,w=0,A=.105,C=.36){S("sine",x*1.008,x,C,A,w),S("sine",x*2.015,x*2,C*.49,A*.26,w)}try{let A=function(C,k,B,O,I,P=0,N=.02){S(C,k,B,O*w,I,x+P*w,N*w)};switch(o){case"tap":if(y-r<.05)return;r=y,S("sine",590,860,.078,.115);return;case"combo":E(880,.055),E(1175,.126,.092,.36);return;case"ko":S("triangle",294,73,.33,.16,.065),S("air",870,170,.32,.38,.08),E(147,.195,.124,.31);return;case"victory":E(m,0,.142,.42),E(d,.115,.134,.4),E(T,.183,.136,.46),S("triangle",m*.5,m*.5,.59,.113,.29,.045),E(m,.3,.105,.55),E(m*1.5,.41,.117,.52),E(m*2,.55,.121,.62),S("air",1e3,3e3,.35,.106,.29,.105);return;case"defeat":[330,294,220,147].forEach((C,k)=>S("triangle",C,C*.99,.48,.115,.135*k,.027));return;case"dodge":S("air",660,3300,.21,.53,0,.055),S("sine",1020,368,.16,.077,.031,.018),S("air",2710,390,.26,.37,.082,.012);return;case"guard":if(u==="fern"&&b){for(let C of[0,1])S("triangle",m*2.5,m,.146,.19,.061*C),S("air",950,410,.113,.56,.061*C);E(m*2,.115,.143,.38)}else S("triangle",310,121,.13,.215),S("air",3360,800,.092,.441),E(730,.013,.126,.35),S("sine",1387,1380,.28,.056,.019);return;case"heal":S("air",510,1690,.36,.26,0,.056),[1,1.25,1.5,2].forEach((C,k)=>E(m*C,.057*k,.114,.41));return}if(_){if(l==="attack"){S("triangle",m*.78,m*.54,.37,.099,.02,.12),S("air",650,3280,.63,.55,.31,.26);return}if(l==="mark"){S("sine",m*.69,m*1.55,.83,.125,.03,.32),S("air",485,1850,.63,.31,.29,.18),E(d,.52,.08,.4);return}v?(S("triangle",m*.42,m,.88,.153,0,.56),S("air",280,2860,.91,.31,0,.67),E(m,0,.111,.51),E(d,.195,.1,.48),E(T,.34,.094,.47)):b&&(E(m,0,.114,.41),E(d,.15,.085,.33))}else{if(l==="mark"&&o!=="critical"){S("triangle",294,134,.129,.154),S("air",2110,640,.16,.29),E(m*1.5,.025,.137,.34);return}let C=v||o==="critical";if(S("sine",C?196:258,C?52:76,C?.36:.21,C?.306:.245,0,.004),S("triangle",440,108,.089,.12),S("air",2190,380,.155,.39),o==="critical"&&(S("air",3490,760,.094,.32,.036),E(988,.032,.092,.24),E(1480,.088,.061,.25)),l==="attack"||l==="mark"){S("sine",m*1.5,m*.92,.13,.092,.024);return}}let x=_?v?.41:b?.21:0:.018,w=_?.95-x:v?.52:b?.42:.35;switch(u){case"ember":A("air",_?430:2150,_?2160:240,1,.65,0,_?.56:.054),A("triangle",m,_?m*1.75:m*.48,.82,.113,.04,.14);for(let C of[0,.24,.37,.71])A("air",2700,890,.145,.31,C);b&&A("triangle",m*1.5,_?m*2:94,.94,.13,.06,.27);break;case"brook":A("air",480,2140,1,.31,0,.32);for(let C=0;C<3;C++)A("sine",m*(.58+C*.185),m*(1.56+C*.24),.38,.137,C*.26,.052);(b||v)&&A("sine",m*2,m*2,.49,.089,.51);break;case"fern":[1,1.5,2].forEach((C,k)=>{A("triangle",m*C*1.4,m*C,.45,.16,.25*k),A("air",880,300,.26,.52,.25*k)});break;case"voltclaw":case"nightbolt":{let C=u==="voltclaw",k=C?[0,.24,.52]:[0,.38];for(let B of k)A("triangle",m*(_?1.3:2),m*.42,.23,.14,B),A("air",3560,790,.18,.42,B);C||A("sine",m*.55,m*.21,1,.164,0,.13),(b||v)&&A("air",3900,540,.25,.43,.72);break}case"cinderwing":for(let C=0;C<3;C++)A("air",_?730:2350,_?3100:310,.47,.45,C*.26,_?.19:.04),A("triangle",m*(1+C*.18),m*.36,.35,.148,C*.26);break;case"duskfire":A("air",_?580:1510,_?1360:220,1,.56,0,_?.58:.055),A("sine",m*1.5,m*.54,.94,.148,.02,.15),A("triangle",_?84:170,_?245:58,.82,.179,.16,.17);break;case"ashdrift":if(A("air",_?470:1810,_?1530:390,1,.58,0,_?.54:.22),A("sine",m*1.5,m*.68,.93,.099,.04,.28),b)for(let C=0;C<4;C++)A("sine",m*(1+C*.13),m*(1.72+C*.26),.26,.118,C*.216);break;case"wraith":A("air",_?680:3600,_?2600:970,1,.38,0,_?.53:.088),b?[1,1.5,2,3].forEach((C,k)=>E(m*C,x+w*.165*k,.094,w*.5)):(A("sine",m*.99,m*1.51,.82,.1,0,.26),A("sine",m*1.01,m*1.49,.81,.094,.07,.24));break;case"nightveil":A("air",_?1800:3150,_?155:420,.91,.55,0,_?.36:.092),A("sine",_?m:m*3,m*.45,.85,.172),A("sine",m*1.014,m*1.5,.74,.085,.24,.23),b&&A("air",515,2700,.36,.34,.63,.16);break;case"umbra":A("air",_?1240:390,_?270:2210,.94,.48,0,.28);for(let C of[1,1.5,2])A("triangle",m*C*(_?2:.67),m*C*(_?1:2),.84,.096,.071*C,.22);v&&!_&&[4,3,2,1].forEach((C,k)=>E(C*m,k*.056,.092,.4));break}}catch{}}return{enable:s,play:a}}var Hd,Gd=Ze(()=>{zu();Hd={ember:[294,440,587],brook:[440,494,659],fern:[196,294,247],voltclaw:[587,880,740],ashdrift:[330,294,440],cinderwing:[392,494,784],duskfire:[220,165,330],nightveil:[247,370,294],wraith:[370,659,494],nightbolt:[494,370,740],umbra:[147,294,220]}});function ra(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]).toLowerCase()}function tt(n,e,t){return Math.max(e,Math.min(t,n))}function Nh(n,e){return(n%e+e)%e}function Hg(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Vg(n,e,t){return n!==e?(t-n)/(e-n):0}function Ua(n,e,t){return(1-t)*n+t*e}function Gg(n,e,t,i){return Ua(n,e,1-Math.exp(-t*i))}function Wg(n,e=1){return e-Math.abs(Nh(n,e*2)-e)}function Xg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function qg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Zg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Qg(n,e){return n+Math.random()*(e-n)}function Yg(n){return n*(.5-Math.random())}function $g(n){n!==void 0&&(Wd=n);let e=Wd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jg(n){return n*Na}function Jg(n){return n*qs}function Kg(n){return(n&n-1)===0&&n!==0}function e2(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function t2(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function n2(n,e,t,i,r){let s=Math.cos,a=Math.sin,o=s(t/2),u=a(t/2),l=s((e+i)/2),c=a((e+i)/2),h=s((e-i)/2),f=a((e-i)/2),p=s((i-e)/2),g=a((i-e)/2);switch(r){case"XYX":n.set(o*c,u*h,u*f,o*l);break;case"YZY":n.set(u*f,o*c,u*h,o*l);break;case"ZXZ":n.set(u*h,u*f,o*c,o*l);break;case"XZX":n.set(o*c,u*g,u*p,o*l);break;case"YXY":n.set(u*p,o*c,u*g,o*l);break;case"ZYZ":n.set(u*g,u*p,o*c,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Gs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function cn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function Bh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ha(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Yp(){let n=Ha("canvas");return n.style.display="block",n}function Zs(n){n in qd||(qd[n]=!0,console.warn(n))}function $p(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function i2(){let n={enabled:!0,workingColorSpace:ns,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===dt&&(r.r=ji(r.r),r.g=ji(r.g),r.b=ji(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(r.r=Ws(r.r),r.g=Ws(r.g),r.b=Ws(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===nr?Oa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Zs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Zs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ns]:{primaries:e,whitePoint:i,transfer:Oa,toXYZ:Zd,fromXYZ:Qd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:Zd,fromXYZ:Qd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:In}}}),n}function ji(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ws(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function Gu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Al.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Xu(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){$r.fromArray(n,s);let o=r.x*Math.abs($r.x)+r.y*Math.abs($r.y)+r.z*Math.abs($r.z),u=e.dot($r),l=t.dot($r),c=i.dot($r);if(Math.max(-Math.max(u,l,c),Math.min(u,l,c))>o)return!1}return!0}function rh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function g2(n,e,t,i,r,s,a,o){let u;if(e.side===hn?u=i.intersectTriangle(a,s,r,!0,o):u=i.intersectTriangle(r,s,a,e.side===Ji,o),u===null)return null;ml.copy(o),ml.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(ml);return l<t.near||l>t.far?null:{distance:l,point:ml.clone(),object:n}}function gl(n,e,t,i,r,s,a,o,u,l){n.getVertexPosition(o,hl),n.getVertexPosition(u,fl),n.getVertexPosition(l,dl);let c=g2(n,e,t,i,hl,fl,dl,sp);if(c){let h=new G;vr.getBarycoord(sp,hl,fl,dl,h),r&&(c.uv=vr.getInterpolatedAttribute(r,o,u,l,h,new lt)),s&&(c.uv1=vr.getInterpolatedAttribute(s,o,u,l,h,new lt)),a&&(c.normal=vr.getInterpolatedAttribute(a,o,u,l,h,new G),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let f={a:o,b:u,c:l,normal:new G,materialIndex:0};vr.getNormal(hl,fl,dl,f.normal),c.face=f,c.barycoord=h}return c}function os(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function nn(n){let e={};for(let t=0;t<n.length;t++){let i=os(n[t]);for(let r in i)e[r]=i[r]}return e}function v2(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Oh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}function zh(){let n=0,e=0,t=0,i=0;function r(s,a,o,u){n=s,e=o,t=-3*s+3*a-2*o-u,i=2*s-2*a+o+u}return{initCatmullRom:function(s,a,o,u,l){r(a,o,l*(o-s),l*(u-a))},initNonuniformCatmullRom:function(s,a,o,u,l,c,h){let f=(a-s)/l-(o-s)/(l+c)+(o-a)/c,p=(o-a)/c-(u-a)/(c+h)+(u-o)/h;f*=c,p*=c,r(a,o,f,p)},calc:function(s){let a=s*s,o=a*s;return n+e*s+t*a+i*o}}}function S2(n,e){let t=1-n;return t*t*t*e}function T2(n,e){let t=1-n;return 3*t*t*n*e}function A2(n,e){return 3*(1-n)*n*n*e}function E2(n,e){return n*n*n*e}function hh(n,e,t,i,r){return S2(n,e)+T2(n,t)+A2(n,i)+E2(n,r)}function bl(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function C2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Gh(n,e,t,i){let r=U2(i);switch(t){case Rh:return n*e;case kh:return n*e/r.components*r.byteLength;case ic:return n*e/r.components*r.byteLength;case Ph:return n*e*2/r.components*r.byteLength;case rc:return n*e*2/r.components*r.byteLength;case Lh:return n*e*3/r.components*r.byteLength;case $n:return n*e*4/r.components*r.byteLength;case sc:return n*e*4/r.components*r.byteLength;case no:case io:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ro:case so:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case oc:case cc:return Math.max(n,16)*Math.max(e,8)/4;case ac:case lc:return Math.max(n,8)*Math.max(e,8)/2;case uc:case hc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case mc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case gc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case vc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case yc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case bc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case xc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case _c:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case wc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Sc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Tc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ec:case Cc:case Rc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Lc:case kc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Pc:case Ic:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function U2(n){switch(n){case Ei:case Th:return{byteLength:1,components:1};case ea:case Ah:case ta:return{byteLength:2,components:1};case tc:case nc:return{byteLength:2,components:4};case Sr:case ec:case Ci:return{byteLength:4,components:1};case Eh:case Ch:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}var lp,yh,cp,bh,up,Ti,Ji,hn,pt,di,es,xh,_h,Mh,hp,br,fp,dp,pp,mp,gp,vp,yp,bp,_l,Ml,xp,_p,Mp,wp,Sp,Tp,Ap,Ep,Cp,Wl,Xl,ql,ts,Zl,Ql,Yl,$l,wh,Rp,Lp,tr,kp,Pp,Ip,Dp,Fp,Np,Up,Sh,ss,as,jl,Jl,eo,wl,yr,Sl,Qn,Bp,to,ui,Kl,Ai,Ei,Th,Ah,ea,ec,Sr,Ci,ta,tc,nc,na,Eh,Ch,Rh,Lh,$n,Xs,ia,kh,ic,Ph,rc,sc,no,io,ro,so,ac,oc,lc,cc,uc,hc,fc,dc,pc,mc,gc,vc,yc,bc,xc,_c,Mc,wc,Sc,Tc,Ac,Ec,Cc,Rc,Lc,kc,Pc,Ic,Ba,Tl,xl,fh,dh,ph,Op,zp,Ih,Hp,nr,In,ns,Oa,dt,Kr,mh,Vp,Gp,Wp,Dh,Xp,qp,Zp,Qp,gh,Fh,ci,za,Ki,en,Wd,Na,qs,Uh,lt,er,G,Hu,Xd,Je,Vu,qd,Zd,Qd,ot,ks,Al,r2,Qs,s2,Wu,Dn,At,El,Yn,Va,Cl,xr,qi,ai,tl,Ps,Is,Ds,hr,fr,Yr,Pa,nl,il,$r,a2,Ia,qu,Ys,Zi,Zu,rl,dr,Qu,sl,Yu,Rl,kt,Fs,oi,o2,l2,pr,al,kn,Yd,$d,hi,Ga,c2,jd,Ns,Qi,ol,Da,u2,h2,Jd,Kd,ep,tp,f2,Us,$u,Wt,li,Yi,ju,$i,Bs,Os,np,Ju,Ku,eh,th,nh,ih,vr,jp,mr,ll,be,tn,d2,_r,fi,Ft,cl,p2,Ut,Wa,Xa,it,m2,Zn,sh,zs,Pn,Fa,Gt,Et,ip,jr,ul,rp,hl,fl,dl,ah,pl,sp,ml,at,$s,Jp,y2,b2,un,qa,gr,ap,op,Sn,Hs,Vs,Ll,Za,kl,Dt,x2,js,Qa,oh,_2,M2,Si,Jr,w2,vl,Ya,$a,ja,Ja,yl,lh,ch,uh,Bt,Js,is,Qt,Pl,Il,rs,Dl,Fl,Nl,Fn,Mr,Ul,Bl,Ol,Ka,wr,zl,Hl,Kp,Vl,Ks,Gl,Hh,R2,Vh,L2,k2,P2,I2,D2,F2,N2,vh,wt,YM,Wh=Ze(()=>{lp=0,yh=1,cp=2,bh=1,up=2,Ti=3,Ji=0,hn=1,pt=2,di=0,es=1,xh=2,_h=3,Mh=4,hp=5,br=100,fp=101,dp=102,pp=103,mp=104,gp=200,vp=201,yp=202,bp=203,_l=204,Ml=205,xp=206,_p=207,Mp=208,wp=209,Sp=210,Tp=211,Ap=212,Ep=213,Cp=214,Wl=0,Xl=1,ql=2,ts=3,Zl=4,Ql=5,Yl=6,$l=7,wh=0,Rp=1,Lp=2,tr=0,kp=1,Pp=2,Ip=3,Dp=4,Fp=5,Np=6,Up=7,Sh=300,ss=301,as=302,jl=303,Jl=304,eo=306,wl=1e3,yr=1001,Sl=1002,Qn=1003,Bp=1004,to=1005,ui=1006,Kl=1007,Ai=1008,Ei=1009,Th=1010,Ah=1011,ea=1012,ec=1013,Sr=1014,Ci=1015,ta=1016,tc=1017,nc=1018,na=1020,Eh=35902,Ch=35899,Rh=1021,Lh=1022,$n=1023,Xs=1026,ia=1027,kh=1028,ic=1029,Ph=1030,rc=1031,sc=1033,no=33776,io=33777,ro=33778,so=33779,ac=35840,oc=35841,lc=35842,cc=35843,uc=36196,hc=37492,fc=37496,dc=37808,pc=37809,mc=37810,gc=37811,vc=37812,yc=37813,bc=37814,xc=37815,_c=37816,Mc=37817,wc=37818,Sc=37819,Tc=37820,Ac=37821,Ec=36492,Cc=36494,Rc=36495,Lc=36283,kc=36284,Pc=36285,Ic=36286,Ba=2300,Tl=2301,xl=2302,fh=2400,dh=2401,ph=2402,Op=3200,zp=3201,Ih=0,Hp=1,nr="",In="srgb",ns="srgb-linear",Oa="linear",dt="srgb",Kr=7680,mh=519,Vp=512,Gp=513,Wp=514,Dh=515,Xp=516,qp=517,Zp=518,Qp=519,gh=35044,Fh="300 es",ci=2e3,za=2001,Ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wd=1234567,Na=Math.PI/180,qs=180/Math.PI;Uh={DEG2RAD:Na,RAD2DEG:qs,generateUUID:ra,clamp:tt,euclideanModulo:Nh,mapLinear:Hg,inverseLerp:Vg,lerp:Ua,damp:Gg,pingpong:Wg,smoothstep:Xg,smootherstep:qg,randInt:Zg,randFloat:Qg,randFloatSpread:Yg,seededRandom:$g,degToRad:jg,radToDeg:Jg,isPowerOfTwo:Kg,ceilPowerOfTwo:e2,floorPowerOfTwo:t2,setQuaternionFromProperEuler:n2,normalize:cn,denormalize:Gs},lt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},er=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let u=i[r+0],l=i[r+1],c=i[r+2],h=i[r+3],f=s[a+0],p=s[a+1],g=s[a+2],y=s[a+3];if(o===0){e[t+0]=u,e[t+1]=l,e[t+2]=c,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=y;return}if(h!==y||u!==f||l!==p||c!==g){let m=1-o,d=u*f+l*p+c*g+h*y,T=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){let b=Math.sqrt(_),M=Math.atan2(b,d*T);m=Math.sin(m*M)/b,o=Math.sin(o*M)/b}let v=o*T;if(u=u*m+f*v,l=l*m+p*v,c=c*m+g*v,h=h*m+y*v,m===1-o){let b=1/Math.sqrt(u*u+l*l+c*c+h*h);u*=b,l*=b,c*=b,h*=b}}e[t]=u,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],u=i[r+1],l=i[r+2],c=i[r+3],h=s[a],f=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+c*h+u*p-l*f,e[t+1]=u*g+c*f+l*h-o*p,e[t+2]=l*g+c*p+o*f-u*h,e[t+3]=c*g-o*h-u*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,u=Math.sin,l=o(i/2),c=o(r/2),h=o(s/2),f=u(i/2),p=u(r/2),g=u(s/2);switch(a){case"XYZ":this._x=f*c*h+l*p*g,this._y=l*p*h-f*c*g,this._z=l*c*g+f*p*h,this._w=l*c*h-f*p*g;break;case"YXZ":this._x=f*c*h+l*p*g,this._y=l*p*h-f*c*g,this._z=l*c*g-f*p*h,this._w=l*c*h+f*p*g;break;case"ZXY":this._x=f*c*h-l*p*g,this._y=l*p*h+f*c*g,this._z=l*c*g+f*p*h,this._w=l*c*h-f*p*g;break;case"ZYX":this._x=f*c*h-l*p*g,this._y=l*p*h+f*c*g,this._z=l*c*g-f*p*h,this._w=l*c*h+f*p*g;break;case"YZX":this._x=f*c*h+l*p*g,this._y=l*p*h+f*c*g,this._z=l*c*g-f*p*h,this._w=l*c*h-f*p*g;break;case"XZY":this._x=f*c*h-l*p*g,this._y=l*p*h-f*c*g,this._z=l*c*g+f*p*h,this._w=l*c*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],u=t[9],l=t[2],c=t[6],h=t[10],f=i+o+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(c-u)*p,this._y=(s-l)*p,this._z=(a-r)*p}else if(i>o&&i>h){let p=2*Math.sqrt(1+i-o-h);this._w=(c-u)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+l)/p}else if(o>h){let p=2*Math.sqrt(1+o-i-h);this._w=(s-l)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(u+c)/p}else{let p=2*Math.sqrt(1+h-i-o);this._w=(a-r)/p,this._x=(s+l)/p,this._y=(u+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,u=t._y,l=t._z,c=t._w;return this._x=i*c+a*o+r*l-s*u,this._y=r*c+a*u+s*o-i*l,this._z=s*c+a*l+i*u-r*o,this._w=a*c-i*o-r*u-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let u=1-o*o;if(u<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(u),c=Math.atan2(l,o),h=Math.sin((1-t)*c)/l,f=Math.sin(t*c)/l;return this._w=a*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,u=e.w,l=2*(a*r-o*i),c=2*(o*t-s*r),h=2*(s*i-a*t);return this.x=t+u*l+a*h-o*c,this.y=i+u*c+o*l-s*h,this.z=r+u*h+s*c-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,u=t.z;return this.x=r*u-s*o,this.y=s*a-i*u,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Hu.copy(this).projectOnVector(e),this.sub(Hu)}reflect(e){return this.sub(Hu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hu=new G,Xd=new er,Je=class n{constructor(e,t,i,r,s,a,o,u,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,u,l)}set(e,t,i,r,s,a,o,u,l){let c=this.elements;return c[0]=e,c[1]=r,c[2]=o,c[3]=t,c[4]=s,c[5]=u,c[6]=i,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],u=i[6],l=i[1],c=i[4],h=i[7],f=i[2],p=i[5],g=i[8],y=r[0],m=r[3],d=r[6],T=r[1],_=r[4],v=r[7],b=r[2],M=r[5],S=r[8];return s[0]=a*y+o*T+u*b,s[3]=a*m+o*_+u*M,s[6]=a*d+o*v+u*S,s[1]=l*y+c*T+h*b,s[4]=l*m+c*_+h*M,s[7]=l*d+c*v+h*S,s[2]=f*y+p*T+g*b,s[5]=f*m+p*_+g*M,s[8]=f*d+p*v+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],u=e[6],l=e[7],c=e[8];return t*a*c-t*o*l-i*s*c+i*o*u+r*s*l-r*a*u}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],u=e[6],l=e[7],c=e[8],h=c*a-o*l,f=o*u-c*s,p=l*s-a*u,g=t*h+i*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=h*y,e[1]=(r*l-c*i)*y,e[2]=(o*i-r*a)*y,e[3]=f*y,e[4]=(c*t-r*u)*y,e[5]=(r*s-o*t)*y,e[6]=p*y,e[7]=(i*u-l*t)*y,e[8]=(a*t-i*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let u=Math.cos(s),l=Math.sin(s);return this.set(i*u,i*l,-i*(u*a+l*o)+a+e,-r*l,r*u,-r*(-l*a+u*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Vu.makeScale(e,t)),this}rotate(e){return this.premultiply(Vu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Vu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Vu=new Je;qd={};Zd=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qd=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ot=i2();Al=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ks===void 0&&(ks=Ha("canvas")),ks.width=e.width,ks.height=e.height;let r=ks.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ks}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ha("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ji(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ji(t[i]/255)*255):t[i]=ji(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},r2=0,Qs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:r2++}),this.uuid=ra(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Gu(r[a].image)):s.push(Gu(r[a]))}else s=Gu(r);i.url=s}return t||(e.images[this.uuid]=i),i}};s2=0,Wu=new G,Dn=class n extends Ki{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=yr,r=yr,s=ui,a=Ai,o=$n,u=Ei,l=n.DEFAULT_ANISOTROPY,c=nr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:s2++}),this.uuid=ra(),this.name="",this.source=new Qs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=u,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Wu).x}get height(){return this.source.getSize(Wu).y}get depth(){return this.source.getSize(Wu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wl:e.x=e.x-Math.floor(e.x);break;case yr:e.x=e.x<0?0:1;break;case Sl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wl:e.y=e.y-Math.floor(e.y);break;case yr:e.y=e.y<0?0:1;break;case Sl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=Sh;Dn.DEFAULT_ANISOTROPY=1;At=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,u=e.elements,l=u[0],c=u[4],h=u[8],f=u[1],p=u[5],g=u[9],y=u[2],m=u[6],d=u[10];if(Math.abs(c-f)<.01&&Math.abs(h-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+f)<.1&&Math.abs(h+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,v=(p+1)/2,b=(d+1)/2,M=(c+f)/4,S=(h+y)/4,E=(g+m)/4;return _>v&&_>b?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=M/i,s=S/i):v>b?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=M/r,s=E/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=S/s,r=E/s),this.set(i,r,s,t),this}let T=Math.sqrt((m-g)*(m-g)+(h-y)*(h-y)+(f-c)*(f-c));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(h-y)/T,this.z=(f-c)/T,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},El=class extends Ki{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new Dn(r);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:ui,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Qs(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends El{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Va=class extends Dn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Cl=class extends Dn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xr=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ai):ai.fromBufferAttribute(s,a),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),tl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),tl.copy(i.boundingBox)),tl.applyMatrix4(e.matrixWorld),this.union(tl)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pa),nl.subVectors(this.max,Pa),Ps.subVectors(e.a,Pa),Is.subVectors(e.b,Pa),Ds.subVectors(e.c,Pa),hr.subVectors(Is,Ps),fr.subVectors(Ds,Is),Yr.subVectors(Ps,Ds);let t=[0,-hr.z,hr.y,0,-fr.z,fr.y,0,-Yr.z,Yr.y,hr.z,0,-hr.x,fr.z,0,-fr.x,Yr.z,0,-Yr.x,-hr.y,hr.x,0,-fr.y,fr.x,0,-Yr.y,Yr.x,0];return!Xu(t,Ps,Is,Ds,nl)||(t=[1,0,0,0,1,0,0,0,1],!Xu(t,Ps,Is,Ds,nl))?!1:(il.crossVectors(hr,fr),t=[il.x,il.y,il.z],Xu(t,Ps,Is,Ds,nl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qi=[new G,new G,new G,new G,new G,new G,new G,new G],ai=new G,tl=new xr,Ps=new G,Is=new G,Ds=new G,hr=new G,fr=new G,Yr=new G,Pa=new G,nl=new G,il=new G,$r=new G;a2=new xr,Ia=new G,qu=new G,Ys=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):a2.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ia.subVectors(e,this.center);let t=Ia.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ia,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ia.copy(e.center).add(qu)),this.expandByPoint(Ia.copy(e.center).sub(qu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Zi=new G,Zu=new G,rl=new G,dr=new G,Qu=new G,sl=new G,Yu=new G,Rl=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Zu.copy(e).add(t).multiplyScalar(.5),rl.copy(t).sub(e).normalize(),dr.copy(this.origin).sub(Zu);let s=e.distanceTo(t)*.5,a=-this.direction.dot(rl),o=dr.dot(this.direction),u=-dr.dot(rl),l=dr.lengthSq(),c=Math.abs(1-a*a),h,f,p,g;if(c>0)if(h=a*u-o,f=a*o-u,g=s*c,h>=0)if(f>=-g)if(f<=g){let y=1/c;h*=y,f*=y,p=h*(h+a*f+2*o)+f*(a*h+f+2*u)+l}else f=s,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*u)+l;else f=-s,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*u)+l;else f<=-g?(h=Math.max(0,-(-a*s+o)),f=h>0?-s:Math.min(Math.max(-s,-u),s),p=-h*h+f*(f+2*u)+l):f<=g?(h=0,f=Math.min(Math.max(-s,-u),s),p=f*(f+2*u)+l):(h=Math.max(0,-(a*s+o)),f=h>0?s:Math.min(Math.max(-s,-u),s),p=-h*h+f*(f+2*u)+l);else f=a>0?-s:s,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*u)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Zu).addScaledVector(rl,f),p}intersectSphere(e,t){Zi.subVectors(e.center,this.origin);let i=Zi.dot(this.direction),r=Zi.dot(Zi)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,u=i+a;return u<0?null:o<0?this.at(u,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,u,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),c>=0?(s=(e.min.y-f.y)*c,a=(e.max.y-f.y)*c):(s=(e.max.y-f.y)*c,a=(e.min.y-f.y)*c),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-f.z)*h,u=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,u=(e.min.z-f.z)*h),i>u||o>r)||((o>i||i!==i)&&(i=o),(u<r||r!==r)&&(r=u),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,i,r,s){Qu.subVectors(t,e),sl.subVectors(i,e),Yu.crossVectors(Qu,sl);let a=this.direction.dot(Yu),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;dr.subVectors(this.origin,e);let u=o*this.direction.dot(sl.crossVectors(dr,sl));if(u<0)return null;let l=o*this.direction.dot(Qu.cross(dr));if(l<0||u+l>a)return null;let c=-o*dr.dot(Yu);return c<0?null:this.at(c/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kt=class n{constructor(e,t,i,r,s,a,o,u,l,c,h,f,p,g,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,u,l,c,h,f,p,g,y,m)}set(e,t,i,r,s,a,o,u,l,c,h,f,p,g,y,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=u,d[2]=l,d[6]=c,d[10]=h,d[14]=f,d[3]=p,d[7]=g,d[11]=y,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Fs.setFromMatrixColumn(e,0).length(),s=1/Fs.setFromMatrixColumn(e,1).length(),a=1/Fs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),u=Math.cos(r),l=Math.sin(r),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=a*c,p=a*h,g=o*c,y=o*h;t[0]=u*c,t[4]=-u*h,t[8]=l,t[1]=p+g*l,t[5]=f-y*l,t[9]=-o*u,t[2]=y-f*l,t[6]=g+p*l,t[10]=a*u}else if(e.order==="YXZ"){let f=u*c,p=u*h,g=l*c,y=l*h;t[0]=f+y*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*h,t[5]=a*c,t[9]=-o,t[2]=p*o-g,t[6]=y+f*o,t[10]=a*u}else if(e.order==="ZXY"){let f=u*c,p=u*h,g=l*c,y=l*h;t[0]=f-y*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*c,t[9]=y-f*o,t[2]=-a*l,t[6]=o,t[10]=a*u}else if(e.order==="ZYX"){let f=a*c,p=a*h,g=o*c,y=o*h;t[0]=u*c,t[4]=g*l-p,t[8]=f*l+y,t[1]=u*h,t[5]=y*l+f,t[9]=p*l-g,t[2]=-l,t[6]=o*u,t[10]=a*u}else if(e.order==="YZX"){let f=a*u,p=a*l,g=o*u,y=o*l;t[0]=u*c,t[4]=y-f*h,t[8]=g*h+p,t[1]=h,t[5]=a*c,t[9]=-o*c,t[2]=-l*c,t[6]=p*h+g,t[10]=f-y*h}else if(e.order==="XZY"){let f=a*u,p=a*l,g=o*u,y=o*l;t[0]=u*c,t[4]=-h,t[8]=l*c,t[1]=f*h+y,t[5]=a*c,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*c,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(o2,e,l2)}lookAt(e,t,i){let r=this.elements;return kn.subVectors(e,t),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),pr.crossVectors(i,kn),pr.lengthSq()===0&&(Math.abs(i.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),pr.crossVectors(i,kn)),pr.normalize(),al.crossVectors(kn,pr),r[0]=pr.x,r[4]=al.x,r[8]=kn.x,r[1]=pr.y,r[5]=al.y,r[9]=kn.y,r[2]=pr.z,r[6]=al.z,r[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],u=i[8],l=i[12],c=i[1],h=i[5],f=i[9],p=i[13],g=i[2],y=i[6],m=i[10],d=i[14],T=i[3],_=i[7],v=i[11],b=i[15],M=r[0],S=r[4],E=r[8],x=r[12],w=r[1],A=r[5],C=r[9],k=r[13],B=r[2],O=r[6],I=r[10],P=r[14],N=r[3],H=r[7],V=r[11],U=r[15];return s[0]=a*M+o*w+u*B+l*N,s[4]=a*S+o*A+u*O+l*H,s[8]=a*E+o*C+u*I+l*V,s[12]=a*x+o*k+u*P+l*U,s[1]=c*M+h*w+f*B+p*N,s[5]=c*S+h*A+f*O+p*H,s[9]=c*E+h*C+f*I+p*V,s[13]=c*x+h*k+f*P+p*U,s[2]=g*M+y*w+m*B+d*N,s[6]=g*S+y*A+m*O+d*H,s[10]=g*E+y*C+m*I+d*V,s[14]=g*x+y*k+m*P+d*U,s[3]=T*M+_*w+v*B+b*N,s[7]=T*S+_*A+v*O+b*H,s[11]=T*E+_*C+v*I+b*V,s[15]=T*x+_*k+v*P+b*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],u=e[9],l=e[13],c=e[2],h=e[6],f=e[10],p=e[14],g=e[3],y=e[7],m=e[11],d=e[15];return g*(+s*u*h-r*l*h-s*o*f+i*l*f+r*o*p-i*u*p)+y*(+t*u*p-t*l*f+s*a*f-r*a*p+r*l*c-s*u*c)+m*(+t*l*h-t*o*p-s*a*h+i*a*p+s*o*c-i*l*c)+d*(-r*o*c-t*u*h+t*o*f+r*a*h-i*a*f+i*u*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],u=e[6],l=e[7],c=e[8],h=e[9],f=e[10],p=e[11],g=e[12],y=e[13],m=e[14],d=e[15],T=h*m*l-y*f*l+y*u*p-o*m*p-h*u*d+o*f*d,_=g*f*l-c*m*l-g*u*p+a*m*p+c*u*d-a*f*d,v=c*y*l-g*h*l+g*o*p-a*y*p-c*o*d+a*h*d,b=g*h*u-c*y*u-g*o*f+a*y*f+c*o*m-a*h*m,M=t*T+i*_+r*v+s*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/M;return e[0]=T*S,e[1]=(y*f*s-h*m*s-y*r*p+i*m*p+h*r*d-i*f*d)*S,e[2]=(o*m*s-y*u*s+y*r*l-i*m*l-o*r*d+i*u*d)*S,e[3]=(h*u*s-o*f*s-h*r*l+i*f*l+o*r*p-i*u*p)*S,e[4]=_*S,e[5]=(c*m*s-g*f*s+g*r*p-t*m*p-c*r*d+t*f*d)*S,e[6]=(g*u*s-a*m*s-g*r*l+t*m*l+a*r*d-t*u*d)*S,e[7]=(a*f*s-c*u*s+c*r*l-t*f*l-a*r*p+t*u*p)*S,e[8]=v*S,e[9]=(g*h*s-c*y*s-g*i*p+t*y*p+c*i*d-t*h*d)*S,e[10]=(a*y*s-g*o*s+g*i*l-t*y*l-a*i*d+t*o*d)*S,e[11]=(c*o*s-a*h*s-c*i*l+t*h*l+a*i*p-t*o*p)*S,e[12]=b*S,e[13]=(c*y*r-g*h*r+g*i*f-t*y*f-c*i*m+t*h*m)*S,e[14]=(g*o*r-a*y*r-g*i*u+t*y*u+a*i*m-t*o*m)*S,e[15]=(a*h*r-c*o*r+c*i*u-t*h*u-a*i*f+t*o*f)*S,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,u=e.z,l=s*a,c=s*o;return this.set(l*a+i,l*o-r*u,l*u+r*o,0,l*o+r*u,c*o+i,c*u-r*a,0,l*u-r*o,c*u+r*a,s*u*u+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,u=t._w,l=s+s,c=a+a,h=o+o,f=s*l,p=s*c,g=s*h,y=a*c,m=a*h,d=o*h,T=u*l,_=u*c,v=u*h,b=i.x,M=i.y,S=i.z;return r[0]=(1-(y+d))*b,r[1]=(p+v)*b,r[2]=(g-_)*b,r[3]=0,r[4]=(p-v)*M,r[5]=(1-(f+d))*M,r[6]=(m+T)*M,r[7]=0,r[8]=(g+_)*S,r[9]=(m-T)*S,r[10]=(1-(f+y))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Fs.set(r[0],r[1],r[2]).length(),a=Fs.set(r[4],r[5],r[6]).length(),o=Fs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],oi.copy(this);let l=1/s,c=1/a,h=1/o;return oi.elements[0]*=l,oi.elements[1]*=l,oi.elements[2]*=l,oi.elements[4]*=c,oi.elements[5]*=c,oi.elements[6]*=c,oi.elements[8]*=h,oi.elements[9]*=h,oi.elements[10]*=h,t.setFromRotationMatrix(oi),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=ci,u=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),p=(i+r)/(i-r),g,y;if(u)g=s/(a-s),y=a*s/(a-s);else if(o===ci)g=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(o===za)g=-a/(a-s),y=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=ci,u=!1){let l=this.elements,c=2/(t-e),h=2/(i-r),f=-(t+e)/(t-e),p=-(i+r)/(i-r),g,y;if(u)g=1/(a-s),y=a/(a-s);else if(o===ci)g=-2/(a-s),y=-(a+s)/(a-s);else if(o===za)g=-1/(a-s),y=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Fs=new G,oi=new kt,o2=new G(0,0,0),l2=new G(1,1,1),pr=new G,al=new G,kn=new G,Yd=new kt,$d=new er,hi=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],u=r[1],l=r[5],c=r[9],h=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(u,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(tt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(u,s));break;case"ZYX":this._y=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(u,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Yd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $d.setFromEuler(this),this.setFromQuaternion($d,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hi.DEFAULT_ORDER="XYZ";Ga=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},c2=0,jd=new G,Ns=new er,Qi=new kt,ol=new G,Da=new G,u2=new G,h2=new er,Jd=new G(1,0,0),Kd=new G(0,1,0),ep=new G(0,0,1),tp={type:"added"},f2={type:"removed"},Us={type:"childadded",child:null},$u={type:"childremoved",child:null},Wt=class n extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:c2++}),this.uuid=ra(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new G,t=new hi,i=new er,r=new G(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new kt},normalMatrix:{value:new Je}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.premultiply(Ns),this}rotateX(e){return this.rotateOnAxis(Jd,e)}rotateY(e){return this.rotateOnAxis(Kd,e)}rotateZ(e){return this.rotateOnAxis(ep,e)}translateOnAxis(e,t){return jd.copy(e).applyQuaternion(this.quaternion),this.position.add(jd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jd,e)}translateY(e){return this.translateOnAxis(Kd,e)}translateZ(e){return this.translateOnAxis(ep,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ol.copy(e):ol.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(Da,ol,this.up):Qi.lookAt(ol,Da,this.up),this.quaternion.setFromRotationMatrix(Qi),r&&(Qi.extractRotation(r.matrixWorld),Ns.setFromRotationMatrix(Qi),this.quaternion.premultiply(Ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tp),Us.child=e,this.dispatchEvent(Us),Us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(f2),$u.child=e,this.dispatchEvent($u),$u.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tp),Us.child=e,this.dispatchEvent(Us),Us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,e,u2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,h2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,u){return o[u.uuid]===void 0&&(o[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let u=o.shapes;if(Array.isArray(u))for(let l=0,c=u.length;l<c;l++){let h=u[l];s(e.shapes,h)}else s(e.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let u=0,l=this.material.length;u<l;u++)o.push(s(e.materials,this.material[u]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let u=this.animations[o];r.animations.push(s(e.animations,u))}}if(t){let o=a(e.geometries),u=a(e.materials),l=a(e.textures),c=a(e.images),h=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),u.length>0&&(i.materials=u),l.length>0&&(i.textures=l),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){let u=[];for(let l in o){let c=o[l];delete c.metadata,u.push(c)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Wt.DEFAULT_UP=new G(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;li=new G,Yi=new G,ju=new G,$i=new G,Bs=new G,Os=new G,np=new G,Ju=new G,Ku=new G,eh=new G,th=new At,nh=new At,ih=new At,vr=class n{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),li.subVectors(e,t),r.cross(li);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){li.subVectors(r,t),Yi.subVectors(i,t),ju.subVectors(e,t);let a=li.dot(li),o=li.dot(Yi),u=li.dot(ju),l=Yi.dot(Yi),c=Yi.dot(ju),h=a*l-o*o;if(h===0)return s.set(0,0,0),null;let f=1/h,p=(l*u-o*c)*f,g=(a*c-o*u)*f;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,i,r,s,a,o,u){return this.getBarycoord(e,t,i,r,$i)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(s,$i.x),u.addScaledVector(a,$i.y),u.addScaledVector(o,$i.z),u)}static getInterpolatedAttribute(e,t,i,r,s,a){return th.setScalar(0),nh.setScalar(0),ih.setScalar(0),th.fromBufferAttribute(e,t),nh.fromBufferAttribute(e,i),ih.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(th,s.x),a.addScaledVector(nh,s.y),a.addScaledVector(ih,s.z),a}static isFrontFacing(e,t,i,r){return li.subVectors(i,t),Yi.subVectors(e,t),li.cross(Yi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),li.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;Bs.subVectors(r,i),Os.subVectors(s,i),Ju.subVectors(e,i);let u=Bs.dot(Ju),l=Os.dot(Ju);if(u<=0&&l<=0)return t.copy(i);Ku.subVectors(e,r);let c=Bs.dot(Ku),h=Os.dot(Ku);if(c>=0&&h<=c)return t.copy(r);let f=u*h-c*l;if(f<=0&&u>=0&&c<=0)return a=u/(u-c),t.copy(i).addScaledVector(Bs,a);eh.subVectors(e,s);let p=Bs.dot(eh),g=Os.dot(eh);if(g>=0&&p<=g)return t.copy(s);let y=p*l-u*g;if(y<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(Os,o);let m=c*g-p*h;if(m<=0&&h-c>=0&&p-g>=0)return np.subVectors(s,r),o=(h-c)/(h-c+(p-g)),t.copy(r).addScaledVector(np,o);let d=1/(m+y+f);return a=y*d,o=f*d,t.copy(i).addScaledVector(Bs,a).addScaledVector(Os,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},jp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mr={h:0,s:0,l:0},ll={h:0,s:0,l:0};be=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=In){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ot.workingColorSpace){if(e=Nh(e,1),t=tt(t,0,1),i=tt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=rh(a,s,e+1/3),this.g=rh(a,s,e),this.b=rh(a,s,e-1/3)}return ot.colorSpaceToWorking(this,r),this}setStyle(e,t=In){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=In){let i=jp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=Ws(e.r),this.g=Ws(e.g),this.b=Ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=In){return ot.workingToColorSpace(tn.copy(this),e),Math.round(tt(tn.r*255,0,255))*65536+Math.round(tt(tn.g*255,0,255))*256+Math.round(tt(tn.b*255,0,255))}getHexString(e=In){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(tn.copy(this),t);let i=tn.r,r=tn.g,s=tn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),u,l,c=(o+a)/2;if(o===a)u=0,l=0;else{let h=a-o;switch(l=c<=.5?h/(a+o):h/(2-a-o),a){case i:u=(r-s)/h+(r<s?6:0);break;case r:u=(s-i)/h+2;break;case s:u=(i-r)/h+4;break}u/=6}return e.h=u,e.s=l,e.l=c,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=In){ot.workingToColorSpace(tn.copy(this),e);let t=tn.r,i=tn.g,r=tn.b;return e!==In?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(mr),this.setHSL(mr.h+e,mr.s+t,mr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(mr),e.getHSL(ll);let i=Ua(mr.h,ll.h,t),r=Ua(mr.s,ll.s,t),s=Ua(mr.l,ll.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new be;be.NAMES=jp;d2=0,_r=class extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:d2++}),this.uuid=ra(),this.name="",this.type="Material",this.blending=es,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_l,this.blendDst=Ml,this.blendEquation=br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kr,this.stencilZFail=Kr,this.stencilZPass=Kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==es&&(i.blending=this.blending),this.side!==Ji&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==_l&&(i.blendSrc=this.blendSrc),this.blendDst!==Ml&&(i.blendDst=this.blendDst),this.blendEquation!==br&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ts&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Kr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Kr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Kr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let u=s[o];delete u.metadata,a.push(u)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},fi=class extends _r{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ft=new G,cl=new lt,p2=0,Ut=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:p2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=gh,this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)cl.fromBufferAttribute(this,t),cl.applyMatrix3(e),this.setXY(t,cl.x,cl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Gs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=cn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gs(t,this.array)),t}setX(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gs(t,this.array)),t}setY(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gs(t,this.array)),t}setW(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),i=cn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),i=cn(i,this.array),r=cn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),i=cn(i,this.array),r=cn(r,this.array),s=cn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gh&&(e.usage=this.usage),e}},Wa=class extends Ut{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Xa=class extends Ut{constructor(e,t,i){super(new Uint32Array(e),t,i)}},it=class extends Ut{constructor(e,t,i){super(new Float32Array(e),t,i)}},m2=0,Zn=new kt,sh=new Wt,zs=new G,Pn=new xr,Fa=new xr,Gt=new G,Et=class n extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:m2++}),this.uuid=ra(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bh(e)?Xa:Wa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,i){return Zn.makeTranslation(e,t,i),this.applyMatrix4(Zn),this}scale(e,t,i){return Zn.makeScale(e,t,i),this.applyMatrix4(Zn),this}lookAt(e){return sh.lookAt(e),sh.updateMatrix(),this.applyMatrix4(sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new it(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Pn.setFromBufferAttribute(s),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ys);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let i=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Fa.setFromBufferAttribute(o),this.morphTargetsRelative?(Gt.addVectors(Pn.min,Fa.min),Pn.expandByPoint(Gt),Gt.addVectors(Pn.max,Fa.max),Pn.expandByPoint(Gt)):(Pn.expandByPoint(Fa.min),Pn.expandByPoint(Fa.max))}Pn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Gt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Gt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],u=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)Gt.fromBufferAttribute(o,l),u&&(zs.fromBufferAttribute(e,l),Gt.add(zs)),r=Math.max(r,i.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ut(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],u=[];for(let E=0;E<i.count;E++)o[E]=new G,u[E]=new G;let l=new G,c=new G,h=new G,f=new lt,p=new lt,g=new lt,y=new G,m=new G;function d(E,x,w){l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,x),h.fromBufferAttribute(i,w),f.fromBufferAttribute(s,E),p.fromBufferAttribute(s,x),g.fromBufferAttribute(s,w),c.sub(l),h.sub(l),p.sub(f),g.sub(f);let A=1/(p.x*g.y-g.x*p.y);isFinite(A)&&(y.copy(c).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(A),m.copy(h).multiplyScalar(p.x).addScaledVector(c,-g.x).multiplyScalar(A),o[E].add(y),o[x].add(y),o[w].add(y),u[E].add(m),u[x].add(m),u[w].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let E=0,x=T.length;E<x;++E){let w=T[E],A=w.start,C=w.count;for(let k=A,B=A+C;k<B;k+=3)d(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let _=new G,v=new G,b=new G,M=new G;function S(E){b.fromBufferAttribute(r,E),M.copy(b);let x=o[E];_.copy(x),_.sub(b.multiplyScalar(b.dot(x))).normalize(),v.crossVectors(M,x);let A=v.dot(u[E])<0?-1:1;a.setXYZW(E,_.x,_.y,_.z,A)}for(let E=0,x=T.length;E<x;++E){let w=T[E],A=w.start,C=w.count;for(let k=A,B=A+C;k<B;k+=3)S(e.getX(k+0)),S(e.getX(k+1)),S(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let r=new G,s=new G,a=new G,o=new G,u=new G,l=new G,c=new G,h=new G;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),c.subVectors(a,s),h.subVectors(r,s),c.cross(h),o.fromBufferAttribute(i,g),u.fromBufferAttribute(i,y),l.fromBufferAttribute(i,m),o.add(c),u.add(c),l.add(c),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,u.x,u.y,u.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),c.subVectors(a,s),h.subVectors(r,s),c.cross(h),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(o,u){let l=o.array,c=o.itemSize,h=o.normalized,f=new l.constructor(u.length*c),p=0,g=0;for(let y=0,m=u.length;y<m;y++){o.isInterleavedBufferAttribute?p=u[y]*o.data.stride+o.offset:p=u[y]*c;for(let d=0;d<c;d++)f[g++]=l[p++]}return new Ut(f,c,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let u=r[o],l=e(u,i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let u=[],l=s[o];for(let c=0,h=l.length;c<h;c++){let f=l[c],p=e(f,i);u.push(p)}t.morphAttributes[o]=u}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,u=a.length;o<u;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let u=this.parameters;for(let l in u)u[l]!==void 0&&(e[l]=u[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let u in i){let l=i[u];e.data.attributes[u]=l.toJSON(e.data)}let r={},s=!1;for(let u in this.morphAttributes){let l=this.morphAttributes[u],c=[];for(let h=0,f=l.length;h<f;h++){let p=l[h];c.push(p.toJSON(e.data))}c.length>0&&(r[u]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let c=r[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let f=0,p=h.length;f<p;f++)c.push(h[f].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,c=a.length;l<c;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ip=new kt,jr=new Rl,ul=new Ys,rp=new G,hl=new G,fl=new G,dl=new G,ah=new G,pl=new G,sp=new G,ml=new G,at=class extends Wt{constructor(e=new Et,t=new fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){pl.set(0,0,0);for(let u=0,l=s.length;u<l;u++){let c=o[u],h=s[u];c!==0&&(ah.fromBufferAttribute(h,e),a?pl.addScaledVector(ah,c):pl.addScaledVector(ah.sub(t),c))}t.add(pl)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ul.copy(i.boundingSphere),ul.applyMatrix4(s),jr.copy(e.ray).recast(e.near),!(ul.containsPoint(jr.origin)===!1&&(jr.intersectSphere(ul,rp)===null||jr.origin.distanceToSquared(rp)>(e.far-e.near)**2))&&(ip.copy(s).invert(),jr.copy(e.ray).applyMatrix4(ip),!(i.boundingBox!==null&&jr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,jr)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,u=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=f.length;g<y;g++){let m=f[g],d=a[m.materialIndex],T=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=T,b=_;v<b;v+=3){let M=o.getX(v),S=o.getX(v+1),E=o.getX(v+2);r=gl(this,d,e,i,l,c,h,M,S,E),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let m=g,d=y;m<d;m+=3){let T=o.getX(m),_=o.getX(m+1),v=o.getX(m+2);r=gl(this,a,e,i,l,c,h,T,_,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(u!==void 0)if(Array.isArray(a))for(let g=0,y=f.length;g<y;g++){let m=f[g],d=a[m.materialIndex],T=Math.max(m.start,p.start),_=Math.min(u.count,Math.min(m.start+m.count,p.start+p.count));for(let v=T,b=_;v<b;v+=3){let M=v,S=v+1,E=v+2;r=gl(this,d,e,i,l,c,h,M,S,E),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),y=Math.min(u.count,p.start+p.count);for(let m=g,d=y;m<d;m+=3){let T=m,_=m+1,v=m+2;r=gl(this,a,e,i,l,c,h,T,_,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};$s=class n extends Et{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let u=[],l=[],c=[],h=[],f=0,p=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(u),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(h,2));function g(y,m,d,T,_,v,b,M,S,E,x){let w=v/S,A=b/E,C=v/2,k=b/2,B=M/2,O=S+1,I=E+1,P=0,N=0,H=new G;for(let V=0;V<I;V++){let U=V*A-k;for(let se=0;se<O;se++){let pe=se*w-C;H[y]=pe*T,H[m]=U*_,H[d]=B,l.push(H.x,H.y,H.z),H[y]=0,H[m]=0,H[d]=M>0?1:-1,c.push(H.x,H.y,H.z),h.push(se/S),h.push(1-V/E),P+=1}}for(let V=0;V<E;V++)for(let U=0;U<S;U++){let se=f+U+O*V,pe=f+U+O*(V+1),j=f+(U+1)+O*(V+1),ne=f+(U+1)+O*V;u.push(se,pe,ne),u.push(pe,j,ne),N+=6}o.addGroup(p,N,x),p+=N,f+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Jp={clone:os,merge:nn},y2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,b2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,un=class extends _r{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=y2,this.fragmentShader=b2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=v2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},qa=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gr=new G,ap=new lt,op=new lt,Sn=class extends qa{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Na*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(Na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gr.x,gr.y).multiplyScalar(-e/gr.z),gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gr.x,gr.y).multiplyScalar(-e/gr.z)}getViewSize(e,t){return this.getViewBounds(e,ap,op),t.subVectors(op,ap)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Na*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let u=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/u,t-=a.offsetY*i/l,r*=a.width/u,i*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hs=-90,Vs=1,Ll=class extends Wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Sn(Hs,Vs,e,t);r.layers=this.layers,this.add(r);let s=new Sn(Hs,Vs,e,t);s.layers=this.layers,this.add(s);let a=new Sn(Hs,Vs,e,t);a.layers=this.layers,this.add(a);let o=new Sn(Hs,Vs,e,t);o.layers=this.layers,this.add(o);let u=new Sn(Hs,Vs,e,t);u.layers=this.layers,this.add(u);let l=new Sn(Hs,Vs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,u]=t;for(let l of t)this.remove(l);if(e===ci)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===za)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,u,l,c]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,u),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),e.render(t,c),e.setRenderTarget(h,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Za=class extends Dn{constructor(e=[],t=ss,i,r,s,a,o,u,l,c){super(e,t,i,r,s,a,o,u,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},kl=class extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Za(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new $s(5,5,5),s=new un({name:"CubemapFromEquirect",uniforms:os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:di});s.uniforms.tEquirect.value=t;let a=new at(r,s),o=t.minFilter;return t.minFilter===Ai&&(t.minFilter=ui),new Ll(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},Dt=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},x2={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,u=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),d=this._getHandJoint(l,y);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=c.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(x2)))}return o!==null&&(o.visible=r!==null),u!==null&&(u.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Dt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Qa=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},oh=new G,_2=new G,M2=new Je,Si=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=oh.subVectors(i,t).cross(_2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(oh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||M2.getNormalMatrix(e),r=this.coplanarPoint(oh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Jr=new Ys,w2=new lt(.5,.5),vl=new G,Ya=class{constructor(e=new Si,t=new Si,i=new Si,r=new Si,s=new Si,a=new Si){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ci,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],u=s[2],l=s[3],c=s[4],h=s[5],f=s[6],p=s[7],g=s[8],y=s[9],m=s[10],d=s[11],T=s[12],_=s[13],v=s[14],b=s[15];if(r[0].setComponents(l-a,p-c,d-g,b-T).normalize(),r[1].setComponents(l+a,p+c,d+g,b+T).normalize(),r[2].setComponents(l+o,p+h,d+y,b+_).normalize(),r[3].setComponents(l-o,p-h,d-y,b-_).normalize(),i)r[4].setComponents(u,f,m,v).normalize(),r[5].setComponents(l-u,p-f,d-m,b-v).normalize();else if(r[4].setComponents(l-u,p-f,d-m,b-v).normalize(),t===ci)r[5].setComponents(l+u,p+f,d+m,b+v).normalize();else if(t===za)r[5].setComponents(u,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Jr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Jr)}intersectsSprite(e){Jr.center.set(0,0,0);let t=w2.distanceTo(e.center);return Jr.radius=.7071067811865476+t,Jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Jr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(vl.x=r.normal.x>0?e.max.x:e.min.x,vl.y=r.normal.y>0?e.max.y:e.min.y,vl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$a=class extends Dn{constructor(e,t,i=Sr,r,s,a,o=Qn,u=Qn,l,c=Xs,h=1){if(c!==Xs&&c!==ia)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,r,s,a,o,u,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ja=class extends Dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ja=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,a;t?a=t:a=e*i[s-1];let o=0,u=s-1,l;for(;o<=u;)if(r=Math.floor(o+(u-o)/2),l=i[r]-a,l<0)o=r+1;else if(l>0)u=r-1;else{u=r;break}if(r=u,i[r]===a)return r/(s-1);let c=i[r],f=i[r+1]-c,p=(a-c)/f;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),u=t||(a.isVector2?new lt:new G);return u.copy(o).sub(a).normalize(),u}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new G,r=[],s=[],a=[],o=new G,u=new kt;for(let p=0;p<=e;p++){let g=p/e;r[p]=this.getTangentAt(g,new G)}s[0]=new G,a[0]=new G;let l=Number.MAX_VALUE,c=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);c<=l&&(l=c,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),f<=l&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(tt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(u.makeRotationAxis(o,g))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(tt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(u.makeRotationAxis(r[g],p*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};yl=new G,lh=new zh,ch=new zh,uh=new zh,Bt=class extends Ja{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new G){let i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),u=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:u===0&&o===s-1&&(o=s-2,u=1);let l,c;this.closed||o>0?l=r[(o-1)%s]:(yl.subVectors(r[0],r[1]).add(r[0]),l=yl);let h=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?c=r[(o+2)%s]:(yl.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=yl),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),p),y=Math.pow(h.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(c),p);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),lh.initNonuniformCatmullRom(l.x,h.x,f.x,c.x,g,y,m),ch.initNonuniformCatmullRom(l.y,h.y,f.y,c.y,g,y,m),uh.initNonuniformCatmullRom(l.z,h.z,f.z,c.z,g,y,m)}else this.curveType==="catmullrom"&&(lh.initCatmullRom(l.x,h.x,f.x,c.x,this.tension),ch.initCatmullRom(l.y,h.y,f.y,c.y,this.tension),uh.initCatmullRom(l.z,h.z,f.z,c.z,this.tension));return i.set(lh.calc(u),ch.calc(u),uh.calc(u)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new G().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Js=class extends Ja{constructor(e=new G,t=new G,i=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new G){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(hh(e,r.x,s.x,a.x,o.x),hh(e,r.y,s.y,a.y,o.y),hh(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},is=class n extends Et{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),u=Math.floor(r),l=o+1,c=u+1,h=e/o,f=t/u,p=[],g=[],y=[],m=[];for(let d=0;d<c;d++){let T=d*f-a;for(let _=0;_<l;_++){let v=_*h-s;g.push(v,-T,0),y.push(0,0,1),m.push(_/o),m.push(1-d/u)}}for(let d=0;d<u;d++)for(let T=0;T<o;T++){let _=T+l*d,v=T+l*(d+1),b=T+1+l*(d+1),M=T+1+l*d;p.push(_,v,M),p.push(v,b,M)}this.setIndex(p),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(y,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Qt=class extends _r{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ih,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pl=class extends _r{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Op,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Il=class extends _r{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};rs=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let u=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===u)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Dl=class extends rs{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fh,endingEnd:fh}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],u=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dh:s=e,o=2*t-i;break;case ph:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(u===void 0)switch(this.getSettings_().endingEnd){case dh:a=e,u=2*i-t;break;case ph:a=1,u=i+r[1]-r[0];break;default:a=e-1,u=t}let l=(i-t)*.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(u-i),this._offsetPrev=s*c,this._offsetNext=a*c}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=e*o,l=u-o,c=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(i-t)/(r-t),y=g*g,m=y*g,d=-f*m+2*f*y-f*g,T=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,_=(-1-p)*m+(1.5+p)*y+.5*g,v=p*m-p*y;for(let b=0;b!==o;++b)s[b]=d*a[c+b]+T*a[l+b]+_*a[u+b]+v*a[h+b];return s}},Fl=class extends rs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=e*o,l=u-o,c=(i-t)/(r-t),h=1-c;for(let f=0;f!==o;++f)s[f]=a[l+f]*h+a[u+f]*c;return s}},Nl=class extends rs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Fn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=bl(t,this.TimeBufferType),this.values=bl(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:bl(e.times,Array),values:bl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Dl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ba:t=this.InterpolantFactoryMethodDiscrete;break;case Tl:t=this.InterpolantFactoryMethodLinear;break;case xl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ba;case this.InterpolantFactoryMethodLinear:return Tl;case this.InterpolantFactoryMethodSmooth:return xl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let u=i[o];if(typeof u=="number"&&isNaN(u)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,u),e=!1;break}if(a!==null&&a>u){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,u,a),e=!1;break}a=u}if(r!==void 0&&C2(r))for(let o=0,u=r.length;o!==u;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===xl,s=e.length-1,a=1;for(let o=1;o<s;++o){let u=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(r)u=!0;else{let h=o*i,f=h-i,p=h+i;for(let g=0;g!==i;++g){let y=t[h+g];if(y!==t[f+g]||y!==t[p+g]){u=!0;break}}}if(u){if(o!==a){e[a]=e[o];let h=o*i,f=a*i;for(let p=0;p!==i;++p)t[f+p]=t[h+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,u=a*i,l=0;l!==i;++l)t[u+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=Tl;Mr=class extends Fn{constructor(e,t,i){super(e,t,i)}};Mr.prototype.ValueTypeName="bool";Mr.prototype.ValueBufferType=Array;Mr.prototype.DefaultInterpolation=Ba;Mr.prototype.InterpolantFactoryMethodLinear=void 0;Mr.prototype.InterpolantFactoryMethodSmooth=void 0;Ul=class extends Fn{constructor(e,t,i,r){super(e,t,i,r)}};Ul.prototype.ValueTypeName="color";Bl=class extends Fn{constructor(e,t,i,r){super(e,t,i,r)}};Bl.prototype.ValueTypeName="number";Ol=class extends rs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=(i-t)/(r-t),l=e*o;for(let c=l+o;l!==c;l+=4)er.slerpFlat(s,0,a,l-o,a,l,u);return s}},Ka=class extends Fn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Ol(this.times,this.values,this.getValueSize(),e)}};Ka.prototype.ValueTypeName="quaternion";Ka.prototype.InterpolantFactoryMethodSmooth=void 0;wr=class extends Fn{constructor(e,t,i){super(e,t,i)}};wr.prototype.ValueTypeName="string";wr.prototype.ValueBufferType=Array;wr.prototype.DefaultInterpolation=Ba;wr.prototype.InterpolantFactoryMethodLinear=void 0;wr.prototype.InterpolantFactoryMethodSmooth=void 0;zl=class extends Fn{constructor(e,t,i,r){super(e,t,i,r)}};zl.prototype.ValueTypeName="vector";Hl=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,u,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(c){o++,s===!1&&r.onStart!==void 0&&r.onStart(c,a,o),s=!0},this.itemEnd=function(c){a++,r.onProgress!==void 0&&r.onProgress(c,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return u?u(c):c},this.setURLModifier=function(c){return u=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,f=l.length;h<f;h+=2){let p=l[h],g=l[h+1];if(p.global&&(p.lastIndex=0),p.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Kp=new Hl,Vl=class{constructor(e){this.manager=e!==void 0?e:Kp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Vl.DEFAULT_MATERIAL_NAME="__DEFAULT";Ks=class extends qa{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,u=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=c*this.view.offsetY,u=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gl=class extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Hh="\\[\\]\\.:\\/",R2=new RegExp("["+Hh+"]","g"),Vh="[^"+Hh+"]",L2="[^"+Hh.replace("\\.","")+"]",k2=/((?:WC+[\/:])*)/.source.replace("WC",Vh),P2=/(WCOD+)?/.source.replace("WCOD",L2),I2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vh),D2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vh),F2=new RegExp("^"+k2+P2+I2+D2+"$"),N2=["material","materials","bones","map"],vh=class{constructor(e,t,i){let r=i||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(R2,"")}static parseTrackName(e){let t=F2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);N2.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let u=i(o.children);if(u)return u}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}u=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(u=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=vh;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];YM=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function wm(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function O2(n){let e=new WeakMap;function t(o,u){let l=o.array,c=o.usage,h=l.byteLength,f=n.createBuffer();n.bindBuffer(u,f),n.bufferData(u,l,c),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,u,l){let c=u.array,h=u.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,c);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){let g=h[f],y=h[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,h[f]=y)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){let y=h[p];n.bufferSubData(l,y.start*c.BYTES_PER_ELEMENT,c,y.start,y.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let u=e.get(o);u&&(n.deleteBuffer(u.buffer),e.delete(o))}function a(o,u){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,u));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,u),l.version=o.version}}return{get:r,remove:s,update:a}}function xb(n,e,t,i,r,s,a){let o=new be(0),u=s===!0?0:1,l,c,h=null,f=0,p=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function y(_){let v=!1,b=g(_);b===null?d(o,u):b&&b.isColor&&(d(b,1),v=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(_,v){let b=g(v);b&&(b.isCubeTexture||b.mapping===eo)?(c===void 0&&(c=new at(new $s(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:os(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),ls.copy(v.backgroundRotation),ls.x*=-1,ls.y*=-1,ls.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),c.material.uniforms.envMap.value=b,c.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(bb.makeRotationFromEuler(ls)),c.material.toneMapped=ot.getTransfer(b.colorSpace)!==dt,(h!==b||f!==b.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,p=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new at(new is(2,2),new un({name:"BackgroundMaterial",uniforms:os(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ot.getTransfer(b.colorSpace)!==dt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,p=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function d(_,v){_.getRGB(Dc,Oh(n)),i.buffers.color.setClear(Dc.r,Dc.g,Dc.b,v,a)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,v=1){o.set(_),u=v,d(o,u)},getClearAlpha:function(){return u},setClearAlpha:function(_){u=_,d(o,u)},render:y,addToRenderList:m,dispose:T}}function _b(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,a=!1;function o(w,A,C,k,B){let O=!1,I=h(k,C,A);s!==I&&(s=I,l(s.object)),O=p(w,k,C,B),O&&g(w,k,C,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,v(w,A,C,k),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function u(){return n.createVertexArray()}function l(w){return n.bindVertexArray(w)}function c(w){return n.deleteVertexArray(w)}function h(w,A,C){let k=C.wireframe===!0,B=i[w.id];B===void 0&&(B={},i[w.id]=B);let O=B[A.id];O===void 0&&(O={},B[A.id]=O);let I=O[k];return I===void 0&&(I=f(u()),O[k]=I),I}function f(w){let A=[],C=[],k=[];for(let B=0;B<t;B++)A[B]=0,C[B]=0,k[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:C,attributeDivisors:k,object:w,attributes:{},index:null}}function p(w,A,C,k){let B=s.attributes,O=A.attributes,I=0,P=C.getAttributes();for(let N in P)if(P[N].location>=0){let V=B[N],U=O[N];if(U===void 0&&(N==="instanceMatrix"&&w.instanceMatrix&&(U=w.instanceMatrix),N==="instanceColor"&&w.instanceColor&&(U=w.instanceColor)),V===void 0||V.attribute!==U||U&&V.data!==U.data)return!0;I++}return s.attributesNum!==I||s.index!==k}function g(w,A,C,k){let B={},O=A.attributes,I=0,P=C.getAttributes();for(let N in P)if(P[N].location>=0){let V=O[N];V===void 0&&(N==="instanceMatrix"&&w.instanceMatrix&&(V=w.instanceMatrix),N==="instanceColor"&&w.instanceColor&&(V=w.instanceColor));let U={};U.attribute=V,V&&V.data&&(U.data=V.data),B[N]=U,I++}s.attributes=B,s.attributesNum=I,s.index=k}function y(){let w=s.newAttributes;for(let A=0,C=w.length;A<C;A++)w[A]=0}function m(w){d(w,0)}function d(w,A){let C=s.newAttributes,k=s.enabledAttributes,B=s.attributeDivisors;C[w]=1,k[w]===0&&(n.enableVertexAttribArray(w),k[w]=1),B[w]!==A&&(n.vertexAttribDivisor(w,A),B[w]=A)}function T(){let w=s.newAttributes,A=s.enabledAttributes;for(let C=0,k=A.length;C<k;C++)A[C]!==w[C]&&(n.disableVertexAttribArray(C),A[C]=0)}function _(w,A,C,k,B,O,I){I===!0?n.vertexAttribIPointer(w,A,C,B,O):n.vertexAttribPointer(w,A,C,k,B,O)}function v(w,A,C,k){y();let B=k.attributes,O=C.getAttributes(),I=A.defaultAttributeValues;for(let P in O){let N=O[P];if(N.location>=0){let H=B[P];if(H===void 0&&(P==="instanceMatrix"&&w.instanceMatrix&&(H=w.instanceMatrix),P==="instanceColor"&&w.instanceColor&&(H=w.instanceColor)),H!==void 0){let V=H.normalized,U=H.itemSize,se=e.get(H);if(se===void 0)continue;let pe=se.buffer,j=se.type,ne=se.bytesPerElement,q=j===n.INT||j===n.UNSIGNED_INT||H.gpuType===ec;if(H.isInterleavedBufferAttribute){let W=H.data,X=W.stride,me=H.offset;if(W.isInstancedInterleavedBuffer){for(let Q=0;Q<N.locationSize;Q++)d(N.location+Q,W.meshPerAttribute);w.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Q=0;Q<N.locationSize;Q++)m(N.location+Q);n.bindBuffer(n.ARRAY_BUFFER,pe);for(let Q=0;Q<N.locationSize;Q++)_(N.location+Q,U/N.locationSize,j,V,X*ne,(me+U/N.locationSize*Q)*ne,q)}else{if(H.isInstancedBufferAttribute){for(let W=0;W<N.locationSize;W++)d(N.location+W,H.meshPerAttribute);w.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let W=0;W<N.locationSize;W++)m(N.location+W);n.bindBuffer(n.ARRAY_BUFFER,pe);for(let W=0;W<N.locationSize;W++)_(N.location+W,U/N.locationSize,j,V,U*ne,U/N.locationSize*W*ne,q)}}else if(I!==void 0){let V=I[P];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(N.location,V);break;case 3:n.vertexAttrib3fv(N.location,V);break;case 4:n.vertexAttrib4fv(N.location,V);break;default:n.vertexAttrib1fv(N.location,V)}}}}T()}function b(){E();for(let w in i){let A=i[w];for(let C in A){let k=A[C];for(let B in k)c(k[B].object),delete k[B];delete A[C]}delete i[w]}}function M(w){if(i[w.id]===void 0)return;let A=i[w.id];for(let C in A){let k=A[C];for(let B in k)c(k[B].object),delete k[B];delete A[C]}delete i[w.id]}function S(w){for(let A in i){let C=i[A];if(C[w.id]===void 0)continue;let k=C[w.id];for(let B in k)c(k[B].object),delete k[B];delete C[w.id]}}function E(){x(),a=!0,s!==r&&(s=r,l(s.object))}function x(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:E,resetDefaultState:x,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfProgram:S,initAttributes:y,enableAttribute:m,disableUnusedAttributes:T}}function Mb(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let p=0;for(let g=0;g<h;g++)p+=c[g];t.update(p,i,1)}function u(l,c,h,f){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],c[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,c,0,f,0,h);let g=0;for(let y=0;y<h;y++)g+=c[y]*f[y];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=u}function wb(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(S){return!(S!==$n&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let E=S===ta&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Ei&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Ci&&!E)}function u(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",c=u(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:u,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:T,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:b,maxSamples:M}}function Sb(n){let e=this,t=null,i=0,r=!1,s=!1,a=new Si,o=new Je,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||i!==0||r;return r=f,i=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=c(h,f,0)},this.setState=function(h,f,p){let g=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,d=n.get(h);if(!r||g===null||g.length===0||s&&!m)s?c(null):l();else{let T=s?0:i,_=T*4,v=d.clippingState||null;u.value=v,v=c(g,f,_,p);for(let b=0;b!==_;++b)v[b]=t[b];d.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=T}};function l(){u.value!==t&&(u.value=t,u.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(h,f,p,g){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=u.value,g!==!0||m===null){let d=p+y*4,T=f.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<d)&&(m=new Float32Array(d));for(let _=0,v=p;_!==y;++_,v+=4)a.copy(h[_]).applyMatrix4(T,o),a.normal.toArray(m,v),m[v+3]=a.constant}u.value=m,u.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function Tb(n){let e=new WeakMap;function t(a,o){return o===jl?a.mapping=ss:o===Jl&&(a.mapping=as),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===jl||o===Jl)if(e.has(a)){let u=e.get(a).texture;return t(u,a.mapping)}else{let u=a.image;if(u&&u.height>0){let l=new kl(u.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let u=e.get(o);u!==void 0&&(e.delete(o),u.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}function Eb(n){let e=[],t=[],i=[],r=n,s=n-aa+1+em.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let u=1/o;a>n-aa?u=em[a-n+aa-1]:a===0&&(u=0),i.push(u);let l=1/(o-2),c=-l,h=1+l,f=[c,c,h,c,h,h,c,c,h,h,c,h],p=6,g=6,y=3,m=2,d=1,T=new Float32Array(y*g*p),_=new Float32Array(m*g*p),v=new Float32Array(d*g*p);for(let M=0;M<p;M++){let S=M%3*2/3-1,E=M>2?0:-1,x=[S,E,0,S+2/3,E,0,S+2/3,E+1,0,S,E,0,S+2/3,E+1,0,S,E+1,0];T.set(x,y*g*M),_.set(f,m*g*M);let w=[M,M,M,M,M,M];v.set(w,d*g*M)}let b=new Et;b.setAttribute("position",new Ut(T,y)),b.setAttribute("uv",new Ut(_,m)),b.setAttribute("faceIndex",new Ut(v,d)),e.push(b),r>aa&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function im(n,e,t){let i=new Yn(n,e,t);return i.texture.mapping=eo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Fc(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Cb(n,e,t){let i=new Float32Array(hs),r=new G(0,1,0);return new un({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:af(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function rm(){return new un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:af(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function sm(){return new un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:af(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function af(){return`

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
	`}function Rb(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let u=o.mapping,l=u===jl||u===Jl,c=u===ss||u===as;if(l||c){let h=e.get(o),f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Uc(n)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let p=o.image;return l&&p&&p.height>0||c&&p&&r(p)?(t===null&&(t=new Uc(n)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let u=0,l=6;for(let c=0;c<l;c++)o[c]!==void 0&&u++;return u===l}function s(o){let u=o.target;u.removeEventListener("dispose",s);let l=e.get(u);l!==void 0&&(e.delete(u),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Lb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Zs("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function kb(n,e,t,i){let r={},s=new WeakMap;function a(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete r[f.id];let p=s.get(f);p&&(e.remove(p),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function u(h){let f=h.attributes;for(let p in f)e.update(f[p],n.ARRAY_BUFFER)}function l(h){let f=[],p=h.index,g=h.attributes.position,y=0;if(p!==null){let T=p.array;y=p.version;for(let _=0,v=T.length;_<v;_+=3){let b=T[_+0],M=T[_+1],S=T[_+2];f.push(b,M,M,S,S,b)}}else if(g!==void 0){let T=g.array;y=g.version;for(let _=0,v=T.length/3-1;_<v;_+=3){let b=_+0,M=_+1,S=_+2;f.push(b,M,M,S,S,b)}}else return;let m=new(Bh(f)?Xa:Wa)(f,1);m.version=y;let d=s.get(h);d&&e.remove(d),s.set(h,m)}function c(h){let f=s.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&l(h)}else l(h);return s.get(h)}return{get:o,update:u,getWireframeAttribute:c}}function Pb(n,e,t){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function u(f,p){n.drawElements(i,p,s,f*a),t.update(p,i,1)}function l(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,s,f*a,g),t.update(p,i,g))}function c(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,i,1)}function h(f,p,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/a,p[d],y[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,f,0,y,0,g);let d=0;for(let T=0;T<g;T++)d+=p[T]*y[T];t.update(d,i,1)}}this.setMode=r,this.setIndex=o,this.render=u,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=h}function Ib(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Db(n,e,t){let i=new WeakMap,r=new At;function s(a,o,u){let l=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=c!==void 0?c.length:0,f=i.get(o);if(f===void 0||f.count!==h){let x=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",x)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],_=0;p===!0&&(_=1),g===!0&&(_=2),y===!0&&(_=3);let v=o.attributes.position.count*_,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*b*4*h),S=new Va(M,v,b,h);S.type=Ci,S.needsUpdate=!0;let E=_*4;for(let w=0;w<h;w++){let A=m[w],C=d[w],k=T[w],B=v*b*4*w;for(let O=0;O<A.count;O++){let I=O*E;p===!0&&(r.fromBufferAttribute(A,O),M[B+I+0]=r.x,M[B+I+1]=r.y,M[B+I+2]=r.z,M[B+I+3]=0),g===!0&&(r.fromBufferAttribute(C,O),M[B+I+4]=r.x,M[B+I+5]=r.y,M[B+I+6]=r.z,M[B+I+7]=0),y===!0&&(r.fromBufferAttribute(k,O),M[B+I+8]=r.x,M[B+I+9]=r.y,M[B+I+10]=r.z,M[B+I+11]=k.itemSize===4?r.w:1)}}f={count:h,texture:S,size:new lt(v,b)},i.set(o,f),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)u.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let y=0;y<l.length;y++)p+=l[y];let g=o.morphTargetsRelative?1:1-p;u.getUniforms().setValue(n,"morphTargetBaseInfluence",g),u.getUniforms().setValue(n,"morphTargetInfluences",l)}u.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),u.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function Fb(n,e,t,i){let r=new WeakMap;function s(u){let l=i.render.frame,c=u.geometry,h=e.get(u,c);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),u.isInstancedMesh&&(u.hasEventListener("dispose",o)===!1&&u.addEventListener("dispose",o),r.get(u)!==l&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),r.set(u,l))),u.isSkinnedMesh){let f=u.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return h}function a(){r=new WeakMap}function o(u){let l=u.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}function la(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=om[r];if(s===void 0&&(s=new Float32Array(r),om[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Ot(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Oc(n,e){let t=lm[e];t===void 0&&(t=new Int32Array(e),lm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Nb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ub(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2fv(this.addr,e),zt(t,e)}}function Bb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;n.uniform3fv(this.addr,e),zt(t,e)}}function Ob(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4fv(this.addr,e),zt(t,e)}}function zb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,i))return;hm.set(i),n.uniformMatrix2fv(this.addr,!1,hm),zt(t,i)}}function Hb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,i))return;um.set(i),n.uniformMatrix3fv(this.addr,!1,um),zt(t,i)}}function Vb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,i))return;cm.set(i),n.uniformMatrix4fv(this.addr,!1,cm),zt(t,i)}}function Gb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Wb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2iv(this.addr,e),zt(t,e)}}function Xb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3iv(this.addr,e),zt(t,e)}}function qb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4iv(this.addr,e),zt(t,e)}}function Zb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Qb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2uiv(this.addr,e),zt(t,e)}}function Yb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3uiv(this.addr,e),zt(t,e)}}function $b(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4uiv(this.addr,e),zt(t,e)}}function jb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(am.compareFunction=Dh,s=am):s=Sm,t.setTexture2D(e||s,r)}function Jb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Am,r)}function Kb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Em,r)}function ex(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Tm,r)}function tx(n){switch(n){case 5126:return Nb;case 35664:return Ub;case 35665:return Bb;case 35666:return Ob;case 35674:return zb;case 35675:return Hb;case 35676:return Vb;case 5124:case 35670:return Gb;case 35667:case 35671:return Wb;case 35668:case 35672:return Xb;case 35669:case 35673:return qb;case 5125:return Zb;case 36294:return Qb;case 36295:return Yb;case 36296:return $b;case 35678:case 36198:case 36298:case 36306:case 35682:return jb;case 35679:case 36299:case 36307:return Jb;case 35680:case 36300:case 36308:case 36293:return Kb;case 36289:case 36303:case 36311:case 36292:return ex}}function nx(n,e){n.uniform1fv(this.addr,e)}function ix(n,e){let t=la(e,this.size,2);n.uniform2fv(this.addr,t)}function rx(n,e){let t=la(e,this.size,3);n.uniform3fv(this.addr,t)}function sx(n,e){let t=la(e,this.size,4);n.uniform4fv(this.addr,t)}function ax(n,e){let t=la(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ox(n,e){let t=la(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function lx(n,e){let t=la(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function cx(n,e){n.uniform1iv(this.addr,e)}function ux(n,e){n.uniform2iv(this.addr,e)}function hx(n,e){n.uniform3iv(this.addr,e)}function fx(n,e){n.uniform4iv(this.addr,e)}function dx(n,e){n.uniform1uiv(this.addr,e)}function px(n,e){n.uniform2uiv(this.addr,e)}function mx(n,e){n.uniform3uiv(this.addr,e)}function gx(n,e){n.uniform4uiv(this.addr,e)}function vx(n,e,t){let i=this.cache,r=e.length,s=Oc(t,r);Ot(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Sm,s[a])}function yx(n,e,t){let i=this.cache,r=e.length,s=Oc(t,r);Ot(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Am,s[a])}function bx(n,e,t){let i=this.cache,r=e.length,s=Oc(t,r);Ot(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Em,s[a])}function xx(n,e,t){let i=this.cache,r=e.length,s=Oc(t,r);Ot(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Tm,s[a])}function _x(n){switch(n){case 5126:return nx;case 35664:return ix;case 35665:return rx;case 35666:return sx;case 35674:return ax;case 35675:return ox;case 35676:return lx;case 5124:case 35670:return cx;case 35667:case 35671:return ux;case 35668:case 35672:return hx;case 35669:case 35673:return fx;case 5125:return dx;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return vx;case 35679:case 36299:case 36307:return yx;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return xx}}function fm(n,e){n.seq.push(e),n.map[e.id]=e}function Mx(n,e,t){let i=n.name,r=i.length;for($h.lastIndex=0;;){let s=$h.exec(i),a=$h.lastIndex,o=s[1],u=s[2]==="]",l=s[3];if(u&&(o=o|0),l===void 0||l==="["&&a+2===r){fm(t,l===void 0?new jh(o,n,e):new Jh(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new Kh(o),fm(t,h)),t=h}}}function dm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function Tx(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function Ax(n){ot._getMatrix(pm,ot.workingColorSpace,n);let e=`mat3( ${pm.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case Oa:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function mm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Tx(n.getShaderSource(e),o)}else return s}function Ex(n,e){let t=Ax(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Cx(n,e){let t;switch(e){case kp:t="Linear";break;case Pp:t="Reinhard";break;case Ip:t="Cineon";break;case Dp:t="ACESFilmic";break;case Np:t="AgX";break;case Up:t="Neutral";break;case Fp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Rx(){ot.getLuminanceCoefficients(Nc);let n=Nc.x.toFixed(4),e=Nc.y.toFixed(4),t=Nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ao).join(`
`)}function kx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Px(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ao(n){return n!==""}function gm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function ef(n){return n.replace(Ix,Fx)}function Fx(n,e){let t=Ke[e];if(t===void 0){let i=Dx.get(e);if(i!==void 0)t=Ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ef(t)}function ym(n){return n.replace(Nx,Ux)}function Ux(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function bm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Bx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===bh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===up?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ti&&(e="SHADOWMAP_TYPE_VSM"),e}function Ox(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ss:case as:e="ENVMAP_TYPE_CUBE";break;case eo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function zx(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===as&&(e="ENVMAP_MODE_REFRACTION"),e}function Hx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case wh:e="ENVMAP_BLENDING_MULTIPLY";break;case Rp:e="ENVMAP_BLENDING_MIX";break;case Lp:e="ENVMAP_BLENDING_ADD";break}return e}function Vx(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Gx(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,u=Bx(t),l=Ox(t),c=zx(t),h=Hx(t),f=Vx(t),p=Lx(t),g=kx(s),y=r.createProgram(),m,d,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ao).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ao).join(`
`),d.length>0&&(d+=`
`)):(m=[bm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ao).join(`
`),d=[bm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==tr?"#define TONE_MAPPING":"",t.toneMapping!==tr?Ke.tonemapping_pars_fragment:"",t.toneMapping!==tr?Cx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,Ex("linearToOutputTexel",t.outputColorSpace),Rx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ao).join(`
`)),a=ef(a),a=gm(a,t),a=vm(a,t),o=ef(o),o=gm(o,t),o=vm(o,t),a=ym(a),o=ym(o),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=T+m+a,v=T+d+o,b=dm(r,r.VERTEX_SHADER,_),M=dm(r,r.FRAGMENT_SHADER,v);r.attachShader(y,b),r.attachShader(y,M),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function S(A){if(n.debug.checkShaderErrors){let C=r.getProgramInfoLog(y)||"",k=r.getShaderInfoLog(b)||"",B=r.getShaderInfoLog(M)||"",O=C.trim(),I=k.trim(),P=B.trim(),N=!0,H=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,y,b,M);else{let V=mm(r,b,"vertex"),U=mm(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+V+`
`+U)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(I===""||P==="")&&(H=!1);H&&(A.diagnostics={runnable:N,programLog:O,vertexShader:{log:I,prefix:m},fragmentShader:{log:P,prefix:d}})}r.deleteShader(b),r.deleteShader(M),E=new oa(r,y),x=Px(r,y)}let E;this.getUniforms=function(){return E===void 0&&S(this),E};let x;this.getAttributes=function(){return x===void 0&&S(this),x};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(y,wx)),w},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sx++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=b,this.fragmentShader=M,this}function Xx(n,e,t,i,r,s,a){let o=new Ga,u=new tf,l=new Set,c=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,w,A,C,k){let B=C.fog,O=k.geometry,I=x.isMeshStandardMaterial?C.environment:null,P=(x.isMeshStandardMaterial?t:e).get(x.envMap||I),N=P&&P.mapping===eo?P.image.height:null,H=g[x.type];x.precision!==null&&(p=r.getMaxPrecision(x.precision),p!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",p,"instead."));let V=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,U=V!==void 0?V.length:0,se=0;O.morphAttributes.position!==void 0&&(se=1),O.morphAttributes.normal!==void 0&&(se=2),O.morphAttributes.color!==void 0&&(se=3);let pe,j,ne,q;if(H){let $e=Ri[H];pe=$e.vertexShader,j=$e.fragmentShader}else pe=x.vertexShader,j=x.fragmentShader,u.update(x),ne=u.getVertexShaderID(x),q=u.getFragmentShaderID(x);let W=n.getRenderTarget(),X=n.state.buffers.depth.getReversed(),me=k.isInstancedMesh===!0,Q=k.isBatchedMesh===!0,ue=!!x.map,Pe=!!x.matcap,D=!!P,We=!!x.aoMap,Fe=!!x.lightMap,Oe=!!x.bumpMap,ve=!!x.normalMap,Le=!!x.displacementMap,ge=!!x.emissiveMap,Ne=!!x.metalnessMap,st=!!x.roughnessMap,ft=x.anisotropy>0,F=x.clearcoat>0,R=x.dispersion>0,K=x.iridescence>0,re=x.sheen>0,de=x.transmission>0,ce=ft&&!!x.anisotropyMap,ze=F&&!!x.clearcoatMap,_e=F&&!!x.clearcoatNormalMap,Ue=F&&!!x.clearcoatRoughnessMap,He=K&&!!x.iridescenceMap,Me=K&&!!x.iridescenceThicknessMap,Ce=re&&!!x.sheenColorMap,Y=re&&!!x.sheenRoughnessMap,ee=!!x.specularMap,te=!!x.specularColorMap,ye=!!x.specularIntensityMap,z=de&&!!x.transmissionMap,he=de&&!!x.thicknessMap,fe=!!x.gradientMap,Se=!!x.alphaMap,oe=x.alphaTest>0,ie=!!x.alphaHash,Te=!!x.extensions,Ve=tr;x.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ve=n.toneMapping);let Ge={shaderID:H,shaderType:x.type,shaderName:x.name,vertexShader:pe,fragmentShader:j,defines:x.defines,customVertexShaderID:ne,customFragmentShaderID:q,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:p,batching:Q,batchingColor:Q&&k._colorsTexture!==null,instancing:me,instancingColor:me&&k.instanceColor!==null,instancingMorph:me&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:W===null?n.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:ns,alphaToCoverage:!!x.alphaToCoverage,map:ue,matcap:Pe,envMap:D,envMapMode:D&&P.mapping,envMapCubeUVHeight:N,aoMap:We,lightMap:Fe,bumpMap:Oe,normalMap:ve,displacementMap:f&&Le,emissiveMap:ge,normalMapObjectSpace:ve&&x.normalMapType===Hp,normalMapTangentSpace:ve&&x.normalMapType===Ih,metalnessMap:Ne,roughnessMap:st,anisotropy:ft,anisotropyMap:ce,clearcoat:F,clearcoatMap:ze,clearcoatNormalMap:_e,clearcoatRoughnessMap:Ue,dispersion:R,iridescence:K,iridescenceMap:He,iridescenceThicknessMap:Me,sheen:re,sheenColorMap:Ce,sheenRoughnessMap:Y,specularMap:ee,specularColorMap:te,specularIntensityMap:ye,transmission:de,transmissionMap:z,thicknessMap:he,gradientMap:fe,opaque:x.transparent===!1&&x.blending===es&&x.alphaToCoverage===!1,alphaMap:Se,alphaTest:oe,alphaHash:ie,combine:x.combine,mapUv:ue&&y(x.map.channel),aoMapUv:We&&y(x.aoMap.channel),lightMapUv:Fe&&y(x.lightMap.channel),bumpMapUv:Oe&&y(x.bumpMap.channel),normalMapUv:ve&&y(x.normalMap.channel),displacementMapUv:Le&&y(x.displacementMap.channel),emissiveMapUv:ge&&y(x.emissiveMap.channel),metalnessMapUv:Ne&&y(x.metalnessMap.channel),roughnessMapUv:st&&y(x.roughnessMap.channel),anisotropyMapUv:ce&&y(x.anisotropyMap.channel),clearcoatMapUv:ze&&y(x.clearcoatMap.channel),clearcoatNormalMapUv:_e&&y(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&y(x.clearcoatRoughnessMap.channel),iridescenceMapUv:He&&y(x.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&y(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&y(x.sheenColorMap.channel),sheenRoughnessMapUv:Y&&y(x.sheenRoughnessMap.channel),specularMapUv:ee&&y(x.specularMap.channel),specularColorMapUv:te&&y(x.specularColorMap.channel),specularIntensityMapUv:ye&&y(x.specularIntensityMap.channel),transmissionMapUv:z&&y(x.transmissionMap.channel),thicknessMapUv:he&&y(x.thicknessMap.channel),alphaMapUv:Se&&y(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ve||ft),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!O.attributes.uv&&(ue||Se),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:X,skinning:k.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:se,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ve,decodeVideoTexture:ue&&x.map.isVideoTexture===!0&&ot.getTransfer(x.map.colorSpace)===dt,decodeVideoTextureEmissive:ge&&x.emissiveMap.isVideoTexture===!0&&ot.getTransfer(x.emissiveMap.colorSpace)===dt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===pt,flipSided:x.side===hn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Te&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&x.extensions.multiDraw===!0||Q)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function d(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let A in x.defines)w.push(A),w.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(T(w,x),_(w,x),w.push(n.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function T(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapCubeUVHeight),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.morphAttributeCount),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function _(x,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),x.push(o.mask)}function v(x){let w=g[x.type],A;if(w){let C=Ri[w];A=Jp.clone(C.uniforms)}else A=x.uniforms;return A}function b(x,w){let A;for(let C=0,k=c.length;C<k;C++){let B=c[C];if(B.cacheKey===w){A=B,++A.usedTimes;break}}return A===void 0&&(A=new Gx(n,w,x,s),c.push(A)),A}function M(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),x.destroy()}}function S(x){u.remove(x)}function E(){u.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:b,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:E}}function qx(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,u){n.get(a)[o]=u}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Zx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function xm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function _m(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h,f,p,g,y,m){let d=n[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:y,group:m},n[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=y,d.group=m),e++,d}function o(h,f,p,g,y,m){let d=a(h,f,p,g,y,m);p.transmission>0?i.push(d):p.transparent===!0?r.push(d):t.push(d)}function u(h,f,p,g,y,m){let d=a(h,f,p,g,y,m);p.transmission>0?i.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function l(h,f){t.length>1&&t.sort(h||Zx),i.length>1&&i.sort(f||xm),r.length>1&&r.sort(f||xm)}function c(){for(let h=e,f=n.length;h<f;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:u,finish:c,sort:l}}function Qx(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new _m,n.set(i,[a])):r>=s.length?(a=new _m,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Yx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new be};break;case"SpotLight":t={position:new G,direction:new G,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new be,groundColor:new be};break;case"RectAreaLight":t={color:new be,position:new G,halfWidth:new G,halfHeight:new G};break}return n[e.id]=t,t}}}function $x(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function Jx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Kx(n){let e=new Yx,t=$x(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new G);let r=new G,s=new kt,a=new kt;function o(l){let c=0,h=0,f=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let p=0,g=0,y=0,m=0,d=0,T=0,_=0,v=0,b=0,M=0,S=0;l.sort(Jx);for(let x=0,w=l.length;x<w;x++){let A=l[x],C=A.color,k=A.intensity,B=A.distance,O=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)c+=C.r*k,h+=C.g*k,f+=C.b*k;else if(A.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(A.sh.coefficients[I],k);S++}else if(A.isDirectionalLight){let I=e.get(A);if(I.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let P=A.shadow,N=t.get(A);N.shadowIntensity=P.intensity,N.shadowBias=P.bias,N.shadowNormalBias=P.normalBias,N.shadowRadius=P.radius,N.shadowMapSize=P.mapSize,i.directionalShadow[p]=N,i.directionalShadowMap[p]=O,i.directionalShadowMatrix[p]=A.shadow.matrix,T++}i.directional[p]=I,p++}else if(A.isSpotLight){let I=e.get(A);I.position.setFromMatrixPosition(A.matrixWorld),I.color.copy(C).multiplyScalar(k),I.distance=B,I.coneCos=Math.cos(A.angle),I.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),I.decay=A.decay,i.spot[y]=I;let P=A.shadow;if(A.map&&(i.spotLightMap[b]=A.map,b++,P.updateMatrices(A),A.castShadow&&M++),i.spotLightMatrix[y]=P.matrix,A.castShadow){let N=t.get(A);N.shadowIntensity=P.intensity,N.shadowBias=P.bias,N.shadowNormalBias=P.normalBias,N.shadowRadius=P.radius,N.shadowMapSize=P.mapSize,i.spotShadow[y]=N,i.spotShadowMap[y]=O,v++}y++}else if(A.isRectAreaLight){let I=e.get(A);I.color.copy(C).multiplyScalar(k),I.halfWidth.set(A.width*.5,0,0),I.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=I,m++}else if(A.isPointLight){let I=e.get(A);if(I.color.copy(A.color).multiplyScalar(A.intensity),I.distance=A.distance,I.decay=A.decay,A.castShadow){let P=A.shadow,N=t.get(A);N.shadowIntensity=P.intensity,N.shadowBias=P.bias,N.shadowNormalBias=P.normalBias,N.shadowRadius=P.radius,N.shadowMapSize=P.mapSize,N.shadowCameraNear=P.camera.near,N.shadowCameraFar=P.camera.far,i.pointShadow[g]=N,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=A.shadow.matrix,_++}i.point[g]=I,g++}else if(A.isHemisphereLight){let I=e.get(A);I.skyColor.copy(A.color).multiplyScalar(k),I.groundColor.copy(A.groundColor).multiplyScalar(k),i.hemi[d]=I,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=f;let E=i.hash;(E.directionalLength!==p||E.pointLength!==g||E.spotLength!==y||E.rectAreaLength!==m||E.hemiLength!==d||E.numDirectionalShadows!==T||E.numPointShadows!==_||E.numSpotShadows!==v||E.numSpotMaps!==b||E.numLightProbes!==S)&&(i.directional.length=p,i.spot.length=y,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=v+b-M,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=S,E.directionalLength=p,E.pointLength=g,E.spotLength=y,E.rectAreaLength=m,E.hemiLength=d,E.numDirectionalShadows=T,E.numPointShadows=_,E.numSpotShadows=v,E.numSpotMaps=b,E.numLightProbes=S,i.version=jx++)}function u(l,c){let h=0,f=0,p=0,g=0,y=0,m=c.matrixWorldInverse;for(let d=0,T=l.length;d<T;d++){let _=l[d];if(_.isDirectionalLight){let v=i.directional[h];v.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),h++}else if(_.isSpotLight){let v=i.spot[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),a.identity(),s.copy(_.matrixWorld),s.premultiply(m),a.extractRotation(s),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let v=i.hemi[y];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),y++}}}return{setup:o,setupView:u,state:i}}function Mm(n){let e=new Kx(n),t=[],i=[];function r(c){l.camera=c,t.length=0,i.length=0}function s(c){t.push(c)}function a(c){i.push(c)}function o(){e.setup(t)}function u(c){e.setupView(t,c)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:u,pushLight:s,pushShadow:a}}function e3(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Mm(n),e.set(r,[o])):s>=a.length?(o=new Mm(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function i3(n,e,t){let i=new Ya,r=new lt,s=new lt,a=new At,o=new Pl({depthPacking:zp}),u=new Il,l={},c=t.maxTextureSize,h={[Ji]:hn,[hn]:Ji,[pt]:pt},f=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:t3,fragmentShader:n3}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Et;g.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new at(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bh;let d=this.type;this.render=function(M,S,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let x=n.getRenderTarget(),w=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),C=n.state;C.setBlending(di),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let k=d!==Ti&&this.type===Ti,B=d===Ti&&this.type!==Ti;for(let O=0,I=M.length;O<I;O++){let P=M[O],N=P.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",P,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);let H=N.getFrameExtents();if(r.multiply(H),s.copy(N.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/H.x),r.x=s.x*H.x,N.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/H.y),r.y=s.y*H.y,N.mapSize.y=s.y)),N.map===null||k===!0||B===!0){let U=this.type!==Ti?{minFilter:Qn,magFilter:Qn}:{};N.map!==null&&N.map.dispose(),N.map=new Yn(r.x,r.y,U),N.map.texture.name=P.name+".shadowMap",N.camera.updateProjectionMatrix()}n.setRenderTarget(N.map),n.clear();let V=N.getViewportCount();for(let U=0;U<V;U++){let se=N.getViewport(U);a.set(s.x*se.x,s.y*se.y,s.x*se.z,s.y*se.w),C.viewport(a),N.updateMatrices(P,U),i=N.getFrustum(),v(S,E,N.camera,P,this.type)}N.isPointLightShadow!==!0&&this.type===Ti&&T(N,E),N.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(x,w,A)};function T(M,S){let E=e.update(y);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Yn(r.x,r.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(S,null,E,f,y,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(S,null,E,p,y,null)}function _(M,S,E,x){let w=null,A=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(A!==void 0)w=A;else if(w=E.isPointLight===!0?u:o,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let C=w.uuid,k=S.uuid,B=l[C];B===void 0&&(B={},l[C]=B);let O=B[k];O===void 0&&(O=w.clone(),B[k]=O,S.addEventListener("dispose",b)),w=O}if(w.visible=S.visible,w.wireframe=S.wireframe,x===Ti?w.side=S.shadowSide!==null?S.shadowSide:S.side:w.side=S.shadowSide!==null?S.shadowSide:h[S.side],w.alphaMap=S.alphaMap,w.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,w.map=S.map,w.clipShadows=S.clipShadows,w.clippingPlanes=S.clippingPlanes,w.clipIntersection=S.clipIntersection,w.displacementMap=S.displacementMap,w.displacementScale=S.displacementScale,w.displacementBias=S.displacementBias,w.wireframeLinewidth=S.wireframeLinewidth,w.linewidth=S.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let C=n.properties.get(w);C.light=E}return w}function v(M,S,E,x,w){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&w===Ti)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let k=e.update(M),B=M.material;if(Array.isArray(B)){let O=k.groups;for(let I=0,P=O.length;I<P;I++){let N=O[I],H=B[N.materialIndex];if(H&&H.visible){let V=_(M,H,x,w);M.onBeforeShadow(n,M,S,E,k,V,N),n.renderBufferDirect(E,null,k,V,M,N),M.onAfterShadow(n,M,S,E,k,V,N)}}}else if(B.visible){let O=_(M,B,x,w);M.onBeforeShadow(n,M,S,E,k,O,null),n.renderBufferDirect(E,null,k,O,M,null),M.onAfterShadow(n,M,S,E,k,O,null)}}let C=M.children;for(let k=0,B=C.length;k<B;k++)v(C[k],S,E,x,w)}function b(M){M.target.removeEventListener("dispose",b);for(let E in l){let x=l[E],w=M.target.uuid;w in x&&(x[w].dispose(),delete x[w])}}}function s3(n,e){function t(){let z=!1,he=new At,fe=null,Se=new At(0,0,0,0);return{setMask:function(oe){fe!==oe&&!z&&(n.colorMask(oe,oe,oe,oe),fe=oe)},setLocked:function(oe){z=oe},setClear:function(oe,ie,Te,Ve,Ge){Ge===!0&&(oe*=Ve,ie*=Ve,Te*=Ve),he.set(oe,ie,Te,Ve),Se.equals(he)===!1&&(n.clearColor(oe,ie,Te,Ve),Se.copy(he))},reset:function(){z=!1,fe=null,Se.set(-1,0,0,0)}}}function i(){let z=!1,he=!1,fe=null,Se=null,oe=null;return{setReversed:function(ie){if(he!==ie){let Te=e.get("EXT_clip_control");ie?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),he=ie;let Ve=oe;oe=null,this.setClear(Ve)}},getReversed:function(){return he},setTest:function(ie){ie?W(n.DEPTH_TEST):X(n.DEPTH_TEST)},setMask:function(ie){fe!==ie&&!z&&(n.depthMask(ie),fe=ie)},setFunc:function(ie){if(he&&(ie=r3[ie]),Se!==ie){switch(ie){case Wl:n.depthFunc(n.NEVER);break;case Xl:n.depthFunc(n.ALWAYS);break;case ql:n.depthFunc(n.LESS);break;case ts:n.depthFunc(n.LEQUAL);break;case Zl:n.depthFunc(n.EQUAL);break;case Ql:n.depthFunc(n.GEQUAL);break;case Yl:n.depthFunc(n.GREATER);break;case $l:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Se=ie}},setLocked:function(ie){z=ie},setClear:function(ie){oe!==ie&&(he&&(ie=1-ie),n.clearDepth(ie),oe=ie)},reset:function(){z=!1,fe=null,Se=null,oe=null,he=!1}}}function r(){let z=!1,he=null,fe=null,Se=null,oe=null,ie=null,Te=null,Ve=null,Ge=null;return{setTest:function($e){z||($e?W(n.STENCIL_TEST):X(n.STENCIL_TEST))},setMask:function($e){he!==$e&&!z&&(n.stencilMask($e),he=$e)},setFunc:function($e,xt,Pt){(fe!==$e||Se!==xt||oe!==Pt)&&(n.stencilFunc($e,xt,Pt),fe=$e,Se=xt,oe=Pt)},setOp:function($e,xt,Pt){(ie!==$e||Te!==xt||Ve!==Pt)&&(n.stencilOp($e,xt,Pt),ie=$e,Te=xt,Ve=Pt)},setLocked:function($e){z=$e},setClear:function($e){Ge!==$e&&(n.clearStencil($e),Ge=$e)},reset:function(){z=!1,he=null,fe=null,Se=null,oe=null,ie=null,Te=null,Ve=null,Ge=null}}}let s=new t,a=new i,o=new r,u=new WeakMap,l=new WeakMap,c={},h={},f=new WeakMap,p=[],g=null,y=!1,m=null,d=null,T=null,_=null,v=null,b=null,M=null,S=new be(0,0,0),E=0,x=!1,w=null,A=null,C=null,k=null,B=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,P=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(N)[1]),I=P>=1):N.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),I=P>=2);let H=null,V={},U=n.getParameter(n.SCISSOR_BOX),se=n.getParameter(n.VIEWPORT),pe=new At().fromArray(U),j=new At().fromArray(se);function ne(z,he,fe,Se){let oe=new Uint8Array(4),ie=n.createTexture();n.bindTexture(z,ie),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Te=0;Te<fe;Te++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(he,0,n.RGBA,1,1,Se,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(he+Te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return ie}let q={};q[n.TEXTURE_2D]=ne(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),W(n.DEPTH_TEST),a.setFunc(ts),Oe(!1),ve(yh),W(n.CULL_FACE),We(di);function W(z){c[z]!==!0&&(n.enable(z),c[z]=!0)}function X(z){c[z]!==!1&&(n.disable(z),c[z]=!1)}function me(z,he){return h[z]!==he?(n.bindFramebuffer(z,he),h[z]=he,z===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=he),z===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=he),!0):!1}function Q(z,he){let fe=p,Se=!1;if(z){fe=f.get(he),fe===void 0&&(fe=[],f.set(he,fe));let oe=z.textures;if(fe.length!==oe.length||fe[0]!==n.COLOR_ATTACHMENT0){for(let ie=0,Te=oe.length;ie<Te;ie++)fe[ie]=n.COLOR_ATTACHMENT0+ie;fe.length=oe.length,Se=!0}}else fe[0]!==n.BACK&&(fe[0]=n.BACK,Se=!0);Se&&n.drawBuffers(fe)}function ue(z){return g!==z?(n.useProgram(z),g=z,!0):!1}let Pe={[br]:n.FUNC_ADD,[fp]:n.FUNC_SUBTRACT,[dp]:n.FUNC_REVERSE_SUBTRACT};Pe[pp]=n.MIN,Pe[mp]=n.MAX;let D={[gp]:n.ZERO,[vp]:n.ONE,[yp]:n.SRC_COLOR,[_l]:n.SRC_ALPHA,[Sp]:n.SRC_ALPHA_SATURATE,[Mp]:n.DST_COLOR,[xp]:n.DST_ALPHA,[bp]:n.ONE_MINUS_SRC_COLOR,[Ml]:n.ONE_MINUS_SRC_ALPHA,[wp]:n.ONE_MINUS_DST_COLOR,[_p]:n.ONE_MINUS_DST_ALPHA,[Tp]:n.CONSTANT_COLOR,[Ap]:n.ONE_MINUS_CONSTANT_COLOR,[Ep]:n.CONSTANT_ALPHA,[Cp]:n.ONE_MINUS_CONSTANT_ALPHA};function We(z,he,fe,Se,oe,ie,Te,Ve,Ge,$e){if(z===di){y===!0&&(X(n.BLEND),y=!1);return}if(y===!1&&(W(n.BLEND),y=!0),z!==hp){if(z!==m||$e!==x){if((d!==br||v!==br)&&(n.blendEquation(n.FUNC_ADD),d=br,v=br),$e)switch(z){case es:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xh:n.blendFunc(n.ONE,n.ONE);break;case _h:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case es:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case _h:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}T=null,_=null,b=null,M=null,S.set(0,0,0),E=0,m=z,x=$e}return}oe=oe||he,ie=ie||fe,Te=Te||Se,(he!==d||oe!==v)&&(n.blendEquationSeparate(Pe[he],Pe[oe]),d=he,v=oe),(fe!==T||Se!==_||ie!==b||Te!==M)&&(n.blendFuncSeparate(D[fe],D[Se],D[ie],D[Te]),T=fe,_=Se,b=ie,M=Te),(Ve.equals(S)===!1||Ge!==E)&&(n.blendColor(Ve.r,Ve.g,Ve.b,Ge),S.copy(Ve),E=Ge),m=z,x=!1}function Fe(z,he){z.side===pt?X(n.CULL_FACE):W(n.CULL_FACE);let fe=z.side===hn;he&&(fe=!fe),Oe(fe),z.blending===es&&z.transparent===!1?We(di):We(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),s.setMask(z.colorWrite);let Se=z.stencilWrite;o.setTest(Se),Se&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ge(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?W(n.SAMPLE_ALPHA_TO_COVERAGE):X(n.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(z){w!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),w=z)}function ve(z){z!==lp?(W(n.CULL_FACE),z!==A&&(z===yh?n.cullFace(n.BACK):z===cp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):X(n.CULL_FACE),A=z}function Le(z){z!==C&&(I&&n.lineWidth(z),C=z)}function ge(z,he,fe){z?(W(n.POLYGON_OFFSET_FILL),(k!==he||B!==fe)&&(n.polygonOffset(he,fe),k=he,B=fe)):X(n.POLYGON_OFFSET_FILL)}function Ne(z){z?W(n.SCISSOR_TEST):X(n.SCISSOR_TEST)}function st(z){z===void 0&&(z=n.TEXTURE0+O-1),H!==z&&(n.activeTexture(z),H=z)}function ft(z,he,fe){fe===void 0&&(H===null?fe=n.TEXTURE0+O-1:fe=H);let Se=V[fe];Se===void 0&&(Se={type:void 0,texture:void 0},V[fe]=Se),(Se.type!==z||Se.texture!==he)&&(H!==fe&&(n.activeTexture(fe),H=fe),n.bindTexture(z,he||q[z]),Se.type=z,Se.texture=he)}function F(){let z=V[H];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function R(){try{n.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{n.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function re(){try{n.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function de(){try{n.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ce(){try{n.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ze(){try{n.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function _e(){try{n.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ue(){try{n.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function He(){try{n.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Me(){try{n.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ce(z){pe.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),pe.copy(z))}function Y(z){j.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),j.copy(z))}function ee(z,he){let fe=l.get(he);fe===void 0&&(fe=new WeakMap,l.set(he,fe));let Se=fe.get(z);Se===void 0&&(Se=n.getUniformBlockIndex(he,z.name),fe.set(z,Se))}function te(z,he){let Se=l.get(he).get(z);u.get(he)!==Se&&(n.uniformBlockBinding(he,Se,z.__bindingPointIndex),u.set(he,Se))}function ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},H=null,V={},h={},f=new WeakMap,p=[],g=null,y=!1,m=null,d=null,T=null,_=null,v=null,b=null,M=null,S=new be(0,0,0),E=0,x=!1,w=null,A=null,C=null,k=null,B=null,pe.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:W,disable:X,bindFramebuffer:me,drawBuffers:Q,useProgram:ue,setBlending:We,setMaterial:Fe,setFlipSided:Oe,setCullFace:ve,setLineWidth:Le,setPolygonOffset:ge,setScissorTest:Ne,activeTexture:st,bindTexture:ft,unbindTexture:F,compressedTexImage2D:R,compressedTexImage3D:K,texImage2D:He,texImage3D:Me,updateUBOMapping:ee,uniformBlockBinding:te,texStorage2D:_e,texStorage3D:Ue,texSubImage2D:re,texSubImage3D:de,compressedTexSubImage2D:ce,compressedTexSubImage3D:ze,scissor:Ce,viewport:Y,reset:ye}}function a3(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new lt,c=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,R){return p?new OffscreenCanvas(F,R):Ha("canvas")}function y(F,R,K){let re=1,de=ft(F);if((de.width>K||de.height>K)&&(re=K/Math.max(de.width,de.height)),re<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let ce=Math.floor(re*de.width),ze=Math.floor(re*de.height);h===void 0&&(h=g(ce,ze));let _e=R?g(ce,ze):h;return _e.width=ce,_e.height=ze,_e.getContext("2d").drawImage(F,0,0,ce,ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+ce+"x"+ze+")."),_e}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),F;return F}function m(F){return F.generateMipmaps}function d(F){n.generateMipmap(F)}function T(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(F,R,K,re,de=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let ce=R;if(R===n.RED&&(K===n.FLOAT&&(ce=n.R32F),K===n.HALF_FLOAT&&(ce=n.R16F),K===n.UNSIGNED_BYTE&&(ce=n.R8)),R===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(ce=n.R8UI),K===n.UNSIGNED_SHORT&&(ce=n.R16UI),K===n.UNSIGNED_INT&&(ce=n.R32UI),K===n.BYTE&&(ce=n.R8I),K===n.SHORT&&(ce=n.R16I),K===n.INT&&(ce=n.R32I)),R===n.RG&&(K===n.FLOAT&&(ce=n.RG32F),K===n.HALF_FLOAT&&(ce=n.RG16F),K===n.UNSIGNED_BYTE&&(ce=n.RG8)),R===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(ce=n.RG8UI),K===n.UNSIGNED_SHORT&&(ce=n.RG16UI),K===n.UNSIGNED_INT&&(ce=n.RG32UI),K===n.BYTE&&(ce=n.RG8I),K===n.SHORT&&(ce=n.RG16I),K===n.INT&&(ce=n.RG32I)),R===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(ce=n.RGB8UI),K===n.UNSIGNED_SHORT&&(ce=n.RGB16UI),K===n.UNSIGNED_INT&&(ce=n.RGB32UI),K===n.BYTE&&(ce=n.RGB8I),K===n.SHORT&&(ce=n.RGB16I),K===n.INT&&(ce=n.RGB32I)),R===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(ce=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(ce=n.RGBA16UI),K===n.UNSIGNED_INT&&(ce=n.RGBA32UI),K===n.BYTE&&(ce=n.RGBA8I),K===n.SHORT&&(ce=n.RGBA16I),K===n.INT&&(ce=n.RGBA32I)),R===n.RGB&&(K===n.UNSIGNED_INT_5_9_9_9_REV&&(ce=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(ce=n.R11F_G11F_B10F)),R===n.RGBA){let ze=de?Oa:ot.getTransfer(re);K===n.FLOAT&&(ce=n.RGBA32F),K===n.HALF_FLOAT&&(ce=n.RGBA16F),K===n.UNSIGNED_BYTE&&(ce=ze===dt?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT_4_4_4_4&&(ce=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(ce=n.RGB5_A1)}return(ce===n.R16F||ce===n.R32F||ce===n.RG16F||ce===n.RG32F||ce===n.RGBA16F||ce===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function v(F,R){let K;return F?R===null||R===Sr||R===na?K=n.DEPTH24_STENCIL8:R===Ci?K=n.DEPTH32F_STENCIL8:R===ea&&(K=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Sr||R===na?K=n.DEPTH_COMPONENT24:R===Ci?K=n.DEPTH_COMPONENT32F:R===ea&&(K=n.DEPTH_COMPONENT16),K}function b(F,R){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==Qn&&F.minFilter!==ui?Math.log2(Math.max(R.width,R.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?R.mipmaps.length:1}function M(F){let R=F.target;R.removeEventListener("dispose",M),E(R),R.isVideoTexture&&c.delete(R)}function S(F){let R=F.target;R.removeEventListener("dispose",S),w(R)}function E(F){let R=i.get(F);if(R.__webglInit===void 0)return;let K=F.source,re=f.get(K);if(re){let de=re[R.__cacheKey];de.usedTimes--,de.usedTimes===0&&x(F),Object.keys(re).length===0&&f.delete(K)}i.remove(F)}function x(F){let R=i.get(F);n.deleteTexture(R.__webglTexture);let K=F.source,re=f.get(K);delete re[R.__cacheKey],a.memory.textures--}function w(F){let R=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(R.__webglFramebuffer[re]))for(let de=0;de<R.__webglFramebuffer[re].length;de++)n.deleteFramebuffer(R.__webglFramebuffer[re][de]);else n.deleteFramebuffer(R.__webglFramebuffer[re]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[re])}else{if(Array.isArray(R.__webglFramebuffer))for(let re=0;re<R.__webglFramebuffer.length;re++)n.deleteFramebuffer(R.__webglFramebuffer[re]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let re=0;re<R.__webglColorRenderbuffer.length;re++)R.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[re]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let K=F.textures;for(let re=0,de=K.length;re<de;re++){let ce=i.get(K[re]);ce.__webglTexture&&(n.deleteTexture(ce.__webglTexture),a.memory.textures--),i.remove(K[re])}i.remove(F)}let A=0;function C(){A=0}function k(){let F=A;return F>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+r.maxTextures),A+=1,F}function B(F){let R=[];return R.push(F.wrapS),R.push(F.wrapT),R.push(F.wrapR||0),R.push(F.magFilter),R.push(F.minFilter),R.push(F.anisotropy),R.push(F.internalFormat),R.push(F.format),R.push(F.type),R.push(F.generateMipmaps),R.push(F.premultiplyAlpha),R.push(F.flipY),R.push(F.unpackAlignment),R.push(F.colorSpace),R.join()}function O(F,R){let K=i.get(F);if(F.isVideoTexture&&Ne(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&K.__version!==F.version){let re=F.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(K,F,R);return}}else F.isExternalTexture&&(K.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+R)}function I(F,R){let K=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&K.__version!==F.version){q(K,F,R);return}t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+R)}function P(F,R){let K=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&K.__version!==F.version){q(K,F,R);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+R)}function N(F,R){let K=i.get(F);if(F.version>0&&K.__version!==F.version){W(K,F,R);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+R)}let H={[wl]:n.REPEAT,[yr]:n.CLAMP_TO_EDGE,[Sl]:n.MIRRORED_REPEAT},V={[Qn]:n.NEAREST,[Bp]:n.NEAREST_MIPMAP_NEAREST,[to]:n.NEAREST_MIPMAP_LINEAR,[ui]:n.LINEAR,[Kl]:n.LINEAR_MIPMAP_NEAREST,[Ai]:n.LINEAR_MIPMAP_LINEAR},U={[Vp]:n.NEVER,[Qp]:n.ALWAYS,[Gp]:n.LESS,[Dh]:n.LEQUAL,[Wp]:n.EQUAL,[Zp]:n.GEQUAL,[Xp]:n.GREATER,[qp]:n.NOTEQUAL};function se(F,R){if(R.type===Ci&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===ui||R.magFilter===Kl||R.magFilter===to||R.magFilter===Ai||R.minFilter===ui||R.minFilter===Kl||R.minFilter===to||R.minFilter===Ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,H[R.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,H[R.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,H[R.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,V[R.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,V[R.minFilter]),R.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,U[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Qn||R.minFilter!==to&&R.minFilter!==Ai||R.type===Ci&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");n.texParameterf(F,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function pe(F,R){let K=!1;F.__webglInit===void 0&&(F.__webglInit=!0,R.addEventListener("dispose",M));let re=R.source,de=f.get(re);de===void 0&&(de={},f.set(re,de));let ce=B(R);if(ce!==F.__cacheKey){de[ce]===void 0&&(de[ce]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,K=!0),de[ce].usedTimes++;let ze=de[F.__cacheKey];ze!==void 0&&(de[F.__cacheKey].usedTimes--,ze.usedTimes===0&&x(R)),F.__cacheKey=ce,F.__webglTexture=de[ce].texture}return K}function j(F,R,K){return Math.floor(Math.floor(F/K)/R)}function ne(F,R,K,re){let ce=F.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,K,re,R.data);else{ce.sort((Me,Ce)=>Me.start-Ce.start);let ze=0;for(let Me=1;Me<ce.length;Me++){let Ce=ce[ze],Y=ce[Me],ee=Ce.start+Ce.count,te=j(Y.start,R.width,4),ye=j(Ce.start,R.width,4);Y.start<=ee+1&&te===ye&&j(Y.start+Y.count-1,R.width,4)===te?Ce.count=Math.max(Ce.count,Y.start+Y.count-Ce.start):(++ze,ce[ze]=Y)}ce.length=ze+1;let _e=n.getParameter(n.UNPACK_ROW_LENGTH),Ue=n.getParameter(n.UNPACK_SKIP_PIXELS),He=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let Me=0,Ce=ce.length;Me<Ce;Me++){let Y=ce[Me],ee=Math.floor(Y.start/4),te=Math.ceil(Y.count/4),ye=ee%R.width,z=Math.floor(ee/R.width),he=te,fe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ye),n.pixelStorei(n.UNPACK_SKIP_ROWS,z),t.texSubImage2D(n.TEXTURE_2D,0,ye,z,he,fe,K,re,R.data)}F.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,_e),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ue),n.pixelStorei(n.UNPACK_SKIP_ROWS,He)}}function q(F,R,K){let re=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(re=n.TEXTURE_3D);let de=pe(F,R),ce=R.source;t.bindTexture(re,F.__webglTexture,n.TEXTURE0+K);let ze=i.get(ce);if(ce.version!==ze.__version||de===!0){t.activeTexture(n.TEXTURE0+K);let _e=ot.getPrimaries(ot.workingColorSpace),Ue=R.colorSpace===nr?null:ot.getPrimaries(R.colorSpace),He=R.colorSpace===nr||_e===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);let Me=y(R.image,!1,r.maxTextureSize);Me=st(R,Me);let Ce=s.convert(R.format,R.colorSpace),Y=s.convert(R.type),ee=_(R.internalFormat,Ce,Y,R.colorSpace,R.isVideoTexture);se(re,R);let te,ye=R.mipmaps,z=R.isVideoTexture!==!0,he=ze.__version===void 0||de===!0,fe=ce.dataReady,Se=b(R,Me);if(R.isDepthTexture)ee=v(R.format===ia,R.type),he&&(z?t.texStorage2D(n.TEXTURE_2D,1,ee,Me.width,Me.height):t.texImage2D(n.TEXTURE_2D,0,ee,Me.width,Me.height,0,Ce,Y,null));else if(R.isDataTexture)if(ye.length>0){z&&he&&t.texStorage2D(n.TEXTURE_2D,Se,ee,ye[0].width,ye[0].height);for(let oe=0,ie=ye.length;oe<ie;oe++)te=ye[oe],z?fe&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,te.width,te.height,Ce,Y,te.data):t.texImage2D(n.TEXTURE_2D,oe,ee,te.width,te.height,0,Ce,Y,te.data);R.generateMipmaps=!1}else z?(he&&t.texStorage2D(n.TEXTURE_2D,Se,ee,Me.width,Me.height),fe&&ne(R,Me,Ce,Y)):t.texImage2D(n.TEXTURE_2D,0,ee,Me.width,Me.height,0,Ce,Y,Me.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){z&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,ee,ye[0].width,ye[0].height,Me.depth);for(let oe=0,ie=ye.length;oe<ie;oe++)if(te=ye[oe],R.format!==$n)if(Ce!==null)if(z){if(fe)if(R.layerUpdates.size>0){let Te=Gh(te.width,te.height,R.format,R.type);for(let Ve of R.layerUpdates){let Ge=te.data.subarray(Ve*Te/te.data.BYTES_PER_ELEMENT,(Ve+1)*Te/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,Ve,te.width,te.height,1,Ce,Ge)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,te.width,te.height,Me.depth,Ce,te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,ee,te.width,te.height,Me.depth,0,te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?fe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,te.width,te.height,Me.depth,Ce,Y,te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,ee,te.width,te.height,Me.depth,0,Ce,Y,te.data)}else{z&&he&&t.texStorage2D(n.TEXTURE_2D,Se,ee,ye[0].width,ye[0].height);for(let oe=0,ie=ye.length;oe<ie;oe++)te=ye[oe],R.format!==$n?Ce!==null?z?fe&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,te.width,te.height,Ce,te.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,ee,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?fe&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,te.width,te.height,Ce,Y,te.data):t.texImage2D(n.TEXTURE_2D,oe,ee,te.width,te.height,0,Ce,Y,te.data)}else if(R.isDataArrayTexture)if(z){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,ee,Me.width,Me.height,Me.depth),fe)if(R.layerUpdates.size>0){let oe=Gh(Me.width,Me.height,R.format,R.type);for(let ie of R.layerUpdates){let Te=Me.data.subarray(ie*oe/Me.data.BYTES_PER_ELEMENT,(ie+1)*oe/Me.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ie,Me.width,Me.height,1,Ce,Y,Te)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,Ce,Y,Me.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ee,Me.width,Me.height,Me.depth,0,Ce,Y,Me.data);else if(R.isData3DTexture)z?(he&&t.texStorage3D(n.TEXTURE_3D,Se,ee,Me.width,Me.height,Me.depth),fe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,Ce,Y,Me.data)):t.texImage3D(n.TEXTURE_3D,0,ee,Me.width,Me.height,Me.depth,0,Ce,Y,Me.data);else if(R.isFramebufferTexture){if(he)if(z)t.texStorage2D(n.TEXTURE_2D,Se,ee,Me.width,Me.height);else{let oe=Me.width,ie=Me.height;for(let Te=0;Te<Se;Te++)t.texImage2D(n.TEXTURE_2D,Te,ee,oe,ie,0,Ce,Y,null),oe>>=1,ie>>=1}}else if(ye.length>0){if(z&&he){let oe=ft(ye[0]);t.texStorage2D(n.TEXTURE_2D,Se,ee,oe.width,oe.height)}for(let oe=0,ie=ye.length;oe<ie;oe++)te=ye[oe],z?fe&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,Ce,Y,te):t.texImage2D(n.TEXTURE_2D,oe,ee,Ce,Y,te);R.generateMipmaps=!1}else if(z){if(he){let oe=ft(Me);t.texStorage2D(n.TEXTURE_2D,Se,ee,oe.width,oe.height)}fe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ce,Y,Me)}else t.texImage2D(n.TEXTURE_2D,0,ee,Ce,Y,Me);m(R)&&d(re),ze.__version=ce.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function W(F,R,K){if(R.image.length!==6)return;let re=pe(F,R),de=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+K);let ce=i.get(de);if(de.version!==ce.__version||re===!0){t.activeTexture(n.TEXTURE0+K);let ze=ot.getPrimaries(ot.workingColorSpace),_e=R.colorSpace===nr?null:ot.getPrimaries(R.colorSpace),Ue=R.colorSpace===nr||ze===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let He=R.isCompressedTexture||R.image[0].isCompressedTexture,Me=R.image[0]&&R.image[0].isDataTexture,Ce=[];for(let ie=0;ie<6;ie++)!He&&!Me?Ce[ie]=y(R.image[ie],!0,r.maxCubemapSize):Ce[ie]=Me?R.image[ie].image:R.image[ie],Ce[ie]=st(R,Ce[ie]);let Y=Ce[0],ee=s.convert(R.format,R.colorSpace),te=s.convert(R.type),ye=_(R.internalFormat,ee,te,R.colorSpace),z=R.isVideoTexture!==!0,he=ce.__version===void 0||re===!0,fe=de.dataReady,Se=b(R,Y);se(n.TEXTURE_CUBE_MAP,R);let oe;if(He){z&&he&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,ye,Y.width,Y.height);for(let ie=0;ie<6;ie++){oe=Ce[ie].mipmaps;for(let Te=0;Te<oe.length;Te++){let Ve=oe[Te];R.format!==$n?ee!==null?z?fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Te,0,0,Ve.width,Ve.height,ee,Ve.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Te,ye,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Te,0,0,Ve.width,Ve.height,ee,te,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Te,ye,Ve.width,Ve.height,0,ee,te,Ve.data)}}}else{if(oe=R.mipmaps,z&&he){oe.length>0&&Se++;let ie=ft(Ce[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,ye,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(Me){z?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ce[ie].width,Ce[ie].height,ee,te,Ce[ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ye,Ce[ie].width,Ce[ie].height,0,ee,te,Ce[ie].data);for(let Te=0;Te<oe.length;Te++){let Ge=oe[Te].image[ie].image;z?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Te+1,0,0,Ge.width,Ge.height,ee,te,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Te+1,ye,Ge.width,Ge.height,0,ee,te,Ge.data)}}else{z?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ee,te,Ce[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ye,ee,te,Ce[ie]);for(let Te=0;Te<oe.length;Te++){let Ve=oe[Te];z?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Te+1,0,0,ee,te,Ve.image[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Te+1,ye,ee,te,Ve.image[ie])}}}m(R)&&d(n.TEXTURE_CUBE_MAP),ce.__version=de.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function X(F,R,K,re,de,ce){let ze=s.convert(K.format,K.colorSpace),_e=s.convert(K.type),Ue=_(K.internalFormat,ze,_e,K.colorSpace),He=i.get(R),Me=i.get(K);if(Me.__renderTarget=R,!He.__hasExternalTextures){let Ce=Math.max(1,R.width>>ce),Y=Math.max(1,R.height>>ce);de===n.TEXTURE_3D||de===n.TEXTURE_2D_ARRAY?t.texImage3D(de,ce,Ue,Ce,Y,R.depth,0,ze,_e,null):t.texImage2D(de,ce,Ue,Ce,Y,0,ze,_e,null)}t.bindFramebuffer(n.FRAMEBUFFER,F),ge(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,de,Me.__webglTexture,0,Le(R)):(de===n.TEXTURE_2D||de>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,de,Me.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function me(F,R,K){if(n.bindRenderbuffer(n.RENDERBUFFER,F),R.depthBuffer){let re=R.depthTexture,de=re&&re.isDepthTexture?re.type:null,ce=v(R.stencilBuffer,de),ze=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=Le(R);ge(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e,ce,R.width,R.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e,ce,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,ce,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ze,n.RENDERBUFFER,F)}else{let re=R.textures;for(let de=0;de<re.length;de++){let ce=re[de],ze=s.convert(ce.format,ce.colorSpace),_e=s.convert(ce.type),Ue=_(ce.internalFormat,ze,_e,ce.colorSpace),He=Le(R);K&&ge(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,He,Ue,R.width,R.height):ge(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,He,Ue,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Ue,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Q(F,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,F),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let re=i.get(R.depthTexture);re.__renderTarget=R,(!re.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),O(R.depthTexture,0);let de=re.__webglTexture,ce=Le(R);if(R.depthTexture.format===Xs)ge(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,de,0,ce):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,de,0);else if(R.depthTexture.format===ia)ge(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,de,0,ce):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function ue(F){let R=i.get(F),K=F.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==F.depthTexture){let re=F.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),re){let de=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,re.removeEventListener("dispose",de)};re.addEventListener("dispose",de),R.__depthDisposeCallback=de}R.__boundDepthTexture=re}if(F.depthTexture&&!R.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");let re=F.texture.mipmaps;re&&re.length>0?Q(R.__webglFramebuffer[0],F):Q(R.__webglFramebuffer,F)}else if(K){R.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[re]),R.__webglDepthbuffer[re]===void 0)R.__webglDepthbuffer[re]=n.createRenderbuffer(),me(R.__webglDepthbuffer[re],F,!1);else{let de=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=R.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,ce)}}else{let re=F.texture.mipmaps;if(re&&re.length>0?t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),me(R.__webglDepthbuffer,F,!1);else{let de=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,ce)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pe(F,R,K){let re=i.get(F);R!==void 0&&X(re.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&ue(F)}function D(F){let R=F.texture,K=i.get(F),re=i.get(R);F.addEventListener("dispose",S);let de=F.textures,ce=F.isWebGLCubeRenderTarget===!0,ze=de.length>1;if(ze||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=R.version,a.memory.textures++),ce){K.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(R.mipmaps&&R.mipmaps.length>0){K.__webglFramebuffer[_e]=[];for(let Ue=0;Ue<R.mipmaps.length;Ue++)K.__webglFramebuffer[_e][Ue]=n.createFramebuffer()}else K.__webglFramebuffer[_e]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){K.__webglFramebuffer=[];for(let _e=0;_e<R.mipmaps.length;_e++)K.__webglFramebuffer[_e]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(ze)for(let _e=0,Ue=de.length;_e<Ue;_e++){let He=i.get(de[_e]);He.__webglTexture===void 0&&(He.__webglTexture=n.createTexture(),a.memory.textures++)}if(F.samples>0&&ge(F)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let _e=0;_e<de.length;_e++){let Ue=de[_e];K.__webglColorRenderbuffer[_e]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[_e]);let He=s.convert(Ue.format,Ue.colorSpace),Me=s.convert(Ue.type),Ce=_(Ue.internalFormat,He,Me,Ue.colorSpace,F.isXRRenderTarget===!0),Y=Le(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,Ce,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,K.__webglColorRenderbuffer[_e])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),me(K.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),se(n.TEXTURE_CUBE_MAP,R);for(let _e=0;_e<6;_e++)if(R.mipmaps&&R.mipmaps.length>0)for(let Ue=0;Ue<R.mipmaps.length;Ue++)X(K.__webglFramebuffer[_e][Ue],F,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ue);else X(K.__webglFramebuffer[_e],F,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);m(R)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ze){for(let _e=0,Ue=de.length;_e<Ue;_e++){let He=de[_e],Me=i.get(He),Ce=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Ce=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ce,Me.__webglTexture),se(Ce,He),X(K.__webglFramebuffer,F,He,n.COLOR_ATTACHMENT0+_e,Ce,0),m(He)&&d(Ce)}t.unbindTexture()}else{let _e=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(_e=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(_e,re.__webglTexture),se(_e,R),R.mipmaps&&R.mipmaps.length>0)for(let Ue=0;Ue<R.mipmaps.length;Ue++)X(K.__webglFramebuffer[Ue],F,R,n.COLOR_ATTACHMENT0,_e,Ue);else X(K.__webglFramebuffer,F,R,n.COLOR_ATTACHMENT0,_e,0);m(R)&&d(_e),t.unbindTexture()}F.depthBuffer&&ue(F)}function We(F){let R=F.textures;for(let K=0,re=R.length;K<re;K++){let de=R[K];if(m(de)){let ce=T(F),ze=i.get(de).__webglTexture;t.bindTexture(ce,ze),d(ce),t.unbindTexture()}}}let Fe=[],Oe=[];function ve(F){if(F.samples>0){if(ge(F)===!1){let R=F.textures,K=F.width,re=F.height,de=n.COLOR_BUFFER_BIT,ce=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ze=i.get(F),_e=R.length>1;if(_e)for(let He=0;He<R.length;He++)t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+He,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+He,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer);let Ue=F.texture.mipmaps;Ue&&Ue.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let He=0;He<R.length;He++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(de|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(de|=n.STENCIL_BUFFER_BIT)),_e){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ze.__webglColorRenderbuffer[He]);let Me=i.get(R[He]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Me,0)}n.blitFramebuffer(0,0,K,re,0,0,K,re,de,n.NEAREST),u===!0&&(Fe.length=0,Oe.length=0,Fe.push(n.COLOR_ATTACHMENT0+He),F.depthBuffer&&F.resolveDepthBuffer===!1&&(Fe.push(ce),Oe.push(ce),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Oe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_e)for(let He=0;He<R.length;He++){t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+He,n.RENDERBUFFER,ze.__webglColorRenderbuffer[He]);let Me=i.get(R[He]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+He,n.TEXTURE_2D,Me,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&u){let R=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function Le(F){return Math.min(r.maxSamples,F.samples)}function ge(F){let R=i.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ne(F){let R=a.render.frame;c.get(F)!==R&&(c.set(F,R),F.update())}function st(F,R){let K=F.colorSpace,re=F.format,de=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||K!==ns&&K!==nr&&(ot.getTransfer(K)===dt?(re!==$n||de!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),R}function ft(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=C,this.setTexture2D=O,this.setTexture2DArray=I,this.setTexture3D=P,this.setTextureCube=N,this.rebindTextures=Pe,this.setupRenderTarget=D,this.updateRenderTargetMipmap=We,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=X,this.useMultisampledRTT=ge}function o3(n,e){function t(i,r=nr){let s,a=ot.getTransfer(r);if(i===Ei)return n.UNSIGNED_BYTE;if(i===tc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===nc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Eh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ch)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Th)return n.BYTE;if(i===Ah)return n.SHORT;if(i===ea)return n.UNSIGNED_SHORT;if(i===ec)return n.INT;if(i===Sr)return n.UNSIGNED_INT;if(i===Ci)return n.FLOAT;if(i===ta)return n.HALF_FLOAT;if(i===Rh)return n.ALPHA;if(i===Lh)return n.RGB;if(i===$n)return n.RGBA;if(i===Xs)return n.DEPTH_COMPONENT;if(i===ia)return n.DEPTH_STENCIL;if(i===kh)return n.RED;if(i===ic)return n.RED_INTEGER;if(i===Ph)return n.RG;if(i===rc)return n.RG_INTEGER;if(i===sc)return n.RGBA_INTEGER;if(i===no||i===io||i===ro||i===so)if(a===dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===no)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ro)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===so)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===no)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===io)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ro)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===so)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ac||i===oc||i===lc||i===cc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ac)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===oc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===lc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===cc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===uc||i===hc||i===fc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===uc||i===hc)return a===dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===fc)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===dc||i===pc||i===mc||i===gc||i===vc||i===yc||i===bc||i===xc||i===_c||i===Mc||i===wc||i===Sc||i===Tc||i===Ac)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===dc)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pc)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mc)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gc)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vc)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yc)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===bc)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xc)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_c)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mc)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wc)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Sc)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Tc)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ac)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ec||i===Cc||i===Rc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ec)return a===dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Lc||i===kc||i===Pc||i===Ic)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Lc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===kc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Pc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ic)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===na?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function h3(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Oh(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,T,_,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),h(m,d)):d.isMeshPhongMaterial?(s(m,d),c(m,d)):d.isMeshStandardMaterial?(s(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),y(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?u(m,d,T,_):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===hn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===hn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let T=e.get(d),_=T.envMap,v=T.envMapRotation;_&&(m.envMap.value=_,cs.copy(v),cs.x*=-1,cs.y*=-1,cs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),m.envMapRotation.value.setFromMatrix4(u3.makeRotationFromEuler(cs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function u(m,d,T,_){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*T,m.scale.value=_*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,T){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===hn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function y(m,d){let T=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function f3(n,e,t,i){let r={},s={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function u(T,_){let v=_.program;i.uniformBlockBinding(T,v)}function l(T,_){let v=r[T.id];v===void 0&&(g(T),v=c(T),r[T.id]=v,T.addEventListener("dispose",m));let b=_.program;i.updateUBOMapping(T,b);let M=e.render.frame;s[T.id]!==M&&(f(T),s[T.id]=M)}function c(T){let _=h();T.__bindingPointIndex=_;let v=n.createBuffer(),b=T.__size,M=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,b,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,v),v}function h(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){let _=r[T.id],v=T.uniforms,b=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let M=0,S=v.length;M<S;M++){let E=Array.isArray(v[M])?v[M]:[v[M]];for(let x=0,w=E.length;x<w;x++){let A=E[x];if(p(A,M,x,b)===!0){let C=A.__offset,k=Array.isArray(A.value)?A.value:[A.value],B=0;for(let O=0;O<k.length;O++){let I=k[O],P=y(I);typeof I=="number"||typeof I=="boolean"?(A.__data[0]=I,n.bufferSubData(n.UNIFORM_BUFFER,C+B,A.__data)):I.isMatrix3?(A.__data[0]=I.elements[0],A.__data[1]=I.elements[1],A.__data[2]=I.elements[2],A.__data[3]=0,A.__data[4]=I.elements[3],A.__data[5]=I.elements[4],A.__data[6]=I.elements[5],A.__data[7]=0,A.__data[8]=I.elements[6],A.__data[9]=I.elements[7],A.__data[10]=I.elements[8],A.__data[11]=0):(I.toArray(A.__data,B),B+=P.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(T,_,v,b){let M=T.value,S=_+"_"+v;if(b[S]===void 0)return typeof M=="number"||typeof M=="boolean"?b[S]=M:b[S]=M.clone(),!0;{let E=b[S];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return b[S]=M,!0}else if(E.equals(M)===!1)return E.copy(M),!0}return!1}function g(T){let _=T.uniforms,v=0,b=16;for(let S=0,E=_.length;S<E;S++){let x=Array.isArray(_[S])?_[S]:[_[S]];for(let w=0,A=x.length;w<A;w++){let C=x[w],k=Array.isArray(C.value)?C.value:[C.value];for(let B=0,O=k.length;B<O;B++){let I=k[B],P=y(I),N=v%b,H=N%P.boundary,V=N+H;v+=H,V!==0&&b-V<P.storage&&(v+=b-V),C.__data=new Float32Array(P.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=v,v+=P.storage}}}let M=v%b;return M>0&&(v+=b-M),T.__size=v,T.__cache={},this}function y(T){let _={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(_.boundary=4,_.storage=4):T.isVector2?(_.boundary=8,_.storage=8):T.isVector3||T.isColor?(_.boundary=16,_.storage=12):T.isVector4?(_.boundary=16,_.storage=16):T.isMatrix3?(_.boundary=48,_.storage=48):T.isMatrix4?(_.boundary=64,_.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),_}function m(T){let _=T.target;_.removeEventListener("dispose",m);let v=a.indexOf(_.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function d(){for(let T in r)n.deleteBuffer(r[T]);a=[],r={},s={}}return{bind:u,update:l,dispose:d}}var z2,H2,V2,G2,W2,X2,q2,Z2,Q2,Y2,$2,j2,J2,K2,ev,tv,nv,iv,rv,sv,av,ov,lv,cv,uv,hv,fv,dv,pv,mv,gv,vv,yv,bv,xv,_v,Mv,wv,Sv,Tv,Av,Ev,Cv,Rv,Lv,kv,Pv,Iv,Dv,Fv,Nv,Uv,Bv,Ov,zv,Hv,Vv,Gv,Wv,Xv,qv,Zv,Qv,Yv,$v,jv,Jv,Kv,ey,ty,ny,iy,ry,sy,ay,oy,ly,cy,uy,hy,fy,dy,py,my,gy,vy,yy,by,xy,_y,My,wy,Sy,Ty,Ay,Ey,Cy,Ry,Ly,ky,Py,Iy,Dy,Fy,Ny,Uy,By,Oy,zy,Hy,Vy,Gy,Wy,Xy,qy,Zy,Qy,Yy,$y,jy,Jy,Ky,eb,tb,nb,ib,rb,sb,ab,ob,lb,cb,ub,hb,fb,db,pb,mb,gb,vb,yb,Ke,Ae,Ri,Dc,ls,bb,aa,em,hs,Xh,tm,qh,Zh,Qh,Yh,us,sa,nm,Ab,Uc,Sm,am,Tm,Am,Em,om,lm,cm,um,hm,jh,Jh,Kh,$h,oa,wx,Sx,pm,Nc,Ix,Dx,Nx,Wx,tf,nf,jx,t3,n3,r3,l3,c3,rf,sf,cs,u3,Bc,Nn=Ze(()=>{Wh();Wh();z2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,H2=`#ifdef USE_ALPHAHASH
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
#endif`,V2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,G2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,W2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,X2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,q2=`#ifdef USE_AOMAP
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
#endif`,Z2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Q2=`#ifdef USE_BATCHING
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
#endif`,Y2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,J2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,K2=`#ifdef USE_IRIDESCENCE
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
#endif`,ev=`#ifdef USE_BUMPMAP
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
#endif`,tv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,iv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,av=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ov=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cv=`#define PI 3.141592653589793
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
} // validated`,uv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hv=`vec3 transformedNormal = objectNormal;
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
#endif`,fv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gv="gl_FragColor = linearToOutputTexel( gl_FragColor );",vv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yv=`#ifdef USE_ENVMAP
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
#endif`,bv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xv=`#ifdef USE_ENVMAP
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
#endif`,_v=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mv=`#ifdef USE_ENVMAP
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
#endif`,wv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Av=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ev=`#ifdef USE_GRADIENTMAP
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
}`,Cv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kv=`uniform bool receiveShadow;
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
#endif`,Pv=`#ifdef USE_ENVMAP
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
#endif`,Iv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Uv=`PhysicalMaterial material;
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
#endif`,Bv=`struct PhysicalMaterial {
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
}`,Ov=`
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
#endif`,zv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yv=`#if defined( USE_POINTS_UV )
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
#endif`,$v=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ey=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ty=`#ifdef USE_MORPHTARGETS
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
#endif`,ny=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ry=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ay=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ly=`#ifdef USE_NORMALMAP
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
#endif`,cy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,py=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,my=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,by=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_y=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,My=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sy=`float getShadowMask() {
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
}`,Ty=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ay=`#ifdef USE_SKINNING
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
#endif`,Ey=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cy=`#ifdef USE_SKINNING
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
#endif`,Ry=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ly=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ky=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Py=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Iy=`#ifdef USE_TRANSMISSION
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
#endif`,Dy=`#ifdef USE_TRANSMISSION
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
#endif`,Fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,By=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Oy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zy=`uniform sampler2D t2D;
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
}`,Hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xy=`#include <common>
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
}`,qy=`#if DEPTH_PACKING == 3200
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
}`,Zy=`#define DISTANCE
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
}`,Qy=`#define DISTANCE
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
}`,Yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$y=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jy=`uniform float scale;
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
}`,Jy=`uniform vec3 diffuse;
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
}`,Ky=`#include <common>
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
}`,eb=`uniform vec3 diffuse;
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
}`,tb=`#define LAMBERT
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
}`,nb=`#define LAMBERT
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
}`,ib=`#define MATCAP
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
}`,rb=`#define MATCAP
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
}`,sb=`#define NORMAL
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
}`,ab=`#define NORMAL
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
}`,ob=`#define PHONG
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
}`,lb=`#define PHONG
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
}`,cb=`#define STANDARD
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
}`,ub=`#define STANDARD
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
}`,hb=`#define TOON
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
}`,fb=`#define TOON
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
}`,db=`uniform float size;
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
}`,pb=`uniform vec3 diffuse;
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
}`,mb=`#include <common>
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
}`,gb=`uniform vec3 color;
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
}`,vb=`uniform float rotation;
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
}`,yb=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:z2,alphahash_pars_fragment:H2,alphamap_fragment:V2,alphamap_pars_fragment:G2,alphatest_fragment:W2,alphatest_pars_fragment:X2,aomap_fragment:q2,aomap_pars_fragment:Z2,batching_pars_vertex:Q2,batching_vertex:Y2,begin_vertex:$2,beginnormal_vertex:j2,bsdfs:J2,iridescence_fragment:K2,bumpmap_pars_fragment:ev,clipping_planes_fragment:tv,clipping_planes_pars_fragment:nv,clipping_planes_pars_vertex:iv,clipping_planes_vertex:rv,color_fragment:sv,color_pars_fragment:av,color_pars_vertex:ov,color_vertex:lv,common:cv,cube_uv_reflection_fragment:uv,defaultnormal_vertex:hv,displacementmap_pars_vertex:fv,displacementmap_vertex:dv,emissivemap_fragment:pv,emissivemap_pars_fragment:mv,colorspace_fragment:gv,colorspace_pars_fragment:vv,envmap_fragment:yv,envmap_common_pars_fragment:bv,envmap_pars_fragment:xv,envmap_pars_vertex:_v,envmap_physical_pars_fragment:Pv,envmap_vertex:Mv,fog_vertex:wv,fog_pars_vertex:Sv,fog_fragment:Tv,fog_pars_fragment:Av,gradientmap_pars_fragment:Ev,lightmap_pars_fragment:Cv,lights_lambert_fragment:Rv,lights_lambert_pars_fragment:Lv,lights_pars_begin:kv,lights_toon_fragment:Iv,lights_toon_pars_fragment:Dv,lights_phong_fragment:Fv,lights_phong_pars_fragment:Nv,lights_physical_fragment:Uv,lights_physical_pars_fragment:Bv,lights_fragment_begin:Ov,lights_fragment_maps:zv,lights_fragment_end:Hv,logdepthbuf_fragment:Vv,logdepthbuf_pars_fragment:Gv,logdepthbuf_pars_vertex:Wv,logdepthbuf_vertex:Xv,map_fragment:qv,map_pars_fragment:Zv,map_particle_fragment:Qv,map_particle_pars_fragment:Yv,metalnessmap_fragment:$v,metalnessmap_pars_fragment:jv,morphinstance_vertex:Jv,morphcolor_vertex:Kv,morphnormal_vertex:ey,morphtarget_pars_vertex:ty,morphtarget_vertex:ny,normal_fragment_begin:iy,normal_fragment_maps:ry,normal_pars_fragment:sy,normal_pars_vertex:ay,normal_vertex:oy,normalmap_pars_fragment:ly,clearcoat_normal_fragment_begin:cy,clearcoat_normal_fragment_maps:uy,clearcoat_pars_fragment:hy,iridescence_pars_fragment:fy,opaque_fragment:dy,packing:py,premultiplied_alpha_fragment:my,project_vertex:gy,dithering_fragment:vy,dithering_pars_fragment:yy,roughnessmap_fragment:by,roughnessmap_pars_fragment:xy,shadowmap_pars_fragment:_y,shadowmap_pars_vertex:My,shadowmap_vertex:wy,shadowmask_pars_fragment:Sy,skinbase_vertex:Ty,skinning_pars_vertex:Ay,skinning_vertex:Ey,skinnormal_vertex:Cy,specularmap_fragment:Ry,specularmap_pars_fragment:Ly,tonemapping_fragment:ky,tonemapping_pars_fragment:Py,transmission_fragment:Iy,transmission_pars_fragment:Dy,uv_pars_fragment:Fy,uv_pars_vertex:Ny,uv_vertex:Uy,worldpos_vertex:By,background_vert:Oy,background_frag:zy,backgroundCube_vert:Hy,backgroundCube_frag:Vy,cube_vert:Gy,cube_frag:Wy,depth_vert:Xy,depth_frag:qy,distanceRGBA_vert:Zy,distanceRGBA_frag:Qy,equirect_vert:Yy,equirect_frag:$y,linedashed_vert:jy,linedashed_frag:Jy,meshbasic_vert:Ky,meshbasic_frag:eb,meshlambert_vert:tb,meshlambert_frag:nb,meshmatcap_vert:ib,meshmatcap_frag:rb,meshnormal_vert:sb,meshnormal_frag:ab,meshphong_vert:ob,meshphong_frag:lb,meshphysical_vert:cb,meshphysical_frag:ub,meshtoon_vert:hb,meshtoon_frag:fb,points_vert:db,points_frag:pb,shadow_vert:mb,shadow_frag:gb,sprite_vert:vb,sprite_frag:yb},Ae={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Ri={basic:{uniforms:nn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:nn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new be(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:nn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:nn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:nn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new be(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:nn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:nn([Ae.points,Ae.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:nn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:nn([Ae.common,Ae.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:nn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:nn([Ae.sprite,Ae.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:nn([Ae.common,Ae.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:nn([Ae.lights,Ae.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Ri.physical={uniforms:nn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};Dc={r:0,b:0,g:0},ls=new hi,bb=new kt;aa=4,em=[.125,.215,.35,.446,.526,.582],hs=20,Xh=new Ks,tm=new be,qh=null,Zh=0,Qh=0,Yh=!1,us=(1+Math.sqrt(5))/2,sa=1/us,nm=[new G(-us,sa,0),new G(us,sa,0),new G(-sa,0,us),new G(sa,0,us),new G(0,us,-sa),new G(0,us,sa),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],Ab=new G,Uc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=Ab}=s;qh=this._renderer.getRenderTarget(),Zh=this._renderer.getActiveCubeFace(),Qh=this._renderer.getActiveMipmapLevel(),Yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(e,i,r,u,o),t>0&&this._blur(u,0,0,t),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qh,Zh,Qh),this._renderer.xr.enabled=Yh,e.scissorTest=!1,Fc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ss||e.mapping===as?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qh=this._renderer.getRenderTarget(),Zh=this._renderer.getActiveCubeFace(),Qh=this._renderer.getActiveMipmapLevel(),Yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ui,minFilter:ui,generateMipmaps:!1,type:ta,format:$n,colorSpace:ns,depthBuffer:!1},r=im(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=im(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Eb(s)),this._blurMaterial=Cb(s,e,t)}return r}_compileMaterial(e){let t=new at(this._lodPlanes[0],e);this._renderer.compile(t,Xh)}_sceneToCubeUV(e,t,i,r,s){let u=new Sn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(tm),h.toneMapping=tr,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));let y=new fi({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),m=new at(new $s,y),d=!1,T=e.background;T?T.isColor&&(y.color.copy(T),e.background=null,d=!0):(y.color.copy(tm),d=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(u.up.set(0,l[_],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x+c[_],s.y,s.z)):v===1?(u.up.set(0,0,l[_]),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y+c[_],s.z)):(u.up.set(0,l[_],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y,s.z+c[_]));let b=this._cubeSize;Fc(r,v*b,_>2?b:0,b,b),h.setRenderTarget(r),d&&h.render(m,u),h.render(e,u)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=f,e.background=T}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===ss||e.mapping===as;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=sm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rm());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new at(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let u=this._cubeSize;Fc(t,0,0,3*u,2*u),i.setRenderTarget(t),i.render(a,Xh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=nm[(r-s-1)%nm.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){let u=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,h=new at(this._lodPlanes[r],l),f=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*hs-1),y=s/g,m=isFinite(s)?1+Math.floor(c*y):hs;m>hs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${hs}`);let d=[],T=0;for(let S=0;S<hs;++S){let E=S/y,x=Math.exp(-E*E/2);d.push(x),S===0?T+=x:S<m&&(T+=2*x)}for(let S=0;S<d.length;S++)d[S]=d[S]/T;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-i;let v=this._sizeLods[r],b=3*v*(r>_-aa?r-_+aa:0),M=4*(this._cubeSize-v);Fc(t,b,M,3*v,2*v),u.setRenderTarget(t),u.render(h,Xh)}};Sm=new Dn,am=new $a(1,1),Tm=new Va,Am=new Cl,Em=new Za,om=[],lm=[],cm=new Float32Array(16),um=new Float32Array(9),hm=new Float32Array(4);jh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=tx(t.type)}},Jh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_x(t.type)}},Kh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},$h=/(\w+)(\])?(\[|\.)?/g;oa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);Mx(s,a,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],u=i[o.id];u.needsUpdate!==!1&&o.setValue(e,u.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};wx=37297,Sx=0;pm=new Je;Nc=new G;Ix=/^[ \t]*#include +<([\w\d./]+)>/gm;Dx=new Map;Nx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Wx=0,tf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new nf(e),t.set(e,i)),i}},nf=class{constructor(e){this.id=Wx++,this.code=e,this.usedTimes=0}};jx=0;t3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n3=`uniform sampler2D shadow_pass;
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
}`;r3={[Wl]:Xl,[ql]:Yl,[Zl]:$l,[ts]:Ql,[Xl]:Wl,[Yl]:ql,[$l]:Zl,[Ql]:ts};l3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c3=`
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

}`,rf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ja(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new un({vertexShader:l3,fragmentShader:c3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new is(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sf=class extends Ki{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",u=1,l=null,c=null,h=null,f=null,p=null,g=null,y=typeof XRWebGLBinding<"u",m=new rf,d={},T=t.getContextAttributes(),_=null,v=null,b=[],M=[],S=new lt,E=null,x=new Sn;x.viewport=new At;let w=new Sn;w.viewport=new At;let A=[x,w],C=new Gl,k=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let W=b[q];return W===void 0&&(W=new js,b[q]=W),W.getTargetRaySpace()},this.getControllerGrip=function(q){let W=b[q];return W===void 0&&(W=new js,b[q]=W),W.getGripSpace()},this.getHand=function(q){let W=b[q];return W===void 0&&(W=new js,b[q]=W),W.getHandSpace()};function O(q){let W=M.indexOf(q.inputSource);if(W===-1)return;let X=b[W];X!==void 0&&(X.update(q.inputSource,q.frame,l||a),X.dispatchEvent({type:q.type,data:q.inputSource}))}function I(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",I),r.removeEventListener("inputsourceschange",P);for(let q=0;q<b.length;q++){let W=M[q];W!==null&&(M[q]=null,b[q].disconnect(W))}k=null,B=null,m.reset();for(let q in d)delete d[q];e.setRenderTarget(_),p=null,f=null,h=null,r=null,v=null,ne.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",I),r.addEventListener("inputsourceschange",P),T.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(S),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let X=null,me=null,Q=null;T.depth&&(Q=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,X=T.stencil?ia:Xs,me=T.stencil?na:Sr);let ue={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(ue),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Yn(f.textureWidth,f.textureHeight,{format:$n,type:Ei,depthTexture:new $a(f.textureWidth,f.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let X={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,X),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Yn(p.framebufferWidth,p.framebufferHeight,{format:$n,type:Ei,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(u),l=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function P(q){for(let W=0;W<q.removed.length;W++){let X=q.removed[W],me=M.indexOf(X);me>=0&&(M[me]=null,b[me].disconnect(X))}for(let W=0;W<q.added.length;W++){let X=q.added[W],me=M.indexOf(X);if(me===-1){for(let ue=0;ue<b.length;ue++)if(ue>=M.length){M.push(X),me=ue;break}else if(M[ue]===null){M[ue]=X,me=ue;break}if(me===-1)break}let Q=b[me];Q&&Q.connect(X)}}let N=new G,H=new G;function V(q,W,X){N.setFromMatrixPosition(W.matrixWorld),H.setFromMatrixPosition(X.matrixWorld);let me=N.distanceTo(H),Q=W.projectionMatrix.elements,ue=X.projectionMatrix.elements,Pe=Q[14]/(Q[10]-1),D=Q[14]/(Q[10]+1),We=(Q[9]+1)/Q[5],Fe=(Q[9]-1)/Q[5],Oe=(Q[8]-1)/Q[0],ve=(ue[8]+1)/ue[0],Le=Pe*Oe,ge=Pe*ve,Ne=me/(-Oe+ve),st=Ne*-Oe;if(W.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(st),q.translateZ(Ne),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Q[10]===-1)q.projectionMatrix.copy(W.projectionMatrix),q.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let ft=Pe+Ne,F=D+Ne,R=Le-st,K=ge+(me-st),re=We*D/F*ft,de=Fe*D/F*ft;q.projectionMatrix.makePerspective(R,K,re,de,ft,F),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function U(q,W){W===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(W.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let W=q.near,X=q.far;m.texture!==null&&(m.depthNear>0&&(W=m.depthNear),m.depthFar>0&&(X=m.depthFar)),C.near=w.near=x.near=W,C.far=w.far=x.far=X,(k!==C.near||B!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),k=C.near,B=C.far),C.layers.mask=q.layers.mask|6,x.layers.mask=C.layers.mask&3,w.layers.mask=C.layers.mask&5;let me=q.parent,Q=C.cameras;U(C,me);for(let ue=0;ue<Q.length;ue++)U(Q[ue],me);Q.length===2?V(C,x,w):C.projectionMatrix.copy(x.projectionMatrix),se(q,C,me)};function se(q,W,X){X===null?q.matrix.copy(W.matrixWorld):(q.matrix.copy(X.matrixWorld),q.matrix.invert(),q.matrix.multiply(W.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(W.projectionMatrix),q.projectionMatrixInverse.copy(W.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=qs*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&p===null))return u},this.setFoveation=function(q){u=q,f!==null&&(f.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(q){return d[q]};let pe=null;function j(q,W){if(c=W.getViewerPose(l||a),g=W,c!==null){let X=c.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let me=!1;X.length!==C.cameras.length&&(C.cameras.length=0,me=!0);for(let D=0;D<X.length;D++){let We=X[D],Fe=null;if(p!==null)Fe=p.getViewport(We);else{let ve=h.getViewSubImage(f,We);Fe=ve.viewport,D===0&&(e.setRenderTargetTextures(v,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(v))}let Oe=A[D];Oe===void 0&&(Oe=new Sn,Oe.layers.enable(D),Oe.viewport=new At,A[D]=Oe),Oe.matrix.fromArray(We.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(We.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),D===0&&(C.matrix.copy(Oe.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),me===!0&&C.cameras.push(Oe)}let Q=r.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){h=i.getBinding();let D=h.getDepthInformation(X[0]);D&&D.isValid&&D.texture&&m.init(D,r.renderState)}if(Q&&Q.includes("camera-access")&&y){e.state.unbindTexture(),h=i.getBinding();for(let D=0;D<X.length;D++){let We=X[D].camera;if(We){let Fe=d[We];Fe||(Fe=new ja,d[We]=Fe);let Oe=h.getCameraImage(We);Fe.sourceTexture=Oe}}}}for(let X=0;X<b.length;X++){let me=M[X],Q=b[X];me!==null&&Q!==void 0&&Q.update(me,W,l||a)}pe&&pe(q,W),W.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:W}),g=null}let ne=new wm;ne.setAnimationLoop(j),this.setAnimationLoop=function(q){pe=q},this.dispose=function(){}}},cs=new hi,u3=new kt;Bc=class{constructor(e={}){let{canvas:t=Yp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),y=new Int32Array(4),m=null,d=null,T=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=tr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,b=!1;this._outputColorSpace=In;let M=0,S=0,E=null,x=-1,w=null,A=new At,C=new At,k=null,B=new be(0),O=0,I=t.width,P=t.height,N=1,H=null,V=null,U=new At(0,0,I,P),se=new At(0,0,I,P),pe=!1,j=new Ya,ne=!1,q=!1,W=new kt,X=new G,me=new At,Q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ue=!1;function Pe(){return E===null?N:1}let D=i;function We(L,Z){return t.getContext(L,Z)}try{let L={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:u,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",oe,!1),D===null){let Z="webgl2";if(D=We(Z,L),D===null)throw We(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Fe,Oe,ve,Le,ge,Ne,st,ft,F,R,K,re,de,ce,ze,_e,Ue,He,Me,Ce,Y,ee,te,ye;function z(){Fe=new Lb(D),Fe.init(),ee=new o3(D,Fe),Oe=new wb(D,Fe,e,ee),ve=new s3(D,Fe),Oe.reversedDepthBuffer&&f&&ve.buffers.depth.setReversed(!0),Le=new Ib(D),ge=new qx,Ne=new a3(D,Fe,ve,ge,Oe,ee,Le),st=new Tb(v),ft=new Rb(v),F=new O2(D),te=new _b(D,F),R=new kb(D,F,Le,te),K=new Fb(D,R,F,Le),Me=new Db(D,Oe,Ne),_e=new Sb(ge),re=new Xx(v,st,ft,Fe,Oe,te,_e),de=new h3(v,ge),ce=new Qx,ze=new e3(Fe),He=new xb(v,st,ft,ve,K,p,u),Ue=new i3(v,K,Oe),ye=new f3(D,Le,Oe,ve),Ce=new Mb(D,Fe,Le),Y=new Pb(D,Fe,Le),Le.programs=re.programs,v.capabilities=Oe,v.extensions=Fe,v.properties=ge,v.renderLists=ce,v.shadowMap=Ue,v.state=ve,v.info=Le}z();let he=new sf(v,D);this.xr=he,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let L=Fe.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Fe.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(L){L!==void 0&&(N=L,this.setSize(I,P,!1))},this.getSize=function(L){return L.set(I,P)},this.setSize=function(L,Z,ae=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=L,P=Z,t.width=Math.floor(L*N),t.height=Math.floor(Z*N),ae===!0&&(t.style.width=L+"px",t.style.height=Z+"px"),this.setViewport(0,0,L,Z)},this.getDrawingBufferSize=function(L){return L.set(I*N,P*N).floor()},this.setDrawingBufferSize=function(L,Z,ae){I=L,P=Z,N=ae,t.width=Math.floor(L*ae),t.height=Math.floor(Z*ae),this.setViewport(0,0,L,Z)},this.getCurrentViewport=function(L){return L.copy(A)},this.getViewport=function(L){return L.copy(U)},this.setViewport=function(L,Z,ae,le){L.isVector4?U.set(L.x,L.y,L.z,L.w):U.set(L,Z,ae,le),ve.viewport(A.copy(U).multiplyScalar(N).round())},this.getScissor=function(L){return L.copy(se)},this.setScissor=function(L,Z,ae,le){L.isVector4?se.set(L.x,L.y,L.z,L.w):se.set(L,Z,ae,le),ve.scissor(C.copy(se).multiplyScalar(N).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(L){ve.setScissorTest(pe=L)},this.setOpaqueSort=function(L){H=L},this.setTransparentSort=function(L){V=L},this.getClearColor=function(L){return L.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor(...arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha(...arguments)},this.clear=function(L=!0,Z=!0,ae=!0){let le=0;if(L){let $=!1;if(E!==null){let we=E.texture.format;$=we===sc||we===rc||we===ic}if($){let we=E.texture.type,Re=we===Ei||we===Sr||we===ea||we===na||we===tc||we===nc,Be=He.getClearColor(),Ie=He.getClearAlpha(),Ye=Be.r,je=Be.g,Xe=Be.b;Re?(g[0]=Ye,g[1]=je,g[2]=Xe,g[3]=Ie,D.clearBufferuiv(D.COLOR,0,g)):(y[0]=Ye,y[1]=je,y[2]=Xe,y[3]=Ie,D.clearBufferiv(D.COLOR,0,y))}else le|=D.COLOR_BUFFER_BIT}Z&&(le|=D.DEPTH_BUFFER_BIT),ae&&(le|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),He.dispose(),ce.dispose(),ze.dispose(),ge.dispose(),st.dispose(),ft.dispose(),K.dispose(),te.dispose(),ye.dispose(),re.dispose(),he.dispose(),he.removeEventListener("sessionstart",Pt),he.removeEventListener("sessionend",Aa),xi.stop()};function fe(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let L=Le.autoReset,Z=Ue.enabled,ae=Ue.autoUpdate,le=Ue.needsUpdate,$=Ue.type;z(),Le.autoReset=L,Ue.enabled=Z,Ue.autoUpdate=ae,Ue.needsUpdate=le,Ue.type=$}function oe(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ie(L){let Z=L.target;Z.removeEventListener("dispose",ie),Te(Z)}function Te(L){Ve(L),ge.remove(L)}function Ve(L){let Z=ge.get(L).programs;Z!==void 0&&(Z.forEach(function(ae){re.releaseProgram(ae)}),L.isShaderMaterial&&re.releaseShaderCache(L))}this.renderBufferDirect=function(L,Z,ae,le,$,we){Z===null&&(Z=Q);let Re=$.isMesh&&$.matrixWorld.determinant()<0,Be=Z1(L,Z,ae,le,$);ve.setMaterial(le,Re);let Ie=ae.index,Ye=1;if(le.wireframe===!0){if(Ie=R.getWireframeAttribute(ae),Ie===void 0)return;Ye=2}let je=ae.drawRange,Xe=ae.attributes.position,nt=je.start*Ye,vt=(je.start+je.count)*Ye;we!==null&&(nt=Math.max(nt,we.start*Ye),vt=Math.min(vt,(we.start+we.count)*Ye)),Ie!==null?(nt=Math.max(nt,0),vt=Math.min(vt,Ie.count)):Xe!=null&&(nt=Math.max(nt,0),vt=Math.min(vt,Xe.count));let It=vt-nt;if(It<0||It===1/0)return;te.setup($,le,Be,ae,Ie);let _t,yt=Ce;if(Ie!==null&&(_t=F.get(Ie),yt=Y,yt.setIndex(_t)),$.isMesh)le.wireframe===!0?(ve.setLineWidth(le.wireframeLinewidth*Pe()),yt.setMode(D.LINES)):yt.setMode(D.TRIANGLES);else if($.isLine){let qe=le.linewidth;qe===void 0&&(qe=1),ve.setLineWidth(qe*Pe()),$.isLineSegments?yt.setMode(D.LINES):$.isLineLoop?yt.setMode(D.LINE_LOOP):yt.setMode(D.LINE_STRIP)}else $.isPoints?yt.setMode(D.POINTS):$.isSprite&&yt.setMode(D.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Zs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(Fe.get("WEBGL_multi_draw"))yt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let qe=$._multiDrawStarts,Rt=$._multiDrawCounts,ht=$._multiDrawCount,Cn=Ie?F.get(Ie).bytesPerElement:1,Cs=ge.get(le).currentProgram.getUniforms();for(let Rn=0;Rn<ht;Rn++)Cs.setValue(D,"_gl_DrawID",Rn),yt.render(qe[Rn]/Cn,Rt[Rn])}else if($.isInstancedMesh)yt.renderInstances(nt,It,$.count);else if(ae.isInstancedBufferGeometry){let qe=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Rt=Math.min(ae.instanceCount,qe);yt.renderInstances(nt,It,Rt)}else yt.render(nt,It)};function Ge(L,Z,ae){L.transparent===!0&&L.side===pt&&L.forceSinglePass===!1?(L.side=hn,L.needsUpdate=!0,Ho(L,Z,ae),L.side=Ji,L.needsUpdate=!0,Ho(L,Z,ae),L.side=pt):Ho(L,Z,ae)}this.compile=function(L,Z,ae=null){ae===null&&(ae=L),d=ze.get(ae),d.init(Z),_.push(d),ae.traverseVisible(function($){$.isLight&&$.layers.test(Z.layers)&&(d.pushLight($),$.castShadow&&d.pushShadow($))}),L!==ae&&L.traverseVisible(function($){$.isLight&&$.layers.test(Z.layers)&&(d.pushLight($),$.castShadow&&d.pushShadow($))}),d.setupLights();let le=new Set;return L.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let we=$.material;if(we)if(Array.isArray(we))for(let Re=0;Re<we.length;Re++){let Be=we[Re];Ge(Be,ae,$),le.add(Be)}else Ge(we,ae,$),le.add(we)}),d=_.pop(),le},this.compileAsync=function(L,Z,ae=null){let le=this.compile(L,Z,ae);return new Promise($=>{function we(){if(le.forEach(function(Re){ge.get(Re).currentProgram.isReady()&&le.delete(Re)}),le.size===0){$(L);return}setTimeout(we,10)}Fe.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let $e=null;function xt(L){$e&&$e(L)}function Pt(){xi.stop()}function Aa(){xi.start()}let xi=new wm;xi.setAnimationLoop(xt),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(L){$e=L,he.setAnimationLoop(L),L===null?xi.stop():xi.start()},he.addEventListener("sessionstart",Pt),he.addEventListener("sessionend",Aa),this.render=function(L,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(Z),Z=he.getCamera()),L.isScene===!0&&L.onBeforeRender(v,L,Z,E),d=ze.get(L,_.length),d.init(Z),_.push(d),W.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),j.setFromProjectionMatrix(W,ci,Z.reversedDepth),q=this.localClippingEnabled,ne=_e.init(this.clippingPlanes,q),m=ce.get(L,T.length),m.init(),T.push(m),he.enabled===!0&&he.isPresenting===!0){let we=v.xr.getDepthSensingMesh();we!==null&&Es(we,Z,-1/0,v.sortObjects)}Es(L,Z,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(H,V),ue=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,ue&&He.addToRenderList(m,L),this.info.render.frame++,ne===!0&&_e.beginShadows();let ae=d.state.shadowsArray;Ue.render(ae,L,Z),ne===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();let le=m.opaque,$=m.transmissive;if(d.setupLights(),Z.isArrayCamera){let we=Z.cameras;if($.length>0)for(let Re=0,Be=we.length;Re<Be;Re++){let Ie=we[Re];Ea(le,$,L,Ie)}ue&&He.render(L);for(let Re=0,Be=we.length;Re<Be;Re++){let Ie=we[Re];zo(m,L,Ie,Ie.viewport)}}else $.length>0&&Ea(le,$,L,Z),ue&&He.render(L),zo(m,L,Z);E!==null&&S===0&&(Ne.updateMultisampleRenderTarget(E),Ne.updateRenderTargetMipmap(E)),L.isScene===!0&&L.onAfterRender(v,L,Z),te.resetDefaultState(),x=-1,w=null,_.pop(),_.length>0?(d=_[_.length-1],ne===!0&&_e.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function Es(L,Z,ae,le){if(L.visible===!1)return;if(L.layers.test(Z.layers)){if(L.isGroup)ae=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Z);else if(L.isLight)d.pushLight(L),L.castShadow&&d.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||j.intersectsSprite(L)){le&&me.setFromMatrixPosition(L.matrixWorld).applyMatrix4(W);let Re=K.update(L),Be=L.material;Be.visible&&m.push(L,Re,Be,ae,me.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||j.intersectsObject(L))){let Re=K.update(L),Be=L.material;if(le&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),me.copy(L.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),me.copy(Re.boundingSphere.center)),me.applyMatrix4(L.matrixWorld).applyMatrix4(W)),Array.isArray(Be)){let Ie=Re.groups;for(let Ye=0,je=Ie.length;Ye<je;Ye++){let Xe=Ie[Ye],nt=Be[Xe.materialIndex];nt&&nt.visible&&m.push(L,Re,nt,ae,me.z,Xe)}}else Be.visible&&m.push(L,Re,Be,ae,me.z,null)}}let we=L.children;for(let Re=0,Be=we.length;Re<Be;Re++)Es(we[Re],Z,ae,le)}function zo(L,Z,ae,le){let $=L.opaque,we=L.transmissive,Re=L.transparent;d.setupLightsView(ae),ne===!0&&_e.setGlobalState(v.clippingPlanes,ae),le&&ve.viewport(A.copy(le)),$.length>0&&Hr($,Z,ae),we.length>0&&Hr(we,Z,ae),Re.length>0&&Hr(Re,Z,ae),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Ea(L,Z,ae,le){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[le.id]===void 0&&(d.state.transmissionRenderTarget[le.id]=new Yn(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float")?ta:Ei,minFilter:Ai,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let we=d.state.transmissionRenderTarget[le.id],Re=le.viewport||A;we.setSize(Re.z*v.transmissionResolutionScale,Re.w*v.transmissionResolutionScale);let Be=v.getRenderTarget(),Ie=v.getActiveCubeFace(),Ye=v.getActiveMipmapLevel();v.setRenderTarget(we),v.getClearColor(B),O=v.getClearAlpha(),O<1&&v.setClearColor(16777215,.5),v.clear(),ue&&He.render(ae);let je=v.toneMapping;v.toneMapping=tr;let Xe=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),d.setupLightsView(le),ne===!0&&_e.setGlobalState(v.clippingPlanes,le),Hr(L,ae,le),Ne.updateMultisampleRenderTarget(we),Ne.updateRenderTargetMipmap(we),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let vt=0,It=Z.length;vt<It;vt++){let _t=Z[vt],yt=_t.object,qe=_t.geometry,Rt=_t.material,ht=_t.group;if(Rt.side===pt&&yt.layers.test(le.layers)){let Cn=Rt.side;Rt.side=hn,Rt.needsUpdate=!0,ur(yt,ae,le,qe,Rt,ht),Rt.side=Cn,Rt.needsUpdate=!0,nt=!0}}nt===!0&&(Ne.updateMultisampleRenderTarget(we),Ne.updateRenderTargetMipmap(we))}v.setRenderTarget(Be,Ie,Ye),v.setClearColor(B,O),Xe!==void 0&&(le.viewport=Xe),v.toneMapping=je}function Hr(L,Z,ae){let le=Z.isScene===!0?Z.overrideMaterial:null;for(let $=0,we=L.length;$<we;$++){let Re=L[$],Be=Re.object,Ie=Re.geometry,Ye=Re.group,je=Re.material;je.allowOverride===!0&&le!==null&&(je=le),Be.layers.test(ae.layers)&&ur(Be,Z,ae,Ie,je,Ye)}}function ur(L,Z,ae,le,$,we){L.onBeforeRender(v,Z,ae,le,$,we),L.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),$.onBeforeRender(v,Z,ae,le,L,we),$.transparent===!0&&$.side===pt&&$.forceSinglePass===!1?($.side=hn,$.needsUpdate=!0,v.renderBufferDirect(ae,Z,le,$,L,we),$.side=Ji,$.needsUpdate=!0,v.renderBufferDirect(ae,Z,le,$,L,we),$.side=pt):v.renderBufferDirect(ae,Z,le,$,L,we),L.onAfterRender(v,Z,ae,le,$,we)}function Ho(L,Z,ae){Z.isScene!==!0&&(Z=Q);let le=ge.get(L),$=d.state.lights,we=d.state.shadowsArray,Re=$.state.version,Be=re.getParameters(L,$.state,we,Z,ae),Ie=re.getProgramCacheKey(Be),Ye=le.programs;le.environment=L.isMeshStandardMaterial?Z.environment:null,le.fog=Z.fog,le.envMap=(L.isMeshStandardMaterial?ft:st).get(L.envMap||le.environment),le.envMapRotation=le.environment!==null&&L.envMap===null?Z.environmentRotation:L.envMapRotation,Ye===void 0&&(L.addEventListener("dispose",ie),Ye=new Map,le.programs=Ye);let je=Ye.get(Ie);if(je!==void 0){if(le.currentProgram===je&&le.lightsStateVersion===Re)return td(L,Be),je}else Be.uniforms=re.getUniforms(L),L.onBeforeCompile(Be,v),je=re.acquireProgram(Be,Ie),Ye.set(Ie,je),le.uniforms=Be.uniforms;let Xe=le.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Xe.clippingPlanes=_e.uniform),td(L,Be),le.needsLights=Y1(L),le.lightsStateVersion=Re,le.needsLights&&(Xe.ambientLightColor.value=$.state.ambient,Xe.lightProbe.value=$.state.probe,Xe.directionalLights.value=$.state.directional,Xe.directionalLightShadows.value=$.state.directionalShadow,Xe.spotLights.value=$.state.spot,Xe.spotLightShadows.value=$.state.spotShadow,Xe.rectAreaLights.value=$.state.rectArea,Xe.ltc_1.value=$.state.rectAreaLTC1,Xe.ltc_2.value=$.state.rectAreaLTC2,Xe.pointLights.value=$.state.point,Xe.pointLightShadows.value=$.state.pointShadow,Xe.hemisphereLights.value=$.state.hemi,Xe.directionalShadowMap.value=$.state.directionalShadowMap,Xe.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Xe.spotShadowMap.value=$.state.spotShadowMap,Xe.spotLightMatrix.value=$.state.spotLightMatrix,Xe.spotLightMap.value=$.state.spotLightMap,Xe.pointShadowMap.value=$.state.pointShadowMap,Xe.pointShadowMatrix.value=$.state.pointShadowMatrix),le.currentProgram=je,le.uniformsList=null,je}function ed(L){if(L.uniformsList===null){let Z=L.currentProgram.getUniforms();L.uniformsList=oa.seqWithValue(Z.seq,L.uniforms)}return L.uniformsList}function td(L,Z){let ae=ge.get(L);ae.outputColorSpace=Z.outputColorSpace,ae.batching=Z.batching,ae.batchingColor=Z.batchingColor,ae.instancing=Z.instancing,ae.instancingColor=Z.instancingColor,ae.instancingMorph=Z.instancingMorph,ae.skinning=Z.skinning,ae.morphTargets=Z.morphTargets,ae.morphNormals=Z.morphNormals,ae.morphColors=Z.morphColors,ae.morphTargetsCount=Z.morphTargetsCount,ae.numClippingPlanes=Z.numClippingPlanes,ae.numIntersection=Z.numClipIntersection,ae.vertexAlphas=Z.vertexAlphas,ae.vertexTangents=Z.vertexTangents,ae.toneMapping=Z.toneMapping}function Z1(L,Z,ae,le,$){Z.isScene!==!0&&(Z=Q),Ne.resetTextureUnits();let we=Z.fog,Re=le.isMeshStandardMaterial?Z.environment:null,Be=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:ns,Ie=(le.isMeshStandardMaterial?ft:st).get(le.envMap||Re),Ye=le.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,je=!!ae.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),Xe=!!ae.morphAttributes.position,nt=!!ae.morphAttributes.normal,vt=!!ae.morphAttributes.color,It=tr;le.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(It=v.toneMapping);let _t=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,yt=_t!==void 0?_t.length:0,qe=ge.get(le),Rt=d.state.lights;if(ne===!0&&(q===!0||L!==w)){let on=L===w&&le.id===x;_e.setState(le,L,on)}let ht=!1;le.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==Rt.state.version||qe.outputColorSpace!==Be||$.isBatchedMesh&&qe.batching===!1||!$.isBatchedMesh&&qe.batching===!0||$.isBatchedMesh&&qe.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&qe.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&qe.instancing===!1||!$.isInstancedMesh&&qe.instancing===!0||$.isSkinnedMesh&&qe.skinning===!1||!$.isSkinnedMesh&&qe.skinning===!0||$.isInstancedMesh&&qe.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&qe.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&qe.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&qe.instancingMorph===!1&&$.morphTexture!==null||qe.envMap!==Ie||le.fog===!0&&qe.fog!==we||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==_e.numPlanes||qe.numIntersection!==_e.numIntersection)||qe.vertexAlphas!==Ye||qe.vertexTangents!==je||qe.morphTargets!==Xe||qe.morphNormals!==nt||qe.morphColors!==vt||qe.toneMapping!==It||qe.morphTargetsCount!==yt)&&(ht=!0):(ht=!0,qe.__version=le.version);let Cn=qe.currentProgram;ht===!0&&(Cn=Ho(le,Z,$));let Cs=!1,Rn=!1,Ca=!1,Lt=Cn.getUniforms(),Wn=qe.uniforms;if(ve.useProgram(Cn.program)&&(Cs=!0,Rn=!0,Ca=!0),le.id!==x&&(x=le.id,Rn=!0),Cs||w!==L){ve.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Lt.setValue(D,"projectionMatrix",L.projectionMatrix),Lt.setValue(D,"viewMatrix",L.matrixWorldInverse);let Mn=Lt.map.cameraPosition;Mn!==void 0&&Mn.setValue(D,X.setFromMatrixPosition(L.matrixWorld)),Oe.logarithmicDepthBuffer&&Lt.setValue(D,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&Lt.setValue(D,"isOrthographic",L.isOrthographicCamera===!0),w!==L&&(w=L,Rn=!0,Ca=!0)}if($.isSkinnedMesh){Lt.setOptional(D,$,"bindMatrix"),Lt.setOptional(D,$,"bindMatrixInverse");let on=$.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Lt.setValue(D,"boneTexture",on.boneTexture,Ne))}$.isBatchedMesh&&(Lt.setOptional(D,$,"batchingTexture"),Lt.setValue(D,"batchingTexture",$._matricesTexture,Ne),Lt.setOptional(D,$,"batchingIdTexture"),Lt.setValue(D,"batchingIdTexture",$._indirectTexture,Ne),Lt.setOptional(D,$,"batchingColorTexture"),$._colorsTexture!==null&&Lt.setValue(D,"batchingColorTexture",$._colorsTexture,Ne));let Xn=ae.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&Me.update($,ae,Cn),(Rn||qe.receiveShadow!==$.receiveShadow)&&(qe.receiveShadow=$.receiveShadow,Lt.setValue(D,"receiveShadow",$.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(Wn.envMap.value=Ie,Wn.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),le.isMeshStandardMaterial&&le.envMap===null&&Z.environment!==null&&(Wn.envMapIntensity.value=Z.environmentIntensity),Rn&&(Lt.setValue(D,"toneMappingExposure",v.toneMappingExposure),qe.needsLights&&Q1(Wn,Ca),we&&le.fog===!0&&de.refreshFogUniforms(Wn,we),de.refreshMaterialUniforms(Wn,le,N,P,d.state.transmissionRenderTarget[L.id]),oa.upload(D,ed(qe),Wn,Ne)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(oa.upload(D,ed(qe),Wn,Ne),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&Lt.setValue(D,"center",$.center),Lt.setValue(D,"modelViewMatrix",$.modelViewMatrix),Lt.setValue(D,"normalMatrix",$.normalMatrix),Lt.setValue(D,"modelMatrix",$.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){let on=le.uniformsGroups;for(let Mn=0,gu=on.length;Mn<gu;Mn++){let Vr=on[Mn];ye.update(Vr,Cn),ye.bind(Vr,Cn)}}return Cn}function Q1(L,Z){L.ambientLightColor.needsUpdate=Z,L.lightProbe.needsUpdate=Z,L.directionalLights.needsUpdate=Z,L.directionalLightShadows.needsUpdate=Z,L.pointLights.needsUpdate=Z,L.pointLightShadows.needsUpdate=Z,L.spotLights.needsUpdate=Z,L.spotLightShadows.needsUpdate=Z,L.rectAreaLights.needsUpdate=Z,L.hemisphereLights.needsUpdate=Z}function Y1(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(L,Z,ae){let le=ge.get(L);le.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),ge.get(L.texture).__webglTexture=Z,ge.get(L.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:ae,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,Z){let ae=ge.get(L);ae.__webglFramebuffer=Z,ae.__useDefaultFramebuffer=Z===void 0};let $1=D.createFramebuffer();this.setRenderTarget=function(L,Z=0,ae=0){E=L,M=Z,S=ae;let le=!0,$=null,we=!1,Re=!1;if(L){let Ie=ge.get(L);if(Ie.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(D.FRAMEBUFFER,null),le=!1;else if(Ie.__webglFramebuffer===void 0)Ne.setupRenderTarget(L);else if(Ie.__hasExternalTextures)Ne.rebindTextures(L,ge.get(L.texture).__webglTexture,ge.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Xe=L.depthTexture;if(Ie.__boundDepthTexture!==Xe){if(Xe!==null&&ge.has(Xe)&&(L.width!==Xe.image.width||L.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(L)}}let Ye=L.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Re=!0);let je=ge.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(je[Z])?$=je[Z][ae]:$=je[Z],we=!0):L.samples>0&&Ne.useMultisampledRTT(L)===!1?$=ge.get(L).__webglMultisampledFramebuffer:Array.isArray(je)?$=je[ae]:$=je,A.copy(L.viewport),C.copy(L.scissor),k=L.scissorTest}else A.copy(U).multiplyScalar(N).floor(),C.copy(se).multiplyScalar(N).floor(),k=pe;if(ae!==0&&($=$1),ve.bindFramebuffer(D.FRAMEBUFFER,$)&&le&&ve.drawBuffers(L,$),ve.viewport(A),ve.scissor(C),ve.setScissorTest(k),we){let Ie=ge.get(L.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ie.__webglTexture,ae)}else if(Re){let Ie=Z;for(let Ye=0;Ye<L.textures.length;Ye++){let je=ge.get(L.textures[Ye]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ye,je.__webglTexture,ae,Ie)}}else if(L!==null&&ae!==0){let Ie=ge.get(L.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ie.__webglTexture,ae)}x=-1},this.readRenderTargetPixels=function(L,Z,ae,le,$,we,Re,Be=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=ge.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Re!==void 0&&(Ie=Ie[Re]),Ie){ve.bindFramebuffer(D.FRAMEBUFFER,Ie);try{let Ye=L.textures[Be],je=Ye.format,Xe=Ye.type;if(!Oe.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Oe.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=L.width-le&&ae>=0&&ae<=L.height-$&&(L.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Be),D.readPixels(Z,ae,le,$,ee.convert(je),ee.convert(Xe),we))}finally{let Ye=E!==null?ge.get(E).__webglFramebuffer:null;ve.bindFramebuffer(D.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(L,Z,ae,le,$,we,Re,Be=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=ge.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Re!==void 0&&(Ie=Ie[Re]),Ie)if(Z>=0&&Z<=L.width-le&&ae>=0&&ae<=L.height-$){ve.bindFramebuffer(D.FRAMEBUFFER,Ie);let Ye=L.textures[Be],je=Ye.format,Xe=Ye.type;if(!Oe.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Oe.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,nt),D.bufferData(D.PIXEL_PACK_BUFFER,we.byteLength,D.STREAM_READ),L.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Be),D.readPixels(Z,ae,le,$,ee.convert(je),ee.convert(Xe),0);let vt=E!==null?ge.get(E).__webglFramebuffer:null;ve.bindFramebuffer(D.FRAMEBUFFER,vt);let It=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await $p(D,It,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,nt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,we),D.deleteBuffer(nt),D.deleteSync(It),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,Z=null,ae=0){let le=Math.pow(2,-ae),$=Math.floor(L.image.width*le),we=Math.floor(L.image.height*le),Re=Z!==null?Z.x:0,Be=Z!==null?Z.y:0;Ne.setTexture2D(L,0),D.copyTexSubImage2D(D.TEXTURE_2D,ae,0,0,Re,Be,$,we),ve.unbindTexture()};let j1=D.createFramebuffer(),J1=D.createFramebuffer();this.copyTextureToTexture=function(L,Z,ae=null,le=null,$=0,we=null){we===null&&($!==0?(Zs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),we=$,$=0):we=0);let Re,Be,Ie,Ye,je,Xe,nt,vt,It,_t=L.isCompressedTexture?L.mipmaps[we]:L.image;if(ae!==null)Re=ae.max.x-ae.min.x,Be=ae.max.y-ae.min.y,Ie=ae.isBox3?ae.max.z-ae.min.z:1,Ye=ae.min.x,je=ae.min.y,Xe=ae.isBox3?ae.min.z:0;else{let Xn=Math.pow(2,-$);Re=Math.floor(_t.width*Xn),Be=Math.floor(_t.height*Xn),L.isDataArrayTexture?Ie=_t.depth:L.isData3DTexture?Ie=Math.floor(_t.depth*Xn):Ie=1,Ye=0,je=0,Xe=0}le!==null?(nt=le.x,vt=le.y,It=le.z):(nt=0,vt=0,It=0);let yt=ee.convert(Z.format),qe=ee.convert(Z.type),Rt;Z.isData3DTexture?(Ne.setTexture3D(Z,0),Rt=D.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(Ne.setTexture2DArray(Z,0),Rt=D.TEXTURE_2D_ARRAY):(Ne.setTexture2D(Z,0),Rt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,Z.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,Z.unpackAlignment);let ht=D.getParameter(D.UNPACK_ROW_LENGTH),Cn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Cs=D.getParameter(D.UNPACK_SKIP_PIXELS),Rn=D.getParameter(D.UNPACK_SKIP_ROWS),Ca=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,_t.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,_t.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ye),D.pixelStorei(D.UNPACK_SKIP_ROWS,je),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Xe);let Lt=L.isDataArrayTexture||L.isData3DTexture,Wn=Z.isDataArrayTexture||Z.isData3DTexture;if(L.isDepthTexture){let Xn=ge.get(L),on=ge.get(Z),Mn=ge.get(Xn.__renderTarget),gu=ge.get(on.__renderTarget);ve.bindFramebuffer(D.READ_FRAMEBUFFER,Mn.__webglFramebuffer),ve.bindFramebuffer(D.DRAW_FRAMEBUFFER,gu.__webglFramebuffer);for(let Vr=0;Vr<Ie;Vr++)Lt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ge.get(L).__webglTexture,$,Xe+Vr),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ge.get(Z).__webglTexture,we,It+Vr)),D.blitFramebuffer(Ye,je,Re,Be,nt,vt,Re,Be,D.DEPTH_BUFFER_BIT,D.NEAREST);ve.bindFramebuffer(D.READ_FRAMEBUFFER,null),ve.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if($!==0||L.isRenderTargetTexture||ge.has(L)){let Xn=ge.get(L),on=ge.get(Z);ve.bindFramebuffer(D.READ_FRAMEBUFFER,j1),ve.bindFramebuffer(D.DRAW_FRAMEBUFFER,J1);for(let Mn=0;Mn<Ie;Mn++)Lt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Xn.__webglTexture,$,Xe+Mn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Xn.__webglTexture,$),Wn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,on.__webglTexture,we,It+Mn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,on.__webglTexture,we),$!==0?D.blitFramebuffer(Ye,je,Re,Be,nt,vt,Re,Be,D.COLOR_BUFFER_BIT,D.NEAREST):Wn?D.copyTexSubImage3D(Rt,we,nt,vt,It+Mn,Ye,je,Re,Be):D.copyTexSubImage2D(Rt,we,nt,vt,Ye,je,Re,Be);ve.bindFramebuffer(D.READ_FRAMEBUFFER,null),ve.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Wn?L.isDataTexture||L.isData3DTexture?D.texSubImage3D(Rt,we,nt,vt,It,Re,Be,Ie,yt,qe,_t.data):Z.isCompressedArrayTexture?D.compressedTexSubImage3D(Rt,we,nt,vt,It,Re,Be,Ie,yt,_t.data):D.texSubImage3D(Rt,we,nt,vt,It,Re,Be,Ie,yt,qe,_t):L.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,we,nt,vt,Re,Be,yt,qe,_t.data):L.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,we,nt,vt,_t.width,_t.height,yt,_t.data):D.texSubImage2D(D.TEXTURE_2D,we,nt,vt,Re,Be,yt,qe,_t);D.pixelStorei(D.UNPACK_ROW_LENGTH,ht),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Cn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Cs),D.pixelStorei(D.UNPACK_SKIP_ROWS,Rn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ca),we===0&&Z.generateMipmaps&&D.generateMipmap(Rt),ve.unbindTexture()},this.initRenderTarget=function(L){ge.get(L).__webglFramebuffer===void 0&&Ne.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Ne.setTextureCube(L,0):L.isData3DTexture?Ne.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Ne.setTexture2DArray(L,0):Ne.setTexture2D(L,0),ve.unbindTexture()},this.resetState=function(){M=0,S=0,E=null,ve.reset(),te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}});function lo(n,e){let t=ds(n.length-2,Math.floor(e)),i=e-t,r=n[pn(0,t-1)],s=n[t],a=n[t+1],o=n[ds(n.length-1,t+2)];return s.map((u,l)=>{let c=(a[l]-r[l])*.42,h=(o[l]-u)*.42,f=a[l]-u;return u+i*(c+i*(3*f-2*c-h+i*(c+h-2*f)))})}function uf(){let n=[],e=[],t=[],i=(a,o,u,l)=>{n.push(a,o,u),e.push(l.r,l.g,l.b)};function r(a,o,u,l=!1){let c=n.length/3;o.forEach((f,p)=>{let g=c+p*a;for(let y=0;y<a;y++){if(u(f,y*ua/a,i),!p)continue;let m=g+y,d=g+(y+1)%a;l?t.push(m-a,m,d,d,d-a,m-a):t.push(m-a,d-a,d,d,m,m-a)}});let h=n.length/3-a;for(let f=1;f<a-1;f++)l?t.push(c,c+f,c+f+1,h,h+f+1,h+f):t.push(c,c+f+1,c+f,h,h+f,h+f+1)}function s(a,o,u,l){let c=new Et;c.setAttribute("position",new it(n,3)),c.setAttribute("color",new it(e,3)),c.setIndex(t),c.translate(-u[0],-u[1],-u[2]),c.computeVertexNormals();let h=new at(c,l);return h.name=a,h.position.set(...u),o.add(h),h}return{sweep:r,mesh:s}}function Hc(n,e){return Array.from({length:(n.length-1)*e+1},(t,i)=>i/e)}function v3(n,e,t){let i=[[-1.72,1.74,-1.72,1.7,.024,1.2],[-1.53,2.16,-1.55,1.27,.49,1.2],[-1.17,2.45,-1.25,1.1,.73,1.23],[-.74,2.61,-.81,1.03,.88,1.26],[-.27,2.58,-.36,1.07,.85,1.23],[.16,2.5,.29,1.02,.8,1.22],[.54,2.48,.87,.95,.84,1.21],[.87,2.5,1.48,1.01,.93,1.16],[1.05,2.62,2.05,1.26,.91,1.04],[1.09,2.79,2.45,1.71,.8,.95],[1.08,3.01,2.48,2.3,.68,.89],[1.04,3.32,2.2,2.84,.565,.84],[1.09,3.63,2.13,3.29,.505,.84],[1.24,3.86,2.19,3.67,.47,.84],[1.43,4.02,2.1,3.93,.35,.81],[1.79,4.12,1.84,4.12,.025,.79]],r=e?24:40,s=e?5:8,a=Hc(i,e?2:3),o=[5.2,6.62,7.96,9.13,10.18,11.11,12.01,12.84];for(let l of o)a.push(l-.038,l,l+.075);a.sort((l,c)=>l-c);let u=uf();return u.sweep(r,a,(l,c,h)=>{let f=Math.round(c/ua*r),p=ds(f,r-f),g=lo(i,l)[5],y=p<=s,m=(f>r/2?-1:1)*(y?p*g/s:g+.018+(fs-g-.018)*(p-s-1)/(r/2-s-1)),d=ir(m),T=dn(m),_=fn((l-3)/4)*fn((14-l)/2)*pn(0,d),[v,b,M,S,E]=lo(i,l-.33*_),x=1,w=oo.clone().lerp(cf,.18+.2*pn(0,1-d)*.3);if(y){let C=o.reduce((B,O)=>ds(B,ca(l-O)),1),k=fn(1-C/.106)*(.22+.09*ca(T));x-=k*.046,w.copy(m3).lerp(Lm,k+.1*T*T)}else w.lerp(lf,.17+.23*pn(0,d)),w.multiplyScalar(1-.14*Rm(-((l-5)**2)/9)*ca(T));let A=.5+.5*d*x;h(v+(M-v)*A,b+(S-b)*A,E*T*x,w)},!0),u.mesh("Breast and neck",n,[0,1.94,0],t)}function Cm(n,e,t,i,r){let s=t>0,a=e?1.703:-.415,o=e?2.048:1.89,u=(e?.754:.675)*t,l=e?s?1.264:1.613:s?-1.12:-.79,c=e?1.1:.936,h=(e?.969:.874)*t,f=e?s?1.494:1.91:s?-1.245:-.78,p=.327,g=(e?1.014:.963)*t,y=e?1:.92,m=(e?"Front":"Hind")+(s?" R ":" L "),d=i?1:2;function T(I,P){let N=uf();return N.sweep(i?12:18,Hc(I,d),(H,V,U)=>{let[se,pe,j,ne,q,W=0]=lo(I,H),X=ir(V),me=dn(V),Q=H/(I.length-1),ue=oo.clone().lerp(lf,.08+.12*ir((Q-.37)*fs)),Pe=P==="arm"?.08+.12*pn(0,-me*t)+.35*fn((Q-.62)/.38):.08+.3*fn(1-Q*4)+.07*fn((Q-.74)*4);ue.lerp(cf,Pe),U(se+X*pn(.003,ne),pe+W*X,j+me*pn(.003,q),ue)}),N}let _=T(e?[[a-.075,o+.432,u,.014,.014,0],[a-.051,o+.382,u,.21,.19,0],[a-.024,o+.29,u,.389,.349,0],[a-.008,o+.11,u,.485,.44,.024],[a,o-.11,u+t*.034,.527,.466,.044],[a+(l-a)*.247,o-.341,u+t*.081,.495,.42,.068],[a+(l-a)*.743,c+.316,h-t*.062,.397,.37,.071],[l+.016,c+.095,h,.404,.381,.038],[l,c-.061,h,.346,.353,0],[l,c-.22,h,.228,.244,0],[l,c-.299,h,.015,.015,0]]:[[a,o+.507,u,.013,.016,0],[a,o+.448,u,.29,.263,.035],[a,o+.295,u,.525,.407,.094],[a,o+.061,u,.64,.494,.15],[a-.069,o-.226,u+t*.083,.648,.528,.175],[a+(l-a)*.389,o-.52,u+t*.144,.619,.508,.158],[a+(l-a)*.594,c+.213,h+t*.048,.516,.452,.156],[l+.181,c+.042,h+t*.027,.408,.388,.104],[l+.108,c-.128,h+t*.011,.283,.284,.053],[l,c-.216,h,.013,.014,0]],"arm").mesh(m+"upper",n,[a,o,u],r),v=f-(e?.115:.089),b=T([[l,c+.32,h,.015,.013,0],[l,c+.264,h,.2*y,.2*y,0],[l,c+.156,h,.343*y,.333*y,0],[l,c-.005,h,.391*y,.391*y,0],[l+(v-l)*.265,c-.148,h+(g-h)*.32,.411*y,.407*y,0],[l+(v-l)*.706,p+.263,h+(g-h)*.712,.407*y,.395*y,0],[v,p+.091,g,.394*y,.409*y,0],[v,p-.044,g,.371*y,.372*y,0],[v,p-.162,g,.305*y,.322*y,0],[v,p-.216,g,.012,.012,0]],"shin").mesh(m+"shank",_,[l,c,h],r);b.position.sub(_.position);let M=uf(),S=[[-.052,.603,.015,.017],[-.049,.573,.241,.294],[-.011,.508,.418,.432],[.019,.407,.501,.508],[.051,.274,.558,.596],[.074,.151,.584,.631],[.074,.061,.556,.612],[.066,.013,.506,.553],[.064,.007,.13,.133]];M.sweep(i?24:44,Hc(S,d),(I,P,N)=>{let[H,V,U,se]=lo(S,I),pe=dn(P),j=ir(P),ne=Rm(-(((ca(pe)-.351)/.111)**2))*fn(j*2)*fn((I-1)*.71)*fn((7.9-I)/2.4),q=oo.clone().lerp(cf,.11+ne*.84+.39*fn((I-5)/2));q.lerp(lf,.09*(1-ne)),N(f+(H+U*j-.129*ne)*y,V*y*(1-.235*ne),g+se*pe*y,q)});let E=[[.004,.323,.01,.012],[.01,.294,.089,.086],[.022,.236,.148,.122],[.056,.163,.173,.139],[.112,.091,.165,.121],[.181,.034,.126,.076],[.237,.008,.076,.039],[.251,.005,.009,.007]];for(let I of[-1,0,1])M.sweep(i?8:12,Hc(E,d),(P,N,H)=>{let[V,U,se,pe]=lo(E,P),j=I?1.075:1.211,ne=(V+se*ir(N))*j,q=g3.clone().lerp(Lm,.06+.38*fn(-ir(N))+.17*fn((P-4)/2));H(f+y*((I?.348:.484)+ne),U*y*j-52e-5,g+y*(I*(.377+.206*ne)+pe*dn(N)*j),q)});let x=M.mesh(m+"paw",b,[f,p,g],r);x.position.sub(new G(l,c,h)),x.rotation.order="ZYX",x.rotation.y=-(e?.311:.384)*t;let w=new G(0,1,0);for(let I of[_,b,x]){let{normal:P,position:N,color:H}=I.geometry.attributes,V=new G,U=new G,se=new G,pe=new be,j=I===_?[a,o,u]:I===b?[l,c,h]:[f,p,g];for(let ne=0;ne<N.count;ne++){V.fromBufferAttribute(N,ne),I===x&&V.applyAxisAngle(w,x.rotation.y);let q=V.x+j[0],W=V.y+j[1],X=V.z+j[2];U.fromBufferAttribute(P,ne),pe.fromBufferAttribute(H,ne);let me=fn(1-pn(0,ca(W-c)-.11)/.28),Q=fn(1-pn(0,ca(W-p-.054)-.068)/.195);if(me>0&&(se.set(q-l,e?-.061:-(q-l)*.32,X-h).normalize(),U.lerp(se,me*.983).normalize(),pe.lerp(oo,me*.93)),Q>0&&H.getY(ne)<.4){let ue=Q*fn((.496-(q-f))/.29);se.set(q-v,.065+pn(0,q-v-.14)*.55,X-g).normalize(),I===x&&se.applyAxisAngle(w,-x.rotation.y),U.lerp(se,ue*.99).normalize(),pe.lerp(oo,ue*.934)}P.setXYZ(ne,U.x,U.y,U.z),H.setXYZ(ne,pe.r,pe.g,pe.b)}}let A=of(l-a,c-o),C=of(f-l,p-c),k=zc(c-o,l-a),B=zc(p-c,f-l);function O(I,P,N){let H=(N+(s?0:.5)+(e?0:.5))*ua,V=dn(H),U=0,se=0,pe=0,j=0;I==="walk"?(U=-.307*ir(H),se=.241*pn(0,V)**1.6,pe=-.23*pn(0,V)**2*ir(H),j=.027*dn(H*2)):I==="flight"?(U=e?-.34:-.46,se=(e?.55:.49)+.068*dn(H),pe=-.53+.092*V):I==="strike"?(j=-.109*dn(fs*N)**2,e&&s&&(se=.23*dn(fs*N)**4,U=.204*dn(fs*N)**4)):j=(e?.021:.009)*dn(P*ua/3);let ne=f+U-a,q=A+C-.006;_.position.y=ds(o+j,p+se+Math.sqrt(pn(.01,q*q-ne*ne)));let W=p+se-_.position.y,X=of(ne,W),me=zc(W,ne)-d3(pn(-1,ds(1,(A**2+X**2-C**2)/(2*A*X)))),Q=zc(W-A*dn(me),ne-A*ir(me));_.rotation.z=me-k,b.rotation.z=Q-B-_.rotation.z,x.rotation.z=pe-(Q-B)}return O}function km(n,e){let t=new Qt({vertexColors:!0,roughness:.61,side:pt}),i=v3(n,e,t),r=[-1,1].flatMap(a=>[Cm(n,!0,a,e,t),Cm(n,!1,a,e,t)]),s=new Wt;return s.name="Neck joint",s.position.set(1.69,3.55-1.94,0),i.add(s),{anchor:s,pose(a,o,u){let l=dn(o*ua/3),c=a==="strike"?dn(fs*u)**2:0,h=a==="idle"?l:0;i.scale.set(1+.003*h,1+.01*h-.013*c,1+.016*h),i.position.y=1.94-.057*c+(a==="walk"?.027*dn(u*ua*2):0);for(let f of r)f(a,o,u)}}}var dn,ir,fs,ds,pn,ca,Rm,of,zc,d3,ua,p3,fn,oo,lf,cf,m3,Lm,g3,Pm=Ze(()=>{Nn();({sin:dn,cos:ir,PI:fs,min:ds,max:pn,abs:ca,exp:Rm,hypot:of,atan2:zc,acos:d3}=Math),ua=fs*2,p3=n=>pn(0,ds(1,n)),fn=n=>(n=p3(n),n*n*(3-2*n)),oo=new be(14434352),lf=new be(15882547),cf=new be(11413296),m3=new be(16764551),Lm=new be(14583614),g3=new be(16770220)});function b3(n){let e=[],t=[],i=[],r=(y,m)=>{let d=e.length/3;return e.push(y.x-fa[0],y.y-fa[1],y.z-fa[2]),t.push(m.r,m.g,m.b),d};function s(y,m,d,T){i.push(y,m,d,y,d,T)}function a(y,m,d,T=!1){let _=new G(0,0,1),v=0;for(let b=0;b<y.length;b++){let M=(y[b+1]||y[b]).clone().sub(y[b-1]||y[b]).normalize(),S=new G().crossVectors(_,M).normalize();_.crossVectors(M,S).normalize();let E=m[b],x=e.length/3;for(let w=0;w<d;w++){let A=2*ha*w/d,C=S.clone().multiplyScalar(pf(A)).addScaledVector(_,ki(A)),k=y[b].clone().addScaledVector(C,E),B=Math.max(0,C.y*.78+C.z*.62),O=Li.red.clone().lerp(Li.rim,T?.04:Math.max(0,.33-C.y*.46));if(O.lerp(Li.sun,pi(B,2)*.49),T&&O.lerp(Li.accent,.58*pi(b/(y.length-1),1.25)),r(k,O),b){let I=(w+1)%d;s(v+w,v+I,x+I,x+w)}}if(!b||b===y.length-1){let w=r(y[b],Li.red);for(let A=0;A<d;A++){let C=x+A,k=x+(A+1)%d;b?i.push(w,C,k):i.push(w,k,C)}}v=x}}function o(y,m,d,T,_){let v=n?11:20,b=_===2?n?4:7:n?9:15,M=[];for(let x of[1,-1]){let w=[];for(let A=0;A<=v;A++){let C=[],k=.052+.948*(A/v),B=y(k),O=m(k);for(let I=0;I<=b;I++){let P=I/b,N=4*P*(1-P),H=d*N*k*k*k,V=B.clone().lerp(O,P);V.y+=H,V.z+=T*N*k*(1.36-k)+x*(.006+.016*N*ki(ha*k));let U=_===0?1:_===1?.93:.56,se=(1-pi(1-P,6)*.78)*(1-pi(P,7)*.56),pe=U*se,j=Li.rim.clone().lerp(Li.rose,.23+.76*pe);if(j.lerp(Li.glow,Math.min(1,pe*pi(k,1.12)*1.4)),j.lerp(Li.haze,Math.min(1,U*pi(k,4))*.92),j.lerp(Li.gold,U*pi(k,19)*.9),j.multiplyScalar(1+.82*U*pi(k,1.42)+.3*N*k),x<0&&j.multiplyScalar(.91),C.push(r(V,j)),A&&I){let ne=w[A-1];x===1?s(ne[I-1],C[I-1],C[I],ne[I]):s(ne[I-1],ne[I],C[I],C[I-1])}}w.push(C)}M.push(w)}let[S,E]=M;for(let x=0;x<b;x++)s(S[v][x+1],S[v][x],E[v][x],E[v][x+1]),s(S[0][x],S[0][x+1],E[0][x+1],E[0][x]);for(let x=0;x<v;x++)s(S[x+1][0],S[x][0],E[x][0],E[x+1][0]),s(S[x][b],S[x+1][b],E[x+1][b],E[x][b])}o(hf,ff,.403,.26,0),o(ff,Im,.297,.228,1),o(Im,df,.052,.144,2);let u=n?12:21,l=[],c=[];for(let y=u;y>=1;y--){let m=y/u,d=.88*m+.12;l.push(df(d)),c.push(.139+.066*d*d)}let h=new Js(df(.12),Jn([.699,3.674,1.016]),Jn([.645,3.597,1.033]),hf(.118)),f=n?8:14;for(let y=0;y<=f;y++)l.push(h.getPoint(y/f)),c.push(.139-.009*y/f+.004*ki(ha*y/f));for(let y=1;y<=u;y++){let m=.118+.882*y/u;l.push(hf(m)),c.push(.008+.137*pi(1-m,.77))}a(l,c,n?9:16);let p=Array.from({length:u+1},(y,m)=>m/u);a(p.map(ff),p.map(y=>.01+.05*pi(1-y,.8)),n?6:10,!0);let g=new Et;return g.setAttribute("position",new it(e,3)),g.setAttribute("color",new it(t,3)),g.setIndex(i),g.computeVertexNormals(),g}function Dm(n,e=!1){let t=b3(e),i=new Qt({vertexColors:!0,side:pt,roughness:.57}),r=[1,-1].map(a=>{let o=a>0?t:t.clone().scale(1,1,-1);if(a<0){let l=o.index.array;for(let c=0;c<l.length;c+=3){let h=l[c];l[c]=l[c+1],l[c+1]=h}}let u=new at(o,i);return u.name=a>0?"Right wing":"Left wing",u.position.set(fa[0],fa[1],a*fa[2]),n.add(u),u});function s(a,o,u){let l=2*ha*u,c=0,h=0,f=0;if(a==="flight")c=.82+.09*pf(l),h=.155+.655*ki(l-.3),f=-.17+.1*pf(l+.38);else if(a==="strike"){let p=pi(ki(ha*u),2);c=.54*p,h=p*(.18+.34*ki(l-2.4)),f=-.11*p}else if(a==="walk")c=.042+.026*ki(2*l),h=.066*ki(2*l-.3),f=.035*ki(2*l);else{let p=ki(o*2*ha/3);c=.028*p,h=.041*p,f=-.022*p}r.forEach((p,g)=>{let y=g?-1:1;p.rotation.set(y*h,y*c,f,"XYZ")})}return{pose:s}}var ha,ki,pf,pi,Jn,mf,fa,Vc,hf,ff,Im,y3,df,Li,Fm=Ze(()=>{Nn();({PI:ha,sin:ki,cos:pf,pow:pi}=Math),Jn=n=>new G(...n),mf=(n,e,t,i)=>{let r=new Js(Jn(n),Jn(e),Jn(t),Jn(i));return s=>r.getPoint(s)},fa=[1.08,2.24,.68],Vc=[.65,3.58,1.02],hf=mf(Vc,[-.13,3.62,1.19],[-1.55,2.9,1.44],[-1.71,1.925,1.32]),ff=mf(Vc,[.13,3.2,1.26],[-.38,2.39,1.39],[-.47,1.76,1.27]),Im=mf(Vc,[.46,3.14,1.02],[.34,2.4,1.04],[.69,2,.92]),y3=new Bt([Jn(Vc),Jn([.527,3.25,1.025]),Jn([.535,2.89,1]),Jn([.622,2.73,.96]),Jn([1.075,2.45,.795]),Jn([1.236,2.085,.476])],!1,"catmullrom",.4),df=n=>y3.getPoint(n),Li={red:new be("#bd2e33"),sun:new be("#f45d36"),rim:new be("#851e2e"),rose:new be("#db482b"),accent:new be("#f57436"),glow:new be("#ffb23e"),haze:new be("#ffcc66"),gold:new be("#ffdf86")}});function gf(n,e){let t=Ar(n.length-2,Math.floor(e)),i=e-t;return n[t].map((r,s)=>{let a=n[Pi(0,t-1)][s],o=n[t+1][s],u=n[Ar(n.length-1,t+2)][s];return r+i*.5*(o-a+i*(2*a-5*r+4*o-u+i*(3*(r-o)+u-a)))})}function vf(n,e,t,i,r){let s=new Et,a=[],o=[],u=[];for(let c=0;c<=e;c++)for(let h=0;h<t;h++){let[f,p]=r(c/e,h);if(a.push(f.x,f.y,f.z),o.push(p.r,p.g,p.b),c){let g=(c-1)*t+h,y=(c-1)*t+(h+1)%t;u.push(g,y,g+t,y,y+t,g+t)}}for(let c of[0,e*t]){let h=a.length/3,f=new G,p=new G;for(let g=0;g<t;g++){f.add(new G().fromArray(a,(c+g)*3)),p.add(new G().fromArray(o,(c+g)*3));let y=c+g,m=c+(g+1)%t;c?u.push(h,y,m):u.push(h,m,y)}a.push(...f.divideScalar(t).toArray()),o.push(...p.divideScalar(t).toArray())}s.setAttribute("position",new it(a,3)),s.setAttribute("color",new it(o,3)),s.setIndex(u),s.computeVertexNormals();let l=new at(s,i);return l.name=n,l}function Um(n,e=!1){let t=new Qt({vertexColors:!0,roughness:.63,side:pt}),i=new fi({vertexColors:!0,side:pt,toneMapped:!1}),r=new Dt;r.name="Tail swivel",r.position.set(-1.21,1.68,0),n.add(r);let s=e?16:26,a=e?5:8,o=new Bt(yf.map(v=>new G(v[0],v[1],v[2])),!1,"catmullrom",.5),u=vf("Tapered tail",e?24:44,s,t,(v,b)=>{let M=o.getTangent(v),S=o.getPoint(v).sub(r.position),E=new G(-M.y*mi((v-.228)/.133),M.x,0).normalize(),x=M.clone().cross(E).normalize(),[,,,w,A,C]=gf(yf,v*(yf.length-1)),k=Pi(.04,C),B=e?.063:.029,O=b<=a,I=O?-k+2*k*b/a:k+B+(2*Tr-2*(k+B))*(b-a-1)/(s-a-2);S.addScaledVector(E,co(I)*w).addScaledVector(x,Tn(I)*A);let P=O?Kn(16764551).lerp(Kn(15898450),mi(v*.9)):Kn(14434352).lerp(Kn(11543345),mi((v-.38)*2.8));return O||(P.lerp(Kn(16535594),mi((v-.775)*5)),P.multiplyScalar(1-.16*Pi(0,-co(I))*mi(1-v*2))),O&&v>.72&&P.lerp(Kn(12396072),mi((v-.72)*8)),[S,P]});r.add(u);let l=new Dt;l.name="Wick",l.position.set(-2.488,2.806,.272).sub(r.position),r.add(l);let c=new Dt;c.name="Living ember",l.add(c);let h=new Wt;h.name="Ember centre",h.position.y=.897,c.add(h);let f=e?15:26,p=e?[0,3,4,6,7,8,9,10,11,12,15]:[0,5,6,9,10,13,16,17,20,21,26],g=[16744996,16734992,16753438,16765507,16774787,16777130,16772708,16763191,16758309,16747284,16735254].map(Kn),y=vf("Flame",e?25:45,f*2,i,(v,b)=>{let[M,S,E,x,w,A,C,k,B]=gf(Nm,v*(Nm.length-1)),O=Pi(.3,E-S),I=Q=>x3(1-2*mi((Q-S)/O)),P=b<=f?1:-1,N=b<=f?b:2*f-b,H=Pi(.18,Ar(Tr-.7,I(x))),V=Ar(Tr-.18,Pi(H+.48,I(w))),U=Ar(V-.21,Pi(H+.104,I(A))),se=Pi(U+.11,Ar(V-.1,I(C))),pe=[0,H-.045,H,U-.04,U,(U+se)/2,se,se+.04,V,V+.04,Tr],j=p.findIndex((Q,ue)=>ue>0&&Q>=N),ne=(N-p[j-1])/(p[j]-p[j-1]),q=pe[j-1]+ne*(pe[j]-pe[j-1]),W=g[j-1].clone().lerp(g[j],ne),X=mi(1-Ar(q,Tr-q)/.44)**2;return W.lerp(Kn(16761143),X*mi((161-M)/50)*.66),W.lerp(Kn(16271380),mi((M-114)/50)),W.lerp(Kn(16756780),.41*mi((M-133)/30)*X),[new G((S+O*(1-co(q))*.5)/100,M/100,(B+P*Tn(q)*Pi(.2,k))/100),W]});c.add(y);function m(v,b,M,S){let E=new Dt;E.position.set(M,S,0),c.add(E);let x=e?9:14,w=new Bt(b.map(C=>new G(C[0],C[1],C[2])),!1,"catmullrom",.5),A=vf(v,e?10:16,x,i,(C,k)=>{let B=w.getTangent(C),O=w.getPoint(C).multiplyScalar(.01).sub(E.position),I=new G(-B.y,B.x,0).normalize(),P=B.clone().cross(I).normalize(),N=2*Tr*k/x,H=gf(b,C*(b.length-1))[3]/100;O.addScaledVector(I,co(N)*H).addScaledVector(P,Tn(N)*H*.84);let V=Kn(16738580).lerp(Kn(16748819),.5-.45*co(N));return[O,V]});return E.add(A),E}let d=m("Split flame",[[-11,84,-7,20],[-10,105,-8,17],[-19,116,-9,10],[-33,119,-10,6],[-42,114,-10,3],[-45,106,-10,.2]],-.05,.88),T=m("Ember curl",[[17,32,2,16],[37,28,4,13],[48,35,5,7],[52,40,5,3],[50,48,4,.2]],.2,.32);function _(v,b,M){let S=M*2*Tr,E=v==="walk",x=v==="flight",A=v==="strike"?Tn(M*Tr)**2:0,C=(E?.195:x?.118:.102)*Tn(S);r.rotation.set(.056*Tn(S),C,-.05*Tn(S)+(x?.112:0)+.094*A),l.rotation.set(-.074*Tn(S),.598+.147*Tn(S*2),-.081*Tn(S*2)+.06*A);let k=.058*Tn(S*3)+.021*Tn(S*5);c.scale.set(1-k*.65+A*.12,1+k+A*.14,1+k*.4),d.rotation.z=.126*Tn(S*3),T.rotation.z=.111*Tn(S*2)}return _("idle",0,0),{pose:_,fire:h}}var Tn,co,Tr,Pi,Ar,x3,mi,Kn,yf,Nm,Bm=Ze(()=>{Nn();({sin:Tn,cos:co,PI:Tr,max:Pi,min:Ar,acos:x3}=Math),mi=n=>Ar(1,Pi(0,n)),Kn=n=>new be(n);yf=[[-.68,1.84,0,.69,.78,1.27],[-.99,1.8,0,.74,.838,1.25],[-1.25,1.698,0,.682,.754,1.205],[-1.73,1.4,0,.465,.566,1.152],[-2.13,1.304,.062,.397,.448,1.108],[-2.49,1.369,.152,.394,.413,1.02],[-2.79,1.592,.193,.354,.359,.962],[-2.973,1.938,.209,.302,.312,.86],[-3.029,2.253,.216,.231,.251,.648],[-2.99,2.459,.23,.184,.199,.455],[-2.886,2.635,.26,.145,.156,.268],[-2.689,2.819,.303,.115,.121,.102],[-2.467,2.953,.392,.072,.078,.042],[-2.347,3.135,.489,.005,.005,.042]],Nm=[[2,-12,-11,-11.9,-11.3,-11.7,-11.4,.5,-3],[10,-12,15,-3,11,0,5,10,-2],[19,-14,36,-6,24,3,14,18,-3],[31,-20,49,1,29,8,22,26,-1],[44,-45,45,-13,25,-1,23,32,-4],[59,-53,42,-29,17,-8,16,39,-8],[69,-54,62,-33,26,-13,17,43,-9],[83,-50,81,-32,59,-12,30,47,-9],[99,-37,93,-26,72,-3,60,47,-5],[111,-21,95,-16,73,24,62,43,1],[120,12,93,17,69,37,55,39,6],[128,26,90,29,62,44,53,35,9],[141,21,83,29,51,43,46,30,11],[153,5,71,15,35,29,31,25,12],[164,-2,53,5,18,11,13,20,13],[175,-1,26,3,8,5,6,12,12],[187,7,15,9,12,10,11,5,9],[197,20,21,20.2,20.7,20.4,20.5,.5,6]]});function Wm(n,e){let t=0;for(;t<n.length-2&&e>n[t+1][0];)t++;let i=n[Fi(0,t-1)],r=n[t],s=n[t+1],a=n[Gm(n.length-1,t+2)],o=s[0]-r[0],u=Di((e-r[0])/o),l=1-u;return r.map((c,h)=>c*l*l*(1+2*u)+s[h]*u*u*(3-2*u)+o*u*l*(l*(s[h]-i[h])/(s[0]-i[0])-u*(a[h]-c)/(a[0]-r[0])))}function da(n,e,t,i=!1,r=!1){let s=[],a=[],o=[],u=uo(t);function l(f,p,g,y=1,m=!1){let d=s.length/3,T=m?f:f+1;for(let _=0;_<=p;_++)for(let v=0;v<T;v++){let[b,M]=g(v/f,_/p);if(s.push(...b.sub(u).toArray()),a.push(...M.toArray()),_<p&&v<f){let S=d+_*T+v,E=d+_*T+(v+1)%T;y>0?o.push(S,E,S+T,E,E+T,S+T):o.push(S,S+T,E,E,S+T,E+T)}}}function c(f,p,g,y=14,m=16,d=1,T=!1){let _=new Bt(f.map(([w,A,C])=>new G(w,A,C*d)),!1,"catmullrom",.45),v=new Bt(f.map(([,,,w,A])=>new G(w,A??w,0)),!1,"catmullrom",.45),b=new G(0,0,1),M=new G,S,E,x;l(y,m,(w,A)=>{w||(S=_.getTangent(A),E=_.getPoint(A),x=v.getPoint(A),M.crossVectors(b,S).normalize(),b.crossVectors(S,M).normalize());let C=T?1-.018*ps(Fi(0,Ii((A+.03)*mn*9)),12):1,k=E.clone().addScaledVector(M,Fi(5e-4,x.x)*Ii(w*mn*2)*C).addScaledVector(b,Fi(5e-4,x.y)*An(w*mn*2)*C),B=gi(p).lerp(gi(g),A).multiplyScalar(C<.99?.88:1);return[k,B]},1,!0)}function h(){let f=new Et;f.setAttribute("position",new it(s,3)),f.setAttribute("color",new it(a,3)),f.setIndex(o),f.computeVertexNormals();let p=i?new fi({vertexColors:!0,side:pt}):new Qt({vertexColors:!0,side:pt,roughness:r?.26:.64}),g=new at(f,p);return g.name=e,n.add(g),g}return{sweep:c,sheet:l,finish:h}}function Hm(n,e){let[,t,i,r]=Wm(Xm,n),s=Di(2*(e-i)/(t-i)-1,-1,1);return r*ps(Fi(0,1-ps(Vm(s),2.4)),1/2.4)}function qm(n,e=!1){let t=new Dt;t.name="Head",n.add(t);let i=[1.69,3.55,0],r=[1.91,3.685,0],s=da(t,"Crown and muzzle",i),a=new Dt;a.name="Jaw",t.add(a),a.position.copy(uo(r).sub(uo(i)));let o=da(a,"Chin",r),u=da(t,"Mouth and teeth",i),l=da(t,"Crests and horns",i),c=d=>e?Math.ceil(d*.61):d;function h(d,T,_,v,b){d.sheet(c(36),c(52),(M,S)=>{let E=Er(T[0][0],T.at(-1)[0],(1-Ii(S*mn))*.5),[,x,w,A]=Wm(T,E),C=2*mn*M,k=Er(w,x,.5+zm(An(C),2/2.4)*.5),B=A*zm(Ii(C),2/2.4),O=gi(_).lerp(gi(v),.5+.5*An(C));if(b){let I=Math.exp(-(((E-2.48)*4.5)**2+((k-4.066)*5.6)**2));O.multiplyScalar(1-.44*I)}return[new G(E,k,B),O]},-1,!0)}h(s,Xm,"c73323","ef4a2b",!0),h(o,_3,"ffcf8c","ffe2a8",!1),h(u,[[1.92,3.75,3.73,.32],[2.15,3.785,3.625,.585],[2.44,3.711,3.49,.482],[2.76,3.641,3.385,.353],[2.945,3.61,3.322,.255],[3.067,3.566,3.39,.104],[3.095,3.489,3.489,1e-5]],"8c3027","300f1c",!1);for(let d of Om){let T=(_,v,b,M,S=12,E=14,x=!1)=>_.sweep(v,b,M,c(S),c(E),d,x);T(l,[[1.898,4.27,.36,.264],[1.76,4.42,.51,.248],[1.55,4.51,.648,.195],[1.28,4.575,.793,.142],[1.068,4.759,.875,.096],[.977,4.967,.862,.024],[.976,4.995,.857,0]],"e5944b","fff2b9",19,42,!0),T(l,[[1.948,4.243,.343,.167],[1.69,4.203,.485,.252,.203],[1.384,4.231,.634,.166,.148],[1.031,4.109,.819,.02,.019],[1,4.101,.83,0]],"b8202b","f24a27"),T(l,[[2.062,4.077,.483,.171],[1.829,4.047,.61,.199,.15],[1.56,4.112,.731,.137,.1],[1.388,4.2,.844,0]],"bf2424","ff6732"),T(l,[[1.9,3.964,.399,.197],[1.66,3.907,.518,.203,.17],[1.41,3.766,.617,.133,.102],[1.267,3.544,.739,0]],"ae1724","e54425"),T(l,[[1.737,3.904,.363,.193],[1.556,3.703,.459,.172,.153],[1.506,3.477,.513,.081,.11],[1.54,3.3,.548,0]],"9e1c26","e94422"),T(l,[[2.18,4.301,.08,.084],[1.901,4.516,.171,.172,.164],[1.639,4.716,.247,.092,.095],[1.36,4.789,.285,0]],"b62224","a7202d"),T(l,[[2.695,4.042,.376,.006],[2.616,4.149,.465,.086,.082],[2.454,4.29,.568,.101,.117],[2.202,4.401,.623,.092,.073],[2.002,4.383,.662,.012]],"f47219","ffb135",16,20),T(l,[[2.51,4.267,.548,.047],[2.32,4.412,.551,.082],[2.064,4.544,.569,.001]],"f67218","fc9320"),T(u,[[2.647,3.666,.412,.046],[2.65,3.585,.423,.048],[2.68,3.486,.423,.002]],"ffdb8c","fff7cd",10,7),s.sheet(c(22),c(5),(_,v)=>{let b=3.041+.062*v*Ii(2*_*mn),M=3.746-.048*v*Ii(2*_*mn)+.032*v*An(2*_*mn);return[new G(b,M,d*(Hm(b,M)+.008)),gi("481621").lerp(gi("9d3022"),v*v)]},d,!0)}l.sweep([[2.44,4.283,0,.02],[2.31,4.421,0,.152,.21],[2.08,4.603,0,.149,.177],[1.929,4.739,0,.092],[1.756,4.854,0,0]],"ca3026","b8232c",c(14),c(14)),s.finish(),o.finish(),l.finish(),u.finish();let p=da(a,"Tongue",r);h(p,[[1.855,3.71,3.69,.01],[2.22,3.788,3.51,.518],[2.53,3.624,3.459,.487],[2.737,3.538,3.386,.39],[2.98,3.422,3.35,.251],[3.033,3.372,3.368,.001]],"631d1b","b7332d",!1),p.finish();let g=[];for(let d of Om){let S=function(E,x,w,A,C,k,B){v.sheet(c(C>=5?13:25),c(C>=5?4:10),(O,I)=>{let P=(O-.5)*mn,N=E+w*An(P),[H,V]=b(N),U=Er(H,V,.056),se=Er(H,V,.856),pe=A*Fi(.001,Ii(P)),j=Er(Di(x-pe,U,se),Di(x+pe,U,se),I);return[M(N,j,C),gi(k).lerp(gi(B),Di(.5+.5*(j-x)/A))]},d)},T=new Dt;T.name=d>0?"Left eyelid":"Right eyelid";let _=[2.45,4.08,.58*d];T.position.copy(uo(_).sub(uo(i))),t.add(T),g.push(T);let v=da(T,"Amber iris "+d,_,!0),b=E=>{let x=Di((E-2.156)/.541),w=ps(Fi(1e-5,An(mn*x)),.658),A=4.213-.218*x;return[A-.218*w,A+.132*w]},M=(E,x,w)=>{let[A,C]=b(E),k=Di((x-A)/(C-A)),B=.046*ps(Fi(0,An(mn*(E-2.156)/.541)),.64)*An(mn*k);return new G(E,x,d*(Hm(E,x)+.009+B+w*.0046))};for(let E of[0,1])v.sheet(c(30),c(8),(x,w)=>{let A=2.156+.541*Er(.078*E,1-.041*E,x),[C,k]=b(A),B=Er(C,k,Er(.044*E,1-.134*E,w));return[M(A,B,E),E?gi("fff8cd").lerp(gi("efb878"),w**3):gi("3e1014")]},d);S(2.494,4.039,.16,.196,2,"7c2c0a","4d1607"),S(2.494,4.039,.144,.177,3,"ffc434","a33a07"),S(2.505,4.065,.087,.129,4,"461304","210d0a"),S(2.483,4.109,.024,.029,5,"fffbe3","ffffff"),S(2.557,3.976,.012,.013,5,"ffdd76","ffea98"),v.finish()}t.traverse(d=>{if(!(d instanceof at))return;let T=d.geometry.attributes.position;for(let _=0;_<T.count;_++){let v=T.getX(_),b=v+(d.parent===a?r[0]:d.parent===t?i[0]:2.45);T.setX(_,v-.145*Di((b-2.699)/.51))}d.geometry.computeVertexNormals()});let y=new Wt;y.name="Breath socket",y.position.set(3.022-i[0],3.403-i[1],0),t.add(y);function m(d,T,_){let v=mn*2*_,b=An(v),M=d==="flight",S=d==="walk",E=d==="strike",x=E?An(mn*Di(_/.46))**2:0,w=E?An(mn*Di((_-.24)/.73))**2:0;t.rotation.set(0,-.206+.175*w+(S?.041*An(v):M?.017*An(v):.028*b),.027*b+(S?.051*An(2*v):0)+(M?.069*Ii(v):0)+.18*x-.07*w,"YXZ"),a.rotation.z=-.006*(1-Ii(v))-.278*w-.023*x,y.position.y=3.403-i[1]-.095*w;let A=d==="idle"?ps(Fi(0,Ii(v-4.72)),130):0;for(let C of g)C.scale.y=1-.99*A}return{pose:m,mouth:y}}var Ii,An,mn,Vm,Fi,Gm,ps,RT,gi,Di,Er,uo,Om,Xm,_3,zm,Zm=Ze(()=>{Nn();({cos:Ii,sin:An,PI:mn,abs:Vm,max:Fi,min:Gm,pow:ps,sqrt:RT}=Math),gi=n=>new be("#"+n),Di=(n,e=0,t=1)=>Gm(t,Fi(e,n)),Er=(n,e,t)=>n+(e-n)*t,uo=n=>new G(...n),Om=[1,-1];Xm=[[1.17,4.016,4.009,.003],[1.27,4.3,3.75,.3],[1.53,4.52,3.49,.562],[1.81,4.64,3.47,.68],[2.06,4.67,3.57,.729],[2.29,4.6,3.624,.706],[2.49,4.46,3.548,.638],[2.66,4.2,3.493,.54],[2.765,3.978,3.47,.481],[2.92,3.935,3.445,.457],[3.085,3.864,3.441,.363],[3.168,3.78,3.493,.237],[3.205,3.635,3.635,1e-5]],_3=[[1.55,3.667,3.648,.01],[1.73,3.91,3.45,.543],[1.96,3.88,3.364,.694],[2.16,3.836,3.336,.712],[2.4,3.674,3.281,.643],[2.74,3.504,3.208,.495],[2.96,3.416,3.206,.354],[3.06,3.401,3.233,.227],[3.113,3.328,3.328,1e-5]],zm=(n,e)=>Math.sign(n)*ps(Vm(n),e)});function Qm(n=!1){let e=new Dt;e.name="Embertail";let t=km(e,n),i=Dm(e,n),r=Um(e,n),s=new Dt;s.name="Neck",e.add(s);let a=qm(s,n);function o(u,l,c){t.pose(u,l,c),t.anchor.parent.updateMatrix(),s.position.copy(t.anchor.position).applyMatrix4(t.anchor.parent.matrix),s.rotation.set(0,0,0),a.pose(u,l,c),i.pose(u,l,c),r.pose(u,l,c)}return o("idle",0,0),{root:e,pose:o,mouth:a.mouth,fire:r.fire}}var Ym=Ze(()=>{Nn();Pm();Fm();Bm();Zm()});function Qe(n,e,t,i,r,s){let[a,o,u,l,c,h,f,p,g]=s.split(" ").map(y=>"#"+y);bf[n]=Object.freeze({element:e,secondary:r===e?void 0:r,tip:i,wing:t,mark:r,main:a,shadow:o,light:u,belly:l,horn:c,accent:h,glow:f,ink:p,membrane:g})}function jm(n){if(!Object.hasOwn($m,n))throw new RangeError("Unknown species");return $m[n]}var bf,$m,Jm=Ze(()=>{Qo();bf={};Qe("ember","fire","fire","fire","fire","dc4030 9d2330 fb6d39 ffd291 ffe3a5 ff9224 fff17b 8a1d2e ffa43b");Qe("nightveil","dark","dark","dark","dark","383c50 181c31 535a6c 799abe b4eaff 4fc5fa 94faff 101228 33446d");Qe("voltclaw","volt","volt","volt","volt","ffbf19 dd740e ffee50 fff0a2 383451 ffef3d fffdbb 19152e ffe33f");Qe("ashdrift","smoke","smoke","smoke","smoke","897f94 4d435d bcb0c5 ebdccd d2c2c4 f2c3ab fff4df 3e334b b7a2bb");Qe("cinderwing","fire","smoke","smoke","smoke","c85130 832833 ff8d3e ffc085 473549 ff9732 ffda87 46293a 92616d");Qe("duskfire","fire","dark","fire","dark","722039 2e1830 c9393b e58e68 efb493 ff6232 ffd074 231731 481d3a");Qe("wraith","smoke","smoke","dark","dark","574780 30254f 8e79ae c4c5ea e5d7ff b58df8 78fcf1 261e4a 635999");Qe("sunburst","fire","fire","volt","volt","ef6824 b33318 ff9e20 ffe9a3 743d30 ffc821 fff894 853025 ffac26");Qe("tempest","smoke","volt","smoke","volt","4b638e 29305b 8ea7bc efdfbc fcf0a7 ffd144 fff8ac 272543 929bc7");Qe("nightbolt","dark","dark","volt","volt","33234f 211339 6747a0 9381cc e8e3ff bb77ff ffec8c 160e2f 58309e");Qe("brook","smoke","water","water","smoke","27bccc 126487 62faf0 fdebc4 fff2c9 25f3e3 9bfffc 14508a 54efed");Qe("fern","fire","leaf","leaf","smoke","88ac30 416220 bde748 ffde91 b18550 eadc4b f7ff9c 395c21 aed32e");Qe("brine","volt","water","volt","volt","3988ad 1e497d 72e5ef f1dca0 404273 fbd16b fff0ab 152b5d 44bfc6");Qe("briar","dark","leaf","stone","dark","326853 162a36 4b9979 acbfa0 e8b684 e18083 ffade8 2d1b41 6b2673");Qe("umbra","dark","dark","dark","volt","251447 130c2c 572d76 8c638f c6a0ff fc56ba ffe5ab 140c33 9b307a");Qe("kite","volt","volt","volt","volt","7543c1 43218a ad6dee f9da9d ffee9f eaff7f fff8bf 3a1d6f b588e4");Qe("cinder","fire","stone","stone","fire","b95f39 622a28 df8851 f2b166 f5b95a edb051 ffef99 492332 b07034");Qe("opal","smoke","water","ice","dark","637ed2 2c448c 78bcfb c3f1f8 fbe8ff c89ae7 fffbf9 2d3983 d5bbf4");Qe("thicket","fire","leaf","stone","smoke","4d8444 234837 79bb51 e4e7a8 b7794e edbd58 f7eb94 533429 91b738");Qe("aurora","volt","water","ice","smoke","654ac9 302178 9e8dfe dfcaff 95efff 62ffad e7ff8c 37267a e965d7");Qe("star","fire","fire","fire","fire","e66331 aa3024 fda330 ffeaae fff5bb e8bd43 fffebb c74223 fcda50");Qe("sunroot","fire","leaf","petal","fire","78a22e 525722 b3d33f f8df99 d0882f ff8334 fff86a 782a19 ffad25");Qe("skytide","smoke","water","smoke","volt","5482c8 284a9d 86bbff ddeaff f3eeff ffc148 ffed91 3d346e 9bdcfb");Qe("jade","smoke","leaf","water","smoke","119675 0f455d 3ae4a9 e0ffbf 9af5d4 85ffb5 f6ffcb 124d51 8df590");Qe("puff","smoke","smoke","water","smoke","60c7ca 247389 8fe8ec fcf6d4 8c94ea f5afd7 fdeeff 3c6ea5 b7eefa");Qe("sprig","fire","leaf","water","dark","5fbb8d 236847 8ae655 e8f0ae c7ee86 48d7cd d3fef9 23654a 8aee95");Qe("flint","fire","stone","stone","dark","634647 3c252b 87605a e49d60 e3c490 ff6426 ffd657 281a27 cf4422");Qe("ribbon","volt","smoke","fire","volt","d04d93 782356 f784be fde6a1 fdf183 fedd37 fffba5 702879 f87072");Qe("coral","smoke","petal","water","fire","317cc3 253470 5bbee9 f8d6c0 ffaf90 ff836d ffe4bc 3b4173 f37d92");Qe("acorn","fire","stone","leaf","smoke","985a31 553123 c28941 f3d684 f3c65d 99c54c eeff83 52271e b57631");Qe("candle","fire","petal","fire","smoke","ef9233 ab431d f9c755 fff6be fff5ce ffda44 fff88c 6c3618 d45f23");Qe("squall","volt","stone","volt","volt","4e5aa2 182a4c 839be1 e8c788 e9bd69 ffdf44 fdf4a8 2c2148 b78346");Qe("glacier","smoke","ice","ice","dark","6babd0 355692 b6f5ff deffff f0edff 40d7ef fcffff 395b9e 99efff");Qe("orchid","smoke","petal","petal","smoke","33a78f 1c5766 69edb1 f8fbc1 fcc0f4 f383cb ffdfd6 76377e f389bd");Qe("comet","fire","stone","fire","volt","c6344c 7e1731 fd6d41 fcc584 f5d378 f58423 fff17b 501931 ea5738");Qe("eclipse","dark","volt","dark","dark","40408b 251849 6d59bd c0acf4 efc559 fbd160 fcfabc 1a1446 9470de");Qe("dew","smoke","leaf","water","smoke","66d7b5 247680 a7f6c7 fff0c5 a7e87a 26e6ff dcffff 164864 76dca4");Qe("soot","fire","fire","smoke","smoke","614656 301e34 99654e f0b382 ffaf56 ff7130 ffdb62 20132c c95d35");Qe("thimble","fire","leaf","stone","dark","b37345 6d2f32 ebaa55 ffe49a c9e092 aed858 ffe586 502332 8aae35");Qe("glass","dark","ice","ice","dark","234c68 122234 478aa4 ddf1fb 8afcfb 5cdaff f8ffff 12243b 47cacf");Qe("nettle","volt","volt","leaf","volt","6db426 187160 c3e338 f6f7a4 195443 f3ff4f fffec5 10382c 87cf23");Qe("moth","fire","petal","petal","fire","ef812a b7391b ffcf53 fff2cf ffe1a1 fff064 fffff0 6a2831 ffbe22");Qe("bell","smoke","water","petal","dark","829df2 424d95 b2edff effcff f6deff df9adc fff7f0 302858 a4b6f4");Qe("hook","volt","dark","stone","fire","ac2248 5d163d f35533 fbd7a7 ffd485 f69432 fff756 491b37 f4614a");Qe("fox","dark","smoke","petal","dark","ca482f 501838 ff8340 ffdcaf fff6d6 54e6ea bdffff 38152c 682556");Qe("amber","fire","stone","stone","volt","db850e 8e3016 ffc448 fff3b2 55342b 6cf29d fff876 54231e fdaa28");Qe("lace","dark","petal","leaf","dark","614f9c 272049 a481de ebdfff efc3fc ff9cce fffbff 23194a bd96f2");Qe("rime","smoke","ice","stone","volt","3d65b2 182e5a 69affc d0effa c4f8ff 45f1df edfffc 112846 769fd7");Qe("dawn","fire","petal","petal","smoke","ea6480 982148 ffa591 fff1b7 ffd584 ffbc27 fffbb8 702541 f99f51");Qe("solstice","dark","ice","ice","volt","103d67 0d163a 18679b f4edd8 d7ffff ffb326 fffca9 0d1332 26abdb");$m=Object.freeze(Object.fromEntries(wn.map(n=>{if(!bf[n])throw new Error("Missing visual recipe for "+n);let{tier:e,name:t,role:i}=De[n];return[n,Object.freeze({...bf[n],id:n,name:t,tier:e,role:i})]})))});function w3(n,e,t){let i=n.geometry;for(let r=0;r<t;r++){let g=function(y,m){let d=vi(y,m)*s.count+rr(y,m);if(p.has(d))return p.get(d);let T=u.length/3,_=new G;for(let v=0;v<3;v++)u.push((u[y*3+v]+u[m*3+v])*.5),_.setComponent(v,(l[y*3+v]+l[m*3+v])*.5),c.push((c[y*3+v]+c[m*3+v])*.5);return l.push(..._.normalize().toArray()),p.set(d,T),T},{position:s,normal:a,color:o}=i.attributes,u=Array.from(s.array),l=Array.from(a.array),c=Array.from(o.array),h=i.index.array,f=[],p=new Map;for(let y=0;y<h.length;y+=3){let m=h[y],d=h[y+1],T=h[y+2];if([m,d,T].some(_=>e*u[3*_+2]>.21&&gn(u[3*_]+.186)<.52&&gn(u[3*_+1]+.198)<.44)){let _=g(m,d),v=g(d,T),b=g(T,m);f.push(m,_,b,_,d,v,b,v,T,_,v,b)}else f.push(m,d,T)}i.setIndex(f);for(let[y,m]of[["position",u],["normal",l],["color",c]])i.setAttribute(y,new it(m,3))}}function Gc(n,e,t){let i=n.geometry,r=i.attributes,s=i.index.array,a=[],o=[],u=[],l=[],c=[],h=({p:g,n:y,c:m},d)=>(a.push(...g.toArray()),o.push(...y.toArray()),u.push(...(d?t:m).toArray()),u.length/3-1);for(let g=0;g<r.position.count;g++){let y=new G().fromBufferAttribute(r.position,g),m={p:y,n:new G().fromBufferAttribute(r.normal,g),c:new be().fromBufferAttribute(r.color,g),d:e(g,y)};c.push(m),h(m,m.d>=0)}let f=new Map;function p(g,y){let m=vi(g,y)*c.length+rr(g,y);if(!f.has(m)){let d=c[g],T=c[y],_=d.d/(d.d-T.d),v={p:d.p.clone().lerp(T.p,_),n:d.n.clone().lerp(T.n,_).normalize(),c:d.c.clone().lerp(T.c,_),d:0};f.set(m,[h(v,!1),h(v,!0)])}return f.get(m)}for(let g=0;g<s.length;g+=3){let y=[[],[]];for(let m=0;m<3;m++){let d=s[g+m],T=s[g+(m+1)%3],_=+(c[d].d>=0);if(y[_].push(d),_!==+(c[T].d>=0)){let v=p(d,T);y[0].push(v[0]),y[1].push(v[1])}}for(let m of y)for(let d=2;d<m.length;d++)l.push(m[0],m[d-1],m[d])}i.setAttribute("position",new it(a,3)),i.setAttribute("normal",new it(o,3)),i.setAttribute("color",new it(u,3)),i.setIndex(l)}function e0(n,e,t){let{root:i}=n,r=rn(e.main),s=rn(e.shadow),a=rn(e.light),o=rn(e.belly),u=rn(e.horn),l=rn(e.accent),c=rn(e.glow),h=rn(e.ink),f=e.id==="voltclaw",p=e.secondary==="volt"||f,g=e.element==="dark",y=e.element==="smoke",m=new be,d=b=>b<.72?s.clone().lerp(r,Cr((b-.36)/.36)):r.clone().lerp(a,Cr((b-.72)/.29)),T=f?h:e.id==="duskfire"?rn("#ff7345"):g?rn("#60d2ff"):p?l:s;if(e.id!=="ember"&&i.traverse(b=>{if(!(b instanceof at))return;let M=b.name,S=b.geometry,E=S.attributes.color;if(/wing|flame|mouth|tongue|wisp|ember curl/i.test(M))return;let x=M==="Crests and horns",w=M.startsWith("Amber iris"),A=M.endsWith("paw"),C=M==="Tapered tail";for(let k=0;k<E.count;k++){m.fromBufferAttribute(E,k);let{r:B,g:O,b:I}=m,P;if(w){if(B>.96&&I>.43)continue;B>.75&&O>.35&&I>.13?P=rn("#eaf7ff"):O<.04&&B<.2?P=rn("#0d1025"):B<.27?P=h:P=(f?rn("#eb6107"):l).clone().lerp(f?rn("#ffe781"):c,Cr(O*1.5))}else if(M==="Chin")P=o.clone().lerp(rn("#fff3e1"),.14);else if(x&&I>.057)P=u.clone().lerp(f?h:s,.65*Cr(1.16-O*1.35));else if(x&&O>.145)P=(f?h:l).clone().lerp(f?s:c,Cr(O*1.8-.25)*.37);else if(M==="Crown and muzzle"&&B<.32)P=h;else if(A&&O>.21)P=(f?h:u).clone().multiplyScalar(.72+.36*O);else if(!x&&(O>.205||C&&k%(t?16:26)<=(t?5:8)))P=o.clone().multiplyScalar(.52+.76*vi(1,O/.68)),C&&O<.24&&P.lerp(s,Cr(1-O*3.2));else if(P=d(B),x&&P.lerp(h,.11),C&&P.lerp(s,.42*Cr((k/E.count-.52)*2.6)),M.endsWith("shank")||A){let N=A?1:Cr(.6-S.attributes.position.getY(k)*1.3);f?P.lerp(h,N*N):(g||y)&&P.lerp(s,.56*N)}E.setXYZ(k,P.r,P.g,P.b)}if(C){let k=t?16:26,B=t?5:8,O=t?24:44;Gc(b,(I,P)=>{let N=Math.floor(I/k)/O,H=I%k,V=gn(2*(H-B-1)/(k-B-2)-1);if(H<=B||N>.825||N<.218)return-.06;let U=N-.081*V*V;return p?rr(...[.262,.421,.581,.731].map((se,pe)=>.059-.008*pe-.031*V-gn(U-se))):g||e.id==="duskfire"?rr(...[.383,.558].map(se=>.024-.023*V-gn(U-se))):.055-.033*V-gn(N-.625+.069*Km(V*M3*1.6))},T)}M==="Breast and neck"&&(p||g||e.id==="duskfire")&&Gc(b,(k,B)=>{let O=B.x,I=B.y+1.94,P=gn(B.z),N=rr(...[-.98,-.42,.12,.64].map(U=>.17-gn(O-U-.31*P)-.13*P));if(I<1.5)return-.2;let H=vi(N,I-1.88,1.06-O),V=vi(1.73-O,.147-gn(I-3.29+.42*(O-1.1)),.162-.2*(O-1.1));return rr(H,V)},T)}),e.tier>=1){let b=i.getObjectByName("Tapered tail");Gc(b,(M,S)=>vi(-S.x-1.04,.117-gn(S.y-.303+.32*(S.x+1.75))),c)}if(e.id==="ember"&&e.tier===0&&e.mark==="fire")return;let _={fire:"#ffae46",dark:"#67ddff",volt:"#ffe13b",smoke:"#ded3ed"}[e.mark],v=(f||e.id==="sunburst")&&e.mark==="volt"?h:rn(_).lerp(e.tier>=2?c:r,e.tier>=2?.18:.14);i.traverse(b=>{if(!(b instanceof at)||!b.name.includes("Hind")||!b.name.endsWith("upper"))return;let M=b.name.includes(" R ")?1:-1;w3(b,M,2),Gc(b,(S,E)=>{let x=E.x+.186,w=E.y+.198,A=x-.46*w,C=E.z*M-.198,k=(O,I,P)=>vi(I-gn(A-O)-.21*gn(w),P-gn(w)),B=k(0,.144,.34);return e.mark==="fire"&&(B=rr(k(-.04,.136,.32),k(.21,.081,.19))),e.mark==="dark"&&(B=vi(.297-Math.hypot(x,w),Math.hypot(x-.136,w-.115)-.236)),e.mark==="smoke"&&(B=vi(.315-gn(x),.119-gn(w+.105*Km(9*x)))),e.mark==="volt"&&(B=rr(k(-.165,.122,.36),k(.19,.104,.28))),vi(B,C)},v)})}var vi,rr,Km,gn,M3,Cr,rn,t0=Ze(()=>{Nn();({min:vi,max:rr,sin:Km,abs:gn,PI:M3}=Math),Cr=n=>rr(0,vi(1,n)),rn=n=>new be(n)});function S3(n,e,t){if(e===2)return 0;let i=(r,s,a)=>Xc(0,n0((t-r)/(s-r),(a-t)/(a-s)));return n==="dark"?e?.159*i(.32,.45,.54):.25*i(.18,.33,.43)+.108*i(.46,.54,.64):n==="volt"?(e?.233:.289)*i(0,.45,.53):n==="smoke"?(.12-.018*e)*yi(vn(2*yn*t),2)*(.6+t*.42)+.032*vn(yn*2*t):n==="water"?.13*yi(vn(2*yn*t),2)*(1-.38*t):n==="leaf"?.095*yi(vn(yn*t),3)*t:n==="ice"?(e?.13:.18)*(i(0,.26,.47)+i(.47,.75,1)):n==="petal"?.088*yi(vn(yn*t),14):0}function i0(n,e,t){if(e.id==="ember"&&e.wing==="fire")return;let{wing:i,tier:r}=e,s=A3[e.id],a=new be(e.ink),o=new be(e.glow),u=new be(e.shadow),l=new be(e.membrane),c=new be(e.light),h=new be(e.accent),f=t?11:20,p=t?[9,9,4]:[15,15,7],[g,y,m]=T3[i],d=new be,T=new G,_=new G;for(let v of["Right wing","Left wing"]){let M=n.root.getObjectByName(v).geometry,S=M.getAttribute("position"),E=M.getAttribute("color"),x=0;for(let[w,A]of p.entries())for(let C of[!0,!1]){for(let k=0;k<=A;k++){let B=k/A,O=4*B*(1-B),I=Xc(0,S3(i,w,B)),P=(1-.8*yi(1-B,5))*(1-.77*yi(B,5)),N=w===2?0:g-(w===1&&i==="petal"?.104:0);for(let H=f;H>=0;H--){let V=x+H*(A+1)+k,U=H/f,se=H*(1-U*I),pe=Math.floor(se),j=x+pe*(A+1)+k;if(T.fromBufferAttribute(S,j),pe<f&&T.lerp(_.fromBufferAttribute(S,j+A+1),se-pe),w===0&&i==="volt"&&(T.x-=.338*I*U*U),w===0&&i==="ice"&&(T.x-=.195*I*U*U),T.y-=O*N*yi(se/f,3),w<2&&(i==="leaf"&&(T.y+=.14*vn(2*yn*B)*U*U*U,T.z+=Math.sign(T.z)*.074*O*U*U),i==="stone"&&(T.y+=.11*U*U*(Xc(0,4*Wc(B-.5)-1)-1)),i==="ice"&&(T.y-=.119*U*U*Xc(0,1-4*Wc(B-.47)))),S.setXYZ(V,T.x,T.y,T.z),d.copy(a).lerp(l,(.26+.74*P)*(.34+.66*U)),w<2){if(i==="volt")d.lerp(h,.48*P*yi(U,1.5)),d.multiplyScalar(1+.56*P*U),d.lerp(a,Yt(.72,.795,U));else{if(d.lerp(h,y*P*yi(U,2.8)),i==="leaf"){let ne=1-Yt(0,.111,Wc(B-.56+.295*U));d.lerp(o,ne*(.2+.43*U))}i==="ice"&&d.lerp(o,.39*Yt(.42,.46,B)),i==="stone"&&(d.multiplyScalar(B<.48?.86:1.18),d.lerp(a,.82*Yt(.68,.76,U)),d.lerp(h,.45*Yt(.8,.92,U))),d.lerp(o,yi(U,m)*(i==="stone"?.26:.97)),d.multiplyScalar(1+.36*P*U)}if(e.id==="moth"||e.id==="lace"){let ne=Math.hypot((B-.5)*1.64,(U-.62)*2.47);if(e.id==="moth")d.lerp(a,1-Yt(.49,.62,ne)),d.lerp(o,1-Yt(.32,.45,ne)),d.lerp(a,1-Yt(.21,.28,ne));else{let q=Wc(U-.75+.104*vn(yn*B));d.lerp(o,P*(1-Yt(.012,.082,q))),d.lerp(h,1-Yt(.13,.31,ne))}}if(e.id==="solstice"||e.id==="dawn"){let ne=e.id==="solstice",q=Yt(.3,.84,U+.14*vn(3*yn*B));d.lerp(ne?c:h,q*P),d.lerp(ne?h:o,Yt(.77,.91,U)),d.lerp(o,Yt(.92,.98,U))}C||d.multiplyScalar(.9)}else d.multiplyScalar(.76);E.setXYZ(V,d.r,d.g,d.b)}}x+=(f+1)*(A+1)}for(let w=x;w<S.count;w++){let A=Yt(.23,.84,E.getX(w));if(d.copy(a).lerp(u,(.16+.76*A)*(i==="volt"?.074:1)),d.lerp(c,yi(A,3)*(i==="volt"?.04:.36)),r>=3){let C=Yt(.84,1.4,S.getY(w));d.lerp(o,C*C*A*(r===4?.88:.53))}E.setXYZ(w,d.r,d.g,d.b)}for(let w=0;w<S.count;w++){let A=S.getX(w),C=S.getY(w),k=Yt(1.16,2.9,-A);if(i==="volt"&&S.setXY(w,A-.055*k,C+.42*k-.18*vn(yn*k)),i==="dark"&&S.setXY(w,A-.035*k,C+.102*k),i==="smoke"&&S.setXY(w,A+.046*k,C+.21*k+.13*vn(yn*k)),i==="water"&&S.setXY(w,A-.105*k,C+.173*k-.038*vn(2*yn*k)),i==="leaf"&&S.setXY(w,A+.026*k,C+.172*k+.155*vn(yn*k)),i==="petal"&&S.setXY(w,A+.184*k,C+.505*k+.14*vn(yn*k)),i==="stone"&&S.setXY(w,A+.211*k,C+.399*k+.132*n0(k*2,2-k*2)),i==="ice"&&S.setXY(w,A-.065*k,C+.39*k-.105*vn(yn*k)),s){let B=S.getX(w),O=S.getY(w),I=Yt(.35,2.54,-B);S.setXY(w,B+s[0]*I,O+s[1]*I+s[2]*vn(yn*I))}}M.computeVertexNormals(),M.computeBoundingSphere(),S.needsUpdate=E.needsUpdate=!0}}var vn,yn,Xc,n0,yi,Wc,Yt,T3,A3,r0=Ze(()=>{Nn();({sin:vn,PI:yn,max:Xc,min:n0,pow:yi,abs:Wc}=Math),Yt=(n,e,t)=>Uh.smoothstep(t,n,e);T3={fire:[0,.8,12],smoke:[.146,.42,12],dark:[.095,.24,12],volt:[.265,0,0],water:[.015,.65,7],leaf:[.443,.52,16],stone:[.375,.16,15],ice:[.39,.37,6],petal:[.642,.44,5]},A3={moth:[.52,.68,.04],lace:[.11,.29,0],hook:[.19,.58,-.38],dawn:[.64,.73,.15],glass:[.54,.735,-.04],nettle:[.44,.41,0],amber:[.21,.17,.34],thimble:[.21,.17,.34],solstice:[.43,.51,.16]}});function s0(n,e,t,i,r,s){let a=[],o=[],u=[];for(let h=0;h<=e;h++){let[f,p,g]=r(h);for(let y=0;y<t;y++){let m=_f(2*ho*y/t),d=ei(2*ho*y/t),T=f.clone().addScaledVector(p,m).addScaledVector(g,d);if(a.push(...T.toArray()),o.push(...s(h/e,m,d).toArray()),h<e){let _=h*t+y,v=h*t+(y+1)%t;u.push(_,_+t,v,v,_+t,v+t)}}if(h===0||h===e){let y=(e+1)*t+(h?1:0);for(let m=0;m<t;m++){let d=h*t+m,T=h*t+(m+1)%t;h?u.push(y,T,d):u.push(y,d,T)}}}for(let h of[0,e])a.push(...r(h)[0].toArray()),o.push(...s(h/e,0,0).toArray());let l=new Et;l.setAttribute("position",new it(a,3)),l.setAttribute("color",new it(o,3)),l.setIndex(u),l.computeVertexNormals();let c=new at(l,i);return c.name=n,c}function qc(n,e,t,i,r,s=!1){let a=new Bt(e.map(([l,c,h])=>pa(l,c,h))),o=new Bt(e.map(([,,,l,c])=>pa(l,c,0)),!1,"catmullrom",.35),u=(e.length-1)*(t?2:4);return s0(n,u,t?12:24,i,l=>{let c=l/u,h=a.getTangent(c),f=o.getPoint(c),p=pa(h.y,-h.x,0).normalize(),g=p.clone().cross(h).normalize(),y=s?.033*Un((c-.1)*7)*Un((.76-c)*7)*(1-_f(54*c-1)):0;return f.x+=y,f.y+=y*.63,[a.getPoint(c).addScaledVector(p,y),p.multiplyScalar(xf(.002,f.x)),g.multiplyScalar(xf(.002,f.y))]},r)}function R3(n,e){let t=new be(2179991).lerp(new be(n.shadow),.2),i=new be(3727103).lerp(new be(n.glow),.52);n.element==="smoke"&&(t.lerp(new be(n.shadow),.85),i.lerp(new be(n.accent),.78));let r=new be(16056319),s=a0(),a=(c,h)=>{let f=Un(1-Math.abs(h+.11*ei(8*c))**1.8);return t.clone().lerp(i,Un(f*1.85)).lerp(r,Un((f-.64)*4)*ei(ho*c)).lerp(i,.45*Un((c-.69)*4))},o=qc("Ghost light",[[-.1,.02,.025,.025,.022],[.035,.21,.105,.21,.21],[.26,.44,.08,.31,.3],[.4,.72,.02,.308,.377],[.37,.97,-.09,.25,.31],[.168,1.21,-.136,.199,.233],[.065,1.472,-.079,.141,.173],[.14,1.726,.048,.092,.113],[.31,1.881,.099,.047,.05],[.51,1.969,.1,.003,.003]],e,s,a),u=qc("Ghost ribbon",[[0,.23,.088,.096,.09],[-.235,.404,.035,.157,.159],[-.41,.677,-.035,.129,.12],[-.394,.892,-.079,.099,.131],[-.294,1.085,-.082,.065,.077],[-.248,1.305,-.087,.04,.048],[-.359,1.536,-.126,.003,.003]],e,s,a),l=qc("Ghost curl",[[.26,.582,.014,.109,.091],[.534,.738,.044,.138,.153],[.753,.937,.085,.075,.09],[.822,1.128,.112,.044,.051],[.808,1.274,.117,.003,.003]],e,s,a);return o.add(u,l),o}function L3(n,e){let t=new be(4602207).lerp(new be(n.shadow),.52),i=new be(14671861).lerp(new be(n.glow),.23),r=new be(9866154).lerp(new be(n.light),.38),s=new be(n.accent);return qc("Billowing smoke",[[-.11,.024,.01,.04,.032],[.019,.2,.136,.204,.227],[.279,.405,.13,.183,.203],[.478,.718,.07,.209,.25],[.576,1.119,-.06,.254,.286],[.417,1.457,-.154,.257,.31],[.09,1.593,-.168,.243,.308],[-.228,1.536,-.108,.207,.245],[-.443,1.337,.018,.147,.214],[-.464,1.038,.17,.125,.179],[-.298,.839,.213,.114,.132],[-.064,.86,.191,.083,.092],[.043,1.04,.135,.051,.057],[.004,1.169,.086,.029,.037],[-.117,1.242,.068,.003,.003]],e,new Qt({vertexColors:!0,side:pt,roughness:.84}),(a,o)=>t.clone().lerp(r,Un(.15+a+.36*o)).lerp(i,Un(1.49*o-.45)*Un(5*a)).lerp(s,.85*Un(1-a*3.6)),!0)}function k3(n,e){let t=[[-.145,.041,-.089,.023,.043,.031],[-.213,.342,.245,.188,.106,.197],[-.057,.715,.882,1.245,-.035,.251],[-.59,.648,.213,1.145,.03,.244],[.025,1.305,.464,1.515,.149,.196],[.692,2.016,.7,2.019,.092,.003]],i=new be(14970880).lerp(new be(n.ink),.33),r=new be(16759296).lerp(new be(n.accent),.17);n.element==="dark"&&(i.lerp(new be(n.shadow),.86),r.lerp(new be(n.accent),.94));let s=new be(16776148),a=new be(16776620).lerp(new be(n.glow),.21);return s0("Thunderbolt",t.length-1,e?16:32,a0(),o=>{let[u,l,c,h,f,p]=t[o];return[pa((u+c)*.5,(l+h)*.5,f),pa((c-u)*.5,(h-l)*.5,0),pa(0,0,p)]},(o,u,l)=>i.clone().lerp(r,Un(l*l*2.7)).lerp(a,Un((l*l-.55)*5)).lerp(s,.42*Un(o*3-2)))}function o0(n,e,t){if(e.tip==="fire")return()=>{};let i=n.fire.parent;for(let a of[...i.children])a!==n.fire&&i.remove(a);let r=e.tip==="dark"?R3(e,t):e.tip==="volt"?k3(e,t):L3(e,t);i.add(r);function s(a,o,u){let l=2*ho*u,c=a==="strike"?ei(ho*u)**2:0,h=e.tip==="volt",f=e.tip==="dark",p=h?.042*C3(ei(3*l),8):f?.043*ei(2*l):.048*ei(l);i.scale.set(1-p*.56+c*.07,1+p+c*.092,1+p),r.rotation.set(.043*_f(l),.068*ei(l),h?.019*ei(l*4):.06*ei(l)),f&&(r.children[0].rotation.z=.095*ei(2*l),r.children[1].rotation.z=.052*ei(3*l))}return s("idle",0,0),s}var ho,ei,_f,xf,E3,C3,Un,pa,a0,l0=Ze(()=>{Nn();({PI:ho,sin:ei,cos:_f,max:xf,min:E3,pow:C3}=Math),Un=n=>E3(1,xf(0,n)),pa=(n,e,t)=>new G(n,e,t);a0=()=>new fi({vertexColors:!0,side:pt,toneMapped:!1})});function I3(n,e,t,i,r,s){let a=i==="stone"||i==="ice",o=i==="leaf",u=(e.length-1)*(a?1:t?2:4),l=a?6:t?12:20,c=new Bt(e.map(([d,T,_])=>Mf(d,T,_))),h=new Bt(e.map(([,,,d,T])=>Mf(d,T,0)),!1,"catmullrom",.34),f=[],p=[],g=[];for(let d=0;d<=u;d++){let T=d/u,_=c.getPoint(T),v=c.getTangent(T),b=Mf(v.y,-v.x,0).normalize(),M=b.clone().cross(v).normalize(),S=h.getPoint(T);for(let E=0;E<l;E++){let x=po*2*E/l+(a?.36:0),w=a?fo(x):c0(fo(x))*Ni(fo(x))**1.35,A=c0(sr(x))*Math.sqrt(Zc(0,1-w*w)),C=o?1-.56*Ni(w)+.15*bt(1-Ni(w)*8):1,k=_.clone().addScaledVector(b,w*Zc(.002,S.x)).addScaledVector(M,A*Zc(.002,S.y)*C);f.push(...k.toArray()),p.push(...r(T,w,A).toArray());let B=d*l+E,O=d*l+(E+1)%l;d<u&&g.push(B,B+l,O,O,B+l,O+l),d===0&&g.push((u+1)*l,B,O),d===u&&g.push((u+1)*l+1,O,B)}}for(let d of[0,1])f.push(...c.getPoint(d).toArray()),p.push(...r(d,0,0).toArray());let y=new Et;y.setAttribute("position",new it(f,3)),y.setAttribute("color",new it(p,3)),y.setIndex(g),y.computeVertexNormals();let m=new at(y,s);return m.name=n,m}function D3(n,e,t){let i=new Dt;i.name="Fin cluster";let r=n==="stone",s=n==="ice",a=n==="water",o=new Qt({vertexColors:!0,flatShading:r||s,roughness:r?.69:s?.26:.48,side:pt}),u=Bn(e.shadow),l=Bn(e.light),c=Bn(e.main),h=Bn(e.glow),f=Bn(e.accent),p=Bn("#fffcef");function g(d,T,_,v=n){i.add(I3(d,T,t,v,_,o))}let y=(d,T,_)=>u.clone().lerp(f,bt(.1+1.24*d+.3*_*_)).lerp(h,bt(2.4*d-1.22+.27*T)),m=(d,T,_)=>f.clone().lerp(h,bt(.21+.5*_*_+.12*T)).lerp(p,bt(3*d-2.2));if(e.id==="dew"){for(let d of[-1,1])g("Cupped leaf "+d,[[-.1,.03,.05,.05,.05],[d*.18,.21,.09,.16,.15],[d*.49,.38,.11,.154,.165],[d*.71,.75,.07,.004,.004]],T=>u.clone().lerp(Bn(e.horn),T),"leaf");g("Dewdrop",[[0,.19,.08,.06,.06],[.05,.4,.11,.34,.34],[.1,.8,.08,.48,.48],[.127,1.18,0,.35,.35],[.18,1.51,-.03,.164,.164],[.33,1.89,-.04,.006,.006]],m)}else if(e.id==="thimble"){g("Burr",[[-.1,.04,.06,.06,.06],[.03,.4,.05,.46,.45],[.11,.87,.02,.57,.54],[.17,1.45,-.06,.36,.35],[.2,1.64,-.1,.05,.05]],d=>u.clone().lerp(l,d),"petal");for(let d of[-1,1])for(let T=0;T<3;T++){let _=.4+T*.35,v=.1+d*(.36-.03*T*T);g("Burr thorn "+d+" "+T,[[v,_,.04,.16,.19],[v+.17*d,_+.19,.06,.13,.16],[v+.41*d,_+.44,.035,.003,.003]],y)}}else if(e.id==="bell")g("Ice stem",[[-.09,.02,.02,.075,.06],[-.22,.54,.1,.105,.1],[-.33,1.35,.12,.09,.095],[-.1,1.78,.02,.084,.086],[.35,1.77,.02,.071,.067],[.476,1.4,0,.061,.065]],m),g("Bell cup",[[.47,1.54,0,.058,.05],[.47,1.38,.02,.28,.25],[.47,.98,.05,.307,.29],[.47,.76,.07,.489,.43],[.47,.69,.07,.46,.41]],y),g("Bell clapper",[[.47,.74,.07,.1,.1],[.47,.57,.07,.137,.125],[.47,.43,.07,.015,.015]],m);else if(e.id==="hook"||e.id==="lace"){let d=e.id==="hook";g(d?"Scythe":"Moon arc",[[-.08,.035,.04,.08,.09],[-.28,.4,.08,.214,.244],[-.46,.972,.05,.216,.213],[-.248,1.58,-.04,.197,.161],[.31,1.822,-.106,.151,.147],[.784,1.56,-.11,.088,.083],[.881,1.169,-.1,.003,.003]],y,"petal"),d?g("Hook barb",[[-.237,.423,.047,.136,.15],[.145,.503,.071,.122,.13],[.484,.752,.05,.003,.003]],m):g("Moonstone",[[.16,1.81,-.079,.03,.035],[.16,1.29,-.067,.029,.031],[.16,1.02,-.05,.246,.23],[.16,.709,.007,.003,.003]],m,"ice")}else if(e.id==="fox")for(let d of[0,-1,1]){let T=d?.73:1;g("Fox plume "+d,[[-.068,.032,.034,.054,.083],[.38*d,.52*T,.04,.17,.167],[.11+.57*d,1.07*T,.13,.23,.21],[.21+.71*d,1.47*T,.03,.126,.112],[.13+.72*d,1.89*T,-.07,.003,.003]],(_,v,b)=>u.clone().lerp(c,bt(3*_)).lerp(m(_,v,b),bt(8*_-3.15)))}else if(e.id==="amber"){g("Amber shield",[[-.11,.052,.046,.076,.067],[.01,.39,.024,.406,.267],[.08,.941,.013,.834,.41],[.13,1.561,-.073,.74,.324],[.16,1.786,-.069,.277,.138],[.176,1.883,-.081,.002,.002]],(d,T,_)=>u.clone().lerp(Bn("#ff9019"),bt(.14+d+.44*_*_)).lerp(h,bt(d*1.6-.86)));for(let d of[-1,1])g("Resin vein "+d,[[.08,.56,d*.298,.058,.067],[.08,.951,d*.359,.272,.077],[.13,1.288,d*.323,.04,.038]],y)}else if(e.id==="rime")for(let d of[-1,1]){let T=d>0?.25:0;g("Frost fang "+d,[[-.07,.04,.05,.072,.072],[d*.22,.44,.1,.274,.25],[d*.42,.9,.11,.239,.21],[d*.48,1.4+T,.01,.141,.138],[d*.28,1.78+T,-.12,.003,.003]],m)}else if(e.id==="dawn")for(let d of[0,-1,1,-2,2]){let T=Ni(d),_=1-.12*T*T;g("Sun plume "+d,[[-.06,.03,.03,.065,.061],[d*.2,.468*_,.08,.162,.14],[.045+d*.347,1.116*_,.05+T*.081,.23,.14],[.115+d*.401,1.583*_,.02,.167,.094],[.08+d*.461,2.013*_,-.08,.004,.004]],y,"leaf")}else if(e.id==="solstice"){let d=Bn("#ffad18"),T=Bn("#bbffff");for(let _=0;_<8;_++){let v=_*po/4,b=_%2?.79:1.01,M=(S,E)=>[.05+b*S*sr(v),1.04-b*S*fo(v),.028,E,E*.84];g("Ice ray "+_,_?[M(.22,.105),M(.56,.154),M(1,.004)]:[M(.22,.105),M(.56,.154),[-.081,.036,.028,.071,.061]],(S,E,x)=>l.clone().lerp(T,bt(.23+1.3*S+.17*x*x)))}g("Sun disc",[[.05,.523,.03,.063,.043],[.05,.712,.03,.39,.244],[.05,1.04,.03,.546,.319],[.05,1.37,.03,.39,.244],[.05,1.56,.03,.063,.043]],(_,v,b)=>d.clone().lerp(h,bt(1.53*b*b-.5)).multiplyScalar(1.32),"petal")}else if(r||s){let d=u.clone().lerp(c,.22),T=s?Bn("#54f1ff").lerp(h,.21):l.clone().lerp(f,.25),_=(v,b,M)=>{let S=s?bt((v-.36)*1.85):.42*v+.18;return d.clone().lerp(c,bt(v*3)).lerp(T,S).lerp(s?p:f,bt((v-.69)*4)*.75).multiplyScalar(s?1.24+.53*Ni(M)-.32*b:.78+.24*Ni(M)+.14*b)};if(s){g("Glacier peak",[[-.1,.056,.07,.074,.074],[.039,.343,.09,.218,.224],[.116,.827,.012,.277,.298],[.163,1.48,-.075,.197,.216],[.26,2.06,-.135,.004,.005]],_);for(let v of[-1,1]){let b=v>0?.17:0;g("Frost shard "+v,[[.01,.232,.073,.078,.071],[.084+v*.16,.49,.113,.181,.19],[.12+v*.5,.987+b,.128,.168,.19],[.12+v*.78,1.415+b,.053,.003,.003]],_)}g("Frost heart",[[.035,.273,.13,.1,.1],[.091,.592,.31,.19,.166],[.103,.835,.381,.126,.12],[.119,1.17,.512,.004,.004]],_)}else{g("Stone maul",[[-.117,.043,.028,.052,.057],[.024,.228,.125,.212,.207],[.113,.525,.104,.416,.391],[.145,.956,.008,.66,.517],[.169,1.336,-.046,.496,.444],[.095,1.607,-.052,.245,.214]],_);for(let v of[-1,1]){let b=v>0?.14:0;g("Basalt tooth "+v,[[.124,.422,.041,.111,.094],[.122+v*.393,.635,.085,.275,.273],[.122+v*.543,.96+b,.132,.358,.349],[.117+v*.53,1.285+b,.108,.246,.225]],_)}}}else if(a){let d=Bn("#89ffff").lerp(h,.26),T=c.clone().lerp(Bn("#05afdd"),.57),_=(v,b,M)=>u.clone().lerp(T,bt((v-.03)*2.3)).lerp(d,bt(v*.44+.28*Ni(M)+.18*b)).lerp(p,.67*bt((Ni(b)-.83)*6)*bt(v*3)).multiplyScalar(1.16+.76*v);g("Wave crest",[[-.11,.043,.04,.048,.051],[.084,.247,.111,.197,.214],[.39,.54,.113,.244,.201],[.55,.975,.068,.263,.2],[.52,1.417,-.065,.21,.135],[.66,1.745,-.136,.129,.087],[.913,1.963,-.171,.003,.003]],_),g("Wave trough",[[.029,.157,.09,.093,.077],[-.266,.39,.114,.161,.152],[-.536,.648,.076,.197,.17],[-.679,.938,-.018,.134,.107],[-.673,1.191,-.091,.004,.004]],_),g("Wave fold",[[.066,.176,.134,.065,.063],[.176,.502,.297,.166,.122],[.082,.867,.329,.204,.145],[-.148,1.23,.301,.16,.131],[-.225,1.613,.204,.003,.003]],_)}else if(n==="leaf"){let d=l.clone().lerp(f,.3),T=d.clone().lerp(p,.46),_=(v,b)=>{let M=bt(1-Ni(b)*8),S=bt(1-Ni(4*(v-.17*b*b)-Math.round(4*(v-.17*b*b)))*7);return u.clone().lerp(c,bt(.22+v*1.32)).lerp(d,bt(.91*v+.24*b)).lerp(T,(M*.78+S*.29*(1-M))*sr(po*v)).multiplyScalar(1.18)};g("Spring leaf",[[-.11,.051,.031,.063,.056],[.056,.26,.119,.183,.208],[.208,.694,.02,.35,.23],[.304,1.107,-.102,.417,.267],[.391,1.486,-.141,.266,.17],[.471,1.796,-.135,.104,.078],[.573,1.948,-.095,.003,.003]],_),g("Left leaf",[[.004,.195,.071,.068,.064],[-.22,.439,.114,.23,.156],[-.479,.735,.122,.258,.153],[-.643,1.05,.029,.131,.091],[-.765,1.322,-.041,.003,.003]],_),g("Low leaf",[[.031,.192,.135,.09,.089],[.29,.408,.308,.186,.132],[.602,.568,.355,.212,.14],[.891,.745,.305,.092,.073],[1.068,.896,.182,.003,.003]],_)}else{let d=c.clone().lerp(f,.95),T=f.clone().lerp(h,.56),_=(v,b)=>u.clone().lerp(d,bt(2*v)).lerp(T,bt(.67*v+.18*b)).lerp(p,bt(5*(v-.78))*.83);g("Heart bud",[[-.107,.044,.041,.062,.065],[.025,.238,.118,.171,.206],[.106,.621,.063,.33,.3],[.149,1.09,.012,.36,.346],[.193,1.515,-.038,.244,.274],[.17,1.798,-.075,.006,.006]],(v,b)=>_(v,b,0).lerp(h,bt(v-.39)*.96));for(let v of[-1,1])g("High petal "+v,[[.026,.227,.088,.133,.123],[.1+v*.245,.595,.071,.285,.267],[.131+v*.44,.946,.026,.256,.291],[.141+v*.552,1.241,.02,.132,.132],[.101+v*.786,1.477,-.069,.005,.005]],_),g("Open petal "+v,[[.051,.277,.153,.036,.042],[.104+v*.17,.521,.299,.179,.161],[.11+v*.44,.619,.448,.184,.152],[.107+v*.728,.67,.461,.105,.089],[.128+v*.938,.738,.325,.004,.004]],_)}return i}function u0(n,e,t){let i=n.fire.parent;for(let o of[...i.children])o!==n.fire&&i.remove(o);let r=e.tip,s=D3(r,e,t);i.add(s);function a(o,u,l){let c=l*2*po,h=o==="strike"?sr(l*po)**2:0,f=r==="stone"||r==="ice"||e.id==="bell"||e.id==="lace";i.scale.set(1,1,1),s.rotation.set(.031*sr(2*c),.043*sr(c),f?.055*sr(c)+h*.094:.069*sr(c)),f||s.children.forEach((p,g)=>{let y=g%2?-1:1;p.rotation.z=(g?y:0)*(.072*sr(2*c+g*.63)-.106*h),p.rotation.x=.047*fo(c+g)})}return a("idle",0,0),a}var po,fo,sr,Ni,Zc,P3,c0,bt,Mf,Bn,h0=Ze(()=>{Nn();({PI:po,cos:fo,sin:sr,abs:Ni,max:Zc,min:P3,sign:c0}=Math),bt=n=>P3(1,Zc(0,n)),Mf=(n,e,t)=>new G(n,e,t),Bn=n=>new be(n)});function v0(n,e,t){let i=[],r=[],s=[];function a(u,l,c,h,f){let p=i.length/3;for(let g=0;g<=c;g++)for(let y=0;y<l;y++){let[m,d]=h(g,y*2*F3/l);if(i.push(m.x-e[0],m.y-e[1],u*m.z-e[2]),r.push(d.r,d.g,d.b),!g)continue;let T=p+g*l+y,_=p+g*l+(y+1)%l;u>0?s.push(T-l,_-l,_,_,T,T-l):s.push(T-l,T,_,_,_-l,T-l)}if(f){let g=p+(f==="end"?l*c:0);for(let y=1;y<l-1;y++)f==="end"==u>0?s.push(g,g+y,g+y+1):s.push(g,g+y+1,g+y)}}function o(u){let l=new Et;l.setAttribute("position",new it(i,3)),l.setAttribute("color",new it(r,3)),l.setIndex(s),l.computeVertexNormals();let c=new at(l,t);c.name=u,n.add(c)}return{loft:a,finish:o}}function b0(n,e,t){let i=e.tier;if(i===0)return g0;let r=n.root,s=r.getObjectByName("Head"),a=new Qt({vertexColors:!0,roughness:.38,metalness:.1,side:pt}),o=v0(s,[1.69,3.55,0],a),u=i===4,l=!u&&(e.element==="smoke"||e.element==="dark"),c=E=>new be(E),h=c(l?"#94c6de":u?"#ffba35":"#e48e47"),f=c(l?"#efffff":u?"#fff1a1":"#ffe5a7"),p=c(l?"#324868":u?"#9f4110":"#7d341b"),g=c(e.ink),y=c(e.shadow),m=c(e.glow),d=ti(y,g,e.element==="volt"?.95:.35).multiplyScalar(.57),T=t?10:16,_=[[-.154,.192,p],[-.133,.255,p],[-.109,.263,f],[-.086,.253,h],[.096,.219,h],[.118,.222,f],[.143,.199,p],[.155,.154,p]],v=ni(-.843,.279,.46).normalize(),b=ni(0,0,1).cross(v).normalize(),M=v.clone().cross(b);for(let E of[-1,1])o.loft(E,T,_.length-1,(x,w)=>{let[A,C,k]=_[x],B=i===1&&(x===3||x===4)?c(e.horn).g<.1?m:d:k;return[ni(1.543,4.51,.651).addScaledVector(v,A).addScaledVector(b,C*bn(w)).addScaledVector(M,C*ms(w)),Qc(B,.81-.19*bn(w))]});function S(E,x,w){let A=p0(x.map(([H,V,U])=>ni(H,V,U))),C=p0(x.map(([,,,H,V])=>ni(H,V??H,0))),k=t?8:14,B=(x.length-1)*(t?2:4),O=ni(0,0,1),I=ni(0,0,0),P,N;o.loft(E,k,B,(H,V)=>{let U=H/B;if(!V){let se=A.getTangent(U);I.crossVectors(O,se).normalize(),O.crossVectors(se,I).normalize(),N=A.getPoint(U),P=C.getPoint(U)}return[N.clone().addScaledVector(I,ii(.001,P.x)*bn(V)).addScaledVector(O,ii(.001,P.y)*ms(V)),w(U,V)]},"end")}if(i>=2){let E=c(e.horn),x=ti(y,c(e.main),.47),w=ti(c(e.accent),m,.26),A=u?[[2.335,4.397,0,.17,.26],[2.248,4.621,0,.256,.272],...m0[e.element].crest]:[[2.284,4.366,0,.192,.212],[2.139,4.611,0,.215,.205],[1.936,4.914,0,.185,.167],[1.634,5.087,0,.119,.088],[1.455,5.335,0,.002,.002]];S(1,A,(C,k)=>{let B=bn(k),O=u?ti(h,f,C*.8):ti(x,w,C*1.3);return ti(O,u?p:E,u?Yc(B*.6+.04):C*C)})}if(u){for(let C of[-1,1])S(C,[[2.421,4.372,.058,.105,.155],[2.289,4.523,.312,.176,.147],[2.035,4.686,.521,.163,.132],...m0[e.element].guard],(k,B)=>ti(ti(h,f,k),p,.58*ii(0,bn(B))));let E=ni(.787,.617,0).normalize(),x=ni(-E.y,E.x,0),w=c(e.element==="fire"?"#e52b24":e.element==="volt"?"#176bde":e.element==="dark"?"#10b3ee":"#9b69e0"),A=[[1,0,p],[1,.058,h],[.93,.084,f],[.76,.083,h],[.71,.071,p],[.66,.081,Qc(w,.39)],[.37,.147,w],[.006,.164,ti(w,m,.28)]];o.loft(1,8,A.length-1,(C,k)=>{let[B,O,I]=A[C],P=B*(.88+.12*bn(4*k)),N=ni(2.456,4.548,0).addScaledVector(E,O+.115*ii(0,bn(k))*B+.017).addScaledVector(x,.306*P*bn(k));return N.z+=.249*P*ms(k),[N,C<5?I:ti(I,f,ii(0,bn(k-.53))**6*.5)]},"end")}if(o.finish("Horn bands and crest"),i>=3)for(let E of[-1,1]){let x=r.getObjectByName(E>0?"Front R upper":"Front L upper"),w=v0(x,[0,0,0],a),A=ti(h,p,.27),C=[[.002,1,A],[.14,1,h],[.24,1,f],[.29,1,A],[.32,.978,d],[.52,.982,ti(d,y,e.element==="volt"?.034:.16)],[.73,1,d],[.765,.99,g],[.787,1.025,p],[.82,1.034,f],[.91,1.04,h],[.936,1.035,f],[.978,.99,p],[1,.83,p]];if(w.loft(E,t?16:28,C.length-1,(k,B)=>{let[O,I,P]=C[k],N=bn(B),H=ms(B),V=1.46+.692*d0(ii(0,1-f0(N)),1.3)*ii(0,H)-.82*ii(0,-H),U=O*V,se=.602*N*ms(U)*I,pe=.561*bn(U)*I,j=.533*H*ms(U)*I;return[ni(se-.038-.061*ii(0,-bn(U)),pe+.033+se*.075,j+.044-.051*bn(U)),Qc(P,.9+.15*bn(U)+.1*N)]},"start"),u){let k=[[0,.72,d],[.18,.97,d],[.31,1,p],[.4,1.015,h],[.7,1.02,h],[.82,1.023,f],[.91,1,p],[1,.79,d]];w.loft(E,t?20:32,k.length-1,(B,O)=>{let[I,P,N]=k[B],H=bn(O),V=ms(O),U=d0(ii(0,1-f0(H)),1.26)*ii(V,0),se=.114+.062*H-(.279+.442*U)*I,pe=Yc((-se-.07)*2),j=Yc(1.26+y0(0,V)*.58),ne=P*j,q=(.549-.074*pe*pe)*H*ne-(E>0?.276:.059)*pe,W=(.497-.106*pe*pe)*V*ne+.027+.094*pe;return[ni(q,se,W),Qc(N,.75+.21*V+.13*H)]})}w.finish("Shoulder scale "+(E>0?"R":"L"))}return g0}var ms,bn,F3,f0,ii,y0,d0,Yc,ti,Qc,ni,p0,m0,g0,x0=Ze(()=>{Nn();({sin:ms,cos:bn,PI:F3,abs:f0,max:ii,min:y0,pow:d0}=Math),Yc=n=>y0(1,ii(0,n)),ti=(n,e,t)=>n.clone().lerp(e,Yc(t)),Qc=(n,e)=>n.clone().multiplyScalar(e),ni=(n,e,t)=>new G(n,e,t),p0=n=>new Bt(n,!1,"catmullrom",.45),m0={fire:{crest:[[2.038,4.977,0,.253,.187],[1.745,5.286,0,.148,.099],[1.663,5.644,0,.002]],guard:[[1.689,4.925,.729,.152,.094],[1.379,5.107,.869,.085,.056],[1.153,5.361,.96,.002]]},smoke:{crest:[[2.017,4.954,0,.248,.179],[1.918,5.305,0,.156,.107],[2.057,5.628,0,.002]],guard:[[1.661,4.866,.647,.155,.106],[1.366,5.096,.68,.094,.062],[1.29,5.387,.675,.002]]},dark:{crest:[[1.977,4.935,0,.203,.189],[1.814,5.176,0,.138,.109],[1.875,5.439,0,.002]],guard:[[1.739,4.924,.81,.173,.117],[1.607,5.254,.922,.102,.075],[1.66,5.594,.812,.002]]},volt:{crest:[[2.026,4.923,0,.219,.182],[1.69,5.193,0,.138,.101],[1.207,5.605,0,.002]],guard:[[1.667,4.96,.667,.138,.087],[1.303,5.111,.787,.081,.059],[.796,5.271,.931,.002]]}},g0=(n,e,t)=>{}});function _0(n,e){let t=h=>n.getObjectByName(h),i=t("Head"),r=t("Jaw"),s=t("Tail swivel"),a=t("Wick"),o=t("Right wing"),u=t("Left wing"),l=[t("Left eyelid"),t("Right eyelid")],[,...c]=N3[e];return c.push(B3),(h,f)=>{if(f<=0||f>=1)return;let p=f*100,g=U3,y=0;for(;c[y][0]<p;)g=c[y++];let m=c[y],d=(p-g[0])/(m[0]-g[0]),T=d*d*(3-2*d),_=h==="idle",M=_?1:h==="strike"?.42*Math.max(0,1-f/.43):h==="flight"?.3:.24,S=A=>(g[A]+(m[A]-g[A])*T)*O3*M;if(i.rotation.z+=S(1),i.rotation.y-=S(2),i.rotation.x+=S(3),_){r.rotation.z-=S(4);let A=(g[8]??0)*(1-T)+(m[8]??0)*T;for(let C of l)C.scale.y*=1-A}let E=S(5),x=S(6);o.rotation.y+=E,u.rotation.y-=x,o.rotation.z-=E*.35,u.rotation.z-=x*.35;let w=S(7);s.rotation.y+=w,a.rotation.x+=w*.39}}var N3,U3,B3,O3,M0=Ze(()=>{N3={ember:["Lifts its chin for two little puffs of heat.",[16,-6,4,0,0,1,1,-5],[28,9,6,1,9,13,13,7],[40,0,6,1,0,5,5,4],[49,6,5,0,6,10,10,8],[70,1,2,0,0,0,0,-3]],brook:["Tests the current with one wing, then the other.",[21,-5,9,6,0,18,2,-7],[41,-8,0,0,0,6,5,1],[63,-4,-9,-6,0,2,18,9],[84,3,-3,-1,0,2,2,-2]],fern:["Bows its heavy head and closes its eyes.",[17,3,0,0,0,3,3,0],[50,-14,4,3,0,0,0,-4,.96],[65,-14,4,3,0,0,0,-2,.96],[88,-2,1,0,0,0,0,1]],voltclaw:["Spots a spark and snaps its gaze after it.",[14,-4,-12,-3,0,2,7,6],[24,-4,-12,-3,0,2,7,8,.27],[35,8,16,4,2,16,4,-10],[51,5,13,1,0,6,1,-4],[72,2,10,0,0,1,1,2]],ashdrift:["Fans a lazy curl of smoke with both wings.",[27,3,3,-3,0,17,14,-4],[43,5,9,-4,2,21,21,2],[67,-2,6,1,0,5,9,11],[87,-3,1,2,0,0,1,4]],cinderwing:["Stokes the coals with two strong wingbeats.",[17,1,3,0,0,21,21,-5],[33,-6,4,0,0,1,1,5],[48,4,3,0,3,23,23,-7],[64,-4,2,0,0,1,1,7],[80,2,0,0,0,3,3,0]],duskfire:["Raises one wing and opens its jaws for a breath of fire.",[23,-4,13,-6,0,19,3,-7],[39,-4,15,-5,0,20,2,-4,.42],[58,6,4,1,10,5,10,10],[77,-1,0,0,0,1,4,4]],nightveil:["Turns slowly toward a sound and narrows its eyes.",[29,2,14,7,0,3,0,-5],[51,3,17,8,0,2,2,-7,.52],[64,0,16,2,0,1,2,-3,.45],[83,-2,9,-2,0,0,0,2]],wraith:["Sways from horn to tail like a wisp of mist.",[22,4,-7,8,0,4,12,-9],[43,7,4,3,0,11,11,-3],[70,-4,12,-8,0,13,3,10],[87,-3,3,-3,0,5,1,6]],sunburst:["Opens its wings wide and drinks in the sun.",[18,-4,2,0,0,0,0,4],[37,9,-3,1,5,23,23,-3],[58,12,-3,1,3,21,21,-7,.89],[83,3,0,0,0,4,4,4]],tempest:["Raises one wing to feel a change in the wind.",[14,2,-4,-1,0,3,1,3],[33,4,12,-6,0,22,2,-5],[55,0,15,-5,0,18,3,-8],[74,-3,5,0,0,6,0,5]],nightbolt:["Lowers its head, then flicks its tail twice.",[23,-11,5,0,0,5,5,-6,.3],[35,-11,5,0,0,6,6,11,.35],[46,-10,6,0,0,6,6,-9,.25],[58,-9,6,0,0,5,5,10],[82,2,1,0,0,1,1,-1]],brine:["Dips its snout as if tasting the spray.",[21,-11,5,4,5,5,9,-6],[33,-9,6,4,0,5,6,-3],[54,7,10,0,1,11,9,7,.55],[74,3,4,-2,0,3,2,1]],briar:["Guards its flank with a single outstretched wing.",[21,-3,-8,2,0,12,1,4],[42,-9,-11,4,0,23,2,8,.31],[64,-7,-10,4,0,22,2,5],[85,-1,-3,1,0,7,1,-5]],umbra:["Folds both wings into a slow royal bow.",[19,6,0,0,0,22,22,-2],[32,5,1,0,0,23,23,-5],[58,-13,1,0,0,1,1,3,.8],[69,-13,1,0,0,0,0,5,.8],[86,-2,0,0,0,1,1,0]],kite:["Leans into a gust, then banks the other way.",[18,3,9,-7,0,2,17,8],[36,2,11,-6,0,3,16,4],[57,-5,-10,8,0,19,1,-11],[79,2,-3,1,0,4,5,3]],cinder:["Shows its copper plates with a deliberate turn.",[26,3,11,-2,0,8,3,-5],[48,1,16,-4,0,14,3,-8],[64,-5,14,-2,0,8,1,-4,.32],[86,0,2,1,0,2,1,2]],opal:["Traces a crescent with the tip of its nose.",[22,3,-9,-3,0,0,6,4],[48,-10,1,2,0,7,7,0],[72,6,14,5,0,9,1,-7],[88,3,7,1,0,1,0,-4]],thicket:["Dips its horns and tosses them high.",[26,-11,1,0,0,3,3,2],[39,-13,0,0,0,5,5,3,.3],[54,11,-5,-3,2,15,15,-6],[68,4,0,1,0,7,6,1]],aurora:["Unfurls its wings in a wave of northern light.",[21,3,-2,-4,0,4,18,7],[42,8,2,-1,0,18,22,2],[62,6,8,4,0,21,5,-5],[84,-3,3,2,0,5,1,-6]],star:["Tilts its face skyward and follows a falling star.",[21,10,-7,0,0,11,11,1],[38,12,-8,2,0,13,12,3],[58,1,8,4,1,9,4,-4],[74,-10,12,3,0,4,1,-6]],sunroot:["Spreads its leaf wings to catch the morning light.",[29,4,2,0,0,19,19,-5],[42,7,4,1,0,22,22,-4,.58],[61,5,8,6,0,20,18,4,.44],[86,2,1,2,0,3,2,5]],skytide:["Dips and lifts its wings like an incoming tide.",[22,-5,2,-2,0,8,8,-7],[43,4,-1,1,0,15,15,6],[58,-4,2,1,0,4,4,2],[79,6,4,-1,0,21,21,-4]],jade:["Lets its gaze flow one way and its tail the other.",[23,-3,12,2,0,5,2,-9],[44,-7,13,6,0,6,1,-12],[63,-2,-3,-3,0,0,3,5],[82,2,-6,-4,0,1,6,9]],puff:["Puffs three times, lifting its nose higher each time.",[15,3,3,2,4,2,2,-1],[25,-3,4,1,0,0,0,2],[36,5,5,0,7,5,5,-4],[48,-3,5,-1,0,0,0,4],[62,9,6,-3,11,13,13,-6],[79,2,2,0,0,2,2,3]],sprig:["Checks both sides of the path and readies a leap.",[16,-5,14,6,0,8,1,-5],[28,-4,11,3,0,5,2,1],[41,-5,-10,-4,0,1,9,8],[56,-7,0,0,0,11,11,0],[69,3,0,0,0,4,4,-6]],flint:["Tips back its head and gives one sharp snap.",[22,-7,1,0,0,2,2,3],[43,8,6,2,12,10,10,-3],[52,4,6,2,12,9,9,-5],[61,-6,6,0,0,3,3,4],[77,-2,3,0,0,1,1,6]],ribbon:["Twists its head and tail through a figure of eight.",[16,6,9,6,0,9,2,-7],[31,-5,6,-5,0,6,1,4],[46,0,0,0,0,1,1,0],[61,6,-8,-6,0,2,9,8],[77,-5,-6,5,0,1,6,-4]],coral:["Cocks its head to listen, then answers with two notes.",[24,1,11,9,0,4,1,-4],[37,1,11,8,0,5,1,-3],[49,6,4,2,6,6,6,2],[58,2,4,2,0,4,4,3],[72,9,3,0,9,9,9,5]],acorn:["Tucks its chin under the shelter of its horns.",[21,2,6,0,0,6,6,-5],[39,-12,8,-1,0,0,0,4,.5],[66,-12,7,-2,0,0,0,5,.8],[86,-3,2,0,0,1,1,0]],candle:["Watches its flame flicker with a pair of quick head tilts.",[21,3,13,7,0,7,2,6],[35,3,13,-6,0,5,1,-3],[48,4,12,5,0,6,1,4],[62,4,12,-5,0,5,1,-3],[80,-1,8,0,0,2,1,0]],squall:["Flares one wing against a sudden crosswind.",[24,-4,6,0,0,1,2,3],[34,-6,10,7,0,4,23,-9],[47,-4,7,5,0,3,17,-6],[65,2,-3,-3,0,6,3,4]],glacier:["Turns to face the cold and gives a single slow blink.",[31,4,-8,0,0,8,8,6],[47,4,-9,0,0,8,8,4,.98],[58,4,-9,0,0,8,8,2,.98],[72,4,-7,0,0,5,5,-1,.05]],orchid:["Bows to a blossom and fans it with one wing.",[27,-11,9,4,0,3,2,-4],[41,-10,10,3,0,14,2,-6],[54,-9,10,3,0,3,1,-2],[69,-7,8,2,0,17,2,4],[83,-2,4,1,0,5,1,4]],comet:["Draws back, then dives after an imaginary meteor.",[29,8,-4,0,0,4,4,-6],[48,10,-5,-3,0,7,7,-7],[61,-10,8,4,2,22,18,8],[74,-7,6,1,0,6,5,5]],eclipse:["Veils its eyes while the wings slowly meet the light.",[26,1,4,1,0,7,6,-3,.3],[47,5,6,0,0,19,19,5,.96],[67,4,4,0,0,21,21,7,.88],[87,1,1,0,0,4,4,1]],dew:["Bobs twice like a dewdrop on a leaf.",[19,-6,4,1,0,1,1,3],[32,6,5,2,2,8,8,-3],[49,-8,6,3,0,1,1,6],[66,5,6,2,1,6,6,-4],[84,-2,2,0,0,2,2,0]],soot:["Shakes the soot from its muzzle after a sneeze.",[24,7,3,0,5,6,6,-4,.5],[37,-10,2,1,1,15,15,6,.95],[47,-4,11,5,0,7,6,-4],[57,-3,-8,-6,0,5,4,4],[67,0,5,3,0,2,2,-2]],thimble:["Flashes its thorns with a quick turn and a long stare.",[20,-3,16,4,0,11,3,-7],[31,-4,15,2,0,5,2,-6,.25],[60,-4,15,2,0,5,2,-6,.25],[82,-2,3,0,0,1,0,0]],glass:["Opens one wing at a time to catch a glint of light.",[16,2,-6,-3,0,2,15,5],[31,3,-4,-1,0,1,3,1],[52,4,8,4,0,19,1,-7],[72,1,5,2,0,4,2,-3]],nettle:["Twitches both wings three times in rapid succession.",[18,1,6,1,0,13,13,-3],[27,-4,6,0,0,1,1,3],[36,1,6,1,0,16,16,-3],[45,-4,6,0,0,1,1,3],[54,2,6,1,0,18,18,-5],[69,-2,4,0,0,2,2,4]],moth:["Flutters its wings, then settles with its face to the sun.",[13,0,3,0,0,16,12,2],[24,1,3,0,0,2,5,-1],[35,4,3,0,0,14,17,2],[46,5,3,0,0,5,4,-4],[64,10,3,1,0,9,9,4,.65],[80,8,2,0,0,6,6,5,.6]],bell:["Nods with each of three soft chimes.",[14,4,2,0,4,7,7,-3],[27,-7,2,0,0,2,2,3],[39,5,3,0,4,7,7,-3],[52,-6,3,0,0,2,2,3],[64,4,4,0,4,7,7,-3],[77,-5,3,0,0,2,2,3]],hook:["Follows a tight turn with one wing still raised.",[21,5,-9,-5,0,5,13,6],[37,-5,1,1,0,3,18,0],[55,-1,14,8,0,3,19,-8],[74,5,11,4,0,4,14,-6]],fox:["Flicks its smoky tail, then peeks sideways.",[19,-2,2,-2,0,1,2,-10],[34,-4,1,0,0,2,2,-12],[46,1,17,7,0,6,2,5],[62,1,16,7,0,6,2,4,.48],[78,2,6,0,0,2,2,3]],amber:["Slowly draws its wings in around its shoulders.",[29,5,2,0,0,17,17,-7],[53,-2,1,0,0,8,8,3],[72,-8,0,0,0,0,0,6,.37],[86,-5,0,0,0,0,0,2]],lace:["Raises its wings in turn, as if weaving moonbeams.",[15,3,7,3,0,14,2,-5],[35,-2,-5,-4,0,3,16,6],[54,5,8,6,0,18,3,-8],[73,-1,-4,-3,0,4,12,4]],rime:["Bares its fangs and tosses frost from its horns.",[19,-5,8,3,8,5,5,5],[34,-7,9,3,12,8,8,7],[48,9,-8,-7,4,15,17,-7],[62,6,4,4,0,8,6,4],[76,1,0,-1,0,2,2,0]],dawn:["Sings three rising notes with wings held wide.",[15,2,3,0,5,10,10,-3],[25,-1,3,0,0,12,12,1],[38,6,2,0,8,16,16,4],[49,1,2,0,0,17,17,1],[63,11,0,0,12,22,22,-6,.66],[76,10,0,0,8,21,21,-3,.53]],solstice:["Sweeps its sun disc from side to side in a solemn salute.",[21,-4,3,0,0,7,7,10],[36,-6,4,0,0,10,10,12],[58,5,-3,0,0,15,15,-9],[72,7,-4,0,0,13,13,-11],[85,2,1,0,0,8,8,2]]},U3=[0,0,0,0,0,0,0,0],B3=[100,0,0,0,0,0,0,0],O3=Math.PI/180});function w0(n,e=!1){let t=jm(n),i=Qm(e);i.root.name=t.name,e0(i,t,e),i0(i,t,e);let r=(["water","leaf","petal","ice","stone"].includes(t.tip)?u0:o0)(i,t,e),s=b0(i,t,e),a=e?null:_0(i.root,n),o=(u,l,c)=>{i.pose(u,l,c),r(u,l,c),s(u,l,c),a?.(u,c)};return o("idle",0,0),{...i,look:t,pose:o}}var S0=Ze(()=>{Ym();Jm();t0();r0();l0();h0();x0();M0()});var T0,A0,KT,e5,E0=Ze(()=>{T0={idle:3,walk:1.1,flight:1.35,strike:1.42},A0=Math.atan2(5,11),KT=Math.cos(A0),e5=Math.sin(A0)});var C0=Ze(()=>{});function R0(n){let e=new Yn(1,1,{count:2,samples:2,resolveDepthBuffer:!1}),[t,i]=e.textures;i.generateMipmaps=!0,i.minFilter=Ai;let r={base:{value:t},mask:{value:i},stepUV:{value:new lt},lod:{value:0}},s=new un({uniforms:r,depthTest:!1,depthWrite:!1,blending:di,vertexShader:`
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
    `}),a=new at(new is(2,2),s);return a.frustumCulled=!1,{render(o,u,l,c,h){e.setSize(l,c),n.setRenderTarget(e),n.render(o,u),n.setRenderTarget(null);let f=2.15*h;r.stepUV.value.set(f/l,f/c),r.lod.value=Math.max(0,Math.log2(3.7*f)),n.render(a,u)},dispose(){a.geometry.dispose(),s.dispose(),e.dispose()}}}function wf(n,e){let t=new Map,i=document.createElement("canvas"),r=i.getContext("2d");function s(o,u,l,c,h,f){let p=Math.min(6,Math.max(1.5,Math.round(4.3/f)*.5)),g=[u,l,c,h,p].join("/"),y=t.get(g);if(y)return t.delete(g),t.set(g,y),y;let m=Math.ceil(p*3.5),d=document.createElement("canvas");d.width=n+2*m,d.height=e+2*m,i.width!==d.width&&(i.width=d.width,i.height=d.height),r.globalCompositeOperation="source-over",r.clearRect(0,0,i.width,i.height);for(let v=0;v<16;v++){let b=v*Math.PI/8;r.drawImage(o,l*n,c*e,n,e,m+p*Math.cos(b),m+p*Math.sin(b),n,e)}r.globalCompositeOperation="source-in",r.fillStyle=h,r.fillRect(0,0,i.width,i.height);let T=d.getContext("2d");T.shadowColor=h,T.shadowBlur=p*2.5,T.drawImage(i,0,0);let _={image:d,pad:m};if(t.size>=64){let v=t.keys().next().value;t.get(v).image.width=0,t.delete(v)}return t.set(g,_),_}function a(){for(let{image:o}of t.values())o.width=0;t.clear(),i.width=0}return{get:s,clear:a}}var Sf=Ze(()=>{Nn()});function H3(n){return new un({side:pt,vertexColors:!0,uniforms:{joints:{value:new Float32Array(Tf*16)},facing:{value:1},rim:{value:new At}},vertexShader:`
      uniform mat4 joints[${Tf}];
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
    `})}function V3(n){let e=w0(n,!0),t=[],i=0,r=0;if(e.root.traverseVisible(p=>{if(!(p instanceof at))return;t.push(p);let g=p.geometry,y=g.attributes.position.count;i+=y,r+=g.index?.count??y}),t.length>Tf)throw Error("Too many animated parts in "+n);let s=new Et,a=new Ut(new Float32Array(3*i),3),o=new Ut(new Float32Array(3*i),3),u=new Ut(new Float32Array(3*i),3),l=new Ut(new Uint8Array(2*i),2),c=new(i>=65536?Uint32Array:Uint16Array)(r),h=0,f=0;return t.forEach((p,g)=>{let y=p.geometry,m=y.attributes,d=m.position.count;a.array.set(m.position.array,h*3),o.array.set(m.normal.array,h*3),u.array.set(m.color.array,h*3);let T=p.material,_=T.isMeshStandardMaterial?T.roughness<.45?19:3:0;for(let v=0;v<d;v++)l.setXY(h+v,g,_);for(let v=0;v<(y.index?.count??d);v++)c[f++]=h+(y.index?y.index.getX(v):v);h+=d}),s.setAttribute("position",a),s.setAttribute("normal",o),s.setAttribute("color",u),s.setAttribute("pivot",l),s.setIndex(new Ut(c,1)),{geo:s,pose(p,g,y){e.pose(p.pose,T0[p.pose]*p.p,p.p),e.root.updateMatrixWorld(!0);for(let m=0;m<t.length;m++)t[m].matrixWorld.toArray(g,m*16);return y.setFromMatrixPosition(e.mouth.matrixWorld)}}}function k0(n,e=!1){let t={alpha:!0,antialias:e,depth:e,powerPreference:"low-power",preserveDrawingBuffer:!0},i=n.getContext("webgl2",t);if(!i)throw Error("WebGL2 unavailable");let r=new Bc({canvas:n,context:i,...t}),s=new Ks(0,1,1,0,.1,3e4);s.position.z=16e3;let a=new Qa,o=e?null:R0(r),u=new Map,l=[],c=new G,h=new kt,f=new kt().makeRotationX(7*L0);function p(y,m,d,T){let _=Math.round(y*d),v=Math.round(m*d);(n.width!==_||n.height!==v)&&r.setSize(_,v,!1),s.top=m,s.right=y,s.updateProjectionMatrix();for(let M=T.length;M<l.length;M++)l[M].visible=!1;let b=T.map((M,S)=>{let{id:E,dir:x,tilt:w=0,yaw:A=0,x:C,y:k}=M;u.has(E)||u.set(E,V3(E));let B=u.get(E),O=l[S];O||(O=new at(B.geo,H3(e)),O.frustumCulled=!1,O.matrixAutoUpdate=!1,a.add(O),l.push(O)),O.visible=!0,O.geometry=B.geo;let I=O.material.uniforms;if(I.facing.value=x,M.highlight){let H=parseInt(M.highlight.slice(1),16);I.rim.value.set((H>>16)/255,(H>>8&255)/255,(H&255)/255,1)}else I.rim.value.set(0,0,0,0);let P=B.pose(M,I.joints.value,c),N=M.w/z3;return O.matrix.makeRotationZ(-w).multiply(h.makeScale(x*N,N,N)).multiply(f).multiply(h.makeRotationY(-(30+A)*L0)).setPosition(C,m-k,S*1024),O.matrixWorldNeedsUpdate=!0,P.applyMatrix4(O.matrix),{x:P.x,y:m-P.y}});return o?o.render(a,s,_,v,d):r.render(a,s),b}function g(){o?.dispose();for(let y of l)y.material.dispose();for(let y of u.values())y.geo.dispose();l.length=0,u.clear(),a.clear(),r.dispose()}return{render:p,dispose:g}}var L0,z3,Tf,P0=Ze(()=>{Nn();S0();E0();C0();Sf();L0=Math.PI/180,z3=6.93,Tf=36});function mt(n,e,t,i,r,s,a,o,u=.1){if(r<.35)return;let l=Af[e]??(Af[e]=new Path2D(G3[e]));n.save(),n.translate(t,i),n.rotate(s),n.scale(r,r),o&&(n.lineWidth=u,n.strokeStyle=o,n.stroke(l)),n.fillStyle=a,n.fill(l),n.restore()}function D0({stamp:n,halo:e,circle:t,bubble:i,leaf:r,eclipse:s,bolt:a,seed:o,ease:u}){function l(v,b,M,S){for(let E of[-1,1]){v.save(),v.scale(E,1);for(let x=0;x<4;x++){let w=.54-.71*S+x*.32,A=M*(1.45-x*.19);n(v,"feather",.07*M,0,A,w,b[1],b[0],.12),n(v,"feather",.07*M,0,A*.82,w-.06,b[2]),n(v,"feather",.07*M,0,A*.61,w-.09,b[3])}v.restore()}mt(v,"phoenix",0,0,M*.86,0,b[3],b[0]),mt(v,"phoenix",0,0,M*.55,0,b[4]),n(v,"blaze",0,M*.74,M*.54,-1.57,b[2],b[1])}function c(v,b,M,S){mt(v,"wave",0,0,M,0,b[1],b[0],.15),mt(v,"wave",0,-M*.07,M*.84,.09,b[2]),mt(v,"foam",0,0,M,0,b[4],b[0],.058);for(let E=0;E<5;E++){let x=3.75+E*.54;i(v,b,gs(x)*M*(1+S*.47),ma(x)*M*(1.25+S*.46),M*(.093+.13*o(E)))}}function h(v,b,M,S){for(let E of[-1,1]){v.save(),v.scale(E,1);for(let x=0;x<3;x++){let w=1-x*.25;n(v,"thorn",M*.04,M*.57,M*w*(1.31+.38*S),x*.46-.23,b[1],b[0],.12),r(v,b,M*(.89+.3*S),M*(.24-x*.37),M*.57,.49-x*.62)}v.restore()}mt(v,"crownleaf",0,0,M,0,b[2],b[0],.13),mt(v,"crownleaf",0,M*.17,M*.63,0,b[3]),n(v,"shard",0,M*.17,M*.64,vs*.5,b[1])}function f(v,b,M,S){mt(v,"cloud",0,-M*.56,M,0,b[0],b[1],.12),mt(v,"cloud",0,-M*.68,M*.81,.04,"#8961bc");for(let E of[-1,1])v.save(),v.scale(E,1),v.translate(M*(.8+S*.66),M*.84),v.rotate(1.01),a(v,b,M*1.19,M*.22,S*.17,!1),v.restore();n(v,"spark",-.03*M,.19*M,M,.14,b[2],b[0],.16),n(v,"spark",0,M*.14,.8*M,.14,b[3]),n(v,"spark",0,M*.1,.53*M,.14,b[4])}function p(v,b,M,S){for(let E=0;E<4;E++){let x=E*vs*.5+S*.74,w=M*(1.06+S*.14);mt(v,"cloud",M*.72*gs(x),M*.61*ma(x),w*.81,x+1.33,b[1],b[0]),mt(v,"cloud",M*.78*gs(x),M*.66*ma(x),w*.74,x+1.33,b[2])}mt(v,"spiral",0,0,M,S*1.06,b[0],b[1]),mt(v,"spiral",0,0,M*.81,S*1.06,b[3]),n(v,"star",.35*M,-.43*M,M*.37,S,b[4])}function g(v,b,M,S){mt(v,"ember",0,0,M*1.4,S,b[1],b[0],.14),mt(v,"ember",0,0,M*1.25,S,b[2]),t(v,0,0,M*.69,b[0]),t(v,0,0,M*.73,b[3],M*.13),mt(v,"fracture",0,0,.63*M,S,b[2]),n(v,"star",.23*M,-.34*M,M*.34,.23,b[4])}function y(v,b,M,S){for(let E of[1,-1,0]){let x=M*E*(.59+.32*S),w=M*(E?.23:0),A=M*(E?.77:1.1);n(v,"blaze",x,w-.13*M,1.37*A,E*.45-vs*.5,b[2],b[0],.094),mt(v,"basalt",x,w,A,E*.39,b[0],b[3],.08),mt(v,"fracture",x,w,A*.94,E*.39,b[2]),n(v,"shard",x,w+.11*M,A*.43,vs*.5+E*.43,b[3])}}function m(v,b,M,S){for(let E of[-1,1])v.save(),v.scale(E,1),v.rotate(.37-.49*S),mt(v,"bat",0,0,.89*M,0,b[0],b[3]),mt(v,"bat",0,-.02*M,.76*M,0,b[1]),mt(v,"bat",0,-.03*M,.65*M,0,b[2]),v.restore();mt(v,"crownleaf",0,0,M*.79,vs,b[0],b[3],.13);for(let E of[-1,1])v.save(),v.scale(E,1),mt(v,"eye",.02*M,.03*M,M*.7,0,b[4]),v.restore();n(v,"blaze",0,M*.5,M*.46,1.57,b[3],b[0],.12)}function d(v,b,M,S){for(let E=0;E<3;E++){let x=E*2*vs/3+S*.91-.29;n(v,"star",gs(x)*M*1.55,ma(x)*M*1.55,M*.28,x,b[4],b[1],.21)}mt(v,"crescent",0,0,M,-.48+S*.28,b[2],b[0],.17),mt(v,"crescent",M*.03,-M*.07,M*.93,-.48+S*.28,b[3]),mt(v,"crescent",M*.09,-M*.14,M*.85,-.48+S*.28,b[4]),n(v,"star",.49*M,-.42*M,M*.62,.23,b[3],b[0],.16),n(v,"star",.49*M,-.42*M,M*.34,.23,b[4])}function T(v,b,M,S){for(let E=-1;E<2;E++){let x=E*M*.31,w=E*M*(.43+.23*S),A=E?M*.74:M;mt(v,"claw",x,w,A,.08,b[1],b[0],.18),mt(v,"claw",x,w,A*.91,.08,b[3]),mt(v,"claw",x,w,A*.72,.08,b[4])}}function _(v,b,M,S,E,x=!1){if(S<.5)return;let w=x?.55-.43*gs(E*I0):u(E*3.5);if(v.save(),e(v,0,0,S*1.88,M[2]),b==="ember"&&l(v,M,S,w),b==="brook"&&c(v,M,S,w),b==="fern"&&h(v,M,S,w),b==="voltclaw"&&f(v,M,S,w),b==="ashdrift"&&p(v,M,S,E),b==="cinderwing"){if(!x)for(let A=0;A<3;A++){let C=2.095*A+E*1.95-.67;n(v,"blaze",S*1.12*gs(C),S*1.12*ma(C),S*.64,C+.5,M[2],M[0],.11)}g(v,M,S*1.07,.68+E*.24)}if(b==="duskfire"&&y(v,M,S,w),b==="nightveil"&&m(v,M,S,w),b==="wraith"&&d(v,M,S,w),b==="nightbolt"&&T(v,M,S,w),b==="umbra"){let A=S*(1-u((E-.47)/.52));if(!x)for(let C=0;C<10;C++){let k=C*I0/10+E*.65;n(v,"shard",gs(k)*A*1.49,ma(k)*A*1.49,A*.63,k,M[3],M[0],.12)}s(v,M,0,0,x?S:A,E,!0)}v.restore()}return{crest:_}}var ma,gs,vs,I0,G3,Af,F0=Ze(()=>{({sin:ma,cos:gs,PI:vs}=Math),I0=vs*2,G3={phoenix:"M0 .93 Q-.28 .3 -.31 -.03 L-.62 -.45 Q-.38 -.5 -.22 -.42 L-.22 -.68 L-.52 -.89 Q-.13 -.87 0 -1.23 Q.13 -.87 .52 -.89 L.22 -.68 L.22 -.42 Q.38 -.5 .62 -.45 L.31 -.03 Q.28 .3 0 .93",wave:"M-1.42 .7Q-1 .55 -.91 -.23 Q-.81 -1.4 .42 -1.17 Q1.31 -1.05 1.24 .12 Q1 -.28 .79 -.22 Q.99 .05 .84 .32 Q.47 -.13 .2 .15 Q-.24 .65 .99 .81 Q.18 1.25 -1.42 .7",foam:"M-1.02 .11C-.92 -.8 -.27 -1.55 .62 -1.14 Q1.4 -.81 1.25 .17 Q1 -.16 .86 -.11 Q.98 .08 .9 .48 Q.35 -.14 .04 .37 Q-.09 -.28 .53 -.39 Q.08 -.81 -.47 -.2 Q-.16 -.71 .21 -.76 Q-.43 -.86 -1.02 .11",crownleaf:"M0 1.33 C-.21 .82 -1.12 .17 -.45 -.68 Q-.42 -.32 -.29 -.23 Q-.37 -.82 0 -1.27 Q.42 -.79 .26 -.22 Q.49 -.31 .45 -.74 C1.16 .21 .11 .86 0 1.33",cloud:"M-1.23 .36 Q-1.34 -.32 -.66 -.32 Q-.37 -1.19 .26 -.56 Q.74 -.91 .9 -.22 Q1.5 -.13 1.13 .42 Q.82 .7 -.12 .48 Q-.92 .84 -1.23 .36",spiral:"M-.35 .8C-1.35 .11 -.79 -1.04 .41 -.99 C1.54 -.94 1.31 .73 .32 .57 C-.32 .46 -.08 -.28 .31 -.07 C.19 -.28 .07 -.39 -.21 -.26 Q-.69 .09 -.35 .8",basalt:"M0 -1.22L.48 -.1L.34 .75L-.17 .94L-.54 .46L-.38 -.6Z",fracture:"M0 -1.18L.49 -.1L.24 .13L.44 .38L.13 .51L.32 .75L-.09 .9L-.27 .45L.04 .18L-.23 -.13L.11 -.36Z",bat:"M-.11 .36 Q.39 -.48 .86 -.52 Q1.68 -.81 2.15 -1.41 Q2.09 -.24 1.39 .35 Q1.28 .03 .91 .64 Q.71 .29 .29 .97Z",eye:"M.05 -.05Q.37 -.03 .64 -.33Q.55 .31 .05 -.05",claw:"M-1.29 .57Q-.13 -.07 .42 -.96 L.4 -.54L1.47 -1.29Q.77 .02 -.06 .37L.23 -.12Q-.3 .34 -1.29 .57",crescent:"M.83 -.91C-.17 -1.12 -.47 .42 .57 .48Q.96 .51 1.18 .25C.58 1.69 -1.32 1.18 -1.21 -.22C-1.1 -1.27 .14 -1.64 .83 -.91",ember:"M-.89 .45Q-.52 .12 -.11 -.69L-.04 -.38L.78 -1.19Q.48 -.57 .71 -.25 Q1.15 .4 .35 .94Q.66 .45 .4 .18Q.36 .55 -.35 .92Q-.12 .66 -.21 .39L-.89 .45"},Af={}});function sn(n,e,t,i,r){let s=n.createRadialGradient(e,t,0,e,t,i);s.addColorStop(0,r+"dc"),s.addColorStop(.44,r+"78"),s.addColorStop(1,r+"00"),n.fillStyle=s,n.fillRect(e-i,t-i,i*2,i*2)}function ut(n,e,t,i,r,s=0,a=0,o=yo){n.beginPath(),n.arc(e,t,i,a,o),s?(n.strokeStyle=r,n.lineWidth=s,n.stroke()):(n.fillStyle=r,n.fill())}function Ct(n,e,t,i){n.lineWidth=i,n.strokeStyle=t,n.stroke(e)}function xe(n,e,t,i,r,s,a,o,u=.12){if(r<.2)return;let l=Ef[e]??(Ef[e]=new Path2D(W3[e]));n.save(),n.translate(t,i),n.rotate(s),n.scale(r,r),o&&Ct(n,l,o,u),n.fillStyle=a,n.fill(l),n.restore()}function On(n,e,t,i,r,s){if(r<.2)return;n.save(),n.translate(t,i),n.rotate(s);let a=n.createLinearGradient(-r,-r*.24,r,r*.32);a.addColorStop(0,e[1]),a.addColorStop(.52,e[2]),a.addColorStop(1,e[3]),xe(n,"leaf",0,0,r,0,a,e[0],.19),xe(n,"vein",0,0,r,0,e[3]),n.restore()}function Ui(n,e,t,i,r){ut(n,t,i,r,e[1]+"cf"),ut(n,t,i,r*.82,e[2]),ut(n,t-r*.23,i-r*.31,r*.34,e[4]),ut(n,t,i,r*.78,e[3],r*.18,.24,1.4)}function jc(n,e,t,i){sn(n,0,0,t*1.9,e[2]),xe(n,"star",0,0,t*.88,i,e[2],e[0],.06),xe(n,"star",0,0,t*.56,i+.78,e[3]),xe(n,"star",0,0,t*.67,i,e[4]),sn(n,0,0,t*.81,e[4])}function z0(n,e,t,i,r,s){for(let a=0;a<3;a++){let o=i*(1.05-.34*a),u=t*(1-.12*a),l=et(17*r+a*.6)*o*.38,c=n.createLinearGradient(-u,-o,0,o*.7);c.addColorStop(0,e[a+1]+"00"),c.addColorStop(.26,e[a+1]+"b8"),c.addColorStop(.71,e[a+2]),c.addColorStop(1,s?[e[2],e[1],e[0]][a]:e[a+1]),n.beginPath(),n.moveTo(-u,0),n.bezierCurveTo(-.81*u,-o-l,-.67*u,.12*o,-.52*u,-o*.43),n.quadraticCurveTo(-.49*u,-.83*o,-.58*u,-1.32*o),n.bezierCurveTo(-.39*u,-1.13*o,-.41*u,-.52*o,-.29*u,-.89*o),n.quadraticCurveTo(-.24*u,-1.12*o,-.33*u,-1.37*o),n.bezierCurveTo(-.09*u,-1.2*o,-.025*u,-.59*o,0,0),n.bezierCurveTo(-.043*u,1.43*o,-.19*u,.62*o,-.32*u,1.14*o),n.quadraticCurveTo(-.3*u,.64*o,-.24*u,.54*o),n.bezierCurveTo(-.35*u,.7*o,-.41*u,.37*o,-.66*u,o*1.27+l),n.quadraticCurveTo(-.59*u,.65*o,-.54*u,.42*o),n.bezierCurveTo(-.7*u,.04*o,-.71*u,.93*o-l,-u,0),a===0&&(n.strokeStyle=e[0]+"c0",n.lineWidth=1.4,n.stroke()),n.fillStyle=c,n.fill()}s?(xe(n,"blaze",-i*.92,0,.86*i,0,e[0]),xe(n,"drop",-.71*i,-.12*i,i*.41,-.27,e[2])):sn(n,-1.75*i,0,i*.97,e[4])}function X3(n,e,t,i,r){let s=et(19*r)*i*.27;n.beginPath(),n.moveTo(-t,0),n.bezierCurveTo(-t*.7,-i*1.5+s,-t*.72,1.2*i,-t*.43,-.13*i),n.bezierCurveTo(-t*.28,-i*1.46,-.75*i,-1.95*i,0,-.25*i),n.bezierCurveTo(-.86*i,-.87*i,-i*.95,1.17*i,-t*.36,i*.92),n.bezierCurveTo(-t*.7,1.44*i,-t*.72,-.27*i,-t,0);let a=n.createLinearGradient(0,-i,0,i);a.addColorStop(0,e[3]),a.addColorStop(.62,e[2]),a.addColorStop(1,e[1]),n.strokeStyle=e[0],n.lineWidth=2.5,n.stroke(),n.fillStyle=a,n.fill(),n.beginPath(),n.moveTo(-t*.81,-.51*i+s*.5),n.bezierCurveTo(-t*.64,.24*i,-t*.48,i*.88,-t*.31,-i*.21),n.quadraticCurveTo(-t*.47,1.44*i,-t*.81,-.51*i+s*.5),n.fillStyle=e[4],n.fill();for(let o=0;o<5;o++){let u=gt*(o*.14+.19);ut(n,-i*(1.11-Nt(u)),-i*(.25+et(u)),i*(.22+.05*et(o*1.5+r*22)),e[4])}Ui(n,e,-.61*i,-1.82*i,.21*i),Ui(n,e,-1.54*i,-.12*i,.27*i)}function q3(n,e,t,i,r){for(let s of[-1,1]){let a=new Path2D;a.moveTo(-t,0),a.bezierCurveTo(-t*.68,i*2*s,-t*.42,-i*2*s,0,0),Ct(n,a,e[0],bs(3,i*.46)),Ct(n,a,e[s>0?2:3],bs(1.5,i*.28)),On(n,e,-t*.69,s*i*.66,i*.76,s*(.81+.22*Nt(r*17))),On(n,e,-t*.3,-s*i*.79,i*.8,s*(-.76+.25*et(r*20)))}On(n,e,-i*.5,0,i*.91,r*3)}function xo(n,e,t,i,r,s){let a=new Path2D,o=new Path2D;a.moveTo(-t,0);for(let u=1;u<8;u++){let l=-t*(1-u*.125+.05*et(2.43*u+r*5)),c=u%2===0?-1:1,h=c*i*(.53+.34*Nt(u*2.06+13*r));a.lineTo(l,h),(u===2||u===5)&&(o.moveTo(l,h),o.lineTo(l-i*.14,h*2),o.lineTo(l+i*.52,h*1.76),o.lineTo(l+i*.96,h+c*i*1.33))}a.lineTo(0,0);for(let[u,l]of[[o,.46],[a,1]])Ct(n,u,e[2]+"35",i*l*1.46),Ct(n,u,e[2]+"55",i*l*1.09),Ct(n,u,e[0],bs(1,i*l*.69)),Ct(n,u,e[2],i*l*.47),Ct(n,u,s?e[0]:e[3],i*l*.28),Ct(n,u,s?e[3]:e[4],i*l*(s?.085:.17));if(s&&t>i*5)for(let u of[-1,1])xe(n,"shard",-1.98*i,u*i*.89,i*1.43,-u*.52,e[1],e[0],.11),xe(n,"shard",-1.95*i,u*i*.84,i,-u*.52,e[3]);sn(n,-.48*i,0,i,e[3]),xe(n,"star",0,0,i*.83,-.58,e[4])}function Z3(n,e,t,i,r,s){for(let a of[-1,1]){let o=new Path2D,u=i*a,l=.9*et(r*13)*i;o.moveTo(-t,0),o.bezierCurveTo(-t*.61,3.46*u,-t*.29,-2.74*u+l,0,0),o.bezierCurveTo(-t*.24,-u*.81+l,-t*.6,u*1.21,-t,0),Ct(n,o,e[0]+"b0",1.6);let c=n.createLinearGradient(-t,0,0,0);c.addColorStop(0,e[1]+"44"),c.addColorStop(.36,e[2]),c.addColorStop(.63,e[a>0?2:1]),c.addColorStop(1,e[3]),n.fillStyle=c,n.fill(o)}if(sn(n,-t*.48,0,i,e[2]),s){for(let a=0;a<3;a++){let o=a*2.094+r*9;xe(n,"blaze",-i*(1.2+.7*Nt(o)),i*.72*et(o),i*.68,o,e[2],e[1],.28)}xe(n,"crescent",-.35*i,0,i*1.27,0,e[3],e[0],.13),sn(n,-i*.06,-.27*i,i,e[4])}else xe(n,"blaze",-.64*i,0,i*1.14,0,e[2],e[0],.18),xe(n,"blaze",-.47*i,0,i*.8,.1,e[4])}function Jc(n,e,t,i,r){let s=et(16*r)*i*.35,a=new Path2D;a.moveTo(-t,0),a.bezierCurveTo(-.75*t,-i*.87+s,-.8*t,i*.48,-.56*t,-i*.26+s),a.quadraticCurveTo(-.5*t,-1.22*i+s,-.39*t,-i*.84),a.bezierCurveTo(-.32*t,-1.48*i,-.25*t,-1.45*i,-1.55*i,-1.16*i),a.bezierCurveTo(-i*.32,-1.38*i,i*.2,-.68*i,0,0),a.bezierCurveTo(-.32*i,1.25*i,-.23*t,1.21*i,-.28*t,i*.71),a.bezierCurveTo(-.4*t,i*.93,-.37*t,i*.04-s,-.51*t,i*.4-s),a.bezierCurveTo(-.72*t,i*1.23-s,-.76*t,-i*.23,-t,0);let o=n.createLinearGradient(-i,-1.28*i,-i,i);o.addColorStop(0,e[3]),o.addColorStop(.57,e[2]),o.addColorStop(1,e[1]),Ct(n,a,e[0]+"bc",1.8),n.fillStyle=o,n.fill(a);for(let u of[1,-1]){let l=u>0?-i*1.2:-t*.52,c=u>0?-.15*i:-.08*i+s,h=i*(u>0?1:.67);sn(n,l,c,h*1.24,e[3]);let f=new Path2D;f.moveTo(l-h,c-.63*h),f.bezierCurveTo(l-.37*h,c-.78*h,l+.75*h,c-h*.72,l+.59*h,c+.05*h),f.bezierCurveTo(l+.52*h,c+h*.59,l-.26*h,c+.7*h,l-.28*h,c+.15*h),Ct(n,f,e[4],bs(.3,h*.134))}}function Q3(n,e,t,i,r){for(let s of[-1,1,0]){n.save();let a=et(gt*eu(r)),o=i*(s?.49:.75),u=-o-Math.abs(s)*t*.21,l=s*i*1.64*a;n.translate(u,l);let c=bs(0,t+u),h=l*1.25,f=new Path2D;f.moveTo(-c,-l),f.bezierCurveTo(-c*.63,h-l,-c*.22,o*1.15,0,o*.83),f.lineTo(0,-o*.77),f.bezierCurveTo(-c*.22,-o,-c*.63,h-l,-c,-l);let p=n.createLinearGradient(-c,0,0,0);p.addColorStop(0,e[0]+"00"),p.addColorStop(.52,e[1]+"b8"),p.addColorStop(.89,e[2]),p.addColorStop(1,e[4]),n.fillStyle=p,n.fill(f),n.rotate(r*7+s*.8),sn(n,0,0,o*1.82,e[3]),ut(n,0,0,o*.73,e[0]),ut(n,0,0,o*.69,e[2]),xe(n,"shard",0,0,o*.94,0,e[0],e[3],.18),xe(n,"shard",0,0,o*.8,.82,e[0],e[2],.19),xe(n,"star",-.28*o,.24*o,o*.59,.22,e[4]),n.restore()}}function Lf(n,e,t,i,r,s,a){if(r<.5)return;n.save(),n.translate(t,i),sn(n,0,0,r*2.23,e[2]);let o=n.createRadialGradient(-r*.21,-r*.18,0,0,0,r);o.addColorStop(0,"#0f0928"),o.addColorStop(.71,e[0]),o.addColorStop(.92,e[1]),o.addColorStop(1,e[2]),ut(n,0,0,r,o),ut(n,0,0,r,e[0],r*.22),ut(n,0,0,r,e[3],r*.11),ut(n,0,0,.98*r,e[4],.066*r,-1.83,-.43);let u=s*5;for(let l of[1,-1]){let c=u+(l<0?gt:0);ut(n,0,0,r*1.24,e[1],.13*r,c,c+2.1),ut(n,0,0,r*1.24,e[3],.07*r,c,c+1.82),xe(n,"star",1.24*r*Nt(c),1.24*r*et(c),r*.41,.19,e[4])}a&&(xe(n,"crown",0,0,r,0,e[3],e[0],.12),xe(n,"shard",0,-1.21*r,.21*r,1.57,e[2])),n.restore()}function kf(n){let e=eu(n);return e*(.64+.36*e)}function Cf(n,e,t,i,r,s){switch(t){case"ember":xe(n,"blaze",i,r,s,-1.48,e[2],e[0],.2),xe(n,"blaze",i,r+s*.17,s*.62,-1.56,e[4]);break;case"brook":xe(n,"drop",i,r,s,1.57,e[2],e[0],.19),xe(n,"drop",i-s*.14,r+s*.23,s*.38,1.57,e[4]);break;case"fern":On(n,e,i,r,s,-.75);break;case"voltclaw":xe(n,"spark",i,r,s*.89,.08,e[3],e[0],.18),xe(n,"spark",i,r,s*.62,.08,e[4]);break;case"ashdrift":for(let[a,o]of[[-.38,.2],[.37,.15],[0,-.34]])ut(n,i+s*a,r+s*o,s*.51,e[0]),ut(n,i+s*a,r+s*o,s*.38,e[3]);break;default:xe(n,"crescent",i+s*.18,r,s,3.7,e[3],e[0],.22),xe(n,"star",i+s*.33,r-s*.21,s*.36,0,e[4],e[0],.12)}}function N0(n,e,t,i,r,s){for(let a of[-1,1]){let o=a*i*(.72+.33*et(11*r+a)),u=i*(.91+.44*Nt(r*10+a)),l=new Path2D;l.moveTo(-t,0),l.bezierCurveTo(-t*.69,o*3,-t*.31,-a*u*s,0,0),l.bezierCurveTo(-t*.32,-a*(u-i*.16)*s,-t*.69,o*2.19,-t,0);let c=n.createLinearGradient(-t,0,0,0);c.addColorStop(0,e[1]+"00"),c.addColorStop(.36,e[2]+"e6"),c.addColorStop(.85,e[3]),c.addColorStop(1,e[4]),n.fillStyle=c,n.fill(l)}}function Y3(n,e,t,i,r){let s=vo[e.element||""]||e.id,a=1-(1-r)**3;for(let o=0;o<5;o++){let u=o*yo/5-.61+r*.88,l=i*(.24+.15*$t(o+3))*(1-.61*r),c=i*(.43+1.03*a),h=Nt(u)*c,f=et(u)*c;s==="fern"?On(n,t,h,f,l,u+r):s==="voltclaw"?xe(n,"spark",h,f,l,u+gt*.5,t[3],t[0],.17):s==="brook"?xe(n,"drop",h,f,l,u,t[3],t[1],.21):s==="ashdrift"?(ut(n,h,f,l,t[0]+"b5"),ut(n,h,f,l*.76,t[3])):s==="ember"?xe(n,"blaze",h,f,l*1.4,u,t[3],t[1],.19):xe(n,"crescent",h,f,l,u+.38,t[3],t[0],.2)}}function $3(n,e,t,i){let r=ct(i/.17),s=(2.13-r*1.28)*t;Kc(n,e,0,0,t*(.55+r*.46),i*5);for(let a=0;a<6;a++){let o=a*gt/3-r*.75;xe(n,"shard",Nt(o)*s,et(o)*s,t*(.14+.23*(1-r)),o,e[3],e[0],.19)}}function j3(n,e,t,i,r){for(let s=-1;s<=1;s++){let a=i*(s?.64:1),o=t*(s?.78:1),u=i*s*(1+.22*et(8*r)),l=n.createLinearGradient(-o,0,0,0);l.addColorStop(0,e[1]+"00"),l.addColorStop(.45,e[2]),l.addColorStop(1,e[4]),n.beginPath(),n.moveTo(-t,0),n.quadraticCurveTo(-o*.43,u*1.47+a*.87,0,u),n.quadraticCurveTo(-o*.43,u*1.47-a*.87,-t,0),n.fillStyle=l,n.fill(),xe(n,"shard",-a*1.17-Math.abs(u),u,1.18*a,.02*s,e[3],e[0],.21),xe(n,"shard",-a*.98-Math.abs(u),u,.79*a,.02*s,"#ffffff")}}function J3(n,e,t){let i=bo((e.p-Xt)/.31);if(i>=1)return;let r=e.reduced?.36:ct(i*2.45),s=t*(e.reduced?1.11:.7+.84*r);n.save(),n.translate(e.target.x,e.target.y),n.globalAlpha*=1-ct((i-.38)/.62);for(let o=0;o<4;o++){let u=gt*.5*o+.08,l=u+gt*.5-.16;ut(n,0,0,s,"#8c380e",3.3,u,l),ut(n,0,0,s,"#fff28c",1.7,u,l),xe(n,"star",Nt(u-.08)*s,et(u-.08)*s,t*.33,u+.12,"#ffec70","#7c2b18",.17)}let a=e.reduced?0:1-ct(i*2.46);if(a>0){let o=t*a*1.35;xe(n,"star",0,0,o,.21,"#ffd34d","#792c1a",.054),xe(n,"star",0,0,o*.72,.98,"#fff8a5"),xe(n,"star",0,0,o*.8,.21,"#ffffff")}n.restore()}function e_(n,e,t,i,r){let{id:s,p:a,move:o}=e,u=eu(a),l=i*kf(a),c=ar(l,(o==="ultimate"?15:12)*r)*(1-ct((a-Xt)/.088));if(c<.5)return;r=ar(r,c*.28);let h=o==="attack"||o==="mark";n.save(),n.globalAlpha*=1-ct((a-Xt)/.095),n.translate(l,0),sn(n,-r,0,r*2.16,t[2]);let f=go(e.target.y-e.source.y,e.target.x-e.source.x);if(o==="attack")j3(n,t,c,r,u);else if(o==="mark"){N0(n,t,c,r*1.21,u,2.78);for(let p=0;p<5;p++){let g=($t(p)-u+1)%1;xe(n,"star",-g*c,et(gt*g*2)*r*.68,r*.36*et(gt*g),p+u,t[4],t[1],.11)}n.save(),n.translate(-.81*r,0),n.rotate(-f),ut(n,0,0,r*1.09,t[0]+"cd"),Kc(n,t,0,0,r*1.13,u*1.34),Cf(n,t,vo[e.element||""]||s,0,0,r*.78),n.restore()}else{let p=o==="ultimate";N0(n,t,c,r*(p?1.44:1.18),u,p?3.57:2.32),s==="ember"||s==="duskfire"?z0(n,t,c,r,a,s==="duskfire"):s==="brook"?X3(n,t,c,r,a):s==="fern"?q3(n,t,c,r,a):s==="voltclaw"||s==="nightbolt"?xo(n,t,c,r,a,s==="nightbolt"):s==="ashdrift"?Jc(n,t,c,r,a):s==="cinderwing"?(p||Jc(n,t,c,r*.92,a),Q3(n,t,c,r*(p?1:.78),a)):(Z3(n,t,c,r,a,s==="wraith"),s==="umbra"&&!p&&(n.save(),n.translate(-r,0),n.rotate(-go(e.target.y-e.source.y,e.target.x-e.source.x)),Lf(n,t,0,0,r,a,!1),n.restore()))}if(o==="ultimate"&&a<Xt&&(n.save(),n.translate(-r*.94,0),n.rotate(s==="ember"?gt*.5:-f),n.globalAlpha*=1-ct((a-.5)/.07),Rf(n,s,t,r*(.88+.42*ct(u*2)),u,!0),n.restore()),!h)for(let p=0;p<12;p++){let g=($t(p)-u*1.23+2)%1,y=et(g*gt),m=-c*g,d=(p%2?-1:1)*r*(.97+$t(p+3)*1.18)*y;s==="brook"?Ui(n,t,m,d,y*r*.21):s==="fern"?On(n,t,m,d,y*r*.33,p+u*5):p%3?ut(n,m,d,y*r*.11,t[p%2+3]):xe(n,"star",m,d,y*r*.33,p+u,t[4],t[1],.1)}n.restore()}function Kc(n,e,t,i,r,s){ut(n,t,i,r,e[0],2.9),ut(n,t,i,r,e[3],1.55);for(let a=0;a<4;a++){let o=s+a*gt*.5;ut(n,t,i,r*.78,e[4],1.6,o+.16,o+1.41),xe(n,"shard",t+Nt(o)*r,i+et(o)*r,r*.39,o,e[3],e[0],.19)}}function t_(n,e,t,i,r){let s=ct((e.p-.37)/.2);if(!s)return;let a=1-kf(e.p),o=e.target.x+(e.source.x-e.target.x)*a,u=e.target.y+(e.source.y-e.target.y)*a,l=i.x-o,c=i.y-u,h=$c(l,c)*s;if(n.save(),n.translate(o+l*s,u+c*s),n.rotate(go(c,l)),n.globalAlpha*=1-ct((e.p-Xt)/.12),e.id==="voltclaw"||e.id==="nightbolt")xo(n,t,h,r*.87*s,e.p,e.id==="nightbolt");else{let f=new Path2D;f.moveTo(-h,0),f.quadraticCurveTo(-h*.38,-r*1.42*s,0,0),Ct(n,f,t[2]+"55",r*.87*s),Ct(n,f,t[0],r*.37*s),Ct(n,f,t[2],r*.22*s),e.id==="umbra"?Lf(n,t,0,0,r*.93*s,e.p,!1):e.id==="ashdrift"?Jc(n,t,ar(h,r*5),ar(r*s,h*.22),e.p):xe(n,"star",0,0,r*.81*s,.2,t[3],t[1],.21)}n.restore()}function i_(n,e,t,i,r){if(!(i<1)){n.save(),n.translate(t.x,t.y),n.scale(1,.59),sn(n,0,0,i*1.65,e[2]),ut(n,0,0,i,e[0]+"da"),ut(n,0,0,i,e[3],2);for(let s=0;s<3;s++){let a=s*yo/3+r*8;xe(n,"crescent",Nt(a)*i*.76,et(a)*i*.76,i*.91,a,e[2],e[0],.064),xe(n,"star",Nt(a)*i,et(a)*i,i*.26,a,e[4])}n.restore()}}function H0(n,e,t,i){xe(n,"shield",0,0,t,0,e[0]+"dc",e[0],.2),xe(n,"shield",0,0,t,0,e[1]+"ac",e[3],.11),xe(n,"shield",0,0,t*.78,0,e[0],e[2],.06);for(let r of[-1,1]){n.save(),n.scale(r,1);for(let s=0;s<3;s++)xe(n,"thorn",t*(.92-s*.11),t*(s*.47-.43),t*i*(.66-s*.08),-.15+s*.24,e[2],e[0],.13);n.restore()}On(n,e,0,-t*.03,.66*t,-1.19)}function V0(n,e,t,i){xe(n,"crystal",0,0,t,i,e[2],e[0],.15),xe(n,"crystal",0,0,t*.92,i,e[1],e[3],.065),xe(n,"facet",0,0,t,i,e[4]),xe(n,"shard",-t*.13,0,t*.7,i+1.61,e[3])}function mo(n,e,t,i){xe(n,"slash",0,0,t,i,e[2],e[0],.15),xe(n,"slash",0,0,t,i,e[3],e[2],.09),xe(n,"slash",0,0,t*.9,i,e[4])}function r_(n,e,t,i){let r=e.source,s=e.target,a=eu(e.p),o=r.x<s.x?-1:1;n.save(),n.globalAlpha*=1-ct((e.p-Xt)/.065);for(let u=6;u>=0;u--){let l=a-u*.055;if(l<0)continue;let c=1-l,h=c*c*r.x+2*l*c*(r.x+o*e.size*.25)+l*l*s.x,f=c*c*r.y+2*l*c*(s.y-e.size*.97)+l*l*s.y,p=i*(u===0?.92:.56-.079*u)*ct(a*5);p<.25||(u===0&&sn(n,h,f,i*2,t[2]),e.id==="brook"?Ui(n,t,h,f,p*.79):On(n,t,h,f,p,o*gt*(l-.42)))}n.restore()}function U0(n,e,t,i,r){n.save(),n.globalAlpha*=ct((r-.16)/.22)*(1-ct((r-.55)/.29));for(let s=0;s<9;s++){let a=($t(s)+r*2.6)%1,o=t.x+((s-4)*.74+.4-a)*i,u=t.y+(a-.88)*i*5.3,l=i*(.29+.15*$t(s+4))*et(a*gt);xe(n,"drop",o,u,l,1.78,e[2],e[0],.16),xe(n,"drop",o,u,l*.53,1.78,e[4])}n.restore()}function s_(n,e,t,i,r){let{id:s,p:a}=e;if(s==="nightveil"&&a<.42)return;let o=s==="nightveil"?ct((a-.42)/.15):kf(a),u=i*o,l=ar(u,r*10)*(1-ct((a-Xt)/.08));if(!(l<.5)){if(r=ar(l*.31,r),n.save(),n.translate(u,0),n.globalAlpha*=1-ct((a-Xt)/.08),sn(n,-r,0,2*r,t[3]),s==="voltclaw"||s==="nightbolt"){for(let c of[-1,1])n.save(),n.translate(0,c*r*.69*et(o*gt)),xo(n,t,l,r*.74,a+.73*c,s==="nightbolt"),n.restore();s==="nightbolt"?mo(n,t,1.38*r,.52):xe(n,"spark",0,0,r*1.1,.68,t[3],t[0],.24)}else if(s==="cinderwing"||s==="nightveil"){let c=et(gt*o);for(let h of[-1,1]){let f=h*r*(1.65*c+.34),p=new Path2D;p.moveTo(-l,0),p.quadraticCurveTo(-l*.52,-f,f*.38,f),Ct(n,p,t[0],r*.43),Ct(n,p,t[2],r*.29),Ct(n,p,t[3],r*.09),xe(n,"crescent",0,f,1.23*r,-h*.29,t[2],t[0],.12),xe(n,"crescent",0,f,r,-h*.29,t[4])}}else if(s==="ashdrift"){Jc(n,t,l,r,a);for(let c=0;c<5;c++)Ui(n,t,-l*$t(c),r*(c%2?-1:1)*et(c+a*6),r*.21)}else if(s==="ember"||s==="duskfire"){z0(n,t,l,r*.85,a,s==="duskfire");for(let c=0;c<7;c++){let h=$t(c),f=h*a*6+c*2.4,p=r*et(h*gt)*1.43;xe(n,"blaze",-h*l,p*Nt(f),r*(.24+.22*h),.1*et(f),t[s==="ember"?3:1],t[s==="ember"?1:0],.26)}s==="duskfire"&&ut(n,-.79*r,0,r*.53,t[0])}else{for(let c of[-1,1]){let h=c*r*(1.36+.82*et(13*a)),f=new Path2D;f.moveTo(-l,0),f.bezierCurveTo(-l*.73,h*2,-l*.27,-h*2,0,0),Ct(n,f,t[0]+"b0",.52*r),Ct(n,f,t[2],.36*r),Ct(n,f,t[3],.13*r),xe(n,"star",-l*.72,c*r*1.22,r*.32,a,t[4])}if(s==="brook"){for(let c=0;c<8;c++)Ui(n,t,-$t(c)*l,r*(c%2?-1:1)*(.62+.82*et(a*13+c)),r*(.15+.16*$t(c+3)));Ui(n,t,-r*.52,0,r*.79)}else s==="fern"?(On(n,t,-l*.39,r*.63,r*.92,-.87),On(n,t,-l*.67,-r*.63,r*.92,.78),H0(n,t,r*.73,1)):s==="wraith"?V0(n,t,r,1.57):(xe(n,"shard",0,0,r*1.28,0,t[2],t[0],.28),xe(n,"shard",0,0,r*.84,0,t[4]))}n.restore()}}function B0(n,e,t,i,r,s,a){if(s<=0||s>=1)return;n.save(),n.translate(e.x,e.y);let o=t.x-e.x,u=t.y-e.y,l=ct(s);n.rotate(go(u,o));let c=$c(o,u),h=c*l,f=(a?-1:1)*et(l*gt)*ar(c*.21,r*5);n.globalAlpha*=1-ct((s-.78)/.22);let p=new Path2D;p.moveTo(0,0),p.quadraticCurveTo(h*.57,f*1.6,h,f),Ct(n,p,i[0]+"bf",.54*r),Ct(n,p,i[2],.39*r),Ct(n,p,i[3],.12*r),sn(n,h,f,r*1.78,i[2]),a?(xe(n,"thorn",h,f,1.48*r,.58,i[3],i[0],.16),On(n,i,h-r*.77,f,r*.73,-.4)):(xe(n,"shard",h,f,r*1.46,0,i[3],i[0],.22),xe(n,"shard",h,f,r*.79,0,i[4])),n.restore()}function a_(n,e,t,i,r){let{id:s,reduced:a}=e,o=a?.25:r,u=ct(o*3.6);if(i*=a?.72:.88+u*.45,sn(n,0,0,i*1.7,t[2]),s==="brook"){for(let l=0;l<9;l++){let c=($t(l)+o*1.4)%1,h=(l-4)*i*.37,f=i*(c*2.17-1.26);xe(n,"drop",h,f,i*.28*et(c*gt),1.67,t[3],t[0])}xe(n,"cross",0,-i*o*.36,i*.85,.04,t[2],t[0],.18),xe(n,"cross",0,-i*o*.36,i*.63,.04,t[4])}else if(s==="fern")H0(n,t,i,u);else if(s==="ember"||s==="duskfire"){let l=s==="duskfire",c=e.kindled?1.24:1,h=e.kindled?7:5;for(let f=0;f<h;f++){let p=f/(h-1)-.5,g=(.8+Nt(p*gt)*.55)*c,y=p*i*(l?3-2*u:1.74+u),m=i*(.82-u*g*.61+et(f+o*6)*.14),d=-gt*.5+p*.41*(l?-1:1);xe(n,"blaze",y,m,g*i*.75,d,t[l?0:2],t[l?2:0],.11),xe(n,"blaze",y,m+.1*i,g*i*.51,d,t[l?2:3]),xe(n,"blaze",y,m+.18*i,g*i*.27,d,t[l?3:4])}l&&jc(n,t,i*(.47+.4*u),o*3)}else if(s==="voltclaw"){for(let l=0;l<4;l++)n.save(),n.rotate(l*gt*.5+.43*o),n.translate(i*.96,i*.96),xo(n,t,i*1.92,i*.26,o*.48+l,!1),n.restore();xe(n,"spark",0,0,i*.83,0,t[2],t[0],.22),xe(n,"spark",0,0,i*.65,0,t[4])}else if(s==="ashdrift"){for(let l=0;l<6;l++){let c=l*2.4+o*.66,h=i*(.44+.16*$t(l)),f=Nt(c)*i*.9,p=et(c)*i*.53-o*i*.55;Ui(n,t,f,p,h),xe(n,"star",f+h*.46,p-h*.66,h*.45,c,t[3])}xe(n,"drop",0,-i*.12,i*.74,gt*.5,t[3],t[0],.14),xe(n,"drop",0,-i*.1,i*.41,gt*.5,t[4])}else if(s==="wraith")for(let l of[-1,1,0])n.save(),n.translate(i*l*.58,i*.12*l*l),n.rotate(l*.57),V0(n,t,i*(l?.81:1.08),0),n.restore();else if(s==="umbra"){for(let l=0;l<3;l++){let c=l*yo/3+o*3;xe(n,"crescent",i*.45*Nt(c),i*.45*et(c),i*.95,c+.61,t[2],t[0],.17),xe(n,"crescent",i*.46*Nt(c),i*.46*et(c),i*.79,c+.61,t[3])}xe(n,"shard",0,0,i*.82,gt*.5,t[3],t[0],.11)}else if(s==="nightveil")for(let l=0;l<3;l++)mo(n,t,i*1.05,l*gt*.33+o);else mo(n,t,i*1.42,-.11),mo(n,t,i*1.42,1.46),s==="nightbolt"?xe(n,"spark",0,0,i*.94,0,t[3],t[0],.15):xe(n,"blaze",0,0,i*.63,-1.51,t[3],t[1],.13)}function O0(n,e,t,i,r,s=!1){let{move:a,id:o,p:u,reduced:l}=e,c=a==="ultimate"&&!s,h=bo((u-Xt)/(1-Xt)),f=1-(1-h)**3;if(n.save(),n.translate(i.x,i.y),n.globalAlpha*=1-ct((h-.31)/.69),e.dodged&&!s){if(!l)for(let m of[-1,1])xe(n,"crescent",m*r*(.64+f),0,r*.9,m<0?gt:0,t[3],t[1]);n.restore();return}if(a==="signature"){if(a_(n,e,t,r,h),!l){let m=r*(1-ct(h*4.3));m>.5&&jc(n,t,m*.83,.34);for(let d=0;d<(s?4:8);d++){let T=d*2.4,_=r*(1-.83*h)*(.13+.13*$t(d+4)),v=r*(.37+f*(1.47+$t(d)*.74));xe(n,d%2?"shard":"star",Nt(T)*v,et(T)*v,_,T,t[3],t[1],.18)}}n.restore();return}if(l){a==="mark"?(Kc(n,t,0,0,r*.76,0),Cf(n,t,vo[e.element||""]||o,0,0,r*.49)):c?(Rf(n,o,t,r*.59,.14),xe(n,"star",0,0,r*.18,0,t[4])):a==="attack"?xe(n,"slash",0,0,r*.81,-.21,t[3],t[0],.18):xe(n,"star",0,0,r*.37,.24,t[3],t[0],.14),n.restore();return}let p=r*(.47+.7*f);if(c&&(n.save(),n.translate(0,r*f*.42),Rf(n,o,t,p*.86*(1-.25*ct((h-.43)/.46)),h),n.restore()),!c&&a!=="attack"&&a!=="mark"&&Y3(n,e,t,r,h),a==="mark")ut(n,0,0,r*(.69+f*.42),t[0]+"ab"),Kc(n,t,0,0,r*(.69+f*.42),h*.78),Cf(n,t,vo[e.element||""]||o,0,0,r*.78);else if(a==="attack")for(let m=-1;m<=1;m++)mo(n,t,r*(m?.97:1.34),-.07+m*.26);else if(c&&o==="umbra")ut(n,0,0,p*1.48,t[3],1.7*(1-h));else for(let m of[.05,gt+.05])ut(n,0,0,p*1.31,t[0]+"88",2.45*(1-h),m+h,m+h+1.93),ut(n,0,0,p*1.31,t[3],1.65*(1-h),m+h,m+h+1.93);for(let m=0;m<(s?4:c?14:8);m++){let d=m*2.39996,T=r*(.38+f*(1.27+$t(m*4)*.91)),_=r*(1-.87*h)*(.09+.089*$t(m)),v=Nt(d)*T,b=et(d)*T+h*h*r*.61;m%3===1?xe(n,"star",v,b,_,d+h,t[4],t[1],.15):o==="fern"?On(n,t,v,b,_*1.12,d+h*3):o==="brook"?Ui(n,t,v,b,_*.66):o==="ashdrift"?ut(n,v,b,_*.81,t[2],_*.32):xe(n,"shard",v,b,_*1.46,d,t[3],t[1],.17)}let g=r*(1-ct(h*2.41)),y=c&&o==="umbra"?.36:a==="mark"||a==="attack"?.46:.77;g>.5&&jc(n,t,g*y,-.31),n.restore()}function G0(n,e){let{id:t,p:i,source:r,target:s,size:a,move:o,reduced:u,others:l}=e;if(!(i>0&&i<1&&a>0))return;let c=s.x-r.x,h=s.y-r.y,f=o==="signature",p=o==="ultimate",g=vo[e.element||""],y=f&&n_[t]||o==="mark"&&ys[g]||o==="skill"&&t==="cinderwing"&&ys.ashdrift||ys[t]||ys.ember,m=bs(11,ar(a*.104,21))*(p?1.32:o==="skill"||f?1:o==="mark"?.8:.67);if(n.save(),n.lineJoin=n.lineCap="round",!u){if(f&&t==="nightveil"&&e.home){let d=ct((i-.12)/.14)*(1-ct((i-.33)/.17))+ct((i-.67)/.12)*(1-ct((i-.81)/.19));i_(n,y,e.home,m*2.55*d,i)}if(i<.31){let d=ct(i/.13)*(1-ct((i-.14)/.17));n.save(),n.translate(r.x,r.y),n.globalAlpha*=d,p&&$3(n,y,m,i),jc(n,y,m*.68*d,.25),n.restore()}if(f&&t==="brook"){U0(n,y,s,m,i);for(let d of l)U0(n,y,d,m*.85,i)}else if(i>.37&&i<Xt+.12)for(let d of l)t_(n,e,y,d,m*.68);if(i>.12&&i<Xt+.095&&(f&&e.self?r_(n,e,y,m):(n.save(),n.translate(r.x,r.y),n.rotate(go(h,c)),e.dodged&&(n.globalAlpha*=1-ct((i-.34)/.23)),f?s_(n,e,y,$c(c,h),m):e_(n,e,y,$c(c,h),m),n.restore())),e.caster&&f&&t==="umbra"&&i>=Xt)for(let d of e.dodged?l:[s,...l])B0(n,d,e.caster,y,m*.83,(i-Xt)/.4,!1);if(e.caster&&e.reflections?.length)for(let d of e.reflections)B0(n,d,e.caster,ys.fern,m*.98,(i-Xt)/.19,!0)}if(i>=Xt){O0(n,e,y,s,m*1.47);for(let d of l)O0(n,e,y,d,m*.94,!0);if(e.critical&&!e.dodged&&J3(n,e,m*(p?1.73:1.49)),e.shattered?.length&&!u){let d=bo((i-Xt)/.32);for(let T of e.shattered)for(let _=0;_<6;_++){let v=_*yo/6+.38,b=m*(.6+(1-(1-d)**3)*2);xe(n,"shard",T.x+b*Nt(v),T.y+b*et(v)+d*d*m,m*.81*(1-d),v+d*2,"#adffff","#3255b2",.16)}}if(e.caster&&e.reflections?.length){n.save(),n.translate(e.caster.x,e.caster.y),n.globalAlpha*=1-ct((i-.76)/.19);for(let d of[-1,1])xe(n,"thorn",-d*m*.35,m*.62,m*1.44,d<0?-1.58:0,ys.fern[3],ys.fern[0],.16);n.restore()}}n.restore()}var gt,et,Nt,ar,bs,$c,go,yo,Xt,bo,ct,$t,ys,W3,Ef,eu,vo,K3,Rf,n_,W0=Ze(()=>{F0();({PI:gt,sin:et,cos:Nt,min:ar,max:bs,hypot:$c,atan2:go}=Math),yo=gt*2,Xt=.57,bo=n=>ar(1,bs(0,n)),ct=n=>(n=bo(n),n*n*(3-2*n)),$t=n=>(n+1)*.61803399%1,ys={ember:["#922340","#eb3419","#ff8c11","#ffe052","#fffbe1"],brook:["#153d9b","#067be3","#06d2f5","#83fff5","#f5fffe"],fern:["#114b45","#008143","#6dcd18","#cfff52","#ffffc8"],voltclaw:["#4c2868","#ce640f","#ffbc08","#ffef51","#fffdea"],ashdrift:["#463a60","#7a7092","#bbb0ce","#ffdac3","#fff4e7"],cinderwing:["#432546","#9b2536","#ff551f","#ffac3f","#ffefab"],duskfire:["#391433","#670849","#f42341","#ff773a","#ffdb89"],nightveil:["#162450","#2858aa","#2dcafa","#8fffff","#efffff"],wraith:["#221746","#6535b6","#bb92fa","#71fff0","#ebffff"],nightbolt:["#1e163e","#5330b1","#b559fc","#ffe353","#ffffca"],umbra:["#170b37","#571370","#c933a9","#ffd366","#fff7bf"]};W3={star:"M-1 0Q-.12 -.07 0 -1.45Q.11 -.12 1 0Q.12 .07 0 1.45Q-.11 .12 -1 0",drop:"M-1 0Q.7 -1.05 .95 0Q.69 1.05 -1 0",leaf:"M-1 0Q-.38 -1.1 1 0Q-.35 1.1 -1 0",vein:"M-1 0Q-.39 -.92 1 0Q.03 -.18 -1 0",slash:"M-1 -.85Q.32 -.15 .83 1Q.16 .21 -1 -.85",shield:"M0 -1.1 Q.45 -.75 .91 -.78 Q.98 .51 0 1.12 Q-.98 .51 -.91 -.78 Q-.45 -.75 0 -1.1",cross:"M-.32 -.89H.32V-.32H.89V.32H.32V.89H-.32V.32H-.89V-.32H-.32Z",spark:"M.46 -1.19L-.88 .24H-.21L-.48 1.14L.83 -.32H.17Z",crystal:"M0 -1.27L.51 -.39L.36 .54L0 .92L-.36 .54L-.51 -.39Z",facet:"M0 -1.27L.51 -.39L0 -.18L-.51 -.39Z",shard:"M-1 0L.28 -.34 1 0 .25 .32Z",blaze:"M.5 -.7Q-.32 -.94 -1 -.12Q-.75 -.22 -.52 -.14Q-.85 0 -.93 .36Q-.38 .12 0 .37Q.4 .62 1 .25Q.54 .35 .39 -.01Q.62 -.03 .82 -.32Q.56 -.18 .22 -.38Q.16 -.51 .5 -.7",crescent:"M-.18 -1C.92 -.72 .92 .72 -.18 1C.23 .68 .23 -.68 -.18 -1",crown:"M-.55 -.76L-.75 -1.38L-.27 -1.1L0 -1.73L.27 -1.1L.75 -1.38L.55 -.76Q0 -.97 -.55 -.76Z",feather:"M0 0C.44 -.22 .80 -.8 1 -.99Q.95 -.41 .60 -.19Q.75 -.24 .82 -.24Q.54 .18 0 0Z",thorn:"M0 0Q.8 -.26 .98 -.84Q.91 .28 0 0"},Ef={};eu=n=>bo((n-.12)/(Xt-.12));vo={Fire:"ember",Water:"brook",Nature:"fern",Electric:"voltclaw",Smoke:"ashdrift",Dark:"nightveil"};K3={stamp:xe,halo:sn,circle:ut,leaf:On,bubble:Ui,eclipse:Lf,bolt:xo,seed:$t,ease:ct},{crest:Rf}=D0(K3);n_={brook:["#064e69","#048482","#1de8ba","#9affee","#f9ffff"],ashdrift:["#302352","#66428b","#9b5dc4","#c1fa83","#f5ffbf"],wraith:["#292664","#3255b2","#58cdff","#adffff","#ffffff"]}});function X0(n,e,t,i){let r=n.find(p=>p.delta<0&&!p.upkeep),s=p=>n.some(g=>g.label===p),a=i&&(s("Ward")||s("Veil")),o=i&&s("Dodge"),u=!!r&&r.label==="Reflect",l=!!r?.critical,c=r?Hn(1,-r.delta/e):0,h=r?(.26+Math.sqrt(c)*.96)*(t?1:.7)*(a?.6:l?1.25:1):0,f=!i&&(s("Thorns")||s("Ward")||s("Veil")||n.some(p=>p.delta>0));return{events:n,hit:r,guard:a,dodge:o,reflect:u,critical:l,force:h,help:f}}function q0(n,e,t,i,r,s,a,o,u,l,c,h,f,p,g){let y=u==="attack",m=u==="ultimate",d=u==="mark",T=e.x-n.x,_=e.y-e.w*.39-(n.y-n.w*.39),v=xn(1,c_(T,_)),b=n.w,M=s&&!h,S=M?c<.17?c*.235/.17:c<.48?.235+(c-.17)*.39/.31:.625+(c-.48)*.375/.52:r,E=M?zn(c,0,.135,.31):0,x=M?zn(c,.135,y?.5:.38,.885):0,w=M?zn(c,.67,.84,.99):0,A=M&&t==="nightveil"&&u==="signature",C=A?zn(c,.15,.32,.48)+zn(c,.65,.8,.98):0,k=A?Rr((c-.3)/.05)*(1-Rr((c-.78)/.05)):0,B=y?.44:m?.14:l?.07:d?.1:.25,O=x*(m?.156:l?.1:y?.055:d?.028:.07),P=x*Hn(b*B,v*(y?.235:.16))-Hn(v*.08,b*.05)*(E+w*.34)+k*v*.235,N=o.reflect?.71:.57,H=h?0:o.force*zn(c,N,N+.085,.93),V=H-(h?0:.16*o.force*zn(c,.765,.895,1)),U=h||!o.dodge?0:zn(c,.36,.565,.88),se=h||!o.guard?0:zn(c,.32,.53,.78),pe=h||!o.help?0:zn(c,.52,.71,.96),j=a&&!h?Rr((c-.73)/.255):0,ne=.113*V+.07*j,q=b*(1-j*.99)*(1-C*.999),W=n.x+T/v*(P-ne*b)-i*b*(U*.13+.023*V),X=n.y+_/v*(P-ne*b),me=(O-.027*E-.021*w+.079*H+.135*U-.024*se+.043*pe+.14*j+.4*C)*b,ue=Math.atan2(_,Math.abs(T)+1)*.15*x-.073*E+.05*w-.164*V+.058*se+.09*U-.065*pe+.68*j,Pe=i*ue,D=9*E-12*x+18*U+8*H+5*se+11*j,We=q*((M?.51:.475)+xn(0,-ue)*.57),Fe=q*(.43+xn(0,ue-.08)*.45),Oe=i===1?We:Fe,ve=i===1?Fe:We,Le=q*((t==="umbra"?.8:.75)+Math.abs(ue)*.3),ge=Oi(W,Oe+2,g-ve-2),Ne=Oi(X-me,f+Le,p-q*.16);return{gone:j,hidden:C,lift:n.y-Ne,move:{id:t,x:ge,y:Ne,w:q,dir:i,pose:M?"strike":"idle",p:S,tilt:Pe,yaw:D,left:Oe,right:ve,height:Le}}}function Z0(n,e,t,i,r,s,a,o){let{w:u,h:l,top:c,bottom:h}=n,f=s==="ultimate",p=s==="signature",g=zn(r,.02,.45,.965),y=zn(r,.57,.616,.82),m=f?.086:p?.049:s==="mark"?.019:.03,d=o?0:Hn(1.45,a.force),T=1+g*m+y*d*(a.critical?.049:f?.036:.018),_=u,v=0,b=l,M=0;for(let{move:I,a:P}of e){_=Hn(_,I.x-I.left,P.x-P.w*.425),v=xn(v,I.x+I.right,P.x+P.w*.425),b=Hn(b,I.y-I.height);let N=Math.abs(P.x-u/2)>n.dockWidth/2+17;M=xn(M,I.y+.08*I.w,Hn(h,P.y+.19*P.w+(N?14:33)))}let S=xn(1,Hn(T,(u-4)/xn(1,v-_),(h-c)/xn(1,M-b))),E=Rr((r-.21)/.36),x=t.x+(i.x-t.x)*E,w=(t.y-.4*t.w)*(1-E)+(i.y-.4*i.w)*E,A=y*d*(a.critical?3.4:f?2.8:1.65),C=(u/2-x)*(S-1)+o_(92*r)*A,k=(l/2-w)*(S-1)+l_(81*r)*A*.8,B=Oi(C,2-_+(u/2-_)*(S-1),u-2-v+(u/2-v)*(S-1)),O=Oi(k,c-b+(l/2-b)*(S-1),h-M+(l/2-M)*(S-1));return{scale:S,x:B,y:O,vignette:(f?.32:a.critical?.19:0)*g}}function u_(n,e,t){let{events:i,hit:r,critical:s,guard:a,reflect:o}=n,u=i.filter(M=>M.upkeep),l=-u.reduce((M,S)=>M+S.delta,0),c=i.reduce((M,S)=>M+xn(0,S.delta),0),h=i.find(M=>!M.upkeep&&["Thorns","Freeze","Poison","Cleanse","Shatter","Kindle","Detonate","Pierce","Stun","Immune","+1 focus","\u22121 focus"].includes(M.label))?.label,f=i.find(M=>["Dodge","Veil","Ward","Haze","Burn"].includes(M.label))?.label,p=c?"+"+c:r?"\u2212"+Math.abs(r.delta):l?"\u2212"+l:h||f;if(!p)return;let g=o&&c?"\u2212"+Math.abs(r.delta):"",y=r?.factor??1,m=y!==1&&!s?"\xD7"+y:"",d=e?o?"Reflect KO":"KO":o?"Reflect":a?"Guard":l&&!r&&!c?u[0].label:(r||c?h:"")||m,T=l&&(r||c)?"\u2212"+l:"",_=[s?"CRIT":"",d,g||T].filter(Boolean).join(" \xB7 "),v=e||o?Bi.coral:s?Bi.gold:c?Bi.green:y>1?Bi.gold:Bi.ice,b=s?Bi.gold:c?Bi.green:r||l?t?"#fff1ac":"#ffbea3":Bi.ice;return{title:_,value:p,color:v,ink:b,numeric:!!(r||l||c)}}function Q0(n,e,t,i,r,s,a){if(t<.57)return;let{scale:o,x:u,y:l}=a,{top:c,w:h,h:f,bottom:p}=s,g=i?.5:(t-.57)/.43,y=(T,_,v)=>_+(T-_-v)/o,{tall:m}=s,d=y(c+3,f/2,l);for(let T of e){let{a:_,reaction:v,primary:b,ko:M,move:S}=T;if(!v.events.length)continue;let E=u_(v,M,T.s!==r);if(!E)continue;let{title:x,value:w,color:A,ink:C,numeric:k}=E,B=_.w<100,O=i?1:1+.11*zn(g,0,.145,.44),I=Oi(_.w*(b?.22:.18),B?16:20,b?34:28)*(k?1:.77)*(v.critical?1.12:1),P=Oi(I*.46,10,14),N=Hn(xn(60,_.w*.87),h*.3);n.save(),n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",n.font="900 "+P+"px system-ui,sans-serif";let H=x?Hn(N,n.measureText(x).width+12):0,V=x?P+6:0,U="900 "+I+"px system-ui,sans-serif";n.font=U;let se=xn(H,Hn(N,n.measureText(w).width))*.5*O+3,pe=y(3,h/2,u)+se,j=y(h-3,h/2,u)-se,ne=.14*Rr(g/.87),{reserve:q}=T,W=m&&q&&T.s===1,X=!m&&q&&p-c<430,me=W?_.y+_.w*(.34-ne)+41+V+I*.45:_.y-_.w*((X?.46:.97)+ne),Q=Hn(y(p-8,f/2,l)-I/2,xn(me,d+(V+I*.54)*O)),ue=Oi((Q-me)/xn(1,_.w*.29),0,1),Pe=X?Math.sign(h/2-_.x)*.585:!m&&!q?S.dir*.055:W?0:-S.dir*(.035+ue*.16),D=Oi(_.x+Pe*_.w,pe,j);if(n.translate(D,Q),n.scale(O,O),n.globalAlpha=1-Rr((g-.78)/.22),n.lineWidth=xn(3.5,I*.16),n.strokeStyle=Bi.navy,n.strokeText(w,0,0,N),n.fillStyle=C,n.fillText(w,0,0,N),x){let We=-I*.56-V/2;n.lineWidth=1.25,n.strokeStyle=A,n.fillStyle=Bi.navy,n.beginPath(),n.roundRect(-H/2,We-V/2,H,V,6),n.fill(),n.stroke(),n.font="900 "+P+"px system-ui,sans-serif",n.fillStyle=A,n.fillText(x,0,We,H-8)}n.restore()}}var xn,Hn,o_,l_,c_,Oi,Rr,zn,Bi,Y0=Ze(()=>{({max:xn,min:Hn,sin:o_,cos:l_,hypot:c_}=Math),Oi=(n,e,t)=>xn(e,Hn(t,n)),Rr=n=>Oi(n,0,1)**2*(3-2*Oi(n,0,1)),zn=(n,e,t,i)=>Rr((n-e)/(t-e))*(1-Rr((n-t)/(i-t)));Bi={gold:"#ffda63",green:"#98ffc1",ice:"#b8f6ff",coral:"#ffa483",navy:"#0b2442"}});function $0(){let n=[],e=2;return{reset(){n.length=0,e=2},add(t){return!Number.isFinite(t)||t<=0?!1:e>0?(e--,!1):(n.push(t),n.length>16&&n.shift(),n.length>=6&&n.slice(-6).every(i=>i>=500)?!0:n.length===16&&n.filter(i=>i>=160).length>=12&&n.reduce((i,r)=>i+r,0)>=2500)}}}var j0=Ze(()=>{});function nu(n,e){return d_.has(n)?n:e1[e]||"ember"}function p_(n,e,t,i,r){if(r<.57||r>=1)return;let s=(r-.57)/.43;n.save(),n.translate(t.x,t.y),n.globalAlpha=1-s*s,n.lineWidth=1.8,n.strokeStyle="#13264f",n.fillStyle={Ice:"#afffff",Earth:"#ffbd60",Storm:"#cebbff",Light:"#fff594"}[e];let a=e==="Light"?12:e==="Ice"?6:8;for(let o=0;o<a;o++){n.rotate(2*tu/a),n.save(),n.translate(0,-i*(.53+.72*s)),n.rotate(e==="Storm"?.98:e==="Earth"?o*2+s:0),n.scale(i*(1-.54*s),i*(1-.54*s)),n.beginPath(),n.moveTo(0,e==="Light"&&o%2===0?-.68:-.39);let u=e==="Earth"?.21:.086;n.lineTo(u,0),n.lineTo(0,.19),n.lineTo(-u,0),n.closePath(),n.lineWidth=.04,n.stroke(),n.fill(),n.restore()}n.restore()}function m_(n,e,t,i,r,s){let a=e.w*.46;n.save(),n.translate(e.x,e.y),n.scale(a,a*.34),n.globalAlpha=1-s;let o=n.createRadialGradient(0,0,.04,0,0,1.2);if(o.addColorStop(0,"#10224fea"),o.addColorStop(.68,"#10214d70"),o.addColorStop(1,"#09194500"),n.fillStyle=o,n.fillRect(-1.2,-1.2,2.4,2.4),n.beginPath(),n.arc(0,0,.99,0,2*tu),n.strokeStyle="#1625459c",n.lineWidth=4/a,n.stroke(),n.lineWidth=2/a,n.strokeStyle=t||(i?"#ffd575":"#e6fffa94"),n.stroke(),t||i){n.fillStyle=n.strokeStyle+"39",n.fill(),i&&(n.beginPath(),n.arc(0,0,1.11,0,tu*2),n.strokeStyle="#ffd278",n.stroke()),n.fillStyle="#fff1ae";for(let u=0;u<(i?12:4);u++)n.rotate(tu/(i?6:2)),n.beginPath(),n.moveTo(-.06,.99),n.lineTo(0,.88),n.lineTo(.06,.99),n.lineTo(0,1.11),n.fill()}n.scale(.75,.55),n.globalAlpha*=K0(.2,1-2*r/a),n.fillStyle=o,n.fillRect(-1.2,-1.2,2.4,2.4),n.restore()}function g_(n,e,t){let i=n.getContext("2d"),r=new Map,s=wf(420,420);for(let o of new Set(e)){let u=new Image;r.set(o,u),u.onload=t,u.src="../lab/bloodline/"+o+".webp"}function a(o,u,l,c){return(n.width!==Math.round(o*l)||n.height!==Math.round(u*l))&&(n.width=Math.round(o*l),n.height=Math.round(u*l)),i.resetTransform(),i.clearRect(0,0,n.width,n.height),c.map(({id:h,x:f,y:p,w:g,dir:y,tilt:m,highlight:d})=>{let T=r.get(h),_=f_(m)*g,v=h_(m)*g,b=De[h].tier,S=420*(.5+(2.5+(b===4?.6:b>=2?.23:0)*.48)/6.98);if(T.complete&&T.naturalWidth){if(i.setTransform(y*_*l/420,y*v*l/420,-v*l/420,_*l/420,f*l,p*l),d){let E=s.get(T,h,0,0,d,g/420);i.drawImage(E.image,-210-E.pad,-S-E.pad)}i.drawImage(T,-210,-S,420,420)}return{x:f+y*_*.35+v*.45,y:p+y*v*.35-_*.45}})}return{render:a,dispose(){s.clear(),r.forEach(o=>o.onload=null),r.clear()}}}function t1(n,e,t,i){let r=n.querySelector(".abArea"),s=r.querySelector(".abFloor"),a=r.querySelector(".abFx"),o=s.getContext("2d"),u=a.getContext("2d"),l=$0(),c=document.createElement("canvas"),h,f=0,p=0,g=1,y=!1,m=!1;function d(){if(c.removeEventListener("webglcontextlost",T),h?.dispose(),n.dataset.render==="live"){let b=c.getContext("webgl2");b&&!b.isContextLost()&&b.getExtension("WEBGL_lose_context")?.loseContext()}c.remove()}function T(){m||n.dataset.render==="sprites"||(d(),n.dataset.render="sprites",c=document.createElement("canvas"),h=g_(c,e,i),a.before(c),i())}if(t)T();else try{h=k0(c),c.addEventListener("webglcontextlost",T),n.dataset.render="live",a.before(c)}catch{T()}function _(b,M,S){f=b,p=M,y=S,g=J0(window.devicePixelRatio||1,2,Math.sqrt(14e5/K0(1,f*p)));for(let E of[a,s])E.width=Math.round(f*g),E.height=Math.round(p*g),E.getContext("2d").setTransform(g,0,0,g,0,0);l.reset()}function v(b,M,S,E,x,w){if(!f||!p||m)return;n.dataset.render==="live"&&l.add(w*1e3)&&T();let A=x?.beat,C=t?x&&x.p>=.57?.66:0:x?.p??0,k=A?.side,B=A?.targetSide,O=!!A&&k===B,I=[],P={w:f,h:p,top:0,bottom:p,dockWidth:f,tall:y};o.clearRect(0,0,f,p),u.clearRect(0,0,f,p);for(let Q=0;Q<2;Q++)for(let ue=0;ue<3;ue++){let Pe=b.teams[Q][ue];if(!Pe.hp)continue;let D=M[Q][ue],We=Q===k&&ue===A.actor,Fe=Q===B&&ue===A.target,Oe=A?.events.filter(de=>de.side===Q&&de.index===ue)??[],ve=X0(Oe,Pe.max,Fe,Q!==k),Le=!!A&&!A.after.teams[Q][ue].hp,ge=M[1-Q].reduce((de,ce)=>ce.w>de.w?ce:de),Ne=!t&&We&&!Fe?M[B][A.target]:!t&&Fe&&!O?M[k][A.actor]:ge,st=Ne.x>D.x+10?1:Ne.x<D.x-10||Q?-1:1,ft=t?0:(E/3+.19*ue+.32*Q)%1,F=q0(D,Ne,Pe.id,st,ft,We,Le,ve,A?.move,O,C,t,0,p,f),R=F.gone>.38||F.hidden>.62?null:S[Q][ue],K={...F.move,highlight:R},re=M[Q].some(de=>de.w>D.w);I.push({a:D,s:Q,i:ue,acting:We,primary:Fe,move:K,reaction:ve,ko:Le,reserve:re}),m_(o,D,R,Pe.boss>0,F.lift,F.gone)}I.sort((Q,ue)=>Number(Q.acting)-Number(ue.acting)||Q.a.y-ue.a.y);let N=I.findIndex(Q=>Q.acting),H=I.findIndex(Q=>Q.primary),V=I[H],U=I[N],se=!t&&U&&V?Z0(P,I,U.a,V.a,C,A.move,V.reaction,O):{scale:1,x:0,y:0};r.style.transform=!t&&A?"translate("+se.x+"px,"+se.y+"px) scale("+se.scale+")":"";let pe;try{pe=h.render(f,p,g,I.map(Q=>Q.move))}catch(Q){if(n.dataset.render==="live"){T();return}throw Q}if(!V||!U)return;let j=({x:Q,y:ue,w:Pe})=>({x:Q,y:ue-Pe*.4}),ne=[],q=[],W=[];for(let Q of I){let ue=j(Q.move);Q.s===B&&!Q.primary&&Q.reaction.events.some(Pe=>!Pe.upkeep&&Pe.label!=="Reflect")&&ne.push(ue),Q.reaction.events.some(Pe=>Pe.label==="Shatter")&&W.push(ue),Q.s!==k&&Q.reaction.hit&&b.teams[Q.s][Q.i].thorns&&U.reaction.reflect&&q.push(ue)}let X=nu(U.move.id,A.element),me=j(V.reaction.dodge?V.a:V.move);G0(u,{id:X,move:A.move,p:C,source:pe[N],target:me,others:ne,critical:A.critical,element:A.element,reduced:t,caster:j(U.move),home:j(U.a),self:H===N,kindled:A.events.some(Q=>Q.label==="Kindle"||Q.label==="Detonate"),dodged:V.reaction.dodge,reflections:q,shattered:W,size:V.a.w}),!V.reaction.dodge&&A.move!=="attack"&&["Ice","Light","Earth","Storm"].includes(A.element)&&p_(u,A.element,me,J0(46,V.a.w*.26),C),Q0(u,I,C,t,k,P,se)}return{draw:v,resize:_,dispose(){m=!0,d()}}}var J0,K0,h_,f_,tu,e1,d_,n1=Ze(()=>{P0();Sf();W0();Y0();j0();_i();({min:J0,max:K0,sin:h_,cos:f_,PI:tu}=Math),e1={Fire:"ember",Water:"brook",Nature:"fern",Smoke:"ashdrift",Electric:"voltclaw",Dark:"nightveil",Ice:"wraith",Light:"voltclaw",Earth:"fern",Storm:"nightbolt"},d_=new Set([...Object.values(e1),"umbra","cinderwing","duskfire"])});function y_(n){let e=[],t=[],i=(r,s=r)=>{t.push(r),e.push(s)};if(n.spread){let r=n.spread.mode==="all",s=Math.round(100*n.spread.scale)+"%";i((r?"Splash ":"Chain ")+s,"Hit "+(r?"both other foes":"the weakest other foe")+" for "+s+" ATK")}return n.ignite&&i("Burn "+n.ignite+" \xD7 2","Burn each target for "+n.ignite+" HP twice"),n.poison&&i("Poison "+n.poison+" \xD7 3","Poison for "+n.poison+" HP three times"),n.freeze&&i("Freeze +40%","Freeze for +40% on the next hit"),n.haze&&i("Halve the next attack"),n.interrupt&&i("Stun caster or drain 1 focus","Stun the announced caster or drain 1 focus"),n.evade&&i("Dodge the next hit"),n.pierce&&i("Pierce","Break Ward, Veil and Thorns"),n.harvest&&i("KO +1 team focus","On knockout, give the team 1 focus"),n.kindle&&i("Burning foes +"+n.kindle,"Add "+n.kindle+" base damage against burning foes"),n.detonate&&i("Burst Burn or Poison +"+n.detonate,"Consume Burn and Poison for their remaining damage +"+n.detonate),n.ward&&i("Ward "+n.ward+"% \xB7 Reflect "+n.thorns,"Ward one ally for "+n.ward+"% and reflect "+n.thorns+" HP"),n.teamWard&&i("Team Ward "+n.teamWard+"%","Block "+n.teamWard+"% of the next hit on each ally"),n.teamVeil&&i("Team Veil "+n.teamVeil+"%","Block "+n.teamVeil+"% of the next spell on each ally"),n.leech&&i("Drain "+n.leech,"Drain up to "+n.leech+" HP per hit"),n.heal&&i("Heal "+n.heal+" \xB7 Veil "+n.veil+"%","Heal "+n.heal+" HP and give "+n.veil+"% Veil. Others heal "+n.splashHeal),n.mending&&i("Team heal "+n.mending,"Heal all allies for "+n.mending+" HP"),n.cleanse&&i("Cleanse","Cleanse the team"),{hint:t.join(" \xB7 "),desc:e.join(". ")+"."}}function b_(n){let e=De[n],t={passive:e.passive,effect:n==="moth"?"Spells against marked rivals restore 1 focus.":n==="eclipse"?"Cut incoming hits by 45% every third turn.":e.effect};if(wi.includes(n)){let v=ka(n);return Object.freeze({...v,moves:Object.freeze({...v.moves}),...t})}let[i,r,s,a,o,u,l,c]=v_[n],[h,f=h]=e.elements,p=ka("ember").moves,g={attack:Object.freeze({...p.attack,element:h}),mark:Object.freeze({...p.mark,element:h}),skill:Pf(e.skill,i,1,h,r),signature:Pf(s,a,1,f,{...o,cooldown:2,badge:s}),ultimate:Pf(u,l,3,e.elements.at(-1),c)},y=e.traitStat==="HP"?e.traitBonus:0,m=e.traitStat==="Attack"?e.traitBonus:0,d=108/e.power,T=67+Math.round(.57*(e.hp-y)*d)+y,_=16+Math.round(.5*(e.attack-m)*d)+m;return Object.freeze({hp:T,attack:_,moves:Object.freeze(g),...t})}function Jt(n){if(!i1.has(n))throw new RangeError("Unknown adventure species");return i1.get(n)}var Ht,Vn,xs,Lr,an,or,lr,zi,ga,_o,va,jt,En,rt,v_,Pf,i1,r1=Ze(()=>{_i();el();Ht=n=>({spread:{mode:"all",scale:n}}),Vn=n=>({spread:{mode:"weakest",scale:n}}),xs=(n,e=0)=>({ally:!0,ward:n,thorns:e}),Lr=(n,e,t=0)=>({ally:!0,heal:n,splashHeal:e,veil:t,cleanse:!0}),an=n=>({ignite:n}),or={freeze:!0},lr={haze:!0},zi={pierce:!0},ga={interrupt:!0},_o=n=>({leech:n}),va=n=>({poison:n}),jt=n=>({teamWard:n}),En=n=>({mending:n}),rt=(...n)=>Object.assign({},...n),v_={sunburst:[1.12,an(6),"Corona",.82,Vn(.67),"Solar Storm",1.55,rt(Ht(.44),an(5))],tempest:[1.06,lr,"Static Lock",.6,ga,"Thunderhead",1.58,rt(Ht(.35),lr)],brine:[1.08,Vn(.38),"Salt Wash",0,Lr(31,7,35),"Living Current",1.62,rt(Vn(.5),En(9))],briar:[1.12,jt(24),"Briar Wall",0,xs(47,31),"Hedge Maze",1.67,rt(jt(42),va(7))],kite:[1.13,Vn(.37),"Slip Cut",1.21,zi,"Sky Lance",2.03,Vn(.36)],cinder:[1.17,jt(27),"Molten Plate",0,xs(72,16),"Caldera",1.63,rt(Ht(.49),jt(32))],opal:[1.04,_o(12),"Prism",.9,or,"Pearl Tide",1.51,rt(Ht(.39),_o(5))],thicket:[1.11,jt(20),"Root Snare",.7,ga,"Timberfall",1.9,rt(zi,jt(26))],aurora:[.96,Vn(.44),"Polar Arc",.91,or,"Curtain of Light",1.43,Ht(.49)],star:[1.02,an(6),"Nova",.91,{detonate:13},"First Sun",1.6,rt(Ht(.41),an(4))],sunroot:[1.13,an(4),"Seed Song",0,Lr(20,4,50),"Orchard Blaze",1.63,rt(En(9),an(6))],skytide:[1.11,lr,"Riptide",.94,or,"Cloud Ocean",1.6,rt(Ht(.32),{teamVeil:55})],jade:[1.19,_o(10),"Emerald Spray",.91,va(7),"Floodplain",1.71,rt(Vn(.67),_o(12))],puff:[1,Ht(.28),"Bubble Trap",.73,ga,"Mist Bank",1.59,rt(lr,{teamVeil:50})],sprig:[1.14,va(5),"Leaf Dash",1.08,{harvest:!0},"Thorn Volley",1.63,Ht(.41)],flint:[1.26,zi,"Spark Stone",.92,an(8),"Fault Rupture",1.78,rt(Ht(.37),zi)],ribbon:[1.15,an(5),"Fire Twist",.84,Vn(.66),"Cyclone",1.65,rt(Vn(.62),an(6))],coral:[1.05,En(5),"Reef Hymn",0,Lr(25,9,40),"Resonance",1.49,rt(En(8),{teamVeil:32})],acorn:[1.16,jt(27),"Bark Guard",0,xs(78,12),"Great Oak",1.76,rt(jt(50),_o(16))],candle:[1.03,an(6),"Flame Dance",.93,{kindle:20},"Bonfire",1.55,rt(Ht(.42),an(4))],squall:[1.08,lr,"Dust Devil",.65,ga,"Gale Wall",1.62,rt(Ht(.36),jt(25))],glacier:[1.1,or,"Ice Wall",0,xs(60,20),"Frozen Lake",1.7,rt(or,jt(40))],orchid:[1.1,En(5),"Lotus Pool",0,Lr(30,8,35),"Petal Storm",1.53,rt(Ht(.37),En(9))],comet:[1.17,zi,"Meteor Tail",.92,an(7),"Impact Crater",1.86,rt(Vn(.47),{harvest:!0})],eclipse:[1.13,{teamVeil:42},"Dark Sky",.8,lr,"Moonfall",1.64,rt(Ht(.37),zi)],dew:[1.07,En(6),"Morning Rain",0,Lr(37,6,32),"Fresh Spring",1.61,rt(En(16),{cleanse:!0})],soot:[1.11,an(6),"Coal Rush",.95,{kindle:19},"Ash Heap",1.64,rt(Ht(.4),an(5))],thimble:[1.15,jt(28),"Burr Coat",0,xs(51,27),"Hollow Tree",1.75,rt(lr,jt(40))],glass:[1.17,zi,"Cut Crystal",.96,or,"Mirror Shards",1.69,rt(zi,Vn(.52))],nettle:[1.06,va(6),"Live Thorn",.64,ga,"Briar Bolt",1.62,rt(Vn(.52),va(8))],moth:[1.1,lr,"Moon Dust",.85,va(8),"Daybreak",1.57,rt(Ht(.42),{teamVeil:35})],bell:[1.04,En(7),"Frost Song",0,Lr(34,9,24),"Glacier Chime",1.57,rt(or,En(13))],hook:[1.16,{harvest:!0},"Sky Hook",.61,ga,"Blazing Talon",1.77,rt(zi,an(8))],fox:[1.06,lr,"False Flame",.84,{evade:!0},"Three Lanterns",1.55,rt(Ht(.32),an(5))],amber:[1.2,jt(28),"Resin Coat",0,xs(70,19),"Golden Citadel",1.74,rt(jt(43),Vn(.41))],lace:[1.12,En(6),"Lunar Web",0,Lr(31,5,51),"Night Blossom",1.58,rt(En(14),{teamVeil:40})],rime:[1.08,or,"Frost Fang",1.08,zi,"Hailstorm",1.69,rt(or,Ht(.33))],dawn:[1.05,En(6),"Sun Hymn",0,Lr(29,8,41),"First Chorus",1.58,rt(En(12),jt(23))],solstice:[1.14,jt(25),"Ice Halo",0,xs(62,24),"Midnight Sun",1.7,rt(jt(38),Ht(.36))]};Pf=(n,e,t,i,r)=>Object.freeze({name:n,power:e,cost:t,element:i,...r,...y_(r)});i1=new Map(wn.map(n=>[n,b_(n)]))});function M_(n,e){if(n.physical)return 1;let t=De[e.id].elements,i=n.element,r=t.some(a=>s1[i]?.includes(a)),s=t.some(a=>a===i||s1[a]?.includes(i));return r===s?1:r?Au:Eu}function f1(n,e,t={}){if(!a1(n)||!a1(e))throw new RangeError("Choose three distinct species per team");let i=Number.isFinite(t.difficulty)?o1(t.difficulty,.7,1.25):1,r=iu(t.boss)?t.boss:0;function s(a,o,u){let l=Jt(a),c=o&&u===0?r:0,h=t.levels?.[a],f=!o&&Number.isInteger(h)?o1(h,1,10):1,p=Math.round(l.hp*(o?i*(1+c*.15):1+(f-1)*.028)),g=Math.round(l.attack*(o?i:1+(f-1)*.022));return{id:a,hp:p,max:p,attack:g,level:f,boss:c,identity:!!Rs(a),focus:1,mark:null,markBy:null,burn:0,ticks:0,haze:!1,ward:0,veil:0,dodge:!1,struck:!1,hit:!1,faded:!1,cooldown:0,freeze:!1,poison:0,poisonTicks:0,thorns:0,used:!1,armor:0,barbs:!1}}return{teams:[n.map((a,o)=>s(a,0,o)),e.map((a,o)=>s(a,1,o))],turn:0,winner:null,difficulty:i,boss:r,active:[0,0],arena:0}}function Df(n){let e=Du(n);return n.hp&&n.boss&&e.push({name:"Captain",desc:"Empowered reply every third turn. Stun or knock out to cancel."}),n.hp&&n.armor&&e.push({name:"Hardening",desc:"Block "+n.armor+"% until switching out."}),n.hp&&n.barbs&&e.push({name:"Static Barbs",desc:"Next hit deals 9 extra damage."}),e}function d1(n,e,t,i=0){return!iu(e)||!_s.includes(t)?null:Jt(n.teams[i][e].id).moves[t].ally?i:1-i}function p1(n,e,t){if(n?.winner!==null||!iu(e?.actor)||!iu(e.target)||!_s.includes(e.move))return!1;let i=n.teams[t][e.actor],r=Jt(i.id).moves[e.move],s=r.ally?t:1-t;return!!i.hp&&(e.targetSide===void 0||e.targetSide===s)&&Qr(n.teams[s][e.target],r.filter)&&i.focus>=r.cost&&(!r.cooldown||!i.cooldown)}function c1(n){let e=n.teams.map(t=>t.some(i=>i.hp));return!e[0]||!e[1]?e[0]?0:e[1]?1:2:null}function ya(n){if(!n||n.winner!==null)return null;let[e,t]=n.teams,i=n.turn,r=Kt(t),s=Kt(e);if(!r.length||!s.length)return null;let a=!!(n.boss&&t[0].hp&&i%3===2),o=n.difficulty>=1.1,u=n.difficulty<.86,l=a?0:r[(o?Math.floor(i/2):i)%r.length],c=t[l],h=Jt(c.id).moves,f=u?s[(i+1)%s.length]:s[Math.floor(i/2)%s.length];o&&(f=s.sort((y,m)=>+!!e[m].mark-+!!e[y].mark||e[y].hp-e[m].hp)[0]);let p=c.focus===3?"ultimate":a?c.focus?"skill":"attack":!u&&!e[f].mark&&c.focus===1?"mark":c.focus?"skill":"attack";!a&&!u&&c.focus&&!c.cooldown&&p!=="ultimate"&&i%4===1&&(h.signature.ally?kr(t[wo(t)])>=24&&(p="signature",f=wo(t)):p="signature");let g=h[p];return{actor:l,target:f,move:p,targetSide:g.ally?1:0,element:g.element,name:g.name,desc:g.desc,charged:a}}function u1(n,e,t,i=null){let{actor:r,target:s,move:a}=t,o=!!(e&&n.teams[e][r].boss&&n.turn%3===2),u=Jt(n.teams[e][r].id).moves[a];if(!o&&!u.interrupt&&(u.ally&&n.teams[e].every(j=>wi.includes(j.id))||n.teams.every(j=>j.every(ne=>wi.includes(ne.id))))){let j=Bu(n,e,t);return j.after.active=[...n.active],j.after.active[e]=r,j.charged=!1,j}let l=w_(n),c=l.teams[e],h=l.teams[1-e],f=c[r],p=f.id,g=Jt(p).moves[a],y=l.active[e],m=y!==r,d=f.focus===3;m&&(c[y].armor=0),l.active[e]=r;let T=S_(a),_=a==="ultimate",v=a==="signature",b=[],M={charged:o,side:e,actor:r,target:s,move:a,element:g.element,targetSide:g.ally?e:1-e,after:l,events:b},S=(j,ne,q,W=0)=>b.push({side:j,index:ne,delta:W,label:q}),E=()=>S(e,r,De[p].passive),x=(j,ne,q)=>{let W=c[j];if(!W?.hp||!kr(W))return 0;p==="dew"&&!f.used&&(ne+=5,f.used=!0,E());let X=Math.min(ne,kr(W));return X?(W.hp+=X,S(e,j,q,X),p==="bell"&&W.mark&&(W.mark=W.markBy=null,S(e,j,De[p].passive)),p==="lace"&&j!==r&&x(r,12,De[p].passive),X):0},w=(j,ne,q,W,X)=>{let me=l.teams[j],Q=me[ne];if(!Q.hp)return 0;let ue=Q.hp*2>=Q.max,Pe=Math.min(Q.hp,Math.max(1,Math.round(q)));if(Q.id==="solstice"&&Pe===Q.hp&&!Q.used&&(Q.used=!0,Pe--,S(j,ne,De.solstice.passive)),Q.hp-=Pe,S(j,ne,W,-Pe),X&&Object.assign(b.at(-1),X),ue&&Q.hp&&Mo(Q)){let D=me.find(We=>We.id==="dawn"&&!We.used&&We.hp);if(D){D.used=!0;let We=Math.min(kr(Q),25);Q.hp+=We,S(j,ne,De.dawn.passive,We),b.at(-1).source="dawn"}}return Pe},A=j=>{h[j]?.hp&&!h[j].haze&&(h[j].haze=!0,S(1-e,j,"Haze"))},C=(j,ne,q)=>{for(let W of Kt(c))c[W][j]<ne&&(c[W][j]=ne,c[W][j+"By"]=p,S(e,W,q))},k=j=>{let ne=c[j];(ne.ticks||ne.poisonTicks||ne.freeze||ne.haze)&&(ne.ticks=ne.burn=ne.poison=ne.poisonTicks=0,ne.haze=ne.freeze=!1,S(e,j,"Cleanse"))},B=j=>{for(let ne of j)ne.cooldown&&ne.cooldown--},O=j=>{for(let ne of Kt(l.teams[j])){let q=l.teams[j][ne];for(let[W,X,me]of[["ticks","burn","Burn"],["poisonTicks","poison","Poison"]])!q.hp||!q[W]||(w(j,ne,q[X],me,{upkeep:!0,source:q[X+"By"]}),--q[W]||(q[X]=0))}};if(B(c),f.cooldown=g.cooldown||f.cooldown,f.focus=Math.min(3,f.focus+(a==="attack"?1:a==="mark"?2:-g.cost)),g.ally){let j=c[s];if(g.ward&&(j.ward<g.ward&&(j.wardBy=p),j.ward=Math.max(j.ward,g.ward),j.thornsBy=p,j.thorns=g.thorns,S(e,s,"Thorns")),g.heal){for(let ne of Kt(c))k(ne),x(ne,ne===s?g.heal:g.splashHeal,g.name);if(j.veil<g.veil&&(j.veilBy=p),j.veil=Math.max(j.veil,g.veil),S(e,s,"Veil"),p==="sunroot")for(let ne of Kt(c))x(ne,8,De[p].passive);p==="brook"&&x(wo(c),14,De[p].passive)}return O(e),l.winner=c1(l),M}let I=f.haze;I&&(f.haze=!1,S(e,r,"Haze"));let P=0,N=0,H;function V(j,ne,q,W=!1){let X=h[j];if(!X?.hp)return 0;let me=ge=>S(1-e,j,ge);if(X.dodge)return X.dodge=!1,me("Dodge"),0;let Q=W&&T&&X.mark,ue=M_(g,X),Pe=X.ticks>0,D=ne*(o?1+f.boss*.27:1);W&&g.kindle&&X.ticks&&(D+=g.kindle,me("Kindle")),W&&g.detonate&&(X.ticks||X.poisonTicks)&&(D+=g.detonate+X.burn*X.ticks+X.poison*X.poisonTicks,X.ticks=X.burn=X.poisonTicks=X.poison=0,me("Detonate")),X.freeze&&(X.freeze=!1,D*=1.4,me("Shatter")),I&&(D*=.5),f.mark&&h.some(ge=>ge.hp&&ge.id==="tempest")&&(D*=.82,S(e,r,De.tempest.passive)),p==="sunburst"&&T&&d&&(D*=1.18,E()),p==="glass"&&X.hp===X.max&&(D*=1.15,E()),p==="hook"&&m&&W&&(D*=1.2,E()),p==="rime"&&Mo(f)&&!f.used&&(D+=24,f.used=!0,E()),p==="nettle"&&f.barbs&&(f.barbs=!1,D+=9,E()),p==="moth"&&Q&&f.focus<3&&(f.focus++,E()),p==="voltclaw"&&!f.struck&&(D*=1.12,E()),p==="nightbolt"&&Mo(X)&&(D*=1.24,E()),p==="duskfire"&&T&&Pe&&(D*=1.18,E()),p==="umbra"&&Q&&(D*=1.25,E()),f.struck=!0,Q&&(M.combo=__.get(h1(Q,g.element))||"Mark burst",D*=M.combo==="Steam Burst"?1.5:1.2,X.markBy!==p&&c.some(ge=>ge.id===X.markBy)&&M.combo!=="Mark burst"&&(D*=x_,M.critical=!0,M.setupBy=X.markBy),X.mark=X.markBy=null);let We=[],Fe=yu(f,X,ue,{cast:T,power:n.turn%3===2,procs:We});for(let ge of We)ge.def?me(ge.name):E();X.id==="amber"&&(X.armor&&(Fe*=1-X.armor/100,me(De.amber.passive)),X.armor=Math.min(20,X.armor+5)),(X.id==="briar"||X.id==="thimble"&&!X.hit)&&(P+=X.id==="briar"?8:6,H=X.id,me(De[X.id].passive)),X.id==="nettle"&&T&&(X.barbs=!0,me(De.nettle.passive)),X.id==="ashdrift"&&!X.hit&&(Fe*=.9,me(De.ashdrift.passive)),X.id==="nightveil"&&T&&(Fe*=.9,me(De.nightveil.passive)),X.id==="wraith"&&Mo(X)&&!X.faded&&(Fe*=.6,X.faded=!0,me(De.wraith.passive)),X.hit=!0,g.pierce&&(X.ward||X.veil||X.thorns)&&(X.ward=X.veil=X.thorns=0,me("Pierce")),X.thorns&&(H=X.thornsBy,P+=X.thorns,X.thorns=0);let Oe=()=>Math.min(X.hp,Math.max(1,Math.round(D*Fe*ue))),ve=(ge,Ne)=>{let st=Oe();Fe*=1-X[ge]/100,X[ge]=0,me(Ne),Object.assign(b.at(-1),{source:X[ge+"By"],saved:st-Oe()})};X.ward&&ve("ward","Ward"),X.veil&&T&&ve("veil","Veil");let Le=w(1-e,j,D*Fe*ue,q,W&&M.critical?{factor:ue,critical:!0}:{factor:ue});if(p==="soot"&&Pe&&x(r,4,De.soot.passive),p==="orchid"&&x(wo(c),7,De.orchid.passive),p==="coral"){let ge=Kt(c).filter(Ne=>c[Ne].hp*2<=c[Ne].max).sort((Ne,st)=>kr(c[st])-kr(c[Ne]))[0];ge!==void 0&&x(ge,20,De.coral.passive)}if(g.leech&&(N+=Math.min(Le,g.leech)),p==="umbra"&&Q&&x(r,12,De.umbra.passive),!X.hp){if(W&&g.harvest)for(let ge of Kt(c))c[ge].focus>=3||(c[ge].focus++,S(e,ge,"+1 focus"));return p==="nightbolt"&&a==="skill"&&(f.focus++,S(e,r,"+1 focus")),Le}if(a==="mark"&&(X.mark=g.element,X.markBy=p,me(g.element+" mark"),X.id==="fox"&&!X.used&&(X.used=!0,f.mark=De.fox.elements[0],f.markBy=X.id,S(e,r,De.fox.passive))),T){let ge=g.ignite||(p==="ember"?_?10:6:p==="cinderwing"?4:p==="duskfire"&&_?7:0);ge&&(X.burnBy=p,X.burn=ge,X.ticks=2,me(p==="cinderwing"?De[p].passive:"Burn")),p==="duskfire"&&!_&&!v&&X.ticks&&(X.ticks++,me("+1 burn")),W&&g.haze&&A(j),W&&(p==="ashdrift"&&!v||p==="wraith"&&_)&&A(j),W&&g.poison&&(X.poisonBy=p,X.poison=g.poison,X.poisonTicks=3,me("Poison")),W&&g.freeze&&(X.freeze=!0,me("Freeze")),W&&g.interrupt&&(i?.actor===j?(M.interrupted="Stun",me("Stun")):X.focus&&(X.focus--,me("\u22121 focus")))}return Le}let U=p==="nightbolt"&&_&&Mo(h[s])?16:0,se=V(s,f.attack*g.power+U,"",!0),pe=Kt(h).filter(j=>j!==s);if(T){if(p==="brook"){for(let W of Kt(c))c[W].ticks&&(c[W].burn=c[W].ticks=0,S(e,W,"Cleanse"));if(x(wo(c),14,De[p].passive),_)for(let W of Kt(c))x(W,12,g.name)}if(g.teamWard&&C("ward",g.teamWard,"Ward"),g.teamVeil&&C("veil",g.teamVeil,"Veil"),g.cleanse)for(let W of Kt(c))k(W);if(p==="sunroot")for(let W of Kt(c))x(W,8,De.sunroot.passive);if(p==="brine"&&se&&x(l1(c),8,De.brine.passive),g.mending)for(let W of Kt(c))x(W,g.mending,g.name);g.evade&&(f.dodge=!0,S(e,r,"Dodge")),p==="fern"&&C("ward",_?55:30,"Ward"),p==="nightveil"&&!v&&C("veil",_?80:50,"Veil"),p==="wraith"&&!v&&!f.dodge&&(!f.mark||_)&&(f.dodge=!0,S(e,r,"Dodge")),p==="umbra"&&!v&&x(r,Math.min(se,_?18:10),"Drain");let j=g.spread,ne=$o(h,s,j),q=l1(h,s);for(let W of pe){let X=ne.includes(W);X&&j.status==="Haze"&&A(W);let me=M.combo==="Flashover"?8:M.combo==="Shock"&&W===q?16:0,Q=me+(X&&j.scale?j.scale*f.attack:0);j?.filter&&!Qr(h[W],j.filter)&&b.push({side:1-e,index:W,label:"Immune",blocked:j.status||"spread",delta:0}),Q&&V(W,Q,me?M.combo:j.mode==="weakest"?"Chain":"Splash")}if(M.combo==="Avalanche"&&h[s].hp&&(h[s].freeze=!0,S(1-e,s,"Freeze")),M.combo==="Sunshower"&&C("ward",20,"Ward"),M.combo==="Blackout"&&A(s),M.combo==="Bloom")for(let W of Kt(c))x(W,10,"Bloom");N&&x(r,N,"Drain")}return P&&w(e,r,P,"Reflect",{source:H}),O(e),M.interrupted&&(B(h),O(1-e)),l.winner=c1(l),M}function ru(n,e){if(!So(n,e))return null;let t=ya(n),i=u1(n,0,e,t),r=[i];!i.interrupted&&t&&p1(i.after,t,1)&&r.push(u1(i.after,1,t));let s=r.at(-1).after;return s.turn++,s.turn>=T_&&s.winner===null&&(s.winner=2),{state:s,after:s,beats:r}}var _s,x_,If,h1,__,s1,a1,iu,o1,w_,So,Kt,kr,l1,wo,Mo,S_,T_,su=Ze(()=>{el();_i();Vo();Cu();r1();({allMoves:_s,criticalMultiplier:x_}=Ko),If=Object.freeze([...jo,{name:"Avalanche",elements:["Ice","Earth"],desc:"Freeze the rival for a follow-up hit."},{name:"Sunshower",elements:["Light","Storm"],desc:"Shield allies for 20%."}]),h1=(n,e)=>[n,e].sort().join("/"),__=new Map(If.map(n=>[h1(...n.elements),n.name])),s1=Object.freeze({...Yo,Fire:["Nature","Ice"],Nature:["Electric","Earth"],Water:["Fire","Earth"],Earth:["Electric","Light"],Ice:["Storm","Nature"],Storm:["Water","Smoke"],Light:["Dark","Ice"]});a1=n=>Array.isArray(n)&&n.length===3&&new Set(n).size===3&&[...n].every(e=>wn.includes(e)),iu=n=>Number.isInteger(n)&&n>=0&&n<=2,o1=(n,e,t)=>Math.max(e,Math.min(t,n));w_=n=>({...n,active:[...n.active],teams:n.teams.map(e=>e.map(t=>({...t})))});So=(n,e)=>p1(n,e,0),Kt=n=>[0,1,2].filter(e=>n[e].hp),kr=n=>n.max-n.hp,l1=(n,e)=>Kt(n).filter(t=>t!==e).sort((t,i)=>n[t].hp-n[i].hp)[0],wo=n=>Kt(n).sort((e,t)=>kr(n[t])-kr(n[e]))[0],Mo=n=>n.hp*2<n.max,S_=n=>n==="skill"||n==="ultimate"||n==="signature",T_=30});function y1(n,e){let t=Jt(n).moves[e];return e==="signature"?t.ally?Xi(t.ward?"sig-fern":"sig-brook"):t.interrupt?Xi("sig-voltclaw"):t.freeze?Xi("sig-wraith"):t.ignite?Xi("sig-ember"):Xi("sig-"+n)||Xi("sig-"+nu(n,t.element)):Xi(e==="ultimate"?n:e)||b1(t.element)}function x1(n,e){let t=e.state,i={actor:0,move:"attack",target:0},r=0,s=e.low,a=[],o=e.muted,u=1,l=!1,c=!1,h=!1,f,p=null,g=0,y=0,m=0,d=0,T=0,_=[[],[]],v=[[],[]],b=document.createElement("section");b.className="abBattle",b.setAttribute("aria-label","Dragon battle"),b.dataset.boss=String(e.boss),b.dataset.motion=s?"low":"full",b.innerHTML=Sd+`
  <div class="abBoard">
    <div class="abArea"><canvas class="abFloor" aria-hidden="true"></canvas><canvas class="abFx" aria-hidden="true"></canvas>
      <svg class="abAim" aria-hidden="true"><path stroke="#082440" stroke-width="7"/><path stroke="#fff7b5" stroke-width="3"/><circle r="0" stroke="#ffe373" stroke-width="3"/></svg>
      <div class="abTargets">${[0,1].map(Y=>ba.map(ee=>`<button type="button" class="abUnit" data-unit="${Y}-${ee}"></button>`).join("")).join("")}</div>
    </div>
    <div class="abBelt">${_s.map(Y=>`<button type="button" data-move="${Y}" class="abOrb"></button>`).join("")}</div>
    <div class="abToast" role="status" hidden></div>
    <header class="abTop">
      <button type="button" class="abRound" data-ab="pause" aria-label="Pause battle"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 4h5v16H5zM14 4h5v16h-5z"/></svg></button>
      <div><div class="abTitle"></div><div class="abReply"></div></div>
      <button type="button" class="abRound" data-ab="speed" aria-label="Double battle speed" aria-pressed="false">1\xD7</button>
    </header>
    <footer class="abDock">
      <button type="button" class="abRound" data-ab="info" aria-label="Powers and battle guide">i</button>
      <div class="abDetails" aria-live="polite"><div class="abAction"></div><div class="abHint"></div></div>
      <button type="button" class="abGold" data-ab="cast"></button>
    </footer>
  </div>
  <div class="abCurtain" hidden>
    <div class="abMenu" role="dialog" aria-modal="true" aria-label="Battle paused">
      <div class="abScroll" tabindex="0"></div>
      <div class="abTools"><button type="button" data-ab="leave">Retreat</button><button type="button" data-ab="sound"></button><button type="button" class="abGold" data-ab="resume">Resume</button></div>
    </div>
  </div>`,n.append(b);let M=Y=>b.querySelector(Y),S=Y=>M('[data-ab="'+Y+'"]'),E=M(".abBoard"),x=M(".abArea"),w=M(".abBelt"),A=M(".abToast"),C=M(".abTitle"),k=M(".abReply"),B=M(".abAction"),O=M(".abHint"),I=S("cast"),P=M(".abCurtain"),N=M(".abScroll"),H=[0,1].map(Y=>ba.map(ee=>M('[data-unit="'+Y+"-"+ee+'"]'))),V=_s.map(Y=>M('[data-move="'+Y+'"]')),U=t1(b,t.teams.flat().map(Y=>Y.id),s,W),se=(Y,ee)=>De[t.teams[Y][ee].id].name,pe=()=>t.teams[0][i.actor],j=()=>d1(t,i.actor,i.move),ne=Y=>ba.filter(ee=>So(t,{actor:i.actor,move:Y,target:ee})),q=()=>"<small>Turn "+(t.turn+1)+"</small> ";function W(){!d&&!c&&!h&&!l&&!document.hidden&&(d=requestAnimationFrame(Ne))}function X(Y){A.hidden=!1,A.textContent=Y,clearTimeout(T),T=window.setTimeout(()=>A.hidden=!0,2300)}function me(){for(let Y of[B,O,k,C]){Y.style.fontSize="";let ee=Y.dataset.full;ee&&(Y.textContent=ee);let te=Y===B||Y===C?14:10;if(Y.clientWidth&&Y.scrollWidth>Y.clientWidth){let ye=parseFloat(getComputedStyle(Y).fontSize)*Y.clientWidth/Y.scrollWidth;Y.style.fontSize=Hi(te,ye-.3)+"px",Y.scrollWidth>Y.clientWidth&&Y.dataset.short&&(Y.textContent=Y.dataset.short)}}}function Q(){let Y=x.clientWidth,ee=x.clientHeight;if(!Y||!ee)return;let te=bd(Y,0,ee);b.dataset.vertical=String(te.tall),b.dataset.tight=String(!te.tall&&ee<252),b.style.setProperty("--ab-size",te.size+"px"),V.forEach((ye,z)=>{let he=te.belt[z];ye.style.left=he.x+"px",ye.style.top=he.y+"px"});for(let ye of[0,1]){let z=ye?Hi(0,t.teams[ye].findIndex(fe=>fe.hp)):i.actor,he=[z,...ba.filter(fe=>fe!==z)];for(let[fe,Se]of he.entries()){let oe=te.seats[ye][fe],ie=H[ye][Se];!te.tall&&fe===2&&(oe.y=Pr(oe.y,ee-39)),te.tall&&ye&&fe===0&&(oe.y+=Hi(0,oe.w*.81-oe.y+2)),_[ye][Se]=oe;let{x:Te,y:Ve,w:Ge}=oe,$e=Hi(71,Pr(Ge*.86,134));ie.style.left=Hi($e/2+1,Pr(Y-$e/2-1,Te))+"px",ie.style.top=Ve+"px",ie.style.width=Hi($e,Ge*.94)+"px",ie.style.height=Hi(44,Ge*.82+31)+"px",ie.style.setProperty("--ab-plate",$e+"px"),ie.style.setProperty("--ab-text",Hi(10,Pr(14,Ge*.095))+"px");let xt=!te.tall&&fe===2&&ee<380;ie.style.setProperty("--ab-badge-x",(xt?(ye?-1:1)*Ge*.69:0)+"px"),ie.style.setProperty("--ab-badge-y",(xt?Ge*.38:!te.tall&&fe===0||te.tall&&ye&&fe===0?-9:0)+"px")}}me(),U.resize(Y,ee,te.tall),W()}function ue(Y,ee,te){let ye=Bd(t,ee),z=te?ya(t):null;for(let he of[0,1])for(let fe of ba){let Se=H[he][fe],oe=Y.teams[he][fe],ie=ye[he][fe],Te=he===ee.side&&fe===ee.actor,Ve=he===1&&fe===z?.actor,Ge=Te?"actor":ie.role;if(v[he][fe]=m1[Ge]||"",Object.assign(Se.dataset,{hp:oe.hp,focus:oe.focus,kind:Ge,id:oe.id,boss:oe.boss}),Se.disabled=!oe.hp||!te,Se.hidden=!oe.hp,!oe.hp)continue;Se.style.setProperty("--ab-line",m1[Ge]||"#a6ebff");let $e=te?Hi(0,Pr(oe.max,ie.hp)):oe.hp,xt=Df(oe).filter(ur=>ur.name!=="Captain").map(ur=>ur.name),Pt=$e-oe.hp,Aa=Pt?(Pt>0?"+":"\u2212")+Math.abs(Pt):"",xi=ie.role==="primary"?R_:C_[ie.role]||"",Es=De[oe.id].name,zo=xt.length?xt[0]+(xt.length>1?" +"+(xt.length-1):""):"",Ea=te&&ie.factor&&ie.factor!==1?(ie.factor>1?"\u25B2":"\u25BC")+"\xD7"+ie.factor:"",Hr=te?zo||Ea:"";Se.setAttribute("aria-pressed",String(Te||ie.main)),Se.setAttribute("aria-label",[he?"Rival":"Ally",Es,oe.hp+" of "+oe.max+" HP",oe.focus+" focus",oe.boss?"Captain":"",Ve?"Next to act":"",...xt,Aa&&Aa+" HP",Ea].filter(Boolean).join(", ")),Se.innerHTML=`
        ${Hr?'<span class="abStatus">'+Hr+"</span>":""}
        <span class="abPlate">
          <span class="abName">${Ve?"<b>"+g1+"</b>":""}${oe.boss?v1:""}<span>${Es}</span></span>
          <span class="abBar">
            <i style="width:${100*Hi(oe.hp,$e)/oe.max}%;--ab-stripe:${Pt>0?"#5dfbb4":"#ff8655"}"></i>
            <i style="width:${100*Pr(oe.hp,$e)/oe.max}%"></i>
            ${b1(De[oe.id].elements[0])}<strong>${oe.hp}</strong>
            ${xi?"<b>"+xi+"</b>":""}
          </span>
          <span class="abFocus">${ba.map(ur=>'<i class="'+(ur<oe.focus?"abLit":"")+'"></i>').join("")}</span>
        </span>`}}function Pe(){let Y=pe();for(let[ee,te]of V.entries()){let ye=_s[ee],z=Jt(Y.id).moves[ye],he=z.cooldown&&Y.cooldown,fe=!ne(ye).length;te.dataset.locked=String(fe),te.dataset.support=String(!!z.ally),te.setAttribute("aria-pressed",String(i.move===ye)),te.setAttribute("aria-label",z.name+", "+(he?"ready in "+he+" turns":z.cost+" focus")+(fe?", unavailable":"")+". "+z.desc),te.innerHTML=y1(Y.id,ye)+"<span>"+E_[ye]+"</span>"+(z.cost?"<b>"+(he?"\u25F7 "+he:z.cost)+"</b>":"")}}function D(){let Y=i.move;if(!So(t,i)){let Ge=ne(Y);Ge.length?i.target=Ge[0]:i={actor:i.actor,move:"attack",target:ne("attack")[0]}}f=ru(t,i);let[ee,te]=f.beats,ye=ya(t),z=Jt(pe().id).moves[i.move],he=!!ye?.charged&&!!te,fe=j()===1;fe&&(r=i.target),Object.assign(b.dataset,{phase:"ready",turn:t.turn,actor:i.actor,move:i.move,target:i.target,side:j(),charged:he}),C.innerHTML=q()+(e.boss?v1:"")+To(e.title);let Se=(Ge,$e)=>Ge.events.filter(xt=>xt.side===$e&&!xt.upkeep).reduce((xt,Pt)=>xt+Pt.delta,0),oe=Ge=>{let $e=Se(Ge,Ge.targetSide),xt=Ge.events.some(Pt=>!Pt.upkeep&&Pt.side===Ge.targetSide&&Pt.index!==Ge.target&&Pt.delta);return $e?($e>0?" +":" \u2212")+Math.abs($e)+(xt?" total":""):""},ie=te?.events.some(Ge=>Ge.side===te.targetSide&&Ge.index!==te.target&&Ge.delta&&!Ge.upkeep),Te=te?ie?oe(te):" \u2192 "+se(ye.targetSide,ye.target)+oe(te):"";k.dataset.short=te?(he?"Charged \xB7 ":ye.name+" ")+Te:"",k.innerHTML=te?(he?"Charged \xB7 ":g1+" ")+ye.name+Te:f.after.winner===0?"Winning blow":f.after.winner===2?"Draw":f.after.winner===1?"Last stand":"Counter stopped";let Ve=(ee.critical?"CRIT \xB7 ":"")+(ee.combo||z.name)+oe(ee);B.dataset.short=Ve,B.dataset.full=Ve+" \u2192 "+se(ee.targetSide,ee.target),O.dataset.full=fe?i.move==="attack"?t.turn===0?"Pick a dragon, move and rival":"Gain 1 focus \xB7 Tap a rival to aim":i.move==="mark"?"Gain 2 focus \xB7 Prime a combo":z.hint||z.desc:"Tap an ally to help",O.dataset.short=i.move==="attack"?"Tap a rival to aim":i.move==="mark"?"Gain 2 focus \xB7 Mark":z.element+" \xB7 "+z.cost+" focus",I.textContent=i.move==="attack"?"Strike":"Cast",I.setAttribute("aria-label",z.name+" on "+se(ee.targetSide,ee.target)),w.hidden=!1,Pe(),ue(t,ee,!0),Q()}function We(Y){let ee=ne(Y),te=pe(),ye=Jt(te.id).moves[Y];if(!ee.length){X(ye.name+" \xB7 "+(ye.cooldown&&te.cooldown?"Ready in "+te.cooldown+" turns":te.focus<ye.cost?"Needs "+ye.cost+" focus. Try Mark.":"No valid targets."));return}if(i.move=Y,j()===0){let z=t.teams[0],he=ya(t);i.target=ye.ward&&he?.targetSide===0?he.target:ee.sort((fe,Se)=>z[Se].max-z[Se].hp-(z[fe].max-z[fe].hp))[0]}else i.target=r;D()}function Fe(Y,ee){if(Y===j()){if(!So(t,{...i,target:ee})){X("This dragon is immune. Choose another.");return}i.target=ee}else Y?i={actor:i.actor,move:"attack",target:ee}:i={actor:ee,move:"attack",target:r};D()}function Oe(Y){if(o||l)return;let ee=p.beat,te=t.teams[ee.side][ee.actor].id;cr.play(Y,nu(te,ee.element),ee.move,u,s)}function ve(){let Y=f.beats[g],ee=Jt(t.teams[Y.side][Y.actor].id).moves[Y.move];p={beat:Y,p:0,hit:!1,ko:Y.events.some(te=>te.delta<0&&!Y.after.teams[te.side][te.index].hp)},b.dataset.phase="casting",b.dataset.charged=String(!!Y.charged),C.textContent=Y.combo||ee.name,k.dataset.short="",k.textContent=(Y.side?"Counter \xB7 ":"")+se(Y.side,Y.actor)+" \u2192 "+se(Y.targetSide,Y.target),B.dataset.full=B.dataset.short="",O.dataset.full=O.dataset.short="",B.textContent=Y.charged?"Charged attack":Y.side?"Rival\u2019s turn":se(0,Y.actor),O.textContent=ee.hint||ee.desc,w.hidden=!0,I.textContent="Skip",I.setAttribute("aria-label","Skip exchange"),ue(t,Y,!1),me(),Oe("cast"),m=0,W()}function Le(Y){if(zd(p,Y,u,s)){let ee=p.beat;ue(ee.after,ee,!1);let te=ee.events.filter(ye=>ye.side===ee.targetSide&&ye.index===ee.target);Oe(p.ko?"ko":ee.critical?"critical":te.some(ye=>ye.label==="Dodge")?"dodge":te.some(ye=>ye.delta>0)?"heal":te.some(ye=>ye.label==="Ward")?"guard":"hit")}p.p<1||(t=p.beat.after,++g<f.beats.length?ve():ge())}function ge(){if(t=f.after,p=null,t.winner!==null){b.dataset.phase="done",h=!0,e.finish(a);return}i={actor:pe().hp?i.actor:t.teams[0].findIndex(ee=>ee.hp),move:"attack",target:r},D()}function Ne(Y){if(d=0,l||c||h||document.hidden)return;let ee=m?(Y-m)/1e3:0;if(m&&ee<(p?.014:.03)){W();return}m=Y;let te=Pr(.1,ee);s||(y+=te),p&&Le(te),!(h||c)&&(U.draw(t,_,v,y,p,ee),(p||!s&&b.dataset.render==="live")&&W())}function st(){S("sound").textContent=o?"Sound off":"Sound on",S("sound").setAttribute("aria-pressed",String(!o))}let ft=null;function F(Y=!1){_e(),l=!0,b.dataset.phase="paused",cr.enable(!1),ft=document.activeElement,E.inert=!0,A.hidden=!0;let ee=pe(),te=ya(t),ye=Jt(ee.id).moves,z="<h2>"+To(Y?De[ee.id].name+" \xB7 Powers":"Battle paused")+"</h2><p>"+To(e.title)+" \xB7 "+To(e.enemyName)+" \xB7 Turn "+(t.turn+1)+"</p>",he="<h3>How to battle</h3><p>Tap your dragon, choose a move, then tap a rival. The striped bar previews the change in HP. Confirm with the gold button. A green spell helps a teammate instead. You can also drag a move onto a dragon and release to cast.</p><p>Strike gives one focus diamond. Mark gives two and sets up a stronger spell. Skills and specials cost one. Save three for your ultimate. Tap the arrowed rival to stop its counter with a stun or knockout.</p>",fe=te?"<h3>Next reply</h3><p><b>"+se(1,te.actor)+" \xB7 "+(te.charged?"Charged ":"")+te.name+"</b> \u2192 "+se(te.targetSide,te.target)+". "+te.desc+"</p>":"",Se="<h3>"+De[ee.id].name+" \xB7 "+ee.focus+"/3 focus</h3>"+_s.map(oe=>{let ie=ye[oe];return"<p>"+y1(ee.id,oe)+"<b>"+ie.name+"</b> \xB7 "+(ie.physical?"Physical":ie.element)+(ie.cost?" \xB7 "+ie.cost+" focus":"")+(ie.cooldown?" \xB7 "+ie.cooldown+" turn recharge":"")+"<br>"+ie.desc+"</p>"}).join("");N.innerHTML=z+(Y?Se+fe+he:fe+he+Se)+t.teams.map((oe,ie)=>"<h3>"+(ie?To(e.enemyName):"Your flight")+"</h3>"+oe.map(Te=>{let Ve=De[Te.id],Ge=Jt(Te.id);return"<p><b>"+Ve.name+"</b> \xB7 "+Ve.elements.join(" / ")+" \xB7 "+Ve.role+"<br>"+Te.hp+"/"+Te.max+" HP \xB7 "+Te.attack+" ATK \xB7 "+Te.focus+" focus<br>"+(Ge.passive?"<b>"+Ge.passive+"</b> \xB7 "+Ge.effect:"")+Df(Te).map($e=>"<br><b>"+$e.name+"</b> \xB7 "+$e.desc).join("")+"</p>"}).join("")).join("")+"<h3>Mark combos</h3>"+If.map(oe=>"<p><b>"+oe.name+"</b> \xB7 "+oe.elements.join(" + ")+"<br>"+oe.desc+"</p>").join("")+"<p>Retreat ends this attempt. Return to the map to try again.</p>",P.hidden=!1,N.scrollTop=0,st(),S("resume").focus({preventScroll:!0})}function R(){l=!1,E.inert=!1,P.hidden=!0,b.dataset.phase=p?"casting":"ready",o||cr.enable(!0),m=0,W(),ft&&E.contains(ft)&&ft.focus({preventScroll:!0})}let K=b.querySelector(".abAim"),re=null,de=null;function ce(Y){if(c||h||p||l||re||!Y.isPrimary||Y.button!==0)return;de=null;let ee=Y.target.closest("[data-move]");!ee||ee.dataset.locked==="true"||(ee.setPointerCapture(Y.pointerId),re={pointer:Y.pointerId,x:Y.clientX,y:Y.clientY,button:ee,move:ee.dataset.move,original:{...i},foe:r,active:!1,target:-2})}function ze(Y){if(!re||re.pointer!==Y.pointerId||l||p||h)return;if(!re.active){if(Math.hypot(Y.clientX-re.x,Y.clientY-re.y)<13)return;re.active=!0,A.hidden=!0,We(re.move)}let ee=x.getBoundingClientRect(),te=Y.clientX-ee.left,ye=Y.clientY-ee.top,z=re.x-ee.left,he=re.y-ee.top,fe=j(),Se=ne(re.move).find(Te=>{let Ve=H[fe][Te].getBoundingClientRect();return Y.clientX>=Ve.left&&Y.clientX<=Ve.right&&Y.clientY>=Ve.top&&Y.clientY<=Ve.bottom})??-1;Se!==re.target&&(re.target=Se,Se!==-1?(i.target=Se,D(),I.textContent="Release"):(B.textContent=fe?"Aim at a rival":"Aim at an ally",O.textContent="Release on the dragon to cast",I.textContent="Aim"));let oe="M"+z+" "+he+" Q"+((te+z)/2+Pr(33,Math.abs(ye-he)*.18))+" "+((ye+he)/2-14)+" "+te+" "+ye;for(let Te of K.querySelectorAll("path"))Te.setAttribute("d",oe);let ie=K.querySelector("circle");ie.setAttribute("r",Se===-1?"7":"14"),ie.setAttribute("cx",String(te)),ie.setAttribute("cy",String(ye))}function _e(Y){if(!re||Y&&re.pointer!==Y.pointerId)return;let ee=Y?.type==="pointerup";ee&&re.active&&ze(Y);let te=re;if(re=null,!!te.active){de=te.button;for(let ye of K.querySelectorAll("path"))ye.removeAttribute("d");K.querySelector("circle").setAttribute("r","0"),ee&&te.target!==-1?(o||cr.enable(!0),a.push({...i}),g=0,ve()):(i=te.original,r=te.foe,D())}}function Ue(Y){if(c||h)return;let ee=Y.target.closest("button");if(!ee||ee.disabled||re)return;if(de===ee&&Y.detail){de=null;return}let te=ee.dataset.ab;if(l){te==="resume"&&R(),te==="leave"&&(h=!0,e.leave()),te==="sound"&&(o=!o,st());return}if(A.hidden=!0,te==="pause"||te==="info"){F(te==="info");return}if(o||cr.enable(!0),te==="speed")u=u===1?2:1,ee.textContent=u+"\xD7",ee.setAttribute("aria-pressed",String(u===2));else if(te==="cast")p?(cr.enable(!1),ge()):(a.push({...i}),g=0,ve());else if(!p)if(o||cr.play("tap"),ee.dataset.unit){let[ye,z]=ee.dataset.unit.split("-").map(Number);Fe(ye,z)}else ee.dataset.move&&We(ee.dataset.move)}function He(Y){if(!(h||c||Y.defaultPrevented)&&(Y.key==="Escape"&&(Y.preventDefault(),l?R():F()),Y.key==="Tab"&&l)){let ee=document.activeElement;Y.shiftKey&&ee===N?(Y.preventDefault(),S("resume").focus()):!Y.shiftKey&&ee===S("resume")&&(Y.preventDefault(),N.focus())}}function Me(){if(document.hidden){_e(),cr.enable(!1);return}m=0,W()}let Ce=new ResizeObserver(Q);return Ce.observe(x),b.addEventListener("click",Ue),b.addEventListener("pointerdown",ce),b.addEventListener("pointermove",ze),b.addEventListener("pointerup",_e),b.addEventListener("pointercancel",_e),b.addEventListener("lostpointercapture",_e),document.addEventListener("visibilitychange",Me),document.addEventListener("keydown",He),D(),()=>{c||(c=!0,clearTimeout(T),cancelAnimationFrame(d),Ce.disconnect(),b.removeEventListener("click",Ue),b.removeEventListener("pointerdown",ce),b.removeEventListener("pointermove",ze),b.removeEventListener("pointerup",_e),b.removeEventListener("pointercancel",_e),b.removeEventListener("lostpointercapture",_e),document.removeEventListener("visibilitychange",Me),document.removeEventListener("keydown",He),cr.enable(!1),U.dispose(),b.remove())}}var Pr,Hi,ba,A_,E_,m1,C_,To,b1,R_,g1,v1,cr,_1=Ze(()=>{_i();xd();Td();Od();zu();Gd();n1();su();({min:Pr,max:Hi}=Math),ba=[0,1,2],A_={Light:"sig-duskfire",Earth:"sig-fern",Ice:"sig-wraith",Storm:"sig-voltclaw"},E_={attack:"Strike",mark:"Mark",skill:"Skill",signature:"Special",ultimate:"Ultimate"},m1={actor:"#ffda58",primary:"#ff714f",secondary:"#5bebff",support:"#74ffad"},C_={primary:"\u2295",secondary:"\u21B3",support:"\u271A"},To=n=>n.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;"),b1=n=>Xi(A_[n]||n),R_='<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="7"/><path d="M12 1v6m0 10v6M1 12h6m10 0h6"/></svg>',g1='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m9 5-6 6 6 6M4 11h11q6 0 6 6v2" stroke="currentColor" stroke-width="3.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',v1='<svg aria-hidden="true" viewBox="0 0 32 24"><path d="m2 4 8 6 6-9 6 9 8-6-4 18H6Z" fill="#ffd970" stroke="#80331c" stroke-width="2"/><path d="M8 18h16" stroke="#ab4a0b" stroke-width="2"/></svg>',cr=Vd()});function S1(){return{version:2,roster:L_.map((e,t)=>({id:t+1,species:e,parents:[],generation:0}))}}var L_,M1,k_,w1,T1=Ze(()=>{_i();L_=["ember","ember","brook","fern","voltclaw"],M1=new Set(wn),k_=(n,e)=>JSON.stringify(n<e?[n,e]:[e,n]),w1=new Map;for(let n of wn){let{parents:e}=De[n];if(!e.length)continue;let[t,i]=e,r=k_(t,i);if(e.length!==2||!M1.has(t)||!M1.has(i)||w1.has(r))throw new Error("Invalid or duplicate family recipe for "+n);w1.set(r,n)}});var P_,q5,A1,Ir,Z5,E1=Ze(()=>{T1();_i();P_=S1(),q5=P_.roster.length+wn.filter(n=>De[n].parents.length).length,A1=36e5,Ir=A1*24,Z5=[0,2*A1,Ir,3*Ir,5*Ir,7*Ir,10*Ir,14*Ir,18*Ir,21*Ir]});function _n(n,e=0,t="classic"){if(!Object.hasOwn(C1,n))return null;let[i,r,s,a,o]=C1[n],u=Number.isInteger(e)?Math.max(0,Math.min(5,e)):0,l=t==="story"?Math.min(.85,i-.21):t==="master"?i+.16:i,c=t==="master"?0:u*.065,h=Math.min(1.25,Math.max(.7,Math.round((l-c)*1e3)/1e3));return{foes:[...a],difficulty:h,boss:r,enemyName:s,hint:o}}var C1,au=Ze(()=>{C1={m2:[.82,0,"Jetty Scavengers",["puff","sprig","soot"],"Try a skill on Sprigstep. Knocking out the next attacker cancels its turn."],m4:[.89,1,"Sluice Keeper",["cinder","brine","flint"],"Reedwing\u2019s Water beats Copperhide. Watch for a charge every third turn."],m5:[.95,0,"Vine Runners",["nettle","thimble","dew"],"Use Fire on the vines. Take out Dewdrop before the next heal."],m7:[1.02,0,"Lantern Tricksters",["fox","candle","nightveil"],"Nightveil can block spells. Strike slips past the veil."],m8:[1.05,1,"Thorn Warden",["briar","thicket","sunroot"],"Briarthorn reflects damage. Stop Sunroot healing the warden."],m10:[1.07,0,"Ice Chimes",["bell","glass","coral"],"Glasswing hits hard. Knock it out before chasing both healers."],m12:[1.09,1,"Storm Herald",["skytide","kite","tempest"],"Save Storm Cage for Skytide\u2019s charge every third turn."],m13:[1.14,0,"Stone Lookouts",["acorn","squall","duskfire"],"Duskfire is fragile. Save the sturdier Acornshield for last."],m14:[1.16,0,"Moonbound Guard",["eclipse","nightbolt","lace"],"Pick off Nightbolt before it can hunt a wounded dragon."],m15:[1.1,2,"Crown Warden",["amber","dawn","comet"],"Stop Cometmane first. Keep an interrupt ready for the Crown Warden."],s2:[.89,0,"Spark Hunters",["sunburst","ribbon","cinderwing"],"Mark with Reedwing, then cast Forked Spark on the same foe for Shock."],s5:[.99,0,"Petal Thieves",["orchid","moth","wraith"],"Save your strongest spell until Wraith has used its dodge."],s7:[1.1,0,"Mist Divers",["ashdrift","opal","aurora"],"If haze weakens one dragon, attack with a different one."],s9:[1.1,0,"Ruin Keepers",["glacier","rime","hook"],"Freeze makes the next hit stronger. Healing Rain clears the ice."],h5:[1.09,0,"Vault Sentinel",["solstice","star","umbra"],"Deal with the mages first. Solstice survives one final blow at 1 HP."],e2:[1.08,0,"Ash Whiskers",["soot","candle","puff"],"Sootpaw hits harder against a burning target. Healing Rain clears the flames."],e4:[1.09,1,"Glasswatch Captain",["glass","cinder","fox"],"Glasswing strikes hardest at full HP targets. Stun the captain with Storm Cage on turn three."],e5:[1.18,1,"Ember Warden",["comet","cinderwing","sunroot"],"Sunroot heals the flight. Stop the healer, then douse Cometmane with Water."],v1:[1.18,0,"Hidden Beacon",["star","lace","eclipse"],"Moonlace can heal Starflare. Strike slips through Veil."],e7:[1.09,0,"Cave Divers",["opal","sprig","ashdrift"],"Sprigstep grants focus on a knockout. Bring down the sprinter before it can finish a wounded ally."],e9:[1.18,0,"Phantom Crew",["wraith","duskfire","brine"],"Stop Brinespark from healing. Healing Rain clears Wraith\u2019s Freeze before the next hit."],e10:[1.19,1,"Beacon Keeper",["skytide","nightbolt","bell"],"Nightbolt hunts weak allies. Focus on it early and save an interrupt for Skytide\u2019s charge."],d4:[1.14,0,"Reef Ward",["jade","nettle","orchid"],"Take Jadestream below half HP to weaken its attacks. Stop Orchidveil from healing it."],d6:[1.16,0,"Glass Choir",["coral","briar","moth"],"Coralbell heals a wounded ally on a hit. Stop it early and beware of Briarthorn\u2019s reflected damage."],e11:[1.13,0,"Wind Riders",["kite","squall","dew"],"Galespark can strip your shields. Use Strike against Squallfin\u2019s resistance to spells."],e13:[1.16,0,"Kiln Watch",["flint","thicket","sunburst"],"Use Water against Flintjaw and Sunburst. Healing Rain can clear the burns from Spark Stone."],e14:[1.18,0,"Boiler Storm",["tempest","amber","nightveil"],"When Tempest marks one ally, attack with another. Nightveil\u2019s Shadow Step strips shields."],e15:[1.12,2,"Skylark Captain",["aurora","umbra","dawn"],"Bring Northsail below half HP to weaken its spells. Dawnchorus can rescue one wounded ally."],d9:[1.19,0,"Wayward Wings",["hook","acorn","ribbon"],"Galehook hits hardest after switching in. Save the sturdy Acornshield for last."],v5:[1.21,0,"Frozen Sentinel",["glacier","rime","solstice"],"Rimefang can break shields. Solstice survives one lethal hit per fight, so leave a quick follow-up."]}});function Ss(n,e){let t=0;for(let i=n.wings?.[e]||0;i;i&=i-1)t++;return t}function Bf(n,e){let t=I1(n?.party,e)?[...n.party]:e.slice(0,3),i=lu.includes(n?.mode)?n.mode:"classic",r={party:t,mode:i,chapter:0,glass:null,wings:{},records:{},xp:{}};for(let a of e)r.xp[a]=Ao(n?.xp?.[a],63);let s=0;for(let a of I_){let o=n?.records?.[a];if(!o||!ri(r,a))continue;let u=Ao(o.wins),l=Ao(o.failures,5),c=!!_n(a);if(!u&&(!c||!l))continue;let h=u?c?[1,3,5,7].includes(o.bits)?o.bits:1:7:0;r.records[a]={wins:u,bits:h,stars:P1(h),turns:u&&c?Ao(o.turns,30):0,failures:c?l:0,master:!!(u&&c&&o.master===!0)},u&&c&&ou.has(a)&&(s|=ou.get(a))}for(let a of e){let o=n?.wings?.[a];Vi(r,a)===10&&Number.isInteger(o)&&o>0&&o<2**D1.length&&o&s&&(r.wings[a]=o&s)}return Number.isInteger(n?.chapter)&&ws(r,n.chapter)&&(r.chapter=n.chapter),qt(r,"e1")&&L1.includes(n?.glass)&&(r.glass=n.glass),r}function Of(n,e){let t=_n(e,n.records[e]?.failures,n.mode),i=t&&f1(n.party,t.foes,{...t,levels:Object.fromEntries(n.party.map(r=>[r,Vi(n,r)]))});if(i&&Nf(e)&&qt(n,"e1")&&(n.glass==="sun"&&(i.teams[0][0].focus=2),n.glass==="tide"))for(let r of i.teams[0])r.ward=20;return i}function zf(n,e){let t=e?.id;if(!ri(n,t)||Nr(t)!==(n.chapter??0))return null;let i=Of(n,t);if(!i)return!Array.isArray(e.answers)||e.answers.length>4096||!dd(t,e.answers)?null:{won:!0,bits:7,turns:0};if(!Array.isArray(e.moves)||e.moves.length>30)return null;for(let o of e.moves){let u=ru(i,o);if(!u)return null;i=u.state}if(i.winner===null)return null;let r=i.turn,s=i.winner===0,a=s?1|(i.teams[0].every(o=>o.hp>0)?2:0)|(r<=Uf(t)?4:0):0;return{won:s,bits:a,turns:r,draw:i.winner===2}}function F1(n,e,t){if(e?.action==="travel"&&Number.isInteger(e.chapter)&&ws(n,e.chapter))return{...n,chapter:e.chapter};if(e?.action==="glass"&&n.chapter>0&&qt(n,"e1")&&(e.glass===null||L1.includes(e.glass)))return{...n,glass:e.glass};if(e?.action==="party"&&I1(e.party,t))return{...n,party:[...e.party]};if(e?.action==="mode"&&lu.includes(e.mode))return{...n,mode:e.mode};if(e?.action!=="attempt")return n;let i=zf(n,e);if(!i)return n;let r=e.id,s=n.records[r]||{},{won:a,turns:o}=i,u=(s.bits||0)|i.bits,l={wins:Ao((s.wins||0)+Number(a)),bits:u,stars:P1(u),turns:a?Math.min(s.turns||30,o):s.turns||0,failures:a?0:Math.min(5,(s.failures||0)+1),master:!!(s.master||a&&o&&n.mode==="master")},c={...n.xp},h={...n.wings};if(a)for(let f of n.party)ou.has(r)&&Vi(n,f)===10&&(h[f]=(h[f]||0)|ou.get(r)),c[f]=Math.min(63,c[f]+cu(n,r));return{...n,xp:c,wings:h,records:{...n.records,[r]:l}}}var xa,Eo,Co,Ro,Ms,Dr,Fr,Lo,ko,I_,Ff,R1,D_,Nr,Nf,Ur,qt,ws,lu,L1,Br,ri,k1,Vi,P1,Uf,cu,I1,Ao,D1,ou,Po,Hf=Ze(()=>{E1();su();La();au();xa=(n,e)=>Array.from({length:e},(t,i)=>n+(i+1)),Eo=xa("m",15),Co=xa("s",10),Ro=xa("h",5),Ms=[...Eo,...Co,...Ro],Dr=xa("e",15),Fr=xa("d",10),Lo=xa("v",5),ko=[...Dr,...Fr,...Lo],I_=[...Ms,...ko],Ff=[Ms,[...Dr.slice(0,5),...Fr.slice(0,3),"v1"],[...Dr.slice(5,10),...Fr.slice(3,7),"v2","v3"],[...Dr.slice(10),...Fr.slice(7),"v4","v5"]],R1=new Map(Ff.flatMap((n,e)=>n.map(t=>[t,e]))),D_=[null,"m15","e5","e10"],Nr=n=>R1.get(n)??-1,Nf=n=>Nr(n)>0,Ur=n=>Number.isInteger(n)&&Ff[n]||[],qt=(n,e)=>!!n.records[e]?.wins,ws=(n,e=0)=>e===0||Number.isInteger(e)&&e>0&&e<Ff.length&&qt(n,D_[e]),lu=["story","classic","master"],L1=["sun","tide"],Br=Object.fromEntries([...Eo,...Dr].map((n,e,t)=>[n,e?[t[e-1]]:[]]));Co.forEach((n,e)=>Br[n]=["m"+[1,3,5,6,8,9,10,11,13,14][e]]);Fr.forEach((n,e)=>Br[n]=["e"+[1,3,4,6,7,8,9,11,12,14][e]]);Object.assign(Br,{h1:["s1","s2"],h2:["s3","s4","s5"],h3:["s6","s7","s8"],h4:["s9","s10"],h5:["m15","h1","h2","h3","h4"],v1:["e5","d1","d2","d3"],v2:["d4","d5"],v3:["d6","d7"],v4:["d8","d9"],v5:["e15","d10","v1","v2","v3","v4"]});ri=(n,e)=>R1.has(e)&&Br[e].every(t=>qt(n,t)),k1=(n,e=0)=>Ur(e).find(t=>!qt(n,t)&&ri(n,t)),Vi=(n,e)=>Math.min(10,1+Math.floor((n.xp[e]||0)/7)),P1=n=>(n&1)+(n>>1&1)+(n>>2&1),Uf=n=>_n(n)?.boss?14:11,cu=(n,e)=>qt(n,e)?1:Co.includes(e)||Fr.includes(e)?2:_n(e)?.boss||Ro.includes(e)||Lo.includes(e)?4:3,I1=(n,e)=>Array.isArray(n)&&n.length===3&&new Set(n).size===3&&[...n].every(t=>e.includes(t)),Ao=(n,e=99999)=>Number.isSafeInteger(n)&&n>0?Math.min(n,e):0,D1=["e2","e4","e5","e7","e9","e10","e11","e13","e14","e15","d4","d6","d9","v1","v5"],ou=new Map(D1.map((n,e)=>[n,1<<e]));Po=(n,e)=>Ss(n,e)>=5});function Zt(n){return'<svg class="awInk" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'+F_[n]+"</svg>"}function N1(n,e){let t=n.chapter,i=Ur(t),r=i.filter(c=>"me".includes(c[0])),s=r.slice(1).map((c,h)=>{let f="M"+Io[r[h]].join(" ")+" C"+U_[t][h]+" "+Io[c].join(" ");return'<g class="'+(ri(n,c)?"awDone":"")+'"><path d="'+f+'"/><path d="'+f+'"/></g>'}).join(""),a=i.map(c=>{let h=ri(n,c),f="hv".includes(c[0]),p=qt(n,c);if(!h&&!r.includes(c))return"";let g=f&&!p?"Search the glint":h?Ln[c].title:"Finish "+Ln[Br[c][0]].title+" first",y=p?"check":h?Wf(c):"lock";return'<button style="'+Vf(Io[c])+'" class="awPin aw'+({d:"s",v:"h",e:"m"}[c[0]]||c[0])+(p?" earned":"")+(e===c?" here":"")+'" aria-label="'+g+'" '+(f?"data-secret":"data-node")+'="'+c+'" '+(h?"":"disabled")+"><i>"+(h&&!p&&r.includes(c)&&!_n(c)?.boss?c.slice(1):Zt(y))+"</i></button>"}).join(""),o='<svg class="awFlock" viewBox="0 0 100 54" aria-hidden="true">'+[[19,17,1],[65,26,.72],[39,43,.6]].map(([c,h,f])=>'<g transform="translate('+c+" "+h+") scale("+f+')"><path d="M-15 -5Q-6 -8 0 -1Q8 -8 15 -5Q6 -4 0 5Q-6 -4 -15 -5" fill="#fffde7" stroke="#69513e" stroke-width=".9"/></g>').join("")+"</svg>",u=B_[t].map(([c,h],f)=>'<i class="awRipple" style="'+Vf([c,h])+";animation-delay:-"+f*.77+'s"></i>').join(""),l=Array.from({length:28},(c,h)=>{let[f,p]=O_[t][h%7];return'<i class="awFirefly" style="'+Vf([f+h*29%106-48,p+h*17%70-30])+";animation-delay:-"+h*.41+'s"></i>'}).join("");return'<div class="awPaper" aria-label="Drag to explore"><div class="awLand"><div class="awMist" style="height:'+(t?Math.max(0,44-12*r.filter(c=>qt(n,c)).length):qt(n,"m12")?0:qt(n,"m8")?15:qt(n,"m4")?33:51)+'%"></div>'+l+u+o+'<svg class="awRoute" viewBox="0 0 730 1095" aria-hidden="true">'+s+"</svg>"+a+"</div></div>"}function U1(n,e,t){let i=n.querySelector(".awPaper"),r=n.querySelector(".awLand"),s=1,a=0,o=0,u=0,l=0,c=0,h=0,f=1,p=null,g=0,y=(_,v,b)=>Math.min(b,Math.max(v,_));function m(_=!1){a=y(a,c-u,0),o=y(o,h-l,0),r.style.transition=_&&!t?"transform .4s ease-out":"none",r.style.transform="translate3d("+Math.round(a)+"px,"+Math.round(o)+"px,0)"}function d(){c=i.clientWidth,h=i.clientHeight;let[_,v]=Io[e],b=h-n.querySelector(".awDock").getBoundingClientRect().top,M=n.querySelector(".awTop").getBoundingClientRect().bottom;s=Math.max(.93,c/730,h/1095,(b+40)/(1095-v),(M+37)/v)*f,u=730*s,l=1095*s,r.style.width=u+"px",r.style.height=l+"px";let E=h<480&&c>h;a=c*(E?.35:.5)-_*s,e==="e1"&&!E&&f===1&&(a=Math.min(a,c-91-Io.e2[0]*s)),o=h*(E?.49:v>780?.58:.43)-v*s,m()}i.onpointerdown=_=>{_.isPrimary&&(p={x:a,y:o,px:_.clientX,py:_.clientY,moved:!1})},i.onpointermove=_=>{if(!_.isPrimary||!p)return;let v=_.clientX-p.px,b=_.clientY-p.py;Math.hypot(v,b)<7&&!p.moved||(p.moved=!0,i.setPointerCapture(_.pointerId),a=p.x+v,o=p.y+b,m())},i.onpointercancel=i.onpointerup=()=>{p?.moved&&(g=performance.now()+160),p=null},i.onpointerleave=()=>{p&&!p.moved&&(p=null)},i.addEventListener("click",_=>{_.detail&&performance.now()<g&&_.stopPropagation()},!0);function T(_){let[v,b]=[(c/2-a)/s,(h/2-o)/s];f=y(f+_,1,2),d(),a=c/2-v*s,o=h/2-b*s,m(),n.querySelector("#zoomIn").disabled=f>=2,n.querySelector("#zoomOut").disabled=f<=1}return n.querySelector("#zoomIn").onclick=()=>T(.25),n.querySelector("#zoomOut").onclick=()=>T(-.25),n.querySelector("#center").onclick=()=>{T(-1),d()},d(),window.addEventListener("resize",d),()=>window.removeEventListener("resize",d)}var F_,Io,Gf,N_,U_,B_,O_,Vf,Wf,B1=Ze(()=>{La();Hf();au();F_={wing:'<path fill="#58e3ef" stroke="#f7dc87" stroke-width="1.4" d="m3 21 1-10 8-6 10-3-3 8-8 3 6-1-2 4-7 1 3 2z"/><path stroke-width="1" d="m4 20 8-10 9-7M4 11l8-1-1-4m1 4 6-1-3-2"/>',ship:'<path d="M3 15h18l-4 5H7zM12 14V2L4 12h8M14 4l6 8h-6"/>',book:'<path d="M2 5q5-2 10 1 5-3 10-1v15q-5-2-10 1-5-3-10-1zM12 6v15M5 9h4m-4 4h4m6-4h4m-4 4h4"/>',back:'<path d="m11 5-8 7 8 7M4 12h17"/>',crown:'<path d="m2 6 5 5 5-8 5 8 5-5-3 13H5zM6 16h12"/>',battle:'<path d="M3 3l4 1 13 16m1-17-4 1L4 20m-1-5 6 6m12-6-6 6"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',gem:'<path d="M2 9 7 4h10l5 5-10 12zm0 0h20M12 21 8 9l4-5 4 5z"/>',check:'<path stroke-width="3.5" d="m4 13 5 5L21 5"/>',focus:'<circle cx="12" cy="12" r="8"/><path d="m8 16 2-6 6-2-2 6zM12 1v3m0 16v3M1 12h3m16 0h3"/>',mute:'<path d="M3 9h4l6-5v16l-6-5H3zM17 10l5 5m0-5-5 5"/>',audio:'<path d="M3 9h4l6-5v16l-6-5H3zM16 8q4 4 0 8m3-11q6 7 0 14"/>',star:'<path fill="currentColor" d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>',flag:'<path d="M5 22V4q4-3 8 0t8 0v10q-4 3-8 0t-8 0"/>',map:'<path d="m2 6 7-3 6 3 7-3v15l-7 3-6-3-7 3zm7-3v15m6-12v15"/>',plus:'<path d="M5 12h14m-7-7v14"/>',minus:'<path d="M5 12h14"/>',path:'<path d="M5 5h11a4 4 0 0 1 0 8H7a3 3 0 0 0 0 6h12m-3-3 3 3-3 3"/><circle cx="5" cy="5" r="2"/>'};Io={m1:[301,921],m2:[218,849],m3:[393,841],m4:[581,800],m5:[352,749],m6:[247,679],m7:[374,626],m8:[492,550],m9:[415,463],m10:[235,397],m11:[142,293],m12:[278,232],m13:[484,267],m14:[427,190],m15:[379,109],s1:[97,822],s2:[515,926],s3:[144,724],s4:[254,562],s5:[626,588],s6:[559,441],s7:[97,382],s8:[77,191],s9:[603,137],s10:[219,121],e1:[410,942],e2:[519,871],e3:[357,595],e4:[580,262],e5:[497,147],d1:[205,779],d2:[244,415],d3:[598,757],v1:[95,684],e6:[349,958],e7:[172,763],e8:[471,450],e9:[119,333],e10:[416,137],d4:[95,656],d5:[587,370],d6:[319,519],d7:[226,235],v2:[205,408],v3:[580,650],e11:[388,952],e12:[516,623],e13:[174,460],e14:[491,310],e15:[342,130],d8:[230,755],d9:[611,493],d10:[125,351],v4:[377,531],v5:[592,189],h1:[373,997],h2:[142,592],h3:[196,206],h4:[92,82],h5:[621,345]},Gf={v1:"Look under the turquoise harbour arch.",v2:"Search the pool below the falls.",v3:"Check the wreck beneath the shipyard.",v4:"Look where the bridge crosses the clouds.",v5:"Search beside the red balloon.",h1:"Look below the ferry\u2019s hull.",h2:"Look inside the hollow roots.",h3:"Search the top of the falls.",h4:"Follow the steps to the little pavilion.",h5:"Follow the glint below the watchtower."},N_=["256 907 241 876","284 881 352 898","460 805 509 813","516 738 445 776","264 795 282 721","222 643 315 659","472 625 538 603","488 513 461 484","349 448 317 377","180 393 169 340","110 226 207 201","359 197 444 292","518 218 505 205","410 154 398 154"],U_=[N_,["446 913 457 887","289 799 576 705","70 430 624 537","531 250 316 239"],["190 895 -8 852","546 681 82 549","622 368 7 513","6 139 485 258"],["55 832 227 669","330 500 327 567","198 305 473 438","81 203 323 218"]],B_=[[[395,991],[303,997],[450,971],[203,928],[231,437],[276,610],[375,367],[534,520]],[[382,990],[266,948],[440,1013],[568,994],[613,1025],[342,1033],[267,996],[518,956]],[[415,710],[347,786],[489,810],[610,717],[231,447],[298,630],[619,893]],[]],O_=[[[134,332],[385,478],[320,1008],[514,695],[384,105],[190,591],[349,374]],[[212,320],[240,482],[571,318],[484,739],[484,116],[203,591],[341,690]],[[134,210],[246,687],[306,873],[526,376],[382,66],[569,612],[636,409]],[[253,94],[142,497],[369,673],[583,211],[279,229],[505,622],[473,920]]],Vf=([n,e])=>"left:"+n/7.3+"%;top:"+e/10.95+"%",Wf=n=>"hv".includes(n[0])?"gem":_n(n)?.boss?"crown":_n(n)?"battle":"flag"});var Y_=eg(()=>{_i();hd();yd();_1();su();B1();La();au();Hf();var Vt=document.querySelector("#game"),du=ud(),H1=matchMedia("(prefers-reduced-motion: reduce)"),Ee,Ma=[],Or="",V1=0,bi=!0,wa="",As=0,Sa=!1,hu,z_=n=>parent.postMessage({type:"wilds-step",token:Or,cmd:n},location.origin);function G1(){parent.postMessage({type:"wilds-leave",token:Or},location.origin)}function H_(){parent.postMessage({type:"wilds-nursery",token:Or},location.origin)}function No(n){return"../lab/bloodline/"+n+".webp"}function Ts(n){let e=F1(Ee,n,Ma);return e===Ee&&n.action!=="sound"?!1:(Ee=e,z_({...n,seq:++V1}),!0)}function $f(){hu?.(),hu=void 0,Sa=!1,Vt.replaceChildren()}function _a(){du.enable(!bi&&!Sa&&!document.hidden)}function uu(n){document.getElementById("awNotice")?.remove();let e=document.createElement("div");e.id="awNotice",e.setAttribute("role","status"),e.textContent=n,document.body.append(e),setTimeout(()=>e.remove(),5500)}var si=n=>qt(Ee,n),Gn=n=>n.filter(si).length,Gi=["Emerald Wilds","Glass Harbour","Drowned Fleet","Sky Kilns"],V_=["Emerald Wilds","Emberfall \xB7 I","Emberfall \xB7 II","Emberfall \xB7 III"],qf=["","m15","e5","e10"],Zf=["m15","e5","e10","e15"],Uo=()=>Ur(Ee.chapter),fu=()=>Ee.chapter?ko:Ms,jf=n=>"hv".includes(n[0]),Bo=()=>k1(Ee,Ee.chapter),Qf=()=>fu().filter(n=>Ee.records[n]?.master).length,O1=n=>Po(Ee,n)?'<span class="glassWing" aria-label="Glass Wing" title="Glass Wing">'+Zt("wing")+"</span>":"",pu=n=>{ws(Ee,n)&&(Ts({action:"travel",chapter:n}),Ta())};function Yf(){let n=[...Ms,...ko],e=n.reduce((a,o)=>a+(Ee.records[o]?.stars||0),0),t=Gi.map((a,o)=>{let u=ws(Ee,o),l=Ee.chapter===o,c=Ur(o),h=Gn(c),f=h===c.length,p=u?(l?"Here \xB7 ":f?"Explored \xB7 ":"")+h+"/"+c.length+" quests":"Finish "+(o===1?"Emerald":"Emberfall")+" "+qf[o].slice(1),g=o?V_[o]:"First voyage";return'<button class="awVoyage" data-region="'+o+'" '+(u?"":"disabled")+' aria-current="'+(l?"location":"false")+'"><span class="awPostcard"></span><span class="awPort"><small>'+g+"</small><b>"+a+"</b><span>"+p+"</span>"+(u?'<i><i style="width:'+h/c.length*100+'%"></i></i>':"")+'</span><span class="awBoard">'+Zt(u?f?"check":l?"focus":"ship":"lock")+"</span></button>"}).join(""),i=Gi.findIndex((a,o)=>o>0&&ws(Ee,o)&&!Gn(Ur(o))),r=i>0?i:Ee.chapter,s=si("m15")?i>0?"A new route is open. Take your team to "+Gi[i]+".":"Your dragons and their levels travel with you.":"Win chapter 15 in Emerald Wilds to open Emberfall.";Oo("Adventure World",Gn(n)+" / 60 quests \xB7 "+e+" / 180 stars",'<div class="awPorts">'+t+'</div><p class="awHelp">'+s+"</p>",'<button class="awGold" id="sail">'+Zt("ship")+(i>0?"Sail to "+Gi[r]:"Return to map")+"</button>","awRegions"),Vt.querySelector("#sail").onclick=()=>pu(r)}var Jf=()=>Ee.chapter?Gn(ko)===30?Qf()===15?"Keeper of the flame":"Skylark captain":si("e15")?"Sky pilot":Gi[Ee.chapter]:Gn(Ms)===30?Qf()===15?"Emerald sovereign":"Keeper of the Wilds":si("m15")?"River guardian":"River expedition",W1=()=>'<span class="awTrio">'+Ee.party.map(n=>'<img alt="" src="'+No(n)+'">').join("")+"</span>",Kf=(n=0)=>'<span class="awStars" aria-label="'+[1,2,4].filter(e=>e&n).length+' of 3 stars">'+[1,2,4].map(e=>'<i class="'+(n&e?"lit":"")+'">'+Zt("star")+"</i>").join("")+"</span>",G_=n=>n[0].toUpperCase()+n.slice(1),Fo=n=>({m:"Chapter",s:"Detour",h:"Secret",e:"Chapter",d:"Detour",v:"Secret"})[n[0]]+" "+n.slice(1),mu=n=>["Puzzle","Battle","Guardian","Final boss"][_n(n)?1+_n(n).boss:0],Do=(n,e,t)=>'<button id="'+n+'" class="awRound" aria-label="'+t+'" title="'+t+'">'+Zt(e)+"</button>";function Ta(n=Bo()||Zf[Ee.chapter]){$f(),wa="",Vt.dataset.chapter=String(Ee.chapter);let e=jf(n)&&!si(n),t=Ee.chapter?Dr:Eo,i=Ee.chapter+1,r=ws(Ee,i)&&!Gn(Ur(i)),s=Gn(Uo())===Uo().length,a=e?Gf[n]:"",o=r&&n===(Bo()||Zf[Ee.chapter])&&!e,u=o?Gi[i]:e?"Find the glint":Ln[n].title;Vt.innerHTML='<section class="aw awMap">'+N1(Ee,n)+'<header class="awTop">'+Do("leave","back","Back to Tidehaven")+'<button id="regions" aria-label="World map \xB7 '+Gi[Ee.chapter]+'"><small>'+Zt("map")+" World map</small><span>"+Gi[Ee.chapter]+"</span></button>"+Do("audio",bi?"mute":"audio",bi?"Turn sound on":"Mute sound")+'<button id="questLog" aria-label="Quest log">'+Zt("book")+"<span>"+Gn(t)+'/15</span></button></header><div class="awLens">'+Do("zoomIn","plus","Zoom in")+Do("center","focus","Center mission")+Do("zoomOut","minus","Zoom out")+'</div><footer class="awDock"><button id="party">'+W1()+'<span>Team</span></button><div class="awMission"><div><small>'+(o?"New route":s?Jf():Fo(n)+" \xB7 "+mu(n))+"</small><h2>"+u+"</h2>"+(a?"<p>"+a+"</p>":"")+'</div><button id="go" class="awGold">'+(o?"Sail":e?"Search":s?"Replay":si(n)?"Revisit":Gn(Ms)?"Continue":"Begin")+"</button></div></footer></section>",hu=U1(Vt,n,H1.matches),Vt.querySelector("#zoomOut").disabled=!0,Vt.querySelector("#go").onclick=()=>o?pu(i):zr(n)}function Oo(n,e,t,i,r=""){$f(),Vt.innerHTML='<section class="aw awShade"><div class="awPanel '+r+'"><header><small>'+e+"</small><h1>"+n+'</h1></header><div class="awScroll">'+t+"</div><footer>"+(r==="awRegions"?'<button id="backMap">'+Zt("back")+" Back</button>":'<button id="backMap">'+Zt("map")+" Map</button>")+i+"</footer></div></section>"}function X1(){let n='<div class="awLedger"><span>'+Zt("star")+fu().reduce((t,i)=>t+(Ee.records[i]?.stars||0),0)+"/90</span><span>"+Zt("gem")+Gn(Ee.chapter?Lo:Ro)+"/5</span><span>"+Zt("crown")+Qf()+"/15 Master</span></div>",e=(Ee.chapter?[Dr,Fr,Lo]:[Eo,Co,Ro]).map((t,i)=>{let r=t.filter(a=>Nr(a)===Ee.chapter);return"<h3>"+["Main story","Side quests","Hidden places"][i]+" \xB7 "+Gn(r)+"/"+r.length+"</h3>"+r.map(a=>{let o=ri(Ee,a),u=i===2&&!si(a),l=Ee.records[a],c=o?u?Gf[a]:[mu(a),l?.turns?"Best "+l.turns+" turns":"",l?.master?"Master":""].filter(Boolean).join(" \xB7 "):"Finish "+Br[a].filter(h=>!si(h)).map(h=>Nr(h)===Ee.chapter?Fo(h):Gi[Nr(h)]+" \xB7 "+Fo(h)).join(", ");return'<button class="awEntry" data-mission="'+a+'" '+(o?"":"disabled")+">"+Zt(o?Wf(a):"lock")+"<span><b>"+(u?Fo(a):a.slice(1)+" \xB7 "+Ln[a].title)+"</b><small>"+c+"</small></span>"+(si(a)?Kf(l.bits):o?"\u203A":"")+"</button>"}).join("")}).join("");Oo("Quest log",Jf()+" \xB7 "+Gn(Uo())+"/"+Uo().length,n+e,'<button id="toNext" class="awGold">'+(Bo()?"Next quest":"World map")+"</button>","awLog")}function z1(n){!ri(Ee,n)||Ee.chapter!==Nr(n)||(jf(n)?Ta(n):zr(n))}function q1(n){let e=Ee.xp[n],t=Vi(Ee,n);return'<span class="awXp"><i style="width:'+(t===10?100:e%7*100/7)+'%"></i></span><small>Lv '+t+" \xB7 "+(t===10?"Max":e%7+"/7 XP")+"</small>"}function Xf(){let n=Ee.party[As],e=Jt(n),t=De[n],i=Vt.querySelector(".awRoster")?.scrollTop||0,r='<div class="awSlots">'+Ee.party.map((u,l)=>'<button data-slot="'+l+'" aria-pressed="'+(As===l)+'">'+O1(u)+'<img src="'+No(u)+'" alt=""><b>'+De[u].name+"</b>"+q1(u)+"</button>").join("")+"</div>",s=si("m15")?'<p class="awWingNote">'+Zt("wing")+(Po(Ee,n)?" Glass Wing earned \xB7 "+Ss(Ee,n)+"/15 battles":" Glass Wing \xB7 "+Ss(Ee,n)+"/5 different Emberfall battles won at level 10")+"</p>":"",a='<div class="awProfile"><b>'+t.elements.join(" / ")+" \xB7 "+t.role+"</b><p><strong>"+e.passive+"</strong> \xB7 "+e.effect+"</p><p><strong>"+e.moves.signature.name+"</strong> \xB7 "+e.moves.signature.desc+"</p>"+s+"</div>",o='<div class="awRoster">'+Ma.map(u=>'<button data-dragon="'+u+'" aria-pressed="'+(n===u)+'">'+O1(u)+'<img src="'+No(u)+'" alt=""><b>'+De[u].name+"</b><small>"+(Ee.party.includes(u)?"Slot "+(Ee.party.indexOf(u)+1):"Lv "+Vi(Ee,u))+"</small></button>").join("")+"</div>";Oo("Expedition team",Ma.length+" of 50 species",r+a+"<h3>Choose a dragon for slot "+(As+1)+"</h3>"+o+'<p class="awHelp">Each win trains your trio. Adventure levels stay here. Hatch more species in the nursery.</p>','<button id="nursery">Nursery</button>'+(wa?'<button id="returnQuest" class="awGold">Ready</button>':""),"awTeam"),Vt.querySelector(".awRoster").scrollTop=i}function W_(){let n=Ee.glass;return'<section class="efGlass"><h3>Glassmaker\u2019s bead</h3><div>'+["sun","tide"].map(e=>'<button data-glass="'+e+'" aria-pressed="'+(n===e)+'"><i></i><span>'+(e==="sun"?"Sun glass<small>Lead +1 focus</small>":"Tide glass<small>All gain 20% Ward</small>")+"</span></button>").join("")+'</div><p class="awHelp">'+(n?n==="sun"?"Your first dragon starts with two focus.":"Each ally can block 20% of the first hit.":"Choose a bead for the start of each battle.")+"</p></section>"}var X_={story:"Gentle battles. Same XP and story.",classic:"Foes ease up after a defeat.",master:"Tougher foes. Win to earn a Master crown."};function zr(n){if(!ri(Ee,n)||Ee.chapter!==Nr(n))return;wa=n;let e=Ln[n],t=Ee.records[n],i=_n(n,t?.failures,Ee.mode),r='<div class="awTale"><i></i><p>'+e.intro+"</p></div>",s=i?'<div class="awFoes"><h3>'+i.enemyName+"</h3><div>"+i.foes.map((h,f)=>'<figure><img src="'+No(h)+'" alt=""><figcaption>'+(i.boss&&f===0?Zt("crown"):"")+De[h].name+"<small>"+De[h].elements.join(" \xB7 ")+"</small></figcaption></figure>").join("")+"</div></div>":"",a=i?'<div class="awModes">'+lu.map(h=>'<button data-mode="'+h+'" aria-pressed="'+(h===Ee.mode)+'">'+G_(h)+"</button>").join("")+'</div><p class="awHelp">'+X_[Ee.mode]+"</p>":"",o=i?'<p class="awGoals">Win \xB7 All survive \xB7 '+Uf(n)+" turns or fewer</p>":"",u=i&&Nf(n)&&si("e1"),l=Ee.party.every(h=>Vi(Ee,h)===10)?"Change team":"Team \xB7 +"+cu(Ee,n)+" XP each",c='<button id="party" class="awSelect">'+W1()+"<span>"+l+"</span> \u203A</button>";Oo(e.title,Fo(n)+" \xB7 "+mu(n),r+"<h2>"+e.objective+"</h2>"+s+(u?W_():"")+a+o+c+(si(n)?'<div class="awBest">'+Kf(t.bits)+(t.master?" Master":" Personal best")+"</div>":""),'<button id="beginQuest" class="awGold">'+(i?"To battle":"Start puzzle")+"</button>",u?"awBrief efClash":"awBrief")}function q_(){let n=wa;$f(),Sa=!0,_a();let e=H1.matches,t=_n(n),i=()=>{zr(n),_a()},r=s=>{if(!Sa)return;let a={action:"attempt",id:n,...s},o=Ee,u=zf(o,a);if(!u||!Ts(a)){i(),uu("This attempt could not be verified. Please try again.");return}Z_(n,o,u),_a(),du.play(u.won?"memory":"tap",Ee.party[0])};hu=t?x1(Vt,{state:Of(Ee,n),low:e,muted:bi,title:Ln[n].title,boss:t.boss,enemyName:t.enemyName,finish:s=>r({moves:s}),leave:i}):vd(Vt,{id:n,low:e,muted:bi,finish:s=>r({answers:s}),leave:i})}function Z_(n,e,t){let i=Ln[n],r=Ee.records[n],s=_n(n),{won:a,bits:o,turns:u,draw:l}=t,c=Uo().filter(M=>ri(Ee,M)&&!ri(e,M)),f=a&&Gn(fu())===30&&fu().some(M=>!qt(e,M))?Jf():a&&!qt(e,n)&&{m15:"River guardian",e5:"Glassmaker",e10:"Beacon keeper",e15:"Sky pilot"}[n]||"",p=a?f||i.title:l?"A standstill":"Regroup with Mira",g=a?i.outro:s.hint,y=a?'<div class="awGifts">'+Ee.party.map(M=>'<div><img alt="" src="'+No(M)+'"><b>'+De[M].name+"</b>"+q1(M)+"<em>"+(Vi(Ee,M)>Vi(e,M)?"Level up!":Po(Ee,M)?Po(e,M)?"Glass Wing":"Glass Wing!":Ss(Ee,M)>Ss(e,M)?"Wing "+Ss(Ee,M)+"/5":Vi(e,M)===10?"Max level":"+"+cu(e,n)+" XP")+"</em></div>").join("")+"</div>":"",m=a&&qf.includes(n)?qf.indexOf(n):0,d=a&&n==="e1"&&!qt(e,n)?'<h3>Sun glass &amp; tide glass unlocked</h3><p class="awHelp">Choose a bead before your first battle. Swap freely between fights.</p>':m?'<p class="awHelp">Route open \xB7 '+Gi[m]+"</p>":"",T=c.length?'<p class="awHelp">Opened '+c.map(M=>jf(M)?"a hidden trail":Ln[M].title).join(" \xB7 ")+"</p>":"",_=a&&"me".includes(n[0])&&!Zf.includes(n),v=n[0]+(Number(n.slice(1))+1),b=a?Kf(o)+(u?'<p class="awGoals">'+u+" turns \xB7 Best "+r.turns+(Ee.mode==="master"?" \xB7 Master":"")+"</p>":""):"";Oo(p,a?f?"Title earned":mu(n)+" complete":"Mira\u2019s advice",b+'<div class="awTale"><i></i><p>'+g+"</p></div>"+y+d+T,'<button id="nextQuest" class="awGold">'+(a?m?"Sail on":_?"Next chapter":"Quest log":"Try again")+"</button>","awResult"),Vt.querySelector("#nextQuest").onclick=()=>a?m?pu(m):_?zr(v):X1():zr(n)}Vt.addEventListener("click",n=>{let e=n.target.closest("button");if(!e||e.disabled||Sa||!e.closest(".aw"))return;let{node:t,mission:i,secret:r,dragon:s,mode:a,slot:o}=e.dataset;if(_a(),du.play(s?"select":"tap",s||Ee.party[0]),t||r)return zr(t||r);if(i)return z1(i);if(e.dataset.region!==void 0){pu(Number(e.dataset.region));return}if(a||e.dataset.glass){let u=Vt.querySelector(".awScroll").scrollTop;Ts(a?{action:"mode",mode:a}:{action:"glass",glass:e.dataset.glass===Ee.glass?null:e.dataset.glass}),zr(wa),Vt.querySelector(".awScroll").scrollTop=u;return}if(o!==void 0){As=Number(o),Ts({action:"party",party:Ee.party}),Xf();return}if(s){let u=[...Ee.party],l=u.indexOf(s);l>=0&&(u[l]=u[As]),u[As]=s,Ts({action:"party",party:u}),Xf();return}switch(e.id){case"leave":G1();break;case"nursery":H_();break;case"audio":bi=!bi,Ts({action:"sound",muted:bi}),_a(),e.innerHTML=Zt(bi?"mute":"audio"),e.title=bi?"Turn sound on":"Mute sound",e.setAttribute("aria-label",e.title);break;case"questLog":X1();break;case"regions":Yf();break;case"party":As=0,Xf();break;case"toNext":Bo()?z1(Bo()):Yf();break;case"beginQuest":q_();break;case"returnQuest":zr(wa);break;case"backMap":Ta();break}});document.addEventListener("keydown",n=>{n.key==="Escape"&&!Sa&&Ee&&(Vt.querySelector(".awMap")?G1():Ta())});document.addEventListener("visibilitychange",_a);window.addEventListener("pagehide",()=>du.enable(!1));function Q_(n){Or=n.token,Ma=n.roster,bi=!!n.muted,Ee=Bf(n.progress,Ma),Ta(),n.worldMap&&Yf(),document.body.dataset.ready="true"}top===self?location.replace("../#adventure"):(window.addEventListener("message",n=>{if(n.source!==parent||n.origin!==location.origin||!n.data)return;let e=n.data;if(e.type==="wilds-start"&&!Or){if(!Number.isInteger(e.progress?.chapter)){Or=e.token,Vt.innerHTML='<section class="aw awShade"><div class="awPanel"><header><h1>Island update</h1></header><div class="awScroll">Reload to finish updating Adventure World. Your saved crew is safe.<button id="refresh">Reload</button><button id="leave">Tidehaven</button></div></div></section>',Vt.querySelector("#refresh").onclick=()=>parent.location.reload();return}Q_(e)}!Or||e.token!==Or||(e.type==="wilds-warning"&&uu("Save unavailable. Free up storage before leaving."),e.type==="wilds-reset"&&(Ee=Bf(e.progress,Ma),V1=e.seq,Ta(),uu("Progress restored. Retry that quest.")))}),parent.postMessage({type:"wilds-ready"},location.origin),"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(()=>uu("Offline play will be available after a successful download.")))});export default Y_();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
