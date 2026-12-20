import {book,ids} from '../../docs/lab/bloodline/book.mjs'
import {chapters,trials,goalText} from './routes.mjs'
import {openLeague,totals,marks,gate,week,badge,equip,available,teamFor,matchById,matches} from './progress.mjs'
import {play,warm} from './bridge.mjs'

const name=id=>book[id].name
const face=id=>'<i class="skyFace" aria-label="'+name(id)+'" style="background-size:'+100*ids.length+'% 100%;background-position:'+100*ids.indexOf(id)/(ids.length-1)+'% center"></i>'
const art=id=>'<img src="./lab/bloodline/'+id+'.webp" alt="" draggable="false">'
const star=(active=true)=>'<svg class="skyStar '+(active?'lit':'')+'" viewBox="0 0 32 32" aria-hidden="true"><path d="m16 2 4.3 8.8 9.7 1.5-7 6.8 1.7 9.7-8.7-4.6-8.7 4.6L9 19.1l-7-6.8 9.7-1.5Z"/></svg>'
const back='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="m14 5-7 7 7 7" stroke="currentColor" fill="none" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg>'
const locked='<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5Z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/></svg>'
const sign=n=>String(n).padStart(2,'0')
const stars=n=>'<span class="skyStars">'+marks(n).map(star).join('')+'</span>'
const count=(l,list=matches)=>totals(l,list).stars+' / '+list.length*3
const today=(l,i)=>new Date(l.since+week*i).toLocaleDateString('en-GB',{day:'numeric',month:'short'})
const goals=m=>[m.hero?'Win using '+name(m.hero):'Win the battle',...m.goals.map(id=>goalText[id])]

export function portal(save,emblem){
 const s=save.skyLeague
 const mark=ids.includes(s?.crest)?badge(s,s.crest):null
 const symbol=mark?'<i class="skyBadge" data-rank="'+mark.rank+'" title="'+mark.name+' · '+name(s.crest)+'">'+face(s.crest)+'</i>':emblem(11)
 const subtitle=s?.records?totals(s).stars+' / '+matches.length*3+' stars'+(mark?' · '+mark.name:' · Continue'):'11 dragons · 3 vs 3'
 return '<button class="leaguePortal" data-action="league">'+symbol+'<span><b>Sky League</b><small>'+subtitle+'</small></span><strong>Battle ›</strong></button>'
}

