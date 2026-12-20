var S1=Object.defineProperty;var We=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var T1=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},A1=(n,e)=>{for(var t in e)S1(n,t,{get:e[t],enumerable:!0})};function If(n){let{trigger:e,amount:t}=xs(n).passive;return E1[e](t)}function C1(n,e,t,i,r,s){switch(n){case"grit":case"curl":return e.hp*2<=e.max;case"armor":return!0;case"ambush":return t.hp===t.max;case"clean":case"opening":return e.hp===e.max;case"magic":case"shear":return r;case"heavy":return t.hp>e.hp;case"highMagic":return r&&e.hp*2>e.max;case"sun":case"dampen":return i>1;case"flow":case"mist":return e.hp*2>e.max;case"prey":return t.hp<t.max&&t.hp*2>t.max;case"finish":return t.hp*2<=t.max;case"breaker":return t.max>e.max;case"evenMagic":return r&&i===1;case"ice":return t.max<e.max;case"eclipse":return s;default:return!1}}function eu(n,e,t,{cast:i=!1,power:r=!1,procs:s,counter:o=!1}={}){let a=1;for(let u of[n,e]){if(!u.identity)continue;let l=u===e,{trigger:c,name:h,amount:d}=xs(u.id).passive;R1.has(c)!==l||!C1(c,u,l?n:e,t,i,r)||(a*=1+(l?-d:d)/100,s&&s.push({id:u.id,name:h,def:l,rival:o!==l}))}return a}var St,Kc,xs,E1,R1,Ma=We(()=>{St=(n,e,t,i,r,s,o,a)=>({role:n,hp:e,atk:t,hpStep:i,atkStep:r,passive:{name:s,trigger:o,amount:a}}),Kc={enemy:{healthBase:120,powerBase:25,healthWeight:.68,powerWeight:.66},roles:{Bruiser:"Trade blows and stay in the fight.",Tank:"Switch in to absorb dangerous hits.",Assassin:"Pick a target and finish it before it strikes back.",Healer:"Restore injured teammates while fighting.",Mage:"Build focus for heavy elemental hits.",Controller:"Disrupt enemy attacks and limit their damage."},species:{ember:St("Bruiser",116,24,6,1,"Last Ember","grit",22),brook:St("Healer",104,23,5,1,"Spring Tide","aid",14),fern:St("Tank",168,17,9,1,"Stone Shell","armor",18),kite:St("Assassin",72,43,3,2,"Live Wire","ambush",12),cinder:St("Tank",161,20,8,1,"Copper Guard","opening",40),opal:St("Mage",96,31,4,2,"Moon Lens","magic",20),thicket:St("Bruiser",146,26,7,1,"Antler Rush","heavy",18),aurora:St("Mage",103,32,5,2,"Polar Lights","highMagic",26),star:St("Mage",113,34,4,2,"Solar Crown","sun",18),sunroot:St("Healer",132,22,6,1,"Bloom Chorus","chorus",8),skytide:St("Controller",128,24,6,1,"Cloud Veil","dampen",35),jade:St("Bruiser",149,28,7,1,"River Rush","flow",16),puff:St("Controller",127,19,6,1,"Bubble Screen","mist",28),sprig:St("Assassin",83,34,4,2,"Briar Ambush","prey",25),flint:St("Bruiser",142,27,7,1,"Fault Line","breaker",18),ribbon:St("Assassin",79,38,3,2,"Slipstream","clean",15),coral:St("Healer",116,25,5,1,"Rescue Chime","rescue",20),acorn:St("Tank",177,19,9,1,"Curl Up","curl",32),candle:St("Mage",91,30,4,2,"Long Wick","evenMagic",30),squall:St("Controller",135,25,7,1,"Wind Shear","shear",35),glacier:St("Tank",186,20,9,1,"Ice Bastion","ice",27),orchid:St("Healer",119,26,6,1,"Dew Mist","dew",7),comet:St("Assassin",88,40,3,2,"Meteor Chase","finish",30),eclipse:St("Controller",137,28,6,1,"Moonshadow","eclipse",45)}},xs=n=>Kc.species[n.split("~")[0]],E1={grit:n=>"Deal "+n+"% more damage at half health or less.",aid:n=>"Spells restore "+n+" HP to the most injured teammate.",armor:n=>"Take "+n+"% less damage from direct hits.",ambush:n=>"Deal "+n+"% more damage to a full-health foe.",opening:n=>"Take "+n+"% less damage while at full health.",magic:n=>"Spells deal "+n+"% more damage.",heavy:n=>"Deal "+n+"% more damage to a foe with higher current HP.",highMagic:n=>"Spells deal "+n+"% more damage above half health.",sun:n=>"Deal "+n+"% more damage on strong elemental hits.",chorus:n=>"Spells restore "+n+" HP to each living teammate.",dampen:n=>"Cut strong elemental hits against you by "+n+"%.",flow:n=>"Deal "+n+"% more damage while above half health.",mist:n=>"Cut incoming hits by "+n+"% while above half health.",prey:n=>"Deal "+n+"% more damage to injured foes above half health.",breaker:n=>"Deal "+n+"% more damage to foes with higher max HP.",clean:n=>"Deal "+n+"% more damage while at full health.",rescue:n=>"On hit, restore "+n+" HP to the most injured teammate at half health or less.",curl:n=>"Take "+n+"% less damage at half health or less.",evenMagic:n=>"Spells deal "+n+"% more damage in neutral matchups.",shear:n=>"Cut incoming spells by "+n+"%.",ice:n=>"Take "+n+"% less damage from foes with lower max HP.",dew:n=>"Every hit restores "+n+" HP to the most injured teammate.",finish:n=>"Deal "+n+"% more damage to foes at half health or less.",eclipse:n=>"Cut incoming hits by "+n+"% on power turns."};R1=new Set(["armor","opening","dampen","mist","curl","shear","ice","eclipse"])});var Df,d_,p_,Ff=We(()=>{Df={xp:10,pools:[[{id:"guard",title:"Stand firm",description:"Use Guard and win.",moves:["guard"]},{id:"switch",title:"Fresh wings",description:"Switch dragons and win.",moves:["switch"]},{id:"tag",title:"Wingmates",description:"Use a Tag Strike and win.",moves:["tag"]}],[{id:"technique",title:"First spark",description:"Cast a technique and win.",moves:["technique"]},{id:"skill",title:"Signature style",description:"Use a signature attack and win.",moves:["skill"]},{id:"ultimate",title:"At full power",description:"Cast an ultimate and win.",moves:["ultimate"]}],[{id:"relay",title:"Pass the torch",description:"Use both a technique and a Tag Strike to win.",moves:["technique","tag"]},{id:"closing",title:"Closing flourish",description:"Make a signature or ultimate your winning move.",finish:["skill","ultimate"]},{id:"handoff",title:"Changing tides",description:"Switch dragons and use a signature attack to win.",moves:["switch","skill"]},{id:"safe",title:"Safe passage",description:"Use Guard and win with all three dragons alive.",moves:["guard"],survive:!0}]]},d_=10080*60*1e3,p_=Date.UTC(1970,0,5)});var Nf=We(()=>{tu()});var L1,Tt,Uf,nu,iu=We(()=>{L1={ember:[[71,44,48,58,23,66],[78,39,51,53,24,65],[80,36,51,52,23,64]],brook:[[76,43,59,53,33,64],[82,40,64,50,28,58],[85,41,63,54,30,57]],fern:[[77,43,53,55,30,63],[79,42,55,54,30,62],[83,42,56,53,30,60]],kite:[[79,48,63,53,35,58],[82,46,63,52,37,55],[87,47,68,50,36,54]],cinder:[[74,47,51,56,24,60],[78,48,54,55,22,60],[81,48,55,55,23,61]],opal:[[74,31,59,55,31,80],[79,36,60,56,29,77],[83,38,61,56,28,75]],thicket:[[77,43,52,55,28,69],[79,41,53,54,27,68],[80,39,54,53,27,72]],aurora:[[77,43,55,55,29,60],[80,35,57,53,27,64],[82,30,58,53,29,63]],star:[[71,41,50,54,34,74],[76,39,52,53,32,74],[77,35,54,54,33,73]],sunroot:[[72,42,52,57,24,76],[74,41,54,58,31,75],[78,40,57,58,31,76]],skytide:[[77,42,65,53,30,69],[81,42,66,51,33,73],[81,34,67,50,30,70]],jade:[[78,47,56,54,26,55],[81,44,56,54,28,55],[83,44,58,55,29,56]],puff:[[70,49,51,58,29,66],[78,44,53,56,26,64],[80,42,56,56,26,64]],sprig:[[75,43,55,56,29,49],[77,39,57,55,31,51],[80,40,58,54,30,48]],flint:[[72,43,54,54,30,54],[74,42,54,54,29,55],[78,41,56,54,29,54]],ribbon:[[80,49,64,55,33,54],[81,47,64,54,33,53],[85,46,64,53,32,56]],coral:[[75,41,57,54,30,62],[81,35,61,52,27,66],[83,38,61,52,28,63]],acorn:[[72,36,51,51,30,63],[77,36,53,52,29,65],[80,37,54,52,31,65]],candle:[[60,49,50,64,33,75],[68,44,53,60,33,73],[70,41,54,59,35,72]],squall:[[78,47,59,56,30,71],[80,44,59,55,29,73],[82,35,61,55,27,70]],glacier:[[76,46,53,55,29,66],[79,44,54,54,29,65],[84,41,55,53,29,64]],orchid:[[77,39,56,56,28,76],[81,34,58,55,28,73],[84,34,58,54,30,69]],comet:[[78,47,62,52,31,48],[80,45,62,52,29,47],[83,44,63,52,36,44]],eclipse:[[76,48,56,56,28,71],[78,44,56,55,27,70],[80,36,58,52,27,70]]},Tt=(n,e)=>L1[n][e].map(t=>t/100),Uf=["Common","Uncommon","Rare","Epic","Legendary"],nu={ember:[0,"Cinder bars","Rosefire",-30,"#fff27a",...Tt("ember",1),4.7],brook:[0,"Tide pearls","Deepwater",34,"#aeffff",...Tt("brook",1),3.6],fern:[0,"Fern veins","Autumn",-46,"#ffef91",...Tt("fern",1),3.1],kite:[1,"Thunder forks","Volt blue",-56,"#fffb98",...Tt("kite",1),5.7],cinder:[1,"Forge plates","Brass",27,"#fff4b0",...Tt("cinder",1),3.3],opal:[2,"Lunar crescents","Orchid ice",66,"#ffe8ff",...Tt("opal",1),3.7,"Pearl orbit"],thicket:[2,"Blossom rings","Redwood",-32,"#ffadcc",...Tt("thicket",1),2.8,"Petal orbit"],aurora:[3,"Peacock eyes","Borealis",-97,"#87fffd",...Tt("aurora",1),4.2,"Aurora crest"],star:[4,"Solar flares","White flame",-43,"#ffffca",...Tt("star",1),4.9,"Solar crown"],sunroot:[1,"Sun petals","Wild lilac",-88,"#ffeffc",...Tt("sunroot",1),3.2],skytide:[3,"Cloud spirals","Dusk",53,"#fff5bb",...Tt("skytide",1),3.5,"Cloud crest"],jade:[4,"Crystal facets","Royal sapphire",60,"#ffe997",...Tt("jade",1),3.9,"Jade crown"],puff:[0,"Bubble rings","Raspberry mist",141,"#efffff",...Tt("puff",1),3.8],sprig:[0,"Vine curls","Maple blush",-112,"#f0ff92",...Tt("sprig",1),4.2],flint:[1,"Fault lines","Blue basalt",-152,"#ffca69",...Tt("flint",1),2.7],ribbon:[1,"Kite knots","Seafoam",-107,"#fff5ac",...Tt("ribbon",1),5.9],coral:[2,"Shell fans","Lagoon",-52,"#ffdbbe",...Tt("coral",1),3.9,"Reef orbit"],acorn:[2,"Oak scales","Mulberry",-68,"#d8ff8f",...Tt("acorn",1),2.6,"Amber orbit"],candle:[1,"Wax drops","Ice lantern",159,"#fff4af",...Tt("candle",1),4.6],squall:[2,"Gale chevrons","Rose thunder",91,"#fff575",...Tt("squall",1),3.4,"Voltage orbit"],glacier:[3,"Frost spires","Polar violet",72,"#dbffff",...Tt("glacier",1),2.9,"Rime crest"],orchid:[3,"Orchid masks","Sunset garden",-83,"#ffb4ef",...Tt("orchid",1),3.7,"Bloom crest"],comet:[4,"Meteor trails","Ghost fire",-153,"#ffe981",...Tt("comet",1),5.1,"Meteor crown"],eclipse:[4,"Moon sigils","Crimson dusk",105,"#ffe899",...Tt("eclipse",1),3.8,"Lunar crown"]}});var Bf,Ur,F_,N_,U_,B_,tu=We(()=>{Ma();Ff();Nf();iu();Bf=[["Nest",0,0],["Ember Den",30,0],["Tide Hall",35,1],["Root Grove",40,2],["Storm Spire",50,3],["Forge",60,4],["Watchtower",75,5]],Ur={identity:Kc,dailyTeam:{ember:[106,22],brook:[112,20],fern:[126,18]},collection:{pageSize:8,families:[{id:"first",name:"First Flight",members:["ember","brook","fern","kite"],coins:30,food:12},{id:"roots",name:"Sunlit Roots",members:["ember","fern","sunroot"],coins:30,food:14},{id:"shallows",name:"Reed Pool",members:["brook","puff","sprig"],coins:40,food:16},{id:"forge",name:"Ember Forge",members:["cinder","flint","candle"],coins:55,food:20},{id:"gale",name:"Wind Riders",members:["kite","ribbon","squall","skytide"],coins:65,food:24},{id:"reef",name:"Crystal Reef",members:["opal","coral","jade"],coins:75,food:28},{id:"bloom",name:"Old Canopy",members:["thicket","acorn","orchid"],coins:75,food:28},{id:"polar",name:"Polar Night",members:["aurora","glacier","eclipse"],coins:90,food:32},{id:"stars",name:"Star Seekers",members:["star","comet","jade","eclipse"],coins:120,food:40}]},journey:{week:Df,levelXP:100,ranks:["Deckhand","Scout","Wayfinder","Cloud Rider","Navigator","Pathfinder","Sky Captain","Star Seeker","Windcaller","Windfarer"],chapters:[{title:"First Light",intro:"I\u2019m Mira. My compass went dark in the storm. Let\u2019s feed your crew and look for its first spark on Reed Beach.",tasks:[["beach","A spark in the sand","Win at Reed Beach.","wins",1,"map",40,20,0],["meal","A hungry friend","Feed any dragon one meal.","meals",1,"care",30,0,8],["farm","Roots in Tidehaven","Build a Farm on your island.","farms",1,"buildings",30,15,0]]},{title:"Ember Trail",intro:"That spark points inland. A warm den will keep our little ones safe while we search Ember Cave.",tasks:[["grow","Growing wings","Raise a dragon to level 2.","level",2,"care",30,0,12],["den","A roof for the crew","Build any elemental habitat.","dens",1,"buildings",30,25,0],["cave","Follow the embers","Clear the first three expeditions.","wins",3,"map",40,30,0]]},{title:"The Reef Bell",intro:"Hear that bell under the waves? Jadestream guards the second spark. Train at the Academy before taking on Mist Reef.",tasks:[["school","School on the shore","Build the Dragon Academy.","school",1,"buildings",30,20,0],["practice","A lesson in courage","Complete one Academy lesson.","lessons",1,"academy",40,0,16],["reef","Ring the bell","Defeat Jadestream at Mist Reef.","wins",4,"map",50,40,0]]},{title:"Through the Canopy",intro:"The compass points to a green flame. Claim Cinder Ridge and follow the old roots to Starflare\u2019s temple.",tasks:[["ridge","A wider horizon","Unlock Cinder Ridge.","ridge",1,"islands",40,35,0],["upgrade","Room to grow","Upgrade a building to level 2.","buildingLevel",2,"upgrade",40,0,18],["temple","The hidden flame","Defeat Starflare at Root Temple.","wins",8,"map",50,45,0]]},{title:"Northern Lights",intro:"We\u2019ve found a trail of stars above the trees. We need a strong flier to cross the clouds at Aurora Peak.",tasks:[["adult","A seasoned flier","Raise a dragon to level 12.","level",12,"care",40,0,24],["stars","Read the sky","Earn 18 campaign stars.","stars",18,"stars",50,40,0],["peak","Into Northsail","Reach and clear Aurora Peak.","wins",9,"map",50,50,0]]},{title:"The Last Beacon",intro:"One spark left. We\u2019ll need every lesson and the light from a hidden vault to guide Eclipsewing home.",tasks:[["scholar","All three arts","Clear all three Academy lessons.","lessons",3,"academy",50,0,30],["vault","Beyond the chart","Win any hidden trial.","trials",1,"trial",60,50,0],["beacon","Light the beacon","Win the Sky Guardian expedition.","wins",12,"map",70,60,0]]}],ending:"The compass shines again. Every dragon can follow its light home. Keep the helm, Keeper. The next chart is yours to draw.",side:[["pair","Two of a kind","Start a pair in the Nest.","pairs",1,"nest",30,15,0],["hatch","A little miracle","Hatch your first dragon.","hatched",1,"nest",40,0,20],["wild","Wild at heart","Hatch a Wild dragon.","wild",1,"wild",40,25,0],["friend","My favorite","Star a friend in the Sanctuary.","favorite",1,"sanctuary",20,0,8],["decor","Make it yours","Place a decoration.","decor",1,"decor",20,10,0],["twelve","A colorful crew","Discover 12 distinct species.","species",12,"book",50,35,0],["bay","The other shore","Unlock Petal Bay.","bay",1,"islands",50,45,0],["flock","Full flight","Raise three dragons to level 3.","flock",3,"care",50,0,25],["alltrials","Secrets of the isles","Win all three hidden trials.","trials",3,"trial",60,60,0]],honors:[["pilot","Reef Pilot","Win your first expedition.","wins",1,14,"#127e9b"],["bloom","Dawn Bloom","Reach Keeper level 2.","rank",2,10,"#bb4562"],["keeper","Nest Keeper","Hatch a dragon.","hatched",1,7,"#9254bc"],["sage","Academy Sage","Master all three lessons.","lessons",3,12,"#266cba"],["pioneer","Isle Pioneer","Reach Keeper level 5.","rank",5,0,"#149775"],["aurora","Aurora Rider","Reach Keeper level 7.","rank",7,2,"#ae5b2f"],["voyager","Sky Warden","Defeat Eclipsewing.","wins",12,8,"#813390"],["crown","Star Crown","Earn all 36 campaign stars.","stars",36,11,"#c98213"],["legend","Windfarer","Reach Keeper level 10.","rank",10,4,"#c43b28"],["elder","Dragon Elder","Raise a dragon to level 20.","level",20,9,"#008879"],["master","Eclipse Master","Complete all 12 Master expeditions.","master",12,3,"#534dba"],["zenith","Zenith","Earn all 36 Master stars.","masterStars",36,13,"#a95027"]]},genetics:{odds:{"00":[80,16,3,.9,.1],"01":[58,30,9,2.5,.5],"02":[30,40,25,4,1],"03":[20,35,30,12,3],"04":[10,25,35,22,8],11:[28,50,17,4,1],12:[14,40,35,9,2],13:[7,27,41,20,5],14:[3,17,37,33,10],22:[0,15,60,22,3],23:[0,9,41,42,8],24:[0,4,31,50,15],33:[0,0,20,65,15],34:[0,0,12,53,35],44:[0,0,5,35,60]},mutations:{"Alternate color":15,"Rare markings":8,"Special horns":5,"Unique wings":3,"Elemental aura":2,Albino:.5,Prismatic:.1},inheritancePoints:25,legendaryPoints:1,guaranteeAt:20,rewardStars:36,hpBonus:[0,2,4,6,8],atkBonus:[0,0,1,1,2],nicknameLimit:20},care:{beds:[1,2,3],secondHabitatWins:4,farmWins:[0,4,8],startFood:16,meals:4,serving:[4,6,8,10,12,14,16,18,21,24,27,30,34,38,42,46,50,54,60],yieldPercent:[100,125,150],crops:[{name:"Rubyberries",level:1,minutes:3,coins:0,food:8},{name:"Sungrain",level:2,minutes:10,coins:6,food:24},{name:"Moonplums",level:3,minutes:30,coins:15,food:48}]},land:{regions:[["Tidehaven",0,0,470,512],["Cinder Ridge",100,4,1250,276],["Petal Bay",180,8,1190,714]],millBonus:8,goods:[...Bf.map((n,e)=>[...n,e===6?2:3,e===6?2:3,"Buildings",e]),["Market",25,0,3,2,"Buildings",9],["Windmill",55,2,3,3,"Buildings",16],["Dragon Fountain",30,1,2,2,"Decor",10],["Blossom Tree",15,0,2,2,"Decor",12],["Amethyst",20,2,2,2,"Decor",13],["Lantern",6,0,1,1,"Decor",14],["Garden Fence",8,0,2,1,"Decor",15],["Sun Guardian",120,8,3,3,"Decor",17],["Ancient Arch",45,3,3,2,"Decor",11],["Brush",10,0,2,2,"Obstacle",7],["Boulders",25,0,2,2,"Obstacle",8],["Ruins",50,0,2,2,"Obstacle",11],["Farm",25,0,3,3,"Buildings",18],["Dragon Academy",60,1,3,3,"Buildings",21]]},academy:{building:20,power:1,vitality:6,recovery:2,alternatives:{Fire:{technique:{name:"Smoke Screen",scale:1.02,weaken:.38,counters:1},skill:{name:"Phoenix Feather",scale:1.52,heal:19,expose:.18},ultimate:{name:"Forge Heart",scale:2.05,heal:26,weaken:.42,counters:2}},Water:{technique:{name:"Brine Fang",scale:1.2,expose:.12},skill:{name:"Riptide Spear",scale:1.83,expose:.27},ultimate:{name:"Tidal Lance",scale:2.49,expose:.32,refund:1}},Nature:{technique:{name:"Nectar Sip",scale:1.03,heal:12},skill:{name:"Snaring Vines",scale:1.48,freeze:!0},ultimate:{name:"Briar Storm",scale:2.36,burn:8,ticks:2,expose:.24}},Storm:{technique:{name:"Rain Charm",scale:1.04,heal:10},skill:{name:"Chain Spark",scale:1.56,burn:6,ticks:2,refund:1},ultimate:{name:"Thunder Ward",scale:2,freeze:!0,heal:19}}},student:{hp:100,atk:20},lessons:[{name:"Element Relay",objective:"Mark a rival, then trigger a combo with Tag Strike.",target:4,minTurns:4,hp:220,atk:10,focus:0},{name:"Break the Cage",objective:"Stop Briar Cage with your signature.",target:2,minTurns:2,hp:360,atk:14,focus:1},{name:"Final Blow",objective:"Knock out the rival with a direct ultimate.",target:5,minTurns:4,hp:80,atk:24,focus:0}]},phaseMs:1800*1e3,removal:{Kratt:10,Stein:25},plots:Bf,buildStep:35,buildMax:3,hpBuff:6,atkBuff:2,shotMs:350,specialMs:590,powerInterval:3,powerScale:1.3,perfectFocus:2,duelHp:100,duelAtk:24,duelLimit:60,duelPoll:2200,growth:[1,5,12],evolutionMs:3e3,maxLevel:20,progression:{version:3,legacy:[1,5,8,12,15],firstFood:[8,12,20,36,42,52,66,86,88,100,116,156],replayFood:[12,14,16,20,22,24,26,30,32,36,40,48],suggested:[1,1,2,3,3,4,5,6,6,7,8,9],masterFirstCoins:120,masterReplayCoins:60,masterStarCoins:30,goals:{tag:"Use Tag Strike twice",guard:"Land a Perfect Guard",signature:"Cast two signatures",technique:"Use a technique",relay:"Switch the lead twice",ultimate:"Cast an ultimate",break:"Interrupt the guardian",survive:"Keep all three alive"}},mastery:{ranks:3,pointLevels:[2,7,12,15,20],fang:{title:"Sunfang",atk:2,threshold:.5,hunt:1.15,koFocus:1},scale:{title:"Tideguard",hp:12,bonusHeal:6,surviveHp:1},wing:{title:"Stormwing",startFocus:1,entryScale:.75,share:1}},advantageous:1.45,disadvantaged:.76,guardReduction:.42,guardHeal:8,precision:{sweepMs:1500,good:1.1,perfect:1.22,goodRadius:.17,perfectRadius:.075,centers:[.58,.71,.48,.63],feedbackMs:510},signatures:{ember:{kind:"Burning",burn:7,ticks:2},brook:{kind:"Frozen",freeze:!0},fern:{kind:"Mend",heal:20},kite:{kind:"Exposed",expose:.45},cinder:{kind:"Burning",burn:5,ticks:2,heal:7},opal:{kind:"Weakened",weaken:.3,counters:2,heal:6},thicket:{kind:"Weakened",weaken:.5,counters:2},aurora:{kind:"Exposed",expose:.25,refund:1},star:{kind:"Burning",burn:6,ticks:3},sunroot:{kind:"Mend",heal:14,refund:1},skytide:{kind:"Weakened",weaken:.35,counters:2,expose:.2},jade:{kind:"Frozen",freeze:!0,heal:6},puff:{kind:"Weakened",weaken:.65,counters:1,refund:1},sprig:{kind:"Mend",heal:12,expose:.3},flint:{kind:"Exposed",expose:.35,burn:6,ticks:1},ribbon:{kind:"Exposed",expose:.55},coral:{kind:"Mend",heal:24},acorn:{kind:"Weakened",weaken:.45,counters:1,heal:14},candle:{kind:"Burning",burn:9,ticks:1,refund:1},squall:{kind:"Weakened",weaken:.35,counters:3},glacier:{kind:"Frozen",freeze:!0,expose:.15},orchid:{kind:"Mend",heal:10,weaken:.25,counters:3},comet:{kind:"Burning",burn:12,ticks:1,expose:.25},eclipse:{kind:"Exposed",expose:.35,weaken:.5,counters:1}},abilities:{techniqueCost:1,ultimateCost:3,ultimateMs:820,techniques:{ember:{name:"Cinder Fang",scale:1.14,expose:.2},brook:{name:"Foam Guard",scale:1.06,weaken:.35,counters:1},fern:{name:"Briar Snare",scale:1.12,weaken:.25,counters:1},kite:{name:"Arc Needle",scale:1.1,burn:6,ticks:1},cinder:{name:"Copper Bash",scale:1.08,weaken:.3,counters:1},opal:{name:"Pearl Lance",scale:1.08,expose:.25},thicket:{name:"Thorn Toss",scale:1.16,expose:.15},aurora:{name:"Dawn Wind",scale:1.08,heal:9},star:{name:"Flare Lens",scale:1.04,expose:.28},sunroot:{name:"Solar Seed",scale:1.06,burn:4,ticks:2},skytide:{name:"Sail Cutter",scale:1.18,expose:.14},jade:{name:"Jade Coil",scale:1.12,weaken:.2,counters:2},puff:{name:"Dew Drop",scale:1.04,heal:12},sprig:{name:"Root Hook",scale:1.1,weaken:.3,counters:1},flint:{name:"Magma Bite",scale:1.12,burn:5,ticks:1},ribbon:{name:"Silk Current",scale:1.06,weaken:.22,counters:2},coral:{name:"Shell Echo",scale:1.1,expose:.23},acorn:{name:"Oak Spur",scale:1.08,expose:.24},candle:{name:"Lantern Kiss",scale:1.07,heal:10},squall:{name:"Wind Shear",scale:1.06,expose:.27},glacier:{name:"Ice Mirror",scale:1.1,heal:8},orchid:{name:"Petal Dart",scale:1.16,expose:.18},comet:{name:"Tail Sweep",scale:1.12,weaken:.27,counters:1},eclipse:{name:"Night Spark",scale:1.08,burn:5,ticks:2}},ultimates:{ember:{name:"Crown of Embers",scale:2.35,burn:10,ticks:2,expose:.2},brook:{name:"Winter Tide",scale:2.08,freeze:!0,heal:14},fern:{name:"Heart of the Grove",scale:2.12,heal:30,weaken:.35,counters:2},kite:{name:"Forked Horizon",scale:2.4,expose:.5,refund:1},cinder:{name:"Molten Aegis",scale:2.22,burn:8,ticks:2,weaken:.45,counters:1},opal:{name:"Moonlit Abyss",scale:2.2,weaken:.55,counters:2,heal:15},thicket:{name:"Ancient Grasp",scale:2.04,freeze:!0,expose:.38},aurora:{name:"Polar Tempest",scale:2.28,expose:.35,heal:18},star:{name:"Supernova",scale:2.48,burn:12,ticks:1,refund:1},sunroot:{name:"Solstice Bloom",scale:2.26,heal:25,refund:1},skytide:{name:"Eye of the Storm",scale:2.14,freeze:!0,expose:.28},jade:{name:"Emerald Maelstrom",scale:2.1,freeze:!0,weaken:.3,counters:2},puff:{name:"Fogbound Sea",scale:2.16,weaken:.6,counters:2,refund:1},sprig:{name:"Bramble Rush",scale:2.32,heal:16,expose:.34},flint:{name:"Caldera Crash",scale:2.36,expose:.4,burn:7,ticks:2},ribbon:{name:"Tempest Waltz",scale:2.3,expose:.6,weaken:.28,counters:1},coral:{name:"Song of the Deep",scale:2.06,heal:36,expose:.25},acorn:{name:"Ironwood Oath",scale:2.14,heal:24,weaken:.45,counters:2},candle:{name:"Everflame",scale:2.2,burn:9,ticks:3,heal:12},squall:{name:"Hurricane Fang",scale:2.34,weaken:.45,counters:2,refund:1},glacier:{name:"Absolute Zero",scale:2.02,freeze:!0,refund:1},orchid:{name:"Garden of Dreams",scale:2.08,freeze:!0,heal:15},comet:{name:"Orbital Blaze",scale:2.55,burn:10,ticks:1,expose:.16},eclipse:{name:"Total Eclipse",scale:2.24,expose:.5,weaken:.4,counters:2}},combos:{FireWater:{name:"Steam Burst",bonus:18},FireNature:{name:"Wildfire",burn:10,ticks:2},FireStorm:{name:"Thunderclap",expose:.55},NatureWater:{name:"Bloom",heal:24},StormWater:{name:"Static Surge",weaken:.5,counters:2},NatureStorm:{name:"Tailwind",refund:1,heal:8}}},tag:{bannerMs:500,cost:1,opener:.55,finisher:.85,knockoutFocus:1},focusMax:3,skillCost:2,skillMultiplier:1.72,switchReduction:.78,victoryBase:40,firstClearBonus:40,medalReward:20,scoreBase:1e3,scorePerTurn:22,scorePerHp:3,maxTurns:70,elements:["Fire","Water","Nature","Storm"],strong:{Fire:"Nature",Nature:"Storm",Storm:"Water",Water:"Fire"},dragons:[{id:"ember",name:"Embertail",element:"Fire",skill:"Solar Burst",color:"#ee8254",accent:"#ffcf6d",unlock:0,form:0},{id:"brook",name:"Reedwing",element:"Water",skill:"Tidal Wave",color:"#55beca",accent:"#a7f5e9",unlock:0,form:1},{id:"fern",name:"Mossback",element:"Nature",skill:"Primal Force",color:"#80b56a",accent:"#dbec9b",unlock:0,form:2},{id:"kite",name:"Galespark",element:"Storm",skill:"Thunder Trail",color:"#a89ce5",accent:"#ecdeff",unlock:1,form:3},{id:"cinder",name:"Copperhide",element:"Fire",skill:"Flame Crown",color:"#c56751",accent:"#ffd083",unlock:3,form:2},{id:"opal",name:"Pearlfin",element:"Water",skill:"Moon Current",color:"#668cd6",accent:"#d2f8ff",unlock:5,form:3},{id:"thicket",name:"Barkhorn",element:"Nature",skill:"Giant Root",color:"#557e62",accent:"#c8f3a1",unlock:7,form:0},{id:"aurora",name:"Northsail",element:"Storm",skill:"Sky Rift",color:"#9775c8",accent:"#ffb9ec",unlock:9,form:1},{id:"star",name:"Starflare",element:"Fire",skill:"Starfall",color:"#ef9c6a",accent:"#fff5ba",unlock:12,form:3},{id:"sunroot",name:"Sunroot",element:"Nature",skill:"Sun Bloom",color:"#dbab67",accent:"#edecaa",unlock:0,form:2,recipe:["ember","fern"]},{id:"skytide",name:"Skytide",element:"Storm",skill:"Cloudburst",color:"#78b7d6",accent:"#e0c6ff",unlock:6,form:1,recipe:["brook","kite"]},{id:"jade",name:"Jadestream",element:"Water",skill:"Jade Flood",color:"#53bca0",accent:"#d8ffbb",unlock:10,form:0,recipe:["fern","opal"]},{id:"puff",name:"Mistpuff",element:"Water",skill:"Bubble Barrage",color:"#62cdc9",accent:"#d0ffff",unlock:0,form:1,recipe:["ember","brook"],lore:"Mistpuff carries fresh rain in its cheeks and sneezes tiny clouds when startled."},{id:"sprig",name:"Sprigstep",element:"Nature",skill:"Briar Leap",color:"#70cb9a",accent:"#dcffab",unlock:1,form:2,recipe:["brook","fern"],lore:"A trail of curled ferns marks every shortcut Sprigstep takes through the woods."},{id:"flint",name:"Flintjaw",element:"Fire",skill:"Basalt Break",color:"#e57848",accent:"#ffba6a",unlock:3,form:0,recipe:["ember","cinder"],lore:"Flintjaw taps its heavy tail against the cliffs to hear where the lava runs."},{id:"ribbon",name:"Ribbonbolt",element:"Storm",skill:"Static Spiral",color:"#b98ee4",accent:"#ffe7ff",unlock:2,form:3,recipe:["ember","kite"],lore:"Sailors watch its fluttering horns to spot a change of wind before the sails turn."},{id:"coral",name:"Coralbell",element:"Water",skill:"Reef Chime",color:"#5f8cdb",accent:"#ffaea7",unlock:5,form:1,recipe:["brook","opal"],lore:"The shell on its tail rings at low tide to guide stranded reef fish home."},{id:"acorn",name:"Acornshield",element:"Nature",skill:"Oakwall Roll",color:"#ab6939",accent:"#cded75",unlock:7,form:2,recipe:["fern","thicket"],lore:"Acornshield curls around fallen seeds until their first roots take hold."},{id:"candle",name:"Candlewick",element:"Fire",skill:"Wick Flare",color:"#eaa447",accent:"#fff1bc",unlock:4,form:0,recipe:["cinder","fern"],lore:"On foggy nights Candlewick perches on the pier and lights the last boat in."},{id:"squall",name:"Squallfin",element:"Storm",skill:"Gale Sweep",color:"#6168ba",accent:"#fff382",unlock:6,form:3,recipe:["kite","cinder"],lore:"One sweep of its fins parts a rainstorm just long enough for the gulls to pass."},{id:"glacier",name:"Glacierune",element:"Water",skill:"Crystal Surge",color:"#85bde5",accent:"#e3ffff",unlock:9,form:1,recipe:["opal","aurora"],lore:"Each winter a new blue line freezes into its crest, recording the coldest night."},{id:"orchid",name:"Orchidveil",element:"Nature",skill:"Petal Veil",color:"#53b897",accent:"#ff9dde",unlock:8,form:2,recipe:["thicket","opal"],lore:"When its frill opens at dusk, moths gather to dance in the perfumed air."},{id:"comet",name:"Cometmane",element:"Fire",skill:"Meteor Pounce",color:"#ed5355",accent:"#ffe88b",unlock:12,form:0,recipe:["star","cinder"],lore:"Its fiery mane sheds gold sparks that drift over Tidehaven like a shower of stars."},{id:"eclipse",name:"Eclipsewing",element:"Storm",skill:"Midnight Arc",color:"#625faa",accent:"#ffdd76",unlock:11,form:3,recipe:["aurora","kite"],lore:"At midnight it stretches its wings across the bay and traces lost constellations."}].map(n=>({...n,...xs(n.id)})),atlas:{starsToReveal:6,trialFood:30,miniHp:12,miniAtk:2,bossHp:24,bossAtk:3,ward:.65,rootGuard:.8,stormFury:1.18},encounters:{threshold:.7,repeat:3,expose:.25,surgeMs:650,guardians:{ward:{name:"Riptide",window:1,scale:1.45,drain:1,hint:"Guard",element:"Water"},root:{name:"Briar Cage",window:2,scale:1.35,restore:10,hint:"Skill or Tag on Starflare",element:"Nature"},fury:{name:"Nightfall",window:1,scale:1.55,hint:"Switch or Tag",element:"Storm"}}},trials:[{name:"Sunken Vault",region:"Tidehaven",foes:["coral","puff","skytide"],hp:98,atk:24,target:15,boss:2,trial:0,coins:100},{name:"Thorn Maze",region:"Mosscrest",foes:["acorn","sunroot","orchid"],hp:175,atk:34,target:20,boss:2,trial:1,coins:160},{name:"Midnight Rift",region:"Northsail",foes:["glacier","squall","comet"],hp:245,atk:45,target:25,boss:2,trial:2,coins:220}],masterStages:[["Glasswater","puff sprig flint",218,43,22,10,60,156,"tag"],["Thunder Bay","aurora ribbon coral",226,45,23,10,66,182,"guard"],["Ashen Keep","candle jade cinder",231,46,25,11,72,208,"signature","mini"],["Tidal Crown","opal comet jade",250,47,24,12,80,234,"break","ward"],["Thornwatch","orchid acorn kite",256,49,25,12,86,254,"technique"],["Moon Garden","coral ember thicket",268,50,26,13,94,280,"relay"],["Blazing Grove","sunroot squall glacier",279,51,27,14,100,304,"ultimate","mini"],["Solar Thorn","ribbon opal star",290,52,27,15,108,336,"break","root"],["Frostline","glacier sprig squall",298,53,27,15,116,358,"signature"],["Falling Stars","star comet candle",300,55,26,16,124,390,"survive"],["Storm Citadel","skytide fern aurora",314,57,29,17,132,414,"tag","mini"],["Last Eclipse","jade star eclipse",326,59,30,18,148,480,"break","fury"]].map(([n,e,t,i,r,s,o,a,u,l],c)=>({name:n,foes:e.split(" "),hp:t,atk:i,target:r,level:s,food:o,firstFood:a,goal:u,master:c,region:["Tidehaven","Mosscrest","Northsail"][Math.floor(c/4)],...l?{trait:l,boss:2}:{}})),stages:[{name:"Reed Beach",region:"Tidehaven",foes:["brook","fern","ember"],hp:25,atk:15,target:7},{name:"Wind Pass",region:"Tidehaven",foes:["kite","fern","puff"],hp:53,atk:16,target:12},{name:"Ember Cave",boss:2,trait:"mini",region:"Tidehaven",foes:["ember","fern","flint"],hp:68,atk:21,target:13},{name:"Mist Reef",boss:2,trait:"ward",region:"Tidehaven",foes:["brook","kite","jade"],hp:86,atk:25,target:16},{name:"Verdant Ridge",region:"Mosscrest",foes:["fern","cinder","ribbon"],hp:102,atk:26,target:17},{name:"Pearl Strait",region:"Mosscrest",foes:["opal","kite","ember"],hp:123,atk:28,target:19},{name:"Scorched Woods",boss:2,trait:"mini",region:"Mosscrest",foes:["cinder","thicket","brook"],hp:144,atk:31,target:20},{name:"Root Temple",boss:2,trait:"root",region:"Mosscrest",foes:["thicket","fern","star"],hp:166,atk:34,target:22},{name:"Aurora Peak",region:"Northsail",foes:["aurora","kite","cinder"],hp:178,atk:36,target:22},{name:"Moon Lake",region:"Northsail",foes:["opal","aurora","thicket"],hp:197,atk:39,target:24},{name:"Stargate",boss:2,trait:"mini",region:"Northsail",foes:["star","opal","cinder"],hp:218,atk:43,target:25},{name:"Sky Guardian",boss:2,trait:"fury",region:"Northsail",foes:["thicket","aurora","eclipse"],hp:241,atk:46,target:27}]},F_=Ur.genetics,N_=Ur.mastery,U_=Ur.abilities,B_=Ur.academy});var ru,P1,Of,_n,Ie,_i=We(()=>{tu();iu();Ma();ru=Object.freeze([...Uf]),P1={voltclaw:["Voltclaw",0,"Assassin","Forked Spark","Live Current","The first hit deals 12% more damage."],ashdrift:["Ashdrift",0,"Controller","Drifting Haze","Soft Landing","Reduce the first hit taken by 10%."],cinderwing:["Cinderwing",1,"Bruiser","Coal Fan","Afterburn","A successful spell leaves a 4 HP burn for two turns."],duskfire:["Duskfire",2,"Mage","Black Flame","Last Light","Spells deal 18% more damage against a burning target."],nightveil:["Nightveil",0,"Controller","Ghostlight","Cold Shadow","Reduce incoming spell damage by 10%."],wraith:["Wraith",3,"Controller","Veil of Mists","Fade Away","The first strike below half health deals 40% less damage."],sunburst:["Sunburst",2,"Mage","Arc Flash","Solar Flare","A full focus bar boosts spell damage by 18%."],tempest:["Tempest",2,"Controller","Charged Cloud","Static Fog","A marked rival deals 18% less damage."],nightbolt:["Nightbolt",3,"Assassin","Silent Bolt","Night Hunt","Deal 24% more damage to a rival below half health."],brine:["Brinespark",1,"Healer","Salt Surge","Conductivity","When a spell lands, restore 8 HP to the weakest ally."],briar:["Briarthorn",2,"Tank","Thorn Ward","Backlash","Reflect 8 HP on the first direct hit each turn."],umbra:["Umbracrown",4,"Mage","Total Eclipse","Crown of Dusk","Spells against marked foes deal 25% more damage and restore 12 HP."],dew:["Dewdrop",0,"Healer","Dew Kiss","First Sip","The first heal on a wounded ally restores 5 extra HP."],soot:["Sootpaw",0,"Bruiser","Cinder Swipe","Warm Pads","Striking a burning rival restores 4 HP."],thimble:["Thimblethorn",1,"Tank","Burr Wall","Snag","The first rival to strike this dragon loses 6 HP."],glass:["Glasswing",1,"Assassin","Prism Cut","Fine Edge","Strikes deal 15% more damage to rivals at full HP."],nettle:["Nettlespark",1,"Bruiser","Stinging Lash","Static Barbs","After taking a spell hit, the next strike deals 9 extra damage."],moth:["Sunmoth",2,"Mage","Lantern Dust","Sunspots","Spells against marked rivals restore 10 focus."],bell:["Bellfrost",2,"Healer","Chime of Ice","Clear Note","Healing a marked ally also removes the mark."],hook:["Galehook",2,"Assassin","Scythe Dive","Crosswind","The first strike after switching in deals 20% more damage."],fox:["Foxfire",2,"Controller","Phantom Trail","Decoy","The first time a rival marks this dragon, that rival is also marked."],amber:["Amberkeep",3,"Tank","Resin Guard","Hardening","Each hit taken reduces the next hit by 5%, up to 20%. Switching out resets the reduction."],lace:["Moonlace",3,"Healer","Silver Thread","Moon Pool","Healing another dragon also restores 12 HP to Moonlace."],rime:["Rimefang",3,"Bruiser","Hail Bite","Cold Snap","The first strike below half HP deals 24 extra damage."],dawn:["Dawnchorus",4,"Healer","Morning Song","First Light","Once per battle, when an ally falls below half HP and survives, restore 25 HP to that ally."],solstice:["Solstice",4,"Tank","Sunwheel","Longest Day","Once per battle, a hit that would knock out Solstice leaves it at 1 HP."]},Of=[["ember","Fire",106,"","Banked heat","Attack","One of the two flame keepers in your first nest."],["brook","Water",103,"","River sense","HP","A spring healer in your first nest."],["fern","Nature",110,"","Thick hide","HP","A guardian from the first grove in your nest."],["voltclaw","Electric",108,"","Quick paws","Attack","The striped hunter in your first nest."],["ashdrift","Smoke",104,"ember brook","Soft wings","HP","Cool a flame with river water. Catch the smoke before it clears."],["cinderwing","Fire Smoke",133,"ember ember","Hot ash","Attack","Bring together two different Embertails. One flame smoulders inside the other."],["duskfire","Fire Dark",159,"ember cinderwing","Night sight","Attack","Return the smoky flame to a pure flame. The embers turn black."],["nightveil","Dark",111,"ashdrift duskfire","Silent flight","Attack","Let pure smoke smother the last light in a black flame."],["wraith","Smoke Dark",198,"ashdrift nightveil","Mist walker","HP","Give the drifting smoke a shadow of its own."],["sunburst","Fire Electric",163,"ember voltclaw","Superheated","Attack","Send a striped hunter\u2019s spark through a living flame."],["tempest","Smoke Electric",155,"ashdrift voltclaw","Cloud runner","Attack","Charge a cloud of pure smoke with the striped hunter."],["nightbolt","Dark Electric",202,"nightveil voltclaw","Silent strike","Attack","Send a spark through the blue ghost flame of the night."],["brine","Water Electric",129,"brook voltclaw","Salt scales","HP","A river healer and a striped hunter cross paths in the surf."],["briar","Nature Dark",166,"fern nightveil","Barbed hide","HP","Grow thorns where the forest meets the blue ghost flame."],["umbra","Dark Smoke Electric",248,"wraith nightbolt","Eclipse bearer","Attack","Bind the ghost of the mist to the lightning that hunts after dusk."],["kite","Storm",131,"brook tempest","Tailwind","Attack","Rain falls when a river meets a charged cloud. Follow the wind."],["cinder","Fire Earth",139,"ember ashdrift","Copper scales","HP","Temper glowing ash in the heat of an Embertail."],["opal","Water Light",161,"brook brine","Pearl scales","HP","Let a river healer wash the salt from a charged pearl."],["thicket","Nature Earth",165,"fern sunroot","Rooted","HP","Return the sun-warmed roots to the first grove to grow a horned oak."],["aurora","Storm Light",207,"kite opal","Polar wind","Attack","Carry the light of a pearl into a thundercloud."],["star","Fire Light",246,"sunburst aurora","Starlight","Attack","Bring the sun\u2019s electric flare to the northern lights."],["sunroot","Nature Fire",134,"ember fern","Sun fed","HP","Warm the forest guardian with a little living fire."],["skytide","Water Storm",194,"brook kite","Rain caller","HP","Lift river water on the wings of a storm."],["jade","Water Nature",242,"brook orchid","Jade scales","HP","Bathe the dusk orchid in the first river until its scales turn to jade."],["puff","Water Smoke",105,"brook ashdrift","Bubble breath","Attack","Send smoke back over the river until it becomes a fine mist."],["sprig","Nature Water",108,"brook fern","Spring step","Attack","Water the first grove to wake its smallest sprout."],["flint","Earth Fire",137,"ember cinder","Basalt hide","HP","Heat the copper guardian in a pure flame until the rocks split."],["ribbon","Storm Fire",132,"ember kite","Wind dancer","Attack","Let the storm catch a flame and pull it into a ribbon."],["coral","Water Light",158,"brook opal","Reef call","HP","A river healer can make a moon pearl ring like a bell."],["acorn","Nature Earth",164,"fern thicket","Oak plates","HP","Bring the horned oak back to its first grove for shelter."],["candle","Fire Nature",130,"cinder fern","Wax coat","HP","A copper spark and leaves can keep a tiny flame alive."],["squall","Storm Earth",168,"kite cinder","Gust rider","Attack","Let a storm catch the edge of a copper shell."],["glacier","Ice Light",199,"opal aurora","Glacial shell","HP","Chill a moon pearl under the northern lights."],["orchid","Nature Light",201,"thicket opal","Night bloom","HP","A horned tree flowers when a moon pearl opens."],["comet","Fire Earth Light",252,"star cinder","Meteor core","Attack","Wrap a burning star in copper and cast it across the sky."],["eclipse","Storm Dark Light",255,"aurora kite","Night sky","HP","Fold the northern lights back into their first storm."],["dew","Water Nature",103,"sprig puff","Morning mist","HP","Catch a bead of river mist on the smallest sprout."],["soot","Fire Smoke",110,"candle ashdrift","Coal paws","Attack","Blow a soft cloud of ash over a tiny candle flame."],["thimble","Nature Earth",135,"acorn sprig","Burr shell","HP","Tuck a sprout under the round shield of an acorn."],["glass","Ice Earth",138,"flint glacier","Obsidian edge","Attack","Strike a flint against a glacier to cut a wing of glass."],["nettle","Nature Electric",131,"briar voltclaw","Prickly vines","Attack","Send the striped hunter\u2019s spark down a thorny briar."],["moth","Light Nature",157,"dew candle","Sun dust","Attack","A dewdrop catches a candle\u2019s glow. Something stirs in the leaves."],["bell","Water Ice",160,"coral glass","Frozen chime","HP","Ring a coral bell with the edge of a glass wing."],["hook","Storm Fire",166,"ribbon squall","Hooked tail","Attack","Let a squall curl a bright ribbon into a hook."],["fox","Smoke Dark",162,"soot nightveil","False trail","HP","Follow sooty paw prints into the night veil. Three lights lead you astray."],["amber","Earth Nature Electric",204,"thimble nettle","Amber plates","HP","Seal a stinging nettle in the resin of a thimble-shaped burr."],["lace","Light Dark",196,"moth fox","Silk mantle","HP","Guide a sunlit moth towards the fox\u2019s three ghost lights."],["rime","Ice Storm",206,"bell hook","Frost bite","Attack","Swing a frozen bell from the hook of a gale. Listen for the crack of hail."],["dawn","Nature Light",244,"lace amber","Song feathers","HP","Drape moonlit lace over an amber keep. The first note wakes the forest."],["solstice","Ice Light Storm",254,"dawn rime","Sun disc","HP","Let the dawn chorus reach the fangs of winter. The sun holds still above the ice."]],_n=Object.freeze(Of.map(n=>n[0])),Ie=Object.freeze(Object.fromEntries(Of.map(([n,e,t,i,r,s,o],a)=>{let u=Ur.dragons.find(x=>x.id===n),[l,c,h,d,p,g]=u?[u.name,nu[n][0],u.role,u.skill,u.passive.name,If(n)]:P1[n],y=Object.freeze(i?i.split(" "):[]),m=Object.freeze(e.split(" ")),f={Tank:.69,Bruiser:.57,Controller:.53,Mage:.41,Healer:.54,Assassin:.35}[h],T=(c+1)*(s==="HP"?4:1),_=Math.round(2*t*f)+(s==="HP"?T:0),v=Math.round(t*(1-f)/2)+(s==="Attack"?T:0);return[n,Object.freeze({id:n,no:a+1,name:l,tier:c,rarity:ru[c],elements:m,role:h,skill:d,trait:r,traitStat:s,traitBonus:T,passive:p,effect:g,power:t,hp:_,attack:v,parents:y,hint:o})]})))});function k1(n,e,t){let i=n.createGain();i.gain.value=0,i.gain.setTargetAtTime(.85,n.currentTime,.023),i.connect(n.destination);let r=n.createBuffer(1,Math.ceil(n.sampleRate*2.7),n.sampleRate),s=r.getChannelData(0);for(let S=0;S<s.length;S++)s[S]=Math.random()*2-1;let o=n.createStereoPanner?.(),a=n.createStereoPanner?.();o&&a&&(o.pan.value=-.68,a.pan.value=.68,o.connect(i),a.connect(i));let u=[];function l(S){let E=n.createBufferSource(),b=n.createBiquadFilter(),M=n.createBiquadFilter(),A=n.createGain();if(E.buffer=r,E.loop=!0,b.type="highpass",b.frequency.value=S?96:460,M.type="lowpass",M.frequency.value=S<0?820:S>0?1130:4400,b.Q.value=M.Q.value=.58,A.gain.value=S?.036:t*.037,E.connect(b).connect(M).connect(A).connect((S<0?o:S>0?a:null)??i),E.start(0,Hi(0,2.6)),u.push(E),S){let C=n.createOscillator(),P=n.createGain();C.frequency.value=S<0?.11:.076,P.gain.value=S*.022,C.connect(P).connect(A.gain),C.start(),u.push(C)}return A.gain}l(-1),l(1);let c=l(0);function h(S,E,b,M,A,C="sine",P=i,k=.012){let O=n.currentTime+b,I=n.createGain();I.gain.setValueAtTime(0,O),I.gain.linearRampToValueAtTime(A,O+k),I.gain.exponentialRampToValueAtTime(A*.001,O+M),I.connect(P);function B(F){F.setValueAtTime(S,O),F.exponentialRampToValueAtTime(E,O+M*.61)}if(C==="air"){let F=n.createBufferSource(),W=n.createBiquadFilter();W.type="bandpass",W.Q.value=.78,B(W.frequency),F.buffer=r,F.connect(W).connect(I),F.start(O,Hi(0,1.7)),F.stop(O+M)}else{let F=n.createOscillator();F.type=C,B(F.frequency),F.connect(I),F.start(O),F.stop(O+M)}}function d(S,E,b,M,A){h(S*1.004,S,E,b,M,"sine",A),h(S*2.02,S*2,E,b*.43,M*.21,"sine",A)}let p=n.currentTime+Hi(1.2,3.8),g=n.currentTime+Hi(11,23),y=-1,m=-1,f=-1,T=-1,_=-1;function v(S,E){let b=n.currentTime;if(E!==t&&(t=E,c.setTargetAtTime(E*.037,b,.38)),b>=p){let M=Math.random()<.5?o:a,A=(1-.72*E)*.011;if(S>.55){let C=Hi(2700,3250);for(let P=0;P<6;P++)h(C,C*1.04,P*.068+(P>=3?.17:0),.062,A*.42,"sine",M)}else{let C=Hi(1240,1690);h(C,C*1.56,0,.19,A,"sine",M,.055),h(C*1.31,C*.78,.174,.22,A*.86,"sine",M,.034),Math.random()<.55&&h(C*.9,C*1.2,.53,.17,A*.49,"sine",M,.04)}p=b+Hi(4,11)+t*6}b>=g&&b-m>2&&b-f>2&&((S>.55?[494,740,587]:[587,880,659]).forEach((A,C)=>d(A,C*Hi(.28,.44),1.65,.016-C*.002,C===1?a:o)),g=b+Hi(21,44))}function x(S,E){let b=n.currentTime;if(S==="tap"){if(b-y<.075)return;y=b,h(620,815,0,.097,.075);return}let[M,A,C]=wa[E]||wa.ember;if(S==="hatch"){if(b-_<.48)return;_=b;for(let k of[0,.063])h(3100,660,k,.066,.108,"air",i,.002),h(760,245,k,.048,.04,"triangle",i,.003);h(A*.75,C,.105,.14,.047),[M,A,C,C*1.5].forEach((k,O)=>d(k,.18+.096*O,.54+O*.095,.072));return}if(S==="warm"||S==="mist"||S==="sing"||S==="shine"||S==="gate"){if(b-T<.046)return;T=m=b,S==="warm"?(h(245,1080,0,.34,.085,"air",i,.053),h(M*.6,M,.018,.39,.087,"triangle",i,.041)):S==="mist"?(h(2600,1300,0,.3,.077,"air",i,.036),h(A,A*2,.04,.11,.051),h(C,C*1.7,.122,.105,.044)):S==="sing"?(h(M*.95,M,.016,.24,.075),h(M,A,.116,.28,.062),h(C,C*1.014,.206,.285,.06)):S==="shine"?(d(A*1.5,.012,.28,.054),d(C*2,.084,.39,.048)):d(C,.012,.185,.064);return}if(S==="friend"||S==="memory"||S==="beacon"){if(b-f<.35)return;f=b,(S==="beacon"?[294,440,587,740,880,1175]:S==="memory"?[M,A,C,C*1.5]:[M,A,C]).forEach((k,O)=>d(k,.06+O*.136,.85,.094-O*.006));return}if(!(b-m<.092))if(m=b,S==="fly"){for(let P of[0,.36,.73])h(260,1640,P,.39,.17,"air",i,.132);d(A,.16,.42,.065),d(C,.42,.6,.075)}else if(S==="feed"){for(let P of[0,.14])h(325,130,P,.125,.087,"triangle"),h(1130,470,P,.1,.085,"air");h(M,A,.32,.28,.081)}else{let P=E==="voltclaw"||E==="nightbolt",k=E==="nightveil"||E==="wraith"||E==="umbra",O=P?.081:k?.15:.116;(S==="play"?[A,M,C,C*1.5]:[M,A,C]).forEach((B,F)=>{h(B*(P?1.23:.935),B,F*O,O*2.5,.088,k?"sine":"triangle"),h(B*2,B*2.03,F*O,O*2.1,.023)}),k?h(C*.5,C*.5,.15,.59,.06,"sine",i,.093):E==="brook"?h(M,M*2,.24,.18,.066):E==="fern"?h(490,170,.09,.21,.14,"air"):h(400,P?3300:1400,0,.36,.082,"air",i,.052)}}function w(){let S=n.currentTime;i.gain.setTargetAtTime(0,S,.003);for(let E of u)E.stop(S+.025);setTimeout(()=>i.disconnect(),33)}return{weather:v,play:x,hush:w}}function Vf(){let n,e,t=0,i=0,r=!1;function s(l){if(!r)try{if(!l){if(!e)return;e.hush(),e=void 0;let c=n;setTimeout(()=>{!e&&c?.state==="running"&&c.suspend().catch(()=>{})},35);return}if(!n||n.state==="closed"){let c=window.AudioContext||window.webkitAudioContext;if(!c)return;n=new c,e=void 0}n.state!=="running"&&n.resume().catch(()=>{}),e??(e=k1(n,t,i))}catch{e=void 0}}function o(l,c){t=zf(l),i=zf(c),n?.state==="running"&&e?.weather(t,i)}function a(l,c="ember"){n?.state==="running"&&e?.play(l,c)}function u(){if(r)return;s(!1),r=!0;let l=n;n=void 0,l&&l.state!=="closed"&&setTimeout(()=>l.close().catch(()=>{}),39)}return{enable:s,weather:o,play:a,dispose:u}}var wa,su,zf,Hi,Hf=We(()=>{_i();wa={ember:[294,440,587],brook:[440,494,659],fern:[196,294,247],voltclaw:[587,880,740],ashdrift:[330,294,440],cinderwing:[392,494,784],duskfire:[220,165,330],nightveil:[247,370,294],wraith:[370,659,494],nightbolt:[494,370,740],umbra:[147,294,220]},su=[220,247,294,330,370,440,494,587,659,740,880,988,1175];_n.forEach((n,e)=>{if(wa[n])return;let t=e%6,i=Math.floor(e/6);wa[n]=[su[t],su[t+1+i%3],su[t+4+Math.floor(i/3)]]});zf=n=>Math.min(1,Math.max(0,n||0)),Hi=(n,e)=>n+(e-n)*Math.random()});function D1({width:n,path:e,turns:t},i){let r=e.length,s=e[0],o=e.at(-1),a=[-n,1,n,-1],u=Array(r);e.forEach((g,y)=>{let m=y===0?1:1<<a.indexOf(e[y-1]-g),f=y===r-1?4:1<<a.indexOf(e[y+1]-g);u[g]=m|f});let l=u.map((g,y)=>au(g,(4-t[y])%4));for(let g of i)l[g]=au(l[g],1);let c=new Set,h=s,d=1,p=!1;for(;h>=0&&h<r&&l[h]&d&&!c.has(h);){c.add(h);let g=l[h]^d;if(h===o&&g===4){p=c.size===r;break}if(g===2&&h%n===n-1||g===8&&h%n===0)break;h+=a[Math.log2(g)],d=au(g,2)}return{tiles:l,wet:c,done:p,start:s,end:o,next:e.find(g=>l[g]!==u[g])}}function F1({switches:n},e){let t=new Set(n);for(let r of e)t.has(r)?t.delete(r):t.add(r);let i=Array(9).fill(!0);for(let r of t)i[r]=!i[r],r%3!==0&&(i[r-1]=!i[r-1]),r%3!==2&&(i[r+1]=!i[r+1]),r>=3&&(i[r-3]=!i[r-3]),r<6&&(i[r+3]=!i[r+3]);return{lit:i,done:i.every(Boolean),next:t.values().next().value}}function Ea(n,e=[]){let t=typeof n=="string"&&sn[n]?.puzzle;if(!t||!Array.isArray(e))return null;let i=t.path?.length??(t.type==="lights"?9:t.type==="order"?t.notes.length:4);for(let s of e)if(!Number.isInteger(s)||s<0||s>=i)return null;if(t.type==="water")return D1(t,e);if(t.type==="lights")return F1(t,e);let r=e.every((s,o)=>t.notes[o]===s);return{match:r,done:r&&e.length===t.notes.length,next:t.notes[e.length]}}var Sa,Ta,Aa,ou,I1,sn,au,Gf,bo=We(()=>{Sa=n=>({type:"echo",notes:n}),Ta=(n,e)=>({type:"order",notes:n,clues:e}),Aa=(n,e,t)=>({type:"water",width:n,path:e,turns:t}),ou=n=>({type:"lights",switches:n}),I1=[["m1","The Silent Bell","Mira rings the harbour bell at dawn. For the first time in a hundred tides, Aster, the guardian of the river, gives no answer.","A faint reply trembles up through the planks. Mira lifts a wet brass feather from the jetty.","Echo the harbour call",Sa([1,2,0])],["m2","The Broken Jetty","A sudden surge tears the jetty in two. Mistpuff and its flock are fighting over the last dry plank.","The flock settles aboard Mira\u2019s ferry. The feather fits a tiny lock in the water gauge.","Clear a way to the gauge"],["m3","Water Runs Uphill","The gauge reads backwards. Its little channels once showed where each stream entered the harbour.","Blue water traces a path to the old floodgate. The river is flowing back into the forest.","Repair the water gauge",Aa(3,[0,1,2,5,4,3,6,7,8],[1,0,1,0,1,2,0,0,1])],["m4","The Floodgate","Copperhide braces against the buckling gate. To open the lock, you must draw the keeper off the wheel.","Mira turns the wheel and eases the pressure. A silver scale drifts down from the flooded trees.","Draw out the Sluice Keeper"],["m5","Drowned Ferns","Vines snarl the ferry\u2019s rudder where a footpath used to be. Nettlespark races down the stems in a shower of green sparks.","The runners loosen their grip. A trail of wet footprints leads to a ring of floating stones.","Free the ferry from the vines"],["m6","The Reed Crossing","Mira knows the old crossing rhyme. Each line tells you which stone can carry your weight.","The stones rise into a bridge. On the far bank a lantern sways, though the air is still.","Find the order of the stones",Ta([2,0,3,1],["Rain goes first.","Leaf goes last.","Sun comes before Moon."])],["m7","Lantern Fen","One lantern becomes three, then nine. Mira spots Foxfire\u2019s tail behind a light moving against the wind.","The false lights wink out. In their place, a single flame points towards a vast knot of thorns.","Follow the true lantern"],["m8","Heart of the Mire","Briarthorn has woven a living dam around a nest of sleeping hatchlings. The next surge will roll right over it.","With the nest safe on the ferry, the warden parts the thorns. Aster\u2019s call pours through the gap from high above.","Reach the nest behind the dam"],["m9","The Rain Stair","The falls have drowned the stairway. Mira finds a carved stream that could lead the water around the steps.","The torrent splits, uncovering a hundred steps of blue stone. Each one bears a tiny brass feather.","Divert the waterfall",Aa(4,[0,4,8,9,5,1,2,3,7,6,10,11],[0,1,1,0,1,0,0,1,2,1,1,2])],["m10","Silver Cascade","Bellfrost\u2019s chimes freeze the spray into silver needles. Between the notes, Mira hears something struggling to breathe.","As the ice melts, a voice whispers through the water. \u201CI can hold it a little longer.\u201D","Break the spell of the ice"],["m11","A Voice in the Falls","Five notes drift through the curtain of water. Mira cups her hands around the feather and asks you to send them back.","Aster answers clearly at last. \u201CThe spillway is sealed and the old tree is full to bursting.\u201D","Answer Aster\u2019s call",Sa([0,2,3,1,2])],["m12","The Roaring Arch","Skytide turns the mist into a storm above the last bridge. The arch is the only way into the towering tree.","The storm breaks and the roots unfold. Inside the trunk, stone stairs spiral up through the heartwood.","Cross the Storm Herald\u2019s bridge"],["m13","The Hollow Stair","The stone lookouts wake at the sound of your steps. Acornshield rolls down the stairs like a loose boulder.","The lookouts bow as you pass. Ruins gleam through the leaves, higher than the clouds.","Climb past the stone lookouts"],["m14","The Last Seal","At the ruined arch, Eclipsewing spreads a shadow over the brass seal. A silver tail strains beneath the weight of the water.","The shadow lifts and the feather turns in the seal. One final guardian stands beside the spillway wheel.","Reach the seal in the ruins"],["m15","Crown of the Tree","Aster is holding back a whole river. The Crown Warden will only share the weight with a flight strong enough to turn the wheel.","Together you lift the spillway and the forest draws breath. At dawn Mira rings the harbour bell, and this time Aster answers from the rail beside her.","Win the Crown Warden\u2019s trust"],["s1","Beacon Bugs","A family of glow beetles has settled in the harbour lamps. One bright little belly can wake all its neighbours.","The ferry finds its berth by beetle light. One stowaway blinks in the pocket of Mira\u2019s coat.","Light every harbour lamp",ou([0,8])],["s2","Net of Sparks","A fishing net shivers with trapped sparks. The spark hunters think you have come to steal their catch.","Sunburst lets you cut one knot. A school of tiny electric fish slips back into the bay.","Free the spark hunters\u2019 catch"],["s3","A Picnic in the Rain","A damp picnic basket hangs from a branch. Its four clasps bear the marks of a weather riddle.","The basket springs open. Under a perfectly dry napkin are four warm berry buns.","Open the picnic basket",Ta([1,3,2,0],["Sun comes last.","Moon follows Leaf directly.","Rain comes after Moon."])],["s4","The Thirsty Grove","Even in a flood, the orchids at the top of the trees are thirsty. Their bamboo pipes have twisted in the wind.","A single drop falls into each flower. The whole canopy opens at once.","Water the high orchids",Aa(3,[2,5,8,7,4,1,0,3,6],[1,2,1,0,0,1,0,2,1])],["s5","The Orchid Thief","Orchidveil is plucking petals faster than the flowers can open. Follow the pink trail before the rain washes it away.","You find a cold hatchling wrapped in petals. Mira offers her scarf, and the last orchid keeps its bloom.","Catch up with Orchidveil"],["s6","The Missing Verse","Someone has carved the first verse of a lullaby beside the falls. The rest comes down in drops from the ledge.","The ledge hums the last line. Far below, the hatchlings tuck their noses beneath their wings.","Play the missing verse",Sa([2,0,0,3])],["s7","Under the Spray","A wet bundle of letters is wedged behind a ledge. Ashdrift and the mist divers have claimed it as a pillow.","The divers trade their pillow for a tuft of dry moss. Inside is a drawing of a tree full of boats.","Recover the river mail"],["s8","The Courier\u2019s Pack","A river courier left five parcels by the falls. The marks on the straps tell you how to stack them for the climb.","The pack settles lightly on your shoulders. The top parcel smells of cinnamon.","Pack the parcels in order",Ta([4,1,0,2,3],["Star is first and Moon last.","Leaf sits just before Sun.","Rain comes after Sun."])],["s9","A Nest in the Ruins","Glacierune guards a clutch of eggs in the cracks of a crumbling wall. A safer shelf lies a wingbeat away.","The keeper lets you carry the last egg. Its shell taps twice against your palm.","Guide the keeper to safety"],["s10","Letters Home","Old couriers marked the way home with lanterns on the branches. A few are still burning after all these years.","From the ground, the lit branches spell a single word in the old script. Mira reads it aloud, \u201CHome.\u201D","Relight the courier route",ou([1,3,4,8])],["h1","A Light Below","Through a gap in the pier you see lamps under the water. A tiny gate swings shut whenever the lights go out.","The gate opens on a miniature harbour built entirely from shells. A crab in a captain\u2019s hat waves you through.","Unlock the shell harbour",ou([2,3,7])],["h2","The Singing Well","Deep among the roots, an empty well sings up to the leaves. Its tune changes whenever the moon comes out.","A brass bucket rises on its own. Inside, a single raindrop keeps singing.","Return the well\u2019s song",Sa([3,2,1,3,0,1])],["h3","Behind the Falls","Hidden beneath a sheet of spray, a mosaic of channels surrounds an unopened stone flower.","The stone petals spread. For one breath, every drop in the waterfall hangs still.","Wake the stone flower",Aa(4,[3,2,1,0,4,5,6,7,11,10,9,8],[1,1,0,2,2,0,1,3,2,1,1,0])],["h4","The Keeper\u2019s Bench","Five worn marks shine on a bench carved high in the tree. An inscription describes Aster\u2019s favourite view.","For a moment you see through Aster\u2019s eyes. Every bend in the river holds a tiny memory.","Read the marks on the bench",Ta([3,0,4,1,2],["Sun comes second.","Moon is before Sun.","Star follows Sun directly.","Leaf is before Rain."])],["h5","The Sunken Vault","Far below the ruins a door of amber opens onto clear water. Solstice guards the last chamber in a pool of sunlight.","The sentinel steps aside. Hundreds of brass feathers hang from the ceiling, one for every guardian who has watched over the river.","Meet the Vault Sentinel"]],sn=Object.fromEntries(I1.map(([n,e,t,i,r,s])=>[n,{id:n,title:e,intro:t,outro:i,objective:r,kind:s?"puzzle":"battle",...s?{puzzle:s}:{}}])),au=(n,e)=>(n<<e|n>>4-e)&15;Gf=(n,e)=>Ea(n,e)?.done===!0});function lu(n,e=24,t=24,i=1){return`<g transform="translate(${e} ${t}) scale(${i})" color="${N1[n]}" fill="currentColor" stroke-linecap="round">${O1[n]}</g>`}function X1(n){let e=(t,...i)=>`<linearGradient id="${n+t}" x2="0" y2="1">${i.map((r,s)=>`<stop stop-color="${r}" offset="${s/(i.length-1)}"/>`).join("")}</linearGradient>`;return`<svg class="pqDefs" viewBox="0 0 1 1" width="0" height="0" aria-hidden="true"><defs>
  ${e("gold","#ffffa4","#ffa437","#e6691a","#ffc052")}
  ${e("silver","#d4f9ff","#7eacca","#38578c","#81b0bc")}
  ${e("lamp","#fffce1","#ffef72","#ffa20c")}
  ${e("gem","#baffff","#49faff","#0093ec")}
 </defs></svg>`}function q1(n,e,t){let i=`url(#${t}gold)`;return`<svg viewBox="0 0 80 80" aria-hidden="true"><g stroke="#112540" stroke-linejoin="round" stroke-width="3.4">${e?`<circle cx="40" cy="14" r="9" fill="none" stroke="${i}" stroke-width="6"/>
  <circle cx="40" cy="70" r="8" fill="${i}"/>
  <path fill="${i}" d="M7 66C22 50 7 15 40 15C73 15 58 50 73 66Z"/>
  <path fill="#ffc55d" d="M15 58Q40 52 65 58Q73 57 75 68Q40 77 5 68Q5 58 15 58Z"/>
  <path fill="none" stroke="#fff3a2" stroke-width="3.4" d="M13 62Q40 57 67 62"/>`:`<path fill="url(#${t}silver)" d="M6 61L10 22L24 9L52 5L68 18L74 61L63 73L20 75Z"/>
  <path fill="#39477a" stroke="none" d="M8 56L29 65L71 53L70 63L60 71L18 72Z"/>
  <path d="M18 19L28 12L47 10" stroke="#fff8cb" stroke-width="3"/>`}
  <circle cx="40" cy="39" r="21" fill="#142a4c" stroke="${i}" stroke-width="2.9"/></g>${lu(n,40,39,.82)}</svg><span>${bs[n]}</span>`}function Z1(n,e){let t=`url(#${e}${n?"gold":"silver"})`;return`<svg viewBox="0 0 72 72" aria-hidden="true"><g stroke="#12203c" stroke-width="3" stroke-linejoin="round">
   <circle cx="36" cy="13" r="8" fill="none" stroke="${t}" stroke-width="4"/>
   <path fill="${n?"url(#"+e+"lamp)":"#153455"}" d="M15 26L22 55L36 61L50 55L57 26Z"/>
   <path fill="${t}" d="M11 26L23 17L36 14L49 17L61 26Q36 31 11 26ZM22 54Q36 58 50 54L53 61Q36 68 19 61Z"/>
   <path stroke="${t}" fill="none" stroke-width="3.3" d="M19 28L24 53M53 28L48 53"/>
   <path fill="${n?"#fff":"#7599ab"}" stroke="none" d="${n?"M36 27L40 38L48 41L40 44L36 55L32 44L24 41L32 38Z":"M44 34Q32 37 40 46Q42 48 46 46Q34 56 28 44Q24 32 37 32Z"}"/>
  </g></svg>`}function Q1(n,e){let t=n===5||n===10,i={3:0,6:90,12:180,9:270,5:0,10:90}[n],r=t?"M35 -2V72":"M35 -2V17Q35 35 53 35H72";return`<svg viewBox="0 0 70 70" preserveAspectRatio="none" aria-hidden="true">
   <g fill="none" transform="rotate(${i} 35 35)">
    <path d="${r}" stroke="#c99855" stroke-width="32"/>
    <path d="${r}" stroke="#0b1c35" stroke-width="27"/>
    <path d="${r}" stroke="${e?"#15b9ff":"#3f5973"}" stroke-width="21"/>
    <path d="${r}" stroke="${e?"#74fff4":"#70959d"}" stroke-width="${e?12:4}"/>
    ${e?'<path d="'+r+'" stroke="#dbffff" stroke-width="3" stroke-dasharray="10 13" stroke-linecap="round"/>':""}
   </g>
   <path d="M8 12V8H12M58 62H62V58" fill="none" stroke="#adcbc4" stroke-width="2" opacity=".64"/>
  </svg>`}function Wf(n,e,t){return`<div class="pqPort ${n?"pqSpring":"pqFlower"}" style="left:${(e+.5)*100/t}%">
   <svg viewBox="0 0 48 48" aria-label="${n?"Spring":"Flower"}" role="img">${n?lu(2):'<path fill="#ff9491" d="M17 14C12 -2 36 -2 31 14C49 8 51 32 35 29C49 45 26 53 24 35C21 53 0 44 13 29C-4 32 -1 8 17 14Z"/><circle cx="24" cy="23" r="9" fill="#ffe473"/>'}</svg>
 </div>`}function Y1(n){let e;function t(i){if(!(n||document.hidden))try{e??(e=new AudioContext),e.state==="suspended"&&e.resume().catch(()=>{});let r=e.currentTime;for(let s of[1,2.01]){let o=e.createOscillator(),a=e.createGain();o.frequency.value=(U1[i]||294)*s,a.gain.value=0,a.gain.linearRampToValueAtTime(.076/s,r+.009),a.gain.exponentialRampToValueAtTime(1e-4,r+.47/s),o.connect(a).connect(e.destination),o.start(),o.stop(r+.49/s)}}catch{}}return{note:t,dispose(){e&&e.state!=="closed"&&e.close().catch(()=>{})}}}function Xf(n,e){let{id:t,low:i,muted:r}=e,s=sn[t];if(!s?.puzzle)throw new Error("Unknown puzzle");let o=s.puzzle,a=o.type,u=a==="echo",l=a==="order",c=a==="water",[h,d,p]=B1[a],g="puzzle"+ ++W1+"-",y=Y1(r),m=o.path?.length??o.notes?.length??9,f=u?4:l?m:c?o.width:3,T=u||l?f:m,_=Ea(t),v=document.createElement("section");v.className="advPuzzle pq-"+a,v.dataset.puzzleId=t,v.dataset.low=String(i),v.style.setProperty("--cols",String(f));let x=u||l?`<div class="pqSequence" role="group" aria-label="Your sequence">${o.notes.map(()=>'<span role="img"></span>').join("")}</div>`:"",w=c?Wf(!0,_.start%f,f)+Wf(!1,_.end%f,f):"";v.innerHTML=`${X1(g)}
  <div class="pqHeader">
   <button data-puzzle="back" aria-label="Back to quest">${z1}</button>
   <div><small>${h}</small><h2>${s.title}</h2></div>
   <button data-puzzle="clue" aria-pressed="false" aria-label="Show next clue">${V1}<span>Clue</span></button>
  </div>
  <div class="pqMain">
   <div class="pqCard">
    <h3>${s.objective}</h3>
    ${l?"<ol>"+o.clues.map(V=>"<li>"+V+"</li>").join("")+"</ol>":"<p>"+d+"</p>"}
    ${x}
    <div class="pqGuide"><span class="pqStatus" role="status" aria-live="polite"></span><b class="pqTotal"></b></div>
   </div>
   <div class="pqStage">
    <div class="pqBoard" role="group" aria-label="${h}">${w}${Array.from({length:T},(V,H)=>`<button data-piece="${H}">${u||l?q1(H,u,g):""}</button>`).join("")}</div>
   </div>
  </div>
  <div class="pqFoot">
   <button data-puzzle="reset" aria-label="Reset puzzle">${G1}Reset</button>
   ${u?'<button data-puzzle="replay" class="pqGold">'+H1+"Replay</button>":""}
   <button data-puzzle="finish" class="pqGold" hidden>Continue</button>
  </div>`,n.replaceChildren(v);let S=V=>v.querySelector('[data-puzzle="'+V+'"]'),E=Array.from(v.querySelectorAll("[data-piece]")),b=Array.from(v.querySelectorAll(".pqSequence span")),M=v.querySelector(".pqStatus"),A=v.querySelector(".pqTotal"),C=["north","east","south","west"],P=[],k=_,O=!1,I=!1,B=!1,F=-1,W;function G(){window.clearTimeout(W),F=-1}function U(V=""){let{done:H,next:he}=k;v.dataset.solved=String(H),S("finish").hidden=!H,S("reset").hidden=H,S("clue").disabled=H,S("clue").setAttribute("aria-pressed",String(O&&!H)),u&&(S("replay").hidden=H);let K=c?k.wet.size:k.lit?k.lit.filter(Boolean).length:P.length;A.textContent=K+" / "+m;let pe=u?"Your turn \xB7 Tap a bell":l?"Tap the next stone":c?"Turn a tile clockwise":P.length?"Light every lamp":"Tap a lantern to begin",qe="Row "+(1+Math.floor(he/f))+", column "+(1+he%f),N=u||l?"Next \xB7 "+bs[he]:qe;M.textContent=H?p:V||(O?N:pe);for(let[Le,Ee]of E.entries()){let De=!H&&(F>=0?Le===o.notes[F]:O&&Le===he);if(Ee.classList.toggle("pqMark",De),Ee.disabled=H||l&&P.includes(Le),c){let Te=k.tiles[Le],$e=k.wet.has(Le);Ee.innerHTML=Q1(Te,$e),Ee.setAttribute("aria-label","Row "+(Math.floor(Le/f)+1)+", column "+(Le%f+1)+(Le===k.start?", spring":Le===k.end?", flower":"")+($e?", flowing":", dry")+", "+C.filter((xe,ze)=>Te&1<<ze).join(" to ")+". Turn clockwise")}else k.lit?(Ee.innerHTML=Z1(k.lit[Le],g),Ee.setAttribute("aria-pressed",String(k.lit[Le])),Ee.setAttribute("aria-label","Lamp "+(Le+1)+(k.lit[Le]?" \xB7 On":" \xB7 Off")),Ee.classList.toggle("pqLit",k.lit[Le])):Ee.setAttribute("aria-label",bs[Le]+(u?" bell":" stone"))}for(let[Le,Ee]of b.entries()){let De=Le<P.length,Te=u&&(i||F>=0&&Le<=F),$e=De?P[Le]:Te?o.notes[Le]:-1;Ee.className=De?"placed":Te?"heard":"",Ee.innerHTML=$e===-1?String(Le+1):`<svg aria-hidden="true" viewBox="0 0 48 48">${lu($e)}</svg>`,Ee.setAttribute("aria-label",Le+1+" \xB7 "+($e<0?"empty":bs[$e]))}}function re(V=!1){G();let H=!V||navigator.userActivation?.isActive;if(i&&V&&(!H||r)){U("Follow the symbols");return}function he(K){if(!(I||B)){if(K===m){G(),U();return}F=K,U(K+1+" \xB7 "+bs[o.notes[K]]),H&&y.note(o.notes[K]),W=window.setTimeout(()=>he(K+1),720)}}he(0)}function me(V){if(k.done)return;G();let H=[...P,V],he=Ea(t,H);if(!he||he.match===!1){U("Try again \xB7 "+(O?bs[k.next]:"Same step")),y.note(-1);return}if(c||k.lit){let K=c&&![5,10].includes(k.tiles[V])?4:2;P=H.filter(pe=>pe===V).length===K?P.filter(pe=>pe!==V):H}else P=H;k=he,y.note(c||k.lit?V%5:V),U(),k.done&&S("finish").focus({preventScroll:!0})}function J(V=!1){B||I||(B=!0,G(),V?e.finish([...P]):e.leave())}function ne(V){let H=V.target.closest("button");if(I||B||!H||H.disabled)return;let he=H.dataset.puzzle;if(he==="back")return J();if(he==="finish"&&k.done)return J(!0);if(!k.done){if(he==="clue"){G(),O=!O,U();return}if(he==="reset"){G(),P=[],k=_,u?re():U();return}if(he==="replay"){re();return}H.dataset.piece!==void 0&&me(Number(H.dataset.piece))}}function q(V){V.key==="Escape"&&!V.defaultPrevented&&(V.preventDefault(),J())}return v.addEventListener("click",ne),v.addEventListener("keydown",q),S("back").focus({preventScroll:!0}),u?re(!0):U(),()=>{I||(I=!0,G(),v.removeEventListener("click",ne),v.removeEventListener("keydown",q),v.remove(),y.dispose())}}var bs,N1,U1,B1,O1,Ca,z1,V1,H1,G1,W1,qf=We(()=>{bo();bs=["Sun","Leaf","Rain","Moon","Star"],N1=["#ffab29","#72d951","#2adbfd","#c5a1ff","#ff6685"],U1=[392,494,587,740,880],B1={echo:["Echo bells","Repeat the tune from left to right. A bell can ring twice.","The melody rings true!"],order:["Rune stones","Tap the stones in the order these clues describe.","The last rune glows!"],water:["River channels","Tap to turn the channels. Lead water through every tile to the flower.","The stream reaches the flower!"],lights:["River lanterns","Light every lantern. A tap flips it and its neighbours up, down, left and right.","Every lantern is shining!"]},O1=['<circle r="10"/><path d="M0 -13V-20M0 13V20M-13 0H-20M13 0H20M10 -10L14 -14M-10 10L-14 14M10 10L14 14M-10 -10L-14 -14" stroke="currentColor" stroke-width="4"/>','<path d="M-12 14Q-28 -9 17 -18Q23 16 -8 16L7 -7Z"/>','<path d="M0 -20C-8 -8 -16 -4 -16 5C-16 23 16 23 16 5Q16 -3 0 -20Z"/><path fill="#fff" d="M-6 -3Q-10 7 -1 11Q-14 11 -6 -3Z"/>','<path d="M6 -18C-23 -22 -27 17 -4 19Q12 21 19 6C2 16 -16 -7 6 -18ZM10 -14L12 -8L18 -6L12 -4L10 2L8 -4L2 -6L8 -8Z"/>','<path d="M0 -20L6 -7L20 -5L10 5L12 19L0 12L-12 19L-10 5L-20 -5L-6 -7Z"/>'];Ca=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${n}" fill="none" stroke="#fff2bd" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,z1=Ca("M20 12H4M12 4L4 12L12 20"),V1=Ca("M9 18H15M10 22H14M9 14C9 12 5 12 5 8A7 6 0 0 1 19 8C19 12 15 12 15 14"),H1=Ca("M3 12C5 18 9 18 9 14V6L19 4V12C19 16 15 16 13 13L19 12M9 14L3 12"),G1=Ca("M4 3V10H11M4 10A8.5 8.5 0 1 1 6 18"),W1=0});function Zf(n,e,t){let{min:i,max:r}=Math,s=t-e,o=(e+t)/2,a=n/2,u=s>=n*.92,l=[[],[]],c=[],h,d=(p,g,y)=>({x:p,y:g,w:y});if(u){h=i(n*.166,s*.138,86),h=r(44,h);let p=i(h*1.16,n*.194);for(let v=0;v<5;v++)c.push({x:a+p*(v-2),y:o+((v-2)**2*.068-.123)*h});let g=i(n*.444,s*.252,248),y=i(n*.297,s*.185,176),m=i(n*.324,g*.997),f=s-h,T=i(20,Math.max(0,(f-360)*.066)),_=g*.81+h*.5;l[0].push(d(a,o+_+T*.64,g)),l[1].push(d(a,o-.59*h-g*.22-35-T*.2,g));for(let v of[-1,1])l[0].push(d(a+v*m,t-y*.225-30-T*.22,y)),l[1].push(d(a+v*m,e+.806*y+3+T*.34,y))}else{h=r(44,i(s*.175,n*.095,82));let p=i((s-h-6)/4,h*1.15),g=Math.sqrt(r(0,(h+5)**2-p**2))*.5;for(let v=0;v<5;v++)c.push({x:a+(g?v%2?g:-g:(.13-(v-2)**2*.066)*h),y:o+(v-2)*p});let y=i(n*.5,s*1.48,725),m=i(y*.51,s*.59,264),f=i(y*.365,s*.39,185),T=i(y*.48,r(h*.68+m*.48,y*.39)),_=i(y*.795,y-f*.535);for(let v of[0,1]){let x=v?1:-1;l[v]=[d(a+x*T,o+m*.24,m),d(a+x*_,o-s*.259+f*.265,f),d(a+x*_,o+s*.236+f*.265,f)]}}return{seats:l,belt:c,tall:u,size:h,width:n,top:e,bottom:t,mid:o}}var Qf=We(()=>{});function $1([n,e]){let t=e.map((i,r)=>'<stop offset="'+r/(e.length-1)+'" stop-color="#'+i+'"/>');return'<linearGradient id="a5-paint-'+n+'" x1="36%" y1="0%" x2="56%" y2="100%">'+t.join("")+"</linearGradient>"}function Gi(n){let e=String(n).toLowerCase();return Object.hasOwn(Jf,e)?'<svg class="glyph" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><use href="#a5-icon-'+e+'"/></svg>':""}var Pe,cu,Yf,$f,$,Br,on,Mi,Mt,Jf,jf,Kf=We(()=>{Pe="#101c39",cu={gold:["ffffe5","ffe969","ffac24","bc5007"],metal:["fff","d9fff9","73cfff","5983c6"],flame:["ffef4c","ff9d0b","ff4117","be0d36"],heat:["fffdec","fff24e","ffac04"],ruby:["ffbb75","ff574c","eb205d","9f0b4c"],tide:["bfffff","41f6fd","2198ef","2347a5"],foam:["fff","adfff8","39d8ff"],sprout:["f3ff98","b3f52e","51cd28","098261"],fern:["a0f587","43c741","00845c"],flash:["fffde5","fff77b","ffcf13","ff7800"],ash:["fff4e4","ebdffd","a0a3cc","625b92"],shade:["c1adf8","8360cb","3d2f7c","151633"],night:["b0afff","755cef","4c2799","2f1853"],soul:["ffffff","7fffee","3bddff","5570f0"],prism:["ffe4c5","ff8af5","c143f4","7533ac"]};Yf=n=>Object.hasOwn(cu,n)?"url(#a5-paint-"+n+") #"+cu[n][1]:n,$f=(n,e,t)=>'fill="'+Yf(n)+'" stroke="'+(e?Yf(e):"none")+'" stroke-width="'+t+'"',$=(n,e,t,i=3.2)=>'<path d="'+n+'" '+$f(e,t,i)+"/>",Br=(n,e,t=2)=>$(n,"none",e,t),on=(n,e,t,i,r,s=3.2)=>'<circle cx="'+n+'" cy="'+e+'" r="'+t+'" '+$f(i,r,s)+"/>",Mi=n=>n+'<g transform="translate(64 0) scale(-1 1)">'+n+"</g>",Mt=(n,e,t,i="#fff")=>'<g transform="translate('+n+" "+e+") scale("+t/8+')">'+$("M0-8Q1-1 7 0Q1 1 0 8Q-1 1-7 0Q-1-1 0-8Z",i)+"</g>",Jf={attack:$("M13 51L9 47L21 34L30 43L17 55Z","night",Pe)+Br("M12 46L18 51M16 42L22 47","#ffcf5a",2.5)+on(10,54,6.8,"gold",Pe)+on(10,54,3,"tide","#643c42",1.5)+$("M17 34L42 9L60 4L55 22L30 47Z","metal",Pe)+$("M21 34L43 11L57 7L23 40Z","#fff")+$("M24 40L57 7L50 21L29 44Z","#5380c0")+$("M30 38L57 7L50 21Z","#9ce5ff")+$("M9 30L19 27L24 34L30 40L37 45L34 55L28 48L16 36Z","gold",Pe)+Br("M13 30L18 30L21 34M31 43L34 46","#fffbd2",2.3)+$("M17 40L18 33L26 31L33 38L31 46L24 47Z","gold","#41243e",2.3)+$("M20 39L25 34L30 39L25 44Z","tide","#304878",1.7)+Mt(43,13,7.5),mark:on(32,32,24,"ruby",Pe)+on(32,32,18,"metal","#93223e",1.7)+on(32,32,12,"ruby","#5b2241",2)+on(32,32,5,"flash")+Br("M20 15Q25 11 34 11M45 48L48 45","#ffecc5",2.5)+[0,90,180,270].map(n=>'<g transform="rotate('+n+' 32 32)">'+$("M27 4L37 4L35 14L32 21L29 14Z","gold",Pe,2.8)+$("M29 6L32 6V16Z","#fff")+"</g>").join(""),fire:$("M29 3C30 16 7 23 8 40C8 53 20 61 32 61C48 61 59 48 56 34Q55 27 50 22Q50 32 44 34C50 18 38 8 29 3Z","flame",Pe)+$("M32 8C32 19 13 26 12 42C11 30 31 19 29 8Z","#fff399")+$("M33 20C36 30 15 34 18 47C20 57 32 61 41 55Q51 49 50 39Q45 45 39 44C43 32 38 25 33 20Z","heat")+$("M32 37C30 43 24 44 26 51C29 58 40 54 38 48Q36 43 32 37Z","#fffde1")+$("M12 11Q9 14 10 21Q18 17 17 8Z","heat",Pe,2.4),water:$("M32 3C24 17 8 26 9 40C9 53 19 61 32 61C46 61 57 52 55 37C54 26 40 15 32 3Z","tide",Pe)+$("M32 8C28 17 12 28 13 40C16 33 29 26 32 8Z","#e7fffe")+$("M14 44C22 52 32 50 40 44Q47 39 51 29C55 44 47 56 32 57Q18 56 14 44Z","foam")+$("M18 48C29 56 41 49 49 42Q44 54 32 54Q24 54 18 48Z","#fff")+Br("M23 28Q19 32 19 36","#fff",5.6)+on(26,22,2.2,"#fff")+Mt(43,39,6),nature:$("M6 59L10 45C1 14 28 11 57 5Q57 63 18 52L11 61Z","sprout",Pe)+$("M16 45Q37 25 52 13Q42 60 16 45Z","fern")+$("M13 38C16 17 37 19 52 9Q11 15 13 38Z","#fff6a9")+$("M8 58Q16 33 48 15Q23 36 12 58Z","#fff1a2","#194e44",1.8)+$("M19 37Q18 30 23 25L23 34ZM25 40Q33 38 39 33Q37 40 25 40Z","#fff698")+Mt(41,14,6.4),electric:$("M35 4H56L39 24H57L14 61L24 38H6Z","gold",Pe,3.8)+$("M36 7H49L29 29H46L20 53L28 35H12Z","flash")+$("M36 7H49L40 10L12 35Z","#fff")+$("M31 30L46 28L22 50Z","#ffffae")+$("M14 11L21 10L17 18L10 21Z","heat",Pe,2)+$("M44 48L53 43L51 52L41 56Z","heat",Pe,2),smoke:$("M12 48C-1 39 3 24 16 23C17 9 34 3 44 14Q56 12 57 24Q65 35 54 44Q59 58 44 58Q28 57 10 59Q19 56 20 50Z","ash",Pe)+$("M9 40Q10 29 20 29C33 30 25 44 20 38C22 45 34 41 32 33C29 20 9 21 9 40Z","#fff")+$("M21 22C23 10 38 10 41 18C46 18 52 18 52 26Q47 19 39 23Q35 13 21 22Z","#fffaf1")+$("M52 39C49 48 39 47 35 42Q31 50 22 49Q26 55 15 57C24 54 33 54 42 55Q55 56 52 45L55 42Z","#68669f")+$("M54 32C56 40 46 47 39 42C29 37 36 23 45 27Q51 30 47 35Q46 30 42 32Q38 37 45 39Q51 39 54 32Z","#fff")+$("M26 51Q39 53 45 48Q45 53 26 51Z","#d1dbff"),dark:$("M36 5Q10 6 6 30C3 48 21 62 37 59Q54 56 60 39C35 51 17 22 36 5Z","shade",Pe)+$("M28 9C13 12 5 32 13 43Q9 28 22 20Q24 13 28 9Z","#c1ecff")+$("M26 13C13 36 41 57 56 43C37 49 19 31 26 13Z","soul")+$("M43 5Q44 19 57 21Q44 22 43 35Q41 22 30 21Q41 19 43 5Z","soul",Pe,2.6)+Mt(43,20,7.5)+Mt(54,31,4)+Mt(22,46,5.8),ember:Mi($("M31 32C24 19 13 24 4 5Q2 20 12 29L4 25Q7 37 18 40L11 41Q18 51 29 47L36 37Z","flame",Pe,3)+$("M7 13Q11 28 26 32L13 24Q16 29 28 38Q17 37 11 32Q18 42 32 42Q27 25 22 24Q13 21 7 13Z","heat"))+$("M26 38Q21 30 29 21L24 13L34 18Q41 16 43 23L37 24C31 32 47 38 33 60C33 53 24 55 22 47Z","flame",Pe,2.8)+$("M30 26Q29 35 38 39L33 54L25 43Q30 43 30 26Z","heat")+$("M32 19L37 21L35 23Z",Pe)+Mt(32,42,7),brook:$("M32 7C18 24 6 28 6 41C6 53 18 60 32 60C45 60 58 55 58 42C58 29 45 25 32 7Z","tide",Pe)+Mi($("M31 55Q9 56 5 41Q15 48 17 42Q7 37 4 24Q13 29 22 25L34 38Z","tide",Pe,2.5)+$("M7 28Q13 33 21 29L25 44Q11 40 7 28Z","foam")+$("M11 47Q22 51 29 46L30 53Q17 54 11 47Z","#caffff"))+$("M25 11H39V22H49V35H39V46H25V35H15V22H25Z","foam","#124680",3)+$("M28 14H36V25H46V30H18V25H28Z","#fff")+Mt(20,14,6,"#e8fff8"),fern:$("M6 15L32 4L58 15Q56 47 32 61Q8 47 6 15Z","gold",Pe,3.8)+$("M12 18L32 10L52 18Q48 44 32 54Q16 44 12 18Z","fern","#503736",2.8)+$("M32 12L50 20Q45 42 32 53Z","#116959")+$("M32 47Q22 39 19 39L15 25Q25 26 28 35Q20 24 32 14Q44 24 36 35Q39 26 49 25L45 39Q42 39 32 47Z","sprout","#154f42",2.5)+$("M32 15Q30 26 32 43Q22 25 32 15Z","#fffcc2")+Mi($("M16 27Q19 36 30 40Q25 32 16 27Z","#cfff69"))+Br("M9 16L30 7M55 16L53 27","#fff7d0",2.4)+Mt(16,14,6),voltclaw:$("M14 37C2 39 0 19 13 18C13 0 35 0 41 12Q56 9 56 24Q64 34 53 40L18 40Z","shade",Pe)+$("M7 27Q7 19 17 21C14 10 33 2 39 16Q22 11 23 26Q14 27 12 35Z","metal")+$("M25 11L46 8L35 25L59 18L45 32L55 36L41 55L42 42L34 42L18 61L23 42L5 50L15 30L21 34L17 39L27 34L17 31Z","gold",Pe,3)+$("M29 14L40 12L30 29L47 24L27 43L25 38L33 32L22 29Z","flash")+$("M29 15L35 14L27 29L22 29Z","#fff")+Mt(33,31,8),ashdrift:$("M3 31C18 6 46 6 61 31Q31 63 3 31Z","ash",Pe)+on(32,29,15,"shade",Pe,2.5)+on(32,29,8,"#2c2043")+$("M8 28Q28 14 54 25Q28 5 8 28Z","#fff3cf")+Mt(27,23,6.5)+$("M5 53Q8 46 20 45L7 40Q20 40 26 35Q32 30 38 33Q56 33 59 19C64 43 45 37 42 44L56 44Q52 49 43 50Q39 58 26 55Q13 51 5 53Z","ash",Pe,3)+$("M16 41Q28 41 34 36Q43 38 53 33Q50 39 36 40Q27 44 16 41Z","#fff")+$("M16 48Q37 50 46 45Q39 53 16 48Z","#f7eefe"),cinderwing:$("M4 42Q4 22 38 7L31 20L60 4L51 31L46 26L41 44Q36 61 19 60C9 59 3 52 4 42Z","flame",Pe)+$("M9 36L29 17L24 30L55 11L35 40L13 52Z","heat")+$("M12 31L25 28L36 35L34 48L24 56L12 53L7 42Z","shade","#712136",2.5)+$("M9 43L13 33L24 30L19 39Z","ruby")+$("M24 31L33 36L28 43L21 39Z","#ffc255")+$("M8 43L18 40L23 53L13 52Z","#6d2745")+Br("M9 43L19 39L23 30M19 39L27 44L24 54M27 44L34 41","#ff9734",2.3)+$("M45 49L60 31L53 52L43 57Z","flame",Pe,2.6)+$("M7 17L22 6L10 24L5 24Z","heat",Pe,2.5)+Mt(26,30,6),duskfire:$("M15 50C4 42 3 28 11 16Q12 25 19 28Q14 13 36 3Q31 9 40 18Q47 25 43 34Q51 29 51 16C66 37 52 55 40 56Z","ruby",Pe,3.6)+$("M17 45Q9 38 11 26Q15 34 26 36Q16 23 31 12C26 24 43 26 38 40Q48 38 54 28Q55 41 44 49Z","heat")+$("M17 43L32 20L47 43L43 53L32 61L20 54Z","shade",Pe,2.8)+$("M32 23L32 45L18 43Z","prism")+$("M32 23L46 43L32 46Z","#3e214f")+$("M20 45L32 46L33 58Z","#5e3479")+$("M32 23L31 42L27 43Z","#ffbac3")+Mt(28,32,6),nightveil:$("M8 15L32 6L56 15Q56 46 32 60Q8 46 8 15Z","soul",Pe,3.5)+$("M14 18L32 12L50 18Q48 43 32 54Q16 43 14 18Z","night","#274579",2.5)+$("M32 14L49 19Q46 41 32 52Z","#251e4e")+$("M30 45C21 42 14 36 21 24Q21 31 26 32Q24 21 36 16Q33 21 39 26Q44 33 39 38Q44 38 44 30Q48 42 30 45Z","soul")+$("M32 23Q32 27 29 32Q27 37 33 41Q38 34 32 23Z","#fff")+Mi($("M17 49C6 44 2 35 4 26L14 33L10 35Q12 42 17 49Z","soul",Pe,2.5))+Mt(15,17,6),wraith:$("M41 6C18 2 3 18 4 35Q8 62 40 58C53 55 61 41 59 30Q43 47 30 32Q20 18 41 6Z","night",Pe)+$("M31 8C10 14 19 34 27 36C6 32 9 13 31 8Z","soul")+$("M54 9Q56 15 62 16Q56 17 54 26Q52 17 46 16Q53 14 54 9Z","prism",Pe,2)+$("M35 13Q37 23 54 27C58 36 50 49 40 50L34 57L28 50Q11 46 14 26Q28 26 35 13Z","shade",Pe,2.8)+$("M35 17Q30 29 18 30Q30 29 34 40Q38 29 51 28Q38 26 35 17Z","prism")+$("M17 30Q25 31 32 38L30 42Q21 43 17 30ZM51 30Q40 31 36 38L38 42Q46 43 51 30Z","soul",Pe,1.8)+Mt(35,26,6),nightbolt:Mi($("M28 20Q14 18 4 9C6 31 12 36 19 36L9 37Q12 45 24 48L36 35Z","night",Pe)+$("M7 15Q13 25 29 25L30 34Q16 31 7 15Z","prism")+$("M10 25Q20 34 29 34L28 40Q14 34 10 25Z","#a387ff"))+$("M32 5L49 4L36 25L47 23L20 61L26 37L17 39Z","flash",Pe,3.4)+$("M33 7L44 6L27 29L21 35Z","#fff")+$("M27 48L32 34L41 28Z","#fffabd")+Mt(33,21,6),umbra:$("M32 2L40 13L53 10L51 25L62 32L51 40L53 53L40 51L32 62L24 51L11 53L13 40L2 32L13 25L11 10L24 13Z","flash",Pe,3)+on(32,32,21,"gold","#ae4c2e",1.5)+on(32,32,18.5,"prism","#fff3ad",2.3)+on(34,30,16,"#2a154b")+$("M18 31Q24 10 43 18Q31 12 24 19Q19 22 18 31Z","#f3c4ff")+$("M15 34Q23 56 46 47Q22 62 15 34Z","#fff3b2")+$("M32 21L38 31L32 42L26 31Z","prism","#fdf3b4",1.8)+$("M32 23L32 33L27 31Z","#fff9df")+Mt(18,46,8)+Mt(45,16,5),"sig-ember":$("M20 38Q18 25 5 11Q17 11 24 21L22 4L38 3L36 22Q44 12 59 10Q46 24 44 38Z","flame",Pe)+$("M27 33Q23 24 16 18L30 26L28 7L34 6L32 27L48 18Q39 27 38 35Z","heat")+$("M20 31Q32 27 44 31Q47 44 61 55Q34 64 3 55Q15 45 20 31Z","shade",Pe)+$("M21 35L9 54L22 46L18 55L32 42L37 56L56 54L42 34Z","#612449")+$("M20 31Q33 27 44 31L49 44L38 38L32 57L26 37L15 44Z","flame","#7f1a39",2)+$("M20 32Q31 28 44 32L35 35L32 47L29 35Z","#fff899")+Mi(on(8,28,3.8,"heat",Pe,2)),"sig-brook":$("M15 43C-2 43 0 19 15 20C21 0 47 4 49 20C63 21 65 43 49 43Z","tide",Pe)+$("M8 32Q7 22 19 23Q24 5 41 14Q26 13 23 27Q11 25 8 32Z","#fff")+[14,32,50].map(n=>'<g transform="translate('+n+" "+(n===32?3:0)+')">'+$("M0 42Q-11 54 0 57Q11 55 0 42Z","foam",Pe,2.6)+"</g>").join("")+$("M25 5H39V16H50V30H39V41H25V30H14V16H25Z","fern","#073c52",3.4)+$("M28 8H36V19H47V25H36V37H28V25H17V19H28Z","#eefff6"),"sig-fern":$("M32 4L45 17L61 9L55 28L61 29L49 42L54 45L32 61L10 45L15 42L3 29L9 28L3 9L19 17Z","sprout",Pe)+Mi($("M7 14L21 20L22 30L12 27ZM8 31L22 30L24 42L17 40Z","#fffbbe"))+$("M13 24L32 12L51 24Q48 48 32 58Q16 48 13 24Z","fern","#123341",3)+$("M32 15L48 25Q46 44 32 54Z","#17574f")+$("M32 12L44 40L32 35L20 40Z","gold","#15403f",2.6)+$("M32 15V31L23 36Z","#fffbd3")+Mt(32,44,5),"sig-voltclaw":on(32,32,22,"night",Pe)+Mi($("M20 5L3 36L13 34L9 54L25 25L15 28Z","gold",Pe,3)+$("M17 14L7 33L14 32L19 29L11 31Z","#fffdeb"))+$("M32 11L38 25L53 26L41 36L45 51L32 43L19 51L23 36L11 26L26 25Z","flash",Pe,3)+$("M32 15L35 29L47 28L32 34L18 28L28 28Z","#ffffd2")+Mt(32,32,7)+on(32,56,3.6,"flash",Pe,2),"sig-ashdrift":$("M9 39C0 30 4 17 16 17C17 2 40 0 45 11C58 8 66 26 55 35Q65 47 50 49L13 49Q-2 47 9 39Z","ash",Pe)+$("M7 30Q8 18 20 21Q21 5 39 10Q23 10 24 25Q12 21 7 30Z","#fff")+$("M20 44C2 34 14 13 32 13C53 13 60 37 44 44V53Q44 56 40 56H36V60H28V56H24Q20 56 20 53Z","sprout",Pe)+Mi($("M17 29L29 33Q29 42 22 41Q15 41 17 29Z","#332151"))+$("M32 37L36 45H28Z","#332151")+Br("M27 51V56M37 51V56",Pe,2.8)+$("M18 26Q22 15 40 18Q25 19 18 26Z","#ffffce"),"sig-cinderwing":$("M3 37Q6 12 42 3L24 18L30 18Z","flame",Pe)+$("M26 61Q52 60 61 22L45 40L46 34Z","flame",Pe)+$("M5 59Q9 29 34 16L31 25L59 5Q48 46 5 59Z","flame",Pe,3.5)+$("M8 55L26 32L25 38L54 13Q34 46 8 55Z","heat")+$("M7 29Q14 15 32 9L18 21L21 21ZM34 57Q49 51 55 33L43 48L43 43Z","#fff581")+Mt(34,32,8),"sig-duskfire":$("M32 3L40 19L56 9L50 25L62 29L49 37L56 55L39 48L32 61L24 48L7 55L14 38L2 30L15 25L8 9L24 19Z","ruby",Pe,3)+$("M32 10L37 26L50 16L44 29L55 31L42 35L50 48L35 41L32 56L28 41L14 49L22 35L9 31L21 28L14 16L28 25Z","heat")+$("M32 17L47 32L32 49L17 32Z","night","#761637",3)+$("M32 19L31 34L19 32ZM44 32L34 35L32 46Z","prism")+$("M32 15L36 28L49 32L35 35L32 49L29 35L15 32L28 29Z","#fff5a2")+Mt(32,32,9),"sig-nightveil":$("M4 48Q19 45 22 34L6 35L20 24L11 13L34 17L47 5L46 20L51 27L61 28L58 42L51 46L40 42L25 57L27 48Z","night",Pe)+$("M23 30L35 21L44 12L41 24L29 33L34 34L12 47L26 34Z","soul")+$("M32 46L39 27L44 21L50 30L58 30L56 40L50 43L40 38Z","#231744")+$("M31 27L47 29Q46 43 31 27Z","#84fff7")+$("M56 32L51 33L55 36Z","#a1fff9")+$("M4 17L23 6L35 10L20 12ZM8 59L28 45L22 55Z","soul",Pe,2.5)+Mt(42,31,5),"sig-wraith":[0,60,120,180,240,300].map(n=>'<g transform="rotate('+n+' 32 32)">'+$("M32 3L38 11L36 15L42 12L42 18L36 23L36 33H28V23L22 18L22 12L28 15L26 11Z","soul",Pe,2.7)+$("M32 5L32 27L29 21L25 16L32 19L29 11Z","#f6ffff")+"</g>").join("")+$("M32 18L44 25V39L32 46L20 39V25Z","tide","#1e3d72",3)+$("M32 20L36 29L43 32L36 35L32 44L28 35L21 32L28 29Z","#fff"),"sig-nightbolt":$("M4 15L39 14L29 24L58 24L23 50L29 41L6 48L15 32L3 33L13 26Z","night",Pe)+$("M7 18L33 17L18 23ZM8 31L22 26L18 32ZM10 44L27 34L25 39Z","#ce98ff")+$("M24 6L61 30L20 58L31 39L10 41L29 24L41 27Z","flash",Pe,3.5)+$("M30 12L57 30L43 34L20 37L31 27L48 32Z","#fffbde")+$("M46 35L27 51L36 37Z","#ff9421")+Mt(50,31,7),"sig-umbra":Mi($("M29 55Q6 51 4 24L13 32Q11 15 24 4Q20 24 31 28Z","prism",Pe)+$("M8 31L18 39Q10 21 21 11Q16 32 28 39L28 52Z","#6037ae"))+$("M32 29C14 5 1 31 32 52C63 31 50 5 32 29Z","ruby",Pe,3)+$("M17 30Q18 19 28 26Q20 24 17 30Z","#fff0ce")+$("M17 8L27 12L32 3L37 12L47 8L42 19H22Z","gold",Pe,2.7)+$("M21 49L32 55L43 49L32 61Z","gold",Pe,2.6)+Mt(32,33,8,"#fff6d6")},jf='<svg aria-hidden="true" focusable="false" width="0" height="0" style="position:absolute;width:0;height:0;pointer-events:none"><defs>'+Object.entries(cu).map($1).join("")+Object.entries(Jf).map(([n,e])=>'<g id="a5-icon-'+n+'" stroke-linecap="round" stroke-linejoin="round">'+e+"</g>").join("")+"</defs></svg>"});var Ra=We(()=>{_i()});function ed(n,e){if(n.physical)return 1;let t=Ie[e.id].elements,i=n.element,r=t.some(o=>La[i]?.includes(o)),s=t.some(o=>o===i||La[o]?.includes(i));return r===s?1:r?uu:hu}function Or(n,e){if(!n?.hp)return!1;if(!e)return!0;let t=Ie[n.id].elements;return(!e.only||t.some(i=>e.only.includes(i)))&&!t.some(i=>e.except?.includes(i))}function Pa(n,e,t){if(!t)return[];let i=n.map((r,s)=>s).filter(r=>r!==e&&Or(n[r],t.filter));return t.mode==="weakest"?i.sort((r,s)=>n[r].hp-n[s].hp).slice(0,1):i}var uu,hu,La,fu=We(()=>{Ra();uu=1.45,hu=.76,La=Object.freeze({Fire:["Nature"],Nature:["Electric"],Electric:["Water","Dark"],Water:["Fire"],Dark:["Smoke"],Smoke:["Nature"]})});var J1,du,td=We(()=>{J1={ember:{name:"Inferno",badge:"Inferno",element:"Fire",power:.94,ignite:7,kindle:18,hint:"Burning? +18 base",desc:"Add 18 base damage if already burning. Burn for 7 HP twice."},brook:{name:"Healing Rain",badge:"Rain",element:"Water",ally:!0,heal:26,splashHeal:6,veil:45,hint:"Heal team \xB7 45% Veil",desc:"Heal one ally for 26 and the others for 6. Give the target 45% Veil. Cleanse all burns, poison, Haze and Freeze. Your healing passive also triggers."},fern:{name:"Thorn Armor",badge:"Thorns",element:"Nature",ally:!0,ward:65,thorns:22,hint:"Block 65% \xB7 Return 22",desc:"Guard one ally against 65% of the next direct hit. Return 22 HP of damage to the attacker when hit."},voltclaw:{name:"Storm Cage",badge:"Stun",element:"Electric",power:.65,interrupt:!0,hint:"Stop the next attack",desc:"Stun the announced attacker to cancel its move. Against another rival, drain one focus instead."},ashdrift:{name:"Venom Cloud",badge:"Venom",element:"Smoke",power:.74,poison:9,hint:"Poison \xB7 9 HP \xD7 3",desc:"Poison a rival for 9 HP after each of its team\u2019s next three actions. Poison stacks with Burn."},cinderwing:{name:"Ember Slash",badge:"Slash",element:"Fire",power:.84,spread:{mode:"all",scale:.31},hint:"Cleave \xB7 Burn all hits",desc:"Cleave the whole enemy team. Each side hit uses 31% of attack. Each hit leaves a burn."},duskfire:{name:"Detonate",badge:"Burst",element:"Fire",power:1.03,detonate:18,hint:"Spend Burn or Poison",desc:"Consume all remaining Burn and Poison on one target. Add 18 plus their remaining damage to the base hit."},nightveil:{name:"Shadow Step",badge:"Step",element:"Dark",power:1.18,pierce:!0,hint:"Pierce all shields",desc:"Slip past Ward, Veil and Thorns. Strip all three before striking. Dodge can still evade it."},wraith:{name:"Frostbite",badge:"Frost",element:"Smoke",power:.91,freeze:!0,hint:"Next hit +40%",desc:"Freeze a rival. The next direct hit breaks the ice and deals 40% more damage, even from another dragon."},nightbolt:{name:"Storm Reap",badge:"Reap",element:"Electric",power:1.09,harvest:!0,hint:"KO \xB7 +1 team focus",desc:"A knockout gives each survivor on your team one focus. Your finisher passive applies below half HP."},umbra:{name:"Soul Tide",badge:"Drain",element:"Dark",power:.81,spread:{mode:"all",scale:.25},leech:7,hint:"Drain up to 7 per hit",desc:"Strike all rivals and drain up to 7 HP per foe hit. Each side hit uses 25% of attack."}},du=Object.freeze(Object.fromEntries(Object.entries(J1).map(([n,e])=>(e.spread&&Object.freeze(e.spread),[n,Object.freeze({...e,cost:1,cooldown:2})]))))});var Da={};A1(Da,{allMoves:()=>ld,arenas:()=>mu,combos:()=>ka,criticalMultiplier:()=>od,ids:()=>wi,intent:()=>_u,legal:()=>ud,moves:()=>ad,preview:()=>hd,profile:()=>_o,resolve:()=>Mu,start:()=>eg,statuses:()=>yu,targetSide:()=>xu});function _o(n){if(!wi.includes(n))throw new RangeError("Unknown arena species");return Ia[n]}function id(n){let{hp:e,attack:t}=_o(n);return{id:n,hp:e,max:e,attack:t,focus:1,mark:null,markBy:null,burn:0,ticks:0,haze:!1,ward:0,veil:0,dodge:!1,struck:!1,hit:!1,faded:!1,cooldown:0,freeze:!1,poison:0,poisonTicks:0,thorns:0}}function eg(n=["ember","brook","voltclaw"],e=0,t=mu[e]?.foes){if(!Number.isInteger(e)||!mu[e])throw new RangeError("Unknown arena");if(!Array.isArray(n)||n.length!==3||new Set(n).size!==3||![...n].every(i=>wi.includes(i)))throw new RangeError("Pick three different arena species");if(!Array.isArray(t)||t.length!==3||new Set(t).size!==3||![...t].every(i=>wi.includes(i)))throw new RangeError("Pick three different rivals");return{teams:[n.map(id),t.map(id)],arena:e,turn:0,winner:null}}function yu(n){if(!n.hp)return[];let e=[],t=(i,r)=>e.push({name:i,desc:r});return n.mark&&t(n.mark+" mark","The next spell gains 20% damage or triggers a combo."),n.freeze&&t("Freeze","The next direct hit breaks the ice for 40% more damage."),n.poisonTicks&&t("Poison","Lose "+n.poison+" HP after each action by your team. "+n.poisonTicks+" left."),n.thorns&&t("Thorns","Return "+n.thorns+" damage on the next direct hit."),n.ticks&&t("Burn","Lose "+n.burn+" HP after each action by your team. "+n.ticks+" left."),n.dodge&&t("Dodge","Avoid the next direct hit and its effects."),n.haze&&t("Haze","Next attack deals half damage."),n.ward&&t("Ward","Block "+n.ward+"% of the next hit."),n.veil&&t("Veil","Block "+n.veil+"% of the next spell."),e}function xu(n,e,t,i=0){return Ia[n.teams[i][e].id].moves[t].ally?i:1-i}function bu(n,e,t){let i=n?.teams?.[t]?.[e?.actor];if(n?.winner!==null||!Number.isInteger(e?.actor)||!Number.isInteger(e.target)||!ld.includes(e.move)||!i?.hp)return!1;let r=Ia[i.id].moves[e.move],s=xu(n,e.actor,e.move,t);return(e.targetSide===void 0||e.targetSide===s)&&Or(n.teams[s][e.target],r.filter)&&i.focus>=r.cost&&(!r.cooldown||!i.cooldown)}function ud(n,e){return!!bu(n,e,0)}function sd(n){let e=n.teams.map(t=>t.some(i=>i.hp));return!e[0]||!e[1]?e[0]?0:e[1]?1:2:null}function _u(n){let e=sg(n);if(!e)return null;let t=n.teams[1][e.actor],i=t.id==="wraith"&&e.move==="skill"&&!t.mark&&!t.dodge;return n.arena>0&&n.turn%5===2&&!i&&!t.cooldown&&t.focus&&e.move!=="ultimate"&&!du[t.id].ally?{...e,move:"signature"}:e}function sg(n){if(!n||n.winner!==null)return null;let[e,t]=n.teams,i=n.turn,r=Wn(t),s=Wn(e);if(!r.length||!s.length)return null;if(n.arena===0){let c=r[i%r.length],h=s[(i+1)%s.length],d=t[c],p=d.focus>=3?"ultimate":d.focus&&i%2?"skill":"attack";return{actor:c,target:h,move:p}}if(n.arena===1){let c=r[Math.floor(i/2)%r.length],h=s[Math.floor(i/2)%s.length],d=t[c];return{actor:c,target:h,move:i%6===2?"attack":d.focus>=3?"ultimate":d.focus&&e[h].mark?"skill":"mark"}}let o=s.sort((c,h)=>+!!e[h].mark-+!!e[c].mark||e[c].hp-e[h].hp)[0],a=r.find(c=>t[c].focus===3);if(a!==void 0)return{actor:a,target:o,move:"ultimate"};let u=r.find(c=>t[c].id==="nightbolt");if(u!==void 0&&e[o].hp<=t[u].attack*1.24)return{actor:u,target:o,move:"attack"};if(t[r[0]].id==="wraith"&&t[r[0]].focus)return{actor:r[0],target:o,move:"skill"};let l=r.find(c=>t[c].focus&&e[o].mark);return l!==void 0?{actor:l,target:o,move:"skill"}:{actor:r[i%r.length],target:o,move:"mark"}}function Mu(n,e,t){return bu(n,t,e)?vu(n,e,t,e===0?_u(n):null):null}function vu(n,e,{actor:t,target:i,move:r},s=null){let o=tg(n),a=o.teams[e],u=o.teams[1-e],l=a[t],c=l.id,h=Ia[c].moves[r],d=ig(r),p=r==="ultimate",g=r==="signature",y=[],m={side:e,actor:t,target:i,move:r,element:h.element,targetSide:h.ally?e:1-e,after:o,events:y},f=(B,F,W,G=0)=>y.push({side:B,index:F,delta:G,label:W}),T=()=>f(e,t,Ie[c].passive),_=(B,F,W)=>{let G=a[B];if(!G?.hp)return 0;let U=Math.min(F,gu(G));return U?(G.hp+=U,f(e,B,W,U),U):0},v=(B,F,W,G,U)=>{let re=o.teams[B][F];if(!re.hp)return 0;let me=Math.min(re.hp,Math.max(1,Math.round(W)));return re.hp-=me,f(B,F,G,-me),U!==void 0&&(y[y.length-1].factor=U),me},x=B=>{u[B]?.hp&&!u[B].haze&&(u[B].haze=!0,f(1-e,B,"Haze"))},w=(B,F,W)=>{for(let G of Wn(a))a[G][B]<F&&(a[G][B]=F,a[G][B+"By"]=c,f(e,G,W))},S=B=>{for(let F of B)F.cooldown&&F.cooldown--},E=B=>{for(let F of Wn(o.teams[B])){let W=o.teams[B][F];for(let[G,U,re]of[["ticks","burn","Burn"],["poisonTicks","poison","Poison"]])!W.hp||!W[G]||(v(B,F,W[U],re),y.at(-1).upkeep=!0,y.at(-1).source=W[U+"By"],--W[G]||(W[U]=0))}};if(S(a),l.cooldown=h.cooldown||l.cooldown,l.focus=Math.min(3,l.focus+(r==="attack"?1:r==="mark"?2:-h.cost)),h.ally){let B=a[i];if(h.ward&&(B.ward<h.ward&&(B.wardBy=c),B.ward=Math.max(B.ward,h.ward),B.thornsBy=c,B.thorns=h.thorns,f(e,i,"Thorns")),h.heal){for(let F of Wn(a)){let W=a[F];(W.ticks||W.poisonTicks||W.freeze||W.haze)&&(W.ticks=W.burn=W.poison=W.poisonTicks=0,W.haze=W.freeze=!1,f(e,F,"Cleanse")),_(F,F===i?h.heal:h.splashHeal,h.name)}B.veil<h.veil&&(B.veilBy=c),B.veil=Math.max(B.veil,h.veil),f(e,i,"Veil"),_(rd(a),14,Ie[c].passive)}return E(e),o.winner=sd(o),m}let b=l.haze;b&&(l.haze=!1,f(e,t,"Haze"));let M=0,A=0,C;function P(B,F,W,G=!1){let U=u[B];if(!U?.hp)return 0;let re=pe=>f(1-e,B,pe);if(U.dodge)return U.dodge=!1,re("Dodge"),0;let me=G&&d&&U.mark,J=U.ticks>0,ne=F;G&&h.kindle&&U.ticks&&(ne+=h.kindle,re("Kindle")),G&&h.detonate&&(U.ticks||U.poisonTicks)&&(ne+=h.detonate+U.burn*U.ticks+U.poison*U.poisonTicks,U.ticks=U.burn=U.poisonTicks=U.poison=0,re("Detonate")),U.freeze&&(U.freeze=!1,ne*=1.4,re("Shatter")),b&&(ne*=.5),c==="ember"&&l.hp*2<=l.max&&(ne*=1.22,T()),c==="voltclaw"&&!l.struck&&(ne*=1.12,T()),c==="nightbolt"&&pu(U)&&(ne*=1.24,T()),c==="duskfire"&&d&&J&&(ne*=1.18,T()),c==="umbra"&&me&&(ne*=1.25,T()),l.struck=!0,me&&(m.combo=j1.get(cd(me,h.element))||"Mark burst",ne*=m.combo==="Steam Burst"?1.5:1.2,U.markBy!==c&&a.some(pe=>pe.id===U.markBy)&&m.combo!=="Mark burst"&&(ne*=od,m.critical=!0,m.setupBy=U.markBy),U.mark=U.markBy=null);let q=1;U.id==="fern"&&(q*=.82,re(Ie.fern.passive)),U.id==="ashdrift"&&!U.hit&&(q*=.9,re(Ie.ashdrift.passive)),U.id==="nightveil"&&d&&(q*=.9,re(Ie.nightveil.passive)),U.id==="wraith"&&pu(U)&&!U.faded&&(q*=.6,U.faded=!0,re(Ie.wraith.passive)),U.hit=!0,h.pierce&&(U.ward||U.veil||U.thorns)&&(U.ward=U.veil=U.thorns=0,re("Pierce")),U.thorns&&(C=U.thornsBy,M+=U.thorns,U.thorns=0);let V=ed(h,U),H=()=>Math.min(U.hp,Math.max(1,Math.round(ne*q*V))),he=(pe,qe)=>{let N=H();q*=1-U[pe]/100,U[pe]=0,re(qe),Object.assign(y.at(-1),{source:U[pe+"By"],saved:N-H()})};U.ward&&he("ward","Ward"),U.veil&&d&&he("veil","Veil");let K=v(1-e,B,ne*q*V,W,V);if(G&&m.critical&&(y.at(-1).critical=!0),h.leech&&(A+=Math.min(K,h.leech)),c==="umbra"&&me&&_(t,12,Ie.umbra.passive),!U.hp){if(G&&h.harvest)for(let pe of Wn(a))a[pe].focus>=3||(a[pe].focus++,f(e,pe,"+1 focus"));return c==="nightbolt"&&r==="skill"&&(l.focus++,f(e,t,"+1 focus")),K}if(r==="mark"&&(U.mark=h.element,U.markBy=c,re(h.element+" mark")),d){let pe=h.ignite||(c==="ember"?p?10:6:c==="cinderwing"?4:c==="duskfire"&&p?7:0);pe&&(U.burnBy=c,U.burn=pe,U.ticks=2,re(c==="cinderwing"?Ie[c].passive:"Burn")),c==="duskfire"&&!p&&!g&&U.ticks&&(U.ticks++,re("+1 burn")),G&&(c==="ashdrift"&&!g||c==="wraith"&&p)&&x(B),G&&h.poison&&(U.poisonBy=c,U.poison=h.poison,U.poisonTicks=3,re("Poison")),G&&h.freeze&&(U.freeze=!0,re("Freeze")),G&&h.interrupt&&(s?.actor===B?(m.interrupted="Stun",re("Stun")):U.focus&&(U.focus--,re("\u22121 focus")))}return K}let k=c==="nightbolt"&&p&&pu(u[i])?16:0,O=P(i,l.attack*h.power+k,"",!0),I=Wn(u).filter(B=>B!==i);if(d){if(c==="brook"){for(let G of Wn(a))a[G].ticks&&(a[G].burn=a[G].ticks=0,f(e,G,"Cleanse"));if(_(rd(a),14,Ie[c].passive),p)for(let G of Wn(a))_(G,12,h.name)}c==="fern"&&w("ward",p?55:30,"Ward"),c==="nightveil"&&!g&&w("veil",p?80:50,"Veil"),c==="wraith"&&!g&&!l.dodge&&(!l.mark||p)&&(l.dodge=!0,f(e,t,"Dodge")),c==="umbra"&&!g&&_(t,Math.min(O,p?18:10),"Drain");let B=h.spread,F=Pa(u,i,B),W=ng(u,i);for(let G of I){let U=F.includes(G);U&&B.status==="Haze"&&x(G);let re=m.combo==="Flashover"?8:m.combo==="Shock"&&G===W?16:0,me=re+(U&&B.scale?B.scale*l.attack:0);B?.filter&&!Or(u[G],B.filter)&&y.push({side:1-e,index:G,label:"Immune",blocked:B.status||"spread",delta:0}),me&&P(G,me,re?m.combo:B.mode==="weakest"?"Chain":"Splash")}if(m.combo==="Blackout"&&x(i),m.combo==="Bloom")for(let G of Wn(a))_(G,10,"Bloom");A&&_(t,A,"Drain")}return M&&v(e,t,M,"Reflect")&&(y.at(-1).source=C),E(e),m.interrupted&&(S(u),E(1-e)),o.winner=sd(o),m}function hd(n,e){if(!ud(n,e))return null;let t=_u(n),i=vu(n,0,e,t),r=[i];!i.interrupted&&bu(i.after,t,1)&&r.push(vu(i.after,1,t));let s=r.at(-1).after;return s.turn++,s.turn>=rg&&s.winner===null&&(s.winner=2),{after:s,beats:r}}var wi,od,ad,ld,mu,ka,cd,j1,K1,nd,Ia,tg,Wn,gu,ng,rd,pu,ig,rg,Fa=We(()=>{Ra();fu();td();wi=Object.freeze(["ember","brook","fern","voltclaw","ashdrift","cinderwing","duskfire","nightveil","wraith","nightbolt","umbra"]),od=1.25,ad=Object.freeze(["attack","mark","skill","ultimate"]),ld=Object.freeze([...ad.slice(0,3),"signature","ultimate"]),mu=[{name:"Sunlit Grove",foes:["fern","ashdrift","cinderwing"],hint:"Mark with Water, then cast Electric for a chain hit."},{name:"Phantom Falls",foes:["duskfire","nightveil","wraith"],hint:"Break mist with a free Strike. Use spells after the dodge."},{name:"Eclipse Peak",foes:["umbra","wraith","nightbolt"],hint:"Watch the next attacker. Knock them out to cancel their turn."}],ka=[{name:"Steam Burst",elements:["Fire","Water"],desc:"Deal 50% extra damage."},{name:"Flashover",elements:["Fire","Smoke"],desc:"Deal 20% more damage. Add 8 base damage to each other foe."},{name:"Shock",elements:["Water","Electric"],desc:"Deal 20% more damage. Chain 16 base damage to one other foe."},{name:"Blackout",elements:["Smoke","Dark"],desc:"Deal 20% more damage. Haze halves their next hit."},{name:"Bloom",elements:["Water","Nature"],desc:"Deal 20% more damage. Heal each ally by 10."}],cd=(n,e)=>[n,e].sort().join("/"),j1=new Map(ka.map(n=>[cd(...n.elements),n.name])),K1={ember:["Fire",1.18,"Burn for 6 HP twice.","Phoenix Flare","Fire",1.93,"Burn for 10 HP twice."],brook:["Water",1.16,"Wash burns off all allies.","Spring Surge","Water",1.6,"Heal each ally by 12. Clear all burns."],fern:["Nature",1.23,"Cut the next hit on each ally by 30%.","Wild Rampart","Nature",1.86,"Cut the next hit on each ally by 55%."],voltclaw:["Electric",1.12,"Chain 50% attack to one other foe.","Sky Breaker","Electric",1.58,"Chain 60% attack to both other foes."],ashdrift:["Smoke",1.13,"Haze halves the target\u2019s next hit.","Smoke Screen","Smoke",1.68,"Haze the target and all other rivals without Smoke."],cinderwing:["Smoke",1.08,"Hit one other foe for 40% attack.","Cinderstorm","Fire",1.5,"Hit both others for 50% attack."],duskfire:["Fire",1.36,"Extend an existing burn by one tick.","Obsidian Pyre","Dark",2.01,"Black fire burns for 7 HP twice."],nightveil:["Dark",1.18,"Cut the next spell on each ally by 50%.","Phantom Tide","Dark",1.78,"Cut the next spell on each ally by 80%."],wraith:["Smoke",1,"Dodge the next hit if Wraith is unmarked.","Moon Mirage","Dark",1.65,"Dodge even while marked. Haze the target."],nightbolt:["Dark",1.31,"Knock out a foe to refund 1 focus.","Thunder Hunt","Electric",1.97,"Deal 16 extra to a foe below half HP."],umbra:["Dark",1.19,"Drain up to 10 HP from the target.","Total Eclipse","Dark",1.55,"Drain up to 18 HP. Both others take 45% attack."]},nd={voltclaw:{skill:{mode:"weakest",scale:.5},ultimate:{mode:"all",scale:.6}},cinderwing:{skill:{mode:"weakest",scale:.4},ultimate:{mode:"all",scale:.5}},umbra:{ultimate:{mode:"all",scale:.45}},ashdrift:{ultimate:{mode:"all",status:"Haze",filter:{except:["Smoke"]}}}},Ia=Object.fromEntries(wi.map(n=>{let e=Ie[n],t=108/e.power,i=e.traitStat==="HP"?e.traitBonus:0,r=e.traitStat==="Attack"?e.traitBonus:0,s=67+Math.round(.57*(e.hp-i)*t)+i,o=16+Math.round(.5*(e.attack-r)*t)+r,[a,u,l,c,h,d,p]=K1[n],g={attack:{name:"Strike",desc:"Gain 1 focus. Physical hit.",cost:0,element:e.elements[0],power:1,physical:!0},mark:{name:"Mark",desc:"Gain 2 focus. Mark for the next spell to hit 20% harder or trigger a combo.",cost:0,element:e.elements[0],power:.65},skill:{name:n==="umbra"?"Dark Siphon":e.skill,element:a,power:u,desc:l,cost:1,spread:nd[n]?.skill},signature:du[n],ultimate:{name:c,desc:p,cost:3,element:h,power:d,spread:nd[n]?.ultimate}};return Object.values(g).forEach(Object.freeze),[n,Object.freeze({hp:s,attack:o,moves:Object.freeze(g)})]}));tg=n=>({...n,teams:n.teams.map(e=>e.map(t=>({...t})))});Wn=n=>[0,1,2].filter(e=>n[e].hp),gu=n=>n.max-n.hp,ng=(n,e)=>Wn(n).filter(t=>t!==e).sort((t,i)=>n[t].hp-n[i].hp)[0],rd=n=>Wn(n).sort((e,t)=>gu(n[t])-gu(n[e]))[0],pu=n=>n.hp*2<n.max,ig=n=>n==="skill"||n==="ultimate"||n==="signature",rg=30});function fd(n,e){return n.teams.map((t,i)=>t.map((r,s)=>{let o=e.events.filter(f=>!f.upkeep&&f.side===i&&f.index===s),a=o.find(f=>f.delta<0&&f.factor!==void 0),u=-o.reduce((f,T)=>f+Math.min(0,T.delta),0)||0,l=o.reduce((f,T)=>f+Math.max(0,T.delta),0),c=i!==e.side,h=e.targetSide===i&&e.target===s,d=o.find(f=>f.blocked)?.blocked,p=o.some(f=>f.label==="Dodge")&&c,g=(c?og:ag).find(f=>o.some(T=>T.label===f)),y=p?"Dodge":d?"No "+d:g||"";return{role:d&&!u&&!p?"blocked":c?h?"primary":u||y?"secondary":"none":h||l||y?"support":"none",main:h,critical:!!a?.critical,status:y,loss:u,gain:l,hp:r.hp-u+l,factor:a?.factor??null}}))}var og,ag,dd=We(()=>{Fa();og=["Stun","Poison","Freeze","Haze","Shatter","Pierce","Kindle","Detonate","\u22121 focus"],ag=["Thorns","Ward","Veil","Cleanse","Dodge","+1 focus","Reflect"]});function wu(n,e){return e?.31:n==="ultimate"?1.52:n==="attack"?.82:1.08}function pd(n,e,t,i){let r=wu(n.beat.move,i),s=n.p*r+e*t;if(!n.hit&&s>=.57*r)return n.hit=!0,n.p=i||n.soft?Math.min(1,s/r):.61,n.hold=i||n.soft?0:n.beat.critical?.096:n.ko?.082:n.beat.move==="ultimate"?.072:.032,!0;let o=i?0:Math.min(n.hold||0,e*t);return n.hold=i?0:Math.max(0,(n.hold||0)-o),n.p=Math.min(1,(s-o)/r),!1}var Su=We(()=>{});function gd(){let n,e,t,i,r=-1;function s(a){try{if(!a){let l=e;if(e=void 0,l&&n){let c=n;l.gain.setTargetAtTime(0,c.currentTime,.003),setTimeout(()=>{l.disconnect(),!e&&c.state==="running"&&c.suspend&&c.suspend().catch(()=>{})},22)}return}let u=window.AudioContext||window.webkitAudioContext;if(!u)return;if(!n||n.state==="closed"){n=new u,e=void 0,i=void 0,r=-1,t=n.createBuffer(1,Math.ceil(1.1*n.sampleRate),n.sampleRate);let l=t.getChannelData(0);for(let c=0;c<l.length;c++)l[c]=2*Math.random()-1}i||(i=n.createDynamicsCompressor(),i.threshold.value=-14,i.knee.value=9,i.ratio.value=7,i.attack.value=.002,i.release.value=.09,i.connect(n.destination)),e||(e=n.createGain(),e.gain.value=.54,e.connect(i)),n.state!=="running"&&n.resume().catch(()=>{})}catch{e=void 0}}function o(a,u="ember",l="attack",c=1,h=!1){if(!e||!n||n.state!=="running"||!t)return;let d=n,p=e,g=t,y=d.currentTime,[m,f,T]=md[u]??md.ember,_=a==="cast",v=l==="ultimate",x=l==="signature",w=_?.57*wu(l,h)/c:a==="tap"||a==="victory"||a==="defeat"?1:(h?.48:1)*(c===2?.62:1);function S(b,M,A,C,P,k=0,O=.006){let I=y+k*w,B=C*w,F=I+B,W=d.createGain();W.gain.setValueAtTime(0,I),W.gain.linearRampToValueAtTime(P,I+Math.min(B*.8,Math.max(.002,O*w))),W.gain.exponentialRampToValueAtTime(P*.002,F),W.connect(p);let G=U=>{U.setValueAtTime(M,I),U.exponentialRampToValueAtTime(A,I+B*.68)};if(b==="air"){let U=d.createBufferSource(),re=d.createBiquadFilter();re.type="bandpass",re.Q.value=.84,G(re.frequency),U.buffer=g,U.connect(re).connect(W),U.start(I,Math.random()*.1),U.stop(F)}else{let U=d.createOscillator();U.type=b,G(U.frequency),U.connect(W),U.start(I),U.stop(F)}}function E(b,M=0,A=.105,C=.36){S("sine",b*1.008,b,C,A,M),S("sine",b*2.015,b*2,C*.49,A*.26,M)}try{let A=function(C,P,k,O,I,B=0,F=.02){S(C,P,k,O*M,I,b+B*M,F*M)};switch(a){case"tap":if(y-r<.05)return;r=y,S("sine",590,860,.078,.115);return;case"combo":E(880,.055),E(1175,.126,.092,.36);return;case"ko":S("triangle",294,73,.33,.16,.065),S("air",870,170,.32,.38,.08),E(147,.195,.124,.31);return;case"victory":E(m,0,.142,.42),E(f,.115,.134,.4),E(T,.183,.136,.46),S("triangle",m*.5,m*.5,.59,.113,.29,.045),E(m,.3,.105,.55),E(m*1.5,.41,.117,.52),E(m*2,.55,.121,.62),S("air",1e3,3e3,.35,.106,.29,.105);return;case"defeat":[330,294,220,147].forEach((C,P)=>S("triangle",C,C*.99,.48,.115,.135*P,.027));return;case"dodge":S("air",660,3300,.21,.53,0,.055),S("sine",1020,368,.16,.077,.031,.018),S("air",2710,390,.26,.37,.082,.012);return;case"guard":if(u==="fern"&&x){for(let C of[0,1])S("triangle",m*2.5,m,.146,.19,.061*C),S("air",950,410,.113,.56,.061*C);E(m*2,.115,.143,.38)}else S("triangle",310,121,.13,.215),S("air",3360,800,.092,.441),E(730,.013,.126,.35),S("sine",1387,1380,.28,.056,.019);return;case"heal":S("air",510,1690,.36,.26,0,.056),[1,1.25,1.5,2].forEach((C,P)=>E(m*C,.057*P,.114,.41));return}if(_){if(l==="attack"){S("triangle",m*.78,m*.54,.37,.099,.02,.12),S("air",650,3280,.63,.55,.31,.26);return}if(l==="mark"){S("sine",m*.69,m*1.55,.83,.125,.03,.32),S("air",485,1850,.63,.31,.29,.18),E(f,.52,.08,.4);return}v?(S("triangle",m*.42,m,.88,.153,0,.56),S("air",280,2860,.91,.31,0,.67),E(m,0,.111,.51),E(f,.195,.1,.48),E(T,.34,.094,.47)):x&&(E(m,0,.114,.41),E(f,.15,.085,.33))}else{if(l==="mark"&&a!=="critical"){S("triangle",294,134,.129,.154),S("air",2110,640,.16,.29),E(m*1.5,.025,.137,.34);return}let C=v||a==="critical";if(S("sine",C?196:258,C?52:76,C?.36:.21,C?.306:.245,0,.004),S("triangle",440,108,.089,.12),S("air",2190,380,.155,.39),a==="critical"&&(S("air",3490,760,.094,.32,.036),E(988,.032,.092,.24),E(1480,.088,.061,.25)),l==="attack"||l==="mark"){S("sine",m*1.5,m*.92,.13,.092,.024);return}}let b=_?v?.41:x?.21:0:.018,M=_?.95-b:v?.52:x?.42:.35;switch(u){case"ember":A("air",_?430:2150,_?2160:240,1,.65,0,_?.56:.054),A("triangle",m,_?m*1.75:m*.48,.82,.113,.04,.14);for(let C of[0,.24,.37,.71])A("air",2700,890,.145,.31,C);x&&A("triangle",m*1.5,_?m*2:94,.94,.13,.06,.27);break;case"brook":A("air",480,2140,1,.31,0,.32);for(let C=0;C<3;C++)A("sine",m*(.58+C*.185),m*(1.56+C*.24),.38,.137,C*.26,.052);(x||v)&&A("sine",m*2,m*2,.49,.089,.51);break;case"fern":[1,1.5,2].forEach((C,P)=>{A("triangle",m*C*1.4,m*C,.45,.16,.25*P),A("air",880,300,.26,.52,.25*P)});break;case"voltclaw":case"nightbolt":{let C=u==="voltclaw",P=C?[0,.24,.52]:[0,.38];for(let k of P)A("triangle",m*(_?1.3:2),m*.42,.23,.14,k),A("air",3560,790,.18,.42,k);C||A("sine",m*.55,m*.21,1,.164,0,.13),(x||v)&&A("air",3900,540,.25,.43,.72);break}case"cinderwing":for(let C=0;C<3;C++)A("air",_?730:2350,_?3100:310,.47,.45,C*.26,_?.19:.04),A("triangle",m*(1+C*.18),m*.36,.35,.148,C*.26);break;case"duskfire":A("air",_?580:1510,_?1360:220,1,.56,0,_?.58:.055),A("sine",m*1.5,m*.54,.94,.148,.02,.15),A("triangle",_?84:170,_?245:58,.82,.179,.16,.17);break;case"ashdrift":if(A("air",_?470:1810,_?1530:390,1,.58,0,_?.54:.22),A("sine",m*1.5,m*.68,.93,.099,.04,.28),x)for(let C=0;C<4;C++)A("sine",m*(1+C*.13),m*(1.72+C*.26),.26,.118,C*.216);break;case"wraith":A("air",_?680:3600,_?2600:970,1,.38,0,_?.53:.088),x?[1,1.5,2,3].forEach((C,P)=>E(m*C,b+M*.165*P,.094,M*.5)):(A("sine",m*.99,m*1.51,.82,.1,0,.26),A("sine",m*1.01,m*1.49,.81,.094,.07,.24));break;case"nightveil":A("air",_?1800:3150,_?155:420,.91,.55,0,_?.36:.092),A("sine",_?m:m*3,m*.45,.85,.172),A("sine",m*1.014,m*1.5,.74,.085,.24,.23),x&&A("air",515,2700,.36,.34,.63,.16);break;case"umbra":A("air",_?1240:390,_?270:2210,.94,.48,0,.28);for(let C of[1,1.5,2])A("triangle",m*C*(_?2:.67),m*C*(_?1:2),.84,.096,.071*C,.22);v&&!_&&[4,3,2,1].forEach((C,P)=>E(C*m,P*.056,.092,.4));break}}catch{}}return{enable:s,play:o}}var md,vd=We(()=>{Su();md={ember:[294,440,587],brook:[440,494,659],fern:[196,294,247],voltclaw:[587,880,740],ashdrift:[330,294,440],cinderwing:[392,494,784],duskfire:[220,165,330],nightveil:[247,370,294],wraith:[370,659,494],nightbolt:[494,370,740],umbra:[147,294,220]}});function Qs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]).toLowerCase()}function tt(n,e,t){return Math.max(e,Math.min(t,n))}function bh(n,e){return(n%e+e)%e}function lg(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function cg(n,e,t){return n!==e?(t-n)/(e-n):0}function Eo(n,e,t){return(1-t)*n+t*e}function ug(n,e,t,i){return Eo(n,e,1-Math.exp(-t*i))}function hg(n,e=1){return e-Math.abs(bh(n,e*2)-e)}function fg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function dg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function pg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function mg(n,e){return n+Math.random()*(e-n)}function gg(n){return n*(.5-Math.random())}function vg(n){n!==void 0&&(yd=n);let e=yd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function yg(n){return n*Ao}function xg(n){return n*Ns}function bg(n){return(n&n-1)===0&&n!==0}function _g(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Mg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function wg(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),u=o(t/2),l=s((e+i)/2),c=o((e+i)/2),h=s((e-i)/2),d=o((e-i)/2),p=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*c,u*h,u*d,a*l);break;case"YZY":n.set(u*d,a*c,u*h,a*l);break;case"ZXZ":n.set(u*h,u*d,a*c,a*l);break;case"XZX":n.set(a*c,u*g,u*p,a*l);break;case"YXY":n.set(u*p,a*c,u*g,a*l);break;case"ZYZ":n.set(u*g,u*p,a*c,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Is(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function an(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function Mh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Po(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function wp(){let n=Po("canvas");return n.style.display="block",n}function Us(n){n in bd||(bd[n]=!0,console.warn(n))}function Sp(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Sg(){let n={enabled:!0,workingColorSpace:Zr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ht&&(r.r=Yi(r.r),r.g=Yi(r.g),r.b=Yi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ht&&(r.r=Ds(r.r),r.g=Ds(r.g),r.b=Ds(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===er?Ro:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Us("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Us("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Zr]:{primaries:e,whitePoint:i,transfer:Ro,toXYZ:_d,fromXYZ:Md,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:_d,fromXYZ:Md,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),n}function Yi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ds(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function Eu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?al.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Ru(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Vr.fromArray(n,s);let a=r.x*Math.abs(Vr.x)+r.y*Math.abs(Vr.y)+r.z*Math.abs(Vr.z),u=e.dot(Vr),l=t.dot(Vr),c=i.dot(Vr);if(Math.max(-Math.max(u,l,c),Math.min(u,l,c))>a)return!1}return!0}function Hu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function Ug(n,e,t,i,r,s,o,a){let u;if(e.side===cn?u=i.intersectTriangle(o,s,r,!0,a):u=i.intersectTriangle(r,s,o,e.side===$i,a),u===null)return null;$a.copy(a),$a.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo($a);return l<t.near||l>t.far?null:{distance:l,point:$a.clone(),object:n}}function Ja(n,e,t,i,r,s,o,a,u,l){n.getVertexPosition(a,qa),n.getVertexPosition(u,Za),n.getVertexPosition(l,Qa);let c=Ug(n,e,t,i,qa,Za,Qa,Id);if(c){let h=new X;mr.getBarycoord(Id,qa,Za,Qa,h),r&&(c.uv=mr.getInterpolatedAttribute(r,a,u,l,h,new at)),s&&(c.uv1=mr.getInterpolatedAttribute(s,a,u,l,h,new at)),o&&(c.normal=mr.getInterpolatedAttribute(o,a,u,l,h,new X),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let d={a,b:u,c:l,normal:new X,materialIndex:0};mr.getNormal(qa,Za,Qa,d.normal),c.face=d,c.barycoord=h}return c}function jr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Kt(n){let e={};for(let t=0;t<n.length;t++){let i=jr(n[t]);for(let r in i)e[r]=i[r]}return e}function Bg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function wh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}function Sh(){let n=0,e=0,t=0,i=0;function r(s,o,a,u){n=s,e=a,t=-3*s+3*o-2*a-u,i=2*s-2*o+a+u}return{initCatmullRom:function(s,o,a,u,l){r(o,a,l*(a-s),l*(u-o))},initNonuniformCatmullRom:function(s,o,a,u,l,c,h){let d=(o-s)/l-(a-s)/(l+c)+(a-o)/c,p=(a-o)/c-(u-o)/(c+h)+(u-a)/h;d*=c,p*=c,r(o,a,d,p)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}function Xg(n,e){let t=1-n;return t*t*t*e}function qg(n,e){let t=1-n;return 3*t*t*n*e}function Zg(n,e){return 3*(1-n)*n*n*e}function Qg(n,e){return n*n*n*e}function Yu(n,e,t,i,r){return Xg(n,e)+qg(n,t)+Zg(n,i)+Qg(n,r)}function el(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Yg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Eh(n,e,t,i){let r=r2(i);switch(t){case dh:return n*e;case mh:return n*e/r.components*r.byteLength;case Bl:return n*e/r.components*r.byteLength;case gh:return n*e*2/r.components*r.byteLength;case Ol:return n*e*2/r.components*r.byteLength;case ph:return n*e*3/r.components*r.byteLength;case Qn:return n*e*4/r.components*r.byteLength;case zl:return n*e*4/r.components*r.byteLength;case qo:case Zo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qo:case Yo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hl:case Wl:return Math.max(n,16)*Math.max(e,8)/4;case Vl:case Gl:return Math.max(n,8)*Math.max(e,8)/2;case Xl:case ql:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Zl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case $l:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case jl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ec:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case tc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case nc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ic:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case rc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case sc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case oc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ac:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case lc:case cc:case uc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case hc:case fc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case dc:case pc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function r2(n){switch(n){case Ei:case ch:return{byteLength:1,components:1};case Ws:case uh:case Xs:return{byteLength:2,components:1};case Nl:case Ul:return{byteLength:2,components:4};case Mr:case Fl:case Ci:return{byteLength:4,components:1};case hh:case fh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}var Nd,nh,Ud,ih,Bd,Ti,$i,cn,ft,hi,Xr,rh,sh,oh,Od,vr,zd,Vd,Hd,Gd,Wd,Xd,qd,Zd,nl,il,Qd,Yd,$d,Jd,jd,Kd,ep,tp,np,Tl,Al,El,qr,Cl,Rl,Ll,Pl,ah,ip,rp,Ki,sp,op,ap,lp,cp,up,hp,lh,$r,Jr,kl,Il,Wo,rl,gr,sl,qn,fp,Xo,li,Dl,Ai,Ei,ch,uh,Ws,Fl,Mr,Ci,Xs,Nl,Ul,qs,hh,fh,dh,ph,Qn,Fs,Zs,mh,Bl,gh,Ol,zl,qo,Zo,Qo,Yo,Vl,Hl,Gl,Wl,Xl,ql,Zl,Ql,Yl,$l,Jl,jl,Kl,ec,tc,nc,ic,rc,sc,oc,ac,lc,cc,uc,hc,fc,dc,pc,Co,ol,tl,$u,Ju,ju,dp,pp,vh,mp,er,Ln,Zr,Ro,ht,Wr,Ku,gp,vp,yp,yh,xp,bp,_p,Mp,eh,xh,ai,Lo,Ji,Jt,yd,Ao,Ns,_h,at,ji,X,Tu,xd,Je,Au,bd,_d,Md,ot,_s,al,Tg,Bs,Ag,Cu,Pn,At,ll,Zn,ko,cl,yr,Wi,ri,Na,Ms,ws,Ss,cr,ur,zr,Mo,Ua,Ba,Vr,Eg,wo,Lu,Os,Xi,Pu,Oa,hr,ku,za,Iu,ul,Pt,Ts,si,Cg,Rg,fr,Va,Cn,wd,Sd,ci,Io,Lg,Td,As,qi,Ha,So,Pg,kg,Ad,Ed,Cd,Rd,Ig,Es,Du,Gt,oi,Zi,Fu,Qi,Cs,Rs,Ld,Nu,Uu,Bu,Ou,zu,Vu,mr,Tp,dr,Ga,ve,jt,Dg,xr,ui,Ft,Wa,Fg,Ut,Do,Fo,it,Ng,Xn,Gu,Ls,Rn,To,Ht,Et,Pd,Hr,Xa,kd,qa,Za,Qa,Wu,Ya,Id,$a,st,zs,Ap,Og,zg,ln,No,pr,Dd,Fd,Mn,Ps,ks,hl,Uo,fl,Dt,Vg,Vs,Bo,Xu,Hg,Gg,Si,Gr,Wg,ja,Oo,zo,Vo,Ho,Ka,qu,Zu,Qu,Bt,Hs,Qr,Xt,dl,pl,Yr,ml,gl,vl,kn,br,yl,xl,bl,Go,_r,_l,Ml,Ep,wl,Gs,Sl,Th,$g,Ah,Jg,jg,Kg,e2,t2,n2,i2,th,wt,uM,Ch=We(()=>{Nd=0,nh=1,Ud=2,ih=1,Bd=2,Ti=3,$i=0,cn=1,ft=2,hi=0,Xr=1,rh=2,sh=3,oh=4,Od=5,vr=100,zd=101,Vd=102,Hd=103,Gd=104,Wd=200,Xd=201,qd=202,Zd=203,nl=204,il=205,Qd=206,Yd=207,$d=208,Jd=209,jd=210,Kd=211,ep=212,tp=213,np=214,Tl=0,Al=1,El=2,qr=3,Cl=4,Rl=5,Ll=6,Pl=7,ah=0,ip=1,rp=2,Ki=0,sp=1,op=2,ap=3,lp=4,cp=5,up=6,hp=7,lh=300,$r=301,Jr=302,kl=303,Il=304,Wo=306,rl=1e3,gr=1001,sl=1002,qn=1003,fp=1004,Xo=1005,li=1006,Dl=1007,Ai=1008,Ei=1009,ch=1010,uh=1011,Ws=1012,Fl=1013,Mr=1014,Ci=1015,Xs=1016,Nl=1017,Ul=1018,qs=1020,hh=35902,fh=35899,dh=1021,ph=1022,Qn=1023,Fs=1026,Zs=1027,mh=1028,Bl=1029,gh=1030,Ol=1031,zl=1033,qo=33776,Zo=33777,Qo=33778,Yo=33779,Vl=35840,Hl=35841,Gl=35842,Wl=35843,Xl=36196,ql=37492,Zl=37496,Ql=37808,Yl=37809,$l=37810,Jl=37811,jl=37812,Kl=37813,ec=37814,tc=37815,nc=37816,ic=37817,rc=37818,sc=37819,oc=37820,ac=37821,lc=36492,cc=36494,uc=36495,hc=36283,fc=36284,dc=36285,pc=36286,Co=2300,ol=2301,tl=2302,$u=2400,Ju=2401,ju=2402,dp=3200,pp=3201,vh=0,mp=1,er="",Ln="srgb",Zr="srgb-linear",Ro="linear",ht="srgb",Wr=7680,Ku=519,gp=512,vp=513,yp=514,yh=515,xp=516,bp=517,_p=518,Mp=519,eh=35044,xh="300 es",ai=2e3,Lo=2001,Ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yd=1234567,Ao=Math.PI/180,Ns=180/Math.PI;_h={DEG2RAD:Ao,RAD2DEG:Ns,generateUUID:Qs,clamp:tt,euclideanModulo:bh,mapLinear:lg,inverseLerp:cg,lerp:Eo,damp:ug,pingpong:hg,smoothstep:fg,smootherstep:dg,randInt:pg,randFloat:mg,randFloatSpread:gg,seededRandom:vg,degToRad:yg,radToDeg:xg,isPowerOfTwo:bg,ceilPowerOfTwo:_g,floorPowerOfTwo:Mg,setQuaternionFromProperEuler:wg,normalize:an,denormalize:Is},at=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ji=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let u=i[r+0],l=i[r+1],c=i[r+2],h=i[r+3],d=s[o+0],p=s[o+1],g=s[o+2],y=s[o+3];if(a===0){e[t+0]=u,e[t+1]=l,e[t+2]=c,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=y;return}if(h!==y||u!==d||l!==p||c!==g){let m=1-a,f=u*d+l*p+c*g+h*y,T=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){let x=Math.sqrt(_),w=Math.atan2(x,f*T);m=Math.sin(m*w)/x,a=Math.sin(a*w)/x}let v=a*T;if(u=u*m+d*v,l=l*m+p*v,c=c*m+g*v,h=h*m+y*v,m===1-a){let x=1/Math.sqrt(u*u+l*l+c*c+h*h);u*=x,l*=x,c*=x,h*=x}}e[t]=u,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],u=i[r+1],l=i[r+2],c=i[r+3],h=s[o],d=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+c*h+u*p-l*d,e[t+1]=u*g+c*d+l*h-a*p,e[t+2]=l*g+c*p+a*d-u*h,e[t+3]=c*g-a*h-u*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,u=Math.sin,l=a(i/2),c=a(r/2),h=a(s/2),d=u(i/2),p=u(r/2),g=u(s/2);switch(o){case"XYZ":this._x=d*c*h+l*p*g,this._y=l*p*h-d*c*g,this._z=l*c*g+d*p*h,this._w=l*c*h-d*p*g;break;case"YXZ":this._x=d*c*h+l*p*g,this._y=l*p*h-d*c*g,this._z=l*c*g-d*p*h,this._w=l*c*h+d*p*g;break;case"ZXY":this._x=d*c*h-l*p*g,this._y=l*p*h+d*c*g,this._z=l*c*g+d*p*h,this._w=l*c*h-d*p*g;break;case"ZYX":this._x=d*c*h-l*p*g,this._y=l*p*h+d*c*g,this._z=l*c*g-d*p*h,this._w=l*c*h+d*p*g;break;case"YZX":this._x=d*c*h+l*p*g,this._y=l*p*h+d*c*g,this._z=l*c*g-d*p*h,this._w=l*c*h-d*p*g;break;case"XZY":this._x=d*c*h-l*p*g,this._y=l*p*h-d*c*g,this._z=l*c*g+d*p*h,this._w=l*c*h+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],u=t[9],l=t[2],c=t[6],h=t[10],d=i+a+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-u)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(i>a&&i>h){let p=2*Math.sqrt(1+i-a-h);this._w=(c-u)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>h){let p=2*Math.sqrt(1+a-i-h);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(u+c)/p}else{let p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(u+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,u=t._y,l=t._z,c=t._w;return this._x=i*c+o*a+r*l-s*u,this._y=r*c+o*u+s*a-i*l,this._z=s*c+o*l+i*u-r*a,this._w=o*c-i*a-r*u-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let u=1-a*a;if(u<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(u),c=Math.atan2(l,a),h=Math.sin((1-t)*c)/l,d=Math.sin(t*c)/l;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,u=e.w,l=2*(o*r-a*i),c=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+u*l+o*h-a*c,this.y=i+u*c+a*l-s*h,this.z=r+u*h+s*c-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,u=t.z;return this.x=r*u-s*a,this.y=s*o-i*u,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Tu.copy(this).projectOnVector(e),this.sub(Tu)}reflect(e){return this.sub(Tu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tu=new X,xd=new ji,Je=class n{constructor(e,t,i,r,s,o,a,u,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,u,l)}set(e,t,i,r,s,o,a,u,l){let c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=t,c[4]=s,c[5]=u,c[6]=i,c[7]=o,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],u=i[6],l=i[1],c=i[4],h=i[7],d=i[2],p=i[5],g=i[8],y=r[0],m=r[3],f=r[6],T=r[1],_=r[4],v=r[7],x=r[2],w=r[5],S=r[8];return s[0]=o*y+a*T+u*x,s[3]=o*m+a*_+u*w,s[6]=o*f+a*v+u*S,s[1]=l*y+c*T+h*x,s[4]=l*m+c*_+h*w,s[7]=l*f+c*v+h*S,s[2]=d*y+p*T+g*x,s[5]=d*m+p*_+g*w,s[8]=d*f+p*v+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],u=e[6],l=e[7],c=e[8];return t*o*c-t*a*l-i*s*c+i*a*u+r*s*l-r*o*u}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],u=e[6],l=e[7],c=e[8],h=c*o-a*l,d=a*u-c*s,p=l*s-o*u,g=t*h+i*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=h*y,e[1]=(r*l-c*i)*y,e[2]=(a*i-r*o)*y,e[3]=d*y,e[4]=(c*t-r*u)*y,e[5]=(r*s-a*t)*y,e[6]=p*y,e[7]=(i*u-l*t)*y,e[8]=(o*t-i*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let u=Math.cos(s),l=Math.sin(s);return this.set(i*u,i*l,-i*(u*o+l*a)+o+e,-r*l,r*u,-r*(-l*o+u*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Au.makeScale(e,t)),this}rotate(e){return this.premultiply(Au.makeRotation(-e)),this}translate(e,t){return this.premultiply(Au.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Au=new Je;bd={};_d=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Md=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ot=Sg();al=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{_s===void 0&&(_s=Po("canvas")),_s.width=e.width,_s.height=e.height;let r=_s.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=_s}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Po("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Yi(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Yi(t[i]/255)*255):t[i]=Yi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Tg=0,Bs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=Qs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Eu(r[o].image)):s.push(Eu(r[o]))}else s=Eu(r);i.url=s}return t||(e.images[this.uuid]=i),i}};Ag=0,Cu=new X,Pn=class n extends Ji{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=gr,r=gr,s=li,o=Ai,a=Qn,u=Ei,l=n.DEFAULT_ANISOTROPY,c=er){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=Qs(),this.name="",this.source=new Bs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=u,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Cu).x}get height(){return this.source.getSize(Cu).y}get depth(){return this.source.getSize(Cu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rl:e.x=e.x-Math.floor(e.x);break;case gr:e.x=e.x<0?0:1;break;case sl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rl:e.y=e.y-Math.floor(e.y);break;case gr:e.y=e.y<0?0:1;break;case sl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=lh;Pn.DEFAULT_ANISOTROPY=1;At=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,u=e.elements,l=u[0],c=u[4],h=u[8],d=u[1],p=u[5],g=u[9],y=u[2],m=u[6],f=u[10];if(Math.abs(c-d)<.01&&Math.abs(h-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(h+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,v=(p+1)/2,x=(f+1)/2,w=(c+d)/4,S=(h+y)/4,E=(g+m)/4;return _>v&&_>x?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=w/i,s=S/i):v>x?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=w/r,s=E/r):x<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(x),i=S/s,r=E/s),this.set(i,r,s,t),this}let T=Math.sqrt((m-g)*(m-g)+(h-y)*(h-y)+(d-c)*(d-c));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(h-y)/T,this.z=(d-c)/T,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ll=class extends Ji{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new Pn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:li,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Bs(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends ll{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ko=class extends Pn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=qn,this.minFilter=qn,this.wrapR=gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},cl=class extends Pn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=qn,this.minFilter=qn,this.wrapR=gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yr=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ri):ri.fromBufferAttribute(s,o),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Na.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Na.copy(i.boundingBox)),Na.applyMatrix4(e.matrixWorld),this.union(Na)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Mo),Ua.subVectors(this.max,Mo),Ms.subVectors(e.a,Mo),ws.subVectors(e.b,Mo),Ss.subVectors(e.c,Mo),cr.subVectors(ws,Ms),ur.subVectors(Ss,ws),zr.subVectors(Ms,Ss);let t=[0,-cr.z,cr.y,0,-ur.z,ur.y,0,-zr.z,zr.y,cr.z,0,-cr.x,ur.z,0,-ur.x,zr.z,0,-zr.x,-cr.y,cr.x,0,-ur.y,ur.x,0,-zr.y,zr.x,0];return!Ru(t,Ms,ws,Ss,Ua)||(t=[1,0,0,0,1,0,0,0,1],!Ru(t,Ms,ws,Ss,Ua))?!1:(Ba.crossVectors(cr,ur),t=[Ba.x,Ba.y,Ba.z],Ru(t,Ms,ws,Ss,Ua))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Wi=[new X,new X,new X,new X,new X,new X,new X,new X],ri=new X,Na=new yr,Ms=new X,ws=new X,Ss=new X,cr=new X,ur=new X,zr=new X,Mo=new X,Ua=new X,Ba=new X,Vr=new X;Eg=new yr,wo=new X,Lu=new X,Os=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Eg.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wo.subVectors(e,this.center);let t=wo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(wo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wo.copy(e.center).add(Lu)),this.expandByPoint(wo.copy(e.center).sub(Lu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Xi=new X,Pu=new X,Oa=new X,hr=new X,ku=new X,za=new X,Iu=new X,ul=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Pu.copy(e).add(t).multiplyScalar(.5),Oa.copy(t).sub(e).normalize(),hr.copy(this.origin).sub(Pu);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Oa),a=hr.dot(this.direction),u=-hr.dot(Oa),l=hr.lengthSq(),c=Math.abs(1-o*o),h,d,p,g;if(c>0)if(h=o*u-a,d=o*a-u,g=s*c,h>=0)if(d>=-g)if(d<=g){let y=1/c;h*=y,d*=y,p=h*(h+o*d+2*a)+d*(o*h+d+2*u)+l}else d=s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*u)+l;else d=-s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*u)+l;else d<=-g?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-u),s),p=-h*h+d*(d+2*u)+l):d<=g?(h=0,d=Math.min(Math.max(-s,-u),s),p=d*(d+2*u)+l):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-u),s),p=-h*h+d*(d+2*u)+l);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*u)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Pu).addScaledVector(Oa,d),p}intersectSphere(e,t){Xi.subVectors(e.center,this.origin);let i=Xi.dot(this.direction),r=Xi.dot(Xi)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,u=i+o;return u<0?null:a<0?this.at(u,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,u,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),c>=0?(s=(e.min.y-d.y)*c,o=(e.max.y-d.y)*c):(s=(e.max.y-d.y)*c,o=(e.min.y-d.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,u=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,u=(e.min.z-d.z)*h),i>u||a>r)||((a>i||i!==i)&&(i=a),(u<r||r!==r)&&(r=u),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,i,r,s){ku.subVectors(t,e),za.subVectors(i,e),Iu.crossVectors(ku,za);let o=this.direction.dot(Iu),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hr.subVectors(this.origin,e);let u=a*this.direction.dot(za.crossVectors(hr,za));if(u<0)return null;let l=a*this.direction.dot(ku.cross(hr));if(l<0||u+l>o)return null;let c=-a*hr.dot(Iu);return c<0?null:this.at(c/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pt=class n{constructor(e,t,i,r,s,o,a,u,l,c,h,d,p,g,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,u,l,c,h,d,p,g,y,m)}set(e,t,i,r,s,o,a,u,l,c,h,d,p,g,y,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=u,f[2]=l,f[6]=c,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=y,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Ts.setFromMatrixColumn(e,0).length(),s=1/Ts.setFromMatrixColumn(e,1).length(),o=1/Ts.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),u=Math.cos(r),l=Math.sin(r),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=o*c,p=o*h,g=a*c,y=a*h;t[0]=u*c,t[4]=-u*h,t[8]=l,t[1]=p+g*l,t[5]=d-y*l,t[9]=-a*u,t[2]=y-d*l,t[6]=g+p*l,t[10]=o*u}else if(e.order==="YXZ"){let d=u*c,p=u*h,g=l*c,y=l*h;t[0]=d+y*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*h,t[5]=o*c,t[9]=-a,t[2]=p*a-g,t[6]=y+d*a,t[10]=o*u}else if(e.order==="ZXY"){let d=u*c,p=u*h,g=l*c,y=l*h;t[0]=d-y*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*c,t[9]=y-d*a,t[2]=-o*l,t[6]=a,t[10]=o*u}else if(e.order==="ZYX"){let d=o*c,p=o*h,g=a*c,y=a*h;t[0]=u*c,t[4]=g*l-p,t[8]=d*l+y,t[1]=u*h,t[5]=y*l+d,t[9]=p*l-g,t[2]=-l,t[6]=a*u,t[10]=o*u}else if(e.order==="YZX"){let d=o*u,p=o*l,g=a*u,y=a*l;t[0]=u*c,t[4]=y-d*h,t[8]=g*h+p,t[1]=h,t[5]=o*c,t[9]=-a*c,t[2]=-l*c,t[6]=p*h+g,t[10]=d-y*h}else if(e.order==="XZY"){let d=o*u,p=o*l,g=a*u,y=a*l;t[0]=u*c,t[4]=-h,t[8]=l*c,t[1]=d*h+y,t[5]=o*c,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*c,t[10]=y*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cg,e,Rg)}lookAt(e,t,i){let r=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),fr.crossVectors(i,Cn),fr.lengthSq()===0&&(Math.abs(i.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),fr.crossVectors(i,Cn)),fr.normalize(),Va.crossVectors(Cn,fr),r[0]=fr.x,r[4]=Va.x,r[8]=Cn.x,r[1]=fr.y,r[5]=Va.y,r[9]=Cn.y,r[2]=fr.z,r[6]=Va.z,r[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],u=i[8],l=i[12],c=i[1],h=i[5],d=i[9],p=i[13],g=i[2],y=i[6],m=i[10],f=i[14],T=i[3],_=i[7],v=i[11],x=i[15],w=r[0],S=r[4],E=r[8],b=r[12],M=r[1],A=r[5],C=r[9],P=r[13],k=r[2],O=r[6],I=r[10],B=r[14],F=r[3],W=r[7],G=r[11],U=r[15];return s[0]=o*w+a*M+u*k+l*F,s[4]=o*S+a*A+u*O+l*W,s[8]=o*E+a*C+u*I+l*G,s[12]=o*b+a*P+u*B+l*U,s[1]=c*w+h*M+d*k+p*F,s[5]=c*S+h*A+d*O+p*W,s[9]=c*E+h*C+d*I+p*G,s[13]=c*b+h*P+d*B+p*U,s[2]=g*w+y*M+m*k+f*F,s[6]=g*S+y*A+m*O+f*W,s[10]=g*E+y*C+m*I+f*G,s[14]=g*b+y*P+m*B+f*U,s[3]=T*w+_*M+v*k+x*F,s[7]=T*S+_*A+v*O+x*W,s[11]=T*E+_*C+v*I+x*G,s[15]=T*b+_*P+v*B+x*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],u=e[9],l=e[13],c=e[2],h=e[6],d=e[10],p=e[14],g=e[3],y=e[7],m=e[11],f=e[15];return g*(+s*u*h-r*l*h-s*a*d+i*l*d+r*a*p-i*u*p)+y*(+t*u*p-t*l*d+s*o*d-r*o*p+r*l*c-s*u*c)+m*(+t*l*h-t*a*p-s*o*h+i*o*p+s*a*c-i*l*c)+f*(-r*a*c-t*u*h+t*a*d+r*o*h-i*o*d+i*u*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],u=e[6],l=e[7],c=e[8],h=e[9],d=e[10],p=e[11],g=e[12],y=e[13],m=e[14],f=e[15],T=h*m*l-y*d*l+y*u*p-a*m*p-h*u*f+a*d*f,_=g*d*l-c*m*l-g*u*p+o*m*p+c*u*f-o*d*f,v=c*y*l-g*h*l+g*a*p-o*y*p-c*a*f+o*h*f,x=g*h*u-c*y*u-g*a*d+o*y*d+c*a*m-o*h*m,w=t*T+i*_+r*v+s*x;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/w;return e[0]=T*S,e[1]=(y*d*s-h*m*s-y*r*p+i*m*p+h*r*f-i*d*f)*S,e[2]=(a*m*s-y*u*s+y*r*l-i*m*l-a*r*f+i*u*f)*S,e[3]=(h*u*s-a*d*s-h*r*l+i*d*l+a*r*p-i*u*p)*S,e[4]=_*S,e[5]=(c*m*s-g*d*s+g*r*p-t*m*p-c*r*f+t*d*f)*S,e[6]=(g*u*s-o*m*s-g*r*l+t*m*l+o*r*f-t*u*f)*S,e[7]=(o*d*s-c*u*s+c*r*l-t*d*l-o*r*p+t*u*p)*S,e[8]=v*S,e[9]=(g*h*s-c*y*s-g*i*p+t*y*p+c*i*f-t*h*f)*S,e[10]=(o*y*s-g*a*s+g*i*l-t*y*l-o*i*f+t*a*f)*S,e[11]=(c*a*s-o*h*s-c*i*l+t*h*l+o*i*p-t*a*p)*S,e[12]=x*S,e[13]=(c*y*r-g*h*r+g*i*d-t*y*d-c*i*m+t*h*m)*S,e[14]=(g*a*r-o*y*r-g*i*u+t*y*u+o*i*m-t*a*m)*S,e[15]=(o*h*r-c*a*r+c*i*u-t*h*u-o*i*d+t*a*d)*S,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,u=e.z,l=s*o,c=s*a;return this.set(l*o+i,l*a-r*u,l*u+r*a,0,l*a+r*u,c*a+i,c*u-r*o,0,l*u-r*a,c*u+r*o,s*u*u+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,u=t._w,l=s+s,c=o+o,h=a+a,d=s*l,p=s*c,g=s*h,y=o*c,m=o*h,f=a*h,T=u*l,_=u*c,v=u*h,x=i.x,w=i.y,S=i.z;return r[0]=(1-(y+f))*x,r[1]=(p+v)*x,r[2]=(g-_)*x,r[3]=0,r[4]=(p-v)*w,r[5]=(1-(d+f))*w,r[6]=(m+T)*w,r[7]=0,r[8]=(g+_)*S,r[9]=(m-T)*S,r[10]=(1-(d+y))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Ts.set(r[0],r[1],r[2]).length(),o=Ts.set(r[4],r[5],r[6]).length(),a=Ts.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],si.copy(this);let l=1/s,c=1/o,h=1/a;return si.elements[0]*=l,si.elements[1]*=l,si.elements[2]*=l,si.elements[4]*=c,si.elements[5]*=c,si.elements[6]*=c,si.elements[8]*=h,si.elements[9]*=h,si.elements[10]*=h,t.setFromRotationMatrix(si),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=ai,u=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r),g,y;if(u)g=s/(o-s),y=o*s/(o-s);else if(a===ai)g=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===Lo)g=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=ai,u=!1){let l=this.elements,c=2/(t-e),h=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r),g,y;if(u)g=1/(o-s),y=o/(o-s);else if(a===ai)g=-2/(o-s),y=-(o+s)/(o-s);else if(a===Lo)g=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ts=new X,si=new Pt,Cg=new X(0,0,0),Rg=new X(1,1,1),fr=new X,Va=new X,Cn=new X,wd=new Pt,Sd=new ji,ci=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],u=r[1],l=r[5],c=r[9],h=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(u,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(u,s));break;case"ZYX":this._y=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(u,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return wd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sd.setFromEuler(this),this.setFromQuaternion(Sd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";Io=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Lg=0,Td=new X,As=new ji,qi=new Pt,Ha=new X,So=new X,Pg=new X,kg=new ji,Ad=new X(1,0,0),Ed=new X(0,1,0),Cd=new X(0,0,1),Rd={type:"added"},Ig={type:"removed"},Es={type:"childadded",child:null},Du={type:"childremoved",child:null},Gt=class n extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new X,t=new ci,i=new ji,r=new X(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Pt},normalMatrix:{value:new Je}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.multiply(As),this}rotateOnWorldAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.premultiply(As),this}rotateX(e){return this.rotateOnAxis(Ad,e)}rotateY(e){return this.rotateOnAxis(Ed,e)}rotateZ(e){return this.rotateOnAxis(Cd,e)}translateOnAxis(e,t){return Td.copy(e).applyQuaternion(this.quaternion),this.position.add(Td.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ad,e)}translateY(e){return this.translateOnAxis(Ed,e)}translateZ(e){return this.translateOnAxis(Cd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ha.copy(e):Ha.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),So.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(So,Ha,this.up):qi.lookAt(Ha,So,this.up),this.quaternion.setFromRotationMatrix(qi),r&&(qi.extractRotation(r.matrixWorld),As.setFromRotationMatrix(qi),this.quaternion.premultiply(As.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rd),Es.child=e,this.dispatchEvent(Es),Es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ig),Du.child=e,this.dispatchEvent(Du),Du.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rd),Es.child=e,this.dispatchEvent(Es),Es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,e,Pg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,kg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,u){return a[u.uuid]===void 0&&(a[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let u=a.shapes;if(Array.isArray(u))for(let l=0,c=u.length;l<c;l++){let h=u[l];s(e.shapes,h)}else s(e.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let u=0,l=this.material.length;u<l;u++)a.push(s(e.materials,this.material[u]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let u=this.animations[a];r.animations.push(s(e.animations,u))}}if(t){let a=o(e.geometries),u=o(e.materials),l=o(e.textures),c=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),u.length>0&&(i.materials=u),l.length>0&&(i.textures=l),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let u=[];for(let l in a){let c=a[l];delete c.metadata,u.push(c)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Gt.DEFAULT_UP=new X(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;oi=new X,Zi=new X,Fu=new X,Qi=new X,Cs=new X,Rs=new X,Ld=new X,Nu=new X,Uu=new X,Bu=new X,Ou=new At,zu=new At,Vu=new At,mr=class n{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),oi.subVectors(e,t),r.cross(oi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){oi.subVectors(r,t),Zi.subVectors(i,t),Fu.subVectors(e,t);let o=oi.dot(oi),a=oi.dot(Zi),u=oi.dot(Fu),l=Zi.dot(Zi),c=Zi.dot(Fu),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,p=(l*u-a*c)*d,g=(o*c-a*u)*d;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,i,r,s,o,a,u){return this.getBarycoord(e,t,i,r,Qi)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(s,Qi.x),u.addScaledVector(o,Qi.y),u.addScaledVector(a,Qi.z),u)}static getInterpolatedAttribute(e,t,i,r,s,o){return Ou.setScalar(0),zu.setScalar(0),Vu.setScalar(0),Ou.fromBufferAttribute(e,t),zu.fromBufferAttribute(e,i),Vu.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Ou,s.x),o.addScaledVector(zu,s.y),o.addScaledVector(Vu,s.z),o}static isFrontFacing(e,t,i,r){return oi.subVectors(i,t),Zi.subVectors(e,t),oi.cross(Zi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),oi.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Cs.subVectors(r,i),Rs.subVectors(s,i),Nu.subVectors(e,i);let u=Cs.dot(Nu),l=Rs.dot(Nu);if(u<=0&&l<=0)return t.copy(i);Uu.subVectors(e,r);let c=Cs.dot(Uu),h=Rs.dot(Uu);if(c>=0&&h<=c)return t.copy(r);let d=u*h-c*l;if(d<=0&&u>=0&&c<=0)return o=u/(u-c),t.copy(i).addScaledVector(Cs,o);Bu.subVectors(e,s);let p=Cs.dot(Bu),g=Rs.dot(Bu);if(g>=0&&p<=g)return t.copy(s);let y=p*l-u*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Rs,a);let m=c*g-p*h;if(m<=0&&h-c>=0&&p-g>=0)return Ld.subVectors(s,r),a=(h-c)/(h-c+(p-g)),t.copy(r).addScaledVector(Ld,a);let f=1/(m+y+d);return o=y*f,a=d*f,t.copy(i).addScaledVector(Cs,o).addScaledVector(Rs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Tp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},dr={h:0,s:0,l:0},Ga={h:0,s:0,l:0};ve=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ot.workingColorSpace){if(e=bh(e,1),t=tt(t,0,1),i=tt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Hu(o,s,e+1/3),this.g=Hu(o,s,e),this.b=Hu(o,s,e-1/3)}return ot.colorSpaceToWorking(this,r),this}setStyle(e,t=Ln){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ln){let i=Tp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=Ds(e.r),this.g=Ds(e.g),this.b=Ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ln){return ot.workingToColorSpace(jt.copy(this),e),Math.round(tt(jt.r*255,0,255))*65536+Math.round(tt(jt.g*255,0,255))*256+Math.round(tt(jt.b*255,0,255))}getHexString(e=Ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(jt.copy(this),t);let i=jt.r,r=jt.g,s=jt.b,o=Math.max(i,r,s),a=Math.min(i,r,s),u,l,c=(a+o)/2;if(a===o)u=0,l=0;else{let h=o-a;switch(l=c<=.5?h/(o+a):h/(2-o-a),o){case i:u=(r-s)/h+(r<s?6:0);break;case r:u=(s-i)/h+2;break;case s:u=(i-r)/h+4;break}u/=6}return e.h=u,e.s=l,e.l=c,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=Ln){ot.workingToColorSpace(jt.copy(this),e);let t=jt.r,i=jt.g,r=jt.b;return e!==Ln?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(dr),this.setHSL(dr.h+e,dr.s+t,dr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(dr),e.getHSL(Ga);let i=Eo(dr.h,Ga.h,t),r=Eo(dr.s,Ga.s,t),s=Eo(dr.l,Ga.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new ve;ve.NAMES=Tp;Dg=0,xr=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=Qs(),this.name="",this.type="Material",this.blending=Xr,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nl,this.blendDst=il,this.blendEquation=vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ku,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wr,this.stencilZFail=Wr,this.stencilZPass=Wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Xr&&(i.blending=this.blending),this.side!==$i&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==nl&&(i.blendSrc=this.blendSrc),this.blendDst!==il&&(i.blendDst=this.blendDst),this.blendEquation!==vr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==qr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ku&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Wr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Wr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let u=s[a];delete u.metadata,o.push(u)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ui=class extends xr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ft=new X,Wa=new at,Fg=0,Ut=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=eh,this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Wa.fromBufferAttribute(this,t),Wa.applyMatrix3(e),this.setXY(t,Wa.x,Wa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Is(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=an(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Is(t,this.array)),t}setX(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Is(t,this.array)),t}setY(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Is(t,this.array)),t}setZ(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Is(t,this.array)),t}setW(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),i=an(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),i=an(i,this.array),r=an(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),i=an(i,this.array),r=an(r,this.array),s=an(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==eh&&(e.usage=this.usage),e}},Do=class extends Ut{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Fo=class extends Ut{constructor(e,t,i){super(new Uint32Array(e),t,i)}},it=class extends Ut{constructor(e,t,i){super(new Float32Array(e),t,i)}},Ng=0,Xn=new Pt,Gu=new Gt,Ls=new X,Rn=new yr,To=new yr,Ht=new X,Et=class n extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mh(e)?Fo:Do)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,i){return Xn.makeTranslation(e,t,i),this.applyMatrix4(Xn),this}scale(e,t,i){return Xn.makeScale(e,t,i),this.applyMatrix4(Xn),this}lookAt(e){return Gu.lookAt(e),Gu.updateMatrix(),this.applyMatrix4(Gu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new it(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Rn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Os);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let i=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];To.setFromBufferAttribute(a),this.morphTargetsRelative?(Ht.addVectors(Rn.min,To.min),Rn.expandByPoint(Ht),Ht.addVectors(Rn.max,To.max),Rn.expandByPoint(Ht)):(Rn.expandByPoint(To.min),Rn.expandByPoint(To.max))}Rn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Ht.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ht));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],u=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++)Ht.fromBufferAttribute(a,l),u&&(Ls.fromBufferAttribute(e,l),Ht.add(Ls)),r=Math.max(r,i.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ut(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],u=[];for(let E=0;E<i.count;E++)a[E]=new X,u[E]=new X;let l=new X,c=new X,h=new X,d=new at,p=new at,g=new at,y=new X,m=new X;function f(E,b,M){l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,b),h.fromBufferAttribute(i,M),d.fromBufferAttribute(s,E),p.fromBufferAttribute(s,b),g.fromBufferAttribute(s,M),c.sub(l),h.sub(l),p.sub(d),g.sub(d);let A=1/(p.x*g.y-g.x*p.y);isFinite(A)&&(y.copy(c).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(A),m.copy(h).multiplyScalar(p.x).addScaledVector(c,-g.x).multiplyScalar(A),a[E].add(y),a[b].add(y),a[M].add(y),u[E].add(m),u[b].add(m),u[M].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let E=0,b=T.length;E<b;++E){let M=T[E],A=M.start,C=M.count;for(let P=A,k=A+C;P<k;P+=3)f(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let _=new X,v=new X,x=new X,w=new X;function S(E){x.fromBufferAttribute(r,E),w.copy(x);let b=a[E];_.copy(b),_.sub(x.multiplyScalar(x.dot(b))).normalize(),v.crossVectors(w,b);let A=v.dot(u[E])<0?-1:1;o.setXYZW(E,_.x,_.y,_.z,A)}for(let E=0,b=T.length;E<b;++E){let M=T[E],A=M.start,C=M.count;for(let P=A,k=A+C;P<k;P+=3)S(e.getX(P+0)),S(e.getX(P+1)),S(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new X,s=new X,o=new X,a=new X,u=new X,l=new X,c=new X,h=new X;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),a.fromBufferAttribute(i,g),u.fromBufferAttribute(i,y),l.fromBufferAttribute(i,m),a.add(c),u.add(c),l.add(c),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,u.x,u.y,u.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(a,u){let l=a.array,c=a.itemSize,h=a.normalized,d=new l.constructor(u.length*c),p=0,g=0;for(let y=0,m=u.length;y<m;y++){a.isInterleavedBufferAttribute?p=u[y]*a.data.stride+a.offset:p=u[y]*c;for(let f=0;f<c;f++)d[g++]=l[p++]}return new Ut(d,c,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let u=r[a],l=e(u,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let u=[],l=s[a];for(let c=0,h=l.length;c<h;c++){let d=l[c],p=e(d,i);u.push(p)}t.morphAttributes[a]=u}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,u=o.length;a<u;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let u=this.parameters;for(let l in u)u[l]!==void 0&&(e[l]=u[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let u in i){let l=i[u];e.data.attributes[u]=l.toJSON(e.data)}let r={},s=!1;for(let u in this.morphAttributes){let l=this.morphAttributes[u],c=[];for(let h=0,d=l.length;h<d;h++){let p=l[h];c.push(p.toJSON(e.data))}c.length>0&&(r[u]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let c=r[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let d=0,p=h.length;d<p;d++)c.push(h[d].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,c=o.length;l<c;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pd=new Pt,Hr=new ul,Xa=new Os,kd=new X,qa=new X,Za=new X,Qa=new X,Wu=new X,Ya=new X,Id=new X,$a=new X,st=class extends Gt{constructor(e=new Et,t=new ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ya.set(0,0,0);for(let u=0,l=s.length;u<l;u++){let c=a[u],h=s[u];c!==0&&(Wu.fromBufferAttribute(h,e),o?Ya.addScaledVector(Wu,c):Ya.addScaledVector(Wu.sub(t),c))}t.add(Ya)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xa.copy(i.boundingSphere),Xa.applyMatrix4(s),Hr.copy(e.ray).recast(e.near),!(Xa.containsPoint(Hr.origin)===!1&&(Hr.intersectSphere(Xa,kd)===null||Hr.origin.distanceToSquared(kd)>(e.far-e.near)**2))&&(Pd.copy(s).invert(),Hr.copy(e.ray).applyMatrix4(Pd),!(i.boundingBox!==null&&Hr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Hr)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,u=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let m=d[g],f=o[m.materialIndex],T=Math.max(m.start,p.start),_=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=T,x=_;v<x;v+=3){let w=a.getX(v),S=a.getX(v+1),E=a.getX(v+2);r=Ja(this,f,e,i,l,c,h,w,S,E),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){let T=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);r=Ja(this,o,e,i,l,c,h,T,_,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(u!==void 0)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let m=d[g],f=o[m.materialIndex],T=Math.max(m.start,p.start),_=Math.min(u.count,Math.min(m.start+m.count,p.start+p.count));for(let v=T,x=_;v<x;v+=3){let w=v,S=v+1,E=v+2;r=Ja(this,f,e,i,l,c,h,w,S,E),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),y=Math.min(u.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){let T=m,_=m+1,v=m+2;r=Ja(this,o,e,i,l,c,h,T,_,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};zs=class n extends Et{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let u=[],l=[],c=[],h=[],d=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(u),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(h,2));function g(y,m,f,T,_,v,x,w,S,E,b){let M=v/S,A=x/E,C=v/2,P=x/2,k=w/2,O=S+1,I=E+1,B=0,F=0,W=new X;for(let G=0;G<I;G++){let U=G*A-P;for(let re=0;re<O;re++){let me=re*M-C;W[y]=me*T,W[m]=U*_,W[f]=k,l.push(W.x,W.y,W.z),W[y]=0,W[m]=0,W[f]=w>0?1:-1,c.push(W.x,W.y,W.z),h.push(re/S),h.push(1-G/E),B+=1}}for(let G=0;G<E;G++)for(let U=0;U<S;U++){let re=d+U+O*G,me=d+U+O*(G+1),J=d+(U+1)+O*(G+1),ne=d+(U+1)+O*G;u.push(re,me,ne),u.push(me,J,ne),F+=6}a.addGroup(p,F,b),p+=F,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Ap={clone:jr,merge:Kt},Og=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends xr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Og,this.fragmentShader=zg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=jr(e.uniforms),this.uniformsGroups=Bg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},No=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},pr=new X,Dd=new at,Fd=new at,Mn=class extends No{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ao*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ns*2*Math.atan(Math.tan(Ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){pr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pr.x,pr.y).multiplyScalar(-e/pr.z),pr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(pr.x,pr.y).multiplyScalar(-e/pr.z)}getViewSize(e,t){return this.getViewBounds(e,Dd,Fd),t.subVectors(Fd,Dd)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ao*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let u=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/u,t-=o.offsetY*i/l,r*=o.width/u,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ps=-90,ks=1,hl=class extends Gt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Mn(Ps,ks,e,t);r.layers=this.layers,this.add(r);let s=new Mn(Ps,ks,e,t);s.layers=this.layers,this.add(s);let o=new Mn(Ps,ks,e,t);o.layers=this.layers,this.add(o);let a=new Mn(Ps,ks,e,t);a.layers=this.layers,this.add(a);let u=new Mn(Ps,ks,e,t);u.layers=this.layers,this.add(u);let l=new Mn(Ps,ks,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,u]=t;for(let l of t)this.remove(l);if(e===ai)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===Lo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,u,l,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,u),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),e.render(t,c),e.setRenderTarget(h,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Uo=class extends Pn{constructor(e=[],t=$r,i,r,s,o,a,u,l,c){super(e,t,i,r,s,o,a,u,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fl=class extends Zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Uo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new zs(5,5,5),s=new ln({name:"CubemapFromEquirect",uniforms:jr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:hi});s.uniforms.tEquirect.value=t;let o=new st(r,s),a=t.minFilter;return t.minFilter===Ai&&(t.minFilter=li),new hl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Dt=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vg={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,u=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),f=this._getHandJoint(l,y);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vg)))}return a!==null&&(a.visible=r!==null),u!==null&&(u.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Dt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Bo=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xu=new X,Hg=new X,Gg=new Je,Si=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Xu.subVectors(i,t).cross(Hg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Xu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Gg.getNormalMatrix(e),r=this.coplanarPoint(Xu).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gr=new Os,Wg=new at(.5,.5),ja=new X,Oo=class{constructor(e=new Si,t=new Si,i=new Si,r=new Si,s=new Si,o=new Si){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ai,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],u=s[2],l=s[3],c=s[4],h=s[5],d=s[6],p=s[7],g=s[8],y=s[9],m=s[10],f=s[11],T=s[12],_=s[13],v=s[14],x=s[15];if(r[0].setComponents(l-o,p-c,f-g,x-T).normalize(),r[1].setComponents(l+o,p+c,f+g,x+T).normalize(),r[2].setComponents(l+a,p+h,f+y,x+_).normalize(),r[3].setComponents(l-a,p-h,f-y,x-_).normalize(),i)r[4].setComponents(u,d,m,v).normalize(),r[5].setComponents(l-u,p-d,f-m,x-v).normalize();else if(r[4].setComponents(l-u,p-d,f-m,x-v).normalize(),t===ai)r[5].setComponents(l+u,p+d,f+m,x+v).normalize();else if(t===Lo)r[5].setComponents(u,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gr)}intersectsSprite(e){Gr.center.set(0,0,0);let t=Wg.distanceTo(e.center);return Gr.radius=.7071067811865476+t,Gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(ja.x=r.normal.x>0?e.max.x:e.min.x,ja.y=r.normal.y>0?e.max.y:e.min.y,ja.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ja)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zo=class extends Pn{constructor(e,t,i=Mr,r,s,o,a=qn,u=qn,l,c=Fs,h=1){if(c!==Fs&&c!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,r,s,o,a,u,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Vo=class extends Pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ho=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,u=s-1,l;for(;a<=u;)if(r=Math.floor(a+(u-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)u=r-1;else{u=r;break}if(r=u,i[r]===o)return r/(s-1);let c=i[r],d=i[r+1]-c,p=(o-c)/d;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),u=t||(o.isVector2?new at:new X);return u.copy(a).sub(o).normalize(),u}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new X,r=[],s=[],o=[],a=new X,u=new Pt;for(let p=0;p<=e;p++){let g=p/e;r[p]=this.getTangentAt(g,new X)}s[0]=new X,o[0]=new X;let l=Number.MAX_VALUE,c=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);c<=l&&(l=c,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(tt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(u.makeRotationAxis(a,g))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(tt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(u.makeRotationAxis(r[g],p*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};Ka=new X,qu=new Sh,Zu=new Sh,Qu=new Sh,Bt=class extends Ho{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new X){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),u=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:u===0&&a===s-1&&(a=s-2,u=1);let l,c;this.closed||a>0?l=r[(a-1)%s]:(Ka.subVectors(r[0],r[1]).add(r[0]),l=Ka);let h=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?c=r[(a+2)%s]:(Ka.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=Ka),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),p),y=Math.pow(h.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(c),p);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),qu.initNonuniformCatmullRom(l.x,h.x,d.x,c.x,g,y,m),Zu.initNonuniformCatmullRom(l.y,h.y,d.y,c.y,g,y,m),Qu.initNonuniformCatmullRom(l.z,h.z,d.z,c.z,g,y,m)}else this.curveType==="catmullrom"&&(qu.initCatmullRom(l.x,h.x,d.x,c.x,this.tension),Zu.initCatmullRom(l.y,h.y,d.y,c.y,this.tension),Qu.initCatmullRom(l.z,h.z,d.z,c.z,this.tension));return i.set(qu.calc(u),Zu.calc(u),Qu.calc(u)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new X().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Hs=class extends Ho{constructor(e=new X,t=new X,i=new X,r=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new X){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Yu(e,r.x,s.x,o.x,a.x),Yu(e,r.y,s.y,o.y,a.y),Yu(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qr=class n extends Et{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),u=Math.floor(r),l=a+1,c=u+1,h=e/a,d=t/u,p=[],g=[],y=[],m=[];for(let f=0;f<c;f++){let T=f*d-o;for(let _=0;_<l;_++){let v=_*h-s;g.push(v,-T,0),y.push(0,0,1),m.push(_/a),m.push(1-f/u)}}for(let f=0;f<u;f++)for(let T=0;T<a;T++){let _=T+l*f,v=T+l*(f+1),x=T+1+l*(f+1),w=T+1+l*f;p.push(_,v,w),p.push(v,x,w)}this.setIndex(p),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(y,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Xt=class extends xr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vh,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dl=class extends xr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pl=class extends xr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Yr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let u=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===u)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ml=class extends Yr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$u,endingEnd:$u}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],u=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ju:s=e,a=2*t-i;break;case ju:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(u===void 0)switch(this.getSettings_().endingEnd){case Ju:o=e,u=2*i-t;break;case ju:o=1,u=i+r[1]-r[0];break;default:o=e-1,u=t}let l=(i-t)*.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(u-i),this._offsetPrev=s*c,this._offsetNext=o*c}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,u=e*a,l=u-a,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-t)/(r-t),y=g*g,m=y*g,f=-d*m+2*d*y-d*g,T=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*g+1,_=(-1-p)*m+(1.5+p)*y+.5*g,v=p*m-p*y;for(let x=0;x!==a;++x)s[x]=f*o[c+x]+T*o[l+x]+_*o[u+x]+v*o[h+x];return s}},gl=class extends Yr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,u=e*a,l=u-a,c=(i-t)/(r-t),h=1-c;for(let d=0;d!==a;++d)s[d]=o[l+d]*h+o[u+d]*c;return s}},vl=class extends Yr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},kn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=el(t,this.TimeBufferType),this.values=el(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:el(e.times,Array),values:el(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ml(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Co:t=this.InterpolantFactoryMethodDiscrete;break;case ol:t=this.InterpolantFactoryMethodLinear;break;case tl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Co;case this.InterpolantFactoryMethodLinear:return ol;case this.InterpolantFactoryMethodSmooth:return tl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let u=i[a];if(typeof u=="number"&&isNaN(u)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,u),e=!1;break}if(o!==null&&o>u){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,u,o),e=!1;break}o=u}if(r!==void 0&&Yg(r))for(let a=0,u=r.length;a!==u;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===tl,s=e.length-1,o=1;for(let a=1;a<s;++a){let u=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(r)u=!0;else{let h=a*i,d=h-i,p=h+i;for(let g=0;g!==i;++g){let y=t[h+g];if(y!==t[d+g]||y!==t[p+g]){u=!0;break}}}if(u){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let p=0;p!==i;++p)t[d+p]=t[h+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,u=o*i,l=0;l!==i;++l)t[u+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=ol;br=class extends kn{constructor(e,t,i){super(e,t,i)}};br.prototype.ValueTypeName="bool";br.prototype.ValueBufferType=Array;br.prototype.DefaultInterpolation=Co;br.prototype.InterpolantFactoryMethodLinear=void 0;br.prototype.InterpolantFactoryMethodSmooth=void 0;yl=class extends kn{constructor(e,t,i,r){super(e,t,i,r)}};yl.prototype.ValueTypeName="color";xl=class extends kn{constructor(e,t,i,r){super(e,t,i,r)}};xl.prototype.ValueTypeName="number";bl=class extends Yr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,u=(i-t)/(r-t),l=e*a;for(let c=l+a;l!==c;l+=4)ji.slerpFlat(s,0,o,l-a,o,l,u);return s}},Go=class extends kn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new bl(this.times,this.values,this.getValueSize(),e)}};Go.prototype.ValueTypeName="quaternion";Go.prototype.InterpolantFactoryMethodSmooth=void 0;_r=class extends kn{constructor(e,t,i){super(e,t,i)}};_r.prototype.ValueTypeName="string";_r.prototype.ValueBufferType=Array;_r.prototype.DefaultInterpolation=Co;_r.prototype.InterpolantFactoryMethodLinear=void 0;_r.prototype.InterpolantFactoryMethodSmooth=void 0;_l=class extends kn{constructor(e,t,i,r){super(e,t,i,r)}};_l.prototype.ValueTypeName="vector";Ml=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,u,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(c){a++,s===!1&&r.onStart!==void 0&&r.onStart(c,o,a),s=!0},this.itemEnd=function(c){o++,r.onProgress!==void 0&&r.onProgress(c,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return u?u(c):c},this.setURLModifier=function(c){return u=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let p=l[h],g=l[h+1];if(p.global&&(p.lastIndex=0),p.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ep=new Ml,wl=class{constructor(e){this.manager=e!==void 0?e:Ep,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};wl.DEFAULT_MATERIAL_NAME="__DEFAULT";Gs=class extends No{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,u=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=c*this.view.offsetY,u=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sl=class extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Th="\\[\\]\\.:\\/",$g=new RegExp("["+Th+"]","g"),Ah="[^"+Th+"]",Jg="[^"+Th.replace("\\.","")+"]",jg=/((?:WC+[\/:])*)/.source.replace("WC",Ah),Kg=/(WCOD+)?/.source.replace("WCOD",Jg),e2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ah),t2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ah),n2=new RegExp("^"+jg+Kg+e2+t2+"$"),i2=["material","materials","bones","map"],th=class{constructor(e,t,i){let r=i||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($g,"")}static parseTrackName(e){let t=n2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);i2.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let u=i(a.children);if(u)return u}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}u=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(u=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=th;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];uM=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function Jp(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function o2(n){let e=new WeakMap;function t(a,u){let l=a.array,c=a.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(u,d),n.bufferData(u,l,c),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,u,l){let c=u.array,h=u.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,c);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){let g=h[d],y=h[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,h[d]=y)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){let y=h[p];n.bufferSubData(l,y.start*c.BYTES_PER_ELEMENT,c,y.start,y.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let u=e.get(a);u&&(n.deleteBuffer(u.buffer),e.delete(a))}function o(a,u){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,u));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,u),l.version=a.version}}return{get:r,remove:s,update:o}}function Vy(n,e,t,i,r,s,o){let a=new ve(0),u=s===!0?0:1,l,c,h=null,d=0,p=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function y(_){let v=!1,x=g(_);x===null?f(a,u):x&&x.isColor&&(f(x,1),v=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(_,v){let x=g(v);x&&(x.isCubeTexture||x.mapping===Wo)?(c===void 0&&(c=new st(new zs(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:jr(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),Kr.copy(v.backgroundRotation),Kr.x*=-1,Kr.y*=-1,Kr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Kr.y*=-1,Kr.z*=-1),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(zy.makeRotationFromEuler(Kr)),c.material.toneMapped=ot.getTransfer(x.colorSpace)!==ht,(h!==x||d!==x.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,p=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new st(new Qr(2,2),new ln({name:"BackgroundMaterial",uniforms:jr(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ot.getTransfer(x.colorSpace)!==ht,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,p=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function f(_,v){_.getRGB(mc,wh(n)),i.buffers.color.setClear(mc.r,mc.g,mc.b,v,o)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),u=v,f(a,u)},getClearAlpha:function(){return u},setClearAlpha:function(_){u=_,f(a,u)},render:y,addToRenderList:m,dispose:T}}function Hy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(M,A,C,P,k){let O=!1,I=h(P,C,A);s!==I&&(s=I,l(s.object)),O=p(M,P,C,k),O&&g(M,P,C,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,v(M,A,C,P),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function u(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function c(M){return n.deleteVertexArray(M)}function h(M,A,C){let P=C.wireframe===!0,k=i[M.id];k===void 0&&(k={},i[M.id]=k);let O=k[A.id];O===void 0&&(O={},k[A.id]=O);let I=O[P];return I===void 0&&(I=d(u()),O[P]=I),I}function d(M){let A=[],C=[],P=[];for(let k=0;k<t;k++)A[k]=0,C[k]=0,P[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:C,attributeDivisors:P,object:M,attributes:{},index:null}}function p(M,A,C,P){let k=s.attributes,O=A.attributes,I=0,B=C.getAttributes();for(let F in B)if(B[F].location>=0){let G=k[F],U=O[F];if(U===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(U=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(U=M.instanceColor)),G===void 0||G.attribute!==U||U&&G.data!==U.data)return!0;I++}return s.attributesNum!==I||s.index!==P}function g(M,A,C,P){let k={},O=A.attributes,I=0,B=C.getAttributes();for(let F in B)if(B[F].location>=0){let G=O[F];G===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(G=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(G=M.instanceColor));let U={};U.attribute=G,G&&G.data&&(U.data=G.data),k[F]=U,I++}s.attributes=k,s.attributesNum=I,s.index=P}function y(){let M=s.newAttributes;for(let A=0,C=M.length;A<C;A++)M[A]=0}function m(M){f(M,0)}function f(M,A){let C=s.newAttributes,P=s.enabledAttributes,k=s.attributeDivisors;C[M]=1,P[M]===0&&(n.enableVertexAttribArray(M),P[M]=1),k[M]!==A&&(n.vertexAttribDivisor(M,A),k[M]=A)}function T(){let M=s.newAttributes,A=s.enabledAttributes;for(let C=0,P=A.length;C<P;C++)A[C]!==M[C]&&(n.disableVertexAttribArray(C),A[C]=0)}function _(M,A,C,P,k,O,I){I===!0?n.vertexAttribIPointer(M,A,C,k,O):n.vertexAttribPointer(M,A,C,P,k,O)}function v(M,A,C,P){y();let k=P.attributes,O=C.getAttributes(),I=A.defaultAttributeValues;for(let B in O){let F=O[B];if(F.location>=0){let W=k[B];if(W===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(W=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(W=M.instanceColor)),W!==void 0){let G=W.normalized,U=W.itemSize,re=e.get(W);if(re===void 0)continue;let me=re.buffer,J=re.type,ne=re.bytesPerElement,q=J===n.INT||J===n.UNSIGNED_INT||W.gpuType===Fl;if(W.isInterleavedBufferAttribute){let V=W.data,H=V.stride,he=W.offset;if(V.isInstancedInterleavedBuffer){for(let K=0;K<F.locationSize;K++)f(F.location+K,V.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let K=0;K<F.locationSize;K++)m(F.location+K);n.bindBuffer(n.ARRAY_BUFFER,me);for(let K=0;K<F.locationSize;K++)_(F.location+K,U/F.locationSize,J,G,H*ne,(he+U/F.locationSize*K)*ne,q)}else{if(W.isInstancedBufferAttribute){for(let V=0;V<F.locationSize;V++)f(F.location+V,W.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let V=0;V<F.locationSize;V++)m(F.location+V);n.bindBuffer(n.ARRAY_BUFFER,me);for(let V=0;V<F.locationSize;V++)_(F.location+V,U/F.locationSize,J,G,U*ne,U/F.locationSize*V*ne,q)}}else if(I!==void 0){let G=I[B];if(G!==void 0)switch(G.length){case 2:n.vertexAttrib2fv(F.location,G);break;case 3:n.vertexAttrib3fv(F.location,G);break;case 4:n.vertexAttrib4fv(F.location,G);break;default:n.vertexAttrib1fv(F.location,G)}}}}T()}function x(){E();for(let M in i){let A=i[M];for(let C in A){let P=A[C];for(let k in P)c(P[k].object),delete P[k];delete A[C]}delete i[M]}}function w(M){if(i[M.id]===void 0)return;let A=i[M.id];for(let C in A){let P=A[C];for(let k in P)c(P[k].object),delete P[k];delete A[C]}delete i[M.id]}function S(M){for(let A in i){let C=i[A];if(C[M.id]===void 0)continue;let P=C[M.id];for(let k in P)c(P[k].object),delete P[k];delete C[M.id]}}function E(){b(),o=!0,s!==r&&(s=r,l(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:b,dispose:x,releaseStatesOfGeometry:w,releaseStatesOfProgram:S,initAttributes:y,enableAttribute:m,disableUnusedAttributes:T}}function Gy(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let p=0;for(let g=0;g<h;g++)p+=c[g];t.update(p,i,1)}function u(l,c,h,d){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],c[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,c,0,d,0,h);let g=0;for(let y=0;y<h;y++)g+=c[y]*d[y];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=u}function Wy(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(S){return!(S!==Qn&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let E=S===Xs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Ei&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Ci&&!E)}function u(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",c=u(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),x=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:u,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:T,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:x,maxSamples:w}}function Xy(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Si,a=new Je,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||i!==0||r;return r=d,i=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,p){let g=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,f=n.get(h);if(!r||g===null||g.length===0||s&&!m)s?c(null):l();else{let T=s?0:i,_=T*4,v=f.clippingState||null;u.value=v,v=c(g,d,_,p);for(let x=0;x!==_;++x)v[x]=t[x];f.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=T}};function l(){u.value!==t&&(u.value=t,u.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(h,d,p,g){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=u.value,g!==!0||m===null){let f=p+y*4,T=d.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<f)&&(m=new Float32Array(f));for(let _=0,v=p;_!==y;++_,v+=4)o.copy(h[_]).applyMatrix4(T,a),o.normal.toArray(m,v),m[v+3]=o.constant}u.value=m,u.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function qy(n){let e=new WeakMap;function t(o,a){return a===kl?o.mapping=$r:a===Il&&(o.mapping=Jr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===kl||a===Il)if(e.has(o)){let u=e.get(o).texture;return t(u,o.mapping)}else{let u=o.image;if(u&&u.height>0){let l=new fl(u.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let u=e.get(a);u!==void 0&&(e.delete(a),u.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}function Qy(n){let e=[],t=[],i=[],r=n,s=n-$s+1+Cp.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let u=1/a;o>n-$s?u=Cp[o-n+$s-1]:o===0&&(u=0),i.push(u);let l=1/(a-2),c=-l,h=1+l,d=[c,c,h,c,h,h,c,c,h,h,c,h],p=6,g=6,y=3,m=2,f=1,T=new Float32Array(y*g*p),_=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let w=0;w<p;w++){let S=w%3*2/3-1,E=w>2?0:-1,b=[S,E,0,S+2/3,E,0,S+2/3,E+1,0,S,E,0,S+2/3,E+1,0,S,E+1,0];T.set(b,y*g*w),_.set(d,m*g*w);let M=[w,w,w,w,w,w];v.set(M,f*g*w)}let x=new Et;x.setAttribute("position",new Ut(T,y)),x.setAttribute("uv",new Ut(_,m)),x.setAttribute("faceIndex",new Ut(v,f)),e.push(x),r>$s&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Pp(n,e,t){let i=new Zn(n,e,t);return i.texture.mapping=Wo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function gc(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Yy(n,e,t){let i=new Float32Array(ns),r=new X(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:ns,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Gh(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function kp(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gh(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Ip(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Gh(){return`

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
	`}function $y(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let u=a.mapping,l=u===kl||u===Il,c=u===$r||u===Jr;if(l||c){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new yc(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return l&&p&&p.height>0||c&&p&&r(p)?(t===null&&(t=new yc(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let u=0,l=6;for(let c=0;c<l;c++)a[c]!==void 0&&u++;return u===l}function s(a){let u=a.target;u.removeEventListener("dispose",s);let l=e.get(u);l!==void 0&&(e.delete(u),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Jy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Us("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function jy(n,e,t,i){let r={},s=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];let p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function u(h){let d=h.attributes;for(let p in d)e.update(d[p],n.ARRAY_BUFFER)}function l(h){let d=[],p=h.index,g=h.attributes.position,y=0;if(p!==null){let T=p.array;y=p.version;for(let _=0,v=T.length;_<v;_+=3){let x=T[_+0],w=T[_+1],S=T[_+2];d.push(x,w,w,S,S,x)}}else if(g!==void 0){let T=g.array;y=g.version;for(let _=0,v=T.length/3-1;_<v;_+=3){let x=_+0,w=_+1,S=_+2;d.push(x,w,w,S,S,x)}}else return;let m=new(Mh(d)?Fo:Do)(d,1);m.version=y;let f=s.get(h);f&&e.remove(f),s.set(h,m)}function c(h){let d=s.get(h);if(d){let p=h.index;p!==null&&d.version<p.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:u,getWireframeAttribute:c}}function Ky(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function u(d,p){n.drawElements(i,p,s,d*o),t.update(p,i,1)}function l(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,s,d*o,g),t.update(p,i,g))}function c(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function h(d,p,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/o,p[f],y[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,y,0,g);let f=0;for(let T=0;T<g;T++)f+=p[T]*y[T];t.update(f,i,1)}}this.setMode=r,this.setIndex=a,this.render=u,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=h}function ex(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function tx(n,e,t){let i=new WeakMap,r=new At;function s(o,a,u){let l=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,d=i.get(a);if(d===void 0||d.count!==h){let b=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],_=0;p===!0&&(_=1),g===!0&&(_=2),y===!0&&(_=3);let v=a.attributes.position.count*_,x=1;v>e.maxTextureSize&&(x=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*x*4*h),S=new ko(w,v,x,h);S.type=Ci,S.needsUpdate=!0;let E=_*4;for(let M=0;M<h;M++){let A=m[M],C=f[M],P=T[M],k=v*x*4*M;for(let O=0;O<A.count;O++){let I=O*E;p===!0&&(r.fromBufferAttribute(A,O),w[k+I+0]=r.x,w[k+I+1]=r.y,w[k+I+2]=r.z,w[k+I+3]=0),g===!0&&(r.fromBufferAttribute(C,O),w[k+I+4]=r.x,w[k+I+5]=r.y,w[k+I+6]=r.z,w[k+I+7]=0),y===!0&&(r.fromBufferAttribute(P,O),w[k+I+8]=r.x,w[k+I+9]=r.y,w[k+I+10]=r.z,w[k+I+11]=P.itemSize===4?r.w:1)}}d={count:h,texture:S,size:new at(v,x)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)u.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let y=0;y<l.length;y++)p+=l[y];let g=a.morphTargetsRelative?1:1-p;u.getUniforms().setValue(n,"morphTargetBaseInfluence",g),u.getUniforms().setValue(n,"morphTargetInfluences",l)}u.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),u.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function nx(n,e,t,i){let r=new WeakMap;function s(u){let l=i.render.frame,c=u.geometry,h=e.get(u,c);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),u.isInstancedMesh&&(u.hasEventListener("dispose",a)===!1&&u.addEventListener("dispose",a),r.get(u)!==l&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),r.set(u,l))),u.isSkinnedMesh){let d=u.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return h}function o(){r=new WeakMap}function a(u){let l=u.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}function js(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Fp[r];if(s===void 0&&(s=new Float32Array(r),Fp[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Ot(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function bc(n,e){let t=Np[e];t===void 0&&(t=new Int32Array(e),Np[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ix(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function rx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2fv(this.addr,e),zt(t,e)}}function sx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;n.uniform3fv(this.addr,e),zt(t,e)}}function ox(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4fv(this.addr,e),zt(t,e)}}function ax(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,i))return;Op.set(i),n.uniformMatrix2fv(this.addr,!1,Op),zt(t,i)}}function lx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,i))return;Bp.set(i),n.uniformMatrix3fv(this.addr,!1,Bp),zt(t,i)}}function cx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,i))return;Up.set(i),n.uniformMatrix4fv(this.addr,!1,Up),zt(t,i)}}function ux(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function hx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2iv(this.addr,e),zt(t,e)}}function fx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3iv(this.addr,e),zt(t,e)}}function dx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4iv(this.addr,e),zt(t,e)}}function px(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function mx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2uiv(this.addr,e),zt(t,e)}}function gx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3uiv(this.addr,e),zt(t,e)}}function vx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4uiv(this.addr,e),zt(t,e)}}function yx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Dp.compareFunction=yh,s=Dp):s=jp,t.setTexture2D(e||s,r)}function xx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||em,r)}function bx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||tm,r)}function _x(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Kp,r)}function Mx(n){switch(n){case 5126:return ix;case 35664:return rx;case 35665:return sx;case 35666:return ox;case 35674:return ax;case 35675:return lx;case 35676:return cx;case 5124:case 35670:return ux;case 35667:case 35671:return hx;case 35668:case 35672:return fx;case 35669:case 35673:return dx;case 5125:return px;case 36294:return mx;case 36295:return gx;case 36296:return vx;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return xx;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return _x}}function wx(n,e){n.uniform1fv(this.addr,e)}function Sx(n,e){let t=js(e,this.size,2);n.uniform2fv(this.addr,t)}function Tx(n,e){let t=js(e,this.size,3);n.uniform3fv(this.addr,t)}function Ax(n,e){let t=js(e,this.size,4);n.uniform4fv(this.addr,t)}function Ex(n,e){let t=js(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Cx(n,e){let t=js(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Rx(n,e){let t=js(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Lx(n,e){n.uniform1iv(this.addr,e)}function Px(n,e){n.uniform2iv(this.addr,e)}function kx(n,e){n.uniform3iv(this.addr,e)}function Ix(n,e){n.uniform4iv(this.addr,e)}function Dx(n,e){n.uniform1uiv(this.addr,e)}function Fx(n,e){n.uniform2uiv(this.addr,e)}function Nx(n,e){n.uniform3uiv(this.addr,e)}function Ux(n,e){n.uniform4uiv(this.addr,e)}function Bx(n,e,t){let i=this.cache,r=e.length,s=bc(t,r);Ot(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||jp,s[o])}function Ox(n,e,t){let i=this.cache,r=e.length,s=bc(t,r);Ot(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||em,s[o])}function zx(n,e,t){let i=this.cache,r=e.length,s=bc(t,r);Ot(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||tm,s[o])}function Vx(n,e,t){let i=this.cache,r=e.length,s=bc(t,r);Ot(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Kp,s[o])}function Hx(n){switch(n){case 5126:return wx;case 35664:return Sx;case 35665:return Tx;case 35666:return Ax;case 35674:return Ex;case 35675:return Cx;case 35676:return Rx;case 5124:case 35670:return Lx;case 35667:case 35671:return Px;case 35668:case 35672:return kx;case 35669:case 35673:return Ix;case 5125:return Dx;case 36294:return Fx;case 36295:return Nx;case 36296:return Ux;case 35678:case 36198:case 36298:case 36306:case 35682:return Bx;case 35679:case 36299:case 36307:return Ox;case 35680:case 36300:case 36308:case 36293:return zx;case 36289:case 36303:case 36311:case 36292:return Vx}}function zp(n,e){n.seq.push(e),n.map[e.id]=e}function Gx(n,e,t){let i=n.name,r=i.length;for(Dh.lastIndex=0;;){let s=Dh.exec(i),o=Dh.lastIndex,a=s[1],u=s[2]==="]",l=s[3];if(u&&(a=a|0),l===void 0||l==="["&&o+2===r){zp(t,l===void 0?new Fh(a,n,e):new Nh(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Uh(a),zp(t,h)),t=h}}}function Vp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function qx(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function Zx(n){ot._getMatrix(Hp,ot.workingColorSpace,n);let e=`mat3( ${Hp.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case Ro:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Gp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+qx(n.getShaderSource(e),a)}else return s}function Qx(n,e){let t=Zx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Yx(n,e){let t;switch(e){case sp:t="Linear";break;case op:t="Reinhard";break;case ap:t="Cineon";break;case lp:t="ACESFilmic";break;case up:t="AgX";break;case hp:t="Neutral";break;case cp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function $x(){ot.getLuminanceCoefficients(vc);let n=vc.x.toFixed(4),e=vc.y.toFixed(4),t=vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($o).join(`
`)}function jx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Kx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function $o(n){return n!==""}function Wp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Bh(n){return n.replace(eb,nb)}function nb(n,e){let t=Ke[e];if(t===void 0){let i=tb.get(e);if(i!==void 0)t=Ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Bh(t)}function qp(n){return n.replace(ib,rb)}function rb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Zp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function sb(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ih?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Bd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ti&&(e="SHADOWMAP_TYPE_VSM"),e}function ob(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case $r:case Jr:e="ENVMAP_TYPE_CUBE";break;case Wo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ab(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Jr&&(e="ENVMAP_MODE_REFRACTION"),e}function lb(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ah:e="ENVMAP_BLENDING_MULTIPLY";break;case ip:e="ENVMAP_BLENDING_MIX";break;case rp:e="ENVMAP_BLENDING_ADD";break}return e}function cb(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function ub(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,u=sb(t),l=ob(t),c=ab(t),h=lb(t),d=cb(t),p=Jx(t),g=jx(s),y=r.createProgram(),m,f,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($o).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($o).join(`
`),f.length>0&&(f+=`
`)):(m=[Zp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($o).join(`
`),f=[Zp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ki?"#define TONE_MAPPING":"",t.toneMapping!==Ki?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Ki?Yx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,Qx("linearToOutputTexel",t.outputColorSpace),$x(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($o).join(`
`)),o=Bh(o),o=Wp(o,t),o=Xp(o,t),a=Bh(a),a=Wp(a,t),a=Xp(a,t),o=qp(o),a=qp(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=T+m+o,v=T+f+a,x=Vp(r,r.VERTEX_SHADER,_),w=Vp(r,r.FRAGMENT_SHADER,v);r.attachShader(y,x),r.attachShader(y,w),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function S(A){if(n.debug.checkShaderErrors){let C=r.getProgramInfoLog(y)||"",P=r.getShaderInfoLog(x)||"",k=r.getShaderInfoLog(w)||"",O=C.trim(),I=P.trim(),B=k.trim(),F=!0,W=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,y,x,w);else{let G=Gp(r,x,"vertex"),U=Gp(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+G+`
`+U)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(I===""||B==="")&&(W=!1);W&&(A.diagnostics={runnable:F,programLog:O,vertexShader:{log:I,prefix:m},fragmentShader:{log:B,prefix:f}})}r.deleteShader(x),r.deleteShader(w),E=new Js(r,y),b=Kx(r,y)}let E;this.getUniforms=function(){return E===void 0&&S(this),E};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(y,Wx)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xx++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=x,this.fragmentShader=w,this}function fb(n,e,t,i,r,s,o){let a=new Io,u=new Oh,l=new Set,c=[],h=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,M,A,C,P){let k=C.fog,O=P.geometry,I=b.isMeshStandardMaterial?C.environment:null,B=(b.isMeshStandardMaterial?t:e).get(b.envMap||I),F=B&&B.mapping===Wo?B.image.height:null,W=g[b.type];b.precision!==null&&(p=r.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let G=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,U=G!==void 0?G.length:0,re=0;O.morphAttributes.position!==void 0&&(re=1),O.morphAttributes.normal!==void 0&&(re=2),O.morphAttributes.color!==void 0&&(re=3);let me,J,ne,q;if(W){let Qe=Ri[W];me=Qe.vertexShader,J=Qe.fragmentShader}else me=b.vertexShader,J=b.fragmentShader,u.update(b),ne=u.getVertexShaderID(b),q=u.getFragmentShaderID(b);let V=n.getRenderTarget(),H=n.state.buffers.depth.getReversed(),he=P.isInstancedMesh===!0,K=P.isBatchedMesh===!0,pe=!!b.map,qe=!!b.matcap,N=!!B,Le=!!b.aoMap,Ee=!!b.lightMap,De=!!b.bumpMap,Te=!!b.normalMap,$e=!!b.displacementMap,xe=!!b.emissiveMap,ze=!!b.metalnessMap,vt=!!b.roughnessMap,mt=b.anisotropy>0,D=b.clearcoat>0,R=b.dispersion>0,j=b.iridescence>0,se=b.sheen>0,de=b.transmission>0,ce=mt&&!!b.anisotropyMap,Ue=D&&!!b.clearcoatMap,be=D&&!!b.clearcoatNormalMap,Fe=D&&!!b.clearcoatRoughnessMap,Be=j&&!!b.iridescenceMap,_e=j&&!!b.iridescenceThicknessMap,Ce=se&&!!b.sheenColorMap,Q=se&&!!b.sheenRoughnessMap,ee=!!b.specularMap,te=!!b.specularColorMap,ge=!!b.specularIntensityMap,z=de&&!!b.transmissionMap,ue=de&&!!b.thicknessMap,fe=!!b.gradientMap,we=!!b.alphaMap,ae=b.alphaTest>0,ie=!!b.alphaHash,Se=!!b.extensions,Oe=Ki;b.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Oe=n.toneMapping);let Ve={shaderID:W,shaderType:b.type,shaderName:b.name,vertexShader:me,fragmentShader:J,defines:b.defines,customVertexShaderID:ne,customFragmentShaderID:q,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:K,batchingColor:K&&P._colorsTexture!==null,instancing:he,instancingColor:he&&P.instanceColor!==null,instancingMorph:he&&P.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:V===null?n.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Zr,alphaToCoverage:!!b.alphaToCoverage,map:pe,matcap:qe,envMap:N,envMapMode:N&&B.mapping,envMapCubeUVHeight:F,aoMap:Le,lightMap:Ee,bumpMap:De,normalMap:Te,displacementMap:d&&$e,emissiveMap:xe,normalMapObjectSpace:Te&&b.normalMapType===mp,normalMapTangentSpace:Te&&b.normalMapType===vh,metalnessMap:ze,roughnessMap:vt,anisotropy:mt,anisotropyMap:ce,clearcoat:D,clearcoatMap:Ue,clearcoatNormalMap:be,clearcoatRoughnessMap:Fe,dispersion:R,iridescence:j,iridescenceMap:Be,iridescenceThicknessMap:_e,sheen:se,sheenColorMap:Ce,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:te,specularIntensityMap:ge,transmission:de,transmissionMap:z,thicknessMap:ue,gradientMap:fe,opaque:b.transparent===!1&&b.blending===Xr&&b.alphaToCoverage===!1,alphaMap:we,alphaTest:ae,alphaHash:ie,combine:b.combine,mapUv:pe&&y(b.map.channel),aoMapUv:Le&&y(b.aoMap.channel),lightMapUv:Ee&&y(b.lightMap.channel),bumpMapUv:De&&y(b.bumpMap.channel),normalMapUv:Te&&y(b.normalMap.channel),displacementMapUv:$e&&y(b.displacementMap.channel),emissiveMapUv:xe&&y(b.emissiveMap.channel),metalnessMapUv:ze&&y(b.metalnessMap.channel),roughnessMapUv:vt&&y(b.roughnessMap.channel),anisotropyMapUv:ce&&y(b.anisotropyMap.channel),clearcoatMapUv:Ue&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:be&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:Q&&y(b.sheenRoughnessMap.channel),specularMapUv:ee&&y(b.specularMap.channel),specularColorMapUv:te&&y(b.specularColorMap.channel),specularIntensityMapUv:ge&&y(b.specularIntensityMap.channel),transmissionMapUv:z&&y(b.transmissionMap.channel),thicknessMapUv:ue&&y(b.thicknessMap.channel),alphaMapUv:we&&y(b.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Te||mt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!O.attributes.uv&&(pe||we),fog:!!k,useFog:b.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:H,skinning:P.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:re,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Oe,decodeVideoTexture:pe&&b.map.isVideoTexture===!0&&ot.getTransfer(b.map.colorSpace)===ht,decodeVideoTextureEmissive:xe&&b.emissiveMap.isVideoTexture===!0&&ot.getTransfer(b.emissiveMap.colorSpace)===ht,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ft,flipSided:b.side===cn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Se&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&b.extensions.multiDraw===!0||K)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function f(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let A in b.defines)M.push(A),M.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(T(M,b),_(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function T(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function _(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let M=g[b.type],A;if(M){let C=Ri[M];A=Ap.clone(C.uniforms)}else A=b.uniforms;return A}function x(b,M){let A;for(let C=0,P=c.length;C<P;C++){let k=c[C];if(k.cacheKey===M){A=k,++A.usedTimes;break}}return A===void 0&&(A=new ub(n,M,b,s),c.push(A)),A}function w(b){if(--b.usedTimes===0){let M=c.indexOf(b);c[M]=c[c.length-1],c.pop(),b.destroy()}}function S(b){u.remove(b)}function E(){u.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:x,releaseProgram:w,releaseShaderCache:S,programs:c,dispose:E}}function db(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,u){n.get(o)[a]=u}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function pb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Qp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Yp(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h,d,p,g,y,m){let f=n[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:g,renderOrder:h.renderOrder,z:y,group:m},n[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=y,f.group=m),e++,f}function a(h,d,p,g,y,m){let f=o(h,d,p,g,y,m);p.transmission>0?i.push(f):p.transparent===!0?r.push(f):t.push(f)}function u(h,d,p,g,y,m){let f=o(h,d,p,g,y,m);p.transmission>0?i.unshift(f):p.transparent===!0?r.unshift(f):t.unshift(f)}function l(h,d){t.length>1&&t.sort(h||pb),i.length>1&&i.sort(d||Qp),r.length>1&&r.sort(d||Qp)}function c(){for(let h=e,d=n.length;h<d;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:u,finish:c,sort:l}}function mb(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Yp,n.set(i,[o])):r>=s.length?(o=new Yp,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function gb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new ve};break;case"SpotLight":t={position:new X,direction:new X,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":t={color:new ve,position:new X,halfWidth:new X,halfHeight:new X};break}return n[e.id]=t,t}}}function vb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function xb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function bb(n){let e=new gb,t=vb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new X);let r=new X,s=new Pt,o=new Pt;function a(l){let c=0,h=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,g=0,y=0,m=0,f=0,T=0,_=0,v=0,x=0,w=0,S=0;l.sort(xb);for(let b=0,M=l.length;b<M;b++){let A=l[b],C=A.color,P=A.intensity,k=A.distance,O=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)c+=C.r*P,h+=C.g*P,d+=C.b*P;else if(A.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(A.sh.coefficients[I],P);S++}else if(A.isDirectionalLight){let I=e.get(A);if(I.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let B=A.shadow,F=t.get(A);F.shadowIntensity=B.intensity,F.shadowBias=B.bias,F.shadowNormalBias=B.normalBias,F.shadowRadius=B.radius,F.shadowMapSize=B.mapSize,i.directionalShadow[p]=F,i.directionalShadowMap[p]=O,i.directionalShadowMatrix[p]=A.shadow.matrix,T++}i.directional[p]=I,p++}else if(A.isSpotLight){let I=e.get(A);I.position.setFromMatrixPosition(A.matrixWorld),I.color.copy(C).multiplyScalar(P),I.distance=k,I.coneCos=Math.cos(A.angle),I.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),I.decay=A.decay,i.spot[y]=I;let B=A.shadow;if(A.map&&(i.spotLightMap[x]=A.map,x++,B.updateMatrices(A),A.castShadow&&w++),i.spotLightMatrix[y]=B.matrix,A.castShadow){let F=t.get(A);F.shadowIntensity=B.intensity,F.shadowBias=B.bias,F.shadowNormalBias=B.normalBias,F.shadowRadius=B.radius,F.shadowMapSize=B.mapSize,i.spotShadow[y]=F,i.spotShadowMap[y]=O,v++}y++}else if(A.isRectAreaLight){let I=e.get(A);I.color.copy(C).multiplyScalar(P),I.halfWidth.set(A.width*.5,0,0),I.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=I,m++}else if(A.isPointLight){let I=e.get(A);if(I.color.copy(A.color).multiplyScalar(A.intensity),I.distance=A.distance,I.decay=A.decay,A.castShadow){let B=A.shadow,F=t.get(A);F.shadowIntensity=B.intensity,F.shadowBias=B.bias,F.shadowNormalBias=B.normalBias,F.shadowRadius=B.radius,F.shadowMapSize=B.mapSize,F.shadowCameraNear=B.camera.near,F.shadowCameraFar=B.camera.far,i.pointShadow[g]=F,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=A.shadow.matrix,_++}i.point[g]=I,g++}else if(A.isHemisphereLight){let I=e.get(A);I.skyColor.copy(A.color).multiplyScalar(P),I.groundColor.copy(A.groundColor).multiplyScalar(P),i.hemi[f]=I,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=d;let E=i.hash;(E.directionalLength!==p||E.pointLength!==g||E.spotLength!==y||E.rectAreaLength!==m||E.hemiLength!==f||E.numDirectionalShadows!==T||E.numPointShadows!==_||E.numSpotShadows!==v||E.numSpotMaps!==x||E.numLightProbes!==S)&&(i.directional.length=p,i.spot.length=y,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=v+x-w,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=S,E.directionalLength=p,E.pointLength=g,E.spotLength=y,E.rectAreaLength=m,E.hemiLength=f,E.numDirectionalShadows=T,E.numPointShadows=_,E.numSpotShadows=v,E.numSpotMaps=x,E.numLightProbes=S,i.version=yb++)}function u(l,c){let h=0,d=0,p=0,g=0,y=0,m=c.matrixWorldInverse;for(let f=0,T=l.length;f<T;f++){let _=l[f];if(_.isDirectionalLight){let v=i.directional[h];v.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),h++}else if(_.isSpotLight){let v=i.spot[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(_.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let v=i.hemi[y];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),y++}}}return{setup:a,setupView:u,state:i}}function $p(n){let e=new bb(n),t=[],i=[];function r(c){l.camera=c,t.length=0,i.length=0}function s(c){t.push(c)}function o(c){i.push(c)}function a(){e.setup(t)}function u(c){e.setupView(t,c)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:u,pushLight:s,pushShadow:o}}function _b(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new $p(n),e.set(r,[a])):s>=o.length?(a=new $p(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function Sb(n,e,t){let i=new Oo,r=new at,s=new at,o=new At,a=new dl({depthPacking:pp}),u=new pl,l={},c=t.maxTextureSize,h={[$i]:cn,[cn]:$i,[ft]:ft},d=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:Mb,fragmentShader:wb}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Et;g.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new st(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ih;let f=this.type;this.render=function(w,S,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let b=n.getRenderTarget(),M=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),C=n.state;C.setBlending(hi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let P=f!==Ti&&this.type===Ti,k=f===Ti&&this.type!==Ti;for(let O=0,I=w.length;O<I;O++){let B=w[O],F=B.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);let W=F.getFrameExtents();if(r.multiply(W),s.copy(F.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/W.x),r.x=s.x*W.x,F.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/W.y),r.y=s.y*W.y,F.mapSize.y=s.y)),F.map===null||P===!0||k===!0){let U=this.type!==Ti?{minFilter:qn,magFilter:qn}:{};F.map!==null&&F.map.dispose(),F.map=new Zn(r.x,r.y,U),F.map.texture.name=B.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();let G=F.getViewportCount();for(let U=0;U<G;U++){let re=F.getViewport(U);o.set(s.x*re.x,s.y*re.y,s.x*re.z,s.y*re.w),C.viewport(o),F.updateMatrices(B,U),i=F.getFrustum(),v(S,E,F.camera,B,this.type)}F.isPointLightShadow!==!0&&this.type===Ti&&T(F,E),F.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(b,M,A)};function T(w,S){let E=e.update(y);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Zn(r.x,r.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(S,null,E,d,y,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(S,null,E,p,y,null)}function _(w,S,E,b){let M=null,A=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)M=A;else if(M=E.isPointLight===!0?u:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let C=M.uuid,P=S.uuid,k=l[C];k===void 0&&(k={},l[C]=k);let O=k[P];O===void 0&&(O=M.clone(),k[P]=O,S.addEventListener("dispose",x)),M=O}if(M.visible=S.visible,M.wireframe=S.wireframe,b===Ti?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:h[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,E.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let C=n.properties.get(M);C.light=E}return M}function v(w,S,E,b,M){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Ti)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let P=e.update(w),k=w.material;if(Array.isArray(k)){let O=P.groups;for(let I=0,B=O.length;I<B;I++){let F=O[I],W=k[F.materialIndex];if(W&&W.visible){let G=_(w,W,b,M);w.onBeforeShadow(n,w,S,E,P,G,F),n.renderBufferDirect(E,null,P,G,w,F),w.onAfterShadow(n,w,S,E,P,G,F)}}}else if(k.visible){let O=_(w,k,b,M);w.onBeforeShadow(n,w,S,E,P,O,null),n.renderBufferDirect(E,null,P,O,w,null),w.onAfterShadow(n,w,S,E,P,O,null)}}let C=w.children;for(let P=0,k=C.length;P<k;P++)v(C[P],S,E,b,M)}function x(w){w.target.removeEventListener("dispose",x);for(let E in l){let b=l[E],M=w.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}function Ab(n,e){function t(){let z=!1,ue=new At,fe=null,we=new At(0,0,0,0);return{setMask:function(ae){fe!==ae&&!z&&(n.colorMask(ae,ae,ae,ae),fe=ae)},setLocked:function(ae){z=ae},setClear:function(ae,ie,Se,Oe,Ve){Ve===!0&&(ae*=Oe,ie*=Oe,Se*=Oe),ue.set(ae,ie,Se,Oe),we.equals(ue)===!1&&(n.clearColor(ae,ie,Se,Oe),we.copy(ue))},reset:function(){z=!1,fe=null,we.set(-1,0,0,0)}}}function i(){let z=!1,ue=!1,fe=null,we=null,ae=null;return{setReversed:function(ie){if(ue!==ie){let Se=e.get("EXT_clip_control");ie?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),ue=ie;let Oe=ae;ae=null,this.setClear(Oe)}},getReversed:function(){return ue},setTest:function(ie){ie?V(n.DEPTH_TEST):H(n.DEPTH_TEST)},setMask:function(ie){fe!==ie&&!z&&(n.depthMask(ie),fe=ie)},setFunc:function(ie){if(ue&&(ie=Tb[ie]),we!==ie){switch(ie){case Tl:n.depthFunc(n.NEVER);break;case Al:n.depthFunc(n.ALWAYS);break;case El:n.depthFunc(n.LESS);break;case qr:n.depthFunc(n.LEQUAL);break;case Cl:n.depthFunc(n.EQUAL);break;case Rl:n.depthFunc(n.GEQUAL);break;case Ll:n.depthFunc(n.GREATER);break;case Pl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}we=ie}},setLocked:function(ie){z=ie},setClear:function(ie){ae!==ie&&(ue&&(ie=1-ie),n.clearDepth(ie),ae=ie)},reset:function(){z=!1,fe=null,we=null,ae=null,ue=!1}}}function r(){let z=!1,ue=null,fe=null,we=null,ae=null,ie=null,Se=null,Oe=null,Ve=null;return{setTest:function(Qe){z||(Qe?V(n.STENCIL_TEST):H(n.STENCIL_TEST))},setMask:function(Qe){ue!==Qe&&!z&&(n.stencilMask(Qe),ue=Qe)},setFunc:function(Qe,bt,kt){(fe!==Qe||we!==bt||ae!==kt)&&(n.stencilFunc(Qe,bt,kt),fe=Qe,we=bt,ae=kt)},setOp:function(Qe,bt,kt){(ie!==Qe||Se!==bt||Oe!==kt)&&(n.stencilOp(Qe,bt,kt),ie=Qe,Se=bt,Oe=kt)},setLocked:function(Qe){z=Qe},setClear:function(Qe){Ve!==Qe&&(n.clearStencil(Qe),Ve=Qe)},reset:function(){z=!1,ue=null,fe=null,we=null,ae=null,ie=null,Se=null,Oe=null,Ve=null}}}let s=new t,o=new i,a=new r,u=new WeakMap,l=new WeakMap,c={},h={},d=new WeakMap,p=[],g=null,y=!1,m=null,f=null,T=null,_=null,v=null,x=null,w=null,S=new ve(0,0,0),E=0,b=!1,M=null,A=null,C=null,P=null,k=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,B=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(F)[1]),I=B>=1):F.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),I=B>=2);let W=null,G={},U=n.getParameter(n.SCISSOR_BOX),re=n.getParameter(n.VIEWPORT),me=new At().fromArray(U),J=new At().fromArray(re);function ne(z,ue,fe,we){let ae=new Uint8Array(4),ie=n.createTexture();n.bindTexture(z,ie),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Se=0;Se<fe;Se++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(ue,0,n.RGBA,1,1,we,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(ue+Se,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return ie}let q={};q[n.TEXTURE_2D]=ne(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(n.DEPTH_TEST),o.setFunc(qr),De(!1),Te(nh),V(n.CULL_FACE),Le(hi);function V(z){c[z]!==!0&&(n.enable(z),c[z]=!0)}function H(z){c[z]!==!1&&(n.disable(z),c[z]=!1)}function he(z,ue){return h[z]!==ue?(n.bindFramebuffer(z,ue),h[z]=ue,z===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ue),z===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ue),!0):!1}function K(z,ue){let fe=p,we=!1;if(z){fe=d.get(ue),fe===void 0&&(fe=[],d.set(ue,fe));let ae=z.textures;if(fe.length!==ae.length||fe[0]!==n.COLOR_ATTACHMENT0){for(let ie=0,Se=ae.length;ie<Se;ie++)fe[ie]=n.COLOR_ATTACHMENT0+ie;fe.length=ae.length,we=!0}}else fe[0]!==n.BACK&&(fe[0]=n.BACK,we=!0);we&&n.drawBuffers(fe)}function pe(z){return g!==z?(n.useProgram(z),g=z,!0):!1}let qe={[vr]:n.FUNC_ADD,[zd]:n.FUNC_SUBTRACT,[Vd]:n.FUNC_REVERSE_SUBTRACT};qe[Hd]=n.MIN,qe[Gd]=n.MAX;let N={[Wd]:n.ZERO,[Xd]:n.ONE,[qd]:n.SRC_COLOR,[nl]:n.SRC_ALPHA,[jd]:n.SRC_ALPHA_SATURATE,[$d]:n.DST_COLOR,[Qd]:n.DST_ALPHA,[Zd]:n.ONE_MINUS_SRC_COLOR,[il]:n.ONE_MINUS_SRC_ALPHA,[Jd]:n.ONE_MINUS_DST_COLOR,[Yd]:n.ONE_MINUS_DST_ALPHA,[Kd]:n.CONSTANT_COLOR,[ep]:n.ONE_MINUS_CONSTANT_COLOR,[tp]:n.CONSTANT_ALPHA,[np]:n.ONE_MINUS_CONSTANT_ALPHA};function Le(z,ue,fe,we,ae,ie,Se,Oe,Ve,Qe){if(z===hi){y===!0&&(H(n.BLEND),y=!1);return}if(y===!1&&(V(n.BLEND),y=!0),z!==Od){if(z!==m||Qe!==b){if((f!==vr||v!==vr)&&(n.blendEquation(n.FUNC_ADD),f=vr,v=vr),Qe)switch(z){case Xr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rh:n.blendFunc(n.ONE,n.ONE);break;case sh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case oh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Xr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case sh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}T=null,_=null,x=null,w=null,S.set(0,0,0),E=0,m=z,b=Qe}return}ae=ae||ue,ie=ie||fe,Se=Se||we,(ue!==f||ae!==v)&&(n.blendEquationSeparate(qe[ue],qe[ae]),f=ue,v=ae),(fe!==T||we!==_||ie!==x||Se!==w)&&(n.blendFuncSeparate(N[fe],N[we],N[ie],N[Se]),T=fe,_=we,x=ie,w=Se),(Oe.equals(S)===!1||Ve!==E)&&(n.blendColor(Oe.r,Oe.g,Oe.b,Ve),S.copy(Oe),E=Ve),m=z,b=!1}function Ee(z,ue){z.side===ft?H(n.CULL_FACE):V(n.CULL_FACE);let fe=z.side===cn;ue&&(fe=!fe),De(fe),z.blending===Xr&&z.transparent===!1?Le(hi):Le(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);let we=z.stencilWrite;a.setTest(we),we&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),xe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?V(n.SAMPLE_ALPHA_TO_COVERAGE):H(n.SAMPLE_ALPHA_TO_COVERAGE)}function De(z){M!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),M=z)}function Te(z){z!==Nd?(V(n.CULL_FACE),z!==A&&(z===nh?n.cullFace(n.BACK):z===Ud?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):H(n.CULL_FACE),A=z}function $e(z){z!==C&&(I&&n.lineWidth(z),C=z)}function xe(z,ue,fe){z?(V(n.POLYGON_OFFSET_FILL),(P!==ue||k!==fe)&&(n.polygonOffset(ue,fe),P=ue,k=fe)):H(n.POLYGON_OFFSET_FILL)}function ze(z){z?V(n.SCISSOR_TEST):H(n.SCISSOR_TEST)}function vt(z){z===void 0&&(z=n.TEXTURE0+O-1),W!==z&&(n.activeTexture(z),W=z)}function mt(z,ue,fe){fe===void 0&&(W===null?fe=n.TEXTURE0+O-1:fe=W);let we=G[fe];we===void 0&&(we={type:void 0,texture:void 0},G[fe]=we),(we.type!==z||we.texture!==ue)&&(W!==fe&&(n.activeTexture(fe),W=fe),n.bindTexture(z,ue||q[z]),we.type=z,we.texture=ue)}function D(){let z=G[W];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function R(){try{n.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function j(){try{n.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function se(){try{n.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function de(){try{n.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ce(){try{n.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function be(){try{n.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Fe(){try{n.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Be(){try{n.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function _e(){try{n.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ce(z){me.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),me.copy(z))}function Q(z){J.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),J.copy(z))}function ee(z,ue){let fe=l.get(ue);fe===void 0&&(fe=new WeakMap,l.set(ue,fe));let we=fe.get(z);we===void 0&&(we=n.getUniformBlockIndex(ue,z.name),fe.set(z,we))}function te(z,ue){let we=l.get(ue).get(z);u.get(ue)!==we&&(n.uniformBlockBinding(ue,we,z.__bindingPointIndex),u.set(ue,we))}function ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},W=null,G={},h={},d=new WeakMap,p=[],g=null,y=!1,m=null,f=null,T=null,_=null,v=null,x=null,w=null,S=new ve(0,0,0),E=0,b=!1,M=null,A=null,C=null,P=null,k=null,me.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:V,disable:H,bindFramebuffer:he,drawBuffers:K,useProgram:pe,setBlending:Le,setMaterial:Ee,setFlipSided:De,setCullFace:Te,setLineWidth:$e,setPolygonOffset:xe,setScissorTest:ze,activeTexture:vt,bindTexture:mt,unbindTexture:D,compressedTexImage2D:R,compressedTexImage3D:j,texImage2D:Be,texImage3D:_e,updateUBOMapping:ee,uniformBlockBinding:te,texStorage2D:be,texStorage3D:Fe,texSubImage2D:se,texSubImage3D:de,compressedTexSubImage2D:ce,compressedTexSubImage3D:Ue,scissor:Ce,viewport:Q,reset:ge}}function Eb(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new at,c=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,R){return p?new OffscreenCanvas(D,R):Po("canvas")}function y(D,R,j){let se=1,de=mt(D);if((de.width>j||de.height>j)&&(se=j/Math.max(de.width,de.height)),se<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ce=Math.floor(se*de.width),Ue=Math.floor(se*de.height);h===void 0&&(h=g(ce,Ue));let be=R?g(ce,Ue):h;return be.width=ce,be.height=Ue,be.getContext("2d").drawImage(D,0,0,ce,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+ce+"x"+Ue+")."),be}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),D;return D}function m(D){return D.generateMipmaps}function f(D){n.generateMipmap(D)}function T(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(D,R,j,se,de=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ce=R;if(R===n.RED&&(j===n.FLOAT&&(ce=n.R32F),j===n.HALF_FLOAT&&(ce=n.R16F),j===n.UNSIGNED_BYTE&&(ce=n.R8)),R===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(ce=n.R8UI),j===n.UNSIGNED_SHORT&&(ce=n.R16UI),j===n.UNSIGNED_INT&&(ce=n.R32UI),j===n.BYTE&&(ce=n.R8I),j===n.SHORT&&(ce=n.R16I),j===n.INT&&(ce=n.R32I)),R===n.RG&&(j===n.FLOAT&&(ce=n.RG32F),j===n.HALF_FLOAT&&(ce=n.RG16F),j===n.UNSIGNED_BYTE&&(ce=n.RG8)),R===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(ce=n.RG8UI),j===n.UNSIGNED_SHORT&&(ce=n.RG16UI),j===n.UNSIGNED_INT&&(ce=n.RG32UI),j===n.BYTE&&(ce=n.RG8I),j===n.SHORT&&(ce=n.RG16I),j===n.INT&&(ce=n.RG32I)),R===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(ce=n.RGB8UI),j===n.UNSIGNED_SHORT&&(ce=n.RGB16UI),j===n.UNSIGNED_INT&&(ce=n.RGB32UI),j===n.BYTE&&(ce=n.RGB8I),j===n.SHORT&&(ce=n.RGB16I),j===n.INT&&(ce=n.RGB32I)),R===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(ce=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(ce=n.RGBA16UI),j===n.UNSIGNED_INT&&(ce=n.RGBA32UI),j===n.BYTE&&(ce=n.RGBA8I),j===n.SHORT&&(ce=n.RGBA16I),j===n.INT&&(ce=n.RGBA32I)),R===n.RGB&&(j===n.UNSIGNED_INT_5_9_9_9_REV&&(ce=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(ce=n.R11F_G11F_B10F)),R===n.RGBA){let Ue=de?Ro:ot.getTransfer(se);j===n.FLOAT&&(ce=n.RGBA32F),j===n.HALF_FLOAT&&(ce=n.RGBA16F),j===n.UNSIGNED_BYTE&&(ce=Ue===ht?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT_4_4_4_4&&(ce=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(ce=n.RGB5_A1)}return(ce===n.R16F||ce===n.R32F||ce===n.RG16F||ce===n.RG32F||ce===n.RGBA16F||ce===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function v(D,R){let j;return D?R===null||R===Mr||R===qs?j=n.DEPTH24_STENCIL8:R===Ci?j=n.DEPTH32F_STENCIL8:R===Ws&&(j=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Mr||R===qs?j=n.DEPTH_COMPONENT24:R===Ci?j=n.DEPTH_COMPONENT32F:R===Ws&&(j=n.DEPTH_COMPONENT16),j}function x(D,R){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==qn&&D.minFilter!==li?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function w(D){let R=D.target;R.removeEventListener("dispose",w),E(R),R.isVideoTexture&&c.delete(R)}function S(D){let R=D.target;R.removeEventListener("dispose",S),M(R)}function E(D){let R=i.get(D);if(R.__webglInit===void 0)return;let j=D.source,se=d.get(j);if(se){let de=se[R.__cacheKey];de.usedTimes--,de.usedTimes===0&&b(D),Object.keys(se).length===0&&d.delete(j)}i.remove(D)}function b(D){let R=i.get(D);n.deleteTexture(R.__webglTexture);let j=D.source,se=d.get(j);delete se[R.__cacheKey],o.memory.textures--}function M(D){let R=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(R.__webglFramebuffer[se]))for(let de=0;de<R.__webglFramebuffer[se].length;de++)n.deleteFramebuffer(R.__webglFramebuffer[se][de]);else n.deleteFramebuffer(R.__webglFramebuffer[se]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[se])}else{if(Array.isArray(R.__webglFramebuffer))for(let se=0;se<R.__webglFramebuffer.length;se++)n.deleteFramebuffer(R.__webglFramebuffer[se]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let se=0;se<R.__webglColorRenderbuffer.length;se++)R.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[se]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let j=D.textures;for(let se=0,de=j.length;se<de;se++){let ce=i.get(j[se]);ce.__webglTexture&&(n.deleteTexture(ce.__webglTexture),o.memory.textures--),i.remove(j[se])}i.remove(D)}let A=0;function C(){A=0}function P(){let D=A;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),A+=1,D}function k(D){let R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function O(D,R){let j=i.get(D);if(D.isVideoTexture&&ze(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&j.__version!==D.version){let se=D.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(j,D,R);return}}else D.isExternalTexture&&(j.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+R)}function I(D,R){let j=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&j.__version!==D.version){q(j,D,R);return}t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+R)}function B(D,R){let j=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&j.__version!==D.version){q(j,D,R);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+R)}function F(D,R){let j=i.get(D);if(D.version>0&&j.__version!==D.version){V(j,D,R);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+R)}let W={[rl]:n.REPEAT,[gr]:n.CLAMP_TO_EDGE,[sl]:n.MIRRORED_REPEAT},G={[qn]:n.NEAREST,[fp]:n.NEAREST_MIPMAP_NEAREST,[Xo]:n.NEAREST_MIPMAP_LINEAR,[li]:n.LINEAR,[Dl]:n.LINEAR_MIPMAP_NEAREST,[Ai]:n.LINEAR_MIPMAP_LINEAR},U={[gp]:n.NEVER,[Mp]:n.ALWAYS,[vp]:n.LESS,[yh]:n.LEQUAL,[yp]:n.EQUAL,[_p]:n.GEQUAL,[xp]:n.GREATER,[bp]:n.NOTEQUAL};function re(D,R){if(R.type===Ci&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===li||R.magFilter===Dl||R.magFilter===Xo||R.magFilter===Ai||R.minFilter===li||R.minFilter===Dl||R.minFilter===Xo||R.minFilter===Ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,W[R.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,W[R.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,W[R.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,G[R.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,G[R.minFilter]),R.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,U[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===qn||R.minFilter!==Xo&&R.minFilter!==Ai||R.type===Ci&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function me(D,R){let j=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",w));let se=R.source,de=d.get(se);de===void 0&&(de={},d.set(se,de));let ce=k(R);if(ce!==D.__cacheKey){de[ce]===void 0&&(de[ce]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,j=!0),de[ce].usedTimes++;let Ue=de[D.__cacheKey];Ue!==void 0&&(de[D.__cacheKey].usedTimes--,Ue.usedTimes===0&&b(R)),D.__cacheKey=ce,D.__webglTexture=de[ce].texture}return j}function J(D,R,j){return Math.floor(Math.floor(D/j)/R)}function ne(D,R,j,se){let ce=D.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,j,se,R.data);else{ce.sort((_e,Ce)=>_e.start-Ce.start);let Ue=0;for(let _e=1;_e<ce.length;_e++){let Ce=ce[Ue],Q=ce[_e],ee=Ce.start+Ce.count,te=J(Q.start,R.width,4),ge=J(Ce.start,R.width,4);Q.start<=ee+1&&te===ge&&J(Q.start+Q.count-1,R.width,4)===te?Ce.count=Math.max(Ce.count,Q.start+Q.count-Ce.start):(++Ue,ce[Ue]=Q)}ce.length=Ue+1;let be=n.getParameter(n.UNPACK_ROW_LENGTH),Fe=n.getParameter(n.UNPACK_SKIP_PIXELS),Be=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let _e=0,Ce=ce.length;_e<Ce;_e++){let Q=ce[_e],ee=Math.floor(Q.start/4),te=Math.ceil(Q.count/4),ge=ee%R.width,z=Math.floor(ee/R.width),ue=te,fe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ge),n.pixelStorei(n.UNPACK_SKIP_ROWS,z),t.texSubImage2D(n.TEXTURE_2D,0,ge,z,ue,fe,j,se,R.data)}D.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,be),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Fe),n.pixelStorei(n.UNPACK_SKIP_ROWS,Be)}}function q(D,R,j){let se=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(se=n.TEXTURE_3D);let de=me(D,R),ce=R.source;t.bindTexture(se,D.__webglTexture,n.TEXTURE0+j);let Ue=i.get(ce);if(ce.version!==Ue.__version||de===!0){t.activeTexture(n.TEXTURE0+j);let be=ot.getPrimaries(ot.workingColorSpace),Fe=R.colorSpace===er?null:ot.getPrimaries(R.colorSpace),Be=R.colorSpace===er||be===Fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let _e=y(R.image,!1,r.maxTextureSize);_e=vt(R,_e);let Ce=s.convert(R.format,R.colorSpace),Q=s.convert(R.type),ee=_(R.internalFormat,Ce,Q,R.colorSpace,R.isVideoTexture);re(se,R);let te,ge=R.mipmaps,z=R.isVideoTexture!==!0,ue=Ue.__version===void 0||de===!0,fe=ce.dataReady,we=x(R,_e);if(R.isDepthTexture)ee=v(R.format===Zs,R.type),ue&&(z?t.texStorage2D(n.TEXTURE_2D,1,ee,_e.width,_e.height):t.texImage2D(n.TEXTURE_2D,0,ee,_e.width,_e.height,0,Ce,Q,null));else if(R.isDataTexture)if(ge.length>0){z&&ue&&t.texStorage2D(n.TEXTURE_2D,we,ee,ge[0].width,ge[0].height);for(let ae=0,ie=ge.length;ae<ie;ae++)te=ge[ae],z?fe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,te.width,te.height,Ce,Q,te.data):t.texImage2D(n.TEXTURE_2D,ae,ee,te.width,te.height,0,Ce,Q,te.data);R.generateMipmaps=!1}else z?(ue&&t.texStorage2D(n.TEXTURE_2D,we,ee,_e.width,_e.height),fe&&ne(R,_e,Ce,Q)):t.texImage2D(n.TEXTURE_2D,0,ee,_e.width,_e.height,0,Ce,Q,_e.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){z&&ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,ee,ge[0].width,ge[0].height,_e.depth);for(let ae=0,ie=ge.length;ae<ie;ae++)if(te=ge[ae],R.format!==Qn)if(Ce!==null)if(z){if(fe)if(R.layerUpdates.size>0){let Se=Eh(te.width,te.height,R.format,R.type);for(let Oe of R.layerUpdates){let Ve=te.data.subarray(Oe*Se/te.data.BYTES_PER_ELEMENT,(Oe+1)*Se/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,Oe,te.width,te.height,1,Ce,Ve)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,te.width,te.height,_e.depth,Ce,te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,ee,te.width,te.height,_e.depth,0,te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?fe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,te.width,te.height,_e.depth,Ce,Q,te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,ee,te.width,te.height,_e.depth,0,Ce,Q,te.data)}else{z&&ue&&t.texStorage2D(n.TEXTURE_2D,we,ee,ge[0].width,ge[0].height);for(let ae=0,ie=ge.length;ae<ie;ae++)te=ge[ae],R.format!==Qn?Ce!==null?z?fe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,te.width,te.height,Ce,te.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,ee,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?fe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,te.width,te.height,Ce,Q,te.data):t.texImage2D(n.TEXTURE_2D,ae,ee,te.width,te.height,0,Ce,Q,te.data)}else if(R.isDataArrayTexture)if(z){if(ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,ee,_e.width,_e.height,_e.depth),fe)if(R.layerUpdates.size>0){let ae=Eh(_e.width,_e.height,R.format,R.type);for(let ie of R.layerUpdates){let Se=_e.data.subarray(ie*ae/_e.data.BYTES_PER_ELEMENT,(ie+1)*ae/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ie,_e.width,_e.height,1,Ce,Q,Se)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Ce,Q,_e.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ee,_e.width,_e.height,_e.depth,0,Ce,Q,_e.data);else if(R.isData3DTexture)z?(ue&&t.texStorage3D(n.TEXTURE_3D,we,ee,_e.width,_e.height,_e.depth),fe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Ce,Q,_e.data)):t.texImage3D(n.TEXTURE_3D,0,ee,_e.width,_e.height,_e.depth,0,Ce,Q,_e.data);else if(R.isFramebufferTexture){if(ue)if(z)t.texStorage2D(n.TEXTURE_2D,we,ee,_e.width,_e.height);else{let ae=_e.width,ie=_e.height;for(let Se=0;Se<we;Se++)t.texImage2D(n.TEXTURE_2D,Se,ee,ae,ie,0,Ce,Q,null),ae>>=1,ie>>=1}}else if(ge.length>0){if(z&&ue){let ae=mt(ge[0]);t.texStorage2D(n.TEXTURE_2D,we,ee,ae.width,ae.height)}for(let ae=0,ie=ge.length;ae<ie;ae++)te=ge[ae],z?fe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Ce,Q,te):t.texImage2D(n.TEXTURE_2D,ae,ee,Ce,Q,te);R.generateMipmaps=!1}else if(z){if(ue){let ae=mt(_e);t.texStorage2D(n.TEXTURE_2D,we,ee,ae.width,ae.height)}fe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ce,Q,_e)}else t.texImage2D(n.TEXTURE_2D,0,ee,Ce,Q,_e);m(R)&&f(se),Ue.__version=ce.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function V(D,R,j){if(R.image.length!==6)return;let se=me(D,R),de=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+j);let ce=i.get(de);if(de.version!==ce.__version||se===!0){t.activeTexture(n.TEXTURE0+j);let Ue=ot.getPrimaries(ot.workingColorSpace),be=R.colorSpace===er?null:ot.getPrimaries(R.colorSpace),Fe=R.colorSpace===er||Ue===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let Be=R.isCompressedTexture||R.image[0].isCompressedTexture,_e=R.image[0]&&R.image[0].isDataTexture,Ce=[];for(let ie=0;ie<6;ie++)!Be&&!_e?Ce[ie]=y(R.image[ie],!0,r.maxCubemapSize):Ce[ie]=_e?R.image[ie].image:R.image[ie],Ce[ie]=vt(R,Ce[ie]);let Q=Ce[0],ee=s.convert(R.format,R.colorSpace),te=s.convert(R.type),ge=_(R.internalFormat,ee,te,R.colorSpace),z=R.isVideoTexture!==!0,ue=ce.__version===void 0||se===!0,fe=de.dataReady,we=x(R,Q);re(n.TEXTURE_CUBE_MAP,R);let ae;if(Be){z&&ue&&t.texStorage2D(n.TEXTURE_CUBE_MAP,we,ge,Q.width,Q.height);for(let ie=0;ie<6;ie++){ae=Ce[ie].mipmaps;for(let Se=0;Se<ae.length;Se++){let Oe=ae[Se];R.format!==Qn?ee!==null?z?fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Se,0,0,Oe.width,Oe.height,ee,Oe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Se,ge,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Se,0,0,Oe.width,Oe.height,ee,te,Oe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Se,ge,Oe.width,Oe.height,0,ee,te,Oe.data)}}}else{if(ae=R.mipmaps,z&&ue){ae.length>0&&we++;let ie=mt(Ce[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,we,ge,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(_e){z?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ce[ie].width,Ce[ie].height,ee,te,Ce[ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ge,Ce[ie].width,Ce[ie].height,0,ee,te,Ce[ie].data);for(let Se=0;Se<ae.length;Se++){let Ve=ae[Se].image[ie].image;z?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Se+1,0,0,Ve.width,Ve.height,ee,te,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Se+1,ge,Ve.width,Ve.height,0,ee,te,Ve.data)}}else{z?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ee,te,Ce[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ge,ee,te,Ce[ie]);for(let Se=0;Se<ae.length;Se++){let Oe=ae[Se];z?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Se+1,0,0,ee,te,Oe.image[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Se+1,ge,ee,te,Oe.image[ie])}}}m(R)&&f(n.TEXTURE_CUBE_MAP),ce.__version=de.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function H(D,R,j,se,de,ce){let Ue=s.convert(j.format,j.colorSpace),be=s.convert(j.type),Fe=_(j.internalFormat,Ue,be,j.colorSpace),Be=i.get(R),_e=i.get(j);if(_e.__renderTarget=R,!Be.__hasExternalTextures){let Ce=Math.max(1,R.width>>ce),Q=Math.max(1,R.height>>ce);de===n.TEXTURE_3D||de===n.TEXTURE_2D_ARRAY?t.texImage3D(de,ce,Fe,Ce,Q,R.depth,0,Ue,be,null):t.texImage2D(de,ce,Fe,Ce,Q,0,Ue,be,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),xe(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,de,_e.__webglTexture,0,$e(R)):(de===n.TEXTURE_2D||de>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,de,_e.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function he(D,R,j){if(n.bindRenderbuffer(n.RENDERBUFFER,D),R.depthBuffer){let se=R.depthTexture,de=se&&se.isDepthTexture?se.type:null,ce=v(R.stencilBuffer,de),Ue=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=$e(R);xe(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,be,ce,R.width,R.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,be,ce,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,ce,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ue,n.RENDERBUFFER,D)}else{let se=R.textures;for(let de=0;de<se.length;de++){let ce=se[de],Ue=s.convert(ce.format,ce.colorSpace),be=s.convert(ce.type),Fe=_(ce.internalFormat,Ue,be,ce.colorSpace),Be=$e(R);j&&xe(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,Fe,R.width,R.height):xe(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Be,Fe,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Fe,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function K(D,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let se=i.get(R.depthTexture);se.__renderTarget=R,(!se.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),O(R.depthTexture,0);let de=se.__webglTexture,ce=$e(R);if(R.depthTexture.format===Fs)xe(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,de,0,ce):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,de,0);else if(R.depthTexture.format===Zs)xe(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,de,0,ce):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function pe(D){let R=i.get(D),j=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){let se=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),se){let de=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,se.removeEventListener("dispose",de)};se.addEventListener("dispose",de),R.__depthDisposeCallback=de}R.__boundDepthTexture=se}if(D.depthTexture&&!R.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");let se=D.texture.mipmaps;se&&se.length>0?K(R.__webglFramebuffer[0],D):K(R.__webglFramebuffer,D)}else if(j){R.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[se]),R.__webglDepthbuffer[se]===void 0)R.__webglDepthbuffer[se]=n.createRenderbuffer(),he(R.__webglDepthbuffer[se],D,!1);else{let de=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=R.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,ce)}}else{let se=D.texture.mipmaps;if(se&&se.length>0?t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),he(R.__webglDepthbuffer,D,!1);else{let de=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,ce)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function qe(D,R,j){let se=i.get(D);R!==void 0&&H(se.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&pe(D)}function N(D){let R=D.texture,j=i.get(D),se=i.get(R);D.addEventListener("dispose",S);let de=D.textures,ce=D.isWebGLCubeRenderTarget===!0,Ue=de.length>1;if(Ue||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=R.version,o.memory.textures++),ce){j.__webglFramebuffer=[];for(let be=0;be<6;be++)if(R.mipmaps&&R.mipmaps.length>0){j.__webglFramebuffer[be]=[];for(let Fe=0;Fe<R.mipmaps.length;Fe++)j.__webglFramebuffer[be][Fe]=n.createFramebuffer()}else j.__webglFramebuffer[be]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){j.__webglFramebuffer=[];for(let be=0;be<R.mipmaps.length;be++)j.__webglFramebuffer[be]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(Ue)for(let be=0,Fe=de.length;be<Fe;be++){let Be=i.get(de[be]);Be.__webglTexture===void 0&&(Be.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&xe(D)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let be=0;be<de.length;be++){let Fe=de[be];j.__webglColorRenderbuffer[be]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[be]);let Be=s.convert(Fe.format,Fe.colorSpace),_e=s.convert(Fe.type),Ce=_(Fe.internalFormat,Be,_e,Fe.colorSpace,D.isXRRenderTarget===!0),Q=$e(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,Ce,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,j.__webglColorRenderbuffer[be])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),he(j.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),re(n.TEXTURE_CUBE_MAP,R);for(let be=0;be<6;be++)if(R.mipmaps&&R.mipmaps.length>0)for(let Fe=0;Fe<R.mipmaps.length;Fe++)H(j.__webglFramebuffer[be][Fe],D,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Fe);else H(j.__webglFramebuffer[be],D,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);m(R)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let be=0,Fe=de.length;be<Fe;be++){let Be=de[be],_e=i.get(Be),Ce=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Ce=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ce,_e.__webglTexture),re(Ce,Be),H(j.__webglFramebuffer,D,Be,n.COLOR_ATTACHMENT0+be,Ce,0),m(Be)&&f(Ce)}t.unbindTexture()}else{let be=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(be=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(be,se.__webglTexture),re(be,R),R.mipmaps&&R.mipmaps.length>0)for(let Fe=0;Fe<R.mipmaps.length;Fe++)H(j.__webglFramebuffer[Fe],D,R,n.COLOR_ATTACHMENT0,be,Fe);else H(j.__webglFramebuffer,D,R,n.COLOR_ATTACHMENT0,be,0);m(R)&&f(be),t.unbindTexture()}D.depthBuffer&&pe(D)}function Le(D){let R=D.textures;for(let j=0,se=R.length;j<se;j++){let de=R[j];if(m(de)){let ce=T(D),Ue=i.get(de).__webglTexture;t.bindTexture(ce,Ue),f(ce),t.unbindTexture()}}}let Ee=[],De=[];function Te(D){if(D.samples>0){if(xe(D)===!1){let R=D.textures,j=D.width,se=D.height,de=n.COLOR_BUFFER_BIT,ce=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=i.get(D),be=R.length>1;if(be)for(let Be=0;Be<R.length;Be++)t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);let Fe=D.texture.mipmaps;Fe&&Fe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Be=0;Be<R.length;Be++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(de|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(de|=n.STENCIL_BUFFER_BIT)),be){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Be]);let _e=i.get(R[Be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,_e,0)}n.blitFramebuffer(0,0,j,se,0,0,j,se,de,n.NEAREST),u===!0&&(Ee.length=0,De.length=0,Ee.push(n.COLOR_ATTACHMENT0+Be),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Ee.push(ce),De.push(ce),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,De)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ee))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),be)for(let Be=0;Be<R.length;Be++){t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Be]);let _e=i.get(R[Be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,_e,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&u){let R=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function $e(D){return Math.min(r.maxSamples,D.samples)}function xe(D){let R=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ze(D){let R=o.render.frame;c.get(D)!==R&&(c.set(D,R),D.update())}function vt(D,R){let j=D.colorSpace,se=D.format,de=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||j!==Zr&&j!==er&&(ot.getTransfer(j)===ht?(se!==Qn||de!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),R}function mt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=C,this.setTexture2D=O,this.setTexture2DArray=I,this.setTexture3D=B,this.setTextureCube=F,this.rebindTextures=qe,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Le,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=H,this.useMultisampledRTT=xe}function Cb(n,e){function t(i,r=er){let s,o=ot.getTransfer(r);if(i===Ei)return n.UNSIGNED_BYTE;if(i===Nl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ul)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===fh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ch)return n.BYTE;if(i===uh)return n.SHORT;if(i===Ws)return n.UNSIGNED_SHORT;if(i===Fl)return n.INT;if(i===Mr)return n.UNSIGNED_INT;if(i===Ci)return n.FLOAT;if(i===Xs)return n.HALF_FLOAT;if(i===dh)return n.ALPHA;if(i===ph)return n.RGB;if(i===Qn)return n.RGBA;if(i===Fs)return n.DEPTH_COMPONENT;if(i===Zs)return n.DEPTH_STENCIL;if(i===mh)return n.RED;if(i===Bl)return n.RED_INTEGER;if(i===gh)return n.RG;if(i===Ol)return n.RG_INTEGER;if(i===zl)return n.RGBA_INTEGER;if(i===qo||i===Zo||i===Qo||i===Yo)if(o===ht)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===qo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Yo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===qo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Yo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vl||i===Hl||i===Gl||i===Wl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Vl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Hl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Gl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xl||i===ql||i===Zl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Xl||i===ql)return o===ht?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Zl)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ql||i===Yl||i===$l||i===Jl||i===jl||i===Kl||i===ec||i===tc||i===nc||i===ic||i===rc||i===sc||i===oc||i===ac)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ql)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yl)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$l)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jl)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jl)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Kl)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ec)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ic)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===rc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===sc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===oc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ac)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===lc||i===cc||i===uc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===lc)return o===ht?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===uc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hc||i===fc||i===dc||i===pc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===hc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===fc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===dc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function kb(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,wh(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,T,_,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),h(m,f)):f.isMeshPhongMaterial?(s(m,f),c(m,f)):f.isMeshStandardMaterial?(s(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),y(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?u(m,f,T,_):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===cn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===cn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let T=e.get(f),_=T.envMap,v=T.envMapRotation;_&&(m.envMap.value=_,es.copy(v),es.x*=-1,es.y*=-1,es.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),m.envMapRotation.value.setFromMatrix4(Pb.makeRotationFromEuler(es)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function u(m,f,T,_){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*T,m.scale.value=_*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,T){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===cn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function y(m,f){let T=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Ib(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function u(T,_){let v=_.program;i.uniformBlockBinding(T,v)}function l(T,_){let v=r[T.id];v===void 0&&(g(T),v=c(T),r[T.id]=v,T.addEventListener("dispose",m));let x=_.program;i.updateUBOMapping(T,x);let w=e.render.frame;s[T.id]!==w&&(d(T),s[T.id]=w)}function c(T){let _=h();T.__bindingPointIndex=_;let v=n.createBuffer(),x=T.__size,w=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,x,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,v),v}function h(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){let _=r[T.id],v=T.uniforms,x=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let w=0,S=v.length;w<S;w++){let E=Array.isArray(v[w])?v[w]:[v[w]];for(let b=0,M=E.length;b<M;b++){let A=E[b];if(p(A,w,b,x)===!0){let C=A.__offset,P=Array.isArray(A.value)?A.value:[A.value],k=0;for(let O=0;O<P.length;O++){let I=P[O],B=y(I);typeof I=="number"||typeof I=="boolean"?(A.__data[0]=I,n.bufferSubData(n.UNIFORM_BUFFER,C+k,A.__data)):I.isMatrix3?(A.__data[0]=I.elements[0],A.__data[1]=I.elements[1],A.__data[2]=I.elements[2],A.__data[3]=0,A.__data[4]=I.elements[3],A.__data[5]=I.elements[4],A.__data[6]=I.elements[5],A.__data[7]=0,A.__data[8]=I.elements[6],A.__data[9]=I.elements[7],A.__data[10]=I.elements[8],A.__data[11]=0):(I.toArray(A.__data,k),k+=B.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(T,_,v,x){let w=T.value,S=_+"_"+v;if(x[S]===void 0)return typeof w=="number"||typeof w=="boolean"?x[S]=w:x[S]=w.clone(),!0;{let E=x[S];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return x[S]=w,!0}else if(E.equals(w)===!1)return E.copy(w),!0}return!1}function g(T){let _=T.uniforms,v=0,x=16;for(let S=0,E=_.length;S<E;S++){let b=Array.isArray(_[S])?_[S]:[_[S]];for(let M=0,A=b.length;M<A;M++){let C=b[M],P=Array.isArray(C.value)?C.value:[C.value];for(let k=0,O=P.length;k<O;k++){let I=P[k],B=y(I),F=v%x,W=F%B.boundary,G=F+W;v+=W,G!==0&&x-G<B.storage&&(v+=x-G),C.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=v,v+=B.storage}}}let w=v%x;return w>0&&(v+=x-w),T.__size=v,T.__cache={},this}function y(T){let _={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(_.boundary=4,_.storage=4):T.isVector2?(_.boundary=8,_.storage=8):T.isVector3||T.isColor?(_.boundary=16,_.storage=12):T.isVector4?(_.boundary=16,_.storage=16):T.isMatrix3?(_.boundary=48,_.storage=48):T.isMatrix4?(_.boundary=64,_.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),_}function m(T){let _=T.target;_.removeEventListener("dispose",m);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function f(){for(let T in r)n.deleteBuffer(r[T]);o=[],r={},s={}}return{bind:u,update:l,dispose:f}}var a2,l2,c2,u2,h2,f2,d2,p2,m2,g2,v2,y2,x2,b2,_2,M2,w2,S2,T2,A2,E2,C2,R2,L2,P2,k2,I2,D2,F2,N2,U2,B2,O2,z2,V2,H2,G2,W2,X2,q2,Z2,Q2,Y2,$2,J2,j2,K2,ev,tv,nv,iv,rv,sv,ov,av,lv,cv,uv,hv,fv,dv,pv,mv,gv,vv,yv,xv,bv,_v,Mv,wv,Sv,Tv,Av,Ev,Cv,Rv,Lv,Pv,kv,Iv,Dv,Fv,Nv,Uv,Bv,Ov,zv,Vv,Hv,Gv,Wv,Xv,qv,Zv,Qv,Yv,$v,Jv,jv,Kv,ey,ty,ny,iy,ry,sy,oy,ay,ly,cy,uy,hy,fy,dy,py,my,gy,vy,yy,xy,by,_y,My,wy,Sy,Ty,Ay,Ey,Cy,Ry,Ly,Py,ky,Iy,Dy,Fy,Ny,Uy,By,Oy,Ke,Ae,Ri,mc,Kr,zy,$s,Cp,ns,Rh,Rp,Lh,Ph,kh,Ih,ts,Ys,Lp,Zy,yc,jp,Dp,Kp,em,tm,Fp,Np,Up,Bp,Op,Fh,Nh,Uh,Dh,Js,Wx,Xx,Hp,vc,eb,tb,ib,hb,Oh,zh,yb,Mb,wb,Tb,Rb,Lb,Vh,Hh,es,Pb,xc,In=We(()=>{Ch();Ch();a2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l2=`#ifdef USE_ALPHAHASH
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
#endif`,c2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,f2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d2=`#ifdef USE_AOMAP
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
#endif`,p2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m2=`#ifdef USE_BATCHING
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
#endif`,g2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,x2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,b2=`#ifdef USE_IRIDESCENCE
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
#endif`,_2=`#ifdef USE_BUMPMAP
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
#endif`,M2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,w2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,E2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,C2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,R2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,L2=`#define PI 3.141592653589793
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
} // validated`,P2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,k2=`vec3 transformedNormal = objectNormal;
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
#endif`,I2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,D2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,F2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,N2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,U2="gl_FragColor = linearToOutputTexel( gl_FragColor );",B2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,O2=`#ifdef USE_ENVMAP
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
#endif`,z2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,V2=`#ifdef USE_ENVMAP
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
#endif`,H2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G2=`#ifdef USE_ENVMAP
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
#endif`,W2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,q2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Q2=`#ifdef USE_GRADIENTMAP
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
}`,Y2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j2=`uniform bool receiveShadow;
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
#endif`,K2=`#ifdef USE_ENVMAP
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
#endif`,ev=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rv=`PhysicalMaterial material;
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
#endif`,sv=`struct PhysicalMaterial {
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
}`,ov=`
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
#endif`,av=`#if defined( RE_IndirectDiffuse )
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
#endif`,lv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gv=`#if defined( USE_POINTS_UV )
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
#endif`,vv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_v=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mv=`#ifdef USE_MORPHTARGETS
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
#endif`,wv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ev=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rv=`#ifdef USE_NORMALMAP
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
#endif`,Lv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Iv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Uv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ov=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xv=`float getShadowMask() {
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
}`,qv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zv=`#ifdef USE_SKINNING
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
#endif`,Qv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yv=`#ifdef USE_SKINNING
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
#endif`,$v=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ey=`#ifdef USE_TRANSMISSION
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
#endif`,ty=`#ifdef USE_TRANSMISSION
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
#endif`,ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,oy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ay=`uniform sampler2D t2D;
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
}`,ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fy=`#include <common>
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
}`,dy=`#if DEPTH_PACKING == 3200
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
}`,py=`#define DISTANCE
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
}`,my=`#define DISTANCE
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
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yy=`uniform float scale;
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
}`,xy=`uniform vec3 diffuse;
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
}`,by=`#include <common>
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
}`,_y=`uniform vec3 diffuse;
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
}`,My=`#define LAMBERT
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
}`,wy=`#define LAMBERT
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
}`,Sy=`#define MATCAP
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
}`,Ty=`#define MATCAP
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
}`,Ay=`#define NORMAL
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
}`,Ey=`#define NORMAL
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
}`,Cy=`#define PHONG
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
}`,Ry=`#define PHONG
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
}`,Ly=`#define STANDARD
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
}`,Py=`#define STANDARD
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
}`,ky=`#define TOON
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
}`,Iy=`#define TOON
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
}`,Dy=`uniform float size;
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
}`,Fy=`uniform vec3 diffuse;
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
}`,Ny=`#include <common>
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
}`,Uy=`uniform vec3 color;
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
}`,By=`uniform float rotation;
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
}`,Oy=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:a2,alphahash_pars_fragment:l2,alphamap_fragment:c2,alphamap_pars_fragment:u2,alphatest_fragment:h2,alphatest_pars_fragment:f2,aomap_fragment:d2,aomap_pars_fragment:p2,batching_pars_vertex:m2,batching_vertex:g2,begin_vertex:v2,beginnormal_vertex:y2,bsdfs:x2,iridescence_fragment:b2,bumpmap_pars_fragment:_2,clipping_planes_fragment:M2,clipping_planes_pars_fragment:w2,clipping_planes_pars_vertex:S2,clipping_planes_vertex:T2,color_fragment:A2,color_pars_fragment:E2,color_pars_vertex:C2,color_vertex:R2,common:L2,cube_uv_reflection_fragment:P2,defaultnormal_vertex:k2,displacementmap_pars_vertex:I2,displacementmap_vertex:D2,emissivemap_fragment:F2,emissivemap_pars_fragment:N2,colorspace_fragment:U2,colorspace_pars_fragment:B2,envmap_fragment:O2,envmap_common_pars_fragment:z2,envmap_pars_fragment:V2,envmap_pars_vertex:H2,envmap_physical_pars_fragment:K2,envmap_vertex:G2,fog_vertex:W2,fog_pars_vertex:X2,fog_fragment:q2,fog_pars_fragment:Z2,gradientmap_pars_fragment:Q2,lightmap_pars_fragment:Y2,lights_lambert_fragment:$2,lights_lambert_pars_fragment:J2,lights_pars_begin:j2,lights_toon_fragment:ev,lights_toon_pars_fragment:tv,lights_phong_fragment:nv,lights_phong_pars_fragment:iv,lights_physical_fragment:rv,lights_physical_pars_fragment:sv,lights_fragment_begin:ov,lights_fragment_maps:av,lights_fragment_end:lv,logdepthbuf_fragment:cv,logdepthbuf_pars_fragment:uv,logdepthbuf_pars_vertex:hv,logdepthbuf_vertex:fv,map_fragment:dv,map_pars_fragment:pv,map_particle_fragment:mv,map_particle_pars_fragment:gv,metalnessmap_fragment:vv,metalnessmap_pars_fragment:yv,morphinstance_vertex:xv,morphcolor_vertex:bv,morphnormal_vertex:_v,morphtarget_pars_vertex:Mv,morphtarget_vertex:wv,normal_fragment_begin:Sv,normal_fragment_maps:Tv,normal_pars_fragment:Av,normal_pars_vertex:Ev,normal_vertex:Cv,normalmap_pars_fragment:Rv,clearcoat_normal_fragment_begin:Lv,clearcoat_normal_fragment_maps:Pv,clearcoat_pars_fragment:kv,iridescence_pars_fragment:Iv,opaque_fragment:Dv,packing:Fv,premultiplied_alpha_fragment:Nv,project_vertex:Uv,dithering_fragment:Bv,dithering_pars_fragment:Ov,roughnessmap_fragment:zv,roughnessmap_pars_fragment:Vv,shadowmap_pars_fragment:Hv,shadowmap_pars_vertex:Gv,shadowmap_vertex:Wv,shadowmask_pars_fragment:Xv,skinbase_vertex:qv,skinning_pars_vertex:Zv,skinning_vertex:Qv,skinnormal_vertex:Yv,specularmap_fragment:$v,specularmap_pars_fragment:Jv,tonemapping_fragment:jv,tonemapping_pars_fragment:Kv,transmission_fragment:ey,transmission_pars_fragment:ty,uv_pars_fragment:ny,uv_pars_vertex:iy,uv_vertex:ry,worldpos_vertex:sy,background_vert:oy,background_frag:ay,backgroundCube_vert:ly,backgroundCube_frag:cy,cube_vert:uy,cube_frag:hy,depth_vert:fy,depth_frag:dy,distanceRGBA_vert:py,distanceRGBA_frag:my,equirect_vert:gy,equirect_frag:vy,linedashed_vert:yy,linedashed_frag:xy,meshbasic_vert:by,meshbasic_frag:_y,meshlambert_vert:My,meshlambert_frag:wy,meshmatcap_vert:Sy,meshmatcap_frag:Ty,meshnormal_vert:Ay,meshnormal_frag:Ey,meshphong_vert:Cy,meshphong_frag:Ry,meshphysical_vert:Ly,meshphysical_frag:Py,meshtoon_vert:ky,meshtoon_frag:Iy,points_vert:Dy,points_frag:Fy,shadow_vert:Ny,shadow_frag:Uy,sprite_vert:By,sprite_frag:Oy},Ae={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Ri={basic:{uniforms:Kt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Kt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new ve(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Kt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Kt([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Kt([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new ve(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Kt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Kt([Ae.points,Ae.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Kt([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Kt([Ae.common,Ae.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Kt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Kt([Ae.sprite,Ae.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:Kt([Ae.common,Ae.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:Kt([Ae.lights,Ae.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Ri.physical={uniforms:Kt([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};mc={r:0,b:0,g:0},Kr=new ci,zy=new Pt;$s=4,Cp=[.125,.215,.35,.446,.526,.582],ns=20,Rh=new Gs,Rp=new ve,Lh=null,Ph=0,kh=0,Ih=!1,ts=(1+Math.sqrt(5))/2,Ys=1/ts,Lp=[new X(-ts,Ys,0),new X(ts,Ys,0),new X(-Ys,0,ts),new X(Ys,0,ts),new X(0,ts,-Ys),new X(0,ts,Ys),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],Zy=new X,yc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=Zy}=s;Lh=this._renderer.getRenderTarget(),Ph=this._renderer.getActiveCubeFace(),kh=this._renderer.getActiveMipmapLevel(),Ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(e,i,r,u,a),t>0&&this._blur(u,0,0,t),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ip(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lh,Ph,kh),this._renderer.xr.enabled=Ih,e.scissorTest=!1,gc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$r||e.mapping===Jr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lh=this._renderer.getRenderTarget(),Ph=this._renderer.getActiveCubeFace(),kh=this._renderer.getActiveMipmapLevel(),Ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:li,minFilter:li,generateMipmaps:!1,type:Xs,format:Qn,colorSpace:Zr,depthBuffer:!1},r=Pp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pp(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qy(s)),this._blurMaterial=Yy(s,e,t)}return r}_compileMaterial(e){let t=new st(this._lodPlanes[0],e);this._renderer.compile(t,Rh)}_sceneToCubeUV(e,t,i,r,s){let u=new Mn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(Rp),h.toneMapping=Ki,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));let y=new ui({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),m=new st(new zs,y),f=!1,T=e.background;T?T.isColor&&(y.color.copy(T),e.background=null,f=!0):(y.color.copy(Rp),f=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(u.up.set(0,l[_],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x+c[_],s.y,s.z)):v===1?(u.up.set(0,0,l[_]),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y+c[_],s.z)):(u.up.set(0,l[_],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y,s.z+c[_]));let x=this._cubeSize;gc(r,v*x,_>2?x:0,x,x),h.setRenderTarget(r),f&&h.render(m,u),h.render(e,u)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=d,e.background=T}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===$r||e.mapping===Jr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ip()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kp());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new st(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let u=this._cubeSize;gc(t,0,0,3*u,2*u),i.setRenderTarget(t),i.render(o,Rh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Lp[(r-s-1)%Lp.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let u=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,h=new st(this._lodPlanes[r],l),d=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*ns-1),y=s/g,m=isFinite(s)?1+Math.floor(c*y):ns;m>ns&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ns}`);let f=[],T=0;for(let S=0;S<ns;++S){let E=S/y,b=Math.exp(-E*E/2);f.push(b),S===0?T+=b:S<m&&(T+=2*b)}for(let S=0;S<f.length;S++)f[S]=f[S]/T;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-i;let v=this._sizeLods[r],x=3*v*(r>_-$s?r-_+$s:0),w=4*(this._cubeSize-v);gc(t,x,w,3*v,2*v),u.setRenderTarget(t),u.render(h,Rh)}};jp=new Pn,Dp=new zo(1,1),Kp=new ko,em=new cl,tm=new Uo,Fp=[],Np=[],Up=new Float32Array(16),Bp=new Float32Array(9),Op=new Float32Array(4);Fh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Mx(t.type)}},Nh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hx(t.type)}},Uh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Dh=/(\w+)(\])?(\[|\.)?/g;Js=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Gx(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],u=i[a.id];u.needsUpdate!==!1&&a.setValue(e,u.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};Wx=37297,Xx=0;Hp=new Je;vc=new X;eb=/^[ \t]*#include +<([\w\d./]+)>/gm;tb=new Map;ib=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;hb=0,Oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new zh(e),t.set(e,i)),i}},zh=class{constructor(e){this.id=hb++,this.code=e,this.usedTimes=0}};yb=0;Mb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wb=`uniform sampler2D shadow_pass;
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
}`;Tb={[Tl]:Al,[El]:Ll,[Cl]:Pl,[qr]:Rl,[Al]:Tl,[Ll]:El,[Pl]:Cl,[Rl]:qr};Rb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lb=`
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

}`,Vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Vo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ln({vertexShader:Rb,fragmentShader:Lb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new Qr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hh=class extends Ji{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",u=1,l=null,c=null,h=null,d=null,p=null,g=null,y=typeof XRWebGLBinding<"u",m=new Vh,f={},T=t.getContextAttributes(),_=null,v=null,x=[],w=[],S=new at,E=null,b=new Mn;b.viewport=new At;let M=new Mn;M.viewport=new At;let A=[b,M],C=new Sl,P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let V=x[q];return V===void 0&&(V=new Vs,x[q]=V),V.getTargetRaySpace()},this.getControllerGrip=function(q){let V=x[q];return V===void 0&&(V=new Vs,x[q]=V),V.getGripSpace()},this.getHand=function(q){let V=x[q];return V===void 0&&(V=new Vs,x[q]=V),V.getHandSpace()};function O(q){let V=w.indexOf(q.inputSource);if(V===-1)return;let H=x[V];H!==void 0&&(H.update(q.inputSource,q.frame,l||o),H.dispatchEvent({type:q.type,data:q.inputSource}))}function I(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",I),r.removeEventListener("inputsourceschange",B);for(let q=0;q<x.length;q++){let V=w[q];V!==null&&(w[q]=null,x[q].disconnect(V))}P=null,k=null,m.reset();for(let q in f)delete f[q];e.setRenderTarget(_),p=null,d=null,h=null,r=null,v=null,ne.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",I),r.addEventListener("inputsourceschange",B),T.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(S),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let H=null,he=null,K=null;T.depth&&(K=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,H=T.stencil?Zs:Fs,he=T.stencil?qs:Mr);let pe={colorFormat:t.RGBA8,depthFormat:K,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(pe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Zn(d.textureWidth,d.textureHeight,{format:Qn,type:Ei,depthTexture:new zo(d.textureWidth,d.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let H={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,H),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Zn(p.framebufferWidth,p.framebufferHeight,{format:Qn,type:Ei,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(u),l=null,o=await r.requestReferenceSpace(a),ne.setContext(r),ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(q){for(let V=0;V<q.removed.length;V++){let H=q.removed[V],he=w.indexOf(H);he>=0&&(w[he]=null,x[he].disconnect(H))}for(let V=0;V<q.added.length;V++){let H=q.added[V],he=w.indexOf(H);if(he===-1){for(let pe=0;pe<x.length;pe++)if(pe>=w.length){w.push(H),he=pe;break}else if(w[pe]===null){w[pe]=H,he=pe;break}if(he===-1)break}let K=x[he];K&&K.connect(H)}}let F=new X,W=new X;function G(q,V,H){F.setFromMatrixPosition(V.matrixWorld),W.setFromMatrixPosition(H.matrixWorld);let he=F.distanceTo(W),K=V.projectionMatrix.elements,pe=H.projectionMatrix.elements,qe=K[14]/(K[10]-1),N=K[14]/(K[10]+1),Le=(K[9]+1)/K[5],Ee=(K[9]-1)/K[5],De=(K[8]-1)/K[0],Te=(pe[8]+1)/pe[0],$e=qe*De,xe=qe*Te,ze=he/(-De+Te),vt=ze*-De;if(V.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(vt),q.translateZ(ze),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),K[10]===-1)q.projectionMatrix.copy(V.projectionMatrix),q.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{let mt=qe+ze,D=N+ze,R=$e-vt,j=xe+(he-vt),se=Le*N/D*mt,de=Ee*N/D*mt;q.projectionMatrix.makePerspective(R,j,se,de,mt,D),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function U(q,V){V===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(V.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let V=q.near,H=q.far;m.texture!==null&&(m.depthNear>0&&(V=m.depthNear),m.depthFar>0&&(H=m.depthFar)),C.near=M.near=b.near=V,C.far=M.far=b.far=H,(P!==C.near||k!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),P=C.near,k=C.far),C.layers.mask=q.layers.mask|6,b.layers.mask=C.layers.mask&3,M.layers.mask=C.layers.mask&5;let he=q.parent,K=C.cameras;U(C,he);for(let pe=0;pe<K.length;pe++)U(K[pe],he);K.length===2?G(C,b,M):C.projectionMatrix.copy(b.projectionMatrix),re(q,C,he)};function re(q,V,H){H===null?q.matrix.copy(V.matrixWorld):(q.matrix.copy(H.matrixWorld),q.matrix.invert(),q.matrix.multiply(V.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(V.projectionMatrix),q.projectionMatrixInverse.copy(V.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ns*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&p===null))return u},this.setFoveation=function(q){u=q,d!==null&&(d.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(q){return f[q]};let me=null;function J(q,V){if(c=V.getViewerPose(l||o),g=V,c!==null){let H=c.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let he=!1;H.length!==C.cameras.length&&(C.cameras.length=0,he=!0);for(let N=0;N<H.length;N++){let Le=H[N],Ee=null;if(p!==null)Ee=p.getViewport(Le);else{let Te=h.getViewSubImage(d,Le);Ee=Te.viewport,N===0&&(e.setRenderTargetTextures(v,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(v))}let De=A[N];De===void 0&&(De=new Mn,De.layers.enable(N),De.viewport=new At,A[N]=De),De.matrix.fromArray(Le.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(Le.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),N===0&&(C.matrix.copy(De.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),he===!0&&C.cameras.push(De)}let K=r.enabledFeatures;if(K&&K.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){h=i.getBinding();let N=h.getDepthInformation(H[0]);N&&N.isValid&&N.texture&&m.init(N,r.renderState)}if(K&&K.includes("camera-access")&&y){e.state.unbindTexture(),h=i.getBinding();for(let N=0;N<H.length;N++){let Le=H[N].camera;if(Le){let Ee=f[Le];Ee||(Ee=new Vo,f[Le]=Ee);let De=h.getCameraImage(Le);Ee.sourceTexture=De}}}}for(let H=0;H<x.length;H++){let he=w[H],K=x[H];he!==null&&K!==void 0&&K.update(he,V,l||o)}me&&me(q,V),V.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:V}),g=null}let ne=new Jp;ne.setAnimationLoop(J),this.setAnimationLoop=function(q){me=q},this.dispose=function(){}}},es=new ci,Pb=new Pt;xc=class{constructor(e={}){let{canvas:t=wp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,f=null,T=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,x=!1;this._outputColorSpace=Ln;let w=0,S=0,E=null,b=-1,M=null,A=new At,C=new At,P=null,k=new ve(0),O=0,I=t.width,B=t.height,F=1,W=null,G=null,U=new At(0,0,I,B),re=new At(0,0,I,B),me=!1,J=new Oo,ne=!1,q=!1,V=new Pt,H=new X,he=new At,K={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function qe(){return E===null?F:1}let N=i;function Le(L,Z){return t.getContext(L,Z)}try{let L={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:u,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",ae,!1),N===null){let Z="webgl2";if(N=Le(Z,L),N===null)throw Le(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Ee,De,Te,$e,xe,ze,vt,mt,D,R,j,se,de,ce,Ue,be,Fe,Be,_e,Ce,Q,ee,te,ge;function z(){Ee=new Jy(N),Ee.init(),ee=new Cb(N,Ee),De=new Wy(N,Ee,e,ee),Te=new Ab(N,Ee),De.reversedDepthBuffer&&d&&Te.buffers.depth.setReversed(!0),$e=new ex(N),xe=new db,ze=new Eb(N,Ee,Te,xe,De,ee,$e),vt=new qy(v),mt=new $y(v),D=new o2(N),te=new Hy(N,D),R=new jy(N,D,$e,te),j=new nx(N,R,D,$e),_e=new tx(N,De,ze),be=new Xy(xe),se=new fb(v,vt,mt,Ee,De,te,be),de=new kb(v,xe),ce=new mb,Ue=new _b(Ee),Be=new Vy(v,vt,mt,Te,j,p,u),Fe=new Sb(v,j,De),ge=new Ib(N,$e,De,Te),Ce=new Gy(N,Ee,$e),Q=new Ky(N,Ee,$e),$e.programs=se.programs,v.capabilities=De,v.extensions=Ee,v.properties=xe,v.renderLists=ce,v.shadowMap=Fe,v.state=Te,v.info=$e}z();let ue=new Hh(v,N);this.xr=ue,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let L=Ee.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Ee.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(L){L!==void 0&&(F=L,this.setSize(I,B,!1))},this.getSize=function(L){return L.set(I,B)},this.setSize=function(L,Z,oe=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=L,B=Z,t.width=Math.floor(L*F),t.height=Math.floor(Z*F),oe===!0&&(t.style.width=L+"px",t.style.height=Z+"px"),this.setViewport(0,0,L,Z)},this.getDrawingBufferSize=function(L){return L.set(I*F,B*F).floor()},this.setDrawingBufferSize=function(L,Z,oe){I=L,B=Z,F=oe,t.width=Math.floor(L*oe),t.height=Math.floor(Z*oe),this.setViewport(0,0,L,Z)},this.getCurrentViewport=function(L){return L.copy(A)},this.getViewport=function(L){return L.copy(U)},this.setViewport=function(L,Z,oe,le){L.isVector4?U.set(L.x,L.y,L.z,L.w):U.set(L,Z,oe,le),Te.viewport(A.copy(U).multiplyScalar(F).round())},this.getScissor=function(L){return L.copy(re)},this.setScissor=function(L,Z,oe,le){L.isVector4?re.set(L.x,L.y,L.z,L.w):re.set(L,Z,oe,le),Te.scissor(C.copy(re).multiplyScalar(F).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(L){Te.setScissorTest(me=L)},this.setOpaqueSort=function(L){W=L},this.setTransparentSort=function(L){G=L},this.getClearColor=function(L){return L.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(L=!0,Z=!0,oe=!0){let le=0;if(L){let Y=!1;if(E!==null){let Me=E.texture.format;Y=Me===zl||Me===Ol||Me===Bl}if(Y){let Me=E.texture.type,Re=Me===Ei||Me===Mr||Me===Ws||Me===qs||Me===Nl||Me===Ul,Ne=Be.getClearColor(),ke=Be.getClearAlpha(),Ze=Ne.r,Ye=Ne.g,He=Ne.b;Re?(g[0]=Ze,g[1]=Ye,g[2]=He,g[3]=ke,N.clearBufferuiv(N.COLOR,0,g)):(y[0]=Ze,y[1]=Ye,y[2]=He,y[3]=ke,N.clearBufferiv(N.COLOR,0,y))}else le|=N.COLOR_BUFFER_BIT}Z&&(le|=N.DEPTH_BUFFER_BIT),oe&&(le|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),Be.dispose(),ce.dispose(),Ue.dispose(),xe.dispose(),vt.dispose(),mt.dispose(),j.dispose(),te.dispose(),ge.dispose(),se.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",kt),ue.removeEventListener("sessionend",vo),bi.stop()};function fe(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let L=$e.autoReset,Z=Fe.enabled,oe=Fe.autoUpdate,le=Fe.needsUpdate,Y=Fe.type;z(),$e.autoReset=L,Fe.enabled=Z,Fe.autoUpdate=oe,Fe.needsUpdate=le,Fe.type=Y}function ae(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ie(L){let Z=L.target;Z.removeEventListener("dispose",ie),Se(Z)}function Se(L){Oe(L),xe.remove(L)}function Oe(L){let Z=xe.get(L).programs;Z!==void 0&&(Z.forEach(function(oe){se.releaseProgram(oe)}),L.isShaderMaterial&&se.releaseShaderCache(L))}this.renderBufferDirect=function(L,Z,oe,le,Y,Me){Z===null&&(Z=K);let Re=Y.isMesh&&Y.matrixWorld.determinant()<0,Ne=y1(L,Z,oe,le,Y);Te.setMaterial(le,Re);let ke=oe.index,Ze=1;if(le.wireframe===!0){if(ke=R.getWireframeAttribute(oe),ke===void 0)return;Ze=2}let Ye=oe.drawRange,He=oe.attributes.position,nt=Ye.start*Ze,gt=(Ye.start+Ye.count)*Ze;Me!==null&&(nt=Math.max(nt,Me.start*Ze),gt=Math.min(gt,(Me.start+Me.count)*Ze)),ke!==null?(nt=Math.max(nt,0),gt=Math.min(gt,ke.count)):He!=null&&(nt=Math.max(nt,0),gt=Math.min(gt,He.count));let It=gt-nt;if(It<0||It===1/0)return;te.setup(Y,le,Ne,oe,ke);let _t,yt=Ce;if(ke!==null&&(_t=D.get(ke),yt=Q,yt.setIndex(_t)),Y.isMesh)le.wireframe===!0?(Te.setLineWidth(le.wireframeLinewidth*qe()),yt.setMode(N.LINES)):yt.setMode(N.TRIANGLES);else if(Y.isLine){let Ge=le.linewidth;Ge===void 0&&(Ge=1),Te.setLineWidth(Ge*qe()),Y.isLineSegments?yt.setMode(N.LINES):Y.isLineLoop?yt.setMode(N.LINE_LOOP):yt.setMode(N.LINE_STRIP)}else Y.isPoints?yt.setMode(N.POINTS):Y.isSprite&&yt.setMode(N.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Us("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Ee.get("WEBGL_multi_draw"))yt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Ge=Y._multiDrawStarts,Rt=Y._multiDrawCounts,ut=Y._multiDrawCount,An=ke?D.get(ke).bytesPerElement:1,ys=xe.get(le).currentProgram.getUniforms();for(let En=0;En<ut;En++)ys.setValue(N,"_gl_DrawID",En),yt.render(Ge[En]/An,Rt[En])}else if(Y.isInstancedMesh)yt.renderInstances(nt,It,Y.count);else if(oe.isInstancedBufferGeometry){let Ge=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Rt=Math.min(oe.instanceCount,Ge);yt.renderInstances(nt,It,Rt)}else yt.render(nt,It)};function Ve(L,Z,oe){L.transparent===!0&&L.side===ft&&L.forceSinglePass===!1?(L.side=cn,L.needsUpdate=!0,_a(L,Z,oe),L.side=$i,L.needsUpdate=!0,_a(L,Z,oe),L.side=ft):_a(L,Z,oe)}this.compile=function(L,Z,oe=null){oe===null&&(oe=L),f=Ue.get(oe),f.init(Z),_.push(f),oe.traverseVisible(function(Y){Y.isLight&&Y.layers.test(Z.layers)&&(f.pushLight(Y),Y.castShadow&&f.pushShadow(Y))}),L!==oe&&L.traverseVisible(function(Y){Y.isLight&&Y.layers.test(Z.layers)&&(f.pushLight(Y),Y.castShadow&&f.pushShadow(Y))}),f.setupLights();let le=new Set;return L.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Me=Y.material;if(Me)if(Array.isArray(Me))for(let Re=0;Re<Me.length;Re++){let Ne=Me[Re];Ve(Ne,oe,Y),le.add(Ne)}else Ve(Me,oe,Y),le.add(Me)}),f=_.pop(),le},this.compileAsync=function(L,Z,oe=null){let le=this.compile(L,Z,oe);return new Promise(Y=>{function Me(){if(le.forEach(function(Re){xe.get(Re).currentProgram.isReady()&&le.delete(Re)}),le.size===0){Y(L);return}setTimeout(Me,10)}Ee.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Qe=null;function bt(L){Qe&&Qe(L)}function kt(){bi.stop()}function vo(){bi.start()}let bi=new Jp;bi.setAnimationLoop(bt),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(L){Qe=L,ue.setAnimationLoop(L),L===null?bi.stop():bi.start()},ue.addEventListener("sessionstart",kt),ue.addEventListener("sessionend",vo),this.render=function(L,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(Z),Z=ue.getCamera()),L.isScene===!0&&L.onBeforeRender(v,L,Z,E),f=Ue.get(L,_.length),f.init(Z),_.push(f),V.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),J.setFromProjectionMatrix(V,ai,Z.reversedDepth),q=this.localClippingEnabled,ne=be.init(this.clippingPlanes,q),m=ce.get(L,T.length),m.init(),T.push(m),ue.enabled===!0&&ue.isPresenting===!0){let Me=v.xr.getDepthSensingMesh();Me!==null&&vs(Me,Z,-1/0,v.sortObjects)}vs(L,Z,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(W,G),pe=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,pe&&Be.addToRenderList(m,L),this.info.render.frame++,ne===!0&&be.beginShadows();let oe=f.state.shadowsArray;Fe.render(oe,L,Z),ne===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();let le=m.opaque,Y=m.transmissive;if(f.setupLights(),Z.isArrayCamera){let Me=Z.cameras;if(Y.length>0)for(let Re=0,Ne=Me.length;Re<Ne;Re++){let ke=Me[Re];yo(le,Y,L,ke)}pe&&Be.render(L);for(let Re=0,Ne=Me.length;Re<Ne;Re++){let ke=Me[Re];ba(m,L,ke,ke.viewport)}}else Y.length>0&&yo(le,Y,L,Z),pe&&Be.render(L),ba(m,L,Z);E!==null&&S===0&&(ze.updateMultisampleRenderTarget(E),ze.updateRenderTargetMipmap(E)),L.isScene===!0&&L.onAfterRender(v,L,Z),te.resetDefaultState(),b=-1,M=null,_.pop(),_.length>0?(f=_[_.length-1],ne===!0&&be.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function vs(L,Z,oe,le){if(L.visible===!1)return;if(L.layers.test(Z.layers)){if(L.isGroup)oe=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Z);else if(L.isLight)f.pushLight(L),L.castShadow&&f.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||J.intersectsSprite(L)){le&&he.setFromMatrixPosition(L.matrixWorld).applyMatrix4(V);let Re=j.update(L),Ne=L.material;Ne.visible&&m.push(L,Re,Ne,oe,he.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||J.intersectsObject(L))){let Re=j.update(L),Ne=L.material;if(le&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),he.copy(L.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),he.copy(Re.boundingSphere.center)),he.applyMatrix4(L.matrixWorld).applyMatrix4(V)),Array.isArray(Ne)){let ke=Re.groups;for(let Ze=0,Ye=ke.length;Ze<Ye;Ze++){let He=ke[Ze],nt=Ne[He.materialIndex];nt&&nt.visible&&m.push(L,Re,nt,oe,he.z,He)}}else Ne.visible&&m.push(L,Re,Ne,oe,he.z,null)}}let Me=L.children;for(let Re=0,Ne=Me.length;Re<Ne;Re++)vs(Me[Re],Z,oe,le)}function ba(L,Z,oe,le){let Y=L.opaque,Me=L.transmissive,Re=L.transparent;f.setupLightsView(oe),ne===!0&&be.setGlobalState(v.clippingPlanes,oe),le&&Te.viewport(A.copy(le)),Y.length>0&&Fr(Y,Z,oe),Me.length>0&&Fr(Me,Z,oe),Re.length>0&&Fr(Re,Z,oe),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function yo(L,Z,oe,le){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[le.id]===void 0&&(f.state.transmissionRenderTarget[le.id]=new Zn(1,1,{generateMipmaps:!0,type:Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float")?Xs:Ei,minFilter:Ai,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let Me=f.state.transmissionRenderTarget[le.id],Re=le.viewport||A;Me.setSize(Re.z*v.transmissionResolutionScale,Re.w*v.transmissionResolutionScale);let Ne=v.getRenderTarget(),ke=v.getActiveCubeFace(),Ze=v.getActiveMipmapLevel();v.setRenderTarget(Me),v.getClearColor(k),O=v.getClearAlpha(),O<1&&v.setClearColor(16777215,.5),v.clear(),pe&&Be.render(oe);let Ye=v.toneMapping;v.toneMapping=Ki;let He=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),f.setupLightsView(le),ne===!0&&be.setGlobalState(v.clippingPlanes,le),Fr(L,oe,le),ze.updateMultisampleRenderTarget(Me),ze.updateRenderTargetMipmap(Me),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let gt=0,It=Z.length;gt<It;gt++){let _t=Z[gt],yt=_t.object,Ge=_t.geometry,Rt=_t.material,ut=_t.group;if(Rt.side===ft&&yt.layers.test(le.layers)){let An=Rt.side;Rt.side=cn,Rt.needsUpdate=!0,lr(yt,oe,le,Ge,Rt,ut),Rt.side=An,Rt.needsUpdate=!0,nt=!0}}nt===!0&&(ze.updateMultisampleRenderTarget(Me),ze.updateRenderTargetMipmap(Me))}v.setRenderTarget(Ne,ke,Ze),v.setClearColor(k,O),He!==void 0&&(le.viewport=He),v.toneMapping=Ye}function Fr(L,Z,oe){let le=Z.isScene===!0?Z.overrideMaterial:null;for(let Y=0,Me=L.length;Y<Me;Y++){let Re=L[Y],Ne=Re.object,ke=Re.geometry,Ze=Re.group,Ye=Re.material;Ye.allowOverride===!0&&le!==null&&(Ye=le),Ne.layers.test(oe.layers)&&lr(Ne,Z,oe,ke,Ye,Ze)}}function lr(L,Z,oe,le,Y,Me){L.onBeforeRender(v,Z,oe,le,Y,Me),L.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),Y.onBeforeRender(v,Z,oe,le,L,Me),Y.transparent===!0&&Y.side===ft&&Y.forceSinglePass===!1?(Y.side=cn,Y.needsUpdate=!0,v.renderBufferDirect(oe,Z,le,Y,L,Me),Y.side=$i,Y.needsUpdate=!0,v.renderBufferDirect(oe,Z,le,Y,L,Me),Y.side=ft):v.renderBufferDirect(oe,Z,le,Y,L,Me),L.onAfterRender(v,Z,oe,le,Y,Me)}function _a(L,Z,oe){Z.isScene!==!0&&(Z=K);let le=xe.get(L),Y=f.state.lights,Me=f.state.shadowsArray,Re=Y.state.version,Ne=se.getParameters(L,Y.state,Me,Z,oe),ke=se.getProgramCacheKey(Ne),Ze=le.programs;le.environment=L.isMeshStandardMaterial?Z.environment:null,le.fog=Z.fog,le.envMap=(L.isMeshStandardMaterial?mt:vt).get(L.envMap||le.environment),le.envMapRotation=le.environment!==null&&L.envMap===null?Z.environmentRotation:L.envMapRotation,Ze===void 0&&(L.addEventListener("dispose",ie),Ze=new Map,le.programs=Ze);let Ye=Ze.get(ke);if(Ye!==void 0){if(le.currentProgram===Ye&&le.lightsStateVersion===Re)return kf(L,Ne),Ye}else Ne.uniforms=se.getUniforms(L),L.onBeforeCompile(Ne,v),Ye=se.acquireProgram(Ne,ke),Ze.set(ke,Ye),le.uniforms=Ne.uniforms;let He=le.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(He.clippingPlanes=be.uniform),kf(L,Ne),le.needsLights=b1(L),le.lightsStateVersion=Re,le.needsLights&&(He.ambientLightColor.value=Y.state.ambient,He.lightProbe.value=Y.state.probe,He.directionalLights.value=Y.state.directional,He.directionalLightShadows.value=Y.state.directionalShadow,He.spotLights.value=Y.state.spot,He.spotLightShadows.value=Y.state.spotShadow,He.rectAreaLights.value=Y.state.rectArea,He.ltc_1.value=Y.state.rectAreaLTC1,He.ltc_2.value=Y.state.rectAreaLTC2,He.pointLights.value=Y.state.point,He.pointLightShadows.value=Y.state.pointShadow,He.hemisphereLights.value=Y.state.hemi,He.directionalShadowMap.value=Y.state.directionalShadowMap,He.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,He.spotShadowMap.value=Y.state.spotShadowMap,He.spotLightMatrix.value=Y.state.spotLightMatrix,He.spotLightMap.value=Y.state.spotLightMap,He.pointShadowMap.value=Y.state.pointShadowMap,He.pointShadowMatrix.value=Y.state.pointShadowMatrix),le.currentProgram=Ye,le.uniformsList=null,Ye}function Pf(L){if(L.uniformsList===null){let Z=L.currentProgram.getUniforms();L.uniformsList=Js.seqWithValue(Z.seq,L.uniforms)}return L.uniformsList}function kf(L,Z){let oe=xe.get(L);oe.outputColorSpace=Z.outputColorSpace,oe.batching=Z.batching,oe.batchingColor=Z.batchingColor,oe.instancing=Z.instancing,oe.instancingColor=Z.instancingColor,oe.instancingMorph=Z.instancingMorph,oe.skinning=Z.skinning,oe.morphTargets=Z.morphTargets,oe.morphNormals=Z.morphNormals,oe.morphColors=Z.morphColors,oe.morphTargetsCount=Z.morphTargetsCount,oe.numClippingPlanes=Z.numClippingPlanes,oe.numIntersection=Z.numClipIntersection,oe.vertexAlphas=Z.vertexAlphas,oe.vertexTangents=Z.vertexTangents,oe.toneMapping=Z.toneMapping}function y1(L,Z,oe,le,Y){Z.isScene!==!0&&(Z=K),ze.resetTextureUnits();let Me=Z.fog,Re=le.isMeshStandardMaterial?Z.environment:null,Ne=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Zr,ke=(le.isMeshStandardMaterial?mt:vt).get(le.envMap||Re),Ze=le.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,Ye=!!oe.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),He=!!oe.morphAttributes.position,nt=!!oe.morphAttributes.normal,gt=!!oe.morphAttributes.color,It=Ki;le.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(It=v.toneMapping);let _t=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,yt=_t!==void 0?_t.length:0,Ge=xe.get(le),Rt=f.state.lights;if(ne===!0&&(q===!0||L!==M)){let rn=L===M&&le.id===b;be.setState(le,L,rn)}let ut=!1;le.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Rt.state.version||Ge.outputColorSpace!==Ne||Y.isBatchedMesh&&Ge.batching===!1||!Y.isBatchedMesh&&Ge.batching===!0||Y.isBatchedMesh&&Ge.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Ge.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Ge.instancing===!1||!Y.isInstancedMesh&&Ge.instancing===!0||Y.isSkinnedMesh&&Ge.skinning===!1||!Y.isSkinnedMesh&&Ge.skinning===!0||Y.isInstancedMesh&&Ge.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ge.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ge.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ge.instancingMorph===!1&&Y.morphTexture!==null||Ge.envMap!==ke||le.fog===!0&&Ge.fog!==Me||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==be.numPlanes||Ge.numIntersection!==be.numIntersection)||Ge.vertexAlphas!==Ze||Ge.vertexTangents!==Ye||Ge.morphTargets!==He||Ge.morphNormals!==nt||Ge.morphColors!==gt||Ge.toneMapping!==It||Ge.morphTargetsCount!==yt)&&(ut=!0):(ut=!0,Ge.__version=le.version);let An=Ge.currentProgram;ut===!0&&(An=_a(le,Z,Y));let ys=!1,En=!1,xo=!1,Lt=An.getUniforms(),Hn=Ge.uniforms;if(Te.useProgram(An.program)&&(ys=!0,En=!0,xo=!0),le.id!==b&&(b=le.id,En=!0),ys||M!==L){Te.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Lt.setValue(N,"projectionMatrix",L.projectionMatrix),Lt.setValue(N,"viewMatrix",L.matrixWorldInverse);let bn=Lt.map.cameraPosition;bn!==void 0&&bn.setValue(N,H.setFromMatrixPosition(L.matrixWorld)),De.logarithmicDepthBuffer&&Lt.setValue(N,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&Lt.setValue(N,"isOrthographic",L.isOrthographicCamera===!0),M!==L&&(M=L,En=!0,xo=!0)}if(Y.isSkinnedMesh){Lt.setOptional(N,Y,"bindMatrix"),Lt.setOptional(N,Y,"bindMatrixInverse");let rn=Y.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Lt.setValue(N,"boneTexture",rn.boneTexture,ze))}Y.isBatchedMesh&&(Lt.setOptional(N,Y,"batchingTexture"),Lt.setValue(N,"batchingTexture",Y._matricesTexture,ze),Lt.setOptional(N,Y,"batchingIdTexture"),Lt.setValue(N,"batchingIdTexture",Y._indirectTexture,ze),Lt.setOptional(N,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Lt.setValue(N,"batchingColorTexture",Y._colorsTexture,ze));let Gn=oe.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&_e.update(Y,oe,An),(En||Ge.receiveShadow!==Y.receiveShadow)&&(Ge.receiveShadow=Y.receiveShadow,Lt.setValue(N,"receiveShadow",Y.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(Hn.envMap.value=ke,Hn.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),le.isMeshStandardMaterial&&le.envMap===null&&Z.environment!==null&&(Hn.envMapIntensity.value=Z.environmentIntensity),En&&(Lt.setValue(N,"toneMappingExposure",v.toneMappingExposure),Ge.needsLights&&x1(Hn,xo),Me&&le.fog===!0&&de.refreshFogUniforms(Hn,Me),de.refreshMaterialUniforms(Hn,le,F,B,f.state.transmissionRenderTarget[L.id]),Js.upload(N,Pf(Ge),Hn,ze)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(Js.upload(N,Pf(Ge),Hn,ze),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&Lt.setValue(N,"center",Y.center),Lt.setValue(N,"modelViewMatrix",Y.modelViewMatrix),Lt.setValue(N,"normalMatrix",Y.normalMatrix),Lt.setValue(N,"modelMatrix",Y.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){let rn=le.uniformsGroups;for(let bn=0,jc=rn.length;bn<jc;bn++){let Nr=rn[bn];ge.update(Nr,An),ge.bind(Nr,An)}}return An}function x1(L,Z){L.ambientLightColor.needsUpdate=Z,L.lightProbe.needsUpdate=Z,L.directionalLights.needsUpdate=Z,L.directionalLightShadows.needsUpdate=Z,L.pointLights.needsUpdate=Z,L.pointLightShadows.needsUpdate=Z,L.spotLights.needsUpdate=Z,L.spotLightShadows.needsUpdate=Z,L.rectAreaLights.needsUpdate=Z,L.hemisphereLights.needsUpdate=Z}function b1(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(L,Z,oe){let le=xe.get(L);le.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),xe.get(L.texture).__webglTexture=Z,xe.get(L.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:oe,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,Z){let oe=xe.get(L);oe.__webglFramebuffer=Z,oe.__useDefaultFramebuffer=Z===void 0};let _1=N.createFramebuffer();this.setRenderTarget=function(L,Z=0,oe=0){E=L,w=Z,S=oe;let le=!0,Y=null,Me=!1,Re=!1;if(L){let ke=xe.get(L);if(ke.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(N.FRAMEBUFFER,null),le=!1;else if(ke.__webglFramebuffer===void 0)ze.setupRenderTarget(L);else if(ke.__hasExternalTextures)ze.rebindTextures(L,xe.get(L.texture).__webglTexture,xe.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let He=L.depthTexture;if(ke.__boundDepthTexture!==He){if(He!==null&&xe.has(He)&&(L.width!==He.image.width||L.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(L)}}let Ze=L.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Re=!0);let Ye=xe.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Ye[Z])?Y=Ye[Z][oe]:Y=Ye[Z],Me=!0):L.samples>0&&ze.useMultisampledRTT(L)===!1?Y=xe.get(L).__webglMultisampledFramebuffer:Array.isArray(Ye)?Y=Ye[oe]:Y=Ye,A.copy(L.viewport),C.copy(L.scissor),P=L.scissorTest}else A.copy(U).multiplyScalar(F).floor(),C.copy(re).multiplyScalar(F).floor(),P=me;if(oe!==0&&(Y=_1),Te.bindFramebuffer(N.FRAMEBUFFER,Y)&&le&&Te.drawBuffers(L,Y),Te.viewport(A),Te.scissor(C),Te.setScissorTest(P),Me){let ke=xe.get(L.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ke.__webglTexture,oe)}else if(Re){let ke=Z;for(let Ze=0;Ze<L.textures.length;Ze++){let Ye=xe.get(L.textures[Ze]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ze,Ye.__webglTexture,oe,ke)}}else if(L!==null&&oe!==0){let ke=xe.get(L.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ke.__webglTexture,oe)}b=-1},this.readRenderTargetPixels=function(L,Z,oe,le,Y,Me,Re,Ne=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=xe.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Re!==void 0&&(ke=ke[Re]),ke){Te.bindFramebuffer(N.FRAMEBUFFER,ke);try{let Ze=L.textures[Ne],Ye=Ze.format,He=Ze.type;if(!De.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=L.width-le&&oe>=0&&oe<=L.height-Y&&(L.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ne),N.readPixels(Z,oe,le,Y,ee.convert(Ye),ee.convert(He),Me))}finally{let Ze=E!==null?xe.get(E).__webglFramebuffer:null;Te.bindFramebuffer(N.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(L,Z,oe,le,Y,Me,Re,Ne=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=xe.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Re!==void 0&&(ke=ke[Re]),ke)if(Z>=0&&Z<=L.width-le&&oe>=0&&oe<=L.height-Y){Te.bindFramebuffer(N.FRAMEBUFFER,ke);let Ze=L.textures[Ne],Ye=Ze.format,He=Ze.type;if(!De.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,nt),N.bufferData(N.PIXEL_PACK_BUFFER,Me.byteLength,N.STREAM_READ),L.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ne),N.readPixels(Z,oe,le,Y,ee.convert(Ye),ee.convert(He),0);let gt=E!==null?xe.get(E).__webglFramebuffer:null;Te.bindFramebuffer(N.FRAMEBUFFER,gt);let It=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Sp(N,It,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,nt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Me),N.deleteBuffer(nt),N.deleteSync(It),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,Z=null,oe=0){let le=Math.pow(2,-oe),Y=Math.floor(L.image.width*le),Me=Math.floor(L.image.height*le),Re=Z!==null?Z.x:0,Ne=Z!==null?Z.y:0;ze.setTexture2D(L,0),N.copyTexSubImage2D(N.TEXTURE_2D,oe,0,0,Re,Ne,Y,Me),Te.unbindTexture()};let M1=N.createFramebuffer(),w1=N.createFramebuffer();this.copyTextureToTexture=function(L,Z,oe=null,le=null,Y=0,Me=null){Me===null&&(Y!==0?(Us("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Me=Y,Y=0):Me=0);let Re,Ne,ke,Ze,Ye,He,nt,gt,It,_t=L.isCompressedTexture?L.mipmaps[Me]:L.image;if(oe!==null)Re=oe.max.x-oe.min.x,Ne=oe.max.y-oe.min.y,ke=oe.isBox3?oe.max.z-oe.min.z:1,Ze=oe.min.x,Ye=oe.min.y,He=oe.isBox3?oe.min.z:0;else{let Gn=Math.pow(2,-Y);Re=Math.floor(_t.width*Gn),Ne=Math.floor(_t.height*Gn),L.isDataArrayTexture?ke=_t.depth:L.isData3DTexture?ke=Math.floor(_t.depth*Gn):ke=1,Ze=0,Ye=0,He=0}le!==null?(nt=le.x,gt=le.y,It=le.z):(nt=0,gt=0,It=0);let yt=ee.convert(Z.format),Ge=ee.convert(Z.type),Rt;Z.isData3DTexture?(ze.setTexture3D(Z,0),Rt=N.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(ze.setTexture2DArray(Z,0),Rt=N.TEXTURE_2D_ARRAY):(ze.setTexture2D(Z,0),Rt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,Z.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,Z.unpackAlignment);let ut=N.getParameter(N.UNPACK_ROW_LENGTH),An=N.getParameter(N.UNPACK_IMAGE_HEIGHT),ys=N.getParameter(N.UNPACK_SKIP_PIXELS),En=N.getParameter(N.UNPACK_SKIP_ROWS),xo=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,_t.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,_t.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ze),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ye),N.pixelStorei(N.UNPACK_SKIP_IMAGES,He);let Lt=L.isDataArrayTexture||L.isData3DTexture,Hn=Z.isDataArrayTexture||Z.isData3DTexture;if(L.isDepthTexture){let Gn=xe.get(L),rn=xe.get(Z),bn=xe.get(Gn.__renderTarget),jc=xe.get(rn.__renderTarget);Te.bindFramebuffer(N.READ_FRAMEBUFFER,bn.__webglFramebuffer),Te.bindFramebuffer(N.DRAW_FRAMEBUFFER,jc.__webglFramebuffer);for(let Nr=0;Nr<ke;Nr++)Lt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,xe.get(L).__webglTexture,Y,He+Nr),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,xe.get(Z).__webglTexture,Me,It+Nr)),N.blitFramebuffer(Ze,Ye,Re,Ne,nt,gt,Re,Ne,N.DEPTH_BUFFER_BIT,N.NEAREST);Te.bindFramebuffer(N.READ_FRAMEBUFFER,null),Te.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Y!==0||L.isRenderTargetTexture||xe.has(L)){let Gn=xe.get(L),rn=xe.get(Z);Te.bindFramebuffer(N.READ_FRAMEBUFFER,M1),Te.bindFramebuffer(N.DRAW_FRAMEBUFFER,w1);for(let bn=0;bn<ke;bn++)Lt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Gn.__webglTexture,Y,He+bn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Gn.__webglTexture,Y),Hn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,rn.__webglTexture,Me,It+bn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,rn.__webglTexture,Me),Y!==0?N.blitFramebuffer(Ze,Ye,Re,Ne,nt,gt,Re,Ne,N.COLOR_BUFFER_BIT,N.NEAREST):Hn?N.copyTexSubImage3D(Rt,Me,nt,gt,It+bn,Ze,Ye,Re,Ne):N.copyTexSubImage2D(Rt,Me,nt,gt,Ze,Ye,Re,Ne);Te.bindFramebuffer(N.READ_FRAMEBUFFER,null),Te.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Hn?L.isDataTexture||L.isData3DTexture?N.texSubImage3D(Rt,Me,nt,gt,It,Re,Ne,ke,yt,Ge,_t.data):Z.isCompressedArrayTexture?N.compressedTexSubImage3D(Rt,Me,nt,gt,It,Re,Ne,ke,yt,_t.data):N.texSubImage3D(Rt,Me,nt,gt,It,Re,Ne,ke,yt,Ge,_t):L.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Me,nt,gt,Re,Ne,yt,Ge,_t.data):L.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Me,nt,gt,_t.width,_t.height,yt,_t.data):N.texSubImage2D(N.TEXTURE_2D,Me,nt,gt,Re,Ne,yt,Ge,_t);N.pixelStorei(N.UNPACK_ROW_LENGTH,ut),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,An),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ys),N.pixelStorei(N.UNPACK_SKIP_ROWS,En),N.pixelStorei(N.UNPACK_SKIP_IMAGES,xo),Me===0&&Z.generateMipmaps&&N.generateMipmap(Rt),Te.unbindTexture()},this.initRenderTarget=function(L){xe.get(L).__webglFramebuffer===void 0&&ze.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?ze.setTextureCube(L,0):L.isData3DTexture?ze.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?ze.setTexture2DArray(L,0):ze.setTexture2D(L,0),Te.unbindTexture()},this.resetState=function(){w=0,S=0,E=null,Te.reset(),te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}});function jo(n,e){let t=rs(n.length-2,Math.floor(e)),i=e-t,r=n[fn(0,t-1)],s=n[t],o=n[t+1],a=n[rs(n.length-1,t+2)];return s.map((u,l)=>{let c=(o[l]-r[l])*.42,h=(a[l]-u)*.42,d=o[l]-u;return u+i*(c+i*(3*d-2*c-h+i*(c+h-2*d)))})}function Zh(){let n=[],e=[],t=[],i=(o,a,u,l)=>{n.push(o,a,u),e.push(l.r,l.g,l.b)};function r(o,a,u,l=!1){let c=n.length/3;a.forEach((d,p)=>{let g=c+p*o;for(let y=0;y<o;y++){if(u(d,y*eo/o,i),!p)continue;let m=g+y,f=g+(y+1)%o;l?t.push(m-o,m,f,f,f-o,m-o):t.push(m-o,f-o,f,f,m,m-o)}});let h=n.length/3-o;for(let d=1;d<o-1;d++)l?t.push(c,c+d,c+d+1,h,h+d+1,h+d):t.push(c,c+d+1,c+d,h,h+d,h+d+1)}function s(o,a,u,l){let c=new Et;c.setAttribute("position",new it(n,3)),c.setAttribute("color",new it(e,3)),c.setIndex(t),c.translate(-u[0],-u[1],-u[2]),c.computeVertexNormals();let h=new st(c,l);return h.name=o,h.position.set(...u),a.add(h),h}return{sweep:r,mesh:s}}function Mc(n,e){return Array.from({length:(n.length-1)*e+1},(t,i)=>i/e)}function Bb(n,e,t){let i=[[-1.72,1.74,-1.72,1.7,.024,1.2],[-1.53,2.16,-1.55,1.27,.49,1.2],[-1.17,2.45,-1.25,1.1,.73,1.23],[-.74,2.61,-.81,1.03,.88,1.26],[-.27,2.58,-.36,1.07,.85,1.23],[.16,2.5,.29,1.02,.8,1.22],[.54,2.48,.87,.95,.84,1.21],[.87,2.5,1.48,1.01,.93,1.16],[1.05,2.62,2.05,1.26,.91,1.04],[1.09,2.79,2.45,1.71,.8,.95],[1.08,3.01,2.48,2.3,.68,.89],[1.04,3.32,2.2,2.84,.565,.84],[1.09,3.63,2.13,3.29,.505,.84],[1.24,3.86,2.19,3.67,.47,.84],[1.43,4.02,2.1,3.93,.35,.81],[1.79,4.12,1.84,4.12,.025,.79]],r=e?24:40,s=e?5:8,o=Mc(i,e?2:3),a=[5.2,6.62,7.96,9.13,10.18,11.11,12.01,12.84];for(let l of a)o.push(l-.038,l,l+.075);o.sort((l,c)=>l-c);let u=Zh();return u.sweep(r,o,(l,c,h)=>{let d=Math.round(c/eo*r),p=rs(d,r-d),g=jo(i,l)[5],y=p<=s,m=(d>r/2?-1:1)*(y?p*g/s:g+.018+(is-g-.018)*(p-s-1)/(r/2-s-1)),f=tr(m),T=hn(m),_=un((l-3)/4)*un((14-l)/2)*fn(0,f),[v,x,w,S,E]=jo(i,l-.33*_),b=1,M=Jo.clone().lerp(qh,.18+.2*fn(0,1-f)*.3);if(y){let C=a.reduce((k,O)=>rs(k,Ks(l-O)),1),P=un(1-C/.106)*(.22+.09*Ks(T));b-=P*.046,M.copy(Nb).lerp(rm,P+.1*T*T)}else M.lerp(Xh,.17+.23*fn(0,f)),M.multiplyScalar(1-.14*im(-((l-5)**2)/9)*Ks(T));let A=.5+.5*f*b;h(v+(w-v)*A,x+(S-x)*A,E*T*b,M)},!0),u.mesh("Breast and neck",n,[0,1.94,0],t)}function nm(n,e,t,i,r){let s=t>0,o=e?1.703:-.415,a=e?2.048:1.89,u=(e?.754:.675)*t,l=e?s?1.264:1.613:s?-1.12:-.79,c=e?1.1:.936,h=(e?.969:.874)*t,d=e?s?1.494:1.91:s?-1.245:-.78,p=.327,g=(e?1.014:.963)*t,y=e?1:.92,m=(e?"Front":"Hind")+(s?" R ":" L "),f=i?1:2;function T(I,B){let F=Zh();return F.sweep(i?12:18,Mc(I,f),(W,G,U)=>{let[re,me,J,ne,q,V=0]=jo(I,W),H=tr(G),he=hn(G),K=W/(I.length-1),pe=Jo.clone().lerp(Xh,.08+.12*tr((K-.37)*is)),qe=B==="arm"?.08+.12*fn(0,-he*t)+.35*un((K-.62)/.38):.08+.3*un(1-K*4)+.07*un((K-.74)*4);pe.lerp(qh,qe),U(re+H*fn(.003,ne),me+V*H,J+he*fn(.003,q),pe)}),F}let _=T(e?[[o-.075,a+.432,u,.014,.014,0],[o-.051,a+.382,u,.21,.19,0],[o-.024,a+.29,u,.389,.349,0],[o-.008,a+.11,u,.485,.44,.024],[o,a-.11,u+t*.034,.527,.466,.044],[o+(l-o)*.247,a-.341,u+t*.081,.495,.42,.068],[o+(l-o)*.743,c+.316,h-t*.062,.397,.37,.071],[l+.016,c+.095,h,.404,.381,.038],[l,c-.061,h,.346,.353,0],[l,c-.22,h,.228,.244,0],[l,c-.299,h,.015,.015,0]]:[[o,a+.507,u,.013,.016,0],[o,a+.448,u,.29,.263,.035],[o,a+.295,u,.525,.407,.094],[o,a+.061,u,.64,.494,.15],[o-.069,a-.226,u+t*.083,.648,.528,.175],[o+(l-o)*.389,a-.52,u+t*.144,.619,.508,.158],[o+(l-o)*.594,c+.213,h+t*.048,.516,.452,.156],[l+.181,c+.042,h+t*.027,.408,.388,.104],[l+.108,c-.128,h+t*.011,.283,.284,.053],[l,c-.216,h,.013,.014,0]],"arm").mesh(m+"upper",n,[o,a,u],r),v=d-(e?.115:.089),x=T([[l,c+.32,h,.015,.013,0],[l,c+.264,h,.2*y,.2*y,0],[l,c+.156,h,.343*y,.333*y,0],[l,c-.005,h,.391*y,.391*y,0],[l+(v-l)*.265,c-.148,h+(g-h)*.32,.411*y,.407*y,0],[l+(v-l)*.706,p+.263,h+(g-h)*.712,.407*y,.395*y,0],[v,p+.091,g,.394*y,.409*y,0],[v,p-.044,g,.371*y,.372*y,0],[v,p-.162,g,.305*y,.322*y,0],[v,p-.216,g,.012,.012,0]],"shin").mesh(m+"shank",_,[l,c,h],r);x.position.sub(_.position);let w=Zh(),S=[[-.052,.603,.015,.017],[-.049,.573,.241,.294],[-.011,.508,.418,.432],[.019,.407,.501,.508],[.051,.274,.558,.596],[.074,.151,.584,.631],[.074,.061,.556,.612],[.066,.013,.506,.553],[.064,.007,.13,.133]];w.sweep(i?24:44,Mc(S,f),(I,B,F)=>{let[W,G,U,re]=jo(S,I),me=hn(B),J=tr(B),ne=im(-(((Ks(me)-.351)/.111)**2))*un(J*2)*un((I-1)*.71)*un((7.9-I)/2.4),q=Jo.clone().lerp(qh,.11+ne*.84+.39*un((I-5)/2));q.lerp(Xh,.09*(1-ne)),F(d+(W+U*J-.129*ne)*y,G*y*(1-.235*ne),g+re*me*y,q)});let E=[[.004,.323,.01,.012],[.01,.294,.089,.086],[.022,.236,.148,.122],[.056,.163,.173,.139],[.112,.091,.165,.121],[.181,.034,.126,.076],[.237,.008,.076,.039],[.251,.005,.009,.007]];for(let I of[-1,0,1])w.sweep(i?8:12,Mc(E,f),(B,F,W)=>{let[G,U,re,me]=jo(E,B),J=I?1.075:1.211,ne=(G+re*tr(F))*J,q=Ub.clone().lerp(rm,.06+.38*un(-tr(F))+.17*un((B-4)/2));W(d+y*((I?.348:.484)+ne),U*y*J-52e-5,g+y*(I*(.377+.206*ne)+me*hn(F)*J),q)});let b=w.mesh(m+"paw",x,[d,p,g],r);b.position.sub(new X(l,c,h)),b.rotation.order="ZYX",b.rotation.y=-(e?.311:.384)*t;let M=new X(0,1,0);for(let I of[_,x,b]){let{normal:B,position:F,color:W}=I.geometry.attributes,G=new X,U=new X,re=new X,me=new ve,J=I===_?[o,a,u]:I===x?[l,c,h]:[d,p,g];for(let ne=0;ne<F.count;ne++){G.fromBufferAttribute(F,ne),I===b&&G.applyAxisAngle(M,b.rotation.y);let q=G.x+J[0],V=G.y+J[1],H=G.z+J[2];U.fromBufferAttribute(B,ne),me.fromBufferAttribute(W,ne);let he=un(1-fn(0,Ks(V-c)-.11)/.28),K=un(1-fn(0,Ks(V-p-.054)-.068)/.195);if(he>0&&(re.set(q-l,e?-.061:-(q-l)*.32,H-h).normalize(),U.lerp(re,he*.983).normalize(),me.lerp(Jo,he*.93)),K>0&&W.getY(ne)<.4){let pe=K*un((.496-(q-d))/.29);re.set(q-v,.065+fn(0,q-v-.14)*.55,H-g).normalize(),I===b&&re.applyAxisAngle(M,-b.rotation.y),U.lerp(re,pe*.99).normalize(),me.lerp(Jo,pe*.934)}B.setXYZ(ne,U.x,U.y,U.z),W.setXYZ(ne,me.r,me.g,me.b)}}let A=Wh(l-o,c-a),C=Wh(d-l,p-c),P=_c(c-a,l-o),k=_c(p-c,d-l);function O(I,B,F){let W=(F+(s?0:.5)+(e?0:.5))*eo,G=hn(W),U=0,re=0,me=0,J=0;I==="walk"?(U=-.307*tr(W),re=.241*fn(0,G)**1.6,me=-.23*fn(0,G)**2*tr(W),J=.027*hn(W*2)):I==="flight"?(U=e?-.34:-.46,re=(e?.55:.49)+.068*hn(W),me=-.53+.092*G):I==="strike"?(J=-.109*hn(is*F)**2,e&&s&&(re=.23*hn(is*F)**4,U=.204*hn(is*F)**4)):J=(e?.021:.009)*hn(B*eo/3);let ne=d+U-o,q=A+C-.006;_.position.y=rs(a+J,p+re+Math.sqrt(fn(.01,q*q-ne*ne)));let V=p+re-_.position.y,H=Wh(ne,V),he=_c(V,ne)-Db(fn(-1,rs(1,(A**2+H**2-C**2)/(2*A*H)))),K=_c(V-A*hn(he),ne-A*tr(he));_.rotation.z=he-P,x.rotation.z=K-k-_.rotation.z,b.rotation.z=me-(K-k)}return O}function sm(n,e){let t=new Xt({vertexColors:!0,roughness:.61,side:ft}),i=Bb(n,e,t),r=[-1,1].flatMap(o=>[nm(n,!0,o,e,t),nm(n,!1,o,e,t)]),s=new Gt;return s.name="Neck joint",s.position.set(1.69,3.55-1.94,0),i.add(s),{anchor:s,pose(o,a,u){let l=hn(a*eo/3),c=o==="strike"?hn(is*u)**2:0,h=o==="idle"?l:0;i.scale.set(1+.003*h,1+.01*h-.013*c,1+.016*h),i.position.y=1.94-.057*c+(o==="walk"?.027*hn(u*eo*2):0);for(let d of r)d(o,a,u)}}}var hn,tr,is,rs,fn,Ks,im,Wh,_c,Db,eo,Fb,un,Jo,Xh,qh,Nb,rm,Ub,om=We(()=>{In();({sin:hn,cos:tr,PI:is,min:rs,max:fn,abs:Ks,exp:im,hypot:Wh,atan2:_c,acos:Db}=Math),eo=is*2,Fb=n=>fn(0,rs(1,n)),un=n=>(n=Fb(n),n*n*(3-2*n)),Jo=new ve(14434352),Xh=new ve(15882547),qh=new ve(11413296),Nb=new ve(16764551),rm=new ve(14583614),Ub=new ve(16770220)});function zb(n){let e=[],t=[],i=[],r=(y,m)=>{let f=e.length/3;return e.push(y.x-no[0],y.y-no[1],y.z-no[2]),t.push(m.r,m.g,m.b),f};function s(y,m,f,T){i.push(y,m,f,y,f,T)}function o(y,m,f,T=!1){let _=new X(0,0,1),v=0;for(let x=0;x<y.length;x++){let w=(y[x+1]||y[x]).clone().sub(y[x-1]||y[x]).normalize(),S=new X().crossVectors(_,w).normalize();_.crossVectors(w,S).normalize();let E=m[x],b=e.length/3;for(let M=0;M<f;M++){let A=2*to*M/f,C=S.clone().multiplyScalar(Jh(A)).addScaledVector(_,Pi(A)),P=y[x].clone().addScaledVector(C,E),k=Math.max(0,C.y*.78+C.z*.62),O=Li.red.clone().lerp(Li.rim,T?.04:Math.max(0,.33-C.y*.46));if(O.lerp(Li.sun,fi(k,2)*.49),T&&O.lerp(Li.accent,.58*fi(x/(y.length-1),1.25)),r(P,O),x){let I=(M+1)%f;s(v+M,v+I,b+I,b+M)}}if(!x||x===y.length-1){let M=r(y[x],Li.red);for(let A=0;A<f;A++){let C=b+A,P=b+(A+1)%f;x?i.push(M,C,P):i.push(M,P,C)}}v=b}}function a(y,m,f,T,_){let v=n?11:20,x=_===2?n?4:7:n?9:15,w=[];for(let b of[1,-1]){let M=[];for(let A=0;A<=v;A++){let C=[],P=.052+.948*(A/v),k=y(P),O=m(P);for(let I=0;I<=x;I++){let B=I/x,F=4*B*(1-B),W=f*F*P*P*P,G=k.clone().lerp(O,B);G.y+=W,G.z+=T*F*P*(1.36-P)+b*(.006+.016*F*Pi(to*P));let U=_===0?1:_===1?.93:.56,re=(1-fi(1-B,6)*.78)*(1-fi(B,7)*.56),me=U*re,J=Li.rim.clone().lerp(Li.rose,.23+.76*me);if(J.lerp(Li.glow,Math.min(1,me*fi(P,1.12)*1.4)),J.lerp(Li.haze,Math.min(1,U*fi(P,4))*.92),J.lerp(Li.gold,U*fi(P,19)*.9),J.multiplyScalar(1+.82*U*fi(P,1.42)+.3*F*P),b<0&&J.multiplyScalar(.91),C.push(r(G,J)),A&&I){let ne=M[A-1];b===1?s(ne[I-1],C[I-1],C[I],ne[I]):s(ne[I-1],ne[I],C[I],C[I-1])}}M.push(C)}w.push(M)}let[S,E]=w;for(let b=0;b<x;b++)s(S[v][b+1],S[v][b],E[v][b],E[v][b+1]),s(S[0][b],S[0][b+1],E[0][b+1],E[0][b]);for(let b=0;b<v;b++)s(S[b+1][0],S[b][0],E[b][0],E[b+1][0]),s(S[b][x],S[b+1][x],E[b+1][x],E[b][x])}a(Qh,Yh,.403,.26,0),a(Yh,am,.297,.228,1),a(am,$h,.052,.144,2);let u=n?12:21,l=[],c=[];for(let y=u;y>=1;y--){let m=y/u,f=.88*m+.12;l.push($h(f)),c.push(.139+.066*f*f)}let h=new Hs($h(.12),$n([.699,3.674,1.016]),$n([.645,3.597,1.033]),Qh(.118)),d=n?8:14;for(let y=0;y<=d;y++)l.push(h.getPoint(y/d)),c.push(.139-.009*y/d+.004*Pi(to*y/d));for(let y=1;y<=u;y++){let m=.118+.882*y/u;l.push(Qh(m)),c.push(.008+.137*fi(1-m,.77))}o(l,c,n?9:16);let p=Array.from({length:u+1},(y,m)=>m/u);o(p.map(Yh),p.map(y=>.01+.05*fi(1-y,.8)),n?6:10,!0);let g=new Et;return g.setAttribute("position",new it(e,3)),g.setAttribute("color",new it(t,3)),g.setIndex(i),g.computeVertexNormals(),g}function lm(n,e=!1){let t=zb(e),i=new Xt({vertexColors:!0,side:ft,roughness:.57}),r=[1,-1].map(o=>{let a=o>0?t:t.clone().scale(1,1,-1);if(o<0){let l=a.index.array;for(let c=0;c<l.length;c+=3){let h=l[c];l[c]=l[c+1],l[c+1]=h}}let u=new st(a,i);return u.name=o>0?"Right wing":"Left wing",u.position.set(no[0],no[1],o*no[2]),n.add(u),u});function s(o,a,u){let l=2*to*u,c=0,h=0,d=0;if(o==="flight")c=.82+.09*Jh(l),h=.155+.655*Pi(l-.3),d=-.17+.1*Jh(l+.38);else if(o==="strike"){let p=fi(Pi(to*u),2);c=.54*p,h=p*(.18+.34*Pi(l-2.4)),d=-.11*p}else if(o==="walk")c=.042+.026*Pi(2*l),h=.066*Pi(2*l-.3),d=.035*Pi(2*l);else{let p=Pi(a*2*to/3);c=.028*p,h=.041*p,d=-.022*p}r.forEach((p,g)=>{let y=g?-1:1;p.rotation.set(y*h,y*c,d,"XYZ")})}return{pose:s}}var to,Pi,Jh,fi,$n,jh,no,wc,Qh,Yh,am,Ob,$h,Li,cm=We(()=>{In();({PI:to,sin:Pi,cos:Jh,pow:fi}=Math),$n=n=>new X(...n),jh=(n,e,t,i)=>{let r=new Hs($n(n),$n(e),$n(t),$n(i));return s=>r.getPoint(s)},no=[1.08,2.24,.68],wc=[.65,3.58,1.02],Qh=jh(wc,[-.13,3.62,1.19],[-1.55,2.9,1.44],[-1.71,1.925,1.32]),Yh=jh(wc,[.13,3.2,1.26],[-.38,2.39,1.39],[-.47,1.76,1.27]),am=jh(wc,[.46,3.14,1.02],[.34,2.4,1.04],[.69,2,.92]),Ob=new Bt([$n(wc),$n([.527,3.25,1.025]),$n([.535,2.89,1]),$n([.622,2.73,.96]),$n([1.075,2.45,.795]),$n([1.236,2.085,.476])],!1,"catmullrom",.4),$h=n=>Ob.getPoint(n),Li={red:new ve("#bd2e33"),sun:new ve("#f45d36"),rim:new ve("#851e2e"),rose:new ve("#db482b"),accent:new ve("#f57436"),glow:new ve("#ffb23e"),haze:new ve("#ffcc66"),gold:new ve("#ffdf86")}});function Kh(n,e){let t=Sr(n.length-2,Math.floor(e)),i=e-t;return n[t].map((r,s)=>{let o=n[ki(0,t-1)][s],a=n[t+1][s],u=n[Sr(n.length-1,t+2)][s];return r+i*.5*(a-o+i*(2*o-5*r+4*a-u+i*(3*(r-a)+u-o)))})}function ef(n,e,t,i,r){let s=new Et,o=[],a=[],u=[];for(let c=0;c<=e;c++)for(let h=0;h<t;h++){let[d,p]=r(c/e,h);if(o.push(d.x,d.y,d.z),a.push(p.r,p.g,p.b),c){let g=(c-1)*t+h,y=(c-1)*t+(h+1)%t;u.push(g,y,g+t,y,y+t,g+t)}}for(let c of[0,e*t]){let h=o.length/3,d=new X,p=new X;for(let g=0;g<t;g++){d.add(new X().fromArray(o,(c+g)*3)),p.add(new X().fromArray(a,(c+g)*3));let y=c+g,m=c+(g+1)%t;c?u.push(h,y,m):u.push(h,m,y)}o.push(...d.divideScalar(t).toArray()),a.push(...p.divideScalar(t).toArray())}s.setAttribute("position",new it(o,3)),s.setAttribute("color",new it(a,3)),s.setIndex(u),s.computeVertexNormals();let l=new st(s,i);return l.name=n,l}function hm(n,e=!1){let t=new Xt({vertexColors:!0,roughness:.63,side:ft}),i=new ui({vertexColors:!0,side:ft,toneMapped:!1}),r=new Dt;r.name="Tail swivel",r.position.set(-1.21,1.68,0),n.add(r);let s=e?16:26,o=e?5:8,a=new Bt(tf.map(v=>new X(v[0],v[1],v[2])),!1,"catmullrom",.5),u=ef("Tapered tail",e?24:44,s,t,(v,x)=>{let w=a.getTangent(v),S=a.getPoint(v).sub(r.position),E=new X(-w.y*di((v-.228)/.133),w.x,0).normalize(),b=w.clone().cross(E).normalize(),[,,,M,A,C]=Kh(tf,v*(tf.length-1)),P=ki(.04,C),k=e?.063:.029,O=x<=o,I=O?-P+2*P*x/o:P+k+(2*wr-2*(P+k))*(x-o-1)/(s-o-2);S.addScaledVector(E,Ko(I)*M).addScaledVector(b,wn(I)*A);let B=O?Jn(16764551).lerp(Jn(15898450),di(v*.9)):Jn(14434352).lerp(Jn(11543345),di((v-.38)*2.8));return O||(B.lerp(Jn(16535594),di((v-.775)*5)),B.multiplyScalar(1-.16*ki(0,-Ko(I))*di(1-v*2))),O&&v>.72&&B.lerp(Jn(12396072),di((v-.72)*8)),[S,B]});r.add(u);let l=new Dt;l.name="Wick",l.position.set(-2.488,2.806,.272).sub(r.position),r.add(l);let c=new Dt;c.name="Living ember",l.add(c);let h=new Gt;h.name="Ember centre",h.position.y=.897,c.add(h);let d=e?15:26,p=e?[0,3,4,6,7,8,9,10,11,12,15]:[0,5,6,9,10,13,16,17,20,21,26],g=[16744996,16734992,16753438,16765507,16774787,16777130,16772708,16763191,16758309,16747284,16735254].map(Jn),y=ef("Flame",e?25:45,d*2,i,(v,x)=>{let[w,S,E,b,M,A,C,P,k]=Kh(um,v*(um.length-1)),O=ki(.3,E-S),I=K=>Vb(1-2*di((K-S)/O)),B=x<=d?1:-1,F=x<=d?x:2*d-x,W=ki(.18,Sr(wr-.7,I(b))),G=Sr(wr-.18,ki(W+.48,I(M))),U=Sr(G-.21,ki(W+.104,I(A))),re=ki(U+.11,Sr(G-.1,I(C))),me=[0,W-.045,W,U-.04,U,(U+re)/2,re,re+.04,G,G+.04,wr],J=p.findIndex((K,pe)=>pe>0&&K>=F),ne=(F-p[J-1])/(p[J]-p[J-1]),q=me[J-1]+ne*(me[J]-me[J-1]),V=g[J-1].clone().lerp(g[J],ne),H=di(1-Sr(q,wr-q)/.44)**2;return V.lerp(Jn(16761143),H*di((161-w)/50)*.66),V.lerp(Jn(16271380),di((w-114)/50)),V.lerp(Jn(16756780),.41*di((w-133)/30)*H),[new X((S+O*(1-Ko(q))*.5)/100,w/100,(k+B*wn(q)*ki(.2,P))/100),V]});c.add(y);function m(v,x,w,S){let E=new Dt;E.position.set(w,S,0),c.add(E);let b=e?9:14,M=new Bt(x.map(C=>new X(C[0],C[1],C[2])),!1,"catmullrom",.5),A=ef(v,e?10:16,b,i,(C,P)=>{let k=M.getTangent(C),O=M.getPoint(C).multiplyScalar(.01).sub(E.position),I=new X(-k.y,k.x,0).normalize(),B=k.clone().cross(I).normalize(),F=2*wr*P/b,W=Kh(x,C*(x.length-1))[3]/100;O.addScaledVector(I,Ko(F)*W).addScaledVector(B,wn(F)*W*.84);let G=Jn(16738580).lerp(Jn(16748819),.5-.45*Ko(F));return[O,G]});return E.add(A),E}let f=m("Split flame",[[-11,84,-7,20],[-10,105,-8,17],[-19,116,-9,10],[-33,119,-10,6],[-42,114,-10,3],[-45,106,-10,.2]],-.05,.88),T=m("Ember curl",[[17,32,2,16],[37,28,4,13],[48,35,5,7],[52,40,5,3],[50,48,4,.2]],.2,.32);function _(v,x,w){let S=w*2*wr,E=v==="walk",b=v==="flight",A=v==="strike"?wn(w*wr)**2:0,C=(E?.195:b?.118:.102)*wn(S);r.rotation.set(.056*wn(S),C,-.05*wn(S)+(b?.112:0)+.094*A),l.rotation.set(-.074*wn(S),.598+.147*wn(S*2),-.081*wn(S*2)+.06*A);let P=.058*wn(S*3)+.021*wn(S*5);c.scale.set(1-P*.65+A*.12,1+P+A*.14,1+P*.4),f.rotation.z=.126*wn(S*3),T.rotation.z=.111*wn(S*2)}return _("idle",0,0),{pose:_,fire:h}}var wn,Ko,wr,ki,Sr,Vb,di,Jn,tf,um,fm=We(()=>{In();({sin:wn,cos:Ko,PI:wr,max:ki,min:Sr,acos:Vb}=Math),di=n=>Sr(1,ki(0,n)),Jn=n=>new ve(n);tf=[[-.68,1.84,0,.69,.78,1.27],[-.99,1.8,0,.74,.838,1.25],[-1.25,1.698,0,.682,.754,1.205],[-1.73,1.4,0,.465,.566,1.152],[-2.13,1.304,.062,.397,.448,1.108],[-2.49,1.369,.152,.394,.413,1.02],[-2.79,1.592,.193,.354,.359,.962],[-2.973,1.938,.209,.302,.312,.86],[-3.029,2.253,.216,.231,.251,.648],[-2.99,2.459,.23,.184,.199,.455],[-2.886,2.635,.26,.145,.156,.268],[-2.689,2.819,.303,.115,.121,.102],[-2.467,2.953,.392,.072,.078,.042],[-2.347,3.135,.489,.005,.005,.042]],um=[[2,-12,-11,-11.9,-11.3,-11.7,-11.4,.5,-3],[10,-12,15,-3,11,0,5,10,-2],[19,-14,36,-6,24,3,14,18,-3],[31,-20,49,1,29,8,22,26,-1],[44,-45,45,-13,25,-1,23,32,-4],[59,-53,42,-29,17,-8,16,39,-8],[69,-54,62,-33,26,-13,17,43,-9],[83,-50,81,-32,59,-12,30,47,-9],[99,-37,93,-26,72,-3,60,47,-5],[111,-21,95,-16,73,24,62,43,1],[120,12,93,17,69,37,55,39,6],[128,26,90,29,62,44,53,35,9],[141,21,83,29,51,43,46,30,11],[153,5,71,15,35,29,31,25,12],[164,-2,53,5,18,11,13,20,13],[175,-1,26,3,8,5,6,12,12],[187,7,15,9,12,10,11,5,9],[197,20,21,20.2,20.7,20.4,20.5,.5,6]]});function ym(n,e){let t=0;for(;t<n.length-2&&e>n[t+1][0];)t++;let i=n[Fi(0,t-1)],r=n[t],s=n[t+1],o=n[vm(n.length-1,t+2)],a=s[0]-r[0],u=Di((e-r[0])/a),l=1-u;return r.map((c,h)=>c*l*l*(1+2*u)+s[h]*u*u*(3-2*u)+a*u*l*(l*(s[h]-i[h])/(s[0]-i[0])-u*(o[h]-c)/(o[0]-r[0])))}function io(n,e,t,i=!1,r=!1){let s=[],o=[],a=[],u=ea(t);function l(d,p,g,y=1,m=!1){let f=s.length/3,T=m?d:d+1;for(let _=0;_<=p;_++)for(let v=0;v<T;v++){let[x,w]=g(v/d,_/p);if(s.push(...x.sub(u).toArray()),o.push(...w.toArray()),_<p&&v<d){let S=f+_*T+v,E=f+_*T+(v+1)%T;y>0?a.push(S,E,S+T,E,E+T,S+T):a.push(S,S+T,E,E,S+T,E+T)}}}function c(d,p,g,y=14,m=16,f=1,T=!1){let _=new Bt(d.map(([M,A,C])=>new X(M,A,C*f)),!1,"catmullrom",.45),v=new Bt(d.map(([,,,M,A])=>new X(M,A??M,0)),!1,"catmullrom",.45),x=new X(0,0,1),w=new X,S,E,b;l(y,m,(M,A)=>{M||(S=_.getTangent(A),E=_.getPoint(A),b=v.getPoint(A),w.crossVectors(x,S).normalize(),x.crossVectors(S,w).normalize());let C=T?1-.018*ss(Fi(0,Ii((A+.03)*dn*9)),12):1,P=E.clone().addScaledVector(w,Fi(5e-4,b.x)*Ii(M*dn*2)*C).addScaledVector(x,Fi(5e-4,b.y)*Sn(M*dn*2)*C),k=pi(p).lerp(pi(g),A).multiplyScalar(C<.99?.88:1);return[P,k]},1,!0)}function h(){let d=new Et;d.setAttribute("position",new it(s,3)),d.setAttribute("color",new it(o,3)),d.setIndex(a),d.computeVertexNormals();let p=i?new ui({vertexColors:!0,side:ft}):new Xt({vertexColors:!0,side:ft,roughness:r?.26:.64}),g=new st(d,p);return g.name=e,n.add(g),g}return{sweep:c,sheet:l,finish:h}}function mm(n,e){let[,t,i,r]=ym(xm,n),s=Di(2*(e-i)/(t-i)-1,-1,1);return r*ss(Fi(0,1-ss(gm(s),2.4)),1/2.4)}function bm(n,e=!1){let t=new Dt;t.name="Head",n.add(t);let i=[1.69,3.55,0],r=[1.91,3.685,0],s=io(t,"Crown and muzzle",i),o=new Dt;o.name="Jaw",t.add(o),o.position.copy(ea(r).sub(ea(i)));let a=io(o,"Chin",r),u=io(t,"Mouth and teeth",i),l=io(t,"Crests and horns",i),c=f=>e?Math.ceil(f*.61):f;function h(f,T,_,v,x){f.sheet(c(36),c(52),(w,S)=>{let E=Tr(T[0][0],T.at(-1)[0],(1-Ii(S*dn))*.5),[,b,M,A]=ym(T,E),C=2*dn*w,P=Tr(M,b,.5+pm(Sn(C),2/2.4)*.5),k=A*pm(Ii(C),2/2.4),O=pi(_).lerp(pi(v),.5+.5*Sn(C));if(x){let I=Math.exp(-(((E-2.48)*4.5)**2+((P-4.066)*5.6)**2));O.multiplyScalar(1-.44*I)}return[new X(E,P,k),O]},-1,!0)}h(s,xm,"c73323","ef4a2b",!0),h(a,Hb,"ffcf8c","ffe2a8",!1),h(u,[[1.92,3.75,3.73,.32],[2.15,3.785,3.625,.585],[2.44,3.711,3.49,.482],[2.76,3.641,3.385,.353],[2.945,3.61,3.322,.255],[3.067,3.566,3.39,.104],[3.095,3.489,3.489,1e-5]],"8c3027","300f1c",!1);for(let f of dm){let T=(_,v,x,w,S=12,E=14,b=!1)=>_.sweep(v,x,w,c(S),c(E),f,b);T(l,[[1.898,4.27,.36,.264],[1.76,4.42,.51,.248],[1.55,4.51,.648,.195],[1.28,4.575,.793,.142],[1.068,4.759,.875,.096],[.977,4.967,.862,.024],[.976,4.995,.857,0]],"e5944b","fff2b9",19,42,!0),T(l,[[1.948,4.243,.343,.167],[1.69,4.203,.485,.252,.203],[1.384,4.231,.634,.166,.148],[1.031,4.109,.819,.02,.019],[1,4.101,.83,0]],"b8202b","f24a27"),T(l,[[2.062,4.077,.483,.171],[1.829,4.047,.61,.199,.15],[1.56,4.112,.731,.137,.1],[1.388,4.2,.844,0]],"bf2424","ff6732"),T(l,[[1.9,3.964,.399,.197],[1.66,3.907,.518,.203,.17],[1.41,3.766,.617,.133,.102],[1.267,3.544,.739,0]],"ae1724","e54425"),T(l,[[1.737,3.904,.363,.193],[1.556,3.703,.459,.172,.153],[1.506,3.477,.513,.081,.11],[1.54,3.3,.548,0]],"9e1c26","e94422"),T(l,[[2.18,4.301,.08,.084],[1.901,4.516,.171,.172,.164],[1.639,4.716,.247,.092,.095],[1.36,4.789,.285,0]],"b62224","a7202d"),T(l,[[2.695,4.042,.376,.006],[2.616,4.149,.465,.086,.082],[2.454,4.29,.568,.101,.117],[2.202,4.401,.623,.092,.073],[2.002,4.383,.662,.012]],"f47219","ffb135",16,20),T(l,[[2.51,4.267,.548,.047],[2.32,4.412,.551,.082],[2.064,4.544,.569,.001]],"f67218","fc9320"),T(u,[[2.647,3.666,.412,.046],[2.65,3.585,.423,.048],[2.68,3.486,.423,.002]],"ffdb8c","fff7cd",10,7),s.sheet(c(22),c(5),(_,v)=>{let x=3.041+.062*v*Ii(2*_*dn),w=3.746-.048*v*Ii(2*_*dn)+.032*v*Sn(2*_*dn);return[new X(x,w,f*(mm(x,w)+.008)),pi("481621").lerp(pi("9d3022"),v*v)]},f,!0)}l.sweep([[2.44,4.283,0,.02],[2.31,4.421,0,.152,.21],[2.08,4.603,0,.149,.177],[1.929,4.739,0,.092],[1.756,4.854,0,0]],"ca3026","b8232c",c(14),c(14)),s.finish(),a.finish(),l.finish(),u.finish();let p=io(o,"Tongue",r);h(p,[[1.855,3.71,3.69,.01],[2.22,3.788,3.51,.518],[2.53,3.624,3.459,.487],[2.737,3.538,3.386,.39],[2.98,3.422,3.35,.251],[3.033,3.372,3.368,.001]],"631d1b","b7332d",!1),p.finish();let g=[];for(let f of dm){let S=function(E,b,M,A,C,P,k){v.sheet(c(C>=5?13:25),c(C>=5?4:10),(O,I)=>{let B=(O-.5)*dn,F=E+M*Sn(B),[W,G]=x(F),U=Tr(W,G,.056),re=Tr(W,G,.856),me=A*Fi(.001,Ii(B)),J=Tr(Di(b-me,U,re),Di(b+me,U,re),I);return[w(F,J,C),pi(P).lerp(pi(k),Di(.5+.5*(J-b)/A))]},f)},T=new Dt;T.name=f>0?"Left eyelid":"Right eyelid";let _=[2.45,4.08,.58*f];T.position.copy(ea(_).sub(ea(i))),t.add(T),g.push(T);let v=io(T,"Amber iris "+f,_,!0),x=E=>{let b=Di((E-2.156)/.541),M=ss(Fi(1e-5,Sn(dn*b)),.658),A=4.213-.218*b;return[A-.218*M,A+.132*M]},w=(E,b,M)=>{let[A,C]=x(E),P=Di((b-A)/(C-A)),k=.046*ss(Fi(0,Sn(dn*(E-2.156)/.541)),.64)*Sn(dn*P);return new X(E,b,f*(mm(E,b)+.009+k+M*.0046))};for(let E of[0,1])v.sheet(c(30),c(8),(b,M)=>{let A=2.156+.541*Tr(.078*E,1-.041*E,b),[C,P]=x(A),k=Tr(C,P,Tr(.044*E,1-.134*E,M));return[w(A,k,E),E?pi("fff8cd").lerp(pi("efb878"),M**3):pi("3e1014")]},f);S(2.494,4.039,.16,.196,2,"7c2c0a","4d1607"),S(2.494,4.039,.144,.177,3,"ffc434","a33a07"),S(2.505,4.065,.087,.129,4,"461304","210d0a"),S(2.483,4.109,.024,.029,5,"fffbe3","ffffff"),S(2.557,3.976,.012,.013,5,"ffdd76","ffea98"),v.finish()}t.traverse(f=>{if(!(f instanceof st))return;let T=f.geometry.attributes.position;for(let _=0;_<T.count;_++){let v=T.getX(_),x=v+(f.parent===o?r[0]:f.parent===t?i[0]:2.45);T.setX(_,v-.145*Di((x-2.699)/.51))}f.geometry.computeVertexNormals()});let y=new Gt;y.name="Breath socket",y.position.set(3.022-i[0],3.403-i[1],0),t.add(y);function m(f,T,_){let v=dn*2*_,x=Sn(v),w=f==="flight",S=f==="walk",E=f==="strike",b=E?Sn(dn*Di(_/.46))**2:0,M=E?Sn(dn*Di((_-.24)/.73))**2:0;t.rotation.set(0,-.206+.175*M+(S?.041*Sn(v):w?.017*Sn(v):.028*x),.027*x+(S?.051*Sn(2*v):0)+(w?.069*Ii(v):0)+.18*b-.07*M,"YXZ"),o.rotation.z=-.006*(1-Ii(v))-.278*M-.023*b,y.position.y=3.403-i[1]-.095*M;let A=f==="idle"?ss(Fi(0,Ii(v-4.72)),130):0;for(let C of g)C.scale.y=1-.99*A}return{pose:m,mouth:y}}var Ii,Sn,dn,gm,Fi,vm,ss,W4,pi,Di,Tr,ea,dm,xm,Hb,pm,_m=We(()=>{In();({cos:Ii,sin:Sn,PI:dn,abs:gm,max:Fi,min:vm,pow:ss,sqrt:W4}=Math),pi=n=>new ve("#"+n),Di=(n,e=0,t=1)=>vm(t,Fi(e,n)),Tr=(n,e,t)=>n+(e-n)*t,ea=n=>new X(...n),dm=[1,-1];xm=[[1.17,4.016,4.009,.003],[1.27,4.3,3.75,.3],[1.53,4.52,3.49,.562],[1.81,4.64,3.47,.68],[2.06,4.67,3.57,.729],[2.29,4.6,3.624,.706],[2.49,4.46,3.548,.638],[2.66,4.2,3.493,.54],[2.765,3.978,3.47,.481],[2.92,3.935,3.445,.457],[3.085,3.864,3.441,.363],[3.168,3.78,3.493,.237],[3.205,3.635,3.635,1e-5]],Hb=[[1.55,3.667,3.648,.01],[1.73,3.91,3.45,.543],[1.96,3.88,3.364,.694],[2.16,3.836,3.336,.712],[2.4,3.674,3.281,.643],[2.74,3.504,3.208,.495],[2.96,3.416,3.206,.354],[3.06,3.401,3.233,.227],[3.113,3.328,3.328,1e-5]],pm=(n,e)=>Math.sign(n)*ss(gm(n),e)});function Mm(n=!1){let e=new Dt;e.name="Embertail";let t=sm(e,n),i=lm(e,n),r=hm(e,n),s=new Dt;s.name="Neck",e.add(s);let o=bm(s,n);function a(u,l,c){t.pose(u,l,c),t.anchor.parent.updateMatrix(),s.position.copy(t.anchor.position).applyMatrix4(t.anchor.parent.matrix),s.rotation.set(0,0,0),o.pose(u,l,c),i.pose(u,l,c),r.pose(u,l,c)}return a("idle",0,0),{root:e,pose:a,mouth:o.mouth,fire:r.fire}}var wm=We(()=>{In();om();cm();fm();_m()});function Xe(n,e,t,i,r,s){let[o,a,u,l,c,h,d,p,g]=s.split(" ").map(y=>"#"+y);nf[n]=Object.freeze({element:e,secondary:r===e?void 0:r,tip:i,wing:t,mark:r,main:o,shadow:a,light:u,belly:l,horn:c,accent:h,glow:d,ink:p,membrane:g})}function Tm(n){if(!Object.hasOwn(Sm,n))throw new RangeError("Unknown species");return Sm[n]}var nf,Sm,Am=We(()=>{Ra();nf={};Xe("ember","fire","fire","fire","fire","dc4030 9d2330 fb6d39 ffd291 ffe3a5 ff9224 fff17b 8a1d2e ffa43b");Xe("nightveil","dark","dark","dark","dark","383c50 181c31 535a6c 799abe b4eaff 4fc5fa 94faff 101228 33446d");Xe("voltclaw","volt","volt","volt","volt","ffbf19 dd740e ffee50 fff0a2 383451 ffef3d fffdbb 19152e ffe33f");Xe("ashdrift","smoke","smoke","smoke","smoke","897f94 4d435d bcb0c5 ebdccd d2c2c4 f2c3ab fff4df 3e334b b7a2bb");Xe("cinderwing","fire","smoke","smoke","smoke","c85130 832833 ff8d3e ffc085 473549 ff9732 ffda87 46293a 92616d");Xe("duskfire","fire","dark","fire","dark","722039 2e1830 c9393b e58e68 efb493 ff6232 ffd074 231731 481d3a");Xe("wraith","smoke","smoke","dark","dark","574780 30254f 8e79ae c4c5ea e5d7ff b58df8 78fcf1 261e4a 635999");Xe("sunburst","fire","fire","volt","volt","ef6824 b33318 ff9e20 ffe9a3 743d30 ffc821 fff894 853025 ffac26");Xe("tempest","smoke","volt","smoke","volt","4b638e 29305b 8ea7bc efdfbc fcf0a7 ffd144 fff8ac 272543 929bc7");Xe("nightbolt","dark","dark","volt","volt","33234f 211339 6747a0 9381cc e8e3ff bb77ff ffec8c 160e2f 58309e");Xe("brook","smoke","water","water","smoke","27bccc 126487 62faf0 fdebc4 fff2c9 25f3e3 9bfffc 14508a 54efed");Xe("fern","fire","leaf","leaf","smoke","88ac30 416220 bde748 ffde91 b18550 eadc4b f7ff9c 395c21 aed32e");Xe("brine","volt","water","volt","volt","3988ad 1e497d 72e5ef f1dca0 404273 fbd16b fff0ab 152b5d 44bfc6");Xe("briar","dark","leaf","stone","dark","326853 162a36 4b9979 acbfa0 e8b684 e18083 ffade8 2d1b41 6b2673");Xe("umbra","dark","dark","dark","volt","251447 130c2c 572d76 8c638f c6a0ff fc56ba ffe5ab 140c33 9b307a");Xe("kite","volt","volt","volt","volt","7543c1 43218a ad6dee f9da9d ffee9f eaff7f fff8bf 3a1d6f b588e4");Xe("cinder","fire","stone","stone","fire","b95f39 622a28 df8851 f2b166 f5b95a edb051 ffef99 492332 b07034");Xe("opal","smoke","water","ice","dark","637ed2 2c448c 78bcfb c3f1f8 fbe8ff c89ae7 fffbf9 2d3983 d5bbf4");Xe("thicket","fire","leaf","stone","smoke","4d8444 234837 79bb51 e4e7a8 b7794e edbd58 f7eb94 533429 91b738");Xe("aurora","volt","water","ice","smoke","654ac9 302178 9e8dfe dfcaff 95efff 62ffad e7ff8c 37267a e965d7");Xe("star","fire","fire","fire","fire","e66331 aa3024 fda330 ffeaae fff5bb e8bd43 fffebb c74223 fcda50");Xe("sunroot","fire","leaf","petal","fire","78a22e 525722 b3d33f f8df99 d0882f ff8334 fff86a 782a19 ffad25");Xe("skytide","smoke","water","smoke","volt","5482c8 284a9d 86bbff ddeaff f3eeff ffc148 ffed91 3d346e 9bdcfb");Xe("jade","smoke","leaf","water","smoke","119675 0f455d 3ae4a9 e0ffbf 9af5d4 85ffb5 f6ffcb 124d51 8df590");Xe("puff","smoke","smoke","water","smoke","60c7ca 247389 8fe8ec fcf6d4 8c94ea f5afd7 fdeeff 3c6ea5 b7eefa");Xe("sprig","fire","leaf","water","dark","5fbb8d 236847 8ae655 e8f0ae c7ee86 48d7cd d3fef9 23654a 8aee95");Xe("flint","fire","stone","stone","dark","634647 3c252b 87605a e49d60 e3c490 ff6426 ffd657 281a27 cf4422");Xe("ribbon","volt","smoke","fire","volt","d04d93 782356 f784be fde6a1 fdf183 fedd37 fffba5 702879 f87072");Xe("coral","smoke","petal","water","fire","317cc3 253470 5bbee9 f8d6c0 ffaf90 ff836d ffe4bc 3b4173 f37d92");Xe("acorn","fire","stone","leaf","smoke","985a31 553123 c28941 f3d684 f3c65d 99c54c eeff83 52271e b57631");Xe("candle","fire","petal","fire","smoke","ef9233 ab431d f9c755 fff6be fff5ce ffda44 fff88c 6c3618 d45f23");Xe("squall","volt","stone","volt","volt","4e5aa2 182a4c 839be1 e8c788 e9bd69 ffdf44 fdf4a8 2c2148 b78346");Xe("glacier","smoke","ice","ice","dark","6babd0 355692 b6f5ff deffff f0edff 40d7ef fcffff 395b9e 99efff");Xe("orchid","smoke","petal","petal","smoke","33a78f 1c5766 69edb1 f8fbc1 fcc0f4 f383cb ffdfd6 76377e f389bd");Xe("comet","fire","stone","fire","volt","c6344c 7e1731 fd6d41 fcc584 f5d378 f58423 fff17b 501931 ea5738");Xe("eclipse","dark","volt","dark","dark","40408b 251849 6d59bd c0acf4 efc559 fbd160 fcfabc 1a1446 9470de");Xe("dew","smoke","leaf","water","smoke","66d7b5 247680 a7f6c7 fff0c5 a7e87a 26e6ff dcffff 164864 76dca4");Xe("soot","fire","fire","smoke","smoke","614656 301e34 99654e f0b382 ffaf56 ff7130 ffdb62 20132c c95d35");Xe("thimble","fire","leaf","stone","dark","b37345 6d2f32 ebaa55 ffe49a c9e092 aed858 ffe586 502332 8aae35");Xe("glass","dark","ice","ice","dark","234c68 122234 478aa4 ddf1fb 8afcfb 5cdaff f8ffff 12243b 47cacf");Xe("nettle","volt","volt","leaf","volt","6db426 187160 c3e338 f6f7a4 195443 f3ff4f fffec5 10382c 87cf23");Xe("moth","fire","petal","petal","fire","ef812a b7391b ffcf53 fff2cf ffe1a1 fff064 fffff0 6a2831 ffbe22");Xe("bell","smoke","water","petal","dark","829df2 424d95 b2edff effcff f6deff df9adc fff7f0 302858 a4b6f4");Xe("hook","volt","dark","stone","fire","ac2248 5d163d f35533 fbd7a7 ffd485 f69432 fff756 491b37 f4614a");Xe("fox","dark","smoke","petal","dark","ca482f 501838 ff8340 ffdcaf fff6d6 54e6ea bdffff 38152c 682556");Xe("amber","fire","stone","stone","volt","db850e 8e3016 ffc448 fff3b2 55342b 6cf29d fff876 54231e fdaa28");Xe("lace","dark","petal","leaf","dark","614f9c 272049 a481de ebdfff efc3fc ff9cce fffbff 23194a bd96f2");Xe("rime","smoke","ice","stone","volt","3d65b2 182e5a 69affc d0effa c4f8ff 45f1df edfffc 112846 769fd7");Xe("dawn","fire","petal","petal","smoke","ea6480 982148 ffa591 fff1b7 ffd584 ffbc27 fffbb8 702541 f99f51");Xe("solstice","dark","ice","ice","volt","103d67 0d163a 18679b f4edd8 d7ffff ffb326 fffca9 0d1332 26abdb");Sm=Object.freeze(Object.fromEntries(_n.map(n=>{if(!nf[n])throw new Error("Missing visual recipe for "+n);let{tier:e,name:t,role:i}=Ie[n];return[n,Object.freeze({...nf[n],id:n,name:t,tier:e,role:i})]})))});function Wb(n,e,t){let i=n.geometry;for(let r=0;r<t;r++){let g=function(y,m){let f=mi(y,m)*s.count+nr(y,m);if(p.has(f))return p.get(f);let T=u.length/3,_=new X;for(let v=0;v<3;v++)u.push((u[y*3+v]+u[m*3+v])*.5),_.setComponent(v,(l[y*3+v]+l[m*3+v])*.5),c.push((c[y*3+v]+c[m*3+v])*.5);return l.push(..._.normalize().toArray()),p.set(f,T),T},{position:s,normal:o,color:a}=i.attributes,u=Array.from(s.array),l=Array.from(o.array),c=Array.from(a.array),h=i.index.array,d=[],p=new Map;for(let y=0;y<h.length;y+=3){let m=h[y],f=h[y+1],T=h[y+2];if([m,f,T].some(_=>e*u[3*_+2]>.21&&pn(u[3*_]+.186)<.52&&pn(u[3*_+1]+.198)<.44)){let _=g(m,f),v=g(f,T),x=g(T,m);d.push(m,_,x,_,f,v,x,v,T,_,v,x)}else d.push(m,f,T)}i.setIndex(d);for(let[y,m]of[["position",u],["normal",l],["color",c]])i.setAttribute(y,new it(m,3))}}function Sc(n,e,t){let i=n.geometry,r=i.attributes,s=i.index.array,o=[],a=[],u=[],l=[],c=[],h=({p:g,n:y,c:m},f)=>(o.push(...g.toArray()),a.push(...y.toArray()),u.push(...(f?t:m).toArray()),u.length/3-1);for(let g=0;g<r.position.count;g++){let y=new X().fromBufferAttribute(r.position,g),m={p:y,n:new X().fromBufferAttribute(r.normal,g),c:new ve().fromBufferAttribute(r.color,g),d:e(g,y)};c.push(m),h(m,m.d>=0)}let d=new Map;function p(g,y){let m=mi(g,y)*c.length+nr(g,y);if(!d.has(m)){let f=c[g],T=c[y],_=f.d/(f.d-T.d),v={p:f.p.clone().lerp(T.p,_),n:f.n.clone().lerp(T.n,_).normalize(),c:f.c.clone().lerp(T.c,_),d:0};d.set(m,[h(v,!1),h(v,!0)])}return d.get(m)}for(let g=0;g<s.length;g+=3){let y=[[],[]];for(let m=0;m<3;m++){let f=s[g+m],T=s[g+(m+1)%3],_=+(c[f].d>=0);if(y[_].push(f),_!==+(c[T].d>=0)){let v=p(f,T);y[0].push(v[0]),y[1].push(v[1])}}for(let m of y)for(let f=2;f<m.length;f++)l.push(m[0],m[f-1],m[f])}i.setAttribute("position",new it(o,3)),i.setAttribute("normal",new it(a,3)),i.setAttribute("color",new it(u,3)),i.setIndex(l)}function Cm(n,e,t){let{root:i}=n,r=en(e.main),s=en(e.shadow),o=en(e.light),a=en(e.belly),u=en(e.horn),l=en(e.accent),c=en(e.glow),h=en(e.ink),d=e.id==="voltclaw",p=e.secondary==="volt"||d,g=e.element==="dark",y=e.element==="smoke",m=new ve,f=x=>x<.72?s.clone().lerp(r,Ar((x-.36)/.36)):r.clone().lerp(o,Ar((x-.72)/.29)),T=d?h:e.id==="duskfire"?en("#ff7345"):g?en("#60d2ff"):p?l:s;if(e.id!=="ember"&&i.traverse(x=>{if(!(x instanceof st))return;let w=x.name,S=x.geometry,E=S.attributes.color;if(/wing|flame|mouth|tongue|wisp|ember curl/i.test(w))return;let b=w==="Crests and horns",M=w.startsWith("Amber iris"),A=w.endsWith("paw"),C=w==="Tapered tail";for(let P=0;P<E.count;P++){m.fromBufferAttribute(E,P);let{r:k,g:O,b:I}=m,B;if(M){if(k>.96&&I>.43)continue;k>.75&&O>.35&&I>.13?B=en("#eaf7ff"):O<.04&&k<.2?B=en("#0d1025"):k<.27?B=h:B=(d?en("#eb6107"):l).clone().lerp(d?en("#ffe781"):c,Ar(O*1.5))}else if(w==="Chin")B=a.clone().lerp(en("#fff3e1"),.14);else if(b&&I>.057)B=u.clone().lerp(d?h:s,.65*Ar(1.16-O*1.35));else if(b&&O>.145)B=(d?h:l).clone().lerp(d?s:c,Ar(O*1.8-.25)*.37);else if(w==="Crown and muzzle"&&k<.32)B=h;else if(A&&O>.21)B=(d?h:u).clone().multiplyScalar(.72+.36*O);else if(!b&&(O>.205||C&&P%(t?16:26)<=(t?5:8)))B=a.clone().multiplyScalar(.52+.76*mi(1,O/.68)),C&&O<.24&&B.lerp(s,Ar(1-O*3.2));else if(B=f(k),b&&B.lerp(h,.11),C&&B.lerp(s,.42*Ar((P/E.count-.52)*2.6)),w.endsWith("shank")||A){let F=A?1:Ar(.6-S.attributes.position.getY(P)*1.3);d?B.lerp(h,F*F):(g||y)&&B.lerp(s,.56*F)}E.setXYZ(P,B.r,B.g,B.b)}if(C){let P=t?16:26,k=t?5:8,O=t?24:44;Sc(x,(I,B)=>{let F=Math.floor(I/P)/O,W=I%P,G=pn(2*(W-k-1)/(P-k-2)-1);if(W<=k||F>.825||F<.218)return-.06;let U=F-.081*G*G;return p?nr(...[.262,.421,.581,.731].map((re,me)=>.059-.008*me-.031*G-pn(U-re))):g||e.id==="duskfire"?nr(...[.383,.558].map(re=>.024-.023*G-pn(U-re))):.055-.033*G-pn(F-.625+.069*Em(G*Gb*1.6))},T)}w==="Breast and neck"&&(p||g||e.id==="duskfire")&&Sc(x,(P,k)=>{let O=k.x,I=k.y+1.94,B=pn(k.z),F=nr(...[-.98,-.42,.12,.64].map(U=>.17-pn(O-U-.31*B)-.13*B));if(I<1.5)return-.2;let W=mi(F,I-1.88,1.06-O),G=mi(1.73-O,.147-pn(I-3.29+.42*(O-1.1)),.162-.2*(O-1.1));return nr(W,G)},T)}),e.tier>=1){let x=i.getObjectByName("Tapered tail");Sc(x,(w,S)=>mi(-S.x-1.04,.117-pn(S.y-.303+.32*(S.x+1.75))),c)}if(e.id==="ember"&&e.tier===0&&e.mark==="fire")return;let _={fire:"#ffae46",dark:"#67ddff",volt:"#ffe13b",smoke:"#ded3ed"}[e.mark],v=(d||e.id==="sunburst")&&e.mark==="volt"?h:en(_).lerp(e.tier>=2?c:r,e.tier>=2?.18:.14);i.traverse(x=>{if(!(x instanceof st)||!x.name.includes("Hind")||!x.name.endsWith("upper"))return;let w=x.name.includes(" R ")?1:-1;Wb(x,w,2),Sc(x,(S,E)=>{let b=E.x+.186,M=E.y+.198,A=b-.46*M,C=E.z*w-.198,P=(O,I,B)=>mi(I-pn(A-O)-.21*pn(M),B-pn(M)),k=P(0,.144,.34);return e.mark==="fire"&&(k=nr(P(-.04,.136,.32),P(.21,.081,.19))),e.mark==="dark"&&(k=mi(.297-Math.hypot(b,M),Math.hypot(b-.136,M-.115)-.236)),e.mark==="smoke"&&(k=mi(.315-pn(b),.119-pn(M+.105*Em(9*b)))),e.mark==="volt"&&(k=nr(P(-.165,.122,.36),P(.19,.104,.28))),mi(k,C)},v)})}var mi,nr,Em,pn,Gb,Ar,en,Rm=We(()=>{In();({min:mi,max:nr,sin:Em,abs:pn,PI:Gb}=Math),Ar=n=>nr(0,mi(1,n)),en=n=>new ve(n)});function Xb(n,e,t){if(e===2)return 0;let i=(r,s,o)=>Ac(0,Lm((t-r)/(s-r),(o-t)/(o-s)));return n==="dark"?e?.159*i(.32,.45,.54):.25*i(.18,.33,.43)+.108*i(.46,.54,.64):n==="volt"?(e?.233:.289)*i(0,.45,.53):n==="smoke"?(.12-.018*e)*gi(mn(2*gn*t),2)*(.6+t*.42)+.032*mn(gn*2*t):n==="water"?.13*gi(mn(2*gn*t),2)*(1-.38*t):n==="leaf"?.095*gi(mn(gn*t),3)*t:n==="ice"?(e?.13:.18)*(i(0,.26,.47)+i(.47,.75,1)):n==="petal"?.088*gi(mn(gn*t),14):0}function Pm(n,e,t){if(e.id==="ember"&&e.wing==="fire")return;let{wing:i,tier:r}=e,s=Zb[e.id],o=new ve(e.ink),a=new ve(e.glow),u=new ve(e.shadow),l=new ve(e.membrane),c=new ve(e.light),h=new ve(e.accent),d=t?11:20,p=t?[9,9,4]:[15,15,7],[g,y,m]=qb[i],f=new ve,T=new X,_=new X;for(let v of["Right wing","Left wing"]){let w=n.root.getObjectByName(v).geometry,S=w.getAttribute("position"),E=w.getAttribute("color"),b=0;for(let[M,A]of p.entries())for(let C of[!0,!1]){for(let P=0;P<=A;P++){let k=P/A,O=4*k*(1-k),I=Ac(0,Xb(i,M,k)),B=(1-.8*gi(1-k,5))*(1-.77*gi(k,5)),F=M===2?0:g-(M===1&&i==="petal"?.104:0);for(let W=d;W>=0;W--){let G=b+W*(A+1)+P,U=W/d,re=W*(1-U*I),me=Math.floor(re),J=b+me*(A+1)+P;if(T.fromBufferAttribute(S,J),me<d&&T.lerp(_.fromBufferAttribute(S,J+A+1),re-me),M===0&&i==="volt"&&(T.x-=.338*I*U*U),M===0&&i==="ice"&&(T.x-=.195*I*U*U),T.y-=O*F*gi(re/d,3),M<2&&(i==="leaf"&&(T.y+=.14*mn(2*gn*k)*U*U*U,T.z+=Math.sign(T.z)*.074*O*U*U),i==="stone"&&(T.y+=.11*U*U*(Ac(0,4*Tc(k-.5)-1)-1)),i==="ice"&&(T.y-=.119*U*U*Ac(0,1-4*Tc(k-.47)))),S.setXYZ(G,T.x,T.y,T.z),f.copy(o).lerp(l,(.26+.74*B)*(.34+.66*U)),M<2){if(i==="volt")f.lerp(h,.48*B*gi(U,1.5)),f.multiplyScalar(1+.56*B*U),f.lerp(o,qt(.72,.795,U));else{if(f.lerp(h,y*B*gi(U,2.8)),i==="leaf"){let ne=1-qt(0,.111,Tc(k-.56+.295*U));f.lerp(a,ne*(.2+.43*U))}i==="ice"&&f.lerp(a,.39*qt(.42,.46,k)),i==="stone"&&(f.multiplyScalar(k<.48?.86:1.18),f.lerp(o,.82*qt(.68,.76,U)),f.lerp(h,.45*qt(.8,.92,U))),f.lerp(a,gi(U,m)*(i==="stone"?.26:.97)),f.multiplyScalar(1+.36*B*U)}if(e.id==="moth"||e.id==="lace"){let ne=Math.hypot((k-.5)*1.64,(U-.62)*2.47);if(e.id==="moth")f.lerp(o,1-qt(.49,.62,ne)),f.lerp(a,1-qt(.32,.45,ne)),f.lerp(o,1-qt(.21,.28,ne));else{let q=Tc(U-.75+.104*mn(gn*k));f.lerp(a,B*(1-qt(.012,.082,q))),f.lerp(h,1-qt(.13,.31,ne))}}if(e.id==="solstice"||e.id==="dawn"){let ne=e.id==="solstice",q=qt(.3,.84,U+.14*mn(3*gn*k));f.lerp(ne?c:h,q*B),f.lerp(ne?h:a,qt(.77,.91,U)),f.lerp(a,qt(.92,.98,U))}C||f.multiplyScalar(.9)}else f.multiplyScalar(.76);E.setXYZ(G,f.r,f.g,f.b)}}b+=(d+1)*(A+1)}for(let M=b;M<S.count;M++){let A=qt(.23,.84,E.getX(M));if(f.copy(o).lerp(u,(.16+.76*A)*(i==="volt"?.074:1)),f.lerp(c,gi(A,3)*(i==="volt"?.04:.36)),r>=3){let C=qt(.84,1.4,S.getY(M));f.lerp(a,C*C*A*(r===4?.88:.53))}E.setXYZ(M,f.r,f.g,f.b)}for(let M=0;M<S.count;M++){let A=S.getX(M),C=S.getY(M),P=qt(1.16,2.9,-A);if(i==="volt"&&S.setXY(M,A-.055*P,C+.42*P-.18*mn(gn*P)),i==="dark"&&S.setXY(M,A-.035*P,C+.102*P),i==="smoke"&&S.setXY(M,A+.046*P,C+.21*P+.13*mn(gn*P)),i==="water"&&S.setXY(M,A-.105*P,C+.173*P-.038*mn(2*gn*P)),i==="leaf"&&S.setXY(M,A+.026*P,C+.172*P+.155*mn(gn*P)),i==="petal"&&S.setXY(M,A+.184*P,C+.505*P+.14*mn(gn*P)),i==="stone"&&S.setXY(M,A+.211*P,C+.399*P+.132*Lm(P*2,2-P*2)),i==="ice"&&S.setXY(M,A-.065*P,C+.39*P-.105*mn(gn*P)),s){let k=S.getX(M),O=S.getY(M),I=qt(.35,2.54,-k);S.setXY(M,k+s[0]*I,O+s[1]*I+s[2]*mn(gn*I))}}w.computeVertexNormals(),w.computeBoundingSphere(),S.needsUpdate=E.needsUpdate=!0}}var mn,gn,Ac,Lm,gi,Tc,qt,qb,Zb,km=We(()=>{In();({sin:mn,PI:gn,max:Ac,min:Lm,pow:gi,abs:Tc}=Math),qt=(n,e,t)=>_h.smoothstep(t,n,e);qb={fire:[0,.8,12],smoke:[.146,.42,12],dark:[.095,.24,12],volt:[.265,0,0],water:[.015,.65,7],leaf:[.443,.52,16],stone:[.375,.16,15],ice:[.39,.37,6],petal:[.642,.44,5]},Zb={moth:[.52,.68,.04],lace:[.11,.29,0],hook:[.19,.58,-.38],dawn:[.64,.73,.15],glass:[.54,.735,-.04],nettle:[.44,.41,0],amber:[.21,.17,.34],thimble:[.21,.17,.34],solstice:[.43,.51,.16]}});function Im(n,e,t,i,r,s){let o=[],a=[],u=[];for(let h=0;h<=e;h++){let[d,p,g]=r(h);for(let y=0;y<t;y++){let m=sf(2*ta*y/t),f=jn(2*ta*y/t),T=d.clone().addScaledVector(p,m).addScaledVector(g,f);if(o.push(...T.toArray()),a.push(...s(h/e,m,f).toArray()),h<e){let _=h*t+y,v=h*t+(y+1)%t;u.push(_,_+t,v,v,_+t,v+t)}}if(h===0||h===e){let y=(e+1)*t+(h?1:0);for(let m=0;m<t;m++){let f=h*t+m,T=h*t+(m+1)%t;h?u.push(y,T,f):u.push(y,f,T)}}}for(let h of[0,e])o.push(...r(h)[0].toArray()),a.push(...s(h/e,0,0).toArray());let l=new Et;l.setAttribute("position",new it(o,3)),l.setAttribute("color",new it(a,3)),l.setIndex(u),l.computeVertexNormals();let c=new st(l,i);return c.name=n,c}function Ec(n,e,t,i,r,s=!1){let o=new Bt(e.map(([l,c,h])=>ro(l,c,h))),a=new Bt(e.map(([,,,l,c])=>ro(l,c,0)),!1,"catmullrom",.35),u=(e.length-1)*(t?2:4);return Im(n,u,t?12:24,i,l=>{let c=l/u,h=o.getTangent(c),d=a.getPoint(c),p=ro(h.y,-h.x,0).normalize(),g=p.clone().cross(h).normalize(),y=s?.033*Dn((c-.1)*7)*Dn((.76-c)*7)*(1-sf(54*c-1)):0;return d.x+=y,d.y+=y*.63,[o.getPoint(c).addScaledVector(p,y),p.multiplyScalar(rf(.002,d.x)),g.multiplyScalar(rf(.002,d.y))]},r)}function $b(n,e){let t=new ve(2179991).lerp(new ve(n.shadow),.2),i=new ve(3727103).lerp(new ve(n.glow),.52);n.element==="smoke"&&(t.lerp(new ve(n.shadow),.85),i.lerp(new ve(n.accent),.78));let r=new ve(16056319),s=Dm(),o=(c,h)=>{let d=Dn(1-Math.abs(h+.11*jn(8*c))**1.8);return t.clone().lerp(i,Dn(d*1.85)).lerp(r,Dn((d-.64)*4)*jn(ta*c)).lerp(i,.45*Dn((c-.69)*4))},a=Ec("Ghost light",[[-.1,.02,.025,.025,.022],[.035,.21,.105,.21,.21],[.26,.44,.08,.31,.3],[.4,.72,.02,.308,.377],[.37,.97,-.09,.25,.31],[.168,1.21,-.136,.199,.233],[.065,1.472,-.079,.141,.173],[.14,1.726,.048,.092,.113],[.31,1.881,.099,.047,.05],[.51,1.969,.1,.003,.003]],e,s,o),u=Ec("Ghost ribbon",[[0,.23,.088,.096,.09],[-.235,.404,.035,.157,.159],[-.41,.677,-.035,.129,.12],[-.394,.892,-.079,.099,.131],[-.294,1.085,-.082,.065,.077],[-.248,1.305,-.087,.04,.048],[-.359,1.536,-.126,.003,.003]],e,s,o),l=Ec("Ghost curl",[[.26,.582,.014,.109,.091],[.534,.738,.044,.138,.153],[.753,.937,.085,.075,.09],[.822,1.128,.112,.044,.051],[.808,1.274,.117,.003,.003]],e,s,o);return a.add(u,l),a}function Jb(n,e){let t=new ve(4602207).lerp(new ve(n.shadow),.52),i=new ve(14671861).lerp(new ve(n.glow),.23),r=new ve(9866154).lerp(new ve(n.light),.38),s=new ve(n.accent);return Ec("Billowing smoke",[[-.11,.024,.01,.04,.032],[.019,.2,.136,.204,.227],[.279,.405,.13,.183,.203],[.478,.718,.07,.209,.25],[.576,1.119,-.06,.254,.286],[.417,1.457,-.154,.257,.31],[.09,1.593,-.168,.243,.308],[-.228,1.536,-.108,.207,.245],[-.443,1.337,.018,.147,.214],[-.464,1.038,.17,.125,.179],[-.298,.839,.213,.114,.132],[-.064,.86,.191,.083,.092],[.043,1.04,.135,.051,.057],[.004,1.169,.086,.029,.037],[-.117,1.242,.068,.003,.003]],e,new Xt({vertexColors:!0,side:ft,roughness:.84}),(o,a)=>t.clone().lerp(r,Dn(.15+o+.36*a)).lerp(i,Dn(1.49*a-.45)*Dn(5*o)).lerp(s,.85*Dn(1-o*3.6)),!0)}function jb(n,e){let t=[[-.145,.041,-.089,.023,.043,.031],[-.213,.342,.245,.188,.106,.197],[-.057,.715,.882,1.245,-.035,.251],[-.59,.648,.213,1.145,.03,.244],[.025,1.305,.464,1.515,.149,.196],[.692,2.016,.7,2.019,.092,.003]],i=new ve(14970880).lerp(new ve(n.ink),.33),r=new ve(16759296).lerp(new ve(n.accent),.17);n.element==="dark"&&(i.lerp(new ve(n.shadow),.86),r.lerp(new ve(n.accent),.94));let s=new ve(16776148),o=new ve(16776620).lerp(new ve(n.glow),.21);return Im("Thunderbolt",t.length-1,e?16:32,Dm(),a=>{let[u,l,c,h,d,p]=t[a];return[ro((u+c)*.5,(l+h)*.5,d),ro((c-u)*.5,(h-l)*.5,0),ro(0,0,p)]},(a,u,l)=>i.clone().lerp(r,Dn(l*l*2.7)).lerp(o,Dn((l*l-.55)*5)).lerp(s,.42*Dn(a*3-2)))}function Fm(n,e,t){if(e.tip==="fire")return()=>{};let i=n.fire.parent;for(let o of[...i.children])o!==n.fire&&i.remove(o);let r=e.tip==="dark"?$b(e,t):e.tip==="volt"?jb(e,t):Jb(e,t);i.add(r);function s(o,a,u){let l=2*ta*u,c=o==="strike"?jn(ta*u)**2:0,h=e.tip==="volt",d=e.tip==="dark",p=h?.042*Yb(jn(3*l),8):d?.043*jn(2*l):.048*jn(l);i.scale.set(1-p*.56+c*.07,1+p+c*.092,1+p),r.rotation.set(.043*sf(l),.068*jn(l),h?.019*jn(l*4):.06*jn(l)),d&&(r.children[0].rotation.z=.095*jn(2*l),r.children[1].rotation.z=.052*jn(3*l))}return s("idle",0,0),s}var ta,jn,sf,rf,Qb,Yb,Dn,ro,Dm,Nm=We(()=>{In();({PI:ta,sin:jn,cos:sf,max:rf,min:Qb,pow:Yb}=Math),Dn=n=>Qb(1,rf(0,n)),ro=(n,e,t)=>new X(n,e,t);Dm=()=>new ui({vertexColors:!0,side:ft,toneMapped:!1})});function e3(n,e,t,i,r,s){let o=i==="stone"||i==="ice",a=i==="leaf",u=(e.length-1)*(o?1:t?2:4),l=o?6:t?12:20,c=new Bt(e.map(([f,T,_])=>of(f,T,_))),h=new Bt(e.map(([,,,f,T])=>of(f,T,0)),!1,"catmullrom",.34),d=[],p=[],g=[];for(let f=0;f<=u;f++){let T=f/u,_=c.getPoint(T),v=c.getTangent(T),x=of(v.y,-v.x,0).normalize(),w=x.clone().cross(v).normalize(),S=h.getPoint(T);for(let E=0;E<l;E++){let b=ia*2*E/l+(o?.36:0),M=o?na(b):Um(na(b))*Ni(na(b))**1.35,A=Um(ir(b))*Math.sqrt(Cc(0,1-M*M)),C=a?1-.56*Ni(M)+.15*xt(1-Ni(M)*8):1,P=_.clone().addScaledVector(x,M*Cc(.002,S.x)).addScaledVector(w,A*Cc(.002,S.y)*C);d.push(...P.toArray()),p.push(...r(T,M,A).toArray());let k=f*l+E,O=f*l+(E+1)%l;f<u&&g.push(k,k+l,O,O,k+l,O+l),f===0&&g.push((u+1)*l,k,O),f===u&&g.push((u+1)*l+1,O,k)}}for(let f of[0,1])d.push(...c.getPoint(f).toArray()),p.push(...r(f,0,0).toArray());let y=new Et;y.setAttribute("position",new it(d,3)),y.setAttribute("color",new it(p,3)),y.setIndex(g),y.computeVertexNormals();let m=new st(y,s);return m.name=n,m}function t3(n,e,t){let i=new Dt;i.name="Fin cluster";let r=n==="stone",s=n==="ice",o=n==="water",a=new Xt({vertexColors:!0,flatShading:r||s,roughness:r?.69:s?.26:.48,side:ft}),u=Fn(e.shadow),l=Fn(e.light),c=Fn(e.main),h=Fn(e.glow),d=Fn(e.accent),p=Fn("#fffcef");function g(f,T,_,v=n){i.add(e3(f,T,t,v,_,a))}let y=(f,T,_)=>u.clone().lerp(d,xt(.1+1.24*f+.3*_*_)).lerp(h,xt(2.4*f-1.22+.27*T)),m=(f,T,_)=>d.clone().lerp(h,xt(.21+.5*_*_+.12*T)).lerp(p,xt(3*f-2.2));if(e.id==="dew"){for(let f of[-1,1])g("Cupped leaf "+f,[[-.1,.03,.05,.05,.05],[f*.18,.21,.09,.16,.15],[f*.49,.38,.11,.154,.165],[f*.71,.75,.07,.004,.004]],T=>u.clone().lerp(Fn(e.horn),T),"leaf");g("Dewdrop",[[0,.19,.08,.06,.06],[.05,.4,.11,.34,.34],[.1,.8,.08,.48,.48],[.127,1.18,0,.35,.35],[.18,1.51,-.03,.164,.164],[.33,1.89,-.04,.006,.006]],m)}else if(e.id==="thimble"){g("Burr",[[-.1,.04,.06,.06,.06],[.03,.4,.05,.46,.45],[.11,.87,.02,.57,.54],[.17,1.45,-.06,.36,.35],[.2,1.64,-.1,.05,.05]],f=>u.clone().lerp(l,f),"petal");for(let f of[-1,1])for(let T=0;T<3;T++){let _=.4+T*.35,v=.1+f*(.36-.03*T*T);g("Burr thorn "+f+" "+T,[[v,_,.04,.16,.19],[v+.17*f,_+.19,.06,.13,.16],[v+.41*f,_+.44,.035,.003,.003]],y)}}else if(e.id==="bell")g("Ice stem",[[-.09,.02,.02,.075,.06],[-.22,.54,.1,.105,.1],[-.33,1.35,.12,.09,.095],[-.1,1.78,.02,.084,.086],[.35,1.77,.02,.071,.067],[.476,1.4,0,.061,.065]],m),g("Bell cup",[[.47,1.54,0,.058,.05],[.47,1.38,.02,.28,.25],[.47,.98,.05,.307,.29],[.47,.76,.07,.489,.43],[.47,.69,.07,.46,.41]],y),g("Bell clapper",[[.47,.74,.07,.1,.1],[.47,.57,.07,.137,.125],[.47,.43,.07,.015,.015]],m);else if(e.id==="hook"||e.id==="lace"){let f=e.id==="hook";g(f?"Scythe":"Moon arc",[[-.08,.035,.04,.08,.09],[-.28,.4,.08,.214,.244],[-.46,.972,.05,.216,.213],[-.248,1.58,-.04,.197,.161],[.31,1.822,-.106,.151,.147],[.784,1.56,-.11,.088,.083],[.881,1.169,-.1,.003,.003]],y,"petal"),f?g("Hook barb",[[-.237,.423,.047,.136,.15],[.145,.503,.071,.122,.13],[.484,.752,.05,.003,.003]],m):g("Moonstone",[[.16,1.81,-.079,.03,.035],[.16,1.29,-.067,.029,.031],[.16,1.02,-.05,.246,.23],[.16,.709,.007,.003,.003]],m,"ice")}else if(e.id==="fox")for(let f of[0,-1,1]){let T=f?.73:1;g("Fox plume "+f,[[-.068,.032,.034,.054,.083],[.38*f,.52*T,.04,.17,.167],[.11+.57*f,1.07*T,.13,.23,.21],[.21+.71*f,1.47*T,.03,.126,.112],[.13+.72*f,1.89*T,-.07,.003,.003]],(_,v,x)=>u.clone().lerp(c,xt(3*_)).lerp(m(_,v,x),xt(8*_-3.15)))}else if(e.id==="amber"){g("Amber shield",[[-.11,.052,.046,.076,.067],[.01,.39,.024,.406,.267],[.08,.941,.013,.834,.41],[.13,1.561,-.073,.74,.324],[.16,1.786,-.069,.277,.138],[.176,1.883,-.081,.002,.002]],(f,T,_)=>u.clone().lerp(Fn("#ff9019"),xt(.14+f+.44*_*_)).lerp(h,xt(f*1.6-.86)));for(let f of[-1,1])g("Resin vein "+f,[[.08,.56,f*.298,.058,.067],[.08,.951,f*.359,.272,.077],[.13,1.288,f*.323,.04,.038]],y)}else if(e.id==="rime")for(let f of[-1,1]){let T=f>0?.25:0;g("Frost fang "+f,[[-.07,.04,.05,.072,.072],[f*.22,.44,.1,.274,.25],[f*.42,.9,.11,.239,.21],[f*.48,1.4+T,.01,.141,.138],[f*.28,1.78+T,-.12,.003,.003]],m)}else if(e.id==="dawn")for(let f of[0,-1,1,-2,2]){let T=Ni(f),_=1-.12*T*T;g("Sun plume "+f,[[-.06,.03,.03,.065,.061],[f*.2,.468*_,.08,.162,.14],[.045+f*.347,1.116*_,.05+T*.081,.23,.14],[.115+f*.401,1.583*_,.02,.167,.094],[.08+f*.461,2.013*_,-.08,.004,.004]],y,"leaf")}else if(e.id==="solstice"){let f=Fn("#ffad18"),T=Fn("#bbffff");for(let _=0;_<8;_++){let v=_*ia/4,x=_%2?.79:1.01,w=(S,E)=>[.05+x*S*ir(v),1.04-x*S*na(v),.028,E,E*.84];g("Ice ray "+_,_?[w(.22,.105),w(.56,.154),w(1,.004)]:[w(.22,.105),w(.56,.154),[-.081,.036,.028,.071,.061]],(S,E,b)=>l.clone().lerp(T,xt(.23+1.3*S+.17*b*b)))}g("Sun disc",[[.05,.523,.03,.063,.043],[.05,.712,.03,.39,.244],[.05,1.04,.03,.546,.319],[.05,1.37,.03,.39,.244],[.05,1.56,.03,.063,.043]],(_,v,x)=>f.clone().lerp(h,xt(1.53*x*x-.5)).multiplyScalar(1.32),"petal")}else if(r||s){let f=u.clone().lerp(c,.22),T=s?Fn("#54f1ff").lerp(h,.21):l.clone().lerp(d,.25),_=(v,x,w)=>{let S=s?xt((v-.36)*1.85):.42*v+.18;return f.clone().lerp(c,xt(v*3)).lerp(T,S).lerp(s?p:d,xt((v-.69)*4)*.75).multiplyScalar(s?1.24+.53*Ni(w)-.32*x:.78+.24*Ni(w)+.14*x)};if(s){g("Glacier peak",[[-.1,.056,.07,.074,.074],[.039,.343,.09,.218,.224],[.116,.827,.012,.277,.298],[.163,1.48,-.075,.197,.216],[.26,2.06,-.135,.004,.005]],_);for(let v of[-1,1]){let x=v>0?.17:0;g("Frost shard "+v,[[.01,.232,.073,.078,.071],[.084+v*.16,.49,.113,.181,.19],[.12+v*.5,.987+x,.128,.168,.19],[.12+v*.78,1.415+x,.053,.003,.003]],_)}g("Frost heart",[[.035,.273,.13,.1,.1],[.091,.592,.31,.19,.166],[.103,.835,.381,.126,.12],[.119,1.17,.512,.004,.004]],_)}else{g("Stone maul",[[-.117,.043,.028,.052,.057],[.024,.228,.125,.212,.207],[.113,.525,.104,.416,.391],[.145,.956,.008,.66,.517],[.169,1.336,-.046,.496,.444],[.095,1.607,-.052,.245,.214]],_);for(let v of[-1,1]){let x=v>0?.14:0;g("Basalt tooth "+v,[[.124,.422,.041,.111,.094],[.122+v*.393,.635,.085,.275,.273],[.122+v*.543,.96+x,.132,.358,.349],[.117+v*.53,1.285+x,.108,.246,.225]],_)}}}else if(o){let f=Fn("#89ffff").lerp(h,.26),T=c.clone().lerp(Fn("#05afdd"),.57),_=(v,x,w)=>u.clone().lerp(T,xt((v-.03)*2.3)).lerp(f,xt(v*.44+.28*Ni(w)+.18*x)).lerp(p,.67*xt((Ni(x)-.83)*6)*xt(v*3)).multiplyScalar(1.16+.76*v);g("Wave crest",[[-.11,.043,.04,.048,.051],[.084,.247,.111,.197,.214],[.39,.54,.113,.244,.201],[.55,.975,.068,.263,.2],[.52,1.417,-.065,.21,.135],[.66,1.745,-.136,.129,.087],[.913,1.963,-.171,.003,.003]],_),g("Wave trough",[[.029,.157,.09,.093,.077],[-.266,.39,.114,.161,.152],[-.536,.648,.076,.197,.17],[-.679,.938,-.018,.134,.107],[-.673,1.191,-.091,.004,.004]],_),g("Wave fold",[[.066,.176,.134,.065,.063],[.176,.502,.297,.166,.122],[.082,.867,.329,.204,.145],[-.148,1.23,.301,.16,.131],[-.225,1.613,.204,.003,.003]],_)}else if(n==="leaf"){let f=l.clone().lerp(d,.3),T=f.clone().lerp(p,.46),_=(v,x)=>{let w=xt(1-Ni(x)*8),S=xt(1-Ni(4*(v-.17*x*x)-Math.round(4*(v-.17*x*x)))*7);return u.clone().lerp(c,xt(.22+v*1.32)).lerp(f,xt(.91*v+.24*x)).lerp(T,(w*.78+S*.29*(1-w))*ir(ia*v)).multiplyScalar(1.18)};g("Spring leaf",[[-.11,.051,.031,.063,.056],[.056,.26,.119,.183,.208],[.208,.694,.02,.35,.23],[.304,1.107,-.102,.417,.267],[.391,1.486,-.141,.266,.17],[.471,1.796,-.135,.104,.078],[.573,1.948,-.095,.003,.003]],_),g("Left leaf",[[.004,.195,.071,.068,.064],[-.22,.439,.114,.23,.156],[-.479,.735,.122,.258,.153],[-.643,1.05,.029,.131,.091],[-.765,1.322,-.041,.003,.003]],_),g("Low leaf",[[.031,.192,.135,.09,.089],[.29,.408,.308,.186,.132],[.602,.568,.355,.212,.14],[.891,.745,.305,.092,.073],[1.068,.896,.182,.003,.003]],_)}else{let f=c.clone().lerp(d,.95),T=d.clone().lerp(h,.56),_=(v,x)=>u.clone().lerp(f,xt(2*v)).lerp(T,xt(.67*v+.18*x)).lerp(p,xt(5*(v-.78))*.83);g("Heart bud",[[-.107,.044,.041,.062,.065],[.025,.238,.118,.171,.206],[.106,.621,.063,.33,.3],[.149,1.09,.012,.36,.346],[.193,1.515,-.038,.244,.274],[.17,1.798,-.075,.006,.006]],(v,x)=>_(v,x,0).lerp(h,xt(v-.39)*.96));for(let v of[-1,1])g("High petal "+v,[[.026,.227,.088,.133,.123],[.1+v*.245,.595,.071,.285,.267],[.131+v*.44,.946,.026,.256,.291],[.141+v*.552,1.241,.02,.132,.132],[.101+v*.786,1.477,-.069,.005,.005]],_),g("Open petal "+v,[[.051,.277,.153,.036,.042],[.104+v*.17,.521,.299,.179,.161],[.11+v*.44,.619,.448,.184,.152],[.107+v*.728,.67,.461,.105,.089],[.128+v*.938,.738,.325,.004,.004]],_)}return i}function Bm(n,e,t){let i=n.fire.parent;for(let a of[...i.children])a!==n.fire&&i.remove(a);let r=e.tip,s=t3(r,e,t);i.add(s);function o(a,u,l){let c=l*2*ia,h=a==="strike"?ir(l*ia)**2:0,d=r==="stone"||r==="ice"||e.id==="bell"||e.id==="lace";i.scale.set(1,1,1),s.rotation.set(.031*ir(2*c),.043*ir(c),d?.055*ir(c)+h*.094:.069*ir(c)),d||s.children.forEach((p,g)=>{let y=g%2?-1:1;p.rotation.z=(g?y:0)*(.072*ir(2*c+g*.63)-.106*h),p.rotation.x=.047*na(c+g)})}return o("idle",0,0),o}var ia,na,ir,Ni,Cc,Kb,Um,xt,of,Fn,Om=We(()=>{In();({PI:ia,cos:na,sin:ir,abs:Ni,max:Cc,min:Kb,sign:Um}=Math),xt=n=>Kb(1,Cc(0,n)),of=(n,e,t)=>new X(n,e,t),Fn=n=>new ve(n)});function Xm(n,e,t){let i=[],r=[],s=[];function o(u,l,c,h,d){let p=i.length/3;for(let g=0;g<=c;g++)for(let y=0;y<l;y++){let[m,f]=h(g,y*2*n3/l);if(i.push(m.x-e[0],m.y-e[1],u*m.z-e[2]),r.push(f.r,f.g,f.b),!g)continue;let T=p+g*l+y,_=p+g*l+(y+1)%l;u>0?s.push(T-l,_-l,_,_,T,T-l):s.push(T-l,T,_,_,_-l,T-l)}if(d){let g=p+(d==="end"?l*c:0);for(let y=1;y<l-1;y++)d==="end"==u>0?s.push(g,g+y,g+y+1):s.push(g,g+y+1,g+y)}}function a(u){let l=new Et;l.setAttribute("position",new it(i,3)),l.setAttribute("color",new it(r,3)),l.setIndex(s),l.computeVertexNormals();let c=new st(l,t);c.name=u,n.add(c)}return{loft:o,finish:a}}function Zm(n,e,t){let i=e.tier;if(i===0)return Wm;let r=n.root,s=r.getObjectByName("Head"),o=new Xt({vertexColors:!0,roughness:.38,metalness:.1,side:ft}),a=Xm(s,[1.69,3.55,0],o),u=i===4,l=!u&&(e.element==="smoke"||e.element==="dark"),c=E=>new ve(E),h=c(l?"#94c6de":u?"#ffba35":"#e48e47"),d=c(l?"#efffff":u?"#fff1a1":"#ffe5a7"),p=c(l?"#324868":u?"#9f4110":"#7d341b"),g=c(e.ink),y=c(e.shadow),m=c(e.glow),f=Kn(y,g,e.element==="volt"?.95:.35).multiplyScalar(.57),T=t?10:16,_=[[-.154,.192,p],[-.133,.255,p],[-.109,.263,d],[-.086,.253,h],[.096,.219,h],[.118,.222,d],[.143,.199,p],[.155,.154,p]],v=ei(-.843,.279,.46).normalize(),x=ei(0,0,1).cross(v).normalize(),w=v.clone().cross(x);for(let E of[-1,1])a.loft(E,T,_.length-1,(b,M)=>{let[A,C,P]=_[b],k=i===1&&(b===3||b===4)?c(e.horn).g<.1?m:f:P;return[ei(1.543,4.51,.651).addScaledVector(v,A).addScaledVector(x,C*vn(M)).addScaledVector(w,C*os(M)),Rc(k,.81-.19*vn(M))]});function S(E,b,M){let A=Hm(b.map(([W,G,U])=>ei(W,G,U))),C=Hm(b.map(([,,,W,G])=>ei(W,G??W,0))),P=t?8:14,k=(b.length-1)*(t?2:4),O=ei(0,0,1),I=ei(0,0,0),B,F;a.loft(E,P,k,(W,G)=>{let U=W/k;if(!G){let re=A.getTangent(U);I.crossVectors(O,re).normalize(),O.crossVectors(re,I).normalize(),F=A.getPoint(U),B=C.getPoint(U)}return[F.clone().addScaledVector(I,ti(.001,B.x)*vn(G)).addScaledVector(O,ti(.001,B.y)*os(G)),M(U,G)]},"end")}if(i>=2){let E=c(e.horn),b=Kn(y,c(e.main),.47),M=Kn(c(e.accent),m,.26),A=u?[[2.335,4.397,0,.17,.26],[2.248,4.621,0,.256,.272],...Gm[e.element].crest]:[[2.284,4.366,0,.192,.212],[2.139,4.611,0,.215,.205],[1.936,4.914,0,.185,.167],[1.634,5.087,0,.119,.088],[1.455,5.335,0,.002,.002]];S(1,A,(C,P)=>{let k=vn(P),O=u?Kn(h,d,C*.8):Kn(b,M,C*1.3);return Kn(O,u?p:E,u?Lc(k*.6+.04):C*C)})}if(u){for(let C of[-1,1])S(C,[[2.421,4.372,.058,.105,.155],[2.289,4.523,.312,.176,.147],[2.035,4.686,.521,.163,.132],...Gm[e.element].guard],(P,k)=>Kn(Kn(h,d,P),p,.58*ti(0,vn(k))));let E=ei(.787,.617,0).normalize(),b=ei(-E.y,E.x,0),M=c(e.element==="fire"?"#e52b24":e.element==="volt"?"#176bde":e.element==="dark"?"#10b3ee":"#9b69e0"),A=[[1,0,p],[1,.058,h],[.93,.084,d],[.76,.083,h],[.71,.071,p],[.66,.081,Rc(M,.39)],[.37,.147,M],[.006,.164,Kn(M,m,.28)]];a.loft(1,8,A.length-1,(C,P)=>{let[k,O,I]=A[C],B=k*(.88+.12*vn(4*P)),F=ei(2.456,4.548,0).addScaledVector(E,O+.115*ti(0,vn(P))*k+.017).addScaledVector(b,.306*B*vn(P));return F.z+=.249*B*os(P),[F,C<5?I:Kn(I,d,ti(0,vn(P-.53))**6*.5)]},"end")}if(a.finish("Horn bands and crest"),i>=3)for(let E of[-1,1]){let b=r.getObjectByName(E>0?"Front R upper":"Front L upper"),M=Xm(b,[0,0,0],o),A=Kn(h,p,.27),C=[[.002,1,A],[.14,1,h],[.24,1,d],[.29,1,A],[.32,.978,f],[.52,.982,Kn(f,y,e.element==="volt"?.034:.16)],[.73,1,f],[.765,.99,g],[.787,1.025,p],[.82,1.034,d],[.91,1.04,h],[.936,1.035,d],[.978,.99,p],[1,.83,p]];if(M.loft(E,t?16:28,C.length-1,(P,k)=>{let[O,I,B]=C[P],F=vn(k),W=os(k),G=1.46+.692*Vm(ti(0,1-zm(F)),1.3)*ti(0,W)-.82*ti(0,-W),U=O*G,re=.602*F*os(U)*I,me=.561*vn(U)*I,J=.533*W*os(U)*I;return[ei(re-.038-.061*ti(0,-vn(U)),me+.033+re*.075,J+.044-.051*vn(U)),Rc(B,.9+.15*vn(U)+.1*F)]},"start"),u){let P=[[0,.72,f],[.18,.97,f],[.31,1,p],[.4,1.015,h],[.7,1.02,h],[.82,1.023,d],[.91,1,p],[1,.79,f]];M.loft(E,t?20:32,P.length-1,(k,O)=>{let[I,B,F]=P[k],W=vn(O),G=os(O),U=Vm(ti(0,1-zm(W)),1.26)*ti(G,0),re=.114+.062*W-(.279+.442*U)*I,me=Lc((-re-.07)*2),J=Lc(1.26+qm(0,G)*.58),ne=B*J,q=(.549-.074*me*me)*W*ne-(E>0?.276:.059)*me,V=(.497-.106*me*me)*G*ne+.027+.094*me;return[ei(q,re,V),Rc(F,.75+.21*G+.13*W)]})}M.finish("Shoulder scale "+(E>0?"R":"L"))}return Wm}var os,vn,n3,zm,ti,qm,Vm,Lc,Kn,Rc,ei,Hm,Gm,Wm,Qm=We(()=>{In();({sin:os,cos:vn,PI:n3,abs:zm,max:ti,min:qm,pow:Vm}=Math),Lc=n=>qm(1,ti(0,n)),Kn=(n,e,t)=>n.clone().lerp(e,Lc(t)),Rc=(n,e)=>n.clone().multiplyScalar(e),ei=(n,e,t)=>new X(n,e,t),Hm=n=>new Bt(n,!1,"catmullrom",.45),Gm={fire:{crest:[[2.038,4.977,0,.253,.187],[1.745,5.286,0,.148,.099],[1.663,5.644,0,.002]],guard:[[1.689,4.925,.729,.152,.094],[1.379,5.107,.869,.085,.056],[1.153,5.361,.96,.002]]},smoke:{crest:[[2.017,4.954,0,.248,.179],[1.918,5.305,0,.156,.107],[2.057,5.628,0,.002]],guard:[[1.661,4.866,.647,.155,.106],[1.366,5.096,.68,.094,.062],[1.29,5.387,.675,.002]]},dark:{crest:[[1.977,4.935,0,.203,.189],[1.814,5.176,0,.138,.109],[1.875,5.439,0,.002]],guard:[[1.739,4.924,.81,.173,.117],[1.607,5.254,.922,.102,.075],[1.66,5.594,.812,.002]]},volt:{crest:[[2.026,4.923,0,.219,.182],[1.69,5.193,0,.138,.101],[1.207,5.605,0,.002]],guard:[[1.667,4.96,.667,.138,.087],[1.303,5.111,.787,.081,.059],[.796,5.271,.931,.002]]}},Wm=(n,e,t)=>{}});function Ym(n,e){let t=h=>n.getObjectByName(h),i=t("Head"),r=t("Jaw"),s=t("Tail swivel"),o=t("Wick"),a=t("Right wing"),u=t("Left wing"),l=[t("Left eyelid"),t("Right eyelid")],[,...c]=i3[e];return c.push(s3),(h,d)=>{if(d<=0||d>=1)return;let p=d*100,g=r3,y=0;for(;c[y][0]<p;)g=c[y++];let m=c[y],f=(p-g[0])/(m[0]-g[0]),T=f*f*(3-2*f),_=h==="idle",w=_?1:h==="strike"?.42*Math.max(0,1-d/.43):h==="flight"?.3:.24,S=A=>(g[A]+(m[A]-g[A])*T)*o3*w;if(i.rotation.z+=S(1),i.rotation.y-=S(2),i.rotation.x+=S(3),_){r.rotation.z-=S(4);let A=(g[8]??0)*(1-T)+(m[8]??0)*T;for(let C of l)C.scale.y*=1-A}let E=S(5),b=S(6);a.rotation.y+=E,u.rotation.y-=b,a.rotation.z-=E*.35,u.rotation.z-=b*.35;let M=S(7);s.rotation.y+=M,o.rotation.x+=M*.39}}var i3,r3,s3,o3,$m=We(()=>{i3={ember:["Lifts its chin for two little puffs of heat.",[16,-6,4,0,0,1,1,-5],[28,9,6,1,9,13,13,7],[40,0,6,1,0,5,5,4],[49,6,5,0,6,10,10,8],[70,1,2,0,0,0,0,-3]],brook:["Tests the current with one wing, then the other.",[21,-5,9,6,0,18,2,-7],[41,-8,0,0,0,6,5,1],[63,-4,-9,-6,0,2,18,9],[84,3,-3,-1,0,2,2,-2]],fern:["Bows its heavy head and closes its eyes.",[17,3,0,0,0,3,3,0],[50,-14,4,3,0,0,0,-4,.96],[65,-14,4,3,0,0,0,-2,.96],[88,-2,1,0,0,0,0,1]],voltclaw:["Spots a spark and snaps its gaze after it.",[14,-4,-12,-3,0,2,7,6],[24,-4,-12,-3,0,2,7,8,.27],[35,8,16,4,2,16,4,-10],[51,5,13,1,0,6,1,-4],[72,2,10,0,0,1,1,2]],ashdrift:["Fans a lazy curl of smoke with both wings.",[27,3,3,-3,0,17,14,-4],[43,5,9,-4,2,21,21,2],[67,-2,6,1,0,5,9,11],[87,-3,1,2,0,0,1,4]],cinderwing:["Stokes the coals with two strong wingbeats.",[17,1,3,0,0,21,21,-5],[33,-6,4,0,0,1,1,5],[48,4,3,0,3,23,23,-7],[64,-4,2,0,0,1,1,7],[80,2,0,0,0,3,3,0]],duskfire:["Raises one wing and opens its jaws for a breath of fire.",[23,-4,13,-6,0,19,3,-7],[39,-4,15,-5,0,20,2,-4,.42],[58,6,4,1,10,5,10,10],[77,-1,0,0,0,1,4,4]],nightveil:["Turns slowly toward a sound and narrows its eyes.",[29,2,14,7,0,3,0,-5],[51,3,17,8,0,2,2,-7,.52],[64,0,16,2,0,1,2,-3,.45],[83,-2,9,-2,0,0,0,2]],wraith:["Sways from horn to tail like a wisp of mist.",[22,4,-7,8,0,4,12,-9],[43,7,4,3,0,11,11,-3],[70,-4,12,-8,0,13,3,10],[87,-3,3,-3,0,5,1,6]],sunburst:["Opens its wings wide and drinks in the sun.",[18,-4,2,0,0,0,0,4],[37,9,-3,1,5,23,23,-3],[58,12,-3,1,3,21,21,-7,.89],[83,3,0,0,0,4,4,4]],tempest:["Raises one wing to feel a change in the wind.",[14,2,-4,-1,0,3,1,3],[33,4,12,-6,0,22,2,-5],[55,0,15,-5,0,18,3,-8],[74,-3,5,0,0,6,0,5]],nightbolt:["Lowers its head, then flicks its tail twice.",[23,-11,5,0,0,5,5,-6,.3],[35,-11,5,0,0,6,6,11,.35],[46,-10,6,0,0,6,6,-9,.25],[58,-9,6,0,0,5,5,10],[82,2,1,0,0,1,1,-1]],brine:["Dips its snout as if tasting the spray.",[21,-11,5,4,5,5,9,-6],[33,-9,6,4,0,5,6,-3],[54,7,10,0,1,11,9,7,.55],[74,3,4,-2,0,3,2,1]],briar:["Guards its flank with a single outstretched wing.",[21,-3,-8,2,0,12,1,4],[42,-9,-11,4,0,23,2,8,.31],[64,-7,-10,4,0,22,2,5],[85,-1,-3,1,0,7,1,-5]],umbra:["Folds both wings into a slow royal bow.",[19,6,0,0,0,22,22,-2],[32,5,1,0,0,23,23,-5],[58,-13,1,0,0,1,1,3,.8],[69,-13,1,0,0,0,0,5,.8],[86,-2,0,0,0,1,1,0]],kite:["Leans into a gust, then banks the other way.",[18,3,9,-7,0,2,17,8],[36,2,11,-6,0,3,16,4],[57,-5,-10,8,0,19,1,-11],[79,2,-3,1,0,4,5,3]],cinder:["Shows its copper plates with a deliberate turn.",[26,3,11,-2,0,8,3,-5],[48,1,16,-4,0,14,3,-8],[64,-5,14,-2,0,8,1,-4,.32],[86,0,2,1,0,2,1,2]],opal:["Traces a crescent with the tip of its nose.",[22,3,-9,-3,0,0,6,4],[48,-10,1,2,0,7,7,0],[72,6,14,5,0,9,1,-7],[88,3,7,1,0,1,0,-4]],thicket:["Dips its horns and tosses them high.",[26,-11,1,0,0,3,3,2],[39,-13,0,0,0,5,5,3,.3],[54,11,-5,-3,2,15,15,-6],[68,4,0,1,0,7,6,1]],aurora:["Unfurls its wings in a wave of northern light.",[21,3,-2,-4,0,4,18,7],[42,8,2,-1,0,18,22,2],[62,6,8,4,0,21,5,-5],[84,-3,3,2,0,5,1,-6]],star:["Tilts its face skyward and follows a falling star.",[21,10,-7,0,0,11,11,1],[38,12,-8,2,0,13,12,3],[58,1,8,4,1,9,4,-4],[74,-10,12,3,0,4,1,-6]],sunroot:["Spreads its leaf wings to catch the morning light.",[29,4,2,0,0,19,19,-5],[42,7,4,1,0,22,22,-4,.58],[61,5,8,6,0,20,18,4,.44],[86,2,1,2,0,3,2,5]],skytide:["Dips and lifts its wings like an incoming tide.",[22,-5,2,-2,0,8,8,-7],[43,4,-1,1,0,15,15,6],[58,-4,2,1,0,4,4,2],[79,6,4,-1,0,21,21,-4]],jade:["Lets its gaze flow one way and its tail the other.",[23,-3,12,2,0,5,2,-9],[44,-7,13,6,0,6,1,-12],[63,-2,-3,-3,0,0,3,5],[82,2,-6,-4,0,1,6,9]],puff:["Puffs three times, lifting its nose higher each time.",[15,3,3,2,4,2,2,-1],[25,-3,4,1,0,0,0,2],[36,5,5,0,7,5,5,-4],[48,-3,5,-1,0,0,0,4],[62,9,6,-3,11,13,13,-6],[79,2,2,0,0,2,2,3]],sprig:["Checks both sides of the path and readies a leap.",[16,-5,14,6,0,8,1,-5],[28,-4,11,3,0,5,2,1],[41,-5,-10,-4,0,1,9,8],[56,-7,0,0,0,11,11,0],[69,3,0,0,0,4,4,-6]],flint:["Tips back its head and gives one sharp snap.",[22,-7,1,0,0,2,2,3],[43,8,6,2,12,10,10,-3],[52,4,6,2,12,9,9,-5],[61,-6,6,0,0,3,3,4],[77,-2,3,0,0,1,1,6]],ribbon:["Twists its head and tail through a figure of eight.",[16,6,9,6,0,9,2,-7],[31,-5,6,-5,0,6,1,4],[46,0,0,0,0,1,1,0],[61,6,-8,-6,0,2,9,8],[77,-5,-6,5,0,1,6,-4]],coral:["Cocks its head to listen, then answers with two notes.",[24,1,11,9,0,4,1,-4],[37,1,11,8,0,5,1,-3],[49,6,4,2,6,6,6,2],[58,2,4,2,0,4,4,3],[72,9,3,0,9,9,9,5]],acorn:["Tucks its chin under the shelter of its horns.",[21,2,6,0,0,6,6,-5],[39,-12,8,-1,0,0,0,4,.5],[66,-12,7,-2,0,0,0,5,.8],[86,-3,2,0,0,1,1,0]],candle:["Watches its flame flicker with a pair of quick head tilts.",[21,3,13,7,0,7,2,6],[35,3,13,-6,0,5,1,-3],[48,4,12,5,0,6,1,4],[62,4,12,-5,0,5,1,-3],[80,-1,8,0,0,2,1,0]],squall:["Flares one wing against a sudden crosswind.",[24,-4,6,0,0,1,2,3],[34,-6,10,7,0,4,23,-9],[47,-4,7,5,0,3,17,-6],[65,2,-3,-3,0,6,3,4]],glacier:["Turns to face the cold and gives a single slow blink.",[31,4,-8,0,0,8,8,6],[47,4,-9,0,0,8,8,4,.98],[58,4,-9,0,0,8,8,2,.98],[72,4,-7,0,0,5,5,-1,.05]],orchid:["Bows to a blossom and fans it with one wing.",[27,-11,9,4,0,3,2,-4],[41,-10,10,3,0,14,2,-6],[54,-9,10,3,0,3,1,-2],[69,-7,8,2,0,17,2,4],[83,-2,4,1,0,5,1,4]],comet:["Draws back, then dives after an imaginary meteor.",[29,8,-4,0,0,4,4,-6],[48,10,-5,-3,0,7,7,-7],[61,-10,8,4,2,22,18,8],[74,-7,6,1,0,6,5,5]],eclipse:["Veils its eyes while the wings slowly meet the light.",[26,1,4,1,0,7,6,-3,.3],[47,5,6,0,0,19,19,5,.96],[67,4,4,0,0,21,21,7,.88],[87,1,1,0,0,4,4,1]],dew:["Bobs twice like a dewdrop on a leaf.",[19,-6,4,1,0,1,1,3],[32,6,5,2,2,8,8,-3],[49,-8,6,3,0,1,1,6],[66,5,6,2,1,6,6,-4],[84,-2,2,0,0,2,2,0]],soot:["Shakes the soot from its muzzle after a sneeze.",[24,7,3,0,5,6,6,-4,.5],[37,-10,2,1,1,15,15,6,.95],[47,-4,11,5,0,7,6,-4],[57,-3,-8,-6,0,5,4,4],[67,0,5,3,0,2,2,-2]],thimble:["Flashes its thorns with a quick turn and a long stare.",[20,-3,16,4,0,11,3,-7],[31,-4,15,2,0,5,2,-6,.25],[60,-4,15,2,0,5,2,-6,.25],[82,-2,3,0,0,1,0,0]],glass:["Opens one wing at a time to catch a glint of light.",[16,2,-6,-3,0,2,15,5],[31,3,-4,-1,0,1,3,1],[52,4,8,4,0,19,1,-7],[72,1,5,2,0,4,2,-3]],nettle:["Twitches both wings three times in rapid succession.",[18,1,6,1,0,13,13,-3],[27,-4,6,0,0,1,1,3],[36,1,6,1,0,16,16,-3],[45,-4,6,0,0,1,1,3],[54,2,6,1,0,18,18,-5],[69,-2,4,0,0,2,2,4]],moth:["Flutters its wings, then settles with its face to the sun.",[13,0,3,0,0,16,12,2],[24,1,3,0,0,2,5,-1],[35,4,3,0,0,14,17,2],[46,5,3,0,0,5,4,-4],[64,10,3,1,0,9,9,4,.65],[80,8,2,0,0,6,6,5,.6]],bell:["Nods with each of three soft chimes.",[14,4,2,0,4,7,7,-3],[27,-7,2,0,0,2,2,3],[39,5,3,0,4,7,7,-3],[52,-6,3,0,0,2,2,3],[64,4,4,0,4,7,7,-3],[77,-5,3,0,0,2,2,3]],hook:["Follows a tight turn with one wing still raised.",[21,5,-9,-5,0,5,13,6],[37,-5,1,1,0,3,18,0],[55,-1,14,8,0,3,19,-8],[74,5,11,4,0,4,14,-6]],fox:["Flicks its smoky tail, then peeks sideways.",[19,-2,2,-2,0,1,2,-10],[34,-4,1,0,0,2,2,-12],[46,1,17,7,0,6,2,5],[62,1,16,7,0,6,2,4,.48],[78,2,6,0,0,2,2,3]],amber:["Slowly draws its wings in around its shoulders.",[29,5,2,0,0,17,17,-7],[53,-2,1,0,0,8,8,3],[72,-8,0,0,0,0,0,6,.37],[86,-5,0,0,0,0,0,2]],lace:["Raises its wings in turn, as if weaving moonbeams.",[15,3,7,3,0,14,2,-5],[35,-2,-5,-4,0,3,16,6],[54,5,8,6,0,18,3,-8],[73,-1,-4,-3,0,4,12,4]],rime:["Bares its fangs and tosses frost from its horns.",[19,-5,8,3,8,5,5,5],[34,-7,9,3,12,8,8,7],[48,9,-8,-7,4,15,17,-7],[62,6,4,4,0,8,6,4],[76,1,0,-1,0,2,2,0]],dawn:["Sings three rising notes with wings held wide.",[15,2,3,0,5,10,10,-3],[25,-1,3,0,0,12,12,1],[38,6,2,0,8,16,16,4],[49,1,2,0,0,17,17,1],[63,11,0,0,12,22,22,-6,.66],[76,10,0,0,8,21,21,-3,.53]],solstice:["Sweeps its sun disc from side to side in a solemn salute.",[21,-4,3,0,0,7,7,10],[36,-6,4,0,0,10,10,12],[58,5,-3,0,0,15,15,-9],[72,7,-4,0,0,13,13,-11],[85,2,1,0,0,8,8,2]]},r3=[0,0,0,0,0,0,0,0],s3=[100,0,0,0,0,0,0,0],o3=Math.PI/180});function Jm(n,e=!1){let t=Tm(n),i=Mm(e);i.root.name=t.name,Cm(i,t,e),Pm(i,t,e);let r=(["water","leaf","petal","ice","stone"].includes(t.tip)?Bm:Fm)(i,t,e),s=Zm(i,t,e),o=e?null:Ym(i.root,n),a=(u,l,c)=>{i.pose(u,l,c),r(u,l,c),s(u,l,c),o?.(u,c)};return a("idle",0,0),{...i,look:t,pose:a}}var jm=We(()=>{wm();Am();Rm();km();Nm();Om();Qm();$m()});var Km,e0,pT,mT,t0=We(()=>{Km={idle:3,walk:1.1,flight:1.35,strike:1.42},e0=Math.atan2(5,11),pT=Math.cos(e0),mT=Math.sin(e0)});var n0=We(()=>{});function i0(n){let e=new Zn(1,1,{count:2,samples:2,resolveDepthBuffer:!1}),[t,i]=e.textures;i.generateMipmaps=!0,i.minFilter=Ai;let r={base:{value:t},mask:{value:i},stepUV:{value:new at},lod:{value:0}},s=new ln({uniforms:r,depthTest:!1,depthWrite:!1,blending:hi,vertexShader:`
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
    `}),o=new st(new Qr(2,2),s);return o.frustumCulled=!1,{render(a,u,l,c,h){e.setSize(l,c),n.setRenderTarget(e),n.render(a,u),n.setRenderTarget(null);let d=2.15*h;r.stepUV.value.set(d/l,d/c),r.lod.value=Math.max(0,Math.log2(3.7*d)),n.render(o,u)},dispose(){o.geometry.dispose(),s.dispose(),e.dispose()}}}function af(n,e){let t=new Map,i=document.createElement("canvas"),r=i.getContext("2d");function s(a,u,l,c,h,d){let p=Math.min(6,Math.max(1.5,Math.round(4.3/d)*.5)),g=[u,l,c,h,p].join("/"),y=t.get(g);if(y)return t.delete(g),t.set(g,y),y;let m=Math.ceil(p*3.5),f=document.createElement("canvas");f.width=n+2*m,f.height=e+2*m,i.width!==f.width&&(i.width=f.width,i.height=f.height),r.globalCompositeOperation="source-over",r.clearRect(0,0,i.width,i.height);for(let v=0;v<16;v++){let x=v*Math.PI/8;r.drawImage(a,l*n,c*e,n,e,m+p*Math.cos(x),m+p*Math.sin(x),n,e)}r.globalCompositeOperation="source-in",r.fillStyle=h,r.fillRect(0,0,i.width,i.height);let T=f.getContext("2d");T.shadowColor=h,T.shadowBlur=p*2.5,T.drawImage(i,0,0);let _={image:f,pad:m};if(t.size>=64){let v=t.keys().next().value;t.get(v).image.width=0,t.delete(v)}return t.set(g,_),_}function o(){for(let{image:a}of t.values())a.width=0;t.clear(),i.width=0}return{get:s,clear:o}}var lf=We(()=>{In()});function l3(n){return new ln({side:ft,vertexColors:!0,uniforms:{joints:{value:new Float32Array(cf*16)},facing:{value:1},rim:{value:new At}},vertexShader:`
      uniform mat4 joints[${cf}];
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
    `})}function c3(n){let e=Jm(n,!0),t=[],i=0,r=0;if(e.root.traverseVisible(p=>{if(!(p instanceof st))return;t.push(p);let g=p.geometry,y=g.attributes.position.count;i+=y,r+=g.index?.count??y}),t.length>cf)throw Error("Too many animated parts in "+n);let s=new Et,o=new Ut(new Float32Array(3*i),3),a=new Ut(new Float32Array(3*i),3),u=new Ut(new Float32Array(3*i),3),l=new Ut(new Uint8Array(2*i),2),c=new(i>=65536?Uint32Array:Uint16Array)(r),h=0,d=0;return t.forEach((p,g)=>{let y=p.geometry,m=y.attributes,f=m.position.count;o.array.set(m.position.array,h*3),a.array.set(m.normal.array,h*3),u.array.set(m.color.array,h*3);let T=p.material,_=T.isMeshStandardMaterial?T.roughness<.45?19:3:0;for(let v=0;v<f;v++)l.setXY(h+v,g,_);for(let v=0;v<(y.index?.count??f);v++)c[d++]=h+(y.index?y.index.getX(v):v);h+=f}),s.setAttribute("position",o),s.setAttribute("normal",a),s.setAttribute("color",u),s.setAttribute("pivot",l),s.setIndex(new Ut(c,1)),{geo:s,pose(p,g,y){e.pose(p.pose,Km[p.pose]*p.p,p.p),e.root.updateMatrixWorld(!0);for(let m=0;m<t.length;m++)t[m].matrixWorld.toArray(g,m*16);return y.setFromMatrixPosition(e.mouth.matrixWorld)}}}function s0(n,e=!1){let t={alpha:!0,antialias:e,depth:e,powerPreference:"low-power",preserveDrawingBuffer:!0},i=n.getContext("webgl2",t);if(!i)throw Error("WebGL2 unavailable");let r=new xc({canvas:n,context:i,...t}),s=new Gs(0,1,1,0,.1,3e4);s.position.z=16e3;let o=new Bo,a=e?null:i0(r),u=new Map,l=[],c=new X,h=new Pt,d=new Pt().makeRotationX(7*r0);function p(y,m,f,T){let _=Math.round(y*f),v=Math.round(m*f);(n.width!==_||n.height!==v)&&r.setSize(_,v,!1),s.top=m,s.right=y,s.updateProjectionMatrix();for(let w=T.length;w<l.length;w++)l[w].visible=!1;let x=T.map((w,S)=>{let{id:E,dir:b,tilt:M=0,yaw:A=0,x:C,y:P}=w;u.has(E)||u.set(E,c3(E));let k=u.get(E),O=l[S];O||(O=new st(k.geo,l3(e)),O.frustumCulled=!1,O.matrixAutoUpdate=!1,o.add(O),l.push(O)),O.visible=!0,O.geometry=k.geo;let I=O.material.uniforms;if(I.facing.value=b,w.highlight){let W=parseInt(w.highlight.slice(1),16);I.rim.value.set((W>>16)/255,(W>>8&255)/255,(W&255)/255,1)}else I.rim.value.set(0,0,0,0);let B=k.pose(w,I.joints.value,c),F=w.w/a3;return O.matrix.makeRotationZ(-M).multiply(h.makeScale(b*F,F,F)).multiply(d).multiply(h.makeRotationY(-(30+A)*r0)).setPosition(C,m-P,S*1024),O.matrixWorldNeedsUpdate=!0,B.applyMatrix4(O.matrix),{x:B.x,y:m-B.y}});return a?a.render(o,s,_,v,f):r.render(o,s),x}function g(){a?.dispose();for(let y of l)y.material.dispose();for(let y of u.values())y.geo.dispose();l.length=0,u.clear(),o.clear(),r.dispose()}return{render:p,dispose:g}}var r0,a3,cf,o0=We(()=>{In();jm();t0();n0();lf();r0=Math.PI/180,a3=6.93,cf=36});function dt(n,e,t,i,r,s,o,a,u=.1){if(r<.35)return;let l=uf[e]??(uf[e]=new Path2D(u3[e]));n.save(),n.translate(t,i),n.rotate(s),n.scale(r,r),a&&(n.lineWidth=u,n.strokeStyle=a,n.stroke(l)),n.fillStyle=o,n.fill(l),n.restore()}function l0({stamp:n,halo:e,circle:t,bubble:i,leaf:r,eclipse:s,bolt:o,seed:a,ease:u}){function l(v,x,w,S){for(let E of[-1,1]){v.save(),v.scale(E,1);for(let b=0;b<4;b++){let M=.54-.71*S+b*.32,A=w*(1.45-b*.19);n(v,"feather",.07*w,0,A,M,x[1],x[0],.12),n(v,"feather",.07*w,0,A*.82,M-.06,x[2]),n(v,"feather",.07*w,0,A*.61,M-.09,x[3])}v.restore()}dt(v,"phoenix",0,0,w*.86,0,x[3],x[0]),dt(v,"phoenix",0,0,w*.55,0,x[4]),n(v,"blaze",0,w*.74,w*.54,-1.57,x[2],x[1])}function c(v,x,w,S){dt(v,"wave",0,0,w,0,x[1],x[0],.15),dt(v,"wave",0,-w*.07,w*.84,.09,x[2]),dt(v,"foam",0,0,w,0,x[4],x[0],.058);for(let E=0;E<5;E++){let b=3.75+E*.54;i(v,x,as(b)*w*(1+S*.47),so(b)*w*(1.25+S*.46),w*(.093+.13*a(E)))}}function h(v,x,w,S){for(let E of[-1,1]){v.save(),v.scale(E,1);for(let b=0;b<3;b++){let M=1-b*.25;n(v,"thorn",w*.04,w*.57,w*M*(1.31+.38*S),b*.46-.23,x[1],x[0],.12),r(v,x,w*(.89+.3*S),w*(.24-b*.37),w*.57,.49-b*.62)}v.restore()}dt(v,"crownleaf",0,0,w,0,x[2],x[0],.13),dt(v,"crownleaf",0,w*.17,w*.63,0,x[3]),n(v,"shard",0,w*.17,w*.64,ls*.5,x[1])}function d(v,x,w,S){dt(v,"cloud",0,-w*.56,w,0,x[0],x[1],.12),dt(v,"cloud",0,-w*.68,w*.81,.04,"#8961bc");for(let E of[-1,1])v.save(),v.scale(E,1),v.translate(w*(.8+S*.66),w*.84),v.rotate(1.01),o(v,x,w*1.19,w*.22,S*.17,!1),v.restore();n(v,"spark",-.03*w,.19*w,w,.14,x[2],x[0],.16),n(v,"spark",0,w*.14,.8*w,.14,x[3]),n(v,"spark",0,w*.1,.53*w,.14,x[4])}function p(v,x,w,S){for(let E=0;E<4;E++){let b=E*ls*.5+S*.74,M=w*(1.06+S*.14);dt(v,"cloud",w*.72*as(b),w*.61*so(b),M*.81,b+1.33,x[1],x[0]),dt(v,"cloud",w*.78*as(b),w*.66*so(b),M*.74,b+1.33,x[2])}dt(v,"spiral",0,0,w,S*1.06,x[0],x[1]),dt(v,"spiral",0,0,w*.81,S*1.06,x[3]),n(v,"star",.35*w,-.43*w,w*.37,S,x[4])}function g(v,x,w,S){dt(v,"ember",0,0,w*1.4,S,x[1],x[0],.14),dt(v,"ember",0,0,w*1.25,S,x[2]),t(v,0,0,w*.69,x[0]),t(v,0,0,w*.73,x[3],w*.13),dt(v,"fracture",0,0,.63*w,S,x[2]),n(v,"star",.23*w,-.34*w,w*.34,.23,x[4])}function y(v,x,w,S){for(let E of[1,-1,0]){let b=w*E*(.59+.32*S),M=w*(E?.23:0),A=w*(E?.77:1.1);n(v,"blaze",b,M-.13*w,1.37*A,E*.45-ls*.5,x[2],x[0],.094),dt(v,"basalt",b,M,A,E*.39,x[0],x[3],.08),dt(v,"fracture",b,M,A*.94,E*.39,x[2]),n(v,"shard",b,M+.11*w,A*.43,ls*.5+E*.43,x[3])}}function m(v,x,w,S){for(let E of[-1,1])v.save(),v.scale(E,1),v.rotate(.37-.49*S),dt(v,"bat",0,0,.89*w,0,x[0],x[3]),dt(v,"bat",0,-.02*w,.76*w,0,x[1]),dt(v,"bat",0,-.03*w,.65*w,0,x[2]),v.restore();dt(v,"crownleaf",0,0,w*.79,ls,x[0],x[3],.13);for(let E of[-1,1])v.save(),v.scale(E,1),dt(v,"eye",.02*w,.03*w,w*.7,0,x[4]),v.restore();n(v,"blaze",0,w*.5,w*.46,1.57,x[3],x[0],.12)}function f(v,x,w,S){for(let E=0;E<3;E++){let b=E*2*ls/3+S*.91-.29;n(v,"star",as(b)*w*1.55,so(b)*w*1.55,w*.28,b,x[4],x[1],.21)}dt(v,"crescent",0,0,w,-.48+S*.28,x[2],x[0],.17),dt(v,"crescent",w*.03,-w*.07,w*.93,-.48+S*.28,x[3]),dt(v,"crescent",w*.09,-w*.14,w*.85,-.48+S*.28,x[4]),n(v,"star",.49*w,-.42*w,w*.62,.23,x[3],x[0],.16),n(v,"star",.49*w,-.42*w,w*.34,.23,x[4])}function T(v,x,w,S){for(let E=-1;E<2;E++){let b=E*w*.31,M=E*w*(.43+.23*S),A=E?w*.74:w;dt(v,"claw",b,M,A,.08,x[1],x[0],.18),dt(v,"claw",b,M,A*.91,.08,x[3]),dt(v,"claw",b,M,A*.72,.08,x[4])}}function _(v,x,w,S,E,b=!1){if(S<.5)return;let M=b?.55-.43*as(E*a0):u(E*3.5);if(v.save(),e(v,0,0,S*1.88,w[2]),x==="ember"&&l(v,w,S,M),x==="brook"&&c(v,w,S,M),x==="fern"&&h(v,w,S,M),x==="voltclaw"&&d(v,w,S,M),x==="ashdrift"&&p(v,w,S,E),x==="cinderwing"){if(!b)for(let A=0;A<3;A++){let C=2.095*A+E*1.95-.67;n(v,"blaze",S*1.12*as(C),S*1.12*so(C),S*.64,C+.5,w[2],w[0],.11)}g(v,w,S*1.07,.68+E*.24)}if(x==="duskfire"&&y(v,w,S,M),x==="nightveil"&&m(v,w,S,M),x==="wraith"&&f(v,w,S,M),x==="nightbolt"&&T(v,w,S,M),x==="umbra"){let A=S*(1-u((E-.47)/.52));if(!b)for(let C=0;C<10;C++){let P=C*a0/10+E*.65;n(v,"shard",as(P)*A*1.49,so(P)*A*1.49,A*.63,P,w[3],w[0],.12)}s(v,w,0,0,b?S:A,E,!0)}v.restore()}return{crest:_}}var so,as,ls,a0,u3,uf,c0=We(()=>{({sin:so,cos:as,PI:ls}=Math),a0=ls*2,u3={phoenix:"M0 .93 Q-.28 .3 -.31 -.03 L-.62 -.45 Q-.38 -.5 -.22 -.42 L-.22 -.68 L-.52 -.89 Q-.13 -.87 0 -1.23 Q.13 -.87 .52 -.89 L.22 -.68 L.22 -.42 Q.38 -.5 .62 -.45 L.31 -.03 Q.28 .3 0 .93",wave:"M-1.42 .7Q-1 .55 -.91 -.23 Q-.81 -1.4 .42 -1.17 Q1.31 -1.05 1.24 .12 Q1 -.28 .79 -.22 Q.99 .05 .84 .32 Q.47 -.13 .2 .15 Q-.24 .65 .99 .81 Q.18 1.25 -1.42 .7",foam:"M-1.02 .11C-.92 -.8 -.27 -1.55 .62 -1.14 Q1.4 -.81 1.25 .17 Q1 -.16 .86 -.11 Q.98 .08 .9 .48 Q.35 -.14 .04 .37 Q-.09 -.28 .53 -.39 Q.08 -.81 -.47 -.2 Q-.16 -.71 .21 -.76 Q-.43 -.86 -1.02 .11",crownleaf:"M0 1.33 C-.21 .82 -1.12 .17 -.45 -.68 Q-.42 -.32 -.29 -.23 Q-.37 -.82 0 -1.27 Q.42 -.79 .26 -.22 Q.49 -.31 .45 -.74 C1.16 .21 .11 .86 0 1.33",cloud:"M-1.23 .36 Q-1.34 -.32 -.66 -.32 Q-.37 -1.19 .26 -.56 Q.74 -.91 .9 -.22 Q1.5 -.13 1.13 .42 Q.82 .7 -.12 .48 Q-.92 .84 -1.23 .36",spiral:"M-.35 .8C-1.35 .11 -.79 -1.04 .41 -.99 C1.54 -.94 1.31 .73 .32 .57 C-.32 .46 -.08 -.28 .31 -.07 C.19 -.28 .07 -.39 -.21 -.26 Q-.69 .09 -.35 .8",basalt:"M0 -1.22L.48 -.1L.34 .75L-.17 .94L-.54 .46L-.38 -.6Z",fracture:"M0 -1.18L.49 -.1L.24 .13L.44 .38L.13 .51L.32 .75L-.09 .9L-.27 .45L.04 .18L-.23 -.13L.11 -.36Z",bat:"M-.11 .36 Q.39 -.48 .86 -.52 Q1.68 -.81 2.15 -1.41 Q2.09 -.24 1.39 .35 Q1.28 .03 .91 .64 Q.71 .29 .29 .97Z",eye:"M.05 -.05Q.37 -.03 .64 -.33Q.55 .31 .05 -.05",claw:"M-1.29 .57Q-.13 -.07 .42 -.96 L.4 -.54L1.47 -1.29Q.77 .02 -.06 .37L.23 -.12Q-.3 .34 -1.29 .57",crescent:"M.83 -.91C-.17 -1.12 -.47 .42 .57 .48Q.96 .51 1.18 .25C.58 1.69 -1.32 1.18 -1.21 -.22C-1.1 -1.27 .14 -1.64 .83 -.91",ember:"M-.89 .45Q-.52 .12 -.11 -.69L-.04 -.38L.78 -1.19Q.48 -.57 .71 -.25 Q1.15 .4 .35 .94Q.66 .45 .4 .18Q.36 .55 -.35 .92Q-.12 .66 -.21 .39L-.89 .45"},uf={}});function tn(n,e,t,i,r){let s=n.createRadialGradient(e,t,0,e,t,i);s.addColorStop(0,r+"dc"),s.addColorStop(.44,r+"78"),s.addColorStop(1,r+"00"),n.fillStyle=s,n.fillRect(e-i,t-i,i*2,i*2)}function ct(n,e,t,i,r,s=0,o=0,a=aa){n.beginPath(),n.arc(e,t,i,o,a),s?(n.strokeStyle=r,n.lineWidth=s,n.stroke()):(n.fillStyle=r,n.fill())}function Ct(n,e,t,i){n.lineWidth=i,n.strokeStyle=t,n.stroke(e)}function ye(n,e,t,i,r,s,o,a,u=.12){if(r<.2)return;let l=hf[e]??(hf[e]=new Path2D(h3[e]));n.save(),n.translate(t,i),n.rotate(s),n.scale(r,r),a&&Ct(n,l,a,u),n.fillStyle=o,n.fill(l),n.restore()}function Nn(n,e,t,i,r,s){if(r<.2)return;n.save(),n.translate(t,i),n.rotate(s);let o=n.createLinearGradient(-r,-r*.24,r,r*.32);o.addColorStop(0,e[1]),o.addColorStop(.52,e[2]),o.addColorStop(1,e[3]),ye(n,"leaf",0,0,r,0,o,e[0],.19),ye(n,"vein",0,0,r,0,e[3]),n.restore()}function Ui(n,e,t,i,r){ct(n,t,i,r,e[1]+"cf"),ct(n,t,i,r*.82,e[2]),ct(n,t-r*.23,i-r*.31,r*.34,e[4]),ct(n,t,i,r*.78,e[3],r*.18,.24,1.4)}function kc(n,e,t,i){tn(n,0,0,t*1.9,e[2]),ye(n,"star",0,0,t*.88,i,e[2],e[0],.06),ye(n,"star",0,0,t*.56,i+.78,e[3]),ye(n,"star",0,0,t*.67,i,e[4]),tn(n,0,0,t*.81,e[4])}function p0(n,e,t,i,r,s){for(let o=0;o<3;o++){let a=i*(1.05-.34*o),u=t*(1-.12*o),l=et(17*r+o*.6)*a*.38,c=n.createLinearGradient(-u,-a,0,a*.7);c.addColorStop(0,e[o+1]+"00"),c.addColorStop(.26,e[o+1]+"b8"),c.addColorStop(.71,e[o+2]),c.addColorStop(1,s?[e[2],e[1],e[0]][o]:e[o+1]),n.beginPath(),n.moveTo(-u,0),n.bezierCurveTo(-.81*u,-a-l,-.67*u,.12*a,-.52*u,-a*.43),n.quadraticCurveTo(-.49*u,-.83*a,-.58*u,-1.32*a),n.bezierCurveTo(-.39*u,-1.13*a,-.41*u,-.52*a,-.29*u,-.89*a),n.quadraticCurveTo(-.24*u,-1.12*a,-.33*u,-1.37*a),n.bezierCurveTo(-.09*u,-1.2*a,-.025*u,-.59*a,0,0),n.bezierCurveTo(-.043*u,1.43*a,-.19*u,.62*a,-.32*u,1.14*a),n.quadraticCurveTo(-.3*u,.64*a,-.24*u,.54*a),n.bezierCurveTo(-.35*u,.7*a,-.41*u,.37*a,-.66*u,a*1.27+l),n.quadraticCurveTo(-.59*u,.65*a,-.54*u,.42*a),n.bezierCurveTo(-.7*u,.04*a,-.71*u,.93*a-l,-u,0),o===0&&(n.strokeStyle=e[0]+"c0",n.lineWidth=1.4,n.stroke()),n.fillStyle=c,n.fill()}s?(ye(n,"blaze",-i*.92,0,.86*i,0,e[0]),ye(n,"drop",-.71*i,-.12*i,i*.41,-.27,e[2])):tn(n,-1.75*i,0,i*.97,e[4])}function f3(n,e,t,i,r){let s=et(19*r)*i*.27;n.beginPath(),n.moveTo(-t,0),n.bezierCurveTo(-t*.7,-i*1.5+s,-t*.72,1.2*i,-t*.43,-.13*i),n.bezierCurveTo(-t*.28,-i*1.46,-.75*i,-1.95*i,0,-.25*i),n.bezierCurveTo(-.86*i,-.87*i,-i*.95,1.17*i,-t*.36,i*.92),n.bezierCurveTo(-t*.7,1.44*i,-t*.72,-.27*i,-t,0);let o=n.createLinearGradient(0,-i,0,i);o.addColorStop(0,e[3]),o.addColorStop(.62,e[2]),o.addColorStop(1,e[1]),n.strokeStyle=e[0],n.lineWidth=2.5,n.stroke(),n.fillStyle=o,n.fill(),n.beginPath(),n.moveTo(-t*.81,-.51*i+s*.5),n.bezierCurveTo(-t*.64,.24*i,-t*.48,i*.88,-t*.31,-i*.21),n.quadraticCurveTo(-t*.47,1.44*i,-t*.81,-.51*i+s*.5),n.fillStyle=e[4],n.fill();for(let a=0;a<5;a++){let u=pt*(a*.14+.19);ct(n,-i*(1.11-Nt(u)),-i*(.25+et(u)),i*(.22+.05*et(a*1.5+r*22)),e[4])}Ui(n,e,-.61*i,-1.82*i,.21*i),Ui(n,e,-1.54*i,-.12*i,.27*i)}function d3(n,e,t,i,r){for(let s of[-1,1]){let o=new Path2D;o.moveTo(-t,0),o.bezierCurveTo(-t*.68,i*2*s,-t*.42,-i*2*s,0,0),Ct(n,o,e[0],us(3,i*.46)),Ct(n,o,e[s>0?2:3],us(1.5,i*.28)),Nn(n,e,-t*.69,s*i*.66,i*.76,s*(.81+.22*Nt(r*17))),Nn(n,e,-t*.3,-s*i*.79,i*.8,s*(-.76+.25*et(r*20)))}Nn(n,e,-i*.5,0,i*.91,r*3)}function ca(n,e,t,i,r,s){let o=new Path2D,a=new Path2D;o.moveTo(-t,0);for(let u=1;u<8;u++){let l=-t*(1-u*.125+.05*et(2.43*u+r*5)),c=u%2===0?-1:1,h=c*i*(.53+.34*Nt(u*2.06+13*r));o.lineTo(l,h),(u===2||u===5)&&(a.moveTo(l,h),a.lineTo(l-i*.14,h*2),a.lineTo(l+i*.52,h*1.76),a.lineTo(l+i*.96,h+c*i*1.33))}o.lineTo(0,0);for(let[u,l]of[[a,.46],[o,1]])Ct(n,u,e[2]+"35",i*l*1.46),Ct(n,u,e[2]+"55",i*l*1.09),Ct(n,u,e[0],us(1,i*l*.69)),Ct(n,u,e[2],i*l*.47),Ct(n,u,s?e[0]:e[3],i*l*.28),Ct(n,u,s?e[3]:e[4],i*l*(s?.085:.17));if(s&&t>i*5)for(let u of[-1,1])ye(n,"shard",-1.98*i,u*i*.89,i*1.43,-u*.52,e[1],e[0],.11),ye(n,"shard",-1.95*i,u*i*.84,i,-u*.52,e[3]);tn(n,-.48*i,0,i,e[3]),ye(n,"star",0,0,i*.83,-.58,e[4])}function p3(n,e,t,i,r,s){for(let o of[-1,1]){let a=new Path2D,u=i*o,l=.9*et(r*13)*i;a.moveTo(-t,0),a.bezierCurveTo(-t*.61,3.46*u,-t*.29,-2.74*u+l,0,0),a.bezierCurveTo(-t*.24,-u*.81+l,-t*.6,u*1.21,-t,0),Ct(n,a,e[0]+"b0",1.6);let c=n.createLinearGradient(-t,0,0,0);c.addColorStop(0,e[1]+"44"),c.addColorStop(.36,e[2]),c.addColorStop(.63,e[o>0?2:1]),c.addColorStop(1,e[3]),n.fillStyle=c,n.fill(a)}if(tn(n,-t*.48,0,i,e[2]),s){for(let o=0;o<3;o++){let a=o*2.094+r*9;ye(n,"blaze",-i*(1.2+.7*Nt(a)),i*.72*et(a),i*.68,a,e[2],e[1],.28)}ye(n,"crescent",-.35*i,0,i*1.27,0,e[3],e[0],.13),tn(n,-i*.06,-.27*i,i,e[4])}else ye(n,"blaze",-.64*i,0,i*1.14,0,e[2],e[0],.18),ye(n,"blaze",-.47*i,0,i*.8,.1,e[4])}function Ic(n,e,t,i,r){let s=et(16*r)*i*.35,o=new Path2D;o.moveTo(-t,0),o.bezierCurveTo(-.75*t,-i*.87+s,-.8*t,i*.48,-.56*t,-i*.26+s),o.quadraticCurveTo(-.5*t,-1.22*i+s,-.39*t,-i*.84),o.bezierCurveTo(-.32*t,-1.48*i,-.25*t,-1.45*i,-1.55*i,-1.16*i),o.bezierCurveTo(-i*.32,-1.38*i,i*.2,-.68*i,0,0),o.bezierCurveTo(-.32*i,1.25*i,-.23*t,1.21*i,-.28*t,i*.71),o.bezierCurveTo(-.4*t,i*.93,-.37*t,i*.04-s,-.51*t,i*.4-s),o.bezierCurveTo(-.72*t,i*1.23-s,-.76*t,-i*.23,-t,0);let a=n.createLinearGradient(-i,-1.28*i,-i,i);a.addColorStop(0,e[3]),a.addColorStop(.57,e[2]),a.addColorStop(1,e[1]),Ct(n,o,e[0]+"bc",1.8),n.fillStyle=a,n.fill(o);for(let u of[1,-1]){let l=u>0?-i*1.2:-t*.52,c=u>0?-.15*i:-.08*i+s,h=i*(u>0?1:.67);tn(n,l,c,h*1.24,e[3]);let d=new Path2D;d.moveTo(l-h,c-.63*h),d.bezierCurveTo(l-.37*h,c-.78*h,l+.75*h,c-h*.72,l+.59*h,c+.05*h),d.bezierCurveTo(l+.52*h,c+h*.59,l-.26*h,c+.7*h,l-.28*h,c+.15*h),Ct(n,d,e[4],us(.3,h*.134))}}function m3(n,e,t,i,r){for(let s of[-1,1,0]){n.save();let o=et(pt*Fc(r)),a=i*(s?.49:.75),u=-a-Math.abs(s)*t*.21,l=s*i*1.64*o;n.translate(u,l);let c=us(0,t+u),h=l*1.25,d=new Path2D;d.moveTo(-c,-l),d.bezierCurveTo(-c*.63,h-l,-c*.22,a*1.15,0,a*.83),d.lineTo(0,-a*.77),d.bezierCurveTo(-c*.22,-a,-c*.63,h-l,-c,-l);let p=n.createLinearGradient(-c,0,0,0);p.addColorStop(0,e[0]+"00"),p.addColorStop(.52,e[1]+"b8"),p.addColorStop(.89,e[2]),p.addColorStop(1,e[4]),n.fillStyle=p,n.fill(d),n.rotate(r*7+s*.8),tn(n,0,0,a*1.82,e[3]),ct(n,0,0,a*.73,e[0]),ct(n,0,0,a*.69,e[2]),ye(n,"shard",0,0,a*.94,0,e[0],e[3],.18),ye(n,"shard",0,0,a*.8,.82,e[0],e[2],.19),ye(n,"star",-.28*a,.24*a,a*.59,.22,e[4]),n.restore()}}function pf(n,e,t,i,r,s,o){if(r<.5)return;n.save(),n.translate(t,i),tn(n,0,0,r*2.23,e[2]);let a=n.createRadialGradient(-r*.21,-r*.18,0,0,0,r);a.addColorStop(0,"#0f0928"),a.addColorStop(.71,e[0]),a.addColorStop(.92,e[1]),a.addColorStop(1,e[2]),ct(n,0,0,r,a),ct(n,0,0,r,e[0],r*.22),ct(n,0,0,r,e[3],r*.11),ct(n,0,0,.98*r,e[4],.066*r,-1.83,-.43);let u=s*5;for(let l of[1,-1]){let c=u+(l<0?pt:0);ct(n,0,0,r*1.24,e[1],.13*r,c,c+2.1),ct(n,0,0,r*1.24,e[3],.07*r,c,c+1.82),ye(n,"star",1.24*r*Nt(c),1.24*r*et(c),r*.41,.19,e[4])}o&&(ye(n,"crown",0,0,r,0,e[3],e[0],.12),ye(n,"shard",0,-1.21*r,.21*r,1.57,e[2])),n.restore()}function mf(n){let e=Fc(n);return e*(.64+.36*e)}function ff(n,e,t,i,r,s){switch(t){case"ember":ye(n,"blaze",i,r,s,-1.48,e[2],e[0],.2),ye(n,"blaze",i,r+s*.17,s*.62,-1.56,e[4]);break;case"brook":ye(n,"drop",i,r,s,1.57,e[2],e[0],.19),ye(n,"drop",i-s*.14,r+s*.23,s*.38,1.57,e[4]);break;case"fern":Nn(n,e,i,r,s,-.75);break;case"voltclaw":ye(n,"spark",i,r,s*.89,.08,e[3],e[0],.18),ye(n,"spark",i,r,s*.62,.08,e[4]);break;case"ashdrift":for(let[o,a]of[[-.38,.2],[.37,.15],[0,-.34]])ct(n,i+s*o,r+s*a,s*.51,e[0]),ct(n,i+s*o,r+s*a,s*.38,e[3]);break;default:ye(n,"crescent",i+s*.18,r,s,3.7,e[3],e[0],.22),ye(n,"star",i+s*.33,r-s*.21,s*.36,0,e[4],e[0],.12)}}function u0(n,e,t,i,r,s){for(let o of[-1,1]){let a=o*i*(.72+.33*et(11*r+o)),u=i*(.91+.44*Nt(r*10+o)),l=new Path2D;l.moveTo(-t,0),l.bezierCurveTo(-t*.69,a*3,-t*.31,-o*u*s,0,0),l.bezierCurveTo(-t*.32,-o*(u-i*.16)*s,-t*.69,a*2.19,-t,0);let c=n.createLinearGradient(-t,0,0,0);c.addColorStop(0,e[1]+"00"),c.addColorStop(.36,e[2]+"e6"),c.addColorStop(.85,e[3]),c.addColorStop(1,e[4]),n.fillStyle=c,n.fill(l)}}function g3(n,e,t,i,r){let s=oa[e.element||""]||e.id,o=1-(1-r)**3;for(let a=0;a<5;a++){let u=a*aa/5-.61+r*.88,l=i*(.24+.15*Zt(a+3))*(1-.61*r),c=i*(.43+1.03*o),h=Nt(u)*c,d=et(u)*c;s==="fern"?Nn(n,t,h,d,l,u+r):s==="voltclaw"?ye(n,"spark",h,d,l,u+pt*.5,t[3],t[0],.17):s==="brook"?ye(n,"drop",h,d,l,u,t[3],t[1],.21):s==="ashdrift"?(ct(n,h,d,l,t[0]+"b5"),ct(n,h,d,l*.76,t[3])):s==="ember"?ye(n,"blaze",h,d,l*1.4,u,t[3],t[1],.19):ye(n,"crescent",h,d,l,u+.38,t[3],t[0],.2)}}function v3(n,e,t,i){let r=lt(i/.17),s=(2.13-r*1.28)*t;Dc(n,e,0,0,t*(.55+r*.46),i*5);for(let o=0;o<6;o++){let a=o*pt/3-r*.75;ye(n,"shard",Nt(a)*s,et(a)*s,t*(.14+.23*(1-r)),a,e[3],e[0],.19)}}function y3(n,e,t,i,r){for(let s=-1;s<=1;s++){let o=i*(s?.64:1),a=t*(s?.78:1),u=i*s*(1+.22*et(8*r)),l=n.createLinearGradient(-a,0,0,0);l.addColorStop(0,e[1]+"00"),l.addColorStop(.45,e[2]),l.addColorStop(1,e[4]),n.beginPath(),n.moveTo(-t,0),n.quadraticCurveTo(-a*.43,u*1.47+o*.87,0,u),n.quadraticCurveTo(-a*.43,u*1.47-o*.87,-t,0),n.fillStyle=l,n.fill(),ye(n,"shard",-o*1.17-Math.abs(u),u,1.18*o,.02*s,e[3],e[0],.21),ye(n,"shard",-o*.98-Math.abs(u),u,.79*o,.02*s,"#ffffff")}}function x3(n,e,t){let i=la((e.p-Wt)/.31);if(i>=1)return;let r=e.reduced?.36:lt(i*2.45),s=t*(e.reduced?1.11:.7+.84*r);n.save(),n.translate(e.target.x,e.target.y),n.globalAlpha*=1-lt((i-.38)/.62);for(let a=0;a<4;a++){let u=pt*.5*a+.08,l=u+pt*.5-.16;ct(n,0,0,s,"#8c380e",3.3,u,l),ct(n,0,0,s,"#fff28c",1.7,u,l),ye(n,"star",Nt(u-.08)*s,et(u-.08)*s,t*.33,u+.12,"#ffec70","#7c2b18",.17)}let o=e.reduced?0:1-lt(i*2.46);if(o>0){let a=t*o*1.35;ye(n,"star",0,0,a,.21,"#ffd34d","#792c1a",.054),ye(n,"star",0,0,a*.72,.98,"#fff8a5"),ye(n,"star",0,0,a*.8,.21,"#ffffff")}n.restore()}function _3(n,e,t,i,r){let{id:s,p:o,move:a}=e,u=Fc(o),l=i*mf(o),c=rr(l,(a==="ultimate"?15:12)*r)*(1-lt((o-Wt)/.088));if(c<.5)return;r=rr(r,c*.28);let h=a==="attack"||a==="mark";n.save(),n.globalAlpha*=1-lt((o-Wt)/.095),n.translate(l,0),tn(n,-r,0,r*2.16,t[2]);let d=sa(e.target.y-e.source.y,e.target.x-e.source.x);if(a==="attack")y3(n,t,c,r,u);else if(a==="mark"){u0(n,t,c,r*1.21,u,2.78);for(let p=0;p<5;p++){let g=(Zt(p)-u+1)%1;ye(n,"star",-g*c,et(pt*g*2)*r*.68,r*.36*et(pt*g),p+u,t[4],t[1],.11)}n.save(),n.translate(-.81*r,0),n.rotate(-d),ct(n,0,0,r*1.09,t[0]+"cd"),Dc(n,t,0,0,r*1.13,u*1.34),ff(n,t,oa[e.element||""]||s,0,0,r*.78),n.restore()}else{let p=a==="ultimate";u0(n,t,c,r*(p?1.44:1.18),u,p?3.57:2.32),s==="ember"||s==="duskfire"?p0(n,t,c,r,o,s==="duskfire"):s==="brook"?f3(n,t,c,r,o):s==="fern"?d3(n,t,c,r,o):s==="voltclaw"||s==="nightbolt"?ca(n,t,c,r,o,s==="nightbolt"):s==="ashdrift"?Ic(n,t,c,r,o):s==="cinderwing"?(p||Ic(n,t,c,r*.92,o),m3(n,t,c,r*(p?1:.78),o)):(p3(n,t,c,r,o,s==="wraith"),s==="umbra"&&!p&&(n.save(),n.translate(-r,0),n.rotate(-sa(e.target.y-e.source.y,e.target.x-e.source.x)),pf(n,t,0,0,r,o,!1),n.restore()))}if(a==="ultimate"&&o<Wt&&(n.save(),n.translate(-r*.94,0),n.rotate(s==="ember"?pt*.5:-d),n.globalAlpha*=1-lt((o-.5)/.07),df(n,s,t,r*(.88+.42*lt(u*2)),u,!0),n.restore()),!h)for(let p=0;p<12;p++){let g=(Zt(p)-u*1.23+2)%1,y=et(g*pt),m=-c*g,f=(p%2?-1:1)*r*(.97+Zt(p+3)*1.18)*y;s==="brook"?Ui(n,t,m,f,y*r*.21):s==="fern"?Nn(n,t,m,f,y*r*.33,p+u*5):p%3?ct(n,m,f,y*r*.11,t[p%2+3]):ye(n,"star",m,f,y*r*.33,p+u,t[4],t[1],.1)}n.restore()}function Dc(n,e,t,i,r,s){ct(n,t,i,r,e[0],2.9),ct(n,t,i,r,e[3],1.55);for(let o=0;o<4;o++){let a=s+o*pt*.5;ct(n,t,i,r*.78,e[4],1.6,a+.16,a+1.41),ye(n,"shard",t+Nt(a)*r,i+et(a)*r,r*.39,a,e[3],e[0],.19)}}function M3(n,e,t,i,r){let s=lt((e.p-.37)/.2);if(!s)return;let o=1-mf(e.p),a=e.target.x+(e.source.x-e.target.x)*o,u=e.target.y+(e.source.y-e.target.y)*o,l=i.x-a,c=i.y-u,h=Pc(l,c)*s;if(n.save(),n.translate(a+l*s,u+c*s),n.rotate(sa(c,l)),n.globalAlpha*=1-lt((e.p-Wt)/.12),e.id==="voltclaw"||e.id==="nightbolt")ca(n,t,h,r*.87*s,e.p,e.id==="nightbolt");else{let d=new Path2D;d.moveTo(-h,0),d.quadraticCurveTo(-h*.38,-r*1.42*s,0,0),Ct(n,d,t[2]+"55",r*.87*s),Ct(n,d,t[0],r*.37*s),Ct(n,d,t[2],r*.22*s),e.id==="umbra"?pf(n,t,0,0,r*.93*s,e.p,!1):e.id==="ashdrift"?Ic(n,t,rr(h,r*5),rr(r*s,h*.22),e.p):ye(n,"star",0,0,r*.81*s,.2,t[3],t[1],.21)}n.restore()}function S3(n,e,t,i,r){if(!(i<1)){n.save(),n.translate(t.x,t.y),n.scale(1,.59),tn(n,0,0,i*1.65,e[2]),ct(n,0,0,i,e[0]+"da"),ct(n,0,0,i,e[3],2);for(let s=0;s<3;s++){let o=s*aa/3+r*8;ye(n,"crescent",Nt(o)*i*.76,et(o)*i*.76,i*.91,o,e[2],e[0],.064),ye(n,"star",Nt(o)*i,et(o)*i,i*.26,o,e[4])}n.restore()}}function m0(n,e,t,i){ye(n,"shield",0,0,t,0,e[0]+"dc",e[0],.2),ye(n,"shield",0,0,t,0,e[1]+"ac",e[3],.11),ye(n,"shield",0,0,t*.78,0,e[0],e[2],.06);for(let r of[-1,1]){n.save(),n.scale(r,1);for(let s=0;s<3;s++)ye(n,"thorn",t*(.92-s*.11),t*(s*.47-.43),t*i*(.66-s*.08),-.15+s*.24,e[2],e[0],.13);n.restore()}Nn(n,e,0,-t*.03,.66*t,-1.19)}function g0(n,e,t,i){ye(n,"crystal",0,0,t,i,e[2],e[0],.15),ye(n,"crystal",0,0,t*.92,i,e[1],e[3],.065),ye(n,"facet",0,0,t,i,e[4]),ye(n,"shard",-t*.13,0,t*.7,i+1.61,e[3])}function ra(n,e,t,i){ye(n,"slash",0,0,t,i,e[2],e[0],.15),ye(n,"slash",0,0,t,i,e[3],e[2],.09),ye(n,"slash",0,0,t*.9,i,e[4])}function T3(n,e,t,i){let r=e.source,s=e.target,o=Fc(e.p),a=r.x<s.x?-1:1;n.save(),n.globalAlpha*=1-lt((e.p-Wt)/.065);for(let u=6;u>=0;u--){let l=o-u*.055;if(l<0)continue;let c=1-l,h=c*c*r.x+2*l*c*(r.x+a*e.size*.25)+l*l*s.x,d=c*c*r.y+2*l*c*(s.y-e.size*.97)+l*l*s.y,p=i*(u===0?.92:.56-.079*u)*lt(o*5);p<.25||(u===0&&tn(n,h,d,i*2,t[2]),e.id==="brook"?Ui(n,t,h,d,p*.79):Nn(n,t,h,d,p,a*pt*(l-.42)))}n.restore()}function h0(n,e,t,i,r){n.save(),n.globalAlpha*=lt((r-.16)/.22)*(1-lt((r-.55)/.29));for(let s=0;s<9;s++){let o=(Zt(s)+r*2.6)%1,a=t.x+((s-4)*.74+.4-o)*i,u=t.y+(o-.88)*i*5.3,l=i*(.29+.15*Zt(s+4))*et(o*pt);ye(n,"drop",a,u,l,1.78,e[2],e[0],.16),ye(n,"drop",a,u,l*.53,1.78,e[4])}n.restore()}function A3(n,e,t,i,r){let{id:s,p:o}=e;if(s==="nightveil"&&o<.42)return;let a=s==="nightveil"?lt((o-.42)/.15):mf(o),u=i*a,l=rr(u,r*10)*(1-lt((o-Wt)/.08));if(!(l<.5)){if(r=rr(l*.31,r),n.save(),n.translate(u,0),n.globalAlpha*=1-lt((o-Wt)/.08),tn(n,-r,0,2*r,t[3]),s==="voltclaw"||s==="nightbolt"){for(let c of[-1,1])n.save(),n.translate(0,c*r*.69*et(a*pt)),ca(n,t,l,r*.74,o+.73*c,s==="nightbolt"),n.restore();s==="nightbolt"?ra(n,t,1.38*r,.52):ye(n,"spark",0,0,r*1.1,.68,t[3],t[0],.24)}else if(s==="cinderwing"||s==="nightveil"){let c=et(pt*a);for(let h of[-1,1]){let d=h*r*(1.65*c+.34),p=new Path2D;p.moveTo(-l,0),p.quadraticCurveTo(-l*.52,-d,d*.38,d),Ct(n,p,t[0],r*.43),Ct(n,p,t[2],r*.29),Ct(n,p,t[3],r*.09),ye(n,"crescent",0,d,1.23*r,-h*.29,t[2],t[0],.12),ye(n,"crescent",0,d,r,-h*.29,t[4])}}else if(s==="ashdrift"){Ic(n,t,l,r,o);for(let c=0;c<5;c++)Ui(n,t,-l*Zt(c),r*(c%2?-1:1)*et(c+o*6),r*.21)}else if(s==="ember"||s==="duskfire"){p0(n,t,l,r*.85,o,s==="duskfire");for(let c=0;c<7;c++){let h=Zt(c),d=h*o*6+c*2.4,p=r*et(h*pt)*1.43;ye(n,"blaze",-h*l,p*Nt(d),r*(.24+.22*h),.1*et(d),t[s==="ember"?3:1],t[s==="ember"?1:0],.26)}s==="duskfire"&&ct(n,-.79*r,0,r*.53,t[0])}else{for(let c of[-1,1]){let h=c*r*(1.36+.82*et(13*o)),d=new Path2D;d.moveTo(-l,0),d.bezierCurveTo(-l*.73,h*2,-l*.27,-h*2,0,0),Ct(n,d,t[0]+"b0",.52*r),Ct(n,d,t[2],.36*r),Ct(n,d,t[3],.13*r),ye(n,"star",-l*.72,c*r*1.22,r*.32,o,t[4])}if(s==="brook"){for(let c=0;c<8;c++)Ui(n,t,-Zt(c)*l,r*(c%2?-1:1)*(.62+.82*et(o*13+c)),r*(.15+.16*Zt(c+3)));Ui(n,t,-r*.52,0,r*.79)}else s==="fern"?(Nn(n,t,-l*.39,r*.63,r*.92,-.87),Nn(n,t,-l*.67,-r*.63,r*.92,.78),m0(n,t,r*.73,1)):s==="wraith"?g0(n,t,r,1.57):(ye(n,"shard",0,0,r*1.28,0,t[2],t[0],.28),ye(n,"shard",0,0,r*.84,0,t[4]))}n.restore()}}function f0(n,e,t,i,r,s,o){if(s<=0||s>=1)return;n.save(),n.translate(e.x,e.y);let a=t.x-e.x,u=t.y-e.y,l=lt(s);n.rotate(sa(u,a));let c=Pc(a,u),h=c*l,d=(o?-1:1)*et(l*pt)*rr(c*.21,r*5);n.globalAlpha*=1-lt((s-.78)/.22);let p=new Path2D;p.moveTo(0,0),p.quadraticCurveTo(h*.57,d*1.6,h,d),Ct(n,p,i[0]+"bf",.54*r),Ct(n,p,i[2],.39*r),Ct(n,p,i[3],.12*r),tn(n,h,d,r*1.78,i[2]),o?(ye(n,"thorn",h,d,1.48*r,.58,i[3],i[0],.16),Nn(n,i,h-r*.77,d,r*.73,-.4)):(ye(n,"shard",h,d,r*1.46,0,i[3],i[0],.22),ye(n,"shard",h,d,r*.79,0,i[4])),n.restore()}function E3(n,e,t,i,r){let{id:s,reduced:o}=e,a=o?.25:r,u=lt(a*3.6);if(i*=o?.72:.88+u*.45,tn(n,0,0,i*1.7,t[2]),s==="brook"){for(let l=0;l<9;l++){let c=(Zt(l)+a*1.4)%1,h=(l-4)*i*.37,d=i*(c*2.17-1.26);ye(n,"drop",h,d,i*.28*et(c*pt),1.67,t[3],t[0])}ye(n,"cross",0,-i*a*.36,i*.85,.04,t[2],t[0],.18),ye(n,"cross",0,-i*a*.36,i*.63,.04,t[4])}else if(s==="fern")m0(n,t,i,u);else if(s==="ember"||s==="duskfire"){let l=s==="duskfire",c=e.kindled?1.24:1,h=e.kindled?7:5;for(let d=0;d<h;d++){let p=d/(h-1)-.5,g=(.8+Nt(p*pt)*.55)*c,y=p*i*(l?3-2*u:1.74+u),m=i*(.82-u*g*.61+et(d+a*6)*.14),f=-pt*.5+p*.41*(l?-1:1);ye(n,"blaze",y,m,g*i*.75,f,t[l?0:2],t[l?2:0],.11),ye(n,"blaze",y,m+.1*i,g*i*.51,f,t[l?2:3]),ye(n,"blaze",y,m+.18*i,g*i*.27,f,t[l?3:4])}l&&kc(n,t,i*(.47+.4*u),a*3)}else if(s==="voltclaw"){for(let l=0;l<4;l++)n.save(),n.rotate(l*pt*.5+.43*a),n.translate(i*.96,i*.96),ca(n,t,i*1.92,i*.26,a*.48+l,!1),n.restore();ye(n,"spark",0,0,i*.83,0,t[2],t[0],.22),ye(n,"spark",0,0,i*.65,0,t[4])}else if(s==="ashdrift"){for(let l=0;l<6;l++){let c=l*2.4+a*.66,h=i*(.44+.16*Zt(l)),d=Nt(c)*i*.9,p=et(c)*i*.53-a*i*.55;Ui(n,t,d,p,h),ye(n,"star",d+h*.46,p-h*.66,h*.45,c,t[3])}ye(n,"drop",0,-i*.12,i*.74,pt*.5,t[3],t[0],.14),ye(n,"drop",0,-i*.1,i*.41,pt*.5,t[4])}else if(s==="wraith")for(let l of[-1,1,0])n.save(),n.translate(i*l*.58,i*.12*l*l),n.rotate(l*.57),g0(n,t,i*(l?.81:1.08),0),n.restore();else if(s==="umbra"){for(let l=0;l<3;l++){let c=l*aa/3+a*3;ye(n,"crescent",i*.45*Nt(c),i*.45*et(c),i*.95,c+.61,t[2],t[0],.17),ye(n,"crescent",i*.46*Nt(c),i*.46*et(c),i*.79,c+.61,t[3])}ye(n,"shard",0,0,i*.82,pt*.5,t[3],t[0],.11)}else if(s==="nightveil")for(let l=0;l<3;l++)ra(n,t,i*1.05,l*pt*.33+a);else ra(n,t,i*1.42,-.11),ra(n,t,i*1.42,1.46),s==="nightbolt"?ye(n,"spark",0,0,i*.94,0,t[3],t[0],.15):ye(n,"blaze",0,0,i*.63,-1.51,t[3],t[1],.13)}function d0(n,e,t,i,r,s=!1){let{move:o,id:a,p:u,reduced:l}=e,c=o==="ultimate"&&!s,h=la((u-Wt)/(1-Wt)),d=1-(1-h)**3;if(n.save(),n.translate(i.x,i.y),n.globalAlpha*=1-lt((h-.31)/.69),e.dodged&&!s){if(!l)for(let m of[-1,1])ye(n,"crescent",m*r*(.64+d),0,r*.9,m<0?pt:0,t[3],t[1]);n.restore();return}if(o==="signature"){if(E3(n,e,t,r,h),!l){let m=r*(1-lt(h*4.3));m>.5&&kc(n,t,m*.83,.34);for(let f=0;f<(s?4:8);f++){let T=f*2.4,_=r*(1-.83*h)*(.13+.13*Zt(f+4)),v=r*(.37+d*(1.47+Zt(f)*.74));ye(n,f%2?"shard":"star",Nt(T)*v,et(T)*v,_,T,t[3],t[1],.18)}}n.restore();return}if(l){o==="mark"?(Dc(n,t,0,0,r*.76,0),ff(n,t,oa[e.element||""]||a,0,0,r*.49)):c?(df(n,a,t,r*.59,.14),ye(n,"star",0,0,r*.18,0,t[4])):o==="attack"?ye(n,"slash",0,0,r*.81,-.21,t[3],t[0],.18):ye(n,"star",0,0,r*.37,.24,t[3],t[0],.14),n.restore();return}let p=r*(.47+.7*d);if(c&&(n.save(),n.translate(0,r*d*.42),df(n,a,t,p*.86*(1-.25*lt((h-.43)/.46)),h),n.restore()),!c&&o!=="attack"&&o!=="mark"&&g3(n,e,t,r,h),o==="mark")ct(n,0,0,r*(.69+d*.42),t[0]+"ab"),Dc(n,t,0,0,r*(.69+d*.42),h*.78),ff(n,t,oa[e.element||""]||a,0,0,r*.78);else if(o==="attack")for(let m=-1;m<=1;m++)ra(n,t,r*(m?.97:1.34),-.07+m*.26);else if(c&&a==="umbra")ct(n,0,0,p*1.48,t[3],1.7*(1-h));else for(let m of[.05,pt+.05])ct(n,0,0,p*1.31,t[0]+"88",2.45*(1-h),m+h,m+h+1.93),ct(n,0,0,p*1.31,t[3],1.65*(1-h),m+h,m+h+1.93);for(let m=0;m<(s?4:c?14:8);m++){let f=m*2.39996,T=r*(.38+d*(1.27+Zt(m*4)*.91)),_=r*(1-.87*h)*(.09+.089*Zt(m)),v=Nt(f)*T,x=et(f)*T+h*h*r*.61;m%3===1?ye(n,"star",v,x,_,f+h,t[4],t[1],.15):a==="fern"?Nn(n,t,v,x,_*1.12,f+h*3):a==="brook"?Ui(n,t,v,x,_*.66):a==="ashdrift"?ct(n,v,x,_*.81,t[2],_*.32):ye(n,"shard",v,x,_*1.46,f,t[3],t[1],.17)}let g=r*(1-lt(h*2.41)),y=c&&a==="umbra"?.36:o==="mark"||o==="attack"?.46:.77;g>.5&&kc(n,t,g*y,-.31),n.restore()}function v0(n,e){let{id:t,p:i,source:r,target:s,size:o,move:a,reduced:u,others:l}=e;if(!(i>0&&i<1&&o>0))return;let c=s.x-r.x,h=s.y-r.y,d=a==="signature",p=a==="ultimate",g=oa[e.element||""],y=d&&w3[t]||a==="mark"&&cs[g]||a==="skill"&&t==="cinderwing"&&cs.ashdrift||cs[t]||cs.ember,m=us(11,rr(o*.104,21))*(p?1.32:a==="skill"||d?1:a==="mark"?.8:.67);if(n.save(),n.lineJoin=n.lineCap="round",!u){if(d&&t==="nightveil"&&e.home){let f=lt((i-.12)/.14)*(1-lt((i-.33)/.17))+lt((i-.67)/.12)*(1-lt((i-.81)/.19));S3(n,y,e.home,m*2.55*f,i)}if(i<.31){let f=lt(i/.13)*(1-lt((i-.14)/.17));n.save(),n.translate(r.x,r.y),n.globalAlpha*=f,p&&v3(n,y,m,i),kc(n,y,m*.68*f,.25),n.restore()}if(d&&t==="brook"){h0(n,y,s,m,i);for(let f of l)h0(n,y,f,m*.85,i)}else if(i>.37&&i<Wt+.12)for(let f of l)M3(n,e,y,f,m*.68);if(i>.12&&i<Wt+.095&&(d&&e.self?T3(n,e,y,m):(n.save(),n.translate(r.x,r.y),n.rotate(sa(h,c)),e.dodged&&(n.globalAlpha*=1-lt((i-.34)/.23)),d?A3(n,e,y,Pc(c,h),m):_3(n,e,y,Pc(c,h),m),n.restore())),e.caster&&d&&t==="umbra"&&i>=Wt)for(let f of e.dodged?l:[s,...l])f0(n,f,e.caster,y,m*.83,(i-Wt)/.4,!1);if(e.caster&&e.reflections?.length)for(let f of e.reflections)f0(n,f,e.caster,cs.fern,m*.98,(i-Wt)/.19,!0)}if(i>=Wt){d0(n,e,y,s,m*1.47);for(let f of l)d0(n,e,y,f,m*.94,!0);if(e.critical&&!e.dodged&&x3(n,e,m*(p?1.73:1.49)),e.shattered?.length&&!u){let f=la((i-Wt)/.32);for(let T of e.shattered)for(let _=0;_<6;_++){let v=_*aa/6+.38,x=m*(.6+(1-(1-f)**3)*2);ye(n,"shard",T.x+x*Nt(v),T.y+x*et(v)+f*f*m,m*.81*(1-f),v+f*2,"#adffff","#3255b2",.16)}}if(e.caster&&e.reflections?.length){n.save(),n.translate(e.caster.x,e.caster.y),n.globalAlpha*=1-lt((i-.76)/.19);for(let f of[-1,1])ye(n,"thorn",-f*m*.35,m*.62,m*1.44,f<0?-1.58:0,cs.fern[3],cs.fern[0],.16);n.restore()}}n.restore()}var pt,et,Nt,rr,us,Pc,sa,aa,Wt,la,lt,Zt,cs,h3,hf,Fc,oa,b3,df,w3,y0=We(()=>{c0();({PI:pt,sin:et,cos:Nt,min:rr,max:us,hypot:Pc,atan2:sa}=Math),aa=pt*2,Wt=.57,la=n=>rr(1,us(0,n)),lt=n=>(n=la(n),n*n*(3-2*n)),Zt=n=>(n+1)*.61803399%1,cs={ember:["#922340","#eb3419","#ff8c11","#ffe052","#fffbe1"],brook:["#153d9b","#067be3","#06d2f5","#83fff5","#f5fffe"],fern:["#114b45","#008143","#6dcd18","#cfff52","#ffffc8"],voltclaw:["#4c2868","#ce640f","#ffbc08","#ffef51","#fffdea"],ashdrift:["#463a60","#7a7092","#bbb0ce","#ffdac3","#fff4e7"],cinderwing:["#432546","#9b2536","#ff551f","#ffac3f","#ffefab"],duskfire:["#391433","#670849","#f42341","#ff773a","#ffdb89"],nightveil:["#162450","#2858aa","#2dcafa","#8fffff","#efffff"],wraith:["#221746","#6535b6","#bb92fa","#71fff0","#ebffff"],nightbolt:["#1e163e","#5330b1","#b559fc","#ffe353","#ffffca"],umbra:["#170b37","#571370","#c933a9","#ffd366","#fff7bf"]};h3={star:"M-1 0Q-.12 -.07 0 -1.45Q.11 -.12 1 0Q.12 .07 0 1.45Q-.11 .12 -1 0",drop:"M-1 0Q.7 -1.05 .95 0Q.69 1.05 -1 0",leaf:"M-1 0Q-.38 -1.1 1 0Q-.35 1.1 -1 0",vein:"M-1 0Q-.39 -.92 1 0Q.03 -.18 -1 0",slash:"M-1 -.85Q.32 -.15 .83 1Q.16 .21 -1 -.85",shield:"M0 -1.1 Q.45 -.75 .91 -.78 Q.98 .51 0 1.12 Q-.98 .51 -.91 -.78 Q-.45 -.75 0 -1.1",cross:"M-.32 -.89H.32V-.32H.89V.32H.32V.89H-.32V.32H-.89V-.32H-.32Z",spark:"M.46 -1.19L-.88 .24H-.21L-.48 1.14L.83 -.32H.17Z",crystal:"M0 -1.27L.51 -.39L.36 .54L0 .92L-.36 .54L-.51 -.39Z",facet:"M0 -1.27L.51 -.39L0 -.18L-.51 -.39Z",shard:"M-1 0L.28 -.34 1 0 .25 .32Z",blaze:"M.5 -.7Q-.32 -.94 -1 -.12Q-.75 -.22 -.52 -.14Q-.85 0 -.93 .36Q-.38 .12 0 .37Q.4 .62 1 .25Q.54 .35 .39 -.01Q.62 -.03 .82 -.32Q.56 -.18 .22 -.38Q.16 -.51 .5 -.7",crescent:"M-.18 -1C.92 -.72 .92 .72 -.18 1C.23 .68 .23 -.68 -.18 -1",crown:"M-.55 -.76L-.75 -1.38L-.27 -1.1L0 -1.73L.27 -1.1L.75 -1.38L.55 -.76Q0 -.97 -.55 -.76Z",feather:"M0 0C.44 -.22 .80 -.8 1 -.99Q.95 -.41 .60 -.19Q.75 -.24 .82 -.24Q.54 .18 0 0Z",thorn:"M0 0Q.8 -.26 .98 -.84Q.91 .28 0 0"},hf={};Fc=n=>la((n-.12)/(Wt-.12));oa={Fire:"ember",Water:"brook",Nature:"fern",Electric:"voltclaw",Smoke:"ashdrift",Dark:"nightveil"};b3={stamp:ye,halo:tn,circle:ct,leaf:Nn,bubble:Ui,eclipse:pf,bolt:ca,seed:Zt,ease:lt},{crest:df}=l0(b3);w3={brook:["#064e69","#048482","#1de8ba","#9affee","#f9ffff"],ashdrift:["#302352","#66428b","#9b5dc4","#c1fa83","#f5ffbf"],wraith:["#292664","#3255b2","#58cdff","#adffff","#ffffff"]}});function x0(n,e,t,i){let r=n.find(p=>p.delta<0&&!p.upkeep),s=p=>n.some(g=>g.label===p),o=i&&(s("Ward")||s("Veil")),a=i&&s("Dodge"),u=!!r&&r.label==="Reflect",l=!!r?.critical,c=r?Bn(1,-r.delta/e):0,h=r?(.26+Math.sqrt(c)*.96)*(t?1:.7)*(o?.6:l?1.25:1):0,d=!i&&(s("Thorns")||s("Ward")||s("Veil")||n.some(p=>p.delta>0));return{events:n,hit:r,guard:o,dodge:a,reflect:u,critical:l,force:h,help:d}}function b0(n,e,t,i,r,s,o,a,u,l,c,h,d,p,g){let y=u==="attack",m=u==="ultimate",f=u==="mark",T=e.x-n.x,_=e.y-e.w*.39-(n.y-n.w*.39),v=yn(1,L3(T,_)),x=n.w,w=s&&!h,S=w?c<.17?c*.235/.17:c<.48?.235+(c-.17)*.39/.31:.625+(c-.48)*.375/.52:r,E=w?Un(c,0,.135,.31):0,b=w?Un(c,.135,y?.5:.38,.885):0,M=w?Un(c,.67,.84,.99):0,A=w&&t==="nightveil"&&u==="signature",C=A?Un(c,.15,.32,.48)+Un(c,.65,.8,.98):0,P=A?Er((c-.3)/.05)*(1-Er((c-.78)/.05)):0,k=y?.44:m?.14:l?.07:f?.1:.25,O=b*(m?.156:l?.1:y?.055:f?.028:.07),B=b*Bn(x*k,v*(y?.235:.16))-Bn(v*.08,x*.05)*(E+M*.34)+P*v*.235,F=a.reflect?.71:.57,W=h?0:a.force*Un(c,F,F+.085,.93),G=W-(h?0:.16*a.force*Un(c,.765,.895,1)),U=h||!a.dodge?0:Un(c,.36,.565,.88),re=h||!a.guard?0:Un(c,.32,.53,.78),me=h||!a.help?0:Un(c,.52,.71,.96),J=o&&!h?Er((c-.73)/.255):0,ne=.113*G+.07*J,q=x*(1-J*.99)*(1-C*.999),V=n.x+T/v*(B-ne*x)-i*x*(U*.13+.023*G),H=n.y+_/v*(B-ne*x),he=(O-.027*E-.021*M+.079*W+.135*U-.024*re+.043*me+.14*J+.4*C)*x,pe=Math.atan2(_,Math.abs(T)+1)*.15*b-.073*E+.05*M-.164*G+.058*re+.09*U-.065*me+.68*J,qe=i*pe,N=9*E-12*b+18*U+8*W+5*re+11*J,Le=q*((w?.51:.475)+yn(0,-pe)*.57),Ee=q*(.43+yn(0,pe-.08)*.45),De=i===1?Le:Ee,Te=i===1?Ee:Le,$e=q*((t==="umbra"?.8:.75)+Math.abs(pe)*.3),xe=Oi(V,De+2,g-Te-2),ze=Oi(H-he,d+$e,p-q*.16);return{gone:J,hidden:C,lift:n.y-ze,move:{id:t,x:xe,y:ze,w:q,dir:i,pose:w?"strike":"idle",p:S,tilt:qe,yaw:N,left:De,right:Te,height:$e}}}function _0(n,e,t,i,r,s,o,a){let{w:u,h:l,top:c,bottom:h}=n,d=s==="ultimate",p=s==="signature",g=Un(r,.02,.45,.965),y=Un(r,.57,.616,.82),m=d?.086:p?.049:s==="mark"?.019:.03,f=a?0:Bn(1.45,o.force),T=1+g*m+y*f*(o.critical?.049:d?.036:.018),_=u,v=0,x=l,w=0;for(let{move:I,a:B}of e){_=Bn(_,I.x-I.left,B.x-B.w*.425),v=yn(v,I.x+I.right,B.x+B.w*.425),x=Bn(x,I.y-I.height);let F=Math.abs(B.x-u/2)>n.dockWidth/2+17;w=yn(w,I.y+.08*I.w,Bn(h,B.y+.19*B.w+(F?14:33)))}let S=yn(1,Bn(T,(u-4)/yn(1,v-_),(h-c)/yn(1,w-x))),E=Er((r-.21)/.36),b=t.x+(i.x-t.x)*E,M=(t.y-.4*t.w)*(1-E)+(i.y-.4*i.w)*E,A=y*f*(o.critical?3.4:d?2.8:1.65),C=(u/2-b)*(S-1)+C3(92*r)*A,P=(l/2-M)*(S-1)+R3(81*r)*A*.8,k=Oi(C,2-_+(u/2-_)*(S-1),u-2-v+(u/2-v)*(S-1)),O=Oi(P,c-x+(l/2-x)*(S-1),h-w+(l/2-w)*(S-1));return{scale:S,x:k,y:O,vignette:(d?.32:o.critical?.19:0)*g}}function P3(n,e,t){let{events:i,hit:r,critical:s,guard:o,reflect:a}=n,u=i.filter(w=>w.upkeep),l=-u.reduce((w,S)=>w+S.delta,0),c=i.reduce((w,S)=>w+yn(0,S.delta),0),h=i.find(w=>!w.upkeep&&["Thorns","Freeze","Poison","Cleanse","Shatter","Kindle","Detonate","Pierce","Stun","Immune","+1 focus","\u22121 focus"].includes(w.label))?.label,d=i.find(w=>["Dodge","Veil","Ward","Haze","Burn"].includes(w.label))?.label,p=c?"+"+c:r?"\u2212"+Math.abs(r.delta):l?"\u2212"+l:h||d;if(!p)return;let g=a&&c?"\u2212"+Math.abs(r.delta):"",y=r?.factor??1,m=y!==1&&!s?"\xD7"+y:"",f=e?a?"Reflect KO":"KO":a?"Reflect":o?"Guard":l&&!r&&!c?u[0].label:(r||c?h:"")||m,T=l&&(r||c)?"\u2212"+l:"",_=[s?"CRIT":"",f,g||T].filter(Boolean).join(" \xB7 "),v=e||a?Bi.coral:s?Bi.gold:c?Bi.green:y>1?Bi.gold:Bi.ice,x=s?Bi.gold:c?Bi.green:r||l?t?"#fff1ac":"#ffbea3":Bi.ice;return{title:_,value:p,color:v,ink:x,numeric:!!(r||l||c)}}function M0(n,e,t,i,r,s,o){if(t<.57)return;let{scale:a,x:u,y:l}=o,{top:c,w:h,h:d,bottom:p}=s,g=i?.5:(t-.57)/.43,y=(T,_,v)=>_+(T-_-v)/a,{tall:m}=s,f=y(c+3,d/2,l);for(let T of e){let{a:_,reaction:v,primary:x,ko:w,move:S}=T;if(!v.events.length)continue;let E=P3(v,w,T.s!==r);if(!E)continue;let{title:b,value:M,color:A,ink:C,numeric:P}=E,k=_.w<100,O=i?1:1+.11*Un(g,0,.145,.44),I=Oi(_.w*(x?.22:.18),k?16:20,x?34:28)*(P?1:.77)*(v.critical?1.12:1),B=Oi(I*.46,10,14),F=Bn(yn(60,_.w*.87),h*.3);n.save(),n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",n.font="900 "+B+"px system-ui,sans-serif";let W=b?Bn(F,n.measureText(b).width+12):0,G=b?B+6:0,U="900 "+I+"px system-ui,sans-serif";n.font=U;let re=yn(W,Bn(F,n.measureText(M).width))*.5*O+3,me=y(3,h/2,u)+re,J=y(h-3,h/2,u)-re,ne=.14*Er(g/.87),{reserve:q}=T,V=m&&q&&T.s===1,H=!m&&q&&p-c<430,he=V?_.y+_.w*(.34-ne)+41+G+I*.45:_.y-_.w*((H?.46:.97)+ne),K=Bn(y(p-8,d/2,l)-I/2,yn(he,f+(G+I*.54)*O)),pe=Oi((K-he)/yn(1,_.w*.29),0,1),qe=H?Math.sign(h/2-_.x)*.585:!m&&!q?S.dir*.055:V?0:-S.dir*(.035+pe*.16),N=Oi(_.x+qe*_.w,me,J);if(n.translate(N,K),n.scale(O,O),n.globalAlpha=1-Er((g-.78)/.22),n.lineWidth=yn(3.5,I*.16),n.strokeStyle=Bi.navy,n.strokeText(M,0,0,F),n.fillStyle=C,n.fillText(M,0,0,F),b){let Le=-I*.56-G/2;n.lineWidth=1.25,n.strokeStyle=A,n.fillStyle=Bi.navy,n.beginPath(),n.roundRect(-W/2,Le-G/2,W,G,6),n.fill(),n.stroke(),n.font="900 "+B+"px system-ui,sans-serif",n.fillStyle=A,n.fillText(b,0,Le,W-8)}n.restore()}}var yn,Bn,C3,R3,L3,Oi,Er,Un,Bi,w0=We(()=>{({max:yn,min:Bn,sin:C3,cos:R3,hypot:L3}=Math),Oi=(n,e,t)=>yn(e,Bn(t,n)),Er=n=>Oi(n,0,1)**2*(3-2*Oi(n,0,1)),Un=(n,e,t,i)=>Er((n-e)/(t-e))*(1-Er((n-t)/(i-t)));Bi={gold:"#ffda63",green:"#98ffc1",ice:"#b8f6ff",coral:"#ffa483",navy:"#0b2442"}});function S0(){let n=[],e=2;return{reset(){n.length=0,e=2},add(t){return!Number.isFinite(t)||t<=0?!1:e>0?(e--,!1):(n.push(t),n.length>16&&n.shift(),n.length>=6&&n.slice(-6).every(i=>i>=500)?!0:n.length===16&&n.filter(i=>i>=160).length>=12&&n.reduce((i,r)=>i+r,0)>=2500)}}}var T0=We(()=>{});function Uc(n,e){return D3.has(n)?n:C0[e]||"ember"}function F3(n,e,t,i,r){if(r<.57||r>=1)return;let s=(r-.57)/.43;n.save(),n.translate(t.x,t.y),n.globalAlpha=1-s*s,n.lineWidth=1.8,n.strokeStyle="#13264f",n.fillStyle={Ice:"#afffff",Earth:"#ffbd60",Storm:"#cebbff",Light:"#fff594"}[e];let o=e==="Light"?12:e==="Ice"?6:8;for(let a=0;a<o;a++){n.rotate(2*Nc/o),n.save(),n.translate(0,-i*(.53+.72*s)),n.rotate(e==="Storm"?.98:e==="Earth"?a*2+s:0),n.scale(i*(1-.54*s),i*(1-.54*s)),n.beginPath(),n.moveTo(0,e==="Light"&&a%2===0?-.68:-.39);let u=e==="Earth"?.21:.086;n.lineTo(u,0),n.lineTo(0,.19),n.lineTo(-u,0),n.closePath(),n.lineWidth=.04,n.stroke(),n.fill(),n.restore()}n.restore()}function N3(n,e,t,i,r,s){let o=e.w*.46;n.save(),n.translate(e.x,e.y),n.scale(o,o*.34),n.globalAlpha=1-s;let a=n.createRadialGradient(0,0,.04,0,0,1.2);if(a.addColorStop(0,"#10224fea"),a.addColorStop(.68,"#10214d70"),a.addColorStop(1,"#09194500"),n.fillStyle=a,n.fillRect(-1.2,-1.2,2.4,2.4),n.beginPath(),n.arc(0,0,.99,0,2*Nc),n.strokeStyle="#1625459c",n.lineWidth=4/o,n.stroke(),n.lineWidth=2/o,n.strokeStyle=t||(i?"#ffd575":"#e6fffa94"),n.stroke(),t||i){n.fillStyle=n.strokeStyle+"39",n.fill(),i&&(n.beginPath(),n.arc(0,0,1.11,0,Nc*2),n.strokeStyle="#ffd278",n.stroke()),n.fillStyle="#fff1ae";for(let u=0;u<(i?12:4);u++)n.rotate(Nc/(i?6:2)),n.beginPath(),n.moveTo(-.06,.99),n.lineTo(0,.88),n.lineTo(.06,.99),n.lineTo(0,1.11),n.fill()}n.scale(.75,.55),n.globalAlpha*=E0(.2,1-2*r/o),n.fillStyle=a,n.fillRect(-1.2,-1.2,2.4,2.4),n.restore()}function U3(n,e,t){let i=n.getContext("2d"),r=new Map,s=af(420,420);for(let a of new Set(e)){let u=new Image;r.set(a,u),u.onload=t,u.src="../lab/bloodline/"+a+".webp"}function o(a,u,l,c){return(n.width!==Math.round(a*l)||n.height!==Math.round(u*l))&&(n.width=Math.round(a*l),n.height=Math.round(u*l)),i.resetTransform(),i.clearRect(0,0,n.width,n.height),c.map(({id:h,x:d,y:p,w:g,dir:y,tilt:m,highlight:f})=>{let T=r.get(h),_=I3(m)*g,v=k3(m)*g,x=Ie[h].tier,S=420*(.5+(2.5+(x===4?.6:x>=2?.23:0)*.48)/6.98);if(T.complete&&T.naturalWidth){if(i.setTransform(y*_*l/420,y*v*l/420,-v*l/420,_*l/420,d*l,p*l),f){let E=s.get(T,h,0,0,f,g/420);i.drawImage(E.image,-210-E.pad,-S-E.pad)}i.drawImage(T,-210,-S,420,420)}return{x:d+y*_*.35+v*.45,y:p+y*v*.35-_*.45}})}return{render:o,dispose(){s.clear(),r.forEach(a=>a.onload=null),r.clear()}}}function R0(n,e,t,i){let r=n.querySelector(".abArea"),s=r.querySelector(".abFloor"),o=r.querySelector(".abFx"),a=s.getContext("2d"),u=o.getContext("2d"),l=S0(),c=document.createElement("canvas"),h,d=0,p=0,g=1,y=!1,m=!1;function f(){if(c.removeEventListener("webglcontextlost",T),h?.dispose(),n.dataset.render==="live"){let x=c.getContext("webgl2");x&&!x.isContextLost()&&x.getExtension("WEBGL_lose_context")?.loseContext()}c.remove()}function T(){m||n.dataset.render==="sprites"||(f(),n.dataset.render="sprites",c=document.createElement("canvas"),h=U3(c,e,i),o.before(c),i())}if(t)T();else try{h=s0(c),c.addEventListener("webglcontextlost",T),n.dataset.render="live",o.before(c)}catch{T()}function _(x,w,S){d=x,p=w,y=S,g=A0(window.devicePixelRatio||1,2,Math.sqrt(14e5/E0(1,d*p)));for(let E of[o,s])E.width=Math.round(d*g),E.height=Math.round(p*g),E.getContext("2d").setTransform(g,0,0,g,0,0);l.reset()}function v(x,w,S,E,b,M){if(!d||!p||m)return;n.dataset.render==="live"&&l.add(M*1e3)&&T();let A=b?.beat,C=t?b&&b.p>=.57?.66:0:b?.p??0,P=A?.side,k=A?.targetSide,O=!!A&&P===k,I=[],B={w:d,h:p,top:0,bottom:p,dockWidth:d,tall:y};a.clearRect(0,0,d,p),u.clearRect(0,0,d,p);for(let K=0;K<2;K++)for(let pe=0;pe<3;pe++){let qe=x.teams[K][pe];if(!qe.hp)continue;let N=w[K][pe],Le=K===P&&pe===A.actor,Ee=K===k&&pe===A.target,De=A?.events.filter(de=>de.side===K&&de.index===pe)??[],Te=x0(De,qe.max,Ee,K!==P),$e=!!A&&!A.after.teams[K][pe].hp,xe=w[1-K].reduce((de,ce)=>ce.w>de.w?ce:de),ze=!t&&Le&&!Ee?w[k][A.target]:!t&&Ee&&!O?w[P][A.actor]:xe,vt=ze.x>N.x+10?1:ze.x<N.x-10||K?-1:1,mt=t?0:(E/3+.19*pe+.32*K)%1,D=b0(N,ze,qe.id,vt,mt,Le,$e,Te,A?.move,O,C,t,0,p,d),R=D.gone>.38||D.hidden>.62?null:S[K][pe],j={...D.move,highlight:R},se=w[K].some(de=>de.w>N.w);I.push({a:N,s:K,i:pe,acting:Le,primary:Ee,move:j,reaction:Te,ko:$e,reserve:se}),N3(a,N,R,qe.boss>0,D.lift,D.gone)}I.sort((K,pe)=>Number(K.acting)-Number(pe.acting)||K.a.y-pe.a.y);let F=I.findIndex(K=>K.acting),W=I.findIndex(K=>K.primary),G=I[W],U=I[F],re=!t&&U&&G?_0(B,I,U.a,G.a,C,A.move,G.reaction,O):{scale:1,x:0,y:0};r.style.transform=!t&&A?"translate("+re.x+"px,"+re.y+"px) scale("+re.scale+")":"";let me;try{me=h.render(d,p,g,I.map(K=>K.move))}catch(K){if(n.dataset.render==="live"){T();return}throw K}if(!G||!U)return;let J=({x:K,y:pe,w:qe})=>({x:K,y:pe-qe*.4}),ne=[],q=[],V=[];for(let K of I){let pe=J(K.move);K.s===k&&!K.primary&&K.reaction.events.some(qe=>!qe.upkeep&&qe.label!=="Reflect")&&ne.push(pe),K.reaction.events.some(qe=>qe.label==="Shatter")&&V.push(pe),K.s!==P&&K.reaction.hit&&x.teams[K.s][K.i].thorns&&U.reaction.reflect&&q.push(pe)}let H=Uc(U.move.id,A.element),he=J(G.reaction.dodge?G.a:G.move);v0(u,{id:H,move:A.move,p:C,source:me[F],target:he,others:ne,critical:A.critical,element:A.element,reduced:t,caster:J(U.move),home:J(U.a),self:W===F,kindled:A.events.some(K=>K.label==="Kindle"||K.label==="Detonate"),dodged:G.reaction.dodge,reflections:q,shattered:V,size:G.a.w}),!G.reaction.dodge&&A.move!=="attack"&&["Ice","Light","Earth","Storm"].includes(A.element)&&F3(u,A.element,he,A0(46,G.a.w*.26),C),M0(u,I,C,t,P,B,re)}return{draw:v,resize:_,dispose(){m=!0,f()}}}var A0,E0,k3,I3,Nc,C0,D3,L0=We(()=>{o0();lf();y0();w0();T0();_i();({min:A0,max:E0,sin:k3,cos:I3,PI:Nc}=Math),C0={Fire:"ember",Water:"brook",Nature:"fern",Smoke:"ashdrift",Electric:"voltclaw",Dark:"nightveil",Ice:"wraith",Light:"voltclaw",Earth:"fern",Storm:"nightbolt"},D3=new Set([...Object.values(C0),"umbra","cinderwing","duskfire"])});function O3(n){let e=[],t=[],i=(r,s=r)=>{t.push(r),e.push(s)};if(n.spread){let r=n.spread.mode==="all",s=Math.round(100*n.spread.scale)+"%";i((r?"Splash ":"Chain ")+s,"Hit "+(r?"both other foes":"the weakest other foe")+" for "+s+" ATK")}return n.ignite&&i("Burn "+n.ignite+" \xD7 2","Burn each target for "+n.ignite+" HP twice"),n.poison&&i("Poison "+n.poison+" \xD7 3","Poison for "+n.poison+" HP three times"),n.freeze&&i("Freeze +40%","Freeze for +40% on the next hit"),n.haze&&i("Halve the next attack"),n.interrupt&&i("Stun caster or drain 1 focus","Stun the announced caster or drain 1 focus"),n.evade&&i("Dodge the next hit"),n.pierce&&i("Pierce","Break Ward, Veil and Thorns"),n.harvest&&i("KO +1 team focus","On knockout, give the team 1 focus"),n.kindle&&i("Burning foes +"+n.kindle,"Add "+n.kindle+" base damage against burning foes"),n.detonate&&i("Burst Burn or Poison +"+n.detonate,"Consume Burn and Poison for their remaining damage +"+n.detonate),n.ward&&i("Ward "+n.ward+"% \xB7 Reflect "+n.thorns,"Ward one ally for "+n.ward+"% and reflect "+n.thorns+" HP"),n.teamWard&&i("Team Ward "+n.teamWard+"%","Block "+n.teamWard+"% of the next hit on each ally"),n.teamVeil&&i("Team Veil "+n.teamVeil+"%","Block "+n.teamVeil+"% of the next spell on each ally"),n.leech&&i("Drain "+n.leech,"Drain up to "+n.leech+" HP per hit"),n.heal&&i("Heal "+n.heal+" \xB7 Veil "+n.veil+"%","Heal "+n.heal+" HP and give "+n.veil+"% Veil. Others heal "+n.splashHeal),n.mending&&i("Team heal "+n.mending,"Heal all allies for "+n.mending+" HP"),n.cleanse&&i("Cleanse","Cleanse the team"),{hint:t.join(" \xB7 "),desc:e.join(". ")+"."}}function z3(n){let e=Ie[n],t={passive:e.passive,effect:n==="moth"?"Spells against marked rivals restore 1 focus.":n==="eclipse"?"Cut incoming hits by 45% every third turn.":e.effect};if(wi.includes(n)){let v=_o(n);return Object.freeze({...v,moves:Object.freeze({...v.moves}),...t})}let[i,r,s,o,a,u,l,c]=B3[n],[h,d=h]=e.elements,p=_o("ember").moves,g={attack:Object.freeze({...p.attack,element:h}),mark:Object.freeze({...p.mark,element:h}),skill:gf(e.skill,i,1,h,r),signature:gf(s,o,1,d,{...a,cooldown:2,badge:s}),ultimate:gf(u,l,3,e.elements.at(-1),c)},y=e.traitStat==="HP"?e.traitBonus:0,m=e.traitStat==="Attack"?e.traitBonus:0,f=108/e.power,T=67+Math.round(.57*(e.hp-y)*f)+y,_=16+Math.round(.5*(e.attack-m)*f)+m;return Object.freeze({hp:T,attack:_,moves:Object.freeze(g),...t})}function Yt(n){if(!P0.has(n))throw new RangeError("Unknown adventure species");return P0.get(n)}var Vt,On,hs,Cr,nn,sr,or,zi,oo,ua,ao,Qt,Tn,rt,B3,gf,P0,k0=We(()=>{_i();Fa();Vt=n=>({spread:{mode:"all",scale:n}}),On=n=>({spread:{mode:"weakest",scale:n}}),hs=(n,e=0)=>({ally:!0,ward:n,thorns:e}),Cr=(n,e,t=0)=>({ally:!0,heal:n,splashHeal:e,veil:t,cleanse:!0}),nn=n=>({ignite:n}),sr={freeze:!0},or={haze:!0},zi={pierce:!0},oo={interrupt:!0},ua=n=>({leech:n}),ao=n=>({poison:n}),Qt=n=>({teamWard:n}),Tn=n=>({mending:n}),rt=(...n)=>Object.assign({},...n),B3={sunburst:[1.12,nn(6),"Corona",.82,On(.67),"Solar Storm",1.55,rt(Vt(.44),nn(5))],tempest:[1.06,or,"Static Lock",.6,oo,"Thunderhead",1.58,rt(Vt(.35),or)],brine:[1.08,On(.38),"Salt Wash",0,Cr(31,7,35),"Living Current",1.62,rt(On(.5),Tn(9))],briar:[1.12,Qt(24),"Briar Wall",0,hs(47,31),"Hedge Maze",1.67,rt(Qt(42),ao(7))],kite:[1.13,On(.37),"Slip Cut",1.21,zi,"Sky Lance",2.03,On(.36)],cinder:[1.17,Qt(27),"Molten Plate",0,hs(72,16),"Caldera",1.63,rt(Vt(.49),Qt(32))],opal:[1.04,ua(12),"Prism",.9,sr,"Pearl Tide",1.51,rt(Vt(.39),ua(5))],thicket:[1.11,Qt(20),"Root Snare",.7,oo,"Timberfall",1.9,rt(zi,Qt(26))],aurora:[.96,On(.44),"Polar Arc",.91,sr,"Curtain of Light",1.43,Vt(.49)],star:[1.02,nn(6),"Nova",.91,{detonate:13},"First Sun",1.6,rt(Vt(.41),nn(4))],sunroot:[1.13,nn(4),"Seed Song",0,Cr(20,4,50),"Orchard Blaze",1.63,rt(Tn(9),nn(6))],skytide:[1.11,or,"Riptide",.94,sr,"Cloud Ocean",1.6,rt(Vt(.32),{teamVeil:55})],jade:[1.19,ua(10),"Emerald Spray",.91,ao(7),"Floodplain",1.71,rt(On(.67),ua(12))],puff:[1,Vt(.28),"Bubble Trap",.73,oo,"Mist Bank",1.59,rt(or,{teamVeil:50})],sprig:[1.14,ao(5),"Leaf Dash",1.08,{harvest:!0},"Thorn Volley",1.63,Vt(.41)],flint:[1.26,zi,"Spark Stone",.92,nn(8),"Fault Rupture",1.78,rt(Vt(.37),zi)],ribbon:[1.15,nn(5),"Fire Twist",.84,On(.66),"Cyclone",1.65,rt(On(.62),nn(6))],coral:[1.05,Tn(5),"Reef Hymn",0,Cr(25,9,40),"Resonance",1.49,rt(Tn(8),{teamVeil:32})],acorn:[1.16,Qt(27),"Bark Guard",0,hs(78,12),"Great Oak",1.76,rt(Qt(50),ua(16))],candle:[1.03,nn(6),"Flame Dance",.93,{kindle:20},"Bonfire",1.55,rt(Vt(.42),nn(4))],squall:[1.08,or,"Dust Devil",.65,oo,"Gale Wall",1.62,rt(Vt(.36),Qt(25))],glacier:[1.1,sr,"Ice Wall",0,hs(60,20),"Frozen Lake",1.7,rt(sr,Qt(40))],orchid:[1.1,Tn(5),"Lotus Pool",0,Cr(30,8,35),"Petal Storm",1.53,rt(Vt(.37),Tn(9))],comet:[1.17,zi,"Meteor Tail",.92,nn(7),"Impact Crater",1.86,rt(On(.47),{harvest:!0})],eclipse:[1.13,{teamVeil:42},"Dark Sky",.8,or,"Moonfall",1.64,rt(Vt(.37),zi)],dew:[1.07,Tn(6),"Morning Rain",0,Cr(37,6,32),"Fresh Spring",1.61,rt(Tn(16),{cleanse:!0})],soot:[1.11,nn(6),"Coal Rush",.95,{kindle:19},"Ash Heap",1.64,rt(Vt(.4),nn(5))],thimble:[1.15,Qt(28),"Burr Coat",0,hs(51,27),"Hollow Tree",1.75,rt(or,Qt(40))],glass:[1.17,zi,"Cut Crystal",.96,sr,"Mirror Shards",1.69,rt(zi,On(.52))],nettle:[1.06,ao(6),"Live Thorn",.64,oo,"Briar Bolt",1.62,rt(On(.52),ao(8))],moth:[1.1,or,"Moon Dust",.85,ao(8),"Daybreak",1.57,rt(Vt(.42),{teamVeil:35})],bell:[1.04,Tn(7),"Frost Song",0,Cr(34,9,24),"Glacier Chime",1.57,rt(sr,Tn(13))],hook:[1.16,{harvest:!0},"Sky Hook",.61,oo,"Blazing Talon",1.77,rt(zi,nn(8))],fox:[1.06,or,"False Flame",.84,{evade:!0},"Three Lanterns",1.55,rt(Vt(.32),nn(5))],amber:[1.2,Qt(28),"Resin Coat",0,hs(70,19),"Golden Citadel",1.74,rt(Qt(43),On(.41))],lace:[1.12,Tn(6),"Lunar Web",0,Cr(31,5,51),"Night Blossom",1.58,rt(Tn(14),{teamVeil:40})],rime:[1.08,sr,"Frost Fang",1.08,zi,"Hailstorm",1.69,rt(sr,Vt(.33))],dawn:[1.05,Tn(6),"Sun Hymn",0,Cr(29,8,41),"First Chorus",1.58,rt(Tn(12),Qt(23))],solstice:[1.14,Qt(25),"Ice Halo",0,hs(62,24),"Midnight Sun",1.7,rt(Qt(38),Vt(.36))]};gf=(n,e,t,i,r)=>Object.freeze({name:n,power:e,cost:t,element:i,...r,...O3(r)});P0=new Map(_n.map(n=>[n,z3(n)]))});function G3(n,e){if(n.physical)return 1;let t=Ie[e.id].elements,i=n.element,r=t.some(o=>I0[i]?.includes(o)),s=t.some(o=>o===i||I0[o]?.includes(i));return r===s?1:r?uu:hu}function z0(n,e,t={}){if(!D0(n)||!D0(e))throw new RangeError("Choose three distinct species per team");let i=Number.isFinite(t.difficulty)?F0(t.difficulty,.7,1.25):1,r=Bc(t.boss)?t.boss:0;function s(o,a,u){let l=Yt(o),c=a&&u===0?r:0,h=t.levels?.[o],d=!a&&Number.isInteger(h)?F0(h,1,10):1,p=Math.round(l.hp*(a?i*(1+c*.15):1+(d-1)*.028)),g=Math.round(l.attack*(a?i:1+(d-1)*.022));return{id:o,hp:p,max:p,attack:g,level:d,boss:c,identity:!!xs(o),focus:1,mark:null,markBy:null,burn:0,ticks:0,haze:!1,ward:0,veil:0,dodge:!1,struck:!1,hit:!1,faded:!1,cooldown:0,freeze:!1,poison:0,poisonTicks:0,thorns:0,used:!1,armor:0,barbs:!1}}return{teams:[n.map((o,a)=>s(o,0,a)),e.map((o,a)=>s(o,1,a))],turn:0,winner:null,difficulty:i,boss:r,active:[0,0],arena:0}}function yf(n){let e=yu(n);return n.hp&&n.boss&&e.push({name:"Captain",desc:"Empowered reply every third turn. Stun or knock out to cancel."}),n.hp&&n.armor&&e.push({name:"Hardening",desc:"Block "+n.armor+"% until switching out."}),n.hp&&n.barbs&&e.push({name:"Static Barbs",desc:"Next hit deals 9 extra damage."}),e}function V0(n,e,t,i=0){return!Bc(e)||!fs.includes(t)?null:Yt(n.teams[i][e].id).moves[t].ally?i:1-i}function H0(n,e,t){if(n?.winner!==null||!Bc(e?.actor)||!Bc(e.target)||!fs.includes(e.move))return!1;let i=n.teams[t][e.actor],r=Yt(i.id).moves[e.move],s=r.ally?t:1-t;return!!i.hp&&(e.targetSide===void 0||e.targetSide===s)&&Or(n.teams[s][e.target],r.filter)&&i.focus>=r.cost&&(!r.cooldown||!i.cooldown)}function U0(n){let e=n.teams.map(t=>t.some(i=>i.hp));return!e[0]||!e[1]?e[0]?0:e[1]?1:2:null}function lo(n){if(!n||n.winner!==null)return null;let[e,t]=n.teams,i=n.turn,r=$t(t),s=$t(e);if(!r.length||!s.length)return null;let o=!!(n.boss&&t[0].hp&&i%3===2),a=n.difficulty>=1.1,u=n.difficulty<.86,l=o?0:r[(a?Math.floor(i/2):i)%r.length],c=t[l],h=Yt(c.id).moves,d=u?s[(i+1)%s.length]:s[Math.floor(i/2)%s.length];a&&(d=s.sort((y,m)=>+!!e[m].mark-+!!e[y].mark||e[y].hp-e[m].hp)[0]);let p=c.focus===3?"ultimate":o?c.focus?"skill":"attack":!u&&!e[d].mark&&c.focus===1?"mark":c.focus?"skill":"attack";!o&&!u&&c.focus&&!c.cooldown&&p!=="ultimate"&&i%4===1&&(h.signature.ally?Rr(t[fa(t)])>=24&&(p="signature",d=fa(t)):p="signature");let g=h[p];return{actor:l,target:d,move:p,targetSide:g.ally?1:0,element:g.element,name:g.name,desc:g.desc,charged:o}}function B0(n,e,t,i=null){let{actor:r,target:s,move:o}=t,a=!!(e&&n.teams[e][r].boss&&n.turn%3===2),u=Yt(n.teams[e][r].id).moves[o];if(!a&&!u.interrupt&&(u.ally&&n.teams[e].every(J=>wi.includes(J.id))||n.teams.every(J=>J.every(ne=>wi.includes(ne.id))))){let J=Mu(n,e,t);return J.after.active=[...n.active],J.after.active[e]=r,J.charged=!1,J}let l=W3(n),c=l.teams[e],h=l.teams[1-e],d=c[r],p=d.id,g=Yt(p).moves[o],y=l.active[e],m=y!==r,f=d.focus===3;m&&(c[y].armor=0),l.active[e]=r;let T=X3(o),_=o==="ultimate",v=o==="signature",x=[],w={charged:a,side:e,actor:r,target:s,move:o,element:g.element,targetSide:g.ally?e:1-e,after:l,events:x},S=(J,ne,q,V=0)=>x.push({side:J,index:ne,delta:V,label:q}),E=()=>S(e,r,Ie[p].passive),b=(J,ne,q)=>{let V=c[J];if(!V?.hp||!Rr(V))return 0;p==="dew"&&!d.used&&(ne+=5,d.used=!0,E());let H=Math.min(ne,Rr(V));return H?(V.hp+=H,S(e,J,q,H),p==="bell"&&V.mark&&(V.mark=V.markBy=null,S(e,J,Ie[p].passive)),p==="lace"&&J!==r&&b(r,12,Ie[p].passive),H):0},M=(J,ne,q,V,H)=>{let he=l.teams[J],K=he[ne];if(!K.hp)return 0;let pe=K.hp*2>=K.max,qe=Math.min(K.hp,Math.max(1,Math.round(q)));if(K.id==="solstice"&&qe===K.hp&&!K.used&&(K.used=!0,qe--,S(J,ne,Ie.solstice.passive)),K.hp-=qe,S(J,ne,V,-qe),H&&Object.assign(x.at(-1),H),pe&&K.hp&&ha(K)){let N=he.find(Le=>Le.id==="dawn"&&!Le.used&&Le.hp);if(N){N.used=!0;let Le=Math.min(Rr(K),25);K.hp+=Le,S(J,ne,Ie.dawn.passive,Le),x.at(-1).source="dawn"}}return qe},A=J=>{h[J]?.hp&&!h[J].haze&&(h[J].haze=!0,S(1-e,J,"Haze"))},C=(J,ne,q)=>{for(let V of $t(c))c[V][J]<ne&&(c[V][J]=ne,c[V][J+"By"]=p,S(e,V,q))},P=J=>{let ne=c[J];(ne.ticks||ne.poisonTicks||ne.freeze||ne.haze)&&(ne.ticks=ne.burn=ne.poison=ne.poisonTicks=0,ne.haze=ne.freeze=!1,S(e,J,"Cleanse"))},k=J=>{for(let ne of J)ne.cooldown&&ne.cooldown--},O=J=>{for(let ne of $t(l.teams[J])){let q=l.teams[J][ne];for(let[V,H,he]of[["ticks","burn","Burn"],["poisonTicks","poison","Poison"]])!q.hp||!q[V]||(M(J,ne,q[H],he,{upkeep:!0,source:q[H+"By"]}),--q[V]||(q[H]=0))}};if(k(c),d.cooldown=g.cooldown||d.cooldown,d.focus=Math.min(3,d.focus+(o==="attack"?1:o==="mark"?2:-g.cost)),g.ally){let J=c[s];if(g.ward&&(J.ward<g.ward&&(J.wardBy=p),J.ward=Math.max(J.ward,g.ward),J.thornsBy=p,J.thorns=g.thorns,S(e,s,"Thorns")),g.heal){for(let ne of $t(c))P(ne),b(ne,ne===s?g.heal:g.splashHeal,g.name);if(J.veil<g.veil&&(J.veilBy=p),J.veil=Math.max(J.veil,g.veil),S(e,s,"Veil"),p==="sunroot")for(let ne of $t(c))b(ne,8,Ie[p].passive);p==="brook"&&b(fa(c),14,Ie[p].passive)}return O(e),l.winner=U0(l),w}let I=d.haze;I&&(d.haze=!1,S(e,r,"Haze"));let B=0,F=0,W;function G(J,ne,q,V=!1){let H=h[J];if(!H?.hp)return 0;let he=xe=>S(1-e,J,xe);if(H.dodge)return H.dodge=!1,he("Dodge"),0;let K=V&&T&&H.mark,pe=G3(g,H),qe=H.ticks>0,N=ne*(a?1+d.boss*.27:1);V&&g.kindle&&H.ticks&&(N+=g.kindle,he("Kindle")),V&&g.detonate&&(H.ticks||H.poisonTicks)&&(N+=g.detonate+H.burn*H.ticks+H.poison*H.poisonTicks,H.ticks=H.burn=H.poisonTicks=H.poison=0,he("Detonate")),H.freeze&&(H.freeze=!1,N*=1.4,he("Shatter")),I&&(N*=.5),d.mark&&h.some(xe=>xe.hp&&xe.id==="tempest")&&(N*=.82,S(e,r,Ie.tempest.passive)),p==="sunburst"&&T&&f&&(N*=1.18,E()),p==="glass"&&H.hp===H.max&&(N*=1.15,E()),p==="hook"&&m&&V&&(N*=1.2,E()),p==="rime"&&ha(d)&&!d.used&&(N+=24,d.used=!0,E()),p==="nettle"&&d.barbs&&(d.barbs=!1,N+=9,E()),p==="moth"&&K&&d.focus<3&&(d.focus++,E()),p==="voltclaw"&&!d.struck&&(N*=1.12,E()),p==="nightbolt"&&ha(H)&&(N*=1.24,E()),p==="duskfire"&&T&&qe&&(N*=1.18,E()),p==="umbra"&&K&&(N*=1.25,E()),d.struck=!0,K&&(w.combo=H3.get(O0(K,g.element))||"Mark burst",N*=w.combo==="Steam Burst"?1.5:1.2,H.markBy!==p&&c.some(xe=>xe.id===H.markBy)&&w.combo!=="Mark burst"&&(N*=V3,w.critical=!0,w.setupBy=H.markBy),H.mark=H.markBy=null);let Le=[],Ee=eu(d,H,pe,{cast:T,power:n.turn%3===2,procs:Le});for(let xe of Le)xe.def?he(xe.name):E();H.id==="amber"&&(H.armor&&(Ee*=1-H.armor/100,he(Ie.amber.passive)),H.armor=Math.min(20,H.armor+5)),(H.id==="briar"||H.id==="thimble"&&!H.hit)&&(B+=H.id==="briar"?8:6,W=H.id,he(Ie[H.id].passive)),H.id==="nettle"&&T&&(H.barbs=!0,he(Ie.nettle.passive)),H.id==="ashdrift"&&!H.hit&&(Ee*=.9,he(Ie.ashdrift.passive)),H.id==="nightveil"&&T&&(Ee*=.9,he(Ie.nightveil.passive)),H.id==="wraith"&&ha(H)&&!H.faded&&(Ee*=.6,H.faded=!0,he(Ie.wraith.passive)),H.hit=!0,g.pierce&&(H.ward||H.veil||H.thorns)&&(H.ward=H.veil=H.thorns=0,he("Pierce")),H.thorns&&(W=H.thornsBy,B+=H.thorns,H.thorns=0);let De=()=>Math.min(H.hp,Math.max(1,Math.round(N*Ee*pe))),Te=(xe,ze)=>{let vt=De();Ee*=1-H[xe]/100,H[xe]=0,he(ze),Object.assign(x.at(-1),{source:H[xe+"By"],saved:vt-De()})};H.ward&&Te("ward","Ward"),H.veil&&T&&Te("veil","Veil");let $e=M(1-e,J,N*Ee*pe,q,V&&w.critical?{factor:pe,critical:!0}:{factor:pe});if(p==="soot"&&qe&&b(r,4,Ie.soot.passive),p==="orchid"&&b(fa(c),7,Ie.orchid.passive),p==="coral"){let xe=$t(c).filter(ze=>c[ze].hp*2<=c[ze].max).sort((ze,vt)=>Rr(c[vt])-Rr(c[ze]))[0];xe!==void 0&&b(xe,20,Ie.coral.passive)}if(g.leech&&(F+=Math.min($e,g.leech)),p==="umbra"&&K&&b(r,12,Ie.umbra.passive),!H.hp){if(V&&g.harvest)for(let xe of $t(c))c[xe].focus>=3||(c[xe].focus++,S(e,xe,"+1 focus"));return p==="nightbolt"&&o==="skill"&&(d.focus++,S(e,r,"+1 focus")),$e}if(o==="mark"&&(H.mark=g.element,H.markBy=p,he(g.element+" mark"),H.id==="fox"&&!H.used&&(H.used=!0,d.mark=Ie.fox.elements[0],d.markBy=H.id,S(e,r,Ie.fox.passive))),T){let xe=g.ignite||(p==="ember"?_?10:6:p==="cinderwing"?4:p==="duskfire"&&_?7:0);xe&&(H.burnBy=p,H.burn=xe,H.ticks=2,he(p==="cinderwing"?Ie[p].passive:"Burn")),p==="duskfire"&&!_&&!v&&H.ticks&&(H.ticks++,he("+1 burn")),V&&g.haze&&A(J),V&&(p==="ashdrift"&&!v||p==="wraith"&&_)&&A(J),V&&g.poison&&(H.poisonBy=p,H.poison=g.poison,H.poisonTicks=3,he("Poison")),V&&g.freeze&&(H.freeze=!0,he("Freeze")),V&&g.interrupt&&(i?.actor===J?(w.interrupted="Stun",he("Stun")):H.focus&&(H.focus--,he("\u22121 focus")))}return $e}let U=p==="nightbolt"&&_&&ha(h[s])?16:0,re=G(s,d.attack*g.power+U,"",!0),me=$t(h).filter(J=>J!==s);if(T){if(p==="brook"){for(let V of $t(c))c[V].ticks&&(c[V].burn=c[V].ticks=0,S(e,V,"Cleanse"));if(b(fa(c),14,Ie[p].passive),_)for(let V of $t(c))b(V,12,g.name)}if(g.teamWard&&C("ward",g.teamWard,"Ward"),g.teamVeil&&C("veil",g.teamVeil,"Veil"),g.cleanse)for(let V of $t(c))P(V);if(p==="sunroot")for(let V of $t(c))b(V,8,Ie.sunroot.passive);if(p==="brine"&&re&&b(N0(c),8,Ie.brine.passive),g.mending)for(let V of $t(c))b(V,g.mending,g.name);g.evade&&(d.dodge=!0,S(e,r,"Dodge")),p==="fern"&&C("ward",_?55:30,"Ward"),p==="nightveil"&&!v&&C("veil",_?80:50,"Veil"),p==="wraith"&&!v&&!d.dodge&&(!d.mark||_)&&(d.dodge=!0,S(e,r,"Dodge")),p==="umbra"&&!v&&b(r,Math.min(re,_?18:10),"Drain");let J=g.spread,ne=Pa(h,s,J),q=N0(h,s);for(let V of me){let H=ne.includes(V);H&&J.status==="Haze"&&A(V);let he=w.combo==="Flashover"?8:w.combo==="Shock"&&V===q?16:0,K=he+(H&&J.scale?J.scale*d.attack:0);J?.filter&&!Or(h[V],J.filter)&&x.push({side:1-e,index:V,label:"Immune",blocked:J.status||"spread",delta:0}),K&&G(V,K,he?w.combo:J.mode==="weakest"?"Chain":"Splash")}if(w.combo==="Avalanche"&&h[s].hp&&(h[s].freeze=!0,S(1-e,s,"Freeze")),w.combo==="Sunshower"&&C("ward",20,"Ward"),w.combo==="Blackout"&&A(s),w.combo==="Bloom")for(let V of $t(c))b(V,10,"Bloom");F&&b(r,F,"Drain")}return B&&M(e,r,B,"Reflect",{source:W}),O(e),w.interrupted&&(k(h),O(1-e)),l.winner=U0(l),w}function Oc(n,e){if(!da(n,e))return null;let t=lo(n),i=B0(n,0,e,t),r=[i];!i.interrupted&&t&&H0(i.after,t,1)&&r.push(B0(i.after,1,t));let s=r.at(-1).after;return s.turn++,s.turn>=q3&&s.winner===null&&(s.winner=2),{state:s,after:s,beats:r}}var fs,V3,vf,O0,H3,I0,D0,Bc,F0,W3,da,$t,Rr,N0,fa,ha,X3,q3,zc=We(()=>{Fa();_i();Ma();fu();k0();({allMoves:fs,criticalMultiplier:V3}=Da),vf=Object.freeze([...ka,{name:"Avalanche",elements:["Ice","Earth"],desc:"Freeze the rival for a follow-up hit."},{name:"Sunshower",elements:["Light","Storm"],desc:"Shield allies for 20%."}]),O0=(n,e)=>[n,e].sort().join("/"),H3=new Map(vf.map(n=>[O0(...n.elements),n.name])),I0=Object.freeze({...La,Fire:["Nature","Ice"],Nature:["Electric","Earth"],Water:["Fire","Earth"],Earth:["Electric","Light"],Ice:["Storm","Nature"],Storm:["Water","Smoke"],Light:["Dark","Ice"]});D0=n=>Array.isArray(n)&&n.length===3&&new Set(n).size===3&&[...n].every(e=>_n.includes(e)),Bc=n=>Number.isInteger(n)&&n>=0&&n<=2,F0=(n,e,t)=>Math.max(e,Math.min(t,n));W3=n=>({...n,active:[...n.active],teams:n.teams.map(e=>e.map(t=>({...t})))});da=(n,e)=>H0(n,e,0),$t=n=>[0,1,2].filter(e=>n[e].hp),Rr=n=>n.max-n.hp,N0=(n,e)=>$t(n).filter(t=>t!==e).sort((t,i)=>n[t].hp-n[i].hp)[0],fa=n=>$t(n).sort((e,t)=>Rr(n[t])-Rr(n[e]))[0],ha=n=>n.hp*2<n.max,X3=n=>n==="skill"||n==="ultimate"||n==="signature",q3=30});function q0(n,e){let t=Yt(n).moves[e];return e==="signature"?t.ally?Gi(t.ward?"sig-fern":"sig-brook"):t.interrupt?Gi("sig-voltclaw"):t.freeze?Gi("sig-wraith"):t.ignite?Gi("sig-ember"):Gi("sig-"+n)||Gi("sig-"+Uc(n,t.element)):Gi(e==="ultimate"?n:e)||Z0(t.element)}function Q0(n,e){let t=e.state,i={actor:0,move:"attack",target:0},r=0,s=e.low,o=[],a=e.muted,u=1,l=!1,c=!1,h=!1,d,p=null,g=0,y=0,m=0,f=0,T=0,_=[[],[]],v=[[],[]],x=document.createElement("section");x.className="abBattle",x.setAttribute("aria-label","Dragon battle"),x.dataset.boss=String(e.boss),x.dataset.motion=s?"low":"full",x.innerHTML=jf+`
  <div class="abBoard">
    <div class="abArea"><canvas class="abFloor" aria-hidden="true"></canvas><canvas class="abFx" aria-hidden="true"></canvas>
      <svg class="abAim" aria-hidden="true"><path stroke="#082440" stroke-width="7"/><path stroke="#fff7b5" stroke-width="3"/><circle r="0" stroke="#ffe373" stroke-width="3"/></svg>
      <div class="abTargets">${[0,1].map(Q=>co.map(ee=>`<button type="button" class="abUnit" data-unit="${Q}-${ee}"></button>`).join("")).join("")}</div>
    </div>
    <div class="abBelt">${fs.map(Q=>`<button type="button" data-move="${Q}" class="abOrb"></button>`).join("")}</div>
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
  </div>`,n.append(x);let w=Q=>x.querySelector(Q),S=Q=>w('[data-ab="'+Q+'"]'),E=w(".abBoard"),b=w(".abArea"),M=w(".abBelt"),A=w(".abToast"),C=w(".abTitle"),P=w(".abReply"),k=w(".abAction"),O=w(".abHint"),I=S("cast"),B=w(".abCurtain"),F=w(".abScroll"),W=[0,1].map(Q=>co.map(ee=>w('[data-unit="'+Q+"-"+ee+'"]'))),G=fs.map(Q=>w('[data-move="'+Q+'"]')),U=R0(x,t.teams.flat().map(Q=>Q.id),s,V),re=(Q,ee)=>Ie[t.teams[Q][ee].id].name,me=()=>t.teams[0][i.actor],J=()=>V0(t,i.actor,i.move),ne=Q=>co.filter(ee=>da(t,{actor:i.actor,move:Q,target:ee})),q=()=>"<small>Turn "+(t.turn+1)+"</small> ";function V(){!f&&!c&&!h&&!l&&!document.hidden&&(f=requestAnimationFrame(ze))}function H(Q){A.hidden=!1,A.textContent=Q,clearTimeout(T),T=window.setTimeout(()=>A.hidden=!0,2300)}function he(){for(let Q of[k,O,P,C]){Q.style.fontSize="";let ee=Q.dataset.full;ee&&(Q.textContent=ee);let te=Q===k||Q===C?14:10;if(Q.clientWidth&&Q.scrollWidth>Q.clientWidth){let ge=parseFloat(getComputedStyle(Q).fontSize)*Q.clientWidth/Q.scrollWidth;Q.style.fontSize=Vi(te,ge-.3)+"px",Q.scrollWidth>Q.clientWidth&&Q.dataset.short&&(Q.textContent=Q.dataset.short)}}}function K(){let Q=b.clientWidth,ee=b.clientHeight;if(!Q||!ee)return;let te=Zf(Q,0,ee);x.dataset.vertical=String(te.tall),x.dataset.tight=String(!te.tall&&ee<252),x.style.setProperty("--ab-size",te.size+"px"),G.forEach((ge,z)=>{let ue=te.belt[z];ge.style.left=ue.x+"px",ge.style.top=ue.y+"px"});for(let ge of[0,1]){let z=ge?Vi(0,t.teams[ge].findIndex(fe=>fe.hp)):i.actor,ue=[z,...co.filter(fe=>fe!==z)];for(let[fe,we]of ue.entries()){let ae=te.seats[ge][fe],ie=W[ge][we];!te.tall&&fe===2&&(ae.y=Lr(ae.y,ee-39)),te.tall&&ge&&fe===0&&(ae.y+=Vi(0,ae.w*.81-ae.y+2)),_[ge][we]=ae;let{x:Se,y:Oe,w:Ve}=ae,Qe=Vi(71,Lr(Ve*.86,134));ie.style.left=Vi(Qe/2+1,Lr(Q-Qe/2-1,Se))+"px",ie.style.top=Oe+"px",ie.style.width=Vi(Qe,Ve*.94)+"px",ie.style.height=Vi(44,Ve*.82+31)+"px",ie.style.setProperty("--ab-plate",Qe+"px"),ie.style.setProperty("--ab-text",Vi(10,Lr(14,Ve*.095))+"px");let bt=!te.tall&&fe===2&&ee<380;ie.style.setProperty("--ab-badge-x",(bt?(ge?-1:1)*Ve*.69:0)+"px"),ie.style.setProperty("--ab-badge-y",(bt?Ve*.38:!te.tall&&fe===0||te.tall&&ge&&fe===0?-9:0)+"px")}}he(),U.resize(Q,ee,te.tall),V()}function pe(Q,ee,te){let ge=fd(t,ee),z=te?lo(t):null;for(let ue of[0,1])for(let fe of co){let we=W[ue][fe],ae=Q.teams[ue][fe],ie=ge[ue][fe],Se=ue===ee.side&&fe===ee.actor,Oe=ue===1&&fe===z?.actor,Ve=Se?"actor":ie.role;if(v[ue][fe]=G0[Ve]||"",Object.assign(we.dataset,{hp:ae.hp,focus:ae.focus,kind:Ve,id:ae.id,boss:ae.boss}),we.disabled=!ae.hp||!te,we.hidden=!ae.hp,!ae.hp)continue;we.style.setProperty("--ab-line",G0[Ve]||"#a6ebff");let Qe=te?Vi(0,Lr(ae.max,ie.hp)):ae.hp,bt=yf(ae).filter(lr=>lr.name!=="Captain").map(lr=>lr.name),kt=Qe-ae.hp,vo=kt?(kt>0?"+":"\u2212")+Math.abs(kt):"",bi=ie.role==="primary"?$3:Y3[ie.role]||"",vs=Ie[ae.id].name,ba=bt.length?bt[0]+(bt.length>1?" +"+(bt.length-1):""):"",yo=te&&ie.factor&&ie.factor!==1?(ie.factor>1?"\u25B2":"\u25BC")+"\xD7"+ie.factor:"",Fr=te?ba||yo:"";we.setAttribute("aria-pressed",String(Se||ie.main)),we.setAttribute("aria-label",[ue?"Rival":"Ally",vs,ae.hp+" of "+ae.max+" HP",ae.focus+" focus",ae.boss?"Captain":"",Oe?"Next to act":"",...bt,vo&&vo+" HP",yo].filter(Boolean).join(", ")),we.innerHTML=`
        ${Fr?'<span class="abStatus">'+Fr+"</span>":""}
        <span class="abPlate">
          <span class="abName">${Oe?"<b>"+W0+"</b>":""}${ae.boss?X0:""}<span>${vs}</span></span>
          <span class="abBar">
            <i style="width:${100*Vi(ae.hp,Qe)/ae.max}%;--ab-stripe:${kt>0?"#5dfbb4":"#ff8655"}"></i>
            <i style="width:${100*Lr(ae.hp,Qe)/ae.max}%"></i>
            ${Z0(Ie[ae.id].elements[0])}<strong>${ae.hp}</strong>
            ${bi?"<b>"+bi+"</b>":""}
          </span>
          <span class="abFocus">${co.map(lr=>'<i class="'+(lr<ae.focus?"abLit":"")+'"></i>').join("")}</span>
        </span>`}}function qe(){let Q=me();for(let[ee,te]of G.entries()){let ge=fs[ee],z=Yt(Q.id).moves[ge],ue=z.cooldown&&Q.cooldown,fe=!ne(ge).length;te.dataset.locked=String(fe),te.dataset.support=String(!!z.ally),te.setAttribute("aria-pressed",String(i.move===ge)),te.setAttribute("aria-label",z.name+", "+(ue?"ready in "+ue+" turns":z.cost+" focus")+(fe?", unavailable":"")+". "+z.desc),te.innerHTML=q0(Q.id,ge)+"<span>"+Q3[ge]+"</span>"+(z.cost?"<b>"+(ue?"\u25F7 "+ue:z.cost)+"</b>":"")}}function N(){let Q=i.move;if(!da(t,i)){let Ve=ne(Q);Ve.length?i.target=Ve[0]:i={actor:i.actor,move:"attack",target:ne("attack")[0]}}d=Oc(t,i);let[ee,te]=d.beats,ge=lo(t),z=Yt(me().id).moves[i.move],ue=!!ge?.charged&&!!te,fe=J()===1;fe&&(r=i.target),Object.assign(x.dataset,{phase:"ready",turn:t.turn,actor:i.actor,move:i.move,target:i.target,side:J(),charged:ue}),C.innerHTML=q()+(e.boss?X0:"")+pa(e.title);let we=(Ve,Qe)=>Ve.events.filter(bt=>bt.side===Qe&&!bt.upkeep).reduce((bt,kt)=>bt+kt.delta,0),ae=Ve=>{let Qe=we(Ve,Ve.targetSide),bt=Ve.events.some(kt=>!kt.upkeep&&kt.side===Ve.targetSide&&kt.index!==Ve.target&&kt.delta);return Qe?(Qe>0?" +":" \u2212")+Math.abs(Qe)+(bt?" total":""):""},ie=te?.events.some(Ve=>Ve.side===te.targetSide&&Ve.index!==te.target&&Ve.delta&&!Ve.upkeep),Se=te?ie?ae(te):" \u2192 "+re(ge.targetSide,ge.target)+ae(te):"";P.dataset.short=te?(ue?"Charged \xB7 ":ge.name+" ")+Se:"",P.innerHTML=te?(ue?"Charged \xB7 ":W0+" ")+ge.name+Se:d.after.winner===0?"Winning blow":d.after.winner===2?"Draw":d.after.winner===1?"Last stand":"Counter stopped";let Oe=(ee.critical?"CRIT \xB7 ":"")+(ee.combo||z.name)+ae(ee);k.dataset.short=Oe,k.dataset.full=Oe+" \u2192 "+re(ee.targetSide,ee.target),O.dataset.full=fe?i.move==="attack"?t.turn===0?"Pick a dragon, move and rival":"Gain 1 focus \xB7 Tap a rival to aim":i.move==="mark"?"Gain 2 focus \xB7 Prime a combo":z.hint||z.desc:"Tap an ally to help",O.dataset.short=i.move==="attack"?"Tap a rival to aim":i.move==="mark"?"Gain 2 focus \xB7 Mark":z.element+" \xB7 "+z.cost+" focus",I.textContent=i.move==="attack"?"Strike":"Cast",I.setAttribute("aria-label",z.name+" on "+re(ee.targetSide,ee.target)),M.hidden=!1,qe(),pe(t,ee,!0),K()}function Le(Q){let ee=ne(Q),te=me(),ge=Yt(te.id).moves[Q];if(!ee.length){H(ge.name+" \xB7 "+(ge.cooldown&&te.cooldown?"Ready in "+te.cooldown+" turns":te.focus<ge.cost?"Needs "+ge.cost+" focus. Try Mark.":"No valid targets."));return}if(i.move=Q,J()===0){let z=t.teams[0],ue=lo(t);i.target=ge.ward&&ue?.targetSide===0?ue.target:ee.sort((fe,we)=>z[we].max-z[we].hp-(z[fe].max-z[fe].hp))[0]}else i.target=r;N()}function Ee(Q,ee){if(Q===J()){if(!da(t,{...i,target:ee})){H("This dragon is immune. Choose another.");return}i.target=ee}else Q?i={actor:i.actor,move:"attack",target:ee}:i={actor:ee,move:"attack",target:r};N()}function De(Q){if(a||l)return;let ee=p.beat,te=t.teams[ee.side][ee.actor].id;ar.play(Q,Uc(te,ee.element),ee.move,u,s)}function Te(){let Q=d.beats[g],ee=Yt(t.teams[Q.side][Q.actor].id).moves[Q.move];p={beat:Q,p:0,hit:!1,ko:Q.events.some(te=>te.delta<0&&!Q.after.teams[te.side][te.index].hp)},x.dataset.phase="casting",x.dataset.charged=String(!!Q.charged),C.textContent=Q.combo||ee.name,P.dataset.short="",P.textContent=(Q.side?"Counter \xB7 ":"")+re(Q.side,Q.actor)+" \u2192 "+re(Q.targetSide,Q.target),k.dataset.full=k.dataset.short="",O.dataset.full=O.dataset.short="",k.textContent=Q.charged?"Charged attack":Q.side?"Rival\u2019s turn":re(0,Q.actor),O.textContent=ee.hint||ee.desc,M.hidden=!0,I.textContent="Skip",I.setAttribute("aria-label","Skip exchange"),pe(t,Q,!1),he(),De("cast"),m=0,V()}function $e(Q){if(pd(p,Q,u,s)){let ee=p.beat;pe(ee.after,ee,!1);let te=ee.events.filter(ge=>ge.side===ee.targetSide&&ge.index===ee.target);De(p.ko?"ko":ee.critical?"critical":te.some(ge=>ge.label==="Dodge")?"dodge":te.some(ge=>ge.delta>0)?"heal":te.some(ge=>ge.label==="Ward")?"guard":"hit")}p.p<1||(t=p.beat.after,++g<d.beats.length?Te():xe())}function xe(){if(t=d.after,p=null,t.winner!==null){x.dataset.phase="done",h=!0,e.finish(o);return}i={actor:me().hp?i.actor:t.teams[0].findIndex(ee=>ee.hp),move:"attack",target:r},N()}function ze(Q){if(f=0,l||c||h||document.hidden)return;let ee=m?(Q-m)/1e3:0;if(m&&ee<(p?.014:.03)){V();return}m=Q;let te=Lr(.1,ee);s||(y+=te),p&&$e(te),!(h||c)&&(U.draw(t,_,v,y,p,ee),(p||!s&&x.dataset.render==="live")&&V())}function vt(){S("sound").textContent=a?"Sound off":"Sound on",S("sound").setAttribute("aria-pressed",String(!a))}let mt=null;function D(Q=!1){be(),l=!0,x.dataset.phase="paused",ar.enable(!1),mt=document.activeElement,E.inert=!0,A.hidden=!0;let ee=me(),te=lo(t),ge=Yt(ee.id).moves,z="<h2>"+pa(Q?Ie[ee.id].name+" \xB7 Powers":"Battle paused")+"</h2><p>"+pa(e.title)+" \xB7 "+pa(e.enemyName)+" \xB7 Turn "+(t.turn+1)+"</p>",ue="<h3>How to battle</h3><p>Tap your dragon, choose a move, then tap a rival. The striped bar previews the change in HP. Confirm with the gold button. A green spell helps a teammate instead. You can also drag a move onto a dragon and release to cast.</p><p>Strike gives one focus diamond. Mark gives two and sets up a stronger spell. Skills and specials cost one. Save three for your ultimate. Tap the arrowed rival to stop its counter with a stun or knockout.</p>",fe=te?"<h3>Next reply</h3><p><b>"+re(1,te.actor)+" \xB7 "+(te.charged?"Charged ":"")+te.name+"</b> \u2192 "+re(te.targetSide,te.target)+". "+te.desc+"</p>":"",we="<h3>"+Ie[ee.id].name+" \xB7 "+ee.focus+"/3 focus</h3>"+fs.map(ae=>{let ie=ge[ae];return"<p>"+q0(ee.id,ae)+"<b>"+ie.name+"</b> \xB7 "+(ie.physical?"Physical":ie.element)+(ie.cost?" \xB7 "+ie.cost+" focus":"")+(ie.cooldown?" \xB7 "+ie.cooldown+" turn recharge":"")+"<br>"+ie.desc+"</p>"}).join("");F.innerHTML=z+(Q?we+fe+ue:fe+ue+we)+t.teams.map((ae,ie)=>"<h3>"+(ie?pa(e.enemyName):"Your flight")+"</h3>"+ae.map(Se=>{let Oe=Ie[Se.id],Ve=Yt(Se.id);return"<p><b>"+Oe.name+"</b> \xB7 "+Oe.elements.join(" / ")+" \xB7 "+Oe.role+"<br>"+Se.hp+"/"+Se.max+" HP \xB7 "+Se.attack+" ATK \xB7 "+Se.focus+" focus<br>"+(Ve.passive?"<b>"+Ve.passive+"</b> \xB7 "+Ve.effect:"")+yf(Se).map(Qe=>"<br><b>"+Qe.name+"</b> \xB7 "+Qe.desc).join("")+"</p>"}).join("")).join("")+"<h3>Mark combos</h3>"+vf.map(ae=>"<p><b>"+ae.name+"</b> \xB7 "+ae.elements.join(" + ")+"<br>"+ae.desc+"</p>").join("")+"<p>Retreat ends this attempt. Return to the map to try again.</p>",B.hidden=!1,F.scrollTop=0,vt(),S("resume").focus({preventScroll:!0})}function R(){l=!1,E.inert=!1,B.hidden=!0,x.dataset.phase=p?"casting":"ready",a||ar.enable(!0),m=0,V(),mt&&E.contains(mt)&&mt.focus({preventScroll:!0})}let j=x.querySelector(".abAim"),se=null,de=null;function ce(Q){if(c||h||p||l||se||!Q.isPrimary||Q.button!==0)return;de=null;let ee=Q.target.closest("[data-move]");!ee||ee.dataset.locked==="true"||(ee.setPointerCapture(Q.pointerId),se={pointer:Q.pointerId,x:Q.clientX,y:Q.clientY,button:ee,move:ee.dataset.move,original:{...i},foe:r,active:!1,target:-2})}function Ue(Q){if(!se||se.pointer!==Q.pointerId||l||p||h)return;if(!se.active){if(Math.hypot(Q.clientX-se.x,Q.clientY-se.y)<13)return;se.active=!0,A.hidden=!0,Le(se.move)}let ee=b.getBoundingClientRect(),te=Q.clientX-ee.left,ge=Q.clientY-ee.top,z=se.x-ee.left,ue=se.y-ee.top,fe=J(),we=ne(se.move).find(Se=>{let Oe=W[fe][Se].getBoundingClientRect();return Q.clientX>=Oe.left&&Q.clientX<=Oe.right&&Q.clientY>=Oe.top&&Q.clientY<=Oe.bottom})??-1;we!==se.target&&(se.target=we,we!==-1?(i.target=we,N(),I.textContent="Release"):(k.textContent=fe?"Aim at a rival":"Aim at an ally",O.textContent="Release on the dragon to cast",I.textContent="Aim"));let ae="M"+z+" "+ue+" Q"+((te+z)/2+Lr(33,Math.abs(ge-ue)*.18))+" "+((ge+ue)/2-14)+" "+te+" "+ge;for(let Se of j.querySelectorAll("path"))Se.setAttribute("d",ae);let ie=j.querySelector("circle");ie.setAttribute("r",we===-1?"7":"14"),ie.setAttribute("cx",String(te)),ie.setAttribute("cy",String(ge))}function be(Q){if(!se||Q&&se.pointer!==Q.pointerId)return;let ee=Q?.type==="pointerup";ee&&se.active&&Ue(Q);let te=se;if(se=null,!!te.active){de=te.button;for(let ge of j.querySelectorAll("path"))ge.removeAttribute("d");j.querySelector("circle").setAttribute("r","0"),ee&&te.target!==-1?(a||ar.enable(!0),o.push({...i}),g=0,Te()):(i=te.original,r=te.foe,N())}}function Fe(Q){if(c||h)return;let ee=Q.target.closest("button");if(!ee||ee.disabled||se)return;if(de===ee&&Q.detail){de=null;return}let te=ee.dataset.ab;if(l){te==="resume"&&R(),te==="leave"&&(h=!0,e.leave()),te==="sound"&&(a=!a,vt());return}if(A.hidden=!0,te==="pause"||te==="info"){D(te==="info");return}if(a||ar.enable(!0),te==="speed")u=u===1?2:1,ee.textContent=u+"\xD7",ee.setAttribute("aria-pressed",String(u===2));else if(te==="cast")p?(ar.enable(!1),xe()):(o.push({...i}),g=0,Te());else if(!p)if(a||ar.play("tap"),ee.dataset.unit){let[ge,z]=ee.dataset.unit.split("-").map(Number);Ee(ge,z)}else ee.dataset.move&&Le(ee.dataset.move)}function Be(Q){if(!(h||c||Q.defaultPrevented)&&(Q.key==="Escape"&&(Q.preventDefault(),l?R():D()),Q.key==="Tab"&&l)){let ee=document.activeElement;Q.shiftKey&&ee===F?(Q.preventDefault(),S("resume").focus()):!Q.shiftKey&&ee===S("resume")&&(Q.preventDefault(),F.focus())}}function _e(){if(document.hidden){be(),ar.enable(!1);return}m=0,V()}let Ce=new ResizeObserver(K);return Ce.observe(b),x.addEventListener("click",Fe),x.addEventListener("pointerdown",ce),x.addEventListener("pointermove",Ue),x.addEventListener("pointerup",be),x.addEventListener("pointercancel",be),x.addEventListener("lostpointercapture",be),document.addEventListener("visibilitychange",_e),document.addEventListener("keydown",Be),N(),()=>{c||(c=!0,clearTimeout(T),cancelAnimationFrame(f),Ce.disconnect(),x.removeEventListener("click",Fe),x.removeEventListener("pointerdown",ce),x.removeEventListener("pointermove",Ue),x.removeEventListener("pointerup",be),x.removeEventListener("pointercancel",be),x.removeEventListener("lostpointercapture",be),document.removeEventListener("visibilitychange",_e),document.removeEventListener("keydown",Be),ar.enable(!1),U.dispose(),x.remove())}}var Lr,Vi,co,Z3,Q3,G0,Y3,pa,Z0,$3,W0,X0,ar,Y0=We(()=>{_i();Qf();Kf();dd();Su();vd();L0();zc();({min:Lr,max:Vi}=Math),co=[0,1,2],Z3={Light:"sig-duskfire",Earth:"sig-fern",Ice:"sig-wraith",Storm:"sig-voltclaw"},Q3={attack:"Strike",mark:"Mark",skill:"Skill",signature:"Special",ultimate:"Ultimate"},G0={actor:"#ffda58",primary:"#ff714f",secondary:"#5bebff",support:"#74ffad"},Y3={primary:"\u2295",secondary:"\u21B3",support:"\u271A"},pa=n=>n.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;"),Z0=n=>Gi(Z3[n]||n),$3='<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="7"/><path d="M12 1v6m0 10v6M1 12h6m10 0h6"/></svg>',W0='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m9 5-6 6 6 6M4 11h11q6 0 6 6v2" stroke="currentColor" stroke-width="3.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',X0='<svg aria-hidden="true" viewBox="0 0 32 24"><path d="m2 4 8 6 6-9 6 9 8-6-4 18H6Z" fill="#ffd970" stroke="#80331c" stroke-width="2"/><path d="M8 18h16" stroke="#ab4a0b" stroke-width="2"/></svg>',ar=gd()});function j0(){return{version:2,roster:J3.map((e,t)=>({id:t+1,species:e,parents:[],generation:0}))}}var J3,$0,j3,J0,K0=We(()=>{_i();J3=["ember","ember","brook","fern","voltclaw"],$0=new Set(_n),j3=(n,e)=>JSON.stringify(n<e?[n,e]:[e,n]),J0=new Map;for(let n of _n){let{parents:e}=Ie[n];if(!e.length)continue;let[t,i]=e,r=j3(t,i);if(e.length!==2||!$0.has(t)||!$0.has(i)||J0.has(r))throw new Error("Invalid or duplicate family recipe for "+n);J0.set(r,n)}});var K3,a5,e1,Pr,l5,t1=We(()=>{K0();_i();K3=j0(),a5=K3.roster.length+_n.filter(n=>Ie[n].parents.length).length,e1=36e5,Pr=e1*24,l5=[0,2*e1,Pr,3*Pr,5*Pr,7*Pr,10*Pr,14*Pr,18*Pr,21*Pr]});function xn(n,e=0,t="classic"){if(!Object.hasOwn(n1,n))return null;let[i,r,s,o,a]=n1[n],u=Number.isInteger(e)?Math.max(0,Math.min(5,e)):0,l=t==="story"?Math.min(.85,i-.21):t==="master"?i+.16:i,c=t==="master"?0:u*.065,h=Math.min(1.25,Math.max(.7,Math.round((l-c)*1e3)/1e3));return{foes:[...o],difficulty:h,boss:r,enemyName:s,hint:a}}var n1,Vc=We(()=>{n1={m2:[.82,0,"Jetty Scavengers",["puff","sprig","soot"],"Try a skill on Sprigstep. Knocking out the next attacker cancels its turn."],m4:[.89,1,"Sluice Keeper",["cinder","brine","flint"],"Reedwing\u2019s Water beats Copperhide. Watch for a charge every third turn."],m5:[.95,0,"Vine Runners",["nettle","thimble","dew"],"Use Fire on the vines. Take out Dewdrop before the next heal."],m7:[1.02,0,"Lantern Tricksters",["fox","candle","nightveil"],"Nightveil can block spells. Strike slips past the veil."],m8:[1.05,1,"Thorn Warden",["briar","thicket","sunroot"],"Briarthorn reflects damage. Stop Sunroot healing the warden."],m10:[1.07,0,"Ice Chimes",["bell","glass","coral"],"Glasswing hits hard. Knock it out before chasing both healers."],m12:[1.09,1,"Storm Herald",["skytide","kite","tempest"],"Save Storm Cage for Skytide\u2019s charge every third turn."],m13:[1.14,0,"Stone Lookouts",["acorn","squall","duskfire"],"Duskfire is fragile. Save the sturdier Acornshield for last."],m14:[1.16,0,"Moonbound Guard",["eclipse","nightbolt","lace"],"Pick off Nightbolt before it can hunt a wounded dragon."],m15:[1.1,2,"Crown Warden",["amber","dawn","comet"],"Stop Cometmane first. Keep an interrupt ready for the Crown Warden."],s2:[.89,0,"Spark Hunters",["sunburst","ribbon","cinderwing"],"Mark with Reedwing, then cast Forked Spark on the same foe for Shock."],s5:[.99,0,"Petal Thieves",["orchid","moth","wraith"],"Save your strongest spell until Wraith has used its dodge."],s7:[1.1,0,"Mist Divers",["ashdrift","opal","aurora"],"If haze weakens one dragon, attack with a different one."],s9:[1.1,0,"Ruin Keepers",["glacier","rime","hook"],"Freeze makes the next hit stronger. Healing Rain clears the ice."],h5:[1.09,0,"Vault Sentinel",["solstice","star","umbra"],"Deal with the mages first. Solstice survives one final blow at 1 HP."]}});function _f(n,e){let t=r1(n?.party,e)?[...n.party]:e.slice(0,3),i=Hc.includes(n?.mode)?n.mode:"classic",r={party:t,mode:i,records:{},xp:{}};for(let s of e)r.xp[s]=ma(n?.xp?.[s],63);for(let s of zn){let o=n?.records?.[s];if(!o||!ni(r,s))continue;let a=ma(o.wins),u=ma(o.failures,5),l=!!xn(s);if(!a&&(!l||!u))continue;let c=a?l?[1,3,5,7].includes(o.bits)?o.bits:1:7:0;r.records[s]={wins:a,bits:c,stars:i1(c),turns:a&&l?ma(o.turns,30):0,failures:l?u:0,master:!!(a&&l&&o.master===!0)}}return r}function Mf(n,e){let t=xn(e,n.records[e]?.failures,n.mode);return t&&z0(n.party,t.foes,{...t,levels:Object.fromEntries(n.party.map(i=>[i,ps(n,i)]))})}function wf(n,e){let t=e?.id;if(!ni(n,t))return null;let i=Mf(n,t);if(!i)return!Array.isArray(e.answers)||e.answers.length>4096||!Gf(t,e.answers)?null:{won:!0,bits:7,turns:0};if(!Array.isArray(e.moves)||e.moves.length>30)return null;for(let a of e.moves){let u=Oc(i,a);if(!u)return null;i=u.state}if(i.winner===null)return null;let r=i.turn,s=i.winner===0,o=s?1|(i.teams[0].every(a=>a.hp>0)?2:0)|(r<=bf(t)?4:0):0;return{won:s,bits:o,turns:r,draw:i.winner===2}}function s1(n,e,t){if(e?.action==="party"&&r1(e.party,t))return{...n,party:[...e.party]};if(e?.action==="mode"&&Hc.includes(e.mode))return{...n,mode:e.mode};if(e?.action!=="attempt")return n;let i=wf(n,e);if(!i)return n;let r=e.id,s=n.records[r]||{},{won:o,turns:a}=i,u=(s.bits||0)|i.bits,l={wins:ma((s.wins||0)+Number(o)),bits:u,stars:i1(u),turns:o?Math.min(s.turns||30,a):s.turns||0,failures:o?0:Math.min(5,(s.failures||0)+1),master:!!(s.master||o&&a&&n.mode==="master")},c={...n.xp};if(o)for(let h of n.party)c[h]=Math.min(63,c[h]+Wc(n,r));return{...n,xp:c,records:{...n.records,[r]:l}}}var xf,vi,uo,ho,zn,Hc,ds,yi,ni,Gc,ps,i1,bf,Wc,r1,ma,Sf=We(()=>{t1();zc();bo();Vc();xf=n=>Object.keys(sn).filter(e=>e[0]===n),vi=xf("m"),uo=xf("s"),ho=xf("h"),zn=[...vi,...uo,...ho],Hc=["story","classic","master"],ds=Object.fromEntries(vi.map((n,e)=>[n,e?[vi[e-1]]:[]]));uo.forEach((n,e)=>ds[n]=["m"+[1,3,5,6,8,9,10,11,13,14][e]]);Object.assign(ds,{h1:["s1","s2"],h2:["s3","s4","s5"],h3:["s6","s7","s8"],h4:["s9","s10"],h5:["m15","h1","h2","h3","h4"]});yi=(n,e)=>!!n.records[e]?.wins,ni=(n,e)=>zn.includes(e)&&ds[e].every(t=>yi(n,t)),Gc=n=>zn.find(e=>!yi(n,e)&&ni(n,e)),ps=(n,e)=>Math.min(10,1+Math.floor((n.xp[e]||0)/7)),i1=n=>(n&1)+(n>>1&1)+(n>>2&1),bf=n=>xn(n)?.boss?14:11,Wc=(n,e)=>yi(n,e)?1:e[0]==="s"?2:xn(e)?.boss||e[0]==="h"?4:3,r1=(n,e)=>Array.isArray(n)&&n.length===3&&new Set(n).size===3&&[...n].every(t=>e.includes(t)),ma=(n,e=99999)=>Number.isSafeInteger(n)&&n>0?Math.min(n,e):0});function ii(n){return'<svg class="awInk" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'+e_[n]+"</svg>"}function o1(n,e){let t=vi.slice(1).map((a,u)=>{let l="M"+Xc[vi[u]].join(" ")+" C"+t_[u]+" "+Xc[a].join(" ");return'<g class="'+(ni(n,a)?"awDone":"")+'"><path d="'+l+'"/><path d="'+l+'"/></g>'}).join(""),i=[...vi,...uo,...ho].map(a=>{let u=ni(n,a),l=a[0]==="h",c=yi(n,a);if(!u&&a[0]!=="m")return"";let h=l&&!c?"Search the glint":u?sn[a].title:"Finish "+sn[ds[a][0]].title+" first",d=c?"check":u?Ef(a):"lock";return'<button style="'+Tf(Xc[a])+'" class="awPin aw'+a[0]+(c?" earned":"")+(e===a?" here":"")+'" aria-label="'+h+'" '+(l?"data-secret":"data-node")+'="'+a+'" '+(u?"":"disabled")+"><i>"+(u&&!c&&a[0]==="m"&&!xn(a)?.boss?a.slice(1):ii(d))+"</i></button>"}).join(""),r='<svg class="awFlock" viewBox="0 0 100 54" aria-hidden="true">'+[[19,17,1],[65,26,.72],[39,43,.6]].map(([a,u,l])=>'<g transform="translate('+a+" "+u+") scale("+l+')"><path d="M-15 -5Q-6 -8 0 -1Q8 -8 15 -5Q6 -4 0 5Q-6 -4 -15 -5" fill="#fffde7" stroke="#69513e" stroke-width=".9"/></g>').join("")+"</svg>",s=[[395,991],[303,997],[450,971],[203,928],[231,437],[276,610],[375,367],[534,520]].map(([a,u],l)=>'<i class="awRipple" style="'+Tf([a,u])+";animation-delay:-"+l*.77+'s"></i>').join(""),o=Array.from({length:28},(a,u)=>{let[l,c]=[[134,332],[385,478],[320,1008],[514,695],[384,105],[190,591],[349,374]][u%7];return'<i class="awFirefly" style="'+Tf([l+u*29%106-48,c+u*17%70-30])+";animation-delay:-"+u*.41+'s"></i>'}).join("");return'<div class="awPaper" aria-label="Drag to explore the river"><div class="awLand"><div class="awMist" style="height:'+(yi(n,"m12")?0:yi(n,"m8")?15:yi(n,"m4")?33:51)+'%"></div>'+o+s+r+'<svg class="awRoute" viewBox="0 0 730 1095" aria-hidden="true">'+t+"</svg>"+i+"</div></div>"}function a1(n,e,t){let i=n.querySelector(".awPaper"),r=n.querySelector(".awLand"),s=1,o=0,a=0,u=0,l=0,c=0,h=0,d=1,p=null,g=0,y=(_,v,x)=>Math.min(x,Math.max(v,_));function m(_=!1){o=y(o,c-u,0),a=y(a,h-l,0),r.style.transition=_&&!t?"transform .4s ease-out":"none",r.style.transform="translate3d("+Math.round(o)+"px,"+Math.round(a)+"px,0)"}function f(){c=i.clientWidth,h=i.clientHeight;let[_,v]=Xc[e],x=h-n.querySelector(".awDock").getBoundingClientRect().top,w=n.querySelector(".awTop").getBoundingClientRect().bottom;s=Math.max(.93,c/730,h/1095,(x+40)/(1095-v),(w+37)/v)*d,u=730*s,l=1095*s,r.style.width=u+"px",r.style.height=l+"px";let E=h<480&&c>h;o=c*(E?.35:.5)-_*s,a=h*(E?.49:v>780?.58:.43)-v*s,m()}i.onpointerdown=_=>{_.isPrimary&&(p={x:o,y:a,px:_.clientX,py:_.clientY,moved:!1})},i.onpointermove=_=>{if(!_.isPrimary||!p)return;let v=_.clientX-p.px,x=_.clientY-p.py;Math.hypot(v,x)<7&&!p.moved||(p.moved=!0,i.setPointerCapture(_.pointerId),o=p.x+v,a=p.y+x,m())},i.onpointercancel=i.onpointerup=()=>{p?.moved&&(g=performance.now()+160),p=null},i.onpointerleave=()=>{p&&!p.moved&&(p=null)},i.addEventListener("click",_=>{_.detail&&performance.now()<g&&_.stopPropagation()},!0);function T(_){let[v,x]=[(c/2-o)/s,(h/2-a)/s];d=y(d+_,1,2),f(),o=c/2-v*s,a=h/2-x*s,m(),n.querySelector("#zoomIn").disabled=d>=2,n.querySelector("#zoomOut").disabled=d<=1}return n.querySelector("#zoomIn").onclick=()=>T(.25),n.querySelector("#zoomOut").onclick=()=>T(-.25),n.querySelector("#center").onclick=()=>{T(-1),f()},f(),window.addEventListener("resize",f),()=>window.removeEventListener("resize",f)}var e_,Xc,Af,t_,Tf,Ef,l1=We(()=>{bo();Sf();Vc();e_={book:'<path d="M2 5q5-2 10 1 5-3 10-1v15q-5-2-10 1-5-3-10-1zM12 6v15M5 9h4m-4 4h4m6-4h4m-4 4h4"/>',back:'<path d="m11 5-8 7 8 7M4 12h17"/>',crown:'<path d="m2 6 5 5 5-8 5 8 5-5-3 13H5zM6 16h12"/>',battle:'<path d="M3 3l4 1 13 16m1-17-4 1L4 20m-1-5 6 6m12-6-6 6"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',gem:'<path d="M2 9 7 4h10l5 5-10 12zm0 0h20M12 21 8 9l4-5 4 5z"/>',check:'<path stroke-width="3.5" d="m4 13 5 5L21 5"/>',focus:'<circle cx="12" cy="12" r="8"/><path d="m8 16 2-6 6-2-2 6zM12 1v3m0 16v3M1 12h3m16 0h3"/>',mute:'<path d="M3 9h4l6-5v16l-6-5H3zM17 10l5 5m0-5-5 5"/>',audio:'<path d="M3 9h4l6-5v16l-6-5H3zM16 8q4 4 0 8m3-11q6 7 0 14"/>',star:'<path fill="currentColor" d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>',flag:'<path d="M5 22V4q4-3 8 0t8 0v10q-4 3-8 0t-8 0"/>',map:'<path d="m2 6 7-3 6 3 7-3v15l-7 3-6-3-7 3zm7-3v15m6-12v15"/>',plus:'<path d="M5 12h14m-7-7v14"/>',minus:'<path d="M5 12h14"/>',path:'<path d="M5 5h11a4 4 0 0 1 0 8H7a3 3 0 0 0 0 6h12m-3-3 3 3-3 3"/><circle cx="5" cy="5" r="2"/>'};Xc={m1:[301,921],m2:[218,849],m3:[393,841],m4:[581,800],m5:[352,749],m6:[247,679],m7:[374,626],m8:[492,550],m9:[415,463],m10:[235,397],m11:[142,293],m12:[278,232],m13:[484,267],m14:[427,190],m15:[379,109],s1:[97,822],s2:[515,926],s3:[144,724],s4:[254,562],s5:[626,588],s6:[559,441],s7:[97,382],s8:[77,191],s9:[603,137],s10:[219,121],h1:[373,997],h2:[142,592],h3:[196,206],h4:[92,82],h5:[621,345]},Af={h1:"Look below the ferry\u2019s hull.",h2:"Look inside the hollow roots.",h3:"Search the top of the falls.",h4:"Follow the steps to the little pavilion.",h5:"Follow the glint below the watchtower."},t_=["256 907 241 876","284 881 352 898","460 805 509 813","516 738 445 776","264 795 282 721","222 643 315 659","472 625 538 603","488 513 461 484","349 448 317 377","180 393 169 340","110 226 207 201","359 197 444 292","518 218 505 205","410 154 398 154"],Tf=([n,e])=>"left:"+n/7.3+"%;top:"+e/10.95+"%",Ef=n=>n[0]==="h"?"gem":xn(n)?.boss?"crown":xn(n)?"battle":"flag"});var u_=T1(()=>{_i();Hf();qf();Y0();zc();l1();bo();Vc();Sf();var Vn=document.querySelector("#game"),Yc=Vf(),u1=matchMedia("(prefers-reduced-motion: reduce)"),je,po=[],gs="",h1=0,xi=!0,mo="",ms=0,go=!1,Zc,n_=n=>parent.postMessage({type:"wilds-step",token:gs,cmd:n},location.origin);function f1(){parent.postMessage({type:"wilds-leave",token:gs},location.origin)}function i_(){parent.postMessage({type:"wilds-nursery",token:gs},location.origin)}function ya(n){return"../lab/bloodline/"+n+".webp"}function va(n){let e=s1(je,n,po);return e===je&&n.action!=="sound"?!1:(je=e,n_({...n,seq:++h1}),!0)}function Rf(){Zc?.(),Zc=void 0,go=!1,Vn.replaceChildren()}function fo(){Yc.enable(!xi&&!go&&!document.hidden)}function qc(n){document.getElementById("awNotice")?.remove();let e=document.createElement("div");e.id="awNotice",e.setAttribute("role","status"),e.textContent=n,document.body.append(e),setTimeout(()=>e.remove(),5500)}var kr=n=>yi(je,n),Ir=n=>n.filter(kr).length,d1=()=>zn.filter(n=>je.records[n]?.master).length,p1=()=>Ir(zn)===30?d1()===15?"Emerald sovereign":"Keeper of the Wilds":kr("m15")?"River guardian":"River expedition",m1=()=>'<span class="awTrio">'+je.party.map(n=>'<img alt="" src="'+ya(n)+'">').join("")+"</span>",Lf=(n=0)=>'<span class="awStars" aria-label="'+[1,2,4].filter(e=>e&n).length+' of 3 stars">'+[1,2,4].map(e=>'<i class="'+(n&e?"lit":"")+'">'+ii("star")+"</i>").join("")+"</span>",r_=n=>n[0].toUpperCase()+n.slice(1),Qc=n=>({m:"Chapter",s:"Detour",h:"Secret"})[n[0]]+" "+n.slice(1),$c=n=>["Puzzle","Battle","Guardian","Final boss"][xn(n)?1+xn(n).boss:0],ga=(n,e,t)=>'<button id="'+n+'" class="awRound" aria-label="'+t+'" title="'+t+'">'+ii(e)+"</button>";function xa(n=Gc(je)||"m15"){Rf(),mo="";let e=n[0]==="h"&&!kr(n),t=Ir(zn)===30,i=e?Af[n]:"",r=e?"Find the glint":t?"Revisit the crown":sn[n].title;Vn.innerHTML='<section class="aw awMap">'+o1(je,n)+'<header class="awTop">'+ga("leave","back","Back to Tidehaven")+"<div><small>Adventure World</small><h1>Emerald Wilds</h1></div>"+ga("audio",xi?"mute":"audio",xi?"Turn sound on":"Mute sound")+'<button id="questLog" aria-label="Quest log">'+ii("book")+"<span>"+Ir(vi)+'/15</span></button></header><div class="awLens">'+ga("zoomIn","plus","Zoom in")+ga("center","focus","Center mission")+ga("zoomOut","minus","Zoom out")+'</div><footer class="awDock"><button id="party">'+m1()+'<span>Team</span></button><div class="awMission"><div><small>'+(t?p1():Qc(n)+" \xB7 "+$c(n))+"</small><h2>"+r+"</h2>"+(i?"<p>"+i+"</p>":"")+'</div><button id="go" class="awGold">'+(e?"Search":t?"Replay":kr(n)?"Revisit":Ir(zn)?"Continue":"Begin")+"</button></div></footer></section>",Zc=a1(Vn,n,u1.matches),Vn.querySelector("#zoomOut").disabled=!0,Vn.querySelector("#go").onclick=()=>Dr(n)}function Jc(n,e,t,i,r=""){Rf(),Vn.innerHTML='<section class="aw awShade"><div class="awPanel '+r+'"><header><small>'+e+"</small><h1>"+n+'</h1></header><div class="awScroll">'+t+'</div><footer><button id="backMap">'+ii("map")+" Map</button>"+i+"</footer></div></section>"}function g1(){let n='<div class="awLedger"><span>'+ii("star")+zn.reduce((t,i)=>t+(je.records[i]?.stars||0),0)+"/90</span><span>"+ii("gem")+Ir(ho)+"/5</span><span>"+ii("crown")+d1()+"/15 Master</span></div>",e=[vi,uo,ho].map((t,i)=>"<h3>"+["Main story","Side quests","Hidden places"][i]+" \xB7 "+Ir(t)+"/"+t.length+"</h3>"+t.map(s=>{let o=ni(je,s),a=i===2&&!kr(s),u=je.records[s],l=o?a?Af[s]:[$c(s),u?.turns?"Best "+u.turns+" turns":"",u?.master?"Master":""].filter(Boolean).join(" \xB7 "):"Finish "+ds[s].filter(c=>!kr(c)).map(Qc).join(", ");return'<button class="awEntry" data-mission="'+s+'" '+(o?"":"disabled")+">"+ii(o?Ef(s):"lock")+"<span><b>"+(a?Qc(s):s.slice(1)+" \xB7 "+sn[s].title)+"</b><small>"+l+"</small></span>"+(kr(s)?Lf(u.bits):o?"\u203A":"")+"</button>"}).join("")).join("");Jc("Quest log",p1()+" \xB7 "+Ir(zn)+"/30",n+e,'<button id="toNext" class="awGold">'+(Gc(je)?"Next quest":"Replay finale")+"</button>","awLog")}function c1(n){ni(je,n)&&(n[0]==="h"?xa(n):Dr(n))}function v1(n){let e=je.xp[n],t=ps(je,n);return'<span class="awXp"><i style="width:'+(t===10?100:e%7*100/7)+'%"></i></span><small>Lv '+t+" \xB7 "+(t===10?"Max":e%7+"/7 XP")+"</small>"}function Cf(){let n=je.party[ms],e=Yt(n),t=Ie[n],i=Vn.querySelector(".awRoster")?.scrollTop||0,r='<div class="awSlots">'+je.party.map((a,u)=>'<button data-slot="'+u+'" aria-pressed="'+(ms===u)+'"><img src="'+ya(a)+'" alt=""><b>'+Ie[a].name+"</b>"+v1(a)+"</button>").join("")+"</div>",s='<div class="awProfile"><b>'+t.elements.join(" / ")+" \xB7 "+t.role+"</b><p><strong>"+e.passive+"</strong> \xB7 "+e.effect+"</p><p><strong>"+e.moves.signature.name+"</strong> \xB7 "+e.moves.signature.desc+"</p></div>",o='<div class="awRoster">'+po.map(a=>'<button data-dragon="'+a+'" aria-pressed="'+(n===a)+'"><img src="'+ya(a)+'" alt=""><b>'+Ie[a].name+"</b><small>"+(je.party.includes(a)?"Slot "+(je.party.indexOf(a)+1):"Lv "+ps(je,a))+"</small></button>").join("")+"</div>";Jc("Expedition team",po.length+" of 50 species",r+s+"<h3>Choose a dragon for slot "+(ms+1)+"</h3>"+o+'<p class="awHelp">Each win trains your trio. Adventure levels stay here. Hatch more species in the nursery.</p>','<button id="nursery">Nursery</button>'+(mo?'<button id="returnQuest" class="awGold">Ready</button>':""),"awTeam"),Vn.querySelector(".awRoster").scrollTop=i}var s_={story:"Gentle battles. Same XP and story.",classic:"Foes ease up after a defeat.",master:"Tougher foes. Win to earn a Master crown."};function Dr(n){if(!ni(je,n))return;mo=n;let e=sn[n],t=je.records[n],i=xn(n,t?.failures,je.mode),r='<div class="awTale"><i></i><p>'+e.intro+"</p></div>",s=i?'<div class="awFoes"><h3>'+i.enemyName+"</h3><div>"+i.foes.map((l,c)=>'<figure><img src="'+ya(l)+'" alt=""><figcaption>'+(i.boss&&c===0?ii("crown"):"")+Ie[l].name+"<small>"+Ie[l].elements.join(" \xB7 ")+"</small></figcaption></figure>").join("")+"</div></div>":"",o=i?'<div class="awModes">'+Hc.map(l=>'<button data-mode="'+l+'" aria-pressed="'+(l===je.mode)+'">'+r_(l)+"</button>").join("")+'</div><p class="awHelp">'+s_[je.mode]+"</p>":"",a=i?'<p class="awGoals">Win \xB7 All survive \xB7 '+bf(n)+" turns or fewer</p>":"",u='<button id="party" class="awSelect">'+m1()+"<span>Team \xB7 +"+Wc(je,n)+" XP each</span> \u203A</button>";Jc(e.title,Qc(n)+" \xB7 "+$c(n),r+"<h2>"+e.objective+"</h2>"+s+o+a+u+(kr(n)?'<div class="awBest">'+Lf(t.bits)+(t.master?" Master":" Personal best")+"</div>":""),'<button id="beginQuest" class="awGold">'+(i?"To battle":"Start puzzle")+"</button>","awBrief")}function o_(){let n=mo;Rf(),go=!0,fo();let e=u1.matches,t=xn(n),i=()=>{Dr(n),fo()},r=s=>{if(!go)return;let o={action:"attempt",id:n,...s},a=je,u=wf(a,o);if(!u||!va(o)){i(),qc("This attempt could not be verified. Please try again.");return}a_(n,a,u),fo(),Yc.play(u.won?"memory":"tap",je.party[0])};Zc=t?Q0(Vn,{state:Mf(je,n),low:e,muted:xi,title:sn[n].title,boss:t.boss,enemyName:t.enemyName,finish:s=>r({moves:s}),leave:i}):Xf(Vn,{id:n,low:e,muted:xi,finish:s=>r({answers:s}),leave:i})}function a_(n,e,t){let i=sn[n],r=je.records[n],s=xn(n),{won:o,bits:a,turns:u,draw:l}=t,c=zn.filter(T=>ni(je,T)&&!ni(e,T)),h=o&&Ir(zn)===30&&l_(e)<30?"Keeper of the Wilds":o&&n==="m15"?"River guardian":"",d=o?h||i.title:l?"A standstill":"Regroup at the river",p=o?i.outro:s.hint,g=o?'<div class="awGifts">'+je.party.map(T=>'<div><img alt="" src="'+ya(T)+'"><b>'+Ie[T].name+"</b>"+v1(T)+"<em>"+(ps(je,T)>ps(e,T)?"Level up!":ps(e,T)===10?"Max level":"+"+Wc(e,n)+" XP")+"</em></div>").join("")+"</div>":"",y=c.length?'<p class="awHelp">Opened '+c.map(T=>T[0]==="h"?"a hidden trail":sn[T].title).join(" \xB7 ")+"</p>":"",m=o&&n[0]==="m"&&n!=="m15",f=o?Lf(a)+(u?'<p class="awGoals">'+u+" turns \xB7 Best "+r.turns+(je.mode==="master"?" \xB7 Master":"")+"</p>":""):"";Jc(d,o?h?"Title earned":$c(n)+" complete":"Mira\u2019s advice",f+'<div class="awTale"><i></i><p>'+p+"</p></div>"+g+y,'<button id="nextQuest" class="awGold">'+(o?m?"Next chapter":"Quest log":"Try again")+"</button>","awResult"),Vn.querySelector("#nextQuest").onclick=()=>o?m?Dr(vi[Number(n.slice(1))]):g1():Dr(n)}var l_=n=>zn.filter(e=>yi(n,e)).length;Vn.addEventListener("click",n=>{let e=n.target.closest("button");if(!e||e.disabled||go||!e.closest(".aw"))return;let{node:t,mission:i,secret:r,dragon:s,mode:o,slot:a}=e.dataset;if(fo(),Yc.play(s?"select":"tap",s||je.party[0]),t||r)return Dr(t||r);if(i)return c1(i);if(o){va({action:"mode",mode:o}),Dr(mo);return}if(a!==void 0){ms=Number(a),va({action:"party",party:je.party}),Cf();return}if(s){let u=[...je.party],l=u.indexOf(s);l>=0&&(u[l]=u[ms]),u[ms]=s,va({action:"party",party:u}),Cf();return}switch(e.id){case"leave":f1();break;case"nursery":i_();break;case"audio":xi=!xi,va({action:"sound",muted:xi}),fo(),e.innerHTML=ii(xi?"mute":"audio"),e.title=xi?"Turn sound on":"Mute sound",e.setAttribute("aria-label",e.title);break;case"questLog":g1();break;case"party":ms=0,Cf();break;case"toNext":c1(Gc(je)||"m15");break;case"beginQuest":o_();break;case"returnQuest":Dr(mo);break;case"backMap":xa();break}});document.addEventListener("keydown",n=>{n.key==="Escape"&&!go&&je&&(Vn.querySelector(".awMap")?f1():xa())});document.addEventListener("visibilitychange",fo);window.addEventListener("pagehide",()=>Yc.enable(!1));function c_(n){gs=n.token,po=n.roster,xi=!!n.muted,je=_f(n.progress,po),xa(),document.body.dataset.ready="true"}top===self?location.replace("../#adventure"):(window.addEventListener("message",n=>{if(n.source!==parent||n.origin!==location.origin||!n.data)return;let e=n.data;e.type==="wilds-start"&&!gs&&c_(e),!(!gs||e.token!==gs)&&(e.type==="wilds-warning"&&qc("Save unavailable. Free up storage before leaving."),e.type==="wilds-reset"&&(je=_f(e.progress,po),h1=e.seq,xa(),qc("Progress restored. Retry that quest.")))}),parent.postMessage({type:"wilds-ready"},location.origin),"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(()=>qc("Offline play will be available after a successful download.")))});export default u_();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
