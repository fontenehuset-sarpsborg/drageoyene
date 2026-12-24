// Built by studio/development-center/combat-engine.cjs from src/lab/arena.
var Ve=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var Y1=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Jf=Ve(()=>{ie()});function $f(n,e){let t=new Set,i=[];for(let r=0;r<3;r++){let s=Array.isArray(n)?n[r]:void 0;if(s===null){i.push(null);continue}let o=qi(s);if(!lu.includes(o.id)||t.has(o.id)){i.push(void 0);continue}t.add(o.id),i.push({id:o.id,level:Zi(o.level,1,20,1,1),hp:Zi(o.hp,10,400,100,1),attack:Zi(o.attack,10,400,100,1)})}for(let r=0;r<3;r++)if(i[r]===void 0){let s=[e[r],...e,...lu].find(o=>!t.has(o));t.add(s),i[r]=Pa(s)}return i.every(r=>!r)&&(i[0]=Pa(e[0])),i}function ed(n){let e=qi(n),t=eg(),i=qi(e.rules),r={};for(let[s,o]of Object.entries(qi(e.species))){if(!lu.includes(s))continue;let a=qi(o),c={},l={};if(Number.isFinite(a.hp)&&(c.hp=Zi(a.hp,1,999,100,1)),Number.isFinite(a.attack)&&(c.attack=Zi(a.attack,1,200,25,1)),Array.isArray(a.elements)){let u=[...new Set(a.elements)].filter(h=>jf.includes(h)).slice(0,2);u.length&&(c.elements=u)}for(let[u,h]of Object.entries(qi(a.moves))){if(!Object.hasOwn(K1,u))continue;let d={},m=$1(u);for(let[y,,x,p,f]of j1)m.includes(y)&&Number.isFinite(qi(h)[y])&&(d[y]=Zi(h[y],x,p,0,f));m.includes("element")&&jf.includes(qi(h).element)&&(d.element=h.element),Object.keys(d).length&&(l[u]=d)}Object.keys(l).length&&(c.moves=l),Object.keys(c).length&&(r[s]=c)}return{v:1,team:$f(e.team,["ember","brook","voltclaw"]),foes:$f(e.foes,["fern","ashdrift","cinderwing"]),pattern:cu(Number(e.pattern),[0,1,2],0),mind:cu(e.mind,J1.map(s=>s[0]),"game"),foeHp:Zi(e.foeHp,20,400,100,1),foeAttack:Zi(e.foeAttack,20,400,100,1),rules:Object.fromEntries(Kf.map(([s,,o,a,c,l])=>[s,Zi(i[s],o,a,l,c)])),species:r}}function td(n){let e=qi(n),t=ng();return{v:1,...Object.fromEntries(Object.entries(tg).map(([i,[,r]])=>[i,cu(String(e[i]),r.map(s=>s[0]),t[i])]))}}var lu,jf,g3,y3,J1,Kf,j1,$1,K1,Zi,cu,qi,Pa,eg,tg,ng,uu=Ve(()=>{ie();Jf();lu=Object.freeze(["ember","brook","fern","voltclaw","ashdrift","cinderwing","duskfire","nightveil","wraith","nightbolt","umbra"]),jf=Object.freeze(["Fire","Water","Nature","Electric","Smoke","Dark"]),g3=Object.freeze(["Sunlit Grove","Phantom Falls","Eclipse Peak"]),y3=Object.freeze([["0","\xD8ving"],["1","Veteran"],["2","Ekspert"]]),J1=Object.freeze([["game","Som i spillet"],["calm","Rolig"],["smart","Smart"]]),Kf=Object.freeze([["critical","Kritisk treff",1,3,.05,1.25,"Ganges med skaden n\xE5r to drager utl\xF8ser en kombo sammen."],["strong","Sterkt element",1,3,.05,1.45,"Skade mot et element som er svakt."],["resisted","Motstand",.1,1,.02,.76,"Skade mot et element som t\xE5ler angrepet."],["mark","Merkebonus",1,3,.05,1.2,"Ekstra kraft n\xE5r en formel treffer et merket m\xE5l."],["steam","Steam Burst",1,3,.05,1.5,"Kraften i komboen mellom ild og vann."],["shatter","Knuse is",1,3,.05,1.4,"Neste treff p\xE5 en frossen drage."],["haze","T\xE5ke",.1,1,.05,.5,"Hvor mye av skaden som er igjen n\xE5r angriperen er i t\xE5ke."],["startFocus","Fokus ved start",0,3,1,1,"Fokus alle drager har f\xF8r f\xF8rste runde. Ultimate koster tre."],["strikeFocus","Fokus fra Strike",0,3,1,1,"Gevinsten for et vanlig slag."],["markFocus","Fokus fra Mark",0,3,1,2,"Gevinsten for \xE5 merke et m\xE5l."],["maxTurns","Maks runder",5,60,1,30,"Kampen blir uavgjort etter dette."]]),j1=Object.freeze([["power","Kraft",.05,4,.05],["cost","Pris i fokus",0,3,1],["cooldown","Ventetid",0,6,1]]),$1=(n,e)=>n==="attack"?["power"]:n==="mark"?["power","cooldown"]:e?["cost","cooldown"]:["power","cost","cooldown","element"],K1=Object.freeze({attack:"Strike",mark:"Mark",skill:"Skill",signature:"Signatur",ultimate:"Ultimate"}),Zi=(n,e,t,i,r=0)=>{if(typeof n!="number"||!Number.isFinite(n))return i;let s=Math.min(t,Math.max(e,n));return r?Number((Math.round(s/r)*r).toFixed(4)):s},cu=(n,e,t)=>e.includes(n)?n:t,qi=n=>n&&typeof n=="object"&&!Array.isArray(n)?n:{},Pa=n=>({id:n,level:1,hp:100,attack:100}),eg=()=>({v:1,team:["ember","brook","voltclaw"].map(Pa),foes:["fern","ashdrift","cinderwing"].map(Pa),pattern:0,mind:"game",foeHp:100,foeAttack:100,rules:Object.fromEntries(Kf.map(n=>[n[0],n[5]])),species:{}});tg=Object.freeze({layout:["Plassering av angrep",[["belt","Midt p\xE5 banen"],["tray","Nederst ved tommelen"]]],skin:["Uttrykk",[["arena","Som i spillet"],["parchment","Pergament"],["clear","Rent glass"]]],plates:["Livsm\xE5lere",[["full","Navn og element"],["bold","Stor m\xE5ler"],["quiet","Diskr\xE9"]]],spells:["Angrepsknapper",[["round","Runde"],["card","Kort"]]],backdrop:["Arena",[["0","Sunlit Grove"],["1","Phantom Falls"],["2","Eclipse Peak"]]],camera:["Kamera i angrep",[["0","Stille"],["50","Rolig"],["100","Som i spillet"]]],speed:["Tempo",[["0.6","Sakte"],["1","Vanlig"],["1.5","Raskt"],["2","Dobbelt"]]],motion:["Bevegelse",[["full","Full"],["low","Redusert"]]],art:["Grafikk",[["3d","3D"],["25d","2.5D"]]]}),ng=()=>({v:1,layout:"belt",skin:"arena",plates:"full",spells:"round",backdrop:"0",camera:"100",speed:"1",motion:"full",art:"3d"})});import{createRules as ig}from"../build/rules.mjs";function rg(n,e,t){let i=0;for(let r of[0,1])for(let s=0;s<3;s++){let o=n.teams[r][s],a=e.after.teams[r][s];if(!o.hp)continue;let c=r===t?-1:1;i+=c*(o.hp-a.hp),a.hp||(i+=c*55),i+=c*((a.mark&&!o.mark?7:0)+(a.freeze&&!o.freeze?9:0)+(a.haze&&!o.haze?9:0)+(a.burn*a.ticks+a.poison*a.poisonTicks-o.burn*o.ticks-o.poison*o.poisonTicks)*.8),i-=c*((a.ward-o.ward)*.16+(a.veil-o.veil)*.1+(a.thorns-o.thorns)*.4+(a.focus-o.focus)*3+(a.dodge&&!o.dodge?12:0))}return i+(e.interrupted?18:0)}function hu(n,e){if(typeof n!="string")return n;let t=r=>Math.round((r-1)*100)+"%",i=Math.round(e.haze*100);return n=n.replace("Deal 50% more",()=>"Deal "+t(e.steam)+" more").replace("Deal 20% more",()=>"Deal "+t(e.mark)+" more").replace("hit 20% harder",()=>"hit "+t(e.mark)+" harder").replace("gains 20% damage",()=>"gains "+t(e.mark)+" damage").replace("for 40% more damage",()=>"for "+t(e.shatter)+" more damage").replace("deals 40% more damage",()=>"deals "+t(e.shatter)+" more damage").replace("Next hit +40%",()=>"Next hit +"+t(e.shatter)).replace("Gain 2 focus",()=>"Gain "+e.markFocus+" focus"),e.haze===.5?n:n.replace("Haze halves their next hit",()=>"Haze cuts their next hit to "+i+"%").replace("Haze halves the target\u2019s next hit",()=>"Haze cuts the target\u2019s next hit to "+i+"%").replace("deals half damage",()=>"deals "+i+"% damage")}function id(n){let e=ed(n),{rules:t}=e,i=[e.team,e.foes],r=!1,s={rules:t,pattern:e.pattern,stats({hp:u,attack:h},d,m){let y=i[d]?.[m],x=y?y.level-1:0,p=d?[e.foeHp/100,e.foeAttack/100]:[1,1];return y?{hp:Math.max(1,Math.round(u*(1+x*nd.hp)*y.hp/100*p[0])),attack:Math.max(1,Math.round(h*(1+x*nd.attack)*y.attack/100*p[1]))}:{hp:u,attack:h}},opening(u){for(let h of[0,1])for(let d=0;d<3;d++)i[h][d]||(u.teams[h][d].hp=0);return u},species(u,h){let d=e.species[u],m=Object.fromEntries(Object.entries(h.moves).map(([y,x])=>{let p={...x,...d?.moves?.[y]};for(let f of["desc","hint"])p[f]&&(p[f]=hu(p[f],t));return[y,Object.freeze(p)]}));return{hp:d?.hp??h.hp,attack:d?.attack??h.attack,moves:Object.freeze(m)}},book(u){return Object.fromEntries(Object.entries(u).map(([h,d])=>[h,e.species[h]?.elements?Object.freeze({...d,elements:Object.freeze([...e.species[h].elements])}):d]))},think(u,{cast:h,allowed:d}){if(e.mind==="game"){if(r)return;r=!0;let g;try{g=o.intent(u)}finally{r=!1}return!g||d(u,g,1)?g:{actor:g.actor,target:u.teams[0][g.target]?.hp?g.target:u.teams[0].findIndex(b=>b.hp),move:"attack"}}if(!u||u.winner!==null)return null;let[m,y]=u.teams,x=g=>[0,1,2].filter(b=>g[b].hp),p=x(y),f=x(m);if(!p.length||!f.length)return null;if(e.mind==="calm")return{actor:p[u.turn%p.length],target:f[u.turn%f.length],move:"attack"};let w=null,v=-1/0;for(let g of p)for(let b of["attack","mark","skill","signature","ultimate"])for(let M of[0,1,2]){let T={actor:g,target:M,move:b};if(!d(u,T,1))continue;let E=rg(u,h(u,1,T),1);E>v+1e-9&&(v=E,w=T)}return w}},o=ig(s),a=(u,h)=>{let d=new Set(u.filter(Boolean).map(m=>m.id));return u.map(m=>{if(m)return m.id;let y=o.ids.find(x=>!d.has(x)&&!h.includes(x));return d.add(y),y})},c=a(e.team,["ashdrift"]),l=a(e.foes,["ashdrift"]);return{...o,config:e,team:c,foes:l,begin:()=>o.start(c,0,l),seats:i.map(u=>u.map(Boolean))}}var nd,rd=Ve(()=>{ie();uu();nd={hp:.054,attack:.048}});function dd(n,e){let t=fn.honors(n,e).filter(r=>fn.seats[0][n.indexOf(r.id)]),i=e.at(-1)?.beats.at(-1)?.after;return i&&sd("result",{winner:i.winner,turns:e.length,rows:t,left:i.teams[0].reduce((r,s)=>r+s.hp,0)}),t}var du,On,fn,sd,Kt,Ia,ws,ka,A3,gr,od,Qi,E3,ad,Da,ld,cd,ud,C3,R3,L3,hd,sg,Ht,Lo,P3,Po,Na,Fa,fd,pu,mu,gu,Yi,Ua,fu,Oe,zn=Ve(()=>{ie();rd();uu();du={};try{parent!==self&&parent.location.origin===location.origin&&(du=parent.dragonLabFight||{})}catch{}On=td(du.design),fn=id(du.config),sd=(n,e={})=>{parent!==self&&parent.postMessage({type:"dragon-lab-"+n,...e},location.origin)},{profile:Kt,preview:Ia,legal:ws,allMoves:ka,moves:A3,ids:gr,targetSide:od,intent:Qi,resolve:E3,alternatives:ad,project:Da,strong:ld,resisted:cd,beats:ud,affinity:C3,accepts:R3,recipients:L3,assistPoints:hd,criticalMultiplier:sg,book:Ht,library:Lo,signatures:P3}=fn,Po=Math.round((sg-1)*100),Na=n=>hu(n,fn.config.rules),Fa=[fn.config.rules.strikeFocus,fn.config.rules.markFocus],fd=n=>n<2?"+"+Fa[n]:"0",pu=Math.round((fn.config.rules.mark-1)*100)+"%",mu=n=>fn.statuses(n).map(e=>({...e,desc:Na(e.desc)})),gu=fn.combos.map(n=>({...n,desc:Na(n.desc)})),Yi=fn.arenas,Ua=(n=fn.team)=>fn.start(n,0,fn.foes);fu=new Map([["windfarers-arena-v1",JSON.stringify({squad:fn.team,arena:Number(On.backdrop),speed:1,mute:!0,low:On.motion==="low",sprites:On.art==="25d"})]]),Oe={getItem:n=>fu.get(n)??null,setItem:(n,e)=>{fu.set(n,String(e))},removeItem:n=>{fu.delete(n)}};Object.assign(document.body.dataset,{labLayout:On.layout,labSkin:On.skin,labPlates:On.plates,labSpells:On.spells,labShort:String(fn.seats[0].filter(Boolean).length<3)});new MutationObserver((n,e)=>{document.body.dataset.ready&&(e.disconnect(),sd("ready"))}).observe(document.body,{attributes:!0,attributeFilter:["data-ready"]})});var ie=Ve(()=>{zn()});var yu=Ve(()=>{ie();zn()});function pd(n){let{trigger:e,amount:t}=vu(n).passive;return og[e](t)}var It,xu,vu,og,_u=Ve(()=>{ie();It=(n,e,t,i,r,s,o,a)=>({role:n,hp:e,atk:t,hpStep:i,atkStep:r,passive:{name:s,trigger:o,amount:a}}),xu={enemy:{healthBase:120,powerBase:25,healthWeight:.68,powerWeight:.66},roles:{Bruiser:"Trade blows and stay in the fight.",Tank:"Switch in to absorb dangerous hits.",Assassin:"Pick a target and finish it before it strikes back.",Healer:"Restore injured teammates while fighting.",Mage:"Build focus for heavy elemental hits.",Controller:"Disrupt enemy attacks and limit their damage."},species:{ember:It("Bruiser",116,24,6,1,"Last Ember","grit",22),brook:It("Healer",104,23,5,1,"Spring Tide","aid",14),fern:It("Tank",168,17,9,1,"Stone Shell","armor",18),kite:It("Assassin",72,43,3,2,"Live Wire","ambush",12),cinder:It("Tank",161,20,8,1,"Copper Guard","opening",40),opal:It("Mage",96,31,4,2,"Moon Lens","magic",20),thicket:It("Bruiser",146,26,7,1,"Antler Rush","heavy",18),aurora:It("Mage",103,32,5,2,"Polar Lights","highMagic",26),star:It("Mage",113,34,4,2,"Solar Crown","sun",18),sunroot:It("Healer",132,22,6,1,"Bloom Chorus","chorus",8),skytide:It("Controller",128,24,6,1,"Cloud Veil","dampen",35),jade:It("Bruiser",149,28,7,1,"River Rush","flow",16),puff:It("Controller",127,19,6,1,"Bubble Screen","mist",28),sprig:It("Assassin",83,34,4,2,"Briar Ambush","prey",25),flint:It("Bruiser",142,27,7,1,"Fault Line","breaker",18),ribbon:It("Assassin",79,38,3,2,"Slipstream","clean",15),coral:It("Healer",116,25,5,1,"Rescue Chime","rescue",20),acorn:It("Tank",177,19,9,1,"Curl Up","curl",32),candle:It("Mage",91,30,4,2,"Long Wick","evenMagic",30),squall:It("Controller",135,25,7,1,"Wind Shear","shear",35),glacier:It("Tank",186,20,9,1,"Ice Bastion","ice",27),orchid:It("Healer",119,26,6,1,"Dew Mist","dew",7),comet:It("Assassin",88,40,3,2,"Meteor Chase","finish",30),eclipse:It("Controller",137,28,6,1,"Moonshadow","eclipse",45)}},vu=n=>xu.species[n.split("~")[0]],og={grit:n=>"Deal "+n+"% more damage at half health or less.",aid:n=>"Spells restore "+n+" HP to the most injured teammate.",armor:n=>"Take "+n+"% less damage from direct hits.",ambush:n=>"Deal "+n+"% more damage to a full-health foe.",opening:n=>"Take "+n+"% less damage while at full health.",magic:n=>"Spells deal "+n+"% more damage.",heavy:n=>"Deal "+n+"% more damage to a foe with higher current HP.",highMagic:n=>"Spells deal "+n+"% more damage above half health.",sun:n=>"Deal "+n+"% more damage on strong elemental hits.",chorus:n=>"Spells restore "+n+" HP to each living teammate.",dampen:n=>"Cut strong elemental hits against you by "+n+"%.",flow:n=>"Deal "+n+"% more damage while above half health.",mist:n=>"Cut incoming hits by "+n+"% while above half health.",prey:n=>"Deal "+n+"% more damage to injured foes above half health.",breaker:n=>"Deal "+n+"% more damage to foes with higher max HP.",clean:n=>"Deal "+n+"% more damage while at full health.",rescue:n=>"On hit, restore "+n+" HP to the most injured teammate at half health or less.",curl:n=>"Take "+n+"% less damage at half health or less.",evenMagic:n=>"Spells deal "+n+"% more damage in neutral matchups.",shear:n=>"Cut incoming spells by "+n+"%.",ice:n=>"Take "+n+"% less damage from foes with lower max HP.",dew:n=>"Every hit restores "+n+" HP to the most injured teammate.",finish:n=>"Deal "+n+"% more damage to foes at half health or less.",eclipse:n=>"Cut incoming hits by "+n+"% on power turns."}});var md,V3,H3,gd=Ve(()=>{ie();md={xp:10,pools:[[{id:"guard",title:"Stand firm",description:"Use Guard and win.",moves:["guard"]},{id:"switch",title:"Fresh wings",description:"Switch dragons and win.",moves:["switch"]},{id:"tag",title:"Wingmates",description:"Use a Tag Strike and win.",moves:["tag"]}],[{id:"technique",title:"First spark",description:"Cast a technique and win.",moves:["technique"]},{id:"skill",title:"Signature style",description:"Use a signature attack and win.",moves:["skill"]},{id:"ultimate",title:"At full power",description:"Cast an ultimate and win.",moves:["ultimate"]}],[{id:"relay",title:"Pass the torch",description:"Use both a technique and a Tag Strike to win.",moves:["technique","tag"]},{id:"closing",title:"Closing flourish",description:"Make a signature or ultimate your winning move.",finish:["skill","ultimate"]},{id:"handoff",title:"Changing tides",description:"Switch dragons and use a signature attack to win.",moves:["switch","skill"]},{id:"safe",title:"Safe passage",description:"Use Guard and win with all three dragons alive.",moves:["guard"],survive:!0}]]},V3=10080*60*1e3,H3=Date.UTC(1970,0,5)});var yd=Ve(()=>{ie();bu()});var ag,kt,xd,Mu,Su=Ve(()=>{ie();ag={ember:[[71,44,48,58,23,66],[78,39,51,53,24,65],[80,36,51,52,23,64]],brook:[[76,43,59,53,33,64],[82,40,64,50,28,58],[85,41,63,54,30,57]],fern:[[77,43,53,55,30,63],[79,42,55,54,30,62],[83,42,56,53,30,60]],kite:[[79,48,63,53,35,58],[82,46,63,52,37,55],[87,47,68,50,36,54]],cinder:[[74,47,51,56,24,60],[78,48,54,55,22,60],[81,48,55,55,23,61]],opal:[[74,31,59,55,31,80],[79,36,60,56,29,77],[83,38,61,56,28,75]],thicket:[[77,43,52,55,28,69],[79,41,53,54,27,68],[80,39,54,53,27,72]],aurora:[[77,43,55,55,29,60],[80,35,57,53,27,64],[82,30,58,53,29,63]],star:[[71,41,50,54,34,74],[76,39,52,53,32,74],[77,35,54,54,33,73]],sunroot:[[72,42,52,57,24,76],[74,41,54,58,31,75],[78,40,57,58,31,76]],skytide:[[77,42,65,53,30,69],[81,42,66,51,33,73],[81,34,67,50,30,70]],jade:[[78,47,56,54,26,55],[81,44,56,54,28,55],[83,44,58,55,29,56]],puff:[[70,49,51,58,29,66],[78,44,53,56,26,64],[80,42,56,56,26,64]],sprig:[[75,43,55,56,29,49],[77,39,57,55,31,51],[80,40,58,54,30,48]],flint:[[72,43,54,54,30,54],[74,42,54,54,29,55],[78,41,56,54,29,54]],ribbon:[[80,49,64,55,33,54],[81,47,64,54,33,53],[85,46,64,53,32,56]],coral:[[75,41,57,54,30,62],[81,35,61,52,27,66],[83,38,61,52,28,63]],acorn:[[72,36,51,51,30,63],[77,36,53,52,29,65],[80,37,54,52,31,65]],candle:[[60,49,50,64,33,75],[68,44,53,60,33,73],[70,41,54,59,35,72]],squall:[[78,47,59,56,30,71],[80,44,59,55,29,73],[82,35,61,55,27,70]],glacier:[[76,46,53,55,29,66],[79,44,54,54,29,65],[84,41,55,53,29,64]],orchid:[[77,39,56,56,28,76],[81,34,58,55,28,73],[84,34,58,54,30,69]],comet:[[78,47,62,52,31,48],[80,45,62,52,29,47],[83,44,63,52,36,44]],eclipse:[[76,48,56,56,28,71],[78,44,56,55,27,70],[80,36,58,52,27,70]]},kt=(n,e)=>ag[n][e].map(t=>t/100),xd=["Common","Uncommon","Rare","Epic","Legendary"],Mu={ember:[0,"Cinder bars","Rosefire",-30,"#fff27a",...kt("ember",1),4.7],brook:[0,"Tide pearls","Deepwater",34,"#aeffff",...kt("brook",1),3.6],fern:[0,"Fern veins","Autumn",-46,"#ffef91",...kt("fern",1),3.1],kite:[1,"Thunder forks","Volt blue",-56,"#fffb98",...kt("kite",1),5.7],cinder:[1,"Forge plates","Brass",27,"#fff4b0",...kt("cinder",1),3.3],opal:[2,"Lunar crescents","Orchid ice",66,"#ffe8ff",...kt("opal",1),3.7,"Pearl orbit"],thicket:[2,"Blossom rings","Redwood",-32,"#ffadcc",...kt("thicket",1),2.8,"Petal orbit"],aurora:[3,"Peacock eyes","Borealis",-97,"#87fffd",...kt("aurora",1),4.2,"Aurora crest"],star:[4,"Solar flares","White flame",-43,"#ffffca",...kt("star",1),4.9,"Solar crown"],sunroot:[1,"Sun petals","Wild lilac",-88,"#ffeffc",...kt("sunroot",1),3.2],skytide:[3,"Cloud spirals","Dusk",53,"#fff5bb",...kt("skytide",1),3.5,"Cloud crest"],jade:[4,"Crystal facets","Royal sapphire",60,"#ffe997",...kt("jade",1),3.9,"Jade crown"],puff:[0,"Bubble rings","Raspberry mist",141,"#efffff",...kt("puff",1),3.8],sprig:[0,"Vine curls","Maple blush",-112,"#f0ff92",...kt("sprig",1),4.2],flint:[1,"Fault lines","Blue basalt",-152,"#ffca69",...kt("flint",1),2.7],ribbon:[1,"Kite knots","Seafoam",-107,"#fff5ac",...kt("ribbon",1),5.9],coral:[2,"Shell fans","Lagoon",-52,"#ffdbbe",...kt("coral",1),3.9,"Reef orbit"],acorn:[2,"Oak scales","Mulberry",-68,"#d8ff8f",...kt("acorn",1),2.6,"Amber orbit"],candle:[1,"Wax drops","Ice lantern",159,"#fff4af",...kt("candle",1),4.6],squall:[2,"Gale chevrons","Rose thunder",91,"#fff575",...kt("squall",1),3.4,"Voltage orbit"],glacier:[3,"Frost spires","Polar violet",72,"#dbffff",...kt("glacier",1),2.9,"Rime crest"],orchid:[3,"Orchid masks","Sunset garden",-83,"#ffb4ef",...kt("orchid",1),3.7,"Bloom crest"],comet:[4,"Meteor trails","Ghost fire",-153,"#ffe981",...kt("comet",1),5.1,"Meteor crown"],eclipse:[4,"Moon sigils","Crimson dusk",105,"#ffe899",...kt("eclipse",1),3.8,"Lunar crown"]}});var vd,Hr,dM,pM,mM,gM,bu=Ve(()=>{ie();_u();gd();yd();Su();vd=[["Nest",0,0],["Ember Den",30,0],["Tide Hall",35,1],["Root Grove",40,2],["Storm Spire",50,3],["Forge",60,4],["Watchtower",75,5]],Hr={identity:xu,dailyTeam:{ember:[106,22],brook:[112,20],fern:[126,18]},collection:{pageSize:8,families:[{id:"first",name:"First Flight",members:["ember","brook","fern","kite"],coins:30,food:12},{id:"roots",name:"Sunlit Roots",members:["ember","fern","sunroot"],coins:30,food:14},{id:"shallows",name:"Reed Pool",members:["brook","puff","sprig"],coins:40,food:16},{id:"forge",name:"Ember Forge",members:["cinder","flint","candle"],coins:55,food:20},{id:"gale",name:"Wind Riders",members:["kite","ribbon","squall","skytide"],coins:65,food:24},{id:"reef",name:"Crystal Reef",members:["opal","coral","jade"],coins:75,food:28},{id:"bloom",name:"Old Canopy",members:["thicket","acorn","orchid"],coins:75,food:28},{id:"polar",name:"Polar Night",members:["aurora","glacier","eclipse"],coins:90,food:32},{id:"stars",name:"Star Seekers",members:["star","comet","jade","eclipse"],coins:120,food:40}]},journey:{week:md,levelXP:100,ranks:["Deckhand","Scout","Wayfinder","Cloud Rider","Navigator","Pathfinder","Sky Captain","Star Seeker","Windcaller","Windfarer"],chapters:[{title:"First Light",intro:"I\u2019m Mira. My compass went dark in the storm. Let\u2019s feed your crew and look for its first spark on Reed Beach.",tasks:[["beach","A spark in the sand","Win at Reed Beach.","wins",1,"map",40,20,0],["meal","A hungry friend","Feed any dragon one meal.","meals",1,"care",30,0,8],["farm","Roots in Tidehaven","Build a Farm on your island.","farms",1,"buildings",30,15,0]]},{title:"Ember Trail",intro:"That spark points inland. A warm den will keep our little ones safe while we search Ember Cave.",tasks:[["grow","Growing wings","Raise a dragon to level 2.","level",2,"care",30,0,12],["den","A roof for the crew","Build any elemental habitat.","dens",1,"buildings",30,25,0],["cave","Follow the embers","Clear the first three expeditions.","wins",3,"map",40,30,0]]},{title:"The Reef Bell",intro:"Hear that bell under the waves? Jadestream guards the second spark. Train at the Academy before taking on Mist Reef.",tasks:[["school","School on the shore","Build the Dragon Academy.","school",1,"buildings",30,20,0],["practice","A lesson in courage","Complete one Academy lesson.","lessons",1,"academy",40,0,16],["reef","Ring the bell","Defeat Jadestream at Mist Reef.","wins",4,"map",50,40,0]]},{title:"Through the Canopy",intro:"The compass points to a green flame. Claim Cinder Ridge and follow the old roots to Starflare\u2019s temple.",tasks:[["ridge","A wider horizon","Unlock Cinder Ridge.","ridge",1,"islands",40,35,0],["upgrade","Room to grow","Upgrade a building to level 2.","buildingLevel",2,"upgrade",40,0,18],["temple","The hidden flame","Defeat Starflare at Root Temple.","wins",8,"map",50,45,0]]},{title:"Northern Lights",intro:"We\u2019ve found a trail of stars above the trees. We need a strong flier to cross the clouds at Aurora Peak.",tasks:[["adult","A seasoned flier","Raise a dragon to level 12.","level",12,"care",40,0,24],["stars","Read the sky","Earn 18 campaign stars.","stars",18,"stars",50,40,0],["peak","Into Northsail","Reach and clear Aurora Peak.","wins",9,"map",50,50,0]]},{title:"The Last Beacon",intro:"One spark left. We\u2019ll need every lesson and the light from a hidden vault to guide Eclipsewing home.",tasks:[["scholar","All three arts","Clear all three Academy lessons.","lessons",3,"academy",50,0,30],["vault","Beyond the chart","Win any hidden trial.","trials",1,"trial",60,50,0],["beacon","Light the beacon","Win the Sky Guardian expedition.","wins",12,"map",70,60,0]]}],ending:"The compass shines again. Every dragon can follow its light home. Keep the helm, Keeper. The next chart is yours to draw.",side:[["pair","Two of a kind","Start a pair in the Nest.","pairs",1,"nest",30,15,0],["hatch","A little miracle","Hatch your first dragon.","hatched",1,"nest",40,0,20],["wild","Wild at heart","Hatch a Wild dragon.","wild",1,"wild",40,25,0],["friend","My favorite","Star a friend in the Sanctuary.","favorite",1,"sanctuary",20,0,8],["decor","Make it yours","Place a decoration.","decor",1,"decor",20,10,0],["twelve","A colorful crew","Discover 12 distinct species.","species",12,"book",50,35,0],["bay","The other shore","Unlock Petal Bay.","bay",1,"islands",50,45,0],["flock","Full flight","Raise three dragons to level 3.","flock",3,"care",50,0,25],["alltrials","Secrets of the isles","Win all three hidden trials.","trials",3,"trial",60,60,0]],honors:[["pilot","Reef Pilot","Win your first expedition.","wins",1,14,"#127e9b"],["bloom","Dawn Bloom","Reach Keeper level 2.","rank",2,10,"#bb4562"],["keeper","Nest Keeper","Hatch a dragon.","hatched",1,7,"#9254bc"],["sage","Academy Sage","Master all three lessons.","lessons",3,12,"#266cba"],["pioneer","Isle Pioneer","Reach Keeper level 5.","rank",5,0,"#149775"],["aurora","Aurora Rider","Reach Keeper level 7.","rank",7,2,"#ae5b2f"],["voyager","Sky Warden","Defeat Eclipsewing.","wins",12,8,"#813390"],["crown","Star Crown","Earn all 36 campaign stars.","stars",36,11,"#c98213"],["legend","Windfarer","Reach Keeper level 10.","rank",10,4,"#c43b28"],["elder","Dragon Elder","Raise a dragon to level 20.","level",20,9,"#008879"],["master","Eclipse Master","Complete all 12 Master expeditions.","master",12,3,"#534dba"],["zenith","Zenith","Earn all 36 Master stars.","masterStars",36,13,"#a95027"]]},genetics:{odds:{"00":[80,16,3,.9,.1],"01":[58,30,9,2.5,.5],"02":[30,40,25,4,1],"03":[20,35,30,12,3],"04":[10,25,35,22,8],11:[28,50,17,4,1],12:[14,40,35,9,2],13:[7,27,41,20,5],14:[3,17,37,33,10],22:[0,15,60,22,3],23:[0,9,41,42,8],24:[0,4,31,50,15],33:[0,0,20,65,15],34:[0,0,12,53,35],44:[0,0,5,35,60]},mutations:{"Alternate color":15,"Rare markings":8,"Special horns":5,"Unique wings":3,"Elemental aura":2,Albino:.5,Prismatic:.1},inheritancePoints:25,legendaryPoints:1,guaranteeAt:20,rewardStars:36,hpBonus:[0,2,4,6,8],atkBonus:[0,0,1,1,2],nicknameLimit:20},care:{beds:[1,2,3],secondHabitatWins:4,farmWins:[0,4,8],startFood:16,meals:4,serving:[4,6,8,10,12,14,16,18,21,24,27,30,34,38,42,46,50,54,60],yieldPercent:[100,125,150],crops:[{name:"Rubyberries",level:1,minutes:3,coins:0,food:8},{name:"Sungrain",level:2,minutes:10,coins:6,food:24},{name:"Moonplums",level:3,minutes:30,coins:15,food:48}]},land:{regions:[["Tidehaven",0,0,470,512],["Cinder Ridge",100,4,1250,276],["Petal Bay",180,8,1190,714]],millBonus:8,goods:[...vd.map((n,e)=>[...n,e===6?2:3,e===6?2:3,"Buildings",e]),["Market",25,0,3,2,"Buildings",9],["Windmill",55,2,3,3,"Buildings",16],["Dragon Fountain",30,1,2,2,"Decor",10],["Blossom Tree",15,0,2,2,"Decor",12],["Amethyst",20,2,2,2,"Decor",13],["Lantern",6,0,1,1,"Decor",14],["Garden Fence",8,0,2,1,"Decor",15],["Sun Guardian",120,8,3,3,"Decor",17],["Ancient Arch",45,3,3,2,"Decor",11],["Brush",10,0,2,2,"Obstacle",7],["Boulders",25,0,2,2,"Obstacle",8],["Ruins",50,0,2,2,"Obstacle",11],["Farm",25,0,3,3,"Buildings",18],["Dragon Academy",60,1,3,3,"Buildings",21]]},academy:{building:20,power:1,vitality:6,recovery:2,alternatives:{Fire:{technique:{name:"Smoke Screen",scale:1.02,weaken:.38,counters:1},skill:{name:"Phoenix Feather",scale:1.52,heal:19,expose:.18},ultimate:{name:"Forge Heart",scale:2.05,heal:26,weaken:.42,counters:2}},Water:{technique:{name:"Brine Fang",scale:1.2,expose:.12},skill:{name:"Riptide Spear",scale:1.83,expose:.27},ultimate:{name:"Tidal Lance",scale:2.49,expose:.32,refund:1}},Nature:{technique:{name:"Nectar Sip",scale:1.03,heal:12},skill:{name:"Snaring Vines",scale:1.48,freeze:!0},ultimate:{name:"Briar Storm",scale:2.36,burn:8,ticks:2,expose:.24}},Storm:{technique:{name:"Rain Charm",scale:1.04,heal:10},skill:{name:"Chain Spark",scale:1.56,burn:6,ticks:2,refund:1},ultimate:{name:"Thunder Ward",scale:2,freeze:!0,heal:19}}},student:{hp:100,atk:20},lessons:[{name:"Element Relay",objective:"Mark a rival, then trigger a combo with Tag Strike.",target:4,minTurns:4,hp:220,atk:10,focus:0},{name:"Break the Cage",objective:"Stop Briar Cage with your signature.",target:2,minTurns:2,hp:360,atk:14,focus:1},{name:"Final Blow",objective:"Knock out the rival with a direct ultimate.",target:5,minTurns:4,hp:80,atk:24,focus:0}]},phaseMs:1800*1e3,removal:{Kratt:10,Stein:25},plots:vd,buildStep:35,buildMax:3,hpBuff:6,atkBuff:2,shotMs:350,specialMs:590,powerInterval:3,powerScale:1.3,perfectFocus:2,duelHp:100,duelAtk:24,duelLimit:60,duelPoll:2200,growth:[1,5,12],evolutionMs:3e3,maxLevel:20,progression:{version:3,legacy:[1,5,8,12,15],firstFood:[8,12,20,36,42,52,66,86,88,100,116,156],replayFood:[12,14,16,20,22,24,26,30,32,36,40,48],suggested:[1,1,2,3,3,4,5,6,6,7,8,9],masterFirstCoins:120,masterReplayCoins:60,masterStarCoins:30,goals:{tag:"Use Tag Strike twice",guard:"Land a Perfect Guard",signature:"Cast two signatures",technique:"Use a technique",relay:"Switch the lead twice",ultimate:"Cast an ultimate",break:"Interrupt the guardian",survive:"Keep all three alive"}},mastery:{ranks:3,pointLevels:[2,7,12,15,20],fang:{title:"Sunfang",atk:2,threshold:.5,hunt:1.15,koFocus:1},scale:{title:"Tideguard",hp:12,bonusHeal:6,surviveHp:1},wing:{title:"Stormwing",startFocus:1,entryScale:.75,share:1}},advantageous:1.45,disadvantaged:.76,guardReduction:.42,guardHeal:8,precision:{sweepMs:1500,good:1.1,perfect:1.22,goodRadius:.17,perfectRadius:.075,centers:[.58,.71,.48,.63],feedbackMs:510},signatures:{ember:{kind:"Burning",burn:7,ticks:2},brook:{kind:"Frozen",freeze:!0},fern:{kind:"Mend",heal:20},kite:{kind:"Exposed",expose:.45},cinder:{kind:"Burning",burn:5,ticks:2,heal:7},opal:{kind:"Weakened",weaken:.3,counters:2,heal:6},thicket:{kind:"Weakened",weaken:.5,counters:2},aurora:{kind:"Exposed",expose:.25,refund:1},star:{kind:"Burning",burn:6,ticks:3},sunroot:{kind:"Mend",heal:14,refund:1},skytide:{kind:"Weakened",weaken:.35,counters:2,expose:.2},jade:{kind:"Frozen",freeze:!0,heal:6},puff:{kind:"Weakened",weaken:.65,counters:1,refund:1},sprig:{kind:"Mend",heal:12,expose:.3},flint:{kind:"Exposed",expose:.35,burn:6,ticks:1},ribbon:{kind:"Exposed",expose:.55},coral:{kind:"Mend",heal:24},acorn:{kind:"Weakened",weaken:.45,counters:1,heal:14},candle:{kind:"Burning",burn:9,ticks:1,refund:1},squall:{kind:"Weakened",weaken:.35,counters:3},glacier:{kind:"Frozen",freeze:!0,expose:.15},orchid:{kind:"Mend",heal:10,weaken:.25,counters:3},comet:{kind:"Burning",burn:12,ticks:1,expose:.25},eclipse:{kind:"Exposed",expose:.35,weaken:.5,counters:1}},abilities:{techniqueCost:1,ultimateCost:3,ultimateMs:820,techniques:{ember:{name:"Cinder Fang",scale:1.14,expose:.2},brook:{name:"Foam Guard",scale:1.06,weaken:.35,counters:1},fern:{name:"Briar Snare",scale:1.12,weaken:.25,counters:1},kite:{name:"Arc Needle",scale:1.1,burn:6,ticks:1},cinder:{name:"Copper Bash",scale:1.08,weaken:.3,counters:1},opal:{name:"Pearl Lance",scale:1.08,expose:.25},thicket:{name:"Thorn Toss",scale:1.16,expose:.15},aurora:{name:"Dawn Wind",scale:1.08,heal:9},star:{name:"Flare Lens",scale:1.04,expose:.28},sunroot:{name:"Solar Seed",scale:1.06,burn:4,ticks:2},skytide:{name:"Sail Cutter",scale:1.18,expose:.14},jade:{name:"Jade Coil",scale:1.12,weaken:.2,counters:2},puff:{name:"Dew Drop",scale:1.04,heal:12},sprig:{name:"Root Hook",scale:1.1,weaken:.3,counters:1},flint:{name:"Magma Bite",scale:1.12,burn:5,ticks:1},ribbon:{name:"Silk Current",scale:1.06,weaken:.22,counters:2},coral:{name:"Shell Echo",scale:1.1,expose:.23},acorn:{name:"Oak Spur",scale:1.08,expose:.24},candle:{name:"Lantern Kiss",scale:1.07,heal:10},squall:{name:"Wind Shear",scale:1.06,expose:.27},glacier:{name:"Ice Mirror",scale:1.1,heal:8},orchid:{name:"Petal Dart",scale:1.16,expose:.18},comet:{name:"Tail Sweep",scale:1.12,weaken:.27,counters:1},eclipse:{name:"Night Spark",scale:1.08,burn:5,ticks:2}},ultimates:{ember:{name:"Crown of Embers",scale:2.35,burn:10,ticks:2,expose:.2},brook:{name:"Winter Tide",scale:2.08,freeze:!0,heal:14},fern:{name:"Heart of the Grove",scale:2.12,heal:30,weaken:.35,counters:2},kite:{name:"Forked Horizon",scale:2.4,expose:.5,refund:1},cinder:{name:"Molten Aegis",scale:2.22,burn:8,ticks:2,weaken:.45,counters:1},opal:{name:"Moonlit Abyss",scale:2.2,weaken:.55,counters:2,heal:15},thicket:{name:"Ancient Grasp",scale:2.04,freeze:!0,expose:.38},aurora:{name:"Polar Tempest",scale:2.28,expose:.35,heal:18},star:{name:"Supernova",scale:2.48,burn:12,ticks:1,refund:1},sunroot:{name:"Solstice Bloom",scale:2.26,heal:25,refund:1},skytide:{name:"Eye of the Storm",scale:2.14,freeze:!0,expose:.28},jade:{name:"Emerald Maelstrom",scale:2.1,freeze:!0,weaken:.3,counters:2},puff:{name:"Fogbound Sea",scale:2.16,weaken:.6,counters:2,refund:1},sprig:{name:"Bramble Rush",scale:2.32,heal:16,expose:.34},flint:{name:"Caldera Crash",scale:2.36,expose:.4,burn:7,ticks:2},ribbon:{name:"Tempest Waltz",scale:2.3,expose:.6,weaken:.28,counters:1},coral:{name:"Song of the Deep",scale:2.06,heal:36,expose:.25},acorn:{name:"Ironwood Oath",scale:2.14,heal:24,weaken:.45,counters:2},candle:{name:"Everflame",scale:2.2,burn:9,ticks:3,heal:12},squall:{name:"Hurricane Fang",scale:2.34,weaken:.45,counters:2,refund:1},glacier:{name:"Absolute Zero",scale:2.02,freeze:!0,refund:1},orchid:{name:"Garden of Dreams",scale:2.08,freeze:!0,heal:15},comet:{name:"Orbital Blaze",scale:2.55,burn:10,ticks:1,expose:.16},eclipse:{name:"Total Eclipse",scale:2.24,expose:.5,weaken:.4,counters:2}},combos:{FireWater:{name:"Steam Burst",bonus:18},FireNature:{name:"Wildfire",burn:10,ticks:2},FireStorm:{name:"Thunderclap",expose:.55},NatureWater:{name:"Bloom",heal:24},StormWater:{name:"Static Surge",weaken:.5,counters:2},NatureStorm:{name:"Tailwind",refund:1,heal:8}}},tag:{bannerMs:500,cost:1,opener:.55,finisher:.85,knockoutFocus:1},focusMax:3,skillCost:2,skillMultiplier:1.72,switchReduction:.78,victoryBase:40,firstClearBonus:40,medalReward:20,scoreBase:1e3,scorePerTurn:22,scorePerHp:3,maxTurns:70,elements:["Fire","Water","Nature","Storm"],strong:{Fire:"Nature",Nature:"Storm",Storm:"Water",Water:"Fire"},dragons:[{id:"ember",name:"Embertail",element:"Fire",skill:"Solar Burst",color:"#ee8254",accent:"#ffcf6d",unlock:0,form:0},{id:"brook",name:"Reedwing",element:"Water",skill:"Tidal Wave",color:"#55beca",accent:"#a7f5e9",unlock:0,form:1},{id:"fern",name:"Mossback",element:"Nature",skill:"Primal Force",color:"#80b56a",accent:"#dbec9b",unlock:0,form:2},{id:"kite",name:"Galespark",element:"Storm",skill:"Thunder Trail",color:"#a89ce5",accent:"#ecdeff",unlock:1,form:3},{id:"cinder",name:"Copperhide",element:"Fire",skill:"Flame Crown",color:"#c56751",accent:"#ffd083",unlock:3,form:2},{id:"opal",name:"Pearlfin",element:"Water",skill:"Moon Current",color:"#668cd6",accent:"#d2f8ff",unlock:5,form:3},{id:"thicket",name:"Barkhorn",element:"Nature",skill:"Giant Root",color:"#557e62",accent:"#c8f3a1",unlock:7,form:0},{id:"aurora",name:"Northsail",element:"Storm",skill:"Sky Rift",color:"#9775c8",accent:"#ffb9ec",unlock:9,form:1},{id:"star",name:"Starflare",element:"Fire",skill:"Starfall",color:"#ef9c6a",accent:"#fff5ba",unlock:12,form:3},{id:"sunroot",name:"Sunroot",element:"Nature",skill:"Sun Bloom",color:"#dbab67",accent:"#edecaa",unlock:0,form:2,recipe:["ember","fern"]},{id:"skytide",name:"Skytide",element:"Storm",skill:"Cloudburst",color:"#78b7d6",accent:"#e0c6ff",unlock:6,form:1,recipe:["brook","kite"]},{id:"jade",name:"Jadestream",element:"Water",skill:"Jade Flood",color:"#53bca0",accent:"#d8ffbb",unlock:10,form:0,recipe:["fern","opal"]},{id:"puff",name:"Mistpuff",element:"Water",skill:"Bubble Barrage",color:"#62cdc9",accent:"#d0ffff",unlock:0,form:1,recipe:["ember","brook"],lore:"Mistpuff carries fresh rain in its cheeks and sneezes tiny clouds when startled."},{id:"sprig",name:"Sprigstep",element:"Nature",skill:"Briar Leap",color:"#70cb9a",accent:"#dcffab",unlock:1,form:2,recipe:["brook","fern"],lore:"A trail of curled ferns marks every shortcut Sprigstep takes through the woods."},{id:"flint",name:"Flintjaw",element:"Fire",skill:"Basalt Break",color:"#e57848",accent:"#ffba6a",unlock:3,form:0,recipe:["ember","cinder"],lore:"Flintjaw taps its heavy tail against the cliffs to hear where the lava runs."},{id:"ribbon",name:"Ribbonbolt",element:"Storm",skill:"Static Spiral",color:"#b98ee4",accent:"#ffe7ff",unlock:2,form:3,recipe:["ember","kite"],lore:"Sailors watch its fluttering horns to spot a change of wind before the sails turn."},{id:"coral",name:"Coralbell",element:"Water",skill:"Reef Chime",color:"#5f8cdb",accent:"#ffaea7",unlock:5,form:1,recipe:["brook","opal"],lore:"The shell on its tail rings at low tide to guide stranded reef fish home."},{id:"acorn",name:"Acornshield",element:"Nature",skill:"Oakwall Roll",color:"#ab6939",accent:"#cded75",unlock:7,form:2,recipe:["fern","thicket"],lore:"Acornshield curls around fallen seeds until their first roots take hold."},{id:"candle",name:"Candlewick",element:"Fire",skill:"Wick Flare",color:"#eaa447",accent:"#fff1bc",unlock:4,form:0,recipe:["cinder","fern"],lore:"On foggy nights Candlewick perches on the pier and lights the last boat in."},{id:"squall",name:"Squallfin",element:"Storm",skill:"Gale Sweep",color:"#6168ba",accent:"#fff382",unlock:6,form:3,recipe:["kite","cinder"],lore:"One sweep of its fins parts a rainstorm just long enough for the gulls to pass."},{id:"glacier",name:"Glacierune",element:"Water",skill:"Crystal Surge",color:"#85bde5",accent:"#e3ffff",unlock:9,form:1,recipe:["opal","aurora"],lore:"Each winter a new blue line freezes into its crest, recording the coldest night."},{id:"orchid",name:"Orchidveil",element:"Nature",skill:"Petal Veil",color:"#53b897",accent:"#ff9dde",unlock:8,form:2,recipe:["thicket","opal"],lore:"When its frill opens at dusk, moths gather to dance in the perfumed air."},{id:"comet",name:"Cometmane",element:"Fire",skill:"Meteor Pounce",color:"#ed5355",accent:"#ffe88b",unlock:12,form:0,recipe:["star","cinder"],lore:"Its fiery mane sheds gold sparks that drift over Tidehaven like a shower of stars."},{id:"eclipse",name:"Eclipsewing",element:"Storm",skill:"Midnight Arc",color:"#625faa",accent:"#ffdd76",unlock:11,form:3,recipe:["aurora","kite"],lore:"At midnight it stretches its wings across the bay and traces lost constellations."}].map(n=>({...n,...vu(n.id)})),atlas:{starsToReveal:6,trialFood:30,miniHp:12,miniAtk:2,bossHp:24,bossAtk:3,ward:.65,rootGuard:.8,stormFury:1.18},encounters:{threshold:.7,repeat:3,expose:.25,surgeMs:650,guardians:{ward:{name:"Riptide",window:1,scale:1.45,drain:1,hint:"Guard",element:"Water"},root:{name:"Briar Cage",window:2,scale:1.35,restore:10,hint:"Skill or Tag on Starflare",element:"Nature"},fury:{name:"Nightfall",window:1,scale:1.55,hint:"Switch or Tag",element:"Storm"}}},trials:[{name:"Sunken Vault",region:"Tidehaven",foes:["coral","puff","skytide"],hp:98,atk:24,target:15,boss:2,trial:0,coins:100},{name:"Thorn Maze",region:"Mosscrest",foes:["acorn","sunroot","orchid"],hp:175,atk:34,target:20,boss:2,trial:1,coins:160},{name:"Midnight Rift",region:"Northsail",foes:["glacier","squall","comet"],hp:245,atk:45,target:25,boss:2,trial:2,coins:220}],masterStages:[["Glasswater","puff sprig flint",218,43,22,10,60,156,"tag"],["Thunder Bay","aurora ribbon coral",226,45,23,10,66,182,"guard"],["Ashen Keep","candle jade cinder",231,46,25,11,72,208,"signature","mini"],["Tidal Crown","opal comet jade",250,47,24,12,80,234,"break","ward"],["Thornwatch","orchid acorn kite",256,49,25,12,86,254,"technique"],["Moon Garden","coral ember thicket",268,50,26,13,94,280,"relay"],["Blazing Grove","sunroot squall glacier",279,51,27,14,100,304,"ultimate","mini"],["Solar Thorn","ribbon opal star",290,52,27,15,108,336,"break","root"],["Frostline","glacier sprig squall",298,53,27,15,116,358,"signature"],["Falling Stars","star comet candle",300,55,26,16,124,390,"survive"],["Storm Citadel","skytide fern aurora",314,57,29,17,132,414,"tag","mini"],["Last Eclipse","jade star eclipse",326,59,30,18,148,480,"break","fury"]].map(([n,e,t,i,r,s,o,a,c,l],u)=>({name:n,foes:e.split(" "),hp:t,atk:i,target:r,level:s,food:o,firstFood:a,goal:c,master:u,region:["Tidehaven","Mosscrest","Northsail"][Math.floor(u/4)],...l?{trait:l,boss:2}:{}})),stages:[{name:"Reed Beach",region:"Tidehaven",foes:["brook","fern","ember"],hp:25,atk:15,target:7},{name:"Wind Pass",region:"Tidehaven",foes:["kite","fern","puff"],hp:53,atk:16,target:12},{name:"Ember Cave",boss:2,trait:"mini",region:"Tidehaven",foes:["ember","fern","flint"],hp:68,atk:21,target:13},{name:"Mist Reef",boss:2,trait:"ward",region:"Tidehaven",foes:["brook","kite","jade"],hp:86,atk:25,target:16},{name:"Verdant Ridge",region:"Mosscrest",foes:["fern","cinder","ribbon"],hp:102,atk:26,target:17},{name:"Pearl Strait",region:"Mosscrest",foes:["opal","kite","ember"],hp:123,atk:28,target:19},{name:"Scorched Woods",boss:2,trait:"mini",region:"Mosscrest",foes:["cinder","thicket","brook"],hp:144,atk:31,target:20},{name:"Root Temple",boss:2,trait:"root",region:"Mosscrest",foes:["thicket","fern","star"],hp:166,atk:34,target:22},{name:"Aurora Peak",region:"Northsail",foes:["aurora","kite","cinder"],hp:178,atk:36,target:22},{name:"Moon Lake",region:"Northsail",foes:["opal","aurora","thicket"],hp:197,atk:39,target:24},{name:"Stargate",boss:2,trait:"mini",region:"Northsail",foes:["star","opal","cinder"],hp:218,atk:43,target:25},{name:"Sky Guardian",boss:2,trait:"fury",region:"Northsail",foes:["thicket","aurora","eclipse"],hp:241,atk:46,target:27}]},dM=Hr.genetics,pM=Hr.mastery,mM=Hr.abilities,gM=Hr.academy});var wu,lg,_d,Ts,Io,Tu=Ve(()=>{ie();bu();Su();_u();wu=Object.freeze([...xd]),lg={voltclaw:["Voltclaw",0,"Assassin","Forked Spark","Live Current","The first hit deals 12% more damage."],ashdrift:["Ashdrift",0,"Controller","Drifting Haze","Soft Landing","Reduce the first hit taken by 10%."],cinderwing:["Cinderwing",1,"Bruiser","Coal Fan","Afterburn","A successful spell leaves a 4 HP burn for two turns."],duskfire:["Duskfire",2,"Mage","Black Flame","Last Light","Spells deal 18% more damage against a burning target."],nightveil:["Nightveil",0,"Controller","Ghostlight","Cold Shadow","Reduce incoming spell damage by 10%."],wraith:["Wraith",3,"Controller","Veil of Mists","Fade Away","The first strike below half health deals 40% less damage."],sunburst:["Sunburst",2,"Mage","Arc Flash","Solar Flare","A full focus bar boosts spell damage by 18%."],tempest:["Tempest",2,"Controller","Charged Cloud","Static Fog","A marked rival deals 18% less damage."],nightbolt:["Nightbolt",3,"Assassin","Silent Bolt","Night Hunt","Deal 24% more damage to a rival below half health."],brine:["Brinespark",1,"Healer","Salt Surge","Conductivity","When a spell lands, restore 8 HP to the weakest ally."],briar:["Briarthorn",2,"Tank","Thorn Ward","Backlash","Reflect 8 HP on the first direct hit each turn."],umbra:["Umbracrown",4,"Mage","Total Eclipse","Crown of Dusk","Spells against marked foes deal 25% more damage and restore 12 HP."],dew:["Dewdrop",0,"Healer","Dew Kiss","First Sip","The first heal on a wounded ally restores 5 extra HP."],soot:["Sootpaw",0,"Bruiser","Cinder Swipe","Warm Pads","Striking a burning rival restores 4 HP."],thimble:["Thimblethorn",1,"Tank","Burr Wall","Snag","The first rival to strike this dragon loses 6 HP."],glass:["Glasswing",1,"Assassin","Prism Cut","Fine Edge","Strikes deal 15% more damage to rivals at full HP."],nettle:["Nettlespark",1,"Bruiser","Stinging Lash","Static Barbs","After taking a spell hit, the next strike deals 9 extra damage."],moth:["Sunmoth",2,"Mage","Lantern Dust","Sunspots","Spells against marked rivals restore 10 focus."],bell:["Bellfrost",2,"Healer","Chime of Ice","Clear Note","Healing a marked ally also removes the mark."],hook:["Galehook",2,"Assassin","Scythe Dive","Crosswind","The first strike after switching in deals 20% more damage."],fox:["Foxfire",2,"Controller","Phantom Trail","Decoy","The first time a rival marks this dragon, that rival is also marked."],amber:["Amberkeep",3,"Tank","Resin Guard","Hardening","Each hit taken reduces the next hit by 5%, up to 20%. Switching out resets the reduction."],lace:["Moonlace",3,"Healer","Silver Thread","Moon Pool","Healing another dragon also restores 12 HP to Moonlace."],rime:["Rimefang",3,"Bruiser","Hail Bite","Cold Snap","The first strike below half HP deals 24 extra damage."],dawn:["Dawnchorus",4,"Healer","Morning Song","First Light","Once per battle, when an ally falls below half HP and survives, restore 25 HP to that ally."],solstice:["Solstice",4,"Tank","Sunwheel","Longest Day","Once per battle, a hit that would knock out Solstice leaves it at 1 HP."]},_d=[["ember","Fire",106,"","Banked heat","Attack","One of the two flame keepers in your first nest."],["brook","Water",103,"","River sense","HP","A spring healer in your first nest."],["fern","Nature",110,"","Thick hide","HP","A guardian from the first grove in your nest."],["voltclaw","Electric",108,"","Quick paws","Attack","The striped hunter in your first nest."],["ashdrift","Smoke",104,"ember brook","Soft wings","HP","Cool a flame with river water. Catch the smoke before it clears."],["cinderwing","Fire Smoke",133,"ember ember","Hot ash","Attack","Bring together two different Embertails. One flame smoulders inside the other."],["duskfire","Fire Dark",159,"ember cinderwing","Night sight","Attack","Return the smoky flame to a pure flame. The embers turn black."],["nightveil","Dark",111,"ashdrift duskfire","Silent flight","Attack","Let pure smoke smother the last light in a black flame."],["wraith","Smoke Dark",198,"ashdrift nightveil","Mist walker","HP","Give the drifting smoke a shadow of its own."],["sunburst","Fire Electric",163,"ember voltclaw","Superheated","Attack","Send a striped hunter\u2019s spark through a living flame."],["tempest","Smoke Electric",155,"ashdrift voltclaw","Cloud runner","Attack","Charge a cloud of pure smoke with the striped hunter."],["nightbolt","Dark Electric",202,"nightveil voltclaw","Silent strike","Attack","Send a spark through the blue ghost flame of the night."],["brine","Water Electric",129,"brook voltclaw","Salt scales","HP","A river healer and a striped hunter cross paths in the surf."],["briar","Nature Dark",166,"fern nightveil","Barbed hide","HP","Grow thorns where the forest meets the blue ghost flame."],["umbra","Dark Smoke Electric",248,"wraith nightbolt","Eclipse bearer","Attack","Bind the ghost of the mist to the lightning that hunts after dusk."],["kite","Storm",131,"brook tempest","Tailwind","Attack","Rain falls when a river meets a charged cloud. Follow the wind."],["cinder","Fire Earth",139,"ember ashdrift","Copper scales","HP","Temper glowing ash in the heat of an Embertail."],["opal","Water Light",161,"brook brine","Pearl scales","HP","Let a river healer wash the salt from a charged pearl."],["thicket","Nature Earth",165,"fern sunroot","Rooted","HP","Return the sun-warmed roots to the first grove to grow a horned oak."],["aurora","Storm Light",207,"kite opal","Polar wind","Attack","Carry the light of a pearl into a thundercloud."],["star","Fire Light",246,"sunburst aurora","Starlight","Attack","Bring the sun\u2019s electric flare to the northern lights."],["sunroot","Nature Fire",134,"ember fern","Sun fed","HP","Warm the forest guardian with a little living fire."],["skytide","Water Storm",194,"brook kite","Rain caller","HP","Lift river water on the wings of a storm."],["jade","Water Nature",242,"brook orchid","Jade scales","HP","Bathe the dusk orchid in the first river until its scales turn to jade."],["puff","Water Smoke",105,"brook ashdrift","Bubble breath","Attack","Send smoke back over the river until it becomes a fine mist."],["sprig","Nature Water",108,"brook fern","Spring step","Attack","Water the first grove to wake its smallest sprout."],["flint","Earth Fire",137,"ember cinder","Basalt hide","HP","Heat the copper guardian in a pure flame until the rocks split."],["ribbon","Storm Fire",132,"ember kite","Wind dancer","Attack","Let the storm catch a flame and pull it into a ribbon."],["coral","Water Light",158,"brook opal","Reef call","HP","A river healer can make a moon pearl ring like a bell."],["acorn","Nature Earth",164,"fern thicket","Oak plates","HP","Bring the horned oak back to its first grove for shelter."],["candle","Fire Nature",130,"cinder fern","Wax coat","HP","A copper spark and leaves can keep a tiny flame alive."],["squall","Storm Earth",168,"kite cinder","Gust rider","Attack","Let a storm catch the edge of a copper shell."],["glacier","Ice Light",199,"opal aurora","Glacial shell","HP","Chill a moon pearl under the northern lights."],["orchid","Nature Light",201,"thicket opal","Night bloom","HP","A horned tree flowers when a moon pearl opens."],["comet","Fire Earth Light",252,"star cinder","Meteor core","Attack","Wrap a burning star in copper and cast it across the sky."],["eclipse","Storm Dark Light",255,"aurora kite","Night sky","HP","Fold the northern lights back into their first storm."],["dew","Water Nature",103,"sprig puff","Morning mist","HP","Catch a bead of river mist on the smallest sprout."],["soot","Fire Smoke",110,"candle ashdrift","Coal paws","Attack","Blow a soft cloud of ash over a tiny candle flame."],["thimble","Nature Earth",135,"acorn sprig","Burr shell","HP","Tuck a sprout under the round shield of an acorn."],["glass","Ice Earth",138,"flint glacier","Obsidian edge","Attack","Strike a flint against a glacier to cut a wing of glass."],["nettle","Nature Electric",131,"briar voltclaw","Prickly vines","Attack","Send the striped hunter\u2019s spark down a thorny briar."],["moth","Light Nature",157,"dew candle","Sun dust","Attack","A dewdrop catches a candle\u2019s glow. Something stirs in the leaves."],["bell","Water Ice",160,"coral glass","Frozen chime","HP","Ring a coral bell with the edge of a glass wing."],["hook","Storm Fire",166,"ribbon squall","Hooked tail","Attack","Let a squall curl a bright ribbon into a hook."],["fox","Smoke Dark",162,"soot nightveil","False trail","HP","Follow sooty paw prints into the night veil. Three lights lead you astray."],["amber","Earth Nature Electric",204,"thimble nettle","Amber plates","HP","Seal a stinging nettle in the resin of a thimble-shaped burr."],["lace","Light Dark",196,"moth fox","Silk mantle","HP","Guide a sunlit moth towards the fox\u2019s three ghost lights."],["rime","Ice Storm",206,"bell hook","Frost bite","Attack","Swing a frozen bell from the hook of a gale. Listen for the crack of hail."],["dawn","Nature Light",244,"lace amber","Song feathers","HP","Drape moonlit lace over an amber keep. The first note wakes the forest."],["solstice","Ice Light Storm",254,"dawn rime","Sun disc","HP","Let the dawn chorus reach the fangs of winter. The sun holds still above the ice."]],Ts=Object.freeze(_d.map(n=>n[0])),Io=Object.freeze(Object.fromEntries(_d.map(([n,e,t,i,r,s,o],a)=>{let c=Hr.dragons.find(b=>b.id===n),[l,u,h,d,m,y]=c?[c.name,Mu[n][0],c.role,c.skill,c.passive.name,pd(n)]:lg[n],x=Object.freeze(i?i.split(" "):[]),p=Object.freeze(e.split(" ")),f={Tank:.69,Bruiser:.57,Controller:.53,Mage:.41,Healer:.54,Assassin:.35}[h],w=(u+1)*(s==="HP"?4:1),v=Math.round(2*t*f)+(s==="HP"?w:0),g=Math.round(t*(1-f)/2)+(s==="Attack"?w:0);return[n,Object.freeze({id:n,no:a+1,name:l,tier:u,rarity:wu[u],elements:p,role:h,skill:d,trait:r,traitStat:s,traitBonus:w,passive:m,effect:y,power:t,hp:v,attack:g,parents:x,hint:o})]})))});function cg(n,e){return!ko.has(n)||!ko.has(e)?null:Au.get(Md(n,e))??null}function ug(){return{version:2,roster:Eu.map((e,t)=>({id:t+1,species:e,parents:[],generation:0}))}}function bd(n,e){if(!Number.isSafeInteger(e)||e<1||e>n.roster.length)return null;let t=n.roster[e-1];return t?.id!==e||!ko.has(t.species)||!Number.isSafeInteger(t.generation)||t.generation<0?null:t}function hg(n,e,t){if(!Sd(n)||e===t)return null;let i=bd(n,e),r=bd(n,t);if(!i||!r)return null;let s=cg(i.species,r.species);return s?{id:n.roster.length+1,species:s,parents:[Math.min(e,t),Math.max(e,t)],generation:1+Math.max(i.generation,r.generation)}:null}function wd(n){let e=ug();try{let t=typeof n=="string"?JSON.parse(n):n;if(!Sd(t))return e;for(let i of e.roster){let r=t.roster[i.id-1];if(r?.id!==i.id||r.species!==i.species||!Array.isArray(r.parents)||r.parents.length)return e}for(let i=Eu.length;i<t.roster.length;i++){let r=t.roster[i];if(r?.id!==i+1||!Array.isArray(r.parents)||r.parents.length!==2)break;let s=hg(e,r.parents[0],r.parents[1]);if(!s||r.species!==s.species)break;e.roster.push(s)}}catch{}return e}var Eu,ko,Md,Au,Sd,Td=Ve(()=>{ie();Tu();Eu=["ember","ember","brook","fern","voltclaw"],ko=new Set(Ts),Md=(n,e)=>JSON.stringify(n<e?[n,e]:[e,n]),Au=new Map;for(let n of Ts){let{parents:e}=Io[n];if(!e.length)continue;let[t,i]=e,r=Md(t,i);if(e.length!==2||!ko.has(t)||!ko.has(i)||Au.has(r))throw new Error("Invalid or duplicate family recipe for "+n);Au.set(r,n)}Sd=n=>n?.version===2&&Array.isArray(n.roster)&&n.roster.length>=Eu.length});var Ad=Ve(()=>{ie();Td()});function Cu(n,e,t){let{min:i,max:r}=Math,s=t-e,o=(e+t)/2,a=n/2,c=s>=n*.92,l=[[],[]],u=[],h,d=(m,y,x)=>({x:m,y,w:x});if(c){h=i(n*.166,s*.138,86),h=r(44,h);let m=i(h*1.16,n*.194);for(let g=0;g<5;g++)u.push({x:a+m*(g-2),y:o+((g-2)**2*.068-.123)*h});let y=i(n*.444,s*.252,248),x=i(n*.297,s*.185,176),p=i(n*.324,y*.997),f=s-h,w=i(20,Math.max(0,(f-360)*.066)),v=y*.81+h*.5;l[0].push(d(a,o+v+w*.64,y)),l[1].push(d(a,o-.59*h-y*.22-35-w*.2,y));for(let g of[-1,1])l[0].push(d(a+g*p,t-x*.225-30-w*.22,x)),l[1].push(d(a+g*p,e+.806*x+3+w*.34,x))}else{h=r(44,i(s*.175,n*.095,82));let m=i((s-h-6)/4,h*1.15),y=Math.sqrt(r(0,(h+5)**2-m**2))*.5;for(let g=0;g<5;g++)u.push({x:a+(y?g%2?y:-y:(.13-(g-2)**2*.066)*h),y:o+(g-2)*m});let x=i(n*.5,s*1.48,725),p=i(x*.51,s*.59,264),f=i(x*.365,s*.39,185),w=i(x*.48,r(h*.68+p*.48,x*.39)),v=i(x*.795,x-f*.535);for(let g of[0,1]){let b=g?1:-1;l[g]=[d(a+b*w,o+p*.24,p),d(a+b*v,o-s*.259+f*.265,f),d(a+b*v,o+s*.236+f*.265,f)]}}return{seats:l,belt:u,tall:c,size:h,width:n,top:e,bottom:t,mid:o}}var Ed=Ve(()=>{ie()});function Cd(n,e,t){let i=Cu(n,e,t),r=i.size*1.16+8;if(On.layout!=="tray"||t-e<(i.tall?340:430))return i;let s=Cu(n,e,t-r),o=t-i.size*.5-4,a=Math.min(i.size*1.2,(n-i.size-10)/4),c=s.tall?i.size*.3:0;for(let l of s.seats[0])l.y-=c*.55;return s.seats[1][0].y+=c,s.belt=[-2,-1,0,1,2].map(l=>({x:n/2+l*a,y:o})),Object.assign(s,{size:i.size,bottom:t-r,clear:0})}var Rd=Ve(()=>{ie();Ed();zn()});function fg([n,e]){let t=e.map((i,r)=>'<stop offset="'+r/(e.length-1)+'" stop-color="#'+i+'"/>');return'<linearGradient id="a5-paint-'+n+'" x1="36%" y1="0%" x2="56%" y2="100%">'+t.join("")+"</linearGradient>"}function As(n){let e=String(n).toLowerCase();return Object.hasOwn(Id,e)?'<svg class="glyph" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><use href="#a5-icon-'+e+'"/></svg>':""}var we,Ru,Ld,Pd,q,Gr,dn,Ci,Rt,Id,kd,Lu=Ve(()=>{ie();we="#101c39",Ru={gold:["ffffe5","ffe969","ffac24","bc5007"],metal:["fff","d9fff9","73cfff","5983c6"],flame:["ffef4c","ff9d0b","ff4117","be0d36"],heat:["fffdec","fff24e","ffac04"],ruby:["ffbb75","ff574c","eb205d","9f0b4c"],tide:["bfffff","41f6fd","2198ef","2347a5"],foam:["fff","adfff8","39d8ff"],sprout:["f3ff98","b3f52e","51cd28","098261"],fern:["a0f587","43c741","00845c"],flash:["fffde5","fff77b","ffcf13","ff7800"],ash:["fff4e4","ebdffd","a0a3cc","625b92"],shade:["c1adf8","8360cb","3d2f7c","151633"],night:["b0afff","755cef","4c2799","2f1853"],soul:["ffffff","7fffee","3bddff","5570f0"],prism:["ffe4c5","ff8af5","c143f4","7533ac"]};Ld=n=>Object.hasOwn(Ru,n)?"url(#a5-paint-"+n+") #"+Ru[n][1]:n,Pd=(n,e,t)=>'fill="'+Ld(n)+'" stroke="'+(e?Ld(e):"none")+'" stroke-width="'+t+'"',q=(n,e,t,i=3.2)=>'<path d="'+n+'" '+Pd(e,t,i)+"/>",Gr=(n,e,t=2)=>q(n,"none",e,t),dn=(n,e,t,i,r,s=3.2)=>'<circle cx="'+n+'" cy="'+e+'" r="'+t+'" '+Pd(i,r,s)+"/>",Ci=n=>n+'<g transform="translate(64 0) scale(-1 1)">'+n+"</g>",Rt=(n,e,t,i="#fff")=>'<g transform="translate('+n+" "+e+") scale("+t/8+')">'+q("M0-8Q1-1 7 0Q1 1 0 8Q-1 1-7 0Q-1-1 0-8Z",i)+"</g>",Id={attack:q("M13 51L9 47L21 34L30 43L17 55Z","night",we)+Gr("M12 46L18 51M16 42L22 47","#ffcf5a",2.5)+dn(10,54,6.8,"gold",we)+dn(10,54,3,"tide","#643c42",1.5)+q("M17 34L42 9L60 4L55 22L30 47Z","metal",we)+q("M21 34L43 11L57 7L23 40Z","#fff")+q("M24 40L57 7L50 21L29 44Z","#5380c0")+q("M30 38L57 7L50 21Z","#9ce5ff")+q("M9 30L19 27L24 34L30 40L37 45L34 55L28 48L16 36Z","gold",we)+Gr("M13 30L18 30L21 34M31 43L34 46","#fffbd2",2.3)+q("M17 40L18 33L26 31L33 38L31 46L24 47Z","gold","#41243e",2.3)+q("M20 39L25 34L30 39L25 44Z","tide","#304878",1.7)+Rt(43,13,7.5),mark:dn(32,32,24,"ruby",we)+dn(32,32,18,"metal","#93223e",1.7)+dn(32,32,12,"ruby","#5b2241",2)+dn(32,32,5,"flash")+Gr("M20 15Q25 11 34 11M45 48L48 45","#ffecc5",2.5)+[0,90,180,270].map(n=>'<g transform="rotate('+n+' 32 32)">'+q("M27 4L37 4L35 14L32 21L29 14Z","gold",we,2.8)+q("M29 6L32 6V16Z","#fff")+"</g>").join(""),fire:q("M29 3C30 16 7 23 8 40C8 53 20 61 32 61C48 61 59 48 56 34Q55 27 50 22Q50 32 44 34C50 18 38 8 29 3Z","flame",we)+q("M32 8C32 19 13 26 12 42C11 30 31 19 29 8Z","#fff399")+q("M33 20C36 30 15 34 18 47C20 57 32 61 41 55Q51 49 50 39Q45 45 39 44C43 32 38 25 33 20Z","heat")+q("M32 37C30 43 24 44 26 51C29 58 40 54 38 48Q36 43 32 37Z","#fffde1")+q("M12 11Q9 14 10 21Q18 17 17 8Z","heat",we,2.4),water:q("M32 3C24 17 8 26 9 40C9 53 19 61 32 61C46 61 57 52 55 37C54 26 40 15 32 3Z","tide",we)+q("M32 8C28 17 12 28 13 40C16 33 29 26 32 8Z","#e7fffe")+q("M14 44C22 52 32 50 40 44Q47 39 51 29C55 44 47 56 32 57Q18 56 14 44Z","foam")+q("M18 48C29 56 41 49 49 42Q44 54 32 54Q24 54 18 48Z","#fff")+Gr("M23 28Q19 32 19 36","#fff",5.6)+dn(26,22,2.2,"#fff")+Rt(43,39,6),nature:q("M6 59L10 45C1 14 28 11 57 5Q57 63 18 52L11 61Z","sprout",we)+q("M16 45Q37 25 52 13Q42 60 16 45Z","fern")+q("M13 38C16 17 37 19 52 9Q11 15 13 38Z","#fff6a9")+q("M8 58Q16 33 48 15Q23 36 12 58Z","#fff1a2","#194e44",1.8)+q("M19 37Q18 30 23 25L23 34ZM25 40Q33 38 39 33Q37 40 25 40Z","#fff698")+Rt(41,14,6.4),electric:q("M35 4H56L39 24H57L14 61L24 38H6Z","gold",we,3.8)+q("M36 7H49L29 29H46L20 53L28 35H12Z","flash")+q("M36 7H49L40 10L12 35Z","#fff")+q("M31 30L46 28L22 50Z","#ffffae")+q("M14 11L21 10L17 18L10 21Z","heat",we,2)+q("M44 48L53 43L51 52L41 56Z","heat",we,2),smoke:q("M12 48C-1 39 3 24 16 23C17 9 34 3 44 14Q56 12 57 24Q65 35 54 44Q59 58 44 58Q28 57 10 59Q19 56 20 50Z","ash",we)+q("M9 40Q10 29 20 29C33 30 25 44 20 38C22 45 34 41 32 33C29 20 9 21 9 40Z","#fff")+q("M21 22C23 10 38 10 41 18C46 18 52 18 52 26Q47 19 39 23Q35 13 21 22Z","#fffaf1")+q("M52 39C49 48 39 47 35 42Q31 50 22 49Q26 55 15 57C24 54 33 54 42 55Q55 56 52 45L55 42Z","#68669f")+q("M54 32C56 40 46 47 39 42C29 37 36 23 45 27Q51 30 47 35Q46 30 42 32Q38 37 45 39Q51 39 54 32Z","#fff")+q("M26 51Q39 53 45 48Q45 53 26 51Z","#d1dbff"),dark:q("M36 5Q10 6 6 30C3 48 21 62 37 59Q54 56 60 39C35 51 17 22 36 5Z","shade",we)+q("M28 9C13 12 5 32 13 43Q9 28 22 20Q24 13 28 9Z","#c1ecff")+q("M26 13C13 36 41 57 56 43C37 49 19 31 26 13Z","soul")+q("M43 5Q44 19 57 21Q44 22 43 35Q41 22 30 21Q41 19 43 5Z","soul",we,2.6)+Rt(43,20,7.5)+Rt(54,31,4)+Rt(22,46,5.8),ember:Ci(q("M31 32C24 19 13 24 4 5Q2 20 12 29L4 25Q7 37 18 40L11 41Q18 51 29 47L36 37Z","flame",we,3)+q("M7 13Q11 28 26 32L13 24Q16 29 28 38Q17 37 11 32Q18 42 32 42Q27 25 22 24Q13 21 7 13Z","heat"))+q("M26 38Q21 30 29 21L24 13L34 18Q41 16 43 23L37 24C31 32 47 38 33 60C33 53 24 55 22 47Z","flame",we,2.8)+q("M30 26Q29 35 38 39L33 54L25 43Q30 43 30 26Z","heat")+q("M32 19L37 21L35 23Z",we)+Rt(32,42,7),brook:q("M32 7C18 24 6 28 6 41C6 53 18 60 32 60C45 60 58 55 58 42C58 29 45 25 32 7Z","tide",we)+Ci(q("M31 55Q9 56 5 41Q15 48 17 42Q7 37 4 24Q13 29 22 25L34 38Z","tide",we,2.5)+q("M7 28Q13 33 21 29L25 44Q11 40 7 28Z","foam")+q("M11 47Q22 51 29 46L30 53Q17 54 11 47Z","#caffff"))+q("M25 11H39V22H49V35H39V46H25V35H15V22H25Z","foam","#124680",3)+q("M28 14H36V25H46V30H18V25H28Z","#fff")+Rt(20,14,6,"#e8fff8"),fern:q("M6 15L32 4L58 15Q56 47 32 61Q8 47 6 15Z","gold",we,3.8)+q("M12 18L32 10L52 18Q48 44 32 54Q16 44 12 18Z","fern","#503736",2.8)+q("M32 12L50 20Q45 42 32 53Z","#116959")+q("M32 47Q22 39 19 39L15 25Q25 26 28 35Q20 24 32 14Q44 24 36 35Q39 26 49 25L45 39Q42 39 32 47Z","sprout","#154f42",2.5)+q("M32 15Q30 26 32 43Q22 25 32 15Z","#fffcc2")+Ci(q("M16 27Q19 36 30 40Q25 32 16 27Z","#cfff69"))+Gr("M9 16L30 7M55 16L53 27","#fff7d0",2.4)+Rt(16,14,6),voltclaw:q("M14 37C2 39 0 19 13 18C13 0 35 0 41 12Q56 9 56 24Q64 34 53 40L18 40Z","shade",we)+q("M7 27Q7 19 17 21C14 10 33 2 39 16Q22 11 23 26Q14 27 12 35Z","metal")+q("M25 11L46 8L35 25L59 18L45 32L55 36L41 55L42 42L34 42L18 61L23 42L5 50L15 30L21 34L17 39L27 34L17 31Z","gold",we,3)+q("M29 14L40 12L30 29L47 24L27 43L25 38L33 32L22 29Z","flash")+q("M29 15L35 14L27 29L22 29Z","#fff")+Rt(33,31,8),ashdrift:q("M3 31C18 6 46 6 61 31Q31 63 3 31Z","ash",we)+dn(32,29,15,"shade",we,2.5)+dn(32,29,8,"#2c2043")+q("M8 28Q28 14 54 25Q28 5 8 28Z","#fff3cf")+Rt(27,23,6.5)+q("M5 53Q8 46 20 45L7 40Q20 40 26 35Q32 30 38 33Q56 33 59 19C64 43 45 37 42 44L56 44Q52 49 43 50Q39 58 26 55Q13 51 5 53Z","ash",we,3)+q("M16 41Q28 41 34 36Q43 38 53 33Q50 39 36 40Q27 44 16 41Z","#fff")+q("M16 48Q37 50 46 45Q39 53 16 48Z","#f7eefe"),cinderwing:q("M4 42Q4 22 38 7L31 20L60 4L51 31L46 26L41 44Q36 61 19 60C9 59 3 52 4 42Z","flame",we)+q("M9 36L29 17L24 30L55 11L35 40L13 52Z","heat")+q("M12 31L25 28L36 35L34 48L24 56L12 53L7 42Z","shade","#712136",2.5)+q("M9 43L13 33L24 30L19 39Z","ruby")+q("M24 31L33 36L28 43L21 39Z","#ffc255")+q("M8 43L18 40L23 53L13 52Z","#6d2745")+Gr("M9 43L19 39L23 30M19 39L27 44L24 54M27 44L34 41","#ff9734",2.3)+q("M45 49L60 31L53 52L43 57Z","flame",we,2.6)+q("M7 17L22 6L10 24L5 24Z","heat",we,2.5)+Rt(26,30,6),duskfire:q("M15 50C4 42 3 28 11 16Q12 25 19 28Q14 13 36 3Q31 9 40 18Q47 25 43 34Q51 29 51 16C66 37 52 55 40 56Z","ruby",we,3.6)+q("M17 45Q9 38 11 26Q15 34 26 36Q16 23 31 12C26 24 43 26 38 40Q48 38 54 28Q55 41 44 49Z","heat")+q("M17 43L32 20L47 43L43 53L32 61L20 54Z","shade",we,2.8)+q("M32 23L32 45L18 43Z","prism")+q("M32 23L46 43L32 46Z","#3e214f")+q("M20 45L32 46L33 58Z","#5e3479")+q("M32 23L31 42L27 43Z","#ffbac3")+Rt(28,32,6),nightveil:q("M8 15L32 6L56 15Q56 46 32 60Q8 46 8 15Z","soul",we,3.5)+q("M14 18L32 12L50 18Q48 43 32 54Q16 43 14 18Z","night","#274579",2.5)+q("M32 14L49 19Q46 41 32 52Z","#251e4e")+q("M30 45C21 42 14 36 21 24Q21 31 26 32Q24 21 36 16Q33 21 39 26Q44 33 39 38Q44 38 44 30Q48 42 30 45Z","soul")+q("M32 23Q32 27 29 32Q27 37 33 41Q38 34 32 23Z","#fff")+Ci(q("M17 49C6 44 2 35 4 26L14 33L10 35Q12 42 17 49Z","soul",we,2.5))+Rt(15,17,6),wraith:q("M41 6C18 2 3 18 4 35Q8 62 40 58C53 55 61 41 59 30Q43 47 30 32Q20 18 41 6Z","night",we)+q("M31 8C10 14 19 34 27 36C6 32 9 13 31 8Z","soul")+q("M54 9Q56 15 62 16Q56 17 54 26Q52 17 46 16Q53 14 54 9Z","prism",we,2)+q("M35 13Q37 23 54 27C58 36 50 49 40 50L34 57L28 50Q11 46 14 26Q28 26 35 13Z","shade",we,2.8)+q("M35 17Q30 29 18 30Q30 29 34 40Q38 29 51 28Q38 26 35 17Z","prism")+q("M17 30Q25 31 32 38L30 42Q21 43 17 30ZM51 30Q40 31 36 38L38 42Q46 43 51 30Z","soul",we,1.8)+Rt(35,26,6),nightbolt:Ci(q("M28 20Q14 18 4 9C6 31 12 36 19 36L9 37Q12 45 24 48L36 35Z","night",we)+q("M7 15Q13 25 29 25L30 34Q16 31 7 15Z","prism")+q("M10 25Q20 34 29 34L28 40Q14 34 10 25Z","#a387ff"))+q("M32 5L49 4L36 25L47 23L20 61L26 37L17 39Z","flash",we,3.4)+q("M33 7L44 6L27 29L21 35Z","#fff")+q("M27 48L32 34L41 28Z","#fffabd")+Rt(33,21,6),umbra:q("M32 2L40 13L53 10L51 25L62 32L51 40L53 53L40 51L32 62L24 51L11 53L13 40L2 32L13 25L11 10L24 13Z","flash",we,3)+dn(32,32,21,"gold","#ae4c2e",1.5)+dn(32,32,18.5,"prism","#fff3ad",2.3)+dn(34,30,16,"#2a154b")+q("M18 31Q24 10 43 18Q31 12 24 19Q19 22 18 31Z","#f3c4ff")+q("M15 34Q23 56 46 47Q22 62 15 34Z","#fff3b2")+q("M32 21L38 31L32 42L26 31Z","prism","#fdf3b4",1.8)+q("M32 23L32 33L27 31Z","#fff9df")+Rt(18,46,8)+Rt(45,16,5),"sig-ember":q("M20 38Q18 25 5 11Q17 11 24 21L22 4L38 3L36 22Q44 12 59 10Q46 24 44 38Z","flame",we)+q("M27 33Q23 24 16 18L30 26L28 7L34 6L32 27L48 18Q39 27 38 35Z","heat")+q("M20 31Q32 27 44 31Q47 44 61 55Q34 64 3 55Q15 45 20 31Z","shade",we)+q("M21 35L9 54L22 46L18 55L32 42L37 56L56 54L42 34Z","#612449")+q("M20 31Q33 27 44 31L49 44L38 38L32 57L26 37L15 44Z","flame","#7f1a39",2)+q("M20 32Q31 28 44 32L35 35L32 47L29 35Z","#fff899")+Ci(dn(8,28,3.8,"heat",we,2)),"sig-brook":q("M15 43C-2 43 0 19 15 20C21 0 47 4 49 20C63 21 65 43 49 43Z","tide",we)+q("M8 32Q7 22 19 23Q24 5 41 14Q26 13 23 27Q11 25 8 32Z","#fff")+[14,32,50].map(n=>'<g transform="translate('+n+" "+(n===32?3:0)+')">'+q("M0 42Q-11 54 0 57Q11 55 0 42Z","foam",we,2.6)+"</g>").join("")+q("M25 5H39V16H50V30H39V41H25V30H14V16H25Z","fern","#073c52",3.4)+q("M28 8H36V19H47V25H36V37H28V25H17V19H28Z","#eefff6"),"sig-fern":q("M32 4L45 17L61 9L55 28L61 29L49 42L54 45L32 61L10 45L15 42L3 29L9 28L3 9L19 17Z","sprout",we)+Ci(q("M7 14L21 20L22 30L12 27ZM8 31L22 30L24 42L17 40Z","#fffbbe"))+q("M13 24L32 12L51 24Q48 48 32 58Q16 48 13 24Z","fern","#123341",3)+q("M32 15L48 25Q46 44 32 54Z","#17574f")+q("M32 12L44 40L32 35L20 40Z","gold","#15403f",2.6)+q("M32 15V31L23 36Z","#fffbd3")+Rt(32,44,5),"sig-voltclaw":dn(32,32,22,"night",we)+Ci(q("M20 5L3 36L13 34L9 54L25 25L15 28Z","gold",we,3)+q("M17 14L7 33L14 32L19 29L11 31Z","#fffdeb"))+q("M32 11L38 25L53 26L41 36L45 51L32 43L19 51L23 36L11 26L26 25Z","flash",we,3)+q("M32 15L35 29L47 28L32 34L18 28L28 28Z","#ffffd2")+Rt(32,32,7)+dn(32,56,3.6,"flash",we,2),"sig-ashdrift":q("M9 39C0 30 4 17 16 17C17 2 40 0 45 11C58 8 66 26 55 35Q65 47 50 49L13 49Q-2 47 9 39Z","ash",we)+q("M7 30Q8 18 20 21Q21 5 39 10Q23 10 24 25Q12 21 7 30Z","#fff")+q("M20 44C2 34 14 13 32 13C53 13 60 37 44 44V53Q44 56 40 56H36V60H28V56H24Q20 56 20 53Z","sprout",we)+Ci(q("M17 29L29 33Q29 42 22 41Q15 41 17 29Z","#332151"))+q("M32 37L36 45H28Z","#332151")+Gr("M27 51V56M37 51V56",we,2.8)+q("M18 26Q22 15 40 18Q25 19 18 26Z","#ffffce"),"sig-cinderwing":q("M3 37Q6 12 42 3L24 18L30 18Z","flame",we)+q("M26 61Q52 60 61 22L45 40L46 34Z","flame",we)+q("M5 59Q9 29 34 16L31 25L59 5Q48 46 5 59Z","flame",we,3.5)+q("M8 55L26 32L25 38L54 13Q34 46 8 55Z","heat")+q("M7 29Q14 15 32 9L18 21L21 21ZM34 57Q49 51 55 33L43 48L43 43Z","#fff581")+Rt(34,32,8),"sig-duskfire":q("M32 3L40 19L56 9L50 25L62 29L49 37L56 55L39 48L32 61L24 48L7 55L14 38L2 30L15 25L8 9L24 19Z","ruby",we,3)+q("M32 10L37 26L50 16L44 29L55 31L42 35L50 48L35 41L32 56L28 41L14 49L22 35L9 31L21 28L14 16L28 25Z","heat")+q("M32 17L47 32L32 49L17 32Z","night","#761637",3)+q("M32 19L31 34L19 32ZM44 32L34 35L32 46Z","prism")+q("M32 15L36 28L49 32L35 35L32 49L29 35L15 32L28 29Z","#fff5a2")+Rt(32,32,9),"sig-nightveil":q("M4 48Q19 45 22 34L6 35L20 24L11 13L34 17L47 5L46 20L51 27L61 28L58 42L51 46L40 42L25 57L27 48Z","night",we)+q("M23 30L35 21L44 12L41 24L29 33L34 34L12 47L26 34Z","soul")+q("M32 46L39 27L44 21L50 30L58 30L56 40L50 43L40 38Z","#231744")+q("M31 27L47 29Q46 43 31 27Z","#84fff7")+q("M56 32L51 33L55 36Z","#a1fff9")+q("M4 17L23 6L35 10L20 12ZM8 59L28 45L22 55Z","soul",we,2.5)+Rt(42,31,5),"sig-wraith":[0,60,120,180,240,300].map(n=>'<g transform="rotate('+n+' 32 32)">'+q("M32 3L38 11L36 15L42 12L42 18L36 23L36 33H28V23L22 18L22 12L28 15L26 11Z","soul",we,2.7)+q("M32 5L32 27L29 21L25 16L32 19L29 11Z","#f6ffff")+"</g>").join("")+q("M32 18L44 25V39L32 46L20 39V25Z","tide","#1e3d72",3)+q("M32 20L36 29L43 32L36 35L32 44L28 35L21 32L28 29Z","#fff"),"sig-nightbolt":q("M4 15L39 14L29 24L58 24L23 50L29 41L6 48L15 32L3 33L13 26Z","night",we)+q("M7 18L33 17L18 23ZM8 31L22 26L18 32ZM10 44L27 34L25 39Z","#ce98ff")+q("M24 6L61 30L20 58L31 39L10 41L29 24L41 27Z","flash",we,3.5)+q("M30 12L57 30L43 34L20 37L31 27L48 32Z","#fffbde")+q("M46 35L27 51L36 37Z","#ff9421")+Rt(50,31,7),"sig-umbra":Ci(q("M29 55Q6 51 4 24L13 32Q11 15 24 4Q20 24 31 28Z","prism",we)+q("M8 31L18 39Q10 21 21 11Q16 32 28 39L28 52Z","#6037ae"))+q("M32 29C14 5 1 31 32 52C63 31 50 5 32 29Z","ruby",we,3)+q("M17 30Q18 19 28 26Q20 24 17 30Z","#fff0ce")+q("M17 8L27 12L32 3L37 12L47 8L42 19H22Z","gold",we,2.7)+q("M21 49L32 55L43 49L32 61Z","gold",we,2.6)+Rt(32,33,8,"#fff6d6")},kd='<svg aria-hidden="true" focusable="false" width="0" height="0" style="position:absolute;width:0;height:0;pointer-events:none"><defs>'+Object.entries(Ru).map(fg).join("")+Object.entries(Id).map(([n,e])=>'<g id="a5-icon-'+n+'" stroke-linecap="round" stroke-linejoin="round">'+e+"</g>").join("")+"</defs></svg>"});function eo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]).toLowerCase()}function it(n,e,t){return Math.max(e,Math.min(t,n))}function Ah(n,e){return(n%e+e)%e}function dg(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function pg(n,e,t){return n!==e?(t-n)/(e-n):0}function Oo(n,e,t){return(1-t)*n+t*e}function mg(n,e,t,i){return Oo(n,e,1-Math.exp(-t*i))}function gg(n,e=1){return e-Math.abs(Ah(n,e*2)-e)}function yg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function xg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function vg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function _g(n,e){return n+Math.random()*(e-n)}function bg(n){return n*(.5-Math.random())}function Mg(n){n!==void 0&&(Dd=n);let e=Dd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sg(n){return n*Bo}function wg(n){return n*Hs}function Tg(n){return(n&n-1)===0&&n!==0}function Ag(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Eg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Cg(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),u=o((e+i)/2),h=s((e-i)/2),d=o((e-i)/2),m=s((i-e)/2),y=o((i-e)/2);switch(r){case"XYX":n.set(a*u,c*h,c*d,a*l);break;case"YZY":n.set(c*d,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*d,a*u,a*l);break;case"XZX":n.set(a*u,c*y,c*m,a*l);break;case"YXY":n.set(c*m,a*u,c*y,a*l);break;case"ZYZ":n.set(c*y,c*m,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Os(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function pn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function Eh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Go(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Op(){let n=Go("canvas");return n.style.display="block",n}function Gs(n){n in Fd||(Fd[n]=!0,console.warn(n))}function zp(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Rg(){let n={enabled:!0,workingColorSpace:jr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===yt&&(r.r=tr(r.r),r.g=tr(r.g),r.b=tr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===yt&&(r.r=zs(r.r),r.g=zs(r.g),r.b=zs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===or?Vo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Gs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Gs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[jr]:{primaries:e,whitePoint:i,transfer:Vo,toXYZ:Ud,fromXYZ:Bd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gn},outputColorSpaceConfig:{drawingBufferColorSpace:Gn}},[Gn]:{primaries:e,whitePoint:i,transfer:yt,toXYZ:Ud,fromXYZ:Bd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gn}}}),n}function tr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function ku(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?cl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Nu(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Xr.fromArray(n,s);let a=r.x*Math.abs(Xr.x)+r.y*Math.abs(Xr.y)+r.z*Math.abs(Xr.z),c=e.dot(Xr),l=t.dot(Xr),u=i.dot(Xr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}function Qu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function Hg(n,e,t,i,r,s,o,a){let c;if(e.side===gn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===nr,a),c===null)return null;$a.copy(a),$a.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo($a);return l<t.near||l>t.far?null:{distance:l,point:$a.clone(),object:n}}function Ka(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,Qa),n.getVertexPosition(c,Ya),n.getVertexPosition(l,Ja);let u=Hg(n,e,t,i,Qa,Ya,Ja,Yd);if(u){let h=new z;Sr.getBarycoord(Yd,Qa,Ya,Ja,h),r&&(u.uv=Sr.getInterpolatedAttribute(r,a,c,l,h,new lt)),s&&(u.uv1=Sr.getInterpolatedAttribute(s,a,c,l,h,new lt)),o&&(u.normal=Sr.getInterpolatedAttribute(o,a,c,l,h,new z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new z,materialIndex:0};Sr.getNormal(Qa,Ya,Ja,d.normal),u.face=d,u.barycoord=h}return u}function ns(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function sn(n){let e={};for(let t=0;t<n.length;t++){let i=ns(n[t]);for(let r in i)e[r]=i[r]}return e}function Gg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ch(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}function Rh(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let d=(o-s)/l-(a-s)/(l+u)+(a-o)/u,m=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,m*=u,r(o,a,d,m)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}function Jg(n,e){let t=1-n;return t*t*t*e}function jg(n,e){let t=1-n;return 3*t*t*n*e}function $g(n,e){return 3*(1-n)*n*n*e}function Kg(n,e){return n*n*n*e}function th(n,e,t,i,r){return Jg(n,e)+jg(n,t)+$g(n,i)+Kg(n,r)}function nl(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function e2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ih(n,e,t,i){let r=c2(i);switch(t){case vh:return n*e;case bh:return n*e/r.components*r.byteLength;case zl:return n*e/r.components*r.byteLength;case Mh:return n*e*2/r.components*r.byteLength;case Vl:return n*e*2/r.components*r.byteLength;case _h:return n*e*3/r.components*r.byteLength;case ri:return n*e*4/r.components*r.byteLength;case Hl:return n*e*4/r.components*r.byteLength;case ra:case sa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case oa:case aa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wl:case ql:return Math.max(n,16)*Math.max(e,8)/4;case Gl:case Xl:return Math.max(n,8)*Math.max(e,8)/2;case Zl:case Ql:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Yl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case $l:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ec:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case tc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case nc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ic:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case rc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case sc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case oc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ac:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case lc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case cc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case uc:case hc:case fc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case dc:case pc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case mc:case gc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function c2(n){switch(n){case Ii:case mh:return{byteLength:1,components:1};case Js:case gh:case js:return{byteLength:2,components:1};case Bl:case Ol:return{byteLength:2,components:4};case Lr:case Ul:case ki:return{byteLength:4,components:1};case yh:case xh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}var $d,lh,Kd,ch,ep,Li,nr,gn,ft,vi,Yr,uh,hh,fh,tp,Tr,np,ip,rp,sp,op,ap,lp,cp,rl,sl,up,hp,fp,dp,pp,mp,gp,yp,xp,El,Cl,Rl,Jr,Ll,Pl,Il,kl,dh,vp,_p,sr,bp,Mp,Sp,wp,Tp,Ap,Ep,ph,es,ts,Dl,Nl,na,ol,wr,al,ni,Cp,ia,yi,Fl,Pi,Ii,mh,gh,Js,Ul,Lr,ki,js,Bl,Ol,$s,yh,xh,vh,_h,ri,Vs,Ks,bh,zl,Mh,Vl,Hl,ra,sa,oa,aa,Gl,Wl,Xl,ql,Zl,Ql,Yl,Jl,jl,$l,Kl,ec,tc,nc,ic,rc,sc,oc,ac,lc,cc,uc,hc,fc,dc,pc,mc,gc,zo,ll,il,nh,ih,rh,Rp,Lp,Sh,Pp,or,Gn,jr,Vo,yt,Qr,sh,Ip,kp,Dp,wh,Np,Fp,Up,Bp,oh,Th,gi,Ho,ir,nn,Dd,Bo,Hs,to,lt,rr,z,Pu,Nd,$e,Iu,Fd,Ud,Bd,at,Es,cl,Lg,Ws,Pg,Du,Wn,Dt,ul,ii,Wo,hl,Ar,Ji,di,Ba,Cs,Rs,Ls,yr,xr,Wr,Do,Oa,za,Xr,Ig,No,Fu,Xs,ji,Uu,Va,vr,Bu,Ha,Ou,fl,Ot,Ps,pi,kg,Dg,_r,Ga,Vn,Od,zd,xi,Xo,Ng,Vd,Is,$i,Wa,Fo,Fg,Ug,Hd,Gd,Wd,Xd,Bg,ks,zu,Jt,mi,Ki,Vu,er,Ds,Ns,qd,Hu,Gu,Wu,Xu,qu,Zu,Sr,Vp,br,Xa,te,rn,Og,Er,Xn,Gt,qa,zg,qt,qo,Zo,Je,Vg,ti,Yu,Fs,Hn,Uo,Yt,gt,Zd,qr,Za,Qd,Qa,Ya,Ja,Ju,ja,Yd,$a,Ke,qs,Hp,Wg,Xg,mn,Qo,Mr,Jd,jd,Pn,Us,Bs,dl,Yo,pl,Pt,qg,Zs,Jo,ju,Zg,Qg,Ri,Zr,Yg,el,jo,$o,Ko,ea,tl,$u,Ku,eh,Nt,Qs,$r,Wt,ml,gl,Kr,yl,xl,vl,qn,Cr,_l,bl,Ml,ta,Rr,Sl,wl,Gp,Tl,Ys,Al,Lh,t2,Ph,n2,i2,r2,s2,o2,a2,l2,ah,Lt,BM,kh=Ve(()=>{ie();$d=0,lh=1,Kd=2,ch=1,ep=2,Li=3,nr=0,gn=1,ft=2,vi=0,Yr=1,uh=2,hh=3,fh=4,tp=5,Tr=100,np=101,ip=102,rp=103,sp=104,op=200,ap=201,lp=202,cp=203,rl=204,sl=205,up=206,hp=207,fp=208,dp=209,pp=210,mp=211,gp=212,yp=213,xp=214,El=0,Cl=1,Rl=2,Jr=3,Ll=4,Pl=5,Il=6,kl=7,dh=0,vp=1,_p=2,sr=0,bp=1,Mp=2,Sp=3,wp=4,Tp=5,Ap=6,Ep=7,ph=300,es=301,ts=302,Dl=303,Nl=304,na=306,ol=1e3,wr=1001,al=1002,ni=1003,Cp=1004,ia=1005,yi=1006,Fl=1007,Pi=1008,Ii=1009,mh=1010,gh=1011,Js=1012,Ul=1013,Lr=1014,ki=1015,js=1016,Bl=1017,Ol=1018,$s=1020,yh=35902,xh=35899,vh=1021,_h=1022,ri=1023,Vs=1026,Ks=1027,bh=1028,zl=1029,Mh=1030,Vl=1031,Hl=1033,ra=33776,sa=33777,oa=33778,aa=33779,Gl=35840,Wl=35841,Xl=35842,ql=35843,Zl=36196,Ql=37492,Yl=37496,Jl=37808,jl=37809,$l=37810,Kl=37811,ec=37812,tc=37813,nc=37814,ic=37815,rc=37816,sc=37817,oc=37818,ac=37819,lc=37820,cc=37821,uc=36492,hc=36494,fc=36495,dc=36283,pc=36284,mc=36285,gc=36286,zo=2300,ll=2301,il=2302,nh=2400,ih=2401,rh=2402,Rp=3200,Lp=3201,Sh=0,Pp=1,or="",Gn="srgb",jr="srgb-linear",Vo="linear",yt="srgb",Qr=7680,sh=519,Ip=512,kp=513,Dp=514,wh=515,Np=516,Fp=517,Up=518,Bp=519,oh=35044,Th="300 es",gi=2e3,Ho=2001,ir=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dd=1234567,Bo=Math.PI/180,Hs=180/Math.PI;to={DEG2RAD:Bo,RAD2DEG:Hs,generateUUID:eo,clamp:it,euclideanModulo:Ah,mapLinear:dg,inverseLerp:pg,lerp:Oo,damp:mg,pingpong:gg,smoothstep:yg,smootherstep:xg,randInt:vg,randFloat:_g,randFloatSpread:bg,seededRandom:Mg,degToRad:Sg,radToDeg:wg,isPowerOfTwo:Tg,ceilPowerOfTwo:Ag,floorPowerOfTwo:Eg,setQuaternionFromProperEuler:Cg,normalize:pn,denormalize:Os},lt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rr=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],h=i[r+3],d=s[o+0],m=s[o+1],y=s[o+2],x=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=m,e[t+2]=y,e[t+3]=x;return}if(h!==x||c!==d||l!==m||u!==y){let p=1-a,f=c*d+l*m+u*y+h*x,w=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let b=Math.sqrt(v),M=Math.atan2(b,f*w);p=Math.sin(p*M)/b,a=Math.sin(a*M)/b}let g=a*w;if(c=c*p+d*g,l=l*p+m*g,u=u*p+y*g,h=h*p+x*g,p===1-a){let b=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=b,l*=b,u*=b,h*=b}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],h=s[o],d=s[o+1],m=s[o+2],y=s[o+3];return e[t]=a*y+u*h+c*m-l*d,e[t+1]=c*y+u*d+l*h-a*m,e[t+2]=l*y+u*m+a*d-c*h,e[t+3]=u*y-a*h-c*d-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),h=a(s/2),d=c(i/2),m=c(r/2),y=c(s/2);switch(o){case"XYZ":this._x=d*u*h+l*m*y,this._y=l*m*h-d*u*y,this._z=l*u*y+d*m*h,this._w=l*u*h-d*m*y;break;case"YXZ":this._x=d*u*h+l*m*y,this._y=l*m*h-d*u*y,this._z=l*u*y-d*m*h,this._w=l*u*h+d*m*y;break;case"ZXY":this._x=d*u*h-l*m*y,this._y=l*m*h+d*u*y,this._z=l*u*y+d*m*h,this._w=l*u*h-d*m*y;break;case"ZYX":this._x=d*u*h-l*m*y,this._y=l*m*h+d*u*y,this._z=l*u*y-d*m*h,this._w=l*u*h+d*m*y;break;case"YZX":this._x=d*u*h+l*m*y,this._y=l*m*h+d*u*y,this._z=l*u*y-d*m*h,this._w=l*u*h-d*m*y;break;case"XZY":this._x=d*u*h-l*m*y,this._y=l*m*h-d*u*y,this._z=l*u*y+d*m*h,this._w=l*u*h+d*m*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-c)*m,this._y=(s-l)*m,this._z=(o-r)*m}else if(i>a&&i>h){let m=2*Math.sqrt(1+i-a-h);this._w=(u-c)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+l)/m}else if(a>h){let m=2*Math.sqrt(1+a-i-h);this._w=(s-l)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+h-i-a);this._w=(o-r)/m,this._x=(s+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Pu.copy(this).projectOnVector(e),this.sub(Pu)}reflect(e){return this.sub(Pu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pu=new z,Nd=new rr,$e=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],m=i[5],y=i[8],x=r[0],p=r[3],f=r[6],w=r[1],v=r[4],g=r[7],b=r[2],M=r[5],T=r[8];return s[0]=o*x+a*w+c*b,s[3]=o*p+a*v+c*M,s[6]=o*f+a*g+c*T,s[1]=l*x+u*w+h*b,s[4]=l*p+u*v+h*M,s[7]=l*f+u*g+h*T,s[2]=d*x+m*w+y*b,s[5]=d*p+m*v+y*M,s[8]=d*f+m*g+y*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*s,m=l*s-o*c,y=t*h+i*d+r*m;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/y;return e[0]=h*x,e[1]=(r*l-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=d*x,e[4]=(u*t-r*c)*x,e[5]=(r*s-a*t)*x,e[6]=m*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Iu.makeScale(e,t)),this}rotate(e){return this.premultiply(Iu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Iu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Iu=new $e;Fd={};Ud=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bd=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);at=Rg();cl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Es===void 0&&(Es=Go("canvas")),Es.width=e.width,Es.height=e.height;let r=Es.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Es}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Go("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=tr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(tr(t[i]/255)*255):t[i]=tr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Lg=0,Ws=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=eo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ku(r[o].image)):s.push(ku(r[o]))}else s=ku(r);i.url=s}return t||(e.images[this.uuid]=i),i}};Pg=0,Du=new z,Wn=class n extends ir{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=wr,r=wr,s=yi,o=Pi,a=ri,c=Ii,l=n.DEFAULT_ANISOTROPY,u=or){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=eo(),this.name="",this.source=new Ws(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Du).x}get height(){return this.source.getSize(Du).y}get depth(){return this.source.getSize(Du).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ph)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ol:e.x=e.x-Math.floor(e.x);break;case wr:e.x=e.x<0?0:1;break;case al:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ol:e.y=e.y-Math.floor(e.y);break;case wr:e.y=e.y<0?0:1;break;case al:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=ph;Wn.DEFAULT_ANISOTROPY=1;Dt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],m=c[5],y=c[9],x=c[2],p=c[6],f=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(y-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(y+p)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,g=(m+1)/2,b=(f+1)/2,M=(u+d)/4,T=(h+x)/4,E=(y+p)/4;return v>g&&v>b?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=M/i,s=T/i):g>b?g<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(g),i=M/r,s=E/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=T/s,r=E/s),this.set(i,r,s,t),this}let w=Math.sqrt((p-y)*(p-y)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(w)<.001&&(w=1),this.x=(p-y)/w,this.y=(h-x)/w,this.z=(d-u)/w,this.w=Math.acos((l+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ul=class extends ir{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new Wn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:yi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ws(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends ul{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Wo=class extends Wn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ni,this.minFilter=ni,this.wrapR=wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},hl=class extends Wn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ni,this.minFilter=ni,this.wrapR=wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ar=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,di):di.fromBufferAttribute(s,o),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ba.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ba.copy(i.boundingBox)),Ba.applyMatrix4(e.matrixWorld),this.union(Ba)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Do),Oa.subVectors(this.max,Do),Cs.subVectors(e.a,Do),Rs.subVectors(e.b,Do),Ls.subVectors(e.c,Do),yr.subVectors(Rs,Cs),xr.subVectors(Ls,Rs),Wr.subVectors(Cs,Ls);let t=[0,-yr.z,yr.y,0,-xr.z,xr.y,0,-Wr.z,Wr.y,yr.z,0,-yr.x,xr.z,0,-xr.x,Wr.z,0,-Wr.x,-yr.y,yr.x,0,-xr.y,xr.x,0,-Wr.y,Wr.x,0];return!Nu(t,Cs,Rs,Ls,Oa)||(t=[1,0,0,0,1,0,0,0,1],!Nu(t,Cs,Rs,Ls,Oa))?!1:(za.crossVectors(yr,xr),t=[za.x,za.y,za.z],Nu(t,Cs,Rs,Ls,Oa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ji=[new z,new z,new z,new z,new z,new z,new z,new z],di=new z,Ba=new Ar,Cs=new z,Rs=new z,Ls=new z,yr=new z,xr=new z,Wr=new z,Do=new z,Oa=new z,za=new z,Xr=new z;Ig=new Ar,No=new z,Fu=new z,Xs=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ig.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;No.subVectors(e,this.center);let t=No.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(No,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(No.copy(e.center).add(Fu)),this.expandByPoint(No.copy(e.center).sub(Fu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ji=new z,Uu=new z,Va=new z,vr=new z,Bu=new z,Ha=new z,Ou=new z,fl=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,t),ji.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Uu.copy(e).add(t).multiplyScalar(.5),Va.copy(t).sub(e).normalize(),vr.copy(this.origin).sub(Uu);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Va),a=vr.dot(this.direction),c=-vr.dot(Va),l=vr.lengthSq(),u=Math.abs(1-o*o),h,d,m,y;if(u>0)if(h=o*c-a,d=o*a-c,y=s*u,h>=0)if(d>=-y)if(d<=y){let x=1/u;h*=x,d*=x,m=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=s,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*c)+l;else d=-s,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*c)+l;else d<=-y?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-c),s),m=-h*h+d*(d+2*c)+l):d<=y?(h=0,d=Math.min(Math.max(-s,-c),s),m=d*(d+2*c)+l):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-c),s),m=-h*h+d*(d+2*c)+l);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Uu).addScaledVector(Va,d),m}intersectSphere(e,t){ji.subVectors(e.center,this.origin);let i=ji.dot(this.direction),r=ji.dot(ji)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,t,i,r,s){Bu.subVectors(t,e),Ha.subVectors(i,e),Ou.crossVectors(Bu,Ha);let o=this.direction.dot(Ou),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vr.subVectors(this.origin,e);let c=a*this.direction.dot(Ha.crossVectors(vr,Ha));if(c<0)return null;let l=a*this.direction.dot(Bu.cross(vr));if(l<0||c+l>o)return null;let u=-a*vr.dot(Ou);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ot=class n{constructor(e,t,i,r,s,o,a,c,l,u,h,d,m,y,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,h,d,m,y,x,p)}set(e,t,i,r,s,o,a,c,l,u,h,d,m,y,x,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=h,f[14]=d,f[3]=m,f[7]=y,f[11]=x,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Ps.setFromMatrixColumn(e,0).length(),s=1/Ps.setFromMatrixColumn(e,1).length(),o=1/Ps.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=o*u,m=o*h,y=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=m+y*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=y+m*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,m=c*h,y=l*u,x=l*h;t[0]=d+x*a,t[4]=y*a-m,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=m*a-y,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,m=c*h,y=l*u,x=l*h;t[0]=d-x*a,t[4]=-o*h,t[8]=y+m*a,t[1]=m+y*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,m=o*h,y=a*u,x=a*h;t[0]=c*u,t[4]=y*l-m,t[8]=d*l+x,t[1]=c*h,t[5]=x*l+d,t[9]=m*l-y,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,m=o*l,y=a*c,x=a*l;t[0]=c*u,t[4]=x-d*h,t[8]=y*h+m,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=m*h+y,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*c,m=o*l,y=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+x,t[5]=o*u,t[9]=m*h-y,t[2]=y*h-m,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kg,e,Dg)}lookAt(e,t,i){let r=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),_r.crossVectors(i,Vn),_r.lengthSq()===0&&(Math.abs(i.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),_r.crossVectors(i,Vn)),_r.normalize(),Ga.crossVectors(Vn,_r),r[0]=_r.x,r[4]=Ga.x,r[8]=Vn.x,r[1]=_r.y,r[5]=Ga.y,r[9]=Vn.y,r[2]=_r.z,r[6]=Ga.z,r[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],m=i[13],y=i[2],x=i[6],p=i[10],f=i[14],w=i[3],v=i[7],g=i[11],b=i[15],M=r[0],T=r[4],E=r[8],_=r[12],S=r[1],A=r[5],C=r[9],L=r[13],D=r[2],N=r[6],I=r[10],B=r[14],F=r[3],G=r[7],O=r[11],H=r[15];return s[0]=o*M+a*S+c*D+l*F,s[4]=o*T+a*A+c*N+l*G,s[8]=o*E+a*C+c*I+l*O,s[12]=o*_+a*L+c*B+l*H,s[1]=u*M+h*S+d*D+m*F,s[5]=u*T+h*A+d*N+m*G,s[9]=u*E+h*C+d*I+m*O,s[13]=u*_+h*L+d*B+m*H,s[2]=y*M+x*S+p*D+f*F,s[6]=y*T+x*A+p*N+f*G,s[10]=y*E+x*C+p*I+f*O,s[14]=y*_+x*L+p*B+f*H,s[3]=w*M+v*S+g*D+b*F,s[7]=w*T+v*A+g*N+b*G,s[11]=w*E+v*C+g*I+b*O,s[15]=w*_+v*L+g*B+b*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],m=e[14],y=e[3],x=e[7],p=e[11],f=e[15];return y*(+s*c*h-r*l*h-s*a*d+i*l*d+r*a*m-i*c*m)+x*(+t*c*m-t*l*d+s*o*d-r*o*m+r*l*u-s*c*u)+p*(+t*l*h-t*a*m-s*o*h+i*o*m+s*a*u-i*l*u)+f*(-r*a*u-t*c*h+t*a*d+r*o*h-i*o*d+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],m=e[11],y=e[12],x=e[13],p=e[14],f=e[15],w=h*p*l-x*d*l+x*c*m-a*p*m-h*c*f+a*d*f,v=y*d*l-u*p*l-y*c*m+o*p*m+u*c*f-o*d*f,g=u*x*l-y*h*l+y*a*m-o*x*m-u*a*f+o*h*f,b=y*h*c-u*x*c-y*a*d+o*x*d+u*a*p-o*h*p,M=t*w+i*v+r*g+s*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/M;return e[0]=w*T,e[1]=(x*d*s-h*p*s-x*r*m+i*p*m+h*r*f-i*d*f)*T,e[2]=(a*p*s-x*c*s+x*r*l-i*p*l-a*r*f+i*c*f)*T,e[3]=(h*c*s-a*d*s-h*r*l+i*d*l+a*r*m-i*c*m)*T,e[4]=v*T,e[5]=(u*p*s-y*d*s+y*r*m-t*p*m-u*r*f+t*d*f)*T,e[6]=(y*c*s-o*p*s-y*r*l+t*p*l+o*r*f-t*c*f)*T,e[7]=(o*d*s-u*c*s+u*r*l-t*d*l-o*r*m+t*c*m)*T,e[8]=g*T,e[9]=(y*h*s-u*x*s-y*i*m+t*x*m+u*i*f-t*h*f)*T,e[10]=(o*x*s-y*a*s+y*i*l-t*x*l-o*i*f+t*a*f)*T,e[11]=(u*a*s-o*h*s-u*i*l+t*h*l+o*i*m-t*a*m)*T,e[12]=b*T,e[13]=(u*x*r-y*h*r+y*i*d-t*x*d-u*i*p+t*h*p)*T,e[14]=(y*a*r-o*x*r-y*i*c+t*x*c+o*i*p-t*a*p)*T,e[15]=(o*h*r-u*a*r+u*i*c-t*h*c-o*i*d+t*a*d)*T,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,d=s*l,m=s*u,y=s*h,x=o*u,p=o*h,f=a*h,w=c*l,v=c*u,g=c*h,b=i.x,M=i.y,T=i.z;return r[0]=(1-(x+f))*b,r[1]=(m+g)*b,r[2]=(y-v)*b,r[3]=0,r[4]=(m-g)*M,r[5]=(1-(d+f))*M,r[6]=(p+w)*M,r[7]=0,r[8]=(y+v)*T,r[9]=(p-w)*T,r[10]=(1-(d+x))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Ps.set(r[0],r[1],r[2]).length(),o=Ps.set(r[4],r[5],r[6]).length(),a=Ps.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],pi.copy(this);let l=1/s,u=1/o,h=1/a;return pi.elements[0]*=l,pi.elements[1]*=l,pi.elements[2]*=l,pi.elements[4]*=u,pi.elements[5]*=u,pi.elements[6]*=u,pi.elements[8]*=h,pi.elements[9]*=h,pi.elements[10]*=h,t.setFromRotationMatrix(pi),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=gi,c=!1){let l=this.elements,u=2*s/(t-e),h=2*s/(i-r),d=(t+e)/(t-e),m=(i+r)/(i-r),y,x;if(c)y=s/(o-s),x=o*s/(o-s);else if(a===gi)y=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Ho)y=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=y,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=gi,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-r),d=-(t+e)/(t-e),m=-(i+r)/(i-r),y,x;if(c)y=1/(o-s),x=o/(o-s);else if(a===gi)y=-2/(o-s),x=-(o+s)/(o-s);else if(a===Ho)y=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=y,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ps=new z,pi=new Ot,kg=new z(0,0,0),Dg=new z(1,1,1),_r=new z,Ga=new z,Vn=new z,Od=new Ot,zd=new rr,xi=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],d=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(it(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(it(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Od.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Od,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zd.setFromEuler(this),this.setFromQuaternion(zd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";Xo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ng=0,Vd=new z,Is=new rr,$i=new Ot,Wa=new z,Fo=new z,Fg=new z,Ug=new rr,Hd=new z(1,0,0),Gd=new z(0,1,0),Wd=new z(0,0,1),Xd={type:"added"},Bg={type:"removed"},ks={type:"childadded",child:null},zu={type:"childremoved",child:null},Jt=class n extends ir{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=eo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new xi,i=new rr,r=new z(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ot},normalMatrix:{value:new $e}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis(Hd,e)}rotateY(e){return this.rotateOnAxis(Gd,e)}rotateZ(e){return this.rotateOnAxis(Wd,e)}translateOnAxis(e,t){return Vd.copy(e).applyQuaternion(this.quaternion),this.position.add(Vd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hd,e)}translateY(e){return this.translateOnAxis(Gd,e)}translateZ(e){return this.translateOnAxis(Wd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Wa.copy(e):Wa.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Fo,Wa,this.up):$i.lookAt(Wa,Fo,this.up),this.quaternion.setFromRotationMatrix($i),r&&($i.extractRotation(r.matrixWorld),Is.setFromRotationMatrix($i),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xd),ks.child=e,this.dispatchEvent(ks),ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bg),zu.child=e,this.dispatchEvent(zu),zu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xd),ks.child=e,this.dispatchEvent(ks),ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,e,Fg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,Ug,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),m=o(e.animations),y=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),y.length>0&&(i.nodes=y)}return i.object=r,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Jt.DEFAULT_UP=new z(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;mi=new z,Ki=new z,Vu=new z,er=new z,Ds=new z,Ns=new z,qd=new z,Hu=new z,Gu=new z,Wu=new z,Xu=new Dt,qu=new Dt,Zu=new Dt,Sr=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),mi.subVectors(e,t),r.cross(mi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){mi.subVectors(r,t),Ki.subVectors(i,t),Vu.subVectors(e,t);let o=mi.dot(mi),a=mi.dot(Ki),c=mi.dot(Vu),l=Ki.dot(Ki),u=Ki.dot(Vu),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,m=(l*c-a*u)*d,y=(o*u-a*c)*d;return s.set(1-m-y,y,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,er)===null?!1:er.x>=0&&er.y>=0&&er.x+er.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,er)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,er.x),c.addScaledVector(o,er.y),c.addScaledVector(a,er.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Xu.setScalar(0),qu.setScalar(0),Zu.setScalar(0),Xu.fromBufferAttribute(e,t),qu.fromBufferAttribute(e,i),Zu.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Xu,s.x),o.addScaledVector(qu,s.y),o.addScaledVector(Zu,s.z),o}static isFrontFacing(e,t,i,r){return mi.subVectors(i,t),Ki.subVectors(e,t),mi.cross(Ki).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),mi.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Ds.subVectors(r,i),Ns.subVectors(s,i),Hu.subVectors(e,i);let c=Ds.dot(Hu),l=Ns.dot(Hu);if(c<=0&&l<=0)return t.copy(i);Gu.subVectors(e,r);let u=Ds.dot(Gu),h=Ns.dot(Gu);if(u>=0&&h<=u)return t.copy(r);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Ds,o);Wu.subVectors(e,s);let m=Ds.dot(Wu),y=Ns.dot(Wu);if(y>=0&&m<=y)return t.copy(s);let x=m*l-c*y;if(x<=0&&l>=0&&y<=0)return a=l/(l-y),t.copy(i).addScaledVector(Ns,a);let p=u*y-m*h;if(p<=0&&h-u>=0&&m-y>=0)return qd.subVectors(s,r),a=(h-u)/(h-u+(m-y)),t.copy(r).addScaledVector(qd,a);let f=1/(p+x+d);return o=x*f,a=d*f,t.copy(i).addScaledVector(Ds,o).addScaledVector(Ns,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},br={h:0,s:0,l:0},Xa={h:0,s:0,l:0};te=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=at.workingColorSpace){if(e=Ah(e,1),t=it(t,0,1),i=it(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Qu(o,s,e+1/3),this.g=Qu(o,s,e),this.b=Qu(o,s,e-1/3)}return at.colorSpaceToWorking(this,r),this}setStyle(e,t=Gn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gn){let i=Vp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}copyLinearToSRGB(e){return this.r=zs(e.r),this.g=zs(e.g),this.b=zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gn){return at.workingToColorSpace(rn.copy(this),e),Math.round(it(rn.r*255,0,255))*65536+Math.round(it(rn.g*255,0,255))*256+Math.round(it(rn.b*255,0,255))}getHexString(e=Gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(rn.copy(this),t);let i=rn.r,r=rn.g,s=rn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=Gn){at.workingToColorSpace(rn.copy(this),e);let t=rn.r,i=rn.g,r=rn.b;return e!==Gn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(br),this.setHSL(br.h+e,br.s+t,br.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(br),e.getHSL(Xa);let i=Oo(br.h,Xa.h,t),r=Oo(br.s,Xa.s,t),s=Oo(br.l,Xa.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new te;te.NAMES=Vp;Og=0,Er=class extends ir{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=eo(),this.name="",this.type="Material",this.blending=Yr,this.side=nr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rl,this.blendDst=sl,this.blendEquation=Tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qr,this.stencilZFail=Qr,this.stencilZPass=Qr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Yr&&(i.blending=this.blending),this.side!==nr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==rl&&(i.blendSrc=this.blendSrc),this.blendDst!==sl&&(i.blendDst=this.blendDst),this.blendEquation!==Tr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Jr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Qr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Qr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Xn=class extends Er{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gt=new z,qa=new lt,zg=0,qt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=oh,this.updateRanges=[],this.gpuType=ki,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)qa.fromBufferAttribute(this,t),qa.applyMatrix3(e),this.setXY(t,qa.x,qa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Os(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=pn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Os(t,this.array)),t}setX(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Os(t,this.array)),t}setY(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Os(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Os(t,this.array)),t}setW(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),i=pn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),i=pn(i,this.array),r=pn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),i=pn(i,this.array),r=pn(r,this.array),s=pn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==oh&&(e.usage=this.usage),e}},qo=class extends qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Zo=class extends qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Je=class extends qt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Vg=0,ti=new Ot,Yu=new Jt,Fs=new z,Hn=new Ar,Uo=new Ar,Yt=new z,gt=class n extends ir{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=eo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Eh(e)?Zo:qo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new $e().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,i){return ti.makeTranslation(e,t,i),this.applyMatrix4(ti),this}scale(e,t,i){return ti.makeScale(e,t,i),this.applyMatrix4(ti),this}lookAt(e){return Yu.lookAt(e),Yu.updateMatrix(),this.applyMatrix4(Yu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Je(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ar);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Hn.setFromBufferAttribute(s),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Uo.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(Hn.min,Uo.min),Hn.expandByPoint(Yt),Yt.addVectors(Hn.max,Uo.max),Hn.expandByPoint(Yt)):(Hn.expandByPoint(Uo.min),Hn.expandByPoint(Uo.max))}Hn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Yt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Yt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Yt.fromBufferAttribute(a,l),c&&(Fs.fromBufferAttribute(e,l),Yt.add(Fs)),r=Math.max(r,i.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<i.count;E++)a[E]=new z,c[E]=new z;let l=new z,u=new z,h=new z,d=new lt,m=new lt,y=new lt,x=new z,p=new z;function f(E,_,S){l.fromBufferAttribute(i,E),u.fromBufferAttribute(i,_),h.fromBufferAttribute(i,S),d.fromBufferAttribute(s,E),m.fromBufferAttribute(s,_),y.fromBufferAttribute(s,S),u.sub(l),h.sub(l),m.sub(d),y.sub(d);let A=1/(m.x*y.y-y.x*m.y);isFinite(A)&&(x.copy(u).multiplyScalar(y.y).addScaledVector(h,-m.y).multiplyScalar(A),p.copy(h).multiplyScalar(m.x).addScaledVector(u,-y.x).multiplyScalar(A),a[E].add(x),a[_].add(x),a[S].add(x),c[E].add(p),c[_].add(p),c[S].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let E=0,_=w.length;E<_;++E){let S=w[E],A=S.start,C=S.count;for(let L=A,D=A+C;L<D;L+=3)f(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let v=new z,g=new z,b=new z,M=new z;function T(E){b.fromBufferAttribute(r,E),M.copy(b);let _=a[E];v.copy(_),v.sub(b.multiplyScalar(b.dot(_))).normalize(),g.crossVectors(M,_);let A=g.dot(c[E])<0?-1:1;o.setXYZW(E,v.x,v.y,v.z,A)}for(let E=0,_=w.length;E<_;++E){let S=w[E],A=S.start,C=S.count;for(let L=A,D=A+C;L<D;L+=3)T(e.getX(L+0)),T(e.getX(L+1)),T(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let r=new z,s=new z,o=new z,a=new z,c=new z,l=new z,u=new z,h=new z;if(e)for(let d=0,m=e.count;d<m;d+=3){let y=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,y),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,y),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,p),a.add(u),c.add(u),l.add(u),i.setXYZ(y,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,m=t.count;d<m;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),m=0,y=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?m=c[x]*a.data.stride+a.offset:m=c[x]*u;for(let f=0;f<u;f++)d[y++]=l[m++]}return new qt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],m=e(d,i);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let m=l[h];u.push(m.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let d=0,m=h.length;d<m;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zd=new Ot,qr=new fl,Za=new Xs,Qd=new z,Qa=new z,Ya=new z,Ja=new z,Ju=new z,ja=new z,Yd=new z,$a=new z,Ke=class extends Jt{constructor(e=new gt,t=new Xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){ja.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],h=s[c];u!==0&&(Ju.fromBufferAttribute(h,e),o?ja.addScaledVector(Ju,u):ja.addScaledVector(Ju.sub(t),u))}t.add(ja)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Za.copy(i.boundingSphere),Za.applyMatrix4(s),qr.copy(e.ray).recast(e.near),!(Za.containsPoint(qr.origin)===!1&&(qr.intersectSphere(Za,Qd)===null||qr.origin.distanceToSquared(Qd)>(e.far-e.near)**2))&&(Zd.copy(s).invert(),qr.copy(e.ray).applyMatrix4(Zd),!(i.boundingBox!==null&&qr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,qr)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let y=0,x=d.length;y<x;y++){let p=d[y],f=o[p.materialIndex],w=Math.max(p.start,m.start),v=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let g=w,b=v;g<b;g+=3){let M=a.getX(g),T=a.getX(g+1),E=a.getX(g+2);r=Ka(this,f,e,i,l,u,h,M,T,E),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let y=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=y,f=x;p<f;p+=3){let w=a.getX(p),v=a.getX(p+1),g=a.getX(p+2);r=Ka(this,o,e,i,l,u,h,w,v,g),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let y=0,x=d.length;y<x;y++){let p=d[y],f=o[p.materialIndex],w=Math.max(p.start,m.start),v=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let g=w,b=v;g<b;g+=3){let M=g,T=g+1,E=g+2;r=Ka(this,f,e,i,l,u,h,M,T,E),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let y=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let p=y,f=x;p<f;p+=3){let w=p,v=p+1,g=p+2;r=Ka(this,o,e,i,l,u,h,w,v,g),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};qs=class n extends gt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,m=0;y("z","y","x",-1,-1,i,t,e,o,s,0),y("z","y","x",1,-1,i,t,-e,o,s,1),y("x","z","y",1,1,e,i,t,r,o,2),y("x","z","y",1,-1,e,i,-t,r,o,3),y("x","y","z",1,-1,e,t,i,r,s,4),y("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(h,2));function y(x,p,f,w,v,g,b,M,T,E,_){let S=g/T,A=b/E,C=g/2,L=b/2,D=M/2,N=T+1,I=E+1,B=0,F=0,G=new z;for(let O=0;O<I;O++){let H=O*A-L;for(let ee=0;ee<N;ee++){let fe=ee*S-C;G[x]=fe*w,G[p]=H*v,G[f]=D,l.push(G.x,G.y,G.z),G[x]=0,G[p]=0,G[f]=M>0?1:-1,u.push(G.x,G.y,G.z),h.push(ee/T),h.push(1-O/E),B+=1}}for(let O=0;O<E;O++)for(let H=0;H<T;H++){let ee=d+H+N*O,fe=d+H+N*(O+1),oe=d+(H+1)+N*(O+1),se=d+(H+1)+N*O;c.push(ee,fe,se),c.push(fe,oe,se),F+=6}a.addGroup(m,F,_),m+=F,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Hp={clone:ns,merge:sn},Wg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends Er{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wg,this.fragmentShader=Xg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ns(e.uniforms),this.uniformsGroups=Gg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Qo=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Mr=new z,Jd=new lt,jd=new lt,Pn=class extends Qo{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Bo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hs*2*Math.atan(Math.tan(Bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z),Mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z)}getViewSize(e,t){return this.getViewBounds(e,Jd,jd),t.subVectors(jd,Jd)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Bo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Us=-90,Bs=1,dl=class extends Jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Pn(Us,Bs,e,t);r.layers=this.layers,this.add(r);let s=new Pn(Us,Bs,e,t);s.layers=this.layers,this.add(s);let o=new Pn(Us,Bs,e,t);o.layers=this.layers,this.add(o);let a=new Pn(Us,Bs,e,t);a.layers=this.layers,this.add(a);let c=new Pn(Us,Bs,e,t);c.layers=this.layers,this.add(c);let l=new Pn(Us,Bs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===gi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ho)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,d,m),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},Yo=class extends Wn{constructor(e=[],t=es,i,r,s,o,a,c,l,u){super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pl=class extends ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Yo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new qs(5,5,5),s=new mn({name:"CubemapFromEquirect",uniforms:ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gn,blending:vi});s.uniforms.tEquirect.value=t;let o=new Ke(r,s),a=t.minFilter;return t.minFilter===Pi&&(t.minFilter=yi),new dl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Pt=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},qg={type:"move"},Zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),f=this._getHandJoint(l,x);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),m=.02,y=.005;l.inputState.pinching&&d>m+y?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=m-y&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qg)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Pt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Jo=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ju=new z,Zg=new z,Qg=new $e,Ri=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=ju.subVectors(i,t).cross(Zg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(ju),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Qg.getNormalMatrix(e),r=this.coplanarPoint(ju).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zr=new Xs,Yg=new lt(.5,.5),el=new z,jo=class{constructor(e=new Ri,t=new Ri,i=new Ri,r=new Ri,s=new Ri,o=new Ri){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=gi,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],h=s[5],d=s[6],m=s[7],y=s[8],x=s[9],p=s[10],f=s[11],w=s[12],v=s[13],g=s[14],b=s[15];if(r[0].setComponents(l-o,m-u,f-y,b-w).normalize(),r[1].setComponents(l+o,m+u,f+y,b+w).normalize(),r[2].setComponents(l+a,m+h,f+x,b+v).normalize(),r[3].setComponents(l-a,m-h,f-x,b-v).normalize(),i)r[4].setComponents(c,d,p,g).normalize(),r[5].setComponents(l-c,m-d,f-p,b-g).normalize();else if(r[4].setComponents(l-c,m-d,f-p,b-g).normalize(),t===gi)r[5].setComponents(l+c,m+d,f+p,b+g).normalize();else if(t===Ho)r[5].setComponents(c,d,p,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zr)}intersectsSprite(e){Zr.center.set(0,0,0);let t=Yg.distanceTo(e.center);return Zr.radius=.7071067811865476+t,Zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(el.x=r.normal.x>0?e.max.x:e.min.x,el.y=r.normal.y>0?e.max.y:e.min.y,el.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(el)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$o=class extends Wn{constructor(e,t,i=Lr,r,s,o,a=ni,c=ni,l,u=Vs,h=1){if(u!==Vs&&u!==Ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ws(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ko=class extends Wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ea=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let u=i[r],d=i[r+1]-u,m=(o-u)/d;return(r+m)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new lt:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new z,r=[],s=[],o=[],a=new z,c=new Ot;for(let m=0;m<=e;m++){let y=m/e;r[m]=this.getTangentAt(y,new z)}s[0]=new z,o[0]=new z;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(r[m-1],r[m]),a.length()>Number.EPSILON){a.normalize();let y=Math.acos(it(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(c.makeRotationAxis(a,y))}o[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos(it(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(m=-m);for(let y=1;y<=e;y++)s[y].applyMatrix4(c.makeRotationAxis(r[y],m*y)),o[y].crossVectors(r[y],s[y])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};tl=new z,$u=new Rh,Ku=new Rh,eh=new Rh,Nt=class extends ea{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new z){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(tl.subVectors(r[0],r[1]).add(r[0]),l=tl);let h=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(tl.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=tl),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,y=Math.pow(l.distanceToSquared(h),m),x=Math.pow(h.distanceToSquared(d),m),p=Math.pow(d.distanceToSquared(u),m);x<1e-4&&(x=1),y<1e-4&&(y=x),p<1e-4&&(p=x),$u.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,y,x,p),Ku.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,y,x,p),eh.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,y,x,p)}else this.curveType==="catmullrom"&&($u.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),Ku.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),eh.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return i.set($u.calc(c),Ku.calc(c),eh.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new z().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Qs=class extends ea{constructor(e=new z,t=new z,i=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new z){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(th(e,r.x,s.x,o.x,a.x),th(e,r.y,s.y,o.y,a.y),th(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$r=class n extends gt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,h=e/a,d=t/c,m=[],y=[],x=[],p=[];for(let f=0;f<u;f++){let w=f*d-o;for(let v=0;v<l;v++){let g=v*h-s;y.push(g,-w,0),x.push(0,0,1),p.push(v/a),p.push(1-f/c)}}for(let f=0;f<c;f++)for(let w=0;w<a;w++){let v=w+l*f,g=w+l*(f+1),b=w+1+l*(f+1),M=w+1+l*f;m.push(v,g,M),m.push(g,b,M)}this.setIndex(m),this.setAttribute("position",new Je(y,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Wt=class extends Er{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sh,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ml=class extends Er{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gl=class extends Er{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Kr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yl=class extends Kr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nh,endingEnd:nh}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case ih:s=e,a=2*t-i;break;case rh:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ih:o=e,c=2*i-t;break;case rh:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,m=this._weightNext,y=(i-t)/(r-t),x=y*y,p=x*y,f=-d*p+2*d*x-d*y,w=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*y+1,v=(-1-m)*p+(1.5+m)*x+.5*y,g=m*p-m*x;for(let b=0;b!==a;++b)s[b]=f*o[u+b]+w*o[l+b]+v*o[c+b]+g*o[h+b];return s}},xl=class extends Kr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(r-t),h=1-u;for(let d=0;d!==a;++d)s[d]=o[l+d]*h+o[c+d]*u;return s}},vl=class extends Kr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},qn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=nl(t,this.TimeBufferType),this.values=nl(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:nl(e.times,Array),values:nl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case zo:t=this.InterpolantFactoryMethodDiscrete;break;case ll:t=this.InterpolantFactoryMethodLinear;break;case il:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zo;case this.InterpolantFactoryMethodLinear:return ll;case this.InterpolantFactoryMethodSmooth:return il}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&e2(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===il,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let h=a*i,d=h-i,m=h+i;for(let y=0;y!==i;++y){let x=t[h+y];if(x!==t[d+y]||x!==t[m+y]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let m=0;m!==i;++m)t[d+m]=t[h+m]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=ll;Cr=class extends qn{constructor(e,t,i){super(e,t,i)}};Cr.prototype.ValueTypeName="bool";Cr.prototype.ValueBufferType=Array;Cr.prototype.DefaultInterpolation=zo;Cr.prototype.InterpolantFactoryMethodLinear=void 0;Cr.prototype.InterpolantFactoryMethodSmooth=void 0;_l=class extends qn{constructor(e,t,i,r){super(e,t,i,r)}};_l.prototype.ValueTypeName="color";bl=class extends qn{constructor(e,t,i,r){super(e,t,i,r)}};bl.prototype.ValueTypeName="number";Ml=class extends Kr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)rr.slerpFlat(s,0,o,l-a,o,l,c);return s}},ta=class extends qn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}};ta.prototype.ValueTypeName="quaternion";ta.prototype.InterpolantFactoryMethodSmooth=void 0;Rr=class extends qn{constructor(e,t,i){super(e,t,i)}};Rr.prototype.ValueTypeName="string";Rr.prototype.ValueBufferType=Array;Rr.prototype.DefaultInterpolation=zo;Rr.prototype.InterpolantFactoryMethodLinear=void 0;Rr.prototype.InterpolantFactoryMethodSmooth=void 0;Sl=class extends qn{constructor(e,t,i,r){super(e,t,i,r)}};Sl.prototype.ValueTypeName="vector";wl=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let m=l[h],y=l[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return y}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Gp=new wl,Tl=class{constructor(e){this.manager=e!==void 0?e:Gp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Tl.DEFAULT_MATERIAL_NAME="__DEFAULT";Ys=class extends Qo{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Al=class extends Pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Lh="\\[\\]\\.:\\/",t2=new RegExp("["+Lh+"]","g"),Ph="[^"+Lh+"]",n2="[^"+Lh.replace("\\.","")+"]",i2=/((?:WC+[\/:])*)/.source.replace("WC",Ph),r2=/(WCOD+)?/.source.replace("WCOD",n2),s2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ph),o2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ph),a2=new RegExp("^"+i2+r2+s2+o2+"$"),l2=["material","materials","bones","map"],ah=class{constructor(e,t,i){let r=i||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Lt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(t2,"")}static parseTrackName(e){let t=a2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);l2.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=ah;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];BM=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function dm(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function h2(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),a.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((m,y)=>m.start-y.start);let d=0;for(let m=1;m<h.length;m++){let y=h[d],x=h[m];x.start<=y.start+y.count+1?y.count=Math.max(y.count,x.start+x.count-y.start):(++d,h[d]=x)}h.length=d+1;for(let m=0,y=h.length;m<y;m++){let x=h[m];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}function qx(n,e,t,i,r,s,o){let a=new te(0),c=s===!0?0:1,l,u,h=null,d=0,m=null;function y(v){let g=v.isScene===!0?v.background:null;return g&&g.isTexture&&(g=(v.backgroundBlurriness>0?t:e).get(g)),g}function x(v){let g=!1,b=y(v);b===null?f(a,c):b&&b.isColor&&(f(b,1),g=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(v,g){let b=y(g);b&&(b.isCubeTexture||b.mapping===na)?(u===void 0&&(u=new Ke(new qs(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:ns(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),is.copy(g.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Xx.makeRotationFromEuler(is)),u.material.toneMapped=at.getTransfer(b.colorSpace)!==yt,(h!==b||d!==b.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,h=b,d=b.version,m=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Ke(new $r(2,2),new mn({name:"BackgroundMaterial",uniforms:ns(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:nr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=at.getTransfer(b.colorSpace)!==yt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,d=b.version,m=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function f(v,g){v.getRGB(yc,Ch(n)),i.buffers.color.setClear(yc.r,yc.g,yc.b,g,o)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,g=1){a.set(v),c=g,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,f(a,c)},render:x,addToRenderList:p,dispose:w}}function Zx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(S,A,C,L,D){let N=!1,I=h(L,C,A);s!==I&&(s=I,l(s.object)),N=m(S,L,C,D),N&&y(S,L,C,D),D!==null&&e.update(D,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,g(S,A,C,L),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function h(S,A,C){let L=C.wireframe===!0,D=i[S.id];D===void 0&&(D={},i[S.id]=D);let N=D[A.id];N===void 0&&(N={},D[A.id]=N);let I=N[L];return I===void 0&&(I=d(c()),N[L]=I),I}function d(S){let A=[],C=[],L=[];for(let D=0;D<t;D++)A[D]=0,C[D]=0,L[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:C,attributeDivisors:L,object:S,attributes:{},index:null}}function m(S,A,C,L){let D=s.attributes,N=A.attributes,I=0,B=C.getAttributes();for(let F in B)if(B[F].location>=0){let O=D[F],H=N[F];if(H===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(H=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(H=S.instanceColor)),O===void 0||O.attribute!==H||H&&O.data!==H.data)return!0;I++}return s.attributesNum!==I||s.index!==L}function y(S,A,C,L){let D={},N=A.attributes,I=0,B=C.getAttributes();for(let F in B)if(B[F].location>=0){let O=N[F];O===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(O=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(O=S.instanceColor));let H={};H.attribute=O,O&&O.data&&(H.data=O.data),D[F]=H,I++}s.attributes=D,s.attributesNum=I,s.index=L}function x(){let S=s.newAttributes;for(let A=0,C=S.length;A<C;A++)S[A]=0}function p(S){f(S,0)}function f(S,A){let C=s.newAttributes,L=s.enabledAttributes,D=s.attributeDivisors;C[S]=1,L[S]===0&&(n.enableVertexAttribArray(S),L[S]=1),D[S]!==A&&(n.vertexAttribDivisor(S,A),D[S]=A)}function w(){let S=s.newAttributes,A=s.enabledAttributes;for(let C=0,L=A.length;C<L;C++)A[C]!==S[C]&&(n.disableVertexAttribArray(C),A[C]=0)}function v(S,A,C,L,D,N,I){I===!0?n.vertexAttribIPointer(S,A,C,D,N):n.vertexAttribPointer(S,A,C,L,D,N)}function g(S,A,C,L){x();let D=L.attributes,N=C.getAttributes(),I=A.defaultAttributeValues;for(let B in N){let F=N[B];if(F.location>=0){let G=D[B];if(G===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(G=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(G=S.instanceColor)),G!==void 0){let O=G.normalized,H=G.itemSize,ee=e.get(G);if(ee===void 0)continue;let fe=ee.buffer,oe=ee.type,se=ee.bytesPerElement,Q=oe===n.INT||oe===n.UNSIGNED_INT||G.gpuType===Ul;if(G.isInterleavedBufferAttribute){let K=G.data,me=K.stride,de=G.offset;if(K.isInstancedInterleavedBuffer){for(let ge=0;ge<F.locationSize;ge++)f(F.location+ge,K.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ge=0;ge<F.locationSize;ge++)p(F.location+ge);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let ge=0;ge<F.locationSize;ge++)v(F.location+ge,H/F.locationSize,oe,O,me*se,(de+H/F.locationSize*ge)*se,Q)}else{if(G.isInstancedBufferAttribute){for(let K=0;K<F.locationSize;K++)f(F.location+K,G.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let K=0;K<F.locationSize;K++)p(F.location+K);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let K=0;K<F.locationSize;K++)v(F.location+K,H/F.locationSize,oe,O,H*se,H/F.locationSize*K*se,Q)}}else if(I!==void 0){let O=I[B];if(O!==void 0)switch(O.length){case 2:n.vertexAttrib2fv(F.location,O);break;case 3:n.vertexAttrib3fv(F.location,O);break;case 4:n.vertexAttrib4fv(F.location,O);break;default:n.vertexAttrib1fv(F.location,O)}}}}w()}function b(){E();for(let S in i){let A=i[S];for(let C in A){let L=A[C];for(let D in L)u(L[D].object),delete L[D];delete A[C]}delete i[S]}}function M(S){if(i[S.id]===void 0)return;let A=i[S.id];for(let C in A){let L=A[C];for(let D in L)u(L[D].object),delete L[D];delete A[C]}delete i[S.id]}function T(S){for(let A in i){let C=i[A];if(C[S.id]===void 0)continue;let L=C[S.id];for(let D in L)u(L[D].object),delete L[D];delete C[S.id]}}function E(){_(),o=!0,s!==r&&(s=r,l(s.object))}function _(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:_,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:p,disableUnusedAttributes:w}}function Qx(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let m=0;for(let y=0;y<h;y++)m+=u[y];t.update(m,i,1)}function c(l,u,h,d){if(h===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let y=0;y<l.length;y++)o(l[y],u[y],d[y]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,u,0,d,0,h);let y=0;for(let x=0;x<h;x++)y+=u[x]*d[x];t.update(y,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Yx(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==ri&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let E=T===js&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Ii&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ki&&!E)}function c(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),g=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=y>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:y,maxTextureSize:x,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:w,maxVaryings:v,maxFragmentUniforms:g,vertexTextures:b,maxSamples:M}}function Jx(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Ri,a=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let m=h.length!==0||d||i!==0||r;return r=d,i=h.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,m){let y=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,f=n.get(h);if(!r||y===null||y.length===0||s&&!p)s?u(null):l();else{let w=s?0:i,v=w*4,g=f.clippingState||null;c.value=g,g=u(y,d,v,m);for(let b=0;b!==v;++b)g[b]=t[b];f.clippingState=g,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,m,y){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=c.value,y!==!0||p===null){let f=m+x*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(p===null||p.length<f)&&(p=new Float32Array(f));for(let v=0,g=m;v!==x;++v,g+=4)o.copy(h[v]).applyMatrix4(w,a),o.normal.toArray(p,g),p[g+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function jx(n){let e=new WeakMap;function t(o,a){return a===Dl?o.mapping=es:a===Nl&&(o.mapping=ts),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Dl||a===Nl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new pl(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}function Kx(n){let e=[],t=[],i=[],r=n,s=n-io+1+Wp.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-io?c=Wp[o-n+io-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,y=6,x=3,p=2,f=1,w=new Float32Array(x*y*m),v=new Float32Array(p*y*m),g=new Float32Array(f*y*m);for(let M=0;M<m;M++){let T=M%3*2/3-1,E=M>2?0:-1,_=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];w.set(_,x*y*M),v.set(d,p*y*M);let S=[M,M,M,M,M,M];g.set(S,f*y*M)}let b=new gt;b.setAttribute("position",new qt(w,x)),b.setAttribute("uv",new qt(v,p)),b.setAttribute("faceIndex",new qt(g,f)),e.push(b),r>io&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Zp(n,e,t){let i=new ii(n,e,t);return i.texture.mapping=na,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xc(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function ev(n,e,t){let i=new Float32Array(os),r=new z(0,1,0);return new mn({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Qh(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Qp(){return new mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qh(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Yp(){return new mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Qh(){return`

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
	`}function tv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Dl||c===Nl,u=c===es||c===ts;if(l||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new _c(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let m=a.image;return l&&m&&m.height>0||u&&m&&r(m)?(t===null&&(t=new _c(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function nv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Gs("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function iv(n,e,t,i){let r={},s=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let y in d.attributes)e.remove(d.attributes[y]);d.removeEventListener("dispose",o),delete r[d.id];let m=s.get(d);m&&(e.remove(m),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let m in d)e.update(d[m],n.ARRAY_BUFFER)}function l(h){let d=[],m=h.index,y=h.attributes.position,x=0;if(m!==null){let w=m.array;x=m.version;for(let v=0,g=w.length;v<g;v+=3){let b=w[v+0],M=w[v+1],T=w[v+2];d.push(b,M,M,T,T,b)}}else if(y!==void 0){let w=y.array;x=y.version;for(let v=0,g=w.length/3-1;v<g;v+=3){let b=v+0,M=v+1,T=v+2;d.push(b,M,M,T,T,b)}}else return;let p=new(Eh(d)?Zo:qo)(d,1);p.version=x;let f=s.get(h);f&&e.remove(f),s.set(h,p)}function u(h){let d=s.get(h);if(d){let m=h.index;m!==null&&d.version<m.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function rv(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,m){n.drawElements(i,m,s,d*o),t.update(m,i,1)}function l(d,m,y){y!==0&&(n.drawElementsInstanced(i,m,s,d*o,y),t.update(m,i,y))}function u(d,m,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,d,0,y);let p=0;for(let f=0;f<y;f++)p+=m[f];t.update(p,i,1)}function h(d,m,y,x){if(y===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<d.length;f++)l(d[f]/o,m[f],x[f]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,s,d,0,x,0,y);let f=0;for(let w=0;w<y;w++)f+=m[w]*x[w];t.update(f,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function sv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function ov(n,e,t){let i=new WeakMap,r=new Dt;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let _=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],v=0;m===!0&&(v=1),y===!0&&(v=2),x===!0&&(v=3);let g=a.attributes.position.count*v,b=1;g>e.maxTextureSize&&(b=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let M=new Float32Array(g*b*4*h),T=new Wo(M,g,b,h);T.type=ki,T.needsUpdate=!0;let E=v*4;for(let S=0;S<h;S++){let A=p[S],C=f[S],L=w[S],D=g*b*4*S;for(let N=0;N<A.count;N++){let I=N*E;m===!0&&(r.fromBufferAttribute(A,N),M[D+I+0]=r.x,M[D+I+1]=r.y,M[D+I+2]=r.z,M[D+I+3]=0),y===!0&&(r.fromBufferAttribute(C,N),M[D+I+4]=r.x,M[D+I+5]=r.y,M[D+I+6]=r.z,M[D+I+7]=0),x===!0&&(r.fromBufferAttribute(L,N),M[D+I+8]=r.x,M[D+I+9]=r.y,M[D+I+10]=r.z,M[D+I+11]=L.itemSize===4?r.w:1)}}d={count:h,texture:T,size:new lt(g,b)},i.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let x=0;x<l.length;x++)m+=l[x];let y=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",y),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function av(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return h}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}function so(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=jp[r];if(s===void 0&&(s=new Float32Array(r),jp[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Mc(n,e){let t=$p[e];t===void 0&&(t=new Int32Array(e),$p[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function lv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function cv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2fv(this.addr,e),Qt(t,e)}}function uv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;n.uniform3fv(this.addr,e),Qt(t,e)}}function hv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4fv(this.addr,e),Qt(t,e)}}function fv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Zt(t,i))return;tm.set(i),n.uniformMatrix2fv(this.addr,!1,tm),Qt(t,i)}}function dv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Zt(t,i))return;em.set(i),n.uniformMatrix3fv(this.addr,!1,em),Qt(t,i)}}function pv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Zt(t,i))return;Kp.set(i),n.uniformMatrix4fv(this.addr,!1,Kp),Qt(t,i)}}function mv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function gv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2iv(this.addr,e),Qt(t,e)}}function yv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3iv(this.addr,e),Qt(t,e)}}function xv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4iv(this.addr,e),Qt(t,e)}}function vv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function _v(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2uiv(this.addr,e),Qt(t,e)}}function bv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3uiv(this.addr,e),Qt(t,e)}}function Mv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4uiv(this.addr,e),Qt(t,e)}}function Sv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Jp.compareFunction=wh,s=Jp):s=pm,t.setTexture2D(e||s,r)}function wv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||gm,r)}function Tv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||ym,r)}function Av(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||mm,r)}function Ev(n){switch(n){case 5126:return lv;case 35664:return cv;case 35665:return uv;case 35666:return hv;case 35674:return fv;case 35675:return dv;case 35676:return pv;case 5124:case 35670:return mv;case 35667:case 35671:return gv;case 35668:case 35672:return yv;case 35669:case 35673:return xv;case 5125:return vv;case 36294:return _v;case 36295:return bv;case 36296:return Mv;case 35678:case 36198:case 36298:case 36306:case 35682:return Sv;case 35679:case 36299:case 36307:return wv;case 35680:case 36300:case 36308:case 36293:return Tv;case 36289:case 36303:case 36311:case 36292:return Av}}function Cv(n,e){n.uniform1fv(this.addr,e)}function Rv(n,e){let t=so(e,this.size,2);n.uniform2fv(this.addr,t)}function Lv(n,e){let t=so(e,this.size,3);n.uniform3fv(this.addr,t)}function Pv(n,e){let t=so(e,this.size,4);n.uniform4fv(this.addr,t)}function Iv(n,e){let t=so(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function kv(n,e){let t=so(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Dv(n,e){let t=so(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Nv(n,e){n.uniform1iv(this.addr,e)}function Fv(n,e){n.uniform2iv(this.addr,e)}function Uv(n,e){n.uniform3iv(this.addr,e)}function Bv(n,e){n.uniform4iv(this.addr,e)}function Ov(n,e){n.uniform1uiv(this.addr,e)}function zv(n,e){n.uniform2uiv(this.addr,e)}function Vv(n,e){n.uniform3uiv(this.addr,e)}function Hv(n,e){n.uniform4uiv(this.addr,e)}function Gv(n,e,t){let i=this.cache,r=e.length,s=Mc(t,r);Zt(i,s)||(n.uniform1iv(this.addr,s),Qt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||pm,s[o])}function Wv(n,e,t){let i=this.cache,r=e.length,s=Mc(t,r);Zt(i,s)||(n.uniform1iv(this.addr,s),Qt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||gm,s[o])}function Xv(n,e,t){let i=this.cache,r=e.length,s=Mc(t,r);Zt(i,s)||(n.uniform1iv(this.addr,s),Qt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||ym,s[o])}function qv(n,e,t){let i=this.cache,r=e.length,s=Mc(t,r);Zt(i,s)||(n.uniform1iv(this.addr,s),Qt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||mm,s[o])}function Zv(n){switch(n){case 5126:return Cv;case 35664:return Rv;case 35665:return Lv;case 35666:return Pv;case 35674:return Iv;case 35675:return kv;case 35676:return Dv;case 5124:case 35670:return Nv;case 35667:case 35671:return Fv;case 35668:case 35672:return Uv;case 35669:case 35673:return Bv;case 5125:return Ov;case 36294:return zv;case 36295:return Vv;case 36296:return Hv;case 35678:case 36198:case 36298:case 36306:case 35682:return Gv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return qv}}function nm(n,e){n.seq.push(e),n.map[e.id]=e}function Qv(n,e,t){let i=n.name,r=i.length;for(Oh.lastIndex=0;;){let s=Oh.exec(i),o=Oh.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){nm(t,l===void 0?new zh(a,n,e):new Vh(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Hh(a),nm(t,h)),t=h}}}function im(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function jv(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function $v(n){at._getMatrix(rm,at.workingColorSpace,n);let e=`mat3( ${rm.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(n)){case Vo:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function sm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+jv(n.getShaderSource(e),a)}else return s}function Kv(n,e){let t=$v(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function e_(n,e){let t;switch(e){case bp:t="Linear";break;case Mp:t="Reinhard";break;case Sp:t="Cineon";break;case wp:t="ACESFilmic";break;case Ap:t="AgX";break;case Ep:t="Neutral";break;case Tp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function t_(){at.getLuminanceCoefficients(vc);let n=vc.x.toFixed(4),e=vc.y.toFixed(4),t=vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function i_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function r_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function la(n){return n!==""}function om(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function am(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Gh(n){return n.replace(s_,a_)}function a_(n,e){let t=tt[e];if(t===void 0){let i=o_.get(e);if(i!==void 0)t=tt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Gh(t)}function lm(n){return n.replace(l_,c_)}function c_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function cm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function u_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ch?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===ep?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Li&&(e="SHADOWMAP_TYPE_VSM"),e}function h_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case es:case ts:e="ENVMAP_TYPE_CUBE";break;case na:e="ENVMAP_TYPE_CUBE_UV";break}return e}function f_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ts&&(e="ENVMAP_MODE_REFRACTION"),e}function d_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case dh:e="ENVMAP_BLENDING_MULTIPLY";break;case vp:e="ENVMAP_BLENDING_MIX";break;case _p:e="ENVMAP_BLENDING_ADD";break}return e}function p_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function m_(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=u_(t),l=h_(t),u=f_(t),h=d_(t),d=p_(t),m=n_(t),y=i_(s),x=r.createProgram(),p,f,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(la).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(la).join(`
`),f.length>0&&(f+=`
`)):(p=[cm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),f=[cm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==sr?"#define TONE_MAPPING":"",t.toneMapping!==sr?tt.tonemapping_pars_fragment:"",t.toneMapping!==sr?e_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,Kv("linearToOutputTexel",t.outputColorSpace),t_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(la).join(`
`)),o=Gh(o),o=om(o,t),o=am(o,t),a=Gh(a),a=om(a,t),a=am(a,t),o=lm(o),a=lm(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",t.glslVersion===Th?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=w+p+o,g=w+f+a,b=im(r,r.VERTEX_SHADER,v),M=im(r,r.FRAGMENT_SHADER,g);r.attachShader(x,b),r.attachShader(x,M),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function T(A){if(n.debug.checkShaderErrors){let C=r.getProgramInfoLog(x)||"",L=r.getShaderInfoLog(b)||"",D=r.getShaderInfoLog(M)||"",N=C.trim(),I=L.trim(),B=D.trim(),F=!0,G=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,b,M);else{let O=sm(r,b,"vertex"),H=sm(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+O+`
`+H)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(I===""||B==="")&&(G=!1);G&&(A.diagnostics={runnable:F,programLog:N,vertexShader:{log:I,prefix:p},fragmentShader:{log:B,prefix:f}})}r.deleteShader(b),r.deleteShader(M),E=new ro(r,x),_=r_(r,x)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let _;this.getAttributes=function(){return _===void 0&&T(this),_};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(x,Yv)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=M,this}function y_(n,e,t,i,r,s,o){let a=new Xo,c=new Wh,l=new Set,u=[],h=r.logarithmicDepthBuffer,d=r.vertexTextures,m=r.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,S,A,C,L){let D=C.fog,N=L.geometry,I=_.isMeshStandardMaterial?C.environment:null,B=(_.isMeshStandardMaterial?t:e).get(_.envMap||I),F=B&&B.mapping===na?B.image.height:null,G=y[_.type];_.precision!==null&&(m=r.getMaxPrecision(_.precision),m!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",m,"instead."));let O=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,H=O!==void 0?O.length:0,ee=0;N.morphAttributes.position!==void 0&&(ee=1),N.morphAttributes.normal!==void 0&&(ee=2),N.morphAttributes.color!==void 0&&(ee=3);let fe,oe,se,Q;if(G){let mt=Di[G];fe=mt.vertexShader,oe=mt.fragmentShader}else fe=_.vertexShader,oe=_.fragmentShader,c.update(_),se=c.getVertexShaderID(_),Q=c.getFragmentShaderID(_);let K=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),de=L.isInstancedMesh===!0,ge=L.isBatchedMesh===!0,Ue=!!_.map,wt=!!_.matcap,U=!!B,st=!!_.aoMap,Be=!!_.lightMap,De=!!_.bumpMap,Ae=!!_.normalMap,pt=!!_.displacementMap,Ee=!!_.emissiveMap,Ye=!!_.metalnessMap,xe=!!_.roughnessMap,We=_.anisotropy>0,k=_.clearcoat>0,R=_.dispersion>0,Z=_.iridescence>0,$=_.sheen>0,re=_.transmission>0,j=We&&!!_.anisotropyMap,Se=k&&!!_.clearcoatMap,ce=k&&!!_.clearcoatNormalMap,Re=k&&!!_.clearcoatRoughnessMap,Ie=Z&&!!_.iridescenceMap,ue=Z&&!!_.iridescenceThicknessMap,ve=$&&!!_.sheenColorMap,Xe=$&&!!_.sheenRoughnessMap,Le=!!_.specularMap,be=!!_.specularColorMap,et=!!_.specularIntensityMap,V=re&&!!_.transmissionMap,pe=re&&!!_.thicknessMap,ye=!!_.gradientMap,Ce=!!_.alphaMap,le=_.alphaTest>0,ne=!!_.alphaHash,ke=!!_.extensions,je=sr;_.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(je=n.toneMapping);let Tt={shaderID:G,shaderType:_.type,shaderName:_.name,vertexShader:fe,fragmentShader:oe,defines:_.defines,customVertexShaderID:se,customFragmentShaderID:Q,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:m,batching:ge,batchingColor:ge&&L._colorsTexture!==null,instancing:de,instancingColor:de&&L.instanceColor!==null,instancingMorph:de&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:jr,alphaToCoverage:!!_.alphaToCoverage,map:Ue,matcap:wt,envMap:U,envMapMode:U&&B.mapping,envMapCubeUVHeight:F,aoMap:st,lightMap:Be,bumpMap:De,normalMap:Ae,displacementMap:d&&pt,emissiveMap:Ee,normalMapObjectSpace:Ae&&_.normalMapType===Pp,normalMapTangentSpace:Ae&&_.normalMapType===Sh,metalnessMap:Ye,roughnessMap:xe,anisotropy:We,anisotropyMap:j,clearcoat:k,clearcoatMap:Se,clearcoatNormalMap:ce,clearcoatRoughnessMap:Re,dispersion:R,iridescence:Z,iridescenceMap:Ie,iridescenceThicknessMap:ue,sheen:$,sheenColorMap:ve,sheenRoughnessMap:Xe,specularMap:Le,specularColorMap:be,specularIntensityMap:et,transmission:re,transmissionMap:V,thicknessMap:pe,gradientMap:ye,opaque:_.transparent===!1&&_.blending===Yr&&_.alphaToCoverage===!1,alphaMap:Ce,alphaTest:le,alphaHash:ne,combine:_.combine,mapUv:Ue&&x(_.map.channel),aoMapUv:st&&x(_.aoMap.channel),lightMapUv:Be&&x(_.lightMap.channel),bumpMapUv:De&&x(_.bumpMap.channel),normalMapUv:Ae&&x(_.normalMap.channel),displacementMapUv:pt&&x(_.displacementMap.channel),emissiveMapUv:Ee&&x(_.emissiveMap.channel),metalnessMapUv:Ye&&x(_.metalnessMap.channel),roughnessMapUv:xe&&x(_.roughnessMap.channel),anisotropyMapUv:j&&x(_.anisotropyMap.channel),clearcoatMapUv:Se&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:ce&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&x(_.sheenRoughnessMap.channel),specularMapUv:Le&&x(_.specularMap.channel),specularColorMapUv:be&&x(_.specularColorMap.channel),specularIntensityMapUv:et&&x(_.specularIntensityMap.channel),transmissionMapUv:V&&x(_.transmissionMap.channel),thicknessMapUv:pe&&x(_.thicknessMap.channel),alphaMapUv:Ce&&x(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ae||We),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(Ue||Ce),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:me,skinning:L.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:ee,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:je,decodeVideoTexture:Ue&&_.map.isVideoTexture===!0&&at.getTransfer(_.map.colorSpace)===yt,decodeVideoTextureEmissive:Ee&&_.emissiveMap.isVideoTexture===!0&&at.getTransfer(_.emissiveMap.colorSpace)===yt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ft,flipSided:_.side===gn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ke&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&_.extensions.multiDraw===!0||ge)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function f(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let A in _.defines)S.push(A),S.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(w(S,_),v(S,_),S.push(n.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function w(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function v(_,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),_.push(a.mask)}function g(_){let S=y[_.type],A;if(S){let C=Di[S];A=Hp.clone(C.uniforms)}else A=_.uniforms;return A}function b(_,S){let A;for(let C=0,L=u.length;C<L;C++){let D=u[C];if(D.cacheKey===S){A=D,++A.usedTimes;break}}return A===void 0&&(A=new m_(n,S,_,s),u.push(A)),A}function M(_){if(--_.usedTimes===0){let S=u.indexOf(_);u[S]=u[u.length-1],u.pop(),_.destroy()}}function T(_){c.remove(_)}function E(){c.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:g,acquireProgram:b,releaseProgram:M,releaseShaderCache:T,programs:u,dispose:E}}function x_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function v_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function um(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function hm(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h,d,m,y,x,p){let f=n[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:m,groupOrder:y,renderOrder:h.renderOrder,z:x,group:p},n[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=m,f.groupOrder=y,f.renderOrder=h.renderOrder,f.z=x,f.group=p),e++,f}function a(h,d,m,y,x,p){let f=o(h,d,m,y,x,p);m.transmission>0?i.push(f):m.transparent===!0?r.push(f):t.push(f)}function c(h,d,m,y,x,p){let f=o(h,d,m,y,x,p);m.transmission>0?i.unshift(f):m.transparent===!0?r.unshift(f):t.unshift(f)}function l(h,d){t.length>1&&t.sort(h||v_),i.length>1&&i.sort(d||um),r.length>1&&r.sort(d||um)}function u(){for(let h=e,d=n.length;h<d;h++){let m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function __(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new hm,n.set(i,[o])):r>=s.length?(o=new hm,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function b_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new te};break;case"SpotLight":t={position:new z,direction:new z,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new te,groundColor:new te};break;case"RectAreaLight":t={color:new te,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function M_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function w_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function T_(n){let e=new b_,t=M_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new z);let r=new z,s=new Ot,o=new Ot;function a(l){let u=0,h=0,d=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let m=0,y=0,x=0,p=0,f=0,w=0,v=0,g=0,b=0,M=0,T=0;l.sort(w_);for(let _=0,S=l.length;_<S;_++){let A=l[_],C=A.color,L=A.intensity,D=A.distance,N=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=C.r*L,h+=C.g*L,d+=C.b*L;else if(A.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(A.sh.coefficients[I],L);T++}else if(A.isDirectionalLight){let I=e.get(A);if(I.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let B=A.shadow,F=t.get(A);F.shadowIntensity=B.intensity,F.shadowBias=B.bias,F.shadowNormalBias=B.normalBias,F.shadowRadius=B.radius,F.shadowMapSize=B.mapSize,i.directionalShadow[m]=F,i.directionalShadowMap[m]=N,i.directionalShadowMatrix[m]=A.shadow.matrix,w++}i.directional[m]=I,m++}else if(A.isSpotLight){let I=e.get(A);I.position.setFromMatrixPosition(A.matrixWorld),I.color.copy(C).multiplyScalar(L),I.distance=D,I.coneCos=Math.cos(A.angle),I.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),I.decay=A.decay,i.spot[x]=I;let B=A.shadow;if(A.map&&(i.spotLightMap[b]=A.map,b++,B.updateMatrices(A),A.castShadow&&M++),i.spotLightMatrix[x]=B.matrix,A.castShadow){let F=t.get(A);F.shadowIntensity=B.intensity,F.shadowBias=B.bias,F.shadowNormalBias=B.normalBias,F.shadowRadius=B.radius,F.shadowMapSize=B.mapSize,i.spotShadow[x]=F,i.spotShadowMap[x]=N,g++}x++}else if(A.isRectAreaLight){let I=e.get(A);I.color.copy(C).multiplyScalar(L),I.halfWidth.set(A.width*.5,0,0),I.halfHeight.set(0,A.height*.5,0),i.rectArea[p]=I,p++}else if(A.isPointLight){let I=e.get(A);if(I.color.copy(A.color).multiplyScalar(A.intensity),I.distance=A.distance,I.decay=A.decay,A.castShadow){let B=A.shadow,F=t.get(A);F.shadowIntensity=B.intensity,F.shadowBias=B.bias,F.shadowNormalBias=B.normalBias,F.shadowRadius=B.radius,F.shadowMapSize=B.mapSize,F.shadowCameraNear=B.camera.near,F.shadowCameraFar=B.camera.far,i.pointShadow[y]=F,i.pointShadowMap[y]=N,i.pointShadowMatrix[y]=A.shadow.matrix,v++}i.point[y]=I,y++}else if(A.isHemisphereLight){let I=e.get(A);I.skyColor.copy(A.color).multiplyScalar(L),I.groundColor.copy(A.groundColor).multiplyScalar(L),i.hemi[f]=I,f++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let E=i.hash;(E.directionalLength!==m||E.pointLength!==y||E.spotLength!==x||E.rectAreaLength!==p||E.hemiLength!==f||E.numDirectionalShadows!==w||E.numPointShadows!==v||E.numSpotShadows!==g||E.numSpotMaps!==b||E.numLightProbes!==T)&&(i.directional.length=m,i.spot.length=x,i.rectArea.length=p,i.point.length=y,i.hemi.length=f,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=g,i.spotShadowMap.length=g,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=g+b-M,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=T,E.directionalLength=m,E.pointLength=y,E.spotLength=x,E.rectAreaLength=p,E.hemiLength=f,E.numDirectionalShadows=w,E.numPointShadows=v,E.numSpotShadows=g,E.numSpotMaps=b,E.numLightProbes=T,i.version=S_++)}function c(l,u){let h=0,d=0,m=0,y=0,x=0,p=u.matrixWorldInverse;for(let f=0,w=l.length;f<w;f++){let v=l[f];if(v.isDirectionalLight){let g=i.directional[h];g.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(p),h++}else if(v.isSpotLight){let g=i.spot[m];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(p),g.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(p),m++}else if(v.isRectAreaLight){let g=i.rectArea[y];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(p),o.identity(),s.copy(v.matrixWorld),s.premultiply(p),o.extractRotation(s),g.halfWidth.set(v.width*.5,0,0),g.halfHeight.set(0,v.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),y++}else if(v.isPointLight){let g=i.point[d];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){let g=i.hemi[x];g.direction.setFromMatrixPosition(v.matrixWorld),g.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:i}}function fm(n){let e=new T_(n),t=[],i=[];function r(u){l.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function A_(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new fm(n),e.set(r,[a])):s>=o.length?(a=new fm(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function R_(n,e,t){let i=new jo,r=new lt,s=new lt,o=new Dt,a=new ml({depthPacking:Lp}),c=new gl,l={},u=t.maxTextureSize,h={[nr]:gn,[gn]:nr,[ft]:ft},d=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:E_,fragmentShader:C_}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let y=new gt;y.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ke(y,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ch;let f=this.type;this.render=function(M,T,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;let _=n.getRenderTarget(),S=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),C=n.state;C.setBlending(vi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let L=f!==Li&&this.type===Li,D=f===Li&&this.type!==Li;for(let N=0,I=M.length;N<I;N++){let B=M[N],F=B.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);let G=F.getFrameExtents();if(r.multiply(G),s.copy(F.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/G.x),r.x=s.x*G.x,F.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/G.y),r.y=s.y*G.y,F.mapSize.y=s.y)),F.map===null||L===!0||D===!0){let H=this.type!==Li?{minFilter:ni,magFilter:ni}:{};F.map!==null&&F.map.dispose(),F.map=new ii(r.x,r.y,H),F.map.texture.name=B.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();let O=F.getViewportCount();for(let H=0;H<O;H++){let ee=F.getViewport(H);o.set(s.x*ee.x,s.y*ee.y,s.x*ee.z,s.y*ee.w),C.viewport(o),F.updateMatrices(B,H),i=F.getFrustum(),g(T,E,F.camera,B,this.type)}F.isPointLightShadow!==!0&&this.type===Li&&w(F,E),F.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(_,S,A)};function w(M,T){let E=e.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new ii(r.x,r.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(T,null,E,d,x,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value=M.mapSize,m.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(T,null,E,m,x,null)}function v(M,T,E,_){let S=null,A=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(A!==void 0)S=A;else if(S=E.isPointLight===!0?c:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let C=S.uuid,L=T.uuid,D=l[C];D===void 0&&(D={},l[C]=D);let N=D[L];N===void 0&&(N=S.clone(),D[L]=N,T.addEventListener("dispose",b)),S=N}if(S.visible=T.visible,S.wireframe=T.wireframe,_===Li?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:h[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,E.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let C=n.properties.get(S);C.light=E}return S}function g(M,T,E,_,S){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&S===Li)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let L=e.update(M),D=M.material;if(Array.isArray(D)){let N=L.groups;for(let I=0,B=N.length;I<B;I++){let F=N[I],G=D[F.materialIndex];if(G&&G.visible){let O=v(M,G,_,S);M.onBeforeShadow(n,M,T,E,L,O,F),n.renderBufferDirect(E,null,L,O,M,F),M.onAfterShadow(n,M,T,E,L,O,F)}}}else if(D.visible){let N=v(M,D,_,S);M.onBeforeShadow(n,M,T,E,L,N,null),n.renderBufferDirect(E,null,L,N,M,null),M.onAfterShadow(n,M,T,E,L,N,null)}}let C=M.children;for(let L=0,D=C.length;L<D;L++)g(C[L],T,E,_,S)}function b(M){M.target.removeEventListener("dispose",b);for(let E in l){let _=l[E],S=M.target.uuid;S in _&&(_[S].dispose(),delete _[S])}}}function P_(n,e){function t(){let V=!1,pe=new Dt,ye=null,Ce=new Dt(0,0,0,0);return{setMask:function(le){ye!==le&&!V&&(n.colorMask(le,le,le,le),ye=le)},setLocked:function(le){V=le},setClear:function(le,ne,ke,je,Tt){Tt===!0&&(le*=je,ne*=je,ke*=je),pe.set(le,ne,ke,je),Ce.equals(pe)===!1&&(n.clearColor(le,ne,ke,je),Ce.copy(pe))},reset:function(){V=!1,ye=null,Ce.set(-1,0,0,0)}}}function i(){let V=!1,pe=!1,ye=null,Ce=null,le=null;return{setReversed:function(ne){if(pe!==ne){let ke=e.get("EXT_clip_control");ne?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),pe=ne;let je=le;le=null,this.setClear(je)}},getReversed:function(){return pe},setTest:function(ne){ne?K(n.DEPTH_TEST):me(n.DEPTH_TEST)},setMask:function(ne){ye!==ne&&!V&&(n.depthMask(ne),ye=ne)},setFunc:function(ne){if(pe&&(ne=L_[ne]),Ce!==ne){switch(ne){case El:n.depthFunc(n.NEVER);break;case Cl:n.depthFunc(n.ALWAYS);break;case Rl:n.depthFunc(n.LESS);break;case Jr:n.depthFunc(n.LEQUAL);break;case Ll:n.depthFunc(n.EQUAL);break;case Pl:n.depthFunc(n.GEQUAL);break;case Il:n.depthFunc(n.GREATER);break;case kl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ce=ne}},setLocked:function(ne){V=ne},setClear:function(ne){le!==ne&&(pe&&(ne=1-ne),n.clearDepth(ne),le=ne)},reset:function(){V=!1,ye=null,Ce=null,le=null,pe=!1}}}function r(){let V=!1,pe=null,ye=null,Ce=null,le=null,ne=null,ke=null,je=null,Tt=null;return{setTest:function(mt){V||(mt?K(n.STENCIL_TEST):me(n.STENCIL_TEST))},setMask:function(mt){pe!==mt&&!V&&(n.stencilMask(mt),pe=mt)},setFunc:function(mt,Xi,Ei){(ye!==mt||Ce!==Xi||le!==Ei)&&(n.stencilFunc(mt,Xi,Ei),ye=mt,Ce=Xi,le=Ei)},setOp:function(mt,Xi,Ei){(ne!==mt||ke!==Xi||je!==Ei)&&(n.stencilOp(mt,Xi,Ei),ne=mt,ke=Xi,je=Ei)},setLocked:function(mt){V=mt},setClear:function(mt){Tt!==mt&&(n.clearStencil(mt),Tt=mt)},reset:function(){V=!1,pe=null,ye=null,Ce=null,le=null,ne=null,ke=null,je=null,Tt=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,m=[],y=null,x=!1,p=null,f=null,w=null,v=null,g=null,b=null,M=null,T=new te(0,0,0),E=0,_=!1,S=null,A=null,C=null,L=null,D=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,B=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(F)[1]),I=B>=1):F.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),I=B>=2);let G=null,O={},H=n.getParameter(n.SCISSOR_BOX),ee=n.getParameter(n.VIEWPORT),fe=new Dt().fromArray(H),oe=new Dt().fromArray(ee);function se(V,pe,ye,Ce){let le=new Uint8Array(4),ne=n.createTexture();n.bindTexture(V,ne),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<ye;ke++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(pe,0,n.RGBA,1,1,Ce,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(pe+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return ne}let Q={};Q[n.TEXTURE_2D]=se(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(n.DEPTH_TEST),o.setFunc(Jr),De(!1),Ae(lh),K(n.CULL_FACE),st(vi);function K(V){u[V]!==!0&&(n.enable(V),u[V]=!0)}function me(V){u[V]!==!1&&(n.disable(V),u[V]=!1)}function de(V,pe){return h[V]!==pe?(n.bindFramebuffer(V,pe),h[V]=pe,V===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=pe),V===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=pe),!0):!1}function ge(V,pe){let ye=m,Ce=!1;if(V){ye=d.get(pe),ye===void 0&&(ye=[],d.set(pe,ye));let le=V.textures;if(ye.length!==le.length||ye[0]!==n.COLOR_ATTACHMENT0){for(let ne=0,ke=le.length;ne<ke;ne++)ye[ne]=n.COLOR_ATTACHMENT0+ne;ye.length=le.length,Ce=!0}}else ye[0]!==n.BACK&&(ye[0]=n.BACK,Ce=!0);Ce&&n.drawBuffers(ye)}function Ue(V){return y!==V?(n.useProgram(V),y=V,!0):!1}let wt={[Tr]:n.FUNC_ADD,[np]:n.FUNC_SUBTRACT,[ip]:n.FUNC_REVERSE_SUBTRACT};wt[rp]=n.MIN,wt[sp]=n.MAX;let U={[op]:n.ZERO,[ap]:n.ONE,[lp]:n.SRC_COLOR,[rl]:n.SRC_ALPHA,[pp]:n.SRC_ALPHA_SATURATE,[fp]:n.DST_COLOR,[up]:n.DST_ALPHA,[cp]:n.ONE_MINUS_SRC_COLOR,[sl]:n.ONE_MINUS_SRC_ALPHA,[dp]:n.ONE_MINUS_DST_COLOR,[hp]:n.ONE_MINUS_DST_ALPHA,[mp]:n.CONSTANT_COLOR,[gp]:n.ONE_MINUS_CONSTANT_COLOR,[yp]:n.CONSTANT_ALPHA,[xp]:n.ONE_MINUS_CONSTANT_ALPHA};function st(V,pe,ye,Ce,le,ne,ke,je,Tt,mt){if(V===vi){x===!0&&(me(n.BLEND),x=!1);return}if(x===!1&&(K(n.BLEND),x=!0),V!==tp){if(V!==p||mt!==_){if((f!==Tr||g!==Tr)&&(n.blendEquation(n.FUNC_ADD),f=Tr,g=Tr),mt)switch(V){case Yr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case uh:n.blendFunc(n.ONE,n.ONE);break;case hh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case fh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Yr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case uh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case hh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}w=null,v=null,b=null,M=null,T.set(0,0,0),E=0,p=V,_=mt}return}le=le||pe,ne=ne||ye,ke=ke||Ce,(pe!==f||le!==g)&&(n.blendEquationSeparate(wt[pe],wt[le]),f=pe,g=le),(ye!==w||Ce!==v||ne!==b||ke!==M)&&(n.blendFuncSeparate(U[ye],U[Ce],U[ne],U[ke]),w=ye,v=Ce,b=ne,M=ke),(je.equals(T)===!1||Tt!==E)&&(n.blendColor(je.r,je.g,je.b,Tt),T.copy(je),E=Tt),p=V,_=!1}function Be(V,pe){V.side===ft?me(n.CULL_FACE):K(n.CULL_FACE);let ye=V.side===gn;pe&&(ye=!ye),De(ye),V.blending===Yr&&V.transparent===!1?st(vi):st(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),s.setMask(V.colorWrite);let Ce=V.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ee(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):me(n.SAMPLE_ALPHA_TO_COVERAGE)}function De(V){S!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),S=V)}function Ae(V){V!==$d?(K(n.CULL_FACE),V!==A&&(V===lh?n.cullFace(n.BACK):V===Kd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):me(n.CULL_FACE),A=V}function pt(V){V!==C&&(I&&n.lineWidth(V),C=V)}function Ee(V,pe,ye){V?(K(n.POLYGON_OFFSET_FILL),(L!==pe||D!==ye)&&(n.polygonOffset(pe,ye),L=pe,D=ye)):me(n.POLYGON_OFFSET_FILL)}function Ye(V){V?K(n.SCISSOR_TEST):me(n.SCISSOR_TEST)}function xe(V){V===void 0&&(V=n.TEXTURE0+N-1),G!==V&&(n.activeTexture(V),G=V)}function We(V,pe,ye){ye===void 0&&(G===null?ye=n.TEXTURE0+N-1:ye=G);let Ce=O[ye];Ce===void 0&&(Ce={type:void 0,texture:void 0},O[ye]=Ce),(Ce.type!==V||Ce.texture!==pe)&&(G!==ye&&(n.activeTexture(ye),G=ye),n.bindTexture(V,pe||Q[V]),Ce.type=V,Ce.texture=pe)}function k(){let V=O[G];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function R(){try{n.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Z(){try{n.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function $(){try{n.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function re(){try{n.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function j(){try{n.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Se(){try{n.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ce(){try{n.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Re(){try{n.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ie(){try{n.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ue(){try{n.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ve(V){fe.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),fe.copy(V))}function Xe(V){oe.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),oe.copy(V))}function Le(V,pe){let ye=l.get(pe);ye===void 0&&(ye=new WeakMap,l.set(pe,ye));let Ce=ye.get(V);Ce===void 0&&(Ce=n.getUniformBlockIndex(pe,V.name),ye.set(V,Ce))}function be(V,pe){let Ce=l.get(pe).get(V);c.get(pe)!==Ce&&(n.uniformBlockBinding(pe,Ce,V.__bindingPointIndex),c.set(pe,Ce))}function et(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},G=null,O={},h={},d=new WeakMap,m=[],y=null,x=!1,p=null,f=null,w=null,v=null,g=null,b=null,M=null,T=new te(0,0,0),E=0,_=!1,S=null,A=null,C=null,L=null,D=null,fe.set(0,0,n.canvas.width,n.canvas.height),oe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:K,disable:me,bindFramebuffer:de,drawBuffers:ge,useProgram:Ue,setBlending:st,setMaterial:Be,setFlipSided:De,setCullFace:Ae,setLineWidth:pt,setPolygonOffset:Ee,setScissorTest:Ye,activeTexture:xe,bindTexture:We,unbindTexture:k,compressedTexImage2D:R,compressedTexImage3D:Z,texImage2D:Ie,texImage3D:ue,updateUBOMapping:Le,uniformBlockBinding:be,texStorage2D:ce,texStorage3D:Re,texSubImage2D:$,texSubImage3D:re,compressedTexSubImage2D:j,compressedTexSubImage3D:Se,scissor:ve,viewport:Xe,reset:et}}function I_(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new lt,u=new WeakMap,h,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(k,R){return m?new OffscreenCanvas(k,R):Go("canvas")}function x(k,R,Z){let $=1,re=We(k);if((re.width>Z||re.height>Z)&&($=Z/Math.max(re.width,re.height)),$<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let j=Math.floor($*re.width),Se=Math.floor($*re.height);h===void 0&&(h=y(j,Se));let ce=R?y(j,Se):h;return ce.width=j,ce.height=Se,ce.getContext("2d").drawImage(k,0,0,j,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+j+"x"+Se+")."),ce}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),k;return k}function p(k){return k.generateMipmaps}function f(k){n.generateMipmap(k)}function w(k){return k.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?n.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(k,R,Z,$,re=!1){if(k!==null){if(n[k]!==void 0)return n[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let j=R;if(R===n.RED&&(Z===n.FLOAT&&(j=n.R32F),Z===n.HALF_FLOAT&&(j=n.R16F),Z===n.UNSIGNED_BYTE&&(j=n.R8)),R===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(j=n.R8UI),Z===n.UNSIGNED_SHORT&&(j=n.R16UI),Z===n.UNSIGNED_INT&&(j=n.R32UI),Z===n.BYTE&&(j=n.R8I),Z===n.SHORT&&(j=n.R16I),Z===n.INT&&(j=n.R32I)),R===n.RG&&(Z===n.FLOAT&&(j=n.RG32F),Z===n.HALF_FLOAT&&(j=n.RG16F),Z===n.UNSIGNED_BYTE&&(j=n.RG8)),R===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(j=n.RG8UI),Z===n.UNSIGNED_SHORT&&(j=n.RG16UI),Z===n.UNSIGNED_INT&&(j=n.RG32UI),Z===n.BYTE&&(j=n.RG8I),Z===n.SHORT&&(j=n.RG16I),Z===n.INT&&(j=n.RG32I)),R===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(j=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(j=n.RGB16UI),Z===n.UNSIGNED_INT&&(j=n.RGB32UI),Z===n.BYTE&&(j=n.RGB8I),Z===n.SHORT&&(j=n.RGB16I),Z===n.INT&&(j=n.RGB32I)),R===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),Z===n.UNSIGNED_INT&&(j=n.RGBA32UI),Z===n.BYTE&&(j=n.RGBA8I),Z===n.SHORT&&(j=n.RGBA16I),Z===n.INT&&(j=n.RGBA32I)),R===n.RGB&&(Z===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),R===n.RGBA){let Se=re?Vo:at.getTransfer($);Z===n.FLOAT&&(j=n.RGBA32F),Z===n.HALF_FLOAT&&(j=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(j=Se===yt?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function g(k,R){let Z;return k?R===null||R===Lr||R===$s?Z=n.DEPTH24_STENCIL8:R===ki?Z=n.DEPTH32F_STENCIL8:R===Js&&(Z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Lr||R===$s?Z=n.DEPTH_COMPONENT24:R===ki?Z=n.DEPTH_COMPONENT32F:R===Js&&(Z=n.DEPTH_COMPONENT16),Z}function b(k,R){return p(k)===!0||k.isFramebufferTexture&&k.minFilter!==ni&&k.minFilter!==yi?Math.log2(Math.max(R.width,R.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?R.mipmaps.length:1}function M(k){let R=k.target;R.removeEventListener("dispose",M),E(R),R.isVideoTexture&&u.delete(R)}function T(k){let R=k.target;R.removeEventListener("dispose",T),S(R)}function E(k){let R=i.get(k);if(R.__webglInit===void 0)return;let Z=k.source,$=d.get(Z);if($){let re=$[R.__cacheKey];re.usedTimes--,re.usedTimes===0&&_(k),Object.keys($).length===0&&d.delete(Z)}i.remove(k)}function _(k){let R=i.get(k);n.deleteTexture(R.__webglTexture);let Z=k.source,$=d.get(Z);delete $[R.__cacheKey],o.memory.textures--}function S(k){let R=i.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),i.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(R.__webglFramebuffer[$]))for(let re=0;re<R.__webglFramebuffer[$].length;re++)n.deleteFramebuffer(R.__webglFramebuffer[$][re]);else n.deleteFramebuffer(R.__webglFramebuffer[$]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[$])}else{if(Array.isArray(R.__webglFramebuffer))for(let $=0;$<R.__webglFramebuffer.length;$++)n.deleteFramebuffer(R.__webglFramebuffer[$]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let $=0;$<R.__webglColorRenderbuffer.length;$++)R.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[$]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Z=k.textures;for(let $=0,re=Z.length;$<re;$++){let j=i.get(Z[$]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(Z[$])}i.remove(k)}let A=0;function C(){A=0}function L(){let k=A;return k>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+r.maxTextures),A+=1,k}function D(k){let R=[];return R.push(k.wrapS),R.push(k.wrapT),R.push(k.wrapR||0),R.push(k.magFilter),R.push(k.minFilter),R.push(k.anisotropy),R.push(k.internalFormat),R.push(k.format),R.push(k.type),R.push(k.generateMipmaps),R.push(k.premultiplyAlpha),R.push(k.flipY),R.push(k.unpackAlignment),R.push(k.colorSpace),R.join()}function N(k,R){let Z=i.get(k);if(k.isVideoTexture&&Ye(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&Z.__version!==k.version){let $=k.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(Z,k,R);return}}else k.isExternalTexture&&(Z.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+R)}function I(k,R){let Z=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&Z.__version!==k.version){Q(Z,k,R);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+R)}function B(k,R){let Z=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&Z.__version!==k.version){Q(Z,k,R);return}t.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+R)}function F(k,R){let Z=i.get(k);if(k.version>0&&Z.__version!==k.version){K(Z,k,R);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+R)}let G={[ol]:n.REPEAT,[wr]:n.CLAMP_TO_EDGE,[al]:n.MIRRORED_REPEAT},O={[ni]:n.NEAREST,[Cp]:n.NEAREST_MIPMAP_NEAREST,[ia]:n.NEAREST_MIPMAP_LINEAR,[yi]:n.LINEAR,[Fl]:n.LINEAR_MIPMAP_NEAREST,[Pi]:n.LINEAR_MIPMAP_LINEAR},H={[Ip]:n.NEVER,[Bp]:n.ALWAYS,[kp]:n.LESS,[wh]:n.LEQUAL,[Dp]:n.EQUAL,[Up]:n.GEQUAL,[Np]:n.GREATER,[Fp]:n.NOTEQUAL};function ee(k,R){if(R.type===ki&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===yi||R.magFilter===Fl||R.magFilter===ia||R.magFilter===Pi||R.minFilter===yi||R.minFilter===Fl||R.minFilter===ia||R.minFilter===Pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(k,n.TEXTURE_WRAP_S,G[R.wrapS]),n.texParameteri(k,n.TEXTURE_WRAP_T,G[R.wrapT]),(k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY)&&n.texParameteri(k,n.TEXTURE_WRAP_R,G[R.wrapR]),n.texParameteri(k,n.TEXTURE_MAG_FILTER,O[R.magFilter]),n.texParameteri(k,n.TEXTURE_MIN_FILTER,O[R.minFilter]),R.compareFunction&&(n.texParameteri(k,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(k,n.TEXTURE_COMPARE_FUNC,H[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===ni||R.minFilter!==ia&&R.minFilter!==Pi||R.type===ki&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(k,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function fe(k,R){let Z=!1;k.__webglInit===void 0&&(k.__webglInit=!0,R.addEventListener("dispose",M));let $=R.source,re=d.get($);re===void 0&&(re={},d.set($,re));let j=D(R);if(j!==k.__cacheKey){re[j]===void 0&&(re[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),re[j].usedTimes++;let Se=re[k.__cacheKey];Se!==void 0&&(re[k.__cacheKey].usedTimes--,Se.usedTimes===0&&_(R)),k.__cacheKey=j,k.__webglTexture=re[j].texture}return Z}function oe(k,R,Z){return Math.floor(Math.floor(k/Z)/R)}function se(k,R,Z,$){let j=k.updateRanges;if(j.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,Z,$,R.data);else{j.sort((ue,ve)=>ue.start-ve.start);let Se=0;for(let ue=1;ue<j.length;ue++){let ve=j[Se],Xe=j[ue],Le=ve.start+ve.count,be=oe(Xe.start,R.width,4),et=oe(ve.start,R.width,4);Xe.start<=Le+1&&be===et&&oe(Xe.start+Xe.count-1,R.width,4)===be?ve.count=Math.max(ve.count,Xe.start+Xe.count-ve.start):(++Se,j[Se]=Xe)}j.length=Se+1;let ce=n.getParameter(n.UNPACK_ROW_LENGTH),Re=n.getParameter(n.UNPACK_SKIP_PIXELS),Ie=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let ue=0,ve=j.length;ue<ve;ue++){let Xe=j[ue],Le=Math.floor(Xe.start/4),be=Math.ceil(Xe.count/4),et=Le%R.width,V=Math.floor(Le/R.width),pe=be,ye=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,et),n.pixelStorei(n.UNPACK_SKIP_ROWS,V),t.texSubImage2D(n.TEXTURE_2D,0,et,V,pe,ye,Z,$,R.data)}k.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ce),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Re),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ie)}}function Q(k,R,Z){let $=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&($=n.TEXTURE_3D);let re=fe(k,R),j=R.source;t.bindTexture($,k.__webglTexture,n.TEXTURE0+Z);let Se=i.get(j);if(j.version!==Se.__version||re===!0){t.activeTexture(n.TEXTURE0+Z);let ce=at.getPrimaries(at.workingColorSpace),Re=R.colorSpace===or?null:at.getPrimaries(R.colorSpace),Ie=R.colorSpace===or||ce===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let ue=x(R.image,!1,r.maxTextureSize);ue=xe(R,ue);let ve=s.convert(R.format,R.colorSpace),Xe=s.convert(R.type),Le=v(R.internalFormat,ve,Xe,R.colorSpace,R.isVideoTexture);ee($,R);let be,et=R.mipmaps,V=R.isVideoTexture!==!0,pe=Se.__version===void 0||re===!0,ye=j.dataReady,Ce=b(R,ue);if(R.isDepthTexture)Le=g(R.format===Ks,R.type),pe&&(V?t.texStorage2D(n.TEXTURE_2D,1,Le,ue.width,ue.height):t.texImage2D(n.TEXTURE_2D,0,Le,ue.width,ue.height,0,ve,Xe,null));else if(R.isDataTexture)if(et.length>0){V&&pe&&t.texStorage2D(n.TEXTURE_2D,Ce,Le,et[0].width,et[0].height);for(let le=0,ne=et.length;le<ne;le++)be=et[le],V?ye&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,be.width,be.height,ve,Xe,be.data):t.texImage2D(n.TEXTURE_2D,le,Le,be.width,be.height,0,ve,Xe,be.data);R.generateMipmaps=!1}else V?(pe&&t.texStorage2D(n.TEXTURE_2D,Ce,Le,ue.width,ue.height),ye&&se(R,ue,ve,Xe)):t.texImage2D(n.TEXTURE_2D,0,Le,ue.width,ue.height,0,ve,Xe,ue.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){V&&pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,Le,et[0].width,et[0].height,ue.depth);for(let le=0,ne=et.length;le<ne;le++)if(be=et[le],R.format!==ri)if(ve!==null)if(V){if(ye)if(R.layerUpdates.size>0){let ke=Ih(be.width,be.height,R.format,R.type);for(let je of R.layerUpdates){let Tt=be.data.subarray(je*ke/be.data.BYTES_PER_ELEMENT,(je+1)*ke/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,je,be.width,be.height,1,ve,Tt)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,be.width,be.height,ue.depth,ve,be.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,Le,be.width,be.height,ue.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?ye&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,be.width,be.height,ue.depth,ve,Xe,be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,Le,be.width,be.height,ue.depth,0,ve,Xe,be.data)}else{V&&pe&&t.texStorage2D(n.TEXTURE_2D,Ce,Le,et[0].width,et[0].height);for(let le=0,ne=et.length;le<ne;le++)be=et[le],R.format!==ri?ve!==null?V?ye&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,be.width,be.height,ve,be.data):t.compressedTexImage2D(n.TEXTURE_2D,le,Le,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?ye&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,be.width,be.height,ve,Xe,be.data):t.texImage2D(n.TEXTURE_2D,le,Le,be.width,be.height,0,ve,Xe,be.data)}else if(R.isDataArrayTexture)if(V){if(pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,Le,ue.width,ue.height,ue.depth),ye)if(R.layerUpdates.size>0){let le=Ih(ue.width,ue.height,R.format,R.type);for(let ne of R.layerUpdates){let ke=ue.data.subarray(ne*le/ue.data.BYTES_PER_ELEMENT,(ne+1)*le/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ne,ue.width,ue.height,1,ve,Xe,ke)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,ve,Xe,ue.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Le,ue.width,ue.height,ue.depth,0,ve,Xe,ue.data);else if(R.isData3DTexture)V?(pe&&t.texStorage3D(n.TEXTURE_3D,Ce,Le,ue.width,ue.height,ue.depth),ye&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,ve,Xe,ue.data)):t.texImage3D(n.TEXTURE_3D,0,Le,ue.width,ue.height,ue.depth,0,ve,Xe,ue.data);else if(R.isFramebufferTexture){if(pe)if(V)t.texStorage2D(n.TEXTURE_2D,Ce,Le,ue.width,ue.height);else{let le=ue.width,ne=ue.height;for(let ke=0;ke<Ce;ke++)t.texImage2D(n.TEXTURE_2D,ke,Le,le,ne,0,ve,Xe,null),le>>=1,ne>>=1}}else if(et.length>0){if(V&&pe){let le=We(et[0]);t.texStorage2D(n.TEXTURE_2D,Ce,Le,le.width,le.height)}for(let le=0,ne=et.length;le<ne;le++)be=et[le],V?ye&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ve,Xe,be):t.texImage2D(n.TEXTURE_2D,le,Le,ve,Xe,be);R.generateMipmaps=!1}else if(V){if(pe){let le=We(ue);t.texStorage2D(n.TEXTURE_2D,Ce,Le,le.width,le.height)}ye&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,Xe,ue)}else t.texImage2D(n.TEXTURE_2D,0,Le,ve,Xe,ue);p(R)&&f($),Se.__version=j.version,R.onUpdate&&R.onUpdate(R)}k.__version=R.version}function K(k,R,Z){if(R.image.length!==6)return;let $=fe(k,R),re=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+Z);let j=i.get(re);if(re.version!==j.__version||$===!0){t.activeTexture(n.TEXTURE0+Z);let Se=at.getPrimaries(at.workingColorSpace),ce=R.colorSpace===or?null:at.getPrimaries(R.colorSpace),Re=R.colorSpace===or||Se===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let Ie=R.isCompressedTexture||R.image[0].isCompressedTexture,ue=R.image[0]&&R.image[0].isDataTexture,ve=[];for(let ne=0;ne<6;ne++)!Ie&&!ue?ve[ne]=x(R.image[ne],!0,r.maxCubemapSize):ve[ne]=ue?R.image[ne].image:R.image[ne],ve[ne]=xe(R,ve[ne]);let Xe=ve[0],Le=s.convert(R.format,R.colorSpace),be=s.convert(R.type),et=v(R.internalFormat,Le,be,R.colorSpace),V=R.isVideoTexture!==!0,pe=j.__version===void 0||$===!0,ye=re.dataReady,Ce=b(R,Xe);ee(n.TEXTURE_CUBE_MAP,R);let le;if(Ie){V&&pe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,et,Xe.width,Xe.height);for(let ne=0;ne<6;ne++){le=ve[ne].mipmaps;for(let ke=0;ke<le.length;ke++){let je=le[ke];R.format!==ri?Le!==null?V?ye&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ke,0,0,je.width,je.height,Le,je.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ke,et,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ke,0,0,je.width,je.height,Le,be,je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ke,et,je.width,je.height,0,Le,be,je.data)}}}else{if(le=R.mipmaps,V&&pe){le.length>0&&Ce++;let ne=We(ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,et,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(ue){V?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ve[ne].width,ve[ne].height,Le,be,ve[ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,et,ve[ne].width,ve[ne].height,0,Le,be,ve[ne].data);for(let ke=0;ke<le.length;ke++){let Tt=le[ke].image[ne].image;V?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ke+1,0,0,Tt.width,Tt.height,Le,be,Tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ke+1,et,Tt.width,Tt.height,0,Le,be,Tt.data)}}else{V?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Le,be,ve[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,et,Le,be,ve[ne]);for(let ke=0;ke<le.length;ke++){let je=le[ke];V?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ke+1,0,0,Le,be,je.image[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ke+1,et,Le,be,je.image[ne])}}}p(R)&&f(n.TEXTURE_CUBE_MAP),j.__version=re.version,R.onUpdate&&R.onUpdate(R)}k.__version=R.version}function me(k,R,Z,$,re,j){let Se=s.convert(Z.format,Z.colorSpace),ce=s.convert(Z.type),Re=v(Z.internalFormat,Se,ce,Z.colorSpace),Ie=i.get(R),ue=i.get(Z);if(ue.__renderTarget=R,!Ie.__hasExternalTextures){let ve=Math.max(1,R.width>>j),Xe=Math.max(1,R.height>>j);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,j,Re,ve,Xe,R.depth,0,Se,ce,null):t.texImage2D(re,j,Re,ve,Xe,0,Se,ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,k),Ee(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,re,ue.__webglTexture,0,pt(R)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,re,ue.__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function de(k,R,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,k),R.depthBuffer){let $=R.depthTexture,re=$&&$.isDepthTexture?$.type:null,j=g(R.stencilBuffer,re),Se=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=pt(R);Ee(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce,j,R.width,R.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,j,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,j,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,k)}else{let $=R.textures;for(let re=0;re<$.length;re++){let j=$[re],Se=s.convert(j.format,j.colorSpace),ce=s.convert(j.type),Re=v(j.internalFormat,Se,ce,j.colorSpace),Ie=pt(R);Z&&Ee(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,Re,R.width,R.height):Ee(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie,Re,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Re,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ge(k,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,k),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=i.get(R.depthTexture);$.__renderTarget=R,(!$.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),N(R.depthTexture,0);let re=$.__webglTexture,j=pt(R);if(R.depthTexture.format===Vs)Ee(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0);else if(R.depthTexture.format===Ks)Ee(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function Ue(k){let R=i.get(k),Z=k.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==k.depthTexture){let $=k.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),$){let re=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,$.removeEventListener("dispose",re)};$.addEventListener("dispose",re),R.__depthDisposeCallback=re}R.__boundDepthTexture=$}if(k.depthTexture&&!R.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");let $=k.texture.mipmaps;$&&$.length>0?ge(R.__webglFramebuffer[0],k):ge(R.__webglFramebuffer,k)}else if(Z){R.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[$]),R.__webglDepthbuffer[$]===void 0)R.__webglDepthbuffer[$]=n.createRenderbuffer(),de(R.__webglDepthbuffer[$],k,!1);else{let re=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=R.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,j)}}else{let $=k.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),de(R.__webglDepthbuffer,k,!1);else{let re=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,j)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function wt(k,R,Z){let $=i.get(k);R!==void 0&&me($.__webglFramebuffer,k,k.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&Ue(k)}function U(k){let R=k.texture,Z=i.get(k),$=i.get(R);k.addEventListener("dispose",T);let re=k.textures,j=k.isWebGLCubeRenderTarget===!0,Se=re.length>1;if(Se||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=R.version,o.memory.textures++),j){Z.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(R.mipmaps&&R.mipmaps.length>0){Z.__webglFramebuffer[ce]=[];for(let Re=0;Re<R.mipmaps.length;Re++)Z.__webglFramebuffer[ce][Re]=n.createFramebuffer()}else Z.__webglFramebuffer[ce]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ce=0;ce<R.mipmaps.length;ce++)Z.__webglFramebuffer[ce]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Se)for(let ce=0,Re=re.length;ce<Re;ce++){let Ie=i.get(re[ce]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=n.createTexture(),o.memory.textures++)}if(k.samples>0&&Ee(k)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ce=0;ce<re.length;ce++){let Re=re[ce];Z.__webglColorRenderbuffer[ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[ce]);let Ie=s.convert(Re.format,Re.colorSpace),ue=s.convert(Re.type),ve=v(Re.internalFormat,Ie,ue,Re.colorSpace,k.isXRRenderTarget===!0),Xe=pt(k);n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe,ve,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,Z.__webglColorRenderbuffer[ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),k.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),de(Z.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),ee(n.TEXTURE_CUBE_MAP,R);for(let ce=0;ce<6;ce++)if(R.mipmaps&&R.mipmaps.length>0)for(let Re=0;Re<R.mipmaps.length;Re++)me(Z.__webglFramebuffer[ce][Re],k,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re);else me(Z.__webglFramebuffer[ce],k,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);p(R)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let ce=0,Re=re.length;ce<Re;ce++){let Ie=re[ce],ue=i.get(Ie),ve=n.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ve=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,ue.__webglTexture),ee(ve,Ie),me(Z.__webglFramebuffer,k,Ie,n.COLOR_ATTACHMENT0+ce,ve,0),p(Ie)&&f(ve)}t.unbindTexture()}else{let ce=n.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ce=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,$.__webglTexture),ee(ce,R),R.mipmaps&&R.mipmaps.length>0)for(let Re=0;Re<R.mipmaps.length;Re++)me(Z.__webglFramebuffer[Re],k,R,n.COLOR_ATTACHMENT0,ce,Re);else me(Z.__webglFramebuffer,k,R,n.COLOR_ATTACHMENT0,ce,0);p(R)&&f(ce),t.unbindTexture()}k.depthBuffer&&Ue(k)}function st(k){let R=k.textures;for(let Z=0,$=R.length;Z<$;Z++){let re=R[Z];if(p(re)){let j=w(k),Se=i.get(re).__webglTexture;t.bindTexture(j,Se),f(j),t.unbindTexture()}}}let Be=[],De=[];function Ae(k){if(k.samples>0){if(Ee(k)===!1){let R=k.textures,Z=k.width,$=k.height,re=n.COLOR_BUFFER_BIT,j=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(k),ce=R.length>1;if(ce)for(let Ie=0;Ie<R.length;Ie++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);let Re=k.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Ie=0;Ie<R.length;Ie++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[Ie]);let ue=i.get(R[Ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ue,0)}n.blitFramebuffer(0,0,Z,$,0,0,Z,$,re,n.NEAREST),c===!0&&(Be.length=0,De.length=0,Be.push(n.COLOR_ATTACHMENT0+Ie),k.depthBuffer&&k.resolveDepthBuffer===!1&&(Be.push(j),De.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,De)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ce)for(let Ie=0;Ie<R.length;Ie++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,Se.__webglColorRenderbuffer[Ie]);let ue=i.get(R[Ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,ue,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&c){let R=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function pt(k){return Math.min(r.maxSamples,k.samples)}function Ee(k){let R=i.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ye(k){let R=o.render.frame;u.get(k)!==R&&(u.set(k,R),k.update())}function xe(k,R){let Z=k.colorSpace,$=k.format,re=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||Z!==jr&&Z!==or&&(at.getTransfer(Z)===yt?($!==ri||re!==Ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),R}function We(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(l.width=k.naturalWidth||k.width,l.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(l.width=k.displayWidth,l.height=k.displayHeight):(l.width=k.width,l.height=k.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=C,this.setTexture2D=N,this.setTexture2DArray=I,this.setTexture3D=B,this.setTextureCube=F,this.rebindTextures=wt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=me,this.useMultisampledRTT=Ee}function k_(n,e){function t(i,r=or){let s,o=at.getTransfer(r);if(i===Ii)return n.UNSIGNED_BYTE;if(i===Bl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ol)return n.UNSIGNED_SHORT_5_5_5_1;if(i===yh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===mh)return n.BYTE;if(i===gh)return n.SHORT;if(i===Js)return n.UNSIGNED_SHORT;if(i===Ul)return n.INT;if(i===Lr)return n.UNSIGNED_INT;if(i===ki)return n.FLOAT;if(i===js)return n.HALF_FLOAT;if(i===vh)return n.ALPHA;if(i===_h)return n.RGB;if(i===ri)return n.RGBA;if(i===Vs)return n.DEPTH_COMPONENT;if(i===Ks)return n.DEPTH_STENCIL;if(i===bh)return n.RED;if(i===zl)return n.RED_INTEGER;if(i===Mh)return n.RG;if(i===Vl)return n.RG_INTEGER;if(i===Hl)return n.RGBA_INTEGER;if(i===ra||i===sa||i===oa||i===aa)if(o===yt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ra)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ra)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===sa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===aa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gl||i===Wl||i===Xl||i===ql)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Gl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ql)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Zl||i===Ql||i===Yl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Zl||i===Ql)return o===yt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Yl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Jl||i===jl||i===$l||i===Kl||i===ec||i===tc||i===nc||i===ic||i===rc||i===sc||i===oc||i===ac||i===lc||i===cc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Jl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$l)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ec)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===tc)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nc)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ic)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rc)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===sc)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===oc)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ac)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===lc)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cc)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===uc||i===hc||i===fc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===uc)return o===yt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dc||i===pc||i===mc||i===gc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===dc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===pc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$s?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function U_(n,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,Ch(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function r(p,f,w,v,g){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(p,f):f.isMeshToonMaterial?(s(p,f),h(p,f)):f.isMeshPhongMaterial?(s(p,f),u(p,f)):f.isMeshStandardMaterial?(s(p,f),d(p,f),f.isMeshPhysicalMaterial&&m(p,f,g)):f.isMeshMatcapMaterial?(s(p,f),y(p,f)):f.isMeshDepthMaterial?s(p,f):f.isMeshDistanceMaterial?(s(p,f),x(p,f)):f.isMeshNormalMaterial?s(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?c(p,f,w,v):f.isSpriteMaterial?l(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===gn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===gn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let w=e.get(f),v=w.envMap,g=w.envMapRotation;v&&(p.envMap.value=v,rs.copy(g),rs.x*=-1,rs.y*=-1,rs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),p.envMapRotation.value.setFromMatrix4(F_.makeRotationFromEuler(rs)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function c(p,f,w,v){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*w,p.scale.value=v*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function u(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function h(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,w){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===gn&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function y(p,f){f.matcap&&(p.matcap.value=f.matcap)}function x(p,f){let w=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function B_(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,v){let g=v.program;i.uniformBlockBinding(w,g)}function l(w,v){let g=r[w.id];g===void 0&&(y(w),g=u(w),r[w.id]=g,w.addEventListener("dispose",p));let b=v.program;i.updateUBOMapping(w,b);let M=e.render.frame;s[w.id]!==M&&(d(w),s[w.id]=M)}function u(w){let v=h();w.__bindingPointIndex=v;let g=n.createBuffer(),b=w.__size,M=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,g),n.bufferData(n.UNIFORM_BUFFER,b,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,g),g}function h(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let v=r[w.id],g=w.uniforms,b=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let M=0,T=g.length;M<T;M++){let E=Array.isArray(g[M])?g[M]:[g[M]];for(let _=0,S=E.length;_<S;_++){let A=E[_];if(m(A,M,_,b)===!0){let C=A.__offset,L=Array.isArray(A.value)?A.value:[A.value],D=0;for(let N=0;N<L.length;N++){let I=L[N],B=x(I);typeof I=="number"||typeof I=="boolean"?(A.__data[0]=I,n.bufferSubData(n.UNIFORM_BUFFER,C+D,A.__data)):I.isMatrix3?(A.__data[0]=I.elements[0],A.__data[1]=I.elements[1],A.__data[2]=I.elements[2],A.__data[3]=0,A.__data[4]=I.elements[3],A.__data[5]=I.elements[4],A.__data[6]=I.elements[5],A.__data[7]=0,A.__data[8]=I.elements[6],A.__data[9]=I.elements[7],A.__data[10]=I.elements[8],A.__data[11]=0):(I.toArray(A.__data,D),D+=B.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(w,v,g,b){let M=w.value,T=v+"_"+g;if(b[T]===void 0)return typeof M=="number"||typeof M=="boolean"?b[T]=M:b[T]=M.clone(),!0;{let E=b[T];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return b[T]=M,!0}else if(E.equals(M)===!1)return E.copy(M),!0}return!1}function y(w){let v=w.uniforms,g=0,b=16;for(let T=0,E=v.length;T<E;T++){let _=Array.isArray(v[T])?v[T]:[v[T]];for(let S=0,A=_.length;S<A;S++){let C=_[S],L=Array.isArray(C.value)?C.value:[C.value];for(let D=0,N=L.length;D<N;D++){let I=L[D],B=x(I),F=g%b,G=F%B.boundary,O=F+G;g+=G,O!==0&&b-O<B.storage&&(g+=b-O),C.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=g,g+=B.storage}}}let M=g%b;return M>0&&(g+=b-M),w.__size=g,w.__cache={},this}function x(w){let v={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(v.boundary=4,v.storage=4):w.isVector2?(v.boundary=8,v.storage=8):w.isVector3||w.isColor?(v.boundary=16,v.storage=12):w.isVector4?(v.boundary=16,v.storage=16):w.isMatrix3?(v.boundary=48,v.storage=48):w.isMatrix4?(v.boundary=64,v.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),v}function p(w){let v=w.target;v.removeEventListener("dispose",p);let g=o.indexOf(v.__bindingPointIndex);o.splice(g,1),n.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function f(){for(let w in r)n.deleteBuffer(r[w]);o=[],r={},s={}}return{bind:c,update:l,dispose:f}}var f2,d2,p2,m2,g2,y2,x2,v2,_2,b2,M2,S2,w2,T2,A2,E2,C2,R2,L2,P2,I2,k2,D2,N2,F2,U2,B2,O2,z2,V2,H2,G2,W2,X2,q2,Z2,Q2,Y2,J2,j2,$2,K2,ey,ty,ny,iy,ry,sy,oy,ay,ly,cy,uy,hy,fy,dy,py,my,gy,yy,xy,vy,_y,by,My,Sy,wy,Ty,Ay,Ey,Cy,Ry,Ly,Py,Iy,ky,Dy,Ny,Fy,Uy,By,Oy,zy,Vy,Hy,Gy,Wy,Xy,qy,Zy,Qy,Yy,Jy,jy,$y,Ky,ex,tx,nx,ix,rx,sx,ox,ax,lx,cx,ux,hx,fx,dx,px,mx,gx,yx,xx,vx,_x,bx,Mx,Sx,wx,Tx,Ax,Ex,Cx,Rx,Lx,Px,Ix,kx,Dx,Nx,Fx,Ux,Bx,Ox,zx,Vx,Hx,Gx,Wx,tt,_e,Di,yc,is,Xx,io,Wp,os,Dh,Xp,Nh,Fh,Uh,Bh,ss,no,qp,$x,_c,pm,Jp,mm,gm,ym,jp,$p,Kp,em,tm,zh,Vh,Hh,Oh,ro,Yv,Jv,rm,vc,s_,o_,l_,g_,Wh,Xh,S_,E_,C_,L_,D_,N_,qh,Zh,rs,F_,bc,on=Ve(()=>{ie();kh();kh();f2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,d2=`#ifdef USE_ALPHAHASH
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
#endif`,p2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,m2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,x2=`#ifdef USE_AOMAP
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
#endif`,v2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_2=`#ifdef USE_BATCHING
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
#endif`,b2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,M2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,T2=`#ifdef USE_IRIDESCENCE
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
#endif`,A2=`#ifdef USE_BUMPMAP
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
#endif`,E2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,P2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,I2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,k2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,D2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,N2=`#define PI 3.141592653589793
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
} // validated`,F2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,U2=`vec3 transformedNormal = objectNormal;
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
#endif`,B2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,O2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H2="gl_FragColor = linearToOutputTexel( gl_FragColor );",G2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W2=`#ifdef USE_ENVMAP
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
#endif`,X2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,q2=`#ifdef USE_ENVMAP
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
#endif`,Z2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q2=`#ifdef USE_ENVMAP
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
#endif`,Y2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,J2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,j2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,K2=`#ifdef USE_GRADIENTMAP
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
}`,ey=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ty=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,iy=`uniform bool receiveShadow;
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
#endif`,ry=`#ifdef USE_ENVMAP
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
#endif`,sy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,oy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ay=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ly=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cy=`PhysicalMaterial material;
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
#endif`,uy=`struct PhysicalMaterial {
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
}`,hy=`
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
#endif`,fy=`#if defined( RE_IndirectDiffuse )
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
#endif`,dy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,py=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,my=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_y=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,by=`#if defined( USE_POINTS_UV )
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
#endif`,My=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ty=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ay=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ey=`#ifdef USE_MORPHTARGETS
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
#endif`,Cy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ry=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ly=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Py=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ky=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dy=`#ifdef USE_NORMALMAP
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
#endif`,Ny=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Uy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,By=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Oy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jy=`float getShadowMask() {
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
}`,jy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$y=`#ifdef USE_SKINNING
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
#endif`,Ky=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ex=`#ifdef USE_SKINNING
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
#endif`,tx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ix=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sx=`#ifdef USE_TRANSMISSION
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
#endif`,ox=`#ifdef USE_TRANSMISSION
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
#endif`,ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fx=`uniform sampler2D t2D;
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
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,px=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gx=`uniform samplerCube tCube;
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
}`,xx=`#if DEPTH_PACKING == 3200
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
}`,vx=`#define DISTANCE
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
}`,_x=`#define DISTANCE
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
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sx=`uniform float scale;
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
}`,wx=`uniform vec3 diffuse;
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
}`,Tx=`#include <common>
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Ex=`#define LAMBERT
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
}`,Cx=`#define LAMBERT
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
}`,Rx=`#define MATCAP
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
}`,Lx=`#define MATCAP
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
}`,Px=`#define NORMAL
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
}`,Ix=`#define NORMAL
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
}`,kx=`#define PHONG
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
}`,Dx=`#define PHONG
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
}`,Nx=`#define STANDARD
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
}`,Fx=`#define STANDARD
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
}`,Ux=`#define TOON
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
}`,Bx=`#define TOON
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
}`,Ox=`uniform float size;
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
}`,zx=`uniform vec3 diffuse;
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
}`,Vx=`#include <common>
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
}`,Hx=`uniform vec3 color;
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
}`,Gx=`uniform float rotation;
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
}`,Wx=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:f2,alphahash_pars_fragment:d2,alphamap_fragment:p2,alphamap_pars_fragment:m2,alphatest_fragment:g2,alphatest_pars_fragment:y2,aomap_fragment:x2,aomap_pars_fragment:v2,batching_pars_vertex:_2,batching_vertex:b2,begin_vertex:M2,beginnormal_vertex:S2,bsdfs:w2,iridescence_fragment:T2,bumpmap_pars_fragment:A2,clipping_planes_fragment:E2,clipping_planes_pars_fragment:C2,clipping_planes_pars_vertex:R2,clipping_planes_vertex:L2,color_fragment:P2,color_pars_fragment:I2,color_pars_vertex:k2,color_vertex:D2,common:N2,cube_uv_reflection_fragment:F2,defaultnormal_vertex:U2,displacementmap_pars_vertex:B2,displacementmap_vertex:O2,emissivemap_fragment:z2,emissivemap_pars_fragment:V2,colorspace_fragment:H2,colorspace_pars_fragment:G2,envmap_fragment:W2,envmap_common_pars_fragment:X2,envmap_pars_fragment:q2,envmap_pars_vertex:Z2,envmap_physical_pars_fragment:ry,envmap_vertex:Q2,fog_vertex:Y2,fog_pars_vertex:J2,fog_fragment:j2,fog_pars_fragment:$2,gradientmap_pars_fragment:K2,lightmap_pars_fragment:ey,lights_lambert_fragment:ty,lights_lambert_pars_fragment:ny,lights_pars_begin:iy,lights_toon_fragment:sy,lights_toon_pars_fragment:oy,lights_phong_fragment:ay,lights_phong_pars_fragment:ly,lights_physical_fragment:cy,lights_physical_pars_fragment:uy,lights_fragment_begin:hy,lights_fragment_maps:fy,lights_fragment_end:dy,logdepthbuf_fragment:py,logdepthbuf_pars_fragment:my,logdepthbuf_pars_vertex:gy,logdepthbuf_vertex:yy,map_fragment:xy,map_pars_fragment:vy,map_particle_fragment:_y,map_particle_pars_fragment:by,metalnessmap_fragment:My,metalnessmap_pars_fragment:Sy,morphinstance_vertex:wy,morphcolor_vertex:Ty,morphnormal_vertex:Ay,morphtarget_pars_vertex:Ey,morphtarget_vertex:Cy,normal_fragment_begin:Ry,normal_fragment_maps:Ly,normal_pars_fragment:Py,normal_pars_vertex:Iy,normal_vertex:ky,normalmap_pars_fragment:Dy,clearcoat_normal_fragment_begin:Ny,clearcoat_normal_fragment_maps:Fy,clearcoat_pars_fragment:Uy,iridescence_pars_fragment:By,opaque_fragment:Oy,packing:zy,premultiplied_alpha_fragment:Vy,project_vertex:Hy,dithering_fragment:Gy,dithering_pars_fragment:Wy,roughnessmap_fragment:Xy,roughnessmap_pars_fragment:qy,shadowmap_pars_fragment:Zy,shadowmap_pars_vertex:Qy,shadowmap_vertex:Yy,shadowmask_pars_fragment:Jy,skinbase_vertex:jy,skinning_pars_vertex:$y,skinning_vertex:Ky,skinnormal_vertex:ex,specularmap_fragment:tx,specularmap_pars_fragment:nx,tonemapping_fragment:ix,tonemapping_pars_fragment:rx,transmission_fragment:sx,transmission_pars_fragment:ox,uv_pars_fragment:ax,uv_pars_vertex:lx,uv_vertex:cx,worldpos_vertex:ux,background_vert:hx,background_frag:fx,backgroundCube_vert:dx,backgroundCube_frag:px,cube_vert:mx,cube_frag:gx,depth_vert:yx,depth_frag:xx,distanceRGBA_vert:vx,distanceRGBA_frag:_x,equirect_vert:bx,equirect_frag:Mx,linedashed_vert:Sx,linedashed_frag:wx,meshbasic_vert:Tx,meshbasic_frag:Ax,meshlambert_vert:Ex,meshlambert_frag:Cx,meshmatcap_vert:Rx,meshmatcap_frag:Lx,meshnormal_vert:Px,meshnormal_frag:Ix,meshphong_vert:kx,meshphong_frag:Dx,meshphysical_vert:Nx,meshphysical_frag:Fx,meshtoon_vert:Ux,meshtoon_frag:Bx,points_vert:Ox,points_frag:zx,shadow_vert:Vx,shadow_frag:Hx,sprite_vert:Gx,sprite_frag:Wx},_e={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Di={basic:{uniforms:sn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:sn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new te(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:sn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:sn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:sn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new te(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:sn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:sn([_e.points,_e.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:sn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:sn([_e.common,_e.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:sn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:sn([_e.sprite,_e.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:sn([_e.common,_e.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:sn([_e.lights,_e.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Di.physical={uniforms:sn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};yc={r:0,b:0,g:0},is=new xi,Xx=new Ot;io=4,Wp=[.125,.215,.35,.446,.526,.582],os=20,Dh=new Ys,Xp=new te,Nh=null,Fh=0,Uh=0,Bh=!1,ss=(1+Math.sqrt(5))/2,no=1/ss,qp=[new z(-ss,no,0),new z(ss,no,0),new z(-no,0,ss),new z(no,0,ss),new z(0,ss,-no),new z(0,ss,no),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],$x=new z,_c=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=$x}=s;Nh=this._renderer.getRenderTarget(),Fh=this._renderer.getActiveCubeFace(),Uh=this._renderer.getActiveMipmapLevel(),Bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Nh,Fh,Uh),this._renderer.xr.enabled=Bh,e.scissorTest=!1,xc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===es||e.mapping===ts?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Nh=this._renderer.getRenderTarget(),Fh=this._renderer.getActiveCubeFace(),Uh=this._renderer.getActiveMipmapLevel(),Bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:yi,minFilter:yi,generateMipmaps:!1,type:js,format:ri,colorSpace:jr,depthBuffer:!1},r=Zp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zp(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kx(s)),this._blurMaterial=ev(s,e,t)}return r}_compileMaterial(e){let t=new Ke(this._lodPlanes[0],e);this._renderer.compile(t,Dh)}_sceneToCubeUV(e,t,i,r,s){let c=new Pn(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,m=h.toneMapping;h.getClearColor(Xp),h.toneMapping=sr,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));let x=new Xn({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),p=new Ke(new qs,x),f=!1,w=e.background;w?w.isColor&&(x.color.copy(w),e.background=null,f=!0):(x.color.copy(Xp),f=!0);for(let v=0;v<6;v++){let g=v%3;g===0?(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[v],s.y,s.z)):g===1?(c.up.set(0,0,l[v]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[v],s.z)):(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[v]));let b=this._cubeSize;xc(r,g*b,v>2?b:0,b,b),h.setRenderTarget(r),f&&h.render(p,c),h.render(e,c)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=m,h.autoClear=d,e.background=w}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===es||e.mapping===ts;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qp());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ke(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;xc(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Dh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=qp[(r-s-1)%qp.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ke(this._lodPlanes[r],l),d=l.uniforms,m=this._sizeLods[i]-1,y=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*os-1),x=s/y,p=isFinite(s)?1+Math.floor(u*x):os;p>os&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${os}`);let f=[],w=0;for(let T=0;T<os;++T){let E=T/x,_=Math.exp(-E*E/2);f.push(_),T===0?w+=_:T<p&&(w+=2*_)}for(let T=0;T<f.length;T++)f[T]=f[T]/w;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=y,d.mipInt.value=v-i;let g=this._sizeLods[r],b=3*g*(r>v-io?r-v+io:0),M=4*(this._cubeSize-g);xc(t,b,M,3*g,2*g),c.setRenderTarget(t),c.render(h,Dh)}};pm=new Wn,Jp=new $o(1,1),mm=new Wo,gm=new hl,ym=new Yo,jp=[],$p=[],Kp=new Float32Array(16),em=new Float32Array(9),tm=new Float32Array(4);zh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ev(t.type)}},Vh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zv(t.type)}},Hh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Oh=/(\w+)(\])?(\[|\.)?/g;ro=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Qv(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};Yv=37297,Jv=0;rm=new $e;vc=new z;s_=/^[ \t]*#include +<([\w\d./]+)>/gm;o_=new Map;l_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;g_=0,Wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Xh(e),t.set(e,i)),i}},Xh=class{constructor(e){this.id=g_++,this.code=e,this.usedTimes=0}};S_=0;E_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C_=`uniform sampler2D shadow_pass;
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
}`;L_={[El]:Cl,[Rl]:Il,[Ll]:kl,[Jr]:Pl,[Cl]:El,[Il]:Rl,[kl]:Ll,[Pl]:Jr};D_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N_=`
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

}`,qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ko(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new mn({vertexShader:D_,fragmentShader:N_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new $r(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zh=class extends ir{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,m=null,y=null,x=typeof XRWebGLBinding<"u",p=new qh,f={},w=t.getContextAttributes(),v=null,g=null,b=[],M=[],T=new lt,E=null,_=new Pn;_.viewport=new Dt;let S=new Pn;S.viewport=new Dt;let A=[_,S],C=new Al,L=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let K=b[Q];return K===void 0&&(K=new Zs,b[Q]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Q){let K=b[Q];return K===void 0&&(K=new Zs,b[Q]=K),K.getGripSpace()},this.getHand=function(Q){let K=b[Q];return K===void 0&&(K=new Zs,b[Q]=K),K.getHandSpace()};function N(Q){let K=M.indexOf(Q.inputSource);if(K===-1)return;let me=b[K];me!==void 0&&(me.update(Q.inputSource,Q.frame,l||o),me.dispatchEvent({type:Q.type,data:Q.inputSource}))}function I(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",I),r.removeEventListener("inputsourceschange",B);for(let Q=0;Q<b.length;Q++){let K=M[Q];K!==null&&(M[Q]=null,b[Q].disconnect(K))}L=null,D=null,p.reset();for(let Q in f)delete f[Q];e.setRenderTarget(v),m=null,d=null,h=null,r=null,g=null,se.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",I),r.addEventListener("inputsourceschange",B),w.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,de=null,ge=null;w.depth&&(ge=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=w.stencil?Ks:Vs,de=w.stencil?$s:Lr);let Ue={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Ue),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),g=new ii(d.textureWidth,d.textureHeight,{format:ri,type:Ii,depthTexture:new $o(d.textureWidth,d.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let me={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,me),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),g=new ii(m.framebufferWidth,m.framebufferHeight,{format:ri,type:Ii,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),se.setContext(r),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function B(Q){for(let K=0;K<Q.removed.length;K++){let me=Q.removed[K],de=M.indexOf(me);de>=0&&(M[de]=null,b[de].disconnect(me))}for(let K=0;K<Q.added.length;K++){let me=Q.added[K],de=M.indexOf(me);if(de===-1){for(let Ue=0;Ue<b.length;Ue++)if(Ue>=M.length){M.push(me),de=Ue;break}else if(M[Ue]===null){M[Ue]=me,de=Ue;break}if(de===-1)break}let ge=b[de];ge&&ge.connect(me)}}let F=new z,G=new z;function O(Q,K,me){F.setFromMatrixPosition(K.matrixWorld),G.setFromMatrixPosition(me.matrixWorld);let de=F.distanceTo(G),ge=K.projectionMatrix.elements,Ue=me.projectionMatrix.elements,wt=ge[14]/(ge[10]-1),U=ge[14]/(ge[10]+1),st=(ge[9]+1)/ge[5],Be=(ge[9]-1)/ge[5],De=(ge[8]-1)/ge[0],Ae=(Ue[8]+1)/Ue[0],pt=wt*De,Ee=wt*Ae,Ye=de/(-De+Ae),xe=Ye*-De;if(K.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(xe),Q.translateZ(Ye),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),ge[10]===-1)Q.projectionMatrix.copy(K.projectionMatrix),Q.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let We=wt+Ye,k=U+Ye,R=pt-xe,Z=Ee+(de-xe),$=st*U/k*We,re=Be*U/k*We;Q.projectionMatrix.makePerspective(R,Z,$,re,We,k),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function H(Q,K){K===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(K.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let K=Q.near,me=Q.far;p.texture!==null&&(p.depthNear>0&&(K=p.depthNear),p.depthFar>0&&(me=p.depthFar)),C.near=S.near=_.near=K,C.far=S.far=_.far=me,(L!==C.near||D!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),L=C.near,D=C.far),C.layers.mask=Q.layers.mask|6,_.layers.mask=C.layers.mask&3,S.layers.mask=C.layers.mask&5;let de=Q.parent,ge=C.cameras;H(C,de);for(let Ue=0;Ue<ge.length;Ue++)H(ge[Ue],de);ge.length===2?O(C,_,S):C.projectionMatrix.copy(_.projectionMatrix),ee(Q,C,de)};function ee(Q,K,me){me===null?Q.matrix.copy(K.matrixWorld):(Q.matrix.copy(me.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(K.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(K.projectionMatrix),Q.projectionMatrixInverse.copy(K.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Hs*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(Q){c=Q,d!==null&&(d.fixedFoveation=Q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(C)},this.getCameraTexture=function(Q){return f[Q]};let fe=null;function oe(Q,K){if(u=K.getViewerPose(l||o),y=K,u!==null){let me=u.views;m!==null&&(e.setRenderTargetFramebuffer(g,m.framebuffer),e.setRenderTarget(g));let de=!1;me.length!==C.cameras.length&&(C.cameras.length=0,de=!0);for(let U=0;U<me.length;U++){let st=me[U],Be=null;if(m!==null)Be=m.getViewport(st);else{let Ae=h.getViewSubImage(d,st);Be=Ae.viewport,U===0&&(e.setRenderTargetTextures(g,Ae.colorTexture,Ae.depthStencilTexture),e.setRenderTarget(g))}let De=A[U];De===void 0&&(De=new Pn,De.layers.enable(U),De.viewport=new Dt,A[U]=De),De.matrix.fromArray(st.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(st.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Be.x,Be.y,Be.width,Be.height),U===0&&(C.matrix.copy(De.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),de===!0&&C.cameras.push(De)}let ge=r.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let U=h.getDepthInformation(me[0]);U&&U.isValid&&U.texture&&p.init(U,r.renderState)}if(ge&&ge.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let U=0;U<me.length;U++){let st=me[U].camera;if(st){let Be=f[st];Be||(Be=new Ko,f[st]=Be);let De=h.getCameraImage(st);Be.sourceTexture=De}}}}for(let me=0;me<b.length;me++){let de=M[me],ge=b[me];de!==null&&ge!==void 0&&ge.update(de,K,l||o)}fe&&fe(Q,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),y=null}let se=new dm;se.setAnimationLoop(oe),this.setAnimationLoop=function(Q){fe=Q},this.dispose=function(){}}},rs=new xi,F_=new Ot;bc=class{constructor(e={}){let{canvas:t=Op(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let y=new Uint32Array(4),x=new Int32Array(4),p=null,f=null,w=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=sr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let g=this,b=!1;this._outputColorSpace=Gn;let M=0,T=0,E=null,_=-1,S=null,A=new Dt,C=new Dt,L=null,D=new te(0),N=0,I=t.width,B=t.height,F=1,G=null,O=null,H=new Dt(0,0,I,B),ee=new Dt(0,0,I,B),fe=!1,oe=new jo,se=!1,Q=!1,K=new Ot,me=new z,de=new Dt,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ue=!1;function wt(){return E===null?F:1}let U=i;function st(P,W){return t.getContext(P,W)}try{let P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",le,!1),U===null){let W="webgl2";if(U=st(W,P),U===null)throw st(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Be,De,Ae,pt,Ee,Ye,xe,We,k,R,Z,$,re,j,Se,ce,Re,Ie,ue,ve,Xe,Le,be,et;function V(){Be=new nv(U),Be.init(),Le=new k_(U,Be),De=new Yx(U,Be,e,Le),Ae=new P_(U,Be),De.reversedDepthBuffer&&d&&Ae.buffers.depth.setReversed(!0),pt=new sv(U),Ee=new x_,Ye=new I_(U,Be,Ae,Ee,De,Le,pt),xe=new jx(g),We=new tv(g),k=new h2(U),be=new Zx(U,k),R=new iv(U,k,pt,be),Z=new av(U,R,k,pt),ue=new ov(U,De,Ye),ce=new Jx(Ee),$=new y_(g,xe,We,Be,De,be,ce),re=new U_(g,Ee),j=new __,Se=new A_(Be),Ie=new qx(g,xe,We,Ae,Z,m,c),Re=new R_(g,Z,De),et=new B_(U,pt,De,Ae),ve=new Qx(U,Be,pt),Xe=new rv(U,Be,pt),pt.programs=$.programs,g.capabilities=De,g.extensions=Be,g.properties=Ee,g.renderLists=j,g.shadowMap=Re,g.state=Ae,g.info=pt}V();let pe=new Zh(g,U);this.xr=pe,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let P=Be.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Be.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(P){P!==void 0&&(F=P,this.setSize(I,B,!1))},this.getSize=function(P){return P.set(I,B)},this.setSize=function(P,W,Y=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=P,B=W,t.width=Math.floor(P*F),t.height=Math.floor(W*F),Y===!0&&(t.style.width=P+"px",t.style.height=W+"px"),this.setViewport(0,0,P,W)},this.getDrawingBufferSize=function(P){return P.set(I*F,B*F).floor()},this.setDrawingBufferSize=function(P,W,Y){I=P,B=W,F=Y,t.width=Math.floor(P*Y),t.height=Math.floor(W*Y),this.setViewport(0,0,P,W)},this.getCurrentViewport=function(P){return P.copy(A)},this.getViewport=function(P){return P.copy(H)},this.setViewport=function(P,W,Y,J){P.isVector4?H.set(P.x,P.y,P.z,P.w):H.set(P,W,Y,J),Ae.viewport(A.copy(H).multiplyScalar(F).round())},this.getScissor=function(P){return P.copy(ee)},this.setScissor=function(P,W,Y,J){P.isVector4?ee.set(P.x,P.y,P.z,P.w):ee.set(P,W,Y,J),Ae.scissor(C.copy(ee).multiplyScalar(F).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(P){Ae.setScissorTest(fe=P)},this.setOpaqueSort=function(P){G=P},this.setTransparentSort=function(P){O=P},this.getClearColor=function(P){return P.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(P=!0,W=!0,Y=!0){let J=0;if(P){let X=!1;if(E!==null){let he=E.texture.format;X=he===Hl||he===Vl||he===zl}if(X){let he=E.texture.type,Me=he===Ii||he===Lr||he===Js||he===$s||he===Bl||he===Ol,Pe=Ie.getClearColor(),Te=Ie.getClearAlpha(),Ze=Pe.r,Qe=Pe.g,ze=Pe.b;Me?(y[0]=Ze,y[1]=Qe,y[2]=ze,y[3]=Te,U.clearBufferuiv(U.COLOR,0,y)):(x[0]=Ze,x[1]=Qe,x[2]=ze,x[3]=Te,U.clearBufferiv(U.COLOR,0,x))}else J|=U.COLOR_BUFFER_BIT}W&&(J|=U.DEPTH_BUFFER_BIT),Y&&(J|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",le,!1),Ie.dispose(),j.dispose(),Se.dispose(),Ee.dispose(),xe.dispose(),We.dispose(),Z.dispose(),be.dispose(),et.dispose(),$.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Ei),pe.removeEventListener("sessionend",Wf),zr.stop()};function ye(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let P=pt.autoReset,W=Re.enabled,Y=Re.autoUpdate,J=Re.needsUpdate,X=Re.type;V(),pt.autoReset=P,Re.enabled=W,Re.autoUpdate=Y,Re.needsUpdate=J,Re.type=X}function le(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ne(P){let W=P.target;W.removeEventListener("dispose",ne),ke(W)}function ke(P){je(P),Ee.remove(P)}function je(P){let W=Ee.get(P).programs;W!==void 0&&(W.forEach(function(Y){$.releaseProgram(Y)}),P.isShaderMaterial&&$.releaseShaderCache(P))}this.renderBufferDirect=function(P,W,Y,J,X,he){W===null&&(W=ge);let Me=X.isMesh&&X.matrixWorld.determinant()<0,Pe=G1(P,W,Y,J,X);Ae.setMaterial(J,Me);let Te=Y.index,Ze=1;if(J.wireframe===!0){if(Te=R.getWireframeAttribute(Y),Te===void 0)return;Ze=2}let Qe=Y.drawRange,ze=Y.attributes.position,ot=Qe.start*Ze,Mt=(Qe.start+Qe.count)*Ze;he!==null&&(ot=Math.max(ot,he.start*Ze),Mt=Math.min(Mt,(he.start+he.count)*Ze)),Te!==null?(ot=Math.max(ot,0),Mt=Math.min(Mt,Te.count)):ze!=null&&(ot=Math.max(ot,0),Mt=Math.min(Mt,ze.count));let zt=Mt-ot;if(zt<0||zt===1/0)return;be.setup(X,J,Pe,Y,Te);let Ct,St=ve;if(Te!==null&&(Ct=k.get(Te),St=Xe,St.setIndex(Ct)),X.isMesh)J.wireframe===!0?(Ae.setLineWidth(J.wireframeLinewidth*wt()),St.setMode(U.LINES)):St.setMode(U.TRIANGLES);else if(X.isLine){let Ge=J.linewidth;Ge===void 0&&(Ge=1),Ae.setLineWidth(Ge*wt()),X.isLineSegments?St.setMode(U.LINES):X.isLineLoop?St.setMode(U.LINE_LOOP):St.setMode(U.LINE_STRIP)}else X.isPoints?St.setMode(U.POINTS):X.isSprite&&St.setMode(U.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Gs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))St.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ge=X._multiDrawStarts,Ut=X._multiDrawCounts,ht=X._multiDrawCount,Un=Te?k.get(Te).bytesPerElement:1,Ss=Ee.get(J).currentProgram.getUniforms();for(let Bn=0;Bn<ht;Bn++)Ss.setValue(U,"_gl_DrawID",Bn),St.render(Ge[Bn]/Un,Ut[Bn])}else if(X.isInstancedMesh)St.renderInstances(ot,zt,X.count);else if(Y.isInstancedBufferGeometry){let Ge=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ut=Math.min(Y.instanceCount,Ge);St.renderInstances(ot,zt,Ut)}else St.render(ot,zt)};function Tt(P,W,Y){P.transparent===!0&&P.side===ft&&P.forceSinglePass===!1?(P.side=gn,P.needsUpdate=!0,La(P,W,Y),P.side=nr,P.needsUpdate=!0,La(P,W,Y),P.side=ft):La(P,W,Y)}this.compile=function(P,W,Y=null){Y===null&&(Y=P),f=Se.get(Y),f.init(W),v.push(f),Y.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(f.pushLight(X),X.castShadow&&f.pushShadow(X))}),P!==Y&&P.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(f.pushLight(X),X.castShadow&&f.pushShadow(X))}),f.setupLights();let J=new Set;return P.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let he=X.material;if(he)if(Array.isArray(he))for(let Me=0;Me<he.length;Me++){let Pe=he[Me];Tt(Pe,Y,X),J.add(Pe)}else Tt(he,Y,X),J.add(he)}),f=v.pop(),J},this.compileAsync=function(P,W,Y=null){let J=this.compile(P,W,Y);return new Promise(X=>{function he(){if(J.forEach(function(Me){Ee.get(Me).currentProgram.isReady()&&J.delete(Me)}),J.size===0){X(P);return}setTimeout(he,10)}Be.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let mt=null;function Xi(P){mt&&mt(P)}function Ei(){zr.stop()}function Wf(){zr.start()}let zr=new dm;zr.setAnimationLoop(Xi),typeof self<"u"&&zr.setContext(self),this.setAnimationLoop=function(P){mt=P,pe.setAnimationLoop(P),P===null?zr.stop():zr.start()},pe.addEventListener("sessionstart",Ei),pe.addEventListener("sessionend",Wf),this.render=function(P,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(W),W=pe.getCamera()),P.isScene===!0&&P.onBeforeRender(g,P,W,E),f=Se.get(P,v.length),f.init(W),v.push(f),K.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),oe.setFromProjectionMatrix(K,gi,W.reversedDepth),Q=this.localClippingEnabled,se=ce.init(this.clippingPlanes,Q),p=j.get(P,w.length),p.init(),w.push(p),pe.enabled===!0&&pe.isPresenting===!0){let he=g.xr.getDepthSensingMesh();he!==null&&ou(he,W,-1/0,g.sortObjects)}ou(P,W,0,g.sortObjects),p.finish(),g.sortObjects===!0&&p.sort(G,O),Ue=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,Ue&&Ie.addToRenderList(p,P),this.info.render.frame++,se===!0&&ce.beginShadows();let Y=f.state.shadowsArray;Re.render(Y,P,W),se===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=p.opaque,X=p.transmissive;if(f.setupLights(),W.isArrayCamera){let he=W.cameras;if(X.length>0)for(let Me=0,Pe=he.length;Me<Pe;Me++){let Te=he[Me];qf(J,X,P,Te)}Ue&&Ie.render(P);for(let Me=0,Pe=he.length;Me<Pe;Me++){let Te=he[Me];Xf(p,P,Te,Te.viewport)}}else X.length>0&&qf(J,X,P,W),Ue&&Ie.render(P),Xf(p,P,W);E!==null&&T===0&&(Ye.updateMultisampleRenderTarget(E),Ye.updateRenderTargetMipmap(E)),P.isScene===!0&&P.onAfterRender(g,P,W),be.resetDefaultState(),_=-1,S=null,v.pop(),v.length>0?(f=v[v.length-1],se===!0&&ce.setGlobalState(g.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?p=w[w.length-1]:p=null};function ou(P,W,Y,J){if(P.visible===!1)return;if(P.layers.test(W.layers)){if(P.isGroup)Y=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(W);else if(P.isLight)f.pushLight(P),P.castShadow&&f.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||oe.intersectsSprite(P)){J&&de.setFromMatrixPosition(P.matrixWorld).applyMatrix4(K);let Me=Z.update(P),Pe=P.material;Pe.visible&&p.push(P,Me,Pe,Y,de.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||oe.intersectsObject(P))){let Me=Z.update(P),Pe=P.material;if(J&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),de.copy(P.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),de.copy(Me.boundingSphere.center)),de.applyMatrix4(P.matrixWorld).applyMatrix4(K)),Array.isArray(Pe)){let Te=Me.groups;for(let Ze=0,Qe=Te.length;Ze<Qe;Ze++){let ze=Te[Ze],ot=Pe[ze.materialIndex];ot&&ot.visible&&p.push(P,Me,ot,Y,de.z,ze)}}else Pe.visible&&p.push(P,Me,Pe,Y,de.z,null)}}let he=P.children;for(let Me=0,Pe=he.length;Me<Pe;Me++)ou(he[Me],W,Y,J)}function Xf(P,W,Y,J){let X=P.opaque,he=P.transmissive,Me=P.transparent;f.setupLightsView(Y),se===!0&&ce.setGlobalState(g.clippingPlanes,Y),J&&Ae.viewport(A.copy(J)),X.length>0&&Ra(X,W,Y),he.length>0&&Ra(he,W,Y),Me.length>0&&Ra(Me,W,Y),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function qf(P,W,Y,J){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[J.id]===void 0&&(f.state.transmissionRenderTarget[J.id]=new ii(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?js:Ii,minFilter:Pi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let he=f.state.transmissionRenderTarget[J.id],Me=J.viewport||A;he.setSize(Me.z*g.transmissionResolutionScale,Me.w*g.transmissionResolutionScale);let Pe=g.getRenderTarget(),Te=g.getActiveCubeFace(),Ze=g.getActiveMipmapLevel();g.setRenderTarget(he),g.getClearColor(D),N=g.getClearAlpha(),N<1&&g.setClearColor(16777215,.5),g.clear(),Ue&&Ie.render(Y);let Qe=g.toneMapping;g.toneMapping=sr;let ze=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),f.setupLightsView(J),se===!0&&ce.setGlobalState(g.clippingPlanes,J),Ra(P,Y,J),Ye.updateMultisampleRenderTarget(he),Ye.updateRenderTargetMipmap(he),Be.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let Mt=0,zt=W.length;Mt<zt;Mt++){let Ct=W[Mt],St=Ct.object,Ge=Ct.geometry,Ut=Ct.material,ht=Ct.group;if(Ut.side===ft&&St.layers.test(J.layers)){let Un=Ut.side;Ut.side=gn,Ut.needsUpdate=!0,Zf(St,Y,J,Ge,Ut,ht),Ut.side=Un,Ut.needsUpdate=!0,ot=!0}}ot===!0&&(Ye.updateMultisampleRenderTarget(he),Ye.updateRenderTargetMipmap(he))}g.setRenderTarget(Pe,Te,Ze),g.setClearColor(D,N),ze!==void 0&&(J.viewport=ze),g.toneMapping=Qe}function Ra(P,W,Y){let J=W.isScene===!0?W.overrideMaterial:null;for(let X=0,he=P.length;X<he;X++){let Me=P[X],Pe=Me.object,Te=Me.geometry,Ze=Me.group,Qe=Me.material;Qe.allowOverride===!0&&J!==null&&(Qe=J),Pe.layers.test(Y.layers)&&Zf(Pe,W,Y,Te,Qe,Ze)}}function Zf(P,W,Y,J,X,he){P.onBeforeRender(g,W,Y,J,X,he),P.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),X.onBeforeRender(g,W,Y,J,P,he),X.transparent===!0&&X.side===ft&&X.forceSinglePass===!1?(X.side=gn,X.needsUpdate=!0,g.renderBufferDirect(Y,W,J,X,P,he),X.side=nr,X.needsUpdate=!0,g.renderBufferDirect(Y,W,J,X,P,he),X.side=ft):g.renderBufferDirect(Y,W,J,X,P,he),P.onAfterRender(g,W,Y,J,X,he)}function La(P,W,Y){W.isScene!==!0&&(W=ge);let J=Ee.get(P),X=f.state.lights,he=f.state.shadowsArray,Me=X.state.version,Pe=$.getParameters(P,X.state,he,W,Y),Te=$.getProgramCacheKey(Pe),Ze=J.programs;J.environment=P.isMeshStandardMaterial?W.environment:null,J.fog=W.fog,J.envMap=(P.isMeshStandardMaterial?We:xe).get(P.envMap||J.environment),J.envMapRotation=J.environment!==null&&P.envMap===null?W.environmentRotation:P.envMapRotation,Ze===void 0&&(P.addEventListener("dispose",ne),Ze=new Map,J.programs=Ze);let Qe=Ze.get(Te);if(Qe!==void 0){if(J.currentProgram===Qe&&J.lightsStateVersion===Me)return Yf(P,Pe),Qe}else Pe.uniforms=$.getUniforms(P),P.onBeforeCompile(Pe,g),Qe=$.acquireProgram(Pe,Te),Ze.set(Te,Qe),J.uniforms=Pe.uniforms;let ze=J.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(ze.clippingPlanes=ce.uniform),Yf(P,Pe),J.needsLights=X1(P),J.lightsStateVersion=Me,J.needsLights&&(ze.ambientLightColor.value=X.state.ambient,ze.lightProbe.value=X.state.probe,ze.directionalLights.value=X.state.directional,ze.directionalLightShadows.value=X.state.directionalShadow,ze.spotLights.value=X.state.spot,ze.spotLightShadows.value=X.state.spotShadow,ze.rectAreaLights.value=X.state.rectArea,ze.ltc_1.value=X.state.rectAreaLTC1,ze.ltc_2.value=X.state.rectAreaLTC2,ze.pointLights.value=X.state.point,ze.pointLightShadows.value=X.state.pointShadow,ze.hemisphereLights.value=X.state.hemi,ze.directionalShadowMap.value=X.state.directionalShadowMap,ze.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ze.spotShadowMap.value=X.state.spotShadowMap,ze.spotLightMatrix.value=X.state.spotLightMatrix,ze.spotLightMap.value=X.state.spotLightMap,ze.pointShadowMap.value=X.state.pointShadowMap,ze.pointShadowMatrix.value=X.state.pointShadowMatrix),J.currentProgram=Qe,J.uniformsList=null,Qe}function Qf(P){if(P.uniformsList===null){let W=P.currentProgram.getUniforms();P.uniformsList=ro.seqWithValue(W.seq,P.uniforms)}return P.uniformsList}function Yf(P,W){let Y=Ee.get(P);Y.outputColorSpace=W.outputColorSpace,Y.batching=W.batching,Y.batchingColor=W.batchingColor,Y.instancing=W.instancing,Y.instancingColor=W.instancingColor,Y.instancingMorph=W.instancingMorph,Y.skinning=W.skinning,Y.morphTargets=W.morphTargets,Y.morphNormals=W.morphNormals,Y.morphColors=W.morphColors,Y.morphTargetsCount=W.morphTargetsCount,Y.numClippingPlanes=W.numClippingPlanes,Y.numIntersection=W.numClipIntersection,Y.vertexAlphas=W.vertexAlphas,Y.vertexTangents=W.vertexTangents,Y.toneMapping=W.toneMapping}function G1(P,W,Y,J,X){W.isScene!==!0&&(W=ge),Ye.resetTextureUnits();let he=W.fog,Me=J.isMeshStandardMaterial?W.environment:null,Pe=E===null?g.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:jr,Te=(J.isMeshStandardMaterial?We:xe).get(J.envMap||Me),Ze=J.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Qe=!!Y.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),ze=!!Y.morphAttributes.position,ot=!!Y.morphAttributes.normal,Mt=!!Y.morphAttributes.color,zt=sr;J.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(zt=g.toneMapping);let Ct=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,St=Ct!==void 0?Ct.length:0,Ge=Ee.get(J),Ut=f.state.lights;if(se===!0&&(Q===!0||P!==S)){let hn=P===S&&J.id===_;ce.setState(J,P,hn)}let ht=!1;J.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Ut.state.version||Ge.outputColorSpace!==Pe||X.isBatchedMesh&&Ge.batching===!1||!X.isBatchedMesh&&Ge.batching===!0||X.isBatchedMesh&&Ge.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Ge.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Ge.instancing===!1||!X.isInstancedMesh&&Ge.instancing===!0||X.isSkinnedMesh&&Ge.skinning===!1||!X.isSkinnedMesh&&Ge.skinning===!0||X.isInstancedMesh&&Ge.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ge.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ge.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ge.instancingMorph===!1&&X.morphTexture!==null||Ge.envMap!==Te||J.fog===!0&&Ge.fog!==he||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==ce.numPlanes||Ge.numIntersection!==ce.numIntersection)||Ge.vertexAlphas!==Ze||Ge.vertexTangents!==Qe||Ge.morphTargets!==ze||Ge.morphNormals!==ot||Ge.morphColors!==Mt||Ge.toneMapping!==zt||Ge.morphTargetsCount!==St)&&(ht=!0):(ht=!0,Ge.__version=J.version);let Un=Ge.currentProgram;ht===!0&&(Un=La(J,W,X));let Ss=!1,Bn=!1,Ro=!1,Bt=Un.getUniforms(),Kn=Ge.uniforms;if(Ae.useProgram(Un.program)&&(Ss=!0,Bn=!0,Ro=!0),J.id!==_&&(_=J.id,Bn=!0),Ss||S!==P){Ae.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Bt.setValue(U,"projectionMatrix",P.projectionMatrix),Bt.setValue(U,"viewMatrix",P.matrixWorldInverse);let Ln=Bt.map.cameraPosition;Ln!==void 0&&Ln.setValue(U,me.setFromMatrixPosition(P.matrixWorld)),De.logarithmicDepthBuffer&&Bt.setValue(U,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Bt.setValue(U,"isOrthographic",P.isOrthographicCamera===!0),S!==P&&(S=P,Bn=!0,Ro=!0)}if(X.isSkinnedMesh){Bt.setOptional(U,X,"bindMatrix"),Bt.setOptional(U,X,"bindMatrixInverse");let hn=X.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),Bt.setValue(U,"boneTexture",hn.boneTexture,Ye))}X.isBatchedMesh&&(Bt.setOptional(U,X,"batchingTexture"),Bt.setValue(U,"batchingTexture",X._matricesTexture,Ye),Bt.setOptional(U,X,"batchingIdTexture"),Bt.setValue(U,"batchingIdTexture",X._indirectTexture,Ye),Bt.setOptional(U,X,"batchingColorTexture"),X._colorsTexture!==null&&Bt.setValue(U,"batchingColorTexture",X._colorsTexture,Ye));let ei=Y.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&ue.update(X,Y,Un),(Bn||Ge.receiveShadow!==X.receiveShadow)&&(Ge.receiveShadow=X.receiveShadow,Bt.setValue(U,"receiveShadow",X.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Kn.envMap.value=Te,Kn.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&W.environment!==null&&(Kn.envMapIntensity.value=W.environmentIntensity),Bn&&(Bt.setValue(U,"toneMappingExposure",g.toneMappingExposure),Ge.needsLights&&W1(Kn,Ro),he&&J.fog===!0&&re.refreshFogUniforms(Kn,he),re.refreshMaterialUniforms(Kn,J,F,B,f.state.transmissionRenderTarget[P.id]),ro.upload(U,Qf(Ge),Kn,Ye)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(ro.upload(U,Qf(Ge),Kn,Ye),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Bt.setValue(U,"center",X.center),Bt.setValue(U,"modelViewMatrix",X.modelViewMatrix),Bt.setValue(U,"normalMatrix",X.normalMatrix),Bt.setValue(U,"modelMatrix",X.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let hn=J.uniformsGroups;for(let Ln=0,au=hn.length;Ln<au;Ln++){let Vr=hn[Ln];et.update(Vr,Un),et.bind(Vr,Un)}}return Un}function W1(P,W){P.ambientLightColor.needsUpdate=W,P.lightProbe.needsUpdate=W,P.directionalLights.needsUpdate=W,P.directionalLightShadows.needsUpdate=W,P.pointLights.needsUpdate=W,P.pointLightShadows.needsUpdate=W,P.spotLights.needsUpdate=W,P.spotLightShadows.needsUpdate=W,P.rectAreaLights.needsUpdate=W,P.hemisphereLights.needsUpdate=W}function X1(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(P,W,Y){let J=Ee.get(P);J.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Ee.get(P.texture).__webglTexture=W,Ee.get(P.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Y,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,W){let Y=Ee.get(P);Y.__webglFramebuffer=W,Y.__useDefaultFramebuffer=W===void 0};let q1=U.createFramebuffer();this.setRenderTarget=function(P,W=0,Y=0){E=P,M=W,T=Y;let J=!0,X=null,he=!1,Me=!1;if(P){let Te=Ee.get(P);if(Te.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(U.FRAMEBUFFER,null),J=!1;else if(Te.__webglFramebuffer===void 0)Ye.setupRenderTarget(P);else if(Te.__hasExternalTextures)Ye.rebindTextures(P,Ee.get(P.texture).__webglTexture,Ee.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let ze=P.depthTexture;if(Te.__boundDepthTexture!==ze){if(ze!==null&&Ee.has(ze)&&(P.width!==ze.image.width||P.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(P)}}let Ze=P.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Me=!0);let Qe=Ee.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Qe[W])?X=Qe[W][Y]:X=Qe[W],he=!0):P.samples>0&&Ye.useMultisampledRTT(P)===!1?X=Ee.get(P).__webglMultisampledFramebuffer:Array.isArray(Qe)?X=Qe[Y]:X=Qe,A.copy(P.viewport),C.copy(P.scissor),L=P.scissorTest}else A.copy(H).multiplyScalar(F).floor(),C.copy(ee).multiplyScalar(F).floor(),L=fe;if(Y!==0&&(X=q1),Ae.bindFramebuffer(U.FRAMEBUFFER,X)&&J&&Ae.drawBuffers(P,X),Ae.viewport(A),Ae.scissor(C),Ae.setScissorTest(L),he){let Te=Ee.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+W,Te.__webglTexture,Y)}else if(Me){let Te=W;for(let Ze=0;Ze<P.textures.length;Ze++){let Qe=Ee.get(P.textures[Ze]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ze,Qe.__webglTexture,Y,Te)}}else if(P!==null&&Y!==0){let Te=Ee.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Te.__webglTexture,Y)}_=-1},this.readRenderTargetPixels=function(P,W,Y,J,X,he,Me,Pe=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Ee.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Me!==void 0&&(Te=Te[Me]),Te){Ae.bindFramebuffer(U.FRAMEBUFFER,Te);try{let Ze=P.textures[Pe],Qe=Ze.format,ze=Ze.type;if(!De.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=P.width-J&&Y>=0&&Y<=P.height-X&&(P.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Pe),U.readPixels(W,Y,J,X,Le.convert(Qe),Le.convert(ze),he))}finally{let Ze=E!==null?Ee.get(E).__webglFramebuffer:null;Ae.bindFramebuffer(U.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(P,W,Y,J,X,he,Me,Pe=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Ee.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Me!==void 0&&(Te=Te[Me]),Te)if(W>=0&&W<=P.width-J&&Y>=0&&Y<=P.height-X){Ae.bindFramebuffer(U.FRAMEBUFFER,Te);let Ze=P.textures[Pe],Qe=Ze.format,ze=Ze.type;if(!De.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ot),U.bufferData(U.PIXEL_PACK_BUFFER,he.byteLength,U.STREAM_READ),P.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Pe),U.readPixels(W,Y,J,X,Le.convert(Qe),Le.convert(ze),0);let Mt=E!==null?Ee.get(E).__webglFramebuffer:null;Ae.bindFramebuffer(U.FRAMEBUFFER,Mt);let zt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await zp(U,zt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ot),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,he),U.deleteBuffer(ot),U.deleteSync(zt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,W=null,Y=0){let J=Math.pow(2,-Y),X=Math.floor(P.image.width*J),he=Math.floor(P.image.height*J),Me=W!==null?W.x:0,Pe=W!==null?W.y:0;Ye.setTexture2D(P,0),U.copyTexSubImage2D(U.TEXTURE_2D,Y,0,0,Me,Pe,X,he),Ae.unbindTexture()};let Z1=U.createFramebuffer(),Q1=U.createFramebuffer();this.copyTextureToTexture=function(P,W,Y=null,J=null,X=0,he=null){he===null&&(X!==0?(Gs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=X,X=0):he=0);let Me,Pe,Te,Ze,Qe,ze,ot,Mt,zt,Ct=P.isCompressedTexture?P.mipmaps[he]:P.image;if(Y!==null)Me=Y.max.x-Y.min.x,Pe=Y.max.y-Y.min.y,Te=Y.isBox3?Y.max.z-Y.min.z:1,Ze=Y.min.x,Qe=Y.min.y,ze=Y.isBox3?Y.min.z:0;else{let ei=Math.pow(2,-X);Me=Math.floor(Ct.width*ei),Pe=Math.floor(Ct.height*ei),P.isDataArrayTexture?Te=Ct.depth:P.isData3DTexture?Te=Math.floor(Ct.depth*ei):Te=1,Ze=0,Qe=0,ze=0}J!==null?(ot=J.x,Mt=J.y,zt=J.z):(ot=0,Mt=0,zt=0);let St=Le.convert(W.format),Ge=Le.convert(W.type),Ut;W.isData3DTexture?(Ye.setTexture3D(W,0),Ut=U.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Ye.setTexture2DArray(W,0),Ut=U.TEXTURE_2D_ARRAY):(Ye.setTexture2D(W,0),Ut=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,W.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,W.unpackAlignment);let ht=U.getParameter(U.UNPACK_ROW_LENGTH),Un=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ss=U.getParameter(U.UNPACK_SKIP_PIXELS),Bn=U.getParameter(U.UNPACK_SKIP_ROWS),Ro=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ct.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ct.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ze),U.pixelStorei(U.UNPACK_SKIP_ROWS,Qe),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ze);let Bt=P.isDataArrayTexture||P.isData3DTexture,Kn=W.isDataArrayTexture||W.isData3DTexture;if(P.isDepthTexture){let ei=Ee.get(P),hn=Ee.get(W),Ln=Ee.get(ei.__renderTarget),au=Ee.get(hn.__renderTarget);Ae.bindFramebuffer(U.READ_FRAMEBUFFER,Ln.__webglFramebuffer),Ae.bindFramebuffer(U.DRAW_FRAMEBUFFER,au.__webglFramebuffer);for(let Vr=0;Vr<Te;Vr++)Bt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ee.get(P).__webglTexture,X,ze+Vr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ee.get(W).__webglTexture,he,zt+Vr)),U.blitFramebuffer(Ze,Qe,Me,Pe,ot,Mt,Me,Pe,U.DEPTH_BUFFER_BIT,U.NEAREST);Ae.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(X!==0||P.isRenderTargetTexture||Ee.has(P)){let ei=Ee.get(P),hn=Ee.get(W);Ae.bindFramebuffer(U.READ_FRAMEBUFFER,Z1),Ae.bindFramebuffer(U.DRAW_FRAMEBUFFER,Q1);for(let Ln=0;Ln<Te;Ln++)Bt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ei.__webglTexture,X,ze+Ln):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ei.__webglTexture,X),Kn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,hn.__webglTexture,he,zt+Ln):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,hn.__webglTexture,he),X!==0?U.blitFramebuffer(Ze,Qe,Me,Pe,ot,Mt,Me,Pe,U.COLOR_BUFFER_BIT,U.NEAREST):Kn?U.copyTexSubImage3D(Ut,he,ot,Mt,zt+Ln,Ze,Qe,Me,Pe):U.copyTexSubImage2D(Ut,he,ot,Mt,Ze,Qe,Me,Pe);Ae.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Kn?P.isDataTexture||P.isData3DTexture?U.texSubImage3D(Ut,he,ot,Mt,zt,Me,Pe,Te,St,Ge,Ct.data):W.isCompressedArrayTexture?U.compressedTexSubImage3D(Ut,he,ot,Mt,zt,Me,Pe,Te,St,Ct.data):U.texSubImage3D(Ut,he,ot,Mt,zt,Me,Pe,Te,St,Ge,Ct):P.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,he,ot,Mt,Me,Pe,St,Ge,Ct.data):P.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,he,ot,Mt,Ct.width,Ct.height,St,Ct.data):U.texSubImage2D(U.TEXTURE_2D,he,ot,Mt,Me,Pe,St,Ge,Ct);U.pixelStorei(U.UNPACK_ROW_LENGTH,ht),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Un),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ss),U.pixelStorei(U.UNPACK_SKIP_ROWS,Bn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ro),he===0&&W.generateMipmaps&&U.generateMipmap(Ut),Ae.unbindTexture()},this.initRenderTarget=function(P){Ee.get(P).__webglFramebuffer===void 0&&Ye.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Ye.setTextureCube(P,0):P.isData3DTexture?Ye.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Ye.setTexture2DArray(P,0):Ye.setTexture2D(P,0),Ae.unbindTexture()},this.resetState=function(){M=0,T=0,E=null,Ae.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}});function ua(n,e){let t=ls(n.length-2,Math.floor(e)),i=e-t,r=n[_n(0,t-1)],s=n[t],o=n[t+1],a=n[ls(n.length-1,t+2)];return s.map((c,l)=>{let u=(o[l]-r[l])*.42,h=(a[l]-c)*.42,d=o[l]-c;return c+i*(u+i*(3*d-2*u-h+i*(u+h-2*d)))})}function $h(){let n=[],e=[],t=[],i=(o,a,c,l)=>{n.push(o,a,c),e.push(l.r,l.g,l.b)};function r(o,a,c,l=!1){let u=n.length/3;a.forEach((d,m)=>{let y=u+m*o;for(let x=0;x<o;x++){if(c(d,x*ao/o,i),!m)continue;let p=y+x,f=y+(x+1)%o;l?t.push(p-o,p,f,f,f-o,p-o):t.push(p-o,f-o,f,f,p,p-o)}});let h=n.length/3-o;for(let d=1;d<o-1;d++)l?t.push(u,u+d,u+d+1,h,h+d+1,h+d):t.push(u,u+d+1,u+d,h,h+d,h+d+1)}function s(o,a,c,l){let u=new gt;u.setAttribute("position",new Je(n,3)),u.setAttribute("color",new Je(e,3)),u.setIndex(t),u.translate(-c[0],-c[1],-c[2]),u.computeVertexNormals();let h=new Ke(u,l);return h.name=o,h.position.set(...c),a.add(h),h}return{sweep:r,mesh:s}}function wc(n,e){return Array.from({length:(n.length-1)*e+1},(t,i)=>i/e)}function G_(n,e,t){let i=[[-1.72,1.74,-1.72,1.7,.024,1.2],[-1.53,2.16,-1.55,1.27,.49,1.2],[-1.17,2.45,-1.25,1.1,.73,1.23],[-.74,2.61,-.81,1.03,.88,1.26],[-.27,2.58,-.36,1.07,.85,1.23],[.16,2.5,.29,1.02,.8,1.22],[.54,2.48,.87,.95,.84,1.21],[.87,2.5,1.48,1.01,.93,1.16],[1.05,2.62,2.05,1.26,.91,1.04],[1.09,2.79,2.45,1.71,.8,.95],[1.08,3.01,2.48,2.3,.68,.89],[1.04,3.32,2.2,2.84,.565,.84],[1.09,3.63,2.13,3.29,.505,.84],[1.24,3.86,2.19,3.67,.47,.84],[1.43,4.02,2.1,3.93,.35,.81],[1.79,4.12,1.84,4.12,.025,.79]],r=e?24:40,s=e?5:8,o=wc(i,e?2:3),a=[5.2,6.62,7.96,9.13,10.18,11.11,12.01,12.84];for(let l of a)o.push(l-.038,l,l+.075);o.sort((l,u)=>l-u);let c=$h();return c.sweep(r,o,(l,u,h)=>{let d=Math.round(u/ao*r),m=ls(d,r-d),y=ua(i,l)[5],x=m<=s,p=(d>r/2?-1:1)*(x?m*y/s:y+.018+(as-y-.018)*(m-s-1)/(r/2-s-1)),f=ar(p),w=vn(p),v=xn((l-3)/4)*xn((14-l)/2)*_n(0,f),[g,b,M,T,E]=ua(i,l-.33*v),_=1,S=ca.clone().lerp(jh,.18+.2*_n(0,1-f)*.3);if(x){let C=a.reduce((D,N)=>ls(D,oo(l-N)),1),L=xn(1-C/.106)*(.22+.09*oo(w));_-=L*.046,S.copy(V_).lerp(_m,L+.1*w*w)}else S.lerp(Jh,.17+.23*_n(0,f)),S.multiplyScalar(1-.14*vm(-((l-5)**2)/9)*oo(w));let A=.5+.5*f*_;h(g+(M-g)*A,b+(T-b)*A,E*w*_,S)},!0),c.mesh("Breast and neck",n,[0,1.94,0],t)}function xm(n,e,t,i,r){let s=t>0,o=e?1.703:-.415,a=e?2.048:1.89,c=(e?.754:.675)*t,l=e?s?1.264:1.613:s?-1.12:-.79,u=e?1.1:.936,h=(e?.969:.874)*t,d=e?s?1.494:1.91:s?-1.245:-.78,m=.327,y=(e?1.014:.963)*t,x=e?1:.92,p=(e?"Front":"Hind")+(s?" R ":" L "),f=i?1:2;function w(I,B){let F=$h();return F.sweep(i?12:18,wc(I,f),(G,O,H)=>{let[ee,fe,oe,se,Q,K=0]=ua(I,G),me=ar(O),de=vn(O),ge=G/(I.length-1),Ue=ca.clone().lerp(Jh,.08+.12*ar((ge-.37)*as)),wt=B==="arm"?.08+.12*_n(0,-de*t)+.35*xn((ge-.62)/.38):.08+.3*xn(1-ge*4)+.07*xn((ge-.74)*4);Ue.lerp(jh,wt),H(ee+me*_n(.003,se),fe+K*me,oe+de*_n(.003,Q),Ue)}),F}let v=w(e?[[o-.075,a+.432,c,.014,.014,0],[o-.051,a+.382,c,.21,.19,0],[o-.024,a+.29,c,.389,.349,0],[o-.008,a+.11,c,.485,.44,.024],[o,a-.11,c+t*.034,.527,.466,.044],[o+(l-o)*.247,a-.341,c+t*.081,.495,.42,.068],[o+(l-o)*.743,u+.316,h-t*.062,.397,.37,.071],[l+.016,u+.095,h,.404,.381,.038],[l,u-.061,h,.346,.353,0],[l,u-.22,h,.228,.244,0],[l,u-.299,h,.015,.015,0]]:[[o,a+.507,c,.013,.016,0],[o,a+.448,c,.29,.263,.035],[o,a+.295,c,.525,.407,.094],[o,a+.061,c,.64,.494,.15],[o-.069,a-.226,c+t*.083,.648,.528,.175],[o+(l-o)*.389,a-.52,c+t*.144,.619,.508,.158],[o+(l-o)*.594,u+.213,h+t*.048,.516,.452,.156],[l+.181,u+.042,h+t*.027,.408,.388,.104],[l+.108,u-.128,h+t*.011,.283,.284,.053],[l,u-.216,h,.013,.014,0]],"arm").mesh(p+"upper",n,[o,a,c],r),g=d-(e?.115:.089),b=w([[l,u+.32,h,.015,.013,0],[l,u+.264,h,.2*x,.2*x,0],[l,u+.156,h,.343*x,.333*x,0],[l,u-.005,h,.391*x,.391*x,0],[l+(g-l)*.265,u-.148,h+(y-h)*.32,.411*x,.407*x,0],[l+(g-l)*.706,m+.263,h+(y-h)*.712,.407*x,.395*x,0],[g,m+.091,y,.394*x,.409*x,0],[g,m-.044,y,.371*x,.372*x,0],[g,m-.162,y,.305*x,.322*x,0],[g,m-.216,y,.012,.012,0]],"shin").mesh(p+"shank",v,[l,u,h],r);b.position.sub(v.position);let M=$h(),T=[[-.052,.603,.015,.017],[-.049,.573,.241,.294],[-.011,.508,.418,.432],[.019,.407,.501,.508],[.051,.274,.558,.596],[.074,.151,.584,.631],[.074,.061,.556,.612],[.066,.013,.506,.553],[.064,.007,.13,.133]];M.sweep(i?24:44,wc(T,f),(I,B,F)=>{let[G,O,H,ee]=ua(T,I),fe=vn(B),oe=ar(B),se=vm(-(((oo(fe)-.351)/.111)**2))*xn(oe*2)*xn((I-1)*.71)*xn((7.9-I)/2.4),Q=ca.clone().lerp(jh,.11+se*.84+.39*xn((I-5)/2));Q.lerp(Jh,.09*(1-se)),F(d+(G+H*oe-.129*se)*x,O*x*(1-.235*se),y+ee*fe*x,Q)});let E=[[.004,.323,.01,.012],[.01,.294,.089,.086],[.022,.236,.148,.122],[.056,.163,.173,.139],[.112,.091,.165,.121],[.181,.034,.126,.076],[.237,.008,.076,.039],[.251,.005,.009,.007]];for(let I of[-1,0,1])M.sweep(i?8:12,wc(E,f),(B,F,G)=>{let[O,H,ee,fe]=ua(E,B),oe=I?1.075:1.211,se=(O+ee*ar(F))*oe,Q=H_.clone().lerp(_m,.06+.38*xn(-ar(F))+.17*xn((B-4)/2));G(d+x*((I?.348:.484)+se),H*x*oe-52e-5,y+x*(I*(.377+.206*se)+fe*vn(F)*oe),Q)});let _=M.mesh(p+"paw",b,[d,m,y],r);_.position.sub(new z(l,u,h)),_.rotation.order="ZYX",_.rotation.y=-(e?.311:.384)*t;let S=new z(0,1,0);for(let I of[v,b,_]){let{normal:B,position:F,color:G}=I.geometry.attributes,O=new z,H=new z,ee=new z,fe=new te,oe=I===v?[o,a,c]:I===b?[l,u,h]:[d,m,y];for(let se=0;se<F.count;se++){O.fromBufferAttribute(F,se),I===_&&O.applyAxisAngle(S,_.rotation.y);let Q=O.x+oe[0],K=O.y+oe[1],me=O.z+oe[2];H.fromBufferAttribute(B,se),fe.fromBufferAttribute(G,se);let de=xn(1-_n(0,oo(K-u)-.11)/.28),ge=xn(1-_n(0,oo(K-m-.054)-.068)/.195);if(de>0&&(ee.set(Q-l,e?-.061:-(Q-l)*.32,me-h).normalize(),H.lerp(ee,de*.983).normalize(),fe.lerp(ca,de*.93)),ge>0&&G.getY(se)<.4){let Ue=ge*xn((.496-(Q-d))/.29);ee.set(Q-g,.065+_n(0,Q-g-.14)*.55,me-y).normalize(),I===_&&ee.applyAxisAngle(S,-_.rotation.y),H.lerp(ee,Ue*.99).normalize(),fe.lerp(ca,Ue*.934)}B.setXYZ(se,H.x,H.y,H.z),G.setXYZ(se,fe.r,fe.g,fe.b)}}let A=Yh(l-o,u-a),C=Yh(d-l,m-u),L=Sc(u-a,l-o),D=Sc(m-u,d-l);function N(I,B,F){let G=(F+(s?0:.5)+(e?0:.5))*ao,O=vn(G),H=0,ee=0,fe=0,oe=0;I==="walk"?(H=-.307*ar(G),ee=.241*_n(0,O)**1.6,fe=-.23*_n(0,O)**2*ar(G),oe=.027*vn(G*2)):I==="flight"?(H=e?-.34:-.46,ee=(e?.55:.49)+.068*vn(G),fe=-.53+.092*O):I==="strike"?(oe=-.109*vn(as*F)**2,e&&s&&(ee=.23*vn(as*F)**4,H=.204*vn(as*F)**4)):oe=(e?.021:.009)*vn(B*ao/3);let se=d+H-o,Q=A+C-.006;v.position.y=ls(a+oe,m+ee+Math.sqrt(_n(.01,Q*Q-se*se)));let K=m+ee-v.position.y,me=Yh(se,K),de=Sc(K,se)-O_(_n(-1,ls(1,(A**2+me**2-C**2)/(2*A*me)))),ge=Sc(K-A*vn(de),se-A*ar(de));v.rotation.z=de-L,b.rotation.z=ge-D-v.rotation.z,_.rotation.z=fe-(ge-D)}return N}function bm(n,e){let t=new Wt({vertexColors:!0,roughness:.61,side:ft}),i=G_(n,e,t),r=[-1,1].flatMap(o=>[xm(n,!0,o,e,t),xm(n,!1,o,e,t)]),s=new Jt;return s.name="Neck joint",s.position.set(1.69,3.55-1.94,0),i.add(s),{anchor:s,pose(o,a,c){let l=vn(a*ao/3),u=o==="strike"?vn(as*c)**2:0,h=o==="idle"?l:0;i.scale.set(1+.003*h,1+.01*h-.013*u,1+.016*h),i.position.y=1.94-.057*u+(o==="walk"?.027*vn(c*ao*2):0);for(let d of r)d(o,a,c)}}}var vn,ar,as,ls,_n,oo,vm,Yh,Sc,O_,ao,z_,xn,ca,Jh,jh,V_,_m,H_,Mm=Ve(()=>{ie();on();({sin:vn,cos:ar,PI:as,min:ls,max:_n,abs:oo,exp:vm,hypot:Yh,atan2:Sc,acos:O_}=Math),ao=as*2,z_=n=>_n(0,ls(1,n)),xn=n=>(n=z_(n),n*n*(3-2*n)),ca=new te(14434352),Jh=new te(15882547),jh=new te(11413296),V_=new te(16764551),_m=new te(14583614),H_=new te(16770220)});function X_(n){let e=[],t=[],i=[],r=(x,p)=>{let f=e.length/3;return e.push(x.x-co[0],x.y-co[1],x.z-co[2]),t.push(p.r,p.g,p.b),f};function s(x,p,f,w){i.push(x,p,f,x,f,w)}function o(x,p,f,w=!1){let v=new z(0,0,1),g=0;for(let b=0;b<x.length;b++){let M=(x[b+1]||x[b]).clone().sub(x[b-1]||x[b]).normalize(),T=new z().crossVectors(v,M).normalize();v.crossVectors(M,T).normalize();let E=p[b],_=e.length/3;for(let S=0;S<f;S++){let A=2*lo*S/f,C=T.clone().multiplyScalar(nf(A)).addScaledVector(v,Fi(A)),L=x[b].clone().addScaledVector(C,E),D=Math.max(0,C.y*.78+C.z*.62),N=Ni.red.clone().lerp(Ni.rim,w?.04:Math.max(0,.33-C.y*.46));if(N.lerp(Ni.sun,_i(D,2)*.49),w&&N.lerp(Ni.accent,.58*_i(b/(x.length-1),1.25)),r(L,N),b){let I=(S+1)%f;s(g+S,g+I,_+I,_+S)}}if(!b||b===x.length-1){let S=r(x[b],Ni.red);for(let A=0;A<f;A++){let C=_+A,L=_+(A+1)%f;b?i.push(S,C,L):i.push(S,L,C)}}g=_}}function a(x,p,f,w,v){let g=n?11:20,b=v===2?n?4:7:n?9:15,M=[];for(let _ of[1,-1]){let S=[];for(let A=0;A<=g;A++){let C=[],L=.052+.948*(A/g),D=x(L),N=p(L);for(let I=0;I<=b;I++){let B=I/b,F=4*B*(1-B),G=f*F*L*L*L,O=D.clone().lerp(N,B);O.y+=G,O.z+=w*F*L*(1.36-L)+_*(.006+.016*F*Fi(lo*L));let H=v===0?1:v===1?.93:.56,ee=(1-_i(1-B,6)*.78)*(1-_i(B,7)*.56),fe=H*ee,oe=Ni.rim.clone().lerp(Ni.rose,.23+.76*fe);if(oe.lerp(Ni.glow,Math.min(1,fe*_i(L,1.12)*1.4)),oe.lerp(Ni.haze,Math.min(1,H*_i(L,4))*.92),oe.lerp(Ni.gold,H*_i(L,19)*.9),oe.multiplyScalar(1+.82*H*_i(L,1.42)+.3*F*L),_<0&&oe.multiplyScalar(.91),C.push(r(O,oe)),A&&I){let se=S[A-1];_===1?s(se[I-1],C[I-1],C[I],se[I]):s(se[I-1],se[I],C[I],C[I-1])}}S.push(C)}M.push(S)}let[T,E]=M;for(let _=0;_<b;_++)s(T[g][_+1],T[g][_],E[g][_],E[g][_+1]),s(T[0][_],T[0][_+1],E[0][_+1],E[0][_]);for(let _=0;_<g;_++)s(T[_+1][0],T[_][0],E[_][0],E[_+1][0]),s(T[_][b],T[_+1][b],E[_+1][b],E[_][b])}a(Kh,ef,.403,.26,0),a(ef,Sm,.297,.228,1),a(Sm,tf,.052,.144,2);let c=n?12:21,l=[],u=[];for(let x=c;x>=1;x--){let p=x/c,f=.88*p+.12;l.push(tf(f)),u.push(.139+.066*f*f)}let h=new Qs(tf(.12),si([.699,3.674,1.016]),si([.645,3.597,1.033]),Kh(.118)),d=n?8:14;for(let x=0;x<=d;x++)l.push(h.getPoint(x/d)),u.push(.139-.009*x/d+.004*Fi(lo*x/d));for(let x=1;x<=c;x++){let p=.118+.882*x/c;l.push(Kh(p)),u.push(.008+.137*_i(1-p,.77))}o(l,u,n?9:16);let m=Array.from({length:c+1},(x,p)=>p/c);o(m.map(ef),m.map(x=>.01+.05*_i(1-x,.8)),n?6:10,!0);let y=new gt;return y.setAttribute("position",new Je(e,3)),y.setAttribute("color",new Je(t,3)),y.setIndex(i),y.computeVertexNormals(),y}function wm(n,e=!1){let t=X_(e),i=new Wt({vertexColors:!0,side:ft,roughness:.57}),r=[1,-1].map(o=>{let a=o>0?t:t.clone().scale(1,1,-1);if(o<0){let l=a.index.array;for(let u=0;u<l.length;u+=3){let h=l[u];l[u]=l[u+1],l[u+1]=h}}let c=new Ke(a,i);return c.name=o>0?"Right wing":"Left wing",c.position.set(co[0],co[1],o*co[2]),n.add(c),c});function s(o,a,c){let l=2*lo*c,u=0,h=0,d=0;if(o==="flight")u=.82+.09*nf(l),h=.155+.655*Fi(l-.3),d=-.17+.1*nf(l+.38);else if(o==="strike"){let m=_i(Fi(lo*c),2);u=.54*m,h=m*(.18+.34*Fi(l-2.4)),d=-.11*m}else if(o==="walk")u=.042+.026*Fi(2*l),h=.066*Fi(2*l-.3),d=.035*Fi(2*l);else{let m=Fi(a*2*lo/3);u=.028*m,h=.041*m,d=-.022*m}r.forEach((m,y)=>{let x=y?-1:1;m.rotation.set(x*h,x*u,d,"XYZ")})}return{pose:s}}var lo,Fi,nf,_i,si,rf,co,Tc,Kh,ef,Sm,W_,tf,Ni,Tm=Ve(()=>{ie();on();({PI:lo,sin:Fi,cos:nf,pow:_i}=Math),si=n=>new z(...n),rf=(n,e,t,i)=>{let r=new Qs(si(n),si(e),si(t),si(i));return s=>r.getPoint(s)},co=[1.08,2.24,.68],Tc=[.65,3.58,1.02],Kh=rf(Tc,[-.13,3.62,1.19],[-1.55,2.9,1.44],[-1.71,1.925,1.32]),ef=rf(Tc,[.13,3.2,1.26],[-.38,2.39,1.39],[-.47,1.76,1.27]),Sm=rf(Tc,[.46,3.14,1.02],[.34,2.4,1.04],[.69,2,.92]),W_=new Nt([si(Tc),si([.527,3.25,1.025]),si([.535,2.89,1]),si([.622,2.73,.96]),si([1.075,2.45,.795]),si([1.236,2.085,.476])],!1,"catmullrom",.4),tf=n=>W_.getPoint(n),Ni={red:new te("#bd2e33"),sun:new te("#f45d36"),rim:new te("#851e2e"),rose:new te("#db482b"),accent:new te("#f57436"),glow:new te("#ffb23e"),haze:new te("#ffcc66"),gold:new te("#ffdf86")}});function sf(n,e){let t=Ir(n.length-2,Math.floor(e)),i=e-t;return n[t].map((r,s)=>{let o=n[Ui(0,t-1)][s],a=n[t+1][s],c=n[Ir(n.length-1,t+2)][s];return r+i*.5*(a-o+i*(2*o-5*r+4*a-c+i*(3*(r-a)+c-o)))})}function of(n,e,t,i,r){let s=new gt,o=[],a=[],c=[];for(let u=0;u<=e;u++)for(let h=0;h<t;h++){let[d,m]=r(u/e,h);if(o.push(d.x,d.y,d.z),a.push(m.r,m.g,m.b),u){let y=(u-1)*t+h,x=(u-1)*t+(h+1)%t;c.push(y,x,y+t,x,x+t,y+t)}}for(let u of[0,e*t]){let h=o.length/3,d=new z,m=new z;for(let y=0;y<t;y++){d.add(new z().fromArray(o,(u+y)*3)),m.add(new z().fromArray(a,(u+y)*3));let x=u+y,p=u+(y+1)%t;u?c.push(h,x,p):c.push(h,p,x)}o.push(...d.divideScalar(t).toArray()),a.push(...m.divideScalar(t).toArray())}s.setAttribute("position",new Je(o,3)),s.setAttribute("color",new Je(a,3)),s.setIndex(c),s.computeVertexNormals();let l=new Ke(s,i);return l.name=n,l}function Em(n,e=!1){let t=new Wt({vertexColors:!0,roughness:.63,side:ft}),i=new Xn({vertexColors:!0,side:ft,toneMapped:!1}),r=new Pt;r.name="Tail swivel",r.position.set(-1.21,1.68,0),n.add(r);let s=e?16:26,o=e?5:8,a=new Nt(af.map(g=>new z(g[0],g[1],g[2])),!1,"catmullrom",.5),c=of("Tapered tail",e?24:44,s,t,(g,b)=>{let M=a.getTangent(g),T=a.getPoint(g).sub(r.position),E=new z(-M.y*bi((g-.228)/.133),M.x,0).normalize(),_=M.clone().cross(E).normalize(),[,,,S,A,C]=sf(af,g*(af.length-1)),L=Ui(.04,C),D=e?.063:.029,N=b<=o,I=N?-L+2*L*b/o:L+D+(2*Pr-2*(L+D))*(b-o-1)/(s-o-2);T.addScaledVector(E,ha(I)*S).addScaledVector(_,In(I)*A);let B=N?oi(16764551).lerp(oi(15898450),bi(g*.9)):oi(14434352).lerp(oi(11543345),bi((g-.38)*2.8));return N||(B.lerp(oi(16535594),bi((g-.775)*5)),B.multiplyScalar(1-.16*Ui(0,-ha(I))*bi(1-g*2))),N&&g>.72&&B.lerp(oi(12396072),bi((g-.72)*8)),[T,B]});r.add(c);let l=new Pt;l.name="Wick",l.position.set(-2.488,2.806,.272).sub(r.position),r.add(l);let u=new Pt;u.name="Living ember",l.add(u);let h=new Jt;h.name="Ember centre",h.position.y=.897,u.add(h);let d=e?15:26,m=e?[0,3,4,6,7,8,9,10,11,12,15]:[0,5,6,9,10,13,16,17,20,21,26],y=[16744996,16734992,16753438,16765507,16774787,16777130,16772708,16763191,16758309,16747284,16735254].map(oi),x=of("Flame",e?25:45,d*2,i,(g,b)=>{let[M,T,E,_,S,A,C,L,D]=sf(Am,g*(Am.length-1)),N=Ui(.3,E-T),I=ge=>q_(1-2*bi((ge-T)/N)),B=b<=d?1:-1,F=b<=d?b:2*d-b,G=Ui(.18,Ir(Pr-.7,I(_))),O=Ir(Pr-.18,Ui(G+.48,I(S))),H=Ir(O-.21,Ui(G+.104,I(A))),ee=Ui(H+.11,Ir(O-.1,I(C))),fe=[0,G-.045,G,H-.04,H,(H+ee)/2,ee,ee+.04,O,O+.04,Pr],oe=m.findIndex((ge,Ue)=>Ue>0&&ge>=F),se=(F-m[oe-1])/(m[oe]-m[oe-1]),Q=fe[oe-1]+se*(fe[oe]-fe[oe-1]),K=y[oe-1].clone().lerp(y[oe],se),me=bi(1-Ir(Q,Pr-Q)/.44)**2;return K.lerp(oi(16761143),me*bi((161-M)/50)*.66),K.lerp(oi(16271380),bi((M-114)/50)),K.lerp(oi(16756780),.41*bi((M-133)/30)*me),[new z((T+N*(1-ha(Q))*.5)/100,M/100,(D+B*In(Q)*Ui(.2,L))/100),K]});u.add(x);function p(g,b,M,T){let E=new Pt;E.position.set(M,T,0),u.add(E);let _=e?9:14,S=new Nt(b.map(C=>new z(C[0],C[1],C[2])),!1,"catmullrom",.5),A=of(g,e?10:16,_,i,(C,L)=>{let D=S.getTangent(C),N=S.getPoint(C).multiplyScalar(.01).sub(E.position),I=new z(-D.y,D.x,0).normalize(),B=D.clone().cross(I).normalize(),F=2*Pr*L/_,G=sf(b,C*(b.length-1))[3]/100;N.addScaledVector(I,ha(F)*G).addScaledVector(B,In(F)*G*.84);let O=oi(16738580).lerp(oi(16748819),.5-.45*ha(F));return[N,O]});return E.add(A),E}let f=p("Split flame",[[-11,84,-7,20],[-10,105,-8,17],[-19,116,-9,10],[-33,119,-10,6],[-42,114,-10,3],[-45,106,-10,.2]],-.05,.88),w=p("Ember curl",[[17,32,2,16],[37,28,4,13],[48,35,5,7],[52,40,5,3],[50,48,4,.2]],.2,.32);function v(g,b,M){let T=M*2*Pr,E=g==="walk",_=g==="flight",A=g==="strike"?In(M*Pr)**2:0,C=(E?.195:_?.118:.102)*In(T);r.rotation.set(.056*In(T),C,-.05*In(T)+(_?.112:0)+.094*A),l.rotation.set(-.074*In(T),.598+.147*In(T*2),-.081*In(T*2)+.06*A);let L=.058*In(T*3)+.021*In(T*5);u.scale.set(1-L*.65+A*.12,1+L+A*.14,1+L*.4),f.rotation.z=.126*In(T*3),w.rotation.z=.111*In(T*2)}return v("idle",0,0),{pose:v,fire:h}}var In,ha,Pr,Ui,Ir,q_,bi,oi,af,Am,Cm=Ve(()=>{ie();on();({sin:In,cos:ha,PI:Pr,max:Ui,min:Ir,acos:q_}=Math),bi=n=>Ir(1,Ui(0,n)),oi=n=>new te(n);af=[[-.68,1.84,0,.69,.78,1.27],[-.99,1.8,0,.74,.838,1.25],[-1.25,1.698,0,.682,.754,1.205],[-1.73,1.4,0,.465,.566,1.152],[-2.13,1.304,.062,.397,.448,1.108],[-2.49,1.369,.152,.394,.413,1.02],[-2.79,1.592,.193,.354,.359,.962],[-2.973,1.938,.209,.302,.312,.86],[-3.029,2.253,.216,.231,.251,.648],[-2.99,2.459,.23,.184,.199,.455],[-2.886,2.635,.26,.145,.156,.268],[-2.689,2.819,.303,.115,.121,.102],[-2.467,2.953,.392,.072,.078,.042],[-2.347,3.135,.489,.005,.005,.042]],Am=[[2,-12,-11,-11.9,-11.3,-11.7,-11.4,.5,-3],[10,-12,15,-3,11,0,5,10,-2],[19,-14,36,-6,24,3,14,18,-3],[31,-20,49,1,29,8,22,26,-1],[44,-45,45,-13,25,-1,23,32,-4],[59,-53,42,-29,17,-8,16,39,-8],[69,-54,62,-33,26,-13,17,43,-9],[83,-50,81,-32,59,-12,30,47,-9],[99,-37,93,-26,72,-3,60,47,-5],[111,-21,95,-16,73,24,62,43,1],[120,12,93,17,69,37,55,39,6],[128,26,90,29,62,44,53,35,9],[141,21,83,29,51,43,46,30,11],[153,5,71,15,35,29,31,25,12],[164,-2,53,5,18,11,13,20,13],[175,-1,26,3,8,5,6,12,12],[187,7,15,9,12,10,11,5,9],[197,20,21,20.2,20.7,20.4,20.5,.5,6]]});function Dm(n,e){let t=0;for(;t<n.length-2&&e>n[t+1][0];)t++;let i=n[zi(0,t-1)],r=n[t],s=n[t+1],o=n[km(n.length-1,t+2)],a=s[0]-r[0],c=Oi((e-r[0])/a),l=1-c;return r.map((u,h)=>u*l*l*(1+2*c)+s[h]*c*c*(3-2*c)+a*c*l*(l*(s[h]-i[h])/(s[0]-i[0])-c*(o[h]-u)/(o[0]-r[0])))}function uo(n,e,t,i=!1,r=!1){let s=[],o=[],a=[],c=fa(t);function l(d,m,y,x=1,p=!1){let f=s.length/3,w=p?d:d+1;for(let v=0;v<=m;v++)for(let g=0;g<w;g++){let[b,M]=y(g/d,v/m);if(s.push(...b.sub(c).toArray()),o.push(...M.toArray()),v<m&&g<d){let T=f+v*w+g,E=f+v*w+(g+1)%w;x>0?a.push(T,E,T+w,E,E+w,T+w):a.push(T,T+w,E,E,T+w,E+w)}}}function u(d,m,y,x=14,p=16,f=1,w=!1){let v=new Nt(d.map(([S,A,C])=>new z(S,A,C*f)),!1,"catmullrom",.45),g=new Nt(d.map(([,,,S,A])=>new z(S,A??S,0)),!1,"catmullrom",.45),b=new z(0,0,1),M=new z,T,E,_;l(x,p,(S,A)=>{S||(T=v.getTangent(A),E=v.getPoint(A),_=g.getPoint(A),M.crossVectors(b,T).normalize(),b.crossVectors(T,M).normalize());let C=w?1-.018*cs(zi(0,Bi((A+.03)*bn*9)),12):1,L=E.clone().addScaledVector(M,zi(5e-4,_.x)*Bi(S*bn*2)*C).addScaledVector(b,zi(5e-4,_.y)*kn(S*bn*2)*C),D=Mi(m).lerp(Mi(y),A).multiplyScalar(C<.99?.88:1);return[L,D]},1,!0)}function h(){let d=new gt;d.setAttribute("position",new Je(s,3)),d.setAttribute("color",new Je(o,3)),d.setIndex(a),d.computeVertexNormals();let m=i?new Xn({vertexColors:!0,side:ft}):new Wt({vertexColors:!0,side:ft,roughness:r?.26:.64}),y=new Ke(d,m);return y.name=e,n.add(y),y}return{sweep:u,sheet:l,finish:h}}function Pm(n,e){let[,t,i,r]=Dm(Nm,n),s=Oi(2*(e-i)/(t-i)-1,-1,1);return r*cs(zi(0,1-cs(Im(s),2.4)),1/2.4)}function Fm(n,e=!1){let t=new Pt;t.name="Head",n.add(t);let i=[1.69,3.55,0],r=[1.91,3.685,0],s=uo(t,"Crown and muzzle",i),o=new Pt;o.name="Jaw",t.add(o),o.position.copy(fa(r).sub(fa(i)));let a=uo(o,"Chin",r),c=uo(t,"Mouth and teeth",i),l=uo(t,"Crests and horns",i),u=f=>e?Math.ceil(f*.61):f;function h(f,w,v,g,b){f.sheet(u(36),u(52),(M,T)=>{let E=kr(w[0][0],w.at(-1)[0],(1-Bi(T*bn))*.5),[,_,S,A]=Dm(w,E),C=2*bn*M,L=kr(S,_,.5+Lm(kn(C),2/2.4)*.5),D=A*Lm(Bi(C),2/2.4),N=Mi(v).lerp(Mi(g),.5+.5*kn(C));if(b){let I=Math.exp(-(((E-2.48)*4.5)**2+((L-4.066)*5.6)**2));N.multiplyScalar(1-.44*I)}return[new z(E,L,D),N]},-1,!0)}h(s,Nm,"c73323","ef4a2b",!0),h(a,Z_,"ffcf8c","ffe2a8",!1),h(c,[[1.92,3.75,3.73,.32],[2.15,3.785,3.625,.585],[2.44,3.711,3.49,.482],[2.76,3.641,3.385,.353],[2.945,3.61,3.322,.255],[3.067,3.566,3.39,.104],[3.095,3.489,3.489,1e-5]],"8c3027","300f1c",!1);for(let f of Rm){let w=(v,g,b,M,T=12,E=14,_=!1)=>v.sweep(g,b,M,u(T),u(E),f,_);w(l,[[1.898,4.27,.36,.264],[1.76,4.42,.51,.248],[1.55,4.51,.648,.195],[1.28,4.575,.793,.142],[1.068,4.759,.875,.096],[.977,4.967,.862,.024],[.976,4.995,.857,0]],"e5944b","fff2b9",19,42,!0),w(l,[[1.948,4.243,.343,.167],[1.69,4.203,.485,.252,.203],[1.384,4.231,.634,.166,.148],[1.031,4.109,.819,.02,.019],[1,4.101,.83,0]],"b8202b","f24a27"),w(l,[[2.062,4.077,.483,.171],[1.829,4.047,.61,.199,.15],[1.56,4.112,.731,.137,.1],[1.388,4.2,.844,0]],"bf2424","ff6732"),w(l,[[1.9,3.964,.399,.197],[1.66,3.907,.518,.203,.17],[1.41,3.766,.617,.133,.102],[1.267,3.544,.739,0]],"ae1724","e54425"),w(l,[[1.737,3.904,.363,.193],[1.556,3.703,.459,.172,.153],[1.506,3.477,.513,.081,.11],[1.54,3.3,.548,0]],"9e1c26","e94422"),w(l,[[2.18,4.301,.08,.084],[1.901,4.516,.171,.172,.164],[1.639,4.716,.247,.092,.095],[1.36,4.789,.285,0]],"b62224","a7202d"),w(l,[[2.695,4.042,.376,.006],[2.616,4.149,.465,.086,.082],[2.454,4.29,.568,.101,.117],[2.202,4.401,.623,.092,.073],[2.002,4.383,.662,.012]],"f47219","ffb135",16,20),w(l,[[2.51,4.267,.548,.047],[2.32,4.412,.551,.082],[2.064,4.544,.569,.001]],"f67218","fc9320"),w(c,[[2.647,3.666,.412,.046],[2.65,3.585,.423,.048],[2.68,3.486,.423,.002]],"ffdb8c","fff7cd",10,7),s.sheet(u(22),u(5),(v,g)=>{let b=3.041+.062*g*Bi(2*v*bn),M=3.746-.048*g*Bi(2*v*bn)+.032*g*kn(2*v*bn);return[new z(b,M,f*(Pm(b,M)+.008)),Mi("481621").lerp(Mi("9d3022"),g*g)]},f,!0)}l.sweep([[2.44,4.283,0,.02],[2.31,4.421,0,.152,.21],[2.08,4.603,0,.149,.177],[1.929,4.739,0,.092],[1.756,4.854,0,0]],"ca3026","b8232c",u(14),u(14)),s.finish(),a.finish(),l.finish(),c.finish();let m=uo(o,"Tongue",r);h(m,[[1.855,3.71,3.69,.01],[2.22,3.788,3.51,.518],[2.53,3.624,3.459,.487],[2.737,3.538,3.386,.39],[2.98,3.422,3.35,.251],[3.033,3.372,3.368,.001]],"631d1b","b7332d",!1),m.finish();let y=[];for(let f of Rm){let T=function(E,_,S,A,C,L,D){g.sheet(u(C>=5?13:25),u(C>=5?4:10),(N,I)=>{let B=(N-.5)*bn,F=E+S*kn(B),[G,O]=b(F),H=kr(G,O,.056),ee=kr(G,O,.856),fe=A*zi(.001,Bi(B)),oe=kr(Oi(_-fe,H,ee),Oi(_+fe,H,ee),I);return[M(F,oe,C),Mi(L).lerp(Mi(D),Oi(.5+.5*(oe-_)/A))]},f)},w=new Pt;w.name=f>0?"Left eyelid":"Right eyelid";let v=[2.45,4.08,.58*f];w.position.copy(fa(v).sub(fa(i))),t.add(w),y.push(w);let g=uo(w,"Amber iris "+f,v,!0),b=E=>{let _=Oi((E-2.156)/.541),S=cs(zi(1e-5,kn(bn*_)),.658),A=4.213-.218*_;return[A-.218*S,A+.132*S]},M=(E,_,S)=>{let[A,C]=b(E),L=Oi((_-A)/(C-A)),D=.046*cs(zi(0,kn(bn*(E-2.156)/.541)),.64)*kn(bn*L);return new z(E,_,f*(Pm(E,_)+.009+D+S*.0046))};for(let E of[0,1])g.sheet(u(30),u(8),(_,S)=>{let A=2.156+.541*kr(.078*E,1-.041*E,_),[C,L]=b(A),D=kr(C,L,kr(.044*E,1-.134*E,S));return[M(A,D,E),E?Mi("fff8cd").lerp(Mi("efb878"),S**3):Mi("3e1014")]},f);T(2.494,4.039,.16,.196,2,"7c2c0a","4d1607"),T(2.494,4.039,.144,.177,3,"ffc434","a33a07"),T(2.505,4.065,.087,.129,4,"461304","210d0a"),T(2.483,4.109,.024,.029,5,"fffbe3","ffffff"),T(2.557,3.976,.012,.013,5,"ffdd76","ffea98"),g.finish()}t.traverse(f=>{if(!(f instanceof Ke))return;let w=f.geometry.attributes.position;for(let v=0;v<w.count;v++){let g=w.getX(v),b=g+(f.parent===o?r[0]:f.parent===t?i[0]:2.45);w.setX(v,g-.145*Oi((b-2.699)/.51))}f.geometry.computeVertexNormals()});let x=new Jt;x.name="Breath socket",x.position.set(3.022-i[0],3.403-i[1],0),t.add(x);function p(f,w,v){let g=bn*2*v,b=kn(g),M=f==="flight",T=f==="walk",E=f==="strike",_=E?kn(bn*Oi(v/.46))**2:0,S=E?kn(bn*Oi((v-.24)/.73))**2:0;t.rotation.set(0,-.206+.175*S+(T?.041*kn(g):M?.017*kn(g):.028*b),.027*b+(T?.051*kn(2*g):0)+(M?.069*Bi(g):0)+.18*_-.07*S,"YXZ"),o.rotation.z=-.006*(1-Bi(g))-.278*S-.023*_,x.position.y=3.403-i[1]-.095*S;let A=f==="idle"?cs(zi(0,Bi(g-4.72)),130):0;for(let C of y)C.scale.y=1-.99*A}return{pose:p,mouth:x}}var Bi,kn,bn,Im,zi,km,cs,ST,Mi,Oi,kr,fa,Rm,Nm,Z_,Lm,Um=Ve(()=>{ie();on();({cos:Bi,sin:kn,PI:bn,abs:Im,max:zi,min:km,pow:cs,sqrt:ST}=Math),Mi=n=>new te("#"+n),Oi=(n,e=0,t=1)=>km(t,zi(e,n)),kr=(n,e,t)=>n+(e-n)*t,fa=n=>new z(...n),Rm=[1,-1];Nm=[[1.17,4.016,4.009,.003],[1.27,4.3,3.75,.3],[1.53,4.52,3.49,.562],[1.81,4.64,3.47,.68],[2.06,4.67,3.57,.729],[2.29,4.6,3.624,.706],[2.49,4.46,3.548,.638],[2.66,4.2,3.493,.54],[2.765,3.978,3.47,.481],[2.92,3.935,3.445,.457],[3.085,3.864,3.441,.363],[3.168,3.78,3.493,.237],[3.205,3.635,3.635,1e-5]],Z_=[[1.55,3.667,3.648,.01],[1.73,3.91,3.45,.543],[1.96,3.88,3.364,.694],[2.16,3.836,3.336,.712],[2.4,3.674,3.281,.643],[2.74,3.504,3.208,.495],[2.96,3.416,3.206,.354],[3.06,3.401,3.233,.227],[3.113,3.328,3.328,1e-5]],Lm=(n,e)=>Math.sign(n)*cs(Im(n),e)});function Bm(n=!1){let e=new Pt;e.name="Embertail";let t=bm(e,n),i=wm(e,n),r=Em(e,n),s=new Pt;s.name="Neck",e.add(s);let o=Fm(s,n);function a(c,l,u){t.pose(c,l,u),t.anchor.parent.updateMatrix(),s.position.copy(t.anchor.position).applyMatrix4(t.anchor.parent.matrix),s.rotation.set(0,0,0),o.pose(c,l,u),i.pose(c,l,u),r.pose(c,l,u)}return a("idle",0,0),{root:e,pose:a,mouth:o.mouth,fire:r.fire}}var Om=Ve(()=>{ie();on();Mm();Tm();Cm();Um()});var zm=Ve(()=>{ie();Tu()});function qe(n,e,t,i,r,s){let[o,a,c,l,u,h,d,m,y]=s.split(" ").map(x=>"#"+x);lf[n]=Object.freeze({element:e,secondary:r===e?void 0:r,tip:i,wing:t,mark:r,main:o,shadow:a,light:c,belly:l,horn:u,accent:h,glow:d,ink:m,membrane:y})}function Ac(n){if(!Object.hasOwn(Vm,n))throw new RangeError("Unknown species");return Vm[n]}var lf,Vm,cf=Ve(()=>{ie();zm();lf={};qe("ember","fire","fire","fire","fire","dc4030 9d2330 fb6d39 ffd291 ffe3a5 ff9224 fff17b 8a1d2e ffa43b");qe("nightveil","dark","dark","dark","dark","383c50 181c31 535a6c 799abe b4eaff 4fc5fa 94faff 101228 33446d");qe("voltclaw","volt","volt","volt","volt","ffbf19 dd740e ffee50 fff0a2 383451 ffef3d fffdbb 19152e ffe33f");qe("ashdrift","smoke","smoke","smoke","smoke","897f94 4d435d bcb0c5 ebdccd d2c2c4 f2c3ab fff4df 3e334b b7a2bb");qe("cinderwing","fire","smoke","smoke","smoke","c85130 832833 ff8d3e ffc085 473549 ff9732 ffda87 46293a 92616d");qe("duskfire","fire","dark","fire","dark","722039 2e1830 c9393b e58e68 efb493 ff6232 ffd074 231731 481d3a");qe("wraith","smoke","smoke","dark","dark","574780 30254f 8e79ae c4c5ea e5d7ff b58df8 78fcf1 261e4a 635999");qe("sunburst","fire","fire","volt","volt","ef6824 b33318 ff9e20 ffe9a3 743d30 ffc821 fff894 853025 ffac26");qe("tempest","smoke","volt","smoke","volt","4b638e 29305b 8ea7bc efdfbc fcf0a7 ffd144 fff8ac 272543 929bc7");qe("nightbolt","dark","dark","volt","volt","33234f 211339 6747a0 9381cc e8e3ff bb77ff ffec8c 160e2f 58309e");qe("brook","smoke","water","water","smoke","27bccc 126487 62faf0 fdebc4 fff2c9 25f3e3 9bfffc 14508a 54efed");qe("fern","fire","leaf","leaf","smoke","88ac30 416220 bde748 ffde91 b18550 eadc4b f7ff9c 395c21 aed32e");qe("brine","volt","water","volt","volt","3988ad 1e497d 72e5ef f1dca0 404273 fbd16b fff0ab 152b5d 44bfc6");qe("briar","dark","leaf","stone","dark","326853 162a36 4b9979 acbfa0 e8b684 e18083 ffade8 2d1b41 6b2673");qe("umbra","dark","dark","dark","volt","251447 130c2c 572d76 8c638f c6a0ff fc56ba ffe5ab 140c33 9b307a");qe("kite","volt","volt","volt","volt","7543c1 43218a ad6dee f9da9d ffee9f eaff7f fff8bf 3a1d6f b588e4");qe("cinder","fire","stone","stone","fire","b95f39 622a28 df8851 f2b166 f5b95a edb051 ffef99 492332 b07034");qe("opal","smoke","water","ice","dark","637ed2 2c448c 78bcfb c3f1f8 fbe8ff c89ae7 fffbf9 2d3983 d5bbf4");qe("thicket","fire","leaf","stone","smoke","4d8444 234837 79bb51 e4e7a8 b7794e edbd58 f7eb94 533429 91b738");qe("aurora","volt","water","ice","smoke","654ac9 302178 9e8dfe dfcaff 95efff 62ffad e7ff8c 37267a e965d7");qe("star","fire","fire","fire","fire","e66331 aa3024 fda330 ffeaae fff5bb e8bd43 fffebb c74223 fcda50");qe("sunroot","fire","leaf","petal","fire","78a22e 525722 b3d33f f8df99 d0882f ff8334 fff86a 782a19 ffad25");qe("skytide","smoke","water","smoke","volt","5482c8 284a9d 86bbff ddeaff f3eeff ffc148 ffed91 3d346e 9bdcfb");qe("jade","smoke","leaf","water","smoke","119675 0f455d 3ae4a9 e0ffbf 9af5d4 85ffb5 f6ffcb 124d51 8df590");qe("puff","smoke","smoke","water","smoke","60c7ca 247389 8fe8ec fcf6d4 8c94ea f5afd7 fdeeff 3c6ea5 b7eefa");qe("sprig","fire","leaf","water","dark","5fbb8d 236847 8ae655 e8f0ae c7ee86 48d7cd d3fef9 23654a 8aee95");qe("flint","fire","stone","stone","dark","634647 3c252b 87605a e49d60 e3c490 ff6426 ffd657 281a27 cf4422");qe("ribbon","volt","smoke","fire","volt","d04d93 782356 f784be fde6a1 fdf183 fedd37 fffba5 702879 f87072");qe("coral","smoke","petal","water","fire","317cc3 253470 5bbee9 f8d6c0 ffaf90 ff836d ffe4bc 3b4173 f37d92");qe("acorn","fire","stone","leaf","smoke","985a31 553123 c28941 f3d684 f3c65d 99c54c eeff83 52271e b57631");qe("candle","fire","petal","fire","smoke","ef9233 ab431d f9c755 fff6be fff5ce ffda44 fff88c 6c3618 d45f23");qe("squall","volt","stone","volt","volt","4e5aa2 182a4c 839be1 e8c788 e9bd69 ffdf44 fdf4a8 2c2148 b78346");qe("glacier","smoke","ice","ice","dark","6babd0 355692 b6f5ff deffff f0edff 40d7ef fcffff 395b9e 99efff");qe("orchid","smoke","petal","petal","smoke","33a78f 1c5766 69edb1 f8fbc1 fcc0f4 f383cb ffdfd6 76377e f389bd");qe("comet","fire","stone","fire","volt","c6344c 7e1731 fd6d41 fcc584 f5d378 f58423 fff17b 501931 ea5738");qe("eclipse","dark","volt","dark","dark","40408b 251849 6d59bd c0acf4 efc559 fbd160 fcfabc 1a1446 9470de");qe("dew","smoke","leaf","water","smoke","66d7b5 247680 a7f6c7 fff0c5 a7e87a 26e6ff dcffff 164864 76dca4");qe("soot","fire","fire","smoke","smoke","614656 301e34 99654e f0b382 ffaf56 ff7130 ffdb62 20132c c95d35");qe("thimble","fire","leaf","stone","dark","b37345 6d2f32 ebaa55 ffe49a c9e092 aed858 ffe586 502332 8aae35");qe("glass","dark","ice","ice","dark","234c68 122234 478aa4 ddf1fb 8afcfb 5cdaff f8ffff 12243b 47cacf");qe("nettle","volt","volt","leaf","volt","6db426 187160 c3e338 f6f7a4 195443 f3ff4f fffec5 10382c 87cf23");qe("moth","fire","petal","petal","fire","ef812a b7391b ffcf53 fff2cf ffe1a1 fff064 fffff0 6a2831 ffbe22");qe("bell","smoke","water","petal","dark","829df2 424d95 b2edff effcff f6deff df9adc fff7f0 302858 a4b6f4");qe("hook","volt","dark","stone","fire","ac2248 5d163d f35533 fbd7a7 ffd485 f69432 fff756 491b37 f4614a");qe("fox","dark","smoke","petal","dark","ca482f 501838 ff8340 ffdcaf fff6d6 54e6ea bdffff 38152c 682556");qe("amber","fire","stone","stone","volt","db850e 8e3016 ffc448 fff3b2 55342b 6cf29d fff876 54231e fdaa28");qe("lace","dark","petal","leaf","dark","614f9c 272049 a481de ebdfff efc3fc ff9cce fffbff 23194a bd96f2");qe("rime","smoke","ice","stone","volt","3d65b2 182e5a 69affc d0effa c4f8ff 45f1df edfffc 112846 769fd7");qe("dawn","fire","petal","petal","smoke","ea6480 982148 ffa591 fff1b7 ffd584 ffbc27 fffbb8 702541 f99f51");qe("solstice","dark","ice","ice","volt","103d67 0d163a 18679b f4edd8 d7ffff ffb326 fffca9 0d1332 26abdb");Vm=Object.freeze(Object.fromEntries(Ts.map(n=>{if(!lf[n])throw new Error("Missing visual recipe for "+n);let{tier:e,name:t,role:i}=Io[n];return[n,Object.freeze({...lf[n],id:n,name:t,tier:e,role:i})]})))});function Y_(n,e,t){let i=n.geometry;for(let r=0;r<t;r++){let y=function(x,p){let f=Si(x,p)*s.count+lr(x,p);if(m.has(f))return m.get(f);let w=c.length/3,v=new z;for(let g=0;g<3;g++)c.push((c[x*3+g]+c[p*3+g])*.5),v.setComponent(g,(l[x*3+g]+l[p*3+g])*.5),u.push((u[x*3+g]+u[p*3+g])*.5);return l.push(...v.normalize().toArray()),m.set(f,w),w},{position:s,normal:o,color:a}=i.attributes,c=Array.from(s.array),l=Array.from(o.array),u=Array.from(a.array),h=i.index.array,d=[],m=new Map;for(let x=0;x<h.length;x+=3){let p=h[x],f=h[x+1],w=h[x+2];if([p,f,w].some(v=>e*c[3*v+2]>.21&&Mn(c[3*v]+.186)<.52&&Mn(c[3*v+1]+.198)<.44)){let v=y(p,f),g=y(f,w),b=y(w,p);d.push(p,v,b,v,f,g,b,g,w,v,g,b)}else d.push(p,f,w)}i.setIndex(d);for(let[x,p]of[["position",c],["normal",l],["color",u]])i.setAttribute(x,new Je(p,3))}}function Ec(n,e,t){let i=n.geometry,r=i.attributes,s=i.index.array,o=[],a=[],c=[],l=[],u=[],h=({p:y,n:x,c:p},f)=>(o.push(...y.toArray()),a.push(...x.toArray()),c.push(...(f?t:p).toArray()),c.length/3-1);for(let y=0;y<r.position.count;y++){let x=new z().fromBufferAttribute(r.position,y),p={p:x,n:new z().fromBufferAttribute(r.normal,y),c:new te().fromBufferAttribute(r.color,y),d:e(y,x)};u.push(p),h(p,p.d>=0)}let d=new Map;function m(y,x){let p=Si(y,x)*u.length+lr(y,x);if(!d.has(p)){let f=u[y],w=u[x],v=f.d/(f.d-w.d),g={p:f.p.clone().lerp(w.p,v),n:f.n.clone().lerp(w.n,v).normalize(),c:f.c.clone().lerp(w.c,v),d:0};d.set(p,[h(g,!1),h(g,!0)])}return d.get(p)}for(let y=0;y<s.length;y+=3){let x=[[],[]];for(let p=0;p<3;p++){let f=s[y+p],w=s[y+(p+1)%3],v=+(u[f].d>=0);if(x[v].push(f),v!==+(u[w].d>=0)){let g=m(f,w);x[0].push(g[0]),x[1].push(g[1])}}for(let p of x)for(let f=2;f<p.length;f++)l.push(p[0],p[f-1],p[f])}i.setAttribute("position",new Je(o,3)),i.setAttribute("normal",new Je(a,3)),i.setAttribute("color",new Je(c,3)),i.setIndex(l)}function Gm(n,e,t){let{root:i}=n,r=an(e.main),s=an(e.shadow),o=an(e.light),a=an(e.belly),c=an(e.horn),l=an(e.accent),u=an(e.glow),h=an(e.ink),d=e.id==="voltclaw",m=e.secondary==="volt"||d,y=e.element==="dark",x=e.element==="smoke",p=new te,f=b=>b<.72?s.clone().lerp(r,Dr((b-.36)/.36)):r.clone().lerp(o,Dr((b-.72)/.29)),w=d?h:e.id==="duskfire"?an("#ff7345"):y?an("#60d2ff"):m?l:s;if(e.id!=="ember"&&i.traverse(b=>{if(!(b instanceof Ke))return;let M=b.name,T=b.geometry,E=T.attributes.color;if(/wing|flame|mouth|tongue|wisp|ember curl/i.test(M))return;let _=M==="Crests and horns",S=M.startsWith("Amber iris"),A=M.endsWith("paw"),C=M==="Tapered tail";for(let L=0;L<E.count;L++){p.fromBufferAttribute(E,L);let{r:D,g:N,b:I}=p,B;if(S){if(D>.96&&I>.43)continue;D>.75&&N>.35&&I>.13?B=an("#eaf7ff"):N<.04&&D<.2?B=an("#0d1025"):D<.27?B=h:B=(d?an("#eb6107"):l).clone().lerp(d?an("#ffe781"):u,Dr(N*1.5))}else if(M==="Chin")B=a.clone().lerp(an("#fff3e1"),.14);else if(_&&I>.057)B=c.clone().lerp(d?h:s,.65*Dr(1.16-N*1.35));else if(_&&N>.145)B=(d?h:l).clone().lerp(d?s:u,Dr(N*1.8-.25)*.37);else if(M==="Crown and muzzle"&&D<.32)B=h;else if(A&&N>.21)B=(d?h:c).clone().multiplyScalar(.72+.36*N);else if(!_&&(N>.205||C&&L%(t?16:26)<=(t?5:8)))B=a.clone().multiplyScalar(.52+.76*Si(1,N/.68)),C&&N<.24&&B.lerp(s,Dr(1-N*3.2));else if(B=f(D),_&&B.lerp(h,.11),C&&B.lerp(s,.42*Dr((L/E.count-.52)*2.6)),M.endsWith("shank")||A){let F=A?1:Dr(.6-T.attributes.position.getY(L)*1.3);d?B.lerp(h,F*F):(y||x)&&B.lerp(s,.56*F)}E.setXYZ(L,B.r,B.g,B.b)}if(C){let L=t?16:26,D=t?5:8,N=t?24:44;Ec(b,(I,B)=>{let F=Math.floor(I/L)/N,G=I%L,O=Mn(2*(G-D-1)/(L-D-2)-1);if(G<=D||F>.825||F<.218)return-.06;let H=F-.081*O*O;return m?lr(...[.262,.421,.581,.731].map((ee,fe)=>.059-.008*fe-.031*O-Mn(H-ee))):y||e.id==="duskfire"?lr(...[.383,.558].map(ee=>.024-.023*O-Mn(H-ee))):.055-.033*O-Mn(F-.625+.069*Hm(O*Q_*1.6))},w)}M==="Breast and neck"&&(m||y||e.id==="duskfire")&&Ec(b,(L,D)=>{let N=D.x,I=D.y+1.94,B=Mn(D.z),F=lr(...[-.98,-.42,.12,.64].map(H=>.17-Mn(N-H-.31*B)-.13*B));if(I<1.5)return-.2;let G=Si(F,I-1.88,1.06-N),O=Si(1.73-N,.147-Mn(I-3.29+.42*(N-1.1)),.162-.2*(N-1.1));return lr(G,O)},w)}),e.tier>=1){let b=i.getObjectByName("Tapered tail");Ec(b,(M,T)=>Si(-T.x-1.04,.117-Mn(T.y-.303+.32*(T.x+1.75))),u)}if(e.id==="ember"&&e.tier===0&&e.mark==="fire")return;let v={fire:"#ffae46",dark:"#67ddff",volt:"#ffe13b",smoke:"#ded3ed"}[e.mark],g=(d||e.id==="sunburst")&&e.mark==="volt"?h:an(v).lerp(e.tier>=2?u:r,e.tier>=2?.18:.14);i.traverse(b=>{if(!(b instanceof Ke)||!b.name.includes("Hind")||!b.name.endsWith("upper"))return;let M=b.name.includes(" R ")?1:-1;Y_(b,M,2),Ec(b,(T,E)=>{let _=E.x+.186,S=E.y+.198,A=_-.46*S,C=E.z*M-.198,L=(N,I,B)=>Si(I-Mn(A-N)-.21*Mn(S),B-Mn(S)),D=L(0,.144,.34);return e.mark==="fire"&&(D=lr(L(-.04,.136,.32),L(.21,.081,.19))),e.mark==="dark"&&(D=Si(.297-Math.hypot(_,S),Math.hypot(_-.136,S-.115)-.236)),e.mark==="smoke"&&(D=Si(.315-Mn(_),.119-Mn(S+.105*Hm(9*_)))),e.mark==="volt"&&(D=lr(L(-.165,.122,.36),L(.19,.104,.28))),Si(D,C)},g)})}var Si,lr,Hm,Mn,Q_,Dr,an,Wm=Ve(()=>{ie();on();({min:Si,max:lr,sin:Hm,abs:Mn,PI:Q_}=Math),Dr=n=>lr(0,Si(1,n)),an=n=>new te(n)});function J_(n,e,t){if(e===2)return 0;let i=(r,s,o)=>Rc(0,Xm((t-r)/(s-r),(o-t)/(o-s)));return n==="dark"?e?.159*i(.32,.45,.54):.25*i(.18,.33,.43)+.108*i(.46,.54,.64):n==="volt"?(e?.233:.289)*i(0,.45,.53):n==="smoke"?(.12-.018*e)*wi(Sn(2*wn*t),2)*(.6+t*.42)+.032*Sn(wn*2*t):n==="water"?.13*wi(Sn(2*wn*t),2)*(1-.38*t):n==="leaf"?.095*wi(Sn(wn*t),3)*t:n==="ice"?(e?.13:.18)*(i(0,.26,.47)+i(.47,.75,1)):n==="petal"?.088*wi(Sn(wn*t),14):0}function qm(n,e,t){if(e.id==="ember"&&e.wing==="fire")return;let{wing:i,tier:r}=e,s=$_[e.id],o=new te(e.ink),a=new te(e.glow),c=new te(e.shadow),l=new te(e.membrane),u=new te(e.light),h=new te(e.accent),d=t?11:20,m=t?[9,9,4]:[15,15,7],[y,x,p]=j_[i],f=new te,w=new z,v=new z;for(let g of["Right wing","Left wing"]){let M=n.root.getObjectByName(g).geometry,T=M.getAttribute("position"),E=M.getAttribute("color"),_=0;for(let[S,A]of m.entries())for(let C of[!0,!1]){for(let L=0;L<=A;L++){let D=L/A,N=4*D*(1-D),I=Rc(0,J_(i,S,D)),B=(1-.8*wi(1-D,5))*(1-.77*wi(D,5)),F=S===2?0:y-(S===1&&i==="petal"?.104:0);for(let G=d;G>=0;G--){let O=_+G*(A+1)+L,H=G/d,ee=G*(1-H*I),fe=Math.floor(ee),oe=_+fe*(A+1)+L;if(w.fromBufferAttribute(T,oe),fe<d&&w.lerp(v.fromBufferAttribute(T,oe+A+1),ee-fe),S===0&&i==="volt"&&(w.x-=.338*I*H*H),S===0&&i==="ice"&&(w.x-=.195*I*H*H),w.y-=N*F*wi(ee/d,3),S<2&&(i==="leaf"&&(w.y+=.14*Sn(2*wn*D)*H*H*H,w.z+=Math.sign(w.z)*.074*N*H*H),i==="stone"&&(w.y+=.11*H*H*(Rc(0,4*Cc(D-.5)-1)-1)),i==="ice"&&(w.y-=.119*H*H*Rc(0,1-4*Cc(D-.47)))),T.setXYZ(O,w.x,w.y,w.z),f.copy(o).lerp(l,(.26+.74*B)*(.34+.66*H)),S<2){if(i==="volt")f.lerp(h,.48*B*wi(H,1.5)),f.multiplyScalar(1+.56*B*H),f.lerp(o,en(.72,.795,H));else{if(f.lerp(h,x*B*wi(H,2.8)),i==="leaf"){let se=1-en(0,.111,Cc(D-.56+.295*H));f.lerp(a,se*(.2+.43*H))}i==="ice"&&f.lerp(a,.39*en(.42,.46,D)),i==="stone"&&(f.multiplyScalar(D<.48?.86:1.18),f.lerp(o,.82*en(.68,.76,H)),f.lerp(h,.45*en(.8,.92,H))),f.lerp(a,wi(H,p)*(i==="stone"?.26:.97)),f.multiplyScalar(1+.36*B*H)}if(e.id==="moth"||e.id==="lace"){let se=Math.hypot((D-.5)*1.64,(H-.62)*2.47);if(e.id==="moth")f.lerp(o,1-en(.49,.62,se)),f.lerp(a,1-en(.32,.45,se)),f.lerp(o,1-en(.21,.28,se));else{let Q=Cc(H-.75+.104*Sn(wn*D));f.lerp(a,B*(1-en(.012,.082,Q))),f.lerp(h,1-en(.13,.31,se))}}if(e.id==="solstice"||e.id==="dawn"){let se=e.id==="solstice",Q=en(.3,.84,H+.14*Sn(3*wn*D));f.lerp(se?u:h,Q*B),f.lerp(se?h:a,en(.77,.91,H)),f.lerp(a,en(.92,.98,H))}C||f.multiplyScalar(.9)}else f.multiplyScalar(.76);E.setXYZ(O,f.r,f.g,f.b)}}_+=(d+1)*(A+1)}for(let S=_;S<T.count;S++){let A=en(.23,.84,E.getX(S));if(f.copy(o).lerp(c,(.16+.76*A)*(i==="volt"?.074:1)),f.lerp(u,wi(A,3)*(i==="volt"?.04:.36)),r>=3){let C=en(.84,1.4,T.getY(S));f.lerp(a,C*C*A*(r===4?.88:.53))}E.setXYZ(S,f.r,f.g,f.b)}for(let S=0;S<T.count;S++){let A=T.getX(S),C=T.getY(S),L=en(1.16,2.9,-A);if(i==="volt"&&T.setXY(S,A-.055*L,C+.42*L-.18*Sn(wn*L)),i==="dark"&&T.setXY(S,A-.035*L,C+.102*L),i==="smoke"&&T.setXY(S,A+.046*L,C+.21*L+.13*Sn(wn*L)),i==="water"&&T.setXY(S,A-.105*L,C+.173*L-.038*Sn(2*wn*L)),i==="leaf"&&T.setXY(S,A+.026*L,C+.172*L+.155*Sn(wn*L)),i==="petal"&&T.setXY(S,A+.184*L,C+.505*L+.14*Sn(wn*L)),i==="stone"&&T.setXY(S,A+.211*L,C+.399*L+.132*Xm(L*2,2-L*2)),i==="ice"&&T.setXY(S,A-.065*L,C+.39*L-.105*Sn(wn*L)),s){let D=T.getX(S),N=T.getY(S),I=en(.35,2.54,-D);T.setXY(S,D+s[0]*I,N+s[1]*I+s[2]*Sn(wn*I))}}M.computeVertexNormals(),M.computeBoundingSphere(),T.needsUpdate=E.needsUpdate=!0}}var Sn,wn,Rc,Xm,wi,Cc,en,j_,$_,Zm=Ve(()=>{ie();on();({sin:Sn,PI:wn,max:Rc,min:Xm,pow:wi,abs:Cc}=Math),en=(n,e,t)=>to.smoothstep(t,n,e);j_={fire:[0,.8,12],smoke:[.146,.42,12],dark:[.095,.24,12],volt:[.265,0,0],water:[.015,.65,7],leaf:[.443,.52,16],stone:[.375,.16,15],ice:[.39,.37,6],petal:[.642,.44,5]},$_={moth:[.52,.68,.04],lace:[.11,.29,0],hook:[.19,.58,-.38],dawn:[.64,.73,.15],glass:[.54,.735,-.04],nettle:[.44,.41,0],amber:[.21,.17,.34],thimble:[.21,.17,.34],solstice:[.43,.51,.16]}});function Qm(n,e,t,i,r,s){let o=[],a=[],c=[];for(let h=0;h<=e;h++){let[d,m,y]=r(h);for(let x=0;x<t;x++){let p=hf(2*da*x/t),f=ai(2*da*x/t),w=d.clone().addScaledVector(m,p).addScaledVector(y,f);if(o.push(...w.toArray()),a.push(...s(h/e,p,f).toArray()),h<e){let v=h*t+x,g=h*t+(x+1)%t;c.push(v,v+t,g,g,v+t,g+t)}}if(h===0||h===e){let x=(e+1)*t+(h?1:0);for(let p=0;p<t;p++){let f=h*t+p,w=h*t+(p+1)%t;h?c.push(x,w,f):c.push(x,f,w)}}}for(let h of[0,e])o.push(...r(h)[0].toArray()),a.push(...s(h/e,0,0).toArray());let l=new gt;l.setAttribute("position",new Je(o,3)),l.setAttribute("color",new Je(a,3)),l.setIndex(c),l.computeVertexNormals();let u=new Ke(l,i);return u.name=n,u}function Lc(n,e,t,i,r,s=!1){let o=new Nt(e.map(([l,u,h])=>ho(l,u,h))),a=new Nt(e.map(([,,,l,u])=>ho(l,u,0)),!1,"catmullrom",.35),c=(e.length-1)*(t?2:4);return Qm(n,c,t?12:24,i,l=>{let u=l/c,h=o.getTangent(u),d=a.getPoint(u),m=ho(h.y,-h.x,0).normalize(),y=m.clone().cross(h).normalize(),x=s?.033*Zn((u-.1)*7)*Zn((.76-u)*7)*(1-hf(54*u-1)):0;return d.x+=x,d.y+=x*.63,[o.getPoint(u).addScaledVector(m,x),m.multiplyScalar(uf(.002,d.x)),y.multiplyScalar(uf(.002,d.y))]},r)}function tb(n,e){let t=new te(2179991).lerp(new te(n.shadow),.2),i=new te(3727103).lerp(new te(n.glow),.52);n.element==="smoke"&&(t.lerp(new te(n.shadow),.85),i.lerp(new te(n.accent),.78));let r=new te(16056319),s=Ym(),o=(u,h)=>{let d=Zn(1-Math.abs(h+.11*ai(8*u))**1.8);return t.clone().lerp(i,Zn(d*1.85)).lerp(r,Zn((d-.64)*4)*ai(da*u)).lerp(i,.45*Zn((u-.69)*4))},a=Lc("Ghost light",[[-.1,.02,.025,.025,.022],[.035,.21,.105,.21,.21],[.26,.44,.08,.31,.3],[.4,.72,.02,.308,.377],[.37,.97,-.09,.25,.31],[.168,1.21,-.136,.199,.233],[.065,1.472,-.079,.141,.173],[.14,1.726,.048,.092,.113],[.31,1.881,.099,.047,.05],[.51,1.969,.1,.003,.003]],e,s,o),c=Lc("Ghost ribbon",[[0,.23,.088,.096,.09],[-.235,.404,.035,.157,.159],[-.41,.677,-.035,.129,.12],[-.394,.892,-.079,.099,.131],[-.294,1.085,-.082,.065,.077],[-.248,1.305,-.087,.04,.048],[-.359,1.536,-.126,.003,.003]],e,s,o),l=Lc("Ghost curl",[[.26,.582,.014,.109,.091],[.534,.738,.044,.138,.153],[.753,.937,.085,.075,.09],[.822,1.128,.112,.044,.051],[.808,1.274,.117,.003,.003]],e,s,o);return a.add(c,l),a}function nb(n,e){let t=new te(4602207).lerp(new te(n.shadow),.52),i=new te(14671861).lerp(new te(n.glow),.23),r=new te(9866154).lerp(new te(n.light),.38),s=new te(n.accent);return Lc("Billowing smoke",[[-.11,.024,.01,.04,.032],[.019,.2,.136,.204,.227],[.279,.405,.13,.183,.203],[.478,.718,.07,.209,.25],[.576,1.119,-.06,.254,.286],[.417,1.457,-.154,.257,.31],[.09,1.593,-.168,.243,.308],[-.228,1.536,-.108,.207,.245],[-.443,1.337,.018,.147,.214],[-.464,1.038,.17,.125,.179],[-.298,.839,.213,.114,.132],[-.064,.86,.191,.083,.092],[.043,1.04,.135,.051,.057],[.004,1.169,.086,.029,.037],[-.117,1.242,.068,.003,.003]],e,new Wt({vertexColors:!0,side:ft,roughness:.84}),(o,a)=>t.clone().lerp(r,Zn(.15+o+.36*a)).lerp(i,Zn(1.49*a-.45)*Zn(5*o)).lerp(s,.85*Zn(1-o*3.6)),!0)}function ib(n,e){let t=[[-.145,.041,-.089,.023,.043,.031],[-.213,.342,.245,.188,.106,.197],[-.057,.715,.882,1.245,-.035,.251],[-.59,.648,.213,1.145,.03,.244],[.025,1.305,.464,1.515,.149,.196],[.692,2.016,.7,2.019,.092,.003]],i=new te(14970880).lerp(new te(n.ink),.33),r=new te(16759296).lerp(new te(n.accent),.17);n.element==="dark"&&(i.lerp(new te(n.shadow),.86),r.lerp(new te(n.accent),.94));let s=new te(16776148),o=new te(16776620).lerp(new te(n.glow),.21);return Qm("Thunderbolt",t.length-1,e?16:32,Ym(),a=>{let[c,l,u,h,d,m]=t[a];return[ho((c+u)*.5,(l+h)*.5,d),ho((u-c)*.5,(h-l)*.5,0),ho(0,0,m)]},(a,c,l)=>i.clone().lerp(r,Zn(l*l*2.7)).lerp(o,Zn((l*l-.55)*5)).lerp(s,.42*Zn(a*3-2)))}function Jm(n,e,t){if(e.tip==="fire")return()=>{};let i=n.fire.parent;for(let o of[...i.children])o!==n.fire&&i.remove(o);let r=e.tip==="dark"?tb(e,t):e.tip==="volt"?ib(e,t):nb(e,t);i.add(r);function s(o,a,c){let l=2*da*c,u=o==="strike"?ai(da*c)**2:0,h=e.tip==="volt",d=e.tip==="dark",m=h?.042*eb(ai(3*l),8):d?.043*ai(2*l):.048*ai(l);i.scale.set(1-m*.56+u*.07,1+m+u*.092,1+m),r.rotation.set(.043*hf(l),.068*ai(l),h?.019*ai(l*4):.06*ai(l)),d&&(r.children[0].rotation.z=.095*ai(2*l),r.children[1].rotation.z=.052*ai(3*l))}return s("idle",0,0),s}var da,ai,hf,uf,K_,eb,Zn,ho,Ym,jm=Ve(()=>{ie();on();({PI:da,sin:ai,cos:hf,max:uf,min:K_,pow:eb}=Math),Zn=n=>K_(1,uf(0,n)),ho=(n,e,t)=>new z(n,e,t);Ym=()=>new Xn({vertexColors:!0,side:ft,toneMapped:!1})});function sb(n,e,t,i,r,s){let o=i==="stone"||i==="ice",a=i==="leaf",c=(e.length-1)*(o?1:t?2:4),l=o?6:t?12:20,u=new Nt(e.map(([f,w,v])=>ff(f,w,v))),h=new Nt(e.map(([,,,f,w])=>ff(f,w,0)),!1,"catmullrom",.34),d=[],m=[],y=[];for(let f=0;f<=c;f++){let w=f/c,v=u.getPoint(w),g=u.getTangent(w),b=ff(g.y,-g.x,0).normalize(),M=b.clone().cross(g).normalize(),T=h.getPoint(w);for(let E=0;E<l;E++){let _=ma*2*E/l+(o?.36:0),S=o?pa(_):$m(pa(_))*Vi(pa(_))**1.35,A=$m(cr(_))*Math.sqrt(Pc(0,1-S*S)),C=a?1-.56*Vi(S)+.15*At(1-Vi(S)*8):1,L=v.clone().addScaledVector(b,S*Pc(.002,T.x)).addScaledVector(M,A*Pc(.002,T.y)*C);d.push(...L.toArray()),m.push(...r(w,S,A).toArray());let D=f*l+E,N=f*l+(E+1)%l;f<c&&y.push(D,D+l,N,N,D+l,N+l),f===0&&y.push((c+1)*l,D,N),f===c&&y.push((c+1)*l+1,N,D)}}for(let f of[0,1])d.push(...u.getPoint(f).toArray()),m.push(...r(f,0,0).toArray());let x=new gt;x.setAttribute("position",new Je(d,3)),x.setAttribute("color",new Je(m,3)),x.setIndex(y),x.computeVertexNormals();let p=new Ke(x,s);return p.name=n,p}function ob(n,e,t){let i=new Pt;i.name="Fin cluster";let r=n==="stone",s=n==="ice",o=n==="water",a=new Wt({vertexColors:!0,flatShading:r||s,roughness:r?.69:s?.26:.48,side:ft}),c=Qn(e.shadow),l=Qn(e.light),u=Qn(e.main),h=Qn(e.glow),d=Qn(e.accent),m=Qn("#fffcef");function y(f,w,v,g=n){i.add(sb(f,w,t,g,v,a))}let x=(f,w,v)=>c.clone().lerp(d,At(.1+1.24*f+.3*v*v)).lerp(h,At(2.4*f-1.22+.27*w)),p=(f,w,v)=>d.clone().lerp(h,At(.21+.5*v*v+.12*w)).lerp(m,At(3*f-2.2));if(e.id==="dew"){for(let f of[-1,1])y("Cupped leaf "+f,[[-.1,.03,.05,.05,.05],[f*.18,.21,.09,.16,.15],[f*.49,.38,.11,.154,.165],[f*.71,.75,.07,.004,.004]],w=>c.clone().lerp(Qn(e.horn),w),"leaf");y("Dewdrop",[[0,.19,.08,.06,.06],[.05,.4,.11,.34,.34],[.1,.8,.08,.48,.48],[.127,1.18,0,.35,.35],[.18,1.51,-.03,.164,.164],[.33,1.89,-.04,.006,.006]],p)}else if(e.id==="thimble"){y("Burr",[[-.1,.04,.06,.06,.06],[.03,.4,.05,.46,.45],[.11,.87,.02,.57,.54],[.17,1.45,-.06,.36,.35],[.2,1.64,-.1,.05,.05]],f=>c.clone().lerp(l,f),"petal");for(let f of[-1,1])for(let w=0;w<3;w++){let v=.4+w*.35,g=.1+f*(.36-.03*w*w);y("Burr thorn "+f+" "+w,[[g,v,.04,.16,.19],[g+.17*f,v+.19,.06,.13,.16],[g+.41*f,v+.44,.035,.003,.003]],x)}}else if(e.id==="bell")y("Ice stem",[[-.09,.02,.02,.075,.06],[-.22,.54,.1,.105,.1],[-.33,1.35,.12,.09,.095],[-.1,1.78,.02,.084,.086],[.35,1.77,.02,.071,.067],[.476,1.4,0,.061,.065]],p),y("Bell cup",[[.47,1.54,0,.058,.05],[.47,1.38,.02,.28,.25],[.47,.98,.05,.307,.29],[.47,.76,.07,.489,.43],[.47,.69,.07,.46,.41]],x),y("Bell clapper",[[.47,.74,.07,.1,.1],[.47,.57,.07,.137,.125],[.47,.43,.07,.015,.015]],p);else if(e.id==="hook"||e.id==="lace"){let f=e.id==="hook";y(f?"Scythe":"Moon arc",[[-.08,.035,.04,.08,.09],[-.28,.4,.08,.214,.244],[-.46,.972,.05,.216,.213],[-.248,1.58,-.04,.197,.161],[.31,1.822,-.106,.151,.147],[.784,1.56,-.11,.088,.083],[.881,1.169,-.1,.003,.003]],x,"petal"),f?y("Hook barb",[[-.237,.423,.047,.136,.15],[.145,.503,.071,.122,.13],[.484,.752,.05,.003,.003]],p):y("Moonstone",[[.16,1.81,-.079,.03,.035],[.16,1.29,-.067,.029,.031],[.16,1.02,-.05,.246,.23],[.16,.709,.007,.003,.003]],p,"ice")}else if(e.id==="fox")for(let f of[0,-1,1]){let w=f?.73:1;y("Fox plume "+f,[[-.068,.032,.034,.054,.083],[.38*f,.52*w,.04,.17,.167],[.11+.57*f,1.07*w,.13,.23,.21],[.21+.71*f,1.47*w,.03,.126,.112],[.13+.72*f,1.89*w,-.07,.003,.003]],(v,g,b)=>c.clone().lerp(u,At(3*v)).lerp(p(v,g,b),At(8*v-3.15)))}else if(e.id==="amber"){y("Amber shield",[[-.11,.052,.046,.076,.067],[.01,.39,.024,.406,.267],[.08,.941,.013,.834,.41],[.13,1.561,-.073,.74,.324],[.16,1.786,-.069,.277,.138],[.176,1.883,-.081,.002,.002]],(f,w,v)=>c.clone().lerp(Qn("#ff9019"),At(.14+f+.44*v*v)).lerp(h,At(f*1.6-.86)));for(let f of[-1,1])y("Resin vein "+f,[[.08,.56,f*.298,.058,.067],[.08,.951,f*.359,.272,.077],[.13,1.288,f*.323,.04,.038]],x)}else if(e.id==="rime")for(let f of[-1,1]){let w=f>0?.25:0;y("Frost fang "+f,[[-.07,.04,.05,.072,.072],[f*.22,.44,.1,.274,.25],[f*.42,.9,.11,.239,.21],[f*.48,1.4+w,.01,.141,.138],[f*.28,1.78+w,-.12,.003,.003]],p)}else if(e.id==="dawn")for(let f of[0,-1,1,-2,2]){let w=Vi(f),v=1-.12*w*w;y("Sun plume "+f,[[-.06,.03,.03,.065,.061],[f*.2,.468*v,.08,.162,.14],[.045+f*.347,1.116*v,.05+w*.081,.23,.14],[.115+f*.401,1.583*v,.02,.167,.094],[.08+f*.461,2.013*v,-.08,.004,.004]],x,"leaf")}else if(e.id==="solstice"){let f=Qn("#ffad18"),w=Qn("#bbffff");for(let v=0;v<8;v++){let g=v*ma/4,b=v%2?.79:1.01,M=(T,E)=>[.05+b*T*cr(g),1.04-b*T*pa(g),.028,E,E*.84];y("Ice ray "+v,v?[M(.22,.105),M(.56,.154),M(1,.004)]:[M(.22,.105),M(.56,.154),[-.081,.036,.028,.071,.061]],(T,E,_)=>l.clone().lerp(w,At(.23+1.3*T+.17*_*_)))}y("Sun disc",[[.05,.523,.03,.063,.043],[.05,.712,.03,.39,.244],[.05,1.04,.03,.546,.319],[.05,1.37,.03,.39,.244],[.05,1.56,.03,.063,.043]],(v,g,b)=>f.clone().lerp(h,At(1.53*b*b-.5)).multiplyScalar(1.32),"petal")}else if(r||s){let f=c.clone().lerp(u,.22),w=s?Qn("#54f1ff").lerp(h,.21):l.clone().lerp(d,.25),v=(g,b,M)=>{let T=s?At((g-.36)*1.85):.42*g+.18;return f.clone().lerp(u,At(g*3)).lerp(w,T).lerp(s?m:d,At((g-.69)*4)*.75).multiplyScalar(s?1.24+.53*Vi(M)-.32*b:.78+.24*Vi(M)+.14*b)};if(s){y("Glacier peak",[[-.1,.056,.07,.074,.074],[.039,.343,.09,.218,.224],[.116,.827,.012,.277,.298],[.163,1.48,-.075,.197,.216],[.26,2.06,-.135,.004,.005]],v);for(let g of[-1,1]){let b=g>0?.17:0;y("Frost shard "+g,[[.01,.232,.073,.078,.071],[.084+g*.16,.49,.113,.181,.19],[.12+g*.5,.987+b,.128,.168,.19],[.12+g*.78,1.415+b,.053,.003,.003]],v)}y("Frost heart",[[.035,.273,.13,.1,.1],[.091,.592,.31,.19,.166],[.103,.835,.381,.126,.12],[.119,1.17,.512,.004,.004]],v)}else{y("Stone maul",[[-.117,.043,.028,.052,.057],[.024,.228,.125,.212,.207],[.113,.525,.104,.416,.391],[.145,.956,.008,.66,.517],[.169,1.336,-.046,.496,.444],[.095,1.607,-.052,.245,.214]],v);for(let g of[-1,1]){let b=g>0?.14:0;y("Basalt tooth "+g,[[.124,.422,.041,.111,.094],[.122+g*.393,.635,.085,.275,.273],[.122+g*.543,.96+b,.132,.358,.349],[.117+g*.53,1.285+b,.108,.246,.225]],v)}}}else if(o){let f=Qn("#89ffff").lerp(h,.26),w=u.clone().lerp(Qn("#05afdd"),.57),v=(g,b,M)=>c.clone().lerp(w,At((g-.03)*2.3)).lerp(f,At(g*.44+.28*Vi(M)+.18*b)).lerp(m,.67*At((Vi(b)-.83)*6)*At(g*3)).multiplyScalar(1.16+.76*g);y("Wave crest",[[-.11,.043,.04,.048,.051],[.084,.247,.111,.197,.214],[.39,.54,.113,.244,.201],[.55,.975,.068,.263,.2],[.52,1.417,-.065,.21,.135],[.66,1.745,-.136,.129,.087],[.913,1.963,-.171,.003,.003]],v),y("Wave trough",[[.029,.157,.09,.093,.077],[-.266,.39,.114,.161,.152],[-.536,.648,.076,.197,.17],[-.679,.938,-.018,.134,.107],[-.673,1.191,-.091,.004,.004]],v),y("Wave fold",[[.066,.176,.134,.065,.063],[.176,.502,.297,.166,.122],[.082,.867,.329,.204,.145],[-.148,1.23,.301,.16,.131],[-.225,1.613,.204,.003,.003]],v)}else if(n==="leaf"){let f=l.clone().lerp(d,.3),w=f.clone().lerp(m,.46),v=(g,b)=>{let M=At(1-Vi(b)*8),T=At(1-Vi(4*(g-.17*b*b)-Math.round(4*(g-.17*b*b)))*7);return c.clone().lerp(u,At(.22+g*1.32)).lerp(f,At(.91*g+.24*b)).lerp(w,(M*.78+T*.29*(1-M))*cr(ma*g)).multiplyScalar(1.18)};y("Spring leaf",[[-.11,.051,.031,.063,.056],[.056,.26,.119,.183,.208],[.208,.694,.02,.35,.23],[.304,1.107,-.102,.417,.267],[.391,1.486,-.141,.266,.17],[.471,1.796,-.135,.104,.078],[.573,1.948,-.095,.003,.003]],v),y("Left leaf",[[.004,.195,.071,.068,.064],[-.22,.439,.114,.23,.156],[-.479,.735,.122,.258,.153],[-.643,1.05,.029,.131,.091],[-.765,1.322,-.041,.003,.003]],v),y("Low leaf",[[.031,.192,.135,.09,.089],[.29,.408,.308,.186,.132],[.602,.568,.355,.212,.14],[.891,.745,.305,.092,.073],[1.068,.896,.182,.003,.003]],v)}else{let f=u.clone().lerp(d,.95),w=d.clone().lerp(h,.56),v=(g,b)=>c.clone().lerp(f,At(2*g)).lerp(w,At(.67*g+.18*b)).lerp(m,At(5*(g-.78))*.83);y("Heart bud",[[-.107,.044,.041,.062,.065],[.025,.238,.118,.171,.206],[.106,.621,.063,.33,.3],[.149,1.09,.012,.36,.346],[.193,1.515,-.038,.244,.274],[.17,1.798,-.075,.006,.006]],(g,b)=>v(g,b,0).lerp(h,At(g-.39)*.96));for(let g of[-1,1])y("High petal "+g,[[.026,.227,.088,.133,.123],[.1+g*.245,.595,.071,.285,.267],[.131+g*.44,.946,.026,.256,.291],[.141+g*.552,1.241,.02,.132,.132],[.101+g*.786,1.477,-.069,.005,.005]],v),y("Open petal "+g,[[.051,.277,.153,.036,.042],[.104+g*.17,.521,.299,.179,.161],[.11+g*.44,.619,.448,.184,.152],[.107+g*.728,.67,.461,.105,.089],[.128+g*.938,.738,.325,.004,.004]],v)}return i}function Km(n,e,t){let i=n.fire.parent;for(let a of[...i.children])a!==n.fire&&i.remove(a);let r=e.tip,s=ob(r,e,t);i.add(s);function o(a,c,l){let u=l*2*ma,h=a==="strike"?cr(l*ma)**2:0,d=r==="stone"||r==="ice"||e.id==="bell"||e.id==="lace";i.scale.set(1,1,1),s.rotation.set(.031*cr(2*u),.043*cr(u),d?.055*cr(u)+h*.094:.069*cr(u)),d||s.children.forEach((m,y)=>{let x=y%2?-1:1;m.rotation.z=(y?x:0)*(.072*cr(2*u+y*.63)-.106*h),m.rotation.x=.047*pa(u+y)})}return o("idle",0,0),o}var ma,pa,cr,Vi,Pc,rb,$m,At,ff,Qn,e0=Ve(()=>{ie();on();({PI:ma,cos:pa,sin:cr,abs:Vi,max:Pc,min:rb,sign:$m}=Math),At=n=>rb(1,Pc(0,n)),ff=(n,e,t)=>new z(n,e,t),Qn=n=>new te(n)});function o0(n,e,t){let i=[],r=[],s=[];function o(c,l,u,h,d){let m=i.length/3;for(let y=0;y<=u;y++)for(let x=0;x<l;x++){let[p,f]=h(y,x*2*ab/l);if(i.push(p.x-e[0],p.y-e[1],c*p.z-e[2]),r.push(f.r,f.g,f.b),!y)continue;let w=m+y*l+x,v=m+y*l+(x+1)%l;c>0?s.push(w-l,v-l,v,v,w,w-l):s.push(w-l,w,v,v,v-l,w-l)}if(d){let y=m+(d==="end"?l*u:0);for(let x=1;x<l-1;x++)d==="end"==c>0?s.push(y,y+x,y+x+1):s.push(y,y+x+1,y+x)}}function a(c){let l=new gt;l.setAttribute("position",new Je(i,3)),l.setAttribute("color",new Je(r,3)),l.setIndex(s),l.computeVertexNormals();let u=new Ke(l,t);u.name=c,n.add(u)}return{loft:o,finish:a}}function l0(n,e,t){let i=e.tier;if(i===0)return s0;let r=n.root,s=r.getObjectByName("Head"),o=new Wt({vertexColors:!0,roughness:.38,metalness:.1,side:ft}),a=o0(s,[1.69,3.55,0],o),c=i===4,l=!c&&(e.element==="smoke"||e.element==="dark"),u=E=>new te(E),h=u(l?"#94c6de":c?"#ffba35":"#e48e47"),d=u(l?"#efffff":c?"#fff1a1":"#ffe5a7"),m=u(l?"#324868":c?"#9f4110":"#7d341b"),y=u(e.ink),x=u(e.shadow),p=u(e.glow),f=li(x,y,e.element==="volt"?.95:.35).multiplyScalar(.57),w=t?10:16,v=[[-.154,.192,m],[-.133,.255,m],[-.109,.263,d],[-.086,.253,h],[.096,.219,h],[.118,.222,d],[.143,.199,m],[.155,.154,m]],g=ci(-.843,.279,.46).normalize(),b=ci(0,0,1).cross(g).normalize(),M=g.clone().cross(b);for(let E of[-1,1])a.loft(E,w,v.length-1,(_,S)=>{let[A,C,L]=v[_],D=i===1&&(_===3||_===4)?u(e.horn).g<.1?p:f:L;return[ci(1.543,4.51,.651).addScaledVector(g,A).addScaledVector(b,C*Tn(S)).addScaledVector(M,C*us(S)),Ic(D,.81-.19*Tn(S))]});function T(E,_,S){let A=i0(_.map(([G,O,H])=>ci(G,O,H))),C=i0(_.map(([,,,G,O])=>ci(G,O??G,0))),L=t?8:14,D=(_.length-1)*(t?2:4),N=ci(0,0,1),I=ci(0,0,0),B,F;a.loft(E,L,D,(G,O)=>{let H=G/D;if(!O){let ee=A.getTangent(H);I.crossVectors(N,ee).normalize(),N.crossVectors(ee,I).normalize(),F=A.getPoint(H),B=C.getPoint(H)}return[F.clone().addScaledVector(I,ui(.001,B.x)*Tn(O)).addScaledVector(N,ui(.001,B.y)*us(O)),S(H,O)]},"end")}if(i>=2){let E=u(e.horn),_=li(x,u(e.main),.47),S=li(u(e.accent),p,.26),A=c?[[2.335,4.397,0,.17,.26],[2.248,4.621,0,.256,.272],...r0[e.element].crest]:[[2.284,4.366,0,.192,.212],[2.139,4.611,0,.215,.205],[1.936,4.914,0,.185,.167],[1.634,5.087,0,.119,.088],[1.455,5.335,0,.002,.002]];T(1,A,(C,L)=>{let D=Tn(L),N=c?li(h,d,C*.8):li(_,S,C*1.3);return li(N,c?m:E,c?kc(D*.6+.04):C*C)})}if(c){for(let C of[-1,1])T(C,[[2.421,4.372,.058,.105,.155],[2.289,4.523,.312,.176,.147],[2.035,4.686,.521,.163,.132],...r0[e.element].guard],(L,D)=>li(li(h,d,L),m,.58*ui(0,Tn(D))));let E=ci(.787,.617,0).normalize(),_=ci(-E.y,E.x,0),S=u(e.element==="fire"?"#e52b24":e.element==="volt"?"#176bde":e.element==="dark"?"#10b3ee":"#9b69e0"),A=[[1,0,m],[1,.058,h],[.93,.084,d],[.76,.083,h],[.71,.071,m],[.66,.081,Ic(S,.39)],[.37,.147,S],[.006,.164,li(S,p,.28)]];a.loft(1,8,A.length-1,(C,L)=>{let[D,N,I]=A[C],B=D*(.88+.12*Tn(4*L)),F=ci(2.456,4.548,0).addScaledVector(E,N+.115*ui(0,Tn(L))*D+.017).addScaledVector(_,.306*B*Tn(L));return F.z+=.249*B*us(L),[F,C<5?I:li(I,d,ui(0,Tn(L-.53))**6*.5)]},"end")}if(a.finish("Horn bands and crest"),i>=3)for(let E of[-1,1]){let _=r.getObjectByName(E>0?"Front R upper":"Front L upper"),S=o0(_,[0,0,0],o),A=li(h,m,.27),C=[[.002,1,A],[.14,1,h],[.24,1,d],[.29,1,A],[.32,.978,f],[.52,.982,li(f,x,e.element==="volt"?.034:.16)],[.73,1,f],[.765,.99,y],[.787,1.025,m],[.82,1.034,d],[.91,1.04,h],[.936,1.035,d],[.978,.99,m],[1,.83,m]];if(S.loft(E,t?16:28,C.length-1,(L,D)=>{let[N,I,B]=C[L],F=Tn(D),G=us(D),O=1.46+.692*n0(ui(0,1-t0(F)),1.3)*ui(0,G)-.82*ui(0,-G),H=N*O,ee=.602*F*us(H)*I,fe=.561*Tn(H)*I,oe=.533*G*us(H)*I;return[ci(ee-.038-.061*ui(0,-Tn(H)),fe+.033+ee*.075,oe+.044-.051*Tn(H)),Ic(B,.9+.15*Tn(H)+.1*F)]},"start"),c){let L=[[0,.72,f],[.18,.97,f],[.31,1,m],[.4,1.015,h],[.7,1.02,h],[.82,1.023,d],[.91,1,m],[1,.79,f]];S.loft(E,t?20:32,L.length-1,(D,N)=>{let[I,B,F]=L[D],G=Tn(N),O=us(N),H=n0(ui(0,1-t0(G)),1.26)*ui(O,0),ee=.114+.062*G-(.279+.442*H)*I,fe=kc((-ee-.07)*2),oe=kc(1.26+a0(0,O)*.58),se=B*oe,Q=(.549-.074*fe*fe)*G*se-(E>0?.276:.059)*fe,K=(.497-.106*fe*fe)*O*se+.027+.094*fe;return[ci(Q,ee,K),Ic(F,.75+.21*O+.13*G)]})}S.finish("Shoulder scale "+(E>0?"R":"L"))}return s0}var us,Tn,ab,t0,ui,a0,n0,kc,li,Ic,ci,i0,r0,s0,c0=Ve(()=>{ie();on();({sin:us,cos:Tn,PI:ab,abs:t0,max:ui,min:a0,pow:n0}=Math),kc=n=>a0(1,ui(0,n)),li=(n,e,t)=>n.clone().lerp(e,kc(t)),Ic=(n,e)=>n.clone().multiplyScalar(e),ci=(n,e,t)=>new z(n,e,t),i0=n=>new Nt(n,!1,"catmullrom",.45),r0={fire:{crest:[[2.038,4.977,0,.253,.187],[1.745,5.286,0,.148,.099],[1.663,5.644,0,.002]],guard:[[1.689,4.925,.729,.152,.094],[1.379,5.107,.869,.085,.056],[1.153,5.361,.96,.002]]},smoke:{crest:[[2.017,4.954,0,.248,.179],[1.918,5.305,0,.156,.107],[2.057,5.628,0,.002]],guard:[[1.661,4.866,.647,.155,.106],[1.366,5.096,.68,.094,.062],[1.29,5.387,.675,.002]]},dark:{crest:[[1.977,4.935,0,.203,.189],[1.814,5.176,0,.138,.109],[1.875,5.439,0,.002]],guard:[[1.739,4.924,.81,.173,.117],[1.607,5.254,.922,.102,.075],[1.66,5.594,.812,.002]]},volt:{crest:[[2.026,4.923,0,.219,.182],[1.69,5.193,0,.138,.101],[1.207,5.605,0,.002]],guard:[[1.667,4.96,.667,.138,.087],[1.303,5.111,.787,.081,.059],[.796,5.271,.931,.002]]}},s0=(n,e,t)=>{}});function u0(n,e){let t=h=>n.getObjectByName(h),i=t("Head"),r=t("Jaw"),s=t("Tail swivel"),o=t("Wick"),a=t("Right wing"),c=t("Left wing"),l=[t("Left eyelid"),t("Right eyelid")],[,...u]=lb[e];return u.push(ub),(h,d)=>{if(d<=0||d>=1)return;let m=d*100,y=cb,x=0;for(;u[x][0]<m;)y=u[x++];let p=u[x],f=(m-y[0])/(p[0]-y[0]),w=f*f*(3-2*f),v=h==="idle",M=v?1:h==="strike"?.42*Math.max(0,1-d/.43):h==="flight"?.3:.24,T=A=>(y[A]+(p[A]-y[A])*w)*hb*M;if(i.rotation.z+=T(1),i.rotation.y-=T(2),i.rotation.x+=T(3),v){r.rotation.z-=T(4);let A=(y[8]??0)*(1-w)+(p[8]??0)*w;for(let C of l)C.scale.y*=1-A}let E=T(5),_=T(6);a.rotation.y+=E,c.rotation.y-=_,a.rotation.z-=E*.35,c.rotation.z-=_*.35;let S=T(7);s.rotation.y+=S,o.rotation.x+=S*.39}}var lb,cb,ub,hb,h0=Ve(()=>{ie();lb={ember:["Lifts its chin for two little puffs of heat.",[16,-6,4,0,0,1,1,-5],[28,9,6,1,9,13,13,7],[40,0,6,1,0,5,5,4],[49,6,5,0,6,10,10,8],[70,1,2,0,0,0,0,-3]],brook:["Tests the current with one wing, then the other.",[21,-5,9,6,0,18,2,-7],[41,-8,0,0,0,6,5,1],[63,-4,-9,-6,0,2,18,9],[84,3,-3,-1,0,2,2,-2]],fern:["Bows its heavy head and closes its eyes.",[17,3,0,0,0,3,3,0],[50,-14,4,3,0,0,0,-4,.96],[65,-14,4,3,0,0,0,-2,.96],[88,-2,1,0,0,0,0,1]],voltclaw:["Spots a spark and snaps its gaze after it.",[14,-4,-12,-3,0,2,7,6],[24,-4,-12,-3,0,2,7,8,.27],[35,8,16,4,2,16,4,-10],[51,5,13,1,0,6,1,-4],[72,2,10,0,0,1,1,2]],ashdrift:["Fans a lazy curl of smoke with both wings.",[27,3,3,-3,0,17,14,-4],[43,5,9,-4,2,21,21,2],[67,-2,6,1,0,5,9,11],[87,-3,1,2,0,0,1,4]],cinderwing:["Stokes the coals with two strong wingbeats.",[17,1,3,0,0,21,21,-5],[33,-6,4,0,0,1,1,5],[48,4,3,0,3,23,23,-7],[64,-4,2,0,0,1,1,7],[80,2,0,0,0,3,3,0]],duskfire:["Raises one wing and opens its jaws for a breath of fire.",[23,-4,13,-6,0,19,3,-7],[39,-4,15,-5,0,20,2,-4,.42],[58,6,4,1,10,5,10,10],[77,-1,0,0,0,1,4,4]],nightveil:["Turns slowly toward a sound and narrows its eyes.",[29,2,14,7,0,3,0,-5],[51,3,17,8,0,2,2,-7,.52],[64,0,16,2,0,1,2,-3,.45],[83,-2,9,-2,0,0,0,2]],wraith:["Sways from horn to tail like a wisp of mist.",[22,4,-7,8,0,4,12,-9],[43,7,4,3,0,11,11,-3],[70,-4,12,-8,0,13,3,10],[87,-3,3,-3,0,5,1,6]],sunburst:["Opens its wings wide and drinks in the sun.",[18,-4,2,0,0,0,0,4],[37,9,-3,1,5,23,23,-3],[58,12,-3,1,3,21,21,-7,.89],[83,3,0,0,0,4,4,4]],tempest:["Raises one wing to feel a change in the wind.",[14,2,-4,-1,0,3,1,3],[33,4,12,-6,0,22,2,-5],[55,0,15,-5,0,18,3,-8],[74,-3,5,0,0,6,0,5]],nightbolt:["Lowers its head, then flicks its tail twice.",[23,-11,5,0,0,5,5,-6,.3],[35,-11,5,0,0,6,6,11,.35],[46,-10,6,0,0,6,6,-9,.25],[58,-9,6,0,0,5,5,10],[82,2,1,0,0,1,1,-1]],brine:["Dips its snout as if tasting the spray.",[21,-11,5,4,5,5,9,-6],[33,-9,6,4,0,5,6,-3],[54,7,10,0,1,11,9,7,.55],[74,3,4,-2,0,3,2,1]],briar:["Guards its flank with a single outstretched wing.",[21,-3,-8,2,0,12,1,4],[42,-9,-11,4,0,23,2,8,.31],[64,-7,-10,4,0,22,2,5],[85,-1,-3,1,0,7,1,-5]],umbra:["Folds both wings into a slow royal bow.",[19,6,0,0,0,22,22,-2],[32,5,1,0,0,23,23,-5],[58,-13,1,0,0,1,1,3,.8],[69,-13,1,0,0,0,0,5,.8],[86,-2,0,0,0,1,1,0]],kite:["Leans into a gust, then banks the other way.",[18,3,9,-7,0,2,17,8],[36,2,11,-6,0,3,16,4],[57,-5,-10,8,0,19,1,-11],[79,2,-3,1,0,4,5,3]],cinder:["Shows its copper plates with a deliberate turn.",[26,3,11,-2,0,8,3,-5],[48,1,16,-4,0,14,3,-8],[64,-5,14,-2,0,8,1,-4,.32],[86,0,2,1,0,2,1,2]],opal:["Traces a crescent with the tip of its nose.",[22,3,-9,-3,0,0,6,4],[48,-10,1,2,0,7,7,0],[72,6,14,5,0,9,1,-7],[88,3,7,1,0,1,0,-4]],thicket:["Dips its horns and tosses them high.",[26,-11,1,0,0,3,3,2],[39,-13,0,0,0,5,5,3,.3],[54,11,-5,-3,2,15,15,-6],[68,4,0,1,0,7,6,1]],aurora:["Unfurls its wings in a wave of northern light.",[21,3,-2,-4,0,4,18,7],[42,8,2,-1,0,18,22,2],[62,6,8,4,0,21,5,-5],[84,-3,3,2,0,5,1,-6]],star:["Tilts its face skyward and follows a falling star.",[21,10,-7,0,0,11,11,1],[38,12,-8,2,0,13,12,3],[58,1,8,4,1,9,4,-4],[74,-10,12,3,0,4,1,-6]],sunroot:["Spreads its leaf wings to catch the morning light.",[29,4,2,0,0,19,19,-5],[42,7,4,1,0,22,22,-4,.58],[61,5,8,6,0,20,18,4,.44],[86,2,1,2,0,3,2,5]],skytide:["Dips and lifts its wings like an incoming tide.",[22,-5,2,-2,0,8,8,-7],[43,4,-1,1,0,15,15,6],[58,-4,2,1,0,4,4,2],[79,6,4,-1,0,21,21,-4]],jade:["Lets its gaze flow one way and its tail the other.",[23,-3,12,2,0,5,2,-9],[44,-7,13,6,0,6,1,-12],[63,-2,-3,-3,0,0,3,5],[82,2,-6,-4,0,1,6,9]],puff:["Puffs three times, lifting its nose higher each time.",[15,3,3,2,4,2,2,-1],[25,-3,4,1,0,0,0,2],[36,5,5,0,7,5,5,-4],[48,-3,5,-1,0,0,0,4],[62,9,6,-3,11,13,13,-6],[79,2,2,0,0,2,2,3]],sprig:["Checks both sides of the path and readies a leap.",[16,-5,14,6,0,8,1,-5],[28,-4,11,3,0,5,2,1],[41,-5,-10,-4,0,1,9,8],[56,-7,0,0,0,11,11,0],[69,3,0,0,0,4,4,-6]],flint:["Tips back its head and gives one sharp snap.",[22,-7,1,0,0,2,2,3],[43,8,6,2,12,10,10,-3],[52,4,6,2,12,9,9,-5],[61,-6,6,0,0,3,3,4],[77,-2,3,0,0,1,1,6]],ribbon:["Twists its head and tail through a figure of eight.",[16,6,9,6,0,9,2,-7],[31,-5,6,-5,0,6,1,4],[46,0,0,0,0,1,1,0],[61,6,-8,-6,0,2,9,8],[77,-5,-6,5,0,1,6,-4]],coral:["Cocks its head to listen, then answers with two notes.",[24,1,11,9,0,4,1,-4],[37,1,11,8,0,5,1,-3],[49,6,4,2,6,6,6,2],[58,2,4,2,0,4,4,3],[72,9,3,0,9,9,9,5]],acorn:["Tucks its chin under the shelter of its horns.",[21,2,6,0,0,6,6,-5],[39,-12,8,-1,0,0,0,4,.5],[66,-12,7,-2,0,0,0,5,.8],[86,-3,2,0,0,1,1,0]],candle:["Watches its flame flicker with a pair of quick head tilts.",[21,3,13,7,0,7,2,6],[35,3,13,-6,0,5,1,-3],[48,4,12,5,0,6,1,4],[62,4,12,-5,0,5,1,-3],[80,-1,8,0,0,2,1,0]],squall:["Flares one wing against a sudden crosswind.",[24,-4,6,0,0,1,2,3],[34,-6,10,7,0,4,23,-9],[47,-4,7,5,0,3,17,-6],[65,2,-3,-3,0,6,3,4]],glacier:["Turns to face the cold and gives a single slow blink.",[31,4,-8,0,0,8,8,6],[47,4,-9,0,0,8,8,4,.98],[58,4,-9,0,0,8,8,2,.98],[72,4,-7,0,0,5,5,-1,.05]],orchid:["Bows to a blossom and fans it with one wing.",[27,-11,9,4,0,3,2,-4],[41,-10,10,3,0,14,2,-6],[54,-9,10,3,0,3,1,-2],[69,-7,8,2,0,17,2,4],[83,-2,4,1,0,5,1,4]],comet:["Draws back, then dives after an imaginary meteor.",[29,8,-4,0,0,4,4,-6],[48,10,-5,-3,0,7,7,-7],[61,-10,8,4,2,22,18,8],[74,-7,6,1,0,6,5,5]],eclipse:["Veils its eyes while the wings slowly meet the light.",[26,1,4,1,0,7,6,-3,.3],[47,5,6,0,0,19,19,5,.96],[67,4,4,0,0,21,21,7,.88],[87,1,1,0,0,4,4,1]],dew:["Bobs twice like a dewdrop on a leaf.",[19,-6,4,1,0,1,1,3],[32,6,5,2,2,8,8,-3],[49,-8,6,3,0,1,1,6],[66,5,6,2,1,6,6,-4],[84,-2,2,0,0,2,2,0]],soot:["Shakes the soot from its muzzle after a sneeze.",[24,7,3,0,5,6,6,-4,.5],[37,-10,2,1,1,15,15,6,.95],[47,-4,11,5,0,7,6,-4],[57,-3,-8,-6,0,5,4,4],[67,0,5,3,0,2,2,-2]],thimble:["Flashes its thorns with a quick turn and a long stare.",[20,-3,16,4,0,11,3,-7],[31,-4,15,2,0,5,2,-6,.25],[60,-4,15,2,0,5,2,-6,.25],[82,-2,3,0,0,1,0,0]],glass:["Opens one wing at a time to catch a glint of light.",[16,2,-6,-3,0,2,15,5],[31,3,-4,-1,0,1,3,1],[52,4,8,4,0,19,1,-7],[72,1,5,2,0,4,2,-3]],nettle:["Twitches both wings three times in rapid succession.",[18,1,6,1,0,13,13,-3],[27,-4,6,0,0,1,1,3],[36,1,6,1,0,16,16,-3],[45,-4,6,0,0,1,1,3],[54,2,6,1,0,18,18,-5],[69,-2,4,0,0,2,2,4]],moth:["Flutters its wings, then settles with its face to the sun.",[13,0,3,0,0,16,12,2],[24,1,3,0,0,2,5,-1],[35,4,3,0,0,14,17,2],[46,5,3,0,0,5,4,-4],[64,10,3,1,0,9,9,4,.65],[80,8,2,0,0,6,6,5,.6]],bell:["Nods with each of three soft chimes.",[14,4,2,0,4,7,7,-3],[27,-7,2,0,0,2,2,3],[39,5,3,0,4,7,7,-3],[52,-6,3,0,0,2,2,3],[64,4,4,0,4,7,7,-3],[77,-5,3,0,0,2,2,3]],hook:["Follows a tight turn with one wing still raised.",[21,5,-9,-5,0,5,13,6],[37,-5,1,1,0,3,18,0],[55,-1,14,8,0,3,19,-8],[74,5,11,4,0,4,14,-6]],fox:["Flicks its smoky tail, then peeks sideways.",[19,-2,2,-2,0,1,2,-10],[34,-4,1,0,0,2,2,-12],[46,1,17,7,0,6,2,5],[62,1,16,7,0,6,2,4,.48],[78,2,6,0,0,2,2,3]],amber:["Slowly draws its wings in around its shoulders.",[29,5,2,0,0,17,17,-7],[53,-2,1,0,0,8,8,3],[72,-8,0,0,0,0,0,6,.37],[86,-5,0,0,0,0,0,2]],lace:["Raises its wings in turn, as if weaving moonbeams.",[15,3,7,3,0,14,2,-5],[35,-2,-5,-4,0,3,16,6],[54,5,8,6,0,18,3,-8],[73,-1,-4,-3,0,4,12,4]],rime:["Bares its fangs and tosses frost from its horns.",[19,-5,8,3,8,5,5,5],[34,-7,9,3,12,8,8,7],[48,9,-8,-7,4,15,17,-7],[62,6,4,4,0,8,6,4],[76,1,0,-1,0,2,2,0]],dawn:["Sings three rising notes with wings held wide.",[15,2,3,0,5,10,10,-3],[25,-1,3,0,0,12,12,1],[38,6,2,0,8,16,16,4],[49,1,2,0,0,17,17,1],[63,11,0,0,12,22,22,-6,.66],[76,10,0,0,8,21,21,-3,.53]],solstice:["Sweeps its sun disc from side to side in a solemn salute.",[21,-4,3,0,0,7,7,10],[36,-6,4,0,0,10,10,12],[58,5,-3,0,0,15,15,-9],[72,7,-4,0,0,13,13,-11],[85,2,1,0,0,8,8,2]]},cb=[0,0,0,0,0,0,0,0],ub=[100,0,0,0,0,0,0,0],hb=Math.PI/180});function fb(n,e,t){let i=[],r=[],s=[],o=_=>new te(_),a=o(n.main),c=o(n.shadow),l=o(n.light),u=o(n.accent),h=o(n.glow),d=o(n.horn),m=o(n.membrane),y=e?12:23,x=e?8:14;function p(_,S){i.push(_.x,_.y,_.z*t),r.push(S.r,S.g,S.b)}function f(_,S,A,C){s.push(_,S,A,_,A,C)}function w(_){let S=new gt;if(t<0)for(let A=0;A<s.length;A+=3)[s[A],s[A+1]]=[s[A+1],s[A]];return S.setAttribute("position",new Je(i,3)),S.setAttribute("color",new Je(r,3)),S.setIndex(s),S.translate(-_[0],-_[1],-_[2]*t),S.computeVertexNormals(),i.length=r.length=s.length=0,S}function v(_,S,A){let C=new z(0,0,1),L=new z;for(let D=0;D<=y;D++){let N=D/y,I=_.getTangent(N),B=_.getPoint(N);L.crossVectors(C,I).normalize(),C.crossVectors(I,L).normalize();let F=S(N),G=A(N),O=i.length/3;for(let H=0;H<x;H++){let ee=2*Nr*H/x,fe=L.clone().multiplyScalar(df(ee)).addScaledVector(C,Ti(ee));if(p(B.clone().addScaledVector(fe,F),G.clone().multiplyScalar(.91+.18*fe.y)),D){let oe=O+H,se=O+(H+1)%x;f(oe-x,se-x,se,oe)}}if(D===0||D===y)for(let H=1;H<x-1;H++)D?s.push(O,O+H,O+H+1):s.push(O,O+H+1,O+H)}}let g=hs([1.34,2.23,.4],ga,[.798,1.935,1.016],Dc,[.088,1.78,1.18]);v(g,_=>.012+.34*Ti(Nr*_)**.37*(1.22-.52*_),_=>a.clone().lerp(c,.14+.62*_*_).lerp(l,.25*Ti(_*Nr)));let b=w(ga),M=[hs(fo,[-.1,4.22,1.35],[-.72,4.621,1.44],[-1.38,4.733,1.51],[-1.8,4.58,1.53]),hs(fo,[-.352,3.666,1.46],[-.8,3.168,1.532],[-1.027,2.387,1.54]),hs(fo,[-.081,3.216,1.437],[-.27,2.416,1.45],[-.35,1.72,1.413]),hs(fo,[.432,3.33,1.32],[.252,2.55,1.35],[.31,1.911,1.14],Dc,[.341,1.653,1.14])],T=e?9:16;for(let _=0;_<3;_++){let S=M[_],A=M[_+1],C=i.length/3;for(let D of[1,-1])for(let N=0;N<=y;N++){let I=.03+.97*N/y,B=S.getPoint(I),F=A.getPoint(I);for(let G=0;G<=T;G++){let O=G/T,H=4*O*(1-O),ee=B.clone().lerp(F,O);ee.lerp(Nc(fo),[.332,.294,.192][_]*H*I**4),ee.z+=H*I*(.24-.115*I)+D*(.004+.024*Ti(Nr*I)*H);let fe=(1-.7*(1-O)**6)*(1-.73*O**6),oe=c.clone().lerp(m,(.2+.8*I)*fe);oe.lerp(u,(.06+.66*fe)*I*I),oe.lerp(h,.89*I**12).multiplyScalar(D>0?1.12:.91);let se=i.length/3;p(ee,oe),N&&G&&(D>0?f(se-T-2,se-1,se,se-T-1):f(se-T-2,se-T-1,se,se-1))}}let L=(y+1)*(T+1);for(let D=0;D<T;D++){let N=C+D,I=C+y*(T+1)+D;f(N,N+1,N+L+1,N+L),f(I+1,I,I+L,I+L+1)}for(let D=0;D<y;D++){let N=C+D*(T+1),I=N+T;f(N+T+1,N,N+L,N+L+T+1),f(I,I+T+1,I+L+T+1,I+L)}}M.forEach((_,S)=>{S===3?v(_,A=>.141+.102*A*A-.24*A**24+.057*Math.exp(-((A-.06)**2)*115)-.117*(1-A)**23,A=>a.clone().lerp(c,.195+.286*A)):v(_,A=>.007+(S===0?.147:.071)*(1-A)**.66,A=>c.clone().lerp(a,.15+.64*A).lerp(u,.97*A**5))}),v(hs([.319,3.774,1.252],fo,[.415,4.127,1.237],[.392,4.35,1.23],[.298,4.491,1.227]),_=>.004+.138*(1-_)**.66,_=>u.clone().lerp(d,f0(1,_*1.67)));let E=M[3];return v(hs(...[.119,.145,.176,.196].map(_=>E.getPoint(_).toArray())),_=>.154+.017*Ti(Nr*_)-.043*(2*_-1)**8,_=>c.clone().lerp(u,f0(1,_*5,(1-_)*5)).lerp(d,.69*Ti(_*Nr)**2)),{upper:b,forearm:w(Dc)}}function d0(n,e,t,i){let r=p=>n.root.getObjectByName(p),s=r("Breast and neck"),o=r("Neck"),a=r("Tail swivel"),c=i===2,l=i===1,u=s.geometry,h=u.attributes.position;for(let p=0;p<h.count;p++){let f=h.getX(p),w=h.getY(p),v=to.smoothstep(f,-.54,1.85)*(1-to.smoothstep(w,.16,1.76));h.setXYZ(p,f*.85+.086,w+.31*v,h.getZ(p)*.92)}u.computeVertexNormals(),u.computeBoundingSphere();let d=[1,-1].map(p=>{let f=r(p>0?"Right wing":"Left wing"),w=p>0?"Hind R":"Hind L",v=r(w+" upper"),g=r(w+" paw");r(p>0?"Front R upper":"Front L upper").visible=!1;let{upper:b,forearm:M}=fb(e,t,p);f.geometry.dispose(),f.geometry=b,f.position.x=ga[0]*(c?1.119:l?.936:.69),f.position.z=ga[2]*p*(c?1:l?.95:.84);let T=new Ke(M,f.material);return T.name=p>0?"Right forewing":"Left forewing",T.position.copy(Nc(Dc).sub(Nc(ga))),T.position.z*=p,f.add(T),v.position.x=c?.181:l?.132:.08,v.geometry.scale(c?1.115:l?1.27:1.36,1,1),g.scale.multiply(new z(c?1.15:l?1.32:1.45,1,1.067)),{wing:f,fore:T,hip:v,paw:g,side:p}});a.scale.y*=.706,a.scale.z*=.9,a.position.x+=.16,a.scale.x*=.982;let m=r("Wick"),y=.342,x=(p,f)=>p.position.x*(Ti(f)-Ti(f+y))+p.position.y*(df(f)-df(f+y));return(p,f,w)=>{let v=w*2*Nr,g=p==="flight",b=p==="strike"?Ti(Nr*w)**2:0;o.position.x-=c?.162:l?.133:.095,a.rotation.z+=.19,m.rotation.z+=.132-.079*b;let M=g?1:b*.56,T=g?Ti(v-.29):0;for(let{wing:E,fore:_,hip:S,paw:A,side:C}of d){let L=A.parent,D=S.rotation.z,N=L.rotation.z+D;S.position.y+=(x(L,D)+x(A,N))*S.scale.y,S.rotation.z+=y,A.rotation.z-=y,S.scale.x=S.scale.y,c&&(S.scale.z=1.07),E.rotation.x*=.36,E.rotation.y*=.27,c||(E.rotation.z+=l?.026:.103),E.rotation.z*=.64,_.rotation.set(C*(.033+.79*M+.526*T),C*.095*M,-.069*M+.033*Ti(v),"XYZ")}}}var Nc,Nr,Ti,df,f0,ga,Dc,fo,hs,p0=Ve(()=>{ie();on();Nc=n=>new z(...n),{PI:Nr,sin:Ti,cos:df,min:f0}=Math,ga=[1.19,2.19,.605],Dc=[.31,1.785,1.14],fo=[.317,3.91,1.258],hs=(...n)=>new Nt(n.map(Nc),!1,"catmullrom",.48)});function Uc(n,e,t,i,r,s,o,a=0){let c=t.map(([w,v,g])=>Fc(w,v,g)),l=new Nt(c,!1,"catmullrom",.5),u=new Nt(t.map(([,,,w,v])=>Fc(w,v??w,0)),!1,"catmullrom",.5),h=a?a*(r?8:16):(t.length-1)*(r?3:6),d=s==="fin"?r?10:16:30,m=[],y=[],x=[];for(let w=0;w<=h;w++){let v=w/h,g=l.getTangent(v),b=l.getPoint(v),M=u.getPoint(v),T=s==="coil"?Fc(-g.z,0,g.x):Fc(0,0,1),E=g.clone().cross(T).normalize();T.crossVectors(g,E).normalize();let _=v*a,S=.017+.298*Ur(1-pf(_-Math.floor(_)-.5)*2.667),A=1.63,C=A-S,L=A+S,D=[0,.38,.7,.94,.982,1.017,C-.055,C-.019,C,A-.42*S,A+.42*S,L,L+.019,L+.055,2.6,Oc];for(let N=0;N<d;N++){let I=m0(N,d-N),B=a?(N>d/2?-1:1)*D[I]:2*Oc*N/d,F=b.clone().addScaledVector(E,mf(.002,M.x)*Bc(B)).addScaledVector(T,mf(.002,M.y)*Fr(B));if(m.push(...F.toArray()),y.push(...o(v,B,I).toArray()),w){let G=(w-1)*d+N,O=(w-1)*d+(N+1)%d;x.push(G,O,G+d,O,O+d,G+d)}}}for(let w of[0,1]){let v=w*h*d,g=m.length/3;m.push(...l.getPoint(w).toArray()),y.push(...o(w,0,0).toArray());for(let b=0;b<d;b++){let M=v+b,T=v+(b+1)%d;w?x.push(g,M,T):x.push(g,T,M)}}let p=new gt;p.setAttribute("position",new Je(m,3)),p.setAttribute("color",new Je(y,3)),p.setIndex(x),p.computeVertexNormals();let f=new Ke(p,i);return f.name=e,n.add(f),f}function g0(n,e,t,i){let r=n.root,s=C=>r.getObjectByName(C);for(let C of["Breast and neck","Front L upper","Front R upper","Hind L upper","Hind R upper","Right wing","Left wing","Tapered tail"])s(C).visible=!1;let o=s("Neck"),a=s("Tail swivel"),c=s("Wick"),l=new te(e.main),u=new te(e.shadow),h=new te(e.light),d=new te(e.belly),m=new te(e.accent),y=new te(e.glow),x=new te(e.membrane),p=new te(e.ink),f=new Wt({vertexColors:!0,side:ft,roughness:.55}),w=new Wt({vertexColors:!0,side:ft,roughness:.38}),v=C=>(L,D,N)=>{if(N<4)return ya(d,m,.2*(1-Bc(D)));if(N===4)return ya(u,x,.4);let I=ya(l,h,-.61*Bc(D)),B=L*C,F=Ur((.377-pf(B-Math.floor(B)-.5))*22)*Ur((L-.12)*40)*Ur((.88-L)*40);return N===7||N===12?I.lerp(u,F*.64):N===8||N===11?I.lerp(m,F):N===9||N===10?I.lerp(y,F):I},g=new Pt;g.name="Serpent spine",r.add(g);let b=[.79,.9,1][i],M=[.84,.92,1][i];g.scale.set(b,M,b),Uc(g,"Coiled body",[[.54,1.26,.22,.42],[.24,1.18,.15,.594],[-.55,1.02,.18,.63],[-1.29,.81,-.22,.61],[-1.22,.63,-1.06,.59],[-.35,.59,-1.47,.575],[.97,.58,-1.4,.56],[1.96,.55,-.73,.538],[2.19,.53,.15,.512],[1.59,.51,.99,.496],[.42,.48,1.3,.47],[-.9,.45,1.22,.43],[-1.74,.5,.94,.395],[-2.26,.76,.61,.362],[-2.4,.9,.48,.298]],f,t,"coil",v(11),11);let T=new Pt;T.name="Sway",T.position.set(.25,1.18,.15),g.add(T);let E=[.53,.78,1][i],_=[.9,.955,1][i],S=[[-.28,-.037,.01,.445],[0,0,0,.596],[.704,.256,.085,.54],[1.01,.73,.073,.464],[.61,1.26,-.051,.422],[.232,1.72,-.16,.4],[.5,2.16,-.25,.45],[1.01,2.36,-.25,.483],[1.64,2.465,-.085,.39]];for(let C of S)C[1]*=E,C[3]*=_;Uc(T,"Serpentine neck",S,f,t,"neck",v(0),4),T.add(o),o.scale.set(1/b,1/M,1/b);let A=[1,-1].map(C=>{let L=new Pt,D=C===1?"R":"L";T.add(L),L.name="Mantle "+D,L.position.set(.37,1.45*E,C*.27-.146);let N=[.76,.855,1][i];L.scale.set(N,N,C*N);for(let I=0;I<3;I++){let B=[[.15,.09,0,.06,.024],[-.25,.23-.26*I,.28,.21,.095],[-.61,.48-.48*I,.49,.26-.022*I,.094],[-1.07,.66-.6*I,.58,.216-.025*I,.07],[-1.3,.94-.65*I,.49,.127-.023*I,.046],[-1.56+I*.058,1.24-.76*I,.35,.004,.003]];Uc(L,I===0?"Sail "+D:"Streamer "+D+I,B,w,t,"fin",(F,G)=>{let O=Bc(G),H=ya(u,x,.2+.83*F+.25*O);return H.lerp(h,.53*Ur(1-pf(O)*4)),H.lerp(p,.4*Ur((-O-.58)*4)),H.lerp(ya(m,d,F),Ur((O-.64)*9+F*F*F))})}return L});return g.add(a),Uc(a,"Serpentine tail",[[.23,-.14,.184,.29],[0,0,0,.362],[-.366,.42,-.26,.308],[-.48,1.04,-.35,.245],[-.34,1.56,-.28,.19],[-.15,1.87,-.093,.12],[-.055,2.02,-.045,.022]],f,t,"neck",v(0),3),c.position.set(-.095,1.83,-.09),c.scale.set(.81,.86,.81),(C,L,D)=>{let N=2*Oc*D,I=C==="flight",B=C==="walk",F=Fr(N),G=Fr(N-.6),O=C==="strike"?Fr(Oc*D)**2:0,H=(I?.145:B?.19:.058)*F;g.rotation.y=(B?.124:I?.082:0)*G,g.rotation.z=I?.088*Fr(N):0,T.rotation.set(.054*G,H,.026*F+.09*O*Fr(N)-.032*O),T.scale.y=1+.018*F+(I?.035*G:0),o.position.set(1.44,2.37*E,-.13),a.position.set(-2.26,.76,.61),a.scale.set(1,i===0?.78:i===1?.9:1,1),a.rotation.set(.05*G,.18*Fr(N+.41),.079*F+.023*Fr(2*N)-.08*O),A.forEach((ee,fe)=>{let oe=fe?-1:1;ee.rotation.set(oe*(I?.42*F:.052*G),oe*(.07+(I?.35:.08)*G+.22*O),-.07*F-.14*O)})}}var Fc,Oc,Fr,Bc,pf,m0,mf,Ur,ya,y0=Ve(()=>{ie();on();Fc=(n,e,t)=>new z(n,e,t),{PI:Oc,sin:Fr,cos:Bc,abs:pf,min:m0,max:mf}=Math,Ur=n=>mf(0,m0(n,1)),ya=(n,e,t)=>n.clone().lerp(e,Ur(t))});function _0(n){return Ac(n),Object.hasOwn(x0,n)?x0[n]:"classic"}var v0,x0,b0=Ve(()=>{ie();cf();p0();y0();v0=Object.freeze({classic:{name:"Classic",fit:null},wyvern:{name:"Wyvern",fit:d0},serpent:{name:"Serpent",fit:g0}}),x0=Object.freeze({hook:"wyvern",ribbon:"serpent"})});function pb(n,e,t,i){mb(n),n.clear(),n.position.set(.709,.516,e*(e>0?.627:.54));let r=i?.84:1;n.rotation.set(-e*.14,e*.41,.02,"YXZ");let s=[],o=[],a=[],c=new te("#1b1231"),l=new te("#100f2b"),u=new te(t).lerp(new te("#ffaa54"),.18),h=new te("#fffdf1");function d(y,x,p,f,w,v){let g=s.length/3,b=32;for(let M=0;M<=6;M++)for(let T=0;T<b;T++){let E=T*2*yf/b,_=y+p*gf(E)*M/6,S=x+f*po(E)*M/6;if(s.push(r*_,r*S,e*(w-.77*_*_-.5*S*S)),o.push(...v(_,S).toArray()),M){let A=g+M*b+T,C=g+M*b+(T+1)%b;e<0?a.push(A-b,C-b,A,A,C-b,C):a.push(A-b,A,C-b,A,C,C-b)}}}d(0,0,.297,.317,.079,()=>c),d(0,-.005,.276,.288,.083,()=>h),d(.026,.009,.236,.274,.087,(y,x)=>u.clone().lerp(c,xa(.45+2.45*x))),d(.043,.035,.184,.218,.091,(y,x)=>l.clone().lerp(new te("#4d4373"),xa(2*x))),d(-.041,.115,.071,.073,.097,()=>h),d(.119,-.073,.032,.035,.095,()=>h);let m=new gt;m.setAttribute("position",new Je(s,3)),m.setAttribute("color",new Je(o,3)),m.setIndex(a),n.add(new Ke(m,new Xn({vertexColors:!0})))}function M0(n,e,t){let i=t===1,r=t===2,{root:s}=n,o=p=>s.getObjectByName(p);if(r){let p=o("Right wing"),f=o("Left wing"),w=o("Head");return(v,g)=>{let b=fs(g/1.04),M=fs((g-.18)/.68);return p.rotation.y+=.46*b,f.rotation.y-=.46*b,p.rotation.z-=.19*b,f.rotation.z-=.19*b,w.rotation.z+=.08*M,s.position.y=.25*M,M}}let a=o("Breast and neck"),c=o("Neck"),l=o("Head"),u=o("Jaw"),h=o("Tail swivel"),d=[o("Right wing"),o("Left wing")],m=["Front R","Front L","Hind R","Hind L"].map((p,f)=>{let w=o(p+" upper");return o(p+" paw").scale.set(1.09,i?1.17:1.32,1.04),w.position.x*=i?.89:.78,w.position.z*=i?.94:.83,{upper:w,height:f<2?2.048:1.89}});for(let p of["Crown and muzzle","Chin","Tongue","Mouth and teeth","Crests and horns","Horn bands and crest"]){let f=o(p);if(!f)continue;let w=f.geometry,v=w.attributes.position,g=f.parent===u?u.position.x:0;for(let b=0;b<v.count;b++){let M=v.getX(b)+g,T=v.getY(b);v.setX(b,M-g-zc(0,M-.83)*(i?.17:.35));let _=p==="Crests and horns"&&M>.35&&Math.abs(v.getZ(b))>.27?xa((M-.35)*2)*(i?.109:.195):0;v.setY(b,T-zc(0,T-.92)*(i?.17:.36)+_)}w.computeVertexNormals()}let y=[o("Left eyelid"),o("Right eyelid")];y.forEach((p,f)=>pb(p,f?-1:1,e.accent,i)),i?l.scale.set(1.24,1.27,1.32):l.scale.set(1.55,1.57,1.79);for(let[p,f]of d.entries())i?f.scale.set(.8,.83,.85):f.scale.set(.55,.6,.7),f.position.set(i?.87:.64,1.45,(p?-1:1)*(i?.64:.56));i?h.scale.set(.95,.86,.9):h.scale.set(.84,.72,.78),h.position.set(i?-1.095:-.99,1.16,0);function x(p,f){let w=p*2*yf/(i?2.93:2.65),v=po(w),g=.022*v,b=fs(f/.21),M=fs((f-.62)/.29),T=xa((f-.16)/.52),E=4*T*(1-T),_=.115*b+.155*M,S=fs((f-.1)/.45)+.58*fs((f-.52)/.33);s.position.y=.35*E,a.position.y=(i?1.58:1.24)+g-_,i?a.scale.set(.88+.006*v,.815+g*.22,.94+.014*v):a.scale.set(.75+.006*v,.63+g*.22,.86+.014*v);for(let{upper:C,height:L}of m){let D=(i?.78:.59)-_/L+g*.18;C.position.y=L*D+(i?.04:.058)+.06*E,C.scale.set(i?.9:.75,D,i?.91:.79),C.rotation.z+=.1*E}c.position.set(i?1.45:1.15,(i?2.84:2.06)+.064*v-_,.04),l.rotation.y=(i?-.298:-.382)-.083*po(.5*w)-.08*E,l.rotation.z=.012+.044*po(w-.3)+.105*E-.092*M,l.rotation.x=.07*gf(w*.5)+.105*S,u.rotation.z=-.048-.031*v-.137*E;let A=fs((p+1.02)%3.2/.19);for(let C of y)C.scale.y=1-.96*zc(A,.84*b,.72*M);return d.forEach((C,L)=>{let D=L?-1:1;C.position.y=(i?1.88:1.45)+g-_,C.rotation.set(D*(.04+.07*v+.11*S),D*(.17+.072*v+.48*S),(i?-.12:-.27)-.07*v-.37*S)}),h.position.y=(i?1.41:1.16)+g-.75*_,h.rotation.set(.042*v,.17*po(w+.55)+.11*S,.075+.072*gf(w)+.1*E-.095*M),E}return x}function mb(n){let e=new Set;n.traverse(t=>{if(t instanceof Ke){t.geometry.dispose();for(let i of Array.isArray(t.material)?t.material:[t.material])e.add(i)}}),e.forEach(t=>t.dispose())}var po,gf,yf,db,zc,xa,fs,S0=Ve(()=>{ie();on();({sin:po,cos:gf,PI:yf,min:db,max:zc}=Math),xa=n=>db(1,zc(0,n)),fs=n=>po(yf*xa(n))**2});function w0(n,e=!1,t=2){if(!Number.isInteger(t)||t<0||t>2)throw new RangeError("Unknown growth stage");let i=Ac(n),r=Bm(e);r.root.name=i.name,Gm(r,i,e),qm(r,i,e);let s=(["water","leaf","petal","ice","stone"].includes(i.tip)?Km:Jm)(r,i,e),o=l0(r,i,e),a=e?null:u0(r.root,n),c=_0(n),l=M0(r,i,t),u=v0[c].fit?.(r,i,e,t),h=(d,m,y,x)=>{r.pose(d,m,y),s(d,m,y),o(d,m,y),a?.(d,y);let p=t===2&&x===void 0?0:l(m,x??2);return u?.(d,m,y),p};return h("idle",0,0),{...r,look:i,pose:h,family:c,stage:t}}var T0=Ve(()=>{ie();Om();cf();Wm();Zm();jm();e0();c0();h0();b0();S0()});var A0,E0,v5,_5,C0=Ve(()=>{ie();A0={idle:3,walk:1.1,flight:1.35,strike:1.42},E0=Math.atan2(5,11),v5=Math.cos(E0),_5=Math.sin(E0)});var R0,L0=Ve(()=>{ie();R0={width:216,height:176,floor:161,size:192,ids:["ember","brook","fern","voltclaw","ashdrift","cinderwing","duskfire","nightveil","wraith","nightbolt","umbra"],anchors:{idle:[[68.0592,-87.7285],[68.5007,-88.4835],[68.8177,-89.0375],[68.9325,-89.2405],[68.8177,-89.0375],[68.5007,-88.4835],[68.0592,-87.7285],[67.6084,-86.9755],[67.2725,-86.4256],[67.1484,-86.2246],[67.2725,-86.4256],[67.6084,-86.9755]],strike:[[68.0592,-87.7285],[68.5427,-90.0334],[68.7641,-93.5826],[68.7925,-94.2307],[69.4876,-90.181],[70.2953,-84.667],[70.9146,-81.938],[71.0442,-80.7444],[70.5969,-81.0154],[69.6797,-82.6183],[68.5794,-84.869],[67.8798,-86.813]]}}});function P0(n){let e=new ii(1,1,{count:2,samples:2,resolveDepthBuffer:!1}),[t,i]=e.textures;i.generateMipmaps=!0,i.minFilter=Pi;let r={base:{value:t},mask:{value:i},stepUV:{value:new lt},lod:{value:0}},s=new mn({uniforms:r,depthTest:!1,depthWrite:!1,blending:vi,vertexShader:`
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
    `}),o=new Ke(new $r(2,2),s);return o.frustumCulled=!1,{render(a,c,l,u,h){e.setSize(l,u),n.setRenderTarget(e),n.render(a,c),n.setRenderTarget(null);let d=2.15*h;r.stepUV.value.set(d/l,d/u),r.lod.value=Math.max(0,Math.log2(3.7*d)),n.render(o,c)},dispose(){o.geometry.dispose(),s.dispose(),e.dispose()}}}function I0(n,e){let t=new Map,i=document.createElement("canvas"),r=i.getContext("2d");function s(a,c,l,u,h,d){let m=Math.min(6,Math.max(1.5,Math.round(4.3/d)*.5)),y=[c,l,u,h,m].join("/"),x=t.get(y);if(x)return t.delete(y),t.set(y,x),x;let p=Math.ceil(m*3.5),f=document.createElement("canvas");f.width=n+2*p,f.height=e+2*p,i.width!==f.width&&(i.width=f.width,i.height=f.height),r.globalCompositeOperation="source-over",r.clearRect(0,0,i.width,i.height);for(let g=0;g<16;g++){let b=g*Math.PI/8;r.drawImage(a,l*n,u*e,n,e,p+m*Math.cos(b),p+m*Math.sin(b),n,e)}r.globalCompositeOperation="source-in",r.fillStyle=h,r.fillRect(0,0,i.width,i.height);let w=f.getContext("2d");w.shadowColor=h,w.shadowBlur=m*2.5,w.drawImage(i,0,0);let v={image:f,pad:p};if(t.size>=64){let g=t.keys().next().value;t.get(g).image.width=0,t.delete(g)}return t.set(y,v),v}function o(){for(let{image:a}of t.values())a.width=0;t.clear(),i.width=0}return{get:s,clear:o}}var k0=Ve(()=>{ie();on()});function xb(n){return new mn({side:ft,vertexColors:!0,uniforms:{joints:{value:new Float32Array(xf*16)},facing:{value:1},rim:{value:new Dt}},vertexShader:`
      uniform mat4 joints[${xf}];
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
    `})}function vb(n){let e=w0(n,!0),t=[],i=0,r=0;if(e.root.traverseVisible(m=>{if(!(m instanceof Ke))return;t.push(m);let y=m.geometry,x=y.attributes.position.count;i+=x,r+=y.index?.count??x}),t.length>xf)throw Error("Too many animated parts in "+n);let s=new gt,o=new qt(new Float32Array(3*i),3),a=new qt(new Float32Array(3*i),3),c=new qt(new Float32Array(3*i),3),l=new qt(new Uint8Array(2*i),2),u=new(i>=65536?Uint32Array:Uint16Array)(r),h=0,d=0;return t.forEach((m,y)=>{let x=m.geometry,p=x.attributes,f=p.position.count;o.array.set(p.position.array,h*3),a.array.set(p.normal.array,h*3),c.array.set(p.color.array,h*3);let w=m.material,v=w.isMeshStandardMaterial?w.roughness<.45?19:3:0;for(let g=0;g<f;g++)l.setXY(h+g,y,v);for(let g=0;g<(x.index?.count??f);g++)u[d++]=h+(x.index?x.index.getX(g):g);h+=f}),s.setAttribute("position",o),s.setAttribute("normal",a),s.setAttribute("color",c),s.setAttribute("pivot",l),s.setIndex(new qt(u,1)),{geo:s,pose(m,y,x){e.pose(m.pose,A0[m.pose]*m.p,m.p),e.root.updateMatrixWorld(!0);for(let p=0;p<t.length;p++)t[p].matrixWorld.toArray(y,p*16);return x.setFromMatrixPosition(e.mouth.matrixWorld)}}}function N0(n,e=!1){let t={alpha:!0,antialias:e,depth:e,powerPreference:"low-power",preserveDrawingBuffer:!0},i=n.getContext("webgl2",t);if(!i)throw Error("WebGL2 unavailable");let r=new bc({canvas:n,context:i,...t}),s=new Ys(0,1,1,0,.1,3e4);s.position.z=16e3;let o=new Jo,a=e?null:P0(r),c=new Map,l=[],u=new z,h=new Ot,d=new Ot().makeRotationX(7*D0);function m(x,p,f,w){let v=Math.round(x*f),g=Math.round(p*f);(n.width!==v||n.height!==g)&&r.setSize(v,g,!1),s.top=p,s.right=x,s.updateProjectionMatrix();for(let M=w.length;M<l.length;M++)l[M].visible=!1;let b=w.map((M,T)=>{let{id:E,dir:_,tilt:S=0,yaw:A=0,x:C,y:L}=M;c.has(E)||c.set(E,vb(E));let D=c.get(E),N=l[T];N||(N=new Ke(D.geo,xb(e)),N.frustumCulled=!1,N.matrixAutoUpdate=!1,o.add(N),l.push(N)),N.visible=!0,N.geometry=D.geo;let I=N.material.uniforms;if(I.facing.value=_,M.highlight){let G=parseInt(M.highlight.slice(1),16);I.rim.value.set((G>>16)/255,(G>>8&255)/255,(G&255)/255,1)}else I.rim.value.set(0,0,0,0);let B=D.pose(M,I.joints.value,u),F=M.w/yb;return N.matrix.makeRotationZ(-S).multiply(h.makeScale(_*F,F,F)).multiply(d).multiply(h.makeRotationY(-(30+A)*D0)).setPosition(C,p-L,T*1024),N.matrixWorldNeedsUpdate=!0,B.applyMatrix4(N.matrix),{x:B.x,y:p-B.y}});return a?a.render(o,s,v,g,f):r.render(o,s),b}function y(){a?.dispose();for(let x of l)x.material.dispose();for(let x of c.values())x.geo.dispose();l.length=0,c.clear(),o.clear(),r.dispose()}return{render:m,dispose:y}}async function Vc(n){let e=n.getContext("2d");if(!e)throw Error("Expected a fresh canvas for sprites");let{width:t,height:i,floor:r,size:s,ids:o,anchors:a}=R0;async function c(y){let x=new Image;if(x.src="crew-"+y+".webp",await x.decode(),x.width!==t*a[y].length||x.height!==i*o.length)throw Error("Mismatched sprite cells in "+y);return x}let[l,u]=await Promise.all([c("idle"),c("strike")]),h={idle:l,strike:u},d=I0(t,i);function m(y,x,p,f){return(n.width!==Math.round(y*p)||n.height!==Math.round(x*p))&&(n.width=Math.round(y*p),n.height=Math.round(x*p)),e.resetTransform(),e.clearRect(0,0,n.width,n.height),f.map(({id:v,pose:g,p:b,w:M,tilt:T=0,dir:E,x:_,y:S,highlight:A})=>{let C=o.indexOf(v),L=a[g];if(C===-1)throw Error("Unbaked fighter "+v);let D=Math.round(b*L.length)%L.length,[N,I]=L[D],B=M/s,F=B*Math.cos(T),G=B*Math.sin(T);function O(){e.setTransform(F*E*p,G*E*p,-G*p,F*p,_*p,S*p)}if(A){let{image:H,pad:ee}=d.get(h[g],g,D,C,A,B);O(),e.drawImage(H,-t/2-ee,-r-ee)}return{transform:O,pose:g,col:D,row:C,mouth:{x:_+F*E*N-G*I,y:S+G*E*N+F*I}}}).map(({transform:v,pose:g,col:b,row:M,mouth:T})=>(v(),e.drawImage(h[g],b*t,M*i,t,i,-t/2,-r,t,i),T))}return{render:m,dispose(){d.clear(),l.removeAttribute("src"),u.removeAttribute("src")}}}var gb,D0,yb,xf,vf=Ve(()=>{ie();on();T0();C0();L0();k0();gb=36,D0=Math.PI/180,yb=6.93,xf=gb});function xt(n,e,t,i,r,s,o,a,c=.1){if(r<.35)return;let l=_f[e]??(_f[e]=new Path2D(_b[e]));n.save(),n.translate(t,i),n.rotate(s),n.scale(r,r),a&&(n.lineWidth=c,n.strokeStyle=a,n.stroke(l)),n.fillStyle=o,n.fill(l),n.restore()}function U0({stamp:n,halo:e,circle:t,bubble:i,leaf:r,eclipse:s,bolt:o,seed:a,ease:c}){function l(g,b,M,T){for(let E of[-1,1]){g.save(),g.scale(E,1);for(let _=0;_<4;_++){let S=.54-.71*T+_*.32,A=M*(1.45-_*.19);n(g,"feather",.07*M,0,A,S,b[1],b[0],.12),n(g,"feather",.07*M,0,A*.82,S-.06,b[2]),n(g,"feather",.07*M,0,A*.61,S-.09,b[3])}g.restore()}xt(g,"phoenix",0,0,M*.86,0,b[3],b[0]),xt(g,"phoenix",0,0,M*.55,0,b[4]),n(g,"blaze",0,M*.74,M*.54,-1.57,b[2],b[1])}function u(g,b,M,T){xt(g,"wave",0,0,M,0,b[1],b[0],.15),xt(g,"wave",0,-M*.07,M*.84,.09,b[2]),xt(g,"foam",0,0,M,0,b[4],b[0],.058);for(let E=0;E<5;E++){let _=3.75+E*.54;i(g,b,ds(_)*M*(1+T*.47),mo(_)*M*(1.25+T*.46),M*(.093+.13*a(E)))}}function h(g,b,M,T){for(let E of[-1,1]){g.save(),g.scale(E,1);for(let _=0;_<3;_++){let S=1-_*.25;n(g,"thorn",M*.04,M*.57,M*S*(1.31+.38*T),_*.46-.23,b[1],b[0],.12),r(g,b,M*(.89+.3*T),M*(.24-_*.37),M*.57,.49-_*.62)}g.restore()}xt(g,"crownleaf",0,0,M,0,b[2],b[0],.13),xt(g,"crownleaf",0,M*.17,M*.63,0,b[3]),n(g,"shard",0,M*.17,M*.64,ps*.5,b[1])}function d(g,b,M,T){xt(g,"cloud",0,-M*.56,M,0,b[0],b[1],.12),xt(g,"cloud",0,-M*.68,M*.81,.04,"#8961bc");for(let E of[-1,1])g.save(),g.scale(E,1),g.translate(M*(.8+T*.66),M*.84),g.rotate(1.01),o(g,b,M*1.19,M*.22,T*.17,!1),g.restore();n(g,"spark",-.03*M,.19*M,M,.14,b[2],b[0],.16),n(g,"spark",0,M*.14,.8*M,.14,b[3]),n(g,"spark",0,M*.1,.53*M,.14,b[4])}function m(g,b,M,T){for(let E=0;E<4;E++){let _=E*ps*.5+T*.74,S=M*(1.06+T*.14);xt(g,"cloud",M*.72*ds(_),M*.61*mo(_),S*.81,_+1.33,b[1],b[0]),xt(g,"cloud",M*.78*ds(_),M*.66*mo(_),S*.74,_+1.33,b[2])}xt(g,"spiral",0,0,M,T*1.06,b[0],b[1]),xt(g,"spiral",0,0,M*.81,T*1.06,b[3]),n(g,"star",.35*M,-.43*M,M*.37,T,b[4])}function y(g,b,M,T){xt(g,"ember",0,0,M*1.4,T,b[1],b[0],.14),xt(g,"ember",0,0,M*1.25,T,b[2]),t(g,0,0,M*.69,b[0]),t(g,0,0,M*.73,b[3],M*.13),xt(g,"fracture",0,0,.63*M,T,b[2]),n(g,"star",.23*M,-.34*M,M*.34,.23,b[4])}function x(g,b,M,T){for(let E of[1,-1,0]){let _=M*E*(.59+.32*T),S=M*(E?.23:0),A=M*(E?.77:1.1);n(g,"blaze",_,S-.13*M,1.37*A,E*.45-ps*.5,b[2],b[0],.094),xt(g,"basalt",_,S,A,E*.39,b[0],b[3],.08),xt(g,"fracture",_,S,A*.94,E*.39,b[2]),n(g,"shard",_,S+.11*M,A*.43,ps*.5+E*.43,b[3])}}function p(g,b,M,T){for(let E of[-1,1])g.save(),g.scale(E,1),g.rotate(.37-.49*T),xt(g,"bat",0,0,.89*M,0,b[0],b[3]),xt(g,"bat",0,-.02*M,.76*M,0,b[1]),xt(g,"bat",0,-.03*M,.65*M,0,b[2]),g.restore();xt(g,"crownleaf",0,0,M*.79,ps,b[0],b[3],.13);for(let E of[-1,1])g.save(),g.scale(E,1),xt(g,"eye",.02*M,.03*M,M*.7,0,b[4]),g.restore();n(g,"blaze",0,M*.5,M*.46,1.57,b[3],b[0],.12)}function f(g,b,M,T){for(let E=0;E<3;E++){let _=E*2*ps/3+T*.91-.29;n(g,"star",ds(_)*M*1.55,mo(_)*M*1.55,M*.28,_,b[4],b[1],.21)}xt(g,"crescent",0,0,M,-.48+T*.28,b[2],b[0],.17),xt(g,"crescent",M*.03,-M*.07,M*.93,-.48+T*.28,b[3]),xt(g,"crescent",M*.09,-M*.14,M*.85,-.48+T*.28,b[4]),n(g,"star",.49*M,-.42*M,M*.62,.23,b[3],b[0],.16),n(g,"star",.49*M,-.42*M,M*.34,.23,b[4])}function w(g,b,M,T){for(let E=-1;E<2;E++){let _=E*M*.31,S=E*M*(.43+.23*T),A=E?M*.74:M;xt(g,"claw",_,S,A,.08,b[1],b[0],.18),xt(g,"claw",_,S,A*.91,.08,b[3]),xt(g,"claw",_,S,A*.72,.08,b[4])}}function v(g,b,M,T,E,_=!1){if(T<.5)return;let S=_?.55-.43*ds(E*F0):c(E*3.5);if(g.save(),e(g,0,0,T*1.88,M[2]),b==="ember"&&l(g,M,T,S),b==="brook"&&u(g,M,T,S),b==="fern"&&h(g,M,T,S),b==="voltclaw"&&d(g,M,T,S),b==="ashdrift"&&m(g,M,T,E),b==="cinderwing"){if(!_)for(let A=0;A<3;A++){let C=2.095*A+E*1.95-.67;n(g,"blaze",T*1.12*ds(C),T*1.12*mo(C),T*.64,C+.5,M[2],M[0],.11)}y(g,M,T*1.07,.68+E*.24)}if(b==="duskfire"&&x(g,M,T,S),b==="nightveil"&&p(g,M,T,S),b==="wraith"&&f(g,M,T,S),b==="nightbolt"&&w(g,M,T,S),b==="umbra"){let A=T*(1-c((E-.47)/.52));if(!_)for(let C=0;C<10;C++){let L=C*F0/10+E*.65;n(g,"shard",ds(L)*A*1.49,mo(L)*A*1.49,A*.63,L,M[3],M[0],.12)}s(g,M,0,0,_?T:A,E,!0)}g.restore()}return{crest:v}}var mo,ds,ps,F0,_b,_f,B0=Ve(()=>{ie();({sin:mo,cos:ds,PI:ps}=Math),F0=ps*2,_b={phoenix:"M0 .93 Q-.28 .3 -.31 -.03 L-.62 -.45 Q-.38 -.5 -.22 -.42 L-.22 -.68 L-.52 -.89 Q-.13 -.87 0 -1.23 Q.13 -.87 .52 -.89 L.22 -.68 L.22 -.42 Q.38 -.5 .62 -.45 L.31 -.03 Q.28 .3 0 .93",wave:"M-1.42 .7Q-1 .55 -.91 -.23 Q-.81 -1.4 .42 -1.17 Q1.31 -1.05 1.24 .12 Q1 -.28 .79 -.22 Q.99 .05 .84 .32 Q.47 -.13 .2 .15 Q-.24 .65 .99 .81 Q.18 1.25 -1.42 .7",foam:"M-1.02 .11C-.92 -.8 -.27 -1.55 .62 -1.14 Q1.4 -.81 1.25 .17 Q1 -.16 .86 -.11 Q.98 .08 .9 .48 Q.35 -.14 .04 .37 Q-.09 -.28 .53 -.39 Q.08 -.81 -.47 -.2 Q-.16 -.71 .21 -.76 Q-.43 -.86 -1.02 .11",crownleaf:"M0 1.33 C-.21 .82 -1.12 .17 -.45 -.68 Q-.42 -.32 -.29 -.23 Q-.37 -.82 0 -1.27 Q.42 -.79 .26 -.22 Q.49 -.31 .45 -.74 C1.16 .21 .11 .86 0 1.33",cloud:"M-1.23 .36 Q-1.34 -.32 -.66 -.32 Q-.37 -1.19 .26 -.56 Q.74 -.91 .9 -.22 Q1.5 -.13 1.13 .42 Q.82 .7 -.12 .48 Q-.92 .84 -1.23 .36",spiral:"M-.35 .8C-1.35 .11 -.79 -1.04 .41 -.99 C1.54 -.94 1.31 .73 .32 .57 C-.32 .46 -.08 -.28 .31 -.07 C.19 -.28 .07 -.39 -.21 -.26 Q-.69 .09 -.35 .8",basalt:"M0 -1.22L.48 -.1L.34 .75L-.17 .94L-.54 .46L-.38 -.6Z",fracture:"M0 -1.18L.49 -.1L.24 .13L.44 .38L.13 .51L.32 .75L-.09 .9L-.27 .45L.04 .18L-.23 -.13L.11 -.36Z",bat:"M-.11 .36 Q.39 -.48 .86 -.52 Q1.68 -.81 2.15 -1.41 Q2.09 -.24 1.39 .35 Q1.28 .03 .91 .64 Q.71 .29 .29 .97Z",eye:"M.05 -.05Q.37 -.03 .64 -.33Q.55 .31 .05 -.05",claw:"M-1.29 .57Q-.13 -.07 .42 -.96 L.4 -.54L1.47 -1.29Q.77 .02 -.06 .37L.23 -.12Q-.3 .34 -1.29 .57",crescent:"M.83 -.91C-.17 -1.12 -.47 .42 .57 .48Q.96 .51 1.18 .25C.58 1.69 -1.32 1.18 -1.21 -.22C-1.1 -1.27 .14 -1.64 .83 -.91",ember:"M-.89 .45Q-.52 .12 -.11 -.69L-.04 -.38L.78 -1.19Q.48 -.57 .71 -.25 Q1.15 .4 .35 .94Q.66 .45 .4 .18Q.36 .55 -.35 .92Q-.12 .66 -.21 .39L-.89 .45"},_f={}});function ln(n,e,t,i,r){let s=n.createRadialGradient(e,t,0,e,t,i);s.addColorStop(0,r+"dc"),s.addColorStop(.44,r+"78"),s.addColorStop(1,r+"00"),n.fillStyle=s,n.fillRect(e-i,t-i,i*2,i*2)}function ut(n,e,t,i,r,s=0,o=0,a=Ma){n.beginPath(),n.arc(e,t,i,o,a),s?(n.strokeStyle=r,n.lineWidth=s,n.stroke()):(n.fillStyle=r,n.fill())}function Ft(n,e,t,i){n.lineWidth=i,n.strokeStyle=t,n.stroke(e)}function ae(n,e,t,i,r,s,o,a,c=.12){if(r<.2)return;let l=bf[e]??(bf[e]=new Path2D(bb[e]));n.save(),n.translate(t,i),n.rotate(s),n.scale(r,r),a&&Ft(n,l,a,c),n.fillStyle=o,n.fill(l),n.restore()}function Yn(n,e,t,i,r,s){if(r<.2)return;n.save(),n.translate(t,i),n.rotate(s);let o=n.createLinearGradient(-r,-r*.24,r,r*.32);o.addColorStop(0,e[1]),o.addColorStop(.52,e[2]),o.addColorStop(1,e[3]),ae(n,"leaf",0,0,r,0,o,e[0],.19),ae(n,"vein",0,0,r,0,e[3]),n.restore()}function Hi(n,e,t,i,r){ut(n,t,i,r,e[1]+"cf"),ut(n,t,i,r*.82,e[2]),ut(n,t-r*.23,i-r*.31,r*.34,e[4]),ut(n,t,i,r*.78,e[3],r*.18,.24,1.4)}function Gc(n,e,t,i){ln(n,0,0,t*1.9,e[2]),ae(n,"star",0,0,t*.88,i,e[2],e[0],.06),ae(n,"star",0,0,t*.56,i+.78,e[3]),ae(n,"star",0,0,t*.67,i,e[4]),ln(n,0,0,t*.81,e[4])}function G0(n,e,t,i,r,s){for(let o=0;o<3;o++){let a=i*(1.05-.34*o),c=t*(1-.12*o),l=nt(17*r+o*.6)*a*.38,u=n.createLinearGradient(-c,-a,0,a*.7);u.addColorStop(0,e[o+1]+"00"),u.addColorStop(.26,e[o+1]+"b8"),u.addColorStop(.71,e[o+2]),u.addColorStop(1,s?[e[2],e[1],e[0]][o]:e[o+1]),n.beginPath(),n.moveTo(-c,0),n.bezierCurveTo(-.81*c,-a-l,-.67*c,.12*a,-.52*c,-a*.43),n.quadraticCurveTo(-.49*c,-.83*a,-.58*c,-1.32*a),n.bezierCurveTo(-.39*c,-1.13*a,-.41*c,-.52*a,-.29*c,-.89*a),n.quadraticCurveTo(-.24*c,-1.12*a,-.33*c,-1.37*a),n.bezierCurveTo(-.09*c,-1.2*a,-.025*c,-.59*a,0,0),n.bezierCurveTo(-.043*c,1.43*a,-.19*c,.62*a,-.32*c,1.14*a),n.quadraticCurveTo(-.3*c,.64*a,-.24*c,.54*a),n.bezierCurveTo(-.35*c,.7*a,-.41*c,.37*a,-.66*c,a*1.27+l),n.quadraticCurveTo(-.59*c,.65*a,-.54*c,.42*a),n.bezierCurveTo(-.7*c,.04*a,-.71*c,.93*a-l,-c,0),o===0&&(n.strokeStyle=e[0]+"c0",n.lineWidth=1.4,n.stroke()),n.fillStyle=u,n.fill()}s?(ae(n,"blaze",-i*.92,0,.86*i,0,e[0]),ae(n,"drop",-.71*i,-.12*i,i*.41,-.27,e[2])):ln(n,-1.75*i,0,i*.97,e[4])}function Mb(n,e,t,i,r){let s=nt(19*r)*i*.27;n.beginPath(),n.moveTo(-t,0),n.bezierCurveTo(-t*.7,-i*1.5+s,-t*.72,1.2*i,-t*.43,-.13*i),n.bezierCurveTo(-t*.28,-i*1.46,-.75*i,-1.95*i,0,-.25*i),n.bezierCurveTo(-.86*i,-.87*i,-i*.95,1.17*i,-t*.36,i*.92),n.bezierCurveTo(-t*.7,1.44*i,-t*.72,-.27*i,-t,0);let o=n.createLinearGradient(0,-i,0,i);o.addColorStop(0,e[3]),o.addColorStop(.62,e[2]),o.addColorStop(1,e[1]),n.strokeStyle=e[0],n.lineWidth=2.5,n.stroke(),n.fillStyle=o,n.fill(),n.beginPath(),n.moveTo(-t*.81,-.51*i+s*.5),n.bezierCurveTo(-t*.64,.24*i,-t*.48,i*.88,-t*.31,-i*.21),n.quadraticCurveTo(-t*.47,1.44*i,-t*.81,-.51*i+s*.5),n.fillStyle=e[4],n.fill();for(let a=0;a<5;a++){let c=vt*(a*.14+.19);ut(n,-i*(1.11-Xt(c)),-i*(.25+nt(c)),i*(.22+.05*nt(a*1.5+r*22)),e[4])}Hi(n,e,-.61*i,-1.82*i,.21*i),Hi(n,e,-1.54*i,-.12*i,.27*i)}function Sb(n,e,t,i,r){for(let s of[-1,1]){let o=new Path2D;o.moveTo(-t,0),o.bezierCurveTo(-t*.68,i*2*s,-t*.42,-i*2*s,0,0),Ft(n,o,e[0],gs(3,i*.46)),Ft(n,o,e[s>0?2:3],gs(1.5,i*.28)),Yn(n,e,-t*.69,s*i*.66,i*.76,s*(.81+.22*Xt(r*17))),Yn(n,e,-t*.3,-s*i*.79,i*.8,s*(-.76+.25*nt(r*20)))}Yn(n,e,-i*.5,0,i*.91,r*3)}function wa(n,e,t,i,r,s){let o=new Path2D,a=new Path2D;o.moveTo(-t,0);for(let c=1;c<8;c++){let l=-t*(1-c*.125+.05*nt(2.43*c+r*5)),u=c%2===0?-1:1,h=u*i*(.53+.34*Xt(c*2.06+13*r));o.lineTo(l,h),(c===2||c===5)&&(a.moveTo(l,h),a.lineTo(l-i*.14,h*2),a.lineTo(l+i*.52,h*1.76),a.lineTo(l+i*.96,h+u*i*1.33))}o.lineTo(0,0);for(let[c,l]of[[a,.46],[o,1]])Ft(n,c,e[2]+"35",i*l*1.46),Ft(n,c,e[2]+"55",i*l*1.09),Ft(n,c,e[0],gs(1,i*l*.69)),Ft(n,c,e[2],i*l*.47),Ft(n,c,s?e[0]:e[3],i*l*.28),Ft(n,c,s?e[3]:e[4],i*l*(s?.085:.17));if(s&&t>i*5)for(let c of[-1,1])ae(n,"shard",-1.98*i,c*i*.89,i*1.43,-c*.52,e[1],e[0],.11),ae(n,"shard",-1.95*i,c*i*.84,i,-c*.52,e[3]);ln(n,-.48*i,0,i,e[3]),ae(n,"star",0,0,i*.83,-.58,e[4])}function wb(n,e,t,i,r,s){for(let o of[-1,1]){let a=new Path2D,c=i*o,l=.9*nt(r*13)*i;a.moveTo(-t,0),a.bezierCurveTo(-t*.61,3.46*c,-t*.29,-2.74*c+l,0,0),a.bezierCurveTo(-t*.24,-c*.81+l,-t*.6,c*1.21,-t,0),Ft(n,a,e[0]+"b0",1.6);let u=n.createLinearGradient(-t,0,0,0);u.addColorStop(0,e[1]+"44"),u.addColorStop(.36,e[2]),u.addColorStop(.63,e[o>0?2:1]),u.addColorStop(1,e[3]),n.fillStyle=u,n.fill(a)}if(ln(n,-t*.48,0,i,e[2]),s){for(let o=0;o<3;o++){let a=o*2.094+r*9;ae(n,"blaze",-i*(1.2+.7*Xt(a)),i*.72*nt(a),i*.68,a,e[2],e[1],.28)}ae(n,"crescent",-.35*i,0,i*1.27,0,e[3],e[0],.13),ln(n,-i*.06,-.27*i,i,e[4])}else ae(n,"blaze",-.64*i,0,i*1.14,0,e[2],e[0],.18),ae(n,"blaze",-.47*i,0,i*.8,.1,e[4])}function Wc(n,e,t,i,r){let s=nt(16*r)*i*.35,o=new Path2D;o.moveTo(-t,0),o.bezierCurveTo(-.75*t,-i*.87+s,-.8*t,i*.48,-.56*t,-i*.26+s),o.quadraticCurveTo(-.5*t,-1.22*i+s,-.39*t,-i*.84),o.bezierCurveTo(-.32*t,-1.48*i,-.25*t,-1.45*i,-1.55*i,-1.16*i),o.bezierCurveTo(-i*.32,-1.38*i,i*.2,-.68*i,0,0),o.bezierCurveTo(-.32*i,1.25*i,-.23*t,1.21*i,-.28*t,i*.71),o.bezierCurveTo(-.4*t,i*.93,-.37*t,i*.04-s,-.51*t,i*.4-s),o.bezierCurveTo(-.72*t,i*1.23-s,-.76*t,-i*.23,-t,0);let a=n.createLinearGradient(-i,-1.28*i,-i,i);a.addColorStop(0,e[3]),a.addColorStop(.57,e[2]),a.addColorStop(1,e[1]),Ft(n,o,e[0]+"bc",1.8),n.fillStyle=a,n.fill(o);for(let c of[1,-1]){let l=c>0?-i*1.2:-t*.52,u=c>0?-.15*i:-.08*i+s,h=i*(c>0?1:.67);ln(n,l,u,h*1.24,e[3]);let d=new Path2D;d.moveTo(l-h,u-.63*h),d.bezierCurveTo(l-.37*h,u-.78*h,l+.75*h,u-h*.72,l+.59*h,u+.05*h),d.bezierCurveTo(l+.52*h,u+h*.59,l-.26*h,u+.7*h,l-.28*h,u+.15*h),Ft(n,d,e[4],gs(.3,h*.134))}}function Tb(n,e,t,i,r){for(let s of[-1,1,0]){n.save();let o=nt(vt*qc(r)),a=i*(s?.49:.75),c=-a-Math.abs(s)*t*.21,l=s*i*1.64*o;n.translate(c,l);let u=gs(0,t+c),h=l*1.25,d=new Path2D;d.moveTo(-u,-l),d.bezierCurveTo(-u*.63,h-l,-u*.22,a*1.15,0,a*.83),d.lineTo(0,-a*.77),d.bezierCurveTo(-u*.22,-a,-u*.63,h-l,-u,-l);let m=n.createLinearGradient(-u,0,0,0);m.addColorStop(0,e[0]+"00"),m.addColorStop(.52,e[1]+"b8"),m.addColorStop(.89,e[2]),m.addColorStop(1,e[4]),n.fillStyle=m,n.fill(d),n.rotate(r*7+s*.8),ln(n,0,0,a*1.82,e[3]),ut(n,0,0,a*.73,e[0]),ut(n,0,0,a*.69,e[2]),ae(n,"shard",0,0,a*.94,0,e[0],e[3],.18),ae(n,"shard",0,0,a*.8,.82,e[0],e[2],.19),ae(n,"star",-.28*a,.24*a,a*.59,.22,e[4]),n.restore()}}function wf(n,e,t,i,r,s,o){if(r<.5)return;n.save(),n.translate(t,i),ln(n,0,0,r*2.23,e[2]);let a=n.createRadialGradient(-r*.21,-r*.18,0,0,0,r);a.addColorStop(0,"#0f0928"),a.addColorStop(.71,e[0]),a.addColorStop(.92,e[1]),a.addColorStop(1,e[2]),ut(n,0,0,r,a),ut(n,0,0,r,e[0],r*.22),ut(n,0,0,r,e[3],r*.11),ut(n,0,0,.98*r,e[4],.066*r,-1.83,-.43);let c=s*5;for(let l of[1,-1]){let u=c+(l<0?vt:0);ut(n,0,0,r*1.24,e[1],.13*r,u,u+2.1),ut(n,0,0,r*1.24,e[3],.07*r,u,u+1.82),ae(n,"star",1.24*r*Xt(u),1.24*r*nt(u),r*.41,.19,e[4])}o&&(ae(n,"crown",0,0,r,0,e[3],e[0],.12),ae(n,"shard",0,-1.21*r,.21*r,1.57,e[2])),n.restore()}function Tf(n){let e=qc(n);return e*(.64+.36*e)}function Mf(n,e,t,i,r,s){switch(t){case"ember":ae(n,"blaze",i,r,s,-1.48,e[2],e[0],.2),ae(n,"blaze",i,r+s*.17,s*.62,-1.56,e[4]);break;case"brook":ae(n,"drop",i,r,s,1.57,e[2],e[0],.19),ae(n,"drop",i-s*.14,r+s*.23,s*.38,1.57,e[4]);break;case"fern":Yn(n,e,i,r,s,-.75);break;case"voltclaw":ae(n,"spark",i,r,s*.89,.08,e[3],e[0],.18),ae(n,"spark",i,r,s*.62,.08,e[4]);break;case"ashdrift":for(let[o,a]of[[-.38,.2],[.37,.15],[0,-.34]])ut(n,i+s*o,r+s*a,s*.51,e[0]),ut(n,i+s*o,r+s*a,s*.38,e[3]);break;default:ae(n,"crescent",i+s*.18,r,s,3.7,e[3],e[0],.22),ae(n,"star",i+s*.33,r-s*.21,s*.36,0,e[4],e[0],.12)}}function O0(n,e,t,i,r,s){for(let o of[-1,1]){let a=o*i*(.72+.33*nt(11*r+o)),c=i*(.91+.44*Xt(r*10+o)),l=new Path2D;l.moveTo(-t,0),l.bezierCurveTo(-t*.69,a*3,-t*.31,-o*c*s,0,0),l.bezierCurveTo(-t*.32,-o*(c-i*.16)*s,-t*.69,a*2.19,-t,0);let u=n.createLinearGradient(-t,0,0,0);u.addColorStop(0,e[1]+"00"),u.addColorStop(.36,e[2]+"e6"),u.addColorStop(.85,e[3]),u.addColorStop(1,e[4]),n.fillStyle=u,n.fill(l)}}function Ab(n,e,t,i,r){let s=ba[e.element||""]||e.id,o=1-(1-r)**3;for(let a=0;a<5;a++){let c=a*Ma/5-.61+r*.88,l=i*(.24+.15*tn(a+3))*(1-.61*r),u=i*(.43+1.03*o),h=Xt(c)*u,d=nt(c)*u;s==="fern"?Yn(n,t,h,d,l,c+r):s==="voltclaw"?ae(n,"spark",h,d,l,c+vt*.5,t[3],t[0],.17):s==="brook"?ae(n,"drop",h,d,l,c,t[3],t[1],.21):s==="ashdrift"?(ut(n,h,d,l,t[0]+"b5"),ut(n,h,d,l*.76,t[3])):s==="ember"?ae(n,"blaze",h,d,l*1.4,c,t[3],t[1],.19):ae(n,"crescent",h,d,l,c+.38,t[3],t[0],.2)}}function Eb(n,e,t,i){let r=ct(i/.17),s=(2.13-r*1.28)*t;Xc(n,e,0,0,t*(.55+r*.46),i*5);for(let o=0;o<6;o++){let a=o*vt/3-r*.75;ae(n,"shard",Xt(a)*s,nt(a)*s,t*(.14+.23*(1-r)),a,e[3],e[0],.19)}}function Cb(n,e,t,i,r){for(let s=-1;s<=1;s++){let o=i*(s?.64:1),a=t*(s?.78:1),c=i*s*(1+.22*nt(8*r)),l=n.createLinearGradient(-a,0,0,0);l.addColorStop(0,e[1]+"00"),l.addColorStop(.45,e[2]),l.addColorStop(1,e[4]),n.beginPath(),n.moveTo(-t,0),n.quadraticCurveTo(-a*.43,c*1.47+o*.87,0,c),n.quadraticCurveTo(-a*.43,c*1.47-o*.87,-t,0),n.fillStyle=l,n.fill(),ae(n,"shard",-o*1.17-Math.abs(c),c,1.18*o,.02*s,e[3],e[0],.21),ae(n,"shard",-o*.98-Math.abs(c),c,.79*o,.02*s,"#ffffff")}}function Rb(n,e,t){let i=Sa((e.p-jt)/.31);if(i>=1)return;let r=e.reduced?.36:ct(i*2.45),s=t*(e.reduced?1.11:.7+.84*r);n.save(),n.translate(e.target.x,e.target.y),n.globalAlpha*=1-ct((i-.38)/.62);for(let a=0;a<4;a++){let c=vt*.5*a+.08,l=c+vt*.5-.16;ut(n,0,0,s,"#8c380e",3.3,c,l),ut(n,0,0,s,"#fff28c",1.7,c,l),ae(n,"star",Xt(c-.08)*s,nt(c-.08)*s,t*.33,c+.12,"#ffec70","#7c2b18",.17)}let o=e.reduced?0:1-ct(i*2.46);if(o>0){let a=t*o*1.35;ae(n,"star",0,0,a,.21,"#ffd34d","#792c1a",.054),ae(n,"star",0,0,a*.72,.98,"#fff8a5"),ae(n,"star",0,0,a*.8,.21,"#ffffff")}n.restore()}function Pb(n,e,t,i,r){let{id:s,p:o,move:a}=e,c=qc(o),l=i*Tf(o),u=ur(l,(a==="ultimate"?15:12)*r)*(1-ct((o-jt)/.088));if(u<.5)return;r=ur(r,u*.28);let h=a==="attack"||a==="mark";n.save(),n.globalAlpha*=1-ct((o-jt)/.095),n.translate(l,0),ln(n,-r,0,r*2.16,t[2]);let d=_a(e.target.y-e.source.y,e.target.x-e.source.x);if(a==="attack")Cb(n,t,u,r,c);else if(a==="mark"){O0(n,t,u,r*1.21,c,2.78);for(let m=0;m<5;m++){let y=(tn(m)-c+1)%1;ae(n,"star",-y*u,nt(vt*y*2)*r*.68,r*.36*nt(vt*y),m+c,t[4],t[1],.11)}n.save(),n.translate(-.81*r,0),n.rotate(-d),ut(n,0,0,r*1.09,t[0]+"cd"),Xc(n,t,0,0,r*1.13,c*1.34),Mf(n,t,ba[e.element||""]||s,0,0,r*.78),n.restore()}else{let m=a==="ultimate";O0(n,t,u,r*(m?1.44:1.18),c,m?3.57:2.32),s==="ember"||s==="duskfire"?G0(n,t,u,r,o,s==="duskfire"):s==="brook"?Mb(n,t,u,r,o):s==="fern"?Sb(n,t,u,r,o):s==="voltclaw"||s==="nightbolt"?wa(n,t,u,r,o,s==="nightbolt"):s==="ashdrift"?Wc(n,t,u,r,o):s==="cinderwing"?(m||Wc(n,t,u,r*.92,o),Tb(n,t,u,r*(m?1:.78),o)):(wb(n,t,u,r,o,s==="wraith"),s==="umbra"&&!m&&(n.save(),n.translate(-r,0),n.rotate(-_a(e.target.y-e.source.y,e.target.x-e.source.x)),wf(n,t,0,0,r,o,!1),n.restore()))}if(a==="ultimate"&&o<jt&&(n.save(),n.translate(-r*.94,0),n.rotate(s==="ember"?vt*.5:-d),n.globalAlpha*=1-ct((o-.5)/.07),Sf(n,s,t,r*(.88+.42*ct(c*2)),c,!0),n.restore()),!h)for(let m=0;m<12;m++){let y=(tn(m)-c*1.23+2)%1,x=nt(y*vt),p=-u*y,f=(m%2?-1:1)*r*(.97+tn(m+3)*1.18)*x;s==="brook"?Hi(n,t,p,f,x*r*.21):s==="fern"?Yn(n,t,p,f,x*r*.33,m+c*5):m%3?ut(n,p,f,x*r*.11,t[m%2+3]):ae(n,"star",p,f,x*r*.33,m+c,t[4],t[1],.1)}n.restore()}function Xc(n,e,t,i,r,s){ut(n,t,i,r,e[0],2.9),ut(n,t,i,r,e[3],1.55);for(let o=0;o<4;o++){let a=s+o*vt*.5;ut(n,t,i,r*.78,e[4],1.6,a+.16,a+1.41),ae(n,"shard",t+Xt(a)*r,i+nt(a)*r,r*.39,a,e[3],e[0],.19)}}function Ib(n,e,t,i,r){let s=ct((e.p-.37)/.2);if(!s)return;let o=1-Tf(e.p),a=e.target.x+(e.source.x-e.target.x)*o,c=e.target.y+(e.source.y-e.target.y)*o,l=i.x-a,u=i.y-c,h=Hc(l,u)*s;if(n.save(),n.translate(a+l*s,c+u*s),n.rotate(_a(u,l)),n.globalAlpha*=1-ct((e.p-jt)/.12),e.id==="voltclaw"||e.id==="nightbolt")wa(n,t,h,r*.87*s,e.p,e.id==="nightbolt");else{let d=new Path2D;d.moveTo(-h,0),d.quadraticCurveTo(-h*.38,-r*1.42*s,0,0),Ft(n,d,t[2]+"55",r*.87*s),Ft(n,d,t[0],r*.37*s),Ft(n,d,t[2],r*.22*s),e.id==="umbra"?wf(n,t,0,0,r*.93*s,e.p,!1):e.id==="ashdrift"?Wc(n,t,ur(h,r*5),ur(r*s,h*.22),e.p):ae(n,"star",0,0,r*.81*s,.2,t[3],t[1],.21)}n.restore()}function Db(n,e,t,i,r){if(!(i<1)){n.save(),n.translate(t.x,t.y),n.scale(1,.59),ln(n,0,0,i*1.65,e[2]),ut(n,0,0,i,e[0]+"da"),ut(n,0,0,i,e[3],2);for(let s=0;s<3;s++){let o=s*Ma/3+r*8;ae(n,"crescent",Xt(o)*i*.76,nt(o)*i*.76,i*.91,o,e[2],e[0],.064),ae(n,"star",Xt(o)*i,nt(o)*i,i*.26,o,e[4])}n.restore()}}function W0(n,e,t,i){ae(n,"shield",0,0,t,0,e[0]+"dc",e[0],.2),ae(n,"shield",0,0,t,0,e[1]+"ac",e[3],.11),ae(n,"shield",0,0,t*.78,0,e[0],e[2],.06);for(let r of[-1,1]){n.save(),n.scale(r,1);for(let s=0;s<3;s++)ae(n,"thorn",t*(.92-s*.11),t*(s*.47-.43),t*i*(.66-s*.08),-.15+s*.24,e[2],e[0],.13);n.restore()}Yn(n,e,0,-t*.03,.66*t,-1.19)}function X0(n,e,t,i){ae(n,"crystal",0,0,t,i,e[2],e[0],.15),ae(n,"crystal",0,0,t*.92,i,e[1],e[3],.065),ae(n,"facet",0,0,t,i,e[4]),ae(n,"shard",-t*.13,0,t*.7,i+1.61,e[3])}function va(n,e,t,i){ae(n,"slash",0,0,t,i,e[2],e[0],.15),ae(n,"slash",0,0,t,i,e[3],e[2],.09),ae(n,"slash",0,0,t*.9,i,e[4])}function Nb(n,e,t,i){let r=e.source,s=e.target,o=qc(e.p),a=r.x<s.x?-1:1;n.save(),n.globalAlpha*=1-ct((e.p-jt)/.065);for(let c=6;c>=0;c--){let l=o-c*.055;if(l<0)continue;let u=1-l,h=u*u*r.x+2*l*u*(r.x+a*e.size*.25)+l*l*s.x,d=u*u*r.y+2*l*u*(s.y-e.size*.97)+l*l*s.y,m=i*(c===0?.92:.56-.079*c)*ct(o*5);m<.25||(c===0&&ln(n,h,d,i*2,t[2]),e.id==="brook"?Hi(n,t,h,d,m*.79):Yn(n,t,h,d,m,a*vt*(l-.42)))}n.restore()}function z0(n,e,t,i,r){n.save(),n.globalAlpha*=ct((r-.16)/.22)*(1-ct((r-.55)/.29));for(let s=0;s<9;s++){let o=(tn(s)+r*2.6)%1,a=t.x+((s-4)*.74+.4-o)*i,c=t.y+(o-.88)*i*5.3,l=i*(.29+.15*tn(s+4))*nt(o*vt);ae(n,"drop",a,c,l,1.78,e[2],e[0],.16),ae(n,"drop",a,c,l*.53,1.78,e[4])}n.restore()}function Fb(n,e,t,i,r){let{id:s,p:o}=e;if(s==="nightveil"&&o<.42)return;let a=s==="nightveil"?ct((o-.42)/.15):Tf(o),c=i*a,l=ur(c,r*10)*(1-ct((o-jt)/.08));if(!(l<.5)){if(r=ur(l*.31,r),n.save(),n.translate(c,0),n.globalAlpha*=1-ct((o-jt)/.08),ln(n,-r,0,2*r,t[3]),s==="voltclaw"||s==="nightbolt"){for(let u of[-1,1])n.save(),n.translate(0,u*r*.69*nt(a*vt)),wa(n,t,l,r*.74,o+.73*u,s==="nightbolt"),n.restore();s==="nightbolt"?va(n,t,1.38*r,.52):ae(n,"spark",0,0,r*1.1,.68,t[3],t[0],.24)}else if(s==="cinderwing"||s==="nightveil"){let u=nt(vt*a);for(let h of[-1,1]){let d=h*r*(1.65*u+.34),m=new Path2D;m.moveTo(-l,0),m.quadraticCurveTo(-l*.52,-d,d*.38,d),Ft(n,m,t[0],r*.43),Ft(n,m,t[2],r*.29),Ft(n,m,t[3],r*.09),ae(n,"crescent",0,d,1.23*r,-h*.29,t[2],t[0],.12),ae(n,"crescent",0,d,r,-h*.29,t[4])}}else if(s==="ashdrift"){Wc(n,t,l,r,o);for(let u=0;u<5;u++)Hi(n,t,-l*tn(u),r*(u%2?-1:1)*nt(u+o*6),r*.21)}else if(s==="ember"||s==="duskfire"){G0(n,t,l,r*.85,o,s==="duskfire");for(let u=0;u<7;u++){let h=tn(u),d=h*o*6+u*2.4,m=r*nt(h*vt)*1.43;ae(n,"blaze",-h*l,m*Xt(d),r*(.24+.22*h),.1*nt(d),t[s==="ember"?3:1],t[s==="ember"?1:0],.26)}s==="duskfire"&&ut(n,-.79*r,0,r*.53,t[0])}else{for(let u of[-1,1]){let h=u*r*(1.36+.82*nt(13*o)),d=new Path2D;d.moveTo(-l,0),d.bezierCurveTo(-l*.73,h*2,-l*.27,-h*2,0,0),Ft(n,d,t[0]+"b0",.52*r),Ft(n,d,t[2],.36*r),Ft(n,d,t[3],.13*r),ae(n,"star",-l*.72,u*r*1.22,r*.32,o,t[4])}if(s==="brook"){for(let u=0;u<8;u++)Hi(n,t,-tn(u)*l,r*(u%2?-1:1)*(.62+.82*nt(o*13+u)),r*(.15+.16*tn(u+3)));Hi(n,t,-r*.52,0,r*.79)}else s==="fern"?(Yn(n,t,-l*.39,r*.63,r*.92,-.87),Yn(n,t,-l*.67,-r*.63,r*.92,.78),W0(n,t,r*.73,1)):s==="wraith"?X0(n,t,r,1.57):(ae(n,"shard",0,0,r*1.28,0,t[2],t[0],.28),ae(n,"shard",0,0,r*.84,0,t[4]))}n.restore()}}function V0(n,e,t,i,r,s,o){if(s<=0||s>=1)return;n.save(),n.translate(e.x,e.y);let a=t.x-e.x,c=t.y-e.y,l=ct(s);n.rotate(_a(c,a));let u=Hc(a,c),h=u*l,d=(o?-1:1)*nt(l*vt)*ur(u*.21,r*5);n.globalAlpha*=1-ct((s-.78)/.22);let m=new Path2D;m.moveTo(0,0),m.quadraticCurveTo(h*.57,d*1.6,h,d),Ft(n,m,i[0]+"bf",.54*r),Ft(n,m,i[2],.39*r),Ft(n,m,i[3],.12*r),ln(n,h,d,r*1.78,i[2]),o?(ae(n,"thorn",h,d,1.48*r,.58,i[3],i[0],.16),Yn(n,i,h-r*.77,d,r*.73,-.4)):(ae(n,"shard",h,d,r*1.46,0,i[3],i[0],.22),ae(n,"shard",h,d,r*.79,0,i[4])),n.restore()}function Ub(n,e,t,i,r){let{id:s,reduced:o}=e,a=o?.25:r,c=ct(a*3.6);if(i*=o?.72:.88+c*.45,ln(n,0,0,i*1.7,t[2]),s==="brook"){for(let l=0;l<9;l++){let u=(tn(l)+a*1.4)%1,h=(l-4)*i*.37,d=i*(u*2.17-1.26);ae(n,"drop",h,d,i*.28*nt(u*vt),1.67,t[3],t[0])}ae(n,"cross",0,-i*a*.36,i*.85,.04,t[2],t[0],.18),ae(n,"cross",0,-i*a*.36,i*.63,.04,t[4])}else if(s==="fern")W0(n,t,i,c);else if(s==="ember"||s==="duskfire"){let l=s==="duskfire",u=e.kindled?1.24:1,h=e.kindled?7:5;for(let d=0;d<h;d++){let m=d/(h-1)-.5,y=(.8+Xt(m*vt)*.55)*u,x=m*i*(l?3-2*c:1.74+c),p=i*(.82-c*y*.61+nt(d+a*6)*.14),f=-vt*.5+m*.41*(l?-1:1);ae(n,"blaze",x,p,y*i*.75,f,t[l?0:2],t[l?2:0],.11),ae(n,"blaze",x,p+.1*i,y*i*.51,f,t[l?2:3]),ae(n,"blaze",x,p+.18*i,y*i*.27,f,t[l?3:4])}l&&Gc(n,t,i*(.47+.4*c),a*3)}else if(s==="voltclaw"){for(let l=0;l<4;l++)n.save(),n.rotate(l*vt*.5+.43*a),n.translate(i*.96,i*.96),wa(n,t,i*1.92,i*.26,a*.48+l,!1),n.restore();ae(n,"spark",0,0,i*.83,0,t[2],t[0],.22),ae(n,"spark",0,0,i*.65,0,t[4])}else if(s==="ashdrift"){for(let l=0;l<6;l++){let u=l*2.4+a*.66,h=i*(.44+.16*tn(l)),d=Xt(u)*i*.9,m=nt(u)*i*.53-a*i*.55;Hi(n,t,d,m,h),ae(n,"star",d+h*.46,m-h*.66,h*.45,u,t[3])}ae(n,"drop",0,-i*.12,i*.74,vt*.5,t[3],t[0],.14),ae(n,"drop",0,-i*.1,i*.41,vt*.5,t[4])}else if(s==="wraith")for(let l of[-1,1,0])n.save(),n.translate(i*l*.58,i*.12*l*l),n.rotate(l*.57),X0(n,t,i*(l?.81:1.08),0),n.restore();else if(s==="umbra"){for(let l=0;l<3;l++){let u=l*Ma/3+a*3;ae(n,"crescent",i*.45*Xt(u),i*.45*nt(u),i*.95,u+.61,t[2],t[0],.17),ae(n,"crescent",i*.46*Xt(u),i*.46*nt(u),i*.79,u+.61,t[3])}ae(n,"shard",0,0,i*.82,vt*.5,t[3],t[0],.11)}else if(s==="nightveil")for(let l=0;l<3;l++)va(n,t,i*1.05,l*vt*.33+a);else va(n,t,i*1.42,-.11),va(n,t,i*1.42,1.46),s==="nightbolt"?ae(n,"spark",0,0,i*.94,0,t[3],t[0],.15):ae(n,"blaze",0,0,i*.63,-1.51,t[3],t[1],.13)}function H0(n,e,t,i,r,s=!1){let{move:o,id:a,p:c,reduced:l}=e,u=o==="ultimate"&&!s,h=Sa((c-jt)/(1-jt)),d=1-(1-h)**3;if(n.save(),n.translate(i.x,i.y),n.globalAlpha*=1-ct((h-.31)/.69),e.dodged&&!s){if(!l)for(let p of[-1,1])ae(n,"crescent",p*r*(.64+d),0,r*.9,p<0?vt:0,t[3],t[1]);n.restore();return}if(o==="signature"){if(Ub(n,e,t,r,h),!l){let p=r*(1-ct(h*4.3));p>.5&&Gc(n,t,p*.83,.34);for(let f=0;f<(s?4:8);f++){let w=f*2.4,v=r*(1-.83*h)*(.13+.13*tn(f+4)),g=r*(.37+d*(1.47+tn(f)*.74));ae(n,f%2?"shard":"star",Xt(w)*g,nt(w)*g,v,w,t[3],t[1],.18)}}n.restore();return}if(l){o==="mark"?(Xc(n,t,0,0,r*.76,0),Mf(n,t,ba[e.element||""]||a,0,0,r*.49)):u?(Sf(n,a,t,r*.59,.14),ae(n,"star",0,0,r*.18,0,t[4])):o==="attack"?ae(n,"slash",0,0,r*.81,-.21,t[3],t[0],.18):ae(n,"star",0,0,r*.37,.24,t[3],t[0],.14),n.restore();return}let m=r*(.47+.7*d);if(u&&(n.save(),n.translate(0,r*d*.42),Sf(n,a,t,m*.86*(1-.25*ct((h-.43)/.46)),h),n.restore()),!u&&o!=="attack"&&o!=="mark"&&Ab(n,e,t,r,h),o==="mark")ut(n,0,0,r*(.69+d*.42),t[0]+"ab"),Xc(n,t,0,0,r*(.69+d*.42),h*.78),Mf(n,t,ba[e.element||""]||a,0,0,r*.78);else if(o==="attack")for(let p=-1;p<=1;p++)va(n,t,r*(p?.97:1.34),-.07+p*.26);else if(u&&a==="umbra")ut(n,0,0,m*1.48,t[3],1.7*(1-h));else for(let p of[.05,vt+.05])ut(n,0,0,m*1.31,t[0]+"88",2.45*(1-h),p+h,p+h+1.93),ut(n,0,0,m*1.31,t[3],1.65*(1-h),p+h,p+h+1.93);for(let p=0;p<(s?4:u?14:8);p++){let f=p*2.39996,w=r*(.38+d*(1.27+tn(p*4)*.91)),v=r*(1-.87*h)*(.09+.089*tn(p)),g=Xt(f)*w,b=nt(f)*w+h*h*r*.61;p%3===1?ae(n,"star",g,b,v,f+h,t[4],t[1],.15):a==="fern"?Yn(n,t,g,b,v*1.12,f+h*3):a==="brook"?Hi(n,t,g,b,v*.66):a==="ashdrift"?ut(n,g,b,v*.81,t[2],v*.32):ae(n,"shard",g,b,v*1.46,f,t[3],t[1],.17)}let y=r*(1-ct(h*2.41)),x=u&&a==="umbra"?.36:o==="mark"||o==="attack"?.46:.77;y>.5&&Gc(n,t,y*x,-.31),n.restore()}function q0(n,e){let{id:t,p:i,source:r,target:s,size:o,move:a,reduced:c,others:l}=e;if(!(i>0&&i<1&&o>0))return;let u=s.x-r.x,h=s.y-r.y,d=a==="signature",m=a==="ultimate",y=ba[e.element||""],x=d&&kb[t]||a==="mark"&&ms[y]||a==="skill"&&t==="cinderwing"&&ms.ashdrift||ms[t]||ms.ember,p=gs(11,ur(o*.104,21))*(m?1.32:a==="skill"||d?1:a==="mark"?.8:.67);if(n.save(),n.lineJoin=n.lineCap="round",!c){if(d&&t==="nightveil"&&e.home){let f=ct((i-.12)/.14)*(1-ct((i-.33)/.17))+ct((i-.67)/.12)*(1-ct((i-.81)/.19));Db(n,x,e.home,p*2.55*f,i)}if(i<.31){let f=ct(i/.13)*(1-ct((i-.14)/.17));n.save(),n.translate(r.x,r.y),n.globalAlpha*=f,m&&Eb(n,x,p,i),Gc(n,x,p*.68*f,.25),n.restore()}if(d&&t==="brook"){z0(n,x,s,p,i);for(let f of l)z0(n,x,f,p*.85,i)}else if(i>.37&&i<jt+.12)for(let f of l)Ib(n,e,x,f,p*.68);if(i>.12&&i<jt+.095&&(d&&e.self?Nb(n,e,x,p):(n.save(),n.translate(r.x,r.y),n.rotate(_a(h,u)),e.dodged&&(n.globalAlpha*=1-ct((i-.34)/.23)),d?Fb(n,e,x,Hc(u,h),p):Pb(n,e,x,Hc(u,h),p),n.restore())),e.caster&&d&&t==="umbra"&&i>=jt)for(let f of e.dodged?l:[s,...l])V0(n,f,e.caster,x,p*.83,(i-jt)/.4,!1);if(e.caster&&e.reflections?.length)for(let f of e.reflections)V0(n,f,e.caster,ms.fern,p*.98,(i-jt)/.19,!0)}if(i>=jt){H0(n,e,x,s,p*1.47);for(let f of l)H0(n,e,x,f,p*.94,!0);if(e.critical&&!e.dodged&&Rb(n,e,p*(m?1.73:1.49)),e.shattered?.length&&!c){let f=Sa((i-jt)/.32);for(let w of e.shattered)for(let v=0;v<6;v++){let g=v*Ma/6+.38,b=p*(.6+(1-(1-f)**3)*2);ae(n,"shard",w.x+b*Xt(g),w.y+b*nt(g)+f*f*p,p*.81*(1-f),g+f*2,"#adffff","#3255b2",.16)}}if(e.caster&&e.reflections?.length){n.save(),n.translate(e.caster.x,e.caster.y),n.globalAlpha*=1-ct((i-.76)/.19);for(let f of[-1,1])ae(n,"thorn",-f*p*.35,p*.62,p*1.44,f<0?-1.58:0,ms.fern[3],ms.fern[0],.16);n.restore()}}n.restore()}var vt,nt,Xt,ur,gs,Hc,_a,Ma,jt,Sa,ct,tn,ms,bb,bf,qc,ba,Lb,Sf,kb,Z0=Ve(()=>{ie();B0();({PI:vt,sin:nt,cos:Xt,min:ur,max:gs,hypot:Hc,atan2:_a}=Math),Ma=vt*2,jt=.57,Sa=n=>ur(1,gs(0,n)),ct=n=>(n=Sa(n),n*n*(3-2*n)),tn=n=>(n+1)*.61803399%1,ms={ember:["#922340","#eb3419","#ff8c11","#ffe052","#fffbe1"],brook:["#153d9b","#067be3","#06d2f5","#83fff5","#f5fffe"],fern:["#114b45","#008143","#6dcd18","#cfff52","#ffffc8"],voltclaw:["#4c2868","#ce640f","#ffbc08","#ffef51","#fffdea"],ashdrift:["#463a60","#7a7092","#bbb0ce","#ffdac3","#fff4e7"],cinderwing:["#432546","#9b2536","#ff551f","#ffac3f","#ffefab"],duskfire:["#391433","#670849","#f42341","#ff773a","#ffdb89"],nightveil:["#162450","#2858aa","#2dcafa","#8fffff","#efffff"],wraith:["#221746","#6535b6","#bb92fa","#71fff0","#ebffff"],nightbolt:["#1e163e","#5330b1","#b559fc","#ffe353","#ffffca"],umbra:["#170b37","#571370","#c933a9","#ffd366","#fff7bf"]};bb={star:"M-1 0Q-.12 -.07 0 -1.45Q.11 -.12 1 0Q.12 .07 0 1.45Q-.11 .12 -1 0",drop:"M-1 0Q.7 -1.05 .95 0Q.69 1.05 -1 0",leaf:"M-1 0Q-.38 -1.1 1 0Q-.35 1.1 -1 0",vein:"M-1 0Q-.39 -.92 1 0Q.03 -.18 -1 0",slash:"M-1 -.85Q.32 -.15 .83 1Q.16 .21 -1 -.85",shield:"M0 -1.1 Q.45 -.75 .91 -.78 Q.98 .51 0 1.12 Q-.98 .51 -.91 -.78 Q-.45 -.75 0 -1.1",cross:"M-.32 -.89H.32V-.32H.89V.32H.32V.89H-.32V.32H-.89V-.32H-.32Z",spark:"M.46 -1.19L-.88 .24H-.21L-.48 1.14L.83 -.32H.17Z",crystal:"M0 -1.27L.51 -.39L.36 .54L0 .92L-.36 .54L-.51 -.39Z",facet:"M0 -1.27L.51 -.39L0 -.18L-.51 -.39Z",shard:"M-1 0L.28 -.34 1 0 .25 .32Z",blaze:"M.5 -.7Q-.32 -.94 -1 -.12Q-.75 -.22 -.52 -.14Q-.85 0 -.93 .36Q-.38 .12 0 .37Q.4 .62 1 .25Q.54 .35 .39 -.01Q.62 -.03 .82 -.32Q.56 -.18 .22 -.38Q.16 -.51 .5 -.7",crescent:"M-.18 -1C.92 -.72 .92 .72 -.18 1C.23 .68 .23 -.68 -.18 -1",crown:"M-.55 -.76L-.75 -1.38L-.27 -1.1L0 -1.73L.27 -1.1L.75 -1.38L.55 -.76Q0 -.97 -.55 -.76Z",feather:"M0 0C.44 -.22 .80 -.8 1 -.99Q.95 -.41 .60 -.19Q.75 -.24 .82 -.24Q.54 .18 0 0Z",thorn:"M0 0Q.8 -.26 .98 -.84Q.91 .28 0 0"},bf={};qc=n=>Sa((n-.12)/(jt-.12));ba={Fire:"ember",Water:"brook",Nature:"fern",Electric:"voltclaw",Smoke:"ashdrift",Dark:"nightveil"};Lb={stamp:ae,halo:ln,circle:ut,leaf:Yn,bubble:Hi,eclipse:wf,bolt:wa,seed:tn,ease:ct},{crest:Sf}=U0(Lb);kb={brook:["#064e69","#048482","#1de8ba","#9affee","#f9ffff"],ashdrift:["#302352","#66428b","#9b5dc4","#c1fa83","#f5ffbf"],wraith:["#292664","#3255b2","#58cdff","#adffff","#ffffff"]}});function Q0(n,e,t,i){let r=n.find(m=>m.delta<0&&!m.upkeep),s=m=>n.some(y=>y.label===m),o=i&&(s("Ward")||s("Veil")),a=i&&s("Dodge"),c=!!r&&r.label==="Reflect",l=!!r?.critical,u=r?jn(1,-r.delta/e):0,h=r?(.26+Math.sqrt(u)*.96)*(t?1:.7)*(o?.6:l?1.25:1):0,d=!i&&(s("Thorns")||s("Ward")||s("Veil")||n.some(m=>m.delta>0));return{events:n,hit:r,guard:o,dodge:a,reflect:c,critical:l,force:h,help:d}}function Y0(n,e,t,i,r,s,o,a,c,l,u,h,d,m,y){let x=c==="attack",p=c==="ultimate",f=c==="mark",w=e.x-n.x,v=e.y-e.w*.39-(n.y-n.w*.39),g=An(1,zb(w,v)),b=n.w,M=s&&!h,T=M?u<.17?u*.235/.17:u<.48?.235+(u-.17)*.39/.31:.625+(u-.48)*.375/.52:r,E=M?Jn(u,0,.135,.31):0,_=M?Jn(u,.135,x?.5:.38,.885):0,S=M?Jn(u,.67,.84,.99):0,A=M&&t==="nightveil"&&c==="signature",C=A?Jn(u,.15,.32,.48)+Jn(u,.65,.8,.98):0,L=A?Br((u-.3)/.05)*(1-Br((u-.78)/.05)):0,D=x?.44:p?.14:l?.07:f?.1:.25,N=_*(p?.156:l?.1:x?.055:f?.028:.07),B=_*jn(b*D,g*(x?.235:.16))-jn(g*.08,b*.05)*(E+S*.34)+L*g*.235,F=a.reflect?.71:.57,G=h?0:a.force*Jn(u,F,F+.085,.93),O=G-(h?0:.16*a.force*Jn(u,.765,.895,1)),H=h||!a.dodge?0:Jn(u,.36,.565,.88),ee=h||!a.guard?0:Jn(u,.32,.53,.78),fe=h||!a.help?0:Jn(u,.52,.71,.96),oe=o&&!h?Br((u-.73)/.255):0,se=.113*O+.07*oe,Q=b*(1-oe*.99)*(1-C*.999),K=n.x+w/g*(B-se*b)-i*b*(H*.13+.023*O),me=n.y+v/g*(B-se*b),de=(N-.027*E-.021*S+.079*G+.135*H-.024*ee+.043*fe+.14*oe+.4*C)*b,Ue=Math.atan2(v,Math.abs(w)+1)*.15*_-.073*E+.05*S-.164*O+.058*ee+.09*H-.065*fe+.68*oe,wt=i*Ue,U=9*E-12*_+18*H+8*G+5*ee+11*oe,st=Q*((M?.51:.475)+An(0,-Ue)*.57),Be=Q*(.43+An(0,Ue-.08)*.45),De=i===1?st:Be,Ae=i===1?Be:st,pt=Q*((t==="umbra"?.8:.75)+Math.abs(Ue)*.3),Ee=Wi(K,De+2,y-Ae-2),Ye=Wi(me-de,d+pt,m-Q*.16);return{gone:oe,hidden:C,lift:n.y-Ye,move:{id:t,x:Ee,y:Ye,w:Q,dir:i,pose:M?"strike":"idle",p:T,tilt:wt,yaw:U,left:De,right:Ae,height:pt}}}function J0(n,e,t,i,r,s,o,a){let{w:c,h:l,top:u,bottom:h}=n,d=s==="ultimate",m=s==="signature",y=Jn(r,.02,.45,.965),x=Jn(r,.57,.616,.82),p=d?.086:m?.049:s==="mark"?.019:.03,f=a?0:jn(1.45,o.force),w=1+y*p+x*f*(o.critical?.049:d?.036:.018),v=c,g=0,b=l,M=0;for(let{move:I,a:B}of e){v=jn(v,I.x-I.left,B.x-B.w*.425),g=An(g,I.x+I.right,B.x+B.w*.425),b=jn(b,I.y-I.height);let F=Math.abs(B.x-c/2)>n.dockWidth/2+17;M=An(M,I.y+.08*I.w,jn(h,B.y+.19*B.w+(F?14:33)))}let T=An(1,jn(w,(c-4)/An(1,g-v),(h-u)/An(1,M-b))),E=Br((r-.21)/.36),_=t.x+(i.x-t.x)*E,S=(t.y-.4*t.w)*(1-E)+(i.y-.4*i.w)*E,A=x*f*(o.critical?3.4:d?2.8:1.65),C=(c/2-_)*(T-1)+Bb(92*r)*A,L=(l/2-S)*(T-1)+Ob(81*r)*A*.8,D=Wi(C,2-v+(c/2-v)*(T-1),c-2-g+(c/2-g)*(T-1)),N=Wi(L,u-b+(l/2-b)*(T-1),h-M+(l/2-M)*(T-1));return{scale:T,x:D,y:N,vignette:(d?.32:o.critical?.19:0)*y}}function Vb(n,e,t){let{events:i,hit:r,critical:s,guard:o,reflect:a}=n,c=i.filter(M=>M.upkeep),l=-c.reduce((M,T)=>M+T.delta,0),u=i.reduce((M,T)=>M+An(0,T.delta),0),h=i.find(M=>!M.upkeep&&["Thorns","Freeze","Poison","Cleanse","Shatter","Kindle","Detonate","Pierce","Stun","Immune","+1 focus","\u22121 focus"].includes(M.label))?.label,d=i.find(M=>["Dodge","Veil","Ward","Haze","Burn"].includes(M.label))?.label,m=u?"+"+u:r?"\u2212"+Math.abs(r.delta):l?"\u2212"+l:h||d;if(!m)return;let y=a&&u?"\u2212"+Math.abs(r.delta):"",x=r?.factor??1,p=x!==1&&!s?"\xD7"+x:"",f=e?a?"Reflect KO":"KO":a?"Reflect":o?"Guard":l&&!r&&!u?c[0].label:(r||u?h:"")||p,w=l&&(r||u)?"\u2212"+l:"",v=[s?"CRIT":"",f,y||w].filter(Boolean).join(" \xB7 "),g=e||a?Gi.coral:s?Gi.gold:u?Gi.green:x>1?Gi.gold:Gi.ice,b=s?Gi.gold:u?Gi.green:r||l?t?"#fff1ac":"#ffbea3":Gi.ice;return{title:v,value:m,color:g,ink:b,numeric:!!(r||l||u)}}function j0(n,e,t,i,r,s,o){if(t<.57)return;let{scale:a,x:c,y:l}=o,{top:u,w:h,h:d,bottom:m}=s,y=i?.5:(t-.57)/.43,x=(w,v,g)=>v+(w-v-g)/a,{tall:p}=s,f=x(u+3,d/2,l);for(let w of e){let{a:v,reaction:g,primary:b,ko:M,move:T}=w;if(!g.events.length)continue;let E=Vb(g,M,w.s!==r);if(!E)continue;let{title:_,value:S,color:A,ink:C,numeric:L}=E,D=v.w<100,N=i?1:1+.11*Jn(y,0,.145,.44),I=Wi(v.w*(b?.22:.18),D?16:20,b?34:28)*(L?1:.77)*(g.critical?1.12:1),B=Wi(I*.46,10,14),F=jn(An(60,v.w*.87),h*.3);n.save(),n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",n.font="900 "+B+"px system-ui,sans-serif";let G=_?jn(F,n.measureText(_).width+12):0,O=_?B+6:0,H="900 "+I+"px system-ui,sans-serif";n.font=H;let ee=An(G,jn(F,n.measureText(S).width))*.5*N+3,fe=x(3,h/2,c)+ee,oe=x(h-3,h/2,c)-ee,se=.14*Br(y/.87),{reserve:Q}=w,K=p&&Q&&w.s===1,me=!p&&Q&&m-u<430,de=K?v.y+v.w*(.34-se)+41+O+I*.45:v.y-v.w*((me?.46:.97)+se),ge=jn(x(m-8,d/2,l)-I/2,An(de,f+(O+I*.54)*N)),Ue=Wi((ge-de)/An(1,v.w*.29),0,1),wt=me?Math.sign(h/2-v.x)*.585:!p&&!Q?T.dir*.055:K?0:-T.dir*(.035+Ue*.16),U=Wi(v.x+wt*v.w,fe,oe);if(n.translate(U,ge),n.scale(N,N),n.globalAlpha=1-Br((y-.78)/.22),n.lineWidth=An(3.5,I*.16),n.strokeStyle=Gi.navy,n.strokeText(S,0,0,F),n.fillStyle=C,n.fillText(S,0,0,F),_){let st=-I*.56-O/2;n.lineWidth=1.25,n.strokeStyle=A,n.fillStyle=Gi.navy,n.beginPath(),n.roundRect(-G/2,st-O/2,G,O,6),n.fill(),n.stroke(),n.font="900 "+B+"px system-ui,sans-serif",n.fillStyle=A,n.fillText(_,0,st,G-8)}n.restore()}}var An,jn,Bb,Ob,zb,Wi,Br,Jn,Gi,Af=Ve(()=>{ie();({max:An,min:jn,sin:Bb,cos:Ob,hypot:zb}=Math),Wi=(n,e,t)=>An(e,jn(t,n)),Br=n=>Wi(n,0,1)**2*(3-2*Wi(n,0,1)),Jn=(n,e,t,i)=>Br((n-e)/(t-e))*(1-Br((n-t)/(i-t)));Gi={gold:"#ffda63",green:"#98ffc1",ice:"#b8f6ff",coral:"#ffa483",navy:"#0b2442"}});var Zc,$0,K0=Ve(()=>{ie();Af();Af();zn();Zc=Number(On.camera)/100,$0=(...n)=>{let e=J0(...n);return{scale:1+(e.scale-1)*Zc,x:e.x*Zc,y:e.y*Zc,vignette:e.vignette*Zc}}});function Ef(n){return document.getElementById(n)}async function n1(n,e){let t=Ef("floor"),i=Ef("magic"),r=document.getElementById("scene"),s=document.getElementById("field"),o=document.getElementById("sky"),a=t.getContext("2d"),c=i.getContext("2d"),l=new Image;l.src="../combat/ring.webp",await l.decode();let u=document.createElement("canvas");u.width=l.naturalWidth,u.height=l.naturalHeight;let h=u.getContext("2d");"filter"in h&&(h.filter="saturate(72%) brightness(.94)"),h.drawImage(l,0,0),h.globalCompositeOperation="source-atop",h.fillStyle="#223a721a",h.fillRect(0,0,u.width,u.height);let d=0,m=0,y=0,x=!1,p,f=0,w=0,v=1,g="",b=0,M,T=0;function E(){f=r.clientWidth,w=r.clientHeight,d=document.getElementById("top")?.getBoundingClientRect().bottom??0;let A=document.getElementById("dock")?.getBoundingClientRect();m=A?.top??w,y=A?.width??f,x=document.getElementById("board")?.dataset.axis==="tall",v=t1(devicePixelRatio||1,2,Math.sqrt(15e5/(f*w)));for(let C of[t,i])C.width=Math.round(f*v),C.height=Math.round(w*v),C.getContext("2d").setTransform(v,0,0,v,0,0);g=""}async function _(A){let C=++b,L=document.createElement("canvas");L.id="actors",L.setAttribute("aria-hidden","true");let D;if(A)D=await Vc(L);else{try{D=N0(L)}catch{return _(!0)}L.addEventListener("webglcontextlost",N=>{N.preventDefault(),C===b&&_(!0)})}if(C!==b){D.dispose();return}p?.dispose(),p=D,Ef("actors").replaceWith(L),document.body.dataset.mode=A?"sprites":"live",g="",e()}E(),await _(n);function S({slots:A,state:C,active:L,target:D,clock:N,low:I,cast:B,highlights:F}){let G=I?0:N,O=B?.beat,H=O?.actor,ee=O?.side,fe=I?B?.p>=.57?.61:0:B?.p??0,oe=O?.targetSide??1-ee,se=!!O&&oe===ee,Q={w:f,h:w,top:d,bottom:m,dockWidth:y,tall:x},K=[L,D,I,F?.flat().join(","),...A.flat().map(xe=>xe.x+","+xe.y+","+xe.w),...C.teams.flat().map(xe=>xe.hp)].join("/");if(O&&O===M&&fe===T&&K===g)return;let me=!!O||!!M||K!==g;g=K,M=O,T=fe,me&&a.clearRect(0,0,f,w);let de=[];for(let xe=0;xe<2;xe++)for(let We=0;We<3;We++){let k=C.teams[xe][We];if(!k.hp)continue;let R=A[xe][We],Z=!!O&&xe===ee&&We===H,$=!!O&&xe===oe&&We===O.target,re=O?.events.filter(Le=>Le.side===xe&&Le.index===We)??[],j=Q0(re,k.max,$,xe!==ee),Se=!!O&&!O.after.teams[xe][We].hp,ce=A[1-xe][xe===0?D:L],Re=I?ce:Z&&(!se||We!==O.target)?A[oe][O.target]:O&&xe!==ee?A[ee][H]:ce,Ie=Re.x>R.x+10?1:Re.x<R.x-10||xe?-1:1,ue=(G/3+.17*We+.32*xe)%1,ve=Y0(R,Re,k.id,Ie,ue,Z,Se,j,O?.move,se,fe,I,d,m,f),Xe=ve.gone>.38||ve.hidden>.62?null:F?.[xe]?.[We]??null;de.push({s:xe,i:We,move:{...ve.move,highlight:Xe},a:R,acting:Z,dir:Ie,gone:ve.gone,lift:ve.lift,reaction:j,ko:Se,primary:$,reserve:A[xe].some(Le=>Le.w>R.w)})}let ge=de.find(xe=>xe.primary),Ue=ge&&!I?$0(Q,de,A[ee][H],ge.a,fe,O.move,ge.reaction,se):{scale:1,x:0,y:0,vignette:0},wt=ge&&!I?"translate("+Ue.x+"px,"+Ue.y+"px) scale("+Ue.scale+")":"";if((wt||r.style.transform)&&(r.style.transform=wt,s&&(s.style.transform=wt),o&&(o.style.boxShadow=Ue.vignette?"inset 0 0 "+t1(f,w)*.35+"px rgba(10,21,71,"+Ue.vignette+")":"")),de.sort((xe,We)=>Number(xe.acting)-Number(We.acting)||xe.a.y-We.a.y),me)for(let{a:xe,s:We,i:k,gone:R,dir:Z,lift:$,move:re}of de){let j=!O&&k===(We?D:L)&&re.highlight,Se=xe.w*.973;a.save(),a.translate(xe.x,xe.y),a.scale(Z,1),a.globalAlpha=1-R,a.drawImage(u,-Se*.5,-Se*.268,Se,Se*.75),j&&(a.strokeStyle=j,a.lineWidth=e1(1.4,Se*.013),a.globalAlpha*=.82,a.beginPath(),a.ellipse(0,0,Se*.446,Se*.215,0,0,Gb*2),a.stroke()),a.translate(.012*Se+Z*(re.x-xe.x)*.38,0),a.scale(Se*.39,Se*.091);let ce=a.createRadialGradient(0,0,0,0,0,1);ce.addColorStop(0,"#0c1945bf"),ce.addColorStop(.55,"#122c606e"),ce.addColorStop(1,"#09143200"),a.globalAlpha*=e1(.24,1-4*$/Se),a.fillStyle=ce,a.fillRect(-1,-1,2,2),a.restore()}let U;try{U=p.render(f,w,v,de.map(xe=>xe.move))}catch(xe){if(document.body.dataset.mode!=="live")throw xe;r.dataset.recovering||(r.dataset.recovering="yes",_(!0).finally(()=>delete r.dataset.recovering));return}if(c.clearRect(0,0,f,w),!O)return;let st=de.map(({move:xe})=>({x:xe.x,y:xe.y-xe.w*.4})),Be=de.findIndex(xe=>xe.acting),De=de.findIndex(xe=>xe.s===oe&&xe.i===O.target),Ae=st.filter((xe,We)=>de[We].s===oe&&We!==De&&O.events.some(k=>k.side===oe&&k.index===de[We].i&&!k.upkeep&&(se?k.delta>0||k.label==="Cleanse":k.delta<0||k.label==="Haze"||k.label==="Poison"))),pt=!se&&O.events.some(xe=>xe.side===oe&&xe.index===O.target&&xe.label==="Dodge"),Ee=O.events.some(xe=>xe.label==="Reflect"&&xe.delta<0)?st.filter((xe,We)=>de[We].s!==ee&&C.teams[1-ee][de[We].i].thorns&&O.events.some(k=>k.side!==ee&&k.index===de[We].i&&k.delta<0&&!k.upkeep)):[],Ye=st.filter((xe,We)=>O.events.some(k=>k.label==="Shatter"&&k.side===de[We].s&&k.index===de[We].i));Be>=0&&De>=0&&q0(c,{id:de[Be].move.id,move:O.move,p:fe,source:U[Be],target:pt?{x:de[De].a.x,y:de[De].a.y-de[De].a.w*.4}:st[De],critical:!!O.critical,element:O.element??Kt(de[Be].move.id).moves[O.move].element,caster:st[Be],self:Be===De,home:{x:de[Be].a.x,y:de[Be].a.y-de[Be].a.w*.4},reflections:Ee,shattered:Ye,kindled:O.events.some(xe=>xe.label==="Kindle"||xe.label==="Detonate"),dodged:pt,others:Ae,size:de[De].a.w,reduced:I}),j0(c,de,fe,I,ee,Q,Ue)}return{draw:S,resize:E,renderer:_}}var e1,t1,Gb,i1=Ve(()=>{ie();vf();Z0();zn();K0();({max:e1,min:t1,PI:Gb}=Math)});function Wb(n){let e=n.match;return e&&typeof e.id=="string"&&typeof n.token=="string"&&!!n.token&&typeof n.mute=="boolean"&&Number.isInteger(e.arena)&&Yi[e.arena]&&r1(n.team)&&r1(e.foes)&&(!e.hero||gr.includes(e.hero)&&n.team.includes(e.hero))&&(!n.crest||gr.includes(n.crest))&&Array.isArray(e.goals)&&e.goals.length===2&&[e.name,e.hint,...e.goals].every(t=>typeof t=="string")}function s1(n){let e;$n("board").inert=!0,window.addEventListener("message",t=>{if(t.origin!==location.origin||t.source!==parent)return;let i=t.data;if(i?.type==="sky-start"&&!e&&Wb(i)){let r=Xb(i);e=r.receipt,$n("board").inert=!1,n(r)}else i?.type==="sky-receipt"&&e?.(i)}),parent.postMessage({type:"sky-ready",version:1},location.origin)}function Xb({team:n,mute:e,match:t,token:i,crest:r}){let s=(w,v={})=>{parent.postMessage({type:w,token:i,...v},location.origin)},o=()=>{s("sky-exit")},a=t.hero,c=a?Ht[a].name+" must join and take a turn.":"";document.body.dataset.league="true",document.title=t.name+" \xB7 Sky League",$n("board").setAttribute("aria-label",document.title),$n("squad").setAttribute("aria-label","Choose squad and inspect goals"),$n("arenas").hidden=!0,document.querySelector("#editor .filter").hidden=!0,document.querySelector("#settings small").textContent="SKY LEAGUE";let l=document.createElement("section");l.className="leagueGoals";let u=document.createElement("strong");if(u.textContent=t.name,l.append(u),a){let w=document.createElement("b");w.textContent=c,l.append(w)}for(let w of t.goals){let v=document.createElement("p");v.textContent=w,l.append(v)}let h=document.createElement("p");h.className="leagueHint",h.textContent=t.hint,l.append(h),$n("arenas").after(l.cloneNode(!0)),$n("help").replaceWith(l);let d=document.createElement("button");d.id="leagueExit",d.textContent="Sky League";let m=document.createElement("div");m.className="row leagueNav",$n("log").before(m),m.append($n("log"),d);let y=document.createElement("button");y.id="leagueReturn",y.className="gold",y.textContent="Sky League",$n("advance").after(y),y.onclick=d.onclick=o;let x=r?'<span id="leagueCrest" data-crest="'+r+'" title="'+Ht[r].name+' crest">'+As(r)+"</span>":"";r&&$n("info").setAttribute("aria-label","Inspect battle \xB7 "+Ht[r].name+" crest");let p=!1;function f(w){if(!p||w.token!==i||!Array.isArray(w.stars)||w.stars.length!==3||![...w.stars].every(g=>typeof g=="boolean")||typeof w.message!="string")return;p=!1;let v=$n("leagueStars");v.textContent=w.stars.map(g=>g?"\u2605":"\u2606").join(""),v.setAttribute("aria-label",w.stars.filter(Boolean).length+" of 3 stars"),$n("leagueMessage").textContent=w.message}return{match:t,team:n,mute:e,hero:a,needed:c,crestMark:x,receipt:f,exit:o,settings:(w,v)=>s("sky-settings",{team:w,mute:v}),begin:()=>{p=!1,s("sky-begin")},finish:(w,v)=>{p=!0,document.querySelector("#score .best").insertAdjacentHTML("afterbegin",'<div id="leagueReceipt" role="status"><span id="leagueStars" role="img"></span><span id="leagueMessage">Checking goals\u2026</span></div>'),document.querySelector("#score .ceremony small").textContent=t.name.toUpperCase()+" \xB7 "+v.length+" TURNS",s("sky-result",{team:w,moves:v})}}}var $n,r1,ys,o1=Ve(()=>{ie();yu();zn();Lu();$n=n=>document.getElementById(n),r1=n=>Array.isArray(n)&&n.length===3&&new Set(n).size===3&&[...n].every(e=>gr.includes(e));ys=location.hash==="#sky"&&parent!==self&&location.origin!=="null"});function Qc(n,e){return e?.31:n==="ultimate"?1.52:n==="attack"?.82:1.08}function a1(n,e,t,i){let r=Qc(n.beat.move,i),s=n.p*r+e*t;if(!n.hit&&s>=.57*r)return n.hit=!0,n.p=i||n.soft?Math.min(1,s/r):.61,n.hold=i||n.soft?0:n.beat.critical?.096:n.ko?.082:n.beat.move==="ultimate"?.072:.032,!0;let o=i?0:Math.min(n.hold||0,e*t);return n.hold=i?0:Math.max(0,(n.hold||0)-o),n.p=Math.min(1,(s-o)/r),!1}var l1=Ve(()=>{ie()});var qb,c1,Cf=Ve(()=>{ie();l1();zn();qb=Number(On.speed),c1=(n,e,t,i)=>a1(n,e,t*qb,i)});function u1(){let n=document.createElement("canvas"),e=new Image;return e.src="../combat/ring.webp",Promise.all([Vc(n),e.decode().catch(()=>{})]).then(([t])=>({layer:n,stone:e,sprites:t})).catch(()=>null)}function h1(n,e,t,i,r){let s=n.getContext("2d"),o=420,a=172,c=2;n.width=o*c,n.height=a*c,s.scale(c,c);let l,u,h,d=!1,m=0,y=0,x=0;function p(v,g,b){s.beginPath();for(let M=0;M<8;M++){let T=M*Math.PI/4,E=M%2?b*.32:b;s.lineTo(v+Math.sin(T)*E,g+Math.cos(T)*E*1.22)}s.closePath(),s.fill()}function f(v){s.clearRect(0,0,o,a),s.save(),s.translate(210,91),s.scale(1,.46);let g=s.createRadialGradient(0,0,6,0,0,173);if(g.addColorStop(0,t?"#fffad8":"#d0ecff"),g.addColorStop(.39,t?"#ffd477c2":"#95c1ff99"),g.addColorStop(1,"#227fff00"),s.fillStyle=g,s.fillRect(-175,-175,350,350),s.restore(),t){s.save(),s.translate(210,100),s.rotate(v*.085);let M=s.createRadialGradient(0,0,25,0,0,198);M.addColorStop(0,"#fffbdc59"),M.addColorStop(1,"#ffffde00"),s.fillStyle=M;for(let E=0;E<16;E++)s.rotate(Math.PI/8),s.beginPath(),s.moveTo(0,0),s.lineTo(226,-12),s.lineTo(226,19),s.fill();s.restore();let T=s.createLinearGradient(0,0,0,34);T.addColorStop(0,"#fff"),T.addColorStop(1,"#fff0"),s.globalCompositeOperation="destination-out",s.fillStyle=T,s.fillRect(0,0,o,34),s.globalCompositeOperation="source-over"}let b=[1,2,0].map(M=>{let T=!M,E=T?210:M===1?68:352,_=T?145:117,S=T?168:115,A=v-(T?.24:M===1?0:.47),C=Math.max(0,Math.min(1,A/.63)),L=t?Math.sin(C*Math.PI)*(T?16:10):0,D=S*1.26;u.naturalWidth&&s.drawImage(u,E-D*.5,_-D*.268,D,D*.75),s.fillStyle="#0e254c55",s.beginPath(),s.ellipse(E,_,S*.29-L*.36,6,0,0,Math.PI*2),s.fill();let N=t&&T&&A>0&&A<1.09;return{id:e[M],dir:M===2?-1:1,x:E,y:_-L,w:S,pose:N?"strike":"idle",p:N?A/1.09:(v/3.1+.21*M)%1,tilt:t?-L*.006*(M===2?-1:1):0,highlight:T&&t?"#ffdf75":null}});if(h?.render(o,a,c,b),h&&s.drawImage(l,0,0,o,a),!!t)for(let M=0;M<36;M++){let T=(M*137.51+21+8*Math.sin(v*2+M))%o,E=(M*61+v*(15+M%6*4))%a;if(E>37&&E<137&&Math.abs(T-210)<65)continue;let _=Math.sin(v*4+M)*.4+.65;s.fillStyle=M%3?"#ffe692":"#ffffec",p(T,E,(2+M%4)*_)}}function w(v){if(d)return;!(document.hidden||document.querySelector("dialog[open]:not(#result)"))&&(!y||v-y>=40)&&(y&&(x+=Math.min(.08,(v-y)/1e3)),y=v,f(i()?2:x)),i()||(m=requestAnimationFrame(w))}return r.then(v=>{if(d){v?.sprites.dispose();return}if(!v)throw Error("Portrait fallback");l=v.layer,u=v.stone,h=v.sprites,f(i()?2:0),n.dataset.ready="true",i()||(m=requestAnimationFrame(w))}).catch(()=>{d||(n.hidden=!0,n.insertAdjacentHTML("afterend",'<div class="endteam">'+[1,0,2].map(v=>'<img src="../bloodline/'+e[v]+'.webp" alt="">').join("")+"</div>"))}),()=>{d=!0,cancelAnimationFrame(m),h?.dispose(),h=void 0}}var f1=Ve(()=>{ie();vf()});var d1,p1,m1=Ve(()=>{ie();f1();d1=u1,p1=(n,e,...t)=>e.length===3?h1(n,e,...t):(n.hidden=!0,()=>{})});function y1(){let n,e,t,i,r=-1;function s(a){try{if(!a){let l=e;if(e=void 0,l&&n){let u=n;l.gain.setTargetAtTime(0,u.currentTime,.003),setTimeout(()=>{l.disconnect(),!e&&u.state==="running"&&u.suspend&&u.suspend().catch(()=>{})},22)}return}let c=window.AudioContext||window.webkitAudioContext;if(!c)return;if(!n||n.state==="closed"){n=new c,e=void 0,i=void 0,r=-1,t=n.createBuffer(1,Math.ceil(1.1*n.sampleRate),n.sampleRate);let l=t.getChannelData(0);for(let u=0;u<l.length;u++)l[u]=2*Math.random()-1}i||(i=n.createDynamicsCompressor(),i.threshold.value=-14,i.knee.value=9,i.ratio.value=7,i.attack.value=.002,i.release.value=.09,i.connect(n.destination)),e||(e=n.createGain(),e.gain.value=.54,e.connect(i)),n.state!=="running"&&n.resume().catch(()=>{})}catch{e=void 0}}function o(a,c="ember",l="attack",u=1,h=!1){if(!e||!n||n.state!=="running"||!t)return;let d=n,m=e,y=t,x=d.currentTime,[p,f,w]=g1[c]??g1.ember,v=a==="cast",g=l==="ultimate",b=l==="signature",M=v?.57*Qc(l,h)/u:a==="tap"||a==="victory"||a==="defeat"?1:(h?.48:1)*(u===2?.62:1);function T(_,S,A,C,L,D=0,N=.006){let I=x+D*M,B=C*M,F=I+B,G=d.createGain();G.gain.setValueAtTime(0,I),G.gain.linearRampToValueAtTime(L,I+Math.min(B*.8,Math.max(.002,N*M))),G.gain.exponentialRampToValueAtTime(L*.002,F),G.connect(m);let O=H=>{H.setValueAtTime(S,I),H.exponentialRampToValueAtTime(A,I+B*.68)};if(_==="air"){let H=d.createBufferSource(),ee=d.createBiquadFilter();ee.type="bandpass",ee.Q.value=.84,O(ee.frequency),H.buffer=y,H.connect(ee).connect(G),H.start(I,Math.random()*.1),H.stop(F)}else{let H=d.createOscillator();H.type=_,O(H.frequency),H.connect(G),H.start(I),H.stop(F)}}function E(_,S=0,A=.105,C=.36){T("sine",_*1.008,_,C,A,S),T("sine",_*2.015,_*2,C*.49,A*.26,S)}try{let A=function(C,L,D,N,I,B=0,F=.02){T(C,L,D,N*S,I,_+B*S,F*S)};switch(a){case"tap":if(x-r<.05)return;r=x,T("sine",590,860,.078,.115);return;case"combo":E(880,.055),E(1175,.126,.092,.36);return;case"ko":T("triangle",294,73,.33,.16,.065),T("air",870,170,.32,.38,.08),E(147,.195,.124,.31);return;case"victory":E(p,0,.142,.42),E(f,.115,.134,.4),E(w,.183,.136,.46),T("triangle",p*.5,p*.5,.59,.113,.29,.045),E(p,.3,.105,.55),E(p*1.5,.41,.117,.52),E(p*2,.55,.121,.62),T("air",1e3,3e3,.35,.106,.29,.105);return;case"defeat":[330,294,220,147].forEach((C,L)=>T("triangle",C,C*.99,.48,.115,.135*L,.027));return;case"dodge":T("air",660,3300,.21,.53,0,.055),T("sine",1020,368,.16,.077,.031,.018),T("air",2710,390,.26,.37,.082,.012);return;case"guard":if(c==="fern"&&b){for(let C of[0,1])T("triangle",p*2.5,p,.146,.19,.061*C),T("air",950,410,.113,.56,.061*C);E(p*2,.115,.143,.38)}else T("triangle",310,121,.13,.215),T("air",3360,800,.092,.441),E(730,.013,.126,.35),T("sine",1387,1380,.28,.056,.019);return;case"heal":T("air",510,1690,.36,.26,0,.056),[1,1.25,1.5,2].forEach((C,L)=>E(p*C,.057*L,.114,.41));return}if(v){if(l==="attack"){T("triangle",p*.78,p*.54,.37,.099,.02,.12),T("air",650,3280,.63,.55,.31,.26);return}if(l==="mark"){T("sine",p*.69,p*1.55,.83,.125,.03,.32),T("air",485,1850,.63,.31,.29,.18),E(f,.52,.08,.4);return}g?(T("triangle",p*.42,p,.88,.153,0,.56),T("air",280,2860,.91,.31,0,.67),E(p,0,.111,.51),E(f,.195,.1,.48),E(w,.34,.094,.47)):b&&(E(p,0,.114,.41),E(f,.15,.085,.33))}else{if(l==="mark"&&a!=="critical"){T("triangle",294,134,.129,.154),T("air",2110,640,.16,.29),E(p*1.5,.025,.137,.34);return}let C=g||a==="critical";if(T("sine",C?196:258,C?52:76,C?.36:.21,C?.306:.245,0,.004),T("triangle",440,108,.089,.12),T("air",2190,380,.155,.39),a==="critical"&&(T("air",3490,760,.094,.32,.036),E(988,.032,.092,.24),E(1480,.088,.061,.25)),l==="attack"||l==="mark"){T("sine",p*1.5,p*.92,.13,.092,.024);return}}let _=v?g?.41:b?.21:0:.018,S=v?.95-_:g?.52:b?.42:.35;switch(c){case"ember":A("air",v?430:2150,v?2160:240,1,.65,0,v?.56:.054),A("triangle",p,v?p*1.75:p*.48,.82,.113,.04,.14);for(let C of[0,.24,.37,.71])A("air",2700,890,.145,.31,C);b&&A("triangle",p*1.5,v?p*2:94,.94,.13,.06,.27);break;case"brook":A("air",480,2140,1,.31,0,.32);for(let C=0;C<3;C++)A("sine",p*(.58+C*.185),p*(1.56+C*.24),.38,.137,C*.26,.052);(b||g)&&A("sine",p*2,p*2,.49,.089,.51);break;case"fern":[1,1.5,2].forEach((C,L)=>{A("triangle",p*C*1.4,p*C,.45,.16,.25*L),A("air",880,300,.26,.52,.25*L)});break;case"voltclaw":case"nightbolt":{let C=c==="voltclaw",L=C?[0,.24,.52]:[0,.38];for(let D of L)A("triangle",p*(v?1.3:2),p*.42,.23,.14,D),A("air",3560,790,.18,.42,D);C||A("sine",p*.55,p*.21,1,.164,0,.13),(b||g)&&A("air",3900,540,.25,.43,.72);break}case"cinderwing":for(let C=0;C<3;C++)A("air",v?730:2350,v?3100:310,.47,.45,C*.26,v?.19:.04),A("triangle",p*(1+C*.18),p*.36,.35,.148,C*.26);break;case"duskfire":A("air",v?580:1510,v?1360:220,1,.56,0,v?.58:.055),A("sine",p*1.5,p*.54,.94,.148,.02,.15),A("triangle",v?84:170,v?245:58,.82,.179,.16,.17);break;case"ashdrift":if(A("air",v?470:1810,v?1530:390,1,.58,0,v?.54:.22),A("sine",p*1.5,p*.68,.93,.099,.04,.28),b)for(let C=0;C<4;C++)A("sine",p*(1+C*.13),p*(1.72+C*.26),.26,.118,C*.216);break;case"wraith":A("air",v?680:3600,v?2600:970,1,.38,0,v?.53:.088),b?[1,1.5,2,3].forEach((C,L)=>E(p*C,_+S*.165*L,.094,S*.5)):(A("sine",p*.99,p*1.51,.82,.1,0,.26),A("sine",p*1.01,p*1.49,.81,.094,.07,.24));break;case"nightveil":A("air",v?1800:3150,v?155:420,.91,.55,0,v?.36:.092),A("sine",v?p:p*3,p*.45,.85,.172),A("sine",p*1.014,p*1.5,.74,.085,.24,.23),b&&A("air",515,2700,.36,.34,.63,.16);break;case"umbra":A("air",v?1240:390,v?270:2210,.94,.48,0,.28);for(let C of[1,1.5,2])A("triangle",p*C*(v?2:.67),p*C*(v?1:2),.84,.096,.071*C,.22);g&&!v&&[4,3,2,1].forEach((C,L)=>E(C*p,L*.056,.092,.4));break}}catch{}}return{enable:s,play:o}}var g1,x1=Ve(()=>{ie();Cf();g1={ember:[294,440,587],brook:[440,494,659],fern:[196,294,247],voltclaw:[587,880,740],ashdrift:[330,294,440],cinderwing:[392,494,784],duskfire:[220,165,330],nightveil:[247,370,294],wraith:[370,659,494],nightbolt:[494,370,740],umbra:[147,294,220]}});function v1(){let n=[],e=2;return{reset(){n.length=0,e=2},add(t){return!Number.isFinite(t)||t<=0?!1:e>0?(e--,!1):(n.push(t),n.length>16&&n.shift(),n.length>=6&&n.slice(-6).every(i=>i>=500)?!0:n.length===16&&n.filter(i=>i>=160).length>=12&&n.reduce((i,r)=>i+r,0)>=2500)}}}var _1=Ve(()=>{ie()});var u3=Y1(()=>{ie();zn();yu();Ad();zn();Rd();Lu();i1();o1();Cf();zn();m1();x1();_1();zn();zn();var Fe=n=>document.getElementById(n),E1=n=>Fe(n),Ai=n=>Fe(n),En=(n,e)=>Fe(n).innerHTML=e,dt=(n,e)=>Fe(n).textContent=e,_s=(n,e)=>n.setAttribute("aria-pressed",String(e)),tu=(n,e)=>n.setAttribute("aria-label",e),Ta=n=>'<span class="face" style="background-size:'+100*Lo.length+"% 100%;background-position:"+100*Lo.indexOf(n)/(Lo.length-1)+'% center"></span>',Fn=y1(),nu=v1(),Of=!0,yo=!1,Pf=!1,rt,C1=ys?"windfarers-sky-prefs-v1":"windfarers-arena-v1",R1=n=>{try{return Oe.getItem(n)}catch{return null}},L1=()=>new Set(wd(R1("windfarers-bloodline-v2")).roster.map(n=>n.species)),jc=matchMedia("(prefers-reduced-motion:reduce)"),$c=new URLSearchParams(location.search),Qb=["ember","brook","voltclaw"],_o={storm:{name:"Storm",team:["brook","voltclaw","ember"],hint:"Mark a rival with Reedwing. Tap Voltclaw and cast Shock on the same rival for a critical hit."},venom:{name:"Venom",team:["ashdrift","duskfire","cinderwing"],hint:"Use Venom, then Duskfire\u2019s Burst on the poisoned rival."},frost:{name:"Shatter",team:["wraith","ember","nightbolt"],hint:"Freeze a rival, then break the ice with Embertail\u2019s Skill."},guard:{name:"Guard",team:["fern","brook","voltclaw"],hint:"Drag Thorns to the ally facing the counter. Follow up with Rain or Stun."}},un=[...Qb],Rn=0,hi=1,Cn=!0,$t=jc.matches,bo=!1;try{let n=JSON.parse(R1(C1)??"{}");Ua(n.squad,n.arena),Array.isArray(n.squad)&&(un=[...n.squad]),Rn=n.arena??0,hi=n.speed===2?2:1,Cn=n.mute!==!1,$t=jc.matches||n.low===!0,bo=n.sprites===!0}catch{}var Rf=$c.get("team");!ys&&Rf&&Object.hasOwn(_o,Rf)&&(un=[..._o[Rf].team]);var Yc=$c.get("species");!ys&&Yc&&gr.includes(Yc)&&(un=[Yc,...un.filter(n=>n!==Yc)].slice(0,3));!ys&&["0","1","2"].includes($c.get("arena"))&&(Rn=Number($c.get("arena")));var Vt=document.body.dataset,zf=()=>Vt.motion=$t?"low":"full";zf();var Ne=Ua(un,Rn),He={actor:0,target:0,move:"attack"},hr,dr,Et,If,b1=0,kf=0,Dn=0,Nn=null,bt=null,Mo=[],M1=0,Ca=[[],[]],Kc=[],pr=()=>!!document.querySelector("dialog[open]"),So=()=>Vt.phase==="ready"&&!pr(),fr=()=>Ne.teams[0][He.actor],Aa=n=>od(Ne,He.actor,n),Or=0;function Ao(){try{Oe.setItem(C1,JSON.stringify(ys?{speed:hi,low:$t,sprites:bo}:{squad:un,arena:Rn,speed:hi,mute:Cn,low:$t,sprites:bo}))}catch{vs("Settings will last for this visit.")}}function Eo(n){let e=E1(n);nu.reset(),yo=!1,Ms(),Fe("bubble").hidden=!0,n!=="result"&&Fn.enable(!1),e.showModal(),e.scrollTop=0,Dn=0}var Yb='<svg viewBox="0 0 24 24"><path d="m5 5 14 14M5 19 19 5"/></svg>';document.querySelectorAll("[data-close]").forEach(n=>{n.textContent||(n.innerHTML=Yb),n.onclick=()=>n.closest("dialog").close()});for(let n of document.querySelectorAll("dialog"))n.addEventListener("close",()=>{!pr()&&!document.hidden&&!Cn&&Fn.enable(!0),Dn=0,fi()}),n.addEventListener("cancel",e=>{n.id==="result"&&e.preventDefault()});En("symbols",kd);function fi(){!kf&&dr&&!pr()&&!document.hidden&&(kf=requestAnimationFrame(jb))}function vs(n){dt("bubble",n),Fe("bubble").hidden=!1,clearTimeout(M1),M1=window.setTimeout(()=>{Fe("bubble").hidden=!0},2450)}function Df(n,e,t){n.style.left=e+"px",n.style.top=t+"px"}function P1(){nu.reset(),yo=!1;let n=Fe("board"),e=Fe("dock").getBoundingClientRect().top;Et=Cd(n.clientWidth,Fe("top").getBoundingClientRect().bottom+4,e-6),n.dataset.axis=Et.tall?"tall":"wide",n.style.setProperty("--diam",Et.size+"px"),n.style.setProperty("--mid",Et.mid+"px"),n.classList.toggle("tiny",Et.size<60),Df(Fe("bubble"),n.clientWidth/2,Et.tall?Et.mid+Et.size*.65:e-29),n.classList.toggle("compact",!Et.tall||Et.bottom-Et.top<Et.width*1.38);for(let[t,i]of Kc.entries())Df(i,Et.belt[t].x,Et.belt[t].y);I1(),dr?.resize(),fi()}function I1(){if(Et){If=[[],[]];for(let n of[0,1]){let e=n?Math.max(0,Ne.teams[1].findIndex(i=>i.hp)):He.actor,t=[e,...[0,1,2].filter(i=>i!==e)];for(let i=0;i<3;i++){let r=t[i],s=Et.seats[n][i],o=Ca[n][r];If[n][r]=s;let a=s.w*.98+10;Df(o,s.x,s.y-.79*s.w+a/2),o.style.width=Math.max(44,s.w*.95)+"px",o.style.height=a+"px",o.style.setProperty("--plate",Math.min(122,Math.max(54,s.w*.73))+"px");let c=!Et.tall&&i===2&&Et.bottom-Et.top<390,l=c?s.w*(n?-.63:.63):0,u=Et.tall&&!n&&!i?Et.clear??Et.belt[2].y+Et.size/2+18:Et.top+15,h=Math.max(c?11:0,u-(s.y-.79*s.w));o.style.setProperty("--status","translate("+l+"px,"+h+"px)")}}}}async function Jb(){Of=!1,Pf=!0,Ai("graphics").disabled=!0;try{await dr.renderer(!0),pr()?Co():!bt&&!Nn&&vs("Using 2.5D for smoother play. Change in Pause.")}catch{}finally{Pf=!1,Ai("graphics").disabled=!1,Dn=0,fi()}}function jb(n){if(kf=0,!dr||document.hidden||pr()||Pf){Dn=0;return}let e=Dn?Math.min(.12,(n-Dn)*.001):0;if(!Nn&&Dn&&e<.039){fi();return}if(Of&&Vt.mode==="live"&&Dn&&!$t&&(yo=yo||nu.add(n-Dn),yo&&So()&&!bt)){Jb();return}if(Dn=n,b1+=e,Nn){let i=Nn;c1(i,e,hi,$t)&&n3(i.beat),i.p>=1&&i3()}let t=bt?.side===1?bt.target:null;dr.draw({slots:If,state:Ne,active:He.actor,target:t!=null&&t>=0?t:Or,clock:b1,low:$t,cast:Nn,highlights:eu}),!$t||Nn?fi():Dn=0}var Nf=()=>{},Ea;function k1(){return Rn===0&&!rt?.hero&&Ne.teams[1][1].id==="ashdrift"&&_o.storm.team.every((n,e)=>un[e]===n)}function iu(){Nf(),Nf=()=>{},Ea?.then(n=>n?.sprites.dispose()),Ea=void 0;for(let n of document.querySelectorAll("dialog[open]"))n.close();Ne=Ua(un,Rn,rt?.match.foes),Nn=null,Mo=[],Dn=0,mr=!1,Or=k1()?1:Math.max(0,Ne.teams[1].findIndex(n=>n.hp)),Ai("commit").disabled=!1,He={actor:Math.max(0,Ne.teams[0].findIndex(n=>n.hp)),target:Or,move:"attack"},Fe("board").dataset.arena=String(Rn),dt("place",rt?.match.name??Yi[Rn].name),Vt.phase="ready",Vt.ready="true",bs(),P1(),rt?.begin()}var $b='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7"/><path d="M12 1v6m0 10v6M1 12h6m10 0h6"/></svg>',Ff='<svg viewBox="0 0 24 24"><path d="M4 3v6q0 6 6 6h10m-5-5 5 5-5 5"/></svg>',Kb='<svg viewBox="0 0 24 24"><path d="M12 2 3 6v5q1 7 9 11 8-4 9-11V6Z"/><path d="M8 11h8m-4-4v8"/></svg>',Uf='<svg viewBox="0 0 24 24"><path d="m9 5-6 6 6 6M4 11h11q6 0 6 6v2"/></svg>',e3=n=>'<span class="factor">'+(n>1?"\u25B2 ":n<1?"\u25BC ":"")+"\xD7"+n+"</span>",eu=[[],[]],mr=!1;function D1(n,e){eu=e.map((t,i)=>t.map((r,s)=>i===n.side&&n.actor===s?"#ffd777":r.role==="primary"?"#ff7755":r.role==="secondary"?"#66ecff":r.role==="support"?r.loss?"#ff7755":"#82ffb3":null))}function ru(n,e,t,i=null){let r=Ca[n][e],s=Ht[t.id];r.hidden=r.disabled=!t.hp;let{role:o="none",factor:a,status:c="",loss:l=0,gain:u=0}=i||{};if(Object.assign(r.dataset,{critical:String(!!i?.critical),impact:o,main:String(!!i?.main&&o!=="option"),loss:String(l),gain:String(u),factor:a==null?"":String(a),affinity:a>1?"up":a&&a<1?"down":"even"}),!t.hp)return;let h=t.focus;_s(r,n===0?He.actor===e:o==="primary");let d=n===1&&Vt.phase==="ready"&&(Vt.aim==="compare"?Qi(Ne)?.actor===e:hr.beats[1]?.actor===e),y=(Vt.aim==="target"||Vt.aim==="compare")&&o!=="none",x=u-l,p=y&&x?(x>0?"+":"\u2212")+Math.abs(x):String(t.hp),f=(i?.critical?", Critical hit, "+Po+"% bonus":"")+(a!=null?", \xD7"+a:"")+(l?", lose "+l+" HP":"")+(u?", gain "+u+" HP":"")+(c?", "+c:"");tu(r,s.name+", "+t.hp+" / "+t.max+" HP, "+h+" focus, "+(n?"rival":"ally")+(d?", next attacker":"")+(y?", "+o+f:""));let w=i?.hp??t.hp,v=w-t.hp,g=mu(t).map(A=>A.name).filter(A=>!i?.critical||!A.endsWith(" mark"));y&&l&&c&&n&&(o==="secondary"||["Stun","Poison","Freeze","Shatter","Pierce","Kindle","Detonate","\u22121 focus"].includes(c))&&g.unshift(c),i?.critical&&g.unshift("CRIT +"+Po+"%");let b=g.length?'<div class="ailments">'+g.slice(0,1).map(A=>"<i>"+A+"</i>").join("")+(g.length>1?"<i>+"+(g.length-1)+"</i>":"")+"</div>":"",M=o==="primary"?$b:o==="secondary"?Ff:!n&&i?.main?Kb:o==="option"&&d&&bt?.move==="signature"?Uf:"",T=d?Qi(Ne)?.move:null,E=T==="signature"||T==="ultimate"?'<span class="threat">'+su(t.id,T)+"</span>":"",_=y?M+(a!=null?e3(a):c||(u?"Heal":s.name)):(d?Uf:"")+s.name+E,S=b+'<div class="plate"><span class="tag">'+_+'</span><span class="hp"><span><u class="'+(v>0?"heal":"loss")+'" style="width:'+100*Math.max(w,t.hp)/t.max+'%"></u><i style="width:'+100*Math.min(w,t.hp)/t.max+'%"></i></span>'+As(s.elements[0])+"<b>"+p+'</b></span><span class="focus">'+[1,2,3].map(A=>'<i class="'+(A<=h?"on":"")+'"></i>').join("")+"</span></div>";r.dataset.html!==S&&(r.innerHTML=S,r.dataset.html=S)}var xo=n=>-n.events.filter(e=>!e.upkeep&&e.side!==n.side&&e.delta<0).reduce((e,t)=>e+t.delta,0),N1=n=>n.events.filter(e=>e.side===n.side&&e.delta>0).reduce((e,t)=>e+t.delta,0),cn=(n,e)=>Ht[Ne.teams[n][e].id].name,wo=n=>Kt(Ne.teams[n.side][n.actor].id).moves[n.move],Vf=n=>n.combo&&n.combo!=="Mark burst"?n.combo:wo(n).name,su=(n,e)=>As(e==="signature"?"sig-"+n:e==="ultimate"?n:e==="skill"?Kt(n).moves.skill.element:e);function Bf(n,e){let t=n.targetSide,i=n.target,r=Ne.teams[t][i];return cn(t,i)+" \xB7 "+(e.hp!==r.hp?r.hp+" \u2192 "+e.hp:e.status||"No hit")}function F1(n,e){Vt.aim=n,Vt.side=String(e)}function U1(){F1("compare",bt.side);let n=Kt(fr().id).moves[bt.move];eu=[[],[]],eu[0][He.actor]="#ffd777";for(let e of[0,1])for(let t=0;t<3;t++)ru(e,t,Ne.teams[e][t],e===bt.side?bt.choices[t].option:null);dt("action",n.name),dt("reply",n.interrupt?"Stop "+cn(1,Qi(Ne).actor)+"\u2019s turn":n.hint||(n.spread?"Aim to see extra targets":"Drag to choose a target")),dt("live",n.ally?"Choose an ally":(n.physical?"Physical":n.element)+" \xB7 Compare hits"),dt("commit","Aim"),fi()}function B1(n,e){let t=e?e.plan:Ia(Ne,n);if(!t)return;hr=t;let[i,r]=t.beats,s=wo(i),o=N1(i),a=t.after,c=e?.rows||Da(Ne,i);F1(bt||mr?"target":"idle",i.targetSide),D1(i,c);for(let m of[0,1])for(let y=0;y<3;y++){let x=c[m][y];Vt.aim==="idle"&&!m&&(x.hp=a.teams[m][y].hp),ru(m,y,Ne.teams[m][y],x)}let l=Vf(i),u=xo(i);En("action",(i.critical?"<em>CRIT</em> ":"")+l+" <b>"+(s.ally?"":"\u2212"+u)+(o?(s.ally?"":" / ")+"+"+o:"")+"</b>");let h=r&&xo(r),d=r?.events.find(m=>m.label==="Reflect");if(En("reply",r?Uf+' <span class="caster">'+cn(1,r.actor)+" \u2192 </span>"+cn(r.targetSide,r.target)+" <b>"+(r.targetSide?wo(r).name||"Support":"\u2212"+h)+(h>0&&r.events.some(m=>m.side===0&&m.delta<0&&m.index!==r.target)?" total":"")+"</b>":a.winner===0?"Winning blow":a.winner===1?"Last stand":a.winner===2?"Draw":i.interrupted?"Stun \xB7 counter stopped":"Counter cancelled"),s.ally)bt&&dt("live",Bf(i,c[0][n.target])),d?dt("reply","Block "+s.ward+"% \xB7 Return "+-d.delta):bt&&dt("reply",s.ward?"Guard next hit \xB7 65%":"Cleanse team \xB7 Veil 45%");else if(bt){let m=c[1][n.target],y=c[1].flatMap((p,f)=>p.role==="secondary"?[{i:f,value:p.loss?"\u2212"+p.loss:p.status}]:[]),x=Ne.teams[1][n.target];dt("live",Bf(i,m)),y.length===1?En("reply",Ff+" "+cn(1,y[0].i)+" \xB7 "+y[0].value):y.length>1?En("reply",Ff+" "+y.length+" extra \xB7 "+(y.every(p=>p.value===y[0].value&&!p.value.startsWith("\u2212"))?y[0].value:y.map(p=>p.value).join(" / "))):!i.interrupted&&(m.status||i.after.teams[1][n.target].ticks>x.ticks)&&dt("reply",m.status==="Freeze"?Na("Next hit +40%"):m.status==="Poison"?"Poison \xB7 9 HP \xD7 3":m.status||"Burn \xB7 "+i.after.teams[1][n.target].burn+" per turn")}dt("commit",bt?"Release":n.move==="attack"?"Strike":"Cast"),tu(Fe("commit"),(i.critical?"Critical ":"")+s.name+" on "+cn(i.targetSide,n.target)+(s.ally?", "+o+" healed":", "+u+" total damage")),fi()}var go=-1,Jc="skill";function t3(){if(go=-1,Jc="skill",hr.beats[0].combo)return(hr.beats[0].critical?"Critical \xB7 ":"")+hr.beats[0].combo;if(He.move==="mark")return Kt(fr().id).moves.mark.element+" mark \xB7 +"+Fa[1]+" focus";if(!Ne.turn&&!mr){if(rt?.hero&&fr().id!==rt.hero)return"Act with "+Ht[rt.hero].name;if(!He.actor&&k1())return"Drag Mark to Ashdrift";let i=Kt(fr().id).moves.signature;return i.ward?"Thorns \u2192 "+cn(0,Qi(Ne).target):i.interrupt?"Stun \u2192 "+cn(1,Qi(Ne).actor):"Drag "+i.badge+(i.ally?" to an ally":" to a rival")}if(mr){let i=hr.beats[0];return Bf(i,Da(Ne,i)[i.targetSide][He.target])}let n=hr.beats[1];if(n&&(n.move==="signature"||n.move==="ultimate"))return"\u21B6 "+wo(n).name;let e=Ne.teams[1][He.target];if(e.mark&&He.move==="attack"){let i;for(let r of["skill","signature","ultimate"]){for(let s of[He.actor,(He.actor+1)%3,(He.actor+2)%3]){let o=Ia(Ne,{actor:s,target:He.target,move:r})?.beats[0];o?.combo&&o.combo!=="Mark burst"&&!i?.critical&&(!i||o.critical)&&(i=o)}if(i?.critical)break}if(i){go=i.actor,Jc=i.move;let r=i.move==="signature"?Kt(fr().id).moves.signature.badge:i.move==="skill"?"Skill":"Ult";return go===He.actor?r+" \u2192 "+i.combo:"Tap "+cn(0,go)+" for "+i.combo}}if(He.move==="attack"&&!e.dodge){let i=e.freeze?"ember":e.poisonTicks||e.ticks?"duskfire":"",r=un.indexOf(i),s=i==="ember"?"skill":"signature";if(r!==-1&&ws(Ne,{actor:r,move:s,target:He.target})){go=r,Jc=s;let o=s==="skill"?"Skill":"Burst";return r===He.actor?o+" \u2192 "+(e.freeze?"Shatter":"Detonate"):"Tap "+cn(0,r)+" \xB7 "+o}}return Ne.turn===1&&He.move==="attack"?"Tap an ally to switch":""}function bs(){Fe("bubble").hidden=!0,I1(),Aa(He.move)===1&&(Or=He.target),Object.assign(Vt,{turn:String(Ne.turn),move:He.move,actor:String(He.actor),target:String(He.target)}),dt("round","Turn "+(Ne.turn+1));let n=fr(),e=Ht[n.id],t=Kt(n.id);En("info",Ta(n.id)+(rt?.crestMark||"")),B1(He),dt("live",t3());for(let[i,r]of ka.entries()){let s=Kc[i],o=t.moves[r],a=o.cooldown?n.cooldown:0,c=!!a||n.focus<o.cost||!Ne.teams[Aa(r)].some((l,u)=>ws(Ne,{actor:He.actor,target:u,move:r}));_s(s,He.move===r),s.setAttribute("aria-disabled",String(c)),s.dataset.cooldown=String(a),s.dataset.ally=String(!!o.ally),tu(s,o.name+" \xB7 "+(o.ally?"Ally \xB7 ":"")+(a?a+" turns left":o.cost?o.cost+" focus":o.desc)+" \xB7 "+e.name),s.classList.toggle("charged",r==="ultimate"&&!c),s.innerHTML=su(n.id,r)+"<b>"+["Strike","Mark","Skill",o.badge,'<span class="long">Ultimate</span><span class="short">Ult</span>'][i]+'</b><small class="'+(a?"wait":o.cost?"":"gain")+'">'+(a?a+"t":o.cost||fd(i))+"</small>"}fi()}function S1(){if(!So()||bt||!ws(Ne,He))return;Fe("bubble").hidden=!0,Vt.phase="casting",Vt.aim="idle",Dn=0;let n=Ia(Ne,He);n.after.winner!==null&&(Ea=d1()),Mo.push({turn:Ne.turn+1,beats:n.beats}),O1(n,0)}function O1(n,e){let t=n.beats[e],i=Ne.teams[t.side][t.actor].id,r=t.after.teams.some((l,u)=>l.some((h,d)=>!h.hp&&Ne.teams[u][d].hp)),s=t.targetSide===t.side,o=!s&&t.events.some(l=>l.side===t.targetSide&&l.index===t.target&&l.label==="Dodge");Nn={plan:n,index:e,beat:t,p:0,hit:!1,ko:r,dodge:o,soft:o||s},D1(t,Da(Ne,t));let a=cn(t.side,t.actor),c=wo(t).name;Fn.play("cast",i,t.move,hi,$t),dt("live",(t.critical?"Critical \xB7 ":"")+Vf(t)),dt("action",a+" \u2192 "+cn(t.targetSide,t.target)),dt("reply",(t.side?"Rival":"Ally")+" \xB7 "+c),Ai("commit").disabled=!0,dt("commit","\u2022\u2022\u2022");for(let l of[0,1])for(let u=0;u<3;u++)ru(l,u,Ne.teams[l][u]);fi()}function n3(n){let e=Ne.teams[n.side][n.actor].id,{ko:t,dodge:i}=Nn,r=n.events.some(u=>u.side===n.targetSide&&u.index===n.target&&u.saved>0),s=i?"dodge":n.critical?"critical":n.targetSide===n.side?e==="brook"?"heal":"guard":r?"guard":"hit";Fn.play(s,e,n.move,hi,$t),t?Fn.play("ko",e,n.move,hi,$t):n.combo&&!n.critical&&Fn.play("combo",e,n.move,hi,$t);for(let u of[0,1])for(let h=0;h<3;h++){let d=Ne.teams[u][h].hp,m=n.after.teams[u][h];ru(u,h,m),!$t&&m.hp&&d>m.hp&&Ca[u][h].querySelector(".hp u")?.animate([{width:100*d/m.max+"%",background:"#fff5bb"},{width:100*m.hp/m.max+"%",background:"#ffb762"}],{duration:285/hi,easing:"ease-in"})}let o=n.events.find(u=>u.label==="Reflect"),a=xo(n),c=N1(n),l=c?"\u2212"+a+" \xB7 +"+c+" HP":a+" damage";n.targetSide===n.side&&(l=c?"+"+c+" HP":"Guarded"),i&&!a&&(l="Dodged"),n.interrupted&&(l+=" \xB7 Stun"),t&&(l="KO \xB7 "+l),o&&(l=(n.after.teams[n.side][n.actor].hp?"Reflected":"Reflect KO")+" \xB7 \u2212"+-o.delta),dt("reply",l)}function i3(){let{plan:n,index:e,beat:t}=Nn;if(Ne=t.after,Nn=null,n.beats[e+1]){O1(n,e+1);return}if(Ai("commit").disabled=!1,Vt.turn=String(Ne.turn),Ne.winner!==null){Vt.phase="ended",r3();return}Vt.phase="ready",fr().hp||(He.actor=Ne.teams[0].findIndex(i=>i.hp)),He.target=Ne.teams[1][Or].hp?Or:Ne.teams[1].findIndex(i=>i.hp),He.move="attack",mr=!1,bs()}function r3(){let n=Ne.winner===0,e=Ne.winner===2,t=dd(un,Mo),i=t[0],r=Mo.flatMap(c=>c.beats.filter(l=>!l.side)),s=r.reduce((c,l)=>xo(l)>xo(c)?l:c),o=t.reduce((c,l)=>c+l.criticals,0),a=E1("result");a.dataset.won=String(n),En("score",'<div class="ceremony"><small>'+Yi[Rn].name.toUpperCase()+" \xB7 "+Ne.turn+' TURNS</small><h2 id="ending">'+(n?"Victory!":e?"Draw":"Defeat")+'</h2><canvas id="podium" aria-hidden="true"></canvas><h3 data-mvp="'+i.id+'"><span>MVP</span> '+Ht[i.id].name+'</h3></div><div class="breakdown"><div class="best">'+(n?"Best hit \xB7 "+Vf(s)+" \u2212"+xo(s)+" &nbsp;\xB7&nbsp; "+o+" crit"+(o===1?"":"s"):Yi[Rn].hint)+"</div>"+t.map(c=>{let l=[c.dealt+" dealt",c.healed?c.healed+" healed":"",c.saved?c.saved+" blocked":"",c.assists?c.assists+" assist"+(c.assists>1?"s":""):""].filter(Boolean).join(" \xB7 ");return'<div data-performance="'+c.id+'">'+Ta(c.id)+"<div><b>"+Ht[c.id].name+"</b><p>"+l+"</p></div><strong>"+c.points+"<small> PTS</small></strong></div>"}).join("")+"</div>"),Fe("advance").hidden=!!rt||!n||Rn===Yi.length-1,rt&&(n||(document.querySelector("#score .best").textContent=rt.match.hint),rt.finish(un,r.map(({actor:c,target:l,move:u})=>({actor:c,target:l,move:u})))),dt("live",""),Eo("result"),Fn.play(n?"victory":"defeat",i.id),Nf=p1(Fe("podium"),t.map(c=>c.id),n,()=>$t,Ea),Ea=void 0}function Ms(){let n=bt;n&&(bt=null,n.b.classList.remove("holding"),Fe("aim").setAttribute("hidden",""),Ai("commit").disabled=!1,n.b.hasPointerCapture(n.id)&&n.b.releasePointerCapture(n.id),Vt.phase==="ready"&&bs())}function Lf(n){if(!So()||bt)return;let e=fr(),t=Kt(e.id).moves[n];if(t.cooldown&&e.cooldown){vs(t.name+" ready in "+e.cooldown+(e.cooldown===1?" turn":" turns"));return}if(e.focus<t.cost){vs(t.name+" needs "+t.cost+" focus. Try Mark.");return}if(t.ally&&He.move===n){He.move="attack",He.target=Or,mr=!1,bs();return}let i=a=>ws(Ne,{actor:He.actor,target:a,move:n}),r=Ne.teams[Aa(n)],s=t.ally?t.heal?r.reduce((a,c,l)=>c.hp&&c.max-c.hp>r[a].max-r[a].hp?l:a,Qi(Ne).target):Qi(Ne).target:t.interrupt?Qi(Ne).actor:Or,o=i(s)?s:r.findIndex((a,c)=>i(c));if(o<0){vs("No eligible targets.");return}He.target=o,He.move=n,mr=!0,bs(),Fn.play("tap")}function w1(n){if(!bt||bt.id!==n.pointerId)return;let e=bt,{clientX:t,clientY:i}=n;if(!e.started&&Math.hypot(e.x-t,e.y-i)<9)return;e.started=!0;let r=Fe("aim");r.removeAttribute("hidden");let s=Et.belt[ka.indexOf(e.move)],o="M"+s.x+" "+s.y+" Q"+(s.x+t)/2+" "+((s.y+i)/2-(Et.tall?0:33))+" "+t+" "+i;for(let u of r.querySelectorAll("path"))u.setAttribute("d",o);let a=r.querySelector("circle");a.setAttribute("cx",String(t)),a.setAttribute("cy",String(i));let c=1/0,l=-1;for(let[u,h]of Ca[e.side].entries()){if(h.hidden)continue;let d=h.getBoundingClientRect(),m=Math.hypot((t-d.x-d.width/2)/d.width,(i-d.y-d.height/2)/d.height);m<.61&&m<c&&(l=u,c=m)}if(e.target!==l){if(e.target=l,l===-1||!e.choices[l].plan){U1(),l!==-1&&dt("live",cn(e.side,l)+" \xB7 Immune");return}B1({...He,target:l,move:e.move},e.choices[l])}}function s3(){let n=!1;document.addEventListener("pointerdown",e=>{e.isPrimary&&(n=e.pointerType==="touch",Fe("field").classList.add("touching"))},{capture:!0});for(let e of[0,1])for(let t=0;t<3;t++){let r=function(){if(!(!So()||bt||!Ne.teams[e][t].hp)){if(Fn.play("tap"),e===Aa(He.move)){if(!ws(Ne,{...He,target:t})){vs("This spell cannot target "+cn(e,t)+".");return}He.target=t}else if(e===1){vs("Choose an ally or tap Strike to switch.");return}else if(He.actor===t){Hf("stats"),Eo("details");return}else He.actor=t,mr=t===go,He.move=mr?Jc:"attack";bs()}},i=document.createElement("button");i.className="fighter",i.dataset[e?"rival":"friend"]=String(t);let s=null;i.onpointerdown=o=>{o.isPrimary&&o.pointerType==="touch"&&(s=o)},i.onpointerup=o=>{s?.pointerId===o.pointerId&&(Math.hypot(o.clientX-s.clientX,o.clientY-s.clientY)<11&&r(),s=null)},i.onpointercancel=()=>s=null,i.onclick=o=>{o.pointerType!=="touch"&&(!o.detail||!n)&&r()},Fe("field").append(i),Ca[e].push(i)}for(let e of ka){let t=document.createElement("button");t.dataset.move=e,t.onpointerdown=i=>{if(!(!So()||bt||!i.isPrimary||i.button)){if(i.preventDefault(),t.getAttribute("aria-disabled")==="true"){Lf(e);return}bt={b:t,id:i.pointerId,x:i.clientX,y:i.clientY,move:e,side:Aa(e),started:!1,target:null,choices:ad(Ne,He.actor,e)},t.setPointerCapture(i.pointerId),Fe("bubble").hidden=!0,Ai("commit").disabled=!0;for(let r of Kc)_s(r,r===t);t.classList.add("holding"),U1()}},t.onpointermove=w1,t.onpointerup=i=>{if(!bt||bt.id!==i.pointerId)return;w1(i);let{started:r,target:s,choices:o}=bt;if(Ms(),!r){Lf(e);return}o[s]?.plan&&(He.target=s,He.move=e,bs(),S1())},t.onpointercancel=t.onlostpointercapture=i=>{bt?.id===i.pointerId&&Ms()},t.onclick=i=>{!i.detail&&!i.pointerType&&Lf(e)},t.oncontextmenu=i=>i.preventDefault(),Fe("belt").append(t),Kc.push(t)}Fe("commit").onclick=S1}function z1(n){let e=n.after.teams,t=n.events.map(i=>{let r=Ht[e[i.side][i.index].id];return'<span class="effect '+(i.delta>0?"plus":i.delta<0?"minus":"")+'">'+r.name+" "+(i.delta?(i.delta>0?"+":"")+i.delta+" HP":"")+(i.factor!=null?" \xB7 \xD7"+i.factor:"")+(i.critical?" \xB7 CRIT +"+Po+"%":"")+(i.saved?" \xB7 "+i.saved+" blocked":"")+(i.blocked?" \xB7 No "+i.blocked:i.label?" \xB7 "+i.label:"")+"</span>"});return'<section class="event"><strong>'+(n.side?"Rival":"Ally")+" \xB7 "+cn(n.side,n.actor)+" \u2192 "+cn(n.targetSide,n.target)+"</strong><p>"+wo(n).name+(n.combo?" \xB7 "+n.combo:"")+(n.critical?" \xB7 Set up by "+Ht[n.setupBy].name:"")+"</p>"+[...new Set(t)].join("")+"</section>"}function o3(){En("entries",(Ne.winner!==null?"<p>Each HP dealt, restored or blocked by Ward or Veil earns one point. Setting up a critical hit or stopping a turn with Stun earns "+hd+" points per assist. Ties follow squad order.</p>":"")+(Mo.length?[...Mo].reverse().map(n=>"<h3>Turn "+n.turn+"</h3>"+n.beats.map(z1).join("")).join(""):"<p>Cast a spell to record the first turn.</p>")),Eo("record"),Fe("entries").scrollTop=0}function a3(n,e){let t=Ht[n],i=Kt(n);return'<section class="bio"><div class="row">'+Ta(n)+"<div><h3>"+t.name+"</h3><p>"+t.rarity+" \xB7 "+t.role+"</p></div></div><p>"+t.elements.join(" \xB7 ")+" &nbsp; "+(e?e.hp+"/":"")+(e?.max??i.hp)+" HP \xB7 "+(e?.attack??i.attack)+" ATK"+(e?" \xB7 "+e.focus+" focus":"")+"</p>"+(e?mu(e).map(r=>"<p><b>"+r.name+"</b> \xB7 "+r.desc+"</p>").join(""):"")+"<p><b>"+t.trait+"</b> \xB7 +"+t.traitBonus+" "+t.traitStat+" included</p><p><b>"+t.passive+"</b> \xB7 "+t.effect+"</p>"+["signature","skill","ultimate"].map(r=>'<div class="ability">'+su(n,r)+"<p><b>"+i.moves[r].name+"</b> \xB7 "+i.moves[r].element+" \xB7 "+i.moves[r].cost+" focus"+(r==="signature"?"<br>Signature \xB7 "+(i.moves[r].ally?"Ally":"Rival")+" \xB7 "+(e?.cooldown?e.cooldown+" turns left":i.moves[r].cooldown+" turns to recharge"):"")+"<br>"+i.moves[r].desc+"</p></div>").join("")+(rt?"":'<a class="booklink" target="_blank" rel="noopener" href="../bloodline/?species='+n+'">Open book page \u2197\uFE0E</a>')+"</section>"}var T1="<p><b>CRIT +"+Po+"%</b> \xB7 Mark with one dragon and trigger a listed combo with a different dragon. Only the main hit gains this extra bonus. The HP preview already includes it.</p>";function Hf(n){for(let e of document.querySelectorAll("[data-page]"))_s(e,e.dataset.page===n);if(n==="preview"){let e=Kt(fr().id).moves[He.move],t=hr.beats[1];En("guide","<h3>"+e.name+"</h3><p>"+e.desc+"</p>"+hr.beats.map(z1).join("")+T1+(t?"":"<p>No enemy counter this turn.</p>")+"<p>The fourth button is your dragon\u2019s signature. It costs focus and needs rest, including turns on the bench. Drag Rain or Thorns onto an ally, including yourself. Tap the same support spell again to cancel.</p><p>Hold to compare possible hits. Aim to see the main target in coral, extra hits in cyan and team support in green. Stripes show the immediate amount. The curved arrow shows the counter.</p><p>\u25B2 \xD7"+ld+" advantage \xB7 \u25BC \xD7"+cd+" resistance. The same element resists. Conflicting types cancel. Passive abilities and shields still affect the final number.</p>"+Object.entries(ud).map(([i,r])=>"<p><b>"+i+"</b> beats "+r.join(" and ")+"</p>").join(""))}else n==="stats"?En("guide","<p>Equal training narrows differences in book power. Traits and passives stay with the species.</p>"+[0,1].map(e=>Ne.teams[e].map((t,i)=>({u:t,i})).sort((t,i)=>{let r=e?He.target:He.actor;return+(i.i===r)-+(t.i===r)}).map(({u:t})=>"<small>"+(e?"RIVAL":"ALLY")+"</small>"+a3(t.id,t)).join("")).join("")):En("guide","<p>Mark a rival to gain "+Fa[1]+" focus. Switch dragons for free, then hit that rival with a skill, offensive signature or ultimate. Other elemental pairs get "+pu+" more damage.</p>"+T1+gu.map(e=>'<section class="event"><div class="ability">'+e.elements.map(As).join("")+"<h3>"+e.name+"</h3></div><p>"+e.elements.join(" + ")+" \xB7 "+e.desc+"</p></section>").join(""));Fe("guide").scrollTop=0}document.querySelectorAll("[data-page]").forEach(n=>n.onclick=()=>Hf(n.dataset.page));Fe("info").onclick=()=>{So()&&(Hf("preview"),Eo("details"))};var _t=[],vo=0,xs=!1;function V1(){Nn||!dr||(_t=[...un],vo=Rn,xs=!1,To(),Eo("editor"),document.querySelector(".editorbody").scrollTop=0)}function H1(){let n=rt?.hero;return n?Object.fromEntries(Object.entries(_o).map(([e,t])=>[e,t.team.includes(n)?t:{...t,team:[t.team[0],t.team[1],n],hint:t.name+" \xB7 "+Ht[n].name+" joins in slot 3."}])):_o}function To(n=""){let e=rt?new Set:L1(),t=gr.filter(c=>rt||!xs||e.has(c));_s(Fe("all"),!xs),_s(Fe("mine"),xs),dt("mine","My nest \xB7 "+gr.filter(c=>e.has(c)).length),rt||En("arenas",Yi.map((c,l)=>'<button data-arena="'+l+'" aria-pressed="'+(l===vo)+'"><small>'+["Practice","Veteran","Expert"][l]+"</small>"+c.name+"</button>").join(""));let i=_t.includes("brook")&&_t.includes("voltclaw"),r=_t.length===3?gu.filter(c=>_t.some(l=>_t.some(u=>u!==l&&["skill","signature","ultimate"].some(h=>{let d=Kt(u).moves[h],m=Kt(l).moves.mark.element;return!d.ally&&m!==d.element&&c.elements.includes(m)&&c.elements.includes(d.element)})))):[];dt("arenaHint",_t.length===3?r.length?"Critical combos \xB7 "+r.map(c=>c.name).join(" \xB7 "):"No team combo. Marks still add "+pu+" damage.":rt?rt.needed||"Choose any three. All 11 dragons are free.":!vo&&!i?"Pick a quick team or choose any three dragons.":Yi[vo].hint),Fe("presets").hidden=xs;let s=H1();En("presets",Object.entries(s).map(([c,l])=>'<button data-preset="'+c+'" aria-pressed="'+l.team.every((u,h)=>u===_t[h])+'" aria-label="'+l.name+" team. "+l.hint+'"><span>'+l.team.map(Ta).join("")+"</span>"+l.name+"</button>").join("")),En("roster",t.map(c=>{let l=Ht[c],u=_t.indexOf(c);return'<button data-team="'+c+'" aria-pressed="'+(u>=0)+'" class="tier'+l.tier+'"><img src="../bloodline/'+c+'.webp" alt="" draggable="false"><span class="order">'+(u<0?"":u+1)+'</span><span class="crest">'+su(c,"signature")+"</span><b>"+l.name+"</b><small>"+l.rarity+"</small></button>"}).join("")),En("slots",[0,1,2].map(c=>_t[c]?'<button data-remove="'+_t[c]+'" aria-label="Remove '+Ht[_t[c]].name+'">'+Ta(_t[c])+"</button>":"<span>"+(c+1)+"</span>").join(""));let o=!!rt?.hero&&!_t.includes(rt.hero);Ai("launch").disabled=o||_t.length!==3,o&&(n=rt.needed);let a=Object.values(s).find(c=>c.team.every((l,u)=>l===_t[u]));dt("selection",n||a?.hint||(_t.length===3?"Tap a selected dragon to swap it.":"Pick "+(3-_t.length)+" more. The first dragon leads."))}function l3(n){if(_t.includes(n))_t=_t.filter(t=>t!==n);else if(_t.length===3){dt("selection",Ht[n].name+" \xB7 "+Kt(n).moves.signature.name+". Remove a dragon first.");return}else _t.push(n);let e=Kt(n);To(Ht[n].name+" \xB7 "+Ht[n].role+" \xB7 "+e.moves.signature.name)}Fe("editor").onclick=n=>{let e=n.target.closest("button")?.dataset;if(e)if(e.team||e.remove)l3(e.team||e.remove);else if(e.preset&&Object.hasOwn(_o,e.preset)){let t=H1()[e.preset];_t=[...t.team],To(t.hint)}else!rt&&e.arena!==void 0&&(vo=Number(e.arena),To())};Fe("mine").onclick=()=>{if(rt)return;xs=!0;let n=L1();_t=_t.filter(e=>n.has(e)),To("Discovered in your Dragon Book on this device.")};Fe("all").onclick=()=>{xs=!1,To("Try all 11, including loan dragons.")};Fe("launch").onclick=()=>{if(!(_t.length!==3||rt?.hero&&!_t.includes(rt.hero))){if(un=[..._t],Rn=rt?.match.arena??vo,Ao(),rt)rt.settings(un,Cn);else try{window.history.replaceState(null,"",location.pathname)}catch{}iu()}};Fe("squad").onclick=V1;Fe("advance").onclick=()=>{rt||(Rn++,Ao(),iu())};Fe("retry").onclick=Fe("restart").onclick=iu;Fe("recruit").onclick=Fe("change").onclick=V1;Fe("report").onclick=Fe("log").onclick=o3;function Co(){dt("sound","Sound \xB7 "+(Cn?"Off":"On")),dt("speed","Speed \xB7 "+hi+"\xD7"),dt("reduce","Motion \xB7 "+($t?"Low":"Full")),dt("graphics","Art \xB7 "+(Vt.mode==="live"?"3D":"2.5D")),dt("restart",Nn?"Restart fight":"Restart"),Ai("change").disabled=!!Nn}Fe("pause").onclick=()=>{dr&&(Co(),Eo("settings"))};function Gf(){Fe("volume")&&(_s(Fe("volume"),!Cn),tu(Fe("volume"),Cn?"Turn sound on":"Turn sound off"))}Gf();Fe("sound").onclick=()=>{Cn=!Cn,Fn.enable(!Cn),Fn.play("tap"),Ao(),Gf(),Co(),rt?.settings(un,Cn)};Fe("volume")&&(Fe("volume").onclick=Fe("sound").onclick);Fe("speed").onclick=()=>{hi=hi===1?2:1,Ao(),Co()};Fe("reduce").onclick=()=>{$t=!$t,zf(),Ao(),Co()};Fe("graphics").onclick=async()=>{Of=!1,Ai("graphics").disabled=!0;let n=Vt.mode==="live";try{await dr.renderer(n),bo=Vt.mode==="sprites",Ao(),Co(),!n&&bo&&dt("graphics","3D unavailable")}finally{Ai("graphics").disabled=!1}};jc.addEventListener("change",()=>{jc.matches&&($t=!0,zf(),fi())});document.addEventListener("pointerdown",()=>{!Cn&&!pr()&&Fn.enable(!0)},{capture:!0});document.addEventListener("visibilitychange",()=>{Fn.enable(!document.hidden&&!Cn&&!pr()),Ms(),nu.reset(),yo=!1,Dn=0,fi()});window.addEventListener("blur",Ms);window.addEventListener("keydown",n=>{n.key==="Tab"&&Fe("field").classList.remove("touching"),!Cn&&!pr()&&(n.key==="Enter"||n.key===" ")&&Fn.enable(!0),n.key==="Escape"&&!pr()&&(n.preventDefault(),bt?Ms():Fe("pause").click())});async function c3(){s3(),dr=await n1(bo,fi),Fe("load").hidden=!0,iu(),new ResizeObserver(()=>{Ms(),P1()}).observe(Fe("board"))}function A1(){c3().catch(n=>{console.error(n),dt("load",rt?"Could not open the arena. Tap for Sky League.":"Could not open the arena. Tap to retry."),Fe("load").onclick=()=>rt?rt.exit():location.reload()})}ys?s1(n=>{rt=n,un=[...rt.team],Rn=rt.match.arena,Cn=rt.mute,Gf(),A1()}):A1()});export default u3();