function viewCard(l,m){
 const rec=l.records[m.id]
 const bits=rec?.bits||0
 const wing=teamFor(l,m)
 const portrait=(id,n)=>'<div class="skyFoe foe'+n+'">'+art(id)+'<span>'+name(id)+'</span></div>'
 const rank=['Practice','Veteran','Expert'][m.arena]
 return '<div class="skyCard" data-sky-area="'+m.arena+'">'+
  '<div class="skyScene"><div class="skyTitle"><small>'+rank+(rec?' · Best '+rec.best+' turns':'')+'</small><h2>'+m.name+'</h2></div>'+
  '<div class="skyLineup">'+[1,0,2].map(i=>portrait(m.foes[i],i)).join('')+'</div></div>'+
  '<div class="skyBrief"><div class="skyObjectives">'+goals(m).map((g,i)=>'<div class="'+(bits&(1<<i)?'skyDone':'')+'">'+star(bits&(1<<i))+'<span>'+g+'</span></div>').join('')+'</div>'+
  '<p class="skyHint">'+m.hint+'</p>'+
  '<div class="skyBattle"><div class="skyTeam" aria-label="Squad">'+wing.map(face).join('')+'</div><button class="skyGold" data-fight="'+m.id+'">'+(rec?'Replay':'Battle')+' <span>›</span></button></div></div></div>'
}
function navigation(l,c,selected){
 const chapter=chapters[c],list=chapter.matches,points=totals(l,list)
 const note=totals(l).stars===matches.length*3?'All 249 stars earned. The fleet salutes you!':
   c===chapters.length-1&&points.wins===list.length?'The fleet is home. Collect the remaining stars.':
   points.wins===list.length&&c+1<l.open?'Next chapter open · '+chapters[c+1].name:
   points.wins===list.length&&c+1===l.open?'Collect '+(gate-points.stars)+' more star'+(gate-points.stars===1?'':'s')+' here to open the next chapter early.':chapter.story
 return '<div class="skyChapter"><button type="button" data-archive><span><small>Chapter '+sign(c+1)+' / '+chapters.length+'</small><b>'+chapter.name+' <span>▾</span></b></span><strong>'+star()+points.stars+' / 18</strong></button>'+
   '<p>'+note+'</p></div>'+
   '<div class="skyTrail">'+list.map((m,i)=>{
     const active=selected.id===m.id,entry=l.records[m.id],ok=available(l,m)
     return '<button data-pick="'+m.id+'" aria-pressed="'+active+'" aria-label="'+(i+1)+' · '+m.name+(ok?' · '+totals(l,[m]).stars+' stars':' · Locked')+'" '+(ok?'':'disabled')+'><b>'+(ok?(i===5?'♛':i+1):locked)+'</b>'+stars(entry?.bits||0)+'</button>'
   }).join('')+'</div>'
}
function trialPicker(l,selected){
 return '<div class="skyChapter skyTrial"><small>Dragon trials · '+count(l,trials)+' stars</small><b>'+name(selected.hero)+'</b>'+
   '<p>Take a turn with '+name(selected.hero)+' and win to earn a crest.</p></div>'+
   '<div class="skyChoices">'+trials.map(m=>'<button data-pick="'+m.id+'" aria-pressed="'+(selected===m)+'" aria-label="'+name(m.hero)+'">'+face(m.hero)+stars(l.records[m.id]?.bits||0)+'</button>').join('')+'</div>'
}
function gallery(l){
 const unlocked=totals(l,trials).wins
 return '<div class="skyCollection"><div class="skyChapter"><small>'+unlocked+' of 11 crests</small><b>Flight honours</b><p>Win a trial to claim a crest. Use that dragon in 6, 18 and 36 different victories to reach Silver, Gold and Crown. Crests change your appearance only.</p></div><div class="skyBadges">'+trials.map(m=>{
   const id=m.hero,mark=badge(l,id),on=l.crest===id
   return '<button class="skyBadge" data-rank="'+(mark?.rank??-1)+'" '+(mark?'data-equip="'+id+'" aria-pressed="'+on+'"':'data-pick="'+m.id+'"')+'>'+
     '<span>'+face(id)+'</span><b>'+name(id)+'</b><small>'+(mark?mark.name+' · '+mark.count+(mark.next?' / '+mark.next:' wins'):'Trial open')+'</small>'+
     '<strong>'+(mark?on?'Equipped ✓':'Equip':'Try ›')+'</strong></button>'
 }).join('')+'</div></div>'
}
function chaptersPanel(l,c){
 return '<div class="skyDialogHead"><h2>Chapters</h2><button data-dismiss aria-label="Close">×</button></div>'+
  '<p>Win six battles and collect 12 stars to open the next chapter early. Another chapter becomes available each week from your first visit. Open chapters stay forever.</p>'+
  '<div class="skyList">'+chapters.map((ch,i)=>'<button data-chapter="'+i+'" aria-pressed="'+(i===c)+'" '+(i<l.open?'':'disabled')+'><small>'+sign(i+1)+'</small> '+ch.name+
     '<strong>'+(i<l.open?star()+count(l,ch.matches):locked+' '+today(l,i))+'</strong></button>').join('')+'</div>'
}
function how(l){
 return '<div class="skyDialogHead"><h2>Sky League</h2><button data-dismiss aria-label="Close">×</button></div>'+
 '<h3>Pick a team</h3><p>Choose any three of the 11 dragons under Squad in battle. All are free, with equal training. Your campaign levels, buildings and food stay separate.</p>'+
 '<h3>Plan your hit</h3><p>Hold a spell to compare targets. Drag to cast, or tap a spell, pick a dragon and tap Cast. Mark a rival and switch dragons for an elemental combo. The main hit gains 25% when a teammate completes the combo.</p>'+
 '<h3>Earn stars</h3><p>Win to earn the first star. Meet the other goals in any winning attempts. Stars add up across replays. Losses cost nothing. Trials also require the featured dragon to take a turn.</p>'+
 '<h3>Set your pace</h3><p>Win all six battles and earn 12 stars in a chapter to sail on. A new chapter also opens every seven days, even while you are away. Nothing expires. Start any Dragon trial today.</p>'+
 '<h3>Combat 7.0</h3><p>Pause a fight to return here. Progress saves after each win. The first visit needs an internet connection to store the arena for offline play.</p><button class="skyGold" data-dismiss>Got it</button>'
}

