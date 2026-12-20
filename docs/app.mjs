import {visitWilds} from './adventure.mjs'
import {visitCay} from './starfall.mjs'
import {mountLeague,portal} from './league.mjs'
import {ages,growthTrack,growthBonus,masterObjective} from './progression.mjs'
import {migrateGrowth,masterOpen,masterGoal,claimMaster,victoryFood} from './game.mjs'
import {passiveText} from './identity.mjs'
import {identityPanel,roleGlyph,roleBadge,roleLabel} from './identity-view.mjs'
import {catalog,newSpecies} from './codex.mjs'
import {openCollection,discovery} from './collection.mjs'
import {journey,rememberBond} from './journey.mjs'
import {journeyButton,openJournal} from './journal.mjs'
import {recordWeek} from './keeper-week.mjs'
import {academyOpen,academyPlan,battleAbility,applyAcademy,claimLesson} from './game.mjs'
import {lessonHint,startLesson} from './lessons.mjs'
import {openAcademy,lessonResult} from './academy.mjs'
import {abilityButton,abilityPanel,abilityGuide,forecastMove,shortEffect} from './abilities.mjs'
import {abilityCast} from './ability-fx.mjs'
import {applyMastery,guardHealing,mastery,personalStats} from './game.mjs'
import {openSkills,skillButton,skillGuide} from './mastery.mjs'
import {openSanctuary} from './sanctuary.mjs'
import {genes,rename,startWild,mutationOdds,wildOdds,wildRewardReady} from './game.mjs'
import {chargeSkill,clearCast,reducedMotion} from './precision.mjs'
import {guardianState} from './game.mjs'
import {guardianStrip,guardianGuide,guardianHint,guardianCast} from './guardians.mjs'
import {cast} from './spells.mjs'
import {tides} from './atlas.mjs'
import {FARM,capacity,residents,isHabitat,moveIn,fits,serving,feed,cropStatus,harvest,farmAt} from './care.mjs'
import {town} from './town.mjs'
import {initialize} from './land.mjs'
import {traits,tiers} from './traits.mjs'
import {sb,api,leaderboard,loadProgress,writeProgress} from './cloud.mjs';
import {BALANCE as B,dragon,dayKey,DAILY_TEAM,dailyStage,createBattle,act,result,newSave,unlocked,claim,multiplier,startPair,nestJobs,hatch,ageAt} from './game.mjs';
import {drawDragon,drawLandscape} from './art.mjs';
const app=document.querySelector('#app'), KEY='vindfarerne-save-1';
const readLocal=k=>{try{let v=JSON.parse(localStorage.getItem(k));return v?.version===1?migrateGrowth(v):newSave()}catch{return newSave()}};
let s=readLocal(KEY),account=null,revision=null,cloudReady=false,cloudStatus='Play as a guest or sign in',syncTimer,syncing=false,dirty=false,conflict=false;
const localKey=()=>account?KEY+':'+account.id:KEY;
// Do not start a guest's league clock while restoring a signed-in session.
let sessionPending=true,leaguePending=false
function cacheOnly(){try{localStorage.setItem(localKey(),JSON.stringify(s));if(account)localStorage.setItem(localKey()+':sync',JSON.stringify({revision,dirty:dirty||syncing,conflict}));return true}catch{return false}}
async function syncCloud(){if(!account||!cloudReady||!navigator.onLine||syncing||conflict||!dirty)return;
 let user=account.id,snapshot=JSON.parse(JSON.stringify(s));syncing=true;dirty=false;
 try{let next=await writeProgress(user,snapshot,revision);if(account?.id!==user)return;if(next===null){conflict=true;dirty=true;cloudStatus='Another device has a newer save. Load it from Account.'}else{revision=next;cloudStatus='Saved to cloud'}}
 catch(e){if(account?.id===user){dirty=true;cloudStatus='Saved on this device. Cloud unavailable.'}}
 finally{syncing=false;cacheOnly();if(dirty&&!conflict&&account?.id===user)syncTimer=setTimeout(syncCloud,15000);if(view==='online'&&!document.activeElement?.matches('input'))render()}}
async function connectAccount(user){
 const first=sessionPending
 sessionPending=false
 if(account?.id===user?.id){if(first&&(view==='league'||view==='world'))render();return}
 clearTimeout(syncTimer);cacheOnly();account=user||null;leaguePending=!!account;revision=null;cloudReady=false;dirty=false;conflict=false;
 if(!account){s=readLocal(KEY);cloudStatus='Play as a guest or sign in';render();return}
 let uid=account.id,hasCache=localStorage.getItem(localKey())!==null;
 s=hasCache?readLocal(localKey()):readLocal(KEY);
 try{let meta=JSON.parse(localStorage.getItem(localKey()+':sync'));if(meta){revision=meta.revision;dirty=!!meta.dirty;conflict=!!meta.conflict}}catch{}
 cloudStatus='Loading cloud save …';render();
 try{let row=await loadProgress(uid);if(account?.id!==uid)return;
 if(row){if(dirty){if(revision!==row.revision){conflict=true;cloudStatus='Local save kept. Cloud progress differs.'}else cloudStatus='Syncing local changes'}else{revision=row.revision;s=migrateGrowth(row.save);cloudStatus='Saved to cloud'}}else{revision=null;cloudStatus='Copying progress to your account';dirty=true}cacheOnly();
 cloudReady=true;await syncCloud()}catch(e){if(account?.id===uid)cloudStatus='Cloud unavailable. Your local save is safe.'}
 if(account?.id!==uid)return
 leaguePending=false
 if(view!=='battle')render();
}
async function loadCloud(){if(!account)return;try{let row=await loadProgress(account.id);if(row){s=migrateGrowth(row.save);revision=row.revision}else revision=null;conflict=false;dirty=!row;cloudReady=true;cacheOnly();cloudStatus='Cloud save loaded';await syncCloud();closeModal();render();toast('Cloud save loaded')}catch(e){toast(e.message)}}
function accountDialog(){if(view==='battle')return;
 if(account){modal('<h2>Account</h2><p>'+safe(account.email||'Signed in')+'</p><p>'+safe(cloudStatus)+'</p><div class="stack">'+btn('Sync now','sync','primary')+btn('Load cloud save and replace local progress','loadcloud','ghost')+btn('Sign out','logout','ghost')+btn('Close','close','ghost')+'</div>');return}
 modal('<h2>Player account</h2><p>Sign in for cloud saves and rankings. You can also play as a guest.</p><div class="stack"><label for="email">Email</label><input id="email" type="email" autocomplete="email" placeholder="Your email"><label for="password">Password</label><input id="password" type="password" minlength="8" autocomplete="current-password" placeholder="At least 8 characters">'+btn('Sign in','login','primary')+btn('Create account','signup')+btn('Continue as guest','close','ghost')+'</div>')}
