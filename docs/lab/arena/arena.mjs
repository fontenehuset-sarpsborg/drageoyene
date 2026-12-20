var nt=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var Im=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function Eh(n){let{trigger:e,amount:t}=Kl(n).passive;return Dm[e](t)}var xt,$l,Kl,Dm,jl=nt(()=>{xt=(n,e,t,i,r,s,o,a)=>({role:n,hp:e,atk:t,hpStep:i,atkStep:r,passive:{name:s,trigger:o,amount:a}}),$l={enemy:{healthBase:120,powerBase:25,healthWeight:.68,powerWeight:.66},roles:{Bruiser:"Trade blows and stay in the fight.",Tank:"Switch in to absorb dangerous hits.",Assassin:"Pick a target and finish it before it strikes back.",Healer:"Restore injured teammates while fighting.",Mage:"Build focus for heavy elemental hits.",Controller:"Disrupt enemy attacks and limit their damage."},species:{ember:xt("Bruiser",116,24,6,1,"Last Ember","grit",22),brook:xt("Healer",104,23,5,1,"Spring Tide","aid",14),fern:xt("Tank",168,17,9,1,"Stone Shell","armor",18),kite:xt("Assassin",72,43,3,2,"Live Wire","ambush",12),cinder:xt("Tank",161,20,8,1,"Copper Guard","opening",40),opal:xt("Mage",96,31,4,2,"Moon Lens","magic",20),thicket:xt("Bruiser",146,26,7,1,"Antler Rush","heavy",18),aurora:xt("Mage",103,32,5,2,"Polar Lights","highMagic",26),star:xt("Mage",113,34,4,2,"Solar Crown","sun",18),sunroot:xt("Healer",132,22,6,1,"Bloom Chorus","chorus",8),skytide:xt("Controller",128,24,6,1,"Cloud Veil","dampen",35),jade:xt("Bruiser",149,28,7,1,"River Rush","flow",16),puff:xt("Controller",127,19,6,1,"Bubble Screen","mist",28),sprig:xt("Assassin",83,34,4,2,"Briar Ambush","prey",25),flint:xt("Bruiser",142,27,7,1,"Fault Line","breaker",18),ribbon:xt("Assassin",79,38,3,2,"Slipstream","clean",15),coral:xt("Healer",116,25,5,1,"Rescue Chime","rescue",20),acorn:xt("Tank",177,19,9,1,"Curl Up","curl",32),candle:xt("Mage",91,30,4,2,"Long Wick","evenMagic",30),squall:xt("Controller",135,25,7,1,"Wind Shear","shear",35),glacier:xt("Tank",186,20,9,1,"Ice Bastion","ice",27),orchid:xt("Healer",119,26,6,1,"Dew Mist","dew",7),comet:xt("Assassin",88,40,3,2,"Meteor Chase","finish",30),eclipse:xt("Controller",137,28,6,1,"Moonshadow","eclipse",45)}},Kl=n=>$l.species[n.split("~")[0]],Dm={grit:n=>"Deal "+n+"% more damage at half health or less.",aid:n=>"Spells restore "+n+" HP to the most injured teammate.",armor:n=>"Take "+n+"% less damage from direct hits.",ambush:n=>"Deal "+n+"% more damage to a full-health foe.",opening:n=>"Take "+n+"% less damage while at full health.",magic:n=>"Spells deal "+n+"% more damage.",heavy:n=>"Deal "+n+"% more damage to a foe with higher current HP.",highMagic:n=>"Spells deal "+n+"% more damage above half health.",sun:n=>"Deal "+n+"% more damage on strong elemental hits.",chorus:n=>"Spells restore "+n+" HP to each living teammate.",dampen:n=>"Cut strong elemental hits against you by "+n+"%.",flow:n=>"Deal "+n+"% more damage while above half health.",mist:n=>"Cut incoming hits by "+n+"% while above half health.",prey:n=>"Deal "+n+"% more damage to injured foes above half health.",breaker:n=>"Deal "+n+"% more damage to foes with higher max HP.",clean:n=>"Deal "+n+"% more damage while at full health.",rescue:n=>"On hit, restore "+n+" HP to the most injured teammate at half health or less.",curl:n=>"Take "+n+"% less damage at half health or less.",evenMagic:n=>"Spells deal "+n+"% more damage in neutral matchups.",shear:n=>"Cut incoming spells by "+n+"%.",ice:n=>"Take "+n+"% less damage from foes with lower max HP.",dew:n=>"Every hit restores "+n+" HP to the most injured teammate.",finish:n=>"Deal "+n+"% more damage to foes at half health or less.",eclipse:n=>"Cut incoming hits by "+n+"% on power turns."}});var Ch,wv,Tv,Rh=nt(()=>{Ch={xp:10,pools:[[{id:"guard",title:"Stand firm",description:"Use Guard and win.",moves:["guard"]},{id:"switch",title:"Fresh wings",description:"Switch dragons and win.",moves:["switch"]},{id:"tag",title:"Wingmates",description:"Use a Tag Strike and win.",moves:["tag"]}],[{id:"technique",title:"First spark",description:"Cast a technique and win.",moves:["technique"]},{id:"skill",title:"Signature style",description:"Use a signature attack and win.",moves:["skill"]},{id:"ultimate",title:"At full power",description:"Cast an ultimate and win.",moves:["ultimate"]}],[{id:"relay",title:"Pass the torch",description:"Use both a technique and a Tag Strike to win.",moves:["technique","tag"]},{id:"closing",title:"Closing flourish",description:"Make a signature or ultimate your winning move.",finish:["skill","ultimate"]},{id:"handoff",title:"Changing tides",description:"Switch dragons and use a signature attack to win.",moves:["switch","skill"]},{id:"safe",title:"Safe passage",description:"Use Guard and win with all three dragons alive.",moves:["guard"],survive:!0}]]},wv=10080*60*1e3,Tv=Date.UTC(1970,0,5)});var Ph=nt(()=>{ec()});var km,_t,Lh,tc,nc=nt(()=>{km={ember:[[71,44,48,58,23,66],[78,39,51,53,24,65],[80,36,51,52,23,64]],brook:[[76,43,59,53,33,64],[82,40,64,50,28,58],[85,41,63,54,30,57]],fern:[[77,43,53,55,30,63],[79,42,55,54,30,62],[83,42,56,53,30,60]],kite:[[79,48,63,53,35,58],[82,46,63,52,37,55],[87,47,68,50,36,54]],cinder:[[74,47,51,56,24,60],[78,48,54,55,22,60],[81,48,55,55,23,61]],opal:[[74,31,59,55,31,80],[79,36,60,56,29,77],[83,38,61,56,28,75]],thicket:[[77,43,52,55,28,69],[79,41,53,54,27,68],[80,39,54,53,27,72]],aurora:[[77,43,55,55,29,60],[80,35,57,53,27,64],[82,30,58,53,29,63]],star:[[71,41,50,54,34,74],[76,39,52,53,32,74],[77,35,54,54,33,73]],sunroot:[[72,42,52,57,24,76],[74,41,54,58,31,75],[78,40,57,58,31,76]],skytide:[[77,42,65,53,30,69],[81,42,66,51,33,73],[81,34,67,50,30,70]],jade:[[78,47,56,54,26,55],[81,44,56,54,28,55],[83,44,58,55,29,56]],puff:[[70,49,51,58,29,66],[78,44,53,56,26,64],[80,42,56,56,26,64]],sprig:[[75,43,55,56,29,49],[77,39,57,55,31,51],[80,40,58,54,30,48]],flint:[[72,43,54,54,30,54],[74,42,54,54,29,55],[78,41,56,54,29,54]],ribbon:[[80,49,64,55,33,54],[81,47,64,54,33,53],[85,46,64,53,32,56]],coral:[[75,41,57,54,30,62],[81,35,61,52,27,66],[83,38,61,52,28,63]],acorn:[[72,36,51,51,30,63],[77,36,53,52,29,65],[80,37,54,52,31,65]],candle:[[60,49,50,64,33,75],[68,44,53,60,33,73],[70,41,54,59,35,72]],squall:[[78,47,59,56,30,71],[80,44,59,55,29,73],[82,35,61,55,27,70]],glacier:[[76,46,53,55,29,66],[79,44,54,54,29,65],[84,41,55,53,29,64]],orchid:[[77,39,56,56,28,76],[81,34,58,55,28,73],[84,34,58,54,30,69]],comet:[[78,47,62,52,31,48],[80,45,62,52,29,47],[83,44,63,52,36,44]],eclipse:[[76,48,56,56,28,71],[78,44,56,55,27,70],[80,36,58,52,27,70]]},_t=(n,e)=>km[n][e].map(t=>t/100),Lh=["Common","Uncommon","Rare","Epic","Legendary"],tc={ember:[0,"Cinder bars","Rosefire",-30,"#fff27a",..._t("ember",1),4.7],brook:[0,"Tide pearls","Deepwater",34,"#aeffff",..._t("brook",1),3.6],fern:[0,"Fern veins","Autumn",-46,"#ffef91",..._t("fern",1),3.1],kite:[1,"Thunder forks","Volt blue",-56,"#fffb98",..._t("kite",1),5.7],cinder:[1,"Forge plates","Brass",27,"#fff4b0",..._t("cinder",1),3.3],opal:[2,"Lunar crescents","Orchid ice",66,"#ffe8ff",..._t("opal",1),3.7,"Pearl orbit"],thicket:[2,"Blossom rings","Redwood",-32,"#ffadcc",..._t("thicket",1),2.8,"Petal orbit"],aurora:[3,"Peacock eyes","Borealis",-97,"#87fffd",..._t("aurora",1),4.2,"Aurora crest"],star:[4,"Solar flares","White flame",-43,"#ffffca",..._t("star",1),4.9,"Solar crown"],sunroot:[1,"Sun petals","Wild lilac",-88,"#ffeffc",..._t("sunroot",1),3.2],skytide:[3,"Cloud spirals","Dusk",53,"#fff5bb",..._t("skytide",1),3.5,"Cloud crest"],jade:[4,"Crystal facets","Royal sapphire",60,"#ffe997",..._t("jade",1),3.9,"Jade crown"],puff:[0,"Bubble rings","Raspberry mist",141,"#efffff",..._t("puff",1),3.8],sprig:[0,"Vine curls","Maple blush",-112,"#f0ff92",..._t("sprig",1),4.2],flint:[1,"Fault lines","Blue basalt",-152,"#ffca69",..._t("flint",1),2.7],ribbon:[1,"Kite knots","Seafoam",-107,"#fff5ac",..._t("ribbon",1),5.9],coral:[2,"Shell fans","Lagoon",-52,"#ffdbbe",..._t("coral",1),3.9,"Reef orbit"],acorn:[2,"Oak scales","Mulberry",-68,"#d8ff8f",..._t("acorn",1),2.6,"Amber orbit"],candle:[1,"Wax drops","Ice lantern",159,"#fff4af",..._t("candle",1),4.6],squall:[2,"Gale chevrons","Rose thunder",91,"#fff575",..._t("squall",1),3.4,"Voltage orbit"],glacier:[3,"Frost spires","Polar violet",72,"#dbffff",..._t("glacier",1),2.9,"Rime crest"],orchid:[3,"Orchid masks","Sunset garden",-83,"#ffb4ef",..._t("orchid",1),3.7,"Bloom crest"],comet:[4,"Meteor trails","Ghost fire",-153,"#ffe981",..._t("comet",1),5.1,"Meteor crown"],eclipse:[4,"Moon sigils","Crimson dusk",105,"#ffe899",..._t("eclipse",1),3.8,"Lunar crown"]}});var Ih,hr,Zv,Yv,Qv,Jv,ec=nt(()=>{jl();Rh();Ph();nc();Ih=[["Nest",0,0],["Ember Den",30,0],["Tide Hall",35,1],["Root Grove",40,2],["Storm Spire",50,3],["Forge",60,4],["Watchtower",75,5]],hr={identity:$l,dailyTeam:{ember:[106,22],brook:[112,20],fern:[126,18]},collection:{pageSize:8,families:[{id:"first",name:"First Flight",members:["ember","brook","fern","kite"],coins:30,food:12},{id:"roots",name:"Sunlit Roots",members:["ember","fern","sunroot"],coins:30,food:14},{id:"shallows",name:"Reed Pool",members:["brook","puff","sprig"],coins:40,food:16},{id:"forge",name:"Ember Forge",members:["cinder","flint","candle"],coins:55,food:20},{id:"gale",name:"Wind Riders",members:["kite","ribbon","squall","skytide"],coins:65,food:24},{id:"reef",name:"Crystal Reef",members:["opal","coral","jade"],coins:75,food:28},{id:"bloom",name:"Old Canopy",members:["thicket","acorn","orchid"],coins:75,food:28},{id:"polar",name:"Polar Night",members:["aurora","glacier","eclipse"],coins:90,food:32},{id:"stars",name:"Star Seekers",members:["star","comet","jade","eclipse"],coins:120,food:40}]},journey:{week:Ch,levelXP:100,ranks:["Deckhand","Scout","Wayfinder","Cloud Rider","Navigator","Pathfinder","Sky Captain","Star Seeker","Windcaller","Windfarer"],chapters:[{title:"First Light",intro:"I\u2019m Mira. My compass went dark in the storm. Let\u2019s feed your crew and look for its first spark on Reed Beach.",tasks:[["beach","A spark in the sand","Win at Reed Beach.","wins",1,"map",40,20,0],["meal","A hungry friend","Feed any dragon one meal.","meals",1,"care",30,0,8],["farm","Roots in Tidehaven","Build a Farm on your island.","farms",1,"buildings",30,15,0]]},{title:"Ember Trail",intro:"That spark points inland. A warm den will keep our little ones safe while we search Ember Cave.",tasks:[["grow","Growing wings","Raise a dragon to level 2.","level",2,"care",30,0,12],["den","A roof for the crew","Build any elemental habitat.","dens",1,"buildings",30,25,0],["cave","Follow the embers","Clear the first three expeditions.","wins",3,"map",40,30,0]]},{title:"The Reef Bell",intro:"Hear that bell under the waves? Jadestream guards the second spark. Train at the Academy before taking on Mist Reef.",tasks:[["school","School on the shore","Build the Dragon Academy.","school",1,"buildings",30,20,0],["practice","A lesson in courage","Complete one Academy lesson.","lessons",1,"academy",40,0,16],["reef","Ring the bell","Defeat Jadestream at Mist Reef.","wins",4,"map",50,40,0]]},{title:"Through the Canopy",intro:"The compass points to a green flame. Claim Cinder Ridge and follow the old roots to Starflare\u2019s temple.",tasks:[["ridge","A wider horizon","Unlock Cinder Ridge.","ridge",1,"islands",40,35,0],["upgrade","Room to grow","Upgrade a building to level 2.","buildingLevel",2,"upgrade",40,0,18],["temple","The hidden flame","Defeat Starflare at Root Temple.","wins",8,"map",50,45,0]]},{title:"Northern Lights",intro:"We\u2019ve found a trail of stars above the trees. We need a strong flier to cross the clouds at Aurora Peak.",tasks:[["adult","A seasoned flier","Raise a dragon to level 12.","level",12,"care",40,0,24],["stars","Read the sky","Earn 18 campaign stars.","stars",18,"stars",50,40,0],["peak","Into Northsail","Reach and clear Aurora Peak.","wins",9,"map",50,50,0]]},{title:"The Last Beacon",intro:"One spark left. We\u2019ll need every lesson and the light from a hidden vault to guide Eclipsewing home.",tasks:[["scholar","All three arts","Clear all three Academy lessons.","lessons",3,"academy",50,0,30],["vault","Beyond the chart","Win any hidden trial.","trials",1,"trial",60,50,0],["beacon","Light the beacon","Win the Sky Guardian expedition.","wins",12,"map",70,60,0]]}],ending:"The compass shines again. Every dragon can follow its light home. Keep the helm, Keeper. The next chart is yours to draw.",side:[["pair","Two of a kind","Start a pair in the Nest.","pairs",1,"nest",30,15,0],["hatch","A little miracle","Hatch your first dragon.","hatched",1,"nest",40,0,20],["wild","Wild at heart","Hatch a Wild dragon.","wild",1,"wild",40,25,0],["friend","My favorite","Star a friend in the Sanctuary.","favorite",1,"sanctuary",20,0,8],["decor","Make it yours","Place a decoration.","decor",1,"decor",20,10,0],["twelve","A colorful crew","Discover 12 distinct species.","species",12,"book",50,35,0],["bay","The other shore","Unlock Petal Bay.","bay",1,"islands",50,45,0],["flock","Full flight","Raise three dragons to level 3.","flock",3,"care",50,0,25],["alltrials","Secrets of the isles","Win all three hidden trials.","trials",3,"trial",60,60,0]],honors:[["pilot","Reef Pilot","Win your first expedition.","wins",1,14,"#127e9b"],["bloom","Dawn Bloom","Reach Keeper level 2.","rank",2,10,"#bb4562"],["keeper","Nest Keeper","Hatch a dragon.","hatched",1,7,"#9254bc"],["sage","Academy Sage","Master all three lessons.","lessons",3,12,"#266cba"],["pioneer","Isle Pioneer","Reach Keeper level 5.","rank",5,0,"#149775"],["aurora","Aurora Rider","Reach Keeper level 7.","rank",7,2,"#ae5b2f"],["voyager","Sky Warden","Defeat Eclipsewing.","wins",12,8,"#813390"],["crown","Star Crown","Earn all 36 campaign stars.","stars",36,11,"#c98213"],["legend","Windfarer","Reach Keeper level 10.","rank",10,4,"#c43b28"],["elder","Dragon Elder","Raise a dragon to level 20.","level",20,9,"#008879"],["master","Eclipse Master","Complete all 12 Master expeditions.","master",12,3,"#534dba"],["zenith","Zenith","Earn all 36 Master stars.","masterStars",36,13,"#a95027"]]},genetics:{odds:{"00":[80,16,3,.9,.1],"01":[58,30,9,2.5,.5],"02":[30,40,25,4,1],"03":[20,35,30,12,3],"04":[10,25,35,22,8],11:[28,50,17,4,1],12:[14,40,35,9,2],13:[7,27,41,20,5],14:[3,17,37,33,10],22:[0,15,60,22,3],23:[0,9,41,42,8],24:[0,4,31,50,15],33:[0,0,20,65,15],34:[0,0,12,53,35],44:[0,0,5,35,60]},mutations:{"Alternate color":15,"Rare markings":8,"Special horns":5,"Unique wings":3,"Elemental aura":2,Albino:.5,Prismatic:.1},inheritancePoints:25,legendaryPoints:1,guaranteeAt:20,rewardStars:36,hpBonus:[0,2,4,6,8],atkBonus:[0,0,1,1,2],nicknameLimit:20},care:{beds:[1,2,3],secondHabitatWins:4,farmWins:[0,4,8],startFood:16,meals:4,serving:[4,6,8,10,12,14,16,18,21,24,27,30,34,38,42,46,50,54,60],yieldPercent:[100,125,150],crops:[{name:"Rubyberries",level:1,minutes:3,coins:0,food:8},{name:"Sungrain",level:2,minutes:10,coins:6,food:24},{name:"Moonplums",level:3,minutes:30,coins:15,food:48}]},land:{regions:[["Tidehaven",0,0,470,512],["Cinder Ridge",100,4,1250,276],["Petal Bay",180,8,1190,714]],millBonus:8,goods:[...Ih.map((n,e)=>[...n,e===6?2:3,e===6?2:3,"Buildings",e]),["Market",25,0,3,2,"Buildings",9],["Windmill",55,2,3,3,"Buildings",16],["Dragon Fountain",30,1,2,2,"Decor",10],["Blossom Tree",15,0,2,2,"Decor",12],["Amethyst",20,2,2,2,"Decor",13],["Lantern",6,0,1,1,"Decor",14],["Garden Fence",8,0,2,1,"Decor",15],["Sun Guardian",120,8,3,3,"Decor",17],["Ancient Arch",45,3,3,2,"Decor",11],["Brush",10,0,2,2,"Obstacle",7],["Boulders",25,0,2,2,"Obstacle",8],["Ruins",50,0,2,2,"Obstacle",11],["Farm",25,0,3,3,"Buildings",18],["Dragon Academy",60,1,3,3,"Buildings",21]]},academy:{building:20,power:1,vitality:6,recovery:2,alternatives:{Fire:{technique:{name:"Smoke Screen",scale:1.02,weaken:.38,counters:1},skill:{name:"Phoenix Feather",scale:1.52,heal:19,expose:.18},ultimate:{name:"Forge Heart",scale:2.05,heal:26,weaken:.42,counters:2}},Water:{technique:{name:"Brine Fang",scale:1.2,expose:.12},skill:{name:"Riptide Spear",scale:1.83,expose:.27},ultimate:{name:"Tidal Lance",scale:2.49,expose:.32,refund:1}},Nature:{technique:{name:"Nectar Sip",scale:1.03,heal:12},skill:{name:"Snaring Vines",scale:1.48,freeze:!0},ultimate:{name:"Briar Storm",scale:2.36,burn:8,ticks:2,expose:.24}},Storm:{technique:{name:"Rain Charm",scale:1.04,heal:10},skill:{name:"Chain Spark",scale:1.56,burn:6,ticks:2,refund:1},ultimate:{name:"Thunder Ward",scale:2,freeze:!0,heal:19}}},student:{hp:100,atk:20},lessons:[{name:"Element Relay",objective:"Mark a rival, then trigger a combo with Tag Strike.",target:4,minTurns:4,hp:220,atk:10,focus:0},{name:"Break the Cage",objective:"Stop Briar Cage with your signature.",target:2,minTurns:2,hp:360,atk:14,focus:1},{name:"Final Blow",objective:"Knock out the rival with a direct ultimate.",target:5,minTurns:4,hp:80,atk:24,focus:0}]},phaseMs:1800*1e3,removal:{Kratt:10,Stein:25},plots:Ih,buildStep:35,buildMax:3,hpBuff:6,atkBuff:2,shotMs:350,specialMs:590,powerInterval:3,powerScale:1.3,perfectFocus:2,duelHp:100,duelAtk:24,duelLimit:60,duelPoll:2200,growth:[1,5,12],evolutionMs:3e3,maxLevel:20,progression:{version:3,legacy:[1,5,8,12,15],firstFood:[8,12,20,36,42,52,66,86,88,100,116,156],replayFood:[12,14,16,20,22,24,26,30,32,36,40,48],suggested:[1,1,2,3,3,4,5,6,6,7,8,9],masterFirstCoins:120,masterReplayCoins:60,masterStarCoins:30,goals:{tag:"Use Tag Strike twice",guard:"Land a Perfect Guard",signature:"Cast two signatures",technique:"Use a technique",relay:"Switch the lead twice",ultimate:"Cast an ultimate",break:"Interrupt the guardian",survive:"Keep all three alive"}},mastery:{ranks:3,pointLevels:[2,7,12,15,20],fang:{title:"Sunfang",atk:2,threshold:.5,hunt:1.15,koFocus:1},scale:{title:"Tideguard",hp:12,bonusHeal:6,surviveHp:1},wing:{title:"Stormwing",startFocus:1,entryScale:.75,share:1}},advantageous:1.45,disadvantaged:.76,guardReduction:.42,guardHeal:8,precision:{sweepMs:1500,good:1.1,perfect:1.22,goodRadius:.17,perfectRadius:.075,centers:[.58,.71,.48,.63],feedbackMs:510},signatures:{ember:{kind:"Burning",burn:7,ticks:2},brook:{kind:"Frozen",freeze:!0},fern:{kind:"Mend",heal:20},kite:{kind:"Exposed",expose:.45},cinder:{kind:"Burning",burn:5,ticks:2,heal:7},opal:{kind:"Weakened",weaken:.3,counters:2,heal:6},thicket:{kind:"Weakened",weaken:.5,counters:2},aurora:{kind:"Exposed",expose:.25,refund:1},star:{kind:"Burning",burn:6,ticks:3},sunroot:{kind:"Mend",heal:14,refund:1},skytide:{kind:"Weakened",weaken:.35,counters:2,expose:.2},jade:{kind:"Frozen",freeze:!0,heal:6},puff:{kind:"Weakened",weaken:.65,counters:1,refund:1},sprig:{kind:"Mend",heal:12,expose:.3},flint:{kind:"Exposed",expose:.35,burn:6,ticks:1},ribbon:{kind:"Exposed",expose:.55},coral:{kind:"Mend",heal:24},acorn:{kind:"Weakened",weaken:.45,counters:1,heal:14},candle:{kind:"Burning",burn:9,ticks:1,refund:1},squall:{kind:"Weakened",weaken:.35,counters:3},glacier:{kind:"Frozen",freeze:!0,expose:.15},orchid:{kind:"Mend",heal:10,weaken:.25,counters:3},comet:{kind:"Burning",burn:12,ticks:1,expose:.25},eclipse:{kind:"Exposed",expose:.35,weaken:.5,counters:1}},abilities:{techniqueCost:1,ultimateCost:3,ultimateMs:820,techniques:{ember:{name:"Cinder Fang",scale:1.14,expose:.2},brook:{name:"Foam Guard",scale:1.06,weaken:.35,counters:1},fern:{name:"Briar Snare",scale:1.12,weaken:.25,counters:1},kite:{name:"Arc Needle",scale:1.1,burn:6,ticks:1},cinder:{name:"Copper Bash",scale:1.08,weaken:.3,counters:1},opal:{name:"Pearl Lance",scale:1.08,expose:.25},thicket:{name:"Thorn Toss",scale:1.16,expose:.15},aurora:{name:"Dawn Wind",scale:1.08,heal:9},star:{name:"Flare Lens",scale:1.04,expose:.28},sunroot:{name:"Solar Seed",scale:1.06,burn:4,ticks:2},skytide:{name:"Sail Cutter",scale:1.18,expose:.14},jade:{name:"Jade Coil",scale:1.12,weaken:.2,counters:2},puff:{name:"Dew Drop",scale:1.04,heal:12},sprig:{name:"Root Hook",scale:1.1,weaken:.3,counters:1},flint:{name:"Magma Bite",scale:1.12,burn:5,ticks:1},ribbon:{name:"Silk Current",scale:1.06,weaken:.22,counters:2},coral:{name:"Shell Echo",scale:1.1,expose:.23},acorn:{name:"Oak Spur",scale:1.08,expose:.24},candle:{name:"Lantern Kiss",scale:1.07,heal:10},squall:{name:"Wind Shear",scale:1.06,expose:.27},glacier:{name:"Ice Mirror",scale:1.1,heal:8},orchid:{name:"Petal Dart",scale:1.16,expose:.18},comet:{name:"Tail Sweep",scale:1.12,weaken:.27,counters:1},eclipse:{name:"Night Spark",scale:1.08,burn:5,ticks:2}},ultimates:{ember:{name:"Crown of Embers",scale:2.35,burn:10,ticks:2,expose:.2},brook:{name:"Winter Tide",scale:2.08,freeze:!0,heal:14},fern:{name:"Heart of the Grove",scale:2.12,heal:30,weaken:.35,counters:2},kite:{name:"Forked Horizon",scale:2.4,expose:.5,refund:1},cinder:{name:"Molten Aegis",scale:2.22,burn:8,ticks:2,weaken:.45,counters:1},opal:{name:"Moonlit Abyss",scale:2.2,weaken:.55,counters:2,heal:15},thicket:{name:"Ancient Grasp",scale:2.04,freeze:!0,expose:.38},aurora:{name:"Polar Tempest",scale:2.28,expose:.35,heal:18},star:{name:"Supernova",scale:2.48,burn:12,ticks:1,refund:1},sunroot:{name:"Solstice Bloom",scale:2.26,heal:25,refund:1},skytide:{name:"Eye of the Storm",scale:2.14,freeze:!0,expose:.28},jade:{name:"Emerald Maelstrom",scale:2.1,freeze:!0,weaken:.3,counters:2},puff:{name:"Fogbound Sea",scale:2.16,weaken:.6,counters:2,refund:1},sprig:{name:"Bramble Rush",scale:2.32,heal:16,expose:.34},flint:{name:"Caldera Crash",scale:2.36,expose:.4,burn:7,ticks:2},ribbon:{name:"Tempest Waltz",scale:2.3,expose:.6,weaken:.28,counters:1},coral:{name:"Song of the Deep",scale:2.06,heal:36,expose:.25},acorn:{name:"Ironwood Oath",scale:2.14,heal:24,weaken:.45,counters:2},candle:{name:"Everflame",scale:2.2,burn:9,ticks:3,heal:12},squall:{name:"Hurricane Fang",scale:2.34,weaken:.45,counters:2,refund:1},glacier:{name:"Absolute Zero",scale:2.02,freeze:!0,refund:1},orchid:{name:"Garden of Dreams",scale:2.08,freeze:!0,heal:15},comet:{name:"Orbital Blaze",scale:2.55,burn:10,ticks:1,expose:.16},eclipse:{name:"Total Eclipse",scale:2.24,expose:.5,weaken:.4,counters:2}},combos:{FireWater:{name:"Steam Burst",bonus:18},FireNature:{name:"Wildfire",burn:10,ticks:2},FireStorm:{name:"Thunderclap",expose:.55},NatureWater:{name:"Bloom",heal:24},StormWater:{name:"Static Surge",weaken:.5,counters:2},NatureStorm:{name:"Tailwind",refund:1,heal:8}}},tag:{bannerMs:500,cost:1,opener:.55,finisher:.85,knockoutFocus:1},focusMax:3,skillCost:2,skillMultiplier:1.72,switchReduction:.78,victoryBase:40,firstClearBonus:40,medalReward:20,scoreBase:1e3,scorePerTurn:22,scorePerHp:3,maxTurns:70,elements:["Fire","Water","Nature","Storm"],strong:{Fire:"Nature",Nature:"Storm",Storm:"Water",Water:"Fire"},dragons:[{id:"ember",name:"Embertail",element:"Fire",skill:"Solar Burst",color:"#ee8254",accent:"#ffcf6d",unlock:0,form:0},{id:"brook",name:"Reedwing",element:"Water",skill:"Tidal Wave",color:"#55beca",accent:"#a7f5e9",unlock:0,form:1},{id:"fern",name:"Mossback",element:"Nature",skill:"Primal Force",color:"#80b56a",accent:"#dbec9b",unlock:0,form:2},{id:"kite",name:"Galespark",element:"Storm",skill:"Thunder Trail",color:"#a89ce5",accent:"#ecdeff",unlock:1,form:3},{id:"cinder",name:"Copperhide",element:"Fire",skill:"Flame Crown",color:"#c56751",accent:"#ffd083",unlock:3,form:2},{id:"opal",name:"Pearlfin",element:"Water",skill:"Moon Current",color:"#668cd6",accent:"#d2f8ff",unlock:5,form:3},{id:"thicket",name:"Barkhorn",element:"Nature",skill:"Giant Root",color:"#557e62",accent:"#c8f3a1",unlock:7,form:0},{id:"aurora",name:"Northsail",element:"Storm",skill:"Sky Rift",color:"#9775c8",accent:"#ffb9ec",unlock:9,form:1},{id:"star",name:"Starflare",element:"Fire",skill:"Starfall",color:"#ef9c6a",accent:"#fff5ba",unlock:12,form:3},{id:"sunroot",name:"Sunroot",element:"Nature",skill:"Sun Bloom",color:"#dbab67",accent:"#edecaa",unlock:0,form:2,recipe:["ember","fern"]},{id:"skytide",name:"Skytide",element:"Storm",skill:"Cloudburst",color:"#78b7d6",accent:"#e0c6ff",unlock:6,form:1,recipe:["brook","kite"]},{id:"jade",name:"Jadestream",element:"Water",skill:"Jade Flood",color:"#53bca0",accent:"#d8ffbb",unlock:10,form:0,recipe:["fern","opal"]},{id:"puff",name:"Mistpuff",element:"Water",skill:"Bubble Barrage",color:"#62cdc9",accent:"#d0ffff",unlock:0,form:1,recipe:["ember","brook"],lore:"Mistpuff carries fresh rain in its cheeks and sneezes tiny clouds when startled."},{id:"sprig",name:"Sprigstep",element:"Nature",skill:"Briar Leap",color:"#70cb9a",accent:"#dcffab",unlock:1,form:2,recipe:["brook","fern"],lore:"A trail of curled ferns marks every shortcut Sprigstep takes through the woods."},{id:"flint",name:"Flintjaw",element:"Fire",skill:"Basalt Break",color:"#e57848",accent:"#ffba6a",unlock:3,form:0,recipe:["ember","cinder"],lore:"Flintjaw taps its heavy tail against the cliffs to hear where the lava runs."},{id:"ribbon",name:"Ribbonbolt",element:"Storm",skill:"Static Spiral",color:"#b98ee4",accent:"#ffe7ff",unlock:2,form:3,recipe:["ember","kite"],lore:"Sailors watch its fluttering horns to spot a change of wind before the sails turn."},{id:"coral",name:"Coralbell",element:"Water",skill:"Reef Chime",color:"#5f8cdb",accent:"#ffaea7",unlock:5,form:1,recipe:["brook","opal"],lore:"The shell on its tail rings at low tide to guide stranded reef fish home."},{id:"acorn",name:"Acornshield",element:"Nature",skill:"Oakwall Roll",color:"#ab6939",accent:"#cded75",unlock:7,form:2,recipe:["fern","thicket"],lore:"Acornshield curls around fallen seeds until their first roots take hold."},{id:"candle",name:"Candlewick",element:"Fire",skill:"Wick Flare",color:"#eaa447",accent:"#fff1bc",unlock:4,form:0,recipe:["cinder","fern"],lore:"On foggy nights Candlewick perches on the pier and lights the last boat in."},{id:"squall",name:"Squallfin",element:"Storm",skill:"Gale Sweep",color:"#6168ba",accent:"#fff382",unlock:6,form:3,recipe:["kite","cinder"],lore:"One sweep of its fins parts a rainstorm just long enough for the gulls to pass."},{id:"glacier",name:"Glacierune",element:"Water",skill:"Crystal Surge",color:"#85bde5",accent:"#e3ffff",unlock:9,form:1,recipe:["opal","aurora"],lore:"Each winter a new blue line freezes into its crest, recording the coldest night."},{id:"orchid",name:"Orchidveil",element:"Nature",skill:"Petal Veil",color:"#53b897",accent:"#ff9dde",unlock:8,form:2,recipe:["thicket","opal"],lore:"When its frill opens at dusk, moths gather to dance in the perfumed air."},{id:"comet",name:"Cometmane",element:"Fire",skill:"Meteor Pounce",color:"#ed5355",accent:"#ffe88b",unlock:12,form:0,recipe:["star","cinder"],lore:"Its fiery mane sheds gold sparks that drift over Tidehaven like a shower of stars."},{id:"eclipse",name:"Eclipsewing",element:"Storm",skill:"Midnight Arc",color:"#625faa",accent:"#ffdd76",unlock:11,form:3,recipe:["aurora","kite"],lore:"At midnight it stretches its wings across the bay and traces lost constellations."}].map(n=>({...n,...Kl(n.id)})),atlas:{starsToReveal:6,trialFood:30,miniHp:12,miniAtk:2,bossHp:24,bossAtk:3,ward:.65,rootGuard:.8,stormFury:1.18},encounters:{threshold:.7,repeat:3,expose:.25,surgeMs:650,guardians:{ward:{name:"Riptide",window:1,scale:1.45,drain:1,hint:"Guard",element:"Water"},root:{name:"Briar Cage",window:2,scale:1.35,restore:10,hint:"Skill or Tag on Starflare",element:"Nature"},fury:{name:"Nightfall",window:1,scale:1.55,hint:"Switch or Tag",element:"Storm"}}},trials:[{name:"Sunken Vault",region:"Tidehaven",foes:["coral","puff","skytide"],hp:98,atk:24,target:15,boss:2,trial:0,coins:100},{name:"Thorn Maze",region:"Mosscrest",foes:["acorn","sunroot","orchid"],hp:175,atk:34,target:20,boss:2,trial:1,coins:160},{name:"Midnight Rift",region:"Northsail",foes:["glacier","squall","comet"],hp:245,atk:45,target:25,boss:2,trial:2,coins:220}],masterStages:[["Glasswater","puff sprig flint",218,43,22,10,60,156,"tag"],["Thunder Bay","aurora ribbon coral",226,45,23,10,66,182,"guard"],["Ashen Keep","candle jade cinder",231,46,25,11,72,208,"signature","mini"],["Tidal Crown","opal comet jade",250,47,24,12,80,234,"break","ward"],["Thornwatch","orchid acorn kite",256,49,25,12,86,254,"technique"],["Moon Garden","coral ember thicket",268,50,26,13,94,280,"relay"],["Blazing Grove","sunroot squall glacier",279,51,27,14,100,304,"ultimate","mini"],["Solar Thorn","ribbon opal star",290,52,27,15,108,336,"break","root"],["Frostline","glacier sprig squall",298,53,27,15,116,358,"signature"],["Falling Stars","star comet candle",300,55,26,16,124,390,"survive"],["Storm Citadel","skytide fern aurora",314,57,29,17,132,414,"tag","mini"],["Last Eclipse","jade star eclipse",326,59,30,18,148,480,"break","fury"]].map(([n,e,t,i,r,s,o,a,c,l],u)=>({name:n,foes:e.split(" "),hp:t,atk:i,target:r,level:s,food:o,firstFood:a,goal:c,master:u,region:["Tidehaven","Mosscrest","Northsail"][Math.floor(u/4)],...l?{trait:l,boss:2}:{}})),stages:[{name:"Reed Beach",region:"Tidehaven",foes:["brook","fern","ember"],hp:25,atk:15,target:7},{name:"Wind Pass",region:"Tidehaven",foes:["kite","fern","puff"],hp:53,atk:16,target:12},{name:"Ember Cave",boss:2,trait:"mini",region:"Tidehaven",foes:["ember","fern","flint"],hp:68,atk:21,target:13},{name:"Mist Reef",boss:2,trait:"ward",region:"Tidehaven",foes:["brook","kite","jade"],hp:86,atk:25,target:16},{name:"Verdant Ridge",region:"Mosscrest",foes:["fern","cinder","ribbon"],hp:102,atk:26,target:17},{name:"Pearl Strait",region:"Mosscrest",foes:["opal","kite","ember"],hp:123,atk:28,target:19},{name:"Scorched Woods",boss:2,trait:"mini",region:"Mosscrest",foes:["cinder","thicket","brook"],hp:144,atk:31,target:20},{name:"Root Temple",boss:2,trait:"root",region:"Mosscrest",foes:["thicket","fern","star"],hp:166,atk:34,target:22},{name:"Aurora Peak",region:"Northsail",foes:["aurora","kite","cinder"],hp:178,atk:36,target:22},{name:"Moon Lake",region:"Northsail",foes:["opal","aurora","thicket"],hp:197,atk:39,target:24},{name:"Stargate",boss:2,trait:"mini",region:"Northsail",foes:["star","opal","cinder"],hp:218,atk:43,target:25},{name:"Sky Guardian",boss:2,trait:"fury",region:"Northsail",foes:["thicket","aurora","eclipse"],hp:241,atk:46,target:27}]},Zv=hr.genetics,Yv=hr.mastery,Qv=hr.abilities,Jv=hr.academy});var Dh,Um,kh,zi,at,Or=nt(()=>{ec();nc();jl();Dh=Object.freeze([...Lh]),Um={voltclaw:["Voltclaw",0,"Assassin","Forked Spark","Live Current","The first hit deals 12% more damage."],ashdrift:["Ashdrift",0,"Controller","Drifting Haze","Soft Landing","Reduce the first hit taken by 10%."],cinderwing:["Cinderwing",1,"Bruiser","Coal Fan","Afterburn","A successful spell leaves a 4 HP burn for two turns."],duskfire:["Duskfire",2,"Mage","Black Flame","Last Light","Spells deal 18% more damage against a burning target."],nightveil:["Nightveil",0,"Controller","Ghostlight","Cold Shadow","Reduce incoming spell damage by 10%."],wraith:["Wraith",3,"Controller","Veil of Mists","Fade Away","The first strike below half health deals 40% less damage."],sunburst:["Sunburst",2,"Mage","Arc Flash","Solar Flare","A full focus bar boosts spell damage by 18%."],tempest:["Tempest",2,"Controller","Charged Cloud","Static Fog","A marked rival deals 18% less damage."],nightbolt:["Nightbolt",3,"Assassin","Silent Bolt","Night Hunt","Deal 24% more damage to a rival below half health."],brine:["Brinespark",1,"Healer","Salt Surge","Conductivity","When a spell lands, restore 8 HP to the weakest ally."],briar:["Briarthorn",2,"Tank","Thorn Ward","Backlash","Reflect 8 HP on the first direct hit each turn."],umbra:["Umbracrown",4,"Mage","Total Eclipse","Crown of Dusk","Spells against marked foes deal 25% more damage and restore 12 HP."]},kh=[["ember","Fire",106,"","Banked heat","Attack","One of the two flame keepers in your first nest."],["brook","Water",103,"","River sense","HP","A spring healer in your first nest."],["fern","Nature",110,"","Thick hide","HP","A guardian from the first grove in your nest."],["voltclaw","Electric",108,"","Quick paws","Attack","The striped hunter in your first nest."],["ashdrift","Smoke",104,"ember brook","Soft wings","HP","Cool a flame with river water. Catch the smoke before it clears."],["cinderwing","Fire Smoke",133,"ember ember","Hot ash","Attack","Bring together two different Embertails. One flame smoulders inside the other."],["duskfire","Fire Dark",159,"ember cinderwing","Night sight","Attack","Return the smoky flame to a pure flame. The embers turn black."],["nightveil","Dark",111,"ashdrift duskfire","Silent flight","Attack","Let pure smoke smother the last light in a black flame."],["wraith","Smoke Dark",198,"ashdrift nightveil","Mist walker","HP","Give the drifting smoke a shadow of its own."],["sunburst","Fire Electric",163,"ember voltclaw","Superheated","Attack","Send a striped hunter\u2019s spark through a living flame."],["tempest","Smoke Electric",155,"ashdrift voltclaw","Cloud runner","Attack","Charge a cloud of pure smoke with the striped hunter."],["nightbolt","Dark Electric",202,"nightveil voltclaw","Silent strike","Attack","Send a spark through the blue ghost flame of the night."],["brine","Water Electric",129,"brook voltclaw","Salt scales","HP","A river healer and a striped hunter cross paths in the surf."],["briar","Nature Dark",166,"fern nightveil","Barbed hide","HP","Grow thorns where the forest meets the blue ghost flame."],["umbra","Dark Smoke Electric",248,"wraith nightbolt","Eclipse bearer","Attack","Bind the ghost of the mist to the lightning that hunts after dusk."],["kite","Storm",131,"brook tempest","Tailwind","Attack","Rain falls when a river meets a charged cloud. Follow the wind."],["cinder","Fire Earth",139,"ember ashdrift","Copper scales","HP","Temper glowing ash in the heat of an Embertail."],["opal","Water Light",161,"brook brine","Pearl scales","HP","Let a river healer wash the salt from a charged pearl."],["thicket","Nature Earth",165,"fern sunroot","Rooted","HP","Return the sun-warmed roots to the first grove to grow a horned oak."],["aurora","Storm Light",207,"kite opal","Polar wind","Attack","Carry the light of a pearl into a thundercloud."],["star","Fire Light",246,"sunburst aurora","Starlight","Attack","Bring the sun\u2019s electric flare to the northern lights."],["sunroot","Nature Fire",134,"ember fern","Sun fed","HP","Warm the forest guardian with a little living fire."],["skytide","Water Storm",194,"brook kite","Rain caller","HP","Lift river water on the wings of a storm."],["jade","Water Nature",242,"brook orchid","Jade scales","HP","Bathe the dusk orchid in the first river until its scales turn to jade."],["puff","Water Smoke",105,"brook ashdrift","Bubble breath","Attack","Send smoke back over the river until it becomes a fine mist."],["sprig","Nature Water",108,"brook fern","Spring step","Attack","Water the first grove to wake its smallest sprout."],["flint","Earth Fire",137,"ember cinder","Basalt hide","HP","Heat the copper guardian in a pure flame until the rocks split."],["ribbon","Storm Fire",132,"ember kite","Wind dancer","Attack","Let the storm catch a flame and pull it into a ribbon."],["coral","Water Light",158,"brook opal","Reef call","HP","A river healer can make a moon pearl ring like a bell."],["acorn","Nature Earth",164,"fern thicket","Oak plates","HP","Bring the horned oak back to its first grove for shelter."],["candle","Fire Nature",130,"cinder fern","Wax coat","HP","A copper spark and leaves can keep a tiny flame alive."],["squall","Storm Earth",168,"kite cinder","Gust rider","Attack","Let a storm catch the edge of a copper shell."],["glacier","Ice Light",199,"opal aurora","Glacial shell","HP","Chill a moon pearl under the northern lights."],["orchid","Nature Light",201,"thicket opal","Night bloom","HP","A horned tree flowers when a moon pearl opens."],["comet","Fire Earth Light",252,"star cinder","Meteor core","Attack","Wrap a burning star in copper and cast it across the sky."],["eclipse","Storm Dark Light",255,"aurora kite","Night sky","HP","Fold the northern lights back into their first storm."]],zi=Object.freeze(kh.map(n=>n[0])),at=Object.freeze(Object.fromEntries(kh.map(([n,e,t,i,r,s,o],a)=>{let c=hr.dragons.find(w=>w.id===n),[l,u,h,f,m,g]=c?[c.name,tc[n][0],c.role,c.skill,c.passive.name,Eh(n)]:Um[n],x=Object.freeze(i?i.split(" "):[]),p=Object.freeze(e.split(" ")),d={Tank:.69,Bruiser:.57,Controller:.53,Mage:.41,Healer:.54,Assassin:.35}[h],M=(u+1)*(s==="HP"?4:1),b=Math.round(2*t*d)+(s==="HP"?M:0),_=Math.round(t*(1-d)/2)+(s==="Attack"?M:0);return[n,Object.freeze({id:n,no:a+1,name:l,tier:u,rarity:Dh[u],elements:p,role:h,skill:f,trait:r,traitStat:s,traitBonus:M,passive:m,effect:g,power:t,hp:b,attack:_,parents:x,hint:o})]})))});function Nm(n,e){return!zs.has(n)||!zs.has(e)?null:ic.get(Nh(n,e))??null}function Fm(){return{version:2,roster:rc.map((e,t)=>({id:t+1,species:e,parents:[],generation:0}))}}function Uh(n,e){if(!Number.isSafeInteger(e)||e<1||e>n.roster.length)return null;let t=n.roster[e-1];return t?.id!==e||!zs.has(t.species)||!Number.isSafeInteger(t.generation)||t.generation<0?null:t}function Bm(n,e,t){if(!Fh(n)||e===t)return null;let i=Uh(n,e),r=Uh(n,t);if(!i||!r)return null;let s=Nm(i.species,r.species);return s?{id:n.roster.length+1,species:s,parents:[Math.min(e,t),Math.max(e,t)],generation:1+Math.max(i.generation,r.generation)}:null}function Bh(n){let e=Fm();try{let t=typeof n=="string"?JSON.parse(n):n;if(!Fh(t))return e;for(let i of e.roster){let r=t.roster[i.id-1];if(r?.id!==i.id||r.species!==i.species||!Array.isArray(r.parents)||r.parents.length)return e}for(let i=rc.length;i<t.roster.length;i++){let r=t.roster[i];if(r?.id!==i+1||!Array.isArray(r.parents)||r.parents.length!==2)break;let s=Bm(e,r.parents[0],r.parents[1]);if(!s||r.species!==s.species)break;e.roster.push(s)}}catch{}return e}var rc,zs,Nh,ic,Fh,Oh=nt(()=>{Or();rc=["ember","ember","brook","fern","voltclaw"],zs=new Set(zi),Nh=(n,e)=>JSON.stringify(n<e?[n,e]:[e,n]),ic=new Map;for(let n of zi){let{parents:e}=at[n];if(!e.length)continue;let[t,i]=e,r=Nh(t,i);if(e.length!==2||!zs.has(t)||!zs.has(i)||ic.has(r))throw new Error("Invalid or duplicate family recipe for "+n);ic.set(r,n)}Fh=n=>n?.version===2&&Array.isArray(n.roster)&&n.roster.length>=rc.length});function zh(n,e){if(n.physical)return 1;let t=at[e.id].elements,i=n.element,r=t.some(o=>No[i]?.includes(o)),s=t.some(o=>o===i||No[o]?.includes(i));return r===s?1:r?sc:oc}function Fo(n,e){if(!n?.hp)return!1;if(!e)return!0;let t=at[n.id].elements;return(!e.only||t.some(i=>e.only.includes(i)))&&!t.some(i=>e.except?.includes(i))}function Vh(n,e,t){if(!t)return[];let i=n.map((r,s)=>s).filter(r=>r!==e&&Fo(n[r],t.filter));return t.mode==="weakest"?i.sort((r,s)=>n[r].hp-n[s].hp).slice(0,1):i}var sc,oc,No,ac=nt(()=>{Or();sc=1.45,oc=.76,No=Object.freeze({Fire:["Nature"],Nature:["Electric"],Electric:["Water","Dark"],Water:["Fire"],Dark:["Smoke"],Smoke:["Nature"]})});function An(n){if(!fr.includes(n))throw new RangeError("Unknown arena species");return Bo[n]}function Gh(n){let{hp:e,attack:t}=An(n);return{id:n,hp:e,max:e,attack:t,focus:1,mark:null,burn:0,ticks:0,haze:!1,ward:0,veil:0,dodge:!1,struck:!1,hit:!1,faded:!1}}function Oo(n=["ember","brook","voltclaw"],e=0){if(!Number.isInteger(e)||!Mi[e])throw new RangeError("Unknown arena");if(!Array.isArray(n)||n.length!==3||new Set(n).size!==3||![...n].every(t=>fr.includes(t)))throw new RangeError("Pick three different arena species");return{teams:[n.map(Gh),Mi[e].foes.map(Gh)],arena:e,turn:0,winner:null}}function hc(n){if(!n.hp)return[];let e=[],t=(i,r)=>e.push({name:i,desc:r});return n.mark&&t(n.mark+" mark","The next spell gains 20% damage or triggers a combo."),n.ticks&&t("Burn","Lose "+n.burn+" HP after each action by your team. "+n.ticks+" left."),n.dodge&&t("Dodge","Avoid the next direct hit and its effects."),n.haze&&t("Haze","Next attack deals half damage."),n.ward&&t("Ward","Block "+n.ward+"% of the next hit."),n.veil&&t("Veil","Block "+n.veil+"% of the next spell."),e}function qh(n,e,t){let i=n?.teams?.[t]?.[e?.actor],r=n?.teams?.[1-t]?.[e?.target];return n?.winner===null&&Number.isInteger(e?.actor)&&Number.isInteger(e.target)&&Vs.includes(e.move)&&i?.hp>0&&Fo(r,Bo[i.id].moves[e.move].filter)&&i.focus>=Bo[i.id].moves[e.move].cost}function zr(n,e){return!!qh(n,e,0)}function qm(n){let e=n.teams.map(t=>t.some(i=>i.hp));return!e[0]||!e[1]?e[0]?0:e[1]?1:2:null}function Zm(n){if(!n||n.winner!==null)return null;let[e,t]=n.teams,i=n.turn,r=ri(t),s=ri(e);if(!r.length||!s.length)return null;if(n.arena===0){let u=r[i%r.length],h=s[(i+1)%s.length],f=t[u],m=f.focus>=3?"ultimate":f.focus&&i%2?"skill":"attack";return{actor:u,target:h,move:m}}if(n.arena===1){let u=r[Math.floor(i/2)%r.length],h=s[Math.floor(i/2)%s.length],f=t[u];return{actor:u,target:h,move:i%6===2?"attack":f.focus>=3?"ultimate":f.focus&&e[h].mark?"skill":"mark"}}let o=s.sort((u,h)=>+!!e[h].mark-+!!e[u].mark||e[u].hp-e[h].hp)[0],a=r.find(u=>t[u].focus===3);if(a!==void 0)return{actor:a,target:o,move:"ultimate"};let c=r.find(u=>t[u].id==="nightbolt");if(c!==void 0&&e[o].hp<=t[c].attack*1.24)return{actor:c,target:o,move:"attack"};if(t[r[0]].id==="wraith"&&t[r[0]].focus)return{actor:r[0],target:o,move:"skill"};let l=r.find(u=>t[u].focus&&e[o].mark);return l!==void 0?{actor:l,target:o,move:"skill"}:{actor:r[i%r.length],target:o,move:"mark"}}function Wh(n,e,{actor:t,target:i,move:r}){let s=Vm(n),o=s.teams[e],a=s.teams[1-e],c=o[t],l=c.id,u=Bo[l].moves[r],h=Wm(r),f=r==="ultimate",m=[],g={side:e,actor:t,target:i,move:r,after:s,events:m},x=(y,A,C,R=0)=>m.push({side:y,index:A,delta:R,label:C}),p=()=>x(e,t,at[l].passive),d=(y,A,C)=>{let R=o[y];if(!R?.hp)return;let D=Math.min(A,cc(R));D&&(R.hp+=D,x(e,y,C,D))},M=(y,A,C,R,D)=>{let N=s.teams[y][A],U=Math.min(N.hp,Math.max(1,Math.round(C)));return N.hp-=U,x(y,A,R,-U),D!==void 0&&(m[m.length-1].factor=D),U},b=y=>{a[y]?.hp&&!a[y].haze&&(a[y].haze=!0,x(1-e,y,"Haze"))},_=(y,A,C)=>{for(let R of ri(o))o[R][y]<A&&(o[R][y]=A,x(e,R,C))};c.focus=Math.min(3,c.focus+(r==="attack"?1:r==="mark"?2:-u.cost));let w=c.haze;w&&(c.haze=!1,x(e,t,"Haze"));function E(y,A,C,R=!1){let D=a[y];if(!D?.hp)return 0;let N=$=>x(1-e,y,$);if(D.dodge)return D.dodge=!1,N("Dodge"),0;let U=R&&h&&D.mark,z=A;w&&(z*=.5),l==="ember"&&c.hp*2<=c.max&&(z*=1.22,p()),l==="voltclaw"&&!c.struck&&(z*=1.12,p()),l==="nightbolt"&&lc(D)&&(z*=1.24,p()),l==="duskfire"&&h&&D.ticks&&(z*=1.18,p()),l==="umbra"&&U&&(z*=1.25,p()),c.struck=!0,U&&(g.combo=Om.get(Xh(U,u.element))||"Mark burst",z*=g.combo==="Steam Burst"?1.5:1.2,D.mark=null);let F=1;D.id==="fern"&&(F*=.82,N(at.fern.passive)),D.id==="ashdrift"&&!D.hit&&(F*=.9,N(at.ashdrift.passive)),D.id==="nightveil"&&h&&(F*=.9,N(at.nightveil.passive)),D.id==="wraith"&&lc(D)&&!D.faded&&(F*=.6,D.faded=!0,N(at.wraith.passive)),D.hit=!0,D.ward&&(F*=1-D.ward/100,D.ward=0,N("Ward")),D.veil&&h&&(F*=1-D.veil/100,D.veil=0,N("Veil"));let X=zh(u,D),W=M(1-e,y,z*F*X,C,X);if(l==="umbra"&&U&&d(t,12,at.umbra.passive),!D.hp)return l==="nightbolt"&&r==="skill"&&(c.focus++,x(e,t,"+1 focus")),W;if(r==="mark"&&(D.mark=u.element,N(u.element+" mark")),h){let $=l==="ember"?f?10:6:l==="cinderwing"?4:l==="duskfire"&&f?7:0;$&&(D.burn=$,D.ticks=2,N(l==="cinderwing"?at[l].passive:"Burn")),l==="duskfire"&&!f&&D.ticks&&(D.ticks++,N("+1 burn")),R&&(l==="ashdrift"||l==="wraith"&&f)&&b(y)}return W}let L=l==="nightbolt"&&f&&lc(a[i])?16:0,P=E(i,c.attack*u.power+L,"",!0),v=ri(a).filter(y=>y!==i);if(h){if(l==="brook"){for(let R of ri(o))o[R].ticks&&(o[R].burn=o[R].ticks=0,x(e,R,"Cleanse"));if(d(Gm(o),14,at[l].passive),f)for(let R of ri(o))d(R,12,u.name)}l==="fern"&&_("ward",f?55:30,"Ward"),l==="nightveil"&&_("veil",f?80:50,"Veil"),l==="wraith"&&!c.dodge&&(!c.mark||f)&&(c.dodge=!0,x(e,t,"Dodge")),l==="umbra"&&d(t,Math.min(P,f?18:10),"Drain");let y=u.spread,A=Vh(a,i,y),C=Hm(a,i);for(let R of v){let D=A.includes(R);D&&y.status==="Haze"&&b(R);let N=g.combo==="Flashover"?8:g.combo==="Shock"&&R===C?16:0,U=N+(D&&y.scale?y.scale*c.attack:0);y?.filter&&!Fo(a[R],y.filter)&&m.push({side:1-e,index:R,label:"Immune",blocked:y.status||"spread",delta:0}),U&&E(R,U,N?g.combo:y.mode==="weakest"?"Chain":"Splash")}if(g.combo==="Blackout"&&b(i),g.combo==="Bloom")for(let R of ri(o))d(R,10,"Bloom")}for(let y of ri(o)){let A=o[y];A.ticks&&(M(e,y,A.burn,"Burn"),--A.ticks||(A.burn=0))}return s.winner=qm(s),g}function Vr(n,e){if(!zr(n,e))return null;let t=Zm(n),i=Wh(n,0,e),r=[i];qh(i.after,t,1)&&r.push(Wh(i.after,1,t));let s=r.at(-1).after;return s.turn++,s.turn>=Xm&&s.winner===null&&(s.winner=2),{after:s,beats:r}}var fr,Vs,Mi,uc,Xh,Om,zm,Hh,Bo,Vm,ri,cc,Hm,Gm,lc,Wm,Xm,fc=nt(()=>{Or();ac();fr=Object.freeze(["ember","brook","fern","voltclaw","ashdrift","cinderwing","duskfire","nightveil","wraith","nightbolt","umbra"]),Vs=Object.freeze(["attack","mark","skill","ultimate"]),Mi=[{name:"Sunlit Grove",foes:["fern","ashdrift","cinderwing"],hint:"Mark with Water, then cast Electric for a chain hit."},{name:"Phantom Falls",foes:["duskfire","nightveil","wraith"],hint:"Break mist with a free Strike. Use spells after the dodge."},{name:"Eclipse Peak",foes:["umbra","wraith","nightbolt"],hint:"Watch the next attacker. Knock them out to cancel their turn."}],uc=[{name:"Steam Burst",elements:["Fire","Water"],desc:"Deal 50% extra damage."},{name:"Flashover",elements:["Fire","Smoke"],desc:"Deal 20% more damage. Add 8 base damage to each other foe."},{name:"Shock",elements:["Water","Electric"],desc:"Deal 20% more damage. Chain 16 base damage to one other foe."},{name:"Blackout",elements:["Smoke","Dark"],desc:"Deal 20% more damage. Haze halves their next hit."},{name:"Bloom",elements:["Water","Nature"],desc:"Deal 20% more damage. Heal each ally by 10."}],Xh=(n,e)=>[n,e].sort().join("/"),Om=new Map(uc.map(n=>[Xh(...n.elements),n.name])),zm={ember:["Fire",1.18,"Burn for 6 HP twice.","Phoenix Flare","Fire",1.93,"Burn for 10 HP twice."],brook:["Water",1.16,"Wash burns off all allies.","Spring Surge","Water",1.6,"Heal each ally by 12. Clear all burns."],fern:["Nature",1.23,"Cut the next hit on each ally by 30%.","Wild Rampart","Nature",1.86,"Cut the next hit on each ally by 55%."],voltclaw:["Electric",1.12,"Chain 50% attack to one other foe.","Sky Breaker","Electric",1.58,"Chain 60% attack to both other foes."],ashdrift:["Smoke",1.13,"Haze halves the target\u2019s next hit.","Smoke Screen","Smoke",1.68,"Haze the target and all other rivals without Smoke."],cinderwing:["Smoke",1.08,"Hit one other foe for 40% attack.","Cinderstorm","Fire",1.5,"Hit both others for 50% attack."],duskfire:["Fire",1.36,"Extend an existing burn by one tick.","Obsidian Pyre","Dark",2.01,"Black fire burns for 7 HP twice."],nightveil:["Dark",1.18,"Cut the next spell on each ally by 50%.","Phantom Tide","Dark",1.78,"Cut the next spell on each ally by 80%."],wraith:["Smoke",1,"Dodge the next hit if Wraith is unmarked.","Moon Mirage","Dark",1.65,"Dodge even while marked. Haze the target."],nightbolt:["Dark",1.31,"Knock out a foe to refund 1 focus.","Thunder Hunt","Electric",1.97,"Deal 16 extra to a foe below half HP."],umbra:["Dark",1.19,"Drain up to 10 HP from the target.","Total Eclipse","Dark",1.55,"Drain up to 18 HP. Both others take 45% attack."]},Hh={voltclaw:{skill:{mode:"weakest",scale:.5},ultimate:{mode:"all",scale:.6}},cinderwing:{skill:{mode:"weakest",scale:.4},ultimate:{mode:"all",scale:.5}},umbra:{ultimate:{mode:"all",scale:.45}},ashdrift:{ultimate:{mode:"all",status:"Haze",filter:{except:["Smoke"]}}}},Bo=Object.fromEntries(fr.map(n=>{let e=at[n],t=108/e.power,i=e.traitStat==="HP"?e.traitBonus:0,r=e.traitStat==="Attack"?e.traitBonus:0,s=67+Math.round(.57*(e.hp-i)*t)+i,o=16+Math.round(.5*(e.attack-r)*t)+r,[a,c,l,u,h,f,m]=zm[n],g={attack:{name:"Strike",desc:"Gain 1 focus. Physical hit.",cost:0,element:e.elements[0],power:1,physical:!0},mark:{name:"Mark",desc:"Gain 2 focus. Mark for the next spell to hit 20% harder or trigger a combo.",cost:0,element:e.elements[0],power:.65},skill:{name:n==="umbra"?"Dark Siphon":e.skill,element:a,power:c,desc:l,cost:1,spread:Hh[n]?.skill},ultimate:{name:u,desc:m,cost:3,element:h,power:f,spread:Hh[n]?.ultimate}};return Object.values(g).forEach(Object.freeze),[n,Object.freeze({hp:s,attack:o,moves:Object.freeze(g)})]}));Vm=n=>({...n,teams:n.teams.map(e=>e.map(t=>({...t})))});ri=n=>[0,1,2].filter(e=>n[e].hp),cc=n=>n.max-n.hp,Hm=(n,e)=>ri(n).filter(t=>t!==e).sort((t,i)=>n[t].hp-n[i].hp)[0],Gm=n=>ri(n).sort((e,t)=>cc(n[t])-cc(n[e]))[0],lc=n=>n.hp*2<n.max,Wm=n=>n==="skill"||n==="ultimate",Xm=30});function Zh(n,e,t){let{min:i,max:r}=Math,s=t-e,o=(e+t)/2,a=n/2,c=s>=n*.92,l=[[],[]],u=[],h,f=(m,g,x)=>({x:m,y:g,w:x});if(c){h=i(n*.192,s*.138,89),h=r(44,h);let m=i(h*1.18,n*.24);for(let _=0;_<4;_++)u.push({x:a+m*(_-1.5),y:o+(_===0||_===3?.122:-.103)*h});let g=i(n*.444,s*.252,248),x=i(n*.297,s*.185,176),p=i(n*.324,g*.997),d=s-h,M=i(20,Math.max(0,(d-360)*.066)),b=g*.81+h*.5;l[0].push(f(a,o+b+M*.64,g)),l[1].push(f(a,o-.59*h-g*.22-35-M*.2,g));for(let _ of[-1,1])l[0].push(f(a+_*p,t-x*.225-30-M*.22,x)),l[1].push(f(a+_*p,e+.806*x+3+M*.34,x))}else{h=r(44,i(s*.216,n*.095,82));let m=i(s*.246,h*1.18);for(let b=0;b<4;b++)u.push({x:a+(b===0||b===3?-.125:.15)*h,y:o+(b-1.5)*m});let g=i(n*.5,s*1.48,725),x=i(g*.51,s*.59,264),p=i(g*.365,s*.39,185),d=i(g*.48,r(h*.68+x*.48,g*.39)),M=i(g*.795,g-p*.535);for(let b of[0,1]){let _=b?1:-1;l[b]=[f(a+_*d,o+x*.24,x),f(a+_*M,o-s*.259+p*.265,p),f(a+_*M,o+s*.236+p*.265,p)]}}return{seats:l,belt:u,tall:c,size:h,width:n,top:e,bottom:t,mid:o}}var Yh=nt(()=>{});function Ym([n,e]){let t=e.map((i,r)=>'<stop offset="'+r/(e.length-1)+'" stop-color="#'+i+'"/>');return'<linearGradient id="a5-paint-'+n+'" x1="36%" y1="0%" x2="56%" y2="100%">'+t.join("")+"</linearGradient>"}function zo(n){let e=String(n).toLowerCase();return Object.hasOwn($h,e)?'<svg class="glyph" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><use href="#a5-icon-'+e+'"/></svg>':""}var Ze,dc,Qh,Jh,te,Hr,En,Hs,Ft,$h,Kh,jh=nt(()=>{Ze="#101c39",dc={gold:["ffffe5","ffe969","ffac24","bc5007"],metal:["fff","d9fff9","73cfff","5983c6"],flame:["ffef4c","ff9d0b","ff4117","be0d36"],heat:["fffdec","fff24e","ffac04"],ruby:["ffbb75","ff574c","eb205d","9f0b4c"],tide:["bfffff","41f6fd","2198ef","2347a5"],foam:["fff","adfff8","39d8ff"],sprout:["f3ff98","b3f52e","51cd28","098261"],fern:["a0f587","43c741","00845c"],flash:["fffde5","fff77b","ffcf13","ff7800"],ash:["fff4e4","ebdffd","a0a3cc","625b92"],shade:["c1adf8","8360cb","3d2f7c","151633"],night:["b0afff","755cef","4c2799","2f1853"],soul:["ffffff","7fffee","3bddff","5570f0"],prism:["ffe4c5","ff8af5","c143f4","7533ac"]};Qh=n=>Object.hasOwn(dc,n)?"url(#a5-paint-"+n+") #"+dc[n][1]:n,Jh=(n,e,t)=>'fill="'+Qh(n)+'" stroke="'+(e?Qh(e):"none")+'" stroke-width="'+t+'"',te=(n,e,t,i=3.2)=>'<path d="'+n+'" '+Jh(e,t,i)+"/>",Hr=(n,e,t=2)=>te(n,"none",e,t),En=(n,e,t,i,r,s=3.2)=>'<circle cx="'+n+'" cy="'+e+'" r="'+t+'" '+Jh(i,r,s)+"/>",Hs=n=>n+'<g transform="translate(64 0) scale(-1 1)">'+n+"</g>",Ft=(n,e,t,i="#fff")=>'<g transform="translate('+n+" "+e+") scale("+t/8+')">'+te("M0-8Q1-1 7 0Q1 1 0 8Q-1 1-7 0Q-1-1 0-8Z",i)+"</g>",$h={attack:te("M13 51L9 47L21 34L30 43L17 55Z","night",Ze)+Hr("M12 46L18 51M16 42L22 47","#ffcf5a",2.5)+En(10,54,6.8,"gold",Ze)+En(10,54,3,"tide","#643c42",1.5)+te("M17 34L42 9L60 4L55 22L30 47Z","metal",Ze)+te("M21 34L43 11L57 7L23 40Z","#fff")+te("M24 40L57 7L50 21L29 44Z","#5380c0")+te("M30 38L57 7L50 21Z","#9ce5ff")+te("M9 30L19 27L24 34L30 40L37 45L34 55L28 48L16 36Z","gold",Ze)+Hr("M13 30L18 30L21 34M31 43L34 46","#fffbd2",2.3)+te("M17 40L18 33L26 31L33 38L31 46L24 47Z","gold","#41243e",2.3)+te("M20 39L25 34L30 39L25 44Z","tide","#304878",1.7)+Ft(43,13,7.5),mark:En(32,32,24,"ruby",Ze)+En(32,32,18,"metal","#93223e",1.7)+En(32,32,12,"ruby","#5b2241",2)+En(32,32,5,"flash")+Hr("M20 15Q25 11 34 11M45 48L48 45","#ffecc5",2.5)+[0,90,180,270].map(n=>'<g transform="rotate('+n+' 32 32)">'+te("M27 4L37 4L35 14L32 21L29 14Z","gold",Ze,2.8)+te("M29 6L32 6V16Z","#fff")+"</g>").join(""),fire:te("M29 3C30 16 7 23 8 40C8 53 20 61 32 61C48 61 59 48 56 34Q55 27 50 22Q50 32 44 34C50 18 38 8 29 3Z","flame",Ze)+te("M32 8C32 19 13 26 12 42C11 30 31 19 29 8Z","#fff399")+te("M33 20C36 30 15 34 18 47C20 57 32 61 41 55Q51 49 50 39Q45 45 39 44C43 32 38 25 33 20Z","heat")+te("M32 37C30 43 24 44 26 51C29 58 40 54 38 48Q36 43 32 37Z","#fffde1")+te("M12 11Q9 14 10 21Q18 17 17 8Z","heat",Ze,2.4),water:te("M32 3C24 17 8 26 9 40C9 53 19 61 32 61C46 61 57 52 55 37C54 26 40 15 32 3Z","tide",Ze)+te("M32 8C28 17 12 28 13 40C16 33 29 26 32 8Z","#e7fffe")+te("M14 44C22 52 32 50 40 44Q47 39 51 29C55 44 47 56 32 57Q18 56 14 44Z","foam")+te("M18 48C29 56 41 49 49 42Q44 54 32 54Q24 54 18 48Z","#fff")+Hr("M23 28Q19 32 19 36","#fff",5.6)+En(26,22,2.2,"#fff")+Ft(43,39,6),nature:te("M6 59L10 45C1 14 28 11 57 5Q57 63 18 52L11 61Z","sprout",Ze)+te("M16 45Q37 25 52 13Q42 60 16 45Z","fern")+te("M13 38C16 17 37 19 52 9Q11 15 13 38Z","#fff6a9")+te("M8 58Q16 33 48 15Q23 36 12 58Z","#fff1a2","#194e44",1.8)+te("M19 37Q18 30 23 25L23 34ZM25 40Q33 38 39 33Q37 40 25 40Z","#fff698")+Ft(41,14,6.4),electric:te("M35 4H56L39 24H57L14 61L24 38H6Z","gold",Ze,3.8)+te("M36 7H49L29 29H46L20 53L28 35H12Z","flash")+te("M36 7H49L40 10L12 35Z","#fff")+te("M31 30L46 28L22 50Z","#ffffae")+te("M14 11L21 10L17 18L10 21Z","heat",Ze,2)+te("M44 48L53 43L51 52L41 56Z","heat",Ze,2),smoke:te("M12 48C-1 39 3 24 16 23C17 9 34 3 44 14Q56 12 57 24Q65 35 54 44Q59 58 44 58Q28 57 10 59Q19 56 20 50Z","ash",Ze)+te("M9 40Q10 29 20 29C33 30 25 44 20 38C22 45 34 41 32 33C29 20 9 21 9 40Z","#fff")+te("M21 22C23 10 38 10 41 18C46 18 52 18 52 26Q47 19 39 23Q35 13 21 22Z","#fffaf1")+te("M52 39C49 48 39 47 35 42Q31 50 22 49Q26 55 15 57C24 54 33 54 42 55Q55 56 52 45L55 42Z","#68669f")+te("M54 32C56 40 46 47 39 42C29 37 36 23 45 27Q51 30 47 35Q46 30 42 32Q38 37 45 39Q51 39 54 32Z","#fff")+te("M26 51Q39 53 45 48Q45 53 26 51Z","#d1dbff"),dark:te("M36 5Q10 6 6 30C3 48 21 62 37 59Q54 56 60 39C35 51 17 22 36 5Z","shade",Ze)+te("M28 9C13 12 5 32 13 43Q9 28 22 20Q24 13 28 9Z","#c1ecff")+te("M26 13C13 36 41 57 56 43C37 49 19 31 26 13Z","soul")+te("M43 5Q44 19 57 21Q44 22 43 35Q41 22 30 21Q41 19 43 5Z","soul",Ze,2.6)+Ft(43,20,7.5)+Ft(54,31,4)+Ft(22,46,5.8),ember:Hs(te("M31 32C24 19 13 24 4 5Q2 20 12 29L4 25Q7 37 18 40L11 41Q18 51 29 47L36 37Z","flame",Ze,3)+te("M7 13Q11 28 26 32L13 24Q16 29 28 38Q17 37 11 32Q18 42 32 42Q27 25 22 24Q13 21 7 13Z","heat"))+te("M26 38Q21 30 29 21L24 13L34 18Q41 16 43 23L37 24C31 32 47 38 33 60C33 53 24 55 22 47Z","flame",Ze,2.8)+te("M30 26Q29 35 38 39L33 54L25 43Q30 43 30 26Z","heat")+te("M32 19L37 21L35 23Z",Ze)+Ft(32,42,7),brook:te("M32 7C18 24 6 28 6 41C6 53 18 60 32 60C45 60 58 55 58 42C58 29 45 25 32 7Z","tide",Ze)+Hs(te("M31 55Q9 56 5 41Q15 48 17 42Q7 37 4 24Q13 29 22 25L34 38Z","tide",Ze,2.5)+te("M7 28Q13 33 21 29L25 44Q11 40 7 28Z","foam")+te("M11 47Q22 51 29 46L30 53Q17 54 11 47Z","#caffff"))+te("M25 11H39V22H49V35H39V46H25V35H15V22H25Z","foam","#124680",3)+te("M28 14H36V25H46V30H18V25H28Z","#fff")+Ft(20,14,6,"#e8fff8"),fern:te("M6 15L32 4L58 15Q56 47 32 61Q8 47 6 15Z","gold",Ze,3.8)+te("M12 18L32 10L52 18Q48 44 32 54Q16 44 12 18Z","fern","#503736",2.8)+te("M32 12L50 20Q45 42 32 53Z","#116959")+te("M32 47Q22 39 19 39L15 25Q25 26 28 35Q20 24 32 14Q44 24 36 35Q39 26 49 25L45 39Q42 39 32 47Z","sprout","#154f42",2.5)+te("M32 15Q30 26 32 43Q22 25 32 15Z","#fffcc2")+Hs(te("M16 27Q19 36 30 40Q25 32 16 27Z","#cfff69"))+Hr("M9 16L30 7M55 16L53 27","#fff7d0",2.4)+Ft(16,14,6),voltclaw:te("M14 37C2 39 0 19 13 18C13 0 35 0 41 12Q56 9 56 24Q64 34 53 40L18 40Z","shade",Ze)+te("M7 27Q7 19 17 21C14 10 33 2 39 16Q22 11 23 26Q14 27 12 35Z","metal")+te("M25 11L46 8L35 25L59 18L45 32L55 36L41 55L42 42L34 42L18 61L23 42L5 50L15 30L21 34L17 39L27 34L17 31Z","gold",Ze,3)+te("M29 14L40 12L30 29L47 24L27 43L25 38L33 32L22 29Z","flash")+te("M29 15L35 14L27 29L22 29Z","#fff")+Ft(33,31,8),ashdrift:te("M3 31C18 6 46 6 61 31Q31 63 3 31Z","ash",Ze)+En(32,29,15,"shade",Ze,2.5)+En(32,29,8,"#2c2043")+te("M8 28Q28 14 54 25Q28 5 8 28Z","#fff3cf")+Ft(27,23,6.5)+te("M5 53Q8 46 20 45L7 40Q20 40 26 35Q32 30 38 33Q56 33 59 19C64 43 45 37 42 44L56 44Q52 49 43 50Q39 58 26 55Q13 51 5 53Z","ash",Ze,3)+te("M16 41Q28 41 34 36Q43 38 53 33Q50 39 36 40Q27 44 16 41Z","#fff")+te("M16 48Q37 50 46 45Q39 53 16 48Z","#f7eefe"),cinderwing:te("M4 42Q4 22 38 7L31 20L60 4L51 31L46 26L41 44Q36 61 19 60C9 59 3 52 4 42Z","flame",Ze)+te("M9 36L29 17L24 30L55 11L35 40L13 52Z","heat")+te("M12 31L25 28L36 35L34 48L24 56L12 53L7 42Z","shade","#712136",2.5)+te("M9 43L13 33L24 30L19 39Z","ruby")+te("M24 31L33 36L28 43L21 39Z","#ffc255")+te("M8 43L18 40L23 53L13 52Z","#6d2745")+Hr("M9 43L19 39L23 30M19 39L27 44L24 54M27 44L34 41","#ff9734",2.3)+te("M45 49L60 31L53 52L43 57Z","flame",Ze,2.6)+te("M7 17L22 6L10 24L5 24Z","heat",Ze,2.5)+Ft(26,30,6),duskfire:te("M15 50C4 42 3 28 11 16Q12 25 19 28Q14 13 36 3Q31 9 40 18Q47 25 43 34Q51 29 51 16C66 37 52 55 40 56Z","ruby",Ze,3.6)+te("M17 45Q9 38 11 26Q15 34 26 36Q16 23 31 12C26 24 43 26 38 40Q48 38 54 28Q55 41 44 49Z","heat")+te("M17 43L32 20L47 43L43 53L32 61L20 54Z","shade",Ze,2.8)+te("M32 23L32 45L18 43Z","prism")+te("M32 23L46 43L32 46Z","#3e214f")+te("M20 45L32 46L33 58Z","#5e3479")+te("M32 23L31 42L27 43Z","#ffbac3")+Ft(28,32,6),nightveil:te("M8 15L32 6L56 15Q56 46 32 60Q8 46 8 15Z","soul",Ze,3.5)+te("M14 18L32 12L50 18Q48 43 32 54Q16 43 14 18Z","night","#274579",2.5)+te("M32 14L49 19Q46 41 32 52Z","#251e4e")+te("M30 45C21 42 14 36 21 24Q21 31 26 32Q24 21 36 16Q33 21 39 26Q44 33 39 38Q44 38 44 30Q48 42 30 45Z","soul")+te("M32 23Q32 27 29 32Q27 37 33 41Q38 34 32 23Z","#fff")+Hs(te("M17 49C6 44 2 35 4 26L14 33L10 35Q12 42 17 49Z","soul",Ze,2.5))+Ft(15,17,6),wraith:te("M41 6C18 2 3 18 4 35Q8 62 40 58C53 55 61 41 59 30Q43 47 30 32Q20 18 41 6Z","night",Ze)+te("M31 8C10 14 19 34 27 36C6 32 9 13 31 8Z","soul")+te("M54 9Q56 15 62 16Q56 17 54 26Q52 17 46 16Q53 14 54 9Z","prism",Ze,2)+te("M35 13Q37 23 54 27C58 36 50 49 40 50L34 57L28 50Q11 46 14 26Q28 26 35 13Z","shade",Ze,2.8)+te("M35 17Q30 29 18 30Q30 29 34 40Q38 29 51 28Q38 26 35 17Z","prism")+te("M17 30Q25 31 32 38L30 42Q21 43 17 30ZM51 30Q40 31 36 38L38 42Q46 43 51 30Z","soul",Ze,1.8)+Ft(35,26,6),nightbolt:Hs(te("M28 20Q14 18 4 9C6 31 12 36 19 36L9 37Q12 45 24 48L36 35Z","night",Ze)+te("M7 15Q13 25 29 25L30 34Q16 31 7 15Z","prism")+te("M10 25Q20 34 29 34L28 40Q14 34 10 25Z","#a387ff"))+te("M32 5L49 4L36 25L47 23L20 61L26 37L17 39Z","flash",Ze,3.4)+te("M33 7L44 6L27 29L21 35Z","#fff")+te("M27 48L32 34L41 28Z","#fffabd")+Ft(33,21,6),umbra:te("M32 2L40 13L53 10L51 25L62 32L51 40L53 53L40 51L32 62L24 51L11 53L13 40L2 32L13 25L11 10L24 13Z","flash",Ze,3)+En(32,32,21,"gold","#ae4c2e",1.5)+En(32,32,18.5,"prism","#fff3ad",2.3)+En(34,30,16,"#2a154b")+te("M18 31Q24 10 43 18Q31 12 24 19Q19 22 18 31Z","#f3c4ff")+te("M15 34Q23 56 46 47Q22 62 15 34Z","#fff3b2")+te("M32 21L38 31L32 42L26 31Z","prism","#fdf3b4",1.8)+te("M32 23L32 33L27 31Z","#fff9df")+Ft(18,46,8)+Ft(45,16,5)},Kh='<svg aria-hidden="true" focusable="false" width="0" height="0" style="position:absolute;width:0;height:0;pointer-events:none"><defs>'+Object.entries(dc).map(Ym).join("")+Object.entries($h).map(([n,e])=>'<g id="a5-icon-'+n+'" stroke-linecap="round" stroke-linejoin="round">'+e+"</g>").join("")+"</defs></svg>"});function gs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[i&255]+Ht[i>>8&255]+Ht[i>>16&255]+Ht[i>>24&255]).toLowerCase()}function Je(n,e,t){return Math.max(e,Math.min(t,n))}function cu(n,e){return(n%e+e)%e}function Qm(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Jm(n,e,t){return n!==e?(t-n)/(e-n):0}function Ys(n,e,t){return(1-t)*n+t*e}function $m(n,e,t,i){return Ys(n,e,1-Math.exp(-t*i))}function Km(n,e=1){return e-Math.abs(cu(n,e*2)-e)}function jm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function e0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function t0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function n0(n,e){return n+Math.random()*(e-n)}function i0(n){return n*(.5-Math.random())}function r0(n){n!==void 0&&(ef=n);let e=ef+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function s0(n){return n*Zs}function o0(n){return n*rs}function a0(n){return(n&n-1)===0&&n!==0}function l0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function c0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function u0(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),u=o((e+i)/2),h=s((e-i)/2),f=o((e-i)/2),m=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*u,c*h,c*f,a*l);break;case"YZY":n.set(c*f,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*f,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*m,a*l);break;case"YXY":n.set(c*m,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*m,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ts(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Yt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function hu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ks(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function od(){let n=Ks("canvas");return n.style.display="block",n}function ss(n){n in nf||(nf[n]=!0,console.warn(n))}function ad(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function h0(){let n={enabled:!0,workingColorSpace:vr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===lt&&(r.r=Ci(r.r),r.g=Ci(r.g),r.b=Ci(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===lt&&(r.r=ns(r.r),r.g=ns(r.g),r.b=ns(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Di?Js:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ss("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ss("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[vr]:{primaries:e,whitePoint:i,transfer:Js,toXYZ:rf,fromXYZ:sf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:e,whitePoint:i,transfer:lt,toXYZ:rf,fromXYZ:sf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),n}function Ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ns(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function gc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?fa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function _c(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){pr.fromArray(n,s);let a=r.x*Math.abs(pr.x)+r.y*Math.abs(pr.y)+r.z*Math.abs(pr.z),c=e.dot(pr),l=t.dot(pr),u=i.dot(pr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}function Lc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function w0(n,e,t,i,r,s,o,a){let c;if(e.side===Jt?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Ri,a),c===null)return null;ta.copy(a),ta.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(ta);return l<t.near||l>t.far?null:{distance:l,point:ta.clone(),object:n}}function na(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,$o),n.getVertexPosition(c,Ko),n.getVertexPosition(l,jo);let u=w0(n,e,t,i,$o,Ko,jo,gf);if(u){let h=new B;Zi.getBarycoord(gf,$o,Ko,jo,h),r&&(u.uv=Zi.getInterpolatedAttribute(r,a,c,l,h,new rt)),s&&(u.uv1=Zi.getInterpolatedAttribute(s,a,c,l,h,new rt)),o&&(u.normal=Zi.getInterpolatedAttribute(o,a,c,l,h,new B),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new B,materialIndex:0};Zi.getNormal($o,Ko,jo,f.normal),u.face=f,u.barycoord=h}return u}function Tr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Wt(n){let e={};for(let t=0;t<n.length;t++){let i=Tr(n[t]);for(let r in i)e[r]=i[r]}return e}function T0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function fu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}function du(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let f=(o-s)/l-(a-s)/(l+u)+(a-o)/u,m=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,m*=u,r(o,a,f,m)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}function I0(n,e){let t=1-n;return t*t*t*e}function D0(n,e){let t=1-n;return 3*t*t*n*e}function k0(n,e){return 3*(1-n)*n*n*e}function U0(n,e){return n*n*n*e}function Bc(n,e,t,i,r){return I0(n,e)+D0(n,t)+k0(n,i)+U0(n,r)}function sa(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function N0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function gu(n,e,t,i){let r=X0(i);switch(t){case nu:return n*e;case ru:return n*e/r.components*r.byteLength;case Ga:return n*e/r.components*r.byteLength;case su:return n*e*2/r.components*r.byteLength;case Wa:return n*e*2/r.components*r.byteLength;case iu:return n*e*3/r.components*r.byteLength;case Ln:return n*e*4/r.components*r.byteLength;case Xa:return n*e*4/r.components*r.byteLength;case po:case mo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case go:case xo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Za:case Qa:return Math.max(n,16)*Math.max(e,8)/4;case qa:case Ya:return Math.max(n,8)*Math.max(e,8)/2;case Ja:case $a:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ka:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case el:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case tl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case nl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case il:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case rl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case sl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ol:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case al:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ll:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case cl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ul:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case hl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case fl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case dl:case pl:case ml:return Math.ceil(n/4)*Math.ceil(e/4)*16;case gl:case xl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case _l:case yl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function X0(n){switch(n){case li:case Kc:return{byteLength:1,components:1};case fs:case jc:case ds:return{byteLength:2,components:1};case Va:case Ha:return{byteLength:2,components:4};case er:case za:case ci:return{byteLength:4,components:1};case eu:case tu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}var yf,Xc,vf,qc,bf,oi,Ri,Jt,ct,Qn,_r,Zc,Yc,Qc,Mf,Qi,Sf,wf,Tf,Af,Ef,Cf,Rf,Pf,aa,la,Lf,If,Df,kf,Uf,Nf,Ff,Bf,Of,Pa,La,Ia,yr,Da,ka,Ua,Na,Jc,zf,Vf,Ii,Hf,Gf,Wf,Xf,qf,Zf,Yf,$c,Sr,wr,Fa,Ba,ho,ca,Yi,ua,Rn,Qf,fo,qn,Oa,ai,li,Kc,jc,fs,za,er,ci,ds,Va,Ha,ps,eu,tu,nu,iu,Ln,is,ms,ru,Ga,su,Wa,Xa,po,mo,go,xo,qa,Za,Ya,Qa,Ja,$a,Ka,ja,el,tl,nl,il,rl,sl,ol,al,ll,cl,ul,hl,fl,dl,pl,ml,gl,xl,_l,yl,Qs,ha,oa,Oc,zc,Vc,Jf,$f,ou,Kf,Di,gn,vr,Js,lt,xr,Hc,jf,ed,td,au,nd,id,rd,sd,Gc,lu,Xn,$s,Pi,Ht,ef,Zs,rs,uu,rt,Li,B,pc,tf,Xe,mc,nf,rf,sf,it,Gr,fa,f0,os,d0,xc,xn,yt,da,Pn,js,pa,Ji,Si,Hn,Vo,Wr,Xr,qr,Vi,Hi,dr,Gs,Ho,Go,pr,p0,Ws,yc,as,wi,vc,Wo,Gi,bc,Xo,Mc,ma,wt,Zr,Gn,m0,g0,Wi,qo,pn,of,af,Zn,eo,x0,lf,Yr,Ti,Zo,Xs,_0,y0,cf,uf,hf,ff,v0,Qr,Sc,Ot,Wn,Ai,wc,Ei,Jr,$r,df,Tc,Ac,Ec,Cc,Rc,Pc,Zi,ld,Xi,Yo,re,Gt,b0,$i,Yn,Pt,Qo,M0,Dt,to,no,je,S0,Cn,Ic,Kr,mn,qs,Bt,vt,pf,mr,Jo,mf,$o,Ko,jo,Dc,ea,gf,ta,tt,ls,cd,A0,E0,Qt,io,qi,xf,_f,on,jr,es,ga,ro,xa,Ct,C0,cs,so,kc,R0,P0,si,gr,L0,ia,oo,ao,lo,co,ra,Uc,Nc,Fc,kt,us,br,Vt,_a,ya,Mr,va,ba,Ma,_n,Ki,Sa,wa,Ta,uo,ji,Aa,Ea,ud,Ca,hs,Ra,pu,F0,mu,B0,O0,z0,V0,H0,G0,W0,Wc,gt,h2,xu=nt(()=>{yf=0,Xc=1,vf=2,qc=1,bf=2,oi=3,Ri=0,Jt=1,ct=2,Qn=0,_r=1,Zc=2,Yc=3,Qc=4,Mf=5,Qi=100,Sf=101,wf=102,Tf=103,Af=104,Ef=200,Cf=201,Rf=202,Pf=203,aa=204,la=205,Lf=206,If=207,Df=208,kf=209,Uf=210,Nf=211,Ff=212,Bf=213,Of=214,Pa=0,La=1,Ia=2,yr=3,Da=4,ka=5,Ua=6,Na=7,Jc=0,zf=1,Vf=2,Ii=0,Hf=1,Gf=2,Wf=3,Xf=4,qf=5,Zf=6,Yf=7,$c=300,Sr=301,wr=302,Fa=303,Ba=304,ho=306,ca=1e3,Yi=1001,ua=1002,Rn=1003,Qf=1004,fo=1005,qn=1006,Oa=1007,ai=1008,li=1009,Kc=1010,jc=1011,fs=1012,za=1013,er=1014,ci=1015,ds=1016,Va=1017,Ha=1018,ps=1020,eu=35902,tu=35899,nu=1021,iu=1022,Ln=1023,is=1026,ms=1027,ru=1028,Ga=1029,su=1030,Wa=1031,Xa=1033,po=33776,mo=33777,go=33778,xo=33779,qa=35840,Za=35841,Ya=35842,Qa=35843,Ja=36196,$a=37492,Ka=37496,ja=37808,el=37809,tl=37810,nl=37811,il=37812,rl=37813,sl=37814,ol=37815,al=37816,ll=37817,cl=37818,ul=37819,hl=37820,fl=37821,dl=36492,pl=36494,ml=36495,gl=36283,xl=36284,_l=36285,yl=36286,Qs=2300,ha=2301,oa=2302,Oc=2400,zc=2401,Vc=2402,Jf=3200,$f=3201,ou=0,Kf=1,Di="",gn="srgb",vr="srgb-linear",Js="linear",lt="srgb",xr=7680,Hc=519,jf=512,ed=513,td=514,au=515,nd=516,id=517,rd=518,sd=519,Gc=35044,lu="300 es",Xn=2e3,$s=2001,Pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ef=1234567,Zs=Math.PI/180,rs=180/Math.PI;uu={DEG2RAD:Zs,RAD2DEG:rs,generateUUID:gs,clamp:Je,euclideanModulo:cu,mapLinear:Qm,inverseLerp:Jm,lerp:Ys,damp:$m,pingpong:Km,smoothstep:jm,smootherstep:e0,randInt:t0,randFloat:n0,randFloatSpread:i0,seededRandom:r0,degToRad:s0,radToDeg:o0,isPowerOfTwo:a0,ceilPowerOfTwo:l0,floorPowerOfTwo:c0,setQuaternionFromProperEuler:u0,normalize:Yt,denormalize:ts},rt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Li=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],h=i[r+3],f=s[o+0],m=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=x;return}if(h!==x||c!==f||l!==m||u!==g){let p=1-a,d=c*f+l*m+u*g+h*x,M=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){let w=Math.sqrt(b),E=Math.atan2(w,d*M);p=Math.sin(p*E)/w,a=Math.sin(a*E)/w}let _=a*M;if(c=c*p+f*_,l=l*p+m*_,u=u*p+g*_,h=h*p+x*_,p===1-a){let w=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=w,l*=w,u*=w,h*=w}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],h=s[o],f=s[o+1],m=s[o+2],g=s[o+3];return e[t]=a*g+u*h+c*m-l*f,e[t+1]=c*g+u*f+l*h-a*m,e[t+2]=l*g+u*m+a*f-c*h,e[t+3]=u*g-a*h-c*f-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),h=a(s/2),f=c(i/2),m=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=f*u*h+l*m*g,this._y=l*m*h-f*u*g,this._z=l*u*g+f*m*h,this._w=l*u*h-f*m*g;break;case"YXZ":this._x=f*u*h+l*m*g,this._y=l*m*h-f*u*g,this._z=l*u*g-f*m*h,this._w=l*u*h+f*m*g;break;case"ZXY":this._x=f*u*h-l*m*g,this._y=l*m*h+f*u*g,this._z=l*u*g+f*m*h,this._w=l*u*h-f*m*g;break;case"ZYX":this._x=f*u*h-l*m*g,this._y=l*m*h+f*u*g,this._z=l*u*g-f*m*h,this._w=l*u*h+f*m*g;break;case"YZX":this._x=f*u*h+l*m*g,this._y=l*m*h+f*u*g,this._z=l*u*g-f*m*h,this._w=l*u*h-f*m*g;break;case"XZY":this._x=f*u*h-l*m*g,this._y=l*m*h-f*u*g,this._z=l*u*g+f*m*h,this._w=l*u*h+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-c)*m,this._y=(s-l)*m,this._z=(o-r)*m}else if(i>a&&i>h){let m=2*Math.sqrt(1+i-a-h);this._w=(u-c)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+l)/m}else if(a>h){let m=2*Math.sqrt(1+a-i-h);this._w=(s-l)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+h-i-a);this._w=(o-r)/m,this._x=(s+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return pc.copy(this).projectOnVector(e),this.sub(pc)}reflect(e){return this.sub(pc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pc=new B,tf=new Li,Xe=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],m=i[5],g=i[8],x=r[0],p=r[3],d=r[6],M=r[1],b=r[4],_=r[7],w=r[2],E=r[5],L=r[8];return s[0]=o*x+a*M+c*w,s[3]=o*p+a*b+c*E,s[6]=o*d+a*_+c*L,s[1]=l*x+u*M+h*w,s[4]=l*p+u*b+h*E,s[7]=l*d+u*_+h*L,s[2]=f*x+m*M+g*w,s[5]=f*p+m*b+g*E,s[8]=f*d+m*_+g*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*s,m=l*s-o*c,g=t*h+i*f+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(r*l-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=f*x,e[4]=(u*t-r*c)*x,e[5]=(r*s-a*t)*x,e[6]=m*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(mc.makeScale(e,t)),this}rotate(e){return this.premultiply(mc.makeRotation(-e)),this}translate(e,t){return this.premultiply(mc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mc=new Xe;nf={};rf=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sf=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);it=h0();fa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Gr===void 0&&(Gr=Ks("canvas")),Gr.width=e.width,Gr.height=e.height;let r=Gr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Gr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ks("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ci(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ci(t[i]/255)*255):t[i]=Ci(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},f0=0,os=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=gs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(gc(r[o].image)):s.push(gc(r[o]))}else s=gc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};d0=0,xc=new B,xn=class n extends Pi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Yi,r=Yi,s=qn,o=ai,a=Ln,c=li,l=n.DEFAULT_ANISOTROPY,u=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=gs(),this.name="",this.source=new os(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(xc).x}get height(){return this.source.getSize(xc).y}get depth(){return this.source.getSize(xc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$c)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ca:e.x=e.x-Math.floor(e.x);break;case Yi:e.x=e.x<0?0:1;break;case ua:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ca:e.y=e.y-Math.floor(e.y);break;case Yi:e.y=e.y<0?0:1;break;case ua:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=$c;xn.DEFAULT_ANISOTROPY=1;yt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],m=c[5],g=c[9],x=c[2],p=c[6],d=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,_=(m+1)/2,w=(d+1)/2,E=(u+f)/4,L=(h+x)/4,P=(g+p)/4;return b>_&&b>w?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=E/i,s=L/i):_>w?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=E/r,s=P/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=L/s,r=P/s),this.set(i,r,s,t),this}let M=Math.sqrt((p-g)*(p-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(h-x)/M,this.z=(f-u)/M,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},da=class extends Pi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new xn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:qn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new os(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends da{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},js=class extends xn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},pa=class extends xn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ji=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Hn):Hn.fromBufferAttribute(s,o),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Vo.copy(i.boundingBox)),Vo.applyMatrix4(e.matrixWorld),this.union(Vo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gs),Ho.subVectors(this.max,Gs),Wr.subVectors(e.a,Gs),Xr.subVectors(e.b,Gs),qr.subVectors(e.c,Gs),Vi.subVectors(Xr,Wr),Hi.subVectors(qr,Xr),dr.subVectors(Wr,qr);let t=[0,-Vi.z,Vi.y,0,-Hi.z,Hi.y,0,-dr.z,dr.y,Vi.z,0,-Vi.x,Hi.z,0,-Hi.x,dr.z,0,-dr.x,-Vi.y,Vi.x,0,-Hi.y,Hi.x,0,-dr.y,dr.x,0];return!_c(t,Wr,Xr,qr,Ho)||(t=[1,0,0,0,1,0,0,0,1],!_c(t,Wr,Xr,qr,Ho))?!1:(Go.crossVectors(Vi,Hi),t=[Go.x,Go.y,Go.z],_c(t,Wr,Xr,qr,Ho))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Si=[new B,new B,new B,new B,new B,new B,new B,new B],Hn=new B,Vo=new Ji,Wr=new B,Xr=new B,qr=new B,Vi=new B,Hi=new B,dr=new B,Gs=new B,Ho=new B,Go=new B,pr=new B;p0=new Ji,Ws=new B,yc=new B,as=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):p0.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ws.subVectors(e,this.center);let t=Ws.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ws,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ws.copy(e.center).add(yc)),this.expandByPoint(Ws.copy(e.center).sub(yc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wi=new B,vc=new B,Wo=new B,Gi=new B,bc=new B,Xo=new B,Mc=new B,ma=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){vc.copy(e).add(t).multiplyScalar(.5),Wo.copy(t).sub(e).normalize(),Gi.copy(this.origin).sub(vc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Wo),a=Gi.dot(this.direction),c=-Gi.dot(Wo),l=Gi.lengthSq(),u=Math.abs(1-o*o),h,f,m,g;if(u>0)if(h=o*c-a,f=o*a-c,g=s*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,m=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=s,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-c),s),m=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-s,-c),s),m=f*(f+2*c)+l):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-c),s),m=-h*h+f*(f+2*c)+l);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(vc).addScaledVector(Wo,f),m}intersectSphere(e,t){wi.subVectors(e.center,this.origin);let i=wi.dot(this.direction),r=wi.dot(wi)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,i,r,s){bc.subVectors(t,e),Xo.subVectors(i,e),Mc.crossVectors(bc,Xo);let o=this.direction.dot(Mc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gi.subVectors(this.origin,e);let c=a*this.direction.dot(Xo.crossVectors(Gi,Xo));if(c<0)return null;let l=a*this.direction.dot(bc.cross(Gi));if(l<0||c+l>o)return null;let u=-a*Gi.dot(Mc);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wt=class n{constructor(e,t,i,r,s,o,a,c,l,u,h,f,m,g,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,h,f,m,g,x,p)}set(e,t,i,r,s,o,a,c,l,u,h,f,m,g,x,p){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=h,d[14]=f,d[3]=m,d[7]=g,d[11]=x,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Zr.setFromMatrixColumn(e,0).length(),s=1/Zr.setFromMatrixColumn(e,1).length(),o=1/Zr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,m=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=m+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+m*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,m=c*h,g=l*u,x=l*h;t[0]=f+x*a,t[4]=g*a-m,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=m*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,m=c*h,g=l*u,x=l*h;t[0]=f-x*a,t[4]=-o*h,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,m=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=g*l-m,t[8]=f*l+x,t[1]=c*h,t[5]=x*l+f,t[9]=m*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,m=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-f*h,t[8]=g*h+m,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=m*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*c,m=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+x,t[5]=o*u,t[9]=m*h-g,t[2]=g*h-m,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(m0,e,g0)}lookAt(e,t,i){let r=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Wi.crossVectors(i,pn),Wi.lengthSq()===0&&(Math.abs(i.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Wi.crossVectors(i,pn)),Wi.normalize(),qo.crossVectors(pn,Wi),r[0]=Wi.x,r[4]=qo.x,r[8]=pn.x,r[1]=Wi.y,r[5]=qo.y,r[9]=pn.y,r[2]=Wi.z,r[6]=qo.z,r[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],m=i[13],g=i[2],x=i[6],p=i[10],d=i[14],M=i[3],b=i[7],_=i[11],w=i[15],E=r[0],L=r[4],P=r[8],v=r[12],y=r[1],A=r[5],C=r[9],R=r[13],D=r[2],N=r[6],U=r[10],z=r[14],F=r[3],X=r[7],W=r[11],$=r[15];return s[0]=o*E+a*y+c*D+l*F,s[4]=o*L+a*A+c*N+l*X,s[8]=o*P+a*C+c*U+l*W,s[12]=o*v+a*R+c*z+l*$,s[1]=u*E+h*y+f*D+m*F,s[5]=u*L+h*A+f*N+m*X,s[9]=u*P+h*C+f*U+m*W,s[13]=u*v+h*R+f*z+m*$,s[2]=g*E+x*y+p*D+d*F,s[6]=g*L+x*A+p*N+d*X,s[10]=g*P+x*C+p*U+d*W,s[14]=g*v+x*R+p*z+d*$,s[3]=M*E+b*y+_*D+w*F,s[7]=M*L+b*A+_*N+w*X,s[11]=M*P+b*C+_*U+w*W,s[15]=M*v+b*R+_*z+w*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],m=e[14],g=e[3],x=e[7],p=e[11],d=e[15];return g*(+s*c*h-r*l*h-s*a*f+i*l*f+r*a*m-i*c*m)+x*(+t*c*m-t*l*f+s*o*f-r*o*m+r*l*u-s*c*u)+p*(+t*l*h-t*a*m-s*o*h+i*o*m+s*a*u-i*l*u)+d*(-r*a*u-t*c*h+t*a*f+r*o*h-i*o*f+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],m=e[11],g=e[12],x=e[13],p=e[14],d=e[15],M=h*p*l-x*f*l+x*c*m-a*p*m-h*c*d+a*f*d,b=g*f*l-u*p*l-g*c*m+o*p*m+u*c*d-o*f*d,_=u*x*l-g*h*l+g*a*m-o*x*m-u*a*d+o*h*d,w=g*h*c-u*x*c-g*a*f+o*x*f+u*a*p-o*h*p,E=t*M+i*b+r*_+s*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/E;return e[0]=M*L,e[1]=(x*f*s-h*p*s-x*r*m+i*p*m+h*r*d-i*f*d)*L,e[2]=(a*p*s-x*c*s+x*r*l-i*p*l-a*r*d+i*c*d)*L,e[3]=(h*c*s-a*f*s-h*r*l+i*f*l+a*r*m-i*c*m)*L,e[4]=b*L,e[5]=(u*p*s-g*f*s+g*r*m-t*p*m-u*r*d+t*f*d)*L,e[6]=(g*c*s-o*p*s-g*r*l+t*p*l+o*r*d-t*c*d)*L,e[7]=(o*f*s-u*c*s+u*r*l-t*f*l-o*r*m+t*c*m)*L,e[8]=_*L,e[9]=(g*h*s-u*x*s-g*i*m+t*x*m+u*i*d-t*h*d)*L,e[10]=(o*x*s-g*a*s+g*i*l-t*x*l-o*i*d+t*a*d)*L,e[11]=(u*a*s-o*h*s-u*i*l+t*h*l+o*i*m-t*a*m)*L,e[12]=w*L,e[13]=(u*x*r-g*h*r+g*i*f-t*x*f-u*i*p+t*h*p)*L,e[14]=(g*a*r-o*x*r-g*i*c+t*x*c+o*i*p-t*a*p)*L,e[15]=(o*h*r-u*a*r+u*i*c-t*h*c-o*i*f+t*a*f)*L,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,f=s*l,m=s*u,g=s*h,x=o*u,p=o*h,d=a*h,M=c*l,b=c*u,_=c*h,w=i.x,E=i.y,L=i.z;return r[0]=(1-(x+d))*w,r[1]=(m+_)*w,r[2]=(g-b)*w,r[3]=0,r[4]=(m-_)*E,r[5]=(1-(f+d))*E,r[6]=(p+M)*E,r[7]=0,r[8]=(g+b)*L,r[9]=(p-M)*L,r[10]=(1-(f+x))*L,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Zr.set(r[0],r[1],r[2]).length(),o=Zr.set(r[4],r[5],r[6]).length(),a=Zr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Gn.copy(this);let l=1/s,u=1/o,h=1/a;return Gn.elements[0]*=l,Gn.elements[1]*=l,Gn.elements[2]*=l,Gn.elements[4]*=u,Gn.elements[5]*=u,Gn.elements[6]*=u,Gn.elements[8]*=h,Gn.elements[9]*=h,Gn.elements[10]*=h,t.setFromRotationMatrix(Gn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Xn,c=!1){let l=this.elements,u=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),m=(i+r)/(i-r),g,x;if(c)g=s/(o-s),x=o*s/(o-s);else if(a===Xn)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===$s)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Xn,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-r),f=-(t+e)/(t-e),m=-(i+r)/(i-r),g,x;if(c)g=1/(o-s),x=o/(o-s);else if(a===Xn)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===$s)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Zr=new B,Gn=new wt,m0=new B(0,0,0),g0=new B(1,1,1),Wi=new B,qo=new B,pn=new B,of=new wt,af=new Li,Zn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],f=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return of.makeRotationFromQuaternion(e),this.setFromRotationMatrix(of,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return af.setFromEuler(this),this.setFromQuaternion(af,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";eo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},x0=0,lf=new B,Yr=new Li,Ti=new wt,Zo=new B,Xs=new B,_0=new B,y0=new Li,cf=new B(1,0,0),uf=new B(0,1,0),hf=new B(0,0,1),ff={type:"added"},v0={type:"removed"},Qr={type:"childadded",child:null},Sc={type:"childremoved",child:null},Ot=class n extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new B,t=new Zn,i=new Li,r=new B(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new wt},normalMatrix:{value:new Xe}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yr.setFromAxisAngle(e,t),this.quaternion.multiply(Yr),this}rotateOnWorldAxis(e,t){return Yr.setFromAxisAngle(e,t),this.quaternion.premultiply(Yr),this}rotateX(e){return this.rotateOnAxis(cf,e)}rotateY(e){return this.rotateOnAxis(uf,e)}rotateZ(e){return this.rotateOnAxis(hf,e)}translateOnAxis(e,t){return lf.copy(e).applyQuaternion(this.quaternion),this.position.add(lf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cf,e)}translateY(e){return this.translateOnAxis(uf,e)}translateZ(e){return this.translateOnAxis(hf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Zo.copy(e):Zo.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Xs,Zo,this.up):Ti.lookAt(Zo,Xs,this.up),this.quaternion.setFromRotationMatrix(Ti),r&&(Ti.extractRotation(r.matrixWorld),Yr.setFromRotationMatrix(Ti),this.quaternion.premultiply(Yr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ff),Qr.child=e,this.dispatchEvent(Qr),Qr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(v0),Sc.child=e,this.dispatchEvent(Sc),Sc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ff),Qr.child=e,this.dispatchEvent(Qr),Qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,e,_0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,y0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Ot.DEFAULT_UP=new B(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Wn=new B,Ai=new B,wc=new B,Ei=new B,Jr=new B,$r=new B,df=new B,Tc=new B,Ac=new B,Ec=new B,Cc=new yt,Rc=new yt,Pc=new yt,Zi=class n{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Wn.subVectors(e,t),r.cross(Wn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Wn.subVectors(r,t),Ai.subVectors(i,t),wc.subVectors(e,t);let o=Wn.dot(Wn),a=Wn.dot(Ai),c=Wn.dot(wc),l=Ai.dot(Ai),u=Ai.dot(wc),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,m=(l*c-a*u)*f,g=(o*u-a*c)*f;return s.set(1-m-g,g,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,Ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ei.x),c.addScaledVector(o,Ei.y),c.addScaledVector(a,Ei.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Cc.setScalar(0),Rc.setScalar(0),Pc.setScalar(0),Cc.fromBufferAttribute(e,t),Rc.fromBufferAttribute(e,i),Pc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Cc,s.x),o.addScaledVector(Rc,s.y),o.addScaledVector(Pc,s.z),o}static isFrontFacing(e,t,i,r){return Wn.subVectors(i,t),Ai.subVectors(e,t),Wn.cross(Ai).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),Wn.cross(Ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Jr.subVectors(r,i),$r.subVectors(s,i),Tc.subVectors(e,i);let c=Jr.dot(Tc),l=$r.dot(Tc);if(c<=0&&l<=0)return t.copy(i);Ac.subVectors(e,r);let u=Jr.dot(Ac),h=$r.dot(Ac);if(u>=0&&h<=u)return t.copy(r);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Jr,o);Ec.subVectors(e,s);let m=Jr.dot(Ec),g=$r.dot(Ec);if(g>=0&&m<=g)return t.copy(s);let x=m*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector($r,a);let p=u*g-m*h;if(p<=0&&h-u>=0&&m-g>=0)return df.subVectors(s,r),a=(h-u)/(h-u+(m-g)),t.copy(r).addScaledVector(df,a);let d=1/(p+x+f);return o=x*d,a=f*d,t.copy(i).addScaledVector(Jr,o).addScaledVector($r,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},Yo={h:0,s:0,l:0};re=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=it.workingColorSpace){if(e=cu(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Lc(o,s,e+1/3),this.g=Lc(o,s,e),this.b=Lc(o,s,e-1/3)}return it.colorSpaceToWorking(this,r),this}setStyle(e,t=gn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gn){let i=ld[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gn){return it.workingToColorSpace(Gt.copy(this),e),Math.round(Je(Gt.r*255,0,255))*65536+Math.round(Je(Gt.g*255,0,255))*256+Math.round(Je(Gt.b*255,0,255))}getHexString(e=gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Gt.copy(this),t);let i=Gt.r,r=Gt.g,s=Gt.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=gn){it.workingToColorSpace(Gt.copy(this),e);let t=Gt.r,i=Gt.g,r=Gt.b;return e!==gn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Xi),this.setHSL(Xi.h+e,Xi.s+t,Xi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Xi),e.getHSL(Yo);let i=Ys(Xi.h,Yo.h,t),r=Ys(Xi.s,Yo.s,t),s=Ys(Xi.l,Yo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gt=new re;re.NAMES=ld;b0=0,$i=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=gs(),this.name="",this.type="Material",this.blending=_r,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=aa,this.blendDst=la,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xr,this.stencilZFail=xr,this.stencilZPass=xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==_r&&(i.blending=this.blending),this.side!==Ri&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==aa&&(i.blendSrc=this.blendSrc),this.blendDst!==la&&(i.blendDst=this.blendDst),this.blendEquation!==Qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==yr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==xr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==xr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Yn=class extends $i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pt=new B,Qo=new rt,M0=0,Dt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:M0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Gc,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Qo.fromBufferAttribute(this,t),Qo.applyMatrix3(e),this.setXY(t,Qo.x,Qo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ts(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Yt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ts(t,this.array)),t}setX(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ts(t,this.array)),t}setY(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ts(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ts(t,this.array)),t}setW(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array),r=Yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array),r=Yt(r,this.array),s=Yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gc&&(e.usage=this.usage),e}},to=class extends Dt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},no=class extends Dt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},je=class extends Dt{constructor(e,t,i){super(new Float32Array(e),t,i)}},S0=0,Cn=new wt,Ic=new Ot,Kr=new B,mn=new Ji,qs=new Ji,Bt=new B,vt=class n extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hu(e)?no:to)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Xe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,i){return Cn.makeTranslation(e,t,i),this.applyMatrix4(Cn),this}scale(e,t,i){return Cn.makeScale(e,t,i),this.applyMatrix4(Cn),this}lookAt(e){return Ic.lookAt(e),Ic.updateMatrix(),this.applyMatrix4(Ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new je(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];mn.setFromBufferAttribute(s),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let i=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];qs.setFromBufferAttribute(a),this.morphTargetsRelative?(Bt.addVectors(mn.min,qs.min),mn.expandByPoint(Bt),Bt.addVectors(mn.max,qs.max),mn.expandByPoint(Bt)):(mn.expandByPoint(qs.min),mn.expandByPoint(qs.max))}mn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Bt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Bt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Bt.fromBufferAttribute(a,l),c&&(Kr.fromBufferAttribute(e,l),Bt.add(Kr)),r=Math.max(r,i.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<i.count;P++)a[P]=new B,c[P]=new B;let l=new B,u=new B,h=new B,f=new rt,m=new rt,g=new rt,x=new B,p=new B;function d(P,v,y){l.fromBufferAttribute(i,P),u.fromBufferAttribute(i,v),h.fromBufferAttribute(i,y),f.fromBufferAttribute(s,P),m.fromBufferAttribute(s,v),g.fromBufferAttribute(s,y),u.sub(l),h.sub(l),m.sub(f),g.sub(f);let A=1/(m.x*g.y-g.x*m.y);isFinite(A)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-m.y).multiplyScalar(A),p.copy(h).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(A),a[P].add(x),a[v].add(x),a[y].add(x),c[P].add(p),c[v].add(p),c[y].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,v=M.length;P<v;++P){let y=M[P],A=y.start,C=y.count;for(let R=A,D=A+C;R<D;R+=3)d(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let b=new B,_=new B,w=new B,E=new B;function L(P){w.fromBufferAttribute(r,P),E.copy(w);let v=a[P];b.copy(v),b.sub(w.multiplyScalar(w.dot(v))).normalize(),_.crossVectors(E,v);let A=_.dot(c[P])<0?-1:1;o.setXYZW(P,b.x,b.y,b.z,A)}for(let P=0,v=M.length;P<v;++P){let y=M[P],A=y.start,C=y.count;for(let R=A,D=A+C;R<D;R+=3)L(e.getX(R+0)),L(e.getX(R+1)),L(e.getX(R+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let r=new B,s=new B,o=new B,a=new B,c=new B,l=new B,u=new B,h=new B;if(e)for(let f=0,m=e.count;f<m;f+=3){let g=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,p),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,m=t.count;f<m;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),m=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?m=c[x]*a.data.stride+a.offset:m=c[x]*u;for(let d=0;d<u;d++)f[g++]=l[m++]}return new Dt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],m=e(f,i);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let m=l[h];u.push(m.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let f=0,m=h.length;f<m;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pf=new wt,mr=new ma,Jo=new as,mf=new B,$o=new B,Ko=new B,jo=new B,Dc=new B,ea=new B,gf=new B,ta=new B,tt=class extends Ot{constructor(e=new vt,t=new Yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){ea.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],h=s[c];u!==0&&(Dc.fromBufferAttribute(h,e),o?ea.addScaledVector(Dc,u):ea.addScaledVector(Dc.sub(t),u))}t.add(ea)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Jo.copy(i.boundingSphere),Jo.applyMatrix4(s),mr.copy(e.ray).recast(e.near),!(Jo.containsPoint(mr.origin)===!1&&(mr.intersectSphere(Jo,mf)===null||mr.origin.distanceToSquared(mf)>(e.far-e.near)**2))&&(pf.copy(s).invert(),mr.copy(e.ray).applyMatrix4(pf),!(i.boundingBox!==null&&mr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,mr)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],d=o[p.materialIndex],M=Math.max(p.start,m.start),b=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let _=M,w=b;_<w;_+=3){let E=a.getX(_),L=a.getX(_+1),P=a.getX(_+2);r=na(this,d,e,i,l,u,h,E,L,P),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=g,d=x;p<d;p+=3){let M=a.getX(p),b=a.getX(p+1),_=a.getX(p+2);r=na(this,o,e,i,l,u,h,M,b,_),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],d=o[p.materialIndex],M=Math.max(p.start,m.start),b=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let _=M,w=b;_<w;_+=3){let E=_,L=_+1,P=_+2;r=na(this,d,e,i,l,u,h,E,L,P),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let p=g,d=x;p<d;p+=3){let M=p,b=p+1,_=p+2;r=na(this,o,e,i,l,u,h,M,b,_),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};ls=class n extends vt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,m=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(h,2));function g(x,p,d,M,b,_,w,E,L,P,v){let y=_/L,A=w/P,C=_/2,R=w/2,D=E/2,N=L+1,U=P+1,z=0,F=0,X=new B;for(let W=0;W<U;W++){let $=W*A-R;for(let ne=0;ne<N;ne++){let _e=ne*y-C;X[x]=_e*M,X[p]=$*b,X[d]=D,l.push(X.x,X.y,X.z),X[x]=0,X[p]=0,X[d]=E>0?1:-1,u.push(X.x,X.y,X.z),h.push(ne/L),h.push(1-W/P),z+=1}}for(let W=0;W<P;W++)for(let $=0;$<L;$++){let ne=f+$+N*W,_e=f+$+N*(W+1),ye=f+($+1)+N*(W+1),ve=f+($+1)+N*W;c.push(ne,_e,ve),c.push(_e,ye,ve),F+=6}a.addGroup(m,F,v),m+=F,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};cd={clone:Tr,merge:Wt},A0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,E0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qt=class extends $i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=A0,this.fragmentShader=E0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tr(e.uniforms),this.uniformsGroups=T0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},io=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qi=new B,xf=new rt,_f=new rt,on=class extends io{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rs*2*Math.atan(Math.tan(Zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qi.x,qi.y).multiplyScalar(-e/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qi.x,qi.y).multiplyScalar(-e/qi.z)}getViewSize(e,t){return this.getViewBounds(e,xf,_f),t.subVectors(_f,xf)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zs*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},jr=-90,es=1,ga=class extends Ot{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new on(jr,es,e,t);r.layers=this.layers,this.add(r);let s=new on(jr,es,e,t);s.layers=this.layers,this.add(s);let o=new on(jr,es,e,t);o.layers=this.layers,this.add(o);let a=new on(jr,es,e,t);a.layers=this.layers,this.add(a);let c=new on(jr,es,e,t);c.layers=this.layers,this.add(c);let l=new on(jr,es,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Xn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===$s)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,f,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ro=class extends xn{constructor(e=[],t=Sr,i,r,s,o,a,c,l,u){super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xa=class extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ro(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ls(5,5,5),s=new Qt({name:"CubemapFromEquirect",uniforms:Tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jt,blending:Qn});s.uniforms.tEquirect.value=t;let o=new tt(r,s),a=t.minFilter;return t.minFilter===ai&&(t.minFilter=qn),new ga(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Ct=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},C0={type:"move"},cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),d=this._getHandJoint(l,x);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),m=.02,g=.005;l.inputState.pinching&&f>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(C0)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ct;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},so=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},kc=new B,R0=new B,P0=new Xe,si=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=kc.subVectors(i,t).cross(R0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(kc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||P0.getNormalMatrix(e),r=this.coplanarPoint(kc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},gr=new as,L0=new rt(.5,.5),ia=new B,oo=class{constructor(e=new si,t=new si,i=new si,r=new si,s=new si,o=new si){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Xn,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],h=s[5],f=s[6],m=s[7],g=s[8],x=s[9],p=s[10],d=s[11],M=s[12],b=s[13],_=s[14],w=s[15];if(r[0].setComponents(l-o,m-u,d-g,w-M).normalize(),r[1].setComponents(l+o,m+u,d+g,w+M).normalize(),r[2].setComponents(l+a,m+h,d+x,w+b).normalize(),r[3].setComponents(l-a,m-h,d-x,w-b).normalize(),i)r[4].setComponents(c,f,p,_).normalize(),r[5].setComponents(l-c,m-f,d-p,w-_).normalize();else if(r[4].setComponents(l-c,m-f,d-p,w-_).normalize(),t===Xn)r[5].setComponents(l+c,m+f,d+p,w+_).normalize();else if(t===$s)r[5].setComponents(c,f,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gr)}intersectsSprite(e){gr.center.set(0,0,0);let t=L0.distanceTo(e.center);return gr.radius=.7071067811865476+t,gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(gr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(ia.x=r.normal.x>0?e.max.x:e.min.x,ia.y=r.normal.y>0?e.max.y:e.min.y,ia.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ia)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ao=class extends xn{constructor(e,t,i=er,r,s,o,a=Rn,c=Rn,l,u=is,h=1){if(u!==is&&u!==ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new os(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},lo=class extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},co=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let u=i[r],f=i[r+1]-u,m=(o-u)/f;return(r+m)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new rt:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new B,r=[],s=[],o=[],a=new B,c=new wt;for(let m=0;m<=e;m++){let g=m/e;r[m]=this.getTangentAt(g,new B)}s[0]=new B,o[0]=new B;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(r[m-1],r[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Je(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(c.makeRotationAxis(a,g))}o[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos(Je(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(m=-m);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],m*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};ra=new B,Uc=new du,Nc=new du,Fc=new du,kt=class extends co{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new B){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(ra.subVectors(r[0],r[1]).add(r[0]),l=ra);let h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(ra.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=ra),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),m),x=Math.pow(h.distanceToSquared(f),m),p=Math.pow(f.distanceToSquared(u),m);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Uc.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,x,p),Nc.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,x,p),Fc.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,x,p)}else this.curveType==="catmullrom"&&(Uc.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Nc.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Fc.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return i.set(Uc.calc(c),Nc.calc(c),Fc.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new B().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};us=class extends co{constructor(e=new B,t=new B,i=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new B){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Bc(e,r.x,s.x,o.x,a.x),Bc(e,r.y,s.y,o.y,a.y),Bc(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},br=class n extends vt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,h=e/a,f=t/c,m=[],g=[],x=[],p=[];for(let d=0;d<u;d++){let M=d*f-o;for(let b=0;b<l;b++){let _=b*h-s;g.push(_,-M,0),x.push(0,0,1),p.push(b/a),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let M=0;M<a;M++){let b=M+l*d,_=M+l*(d+1),w=M+1+l*(d+1),E=M+1+l*d;m.push(b,_,E),m.push(_,w,E)}this.setIndex(m),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Vt=class extends $i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ou,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_a=class extends $i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ya=class extends $i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Mr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},va=class extends Mr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oc,endingEnd:Oc}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case zc:s=e,a=2*t-i;break;case Vc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case zc:o=e,c=2*i-t;break;case Vc:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(i-t)/(r-t),x=g*g,p=x*g,d=-f*p+2*f*x-f*g,M=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,b=(-1-m)*p+(1.5+m)*x+.5*g,_=m*p-m*x;for(let w=0;w!==a;++w)s[w]=d*o[u+w]+M*o[l+w]+b*o[c+w]+_*o[h+w];return s}},ba=class extends Mr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[l+f]*h+o[c+f]*u;return s}},Ma=class extends Mr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},_n=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sa(t,this.TimeBufferType),this.values=sa(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:sa(e.times,Array),values:sa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new va(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Qs:t=this.InterpolantFactoryMethodDiscrete;break;case ha:t=this.InterpolantFactoryMethodLinear;break;case oa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qs;case this.InterpolantFactoryMethodLinear:return ha;case this.InterpolantFactoryMethodSmooth:return oa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&N0(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===oa,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let h=a*i,f=h-i,m=h+i;for(let g=0;g!==i;++g){let x=t[h+g];if(x!==t[f+g]||x!==t[m+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let m=0;m!==i;++m)t[f+m]=t[h+m]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=ha;Ki=class extends _n{constructor(e,t,i){super(e,t,i)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Qs;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;Sa=class extends _n{constructor(e,t,i,r){super(e,t,i,r)}};Sa.prototype.ValueTypeName="color";wa=class extends _n{constructor(e,t,i,r){super(e,t,i,r)}};wa.prototype.ValueTypeName="number";Ta=class extends Mr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)Li.slerpFlat(s,0,o,l-a,o,l,c);return s}},uo=class extends _n{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Ta(this.times,this.values,this.getValueSize(),e)}};uo.prototype.ValueTypeName="quaternion";uo.prototype.InterpolantFactoryMethodSmooth=void 0;ji=class extends _n{constructor(e,t,i){super(e,t,i)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Qs;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;Aa=class extends _n{constructor(e,t,i,r){super(e,t,i,r)}};Aa.prototype.ValueTypeName="vector";Ea=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let m=l[h],g=l[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ud=new Ea,Ca=class{constructor(e){this.manager=e!==void 0?e:ud,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ca.DEFAULT_MATERIAL_NAME="__DEFAULT";hs=class extends io{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ra=class extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},pu="\\[\\]\\.:\\/",F0=new RegExp("["+pu+"]","g"),mu="[^"+pu+"]",B0="[^"+pu.replace("\\.","")+"]",O0=/((?:WC+[\/:])*)/.source.replace("WC",mu),z0=/(WCOD+)?/.source.replace("WCOD",B0),V0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mu),H0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mu),G0=new RegExp("^"+O0+z0+V0+H0+"$"),W0=["material","materials","bones","map"],Wc=class{constructor(e,t,i){let r=i||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},gt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(F0,"")}static parseTrackName(e){let t=G0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);W0.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=Wc;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];h2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function kd(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Z0(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),a.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<h.length;m++){let g=h[f],x=h[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let m=0,g=h.length;m<g;m++){let x=h[m];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}function Cx(n,e,t,i,r,s,o){let a=new re(0),c=s===!0?0:1,l,u,h=null,f=0,m=null;function g(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?t:e).get(_)),_}function x(b){let _=!1,w=g(b);w===null?d(a,c):w&&w.isColor&&(d(w,1),_=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(b,_){let w=g(_);w&&(w.isCubeTexture||w.mapping===ho)?(u===void 0&&(u=new tt(new ls(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:Tr(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,L,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Ar.copy(_.backgroundRotation),Ar.x*=-1,Ar.y*=-1,Ar.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ar.y*=-1,Ar.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ex.makeRotationFromEuler(Ar)),u.material.toneMapped=it.getTransfer(w.colorSpace)!==lt,(h!==w||f!==w.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,h=w,f=w.version,m=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new tt(new br(2,2),new Qt({name:"BackgroundMaterial",uniforms:Tr(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=it.getTransfer(w.colorSpace)!==lt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||f!==w.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,h=w,f=w.version,m=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function d(b,_){b.getRGB(vl,fu(n)),i.buffers.color.setClear(vl.r,vl.g,vl.b,_,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),c=_,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,d(a,c)},render:x,addToRenderList:p,dispose:M}}function Rx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(y,A,C,R,D){let N=!1,U=h(R,C,A);s!==U&&(s=U,l(s.object)),N=m(y,R,C,D),N&&g(y,R,C,D),D!==null&&e.update(D,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,_(y,A,C,R),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function u(y){return n.deleteVertexArray(y)}function h(y,A,C){let R=C.wireframe===!0,D=i[y.id];D===void 0&&(D={},i[y.id]=D);let N=D[A.id];N===void 0&&(N={},D[A.id]=N);let U=N[R];return U===void 0&&(U=f(c()),N[R]=U),U}function f(y){let A=[],C=[],R=[];for(let D=0;D<t;D++)A[D]=0,C[D]=0,R[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:C,attributeDivisors:R,object:y,attributes:{},index:null}}function m(y,A,C,R){let D=s.attributes,N=A.attributes,U=0,z=C.getAttributes();for(let F in z)if(z[F].location>=0){let W=D[F],$=N[F];if($===void 0&&(F==="instanceMatrix"&&y.instanceMatrix&&($=y.instanceMatrix),F==="instanceColor"&&y.instanceColor&&($=y.instanceColor)),W===void 0||W.attribute!==$||$&&W.data!==$.data)return!0;U++}return s.attributesNum!==U||s.index!==R}function g(y,A,C,R){let D={},N=A.attributes,U=0,z=C.getAttributes();for(let F in z)if(z[F].location>=0){let W=N[F];W===void 0&&(F==="instanceMatrix"&&y.instanceMatrix&&(W=y.instanceMatrix),F==="instanceColor"&&y.instanceColor&&(W=y.instanceColor));let $={};$.attribute=W,W&&W.data&&($.data=W.data),D[F]=$,U++}s.attributes=D,s.attributesNum=U,s.index=R}function x(){let y=s.newAttributes;for(let A=0,C=y.length;A<C;A++)y[A]=0}function p(y){d(y,0)}function d(y,A){let C=s.newAttributes,R=s.enabledAttributes,D=s.attributeDivisors;C[y]=1,R[y]===0&&(n.enableVertexAttribArray(y),R[y]=1),D[y]!==A&&(n.vertexAttribDivisor(y,A),D[y]=A)}function M(){let y=s.newAttributes,A=s.enabledAttributes;for(let C=0,R=A.length;C<R;C++)A[C]!==y[C]&&(n.disableVertexAttribArray(C),A[C]=0)}function b(y,A,C,R,D,N,U){U===!0?n.vertexAttribIPointer(y,A,C,D,N):n.vertexAttribPointer(y,A,C,R,D,N)}function _(y,A,C,R){x();let D=R.attributes,N=C.getAttributes(),U=A.defaultAttributeValues;for(let z in N){let F=N[z];if(F.location>=0){let X=D[z];if(X===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(X=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(X=y.instanceColor)),X!==void 0){let W=X.normalized,$=X.itemSize,ne=e.get(X);if(ne===void 0)continue;let _e=ne.buffer,ye=ne.type,ve=ne.bytesPerElement,q=ye===n.INT||ye===n.UNSIGNED_INT||X.gpuType===za;if(X.isInterleavedBufferAttribute){let j=X.data,he=j.stride,Ae=X.offset;if(j.isInstancedInterleavedBuffer){for(let J=0;J<F.locationSize;J++)d(F.location+J,j.meshPerAttribute);y.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let J=0;J<F.locationSize;J++)p(F.location+J);n.bindBuffer(n.ARRAY_BUFFER,_e);for(let J=0;J<F.locationSize;J++)b(F.location+J,$/F.locationSize,ye,W,he*ve,(Ae+$/F.locationSize*J)*ve,q)}else{if(X.isInstancedBufferAttribute){for(let j=0;j<F.locationSize;j++)d(F.location+j,X.meshPerAttribute);y.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let j=0;j<F.locationSize;j++)p(F.location+j);n.bindBuffer(n.ARRAY_BUFFER,_e);for(let j=0;j<F.locationSize;j++)b(F.location+j,$/F.locationSize,ye,W,$*ve,$/F.locationSize*j*ve,q)}}else if(U!==void 0){let W=U[z];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv(F.location,W);break;case 3:n.vertexAttrib3fv(F.location,W);break;case 4:n.vertexAttrib4fv(F.location,W);break;default:n.vertexAttrib1fv(F.location,W)}}}}M()}function w(){P();for(let y in i){let A=i[y];for(let C in A){let R=A[C];for(let D in R)u(R[D].object),delete R[D];delete A[C]}delete i[y]}}function E(y){if(i[y.id]===void 0)return;let A=i[y.id];for(let C in A){let R=A[C];for(let D in R)u(R[D].object),delete R[D];delete A[C]}delete i[y.id]}function L(y){for(let A in i){let C=i[A];if(C[y.id]===void 0)continue;let R=C[y.id];for(let D in R)u(R[D].object),delete R[D];delete C[y.id]}}function P(){v(),o=!0,s!==r&&(s=r,l(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:v,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:p,disableUnusedAttributes:M}}function Px(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let m=0;for(let g=0;g<h;g++)m+=u[g];t.update(m,i,1)}function c(l,u,h,f){if(h===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Lx(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(L){return!(L!==Ln&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let P=L===ds&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==li&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==ci&&!P)}function c(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:w,maxSamples:E}}function Ix(n){let e=this,t=null,i=0,r=!1,s=!1,o=new si,a=new Xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let m=h.length!==0||f||i!==0||r;return r=f,i=h.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,m){let g=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,d=n.get(h);if(!r||g===null||g.length===0||s&&!p)s?u(null):l();else{let M=s?0:i,b=M*4,_=d.clippingState||null;c.value=_,_=u(g,f,b,m);for(let w=0;w!==b;++w)_[w]=t[w];d.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,m,g){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let d=m+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<d)&&(p=new Float32Array(d));for(let b=0,_=m;b!==x;++b,_+=4)o.copy(h[b]).applyMatrix4(M,a),o.normal.toArray(p,_),p[_+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function Dx(n){let e=new WeakMap;function t(o,a){return a===Fa?o.mapping=Sr:a===Ba&&(o.mapping=wr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Fa||a===Ba)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new xa(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}function Ux(n){let e=[],t=[],i=[],r=n,s=n-_s+1+hd.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-_s?c=hd[o-n+_s-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,g=6,x=3,p=2,d=1,M=new Float32Array(x*g*m),b=new Float32Array(p*g*m),_=new Float32Array(d*g*m);for(let E=0;E<m;E++){let L=E%3*2/3-1,P=E>2?0:-1,v=[L,P,0,L+2/3,P,0,L+2/3,P+1,0,L,P,0,L+2/3,P+1,0,L,P+1,0];M.set(v,x*g*E),b.set(f,p*g*E);let y=[E,E,E,E,E,E];_.set(y,d*g*E)}let w=new vt;w.setAttribute("position",new Dt(M,x)),w.setAttribute("uv",new Dt(b,p)),w.setAttribute("faceIndex",new Dt(_,d)),e.push(w),r>_s&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function pd(n,e,t){let i=new Pn(n,e,t);return i.texture.mapping=ho,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function bl(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Nx(n,e,t){let i=new Float32Array(Rr),r=new B(0,1,0);return new Qt({name:"SphericalGaussianBlur",defines:{n:Rr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function md(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function gd(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Iu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Iu(){return`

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
	`}function Fx(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Fa||c===Ba,u=c===Sr||c===wr;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Sl(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let m=a.image;return l&&m&&m.height>0||u&&m&&r(m)?(t===null&&(t=new Sl(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Bx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ss("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Ox(n,e,t,i){let r={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];let m=s.get(f);m&&(e.remove(m),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let m in f)e.update(f[m],n.ARRAY_BUFFER)}function l(h){let f=[],m=h.index,g=h.attributes.position,x=0;if(m!==null){let M=m.array;x=m.version;for(let b=0,_=M.length;b<_;b+=3){let w=M[b+0],E=M[b+1],L=M[b+2];f.push(w,E,E,L,L,w)}}else if(g!==void 0){let M=g.array;x=g.version;for(let b=0,_=M.length/3-1;b<_;b+=3){let w=b+0,E=b+1,L=b+2;f.push(w,E,E,L,L,w)}}else return;let p=new(hu(f)?no:to)(f,1);p.version=x;let d=s.get(h);d&&e.remove(d),s.set(h,p)}function u(h){let f=s.get(h);if(f){let m=h.index;m!==null&&f.version<m.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function zx(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,m){n.drawElements(i,m,s,f*o),t.update(m,i,1)}function l(f,m,g){g!==0&&(n.drawElementsInstanced(i,m,s,f*o,g),t.update(m,i,g))}function u(f,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,f,0,g);let p=0;for(let d=0;d<g;d++)p+=m[d];t.update(p,i,1)}function h(f,m,g,x){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)l(f[d]/o,m[d],x[d]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,s,f,0,x,0,g);let d=0;for(let M=0;M<g;M++)d+=m[M]*x[M];t.update(d,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Vx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Hx(n,e,t){let i=new WeakMap,r=new yt;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let v=function(){L.dispose(),i.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],b=0;m===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let _=a.attributes.position.count*b,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*w*4*h),L=new js(E,_,w,h);L.type=ci,L.needsUpdate=!0;let P=b*4;for(let y=0;y<h;y++){let A=p[y],C=d[y],R=M[y],D=_*w*4*y;for(let N=0;N<A.count;N++){let U=N*P;m===!0&&(r.fromBufferAttribute(A,N),E[D+U+0]=r.x,E[D+U+1]=r.y,E[D+U+2]=r.z,E[D+U+3]=0),g===!0&&(r.fromBufferAttribute(C,N),E[D+U+4]=r.x,E[D+U+5]=r.y,E[D+U+6]=r.z,E[D+U+7]=0),x===!0&&(r.fromBufferAttribute(R,N),E[D+U+8]=r.x,E[D+U+9]=r.y,E[D+U+10]=r.z,E[D+U+11]=R.itemSize===4?r.w:1)}}f={count:h,texture:L,size:new rt(_,w)},i.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let x=0;x<l.length;x++)m+=l[x];let g=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function Gx(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return h}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}function vs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=_d[r];if(s===void 0&&(s=new Float32Array(r),_d[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Ut(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Nt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Tl(n,e){let t=yd[e];t===void 0&&(t=new Int32Array(e),yd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Wx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Xx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2fv(this.addr,e),Nt(t,e)}}function qx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;n.uniform3fv(this.addr,e),Nt(t,e)}}function Zx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4fv(this.addr,e),Nt(t,e)}}function Yx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,i))return;Md.set(i),n.uniformMatrix2fv(this.addr,!1,Md),Nt(t,i)}}function Qx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,i))return;bd.set(i),n.uniformMatrix3fv(this.addr,!1,bd),Nt(t,i)}}function Jx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,i))return;vd.set(i),n.uniformMatrix4fv(this.addr,!1,vd),Nt(t,i)}}function $x(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Kx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2iv(this.addr,e),Nt(t,e)}}function jx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;n.uniform3iv(this.addr,e),Nt(t,e)}}function e_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4iv(this.addr,e),Nt(t,e)}}function t_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function n_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2uiv(this.addr,e),Nt(t,e)}}function i_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;n.uniform3uiv(this.addr,e),Nt(t,e)}}function r_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4uiv(this.addr,e),Nt(t,e)}}function s_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(xd.compareFunction=au,s=xd):s=Ud,t.setTexture2D(e||s,r)}function o_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Fd,r)}function a_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Bd,r)}function l_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Nd,r)}function c_(n){switch(n){case 5126:return Wx;case 35664:return Xx;case 35665:return qx;case 35666:return Zx;case 35674:return Yx;case 35675:return Qx;case 35676:return Jx;case 5124:case 35670:return $x;case 35667:case 35671:return Kx;case 35668:case 35672:return jx;case 35669:case 35673:return e_;case 5125:return t_;case 36294:return n_;case 36295:return i_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return s_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return l_}}function u_(n,e){n.uniform1fv(this.addr,e)}function h_(n,e){let t=vs(e,this.size,2);n.uniform2fv(this.addr,t)}function f_(n,e){let t=vs(e,this.size,3);n.uniform3fv(this.addr,t)}function d_(n,e){let t=vs(e,this.size,4);n.uniform4fv(this.addr,t)}function p_(n,e){let t=vs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function m_(n,e){let t=vs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function g_(n,e){let t=vs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function x_(n,e){n.uniform1iv(this.addr,e)}function __(n,e){n.uniform2iv(this.addr,e)}function y_(n,e){n.uniform3iv(this.addr,e)}function v_(n,e){n.uniform4iv(this.addr,e)}function b_(n,e){n.uniform1uiv(this.addr,e)}function M_(n,e){n.uniform2uiv(this.addr,e)}function S_(n,e){n.uniform3uiv(this.addr,e)}function w_(n,e){n.uniform4uiv(this.addr,e)}function T_(n,e,t){let i=this.cache,r=e.length,s=Tl(t,r);Ut(i,s)||(n.uniform1iv(this.addr,s),Nt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Ud,s[o])}function A_(n,e,t){let i=this.cache,r=e.length,s=Tl(t,r);Ut(i,s)||(n.uniform1iv(this.addr,s),Nt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Fd,s[o])}function E_(n,e,t){let i=this.cache,r=e.length,s=Tl(t,r);Ut(i,s)||(n.uniform1iv(this.addr,s),Nt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Bd,s[o])}function C_(n,e,t){let i=this.cache,r=e.length,s=Tl(t,r);Ut(i,s)||(n.uniform1iv(this.addr,s),Nt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Nd,s[o])}function R_(n){switch(n){case 5126:return u_;case 35664:return h_;case 35665:return f_;case 35666:return d_;case 35674:return p_;case 35675:return m_;case 35676:return g_;case 5124:case 35670:return x_;case 35667:case 35671:return __;case 35668:case 35672:return y_;case 35669:case 35673:return v_;case 5125:return b_;case 36294:return M_;case 36295:return S_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return T_;case 35679:case 36299:case 36307:return A_;case 35680:case 36300:case 36308:case 36293:return E_;case 36289:case 36303:case 36311:case 36292:return C_}}function Sd(n,e){n.seq.push(e),n.map[e.id]=e}function P_(n,e,t){let i=n.name,r=i.length;for(Su.lastIndex=0;;){let s=Su.exec(i),o=Su.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Sd(t,l===void 0?new wu(a,n,e):new Tu(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Au(a),Sd(t,h)),t=h}}}function wd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function D_(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function k_(n){it._getMatrix(Td,it.workingColorSpace,n);let e=`mat3( ${Td.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case Js:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ad(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+D_(n.getShaderSource(e),a)}else return s}function U_(n,e){let t=k_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function N_(n,e){let t;switch(e){case Hf:t="Linear";break;case Gf:t="Reinhard";break;case Wf:t="Cineon";break;case Xf:t="ACESFilmic";break;case Zf:t="AgX";break;case Yf:t="Neutral";break;case qf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function F_(){it.getLuminanceCoefficients(Ml);let n=Ml.x.toFixed(4),e=Ml.y.toFixed(4),t=Ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_o).join(`
`)}function O_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function z_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function _o(n){return n!==""}function Ed(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Cd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Eu(n){return n.replace(V_,G_)}function G_(n,e){let t=Ye[e];if(t===void 0){let i=H_.get(e);if(i!==void 0)t=Ye[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Eu(t)}function Rd(n){return n.replace(W_,X_)}function X_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Pd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function q_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===qc?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===bf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===oi&&(e="SHADOWMAP_TYPE_VSM"),e}function Z_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Sr:case wr:e="ENVMAP_TYPE_CUBE";break;case ho:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Y_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===wr&&(e="ENVMAP_MODE_REFRACTION"),e}function Q_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Jc:e="ENVMAP_BLENDING_MULTIPLY";break;case zf:e="ENVMAP_BLENDING_MIX";break;case Vf:e="ENVMAP_BLENDING_ADD";break}return e}function J_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function $_(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=q_(t),l=Z_(t),u=Y_(t),h=Q_(t),f=J_(t),m=B_(t),g=O_(s),x=r.createProgram(),p,d,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_o).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_o).join(`
`),d.length>0&&(d+=`
`)):(p=[Pd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_o).join(`
`),d=[Pd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ii?"#define TONE_MAPPING":"",t.toneMapping!==Ii?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Ii?N_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,U_("linearToOutputTexel",t.outputColorSpace),F_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_o).join(`
`)),o=Eu(o),o=Ed(o,t),o=Cd(o,t),a=Eu(a),a=Ed(a,t),a=Cd(a,t),o=Rd(o),a=Rd(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=M+p+o,_=M+d+a,w=wd(r,r.VERTEX_SHADER,b),E=wd(r,r.FRAGMENT_SHADER,_);r.attachShader(x,w),r.attachShader(x,E),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function L(A){if(n.debug.checkShaderErrors){let C=r.getProgramInfoLog(x)||"",R=r.getShaderInfoLog(w)||"",D=r.getShaderInfoLog(E)||"",N=C.trim(),U=R.trim(),z=D.trim(),F=!0,X=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,w,E);else{let W=Ad(r,w,"vertex"),$=Ad(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+W+`
`+$)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(U===""||z==="")&&(X=!1);X&&(A.diagnostics={runnable:F,programLog:N,vertexShader:{log:U,prefix:p},fragmentShader:{log:z,prefix:d}})}r.deleteShader(w),r.deleteShader(E),P=new ys(r,x),v=z_(r,x)}let P;this.getUniforms=function(){return P===void 0&&L(this),P};let v;this.getAttributes=function(){return v===void 0&&L(this),v};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(x,L_)),y},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=I_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=E,this}function j_(n,e,t,i,r,s,o){let a=new eo,c=new Cu,l=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures,m=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,y,A,C,R){let D=C.fog,N=R.geometry,U=v.isMeshStandardMaterial?C.environment:null,z=(v.isMeshStandardMaterial?t:e).get(v.envMap||U),F=z&&z.mapping===ho?z.image.height:null,X=g[v.type];v.precision!==null&&(m=r.getMaxPrecision(v.precision),m!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",m,"instead."));let W=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,$=W!==void 0?W.length:0,ne=0;N.morphAttributes.position!==void 0&&(ne=1),N.morphAttributes.normal!==void 0&&(ne=2),N.morphAttributes.color!==void 0&&(ne=3);let _e,ye,ve,q;if(X){let ot=ui[X];_e=ot.vertexShader,ye=ot.fragmentShader}else _e=v.vertexShader,ye=v.fragmentShader,c.update(v),ve=c.getVertexShaderID(v),q=c.getFragmentShaderID(v);let j=n.getRenderTarget(),he=n.state.buffers.depth.getReversed(),Ae=R.isInstancedMesh===!0,J=R.isBatchedMesh===!0,pe=!!v.map,$e=!!v.matcap,k=!!z,Ve=!!v.aoMap,De=!!v.lightMap,Le=!!v.bumpMap,be=!!v.normalMap,He=!!v.displacementMap,de=!!v.emissiveMap,ke=!!v.metalnessMap,pt=!!v.roughnessMap,bt=v.anisotropy>0,I=v.clearcoat>0,S=v.dispersion>0,G=v.iridescence>0,K=v.sheen>0,ie=v.transmission>0,Q=bt&&!!v.anisotropyMap,Pe=I&&!!v.clearcoatMap,ce=I&&!!v.clearcoatNormalMap,Ee=I&&!!v.clearcoatRoughnessMap,Re=G&&!!v.iridescenceMap,oe=G&&!!v.iridescenceThicknessMap,me=K&&!!v.sheenColorMap,Ne=K&&!!v.sheenRoughnessMap,Me=!!v.specularMap,ge=!!v.specularColorMap,qe=!!v.specularIntensityMap,O=ie&&!!v.transmissionMap,le=ie&&!!v.thicknessMap,ue=!!v.gradientMap,we=!!v.alphaMap,se=v.alphaTest>0,ee=!!v.alphaHash,Ce=!!v.extensions,We=Ii;v.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(We=n.toneMapping);let dt={shaderID:X,shaderType:v.type,shaderName:v.name,vertexShader:_e,fragmentShader:ye,defines:v.defines,customVertexShaderID:ve,customFragmentShaderID:q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:m,batching:J,batchingColor:J&&R._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&R.instanceColor!==null,instancingMorph:Ae&&R.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:vr,alphaToCoverage:!!v.alphaToCoverage,map:pe,matcap:$e,envMap:k,envMapMode:k&&z.mapping,envMapCubeUVHeight:F,aoMap:Ve,lightMap:De,bumpMap:Le,normalMap:be,displacementMap:f&&He,emissiveMap:de,normalMapObjectSpace:be&&v.normalMapType===Kf,normalMapTangentSpace:be&&v.normalMapType===ou,metalnessMap:ke,roughnessMap:pt,anisotropy:bt,anisotropyMap:Q,clearcoat:I,clearcoatMap:Pe,clearcoatNormalMap:ce,clearcoatRoughnessMap:Ee,dispersion:S,iridescence:G,iridescenceMap:Re,iridescenceThicknessMap:oe,sheen:K,sheenColorMap:me,sheenRoughnessMap:Ne,specularMap:Me,specularColorMap:ge,specularIntensityMap:qe,transmission:ie,transmissionMap:O,thicknessMap:le,gradientMap:ue,opaque:v.transparent===!1&&v.blending===_r&&v.alphaToCoverage===!1,alphaMap:we,alphaTest:se,alphaHash:ee,combine:v.combine,mapUv:pe&&x(v.map.channel),aoMapUv:Ve&&x(v.aoMap.channel),lightMapUv:De&&x(v.lightMap.channel),bumpMapUv:Le&&x(v.bumpMap.channel),normalMapUv:be&&x(v.normalMap.channel),displacementMapUv:He&&x(v.displacementMap.channel),emissiveMapUv:de&&x(v.emissiveMap.channel),metalnessMapUv:ke&&x(v.metalnessMap.channel),roughnessMapUv:pt&&x(v.roughnessMap.channel),anisotropyMapUv:Q&&x(v.anisotropyMap.channel),clearcoatMapUv:Pe&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:ce&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:me&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&x(v.sheenRoughnessMap.channel),specularMapUv:Me&&x(v.specularMap.channel),specularColorMapUv:ge&&x(v.specularColorMap.channel),specularIntensityMapUv:qe&&x(v.specularIntensityMap.channel),transmissionMapUv:O&&x(v.transmissionMap.channel),thicknessMapUv:le&&x(v.thicknessMap.channel),alphaMapUv:we&&x(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(be||bt),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!N.attributes.uv&&(pe||we),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:he,skinning:R.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ne,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:We,decodeVideoTexture:pe&&v.map.isVideoTexture===!0&&it.getTransfer(v.map.colorSpace)===lt,decodeVideoTextureEmissive:de&&v.emissiveMap.isVideoTexture===!0&&it.getTransfer(v.emissiveMap.colorSpace)===lt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ct,flipSided:v.side===Jt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ce&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&v.extensions.multiDraw===!0||J)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return dt.vertexUv1s=l.has(1),dt.vertexUv2s=l.has(2),dt.vertexUv3s=l.has(3),l.clear(),dt}function d(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let A in v.defines)y.push(A),y.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(M(y,v),b(y,v),y.push(n.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function M(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function b(v,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),v.push(a.mask)}function _(v){let y=g[v.type],A;if(y){let C=ui[y];A=cd.clone(C.uniforms)}else A=v.uniforms;return A}function w(v,y){let A;for(let C=0,R=u.length;C<R;C++){let D=u[C];if(D.cacheKey===y){A=D,++A.usedTimes;break}}return A===void 0&&(A=new $_(n,y,v,s),u.push(A)),A}function E(v){if(--v.usedTimes===0){let y=u.indexOf(v);u[y]=u[u.length-1],u.pop(),v.destroy()}}function L(v){c.remove(v)}function P(){c.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:_,acquireProgram:w,releaseProgram:E,releaseShaderCache:L,programs:u,dispose:P}}function ey(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function ty(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Ld(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Id(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h,f,m,g,x,p){let d=n[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:m,groupOrder:g,renderOrder:h.renderOrder,z:x,group:p},n[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=m,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=x,d.group=p),e++,d}function a(h,f,m,g,x,p){let d=o(h,f,m,g,x,p);m.transmission>0?i.push(d):m.transparent===!0?r.push(d):t.push(d)}function c(h,f,m,g,x,p){let d=o(h,f,m,g,x,p);m.transmission>0?i.unshift(d):m.transparent===!0?r.unshift(d):t.unshift(d)}function l(h,f){t.length>1&&t.sort(h||ty),i.length>1&&i.sort(f||Ld),r.length>1&&r.sort(f||Ld)}function u(){for(let h=e,f=n.length;h<f;h++){let m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function ny(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Id,n.set(i,[o])):r>=s.length?(o=new Id,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function iy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new re};break;case"SpotLight":t={position:new B,direction:new B,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new re,groundColor:new re};break;case"RectAreaLight":t={color:new re,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function ry(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function oy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ay(n){let e=new iy,t=ry(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new B);let r=new B,s=new wt,o=new wt;function a(l){let u=0,h=0,f=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let m=0,g=0,x=0,p=0,d=0,M=0,b=0,_=0,w=0,E=0,L=0;l.sort(oy);for(let v=0,y=l.length;v<y;v++){let A=l[v],C=A.color,R=A.intensity,D=A.distance,N=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=C.r*R,h+=C.g*R,f+=C.b*R;else if(A.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(A.sh.coefficients[U],R);L++}else if(A.isDirectionalLight){let U=e.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let z=A.shadow,F=t.get(A);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize=z.mapSize,i.directionalShadow[m]=F,i.directionalShadowMap[m]=N,i.directionalShadowMatrix[m]=A.shadow.matrix,M++}i.directional[m]=U,m++}else if(A.isSpotLight){let U=e.get(A);U.position.setFromMatrixPosition(A.matrixWorld),U.color.copy(C).multiplyScalar(R),U.distance=D,U.coneCos=Math.cos(A.angle),U.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),U.decay=A.decay,i.spot[x]=U;let z=A.shadow;if(A.map&&(i.spotLightMap[w]=A.map,w++,z.updateMatrices(A),A.castShadow&&E++),i.spotLightMatrix[x]=z.matrix,A.castShadow){let F=t.get(A);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize=z.mapSize,i.spotShadow[x]=F,i.spotShadowMap[x]=N,_++}x++}else if(A.isRectAreaLight){let U=e.get(A);U.color.copy(C).multiplyScalar(R),U.halfWidth.set(A.width*.5,0,0),U.halfHeight.set(0,A.height*.5,0),i.rectArea[p]=U,p++}else if(A.isPointLight){let U=e.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),U.distance=A.distance,U.decay=A.decay,A.castShadow){let z=A.shadow,F=t.get(A);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize=z.mapSize,F.shadowCameraNear=z.camera.near,F.shadowCameraFar=z.camera.far,i.pointShadow[g]=F,i.pointShadowMap[g]=N,i.pointShadowMatrix[g]=A.shadow.matrix,b++}i.point[g]=U,g++}else if(A.isHemisphereLight){let U=e.get(A);U.skyColor.copy(A.color).multiplyScalar(R),U.groundColor.copy(A.groundColor).multiplyScalar(R),i.hemi[d]=U,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2):(i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let P=i.hash;(P.directionalLength!==m||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==p||P.hemiLength!==d||P.numDirectionalShadows!==M||P.numPointShadows!==b||P.numSpotShadows!==_||P.numSpotMaps!==w||P.numLightProbes!==L)&&(i.directional.length=m,i.spot.length=x,i.rectArea.length=p,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=_+w-E,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=L,P.directionalLength=m,P.pointLength=g,P.spotLength=x,P.rectAreaLength=p,P.hemiLength=d,P.numDirectionalShadows=M,P.numPointShadows=b,P.numSpotShadows=_,P.numSpotMaps=w,P.numLightProbes=L,i.version=sy++)}function c(l,u){let h=0,f=0,m=0,g=0,x=0,p=u.matrixWorldInverse;for(let d=0,M=l.length;d<M;d++){let b=l[d];if(b.isDirectionalLight){let _=i.directional[h];_.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(p),h++}else if(b.isSpotLight){let _=i.spot[m];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(p),m++}else if(b.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(p),o.identity(),s.copy(b.matrixWorld),s.premultiply(p),o.extractRotation(s),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:i}}function Dd(n){let e=new ay(n),t=[],i=[];function r(u){l.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function ly(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Dd(n),e.set(r,[a])):s>=o.length?(a=new Dd(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function hy(n,e,t){let i=new oo,r=new rt,s=new rt,o=new yt,a=new _a({depthPacking:$f}),c=new ya,l={},u=t.maxTextureSize,h={[Ri]:Jt,[Jt]:Ri,[ct]:ct},f=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:cy,fragmentShader:uy}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new vt;g.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new tt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qc;let d=this.type;this.render=function(E,L,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;let v=n.getRenderTarget(),y=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Qn),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let R=d!==oi&&this.type===oi,D=d===oi&&this.type!==oi;for(let N=0,U=E.length;N<U;N++){let z=E[N],F=z.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);let X=F.getFrameExtents();if(r.multiply(X),s.copy(F.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/X.x),r.x=s.x*X.x,F.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/X.y),r.y=s.y*X.y,F.mapSize.y=s.y)),F.map===null||R===!0||D===!0){let $=this.type!==oi?{minFilter:Rn,magFilter:Rn}:{};F.map!==null&&F.map.dispose(),F.map=new Pn(r.x,r.y,$),F.map.texture.name=z.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();let W=F.getViewportCount();for(let $=0;$<W;$++){let ne=F.getViewport($);o.set(s.x*ne.x,s.y*ne.y,s.x*ne.z,s.y*ne.w),C.viewport(o),F.updateMatrices(z,$),i=F.getFrustum(),_(L,P,F.camera,z,this.type)}F.isPointLightShadow!==!0&&this.type===oi&&M(F,P),F.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(v,y,A)};function M(E,L){let P=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Pn(r.x,r.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(L,null,P,f,x,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(L,null,P,m,x,null)}function b(E,L,P,v){let y=null,A=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(A!==void 0)y=A;else if(y=P.isPointLight===!0?c:a,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let C=y.uuid,R=L.uuid,D=l[C];D===void 0&&(D={},l[C]=D);let N=D[R];N===void 0&&(N=y.clone(),D[R]=N,L.addEventListener("dispose",w)),y=N}if(y.visible=L.visible,y.wireframe=L.wireframe,v===oi?y.side=L.shadowSide!==null?L.shadowSide:L.side:y.side=L.shadowSide!==null?L.shadowSide:h[L.side],y.alphaMap=L.alphaMap,y.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,y.map=L.map,y.clipShadows=L.clipShadows,y.clippingPlanes=L.clippingPlanes,y.clipIntersection=L.clipIntersection,y.displacementMap=L.displacementMap,y.displacementScale=L.displacementScale,y.displacementBias=L.displacementBias,y.wireframeLinewidth=L.wireframeLinewidth,y.linewidth=L.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let C=n.properties.get(y);C.light=P}return y}function _(E,L,P,v,y){if(E.visible===!1)return;if(E.layers.test(L.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===oi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let R=e.update(E),D=E.material;if(Array.isArray(D)){let N=R.groups;for(let U=0,z=N.length;U<z;U++){let F=N[U],X=D[F.materialIndex];if(X&&X.visible){let W=b(E,X,v,y);E.onBeforeShadow(n,E,L,P,R,W,F),n.renderBufferDirect(P,null,R,W,E,F),E.onAfterShadow(n,E,L,P,R,W,F)}}}else if(D.visible){let N=b(E,D,v,y);E.onBeforeShadow(n,E,L,P,R,N,null),n.renderBufferDirect(P,null,R,N,E,null),E.onAfterShadow(n,E,L,P,R,N,null)}}let C=E.children;for(let R=0,D=C.length;R<D;R++)_(C[R],L,P,v,y)}function w(E){E.target.removeEventListener("dispose",w);for(let P in l){let v=l[P],y=E.target.uuid;y in v&&(v[y].dispose(),delete v[y])}}}function dy(n,e){function t(){let O=!1,le=new yt,ue=null,we=new yt(0,0,0,0);return{setMask:function(se){ue!==se&&!O&&(n.colorMask(se,se,se,se),ue=se)},setLocked:function(se){O=se},setClear:function(se,ee,Ce,We,dt){dt===!0&&(se*=We,ee*=We,Ce*=We),le.set(se,ee,Ce,We),we.equals(le)===!1&&(n.clearColor(se,ee,Ce,We),we.copy(le))},reset:function(){O=!1,ue=null,we.set(-1,0,0,0)}}}function i(){let O=!1,le=!1,ue=null,we=null,se=null;return{setReversed:function(ee){if(le!==ee){let Ce=e.get("EXT_clip_control");ee?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),le=ee;let We=se;se=null,this.setClear(We)}},getReversed:function(){return le},setTest:function(ee){ee?j(n.DEPTH_TEST):he(n.DEPTH_TEST)},setMask:function(ee){ue!==ee&&!O&&(n.depthMask(ee),ue=ee)},setFunc:function(ee){if(le&&(ee=fy[ee]),we!==ee){switch(ee){case Pa:n.depthFunc(n.NEVER);break;case La:n.depthFunc(n.ALWAYS);break;case Ia:n.depthFunc(n.LESS);break;case yr:n.depthFunc(n.LEQUAL);break;case Da:n.depthFunc(n.EQUAL);break;case ka:n.depthFunc(n.GEQUAL);break;case Ua:n.depthFunc(n.GREATER);break;case Na:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}we=ee}},setLocked:function(ee){O=ee},setClear:function(ee){se!==ee&&(le&&(ee=1-ee),n.clearDepth(ee),se=ee)},reset:function(){O=!1,ue=null,we=null,se=null,le=!1}}}function r(){let O=!1,le=null,ue=null,we=null,se=null,ee=null,Ce=null,We=null,dt=null;return{setTest:function(ot){O||(ot?j(n.STENCIL_TEST):he(n.STENCIL_TEST))},setMask:function(ot){le!==ot&&!O&&(n.stencilMask(ot),le=ot)},setFunc:function(ot,bi,ii){(ue!==ot||we!==bi||se!==ii)&&(n.stencilFunc(ot,bi,ii),ue=ot,we=bi,se=ii)},setOp:function(ot,bi,ii){(ee!==ot||Ce!==bi||We!==ii)&&(n.stencilOp(ot,bi,ii),ee=ot,Ce=bi,We=ii)},setLocked:function(ot){O=ot},setClear:function(ot){dt!==ot&&(n.clearStencil(ot),dt=ot)},reset:function(){O=!1,le=null,ue=null,we=null,se=null,ee=null,Ce=null,We=null,dt=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,m=[],g=null,x=!1,p=null,d=null,M=null,b=null,_=null,w=null,E=null,L=new re(0,0,0),P=0,v=!1,y=null,A=null,C=null,R=null,D=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,z=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(F)[1]),U=z>=1):F.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),U=z>=2);let X=null,W={},$=n.getParameter(n.SCISSOR_BOX),ne=n.getParameter(n.VIEWPORT),_e=new yt().fromArray($),ye=new yt().fromArray(ne);function ve(O,le,ue,we){let se=new Uint8Array(4),ee=n.createTexture();n.bindTexture(O,ee),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ce=0;Ce<ue;Ce++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,we,0,n.RGBA,n.UNSIGNED_BYTE,se):n.texImage2D(le+Ce,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,se);return ee}let q={};q[n.TEXTURE_2D]=ve(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=ve(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=ve(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=ve(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(n.DEPTH_TEST),o.setFunc(yr),Le(!1),be(Xc),j(n.CULL_FACE),Ve(Qn);function j(O){u[O]!==!0&&(n.enable(O),u[O]=!0)}function he(O){u[O]!==!1&&(n.disable(O),u[O]=!1)}function Ae(O,le){return h[O]!==le?(n.bindFramebuffer(O,le),h[O]=le,O===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=le),O===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=le),!0):!1}function J(O,le){let ue=m,we=!1;if(O){ue=f.get(le),ue===void 0&&(ue=[],f.set(le,ue));let se=O.textures;if(ue.length!==se.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let ee=0,Ce=se.length;ee<Ce;ee++)ue[ee]=n.COLOR_ATTACHMENT0+ee;ue.length=se.length,we=!0}}else ue[0]!==n.BACK&&(ue[0]=n.BACK,we=!0);we&&n.drawBuffers(ue)}function pe(O){return g!==O?(n.useProgram(O),g=O,!0):!1}let $e={[Qi]:n.FUNC_ADD,[Sf]:n.FUNC_SUBTRACT,[wf]:n.FUNC_REVERSE_SUBTRACT};$e[Tf]=n.MIN,$e[Af]=n.MAX;let k={[Ef]:n.ZERO,[Cf]:n.ONE,[Rf]:n.SRC_COLOR,[aa]:n.SRC_ALPHA,[Uf]:n.SRC_ALPHA_SATURATE,[Df]:n.DST_COLOR,[Lf]:n.DST_ALPHA,[Pf]:n.ONE_MINUS_SRC_COLOR,[la]:n.ONE_MINUS_SRC_ALPHA,[kf]:n.ONE_MINUS_DST_COLOR,[If]:n.ONE_MINUS_DST_ALPHA,[Nf]:n.CONSTANT_COLOR,[Ff]:n.ONE_MINUS_CONSTANT_COLOR,[Bf]:n.CONSTANT_ALPHA,[Of]:n.ONE_MINUS_CONSTANT_ALPHA};function Ve(O,le,ue,we,se,ee,Ce,We,dt,ot){if(O===Qn){x===!0&&(he(n.BLEND),x=!1);return}if(x===!1&&(j(n.BLEND),x=!0),O!==Mf){if(O!==p||ot!==v){if((d!==Qi||_!==Qi)&&(n.blendEquation(n.FUNC_ADD),d=Qi,_=Qi),ot)switch(O){case _r:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zc:n.blendFunc(n.ONE,n.ONE);break;case Yc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case _r:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Yc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}M=null,b=null,w=null,E=null,L.set(0,0,0),P=0,p=O,v=ot}return}se=se||le,ee=ee||ue,Ce=Ce||we,(le!==d||se!==_)&&(n.blendEquationSeparate($e[le],$e[se]),d=le,_=se),(ue!==M||we!==b||ee!==w||Ce!==E)&&(n.blendFuncSeparate(k[ue],k[we],k[ee],k[Ce]),M=ue,b=we,w=ee,E=Ce),(We.equals(L)===!1||dt!==P)&&(n.blendColor(We.r,We.g,We.b,dt),L.copy(We),P=dt),p=O,v=!1}function De(O,le){O.side===ct?he(n.CULL_FACE):j(n.CULL_FACE);let ue=O.side===Jt;le&&(ue=!ue),Le(ue),O.blending===_r&&O.transparent===!1?Ve(Qn):Ve(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);let we=O.stencilWrite;a.setTest(we),we&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),de(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):he(n.SAMPLE_ALPHA_TO_COVERAGE)}function Le(O){y!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),y=O)}function be(O){O!==yf?(j(n.CULL_FACE),O!==A&&(O===Xc?n.cullFace(n.BACK):O===vf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):he(n.CULL_FACE),A=O}function He(O){O!==C&&(U&&n.lineWidth(O),C=O)}function de(O,le,ue){O?(j(n.POLYGON_OFFSET_FILL),(R!==le||D!==ue)&&(n.polygonOffset(le,ue),R=le,D=ue)):he(n.POLYGON_OFFSET_FILL)}function ke(O){O?j(n.SCISSOR_TEST):he(n.SCISSOR_TEST)}function pt(O){O===void 0&&(O=n.TEXTURE0+N-1),X!==O&&(n.activeTexture(O),X=O)}function bt(O,le,ue){ue===void 0&&(X===null?ue=n.TEXTURE0+N-1:ue=X);let we=W[ue];we===void 0&&(we={type:void 0,texture:void 0},W[ue]=we),(we.type!==O||we.texture!==le)&&(X!==ue&&(n.activeTexture(ue),X=ue),n.bindTexture(O,le||q[O]),we.type=O,we.texture=le)}function I(){let O=W[X];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{n.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ie(){try{n.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{n.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pe(){try{n.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ce(){try{n.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ee(){try{n.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Re(){try{n.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function oe(){try{n.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function me(O){_e.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),_e.copy(O))}function Ne(O){ye.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),ye.copy(O))}function Me(O,le){let ue=l.get(le);ue===void 0&&(ue=new WeakMap,l.set(le,ue));let we=ue.get(O);we===void 0&&(we=n.getUniformBlockIndex(le,O.name),ue.set(O,we))}function ge(O,le){let we=l.get(le).get(O);c.get(le)!==we&&(n.uniformBlockBinding(le,we,O.__bindingPointIndex),c.set(le,we))}function qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},X=null,W={},h={},f=new WeakMap,m=[],g=null,x=!1,p=null,d=null,M=null,b=null,_=null,w=null,E=null,L=new re(0,0,0),P=0,v=!1,y=null,A=null,C=null,R=null,D=null,_e.set(0,0,n.canvas.width,n.canvas.height),ye.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:j,disable:he,bindFramebuffer:Ae,drawBuffers:J,useProgram:pe,setBlending:Ve,setMaterial:De,setFlipSided:Le,setCullFace:be,setLineWidth:He,setPolygonOffset:de,setScissorTest:ke,activeTexture:pt,bindTexture:bt,unbindTexture:I,compressedTexImage2D:S,compressedTexImage3D:G,texImage2D:Re,texImage3D:oe,updateUBOMapping:Me,uniformBlockBinding:ge,texStorage2D:ce,texStorage3D:Ee,texSubImage2D:K,texSubImage3D:ie,compressedTexSubImage2D:Q,compressedTexSubImage3D:Pe,scissor:me,viewport:Ne,reset:qe}}function py(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new rt,u=new WeakMap,h,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,S){return m?new OffscreenCanvas(I,S):Ks("canvas")}function x(I,S,G){let K=1,ie=bt(I);if((ie.width>G||ie.height>G)&&(K=G/Math.max(ie.width,ie.height)),K<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Q=Math.floor(K*ie.width),Pe=Math.floor(K*ie.height);h===void 0&&(h=g(Q,Pe));let ce=S?g(Q,Pe):h;return ce.width=Q,ce.height=Pe,ce.getContext("2d").drawImage(I,0,0,Q,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Q+"x"+Pe+")."),ce}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),I;return I}function p(I){return I.generateMipmaps}function d(I){n.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(I,S,G,K,ie=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Q=S;if(S===n.RED&&(G===n.FLOAT&&(Q=n.R32F),G===n.HALF_FLOAT&&(Q=n.R16F),G===n.UNSIGNED_BYTE&&(Q=n.R8)),S===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.R8UI),G===n.UNSIGNED_SHORT&&(Q=n.R16UI),G===n.UNSIGNED_INT&&(Q=n.R32UI),G===n.BYTE&&(Q=n.R8I),G===n.SHORT&&(Q=n.R16I),G===n.INT&&(Q=n.R32I)),S===n.RG&&(G===n.FLOAT&&(Q=n.RG32F),G===n.HALF_FLOAT&&(Q=n.RG16F),G===n.UNSIGNED_BYTE&&(Q=n.RG8)),S===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RG8UI),G===n.UNSIGNED_SHORT&&(Q=n.RG16UI),G===n.UNSIGNED_INT&&(Q=n.RG32UI),G===n.BYTE&&(Q=n.RG8I),G===n.SHORT&&(Q=n.RG16I),G===n.INT&&(Q=n.RG32I)),S===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),G===n.UNSIGNED_INT&&(Q=n.RGB32UI),G===n.BYTE&&(Q=n.RGB8I),G===n.SHORT&&(Q=n.RGB16I),G===n.INT&&(Q=n.RGB32I)),S===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),G===n.UNSIGNED_INT&&(Q=n.RGBA32UI),G===n.BYTE&&(Q=n.RGBA8I),G===n.SHORT&&(Q=n.RGBA16I),G===n.INT&&(Q=n.RGBA32I)),S===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),S===n.RGBA){let Pe=ie?Js:it.getTransfer(K);G===n.FLOAT&&(Q=n.RGBA32F),G===n.HALF_FLOAT&&(Q=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Q=Pe===lt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function _(I,S){let G;return I?S===null||S===er||S===ps?G=n.DEPTH24_STENCIL8:S===ci?G=n.DEPTH32F_STENCIL8:S===fs&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===er||S===ps?G=n.DEPTH_COMPONENT24:S===ci?G=n.DEPTH_COMPONENT32F:S===fs&&(G=n.DEPTH_COMPONENT16),G}function w(I,S){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==Rn&&I.minFilter!==qn?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function E(I){let S=I.target;S.removeEventListener("dispose",E),P(S),S.isVideoTexture&&u.delete(S)}function L(I){let S=I.target;S.removeEventListener("dispose",L),y(S)}function P(I){let S=i.get(I);if(S.__webglInit===void 0)return;let G=I.source,K=f.get(G);if(K){let ie=K[S.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&v(I),Object.keys(K).length===0&&f.delete(G)}i.remove(I)}function v(I){let S=i.get(I);n.deleteTexture(S.__webglTexture);let G=I.source,K=f.get(G);delete K[S.__cacheKey],o.memory.textures--}function y(I){let S=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let ie=0;ie<S.__webglFramebuffer[K].length;ie++)n.deleteFramebuffer(S.__webglFramebuffer[K][ie]);else n.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)n.deleteFramebuffer(S.__webglFramebuffer[K]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let G=I.textures;for(let K=0,ie=G.length;K<ie;K++){let Q=i.get(G[K]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(G[K])}i.remove(I)}let A=0;function C(){A=0}function R(){let I=A;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),A+=1,I}function D(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function N(I,S){let G=i.get(I);if(I.isVideoTexture&&ke(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let K=I.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(G,I,S);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+S)}function U(I,S){let G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){q(G,I,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+S)}function z(I,S){let G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){q(G,I,S);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+S)}function F(I,S){let G=i.get(I);if(I.version>0&&G.__version!==I.version){j(G,I,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+S)}let X={[ca]:n.REPEAT,[Yi]:n.CLAMP_TO_EDGE,[ua]:n.MIRRORED_REPEAT},W={[Rn]:n.NEAREST,[Qf]:n.NEAREST_MIPMAP_NEAREST,[fo]:n.NEAREST_MIPMAP_LINEAR,[qn]:n.LINEAR,[Oa]:n.LINEAR_MIPMAP_NEAREST,[ai]:n.LINEAR_MIPMAP_LINEAR},$={[jf]:n.NEVER,[sd]:n.ALWAYS,[ed]:n.LESS,[au]:n.LEQUAL,[td]:n.EQUAL,[rd]:n.GEQUAL,[nd]:n.GREATER,[id]:n.NOTEQUAL};function ne(I,S){if(S.type===ci&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===qn||S.magFilter===Oa||S.magFilter===fo||S.magFilter===ai||S.minFilter===qn||S.minFilter===Oa||S.minFilter===fo||S.minFilter===ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,X[S.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,X[S.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,X[S.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,W[S.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,W[S.minFilter]),S.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,$[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Rn||S.minFilter!==fo&&S.minFilter!==ai||S.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function _e(I,S){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",E));let K=S.source,ie=f.get(K);ie===void 0&&(ie={},f.set(K,ie));let Q=D(S);if(Q!==I.__cacheKey){ie[Q]===void 0&&(ie[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ie[Q].usedTimes++;let Pe=ie[I.__cacheKey];Pe!==void 0&&(ie[I.__cacheKey].usedTimes--,Pe.usedTimes===0&&v(S)),I.__cacheKey=Q,I.__webglTexture=ie[Q].texture}return G}function ye(I,S,G){return Math.floor(Math.floor(I/G)/S)}function ve(I,S,G,K){let Q=I.updateRanges;if(Q.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,G,K,S.data);else{Q.sort((oe,me)=>oe.start-me.start);let Pe=0;for(let oe=1;oe<Q.length;oe++){let me=Q[Pe],Ne=Q[oe],Me=me.start+me.count,ge=ye(Ne.start,S.width,4),qe=ye(me.start,S.width,4);Ne.start<=Me+1&&ge===qe&&ye(Ne.start+Ne.count-1,S.width,4)===ge?me.count=Math.max(me.count,Ne.start+Ne.count-me.start):(++Pe,Q[Pe]=Ne)}Q.length=Pe+1;let ce=n.getParameter(n.UNPACK_ROW_LENGTH),Ee=n.getParameter(n.UNPACK_SKIP_PIXELS),Re=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let oe=0,me=Q.length;oe<me;oe++){let Ne=Q[oe],Me=Math.floor(Ne.start/4),ge=Math.ceil(Ne.count/4),qe=Me%S.width,O=Math.floor(Me/S.width),le=ge,ue=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,qe),n.pixelStorei(n.UNPACK_SKIP_ROWS,O),t.texSubImage2D(n.TEXTURE_2D,0,qe,O,le,ue,G,K,S.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ce),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ee),n.pixelStorei(n.UNPACK_SKIP_ROWS,Re)}}function q(I,S,G){let K=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=n.TEXTURE_3D);let ie=_e(I,S),Q=S.source;t.bindTexture(K,I.__webglTexture,n.TEXTURE0+G);let Pe=i.get(Q);if(Q.version!==Pe.__version||ie===!0){t.activeTexture(n.TEXTURE0+G);let ce=it.getPrimaries(it.workingColorSpace),Ee=S.colorSpace===Di?null:it.getPrimaries(S.colorSpace),Re=S.colorSpace===Di||ce===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let oe=x(S.image,!1,r.maxTextureSize);oe=pt(S,oe);let me=s.convert(S.format,S.colorSpace),Ne=s.convert(S.type),Me=b(S.internalFormat,me,Ne,S.colorSpace,S.isVideoTexture);ne(K,S);let ge,qe=S.mipmaps,O=S.isVideoTexture!==!0,le=Pe.__version===void 0||ie===!0,ue=Q.dataReady,we=w(S,oe);if(S.isDepthTexture)Me=_(S.format===ms,S.type),le&&(O?t.texStorage2D(n.TEXTURE_2D,1,Me,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,Me,oe.width,oe.height,0,me,Ne,null));else if(S.isDataTexture)if(qe.length>0){O&&le&&t.texStorage2D(n.TEXTURE_2D,we,Me,qe[0].width,qe[0].height);for(let se=0,ee=qe.length;se<ee;se++)ge=qe[se],O?ue&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,ge.width,ge.height,me,Ne,ge.data):t.texImage2D(n.TEXTURE_2D,se,Me,ge.width,ge.height,0,me,Ne,ge.data);S.generateMipmaps=!1}else O?(le&&t.texStorage2D(n.TEXTURE_2D,we,Me,oe.width,oe.height),ue&&ve(S,oe,me,Ne)):t.texImage2D(n.TEXTURE_2D,0,Me,oe.width,oe.height,0,me,Ne,oe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){O&&le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Me,qe[0].width,qe[0].height,oe.depth);for(let se=0,ee=qe.length;se<ee;se++)if(ge=qe[se],S.format!==Ln)if(me!==null)if(O){if(ue)if(S.layerUpdates.size>0){let Ce=gu(ge.width,ge.height,S.format,S.type);for(let We of S.layerUpdates){let dt=ge.data.subarray(We*Ce/ge.data.BYTES_PER_ELEMENT,(We+1)*Ce/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,We,ge.width,ge.height,1,me,dt)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,ge.width,ge.height,oe.depth,me,ge.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,Me,ge.width,ge.height,oe.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?ue&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,ge.width,ge.height,oe.depth,me,Ne,ge.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,Me,ge.width,ge.height,oe.depth,0,me,Ne,ge.data)}else{O&&le&&t.texStorage2D(n.TEXTURE_2D,we,Me,qe[0].width,qe[0].height);for(let se=0,ee=qe.length;se<ee;se++)ge=qe[se],S.format!==Ln?me!==null?O?ue&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,ge.width,ge.height,me,ge.data):t.compressedTexImage2D(n.TEXTURE_2D,se,Me,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?ue&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,ge.width,ge.height,me,Ne,ge.data):t.texImage2D(n.TEXTURE_2D,se,Me,ge.width,ge.height,0,me,Ne,ge.data)}else if(S.isDataArrayTexture)if(O){if(le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Me,oe.width,oe.height,oe.depth),ue)if(S.layerUpdates.size>0){let se=gu(oe.width,oe.height,S.format,S.type);for(let ee of S.layerUpdates){let Ce=oe.data.subarray(ee*se/oe.data.BYTES_PER_ELEMENT,(ee+1)*se/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,oe.width,oe.height,1,me,Ne,Ce)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,me,Ne,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Me,oe.width,oe.height,oe.depth,0,me,Ne,oe.data);else if(S.isData3DTexture)O?(le&&t.texStorage3D(n.TEXTURE_3D,we,Me,oe.width,oe.height,oe.depth),ue&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,me,Ne,oe.data)):t.texImage3D(n.TEXTURE_3D,0,Me,oe.width,oe.height,oe.depth,0,me,Ne,oe.data);else if(S.isFramebufferTexture){if(le)if(O)t.texStorage2D(n.TEXTURE_2D,we,Me,oe.width,oe.height);else{let se=oe.width,ee=oe.height;for(let Ce=0;Ce<we;Ce++)t.texImage2D(n.TEXTURE_2D,Ce,Me,se,ee,0,me,Ne,null),se>>=1,ee>>=1}}else if(qe.length>0){if(O&&le){let se=bt(qe[0]);t.texStorage2D(n.TEXTURE_2D,we,Me,se.width,se.height)}for(let se=0,ee=qe.length;se<ee;se++)ge=qe[se],O?ue&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,me,Ne,ge):t.texImage2D(n.TEXTURE_2D,se,Me,me,Ne,ge);S.generateMipmaps=!1}else if(O){if(le){let se=bt(oe);t.texStorage2D(n.TEXTURE_2D,we,Me,se.width,se.height)}ue&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,Ne,oe)}else t.texImage2D(n.TEXTURE_2D,0,Me,me,Ne,oe);p(S)&&d(K),Pe.__version=Q.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function j(I,S,G){if(S.image.length!==6)return;let K=_e(I,S),ie=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+G);let Q=i.get(ie);if(ie.version!==Q.__version||K===!0){t.activeTexture(n.TEXTURE0+G);let Pe=it.getPrimaries(it.workingColorSpace),ce=S.colorSpace===Di?null:it.getPrimaries(S.colorSpace),Ee=S.colorSpace===Di||Pe===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Re=S.isCompressedTexture||S.image[0].isCompressedTexture,oe=S.image[0]&&S.image[0].isDataTexture,me=[];for(let ee=0;ee<6;ee++)!Re&&!oe?me[ee]=x(S.image[ee],!0,r.maxCubemapSize):me[ee]=oe?S.image[ee].image:S.image[ee],me[ee]=pt(S,me[ee]);let Ne=me[0],Me=s.convert(S.format,S.colorSpace),ge=s.convert(S.type),qe=b(S.internalFormat,Me,ge,S.colorSpace),O=S.isVideoTexture!==!0,le=Q.__version===void 0||K===!0,ue=ie.dataReady,we=w(S,Ne);ne(n.TEXTURE_CUBE_MAP,S);let se;if(Re){O&&le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,we,qe,Ne.width,Ne.height);for(let ee=0;ee<6;ee++){se=me[ee].mipmaps;for(let Ce=0;Ce<se.length;Ce++){let We=se[Ce];S.format!==Ln?Me!==null?O?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ce,0,0,We.width,We.height,Me,We.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ce,qe,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ce,0,0,We.width,We.height,Me,ge,We.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ce,qe,We.width,We.height,0,Me,ge,We.data)}}}else{if(se=S.mipmaps,O&&le){se.length>0&&we++;let ee=bt(me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,we,qe,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(oe){O?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,me[ee].width,me[ee].height,Me,ge,me[ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,qe,me[ee].width,me[ee].height,0,Me,ge,me[ee].data);for(let Ce=0;Ce<se.length;Ce++){let dt=se[Ce].image[ee].image;O?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ce+1,0,0,dt.width,dt.height,Me,ge,dt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ce+1,qe,dt.width,dt.height,0,Me,ge,dt.data)}}else{O?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Me,ge,me[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,qe,Me,ge,me[ee]);for(let Ce=0;Ce<se.length;Ce++){let We=se[Ce];O?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ce+1,0,0,Me,ge,We.image[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ce+1,qe,Me,ge,We.image[ee])}}}p(S)&&d(n.TEXTURE_CUBE_MAP),Q.__version=ie.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function he(I,S,G,K,ie,Q){let Pe=s.convert(G.format,G.colorSpace),ce=s.convert(G.type),Ee=b(G.internalFormat,Pe,ce,G.colorSpace),Re=i.get(S),oe=i.get(G);if(oe.__renderTarget=S,!Re.__hasExternalTextures){let me=Math.max(1,S.width>>Q),Ne=Math.max(1,S.height>>Q);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,Q,Ee,me,Ne,S.depth,0,Pe,ce,null):t.texImage2D(ie,Q,Ee,me,Ne,0,Pe,ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),de(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,ie,oe.__webglTexture,0,He(S)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,ie,oe.__webglTexture,Q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ae(I,S,G){if(n.bindRenderbuffer(n.RENDERBUFFER,I),S.depthBuffer){let K=S.depthTexture,ie=K&&K.isDepthTexture?K.type:null,Q=_(S.stencilBuffer,ie),Pe=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=He(S);de(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce,Q,S.width,S.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,Q,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Q,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,I)}else{let K=S.textures;for(let ie=0;ie<K.length;ie++){let Q=K[ie],Pe=s.convert(Q.format,Q.colorSpace),ce=s.convert(Q.type),Ee=b(Q.internalFormat,Pe,ce,Q.colorSpace),Re=He(S);G&&de(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re,Ee,S.width,S.height):de(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re,Ee,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Ee,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function J(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(S.depthTexture);K.__renderTarget=S,(!K.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),N(S.depthTexture,0);let ie=K.__webglTexture,Q=He(S);if(S.depthTexture.format===is)de(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(S.depthTexture.format===ms)de(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function pe(I){let S=i.get(I),G=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let K=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){let ie=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",ie)};K.addEventListener("dispose",ie),S.__depthDisposeCallback=ie}S.__boundDepthTexture=K}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let K=I.texture.mipmaps;K&&K.length>0?J(S.__webglFramebuffer[0],I):J(S.__webglFramebuffer,I)}else if(G){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=n.createRenderbuffer(),Ae(S.__webglDepthbuffer[K],I,!1);else{let ie=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,Q)}}else{let K=I.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Ae(S.__webglDepthbuffer,I,!1);else{let ie=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,Q)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function $e(I,S,G){let K=i.get(I);S!==void 0&&he(K.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&pe(I)}function k(I){let S=I.texture,G=i.get(I),K=i.get(S);I.addEventListener("dispose",L);let ie=I.textures,Q=I.isWebGLCubeRenderTarget===!0,Pe=ie.length>1;if(Pe||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=S.version,o.memory.textures++),Q){G.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[ce]=[];for(let Ee=0;Ee<S.mipmaps.length;Ee++)G.__webglFramebuffer[ce][Ee]=n.createFramebuffer()}else G.__webglFramebuffer[ce]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let ce=0;ce<S.mipmaps.length;ce++)G.__webglFramebuffer[ce]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let ce=0,Ee=ie.length;ce<Ee;ce++){let Re=i.get(ie[ce]);Re.__webglTexture===void 0&&(Re.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&de(I)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ce=0;ce<ie.length;ce++){let Ee=ie[ce];G.__webglColorRenderbuffer[ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[ce]);let Re=s.convert(Ee.format,Ee.colorSpace),oe=s.convert(Ee.type),me=b(Ee.internalFormat,Re,oe,Ee.colorSpace,I.isXRRenderTarget===!0),Ne=He(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,me,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,G.__webglColorRenderbuffer[ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Ae(G.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),ne(n.TEXTURE_CUBE_MAP,S);for(let ce=0;ce<6;ce++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ee=0;Ee<S.mipmaps.length;Ee++)he(G.__webglFramebuffer[ce][Ee],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ee);else he(G.__webglFramebuffer[ce],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);p(S)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let ce=0,Ee=ie.length;ce<Ee;ce++){let Re=ie[ce],oe=i.get(Re),me=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(me=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(me,oe.__webglTexture),ne(me,Re),he(G.__webglFramebuffer,I,Re,n.COLOR_ATTACHMENT0+ce,me,0),p(Re)&&d(me)}t.unbindTexture()}else{let ce=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ce=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,K.__webglTexture),ne(ce,S),S.mipmaps&&S.mipmaps.length>0)for(let Ee=0;Ee<S.mipmaps.length;Ee++)he(G.__webglFramebuffer[Ee],I,S,n.COLOR_ATTACHMENT0,ce,Ee);else he(G.__webglFramebuffer,I,S,n.COLOR_ATTACHMENT0,ce,0);p(S)&&d(ce),t.unbindTexture()}I.depthBuffer&&pe(I)}function Ve(I){let S=I.textures;for(let G=0,K=S.length;G<K;G++){let ie=S[G];if(p(ie)){let Q=M(I),Pe=i.get(ie).__webglTexture;t.bindTexture(Q,Pe),d(Q),t.unbindTexture()}}}let De=[],Le=[];function be(I){if(I.samples>0){if(de(I)===!1){let S=I.textures,G=I.width,K=I.height,ie=n.COLOR_BUFFER_BIT,Q=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(I),ce=S.length>1;if(ce)for(let Re=0;Re<S.length;Re++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);let Ee=I.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Re=0;Re<S.length;Re++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Re]);let oe=i.get(S[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,oe,0)}n.blitFramebuffer(0,0,G,K,0,0,G,K,ie,n.NEAREST),c===!0&&(De.length=0,Le.length=0,De.push(n.COLOR_ATTACHMENT0+Re),I.depthBuffer&&I.resolveDepthBuffer===!1&&(De.push(Q),Le.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Le)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,De))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ce)for(let Re=0;Re<S.length;Re++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Re]);let oe=i.get(S[Re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,oe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let S=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function He(I){return Math.min(r.maxSamples,I.samples)}function de(I){let S=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ke(I){let S=o.render.frame;u.get(I)!==S&&(u.set(I,S),I.update())}function pt(I,S){let G=I.colorSpace,K=I.format,ie=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==vr&&G!==Di&&(it.getTransfer(G)===lt?(K!==Ln||ie!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function bt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=R,this.resetTextureUnits=C,this.setTexture2D=N,this.setTexture2DArray=U,this.setTexture3D=z,this.setTextureCube=F,this.rebindTextures=$e,this.setupRenderTarget=k,this.updateRenderTargetMipmap=Ve,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=he,this.useMultisampledRTT=de}function my(n,e){function t(i,r=Di){let s,o=it.getTransfer(r);if(i===li)return n.UNSIGNED_BYTE;if(i===Va)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ha)return n.UNSIGNED_SHORT_5_5_5_1;if(i===eu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===tu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Kc)return n.BYTE;if(i===jc)return n.SHORT;if(i===fs)return n.UNSIGNED_SHORT;if(i===za)return n.INT;if(i===er)return n.UNSIGNED_INT;if(i===ci)return n.FLOAT;if(i===ds)return n.HALF_FLOAT;if(i===nu)return n.ALPHA;if(i===iu)return n.RGB;if(i===Ln)return n.RGBA;if(i===is)return n.DEPTH_COMPONENT;if(i===ms)return n.DEPTH_STENCIL;if(i===ru)return n.RED;if(i===Ga)return n.RED_INTEGER;if(i===su)return n.RG;if(i===Wa)return n.RG_INTEGER;if(i===Xa)return n.RGBA_INTEGER;if(i===po||i===mo||i===go||i===xo)if(o===lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===po)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===mo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===go)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===po)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===mo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===go)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qa||i===Za||i===Ya||i===Qa)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===qa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Za)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ya)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ja||i===$a||i===Ka)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ja||i===$a)return o===lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ka)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ja||i===el||i===tl||i===nl||i===il||i===rl||i===sl||i===ol||i===al||i===ll||i===cl||i===ul||i===hl||i===fl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ja)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===el)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===tl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===nl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===il)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===rl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===sl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ol)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===al)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ll)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ul)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===dl||i===pl||i===ml)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===dl)return o===lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ml)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gl||i===xl||i===_l||i===yl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===gl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===xl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_l)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ps?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function yy(n,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,fu(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function r(p,d,M,b,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(p,d):d.isMeshToonMaterial?(s(p,d),h(p,d)):d.isMeshPhongMaterial?(s(p,d),u(p,d)):d.isMeshStandardMaterial?(s(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,_)):d.isMeshMatcapMaterial?(s(p,d),g(p,d)):d.isMeshDepthMaterial?s(p,d):d.isMeshDistanceMaterial?(s(p,d),x(p,d)):d.isMeshNormalMaterial?s(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?c(p,d,M,b):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Jt&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Jt&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let M=e.get(d),b=M.envMap,_=M.envMapRotation;b&&(p.envMap.value=b,Er.copy(_),Er.x*=-1,Er.y*=-1,Er.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Er.y*=-1,Er.z*=-1),p.envMapRotation.value.setFromMatrix4(_y.makeRotationFromEuler(Er)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,M,b){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*M,p.scale.value=b*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function h(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,M){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Jt&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function x(p,d){let M=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function vy(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,b){let _=b.program;i.uniformBlockBinding(M,_)}function l(M,b){let _=r[M.id];_===void 0&&(g(M),_=u(M),r[M.id]=_,M.addEventListener("dispose",p));let w=b.program;i.updateUBOMapping(M,w);let E=e.render.frame;s[M.id]!==E&&(f(M),s[M.id]=E)}function u(M){let b=h();M.__bindingPointIndex=b;let _=n.createBuffer(),w=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,w,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,_),_}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let b=r[M.id],_=M.uniforms,w=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let E=0,L=_.length;E<L;E++){let P=Array.isArray(_[E])?_[E]:[_[E]];for(let v=0,y=P.length;v<y;v++){let A=P[v];if(m(A,E,v,w)===!0){let C=A.__offset,R=Array.isArray(A.value)?A.value:[A.value],D=0;for(let N=0;N<R.length;N++){let U=R[N],z=x(U);typeof U=="number"||typeof U=="boolean"?(A.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,C+D,A.__data)):U.isMatrix3?(A.__data[0]=U.elements[0],A.__data[1]=U.elements[1],A.__data[2]=U.elements[2],A.__data[3]=0,A.__data[4]=U.elements[3],A.__data[5]=U.elements[4],A.__data[6]=U.elements[5],A.__data[7]=0,A.__data[8]=U.elements[6],A.__data[9]=U.elements[7],A.__data[10]=U.elements[8],A.__data[11]=0):(U.toArray(A.__data,D),D+=z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(M,b,_,w){let E=M.value,L=b+"_"+_;if(w[L]===void 0)return typeof E=="number"||typeof E=="boolean"?w[L]=E:w[L]=E.clone(),!0;{let P=w[L];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return w[L]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function g(M){let b=M.uniforms,_=0,w=16;for(let L=0,P=b.length;L<P;L++){let v=Array.isArray(b[L])?b[L]:[b[L]];for(let y=0,A=v.length;y<A;y++){let C=v[y],R=Array.isArray(C.value)?C.value:[C.value];for(let D=0,N=R.length;D<N;D++){let U=R[D],z=x(U),F=_%w,X=F%z.boundary,W=F+X;_+=X,W!==0&&w-W<z.storage&&(_+=w-W),C.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=_,_+=z.storage}}}let E=_%w;return E>0&&(_+=w-E),M.__size=_,M.__cache={},this}function x(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function p(M){let b=M.target;b.removeEventListener("dispose",p);let _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function d(){for(let M in r)n.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:c,update:l,dispose:d}}var Y0,Q0,J0,$0,K0,j0,eg,tg,ng,ig,rg,sg,og,ag,lg,cg,ug,hg,fg,dg,pg,mg,gg,xg,_g,yg,vg,bg,Mg,Sg,wg,Tg,Ag,Eg,Cg,Rg,Pg,Lg,Ig,Dg,kg,Ug,Ng,Fg,Bg,Og,zg,Vg,Hg,Gg,Wg,Xg,qg,Zg,Yg,Qg,Jg,$g,Kg,jg,e1,t1,n1,i1,r1,s1,o1,a1,l1,c1,u1,h1,f1,d1,p1,m1,g1,x1,_1,y1,v1,b1,M1,S1,w1,T1,A1,E1,C1,R1,P1,L1,I1,D1,k1,U1,N1,F1,B1,O1,z1,V1,H1,G1,W1,X1,q1,Z1,Y1,Q1,J1,$1,K1,j1,ex,tx,nx,ix,rx,sx,ox,ax,lx,cx,ux,hx,fx,dx,px,mx,gx,xx,_x,yx,vx,bx,Mx,Sx,wx,Tx,Ax,Ye,fe,ui,vl,Ar,Ex,_s,hd,Rr,_u,fd,yu,vu,bu,Mu,Cr,xs,dd,kx,Sl,Ud,xd,Nd,Fd,Bd,_d,yd,vd,bd,Md,wu,Tu,Au,Su,ys,L_,I_,Td,Ml,V_,H_,W_,K_,Cu,Ru,sy,cy,uy,fy,gy,xy,Pu,Lu,Er,_y,wl,yn=nt(()=>{xu();xu();Y0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Q0=`#ifdef USE_ALPHAHASH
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
#endif`,J0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,K0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,j0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eg=`#ifdef USE_AOMAP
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
#endif`,tg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ng=`#ifdef USE_BATCHING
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
#endif`,ig=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,og=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ag=`#ifdef USE_IRIDESCENCE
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
#endif`,lg=`#ifdef USE_BUMPMAP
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
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xg=`#define PI 3.141592653589793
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
} // validated`,_g=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yg=`vec3 transformedNormal = objectNormal;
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
#endif`,vg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Eg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ig=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ug=`#ifdef USE_GRADIENTMAP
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
}`,Ng=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Og=`uniform bool receiveShadow;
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
#endif`,zg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xg=`PhysicalMaterial material;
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
#endif`,qg=`struct PhysicalMaterial {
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
}`,Zg=`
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
#endif`,Yg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,e1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,t1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,n1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,i1=`#if defined( USE_POINTS_UV )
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
#endif`,r1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,s1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,a1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,l1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c1=`#ifdef USE_MORPHTARGETS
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
#endif`,u1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,f1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,d1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,g1=`#ifdef USE_NORMALMAP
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
#endif`,x1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,M1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,S1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,E1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,R1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,I1=`float getShadowMask() {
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
}`,D1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,k1=`#ifdef USE_SKINNING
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
#endif`,U1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N1=`#ifdef USE_SKINNING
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
#endif`,F1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,z1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V1=`#ifdef USE_TRANSMISSION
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
#endif`,H1=`#ifdef USE_TRANSMISSION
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
#endif`,G1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y1=`uniform sampler2D t2D;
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
}`,Q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j1=`#include <common>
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
}`,ex=`#if DEPTH_PACKING == 3200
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
}`,tx=`#define DISTANCE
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
}`,nx=`#define DISTANCE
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sx=`uniform float scale;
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
}`,ox=`uniform vec3 diffuse;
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
}`,ax=`#include <common>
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
}`,lx=`uniform vec3 diffuse;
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
}`,cx=`#define LAMBERT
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
}`,ux=`#define LAMBERT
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
}`,hx=`#define MATCAP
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
}`,fx=`#define MATCAP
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
}`,dx=`#define NORMAL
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
}`,px=`#define NORMAL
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
}`,mx=`#define PHONG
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
}`,gx=`#define PHONG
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
}`,xx=`#define STANDARD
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
}`,_x=`#define STANDARD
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
}`,yx=`#define TOON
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
}`,vx=`#define TOON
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
}`,bx=`uniform float size;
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
}`,Mx=`uniform vec3 diffuse;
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
}`,Sx=`#include <common>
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
}`,wx=`uniform vec3 color;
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
}`,Tx=`uniform float rotation;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Y0,alphahash_pars_fragment:Q0,alphamap_fragment:J0,alphamap_pars_fragment:$0,alphatest_fragment:K0,alphatest_pars_fragment:j0,aomap_fragment:eg,aomap_pars_fragment:tg,batching_pars_vertex:ng,batching_vertex:ig,begin_vertex:rg,beginnormal_vertex:sg,bsdfs:og,iridescence_fragment:ag,bumpmap_pars_fragment:lg,clipping_planes_fragment:cg,clipping_planes_pars_fragment:ug,clipping_planes_pars_vertex:hg,clipping_planes_vertex:fg,color_fragment:dg,color_pars_fragment:pg,color_pars_vertex:mg,color_vertex:gg,common:xg,cube_uv_reflection_fragment:_g,defaultnormal_vertex:yg,displacementmap_pars_vertex:vg,displacementmap_vertex:bg,emissivemap_fragment:Mg,emissivemap_pars_fragment:Sg,colorspace_fragment:wg,colorspace_pars_fragment:Tg,envmap_fragment:Ag,envmap_common_pars_fragment:Eg,envmap_pars_fragment:Cg,envmap_pars_vertex:Rg,envmap_physical_pars_fragment:zg,envmap_vertex:Pg,fog_vertex:Lg,fog_pars_vertex:Ig,fog_fragment:Dg,fog_pars_fragment:kg,gradientmap_pars_fragment:Ug,lightmap_pars_fragment:Ng,lights_lambert_fragment:Fg,lights_lambert_pars_fragment:Bg,lights_pars_begin:Og,lights_toon_fragment:Vg,lights_toon_pars_fragment:Hg,lights_phong_fragment:Gg,lights_phong_pars_fragment:Wg,lights_physical_fragment:Xg,lights_physical_pars_fragment:qg,lights_fragment_begin:Zg,lights_fragment_maps:Yg,lights_fragment_end:Qg,logdepthbuf_fragment:Jg,logdepthbuf_pars_fragment:$g,logdepthbuf_pars_vertex:Kg,logdepthbuf_vertex:jg,map_fragment:e1,map_pars_fragment:t1,map_particle_fragment:n1,map_particle_pars_fragment:i1,metalnessmap_fragment:r1,metalnessmap_pars_fragment:s1,morphinstance_vertex:o1,morphcolor_vertex:a1,morphnormal_vertex:l1,morphtarget_pars_vertex:c1,morphtarget_vertex:u1,normal_fragment_begin:h1,normal_fragment_maps:f1,normal_pars_fragment:d1,normal_pars_vertex:p1,normal_vertex:m1,normalmap_pars_fragment:g1,clearcoat_normal_fragment_begin:x1,clearcoat_normal_fragment_maps:_1,clearcoat_pars_fragment:y1,iridescence_pars_fragment:v1,opaque_fragment:b1,packing:M1,premultiplied_alpha_fragment:S1,project_vertex:w1,dithering_fragment:T1,dithering_pars_fragment:A1,roughnessmap_fragment:E1,roughnessmap_pars_fragment:C1,shadowmap_pars_fragment:R1,shadowmap_pars_vertex:P1,shadowmap_vertex:L1,shadowmask_pars_fragment:I1,skinbase_vertex:D1,skinning_pars_vertex:k1,skinning_vertex:U1,skinnormal_vertex:N1,specularmap_fragment:F1,specularmap_pars_fragment:B1,tonemapping_fragment:O1,tonemapping_pars_fragment:z1,transmission_fragment:V1,transmission_pars_fragment:H1,uv_pars_fragment:G1,uv_pars_vertex:W1,uv_vertex:X1,worldpos_vertex:q1,background_vert:Z1,background_frag:Y1,backgroundCube_vert:Q1,backgroundCube_frag:J1,cube_vert:$1,cube_frag:K1,depth_vert:j1,depth_frag:ex,distanceRGBA_vert:tx,distanceRGBA_frag:nx,equirect_vert:ix,equirect_frag:rx,linedashed_vert:sx,linedashed_frag:ox,meshbasic_vert:ax,meshbasic_frag:lx,meshlambert_vert:cx,meshlambert_frag:ux,meshmatcap_vert:hx,meshmatcap_frag:fx,meshnormal_vert:dx,meshnormal_frag:px,meshphong_vert:mx,meshphong_frag:gx,meshphysical_vert:xx,meshphysical_frag:_x,meshtoon_vert:yx,meshtoon_frag:vx,points_vert:bx,points_frag:Mx,shadow_vert:Sx,shadow_frag:wx,sprite_vert:Tx,sprite_frag:Ax},fe={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},ui={basic:{uniforms:Wt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Wt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new re(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Wt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Wt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Wt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new re(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Wt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Wt([fe.points,fe.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Wt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Wt([fe.common,fe.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Wt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Wt([fe.sprite,fe.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Wt([fe.common,fe.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Wt([fe.lights,fe.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};ui.physical={uniforms:Wt([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};vl={r:0,b:0,g:0},Ar=new Zn,Ex=new wt;_s=4,hd=[.125,.215,.35,.446,.526,.582],Rr=20,_u=new hs,fd=new re,yu=null,vu=0,bu=0,Mu=!1,Cr=(1+Math.sqrt(5))/2,xs=1/Cr,dd=[new B(-Cr,xs,0),new B(Cr,xs,0),new B(-xs,0,Cr),new B(xs,0,Cr),new B(0,Cr,-xs),new B(0,Cr,xs),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],kx=new B,Sl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=kx}=s;yu=this._renderer.getRenderTarget(),vu=this._renderer.getActiveCubeFace(),bu=this._renderer.getActiveMipmapLevel(),Mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(yu,vu,bu),this._renderer.xr.enabled=Mu,e.scissorTest=!1,bl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Sr||e.mapping===wr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),yu=this._renderer.getRenderTarget(),vu=this._renderer.getActiveCubeFace(),bu=this._renderer.getActiveMipmapLevel(),Mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:qn,minFilter:qn,generateMipmaps:!1,type:ds,format:Ln,colorSpace:vr,depthBuffer:!1},r=pd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pd(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ux(s)),this._blurMaterial=Nx(s,e,t)}return r}_compileMaterial(e){let t=new tt(this._lodPlanes[0],e);this._renderer.compile(t,_u)}_sceneToCubeUV(e,t,i,r,s){let c=new on(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,m=h.toneMapping;h.getClearColor(fd),h.toneMapping=Ii,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));let x=new Yn({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),p=new tt(new ls,x),d=!1,M=e.background;M?M.isColor&&(x.color.copy(M),e.background=null,d=!0):(x.color.copy(fd),d=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[b],s.y,s.z)):_===1?(c.up.set(0,0,l[b]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[b],s.z)):(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[b]));let w=this._cubeSize;bl(r,_*w,b>2?w:0,w,w),h.setRenderTarget(r),d&&h.render(p,c),h.render(e,c)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=m,h.autoClear=f,e.background=M}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Sr||e.mapping===wr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=gd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=md());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new tt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;bl(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,_u)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=dd[(r-s-1)%dd.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new tt(this._lodPlanes[r],l),f=l.uniforms,m=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Rr-1),x=s/g,p=isFinite(s)?1+Math.floor(u*x):Rr;p>Rr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Rr}`);let d=[],M=0;for(let L=0;L<Rr;++L){let P=L/x,v=Math.exp(-P*P/2);d.push(v),L===0?M+=v:L<p&&(M+=2*v)}for(let L=0;L<d.length;L++)d[L]=d[L]/M;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-i;let _=this._sizeLods[r],w=3*_*(r>b-_s?r-b+_s:0),E=4*(this._cubeSize-_);bl(t,w,E,3*_,2*_),c.setRenderTarget(t),c.render(h,_u)}};Ud=new xn,xd=new ao(1,1),Nd=new js,Fd=new pa,Bd=new ro,_d=[],yd=[],vd=new Float32Array(16),bd=new Float32Array(9),Md=new Float32Array(4);wu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=c_(t.type)}},Tu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=R_(t.type)}},Au=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Su=/(\w+)(\])?(\[|\.)?/g;ys=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);P_(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};L_=37297,I_=0;Td=new Xe;Ml=new B;V_=/^[ \t]*#include +<([\w\d./]+)>/gm;H_=new Map;W_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;K_=0,Cu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ru(e),t.set(e,i)),i}},Ru=class{constructor(e){this.id=K_++,this.code=e,this.usedTimes=0}};sy=0;cy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uy=`uniform sampler2D shadow_pass;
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
}`;fy={[Pa]:La,[Ia]:Ua,[Da]:Na,[yr]:ka,[La]:Pa,[Ua]:Ia,[Na]:Da,[ka]:yr};gy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xy=`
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

}`,Pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new lo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Qt({vertexShader:gy,fragmentShader:xy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new br(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lu=class extends Pi{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,m=null,g=null,x=typeof XRWebGLBinding<"u",p=new Pu,d={},M=t.getContextAttributes(),b=null,_=null,w=[],E=[],L=new rt,P=null,v=new on;v.viewport=new yt;let y=new on;y.viewport=new yt;let A=[v,y],C=new Ra,R=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let j=w[q];return j===void 0&&(j=new cs,w[q]=j),j.getTargetRaySpace()},this.getControllerGrip=function(q){let j=w[q];return j===void 0&&(j=new cs,w[q]=j),j.getGripSpace()},this.getHand=function(q){let j=w[q];return j===void 0&&(j=new cs,w[q]=j),j.getHandSpace()};function N(q){let j=E.indexOf(q.inputSource);if(j===-1)return;let he=w[j];he!==void 0&&(he.update(q.inputSource,q.frame,l||o),he.dispatchEvent({type:q.type,data:q.inputSource}))}function U(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",z);for(let q=0;q<w.length;q++){let j=E[q];j!==null&&(E[q]=null,w[q].disconnect(j))}R=null,D=null,p.reset();for(let q in d)delete d[q];e.setRenderTarget(b),m=null,f=null,h=null,r=null,_=null,ve.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",U),r.addEventListener("inputsourceschange",z),M.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(L),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,Ae=null,J=null;M.depth&&(J=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=M.stencil?ms:is,Ae=M.stencil?ps:er);let pe={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(pe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Pn(f.textureWidth,f.textureHeight,{format:Ln,type:li,depthTexture:new ao(f.textureWidth,f.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let he={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,he),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new Pn(m.framebufferWidth,m.framebufferHeight,{format:Ln,type:li,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),ve.setContext(r),ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function z(q){for(let j=0;j<q.removed.length;j++){let he=q.removed[j],Ae=E.indexOf(he);Ae>=0&&(E[Ae]=null,w[Ae].disconnect(he))}for(let j=0;j<q.added.length;j++){let he=q.added[j],Ae=E.indexOf(he);if(Ae===-1){for(let pe=0;pe<w.length;pe++)if(pe>=E.length){E.push(he),Ae=pe;break}else if(E[pe]===null){E[pe]=he,Ae=pe;break}if(Ae===-1)break}let J=w[Ae];J&&J.connect(he)}}let F=new B,X=new B;function W(q,j,he){F.setFromMatrixPosition(j.matrixWorld),X.setFromMatrixPosition(he.matrixWorld);let Ae=F.distanceTo(X),J=j.projectionMatrix.elements,pe=he.projectionMatrix.elements,$e=J[14]/(J[10]-1),k=J[14]/(J[10]+1),Ve=(J[9]+1)/J[5],De=(J[9]-1)/J[5],Le=(J[8]-1)/J[0],be=(pe[8]+1)/pe[0],He=$e*Le,de=$e*be,ke=Ae/(-Le+be),pt=ke*-Le;if(j.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(pt),q.translateZ(ke),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),J[10]===-1)q.projectionMatrix.copy(j.projectionMatrix),q.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let bt=$e+ke,I=k+ke,S=He-pt,G=de+(Ae-pt),K=Ve*k/I*bt,ie=De*k/I*bt;q.projectionMatrix.makePerspective(S,G,K,ie,bt,I),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function $(q,j){j===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(j.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let j=q.near,he=q.far;p.texture!==null&&(p.depthNear>0&&(j=p.depthNear),p.depthFar>0&&(he=p.depthFar)),C.near=y.near=v.near=j,C.far=y.far=v.far=he,(R!==C.near||D!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),R=C.near,D=C.far),C.layers.mask=q.layers.mask|6,v.layers.mask=C.layers.mask&3,y.layers.mask=C.layers.mask&5;let Ae=q.parent,J=C.cameras;$(C,Ae);for(let pe=0;pe<J.length;pe++)$(J[pe],Ae);J.length===2?W(C,v,y):C.projectionMatrix.copy(v.projectionMatrix),ne(q,C,Ae)};function ne(q,j,he){he===null?q.matrix.copy(j.matrixWorld):(q.matrix.copy(he.matrixWorld),q.matrix.invert(),q.matrix.multiply(j.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(j.projectionMatrix),q.projectionMatrixInverse.copy(j.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=rs*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(C)},this.getCameraTexture=function(q){return d[q]};let _e=null;function ye(q,j){if(u=j.getViewerPose(l||o),g=j,u!==null){let he=u.views;m!==null&&(e.setRenderTargetFramebuffer(_,m.framebuffer),e.setRenderTarget(_));let Ae=!1;he.length!==C.cameras.length&&(C.cameras.length=0,Ae=!0);for(let k=0;k<he.length;k++){let Ve=he[k],De=null;if(m!==null)De=m.getViewport(Ve);else{let be=h.getViewSubImage(f,Ve);De=be.viewport,k===0&&(e.setRenderTargetTextures(_,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(_))}let Le=A[k];Le===void 0&&(Le=new on,Le.layers.enable(k),Le.viewport=new yt,A[k]=Le),Le.matrix.fromArray(Ve.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(Ve.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(De.x,De.y,De.width,De.height),k===0&&(C.matrix.copy(Le.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Ae===!0&&C.cameras.push(Le)}let J=r.enabledFeatures;if(J&&J.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let k=h.getDepthInformation(he[0]);k&&k.isValid&&k.texture&&p.init(k,r.renderState)}if(J&&J.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let k=0;k<he.length;k++){let Ve=he[k].camera;if(Ve){let De=d[Ve];De||(De=new lo,d[Ve]=De);let Le=h.getCameraImage(Ve);De.sourceTexture=Le}}}}for(let he=0;he<w.length;he++){let Ae=E[he],J=w[he];Ae!==null&&J!==void 0&&J.update(Ae,j,l||o)}_e&&_e(q,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}let ve=new kd;ve.setAnimationLoop(ye),this.setAnimationLoop=function(q){_e=q},this.dispose=function(){}}},Er=new Zn,_y=new wt;wl=class{constructor(e={}){let{canvas:t=od(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),x=new Int32Array(4),p=null,d=null,M=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,w=!1;this._outputColorSpace=gn;let E=0,L=0,P=null,v=-1,y=null,A=new yt,C=new yt,R=null,D=new re(0),N=0,U=t.width,z=t.height,F=1,X=null,W=null,$=new yt(0,0,U,z),ne=new yt(0,0,U,z),_e=!1,ye=new oo,ve=!1,q=!1,j=new wt,he=new B,Ae=new yt,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function $e(){return P===null?F:1}let k=i;function Ve(T,V){return t.getContext(T,V)}try{let T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",se,!1),k===null){let V="webgl2";if(k=Ve(V,T),k===null)throw Ve(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let De,Le,be,He,de,ke,pt,bt,I,S,G,K,ie,Q,Pe,ce,Ee,Re,oe,me,Ne,Me,ge,qe;function O(){De=new Bx(k),De.init(),Me=new my(k,De),Le=new Lx(k,De,e,Me),be=new dy(k,De),Le.reversedDepthBuffer&&f&&be.buffers.depth.setReversed(!0),He=new Vx(k),de=new ey,ke=new py(k,De,be,de,Le,Me,He),pt=new Dx(_),bt=new Fx(_),I=new Z0(k),ge=new Rx(k,I),S=new Ox(k,I,He,ge),G=new Gx(k,S,I,He),oe=new Hx(k,Le,ke),ce=new Ix(de),K=new j_(_,pt,bt,De,Le,ge,ce),ie=new yy(_,de),Q=new ny,Pe=new ly(De),Re=new Cx(_,pt,bt,be,G,m,c),Ee=new hy(_,G,Le),qe=new vy(k,He,Le,be),me=new Px(k,De,He),Ne=new zx(k,De,He),He.programs=K.programs,_.capabilities=Le,_.extensions=De,_.properties=de,_.renderLists=Q,_.shadowMap=Ee,_.state=be,_.info=He}O();let le=new Lu(_,k);this.xr=le,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let T=De.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=De.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(T){T!==void 0&&(F=T,this.setSize(U,z,!1))},this.getSize=function(T){return T.set(U,z)},this.setSize=function(T,V,Z=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=T,z=V,t.width=Math.floor(T*F),t.height=Math.floor(V*F),Z===!0&&(t.style.width=T+"px",t.style.height=V+"px"),this.setViewport(0,0,T,V)},this.getDrawingBufferSize=function(T){return T.set(U*F,z*F).floor()},this.setDrawingBufferSize=function(T,V,Z){U=T,z=V,F=Z,t.width=Math.floor(T*Z),t.height=Math.floor(V*Z),this.setViewport(0,0,T,V)},this.getCurrentViewport=function(T){return T.copy(A)},this.getViewport=function(T){return T.copy($)},this.setViewport=function(T,V,Z,Y){T.isVector4?$.set(T.x,T.y,T.z,T.w):$.set(T,V,Z,Y),be.viewport(A.copy($).multiplyScalar(F).round())},this.getScissor=function(T){return T.copy(ne)},this.setScissor=function(T,V,Z,Y){T.isVector4?ne.set(T.x,T.y,T.z,T.w):ne.set(T,V,Z,Y),be.scissor(C.copy(ne).multiplyScalar(F).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(T){be.setScissorTest(_e=T)},this.setOpaqueSort=function(T){X=T},this.setTransparentSort=function(T){W=T},this.getClearColor=function(T){return T.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(T=!0,V=!0,Z=!0){let Y=0;if(T){let H=!1;if(P!==null){let ae=P.texture.format;H=ae===Xa||ae===Wa||ae===Ga}if(H){let ae=P.texture.type,xe=ae===li||ae===er||ae===fs||ae===ps||ae===Va||ae===Ha,Te=Re.getClearColor(),Se=Re.getClearAlpha(),Fe=Te.r,Oe=Te.g,Ie=Te.b;xe?(g[0]=Fe,g[1]=Oe,g[2]=Ie,g[3]=Se,k.clearBufferuiv(k.COLOR,0,g)):(x[0]=Fe,x[1]=Oe,x[2]=Ie,x[3]=Se,k.clearBufferiv(k.COLOR,0,x))}else Y|=k.COLOR_BUFFER_BIT}V&&(Y|=k.DEPTH_BUFFER_BIT),Z&&(Y|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",se,!1),Re.dispose(),Q.dispose(),Pe.dispose(),de.dispose(),pt.dispose(),bt.dispose(),G.dispose(),ge.dispose(),qe.dispose(),K.dispose(),le.dispose(),le.removeEventListener("sessionstart",ii),le.removeEventListener("sessionend",bh),cr.stop()};function ue(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let T=He.autoReset,V=Ee.enabled,Z=Ee.autoUpdate,Y=Ee.needsUpdate,H=Ee.type;O(),He.autoReset=T,Ee.enabled=V,Ee.autoUpdate=Z,Ee.needsUpdate=Y,Ee.type=H}function se(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ee(T){let V=T.target;V.removeEventListener("dispose",ee),Ce(V)}function Ce(T){We(T),de.remove(T)}function We(T){let V=de.get(T).programs;V!==void 0&&(V.forEach(function(Z){K.releaseProgram(Z)}),T.isShaderMaterial&&K.releaseShaderCache(T))}this.renderBufferDirect=function(T,V,Z,Y,H,ae){V===null&&(V=J);let xe=H.isMesh&&H.matrixWorld.determinant()<0,Te=Am(T,V,Z,Y,H);be.setMaterial(Y,xe);let Se=Z.index,Fe=1;if(Y.wireframe===!0){if(Se=S.getWireframeAttribute(Z),Se===void 0)return;Fe=2}let Oe=Z.drawRange,Ie=Z.attributes.position,Ke=Oe.start*Fe,ht=(Oe.start+Oe.count)*Fe;ae!==null&&(Ke=Math.max(Ke,ae.start*Fe),ht=Math.min(ht,(ae.start+ae.count)*Fe)),Se!==null?(Ke=Math.max(Ke,0),ht=Math.min(ht,Se.count)):Ie!=null&&(Ke=Math.max(Ke,0),ht=Math.min(ht,Ie.count));let At=ht-Ke;if(At<0||At===1/0)return;ge.setup(H,Y,Te,Z,Se);let mt,ft=me;if(Se!==null&&(mt=I.get(Se),ft=Ne,ft.setIndex(mt)),H.isMesh)Y.wireframe===!0?(be.setLineWidth(Y.wireframeLinewidth*$e()),ft.setMode(k.LINES)):ft.setMode(k.TRIANGLES);else if(H.isLine){let Ue=Y.linewidth;Ue===void 0&&(Ue=1),be.setLineWidth(Ue*$e()),H.isLineSegments?ft.setMode(k.LINES):H.isLineLoop?ft.setMode(k.LINE_LOOP):ft.setMode(k.LINE_STRIP)}else H.isPoints?ft.setMode(k.POINTS):H.isSprite&&ft.setMode(k.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ss("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ft.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(De.get("WEBGL_multi_draw"))ft.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ue=H._multiDrawStarts,Mt=H._multiDrawCounts,st=H._multiDrawCount,fn=Se?I.get(Se).bytesPerElement:1,Br=de.get(Y).currentProgram.getUniforms();for(let dn=0;dn<st;dn++)Br.setValue(k,"_gl_DrawID",dn),ft.render(Ue[dn]/fn,Mt[dn])}else if(H.isInstancedMesh)ft.renderInstances(Ke,At,H.count);else if(Z.isInstancedBufferGeometry){let Ue=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Mt=Math.min(Z.instanceCount,Ue);ft.renderInstances(Ke,At,Mt)}else ft.render(Ke,At)};function dt(T,V,Z){T.transparent===!0&&T.side===ct&&T.forceSinglePass===!1?(T.side=Jt,T.needsUpdate=!0,Uo(T,V,Z),T.side=Ri,T.needsUpdate=!0,Uo(T,V,Z),T.side=ct):Uo(T,V,Z)}this.compile=function(T,V,Z=null){Z===null&&(Z=T),d=Pe.get(Z),d.init(V),b.push(d),Z.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(d.pushLight(H),H.castShadow&&d.pushShadow(H))}),T!==Z&&T.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(d.pushLight(H),H.castShadow&&d.pushShadow(H))}),d.setupLights();let Y=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ae=H.material;if(ae)if(Array.isArray(ae))for(let xe=0;xe<ae.length;xe++){let Te=ae[xe];dt(Te,Z,H),Y.add(Te)}else dt(ae,Z,H),Y.add(ae)}),d=b.pop(),Y},this.compileAsync=function(T,V,Z=null){let Y=this.compile(T,V,Z);return new Promise(H=>{function ae(){if(Y.forEach(function(xe){de.get(xe).currentProgram.isReady()&&Y.delete(xe)}),Y.size===0){H(T);return}setTimeout(ae,10)}De.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let ot=null;function bi(T){ot&&ot(T)}function ii(){cr.stop()}function bh(){cr.start()}let cr=new kd;cr.setAnimationLoop(bi),typeof self<"u"&&cr.setContext(self),this.setAnimationLoop=function(T){ot=T,le.setAnimationLoop(T),T===null?cr.stop():cr.start()},le.addEventListener("sessionstart",ii),le.addEventListener("sessionend",bh),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(V),V=le.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,V,P),d=Pe.get(T,b.length),d.init(V),b.push(d),j.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),ye.setFromProjectionMatrix(j,Xn,V.reversedDepth),q=this.localClippingEnabled,ve=ce.init(this.clippingPlanes,q),p=Q.get(T,M.length),p.init(),M.push(p),le.enabled===!0&&le.isPresenting===!0){let ae=_.xr.getDepthSensingMesh();ae!==null&&Ql(ae,V,-1/0,_.sortObjects)}Ql(T,V,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(X,W),pe=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,pe&&Re.addToRenderList(p,T),this.info.render.frame++,ve===!0&&ce.beginShadows();let Z=d.state.shadowsArray;Ee.render(Z,T,V),ve===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=p.opaque,H=p.transmissive;if(d.setupLights(),V.isArrayCamera){let ae=V.cameras;if(H.length>0)for(let xe=0,Te=ae.length;xe<Te;xe++){let Se=ae[xe];Sh(Y,H,T,Se)}pe&&Re.render(T);for(let xe=0,Te=ae.length;xe<Te;xe++){let Se=ae[xe];Mh(p,T,Se,Se.viewport)}}else H.length>0&&Sh(Y,H,T,V),pe&&Re.render(T),Mh(p,T,V);P!==null&&L===0&&(ke.updateMultisampleRenderTarget(P),ke.updateRenderTargetMipmap(P)),T.isScene===!0&&T.onAfterRender(_,T,V),ge.resetDefaultState(),v=-1,y=null,b.pop(),b.length>0?(d=b[b.length-1],ve===!0&&ce.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function Ql(T,V,Z,Y){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||ye.intersectsSprite(T)){Y&&Ae.setFromMatrixPosition(T.matrixWorld).applyMatrix4(j);let xe=G.update(T),Te=T.material;Te.visible&&p.push(T,xe,Te,Z,Ae.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||ye.intersectsObject(T))){let xe=G.update(T),Te=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ae.copy(T.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Ae.copy(xe.boundingSphere.center)),Ae.applyMatrix4(T.matrixWorld).applyMatrix4(j)),Array.isArray(Te)){let Se=xe.groups;for(let Fe=0,Oe=Se.length;Fe<Oe;Fe++){let Ie=Se[Fe],Ke=Te[Ie.materialIndex];Ke&&Ke.visible&&p.push(T,xe,Ke,Z,Ae.z,Ie)}}else Te.visible&&p.push(T,xe,Te,Z,Ae.z,null)}}let ae=T.children;for(let xe=0,Te=ae.length;xe<Te;xe++)Ql(ae[xe],V,Z,Y)}function Mh(T,V,Z,Y){let H=T.opaque,ae=T.transmissive,xe=T.transparent;d.setupLightsView(Z),ve===!0&&ce.setGlobalState(_.clippingPlanes,Z),Y&&be.viewport(A.copy(Y)),H.length>0&&ko(H,V,Z),ae.length>0&&ko(ae,V,Z),xe.length>0&&ko(xe,V,Z),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Sh(T,V,Z,Y){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Y.id]===void 0&&(d.state.transmissionRenderTarget[Y.id]=new Pn(1,1,{generateMipmaps:!0,type:De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float")?ds:li,minFilter:ai,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let ae=d.state.transmissionRenderTarget[Y.id],xe=Y.viewport||A;ae.setSize(xe.z*_.transmissionResolutionScale,xe.w*_.transmissionResolutionScale);let Te=_.getRenderTarget(),Se=_.getActiveCubeFace(),Fe=_.getActiveMipmapLevel();_.setRenderTarget(ae),_.getClearColor(D),N=_.getClearAlpha(),N<1&&_.setClearColor(16777215,.5),_.clear(),pe&&Re.render(Z);let Oe=_.toneMapping;_.toneMapping=Ii;let Ie=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),d.setupLightsView(Y),ve===!0&&ce.setGlobalState(_.clippingPlanes,Y),ko(T,Z,Y),ke.updateMultisampleRenderTarget(ae),ke.updateRenderTargetMipmap(ae),De.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let ht=0,At=V.length;ht<At;ht++){let mt=V[ht],ft=mt.object,Ue=mt.geometry,Mt=mt.material,st=mt.group;if(Mt.side===ct&&ft.layers.test(Y.layers)){let fn=Mt.side;Mt.side=Jt,Mt.needsUpdate=!0,wh(ft,Z,Y,Ue,Mt,st),Mt.side=fn,Mt.needsUpdate=!0,Ke=!0}}Ke===!0&&(ke.updateMultisampleRenderTarget(ae),ke.updateRenderTargetMipmap(ae))}_.setRenderTarget(Te,Se,Fe),_.setClearColor(D,N),Ie!==void 0&&(Y.viewport=Ie),_.toneMapping=Oe}function ko(T,V,Z){let Y=V.isScene===!0?V.overrideMaterial:null;for(let H=0,ae=T.length;H<ae;H++){let xe=T[H],Te=xe.object,Se=xe.geometry,Fe=xe.group,Oe=xe.material;Oe.allowOverride===!0&&Y!==null&&(Oe=Y),Te.layers.test(Z.layers)&&wh(Te,V,Z,Se,Oe,Fe)}}function wh(T,V,Z,Y,H,ae){T.onBeforeRender(_,V,Z,Y,H,ae),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(_,V,Z,Y,T,ae),H.transparent===!0&&H.side===ct&&H.forceSinglePass===!1?(H.side=Jt,H.needsUpdate=!0,_.renderBufferDirect(Z,V,Y,H,T,ae),H.side=Ri,H.needsUpdate=!0,_.renderBufferDirect(Z,V,Y,H,T,ae),H.side=ct):_.renderBufferDirect(Z,V,Y,H,T,ae),T.onAfterRender(_,V,Z,Y,H,ae)}function Uo(T,V,Z){V.isScene!==!0&&(V=J);let Y=de.get(T),H=d.state.lights,ae=d.state.shadowsArray,xe=H.state.version,Te=K.getParameters(T,H.state,ae,V,Z),Se=K.getProgramCacheKey(Te),Fe=Y.programs;Y.environment=T.isMeshStandardMaterial?V.environment:null,Y.fog=V.fog,Y.envMap=(T.isMeshStandardMaterial?bt:pt).get(T.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&T.envMap===null?V.environmentRotation:T.envMapRotation,Fe===void 0&&(T.addEventListener("dispose",ee),Fe=new Map,Y.programs=Fe);let Oe=Fe.get(Se);if(Oe!==void 0){if(Y.currentProgram===Oe&&Y.lightsStateVersion===xe)return Ah(T,Te),Oe}else Te.uniforms=K.getUniforms(T),T.onBeforeCompile(Te,_),Oe=K.acquireProgram(Te,Se),Fe.set(Se,Oe),Y.uniforms=Te.uniforms;let Ie=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ie.clippingPlanes=ce.uniform),Ah(T,Te),Y.needsLights=Cm(T),Y.lightsStateVersion=xe,Y.needsLights&&(Ie.ambientLightColor.value=H.state.ambient,Ie.lightProbe.value=H.state.probe,Ie.directionalLights.value=H.state.directional,Ie.directionalLightShadows.value=H.state.directionalShadow,Ie.spotLights.value=H.state.spot,Ie.spotLightShadows.value=H.state.spotShadow,Ie.rectAreaLights.value=H.state.rectArea,Ie.ltc_1.value=H.state.rectAreaLTC1,Ie.ltc_2.value=H.state.rectAreaLTC2,Ie.pointLights.value=H.state.point,Ie.pointLightShadows.value=H.state.pointShadow,Ie.hemisphereLights.value=H.state.hemi,Ie.directionalShadowMap.value=H.state.directionalShadowMap,Ie.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ie.spotShadowMap.value=H.state.spotShadowMap,Ie.spotLightMatrix.value=H.state.spotLightMatrix,Ie.spotLightMap.value=H.state.spotLightMap,Ie.pointShadowMap.value=H.state.pointShadowMap,Ie.pointShadowMatrix.value=H.state.pointShadowMatrix),Y.currentProgram=Oe,Y.uniformsList=null,Oe}function Th(T){if(T.uniformsList===null){let V=T.currentProgram.getUniforms();T.uniformsList=ys.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function Ah(T,V){let Z=de.get(T);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.batchingColor=V.batchingColor,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.instancingMorph=V.instancingMorph,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function Am(T,V,Z,Y,H){V.isScene!==!0&&(V=J),ke.resetTextureUnits();let ae=V.fog,xe=Y.isMeshStandardMaterial?V.environment:null,Te=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:vr,Se=(Y.isMeshStandardMaterial?bt:pt).get(Y.envMap||xe),Fe=Y.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Oe=!!Z.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ie=!!Z.morphAttributes.position,Ke=!!Z.morphAttributes.normal,ht=!!Z.morphAttributes.color,At=Ii;Y.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(At=_.toneMapping);let mt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ft=mt!==void 0?mt.length:0,Ue=de.get(Y),Mt=d.state.lights;if(ve===!0&&(q===!0||T!==y)){let Zt=T===y&&Y.id===v;ce.setState(Y,T,Zt)}let st=!1;Y.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==Mt.state.version||Ue.outputColorSpace!==Te||H.isBatchedMesh&&Ue.batching===!1||!H.isBatchedMesh&&Ue.batching===!0||H.isBatchedMesh&&Ue.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ue.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ue.instancing===!1||!H.isInstancedMesh&&Ue.instancing===!0||H.isSkinnedMesh&&Ue.skinning===!1||!H.isSkinnedMesh&&Ue.skinning===!0||H.isInstancedMesh&&Ue.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ue.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ue.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ue.instancingMorph===!1&&H.morphTexture!==null||Ue.envMap!==Se||Y.fog===!0&&Ue.fog!==ae||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ce.numPlanes||Ue.numIntersection!==ce.numIntersection)||Ue.vertexAlphas!==Fe||Ue.vertexTangents!==Oe||Ue.morphTargets!==Ie||Ue.morphNormals!==Ke||Ue.morphColors!==ht||Ue.toneMapping!==At||Ue.morphTargetsCount!==ft)&&(st=!0):(st=!0,Ue.__version=Y.version);let fn=Ue.currentProgram;st===!0&&(fn=Uo(Y,V,H));let Br=!1,dn=!1,Os=!1,St=fn.getUniforms(),wn=Ue.uniforms;if(be.useProgram(fn.program)&&(Br=!0,dn=!0,Os=!0),Y.id!==v&&(v=Y.id,dn=!0),Br||y!==T){be.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),St.setValue(k,"projectionMatrix",T.projectionMatrix),St.setValue(k,"viewMatrix",T.matrixWorldInverse);let sn=St.map.cameraPosition;sn!==void 0&&sn.setValue(k,he.setFromMatrixPosition(T.matrixWorld)),Le.logarithmicDepthBuffer&&St.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&St.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,dn=!0,Os=!0)}if(H.isSkinnedMesh){St.setOptional(k,H,"bindMatrix"),St.setOptional(k,H,"bindMatrixInverse");let Zt=H.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),St.setValue(k,"boneTexture",Zt.boneTexture,ke))}H.isBatchedMesh&&(St.setOptional(k,H,"batchingTexture"),St.setValue(k,"batchingTexture",H._matricesTexture,ke),St.setOptional(k,H,"batchingIdTexture"),St.setValue(k,"batchingIdTexture",H._indirectTexture,ke),St.setOptional(k,H,"batchingColorTexture"),H._colorsTexture!==null&&St.setValue(k,"batchingColorTexture",H._colorsTexture,ke));let Tn=Z.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&oe.update(H,Z,fn),(dn||Ue.receiveShadow!==H.receiveShadow)&&(Ue.receiveShadow=H.receiveShadow,St.setValue(k,"receiveShadow",H.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(wn.envMap.value=Se,wn.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&V.environment!==null&&(wn.envMapIntensity.value=V.environmentIntensity),dn&&(St.setValue(k,"toneMappingExposure",_.toneMappingExposure),Ue.needsLights&&Em(wn,Os),ae&&Y.fog===!0&&ie.refreshFogUniforms(wn,ae),ie.refreshMaterialUniforms(wn,Y,F,z,d.state.transmissionRenderTarget[T.id]),ys.upload(k,Th(Ue),wn,ke)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ys.upload(k,Th(Ue),wn,ke),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&St.setValue(k,"center",H.center),St.setValue(k,"modelViewMatrix",H.modelViewMatrix),St.setValue(k,"normalMatrix",H.normalMatrix),St.setValue(k,"modelMatrix",H.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Zt=Y.uniformsGroups;for(let sn=0,Jl=Zt.length;sn<Jl;sn++){let ur=Zt[sn];qe.update(ur,fn),qe.bind(ur,fn)}}return fn}function Em(T,V){T.ambientLightColor.needsUpdate=V,T.lightProbe.needsUpdate=V,T.directionalLights.needsUpdate=V,T.directionalLightShadows.needsUpdate=V,T.pointLights.needsUpdate=V,T.pointLightShadows.needsUpdate=V,T.spotLights.needsUpdate=V,T.spotLightShadows.needsUpdate=V,T.rectAreaLights.needsUpdate=V,T.hemisphereLights.needsUpdate=V}function Cm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(T,V,Z){let Y=de.get(T);Y.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),de.get(T.texture).__webglTexture=V,de.get(T.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:Z,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,V){let Z=de.get(T);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0};let Rm=k.createFramebuffer();this.setRenderTarget=function(T,V=0,Z=0){P=T,E=V,L=Z;let Y=!0,H=null,ae=!1,xe=!1;if(T){let Se=de.get(T);if(Se.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(k.FRAMEBUFFER,null),Y=!1;else if(Se.__webglFramebuffer===void 0)ke.setupRenderTarget(T);else if(Se.__hasExternalTextures)ke.rebindTextures(T,de.get(T.texture).__webglTexture,de.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ie=T.depthTexture;if(Se.__boundDepthTexture!==Ie){if(Ie!==null&&de.has(Ie)&&(T.width!==Ie.image.width||T.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(T)}}let Fe=T.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(xe=!0);let Oe=de.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Oe[V])?H=Oe[V][Z]:H=Oe[V],ae=!0):T.samples>0&&ke.useMultisampledRTT(T)===!1?H=de.get(T).__webglMultisampledFramebuffer:Array.isArray(Oe)?H=Oe[Z]:H=Oe,A.copy(T.viewport),C.copy(T.scissor),R=T.scissorTest}else A.copy($).multiplyScalar(F).floor(),C.copy(ne).multiplyScalar(F).floor(),R=_e;if(Z!==0&&(H=Rm),be.bindFramebuffer(k.FRAMEBUFFER,H)&&Y&&be.drawBuffers(T,H),be.viewport(A),be.scissor(C),be.setScissorTest(R),ae){let Se=de.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+V,Se.__webglTexture,Z)}else if(xe){let Se=V;for(let Fe=0;Fe<T.textures.length;Fe++){let Oe=de.get(T.textures[Fe]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Fe,Oe.__webglTexture,Z,Se)}}else if(T!==null&&Z!==0){let Se=de.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Se.__webglTexture,Z)}v=-1},this.readRenderTargetPixels=function(T,V,Z,Y,H,ae,xe,Te=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=de.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xe!==void 0&&(Se=Se[xe]),Se){be.bindFramebuffer(k.FRAMEBUFFER,Se);try{let Fe=T.textures[Te],Oe=Fe.format,Ie=Fe.type;if(!Le.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=T.width-Y&&Z>=0&&Z<=T.height-H&&(T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Te),k.readPixels(V,Z,Y,H,Me.convert(Oe),Me.convert(Ie),ae))}finally{let Fe=P!==null?de.get(P).__webglFramebuffer:null;be.bindFramebuffer(k.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(T,V,Z,Y,H,ae,xe,Te=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=de.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xe!==void 0&&(Se=Se[xe]),Se)if(V>=0&&V<=T.width-Y&&Z>=0&&Z<=T.height-H){be.bindFramebuffer(k.FRAMEBUFFER,Se);let Fe=T.textures[Te],Oe=Fe.format,Ie=Fe.type;if(!Le.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ke),k.bufferData(k.PIXEL_PACK_BUFFER,ae.byteLength,k.STREAM_READ),T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Te),k.readPixels(V,Z,Y,H,Me.convert(Oe),Me.convert(Ie),0);let ht=P!==null?de.get(P).__webglFramebuffer:null;be.bindFramebuffer(k.FRAMEBUFFER,ht);let At=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await ad(k,At,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ke),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ae),k.deleteBuffer(Ke),k.deleteSync(At),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,V=null,Z=0){let Y=Math.pow(2,-Z),H=Math.floor(T.image.width*Y),ae=Math.floor(T.image.height*Y),xe=V!==null?V.x:0,Te=V!==null?V.y:0;ke.setTexture2D(T,0),k.copyTexSubImage2D(k.TEXTURE_2D,Z,0,0,xe,Te,H,ae),be.unbindTexture()};let Pm=k.createFramebuffer(),Lm=k.createFramebuffer();this.copyTextureToTexture=function(T,V,Z=null,Y=null,H=0,ae=null){ae===null&&(H!==0?(ss("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=H,H=0):ae=0);let xe,Te,Se,Fe,Oe,Ie,Ke,ht,At,mt=T.isCompressedTexture?T.mipmaps[ae]:T.image;if(Z!==null)xe=Z.max.x-Z.min.x,Te=Z.max.y-Z.min.y,Se=Z.isBox3?Z.max.z-Z.min.z:1,Fe=Z.min.x,Oe=Z.min.y,Ie=Z.isBox3?Z.min.z:0;else{let Tn=Math.pow(2,-H);xe=Math.floor(mt.width*Tn),Te=Math.floor(mt.height*Tn),T.isDataArrayTexture?Se=mt.depth:T.isData3DTexture?Se=Math.floor(mt.depth*Tn):Se=1,Fe=0,Oe=0,Ie=0}Y!==null?(Ke=Y.x,ht=Y.y,At=Y.z):(Ke=0,ht=0,At=0);let ft=Me.convert(V.format),Ue=Me.convert(V.type),Mt;V.isData3DTexture?(ke.setTexture3D(V,0),Mt=k.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ke.setTexture2DArray(V,0),Mt=k.TEXTURE_2D_ARRAY):(ke.setTexture2D(V,0),Mt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,V.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,V.unpackAlignment);let st=k.getParameter(k.UNPACK_ROW_LENGTH),fn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Br=k.getParameter(k.UNPACK_SKIP_PIXELS),dn=k.getParameter(k.UNPACK_SKIP_ROWS),Os=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,mt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,mt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Fe),k.pixelStorei(k.UNPACK_SKIP_ROWS,Oe),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ie);let St=T.isDataArrayTexture||T.isData3DTexture,wn=V.isDataArrayTexture||V.isData3DTexture;if(T.isDepthTexture){let Tn=de.get(T),Zt=de.get(V),sn=de.get(Tn.__renderTarget),Jl=de.get(Zt.__renderTarget);be.bindFramebuffer(k.READ_FRAMEBUFFER,sn.__webglFramebuffer),be.bindFramebuffer(k.DRAW_FRAMEBUFFER,Jl.__webglFramebuffer);for(let ur=0;ur<Se;ur++)St&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,de.get(T).__webglTexture,H,Ie+ur),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,de.get(V).__webglTexture,ae,At+ur)),k.blitFramebuffer(Fe,Oe,xe,Te,Ke,ht,xe,Te,k.DEPTH_BUFFER_BIT,k.NEAREST);be.bindFramebuffer(k.READ_FRAMEBUFFER,null),be.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||de.has(T)){let Tn=de.get(T),Zt=de.get(V);be.bindFramebuffer(k.READ_FRAMEBUFFER,Pm),be.bindFramebuffer(k.DRAW_FRAMEBUFFER,Lm);for(let sn=0;sn<Se;sn++)St?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Tn.__webglTexture,H,Ie+sn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Tn.__webglTexture,H),wn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Zt.__webglTexture,ae,At+sn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Zt.__webglTexture,ae),H!==0?k.blitFramebuffer(Fe,Oe,xe,Te,Ke,ht,xe,Te,k.COLOR_BUFFER_BIT,k.NEAREST):wn?k.copyTexSubImage3D(Mt,ae,Ke,ht,At+sn,Fe,Oe,xe,Te):k.copyTexSubImage2D(Mt,ae,Ke,ht,Fe,Oe,xe,Te);be.bindFramebuffer(k.READ_FRAMEBUFFER,null),be.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else wn?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(Mt,ae,Ke,ht,At,xe,Te,Se,ft,Ue,mt.data):V.isCompressedArrayTexture?k.compressedTexSubImage3D(Mt,ae,Ke,ht,At,xe,Te,Se,ft,mt.data):k.texSubImage3D(Mt,ae,Ke,ht,At,xe,Te,Se,ft,Ue,mt):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ae,Ke,ht,xe,Te,ft,Ue,mt.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ae,Ke,ht,mt.width,mt.height,ft,mt.data):k.texSubImage2D(k.TEXTURE_2D,ae,Ke,ht,xe,Te,ft,Ue,mt);k.pixelStorei(k.UNPACK_ROW_LENGTH,st),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,fn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Br),k.pixelStorei(k.UNPACK_SKIP_ROWS,dn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Os),ae===0&&V.generateMipmaps&&k.generateMipmap(Mt),be.unbindTexture()},this.initRenderTarget=function(T){de.get(T).__webglFramebuffer===void 0&&ke.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ke.setTextureCube(T,0):T.isData3DTexture?ke.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ke.setTexture2DArray(T,0):ke.setTexture2D(T,0),be.unbindTexture()},this.resetState=function(){E=0,L=0,P=null,be.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}});function vo(n,e){let t=Lr(n.length-2,Math.floor(e)),i=e-t,r=n[jt(0,t-1)],s=n[t],o=n[t+1],a=n[Lr(n.length-1,t+2)];return s.map((c,l)=>{let u=(o[l]-r[l])*.42,h=(a[l]-c)*.42,f=o[l]-c;return c+i*(u+i*(3*f-2*u-h+i*(u+h-2*f)))})}function Nu(){let n=[],e=[],t=[],i=(o,a,c,l)=>{n.push(o,a,c),e.push(l.r,l.g,l.b)};function r(o,a,c,l=!1){let u=n.length/3;a.forEach((f,m)=>{let g=u+m*o;for(let x=0;x<o;x++){if(c(f,x*Ms/o,i),!m)continue;let p=g+x,d=g+(x+1)%o;l?t.push(p-o,p,d,d,d-o,p-o):t.push(p-o,d-o,d,d,p,p-o)}});let h=n.length/3-o;for(let f=1;f<o-1;f++)l?t.push(u,u+f,u+f+1,h,h+f+1,h+f):t.push(u,u+f+1,u+f,h,h+f,h+f+1)}function s(o,a,c,l){let u=new vt;u.setAttribute("position",new je(n,3)),u.setAttribute("color",new je(e,3)),u.setIndex(t),u.translate(-c[0],-c[1],-c[2]),u.computeVertexNormals();let h=new tt(u,l);return h.name=o,h.position.set(...c),a.add(h),h}return{sweep:r,mesh:s}}function El(n,e){return Array.from({length:(n.length-1)*e+1},(t,i)=>i/e)}function Ty(n,e,t){let i=[[-1.72,1.74,-1.72,1.7,.024,1.2],[-1.53,2.16,-1.55,1.27,.49,1.2],[-1.17,2.45,-1.25,1.1,.73,1.23],[-.74,2.61,-.81,1.03,.88,1.26],[-.27,2.58,-.36,1.07,.85,1.23],[.16,2.5,.29,1.02,.8,1.22],[.54,2.48,.87,.95,.84,1.21],[.87,2.5,1.48,1.01,.93,1.16],[1.05,2.62,2.05,1.26,.91,1.04],[1.09,2.79,2.45,1.71,.8,.95],[1.08,3.01,2.48,2.3,.68,.89],[1.04,3.32,2.2,2.84,.565,.84],[1.09,3.63,2.13,3.29,.505,.84],[1.24,3.86,2.19,3.67,.47,.84],[1.43,4.02,2.1,3.93,.35,.81],[1.79,4.12,1.84,4.12,.025,.79]],r=e?24:40,s=e?5:8,o=El(i,e?2:3),a=[5.2,6.62,7.96,9.13,10.18,11.11,12.01,12.84];for(let l of a)o.push(l-.038,l,l+.075);o.sort((l,u)=>l-u);let c=Nu();return c.sweep(r,o,(l,u,h)=>{let f=Math.round(u/Ms*r),m=Lr(f,r-f),g=vo(i,l)[5],x=m<=s,p=(f>r/2?-1:1)*(x?m*g/s:g+.018+(Pr-g-.018)*(m-s-1)/(r/2-s-1)),d=ki(p),M=Kt(p),b=$t((l-3)/4)*$t((14-l)/2)*jt(0,d),[_,w,E,L,P]=vo(i,l-.33*b),v=1,y=yo.clone().lerp(Uu,.18+.2*jt(0,1-d)*.3);if(x){let C=a.reduce((D,N)=>Lr(D,bs(l-N)),1),R=$t(1-C/.106)*(.22+.09*bs(M));v-=R*.046,y.copy(Sy).lerp(Vd,R+.1*M*M)}else y.lerp(ku,.17+.23*jt(0,d)),y.multiplyScalar(1-.14*zd(-((l-5)**2)/9)*bs(M));let A=.5+.5*d*v;h(_+(E-_)*A,w+(L-w)*A,P*M*v,y)},!0),c.mesh("Breast and neck",n,[0,1.94,0],t)}function Od(n,e,t,i,r){let s=t>0,o=e?1.703:-.415,a=e?2.048:1.89,c=(e?.754:.675)*t,l=e?s?1.264:1.613:s?-1.12:-.79,u=e?1.1:.936,h=(e?.969:.874)*t,f=e?s?1.494:1.91:s?-1.245:-.78,m=.327,g=(e?1.014:.963)*t,x=e?1:.92,p=(e?"Front":"Hind")+(s?" R ":" L "),d=i?1:2;function M(U,z){let F=Nu();return F.sweep(i?12:18,El(U,d),(X,W,$)=>{let[ne,_e,ye,ve,q,j=0]=vo(U,X),he=ki(W),Ae=Kt(W),J=X/(U.length-1),pe=yo.clone().lerp(ku,.08+.12*ki((J-.37)*Pr)),$e=z==="arm"?.08+.12*jt(0,-Ae*t)+.35*$t((J-.62)/.38):.08+.3*$t(1-J*4)+.07*$t((J-.74)*4);pe.lerp(Uu,$e),$(ne+he*jt(.003,ve),_e+j*he,ye+Ae*jt(.003,q),pe)}),F}let b=M(e?[[o-.075,a+.432,c,.014,.014,0],[o-.051,a+.382,c,.21,.19,0],[o-.024,a+.29,c,.389,.349,0],[o-.008,a+.11,c,.485,.44,.024],[o,a-.11,c+t*.034,.527,.466,.044],[o+(l-o)*.247,a-.341,c+t*.081,.495,.42,.068],[o+(l-o)*.743,u+.316,h-t*.062,.397,.37,.071],[l+.016,u+.095,h,.404,.381,.038],[l,u-.061,h,.346,.353,0],[l,u-.22,h,.228,.244,0],[l,u-.299,h,.015,.015,0]]:[[o,a+.507,c,.013,.016,0],[o,a+.448,c,.29,.263,.035],[o,a+.295,c,.525,.407,.094],[o,a+.061,c,.64,.494,.15],[o-.069,a-.226,c+t*.083,.648,.528,.175],[o+(l-o)*.389,a-.52,c+t*.144,.619,.508,.158],[o+(l-o)*.594,u+.213,h+t*.048,.516,.452,.156],[l+.181,u+.042,h+t*.027,.408,.388,.104],[l+.108,u-.128,h+t*.011,.283,.284,.053],[l,u-.216,h,.013,.014,0]],"arm").mesh(p+"upper",n,[o,a,c],r),_=f-(e?.115:.089),w=M([[l,u+.32,h,.015,.013,0],[l,u+.264,h,.2*x,.2*x,0],[l,u+.156,h,.343*x,.333*x,0],[l,u-.005,h,.391*x,.391*x,0],[l+(_-l)*.265,u-.148,h+(g-h)*.32,.411*x,.407*x,0],[l+(_-l)*.706,m+.263,h+(g-h)*.712,.407*x,.395*x,0],[_,m+.091,g,.394*x,.409*x,0],[_,m-.044,g,.371*x,.372*x,0],[_,m-.162,g,.305*x,.322*x,0],[_,m-.216,g,.012,.012,0]],"shin").mesh(p+"shank",b,[l,u,h],r);w.position.sub(b.position);let E=Nu(),L=[[-.052,.603,.015,.017],[-.049,.573,.241,.294],[-.011,.508,.418,.432],[.019,.407,.501,.508],[.051,.274,.558,.596],[.074,.151,.584,.631],[.074,.061,.556,.612],[.066,.013,.506,.553],[.064,.007,.13,.133]];E.sweep(i?24:44,El(L,d),(U,z,F)=>{let[X,W,$,ne]=vo(L,U),_e=Kt(z),ye=ki(z),ve=zd(-(((bs(_e)-.351)/.111)**2))*$t(ye*2)*$t((U-1)*.71)*$t((7.9-U)/2.4),q=yo.clone().lerp(Uu,.11+ve*.84+.39*$t((U-5)/2));q.lerp(ku,.09*(1-ve)),F(f+(X+$*ye-.129*ve)*x,W*x*(1-.235*ve),g+ne*_e*x,q)});let P=[[.004,.323,.01,.012],[.01,.294,.089,.086],[.022,.236,.148,.122],[.056,.163,.173,.139],[.112,.091,.165,.121],[.181,.034,.126,.076],[.237,.008,.076,.039],[.251,.005,.009,.007]];for(let U of[-1,0,1])E.sweep(i?8:12,El(P,d),(z,F,X)=>{let[W,$,ne,_e]=vo(P,z),ye=U?1.075:1.211,ve=(W+ne*ki(F))*ye,q=wy.clone().lerp(Vd,.06+.38*$t(-ki(F))+.17*$t((z-4)/2));X(f+x*((U?.348:.484)+ve),$*x*ye-52e-5,g+x*(U*(.377+.206*ve)+_e*Kt(F)*ye),q)});let v=E.mesh(p+"paw",w,[f,m,g],r);v.position.sub(new B(l,u,h)),v.rotation.order="ZYX",v.rotation.y=-(e?.311:.384)*t;let y=new B(0,1,0);for(let U of[b,w,v]){let{normal:z,position:F,color:X}=U.geometry.attributes,W=new B,$=new B,ne=new B,_e=new re,ye=U===b?[o,a,c]:U===w?[l,u,h]:[f,m,g];for(let ve=0;ve<F.count;ve++){W.fromBufferAttribute(F,ve),U===v&&W.applyAxisAngle(y,v.rotation.y);let q=W.x+ye[0],j=W.y+ye[1],he=W.z+ye[2];$.fromBufferAttribute(z,ve),_e.fromBufferAttribute(X,ve);let Ae=$t(1-jt(0,bs(j-u)-.11)/.28),J=$t(1-jt(0,bs(j-m-.054)-.068)/.195);if(Ae>0&&(ne.set(q-l,e?-.061:-(q-l)*.32,he-h).normalize(),$.lerp(ne,Ae*.983).normalize(),_e.lerp(yo,Ae*.93)),J>0&&X.getY(ve)<.4){let pe=J*$t((.496-(q-f))/.29);ne.set(q-_,.065+jt(0,q-_-.14)*.55,he-g).normalize(),U===v&&ne.applyAxisAngle(y,-v.rotation.y),$.lerp(ne,pe*.99).normalize(),_e.lerp(yo,pe*.934)}z.setXYZ(ve,$.x,$.y,$.z),X.setXYZ(ve,_e.r,_e.g,_e.b)}}let A=Du(l-o,u-a),C=Du(f-l,m-u),R=Al(u-a,l-o),D=Al(m-u,f-l);function N(U,z,F){let X=(F+(s?0:.5)+(e?0:.5))*Ms,W=Kt(X),$=0,ne=0,_e=0,ye=0;U==="walk"?($=-.307*ki(X),ne=.241*jt(0,W)**1.6,_e=-.23*jt(0,W)**2*ki(X),ye=.027*Kt(X*2)):U==="flight"?($=e?-.34:-.46,ne=(e?.55:.49)+.068*Kt(X),_e=-.53+.092*W):U==="strike"?(ye=-.109*Kt(Pr*F)**2,e&&s&&(ne=.23*Kt(Pr*F)**4,$=.204*Kt(Pr*F)**4)):ye=(e?.021:.009)*Kt(z*Ms/3);let ve=f+$-o,q=A+C-.006;b.position.y=Lr(a+ye,m+ne+Math.sqrt(jt(.01,q*q-ve*ve)));let j=m+ne-b.position.y,he=Du(ve,j),Ae=Al(j,ve)-by(jt(-1,Lr(1,(A**2+he**2-C**2)/(2*A*he)))),J=Al(j-A*Kt(Ae),ve-A*ki(Ae));b.rotation.z=Ae-R,w.rotation.z=J-D-b.rotation.z,v.rotation.z=_e-(J-D)}return N}function Hd(n,e){let t=new Vt({vertexColors:!0,roughness:.61,side:ct}),i=Ty(n,e,t),r=[-1,1].flatMap(o=>[Od(n,!0,o,e,t),Od(n,!1,o,e,t)]),s=new Ot;return s.name="Neck joint",s.position.set(1.69,3.55-1.94,0),i.add(s),{anchor:s,pose(o,a,c){let l=Kt(a*Ms/3),u=o==="strike"?Kt(Pr*c)**2:0,h=o==="idle"?l:0;i.scale.set(1+.003*h,1+.01*h-.013*u,1+.016*h),i.position.y=1.94-.057*u+(o==="walk"?.027*Kt(c*Ms*2):0);for(let f of r)f(o,a,c)}}}var Kt,ki,Pr,Lr,jt,bs,zd,Du,Al,by,Ms,My,$t,yo,ku,Uu,Sy,Vd,wy,Gd=nt(()=>{yn();({sin:Kt,cos:ki,PI:Pr,min:Lr,max:jt,abs:bs,exp:zd,hypot:Du,atan2:Al,acos:by}=Math),Ms=Pr*2,My=n=>jt(0,Lr(1,n)),$t=n=>(n=My(n),n*n*(3-2*n)),yo=new re(14434352),ku=new re(15882547),Uu=new re(11413296),Sy=new re(16764551),Vd=new re(14583614),wy=new re(16770220)});function Ey(n){let e=[],t=[],i=[],r=(x,p)=>{let d=e.length/3;return e.push(x.x-ws[0],x.y-ws[1],x.z-ws[2]),t.push(p.r,p.g,p.b),d};function s(x,p,d,M){i.push(x,p,d,x,d,M)}function o(x,p,d,M=!1){let b=new B(0,0,1),_=0;for(let w=0;w<x.length;w++){let E=(x[w+1]||x[w]).clone().sub(x[w-1]||x[w]).normalize(),L=new B().crossVectors(b,E).normalize();b.crossVectors(E,L).normalize();let P=p[w],v=e.length/3;for(let y=0;y<d;y++){let A=2*Ss*y/d,C=L.clone().multiplyScalar(zu(A)).addScaledVector(b,fi(A)),R=x[w].clone().addScaledVector(C,P),D=Math.max(0,C.y*.78+C.z*.62),N=hi.red.clone().lerp(hi.rim,M?.04:Math.max(0,.33-C.y*.46));if(N.lerp(hi.sun,Jn(D,2)*.49),M&&N.lerp(hi.accent,.58*Jn(w/(x.length-1),1.25)),r(R,N),w){let U=(y+1)%d;s(_+y,_+U,v+U,v+y)}}if(!w||w===x.length-1){let y=r(x[w],hi.red);for(let A=0;A<d;A++){let C=v+A,R=v+(A+1)%d;w?i.push(y,C,R):i.push(y,R,C)}}_=v}}function a(x,p,d,M,b){let _=n?11:20,w=b===2?n?4:7:n?9:15,E=[];for(let v of[1,-1]){let y=[];for(let A=0;A<=_;A++){let C=[],R=.052+.948*(A/_),D=x(R),N=p(R);for(let U=0;U<=w;U++){let z=U/w,F=4*z*(1-z),X=d*F*R*R*R,W=D.clone().lerp(N,z);W.y+=X,W.z+=M*F*R*(1.36-R)+v*(.006+.016*F*fi(Ss*R));let $=b===0?1:b===1?.93:.56,ne=(1-Jn(1-z,6)*.78)*(1-Jn(z,7)*.56),_e=$*ne,ye=hi.rim.clone().lerp(hi.rose,.23+.76*_e);if(ye.lerp(hi.glow,Math.min(1,_e*Jn(R,1.12)*1.4)),ye.lerp(hi.haze,Math.min(1,$*Jn(R,4))*.92),ye.lerp(hi.gold,$*Jn(R,19)*.9),ye.multiplyScalar(1+.82*$*Jn(R,1.42)+.3*F*R),v<0&&ye.multiplyScalar(.91),C.push(r(W,ye)),A&&U){let ve=y[A-1];v===1?s(ve[U-1],C[U-1],C[U],ve[U]):s(ve[U-1],ve[U],C[U],C[U-1])}}y.push(C)}E.push(y)}let[L,P]=E;for(let v=0;v<w;v++)s(L[_][v+1],L[_][v],P[_][v],P[_][v+1]),s(L[0][v],L[0][v+1],P[0][v+1],P[0][v]);for(let v=0;v<_;v++)s(L[v+1][0],L[v][0],P[v][0],P[v+1][0]),s(L[v][w],L[v+1][w],P[v+1][w],P[v][w])}a(Fu,Bu,.403,.26,0),a(Bu,Wd,.297,.228,1),a(Wd,Ou,.052,.144,2);let c=n?12:21,l=[],u=[];for(let x=c;x>=1;x--){let p=x/c,d=.88*p+.12;l.push(Ou(d)),u.push(.139+.066*d*d)}let h=new us(Ou(.12),Dn([.699,3.674,1.016]),Dn([.645,3.597,1.033]),Fu(.118)),f=n?8:14;for(let x=0;x<=f;x++)l.push(h.getPoint(x/f)),u.push(.139-.009*x/f+.004*fi(Ss*x/f));for(let x=1;x<=c;x++){let p=.118+.882*x/c;l.push(Fu(p)),u.push(.008+.137*Jn(1-p,.77))}o(l,u,n?9:16);let m=Array.from({length:c+1},(x,p)=>p/c);o(m.map(Bu),m.map(x=>.01+.05*Jn(1-x,.8)),n?6:10,!0);let g=new vt;return g.setAttribute("position",new je(e,3)),g.setAttribute("color",new je(t,3)),g.setIndex(i),g.computeVertexNormals(),g}function Xd(n,e=!1){let t=Ey(e),i=new Vt({vertexColors:!0,side:ct,roughness:.57}),r=[1,-1].map(o=>{let a=o>0?t:t.clone().scale(1,1,-1);if(o<0){let l=a.index.array;for(let u=0;u<l.length;u+=3){let h=l[u];l[u]=l[u+1],l[u+1]=h}}let c=new tt(a,i);return c.name=o>0?"Right wing":"Left wing",c.position.set(ws[0],ws[1],o*ws[2]),n.add(c),c});function s(o,a,c){let l=2*Ss*c,u=0,h=0,f=0;if(o==="flight")u=.82+.09*zu(l),h=.155+.655*fi(l-.3),f=-.17+.1*zu(l+.38);else if(o==="strike"){let m=Jn(fi(Ss*c),2);u=.54*m,h=m*(.18+.34*fi(l-2.4)),f=-.11*m}else if(o==="walk")u=.042+.026*fi(2*l),h=.066*fi(2*l-.3),f=.035*fi(2*l);else{let m=fi(a*2*Ss/3);u=.028*m,h=.041*m,f=-.022*m}r.forEach((m,g)=>{let x=g?-1:1;m.rotation.set(x*h,x*u,f,"XYZ")})}return{pose:s}}var Ss,fi,zu,Jn,Dn,Vu,ws,Cl,Fu,Bu,Wd,Ay,Ou,hi,qd=nt(()=>{yn();({PI:Ss,sin:fi,cos:zu,pow:Jn}=Math),Dn=n=>new B(...n),Vu=(n,e,t,i)=>{let r=new us(Dn(n),Dn(e),Dn(t),Dn(i));return s=>r.getPoint(s)},ws=[1.08,2.24,.68],Cl=[.65,3.58,1.02],Fu=Vu(Cl,[-.13,3.62,1.19],[-1.55,2.9,1.44],[-1.71,1.925,1.32]),Bu=Vu(Cl,[.13,3.2,1.26],[-.38,2.39,1.39],[-.47,1.76,1.27]),Wd=Vu(Cl,[.46,3.14,1.02],[.34,2.4,1.04],[.69,2,.92]),Ay=new kt([Dn(Cl),Dn([.527,3.25,1.025]),Dn([.535,2.89,1]),Dn([.622,2.73,.96]),Dn([1.075,2.45,.795]),Dn([1.236,2.085,.476])],!1,"catmullrom",.4),Ou=n=>Ay.getPoint(n),hi={red:new re("#bd2e33"),sun:new re("#f45d36"),rim:new re("#851e2e"),rose:new re("#db482b"),accent:new re("#f57436"),glow:new re("#ffb23e"),haze:new re("#ffcc66"),gold:new re("#ffdf86")}});function Hu(n,e){let t=nr(n.length-2,Math.floor(e)),i=e-t;return n[t].map((r,s)=>{let o=n[di(0,t-1)][s],a=n[t+1][s],c=n[nr(n.length-1,t+2)][s];return r+i*.5*(a-o+i*(2*o-5*r+4*a-c+i*(3*(r-a)+c-o)))})}function Gu(n,e,t,i,r){let s=new vt,o=[],a=[],c=[];for(let u=0;u<=e;u++)for(let h=0;h<t;h++){let[f,m]=r(u/e,h);if(o.push(f.x,f.y,f.z),a.push(m.r,m.g,m.b),u){let g=(u-1)*t+h,x=(u-1)*t+(h+1)%t;c.push(g,x,g+t,x,x+t,g+t)}}for(let u of[0,e*t]){let h=o.length/3,f=new B,m=new B;for(let g=0;g<t;g++){f.add(new B().fromArray(o,(u+g)*3)),m.add(new B().fromArray(a,(u+g)*3));let x=u+g,p=u+(g+1)%t;u?c.push(h,x,p):c.push(h,p,x)}o.push(...f.divideScalar(t).toArray()),a.push(...m.divideScalar(t).toArray())}s.setAttribute("position",new je(o,3)),s.setAttribute("color",new je(a,3)),s.setIndex(c),s.computeVertexNormals();let l=new tt(s,i);return l.name=n,l}function Yd(n,e=!1){let t=new Vt({vertexColors:!0,roughness:.63,side:ct}),i=new Yn({vertexColors:!0,side:ct,toneMapped:!1}),r=new Ct;r.name="Tail swivel",r.position.set(-1.21,1.68,0),n.add(r);let s=e?16:26,o=e?5:8,a=new kt(Wu.map(_=>new B(_[0],_[1],_[2])),!1,"catmullrom",.5),c=Gu("Tapered tail",e?24:44,s,t,(_,w)=>{let E=a.getTangent(_),L=a.getPoint(_).sub(r.position),P=new B(-E.y*$n((_-.228)/.133),E.x,0).normalize(),v=E.clone().cross(P).normalize(),[,,,y,A,C]=Hu(Wu,_*(Wu.length-1)),R=di(.04,C),D=e?.063:.029,N=w<=o,U=N?-R+2*R*w/o:R+D+(2*tr-2*(R+D))*(w-o-1)/(s-o-2);L.addScaledVector(P,bo(U)*y).addScaledVector(v,an(U)*A);let z=N?kn(16764551).lerp(kn(15898450),$n(_*.9)):kn(14434352).lerp(kn(11543345),$n((_-.38)*2.8));return N||(z.lerp(kn(16535594),$n((_-.775)*5)),z.multiplyScalar(1-.16*di(0,-bo(U))*$n(1-_*2))),N&&_>.72&&z.lerp(kn(12396072),$n((_-.72)*8)),[L,z]});r.add(c);let l=new Ct;l.name="Wick",l.position.set(-2.488,2.806,.272).sub(r.position),r.add(l);let u=new Ct;u.name="Living ember",l.add(u);let h=new Ot;h.name="Ember centre",h.position.y=.897,u.add(h);let f=e?15:26,m=e?[0,3,4,6,7,8,9,10,11,12,15]:[0,5,6,9,10,13,16,17,20,21,26],g=[16744996,16734992,16753438,16765507,16774787,16777130,16772708,16763191,16758309,16747284,16735254].map(kn),x=Gu("Flame",e?25:45,f*2,i,(_,w)=>{let[E,L,P,v,y,A,C,R,D]=Hu(Zd,_*(Zd.length-1)),N=di(.3,P-L),U=J=>Cy(1-2*$n((J-L)/N)),z=w<=f?1:-1,F=w<=f?w:2*f-w,X=di(.18,nr(tr-.7,U(v))),W=nr(tr-.18,di(X+.48,U(y))),$=nr(W-.21,di(X+.104,U(A))),ne=di($+.11,nr(W-.1,U(C))),_e=[0,X-.045,X,$-.04,$,($+ne)/2,ne,ne+.04,W,W+.04,tr],ye=m.findIndex((J,pe)=>pe>0&&J>=F),ve=(F-m[ye-1])/(m[ye]-m[ye-1]),q=_e[ye-1]+ve*(_e[ye]-_e[ye-1]),j=g[ye-1].clone().lerp(g[ye],ve),he=$n(1-nr(q,tr-q)/.44)**2;return j.lerp(kn(16761143),he*$n((161-E)/50)*.66),j.lerp(kn(16271380),$n((E-114)/50)),j.lerp(kn(16756780),.41*$n((E-133)/30)*he),[new B((L+N*(1-bo(q))*.5)/100,E/100,(D+z*an(q)*di(.2,R))/100),j]});u.add(x);function p(_,w,E,L){let P=new Ct;P.position.set(E,L,0),u.add(P);let v=e?9:14,y=new kt(w.map(C=>new B(C[0],C[1],C[2])),!1,"catmullrom",.5),A=Gu(_,e?10:16,v,i,(C,R)=>{let D=y.getTangent(C),N=y.getPoint(C).multiplyScalar(.01).sub(P.position),U=new B(-D.y,D.x,0).normalize(),z=D.clone().cross(U).normalize(),F=2*tr*R/v,X=Hu(w,C*(w.length-1))[3]/100;N.addScaledVector(U,bo(F)*X).addScaledVector(z,an(F)*X*.84);let W=kn(16738580).lerp(kn(16748819),.5-.45*bo(F));return[N,W]});return P.add(A),P}let d=p("Split flame",[[-11,84,-7,20],[-10,105,-8,17],[-19,116,-9,10],[-33,119,-10,6],[-42,114,-10,3],[-45,106,-10,.2]],-.05,.88),M=p("Ember curl",[[17,32,2,16],[37,28,4,13],[48,35,5,7],[52,40,5,3],[50,48,4,.2]],.2,.32);function b(_,w,E){let L=E*2*tr,P=_==="walk",v=_==="flight",A=_==="strike"?an(E*tr)**2:0,C=(P?.195:v?.118:.102)*an(L);r.rotation.set(.056*an(L),C,-.05*an(L)+(v?.112:0)+.094*A),l.rotation.set(-.074*an(L),.598+.147*an(L*2),-.081*an(L*2)+.06*A);let R=.058*an(L*3)+.021*an(L*5);u.scale.set(1-R*.65+A*.12,1+R+A*.14,1+R*.4),d.rotation.z=.126*an(L*3),M.rotation.z=.111*an(L*2)}return b("idle",0,0),{pose:b,fire:h}}var an,bo,tr,di,nr,Cy,$n,kn,Wu,Zd,Qd=nt(()=>{yn();({sin:an,cos:bo,PI:tr,max:di,min:nr,acos:Cy}=Math),$n=n=>nr(1,di(0,n)),kn=n=>new re(n);Wu=[[-.68,1.84,0,.69,.78,1.27],[-.99,1.8,0,.74,.838,1.25],[-1.25,1.698,0,.682,.754,1.205],[-1.73,1.4,0,.465,.566,1.152],[-2.13,1.304,.062,.397,.448,1.108],[-2.49,1.369,.152,.394,.413,1.02],[-2.79,1.592,.193,.354,.359,.962],[-2.973,1.938,.209,.302,.312,.86],[-3.029,2.253,.216,.231,.251,.648],[-2.99,2.459,.23,.184,.199,.455],[-2.886,2.635,.26,.145,.156,.268],[-2.689,2.819,.303,.115,.121,.102],[-2.467,2.953,.392,.072,.078,.042],[-2.347,3.135,.489,.005,.005,.042]],Zd=[[2,-12,-11,-11.9,-11.3,-11.7,-11.4,.5,-3],[10,-12,15,-3,11,0,5,10,-2],[19,-14,36,-6,24,3,14,18,-3],[31,-20,49,1,29,8,22,26,-1],[44,-45,45,-13,25,-1,23,32,-4],[59,-53,42,-29,17,-8,16,39,-8],[69,-54,62,-33,26,-13,17,43,-9],[83,-50,81,-32,59,-12,30,47,-9],[99,-37,93,-26,72,-3,60,47,-5],[111,-21,95,-16,73,24,62,43,1],[120,12,93,17,69,37,55,39,6],[128,26,90,29,62,44,53,35,9],[141,21,83,29,51,43,46,30,11],[153,5,71,15,35,29,31,25,12],[164,-2,53,5,18,11,13,20,13],[175,-1,26,3,8,5,6,12,12],[187,7,15,9,12,10,11,5,9],[197,20,21,20.2,20.7,20.4,20.5,.5,6]]});function tp(n,e){let t=0;for(;t<n.length-2&&e>n[t+1][0];)t++;let i=n[gi(0,t-1)],r=n[t],s=n[t+1],o=n[ep(n.length-1,t+2)],a=s[0]-r[0],c=mi((e-r[0])/a),l=1-c;return r.map((u,h)=>u*l*l*(1+2*c)+s[h]*c*c*(3-2*c)+a*c*l*(l*(s[h]-i[h])/(s[0]-i[0])-c*(o[h]-u)/(o[0]-r[0])))}function Ts(n,e,t,i=!1,r=!1){let s=[],o=[],a=[],c=Mo(t);function l(f,m,g,x=1,p=!1){let d=s.length/3,M=p?f:f+1;for(let b=0;b<=m;b++)for(let _=0;_<M;_++){let[w,E]=g(_/f,b/m);if(s.push(...w.sub(c).toArray()),o.push(...E.toArray()),b<m&&_<f){let L=d+b*M+_,P=d+b*M+(_+1)%M;x>0?a.push(L,P,L+M,P,P+M,L+M):a.push(L,L+M,P,P,L+M,P+M)}}}function u(f,m,g,x=14,p=16,d=1,M=!1){let b=new kt(f.map(([y,A,C])=>new B(y,A,C*d)),!1,"catmullrom",.45),_=new kt(f.map(([,,,y,A])=>new B(y,A??y,0)),!1,"catmullrom",.45),w=new B(0,0,1),E=new B,L,P,v;l(x,p,(y,A)=>{y||(L=b.getTangent(A),P=b.getPoint(A),v=_.getPoint(A),E.crossVectors(w,L).normalize(),w.crossVectors(L,E).normalize());let C=M?1-.018*Ir(gi(0,pi((A+.03)*en*9)),12):1,R=P.clone().addScaledVector(E,gi(5e-4,v.x)*pi(y*en*2)*C).addScaledVector(w,gi(5e-4,v.y)*ln(y*en*2)*C),D=Kn(m).lerp(Kn(g),A).multiplyScalar(C<.99?.88:1);return[R,D]},1,!0)}function h(){let f=new vt;f.setAttribute("position",new je(s,3)),f.setAttribute("color",new je(o,3)),f.setIndex(a),f.computeVertexNormals();let m=i?new Yn({vertexColors:!0,side:ct}):new Vt({vertexColors:!0,side:ct,roughness:r?.26:.64}),g=new tt(f,m);return g.name=e,n.add(g),g}return{sweep:u,sheet:l,finish:h}}function Kd(n,e){let[,t,i,r]=tp(np,n),s=mi(2*(e-i)/(t-i)-1,-1,1);return r*Ir(gi(0,1-Ir(jd(s),2.4)),1/2.4)}function ip(n,e=!1){let t=new Ct;t.name="Head",n.add(t);let i=[1.69,3.55,0],r=[1.91,3.685,0],s=Ts(t,"Crown and muzzle",i),o=new Ct;o.name="Jaw",t.add(o),o.position.copy(Mo(r).sub(Mo(i)));let a=Ts(o,"Chin",r),c=Ts(t,"Mouth and teeth",i),l=Ts(t,"Crests and horns",i),u=d=>e?Math.ceil(d*.61):d;function h(d,M,b,_,w){d.sheet(u(36),u(52),(E,L)=>{let P=ir(M[0][0],M.at(-1)[0],(1-pi(L*en))*.5),[,v,y,A]=tp(M,P),C=2*en*E,R=ir(y,v,.5+$d(ln(C),2/2.4)*.5),D=A*$d(pi(C),2/2.4),N=Kn(b).lerp(Kn(_),.5+.5*ln(C));if(w){let U=Math.exp(-(((P-2.48)*4.5)**2+((R-4.066)*5.6)**2));N.multiplyScalar(1-.44*U)}return[new B(P,R,D),N]},-1,!0)}h(s,np,"c73323","ef4a2b",!0),h(a,Ry,"ffcf8c","ffe2a8",!1),h(c,[[1.92,3.75,3.73,.32],[2.15,3.785,3.625,.585],[2.44,3.711,3.49,.482],[2.76,3.641,3.385,.353],[2.945,3.61,3.322,.255],[3.067,3.566,3.39,.104],[3.095,3.489,3.489,1e-5]],"8c3027","300f1c",!1);for(let d of Jd){let M=(b,_,w,E,L=12,P=14,v=!1)=>b.sweep(_,w,E,u(L),u(P),d,v);M(l,[[1.898,4.27,.36,.264],[1.76,4.42,.51,.248],[1.55,4.51,.648,.195],[1.28,4.575,.793,.142],[1.068,4.759,.875,.096],[.977,4.967,.862,.024],[.976,4.995,.857,0]],"e5944b","fff2b9",19,42,!0),M(l,[[1.948,4.243,.343,.167],[1.69,4.203,.485,.252,.203],[1.384,4.231,.634,.166,.148],[1.031,4.109,.819,.02,.019],[1,4.101,.83,0]],"b8202b","f24a27"),M(l,[[2.062,4.077,.483,.171],[1.829,4.047,.61,.199,.15],[1.56,4.112,.731,.137,.1],[1.388,4.2,.844,0]],"bf2424","ff6732"),M(l,[[1.9,3.964,.399,.197],[1.66,3.907,.518,.203,.17],[1.41,3.766,.617,.133,.102],[1.267,3.544,.739,0]],"ae1724","e54425"),M(l,[[1.737,3.904,.363,.193],[1.556,3.703,.459,.172,.153],[1.506,3.477,.513,.081,.11],[1.54,3.3,.548,0]],"9e1c26","e94422"),M(l,[[2.18,4.301,.08,.084],[1.901,4.516,.171,.172,.164],[1.639,4.716,.247,.092,.095],[1.36,4.789,.285,0]],"b62224","a7202d"),M(l,[[2.695,4.042,.376,.006],[2.616,4.149,.465,.086,.082],[2.454,4.29,.568,.101,.117],[2.202,4.401,.623,.092,.073],[2.002,4.383,.662,.012]],"f47219","ffb135",16,20),M(l,[[2.51,4.267,.548,.047],[2.32,4.412,.551,.082],[2.064,4.544,.569,.001]],"f67218","fc9320"),M(c,[[2.647,3.666,.412,.046],[2.65,3.585,.423,.048],[2.68,3.486,.423,.002]],"ffdb8c","fff7cd",10,7),s.sheet(u(22),u(5),(b,_)=>{let w=3.041+.062*_*pi(2*b*en),E=3.746-.048*_*pi(2*b*en)+.032*_*ln(2*b*en);return[new B(w,E,d*(Kd(w,E)+.008)),Kn("481621").lerp(Kn("9d3022"),_*_)]},d,!0)}l.sweep([[2.44,4.283,0,.02],[2.31,4.421,0,.152,.21],[2.08,4.603,0,.149,.177],[1.929,4.739,0,.092],[1.756,4.854,0,0]],"ca3026","b8232c",u(14),u(14)),s.finish(),a.finish(),l.finish(),c.finish();let m=Ts(o,"Tongue",r);h(m,[[1.855,3.71,3.69,.01],[2.22,3.788,3.51,.518],[2.53,3.624,3.459,.487],[2.737,3.538,3.386,.39],[2.98,3.422,3.35,.251],[3.033,3.372,3.368,.001]],"631d1b","b7332d",!1),m.finish();let g=[];for(let d of Jd){let L=function(P,v,y,A,C,R,D){_.sheet(u(C>=5?13:25),u(C>=5?4:10),(N,U)=>{let z=(N-.5)*en,F=P+y*ln(z),[X,W]=w(F),$=ir(X,W,.056),ne=ir(X,W,.856),_e=A*gi(.001,pi(z)),ye=ir(mi(v-_e,$,ne),mi(v+_e,$,ne),U);return[E(F,ye,C),Kn(R).lerp(Kn(D),mi(.5+.5*(ye-v)/A))]},d)},M=new Ct;M.name=d>0?"Left eyelid":"Right eyelid";let b=[2.45,4.08,.58*d];M.position.copy(Mo(b).sub(Mo(i))),t.add(M),g.push(M);let _=Ts(M,"Amber iris "+d,b,!0),w=P=>{let v=mi((P-2.156)/.541),y=Ir(gi(1e-5,ln(en*v)),.658),A=4.213-.218*v;return[A-.218*y,A+.132*y]},E=(P,v,y)=>{let[A,C]=w(P),R=mi((v-A)/(C-A)),D=.046*Ir(gi(0,ln(en*(P-2.156)/.541)),.64)*ln(en*R);return new B(P,v,d*(Kd(P,v)+.009+D+y*.0046))};for(let P of[0,1])_.sheet(u(30),u(8),(v,y)=>{let A=2.156+.541*ir(.078*P,1-.041*P,v),[C,R]=w(A),D=ir(C,R,ir(.044*P,1-.134*P,y));return[E(A,D,P),P?Kn("fff8cd").lerp(Kn("efb878"),y**3):Kn("3e1014")]},d);L(2.494,4.039,.16,.196,2,"7c2c0a","4d1607"),L(2.494,4.039,.144,.177,3,"ffc434","a33a07"),L(2.505,4.065,.087,.129,4,"461304","210d0a"),L(2.483,4.109,.024,.029,5,"fffbe3","ffffff"),L(2.557,3.976,.012,.013,5,"ffdd76","ffea98"),_.finish()}t.traverse(d=>{if(!(d instanceof tt))return;let M=d.geometry.attributes.position;for(let b=0;b<M.count;b++){let _=M.getX(b),w=_+(d.parent===o?r[0]:d.parent===t?i[0]:2.45);M.setX(b,_-.145*mi((w-2.699)/.51))}d.geometry.computeVertexNormals()});let x=new Ot;x.name="Breath socket",x.position.set(3.022-i[0],3.403-i[1],0),t.add(x);function p(d,M,b){let _=en*2*b,w=ln(_),E=d==="flight",L=d==="walk",P=d==="strike",v=P?ln(en*mi(b/.46))**2:0,y=P?ln(en*mi((b-.24)/.73))**2:0;t.rotation.set(0,-.206+.175*y+(L?.041*ln(_):E?.017*ln(_):.028*w),.027*w+(L?.051*ln(2*_):0)+(E?.069*pi(_):0)+.18*v-.07*y,"YXZ"),o.rotation.z=-.006*(1-pi(_))-.278*y-.023*v,x.position.y=3.403-i[1]-.095*y;let A=d==="idle"?Ir(gi(0,pi(_-4.72)),130):0;for(let C of g)C.scale.y=1-.99*A}return{pose:p,mouth:x}}var pi,ln,en,jd,gi,ep,Ir,XS,Kn,mi,ir,Mo,Jd,np,Ry,$d,rp=nt(()=>{yn();({cos:pi,sin:ln,PI:en,abs:jd,max:gi,min:ep,pow:Ir,sqrt:XS}=Math),Kn=n=>new re("#"+n),mi=(n,e=0,t=1)=>ep(t,gi(e,n)),ir=(n,e,t)=>n+(e-n)*t,Mo=n=>new B(...n),Jd=[1,-1];np=[[1.17,4.016,4.009,.003],[1.27,4.3,3.75,.3],[1.53,4.52,3.49,.562],[1.81,4.64,3.47,.68],[2.06,4.67,3.57,.729],[2.29,4.6,3.624,.706],[2.49,4.46,3.548,.638],[2.66,4.2,3.493,.54],[2.765,3.978,3.47,.481],[2.92,3.935,3.445,.457],[3.085,3.864,3.441,.363],[3.168,3.78,3.493,.237],[3.205,3.635,3.635,1e-5]],Ry=[[1.55,3.667,3.648,.01],[1.73,3.91,3.45,.543],[1.96,3.88,3.364,.694],[2.16,3.836,3.336,.712],[2.4,3.674,3.281,.643],[2.74,3.504,3.208,.495],[2.96,3.416,3.206,.354],[3.06,3.401,3.233,.227],[3.113,3.328,3.328,1e-5]],$d=(n,e)=>Math.sign(n)*Ir(jd(n),e)});function sp(n=!1){let e=new Ct;e.name="Embertail";let t=Hd(e,n),i=Xd(e,n),r=Yd(e,n),s=new Ct;s.name="Neck",e.add(s);let o=ip(s,n);function a(c,l,u){t.pose(c,l,u),t.anchor.parent.updateMatrix(),s.position.copy(t.anchor.position).applyMatrix4(t.anchor.parent.matrix),s.rotation.set(0,0,0),o.pose(c,l,u),i.pose(c,l,u),r.pose(c,l,u)}return a("idle",0,0),{root:e,pose:a,mouth:o.mouth,fire:r.fire}}var op=nt(()=>{yn();Gd();qd();Qd();rp()});function et(n,e,t,i,r,s){let[o,a,c,l,u,h,f,m,g]=s.split(" ").map(x=>"#"+x);Xu[n]=Object.freeze({element:e,secondary:r===e?void 0:r,tip:i,wing:t,mark:r,main:o,shadow:a,light:c,belly:l,horn:u,accent:h,glow:f,ink:m,membrane:g})}function lp(n){if(!Object.hasOwn(ap,n))throw new RangeError("Unknown species");return ap[n]}var Xu,ap,cp=nt(()=>{Or();Xu={};et("ember","fire","fire","fire","fire","dc4030 9d2330 fb6d39 ffd291 ffe3a5 ff9224 fff17b 8a1d2e ffa43b");et("nightveil","dark","dark","dark","dark","383c50 181c31 535a6c 799abe b4eaff 4fc5fa 94faff 101228 33446d");et("voltclaw","volt","volt","volt","volt","ffbf19 dd740e ffee50 fff0a2 383451 ffef3d fffdbb 19152e ffe33f");et("ashdrift","smoke","smoke","smoke","smoke","897f94 4d435d bcb0c5 ebdccd d2c2c4 f2c3ab fff4df 3e334b b7a2bb");et("cinderwing","fire","smoke","smoke","smoke","c85130 832833 ff8d3e ffc085 473549 ff9732 ffda87 46293a 92616d");et("duskfire","fire","dark","fire","dark","722039 2e1830 c9393b e58e68 efb493 ff6232 ffd074 231731 481d3a");et("wraith","smoke","smoke","dark","dark","574780 30254f 8e79ae c4c5ea e5d7ff b58df8 78fcf1 261e4a 635999");et("sunburst","fire","fire","volt","volt","ef6824 b33318 ff9e20 ffe9a3 743d30 ffc821 fff894 853025 ffac26");et("tempest","smoke","volt","smoke","volt","4b638e 29305b 8ea7bc efdfbc fcf0a7 ffd144 fff8ac 272543 929bc7");et("nightbolt","dark","dark","volt","volt","33234f 211339 6747a0 9381cc e8e3ff bb77ff ffec8c 160e2f 58309e");et("brook","smoke","water","water","smoke","27bccc 126487 62faf0 fdebc4 fff2c9 25f3e3 9bfffc 14508a 54efed");et("fern","fire","leaf","leaf","smoke","88ac30 416220 bde748 ffde91 b18550 eadc4b f7ff9c 395c21 aed32e");et("brine","volt","water","volt","volt","3988ad 1e497d 72e5ef f1dca0 404273 fbd16b fff0ab 152b5d 44bfc6");et("briar","dark","leaf","stone","dark","326853 162a36 4b9979 acbfa0 e8b684 e18083 ffade8 2d1b41 6b2673");et("umbra","dark","dark","dark","volt","251447 130c2c 572d76 8c638f c6a0ff fc56ba ffe5ab 140c33 9b307a");et("kite","volt","volt","volt","volt","7543c1 43218a ad6dee f9da9d ffee9f eaff7f fff8bf 3a1d6f b588e4");et("cinder","fire","stone","stone","fire","b95f39 622a28 df8851 f2b166 f5b95a edb051 ffef99 492332 b07034");et("opal","smoke","water","ice","dark","637ed2 2c448c 78bcfb c3f1f8 fbe8ff c89ae7 fffbf9 2d3983 d5bbf4");et("thicket","fire","leaf","stone","smoke","4d8444 234837 79bb51 e4e7a8 b7794e edbd58 f7eb94 533429 91b738");et("aurora","volt","water","ice","smoke","654ac9 302178 9e8dfe dfcaff 95efff 62ffad e7ff8c 37267a e965d7");et("star","fire","fire","fire","fire","e66331 aa3024 fda330 ffeaae fff5bb e8bd43 fffebb c74223 fcda50");et("sunroot","fire","leaf","petal","fire","78a22e 525722 b3d33f f8df99 d0882f ff8334 fff86a 782a19 ffad25");et("skytide","smoke","water","smoke","volt","5482c8 284a9d 86bbff ddeaff f3eeff ffc148 ffed91 3d346e 9bdcfb");et("jade","smoke","leaf","water","smoke","119675 0f455d 3ae4a9 e0ffbf 9af5d4 85ffb5 f6ffcb 124d51 8df590");et("puff","smoke","smoke","water","smoke","60c7ca 247389 8fe8ec fcf6d4 8c94ea f5afd7 fdeeff 3c6ea5 b7eefa");et("sprig","fire","leaf","water","dark","5fbb8d 236847 8ae655 e8f0ae c7ee86 48d7cd d3fef9 23654a 8aee95");et("flint","fire","stone","stone","dark","634647 3c252b 87605a e49d60 e3c490 ff6426 ffd657 281a27 cf4422");et("ribbon","volt","smoke","fire","volt","d04d93 782356 f784be fde6a1 fdf183 fedd37 fffba5 702879 f87072");et("coral","smoke","petal","water","fire","317cc3 253470 5bbee9 f8d6c0 ffaf90 ff836d ffe4bc 3b4173 f37d92");et("acorn","fire","stone","leaf","smoke","985a31 553123 c28941 f3d684 f3c65d 99c54c eeff83 52271e b57631");et("candle","fire","petal","fire","smoke","ef9233 ab431d f9c755 fff6be fff5ce ffda44 fff88c 6c3618 d45f23");et("squall","volt","stone","volt","volt","4e5aa2 182a4c 839be1 e8c788 e9bd69 ffdf44 fdf4a8 2c2148 b78346");et("glacier","smoke","ice","ice","dark","6babd0 355692 b6f5ff deffff f0edff 40d7ef fcffff 395b9e 99efff");et("orchid","smoke","petal","petal","smoke","33a78f 1c5766 69edb1 f8fbc1 fcc0f4 f383cb ffdfd6 76377e f389bd");et("comet","fire","stone","fire","volt","c6344c 7e1731 fd6d41 fcc584 f5d378 f58423 fff17b 501931 ea5738");et("eclipse","dark","volt","dark","dark","40408b 251849 6d59bd c0acf4 efc559 fbd160 fcfabc 1a1446 9470de");ap=Object.freeze(Object.fromEntries(zi.map(n=>{if(!Xu[n])throw new Error("Missing visual recipe for "+n);let{tier:e,name:t,role:i}=at[n];return[n,Object.freeze({...Xu[n],id:n,name:t,tier:e,role:i})]})))});function Ly(n,e,t){let i=n.geometry;for(let r=0;r<t;r++){let g=function(x,p){let d=jn(x,p)*s.count+Ui(x,p);if(m.has(d))return m.get(d);let M=c.length/3,b=new B;for(let _=0;_<3;_++)c.push((c[x*3+_]+c[p*3+_])*.5),b.setComponent(_,(l[x*3+_]+l[p*3+_])*.5),u.push((u[x*3+_]+u[p*3+_])*.5);return l.push(...b.normalize().toArray()),m.set(d,M),M},{position:s,normal:o,color:a}=i.attributes,c=Array.from(s.array),l=Array.from(o.array),u=Array.from(a.array),h=i.index.array,f=[],m=new Map;for(let x=0;x<h.length;x+=3){let p=h[x],d=h[x+1],M=h[x+2];if([p,d,M].some(b=>e*c[3*b+2]>.21&&tn(c[3*b]+.186)<.52&&tn(c[3*b+1]+.198)<.44)){let b=g(p,d),_=g(d,M),w=g(M,p);f.push(p,b,w,b,d,_,w,_,M,b,_,w)}else f.push(p,d,M)}i.setIndex(f);for(let[x,p]of[["position",c],["normal",l],["color",u]])i.setAttribute(x,new je(p,3))}}function Rl(n,e,t){let i=n.geometry,r=i.attributes,s=i.index.array,o=[],a=[],c=[],l=[],u=[],h=({p:g,n:x,c:p},d)=>(o.push(...g.toArray()),a.push(...x.toArray()),c.push(...(d?t:p).toArray()),c.length/3-1);for(let g=0;g<r.position.count;g++){let x=new B().fromBufferAttribute(r.position,g),p={p:x,n:new B().fromBufferAttribute(r.normal,g),c:new re().fromBufferAttribute(r.color,g),d:e(g,x)};u.push(p),h(p,p.d>=0)}let f=new Map;function m(g,x){let p=jn(g,x)*u.length+Ui(g,x);if(!f.has(p)){let d=u[g],M=u[x],b=d.d/(d.d-M.d),_={p:d.p.clone().lerp(M.p,b),n:d.n.clone().lerp(M.n,b).normalize(),c:d.c.clone().lerp(M.c,b),d:0};f.set(p,[h(_,!1),h(_,!0)])}return f.get(p)}for(let g=0;g<s.length;g+=3){let x=[[],[]];for(let p=0;p<3;p++){let d=s[g+p],M=s[g+(p+1)%3],b=+(u[d].d>=0);if(x[b].push(d),b!==+(u[M].d>=0)){let _=m(d,M);x[0].push(_[0]),x[1].push(_[1])}}for(let p of x)for(let d=2;d<p.length;d++)l.push(p[0],p[d-1],p[d])}i.setAttribute("position",new je(o,3)),i.setAttribute("normal",new je(a,3)),i.setAttribute("color",new je(c,3)),i.setIndex(l)}function hp(n,e,t){let{root:i}=n,r=Xt(e.main),s=Xt(e.shadow),o=Xt(e.light),a=Xt(e.belly),c=Xt(e.horn),l=Xt(e.accent),u=Xt(e.glow),h=Xt(e.ink),f=e.id==="voltclaw",m=e.secondary==="volt"||f,g=e.element==="dark",x=e.element==="smoke",p=new re,d=w=>w<.72?s.clone().lerp(r,rr((w-.36)/.36)):r.clone().lerp(o,rr((w-.72)/.29)),M=f?h:e.id==="duskfire"?Xt("#ff7345"):g?Xt("#60d2ff"):m?l:s;if(e.id!=="ember"&&i.traverse(w=>{if(!(w instanceof tt))return;let E=w.name,L=w.geometry,P=L.attributes.color;if(/wing|flame|mouth|tongue|wisp|ember curl/i.test(E))return;let v=E==="Crests and horns",y=E.startsWith("Amber iris"),A=E.endsWith("paw"),C=E==="Tapered tail";for(let R=0;R<P.count;R++){p.fromBufferAttribute(P,R);let{r:D,g:N,b:U}=p,z;if(y){if(D>.96&&U>.43)continue;D>.75&&N>.35&&U>.13?z=Xt("#eaf7ff"):N<.04&&D<.2?z=Xt("#0d1025"):D<.27?z=h:z=(f?Xt("#eb6107"):l).clone().lerp(f?Xt("#ffe781"):u,rr(N*1.5))}else if(E==="Chin")z=a.clone().lerp(Xt("#fff3e1"),.14);else if(v&&U>.057)z=c.clone().lerp(f?h:s,.65*rr(1.16-N*1.35));else if(v&&N>.145)z=(f?h:l).clone().lerp(f?s:u,rr(N*1.8-.25)*.37);else if(E==="Crown and muzzle"&&D<.32)z=h;else if(A&&N>.21)z=(f?h:c).clone().multiplyScalar(.72+.36*N);else if(!v&&(N>.205||C&&R%(t?16:26)<=(t?5:8)))z=a.clone().multiplyScalar(.52+.76*jn(1,N/.68)),C&&N<.24&&z.lerp(s,rr(1-N*3.2));else if(z=d(D),v&&z.lerp(h,.11),C&&z.lerp(s,.42*rr((R/P.count-.52)*2.6)),E.endsWith("shank")||A){let F=A?1:rr(.6-L.attributes.position.getY(R)*1.3);f?z.lerp(h,F*F):(g||x)&&z.lerp(s,.56*F)}P.setXYZ(R,z.r,z.g,z.b)}if(C){let R=t?16:26,D=t?5:8,N=t?24:44;Rl(w,(U,z)=>{let F=Math.floor(U/R)/N,X=U%R,W=tn(2*(X-D-1)/(R-D-2)-1);if(X<=D||F>.825||F<.218)return-.06;let $=F-.081*W*W;return m?Ui(...[.262,.421,.581,.731].map((ne,_e)=>.059-.008*_e-.031*W-tn($-ne))):g||e.id==="duskfire"?Ui(...[.383,.558].map(ne=>.024-.023*W-tn($-ne))):.055-.033*W-tn(F-.625+.069*up(W*Py*1.6))},M)}E==="Breast and neck"&&(m||g||e.id==="duskfire")&&Rl(w,(R,D)=>{let N=D.x,U=D.y+1.94,z=tn(D.z),F=Ui(...[-.98,-.42,.12,.64].map($=>.17-tn(N-$-.31*z)-.13*z));if(U<1.5)return-.2;let X=jn(F,U-1.88,1.06-N),W=jn(1.73-N,.147-tn(U-3.29+.42*(N-1.1)),.162-.2*(N-1.1));return Ui(X,W)},M)}),e.tier>=1){let w=i.getObjectByName("Tapered tail");Rl(w,(E,L)=>jn(-L.x-1.04,.117-tn(L.y-.303+.32*(L.x+1.75))),u)}if(e.id==="ember"&&e.tier===0&&e.mark==="fire")return;let b={fire:"#ffae46",dark:"#67ddff",volt:"#ffe13b",smoke:"#ded3ed"}[e.mark],_=(f||e.id==="sunburst")&&e.mark==="volt"?h:Xt(b).lerp(e.tier>=2?u:r,e.tier>=2?.18:.14);i.traverse(w=>{if(!(w instanceof tt)||!w.name.includes("Hind")||!w.name.endsWith("upper"))return;let E=w.name.includes(" R ")?1:-1;Ly(w,E,2),Rl(w,(L,P)=>{let v=P.x+.186,y=P.y+.198,A=v-.46*y,C=P.z*E-.198,R=(N,U,z)=>jn(U-tn(A-N)-.21*tn(y),z-tn(y)),D=R(0,.144,.34);return e.mark==="fire"&&(D=Ui(R(-.04,.136,.32),R(.21,.081,.19))),e.mark==="dark"&&(D=jn(.297-Math.hypot(v,y),Math.hypot(v-.136,y-.115)-.236)),e.mark==="smoke"&&(D=jn(.315-tn(v),.119-tn(y+.105*up(9*v)))),e.mark==="volt"&&(D=Ui(R(-.165,.122,.36),R(.19,.104,.28))),jn(D,C)},_)})}var jn,Ui,up,tn,Py,rr,Xt,fp=nt(()=>{yn();({min:jn,max:Ui,sin:up,abs:tn,PI:Py}=Math),rr=n=>Ui(0,jn(1,n)),Xt=n=>new re(n)});function Iy(n,e,t){if(e===2)return 0;let i=(r,s,o)=>Pl(0,dp((t-r)/(s-r),(o-t)/(o-s)));return n==="dark"?e?.159*i(.32,.45,.54):.25*i(.18,.33,.43)+.108*i(.46,.54,.64):n==="volt"?(e?.233:.289)*i(0,.45,.53):n==="smoke"?(.12-.018*e)*ei(Un(2*Nn*t),2)*(.6+t*.42)+.032*Un(Nn*2*t):n==="water"?.13*ei(Un(2*Nn*t),2)*(1-.38*t):n==="leaf"?.095*ei(Un(Nn*t),3)*t:n==="ice"?(e?.13:.18)*(i(0,.26,.47)+i(.47,.75,1)):n==="petal"?.088*ei(Un(Nn*t),14):0}function pp(n,e,t){if(e.id==="ember"&&e.wing==="fire")return;let{wing:i,tier:r}=e,s=new re(e.ink),o=new re(e.glow),a=new re(e.shadow),c=new re(e.membrane),l=new re(e.light),u=new re(e.accent),h=t?11:20,f=t?[9,9,4]:[15,15,7],[m,g,x]=Dy[i],p=new re,d=new B,M=new B;for(let b of["Right wing","Left wing"]){let w=n.root.getObjectByName(b).geometry,E=w.getAttribute("position"),L=w.getAttribute("color"),P=0;for(let[v,y]of f.entries())for(let A of[!0,!1]){for(let C=0;C<=y;C++){let R=C/y,D=4*R*(1-R),N=Pl(0,Iy(i,v,R)),U=(1-.8*ei(1-R,5))*(1-.77*ei(R,5)),z=v===2?0:m-(v===1&&i==="petal"?.104:0);for(let F=h;F>=0;F--){let X=P+F*(y+1)+C,W=F/h,$=F*(1-W*N),ne=Math.floor($),_e=P+ne*(y+1)+C;if(d.fromBufferAttribute(E,_e),ne<h&&d.lerp(M.fromBufferAttribute(E,_e+y+1),$-ne),v===0&&i==="volt"&&(d.x-=.338*N*W*W),v===0&&i==="ice"&&(d.x-=.195*N*W*W),d.y-=D*z*ei($/h,3),v<2&&(i==="leaf"&&(d.y+=.14*Un(2*Nn*R)*W*W*W,d.z+=Math.sign(d.z)*.074*D*W*W),i==="stone"&&(d.y+=.11*W*W*(Pl(0,4*qu(R-.5)-1)-1)),i==="ice"&&(d.y-=.119*W*W*Pl(0,1-4*qu(R-.47)))),E.setXYZ(X,d.x,d.y,d.z),p.copy(s).lerp(c,(.26+.74*U)*(.34+.66*W)),v<2){if(i==="volt")p.lerp(u,.48*U*ei(W,1.5)),p.multiplyScalar(1+.56*U*W),p.lerp(s,sr(.72,.795,W));else{if(p.lerp(u,g*U*ei(W,2.8)),i==="leaf"){let ye=1-sr(0,.111,qu(R-.56+.295*W));p.lerp(o,ye*(.2+.43*W))}i==="ice"&&p.lerp(o,.39*sr(.42,.46,R)),i==="stone"&&(p.multiplyScalar(R<.48?.86:1.18),p.lerp(s,.82*sr(.68,.76,W)),p.lerp(u,.45*sr(.8,.92,W))),p.lerp(o,ei(W,x)*(i==="stone"?.26:.97)),p.multiplyScalar(1+.36*U*W)}A||p.multiplyScalar(.9)}else p.multiplyScalar(.76);L.setXYZ(X,p.r,p.g,p.b)}}P+=(h+1)*(y+1)}for(let v=P;v<E.count;v++){let y=sr(.23,.84,L.getX(v));if(p.copy(s).lerp(a,(.16+.76*y)*(i==="volt"?.074:1)),p.lerp(l,ei(y,3)*(i==="volt"?.04:.36)),r>=3){let A=sr(.84,1.4,E.getY(v));p.lerp(o,A*A*y*(r===4?.88:.53))}L.setXYZ(v,p.r,p.g,p.b)}for(let v=0;v<E.count;v++){let y=E.getX(v),A=E.getY(v),C=sr(1.16,2.9,-y);i==="volt"&&E.setXY(v,y-.055*C,A+.42*C-.18*Un(Nn*C)),i==="dark"&&E.setXY(v,y-.035*C,A+.102*C),i==="smoke"&&E.setXY(v,y+.046*C,A+.21*C+.13*Un(Nn*C)),i==="water"&&E.setXY(v,y-.105*C,A+.173*C-.038*Un(2*Nn*C)),i==="leaf"&&E.setXY(v,y+.026*C,A+.172*C+.155*Un(Nn*C)),i==="petal"&&E.setXY(v,y+.184*C,A+.505*C+.14*Un(Nn*C)),i==="stone"&&E.setXY(v,y+.211*C,A+.399*C+.132*dp(C*2,2-C*2)),i==="ice"&&E.setXY(v,y-.065*C,A+.39*C-.105*Un(Nn*C))}w.computeVertexNormals(),w.computeBoundingSphere(),E.needsUpdate=L.needsUpdate=!0}}var Un,Nn,Pl,dp,ei,qu,sr,Dy,mp=nt(()=>{yn();({sin:Un,PI:Nn,max:Pl,min:dp,pow:ei,abs:qu}=Math),sr=(n,e,t)=>uu.smoothstep(t,n,e);Dy={fire:[0,.8,12],smoke:[.146,.42,12],dark:[.095,.24,12],volt:[.265,0,0],water:[.015,.65,7],leaf:[.443,.52,16],stone:[.375,.16,15],ice:[.39,.37,6],petal:[.642,.44,5]}});function gp(n,e,t,i,r,s){let o=[],a=[],c=[];for(let h=0;h<=e;h++){let[f,m,g]=r(h);for(let x=0;x<t;x++){let p=Yu(2*So*x/t),d=Fn(2*So*x/t),M=f.clone().addScaledVector(m,p).addScaledVector(g,d);if(o.push(...M.toArray()),a.push(...s(h/e,p,d).toArray()),h<e){let b=h*t+x,_=h*t+(x+1)%t;c.push(b,b+t,_,_,b+t,_+t)}}if(h===0||h===e){let x=(e+1)*t+(h?1:0);for(let p=0;p<t;p++){let d=h*t+p,M=h*t+(p+1)%t;h?c.push(x,M,d):c.push(x,d,M)}}}for(let h of[0,e])o.push(...r(h)[0].toArray()),a.push(...s(h/e,0,0).toArray());let l=new vt;l.setAttribute("position",new je(o,3)),l.setAttribute("color",new je(a,3)),l.setIndex(c),l.computeVertexNormals();let u=new tt(l,i);return u.name=n,u}function Ll(n,e,t,i,r,s=!1){let o=new kt(e.map(([l,u,h])=>As(l,u,h))),a=new kt(e.map(([,,,l,u])=>As(l,u,0)),!1,"catmullrom",.35),c=(e.length-1)*(t?2:4);return gp(n,c,t?12:24,i,l=>{let u=l/c,h=o.getTangent(u),f=a.getPoint(u),m=As(h.y,-h.x,0).normalize(),g=m.clone().cross(h).normalize(),x=s?.033*vn((u-.1)*7)*vn((.76-u)*7)*(1-Yu(54*u-1)):0;return f.x+=x,f.y+=x*.63,[o.getPoint(u).addScaledVector(m,x),m.multiplyScalar(Zu(.002,f.x)),g.multiplyScalar(Zu(.002,f.y))]},r)}function Ny(n,e){let t=new re(2179991).lerp(new re(n.shadow),.2),i=new re(3727103).lerp(new re(n.glow),.52);n.element==="smoke"&&(t.lerp(new re(n.shadow),.85),i.lerp(new re(n.accent),.78));let r=new re(16056319),s=xp(),o=(u,h)=>{let f=vn(1-Math.abs(h+.11*Fn(8*u))**1.8);return t.clone().lerp(i,vn(f*1.85)).lerp(r,vn((f-.64)*4)*Fn(So*u)).lerp(i,.45*vn((u-.69)*4))},a=Ll("Ghost light",[[-.1,.02,.025,.025,.022],[.035,.21,.105,.21,.21],[.26,.44,.08,.31,.3],[.4,.72,.02,.308,.377],[.37,.97,-.09,.25,.31],[.168,1.21,-.136,.199,.233],[.065,1.472,-.079,.141,.173],[.14,1.726,.048,.092,.113],[.31,1.881,.099,.047,.05],[.51,1.969,.1,.003,.003]],e,s,o),c=Ll("Ghost ribbon",[[0,.23,.088,.096,.09],[-.235,.404,.035,.157,.159],[-.41,.677,-.035,.129,.12],[-.394,.892,-.079,.099,.131],[-.294,1.085,-.082,.065,.077],[-.248,1.305,-.087,.04,.048],[-.359,1.536,-.126,.003,.003]],e,s,o),l=Ll("Ghost curl",[[.26,.582,.014,.109,.091],[.534,.738,.044,.138,.153],[.753,.937,.085,.075,.09],[.822,1.128,.112,.044,.051],[.808,1.274,.117,.003,.003]],e,s,o);return a.add(c,l),a}function Fy(n,e){let t=new re(4602207).lerp(new re(n.shadow),.52),i=new re(14671861).lerp(new re(n.glow),.23),r=new re(9866154).lerp(new re(n.light),.38),s=new re(n.accent);return Ll("Billowing smoke",[[-.11,.024,.01,.04,.032],[.019,.2,.136,.204,.227],[.279,.405,.13,.183,.203],[.478,.718,.07,.209,.25],[.576,1.119,-.06,.254,.286],[.417,1.457,-.154,.257,.31],[.09,1.593,-.168,.243,.308],[-.228,1.536,-.108,.207,.245],[-.443,1.337,.018,.147,.214],[-.464,1.038,.17,.125,.179],[-.298,.839,.213,.114,.132],[-.064,.86,.191,.083,.092],[.043,1.04,.135,.051,.057],[.004,1.169,.086,.029,.037],[-.117,1.242,.068,.003,.003]],e,new Vt({vertexColors:!0,side:ct,roughness:.84}),(o,a)=>t.clone().lerp(r,vn(.15+o+.36*a)).lerp(i,vn(1.49*a-.45)*vn(5*o)).lerp(s,.85*vn(1-o*3.6)),!0)}function By(n,e){let t=[[-.145,.041,-.089,.023,.043,.031],[-.213,.342,.245,.188,.106,.197],[-.057,.715,.882,1.245,-.035,.251],[-.59,.648,.213,1.145,.03,.244],[.025,1.305,.464,1.515,.149,.196],[.692,2.016,.7,2.019,.092,.003]],i=new re(14970880).lerp(new re(n.ink),.33),r=new re(16759296).lerp(new re(n.accent),.17);n.element==="dark"&&(i.lerp(new re(n.shadow),.86),r.lerp(new re(n.accent),.94));let s=new re(16776148),o=new re(16776620).lerp(new re(n.glow),.21);return gp("Thunderbolt",t.length-1,e?16:32,xp(),a=>{let[c,l,u,h,f,m]=t[a];return[As((c+u)*.5,(l+h)*.5,f),As((u-c)*.5,(h-l)*.5,0),As(0,0,m)]},(a,c,l)=>i.clone().lerp(r,vn(l*l*2.7)).lerp(o,vn((l*l-.55)*5)).lerp(s,.42*vn(a*3-2)))}function _p(n,e,t){if(e.tip==="fire")return()=>{};let i=n.fire.parent;for(let o of[...i.children])o!==n.fire&&i.remove(o);let r=e.tip==="dark"?Ny(e,t):e.tip==="volt"?By(e,t):Fy(e,t);i.add(r);function s(o,a,c){let l=2*So*c,u=o==="strike"?Fn(So*c)**2:0,h=e.tip==="volt",f=e.tip==="dark",m=h?.042*Uy(Fn(3*l),8):f?.043*Fn(2*l):.048*Fn(l);i.scale.set(1-m*.56+u*.07,1+m+u*.092,1+m),r.rotation.set(.043*Yu(l),.068*Fn(l),h?.019*Fn(l*4):.06*Fn(l)),f&&(r.children[0].rotation.z=.095*Fn(2*l),r.children[1].rotation.z=.052*Fn(3*l))}return s("idle",0,0),s}var So,Fn,Yu,Zu,ky,Uy,vn,As,xp,yp=nt(()=>{yn();({PI:So,sin:Fn,cos:Yu,max:Zu,min:ky,pow:Uy}=Math),vn=n=>ky(1,Zu(0,n)),As=(n,e,t)=>new B(n,e,t);xp=()=>new Yn({vertexColors:!0,side:ct,toneMapped:!1})});function zy(n,e,t,i,r,s){let o=i==="stone"||i==="ice",a=i==="leaf",c=(e.length-1)*(o?1:t?2:4),l=o?6:t?12:20,u=new kt(e.map(([d,M,b])=>Qu(d,M,b))),h=new kt(e.map(([,,,d,M])=>Qu(d,M,0)),!1,"catmullrom",.34),f=[],m=[],g=[];for(let d=0;d<=c;d++){let M=d/c,b=u.getPoint(M),_=u.getTangent(M),w=Qu(_.y,-_.x,0).normalize(),E=w.clone().cross(_).normalize(),L=h.getPoint(M);for(let P=0;P<l;P++){let v=kl*2*P/l+(o?.36:0),y=o?Il(v):vp(Il(v))*Fi(Il(v))**1.35,A=vp(or(v))*Math.sqrt(Dl(0,1-y*y)),C=a?1-.56*Fi(y)+.15*qt(1-Fi(y)*8):1,R=b.clone().addScaledVector(w,y*Dl(.002,L.x)).addScaledVector(E,A*Dl(.002,L.y)*C);f.push(...R.toArray()),m.push(...r(M,y,A).toArray());let D=d*l+P,N=d*l+(P+1)%l;d<c&&g.push(D,D+l,N,N,D+l,N+l),d===0&&g.push((c+1)*l,D,N),d===c&&g.push((c+1)*l+1,N,D)}}for(let d of[0,1])f.push(...u.getPoint(d).toArray()),m.push(...r(d,0,0).toArray());let x=new vt;x.setAttribute("position",new je(f,3)),x.setAttribute("color",new je(m,3)),x.setIndex(g),x.computeVertexNormals();let p=new tt(x,s);return p.name=n,p}function Vy(n,e,t){let i=new Ct;i.name="Fin cluster";let r=n==="stone",s=n==="ice",o=n==="water",a=new Vt({vertexColors:!0,flatShading:r||s,roughness:r?.69:s?.26:.48,side:ct}),c=Ni(e.shadow),l=Ni(e.light),u=Ni(e.main),h=Ni(e.glow),f=Ni(e.accent),m=Ni("#fffcef");function g(x,p,d){i.add(zy(x,p,t,n,d,a))}if(r||s){let x=c.clone().lerp(u,.22),p=s?Ni("#54f1ff").lerp(h,.21):l.clone().lerp(f,.25),d=(M,b,_)=>{let w=s?qt((M-.36)*1.85):.42*M+.18;return x.clone().lerp(u,qt(M*3)).lerp(p,w).lerp(s?m:f,qt((M-.69)*4)*.75).multiplyScalar(s?1.24+.53*Fi(_)-.32*b:.78+.24*Fi(_)+.14*b)};if(s){g("Glacier peak",[[-.1,.056,.07,.074,.074],[.039,.343,.09,.218,.224],[.116,.827,.012,.277,.298],[.163,1.48,-.075,.197,.216],[.26,2.06,-.135,.004,.005]],d);for(let M of[-1,1]){let b=M>0?.17:0;g("Frost shard "+M,[[.01,.232,.073,.078,.071],[.084+M*.16,.49,.113,.181,.19],[.12+M*.5,.987+b,.128,.168,.19],[.12+M*.78,1.415+b,.053,.003,.003]],d)}g("Frost heart",[[.035,.273,.13,.1,.1],[.091,.592,.31,.19,.166],[.103,.835,.381,.126,.12],[.119,1.17,.512,.004,.004]],d)}else{g("Stone maul",[[-.117,.043,.028,.052,.057],[.024,.228,.125,.212,.207],[.113,.525,.104,.416,.391],[.145,.956,.008,.66,.517],[.169,1.336,-.046,.496,.444],[.095,1.607,-.052,.245,.214]],d);for(let M of[-1,1]){let b=M>0?.14:0;g("Basalt tooth "+M,[[.124,.422,.041,.111,.094],[.122+M*.393,.635,.085,.275,.273],[.122+M*.543,.96+b,.132,.358,.349],[.117+M*.53,1.285+b,.108,.246,.225]],d)}}}else if(o){let x=Ni("#89ffff").lerp(h,.26),p=u.clone().lerp(Ni("#05afdd"),.57),d=(M,b,_)=>c.clone().lerp(p,qt((M-.03)*2.3)).lerp(x,qt(M*.44+.28*Fi(_)+.18*b)).lerp(m,.67*qt((Fi(b)-.83)*6)*qt(M*3)).multiplyScalar(1.16+.76*M);g("Wave crest",[[-.11,.043,.04,.048,.051],[.084,.247,.111,.197,.214],[.39,.54,.113,.244,.201],[.55,.975,.068,.263,.2],[.52,1.417,-.065,.21,.135],[.66,1.745,-.136,.129,.087],[.913,1.963,-.171,.003,.003]],d),g("Wave trough",[[.029,.157,.09,.093,.077],[-.266,.39,.114,.161,.152],[-.536,.648,.076,.197,.17],[-.679,.938,-.018,.134,.107],[-.673,1.191,-.091,.004,.004]],d),g("Wave fold",[[.066,.176,.134,.065,.063],[.176,.502,.297,.166,.122],[.082,.867,.329,.204,.145],[-.148,1.23,.301,.16,.131],[-.225,1.613,.204,.003,.003]],d)}else if(n==="leaf"){let x=l.clone().lerp(f,.3),p=x.clone().lerp(m,.46),d=(M,b)=>{let _=qt(1-Fi(b)*8),w=qt(1-Fi(4*(M-.17*b*b)-Math.round(4*(M-.17*b*b)))*7);return c.clone().lerp(u,qt(.22+M*1.32)).lerp(x,qt(.91*M+.24*b)).lerp(p,(_*.78+w*.29*(1-_))*or(kl*M)).multiplyScalar(1.18)};g("Spring leaf",[[-.11,.051,.031,.063,.056],[.056,.26,.119,.183,.208],[.208,.694,.02,.35,.23],[.304,1.107,-.102,.417,.267],[.391,1.486,-.141,.266,.17],[.471,1.796,-.135,.104,.078],[.573,1.948,-.095,.003,.003]],d),g("Left leaf",[[.004,.195,.071,.068,.064],[-.22,.439,.114,.23,.156],[-.479,.735,.122,.258,.153],[-.643,1.05,.029,.131,.091],[-.765,1.322,-.041,.003,.003]],d),g("Low leaf",[[.031,.192,.135,.09,.089],[.29,.408,.308,.186,.132],[.602,.568,.355,.212,.14],[.891,.745,.305,.092,.073],[1.068,.896,.182,.003,.003]],d)}else{let x=u.clone().lerp(f,.95),p=f.clone().lerp(h,.56),d=(M,b)=>c.clone().lerp(x,qt(2*M)).lerp(p,qt(.67*M+.18*b)).lerp(m,qt(5*(M-.78))*.83);g("Heart bud",[[-.107,.044,.041,.062,.065],[.025,.238,.118,.171,.206],[.106,.621,.063,.33,.3],[.149,1.09,.012,.36,.346],[.193,1.515,-.038,.244,.274],[.17,1.798,-.075,.006,.006]],(M,b)=>d(M,b,0).lerp(h,qt(M-.39)*.96));for(let M of[-1,1])g("High petal "+M,[[.026,.227,.088,.133,.123],[.1+M*.245,.595,.071,.285,.267],[.131+M*.44,.946,.026,.256,.291],[.141+M*.552,1.241,.02,.132,.132],[.101+M*.786,1.477,-.069,.005,.005]],d),g("Open petal "+M,[[.051,.277,.153,.036,.042],[.104+M*.17,.521,.299,.179,.161],[.11+M*.44,.619,.448,.184,.152],[.107+M*.728,.67,.461,.105,.089],[.128+M*.938,.738,.325,.004,.004]],d)}return i}function bp(n,e,t){let i=n.fire.parent;for(let a of[...i.children])a!==n.fire&&i.remove(a);let r=e.tip,s=Vy(r,e,t);i.add(s);function o(a,c,l){let u=l*2*kl,h=a==="strike"?or(l*kl)**2:0,f=r==="stone"||r==="ice";i.scale.set(1,1,1),s.rotation.set(.031*or(2*u),.043*or(u),f?.055*or(u)+h*.094:.069*or(u)),f||s.children.forEach((m,g)=>{let x=g%2?-1:1;m.rotation.z=(g?x:0)*(.072*or(2*u+g*.63)-.106*h),m.rotation.x=.047*Il(u+g)})}return o("idle",0,0),o}var kl,Il,or,Fi,Dl,Oy,vp,qt,Qu,Ni,Mp=nt(()=>{yn();({PI:kl,cos:Il,sin:or,abs:Fi,max:Dl,min:Oy,sign:vp}=Math),qt=n=>Oy(1,Dl(0,n)),Qu=(n,e,t)=>new B(n,e,t),Ni=n=>new re(n)});function Cp(n,e,t){let i=[],r=[],s=[];function o(c,l,u,h,f){let m=i.length/3;for(let g=0;g<=u;g++)for(let x=0;x<l;x++){let[p,d]=h(g,x*2*Hy/l);if(i.push(p.x-e[0],p.y-e[1],c*p.z-e[2]),r.push(d.r,d.g,d.b),!g)continue;let M=m+g*l+x,b=m+g*l+(x+1)%l;c>0?s.push(M-l,b-l,b,b,M,M-l):s.push(M-l,M,b,b,b-l,M-l)}if(f){let g=m+(f==="end"?l*u:0);for(let x=1;x<l-1;x++)f==="end"==c>0?s.push(g,g+x,g+x+1):s.push(g,g+x+1,g+x)}}function a(c){let l=new vt;l.setAttribute("position",new je(i,3)),l.setAttribute("color",new je(r,3)),l.setIndex(s),l.computeVertexNormals();let u=new tt(l,t);u.name=c,n.add(u)}return{loft:o,finish:a}}function Pp(n,e,t){let i=e.tier;if(i===0)return Ep;let r=n.root,s=r.getObjectByName("Head"),o=new Vt({vertexColors:!0,roughness:.38,metalness:.1,side:ct}),a=Cp(s,[1.69,3.55,0],o),c=i===4,l=!c&&(e.element==="smoke"||e.element==="dark"),u=P=>new re(P),h=u(l?"#94c6de":c?"#ffba35":"#e48e47"),f=u(l?"#efffff":c?"#fff1a1":"#ffe5a7"),m=u(l?"#324868":c?"#9f4110":"#7d341b"),g=u(e.ink),x=u(e.shadow),p=u(e.glow),d=Bn(x,g,e.element==="volt"?.95:.35).multiplyScalar(.57),M=t?10:16,b=[[-.154,.192,m],[-.133,.255,m],[-.109,.263,f],[-.086,.253,h],[.096,.219,h],[.118,.222,f],[.143,.199,m],[.155,.154,m]],_=On(-.843,.279,.46).normalize(),w=On(0,0,1).cross(_).normalize(),E=_.clone().cross(w);for(let P of[-1,1])a.loft(P,M,b.length-1,(v,y)=>{let[A,C,R]=b[v],D=i===1&&(v===3||v===4)?u(e.horn).g<.1?p:d:R;return[On(1.543,4.51,.651).addScaledVector(_,A).addScaledVector(w,C*nn(y)).addScaledVector(E,C*Dr(y)),Ul(D,.81-.19*nn(y))]});function L(P,v,y){let A=Tp(v.map(([X,W,$])=>On(X,W,$))),C=Tp(v.map(([,,,X,W])=>On(X,W??X,0))),R=t?8:14,D=(v.length-1)*(t?2:4),N=On(0,0,1),U=On(0,0,0),z,F;a.loft(P,R,D,(X,W)=>{let $=X/D;if(!W){let ne=A.getTangent($);U.crossVectors(N,ne).normalize(),N.crossVectors(ne,U).normalize(),F=A.getPoint($),z=C.getPoint($)}return[F.clone().addScaledVector(U,zn(.001,z.x)*nn(W)).addScaledVector(N,zn(.001,z.y)*Dr(W)),y($,W)]},"end")}if(i>=2){let P=u(e.horn),v=Bn(x,u(e.main),.47),y=Bn(u(e.accent),p,.26),A=c?[[2.335,4.397,0,.17,.26],[2.248,4.621,0,.256,.272],...Ap[e.element].crest]:[[2.284,4.366,0,.192,.212],[2.139,4.611,0,.215,.205],[1.936,4.914,0,.185,.167],[1.634,5.087,0,.119,.088],[1.455,5.335,0,.002,.002]];L(1,A,(C,R)=>{let D=nn(R),N=c?Bn(h,f,C*.8):Bn(v,y,C*1.3);return Bn(N,c?m:P,c?Nl(D*.6+.04):C*C)})}if(c){for(let C of[-1,1])L(C,[[2.421,4.372,.058,.105,.155],[2.289,4.523,.312,.176,.147],[2.035,4.686,.521,.163,.132],...Ap[e.element].guard],(R,D)=>Bn(Bn(h,f,R),m,.58*zn(0,nn(D))));let P=On(.787,.617,0).normalize(),v=On(-P.y,P.x,0),y=u(e.element==="fire"?"#e52b24":e.element==="volt"?"#176bde":e.element==="dark"?"#10b3ee":"#9b69e0"),A=[[1,0,m],[1,.058,h],[.93,.084,f],[.76,.083,h],[.71,.071,m],[.66,.081,Ul(y,.39)],[.37,.147,y],[.006,.164,Bn(y,p,.28)]];a.loft(1,8,A.length-1,(C,R)=>{let[D,N,U]=A[C],z=D*(.88+.12*nn(4*R)),F=On(2.456,4.548,0).addScaledVector(P,N+.115*zn(0,nn(R))*D+.017).addScaledVector(v,.306*z*nn(R));return F.z+=.249*z*Dr(R),[F,C<5?U:Bn(U,f,zn(0,nn(R-.53))**6*.5)]},"end")}if(a.finish("Horn bands and crest"),i>=3)for(let P of[-1,1]){let v=r.getObjectByName(P>0?"Front R upper":"Front L upper"),y=Cp(v,[0,0,0],o),A=Bn(h,m,.27),C=[[.002,1,A],[.14,1,h],[.24,1,f],[.29,1,A],[.32,.978,d],[.52,.982,Bn(d,x,e.element==="volt"?.034:.16)],[.73,1,d],[.765,.99,g],[.787,1.025,m],[.82,1.034,f],[.91,1.04,h],[.936,1.035,f],[.978,.99,m],[1,.83,m]];if(y.loft(P,t?16:28,C.length-1,(R,D)=>{let[N,U,z]=C[R],F=nn(D),X=Dr(D),W=1.46+.692*wp(zn(0,1-Sp(F)),1.3)*zn(0,X)-.82*zn(0,-X),$=N*W,ne=.602*F*Dr($)*U,_e=.561*nn($)*U,ye=.533*X*Dr($)*U;return[On(ne-.038-.061*zn(0,-nn($)),_e+.033+ne*.075,ye+.044-.051*nn($)),Ul(z,.9+.15*nn($)+.1*F)]},"start"),c){let R=[[0,.72,d],[.18,.97,d],[.31,1,m],[.4,1.015,h],[.7,1.02,h],[.82,1.023,f],[.91,1,m],[1,.79,d]];y.loft(P,t?20:32,R.length-1,(D,N)=>{let[U,z,F]=R[D],X=nn(N),W=Dr(N),$=wp(zn(0,1-Sp(X)),1.26)*zn(W,0),ne=.114+.062*X-(.279+.442*$)*U,_e=Nl((-ne-.07)*2),ye=Nl(1.26+Rp(0,W)*.58),ve=z*ye,q=(.549-.074*_e*_e)*X*ve-(P>0?.276:.059)*_e,j=(.497-.106*_e*_e)*W*ve+.027+.094*_e;return[On(q,ne,j),Ul(F,.75+.21*W+.13*X)]})}y.finish("Shoulder scale "+(P>0?"R":"L"))}return Ep}var Dr,nn,Hy,Sp,zn,Rp,wp,Nl,Bn,Ul,On,Tp,Ap,Ep,Lp=nt(()=>{yn();({sin:Dr,cos:nn,PI:Hy,abs:Sp,max:zn,min:Rp,pow:wp}=Math),Nl=n=>Rp(1,zn(0,n)),Bn=(n,e,t)=>n.clone().lerp(e,Nl(t)),Ul=(n,e)=>n.clone().multiplyScalar(e),On=(n,e,t)=>new B(n,e,t),Tp=n=>new kt(n,!1,"catmullrom",.45),Ap={fire:{crest:[[2.038,4.977,0,.253,.187],[1.745,5.286,0,.148,.099],[1.663,5.644,0,.002]],guard:[[1.689,4.925,.729,.152,.094],[1.379,5.107,.869,.085,.056],[1.153,5.361,.96,.002]]},smoke:{crest:[[2.017,4.954,0,.248,.179],[1.918,5.305,0,.156,.107],[2.057,5.628,0,.002]],guard:[[1.661,4.866,.647,.155,.106],[1.366,5.096,.68,.094,.062],[1.29,5.387,.675,.002]]},dark:{crest:[[1.977,4.935,0,.203,.189],[1.814,5.176,0,.138,.109],[1.875,5.439,0,.002]],guard:[[1.739,4.924,.81,.173,.117],[1.607,5.254,.922,.102,.075],[1.66,5.594,.812,.002]]},volt:{crest:[[2.026,4.923,0,.219,.182],[1.69,5.193,0,.138,.101],[1.207,5.605,0,.002]],guard:[[1.667,4.96,.667,.138,.087],[1.303,5.111,.787,.081,.059],[.796,5.271,.931,.002]]}},Ep=(n,e,t)=>{}});function Ip(n,e=!1){let t=lp(n),i=sp(e);i.root.name=t.name,hp(i,t,e),pp(i,t,e);let r=(["water","leaf","petal","ice","stone"].includes(t.tip)?bp:_p)(i,t,e),s=Pp(i,t,e),o=(a,c,l)=>{i.pose(a,c,l),r(a,c,l),s(a,c,l)};return o("idle",0,0),{...i,look:t,pose:o}}var Dp=nt(()=>{op();cp();fp();mp();yp();Mp();Lp()});var kp,Up,d3,p3,Np=nt(()=>{kp={idle:3,walk:1.1,flight:1.35,strike:1.42},Up=Math.atan2(5,11),d3=Math.cos(Up),p3=Math.sin(Up)});var Fp,Bp=nt(()=>{Fp={width:216,height:176,floor:161,size:192,ids:["ember","brook","fern","voltclaw","ashdrift","cinderwing","duskfire","nightveil","wraith","nightbolt","umbra"],anchors:{idle:[[68.0592,-87.7285],[68.5007,-88.4835],[68.8177,-89.0375],[68.9325,-89.2405],[68.8177,-89.0375],[68.5007,-88.4835],[68.0592,-87.7285],[67.6084,-86.9755],[67.2725,-86.4256],[67.1484,-86.2246],[67.2725,-86.4256],[67.6084,-86.9755]],strike:[[68.0592,-87.7285],[68.5427,-90.0334],[68.7641,-93.5826],[68.7925,-94.2307],[69.4876,-90.181],[70.2953,-84.667],[70.9146,-81.938],[71.0442,-80.7444],[70.5969,-81.0154],[69.6797,-82.6183],[68.5794,-84.869],[67.8798,-86.813]]}}});function Op(n){let e=new Pn(1,1,{count:2,samples:2,resolveDepthBuffer:!1}),[t,i]=e.textures;i.generateMipmaps=!0,i.minFilter=ai;let r={base:{value:t},mask:{value:i},stepUV:{value:new rt},lod:{value:0}},s=new Qt({uniforms:r,depthTest:!1,depthWrite:!1,blending:Qn,vertexShader:`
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
    `}),o=new tt(new br(2,2),s);return o.frustumCulled=!1,{render(a,c,l,u,h){e.setSize(l,u),n.setRenderTarget(e),n.render(a,c),n.setRenderTarget(null);let f=2.15*h;r.stepUV.value.set(f/l,f/u),r.lod.value=Math.max(0,Math.log2(3.7*f)),n.render(o,c)},dispose(){o.geometry.dispose(),s.dispose(),e.dispose()}}}function zp(n,e){let t=new Map,i=document.createElement("canvas"),r=i.getContext("2d");function s(a,c,l,u,h,f){let m=Math.min(6,Math.max(1.5,Math.round(4.3/f)*.5)),g=[c,l,u,h,m].join("/"),x=t.get(g);if(x)return t.delete(g),t.set(g,x),x;let p=Math.ceil(m*3.5),d=document.createElement("canvas");d.width=n+2*p,d.height=e+2*p,i.width!==d.width&&(i.width=d.width,i.height=d.height),r.globalCompositeOperation="source-over",r.clearRect(0,0,i.width,i.height);for(let _=0;_<16;_++){let w=_*Math.PI/8;r.drawImage(a,l*n,u*e,n,e,p+m*Math.cos(w),p+m*Math.sin(w),n,e)}r.globalCompositeOperation="source-in",r.fillStyle=h,r.fillRect(0,0,i.width,i.height);let M=d.getContext("2d");M.shadowColor=h,M.shadowBlur=m*2.5,M.drawImage(i,0,0);let b={image:d,pad:p};if(t.size>=64){let _=t.keys().next().value;t.get(_).image.width=0,t.delete(_)}return t.set(g,b),b}function o(){for(let{image:a}of t.values())a.width=0;t.clear(),i.width=0}return{get:s,clear:o}}var Vp=nt(()=>{yn()});function Wy(n){return new Qt({side:ct,vertexColors:!0,uniforms:{joints:{value:new Float32Array(Ju*16)},facing:{value:1},rim:{value:new yt}},vertexShader:`
      uniform mat4 joints[${Ju}];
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
    `})}function Xy(n){let e=Ip(n,!0),t=[],i=0,r=0;if(e.root.traverseVisible(m=>{if(!(m instanceof tt))return;t.push(m);let g=m.geometry,x=g.attributes.position.count;i+=x,r+=g.index?.count??x}),t.length>Ju)throw Error("Too many animated parts in "+n);let s=new vt,o=new Dt(new Float32Array(3*i),3),a=new Dt(new Float32Array(3*i),3),c=new Dt(new Float32Array(3*i),3),l=new Dt(new Uint8Array(2*i),2),u=new(i>=65536?Uint32Array:Uint16Array)(r),h=0,f=0;return t.forEach((m,g)=>{let x=m.geometry,p=x.attributes,d=p.position.count;o.array.set(p.position.array,h*3),a.array.set(p.normal.array,h*3),c.array.set(p.color.array,h*3);let M=m.material,b=M.isMeshStandardMaterial?M.roughness<.45?19:3:0;for(let _=0;_<d;_++)l.setXY(h+_,g,b);for(let _=0;_<(x.index?.count??d);_++)u[f++]=h+(x.index?x.index.getX(_):_);h+=d}),s.setAttribute("position",o),s.setAttribute("normal",a),s.setAttribute("color",c),s.setAttribute("pivot",l),s.setIndex(new Dt(u,1)),{geo:s,pose(m,g,x){e.pose(m.pose,kp[m.pose]*m.p,m.p),e.root.updateMatrixWorld(!0);for(let p=0;p<t.length;p++)t[p].matrixWorld.toArray(g,p*16);return x.setFromMatrixPosition(e.mouth.matrixWorld)}}}function Gp(n,e=!1){let t={alpha:!0,antialias:e,depth:e,powerPreference:"low-power",preserveDrawingBuffer:!0},i=n.getContext("webgl2",t);if(!i)throw Error("WebGL2 unavailable");let r=new wl({canvas:n,context:i,...t}),s=new hs(0,1,1,0,.1,3e4);s.position.z=16e3;let o=new so,a=e?null:Op(r),c=new Map,l=[],u=new B,h=new wt,f=new wt().makeRotationX(7*Hp);function m(x,p,d,M){let b=Math.round(x*d),_=Math.round(p*d);(n.width!==b||n.height!==_)&&r.setSize(b,_,!1),s.top=p,s.right=x,s.updateProjectionMatrix();for(let E=M.length;E<l.length;E++)l[E].visible=!1;let w=M.map((E,L)=>{let{id:P,dir:v,tilt:y=0,yaw:A=0,x:C,y:R}=E;c.has(P)||c.set(P,Xy(P));let D=c.get(P),N=l[L];N||(N=new tt(D.geo,Wy(e)),N.frustumCulled=!1,N.matrixAutoUpdate=!1,o.add(N),l.push(N)),N.visible=!0,N.geometry=D.geo;let U=N.material.uniforms;if(U.facing.value=v,E.highlight){let X=parseInt(E.highlight.slice(1),16);U.rim.value.set((X>>16)/255,(X>>8&255)/255,(X&255)/255,1)}else U.rim.value.set(0,0,0,0);let z=D.pose(E,U.joints.value,u),F=E.w/Gy;return N.matrix.makeRotationZ(-y).multiply(h.makeScale(v*F,F,F)).multiply(f).multiply(h.makeRotationY(-(30+A)*Hp)).setPosition(C,p-R,L*1024),N.matrixWorldNeedsUpdate=!0,z.applyMatrix4(N.matrix),{x:z.x,y:p-z.y}});return a?a.render(o,s,b,_,d):r.render(o,s),w}function g(){a?.dispose();for(let x of l)x.material.dispose();for(let x of c.values())x.geo.dispose();l.length=0,c.clear(),o.clear(),r.dispose()}return{render:m,dispose:g}}async function Wp(n){let e=n.getContext("2d");if(!e)throw Error("Expected a fresh canvas for sprites");let{width:t,height:i,floor:r,size:s,ids:o,anchors:a}=Fp;async function c(g){let x=new Image;if(x.src="crew-"+g+".webp",await x.decode(),x.width!==t*a[g].length||x.height!==i*o.length)throw Error("Mismatched sprite cells in "+g);return x}let[l,u]=await Promise.all([c("idle"),c("strike")]),h={idle:l,strike:u},f=zp(t,i);function m(g,x,p,d){return(n.width!==Math.round(g*p)||n.height!==Math.round(x*p))&&(n.width=Math.round(g*p),n.height=Math.round(x*p)),e.resetTransform(),e.clearRect(0,0,n.width,n.height),d.map(({id:b,pose:_,p:w,w:E,tilt:L=0,dir:P,x:v,y,highlight:A})=>{let C=o.indexOf(b),R=a[_];if(C===-1)throw Error("Unbaked fighter "+b);let D=Math.round(w*R.length)%R.length,[N,U]=R[D],z=E/s,F=z*Math.cos(L),X=z*Math.sin(L);function W(){e.setTransform(F*P*p,X*P*p,-X*p,F*p,v*p,y*p)}if(A){let{image:$,pad:ne}=f.get(h[_],_,D,C,A,z);W(),e.drawImage($,-t/2-ne,-r-ne)}return{transform:W,pose:_,col:D,row:C,mouth:{x:v+F*P*N-X*U,y:y+X*P*N+F*U}}}).map(({transform:b,pose:_,col:w,row:E,mouth:L})=>(b(),e.drawImage(h[_],w*t,E*i,t,i,-t/2,-r,t,i),L))}return{render:m,dispose(){f.clear(),l.removeAttribute("src"),u.removeAttribute("src")}}}var Hp,Gy,Ju,Xp=nt(()=>{yn();Dp();Np();Bp();Vp();Hp=Math.PI/180,Gy=6.93,Ju=32});function _i(n,e,t,i,r){let s=n.createRadialGradient(e,t,0,e,t,i);s.addColorStop(0,r+"dc"),s.addColorStop(.44,r+"78"),s.addColorStop(1,r+"00"),n.fillStyle=s,n.fillRect(e-i,t-i,i*2,i*2)}function Rt(n,e,t,i,r,s=0,o=0,a=qy){n.beginPath(),n.arc(e,t,i,o,a),s?(n.strokeStyle=r,n.lineWidth=s,n.stroke()):(n.fillStyle=r,n.fill())}function rn(n,e,t,i){n.lineWidth=i,n.strokeStyle=t,n.stroke(e)}function Qe(n,e,t,i,r,s,o,a,c=.12){if(r<.2)return;let l=$u[e]??($u[e]=new Path2D(Zy[e]));n.save(),n.translate(t,i),n.rotate(s),n.scale(r,r),a&&rn(n,l,a,c),n.fillStyle=o,n.fill(l),n.restore()}function wo(n,e,t,i,r,s){if(r<.2)return;n.save(),n.translate(t,i),n.rotate(s);let o=n.createLinearGradient(-r,-r*.24,r,r*.32);o.addColorStop(0,e[1]),o.addColorStop(.52,e[2]),o.addColorStop(1,e[3]),Qe(n,"leaf",0,0,r,0,o,e[0],.19),Qe(n,"vein",0,0,r,0,e[3]),n.restore()}function Bl(n,e,t,i,r){Rt(n,t,i,r,e[1]+"cf"),Rt(n,t,i,r*.82,e[2]),Rt(n,t-r*.23,i-r*.31,r*.34,e[4]),Rt(n,t,i,r*.78,e[3],r*.18,.24,1.4)}function Jp(n,e,t,i){_i(n,0,0,t*1.9,e[2]),Qe(n,"star",0,0,t*.88,i,e[2],e[0],.06),Qe(n,"star",0,0,t*.56,i+.78,e[3]),Qe(n,"star",0,0,t*.67,i,e[4]),_i(n,0,0,t*.81,e[4])}function Yy(n,e,t,i,r,s){for(let o=0;o<3;o++){let a=i*(1.05-.34*o),c=t*(1-.12*o),l=Lt(17*r+o*.6)*a*.38,u=n.createLinearGradient(-c,-a,0,a*.7);u.addColorStop(0,e[o+1]+"00"),u.addColorStop(.26,e[o+1]+"b8"),u.addColorStop(.71,e[o+2]),u.addColorStop(1,s?[e[2],e[1],e[0]][o]:e[o+1]),n.beginPath(),n.moveTo(-c,0),n.bezierCurveTo(-.81*c,-a-l,-.67*c,.12*a,-.52*c,-a*.43),n.quadraticCurveTo(-.49*c,-.83*a,-.58*c,-1.32*a),n.bezierCurveTo(-.39*c,-1.13*a,-.41*c,-.52*a,-.29*c,-.89*a),n.quadraticCurveTo(-.24*c,-1.12*a,-.33*c,-1.37*a),n.bezierCurveTo(-.09*c,-1.2*a,-.025*c,-.59*a,0,0),n.bezierCurveTo(-.043*c,1.43*a,-.19*c,.62*a,-.32*c,1.14*a),n.quadraticCurveTo(-.3*c,.64*a,-.24*c,.54*a),n.bezierCurveTo(-.35*c,.7*a,-.41*c,.37*a,-.66*c,a*1.27+l),n.quadraticCurveTo(-.59*c,.65*a,-.54*c,.42*a),n.bezierCurveTo(-.7*c,.04*a,-.71*c,.93*a-l,-c,0),o===0&&(n.strokeStyle=e[0]+"c0",n.lineWidth=1.4,n.stroke()),n.fillStyle=u,n.fill()}s?(Qe(n,"blaze",-i*.92,0,.86*i,0,e[0]),Qe(n,"drop",-.71*i,-.12*i,i*.41,-.27,e[2])):_i(n,-1.75*i,0,i*.97,e[4])}function Qy(n,e,t,i,r){let s=Lt(19*r)*i*.27;n.beginPath(),n.moveTo(-t,0),n.bezierCurveTo(-t*.7,-i*1.5+s,-t*.72,1.2*i,-t*.43,-.13*i),n.bezierCurveTo(-t*.28,-i*1.46,-.75*i,-1.95*i,0,-.25*i),n.bezierCurveTo(-.86*i,-.87*i,-i*.95,1.17*i,-t*.36,i*.92),n.bezierCurveTo(-t*.7,1.44*i,-t*.72,-.27*i,-t,0);let o=n.createLinearGradient(0,-i,0,i);o.addColorStop(0,e[3]),o.addColorStop(.62,e[2]),o.addColorStop(1,e[1]),n.strokeStyle=e[0],n.lineWidth=2.5,n.stroke(),n.fillStyle=o,n.fill(),n.beginPath(),n.moveTo(-t*.81,-.51*i+s*.5),n.bezierCurveTo(-t*.64,.24*i,-t*.48,i*.88,-t*.31,-i*.21),n.quadraticCurveTo(-t*.47,1.44*i,-t*.81,-.51*i+s*.5),n.fillStyle=e[4],n.fill();for(let a=0;a<5;a++){let c=ti*(a*.14+.19);Rt(n,-i*(1.11-bn(c)),-i*(.25+Lt(c)),i*(.22+.05*Lt(a*1.5+r*22)),e[4])}Bl(n,e,-.61*i,-1.82*i,.21*i),Bl(n,e,-1.54*i,-.12*i,.27*i)}function Jy(n,e,t,i,r){for(let s of[-1,1]){let o=new Path2D;o.moveTo(-t,0),o.bezierCurveTo(-t*.68,i*2*s,-t*.42,-i*2*s,0,0),rn(n,o,e[0],kr(3,i*.46)),rn(n,o,e[s>0?2:3],kr(1.5,i*.28)),wo(n,e,-t*.69,s*i*.66,i*.76,s*(.81+.22*bn(r*17))),wo(n,e,-t*.3,-s*i*.79,i*.8,s*(-.76+.25*Lt(r*20)))}wo(n,e,-i*.5,0,i*.91,r*3)}function th(n,e,t,i,r,s){let o=new Path2D,a=new Path2D;o.moveTo(-t,0);for(let c=1;c<8;c++){let l=-t*(1-c*.125+.05*Lt(2.43*c+r*5)),u=c%2===0?-1:1,h=u*i*(.53+.34*bn(c*2.06+13*r));o.lineTo(l,h),(c===2||c===5)&&(a.moveTo(l,h),a.lineTo(l-i*.14,h*2),a.lineTo(l+i*.52,h*1.76),a.lineTo(l+i*.96,h+u*i*1.33))}o.lineTo(0,0);for(let[c,l]of[[a,.46],[o,1]])rn(n,c,e[2]+"35",i*l*1.46),rn(n,c,e[2]+"55",i*l*1.09),rn(n,c,e[0],kr(1,i*l*.69)),rn(n,c,e[2],i*l*.47),rn(n,c,s?e[0]:e[3],i*l*.28),rn(n,c,s?e[3]:e[4],i*l*(s?.085:.17));if(s&&t>i*5)for(let c of[-1,1])Qe(n,"shard",-1.98*i,c*i*.89,i*1.43,-c*.52,e[1],e[0],.11),Qe(n,"shard",-1.95*i,c*i*.84,i,-c*.52,e[3]);_i(n,-.48*i,0,i,e[3]),Qe(n,"star",0,0,i*.83,-.58,e[4])}function $y(n,e,t,i,r,s){for(let o of[-1,1]){let a=new Path2D,c=i*o,l=.9*Lt(r*13)*i;a.moveTo(-t,0),a.bezierCurveTo(-t*.61,3.46*c,-t*.29,-2.74*c+l,0,0),a.bezierCurveTo(-t*.24,-c*.81+l,-t*.6,c*1.21,-t,0),rn(n,a,e[0]+"b0",1.6);let u=n.createLinearGradient(-t,0,0,0);u.addColorStop(0,e[1]+"44"),u.addColorStop(.36,e[2]),u.addColorStop(.63,e[o>0?2:1]),u.addColorStop(1,e[3]),n.fillStyle=u,n.fill(a)}if(_i(n,-t*.48,0,i,e[2]),s){for(let o=0;o<3;o++){let a=o*2.094+r*9;Qe(n,"blaze",-i*(1.2+.7*bn(a)),i*.72*Lt(a),i*.68,a,e[2],e[1],.28)}Qe(n,"crescent",-.35*i,0,i*1.27,0,e[3],e[0],.13),_i(n,-i*.06,-.27*i,i,e[4])}else Qe(n,"blaze",-.64*i,0,i*1.14,0,e[2],e[0],.18),Qe(n,"blaze",-.47*i,0,i*.8,.1,e[4])}function $p(n,e,t,i,r){let s=Lt(16*r)*i*.35,o=new Path2D;o.moveTo(-t,0),o.bezierCurveTo(-.75*t,-i*.87+s,-.8*t,i*.48,-.56*t,-i*.26+s),o.quadraticCurveTo(-.5*t,-1.22*i+s,-.39*t,-i*.84),o.bezierCurveTo(-.32*t,-1.48*i,-.25*t,-1.45*i,-1.55*i,-1.16*i),o.bezierCurveTo(-i*.32,-1.38*i,i*.2,-.68*i,0,0),o.bezierCurveTo(-.32*i,1.25*i,-.23*t,1.21*i,-.28*t,i*.71),o.bezierCurveTo(-.4*t,i*.93,-.37*t,i*.04-s,-.51*t,i*.4-s),o.bezierCurveTo(-.72*t,i*1.23-s,-.76*t,-i*.23,-t,0);let a=n.createLinearGradient(-i,-1.28*i,-i,i);a.addColorStop(0,e[3]),a.addColorStop(.57,e[2]),a.addColorStop(1,e[1]),rn(n,o,e[0]+"bc",1.8),n.fillStyle=a,n.fill(o);for(let c of[1,-1]){let l=c>0?-i*1.2:-t*.52,u=c>0?-.15*i:-.08*i+s,h=i*(c>0?1:.67);_i(n,l,u,h*1.24,e[3]);let f=new Path2D;f.moveTo(l-h,u-.63*h),f.bezierCurveTo(l-.37*h,u-.78*h,l+.75*h,u-h*.72,l+.59*h,u+.05*h),f.bezierCurveTo(l+.52*h,u+h*.59,l-.26*h,u+.7*h,l-.28*h,u+.15*h),rn(n,f,e[4],kr(.3,h*.134))}}function Ky(n,e,t,i,r){for(let s of[-1,1,0]){n.save();let o=Lt(ti*ih(r)),a=i*(s?.49:.75),c=-a-Math.abs(s)*t*.21,l=s*i*1.64*o;n.translate(c,l);let u=kr(0,t+c),h=l*1.25,f=new Path2D;f.moveTo(-u,-l),f.bezierCurveTo(-u*.63,h-l,-u*.22,a*1.15,0,a*.83),f.lineTo(0,-a*.77),f.bezierCurveTo(-u*.22,-a,-u*.63,h-l,-u,-l);let m=n.createLinearGradient(-u,0,0,0);m.addColorStop(0,e[0]+"00"),m.addColorStop(.52,e[1]+"b8"),m.addColorStop(.89,e[2]),m.addColorStop(1,e[4]),n.fillStyle=m,n.fill(f),n.rotate(r*7+s*.8),_i(n,0,0,a*1.82,e[3]),Rt(n,0,0,a*.73,e[0]),Rt(n,0,0,a*.69,e[2]),Qe(n,"shard",0,0,a*.94,0,e[0],e[3],.18),Qe(n,"shard",0,0,a*.8,.82,e[0],e[2],.19),Qe(n,"star",-.28*a,.24*a,a*.59,.22,e[4]),n.restore()}}function nh(n,e,t,i,r,s,o){if(r<.5)return;n.save(),n.translate(t,i),_i(n,0,0,r*2.23,e[2]);let a=n.createRadialGradient(-r*.21,-r*.18,0,0,0,r);a.addColorStop(0,"#0f0928"),a.addColorStop(.71,e[0]),a.addColorStop(.92,e[1]),a.addColorStop(1,e[2]),Rt(n,0,0,r,a),Rt(n,0,0,r,e[0],r*.22),Rt(n,0,0,r,e[3],r*.11),Rt(n,0,0,.98*r,e[4],.066*r,-1.83,-.43);let c=s*5;for(let l of[1,-1]){let u=c+(l<0?ti:0);Rt(n,0,0,r*1.24,e[1],.13*r,u,u+2.1),Rt(n,0,0,r*1.24,e[3],.07*r,u,u+1.82),Qe(n,"star",1.24*r*bn(u),1.24*r*Lt(u),r*.41,.19,e[4])}o&&(Qe(n,"crown",0,0,r,0,e[3],e[0],.12),Qe(n,"shard",0,-1.21*r,.21*r,1.57,e[2])),n.restore()}function Kp(n){let e=ih(n);return e*(.64+.36*e)}function jy(n,e,t,i,r){let{id:s,p:o,move:a}=e,c=ih(o),l=i*Kp(o),u=Es(l,11*r)*(1-xi((o-Bi)/.088));if(u<.5)return;r=Es(r,u*.28);let h=a==="attack"||a==="mark";if(n.save(),n.globalAlpha*=1-xi((o-Bi)/.095),n.translate(l,0),_i(n,-r,0,r*2.16,t[2]),h){let f=new Path2D;f.moveTo(-u,0),f.quadraticCurveTo(-u*.4,-r*1.22,0,0),f.quadraticCurveTo(-u*.36,r*1.22,-u,0);let m=n.createLinearGradient(-u,0,0,0);m.addColorStop(0,t[2]+"00"),m.addColorStop(.55,t[1]),m.addColorStop(1,t[3]),n.fillStyle=m,n.fill(f),Qe(n,a==="mark"?"star":"shard",-.72*r,0,.94*r,a==="mark"?o*5:0,t[4],t[0],.13)}else s==="ember"||s==="duskfire"?Yy(n,t,u,r,o,s==="duskfire"):s==="brook"?Qy(n,t,u,r,o):s==="fern"?Jy(n,t,u,r,o):s==="voltclaw"||s==="nightbolt"?th(n,t,u,r,o,s==="nightbolt"):s==="ashdrift"?$p(n,t,u,r,o):s==="cinderwing"?Ky(n,t,u,r,o):($y(n,t,u,r,o,s==="wraith"),s==="umbra"&&(n.save(),n.translate(-r,0),n.rotate(-ju(e.target.y-e.source.y,e.target.x-e.source.x)),nh(n,t,0,0,r,o,a==="ultimate"),n.restore()));if(!h)for(let f=0;f<12;f++){let m=(Fl(f)-c*1.23+2)%1,g=Lt(m*ti),x=-u*m,p=(f%2?-1:1)*r*(.97+Fl(f+3)*1.18)*g;s==="brook"?Bl(n,t,x,p,g*r*.21):s==="fern"?wo(n,t,x,p,g*r*.33,f+c*5):f%3?Rt(n,x,p,g*r*.11,t[f%2+3]):Qe(n,"star",x,p,g*r*.33,f+c,t[4],t[1],.1)}n.restore()}function Ku(n,e,t,i,r,s){Rt(n,t,i,r,e[0],2.9),Rt(n,t,i,r,e[3],1.55);for(let o=0;o<4;o++){let a=s+o*ti*.5;Rt(n,t,i,r*.78,e[4],1.6,a+.16,a+1.41),Qe(n,"shard",t+bn(a)*r,i+Lt(a)*r,r*.39,a,e[3],e[0],.19)}}function ev(n,e,t,i,r){let s=xi((e.p-.37)/.2);if(!s)return;let o=1-Kp(e.p),a=e.target.x+(e.source.x-e.target.x)*o,c=e.target.y+(e.source.y-e.target.y)*o,l=i.x-a,u=i.y-c,h=Qp(l,u)*s;if(n.save(),n.translate(a+l*s,c+u*s),n.rotate(ju(u,l)),n.globalAlpha*=1-xi((e.p-Bi)/.12),e.id==="voltclaw"||e.id==="nightbolt")th(n,t,h,r*.87*s,e.p,e.id==="nightbolt");else{let f=new Path2D;f.moveTo(-h,0),f.quadraticCurveTo(-h*.38,-r*1.42*s,0,0),rn(n,f,t[2]+"55",r*.87*s),rn(n,f,t[0],r*.37*s),rn(n,f,t[2],r*.22*s),e.id==="umbra"?nh(n,t,0,0,r*.93*s,e.p,!1):e.id==="ashdrift"?$p(n,t,Es(h,r*5),Es(r*s,h*.22),e.p):Qe(n,"star",0,0,r*.81*s,.2,t[3],t[1],.21)}n.restore()}function Zp(n,e,t,i,r){let s=r*1.22;if(e==="umbra")nh(n,t,0,0,i*.88*(1-xi((r-.35)/.55)),.57+r*.43,!0);else if(e==="ember"){for(let o of[-1,1]){n.save(),n.scale(o,1);for(let a=0;a<3;a++){let c=.23+r*.86-a*.29;Qe(n,"feather",0,0,i*(1.24-a*.19),c,t[a+1],t[0],.044)}n.restore()}Qe(n,"blaze",0,0,i*.76,-1.38,t[3])}else if(e==="brook"||e==="ashdrift")for(let o=0;o<4;o++){let a=o*ti*.5+s;Qe(n,"crescent",i*.63*bn(a),i*.63*Lt(a),i*.83,a+.62,t[2],t[0],.075),Qe(n,"crescent",i*.68*bn(a),i*.68*Lt(a),i*.57,a+.62,t[3])}else if(e==="wraith"||e==="nightveil")for(let o of[1,-1]){let a=(o===1?0:ti)+s;Qe(n,"crescent",bn(a)*i*.51,Lt(a)*i*.51,i,a,t[2],t[0],.08),e==="nightveil"?Qe(n,"blaze",o*.75*i,-.6*i,i*.76,-1.6,t[3],t[1],.11):Qe(n,"star",-.76*i*Lt(a),.76*i*bn(a),i*.32,0,t[3],t[1],.16)}else for(let o=0;o<6;o++){let a=o*ti/3+s;e==="fern"?Qe(n,"thorn",i*.3*bn(a),i*.3*Lt(a),i*.83,a,t[2],t[0],.071):e==="duskfire"||e==="cinderwing"?Qe(n,"blaze",i*.54*bn(a),i*.54*Lt(a),i*.73,a,t[1],t[2],.19):(n.save(),n.rotate(a),n.translate(1.17*i,0),th(n,t,i*.7,i*.14,r*.55,e==="nightbolt"),n.restore())}}function Yp(n,e,t,i,r,s=!1){let{move:o,id:a,p:c,reduced:l}=e,u=o==="ultimate"&&!s,h=eh((c-Bi)/(1-Bi)),f=1-(1-h)**3;if(n.save(),n.translate(i.x,i.y),n.globalAlpha*=1-xi((h-.31)/.69),e.dodged&&!s){if(!l)for(let p of[-1,1])Qe(n,"crescent",p*r*(.64+f),0,r*.9,p<0?ti:0,t[3],t[1]);n.restore();return}if(l){o==="mark"?Ku(n,t,0,0,r*.65,0):u?(Zp(n,a,t,r*.48,.14),Qe(n,"star",0,0,r*.18,0,t[4])):o==="attack"?Qe(n,"slash",0,0,r*.81,-.21,t[3],t[0],.18):Qe(n,"star",0,0,r*.37,.24,t[3],t[0],.14),n.restore();return}let m=r*(.47+.7*f);if(u&&Zp(n,a,t,m,h),o==="mark")Ku(n,t,0,0,r*(.69+f*.42),h*.78);else if(o==="attack")for(let p=-1;p<=1;p++){let d=(h-.3)*r*.45+p*r*.45;Qe(n,"slash",d,-p*r*.27,r*1.06,-.07,t[4],t[0],.15)}else if(u&&a==="umbra")Rt(n,0,0,m*1.48,t[3],1.7*(1-h));else for(let p of[.05,ti+.05])Rt(n,0,0,m*1.31,t[0]+"88",2.45*(1-h),p+h,p+h+1.93),Rt(n,0,0,m*1.31,t[3],1.65*(1-h),p+h,p+h+1.93);for(let p=0;p<(s?4:u?14:8);p++){let d=p*2.39996,M=r*(.38+f*(1.27+Fl(p*4)*.91)),b=r*(1-.87*h)*(.09+.089*Fl(p)),_=bn(d)*M,w=Lt(d)*M+h*h*r*.61;p%3===1?Qe(n,"star",_,w,b,d+h,t[4],t[1],.15):a==="fern"?wo(n,t,_,w,b*1.12,d+h*3):a==="brook"?Bl(n,t,_,w,b*.66):a==="ashdrift"?Rt(n,_,w,b*.81,t[2],b*.32):Qe(n,"shard",_,w,b*1.46,d,t[3],t[1],.17)}let g=r*(1-xi(h*2.41)),x=u&&a==="umbra"?.36:o==="mark"||o==="attack"?.46:.77;g>.5&&Jp(n,t,g*x,-.31),n.restore()}function jp(n,e){let{id:t,p:i,source:r,target:s,size:o,move:a,reduced:c,others:l}=e;if(!(i>0&&i<1&&o>0))return;let u=s.x-r.x,h=s.y-r.y,f=qp[t]||qp.ember,m=a==="ultimate",g=kr(11,Es(o*.104,21))*(m?1.32:a==="skill"?1:a==="mark"?.8:.67);if(n.save(),n.lineJoin=n.lineCap="round",!c){if(i<.31){let x=xi(i/.13)*(1-xi((i-.14)/.17));n.save(),n.translate(r.x,r.y),n.globalAlpha*=x,m&&Ku(n,f,0,0,g*1.02,i*4),Jp(n,f,g*.68*x,.25),n.restore()}if(i>.37&&i<Bi+.12)for(let x of l)ev(n,e,f,x,g*.68);i>.12&&i<Bi+.095&&(n.save(),n.translate(r.x,r.y),n.rotate(ju(h,u)),e.dodged&&(n.globalAlpha*=1-xi((i-.34)/.23)),jy(n,e,f,Qp(u,h),g),n.restore())}if(i>=Bi){Yp(n,e,f,s,g*1.47);for(let x of l)Yp(n,e,f,x,g*.94,!0)}n.restore()}var ti,Lt,bn,Es,kr,Qp,ju,qy,Bi,eh,xi,Fl,qp,Zy,$u,ih,em=nt(()=>{({PI:ti,sin:Lt,cos:bn,min:Es,max:kr,hypot:Qp,atan2:ju}=Math),qy=ti*2,Bi=.57,eh=n=>Es(1,kr(0,n)),xi=n=>(n=eh(n),n*n*(3-2*n)),Fl=n=>(n+1)*.61803399%1,qp={ember:["#922340","#eb3419","#ff8c11","#ffe052","#fffbe1"],brook:["#153d9b","#067be3","#06d2f5","#83fff5","#f5fffe"],fern:["#114b45","#008143","#6dcd18","#cfff52","#ffffc8"],voltclaw:["#4c2868","#ce640f","#ffbc08","#ffef51","#fffdea"],ashdrift:["#463a60","#7a7092","#bbb0ce","#ffdac3","#fff4e7"],cinderwing:["#432546","#9b2536","#ff551f","#ffac3f","#ffefab"],duskfire:["#391433","#670849","#f42341","#ff773a","#ffdb89"],nightveil:["#162450","#2858aa","#2dcafa","#8fffff","#efffff"],wraith:["#221746","#6535b6","#bb92fa","#71fff0","#ebffff"],nightbolt:["#1e163e","#5330b1","#b559fc","#ffe353","#ffffca"],umbra:["#170b37","#571370","#c933a9","#ffd366","#fff7bf"]};Zy={star:"M-1 0Q-.12 -.07 0 -1.45Q.11 -.12 1 0Q.12 .07 0 1.45Q-.11 .12 -1 0",drop:"M-1 0Q.7 -1.05 .95 0Q.69 1.05 -1 0",leaf:"M-1 0Q-.38 -1.1 1 0Q-.35 1.1 -1 0",vein:"M-1 0Q-.39 -.92 1 0Q.03 -.18 -1 0",slash:"M-1 -.85Q.32 -.15 .83 1Q.16 .21 -1 -.85",shard:"M-1 0L.28 -.34 1 0 .25 .32Z",blaze:"M.5 -.7Q-.32 -.94 -1 -.12Q-.75 -.22 -.52 -.14Q-.85 0 -.93 .36Q-.38 .12 0 .37Q.4 .62 1 .25Q.54 .35 .39 -.01Q.62 -.03 .82 -.32Q.56 -.18 .22 -.38Q.16 -.51 .5 -.7",crescent:"M-.18 -1C.92 -.72 .92 .72 -.18 1C.23 .68 .23 -.68 -.18 -1",crown:"M-.55 -.76L-.75 -1.38L-.27 -1.1L0 -1.73L.27 -1.1L.75 -1.38L.55 -.76Q0 -.97 -.55 -.76Z",feather:"M0 0C.44 -.22 .80 -.8 1 -.99Q.95 -.41 .60 -.19Q.75 -.24 .82 -.24Q.54 .18 0 0Z",thorn:"M0 0Q.8 -.26 .98 -.84Q.91 .28 0 0"},$u={};ih=n=>eh((n-.12)/(Bi-.12))});function rh(n){return document.getElementById(n)}async function tm(n,e){let t=rh("floor"),i=rh("magic"),r=document.getElementById("scene"),s=t.getContext("2d"),o=i.getContext("2d"),a=new Image;a.src="../combat/ring.webp",await a.decode();let c=document.createElement("canvas");c.width=a.naturalWidth,c.height=a.naturalHeight;let l=c.getContext("2d");"filter"in l&&(l.filter="saturate(72%) brightness(.94)"),l.drawImage(a,0,0),l.globalCompositeOperation="source-atop",l.fillStyle="#223a721a",l.fillRect(0,0,c.width,c.height);let u,h=0,f=0,m=1,g="",x=0;function p(){h=r.clientWidth,f=r.clientHeight,m=sh(devicePixelRatio||1,2,Math.sqrt(15e5/(h*f)));for(let b of[t,i])b.width=Math.round(h*m),b.height=Math.round(f*m),b.getContext("2d").setTransform(m,0,0,m,0,0);g=""}async function d(b){let _=++x,w=document.createElement("canvas");w.id="actors",w.setAttribute("aria-hidden","true");let E;if(b)E=await Wp(w);else{try{E=Gp(w)}catch{return d(!0)}w.addEventListener("webglcontextlost",L=>{L.preventDefault(),_===x&&d(!0)})}if(_!==x){E.dispose();return}u?.dispose(),u=E,rh("actors").replaceWith(w),document.body.dataset.mode=b?"sprites":"live",g="",e()}p(),await d(n);function M({slots:b,state:_,active:w,target:E,clock:L,low:P,cast:v,highlights:y}){let A=P?0:L,C=v?.beat,R=v?.p??0,D=C?.actor,N=C?.side,U=C?.move==="ultimate",z=P?0:Ol(R,.56,.625,.88),X=1+(P?0:Ol(R,.03,.42,.87))*(U?.093:.023)+z*(U?.065:.019);if(C&&!P){let J=b[N][D],pe=b[1-N][C.target],$e=Ao((R-.23)/.36),k=(U?4.5:1.6)*z,Ve=(h/2-J.x-(pe.x-J.x)*$e)*(X-1)+tv(81*R)*k,De=(f/2-J.y-(pe.y-J.y)*$e+pe.w*.37)*(X-1)+nv(90*R)*k;r.style.transform="translate("+Ve+"px,"+De+"px) scale("+X+")"}else r.style.transform="";let W=[w,E,y?.flat().join(","),...b.flat().map(J=>J.x+","+J.y+","+J.w),..._.teams.flat().map(J=>J.hp)].join("/"),$=!!C||W!==g;g=C?"":W,$&&s.clearRect(0,0,h,f);let ne=[];for(let J=0;J<2;J++)for(let pe=0;pe<3;pe++){let $e=_.teams[J][pe];if(!$e.hp)continue;let k=b[J][pe],Ve=!!C&&J===N&&pe===D,De=C&&J!==N&&pe===C.target,Le=C?.events.some(Me=>Me.side===J&&Me.index===pe&&Me.delta<0),He=C&&!C.after.teams[J][pe].hp?Ao((R-.7)/.29):0,de=b[1-J][Ve?C.target:J===0?E:w],ke=de.x>k.x+10?1:de.x<k.x-10||J?-1:1,pt=Ve&&!P?Ol(R,.12,.42,.91):0,bt=Ve?Math.atan2(de.y-k.y,Math.abs(de.x-k.x)+1)*pt:0,I=Ve?pt*(U?.091:.128):0,S=Le?z*(De?.065:.034):0,G=!P&&De&&C.events.some(Me=>Me.side===J&&Me.index===pe&&Me.label==="Dodge")?Ol(R,.37,.57,.94):0,K=Ve?(de.x-k.x)*I:-(S+G*.1)*ke*k.w,ie=Ve?(de.y-k.y)*I:-S*k.w*.55,Q=(pt*(U?.17:.045)+He*.17+G*.12)*k.w,Pe=k.x+K,ce=k.y+ie-Q,Ee=Ve&&!P?R:(A/3+.17*pe+.32*J)%1,Re=Ve?-10*pt:22*G,oe=ke*(S*-.92+bt*.17+(P?0:He*.66)),me=He>.38?null:y?.[J]?.[pe]??null,Ne={id:$e.id,x:Pe,y:ce,w:k.w*(1-He*.99),dir:ke,pose:Ve&&!P?"strike":"idle",p:Ee,tilt:oe,yaw:Re,highlight:me};ne.push({s:J,i:pe,move:Ne,a:k,acting:Ve,dir:ke,gone:He,lift:Q})}if(ne.sort((J,pe)=>Number(J.acting)-Number(pe.acting)||J.a.y-pe.a.y),$)for(let{a:J,s:pe,i:$e,gone:k,dir:Ve,lift:De,move:Le}of ne){let be=!C&&$e===(pe?E:w)&&Le.highlight,He=J.w*.973;s.save(),s.translate(J.x,J.y),s.scale(Ve,1),s.globalAlpha=1-k,s.drawImage(c,-He*.5,-He*.268,He,He*.75),be&&(s.strokeStyle=be,s.lineWidth=To(1.4,He*.013),s.globalAlpha*=.82,s.beginPath(),s.ellipse(0,0,He*.446,He*.215,0,0,iv*2),s.stroke()),s.translate(.012*He,0),s.scale(He*.39,He*.091);let de=s.createRadialGradient(0,0,0,0,0,1);de.addColorStop(0,"#0c1945bf"),de.addColorStop(.55,"#122c606e"),de.addColorStop(1,"#09143200"),s.globalAlpha*=To(.24,1-4*De/He),s.fillStyle=de,s.fillRect(-1,-1,2,2),s.restore()}let _e;try{_e=u.render(h,f,m,ne.map(J=>J.move))}catch(J){if(document.body.dataset.mode!=="live")throw J;r.dataset.recovering||(r.dataset.recovering="yes",d(!0).finally(()=>delete r.dataset.recovering));return}if(o.clearRect(0,0,h,f),!C)return;let ye=ne.map(({a:J,move:pe})=>({x:pe.x,y:pe.y-J.w*.4})),ve=ne.findIndex(J=>J.acting),q=ne.findIndex(J=>J.s!==N&&J.i===C.target),j=ye.filter((J,pe)=>ne[pe].s!==N&&pe!==q&&C.events.some($e=>$e.side!==N&&$e.index===ne[pe].i&&$e.label!=="Burn"&&($e.delta<0||$e.label==="Haze"))),he=C.events.some(J=>J.side!==N&&J.index===C.target&&J.label==="Dodge");if(ve>=0&&q>=0&&jp(o,{id:ne[ve].move.id,move:C.move,p:R,source:_e[ve],target:he?{x:ne[q].a.x,y:ne[q].a.y-ne[q].a.w*.4}:ye[q],dodged:he,others:j,size:ne[q].a.w,reduced:P}),R<.57)return;let Ae=oh((R-.57)/.43);for(let{s:J,i:pe,a:$e}of ne){let k=C.events.filter(ke=>ke.side===J&&ke.index===pe);if(!k.length)continue;let Ve=k.reduce((ke,pt)=>ke+pt.delta,0),De=k.find(ke=>["Dodge","Ward","Haze","Veil","Burn"].includes(ke.label))?.label;if(!Ve&&!De)continue;o.save();let Le=To(15,sh(35,$e.w*.245)),be=$e.x,He=To(Le,$e.y-$e.w*(P?.72:.76+.19*Ae));o.globalAlpha=1-Ao((Ae-.77)/.23),o.textAlign="center",o.textBaseline="middle",o.lineJoin="round";let de=Ve?(Ve>0?"+":"\u2212")+Math.abs(Ve):De;o.font="900 "+Le*(Ve?1:.73)+"px system-ui,sans-serif",o.strokeStyle="#101938",o.lineWidth=4.5,o.strokeText(de,be,He),o.fillStyle=Ve>0?"#98ffbe":J===N?"#ffcc9a":"#fff1a8",o.fillText(de,be,He),o.restore()}}return{draw:M,resize:p,renderer:d}}var To,sh,tv,nv,iv,oh,Ao,Ol,nm=nt(()=>{Xp();em();({max:To,min:sh,sin:tv,cos:nv,PI:iv}=Math),oh=n=>sh(1,To(0,n)),Ao=n=>oh(n)**2*(3-2*oh(n)),Ol=(n,e,t,i)=>Ao((n-e)/(t-e))*(1-Ao((n-t)/(i-t)))});function im(){let n,e,t,i,r=-1;function s(a){try{if(!a){let l=e;if(e=void 0,l&&n){let u=n;l.gain.setTargetAtTime(0,u.currentTime,.003),setTimeout(()=>{l.disconnect(),!e&&u.state==="running"&&u.suspend&&u.suspend().catch(()=>{})},22)}return}let c=window.AudioContext||window.webkitAudioContext;if(!c)return;if(!n||n.state==="closed"){n=new c,e=void 0,i=void 0,r=-1,t=n.createBuffer(1,Math.ceil(.6*n.sampleRate),n.sampleRate);let l=t.getChannelData(0);for(let u=0;u<l.length;u++)l[u]=2*Math.random()-1}i||(i=n.createDynamicsCompressor(),i.threshold.value=-14,i.knee.value=9,i.ratio.value=7,i.attack.value=.002,i.release.value=.09,i.connect(n.destination)),e||(e=n.createGain(),e.gain.value=.66,e.connect(i)),n.state!=="running"&&n.resume().catch(()=>{})}catch{e=void 0}}function o(a,c="ember",l="attack"){if(!e||!n||n.state!=="running"||!t)return;let u=n,h=e,f=t,m=u.currentTime;function g(M,b,_,w,E,L=0,P=.006){let v=m+L,y=v+w,A=u.createGain();A.gain.setValueAtTime(0,v),A.gain.linearRampToValueAtTime(E,v+P),A.gain.exponentialRampToValueAtTime(E*.003,y),A.connect(h);let C=R=>{R.setValueAtTime(b,v),R.exponentialRampToValueAtTime(_,v+w*.7)};if(M==="air"){let R=u.createBufferSource(),D=u.createBiquadFilter();D.type="bandpass",D.Q.value=.76,C(D.frequency),R.buffer=f,R.connect(D).connect(A),R.start(v,Math.random()*.08),R.stop(y)}else{let R=u.createOscillator();R.type=M,C(R.frequency),R.connect(A),R.start(v),R.stop(y)}}function x(M,b=0,_=.105,w=.36){g("sine",M*1.008,M,w,_,b),g("sine",M*2.015,M*2,w*.49,_*.26,b)}let p=rv[c]||294,d=l==="ultimate";try{switch(a){case"tap":if(m-r<.05)return;r=m,g("sine",590,860,.078,.115);return;case"combo":x(880,.038),x(1175,.116,.092,.41);return;case"ko":g("triangle",294,73,.31,.14,.035),g("air",820,170,.32,.39,.01);return;case"victory":[294,370,440,587,880].forEach((b,_)=>x(b,.101*_,.135,.54)),g("triangle",147,147,.63,.12,.3,.06);return;case"defeat":[330,294,220,147].forEach((b,_)=>g("triangle",b,b*.99,.48,.115,.135*_,.027));return}let M=a==="hit";if(l==="attack"){M?(g("triangle",340,77,.175,.24),g("air",2350,490,.145,.55),g("sine",p*1.5,p*.92,.13,.082,.02)):g("air",800,3150,.206,.47,.018,.045);return}if(l==="mark"){M?x(p*1.5,.025,.14):g("sine",p*.7,p*1.6,.23,.115,.02,.043),g("air",M?2100:450,M?620:1750,.21,.29);return}switch(M?(g("sine",d?235:260,d?55:78,d?.34:.2,d?.34:.26),g("air",1520,310,.19,.43)):d&&(g("triangle",110,220,.36,.128,0,.135),[1,1.5,2].forEach((b,_)=>x(p*b,.058*_,.081,.29))),c){case"ember":case"duskfire":{let b=c==="duskfire";if(g("air",M?2150:430,M?240:2160,.36,.71,0,M?.01:.082),g("triangle",p,M?p*.48:p*1.75,.28,.102,.018,.028),b)g("sine",p*1.5,p*.5,.43,.14,.026,.052);else for(let _=0;_<3;_++)g("air",2450,920,.069,.35,_*.055);break}case"brook":g("air",480,2140,.32,.31,.01,.08);for(let b=0;b<3;b++)g("sine",p*(.58+b*.185),p*(1.56+b*.24),.142,.12,.05*b);break;case"fern":[1,1.5,2].forEach((b,_)=>{g("triangle",p*b*1.4,p*b,.178,.15,.055*_),g("air",690,300,.08,.52,.055*_)});break;case"voltclaw":case"nightbolt":{let b=c==="voltclaw"?3:2;for(let _=0;_<b;_++)g("triangle",p*(M?2:1.3),p*.42,.099,.13,_*.064),g("air",3650,790,.079,.38,_*.064);b===2&&g("sine",p*.5,p*.24,.36,.15);break}case"cinderwing":for(let b=0;b<3;b++)g("air",1790,310,.19,.53,b*.057),g("triangle",p*(1+b*.18),p*.28,.14,.15,b*.057);break;case"ashdrift":g("air",M?1640:480,M?410:1840,.46,.64,0,.075),g("sine",p*1.5,p*.68,.39,.073,.026,.108);break;default:{let b=c==="wraith";for(let _ of[1,1.014])g("sine",p*_,(M?.75:1.5)*p*_,.46,.084,0,.077);g("air",1150,380,.36,.37,.02,.092),b&&x(p*2,.134,.062,.38),c==="umbra"&&(g("triangle",294,M?73:440,.38,.143,0,.037),d&&M&&[4,3,2,1].forEach((_,w)=>x(_*p,w*.058,.108,.51)))}}}catch{}}return{enable:s,play:o}}var rv,rm=nt(()=>{rv={ember:294,brook:440,fern:196,voltclaw:587,ashdrift:330,cinderwing:392,duskfire:220,nightveil:247,wraith:370,nightbolt:494,umbra:147}});function sm(){let n=[],e=2;return{reset(){n.length=0,e=2},add(t){return!Number.isFinite(t)||t<=0?!1:e>0?(e--,!1):(n.push(t),n.length>16&&n.shift(),n.length>=6&&n.slice(-6).every(i=>i>=500)?!0:n.length===16&&n.filter(i=>i>=160).length>=12&&n.reduce((i,r)=>i+r,0)>=2500)}}}var om=nt(()=>{});function zl(n,e){return n.teams.map((t,i)=>t.map((r,s)=>{let o=e.events.filter(d=>d.side===i&&d.index===s),a=o.find(d=>d.delta<0&&d.factor!==void 0),c=a?-a.delta:0,l=o.reduce((d,M)=>d+Math.max(0,M.delta),0),u=i!==e.side,h=u&&e.target===s,f=o.find(d=>d.blocked)?.blocked,m=o.some(d=>d.label==="Dodge")&&u,g=o.find(d=>!d.delta&&(u?d.label==="Haze":d.label==="Ward"||d.label==="Veil"||d.label==="Cleanse"||d.label==="Dodge"))?.label,x=m?"Dodge":f?"No "+f:g||"";return{role:f&&!c&&!m?"blocked":h?"primary":u?c||x?"secondary":"none":l||x?"support":"none",status:x,loss:c,gain:l,hp:r.hp-c+l,factor:a?.factor??null}}))}function am(n,e,t){return n.teams[1].map((i,r)=>{let s=Vr(n,{actor:e,move:t,target:r});if(!s)return{plan:null,option:{role:i.hp?"blocked":"none",status:"Immune",loss:0,gain:0,hp:i.hp,factor:null}};let o=zl(n,s.beats[0]);return{plan:s,rows:o,option:{...o[1][r],role:"option"}}})}var lm=nt(()=>{fc()});var bv=Im(()=>{Or();Oh();fc();Yh();jh();nm();rm();om();lm();ac();var ze=n=>document.getElementById(n),sv=n=>ze(n),ni=n=>ze(n),hn=(n,e)=>ze(n).innerHTML=e,ut=(n,e)=>ze(n).textContent=e,Ls=(n,e)=>n.setAttribute("aria-pressed",String(e)),gh=(n,e)=>n.setAttribute("aria-label",e),xh=n=>'<span class="face" style="background-position:'+100*zi.indexOf(n)/(zi.length-1)+'% center"></span>',vi=im(),Xl=sm(),_h=!0,Cs=!1,lh=!1,dm="windfarers-arena-v1",pm=n=>{try{return localStorage.getItem(n)}catch{return null}},mm=()=>new Set(Bh(pm("windfarers-bloodline-v2")).roster.map(n=>n.species)),Hl=matchMedia("(prefers-reduced-motion:reduce)"),ch=new URLSearchParams(location.search),ov=["ember","brook","voltclaw"],Oi=[...ov],Sn=0,Is=1,Ur=!0,yi=Hl.matches,Eo=!1;try{let n=JSON.parse(pm(dm)??"{}");Oo(n.squad,n.arena),Array.isArray(n.squad)&&(Oi=[...n.squad]),Sn=n.arena??0,Is=n.speed===2?2:1,Ur=n.mute!==!1,yi=Hl.matches||n.low===!0,Eo=n.sprites===!0}catch{}var Vl=ch.get("species");Vl&&fr.includes(Vl)&&(Oi=[Vl,...Oi.filter(n=>n!==Vl)].slice(0,3));["0","1","2"].includes(ch.get("arena"))&&(Sn=Number(ch.get("arena")));var It=document.body.dataset,Ge=Oo(Oi,Sn),Be={actor:0,target:0,move:"attack"},Nr,ar,Et,uh,cm=0,hh=0,cn=0,Mn=null,Tt=null,Co=[],um=0,ql=[[],[]],Gl=[],Io=()=>!!document.querySelector("dialog[open]"),Ds=()=>It.phase==="ready"&&!Io(),Us=()=>Ge.teams[0][Be.actor];function Ns(){try{localStorage.setItem(dm,JSON.stringify({squad:Oi,arena:Sn,speed:Is,mute:Ur,low:yi,sprites:Eo}))}catch{Ro("Settings will last for this visit.")}}function Fs(n){let e=sv(n);Xl.reset(),Cs=!1,Fr(),ze("bubble").hidden=!0,e.showModal(),e.scrollTop=0,cn=0}var av='<svg viewBox="0 0 24 24"><path d="m5 5 14 14M5 19 19 5"/></svg>';document.querySelectorAll("[data-close]").forEach(n=>{n.textContent||(n.innerHTML=av),n.onclick=()=>n.closest("dialog").close()});for(let n of document.querySelectorAll("dialog"))n.addEventListener("close",()=>{cn=0,Vn()}),n.addEventListener("cancel",e=>{n.id==="result"&&e.preventDefault()});hn("symbols",Kh);function Vn(){!hh&&ar&&!Io()&&!document.hidden&&(hh=requestAnimationFrame(cv))}function Ro(n){ut("bubble",n),ze("bubble").hidden=!1,clearTimeout(um),um=window.setTimeout(()=>{ze("bubble").hidden=!0},2450)}function fh(n,e,t){n.style.left=e+"px",n.style.top=t+"px"}function gm(){Xl.reset(),Cs=!1;let n=ze("board"),e=ze("dock").getBoundingClientRect().top;Et=Zh(n.clientWidth,ze("top").getBoundingClientRect().bottom+4,e-6),n.dataset.axis=Et.tall?"tall":"wide",n.style.setProperty("--diam",Et.size+"px"),n.style.setProperty("--mid",Et.mid+"px"),n.classList.toggle("tiny",Et.size<60),fh(ze("bubble"),n.clientWidth/2,Et.tall?Et.mid+Et.size*.65:e-29),n.classList.toggle("compact",!Et.tall||Et.bottom-Et.top<Et.width*1.38);for(let[t,i]of Gl.entries())fh(i,Et.belt[t].x,Et.belt[t].y);xm(),ar?.resize(),Vn()}function xm(){if(Et){uh=[[],[]];for(let n of[0,1]){let e=n?Math.max(0,Ge.teams[1].findIndex(i=>i.hp)):Be.actor,t=[e,...[0,1,2].filter(i=>i!==e)];for(let i=0;i<3;i++){let r=t[i],s=Et.seats[n][i],o=ql[n][r];uh[n][r]=s;let a=s.w*.98+10;fh(o,s.x,s.y-.79*s.w+a/2),o.style.width=Math.max(44,s.w*.95)+"px",o.style.height=a+"px",o.style.setProperty("--plate",Math.min(122,Math.max(54,s.w*.73))+"px");let c=!Et.tall&&i===2&&Et.bottom-Et.top<390,l=c?s.w*(n?-.63:.63):0,u=Math.max(c?11:0,Et.top+15-(s.y-.79*s.w));o.style.setProperty("--status","translate("+l+"px,"+u+"px)")}}}}async function lv(){_h=!1,lh=!0,ni("graphics").disabled=!0;try{await ar.renderer(!0),Io()?Bs():!Tt&&!Mn&&Ro("Using 2.5D for smoother play. Change in Pause.")}catch{}finally{lh=!1,ni("graphics").disabled=!1,cn=0,Vn()}}function cv(n){if(hh=0,!ar||document.hidden||Io()||lh){cn=0;return}let e=cn?Math.min(.12,(n-cn)*.001):0;if(!Mn&&cn&&e<.039){Vn();return}if(_h&&It.mode==="live"&&cn&&!yi&&(Cs=Cs||Xl.add(n-cn),Cs&&Ds()&&!Tt)){lv();return}if(cn=n,cm+=e,Mn){let i=Mn,r=yi?.31:i.beat.move==="ultimate"?1.52:i.beat.move==="attack"?.82:1.08;i.p=Math.min(1,i.p+e*Is/r),!i.hit&&i.p>=.57&&(i.hit=!0,dv(i.beat)),i.p>=1&&pv()}let t=Tt?.target;ar.draw({slots:uh,state:Ge,active:Be.actor,target:t!=null&&t>=0?t:Be.target,clock:cm,low:yi,cast:Mn,highlights:Wl}),!yi||Mn?Vn():cn=0}function Zl(){for(let n of document.querySelectorAll("dialog[open]"))n.close();Ge=Oo(Oi,Sn),Mn=null,Co=[],cn=0,lr=!1,ni("commit").disabled=!1,Be={actor:0,target:0,move:"attack"},ze("board").dataset.arena=String(Sn),ut("place",Mi[Sn].name),It.phase="ready",It.ready="true",ks(),gm()}var uv='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7"/><path d="M12 1v6m0 10v6M1 12h6m10 0h6"/></svg>',dh='<svg viewBox="0 0 24 24"><path d="M4 3v6q0 6 6 6h10m-5-5 5 5-5 5"/></svg>',_m='<svg viewBox="0 0 24 24"><path d="m9 5-6 6 6 6M4 11h11q6 0 6 6v2"/></svg>',hv=n=>'<span class="factor">'+(n>1?"\u25B2 ":n<1?"\u25BC ":"")+"\xD7"+n+"</span>",Wl=[[],[]],lr=!1;function ym(n,e){Wl=e.map((t,i)=>t.map((r,s)=>i===n.side&&n.actor===s?"#ffd777":r.role==="primary"?"#ff7755":r.role==="secondary"?"#66ecff":r.role==="support"?"#82ffb3":null))}function Po(n,e,t,i=null){let r=ql[n][e],s=at[t.id];r.hidden=r.disabled=!t.hp;let{role:o="none",factor:a,status:c="",loss:l=0,gain:u=0}=i||{};if(Object.assign(r.dataset,{impact:o,loss:String(l),gain:String(u),factor:a==null?"":String(a),affinity:a>1?"up":a&&a<1?"down":"even"}),!t.hp)return;let h=t.focus;Ls(r,n===0?Be.actor===e:o==="primary");let f=n===1&&i&&It.aim!=="compare"&&Nr.beats[1]?.actor===e,g=(It.aim==="target"||It.aim==="compare")&&o!=="none",x=g&&l?"\u2212"+l:g&&u?"+"+u:String(t.hp),p=(a!=null?", \xD7"+a:"")+(l?", lose "+l+" HP":u?", gain "+u+" HP":"")+(c?", "+c:"");gh(r,s.name+", "+t.hp+" / "+t.max+" HP, "+h+" focus, "+(n?"rival":"ally")+(f?", next attacker":"")+(g?", "+o+p:""));let d=i?.hp??t.hp,M=d-t.hp,b=hc(t).map(P=>P.name);g&&o==="secondary"&&l&&c&&b.unshift(c);let _=b.length?'<div class="ailments">'+b.slice(0,1).map(P=>"<i>"+P+"</i>").join("")+(b.length>1?"<i>+"+(b.length-1)+"</i>":"")+"</div>":"",E=g?(o==="primary"?uv:o==="secondary"?dh:"")+(a!=null?hv(a):c||(u?"Heal":s.name)):(f?_m:"")+s.name,L=_+'<div class="plate"><span class="tag">'+E+'</span><span class="hp"><span><u class="'+(M>0?"heal":"loss")+'" style="width:'+100*Math.max(d,t.hp)/t.max+'%"></u><i style="width:'+100*Math.min(d,t.hp)/t.max+'%"></i></span>'+zo(s.elements[0])+"<b>"+x+'</b></span><span class="focus">'+[1,2,3].map(P=>'<i class="'+(P<=h?"on":"")+'"></i>').join("")+"</span></div>";r.dataset.html!==L&&(r.innerHTML=L,r.dataset.html=L)}var Rs=n=>-n.events.filter(e=>e.side!==n.side&&e.delta<0).reduce((e,t)=>e+t.delta,0),ph=n=>n.events.filter(e=>e.side===n.side&&e.delta>0).reduce((e,t)=>e+t.delta,0),un=(n,e)=>at[Ge.teams[n][e].id].name,Yl=n=>An(Ge.teams[n.side][n.actor].id).moves[n.move],yh=n=>n.combo&&n.combo!=="Mark burst"?n.combo:Yl(n).name,vm=(n,e)=>zo(e==="ultimate"?n:e==="skill"?An(n).moves.skill.element:e);function bm(){It.aim="compare";let n=An(Us().id).moves[Tt.move];Wl=[[],[]],Wl[0][Be.actor]="#ffd777";for(let e=0;e<3;e++)Po(0,e,Ge.teams[0][e]),Po(1,e,Ge.teams[1][e],Tt.choices[e].option);ut("action",n.name),ut("reply",n.spread?"Aim to see extra targets":"Drag to choose a target"),ut("live",(n.physical?"Physical":n.element)+" \xB7 Compare hits"),ut("commit","Aim"),Vn()}function Mm(n,e){let t=e?e.plan:Vr(Ge,n);if(!t)return;Nr=t;let[i,r]=t.beats,s=Yl(i),o=ph(i),a=t.after,c=e?.rows||zl(Ge,i);It.aim=Tt||lr?"target":"idle",ym(i,c);for(let f of[0,1])for(let m=0;m<3;m++){let g=c[f][m];It.aim==="idle"&&!f&&(g.hp=a.teams[f][m].hp),Po(f,m,Ge.teams[f][m],g)}let l=yh(i),u=Rs(i);hn("action",l+" <b>\u2212"+u+(o?" / +"+o:"")+"</b>");let h=r&&Rs(r);if(hn("reply",r?_m+' <span class="caster">'+un(1,r.actor)+" \u2192 </span>"+un(0,r.target)+" <b>\u2212"+h+(h>0&&r.events.some(f=>f.side===0&&f.delta<0&&f.index!==r.target)?" total":"")+"</b>":a.winner===0?"Winning blow":a.winner===1?"Last stand":a.winner===2?"Draw":"Counter cancelled"),Tt){let f=c[1][n.target],m=c[1].flatMap((x,p)=>x.role==="secondary"?[{i:p,value:x.loss?"\u2212"+x.loss:x.status}]:[]),g=Ge.teams[1][n.target];ut("live",un(1,n.target)+" \xB7 "+(f.loss?g.hp+" \u2192 "+f.hp:f.status||"No hit")),m.length===1?hn("reply",dh+" "+un(1,m[0].i)+" \xB7 "+m[0].value):m.length>1?hn("reply",dh+" "+m.length+" extra \xB7 "+(m.every(x=>x.value===m[0].value&&!x.value.startsWith("\u2212"))?m[0].value:m.map(x=>x.value).join(" / "))):(f.status||i.after.teams[1][n.target].ticks>g.ticks)&&ut("reply",f.status||"Burn \xB7 "+i.after.teams[1][n.target].burn+" per turn")}ut("commit",Tt?"Release":n.move==="attack"?"Strike":"Cast"),gh(ze("commit"),s.name+" on "+un(1,n.target)+", "+u+" total damage"),Vn()}var mh=-1;function fv(){if(mh=-1,Nr.beats[0].combo)return Nr.beats[0].combo;if(Be.move==="mark")return An(Us().id).moves.mark.element+" mark \xB7 +2 focus";if(!Ge.turn&&!lr)return"Hold a spell to compare";if(lr)return un(1,Be.target)+" \xB7 "+Ge.teams[1][Be.target].hp+" \u2192 "+Nr.beats[0].after.teams[1][Be.target].hp;if(Ge.teams[1][Be.target].mark&&Be.move==="attack")for(let e of[Be.actor,(Be.actor+1)%3,(Be.actor+2)%3]){let i=Vr(Ge,{actor:e,target:Be.target,move:"skill"})?.beats[0].combo;if(i&&i!=="Mark burst")return mh=e,e===Be.actor?"Skill \u2192 "+i:"Tap "+un(0,e)+" for "+i}return Ge.turn===1&&Be.move==="attack"?"Tap an ally to switch":""}function ks(){xm(),Object.assign(It,{turn:String(Ge.turn),move:Be.move,actor:String(Be.actor),target:String(Be.target)}),ut("round","Turn "+(Ge.turn+1));let n=Us(),e=at[n.id],t=An(n.id);hn("info",xh(n.id)),Mm(Be),ut("live",fv());for(let[i,r]of Vs.entries()){let s=Gl[i],o=t.moves[r],a=n.focus<o.cost||!Ge.teams[1].some((c,l)=>zr(Ge,{actor:Be.actor,target:l,move:r}));Ls(s,Be.move===r),s.setAttribute("aria-disabled",String(a)),gh(s,o.name+" \xB7 "+(o.cost?o.cost+" focus":o.desc)+" \xB7 "+e.name),s.classList.toggle("charged",r==="ultimate"&&!a),s.innerHTML=vm(n.id,r)+"<b>"+["Strike","Mark","Skill",'<span class="long">Ultimate</span><span class="short">Ult</span>'][i]+'</b><small class="'+(o.cost?"":"gain")+'">'+(o.cost||"+"+(i+1))+"</small>"}Vn()}function hm(){if(!Ds()||Tt||!zr(Ge,Be))return;ze("bubble").hidden=!0,It.phase="casting",It.aim="idle",cn=0;let n=Vr(Ge,Be);Co.push({turn:Ge.turn+1,beats:n.beats}),Sm(n,0)}function Sm(n,e){let t=n.beats[e],i=Ge.teams[t.side][t.actor].id;Mn={plan:n,index:e,beat:t,p:0,hit:!1},ym(t,zl(Ge,t));let r=un(t.side,t.actor),s=Yl(t).name;vi.play("cast",i,t.move),ut("live",yh(t)),ut("action",r+" \u2192 "+un(1-t.side,t.target)),ut("reply",(t.side?"Rival":"Ally")+" \xB7 "+s),ni("commit").disabled=!0,ut("commit","\u2022\u2022\u2022");for(let o of[0,1])for(let a=0;a<3;a++)Po(o,a,Ge.teams[o][a]);Vn()}function dv(n){let e=Ge.teams[n.side][n.actor].id,t=n.after.teams.some((i,r)=>i.some((s,o)=>!s.hp&&Ge.teams[r][o].hp));vi.play("hit",e,n.move),t?vi.play("ko",e,n.move):n.combo&&vi.play("combo",e,n.move);for(let i of[0,1])for(let r=0;r<3;r++)Po(i,r,n.after.teams[i][r]);ut("reply",(t?"Knockout \xB7 ":"")+Rs(n)+" damage"+(ph(n)?" \xB7 +"+ph(n)+" healed":""))}function pv(){let{plan:n,index:e,beat:t}=Mn;if(Ge=t.after,Mn=null,n.beats[e+1]){Sm(n,e+1);return}if(ni("commit").disabled=!1,It.turn=String(Ge.turn),Ge.winner!==null){It.phase="ended",mv();return}It.phase="ready",Us().hp||(Be.actor=Ge.teams[0].findIndex(i=>i.hp)),Ge.teams[1][Be.target].hp||(Be.target=Ge.teams[1].findIndex(i=>i.hp)),Be.move="attack",lr=!1,ks()}function mv(){let n=Ge.winner===0;vi.play(n?"victory":"defeat");let e=Co.flatMap(i=>i.beats.filter(r=>!r.side)),t=e.reduce((i,r)=>Rs(r)>Rs(i)?r:i);hn("score","<small>"+Mi[Sn].name.toUpperCase()+" \xB7 "+Ge.turn+' TURNS</small><h2 id="ending">'+(n?"Victory!":Ge.winner===2?"Draw":"Defeat")+'</h2><div class="endteam">'+Oi.map(i=>'<img src="../bloodline/'+i+'.webp" alt="'+at[i].name+'">').join("")+"</div><h3>"+un(0,t.actor)+" \xB7 "+yh(t)+"</h3><p>Best hit "+Rs(t)+" \xB7 "+e.filter(i=>i.combo&&i.combo!=="Mark burst").length+" combos</p>"+(n?"":"<p>"+Mi[Sn].hint+"</p>")),ze("advance").hidden=!n||Sn===Mi.length-1,ut("live",""),Fs("result")}function Fr(){let n=Tt;n&&(Tt=null,n.b.classList.remove("holding"),ze("aim").setAttribute("hidden",""),ni("commit").disabled=!1,n.b.hasPointerCapture(n.id)&&n.b.releasePointerCapture(n.id),It.phase==="ready"&&ks())}function ah(n){if(!Ds()||Tt)return;let e=Us(),t=An(e.id).moves[n];if(e.focus<t.cost){Ro(t.name+" needs "+t.cost+" focus. Try Mark.");return}let i=s=>zr(Ge,{actor:Be.actor,target:s,move:n}),r=i(Be.target)?Be.target:Ge.teams[1].findIndex((s,o)=>i(o));if(r<0){Ro("No eligible targets.");return}Be.target=r,Be.move=n,lr=!0,ks(),vi.play("tap")}function fm(n){if(!Tt||Tt.id!==n.pointerId)return;let e=Tt,{clientX:t,clientY:i}=n;if(!e.started&&Math.hypot(e.x-t,e.y-i)<9)return;e.started=!0;let r=ze("aim");r.removeAttribute("hidden");let s=Et.belt[Vs.indexOf(e.move)],o="M"+s.x+" "+s.y+" Q"+(s.x+t)/2+" "+((s.y+i)/2-(Et.tall?0:33))+" "+t+" "+i;for(let u of r.querySelectorAll("path"))u.setAttribute("d",o);let a=r.querySelector("circle");a.setAttribute("cx",String(t)),a.setAttribute("cy",String(i));let c=1/0,l=-1;for(let[u,h]of ql[1].entries()){if(h.hidden)continue;let f=h.getBoundingClientRect(),m=Math.hypot((t-f.x-f.width/2)/f.width,(i-f.y-f.height/2)/f.height);m<.61&&m<c&&(l=u,c=m)}if(e.target!==l){if(e.target=l,l===-1||!e.choices[l].plan){bm(),l!==-1&&ut("live",un(1,l)+" \xB7 Immune");return}Mm({...Be,target:l,move:e.move},e.choices[l])}}function gv(){let n=!1;document.addEventListener("pointerdown",e=>{e.isPrimary&&(n=e.pointerType==="touch")},{capture:!0});for(let e of[0,1])for(let t=0;t<3;t++){let r=function(){if(!(!Ds()||Tt||!Ge.teams[e][t].hp)){if(vi.play("tap"),e===1){if(!zr(Ge,{...Be,target:t})){Ro("This spell cannot target "+un(1,t)+".");return}Be.target=t}else if(Be.actor===t){vh("stats"),Fs("details");return}else Be.actor=t,lr=t===mh,Be.move=lr?"skill":"attack";ks()}},i=document.createElement("button");i.className="fighter",i.dataset[e?"rival":"friend"]=String(t);let s=null;i.onpointerdown=o=>{o.isPrimary&&o.pointerType==="touch"&&(s=o)},i.onpointerup=o=>{s?.pointerId===o.pointerId&&(Math.hypot(o.clientX-s.clientX,o.clientY-s.clientY)<11&&r(),s=null)},i.onpointercancel=()=>s=null,i.onclick=o=>{(!o.detail||!n)&&r()},ze("field").append(i),ql[e].push(i)}for(let e of Vs){let t=document.createElement("button");t.dataset.move=e,t.onpointerdown=i=>{if(!(!Ds()||Tt||!i.isPrimary||i.button)){if(i.preventDefault(),t.getAttribute("aria-disabled")==="true"){ah(e);return}Tt={b:t,id:i.pointerId,x:i.clientX,y:i.clientY,move:e,started:!1,target:null,choices:am(Ge,Be.actor,e)},t.setPointerCapture(i.pointerId),ze("bubble").hidden=!0,ni("commit").disabled=!0;for(let r of Gl)Ls(r,r===t);t.classList.add("holding"),bm()}},t.onpointermove=fm,t.onpointerup=i=>{if(!Tt||Tt.id!==i.pointerId)return;fm(i);let{started:r,target:s,choices:o}=Tt;if(Fr(),!r){ah(e);return}o[s]?.plan&&(Be.target=s,Be.move=e,ks(),hm())},t.onpointercancel=t.onlostpointercapture=i=>{Tt?.id===i.pointerId&&Fr()},t.onclick=i=>{i.detail||ah(e)},t.oncontextmenu=i=>i.preventDefault(),ze("belt").append(t),Gl.push(t)}ze("commit").onclick=hm}function wm(n){let e=n.after.teams,t=n.events.map(i=>{let r=at[e[i.side][i.index].id];return'<span class="effect '+(i.delta>0?"plus":i.delta<0?"minus":"")+'">'+r.name+" "+(i.delta?(i.delta>0?"+":"")+i.delta+" HP":"")+(i.factor!=null?" \xB7 \xD7"+i.factor:"")+(i.blocked?" \xB7 No "+i.blocked:i.label?" \xB7 "+i.label:"")+"</span>"});return'<section class="event"><strong>'+(n.side?"Rival":"Ally")+" \xB7 "+un(n.side,n.actor)+" \u2192 "+un(1-n.side,n.target)+"</strong><p>"+Yl(n).name+(n.combo?" \xB7 "+n.combo:"")+"</p>"+[...new Set(t)].join("")+"</section>"}function xv(){hn("entries",Co.length?[...Co].reverse().map(n=>"<h3>Turn "+n.turn+"</h3>"+n.beats.map(wm).join("")).join(""):"<p>Cast a spell to record the first turn.</p>"),Fs("record"),ze("entries").scrollTop=0}function _v(n,e){let t=at[n],i=An(n);return'<section class="bio"><div class="row">'+xh(n)+"<div><h3>"+t.name+"</h3><p>"+t.rarity+" \xB7 "+t.role+"</p></div></div><p>"+t.elements.join(" \xB7 ")+" &nbsp; "+(e?e.hp+"/":"")+i.hp+" HP \xB7 "+i.attack+" ATK"+(e?" \xB7 "+e.focus+" focus":"")+"</p>"+(e?hc(e).map(r=>"<p><b>"+r.name+"</b> \xB7 "+r.desc+"</p>").join(""):"")+"<p><b>"+t.trait+"</b> \xB7 +"+t.traitBonus+" "+t.traitStat+" included</p><p><b>"+t.passive+"</b> \xB7 "+t.effect+"</p>"+["skill","ultimate"].map(r=>'<div class="ability">'+vm(n,r)+"<p><b>"+i.moves[r].name+"</b> \xB7 "+i.moves[r].element+" \xB7 "+i.moves[r].cost+" focus<br>"+i.moves[r].desc+"</p></div>").join("")+'<a class="booklink" target="_blank" rel="noopener" href="../bloodline/?species='+n+'">Open book page \u2197\uFE0E</a></section>'}function vh(n){for(let e of document.querySelectorAll("[data-page]"))Ls(e,e.dataset.page===n);if(n==="preview"){let e=An(Us().id).moves[Be.move],t=Nr.beats[1];hn("guide","<h3>"+e.name+"</h3><p>"+e.desc+"</p>"+Nr.beats.map(wm).join("")+(t?"":"<p>No enemy counter this turn.</p>")+"<p>Hold to compare possible hits. Aim to see the main target in coral, extra hits in cyan and team support in green. Stripes show the immediate amount. The curved arrow shows the counter.</p><p>\u25B2 \xD7"+sc+" advantage \xB7 \u25BC \xD7"+oc+" resistance. The same element resists. Conflicting types cancel. Passive abilities and shields still affect the final number.</p>"+Object.entries(No).map(([i,r])=>"<p><b>"+i+"</b> beats "+r.join(" and ")+"</p>").join(""))}else n==="stats"?hn("guide","<p>Equal training narrows differences in book power. Traits and passives stay with the species.</p>"+[0,1].map(e=>Ge.teams[e].map((t,i)=>({u:t,i})).sort((t,i)=>{let r=e?Be.target:Be.actor;return+(i.i===r)-+(t.i===r)}).map(({u:t})=>"<small>"+(e?"RIVAL":"ALLY")+"</small>"+_v(t.id,t)).join("")).join("")):hn("guide","<p>Mark a rival to gain 2 focus. Switch dragons for free, then hit the same rival with a skill or ultimate. The combo uses the spell\u2019s element. Other spells get a 20% boost from the mark.</p>"+uc.map(e=>'<section class="event"><div class="ability">'+e.elements.map(zo).join("")+"<h3>"+e.name+"</h3></div><p>"+e.elements.join(" + ")+" \xB7 "+e.desc+"</p></section>").join(""));ze("guide").scrollTop=0}document.querySelectorAll("[data-page]").forEach(n=>n.onclick=()=>vh(n.dataset.page));ze("info").onclick=()=>{Ds()&&(vh("preview"),Fs("details"))};var zt=[],Lo=0,Ps=!1;function Tm(){Mn||(zt=[...Oi],Lo=Sn,Ps=!1,Do(),Fs("editor"),document.querySelector(".editorbody").scrollTop=0)}function Do(n=""){let e=mm(),t=fr.filter(i=>!Ps||e.has(i));Ls(ze("all"),!Ps),Ls(ze("mine"),Ps),ut("mine","My nest \xB7 "+fr.filter(i=>e.has(i)).length),hn("arenas",Mi.map((i,r)=>'<button data-arena="'+r+'" aria-pressed="'+(r===Lo)+'"><small>'+["Practice","Veteran","Expert"][r]+"</small>"+i.name+"</button>").join("")),ut("arenaHint",Mi[Lo].hint),hn("roster",t.map(i=>{let r=at[i],s=zt.indexOf(i);return'<button data-team="'+i+'" aria-pressed="'+(s>=0)+'" class="tier'+r.tier+'"><img src="../bloodline/'+i+'.webp" alt="" draggable="false"><span class="order">'+(s<0?"":s+1)+"</span><b>"+r.name+"</b><small>"+r.rarity+"</small></button>"}).join("")),hn("slots",[0,1,2].map(i=>zt[i]?'<button data-remove="'+zt[i]+'" aria-label="Remove '+at[zt[i]].name+'">'+xh(zt[i])+"</button>":"<span>"+(i+1)+"</span>").join("")),ni("launch").disabled=zt.length!==3,ut("selection",n||(zt.length===3?"Tap a selected dragon to swap it.":"Pick "+(3-zt.length)+" more. The first dragon leads."))}function yv(n){if(zt.includes(n))zt=zt.filter(t=>t!==n);else if(zt.length===3){ut("selection",at[n].name+" \xB7 "+at[n].role+" \xB7 "+An(n).moves.skill.name+". Remove one first.");return}else zt.push(n);let e=An(n);Do(at[n].name+" \xB7 "+at[n].role+" \xB7 "+e.moves.skill.name)}ze("editor").onclick=n=>{let e=n.target.closest("button")?.dataset;e&&(e.team||e.remove?yv(e.team||e.remove):e.arena!==void 0&&(Lo=Number(e.arena),Do()))};ze("mine").onclick=()=>{Ps=!0;let n=mm();zt=zt.filter(e=>n.has(e)),Do("Discovered in your Dragon Book on this device.")};ze("all").onclick=()=>{Ps=!1,Do("Try all 11, including loan dragons.")};ze("launch").onclick=()=>{if(zt.length===3){Oi=[...zt],Sn=Lo,Ns();try{window.history.replaceState(null,"",location.pathname)}catch{}Zl()}};ze("squad").onclick=Tm;ze("advance").onclick=()=>{Sn++,Ns(),Zl()};ze("retry").onclick=ze("restart").onclick=Zl;ze("recruit").onclick=ze("change").onclick=Tm;ze("report").onclick=ze("log").onclick=xv;function Bs(){ut("sound","Sound \xB7 "+(Ur?"Off":"On")),ut("speed","Speed \xB7 "+Is+"\xD7"),ut("reduce","Motion \xB7 "+(yi?"Low":"Full")),ut("graphics","Art \xB7 "+(It.mode==="live"?"3D":"2.5D")),ut("restart",Mn?"Restart fight":"Restart"),ni("change").disabled=!!Mn}ze("pause").onclick=()=>{ar&&(Bs(),Fs("settings"))};ze("sound").onclick=()=>{Ur=!Ur,vi.enable(!Ur),vi.play("tap"),Ns(),Bs()};ze("speed").onclick=()=>{Is=Is===1?2:1,Ns(),Bs()};ze("reduce").onclick=()=>{yi=!yi,Ns(),Bs()};ze("graphics").onclick=async()=>{_h=!1,ni("graphics").disabled=!0;let n=It.mode==="live";try{await ar.renderer(n),Eo=It.mode==="sprites",Ns(),Bs(),!n&&Eo&&ut("graphics","3D unavailable")}finally{ni("graphics").disabled=!1}};Hl.addEventListener("change",()=>{Hl.matches&&(yi=!0,Vn())});document.addEventListener("pointerdown",()=>{Ur||vi.enable(!0)},{capture:!0});document.addEventListener("visibilitychange",()=>{Fr(),Xl.reset(),Cs=!1,cn=0,Vn()});window.addEventListener("blur",Fr);window.addEventListener("keydown",n=>{n.key==="Escape"&&!Io()&&(n.preventDefault(),Tt?Fr():ze("pause").click())});async function vv(){gv(),"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js",{scope:"./"}).catch(()=>{}),ar=await tm(Eo,Vn),ze("load").hidden=!0,Zl(),new ResizeObserver(()=>{Fr(),gm()}).observe(ze("board"))}vv().catch(n=>{console.error(n),ut("load","Could not open the arena. Tap to retry."),ze("load").onclick=()=>location.reload()})});export default bv();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
