// Balance settings. All progression is earned in play.
const plots=[['Nest',0,0],['Ember Den',30,0],['Tide Hall',35,1],['Root Grove',40,2],['Storm Spire',50,3],['Forge',60,4],['Watchtower',75,5]]
export const BALANCE = {
  care:{
    beds:[1,2,3], secondHabitatWins:4, farmWins:[0,4,8],
    startFood:16, victoryFood:12, meals:4, serving:[4,7,10,14],
    yieldPercent:[100,125,150],
    crops:[
      {name:'Rubyberries',level:1,minutes:3,coins:0,food:8},
      {name:'Sungrain',level:2,minutes:10,coins:6,food:24},
      {name:'Moonplums',level:3,minutes:30,coins:15,food:48}
    ]
  },
  land:{
    regions:[['Tidehaven',0,0,470,512],['Cinder Ridge',100,4,1250,276],['Petal Bay',180,8,1190,714]],
    millBonus:8,
    // Name, coin price, required wins, width, height, category, sprite index.
    goods:[
      ...plots.map((p,i)=>[...p,i===6?2:3,i===6?2:3,'Buildings',i]),
      ['Market',25,0,3,2,'Buildings',9],['Windmill',55,2,3,3,'Buildings',16],
      ['Dragon Fountain',30,1,2,2,'Decor',10],['Blossom Tree',15,0,2,2,'Decor',12],
      ['Amethyst',20,2,2,2,'Decor',13],['Lantern',6,0,1,1,'Decor',14],
      ['Garden Fence',8,0,2,1,'Decor',15],['Sun Guardian',120,8,3,3,'Decor',17],
      ['Ancient Arch',45,3,3,2,'Decor',11],
      ['Brush',10,0,2,2,'Obstacle',7],['Boulders',25,0,2,2,'Obstacle',8],['Ruins',50,0,2,2,'Obstacle',11],
      ['Farm',25,0,3,3,'Buildings',18]
    ]
  },
  phaseMs:30*60*1000,
  removal:{Kratt:10,Stein:25},
  plots,buildStep:35,buildMax:3,hpBuff:6,atkBuff:2,shotMs:350,duelHp:100,duelAtk:24,duelLimit:60,duelPoll:2200,
  maxLevel: 5, levelHp: 13, levelAttack: 3,
  advantageous: 1.45, disadvantaged: .76, guardReduction: .42, guardHeal: 8,
  focusMax: 3, skillCost: 2, skillMultiplier: 1.72, switchReduction: .78,
  victoryBase: 40, firstClearBonus: 40, medalReward: 20, scoreBase: 1000,
  scorePerTurn: 22, scorePerHp: 3, maxTurns: 70,
  elements: ['Fire','Water','Nature','Storm'],
  strong: {Fire:'Nature',Nature:'Storm',Storm:'Water',Water:'Fire'},
  dragons: [
    {id:'ember',name:'Embertail',element:'Fire',hp:106,atk:22,skill:'Solar Burst',color:'#ee8254',accent:'#ffcf6d',unlock:0,form:0},
    {id:'brook',name:'Reedwing',element:'Water',hp:112,atk:20,skill:'Tidal Wave',color:'#55beca',accent:'#a7f5e9',unlock:0,form:1},
    {id:'fern',name:'Mossback',element:'Nature',hp:126,atk:18,skill:'Primal Force',color:'#80b56a',accent:'#dbec9b',unlock:0,form:2},
    {id:'kite',name:'Galespark',element:'Storm',hp:96,atk:25,skill:'Thunder Trail',color:'#a89ce5',accent:'#ecdeff',unlock:1,form:3},
    {id:'cinder',name:'Copperhide',element:'Fire',hp:137,atk:23,skill:'Flame Crown',color:'#c56751',accent:'#ffd083',unlock:3,form:2},
    {id:'opal',name:'Pearlfin',element:'Water',hp:124,atk:24,skill:'Moon Current',color:'#668cd6',accent:'#d2f8ff',unlock:5,form:3},
    {id:'thicket',name:'Barkhorn',element:'Nature',hp:151,atk:23,skill:'Giant Root',color:'#557e62',accent:'#c8f3a1',unlock:7,form:0},
    {id:'aurora',name:'Northsail',element:'Storm',hp:118,atk:30,skill:'Sky Rift',color:'#9775c8',accent:'#ffb9ec',unlock:9,form:1},
    {id:'star',name:'Starflare',element:'Fire',hp:139,atk:31,skill:'Starfall',color:'#ef9c6a',accent:'#fff5ba',unlock:12,form:3},
    {id:'sunroot',name:'Sunroot',element:'Nature',hp:141,atk:25,skill:'Sun Bloom',color:'#dbab67',accent:'#edecaa',unlock:0,form:2,recipe:['ember','fern']},
    {id:'skytide',name:'Skytide',element:'Storm',hp:125,atk:27,skill:'Cloudburst',color:'#78b7d6',accent:'#e0c6ff',unlock:6,form:1,recipe:['brook','kite']},
    {id:'jade',name:'Jadestream',element:'Water',hp:153,atk:27,skill:'Jade Flood',color:'#53bca0',accent:'#d8ffbb',unlock:10,form:0,recipe:['fern','opal']}
  ],
  stages:[
    {name:'Reed Beach',region:'Tidehaven',foes:['brook'],hp:88,atk:15,target:7},
    {name:'Wind Pass',region:'Tidehaven',foes:['kite','fern'],hp:84,atk:16,target:12},
    {name:'Ember Cave',region:'Tidehaven',foes:['ember','fern'],hp:101,atk:19,target:13},
    {name:'Mist Reef',region:'Tidehaven',foes:['brook','kite'],hp:112,atk:21,target:15},
    {name:'Verdant Ridge',region:'Mosscrest',foes:['fern','cinder'],hp:118,atk:22,target:15},
    {name:'Pearl Strait',region:'Mosscrest',foes:['opal','kite','ember'],hp:104,atk:22,target:19},
    {name:'Scorched Woods',region:'Mosscrest',foes:['cinder','thicket','brook'],hp:119,atk:24,target:20},
    {name:'Root Temple',region:'Mosscrest',foes:['thicket','fern','opal'],hp:137,atk:25,target:22},
    {name:'Aurora Peak',region:'Northsail',foes:['aurora','kite','cinder'],hp:137,atk:27,target:22},
    {name:'Moon Lake',region:'Northsail',foes:['opal','aurora','thicket'],hp:150,atk:28,target:24},
    {name:'Stargate',region:'Northsail',foes:['star','opal','cinder'],hp:160,atk:30,target:25},
    {name:'Sky Guardian',region:'Northsail',foes:['thicket','aurora','star'],hp:180,atk:32,target:28}
  ]
};
export const dragon = id => BALANCE.dragons.find(d=>d.id===id);
export function dayKey(){ return new Date().toISOString().slice(0,10); }
export const DAILY_TEAM=['ember','brook','fern'];
export function dailyStage(date){
  let n=Array.from(date).reduce((a,c)=>((a*31+c.charCodeAt(0))>>>0),1);
  let pool=['kite','cinder','opal','thicket','aurora','star'];
  return {name:'Daily expedition',region:'Daily Arena',foes:[pool[n%6],pool[(n>>>5)%6],pool[(n>>>9)%6]],hp:94,atk:16,target:20};
}
export function multiplier(a,b){return BALANCE.strong[a]===b?BALANCE.advantageous:BALANCE.strong[b]===a?BALANCE.disadvantaged:1}
export function createBattle(stage,team,levels={}){
  const players=team.map(id=>{const d=dragon(id),l=levels[id]||1;let max=d.hp+(l-1)*BALANCE.levelHp;return {id,max,hp:max,atk:d.atk+(l-1)*BALANCE.levelAttack,focus:0}});
  const enemies=stage.foes.map((id,i)=>({id,max:stage.hp+i*5,hp:stage.hp+i*5,atk:stage.atk+i,focus:0}));
  return {stage,players,enemies,p:0,e:0,turn:0,status:'active',moves:[],log:['Choose your first move.'],events:[]};
}
const alive = list=>list.some(d=>d.hp>0);
const damage = (a,b,m=1)=>Math.max(1,Math.round(a.atk*m*multiplier(dragon(a.id).element,dragon(b.id).element)));
export function act(b,move){
  if(b.status!=='active')return false;
  let p=b.players[b.p],e=b.enemies[b.e];
  if(!['attack','skill','guard','switch'].includes(move.type))return false;
  if(move.type==='skill'&&p.focus<BALANCE.skillCost)return false;
  if(move.type==='switch'&&(!Number.isInteger(move.index)||move.index===b.p||!b.players[move.index]||b.players[move.index].hp<=0))return false;
  b.events=[]; b.moves.push({...move});b.turn++;
  let reduction=1;
  const log=t=>{b.log.unshift(t);b.log=b.log.slice(0,6)};
  if(move.type==='switch'){b.p=move.index;p=b.players[b.p];reduction=BALANCE.switchReduction;log(dragon(p.id).name+' takes over.')}
  else if(move.type==='guard'){reduction=BALANCE.guardReduction;p.focus=Math.min(BALANCE.focusMax,p.focus+1);p.hp=Math.min(p.max,p.hp+BALANCE.guardHeal);log('Guard restores focus and health.');b.events.push({target:'player',text:'GUARD',type:'heal'})}
  else {let special=move.type==='skill';let n=damage(p,e,special?BALANCE.skillMultiplier:1);e.hp=Math.max(0,e.hp-n);p.focus=special?p.focus-BALANCE.skillCost:Math.min(BALANCE.focusMax,p.focus+1);log(dragon(p.id).name+' hits for '+n+'.');b.events.push({target:'enemy',text:'−'+n,type:special?'special':'hit'});}
  if(!alive(b.enemies)){b.status='won';return true}
  if(b.turn>=BALANCE.maxTurns){b.status="lost";return true}if(e.hp===0){b.e=b.enemies.findIndex(x=>x.hp>0);log('Next opponent: '+dragon(b.enemies[b.e].id).name);return true}
  let powerful=b.turn%3===0;
  let n=damage(e,p,(powerful?1.3:1)*reduction);p.hp=Math.max(0,p.hp-n);log(dragon(e.id).name+(powerful?' uses a power strike':' attacks')+' for '+n+'.');b.events.push({target:'player',text:'−'+n,type:'hit'});
  if(!alive(b.players)||b.turn>=BALANCE.maxTurns){b.status='lost';return true}
  if(p.hp===0){b.p=b.players.findIndex(x=>x.hp>0);log(dragon(b.players[b.p].id).name+' takes over automatically.')}
  return true;
}
export function result(b){
  if(b.status!=='won')return {score:0,medals:0};
  let hp=b.players.reduce((s,p)=>s+p.hp,0),count=b.players.filter(p=>p.hp>0).length;
  return {score:Math.max(1,BALANCE.scoreBase-b.turn*BALANCE.scorePerTurn+hp*BALANCE.scorePerHp),medals:1+Number(b.turn<=b.stage.target)+Number(count===3)};
}
export function newSave(){return {version:1,food:BALANCE.care.startFood,meals:{},debris:{0:"Kratt",8:"Stein"},coins:90,hatched:[],clears:{},levels:{ember:1,brook:1,fern:1},team:[...DAILY_TEAM],muted:false,high:0,name:'',daily:{},playerId:globalThis.crypto?.randomUUID?.()||Math.random().toString(36).slice(2)}}
export function unlocked(s){return BALANCE.dragons.filter(d=>d.unlock<=Object.keys(s.clears).length&&(!d.recipe||(s.hatched||[]).includes(d.id)))}
export function claim(s,index,b){if(b.status!=='won')return 0;let r=result(b),old=s.clears[index],bonus=BALANCE.victoryBase+(s.sites?.some(p=>p?.t===8&&!p.stored)?BALANCE.land.millBonus:0)+(!old?BALANCE.firstClearBonus:0)+Math.max(0,r.medals-(old?.medals||0))*BALANCE.medalReward;s.coins+=bonus;s.food=(s.food??BALANCE.care.startFood)+BALANCE.care.victoryFood;s.clears[index]={medals:Math.max(old?.medals||0,r.medals),score:Math.max(old?.score||0,r.score)};s.high=Math.max(s.high,r.score);return bonus;}