async function authAction(signup){let email=document.querySelector('#email')?.value.trim(),password=document.querySelector('#password')?.value;if(!email||!password||password.length<8){toast('Enter an email and a password of at least 8 characters.');return}
 try{let reply=signup?await sb.auth.signUp({email,password,options:{emailRedirectTo:'https://fontenehuset-sarpsborg.github.io/drageoyene/'}}):await sb.auth.signInWithPassword({email,password});
 if(reply.error)throw reply.error;
 if(reply.data.session){closeModal();await connectAccount(reply.data.user);toast('Signed in!')}else{closeModal();toast('Check your email to confirm your account.')}}
 catch(e){toast(e.message)}
}
let foodEarned=0,masterMap=false
let view='home',battle=null,stageIndex=0,mode='campaign',paused=false,done=false,earned=0,unlockedNow=[],audio,installPrompt,toastTimer,board=[],online=!!navigator.onLine,boardStatus='',submission='',battleDate='';
const sigil=type=>'<i aria-hidden="true" class="sigil '+type+'"></i>'
function safe(t){return String(t??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))}
function save(){if(account){dirty=true;clearTimeout(syncTimer);syncTimer=setTimeout(syncCloud,1200)}return cacheOnly()}
function toast(t){let el=document.querySelector('#toast');el.textContent=t;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2800)}
function sound(kind='click'){if(s.muted)return;try{audio??=new (window.AudioContext||window.webkitAudioContext)();audio.resume();const now=audio.currentTime;let freqs=kind==='warning'?[294,220,147]:kind==='break'?[660,880,1320]:kind==='win'?[330,440,550,660]:kind==='hit'?[180,90]:kind==='skill'?[380,220,580]:[460];freqs.forEach((f,i)=>{let o=audio.createOscillator(),g=audio.createGain();o.type=kind==='hit'?'triangle':'sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,now+i*.08);g.gain.exponentialRampToValueAtTime(.075,now+i*.08+.012);g.gain.exponentialRampToValueAtTime(.0001,now+i*.08+.17);o.connect(g).connect(audio.destination);o.start(now+i*.08);o.stop(now+i*.08+.18)})}catch{}}
const medal=n=>'★'.repeat(n||0)+'☆'.repeat(3-(n||0));
const count=()=>Object.keys(s.clears).length;
const next=()=>B.stages.findIndex((_,i)=>!s.clears[i]);
const title=t=>'<div class="section-head"><h2>'+t+'</h2></div>';
const btn=(label,action,cls='',disabled=false)=>'<button class="'+cls+'" data-action="'+action+'" '+(disabled?'disabled':'')+'>'+label+'</button>';
const elem=d=>'<span class="tag element-'+d.element+'">'+sigil(d.element)+' '+d.element+'</span>';

let wild=false
const profile=id=>genes(s,id)
const nameOf=id=>{
 const g=profile(id)
 return safe(g.name)+(g.mode==='wild'&&g.name===dragon(id).name?' #'+id.split('~')[1]:'')
}
const geneticsFor=(id,specialization=mastery(s,id).specialization)=>{
 const g=profile(id)
 return g.mode==='wild'?{species:g.species,tier:g.tier,mutations:g.mutations,hue:g.hue,ink:g.ink,specialization}:specialization?{specialization}:undefined
}
function dragonArt(id,age=ageAt(s.levels[id]),look=s.looks?.[id]||0,specialization=mastery(s,id).specialization){
 const g=geneticsFor(id,age===2?specialization:null)
 return '<canvas data-age="'+age+'" data-look="'+look+'" data-dragon="'+(g?.species||id)+'" '+(g?'data-genes="'+safe(JSON.stringify(g))+'"':'')+' aria-label="Portrait of '+nameOf(id)+'"></canvas>'
}
const grade=t=>'<span class="grade g'+t+'">'+'✦'.repeat(t+1)+' '+tiers[t]+'</span>'
const badge=id=>grade(profile(id).tier)
function wildEgg(element,tier){
 return '<i aria-hidden="true" class="shell geneEgg g'+tier+'" style="background-position:'+B.elements.indexOf(element)*100/3+'% '+tier*25+'%"></i>'
}
function eggBook(){
 const shells=new Map()
 for(const id of s.hatched||[]){
   const d=dragon(id)
   if(!d)continue
   const key=d.element+profile(id).tier
   if(!shells.has(key))shells.set(key,id)
 }
 const grid=B.elements.map(element=>'<b>'+element+'</b><div class="odds">'+tiers.map((tier,i)=>{
   const id=shells.get(element+i)
   return id?btn(wildEgg(element,i)+'<small>'+tier+'</small>','genes:'+id,'foundEgg g'+i):
     '<div class="hiddenEgg">'+wildEgg(element,i)+'<small>'+tier+'</small></div>'
 }).join('')+'</div>').join('')
 return '<details class="eggBook"><summary>Egg Book · '+shells.size+' / '+B.elements.length*tiers.length+'</summary><small>Hatch eggs to reveal their shells. Tap a discovery to meet the first dragon you hatched from it.</small>'+grid+'</details>'
}
function geneCard(id,page=0){
 const roster=unlocked(s)
 if(!roster.some(d=>d.id===id))return
 const g=profile(id),d=dragon(id),family=g.parents||[]
 const relative=key=>btn(dragonArt(key)+'<span>'+nameOf(key)+'<small>'+safe(key)+'</small></span>','genes:'+key,'relation small')
 const kids=roster.filter(x=>profile(x.id).parents?.includes(id)).reverse()
 const children=rosterPage(kids,page,10,'childrenPage:'+id)
 modal('<div class="geneCard g'+g.tier+'"><div class="row spread"><h2>Dragon Genetics</h2>'+btn('Close','close','small')+'</div>'+
 '<div class="geneProfile"><div>'+btn(dragonArt(id),'inspect:'+id,'inspectGene')+badge(id)+'</div><div><b>'+d.name+' · '+d.element+'</b><small>'+safe(id)+' · '+ages[ageAt(s.levels[id])]+' · '+homeName(s.homes[id]??-1)+'</small>'+
 '<div class="nameRow"><input id="petName" maxlength="20" aria-label="Dragon name" value="'+safe(g.name)+'">'+btn('Save','rename:'+id,'small')+'</div>'+
 '<small>Campaign bonus · +'+g.hpBonus+' HP · +'+g.atkBonus+' ATK</small></div></div>'+
 btn('Family Tree','lineage:'+id,'small openLineage')+'<div class="geneStrip">'+(g.mutations.length?g.mutations.map(x=>'<b>'+safe(x)+'</b>').join(''):'<small>No mutations</small>')+'</div>'+
 '<details class="stageAlbum"><summary>Evolution · '+ages[ageAt(s.levels[id])]+'</summary><div>'+ages.map((title,n)=>btn(dragonArt(id,n)+'<strong>'+title+'</strong><small>Lv. '+B.growth[n]+(n===ageAt(s.levels[id])?' · Now':n>ageAt(s.levels[id])?' · Preview':' · ✓')+'</small>','stageInspect:'+id+':'+n,'small '+(n===ageAt(s.levels[id])?'currentStage':''))).join('')+'</div></details>'+
 (family.length?'<h3>Parents</h3><div class="kin">'+family.map(relative).join('')+'</div>':'<small>Founder · No recorded parents</small>')+
 (kids.length?'<h3>Offspring</h3>'+children.controls+'<div class="kin">'+children.items.map(x=>relative(x.id)).join('')+'</div>':'')+
 '<div class="row editOptions">'+btn('Sanctuary','sanctuary:'+id,'small')+btn('Feed & move','care:'+id,'small')+btn('Breed','breedWith:'+id,'primary small')+btn('Dragon Book','view:dragons','small')+'</div></div>')
 paint()
}
function wildPanel(){
 const complete=pair.length===2,ready=wildRewardReady(s)
 const parents=rosterPage(unlocked(s),parentPage,12,'parentPage')
 const selected=parents.controls&&pair.length?'<small style="overflow-wrap:anywhere">Selected · '+pair.map(nameOf).join(' + ')+'</small>':''
 const tiles=parents.items.map(d=>btn(dragonArt(d.id)+'<span>'+nameOf(d.id)+'</span><small>'+tiers[profile(d.id).tier]+'</small>','parent:'+d.id,'parentTile '+(pair.includes(d.id)?'chosen':''))).join('')
 const info='<small>'+(ready?'36 stars earned · Guaranteed Legendary':(s.wildMiss||0)>=B.genetics.guaranteeAt-1?'Guaranteed Legendary this time':'Legendary guaranteed within '+(B.genetics.guaranteeAt-(s.wildMiss||0))+' Wild pairings')+'</small>'
 let preview=''
 if(complete){
   const [a,b]=pair.map(dragon),odds=wildOdds(s,pair)
   const mutations=Object.entries(mutationOdds(s,pair)).map(([k,v])=>'<span>'+safe(k)+' <b>'+v+'%</b></span>').join('')
   const species=profile(a.id).species===profile(b.id).species?a.name+' 100%':a.name+' 50% · '+b.name+' 50%'
   preview='<div class="genForecast"><b>'+species+'</b><div class="odds">'+odds.map((value,i)=>'<div class="g'+i+'">'+'<div class="eggPair">'+wildEgg(a.element,i)+(a.element===b.element?'':wildEgg(b.element,i))+'</div><small>'+tiers[i]+'</small><strong>'+Number(value.toFixed(3))+'%</strong></div>').join('')+'</div>'+
     '<div class="row spread"><span>30 min + 30 min · <span class="forecast">'+atTime(Date.now()+B.phaseMs*2)+'</span></span>'+btn('Breed free','mateWild','primary small')+'</div>'+
     '<details><summary>Mutations & inheritance</summary><div class="mutationOdds">'+mutations+'</div><small>Each trait rolls separately. A parent with a mutation adds 25 percentage points to its chance. The egg reveals the primary element and rarity after breeding.</small></details></div>'
 }
 return '<div class="wildPanel">'+info+(complete?'':'<small>Pick two different individuals. Each has an equal chance to pass on its species.</small>')+
   '<div>'+parents.controls+selected+'<div class="parents">'+tiles+'</div></div>'+preview+'<details><summary>Legendary progress</summary><small>Each miss adds one percentage point to the Legendary chance. A Legendary resets the counter. Collect all 36 campaign stars for one guaranteed Legendary.'+(s.wildRewardUsed?' Star reward used.':'')+' Wild bonuses never apply to PvP or Daily.</small></details></div>'
}
const foodIcon='<i class="berry" aria-hidden="true"></i>'
const homeName=i=>i<0?'Nursery':B.land.goods[s.sites[i].t][0]+' #'+s.sites.slice(0,i+1).filter(p=>p?.t===s.sites[i].t).length
function care(id){
 if(!unlocked(s).some(d=>d.id===id))return
 const d=dragon(id),v=serving(s,id),home=s.homes[id]??-1
 const choices=s.sites.map((p,i)=>!p||p.stored||!isHabitat(p)||B.elements[p.t-1]!==d.element||home===i?'':btn('Move to '+homeName(i)+' · '+residents(s,i).length+'/'+capacity(p),'homeFor:'+id+':'+i,'small',!fits(s,id,i))).join('')
 const {hp,atk}=personalStats(s,id)
 modal('<div class="care"><div class="row spread"><h2>'+nameOf(id)+'</h2>'+btn('Close','close','small')+'</div><div class="feedGrid"><div class="feedPortrait">'+dragonArt(id)+'<b>'+ages[ageAt(v.level)]+' · Lv. '+v.level+' · '+d.element+'</b><small>'+hp+' HP · '+atk+' ATK</small></div><div><strong>'+foodIcon+s.food+' food</strong>'+
 (v.max?'<p class="gold">All levels complete</p>':'<div class="servings">'+Array.from({length:B.care.meals},(_,n)=>'<i class="'+(n<v.done?'fed':'')+'"></i>').join('')+'</div><small>'+v.done+' / '+B.care.meals+' meals · '+(ageAt(v.level+1)!==ageAt(v.level)?ages[ageAt(v.level+1)]:'Next level')+' +'+d.hpStep+' HP, +'+d.atkStep+' ATK'+growthBonus(v.level+1)+'</small><div class="row editOptions">'+btn('Feed · '+v.price,'meal:'+id,'primary small',s.food<v.price)+(v.left>1?btn('Level up · '+v.total,'finishMeal:'+id,'small',s.food<v.total):'')+'</div>')+
 (!v.max&&s.food<v.total?'<small>Need '+(v.total-s.food)+' more food. Win battles or harvest a farm.</small>':'')+
 '</div></div>'+growthTrack(s,id)+'<div class="row editOptions"><b>Home · '+homeName(home)+'</b>'+choices+(home!==-1?btn('Move to Nursery','homeFor:'+id+':-1','small'):'')+'</div>'+
 (home===-1&&!choices?'<small>Build or upgrade a '+d.element+' habitat. Nursery dragons can still eat, breed and battle.</small>':'')+
 '<div class="row editOptions">'+skillButton(s,id,btn)+academyEntry(id)+btn('Genes','genes:'+id,'small')+btn('Farms','pantry','small')+btn('Dragon Book','view:dragons','small')+'</div></div>')
 paint()
}
function pantry(){
 const rows=s.sites.map((p,i)=>farmAt(s,i)?{p,i}:null).filter(Boolean)
 modal('<div class="pantry"><div class="row spread"><h2>'+foodIcon+s.food+' food</h2>'+btn('Close','close','small')+'</div><p>Win battles for food. Harder stages and first clears give more. Crops never spoil.</p>'+
 '<div class="stack">'+rows.map(({p,i})=>btn(homeName(i)+' · Lv. '+p.l+' · <span data-harvest="'+i+'">'+cropStatus(p)+'</span>','visitFarm:'+i,'small')).join('')+
 (rows.some(({p})=>p.crop)?btn('Harvest all ready crops','gather','primary small'):'')+
 btn('Open shop · '+rows.length+' active farms','openFarms','small')+btn('Feed dragons','view:dragons','small')+'</div></div>')
}
function refreshFarmLabels(){
 for(const span of document.querySelectorAll('[data-harvest]')){
   const p=farmAt(s,+span.dataset.harvest)
   if(p)span.textContent=cropStatus(p)
 }
}
setInterval(refreshFarmLabels,1000)
function islandCommand(command){
 closeModal()
 if(view!=='home'){view='home';render();scrollTo(0,0)}
 unmount.command(command)
}
function visibleDragons(){
 const ids=[...new Set([...s.team,...unlocked(s).map(d=>d.id).filter(id=>s.homes[id]>=0)])]
 return ids.map(id=>({...dragon(id),species:profile(id).species,genes:geneticsFor(id),age:ageAt(s.levels[id]),look:s.looks?.[id]||0,habitat:s.homes[id]??-1,level:s.levels[id]||1}))
}
const emblem=n=>'<i aria-hidden="true" class="emblem" style="--x:'+((n%4)*100/3)+'%;--y:'+(Math.floor(n/4)*100/3)+'%"></i>'
const tally=n=>n<10000?n:n<1000000?Math.floor(n/1000)+'k':Math.floor(n/1000000)+'m'
function header(){
 const onMaster=view==='map'&&masterMap&&masterOpen(s,0)
 const stars=Object.values(onMaster?s.masterClears||{}:s.clears).reduce((n,x)=>n+(x.medals||0),0)
 return '<header class="top skyBar"><div class="brand"><div class="captain">'+dragonArt(s.team[0])+'</div><div><div class="brand-name">Dragon Isles</div><div class="subtitle">WINDFARERS</div></div></div>'+
 '<div class="stats"><span class="pill currency" aria-label="'+s.coins+' coins">'+emblem(9)+tally(s.coins)+'</span>'+
 '<button class="pill foodHud" data-action="pantry" aria-label="Pantry, '+s.food+' food">'+emblem(10)+tally(s.food)+'</button>'+
 '<span class="pill progressStars" aria-label="'+(onMaster?'Master ':'Story ')+stars+' of 36 stars">'+emblem(11)+stars+'/36</span>'+
 '<button class="userKey" data-action="account" aria-label="Player account">'+emblem(12)+'<span>'+(account?'Account':'Sign in')+'</span></button>'+
 '<button class="speaker '+(s.muted?'silent':'')+'" data-action="sound" aria-label="'+(s.muted?'Turn on sound':'Mute sound')+'">'+emblem(13)+'</button></div></header>'
}
function nav(){
 return '<nav class="nav voyage" aria-label="Main">'+[['home','Island'],['map','Map'],['dragons','Dragons'],['duel','Arena'],['online','Daily']].map(([id,name],n)=>
 '<button data-action="view:'+id+'" '+(view===id?'aria-current="page" class="active"':'')+'>'+emblem(n)+'<span>'+name+'</span></button>').join('')+'</nav>'
}
function evolve(id,stage,replay=false){
 const host=document.querySelector(replay?'.specimen':'.care')
 if(!host||host.querySelector('.evolution')||stage<1||stage>2)return
 clearTimeout(toastTimer);document.querySelector('#toast').classList.remove('show')
 const d=dragon(id),g=profile(id)
 const el=document.createElement('div')
 el.className='evolution g'+g.tier
 el.style.setProperty('--light',d.accent)
 el.style.setProperty('--tone',d.color)
 el.style.setProperty('--duration',B.evolutionMs+'ms')
 el.setAttribute('role','status')
 const details=g.mutations.filter(m=>['Special horns','Unique wings','Rare markings','Elemental aura','Prismatic'].includes(m))
 const change=details.length?details.map(safe).join(' · '):stage===1?'Wings unfurl · Crest grows':'Full wingspan · Mature crest'
 el.innerHTML='<div class="evoLabel">'+(replay?'Evolution replay':'Evolution · Level '+s.levels[id])+'</div>'+
 '<div class="evoStage"><div class="evoHalo"></div><div class="evoOld">'+dragonArt(id,stage-1)+'</div><div class="evoNew">'+dragonArt(id,stage)+'</div>'+
 Array.from({length:18},(_,i)=>'<i style="--angle:'+i*20+'deg;--reach:'+(46+i%4*10)+'px"></i>').join('')+'</div>'+
 '<div class="evoTitle">'+ages[stage-1]+' → <strong>'+ages[stage]+'</strong></div>'+
 '<small>'+change+'</small><div class="evoFoot">'+(replay?badge(id):'<b>+'+d.hpStep+' HP　+'+d.atkStep+' ATK'+growthBonus(s.levels[id])+'</b>')+btn(matchMedia('(prefers-reduced-motion: reduce)').matches?'Continue':'Skip','skipEvolution','small')+'</div>'
 host.append(el)
 host.closest('.modal').scrollTop=0
 const canvases=el.querySelectorAll('canvas')
 canvases[1].dataset.pose='reveal'
 for(const c of canvases)drawDragon(c,c.dataset.dragon)
 el.querySelector('button').focus({preventScroll:true})
 setTimeout(()=>el.remove(),B.evolutionMs)
}
function inspect(id,look=s.looks?.[id]||0,age=ageAt(s.levels[id])){
 const d=dragon(id),g=profile(id),tier=g.tier,[,mark,palette]=traits[g.species],ornament=g.mode==="wild"?null:traits[id][12]
 const owns=unlocked(s).some(x=>x.id===id),l=s.levels[id]||1
 const appearances=['Original',mark,palette]
 const training=academyPlan(s,id).build,spec=battleAbility({id,training},'skill')
 modal('<div class="specimen g'+tier+'"><div class="row spread"><h2>'+nameOf(id)+'</h2>'+badge(id)+'</div>'+
 '<div class="displayPet">'+dragonArt(id,age,look)+'</div>'+
 '<div class="growthTabs">'+ages.map((label,n)=>btn(label+' · '+B.growth[n],'age:'+id+':'+n,'small '+(age===n?'selected':''))).join('')+'</div>'+
 '<div class="moves">'+['Idle','Flight','Strike'].map((label,i)=>btn(label,'pose:'+label.toLowerCase(),'small '+(!i?'selected':''))).join('')+'</div>'+
 '<p>'+elem(d)+' · '+(age!==ageAt(l)?'Preview · ':'')+'Lv. '+l+' · '+personalStats(s,d.id).hp+' HP · '+personalStats(s,d.id).atk+' ATK</p>'+
 (owns?growthTrack(s,id):'')+(id==='ember'?'<a class="labLink" href="./lab/">Graphics Lab · Explore in 3D</a>':'')+identityPanel(id)+(d.lore?'<p class="lore">'+d.lore+'</p>':'')+'<div class="abilityNote"><b>'+spec.name+' · '+spec.kind+'</b><br>'+spec.description+'</div>'+(ornament?'<small>'+ornament+'</small>':'')+
 abilityGuide(id,training)+(owns?skillButton(s,id,btn)+academyEntry(id):'')+(owns&&age>0&&age<=ageAt(l)?btn('Replay evolution','evoReplay:'+id+':'+age,'small replayEvolution'):'')+
 '<div class="eyebrow">Appearance</div><div class="looks">'+appearances.map((label,i)=>btn(label,'preview:'+id+':'+i,'small '+(look===i?'selected':''))).join('')+'</div>'+
 '<p class="muted">Looks are cosmetic. Genetic bonuses and skills apply in the campaign and trials.</p><div class="row spread">'+btn('Close','close')+
 (owns?btn(look===(s.looks?.[id]||0)?'Equipped':'Equip look','equip:'+id+':'+look,'primary',look===(s.looks?.[id]||0)):'<small>Unlock to equip</small>')+'</div></div>')
 paint()
}
let bookFilter='All',bookPage=0,parentPage=0
// Slice before constructing portrait canvases, even when thousands of dragons share one parent.
function rosterPage(list,index,size,action){
 const last=Math.max(0,Math.ceil(list.length/size)-1)
 const page=Math.min(last,Math.max(0,index))
 const link=(label,n)=>btn(label,action+':'+n,'small',n<0||n>last||n===page)
 const controls=last?'<div class="row spread" style="margin:6px auto;gap:4px;max-width:360px">'+
   link('«',0)+link('Prev',page-1)+'<small aria-live="polite">'+(page+1)+' / '+(last+1)+'</small>'+link('Next',page+1)+link('»',last)+'</div>':''
 return {items:list.slice(page*size,(page+1)*size),controls}
}
function completedSet(d){
 const family=catalog(s).families.find(f=>f.ready&&f.members.includes(d.id))
 return family?btn(emblem(4)+family.name+' complete ›','codexFamily:'+family.id,'small claimLink'):''
}
function visitCollection(initial){
 const owner=s
 openCollection(s,{btn,emblem,sigil,dragonArt,nameOf,modal:html=>{modal(html);app.inert=true},paint,sound,commit:(apply,f)=>{
   if(owner!==s||!apply()){closeModal();toast('Reopen the Collection to refresh.');return false}
   save();render();sound('win')
   queueMicrotask(()=>toast(f.name+' · +'+f.coins+' coins · +'+f.food+' food'))
   return true
 }},initial)
}
function collection(){
 const book=catalog(s),prizes=book.families.filter(f=>f.ready).length
 const roster=unlocked(s),u=roster.map(d=>d.id),owned=new Set(u)
 const wilds=roster.filter(d=>d.id.includes('~')).reverse()
 const ready=new Set(u.filter(id=>mastery(s,id).free))
 if(bookFilter==='Unspent'&&!ready.size){bookFilter='All';bookPage=0}
 const filtered=[...wilds,...B.dragons].filter(d=>bookFilter==='All'||(bookFilter==='Wild'&&d.id.includes('~'))||
   (bookFilter==='Tides'&&tides.includes(d.id))||(bookFilter==='Owned'&&owned.has(d.id))||
   (bookFilter==='Unspent'&&ready.has(d.id))||(bookFilter==='Breedable'&&d.recipe)||bookFilter===d.element||bookFilter===d.role)
 const {items,controls}=rosterPage(filtered,bookPage,24,'bookPage')
 const cards=items.map(d=>{
   const l=s.levels[d.id]||1,owns=owned.has(d.id),on=s.team.includes(d.id)
   const canHatch=!!d.recipe&&count()>=d.unlock&&d.recipe.every(id=>owned.has(id))
   const spec=owns&&mastery(s,d.id).specialization
   const stats=owns&&personalStats(s,d.id)
   return '<article class="panel dragon-card g'+profile(d.id).tier+' '+(!owns?'locked':'')+'">'+btn(badge(d.id)+(owns?dragonArt(d.id):dragonArt(d.id,2,0).replace(/aria-label="[^"]*"/,'aria-label="Unknown '+d.element+' species · Show clue"')),(owns?'inspect:':'codexEntry:')+d.id,'illustration')+'<div class="row spread"><h3>'+(owns?nameOf(d.id):'Unknown')+'</h3>'+elem(d)+'</div>'+roleBadge(d.id)+'<p>'+(owns?'Level '+l+' · '+stats.hp+' HP · '+stats.atk+' ATK'+(spec?'<br><b class="skillTitle">'+B.mastery[spec].title+'</b>':''):d.recipe?'Breed '+d.recipe.map(id=>dragon(id).name).join(' + ')+(d.unlock?' after '+d.unlock+' wins':''):'Clear '+B.stages[d.unlock-1].name+' to unlock')+'</p><div class="row">'+(owns?btn(on?'On team ✓':'Choose team','team:'+d.id,on?'ghost':'small',on)+btn('Genes','genes:'+d.id,'small')+skillButton(s,d.id,btn)+btn(l===B.maxLevel?'Manage':'Feed · '+serving(s,d.id).price,'care:'+d.id,'small'):canHatch?btn('Open nest','recipe:'+d.id,'primary small'):'<span class="muted lockMark">Locked</span>')+'</div></article>'}).join('')
 return '<section class="panel pad library"><div class="bookHead"><div class="bookName">'+emblem(12)+'<div><h2>Dragon Book</h2><small>'+book.found+' / '+B.dragons.length+' species · '+u.length+' dragons</small></div></div><div class="bookVisits">'+btn(emblem(12)+'<span>Collection</span>'+(prizes?'<i class="readyCount">'+prizes+'</i>':''),'codex','primary visitBtn')+btn(emblem(2)+'<span>Sanctuary</span>','sanctuary','small visitBtn')+'</div></div><div class="bookFilters">'+['All',...(ready.size?['Unspent']:[]),'Wild','Tides','Owned','Breedable',...Object.keys(B.identity.roles),...B.elements].map(x=>btn(B.identity.roles[x]?roleLabel(x):x==='Unspent'?'Skill points · '+ready.size:x,'filter:'+x,'small '+(bookFilter===x?'primary':''))).join('')+'</div>'+controls+'<div class="collection">'+cards+'</div>'+controls+'</section>'
}
function onlineView(){return '<div class="layout dailyView"><section class="panel pad stack"><div class="bookName">'+emblem(4)+'<h2>Daily expedition</h2></div><p>Same team and rivals for everyone. Submit your best score before midnight UTC.</p><div class="team">'+DAILY_TEAM.map(id=>'<div class="dragon-mini">'+dragonArt(id)+'<strong>'+dragon(id).name+'</strong>'+elem(dragon(id))+'</div>').join('')+'</div>'+btn('Play challenge','daily','primary')+'<div class="notice">Today’s best score <b>'+(s.daily[dayKey()]?.score||0)+'</b></div><label for="name">Leaderboard name</label><input id="name" maxlength="24" placeholder="Your nickname" value="'+safe(s.name)+'">'+btn('Submit best score','publish','',!s.daily[dayKey()]||!online||!account)+'<p class="muted">'+(account?safe(cloudStatus):'Sign in to submit scores.')+'</p><p class="muted">'+safe(submission)+'</p></section><section class="panel pad stack"><div class="row spread"><h2>Leaderboard</h2>'+btn('↻','refresh','small')+'</div><p class="muted">'+safe(boardStatus||'Loading …')+'</p><div>'+board.map((r,i)=>'<div class="board-row"><b class="gold">'+(i+1)+'</b><span>'+safe(r.name)+'</span><b>'+r.score+'</b></div>').join('')+'</div><hr style="border:0;border-top:1px solid #ffffff20;width:100%"><h3>Notifications and installation</h3><p class="muted">Get an optional notification when a new challenge is ready.</p>'+btn('Enable notifications','notify','ghost')+btn('Disable notifications','unnotify','ghost small')+btn('Add to home screen','install','ghost')+'<p class="muted">'+(online?'Online':'Offline · Campaign available')+'</p></section></div>'}
let leagueUnmount
function closeWorld(){
 if(view!=='world')return
 if(['#emberfall','#adventure','#world','#collection','#nursery'].includes(location.hash))history.replaceState(null,'',location.pathname+location.search)
 view='home';render();scrollTo(0,0)
}
function closeLeague(){
 if(view!=='league')return
 if(location.hash==='#league')history.replaceState(null,'',location.pathname+location.search)
 view='duel';render();scrollTo(0,0)
}
function render(){
 clearCast()
 leagueUnmount?.();leagueUnmount=null
 if(view==='world'){
   unmount?.();unmount=null
   if(sessionPending||leaguePending){
     app.innerHTML='<div class="cayWait"><b>Dragon Isles</b><span>Loading your island…</span>'+btn('Back to Tidehaven','leaveWorld')+'</div>'
     return
   }
   const owner=s
   const valid=()=>owner===s&&view==='world'
   leagueUnmount=(['#emberfall','#adventure'].includes(location.hash)?visitWilds:visitCay)(app,owner,()=>valid()&&save(),valid,closeWorld)
   return
 }
 if(view==='league'){
   unmount?.();unmount=null
   if(sessionPending||leaguePending){
     app.innerHTML='<section class="panel pad"><h2>Sky League</h2><p>Loading your island…</p>'+btn('Back to Arena','exitLeague')+'</section>'
     return
   }
   const owner=s
   const valid=()=>owner===s&&view==='league'
   leagueUnmount=mountLeague(app,owner,()=>valid()&&save(),valid,closeLeague)
   return
 }
 const prev=app.querySelector('main')
 const scroll=prev?.dataset.screen===view?prev.scrollTop:0
 initialize(s);unmount?.();unmount=null;app.innerHTML='<main class="app" data-screen="'+view+'">'+(view==='battle'||(view==='duel'&&room?.state?.teams?.length===2)?'':header())+(view==='battle'?battleView():view==='home'?home():view==='duel'?(!room?portal(s,emblem):'')+duel():view==='map'?map():view==='dragons'?collection():onlineView())+(view==='battle'?'':nav())+'</main>'
 if(scroll)app.firstElementChild.scrollTop=scroll
 if(view==='dragons')revealBookFilter()
 document.querySelectorAll('[data-dragon]').forEach(c=>drawDragon(c,c.dataset.dragon));document.querySelectorAll('[data-landscape]').forEach(c=>drawLandscape(c,count(),c.dataset.landscape==='arena'));let root=document.querySelector('#havly');if(root)showIsland(root);if(view==='map'){
  center(mapRegion)
  const strait=document.querySelector('.strait')
  strait.addEventListener('scroll',()=>{
   if(strait.scrollWidth<1.5*strait.clientWidth)return
   const r=Math.max(0,Math.min(2,Math.floor(3*(strait.scrollLeft+strait.clientWidth/2)/strait.scrollWidth)))
   if(r!==mapRegion){mapRegion=r;center(r,false)}
  },{passive:true})
 }
}
// The book is a modal on the island. Returning from a completed battle
// always leaves a working island beneath it and never resumes the old turn.
let weekReward=0
function refreshJournalKey(){
 const key=app.querySelector('.keeperKey')
 if(key)key.outerHTML=journeyButton(s,emblem)
 const stats=app.querySelector('.skyBar .stats')
 if(stats){
   const el=document.createElement('div')
   el.innerHTML=header()
   stats.replaceWith(el.querySelector('.stats'))
 }
}
function journalOwner(owner){
 if(s===owner)return true
 closeModal()
 toast('Your profile changed. Reopen the journey.')
 return false
}
function visitJournal(){
 if(view==='battle'){
   if(!done)return
   closeModal()
   battle=null;done=false;view='home';mode='campaign';render()
 }
 if(view!=='home')return
 openJournal(s,{btn,modal,emblem,sound,go:followGuide,
   commit:(owner,write)=>{
     if(!journalOwner(owner))return false
     const reward=write()
     if(reward){save();refreshJournalKey()}
     return reward
   }})
 app.inert=true
}
function visitSanctuary(id){
 const owner=s
 rememberBond(s)
 openSanctuary(s,{btn,dragonArt,nameOf,badge,homeName,modal,drawDragon,save:()=>{
   if(owner!==s)return
   rememberBond(s);save();refreshJournalKey()
 }},id)
}
function followGuide(owner,task){
 if(!journalOwner(owner))return
 closeModal()
 const dest=task.destination
 if(['map','weekly','stars','trial'].includes(dest)){
   let trial=false,index=Math.max(0,next())
   if(dest==='weekly')index=0
   if(dest==='stars')index=B.stages.findIndex((_,i)=>!s.clears[i]||s.clears[i].medals<3)
   if(dest==='trial'){
     const n=B.trials.findIndex((_,i)=>!s.trials?.[i]&&trialOpen(s,i))
     if(n>=0){trial=true;index=n}
     else index=B.stages.findIndex((_,i)=>!s.trials?.[Math.floor(i/4)]&&(!s.clears[i]||s.clears[i].medals<3))
   }
   index=Math.max(0,index)
   view='map';masterMap=false;mapRegion=trial?index:Math.floor(index/4);render();scrollTo(0,0);node(index,trial)
   return
 }
 if(dest==='care'){
   const target=task.id==='flock'?3:task.id==='meal'?2:task.goal
   const crew=unlocked(s).filter(d=>(s.levels[d.id]||1)<target)
   crew.sort((a,b)=>(s.levels[b.id]||1)-(s.levels[a.id]||1))
   care(crew[0]?.id||s.team[0]);return
 }
 if(dest==='academy'){
   if(academyOpen(s))visitAcademy(s.team[0])
   else islandCommand('shop:'+(s.sites.some(p=>p?.t===B.academy.building)?3:0))
   return
 }
 if(dest==='sanctuary'){visitSanctuary();return}
 if(dest==='nest'||dest==='wild'){wild=dest==='wild';pair=[];nest();return}
 if(dest==='book'){view='dragons';bookFilter='All';bookPage=0;render();scrollTo(0,0);return}
 if(dest==='upgrade'){
   const i=s.sites.findIndex(p=>p&&!p.stored&&(p.t===FARM||p.t>=1&&p.t<=6)&&p.l<B.buildMax)
   islandCommand(i>=0?'property:'+i:'shop:3');return
 }
 if(dest==='islands'){islandCommand('region:'+(task.id==='ridge'?1:2));return}
 islandCommand('shop:'+(dest==='decor'?1:0))
}
function resultJourney(){
 if(mode!=='campaign'&&mode!=='trial')return ''
 const j=journey(s)
 const note=mode==='campaign'&&weekReward?'Weekly +'+weekReward+' XP':j.ready.length?j.ready.length+' ready':'Lv. '+j.level
 return btn('Journey · '+note,'journey','small journeyResult')
}
let academyOrigin='home',studentSave,lessonAward
function academyEntry(id){
 if(academyOpen(s))return btn('Academy','academy:'+id,'small academyEntry')
 if(count()<B.land.goods[B.academy.building][2])return ''
 const stored=s.sites.some(p=>p?.t===B.academy.building)
 return btn(stored?'Place Academy':'Build Academy','academyShop:'+(stored?3:0),'small')
}
function visitAcademy(id,tab='lessons'){
 if(!academyOpen(s))return
 academyOrigin=view
 openAcademy(s,id,tab,{btn,modal,paint,dragonArt,nameOf,sound,start:beginLesson,
   commit:(owner,write)=>{
     if(owner!==s||!write()){closeModal();toast('Reopen the Academy to refresh.');return false}
     save();render();sound('win');return true
   }})
 app.inert=!!document.querySelector('.academyPanel')
}
function beginLesson(owner,id,index){
 const lesson=owner===s&&startLesson(s,id,index)
 if(!lesson){closeModal();toast('Reopen the Academy to refresh.');return}
 closeModal()
 studentSave=s;lessonAward=null;mode='academy';battle=lesson
 aim=null;paused=false;done=false;view='battle'
 render();scrollTo(0,0)
}
function finishLesson(){
 const current=battle,{id,index}=current.lesson
 if(current.status==='won'){
   const previous=academyPlan(s,id)
   if(studentSave===s&&claimLesson(s,current)){
     lessonAward={first:!previous.best[index],unlock:!previous.unlocked[index],best:academyPlan(s,id).best[index]}
     save();sound('win')
   }else{leaveLesson();toast('The profile changed. Please retry.');return}
 }
 render()
 setTimeout(()=>{
   if(view==='battle'&&battle===current&&done)modal(lessonResult(current,lessonAward,btn,nameOf))
 },reducedMotion()?0:260)
}
function leaveLesson(tab='lessons'){
 const id=battle.lesson.id
 closeModal();battle=null;studentSave=null;lessonAward=null
 paused=false;done=false;view=academyOrigin;mode='campaign'
 render();visitAcademy(id,tab)
}
function start(i,daily=false,trial=false,master=false){
 if(master?!masterOpen(s,i):trial?!trialOpen(s,i):!daily&&(!Number.isInteger(i)||!B.stages[i]||(i>0&&!s.clears[i-1])))return
 masterMap=master
 if(!daily)mapRegion=trial?i:Math.floor(i/4)
 stageIndex=i
 mode=master?'master':trial?'trial':daily?'daily':'campaign'
 battleDate=dayKey()
 const stage=master?B.masterStages[i]:trial?B.trials[i]:daily?dailyStage(battleDate):B.stages[i]
 battle=createBattle(stage,daily?DAILY_TEAM:s.team,daily?{}:s.levels)
 aim=null
 battle.tactical=!daily
 applyMastery(s,battle)
 applyAcademy(s,battle)
 if(!daily)for(const x of battle.players){
   const buff=(level(6)+level(1+B.elements.indexOf(dragon(x.id).element)))*B.hpBuff+profile(x.id).hpBonus
   x.max+=buff
   x.hp+=buff
   x.atk+=level(5)*B.atkBuff+profile(x.id).atkBonus
 }
 view='battle'
 paused=false
 done=false
 earned=0
 foodEarned=0
 unlockedNow=[]
 render()
 scrollTo(0,0)
}
// The front dragon answers Guard and Switch. Targeting only changes the
// preview until an attack commits, so inspecting enemies never costs a turn.
let aim=null
function statusLabel(unit){
 return [unit.mark&&unit.mark+' mark',unit.burning&&'Burning for '+unit.burning.damage+' damage, '+unit.burning.turns+' left',
   unit.exposed&&'Exposed, next hit +'+Math.round(unit.exposed*100)+'%',
   unit.weakened&&'Weakened, '+unit.weakened.turns+' counters left'].filter(Boolean).join(', ')
}
function ailments(unit){
 const effects=[]
 if(unit.mark)effects.push('<span class="elementMark">'+sigil(unit.mark)+' Mark</span>')
 if(unit.burning)effects.push('<span class="burning">Burning '+unit.burning.turns+'</span>')
 if(unit.exposed)effects.push('<span class="exposed">Exposed</span>')
 if(unit.weakened)effects.push('<span class="weakened">Weak '+unit.weakened.turns+'</span>')
 return effects.length?'<span class="ailment">'+effects.join('')+'</span>':''
}
function formation(allies,foes,lead,front,target,lock,dueling=false){
 const tactical=!dueling&&battle.tactical
 const squad=(list,rival,active)=>{
   const reserves=list.map((_,i)=>i).filter(i=>i!==active)
   return list.map((unit,i)=>{
     const d=dragon(unit.id),side=rival?'enemy':'player',chosen=i===(rival?target:lead)
     const role=i===active?'lead':i===reserves[0]?'rear':'near'
     const label=rival||dueling?d.name:nameOf(unit.id)
     const glyph=sigil(d.element)
     const disabled=lock||unit.hp<=0||(rival?!tactical:i===lead)
     const action=rival?'target:'+i:tactical&&battle.tagging?'allyTag:'+i:(dueling?'play:switch:':'switch:')+i
     const art=rival||dueling?'<canvas data-dragon="'+d.id+'" data-age="'+(unit.boss||mode==='master'||tactical&&!battle.lesson&&stageIndex>=6?2:1)+'"></canvas>':dragonArt(unit.id)
     const edge=tactical&&battle.tagging&&!rival?multiplier(d.element,dragon(foes[target].id).element):multiplier(dragon(allies[lead].id).element,d.element)
     const note=unit.hp?(tactical&&battle.tagging&&!rival&&i!==lead?'×'+edge:unit.shield?'Shield':rival&&tactical?'×'+edge:''):'Out'
     return '<button class="combatant fighter '+side+' '+role+(unit.boss?' boss':'')+(chosen?' marked':'')+(unit.hp?'':' fallen')+'" '+(chosen?'id="'+side+'" ':'')+'style="--type:'+d.accent+'" data-action="'+action+'" data-hp="'+unit.hp+'" aria-label="'+(rival?'Target ':tactical&&battle.tagging?'Tag in ':'Switch to ')+label+', '+d.element+', '+(unit.identity?d.role+', ':'')+unit.hp+' HP '+statusLabel(unit)+'" '+(disabled?'disabled':'')+'>'+
       '<span class="footprint"></span>'+art+(tactical&&rival?ailments(unit):'')+
       '<span class="unitTag"><span class="unitText"><span aria-hidden="true">'+glyph+'</span>'+(unit.identity?roleGlyph(unit.id):'')+'<b>'+label+'</b><em>'+unit.hp+'</em></span><span class="life"><i style="width:'+unit.hp/unit.max*100+'%"></i></span></span>'+
       (note?'<span class="matchup '+(edge>1?'good':'')+'">'+note+'</span>':'')+'</button>'
   }).join('')
 }
 return '<div class="arena formation '+(tactical?battle.lesson?'academyArena biome'+battle.lesson.index:'biome'+mapRegion:'')+'" >'+squad(allies,false,lead)+squad(foes,true,front)+'</div>'
}
function focusMeter(p){
 return '<span class="charge" aria-label="'+p.focus+' focus">'+'◆'.repeat(p.focus)+'◇'.repeat(B.focusMax-p.focus)+'</span>'
}
function partnerChoices(target){
 const options=battle.players.map((ally,index)=>{
   if(index===battle.p||!ally.hp)return ''
   const preview=structuredClone(battle)
   if(!act(preview,{type:'tag',index,target}))return ''
   const left=preview.enemies[target].hp
   const counter=preview.events.find(x=>x.target==='player'&&x.type==='hit')
   const hit=battle.enemies[target].hp-left+(counter?.caster===target?counter.restored||0:0)
   const after=preview.players[index].hp,combo=preview.events.find(ev=>ev.combo)?.combo
   const info=preview.status==='lost'?'Defeat':!after?'Faints':counter?.passive?'Survive · 1 HP':!left&&counter?'KO · Take '+counter.amount:!left?'KO':preview.events.at(-1)?.text==='BREAK'?'Break!':'Take '+(counter?.amount||0)
   return btn('<strong>'+sigil(dragon(ally.id).element)+' '+nameOf(ally.id)+'</strong>'+(combo?'<small class="comboName">'+combo.name+'</small>':'')+'<small>'+hit+' DMG · '+info+'</small>','partner:'+index,info==='Defeat'||info==='Faints'?'danger':info==='KO'||info==='Break!'?'primary':'')
 }).join('')
 return '<div class="actions partners">'+options+btn('Cancel','tagMenu','cancelTag')+'</div>'
}
function battleView(){
 const target=aim??battle.e,p=battle.players[battle.p],e=battle.enemies[target],d=dragon(p.id),foe=dragon(e.id)
 const md=multiplier(d.element,foe.element),dis=paused||done,power=(battle.turn+1)%B.powerInterval===0
 const state=guardianState(battle),due=state?.remaining===1
 const price=Math.max(0,B.skillCost-p.focus),perfect=power&&battle.tactical
 const canTag=battle.players.some((u,i)=>i!==battle.p&&u.hp>0)
 const tagReady=canTag&&p.focus>=B.tag.cost
 const tagButton=battle.tactical?btn('<strong>Tag Strike</strong><small>'+(!canTag?'Solo':tagReady?(p.mastery?.specialization==='wing'&&!p.sharedFocus?'Pass +'+B.mastery.wing.share+' focus':'Pick ally'):'Need 1 focus')+'</small>','tagMenu','tagStrike',dis||!tagReady):''
 const spec=battle.tactical?battleAbility(p,'skill'):null
 // Use the same rules for forecasts and actual moves (burn ticks, boss powers,
 // the last turn of a trial, defensive buffs and disabled counters included).
 const forecast=type=>forecastMove(battle,target,type)
 const attack=forecast('attack'),skill=!price&&forecast('skill'),guard=forecast('guard')
 const counterHint=(name,f)=>f.rescue?name+' · Survive at 1 HP':f.breaks?name+' breaks':name+(f.ko?' KO':'')+(f.counter||!f.ko?' · Take '+f.counter:'')
 const recent=battle.events.find(x=>x.effect)
 const incoming=battle.events.find(x=>x.target==='player'&&x.type==='hit')
 const passive=battle.events.filter(e=>e.passive).map(e=>e.passive).join(' · ')
 const gifts=battle.traitEvents||[]
 const gift=gifts.find(t=>t.heal)||gifts.find(t=>!t.def)||gifts[0]
 const trigger=gift&&(gift.rival?'Rival · ':'')+gift.name+(gift.heal?' · +'+gift.heal+' HP to '+dragon(gift.recipient).name:'')
 const recap=recent&&[(recent.grade==='perfect'?'Perfect! ':recent.grade==='good'?'Good! ':'')+recent.amount+' DMG',recent.hp?recent.effect:'KO',incoming?'Took '+incoming.amount:''].filter(Boolean).join(' · ')
 const combo=battle.events.find(x=>x.combo)?.combo
 const comboHint=combo&&combo.name+' · '+shortEffect(combo)
 const markHint=e.mark&&(attack?.combo?attack.combo.name+' · '+shortEffect(attack.combo):e.mark+' mark · Hit with another element')
 const broke=battle.events.find(x=>x.interrupted||x.text==='BREAK')
 const tagBreak=state?.charging&&(state.trait==='fury'||state.trait==='root'&&target===state.index)
 const hint=battle.lesson?lessonHint(battle):battle.tagging?(tagBreak?'Pick a partner to interrupt':power&&!due?'Break with a strong partner to stop the counter!':'Pick your new lead · KO grants +1 focus'):
   aim!==null&&attack?(attack.combo?attack.combo.name+' · ':'')+counterHint('Attack',attack)+(skill?' / '+counterHint('Skill',skill):''):
   state?.charging?guardianHint(state,attack):
   broke||incoming?.guardian?safe(battle.log[0]):
   comboHint||passive||markHint||recent?.grade&&recap||trigger||(battle.turn===0&&mode==='master'?'★ '+B.progression.goals[battle.stage.goal]:battle.turn===0&&p.identity?d.role+' vs '+foe.role+' · Tap Abilities':recap||safe(battle.log[0]))
 const heading=battle.lesson?'Lesson '+(battle.lesson.index+1):battle.tagging?(power&&!due?'Power Break':'Tag Strike'):due?'Incoming':power?'Power strike incoming':md>1?'Strong ×'+md:md<1?'Weak ×'+md:'Even match'
 const response=state?.charging?[guard?.breaks?'stopGuard':'',tagBreak?'stopTag':'',skill?.breaks?'stopSkill':'',state.trait==='fury'&&!state.solo?'stopSwitch':''].join(' '):''
 return '<section class="panel encounter combat '+response+'"><div class="battle-head"><strong>'+(mode==='master'&&masterGoal(battle)?'★ ':'')+battle.stage.name+'</strong><span class="turnGoal">Turn '+battle.turn+' <span>'+(mode==='trial'||battle.lesson?'Limit ':'Goal ≤ ')+battle.stage.target+'</span></span>'+(battle.tactical?abilityButton(p,focusMeter(p),dis,btn):focusMeter(p))+btn('Pause','pause','small ghost',done)+'</div>'+
 guardianStrip(battle,state)+formation(battle.players,battle.enemies,battle.p,battle.e,target,dis)+
 '<div class="battle-log '+(power||due?'warning':'')+'" role="status"><b>'+heading+'</b> · '+hint+'</div>'+
 (battle.tagging?partnerChoices(target):'<div class="actions '+(battle.tactical?'squadMoves':'')+'">'+btn('<strong>Attack</strong><small>'+(attack?.hit??0)+' DMG · '+((attack?.gain??1)>=0?'+':'')+(attack?.gain??1)+' focus</small>','move:attack','primary',dis)+
 btn('<strong>'+(spec?.name||d.skill)+'</strong><small>'+(price?'Need '+price+' focus':(skill?.hit??0)+' DMG · '+(spec?spec.kind:'−'+B.skillCost+' focus'))+'</small>','move:skill','ultimate',dis||!!price)+
 tagButton+btn('<strong>'+(perfect?'Perfect Guard':'Guard')+'</strong><small>Take '+(guard?.counter??0)+' · +'+(perfect?B.perfectFocus:1)+' focus</small>','move:guard',power?'edge':'',dis)+'</div>')+'</section>'
}
function modal(content){app.inert=false;document.querySelector('#toast').classList.remove('show');document.querySelector('.modal-back')?.remove();let el=document.createElement('div');el.className='modal-back';el.innerHTML='<section class="modal" role="dialog" aria-modal="true">'+content+'</section>';document.body.append(el);el.querySelector('button')?.focus()}
function closeModal(){
 const panel=document.querySelector('.abilityPanel')
 const journal=document.querySelector('.journeyPanel')
 const codex=document.querySelector('.codexPanel')
 const student=document.querySelector('.academyPanel .student select')?.value
 document.querySelector('.modal-back')?.remove()
 app.inert=false
 if(codex)app.querySelector('[data-action="codex"]')?.focus({preventScroll:true})
 if(journal)app.querySelector('.keeperKey')?.focus({preventScroll:true})
 if(panel)app.querySelector('[data-action="abilities"]')?.focus({preventScroll:true})
 if(student){
   const origin=view==='home'?'.placed [data-kind="'+B.academy.building+'"]':'[data-action="inspect:'+CSS.escape(student)+'"]'
   app.querySelector(origin)?.focus({preventScroll:true})
 }
}
function effects(events,recipient){for(let ev of events){let el=recipient||document.querySelector('#'+ev.target);if(!el||matchMedia('(prefers-reduced-motion: reduce)').matches)continue;let f=document.createElement('span');f.className='float '+ev.type;f.textContent=ev.text;el.append(f);if(ev.type!=='heal')el.classList.add('shake');for(let i=0;i<10;i++){let p=document.createElement('i'),angle=i*Math.PI/5;p.className='spark';p.style.setProperty('--x',Math.cos(angle)*60+'px');p.style.setProperty('--y',Math.sin(angle)*60+'px');el.append(p)}setTimeout(()=>{f.remove();el.classList.remove('shake');el.querySelectorAll('.spark').forEach(x=>x.remove())},700)}}
function resolveMove(m){
 if(view!=='battle'||paused||done)return
 const phase=guardianState(battle)?.phase
 if(!act(battle,m))return
 delete battle.tagging
 aim=null
 if(battle.status==='active'){
   render()
   // Only animate committed activations. Target previews and opening the
   // pause menu must never replay healing or the passive pulses.
   if(battle.traitEvents?.length&&!reducedMotion()){
     for(const event of battle.traitEvents){
       const side=event.rival?'enemy':'player'
       const team=event.rival?battle.enemies:battle.players
       const fighters=app.querySelectorAll('.combatant.'+side)
       const actor=id=>fighters[team.findIndex(unit=>unit.id===id)]
       actor(event.id)?.querySelector('.roleGlyph')?.classList.add('rolePulse')
       if(event.heal)actor(event.recipient)?.querySelector('.life')?.classList.add('aidPulse')
     }
   }
   const state=guardianState(battle)
   if(phase===1&&state?.phase===2){
     sound('warning')
     if(!reducedMotion())document.querySelector('.guardianStrip')?.classList.add('awaken')
   }
   return
 }
 done=true;if(battle.lesson){finishLesson();return}
 if(battle.status==='won'){
   sound('win')
   const before=unlocked(s)
   if(mode==='campaign'||mode==='master'){
     const master=mode==='master'
     foodEarned=victoryFood(s,stageIndex,master)
     earned=(master?claimMaster:claim)(s,stageIndex,battle)
     if(!master){
       weekReward=recordWeek(s,battle,stageIndex)
       unlockedNow=newSpecies(s,before)
     }
   }else if(mode==='trial')earned=claimTrial(s,stageIndex,battle)
   else{
     const r=result(battle)
     if(r.score>(s.daily[battleDate]?.score||0))s.daily[battleDate]={score:r.score,moves:battle.moves}
     s.high=Math.max(s.high,r.score)
   }
   save()
 }
 render()
 setTimeout(showResult,300)
}
function showResult(){if(view!=='battle'||!done)return;let won=battle.status==='won',r=result(battle)
 const breakCount=battle.guardianBreaks?'<div class="gold">'+battle.guardianBreaks+' guardian '+(battle.guardianBreaks===1?'break':'breaks')+'</div>':''
 if(mode==='master'){
  const final=stageIndex===B.masterStages.length-1
  const total=B.masterStages.reduce((sum,_,n)=>sum+(s.masterClears?.[n]?.medals||0),0)
  const honor=won&&total===36?'Zenith':final&&won?'Eclipse Master':''
  return modal('<div class="masterHeader">Master · '+battle.stage.name+'</div>'+
   '<h2>'+(won?(final?'Master route complete':'Victory!'):'Team defeated')+'</h2>'+
   (won?'<div class="medals">'+medal(r.medals)+'</div>':'')+
   '<p>'+battle.turn+' turns · Goal ≤ '+battle.stage.target+'</p>'+masterObjective(battle)+
   (won?'<p>+'+earned+' coins · +'+foodEarned+' food · '+total+' / 36 ★</p>':'<p>Try a new lead or train your dragons in the Book.</p>')+
   (honor?'<p class="masterEarned">'+honor+' crest · Wear in Journey → Honors</p>':'')+
   '<div class="stack">'+(won&&!final?btn('Next challenge','masterNode:'+(stageIndex+1),'primary'):'')+
   btn('Play again','retry',won?'':'primary')+btn('Dragon Book','view:dragons','small')+btn('Master map','view:map','ghost')+'</div>')
 }
 if(mode==='trial'){
  const message=won?(earned?'+'+earned+' coins · +'+B.atlas.trialFood+' food':'Reward already collected'):battle.turn>=battle.stage.target?'Turn limit reached':'Your team fell in battle'
  return modal('<div class="eyebrow">'+battle.stage.name+'</div><h2>'+(won?'Trial complete':'Try again')+'</h2><p>'+message+'</p><div class="stack">'+(won?resultJourney():'')+btn('Play again','retry','primary')+btn('Back to map','view:map')+'</div>')
 }
 const reveal=unlockedNow.map(d=>discovery(s,d,dragonArt)).join('')
 modal((reveal?'<div class="firstEncounter">'+reveal+'<div class="firstActions">':'')+'<div class="eyebrow">'+(won?'Expedition complete':'Team defeated')+'</div><div class="medals">'+(won?medal(r.medals):'✧')+'</div><h2>'+(won?'Victory!':'Try again')+'</h2><p>'+(won?r.score+' points · '+battle.turn+' turns'+(earned?' · <i class="coinChip" aria-label="coins"></i>'+earned+' · +'+foodEarned+' food':''):'Switch for an elemental advantage and guard against power strikes.')+'</p>'+breakCount+(reveal?completedSet(unlockedNow[0]):'')+'<div class="stack">'+(won&&mode==='campaign'&&stageIndex<11?btn('Next expedition','start:'+(stageIndex+1),'primary'):'')+(won&&mode==='campaign'&&stageIndex===B.stages.length-1?btn('Master expeditions','masterMap','primary'):'')+(won?resultJourney():'')+(won&&mode==='daily'?btn('View leaderboard','view:online','primary'):'')+btn('Play again','retry',won?'':'primary')+(!won&&mode==='campaign'&&count()>=B.land.goods[5][2]&&level(5)<B.buildMax?btn(level(5)?'Upgrade Forge · +'+B.atkBuff+' ATK':'Find Forge · ◈ '+B.land.goods[5][1]+' · +'+B.atkBuff+' ATK','forge'):'')+btn('Back to '+(mode==='campaign'?'map':'daily arena'),'view:'+(mode!=='daily'?'map':'online'),'ghost')+'</div>'+(reveal?'</div></div>':''))
 if(reveal)paint()
}
function pause(){
 if(view!=='battle'||done)return
 clearCast()
 paused=true
 const tactics=battle.tactical?guardianGuide(guardianState(battle))+'<details class="skillHelp" open><summary>Team skills</summary>'+battle.players.map(p=>{
   const d=dragon(p.id),spec=battleAbility(p,'skill')
   return '<p>'+sigil(d.element)+' <b>'+nameOf(p.id)+' · '+spec.name+'</b><br>'+spec.description+(p.identity?'<br>'+roleBadge(p.id)+' '+d.passive.name+' · '+passiveText(p.id):'')+skillGuide(p)+'</p>'+abilityGuide(p.id,p.training)
 }).join('')+'<p>Tap Strike when the marker reaches gold for +'+Math.round((B.precision.perfect-1)*100)+'% damage or teal for +'+Math.round((B.precision.good-1)*100)+'%. A miss still casts at full strength.</p></details>'+
 '<details class="skillHelp"><summary>Combat guide</summary><p>Tap a rival to aim. A surviving rival counters. Guard and Switch face the front rival. Guard on a power turn for two focus.</p><p>Tag Strike costs one focus. Pick a partner to follow your hit and take the lead. A knockout grants them one focus. On power turns a partner with elemental advantage stops the counter.</p><p>Burning deals damage on later exchanges with that rival. Frozen cancels one counter. Exposed boosts the next hit. Weak reduces counters. Reapplying an effect refreshes it.</p></details>':''
 modal('<h2>Pause</h2>'+(mode==='master'?masterObjective(battle):'')+'<div class="stack">'+btn('Resume','resume','primary')+
 (battle.tactical?btn(reducedMotion()?'Timing off · Reduced motion':s.skipTiming?'Timing off':'Timing on','toggleTiming','',reducedMotion()):'')+
 btn(s.muted?'Sound off':'Sound on','battleSound')+btn('Restart battle','retry')+(battle.lesson?btn('Back to Academy','returnAcademy','ghost'):btn('Leave battle','view:'+(mode!=='daily'?'map':'online'),'ghost'))+'</div><p>Fire → Nature → Storm → Water → Fire.<br>Each element beats the next. Guard reduces damage and restores health and focus.</p>'+tactics)
}
async function fetchBoard(){boardStatus='Loading …';if(view==='online')render();try{board=await leaderboard(dayKey());boardStatus=board.length?'Top scores today · UTC':'No scores submitted yet.'}catch{board=[];boardStatus='Leaderboard unavailable.'}if(view==='online')render()}
async function publish(){let d=s.daily[dayKey()];if(!d)return;let name=s.name.trim();if(!name){toast('Choose a nickname first.');return}submission='Submitting …';render();try{let j=await api('score',{method:'POST',body:JSON.stringify({name,moves:d.moves,date:dayKey()})});submission='Score verified and saved: '+j.score+' points.';await fetchBoard()}catch(e){submission='Submission failed: '+e.message;render()}}
async function notify(){try{if(!account){accountDialog();return;}if(!('serviceWorker'in navigator)||!('PushManager'in window)||!('Notification'in window))throw Error('Notifications unavailable. On iPhone, open the game from your home screen.');let permission=await Notification.requestPermission();if(permission!=='granted')throw Error('Notifications are blocked.');let reg=await navigator.serviceWorker.ready;let {key}=await api('push-key');let bytes=Uint8Array.from(atob(key.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-key.length%4)%4)),c=>c.charCodeAt(0));let sub=await reg.pushManager.getSubscription()||await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:bytes});await api('subscribe',{method:'POST',body:JSON.stringify(sub)});toast('Notifications enabled!')}catch(e){toast(e.message)}}
async function unnotify(){try{let reg=await navigator.serviceWorker.getRegistration(),sub=await reg?.pushManager?.getSubscription();if(!sub){toast('Notifications are off.');return}let endpoint=sub.endpoint;await sub.unsubscribe();try{await api('unsubscribe',{method:'POST',body:JSON.stringify({endpoint})})}catch{}toast('Notifications disabled.')}catch(e){toast('Could not disable notifications: '+e.message)}}
async function install(){if(installPrompt){await installPrompt.prompt();installPrompt=null}else modal('<h2>Install game</h2><p>On iPhone, open Safari, tap Share and choose Add to Home Screen. On Android, choose Install app in Chrome. Launch from the new icon.</p>'+btn('Close','close','primary'))}
document.addEventListener('input',e=>{if(e.target.id==='name'){s.name=e.target.value;save()}});
document.addEventListener('click',async e=>{let target=e.target.closest('[data-action]');if(!target||target.disabled)return;let [a,v,w]=target.dataset.action.split(':');sound();switch(a){
case 'adventure':
case 'world':
 if(view==='home'){
   closeModal();view='world'
   history.replaceState(null,'',location.pathname+location.search+(a==='adventure'?'#adventure':'#world'))
   render();scrollTo(0,0)
 }
 break
case 'leaveWorld':closeWorld();break
case 'league':
 if(view==='duel'&&!room){
   closeModal();view='league'
   history.replaceState(null,'',location.pathname+location.search+'#league')
   render();scrollTo(0,0)
 }
 break
case 'exitLeague':closeLeague();break
case 'bookPage':bookPage=+v;render();document.querySelector('.bookFilters')?.scrollIntoView();break
case 'parentPage':parentPage=+v;nest();break
case 'childrenPage':{
 const draft=document.getElementById('petName').value
 geneCard(v,+w)
 document.getElementById('petName').value=draft
 document.querySelector('.geneCard h3:last-of-type')?.scrollIntoView({block:'nearest'})
 break
}
case 'filter':bookFilter=v;bookPage=0;render();break
case 'codexFamily':
 closeModal()
 view='dragons';battle=null;paused=false;render()
 visitCollection({family:v});break
case 'codex':visitCollection();break
case 'codexEntry':visitCollection({entry:v});break
case 'lineage':visitCollection({root:v});break
case 'journey':visitJournal();break
case 'sanctuary':visitSanctuary(v);break
case 'stageInspect':inspect(v,s.looks?.[v]||0,Number(w));break
case 'skills':
 if(view!=='battle'&&view!=='duel')openSkills(s,v,{modal,btn,paint,dragonArt,nameOf,sound,saveBuild:(commit,owner)=>{
   if(owner!==s||!commit()){closeModal();toast('Open Dragon skills again to refresh.');return}
   const key=mastery(s,v).specialization
   save();closeModal();render();sound('win');toast(key?B.mastery[key].title+' · Skills saved':'Skills saved')
 }})
 break
case 'inspect':inspect(v);break
case 'age':inspect(v,Number(document.querySelector('.displayPet canvas').dataset.look),+w);break
case 'preview':inspect(v,+w,Number(document.querySelector('.displayPet canvas').dataset.age));break
case 'equip':if(unlocked(s).some(x=>x.id===v)&&[0,1,2].includes(+w)){
 s.looks??={};s.looks[v]=+w;save();closeModal();render();toast('Appearance saved')
}break
case 'pose':{
 const card=target.closest('.specimen');card.querySelector('canvas').dataset.pose=v
 card.querySelectorAll('.moves button').forEach(x=>x.classList.toggle('selected',x===target))
}break
case 'account':accountDialog();break;
case 'login':await authAction(false);break;
case 'signup':await authAction(true);break;
case 'logout':if(dirty)await syncCloud();if(dirty){toast('Local changes are unsynced. Try again online.');break}await sb.auth.signOut();closeModal();await connectAccount(null);break;
case 'sync':if(!cloudReady){toast('Cloud unavailable. Reconnect to load your save or sign in again.')}else{dirty=true;await syncCloud();closeModal();render();toast(cloudStatus)}break;
case 'loadcloud':modal('<h2>Load cloud save?</h2><p>This replaces your account’s progress on this device.</p><div class="stack">'+btn('Load cloud save','confirmcloud','primary')+btn('Cancel','close','ghost')+'</div>');break;
case 'confirmcloud':await loadCloud();break;
case 'masterMap':case 'storyMap':{
 if(a==='masterMap'&&!masterOpen(s,0))break
 closeModal()
 masterMap=a==='masterMap'
 mapRegion=null
 view='map';battle=null;paused=false;done=false
 render();scrollTo(0,0)
 break
}
case 'masterNode':
 if(masterOpen(s,+v)){
   closeModal();masterMap=true
   if(view!=='map'){mapRegion=Math.floor(+v/4);view='map';battle=null;done=false;render()}
   node(+v,false,true)
 }
 break
case 'masterStart':closeModal();start(+v,false,false,true);break
case 'region':mapRegion=+v;center(mapRegion);break
case 'secret':node(+v,true);break
case 'trial':closeModal();start(+v,false,true);break
case 'node':node(+v);break;
case 'genes':geneCard(v);break
case 'rename':if(rename(s,v,document.getElementById('petName').value)){save();render();geneCard(v);toast('Name saved')}else toast('Enter a name with 1–20 characters');break
case 'breedWith':wild=true;pair=[v];nest();break
case 'wild':case 'selective':case 'breed':wild=a==='wild';pair=[];nest();break
case 'mateWild':if(startWild(s,pair)){pair=[];save();render();nest();sound('win')}else toast('Choose two available parents');break
case 'parent':pair=pair.includes(v)?pair.filter(x=>x!==v):[...pair.slice(-1),v];nest();break;
case 'recipe':wild=false;pair=nestJobs(s).some(j=>j.egg===v)?[]:[...dragon(v).recipe];nest();break;
case 'mate':if(child()&&startPair(s,child().id)){pair=[];save();render();nest();sound('win')}break;
case 'crack':crack(v);break;
case 'room':closeModal();await requestRoom(v);break;
case 'play':await requestRoom('play',v,w);break;
case 'forget':forget();break;
case 'surrender':modal('<h2>Forfeit?</h2><p>Your opponent will win.</p>'+btn('Forfeit','room:leave')+btn('Resume','close'));break;
case 'view':if(v==='map'&&view!=='battle'){mapRegion=null;masterMap=false}else if(v==='map'&&masterMap&&battle?.status==='won'){mapRegion=null}closeModal();view=v;paused=false;battle=null;render();scrollTo(0,0);if(v==='online')fetchBoard();break;
case 'battleSound':s.muted=!s.muted;save();pause();break;
case 'sound':s.muted=!s.muted;save();render();break;
case 'start':closeModal();start(Number(v));break;
case 'daily':closeModal();start(0,true);break;
case 'forge':{
 const i=sites().findIndex(x=>x?.t===5&&!x.stored)
 islandCommand(i<0?'shop:0':'property:'+i);break
}
case 'academy':if(view!=='battle')visitAcademy(v||s.team[0]);break
case 'academyShop':islandCommand('shop:'+v);break
case 'returnAcademy':if(battle?.lesson&&(paused||done))leaveLesson(v);break
case 'retry':
 closeModal()
 if(battle?.lesson)beginLesson(studentSave,battle.lesson.id,battle.lesson.index)
 else start(stageIndex,mode==='daily',mode==='trial',mode==='master')
 break
case 'target':
 if(busy!==battle&&!paused&&!done&&view==='battle'&&battle.tactical&&battle.enemies[+v]?.hp>0){aim=+v;render()}
 break
case 'tagMenu':
 if(view==='battle'&&battle.tactical&&busy!==battle&&!done&&!paused){
   battle.tagging=!battle.tagging
   render()
 }
 break
case 'allyTag':
case 'partner':
 if(battle?.tagging)move({type:'tag',index:+v,target:aim??battle.e})
 break
case 'toggleTiming':s.skipTiming=!s.skipTiming;save();pause();break
case 'abilities':
 if(view==='battle'&&battle.tactical&&!done&&!paused&&busy!==battle&&!document.querySelector('.precision')){
   modal(abilityPanel(battle,aim??battle.e,{nameOf,btn}))
   const dialog=document.querySelector('.abilityPanel').closest('.modal')
   dialog.setAttribute('aria-label','Abilities')
   app.inert=true
 }
 break
case 'move':{
 if(target.closest('.abilityPanel'))closeModal()
 const m=aim!==null&&v!=='guard'?{type:v,target:aim}:{type:v}
 if(!['skill','ultimate'].includes(v)||!battle?.tactical||s.skipTiming||reducedMotion()){move(m);break}
 if(busy===battle||done||paused)break
 const initial=battle,p=battle.players[battle.p]
 const spell=battleAbility(p,v)
 if(p.focus<spell.cost||(v==='ultimate'&&p.ultimateUsed))break
 chargeSkill(battle,aim??battle.e,spell.name,spell.kind,grade=>{
   if(battle===initial&&!paused)move(grade?{...m,precision:grade}:m)
 })
 break
}
case 'switch':move({type:'switch',index:Number(v)});break;
case 'pause':pause();break;
case 'resume':closeModal();paused=false;battle=structuredClone(battle);render();break;
case 'close':closeModal();break;
case 'team':if(unlocked(s).some(d=>d.id===v)&&!s.team.includes(v)){modal('<h2>Choose a slot</h2><p>Who should '+nameOf(v)+' replace?</p><div class="stack">'+s.team.map((id,i)=>btn(nameOf(id),'replace:'+v+':'+i)).join('')+btn('Cancel','close','ghost')+'</div>')}break;
case 'replace':if(unlocked(s).some(d=>d.id===v)&&!s.team.includes(v)&&[0,1,2].includes(Number(w))){s.team[Number(w)]=v;save();closeModal();render()}break;
case 'pantry':if(view!=='battle')pantry();break
case 'visitFarm':if(farmAt(s,+v))islandCommand('property:'+v);break
case 'openFarms':islandCommand('shop:0');break
case 'gather':{
 let total=0
 s.sites.forEach((_,i)=>total+=harvest(s,i))
 if(total){save();render();sound('win');toast('Harvested +'+total+' food')}else toast('No crops ready yet')
 pantry();break
}
case 'homeFor':if(moveIn(s,v,+w)){save();render();care(v)}break
case 'skipEvolution':target.closest('.evolution')?.remove();break
case 'evoReplay':if(ageAt(s.levels[v])>=Number(w))evolve(v,Number(w),true);break
case 'care':care(v);break
case 'meal':case 'finishMeal':{
 const previous=s.levels[v]||1
 if(feed(s,v,a==='finishMeal')){
   save();render();care(v);sound('win')
   const pet=document.querySelector('.feedPortrait')
   if(pet&&!matchMedia('(prefers-reduced-motion: reduce)').matches)pet.animate([{transform:'scale(.9)'},{transform:'scale(1.08)'},{transform:'scale(1)'}],{duration:320})
   if(ageAt(previous)!==ageAt(s.levels[v])){
     evolve(v,ageAt(s.levels[v]))
   }else if(s.levels[v]>previous)toast(dragon(v).name+' reached level '+s.levels[v]+growthBonus(s.levels[v]))
 }
 break
}

case 'refresh':fetchBoard();break;case 'publish':publish();break;case 'notify':notify();break;case 'unnotify':unnotify();break;case 'install':install();break;
}});
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e});
window.addEventListener('online',()=>{online=true;if(dirty)syncCloud();if(view==='online')fetchBoard()});window.addEventListener('offline',()=>{online=false;if(view==='online')render()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&view==='battle'&&!done&&!paused)pause()});
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape'||e.defaultPrevented)return
 if(document.querySelector('.academyPanel,.abilityPanel,.journeyPanel,.codexPanel')){closeModal();return}
 if(view!=='battle')return
 if(paused){paused=false;battle=structuredClone(battle);closeModal();render()}else pause()
})
if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
import {claimTrial,trialOpen} from './game.mjs'
import {chart,center,briefing} from './world.mjs'
import {SUPABASE_URL,PUBLISHABLE_KEY} from './cloud-config.mjs'
let pair=[],busy=false,room=null,pending=false
const sites=()=>s.sites??=Array.from({length:9},(_,i)=>i===4?{t:0,l:1}:null)
const level=t=>Math.max(0,...sites().filter(x=>x?.t===t&&!x.stored).map(x=>x.l))

