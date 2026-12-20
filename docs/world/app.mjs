var He=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var Xg=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function Bh(n){let e=Ja[n];if(!Number.isInteger(n)||!e)return"";let t=_d[n].map((r,s)=>'<path stroke="'+Qa[s]+'" d="'+r+'"/>').join(""),i=e[1].map(([r,s,o=1])=>{let a='<circle r="'+(o+1.75)+'" fill="#fffde4"/>',c=o===1?"":'<path fill="'+bd(o)+'" d="'+vd+'" transform="scale('+(Md[o]+1)+')"/>';return'<g transform="translate('+r+" "+s+')">'+c+a+"</g>"}).join("");return'<svg class="chartBadge" viewBox="0 0 200 110" aria-hidden="true"><g fill="none" stroke-linejoin="round" stroke-width="3">'+t+"</g>"+i+"</svg>"}function Sd(n,e,t,i,r,s){let o=Ja[e];if(!Number.isInteger(e)||!o||!(r>0))return;let a=Nh[e]??(Nh[e]=_d[e].map(f=>new Path2D(f)));Uh??(Uh=new Path2D(vd));let c=n.globalAlpha,l=r/200;n.save(),n.translate(t,i),n.scale(l,l),n.translate(-100,-55),n.lineJoin=n.lineCap="round";let h=Math.max(1.2,Math.min(2.5,1.25/l));for(let f=0;f<3;f++){n.globalAlpha=c*[.38,.2,.95][f],n.lineWidth=h*[4.6,2.8,1][f];for(let d=0;d<a.length;d++)n.strokeStyle=f===0?"#081d50":Qa[d],n.stroke(a[d])}o[1].forEach(([f,d,p=1],m)=>{let y=(.5+.5*Math.sin(s*(1.25+m%3*.17)+2.4*m))**3,g=Md[p]*(.78+.22*y),u=bd(p);n.save(),n.translate(f,d);let v=Math.min(9.5,g*(p===1?2.55:1.7)),b=n.createRadialGradient(0,0,0,0,0,v);b.addColorStop(0,u+"ef"),b.addColorStop(.46,u+"64"),b.addColorStop(1,u+"00"),n.fillStyle=b,n.globalAlpha=c*(.73+.27*y),n.fillRect(-v,-v,v*2,v*2),n.fillStyle=u,n.globalAlpha=c,n.scale(g,g),n.fill(Uh),n.fillStyle="#fffde5",n.beginPath(),n.arc(0,0,p===1?.87:.39,0,Math.PI*2),n.fill(),n.restore()}),n.restore()}var Ja,ja,Qa,vd,_d,bd,Md,Nh,Uh,Oh=He(()=>{Ja=[["First Flight",[[10,17,2],[57,22],[100,53,3],[143,22],[190,17,2],[155,47],[118,66],[130,95],[100,82,2],[70,95],[82,66],[45,47]],[[0,1,2,3,4,5,6,7,8,9,10,11,0]],[[10,2,6],[2,8]]],["Tide Runner",[[10,18,2],[54,55],[99,17,3],[149,23],[190,55,2],[146,87],[96,93,2],[10,92,2],[126,56],[158,48,2]],[[0,1,2,3,4,5,6,1,7,0]],[[3,8,5],[1,8]]],["Moon Sail",[[10,72,2],[100,72],[190,72,2],[150,97],[44,97],[100,12,3],[35,57],[100,57],[120,26],[165,57],[120,57],[64,17,2]],[[0,1,2,3,4,0],[1,7,5,6,7]],[[5,11],[8,9,10,8]]],["Ember Peak",[[10,92,2],[50,40],[68,61],[100,12,3],[138,64],[157,46],[190,92,2],[79,45],[94,51],[104,37,2],[121,42],[49,92],[158,92]],[[0,1,2],[4,5,6],[0,11,2,7,3,10,4,12,6]],[[7,8,9,10]]],["Twin Leaves",[[10,15,2],[57,17],[89,43],[100,77,3],[48,71],[21,51],[148,28],[190,20,2],[174,62],[142,79],[101,98,2],[51,43],[145,55]],[[0,1,2,3,4,5,0],[3,6,7,8,9,3]],[[0,11,3,12,7],[3,10]]],["Storm Arrow",[[10,88,2],[57,72],[82,39],[38,55],[66,98],[96,85],[131,45,2],[107,27],[190,12,3],[141,76]],[[0,3,2,1,4,5,1],[7,8,9,6,7]],[[0,1,6,8]]],["Sky Harp",[[10,31,2],[45,14,3],[79,27],[113,34],[150,27],[190,12,2],[131,94,3],[79,94],[48,78],[32,52],[113,94],[150,68]],[[0,1,2,3,4,5,11,6,10,7,8,9,0]],[[1,8],[2,7],[3,10],[4,11]]],["Pearl Shell",[[10,50,2],[29,28],[61,18],[100,11,3],[139,18],[171,28],[190,50,2],[129,82],[119,97],[81,97],[71,82],[100,79,2]],[[0,1,2,3,4,5,6,7,8,9,10,0],[1,10],[5,7]],[[2,11,4],[3,11],[10,11,7]]],["Night Moth",[[10,13,2],[60,28],[100,53,3],[140,28],[190,13,2],[174,55],[148,64],[162,87],[132,96],[100,75,2],[68,96],[38,87],[52,64],[26,55],[83,13],[117,13]],[[0,1,2,3,4,5,6,7,8,9,10,11,12,13,0],[12,2,6]],[[14,2,15],[2,9]]],["Star Fox",[[10,12,2],[72,34],[128,34],[190,12,2],[171,58],[184,69],[138,76],[100,97,3],[62,76],[16,69],[29,58],[66,57,2],[134,57,2]],[[0,1,2,3,4,5,6,7,8,9,10,0],[0,11],[3,12]],[[1,11,7,12,2]]],["Ice Crown",[[10,24,2],[55,54],[65,19,2],[82,43],[100,12,3],[118,43],[135,19,2],[145,54],[190,24,2],[165,94],[35,94],[29,77],[171,77],[100,78,2]],[[0,1,2,3,4,5,6,7,8,12,9,10,11,0]],[[11,13,12],[1,13,7]]],["Sun Wheel",[[10,55,2],[61,55],[73,28],[100,11,2],[127,28],[139,55],[127,82],[100,99,2],[73,82],[190,55,2],[100,55,3],[43,39],[43,71],[157,39],[157,71]],[[0,11,1,12,0],[1,2,3,4,5,6,7,8,1],[5,13,9,14,5]],[[1,10,5],[3,10,7],[2,10,6],[4,10,8]]],["Elder Dragon",[[10,47,2],[31,78],[64,83],[84,64],[54,17,2],[102,30],[124,54],[143,34],[135,11,2],[164,29,3],[190,48,2],[170,58],[154,55],[135,81],[100,98],[105,60,2],[40,48]],[[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,2],[0,16,1],[7,9]],[[4,15,6],[3,15,14],[5,15]]]],ja=Ja.map(([n])=>n),Qa=["#8eefff","#ffda78"],vd="M0 -1L.19 -.22L.92 0L.19 .22L0 1L-.19 .22L-.92 0L-.19 -.22Z",_d=Ja.map(([,n,...e])=>e.map(t=>t.map(i=>i.map((r,s)=>(s?"L":"M")+n[r][0]+" "+n[r][1]).join("")).join(""))),bd=n=>n===1?Qa[0]:Qa[1],Md=[0,2.25,5.6,8.2];Nh=[]});function Td(n,e){if(!Number.isInteger(n?.since)||n.since<0||n.since>1e8)return null;let t={since:n.since,lights:{},active:null};return Xi.forEach((i,r)=>{let s=n.lights?.[r];Number.isInteger(s)&&s>0&&s<=i.length&&i.every(e)&&(t.lights[r]=s)}),pr(t,n.active)&&(t.active=n.active),t}function Ad(n,e,t,i){!n.charts&&e?.event==="stargaze"&&(n.charts={since:wd(i),lights:{},active:null});let r=n.charts;if(!r)return;let s=e?.value;e?.event==="display"&&(s===null||pr(r,s))&&(r.active=s),!(e?.event!=="identify"||!zh(s)||pr(r,s)||$a(r,s,i)>0||!Xi[s].every(t))&&e.id===Ka(r,s)&&(r.lights[s]=(r.lights[s]||0)+1)}var Xi,zh,wd,$a,pr,Ka,Vh=He(()=>{Xi=[["ember","voltclaw","sunburst"],["brook","brine","puff","sprig"],["ashdrift","nightveil","wraith","nightbolt"],["cinderwing","cinder","duskfire","candle"],["fern","thicket","acorn","sunroot"],["tempest","kite","ribbon","squall"],["skytide","aurora","star","comet"],["opal","coral","glacier","jade"],["orchid","moth","lace","dew"],["soot","nettle","fox","briar"],["glass","bell","hook","rime"],["amber","dawn","thimble","flint"],["eclipse","umbra","solstice"]],zh=n=>Number.isInteger(n)&&n>=0&&n<Xi.length,wd=n=>Math.floor(n/864e5),$a=(n,e,t=Date.now())=>Math.max(0,n.since+7*e-wd(t)),pr=(n,e)=>zh(e)&&n?.lights[e]===Xi[e].length,Ka=(n,e)=>{if(!zh(e)||pr(n,e))return null;let t=Xi[e];return t[(e+1+(n.lights[e]||0)*(t.length-1))%t.length]}});function Ed(n){let{trigger:e,amount:t}=Gh(n).passive;return qg[e](t)}var Ct,Hh,Gh,qg,Wh=He(()=>{Ct=(n,e,t,i,r,s,o,a)=>({role:n,hp:e,atk:t,hpStep:i,atkStep:r,passive:{name:s,trigger:o,amount:a}}),Hh={enemy:{healthBase:120,powerBase:25,healthWeight:.68,powerWeight:.66},roles:{Bruiser:"Trade blows and stay in the fight.",Tank:"Switch in to absorb dangerous hits.",Assassin:"Pick a target and finish it before it strikes back.",Healer:"Restore injured teammates while fighting.",Mage:"Build focus for heavy elemental hits.",Controller:"Disrupt enemy attacks and limit their damage."},species:{ember:Ct("Bruiser",116,24,6,1,"Last Ember","grit",22),brook:Ct("Healer",104,23,5,1,"Spring Tide","aid",14),fern:Ct("Tank",168,17,9,1,"Stone Shell","armor",18),kite:Ct("Assassin",72,43,3,2,"Live Wire","ambush",12),cinder:Ct("Tank",161,20,8,1,"Copper Guard","opening",40),opal:Ct("Mage",96,31,4,2,"Moon Lens","magic",20),thicket:Ct("Bruiser",146,26,7,1,"Antler Rush","heavy",18),aurora:Ct("Mage",103,32,5,2,"Polar Lights","highMagic",26),star:Ct("Mage",113,34,4,2,"Solar Crown","sun",18),sunroot:Ct("Healer",132,22,6,1,"Bloom Chorus","chorus",8),skytide:Ct("Controller",128,24,6,1,"Cloud Veil","dampen",35),jade:Ct("Bruiser",149,28,7,1,"River Rush","flow",16),puff:Ct("Controller",127,19,6,1,"Bubble Screen","mist",28),sprig:Ct("Assassin",83,34,4,2,"Briar Ambush","prey",25),flint:Ct("Bruiser",142,27,7,1,"Fault Line","breaker",18),ribbon:Ct("Assassin",79,38,3,2,"Slipstream","clean",15),coral:Ct("Healer",116,25,5,1,"Rescue Chime","rescue",20),acorn:Ct("Tank",177,19,9,1,"Curl Up","curl",32),candle:Ct("Mage",91,30,4,2,"Long Wick","evenMagic",30),squall:Ct("Controller",135,25,7,1,"Wind Shear","shear",35),glacier:Ct("Tank",186,20,9,1,"Ice Bastion","ice",27),orchid:Ct("Healer",119,26,6,1,"Dew Mist","dew",7),comet:Ct("Assassin",88,40,3,2,"Meteor Chase","finish",30),eclipse:Ct("Controller",137,28,6,1,"Moonshadow","eclipse",45)}},Gh=n=>Hh.species[n.split("~")[0]],qg={grit:n=>"Deal "+n+"% more damage at half health or less.",aid:n=>"Spells restore "+n+" HP to the most injured teammate.",armor:n=>"Take "+n+"% less damage from direct hits.",ambush:n=>"Deal "+n+"% more damage to a full-health foe.",opening:n=>"Take "+n+"% less damage while at full health.",magic:n=>"Spells deal "+n+"% more damage.",heavy:n=>"Deal "+n+"% more damage to a foe with higher current HP.",highMagic:n=>"Spells deal "+n+"% more damage above half health.",sun:n=>"Deal "+n+"% more damage on strong elemental hits.",chorus:n=>"Spells restore "+n+" HP to each living teammate.",dampen:n=>"Cut strong elemental hits against you by "+n+"%.",flow:n=>"Deal "+n+"% more damage while above half health.",mist:n=>"Cut incoming hits by "+n+"% while above half health.",prey:n=>"Deal "+n+"% more damage to injured foes above half health.",breaker:n=>"Deal "+n+"% more damage to foes with higher max HP.",clean:n=>"Deal "+n+"% more damage while at full health.",rescue:n=>"On hit, restore "+n+" HP to the most injured teammate at half health or less.",curl:n=>"Take "+n+"% less damage at half health or less.",evenMagic:n=>"Spells deal "+n+"% more damage in neutral matchups.",shear:n=>"Cut incoming spells by "+n+"%.",ice:n=>"Take "+n+"% less damage from foes with lower max HP.",dew:n=>"Every hit restores "+n+" HP to the most injured teammate.",finish:n=>"Deal "+n+"% more damage to foes at half health or less.",eclipse:n=>"Cut incoming hits by "+n+"% on power turns."}});var Cd,zb,Vb,Rd=He(()=>{Cd={xp:10,pools:[[{id:"guard",title:"Stand firm",description:"Use Guard and win.",moves:["guard"]},{id:"switch",title:"Fresh wings",description:"Switch dragons and win.",moves:["switch"]},{id:"tag",title:"Wingmates",description:"Use a Tag Strike and win.",moves:["tag"]}],[{id:"technique",title:"First spark",description:"Cast a technique and win.",moves:["technique"]},{id:"skill",title:"Signature style",description:"Use a signature attack and win.",moves:["skill"]},{id:"ultimate",title:"At full power",description:"Cast an ultimate and win.",moves:["ultimate"]}],[{id:"relay",title:"Pass the torch",description:"Use both a technique and a Tag Strike to win.",moves:["technique","tag"]},{id:"closing",title:"Closing flourish",description:"Make a signature or ultimate your winning move.",finish:["skill","ultimate"]},{id:"handoff",title:"Changing tides",description:"Switch dragons and use a signature attack to win.",moves:["switch","skill"]},{id:"safe",title:"Safe passage",description:"Use Guard and win with all three dragons alive.",moves:["guard"],survive:!0}]]},zb=10080*60*1e3,Vb=Date.UTC(1970,0,5)});var Ld=He(()=>{Xh()});var Zg,Rt,Pd,qh,Zh=He(()=>{Zg={ember:[[71,44,48,58,23,66],[78,39,51,53,24,65],[80,36,51,52,23,64]],brook:[[76,43,59,53,33,64],[82,40,64,50,28,58],[85,41,63,54,30,57]],fern:[[77,43,53,55,30,63],[79,42,55,54,30,62],[83,42,56,53,30,60]],kite:[[79,48,63,53,35,58],[82,46,63,52,37,55],[87,47,68,50,36,54]],cinder:[[74,47,51,56,24,60],[78,48,54,55,22,60],[81,48,55,55,23,61]],opal:[[74,31,59,55,31,80],[79,36,60,56,29,77],[83,38,61,56,28,75]],thicket:[[77,43,52,55,28,69],[79,41,53,54,27,68],[80,39,54,53,27,72]],aurora:[[77,43,55,55,29,60],[80,35,57,53,27,64],[82,30,58,53,29,63]],star:[[71,41,50,54,34,74],[76,39,52,53,32,74],[77,35,54,54,33,73]],sunroot:[[72,42,52,57,24,76],[74,41,54,58,31,75],[78,40,57,58,31,76]],skytide:[[77,42,65,53,30,69],[81,42,66,51,33,73],[81,34,67,50,30,70]],jade:[[78,47,56,54,26,55],[81,44,56,54,28,55],[83,44,58,55,29,56]],puff:[[70,49,51,58,29,66],[78,44,53,56,26,64],[80,42,56,56,26,64]],sprig:[[75,43,55,56,29,49],[77,39,57,55,31,51],[80,40,58,54,30,48]],flint:[[72,43,54,54,30,54],[74,42,54,54,29,55],[78,41,56,54,29,54]],ribbon:[[80,49,64,55,33,54],[81,47,64,54,33,53],[85,46,64,53,32,56]],coral:[[75,41,57,54,30,62],[81,35,61,52,27,66],[83,38,61,52,28,63]],acorn:[[72,36,51,51,30,63],[77,36,53,52,29,65],[80,37,54,52,31,65]],candle:[[60,49,50,64,33,75],[68,44,53,60,33,73],[70,41,54,59,35,72]],squall:[[78,47,59,56,30,71],[80,44,59,55,29,73],[82,35,61,55,27,70]],glacier:[[76,46,53,55,29,66],[79,44,54,54,29,65],[84,41,55,53,29,64]],orchid:[[77,39,56,56,28,76],[81,34,58,55,28,73],[84,34,58,54,30,69]],comet:[[78,47,62,52,31,48],[80,45,62,52,29,47],[83,44,63,52,36,44]],eclipse:[[76,48,56,56,28,71],[78,44,56,55,27,70],[80,36,58,52,27,70]]},Rt=(n,e)=>Zg[n][e].map(t=>t/100),Pd=["Common","Uncommon","Rare","Epic","Legendary"],qh={ember:[0,"Cinder bars","Rosefire",-30,"#fff27a",...Rt("ember",1),4.7],brook:[0,"Tide pearls","Deepwater",34,"#aeffff",...Rt("brook",1),3.6],fern:[0,"Fern veins","Autumn",-46,"#ffef91",...Rt("fern",1),3.1],kite:[1,"Thunder forks","Volt blue",-56,"#fffb98",...Rt("kite",1),5.7],cinder:[1,"Forge plates","Brass",27,"#fff4b0",...Rt("cinder",1),3.3],opal:[2,"Lunar crescents","Orchid ice",66,"#ffe8ff",...Rt("opal",1),3.7,"Pearl orbit"],thicket:[2,"Blossom rings","Redwood",-32,"#ffadcc",...Rt("thicket",1),2.8,"Petal orbit"],aurora:[3,"Peacock eyes","Borealis",-97,"#87fffd",...Rt("aurora",1),4.2,"Aurora crest"],star:[4,"Solar flares","White flame",-43,"#ffffca",...Rt("star",1),4.9,"Solar crown"],sunroot:[1,"Sun petals","Wild lilac",-88,"#ffeffc",...Rt("sunroot",1),3.2],skytide:[3,"Cloud spirals","Dusk",53,"#fff5bb",...Rt("skytide",1),3.5,"Cloud crest"],jade:[4,"Crystal facets","Royal sapphire",60,"#ffe997",...Rt("jade",1),3.9,"Jade crown"],puff:[0,"Bubble rings","Raspberry mist",141,"#efffff",...Rt("puff",1),3.8],sprig:[0,"Vine curls","Maple blush",-112,"#f0ff92",...Rt("sprig",1),4.2],flint:[1,"Fault lines","Blue basalt",-152,"#ffca69",...Rt("flint",1),2.7],ribbon:[1,"Kite knots","Seafoam",-107,"#fff5ac",...Rt("ribbon",1),5.9],coral:[2,"Shell fans","Lagoon",-52,"#ffdbbe",...Rt("coral",1),3.9,"Reef orbit"],acorn:[2,"Oak scales","Mulberry",-68,"#d8ff8f",...Rt("acorn",1),2.6,"Amber orbit"],candle:[1,"Wax drops","Ice lantern",159,"#fff4af",...Rt("candle",1),4.6],squall:[2,"Gale chevrons","Rose thunder",91,"#fff575",...Rt("squall",1),3.4,"Voltage orbit"],glacier:[3,"Frost spires","Polar violet",72,"#dbffff",...Rt("glacier",1),2.9,"Rime crest"],orchid:[3,"Orchid masks","Sunset garden",-83,"#ffb4ef",...Rt("orchid",1),3.7,"Bloom crest"],comet:[4,"Meteor trails","Ghost fire",-153,"#ffe981",...Rt("comet",1),5.1,"Meteor crown"],eclipse:[4,"Moon sigils","Crimson dusk",105,"#ffe899",...Rt("eclipse",1),3.8,"Lunar crown"]}});var Id,Wr,c3,h3,u3,f3,Xh=He(()=>{Wh();Rd();Ld();Zh();Id=[["Nest",0,0],["Ember Den",30,0],["Tide Hall",35,1],["Root Grove",40,2],["Storm Spire",50,3],["Forge",60,4],["Watchtower",75,5]],Wr={identity:Hh,dailyTeam:{ember:[106,22],brook:[112,20],fern:[126,18]},collection:{pageSize:8,families:[{id:"first",name:"First Flight",members:["ember","brook","fern","kite"],coins:30,food:12},{id:"roots",name:"Sunlit Roots",members:["ember","fern","sunroot"],coins:30,food:14},{id:"shallows",name:"Reed Pool",members:["brook","puff","sprig"],coins:40,food:16},{id:"forge",name:"Ember Forge",members:["cinder","flint","candle"],coins:55,food:20},{id:"gale",name:"Wind Riders",members:["kite","ribbon","squall","skytide"],coins:65,food:24},{id:"reef",name:"Crystal Reef",members:["opal","coral","jade"],coins:75,food:28},{id:"bloom",name:"Old Canopy",members:["thicket","acorn","orchid"],coins:75,food:28},{id:"polar",name:"Polar Night",members:["aurora","glacier","eclipse"],coins:90,food:32},{id:"stars",name:"Star Seekers",members:["star","comet","jade","eclipse"],coins:120,food:40}]},journey:{week:Cd,levelXP:100,ranks:["Deckhand","Scout","Wayfinder","Cloud Rider","Navigator","Pathfinder","Sky Captain","Star Seeker","Windcaller","Windfarer"],chapters:[{title:"First Light",intro:"I\u2019m Mira. My compass went dark in the storm. Let\u2019s feed your crew and look for its first spark on Reed Beach.",tasks:[["beach","A spark in the sand","Win at Reed Beach.","wins",1,"map",40,20,0],["meal","A hungry friend","Feed any dragon one meal.","meals",1,"care",30,0,8],["farm","Roots in Tidehaven","Build a Farm on your island.","farms",1,"buildings",30,15,0]]},{title:"Ember Trail",intro:"That spark points inland. A warm den will keep our little ones safe while we search Ember Cave.",tasks:[["grow","Growing wings","Raise a dragon to level 2.","level",2,"care",30,0,12],["den","A roof for the crew","Build any elemental habitat.","dens",1,"buildings",30,25,0],["cave","Follow the embers","Clear the first three expeditions.","wins",3,"map",40,30,0]]},{title:"The Reef Bell",intro:"Hear that bell under the waves? Jadestream guards the second spark. Train at the Academy before taking on Mist Reef.",tasks:[["school","School on the shore","Build the Dragon Academy.","school",1,"buildings",30,20,0],["practice","A lesson in courage","Complete one Academy lesson.","lessons",1,"academy",40,0,16],["reef","Ring the bell","Defeat Jadestream at Mist Reef.","wins",4,"map",50,40,0]]},{title:"Through the Canopy",intro:"The compass points to a green flame. Claim Cinder Ridge and follow the old roots to Starflare\u2019s temple.",tasks:[["ridge","A wider horizon","Unlock Cinder Ridge.","ridge",1,"islands",40,35,0],["upgrade","Room to grow","Upgrade a building to level 2.","buildingLevel",2,"upgrade",40,0,18],["temple","The hidden flame","Defeat Starflare at Root Temple.","wins",8,"map",50,45,0]]},{title:"Northern Lights",intro:"We\u2019ve found a trail of stars above the trees. We need a strong flier to cross the clouds at Aurora Peak.",tasks:[["adult","A seasoned flier","Raise a dragon to level 12.","level",12,"care",40,0,24],["stars","Read the sky","Earn 18 campaign stars.","stars",18,"stars",50,40,0],["peak","Into Northsail","Reach and clear Aurora Peak.","wins",9,"map",50,50,0]]},{title:"The Last Beacon",intro:"One spark left. We\u2019ll need every lesson and the light from a hidden vault to guide Eclipsewing home.",tasks:[["scholar","All three arts","Clear all three Academy lessons.","lessons",3,"academy",50,0,30],["vault","Beyond the chart","Win any hidden trial.","trials",1,"trial",60,50,0],["beacon","Light the beacon","Win the Sky Guardian expedition.","wins",12,"map",70,60,0]]}],ending:"The compass shines again. Every dragon can follow its light home. Keep the helm, Keeper. The next chart is yours to draw.",side:[["pair","Two of a kind","Start a pair in the Nest.","pairs",1,"nest",30,15,0],["hatch","A little miracle","Hatch your first dragon.","hatched",1,"nest",40,0,20],["wild","Wild at heart","Hatch a Wild dragon.","wild",1,"wild",40,25,0],["friend","My favorite","Star a friend in the Sanctuary.","favorite",1,"sanctuary",20,0,8],["decor","Make it yours","Place a decoration.","decor",1,"decor",20,10,0],["twelve","A colorful crew","Discover 12 distinct species.","species",12,"book",50,35,0],["bay","The other shore","Unlock Petal Bay.","bay",1,"islands",50,45,0],["flock","Full flight","Raise three dragons to level 3.","flock",3,"care",50,0,25],["alltrials","Secrets of the isles","Win all three hidden trials.","trials",3,"trial",60,60,0]],honors:[["pilot","Reef Pilot","Win your first expedition.","wins",1,14,"#127e9b"],["bloom","Dawn Bloom","Reach Keeper level 2.","rank",2,10,"#bb4562"],["keeper","Nest Keeper","Hatch a dragon.","hatched",1,7,"#9254bc"],["sage","Academy Sage","Master all three lessons.","lessons",3,12,"#266cba"],["pioneer","Isle Pioneer","Reach Keeper level 5.","rank",5,0,"#149775"],["aurora","Aurora Rider","Reach Keeper level 7.","rank",7,2,"#ae5b2f"],["voyager","Sky Warden","Defeat Eclipsewing.","wins",12,8,"#813390"],["crown","Star Crown","Earn all 36 campaign stars.","stars",36,11,"#c98213"],["legend","Windfarer","Reach Keeper level 10.","rank",10,4,"#c43b28"],["elder","Dragon Elder","Raise a dragon to level 20.","level",20,9,"#008879"],["master","Eclipse Master","Complete all 12 Master expeditions.","master",12,3,"#534dba"],["zenith","Zenith","Earn all 36 Master stars.","masterStars",36,13,"#a95027"]]},genetics:{odds:{"00":[80,16,3,.9,.1],"01":[58,30,9,2.5,.5],"02":[30,40,25,4,1],"03":[20,35,30,12,3],"04":[10,25,35,22,8],11:[28,50,17,4,1],12:[14,40,35,9,2],13:[7,27,41,20,5],14:[3,17,37,33,10],22:[0,15,60,22,3],23:[0,9,41,42,8],24:[0,4,31,50,15],33:[0,0,20,65,15],34:[0,0,12,53,35],44:[0,0,5,35,60]},mutations:{"Alternate color":15,"Rare markings":8,"Special horns":5,"Unique wings":3,"Elemental aura":2,Albino:.5,Prismatic:.1},inheritancePoints:25,legendaryPoints:1,guaranteeAt:20,rewardStars:36,hpBonus:[0,2,4,6,8],atkBonus:[0,0,1,1,2],nicknameLimit:20},care:{beds:[1,2,3],secondHabitatWins:4,farmWins:[0,4,8],startFood:16,meals:4,serving:[4,6,8,10,12,14,16,18,21,24,27,30,34,38,42,46,50,54,60],yieldPercent:[100,125,150],crops:[{name:"Rubyberries",level:1,minutes:3,coins:0,food:8},{name:"Sungrain",level:2,minutes:10,coins:6,food:24},{name:"Moonplums",level:3,minutes:30,coins:15,food:48}]},land:{regions:[["Tidehaven",0,0,470,512],["Cinder Ridge",100,4,1250,276],["Petal Bay",180,8,1190,714]],millBonus:8,goods:[...Id.map((n,e)=>[...n,e===6?2:3,e===6?2:3,"Buildings",e]),["Market",25,0,3,2,"Buildings",9],["Windmill",55,2,3,3,"Buildings",16],["Dragon Fountain",30,1,2,2,"Decor",10],["Blossom Tree",15,0,2,2,"Decor",12],["Amethyst",20,2,2,2,"Decor",13],["Lantern",6,0,1,1,"Decor",14],["Garden Fence",8,0,2,1,"Decor",15],["Sun Guardian",120,8,3,3,"Decor",17],["Ancient Arch",45,3,3,2,"Decor",11],["Brush",10,0,2,2,"Obstacle",7],["Boulders",25,0,2,2,"Obstacle",8],["Ruins",50,0,2,2,"Obstacle",11],["Farm",25,0,3,3,"Buildings",18],["Dragon Academy",60,1,3,3,"Buildings",21]]},academy:{building:20,power:1,vitality:6,recovery:2,alternatives:{Fire:{technique:{name:"Smoke Screen",scale:1.02,weaken:.38,counters:1},skill:{name:"Phoenix Feather",scale:1.52,heal:19,expose:.18},ultimate:{name:"Forge Heart",scale:2.05,heal:26,weaken:.42,counters:2}},Water:{technique:{name:"Brine Fang",scale:1.2,expose:.12},skill:{name:"Riptide Spear",scale:1.83,expose:.27},ultimate:{name:"Tidal Lance",scale:2.49,expose:.32,refund:1}},Nature:{technique:{name:"Nectar Sip",scale:1.03,heal:12},skill:{name:"Snaring Vines",scale:1.48,freeze:!0},ultimate:{name:"Briar Storm",scale:2.36,burn:8,ticks:2,expose:.24}},Storm:{technique:{name:"Rain Charm",scale:1.04,heal:10},skill:{name:"Chain Spark",scale:1.56,burn:6,ticks:2,refund:1},ultimate:{name:"Thunder Ward",scale:2,freeze:!0,heal:19}}},student:{hp:100,atk:20},lessons:[{name:"Element Relay",objective:"Mark a rival, then trigger a combo with Tag Strike.",target:4,minTurns:4,hp:220,atk:10,focus:0},{name:"Break the Cage",objective:"Stop Briar Cage with your signature.",target:2,minTurns:2,hp:360,atk:14,focus:1},{name:"Final Blow",objective:"Knock out the rival with a direct ultimate.",target:5,minTurns:4,hp:80,atk:24,focus:0}]},phaseMs:1800*1e3,removal:{Kratt:10,Stein:25},plots:Id,buildStep:35,buildMax:3,hpBuff:6,atkBuff:2,shotMs:350,specialMs:590,powerInterval:3,powerScale:1.3,perfectFocus:2,duelHp:100,duelAtk:24,duelLimit:60,duelPoll:2200,growth:[1,5,12],evolutionMs:3e3,maxLevel:20,progression:{version:3,legacy:[1,5,8,12,15],firstFood:[8,12,20,36,42,52,66,86,88,100,116,156],replayFood:[12,14,16,20,22,24,26,30,32,36,40,48],suggested:[1,1,2,3,3,4,5,6,6,7,8,9],masterFirstCoins:120,masterReplayCoins:60,masterStarCoins:30,goals:{tag:"Use Tag Strike twice",guard:"Land a Perfect Guard",signature:"Cast two signatures",technique:"Use a technique",relay:"Switch the lead twice",ultimate:"Cast an ultimate",break:"Interrupt the guardian",survive:"Keep all three alive"}},mastery:{ranks:3,pointLevels:[2,7,12,15,20],fang:{title:"Sunfang",atk:2,threshold:.5,hunt:1.15,koFocus:1},scale:{title:"Tideguard",hp:12,bonusHeal:6,surviveHp:1},wing:{title:"Stormwing",startFocus:1,entryScale:.75,share:1}},advantageous:1.45,disadvantaged:.76,guardReduction:.42,guardHeal:8,precision:{sweepMs:1500,good:1.1,perfect:1.22,goodRadius:.17,perfectRadius:.075,centers:[.58,.71,.48,.63],feedbackMs:510},signatures:{ember:{kind:"Burning",burn:7,ticks:2},brook:{kind:"Frozen",freeze:!0},fern:{kind:"Mend",heal:20},kite:{kind:"Exposed",expose:.45},cinder:{kind:"Burning",burn:5,ticks:2,heal:7},opal:{kind:"Weakened",weaken:.3,counters:2,heal:6},thicket:{kind:"Weakened",weaken:.5,counters:2},aurora:{kind:"Exposed",expose:.25,refund:1},star:{kind:"Burning",burn:6,ticks:3},sunroot:{kind:"Mend",heal:14,refund:1},skytide:{kind:"Weakened",weaken:.35,counters:2,expose:.2},jade:{kind:"Frozen",freeze:!0,heal:6},puff:{kind:"Weakened",weaken:.65,counters:1,refund:1},sprig:{kind:"Mend",heal:12,expose:.3},flint:{kind:"Exposed",expose:.35,burn:6,ticks:1},ribbon:{kind:"Exposed",expose:.55},coral:{kind:"Mend",heal:24},acorn:{kind:"Weakened",weaken:.45,counters:1,heal:14},candle:{kind:"Burning",burn:9,ticks:1,refund:1},squall:{kind:"Weakened",weaken:.35,counters:3},glacier:{kind:"Frozen",freeze:!0,expose:.15},orchid:{kind:"Mend",heal:10,weaken:.25,counters:3},comet:{kind:"Burning",burn:12,ticks:1,expose:.25},eclipse:{kind:"Exposed",expose:.35,weaken:.5,counters:1}},abilities:{techniqueCost:1,ultimateCost:3,ultimateMs:820,techniques:{ember:{name:"Cinder Fang",scale:1.14,expose:.2},brook:{name:"Foam Guard",scale:1.06,weaken:.35,counters:1},fern:{name:"Briar Snare",scale:1.12,weaken:.25,counters:1},kite:{name:"Arc Needle",scale:1.1,burn:6,ticks:1},cinder:{name:"Copper Bash",scale:1.08,weaken:.3,counters:1},opal:{name:"Pearl Lance",scale:1.08,expose:.25},thicket:{name:"Thorn Toss",scale:1.16,expose:.15},aurora:{name:"Dawn Wind",scale:1.08,heal:9},star:{name:"Flare Lens",scale:1.04,expose:.28},sunroot:{name:"Solar Seed",scale:1.06,burn:4,ticks:2},skytide:{name:"Sail Cutter",scale:1.18,expose:.14},jade:{name:"Jade Coil",scale:1.12,weaken:.2,counters:2},puff:{name:"Dew Drop",scale:1.04,heal:12},sprig:{name:"Root Hook",scale:1.1,weaken:.3,counters:1},flint:{name:"Magma Bite",scale:1.12,burn:5,ticks:1},ribbon:{name:"Silk Current",scale:1.06,weaken:.22,counters:2},coral:{name:"Shell Echo",scale:1.1,expose:.23},acorn:{name:"Oak Spur",scale:1.08,expose:.24},candle:{name:"Lantern Kiss",scale:1.07,heal:10},squall:{name:"Wind Shear",scale:1.06,expose:.27},glacier:{name:"Ice Mirror",scale:1.1,heal:8},orchid:{name:"Petal Dart",scale:1.16,expose:.18},comet:{name:"Tail Sweep",scale:1.12,weaken:.27,counters:1},eclipse:{name:"Night Spark",scale:1.08,burn:5,ticks:2}},ultimates:{ember:{name:"Crown of Embers",scale:2.35,burn:10,ticks:2,expose:.2},brook:{name:"Winter Tide",scale:2.08,freeze:!0,heal:14},fern:{name:"Heart of the Grove",scale:2.12,heal:30,weaken:.35,counters:2},kite:{name:"Forked Horizon",scale:2.4,expose:.5,refund:1},cinder:{name:"Molten Aegis",scale:2.22,burn:8,ticks:2,weaken:.45,counters:1},opal:{name:"Moonlit Abyss",scale:2.2,weaken:.55,counters:2,heal:15},thicket:{name:"Ancient Grasp",scale:2.04,freeze:!0,expose:.38},aurora:{name:"Polar Tempest",scale:2.28,expose:.35,heal:18},star:{name:"Supernova",scale:2.48,burn:12,ticks:1,refund:1},sunroot:{name:"Solstice Bloom",scale:2.26,heal:25,refund:1},skytide:{name:"Eye of the Storm",scale:2.14,freeze:!0,expose:.28},jade:{name:"Emerald Maelstrom",scale:2.1,freeze:!0,weaken:.3,counters:2},puff:{name:"Fogbound Sea",scale:2.16,weaken:.6,counters:2,refund:1},sprig:{name:"Bramble Rush",scale:2.32,heal:16,expose:.34},flint:{name:"Caldera Crash",scale:2.36,expose:.4,burn:7,ticks:2},ribbon:{name:"Tempest Waltz",scale:2.3,expose:.6,weaken:.28,counters:1},coral:{name:"Song of the Deep",scale:2.06,heal:36,expose:.25},acorn:{name:"Ironwood Oath",scale:2.14,heal:24,weaken:.45,counters:2},candle:{name:"Everflame",scale:2.2,burn:9,ticks:3,heal:12},squall:{name:"Hurricane Fang",scale:2.34,weaken:.45,counters:2,refund:1},glacier:{name:"Absolute Zero",scale:2.02,freeze:!0,refund:1},orchid:{name:"Garden of Dreams",scale:2.08,freeze:!0,heal:15},comet:{name:"Orbital Blaze",scale:2.55,burn:10,ticks:1,expose:.16},eclipse:{name:"Total Eclipse",scale:2.24,expose:.5,weaken:.4,counters:2}},combos:{FireWater:{name:"Steam Burst",bonus:18},FireNature:{name:"Wildfire",burn:10,ticks:2},FireStorm:{name:"Thunderclap",expose:.55},NatureWater:{name:"Bloom",heal:24},StormWater:{name:"Static Surge",weaken:.5,counters:2},NatureStorm:{name:"Tailwind",refund:1,heal:8}}},tag:{bannerMs:500,cost:1,opener:.55,finisher:.85,knockoutFocus:1},focusMax:3,skillCost:2,skillMultiplier:1.72,switchReduction:.78,victoryBase:40,firstClearBonus:40,medalReward:20,scoreBase:1e3,scorePerTurn:22,scorePerHp:3,maxTurns:70,elements:["Fire","Water","Nature","Storm"],strong:{Fire:"Nature",Nature:"Storm",Storm:"Water",Water:"Fire"},dragons:[{id:"ember",name:"Embertail",element:"Fire",skill:"Solar Burst",color:"#ee8254",accent:"#ffcf6d",unlock:0,form:0},{id:"brook",name:"Reedwing",element:"Water",skill:"Tidal Wave",color:"#55beca",accent:"#a7f5e9",unlock:0,form:1},{id:"fern",name:"Mossback",element:"Nature",skill:"Primal Force",color:"#80b56a",accent:"#dbec9b",unlock:0,form:2},{id:"kite",name:"Galespark",element:"Storm",skill:"Thunder Trail",color:"#a89ce5",accent:"#ecdeff",unlock:1,form:3},{id:"cinder",name:"Copperhide",element:"Fire",skill:"Flame Crown",color:"#c56751",accent:"#ffd083",unlock:3,form:2},{id:"opal",name:"Pearlfin",element:"Water",skill:"Moon Current",color:"#668cd6",accent:"#d2f8ff",unlock:5,form:3},{id:"thicket",name:"Barkhorn",element:"Nature",skill:"Giant Root",color:"#557e62",accent:"#c8f3a1",unlock:7,form:0},{id:"aurora",name:"Northsail",element:"Storm",skill:"Sky Rift",color:"#9775c8",accent:"#ffb9ec",unlock:9,form:1},{id:"star",name:"Starflare",element:"Fire",skill:"Starfall",color:"#ef9c6a",accent:"#fff5ba",unlock:12,form:3},{id:"sunroot",name:"Sunroot",element:"Nature",skill:"Sun Bloom",color:"#dbab67",accent:"#edecaa",unlock:0,form:2,recipe:["ember","fern"]},{id:"skytide",name:"Skytide",element:"Storm",skill:"Cloudburst",color:"#78b7d6",accent:"#e0c6ff",unlock:6,form:1,recipe:["brook","kite"]},{id:"jade",name:"Jadestream",element:"Water",skill:"Jade Flood",color:"#53bca0",accent:"#d8ffbb",unlock:10,form:0,recipe:["fern","opal"]},{id:"puff",name:"Mistpuff",element:"Water",skill:"Bubble Barrage",color:"#62cdc9",accent:"#d0ffff",unlock:0,form:1,recipe:["ember","brook"],lore:"Mistpuff carries fresh rain in its cheeks and sneezes tiny clouds when startled."},{id:"sprig",name:"Sprigstep",element:"Nature",skill:"Briar Leap",color:"#70cb9a",accent:"#dcffab",unlock:1,form:2,recipe:["brook","fern"],lore:"A trail of curled ferns marks every shortcut Sprigstep takes through the woods."},{id:"flint",name:"Flintjaw",element:"Fire",skill:"Basalt Break",color:"#e57848",accent:"#ffba6a",unlock:3,form:0,recipe:["ember","cinder"],lore:"Flintjaw taps its heavy tail against the cliffs to hear where the lava runs."},{id:"ribbon",name:"Ribbonbolt",element:"Storm",skill:"Static Spiral",color:"#b98ee4",accent:"#ffe7ff",unlock:2,form:3,recipe:["ember","kite"],lore:"Sailors watch its fluttering horns to spot a change of wind before the sails turn."},{id:"coral",name:"Coralbell",element:"Water",skill:"Reef Chime",color:"#5f8cdb",accent:"#ffaea7",unlock:5,form:1,recipe:["brook","opal"],lore:"The shell on its tail rings at low tide to guide stranded reef fish home."},{id:"acorn",name:"Acornshield",element:"Nature",skill:"Oakwall Roll",color:"#ab6939",accent:"#cded75",unlock:7,form:2,recipe:["fern","thicket"],lore:"Acornshield curls around fallen seeds until their first roots take hold."},{id:"candle",name:"Candlewick",element:"Fire",skill:"Wick Flare",color:"#eaa447",accent:"#fff1bc",unlock:4,form:0,recipe:["cinder","fern"],lore:"On foggy nights Candlewick perches on the pier and lights the last boat in."},{id:"squall",name:"Squallfin",element:"Storm",skill:"Gale Sweep",color:"#6168ba",accent:"#fff382",unlock:6,form:3,recipe:["kite","cinder"],lore:"One sweep of its fins parts a rainstorm just long enough for the gulls to pass."},{id:"glacier",name:"Glacierune",element:"Water",skill:"Crystal Surge",color:"#85bde5",accent:"#e3ffff",unlock:9,form:1,recipe:["opal","aurora"],lore:"Each winter a new blue line freezes into its crest, recording the coldest night."},{id:"orchid",name:"Orchidveil",element:"Nature",skill:"Petal Veil",color:"#53b897",accent:"#ff9dde",unlock:8,form:2,recipe:["thicket","opal"],lore:"When its frill opens at dusk, moths gather to dance in the perfumed air."},{id:"comet",name:"Cometmane",element:"Fire",skill:"Meteor Pounce",color:"#ed5355",accent:"#ffe88b",unlock:12,form:0,recipe:["star","cinder"],lore:"Its fiery mane sheds gold sparks that drift over Tidehaven like a shower of stars."},{id:"eclipse",name:"Eclipsewing",element:"Storm",skill:"Midnight Arc",color:"#625faa",accent:"#ffdd76",unlock:11,form:3,recipe:["aurora","kite"],lore:"At midnight it stretches its wings across the bay and traces lost constellations."}].map(n=>({...n,...Gh(n.id)})),atlas:{starsToReveal:6,trialFood:30,miniHp:12,miniAtk:2,bossHp:24,bossAtk:3,ward:.65,rootGuard:.8,stormFury:1.18},encounters:{threshold:.7,repeat:3,expose:.25,surgeMs:650,guardians:{ward:{name:"Riptide",window:1,scale:1.45,drain:1,hint:"Guard",element:"Water"},root:{name:"Briar Cage",window:2,scale:1.35,restore:10,hint:"Skill or Tag on Starflare",element:"Nature"},fury:{name:"Nightfall",window:1,scale:1.55,hint:"Switch or Tag",element:"Storm"}}},trials:[{name:"Sunken Vault",region:"Tidehaven",foes:["coral","puff","skytide"],hp:98,atk:24,target:15,boss:2,trial:0,coins:100},{name:"Thorn Maze",region:"Mosscrest",foes:["acorn","sunroot","orchid"],hp:175,atk:34,target:20,boss:2,trial:1,coins:160},{name:"Midnight Rift",region:"Northsail",foes:["glacier","squall","comet"],hp:245,atk:45,target:25,boss:2,trial:2,coins:220}],masterStages:[["Glasswater","puff sprig flint",218,43,22,10,60,156,"tag"],["Thunder Bay","aurora ribbon coral",226,45,23,10,66,182,"guard"],["Ashen Keep","candle jade cinder",231,46,25,11,72,208,"signature","mini"],["Tidal Crown","opal comet jade",250,47,24,12,80,234,"break","ward"],["Thornwatch","orchid acorn kite",256,49,25,12,86,254,"technique"],["Moon Garden","coral ember thicket",268,50,26,13,94,280,"relay"],["Blazing Grove","sunroot squall glacier",279,51,27,14,100,304,"ultimate","mini"],["Solar Thorn","ribbon opal star",290,52,27,15,108,336,"break","root"],["Frostline","glacier sprig squall",298,53,27,15,116,358,"signature"],["Falling Stars","star comet candle",300,55,26,16,124,390,"survive"],["Storm Citadel","skytide fern aurora",314,57,29,17,132,414,"tag","mini"],["Last Eclipse","jade star eclipse",326,59,30,18,148,480,"break","fury"]].map(([n,e,t,i,r,s,o,a,c,l],h)=>({name:n,foes:e.split(" "),hp:t,atk:i,target:r,level:s,food:o,firstFood:a,goal:c,master:h,region:["Tidehaven","Mosscrest","Northsail"][Math.floor(h/4)],...l?{trait:l,boss:2}:{}})),stages:[{name:"Reed Beach",region:"Tidehaven",foes:["brook","fern","ember"],hp:25,atk:15,target:7},{name:"Wind Pass",region:"Tidehaven",foes:["kite","fern","puff"],hp:53,atk:16,target:12},{name:"Ember Cave",boss:2,trait:"mini",region:"Tidehaven",foes:["ember","fern","flint"],hp:68,atk:21,target:13},{name:"Mist Reef",boss:2,trait:"ward",region:"Tidehaven",foes:["brook","kite","jade"],hp:86,atk:25,target:16},{name:"Verdant Ridge",region:"Mosscrest",foes:["fern","cinder","ribbon"],hp:102,atk:26,target:17},{name:"Pearl Strait",region:"Mosscrest",foes:["opal","kite","ember"],hp:123,atk:28,target:19},{name:"Scorched Woods",boss:2,trait:"mini",region:"Mosscrest",foes:["cinder","thicket","brook"],hp:144,atk:31,target:20},{name:"Root Temple",boss:2,trait:"root",region:"Mosscrest",foes:["thicket","fern","star"],hp:166,atk:34,target:22},{name:"Aurora Peak",region:"Northsail",foes:["aurora","kite","cinder"],hp:178,atk:36,target:22},{name:"Moon Lake",region:"Northsail",foes:["opal","aurora","thicket"],hp:197,atk:39,target:24},{name:"Stargate",boss:2,trait:"mini",region:"Northsail",foes:["star","opal","cinder"],hp:218,atk:43,target:25},{name:"Sky Guardian",boss:2,trait:"fury",region:"Northsail",foes:["thicket","aurora","eclipse"],hp:241,atk:46,target:27}]},c3=Wr.genetics,h3=Wr.mastery,u3=Wr.abilities,f3=Wr.academy});var Bo,Yg,kd,vt,Ot,Yh=He(()=>{Xh();Zh();Wh();Bo=Object.freeze([...Pd]),Yg={voltclaw:["Voltclaw",0,"Assassin","Forked Spark","Live Current","The first hit deals 12% more damage."],ashdrift:["Ashdrift",0,"Controller","Drifting Haze","Soft Landing","Reduce the first hit taken by 10%."],cinderwing:["Cinderwing",1,"Bruiser","Coal Fan","Afterburn","A successful spell leaves a 4 HP burn for two turns."],duskfire:["Duskfire",2,"Mage","Black Flame","Last Light","Spells deal 18% more damage against a burning target."],nightveil:["Nightveil",0,"Controller","Ghostlight","Cold Shadow","Reduce incoming spell damage by 10%."],wraith:["Wraith",3,"Controller","Veil of Mists","Fade Away","The first strike below half health deals 40% less damage."],sunburst:["Sunburst",2,"Mage","Arc Flash","Solar Flare","A full focus bar boosts spell damage by 18%."],tempest:["Tempest",2,"Controller","Charged Cloud","Static Fog","A marked rival deals 18% less damage."],nightbolt:["Nightbolt",3,"Assassin","Silent Bolt","Night Hunt","Deal 24% more damage to a rival below half health."],brine:["Brinespark",1,"Healer","Salt Surge","Conductivity","When a spell lands, restore 8 HP to the weakest ally."],briar:["Briarthorn",2,"Tank","Thorn Ward","Backlash","Reflect 8 HP on the first direct hit each turn."],umbra:["Umbracrown",4,"Mage","Total Eclipse","Crown of Dusk","Spells against marked foes deal 25% more damage and restore 12 HP."],dew:["Dewdrop",0,"Healer","Dew Kiss","First Sip","The first heal on a wounded ally restores 5 extra HP."],soot:["Sootpaw",0,"Bruiser","Cinder Swipe","Warm Pads","Striking a burning rival restores 4 HP."],thimble:["Thimblethorn",1,"Tank","Burr Wall","Snag","The first rival to strike this dragon loses 6 HP."],glass:["Glasswing",1,"Assassin","Prism Cut","Fine Edge","Strikes deal 15% more damage to rivals at full HP."],nettle:["Nettlespark",1,"Bruiser","Stinging Lash","Static Barbs","After taking a spell hit, the next strike deals 9 extra damage."],moth:["Sunmoth",2,"Mage","Lantern Dust","Sunspots","Spells against marked rivals restore 10 focus."],bell:["Bellfrost",2,"Healer","Chime of Ice","Clear Note","Healing a marked ally also removes the mark."],hook:["Galehook",2,"Assassin","Scythe Dive","Crosswind","The first strike after switching in deals 20% more damage."],fox:["Foxfire",2,"Controller","Phantom Trail","Decoy","The first time a rival marks this dragon, that rival is also marked."],amber:["Amberkeep",3,"Tank","Resin Guard","Hardening","Each hit taken reduces the next hit by 5%, up to 20%. Switching out resets the reduction."],lace:["Moonlace",3,"Healer","Silver Thread","Moon Pool","Healing another dragon also restores 12 HP to Moonlace."],rime:["Rimefang",3,"Bruiser","Hail Bite","Cold Snap","The first strike below half HP deals 24 extra damage."],dawn:["Dawnchorus",4,"Healer","Morning Song","First Light","Once per battle, when an ally falls below half HP and survives, restore 25 HP to that ally."],solstice:["Solstice",4,"Tank","Sunwheel","Longest Day","Once per battle, a hit that would knock out Solstice leaves it at 1 HP."]},kd=[["ember","Fire",106,"","Banked heat","Attack","One of the two flame keepers in your first nest."],["brook","Water",103,"","River sense","HP","A spring healer in your first nest."],["fern","Nature",110,"","Thick hide","HP","A guardian from the first grove in your nest."],["voltclaw","Electric",108,"","Quick paws","Attack","The striped hunter in your first nest."],["ashdrift","Smoke",104,"ember brook","Soft wings","HP","Cool a flame with river water. Catch the smoke before it clears."],["cinderwing","Fire Smoke",133,"ember ember","Hot ash","Attack","Bring together two different Embertails. One flame smoulders inside the other."],["duskfire","Fire Dark",159,"ember cinderwing","Night sight","Attack","Return the smoky flame to a pure flame. The embers turn black."],["nightveil","Dark",111,"ashdrift duskfire","Silent flight","Attack","Let pure smoke smother the last light in a black flame."],["wraith","Smoke Dark",198,"ashdrift nightveil","Mist walker","HP","Give the drifting smoke a shadow of its own."],["sunburst","Fire Electric",163,"ember voltclaw","Superheated","Attack","Send a striped hunter\u2019s spark through a living flame."],["tempest","Smoke Electric",155,"ashdrift voltclaw","Cloud runner","Attack","Charge a cloud of pure smoke with the striped hunter."],["nightbolt","Dark Electric",202,"nightveil voltclaw","Silent strike","Attack","Send a spark through the blue ghost flame of the night."],["brine","Water Electric",129,"brook voltclaw","Salt scales","HP","A river healer and a striped hunter cross paths in the surf."],["briar","Nature Dark",166,"fern nightveil","Barbed hide","HP","Grow thorns where the forest meets the blue ghost flame."],["umbra","Dark Smoke Electric",248,"wraith nightbolt","Eclipse bearer","Attack","Bind the ghost of the mist to the lightning that hunts after dusk."],["kite","Storm",131,"brook tempest","Tailwind","Attack","Rain falls when a river meets a charged cloud. Follow the wind."],["cinder","Fire Earth",139,"ember ashdrift","Copper scales","HP","Temper glowing ash in the heat of an Embertail."],["opal","Water Light",161,"brook brine","Pearl scales","HP","Let a river healer wash the salt from a charged pearl."],["thicket","Nature Earth",165,"fern sunroot","Rooted","HP","Return the sun-warmed roots to the first grove to grow a horned oak."],["aurora","Storm Light",207,"kite opal","Polar wind","Attack","Carry the light of a pearl into a thundercloud."],["star","Fire Light",246,"sunburst aurora","Starlight","Attack","Bring the sun\u2019s electric flare to the northern lights."],["sunroot","Nature Fire",134,"ember fern","Sun fed","HP","Warm the forest guardian with a little living fire."],["skytide","Water Storm",194,"brook kite","Rain caller","HP","Lift river water on the wings of a storm."],["jade","Water Nature",242,"brook orchid","Jade scales","HP","Bathe the dusk orchid in the first river until its scales turn to jade."],["puff","Water Smoke",105,"brook ashdrift","Bubble breath","Attack","Send smoke back over the river until it becomes a fine mist."],["sprig","Nature Water",108,"brook fern","Spring step","Attack","Water the first grove to wake its smallest sprout."],["flint","Earth Fire",137,"ember cinder","Basalt hide","HP","Heat the copper guardian in a pure flame until the rocks split."],["ribbon","Storm Fire",132,"ember kite","Wind dancer","Attack","Let the storm catch a flame and pull it into a ribbon."],["coral","Water Light",158,"brook opal","Reef call","HP","A river healer can make a moon pearl ring like a bell."],["acorn","Nature Earth",164,"fern thicket","Oak plates","HP","Bring the horned oak back to its first grove for shelter."],["candle","Fire Nature",130,"cinder fern","Wax coat","HP","A copper spark and leaves can keep a tiny flame alive."],["squall","Storm Earth",168,"kite cinder","Gust rider","Attack","Let a storm catch the edge of a copper shell."],["glacier","Ice Light",199,"opal aurora","Glacial shell","HP","Chill a moon pearl under the northern lights."],["orchid","Nature Light",201,"thicket opal","Night bloom","HP","A horned tree flowers when a moon pearl opens."],["comet","Fire Earth Light",252,"star cinder","Meteor core","Attack","Wrap a burning star in copper and cast it across the sky."],["eclipse","Storm Dark Light",255,"aurora kite","Night sky","HP","Fold the northern lights back into their first storm."],["dew","Water Nature",103,"sprig puff","Morning mist","HP","Catch a bead of river mist on the smallest sprout."],["soot","Fire Smoke",110,"candle ashdrift","Coal paws","Attack","Blow a soft cloud of ash over a tiny candle flame."],["thimble","Nature Earth",135,"acorn sprig","Burr shell","HP","Tuck a sprout under the round shield of an acorn."],["glass","Ice Earth",138,"flint glacier","Obsidian edge","Attack","Strike a flint against a glacier to cut a wing of glass."],["nettle","Nature Electric",131,"briar voltclaw","Prickly vines","Attack","Send the striped hunter\u2019s spark down a thorny briar."],["moth","Light Nature",157,"dew candle","Sun dust","Attack","A dewdrop catches a candle\u2019s glow. Something stirs in the leaves."],["bell","Water Ice",160,"coral glass","Frozen chime","HP","Ring a coral bell with the edge of a glass wing."],["hook","Storm Fire",166,"ribbon squall","Hooked tail","Attack","Let a squall curl a bright ribbon into a hook."],["fox","Smoke Dark",162,"soot nightveil","False trail","HP","Follow sooty paw prints into the night veil. Three lights lead you astray."],["amber","Earth Nature Electric",204,"thimble nettle","Amber plates","HP","Seal a stinging nettle in the resin of a thimble-shaped burr."],["lace","Light Dark",196,"moth fox","Silk mantle","HP","Guide a sunlit moth towards the fox\u2019s three ghost lights."],["rime","Ice Storm",206,"bell hook","Frost bite","Attack","Swing a frozen bell from the hook of a gale. Listen for the crack of hail."],["dawn","Nature Light",244,"lace amber","Song feathers","HP","Drape moonlit lace over an amber keep. The first note wakes the forest."],["solstice","Ice Light Storm",254,"dawn rime","Sun disc","HP","Let the dawn chorus reach the fangs of winter. The sun holds still above the ice."]],vt=Object.freeze(kd.map(n=>n[0])),Ot=Object.freeze(Object.fromEntries(kd.map(([n,e,t,i,r,s,o],a)=>{let c=Wr.dragons.find(S=>S.id===n),[l,h,f,d,p,m]=c?[c.name,qh[n][0],c.role,c.skill,c.passive.name,Ed(n)]:Yg[n],y=Object.freeze(i?i.split(" "):[]),g=Object.freeze(e.split(" ")),u={Tank:.69,Bruiser:.57,Controller:.53,Mage:.41,Healer:.54,Assassin:.35}[f],v=(h+1)*(s==="HP"?4:1),b=Math.round(2*t*u)+(s==="HP"?v:0),x=Math.round(t*(1-u)/2)+(s==="Attack"?v:0);return[n,Object.freeze({id:n,no:a+1,name:l,tier:h,rarity:Bo[h],elements:g,role:f,skill:d,trait:r,traitStat:s,traitBonus:v,passive:p,effect:m,power:t,hp:b,attack:x,parents:y,hint:o})]})))});var Oo=He(()=>{Yh()});var mr,Qh=He(()=>{mr={sunburst:[["voltclaw","play","day","Voltclaw bats a spark across a sunlit rock. Can you catch it?"],["ember","fly","day","High in the blue sky, a second sun slips under Embertail\u2019s wing."]],tempest:[["ashdrift","fly","rain","Ashdrift loops through a rain cloud. A low growl follows every turn."],["nightbolt","play","night","By moonlight Nightbolt starts a game of thunder. The growl answers."]],brine:[["voltclaw","play","rain","Splash with Voltclaw in the rain. A little spark skips from wave to wave."]],briar:[["fern","play","dusk","At sunset Mossback rolls a seed into the shadows. Roll it back."],["nightveil","fly","rain","Nightveil soars above the rain. A trail of thorns grows from the seed."]],kite:[["nightbolt","fly","rain","Ride the rain with Nightbolt. A forked tail steers against the wind."]],cinder:[["cinderwing","play","dusk","Play a tapping game with Cinderwing at dusk. A copper shell taps back."]],opal:[["brook","play","night","Play marbles with Reedwing by moonlight. One rolls away against the tide."],["wraith","fly","dusk","Soar with Wraith at sunset. A pink fin carries the lost marble out to sea."]],thicket:[["fern","play","day","Mossback drums on a sunny stump. Join in and feel the roots stir."],["umbra","play","rain","Splash the roots with Umbracrown in the rain. Two little antlers rise."]],aurora:[["duskfire","fly","night","Duskfire glides under the stars. A green ribbon trails from the north."],["nightveil","play","dusk","At sunset, Nightveil catches one end of the ribbon. Tug the other."],["umbra","fly","dusk","Ride the last rays with Umbracrown. The ribbon unfolds into a sail."]],star:[["ember","fly","night","Embertail races the moon across the sky. One star falls behind."],["voltclaw","play","night","Voltclaw juggles the fallen star in the dark. A red tip begins to glow."],["cinderwing","fly","day","Fly with Cinderwing in full sunlight. The red star casts a winged shadow."]],sunroot:[["ember","play","rain","Join Embertail\u2019s puddle game in the rain. A warm root curls around a claw."]],skytide:[["brook","fly","dusk","Reedwing climbs at sunset. A stream rises from the sea in a perfect arc."],["wraith","play","rain","Wraith skips stones up the stream in the rain. Try for three skips."],["nightbolt","fly","day","From high above, Nightbolt sees a sunlit tide breaking across the clouds."]],jade:[["fern","fly","dusk","Glide over the river with Mossback at dusk. A flower floats upstream."],["brook","play","day","Reedwing nudges the flower into a sunny pool. Chase the green ripples."],["ashdrift","fly","night","In the moonlight, Ashdrift circles a green scale as wide as a lily pad."]],puff:[["ashdrift","play","rain","Play hide-and-seek with Ashdrift in the rain. A wisp of mist sneezes."]],sprig:[["brook","play","rain","Reedwing hops over puddles in the rain. Tiny leaves hop along behind."]],flint:[["ember","play","dusk","At sunset, Embertail bowls a hot pebble down the slope. Something bites it."]],ribbon:[["duskfire","fly","rain","Climb with Duskfire through the rain. A loose flame twists into a bow."]],coral:[["brook","play","dusk","Reedwing taps a hollow shell at sunset. Try the next note."],["wraith","fly","night","Wraith glides over the moonlit reef. The tune rises from a coral arch."]],acorn:[["fern","fly","rain","Fly beside Mossback in the rain. One little oak cap stays dry."],["nightveil","play","day","In the sunshine, Nightveil spins the cap like a top. A nose peeks out."]],candle:[["cinderwing","play","night","Cinderwing plays peekaboo by moonlight. A flame blinks between two leaves."]],squall:[["voltclaw","fly","rain","Race Voltclaw through the rain. A brass glint tumbles out of the clouds."],["cinderwing","play","rain","In a rainy game of tag, Cinderwing corners the glint. It sprouts fins."]],glacier:[["umbra","play","night","Spin a pearl with Umbracrown by moonlight. A tiny snowflake forms inside."],["wraith","fly","rain","Wraith climbs through the rain. Each drop freezes as the pearl passes."],["ashdrift","fly","day","Fly into the sun with Ashdrift. Blue letters shine inside the ice."]],orchid:[["fern","play","night","Under the stars, Mossback plays a lullaby on a leaf. A bud opens."],["nightveil","fly","dusk","Follow Nightveil over the treetops at sunset. Petals drift uphill."],["duskfire","play","day","Duskfire catches a petal in the sunshine. Two bright eyes open behind it."]],comet:[["cinderwing","fly","night","Cinderwing takes to the night sky. A copper ring spins around a star."],["ember","play","night","Play leapfrog with Embertail by moonlight. A mane slips through the ring."],["nightbolt","fly","dusk","Nightbolt streaks across the sunset. A second fiery trail keeps pace."]],eclipse:[["nightbolt","fly","night","Nightbolt glides past the moon. A dark feather drifts into the clouds."],["duskfire","play","rain","Chase the feather with Duskfire in the rain. It swallows every glint."],["umbra","fly","day","Umbracrown climbs into the sunlight. For a heartbeat, the sky goes dark."]],dew:[["brook","fly","day","Soar with Reedwing in sunshine. A bead of mist waves from a leaf below."]],soot:[["ashdrift","play","dusk","Join Ashdrift\u2019s game of tag at sunset. A trail of sooty prints joins in."]],thimble:[["fern","fly","day","Fly above the sunlit grove with Mossback. A sprout in a spiky cap salutes."]],glass:[["wraith","play","day","In sunlight, Wraith bounces a beam off the ice. A clear wing splits it."]],nettle:[["voltclaw","fly","day","Voltclaw swoops over sunlit nettles. One thorn throws a spark back."]],moth:[["ashdrift","play","day","In the sunshine, Ashdrift bats a bead of mist skyward. Gold dust spills out."],["duskfire","fly","dusk","Duskfire rides a golden cloud at sunset. Two soft wings beat inside."]],bell:[["wraith","play","dusk","Play a tune on the reef with Wraith at dusk. The last note hangs in the air."],["brook","fly","night","Fly with Reedwing under the moon. The note turns to ice above the reef."]],hook:[["ember","fly","rain","Embertail dives through the rain. The wind curls a flame into a hook."],["nightbolt","play","dusk","At sunset, Nightbolt starts a tug of war. The hook pulls back."]],fox:[["nightveil","play","rain","Play hide-and-seek with Nightveil in the rain. Three lights leave paw prints."],["ashdrift","play","night","Ashdrift chases three lights by moonlight. They vanish into a single tail."]],amber:[["voltclaw","play","dusk","Voltclaw flicks a thorn at sunset. It sticks in a drop of golden sap."],["cinderwing","fly","rain","Cinderwing circles the sap in the rain. A small tower rises around it."],["umbra","play","day","Play a knocking game with Umbracrown in the sun. A golden guard answers."]],lace:[["duskfire","play","night","Duskfire plays a string game by moonlight. Three lights dance on the thread."],["nightveil","fly","day","Nightveil glides through sunlight. The thread casts a net of tiny shadows."],["ember","fly","dusk","Soar beside Embertail at dusk. The net lifts on wings of silver thread."]],rime:[["umbra","fly","rain","Umbracrown flies through the rain. An icy chime swings from a curved claw."],["nightbolt","play","day","In the sun, Nightbolt bats a hailstone at the chime. A crack runs across it."],["voltclaw","fly","night","Voltclaw climbs into the starry sky. Two fangs gleam through the crack."]],dawn:[["nightveil","play","night","Nightveil tosses a silver veil over a tower by moonlight. A note rings out."],["fern","fly","night","Mossback glides under the stars. Branches echo the note one by one."],["cinderwing","fly","dusk","At dusk Cinderwing rises above the trees. A single throat sings every note."]],solstice:[["duskfire","fly","day","Duskfire soars through sunshine. A soft song drifts from a wall of ice."],["umbra","play","dusk","Play the tune with Umbracrown on the ice at dusk. The setting sun stops."],["wraith","fly","day","Wraith wheels in bright daylight. Beneath the still sun, winter takes wing."]]}});function jh(n,e){let t=[],i=new Set;function r(s){!vt.includes(s)||i.has(s)||en(n,s)||(i.add(s),Ht(s)&&Ot[s].parents.forEach(r),t.push(s))}return r(e),t}function ci(n){let e=jh(n,n.seek)[0];if(!e)return null;if(!Ht(e))return{id:e,host:e,step:0,steps:1};let t=n.traces[e]||0,[i,r,s,o]=mr[e][t];return{id:e,step:t,host:i,action:r,sky:s,clue:o,steps:mr[e].length}}function Dd(n,e){if(n.traces={},e?.traces&&typeof e.traces=="object"){let i=function(r){if(!Ht(r)||t.has(r))return;t.add(r);let s=e.traces[r];!Number.isInteger(s)||s<1||s>mr[r].length||(Ot[r].parents.forEach(i),Jh(n,r)&&(n.traces[r]=s))},t=new Set;vt.forEach(i)}return n.seek=vt.includes(e?.seek)&&!en(n,e.seek)?e.seek:null,n.cover=en(n,e?.cover)?e.cover:null,n}function Fd(n,e){if(e?.event==="seek"&&(e.value===null||vt.includes(e.value)&&!en(n,e.value))&&(n.seek=e.value),e?.event==="cover"&&(e.value===null||en(n,e.value))&&(n.cover=e.value),!n.seek||!["play","fly"].includes(e?.event))return;let t=ci(n);t?.action===e.event&&t.host===e.id&&t.sky===e.sky&&(n.sky==="auto"||e.sky===n.sky)&&(n.traces[t.id]=t.step+1)}var Ht,en,Es,Jh,zo=He(()=>{Yh();Qh();Ht=n=>Object.hasOwn(mr,n),en=(n,e)=>vt.includes(e)&&(Ht(e)?n.traces?.[e]===mr[e].length:n.book[e]===2),Es=n=>vt.filter(e=>en(n,e)).length,Jh=(n,e)=>vt.includes(e)&&(!Ht(e)||Ot[e].parents.every(t=>en(n,t)))});function tl(n){let e={};for(let r of Tn)[1,2].includes(n?.book?.[r])&&(e[r]=n.book[r]);let t=Dd({book:e,lodge:Nd(e,n?.lodge)?n.lodge:null,fave:Tn.includes(n?.fave)?n.fave:null,sky:el.includes(n?.sky)?n.sky:"auto"},n),i=Td(n?.charts,r=>en(t,r));return i&&(t.charts=i),t}function Ud(n,e,t=Date.now()){let i=tl(n),r=e?.id;if(Fd(i,e),Ad(i,e,c=>en(i,c),t),e?.event==="sky"&&el.includes(e.value)&&(i.sky=e.value),e?.event==="fave"&&(r===null||Tn.includes(r))&&(i.fave=r),e?.event==="lodge"&&(e.value===null||Nd(i.book,e.value))&&(i.lodge=e.value),!Tn.includes(r))return i;let[s,o,a]=Zn[r];return e.event==="feed"&&s===e.value&&!i.book[r]&&(i.book[r]=1),i.book[r]===1&&e.event===o&&a===e.sky&&(i.sky==="auto"||i.sky===a)&&(i.book[r]=2),en(i,i.seek)&&(i.seek=null),i}var Zn,Tn,Yn,el,Vo,Nd,$h,gr,nl=He(()=>{Vh();zo();Zn={ember:["berry","play","day","Sniffs out red fruit even under a pile of leaves.","Chases the bright flecks in the waterfall."],brook:["pear","fly","rain","Waits for a green pear to drift downstream.","Skims the rain with the tips of those fins."],fern:["pear","play","rain","Follows the scent of pear blossoms.","Splashes in the puddles beneath the roots."],voltclaw:["sun","fly","dusk","Pounces on anything shaped like a small sun.","Leaves a gold trail in the last rays of light."],ashdrift:["berry","fly","dusk","Tints the smoke pink with crushed berries.","Weaves a ribbon of smoke through the sunset."],cinderwing:["sun","play","day","Roasts golden fruit on a warm stone.","Loves a game of catch on a sunny afternoon."],duskfire:["berry","play","dusk","A tiny red seed is stuck to one claw.","Tosses embers up to meet the setting sun."],nightveil:["pear","fly","night","Collects green fruit in a hollow log.","Hides among the stars as the moon rises."],wraith:["berry","play","night","A trail of red juice leads to the spring.","Paints ghostly rings in the moonlight."],nightbolt:["sun","play","rain","Sparks fly when a golden fruit rolls by.","Plays between the raindrops, quick as a flash."],umbra:["pear","fly","night","Saves the last green pear for a friend.","Unfurls a crown of stars above the dark sea."]},Tn=Object.keys(Zn),Yn={fire:{name:"Ember Hollow",members:["ember","cinderwing","ashdrift","duskfire"],gift:"Ember lanterns"},tide:{name:"Pearl Lagoon",members:["brook","wraith"],gift:"Pearl fountain"},grove:{name:"Bloomwood",members:["fern"],gift:"Blossom trail"},star:{name:"Moonspire",members:["nightveil","voltclaw","nightbolt","umbra"],gift:"Moon crystals"}},el=["auto","day","dusk","night","rain"],Vo={beach:"Sandy Cove",west:"Palm Point",east:"Pearl Bluff"},Nd=(n,e)=>Object.values(n).includes(2)&&Object.keys(Vo).includes(e);$h=(n,e)=>Yn[e].members.filter(t=>n.book[t]===2).length,gr=(n,e)=>$h(n,e)===Yn[e].members.length});function il(n){return Bd[n][0]}function Od(n,e){let t=f=>n.getObjectByName(f),i=t("Head"),r=t("Jaw"),s=t("Tail swivel"),o=t("Wick"),a=t("Right wing"),c=t("Left wing"),l=[t("Left eyelid"),t("Right eyelid")],[,...h]=Bd[e];return h.push(Jg),(f,d)=>{if(d<=0||d>=1)return;let p=d*100,m=Qg,y=0;for(;h[y][0]<p;)m=h[y++];let g=h[y],u=(p-m[0])/(g[0]-m[0]),v=u*u*(3-2*u),b=f==="idle",A=b?1:f==="strike"?.42*Math.max(0,1-d/.43):f==="flight"?.3:.24,T=w=>(m[w]+(g[w]-m[w])*v)*jg*A;if(i.rotation.z+=T(1),i.rotation.y-=T(2),i.rotation.x+=T(3),b){r.rotation.z-=T(4);let w=(m[8]??0)*(1-v)+(g[8]??0)*v;for(let P of l)P.scale.y*=1-w}let R=T(5),M=T(6);a.rotation.y+=R,c.rotation.y-=M,a.rotation.z-=R*.35,c.rotation.z-=M*.35;let _=T(7);s.rotation.y+=_,o.rotation.x+=_*.39}}var Bd,Qg,Jg,jg,Kh=He(()=>{Bd={ember:["Lifts its chin for two little puffs of heat.",[16,-6,4,0,0,1,1,-5],[28,9,6,1,9,13,13,7],[40,0,6,1,0,5,5,4],[49,6,5,0,6,10,10,8],[70,1,2,0,0,0,0,-3]],brook:["Tests the current with one wing, then the other.",[21,-5,9,6,0,18,2,-7],[41,-8,0,0,0,6,5,1],[63,-4,-9,-6,0,2,18,9],[84,3,-3,-1,0,2,2,-2]],fern:["Bows its heavy head and closes its eyes.",[17,3,0,0,0,3,3,0],[50,-14,4,3,0,0,0,-4,.96],[65,-14,4,3,0,0,0,-2,.96],[88,-2,1,0,0,0,0,1]],voltclaw:["Spots a spark and snaps its gaze after it.",[14,-4,-12,-3,0,2,7,6],[24,-4,-12,-3,0,2,7,8,.27],[35,8,16,4,2,16,4,-10],[51,5,13,1,0,6,1,-4],[72,2,10,0,0,1,1,2]],ashdrift:["Fans a lazy curl of smoke with both wings.",[27,3,3,-3,0,17,14,-4],[43,5,9,-4,2,21,21,2],[67,-2,6,1,0,5,9,11],[87,-3,1,2,0,0,1,4]],cinderwing:["Stokes the coals with two strong wingbeats.",[17,1,3,0,0,21,21,-5],[33,-6,4,0,0,1,1,5],[48,4,3,0,3,23,23,-7],[64,-4,2,0,0,1,1,7],[80,2,0,0,0,3,3,0]],duskfire:["Raises one wing and opens its jaws for a breath of fire.",[23,-4,13,-6,0,19,3,-7],[39,-4,15,-5,0,20,2,-4,.42],[58,6,4,1,10,5,10,10],[77,-1,0,0,0,1,4,4]],nightveil:["Turns slowly toward a sound and narrows its eyes.",[29,2,14,7,0,3,0,-5],[51,3,17,8,0,2,2,-7,.52],[64,0,16,2,0,1,2,-3,.45],[83,-2,9,-2,0,0,0,2]],wraith:["Sways from horn to tail like a wisp of mist.",[22,4,-7,8,0,4,12,-9],[43,7,4,3,0,11,11,-3],[70,-4,12,-8,0,13,3,10],[87,-3,3,-3,0,5,1,6]],sunburst:["Opens its wings wide and drinks in the sun.",[18,-4,2,0,0,0,0,4],[37,9,-3,1,5,23,23,-3],[58,12,-3,1,3,21,21,-7,.89],[83,3,0,0,0,4,4,4]],tempest:["Raises one wing to feel a change in the wind.",[14,2,-4,-1,0,3,1,3],[33,4,12,-6,0,22,2,-5],[55,0,15,-5,0,18,3,-8],[74,-3,5,0,0,6,0,5]],nightbolt:["Lowers its head, then flicks its tail twice.",[23,-11,5,0,0,5,5,-6,.3],[35,-11,5,0,0,6,6,11,.35],[46,-10,6,0,0,6,6,-9,.25],[58,-9,6,0,0,5,5,10],[82,2,1,0,0,1,1,-1]],brine:["Dips its snout as if tasting the spray.",[21,-11,5,4,5,5,9,-6],[33,-9,6,4,0,5,6,-3],[54,7,10,0,1,11,9,7,.55],[74,3,4,-2,0,3,2,1]],briar:["Guards its flank with a single outstretched wing.",[21,-3,-8,2,0,12,1,4],[42,-9,-11,4,0,23,2,8,.31],[64,-7,-10,4,0,22,2,5],[85,-1,-3,1,0,7,1,-5]],umbra:["Folds both wings into a slow royal bow.",[19,6,0,0,0,22,22,-2],[32,5,1,0,0,23,23,-5],[58,-13,1,0,0,1,1,3,.8],[69,-13,1,0,0,0,0,5,.8],[86,-2,0,0,0,1,1,0]],kite:["Leans into a gust, then banks the other way.",[18,3,9,-7,0,2,17,8],[36,2,11,-6,0,3,16,4],[57,-5,-10,8,0,19,1,-11],[79,2,-3,1,0,4,5,3]],cinder:["Shows its copper plates with a deliberate turn.",[26,3,11,-2,0,8,3,-5],[48,1,16,-4,0,14,3,-8],[64,-5,14,-2,0,8,1,-4,.32],[86,0,2,1,0,2,1,2]],opal:["Traces a crescent with the tip of its nose.",[22,3,-9,-3,0,0,6,4],[48,-10,1,2,0,7,7,0],[72,6,14,5,0,9,1,-7],[88,3,7,1,0,1,0,-4]],thicket:["Dips its horns and tosses them high.",[26,-11,1,0,0,3,3,2],[39,-13,0,0,0,5,5,3,.3],[54,11,-5,-3,2,15,15,-6],[68,4,0,1,0,7,6,1]],aurora:["Unfurls its wings in a wave of northern light.",[21,3,-2,-4,0,4,18,7],[42,8,2,-1,0,18,22,2],[62,6,8,4,0,21,5,-5],[84,-3,3,2,0,5,1,-6]],star:["Tilts its face skyward and follows a falling star.",[21,10,-7,0,0,11,11,1],[38,12,-8,2,0,13,12,3],[58,1,8,4,1,9,4,-4],[74,-10,12,3,0,4,1,-6]],sunroot:["Spreads its leaf wings to catch the morning light.",[29,4,2,0,0,19,19,-5],[42,7,4,1,0,22,22,-4,.58],[61,5,8,6,0,20,18,4,.44],[86,2,1,2,0,3,2,5]],skytide:["Dips and lifts its wings like an incoming tide.",[22,-5,2,-2,0,8,8,-7],[43,4,-1,1,0,15,15,6],[58,-4,2,1,0,4,4,2],[79,6,4,-1,0,21,21,-4]],jade:["Lets its gaze flow one way and its tail the other.",[23,-3,12,2,0,5,2,-9],[44,-7,13,6,0,6,1,-12],[63,-2,-3,-3,0,0,3,5],[82,2,-6,-4,0,1,6,9]],puff:["Puffs three times, lifting its nose higher each time.",[15,3,3,2,4,2,2,-1],[25,-3,4,1,0,0,0,2],[36,5,5,0,7,5,5,-4],[48,-3,5,-1,0,0,0,4],[62,9,6,-3,11,13,13,-6],[79,2,2,0,0,2,2,3]],sprig:["Checks both sides of the path and readies a leap.",[16,-5,14,6,0,8,1,-5],[28,-4,11,3,0,5,2,1],[41,-5,-10,-4,0,1,9,8],[56,-7,0,0,0,11,11,0],[69,3,0,0,0,4,4,-6]],flint:["Tips back its head and gives one sharp snap.",[22,-7,1,0,0,2,2,3],[43,8,6,2,12,10,10,-3],[52,4,6,2,12,9,9,-5],[61,-6,6,0,0,3,3,4],[77,-2,3,0,0,1,1,6]],ribbon:["Twists its head and tail through a figure of eight.",[16,6,9,6,0,9,2,-7],[31,-5,6,-5,0,6,1,4],[46,0,0,0,0,1,1,0],[61,6,-8,-6,0,2,9,8],[77,-5,-6,5,0,1,6,-4]],coral:["Cocks its head to listen, then answers with two notes.",[24,1,11,9,0,4,1,-4],[37,1,11,8,0,5,1,-3],[49,6,4,2,6,6,6,2],[58,2,4,2,0,4,4,3],[72,9,3,0,9,9,9,5]],acorn:["Tucks its chin under the shelter of its horns.",[21,2,6,0,0,6,6,-5],[39,-12,8,-1,0,0,0,4,.5],[66,-12,7,-2,0,0,0,5,.8],[86,-3,2,0,0,1,1,0]],candle:["Watches its flame flicker with a pair of quick head tilts.",[21,3,13,7,0,7,2,6],[35,3,13,-6,0,5,1,-3],[48,4,12,5,0,6,1,4],[62,4,12,-5,0,5,1,-3],[80,-1,8,0,0,2,1,0]],squall:["Flares one wing against a sudden crosswind.",[24,-4,6,0,0,1,2,3],[34,-6,10,7,0,4,23,-9],[47,-4,7,5,0,3,17,-6],[65,2,-3,-3,0,6,3,4]],glacier:["Turns to face the cold and gives a single slow blink.",[31,4,-8,0,0,8,8,6],[47,4,-9,0,0,8,8,4,.98],[58,4,-9,0,0,8,8,2,.98],[72,4,-7,0,0,5,5,-1,.05]],orchid:["Bows to a blossom and fans it with one wing.",[27,-11,9,4,0,3,2,-4],[41,-10,10,3,0,14,2,-6],[54,-9,10,3,0,3,1,-2],[69,-7,8,2,0,17,2,4],[83,-2,4,1,0,5,1,4]],comet:["Draws back, then dives after an imaginary meteor.",[29,8,-4,0,0,4,4,-6],[48,10,-5,-3,0,7,7,-7],[61,-10,8,4,2,22,18,8],[74,-7,6,1,0,6,5,5]],eclipse:["Veils its eyes while the wings slowly meet the light.",[26,1,4,1,0,7,6,-3,.3],[47,5,6,0,0,19,19,5,.96],[67,4,4,0,0,21,21,7,.88],[87,1,1,0,0,4,4,1]],dew:["Bobs twice like a dewdrop on a leaf.",[19,-6,4,1,0,1,1,3],[32,6,5,2,2,8,8,-3],[49,-8,6,3,0,1,1,6],[66,5,6,2,1,6,6,-4],[84,-2,2,0,0,2,2,0]],soot:["Shakes the soot from its muzzle after a sneeze.",[24,7,3,0,5,6,6,-4,.5],[37,-10,2,1,1,15,15,6,.95],[47,-4,11,5,0,7,6,-4],[57,-3,-8,-6,0,5,4,4],[67,0,5,3,0,2,2,-2]],thimble:["Flashes its thorns with a quick turn and a long stare.",[20,-3,16,4,0,11,3,-7],[31,-4,15,2,0,5,2,-6,.25],[60,-4,15,2,0,5,2,-6,.25],[82,-2,3,0,0,1,0,0]],glass:["Opens one wing at a time to catch a glint of light.",[16,2,-6,-3,0,2,15,5],[31,3,-4,-1,0,1,3,1],[52,4,8,4,0,19,1,-7],[72,1,5,2,0,4,2,-3]],nettle:["Twitches both wings three times in rapid succession.",[18,1,6,1,0,13,13,-3],[27,-4,6,0,0,1,1,3],[36,1,6,1,0,16,16,-3],[45,-4,6,0,0,1,1,3],[54,2,6,1,0,18,18,-5],[69,-2,4,0,0,2,2,4]],moth:["Flutters its wings, then settles with its face to the sun.",[13,0,3,0,0,16,12,2],[24,1,3,0,0,2,5,-1],[35,4,3,0,0,14,17,2],[46,5,3,0,0,5,4,-4],[64,10,3,1,0,9,9,4,.65],[80,8,2,0,0,6,6,5,.6]],bell:["Nods with each of three soft chimes.",[14,4,2,0,4,7,7,-3],[27,-7,2,0,0,2,2,3],[39,5,3,0,4,7,7,-3],[52,-6,3,0,0,2,2,3],[64,4,4,0,4,7,7,-3],[77,-5,3,0,0,2,2,3]],hook:["Follows a tight turn with one wing still raised.",[21,5,-9,-5,0,5,13,6],[37,-5,1,1,0,3,18,0],[55,-1,14,8,0,3,19,-8],[74,5,11,4,0,4,14,-6]],fox:["Flicks its smoky tail, then peeks sideways.",[19,-2,2,-2,0,1,2,-10],[34,-4,1,0,0,2,2,-12],[46,1,17,7,0,6,2,5],[62,1,16,7,0,6,2,4,.48],[78,2,6,0,0,2,2,3]],amber:["Slowly draws its wings in around its shoulders.",[29,5,2,0,0,17,17,-7],[53,-2,1,0,0,8,8,3],[72,-8,0,0,0,0,0,6,.37],[86,-5,0,0,0,0,0,2]],lace:["Raises its wings in turn, as if weaving moonbeams.",[15,3,7,3,0,14,2,-5],[35,-2,-5,-4,0,3,16,6],[54,5,8,6,0,18,3,-8],[73,-1,-4,-3,0,4,12,4]],rime:["Bares its fangs and tosses frost from its horns.",[19,-5,8,3,8,5,5,5],[34,-7,9,3,12,8,8,7],[48,9,-8,-7,4,15,17,-7],[62,6,4,4,0,8,6,4],[76,1,0,-1,0,2,2,0]],dawn:["Sings three rising notes with wings held wide.",[15,2,3,0,5,10,10,-3],[25,-1,3,0,0,12,12,1],[38,6,2,0,8,16,16,4],[49,1,2,0,0,17,17,1],[63,11,0,0,12,22,22,-6,.66],[76,10,0,0,8,21,21,-3,.53]],solstice:["Sweeps its sun disc from side to side in a solemn salute.",[21,-4,3,0,0,7,7,10],[36,-6,4,0,0,10,10,12],[58,5,-3,0,0,15,15,-9],[72,7,-4,0,0,13,13,-11],[85,2,1,0,0,8,8,2]]};Qg=[0,0,0,0,0,0,0,0],Jg=[100,0,0,0,0,0,0,0],jg=Math.PI/180});function $g([n,e]){let t=e.map((i,r)=>'<stop offset="'+r/(e.length-1)+'" stop-color="#'+i+'"/>');return'<linearGradient id="a5-paint-'+n+'" x1="36%" y1="0%" x2="56%" y2="100%">'+t.join("")+"</linearGradient>"}function Wd(n){let e=String(n).toLowerCase();return Object.hasOwn(Hd,e)?'<svg class="glyph" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><use href="#a5-icon-'+e+'"/></svg>':""}var ve,eu,zd,Vd,G,Xr,an,Pi,Mt,Hd,Gd,Xd=He(()=>{ve="#101c39",eu={gold:["ffffe5","ffe969","ffac24","bc5007"],metal:["fff","d9fff9","73cfff","5983c6"],flame:["ffef4c","ff9d0b","ff4117","be0d36"],heat:["fffdec","fff24e","ffac04"],ruby:["ffbb75","ff574c","eb205d","9f0b4c"],tide:["bfffff","41f6fd","2198ef","2347a5"],foam:["fff","adfff8","39d8ff"],sprout:["f3ff98","b3f52e","51cd28","098261"],fern:["a0f587","43c741","00845c"],flash:["fffde5","fff77b","ffcf13","ff7800"],ash:["fff4e4","ebdffd","a0a3cc","625b92"],shade:["c1adf8","8360cb","3d2f7c","151633"],night:["b0afff","755cef","4c2799","2f1853"],soul:["ffffff","7fffee","3bddff","5570f0"],prism:["ffe4c5","ff8af5","c143f4","7533ac"]};zd=n=>Object.hasOwn(eu,n)?"url(#a5-paint-"+n+") #"+eu[n][1]:n,Vd=(n,e,t)=>'fill="'+zd(n)+'" stroke="'+(e?zd(e):"none")+'" stroke-width="'+t+'"',G=(n,e,t,i=3.2)=>'<path d="'+n+'" '+Vd(e,t,i)+"/>",Xr=(n,e,t=2)=>G(n,"none",e,t),an=(n,e,t,i,r,s=3.2)=>'<circle cx="'+n+'" cy="'+e+'" r="'+t+'" '+Vd(i,r,s)+"/>",Pi=n=>n+'<g transform="translate(64 0) scale(-1 1)">'+n+"</g>",Mt=(n,e,t,i="#fff")=>'<g transform="translate('+n+" "+e+") scale("+t/8+')">'+G("M0-8Q1-1 7 0Q1 1 0 8Q-1 1-7 0Q-1-1 0-8Z",i)+"</g>",Hd={attack:G("M13 51L9 47L21 34L30 43L17 55Z","night",ve)+Xr("M12 46L18 51M16 42L22 47","#ffcf5a",2.5)+an(10,54,6.8,"gold",ve)+an(10,54,3,"tide","#643c42",1.5)+G("M17 34L42 9L60 4L55 22L30 47Z","metal",ve)+G("M21 34L43 11L57 7L23 40Z","#fff")+G("M24 40L57 7L50 21L29 44Z","#5380c0")+G("M30 38L57 7L50 21Z","#9ce5ff")+G("M9 30L19 27L24 34L30 40L37 45L34 55L28 48L16 36Z","gold",ve)+Xr("M13 30L18 30L21 34M31 43L34 46","#fffbd2",2.3)+G("M17 40L18 33L26 31L33 38L31 46L24 47Z","gold","#41243e",2.3)+G("M20 39L25 34L30 39L25 44Z","tide","#304878",1.7)+Mt(43,13,7.5),mark:an(32,32,24,"ruby",ve)+an(32,32,18,"metal","#93223e",1.7)+an(32,32,12,"ruby","#5b2241",2)+an(32,32,5,"flash")+Xr("M20 15Q25 11 34 11M45 48L48 45","#ffecc5",2.5)+[0,90,180,270].map(n=>'<g transform="rotate('+n+' 32 32)">'+G("M27 4L37 4L35 14L32 21L29 14Z","gold",ve,2.8)+G("M29 6L32 6V16Z","#fff")+"</g>").join(""),fire:G("M29 3C30 16 7 23 8 40C8 53 20 61 32 61C48 61 59 48 56 34Q55 27 50 22Q50 32 44 34C50 18 38 8 29 3Z","flame",ve)+G("M32 8C32 19 13 26 12 42C11 30 31 19 29 8Z","#fff399")+G("M33 20C36 30 15 34 18 47C20 57 32 61 41 55Q51 49 50 39Q45 45 39 44C43 32 38 25 33 20Z","heat")+G("M32 37C30 43 24 44 26 51C29 58 40 54 38 48Q36 43 32 37Z","#fffde1")+G("M12 11Q9 14 10 21Q18 17 17 8Z","heat",ve,2.4),water:G("M32 3C24 17 8 26 9 40C9 53 19 61 32 61C46 61 57 52 55 37C54 26 40 15 32 3Z","tide",ve)+G("M32 8C28 17 12 28 13 40C16 33 29 26 32 8Z","#e7fffe")+G("M14 44C22 52 32 50 40 44Q47 39 51 29C55 44 47 56 32 57Q18 56 14 44Z","foam")+G("M18 48C29 56 41 49 49 42Q44 54 32 54Q24 54 18 48Z","#fff")+Xr("M23 28Q19 32 19 36","#fff",5.6)+an(26,22,2.2,"#fff")+Mt(43,39,6),nature:G("M6 59L10 45C1 14 28 11 57 5Q57 63 18 52L11 61Z","sprout",ve)+G("M16 45Q37 25 52 13Q42 60 16 45Z","fern")+G("M13 38C16 17 37 19 52 9Q11 15 13 38Z","#fff6a9")+G("M8 58Q16 33 48 15Q23 36 12 58Z","#fff1a2","#194e44",1.8)+G("M19 37Q18 30 23 25L23 34ZM25 40Q33 38 39 33Q37 40 25 40Z","#fff698")+Mt(41,14,6.4),electric:G("M35 4H56L39 24H57L14 61L24 38H6Z","gold",ve,3.8)+G("M36 7H49L29 29H46L20 53L28 35H12Z","flash")+G("M36 7H49L40 10L12 35Z","#fff")+G("M31 30L46 28L22 50Z","#ffffae")+G("M14 11L21 10L17 18L10 21Z","heat",ve,2)+G("M44 48L53 43L51 52L41 56Z","heat",ve,2),smoke:G("M12 48C-1 39 3 24 16 23C17 9 34 3 44 14Q56 12 57 24Q65 35 54 44Q59 58 44 58Q28 57 10 59Q19 56 20 50Z","ash",ve)+G("M9 40Q10 29 20 29C33 30 25 44 20 38C22 45 34 41 32 33C29 20 9 21 9 40Z","#fff")+G("M21 22C23 10 38 10 41 18C46 18 52 18 52 26Q47 19 39 23Q35 13 21 22Z","#fffaf1")+G("M52 39C49 48 39 47 35 42Q31 50 22 49Q26 55 15 57C24 54 33 54 42 55Q55 56 52 45L55 42Z","#68669f")+G("M54 32C56 40 46 47 39 42C29 37 36 23 45 27Q51 30 47 35Q46 30 42 32Q38 37 45 39Q51 39 54 32Z","#fff")+G("M26 51Q39 53 45 48Q45 53 26 51Z","#d1dbff"),dark:G("M36 5Q10 6 6 30C3 48 21 62 37 59Q54 56 60 39C35 51 17 22 36 5Z","shade",ve)+G("M28 9C13 12 5 32 13 43Q9 28 22 20Q24 13 28 9Z","#c1ecff")+G("M26 13C13 36 41 57 56 43C37 49 19 31 26 13Z","soul")+G("M43 5Q44 19 57 21Q44 22 43 35Q41 22 30 21Q41 19 43 5Z","soul",ve,2.6)+Mt(43,20,7.5)+Mt(54,31,4)+Mt(22,46,5.8),ember:Pi(G("M31 32C24 19 13 24 4 5Q2 20 12 29L4 25Q7 37 18 40L11 41Q18 51 29 47L36 37Z","flame",ve,3)+G("M7 13Q11 28 26 32L13 24Q16 29 28 38Q17 37 11 32Q18 42 32 42Q27 25 22 24Q13 21 7 13Z","heat"))+G("M26 38Q21 30 29 21L24 13L34 18Q41 16 43 23L37 24C31 32 47 38 33 60C33 53 24 55 22 47Z","flame",ve,2.8)+G("M30 26Q29 35 38 39L33 54L25 43Q30 43 30 26Z","heat")+G("M32 19L37 21L35 23Z",ve)+Mt(32,42,7),brook:G("M32 7C18 24 6 28 6 41C6 53 18 60 32 60C45 60 58 55 58 42C58 29 45 25 32 7Z","tide",ve)+Pi(G("M31 55Q9 56 5 41Q15 48 17 42Q7 37 4 24Q13 29 22 25L34 38Z","tide",ve,2.5)+G("M7 28Q13 33 21 29L25 44Q11 40 7 28Z","foam")+G("M11 47Q22 51 29 46L30 53Q17 54 11 47Z","#caffff"))+G("M25 11H39V22H49V35H39V46H25V35H15V22H25Z","foam","#124680",3)+G("M28 14H36V25H46V30H18V25H28Z","#fff")+Mt(20,14,6,"#e8fff8"),fern:G("M6 15L32 4L58 15Q56 47 32 61Q8 47 6 15Z","gold",ve,3.8)+G("M12 18L32 10L52 18Q48 44 32 54Q16 44 12 18Z","fern","#503736",2.8)+G("M32 12L50 20Q45 42 32 53Z","#116959")+G("M32 47Q22 39 19 39L15 25Q25 26 28 35Q20 24 32 14Q44 24 36 35Q39 26 49 25L45 39Q42 39 32 47Z","sprout","#154f42",2.5)+G("M32 15Q30 26 32 43Q22 25 32 15Z","#fffcc2")+Pi(G("M16 27Q19 36 30 40Q25 32 16 27Z","#cfff69"))+Xr("M9 16L30 7M55 16L53 27","#fff7d0",2.4)+Mt(16,14,6),voltclaw:G("M14 37C2 39 0 19 13 18C13 0 35 0 41 12Q56 9 56 24Q64 34 53 40L18 40Z","shade",ve)+G("M7 27Q7 19 17 21C14 10 33 2 39 16Q22 11 23 26Q14 27 12 35Z","metal")+G("M25 11L46 8L35 25L59 18L45 32L55 36L41 55L42 42L34 42L18 61L23 42L5 50L15 30L21 34L17 39L27 34L17 31Z","gold",ve,3)+G("M29 14L40 12L30 29L47 24L27 43L25 38L33 32L22 29Z","flash")+G("M29 15L35 14L27 29L22 29Z","#fff")+Mt(33,31,8),ashdrift:G("M3 31C18 6 46 6 61 31Q31 63 3 31Z","ash",ve)+an(32,29,15,"shade",ve,2.5)+an(32,29,8,"#2c2043")+G("M8 28Q28 14 54 25Q28 5 8 28Z","#fff3cf")+Mt(27,23,6.5)+G("M5 53Q8 46 20 45L7 40Q20 40 26 35Q32 30 38 33Q56 33 59 19C64 43 45 37 42 44L56 44Q52 49 43 50Q39 58 26 55Q13 51 5 53Z","ash",ve,3)+G("M16 41Q28 41 34 36Q43 38 53 33Q50 39 36 40Q27 44 16 41Z","#fff")+G("M16 48Q37 50 46 45Q39 53 16 48Z","#f7eefe"),cinderwing:G("M4 42Q4 22 38 7L31 20L60 4L51 31L46 26L41 44Q36 61 19 60C9 59 3 52 4 42Z","flame",ve)+G("M9 36L29 17L24 30L55 11L35 40L13 52Z","heat")+G("M12 31L25 28L36 35L34 48L24 56L12 53L7 42Z","shade","#712136",2.5)+G("M9 43L13 33L24 30L19 39Z","ruby")+G("M24 31L33 36L28 43L21 39Z","#ffc255")+G("M8 43L18 40L23 53L13 52Z","#6d2745")+Xr("M9 43L19 39L23 30M19 39L27 44L24 54M27 44L34 41","#ff9734",2.3)+G("M45 49L60 31L53 52L43 57Z","flame",ve,2.6)+G("M7 17L22 6L10 24L5 24Z","heat",ve,2.5)+Mt(26,30,6),duskfire:G("M15 50C4 42 3 28 11 16Q12 25 19 28Q14 13 36 3Q31 9 40 18Q47 25 43 34Q51 29 51 16C66 37 52 55 40 56Z","ruby",ve,3.6)+G("M17 45Q9 38 11 26Q15 34 26 36Q16 23 31 12C26 24 43 26 38 40Q48 38 54 28Q55 41 44 49Z","heat")+G("M17 43L32 20L47 43L43 53L32 61L20 54Z","shade",ve,2.8)+G("M32 23L32 45L18 43Z","prism")+G("M32 23L46 43L32 46Z","#3e214f")+G("M20 45L32 46L33 58Z","#5e3479")+G("M32 23L31 42L27 43Z","#ffbac3")+Mt(28,32,6),nightveil:G("M8 15L32 6L56 15Q56 46 32 60Q8 46 8 15Z","soul",ve,3.5)+G("M14 18L32 12L50 18Q48 43 32 54Q16 43 14 18Z","night","#274579",2.5)+G("M32 14L49 19Q46 41 32 52Z","#251e4e")+G("M30 45C21 42 14 36 21 24Q21 31 26 32Q24 21 36 16Q33 21 39 26Q44 33 39 38Q44 38 44 30Q48 42 30 45Z","soul")+G("M32 23Q32 27 29 32Q27 37 33 41Q38 34 32 23Z","#fff")+Pi(G("M17 49C6 44 2 35 4 26L14 33L10 35Q12 42 17 49Z","soul",ve,2.5))+Mt(15,17,6),wraith:G("M41 6C18 2 3 18 4 35Q8 62 40 58C53 55 61 41 59 30Q43 47 30 32Q20 18 41 6Z","night",ve)+G("M31 8C10 14 19 34 27 36C6 32 9 13 31 8Z","soul")+G("M54 9Q56 15 62 16Q56 17 54 26Q52 17 46 16Q53 14 54 9Z","prism",ve,2)+G("M35 13Q37 23 54 27C58 36 50 49 40 50L34 57L28 50Q11 46 14 26Q28 26 35 13Z","shade",ve,2.8)+G("M35 17Q30 29 18 30Q30 29 34 40Q38 29 51 28Q38 26 35 17Z","prism")+G("M17 30Q25 31 32 38L30 42Q21 43 17 30ZM51 30Q40 31 36 38L38 42Q46 43 51 30Z","soul",ve,1.8)+Mt(35,26,6),nightbolt:Pi(G("M28 20Q14 18 4 9C6 31 12 36 19 36L9 37Q12 45 24 48L36 35Z","night",ve)+G("M7 15Q13 25 29 25L30 34Q16 31 7 15Z","prism")+G("M10 25Q20 34 29 34L28 40Q14 34 10 25Z","#a387ff"))+G("M32 5L49 4L36 25L47 23L20 61L26 37L17 39Z","flash",ve,3.4)+G("M33 7L44 6L27 29L21 35Z","#fff")+G("M27 48L32 34L41 28Z","#fffabd")+Mt(33,21,6),umbra:G("M32 2L40 13L53 10L51 25L62 32L51 40L53 53L40 51L32 62L24 51L11 53L13 40L2 32L13 25L11 10L24 13Z","flash",ve,3)+an(32,32,21,"gold","#ae4c2e",1.5)+an(32,32,18.5,"prism","#fff3ad",2.3)+an(34,30,16,"#2a154b")+G("M18 31Q24 10 43 18Q31 12 24 19Q19 22 18 31Z","#f3c4ff")+G("M15 34Q23 56 46 47Q22 62 15 34Z","#fff3b2")+G("M32 21L38 31L32 42L26 31Z","prism","#fdf3b4",1.8)+G("M32 23L32 33L27 31Z","#fff9df")+Mt(18,46,8)+Mt(45,16,5),"sig-ember":G("M20 38Q18 25 5 11Q17 11 24 21L22 4L38 3L36 22Q44 12 59 10Q46 24 44 38Z","flame",ve)+G("M27 33Q23 24 16 18L30 26L28 7L34 6L32 27L48 18Q39 27 38 35Z","heat")+G("M20 31Q32 27 44 31Q47 44 61 55Q34 64 3 55Q15 45 20 31Z","shade",ve)+G("M21 35L9 54L22 46L18 55L32 42L37 56L56 54L42 34Z","#612449")+G("M20 31Q33 27 44 31L49 44L38 38L32 57L26 37L15 44Z","flame","#7f1a39",2)+G("M20 32Q31 28 44 32L35 35L32 47L29 35Z","#fff899")+Pi(an(8,28,3.8,"heat",ve,2)),"sig-brook":G("M15 43C-2 43 0 19 15 20C21 0 47 4 49 20C63 21 65 43 49 43Z","tide",ve)+G("M8 32Q7 22 19 23Q24 5 41 14Q26 13 23 27Q11 25 8 32Z","#fff")+[14,32,50].map(n=>'<g transform="translate('+n+" "+(n===32?3:0)+')">'+G("M0 42Q-11 54 0 57Q11 55 0 42Z","foam",ve,2.6)+"</g>").join("")+G("M25 5H39V16H50V30H39V41H25V30H14V16H25Z","fern","#073c52",3.4)+G("M28 8H36V19H47V25H36V37H28V25H17V19H28Z","#eefff6"),"sig-fern":G("M32 4L45 17L61 9L55 28L61 29L49 42L54 45L32 61L10 45L15 42L3 29L9 28L3 9L19 17Z","sprout",ve)+Pi(G("M7 14L21 20L22 30L12 27ZM8 31L22 30L24 42L17 40Z","#fffbbe"))+G("M13 24L32 12L51 24Q48 48 32 58Q16 48 13 24Z","fern","#123341",3)+G("M32 15L48 25Q46 44 32 54Z","#17574f")+G("M32 12L44 40L32 35L20 40Z","gold","#15403f",2.6)+G("M32 15V31L23 36Z","#fffbd3")+Mt(32,44,5),"sig-voltclaw":an(32,32,22,"night",ve)+Pi(G("M20 5L3 36L13 34L9 54L25 25L15 28Z","gold",ve,3)+G("M17 14L7 33L14 32L19 29L11 31Z","#fffdeb"))+G("M32 11L38 25L53 26L41 36L45 51L32 43L19 51L23 36L11 26L26 25Z","flash",ve,3)+G("M32 15L35 29L47 28L32 34L18 28L28 28Z","#ffffd2")+Mt(32,32,7)+an(32,56,3.6,"flash",ve,2),"sig-ashdrift":G("M9 39C0 30 4 17 16 17C17 2 40 0 45 11C58 8 66 26 55 35Q65 47 50 49L13 49Q-2 47 9 39Z","ash",ve)+G("M7 30Q8 18 20 21Q21 5 39 10Q23 10 24 25Q12 21 7 30Z","#fff")+G("M20 44C2 34 14 13 32 13C53 13 60 37 44 44V53Q44 56 40 56H36V60H28V56H24Q20 56 20 53Z","sprout",ve)+Pi(G("M17 29L29 33Q29 42 22 41Q15 41 17 29Z","#332151"))+G("M32 37L36 45H28Z","#332151")+Xr("M27 51V56M37 51V56",ve,2.8)+G("M18 26Q22 15 40 18Q25 19 18 26Z","#ffffce"),"sig-cinderwing":G("M3 37Q6 12 42 3L24 18L30 18Z","flame",ve)+G("M26 61Q52 60 61 22L45 40L46 34Z","flame",ve)+G("M5 59Q9 29 34 16L31 25L59 5Q48 46 5 59Z","flame",ve,3.5)+G("M8 55L26 32L25 38L54 13Q34 46 8 55Z","heat")+G("M7 29Q14 15 32 9L18 21L21 21ZM34 57Q49 51 55 33L43 48L43 43Z","#fff581")+Mt(34,32,8),"sig-duskfire":G("M32 3L40 19L56 9L50 25L62 29L49 37L56 55L39 48L32 61L24 48L7 55L14 38L2 30L15 25L8 9L24 19Z","ruby",ve,3)+G("M32 10L37 26L50 16L44 29L55 31L42 35L50 48L35 41L32 56L28 41L14 49L22 35L9 31L21 28L14 16L28 25Z","heat")+G("M32 17L47 32L32 49L17 32Z","night","#761637",3)+G("M32 19L31 34L19 32ZM44 32L34 35L32 46Z","prism")+G("M32 15L36 28L49 32L35 35L32 49L29 35L15 32L28 29Z","#fff5a2")+Mt(32,32,9),"sig-nightveil":G("M4 48Q19 45 22 34L6 35L20 24L11 13L34 17L47 5L46 20L51 27L61 28L58 42L51 46L40 42L25 57L27 48Z","night",ve)+G("M23 30L35 21L44 12L41 24L29 33L34 34L12 47L26 34Z","soul")+G("M32 46L39 27L44 21L50 30L58 30L56 40L50 43L40 38Z","#231744")+G("M31 27L47 29Q46 43 31 27Z","#84fff7")+G("M56 32L51 33L55 36Z","#a1fff9")+G("M4 17L23 6L35 10L20 12ZM8 59L28 45L22 55Z","soul",ve,2.5)+Mt(42,31,5),"sig-wraith":[0,60,120,180,240,300].map(n=>'<g transform="rotate('+n+' 32 32)">'+G("M32 3L38 11L36 15L42 12L42 18L36 23L36 33H28V23L22 18L22 12L28 15L26 11Z","soul",ve,2.7)+G("M32 5L32 27L29 21L25 16L32 19L29 11Z","#f6ffff")+"</g>").join("")+G("M32 18L44 25V39L32 46L20 39V25Z","tide","#1e3d72",3)+G("M32 20L36 29L43 32L36 35L32 44L28 35L21 32L28 29Z","#fff"),"sig-nightbolt":G("M4 15L39 14L29 24L58 24L23 50L29 41L6 48L15 32L3 33L13 26Z","night",ve)+G("M7 18L33 17L18 23ZM8 31L22 26L18 32ZM10 44L27 34L25 39Z","#ce98ff")+G("M24 6L61 30L20 58L31 39L10 41L29 24L41 27Z","flash",ve,3.5)+G("M30 12L57 30L43 34L20 37L31 27L48 32Z","#fffbde")+G("M46 35L27 51L36 37Z","#ff9421")+Mt(50,31,7),"sig-umbra":Pi(G("M29 55Q6 51 4 24L13 32Q11 15 24 4Q20 24 31 28Z","prism",ve)+G("M8 31L18 39Q10 21 21 11Q16 32 28 39L28 52Z","#6037ae"))+G("M32 29C14 5 1 31 32 52C63 31 50 5 32 29Z","ruby",ve,3)+G("M17 30Q18 19 28 26Q20 24 17 30Z","#fff0ce")+G("M17 8L27 12L32 3L37 12L47 8L42 19H22Z","gold",ve,2.7)+G("M21 49L32 55L43 49L32 61Z","gold",ve,2.6)+Mt(32,33,8,"#fff6d6")},Gd='<svg aria-hidden="true" focusable="false" width="0" height="0" style="position:absolute;width:0;height:0;pointer-events:none"><defs>'+Object.entries(eu).map($g).join("")+Object.entries(Hd).map(([n,e])=>'<g id="a5-icon-'+n+'" stroke-linecap="round" stroke-linejoin="round">'+e+"</g>").join("")+"</defs></svg>"});function yt(n){return Jd[n]?'<svg aria-hidden="true" viewBox="0 0 64 64"><use href="#c-'+n+'"/></svg>':Wd(n)}var Dt,iu,Yd,it,hi,yr,tu,Qd,qd,nu,Zd,Kg,Jd,jd,rl=He(()=>{Xd();Oo();Dt=n=>Ot[n].name,iu=n=>'<i class="portrait" style="background-size:'+100*vt.length+"% 100%;background-position:"+100*vt.indexOf(n)/(vt.length-1)+'% center"></i>',Yd={honey:["fffdda","fff15e","ffad1f","d84d12"],leaf:["edff9c","afe831","40af3f","178662"],fruit:["fff4d2","ff7778","f82856","991a57"],ink:["fffddc","a9eeff","5993e1","3d449e"],aqua:["f4ffdf","60ffff","07c2de","0078c3"],violet:["fff4ff","edaaff","9745ff","5328af"],cloud:["ffffff","ffffff","c1e5ff","749ade"]},it=(n,e,t=2.6)=>'<path d="'+n+'" fill="'+(e in Yd?"url(#cay"+e+")":e)+'" stroke-width="'+t+'"/>',hi=(n,e,t,i)=>'<circle cx="'+n+'" cy="'+e+'" r="'+t+'" fill="url(#cay'+i+')" stroke-width="2.4"/>',yr=(n,e)=>'<ellipse cx="'+n+'" cy="'+e+'" rx="4.3" ry="2.5" transform="rotate(-36 '+n+" "+e+')" fill="#fffed8" stroke="none"/>',tu=(n,e,t,i="honey")=>'<g transform="translate('+n+" "+e+") scale("+t/30+')">'+it("M0 -30L9 -10L29 -9L14 5L18 25L0 16L-18 25L-14 5L-29 -9L-9 -10Z",i,3.3)+"</g>",Qd=(n,e)=>Array.from({length:n},(t,i)=>'<g transform="rotate('+i*360/n+' 32 32)">'+e+"</g>").join(""),qd=it("M30 26Q29 11 12 6Q9 26 30 26L27 15Q39 0 54 8Q49 25 30 26","leaf")+hi(20,32,13,"fruit")+hi(43,32,13,"fruit")+hi(32,47,13,"fruit")+yr(16,27)+yr(39,27)+yr(28,42),nu=hi(32,32,18,"honey")+yr(25,24)+Qd(8,it("M27 10L32 2L37 10Z","honey",2)),Zd=it("M18 52C2 53 2 33 13 31Q11 21 22 21C28 4 53 13 51 30C62 30 66 52 49 52Z","cloud"),Kg=it("M7 53Q1 20 58 6Q58 22 43 26L55 25Q50 38 36 39L43 41Q33 50 23 48L13 57Z","cloud")+it("M10 54Q20 33 44 20Q30 32 21 46L15 57Z","honey",2),Jd={berry:qd,pear:it("M30 18Q31 7 43 4","none",5)+it("M31 17Q19 19 10 6Q30 3 31 17","leaf")+it("M20 26C21 11 42 11 43 26C44 33 56 37 53 48C50 63 13 63 10 48C7 36 19 34 20 26Z","leaf")+yr(21,39),sun:hi(32,38,21,"honey")+it("M32 17Q26 4 10 6Q16 22 32 17Q51 21 54 6Q36 6 32 17","leaf")+yr(23,30),day:nu,auto:nu+'<g transform="translate(16 22) scale(.7)">'+Zd+"</g>",night:it("M42 6C14 -1 -4 36 18 53C32 65 56 55 60 37C38 51 18 24 42 6Z","honey")+tu(47,19,11,"cloud"),rain:it("M16 45L10 57M32 45L26 57M48 45L42 57","#6bdbff",6)+it("M16 45L10 57M32 45L26 57M48 45L42 57","none",3).replace("stroke-width",'stroke="#89fbff" stroke-width')+'<g transform="translate(1 -8)">'+Zd+"</g>",dusk:'<g transform="translate(0 7)">'+nu+"</g>"+it("M5 42H59V52H5Z","violet")+it("M17 56H47","none",4),play:hi(32,32,26,"fruit")+it("M7 39Q23 34 27 19Q26 13 24 8Q36 4 46 11Q40 12 36 21Q38 36 58 33Q58 46 47 53Q43 37 33 31Q19 34 18 54Q9 49 7 39","honey",1.6)+hi(31,23,8,"cloud")+yr(17,19),fly:Kg,feed:qd,heart:it("M32 56Q3 38 5 21C6 5 24 4 32 17C41 4 59 6 59 22Q58 39 32 56Z","fruit")+yr(16,17),journal:'<g transform="rotate(10 32 32)">'+it("M12 10Q12 6 19 6H53V55H18Q10 55 10 48Z","ink")+it("M54 48H17Q9 50 16 57H54Z","cloud")+it("M11 13Q11 6 20 6V48Q11 48 11 54Z","honey")+tu(36,27,13)+it("M33 49H43V62L38 58L33 62Z","fruit")+"</g>",crown:tu(32,33,27),compass:hi(32,32,28,"honey")+hi(32,32,22,"aqua")+Qd(4,it("M32 12L30 16H34Z","#fff",1))+'<g transform="rotate(35 32 32)">'+it("M32 6L23 32L32 56L41 32Z","cloud")+it("M32 6L23 32H41Z","fruit")+hi(32,32,5,"honey")+"</g>",gear:it("M26 2H38L40 10L45 12L52 8L60 18L54 24L55 29L63 32L61 44L52 44L48 49L50 56L39 62L34 55H29L24 62L13 56L15 48L11 44L3 44L1 32L9 29L10 24L4 18L12 8L19 12L24 10Z","cloud")+hi(32,32,15,"ink")+it("M22 32A10 10 0 1 0 42 32A10 10 0 1 0 22 32","#092346"),back:it("M37 9L13 32L37 55L47 45L34 32L47 19Z","honey",3),next:it("M24 9L48 32L24 55L14 45L27 32L14 19Z","honey",3),close:it("M16 7L32 23L48 7L57 16L41 32L57 48L48 57L32 41L16 57L7 48L23 32L7 16Z","honey"),add:it("M25 7H39V25H57V39H39V57H25V39H7V25H25Z","honey"),sub:it("M7 25H57V39H7Z","honey"),sound:it("M5 21H17L33 8V56L17 43H5Z","honey")+it("M41 21Q52 32 41 43M48 10Q68 32 48 54","none",5).replace("stroke-width",'stroke="#fff5ab" stroke-width')};jd=Gd+'<svg class="art" width="0" height="0" aria-hidden="true"><defs>'+Object.entries(Yd).map(([n,e])=>'<linearGradient id="cay'+n+'" x2="0" y2="1">'+e.map((t,i)=>'<stop offset="'+i/3+'" stop-color="#'+t+'"/>').join("")+"</linearGradient>").join("")+Object.entries(Jd).map(([n,e])=>'<g stroke="#17223f" stroke-linejoin="round" stroke-linecap="round" id="c-'+n+'">'+e+"</g>").join("")+"</defs></svg>"});function su(n,e){let t=e.book[n]||0;return'<span class="orb tier'+Ot[n].tier+'">'+iu(n)+(t?yt(t===2?"crown":"heart"):"")+"</span>"}function qi(n,e){let t=ci(e);if(t&&t.host===n&&Ht(t.id))return t.clue;let[i,r,s]=Zn[n],o=e.book[n]||0;return o===2?"Memory found \xB7 "+Yn[sl(n)].name:o===1?(r==="fly"?"Fly":"Play")+" "+e1[s]+" to make a memory.":Zn[n][3]}function $d(n,e,t,i){let r=e.cover?'<span class="orb tier'+Ot[e.cover].tier+'">'+iu(e.cover)+"</span>":yt("journal"),s=n?"back":"leave";Ge("top").innerHTML='<div class="place"><button id="'+s+'" aria-label="'+(n?"Back to island":"Back to Tidehaven")+'">'+yt("back")+"</button><div><small>"+(n?Ot[n].rarity:"Dragon Isles")+"</small><h1>"+(n?Dt(n):"Starfall Cay")+'</h1></div></div><div id="tools">'+Qn("weather",t,"Change weather")+(n?'<button class="medal" id="favorite" aria-pressed="'+(e.fave===n)+'" aria-label="Favourite dragon">'+yt("heart")+"</button>":Qn("settings","gear","Island settings"))+"</div>",Ge("bottom").innerHTML=n?'<div class="inspect"><div class="intro">'+Qn("prev","back","Previous dragon")+'<button class="summary" id="entry"><span id="status"></span><span id="hint">'+qi(n,e)+"</span></button>"+Qn("next","next","Next dragon")+'</div><div class="trio">'+ru("feed","feed","Feed")+ru("play","play","Play")+ru("fly","fly","Fly")+"</div></div>":'<nav><button id="dragons">'+su(e.fave||"ember",e)+"<span><small>11 residents</small>Dragons</span></button>"+Qn("overview","compass","Frame entire island")+'<button id="journal">'+r+"<span><small>"+ui(e)+" / 11</small>Journal</span></button></nav>",Ge("lens").innerHTML=Qn("plus","add","Zoom in")+Qn("minus","sub","Zoom out"),Ge("snacks").innerHTML='<b>Choose a free treat</b><div class="trio">'+Object.keys(Cs).map(o=>'<button data-snack="'+o+'">'+yt(o)+Cs[o]+"</button>").join("")+"</div>",document.body.dataset.focus=n||""}function Kd(n,e,t,i,r,s){let o=(p,m)=>'<section class="panelhead"><div><small>'+m+"</small><h2>"+p+"</h2></div>"+Qn("close","close","Close")+"</section>",a='<button class="hab bookLink" id="collection">'+yt("journal")+"<span><b>Dragon Collection</b><small>"+Es(t)+" / 50 found \xB7 "+(t.seek?"Resume trail":"Follow clues")+"</small></span>"+yt("next")+"</button>",c=p=>t.book[p]===2?"Memory found":t.book[p]===1?"Friend":"Meet me",l=p=>'<button class="card" data-visit="'+p+'">'+su(p,t)+"<span>"+Dt(p)+"</span><small>"+c(p)+"</small></button>",h=p=>'<div class="grid">'+p.map(l).join("")+"</div>",f=p=>{let m=Yn[p];return'<button class="hab" data-home="'+p+'"><i class="building '+p+'"></i><span><b>'+m.name+"</b><small>"+m.gift+" \xB7 "+(gr(t,p)?"Lit":$h(t,p)+" / "+m.members.length)+"</small></span>"+yt("next")+"</button>"};if(n==="dragons")return o("Dragons","11 residents")+a+"<p>Choose a dragon to follow. A heart marks a friend and a star marks a memory.</p>"+h(Tn);if(n==="journal")return o("Island journal",ui(t)+" / 11 memories")+a+'<p>Offer a favourite treat. Then play or fly in the right weather. Tap the sky button to change it any time.</p><div class="reward">'+yt("crown")+"<div><b>"+(ui(t)===11?"The beacon shines!":"Wake the beacon")+"</b><p>"+(ui(t)===11?"Visit the falls at night to see the light above the island.":"Make a memory with every resident of a home to light it up. Light all four homes to restore the beacon.")+'</p></div></div><button id="chooseLodge" class="hab" '+(ui(t)?"":"disabled")+'><img src="lodge.webp" alt="" width="55" height="55"><span><b>Keeper\u2019s lodge</b><small>'+(t.lodge?"Move your lodge":ui(t)?"Choose a spot":"Unlock with your first memory")+"</small></span>"+yt("next")+"</button>"+qr.map(f).join("")+'<button class="gold wide" id="find">'+(ui(t)===11?"Visit the beacon":"Find next dragon")+"</button>";if(qr.includes(n)){let p=Yn[n];return o(p.name,"Habitat \xB7 "+p.members.length+(p.members.length===1?" resident":" residents"))+'<div class="reward">'+yt(gr(t,n)?"crown":"heart")+"<div><b>"+p.gift+"</b><p>"+(gr(t,n)?"All memories found. This home is lit forever.":"Make a memory with each resident to light up this home.")+"</p></div></div>"+h(p.members)+'<button class="wide gold" data-look="'+n+'">See habitat</button>'}if(n==="weather")return o("Island sky","Time & weather")+"<p>"+(e?qi(e,t):"Auto cycles through sunny days, showers, sunsets and starry nights.")+'</p><div class="weathergrid">'+el.map(p=>'<button data-weather="'+p+'" aria-pressed="'+(t.sky===p)+'">'+yt(p)+Rs[p]+(t.sky===p?" \u2713":"")+"</button>").join("")+"</div>";if(n==="entry"){let p=Ot[e];return o(Dt(e),p.rarity+" \xB7 "+p.elements.join(" / "))+a+'<div class="reward">'+su(e,t)+"<div><b>"+c(e)+"</b><p>"+qi(e,t)+"</p></div></div><p>"+Zn[e][4]+"</p><p>"+(s.includes(e)?"Your Sky League crest is displayed beside this dragon.":"Win this dragon\u2019s trial in Sky League for a crest.")+"</p>"+f(sl(e))+'<button id="changeWeather" class="gold wide">Change weather</button>'}let d=(p,m,y)=>'<button data-pref="'+p+'" aria-pressed="'+y+'">'+m+"<b>"+(y?"On":"Off")+"</b></button>";return o("Island settings","Dragon Collection \xB7 9.0")+'<div class="settings">'+d("sound","Island sound",!r.muted)+d("low","Reduced motion",r.low)+'<button data-pref="graphics">Graphics <b>'+{auto:"Auto",live:"Live 3D",sprites:"2.5D"}[r.graphics]+'</b></button><button data-pref="photo">Hide controls '+yt("next")+"</button></div><p>Drag to explore and pinch to zoom. Tap the compass for the full island. Tap a dragon or its home to visit.</p><p>These eleven residents stay on Starfall Cay. Treats are free. Memories brighten the island and leave combat stats unchanged.</p>"}var Ge,Cs,Rs,e1,qr,sl,ui,Qn,ru,ou=He(()=>{zo();rl();Oo();nl();Ge=n=>document.getElementById(n),Cs={berry:"Berries",pear:"Pear",sun:"Sunfruit"},Rs={day:"Day",dusk:"Sunset",night:"Night",rain:"Rain",auto:"Auto"},e1={day:"in sunshine",night:"at night",rain:"in the rain",dusk:"at sunset"},qr=Object.keys(Yn),sl=n=>qr.find(e=>Yn[e].members.includes(n)),ui=n=>Tn.filter(e=>n.book[e]===2).length,Qn=(n,e,t)=>'<button class="medal" id="'+n+'" aria-label="'+t+'">'+yt(e)+"</button>",ru=(n,e,t)=>'<button id="'+n+'">'+yt(e)+"<span>"+t+"</span></button>"});function Ki(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function Ke(n,e,t){return Math.max(e,Math.min(t,n))}function sf(n,e){return(n%e+e)%e}function t1(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function n1(n,e,t){return n!==e?(t-n)/(e-n):0}function Ko(n,e,t){return(1-t)*n+t*e}function i1(n,e,t,i){return Ko(n,e,1-Math.exp(-t*i))}function r1(n,e=1){return e-Math.abs(sf(n,e*2)-e)}function s1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function o1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function a1(n,e){return n+Math.floor(Math.random()*(e-n+1))}function l1(n,e){return n+Math.random()*(e-n)}function c1(n){return n*(.5-Math.random())}function h1(n){n!==void 0&&(ep=n);let e=ep+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function u1(n){return n*$o}function f1(n){return n*Qs}function d1(n){return(n&n-1)===0&&n!==0}function p1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function m1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function g1(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),h=o((e+i)/2),f=s((e-i)/2),d=o((e-i)/2),p=s((i-e)/2),m=o((i-e)/2);switch(r){case"XYX":n.set(a*h,c*f,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*f,a*l);break;case"ZXZ":n.set(c*f,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*m,c*p,a*l);break;case"YXY":n.set(c*p,a*h,c*m,a*l);break;case"ZYZ":n.set(c*m,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function mi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ht(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function af(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ia(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function um(){let n=ia("canvas");return n.style.display="block",n}function Js(n){n in np||(np[n]=!0,console.warn(n))}function fm(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function y1(){let n={enabled:!0,workingColorSpace:es,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ut&&(r.r=er(r.r),r.g=er(r.g),r.b=er(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ut&&(r.r=Zs(r.r),r.g=Zs(r.g),r.b=Zs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===lr?ta:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Js("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Js("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[es]:{primaries:e,whitePoint:i,transfer:ta,toXYZ:ip,fromXYZ:rp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:e,whitePoint:i,transfer:ut,toXYZ:ip,fromXYZ:rp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),n}function er(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function cu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Nl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function uu(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Yr.fromArray(n,s);let a=r.x*Math.abs(Yr.x)+r.y*Math.abs(Yr.y)+r.z*Math.abs(Yr.z),c=e.dot(Yr),l=t.dot(Yr),h=i.dot(Yr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}function wu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function L1(n,e,t,i,r,s,o,a){let c;if(e.side===dn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===tr,a),c===null)return null;_l.copy(a),_l.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(_l);return l<t.near||l>t.far?null:{distance:l,point:_l.clone(),object:n}}function bl(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,gl),n.getVertexPosition(c,yl),n.getVertexPosition(l,xl);let h=L1(n,e,t,i,gl,yl,xl,mp);if(h){let f=new N;$i.getBarycoord(mp,gl,yl,xl,f),r&&(h.uv=$i.getInterpolatedAttribute(r,a,c,l,f,new ze)),s&&(h.uv1=$i.getInterpolatedAttribute(s,a,c,l,f,new ze)),o&&(h.normal=$i.getInterpolatedAttribute(o,a,c,l,f,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new N,materialIndex:0};$i.getNormal(gl,yl,xl,d.normal),h.face=d,h.barycoord=f}return h}function ss(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function rn(n){let e={};for(let t=0;t<n.length;t++){let i=ss(n[t]);for(let r in i)e[r]=i[r]}return e}function P1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function lf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}function wl(n,e,t,i,r,s){Xs.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Zo.x=s*Xs.x-r*Xs.y,Zo.y=r*Xs.x+s*Xs.y):Zo.copy(Xs),n.copy(e),n.x+=Zo.x,n.y+=Zo.y,n.applyMatrix4(mm)}function cf(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,f){let d=(o-s)/l-(a-s)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+f)+(c-a)/f;d*=h,p*=h,r(o,a,d,p)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}function O1(n,e){let t=1-n;return t*t*t*e}function z1(n,e){let t=1-n;return 3*t*t*n*e}function V1(n,e){return 3*(1-n)*n*n*e}function H1(n,e){return n*n*n*e}function Iu(n,e,t,i,r){return O1(n,e)+z1(n,t)+V1(n,i)+H1(n,r)}function Cl(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function G1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ff(n,e,t,i){let r=$1(i);switch(t){case $u:return n*e;case xc:return n*e/r.components*r.byteLength;case vc:return n*e/r.components*r.byteLength;case ef:return n*e*2/r.components*r.byteLength;case _c:return n*e*2/r.components*r.byteLength;case Ku:return n*e*3/r.components*r.byteLength;case $n:return n*e*4/r.components*r.byteLength;case bc:return n*e*4/r.components*r.byteLength;case wa:case Ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Aa:case Ea:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sc:case Tc:return Math.max(n,16)*Math.max(e,8)/4;case Mc:case wc:return Math.max(n,8)*Math.max(e,8)/2;case Ac:case Ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Lc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case kc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Uc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case zc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Vc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Hc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Gc:case Wc:case Xc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case qc:case Zc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Yc:case Qc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $1(n){switch(n){case _i:case Yu:return{byteLength:1,components:1};case ao:case Qu:case lo:return{byteLength:2,components:1};case gc:case yc:return{byteLength:2,components:4};case Rr:case mc:case bi:return{byteLength:4,components:1};case Ju:case ju:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}var Tp,Hu,Ap,Gu,rc,Di,tr,dn,ft,vi,$r,ba,Wu,Xu,Ep,Tr,Cp,Rp,Lp,Pp,Ip,kp,Dp,Fp,Ll,Pl,Np,Up,Bp,Op,zp,Vp,Hp,Gp,Wp,sc,oc,ac,Kr,lc,cc,hc,uc,qu,Xp,qp,ar,Zp,Yp,Qp,Jp,jp,$p,Kp,Zu,is,rs,fc,dc,Ma,Il,wr,kl,An,em,Sa,yi,pc,Fi,_i,Yu,Qu,ao,mc,Rr,bi,lo,gc,yc,co,Ju,ju,$u,Ku,$n,Ys,ho,xc,vc,ef,_c,bc,wa,Ta,Aa,Ea,Mc,Sc,wc,Tc,Ac,Ec,Cc,Rc,Lc,Pc,Ic,kc,Dc,Fc,Nc,Uc,Bc,Oc,zc,Vc,Hc,Gc,Wc,Xc,qc,Zc,Yc,Qc,ea,Dl,Rl,Fu,Nu,Uu,tm,nm,tf,im,lr,Un,es,ta,ut,jr,Bu,rm,sm,om,nf,am,lm,cm,hm,Fl,rf,gi,na,nr,tn,ep,$o,Qs,of,ze,ir,N,au,tp,qe,lu,np,ip,rp,rt,Ls,Nl,x1,js,v1,hu,hn,at,Ul,jn,ra,Bl,ki,Zi,fi,ol,Ps,Is,ks,xr,vr,Zr,Ho,al,ll,Yr,_1,Go,fu,Ar,Yi,du,cl,_r,pu,hl,mu,Ol,ct,Ds,di,b1,M1,br,ul,Fn,sp,op,xi,sa,S1,ap,Fs,Qi,fl,Wo,w1,T1,lp,cp,hp,up,A1,Ns,gu,wt,pi,Ji,yu,ji,Us,Bs,fp,xu,vu,_u,bu,Mu,Su,$i,dm,Mr,dl,te,nn,E1,rr,un,zt,pl,C1,Nt,oa,aa,Xe,R1,Jn,Tu,Os,Nn,Xo,Yt,pt,dp,Qr,ml,pp,gl,yl,xl,Au,vl,mp,_l,Qe,$s,pm,I1,k1,fn,la,Sr,gp,yp,cn,zs,Vs,zl,ca,Vl,Ft,D1,Ks,ts,Hl,ln,ha,eo,Hs,qo,Gs,Ws,Xs,Zo,mm,Ml,Yo,Sl,xp,Eu,vp,ua,Gl,fa,qs,_p,Tl,bp,F1,Qo,Jo,to,Cu,N1,U1,Ii,Jr,B1,Al,no,da,pa,ma,Wl,ga,El,Ru,Lu,Pu,Gt,io,ya,sr,xa,$t,Xl,ql,ns,Zl,Yl,Ql,Bn,Er,Jl,jl,$l,va,Cr,Kl,ec,gm,tc,ro,_a,ku,Mp,Sp,nc,wp,jo,Du,Ou,so,or,zu,oo,ic,hf,W1,uf,X1,q1,Z1,Y1,Q1,J1,j1,Vu,St,U3,df=He(()=>{Tp=0,Hu=1,Ap=2,Gu=1,rc=2,Di=3,tr=0,dn=1,ft=2,vi=0,$r=1,ba=2,Wu=3,Xu=4,Ep=5,Tr=100,Cp=101,Rp=102,Lp=103,Pp=104,Ip=200,kp=201,Dp=202,Fp=203,Ll=204,Pl=205,Np=206,Up=207,Bp=208,Op=209,zp=210,Vp=211,Hp=212,Gp=213,Wp=214,sc=0,oc=1,ac=2,Kr=3,lc=4,cc=5,hc=6,uc=7,qu=0,Xp=1,qp=2,ar=0,Zp=1,Yp=2,Qp=3,Jp=4,jp=5,$p=6,Kp=7,Zu=300,is=301,rs=302,fc=303,dc=304,Ma=306,Il=1e3,wr=1001,kl=1002,An=1003,em=1004,Sa=1005,yi=1006,pc=1007,Fi=1008,_i=1009,Yu=1010,Qu=1011,ao=1012,mc=1013,Rr=1014,bi=1015,lo=1016,gc=1017,yc=1018,co=1020,Ju=35902,ju=35899,$u=1021,Ku=1022,$n=1023,Ys=1026,ho=1027,xc=1028,vc=1029,ef=1030,_c=1031,bc=1033,wa=33776,Ta=33777,Aa=33778,Ea=33779,Mc=35840,Sc=35841,wc=35842,Tc=35843,Ac=36196,Ec=37492,Cc=37496,Rc=37808,Lc=37809,Pc=37810,Ic=37811,kc=37812,Dc=37813,Fc=37814,Nc=37815,Uc=37816,Bc=37817,Oc=37818,zc=37819,Vc=37820,Hc=37821,Gc=36492,Wc=36494,Xc=36495,qc=36283,Zc=36284,Yc=36285,Qc=36286,ea=2300,Dl=2301,Rl=2302,Fu=2400,Nu=2401,Uu=2402,tm=3200,nm=3201,tf=0,im=1,lr="",Un="srgb",es="srgb-linear",ta="linear",ut="srgb",jr=7680,Bu=519,rm=512,sm=513,om=514,nf=515,am=516,lm=517,cm=518,hm=519,Fl=35044,rf="300 es",gi=2e3,na=2001,nr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ep=1234567,$o=Math.PI/180,Qs=180/Math.PI;of={DEG2RAD:$o,RAD2DEG:Qs,generateUUID:Ki,clamp:Ke,euclideanModulo:sf,mapLinear:t1,inverseLerp:n1,lerp:Ko,damp:i1,pingpong:r1,smoothstep:s1,smootherstep:o1,randInt:a1,randFloat:l1,randFloatSpread:c1,seededRandom:h1,degToRad:u1,radToDeg:f1,isPowerOfTwo:d1,ceilPowerOfTwo:p1,floorPowerOfTwo:m1,setQuaternionFromProperEuler:g1,normalize:ht,denormalize:mi},ze=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ir=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],h=i[r+2],f=i[r+3],d=s[o+0],p=s[o+1],m=s[o+2],y=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=m,e[t+3]=y;return}if(f!==y||c!==d||l!==p||h!==m){let g=1-a,u=c*d+l*p+h*m+f*y,v=u>=0?1:-1,b=1-u*u;if(b>Number.EPSILON){let S=Math.sqrt(b),A=Math.atan2(S,u*v);g=Math.sin(g*A)/S,a=Math.sin(a*A)/S}let x=a*v;if(c=c*g+d*x,l=l*g+p*x,h=h*g+m*x,f=f*g+y*x,g===1-a){let S=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=S,l*=S,h*=S,f*=S}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],f=s[o],d=s[o+1],p=s[o+2],m=s[o+3];return e[t]=a*m+h*f+c*p-l*d,e[t+1]=c*m+h*d+l*f-a*p,e[t+2]=l*m+h*p+a*d-c*f,e[t+3]=h*m-a*f-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),f=a(s/2),d=c(i/2),p=c(r/2),m=c(s/2);switch(o){case"XYZ":this._x=d*h*f+l*p*m,this._y=l*p*f-d*h*m,this._z=l*h*m+d*p*f,this._w=l*h*f-d*p*m;break;case"YXZ":this._x=d*h*f+l*p*m,this._y=l*p*f-d*h*m,this._z=l*h*m-d*p*f,this._w=l*h*f+d*p*m;break;case"ZXY":this._x=d*h*f-l*p*m,this._y=l*p*f+d*h*m,this._z=l*h*m+d*p*f,this._w=l*h*f-d*p*m;break;case"ZYX":this._x=d*h*f-l*p*m,this._y=l*p*f+d*h*m,this._z=l*h*m-d*p*f,this._w=l*h*f+d*p*m;break;case"YZX":this._x=d*h*f+l*p*m,this._y=l*p*f+d*h*m,this._z=l*h*m-d*p*f,this._w=l*h*f-d*p*m;break;case"XZY":this._x=d*h*f-l*p*m,this._y=l*p*f-d*h*m,this._z=l*h*m+d*p*f,this._w=l*h*f+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],d=i+a+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(h-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-r*a,this._w=o*h-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),h=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+c*l+o*f-a*h,this.y=i+c*h+a*l-s*f,this.z=r+c*f+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return au.copy(this).projectOnVector(e),this.sub(au)}reflect(e){return this.sub(au.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},au=new N,tp=new ir,qe=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],d=i[2],p=i[5],m=i[8],y=r[0],g=r[3],u=r[6],v=r[1],b=r[4],x=r[7],S=r[2],A=r[5],T=r[8];return s[0]=o*y+a*v+c*S,s[3]=o*g+a*b+c*A,s[6]=o*u+a*x+c*T,s[1]=l*y+h*v+f*S,s[4]=l*g+h*b+f*A,s[7]=l*u+h*x+f*T,s[2]=d*y+p*v+m*S,s[5]=d*g+p*b+m*A,s[8]=d*u+p*x+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*s*h+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*o-a*l,d=a*c-h*s,p=l*s-o*c,m=t*f+i*d+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=f*y,e[1]=(r*l-h*i)*y,e[2]=(a*i-r*o)*y,e[3]=d*y,e[4]=(h*t-r*c)*y,e[5]=(r*s-a*t)*y,e[6]=p*y,e[7]=(i*c-l*t)*y,e[8]=(o*t-i*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(lu.makeScale(e,t)),this}rotate(e){return this.premultiply(lu.makeRotation(-e)),this}translate(e,t){return this.premultiply(lu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lu=new qe;np={};ip=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rp=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);rt=y1();Nl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ls===void 0&&(Ls=ia("canvas")),Ls.width=e.width,Ls.height=e.height;let r=Ls.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ls}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ia("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=er(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(er(t[i]/255)*255):t[i]=er(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},x1=0,js=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=Ki(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(cu(r[o].image)):s.push(cu(r[o]))}else s=cu(r);i.url=s}return t||(e.images[this.uuid]=i),i}};v1=0,hu=new N,hn=class n extends nr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=wr,r=wr,s=yi,o=Fi,a=$n,c=_i,l=n.DEFAULT_ANISOTROPY,h=lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=Ki(),this.name="",this.source=new js(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(hu).x}get height(){return this.source.getSize(hu).y}get depth(){return this.source.getSize(hu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Il:e.x=e.x-Math.floor(e.x);break;case wr:e.x=e.x<0?0:1;break;case kl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Il:e.y=e.y-Math.floor(e.y);break;case wr:e.y=e.y<0?0:1;break;case kl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Zu;hn.DEFAULT_ANISOTROPY=1;at=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],h=c[4],f=c[8],d=c[1],p=c[5],m=c[9],y=c[2],g=c[6],u=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+y)<.1&&Math.abs(m+g)<.1&&Math.abs(l+p+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,x=(p+1)/2,S=(u+1)/2,A=(h+d)/4,T=(f+y)/4,R=(m+g)/4;return b>x&&b>S?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=A/i,s=T/i):x>S?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=A/r,s=R/r):S<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),i=T/s,r=R/s),this.set(i,r,s,t),this}let v=Math.sqrt((g-m)*(g-m)+(f-y)*(f-y)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(f-y)/v,this.z=(d-h)/v,this.w=Math.acos((l+p+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ul=class extends nr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new hn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:yi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new js(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends Ul{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ra=class extends hn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Bl=class extends hn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ki=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,fi):fi.fromBufferAttribute(s,o),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ol.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ol.copy(i.boundingBox)),ol.applyMatrix4(e.matrixWorld),this.union(ol)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ho),al.subVectors(this.max,Ho),Ps.subVectors(e.a,Ho),Is.subVectors(e.b,Ho),ks.subVectors(e.c,Ho),xr.subVectors(Is,Ps),vr.subVectors(ks,Is),Zr.subVectors(Ps,ks);let t=[0,-xr.z,xr.y,0,-vr.z,vr.y,0,-Zr.z,Zr.y,xr.z,0,-xr.x,vr.z,0,-vr.x,Zr.z,0,-Zr.x,-xr.y,xr.x,0,-vr.y,vr.x,0,-Zr.y,Zr.x,0];return!uu(t,Ps,Is,ks,al)||(t=[1,0,0,0,1,0,0,0,1],!uu(t,Ps,Is,ks,al))?!1:(ll.crossVectors(xr,vr),t=[ll.x,ll.y,ll.z],uu(t,Ps,Is,ks,al))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zi=[new N,new N,new N,new N,new N,new N,new N,new N],fi=new N,ol=new ki,Ps=new N,Is=new N,ks=new N,xr=new N,vr=new N,Zr=new N,Ho=new N,al=new N,ll=new N,Yr=new N;_1=new ki,Go=new N,fu=new N,Ar=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):_1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Go.subVectors(e,this.center);let t=Go.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Go,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Go.copy(e.center).add(fu)),this.expandByPoint(Go.copy(e.center).sub(fu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Yi=new N,du=new N,cl=new N,_r=new N,pu=new N,hl=new N,mu=new N,Ol=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yi.copy(this.origin).addScaledVector(this.direction,t),Yi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){du.copy(e).add(t).multiplyScalar(.5),cl.copy(t).sub(e).normalize(),_r.copy(this.origin).sub(du);let s=e.distanceTo(t)*.5,o=-this.direction.dot(cl),a=_r.dot(this.direction),c=-_r.dot(cl),l=_r.lengthSq(),h=Math.abs(1-o*o),f,d,p,m;if(h>0)if(f=o*c-a,d=o*a-c,m=s*h,f>=0)if(d>=-m)if(d<=m){let y=1/h;f*=y,d*=y,p=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*c)+l;else d=-s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*c)+l;else d<=-m?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-c),s),p=-f*f+d*(d+2*c)+l):d<=m?(f=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+l):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-c),s),p=-f*f+d*(d+2*c)+l);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(du).addScaledVector(cl,d),p}intersectSphere(e,t){Yi.subVectors(e.center,this.origin);let i=Yi.dot(this.direction),r=Yi.dot(Yi)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Yi)!==null}intersectTriangle(e,t,i,r,s){pu.subVectors(t,e),hl.subVectors(i,e),mu.crossVectors(pu,hl);let o=this.direction.dot(mu),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_r.subVectors(this.origin,e);let c=a*this.direction.dot(hl.crossVectors(_r,hl));if(c<0)return null;let l=a*this.direction.dot(pu.cross(_r));if(l<0||c+l>o)return null;let h=-a*_r.dot(mu);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ct=class n{constructor(e,t,i,r,s,o,a,c,l,h,f,d,p,m,y,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,h,f,d,p,m,y,g)}set(e,t,i,r,s,o,a,c,l,h,f,d,p,m,y,g){let u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=r,u[1]=s,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=h,u[10]=f,u[14]=d,u[3]=p,u[7]=m,u[11]=y,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Ds.setFromMatrixColumn(e,0).length(),s=1/Ds.setFromMatrixColumn(e,1).length(),o=1/Ds.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=o*h,p=o*f,m=a*h,y=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=p+m*l,t[5]=d-y*l,t[9]=-a*c,t[2]=y-d*l,t[6]=m+p*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,p=c*f,m=l*h,y=l*f;t[0]=d+y*a,t[4]=m*a-p,t[8]=o*l,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=p*a-m,t[6]=y+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,p=c*f,m=l*h,y=l*f;t[0]=d-y*a,t[4]=-o*f,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*h,t[9]=y-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,p=o*f,m=a*h,y=a*f;t[0]=c*h,t[4]=m*l-p,t[8]=d*l+y,t[1]=c*f,t[5]=y*l+d,t[9]=p*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,p=o*l,m=a*c,y=a*l;t[0]=c*h,t[4]=y-d*f,t[8]=m*f+p,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=p*f+m,t[10]=d-y*f}else if(e.order==="XZY"){let d=o*c,p=o*l,m=a*c,y=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=d*f+y,t[5]=o*h,t[9]=p*f-m,t[2]=m*f-p,t[6]=a*h,t[10]=y*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(b1,e,M1)}lookAt(e,t,i){let r=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),br.crossVectors(i,Fn),br.lengthSq()===0&&(Math.abs(i.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),br.crossVectors(i,Fn)),br.normalize(),ul.crossVectors(Fn,br),r[0]=br.x,r[4]=ul.x,r[8]=Fn.x,r[1]=br.y,r[5]=ul.y,r[9]=Fn.y,r[2]=br.z,r[6]=ul.z,r[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],d=i[9],p=i[13],m=i[2],y=i[6],g=i[10],u=i[14],v=i[3],b=i[7],x=i[11],S=i[15],A=r[0],T=r[4],R=r[8],M=r[12],_=r[1],w=r[5],P=r[9],E=r[13],I=r[2],F=r[6],k=r[10],z=r[14],B=r[3],q=r[7],Z=r[11],X=r[15];return s[0]=o*A+a*_+c*I+l*B,s[4]=o*T+a*w+c*F+l*q,s[8]=o*R+a*P+c*k+l*Z,s[12]=o*M+a*E+c*z+l*X,s[1]=h*A+f*_+d*I+p*B,s[5]=h*T+f*w+d*F+p*q,s[9]=h*R+f*P+d*k+p*Z,s[13]=h*M+f*E+d*z+p*X,s[2]=m*A+y*_+g*I+u*B,s[6]=m*T+y*w+g*F+u*q,s[10]=m*R+y*P+g*k+u*Z,s[14]=m*M+y*E+g*z+u*X,s[3]=v*A+b*_+x*I+S*B,s[7]=v*T+b*w+x*F+S*q,s[11]=v*R+b*P+x*k+S*Z,s[15]=v*M+b*E+x*z+S*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],d=e[10],p=e[14],m=e[3],y=e[7],g=e[11],u=e[15];return m*(+s*c*f-r*l*f-s*a*d+i*l*d+r*a*p-i*c*p)+y*(+t*c*p-t*l*d+s*o*d-r*o*p+r*l*h-s*c*h)+g*(+t*l*f-t*a*p-s*o*f+i*o*p+s*a*h-i*l*h)+u*(-r*a*h-t*c*f+t*a*d+r*o*f-i*o*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],d=e[10],p=e[11],m=e[12],y=e[13],g=e[14],u=e[15],v=f*g*l-y*d*l+y*c*p-a*g*p-f*c*u+a*d*u,b=m*d*l-h*g*l-m*c*p+o*g*p+h*c*u-o*d*u,x=h*y*l-m*f*l+m*a*p-o*y*p-h*a*u+o*f*u,S=m*f*c-h*y*c-m*a*d+o*y*d+h*a*g-o*f*g,A=t*v+i*b+r*x+s*S;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/A;return e[0]=v*T,e[1]=(y*d*s-f*g*s-y*r*p+i*g*p+f*r*u-i*d*u)*T,e[2]=(a*g*s-y*c*s+y*r*l-i*g*l-a*r*u+i*c*u)*T,e[3]=(f*c*s-a*d*s-f*r*l+i*d*l+a*r*p-i*c*p)*T,e[4]=b*T,e[5]=(h*g*s-m*d*s+m*r*p-t*g*p-h*r*u+t*d*u)*T,e[6]=(m*c*s-o*g*s-m*r*l+t*g*l+o*r*u-t*c*u)*T,e[7]=(o*d*s-h*c*s+h*r*l-t*d*l-o*r*p+t*c*p)*T,e[8]=x*T,e[9]=(m*f*s-h*y*s-m*i*p+t*y*p+h*i*u-t*f*u)*T,e[10]=(o*y*s-m*a*s+m*i*l-t*y*l-o*i*u+t*a*u)*T,e[11]=(h*a*s-o*f*s-h*i*l+t*f*l+o*i*p-t*a*p)*T,e[12]=S*T,e[13]=(h*y*r-m*f*r+m*i*d-t*y*d-h*i*g+t*f*g)*T,e[14]=(m*a*r-o*y*r-m*i*c+t*y*c+o*i*g-t*a*g)*T,e[15]=(o*f*r-h*a*r+h*i*c-t*f*c-o*i*d+t*a*d)*T,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,f=a+a,d=s*l,p=s*h,m=s*f,y=o*h,g=o*f,u=a*f,v=c*l,b=c*h,x=c*f,S=i.x,A=i.y,T=i.z;return r[0]=(1-(y+u))*S,r[1]=(p+x)*S,r[2]=(m-b)*S,r[3]=0,r[4]=(p-x)*A,r[5]=(1-(d+u))*A,r[6]=(g+v)*A,r[7]=0,r[8]=(m+b)*T,r[9]=(g-v)*T,r[10]=(1-(d+y))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Ds.set(r[0],r[1],r[2]).length(),o=Ds.set(r[4],r[5],r[6]).length(),a=Ds.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],di.copy(this);let l=1/s,h=1/o,f=1/a;return di.elements[0]*=l,di.elements[1]*=l,di.elements[2]*=l,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=f,di.elements[9]*=f,di.elements[10]*=f,t.setFromRotationMatrix(di),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=gi,c=!1){let l=this.elements,h=2*s/(t-e),f=2*s/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r),m,y;if(c)m=s/(o-s),y=o*s/(o-s);else if(a===gi)m=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===na)m=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=gi,c=!1){let l=this.elements,h=2/(t-e),f=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r),m,y;if(c)m=1/(o-s),y=o/(o-s);else if(a===gi)m=-2/(o-s),y=-(o+s)/(o-s);else if(a===na)m=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ds=new N,di=new ct,b1=new N(0,0,0),M1=new N(1,1,1),br=new N,ul=new N,Fn=new N,sp=new ct,op=new ir,xi=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],f=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ke(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return sp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return op.setFromEuler(this),this.setFromQuaternion(op,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";sa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},S1=0,ap=new N,Fs=new ir,Qi=new ct,fl=new N,Wo=new N,w1=new N,T1=new ir,lp=new N(1,0,0),cp=new N(0,1,0),hp=new N(0,0,1),up={type:"added"},A1={type:"removed"},Ns={type:"childadded",child:null},gu={type:"childremoved",child:null},wt=class n extends nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:S1++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new xi,i=new ir,r=new N(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ct},normalMatrix:{value:new qe}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.premultiply(Fs),this}rotateX(e){return this.rotateOnAxis(lp,e)}rotateY(e){return this.rotateOnAxis(cp,e)}rotateZ(e){return this.rotateOnAxis(hp,e)}translateOnAxis(e,t){return ap.copy(e).applyQuaternion(this.quaternion),this.position.add(ap.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lp,e)}translateY(e){return this.translateOnAxis(cp,e)}translateZ(e){return this.translateOnAxis(hp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?fl.copy(e):fl.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(Wo,fl,this.up):Qi.lookAt(fl,Wo,this.up),this.quaternion.setFromRotationMatrix(Qi),r&&(Qi.extractRotation(r.matrixWorld),Fs.setFromRotationMatrix(Qi),this.quaternion.premultiply(Fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(up),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(A1),gu.child=e,this.dispatchEvent(gu),gu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(up),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,e,w1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,T1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),f=o(e.shapes),d=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};wt.DEFAULT_UP=new N(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;pi=new N,Ji=new N,yu=new N,ji=new N,Us=new N,Bs=new N,fp=new N,xu=new N,vu=new N,_u=new N,bu=new at,Mu=new at,Su=new at,$i=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),pi.subVectors(e,t),r.cross(pi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){pi.subVectors(r,t),Ji.subVectors(i,t),yu.subVectors(e,t);let o=pi.dot(pi),a=pi.dot(Ji),c=pi.dot(yu),l=Ji.dot(Ji),h=Ji.dot(yu),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,p=(l*c-a*h)*d,m=(o*h-a*c)*d;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,ji)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ji.x),c.addScaledVector(o,ji.y),c.addScaledVector(a,ji.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return bu.setScalar(0),Mu.setScalar(0),Su.setScalar(0),bu.fromBufferAttribute(e,t),Mu.fromBufferAttribute(e,i),Su.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(bu,s.x),o.addScaledVector(Mu,s.y),o.addScaledVector(Su,s.z),o}static isFrontFacing(e,t,i,r){return pi.subVectors(i,t),Ji.subVectors(e,t),pi.cross(Ji).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),pi.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Us.subVectors(r,i),Bs.subVectors(s,i),xu.subVectors(e,i);let c=Us.dot(xu),l=Bs.dot(xu);if(c<=0&&l<=0)return t.copy(i);vu.subVectors(e,r);let h=Us.dot(vu),f=Bs.dot(vu);if(h>=0&&f<=h)return t.copy(r);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(Us,o);_u.subVectors(e,s);let p=Us.dot(_u),m=Bs.dot(_u);if(m>=0&&p<=m)return t.copy(s);let y=p*l-c*m;if(y<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(i).addScaledVector(Bs,a);let g=h*m-p*f;if(g<=0&&f-h>=0&&p-m>=0)return fp.subVectors(s,r),a=(f-h)/(f-h+(p-m)),t.copy(r).addScaledVector(fp,a);let u=1/(g+y+d);return o=y*u,a=d*u,t.copy(i).addScaledVector(Us,o).addScaledVector(Bs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},dm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mr={h:0,s:0,l:0},dl={h:0,s:0,l:0};te=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,rt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=rt.workingColorSpace){if(e=sf(e,1),t=Ke(t,0,1),i=Ke(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=wu(o,s,e+1/3),this.g=wu(o,s,e),this.b=wu(o,s,e-1/3)}return rt.colorSpaceToWorking(this,r),this}setStyle(e,t=Un){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Un){let i=dm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}copyLinearToSRGB(e){return this.r=Zs(e.r),this.g=Zs(e.g),this.b=Zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Un){return rt.workingToColorSpace(nn.copy(this),e),Math.round(Ke(nn.r*255,0,255))*65536+Math.round(Ke(nn.g*255,0,255))*256+Math.round(Ke(nn.b*255,0,255))}getHexString(e=Un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(nn.copy(this),t);let i=nn.r,r=nn.g,s=nn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-i)/f+2;break;case s:c=(i-r)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=Un){rt.workingToColorSpace(nn.copy(this),e);let t=nn.r,i=nn.g,r=nn.b;return e!==Un?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Mr),this.setHSL(Mr.h+e,Mr.s+t,Mr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Mr),e.getHSL(dl);let i=Ko(Mr.h,dl.h,t),r=Ko(Mr.s,dl.s,t),s=Ko(Mr.l,dl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new te;te.NAMES=dm;E1=0,rr=class extends nr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=$r,this.side=tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ll,this.blendDst=Pl,this.blendEquation=Tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jr,this.stencilZFail=jr,this.stencilZPass=jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==$r&&(i.blending=this.blending),this.side!==tr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ll&&(i.blendSrc=this.blendSrc),this.blendDst!==Pl&&(i.blendDst=this.blendDst),this.blendEquation!==Tr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Kr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==jr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==jr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==jr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},un=class extends rr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},zt=new N,pl=new ze,C1=0,Nt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:C1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Fl,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)pl.fromBufferAttribute(this,t),pl.applyMatrix3(e),this.setXY(t,pl.x,pl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=mi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ht(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=mi(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=mi(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=mi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=mi(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),r=ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),r=ht(r,this.array),s=ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fl&&(e.usage=this.usage),e}},oa=class extends Nt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},aa=class extends Nt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Xe=class extends Nt{constructor(e,t,i){super(new Float32Array(e),t,i)}},R1=0,Jn=new ct,Tu=new wt,Os=new N,Nn=new ki,Xo=new ki,Yt=new N,pt=class n extends nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:R1++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(af(e)?aa:oa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new qe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,i){return Jn.makeTranslation(e,t,i),this.applyMatrix4(Jn),this}scale(e,t,i){return Jn.makeScale(e,t,i),this.applyMatrix4(Jn),this}lookAt(e){return Tu.lookAt(e),Tu.updateMatrix(),this.applyMatrix4(Tu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xe(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Nn.setFromBufferAttribute(s),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ar);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Xo.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(Nn.min,Xo.min),Nn.expandByPoint(Yt),Yt.addVectors(Nn.max,Xo.max),Nn.expandByPoint(Yt)):(Nn.expandByPoint(Xo.min),Nn.expandByPoint(Xo.max))}Nn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Yt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Yt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Yt.fromBufferAttribute(a,l),c&&(Os.fromBufferAttribute(e,l),Yt.add(Os)),r=Math.max(r,i.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new N,c[R]=new N;let l=new N,h=new N,f=new N,d=new ze,p=new ze,m=new ze,y=new N,g=new N;function u(R,M,_){l.fromBufferAttribute(i,R),h.fromBufferAttribute(i,M),f.fromBufferAttribute(i,_),d.fromBufferAttribute(s,R),p.fromBufferAttribute(s,M),m.fromBufferAttribute(s,_),h.sub(l),f.sub(l),p.sub(d),m.sub(d);let w=1/(p.x*m.y-m.x*p.y);isFinite(w)&&(y.copy(h).multiplyScalar(m.y).addScaledVector(f,-p.y).multiplyScalar(w),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(w),a[R].add(y),a[M].add(y),a[_].add(y),c[R].add(g),c[M].add(g),c[_].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let R=0,M=v.length;R<M;++R){let _=v[R],w=_.start,P=_.count;for(let E=w,I=w+P;E<I;E+=3)u(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let b=new N,x=new N,S=new N,A=new N;function T(R){S.fromBufferAttribute(r,R),A.copy(S);let M=a[R];b.copy(M),b.sub(S.multiplyScalar(S.dot(M))).normalize(),x.crossVectors(A,M);let w=x.dot(c[R])<0?-1:1;o.setXYZW(R,b.x,b.y,b.z,w)}for(let R=0,M=v.length;R<M;++R){let _=v[R],w=_.start,P=_.count;for(let E=w,I=w+P;E<I;E+=3)T(e.getX(E+0)),T(e.getX(E+1)),T(e.getX(E+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new N,s=new N,o=new N,a=new N,c=new N,l=new N,h=new N,f=new N;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),p=0,m=0;for(let y=0,g=c.length;y<g;y++){a.isInterleavedBufferAttribute?p=c[y]*a.data.stride+a.offset:p=c[y]*h;for(let u=0;u<h;u++)d[m++]=l[p++]}return new Nt(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],p=e(d,i);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let p=l[f];h.push(p.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],f=s[l];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},dp=new ct,Qr=new Ol,ml=new Ar,pp=new N,gl=new N,yl=new N,xl=new N,Au=new N,vl=new N,mp=new N,_l=new N,Qe=class extends wt{constructor(e=new pt,t=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){vl.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],f=s[c];h!==0&&(Au.fromBufferAttribute(f,e),o?vl.addScaledVector(Au,h):vl.addScaledVector(Au.sub(t),h))}t.add(vl)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ml.copy(i.boundingSphere),ml.applyMatrix4(s),Qr.copy(e.ray).recast(e.near),!(ml.containsPoint(Qr.origin)===!1&&(Qr.intersectSphere(ml,pp)===null||Qr.origin.distanceToSquared(pp)>(e.far-e.near)**2))&&(dp.copy(s).invert(),Qr.copy(e.ray).applyMatrix4(dp),!(i.boundingBox!==null&&Qr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Qr)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let g=d[m],u=o[g.materialIndex],v=Math.max(g.start,p.start),b=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let x=v,S=b;x<S;x+=3){let A=a.getX(x),T=a.getX(x+1),R=a.getX(x+2);r=bl(this,u,e,i,l,h,f,A,T,R),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let g=m,u=y;g<u;g+=3){let v=a.getX(g),b=a.getX(g+1),x=a.getX(g+2);r=bl(this,o,e,i,l,h,f,v,b,x),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let g=d[m],u=o[g.materialIndex],v=Math.max(g.start,p.start),b=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let x=v,S=b;x<S;x+=3){let A=x,T=x+1,R=x+2;r=bl(this,u,e,i,l,h,f,A,T,R),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let g=m,u=y;g<u;g+=3){let v=g,b=g+1,x=g+2;r=bl(this,o,e,i,l,h,f,v,b,x),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};$s=class n extends pt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],f=[],d=0,p=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(f,2));function m(y,g,u,v,b,x,S,A,T,R,M){let _=x/T,w=S/R,P=x/2,E=S/2,I=A/2,F=T+1,k=R+1,z=0,B=0,q=new N;for(let Z=0;Z<k;Z++){let X=Z*w-E;for(let ne=0;ne<F;ne++){let fe=ne*_-P;q[y]=fe*v,q[g]=X*b,q[u]=I,l.push(q.x,q.y,q.z),q[y]=0,q[g]=0,q[u]=A>0?1:-1,h.push(q.x,q.y,q.z),f.push(ne/T),f.push(1-Z/R),z+=1}}for(let Z=0;Z<R;Z++)for(let X=0;X<T;X++){let ne=d+X+F*Z,fe=d+X+F*(Z+1),he=d+(X+1)+F*(Z+1),de=d+(X+1)+F*Z;c.push(ne,fe,de),c.push(fe,he,de),B+=6}a.addGroup(p,B,M),p+=B,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};pm={clone:ss,merge:rn},I1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,k1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends rr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=I1,this.fragmentShader=k1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ss(e.uniforms),this.uniformsGroups=P1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},la=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Sr=new N,gp=new ze,yp=new ze,cn=class extends la{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($o*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qs*2*Math.atan(Math.tan($o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z),Sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z)}getViewSize(e,t){return this.getViewBounds(e,gp,yp),t.subVectors(yp,gp)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($o*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},zs=-90,Vs=1,zl=class extends wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new cn(zs,Vs,e,t);r.layers=this.layers,this.add(r);let s=new cn(zs,Vs,e,t);s.layers=this.layers,this.add(s);let o=new cn(zs,Vs,e,t);o.layers=this.layers,this.add(o);let a=new cn(zs,Vs,e,t);a.layers=this.layers,this.add(a);let c=new cn(zs,Vs,e,t);c.layers=this.layers,this.add(c);let l=new cn(zs,Vs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===gi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===na)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(f,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ca=class extends hn{constructor(e=[],t=is,i,r,s,o,a,c,l,h){super(e,t,i,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vl=class extends jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ca(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new $s(5,5,5),s=new fn({name:"CubemapFromEquirect",uniforms:ss(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:dn,blending:vi});s.uniforms.tEquirect.value=t;let o=new Qe(r,s),a=t.minFilter;return t.minFilter===Fi&&(t.minFilter=yi),new zl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Ft=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},D1={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,i),u=this._getHandJoint(l,y);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,m=.005;l.inputState.pinching&&d>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(D1)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ft;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ts=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Fl,this.updateRanges=[],this.version=0,this.uuid=Ki()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ki()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ki()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ln=new N,ha=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=mi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ht(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=mi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=mi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=mi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=mi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),r=ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),r=ht(r,this.array),s=ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},eo=class extends rr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qo=new N,Gs=new N,Ws=new N,Xs=new ze,Zo=new ze,mm=new ct,Ml=new N,Yo=new N,Sl=new N,xp=new ze,Eu=new ze,vp=new ze,ua=class extends wt{constructor(e=new eo){if(super(),this.isSprite=!0,this.type="Sprite",Hs===void 0){Hs=new pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Hl(t,5);Hs.setIndex([0,1,2,0,2,3]),Hs.setAttribute("position",new ha(i,3,0,!1)),Hs.setAttribute("uv",new ha(i,2,3,!1))}this.geometry=Hs,this.material=e,this.center=new ze(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gs.setFromMatrixScale(this.matrixWorld),mm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ws.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gs.multiplyScalar(-Ws.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;wl(Ml.set(-.5,-.5,0),Ws,o,Gs,r,s),wl(Yo.set(.5,-.5,0),Ws,o,Gs,r,s),wl(Sl.set(.5,.5,0),Ws,o,Gs,r,s),xp.set(0,0),Eu.set(1,0),vp.set(1,1);let a=e.ray.intersectTriangle(Ml,Yo,Sl,!1,qo);if(a===null&&(wl(Yo.set(-.5,.5,0),Ws,o,Gs,r,s),Eu.set(0,1),a=e.ray.intersectTriangle(Ml,Sl,Yo,!1,qo),a===null))return;let c=e.ray.origin.distanceTo(qo);c<e.near||c>e.far||t.push({distance:c,point:qo.clone(),uv:$i.getInterpolation(qo,Ml,Yo,Sl,xp,Eu,vp,new ze),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};Gl=class extends hn{constructor(e=null,t=1,i=1,r,s,o,a,c,l=An,h=An,f,d){super(null,o,a,c,l,h,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},fa=class extends Nt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qs=new ct,_p=new ct,Tl=[],bp=new ki,F1=new ct,Qo=new Qe,Jo=new Ar,to=class extends Qe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,F1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ki),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qs),bp.copy(e.boundingBox).applyMatrix4(qs),this.boundingBox.union(bp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ar),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qs),Jo.copy(e.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Jo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Qo.geometry=this.geometry,Qo.material=this.material,Qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jo.copy(this.boundingSphere),Jo.applyMatrix4(i),e.ray.intersectsSphere(Jo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,qs),_p.multiplyMatrices(i,qs),Qo.matrixWorld=_p,Qo.raycast(e,Tl);for(let o=0,a=Tl.length;o<a;o++){let c=Tl[o];c.instanceId=s,c.object=this,t.push(c)}Tl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new fa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Gl(new Float32Array(r*this.count),r,this.count,xc,bi));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Cu=new N,N1=new N,U1=new qe,Ii=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Cu.subVectors(i,t).cross(N1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Cu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||U1.getNormalMatrix(e),r=this.coplanarPoint(Cu).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Jr=new Ar,B1=new ze(.5,.5),Al=new N,no=class{constructor(e=new Ii,t=new Ii,i=new Ii,r=new Ii,s=new Ii,o=new Ii){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=gi,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],f=s[5],d=s[6],p=s[7],m=s[8],y=s[9],g=s[10],u=s[11],v=s[12],b=s[13],x=s[14],S=s[15];if(r[0].setComponents(l-o,p-h,u-m,S-v).normalize(),r[1].setComponents(l+o,p+h,u+m,S+v).normalize(),r[2].setComponents(l+a,p+f,u+y,S+b).normalize(),r[3].setComponents(l-a,p-f,u-y,S-b).normalize(),i)r[4].setComponents(c,d,g,x).normalize(),r[5].setComponents(l-c,p-d,u-g,S-x).normalize();else if(r[4].setComponents(l-c,p-d,u-g,S-x).normalize(),t===gi)r[5].setComponents(l+c,p+d,u+g,S+x).normalize();else if(t===na)r[5].setComponents(c,d,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Jr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Jr)}intersectsSprite(e){Jr.center.set(0,0,0);let t=B1.distanceTo(e.center);return Jr.radius=.7071067811865476+t,Jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Jr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Al.x=r.normal.x>0?e.max.x:e.min.x,Al.y=r.normal.y>0?e.max.y:e.min.y,Al.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Al)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},da=class extends hn{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},pa=class extends hn{constructor(e,t,i=Rr,r,s,o,a=An,c=An,l,h=Ys,f=1){if(h!==Ys&&h!==ho)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,r,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new js(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ma=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Wl=class n extends pt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),l(i),h(),this.setAttribute("position",new Xe(s,3)),this.setAttribute("normal",new Xe(s.slice(),3)),this.setAttribute("uv",new Xe(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let b=new N,x=new N,S=new N;for(let A=0;A<t.length;A+=3)p(t[A+0],b),p(t[A+1],x),p(t[A+2],S),c(b,x,S,v)}function c(v,b,x,S){let A=S+1,T=[];for(let R=0;R<=A;R++){T[R]=[];let M=v.clone().lerp(x,R/A),_=b.clone().lerp(x,R/A),w=A-R;for(let P=0;P<=w;P++)P===0&&R===A?T[R][P]=M:T[R][P]=M.clone().lerp(_,P/w)}for(let R=0;R<A;R++)for(let M=0;M<2*(A-R)-1;M++){let _=Math.floor(M/2);M%2===0?(d(T[R][_+1]),d(T[R+1][_]),d(T[R][_])):(d(T[R][_+1]),d(T[R+1][_+1]),d(T[R+1][_]))}}function l(v){let b=new N;for(let x=0;x<s.length;x+=3)b.x=s[x+0],b.y=s[x+1],b.z=s[x+2],b.normalize().multiplyScalar(v),s[x+0]=b.x,s[x+1]=b.y,s[x+2]=b.z}function h(){let v=new N;for(let b=0;b<s.length;b+=3){v.x=s[b+0],v.y=s[b+1],v.z=s[b+2];let x=g(v)/2/Math.PI+.5,S=u(v)/Math.PI+.5;o.push(x,1-S)}m(),f()}function f(){for(let v=0;v<o.length;v+=6){let b=o[v+0],x=o[v+2],S=o[v+4],A=Math.max(b,x,S),T=Math.min(b,x,S);A>.9&&T<.1&&(b<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),S<.2&&(o[v+4]+=1))}}function d(v){s.push(v.x,v.y,v.z)}function p(v,b){let x=v*3;b.x=e[x+0],b.y=e[x+1],b.z=e[x+2]}function m(){let v=new N,b=new N,x=new N,S=new N,A=new ze,T=new ze,R=new ze;for(let M=0,_=0;M<s.length;M+=9,_+=6){v.set(s[M+0],s[M+1],s[M+2]),b.set(s[M+3],s[M+4],s[M+5]),x.set(s[M+6],s[M+7],s[M+8]),A.set(o[_+0],o[_+1]),T.set(o[_+2],o[_+3]),R.set(o[_+4],o[_+5]),S.copy(v).add(b).add(x).divideScalar(3);let w=g(S);y(A,_+0,v,w),y(T,_+2,b,w),y(R,_+4,x,w)}}function y(v,b,x,S){S<0&&v.x===1&&(o[b]=v.x-1),x.x===0&&x.z===0&&(o[b]=S/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function u(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},ga=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let h=i[r],d=i[r+1]-h,p=(o-h)/d;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new ze:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new N,r=[],s=[],o=[],a=new N,c=new ct;for(let p=0;p<=e;p++){let m=p/e;r[p]=this.getTangentAt(m,new N)}s[0]=new N,o[0]=new N;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ke(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(a,m))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(Ke(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(r[m],p*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};El=new N,Ru=new cf,Lu=new cf,Pu=new cf,Gt=class extends ga{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new N){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(El.subVectors(r[0],r[1]).add(r[0]),l=El);let f=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(El.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=El),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(h),p);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),Ru.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,m,y,g),Lu.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,m,y,g),Pu.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,m,y,g)}else this.curveType==="catmullrom"&&(Ru.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),Lu.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),Pu.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return i.set(Ru.calc(c),Lu.calc(c),Pu.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new N().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};io=class extends ga{constructor(e=new N,t=new N,i=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new N){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Iu(e,r.x,s.x,o.x,a.x),Iu(e,r.y,s.y,o.y,a.y),Iu(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ya=class n extends Wl{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},sr=class n extends pt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,f=e/a,d=t/c,p=[],m=[],y=[],g=[];for(let u=0;u<h;u++){let v=u*d-o;for(let b=0;b<l;b++){let x=b*f-s;m.push(x,-v,0),y.push(0,0,1),g.push(b/a),g.push(1-u/c)}}for(let u=0;u<c;u++)for(let v=0;v<a;v++){let b=v+l*u,x=v+l*(u+1),S=v+1+l*(u+1),A=v+1+l*u;p.push(b,x,A),p.push(x,S,A)}this.setIndex(p),this.setAttribute("position",new Xe(m,3)),this.setAttribute("normal",new Xe(y,3)),this.setAttribute("uv",new Xe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},xa=class n extends pt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new N,d=new N,p=[],m=[],y=[],g=[];for(let u=0;u<=i;u++){let v=[],b=u/i,x=0;u===0&&o===0?x=.5/t:u===i&&c===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let A=S/t;f.x=-e*Math.cos(r+A*s)*Math.sin(o+b*a),f.y=e*Math.cos(o+b*a),f.z=e*Math.sin(r+A*s)*Math.sin(o+b*a),m.push(f.x,f.y,f.z),d.copy(f).normalize(),y.push(d.x,d.y,d.z),g.push(A+x,1-b),v.push(l++)}h.push(v)}for(let u=0;u<i;u++)for(let v=0;v<t;v++){let b=h[u][v+1],x=h[u][v],S=h[u+1][v],A=h[u+1][v+1];(u!==0||o>0)&&p.push(b,x,A),(u!==i-1||c<Math.PI)&&p.push(x,S,A)}this.setIndex(p),this.setAttribute("position",new Xe(m,3)),this.setAttribute("normal",new Xe(y,3)),this.setAttribute("uv",new Xe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},$t=class extends rr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tf,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xl=class extends rr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ql=class extends rr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};ns=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zl=class extends ns{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fu,endingEnd:Fu}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nu:s=e,a=2*t-i;break;case Uu:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Nu:o=e,c=2*i-t;break;case Uu:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-t)/(r-t),y=m*m,g=y*m,u=-d*g+2*d*y-d*m,v=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*m+1,b=(-1-p)*g+(1.5+p)*y+.5*m,x=p*g-p*y;for(let S=0;S!==a;++S)s[S]=u*o[h+S]+v*o[l+S]+b*o[c+S]+x*o[f+S];return s}},Yl=class extends ns{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(r-t),f=1-h;for(let d=0;d!==a;++d)s[d]=o[l+d]*f+o[c+d]*h;return s}},Ql=class extends ns{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Bn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Cl(t,this.TimeBufferType),this.values=Cl(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Cl(e.times,Array),values:Cl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ea:t=this.InterpolantFactoryMethodDiscrete;break;case Dl:t=this.InterpolantFactoryMethodLinear;break;case Rl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ea;case this.InterpolantFactoryMethodLinear:return Dl;case this.InterpolantFactoryMethodSmooth:return Rl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&G1(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Rl,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(r)c=!0;else{let f=a*i,d=f-i,p=f+i;for(let m=0;m!==i;++m){let y=t[f+m];if(y!==t[d+m]||y!==t[p+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*i,d=o*i;for(let p=0;p!==i;++p)t[d+p]=t[f+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Dl;Er=class extends Bn{constructor(e,t,i){super(e,t,i)}};Er.prototype.ValueTypeName="bool";Er.prototype.ValueBufferType=Array;Er.prototype.DefaultInterpolation=ea;Er.prototype.InterpolantFactoryMethodLinear=void 0;Er.prototype.InterpolantFactoryMethodSmooth=void 0;Jl=class extends Bn{constructor(e,t,i,r){super(e,t,i,r)}};Jl.prototype.ValueTypeName="color";jl=class extends Bn{constructor(e,t,i,r){super(e,t,i,r)}};jl.prototype.ValueTypeName="number";$l=class extends ns{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let h=l+a;l!==h;l+=4)ir.slerpFlat(s,0,o,l-a,o,l,c);return s}},va=class extends Bn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new $l(this.times,this.values,this.getValueSize(),e)}};va.prototype.ValueTypeName="quaternion";va.prototype.InterpolantFactoryMethodSmooth=void 0;Cr=class extends Bn{constructor(e,t,i){super(e,t,i)}};Cr.prototype.ValueTypeName="string";Cr.prototype.ValueBufferType=Array;Cr.prototype.DefaultInterpolation=ea;Cr.prototype.InterpolantFactoryMethodLinear=void 0;Cr.prototype.InterpolantFactoryMethodSmooth=void 0;Kl=class extends Bn{constructor(e,t,i,r){super(e,t,i,r)}};Kl.prototype.ValueTypeName="vector";ec=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let p=l[f],m=l[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},gm=new ec,tc=class{constructor(e){this.manager=e!==void 0?e:gm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};tc.DEFAULT_MATERIAL_NAME="__DEFAULT";ro=class extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new te(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},_a=class extends ro{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ku=new ct,Mp=new N,Sp=new N,nc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.mapType=_i,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new no,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Mp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mp),Sp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sp),t.updateMatrixWorld(),ku.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ku,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ku)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wp=new ct,jo=new N,Du=new N,Ou=class extends nc{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ze(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),jo.setFromMatrixPosition(e.matrixWorld),i.position.copy(jo),Du.copy(i.position),Du.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Du),i.updateMatrixWorld(),r.makeTranslation(-jo.x,-jo.y,-jo.z),wp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wp,i.coordinateSystem,i.reversedDepth)}},so=class extends ro{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Ou}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},or=class extends la{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zu=class extends nc{constructor(){super(new or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oo=class extends ro{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new zu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ic=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},hf="\\[\\]\\.:\\/",W1=new RegExp("["+hf+"]","g"),uf="[^"+hf+"]",X1="[^"+hf.replace("\\.","")+"]",q1=/((?:WC+[\/:])*)/.source.replace("WC",uf),Z1=/(WCOD+)?/.source.replace("WCOD",X1),Y1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uf),Q1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uf),J1=new RegExp("^"+q1+Z1+Y1+Q1+"$"),j1=["material","materials","bones","map"],Vu=class{constructor(e,t,i){let r=i||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},St=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(W1,"")}static parseTrackName(e){let t=J1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);j1.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=Vu;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];U3=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function zm(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function e2(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,f=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<f.length;p++){let m=f[d],y=f[p];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++d,f[d]=y)}f.length=d+1;for(let p=0,m=f.length;p<m;p++){let y=f[p];n.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}function Fx(n,e,t,i,r,s,o){let a=new te(0),c=s===!0?0:1,l,h,f=null,d=0,p=null;function m(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?t:e).get(x)),x}function y(b){let x=!1,S=m(b);S===null?u(a,c):S&&S.isColor&&(u(S,1),x=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(b,x){let S=m(x);S&&(S.isCubeTexture||S.mapping===Ma)?(h===void 0&&(h=new Qe(new $s(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:ss(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),os.copy(x.backgroundRotation),os.x*=-1,os.y*=-1,os.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Dx.makeRotationFromEuler(os)),h.material.toneMapped=rt.getTransfer(S.colorSpace)!==ut,(f!==S||d!==S.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,f=S,d=S.version,p=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Qe(new sr(2,2),new fn({name:"BackgroundMaterial",uniforms:ss(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:tr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=rt.getTransfer(S.colorSpace)!==ut,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||d!==S.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,f=S,d=S.version,p=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function u(b,x){b.getRGB(Jc,lf(n)),i.buffers.color.setClear(Jc.r,Jc.g,Jc.b,x,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,x=1){a.set(b),c=x,u(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,u(a,c)},render:y,addToRenderList:g,dispose:v}}function Nx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(_,w,P,E,I){let F=!1,k=f(E,P,w);s!==k&&(s=k,l(s.object)),F=p(_,E,P,I),F&&m(_,E,P,I),I!==null&&e.update(I,n.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,x(_,w,P,E),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function c(){return n.createVertexArray()}function l(_){return n.bindVertexArray(_)}function h(_){return n.deleteVertexArray(_)}function f(_,w,P){let E=P.wireframe===!0,I=i[_.id];I===void 0&&(I={},i[_.id]=I);let F=I[w.id];F===void 0&&(F={},I[w.id]=F);let k=F[E];return k===void 0&&(k=d(c()),F[E]=k),k}function d(_){let w=[],P=[],E=[];for(let I=0;I<t;I++)w[I]=0,P[I]=0,E[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:P,attributeDivisors:E,object:_,attributes:{},index:null}}function p(_,w,P,E){let I=s.attributes,F=w.attributes,k=0,z=P.getAttributes();for(let B in z)if(z[B].location>=0){let Z=I[B],X=F[B];if(X===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(X=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(X=_.instanceColor)),Z===void 0||Z.attribute!==X||X&&Z.data!==X.data)return!0;k++}return s.attributesNum!==k||s.index!==E}function m(_,w,P,E){let I={},F=w.attributes,k=0,z=P.getAttributes();for(let B in z)if(z[B].location>=0){let Z=F[B];Z===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(Z=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(Z=_.instanceColor));let X={};X.attribute=Z,Z&&Z.data&&(X.data=Z.data),I[B]=X,k++}s.attributes=I,s.attributesNum=k,s.index=E}function y(){let _=s.newAttributes;for(let w=0,P=_.length;w<P;w++)_[w]=0}function g(_){u(_,0)}function u(_,w){let P=s.newAttributes,E=s.enabledAttributes,I=s.attributeDivisors;P[_]=1,E[_]===0&&(n.enableVertexAttribArray(_),E[_]=1),I[_]!==w&&(n.vertexAttribDivisor(_,w),I[_]=w)}function v(){let _=s.newAttributes,w=s.enabledAttributes;for(let P=0,E=w.length;P<E;P++)w[P]!==_[P]&&(n.disableVertexAttribArray(P),w[P]=0)}function b(_,w,P,E,I,F,k){k===!0?n.vertexAttribIPointer(_,w,P,I,F):n.vertexAttribPointer(_,w,P,E,I,F)}function x(_,w,P,E){y();let I=E.attributes,F=P.getAttributes(),k=w.defaultAttributeValues;for(let z in F){let B=F[z];if(B.location>=0){let q=I[z];if(q===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(q=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(q=_.instanceColor)),q!==void 0){let Z=q.normalized,X=q.itemSize,ne=e.get(q);if(ne===void 0)continue;let fe=ne.buffer,he=ne.type,de=ne.bytesPerElement,Y=he===n.INT||he===n.UNSIGNED_INT||q.gpuType===mc;if(q.isInterleavedBufferAttribute){let K=q.data,pe=K.stride,Me=q.offset;if(K.isInstancedInterleavedBuffer){for(let le=0;le<B.locationSize;le++)u(B.location+le,K.meshPerAttribute);_.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let le=0;le<B.locationSize;le++)g(B.location+le);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let le=0;le<B.locationSize;le++)b(B.location+le,X/B.locationSize,he,Z,pe*de,(Me+X/B.locationSize*le)*de,Y)}else{if(q.isInstancedBufferAttribute){for(let K=0;K<B.locationSize;K++)u(B.location+K,q.meshPerAttribute);_.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let K=0;K<B.locationSize;K++)g(B.location+K);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let K=0;K<B.locationSize;K++)b(B.location+K,X/B.locationSize,he,Z,X*de,X/B.locationSize*K*de,Y)}}else if(k!==void 0){let Z=k[z];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(B.location,Z);break;case 3:n.vertexAttrib3fv(B.location,Z);break;case 4:n.vertexAttrib4fv(B.location,Z);break;default:n.vertexAttrib1fv(B.location,Z)}}}}v()}function S(){R();for(let _ in i){let w=i[_];for(let P in w){let E=w[P];for(let I in E)h(E[I].object),delete E[I];delete w[P]}delete i[_]}}function A(_){if(i[_.id]===void 0)return;let w=i[_.id];for(let P in w){let E=w[P];for(let I in E)h(E[I].object),delete E[I];delete w[P]}delete i[_.id]}function T(_){for(let w in i){let P=i[w];if(P[_.id]===void 0)continue;let E=P[_.id];for(let I in E)h(E[I].object),delete E[I];delete P[_.id]}}function R(){M(),o=!0,s!==r&&(s=r,l(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function Ux(n,e,t){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),t.update(h,i,f))}function a(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let p=0;for(let m=0;m<f;m++)p+=h[m];t.update(p,i,1)}function c(l,h,f,d){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,f);let m=0;for(let y=0;y<f;y++)m+=h[y]*d[y];t.update(m,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Bx(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==$n&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let R=T===lo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==_i&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==bi&&!R)}function c(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:x,vertexTextures:S,maxSamples:A}}function Ox(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Ii,a=new qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||i!==0||r;return r=d,i=f.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,p){let m=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,u=n.get(f);if(!r||m===null||m.length===0||s&&!g)s?h(null):l();else{let v=s?0:i,b=v*4,x=u.clippingState||null;c.value=x,x=h(m,d,b,p);for(let S=0;S!==b;++S)x[S]=t[S];u.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,d,p,m){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=c.value,m!==!0||g===null){let u=p+y*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<u)&&(g=new Float32Array(u));for(let b=0,x=p;b!==y;++b,x+=4)o.copy(f[b]).applyMatrix4(v,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function zx(n){let e=new WeakMap;function t(o,a){return a===fc?o.mapping=is:a===dc&&(o.mapping=rs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===fc||a===dc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Vl(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}function Hx(n){let e=[],t=[],i=[],r=n,s=n-fo+1+ym.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-fo?c=ym[o-n+fo-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,m=6,y=3,g=2,u=1,v=new Float32Array(y*m*p),b=new Float32Array(g*m*p),x=new Float32Array(u*m*p);for(let A=0;A<p;A++){let T=A%3*2/3-1,R=A>2?0:-1,M=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];v.set(M,y*m*A),b.set(d,g*m*A);let _=[A,A,A,A,A,A];x.set(_,u*m*A)}let S=new pt;S.setAttribute("position",new Nt(v,y)),S.setAttribute("uv",new Nt(b,g)),S.setAttribute("faceIndex",new Nt(x,u)),e.push(S),r>fo&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function _m(n,e,t){let i=new jn(n,e,t);return i.texture.mapping=Ma,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function jc(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Gx(n,e,t){let i=new Float32Array(cs),r=new N(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Cf(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function bm(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cf(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Mm(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Cf(){return`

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
	`}function Wx(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===fc||c===dc,h=c===is||c===rs;if(l||h){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Kc(n)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&r(p)?(t===null&&(t=new Kc(n)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Xx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Js("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function qx(n,e,t,i){let r={},s=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete r[d.id];let p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function c(f){let d=f.attributes;for(let p in d)e.update(d[p],n.ARRAY_BUFFER)}function l(f){let d=[],p=f.index,m=f.attributes.position,y=0;if(p!==null){let v=p.array;y=p.version;for(let b=0,x=v.length;b<x;b+=3){let S=v[b+0],A=v[b+1],T=v[b+2];d.push(S,A,A,T,T,S)}}else if(m!==void 0){let v=m.array;y=m.version;for(let b=0,x=v.length/3-1;b<x;b+=3){let S=b+0,A=b+1,T=b+2;d.push(S,A,A,T,T,S)}}else return;let g=new(af(d)?aa:oa)(d,1);g.version=y;let u=s.get(f);u&&e.remove(u),s.set(f,g)}function h(f){let d=s.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function Zx(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,p){n.drawElements(i,p,s,d*o),t.update(p,i,1)}function l(d,p,m){m!==0&&(n.drawElementsInstanced(i,p,s,d*o,m),t.update(p,i,m))}function h(d,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,m);let g=0;for(let u=0;u<m;u++)g+=p[u];t.update(g,i,1)}function f(d,p,m,y){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let u=0;u<d.length;u++)l(d[u]/o,p[u],y[u]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,y,0,m);let u=0;for(let v=0;v<m;v++)u+=p[v]*y[v];t.update(u,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Yx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Qx(n,e,t){let i=new WeakMap,r=new at;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==f){let M=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;p===!0&&(b=1),m===!0&&(b=2),y===!0&&(b=3);let x=a.attributes.position.count*b,S=1;x>e.maxTextureSize&&(S=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let A=new Float32Array(x*S*4*f),T=new ra(A,x,S,f);T.type=bi,T.needsUpdate=!0;let R=b*4;for(let _=0;_<f;_++){let w=g[_],P=u[_],E=v[_],I=x*S*4*_;for(let F=0;F<w.count;F++){let k=F*R;p===!0&&(r.fromBufferAttribute(w,F),A[I+k+0]=r.x,A[I+k+1]=r.y,A[I+k+2]=r.z,A[I+k+3]=0),m===!0&&(r.fromBufferAttribute(P,F),A[I+k+4]=r.x,A[I+k+5]=r.y,A[I+k+6]=r.z,A[I+k+7]=0),y===!0&&(r.fromBufferAttribute(E,F),A[I+k+8]=r.x,A[I+k+9]=r.y,A[I+k+10]=r.z,A[I+k+11]=E.itemSize===4?r.w:1)}}d={count:f,texture:T,size:new ze(x,S)},i.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let y=0;y<l.length;y++)p+=l[y];let m=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Jx(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==l&&(e.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return f}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}function go(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=wm[r];if(s===void 0&&(s=new Float32Array(r),wm[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Wt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Xt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function eh(n,e){let t=Tm[e];t===void 0&&(t=new Int32Array(e),Tm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function jx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function $x(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2fv(this.addr,e),Xt(t,e)}}function Kx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;n.uniform3fv(this.addr,e),Xt(t,e)}}function ev(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4fv(this.addr,e),Xt(t,e)}}function tv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,i))return;Cm.set(i),n.uniformMatrix2fv(this.addr,!1,Cm),Xt(t,i)}}function nv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,i))return;Em.set(i),n.uniformMatrix3fv(this.addr,!1,Em),Xt(t,i)}}function iv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,i))return;Am.set(i),n.uniformMatrix4fv(this.addr,!1,Am),Xt(t,i)}}function rv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function sv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2iv(this.addr,e),Xt(t,e)}}function ov(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;n.uniform3iv(this.addr,e),Xt(t,e)}}function av(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4iv(this.addr,e),Xt(t,e)}}function lv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function cv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2uiv(this.addr,e),Xt(t,e)}}function hv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;n.uniform3uiv(this.addr,e),Xt(t,e)}}function uv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4uiv(this.addr,e),Xt(t,e)}}function fv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Sm.compareFunction=nf,s=Sm):s=Vm,t.setTexture2D(e||s,r)}function dv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Gm,r)}function pv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Wm,r)}function mv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Hm,r)}function gv(n){switch(n){case 5126:return jx;case 35664:return $x;case 35665:return Kx;case 35666:return ev;case 35674:return tv;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return rv;case 35667:case 35671:return sv;case 35668:case 35672:return ov;case 35669:case 35673:return av;case 5125:return lv;case 36294:return cv;case 36295:return hv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return dv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}function yv(n,e){n.uniform1fv(this.addr,e)}function xv(n,e){let t=go(e,this.size,2);n.uniform2fv(this.addr,t)}function vv(n,e){let t=go(e,this.size,3);n.uniform3fv(this.addr,t)}function _v(n,e){let t=go(e,this.size,4);n.uniform4fv(this.addr,t)}function bv(n,e){let t=go(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Mv(n,e){let t=go(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Sv(n,e){let t=go(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function wv(n,e){n.uniform1iv(this.addr,e)}function Tv(n,e){n.uniform2iv(this.addr,e)}function Av(n,e){n.uniform3iv(this.addr,e)}function Ev(n,e){n.uniform4iv(this.addr,e)}function Cv(n,e){n.uniform1uiv(this.addr,e)}function Rv(n,e){n.uniform2uiv(this.addr,e)}function Lv(n,e){n.uniform3uiv(this.addr,e)}function Pv(n,e){n.uniform4uiv(this.addr,e)}function Iv(n,e,t){let i=this.cache,r=e.length,s=eh(t,r);Wt(i,s)||(n.uniform1iv(this.addr,s),Xt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Vm,s[o])}function kv(n,e,t){let i=this.cache,r=e.length,s=eh(t,r);Wt(i,s)||(n.uniform1iv(this.addr,s),Xt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Gm,s[o])}function Dv(n,e,t){let i=this.cache,r=e.length,s=eh(t,r);Wt(i,s)||(n.uniform1iv(this.addr,s),Xt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Wm,s[o])}function Fv(n,e,t){let i=this.cache,r=e.length,s=eh(t,r);Wt(i,s)||(n.uniform1iv(this.addr,s),Xt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Hm,s[o])}function Nv(n){switch(n){case 5126:return yv;case 35664:return xv;case 35665:return vv;case 35666:return _v;case 35674:return bv;case 35675:return Mv;case 35676:return Sv;case 5124:case 35670:return wv;case 35667:case 35671:return Tv;case 35668:case 35672:return Av;case 35669:case 35673:return Ev;case 5125:return Cv;case 36294:return Rv;case 36295:return Lv;case 36296:return Pv;case 35678:case 36198:case 36298:case 36306:case 35682:return Iv;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return Dv;case 36289:case 36303:case 36311:case 36292:return Fv}}function Rm(n,e){n.seq.push(e),n.map[e.id]=e}function Uv(n,e,t){let i=n.name,r=i.length;for(vf.lastIndex=0;;){let s=vf.exec(i),o=vf.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Rm(t,l===void 0?new _f(a,n,e):new bf(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Mf(a),Rm(t,f)),t=f}}}function Lm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function zv(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function Vv(n){rt._getMatrix(Pm,rt.workingColorSpace,n);let e=`mat3( ${Pm.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(n)){case ta:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Im(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+zv(n.getShaderSource(e),a)}else return s}function Hv(n,e){let t=Vv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Gv(n,e){let t;switch(e){case Zp:t="Linear";break;case Yp:t="Reinhard";break;case Qp:t="Cineon";break;case Jp:t="ACESFilmic";break;case $p:t="AgX";break;case Kp:t="Neutral";break;case jp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Wv(){rt.getLuminanceCoefficients($c);let n=$c.x.toFixed(4),e=$c.y.toFixed(4),t=$c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ca).join(`
`)}function qv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Zv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ca(n){return n!==""}function km(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Dm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Sf(n){return n.replace(Yv,Jv)}function Jv(n,e){let t=je[e];if(t===void 0){let i=Qv.get(e);if(i!==void 0)t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Sf(t)}function Fm(n){return n.replace(jv,$v)}function $v(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Nm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Kv(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Gu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===rc?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Di&&(e="SHADOWMAP_TYPE_VSM"),e}function e_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case is:case rs:e="ENVMAP_TYPE_CUBE";break;case Ma:e="ENVMAP_TYPE_CUBE_UV";break}return e}function t_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===rs&&(e="ENVMAP_MODE_REFRACTION"),e}function n_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case qu:e="ENVMAP_BLENDING_MULTIPLY";break;case Xp:e="ENVMAP_BLENDING_MIX";break;case qp:e="ENVMAP_BLENDING_ADD";break}return e}function i_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function r_(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Kv(t),l=e_(t),h=t_(t),f=n_(t),d=i_(t),p=Xv(t),m=qv(s),y=r.createProgram(),g,u,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ca).join(`
`),g.length>0&&(g+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ca).join(`
`),u.length>0&&(u+=`
`)):(g=[Nm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ca).join(`
`),u=[Nm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ar?"#define TONE_MAPPING":"",t.toneMapping!==ar?je.tonemapping_pars_fragment:"",t.toneMapping!==ar?Gv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Hv("linearToOutputTexel",t.outputColorSpace),Wv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ca).join(`
`)),o=Sf(o),o=km(o,t),o=Dm(o,t),a=Sf(a),a=km(a,t),a=Dm(a,t),o=Fm(o),a=Fm(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,u=["#define varying in",t.glslVersion===rf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let b=v+g+o,x=v+u+a,S=Lm(r,r.VERTEX_SHADER,b),A=Lm(r,r.FRAGMENT_SHADER,x);r.attachShader(y,S),r.attachShader(y,A),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function T(w){if(n.debug.checkShaderErrors){let P=r.getProgramInfoLog(y)||"",E=r.getShaderInfoLog(S)||"",I=r.getShaderInfoLog(A)||"",F=P.trim(),k=E.trim(),z=I.trim(),B=!0,q=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,y,S,A);else{let Z=Im(r,S,"vertex"),X=Im(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+F+`
`+Z+`
`+X)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(k===""||z==="")&&(q=!1);q&&(w.diagnostics={runnable:B,programLog:F,vertexShader:{log:k,prefix:g},fragmentShader:{log:z,prefix:u}})}r.deleteShader(S),r.deleteShader(A),R=new po(r,y),M=Zv(r,y)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(y,Bv)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ov++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=S,this.fragmentShader=A,this}function o_(n,e,t,i,r,s,o){let a=new sa,c=new wf,l=new Set,h=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,_,w,P,E){let I=P.fog,F=E.geometry,k=M.isMeshStandardMaterial?P.environment:null,z=(M.isMeshStandardMaterial?t:e).get(M.envMap||k),B=z&&z.mapping===Ma?z.image.height:null,q=m[M.type];M.precision!==null&&(p=r.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let Z=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,X=Z!==void 0?Z.length:0,ne=0;F.morphAttributes.position!==void 0&&(ne=1),F.morphAttributes.normal!==void 0&&(ne=2),F.morphAttributes.color!==void 0&&(ne=3);let fe,he,de,Y;if(q){let lt=Ni[q];fe=lt.vertexShader,he=lt.fragmentShader}else fe=M.vertexShader,he=M.fragmentShader,c.update(M),de=c.getVertexShaderID(M),Y=c.getFragmentShaderID(M);let K=n.getRenderTarget(),pe=n.state.buffers.depth.getReversed(),Me=E.isInstancedMesh===!0,le=E.isBatchedMesh===!0,Pe=!!M.map,Tt=!!M.matcap,U=!!z,At=!!M.aoMap,We=!!M.lightMap,Be=!!M.bumpMap,Te=!!M.normalMap,Et=!!M.displacementMap,Ae=!!M.emissiveMap,Je=!!M.metalnessMap,Zt=!!M.roughnessMap,kt=M.anisotropy>0,D=M.clearcoat>0,C=M.dispersion>0,W=M.iridescence>0,$=M.sheen>0,ie=M.transmission>0,j=kt&&!!M.anisotropyMap,Le=D&&!!M.clearcoatMap,ce=D&&!!M.clearcoatNormalMap,Ee=D&&!!M.clearcoatRoughnessMap,Ce=W&&!!M.iridescenceMap,oe=W&&!!M.iridescenceThicknessMap,xe=$&&!!M.sheenColorMap,Ne=$&&!!M.sheenRoughnessMap,Re=!!M.specularMap,ge=!!M.specularColorMap,Ye=!!M.specularIntensityMap,O=ie&&!!M.transmissionMap,ae=ie&&!!M.thicknessMap,ue=!!M.gradientMap,be=!!M.alphaMap,re=M.alphaTest>0,ee=!!M.alphaHash,we=!!M.extensions,Ve=ar;M.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ve=n.toneMapping);let xt={shaderID:q,shaderType:M.type,shaderName:M.name,vertexShader:fe,fragmentShader:he,defines:M.defines,customVertexShaderID:de,customFragmentShaderID:Y,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:le,batchingColor:le&&E._colorsTexture!==null,instancing:Me,instancingColor:Me&&E.instanceColor!==null,instancingMorph:Me&&E.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:es,alphaToCoverage:!!M.alphaToCoverage,map:Pe,matcap:Tt,envMap:U,envMapMode:U&&z.mapping,envMapCubeUVHeight:B,aoMap:At,lightMap:We,bumpMap:Be,normalMap:Te,displacementMap:d&&Et,emissiveMap:Ae,normalMapObjectSpace:Te&&M.normalMapType===im,normalMapTangentSpace:Te&&M.normalMapType===tf,metalnessMap:Je,roughnessMap:Zt,anisotropy:kt,anisotropyMap:j,clearcoat:D,clearcoatMap:Le,clearcoatNormalMap:ce,clearcoatRoughnessMap:Ee,dispersion:C,iridescence:W,iridescenceMap:Ce,iridescenceThicknessMap:oe,sheen:$,sheenColorMap:xe,sheenRoughnessMap:Ne,specularMap:Re,specularColorMap:ge,specularIntensityMap:Ye,transmission:ie,transmissionMap:O,thicknessMap:ae,gradientMap:ue,opaque:M.transparent===!1&&M.blending===$r&&M.alphaToCoverage===!1,alphaMap:be,alphaTest:re,alphaHash:ee,combine:M.combine,mapUv:Pe&&y(M.map.channel),aoMapUv:At&&y(M.aoMap.channel),lightMapUv:We&&y(M.lightMap.channel),bumpMapUv:Be&&y(M.bumpMap.channel),normalMapUv:Te&&y(M.normalMap.channel),displacementMapUv:Et&&y(M.displacementMap.channel),emissiveMapUv:Ae&&y(M.emissiveMap.channel),metalnessMapUv:Je&&y(M.metalnessMap.channel),roughnessMapUv:Zt&&y(M.roughnessMap.channel),anisotropyMapUv:j&&y(M.anisotropyMap.channel),clearcoatMapUv:Le&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:ce&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&y(M.sheenRoughnessMap.channel),specularMapUv:Re&&y(M.specularMap.channel),specularColorMapUv:ge&&y(M.specularColorMap.channel),specularIntensityMapUv:Ye&&y(M.specularIntensityMap.channel),transmissionMapUv:O&&y(M.transmissionMap.channel),thicknessMapUv:ae&&y(M.thicknessMap.channel),alphaMapUv:be&&y(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Te||kt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!F.attributes.uv&&(Pe||be),fog:!!I,useFog:M.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:pe,skinning:E.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:ne,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ve,decodeVideoTexture:Pe&&M.map.isVideoTexture===!0&&rt.getTransfer(M.map.colorSpace)===ut,decodeVideoTextureEmissive:Ae&&M.emissiveMap.isVideoTexture===!0&&rt.getTransfer(M.emissiveMap.colorSpace)===ut,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ft,flipSided:M.side===dn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:we&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&M.extensions.multiDraw===!0||le)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return xt.vertexUv1s=l.has(1),xt.vertexUv2s=l.has(2),xt.vertexUv3s=l.has(3),l.clear(),xt}function u(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let w in M.defines)_.push(w),_.push(M.defines[w]);return M.isRawShaderMaterial===!1&&(v(_,M),b(_,M),_.push(n.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function v(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function b(M,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){let _=m[M.type],w;if(_){let P=Ni[_];w=pm.clone(P.uniforms)}else w=M.uniforms;return w}function S(M,_){let w;for(let P=0,E=h.length;P<E;P++){let I=h[P];if(I.cacheKey===_){w=I,++w.usedTimes;break}}return w===void 0&&(w=new r_(n,_,M,s),h.push(w)),w}function A(M){if(--M.usedTimes===0){let _=h.indexOf(M);h[_]=h[h.length-1],h.pop(),M.destroy()}}function T(M){c.remove(M)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:u,getUniforms:x,acquireProgram:S,releaseProgram:A,releaseShaderCache:T,programs:h,dispose:R}}function a_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function l_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Um(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Bm(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,d,p,m,y,g){let u=n[e];return u===void 0?(u={id:f.id,object:f,geometry:d,material:p,groupOrder:m,renderOrder:f.renderOrder,z:y,group:g},n[e]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=p,u.groupOrder=m,u.renderOrder=f.renderOrder,u.z=y,u.group=g),e++,u}function a(f,d,p,m,y,g){let u=o(f,d,p,m,y,g);p.transmission>0?i.push(u):p.transparent===!0?r.push(u):t.push(u)}function c(f,d,p,m,y,g){let u=o(f,d,p,m,y,g);p.transmission>0?i.unshift(u):p.transparent===!0?r.unshift(u):t.unshift(u)}function l(f,d){t.length>1&&t.sort(f||l_),i.length>1&&i.sort(d||Um),r.length>1&&r.sort(d||Um)}function h(){for(let f=e,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function c_(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Bm,n.set(i,[o])):r>=s.length?(o=new Bm,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function h_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new te};break;case"SpotLight":t={position:new N,direction:new N,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new te,groundColor:new te};break;case"RectAreaLight":t={color:new te,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function u_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function d_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function p_(n){let e=new h_,t=u_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new N);let r=new N,s=new ct,o=new ct;function a(l){let h=0,f=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let p=0,m=0,y=0,g=0,u=0,v=0,b=0,x=0,S=0,A=0,T=0;l.sort(d_);for(let M=0,_=l.length;M<_;M++){let w=l[M],P=w.color,E=w.intensity,I=w.distance,F=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=P.r*E,f+=P.g*E,d+=P.b*E;else if(w.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(w.sh.coefficients[k],E);T++}else if(w.isDirectionalLight){let k=e.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let z=w.shadow,B=t.get(w);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,i.directionalShadow[p]=B,i.directionalShadowMap[p]=F,i.directionalShadowMatrix[p]=w.shadow.matrix,v++}i.directional[p]=k,p++}else if(w.isSpotLight){let k=e.get(w);k.position.setFromMatrixPosition(w.matrixWorld),k.color.copy(P).multiplyScalar(E),k.distance=I,k.coneCos=Math.cos(w.angle),k.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),k.decay=w.decay,i.spot[y]=k;let z=w.shadow;if(w.map&&(i.spotLightMap[S]=w.map,S++,z.updateMatrices(w),w.castShadow&&A++),i.spotLightMatrix[y]=z.matrix,w.castShadow){let B=t.get(w);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,i.spotShadow[y]=B,i.spotShadowMap[y]=F,x++}y++}else if(w.isRectAreaLight){let k=e.get(w);k.color.copy(P).multiplyScalar(E),k.halfWidth.set(w.width*.5,0,0),k.halfHeight.set(0,w.height*.5,0),i.rectArea[g]=k,g++}else if(w.isPointLight){let k=e.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity),k.distance=w.distance,k.decay=w.decay,w.castShadow){let z=w.shadow,B=t.get(w);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,B.shadowCameraNear=z.camera.near,B.shadowCameraFar=z.camera.far,i.pointShadow[m]=B,i.pointShadowMap[m]=F,i.pointShadowMatrix[m]=w.shadow.matrix,b++}i.point[m]=k,m++}else if(w.isHemisphereLight){let k=e.get(w);k.skyColor.copy(w.color).multiplyScalar(E),k.groundColor.copy(w.groundColor).multiplyScalar(E),i.hemi[u]=k,u++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2):(i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let R=i.hash;(R.directionalLength!==p||R.pointLength!==m||R.spotLength!==y||R.rectAreaLength!==g||R.hemiLength!==u||R.numDirectionalShadows!==v||R.numPointShadows!==b||R.numSpotShadows!==x||R.numSpotMaps!==S||R.numLightProbes!==T)&&(i.directional.length=p,i.spot.length=y,i.rectArea.length=g,i.point.length=m,i.hemi.length=u,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=x+S-A,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=T,R.directionalLength=p,R.pointLength=m,R.spotLength=y,R.rectAreaLength=g,R.hemiLength=u,R.numDirectionalShadows=v,R.numPointShadows=b,R.numSpotShadows=x,R.numSpotMaps=S,R.numLightProbes=T,i.version=f_++)}function c(l,h){let f=0,d=0,p=0,m=0,y=0,g=h.matrixWorldInverse;for(let u=0,v=l.length;u<v;u++){let b=l[u];if(b.isDirectionalLight){let x=i.directional[f];x.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(g),f++}else if(b.isSpotLight){let x=i.spot[p];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let x=i.rectArea[m];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(g),o.identity(),s.copy(b.matrixWorld),s.premultiply(g),o.extractRotation(s),x.halfWidth.set(b.width*.5,0,0),x.halfHeight.set(0,b.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(b.isPointLight){let x=i.point[d];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let x=i.hemi[y];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(g),y++}}}return{setup:a,setupView:c,state:i}}function Om(n){let e=new p_(n),t=[],i=[];function r(h){l.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function m_(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Om(n),e.set(r,[a])):s>=o.length?(a=new Om(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function x_(n,e,t){let i=new no,r=new ze,s=new ze,o=new at,a=new Xl({depthPacking:nm}),c=new ql,l={},h=t.maxTextureSize,f={[tr]:dn,[dn]:tr,[ft]:ft},d=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:g_,fragmentShader:y_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new pt;m.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Qe(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gu;let u=this.type;this.render=function(A,T,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let M=n.getRenderTarget(),_=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),P=n.state;P.setBlending(vi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let E=u!==Di&&this.type===Di,I=u===Di&&this.type!==Di;for(let F=0,k=A.length;F<k;F++){let z=A[F],B=z.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let q=B.getFrameExtents();if(r.multiply(q),s.copy(B.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/q.x),r.x=s.x*q.x,B.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/q.y),r.y=s.y*q.y,B.mapSize.y=s.y)),B.map===null||E===!0||I===!0){let X=this.type!==Di?{minFilter:An,magFilter:An}:{};B.map!==null&&B.map.dispose(),B.map=new jn(r.x,r.y,X),B.map.texture.name=z.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();let Z=B.getViewportCount();for(let X=0;X<Z;X++){let ne=B.getViewport(X);o.set(s.x*ne.x,s.y*ne.y,s.x*ne.z,s.y*ne.w),P.viewport(o),B.updateMatrices(z,X),i=B.getFrustum(),x(T,R,B.camera,z,this.type)}B.isPointLightShadow!==!0&&this.type===Di&&v(B,R),B.needsUpdate=!1}u=this.type,g.needsUpdate=!1,n.setRenderTarget(M,_,w)};function v(A,T){let R=e.update(y);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new jn(r.x,r.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(T,null,R,d,y,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(T,null,R,p,y,null)}function b(A,T,R,M){let _=null,w=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(w!==void 0)_=w;else if(_=R.isPointLight===!0?c:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let P=_.uuid,E=T.uuid,I=l[P];I===void 0&&(I={},l[P]=I);let F=I[E];F===void 0&&(F=_.clone(),I[E]=F,T.addEventListener("dispose",S)),_=F}if(_.visible=T.visible,_.wireframe=T.wireframe,M===Di?_.side=T.shadowSide!==null?T.shadowSide:T.side:_.side=T.shadowSide!==null?T.shadowSide:f[T.side],_.alphaMap=T.alphaMap,_.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,_.map=T.map,_.clipShadows=T.clipShadows,_.clippingPlanes=T.clippingPlanes,_.clipIntersection=T.clipIntersection,_.displacementMap=T.displacementMap,_.displacementScale=T.displacementScale,_.displacementBias=T.displacementBias,_.wireframeLinewidth=T.wireframeLinewidth,_.linewidth=T.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let P=n.properties.get(_);P.light=R}return _}function x(A,T,R,M,_){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===Di)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);let E=e.update(A),I=A.material;if(Array.isArray(I)){let F=E.groups;for(let k=0,z=F.length;k<z;k++){let B=F[k],q=I[B.materialIndex];if(q&&q.visible){let Z=b(A,q,M,_);A.onBeforeShadow(n,A,T,R,E,Z,B),n.renderBufferDirect(R,null,E,Z,A,B),A.onAfterShadow(n,A,T,R,E,Z,B)}}}else if(I.visible){let F=b(A,I,M,_);A.onBeforeShadow(n,A,T,R,E,F,null),n.renderBufferDirect(R,null,E,F,A,null),A.onAfterShadow(n,A,T,R,E,F,null)}}let P=A.children;for(let E=0,I=P.length;E<I;E++)x(P[E],T,R,M,_)}function S(A){A.target.removeEventListener("dispose",S);for(let R in l){let M=l[R],_=A.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}function __(n,e){function t(){let O=!1,ae=new at,ue=null,be=new at(0,0,0,0);return{setMask:function(re){ue!==re&&!O&&(n.colorMask(re,re,re,re),ue=re)},setLocked:function(re){O=re},setClear:function(re,ee,we,Ve,xt){xt===!0&&(re*=Ve,ee*=Ve,we*=Ve),ae.set(re,ee,we,Ve),be.equals(ae)===!1&&(n.clearColor(re,ee,we,Ve),be.copy(ae))},reset:function(){O=!1,ue=null,be.set(-1,0,0,0)}}}function i(){let O=!1,ae=!1,ue=null,be=null,re=null;return{setReversed:function(ee){if(ae!==ee){let we=e.get("EXT_clip_control");ee?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),ae=ee;let Ve=re;re=null,this.setClear(Ve)}},getReversed:function(){return ae},setTest:function(ee){ee?K(n.DEPTH_TEST):pe(n.DEPTH_TEST)},setMask:function(ee){ue!==ee&&!O&&(n.depthMask(ee),ue=ee)},setFunc:function(ee){if(ae&&(ee=v_[ee]),be!==ee){switch(ee){case sc:n.depthFunc(n.NEVER);break;case oc:n.depthFunc(n.ALWAYS);break;case ac:n.depthFunc(n.LESS);break;case Kr:n.depthFunc(n.LEQUAL);break;case lc:n.depthFunc(n.EQUAL);break;case cc:n.depthFunc(n.GEQUAL);break;case hc:n.depthFunc(n.GREATER);break;case uc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=ee}},setLocked:function(ee){O=ee},setClear:function(ee){re!==ee&&(ae&&(ee=1-ee),n.clearDepth(ee),re=ee)},reset:function(){O=!1,ue=null,be=null,re=null,ae=!1}}}function r(){let O=!1,ae=null,ue=null,be=null,re=null,ee=null,we=null,Ve=null,xt=null;return{setTest:function(lt){O||(lt?K(n.STENCIL_TEST):pe(n.STENCIL_TEST))},setMask:function(lt){ae!==lt&&!O&&(n.stencilMask(lt),ae=lt)},setFunc:function(lt,Wi,Li){(ue!==lt||be!==Wi||re!==Li)&&(n.stencilFunc(lt,Wi,Li),ue=lt,be=Wi,re=Li)},setOp:function(lt,Wi,Li){(ee!==lt||we!==Wi||Ve!==Li)&&(n.stencilOp(lt,Wi,Li),ee=lt,we=Wi,Ve=Li)},setLocked:function(lt){O=lt},setClear:function(lt){xt!==lt&&(n.clearStencil(lt),xt=lt)},reset:function(){O=!1,ae=null,ue=null,be=null,re=null,ee=null,we=null,Ve=null,xt=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap,h={},f={},d=new WeakMap,p=[],m=null,y=!1,g=null,u=null,v=null,b=null,x=null,S=null,A=null,T=new te(0,0,0),R=0,M=!1,_=null,w=null,P=null,E=null,I=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,z=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=z>=1):B.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=z>=2);let q=null,Z={},X=n.getParameter(n.SCISSOR_BOX),ne=n.getParameter(n.VIEWPORT),fe=new at().fromArray(X),he=new at().fromArray(ne);function de(O,ae,ue,be){let re=new Uint8Array(4),ee=n.createTexture();n.bindTexture(O,ee),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let we=0;we<ue;we++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage2D(ae+we,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re);return ee}let Y={};Y[n.TEXTURE_2D]=de(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=de(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=de(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=de(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(n.DEPTH_TEST),o.setFunc(Kr),Be(!1),Te(Hu),K(n.CULL_FACE),At(vi);function K(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function pe(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function Me(O,ae){return f[O]!==ae?(n.bindFramebuffer(O,ae),f[O]=ae,O===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ae),O===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ae),!0):!1}function le(O,ae){let ue=p,be=!1;if(O){ue=d.get(ae),ue===void 0&&(ue=[],d.set(ae,ue));let re=O.textures;if(ue.length!==re.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let ee=0,we=re.length;ee<we;ee++)ue[ee]=n.COLOR_ATTACHMENT0+ee;ue.length=re.length,be=!0}}else ue[0]!==n.BACK&&(ue[0]=n.BACK,be=!0);be&&n.drawBuffers(ue)}function Pe(O){return m!==O?(n.useProgram(O),m=O,!0):!1}let Tt={[Tr]:n.FUNC_ADD,[Cp]:n.FUNC_SUBTRACT,[Rp]:n.FUNC_REVERSE_SUBTRACT};Tt[Lp]=n.MIN,Tt[Pp]=n.MAX;let U={[Ip]:n.ZERO,[kp]:n.ONE,[Dp]:n.SRC_COLOR,[Ll]:n.SRC_ALPHA,[zp]:n.SRC_ALPHA_SATURATE,[Bp]:n.DST_COLOR,[Np]:n.DST_ALPHA,[Fp]:n.ONE_MINUS_SRC_COLOR,[Pl]:n.ONE_MINUS_SRC_ALPHA,[Op]:n.ONE_MINUS_DST_COLOR,[Up]:n.ONE_MINUS_DST_ALPHA,[Vp]:n.CONSTANT_COLOR,[Hp]:n.ONE_MINUS_CONSTANT_COLOR,[Gp]:n.CONSTANT_ALPHA,[Wp]:n.ONE_MINUS_CONSTANT_ALPHA};function At(O,ae,ue,be,re,ee,we,Ve,xt,lt){if(O===vi){y===!0&&(pe(n.BLEND),y=!1);return}if(y===!1&&(K(n.BLEND),y=!0),O!==Ep){if(O!==g||lt!==M){if((u!==Tr||x!==Tr)&&(n.blendEquation(n.FUNC_ADD),u=Tr,x=Tr),lt)switch(O){case $r:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ba:n.blendFunc(n.ONE,n.ONE);break;case Wu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case $r:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ba:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Wu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}v=null,b=null,S=null,A=null,T.set(0,0,0),R=0,g=O,M=lt}return}re=re||ae,ee=ee||ue,we=we||be,(ae!==u||re!==x)&&(n.blendEquationSeparate(Tt[ae],Tt[re]),u=ae,x=re),(ue!==v||be!==b||ee!==S||we!==A)&&(n.blendFuncSeparate(U[ue],U[be],U[ee],U[we]),v=ue,b=be,S=ee,A=we),(Ve.equals(T)===!1||xt!==R)&&(n.blendColor(Ve.r,Ve.g,Ve.b,xt),T.copy(Ve),R=xt),g=O,M=!1}function We(O,ae){O.side===ft?pe(n.CULL_FACE):K(n.CULL_FACE);let ue=O.side===dn;ae&&(ue=!ue),Be(ue),O.blending===$r&&O.transparent===!1?At(vi):At(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);let be=O.stencilWrite;a.setTest(be),be&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ae(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):pe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Be(O){_!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),_=O)}function Te(O){O!==Tp?(K(n.CULL_FACE),O!==w&&(O===Hu?n.cullFace(n.BACK):O===Ap?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pe(n.CULL_FACE),w=O}function Et(O){O!==P&&(k&&n.lineWidth(O),P=O)}function Ae(O,ae,ue){O?(K(n.POLYGON_OFFSET_FILL),(E!==ae||I!==ue)&&(n.polygonOffset(ae,ue),E=ae,I=ue)):pe(n.POLYGON_OFFSET_FILL)}function Je(O){O?K(n.SCISSOR_TEST):pe(n.SCISSOR_TEST)}function Zt(O){O===void 0&&(O=n.TEXTURE0+F-1),q!==O&&(n.activeTexture(O),q=O)}function kt(O,ae,ue){ue===void 0&&(q===null?ue=n.TEXTURE0+F-1:ue=q);let be=Z[ue];be===void 0&&(be={type:void 0,texture:void 0},Z[ue]=be),(be.type!==O||be.texture!==ae)&&(q!==ue&&(n.activeTexture(ue),q=ue),n.bindTexture(O,ae||Y[O]),be.type=O,be.texture=ae)}function D(){let O=Z[q];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function C(){try{n.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function W(){try{n.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $(){try{n.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ie(){try{n.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j(){try{n.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Le(){try{n.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ce(){try{n.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ee(){try{n.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ce(){try{n.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function oe(){try{n.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xe(O){fe.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),fe.copy(O))}function Ne(O){he.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),he.copy(O))}function Re(O,ae){let ue=l.get(ae);ue===void 0&&(ue=new WeakMap,l.set(ae,ue));let be=ue.get(O);be===void 0&&(be=n.getUniformBlockIndex(ae,O.name),ue.set(O,be))}function ge(O,ae){let be=l.get(ae).get(O);c.get(ae)!==be&&(n.uniformBlockBinding(ae,be,O.__bindingPointIndex),c.set(ae,be))}function Ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},q=null,Z={},f={},d=new WeakMap,p=[],m=null,y=!1,g=null,u=null,v=null,b=null,x=null,S=null,A=null,T=new te(0,0,0),R=0,M=!1,_=null,w=null,P=null,E=null,I=null,fe.set(0,0,n.canvas.width,n.canvas.height),he.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:K,disable:pe,bindFramebuffer:Me,drawBuffers:le,useProgram:Pe,setBlending:At,setMaterial:We,setFlipSided:Be,setCullFace:Te,setLineWidth:Et,setPolygonOffset:Ae,setScissorTest:Je,activeTexture:Zt,bindTexture:kt,unbindTexture:D,compressedTexImage2D:C,compressedTexImage3D:W,texImage2D:Ce,texImage3D:oe,updateUBOMapping:Re,uniformBlockBinding:ge,texStorage2D:ce,texStorage3D:Ee,texSubImage2D:$,texSubImage3D:ie,compressedTexSubImage2D:j,compressedTexSubImage3D:Le,scissor:xe,viewport:Ne,reset:Ye}}function b_(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ze,h=new WeakMap,f,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,C){return p?new OffscreenCanvas(D,C):ia("canvas")}function y(D,C,W){let $=1,ie=kt(D);if((ie.width>W||ie.height>W)&&($=W/Math.max(ie.width,ie.height)),$<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let j=Math.floor($*ie.width),Le=Math.floor($*ie.height);f===void 0&&(f=m(j,Le));let ce=C?m(j,Le):f;return ce.width=j,ce.height=Le,ce.getContext("2d").drawImage(D,0,0,j,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+j+"x"+Le+")."),ce}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),D;return D}function g(D){return D.generateMipmaps}function u(D){n.generateMipmap(D)}function v(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(D,C,W,$,ie=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let j=C;if(C===n.RED&&(W===n.FLOAT&&(j=n.R32F),W===n.HALF_FLOAT&&(j=n.R16F),W===n.UNSIGNED_BYTE&&(j=n.R8)),C===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(j=n.R8UI),W===n.UNSIGNED_SHORT&&(j=n.R16UI),W===n.UNSIGNED_INT&&(j=n.R32UI),W===n.BYTE&&(j=n.R8I),W===n.SHORT&&(j=n.R16I),W===n.INT&&(j=n.R32I)),C===n.RG&&(W===n.FLOAT&&(j=n.RG32F),W===n.HALF_FLOAT&&(j=n.RG16F),W===n.UNSIGNED_BYTE&&(j=n.RG8)),C===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(j=n.RG8UI),W===n.UNSIGNED_SHORT&&(j=n.RG16UI),W===n.UNSIGNED_INT&&(j=n.RG32UI),W===n.BYTE&&(j=n.RG8I),W===n.SHORT&&(j=n.RG16I),W===n.INT&&(j=n.RG32I)),C===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(j=n.RGB8UI),W===n.UNSIGNED_SHORT&&(j=n.RGB16UI),W===n.UNSIGNED_INT&&(j=n.RGB32UI),W===n.BYTE&&(j=n.RGB8I),W===n.SHORT&&(j=n.RGB16I),W===n.INT&&(j=n.RGB32I)),C===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),W===n.UNSIGNED_INT&&(j=n.RGBA32UI),W===n.BYTE&&(j=n.RGBA8I),W===n.SHORT&&(j=n.RGBA16I),W===n.INT&&(j=n.RGBA32I)),C===n.RGB&&(W===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),C===n.RGBA){let Le=ie?ta:rt.getTransfer($);W===n.FLOAT&&(j=n.RGBA32F),W===n.HALF_FLOAT&&(j=n.RGBA16F),W===n.UNSIGNED_BYTE&&(j=Le===ut?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(D,C){let W;return D?C===null||C===Rr||C===co?W=n.DEPTH24_STENCIL8:C===bi?W=n.DEPTH32F_STENCIL8:C===ao&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Rr||C===co?W=n.DEPTH_COMPONENT24:C===bi?W=n.DEPTH_COMPONENT32F:C===ao&&(W=n.DEPTH_COMPONENT16),W}function S(D,C){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==An&&D.minFilter!==yi?Math.log2(Math.max(C.width,C.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?C.mipmaps.length:1}function A(D){let C=D.target;C.removeEventListener("dispose",A),R(C),C.isVideoTexture&&h.delete(C)}function T(D){let C=D.target;C.removeEventListener("dispose",T),_(C)}function R(D){let C=i.get(D);if(C.__webglInit===void 0)return;let W=D.source,$=d.get(W);if($){let ie=$[C.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&M(D),Object.keys($).length===0&&d.delete(W)}i.remove(D)}function M(D){let C=i.get(D);n.deleteTexture(C.__webglTexture);let W=D.source,$=d.get(W);delete $[C.__cacheKey],o.memory.textures--}function _(D){let C=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(C.__webglFramebuffer[$]))for(let ie=0;ie<C.__webglFramebuffer[$].length;ie++)n.deleteFramebuffer(C.__webglFramebuffer[$][ie]);else n.deleteFramebuffer(C.__webglFramebuffer[$]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[$])}else{if(Array.isArray(C.__webglFramebuffer))for(let $=0;$<C.__webglFramebuffer.length;$++)n.deleteFramebuffer(C.__webglFramebuffer[$]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let $=0;$<C.__webglColorRenderbuffer.length;$++)C.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[$]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let W=D.textures;for(let $=0,ie=W.length;$<ie;$++){let j=i.get(W[$]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(W[$])}i.remove(D)}let w=0;function P(){w=0}function E(){let D=w;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),w+=1,D}function I(D){let C=[];return C.push(D.wrapS),C.push(D.wrapT),C.push(D.wrapR||0),C.push(D.magFilter),C.push(D.minFilter),C.push(D.anisotropy),C.push(D.internalFormat),C.push(D.format),C.push(D.type),C.push(D.generateMipmaps),C.push(D.premultiplyAlpha),C.push(D.flipY),C.push(D.unpackAlignment),C.push(D.colorSpace),C.join()}function F(D,C){let W=i.get(D);if(D.isVideoTexture&&Je(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&W.__version!==D.version){let $=D.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(W,D,C);return}}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+C)}function k(D,C){let W=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){Y(W,D,C);return}t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+C)}function z(D,C){let W=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){Y(W,D,C);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+C)}function B(D,C){let W=i.get(D);if(D.version>0&&W.__version!==D.version){K(W,D,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+C)}let q={[Il]:n.REPEAT,[wr]:n.CLAMP_TO_EDGE,[kl]:n.MIRRORED_REPEAT},Z={[An]:n.NEAREST,[em]:n.NEAREST_MIPMAP_NEAREST,[Sa]:n.NEAREST_MIPMAP_LINEAR,[yi]:n.LINEAR,[pc]:n.LINEAR_MIPMAP_NEAREST,[Fi]:n.LINEAR_MIPMAP_LINEAR},X={[rm]:n.NEVER,[hm]:n.ALWAYS,[sm]:n.LESS,[nf]:n.LEQUAL,[om]:n.EQUAL,[cm]:n.GEQUAL,[am]:n.GREATER,[lm]:n.NOTEQUAL};function ne(D,C){if(C.type===bi&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===yi||C.magFilter===pc||C.magFilter===Sa||C.magFilter===Fi||C.minFilter===yi||C.minFilter===pc||C.minFilter===Sa||C.minFilter===Fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,q[C.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,q[C.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,q[C.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,Z[C.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,Z[C.minFilter]),C.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,X[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===An||C.minFilter!==Sa&&C.minFilter!==Fi||C.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function fe(D,C){let W=!1;D.__webglInit===void 0&&(D.__webglInit=!0,C.addEventListener("dispose",A));let $=C.source,ie=d.get($);ie===void 0&&(ie={},d.set($,ie));let j=I(C);if(j!==D.__cacheKey){ie[j]===void 0&&(ie[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ie[j].usedTimes++;let Le=ie[D.__cacheKey];Le!==void 0&&(ie[D.__cacheKey].usedTimes--,Le.usedTimes===0&&M(C)),D.__cacheKey=j,D.__webglTexture=ie[j].texture}return W}function he(D,C,W){return Math.floor(Math.floor(D/W)/C)}function de(D,C,W,$){let j=D.updateRanges;if(j.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,W,$,C.data);else{j.sort((oe,xe)=>oe.start-xe.start);let Le=0;for(let oe=1;oe<j.length;oe++){let xe=j[Le],Ne=j[oe],Re=xe.start+xe.count,ge=he(Ne.start,C.width,4),Ye=he(xe.start,C.width,4);Ne.start<=Re+1&&ge===Ye&&he(Ne.start+Ne.count-1,C.width,4)===ge?xe.count=Math.max(xe.count,Ne.start+Ne.count-xe.start):(++Le,j[Le]=Ne)}j.length=Le+1;let ce=n.getParameter(n.UNPACK_ROW_LENGTH),Ee=n.getParameter(n.UNPACK_SKIP_PIXELS),Ce=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let oe=0,xe=j.length;oe<xe;oe++){let Ne=j[oe],Re=Math.floor(Ne.start/4),ge=Math.ceil(Ne.count/4),Ye=Re%C.width,O=Math.floor(Re/C.width),ae=ge,ue=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ye),n.pixelStorei(n.UNPACK_SKIP_ROWS,O),t.texSubImage2D(n.TEXTURE_2D,0,Ye,O,ae,ue,W,$,C.data)}D.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ce),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ee),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ce)}}function Y(D,C,W){let $=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&($=n.TEXTURE_3D);let ie=fe(D,C),j=C.source;t.bindTexture($,D.__webglTexture,n.TEXTURE0+W);let Le=i.get(j);if(j.version!==Le.__version||ie===!0){t.activeTexture(n.TEXTURE0+W);let ce=rt.getPrimaries(rt.workingColorSpace),Ee=C.colorSpace===lr?null:rt.getPrimaries(C.colorSpace),Ce=C.colorSpace===lr||ce===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let oe=y(C.image,!1,r.maxTextureSize);oe=Zt(C,oe);let xe=s.convert(C.format,C.colorSpace),Ne=s.convert(C.type),Re=b(C.internalFormat,xe,Ne,C.colorSpace,C.isVideoTexture);ne($,C);let ge,Ye=C.mipmaps,O=C.isVideoTexture!==!0,ae=Le.__version===void 0||ie===!0,ue=j.dataReady,be=S(C,oe);if(C.isDepthTexture)Re=x(C.format===ho,C.type),ae&&(O?t.texStorage2D(n.TEXTURE_2D,1,Re,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,Re,oe.width,oe.height,0,xe,Ne,null));else if(C.isDataTexture)if(Ye.length>0){O&&ae&&t.texStorage2D(n.TEXTURE_2D,be,Re,Ye[0].width,Ye[0].height);for(let re=0,ee=Ye.length;re<ee;re++)ge=Ye[re],O?ue&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,ge.width,ge.height,xe,Ne,ge.data):t.texImage2D(n.TEXTURE_2D,re,Re,ge.width,ge.height,0,xe,Ne,ge.data);C.generateMipmaps=!1}else O?(ae&&t.texStorage2D(n.TEXTURE_2D,be,Re,oe.width,oe.height),ue&&de(C,oe,xe,Ne)):t.texImage2D(n.TEXTURE_2D,0,Re,oe.width,oe.height,0,xe,Ne,oe.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){O&&ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,Re,Ye[0].width,Ye[0].height,oe.depth);for(let re=0,ee=Ye.length;re<ee;re++)if(ge=Ye[re],C.format!==$n)if(xe!==null)if(O){if(ue)if(C.layerUpdates.size>0){let we=ff(ge.width,ge.height,C.format,C.type);for(let Ve of C.layerUpdates){let xt=ge.data.subarray(Ve*we/ge.data.BYTES_PER_ELEMENT,(Ve+1)*we/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,Ve,ge.width,ge.height,1,xe,xt)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,ge.width,ge.height,oe.depth,xe,ge.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,Re,ge.width,ge.height,oe.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?ue&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,ge.width,ge.height,oe.depth,xe,Ne,ge.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,Re,ge.width,ge.height,oe.depth,0,xe,Ne,ge.data)}else{O&&ae&&t.texStorage2D(n.TEXTURE_2D,be,Re,Ye[0].width,Ye[0].height);for(let re=0,ee=Ye.length;re<ee;re++)ge=Ye[re],C.format!==$n?xe!==null?O?ue&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,ge.width,ge.height,xe,ge.data):t.compressedTexImage2D(n.TEXTURE_2D,re,Re,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?ue&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,ge.width,ge.height,xe,Ne,ge.data):t.texImage2D(n.TEXTURE_2D,re,Re,ge.width,ge.height,0,xe,Ne,ge.data)}else if(C.isDataArrayTexture)if(O){if(ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,Re,oe.width,oe.height,oe.depth),ue)if(C.layerUpdates.size>0){let re=ff(oe.width,oe.height,C.format,C.type);for(let ee of C.layerUpdates){let we=oe.data.subarray(ee*re/oe.data.BYTES_PER_ELEMENT,(ee+1)*re/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,oe.width,oe.height,1,xe,Ne,we)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,xe,Ne,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Re,oe.width,oe.height,oe.depth,0,xe,Ne,oe.data);else if(C.isData3DTexture)O?(ae&&t.texStorage3D(n.TEXTURE_3D,be,Re,oe.width,oe.height,oe.depth),ue&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,xe,Ne,oe.data)):t.texImage3D(n.TEXTURE_3D,0,Re,oe.width,oe.height,oe.depth,0,xe,Ne,oe.data);else if(C.isFramebufferTexture){if(ae)if(O)t.texStorage2D(n.TEXTURE_2D,be,Re,oe.width,oe.height);else{let re=oe.width,ee=oe.height;for(let we=0;we<be;we++)t.texImage2D(n.TEXTURE_2D,we,Re,re,ee,0,xe,Ne,null),re>>=1,ee>>=1}}else if(Ye.length>0){if(O&&ae){let re=kt(Ye[0]);t.texStorage2D(n.TEXTURE_2D,be,Re,re.width,re.height)}for(let re=0,ee=Ye.length;re<ee;re++)ge=Ye[re],O?ue&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,xe,Ne,ge):t.texImage2D(n.TEXTURE_2D,re,Re,xe,Ne,ge);C.generateMipmaps=!1}else if(O){if(ae){let re=kt(oe);t.texStorage2D(n.TEXTURE_2D,be,Re,re.width,re.height)}ue&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,Ne,oe)}else t.texImage2D(n.TEXTURE_2D,0,Re,xe,Ne,oe);g(C)&&u($),Le.__version=j.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function K(D,C,W){if(C.image.length!==6)return;let $=fe(D,C),ie=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+W);let j=i.get(ie);if(ie.version!==j.__version||$===!0){t.activeTexture(n.TEXTURE0+W);let Le=rt.getPrimaries(rt.workingColorSpace),ce=C.colorSpace===lr?null:rt.getPrimaries(C.colorSpace),Ee=C.colorSpace===lr||Le===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Ce=C.isCompressedTexture||C.image[0].isCompressedTexture,oe=C.image[0]&&C.image[0].isDataTexture,xe=[];for(let ee=0;ee<6;ee++)!Ce&&!oe?xe[ee]=y(C.image[ee],!0,r.maxCubemapSize):xe[ee]=oe?C.image[ee].image:C.image[ee],xe[ee]=Zt(C,xe[ee]);let Ne=xe[0],Re=s.convert(C.format,C.colorSpace),ge=s.convert(C.type),Ye=b(C.internalFormat,Re,ge,C.colorSpace),O=C.isVideoTexture!==!0,ae=j.__version===void 0||$===!0,ue=ie.dataReady,be=S(C,Ne);ne(n.TEXTURE_CUBE_MAP,C);let re;if(Ce){O&&ae&&t.texStorage2D(n.TEXTURE_CUBE_MAP,be,Ye,Ne.width,Ne.height);for(let ee=0;ee<6;ee++){re=xe[ee].mipmaps;for(let we=0;we<re.length;we++){let Ve=re[we];C.format!==$n?Re!==null?O?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we,0,0,Ve.width,Ve.height,Re,Ve.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we,Ye,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we,0,0,Ve.width,Ve.height,Re,ge,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we,Ye,Ve.width,Ve.height,0,Re,ge,Ve.data)}}}else{if(re=C.mipmaps,O&&ae){re.length>0&&be++;let ee=kt(xe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,be,Ye,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(oe){O?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,xe[ee].width,xe[ee].height,Re,ge,xe[ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ye,xe[ee].width,xe[ee].height,0,Re,ge,xe[ee].data);for(let we=0;we<re.length;we++){let xt=re[we].image[ee].image;O?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we+1,0,0,xt.width,xt.height,Re,ge,xt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we+1,Ye,xt.width,xt.height,0,Re,ge,xt.data)}}else{O?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Re,ge,xe[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ye,Re,ge,xe[ee]);for(let we=0;we<re.length;we++){let Ve=re[we];O?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we+1,0,0,Re,ge,Ve.image[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we+1,Ye,Re,ge,Ve.image[ee])}}}g(C)&&u(n.TEXTURE_CUBE_MAP),j.__version=ie.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function pe(D,C,W,$,ie,j){let Le=s.convert(W.format,W.colorSpace),ce=s.convert(W.type),Ee=b(W.internalFormat,Le,ce,W.colorSpace),Ce=i.get(C),oe=i.get(W);if(oe.__renderTarget=C,!Ce.__hasExternalTextures){let xe=Math.max(1,C.width>>j),Ne=Math.max(1,C.height>>j);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,j,Ee,xe,Ne,C.depth,0,Le,ce,null):t.texImage2D(ie,j,Ee,xe,Ne,0,Le,ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),Ae(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,ie,oe.__webglTexture,0,Et(C)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,ie,oe.__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Me(D,C,W){if(n.bindRenderbuffer(n.RENDERBUFFER,D),C.depthBuffer){let $=C.depthTexture,ie=$&&$.isDepthTexture?$.type:null,j=x(C.stencilBuffer,ie),Le=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=Et(C);Ae(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce,j,C.width,C.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,j,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,j,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Le,n.RENDERBUFFER,D)}else{let $=C.textures;for(let ie=0;ie<$.length;ie++){let j=$[ie],Le=s.convert(j.format,j.colorSpace),ce=s.convert(j.type),Ee=b(j.internalFormat,Le,ce,j.colorSpace),Ce=Et(C);W&&Ae(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce,Ee,C.width,C.height):Ae(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ce,Ee,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Ee,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function le(D,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=i.get(C.depthTexture);$.__renderTarget=C,(!$.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),F(C.depthTexture,0);let ie=$.__webglTexture,j=Et(C);if(C.depthTexture.format===Ys)Ae(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(C.depthTexture.format===ho)Ae(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Pe(D){let C=i.get(D),W=D.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==D.depthTexture){let $=D.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),$){let ie=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,$.removeEventListener("dispose",ie)};$.addEventListener("dispose",ie),C.__depthDisposeCallback=ie}C.__boundDepthTexture=$}if(D.depthTexture&&!C.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let $=D.texture.mipmaps;$&&$.length>0?le(C.__webglFramebuffer[0],D):le(C.__webglFramebuffer,D)}else if(W){C.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[$]),C.__webglDepthbuffer[$]===void 0)C.__webglDepthbuffer[$]=n.createRenderbuffer(),Me(C.__webglDepthbuffer[$],D,!1);else{let ie=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=C.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,j)}}else{let $=D.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),Me(C.__webglDepthbuffer,D,!1);else{let ie=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,j)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Tt(D,C,W){let $=i.get(D);C!==void 0&&pe($.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Pe(D)}function U(D){let C=D.texture,W=i.get(D),$=i.get(C);D.addEventListener("dispose",T);let ie=D.textures,j=D.isWebGLCubeRenderTarget===!0,Le=ie.length>1;if(Le||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=C.version,o.memory.textures++),j){W.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(C.mipmaps&&C.mipmaps.length>0){W.__webglFramebuffer[ce]=[];for(let Ee=0;Ee<C.mipmaps.length;Ee++)W.__webglFramebuffer[ce][Ee]=n.createFramebuffer()}else W.__webglFramebuffer[ce]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){W.__webglFramebuffer=[];for(let ce=0;ce<C.mipmaps.length;ce++)W.__webglFramebuffer[ce]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Le)for(let ce=0,Ee=ie.length;ce<Ee;ce++){let Ce=i.get(ie[ce]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&Ae(D)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ce=0;ce<ie.length;ce++){let Ee=ie[ce];W.__webglColorRenderbuffer[ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[ce]);let Ce=s.convert(Ee.format,Ee.colorSpace),oe=s.convert(Ee.type),xe=b(Ee.internalFormat,Ce,oe,Ee.colorSpace,D.isXRRenderTarget===!0),Ne=Et(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,xe,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,W.__webglColorRenderbuffer[ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Me(W.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),ne(n.TEXTURE_CUBE_MAP,C);for(let ce=0;ce<6;ce++)if(C.mipmaps&&C.mipmaps.length>0)for(let Ee=0;Ee<C.mipmaps.length;Ee++)pe(W.__webglFramebuffer[ce][Ee],D,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ee);else pe(W.__webglFramebuffer[ce],D,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);g(C)&&u(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let ce=0,Ee=ie.length;ce<Ee;ce++){let Ce=ie[ce],oe=i.get(Ce),xe=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(xe=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,oe.__webglTexture),ne(xe,Ce),pe(W.__webglFramebuffer,D,Ce,n.COLOR_ATTACHMENT0+ce,xe,0),g(Ce)&&u(xe)}t.unbindTexture()}else{let ce=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ce=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,$.__webglTexture),ne(ce,C),C.mipmaps&&C.mipmaps.length>0)for(let Ee=0;Ee<C.mipmaps.length;Ee++)pe(W.__webglFramebuffer[Ee],D,C,n.COLOR_ATTACHMENT0,ce,Ee);else pe(W.__webglFramebuffer,D,C,n.COLOR_ATTACHMENT0,ce,0);g(C)&&u(ce),t.unbindTexture()}D.depthBuffer&&Pe(D)}function At(D){let C=D.textures;for(let W=0,$=C.length;W<$;W++){let ie=C[W];if(g(ie)){let j=v(D),Le=i.get(ie).__webglTexture;t.bindTexture(j,Le),u(j),t.unbindTexture()}}}let We=[],Be=[];function Te(D){if(D.samples>0){if(Ae(D)===!1){let C=D.textures,W=D.width,$=D.height,ie=n.COLOR_BUFFER_BIT,j=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=i.get(D),ce=C.length>1;if(ce)for(let Ce=0;Ce<C.length;Ce++)t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer);let Ee=D.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ce=0;Ce<C.length;Ce++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Ce]);let oe=i.get(C[Ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,oe,0)}n.blitFramebuffer(0,0,W,$,0,0,W,$,ie,n.NEAREST),c===!0&&(We.length=0,Be.length=0,We.push(n.COLOR_ATTACHMENT0+Ce),D.depthBuffer&&D.resolveDepthBuffer===!1&&(We.push(j),Be.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Be)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,We))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ce)for(let Ce=0;Ce<C.length;Ce++){t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Ce]);let oe=i.get(C[Ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,oe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){let C=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function Et(D){return Math.min(r.maxSamples,D.samples)}function Ae(D){let C=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Je(D){let C=o.render.frame;h.get(D)!==C&&(h.set(D,C),D.update())}function Zt(D,C){let W=D.colorSpace,$=D.format,ie=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||W!==es&&W!==lr&&(rt.getTransfer(W)===ut?($!==$n||ie!==_i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),C}function kt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=E,this.resetTextureUnits=P,this.setTexture2D=F,this.setTexture2DArray=k,this.setTexture3D=z,this.setTextureCube=B,this.rebindTextures=Tt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=At,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=Ae}function M_(n,e){function t(i,r=lr){let s,o=rt.getTransfer(r);if(i===_i)return n.UNSIGNED_BYTE;if(i===gc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===yc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ju)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ju)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Yu)return n.BYTE;if(i===Qu)return n.SHORT;if(i===ao)return n.UNSIGNED_SHORT;if(i===mc)return n.INT;if(i===Rr)return n.UNSIGNED_INT;if(i===bi)return n.FLOAT;if(i===lo)return n.HALF_FLOAT;if(i===$u)return n.ALPHA;if(i===Ku)return n.RGB;if(i===$n)return n.RGBA;if(i===Ys)return n.DEPTH_COMPONENT;if(i===ho)return n.DEPTH_STENCIL;if(i===xc)return n.RED;if(i===vc)return n.RED_INTEGER;if(i===ef)return n.RG;if(i===_c)return n.RG_INTEGER;if(i===bc)return n.RGBA_INTEGER;if(i===wa||i===Ta||i===Aa||i===Ea)if(o===ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===wa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ea)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===wa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ta)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Aa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ea)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mc||i===Sc||i===wc||i===Tc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Mc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Tc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ac||i===Ec||i===Cc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ac||i===Ec)return o===ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Cc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Rc||i===Lc||i===Pc||i===Ic||i===kc||i===Dc||i===Fc||i===Nc||i===Uc||i===Bc||i===Oc||i===zc||i===Vc||i===Hc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Rc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Lc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ic)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Dc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Nc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Uc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gc||i===Wc||i===Xc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Gc)return o===ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qc||i===Zc||i===Yc||i===Qc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===qc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Zc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Yc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===co?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function A_(n,e){function t(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function i(g,u){u.color.getRGB(g.fogColor.value,lf(n)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function r(g,u,v,b,x){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(g,u):u.isMeshToonMaterial?(s(g,u),f(g,u)):u.isMeshPhongMaterial?(s(g,u),h(g,u)):u.isMeshStandardMaterial?(s(g,u),d(g,u),u.isMeshPhysicalMaterial&&p(g,u,x)):u.isMeshMatcapMaterial?(s(g,u),m(g,u)):u.isMeshDepthMaterial?s(g,u):u.isMeshDistanceMaterial?(s(g,u),y(g,u)):u.isMeshNormalMaterial?s(g,u):u.isLineBasicMaterial?(o(g,u),u.isLineDashedMaterial&&a(g,u)):u.isPointsMaterial?c(g,u,v,b):u.isSpriteMaterial?l(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,t(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,t(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,t(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===dn&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,t(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===dn&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,t(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,t(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);let v=e.get(u),b=v.envMap,x=v.envMapRotation;b&&(g.envMap.value=b,as.copy(x),as.x*=-1,as.y*=-1,as.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),g.envMapRotation.value.setFromMatrix4(T_.makeRotationFromEuler(as)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,g.aoMapTransform))}function o(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,t(u.map,g.mapTransform))}function a(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function c(g,u,v,b){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*v,g.scale.value=b*.5,u.map&&(g.map.value=u.map,t(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,t(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function l(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,t(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,t(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function h(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function f(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function d(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function p(g,u,v){g.ior.value=u.ior,u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===dn&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,u){u.matcap&&(g.matcap.value=u.matcap)}function y(g,u){let v=e.get(u).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function E_(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,b){let x=b.program;i.uniformBlockBinding(v,x)}function l(v,b){let x=r[v.id];x===void 0&&(m(v),x=h(v),r[v.id]=x,v.addEventListener("dispose",g));let S=b.program;i.updateUBOMapping(v,S);let A=e.render.frame;s[v.id]!==A&&(d(v),s[v.id]=A)}function h(v){let b=f();v.__bindingPointIndex=b;let x=n.createBuffer(),S=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,S,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,x),x}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let b=r[v.id],x=v.uniforms,S=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let A=0,T=x.length;A<T;A++){let R=Array.isArray(x[A])?x[A]:[x[A]];for(let M=0,_=R.length;M<_;M++){let w=R[M];if(p(w,A,M,S)===!0){let P=w.__offset,E=Array.isArray(w.value)?w.value:[w.value],I=0;for(let F=0;F<E.length;F++){let k=E[F],z=y(k);typeof k=="number"||typeof k=="boolean"?(w.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,P+I,w.__data)):k.isMatrix3?(w.__data[0]=k.elements[0],w.__data[1]=k.elements[1],w.__data[2]=k.elements[2],w.__data[3]=0,w.__data[4]=k.elements[3],w.__data[5]=k.elements[4],w.__data[6]=k.elements[5],w.__data[7]=0,w.__data[8]=k.elements[6],w.__data[9]=k.elements[7],w.__data[10]=k.elements[8],w.__data[11]=0):(k.toArray(w.__data,I),I+=z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(v,b,x,S){let A=v.value,T=b+"_"+x;if(S[T]===void 0)return typeof A=="number"||typeof A=="boolean"?S[T]=A:S[T]=A.clone(),!0;{let R=S[T];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return S[T]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function m(v){let b=v.uniforms,x=0,S=16;for(let T=0,R=b.length;T<R;T++){let M=Array.isArray(b[T])?b[T]:[b[T]];for(let _=0,w=M.length;_<w;_++){let P=M[_],E=Array.isArray(P.value)?P.value:[P.value];for(let I=0,F=E.length;I<F;I++){let k=E[I],z=y(k),B=x%S,q=B%z.boundary,Z=B+q;x+=q,Z!==0&&S-Z<z.storage&&(x+=S-Z),P.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=x,x+=z.storage}}}let A=x%S;return A>0&&(x+=S-A),v.__size=x,v.__cache={},this}function y(v){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),b}function g(v){let b=v.target;b.removeEventListener("dispose",g);let x=o.indexOf(b.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function u(){for(let v in r)n.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:c,update:l,dispose:u}}var t2,n2,i2,r2,s2,o2,a2,l2,c2,h2,u2,f2,d2,p2,m2,g2,y2,x2,v2,_2,b2,M2,S2,w2,T2,A2,E2,C2,R2,L2,P2,I2,k2,D2,F2,N2,U2,B2,O2,z2,V2,H2,G2,W2,X2,q2,Z2,Y2,Q2,J2,j2,$2,K2,ey,ty,ny,iy,ry,sy,oy,ay,ly,cy,hy,uy,fy,dy,py,my,gy,yy,xy,vy,_y,by,My,Sy,wy,Ty,Ay,Ey,Cy,Ry,Ly,Py,Iy,ky,Dy,Fy,Ny,Uy,By,Oy,zy,Vy,Hy,Gy,Wy,Xy,qy,Zy,Yy,Qy,Jy,jy,$y,Ky,ex,tx,nx,ix,rx,sx,ox,ax,lx,cx,hx,ux,fx,dx,px,mx,gx,yx,xx,vx,_x,bx,Mx,Sx,wx,Tx,Ax,Ex,Cx,Rx,Lx,Px,Ix,kx,je,me,Ni,Jc,os,Dx,fo,ym,cs,pf,xm,mf,gf,yf,xf,ls,uo,vm,Vx,Kc,Vm,Sm,Hm,Gm,Wm,wm,Tm,Am,Em,Cm,_f,bf,Mf,vf,po,Bv,Ov,Pm,$c,Yv,Qv,jv,s_,wf,Tf,f_,g_,y_,v_,S_,w_,Af,Ef,as,T_,mo,En=He(()=>{df();df();t2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,n2=`#ifdef USE_ALPHAHASH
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
#endif`,i2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,o2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,a2=`#ifdef USE_AOMAP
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
#endif`,l2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,c2=`#ifdef USE_BATCHING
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
#endif`,h2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,u2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,f2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,d2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,p2=`#ifdef USE_IRIDESCENCE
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
#endif`,m2=`#ifdef USE_BUMPMAP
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
#endif`,g2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,y2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,x2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,v2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,b2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,M2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,S2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,w2=`#define PI 3.141592653589793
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
} // validated`,T2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,A2=`vec3 transformedNormal = objectNormal;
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
#endif`,E2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,R2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,L2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P2="gl_FragColor = linearToOutputTexel( gl_FragColor );",I2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k2=`#ifdef USE_ENVMAP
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
#endif`,D2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,F2=`#ifdef USE_ENVMAP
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
#endif`,N2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U2=`#ifdef USE_ENVMAP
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
#endif`,B2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,O2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,H2=`#ifdef USE_GRADIENTMAP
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
}`,G2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,X2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,q2=`uniform bool receiveShadow;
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
#endif`,Z2=`#ifdef USE_ENVMAP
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
#endif`,Y2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Q2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,J2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,j2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$2=`PhysicalMaterial material;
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
#endif`,K2=`struct PhysicalMaterial {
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
}`,ey=`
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
#endif`,ty=`#if defined( RE_IndirectDiffuse )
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
#endif`,ny=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ry=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ay=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ly=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hy=`#if defined( USE_POINTS_UV )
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
#endif`,uy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,py=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,my=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gy=`#ifdef USE_MORPHTARGETS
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
#endif`,yy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,by=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,My=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sy=`#ifdef USE_NORMALMAP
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
#endif`,wy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ty=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ay=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ey=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ry=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ly=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Py=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Iy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ky=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ny=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Uy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,By=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Oy=`float getShadowMask() {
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
}`,zy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vy=`#ifdef USE_SKINNING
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
#endif`,Hy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gy=`#ifdef USE_SKINNING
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
#endif`,Wy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yy=`#ifdef USE_TRANSMISSION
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
#endif`,Qy=`#ifdef USE_TRANSMISSION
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
#endif`,Jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ky=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ex=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tx=`uniform sampler2D t2D;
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
}`,nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ix=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ox=`#include <common>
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
}`,ax=`#if DEPTH_PACKING == 3200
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
}`,lx=`#define DISTANCE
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
}`,cx=`#define DISTANCE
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
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ux=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fx=`uniform float scale;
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
}`,dx=`uniform vec3 diffuse;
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
}`,px=`#include <common>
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
}`,mx=`uniform vec3 diffuse;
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
}`,gx=`#define LAMBERT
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
}`,yx=`#define LAMBERT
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
}`,xx=`#define MATCAP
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
}`,vx=`#define MATCAP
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
}`,_x=`#define NORMAL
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
}`,bx=`#define NORMAL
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
}`,Mx=`#define PHONG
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
}`,Sx=`#define PHONG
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
}`,wx=`#define STANDARD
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
}`,Tx=`#define STANDARD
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
}`,Ax=`#define TOON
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
}`,Ex=`#define TOON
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
}`,Cx=`uniform float size;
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Lx=`#include <common>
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
}`,Px=`uniform vec3 color;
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
}`,Ix=`uniform float rotation;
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
}`,kx=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:t2,alphahash_pars_fragment:n2,alphamap_fragment:i2,alphamap_pars_fragment:r2,alphatest_fragment:s2,alphatest_pars_fragment:o2,aomap_fragment:a2,aomap_pars_fragment:l2,batching_pars_vertex:c2,batching_vertex:h2,begin_vertex:u2,beginnormal_vertex:f2,bsdfs:d2,iridescence_fragment:p2,bumpmap_pars_fragment:m2,clipping_planes_fragment:g2,clipping_planes_pars_fragment:y2,clipping_planes_pars_vertex:x2,clipping_planes_vertex:v2,color_fragment:_2,color_pars_fragment:b2,color_pars_vertex:M2,color_vertex:S2,common:w2,cube_uv_reflection_fragment:T2,defaultnormal_vertex:A2,displacementmap_pars_vertex:E2,displacementmap_vertex:C2,emissivemap_fragment:R2,emissivemap_pars_fragment:L2,colorspace_fragment:P2,colorspace_pars_fragment:I2,envmap_fragment:k2,envmap_common_pars_fragment:D2,envmap_pars_fragment:F2,envmap_pars_vertex:N2,envmap_physical_pars_fragment:Z2,envmap_vertex:U2,fog_vertex:B2,fog_pars_vertex:O2,fog_fragment:z2,fog_pars_fragment:V2,gradientmap_pars_fragment:H2,lightmap_pars_fragment:G2,lights_lambert_fragment:W2,lights_lambert_pars_fragment:X2,lights_pars_begin:q2,lights_toon_fragment:Y2,lights_toon_pars_fragment:Q2,lights_phong_fragment:J2,lights_phong_pars_fragment:j2,lights_physical_fragment:$2,lights_physical_pars_fragment:K2,lights_fragment_begin:ey,lights_fragment_maps:ty,lights_fragment_end:ny,logdepthbuf_fragment:iy,logdepthbuf_pars_fragment:ry,logdepthbuf_pars_vertex:sy,logdepthbuf_vertex:oy,map_fragment:ay,map_pars_fragment:ly,map_particle_fragment:cy,map_particle_pars_fragment:hy,metalnessmap_fragment:uy,metalnessmap_pars_fragment:fy,morphinstance_vertex:dy,morphcolor_vertex:py,morphnormal_vertex:my,morphtarget_pars_vertex:gy,morphtarget_vertex:yy,normal_fragment_begin:xy,normal_fragment_maps:vy,normal_pars_fragment:_y,normal_pars_vertex:by,normal_vertex:My,normalmap_pars_fragment:Sy,clearcoat_normal_fragment_begin:wy,clearcoat_normal_fragment_maps:Ty,clearcoat_pars_fragment:Ay,iridescence_pars_fragment:Ey,opaque_fragment:Cy,packing:Ry,premultiplied_alpha_fragment:Ly,project_vertex:Py,dithering_fragment:Iy,dithering_pars_fragment:ky,roughnessmap_fragment:Dy,roughnessmap_pars_fragment:Fy,shadowmap_pars_fragment:Ny,shadowmap_pars_vertex:Uy,shadowmap_vertex:By,shadowmask_pars_fragment:Oy,skinbase_vertex:zy,skinning_pars_vertex:Vy,skinning_vertex:Hy,skinnormal_vertex:Gy,specularmap_fragment:Wy,specularmap_pars_fragment:Xy,tonemapping_fragment:qy,tonemapping_pars_fragment:Zy,transmission_fragment:Yy,transmission_pars_fragment:Qy,uv_pars_fragment:Jy,uv_pars_vertex:jy,uv_vertex:$y,worldpos_vertex:Ky,background_vert:ex,background_frag:tx,backgroundCube_vert:nx,backgroundCube_frag:ix,cube_vert:rx,cube_frag:sx,depth_vert:ox,depth_frag:ax,distanceRGBA_vert:lx,distanceRGBA_frag:cx,equirect_vert:hx,equirect_frag:ux,linedashed_vert:fx,linedashed_frag:dx,meshbasic_vert:px,meshbasic_frag:mx,meshlambert_vert:gx,meshlambert_frag:yx,meshmatcap_vert:xx,meshmatcap_frag:vx,meshnormal_vert:_x,meshnormal_frag:bx,meshphong_vert:Mx,meshphong_frag:Sx,meshphysical_vert:wx,meshphysical_frag:Tx,meshtoon_vert:Ax,meshtoon_frag:Ex,points_vert:Cx,points_frag:Rx,shadow_vert:Lx,shadow_frag:Px,sprite_vert:Ix,sprite_frag:kx},me={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Ni={basic:{uniforms:rn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:rn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new te(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:rn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:rn([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:rn([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new te(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:rn([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:rn([me.points,me.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:rn([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:rn([me.common,me.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:rn([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:rn([me.sprite,me.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:rn([me.common,me.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:rn([me.lights,me.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Ni.physical={uniforms:rn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};Jc={r:0,b:0,g:0},os=new xi,Dx=new ct;fo=4,ym=[.125,.215,.35,.446,.526,.582],cs=20,pf=new or,xm=new te,mf=null,gf=0,yf=0,xf=!1,ls=(1+Math.sqrt(5))/2,uo=1/ls,vm=[new N(-ls,uo,0),new N(ls,uo,0),new N(-uo,0,ls),new N(uo,0,ls),new N(0,ls,-uo),new N(0,ls,uo),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Vx=new N,Kc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=Vx}=s;mf=this._renderer.getRenderTarget(),gf=this._renderer.getActiveCubeFace(),yf=this._renderer.getActiveMipmapLevel(),xf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(mf,gf,yf),this._renderer.xr.enabled=xf,e.scissorTest=!1,jc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===is||e.mapping===rs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),mf=this._renderer.getRenderTarget(),gf=this._renderer.getActiveCubeFace(),yf=this._renderer.getActiveMipmapLevel(),xf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:yi,minFilter:yi,generateMipmaps:!1,type:lo,format:$n,colorSpace:es,depthBuffer:!1},r=_m(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_m(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hx(s)),this._blurMaterial=Gx(s,e,t)}return r}_compileMaterial(e){let t=new Qe(this._lodPlanes[0],e);this._renderer.compile(t,pf)}_sceneToCubeUV(e,t,i,r,s){let c=new cn(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(xm),f.toneMapping=ar,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let y=new un({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),g=new Qe(new $s,y),u=!1,v=e.background;v?v.isColor&&(y.color.copy(v),e.background=null,u=!0):(y.color.copy(xm),u=!0);for(let b=0;b<6;b++){let x=b%3;x===0?(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[b],s.y,s.z)):x===1?(c.up.set(0,0,l[b]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[b],s.z)):(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[b]));let S=this._cubeSize;jc(r,x*S,b>2?S:0,S,S),f.setRenderTarget(r),u&&f.render(g,c),f.render(e,c)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=p,f.autoClear=d,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===is||e.mapping===rs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bm());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Qe(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;jc(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,pf)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=vm[(r-s-1)%vm.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Qe(this._lodPlanes[r],l),d=l.uniforms,p=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*cs-1),y=s/m,g=isFinite(s)?1+Math.floor(h*y):cs;g>cs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${cs}`);let u=[],v=0;for(let T=0;T<cs;++T){let R=T/y,M=Math.exp(-R*R/2);u.push(M),T===0?v+=M:T<g&&(v+=2*M)}for(let T=0;T<u.length;T++)u[T]=u[T]/v;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=u,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=m,d.mipInt.value=b-i;let x=this._sizeLods[r],S=3*x*(r>b-fo?r-b+fo:0),A=4*(this._cubeSize-x);jc(t,S,A,3*x,2*x),c.setRenderTarget(t),c.render(f,pf)}};Vm=new hn,Sm=new pa(1,1),Hm=new ra,Gm=new Bl,Wm=new ca,wm=[],Tm=[],Am=new Float32Array(16),Em=new Float32Array(9),Cm=new Float32Array(4);_f=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=gv(t.type)}},bf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Nv(t.type)}},Mf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},vf=/(\w+)(\])?(\[|\.)?/g;po=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Uv(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};Bv=37297,Ov=0;Pm=new qe;$c=new N;Yv=/^[ \t]*#include +<([\w\d./]+)>/gm;Qv=new Map;jv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;s_=0,wf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Tf(e),t.set(e,i)),i}},Tf=class{constructor(e){this.id=s_++,this.code=e,this.usedTimes=0}};f_=0;g_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y_=`uniform sampler2D shadow_pass;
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
}`;v_={[sc]:oc,[ac]:hc,[lc]:uc,[Kr]:cc,[oc]:sc,[hc]:ac,[uc]:lc,[cc]:Kr};S_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w_=`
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

}`,Af=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ma(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new fn({vertexShader:S_,fragmentShader:w_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qe(new sr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ef=class extends nr{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,p=null,m=null,y=typeof XRWebGLBinding<"u",g=new Af,u={},v=t.getContextAttributes(),b=null,x=null,S=[],A=[],T=new ze,R=null,M=new cn;M.viewport=new at;let _=new cn;_.viewport=new at;let w=[M,_],P=new ic,E=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let K=S[Y];return K===void 0&&(K=new Ks,S[Y]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Y){let K=S[Y];return K===void 0&&(K=new Ks,S[Y]=K),K.getGripSpace()},this.getHand=function(Y){let K=S[Y];return K===void 0&&(K=new Ks,S[Y]=K),K.getHandSpace()};function F(Y){let K=A.indexOf(Y.inputSource);if(K===-1)return;let pe=S[K];pe!==void 0&&(pe.update(Y.inputSource,Y.frame,l||o),pe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",z);for(let Y=0;Y<S.length;Y++){let K=A[Y];K!==null&&(A[Y]=null,S[Y].disconnect(K))}E=null,I=null,g.reset();for(let Y in u)delete u[Y];e.setRenderTarget(b),p=null,d=null,f=null,r=null,x=null,de.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",k),r.addEventListener("inputsourceschange",z),v.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(T),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Me=null,le=null;v.depth&&(le=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=v.stencil?ho:Ys,Me=v.stencil?co:Rr);let Pe={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(Pe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new jn(d.textureWidth,d.textureHeight,{format:$n,type:_i,depthTexture:new pa(d.textureWidth,d.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let pe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,pe),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new jn(p.framebufferWidth,p.framebufferHeight,{format:$n,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),de.setContext(r),de.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(Y){for(let K=0;K<Y.removed.length;K++){let pe=Y.removed[K],Me=A.indexOf(pe);Me>=0&&(A[Me]=null,S[Me].disconnect(pe))}for(let K=0;K<Y.added.length;K++){let pe=Y.added[K],Me=A.indexOf(pe);if(Me===-1){for(let Pe=0;Pe<S.length;Pe++)if(Pe>=A.length){A.push(pe),Me=Pe;break}else if(A[Pe]===null){A[Pe]=pe,Me=Pe;break}if(Me===-1)break}let le=S[Me];le&&le.connect(pe)}}let B=new N,q=new N;function Z(Y,K,pe){B.setFromMatrixPosition(K.matrixWorld),q.setFromMatrixPosition(pe.matrixWorld);let Me=B.distanceTo(q),le=K.projectionMatrix.elements,Pe=pe.projectionMatrix.elements,Tt=le[14]/(le[10]-1),U=le[14]/(le[10]+1),At=(le[9]+1)/le[5],We=(le[9]-1)/le[5],Be=(le[8]-1)/le[0],Te=(Pe[8]+1)/Pe[0],Et=Tt*Be,Ae=Tt*Te,Je=Me/(-Be+Te),Zt=Je*-Be;if(K.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Zt),Y.translateZ(Je),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),le[10]===-1)Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let kt=Tt+Je,D=U+Je,C=Et-Zt,W=Ae+(Me-Zt),$=At*U/D*kt,ie=We*U/D*kt;Y.projectionMatrix.makePerspective(C,W,$,ie,kt,D),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function X(Y,K){K===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(K.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let K=Y.near,pe=Y.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(pe=g.depthFar)),P.near=_.near=M.near=K,P.far=_.far=M.far=pe,(E!==P.near||I!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),E=P.near,I=P.far),P.layers.mask=Y.layers.mask|6,M.layers.mask=P.layers.mask&3,_.layers.mask=P.layers.mask&5;let Me=Y.parent,le=P.cameras;X(P,Me);for(let Pe=0;Pe<le.length;Pe++)X(le[Pe],Me);le.length===2?Z(P,M,_):P.projectionMatrix.copy(M.projectionMatrix),ne(Y,P,Me)};function ne(Y,K,pe){pe===null?Y.matrix.copy(K.matrixWorld):(Y.matrix.copy(pe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(K.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Qs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(Y){return u[Y]};let fe=null;function he(Y,K){if(h=K.getViewerPose(l||o),m=K,h!==null){let pe=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let Me=!1;pe.length!==P.cameras.length&&(P.cameras.length=0,Me=!0);for(let U=0;U<pe.length;U++){let At=pe[U],We=null;if(p!==null)We=p.getViewport(At);else{let Te=f.getViewSubImage(d,At);We=Te.viewport,U===0&&(e.setRenderTargetTextures(x,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(x))}let Be=w[U];Be===void 0&&(Be=new cn,Be.layers.enable(U),Be.viewport=new at,w[U]=Be),Be.matrix.fromArray(At.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(At.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(We.x,We.y,We.width,We.height),U===0&&(P.matrix.copy(Be.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Me===!0&&P.cameras.push(Be)}let le=r.enabledFeatures;if(le&&le.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){f=i.getBinding();let U=f.getDepthInformation(pe[0]);U&&U.isValid&&U.texture&&g.init(U,r.renderState)}if(le&&le.includes("camera-access")&&y){e.state.unbindTexture(),f=i.getBinding();for(let U=0;U<pe.length;U++){let At=pe[U].camera;if(At){let We=u[At];We||(We=new ma,u[At]=We);let Be=f.getCameraImage(At);We.sourceTexture=Be}}}}for(let pe=0;pe<S.length;pe++){let Me=A[pe],le=S[pe];Me!==null&&le!==void 0&&le.update(Me,K,l||o)}fe&&fe(Y,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),m=null}let de=new zm;de.setAnimationLoop(he),this.setAnimationLoop=function(Y){fe=Y},this.dispose=function(){}}},as=new xi,T_=new ct;mo=class{constructor(e={}){let{canvas:t=um(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let m=new Uint32Array(4),y=new Int32Array(4),g=null,u=null,v=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ar,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,S=!1;this._outputColorSpace=Un;let A=0,T=0,R=null,M=-1,_=null,w=new at,P=new at,E=null,I=new te(0),F=0,k=t.width,z=t.height,B=1,q=null,Z=null,X=new at(0,0,k,z),ne=new at(0,0,k,z),fe=!1,he=new no,de=!1,Y=!1,K=new ct,pe=new N,Me=new at,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function Tt(){return R===null?B:1}let U=i;function At(L,V){return t.getContext(L,V)}try{let L={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",re,!1),U===null){let V="webgl2";if(U=At(V,L),U===null)throw At(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let We,Be,Te,Et,Ae,Je,Zt,kt,D,C,W,$,ie,j,Le,ce,Ee,Ce,oe,xe,Ne,Re,ge,Ye;function O(){We=new Xx(U),We.init(),Re=new M_(U,We),Be=new Bx(U,We,e,Re),Te=new __(U,We),Be.reversedDepthBuffer&&d&&Te.buffers.depth.setReversed(!0),Et=new Yx(U),Ae=new a_,Je=new b_(U,We,Te,Ae,Be,Re,Et),Zt=new zx(x),kt=new Wx(x),D=new e2(U),ge=new Nx(U,D),C=new qx(U,D,Et,ge),W=new Jx(U,C,D,Et),oe=new Qx(U,Be,Je),ce=new Ox(Ae),$=new o_(x,Zt,kt,We,Be,ge,ce),ie=new A_(x,Ae),j=new c_,Le=new m_(We),Ce=new Fx(x,Zt,kt,Te,W,p,c),Ee=new x_(x,W,Be),Ye=new E_(U,Et,Be,Te),xe=new Ux(U,We,Et),Ne=new Zx(U,We,Et),Et.programs=$.programs,x.capabilities=Be,x.extensions=We,x.properties=Ae,x.renderLists=j,x.shadowMap=Ee,x.state=Te,x.info=Et}O();let ae=new Ef(x,U);this.xr=ae,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let L=We.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=We.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(L){L!==void 0&&(B=L,this.setSize(k,z,!1))},this.getSize=function(L){return L.set(k,z)},this.setSize=function(L,V,Q=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=L,z=V,t.width=Math.floor(L*B),t.height=Math.floor(V*B),Q===!0&&(t.style.width=L+"px",t.style.height=V+"px"),this.setViewport(0,0,L,V)},this.getDrawingBufferSize=function(L){return L.set(k*B,z*B).floor()},this.setDrawingBufferSize=function(L,V,Q){k=L,z=V,B=Q,t.width=Math.floor(L*Q),t.height=Math.floor(V*Q),this.setViewport(0,0,L,V)},this.getCurrentViewport=function(L){return L.copy(w)},this.getViewport=function(L){return L.copy(X)},this.setViewport=function(L,V,Q,J){L.isVector4?X.set(L.x,L.y,L.z,L.w):X.set(L,V,Q,J),Te.viewport(w.copy(X).multiplyScalar(B).round())},this.getScissor=function(L){return L.copy(ne)},this.setScissor=function(L,V,Q,J){L.isVector4?ne.set(L.x,L.y,L.z,L.w):ne.set(L,V,Q,J),Te.scissor(P.copy(ne).multiplyScalar(B).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(L){Te.setScissorTest(fe=L)},this.setOpaqueSort=function(L){q=L},this.setTransparentSort=function(L){Z=L},this.getClearColor=function(L){return L.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(L=!0,V=!0,Q=!0){let J=0;if(L){let H=!1;if(R!==null){let se=R.texture.format;H=se===bc||se===_c||se===vc}if(H){let se=R.texture.type,ye=se===_i||se===Rr||se===ao||se===co||se===gc||se===yc,Se=Ce.getClearColor(),_e=Ce.getClearAlpha(),Fe=Se.r,Oe=Se.g,Ie=Se.b;ye?(m[0]=Fe,m[1]=Oe,m[2]=Ie,m[3]=_e,U.clearBufferuiv(U.COLOR,0,m)):(y[0]=Fe,y[1]=Oe,y[2]=Ie,y[3]=_e,U.clearBufferiv(U.COLOR,0,y))}else J|=U.COLOR_BUFFER_BIT}V&&(J|=U.DEPTH_BUFFER_BIT),Q&&(J|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",re,!1),Ce.dispose(),j.dispose(),Le.dispose(),Ae.dispose(),Zt.dispose(),kt.dispose(),W.dispose(),ge.dispose(),Ye.dispose(),$.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Li),ae.removeEventListener("sessionend",dd),Hr.stop()};function ue(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let L=Et.autoReset,V=Ee.enabled,Q=Ee.autoUpdate,J=Ee.needsUpdate,H=Ee.type;O(),Et.autoReset=L,Ee.enabled=V,Ee.autoUpdate=Q,Ee.needsUpdate=J,Ee.type=H}function re(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ee(L){let V=L.target;V.removeEventListener("dispose",ee),we(V)}function we(L){Ve(L),Ae.remove(L)}function Ve(L){let V=Ae.get(L).programs;V!==void 0&&(V.forEach(function(Q){$.releaseProgram(Q)}),L.isShaderMaterial&&$.releaseShaderCache(L))}this.renderBufferDirect=function(L,V,Q,J,H,se){V===null&&(V=le);let ye=H.isMesh&&H.matrixWorld.determinant()<0,Se=Og(L,V,Q,J,H);Te.setMaterial(J,ye);let _e=Q.index,Fe=1;if(J.wireframe===!0){if(_e=C.getWireframeAttribute(Q),_e===void 0)return;Fe=2}let Oe=Q.drawRange,Ie=Q.attributes.position,nt=Oe.start*Fe,dt=(Oe.start+Oe.count)*Fe;se!==null&&(nt=Math.max(nt,se.start*Fe),dt=Math.min(dt,(se.start+se.count)*Fe)),_e!==null?(nt=Math.max(nt,0),dt=Math.min(dt,_e.count)):Ie!=null&&(nt=Math.max(nt,0),dt=Math.min(dt,Ie.count));let It=dt-nt;if(It<0||It===1/0)return;ge.setup(H,J,Se,Q,_e);let bt,gt=xe;if(_e!==null&&(bt=D.get(_e),gt=Ne,gt.setIndex(bt)),H.isMesh)J.wireframe===!0?(Te.setLineWidth(J.wireframeLinewidth*Tt()),gt.setMode(U.LINES)):gt.setMode(U.TRIANGLES);else if(H.isLine){let ke=J.linewidth;ke===void 0&&(ke=1),Te.setLineWidth(ke*Tt()),H.isLineSegments?gt.setMode(U.LINES):H.isLineLoop?gt.setMode(U.LINE_LOOP):gt.setMode(U.LINE_STRIP)}else H.isPoints?gt.setMode(U.POINTS):H.isSprite&&gt.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Js("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(We.get("WEBGL_multi_draw"))gt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let ke=H._multiDrawStarts,Lt=H._multiDrawCounts,st=H._multiDrawCount,kn=_e?D.get(_e).bytesPerElement:1,As=Ae.get(J).currentProgram.getUniforms();for(let Dn=0;Dn<st;Dn++)As.setValue(U,"_gl_DrawID",Dn),gt.render(ke[Dn]/kn,Lt[Dn])}else if(H.isInstancedMesh)gt.renderInstances(nt,It,H.count);else if(Q.isInstancedBufferGeometry){let ke=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Lt=Math.min(Q.instanceCount,ke);gt.renderInstances(nt,It,Lt)}else gt.render(nt,It)};function xt(L,V,Q){L.transparent===!0&&L.side===ft&&L.forceSinglePass===!1?(L.side=dn,L.needsUpdate=!0,Ya(L,V,Q),L.side=tr,L.needsUpdate=!0,Ya(L,V,Q),L.side=ft):Ya(L,V,Q)}this.compile=function(L,V,Q=null){Q===null&&(Q=L),u=Le.get(Q),u.init(V),b.push(u),Q.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(u.pushLight(H),H.castShadow&&u.pushShadow(H))}),L!==Q&&L.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(u.pushLight(H),H.castShadow&&u.pushShadow(H))}),u.setupLights();let J=new Set;return L.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let se=H.material;if(se)if(Array.isArray(se))for(let ye=0;ye<se.length;ye++){let Se=se[ye];xt(Se,Q,H),J.add(Se)}else xt(se,Q,H),J.add(se)}),u=b.pop(),J},this.compileAsync=function(L,V,Q=null){let J=this.compile(L,V,Q);return new Promise(H=>{function se(){if(J.forEach(function(ye){Ae.get(ye).currentProgram.isReady()&&J.delete(ye)}),J.size===0){H(L);return}setTimeout(se,10)}We.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let lt=null;function Wi(L){lt&&lt(L)}function Li(){Hr.stop()}function dd(){Hr.start()}let Hr=new zm;Hr.setAnimationLoop(Wi),typeof self<"u"&&Hr.setContext(self),this.setAnimationLoop=function(L){lt=L,ae.setAnimationLoop(L),L===null?Hr.stop():Hr.start()},ae.addEventListener("sessionstart",Li),ae.addEventListener("sessionend",dd),this.render=function(L,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(V),V=ae.getCamera()),L.isScene===!0&&L.onBeforeRender(x,L,V,R),u=Le.get(L,b.length),u.init(V),b.push(u),K.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),he.setFromProjectionMatrix(K,gi,V.reversedDepth),Y=this.localClippingEnabled,de=ce.init(this.clippingPlanes,Y),g=j.get(L,v.length),g.init(),v.push(g),ae.enabled===!0&&ae.isPresenting===!0){let se=x.xr.getDepthSensingMesh();se!==null&&Dh(se,V,-1/0,x.sortObjects)}Dh(L,V,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(q,Z),Pe=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Pe&&Ce.addToRenderList(g,L),this.info.render.frame++,de===!0&&ce.beginShadows();let Q=u.state.shadowsArray;Ee.render(Q,L,V),de===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=g.opaque,H=g.transmissive;if(u.setupLights(),V.isArrayCamera){let se=V.cameras;if(H.length>0)for(let ye=0,Se=se.length;ye<Se;ye++){let _e=se[ye];md(J,H,L,_e)}Pe&&Ce.render(L);for(let ye=0,Se=se.length;ye<Se;ye++){let _e=se[ye];pd(g,L,_e,_e.viewport)}}else H.length>0&&md(J,H,L,V),Pe&&Ce.render(L),pd(g,L,V);R!==null&&T===0&&(Je.updateMultisampleRenderTarget(R),Je.updateRenderTargetMipmap(R)),L.isScene===!0&&L.onAfterRender(x,L,V),ge.resetDefaultState(),M=-1,_=null,b.pop(),b.length>0?(u=b[b.length-1],de===!0&&ce.setGlobalState(x.clippingPlanes,u.state.camera)):u=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Dh(L,V,Q,J){if(L.visible===!1)return;if(L.layers.test(V.layers)){if(L.isGroup)Q=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(V);else if(L.isLight)u.pushLight(L),L.castShadow&&u.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||he.intersectsSprite(L)){J&&Me.setFromMatrixPosition(L.matrixWorld).applyMatrix4(K);let ye=W.update(L),Se=L.material;Se.visible&&g.push(L,ye,Se,Q,Me.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||he.intersectsObject(L))){let ye=W.update(L),Se=L.material;if(J&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Me.copy(L.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Me.copy(ye.boundingSphere.center)),Me.applyMatrix4(L.matrixWorld).applyMatrix4(K)),Array.isArray(Se)){let _e=ye.groups;for(let Fe=0,Oe=_e.length;Fe<Oe;Fe++){let Ie=_e[Fe],nt=Se[Ie.materialIndex];nt&&nt.visible&&g.push(L,ye,nt,Q,Me.z,Ie)}}else Se.visible&&g.push(L,ye,Se,Q,Me.z,null)}}let se=L.children;for(let ye=0,Se=se.length;ye<Se;ye++)Dh(se[ye],V,Q,J)}function pd(L,V,Q,J){let H=L.opaque,se=L.transmissive,ye=L.transparent;u.setupLightsView(Q),de===!0&&ce.setGlobalState(x.clippingPlanes,Q),J&&Te.viewport(w.copy(J)),H.length>0&&Za(H,V,Q),se.length>0&&Za(se,V,Q),ye.length>0&&Za(ye,V,Q),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function md(L,V,Q,J){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[J.id]===void 0&&(u.state.transmissionRenderTarget[J.id]=new jn(1,1,{generateMipmaps:!0,type:We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float")?lo:_i,minFilter:Fi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));let se=u.state.transmissionRenderTarget[J.id],ye=J.viewport||w;se.setSize(ye.z*x.transmissionResolutionScale,ye.w*x.transmissionResolutionScale);let Se=x.getRenderTarget(),_e=x.getActiveCubeFace(),Fe=x.getActiveMipmapLevel();x.setRenderTarget(se),x.getClearColor(I),F=x.getClearAlpha(),F<1&&x.setClearColor(16777215,.5),x.clear(),Pe&&Ce.render(Q);let Oe=x.toneMapping;x.toneMapping=ar;let Ie=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),u.setupLightsView(J),de===!0&&ce.setGlobalState(x.clippingPlanes,J),Za(L,Q,J),Je.updateMultisampleRenderTarget(se),Je.updateRenderTargetMipmap(se),We.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let dt=0,It=V.length;dt<It;dt++){let bt=V[dt],gt=bt.object,ke=bt.geometry,Lt=bt.material,st=bt.group;if(Lt.side===ft&&gt.layers.test(J.layers)){let kn=Lt.side;Lt.side=dn,Lt.needsUpdate=!0,gd(gt,Q,J,ke,Lt,st),Lt.side=kn,Lt.needsUpdate=!0,nt=!0}}nt===!0&&(Je.updateMultisampleRenderTarget(se),Je.updateRenderTargetMipmap(se))}x.setRenderTarget(Se,_e,Fe),x.setClearColor(I,F),Ie!==void 0&&(J.viewport=Ie),x.toneMapping=Oe}function Za(L,V,Q){let J=V.isScene===!0?V.overrideMaterial:null;for(let H=0,se=L.length;H<se;H++){let ye=L[H],Se=ye.object,_e=ye.geometry,Fe=ye.group,Oe=ye.material;Oe.allowOverride===!0&&J!==null&&(Oe=J),Se.layers.test(Q.layers)&&gd(Se,V,Q,_e,Oe,Fe)}}function gd(L,V,Q,J,H,se){L.onBeforeRender(x,V,Q,J,H,se),L.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),H.onBeforeRender(x,V,Q,J,L,se),H.transparent===!0&&H.side===ft&&H.forceSinglePass===!1?(H.side=dn,H.needsUpdate=!0,x.renderBufferDirect(Q,V,J,H,L,se),H.side=tr,H.needsUpdate=!0,x.renderBufferDirect(Q,V,J,H,L,se),H.side=ft):x.renderBufferDirect(Q,V,J,H,L,se),L.onAfterRender(x,V,Q,J,H,se)}function Ya(L,V,Q){V.isScene!==!0&&(V=le);let J=Ae.get(L),H=u.state.lights,se=u.state.shadowsArray,ye=H.state.version,Se=$.getParameters(L,H.state,se,V,Q),_e=$.getProgramCacheKey(Se),Fe=J.programs;J.environment=L.isMeshStandardMaterial?V.environment:null,J.fog=V.fog,J.envMap=(L.isMeshStandardMaterial?kt:Zt).get(L.envMap||J.environment),J.envMapRotation=J.environment!==null&&L.envMap===null?V.environmentRotation:L.envMapRotation,Fe===void 0&&(L.addEventListener("dispose",ee),Fe=new Map,J.programs=Fe);let Oe=Fe.get(_e);if(Oe!==void 0){if(J.currentProgram===Oe&&J.lightsStateVersion===ye)return xd(L,Se),Oe}else Se.uniforms=$.getUniforms(L),L.onBeforeCompile(Se,x),Oe=$.acquireProgram(Se,_e),Fe.set(_e,Oe),J.uniforms=Se.uniforms;let Ie=J.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ie.clippingPlanes=ce.uniform),xd(L,Se),J.needsLights=Vg(L),J.lightsStateVersion=ye,J.needsLights&&(Ie.ambientLightColor.value=H.state.ambient,Ie.lightProbe.value=H.state.probe,Ie.directionalLights.value=H.state.directional,Ie.directionalLightShadows.value=H.state.directionalShadow,Ie.spotLights.value=H.state.spot,Ie.spotLightShadows.value=H.state.spotShadow,Ie.rectAreaLights.value=H.state.rectArea,Ie.ltc_1.value=H.state.rectAreaLTC1,Ie.ltc_2.value=H.state.rectAreaLTC2,Ie.pointLights.value=H.state.point,Ie.pointLightShadows.value=H.state.pointShadow,Ie.hemisphereLights.value=H.state.hemi,Ie.directionalShadowMap.value=H.state.directionalShadowMap,Ie.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ie.spotShadowMap.value=H.state.spotShadowMap,Ie.spotLightMatrix.value=H.state.spotLightMatrix,Ie.spotLightMap.value=H.state.spotLightMap,Ie.pointShadowMap.value=H.state.pointShadowMap,Ie.pointShadowMatrix.value=H.state.pointShadowMatrix),J.currentProgram=Oe,J.uniformsList=null,Oe}function yd(L){if(L.uniformsList===null){let V=L.currentProgram.getUniforms();L.uniformsList=po.seqWithValue(V.seq,L.uniforms)}return L.uniformsList}function xd(L,V){let Q=Ae.get(L);Q.outputColorSpace=V.outputColorSpace,Q.batching=V.batching,Q.batchingColor=V.batchingColor,Q.instancing=V.instancing,Q.instancingColor=V.instancingColor,Q.instancingMorph=V.instancingMorph,Q.skinning=V.skinning,Q.morphTargets=V.morphTargets,Q.morphNormals=V.morphNormals,Q.morphColors=V.morphColors,Q.morphTargetsCount=V.morphTargetsCount,Q.numClippingPlanes=V.numClippingPlanes,Q.numIntersection=V.numClipIntersection,Q.vertexAlphas=V.vertexAlphas,Q.vertexTangents=V.vertexTangents,Q.toneMapping=V.toneMapping}function Og(L,V,Q,J,H){V.isScene!==!0&&(V=le),Je.resetTextureUnits();let se=V.fog,ye=J.isMeshStandardMaterial?V.environment:null,Se=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:es,_e=(J.isMeshStandardMaterial?kt:Zt).get(J.envMap||ye),Fe=J.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Oe=!!Q.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ie=!!Q.morphAttributes.position,nt=!!Q.morphAttributes.normal,dt=!!Q.morphAttributes.color,It=ar;J.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(It=x.toneMapping);let bt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,gt=bt!==void 0?bt.length:0,ke=Ae.get(J),Lt=u.state.lights;if(de===!0&&(Y===!0||L!==_)){let on=L===_&&J.id===M;ce.setState(J,L,on)}let st=!1;J.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==Lt.state.version||ke.outputColorSpace!==Se||H.isBatchedMesh&&ke.batching===!1||!H.isBatchedMesh&&ke.batching===!0||H.isBatchedMesh&&ke.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&ke.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&ke.instancing===!1||!H.isInstancedMesh&&ke.instancing===!0||H.isSkinnedMesh&&ke.skinning===!1||!H.isSkinnedMesh&&ke.skinning===!0||H.isInstancedMesh&&ke.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&ke.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&ke.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&ke.instancingMorph===!1&&H.morphTexture!==null||ke.envMap!==_e||J.fog===!0&&ke.fog!==se||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ce.numPlanes||ke.numIntersection!==ce.numIntersection)||ke.vertexAlphas!==Fe||ke.vertexTangents!==Oe||ke.morphTargets!==Ie||ke.morphNormals!==nt||ke.morphColors!==dt||ke.toneMapping!==It||ke.morphTargetsCount!==gt)&&(st=!0):(st=!0,ke.__version=J.version);let kn=ke.currentProgram;st===!0&&(kn=Ya(J,V,H));let As=!1,Dn=!1,Uo=!1,Pt=kn.getUniforms(),Xn=ke.uniforms;if(Te.useProgram(kn.program)&&(As=!0,Dn=!0,Uo=!0),J.id!==M&&(M=J.id,Dn=!0),As||_!==L){Te.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Pt.setValue(U,"projectionMatrix",L.projectionMatrix),Pt.setValue(U,"viewMatrix",L.matrixWorldInverse);let wn=Pt.map.cameraPosition;wn!==void 0&&wn.setValue(U,pe.setFromMatrixPosition(L.matrixWorld)),Be.logarithmicDepthBuffer&&Pt.setValue(U,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Pt.setValue(U,"isOrthographic",L.isOrthographicCamera===!0),_!==L&&(_=L,Dn=!0,Uo=!0)}if(H.isSkinnedMesh){Pt.setOptional(U,H,"bindMatrix"),Pt.setOptional(U,H,"bindMatrixInverse");let on=H.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Pt.setValue(U,"boneTexture",on.boneTexture,Je))}H.isBatchedMesh&&(Pt.setOptional(U,H,"batchingTexture"),Pt.setValue(U,"batchingTexture",H._matricesTexture,Je),Pt.setOptional(U,H,"batchingIdTexture"),Pt.setValue(U,"batchingIdTexture",H._indirectTexture,Je),Pt.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&Pt.setValue(U,"batchingColorTexture",H._colorsTexture,Je));let qn=Q.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&oe.update(H,Q,kn),(Dn||ke.receiveShadow!==H.receiveShadow)&&(ke.receiveShadow=H.receiveShadow,Pt.setValue(U,"receiveShadow",H.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Xn.envMap.value=_e,Xn.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&V.environment!==null&&(Xn.envMapIntensity.value=V.environmentIntensity),Dn&&(Pt.setValue(U,"toneMappingExposure",x.toneMappingExposure),ke.needsLights&&zg(Xn,Uo),se&&J.fog===!0&&ie.refreshFogUniforms(Xn,se),ie.refreshMaterialUniforms(Xn,J,B,z,u.state.transmissionRenderTarget[L.id]),po.upload(U,yd(ke),Xn,Je)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(po.upload(U,yd(ke),Xn,Je),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Pt.setValue(U,"center",H.center),Pt.setValue(U,"modelViewMatrix",H.modelViewMatrix),Pt.setValue(U,"normalMatrix",H.normalMatrix),Pt.setValue(U,"modelMatrix",H.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let on=J.uniformsGroups;for(let wn=0,Fh=on.length;wn<Fh;wn++){let Gr=on[wn];Ye.update(Gr,kn),Ye.bind(Gr,kn)}}return kn}function zg(L,V){L.ambientLightColor.needsUpdate=V,L.lightProbe.needsUpdate=V,L.directionalLights.needsUpdate=V,L.directionalLightShadows.needsUpdate=V,L.pointLights.needsUpdate=V,L.pointLightShadows.needsUpdate=V,L.spotLights.needsUpdate=V,L.spotLightShadows.needsUpdate=V,L.rectAreaLights.needsUpdate=V,L.hemisphereLights.needsUpdate=V}function Vg(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(L,V,Q){let J=Ae.get(L);J.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Ae.get(L.texture).__webglTexture=V,Ae.get(L.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Q,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,V){let Q=Ae.get(L);Q.__webglFramebuffer=V,Q.__useDefaultFramebuffer=V===void 0};let Hg=U.createFramebuffer();this.setRenderTarget=function(L,V=0,Q=0){R=L,A=V,T=Q;let J=!0,H=null,se=!1,ye=!1;if(L){let _e=Ae.get(L);if(_e.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(U.FRAMEBUFFER,null),J=!1;else if(_e.__webglFramebuffer===void 0)Je.setupRenderTarget(L);else if(_e.__hasExternalTextures)Je.rebindTextures(L,Ae.get(L.texture).__webglTexture,Ae.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Ie=L.depthTexture;if(_e.__boundDepthTexture!==Ie){if(Ie!==null&&Ae.has(Ie)&&(L.width!==Ie.image.width||L.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(L)}}let Fe=L.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(ye=!0);let Oe=Ae.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Oe[V])?H=Oe[V][Q]:H=Oe[V],se=!0):L.samples>0&&Je.useMultisampledRTT(L)===!1?H=Ae.get(L).__webglMultisampledFramebuffer:Array.isArray(Oe)?H=Oe[Q]:H=Oe,w.copy(L.viewport),P.copy(L.scissor),E=L.scissorTest}else w.copy(X).multiplyScalar(B).floor(),P.copy(ne).multiplyScalar(B).floor(),E=fe;if(Q!==0&&(H=Hg),Te.bindFramebuffer(U.FRAMEBUFFER,H)&&J&&Te.drawBuffers(L,H),Te.viewport(w),Te.scissor(P),Te.setScissorTest(E),se){let _e=Ae.get(L.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+V,_e.__webglTexture,Q)}else if(ye){let _e=V;for(let Fe=0;Fe<L.textures.length;Fe++){let Oe=Ae.get(L.textures[Fe]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Fe,Oe.__webglTexture,Q,_e)}}else if(L!==null&&Q!==0){let _e=Ae.get(L.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,_e.__webglTexture,Q)}M=-1},this.readRenderTargetPixels=function(L,V,Q,J,H,se,ye,Se=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Ae.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&ye!==void 0&&(_e=_e[ye]),_e){Te.bindFramebuffer(U.FRAMEBUFFER,_e);try{let Fe=L.textures[Se],Oe=Fe.format,Ie=Fe.type;if(!Be.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Be.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=L.width-J&&Q>=0&&Q<=L.height-H&&(L.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Se),U.readPixels(V,Q,J,H,Re.convert(Oe),Re.convert(Ie),se))}finally{let Fe=R!==null?Ae.get(R).__webglFramebuffer:null;Te.bindFramebuffer(U.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(L,V,Q,J,H,se,ye,Se=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Ae.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&ye!==void 0&&(_e=_e[ye]),_e)if(V>=0&&V<=L.width-J&&Q>=0&&Q<=L.height-H){Te.bindFramebuffer(U.FRAMEBUFFER,_e);let Fe=L.textures[Se],Oe=Fe.format,Ie=Fe.type;if(!Be.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Be.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,nt),U.bufferData(U.PIXEL_PACK_BUFFER,se.byteLength,U.STREAM_READ),L.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Se),U.readPixels(V,Q,J,H,Re.convert(Oe),Re.convert(Ie),0);let dt=R!==null?Ae.get(R).__webglFramebuffer:null;Te.bindFramebuffer(U.FRAMEBUFFER,dt);let It=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await fm(U,It,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,nt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,se),U.deleteBuffer(nt),U.deleteSync(It),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,V=null,Q=0){let J=Math.pow(2,-Q),H=Math.floor(L.image.width*J),se=Math.floor(L.image.height*J),ye=V!==null?V.x:0,Se=V!==null?V.y:0;Je.setTexture2D(L,0),U.copyTexSubImage2D(U.TEXTURE_2D,Q,0,0,ye,Se,H,se),Te.unbindTexture()};let Gg=U.createFramebuffer(),Wg=U.createFramebuffer();this.copyTextureToTexture=function(L,V,Q=null,J=null,H=0,se=null){se===null&&(H!==0?(Js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=H,H=0):se=0);let ye,Se,_e,Fe,Oe,Ie,nt,dt,It,bt=L.isCompressedTexture?L.mipmaps[se]:L.image;if(Q!==null)ye=Q.max.x-Q.min.x,Se=Q.max.y-Q.min.y,_e=Q.isBox3?Q.max.z-Q.min.z:1,Fe=Q.min.x,Oe=Q.min.y,Ie=Q.isBox3?Q.min.z:0;else{let qn=Math.pow(2,-H);ye=Math.floor(bt.width*qn),Se=Math.floor(bt.height*qn),L.isDataArrayTexture?_e=bt.depth:L.isData3DTexture?_e=Math.floor(bt.depth*qn):_e=1,Fe=0,Oe=0,Ie=0}J!==null?(nt=J.x,dt=J.y,It=J.z):(nt=0,dt=0,It=0);let gt=Re.convert(V.format),ke=Re.convert(V.type),Lt;V.isData3DTexture?(Je.setTexture3D(V,0),Lt=U.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Je.setTexture2DArray(V,0),Lt=U.TEXTURE_2D_ARRAY):(Je.setTexture2D(V,0),Lt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,V.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,V.unpackAlignment);let st=U.getParameter(U.UNPACK_ROW_LENGTH),kn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),As=U.getParameter(U.UNPACK_SKIP_PIXELS),Dn=U.getParameter(U.UNPACK_SKIP_ROWS),Uo=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,bt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,bt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Fe),U.pixelStorei(U.UNPACK_SKIP_ROWS,Oe),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ie);let Pt=L.isDataArrayTexture||L.isData3DTexture,Xn=V.isDataArrayTexture||V.isData3DTexture;if(L.isDepthTexture){let qn=Ae.get(L),on=Ae.get(V),wn=Ae.get(qn.__renderTarget),Fh=Ae.get(on.__renderTarget);Te.bindFramebuffer(U.READ_FRAMEBUFFER,wn.__webglFramebuffer),Te.bindFramebuffer(U.DRAW_FRAMEBUFFER,Fh.__webglFramebuffer);for(let Gr=0;Gr<_e;Gr++)Pt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ae.get(L).__webglTexture,H,Ie+Gr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ae.get(V).__webglTexture,se,It+Gr)),U.blitFramebuffer(Fe,Oe,ye,Se,nt,dt,ye,Se,U.DEPTH_BUFFER_BIT,U.NEAREST);Te.bindFramebuffer(U.READ_FRAMEBUFFER,null),Te.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||L.isRenderTargetTexture||Ae.has(L)){let qn=Ae.get(L),on=Ae.get(V);Te.bindFramebuffer(U.READ_FRAMEBUFFER,Gg),Te.bindFramebuffer(U.DRAW_FRAMEBUFFER,Wg);for(let wn=0;wn<_e;wn++)Pt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,qn.__webglTexture,H,Ie+wn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,qn.__webglTexture,H),Xn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,on.__webglTexture,se,It+wn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,on.__webglTexture,se),H!==0?U.blitFramebuffer(Fe,Oe,ye,Se,nt,dt,ye,Se,U.COLOR_BUFFER_BIT,U.NEAREST):Xn?U.copyTexSubImage3D(Lt,se,nt,dt,It+wn,Fe,Oe,ye,Se):U.copyTexSubImage2D(Lt,se,nt,dt,Fe,Oe,ye,Se);Te.bindFramebuffer(U.READ_FRAMEBUFFER,null),Te.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Xn?L.isDataTexture||L.isData3DTexture?U.texSubImage3D(Lt,se,nt,dt,It,ye,Se,_e,gt,ke,bt.data):V.isCompressedArrayTexture?U.compressedTexSubImage3D(Lt,se,nt,dt,It,ye,Se,_e,gt,bt.data):U.texSubImage3D(Lt,se,nt,dt,It,ye,Se,_e,gt,ke,bt):L.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,se,nt,dt,ye,Se,gt,ke,bt.data):L.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,se,nt,dt,bt.width,bt.height,gt,bt.data):U.texSubImage2D(U.TEXTURE_2D,se,nt,dt,ye,Se,gt,ke,bt);U.pixelStorei(U.UNPACK_ROW_LENGTH,st),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,kn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,As),U.pixelStorei(U.UNPACK_SKIP_ROWS,Dn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Uo),se===0&&V.generateMipmaps&&U.generateMipmap(Lt),Te.unbindTexture()},this.initRenderTarget=function(L){Ae.get(L).__webglFramebuffer===void 0&&Je.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Je.setTextureCube(L,0):L.isData3DTexture?Je.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Je.setTexture2DArray(L,0):Je.setTexture2D(L,0),Te.unbindTexture()},this.resetState=function(){A=0,T=0,R=null,Te.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}}});function La(n,e){let t=us(n.length-2,Math.floor(e)),i=e-t,r=n[gn(0,t-1)],s=n[t],o=n[t+1],a=n[us(n.length-1,t+2)];return s.map((c,l)=>{let h=(o[l]-r[l])*.42,f=(a[l]-c)*.42,d=o[l]-c;return c+i*(h+i*(3*d-2*h-f+i*(h+f-2*d)))})}function If(){let n=[],e=[],t=[],i=(o,a,c,l)=>{n.push(o,a,c),e.push(l.r,l.g,l.b)};function r(o,a,c,l=!1){let h=n.length/3;a.forEach((d,p)=>{let m=h+p*o;for(let y=0;y<o;y++){if(c(d,y*xo/o,i),!p)continue;let g=m+y,u=m+(y+1)%o;l?t.push(g-o,g,u,u,u-o,g-o):t.push(g-o,u-o,u,u,g,g-o)}});let f=n.length/3-o;for(let d=1;d<o-1;d++)l?t.push(h,h+d,h+d+1,f,f+d+1,f+d):t.push(h,h+d+1,h+d,f,f+d,f+d+1)}function s(o,a,c,l){let h=new pt;h.setAttribute("position",new Xe(n,3)),h.setAttribute("color",new Xe(e,3)),h.setIndex(t),h.translate(-c[0],-c[1],-c[2]),h.computeVertexNormals();let f=new Qe(h,l);return f.name=o,f.position.set(...c),a.add(f),f}return{sweep:r,mesh:s}}function nh(n,e){return Array.from({length:(n.length-1)*e+1},(t,i)=>i/e)}function I_(n,e,t){let i=[[-1.72,1.74,-1.72,1.7,.024,1.2],[-1.53,2.16,-1.55,1.27,.49,1.2],[-1.17,2.45,-1.25,1.1,.73,1.23],[-.74,2.61,-.81,1.03,.88,1.26],[-.27,2.58,-.36,1.07,.85,1.23],[.16,2.5,.29,1.02,.8,1.22],[.54,2.48,.87,.95,.84,1.21],[.87,2.5,1.48,1.01,.93,1.16],[1.05,2.62,2.05,1.26,.91,1.04],[1.09,2.79,2.45,1.71,.8,.95],[1.08,3.01,2.48,2.3,.68,.89],[1.04,3.32,2.2,2.84,.565,.84],[1.09,3.63,2.13,3.29,.505,.84],[1.24,3.86,2.19,3.67,.47,.84],[1.43,4.02,2.1,3.93,.35,.81],[1.79,4.12,1.84,4.12,.025,.79]],r=e?24:40,s=e?5:8,o=nh(i,e?2:3),a=[5.2,6.62,7.96,9.13,10.18,11.11,12.01,12.84];for(let l of a)o.push(l-.038,l,l+.075);o.sort((l,h)=>l-h);let c=If();return c.sweep(r,o,(l,h,f)=>{let d=Math.round(h/xo*r),p=us(d,r-d),m=La(i,l)[5],y=p<=s,g=(d>r/2?-1:1)*(y?p*m/s:m+.018+(hs-m-.018)*(p-s-1)/(r/2-s-1)),u=cr(g),v=mn(g),b=pn((l-3)/4)*pn((14-l)/2)*gn(0,u),[x,S,A,T,R]=La(i,l-.33*b),M=1,_=Ra.clone().lerp(Pf,.18+.2*gn(0,1-u)*.3);if(y){let P=a.reduce((I,F)=>us(I,yo(l-F)),1),E=pn(1-P/.106)*(.22+.09*yo(v));M-=E*.046,_.copy(L_).lerp(Zm,E+.1*v*v)}else _.lerp(Lf,.17+.23*gn(0,u)),_.multiplyScalar(1-.14*qm(-((l-5)**2)/9)*yo(v));let w=.5+.5*u*M;f(x+(A-x)*w,S+(T-S)*w,R*v*M,_)},!0),c.mesh("Breast and neck",n,[0,1.94,0],t)}function Xm(n,e,t,i,r){let s=t>0,o=e?1.703:-.415,a=e?2.048:1.89,c=(e?.754:.675)*t,l=e?s?1.264:1.613:s?-1.12:-.79,h=e?1.1:.936,f=(e?.969:.874)*t,d=e?s?1.494:1.91:s?-1.245:-.78,p=.327,m=(e?1.014:.963)*t,y=e?1:.92,g=(e?"Front":"Hind")+(s?" R ":" L "),u=i?1:2;function v(k,z){let B=If();return B.sweep(i?12:18,nh(k,u),(q,Z,X)=>{let[ne,fe,he,de,Y,K=0]=La(k,q),pe=cr(Z),Me=mn(Z),le=q/(k.length-1),Pe=Ra.clone().lerp(Lf,.08+.12*cr((le-.37)*hs)),Tt=z==="arm"?.08+.12*gn(0,-Me*t)+.35*pn((le-.62)/.38):.08+.3*pn(1-le*4)+.07*pn((le-.74)*4);Pe.lerp(Pf,Tt),X(ne+pe*gn(.003,de),fe+K*pe,he+Me*gn(.003,Y),Pe)}),B}let b=v(e?[[o-.075,a+.432,c,.014,.014,0],[o-.051,a+.382,c,.21,.19,0],[o-.024,a+.29,c,.389,.349,0],[o-.008,a+.11,c,.485,.44,.024],[o,a-.11,c+t*.034,.527,.466,.044],[o+(l-o)*.247,a-.341,c+t*.081,.495,.42,.068],[o+(l-o)*.743,h+.316,f-t*.062,.397,.37,.071],[l+.016,h+.095,f,.404,.381,.038],[l,h-.061,f,.346,.353,0],[l,h-.22,f,.228,.244,0],[l,h-.299,f,.015,.015,0]]:[[o,a+.507,c,.013,.016,0],[o,a+.448,c,.29,.263,.035],[o,a+.295,c,.525,.407,.094],[o,a+.061,c,.64,.494,.15],[o-.069,a-.226,c+t*.083,.648,.528,.175],[o+(l-o)*.389,a-.52,c+t*.144,.619,.508,.158],[o+(l-o)*.594,h+.213,f+t*.048,.516,.452,.156],[l+.181,h+.042,f+t*.027,.408,.388,.104],[l+.108,h-.128,f+t*.011,.283,.284,.053],[l,h-.216,f,.013,.014,0]],"arm").mesh(g+"upper",n,[o,a,c],r),x=d-(e?.115:.089),S=v([[l,h+.32,f,.015,.013,0],[l,h+.264,f,.2*y,.2*y,0],[l,h+.156,f,.343*y,.333*y,0],[l,h-.005,f,.391*y,.391*y,0],[l+(x-l)*.265,h-.148,f+(m-f)*.32,.411*y,.407*y,0],[l+(x-l)*.706,p+.263,f+(m-f)*.712,.407*y,.395*y,0],[x,p+.091,m,.394*y,.409*y,0],[x,p-.044,m,.371*y,.372*y,0],[x,p-.162,m,.305*y,.322*y,0],[x,p-.216,m,.012,.012,0]],"shin").mesh(g+"shank",b,[l,h,f],r);S.position.sub(b.position);let A=If(),T=[[-.052,.603,.015,.017],[-.049,.573,.241,.294],[-.011,.508,.418,.432],[.019,.407,.501,.508],[.051,.274,.558,.596],[.074,.151,.584,.631],[.074,.061,.556,.612],[.066,.013,.506,.553],[.064,.007,.13,.133]];A.sweep(i?24:44,nh(T,u),(k,z,B)=>{let[q,Z,X,ne]=La(T,k),fe=mn(z),he=cr(z),de=qm(-(((yo(fe)-.351)/.111)**2))*pn(he*2)*pn((k-1)*.71)*pn((7.9-k)/2.4),Y=Ra.clone().lerp(Pf,.11+de*.84+.39*pn((k-5)/2));Y.lerp(Lf,.09*(1-de)),B(d+(q+X*he-.129*de)*y,Z*y*(1-.235*de),m+ne*fe*y,Y)});let R=[[.004,.323,.01,.012],[.01,.294,.089,.086],[.022,.236,.148,.122],[.056,.163,.173,.139],[.112,.091,.165,.121],[.181,.034,.126,.076],[.237,.008,.076,.039],[.251,.005,.009,.007]];for(let k of[-1,0,1])A.sweep(i?8:12,nh(R,u),(z,B,q)=>{let[Z,X,ne,fe]=La(R,z),he=k?1.075:1.211,de=(Z+ne*cr(B))*he,Y=P_.clone().lerp(Zm,.06+.38*pn(-cr(B))+.17*pn((z-4)/2));q(d+y*((k?.348:.484)+de),X*y*he-52e-5,m+y*(k*(.377+.206*de)+fe*mn(B)*he),Y)});let M=A.mesh(g+"paw",S,[d,p,m],r);M.position.sub(new N(l,h,f)),M.rotation.order="ZYX",M.rotation.y=-(e?.311:.384)*t;let _=new N(0,1,0);for(let k of[b,S,M]){let{normal:z,position:B,color:q}=k.geometry.attributes,Z=new N,X=new N,ne=new N,fe=new te,he=k===b?[o,a,c]:k===S?[l,h,f]:[d,p,m];for(let de=0;de<B.count;de++){Z.fromBufferAttribute(B,de),k===M&&Z.applyAxisAngle(_,M.rotation.y);let Y=Z.x+he[0],K=Z.y+he[1],pe=Z.z+he[2];X.fromBufferAttribute(z,de),fe.fromBufferAttribute(q,de);let Me=pn(1-gn(0,yo(K-h)-.11)/.28),le=pn(1-gn(0,yo(K-p-.054)-.068)/.195);if(Me>0&&(ne.set(Y-l,e?-.061:-(Y-l)*.32,pe-f).normalize(),X.lerp(ne,Me*.983).normalize(),fe.lerp(Ra,Me*.93)),le>0&&q.getY(de)<.4){let Pe=le*pn((.496-(Y-d))/.29);ne.set(Y-x,.065+gn(0,Y-x-.14)*.55,pe-m).normalize(),k===M&&ne.applyAxisAngle(_,-M.rotation.y),X.lerp(ne,Pe*.99).normalize(),fe.lerp(Ra,Pe*.934)}z.setXYZ(de,X.x,X.y,X.z),q.setXYZ(de,fe.r,fe.g,fe.b)}}let w=Rf(l-o,h-a),P=Rf(d-l,p-h),E=th(h-a,l-o),I=th(p-h,d-l);function F(k,z,B){let q=(B+(s?0:.5)+(e?0:.5))*xo,Z=mn(q),X=0,ne=0,fe=0,he=0;k==="walk"?(X=-.307*cr(q),ne=.241*gn(0,Z)**1.6,fe=-.23*gn(0,Z)**2*cr(q),he=.027*mn(q*2)):k==="flight"?(X=e?-.34:-.46,ne=(e?.55:.49)+.068*mn(q),fe=-.53+.092*Z):k==="strike"?(he=-.109*mn(hs*B)**2,e&&s&&(ne=.23*mn(hs*B)**4,X=.204*mn(hs*B)**4)):he=(e?.021:.009)*mn(z*xo/3);let de=d+X-o,Y=w+P-.006;b.position.y=us(a+he,p+ne+Math.sqrt(gn(.01,Y*Y-de*de)));let K=p+ne-b.position.y,pe=Rf(de,K),Me=th(K,de)-C_(gn(-1,us(1,(w**2+pe**2-P**2)/(2*w*pe)))),le=th(K-w*mn(Me),de-w*cr(Me));b.rotation.z=Me-E,S.rotation.z=le-I-b.rotation.z,M.rotation.z=fe-(le-I)}return F}function Ym(n,e){let t=new $t({vertexColors:!0,roughness:.61,side:ft}),i=I_(n,e,t),r=[-1,1].flatMap(o=>[Xm(n,!0,o,e,t),Xm(n,!1,o,e,t)]),s=new wt;return s.name="Neck joint",s.position.set(1.69,3.55-1.94,0),i.add(s),{anchor:s,pose(o,a,c){let l=mn(a*xo/3),h=o==="strike"?mn(hs*c)**2:0,f=o==="idle"?l:0;i.scale.set(1+.003*f,1+.01*f-.013*h,1+.016*f),i.position.y=1.94-.057*h+(o==="walk"?.027*mn(c*xo*2):0);for(let d of r)d(o,a,c)}}}var mn,cr,hs,us,gn,yo,qm,Rf,th,C_,xo,R_,pn,Ra,Lf,Pf,L_,Zm,P_,Qm=He(()=>{En();({sin:mn,cos:cr,PI:hs,min:us,max:gn,abs:yo,exp:qm,hypot:Rf,atan2:th,acos:C_}=Math),xo=hs*2,R_=n=>gn(0,us(1,n)),pn=n=>(n=R_(n),n*n*(3-2*n)),Ra=new te(14434352),Lf=new te(15882547),Pf=new te(11413296),L_=new te(16764551),Zm=new te(14583614),P_=new te(16770220)});function D_(n){let e=[],t=[],i=[],r=(y,g)=>{let u=e.length/3;return e.push(y.x-_o[0],y.y-_o[1],y.z-_o[2]),t.push(g.r,g.g,g.b),u};function s(y,g,u,v){i.push(y,g,u,y,u,v)}function o(y,g,u,v=!1){let b=new N(0,0,1),x=0;for(let S=0;S<y.length;S++){let A=(y[S+1]||y[S]).clone().sub(y[S-1]||y[S]).normalize(),T=new N().crossVectors(b,A).normalize();b.crossVectors(A,T).normalize();let R=g[S],M=e.length/3;for(let _=0;_<u;_++){let w=2*vo*_/u,P=T.clone().multiplyScalar(Nf(w)).addScaledVector(b,Bi(w)),E=y[S].clone().addScaledVector(P,R),I=Math.max(0,P.y*.78+P.z*.62),F=Ui.red.clone().lerp(Ui.rim,v?.04:Math.max(0,.33-P.y*.46));if(F.lerp(Ui.sun,Mi(I,2)*.49),v&&F.lerp(Ui.accent,.58*Mi(S/(y.length-1),1.25)),r(E,F),S){let k=(_+1)%u;s(x+_,x+k,M+k,M+_)}}if(!S||S===y.length-1){let _=r(y[S],Ui.red);for(let w=0;w<u;w++){let P=M+w,E=M+(w+1)%u;S?i.push(_,P,E):i.push(_,E,P)}}x=M}}function a(y,g,u,v,b){let x=n?11:20,S=b===2?n?4:7:n?9:15,A=[];for(let M of[1,-1]){let _=[];for(let w=0;w<=x;w++){let P=[],E=.052+.948*(w/x),I=y(E),F=g(E);for(let k=0;k<=S;k++){let z=k/S,B=4*z*(1-z),q=u*B*E*E*E,Z=I.clone().lerp(F,z);Z.y+=q,Z.z+=v*B*E*(1.36-E)+M*(.006+.016*B*Bi(vo*E));let X=b===0?1:b===1?.93:.56,ne=(1-Mi(1-z,6)*.78)*(1-Mi(z,7)*.56),fe=X*ne,he=Ui.rim.clone().lerp(Ui.rose,.23+.76*fe);if(he.lerp(Ui.glow,Math.min(1,fe*Mi(E,1.12)*1.4)),he.lerp(Ui.haze,Math.min(1,X*Mi(E,4))*.92),he.lerp(Ui.gold,X*Mi(E,19)*.9),he.multiplyScalar(1+.82*X*Mi(E,1.42)+.3*B*E),M<0&&he.multiplyScalar(.91),P.push(r(Z,he)),w&&k){let de=_[w-1];M===1?s(de[k-1],P[k-1],P[k],de[k]):s(de[k-1],de[k],P[k],P[k-1])}}_.push(P)}A.push(_)}let[T,R]=A;for(let M=0;M<S;M++)s(T[x][M+1],T[x][M],R[x][M],R[x][M+1]),s(T[0][M],T[0][M+1],R[0][M+1],R[0][M]);for(let M=0;M<x;M++)s(T[M+1][0],T[M][0],R[M][0],R[M+1][0]),s(T[M][S],T[M+1][S],R[M+1][S],R[M][S])}a(kf,Df,.403,.26,0),a(Df,Jm,.297,.228,1),a(Jm,Ff,.052,.144,2);let c=n?12:21,l=[],h=[];for(let y=c;y>=1;y--){let g=y/c,u=.88*g+.12;l.push(Ff(u)),h.push(.139+.066*u*u)}let f=new io(Ff(.12),Kn([.699,3.674,1.016]),Kn([.645,3.597,1.033]),kf(.118)),d=n?8:14;for(let y=0;y<=d;y++)l.push(f.getPoint(y/d)),h.push(.139-.009*y/d+.004*Bi(vo*y/d));for(let y=1;y<=c;y++){let g=.118+.882*y/c;l.push(kf(g)),h.push(.008+.137*Mi(1-g,.77))}o(l,h,n?9:16);let p=Array.from({length:c+1},(y,g)=>g/c);o(p.map(Df),p.map(y=>.01+.05*Mi(1-y,.8)),n?6:10,!0);let m=new pt;return m.setAttribute("position",new Xe(e,3)),m.setAttribute("color",new Xe(t,3)),m.setIndex(i),m.computeVertexNormals(),m}function jm(n,e=!1){let t=D_(e),i=new $t({vertexColors:!0,side:ft,roughness:.57}),r=[1,-1].map(o=>{let a=o>0?t:t.clone().scale(1,1,-1);if(o<0){let l=a.index.array;for(let h=0;h<l.length;h+=3){let f=l[h];l[h]=l[h+1],l[h+1]=f}}let c=new Qe(a,i);return c.name=o>0?"Right wing":"Left wing",c.position.set(_o[0],_o[1],o*_o[2]),n.add(c),c});function s(o,a,c){let l=2*vo*c,h=0,f=0,d=0;if(o==="flight")h=.82+.09*Nf(l),f=.155+.655*Bi(l-.3),d=-.17+.1*Nf(l+.38);else if(o==="strike"){let p=Mi(Bi(vo*c),2);h=.54*p,f=p*(.18+.34*Bi(l-2.4)),d=-.11*p}else if(o==="walk")h=.042+.026*Bi(2*l),f=.066*Bi(2*l-.3),d=.035*Bi(2*l);else{let p=Bi(a*2*vo/3);h=.028*p,f=.041*p,d=-.022*p}r.forEach((p,m)=>{let y=m?-1:1;p.rotation.set(y*f,y*h,d,"XYZ")})}return{pose:s}}var vo,Bi,Nf,Mi,Kn,Uf,_o,ih,kf,Df,Jm,k_,Ff,Ui,$m=He(()=>{En();({PI:vo,sin:Bi,cos:Nf,pow:Mi}=Math),Kn=n=>new N(...n),Uf=(n,e,t,i)=>{let r=new io(Kn(n),Kn(e),Kn(t),Kn(i));return s=>r.getPoint(s)},_o=[1.08,2.24,.68],ih=[.65,3.58,1.02],kf=Uf(ih,[-.13,3.62,1.19],[-1.55,2.9,1.44],[-1.71,1.925,1.32]),Df=Uf(ih,[.13,3.2,1.26],[-.38,2.39,1.39],[-.47,1.76,1.27]),Jm=Uf(ih,[.46,3.14,1.02],[.34,2.4,1.04],[.69,2,.92]),k_=new Gt([Kn(ih),Kn([.527,3.25,1.025]),Kn([.535,2.89,1]),Kn([.622,2.73,.96]),Kn([1.075,2.45,.795]),Kn([1.236,2.085,.476])],!1,"catmullrom",.4),Ff=n=>k_.getPoint(n),Ui={red:new te("#bd2e33"),sun:new te("#f45d36"),rim:new te("#851e2e"),rose:new te("#db482b"),accent:new te("#f57436"),glow:new te("#ffb23e"),haze:new te("#ffcc66"),gold:new te("#ffdf86")}});function Bf(n,e){let t=Pr(n.length-2,Math.floor(e)),i=e-t;return n[t].map((r,s)=>{let o=n[Oi(0,t-1)][s],a=n[t+1][s],c=n[Pr(n.length-1,t+2)][s];return r+i*.5*(a-o+i*(2*o-5*r+4*a-c+i*(3*(r-a)+c-o)))})}function Of(n,e,t,i,r){let s=new pt,o=[],a=[],c=[];for(let h=0;h<=e;h++)for(let f=0;f<t;f++){let[d,p]=r(h/e,f);if(o.push(d.x,d.y,d.z),a.push(p.r,p.g,p.b),h){let m=(h-1)*t+f,y=(h-1)*t+(f+1)%t;c.push(m,y,m+t,y,y+t,m+t)}}for(let h of[0,e*t]){let f=o.length/3,d=new N,p=new N;for(let m=0;m<t;m++){d.add(new N().fromArray(o,(h+m)*3)),p.add(new N().fromArray(a,(h+m)*3));let y=h+m,g=h+(m+1)%t;h?c.push(f,y,g):c.push(f,g,y)}o.push(...d.divideScalar(t).toArray()),a.push(...p.divideScalar(t).toArray())}s.setAttribute("position",new Xe(o,3)),s.setAttribute("color",new Xe(a,3)),s.setIndex(c),s.computeVertexNormals();let l=new Qe(s,i);return l.name=n,l}function e0(n,e=!1){let t=new $t({vertexColors:!0,roughness:.63,side:ft}),i=new un({vertexColors:!0,side:ft,toneMapped:!1}),r=new Ft;r.name="Tail swivel",r.position.set(-1.21,1.68,0),n.add(r);let s=e?16:26,o=e?5:8,a=new Gt(zf.map(x=>new N(x[0],x[1],x[2])),!1,"catmullrom",.5),c=Of("Tapered tail",e?24:44,s,t,(x,S)=>{let A=a.getTangent(x),T=a.getPoint(x).sub(r.position),R=new N(-A.y*Si((x-.228)/.133),A.x,0).normalize(),M=A.clone().cross(R).normalize(),[,,,_,w,P]=Bf(zf,x*(zf.length-1)),E=Oi(.04,P),I=e?.063:.029,F=S<=o,k=F?-E+2*E*S/o:E+I+(2*Lr-2*(E+I))*(S-o-1)/(s-o-2);T.addScaledVector(R,Pa(k)*_).addScaledVector(M,Cn(k)*w);let z=F?ei(16764551).lerp(ei(15898450),Si(x*.9)):ei(14434352).lerp(ei(11543345),Si((x-.38)*2.8));return F||(z.lerp(ei(16535594),Si((x-.775)*5)),z.multiplyScalar(1-.16*Oi(0,-Pa(k))*Si(1-x*2))),F&&x>.72&&z.lerp(ei(12396072),Si((x-.72)*8)),[T,z]});r.add(c);let l=new Ft;l.name="Wick",l.position.set(-2.488,2.806,.272).sub(r.position),r.add(l);let h=new Ft;h.name="Living ember",l.add(h);let f=new wt;f.name="Ember centre",f.position.y=.897,h.add(f);let d=e?15:26,p=e?[0,3,4,6,7,8,9,10,11,12,15]:[0,5,6,9,10,13,16,17,20,21,26],m=[16744996,16734992,16753438,16765507,16774787,16777130,16772708,16763191,16758309,16747284,16735254].map(ei),y=Of("Flame",e?25:45,d*2,i,(x,S)=>{let[A,T,R,M,_,w,P,E,I]=Bf(Km,x*(Km.length-1)),F=Oi(.3,R-T),k=le=>F_(1-2*Si((le-T)/F)),z=S<=d?1:-1,B=S<=d?S:2*d-S,q=Oi(.18,Pr(Lr-.7,k(M))),Z=Pr(Lr-.18,Oi(q+.48,k(_))),X=Pr(Z-.21,Oi(q+.104,k(w))),ne=Oi(X+.11,Pr(Z-.1,k(P))),fe=[0,q-.045,q,X-.04,X,(X+ne)/2,ne,ne+.04,Z,Z+.04,Lr],he=p.findIndex((le,Pe)=>Pe>0&&le>=B),de=(B-p[he-1])/(p[he]-p[he-1]),Y=fe[he-1]+de*(fe[he]-fe[he-1]),K=m[he-1].clone().lerp(m[he],de),pe=Si(1-Pr(Y,Lr-Y)/.44)**2;return K.lerp(ei(16761143),pe*Si((161-A)/50)*.66),K.lerp(ei(16271380),Si((A-114)/50)),K.lerp(ei(16756780),.41*Si((A-133)/30)*pe),[new N((T+F*(1-Pa(Y))*.5)/100,A/100,(I+z*Cn(Y)*Oi(.2,E))/100),K]});h.add(y);function g(x,S,A,T){let R=new Ft;R.position.set(A,T,0),h.add(R);let M=e?9:14,_=new Gt(S.map(P=>new N(P[0],P[1],P[2])),!1,"catmullrom",.5),w=Of(x,e?10:16,M,i,(P,E)=>{let I=_.getTangent(P),F=_.getPoint(P).multiplyScalar(.01).sub(R.position),k=new N(-I.y,I.x,0).normalize(),z=I.clone().cross(k).normalize(),B=2*Lr*E/M,q=Bf(S,P*(S.length-1))[3]/100;F.addScaledVector(k,Pa(B)*q).addScaledVector(z,Cn(B)*q*.84);let Z=ei(16738580).lerp(ei(16748819),.5-.45*Pa(B));return[F,Z]});return R.add(w),R}let u=g("Split flame",[[-11,84,-7,20],[-10,105,-8,17],[-19,116,-9,10],[-33,119,-10,6],[-42,114,-10,3],[-45,106,-10,.2]],-.05,.88),v=g("Ember curl",[[17,32,2,16],[37,28,4,13],[48,35,5,7],[52,40,5,3],[50,48,4,.2]],.2,.32);function b(x,S,A){let T=A*2*Lr,R=x==="walk",M=x==="flight",w=x==="strike"?Cn(A*Lr)**2:0,P=(R?.195:M?.118:.102)*Cn(T);r.rotation.set(.056*Cn(T),P,-.05*Cn(T)+(M?.112:0)+.094*w),l.rotation.set(-.074*Cn(T),.598+.147*Cn(T*2),-.081*Cn(T*2)+.06*w);let E=.058*Cn(T*3)+.021*Cn(T*5);h.scale.set(1-E*.65+w*.12,1+E+w*.14,1+E*.4),u.rotation.z=.126*Cn(T*3),v.rotation.z=.111*Cn(T*2)}return b("idle",0,0),{pose:b,fire:f}}var Cn,Pa,Lr,Oi,Pr,F_,Si,ei,zf,Km,t0=He(()=>{En();({sin:Cn,cos:Pa,PI:Lr,max:Oi,min:Pr,acos:F_}=Math),Si=n=>Pr(1,Oi(0,n)),ei=n=>new te(n);zf=[[-.68,1.84,0,.69,.78,1.27],[-.99,1.8,0,.74,.838,1.25],[-1.25,1.698,0,.682,.754,1.205],[-1.73,1.4,0,.465,.566,1.152],[-2.13,1.304,.062,.397,.448,1.108],[-2.49,1.369,.152,.394,.413,1.02],[-2.79,1.592,.193,.354,.359,.962],[-2.973,1.938,.209,.302,.312,.86],[-3.029,2.253,.216,.231,.251,.648],[-2.99,2.459,.23,.184,.199,.455],[-2.886,2.635,.26,.145,.156,.268],[-2.689,2.819,.303,.115,.121,.102],[-2.467,2.953,.392,.072,.078,.042],[-2.347,3.135,.489,.005,.005,.042]],Km=[[2,-12,-11,-11.9,-11.3,-11.7,-11.4,.5,-3],[10,-12,15,-3,11,0,5,10,-2],[19,-14,36,-6,24,3,14,18,-3],[31,-20,49,1,29,8,22,26,-1],[44,-45,45,-13,25,-1,23,32,-4],[59,-53,42,-29,17,-8,16,39,-8],[69,-54,62,-33,26,-13,17,43,-9],[83,-50,81,-32,59,-12,30,47,-9],[99,-37,93,-26,72,-3,60,47,-5],[111,-21,95,-16,73,24,62,43,1],[120,12,93,17,69,37,55,39,6],[128,26,90,29,62,44,53,35,9],[141,21,83,29,51,43,46,30,11],[153,5,71,15,35,29,31,25,12],[164,-2,53,5,18,11,13,20,13],[175,-1,26,3,8,5,6,12,12],[187,7,15,9,12,10,11,5,9],[197,20,21,20.2,20.7,20.4,20.5,.5,6]]});function a0(n,e){let t=0;for(;t<n.length-2&&e>n[t+1][0];)t++;let i=n[Hi(0,t-1)],r=n[t],s=n[t+1],o=n[o0(n.length-1,t+2)],a=s[0]-r[0],c=Vi((e-r[0])/a),l=1-c;return r.map((h,f)=>h*l*l*(1+2*c)+s[f]*c*c*(3-2*c)+a*c*l*(l*(s[f]-i[f])/(s[0]-i[0])-c*(o[f]-h)/(o[0]-r[0])))}function bo(n,e,t,i=!1,r=!1){let s=[],o=[],a=[],c=Ia(t);function l(d,p,m,y=1,g=!1){let u=s.length/3,v=g?d:d+1;for(let b=0;b<=p;b++)for(let x=0;x<v;x++){let[S,A]=m(x/d,b/p);if(s.push(...S.sub(c).toArray()),o.push(...A.toArray()),b<p&&x<d){let T=u+b*v+x,R=u+b*v+(x+1)%v;y>0?a.push(T,R,T+v,R,R+v,T+v):a.push(T,T+v,R,R,T+v,R+v)}}}function h(d,p,m,y=14,g=16,u=1,v=!1){let b=new Gt(d.map(([_,w,P])=>new N(_,w,P*u)),!1,"catmullrom",.45),x=new Gt(d.map(([,,,_,w])=>new N(_,w??_,0)),!1,"catmullrom",.45),S=new N(0,0,1),A=new N,T,R,M;l(y,g,(_,w)=>{_||(T=b.getTangent(w),R=b.getPoint(w),M=x.getPoint(w),A.crossVectors(S,T).normalize(),S.crossVectors(T,A).normalize());let P=v?1-.018*fs(Hi(0,zi((w+.03)*yn*9)),12):1,E=R.clone().addScaledVector(A,Hi(5e-4,M.x)*zi(_*yn*2)*P).addScaledVector(S,Hi(5e-4,M.y)*Rn(_*yn*2)*P),I=wi(p).lerp(wi(m),w).multiplyScalar(P<.99?.88:1);return[E,I]},1,!0)}function f(){let d=new pt;d.setAttribute("position",new Xe(s,3)),d.setAttribute("color",new Xe(o,3)),d.setIndex(a),d.computeVertexNormals();let p=i?new un({vertexColors:!0,side:ft}):new $t({vertexColors:!0,side:ft,roughness:r?.26:.64}),m=new Qe(d,p);return m.name=e,n.add(m),m}return{sweep:h,sheet:l,finish:f}}function r0(n,e){let[,t,i,r]=a0(l0,n),s=Vi(2*(e-i)/(t-i)-1,-1,1);return r*fs(Hi(0,1-fs(s0(s),2.4)),1/2.4)}function c0(n,e=!1){let t=new Ft;t.name="Head",n.add(t);let i=[1.69,3.55,0],r=[1.91,3.685,0],s=bo(t,"Crown and muzzle",i),o=new Ft;o.name="Jaw",t.add(o),o.position.copy(Ia(r).sub(Ia(i)));let a=bo(o,"Chin",r),c=bo(t,"Mouth and teeth",i),l=bo(t,"Crests and horns",i),h=u=>e?Math.ceil(u*.61):u;function f(u,v,b,x,S){u.sheet(h(36),h(52),(A,T)=>{let R=Ir(v[0][0],v.at(-1)[0],(1-zi(T*yn))*.5),[,M,_,w]=a0(v,R),P=2*yn*A,E=Ir(_,M,.5+i0(Rn(P),2/2.4)*.5),I=w*i0(zi(P),2/2.4),F=wi(b).lerp(wi(x),.5+.5*Rn(P));if(S){let k=Math.exp(-(((R-2.48)*4.5)**2+((E-4.066)*5.6)**2));F.multiplyScalar(1-.44*k)}return[new N(R,E,I),F]},-1,!0)}f(s,l0,"c73323","ef4a2b",!0),f(a,N_,"ffcf8c","ffe2a8",!1),f(c,[[1.92,3.75,3.73,.32],[2.15,3.785,3.625,.585],[2.44,3.711,3.49,.482],[2.76,3.641,3.385,.353],[2.945,3.61,3.322,.255],[3.067,3.566,3.39,.104],[3.095,3.489,3.489,1e-5]],"8c3027","300f1c",!1);for(let u of n0){let v=(b,x,S,A,T=12,R=14,M=!1)=>b.sweep(x,S,A,h(T),h(R),u,M);v(l,[[1.898,4.27,.36,.264],[1.76,4.42,.51,.248],[1.55,4.51,.648,.195],[1.28,4.575,.793,.142],[1.068,4.759,.875,.096],[.977,4.967,.862,.024],[.976,4.995,.857,0]],"e5944b","fff2b9",19,42,!0),v(l,[[1.948,4.243,.343,.167],[1.69,4.203,.485,.252,.203],[1.384,4.231,.634,.166,.148],[1.031,4.109,.819,.02,.019],[1,4.101,.83,0]],"b8202b","f24a27"),v(l,[[2.062,4.077,.483,.171],[1.829,4.047,.61,.199,.15],[1.56,4.112,.731,.137,.1],[1.388,4.2,.844,0]],"bf2424","ff6732"),v(l,[[1.9,3.964,.399,.197],[1.66,3.907,.518,.203,.17],[1.41,3.766,.617,.133,.102],[1.267,3.544,.739,0]],"ae1724","e54425"),v(l,[[1.737,3.904,.363,.193],[1.556,3.703,.459,.172,.153],[1.506,3.477,.513,.081,.11],[1.54,3.3,.548,0]],"9e1c26","e94422"),v(l,[[2.18,4.301,.08,.084],[1.901,4.516,.171,.172,.164],[1.639,4.716,.247,.092,.095],[1.36,4.789,.285,0]],"b62224","a7202d"),v(l,[[2.695,4.042,.376,.006],[2.616,4.149,.465,.086,.082],[2.454,4.29,.568,.101,.117],[2.202,4.401,.623,.092,.073],[2.002,4.383,.662,.012]],"f47219","ffb135",16,20),v(l,[[2.51,4.267,.548,.047],[2.32,4.412,.551,.082],[2.064,4.544,.569,.001]],"f67218","fc9320"),v(c,[[2.647,3.666,.412,.046],[2.65,3.585,.423,.048],[2.68,3.486,.423,.002]],"ffdb8c","fff7cd",10,7),s.sheet(h(22),h(5),(b,x)=>{let S=3.041+.062*x*zi(2*b*yn),A=3.746-.048*x*zi(2*b*yn)+.032*x*Rn(2*b*yn);return[new N(S,A,u*(r0(S,A)+.008)),wi("481621").lerp(wi("9d3022"),x*x)]},u,!0)}l.sweep([[2.44,4.283,0,.02],[2.31,4.421,0,.152,.21],[2.08,4.603,0,.149,.177],[1.929,4.739,0,.092],[1.756,4.854,0,0]],"ca3026","b8232c",h(14),h(14)),s.finish(),a.finish(),l.finish(),c.finish();let p=bo(o,"Tongue",r);f(p,[[1.855,3.71,3.69,.01],[2.22,3.788,3.51,.518],[2.53,3.624,3.459,.487],[2.737,3.538,3.386,.39],[2.98,3.422,3.35,.251],[3.033,3.372,3.368,.001]],"631d1b","b7332d",!1),p.finish();let m=[];for(let u of n0){let T=function(R,M,_,w,P,E,I){x.sheet(h(P>=5?13:25),h(P>=5?4:10),(F,k)=>{let z=(F-.5)*yn,B=R+_*Rn(z),[q,Z]=S(B),X=Ir(q,Z,.056),ne=Ir(q,Z,.856),fe=w*Hi(.001,zi(z)),he=Ir(Vi(M-fe,X,ne),Vi(M+fe,X,ne),k);return[A(B,he,P),wi(E).lerp(wi(I),Vi(.5+.5*(he-M)/w))]},u)},v=new Ft;v.name=u>0?"Left eyelid":"Right eyelid";let b=[2.45,4.08,.58*u];v.position.copy(Ia(b).sub(Ia(i))),t.add(v),m.push(v);let x=bo(v,"Amber iris "+u,b,!0),S=R=>{let M=Vi((R-2.156)/.541),_=fs(Hi(1e-5,Rn(yn*M)),.658),w=4.213-.218*M;return[w-.218*_,w+.132*_]},A=(R,M,_)=>{let[w,P]=S(R),E=Vi((M-w)/(P-w)),I=.046*fs(Hi(0,Rn(yn*(R-2.156)/.541)),.64)*Rn(yn*E);return new N(R,M,u*(r0(R,M)+.009+I+_*.0046))};for(let R of[0,1])x.sheet(h(30),h(8),(M,_)=>{let w=2.156+.541*Ir(.078*R,1-.041*R,M),[P,E]=S(w),I=Ir(P,E,Ir(.044*R,1-.134*R,_));return[A(w,I,R),R?wi("fff8cd").lerp(wi("efb878"),_**3):wi("3e1014")]},u);T(2.494,4.039,.16,.196,2,"7c2c0a","4d1607"),T(2.494,4.039,.144,.177,3,"ffc434","a33a07"),T(2.505,4.065,.087,.129,4,"461304","210d0a"),T(2.483,4.109,.024,.029,5,"fffbe3","ffffff"),T(2.557,3.976,.012,.013,5,"ffdd76","ffea98"),x.finish()}t.traverse(u=>{if(!(u instanceof Qe))return;let v=u.geometry.attributes.position;for(let b=0;b<v.count;b++){let x=v.getX(b),S=x+(u.parent===o?r[0]:u.parent===t?i[0]:2.45);v.setX(b,x-.145*Vi((S-2.699)/.51))}u.geometry.computeVertexNormals()});let y=new wt;y.name="Breath socket",y.position.set(3.022-i[0],3.403-i[1],0),t.add(y);function g(u,v,b){let x=yn*2*b,S=Rn(x),A=u==="flight",T=u==="walk",R=u==="strike",M=R?Rn(yn*Vi(b/.46))**2:0,_=R?Rn(yn*Vi((b-.24)/.73))**2:0;t.rotation.set(0,-.206+.175*_+(T?.041*Rn(x):A?.017*Rn(x):.028*S),.027*S+(T?.051*Rn(2*x):0)+(A?.069*zi(x):0)+.18*M-.07*_,"YXZ"),o.rotation.z=-.006*(1-zi(x))-.278*_-.023*M,y.position.y=3.403-i[1]-.095*_;let w=u==="idle"?fs(Hi(0,zi(x-4.72)),130):0;for(let P of m)P.scale.y=1-.99*w}return{pose:g,mouth:y}}var zi,Rn,yn,s0,Hi,o0,fs,nT,wi,Vi,Ir,Ia,n0,l0,N_,i0,h0=He(()=>{En();({cos:zi,sin:Rn,PI:yn,abs:s0,max:Hi,min:o0,pow:fs,sqrt:nT}=Math),wi=n=>new te("#"+n),Vi=(n,e=0,t=1)=>o0(t,Hi(e,n)),Ir=(n,e,t)=>n+(e-n)*t,Ia=n=>new N(...n),n0=[1,-1];l0=[[1.17,4.016,4.009,.003],[1.27,4.3,3.75,.3],[1.53,4.52,3.49,.562],[1.81,4.64,3.47,.68],[2.06,4.67,3.57,.729],[2.29,4.6,3.624,.706],[2.49,4.46,3.548,.638],[2.66,4.2,3.493,.54],[2.765,3.978,3.47,.481],[2.92,3.935,3.445,.457],[3.085,3.864,3.441,.363],[3.168,3.78,3.493,.237],[3.205,3.635,3.635,1e-5]],N_=[[1.55,3.667,3.648,.01],[1.73,3.91,3.45,.543],[1.96,3.88,3.364,.694],[2.16,3.836,3.336,.712],[2.4,3.674,3.281,.643],[2.74,3.504,3.208,.495],[2.96,3.416,3.206,.354],[3.06,3.401,3.233,.227],[3.113,3.328,3.328,1e-5]],i0=(n,e)=>Math.sign(n)*fs(s0(n),e)});function u0(n=!1){let e=new Ft;e.name="Embertail";let t=Ym(e,n),i=jm(e,n),r=e0(e,n),s=new Ft;s.name="Neck",e.add(s);let o=c0(s,n);function a(c,l,h){t.pose(c,l,h),t.anchor.parent.updateMatrix(),s.position.copy(t.anchor.position).applyMatrix4(t.anchor.parent.matrix),s.rotation.set(0,0,0),o.pose(c,l,h),i.pose(c,l,h),r.pose(c,l,h)}return a("idle",0,0),{root:e,pose:a,mouth:o.mouth,fire:r.fire}}var f0=He(()=>{En();Qm();$m();t0();h0()});function De(n,e,t,i,r,s){let[o,a,c,l,h,f,d,p,m]=s.split(" ").map(y=>"#"+y);Vf[n]=Object.freeze({element:e,secondary:r===e?void 0:r,tip:i,wing:t,mark:r,main:o,shadow:a,light:c,belly:l,horn:h,accent:f,glow:d,ink:p,membrane:m})}function p0(n){if(!Object.hasOwn(d0,n))throw new RangeError("Unknown species");return d0[n]}var Vf,d0,m0=He(()=>{Oo();Vf={};De("ember","fire","fire","fire","fire","dc4030 9d2330 fb6d39 ffd291 ffe3a5 ff9224 fff17b 8a1d2e ffa43b");De("nightveil","dark","dark","dark","dark","383c50 181c31 535a6c 799abe b4eaff 4fc5fa 94faff 101228 33446d");De("voltclaw","volt","volt","volt","volt","ffbf19 dd740e ffee50 fff0a2 383451 ffef3d fffdbb 19152e ffe33f");De("ashdrift","smoke","smoke","smoke","smoke","897f94 4d435d bcb0c5 ebdccd d2c2c4 f2c3ab fff4df 3e334b b7a2bb");De("cinderwing","fire","smoke","smoke","smoke","c85130 832833 ff8d3e ffc085 473549 ff9732 ffda87 46293a 92616d");De("duskfire","fire","dark","fire","dark","722039 2e1830 c9393b e58e68 efb493 ff6232 ffd074 231731 481d3a");De("wraith","smoke","smoke","dark","dark","574780 30254f 8e79ae c4c5ea e5d7ff b58df8 78fcf1 261e4a 635999");De("sunburst","fire","fire","volt","volt","ef6824 b33318 ff9e20 ffe9a3 743d30 ffc821 fff894 853025 ffac26");De("tempest","smoke","volt","smoke","volt","4b638e 29305b 8ea7bc efdfbc fcf0a7 ffd144 fff8ac 272543 929bc7");De("nightbolt","dark","dark","volt","volt","33234f 211339 6747a0 9381cc e8e3ff bb77ff ffec8c 160e2f 58309e");De("brook","smoke","water","water","smoke","27bccc 126487 62faf0 fdebc4 fff2c9 25f3e3 9bfffc 14508a 54efed");De("fern","fire","leaf","leaf","smoke","88ac30 416220 bde748 ffde91 b18550 eadc4b f7ff9c 395c21 aed32e");De("brine","volt","water","volt","volt","3988ad 1e497d 72e5ef f1dca0 404273 fbd16b fff0ab 152b5d 44bfc6");De("briar","dark","leaf","stone","dark","326853 162a36 4b9979 acbfa0 e8b684 e18083 ffade8 2d1b41 6b2673");De("umbra","dark","dark","dark","volt","251447 130c2c 572d76 8c638f c6a0ff fc56ba ffe5ab 140c33 9b307a");De("kite","volt","volt","volt","volt","7543c1 43218a ad6dee f9da9d ffee9f eaff7f fff8bf 3a1d6f b588e4");De("cinder","fire","stone","stone","fire","b95f39 622a28 df8851 f2b166 f5b95a edb051 ffef99 492332 b07034");De("opal","smoke","water","ice","dark","637ed2 2c448c 78bcfb c3f1f8 fbe8ff c89ae7 fffbf9 2d3983 d5bbf4");De("thicket","fire","leaf","stone","smoke","4d8444 234837 79bb51 e4e7a8 b7794e edbd58 f7eb94 533429 91b738");De("aurora","volt","water","ice","smoke","654ac9 302178 9e8dfe dfcaff 95efff 62ffad e7ff8c 37267a e965d7");De("star","fire","fire","fire","fire","e66331 aa3024 fda330 ffeaae fff5bb e8bd43 fffebb c74223 fcda50");De("sunroot","fire","leaf","petal","fire","78a22e 525722 b3d33f f8df99 d0882f ff8334 fff86a 782a19 ffad25");De("skytide","smoke","water","smoke","volt","5482c8 284a9d 86bbff ddeaff f3eeff ffc148 ffed91 3d346e 9bdcfb");De("jade","smoke","leaf","water","smoke","119675 0f455d 3ae4a9 e0ffbf 9af5d4 85ffb5 f6ffcb 124d51 8df590");De("puff","smoke","smoke","water","smoke","60c7ca 247389 8fe8ec fcf6d4 8c94ea f5afd7 fdeeff 3c6ea5 b7eefa");De("sprig","fire","leaf","water","dark","5fbb8d 236847 8ae655 e8f0ae c7ee86 48d7cd d3fef9 23654a 8aee95");De("flint","fire","stone","stone","dark","634647 3c252b 87605a e49d60 e3c490 ff6426 ffd657 281a27 cf4422");De("ribbon","volt","smoke","fire","volt","d04d93 782356 f784be fde6a1 fdf183 fedd37 fffba5 702879 f87072");De("coral","smoke","petal","water","fire","317cc3 253470 5bbee9 f8d6c0 ffaf90 ff836d ffe4bc 3b4173 f37d92");De("acorn","fire","stone","leaf","smoke","985a31 553123 c28941 f3d684 f3c65d 99c54c eeff83 52271e b57631");De("candle","fire","petal","fire","smoke","ef9233 ab431d f9c755 fff6be fff5ce ffda44 fff88c 6c3618 d45f23");De("squall","volt","stone","volt","volt","4e5aa2 182a4c 839be1 e8c788 e9bd69 ffdf44 fdf4a8 2c2148 b78346");De("glacier","smoke","ice","ice","dark","6babd0 355692 b6f5ff deffff f0edff 40d7ef fcffff 395b9e 99efff");De("orchid","smoke","petal","petal","smoke","33a78f 1c5766 69edb1 f8fbc1 fcc0f4 f383cb ffdfd6 76377e f389bd");De("comet","fire","stone","fire","volt","c6344c 7e1731 fd6d41 fcc584 f5d378 f58423 fff17b 501931 ea5738");De("eclipse","dark","volt","dark","dark","40408b 251849 6d59bd c0acf4 efc559 fbd160 fcfabc 1a1446 9470de");De("dew","smoke","leaf","water","smoke","66d7b5 247680 a7f6c7 fff0c5 a7e87a 26e6ff dcffff 164864 76dca4");De("soot","fire","fire","smoke","smoke","614656 301e34 99654e f0b382 ffaf56 ff7130 ffdb62 20132c c95d35");De("thimble","fire","leaf","stone","dark","b37345 6d2f32 ebaa55 ffe49a c9e092 aed858 ffe586 502332 8aae35");De("glass","dark","ice","ice","dark","234c68 122234 478aa4 ddf1fb 8afcfb 5cdaff f8ffff 12243b 47cacf");De("nettle","volt","volt","leaf","volt","6db426 187160 c3e338 f6f7a4 195443 f3ff4f fffec5 10382c 87cf23");De("moth","fire","petal","petal","fire","ef812a b7391b ffcf53 fff2cf ffe1a1 fff064 fffff0 6a2831 ffbe22");De("bell","smoke","water","petal","dark","829df2 424d95 b2edff effcff f6deff df9adc fff7f0 302858 a4b6f4");De("hook","volt","dark","stone","fire","ac2248 5d163d f35533 fbd7a7 ffd485 f69432 fff756 491b37 f4614a");De("fox","dark","smoke","petal","dark","ca482f 501838 ff8340 ffdcaf fff6d6 54e6ea bdffff 38152c 682556");De("amber","fire","stone","stone","volt","db850e 8e3016 ffc448 fff3b2 55342b 6cf29d fff876 54231e fdaa28");De("lace","dark","petal","leaf","dark","614f9c 272049 a481de ebdfff efc3fc ff9cce fffbff 23194a bd96f2");De("rime","smoke","ice","stone","volt","3d65b2 182e5a 69affc d0effa c4f8ff 45f1df edfffc 112846 769fd7");De("dawn","fire","petal","petal","smoke","ea6480 982148 ffa591 fff1b7 ffd584 ffbc27 fffbb8 702541 f99f51");De("solstice","dark","ice","ice","volt","103d67 0d163a 18679b f4edd8 d7ffff ffb326 fffca9 0d1332 26abdb");d0=Object.freeze(Object.fromEntries(vt.map(n=>{if(!Vf[n])throw new Error("Missing visual recipe for "+n);let{tier:e,name:t,role:i}=Ot[n];return[n,Object.freeze({...Vf[n],id:n,name:t,tier:e,role:i})]})))});function B_(n,e,t){let i=n.geometry;for(let r=0;r<t;r++){let m=function(y,g){let u=Ti(y,g)*s.count+hr(y,g);if(p.has(u))return p.get(u);let v=c.length/3,b=new N;for(let x=0;x<3;x++)c.push((c[y*3+x]+c[g*3+x])*.5),b.setComponent(x,(l[y*3+x]+l[g*3+x])*.5),h.push((h[y*3+x]+h[g*3+x])*.5);return l.push(...b.normalize().toArray()),p.set(u,v),v},{position:s,normal:o,color:a}=i.attributes,c=Array.from(s.array),l=Array.from(o.array),h=Array.from(a.array),f=i.index.array,d=[],p=new Map;for(let y=0;y<f.length;y+=3){let g=f[y],u=f[y+1],v=f[y+2];if([g,u,v].some(b=>e*c[3*b+2]>.21&&xn(c[3*b]+.186)<.52&&xn(c[3*b+1]+.198)<.44)){let b=m(g,u),x=m(u,v),S=m(v,g);d.push(g,b,S,b,u,x,S,x,v,b,x,S)}else d.push(g,u,v)}i.setIndex(d);for(let[y,g]of[["position",c],["normal",l],["color",h]])i.setAttribute(y,new Xe(g,3))}}function rh(n,e,t){let i=n.geometry,r=i.attributes,s=i.index.array,o=[],a=[],c=[],l=[],h=[],f=({p:m,n:y,c:g},u)=>(o.push(...m.toArray()),a.push(...y.toArray()),c.push(...(u?t:g).toArray()),c.length/3-1);for(let m=0;m<r.position.count;m++){let y=new N().fromBufferAttribute(r.position,m),g={p:y,n:new N().fromBufferAttribute(r.normal,m),c:new te().fromBufferAttribute(r.color,m),d:e(m,y)};h.push(g),f(g,g.d>=0)}let d=new Map;function p(m,y){let g=Ti(m,y)*h.length+hr(m,y);if(!d.has(g)){let u=h[m],v=h[y],b=u.d/(u.d-v.d),x={p:u.p.clone().lerp(v.p,b),n:u.n.clone().lerp(v.n,b).normalize(),c:u.c.clone().lerp(v.c,b),d:0};d.set(g,[f(x,!1),f(x,!0)])}return d.get(g)}for(let m=0;m<s.length;m+=3){let y=[[],[]];for(let g=0;g<3;g++){let u=s[m+g],v=s[m+(g+1)%3],b=+(h[u].d>=0);if(y[b].push(u),b!==+(h[v].d>=0)){let x=p(u,v);y[0].push(x[0]),y[1].push(x[1])}}for(let g of y)for(let u=2;u<g.length;u++)l.push(g[0],g[u-1],g[u])}i.setAttribute("position",new Xe(o,3)),i.setAttribute("normal",new Xe(a,3)),i.setAttribute("color",new Xe(c,3)),i.setIndex(l)}function y0(n,e,t){let{root:i}=n,r=sn(e.main),s=sn(e.shadow),o=sn(e.light),a=sn(e.belly),c=sn(e.horn),l=sn(e.accent),h=sn(e.glow),f=sn(e.ink),d=e.id==="voltclaw",p=e.secondary==="volt"||d,m=e.element==="dark",y=e.element==="smoke",g=new te,u=S=>S<.72?s.clone().lerp(r,kr((S-.36)/.36)):r.clone().lerp(o,kr((S-.72)/.29)),v=d?f:e.id==="duskfire"?sn("#ff7345"):m?sn("#60d2ff"):p?l:s;if(e.id!=="ember"&&i.traverse(S=>{if(!(S instanceof Qe))return;let A=S.name,T=S.geometry,R=T.attributes.color;if(/wing|flame|mouth|tongue|wisp|ember curl/i.test(A))return;let M=A==="Crests and horns",_=A.startsWith("Amber iris"),w=A.endsWith("paw"),P=A==="Tapered tail";for(let E=0;E<R.count;E++){g.fromBufferAttribute(R,E);let{r:I,g:F,b:k}=g,z;if(_){if(I>.96&&k>.43)continue;I>.75&&F>.35&&k>.13?z=sn("#eaf7ff"):F<.04&&I<.2?z=sn("#0d1025"):I<.27?z=f:z=(d?sn("#eb6107"):l).clone().lerp(d?sn("#ffe781"):h,kr(F*1.5))}else if(A==="Chin")z=a.clone().lerp(sn("#fff3e1"),.14);else if(M&&k>.057)z=c.clone().lerp(d?f:s,.65*kr(1.16-F*1.35));else if(M&&F>.145)z=(d?f:l).clone().lerp(d?s:h,kr(F*1.8-.25)*.37);else if(A==="Crown and muzzle"&&I<.32)z=f;else if(w&&F>.21)z=(d?f:c).clone().multiplyScalar(.72+.36*F);else if(!M&&(F>.205||P&&E%(t?16:26)<=(t?5:8)))z=a.clone().multiplyScalar(.52+.76*Ti(1,F/.68)),P&&F<.24&&z.lerp(s,kr(1-F*3.2));else if(z=u(I),M&&z.lerp(f,.11),P&&z.lerp(s,.42*kr((E/R.count-.52)*2.6)),A.endsWith("shank")||w){let B=w?1:kr(.6-T.attributes.position.getY(E)*1.3);d?z.lerp(f,B*B):(m||y)&&z.lerp(s,.56*B)}R.setXYZ(E,z.r,z.g,z.b)}if(P){let E=t?16:26,I=t?5:8,F=t?24:44;rh(S,(k,z)=>{let B=Math.floor(k/E)/F,q=k%E,Z=xn(2*(q-I-1)/(E-I-2)-1);if(q<=I||B>.825||B<.218)return-.06;let X=B-.081*Z*Z;return p?hr(...[.262,.421,.581,.731].map((ne,fe)=>.059-.008*fe-.031*Z-xn(X-ne))):m||e.id==="duskfire"?hr(...[.383,.558].map(ne=>.024-.023*Z-xn(X-ne))):.055-.033*Z-xn(B-.625+.069*g0(Z*U_*1.6))},v)}A==="Breast and neck"&&(p||m||e.id==="duskfire")&&rh(S,(E,I)=>{let F=I.x,k=I.y+1.94,z=xn(I.z),B=hr(...[-.98,-.42,.12,.64].map(X=>.17-xn(F-X-.31*z)-.13*z));if(k<1.5)return-.2;let q=Ti(B,k-1.88,1.06-F),Z=Ti(1.73-F,.147-xn(k-3.29+.42*(F-1.1)),.162-.2*(F-1.1));return hr(q,Z)},v)}),e.tier>=1){let S=i.getObjectByName("Tapered tail");rh(S,(A,T)=>Ti(-T.x-1.04,.117-xn(T.y-.303+.32*(T.x+1.75))),h)}if(e.id==="ember"&&e.tier===0&&e.mark==="fire")return;let b={fire:"#ffae46",dark:"#67ddff",volt:"#ffe13b",smoke:"#ded3ed"}[e.mark],x=(d||e.id==="sunburst")&&e.mark==="volt"?f:sn(b).lerp(e.tier>=2?h:r,e.tier>=2?.18:.14);i.traverse(S=>{if(!(S instanceof Qe)||!S.name.includes("Hind")||!S.name.endsWith("upper"))return;let A=S.name.includes(" R ")?1:-1;B_(S,A,2),rh(S,(T,R)=>{let M=R.x+.186,_=R.y+.198,w=M-.46*_,P=R.z*A-.198,E=(F,k,z)=>Ti(k-xn(w-F)-.21*xn(_),z-xn(_)),I=E(0,.144,.34);return e.mark==="fire"&&(I=hr(E(-.04,.136,.32),E(.21,.081,.19))),e.mark==="dark"&&(I=Ti(.297-Math.hypot(M,_),Math.hypot(M-.136,_-.115)-.236)),e.mark==="smoke"&&(I=Ti(.315-xn(M),.119-xn(_+.105*g0(9*M)))),e.mark==="volt"&&(I=hr(E(-.165,.122,.36),E(.19,.104,.28))),Ti(I,P)},x)})}var Ti,hr,g0,xn,U_,kr,sn,x0=He(()=>{En();({min:Ti,max:hr,sin:g0,abs:xn,PI:U_}=Math),kr=n=>hr(0,Ti(1,n)),sn=n=>new te(n)});function O_(n,e,t){if(e===2)return 0;let i=(r,s,o)=>oh(0,v0((t-r)/(s-r),(o-t)/(o-s)));return n==="dark"?e?.159*i(.32,.45,.54):.25*i(.18,.33,.43)+.108*i(.46,.54,.64):n==="volt"?(e?.233:.289)*i(0,.45,.53):n==="smoke"?(.12-.018*e)*Ai(vn(2*_n*t),2)*(.6+t*.42)+.032*vn(_n*2*t):n==="water"?.13*Ai(vn(2*_n*t),2)*(1-.38*t):n==="leaf"?.095*Ai(vn(_n*t),3)*t:n==="ice"?(e?.13:.18)*(i(0,.26,.47)+i(.47,.75,1)):n==="petal"?.088*Ai(vn(_n*t),14):0}function _0(n,e,t){if(e.id==="ember"&&e.wing==="fire")return;let{wing:i,tier:r}=e,s=V_[e.id],o=new te(e.ink),a=new te(e.glow),c=new te(e.shadow),l=new te(e.membrane),h=new te(e.light),f=new te(e.accent),d=t?11:20,p=t?[9,9,4]:[15,15,7],[m,y,g]=z_[i],u=new te,v=new N,b=new N;for(let x of["Right wing","Left wing"]){let A=n.root.getObjectByName(x).geometry,T=A.getAttribute("position"),R=A.getAttribute("color"),M=0;for(let[_,w]of p.entries())for(let P of[!0,!1]){for(let E=0;E<=w;E++){let I=E/w,F=4*I*(1-I),k=oh(0,O_(i,_,I)),z=(1-.8*Ai(1-I,5))*(1-.77*Ai(I,5)),B=_===2?0:m-(_===1&&i==="petal"?.104:0);for(let q=d;q>=0;q--){let Z=M+q*(w+1)+E,X=q/d,ne=q*(1-X*k),fe=Math.floor(ne),he=M+fe*(w+1)+E;if(v.fromBufferAttribute(T,he),fe<d&&v.lerp(b.fromBufferAttribute(T,he+w+1),ne-fe),_===0&&i==="volt"&&(v.x-=.338*k*X*X),_===0&&i==="ice"&&(v.x-=.195*k*X*X),v.y-=F*B*Ai(ne/d,3),_<2&&(i==="leaf"&&(v.y+=.14*vn(2*_n*I)*X*X*X,v.z+=Math.sign(v.z)*.074*F*X*X),i==="stone"&&(v.y+=.11*X*X*(oh(0,4*sh(I-.5)-1)-1)),i==="ice"&&(v.y-=.119*X*X*oh(0,1-4*sh(I-.47)))),T.setXYZ(Z,v.x,v.y,v.z),u.copy(o).lerp(l,(.26+.74*z)*(.34+.66*X)),_<2){if(i==="volt")u.lerp(f,.48*z*Ai(X,1.5)),u.multiplyScalar(1+.56*z*X),u.lerp(o,Kt(.72,.795,X));else{if(u.lerp(f,y*z*Ai(X,2.8)),i==="leaf"){let de=1-Kt(0,.111,sh(I-.56+.295*X));u.lerp(a,de*(.2+.43*X))}i==="ice"&&u.lerp(a,.39*Kt(.42,.46,I)),i==="stone"&&(u.multiplyScalar(I<.48?.86:1.18),u.lerp(o,.82*Kt(.68,.76,X)),u.lerp(f,.45*Kt(.8,.92,X))),u.lerp(a,Ai(X,g)*(i==="stone"?.26:.97)),u.multiplyScalar(1+.36*z*X)}if(e.id==="moth"||e.id==="lace"){let de=Math.hypot((I-.5)*1.64,(X-.62)*2.47);if(e.id==="moth")u.lerp(o,1-Kt(.49,.62,de)),u.lerp(a,1-Kt(.32,.45,de)),u.lerp(o,1-Kt(.21,.28,de));else{let Y=sh(X-.75+.104*vn(_n*I));u.lerp(a,z*(1-Kt(.012,.082,Y))),u.lerp(f,1-Kt(.13,.31,de))}}if(e.id==="solstice"||e.id==="dawn"){let de=e.id==="solstice",Y=Kt(.3,.84,X+.14*vn(3*_n*I));u.lerp(de?h:f,Y*z),u.lerp(de?f:a,Kt(.77,.91,X)),u.lerp(a,Kt(.92,.98,X))}P||u.multiplyScalar(.9)}else u.multiplyScalar(.76);R.setXYZ(Z,u.r,u.g,u.b)}}M+=(d+1)*(w+1)}for(let _=M;_<T.count;_++){let w=Kt(.23,.84,R.getX(_));if(u.copy(o).lerp(c,(.16+.76*w)*(i==="volt"?.074:1)),u.lerp(h,Ai(w,3)*(i==="volt"?.04:.36)),r>=3){let P=Kt(.84,1.4,T.getY(_));u.lerp(a,P*P*w*(r===4?.88:.53))}R.setXYZ(_,u.r,u.g,u.b)}for(let _=0;_<T.count;_++){let w=T.getX(_),P=T.getY(_),E=Kt(1.16,2.9,-w);if(i==="volt"&&T.setXY(_,w-.055*E,P+.42*E-.18*vn(_n*E)),i==="dark"&&T.setXY(_,w-.035*E,P+.102*E),i==="smoke"&&T.setXY(_,w+.046*E,P+.21*E+.13*vn(_n*E)),i==="water"&&T.setXY(_,w-.105*E,P+.173*E-.038*vn(2*_n*E)),i==="leaf"&&T.setXY(_,w+.026*E,P+.172*E+.155*vn(_n*E)),i==="petal"&&T.setXY(_,w+.184*E,P+.505*E+.14*vn(_n*E)),i==="stone"&&T.setXY(_,w+.211*E,P+.399*E+.132*v0(E*2,2-E*2)),i==="ice"&&T.setXY(_,w-.065*E,P+.39*E-.105*vn(_n*E)),s){let I=T.getX(_),F=T.getY(_),k=Kt(.35,2.54,-I);T.setXY(_,I+s[0]*k,F+s[1]*k+s[2]*vn(_n*k))}}A.computeVertexNormals(),A.computeBoundingSphere(),T.needsUpdate=R.needsUpdate=!0}}var vn,_n,oh,v0,Ai,sh,Kt,z_,V_,b0=He(()=>{En();({sin:vn,PI:_n,max:oh,min:v0,pow:Ai,abs:sh}=Math),Kt=(n,e,t)=>of.smoothstep(t,n,e);z_={fire:[0,.8,12],smoke:[.146,.42,12],dark:[.095,.24,12],volt:[.265,0,0],water:[.015,.65,7],leaf:[.443,.52,16],stone:[.375,.16,15],ice:[.39,.37,6],petal:[.642,.44,5]},V_={moth:[.52,.68,.04],lace:[.11,.29,0],hook:[.19,.58,-.38],dawn:[.64,.73,.15],glass:[.54,.735,-.04],nettle:[.44,.41,0],amber:[.21,.17,.34],thimble:[.21,.17,.34],solstice:[.43,.51,.16]}});function M0(n,e,t,i,r,s){let o=[],a=[],c=[];for(let f=0;f<=e;f++){let[d,p,m]=r(f);for(let y=0;y<t;y++){let g=Gf(2*ka*y/t),u=ti(2*ka*y/t),v=d.clone().addScaledVector(p,g).addScaledVector(m,u);if(o.push(...v.toArray()),a.push(...s(f/e,g,u).toArray()),f<e){let b=f*t+y,x=f*t+(y+1)%t;c.push(b,b+t,x,x,b+t,x+t)}}if(f===0||f===e){let y=(e+1)*t+(f?1:0);for(let g=0;g<t;g++){let u=f*t+g,v=f*t+(g+1)%t;f?c.push(y,v,u):c.push(y,u,v)}}}for(let f of[0,e])o.push(...r(f)[0].toArray()),a.push(...s(f/e,0,0).toArray());let l=new pt;l.setAttribute("position",new Xe(o,3)),l.setAttribute("color",new Xe(a,3)),l.setIndex(c),l.computeVertexNormals();let h=new Qe(l,i);return h.name=n,h}function ah(n,e,t,i,r,s=!1){let o=new Gt(e.map(([l,h,f])=>Mo(l,h,f))),a=new Gt(e.map(([,,,l,h])=>Mo(l,h,0)),!1,"catmullrom",.35),c=(e.length-1)*(t?2:4);return M0(n,c,t?12:24,i,l=>{let h=l/c,f=o.getTangent(h),d=a.getPoint(h),p=Mo(f.y,-f.x,0).normalize(),m=p.clone().cross(f).normalize(),y=s?.033*zn((h-.1)*7)*zn((.76-h)*7)*(1-Gf(54*h-1)):0;return d.x+=y,d.y+=y*.63,[o.getPoint(h).addScaledVector(p,y),p.multiplyScalar(Hf(.002,d.x)),m.multiplyScalar(Hf(.002,d.y))]},r)}function W_(n,e){let t=new te(2179991).lerp(new te(n.shadow),.2),i=new te(3727103).lerp(new te(n.glow),.52);n.element==="smoke"&&(t.lerp(new te(n.shadow),.85),i.lerp(new te(n.accent),.78));let r=new te(16056319),s=S0(),o=(h,f)=>{let d=zn(1-Math.abs(f+.11*ti(8*h))**1.8);return t.clone().lerp(i,zn(d*1.85)).lerp(r,zn((d-.64)*4)*ti(ka*h)).lerp(i,.45*zn((h-.69)*4))},a=ah("Ghost light",[[-.1,.02,.025,.025,.022],[.035,.21,.105,.21,.21],[.26,.44,.08,.31,.3],[.4,.72,.02,.308,.377],[.37,.97,-.09,.25,.31],[.168,1.21,-.136,.199,.233],[.065,1.472,-.079,.141,.173],[.14,1.726,.048,.092,.113],[.31,1.881,.099,.047,.05],[.51,1.969,.1,.003,.003]],e,s,o),c=ah("Ghost ribbon",[[0,.23,.088,.096,.09],[-.235,.404,.035,.157,.159],[-.41,.677,-.035,.129,.12],[-.394,.892,-.079,.099,.131],[-.294,1.085,-.082,.065,.077],[-.248,1.305,-.087,.04,.048],[-.359,1.536,-.126,.003,.003]],e,s,o),l=ah("Ghost curl",[[.26,.582,.014,.109,.091],[.534,.738,.044,.138,.153],[.753,.937,.085,.075,.09],[.822,1.128,.112,.044,.051],[.808,1.274,.117,.003,.003]],e,s,o);return a.add(c,l),a}function X_(n,e){let t=new te(4602207).lerp(new te(n.shadow),.52),i=new te(14671861).lerp(new te(n.glow),.23),r=new te(9866154).lerp(new te(n.light),.38),s=new te(n.accent);return ah("Billowing smoke",[[-.11,.024,.01,.04,.032],[.019,.2,.136,.204,.227],[.279,.405,.13,.183,.203],[.478,.718,.07,.209,.25],[.576,1.119,-.06,.254,.286],[.417,1.457,-.154,.257,.31],[.09,1.593,-.168,.243,.308],[-.228,1.536,-.108,.207,.245],[-.443,1.337,.018,.147,.214],[-.464,1.038,.17,.125,.179],[-.298,.839,.213,.114,.132],[-.064,.86,.191,.083,.092],[.043,1.04,.135,.051,.057],[.004,1.169,.086,.029,.037],[-.117,1.242,.068,.003,.003]],e,new $t({vertexColors:!0,side:ft,roughness:.84}),(o,a)=>t.clone().lerp(r,zn(.15+o+.36*a)).lerp(i,zn(1.49*a-.45)*zn(5*o)).lerp(s,.85*zn(1-o*3.6)),!0)}function q_(n,e){let t=[[-.145,.041,-.089,.023,.043,.031],[-.213,.342,.245,.188,.106,.197],[-.057,.715,.882,1.245,-.035,.251],[-.59,.648,.213,1.145,.03,.244],[.025,1.305,.464,1.515,.149,.196],[.692,2.016,.7,2.019,.092,.003]],i=new te(14970880).lerp(new te(n.ink),.33),r=new te(16759296).lerp(new te(n.accent),.17);n.element==="dark"&&(i.lerp(new te(n.shadow),.86),r.lerp(new te(n.accent),.94));let s=new te(16776148),o=new te(16776620).lerp(new te(n.glow),.21);return M0("Thunderbolt",t.length-1,e?16:32,S0(),a=>{let[c,l,h,f,d,p]=t[a];return[Mo((c+h)*.5,(l+f)*.5,d),Mo((h-c)*.5,(f-l)*.5,0),Mo(0,0,p)]},(a,c,l)=>i.clone().lerp(r,zn(l*l*2.7)).lerp(o,zn((l*l-.55)*5)).lerp(s,.42*zn(a*3-2)))}function w0(n,e,t){if(e.tip==="fire")return()=>{};let i=n.fire.parent;for(let o of[...i.children])o!==n.fire&&i.remove(o);let r=e.tip==="dark"?W_(e,t):e.tip==="volt"?q_(e,t):X_(e,t);i.add(r);function s(o,a,c){let l=2*ka*c,h=o==="strike"?ti(ka*c)**2:0,f=e.tip==="volt",d=e.tip==="dark",p=f?.042*G_(ti(3*l),8):d?.043*ti(2*l):.048*ti(l);i.scale.set(1-p*.56+h*.07,1+p+h*.092,1+p),r.rotation.set(.043*Gf(l),.068*ti(l),f?.019*ti(l*4):.06*ti(l)),d&&(r.children[0].rotation.z=.095*ti(2*l),r.children[1].rotation.z=.052*ti(3*l))}return s("idle",0,0),s}var ka,ti,Gf,Hf,H_,G_,zn,Mo,S0,T0=He(()=>{En();({PI:ka,sin:ti,cos:Gf,max:Hf,min:H_,pow:G_}=Math),zn=n=>H_(1,Hf(0,n)),Mo=(n,e,t)=>new N(n,e,t);S0=()=>new un({vertexColors:!0,side:ft,toneMapped:!1})});function Y_(n,e,t,i,r,s){let o=i==="stone"||i==="ice",a=i==="leaf",c=(e.length-1)*(o?1:t?2:4),l=o?6:t?12:20,h=new Gt(e.map(([u,v,b])=>Wf(u,v,b))),f=new Gt(e.map(([,,,u,v])=>Wf(u,v,0)),!1,"catmullrom",.34),d=[],p=[],m=[];for(let u=0;u<=c;u++){let v=u/c,b=h.getPoint(v),x=h.getTangent(v),S=Wf(x.y,-x.x,0).normalize(),A=S.clone().cross(x).normalize(),T=f.getPoint(v);for(let R=0;R<l;R++){let M=Fa*2*R/l+(o?.36:0),_=o?Da(M):A0(Da(M))*Gi(Da(M))**1.35,w=A0(ur(M))*Math.sqrt(lh(0,1-_*_)),P=a?1-.56*Gi(_)+.15*_t(1-Gi(_)*8):1,E=b.clone().addScaledVector(S,_*lh(.002,T.x)).addScaledVector(A,w*lh(.002,T.y)*P);d.push(...E.toArray()),p.push(...r(v,_,w).toArray());let I=u*l+R,F=u*l+(R+1)%l;u<c&&m.push(I,I+l,F,F,I+l,F+l),u===0&&m.push((c+1)*l,I,F),u===c&&m.push((c+1)*l+1,F,I)}}for(let u of[0,1])d.push(...h.getPoint(u).toArray()),p.push(...r(u,0,0).toArray());let y=new pt;y.setAttribute("position",new Xe(d,3)),y.setAttribute("color",new Xe(p,3)),y.setIndex(m),y.computeVertexNormals();let g=new Qe(y,s);return g.name=n,g}function Q_(n,e,t){let i=new Ft;i.name="Fin cluster";let r=n==="stone",s=n==="ice",o=n==="water",a=new $t({vertexColors:!0,flatShading:r||s,roughness:r?.69:s?.26:.48,side:ft}),c=Vn(e.shadow),l=Vn(e.light),h=Vn(e.main),f=Vn(e.glow),d=Vn(e.accent),p=Vn("#fffcef");function m(u,v,b,x=n){i.add(Y_(u,v,t,x,b,a))}let y=(u,v,b)=>c.clone().lerp(d,_t(.1+1.24*u+.3*b*b)).lerp(f,_t(2.4*u-1.22+.27*v)),g=(u,v,b)=>d.clone().lerp(f,_t(.21+.5*b*b+.12*v)).lerp(p,_t(3*u-2.2));if(e.id==="dew"){for(let u of[-1,1])m("Cupped leaf "+u,[[-.1,.03,.05,.05,.05],[u*.18,.21,.09,.16,.15],[u*.49,.38,.11,.154,.165],[u*.71,.75,.07,.004,.004]],v=>c.clone().lerp(Vn(e.horn),v),"leaf");m("Dewdrop",[[0,.19,.08,.06,.06],[.05,.4,.11,.34,.34],[.1,.8,.08,.48,.48],[.127,1.18,0,.35,.35],[.18,1.51,-.03,.164,.164],[.33,1.89,-.04,.006,.006]],g)}else if(e.id==="thimble"){m("Burr",[[-.1,.04,.06,.06,.06],[.03,.4,.05,.46,.45],[.11,.87,.02,.57,.54],[.17,1.45,-.06,.36,.35],[.2,1.64,-.1,.05,.05]],u=>c.clone().lerp(l,u),"petal");for(let u of[-1,1])for(let v=0;v<3;v++){let b=.4+v*.35,x=.1+u*(.36-.03*v*v);m("Burr thorn "+u+" "+v,[[x,b,.04,.16,.19],[x+.17*u,b+.19,.06,.13,.16],[x+.41*u,b+.44,.035,.003,.003]],y)}}else if(e.id==="bell")m("Ice stem",[[-.09,.02,.02,.075,.06],[-.22,.54,.1,.105,.1],[-.33,1.35,.12,.09,.095],[-.1,1.78,.02,.084,.086],[.35,1.77,.02,.071,.067],[.476,1.4,0,.061,.065]],g),m("Bell cup",[[.47,1.54,0,.058,.05],[.47,1.38,.02,.28,.25],[.47,.98,.05,.307,.29],[.47,.76,.07,.489,.43],[.47,.69,.07,.46,.41]],y),m("Bell clapper",[[.47,.74,.07,.1,.1],[.47,.57,.07,.137,.125],[.47,.43,.07,.015,.015]],g);else if(e.id==="hook"||e.id==="lace"){let u=e.id==="hook";m(u?"Scythe":"Moon arc",[[-.08,.035,.04,.08,.09],[-.28,.4,.08,.214,.244],[-.46,.972,.05,.216,.213],[-.248,1.58,-.04,.197,.161],[.31,1.822,-.106,.151,.147],[.784,1.56,-.11,.088,.083],[.881,1.169,-.1,.003,.003]],y,"petal"),u?m("Hook barb",[[-.237,.423,.047,.136,.15],[.145,.503,.071,.122,.13],[.484,.752,.05,.003,.003]],g):m("Moonstone",[[.16,1.81,-.079,.03,.035],[.16,1.29,-.067,.029,.031],[.16,1.02,-.05,.246,.23],[.16,.709,.007,.003,.003]],g,"ice")}else if(e.id==="fox")for(let u of[0,-1,1]){let v=u?.73:1;m("Fox plume "+u,[[-.068,.032,.034,.054,.083],[.38*u,.52*v,.04,.17,.167],[.11+.57*u,1.07*v,.13,.23,.21],[.21+.71*u,1.47*v,.03,.126,.112],[.13+.72*u,1.89*v,-.07,.003,.003]],(b,x,S)=>c.clone().lerp(h,_t(3*b)).lerp(g(b,x,S),_t(8*b-3.15)))}else if(e.id==="amber"){m("Amber shield",[[-.11,.052,.046,.076,.067],[.01,.39,.024,.406,.267],[.08,.941,.013,.834,.41],[.13,1.561,-.073,.74,.324],[.16,1.786,-.069,.277,.138],[.176,1.883,-.081,.002,.002]],(u,v,b)=>c.clone().lerp(Vn("#ff9019"),_t(.14+u+.44*b*b)).lerp(f,_t(u*1.6-.86)));for(let u of[-1,1])m("Resin vein "+u,[[.08,.56,u*.298,.058,.067],[.08,.951,u*.359,.272,.077],[.13,1.288,u*.323,.04,.038]],y)}else if(e.id==="rime")for(let u of[-1,1]){let v=u>0?.25:0;m("Frost fang "+u,[[-.07,.04,.05,.072,.072],[u*.22,.44,.1,.274,.25],[u*.42,.9,.11,.239,.21],[u*.48,1.4+v,.01,.141,.138],[u*.28,1.78+v,-.12,.003,.003]],g)}else if(e.id==="dawn")for(let u of[0,-1,1,-2,2]){let v=Gi(u),b=1-.12*v*v;m("Sun plume "+u,[[-.06,.03,.03,.065,.061],[u*.2,.468*b,.08,.162,.14],[.045+u*.347,1.116*b,.05+v*.081,.23,.14],[.115+u*.401,1.583*b,.02,.167,.094],[.08+u*.461,2.013*b,-.08,.004,.004]],y,"leaf")}else if(e.id==="solstice"){let u=Vn("#ffad18"),v=Vn("#bbffff");for(let b=0;b<8;b++){let x=b*Fa/4,S=b%2?.79:1.01,A=(T,R)=>[.05+S*T*ur(x),1.04-S*T*Da(x),.028,R,R*.84];m("Ice ray "+b,b?[A(.22,.105),A(.56,.154),A(1,.004)]:[A(.22,.105),A(.56,.154),[-.081,.036,.028,.071,.061]],(T,R,M)=>l.clone().lerp(v,_t(.23+1.3*T+.17*M*M)))}m("Sun disc",[[.05,.523,.03,.063,.043],[.05,.712,.03,.39,.244],[.05,1.04,.03,.546,.319],[.05,1.37,.03,.39,.244],[.05,1.56,.03,.063,.043]],(b,x,S)=>u.clone().lerp(f,_t(1.53*S*S-.5)).multiplyScalar(1.32),"petal")}else if(r||s){let u=c.clone().lerp(h,.22),v=s?Vn("#54f1ff").lerp(f,.21):l.clone().lerp(d,.25),b=(x,S,A)=>{let T=s?_t((x-.36)*1.85):.42*x+.18;return u.clone().lerp(h,_t(x*3)).lerp(v,T).lerp(s?p:d,_t((x-.69)*4)*.75).multiplyScalar(s?1.24+.53*Gi(A)-.32*S:.78+.24*Gi(A)+.14*S)};if(s){m("Glacier peak",[[-.1,.056,.07,.074,.074],[.039,.343,.09,.218,.224],[.116,.827,.012,.277,.298],[.163,1.48,-.075,.197,.216],[.26,2.06,-.135,.004,.005]],b);for(let x of[-1,1]){let S=x>0?.17:0;m("Frost shard "+x,[[.01,.232,.073,.078,.071],[.084+x*.16,.49,.113,.181,.19],[.12+x*.5,.987+S,.128,.168,.19],[.12+x*.78,1.415+S,.053,.003,.003]],b)}m("Frost heart",[[.035,.273,.13,.1,.1],[.091,.592,.31,.19,.166],[.103,.835,.381,.126,.12],[.119,1.17,.512,.004,.004]],b)}else{m("Stone maul",[[-.117,.043,.028,.052,.057],[.024,.228,.125,.212,.207],[.113,.525,.104,.416,.391],[.145,.956,.008,.66,.517],[.169,1.336,-.046,.496,.444],[.095,1.607,-.052,.245,.214]],b);for(let x of[-1,1]){let S=x>0?.14:0;m("Basalt tooth "+x,[[.124,.422,.041,.111,.094],[.122+x*.393,.635,.085,.275,.273],[.122+x*.543,.96+S,.132,.358,.349],[.117+x*.53,1.285+S,.108,.246,.225]],b)}}}else if(o){let u=Vn("#89ffff").lerp(f,.26),v=h.clone().lerp(Vn("#05afdd"),.57),b=(x,S,A)=>c.clone().lerp(v,_t((x-.03)*2.3)).lerp(u,_t(x*.44+.28*Gi(A)+.18*S)).lerp(p,.67*_t((Gi(S)-.83)*6)*_t(x*3)).multiplyScalar(1.16+.76*x);m("Wave crest",[[-.11,.043,.04,.048,.051],[.084,.247,.111,.197,.214],[.39,.54,.113,.244,.201],[.55,.975,.068,.263,.2],[.52,1.417,-.065,.21,.135],[.66,1.745,-.136,.129,.087],[.913,1.963,-.171,.003,.003]],b),m("Wave trough",[[.029,.157,.09,.093,.077],[-.266,.39,.114,.161,.152],[-.536,.648,.076,.197,.17],[-.679,.938,-.018,.134,.107],[-.673,1.191,-.091,.004,.004]],b),m("Wave fold",[[.066,.176,.134,.065,.063],[.176,.502,.297,.166,.122],[.082,.867,.329,.204,.145],[-.148,1.23,.301,.16,.131],[-.225,1.613,.204,.003,.003]],b)}else if(n==="leaf"){let u=l.clone().lerp(d,.3),v=u.clone().lerp(p,.46),b=(x,S)=>{let A=_t(1-Gi(S)*8),T=_t(1-Gi(4*(x-.17*S*S)-Math.round(4*(x-.17*S*S)))*7);return c.clone().lerp(h,_t(.22+x*1.32)).lerp(u,_t(.91*x+.24*S)).lerp(v,(A*.78+T*.29*(1-A))*ur(Fa*x)).multiplyScalar(1.18)};m("Spring leaf",[[-.11,.051,.031,.063,.056],[.056,.26,.119,.183,.208],[.208,.694,.02,.35,.23],[.304,1.107,-.102,.417,.267],[.391,1.486,-.141,.266,.17],[.471,1.796,-.135,.104,.078],[.573,1.948,-.095,.003,.003]],b),m("Left leaf",[[.004,.195,.071,.068,.064],[-.22,.439,.114,.23,.156],[-.479,.735,.122,.258,.153],[-.643,1.05,.029,.131,.091],[-.765,1.322,-.041,.003,.003]],b),m("Low leaf",[[.031,.192,.135,.09,.089],[.29,.408,.308,.186,.132],[.602,.568,.355,.212,.14],[.891,.745,.305,.092,.073],[1.068,.896,.182,.003,.003]],b)}else{let u=h.clone().lerp(d,.95),v=d.clone().lerp(f,.56),b=(x,S)=>c.clone().lerp(u,_t(2*x)).lerp(v,_t(.67*x+.18*S)).lerp(p,_t(5*(x-.78))*.83);m("Heart bud",[[-.107,.044,.041,.062,.065],[.025,.238,.118,.171,.206],[.106,.621,.063,.33,.3],[.149,1.09,.012,.36,.346],[.193,1.515,-.038,.244,.274],[.17,1.798,-.075,.006,.006]],(x,S)=>b(x,S,0).lerp(f,_t(x-.39)*.96));for(let x of[-1,1])m("High petal "+x,[[.026,.227,.088,.133,.123],[.1+x*.245,.595,.071,.285,.267],[.131+x*.44,.946,.026,.256,.291],[.141+x*.552,1.241,.02,.132,.132],[.101+x*.786,1.477,-.069,.005,.005]],b),m("Open petal "+x,[[.051,.277,.153,.036,.042],[.104+x*.17,.521,.299,.179,.161],[.11+x*.44,.619,.448,.184,.152],[.107+x*.728,.67,.461,.105,.089],[.128+x*.938,.738,.325,.004,.004]],b)}return i}function E0(n,e,t){let i=n.fire.parent;for(let a of[...i.children])a!==n.fire&&i.remove(a);let r=e.tip,s=Q_(r,e,t);i.add(s);function o(a,c,l){let h=l*2*Fa,f=a==="strike"?ur(l*Fa)**2:0,d=r==="stone"||r==="ice"||e.id==="bell"||e.id==="lace";i.scale.set(1,1,1),s.rotation.set(.031*ur(2*h),.043*ur(h),d?.055*ur(h)+f*.094:.069*ur(h)),d||s.children.forEach((p,m)=>{let y=m%2?-1:1;p.rotation.z=(m?y:0)*(.072*ur(2*h+m*.63)-.106*f),p.rotation.x=.047*Da(h+m)})}return o("idle",0,0),o}var Fa,Da,ur,Gi,lh,Z_,A0,_t,Wf,Vn,C0=He(()=>{En();({PI:Fa,cos:Da,sin:ur,abs:Gi,max:lh,min:Z_,sign:A0}=Math),_t=n=>Z_(1,lh(0,n)),Wf=(n,e,t)=>new N(n,e,t),Vn=n=>new te(n)});function D0(n,e,t){let i=[],r=[],s=[];function o(c,l,h,f,d){let p=i.length/3;for(let m=0;m<=h;m++)for(let y=0;y<l;y++){let[g,u]=f(m,y*2*J_/l);if(i.push(g.x-e[0],g.y-e[1],c*g.z-e[2]),r.push(u.r,u.g,u.b),!m)continue;let v=p+m*l+y,b=p+m*l+(y+1)%l;c>0?s.push(v-l,b-l,b,b,v,v-l):s.push(v-l,v,b,b,b-l,v-l)}if(d){let m=p+(d==="end"?l*h:0);for(let y=1;y<l-1;y++)d==="end"==c>0?s.push(m,m+y,m+y+1):s.push(m,m+y+1,m+y)}}function a(c){let l=new pt;l.setAttribute("position",new Xe(i,3)),l.setAttribute("color",new Xe(r,3)),l.setIndex(s),l.computeVertexNormals();let h=new Qe(l,t);h.name=c,n.add(h)}return{loft:o,finish:a}}function N0(n,e,t){let i=e.tier;if(i===0)return k0;let r=n.root,s=r.getObjectByName("Head"),o=new $t({vertexColors:!0,roughness:.38,metalness:.1,side:ft}),a=D0(s,[1.69,3.55,0],o),c=i===4,l=!c&&(e.element==="smoke"||e.element==="dark"),h=R=>new te(R),f=h(l?"#94c6de":c?"#ffba35":"#e48e47"),d=h(l?"#efffff":c?"#fff1a1":"#ffe5a7"),p=h(l?"#324868":c?"#9f4110":"#7d341b"),m=h(e.ink),y=h(e.shadow),g=h(e.glow),u=ni(y,m,e.element==="volt"?.95:.35).multiplyScalar(.57),v=t?10:16,b=[[-.154,.192,p],[-.133,.255,p],[-.109,.263,d],[-.086,.253,f],[.096,.219,f],[.118,.222,d],[.143,.199,p],[.155,.154,p]],x=ii(-.843,.279,.46).normalize(),S=ii(0,0,1).cross(x).normalize(),A=x.clone().cross(S);for(let R of[-1,1])a.loft(R,v,b.length-1,(M,_)=>{let[w,P,E]=b[M],I=i===1&&(M===3||M===4)?h(e.horn).g<.1?g:u:E;return[ii(1.543,4.51,.651).addScaledVector(x,w).addScaledVector(S,P*bn(_)).addScaledVector(A,P*ds(_)),ch(I,.81-.19*bn(_))]});function T(R,M,_){let w=P0(M.map(([q,Z,X])=>ii(q,Z,X))),P=P0(M.map(([,,,q,Z])=>ii(q,Z??q,0))),E=t?8:14,I=(M.length-1)*(t?2:4),F=ii(0,0,1),k=ii(0,0,0),z,B;a.loft(R,E,I,(q,Z)=>{let X=q/I;if(!Z){let ne=w.getTangent(X);k.crossVectors(F,ne).normalize(),F.crossVectors(ne,k).normalize(),B=w.getPoint(X),z=P.getPoint(X)}return[B.clone().addScaledVector(k,ri(.001,z.x)*bn(Z)).addScaledVector(F,ri(.001,z.y)*ds(Z)),_(X,Z)]},"end")}if(i>=2){let R=h(e.horn),M=ni(y,h(e.main),.47),_=ni(h(e.accent),g,.26),w=c?[[2.335,4.397,0,.17,.26],[2.248,4.621,0,.256,.272],...I0[e.element].crest]:[[2.284,4.366,0,.192,.212],[2.139,4.611,0,.215,.205],[1.936,4.914,0,.185,.167],[1.634,5.087,0,.119,.088],[1.455,5.335,0,.002,.002]];T(1,w,(P,E)=>{let I=bn(E),F=c?ni(f,d,P*.8):ni(M,_,P*1.3);return ni(F,c?p:R,c?hh(I*.6+.04):P*P)})}if(c){for(let P of[-1,1])T(P,[[2.421,4.372,.058,.105,.155],[2.289,4.523,.312,.176,.147],[2.035,4.686,.521,.163,.132],...I0[e.element].guard],(E,I)=>ni(ni(f,d,E),p,.58*ri(0,bn(I))));let R=ii(.787,.617,0).normalize(),M=ii(-R.y,R.x,0),_=h(e.element==="fire"?"#e52b24":e.element==="volt"?"#176bde":e.element==="dark"?"#10b3ee":"#9b69e0"),w=[[1,0,p],[1,.058,f],[.93,.084,d],[.76,.083,f],[.71,.071,p],[.66,.081,ch(_,.39)],[.37,.147,_],[.006,.164,ni(_,g,.28)]];a.loft(1,8,w.length-1,(P,E)=>{let[I,F,k]=w[P],z=I*(.88+.12*bn(4*E)),B=ii(2.456,4.548,0).addScaledVector(R,F+.115*ri(0,bn(E))*I+.017).addScaledVector(M,.306*z*bn(E));return B.z+=.249*z*ds(E),[B,P<5?k:ni(k,d,ri(0,bn(E-.53))**6*.5)]},"end")}if(a.finish("Horn bands and crest"),i>=3)for(let R of[-1,1]){let M=r.getObjectByName(R>0?"Front R upper":"Front L upper"),_=D0(M,[0,0,0],o),w=ni(f,p,.27),P=[[.002,1,w],[.14,1,f],[.24,1,d],[.29,1,w],[.32,.978,u],[.52,.982,ni(u,y,e.element==="volt"?.034:.16)],[.73,1,u],[.765,.99,m],[.787,1.025,p],[.82,1.034,d],[.91,1.04,f],[.936,1.035,d],[.978,.99,p],[1,.83,p]];if(_.loft(R,t?16:28,P.length-1,(E,I)=>{let[F,k,z]=P[E],B=bn(I),q=ds(I),Z=1.46+.692*L0(ri(0,1-R0(B)),1.3)*ri(0,q)-.82*ri(0,-q),X=F*Z,ne=.602*B*ds(X)*k,fe=.561*bn(X)*k,he=.533*q*ds(X)*k;return[ii(ne-.038-.061*ri(0,-bn(X)),fe+.033+ne*.075,he+.044-.051*bn(X)),ch(z,.9+.15*bn(X)+.1*B)]},"start"),c){let E=[[0,.72,u],[.18,.97,u],[.31,1,p],[.4,1.015,f],[.7,1.02,f],[.82,1.023,d],[.91,1,p],[1,.79,u]];_.loft(R,t?20:32,E.length-1,(I,F)=>{let[k,z,B]=E[I],q=bn(F),Z=ds(F),X=L0(ri(0,1-R0(q)),1.26)*ri(Z,0),ne=.114+.062*q-(.279+.442*X)*k,fe=hh((-ne-.07)*2),he=hh(1.26+F0(0,Z)*.58),de=z*he,Y=(.549-.074*fe*fe)*q*de-(R>0?.276:.059)*fe,K=(.497-.106*fe*fe)*Z*de+.027+.094*fe;return[ii(Y,ne,K),ch(B,.75+.21*Z+.13*q)]})}_.finish("Shoulder scale "+(R>0?"R":"L"))}return k0}var ds,bn,J_,R0,ri,F0,L0,hh,ni,ch,ii,P0,I0,k0,U0=He(()=>{En();({sin:ds,cos:bn,PI:J_,abs:R0,max:ri,min:F0,pow:L0}=Math),hh=n=>F0(1,ri(0,n)),ni=(n,e,t)=>n.clone().lerp(e,hh(t)),ch=(n,e)=>n.clone().multiplyScalar(e),ii=(n,e,t)=>new N(n,e,t),P0=n=>new Gt(n,!1,"catmullrom",.45),I0={fire:{crest:[[2.038,4.977,0,.253,.187],[1.745,5.286,0,.148,.099],[1.663,5.644,0,.002]],guard:[[1.689,4.925,.729,.152,.094],[1.379,5.107,.869,.085,.056],[1.153,5.361,.96,.002]]},smoke:{crest:[[2.017,4.954,0,.248,.179],[1.918,5.305,0,.156,.107],[2.057,5.628,0,.002]],guard:[[1.661,4.866,.647,.155,.106],[1.366,5.096,.68,.094,.062],[1.29,5.387,.675,.002]]},dark:{crest:[[1.977,4.935,0,.203,.189],[1.814,5.176,0,.138,.109],[1.875,5.439,0,.002]],guard:[[1.739,4.924,.81,.173,.117],[1.607,5.254,.922,.102,.075],[1.66,5.594,.812,.002]]},volt:{crest:[[2.026,4.923,0,.219,.182],[1.69,5.193,0,.138,.101],[1.207,5.605,0,.002]],guard:[[1.667,4.96,.667,.138,.087],[1.303,5.111,.787,.081,.059],[.796,5.271,.931,.002]]}},k0=(n,e,t)=>{}});function uh(n,e=!1){let t=p0(n),i=u0(e);i.root.name=t.name,y0(i,t,e),_0(i,t,e);let r=(["water","leaf","petal","ice","stone"].includes(t.tip)?E0:w0)(i,t,e),s=N0(i,t,e),o=e?null:Od(i.root,n),a=(c,l,h)=>{i.pose(c,l,h),r(c,l,h),s(c,l,h),o?.(c,h)};return a("idle",0,0),{...i,look:t,pose:a}}var Xf=He(()=>{f0();m0();x0();b0();T0();C0();U0();Kh()});var So,B0,TT,AT,fh=He(()=>{So={idle:3,walk:1.1,flight:1.35,strike:1.42},B0=Math.atan2(5,11),TT=Math.cos(B0),AT=Math.sin(B0)});function K_(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"#fff"),t.addColorStop(.2,"#ffffffcb"),t.addColorStop(.6,"#ffffff46"),t.addColorStop(1,"#ffffff00"),e.fillStyle=t,e.fillRect(0,0,128,128),new da(n)}function O0(n,e=!1){let t={alpha:!0,antialias:!0,preserveDrawingBuffer:e},i=n.getContext("webgl2",t);if(!i)throw Error("WebGL2 unavailable");let r=new mo({canvas:n,context:i,...t});r.shadowMap.enabled=!0,r.shadowMap.type=rc;let s=new ts,o=new or(-4,4,4,-4,.1,55),a=new _a("#fff6f2","#dacfee",1.37),c=new oo("#fff0d8",2.32),l=new oo("#ffefdf",3.5);c.castShadow=!0,c.shadow.mapSize.set(1024,1024),Object.assign(c.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.5,far:26}),c.shadow.camera.updateProjectionMatrix(),c.shadow.bias=-5e-4,c.shadow.normalBias=.029,c.target.position.y=2.2;let h=K_(),f=new so(16777215,1.8,3.6),d=new ua(new eo({map:h,transparent:!0,depthWrite:!1,blending:ba}));d.scale.set(2.9,2.9,1),d.material.opacity=.29;function p(P,E){let I=new un({map:h,transparent:!0,depthWrite:!1,color:1977177}),F=new Qe(new sr(P,E),I);return F.rotation.x=-Eo/2,s.add(F),F}let m=p(7.3,3.9),y=Array.from({length:4},()=>p(1.87,1.41)),g=new so(16777215,0,2.6),u=new to(new ya(1),new un({depthWrite:!1,transparent:!0,opacity:.88}),13);u.frustumCulled=!1;let v=new to(new xa(1,12,8),new un,14);v.frustumCulled=!1,s.add(a,c,c.target,l,f,d,g,v,u);let b=[],x=new N,S=new N,A=new wt,T,R=1;function M(P,E=!1){if(T){s.remove(T.root);let k=new Set;T.root.traverse(z=>{z instanceof Qe&&(z.geometry.dispose(),k.add(z.material))}),k.forEach(z=>z.dispose())}T=uh(P,E);let I=T.look;s.add(T.root),f.color.set(I.accent),d.material.color.set(I.glow),g.color.set(I.glow),u.material.color.set(I.glow);let F=I.element==="dark"||I.element==="smoke";c.color.set(F?15266815:16773081),l.color.set(F?10152703:16772042),b.length=0,T.root.traverse(k=>{k instanceof Qe&&(k.name.endsWith("paw")&&b.push(k),k.material.isMeshStandardMaterial&&(k.castShadow=!0,k.receiveShadow=!0,k.material.onBeforeCompile=z=>{z.fragmentShader=z.fragmentShader.replace("#include <opaque_fragment>",`
           float edge = pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);
           outgoingLight+=vec3(.92,.85,.80)*edge*smoothstep(-.5,.75,normal.y-.4*normal.x);
           #include <opaque_fragment>
         `)}))});for(let k=0;k<v.count;k++){let z=new te(k%2?I.accent:I.glow);v.setColorAt(k,z.lerp(new te(I.light),.18*k/v.count))}return v.instanceColor.needsUpdate=!0,T}function _(P,E,I=1){R=P/E,r.setPixelRatio(j_(I,2.6,Math.sqrt(209e4/(P*E)))),r.setSize(P,E,!1)}function w(P="idle",E=0,I=qf,F=7,k=1,z=!1,B=0){let q=T.look,Z=I*Ao,X=P==="flight",ne=P==="strike";T.pose(P,So[P]*E,E),T.root.position.y=X?.35+.18*To(2*Eo*E):0,T.root.updateMatrixWorld(!0);let fe=ne?wo(0,si(Eo*(E-.36)/.51))**2:0;if(T.fire.getWorldPosition(f.position),d.position.copy(f.position),f.intensity=q.tier===4?2.35+.33*si(4*B):1.48,T.mouth.getWorldPosition(g.position),g.intensity=fe*1.23,v.visible=fe>.005,v.visible){for(let le=0;le<v.count;le++){let Pe=le/(v.count-1);A.position.set(fe*Pe*1.27,fe*Pe*(.093*si(12*Pe-21*E)-.091),0).applyMatrix4(T.mouth.matrixWorld);let Tt=fe*(.09+.145*si(Eo*Pe))*(1-.26*si(16*Pe-36*E));A.scale.set(.16*fe,Tt,Tt),A.updateMatrix(),v.setMatrixAt(le,A.matrix)}v.instanceMatrix.needsUpdate=!0}if(u.visible=q.tier===4,u.visible){for(let le=0;le<u.count;le++){let Pe=(le*.618+.23*B)%1,Tt=le*2.399+.35*B;A.position.set(3.12*To(Tt),.24+Pe*2.7,1.54*si(Tt)),A.scale.set(.03,.09,.03).multiplyScalar(si(Pe*Eo)**2),A.updateMatrix(),u.setMatrixAt(le,A.matrix)}u.instanceMatrix.needsUpdate=!0}m.material.opacity=X?.2:.44,b.forEach((le,Pe)=>{le.getWorldPosition(x),y[Pe].position.set(x.x+.08,.004,x.z),y[Pe].material.opacity=wo(0,.81-(x.y-.33)*2)}),c.position.set(8*si(Z-.62),11,8*To(Z-.62)),l.position.set(-6*si(Z+.28),3,-6*To(Z+.28));let he=q.tier>=4?.6:q.tier>=2?.23:0,de=X?1.22:ne?1.135:1,Y=6.93+.75*wo(0,1-$_(si(Z))/.535),K=wo(6.11+he,(5.12+he)*To(F*Ao)+6.65*si(F*Ao)+.19),pe=wo((q.tier===4?3.84:3.39)/R,2.78+he,(2.1+he)*To(F*Ao)+3.07*si(F*Ao)+.08),Me=(z?pe:wo(Y/R,K)*de)*.5/k;o.left=-Me*R,o.right=Me*R,o.top=Me,o.bottom=-Me,o.updateProjectionMatrix(),z?S.set(2.02,4+he*.48+T.root.position.y,.03):S.set(ne?.28:0,(X?2.94:2.5)+he*.48,0),o.position.setFromSphericalCoords(17,(90-F)*Ao,Z).add(S),o.lookAt(S),r.render(s,o)}return{select:M,resize:_,draw:w}}var qf,j_,wo,si,To,$_,Eo,Ao,z0=He(()=>{En();Xf();fh();qf=30,{min:j_,max:wo,sin:si,cos:To,abs:$_,PI:Eo}=Math,Ao=Eo/180});function Na(){Zf(),Zf=()=>{}}function V0(n,e,t,i,r){if(r==="sprites"||!e)return;try{Dr||(oi=document.createElement("canvas"),Dr=O0(oi),oi.addEventListener("webglcontextlost",S=>{S.preventDefault(),Dr=null,Na()},{once:!0})),Dr.select(n)}catch{Dr=null;return}let s=["idle","walk","flight","strike"],o=[0,.19,.9,.62],a=0,c=qf,l=0,h=0,f=0,d=!0,p=0,m=0,y=0,g=t.querySelector("#pose"),u=t.querySelector("#spin");function v(){d&&!l&&!document.hidden&&(l=requestAnimationFrame(b))}function b(S){if(l=0,!Dr||!d||!e.isConnected||!e.closest("dialog[open]"))return;let A=e.clientWidth,T=e.clientHeight;if(!A||!T)return;(A!==m||T!==y)&&(m=A,y=T,Dr.resize(m,y,Math.min(devicePixelRatio,1.7))),!i&&f&&(h+=Math.min((S-f)/1e3,.09)),f=S;let R=s[a];Dr.draw(R,i?o[a]:h/So[R]%1,c,8,1,!1,h),e.classList.add("live"),i||v()}oi.setAttribute("aria-label","Drag to turn the dragon"),oi.onpointerdown=S=>{oi.setPointerCapture(S.pointerId),p=S.clientX},oi.onpointermove=S=>{oi.hasPointerCapture(S.pointerId)&&(c-=(S.clientX-p)*.82,p=S.clientX,v())},e.append(oi),t.hidden=!1,g.onclick=()=>{a=(a+1)%s.length,h=f=0,g.textContent=["Idle","Walk","Flight","Strike"][a]+"  \u203A",v()},g.textContent="Idle  \u203A",u.onclick=()=>{c=(c+45)%360,v()};let x=new ResizeObserver(v);x.observe(e),document.addEventListener("visibilitychange",v),Zf=()=>{d=!1,cancelAnimationFrame(l),x.disconnect(),document.removeEventListener("visibilitychange",v),oi.onpointerdown=oi.onpointermove=null,oi.remove(),e.classList.remove("live"),t.hidden=!0},v()}var Dr,oi,Zf,Yf=He(()=>{z0();fh();Dr=null,Zf=()=>{}});function W0(n,e){let t="all",i="",r="",s=0,o="",a="",c=!1,l=w=>n.querySelector("#"+w),h=w=>en(e.log(),w),f=w=>Jh(e.log(),w),d=w=>h(w)?Dt(w):Co(w),p=()=>e.log().seek||vt.find(w=>!h(w)&&Ht(w)&&f(w))||vt.find(w=>!h(w));function m(w,P=!1){Na(),e.prepare(),n.className=P?"album spread":"album",n.setAttribute("aria-label","Dragon Collection"),n.innerHTML=w,n.open?l(P?"allPages":"close").focus({preventScroll:!0}):n.showModal(),n.scrollTop=0}function y(w){let P=Ot[w],E=h(w),I=e.log().traces[w]||0,F=E?P.rarity:I?I+" / "+mr[w].length+" clues":Ht(w)?f(w)?"Trail open":"Unseen":"Resident";return'<button class="leaf grade'+P.tier+(E?"":" unknown")+'" data-page="'+w+'" aria-label="'+Co(w)+" \xB7 "+(E?Dt(w):"Unknown")+" \xB7 "+P.rarity+" \xB7 "+F+'"><span class="stamp">'+Qf(w)+H0(P)+"</span>"+ph(w)+"<b>"+(E?Dt(w):P.elements[0])+"</b><small>"+F+"</small></button>"}function g(){let w=r.toLowerCase().trim(),P=vt.filter(E=>{let I=Ot[E],F=h(E);return(!w||[Co(E),...I.elements,I.role,F?Dt(E):""].join(" ").toLowerCase().includes(w))&&(!i||I.tier===Number(i))&&(t==="all"||(t==="found"?F:t==="ready"?!F&&f(E):!F))});l("leaves").innerHTML=P.map(y).join("")||'<div class="noLeaves">No matching pages.<button id="clearFilter">Clear filters</button></div>',l("countResults").textContent=P.length+" "+(P.length===1?"page":"pages")}function u(w=!1){w&&(s=0,t="all",i=r="");let P=e.log(),E=Es(P),I=p(),F=P.cover||vt.find(h)||"ember",k=I?P.seek?"Resume "+Co(I):E?f(I)&&Ht(I)?"Follow a new trail":"Find another dragon":"Find your first dragon":"All 50 dragons found",z=I?E?Ht(I)?"Clues lead to a wild visitor.":"Make a memory on the island.":"Meet Embertail on the shore.":"Choose your journal cover.";o="",m(dh("Starfall Cay \xB7 "+E+" / "+vt.length,"Dragon Collection")+'<div class="collectionBody"><div class="meter"><i style="width:'+E*100/vt.length+'%"></i></div><button id="suggestion" data-open="'+(I||F)+'">'+ph(F)+"<span><b>"+k+"</b><em>"+z+"</em></span>"+yt("next")+'</button><div class="sieves"><select id="shelf" aria-label="Discovery status">'+[["all","All pages"],["ready","Available"],["found","Discovered"],["new","Missing"]].map(([X,ne])=>'<option value="'+X+'">'+ne+"</option>").join("")+'</select><select id="grades" aria-label="Rarity"><option value="">All rarities</option>'+Bo.map((X,ne)=>'<option value="'+ne+'">'+X+"</option>").join("")+'</select></div><div class="findBar"><input id="lookUp" type="search" placeholder="Name, role or element" aria-label="Search by known name, role or element" autocomplete="off"><small id="countResults" aria-live="polite"></small></div><div id="leaves"></div></div>');let B=l("shelf"),q=l("grades"),Z=l("lookUp");B.value=t,q.value=i,Z.value=r,B.onchange=()=>{t=B.value,g()},q.onchange=()=>{i=q.value,g()},Z.oninput=()=>{r=Z.value,g()},g(),n.scrollTop=s}let v=0;function b(){l("leaves")&&(s=n.scrollTop),e.log().charts||e.event("stargaze");let w=e.log().charts;m(dh(Xi.filter((P,E)=>pr(w,E)).length+" / 13 patterns","Star charts",!0)+'<div class="maps"><p>Find each group, then match dragons to their field notes. A chart opens every week and stays open. Light it to decorate the night sky.</p><div class="chartList">'+Xi.map((P,E)=>{let I=$a(w,E),F=pr(w,E),k=F?w.active===E?"In the sky":"Lit":I?"In "+I+(I===1?" day":" days"):P.every(h)?"Solve chart":P.filter(h).length+" / "+P.length+" found";return'<button data-map="'+E+'" class="'+(F?"lit":I?"future":"")+'">'+Bh(E)+"<b>"+ja[E]+"</b><small>"+k+"</small></button>"}).join("")+"</div></div>",!0)}function x(w,P=""){v=w;let E=e.log().charts,I=Xi[w],F=$a(E,w),k=pr(E,w),z=I.find(ne=>!h(ne)),B=Ka(E,w),q=!F&&!k&&!z,Z=k?"Every star shines. Choose this pattern to see it on a clear night.":z?"Discover the missing dragons first. Tap a silhouette for its trail.":F?"Your dragons are ready. Come back when this chart opens.":"Which dragon matches this field note?",X=k?"Chart complete":F?"Opens in "+F+(F===1?" day":" days"):z?"On the trail":"Star "+((E.lights[w]||0)+1)+" / "+I.length;m(dh("Week "+(w+1)+" \xB7 "+X,ja[w],!0)+'<section class="folio puzzle"><div class="front"><div class="previewChart">'+Bh(w)+'</div><button class="wide" id="backMaps">All star charts</button></div><div class="facts"><p>'+Z+"</p>"+(q?'<p class="question">'+il(B)+"</p>":"")+'<div id="answer" role="status">'+P+"</div>"+(k?'<button class="gold wide" id="wearStars">'+yt("night")+(E.active===w?"Take down pattern":"Show at night")+"</button>":"")+'<div class="matches">'+I.map(ne=>"<button "+(q?"data-answer":"data-linked")+'="'+ne+'">'+G0(ne,h(ne))+"<span>"+d(ne)+"</span></button>").join("")+"</div></div></section>",!0)}function S(w){let P=e.log();if(!Ht(w.id)){let[E,I,F]=Zn[w.id];return Dt(w.id)+" \xB7 "+(P.book[w.id]?"":"Feed "+Cs[E]+" \xB7 ")+Rs[F]+" \xB7 "+(I==="fly"?"Fly":"Play")}return Dt(w.host)+" \xB7 "+Rs[w.sky]+" \xB7 "+(w.action==="fly"?"Fly":"Play")}function A(w){let P=e.log(),E=ci({...P,seek:w});if(!E)return"";let I=E.clue||qi(E.id,P),F=jh(P,w).length-1;return'<section class="clue"><small>'+(F?Co(E.id)+" first \xB7 "+F+(F===1?" step":" steps")+" to "+Co(w):Ht(E.id)?"Clue "+(E.step+1)+" of "+E.steps:"Island memory")+"</small><p>"+I+'</p><button id="tip" aria-expanded="'+c+'">'+(c?S(E):"Show exact steps")+"</button></section>"}function T(w,P){let E=e.log(),I=Es(E),F=h(w)?E.seek:w;a=F||"";let k="";if(F){let z=ci({...E,seek:F});k='<button id="follow" class="gold wide">'+yt("compass")+(h(w)?"Continue to ":Ht(z.id)?"Follow ":"Visit ")+Dt(z.host)+"</button>"}else P&&I<vt.length&&(k='<button id="moreTrails" class="gold wide">'+yt("journal")+"Choose next trail</button>");return!h(w)&&w===E.seek&&(k+='<button id="stopTrail" class="wide">Stop tracking</button>'),h(w)&&(k+='<button id="useCover" class="wide '+(k?"":"gold")+'">'+yt("journal")+(E.cover===w?"Remove journal cover":"Use as journal cover")+"</button>"),k}function R(w,P=!1){if(!vt.includes(w))return;l("leaves")&&(s=n.scrollTop);let E=e.log(),I=Ot[w],F=h(w),k=Es(E);c=!1,o=w;let z=P?k===vt.length?"Collection complete!":"New discovery \xB7 "+k+" / "+vt.length:"N\xBA "+Qf(w)+" \xB7 "+I.rarity,B=Ht(w)?'<div class="related"><small>Linked pages</small>'+I.parents.map(he=>'<button data-linked="'+he+'">'+G0(he,h(he))+d(he)+"</button>").join("")+"</div>":"",q='<div class="exhibit grade'+I.tier+(F?"":" unknown")+(P?" reveal":"")+'"><div class="specArt" id="specArt">'+ph(w)+'</div><div class="ribbon">'+H0(I)+" "+I.rarity+"</div></div>",Z='<div class="affinities">'+I.elements.join(" \xB7 ")+" <i></i> "+I.role+"</div>",X=F?'<div class="dataSheet"><p>'+il(w)+"</p><div><small>Skill</small><b>"+I.skill+"</b></div><div><small>Trait</small><b>"+I.trait+" \xB7 +"+I.traitBonus+" "+I.traitStat+"</b></div><h3>"+I.passive+"</h3><p>"+I.effect+'</p><p class="aside">Collection profile \xB7 Your battle team stays the same.</p></div>':"",ne=h(w)?E.seek:w,fe=!F&&Ht(w)?"Unknown dragon":Dt(w);m(dh(z,fe,!0)+'<div class="folio" '+(P?'data-revealed="'+w+'"':"")+'><div class="front">'+q+Z+(F?'<div id="motionRow" hidden><button id="pose">Idle</button><button id="spin">Turn</button></div>':"")+'</div><div class="facts">'+(ne?A(ne):"")+T(w,P)+(!F&&Ht(w)&&!f(w)?'<p class="linkHint">'+eb(w)+"</p>":"")+X+B+"</div></div>",!0),F&&V0(w,l("specArt"),l("motionRow"),e.low(),e.graphics())}function M(w){R(w,!0)}function _(w){let{id:P,dataset:E}=w;if(P==="collection"||P==="clearFilter"||P==="moreTrails")return u(!0),!0;if(!n.open||!n.classList.contains("album"))return!1;if(P==="skyMaps"||P==="backMaps")b();else if(E.map!==void 0)x(Number(E.map));else if(E.answer){let I=e.log().charts;Ka(I,v)===E.answer?(e.event("identify",v,E.answer),e.chime(),x(v,Dt(E.answer)+" \xB7 Star lit!")):l("answer").textContent=Dt(E.answer)+" \xB7 "+il(E.answer)+" Try again."}else if(P==="wearStars"){let I=e.log().charts.active!==v;e.event("display",I?v:null),I?e.night(ja[v]):x(v)}else if(E.page||E.linked||E.open)R(E.page||E.linked||E.open);else if(P==="allPages")u();else if(P==="tip")c=!c,l("tip").setAttribute("aria-expanded",String(c)),l("tip").textContent=c?S(ci({...e.log(),seek:a})):"Show exact steps";else if(P==="follow"){let I=ci({...e.log(),seek:a});I?(e.event("seek",a),e.visit(I.host)):u()}else if(P==="stopTrail")e.event("seek",null),e.update(),u();else if(P==="useCover")e.event("cover",e.log().cover===o?null:o),e.update(),l("useCover").innerHTML=yt("journal")+(e.log().cover?"Remove journal cover":"Use as journal cover");else return!1;return!0}return{grid:u,detail:R,input:_,success:M}}var Qf,H0,ph,Co,dh,eb,G0,X0=He(()=>{Vh();Oh();Oo();zo();Qh();nl();Kh();rl();ou();Yf();Qf=n=>String(Ot[n].no).padStart(2,"0"),H0=n=>'<span class="stars" aria-hidden="true">'+"\u2726".repeat(n.tier+1)+"</span>",ph=n=>'<img class="specimen" src="../lab/bloodline/'+n+'.webp" alt="" draggable="false">',Co=n=>"Page "+Qf(n),dh=(n,e,t=!1)=>'<section class="panelhead">'+(t?Qn("allPages","back","All pages"):"")+"<div><small>"+n+"</small><h2>"+e+"</h2></div>"+(t?"":Qn("skyMaps","night","Star charts"))+Qn("close","close","Close collection")+"</section>",eb=n=>Ht(n)?Ot[n].hint:Zn[n][3],G0=(n,e)=>'<span class="cameo '+(e?"":"unknown")+'">'+ph(n)+"</span>"});var q0,Z0=He(()=>{q0={width:198,height:170,floor:148,size:166,ids:["ember","brook","fern","voltclaw","ashdrift","cinderwing","duskfire","nightveil","wraith","nightbolt","umbra"],frames:{idle:10,walk:12,flight:12,sleep:6,strike:10,play:10}}});function Y0(n){let e=new jn(1,1,{count:2,samples:2,resolveDepthBuffer:!1}),[t,i]=e.textures;i.generateMipmaps=!0,i.minFilter=Fi;let r={base:{value:t},mask:{value:i},stepUV:{value:new ze},lod:{value:0}},s=new fn({uniforms:r,depthTest:!1,depthWrite:!1,blending:vi,vertexShader:`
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
    `}),o=new Qe(new sr(2,2),s);return o.frustumCulled=!1,{render(a,c,l,h,f){e.setSize(l,h),n.setRenderTarget(e),n.render(a,c),n.setRenderTarget(null);let d=2.15*f;r.stepUV.value.set(d/l,d/h),r.lod.value=Math.max(0,Math.log2(3.7*d)),n.render(o,c)},dispose(){o.geometry.dispose(),s.dispose(),e.dispose()}}}function Q0(n,e){let t=new Map,i=document.createElement("canvas"),r=i.getContext("2d");function s(a,c,l,h,f,d){let p=Math.min(6,Math.max(1.5,Math.round(4.3/d)*.5)),m=[c,l,h,f,p].join("/"),y=t.get(m);if(y)return t.delete(m),t.set(m,y),y;let g=Math.ceil(p*3.5),u=document.createElement("canvas");u.width=n+2*g,u.height=e+2*g,i.width!==u.width&&(i.width=u.width,i.height=u.height),r.globalCompositeOperation="source-over",r.clearRect(0,0,i.width,i.height);for(let x=0;x<16;x++){let S=x*Math.PI/8;r.drawImage(a,l*n,h*e,n,e,g+p*Math.cos(S),g+p*Math.sin(S),n,e)}r.globalCompositeOperation="source-in",r.fillStyle=f,r.fillRect(0,0,i.width,i.height);let v=u.getContext("2d");v.shadowColor=f,v.shadowBlur=p*2.5,v.drawImage(i,0,0);let b={image:u,pad:g};if(t.size>=64){let x=t.keys().next().value;t.get(x).image.width=0,t.delete(x)}return t.set(m,b),b}function o(){for(let{image:a}of t.values())a.width=0;t.clear(),i.width=0}return{get:s,clear:o}}var J0=He(()=>{En()});function nb(n){return new fn({side:ft,vertexColors:!0,uniforms:{sleeping:{value:!1},joints:{value:new Float32Array(Jf*16)},facing:{value:1},rim:{value:new at}},vertexShader:`
      uniform bool sleeping;
      uniform mat4 joints[${Jf}];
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
    `})}function ib(n){let e=l=>n.root.getObjectByName(l),t=e("Head"),i=e("Tail swivel"),r=e("Breast and neck"),s=e("Neck"),o=[e("Left wing"),e("Right wing")],a=[e("Left eyelid"),e("Right eyelid")],c=["Front L","Front R","Hind L","Hind R"].map((l,h)=>{let f=e(l+" upper"),d=e(l+" shank"),p=e(l+" paw"),{x:m,y}=d.position,{x:g,y:u}=p.position,v=Math.hypot(m,y),b=Math.hypot(g,u),x=m+g+(h<2?.5:.22);return S=>{f.position.y=h<2?2.048:1.89;let A=y+u+S,T=Math.hypot(x,A),R=Math.atan2(A,x)-Math.acos(Math.min(1,Math.max(-1,(v*v+T*T-b*b)/(2*v*T)))),M=Math.atan2(A-v*Math.sin(R),x-v*Math.cos(R));f.rotation.z=R-Math.atan2(y,m),d.rotation.z=M-Math.atan2(u,g)-f.rotation.z,p.rotation.z=-f.rotation.z-d.rotation.z}});return({pose:l,p:h})=>{let f=l==="play"?"strike":l==="sleep"?"idle":l;n.root.position.y=0,n.pose(f,So[f]*h,h);let d=Math.sin(Math.PI*2*h);if(l==="flight"){let p=.26*(Math.sin(2*Math.PI*h-.3)-1);o[0].rotation.x-=p,o[1].rotation.x+=p}else if(l==="sleep"){let p=.77-.021*d;n.root.position.y=-p;for(let m of c)m(p);r.scale.y*=.81,s.position.y-=.31,t.rotation.z=-.73+.032*d,t.rotation.y=-.34+.023*d;for(let m of a)m.scale.y=.19;for(let m of o)m.rotation.z+=.14;i.rotation.z+=.16}else if(l==="play"){let p=Math.sin(Math.PI*h)**2;t.rotation.z+=.42*p,t.rotation.y-=.18*p,o.forEach((m,y)=>{m.rotation.x+=(y?1:-1)*.34*p*Math.sin(Math.PI*4*h)}),i.rotation.z-=.18*p}}}function rb(n){let e=uh(n,!0),t=ib(e),i=[],r=0,s=0;if(e.root.traverseVisible(y=>{if(!(y instanceof Qe))return;i.push(y);let g=y.geometry,u=g.attributes.position.count;r+=u,s+=g.index?.count??u}),i.length>Jf)throw Error("Too many animated parts in "+n);let o=new pt,a=new Nt(new Float32Array(3*r),3),c=new Nt(new Float32Array(3*r),3),l=new Nt(new Float32Array(3*r),3),h=new Nt(new Uint8Array(2*r),2),f=new(r>=65536?Uint32Array:Uint16Array)(s),d=new pt,p=0,m=0;return i.forEach((y,g)=>{let u=y.geometry,v=u.attributes,b=v.position.count;a.array.set(v.position.array,p*3),c.array.set(v.normal.array,p*3),l.array.set(v.color.array,p*3);let x=y.material,S=y.name.startsWith("Amber iris")?1:x.isMeshStandardMaterial?x.roughness<.45?19:3:0;for(let A=0;A<b;A++)h.setXY(p+A,g,S);for(let A=0;A<(u.index?.count??b);A++)f[m++]=p+(u.index?u.index.getX(A):A);p+=b,y.geometry=d}),o.setAttribute("position",a),o.setAttribute("normal",c),o.setAttribute("color",l),o.setAttribute("pivot",h),o.setIndex(new Nt(f,1)),{geo:o,pose(y,g){t(y),e.root.updateMatrixWorld(!0);for(let u=0;u<i.length;u++)i[u].matrixWorld.toArray(g,u*16)}}}function sb(n,e=!1,t=!1){let i={alpha:!0,antialias:e,depth:e,powerPreference:"low-power",preserveDrawingBuffer:!0},r=n.getContext("webgl2",i);if(!r)throw Error("WebGL2 unavailable");if(t){let y=r.getExtension("WEBGL_debug_renderer_info");if(y&&/swiftshader|llvmpipe|software rasterizer/i.test(r.getParameter(y.UNMASKED_RENDERER_WEBGL)))throw r.getExtension("WEBGL_lose_context")?.loseContext(),Error("Use the baked poses on software graphics")}let s=new mo({canvas:n,context:r,...i}),o=new or(0,1,1,0,.1,3e4);o.position.z=16e3;let a=new ts,c=e?null:Y0(s),l=new Map,h=[],f=new ct,d=new ct().makeRotationX(15*j0);function p(y,g,u,v){let b=Math.round(y*u),x=Math.round(g*u);(n.width!==b||n.height!==x)&&s.setSize(b,x,!1),o.top=g,o.right=y,o.updateProjectionMatrix();for(let S=v.length;S<h.length;S++)h[S].visible=!1;v.forEach((S,A)=>{let{id:T,dir:R,tilt:M=0,x:_,y:w}=S;l.has(T)||l.set(T,rb(T));let P=l.get(T),E=h[A];E||(E=new Qe(P.geo,nb(e)),E.frustumCulled=!1,E.matrixAutoUpdate=!1,a.add(E),h.push(E)),E.visible=!0,E.geometry=P.geo;let I=E.material.uniforms;if(I.facing.value=R,I.sleeping.value=S.pose==="sleep",S.highlight){let k=parseInt(S.highlight.slice(1),16);I.rim.value.set((k>>16)/255,(k>>8&255)/255,(k&255)/255,1)}else I.rim.value.set(0,0,0,0);P.pose(S,I.joints.value);let F=S.w/tb;E.matrix.makeRotationZ(-M).multiply(f.makeScale(R*F,F,F)).multiply(d).multiply(f.makeRotationY(-27*j0)).setPosition(_,g-w,A*1024),E.matrixWorldNeedsUpdate=!0}),c?c.render(a,o,b,x,u):s.render(a,o)}function m(){c?.dispose();for(let y of h)y.material.dispose();for(let y of l.values())y.geo.dispose();h.length=0,l.clear(),a.clear(),s.dispose()}return{render:p,dispose:m}}async function ob(n){let e=n.getContext("2d");if(!e)throw Error("Expected a fresh canvas for sprites");let{width:t,height:i,floor:r,size:s,ids:o,frames:a}=q0,c={};await Promise.all(Object.entries(a).map(async([f,d])=>{let p=new Image;if(p.src="flock-"+f+".webp",await p.decode(),p.width!==t*Number(d)||p.height!==i*o.length)throw Error("Mismatched world sprite cells in "+f);c[f]=p}));let l=Q0(t,i);function h(f,d,p,m){(n.width!==Math.round(f*p)||n.height!==Math.round(d*p))&&(n.width=Math.round(f*p),n.height=Math.round(d*p)),e.resetTransform(),e.clearRect(0,0,n.width,n.height);let y=m.map(({id:g,pose:u,p:v,w:b,tilt:x=0,dir:S,x:A,y:T,highlight:R})=>{let M=o.indexOf(g);if(M===-1)throw Error("Unknown guest "+g);let _=Math.round((v-Math.floor(v))*a[u])%a[u],w=b/s,P=w*Math.cos(x),E=w*Math.sin(x),I=()=>e.setTransform(P*S*p,E*S*p,-E*p,P*p,A*p,T*p);if(R){let{image:F,pad:k}=l.get(c[u],u,_,M,R,w);I(),e.drawImage(F,-t/2-k,-r-k)}return{at:I,pose:u,row:M,col:_}});for(let{at:g,pose:u,row:v,col:b}of y)g(),e.drawImage(c[u],b*t,v*i,t,i,-t/2,-r,t,i)}return{render:h,dispose(){l.clear();for(let f of Object.values(c))f.removeAttribute("src")}}}async function $0(n,e,t=!1){return e?ob(n):sb(n,!1,t)}var j0,tb,Jf,K0=He(()=>{En();Xf();fh();Z0();J0();j0=Math.PI/180,tb=6.45,Jf=32});function ab(n,e,t){let i=n.createGain();i.gain.value=0,i.gain.setTargetAtTime(.85,n.currentTime,.023),i.connect(n.destination);let r=n.createBuffer(1,Math.ceil(n.sampleRate*2.7),n.sampleRate),s=r.getChannelData(0);for(let S=0;S<s.length;S++)s[S]=Math.random()*2-1;let o=n.createStereoPanner?.(),a=n.createStereoPanner?.();o&&a&&(o.pan.value=-.68,a.pan.value=.68,o.connect(i),a.connect(i));let c=[];function l(S){let A=n.createBufferSource(),T=n.createBiquadFilter(),R=n.createBiquadFilter(),M=n.createGain();if(A.buffer=r,A.loop=!0,T.type="highpass",T.frequency.value=S?96:460,R.type="lowpass",R.frequency.value=S<0?820:S>0?1130:4400,T.Q.value=R.Q.value=.58,M.gain.value=S?.036:t*.037,A.connect(T).connect(R).connect(M).connect((S<0?o:S>0?a:null)??i),A.start(0,fr(0,2.6)),c.push(A),S){let _=n.createOscillator(),w=n.createGain();_.frequency.value=S<0?.11:.076,w.gain.value=S*.022,_.connect(w).connect(M.gain),_.start(),c.push(_)}return M.gain}l(-1),l(1);let h=l(0);function f(S,A,T,R,M,_="sine",w=i,P=.012){let E=n.currentTime+T,I=n.createGain();I.gain.setValueAtTime(0,E),I.gain.linearRampToValueAtTime(M,E+P),I.gain.exponentialRampToValueAtTime(M*.001,E+R),I.connect(w);function F(k){k.setValueAtTime(S,E),k.exponentialRampToValueAtTime(A,E+R*.61)}if(_==="air"){let k=n.createBufferSource(),z=n.createBiquadFilter();z.type="bandpass",z.Q.value=.78,F(z.frequency),k.buffer=r,k.connect(z).connect(I),k.start(E,fr(0,1.7)),k.stop(E+R)}else{let k=n.createOscillator();k.type=_,F(k.frequency),k.connect(I),k.start(E),k.stop(E+R)}}function d(S,A,T,R,M){f(S*1.004,S,A,T,R,"sine",M),f(S*2.02,S*2,A,T*.43,R*.21,"sine",M)}let p=n.currentTime+fr(1.2,3.8),m=n.currentTime+fr(11,23),y=-1,g=-1,u=-1;function v(S,A){let T=n.currentTime;if(A!==t&&(t=A,h.setTargetAtTime(A*.037,T,.38)),T>=p){let R=Math.random()<.5?o:a,M=(1-.72*A)*.011;if(S>.55){let _=fr(2700,3250);for(let w=0;w<6;w++)f(_,_*1.04,w*.068+(w>=3?.17:0),.062,M*.42,"sine",R)}else{let _=fr(1240,1690);f(_,_*1.56,0,.19,M,"sine",R,.055),f(_*1.31,_*.78,.174,.22,M*.86,"sine",R,.034),Math.random()<.55&&f(_*.9,_*1.2,.53,.17,M*.49,"sine",R,.04)}p=T+fr(4,11)+t*6}T>=m&&T-g>2&&T-u>2&&((S>.55?[494,740,587]:[587,880,659]).forEach((M,_)=>d(M,_*fr(.28,.44),1.65,.016-_*.002,_===1?a:o)),m=T+fr(21,44))}function b(S,A){let T=n.currentTime;if(S==="tap"){if(T-y<.075)return;y=T,f(620,815,0,.097,.075);return}let[R,M,_]=eg[A]||eg.ember;if(S==="friend"||S==="memory"||S==="beacon"){if(T-u<.35)return;u=T,(S==="beacon"?[294,440,587,740,880,1175]:S==="memory"?[R,M,_,_*1.5]:[R,M,_]).forEach((P,E)=>d(P,.06+E*.136,.85,.094-E*.006));return}if(!(T-g<.092))if(g=T,S==="fly"){for(let w of[0,.36,.73])f(260,1640,w,.39,.17,"air",i,.132);d(M,.16,.42,.065),d(_,.42,.6,.075)}else if(S==="feed"){for(let w of[0,.14])f(325,130,w,.125,.087,"triangle"),f(1130,470,w,.1,.085,"air");f(R,M,.32,.28,.081)}else{let w=A==="voltclaw"||A==="nightbolt",P=A==="nightveil"||A==="wraith"||A==="umbra",E=w?.081:P?.15:.116;(S==="play"?[M,R,_,_*1.5]:[R,M,_]).forEach((F,k)=>{f(F*(w?1.23:.935),F,k*E,E*2.5,.088,P?"sine":"triangle"),f(F*2,F*2.03,k*E,E*2.1,.023)}),P?f(_*.5,_*.5,.15,.59,.06,"sine",i,.093):A==="brook"?f(R,R*2,.24,.18,.066):A==="fern"?f(490,170,.09,.21,.14,"air"):f(400,w?3300:1400,0,.36,.082,"air",i,.052)}}function x(){let S=n.currentTime;i.gain.setTargetAtTime(0,S,.003);for(let A of c)A.stop(S+.025);setTimeout(()=>i.disconnect(),33)}return{weather:v,play:b,hush:x}}function ng(){let n,e,t=0,i=0,r=!1;function s(l){if(!r)try{if(!l){if(!e)return;e.hush(),e=void 0;let h=n;setTimeout(()=>{!e&&h?.state==="running"&&h.suspend().catch(()=>{})},35);return}if(!n||n.state==="closed"){let h=window.AudioContext||window.webkitAudioContext;if(!h)return;n=new h,e=void 0}n.state!=="running"&&n.resume().catch(()=>{}),e??(e=ab(n,t,i))}catch{e=void 0}}function o(l,h){t=tg(l),i=tg(h),n?.state==="running"&&e?.weather(t,i)}function a(l,h="ember"){n?.state==="running"&&e?.play(l,h)}function c(){if(r)return;s(!1),r=!0;let l=n;n=void 0,l&&l.state!=="closed"&&setTimeout(()=>l.close().catch(()=>{}),39)}return{enable:s,weather:o,play:a,dispose:c}}var eg,tg,fr,ig=He(()=>{eg={ember:[294,440,587],brook:[440,494,659],fern:[196,294,247],voltclaw:[587,880,740],ashdrift:[330,294,440],cinderwing:[392,494,784],duskfire:[220,165,330],nightveil:[247,370,294],wraith:[370,659,494],nightbolt:[494,370,740],umbra:[147,294,220]},tg=n=>Math.min(1,Math.max(0,n||0)),fr=(n,e)=>n+(e-n)*Math.random()});function Ei(n,e,t,i,r,s){return Object.freeze({id:n,x:e,y:t,w:i,dir:r,kind:s})}function lg(n,e){n.pose="play",n.p=e;let t=ps(yh*xh((e-.14)/.73))**2;n.lift=n.w*.103*t,n.tilt=-n.dir*.068*ps(Ua*e)*t,n.status="Playing"}function cb(n,e,t){let i=gs[n],[r,s,o,a,c,l,h,f]=gh[n],d=ms((e+s)/r)*r,p=ag.has(i.id),m={...i,pose:"idle",p:ms(e/3+n*.382),lift:0,tilt:0,status:t?p?"On night watch":"Resting":h};function y(g,u,v,b,x,S){let A=xh((d-g)/u),T=ys(A);m.x+=i.dir*Hn(v,b,T),m.y+=Hn(x,S,T)+l*.5*ps(yh*T),m.dir=i.dir*Math.sign(b-v),A>0&&A<1&&(m.pose="walk",m.p=ms(T*og(1,Math.round(Math.abs(b-v)/(.178*i.w)))),m.status=f)}if(d<8+c){y(.3+c,1.55,0,o,0,l);let g=d-(3.1+c);g>=0&&g<1.2&&lg(m,g/1.2)}else if(d<r-4){y(8.32+c,3.5,o,-a,l,-l*.5);let g=13.1+c;(t?!p:(jf((e+s)/r)+n)%4===0)&&d>=g&&d<r-5&&(m.pose="sleep",m.p=ms((d-g)/4),m.status="Napping")}else y(r-3.8,2.25,-a,0,-l*.5,0);return m}function sg(n,e,t,i,r=1){let s=gs[e],[,,,,,,,,o,a,c]=gh[e],l=ps(yh*t)**2,h=ys(Ro(t,1-t)*4)*r,f=l**.78,d=ms(i/1.35);n.x=Hn(n.x,s.x+a*f,h),n.y=Hn(n.y,s.y+f*(20+24*ps(Ua*t)),h),n.lift=Hn(n.lift,f*(c+20+24*ps(Ua*t)+5*lb(Ua*d)),h),n.tilt=Hn(n.tilt,-Math.sign(a)*.138*ps(Ua*t)*f,h),n.dir=Math.sign(a)*(t<.5?1:-1),n.pose="flight",n.p=d,n.status=o}function hb(n,e){let t=n[6];if(t.lift<25)return;let i=ys((t.lift-25)/128);for(let r=0;r<4;r++){let s=n[r],o=Math.sign(gs[r].x);s.x=Hn(s.x,o*(r===1||r===2?202:338),i),r!==e&&i>0&&i<1&&s.pose!=="play"&&(s.pose="walk",s.p=ms(3*i),s.dir=o*(t.dir===1?1:-1),s.status="Following the flock")}}function mh(n){let e=jf((n-6)/19),t=n-6-e*19;return{index:t<cg?ub[(e%11+11)%11]:-1,seconds:t}}function db(n,e,t){let{age:i,duration:r}=e,s=Ro(.95,r*.21),o=l=>{let{index:h}=mh(l);return h!==-1&&h!==t?s:0},a=o(n-i),c=r-o(n-i+r);return{phase:xh((i-a)/(c-a)),remaining:i<a?1-ys(i/a):i>c?ys((i-c)/(r-c)):0}}function hg(n,e={}){Number.isFinite(n)||(n=0);let{night:t=!1,rain:i=!1,low:r=!1,action:s}=e,o=s&&fb.has(s.pose)&&Number.isFinite(s.age)&&Number.isFinite(s.duration)&&s.age>=0&&s.age<s.duration?gs.findIndex(f=>f.id===s.id):-1,{index:a,seconds:c}=mh(n),l=o>=0&&s.pose==="flight"?db(n,s,o):null,h=gs.map((f,d)=>{if(r){let S=o===d?s.pose:t&&!ag.has(f.id)?"sleep":"idle",A={idle:0,sleep:.18,play:.41,strike:.59,flight:.88}[S],R={idle:i?rg[f.id]:t?"On night watch":gh[d][6],sleep:"Napping",play:"Playing",strike:"Practising",flight:gh[d][8]}[S];return{...f,pose:S,p:A,status:R,lift:0,tilt:0}}let p=cb(d,n,t);if(i&&p.pose==="idle"&&(p.status=rg[f.id]),d===a){let S=l&&d!==o?l.remaining:1;S>0&&sg(p,d,c/cg,c,S)}if(o!==d)return p;if(l)return l.remaining>0?p.status=l.phase===0?"Taking off":"Landing":sg(p,d,l.phase,s.age),p;let m=n-s.age,y=mh(m).index===d||mh(m+s.duration).index===d,g=y?0:ys(Ro(s.age,s.duration-s.age)/Ro(.58,s.duration*.35)),u=s.from;!y&&u?.id===f.id&&u.pose!=="flight"&&Number.isFinite(u.x)&&Number.isFinite(u.y)&&(p.x=Hn(p.x,u.x,g),p.y=Hn(p.y,u.y,g),(u.dir===1||u.dir===-1)&&(p.dir=u.dir));let v=s.age/s.duration,b=p.lift*(1-g),x=p.tilt*(1-g);return s.pose==="play"?(lg(p,v),p.lift+=b,p.tilt+=x):(p.lift=b,p.tilt=x,p.pose=s.pose,p.p=s.pose==="sleep"?ms(s.age/4):v,p.status=s.pose==="sleep"?"Napping":"Practising"),p});if(!r&&o>=0){let f=s.from,d=h[o];if(f?.id===d.id&&(f.pose==="flight"||f.lift>0)&&[f.x,f.y,f.lift,f.tilt].every(Number.isFinite)){let p=ys(s.age/Ro(.78,s.duration*.65));d.x=Hn(f.x,d.x,p),d.y=Hn(f.y,d.y,p),d.lift=Hn(f.lift,d.lift,p),d.tilt=Hn(f.tilt,d.tilt,p)}}return hb(h,o),h}var gs,gh,ps,lb,yh,Ro,og,jf,ms,Hn,xh,ys,Ua,ag,rg,ub,cg,fb,ug=He(()=>{gs=Object.freeze([Ei("ashdrift",-310,-42,130,1,"fire"),Ei("cinderwing",-105,-64,149,-1,"fire"),Ei("brook",109,-69,158,1,"tide"),Ei("nightveil",312,-43,133,-1,"star"),Ei("fern",-221,100,164,1,"grove"),Ei("voltclaw",221,102,163,-1,"star"),Ei("ember",0,155,234,1,"fire"),Ei("duskfire",-329,241,152,1,"fire"),Ei("nightbolt",332,242,153,-1,"star"),Ei("wraith",-145,315,149,-1,"tide"),Ei("umbra",148,322,180,1,"star")]),gh=[[31,1,32,17,0,4,"Watching the embers","Following sparks","Riding the smoke",-55,46],[31,1,26,20,.6,6,"Warming up","Exploring","Circling the falls",91,150],[37,17,24,25,.6,2,"Listening to water","Following ripples","Skimming the pool",-91,149],[37,17,32,16,0,7,"On lookout","Patrolling","Gliding over the reef",69,42],[29,7,16,33,0,-4,"Sunbathing","Foraging","Gliding over flowers",14,28],[29,7,16,33,.6,-2,"Gathering sparks","Chasing sparks","Darting about",-20,27],[24,0,16,16,.3,-8,"Watching the flock","Exploring","Soaring over the pool",15,283],[33,11,18,20,.6,8,"Basking","Searching the shore","Riding a thermal",-145,22],[41,26,15,16,0,10,"On lookout","Patrolling","Banking by the shore",134,26],[33,11,18,42,0,-8,"Daydreaming","Following the mist","Drifting on a breeze",-24,44],[41,26,14,39,.6,-8,"Watching the tide","Inspecting the beach","Surveying the bay",22,44]],{sin:ps,cos:lb,PI:yh,min:Ro,max:og,floor:jf}=Math,ms=n=>n-jf(n),Hn=(n,e,t)=>n+(e-n)*t,xh=n=>Ro(1,og(0,n)),ys=n=>{let e=xh(n);return e*e*(3-2*e)},Ua=2*yh,ag=new Set(["nightveil","nightbolt","umbra","wraith"]),rg={ashdrift:"Watching the mist",cinderwing:"Chasing steam",brook:"Catching raindrops",nightveil:"Listening to rain",fern:"Drinking from leaves",voltclaw:"Watching the storm",ember:"Keeping warm",duskfire:"Warming up",nightbolt:"Listening for thunder",wraith:"Blending into mist",umbra:"Watching the clouds"};ub=[2,7,5,1,10,0,6,8,4,3,9],cg=8.1,fb=new Set(["flight","play","sleep","strike"])});function Lo(n,e){let t=e>n,i=Math.max(.145,Math.min((n-8)/1470,(e-(t?148:72))/1110)),r=Math.max(i,Math.min(n/(t?1150:1390),t?e/1300:(e-76)/925));return{fit:i,start:r,max:Math.max(1.65,Math.min(n,e)/245),x:n*.5,y:e*(t?.48:.47)}}function xs(n,e,t,i=!1){let r=Lo(e,t),s=Mn(n.z,r.fit,r.max),o=Math.max(0,810-e*.38/s),a=Math.max(0,665-t*.3/s);return{x:Mn(n.x,-o,o),y:Mn(n.y,-a,a),z:s}}function fg(n,e){let t=new Map,i=!1,r,s,o,a,c=([p,m])=>Math.max(12,Math.hypot(p.x-m.x,p.y-m.y)),l=([p,m])=>m?{x:(p.x+m.x)/2,y:(p.y+m.y)/2}:p;function h(){o=[...t.values()],r=l(o),s={...e.camera()}}let f=p=>({x:p.clientX,y:p.clientY});n.addEventListener("pointerdown",p=>{p.button===0&&(t.size||(i=!1,a=p.target.closest("button"),e.unlock()),t.set(p.pointerId,f(p)),t.size>1&&(i=!0),n.setPointerCapture(p.pointerId),h())}),n.addEventListener("pointermove",p=>{if(!t.has(p.pointerId))return;t.set(p.pointerId,f(p));let m=[...t.values()],y=l(m),g=y.x-r.x,u=y.y-r.y;if(!i&&Math.hypot(g,u)<7)return;i=!0;let v=Lo(innerWidth,innerHeight),b=Mn(s.z*(m.length<2?1:c(m)/c(o)),v.fit,v.max);e.move({x:s.x+(r.x-v.x)/s.z-(y.x-v.x)/b,y:s.y+(r.y-v.y)/s.z-(y.y-v.y)/b,z:b})});function d(p){if(t.delete(p.pointerId)){if(p.type!=="pointerup"&&(i=!0),t.size){h();return}i||e.tap(a,p.clientX,p.clientY),a=null}}for(let p of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(p,d);n.addEventListener("click",p=>{!p.detail&&!p.pointerType&&p.target.closest("button")&&e.tap(p.target.closest("button"))}),n.addEventListener("wheel",p=>{p.preventDefault();let m=Lo(innerWidth,innerHeight),y=e.camera(),g=Mn(y.z*Math.exp(-p.deltaY*.0017),m.fit,m.max);e.move({x:y.x+(p.clientX-m.x)*(1/y.z-1/g),y:y.y+(p.clientY-m.y)*(1/y.z-1/g),z:g})},{passive:!1}),window.addEventListener("blur",()=>{i=!0,t.clear()})}var Mn,dg=He(()=>{Mn=(n,e,t)=>Math.max(e,Math.min(t,n))});var Po,$f,Kf=He(()=>{Po={fire:[-350,-196],tide:[350,-196],grove:[-468,95],star:[468,95]},$f={beach:[-113,415],west:[-489,221],east:[493,222]}});function et(n,e,t,i,r,s=1,o=i,a=0){n.fillStyle=r,n.globalAlpha=s,n.beginPath(),n.ellipse(e,t,i,o,a,0,Io),n.fill()}function Ln(n,e,t,i,r,s){if(s<.01)return;let o=n.createRadialGradient(e,t,0,e,t,i);o.addColorStop(0,r),o.addColorStop(.32,r+"9b"),o.addColorStop(1,r+"00"),n.globalAlpha=s,n.fillStyle=o,n.fillRect(e-i,t-i,i*2,i*2)}function Fr(n,e,t,i,r,s=_s){n.globalAlpha=r,n.fillStyle=s,n.beginPath(),n.moveTo(e,t-i*1.3),n.quadraticCurveTo(e+i*.09,t-i*.1,e+i,t),n.quadraticCurveTo(e+i*.09,t+i*.1,e,t+i*1.3),n.quadraticCurveTo(e-i*.09,t+i*.1,e-i,t),n.quadraticCurveTo(e-i*.09,t-i*.1,e,t-i*1.3),n.fill()}function nd(n,e,t,i,r,s,o,a,c){n.beginPath(),n.ellipse(e,t,i,r,0,o,a),n.globalAlpha=s,n.strokeStyle=Nr,n.lineWidth=c,n.stroke()}function gb(n,e,t){let{rain:i,night:r,dusk:s}=t;for(let o=0;o<2;o++){let a=o?-332:-432,c=o?-246:-350,l=o?53:38,h=o?68:47,f=.55*r+.24*s;Ln(n,0,c,h*1.23,"#46ffff",f*.66);for(let d=0;d<15;d++){let p=Sn(e*(.94+d%6*.095)+d*.418+o*.2),m=.6*p+.4*p*p,y=(d-7)/7.35,g=(l+(h-l)*m*m*(3-2*m))*y+1.7*Ze(p*4+d*.8),u=a+(c-a)*m,v=d%3===0?3.1:1.3,b=td(u-a,(18+8*Qt(d))*p+9);n.fillStyle=d%4===0?"#22fcd7":"#edffff",n.globalAlpha=Ze(p*Pn)*(.38+f*.46+i*.18),n.beginPath(),n.moveTo(g-y*3,u-b),n.lineTo(g+v,u-2),n.lineTo(g,u+2),n.lineTo(g-v,u-6),n.fill()}for(let d=0;d<12;d++){let p=(d-5.5)/5.7,m=Sn(e*.92+d*.737),y=(8+5*Ze(d*4.9))*(1+m);et(n,p*(h-6+m*8),c+2+Ze(d*1.8)*5-m*6,y,Nr,.56*Ze(Pn*m),y*.76)}for(let d=0;d<(i>.4?24:17);d++){let p=Sn(e*(.95+.6*Sn(d*.832))+d*.607),m=(Sn(d*.38)-.5)*1.76*(h+30*p),y=c+6-4*p*(1-p)*(13+16*Sn(d*.433));et(n,m,y,1.3+1.42*Sn(d*.47),"#f8ffff",.88*Ze(Pn*p))}}for(let o=0;o<4;o++){let a=Sn(e*.42+o*.25);nd(n,0,-228,28+82*a,7+29*a,(1-a)*.76,.38+a,.8*Pn+a*.2,1.6)}for(let o=0;o<(i>.08?20:5);o++){let a=Sn(o*.712+e*(o<5?.5:1.5)),c=87*Ze(o*12.27),l=-204+27*Qt(o*2.063);o<5?Fr(n,c,l,5*Ze(Pn*a),.86*Ze(Pn*a),Nr):nd(n,c,l,14*a,5*a,i*(1-a),0,Io,1.5)}}function vh(n,e,t,i,r){Ln(n,e,t,29,i,.18+r*.5),et(n,e,t,5.5,i,r*.92,5.8),et(n,e-1,t-1,3,_s,r*.93,4.2)}function yb(n,e,t,i){for(let[o,[a,c]]of Object.entries(Po)){if(!i(a,c,110,56))continue;let l=a>0?-1:1,h=mb[o],f=o==="fire"||o==="star"?48:o==="grove"?41:43;for(let p of[-1,1])vh(n,a+l*10+p*f,c+12-p*l*4,h,t);let d=.94+.05*Ze(e*4+a);Ln(n,a+l*11,c+13,41,h,(.23+t*.6)*d),t>.02&&(Ln(n,a+l*11,c+14,19,_s,t*.42),et(n,a+l*11,c+20,17,h,t*.38,4.1))}if(t>.01){for(let o of[-1,1])if(i(-468,52,115,60)&&(vh(n,-468+o*58+7,61-o*6,vs,t),vh(n,-468+o*79+2,30-o*8,"#ff9840",t)),i(0,380,82,95))for(let a of[330,441])vh(n,o*39,a,"#ffad3d",t)}i(344,-329,30,30)&&(Ln(n,344,-329,27,"#acffff",.24+t*.55),Fr(n,344,-332,11,.55+.44*Ze(e*2),Nr)),i(468,-89,46,46)&&(Ln(n,468,-89,42,"#ffbb32",.18+t*.38),Fr(n,482,-99,9,.59+.4*Ze(e*2+2)));let[r,s]=Po.fire;if(i(r,-310,92,140)){Ln(n,r+2,s-145,66,"#ffb11b",.22+.12*Ze(e*5)+.39*t),Ln(n,r+3,s-156,45,"#ff6620",.63*t),n.fillStyle="#fffab1",n.globalAlpha=.9,n.beginPath(),n.moveTo(r-5,s-123),n.bezierCurveTo(r-15,s-130,r+4,s-138,r+6*Ze(e*4.7),s-150-4*Ze(e*6)),n.quadraticCurveTo(r+22,s-119,r-5,s-123),n.fill();for(let o=0;o<9;o++){let a=Sn(o*.62+e*(.45+.14*Ze(o))),c=r+Ze(o*4)*32+a*18+7*Qt(e*3+o),l=s-155-a*87;et(n,c,l,1.8+Ze(o),"#ffdf42",Ze(Pn*a),4,-.4)}for(let o of[-53,53])Ln(n,-342+o,-226,14,"#ffd255",t*.72)}}function xb(n,e,t){for(let i of[-1,1]){let r=-308+6*Ze(e*1.5+i),s=-350+i*118+5*Qt(e*.69+i),o=-350+i*96;n.globalAlpha=1,n.strokeStyle="#834539",n.lineWidth=2,n.beginPath(),n.moveTo(o,-192),n.quadraticCurveTo(s,-215,s,r),n.stroke(),et(n,o,-191,10,"#633849",.62,4),et(n,o,-193,8,"#502c33",1,4),et(n,o,-195,7,vs,1,4),et(n,o,-198,5,"#9e3b20",1,5),et(n,o-1,-201,3,_s,.86,2),Ln(n,s,r,48,"#ff7a25",.4+.36*t),et(n,s,r,18,"#9d2626",1,21),et(n,s,r-1,16,"#fb5223",1,19),et(n,s,r-1,11,"#ffac23",1,19),et(n,s,r-1,6,"#ffde55",1,18);for(let c of[-1,1])et(n,s,r+c*19,11,"#812f27",1,4),et(n,s,r+c*19-2,10,vs,1,3),et(n,s-2,r+c*19-3,5,_s,.84,1.5);Fr(n,s,r,8,1);let a=s+3*Ze(e*2.4);et(n,a,r+29,3,"#d03826",1,7),et(n,a,r+34,2.8,vs)}}function vb(n,e){for(let t of[-1,1]){let i=344+t*119;n.beginPath(),n.moveTo(344+t*8,-332),n.bezierCurveTo(344+t*83,-432,i+t*16,-294,i,-205),n.lineWidth=7,n.globalAlpha=.72,n.strokeStyle="#00b9ea",n.stroke(),n.lineWidth=3,n.strokeStyle=Nr,n.stroke(),et(n,i+5,-187,29,"#0a3458",.39,8),et(n,i,-194,20,"#164e67",1,11),et(n,i,-192,18,vs,1,7),et(n,i,-197,20,"#087c8b",1,8),et(n,i,-201,26,"#13415f",1,10),et(n,i,-204,26,vs,1,10),et(n,i,-205,24,"#0f999f",1,8),et(n,i,-206,23,"#59fff5",.84,6),nd(n,i,-206,18+3*Ze(e*4),5,.85,.1,Pn,2);for(let r=0;r<10;r++){let s=Sn(r*.1+e*.49),o=1-s,a=8*o**3+249*o*o*s+405*o*s*s+119*s**3,c=-332*o**3-3*432*o*o*s-3*294*o*s*s-205*s**3,l=3+2*Ze(r*1.78);et(n,344+t*a,c,l,"#fffef9",.9);let h=Sn(r*.731+e*1.64);et(n,i+22*Ze(r*2.42)*h,-207-61*h*(1-h),2.6,Nr,Ze(h*Pn))}}}function _b(){let n=Array.from({length:9},()=>new Path2D);function e(t,i,r,s,o,a=0){let c=n[t];c.moveTo(i+s*Qt(a),r+s*Ze(a)),c.ellipse(i,r,s,o,a,0,Io)}for(let t=0;t<19;t++){let i=t/18,r=-487+206*i,s=139+35*Ze(Pn*.91*i)+10*Qt(t*2.6),o=6+5*Sn(t*.583);e(0,r+4,s+5,o*1.3,o*.83),e(1,r+8*Qt(t),s+3,o*.92,o*.54,t),e(2,r-7*Qt(t),s,o,o*.4,-t),e(3,r+1,s+1,o,o*.89);for(let a=0;a<5;a++){let c=Io*a/5+t;e(t%4===0?4:t%3===1?5:6,r+Qt(c)*o*.59,s+Ze(c)*o*.57,o*.45,o*.56,c-1.57)}e(7,r,s,o*.38,o*.38),e(8,r-1,s-1,o*.3,o*.3)}return n}function bb(n,e,t){ed??(ed=_b());let i=["#553e56","#197339","#73af2b","#a53369","#fff7e6","#ffacc3","#ff6b9d","#ef7a1e","#ffec6b"];for(let r=0;r<i.length;r++)n.globalAlpha=r===0?.37:r<4?.88-t*.48:1-t*.31,n.fillStyle=i[r],n.fill(ed[r]);for(let r=0;r<17;r++){let s=Sn(.18*e+r*.467),o=-510+149*s+26*Qt(r*.79+s*6),a=-57+213*s+32*Ze(r*2.3),c=Ze(s*Pn);et(n,o,a,6,r%3?"#ffb8ce":"#fff4ec",c,2.9,Io*s+r)}}function Mb(n,e,t){for(let i of[-1,1]){let r=i<0?356:525,s=i<0?109:136;et(n,r,s+1,30,"#3f307d",.57,8),Ln(n,r,s-25,51,"#ae74ff",.4+t*.41);for(let o of[0,-1,1]){let a=r+o*15,c=s+(o?3:0),l=o?9:14,h=(o?38:60)*(i<0?1:.81),f=o*8,d=a+f;n.globalAlpha=1,n.fillStyle="#6332aa",n.beginPath(),n.moveTo(d,c-h),n.lineTo(d+l,c-h*.69),n.lineTo(a+l*.6,c),n.lineTo(a-l*.6,c),n.lineTo(d-l,c-h*.69),n.fill(),n.fillStyle=o===1?"#6676ff":"#e076fa",n.beginPath(),n.moveTo(d,c-h),n.lineTo(d-l,c-h*.69),n.lineTo(a-l*.6,c-1),n.lineTo(a,c),n.fill(),n.fillStyle="#96faff",n.beginPath(),n.moveTo(d,c-h),n.lineTo(d+l,c-h*.69),n.lineTo(d,c-h*.58),n.lineTo(d-l,c-h*.69),n.fill(),n.fillStyle="#f1faff",n.beginPath(),n.moveTo(d,c-h),n.lineTo(d,c-h*.58),n.lineTo(d-l,c-h*.69),n.fill(),n.fillStyle="#9a5ae4",n.beginPath(),n.moveTo(a-l*.6,c),n.lineTo(a,c-h*.22),n.lineTo(a+l*.6,c),n.fill();let p=.5+.5*Ze(3*e+1.7*o+i);Fr(n,d,c-h,4+5*p,p,Nr)}}}function Sb(n,e){let t=.5+.5*Ze(e*1.8);n.save(),n.translate(0,-524),n.rotate(e*.13);let i=n.createRadialGradient(0,0,0,0,0,115);i.addColorStop(0,"#fff7ac"),i.addColorStop(1,"#ffda7300"),n.globalAlpha=.61,n.fillStyle=i,n.beginPath();for(let r=0;r<12;r++){let s=106+10*Qt(2*r+e*.8),o=Io*r/12;n.moveTo(0,0),n.lineTo(s*Qt(o-.1),s*Ze(o-.1)),n.lineTo(s*Qt(o+.1),s*Ze(o+.1))}n.fill(),n.restore(),Ln(n,0,-524,105,vs,.62+.17*t),Ln(n,0,-524,43,_s,.94),Fr(n,0,-524,28+9*t,1,"#ffffff"),Fr(n,0,-478,16,.52+.38*t,Nr);for(let r=0;r<9;r++){let s=Sn(r/9+e*.3);Fr(n,Qt(r*6.98+2*s)*(18+s*94),-497-s*96,5*Ze(Pn*s),Ze(Pn*s))}}function wb(n,e,t,i,r,s){let o=(1-t)*(1-i);if(o>.05)for(let a=0;a<_h.length;a++){let[c,l,h,f]=_h[a],d=e*(.57+.07*(a%4))+a*2.31,p=c+h*Ze(d),m=l+f*.66*Ze(d*2)+6*Qt(d*5);if(!s(p,m,22,22))continue;n.save(),n.translate(p,m),n.rotate(.78*Qt(d)),n.scale(r,r);let y=.18+.82*Math.abs(Ze(a+8.3*e)),g=a%3===1?"#ff4e93":a%3===2?"#ffc523":"#36ecff";for(let u of[-1,1])et(n,u*y*3.5,-2,4.5*y,"#593c46",o,6.8,u*y*.59),et(n,u*y*3.5,-2,3.5*y,g,o,5.3,u*y*.59),et(n,u*y*3,3.7,3.4*y,g,o,3.7,-u*.46),et(n,u*y*5,-4,1,_s,o,1.3);et(n,0,0,1.3,"#42344f",o,4.2),n.restore()}if(t>.05)for(let a=0;a<30;a++){let[c,l]=_h[a%_h.length],h=c+107*Ze(a*.83+e*.42)+14*Qt(e*1.38+a),f=l+64*Qt(.53*e+a*4.28)+9*Ze(e*2.2+a);if(!s(h,f,22,22))continue;let d=t*(.54+.46*Ze(a+e*2.2));Ln(n,h,f,14*r,"#caff50",d*.76),et(n,h,f,2.7*r,"#fffbbb",d)}}function pg(n,e){let{restored:t,scale:i,low:r,night:s,dusk:o,rain:a}=e,c=r?1.7:e.time,l=td(1,s+o*.54+a*.37),h=td(1.48,pb(1,.54/i)),f=n.getTransform(),d=-f.e/f.a,p=(n.canvas.width-f.e)/f.a,m=-f.f/f.d,y=(n.canvas.height-f.f)/f.d,g=(u,v,b,x)=>u+b>d&&u-b<p&&v+x>m&&v-x<y;n.save(),n.lineCap="round",g(0,-300,133,152)&&gb(n,c,e),yb(n,c,l,g),t.includes("fire")&&g(-350,-264,180,110)&&xb(n,c,l),t.includes("tide")&&g(344,-270,154,110)&&vb(n,c),t.includes("grove")&&g(-387,53,173,164)&&bb(n,c,l),t.includes("star")&&g(440,99,146,86)&&Mb(n,c,l),t.length===4&&g(0,-524,127,127)&&Sb(n,c),wb(n,c,l,a,h,g),n.restore()}var Ze,Qt,Pn,pb,td,Io,Sn,_s,vs,Nr,mb,ed,_h,mg=He(()=>{Kf();({sin:Ze,cos:Qt,PI:Pn,max:pb,min:td}=Math),Io=2*Pn,Sn=n=>n-Math.floor(n),_s="#fff9c2",vs="#ffbd31",Nr="#cdffff",mb={fire:"#ff8833",grove:"#ffc550",tide:"#49f2ff",star:"#ad80ff"};_h=[[-254,-150,76,55],[-552,136,58,44],[308,197,85,41],[128,47,66,51],[-124,246,67,31],[497,-133,79,50],[-290,36,80,32]]});function Mh(n,e,t,i){let r=document.getElementById(n);(r.width!==Math.round(e*i)||r.height!==Math.round(t*i))&&(r.width=Math.round(e*i),r.height=Math.round(t*i));let s=r.getContext("2d");return s.setTransform(i,0,0,i,0,0),s.clearRect(0,0,e,t),s}function ko(n,e,t,i,r){n.fillStyle=r,n.beginPath();for(let s=0;s<8;s++){let o=i*(s%2?.245:1);n.lineTo(e+o*Do(s*Ur/4),t+o*Ut(s*Ur/4)*1.2)}n.fill()}function vg(n,e,t,i,r,s,o){n.save(),n.translate(r,s),n.scale(o,o),n.translate(0,64),n.lineJoin="round";for(let[a,c]of["#0d86cc11","#70f8f61d","#78fff82d","#47fff434","#2cbfc481","#1275a6bb"].entries())n.strokeStyle=c,n.lineWidth=[238,185,136,88,54,24][a],n.stroke(Ba);n.fillStyle="#05789c",n.fill(Ba),n.globalCompositeOperation="screen";for(let a=0;a<3;a++){n.save();let c=Br(e*.17+a/3),l=1.093-.092*c;n.scale(l,l),n.globalAlpha=.76*Ut(c*Ur),n.strokeStyle="#dffff1",n.lineWidth=2.2+2*c,n.lineCap="round",n.setLineDash([22,6,7,13,15,10,68,24,4,6,18,5,5,19]),n.lineDashOffset=Ut(e*.95+a)*14+a*12,n.stroke(Ba),n.restore()}n.globalCompositeOperation="source-over";for(let a=0;a<20;a++){let c=Br(a*.618+e*.12);n.beginPath(),n.ellipse((a%2?1:-1)*39+Ut(a*12)*6,390+ai(a)*68,3+c*12,1+c*4,0,0,bs),n.strokeStyle="rgba(195,255,240,"+.56*Ut(c*Ur)+")",n.lineWidth=2,n.stroke()}n.fillStyle="#00376555",n.beginPath(),n.ellipse(111,462,67,25,.45,0,bs),n.fill();for(let a=0;a<25;a++){let c=bs*Br(ai(a)*9+.001*e),l=1190*bh(Do(c)),h=610*bh(Ut(c)),f=Ut(a+e*.75)*.3;n.fillStyle="#01778b44",n.beginPath(),n.ellipse(l+13*Do(e+a),h+f*21,32,7,f,0,bs),n.fill()}n.restore();for(let a=0;a<140;a++){let c=t*ai(a*3)+Ut(e*1.2+a)*7,l=i*(.14+.86*ai(a*3+1)),h=xg(yg(0,Ut(e*(1.45+ai(a))+a*21)),10);h<.03||(n.globalAlpha=h*.8,ko(n,c,l,h*4+1,"#fffad8"))}n.globalAlpha=1}function _g(n,e,t,i,r){let{night:s,rain:o,dusk:a}=n,c="brightness("+(1-.37*s-.135*o-.06*a)+") saturate("+(1+.18*s+.24*a-.18*o)+")";e.style.filter=c,t.style.filter=c+" hue-rotate("+(a*18+s*24)+"deg)",i.style.background="linear-gradient(165deg,rgba(17,21,98,"+s*.74+"),rgba(49,29,98,"+s*.37+")),linear-gradient(135deg,rgba(255,116,25,"+a*.48+"),rgba(185,39,115,"+a*.26+")),rgba(35,73,138,"+o*.32+")",r.style.filter="brightness("+(1-s*.12-o*.06)+") saturate("+(1+.09*a)+")"}function bg(n,e,t,i,r,s){let{night:o,rain:a,dusk:c}=r;if(o>.025)for(let l=0;l<65;l++)n.globalAlpha=o*(.68+.27*Ut(e*1.4+l)),ko(n,t*ai(l),ai(l*3)*i*.25,1.1+ai(l+2)*2.4,"#ffffd5");if(a>.03){n.strokeStyle="#d8fffe",n.lineWidth=1.3,n.lineCap="round";for(let l=0;l<3;l++){n.globalAlpha=a*(.14+l*.075),n.beginPath();for(let h=l;h<gg(340,t*i/1920);h+=3){let f=Br(ai(h)-e*.13)*t,d=Br(ai(h+55)+e*(1.18+.16*l))*i;n.moveTo(f,d),n.lineTo(f-2-.7*l,d+9+l*4)}n.stroke()}}n.globalAlpha=1}function Mg(n,e,t,i){for(let r of e){let s=r.w*.45*(1-.36*id(r.lift/220));n.save(),n.translate(r.x,r.y-1),n.scale(s,s*.345);let o=n.createRadialGradient(0,0,.15,0,0,1);o.addColorStop(0,"#382036a1"),o.addColorStop(.68,"#38324968"),o.addColorStop(1,"#32204400"),n.globalAlpha=1-id(r.lift/280)*.65,n.fillStyle=o,n.fillRect(-1,-1,2,2),r.id===t&&(n.lineWidth=.037,n.strokeStyle="#fff5b4",n.beginPath(),n.arc(0,0,.95,0,bs),n.stroke(),n.fillStyle="#ffdb5433",n.fill()),n.restore()}}function Sg(n,e,t,i,r,s,o){if(!e)return;let{x:a,y:c,w:l}=e;if(o){n.save(),n.translate(a-e.dir*l*.32,c-l*.71);let h=id(l/220)*7+8;n.lineWidth=1.6,n.strokeStyle="#6b3714",n.fillStyle="#ffbf44",n.beginPath(),n.moveTo(-h,-h),n.lineTo(h,-h),n.quadraticCurveTo(h,h*.64,0,h*1.22),n.quadraticCurveTo(-h,h*.64,-h,-h),n.fill(),n.stroke(),n.fillStyle="#225194",n.beginPath(),n.arc(0,-h*.08,h*.72,0,bs),n.fill(),ko(n,0,-h*.08,h*.58,"#fff4a7"),n.restore()}if(s){let h=a-l*.34*e.dir+(o?23*e.dir:0),f=c-l*.66;ko(n,h,f,10,"#ffbe1d"),ko(n,h,f,5,"#fffac9")}if(!i&&!r&&e.pose==="sleep"){n.fillStyle="#fff7e1",n.strokeStyle="#234877",n.font="900 15px Georgia",n.lineWidth=3;for(let h=0;h<2;h++){let f=Br(h*.5+t*.51);n.globalAlpha=Ut(Ur*f);let d=a+e.dir*l*.32+Ut(f*4)*6,p=c-l*.46-f*38;n.strokeText("z",d,p),n.fillText("z",d,p)}}if(i&&e.id===i.id){let h=i.pose==="play"?["#ff466d","#fff3c2"]:["#fff6b1","#ffb334"],f=i.age/i.duration;for(let d=0;d<18;d++){let p=r?.6:Br(f*1.3+ai(d)),m=d*2.4,y=(.35+.21*p)*l;n.globalAlpha=Ut(p*Ur)*Ut(f*Ur),ko(n,a+Do(m)*y,c-l*.35+Ut(m)*y*.74,l*(.016+.023*ai(d)),h[d%2])}}n.globalAlpha=1}var Ut,Do,Ur,gg,yg,xg,Tb,Ab,bs,Br,id,ai,Ba,bh,wg=He(()=>{({sin:Ut,cos:Do,PI:Ur,min:gg,max:yg,pow:xg,abs:Tb,sign:Ab}=Math),bs=Ur*2,Br=n=>n-Math.floor(n),id=n=>yg(0,gg(1,n)),ai=n=>Br(45113.248*Ut(n*48.393+.748)),Ba=new Path2D,bh=n=>Ab(n)*xg(Tb(n),.89);for(let n=0;n<=300;n++){let e=bs*n/300,t=1+.021*Ut(e*7+2)+.025*Do(e*5-.6)+.018*Ut(13*e)+.01*Ut(21*e+3)+.006*Ut(29*e+1),i=710*bh(Do(e))*t,r=396*bh(Ut(e))*t;Ba.lineTo(i,r)}Ba.closePath()});var Fb=Xg(()=>{Oh();X0();Yf();zo();K0();ig();rl();ou();ug();dg();mg();wg();Kf();nl();var hd=Ge("scene"),sd=Ge("plate"),Vt=Ge("panel"),Gn=ng(),Eg="windfarers-starfall-settings",In=document.body.dataset,Cg=matchMedia("(prefers-reduced-motion: reduce)"),mt={graphics:"auto",low:Cg.matches,muted:!0};try{let n=JSON.parse(localStorage.getItem(Eg)||"{}");["live","sprites"].includes(n.graphics)&&(mt.graphics=n.graphics),!Cg.matches&&typeof n.low=="boolean"&&(mt.low=n.low)}catch{}function Rg(){try{localStorage.setItem(Eg,JSON.stringify({graphics:mt.graphics,low:mt.low}))}catch{}}var Ue=tl({}),Eh=[],za="",Ri="day",ot="",Ih="",Jt=null,Lg=0,Or=0,Ss=0,Ms=0,tt=innerWidth,$e=innerHeight,Sh=!1,Va=!1,Wn=Lo(tt,$e),Bt={x:0,y:0,z:Wn.start},qt={...Bt},Ch={...Bt},Ha,wh=Ge("flock"),Th=0,Oa=[],zr={day:1,night:0,dusk:0,rain:0},No=[],ws=-1,Tg="",Ah=0,li=!1,Rh=!1,kh=(n,e={})=>{parent.postMessage({type:n,token:za,...e},location.origin)};function Xa(n,e,t=ot){let i={event:n,value:e,id:t,sky:Ri};Ue=Ud(Ue,i),No=qr.filter(r=>gr(Ue,r)),kh("cay-action",i)}function Vr(){clearTimeout(Lg),Ge("note").classList.remove("visible")}function dr(n,e=2400){Vr(),Ge("note").textContent=n,Ge("note").classList.add("visible"),Lg=window.setTimeout(Vr,e)}function qa(){Ge("snacks").hidden=!0,$d(ot,Ue,Ue.sky==="auto"?"auto":Ri,!1)}function Pg(){mt.muted||Gn.enable(!0)}var od=!1,Ga=W0(Vt,{log:()=>Ue,low:()=>mt.low,graphics:()=>In.mode,prepare:()=>{Ih="album",Vr(),Ge("snacks").hidden=!0},visit:Ci,event:Xa,update:qa,chime:()=>Gn.play("friend"),night:n=>{Ci(""),kg("night"),li=!0,qt={x:0,y:-15,z:Wn.fit},dr(n+" \xB7 Look above the island",2900)}});function ud(){Na(),Vt.className="",Vt.removeAttribute("aria-label")}Vt.addEventListener("close",()=>{Vt.open||(ud(),Ih="")});function Fo(n){ud(),Vr(),Ge("snacks").hidden=!0,Ih=n,Vt.innerHTML=Kd(n,ot,Ue,Ri,mt,Eh),Vt.open||Vt.showModal(),Vt.scrollTop=0}function Ts(){Vt.close(),ud(),Ih=""}function Ci(n){Vt.open&&Ts(),!ot&&n&&(Ch={...Bt}),ot=n,Jt=null,li=!1,n||(qt=xs(Ch,tt,$e)),qa(),Vr(),n&&Gn.play("select",n)}function Ig(){ot&&Ci(""),li=!0,qt={x:0,y:-15,z:Math.abs(Wn.fit-Bt.z)<.008?Wn.start:Wn.fit}}function ad(n){li=!0,qt=xs({...qt,z:n},tt,$e)}function kg(n){Xa("sky",n),Ri=n==="auto"?fd():n,Ts(),qa(),ot||dr(n==="auto"?"Following the island sky":Rs[n]+" on Starfall Cay",1800)}function fd(){let n=Ss%300;return n<103?"day":n<156?"dusk":n<238?"night":n<272?"rain":"day"}function ld(n,e){let t=ot,i=Ue.book[t]||0;if(!t)return;let r=ci(Ue),s=Ue.seek,o=n==="feed",a=Zn[t][0]===e;Ge("snacks").hidden=!0;let c=o?"strike":n==="fly"?"flight":"play";Jt={pose:c,id:t,value:e,start:Ss,age:0,duration:c==="strike"?1.42:c==="play"?1.2:5.4,from:Oa.find(f=>f.id===t)},Ge("gift").innerHTML=c==="flight"?"":yt(o?e:"play"),li=!1,Xa(n,e);let l=Ue.book[t]||0,h="";if(l===2&&i<2){let f=sl(t);h=No.length===4?"The Starfall beacon is lit!":gr(Ue,f)?Yn[f].gift+" restored!":Dt(t)+" \xB7 Memory found!",ui(Ue)===1&&(h+=" \xB7 Lodge unlocked in Journal"),Gn.play(No.length===4?"beacon":"memory",t)}else o?(h=a?i?Dt(t)+" loves "+Cs[e].toLowerCase()+"!":Dt(t)+" is your friend!":"Try another treat \xB7 "+Zn[t][3],Gn.play(a?"friend":"feed",t)):(Gn.play(n,t),i===1&&(h=qi(t,Ue)));if(s&&r&&(en(Ue,r.id)||Ue.traces[r.id]>r.step)){r.action&&Gn.play("memory",t),Ge("hint").textContent=qi(t,Ue),en(Ue,r.id)?Ga.success(r.id):Ga.detail(s);return}r?.action&&r.host===t&&!o&&(h="Still searching \xB7 Tap the clue for a hint"),h&&dr(h,3100),Ge("hint").textContent=qi(t,Ue)}function Eb(n){mt.graphics=n,Rg(),Vt.open&&Fo("settings"),Wa(n==="sprites")}function Cb(n){if(n==="photo"){Ts(),In.photo="true";return}if(n==="graphics"){Eb({auto:"live",live:"sprites",sprites:"auto"}[mt.graphics]);return}n==="sound"?(mt.muted=!mt.muted,Gn.enable(!mt.muted),kh("cay-action",{event:"sound",value:mt.muted})):n==="low"&&(mt.low=!mt.low,In.low=String(mt.low),Rg(),Jt=null,ws=-1),Fo("settings")}var Lh=new Image;Lh.src="lodge.webp";var jt="",Ph=Bt;function Dg(){let[n,e]=$f[jt],t=tt>$e&&$e<=600,i=Mn(t?Math.min((tt-275)/220,$e/210):Math.min(tt/280,($e-140)/215),.5,2.3),r=t?(tt-270)/2:tt/2,s=t?$e/2:($e-134)/2;qt={x:n+(Wn.x-r)/i,y:e-33+(Wn.y-s)/i,z:i},Ge("site").textContent=Vo[jt],Ge("place").textContent=Ue.lodge===jt?"Pack away":"Place here"}function cd(n){if(!jt){if(!ui(Ue))return;Ts(),Ph={...Bt},li=!0,In.build="true",Ge("placement").hidden=!1,Ge("westward").innerHTML=yt("back"),Ge("eastward").innerHTML=yt("next"),jt=Ue.lodge||"beach"}let e=Object.keys(Vo);jt=e[(e.indexOf(jt)+n+e.length)%e.length],Dg()}function Fg(n){n&&(Xa("lodge",Ue.lodge===jt?null:jt),dr(Ue.lodge?"Keeper\u2019s lodge \xB7 "+Vo[Ue.lodge]:"Lodge packed away"),Gn.play("friend",Ue.fave||"ember")),jt="",In.build="false",Ge("placement").hidden=!0,qt=xs(Ph,tt,$e)}function Rb(n,e,t,i){let r=jt||Ue.lodge;if(!r||!Lh.naturalWidth)return;let[s,o]=$f[r];if(n.save(),n.translate(s,o),jt&&(n.beginPath(),n.ellipse(0,-3,66,25,0,0,2*Math.PI),n.lineWidth=2.5,n.strokeStyle="#fff8ab",n.fillStyle="#fff9c339",n.fill(),n.stroke()),n.drawImage(Lh,-60,-90,120,120),e+t+i>.01){n.globalCompositeOperation="source-atop",n.fillStyle="rgba(25,34,105,"+(e*.43+.17*i)+")",n.fillRect(-60,-90,120,120),n.globalCompositeOperation="lighter";let a=n.createRadialGradient(-6,-18,1,-6,-18,38);a.addColorStop(0,"rgba(251,145,28,"+(.86*e+.35*t)+")"),a.addColorStop(1,"#ffb34400"),n.fillStyle=a,n.fillRect(-48,-62,86,86)}n.restore()}function Lb(n){let e=n.id,t=n.dataset;if(e==="collection"&&!od){Vt.innerHTML='<div class="panelhead"><h2>Update available</h2><button id="close">Close</button></div><p>Reopen Tidehaven online to sync the new collection with your island.</p>';return}if(e==="entry"&&Ue.seek){Ga.detail(Ue.seek);return}if(!Ga.input(n)){if(e==="chooseLodge"){cd(0);return}if(e==="westward"||e==="eastward"){cd(e==="westward"?-1:1);return}if(e==="cancelLodge"||e==="place"){Fg(e==="place");return}if(e==="cancel"||e==="leave"){kh("cay-leave");return}if(e==="close"){Ts();return}if(e==="back"){Ci("");return}if(e==="overview"){Ig();return}if(e==="favorite"){Xa("fave",void 0,Ue.fave===ot?null:ot),qa(),dr(Ue.fave?Dt(ot)+" leads your flock":"Favourite cleared");return}if(e==="prev"||e==="next"){Ci(Tn[(Tn.indexOf(ot)+(e==="next"?1:Tn.length-1))%Tn.length]);return}if(e==="changeWeather"){Fo("weather");return}if(["dragons","journal","settings","weather","entry"].includes(e)){Fo(e);return}if(e==="plus"||e==="minus"){ad(qt.z*(e==="plus"?1.38:1/1.38));return}if(e==="feed"){Ge("snacks").hidden=!Ge("snacks").hidden,Vr();return}if(t.snack){ld("feed",t.snack);return}if(e==="play"||e==="fly"){ld(e);return}if(t.visit){Ci(t.visit);return}if(t.home){Fo(t.home);return}if(t.weather){kg(t.weather);return}if(t.pref){Cb(t.pref);return}if(e==="find"){let i=Tn.find(r=>Ue.book[r]===1)||Tn.find(r=>!Ue.book[r]);if(i){Ci(i);return}}if(t.look||e==="find"){Ts(),ot&&Ci("");let[i,r]=t.look?Po[t.look]:[0,-338];li=!0,qt={x:i,y:r-62,z:Math.min(tt/540,$e/500)},dr(t.look?Yn[t.look].name:"The Starfall beacon")}}}document.addEventListener("click",n=>{let e=n.target;if(e===Vt){let i=Vt.getBoundingClientRect();(n.clientX<i.left||n.clientX>i.right||n.clientY<i.top||n.clientY>i.bottom)&&Ts()}let t=e.closest("button");!t||hd.contains(t)||t.disabled||(Pg(),Gn.play("tap"),Lb(t))});window.addEventListener("keydown",n=>{if(!Vt.open){if(jt){n.key==="Escape"&&Fg(!1),(n.key==="ArrowLeft"||n.key==="ArrowRight")&&cd(n.key==="ArrowLeft"?-1:1);return}n.key==="Escape"&&(In.photo==="true"?In.photo="false":Ge("snacks").hidden?ot?Ci(""):kh("cay-leave"):Ge("snacks").hidden=!0),(n.key==="+"||n.key==="=")&&ad(Bt.z*1.3),n.key==="-"&&ad(Bt.z/1.3),n.key==="0"&&Ig(),(n.key==="ArrowRight"||n.key==="ArrowLeft")&&(ot?Ge(n.key==="ArrowRight"?"next":"prev").click():(li=!0,qt=xs({...qt,x:qt.x+(n.key==="ArrowLeft"?-1:1)*72/Bt.z},tt,$e)))}});function Pb(){return In.photo==="true"?(In.photo="false",!0):!1}fg(hd,{camera:()=>Bt,unlock:Pg,move:n=>{jt||(li=!0,Va=!0,Bt=qt=xs(n,tt,$e),Vr())},tap:(n,e,t)=>{if(!(jt||Pb())){if(!Ge("snacks").hidden){Ge("snacks").hidden=!0;return}n?.dataset.id?ot===n.dataset.id?ld("play"):Ci(n.dataset.id):n?.dataset.home?Fo(n.dataset.home):ot?Ci(""):Vr()}}});function Ng(){tt=innerWidth,$e=innerHeight;let n=Lo(tt,$e),e=t=>xs({...t,z:t.z/Wn.start*n.start},tt,$e);Bt=qt=e(Bt),Ch=e(Ch),Wn=n,ws=-1,jt&&(Ph=e(Ph),Dg()),ot&&(li=!1)}window.addEventListener("resize",Ng);function Ib(n,e){if(ot&&!li&&n){let i=tt>$e&&$e<=600,r=i?Math.min(tt-252,$e*.83):Math.min(tt*.72,($e-230)/.95),s=Mn(r/n.w,.56,2.35),o=i?(tt-218)/2:tt/2,a=i?$e*.54:$e*.5-31;qt={x:n.x+(Wn.x-o)/s,y:n.y-n.w*.365-n.lift*.89+(Wn.y-a)/s,z:s}}let t=mt.low?1:Math.min(1,1-Math.exp(-e*(Va?22:7)));for(let i of["x","y","z"])Bt[i]+=t*(qt[i]-Bt[i]);Va=!1}function Ag(n,e,t,i,r){let s=Math.max(44,i),o=Math.max(44,r);n.style.width=s+"px",n.style.height=o+"px",n.style.transform="translate3d("+(e-s/2)+"px,"+(t-o/2)+"px,0)"}function kb(n){let e=Ge("gift");if(e.hidden=!n||!Jt||Jt.pose==="flight",e.hidden)return;let t=Jt.pose==="strike",i=mt.low?.39:Jt.age/Jt.duration,r=Mn(i/.54,0,1),s=t?.33+.075*Math.sin(r*Math.PI):.38-.58*Math.sin(i*Math.PI)**2,o=t?-.12+.59*r+.3*Math.sin(r*Math.PI):.26+.63*Math.sin(i*Math.PI),a=Mn(n.x+s*n.dir*n.w,24,tt-24),c=Mn(n.y-o*n.w,30,$e-28),l=Mn(n.w/317,.68,1.34)*(t?Mn((.65-i)*6,0,1):Mn((1-i)*8,0,1))*Mn(i*10,0,1);e.style.transform="translate3d("+a+"px,"+c+"px,0) rotate("+(t?50*r-30:i*315)+"deg) scale("+l+")"}function Ug(n){let e=mt.low;e||(Or+=n),Ss+=n,Jt&&(Jt.age=Ss-Jt.start,Jt.age>Jt.duration&&(Jt=null)),Ue.sky==="auto"&&(Ri=fd());for(let m of Object.keys(zr))zr[m]+=((Ri===m?1:0)-zr[m])*(e?1:1-Math.exp(-n*2.8));let{night:t,rain:i,dusk:r}=zr;Oa=hg(Or,{night:t>.5,rain:i>.5,low:e,action:Jt});let s=Oa.find(m=>m.id===ot);Ib(s,n);let o=Bt.z,a=Wn.x-Bt.x*o,c=Wn.y-Bt.y*o,l=Math.min(devicePixelRatio,Math.max(1,Math.min(2,1600/Math.max(tt,$e))));hd.dataset.zoom=o.toFixed(4),(ws<0||Ss-ws>.12||Tg!==Ri)&&(_g(zr,sd,Ge("lagoon"),Ge("light"),wh),Gn.weather(t,i),ws=Ss,Tg=Ri),Ge("lagoon").style.backgroundPosition=50+Bt.x*.016+"% top",sd.style.transform="translate3d("+(a-800*o)+"px,"+(c-600*o)+"px,0) scale("+o+")",(!ot||o<.85||Math.abs(Bt.x)>280||Math.abs(Bt.y)>235||tt/o>970||$e/o>630)&&vg(Mh("sea",tt,$e,Math.min(l,1.3)),Or,tt,$e,a,c,o);let h=Mh("floor",tt,$e,l);h.save(),h.translate(a,c),h.scale(o,o),pg(h,{time:Or,night:t,rain:i,dusk:r,low:e,restored:No,scale:o}),Rb(h,t,r,i),Mg(h,Oa,ot,Or),h.restore();for(let[m,[y,g]]of Object.entries(Po)){let u=Ge("h-"+m);u.hidden=!!ot,ot||Ag(u,a+y*o,c+(g-95)*o,181*o,182*o)}let f=[];for(let m of Oa.sort((y,g)=>y.y+y.lift*5-g.y-g.lift*5)){let y=m.w*o,g=a+m.x*o,u=c+(m.y-m.lift)*o,v=Ge("d-"+m.id),b=g+y<0||g-y>tt||u+y*.25<0||u-y>$e;v.hidden=!!(ot&&m.id!==ot)||b,v.hidden||Ag(v,g,u-y*.33,y*.75,y*.62),!b&&f.push({...m,x:g,y:u,w:y,highlight:m.id===ot?"#ffdc5c":null})}kb(f.find(m=>m.id===ot)),Ha.render(tt,$e,In.mode==="live"?Math.min(1.5,l):l,f);let d=Mh("fx",tt,$e,Math.min(1.5,l));bg(d,Or,tt,$e,zr,e);let p=Ue.charts?.active;if(p!=null&&!ot&&!jt&&t>.05){let m=tt>$e,y=m?Math.min(tt*.19,$e*.31,204):Math.min(tt*.51,$e*.193,222),g=m?tt*.218:tt/2,u=m?Math.max($e*.205,64+y*.28):Math.max($e*.177,72+y*.28);d.globalAlpha=t,Sd(d,p,g,u,y,Or),d.globalAlpha=1}for(let m of f)Sg(d,m,Or,Jt,e,Ue.fave===m.id,Eh.includes(m.id));if(s){let m=ci(Ue),y=m?.host===ot&&m.action?"Clue "+(m.step+1)+" / "+m.steps+" \xB7 Tap for hint":(Jt?.pose==="strike"?"Enjoying a treat":s.status)+(Eh.includes(ot)?" \xB7 League crest":"");Ge("status").textContent!==y&&(Ge("status").textContent=y)}}async function Wa(n){let e=++Th;Sh=!0;let t=document.createElement("canvas");t.id="flock";let i;try{i=await $0(t,n,mt.graphics==="auto")}catch(s){if(n)throw Sh=!1,s;return Wa(!0)}if(e!==Th||Rh){i.dispose();return}let r=Ha;Ha=i,wh.replaceWith(t),wh=t,r?.dispose(),In.mode=n?"sprites":"live",n||wh.addEventListener("webglcontextlost",s=>{s.preventDefault(),!Rh&&e===Th&&Wa(!0)},{once:!0}),Sh=!1,Ah=0,Ms=0,ws=-1}var rd="";function Bg(n){if(requestAnimationFrame(Bg),Rh||document.hidden||Sh||!Ha||Vt.open){Ms=0;return}let e=Ms?n-Ms:0;if(Ms&&e<(mt.low&&!Va?65:24))return;if(In.mode==="live"&&mt.graphics==="auto"&&e&&(Ah=Math.max(0,Ah+(e>(mt.low?129:78)?1:-.4)),Ah>=6)){Wa(!0);return}Ms=n;let t=Math.min(.1,e/1e3||1/60);if(mt.low&&!Jt&&!Va&&ws>=0){let i=[Th,tt,$e,ot,li,qt.x,qt.y,qt.z,Ue.sky,Ue.sky==="auto"?fd():Ri,Ue.fave,Ue.charts?.active,No.join(),Ue.lodge,jt].join("|");if(rd===i){Ss+=t;return}rd=i}else rd="";Ug(t)}async function Db(n){In.low=String(mt.low),od=n.guide===9,za=n.token,Ue=tl(n.progress),No=qr.filter(e=>gr(Ue,e)),Ri=Ue.sky==="auto"?"day":Ue.sky;for(let e of Object.keys(zr))zr[e]=e===Ri?1:0;mt.muted=n.muted,Eh=n.crests,document.body.insertAdjacentHTML("afterbegin",jd),Ge("targets").innerHTML=qr.map(e=>'<button id="h-'+e+'" data-home="'+e+'" aria-label="'+Yn[e].name+'"></button>').join("")+gs.map(e=>'<button id="d-'+e.id+'" data-id="'+e.id+'" aria-label="'+Dt(e.id)+'"></button>').join(""),qa();try{await Promise.all([sd.decode(),Lh.decode(),Wa(mt.graphics==="sprites")]),Ng(),Ug(.016),In.ready="true",Ge("boot").hidden=!0,requestAnimationFrame(Bg),n.collection&&od?Ga.grid(!0):Ue.seek?dr("Resume your trail in Dragons",3700):!ui(Ue)&&($e>tt||$e>600)&&dr("Tap a dragon \xB7 Drag to explore",4600)}catch(e){console.error(e),Ge("boot").querySelector("p").textContent="Reconnect and try again to load the island."}}window.addEventListener("visibilitychange",()=>{Ms=0,Gn.enable(!document.hidden&&!mt.muted)});window.addEventListener("pagehide",n=>{n.persisted||(Rh=!0,Gn.dispose(),Ha?.dispose())});top===self?location.replace("../#world"):(window.addEventListener("message",n=>{if(n.source!==parent||n.origin!==location.origin)return;let e=n.data;!za&&e?.type==="cay-start"&&e.token&&Db(e),za&&e?.token===za&&e.type==="cay-warning"&&(Vt.open?Vt.querySelector(".saveWarning")||Vt.querySelector(".panelhead")?.insertAdjacentHTML("afterend",'<p role="alert" class="saveWarning">Storage full \xB7 Changes last only this visit</p>'):dr("Storage full \xB7 Changes last only this visit"))}),"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js",{scope:"./"}).catch(()=>{}),parent.postMessage({type:"cay-ready"},location.origin))});export default Fb();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