export function mountLeague(root,owner,store,valid,leave){
 warm()
 const previous=JSON.stringify(owner.skyLeague)
 const initial=openLeague(owner)
 if(JSON.stringify(initial)!==previous)store()
 let tab='route',c=chapters.slice(0,initial.open).findIndex(x=>!x.matches.every(m=>initial.records[m.id]))
 if(c<0)c=initial.open-1
 const first=()=>chapters[c].matches.find(m=>!owner.skyLeague.records[m.id])||chapters[c].matches[5]
 let selected=first(),trial=trials.find(m=>!initial.records[m.id])||trials[0],battle=null
 const controller=new AbortController(),opts={signal:controller.signal}
 const current=()=>tab==='route'?selected:trial
 root.innerHTML='<section id="skyLeague" aria-label="Sky League"><div class="skyHub"></div><dialog class="skyDialog"></dialog></section>'
 const field=root.firstElementChild,hub=field.querySelector('.skyHub'),dialog=field.querySelector('dialog')
 function refresh(){
   if(battle||!valid())return
   const l=owner.skyLeague
   const scroll=hub.querySelector('.skyChoices')?.scrollLeft||0
   const nav=[['route','Voyage'],['trials','Dragon trials'],['crests','Crests']]
   hub.innerHTML='<header class="skyTop"><button aria-label="Back to Arena" data-close-league>'+back+'</button><h1>Sky League</h1><button class="skyTotal" data-help aria-label="League guide and total stars">'+star()+count(l)+' <i>?</i></button></header>'+
    '<div class="skyTabs">'+nav.map(([key,label])=>'<button data-league-tab="'+key+'" aria-pressed="'+(key===tab)+'">'+label+'</button>').join('')+'</div>'+
    (tab==='crests'?gallery(l):'<div class="skyPage"><div class="skyRoute">'+(tab==='route'?navigation(l,c,selected):trialPicker(l,trial))+'</div>'+viewCard(l,current())+'</div>'+
    '<div class="skyFoot">'+(tab==='route'&&c+1<l.open&&chapters[c].matches.every(m=>l.records[m.id])?'<button data-chapter="'+(c+1)+'">Next chapter ›</button>':tab==='route'&&c+1===l.open&&l.open<chapters.length?'<button data-archive>Next chapter · 6 wins + 12 stars or '+today(l,l.open)+'</button>':'<button data-help>11 free dragons · Unlimited attempts</button>')+'</div>')
   const picker=hub.querySelector('.skyChoices')
   if(picker){
     picker.scrollLeft=scroll
     const card=picker.querySelector('[aria-pressed=true]')
     const box=picker.getBoundingClientRect(),r=card.getBoundingClientRect()
     if(r.right>box.right||r.left<box.left)picker.scrollLeft+=r.left-box.left-(box.width-r.width)/2
   }
 }
 function recheck(){
   if(!valid()||battle||document.hidden)return
   const last=owner.skyLeague.open
   if(openLeague(owner).open!==last){store();refresh()}
 }
 const timer=setInterval(recheck,60000)
 window.addEventListener('pageshow',recheck,opts)
 document.addEventListener('visibilitychange',recheck,opts)
 field.addEventListener('click',e=>{
   const b=e.target.closest('button')
   if(battle||!b||b.disabled||!valid())return
   const d=b.dataset,l=owner.skyLeague
   if(b.hasAttribute('data-close-league'))return leave()
   if('help' in d||'archive' in d){
     dialog.innerHTML='help' in d?how(l):chaptersPanel(l,c)
     dialog.showModal();dialog.scrollTop=0;return
   }
   if('dismiss' in d){dialog.close();return}
   if(d.leagueTab)tab=d.leagueTab
   if(d.chapter!==undefined&&+d.chapter<l.open&&chapters[+d.chapter]){
     dialog.close();c=+d.chapter;selected=first();tab='route'
   }
   if(d.pick){
     const m=matchById.get(d.pick)
     if(!available(l,m))return
     if(m.hero){trial=m;tab='trials'}else selected=m
   }
   if(d.equip&&equip(owner,l.crest===d.equip?null:d.equip))store()
   if(d.fight){
     const m=current()
     if(m.id!==d.fight||!available(l,m))return
     hub.inert=true
     battle=play(field,m,owner,store,valid,()=>{
       battle=null;hub.inert=false
       if(!valid())return
       const list=chapters[c].matches
       if(tab==='route'&&owner.skyLeague.records[m.id]&&list[list.indexOf(m)+1])selected=list[list.indexOf(m)+1]
       refresh()
       hub.querySelector('[data-fight]')?.focus({preventScroll:true})
     })
     return
   }
   refresh()
   if(d.leagueTab||d.pick||d.chapter!==undefined)field.scrollTop=0
   if(d.equip)hub.querySelector('[data-equip="'+d.equip+'"]')?.focus({preventScroll:true})
 },opts)
 document.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&!battle&&!dialog.open)leave()
 },opts)
 refresh()
 return ()=>{controller.abort();clearInterval(timer);battle?.();dialog.close()}
}