function eligible(s,id){
 const d=dragon(id),owned=new Set(unlocked(s).map(x=>x.id))
 return !!d?.recipe && d.unlock<=Object.keys(s.clears).length && !owned.has(id) && d.recipe.every(parent=>owned.has(parent))
}
// The newest pair keeps the original save fields. Older eggs retain their
// start times, so no background callback is required to transfer an egg.
export function nestJobs(s,now=Date.now()){
 const slots=s.egg?[...(s.clutch||[]),{egg:s.egg,pairedAt:s.pairedAt}] : (s.clutch||[])
 return slots.map(slot=>({...slot,...eggPhase(slot,now)}))
}
export function startPair(s,id,now=Date.now()){
 const jobs=nestJobs(s,now)
 if(!Number.isFinite(now)||!eligible(s,id)||jobs.some(j=>j.egg===id||j.name==='Breeding'))return false
 if(s.egg)(s.clutch??=[]).push({egg:s.egg,pairedAt:s.pairedAt})
 s.egg=id
 s.pairedAt=now
 return true
}
export function eggPhase(s,now=Date.now()){
 if(!s.egg)return null
 // An egg in a v5 save had already completed both phases.
 const elapsed=Number.isFinite(s.pairedAt)?Math.max(0,now-s.pairedAt):Infinity
 const duration=BALANCE.phaseMs
 if(elapsed>=2*duration)return {name:'Ready',remaining:0}
 const pairing=elapsed<duration
 return {name:pairing?'Breeding':'Hatching',remaining:(pairing?duration:2*duration)-elapsed}
}
export function hatch(s,id,now=Date.now()){
 const job=nestJobs(s,now).find(j=>j.egg===id)
 if(job?.name!=='Ready'||!eligible(s,id))return false
 s.hatched??=[]
 s.hatched.push(id)
 s.levels[id]=1
 if(s.egg===id){
   const previous=s.clutch?.pop()
   s.egg=previous?.egg??null
   if(previous)s.pairedAt=previous.pairedAt
   else delete s.pairedAt
 }else s.clutch=s.clutch.filter(j=>j.egg!==id)
 return true
}

export function clearField(save,i){
  const price=BALANCE.removal[save.debris?.[i]]
  if(!Number.isInteger(i)||i<0||i>=9||!price||save.sites?.[i]||save.coins<price)return false
  save.coins-=price
  delete save.debris[i]
  return true
}
