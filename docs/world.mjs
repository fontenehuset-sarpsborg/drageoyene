import {BALANCE as B, dragon, regionStars, trialOpen, masterOpen} from './game.mjs'

const route=[[7,72],[16,53],[10,28],[24,29],[39,57],[48,73],[46,34],[59,26],[74,56],[83,73],[80,26],[93,28]]
const chests=[[24,75],[59,58],[93,61]]
const at=([x,y])=>'style="left:'+x+'%;top:'+y+'%"'
function trail(clears){
 const lines=route.slice(1).map(([x,y],i)=>{
   const [a,b]=route[i]
   return '<path class="'+(clears[i]?'sailed':'')+'" d="M'+a+' '+b+' Q'+(a+x)/2+' '+(Math.max(b,y)+6)+' '+x+' '+y+'"/>'
 }).join('')
 return '<svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none"><g>'+lines+'</g><g class="dots">'+lines+'</g></svg>'
}
export function chart(s,current,region,art,icon,master=false){
 const clears=master?s.masterClears||{}:s.clears
 const stages=master?B.masterStages:B.stages
 const starsAt=r=>master?stages.slice(r*4,r*4+4).reduce((n,t)=>n+(clears[t.master]?.medals||0),0):regionStars(s,r)
 const toggle=masterOpen(s,0)?'<button class="routeToggle" data-action="'+(master?'storyMap':'masterMap')+'">'+(master?'Story':'Master')+' ›</button>':icon(14)
 const tabs=B.trials.map((t,i)=>'<button data-action="region:'+i+'" aria-pressed="'+(i===region)+'">'+t.region+' <span>★ '+starsAt(i)+'/12</span></button>')
 const nodes=stages.map((t,i)=>{
   const locked=master?!masterOpen(s,i):i>0&&!clears[i-1],stars=clears[i]?.medals||0
   const type=t.trait==='mini'?'Miniboss':t.trait?'Guardian':''
   const label=[(master?'Master ':'')+(i+1),t.name,type,locked?'Locked':stars+' stars'].filter(Boolean).join(' · ')
   return '<button class="port '+type+'" '+at(route[i])+' data-action="'+(master?'masterNode:':'node:')+i+'" aria-label="'+label+'" title="'+label+'" '+(locked?'disabled':current===i?'aria-current="step"':'')+'>'+
     (type?art(t.foes[t.boss],2):'')+'<b>'+(i+1)+'</b>'+
     (locked?'<i aria-hidden="true"></i>':'<small>'+'★'.repeat(stars)+'☆'.repeat(3-stars)+'</small>')+'</button>'
 })
 const secrets=master?[]:B.trials.map((t,i)=>trialOpen(s,i)?'<button class="cache" '+at(chests[i])+' data-action="secret:'+i+'" aria-label="'+t.name+(s.trials?.[i]?' completed':' challenge')+'">'+icon(15)+(s.trials?.[i]?'<b>✓</b>':'')+'</button>':'')
 const hints=B.trials.map((t,i)=>{
   const text=master?'Master · '+starsAt(i)+'/12 ★':trialOpen(s,i)?t.name+(s.trials?.[i]?' · Complete':' · Tap the chest'):'Hidden trial · '+regionStars(s,i)+'/'+B.atlas.starsToReveal+' stars'
   return '<span data-hint="'+i+'" '+(i===region?'':'hidden')+'>'+text+'</span>'
 })
 return '<section class="worldChart'+(master?' masterRoute':'')+'"><div class="ports">'+tabs.join('')+'</div>'+
   '<div class="strait"><div class="journey">'+trail(clears)+nodes.join('')+secrets.join('')+'</div></div>'+
   '<div class="chartFoot">'+toggle+hints.join('')+'<strong>★ '+B.trials.reduce((n,_,i)=>n+starsAt(i),0)+'/36</strong></div></section>'
}
export function center(region,scroll=true){
 const el=document.querySelector('.strait')
 if(!el)return
 if(scroll)el.scrollLeft=(region+.5)*el.scrollWidth/3-el.clientWidth/2
 document.querySelectorAll('.ports button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===region)))
 document.querySelectorAll('[data-hint]').forEach((e,i)=>e.hidden=i!==region)
}
export function briefing(t){
 if(t.trial!==undefined)return 'Defeat all three in '+t.target+' turns or fewer.'
 if(!t.trait)return ''
 const pct=n=>Math.round(Math.abs(1-n)*100)+'%'
 const effects={mini:'Miniboss · Extra health and attack',ward:'Reef Ward · First hit deals '+pct(B.atlas.ward)+' less damage',root:'Root Armor · Basic attacks deal '+pct(B.atlas.rootGuard)+' less damage',fury:'Fury · Attack rises '+pct(B.atlas.stormFury)+' at half health'}
 const cfg=B.encounters,ability=cfg.guardians[t.trait]
 const phase=ability?'<span class="phaseNote">'+ability.name+' at '+Math.round(cfg.threshold*100)+'% · '+ability.hint+'</span>':''
 return dragon(t.foes[t.boss]).name+' · '+effects[t.trait]+phase
}
