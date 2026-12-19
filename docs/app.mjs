import {artwork,portraits,buildings} from './atlas.mjs'
import {sb,api,leaderboard,loadProgress,writeProgress} from './cloud.mjs';
import {BALANCE as B,clearField,dragon,dayKey,DAILY_TEAM,dailyStage,createBattle,act,result,newSave,unlocked,upgradeCost,claim,multiplier,startPair,eggPhase,hatch} from './game.mjs';
import {drawDragon,drawLandscape} from './art.mjs';
const app=document.querySelector('#app'), KEY='vindfarerne-save-1';
const readLocal=k=>{try{let v=JSON.parse(localStorage.getItem(k));return v?.version===1?v:newSave()}catch{return newSave()}};
let s=readLocal(KEY),account=null,revision=null,cloudReady=false,cloudStatus='Spill som gjest eller logg inn',syncTimer,syncing=false,dirty=false,conflict=false;
const localKey=()=>account?KEY+':'+account.id:KEY;
function cacheOnly(){try{localStorage.setItem(localKey(),JSON.stringify(s));if(account)localStorage.setItem(localKey()+':sync',JSON.stringify({revision,dirty:dirty||syncing,conflict}))}catch{}}
async function syncCloud(){if(!account||!cloudReady||!navigator.onLine||syncing||conflict||!dirty)return;
 let user=account.id,snapshot=JSON.parse(JSON.stringify(s));syncing=true;dirty=false;
 try{let next=await writeProgress(user,snapshot,revision);if(account?.id!==user)return;if(next===null){conflict=true;dirty=true;cloudStatus='En annen enhet har nyere progresjon. Velg hent fra skyen i kontomenyen.'}else{revision=next;cloudStatus='Synkronisert med skyen'}}
 catch(e){if(account?.id===user){dirty=true;cloudStatus='Lagret lokalt. Skyen er utilgjengelig.'}}
 finally{syncing=false;cacheOnly();if(dirty&&!conflict&&account?.id===user)syncTimer=setTimeout(syncCloud,15000);if(view==='online'&&!document.activeElement?.matches('input'))render()}}
async function connectAccount(user){if(account?.id===user?.id)return;
 clearTimeout(syncTimer);cacheOnly();account=user||null;revision=null;cloudReady=false;dirty=false;conflict=false;
 if(!account){s=readLocal(KEY);cloudStatus='Spill som gjest eller logg inn';render();return}
 let uid=account.id,hasCache=localStorage.getItem(localKey())!==null;
 s=hasCache?readLocal(localKey()):readLocal(KEY);
 try{let meta=JSON.parse(localStorage.getItem(localKey()+':sync'));if(meta){revision=meta.revision;dirty=!!meta.dirty;conflict=!!meta.conflict}}catch{}
 cloudStatus='Henter skyprogresjon …';render();
 try{let row=await loadProgress(uid);if(account?.id!==uid)return;
 if(row){if(dirty){if(revision!==row.revision){conflict=true;cloudStatus='Lokal progresjon er bevart. Skyen har en annen versjon.'}else cloudStatus='Synkroniserer lokale endringer'}else{revision=row.revision;s=row.save;cloudStatus='Synkronisert med skyen'}}else{revision=null;cloudStatus='Kopierer lokal progresjon til kontoen';dirty=true}cacheOnly();
 cloudReady=true;await syncCloud()}catch(e){if(account?.id===uid)cloudStatus='Skyen er utilgjengelig. Lokal progresjon beholdes.'}
 if(view!=='battle')render();
}
async function loadCloud(){if(!account)return;try{let row=await loadProgress(account.id);if(row){s=row.save;revision=row.revision}else revision=null;conflict=false;dirty=!row;cloudReady=true;cacheOnly();cloudStatus='Skyprogresjon hentet';await syncCloud();closeModal();render();toast('Skyprogresjon hentet')}catch(e){toast(e.message)}}
function accountDialog(){if(view==='battle')return;
 if(account){modal('<h2>Konto</h2><p>'+safe(account.email||'Innlogget spiller')+'</p><p>'+safe(cloudStatus)+'</p><div class="stack">'+btn('Synkroniser nå','sync','primary')+btn('Hent skyprogresjon (erstatter lokal kontoprogress)','loadcloud','ghost')+btn('Logg ut','logout','ghost')+btn('Lukk','close','ghost')+'</div>');return}
 modal('<h2>Spillerkonto</h2><p>Logg inn for skyprogresjon og resultatliste. Du kan fortsatt spille som gjest.</p><div class="stack"><label for="email">E-post</label><input id="email" type="email" autocomplete="email" placeholder="din e-post"><label for="password">Passord</label><input id="password" type="password" minlength="8" autocomplete="current-password" placeholder="Minst 8 tegn">'+btn('Logg inn','login','primary')+btn('Opprett konto','signup')+btn('Fortsett som gjest','close','ghost')+'</div>')}
