import {BALANCE as B,dragon,battleAbility,multiplier,guardianState,timingGrade,result,combination} from '../../game.mjs'
import {passiveText} from '../../identity.mjs'
import {start,preview,stages} from './duel.mjs'
import {scenery,ids} from './stage.mjs'
import {sound} from './effects.mjs'
const $=id=>document.getElementById(id),all=s=>[...document.querySelectorAll(s)]
const doc=document.body.dataset,panel=$('sheet'),inside=$('inside')
const formation='formation' in doc
const ember=formation&&new URLSearchParams(location.search).get('ember')==='1'
if(ember){
 doc.ember='1'
 document.title='Embertail · Combat Lab · Dragon Isles'
}
let board
const names={attack:'Attack',guard:'Guard',technique:'Mark',skill:'Skill',ultimate:'Ultimate',tag:'Tag Strike',switch:'Switch'}
const moves=Object.keys(names).slice(0,5)
const svg=key=>'<svg aria-hidden="true"><use href="#'+key+'"/></svg>'
const sigil=(x,y=0,spell=false)=>'<i class="'+(spell?'spell':'sigil')+'" style="--x:'+x+';--y:'+y+'" aria-hidden="true"></i>'
const diamond='<u class="diamond"></u>'
const d=u=>dragon(u.id),element=u=>d(u).element
const match=(a,b)=>multiplier(element(a),element(b))
const advantage=m=>m>1?'Strong ×'+m:m<1?'Weak ×'+m:'Even'
const icon=(id,type)=>type==='guard'?sigil(2,1):type==='attack'?sigil(0,1):sigil(ids.indexOf(id),moves.indexOf(type)-2,true)
function portrait(u,badge=false){
 const i=ids.indexOf(u.id)
 const crop=ember&&i===0?'../ember/crew-idle.webp) 6.79% 14.75% / 2560%':
   formation?'../formation/crew-idle.webp) '+[6.52,6.05,6.81,6.58][i]+'% '+[6.03,30.89,63.79,88.51][i]+'% / 2489%':'../cove/crew-idle.webp) 7.55% '+[7.3,34.27,64.05,89.89][i]+'% / 3200%'
 return '<span class="portrait'+(u.hp===0?' retired':'')+'" style="--color:'+d(u).color+';--crop:url('+crop+' auto" aria-hidden="true">'+(badge?sigil(i):'')+'</span>'
}
let b,arena=0,line=['ember','brook','kite'],pick,forecast,phase='loading',scene,dialog='',partner,clock=0
let last=0,area={},queue=[],pending=null,step=null,elapsed=0,center=0,sweep=0,history=[],visibleHP
let reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,muted=false,haptic=false,fast=false
const hero=()=>b.players[b.p],foe=()=>b.enemies[b.e]
const power=()=>(b.turn+1)%B.powerInterval===0
const ability=type=>battleAbility(hero(),type)
const title=type=>ability(type)?.name||names[type]
const audio=(cue,el)=>{if(!muted)sound(cue,el)}
const desc=type=>({
 attack:'Deal direct damage and gain one focus.',
 guard:'Recover up to '+B.guardHeal+' HP and cut the counter by '+Math.round((1-B.guardReduction)*100)+'%. A perfect guard on a power turn grants two focus.',
 switch:'Send a teammate in to take a reduced counter.',
 tag:'Spend one focus to strike with two dragons. Your partner stays in and takes the counter.'
})[type]||ability(type)?.description||''
function effects(u){
 return [u.mark&&u.mark+' mark',u.burning&&'Burn '+u.burning.damage+' × '+u.burning.turns,u.weakened&&'Weakened × '+u.weakened.turns,u.exposed&&'Exposed +'+Math.round(100*u.exposed)+'%'].filter(Boolean).join(' · ')
}
function sync(){
 Object.assign(doc,{mode:scene?.live?'live':'sprites',phase:dialog||phase,turn:b.turn,status:b.status,player:b.p,enemy:b.e,choice:pick.type,arena})
 $('dock').hidden=phase!=='ready';$('timing').hidden=phase!=='timing';$('playing').hidden=phase!=='acting'
 $('pause').disabled=phase==='result'
}
function measure(){
 if(!scene)return
 scene.resize()
 if(phase!=='ready'&&area.width===innerWidth&&area.height===innerHeight)return
 if(board){area=board.place();return}
 const top=$('hero').getBoundingClientRect().bottom
 const edge=document.querySelector('footer').getBoundingClientRect().top
 area={top:top+(innerHeight<500?14:32),bottom:Math.max(top+56,edge-3),width:innerWidth,height:innerHeight}
}
function plate(u,after=u,isFoe=false){
 const a=d(u),id=ids.indexOf(u.id)
 const pct=Math.round(1000*u.hp/u.max)/10,end=Math.round(1000*Math.min(u.hp,after.hp)/u.max)/10
 return portrait(u,true)+'<div class="hp"><div class="name"><span aria-label="'+a.role+'" role="img">'+svg(a.role)+'</span>'+a.name+sigil(id)+'<small>'+a.element+(u.boss?' · Boss':'')+'</small></div>'+
 '<div class="bar"><u style="width:'+pct+'%"></u><i style="width:'+end+'%"></i>'+(isFoe&&u.boss?'<mark style="right:'+B.encounters.threshold*100+'%"></mark>':'')+'<b>'+u.hp+' / '+u.max+'</b></div></div>'
}
function crew(rival=false){
 const list=rival?b.enemies:b.players
 return svg(rival?'aim':'shuffle')+(rival?'Target':'Team')+'<span class="reserves">'+list.filter((u,i)=>i!==(rival?b.e:b.p)).map(u=>portrait(u)).join('')+'</span>'
}
function hud(){
 const u=hero(),v=foe(),after=forecast?.after
 $('hero').innerHTML=plate(u,after?.players[b.p])
 $('foe').innerHTML=plate(v,after?.enemies[b.e],true)
 $('team').innerHTML=crew();$('target').innerHTML=crew(true)
 $('turn').textContent='Turn '+(b.turn+(b.status==='active'?1:0))
 $('team').disabled=$('target').disabled=phase!=='ready'
 const warn=guardianState(b)
 const msg=warn?.charging?warn.name+' · '+warn.hint+' to break':power()?'Power turn · Guard +2':effects(v)
 $('alert').hidden=!msg||phase!=='ready'
 $('alert').textContent=msg
 $('feedback').hidden=true
 board?.update(b,after,msg,phase,pick.type)
}
function choose(type='attack',index){
 if(phase!=='ready')return
 const swap=type==='tag'||type==='switch'
 pick={type,...(swap?{index}:{})}
 forecast=preview(b,pick)
 const u=hero(),v=foe(),m=match(u,v),spell=ability(type)
 $('belt').innerHTML=moves.map(key=>{
   const cost=ability(key)?.cost,used=key==='ultimate'&&u.ultimateUsed
   return '<button data-move="'+key+'" class="'+(used?'used':cost>u.focus?'short':'')+'" aria-pressed="'+(key===type)+'" aria-label="'+title(key)+(used?', already used':cost?', costs '+cost+' focus':', gain focus')+'">'+icon(u.id,key)+names[key]+'<span class="cost '+(!cost?'earn':'')+'">'+(used?'✓':cost?diamond+cost:'+'+(key==='guard'&&power()?2:1))+'</span></button>'
 }).join('')
 $('info').innerHTML='<span>i</span><i>'+diamond+u.focus+'/3</i>'
 let label=title(type),sub='',go=type==='attack'?'Strike':type==='guard'?'Guard':swap?(type==='tag'?'Tag':'Switch'):'Cast'
 if(!forecast){
   const used=type==='ultimate'&&u.ultimateUsed
   sub=used?'Once per dragon':'Need '+spell.cost+' focus'
   go=used?'Used':'Locked'
 }else{
   const {damage,counter,heal,combo}=forecast
   if(swap)label=(type==='tag'?'Tag':'Send')+' · '+d(b.players[index]).name
   if(combo)label=combo
   else if(type==='attack')label=m===1?'Normal hit':advantage(m)+' hit'
   else if(type==='guard')label=power()?'Perfect Guard':'Guard'
   const ko=forecast.after.enemies[b.e].hp===0
   const lost=forecast.after.players[index??b.p].hp===0
   sub=(damage?'<span>'+(ko?'KO ':'Deal ')+damage+'</span>':'')+(heal?'<em>+'+heal+' HP</em>':'')+
    (counter?'<span class="danger">'+(lost?'KO risk ':'Take ')+counter+'</span>':'<em>No counter</em>')
 }
 $('forecast').innerHTML='<b>'+label+'</b><div>'+sub+'</div>'
 $('commit').innerHTML=go+(forecast?svg('play'):'');$('commit').disabled=!forecast
 $('commit').setAttribute('aria-label',go+' · '+title(type))
 sync();hud();measure()
}
function begin(n=arena,team=line){
 board?.cancel();dismiss();arena=n;line=[...team];b=start(arena,line);phase='ready'
 pending=step=null;queue=[];history=[];clock=elapsed=0;last=0;$('read').textContent=''
 choose()
}
function dialogBox(kind,heading,html,closable=true){
 board?.cancel();dialog=kind;sync()
 $('heading').textContent=heading;$('close').hidden=!closable
 inside.innerHTML=html
 if(!panel.open)panel.showModal()
 panel.scrollTop=0
 if(!panel.contains(document.activeElement)||document.activeElement.hidden)panel.querySelector('button:not([hidden]):not(:disabled)')?.focus({preventScroll:true})
}
function dismiss(){
 dialog='';if(panel.open)panel.close()
 last=0
 if(b)sync()
}
function leave(){
 if(dialog==='result')return
 if(dialog==='guide'){pause();return}
 if(dialog==='setup'){phase==='result'?finish():pause();return}
 dismiss()
}
$('close').onclick=leave
panel.oncancel=e=>{e.preventDefault();leave()}
function toggle(id,name,yes){
 return '<button id="'+id+'" aria-pressed="'+yes+'">'+name+' '+(yes?'on':'off')+'</button>'
}
function pause(){
 if(phase==='result')return
 sound('mute')
 dialogBox('paused',ember?'Embertail preview':formation?'Combat Lab 4.1':'Combat Lab 4.0',
   '<p><strong>'+b.stage.name+' · Turn '+(b.turn+1)+'</strong><br>'+b.stage.hint+'</p>'+
   '<div class="row"><button class="gold" id="resume">Resume</button><button id="restart">Restart</button></div>'+
   (ember?'<a href="../ember/">Back to Embertail</a>':'')+
   '<button id="setup">Choose arena &amp; team</button><hr>'+
   (formation?'<button id="guide">Dragon silhouettes</button>':'')+
   '<div class="row">'+toggle('sound','Sound',!muted)+toggle('motion','Reduce motion',reduced)+'</div>'+
   '<div class="row"><button id="renderer" '+(scene.lost?'disabled':'')+'>'+(scene.live?'Live 3D':scene.lost?'Sprites only':'Sprites')+'</button>'+toggle('speed','Fast play',fast)+'</div>'+
   (navigator.vibrate?toggle('vibration','Vibration',haptic):'')+
   (formation?'<p>Drag a move to a rival and release to attack. Drop Guard on your lead dragon. Or tap a move and a target, then confirm. Tap a teammate to switch or tag.</p><a href="../combat/">Duel view · 4.0</a>':'<a href="../formation/">Play 3 vs 3 · 4.1</a>')+
   '<p>Win by defeating all three rivals. This practice arena uses no saved progress.</p>'+
   '<a href="../cove/">Graphics Lab</a>')
 $('resume').onclick=dismiss
 $('restart').onclick=()=>begin()
 $('setup').onclick=setup
 if(board)$('guide').onclick=()=>board.guide(dialogBox,pause)
 $('sound').onclick=()=>{muted=!muted;if(muted)sound('mute');else audio('tap');pauseOptions()}
 $('motion').onclick=()=>{reduced=!reduced;pauseOptions()}
 $('speed').onclick=()=>{fast=!fast;pauseOptions()}
 if($('vibration'))$('vibration').onclick=()=>{haptic=!haptic;if(haptic)navigator.vibrate(22);pauseOptions()}
 $('renderer').onclick=async e=>{
   const btn=e.currentTarget;btn.disabled=true
   await scene.use3D(!scene.live)
   sync();if(dialog==='paused')pauseOptions()
 }
}
function pauseOptions(){
 const y=panel.scrollTop,id=document.activeElement?.id
 if(phase==='timing'){
   $('timingHint').textContent=reduced?'Tap for a steady cast or wait for auto':'Tap in the gold for a perfect cast'
   $('track').hidden=reduced
 }
 pause();panel.scrollTop=y
 if(id)$(id)?.focus({preventScroll:true})
}
function setup(){
 let selected=arena,party=[...line]
 function render(){
 dialogBox('setup','Pick your flight',
 '<p>Tap a dragon to remove it. Pick three in order, starting with your leader.</p><div class="row">'+ids.map(id=>{
   const n=party.indexOf(id)
   return '<button class="picker" aria-pressed="'+(n>=0)+'" data-id="'+id+'">'+portrait({id})+dragon(id).name+'<span>'+(n<0?'Add':n===0?'Lead':'#'+(n+1))+'</span></button>'
 }).join('')+'</div>'+
 stages.map((s,i)=>'<button class="arena" data-stage="'+i+'" aria-pressed="'+(i===selected)+'"><b>'+s.name+' <span>'+['Practice','Veteran','Expert'][i]+'</span></b><small>'+s.hint+'</small></button>').join('')+
 '<button class="gold" id="start" '+(party.length!==3?'disabled':'')+'>'+(party.length===3?'Start battle':'Pick '+(3-party.length)+' more')+'</button>')
 all('[data-id]').forEach(btn=>btn.onclick=()=>{
   const id=btn.dataset.id
   if(party.includes(id))party=party.filter(x=>x!==id)
   else{if(party.length===3)party.pop();party.push(id)}
   render()
 })
 all('[data-stage]').forEach(btn=>btn.onclick=()=>{selected=+btn.dataset.stage;render()})
 $('start').onclick=()=>begin(selected,party)
 }
 render()
}
function unit(u,attrs,summary){
 return '<button '+attrs+' class="unit" '+(!u.hp?'disabled':'')+'>'+portrait(u,true)+'<span>'+d(u).name+' · '+u.hp+' HP<small>'+summary+'</small></span></button>'
}
function allies(){
 const list=b.players
 if(!list[partner]?.hp||partner===b.p)partner=list.findIndex((u,i)=>u.hp&&i!==b.p)
 const tag=preview(b,{type:'tag',index:partner}),swap=preview(b,{type:'switch',index:partner})
 const describe=(name,f)=>'<strong>'+name+'</strong> · '+(f?['Deal '+f.damage,'take '+f.counter,f.combo].filter(Boolean).join(' · '):'Needs 1 focus')
 dialogBox('team','Choose a teammate',
   list.map((u,i)=>i===b.p?'':unit(u,'data-ally="'+i+'" aria-pressed="'+(i===partner)+'"',d(u).role+' · '+u.focus+' focus · '+advantage(match(u,foe())))).join('')+
   (swap?'<div class="inset"><p>'+describe('Switch',swap)+'</p><p>'+describe('Tag Strike',tag)+'</p></div>'+
   '<p>Switch to take a lighter hit or spend 1 focus to attack together. Confirm on the field.</p><div class="row"><button id="switch">Switch</button><button class="gold" id="tag" '+(!tag?'disabled':'')+'>Tag Strike</button></div>':'<p>Your last dragon is on the field.</p>'))
 all('button[data-ally]').forEach(el=>el.onclick=()=>{partner=+el.dataset.ally;allies()})
 if(swap)for(const t of ['switch','tag'])$(t).onclick=()=>{dismiss();choose(t,partner)}
}
function targets(){
 dialogBox('target','Choose a rival',
   b.enemies.map((u,i)=>{
     const f=u.hp&&preview(b,{type:'attack',target:i})
     return unit(u,'data-enemy="'+i+'" aria-pressed="'+(i===b.e)+'"',f?[u.boss?'Guardian':d(u).role,advantage(match(hero(),u)),'Deal '+f.damage,'take '+f.counter,effects(u)].filter(Boolean).join(' · '):'Defeated')
   }).join('')+'<p>Numbers show a basic attack. Changing targets costs no turn.</p>')
 all('button[data-enemy]').forEach(el=>el.onclick=()=>{b.e=+el.dataset.enemy;dismiss();choose(pick.type,pick.index)})
}
function details(){
 const a=hero(),v=foe(),m=match(a,v)
 const passive=u=>'<p><strong>'+d(u).name+' · '+d(u).passive.name+'</strong><br>'+passiveText(u.id)+'</p>'
 const combos=b.players.filter(u=>u.hp&&u!==a).map(u=>[u,combination(v.mark||element(a),element(u))]).filter(x=>x[1])
 const charge=guardianState(b)
 dialogBox('info',title(pick.type),'<p>'+desc(pick.type)+(pick.type==='technique'?' Leave a '+element(a)+' mark on this rival.':'')+'</p>'+
   (pick.type==='ultimate'||pick.type==='skill'?'<p>The preview shows base damage. '+(reduced?'Precision timing is off with reduced motion.':'Tap in the gold for a 22% timing boost.')+(pick.type==='ultimate'?' Once per dragon.':'')+'</p>':'')+
   '<div class="inset"><h2>'+element(a)+' vs '+element(v)+' · '+advantage(m)+'</h2><p>Focus '+a.focus+'/3 · Attack and Guard build focus. Each third exchange is a power turn.</p>'+
   (effects(v)?'<p>'+effects(v)+'</p>':'')+(charge?'<p>'+charge.name+' · Phase '+charge.phase+' · '+charge.hint+' to break the charge.</p>':'')+'</div>'+
   passive(a)+passive(v)+'<hr><h2>Elemental combos</h2><p>Use Mark, then hit that rival with a different element. Try Team → Tag Strike.</p>'+
   combos.map(([u,c])=>'<p><strong>'+d(u).name+' · '+c.name+'</strong><br>'+c.description+'</p>').join('')+
   (history.length?'<hr><h2>Recent exchanges</h2>'+history.slice(-4).reverse().map(x=>'<p>'+x+'</p>').join(''):'')+'<button id="ok">Back to battle</button>')
 $('ok').onclick=dismiss
}
function finish(){
 phase='result';sync()
 const won=b.status==='won',r=result(b)
 const survivors=b.players.filter(u=>u.hp).length
 dialogBox('result',won?'Victory!':'Defeat',
   (won?'<div class="stats">'+[1,2,3].map(i=>'<span class="'+(r.medals<i?'off':'')+'">'+sigil(0,3)+'</span>').join('')+'</div>':'')+
   '<p><strong>'+b.stage.name+' · '+b.turn+' turns · '+survivors+'/3 standing</strong></p><p>'+(won?'Bonus medals for winning in '+b.stage.target+' turns and keeping your full team.':b.stage.hint)+'</p>'+
   '<div class="row"><button id="again" class="gold">Play again</button><button id="newTeam">Arena &amp; team</button></div>'+
   (won&&arena<2?'<button id="next">Next · '+stages[arena+1].name+'</button>':'')+
   '<a href="../cove/">Graphics Lab</a>',false)
 $('again').onclick=()=>begin();$('newTeam').onclick=setup
 if($('next'))$('next').onclick=()=>begin(arena+1)
}