let unmount
function home(){
 const n=next()<0?11:next()
 return '<section id="havly"><div class="townLayer"><div class="cells"></div><div class="placed"></div><div class="gates"></div><div class="preview"></div></div>'+
 '<div class="destinations"><div class="islandName"><strong>Tidehaven</strong><small>'+unlocked(s).length+' dragons · Best '+s.high+'</small><button class="weather" data-town="weather">Weather</button></div>'+journeyButton(s,emblem)+'<button class="cayVisit" data-action="world">'+emblem(0)+'<span>Starfall Cay</span> ›</button><button class="cayVisit wildVisit" data-action="adventure">'+emblem(14)+'<span>Adventure</span> ›</button></div><div class="lens"><button aria-label="Zoom in" data-camera="1.3">+</button><button aria-label="Center island" data-camera="0">'+emblem(14)+'</button><button aria-label="Zoom out" data-camera=".77">−</button></div>'+
 '<div class="islandActions"><button data-town="shop:0" class="stall">'+emblem(5)+'<span>Shop</span></button><button data-town="edit">'+emblem(6)+'<span>Edit</span></button>'+btn(emblem(7)+'<span>'+nestLabel()+'</span>','breed')+(masterOpen(s,0)?btn(emblem(8)+'<span>Master</span>','masterMap','primary'):btn(emblem(8)+'<span>Play · '+(n+1)+'</span>','start:'+n,'primary'))+'</div><div class="buildBar"></div></section>'
}
function showIsland(root){
 unmount=town(root,s,{modal,close:closeModal,save,render,toast,sound,nestLabel,breed:()=>{wild=false;pair=[];nest()},team:visibleDragons(),art:dragonArt,nameOf,paint,care,paintResting:group=>group.querySelectorAll("canvas").forEach(c=>drawDragon(c,c.dataset.dragon))})
}
let mapRegion=null
function map(){
 if(!masterOpen(s,0))masterMap=false
 const current=masterMap?B.masterStages.findIndex((_,i)=>!s.masterClears?.[i]):next()
 mapRegion??=current<0?2:Math.floor(current/4)
 return chart(s,current,mapRegion,dragonArt,emblem,masterMap)
}
function revealBookFilter(){
 const filters=app.querySelector('.bookFilters'),chosen=filters?.querySelector('.primary')
 if(chosen&&filters.scrollWidth>filters.clientWidth){
   filters.scrollLeft+=chosen.getBoundingClientRect().left-filters.getBoundingClientRect().left-(filters.clientWidth-chosen.offsetWidth)/2
 }
}
window.addEventListener('resize',()=>{
 if(view==='dragons')revealBookFilter()
 if(view==='map'){
  center(mapRegion)
  const strait=document.querySelector('.strait')
  strait.addEventListener('scroll',()=>{
   if(strait.scrollWidth<1.5*strait.clientWidth)return
   const r=Math.max(0,Math.min(2,Math.floor(3*(strait.scrollLeft+strait.clientWidth/2)/strait.scrollWidth)))
   if(r!==mapRegion){mapRegion=r;center(r,false)}
  },{passive:true})
 }
})
function node(i,trial=false,master=false){
 const st=master?B.masterStages[i]:trial?B.trials[i]:B.stages[i]
 if(!st||(master?!masterOpen(s,i):trial?!trialOpen(s,i):i>0&&!s.clears[i-1]))return
 mapRegion=trial?i:Math.floor(i/4)
 center(mapRegion)
 const kind=master?'Master '+(i+1):trial?'Hidden trial':st.trait==='mini'?'Miniboss':st.trait?'Guardian':'Expedition '+(i+1)
 const levelHint=master?st.level:B.progression.suggested[i]
 const recommended=trial?'':'<span class="recommended">Suggested Lv. '+levelHint+' · +'+victoryFood(s,i,master)+' food</span>'
 const objective=master?'★ Win　★ ≤ '+st.target+' turns<br>★ '+B.progression.goals[st.goal]:trial?(s.trials?.[i]?'Reward collected · Replay for practice':'First win · '+st.coins+' coins + '+B.atlas.trialFood+' food'):'★ Win　★ ≤ '+st.target+' turns　★ All survive'
 modal('<div class="regionArt biome'+mapRegion+'"><b>'+st.region+' · '+kind+'</b><h2>'+st.name+'</h2>'+recommended+'</div><div class="team">'+st.foes.map((id,j)=>'<div class="dragon-mini '+(j===st.boss?'champion':'')+'">'+dragonArt(id,master||j===st.boss||i>=6?2:1)+elem(dragon(id))+roleBadge(id)+'</div>').join('')+'</div>'+(briefing(st)?'<p class="notice">'+briefing(st)+'</p>':'')+'<p class="gold">'+objective+'</p><div class="stack">'+btn(master?'Master battle':trial?'Enter trial':'Start battle',(master?'masterStart:':trial?'trial:':'start:')+i,'primary')+btn('Back','close')+'</div>')
 paint()
}
function paint(){document.querySelectorAll('.modal [data-dragon]').forEach(c=>drawDragon(c,c.dataset.dragon))}
function child(){return B.dragons.find(d=>d.recipe&&pair.length===2&&d.recipe.every(id=>pair.includes(id)))}
function clock(ms){
 const sec=Math.ceil(ms/1000)
 return Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')
}
const recipes=B.dragons.filter(d=>d.recipe)
const atTime=t=>new Date(t).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})
function nestLabel(){
 const jobs=nestJobs(s)
 if(jobs.some(j=>!j.remaining))return 'Hatch now'
 const j=jobs.at(-1)
 return j?j.name+' '+clock(j.remaining):'Breed'
}
function updateNest(){
 const b=document.querySelector('.islandActions [data-action="breed"] span')
 if(b)b.textContent=nestLabel()
 const panel=document.querySelector('.nestHub[data-phases]')
 if(!panel)return
 const jobs=nestJobs(s)
 if(panel.dataset.phases!==jobs.map(j=>j.egg+j.name).join(''))return nest()
 for(const j of jobs){
   const live=panel.querySelector('[data-egg="'+j.egg+'"]')
   if(!live)continue
   live.textContent=j.name+' · '+clock(j.remaining)
   live.nextElementSibling.value=B.phaseMs-j.remaining
 }
 const forecast=panel.querySelector('.forecast')
 if(forecast)forecast.textContent=atTime(Date.now()+2*B.phaseMs)
}
setInterval(updateNest,1000)
document.addEventListener('visibilitychange',updateNest)
function shell(id){
 const n=tides.indexOf(id)
 if(n>=0)return '<i class="shell tideEgg" style="background-position:'+((n%4)*100/3)+'% '+(Math.floor(n/4)*50)+'%" aria-hidden="true"></i>'
 return '<i class="shell '+id+'" aria-hidden="true"></i>'
}
function jobCard(j,busyDen){
 const d=dragon(j.egg),breeding=j.name==='Breeding',random=j.mode==='wild',g=profile(j.egg)
 const shellArt=wildEgg(d.element,g.tier)
 const label=random?(breeding?'Wild pairing':tiers[g.tier]+' · '+d.element):d.name
 if(!j.remaining)return btn(shellArt+'<span>Hatch '+label+'<small>Tap to open · Ready</small></span>','crack:'+j.egg,'jobCard ripeEgg')
 return '<div class="jobCard">'+(breeding?'<div class="pairArt">'+(j.parents||d.recipe).map(id=>dragonArt(id)).join('')+'</div>':shellArt)+
 '<div><b>'+label+'</b> · <span data-egg="'+j.egg+'">'+j.name+' · '+clock(j.remaining)+'</span><progress max="'+B.phaseMs+'" value="'+(B.phaseMs-j.remaining)+'"></progress><small>'+
 (breeding?'Egg at '+atTime(j.pairedAt+B.phaseMs)+' · ':busyDen?'':'Den free · ')+'Ready at '+atTime(j.pairedAt+2*B.phaseMs)+'</small></div></div>'
}
function nest(){
 const jobs=nestJobs(s),owned=unlocked(s).map(d=>d.id)
 const pending=d=>jobs.some(j=>j.egg===d.id)
 const available=recipes.filter(d=>!pending(d)&&!owned.includes(d.id))
 const busyDen=jobs.some(j=>j.name==='Breeding')
 const needs=d=>[...(count()<d.unlock?[d.unlock+' campaign wins ('+count()+'/'+d.unlock+')']:[]),...d.recipe.filter(id=>!owned.includes(id)).map(id=>dragon(id).name)].join(' · ')
 const guide=available.sort((a,b)=>Number(!!needs(a))-Number(!!needs(b))||a.unlock-b.unlock).map(d=>btn(shell(d.id)+'<span><b>'+d.name+' · '+d.element+'</b><small>'+d.recipe.map(id=>dragon(id).name).join(' + ')+'</small><small>'+(needs(d)?'Needs '+needs(d):'Select parents')+'</small></span>','recipe:'+d.id,'recipeCard',!!needs(d))).join('')
 let body=jobs.map(j=>jobCard(j,busyDen)).join('')
 body+='<div class="modeBar">'+btn('Selective Breeding','selective',wild?'small':'primary small')+btn('Wild Breeding','wild',wild?'primary small':'small')+'</div>'
 if(!busyDen&&wild)body+=wildPanel()
 else if(!busyDen&&available.length){
   const parents=unlocked(s).filter(x=>available.some(d=>!needs(d)&&d.recipe.includes(x.id)))
   const d=child(),missing=d&&needs(d)
   const portrait=x=>btn(dragonArt(x.id)+x.name,'parent:'+x.id,'parentTile '+(pair.includes(x.id)?'chosen':''),pair.length===1&&!pair.includes(x.id)&&!available.some(y=>!needs(y)&&y.recipe.includes(pair[0])&&y.recipe.includes(x.id)))
   body+='<div class="denIntro"><b>Breeding Den</b><small>30 min breeding → 30 min hatching</small></div>'+
     (parents.length?'<div class="parents">'+parents.map(portrait).join('')+'</div>':'')+
     (d&&available.includes(d)?'<div class="prediction">'+dragonArt(d.id)+'<div><b>'+d.name+' · '+d.element+'</b>'+badge(d.id)+'<small>'+(missing?'Needs '+missing:'Guaranteed · Ready at <span class="forecast">'+atTime(Date.now()+2*B.phaseMs)+'</span>')+'</small></div>'+btn('Breed','mate','primary',!!missing)+'</div>':
     '<small>'+(!parents.length?'Clear more campaign stages to unlock the next pair.':pair.length===2?'No new hatchling for this pair.':pair.length?'Choose a matching partner.':'Choose two parents or select a recipe.')+'</small>')+
     '<details '+(!parents.length||!pair.length&&!jobs.length?'open':'')+'><summary>Breeding guide · '+available.length+' left</summary><div class="guide">'+guide+'</div></details>'
 }else if(!available.length&&!jobs.length)body+='<h3>All hatchlings collected!</h3>'+btn('Dragon Book','view:dragons','primary')
 modal('<div class="nestHub" data-phases="'+jobs.map(j=>j.egg+j.name).join('')+'"><div class="row spread"><h2>Dragon Nest</h2>'+btn('Close','close','small')+'</div>'+body+eggBook()+'<small class="nestNote">'+(busyDen?'Parents can battle. Hatching starts automatically after 30 min and takes 30 min.':'Progress continues offline. Ready eggs never expire.')+'</small></div>')
 paint()
}
function crack(id){
 const before=unlocked(s)
 if(!hatch(s,id))return
 pair=[];initialize(s);save();render();sound('win')
 const d=dragon(id),home=s.homes[id]
 const homes=s.sites.map((p,i)=>fits(s,id,i)?btn(homeName(i),'homeFor:'+id+':'+i,'small'):'').join('')
 const shell=wildEgg(d.element,profile(id).tier),first=newSpecies(s,before).length>0
 const scene=first?discovery(s,d,dragonArt,shell):'<div class="eyebrow">New hatchling · '+d.element+'</div><h2>'+nameOf(id)+'</h2>'+badge(id)+'<div class="born g'+profile(id).tier+'"><div class="release">'+shell+'</div>'+dragonArt(id)+'</div>'
 modal('<div class="nestHub'+(first?' firstEncounter':'')+'">'+scene+'<div class="hatchActions">'+(first?completedSet(d):'')+'<small>'+safe(profile(id).mutations.join(' · '))+'</small><b>Home · '+homeName(home)+'</b><div class="row editOptions">'+homes+(home!==-1?btn('Nursery','homeFor:'+id+':-1','small'):'')+'</div><div class="row editOptions">'+btn('Feed','care:'+id,'primary')+btn('Genes','genes:'+id)+btn('Nest','breed')+btn('Done','close')+'</div></div></div>');paint()
}
async function animateHit(ev){
 let to=document.getElementById(ev.target),from=document.getElementById(ev.target==='player'?'enemy':'player')
 if(ev.caster!==undefined)from=document.querySelector('.enemy[data-action="target:'+ev.caster+'"]')
 if(ev.source!==undefined)from=document.querySelector('.player[data-action="allyTag:'+ev.source+'"]')
 if(ev.receiver!==undefined)to=document.querySelector('.player[data-action="allyTag:'+ev.receiver+'"]')
 if(!to||!from)return
 let a=from.querySelector('canvas'),b=to.querySelector('canvas')
 let ms=matchMedia('(prefers-reduced-motion: reduce)').matches?1:ev.ability==='ultimate'?B.abilities.ultimateMs:ev.type==='special'?B.specialMs:B.shotMs
 if(ms>1&&ev.guardian)await guardianCast(a,b,battle.stage.trait,ev.guardian)
 else if(ms>1&&(ev.combo||ev.ability==='technique'||ev.ability==='ultimate'))await abilityCast(a,b,dragon(a.dataset.dragon).element,ms,ev.ability==='ultimate',ev.combo)
 else if(ms>1&&ev.type!=='heal'&&ev.type!=='burn')await cast(a,b,dragon(a.dataset.dragon).element,ev.type==='special',ms)
 if(!to.isConnected)return
 if(ev.type==='heal')to.classList.add('shielded')
 if(ms>1&&(ev.effect||ev.combo)){
   const flash=document.createElement('b')
   flash.className='comboBanner skillFlash '+(ev.combo?'reaction':ev.effect)
   flash.textContent=(ev.grade==='perfect'?'Perfect! · ':ev.grade==='good'?'Good! · ':'')+(ev.combo?.name||ev.effect)
   to.closest('.formation').append(flash)
   const affected=ev.effect==='Mend'?from:to
   if(ev.effect)affected.classList.add('cast'+ev.effect)
   const ring=document.createElement('span')
   ring.className='aura'
   ring.setAttribute('aria-hidden','true')
   for(let i=0;i<9;i++){
     const spark=document.createElement('i')
     spark.style.setProperty('--angle',i*40+'deg')
     ring.append(spark)
   }
   affected.append(ring)
   setTimeout(()=>ring.remove(),B.precision.feedbackMs)
   setTimeout(()=>flash.remove(),B.precision.feedbackMs)
 }
 if(ms>1&&(ev.passive||!ev.combo&&ev.source!==undefined&&ev.type==='special'||ev.text==='BREAK'||ev.text==='PERFECT')){
   const callout=document.createElement('b')
   callout.className='comboBanner'+(ev.passive?' passiveFlash':'')
   callout.textContent=ev.passive?ev.passive:ev.interrupted?ev.interrupted+' broken!':ev.text==='BREAK'?'Power Break!':ev.text==='PERFECT'?'Perfect Guard!':ev.hp?'Tag Strike ×2':'Tag KO!'
   to.closest('.formation').append(callout)
   setTimeout(()=>callout.remove(),B.tag.bannerMs)
 }
 if(ev.hp!==undefined){
   to.querySelector('.unitText em').textContent=ev.hp
   to.querySelector('.life i').style.width=ev.hp/ev.max*100+'%'
   if(!ev.hp)to.classList.add('knocked')
 }
 effects([ev],to);sound(ev.grade==='perfect'||ev.text==='BREAK'?'break':ev.type==='special'?'skill':'hit')
 await new Promise(r=>setTimeout(r,ms>1&&ev.text==='BREAK'?B.tag.bannerMs:ms*.65))
}
async function move(m){
 if(busy===battle||paused||done||view!=='battle')return
 let old=battle,copy=structuredClone(old);if(!act(copy,m))return;busy=old
 // The animation owns the current turn. Keep Pause available and avoid
 // offering another move until the committed result is on screen.
 const scene=app.querySelector('.combat')
 const pending=[...scene.querySelectorAll('.actions button:enabled,.abilityButton:enabled')]
 scene.setAttribute('aria-busy','true')
 for(const button of pending)button.disabled=true
 if(m.type==='switch'||m.type==='guard'){
   aim=null
   const field=document.querySelector('.formation')
   field.outerHTML=formation(battle.players,battle.enemies,m.type==='switch'?m.index:battle.p,battle.e,battle.e,true)
   document.querySelectorAll('.formation canvas').forEach(c=>drawDragon(c,c.dataset.dragon))
 }
 try{
   for(const ev of copy.events){
     const foe=ev.target==='enemy'
     const unit=foe?copy.enemies[m.target??old.e]:copy.players[m.type==='switch'||m.type==='tag'?m.index:old.p]
     const power=!foe&&ev.type==='hit'&&(ev.guardian||copy.turn%B.powerInterval===0)
     const hp=ev.type==='heal'&&m.type==='guard'?Math.min(unit.max,old.players[old.p].hp+guardHealing(old.players[old.p])):unit.hp
     await animateHit({...ev,receiver:!foe&&m.type==='tag'?m.index:undefined,hp:ev.hp??hp,max:unit.max,type:power?'special':ev.type})
     if(battle!==old||paused)return
   }
   if(battle===old)resolveMove(m)
 }finally{
   if(busy===old)busy=false
   if(scene.isConnected){
     scene.removeAttribute('aria-busy')
     for(const button of pending)button.disabled=false
   }
 }
}
function duel(){
 if(!room&&new Set(s.team.map(id=>profile(id).species)).size<3)return '<section class="panel pad stack"><h2>Friendly duel</h2><p>PvP needs three different species. Wild dragons fight at equal power.</p>'+btn('Choose team','view:dragons','primary')+(localStorage.getItem('duelCode')?btn('Reopen last room','room:read'):'')+'</section>'
 if(!room)return '<section class="panel pad lounge"><div class="duelArt"><div class="bookName">'+emblem(3)+'<h2>Friendly duel</h2></div><p>Three dragons each. Equal power. After '+B.duelLimit+' turns, total health breaks a tie.</p><div class="team">'+s.team.map(id=>'<div class="dragon-mini">'+dragonArt(id)+'<strong>'+nameOf(id)+'</strong></div>').join('')+'</div></div><div class="challenge"><h3>Invite a friend</h3>'+btn('Create room','room:new','primary')+'<label for="code">Or enter a room code</label><input id="code" maxlength="8" autocomplete="off" placeholder="Room code" autocapitalize="characters">'+btn('Join room','room:join')+(localStorage.getItem('duelCode')?btn('Reopen last room','room:read'):'')+'</div></section>'
 const {state:q,me,code}=room,other=1-me,end=q.winner!==null,wait=q.turn%2!==me||end
 if(q.teams.length<2)return '<section class="panel pad stack"><h2>'+code+'</h2><p>Ask a friend to enter this code in PvP. The room lasts 24 hours.</p>'+btn('Close room','room:leave')+'</section>'
 let team=q.teams[me],p=team[q.active[me]],e=q.teams[other][q.active[other]]
 const hit=Math.round(B.duelAtk*multiplier(dragon(p.id).element,dragon(e.id).element)*(e.shield?B.guardReduction:1))
 return '<section class="panel encounter combat"><div class="battle-head"><strong>'+safe(code)+'</strong><span>'+(end?q.winner===2?'Draw':q.winner===me?'Victory!':'Defeat':wait?'Opponent’s turn':'Your turn')+'</span>'+focusMeter(p)+btn(end?'New duel':'Forfeit',end?'forget':'surrender','small')+'</div>'+
 formation(team,q.teams[other],q.active[me],q.active[other],q.active[other],wait,true)+
 '<div class="battle-log">'+(q.last?'Turn '+q.turn+' · '+(q.last.hit?q.last.hit+' damage':q.last.type==='guard'?'Shield':'Switch'):'Tap an ally to switch')+' · '+q.teams[other].filter(x=>x.hp).length+' rivals left</div><div class="actions">'+btn('Attack · '+hit,'play:attack','primary',wait)+btn(dragon(p.id).skill,'play:skill','ultimate',wait||p.focus<B.skillCost)+btn('Shield','play:guard','',wait)+'</div></section>'

}
async function requestRoom(op,type,index){
 if(pending){if(op!=='read')toast('Updating room. Try again in a moment.');return}pending=true
 try{
 let key=localStorage.getItem('duelKey')||crypto.randomUUID();localStorage.setItem('duelKey',key)
 let code=op==='join'?document.querySelector('#code').value.trim().toUpperCase():room?.code||localStorage.getItem('duelCode')
 let res=await fetch(SUPABASE_URL+'/functions/v1/duel',{method:'POST',headers:{apikey:PUBLISHABLE_KEY,'Content-Type':'application/json'},body:JSON.stringify({op,key,code,team:s.team.map(id=>profile(id).species),rev:room?.rev,move:{type,index:Number(index)}}),signal:AbortSignal.timeout(12000)})
 let data=await res.json();if(!res.ok)throw Error(({400:'Check your code or move.',404:'Room missing or expired.',409:'Room changed or already full. Try again.',403:'You cannot join this room.'})[res.status]||'Unable to open room')
 if(op==='leave'){forget();return}
 if(room?.code===data.code&&room.rev>=data.rev)return
 let last=data.state.last
 if(room&&last?.hit&&view==='duel')await animateHit({target:last.me===data.me?'enemy':'player',text:'−'+last.hit,type:last.type==='skill'?'special':'hit'})
 room=data;localStorage.setItem('duelCode',room.code);if(view==='duel')render()
 }catch(e){toast(e.message)}finally{pending=false}
}
function forget(){room=null;localStorage.removeItem('duelCode');closeModal();render()}
setInterval(()=>{if(view==='duel'&&room&&room.state.winner===null&&!document.hidden&&navigator.onLine)requestRoom('read')},B.duelPoll)

if(location.hash==='#league')view='league'
if(['#emberfall','#adventure','#world','#collection','#nursery'].includes(location.hash))view='world'
window.addEventListener('hashchange',()=>{
 if(['#emberfall','#adventure','#world','#collection','#nursery'].includes(location.hash)&&view!=='battle'&&!room){
   closeModal();view='world';render()
 }else if(view==='world'&&!['#emberfall','#adventure','#world','#collection','#nursery','#league'].includes(location.hash))closeWorld()
 else if(location.hash==='#league'&&view!=='battle'&&view!=='league'&&!room){
   closeModal();view='league';render()
 }else if(view==='league'&&location.hash!=='#league')closeLeague()
})
render();cacheOnly();
sb.auth.getSession().then(({data})=>{if(sessionPending)return connectAccount(data.session?.user||null)}).catch(()=>{if(sessionPending)connectAccount(null)});
sb.auth.onAuthStateChange((event,session)=>{if(['SIGNED_IN','SIGNED_OUT','INITIAL_SESSION','USER_UPDATED'].includes(event))setTimeout(()=>connectAccount(session?.user||null),0)});