async function authAction(signup){let email=document.querySelector('#email')?.value.trim(),password=document.querySelector('#password')?.value;if(!email||!password||password.length<8){toast('Skriv e-post og minimum 8 tegn i passord.');return}
 try{let reply=signup?await sb.auth.signUp({email,password,options:{emailRedirectTo:'https://fontenehuset-sarpsborg.github.io/drageoyene/'}}):await sb.auth.signInWithPassword({email,password});
 if(reply.error)throw reply.error;
 if(reply.data.session){closeModal();await connectAccount(reply.data.user);toast('Innlogget!')}else{closeModal();toast('Sjekk e-posten for å bekrefte kontoen.')}}
 catch(e){toast(e.message)}
}
let view='home',battle=null,stageIndex=0,mode='campaign',paused=false,done=false,earned=0,unlockedNow=[],audio,installPrompt,toastTimer,board=[],online=!!navigator.onLine,boardStatus='',submission='',battleDate='';
const E={'Glo':'✹','Flod':'≋','Rot':'❧','Storm':'ϟ'};
function safe(t){return String(t??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))}
function save(){if(account){dirty=true;clearTimeout(syncTimer);syncTimer=setTimeout(syncCloud,1200)}cacheOnly()}
function toast(t){let el=document.querySelector('#toast');el.textContent=t;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2800)}
function sound(kind='click'){if(s.muted)return;try{audio??=new (window.AudioContext||window.webkitAudioContext)();audio.resume();const now=audio.currentTime;let freqs=kind==='win'?[330,440,550,660]:kind==='hit'?[180,90]:kind==='skill'?[380,220,580]:[460];freqs.forEach((f,i)=>{let o=audio.createOscillator(),g=audio.createGain();o.type=kind==='hit'?'triangle':'sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,now+i*.08);g.gain.exponentialRampToValueAtTime(.075,now+i*.08+.012);g.gain.exponentialRampToValueAtTime(.0001,now+i*.08+.17);o.connect(g).connect(audio.destination);o.start(now+i*.08);o.stop(now+i*.08+.18)})}catch{}}
const medal=n=>'★'.repeat(n||0)+'☆'.repeat(3-(n||0));
const count=()=>Object.keys(s.clears).length;
const next=()=>B.stages.findIndex((_,i)=>!s.clears[i]);
const title=t=>'<div class="section-head"><h2>'+t+'</h2></div>';
const btn=(label,action,cls='',disabled=false)=>'<button class="'+cls+'" data-action="'+action+'" '+(disabled?'disabled':'')+'>'+label+'</button>';
const elem=d=>'<span class="tag element-'+d.element+'">'+E[d.element]+' '+d.element+'</span>';
const dragonArt=id=>'<canvas data-dragon="'+id+'" aria-label="Illustrasjon av '+dragon(id).name+'"></canvas>';
function header(){return '<header class="top"><div class="brand"><img class="brand-icon" src="./icon-192.png" alt=""><div><div class="brand-name">Drageøyene</div><div class="subtitle">VINDFARERNE</div></div></div><div class="stats"><span class="pill gold">◈ '+s.coins+'</span><span class="pill teal">✦ '+count()+'/12</span>'+btn(account?'Konto ✓':'Logg inn','account','small ghost',view==='battle')+btn(s.muted?'Lyd av':'♪ Lyd','sound','small ghost')+'</div></header>'}
function nav(){return '<nav class="nav">'+[['home','⌂','Øya'],['map','✦','Kart'],['dragons','♧','Drager'],['duel','⚔','PvP'],['online','◎','Daglig']].map(([id,icon,name])=>btn('<b>'+icon+'</b>'+name,'view:'+id,view===id?'active':'')).join('')+'</nav>'}
function collection(){let u=unlocked(s).map(d=>d.id);return '<section class="panel pad"><div class="section-head"><div><div class="eyebrow">Dragebok</div><h2>Samlingen</h2></div><div class="pill gold">'+u.length+' / '+B.dragons.length+'</div></div><p class="muted" style="margin-bottom:14px">Tre drager i laget. Trykk «Velg lag» for å erstatte en av de aktive dragene. Oppgraderinger gjelder kampanjen.</p><div class="collection">'+B.dragons.map(d=>{let l=s.levels[d.id]||1,owns=u.includes(d.id),on=s.team.includes(d.id),canHatch=!!d.recipe&&count()>=d.unlock&&d.recipe.every(id=>u.includes(id));return '<article class="panel dragon-card '+(!owns?'locked':'')+'">'+dragonArt(d.id)+'<div class="row spread"><h3>'+d.name+'</h3>'+elem(d)+'</div><p>'+(owns?'Nivå '+l+' · '+(d.hp+(l-1)*B.levelHp)+' HP · '+(d.atk+(l-1)*B.levelAttack)+' ATK':d.recipe?'Klekkes med '+d.recipe.map(id=>dragon(id).name).join(' + ')+' etter '+d.unlock+' seire':'Oppdages ved '+d.unlock+' fullførte ekspedisjoner')+'</p><div class="row">'+(owns?btn(on?'I laget ✓':'Velg lag','team:'+d.id,on?'ghost':'small',on)+btn(l===B.maxLevel?'Maks nivå':'◈ '+upgradeCost(l)+' · Oppgrader','upgrade:'+d.id,'small',l===B.maxLevel||s.coins<upgradeCost(l)):canHatch?btn('Åpne redet','breed','primary small'):'<span class="muted">🔒 Låst</span>')+'</div></article>'}).join('')+'</div></section>'}
function onlineView(){return '<div class="layout"><section class="panel pad stack"><div class="eyebrow">Fellesarena</div><h2>Dagens ekspedisjon</h2><p>Alle får samme tre drager og motstandere, uavhengig av oppgraderinger. Spill også uten nett; resultatet kan sendes inn når du er online samme dag.</p><div class="team">'+DAILY_TEAM.map(id=>'<div class="dragon-mini">'+dragonArt(id)+'<strong>'+dragon(id).name+'</strong>'+elem(dragon(id))+'</div>').join('')+'</div>'+btn('Spill utfordringen','daily','primary')+'<div class="notice">Beste lokale poengsum i dag: <b>'+(s.daily[dayKey()]?.score||0)+'</b></div><label for="name">Visningsnavn på resultatlisten</label><input id="name" maxlength="24" placeholder="Ditt kallenavn" value="'+safe(s.name)+'">'+btn('Send dagens beste resultat','publish','',!s.daily[dayKey()]||!online||!account)+'<p class="muted">'+(account?safe(cloudStatus):'Logg inn for å sende resultater.')+'</p><p class="muted">'+safe(submission)+'</p></section><section class="panel pad stack"><div class="row spread"><h2>Resultatliste</h2>'+btn('↻','refresh','small')+'</div><p class="muted">'+safe(boardStatus||'Laster inn …')+'</p><div>'+board.map((r,i)=>'<div class="board-row"><b class="gold">'+(i+1)+'</b><span>'+safe(r.name)+'</span><b>'+r.score+'</b></div>').join('')+'</div><hr style="border:0;border-top:1px solid #ffffff20;width:100%"><h3>Varsler og installasjon</h3><p class="muted">Frivillig varsel når en ny fellesarena er tilgjengelig. Ingen påminnelser om å spille eller kjøpe.</p>'+btn('Aktiver pushvarsler','notify','ghost')+btn('Slå av pushvarsler','unnotify','ghost small')+btn('Installer på hjemskjermen','install','ghost')+'<p class="muted">'+(online?'Online':'Offline – kampanjen er tilgjengelig')+'</p></section></div>'}
function render(){unmount?.();unmount=null;app.innerHTML='<main class="app">'+header()+(view==='battle'?battleView():view==='home'?home():view==='duel'?duel():view==='map'?map():view==='dragons'?collection():onlineView())+(view==='battle'?'':nav())+'</main>';document.querySelectorAll('[data-dragon]').forEach(c=>drawDragon(c,c.dataset.dragon));document.querySelectorAll('[data-landscape]').forEach(c=>drawLandscape(c,count(),c.dataset.landscape==='arena'));let root=document.querySelector('#havly');if(root)showIsland(root);let canvas=document.querySelector('#world,#atlas');if(canvas){world(canvas,view==='map',sites());let sea=canvas.closest('.sea');if(view==='home')sea.scrollLeft=(sea.scrollWidth-sea.clientWidth)/2}}
function start(i,daily=false){if(!daily&&(i<0||i>=B.stages.length||(i>0&&!s.clears[i-1])))return;stageIndex=i;mode=daily?'daily':'campaign';battleDate=dayKey();battle=createBattle(daily?dailyStage(battleDate):B.stages[i],daily?DAILY_TEAM:s.team,daily?{}:s.levels);if(!daily)for(let x of battle.players){let buff=(level(6)+level(1+B.elements.indexOf(dragon(x.id).element)))*B.hpBuff;x.max+=buff;x.hp+=buff;x.atk+=level(5)*B.atkBuff}view='battle';paused=false;done=false;earned=0;unlockedNow=[];render();scrollTo(0,0)}
function fighter(unit,enemy){let d=dragon(unit.id);return '<div class="fighter '+(enemy?'enemy':'player')+'" id="'+(enemy?'enemy':'player')+'"><div class="fighter-info"><div class="row spread"><strong>'+d.name+'</strong>'+elem(d)+'</div><div class="hp"><i style="width:'+unit.hp/unit.max*100+'%"></i></div><div class="row spread"><small>'+unit.hp+' / '+unit.max+' HP</small><small class="focus">'+(enemy?'':'◆'.repeat(unit.focus)+'◇'.repeat(B.focusMax-unit.focus))+'</small></div></div>'+dragonArt(unit.id)+'</div>'}
function battleView(){let p=battle.players[battle.p],e=battle.enemies[battle.e],md=multiplier(dragon(p.id).element,dragon(e.id).element),dis=paused||done;return '<section class="panel"><div class="arena"><canvas class="arena-bg" data-landscape="arena"></canvas><div class="battle-head"><div><strong>'+battle.stage.name+'</strong><div class="muted">Trekk '+battle.turn+' · Mål ≤ '+battle.stage.target+' · Fiender '+battle.enemies.filter(x=>x.hp>0).length+'/'+battle.enemies.length+'</div></div>'+btn('Pause ⏸','pause','small ghost',done)+'</div><div class="fighters">'+fighter(p,false)+fighter(e,true)+'</div></div><div class="battle-log">'+safe(battle.log[0])+' · '+(md>1?'Elementfordel ×'+md:md<1?'Elementulempe ×'+md:'Nøytral matchup')+( (battle.turn+1)%3===0?' · ⚠ Kraftangrep varslet':'')+'</div><div class="actions">'+btn('<strong>⚔ Angrep</strong><small>+1 fokus</small>','move:attack','primary',dis)+btn('<strong>✦ '+dragon(p.id).skill+'</strong><small>Koster 2 fokus</small>','move:skill','',dis||p.focus<B.skillCost)+btn('<strong>◈ Forsvar</strong><small>Skjold · helbredelse · +1 fokus</small>','move:guard','',dis)+'</div><div class="bench"><span class="muted">Bytt drage:</span>'+battle.players.map((x,i)=>btn(dragon(x.id).name+' · '+x.hp+' HP','switch:'+i,battle.p===i?'selected':'',dis||battle.p===i||x.hp===0)).join('')+'</div><div class="notice">Elementer: Glo → Rot → Storm → Flod → Glo. Pilen betyr at elementet til venstre er sterkt mot det neste.</div></section>'}
function modal(content){document.querySelector('.modal-back')?.remove();let el=document.createElement('div');el.className='modal-back';el.innerHTML='<section class="modal" role="dialog" aria-modal="true">'+content+'</section>';document.body.append(el);el.querySelector('button')?.focus()}
function closeModal(){document.querySelector('.modal-back')?.remove()}
function effects(events){for(let ev of events){let el=document.querySelector('#'+ev.target);if(!el)continue;let f=document.createElement('span');f.className='float '+ev.type;f.textContent=ev.text;el.append(f);el.classList.add('shake');for(let i=0;i<10;i++){let p=document.createElement('i'),angle=i*Math.PI/5;p.className='spark';p.style.setProperty('--x',Math.cos(angle)*60+'px');p.style.setProperty('--y',Math.sin(angle)*60+'px');el.append(p)}setTimeout(()=>{f.remove();el.classList.remove('shake');el.querySelectorAll('.spark').forEach(x=>x.remove())},700)}}
function resolveMove(m){if(view!=='battle'||paused||done)return;if(!act(battle,m))return;let events=battle.events;render();sound(m.type==='skill'?'skill':'hit');if(battle.status!=='active'){done=true;if(battle.status==='won'){sound('win');let before=unlocked(s).map(d=>d.id);if(mode==='campaign'){earned=claim(s,stageIndex,battle);unlockedNow=unlocked(s).filter(d=>!before.includes(d.id));}else{let r=result(battle);if(r.score>(s.daily[battleDate]?.score||0))s.daily[battleDate]={score:r.score,moves:battle.moves};s.high=Math.max(s.high,r.score)}save()}render();setTimeout(showResult,300)}}
function showResult(){if(view!=='battle'||!done)return;let won=battle.status==='won',r=result(battle);modal('<div class="eyebrow">'+(won?'Ekspedisjon fullført':'Laget trenger hvile')+'</div><div class="medals">'+(won?medal(r.medals):'✧')+'</div><h2>'+(won?'Seier!':'Prøv igjen')+'</h2><p>'+(won?r.score+' poeng · '+battle.turn+' trekk'+(earned?' · ◈ '+earned+' opptjent':''):'Bytt drage når elementet er ugunstig, og forsvar når kraftangrep varsles.')+'</p>'+unlockedNow.map(d=>'<div class="notice gold">Ny drage oppdaget: '+d.name+'</div>').join('')+'<div class="stack">'+(won&&mode==='campaign'&&stageIndex<11?btn('Neste ekspedisjon','start:'+(stageIndex+1),'primary'):'')+(won&&mode==='daily'?btn('Se resultatliste','view:online','primary'):'')+btn('Spill igjen','retry',won?'':'primary')+btn('Tilbake til '+(mode==='campaign'?'kartet':'fellesarenaen'),'view:'+(mode==='campaign'?'map':'online'),'ghost')+'</div>')}
function pause(){if(view!=='battle'||done)return;paused=true;modal('<h2>Pause</h2><p>Ta den tiden du trenger. Ingen nedtelling.</p><div class="stack">'+btn('Fortsett','resume','primary')+btn('Start kampen på nytt','retry')+btn('Avslutt kampen','view:'+(mode==='campaign'?'map':'online'),'ghost')+'</div>')}
async function fetchBoard(){boardStatus='Laster …';if(view==='online')render();try{board=await leaderboard(dayKey());boardStatus=board.length?'Dagens beste · UTC':'Ingen innsendte resultater ennå.'}catch{board=[];boardStatus='Resultatlisten er utilgjengelig uten spillserver.'}if(view==='online')render()}
async function publish(){let d=s.daily[dayKey()];if(!d)return;let name=s.name.trim();if(!name){toast('Velg et kallenavn først.');return}submission='Sender …';render();try{let j=await api('score',{method:'POST',body:JSON.stringify({name,moves:d.moves,date:dayKey()})});submission='Resultat verifisert og lagret: '+j.score+' poeng.';await fetchBoard()}catch(e){submission='Kunne ikke sende: '+e.message;render()}}
async function notify(){try{if(!account){accountDialog();return;}if(!('serviceWorker'in navigator)||!('PushManager'in window)||!('Notification'in window))throw Error('Push støttes ikke her. På iPhone må spillet åpnes fra hjemskjermen.');let permission=await Notification.requestPermission();if(permission!=='granted')throw Error('Varsler er ikke tillatt.');let reg=await navigator.serviceWorker.ready;let {key}=await api('push-key');let bytes=Uint8Array.from(atob(key.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-key.length%4)%4)),c=>c.charCodeAt(0));let sub=await reg.pushManager.getSubscription()||await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:bytes});await api('subscribe',{method:'POST',body:JSON.stringify(sub)});toast('Pushvarsler aktivert!')}catch(e){toast(e.message)}}
async function unnotify(){try{let reg=await navigator.serviceWorker.getRegistration(),sub=await reg?.pushManager?.getSubscription();if(!sub){toast('Ingen aktive varsler.');return}let endpoint=sub.endpoint;await sub.unsubscribe();try{await api('unsubscribe',{method:'POST',body:JSON.stringify({endpoint})})}catch{}toast('Pushvarsler slått av.')}catch(e){toast('Kunne ikke slå av varsler: '+e.message)}}
async function install(){if(installPrompt){await installPrompt.prompt();installPrompt=null}else modal('<h2>Installer spillet</h2><p>På iPhone: Åpne i Safari, trykk Del og velg Legg til på Hjem-skjerm. På Android: bruk menyen i Chrome og velg Installer app. Bruk deretter ikonet på hjemskjermen.</p>'+btn('Lukk','close','primary'))}
document.addEventListener('input',e=>{if(e.target.id==='name'){s.name=e.target.value;save()}});
document.addEventListener('click',async e=>{let target=e.target.closest('[data-action]');if(!target||target.disabled)return;let [a,v,w]=target.dataset.action.split(':');sound();switch(a){
case 'account':accountDialog();break;
case 'login':await authAction(false);break;
case 'signup':await authAction(true);break;
case 'logout':if(dirty)await syncCloud();if(dirty){toast('Lokal progresjon er ikke synkronisert. Prøv igjen med nett.');break}await sb.auth.signOut();closeModal();await connectAccount(null);break;
case 'sync':if(!cloudReady){toast('Skyen er utilgjengelig. Bruk Hent skyprogresjon etter å ha fått nett, eller logg inn på nytt.')}else{dirty=true;await syncCloud();closeModal();render();toast(cloudStatus)}break;
case 'loadcloud':modal('<h2>Hent skyprogresjon?</h2><p>Dette erstatter kontoens lokale progresjon på denne enheten.</p><div class="stack">'+btn('Hent fra skyen','confirmcloud','primary')+btn('Avbryt','close','ghost')+'</div>');break;
case 'confirmcloud':await loadCloud();break;
case 'editIsland':building=!building;render();break;
case 'clearField':if(clearField(s,+v)){save();closeModal();render();sound('win');toast('Tomten er klar')}break;
case 'lot':lot(+v);break;
case 'node':node(+v);break;
case 'build':construct(+v,+w);break;
case 'relocate':moving=+v;closeModal();render();break;
case 'cancelmove':moving=-1;render();break;
case 'breed':pair=[];nest();break;
case 'parent':pair=pair.includes(v)?pair.filter(x=>x!==v):[...pair.slice(-1),v];nest();break;
case 'mate':if(child()&&startPair(s,child().id)){save();render();nest();sound('win')}break;
case 'crack':crack();break;
case 'room':closeModal();await requestRoom(v);break;
case 'play':await requestRoom('play',v,w);break;
case 'forget':forget();break;
case 'surrender':modal('<h2>Gi opp?</h2><p>Vennen din vinner duellen.</p>'+btn('Gi opp','room:leave')+btn('Fortsett','close'));break;
case 'view':moving=-1;closeModal();view=v;paused=false;battle=null;render();scrollTo(0,0);if(v==='online')fetchBoard();break;
case 'sound':s.muted=!s.muted;save();render();break;
case 'start':closeModal();start(Number(v));break;
case 'daily':closeModal();start(0,true);break;
case 'retry':closeModal();start(stageIndex,mode==='daily');break;
case 'move':move({type:v});break;
case 'switch':move({type:'switch',index:Number(v)});break;
case 'pause':pause();break;
case 'resume':closeModal();paused=false;render();break;
case 'close':closeModal();break;
case 'team':if(unlocked(s).some(d=>d.id===v)&&!s.team.includes(v)){modal('<h2>Velg plass</h2><p>Hvem skal '+dragon(v).name+' erstatte?</p><div class="stack">'+s.team.map((id,i)=>btn(dragon(id).name,'replace:'+v+':'+i)).join('')+btn('Avbryt','close','ghost')+'</div>')}break;
case 'replace':if(unlocked(s).some(d=>d.id===v)&&!s.team.includes(v)&&[0,1,2].includes(Number(w))){s.team[Number(w)]=v;save();closeModal();render()}break;
case 'upgrade':{let l=s.levels[v]||1,c=upgradeCost(l);if(unlocked(s).some(d=>d.id===v)&&l<B.maxLevel&&s.coins>=c){s.coins-=c;s.levels[v]=l+1;save();render();toast(dragon(v).name+' er nå nivå '+(l+1))}break}
case 'refresh':fetchBoard();break;case 'publish':publish();break;case 'notify':notify();break;case 'unnotify':unnotify();break;case 'install':install();break;
}});
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e});
window.addEventListener('online',()=>{online=true;if(dirty)syncCloud();if(view==='online')fetchBoard()});window.addEventListener('offline',()=>{online=false;if(view==='online')render()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&view==='battle'&&!done&&!paused)pause()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&view==='battle'){if(paused){paused=false;closeModal();render()}else pause()}});
if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
import {plots,route,world} from './world.mjs'
import {SUPABASE_URL,PUBLISHABLE_KEY} from './cloud-config.mjs'
let moving=-1,pair=[],busy=false,room=null,pending=false
const sites=()=>s.sites??=Array.from({length:9},(_,i)=>i===4?{t:0,l:1}:null)
const level=t=>sites().find(x=>x?.t===t)?.l||0
const pin=(pt,html,action,cls='',disabled=false)=>'<button class="pin '+cls+'" style="left:'+pt[0]+'%;top:'+pt[1]+'%" data-action="'+action+'" '+(disabled?'disabled':'')+'>'+html+'</button>'
let flat=false,unmount,building=false
function home(){
 if(flat)return flatHome()
 const n=next()<0?11:next()
 const markers=sites().map((p,i)=>{
   const debris=s.debris?.[i]
   const label=p?B.plots[p.t][0]+(p.t?' · '+p.l:s.egg?' •':''):debris?'Rydd '+debris.toLowerCase():'＋'
   return btn(label,'lot:'+i,'marker '+(p?'house':debris?'brush':'vacant'),moving>=0&&!!p)
 }).join('')
 return '<section id="havly" class="'+(building||moving>=0?'editing':'')+'">'+markers+
 '<div class="islandName"><strong>Havly</strong><small>'+unlocked(s).length+' drager · Rekord '+s.high+'</small></div><div class="lens"><button aria-label="Zoom inn" data-camera="1.3">+</button><button aria-label="Sentrer øya" data-camera="0">⌖</button><button aria-label="Zoom ut" data-camera=".77">−</button></div>'+
 '<div class="islandActions">'+(moving>=0?btn('Velg tomt · Avbryt','cancelmove'):btn(building?'Ferdig':'Bygg','editIsland')+btn(nestLabel(),'breed')+btn('Spill · '+(n+1),'start:'+n,'primary'))+'</div></section>'
}
function showIsland(root){
 const fail=()=>{if(root.isConnected){flat=true;render()}}
 Promise.all([import('./island.mjs'),artwork()]).then(([{mount},images])=>{
   if(root.isConnected)unmount=mount(root,sites(),s.team.map(id=>({...dragon(id),habitat:B.elements.indexOf(dragon(id).element)+1})),s.debris||{},fail,images,portraits,buildings)
 }).catch(err=>{console.warn('Havly bruker 2D',err);fail()})
}
function flatHome(){
 const n=next()<0?11:next()
 return '<section class="sea panel"><div class="arch"><canvas id="world"></canvas>'+plots.map((pt,i)=>{let p=sites()[i];return pin(pt,p?B.plots[p.t][0]+(p.t?' · '+p.l:s.egg?' •':''):s.debris?.[i]?'Rydd':'＋','lot:'+i,p?'built':'empty')}).join('')+s.team.map((id,i)=>'<div class="roam r'+i+'">'+dragonArt(id)+'</div>').join('')+'</div><div class="crest"><small>DRAGEØYENE</small><h2>Havly</h2><small>'+unlocked(s).length+' drager · Rekord '+s.high+'</small></div><div class="dock">'+(moving>=0?btn('Velg ledig tomt · Avbryt','cancelmove'):btn(nestLabel(),'breed')+btn('PvP','view:duel')+btn('Spill · '+(n+1),'start:'+n,'primary'))+'</div></section><p class="muted tip">Trykk + for å bygge. Trykk på et bygg for å flytte eller oppgradere det.</p>'
}
function map(){
 return '<section class="sea panel"><div class="arch"><canvas id="atlas"></canvas>'+route.map((pt,i)=>pin(pt,(i+1)+'<small>'+medal(s.clears[i]?.medals)+'</small>','node:'+i,'node '+(next()===i?'current':''),i>0&&!s.clears[i-1])).join('')+'</div></section><p class="tip">Havly　→　Mosekrone　→　Nordseil　 ·　'+Object.values(s.clears).reduce((a,b)=>a+b.medals,0)+'/36 ★</p>'
}
function node(i){let st=B.stages[i];modal('<b class="gold">'+st.region+' · '+(i+1)+'</b><h2>'+st.name+'</h2><div class="team">'+st.foes.map(id=>'<div class="dragon-mini">'+dragonArt(id)+elem(dragon(id))+'</div>').join('')+'</div><p>★ Seier　★ Maks '+st.target+' trekk　★ Alle overlever</p><div class="stack">'+btn('Start kamp','start:'+i,'primary')+btn('Tilbake','close')+'</div>');paint()}
function paint(){document.querySelectorAll('.modal [data-dragon]').forEach(c=>drawDragon(c,c.dataset.dragon))}
const benefit=(t,l)=>!t?'Kombiner to drager og klekk egg':t===5?'Alle får +'+l*B.atkBuff+' angrep':(t===6?'Alle':B.elements[t-1])+' får +'+l*B.hpBuff+' HP'
function lot(i){
 const obstacle=s.debris?.[i]
 if(obstacle&&!sites()[i]){
   const price=B.removal[obstacle]
   modal('<h2>Rydd '+obstacle.toLowerCase()+'?</h2><p>Tomt '+(i+1)+' blir ledig med en gang. Du har ◈ '+s.coins+'.</p><div class="stack">'+btn('Rydd · ◈ '+price,'clearField:'+i,'primary',s.coins<price)+btn('Avbryt','close')+'</div>')
   return
 }
 let p=sites()[i]
 if(moving>=0&&!p){sites()[i]=sites()[moving];sites()[moving]=null;moving=-1;save();render();sound('win');return}
 if(!p){modal('<h2>Bygg på øya</h2><p>◈ '+s.coins+' · Bonuser gjelder kampanjen.</p><div class="stack">'+B.plots.map(([name,c,n],t)=>!t||level(t)?'':btn(name+' · '+(count()<n?'Krever '+n+' seire':'◈ '+c)+'<br><small>'+benefit(t,1)+'</small>','build:'+i+':'+t,'',count()<n||s.coins<c)).join('')+btn('Lukk','close')+'</div>');return}
 let c=B.plots[p.t][1]+B.buildStep*p.l
 modal('<h2>'+B.plots[p.t][0]+'</h2><p>'+benefit(p.t,p.l)+'</p><div class="stack">'+(!p.t?btn('Åpne redet','breed','primary'):p.l<B.buildMax?btn('Oppgrader · ◈ '+c,'build:'+i+':'+p.t,'primary',s.coins<c):'Maks nivå')+btn('Flytt','relocate:'+i)+btn('Lukk','close')+'</div>')
}
function construct(i,t){
 if(s.debris?.[i])return
 let p=sites()[i],l=p?.l||0,[name,c,n]=B.plots[t];c+=B.buildStep*l
 if(!t||count()<n||l>=B.buildMax||s.coins<c||(p?p.t!==t:level(t)))return
 s.coins-=c;sites()[i]={t,l:l+1};save();closeModal();render();sound('win');toast(name+' · '+benefit(t,l+1))
}
function child(){return B.dragons.find(d=>d.recipe&&pair.length===2&&d.recipe.every(id=>pair.includes(id)))}
function clock(ms){
 const sec=Math.ceil(ms/1000)
 return Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')
}
function nestLabel(){
 const phase=eggPhase(s)
 return !phase?'Par drager':phase.remaining?phase.name+' '+clock(phase.remaining):'Hent unge'
}
function updateNest(){
 if(!s.egg)return
 const phase=eggPhase(s)
 const badge=document.querySelector('.islandActions [data-action="breed"],.dock [data-action="breed"]')
 if(badge)badge.textContent=nestLabel()
 const live=document.querySelector('#nestTimer')
 if(!live)return
 if(!phase.remaining){nest();return}
 live.textContent=phase.name+' · '+clock(phase.remaining)
 live.nextElementSibling.value=B.phaseMs-phase.remaining
}
setInterval(updateNest,1000)
document.addEventListener('visibilitychange',updateNest)
function nest(){
 if(s.egg){
   const phase=eggPhase(s),d=dragon(s.egg)
   if(phase.remaining){
     const end=new Date(s.pairedAt+2*B.phaseMs).toLocaleTimeString('nb-NO',{hour:'2-digit',minute:'2-digit'})
     modal('<div class="eyebrow">Drageredet</div><h2>'+d.name+'</h2><div class="previewPet">'+dragonArt(d.id)+'</div><h3 id="nestTimer"></h3><progress max="'+B.phaseMs+'"></progress><p>30 min parring → 30 min klekking</p><p>Klar kl. '+end+'. Du kan spille videre eller lukke spillet.</p>'+btn('Tilbake','close','primary'))
     paint();updateNest()
   }else{
     modal('<h2>'+d.name+' er klar!</h2><button class="egg" data-action="crack" aria-label="Hent unge"></button><p>Trykk på egget for å hente dragen.</p>'+btn('Senere','close'))
   }
   return
 }
 const d=child(),parents=unlocked(s).filter(x=>B.dragons.some(y=>y.recipe?.includes(x.id)))
 modal('<h2>Drageredet</h2><p>Velg to foreldre. Begge kan fortsatt kjempe.<br>30 min parring + 30 min klekking.</p><div class="team">'+parents.map(x=>btn(dragonArt(x.id)+x.name,'parent:'+x.id,'dragon-mini '+(pair.includes(x.id)?'picked':''))).join('')+'</div><p>'+(d?(s.hatched.includes(d.id)?'Allerede klekket':d.name+' · '+(count()<d.unlock?'Krever '+d.unlock+' seire':'Klar for parring')):pair.length===2?'Ingen hybrid for dette paret':'Velg et par')+'</p>'+btn('Par drager','mate','primary',!d||s.hatched.includes(d.id)||count()<d.unlock)+'<p class="muted">'+B.dragons.filter(x=>x.recipe).map(x=>x.recipe.map(id=>dragon(id).name).join(' + ')+' → '+x.name+' ('+x.unlock+' seire)').join('<br>')+'</p>'+btn('Lukk','close'));paint()
}
function crack(){
 let id=s.egg;if(!id||!hatch(s,id))return
 pair=[];save();render();sound('win');modal('<h2>'+dragon(id).name+'</h2><div class="born">'+dragonArt(id)+'</div><p>Ny drage i samlingen!</p>'+btn('Velg lag','view:dragons','primary'));paint()
}
async function animateHit(ev){
 let to=document.getElementById(ev.target),from=document.getElementById(ev.target==='player'?'enemy':'player')
 if(!to||!from)return
 let a=from.querySelector('canvas'),b=to.querySelector('canvas'),x=a.getBoundingClientRect(),y=b.getBoundingClientRect(),dx=y.left-x.left
 let ms=matchMedia('(prefers-reduced-motion: reduce)').matches?1:B.shotMs
 if(ev.type!=='heal'){
 a.animate([{translate:'0'},{translate:dx*.16+'px -12px'},{translate:'0'}],{duration:ms})
 let orb=document.createElement('div');orb.className='bolt';orb.style.cssText='left:'+(x.left+x.width/2)+'px;top:'+(x.top+x.height*.44)+'px;color:'+dragon(a.dataset.dragon).color;document.body.append(orb)
 await orb.animate([{transform:'scale(.4)'},{transform:'translate('+dx*.52+'px,-32px) scale('+(ev.type==='special'?2:1)+')'},{transform:'translateX('+dx+'px)'}],{duration:ms}).finished;orb.remove()
 }
 effects([ev]);sound(ev.type==='special'?'skill':'hit');await new Promise(r=>setTimeout(r,ms*.65))
}
async function move(m){
 if(busy||paused||done||view!=='battle')return
 let old=battle,copy=structuredClone(old);if(!act(copy,m))return;busy=true
 try{for(let ev of copy.events){await animateHit(ev);if(battle!==old)return}if(battle===old)resolveMove(m)}finally{busy=false}
}
function duel(){
 if(!room)return '<section class="panel pad stack"><h2>Venneduell</h2><p>Inviter en venn med en romkode. Tre drager hver, lik styrke. Bygg og nivåer gir ingen fordel. Ved '+B.duelLimit+' trekk avgjør samlet helse.</p><div class="team">'+s.team.map(id=>'<div class="dragon-mini">'+dragonArt(id)+dragon(id).name+'</div>').join('')+'</div>'+btn('Lag rom','room:new','primary')+'<input id="code" maxlength="8" placeholder="Romkode" autocapitalize="characters">'+btn('Bli med','room:join')+(localStorage.getItem('duelCode')?btn('Gjenåpne sist brukte rom','room:read'):'')+'</section>'
 const {state:q,me,code}=room,other=1-me,end=q.winner!==null,wait=q.turn%2!==me||end
 if(q.teams.length<2)return '<section class="panel pad stack"><h2>'+code+'</h2><p>Be en venn åpne PvP og skrive denne koden. Rommet varer i ett døgn.</p>'+btn('Lukk rom','room:leave')+'</section>'
 let team=q.teams[me],p=team[q.active[me]],e=q.teams[other][q.active[other]]
 return '<section class="panel"><div class="arena"><canvas class="arena-bg" data-landscape="arena"></canvas><div class="battle-head"><b>'+code+' · '+(end?q.winner===2?'Uavgjort':q.winner===me?'Seier!':'Tap':wait?'Vennens tur':'Din tur')+'</b>'+btn(end?'Ny duell':'Gi opp',end?'forget':'surrender','small')+'</div><div class="fighters">'+fighter(p,false)+fighter(e,true)+'</div></div><div class="battle-log">'+(q.last?'Trekk '+q.turn+' · '+(q.last.hit?q.last.hit+' skade':q.last.type==='guard'?'Skjold':'Bytte'):'Du starter til venstre')+' · Motstander har '+q.teams[other].filter(x=>x.hp).length+' igjen</div><div class="actions">'+btn('Angrip','play:attack','primary',wait)+btn('Spesial','play:skill','',wait||p.focus<B.skillCost)+btn('Skjold','play:guard','',wait)+'</div><div class="bench">'+team.map((x,i)=>btn(dragon(x.id).name+' '+x.hp,'play:switch:'+i,'',wait||x===p||!x.hp)).join('')+'</div></section>'
}
async function requestRoom(op,type,index){
 if(pending){if(op!=='read')toast('Oppdaterer rommet. Trykk igjen om et øyeblikk.');return}pending=true
 try{
 let key=localStorage.getItem('duelKey')||crypto.randomUUID();localStorage.setItem('duelKey',key)
 let code=op==='join'?document.querySelector('#code').value.trim().toUpperCase():room?.code||localStorage.getItem('duelCode')
 let res=await fetch(SUPABASE_URL+'/functions/v1/duel',{method:'POST',headers:{apikey:PUBLISHABLE_KEY,'Content-Type':'application/json'},body:JSON.stringify({op,key,code,team:s.team,rev:room?.rev,move:{type,index:Number(index)}}),signal:AbortSignal.timeout(12000)})
 let data=await res.json();if(!res.ok)throw Error(data.error||'Kan ikke åpne rom')
 if(op==='leave'){forget();return}
 if(room?.code===data.code&&room.rev>=data.rev)return
 let last=data.state.last
 if(room&&last?.hit&&view==='duel')await animateHit({target:last.me===data.me?'enemy':'player',text:'−'+last.hit,type:last.type==='skill'?'special':'hit'})
 room=data;localStorage.setItem('duelCode',room.code);if(view==='duel')render()
 }catch(e){toast(e.message)}finally{pending=false}
}
function forget(){room=null;localStorage.removeItem('duelCode');closeModal();render()}
setInterval(()=>{if(view==='duel'&&room&&room.state.winner===null&&!document.hidden&&navigator.onLine)requestRoom('read')},B.duelPoll)

render();cacheOnly();
sb.auth.getSession().then(({data})=>connectAccount(data.session?.user||null)).catch(()=>{});
sb.auth.onAuthStateChange((event,session)=>{if(['SIGNED_IN','SIGNED_OUT','INITIAL_SESSION','USER_UPDATED'].includes(event))setTimeout(()=>connectAccount(session?.user||null),0)});