// The resolver runs once per forecast. A turn commits when the visible sequence ends.
function confirmMove(){
 if(phase!=='ready'||dialog||!forecast||board?.dragging)return
 if(['skill','ultimate'].includes(pick.type)){
   phase='timing';sweep=0;last=0
   center=B.precision.centers[b.turn%B.precision.centers.length]
   $('timingName').textContent=title(pick.type)
   $('timingHint').textContent=reduced?'Tap for a steady cast or wait for auto':'Tap in the gold for a perfect cast'
   $('track').style.setProperty('--center',center*100+'%')
   $('track').hidden=reduced;$('track').querySelector('strong').style.left='0'
   sync()
   draw()
 }else exchange()
}
function release(auto=false){
 if(phase!=='timing'||dialog)return
 const grade=auto||reduced?null:timingGrade(sweep,center)
 if(grade){pick.precision=grade;forecast=preview(b,pick);audio('perfect')}
 exchange()
}
function exchange(){
 const {type,index,precision}=pick
 const f=pending=forecast,a=f.after,events=a.events
 visibleHP=new Map([...b.players,...b.enemies].map(u=>[u,u.hp]))
 const old=hero(),partner=index===undefined?old:b.players[index]
 const e=foe(),hits=events.filter(ev=>ev.target==='enemy'&&ev.type!=='burn')
 const reply=events.find(ev=>ev.target==='player'&&ev.type==='hit')
 const broke=events.some(ev=>ev.text==='BREAK')
 const aid=(a.traitEvents||[]).filter(t=>t.heal&&!t.rival)
 const ownHeal=f.heal-aid.reduce((sum,t)=>sum+t.heal,0)
 const detail=[precision&&precision.toUpperCase(),f.combo,...f.traits,...aid.map(t=>dragon(t.recipient).name+' +'+t.heal),broke&&'BREAK'].filter(Boolean).join(' · ')
 const add=(kind,name,u=old,opts={})=>queue.push({kind,name,detail,hero:u,foe:e,side:0,...opts})
 const isKO=!a.enemies[b.e].hp
 const partnerName=d(partner).name
 const out=type==='tag'&&hits.length>1?e.hp-hits[0].hp:f.damage
 if(type!=='switch'){
   add(type,title(type),old,{damage:out,ko:isKO&&out===f.damage,heal:type==='tag'?0:ownHeal})
 }
 if(type==='tag'||type==='switch'){
   add('switch',partnerName+' joins',old,{next:partner,damage:type==='switch'?f.damage:0,ko:type==='switch'&&isKO})
   if(hits.length>1)add('tag',partnerName+' · Tag Strike',partner,{damage:f.damage-out,ko:isKO,heal:ownHeal})
 }
 if(reply){
   const caster=b.enemies[reply.caster??b.e]
   add(reply.guardian||power()?'power':'counter',reply.guardian||(power()?'Power strike':'Counter'),partner,
    {side:1,foe:caster,damage:f.counter,ko:!a.players[index??b.p].hp,heal:reply.restored||0,
      detail:[d(caster).name,...f.traits].join(' · ')})
 }
 history.push([title(type),'Deal '+f.damage,'take '+f.counter,detail].filter(Boolean).join(' · '))
 $('read').textContent=history.at(-1)
 phase='acting';sync();hud();last=0;nextStep()
}
function stepHUD(s){
 // Keep damage visible across tag partners, swaps and the subsequent counter.
 const units=[s.next&&s.p>=.5?s.next:s.hero,s.foe]
 units.forEach((unit,i)=>{
   const u={...unit,hp:visibleHP.get(unit)}
   $(i?'foe':'hero').innerHTML=plate(u,u,!!i)
 })
}
function nextStep(){
 step=queue.shift()
 if(!step){
   b=pending.after;pending=null;forecast=null
   if(b.status!=='active'){hud();audio(b.status==='won'?'win':'lose');finish()}
   else{phase='ready';choose()}
   return
 }
 elapsed=0
 step.duration=reduced?470:({ultimate:1600,skill:1140,switch:540,tag:750,guard:670,counter:720,power:990,technique:970,attack:830})[step.kind]
 step.delay=reduced?0:step.kind==='ultimate'?125:step.kind==='switch'?0:52
 $('playing').innerHTML='<b>'+step.name+'</b><small>'+(step.detail||(step.side?'Rival turn':'Your turn'))+'</small>'
 const {kind,hero:u,foe:v}=step
 step.element=element(step.side?v:u)
 audio(['ultimate','guard','power','switch'].includes(kind)?kind:'cast',step.element)
 step.p=0;stepHUD(step)
}
function animate(dt){
 const s=step
 elapsed+=dt*(fast?1.65:1)
 const strike=.62*s.duration
 if(elapsed>=strike&&!s.fired){
   s.fired=true;elapsed=strike
   if(s.kind!=='switch'&&s.kind!=='guard'){
     audio('hit',s.element)
     if(haptic&&!reduced)navigator.vibrate?.(s.kind==='ultimate'?55:18)
   }
   const victim=s.side?s.hero:s.foe,actor=s.side?s.foe:s.hero
   if(s.damage)visibleHP.set(victim,Math.max(0,visibleHP.get(victim)-s.damage))
   if(s.heal)visibleHP.set(actor,Math.min(actor.max,visibleHP.get(actor)+s.heal))
   s.p=.62
   stepHUD(s)
 }
 if(elapsed>=s.duration+s.delay){nextStep();return}
 s.p=elapsed<strike?elapsed/s.duration:Math.max(.62,(elapsed-s.delay)/s.duration)
}
function draw(){
 const u=step?(step.next&&step.p>=.5?step.next:step.hero):hero()
 scene.draw({hero:u.id,foe:(step?.foe||foe()).id,clock,action:step,reduced,area,arena,
   formation:board?.actors(b,step,visibleHP)})
}
function loop(now){
 const dt=last?Math.max(0,now-last):0;last=now
 if(!dialog&&!document.hidden){
   clock+=Math.min(150,dt)/1000
   if(phase==='timing'){
     // Hold the arena still behind the meter. A delayed frame must not skip the gold zone.
     sweep=Math.min(1,sweep+Math.min(dt,65)/B.precision.sweepMs)
     $('track').querySelector('strong').style.left='calc('+(sweep*100)+'% - 2px)'
     if(sweep>=1)release(true)
   }else if(phase==='acting')animate(Math.min(160,dt))
   if(phase!=='timing')draw()
 }
 requestAnimationFrame(loop)
}
$('belt').onclick=e=>{const btn=e.target.closest('[data-move]');if(btn)choose(btn.dataset.move)}
$('team').onclick=()=>{partner=-1;allies()}
$('target').onclick=targets
$('info').onclick=details
$('commit').onclick=confirmMove
$('strikeNow').onclick=()=>release(false)
$('pause').onclick=pause
document.addEventListener('click',e=>{if(e.target.closest('button')&&!muted)audio('tap')},true)
document.addEventListener('keydown',e=>{
 if(e.repeat||dialog||phase==='loading')return
 if(board?.dragging){if(e.key==='Escape')board.cancel();return}
 if(e.key==='Escape')pause()
 else if(phase==='ready'&&/^[1-5]$/.test(e.key))choose(moves[+e.key-1])
 else if(e.code==='Space'&&phase==='timing'){e.preventDefault();release()}
})
document.addEventListener('visibilitychange',()=>{
 last=0
 if(document.hidden)board?.cancel()
 if(document.hidden&&!dialog&&['timing','acting'].includes(phase))pause()
})
window.addEventListener('pagehide',e=>{if(!e.persisted)scene?.dispose()})
window.addEventListener('resize',()=>{if(scene){board?.cancel();measure();draw()}})
async function boot(){
 if(formation){
   const {field}=await import('../formation/board.mjs')
   board=field({
     ready:()=>phase==='ready'&&!dialog,
     current:()=>({...pick,target:b.e}),
     select:({type,index,target})=>{b.e=target;choose(type,index);return !!forecast},
     team:i=>{partner=i;allies()},details,commit:confirmMove,dragon,sigil,ids
   })
 }
 scene=await scenery(()=>{
   doc.mode='sprites'
   if(scene&&b){$('read').textContent='3D unavailable. Switched to sprites.';if(dialog==='paused')pauseOptions()}
 },formation,ember)
 begin()
 new ResizeObserver(()=>{if(phase==='ready')measure()}).observe($('dock'))
 draw()
 $('loading').hidden=true;document.querySelector('main').inert=false;doc.ready='true'
 requestAnimationFrame(loop)
 if('serviceWorker' in navigator){
   const sw=navigator.serviceWorker
   if(ember){
     const worker=new URL('./sw.js',location.href).href
     const warm=()=>{if(sw.controller?.scriptURL===worker)sw.controller.postMessage('cache-ember')}
     sw.addEventListener('message',event=>{
       if(event.data==='ember-cached')doc.emberCache='ready'
     })
     sw.addEventListener('controllerchange',warm)
     warm()
   }
   sw.register('./sw.js').catch(()=>{$('read').textContent='Offline cache unavailable.'})
 }
}
boot().catch(error=>{
 console.error(error)
 $('loading').innerHTML='<button>Retry loading the arena</button>'
 $('loading').onclick=()=>location.reload()
})
