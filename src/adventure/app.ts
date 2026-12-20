import {book} from '../../docs/species.mjs'
import {soundscape} from '../world/audio'
import {mountPuzzle} from './puzzles'
import {mountBattle} from './battle'
import {profile} from './combat.mjs'
import {chart,navigate,ink,symbol,searchHints} from './atlas'
import {quests} from './story.mjs'
import {encounter} from './encounters.mjs'
import {main,side,secrets,all,needs,available,done,nextSite,readAdventure,apply,resolve,level,reward,par,buildFight,modes} from './progress.mjs'

const root=document.querySelector<HTMLElement>('#game')!
const music=soundscape()
const lowMotion=matchMedia('(prefers-reduced-motion: reduce)')
let state:any,roster:string[]=[],token='',seq=0,muted=true
let current='',slot=0,playing=false,cleanup:(()=>void)|undefined
const send=(cmd:any)=>parent.postMessage({type:'wilds-step',token,cmd},location.origin)
function leave(){parent.postMessage({type:'wilds-leave',token},location.origin)}
function nursery(){parent.postMessage({type:'wilds-nursery',token},location.origin)}
function photo(id:string){return '../lab/bloodline/'+id+'.webp'}
function change(cmd:any){
 const next=apply(state,cmd,roster)
 if(next===state&&cmd.action!=='sound')return false
 state=next
 send({...cmd,seq:++seq})
 return true
}
function clear(){
 cleanup?.();cleanup=undefined
 playing=false;root.replaceChildren()
}
function syncAudio(){music.enable(!muted&&!playing&&!document.hidden)}
function notice(text:string){
 document.getElementById('awNotice')?.remove()
 const el=document.createElement('div')
 el.id='awNotice';el.setAttribute('role','status');el.textContent=text
 document.body.append(el);setTimeout(()=>el.remove(),5500)
}
const won=(id:string)=>done(state,id)
const total=(group:string[])=>group.filter(won).length
const crowns=()=>all.filter(id=>state.records[id]?.master).length
const rank=()=>total(all)===30?crowns()===15?'Emerald sovereign':'Keeper of the Wilds':won('m15')?'River guardian':'River expedition'
const partyArt=()=>'<span class="awTrio">'+state.party.map((id:string)=>'<img alt="" src="'+photo(id)+'">').join('')+'</span>'
const starRow=(bits=0)=>'<span class="awStars" aria-label="'+[1,2,4].filter(x=>x&bits).length+' of 3 stars">'+[1,2,4].map(i=>'<i class="'+(bits&i?'lit':'')+'">'+ink('star')+'</i>').join('')+'</span>'
const cap=(word:string)=>word[0].toUpperCase()+word.slice(1)
const locationName=(id:string)=>({m:'Chapter',s:'Detour',h:'Secret'})[id[0]]+' '+id.slice(1)
const kind=(id:string)=>['Puzzle','Battle','Guardian','Final boss'][encounter(id)?1+encounter(id).boss:0]
const round=(id:string,key:string,label:string)=>'<button id="'+id+'" class="awRound" aria-label="'+label+'" title="'+label+'">'+ink(key)+'</button>'
function map(focus=nextSite(state)||'m15'){
 clear();current=''
 const hidden=focus[0]==='h'&&!won(focus)
 const finished=total(all)===30,search=hidden?searchHints[focus]:''
 const text=hidden?'Find the glint':finished?'Revisit the crown':quests[focus].title
 root.innerHTML='<section class="aw awMap">'+chart(state,focus)+
  '<header class="awTop">'+round('leave','back','Back to Tidehaven')+
   '<div><small>Adventure World</small><h1>Emerald Wilds</h1></div>'+
   round('audio',muted?'mute':'audio',muted?'Turn sound on':'Mute sound')+
   '<button id="questLog" aria-label="Quest log">'+ink('book')+'<span>'+total(main)+'/15</span></button></header>'+
  '<div class="awLens">'+round('zoomIn','plus','Zoom in')+round('center','focus','Center mission')+round('zoomOut','minus','Zoom out')+'</div>'+
  '<footer class="awDock">'+
  '<button id="party">'+partyArt()+'<span>Team</span></button>'+
  '<div class="awMission"><div><small>'+(finished?rank():locationName(focus)+' · '+kind(focus))+'</small><h2>'+text+'</h2>'+
   (search?'<p>'+search+'</p>':'')+'</div>'+
  '<button id="go" class="awGold">'+(hidden?'Search':finished?'Replay':won(focus)?'Revisit':total(all)?'Continue':'Begin')+'</button></div></footer></section>'
 cleanup=navigate(root,focus,lowMotion.matches)
 root.querySelector<HTMLButtonElement>('#zoomOut')!.disabled=true
 root.querySelector<HTMLButtonElement>('#go')!.onclick=()=>brief(focus)
}
function panel(title:string,kicker:string,body:string,buttons:string,extra=''){
 clear()
 root.innerHTML='<section class="aw awShade"><div class="awPanel '+extra+'">'+
   '<header><small>'+kicker+'</small><h1>'+title+'</h1></header>'+
   '<div class="awScroll">'+body+'</div>'+
   '<footer><button id="backMap">'+ink('map')+' Map</button>'+buttons+'</footer></div></section>'
}
function journal(){
 const summary='<div class="awLedger"><span>'+ink('star')+all.reduce((v,id)=>v+(state.records[id]?.stars||0),0)+'/90</span>'+
   '<span>'+ink('gem')+total(secrets)+'/5</span><span>'+ink('crown')+crowns()+'/15 Master</span></div>'
 const rows=[main,side,secrets].map((group,index)=>{
   const title=['Main story','Side quests','Hidden places'][index]
   return '<h3>'+title+' · '+total(group)+'/'+group.length+'</h3>'+group.map(id=>{
    const active=available(state,id),hidden=index===2&&!won(id),r=state.records[id]
    const desc=!active?'Finish '+needs[id].filter(k=>!won(k)).map(locationName).join(', '):hidden?searchHints[id]:
      [kind(id),r?.turns?'Best '+r.turns+' turns':'',r?.master?'Master':''].filter(Boolean).join(' · ')
    return '<button class="awEntry" data-mission="'+id+'" '+(active?'':'disabled')+'>'+
      ink(!active?'lock':symbol(id))+'<span><b>'+(hidden?locationName(id):id.slice(1)+' · '+quests[id].title)+'</b><small>'+desc+'</small></span>'+
      (won(id)?starRow(r.bits):active?'›':'')+'</button>'
   }).join('')
 }).join('')
 panel('Quest log',rank()+' · '+total(all)+'/30',summary+rows,'<button id="toNext" class="awGold">'+(nextSite(state)?'Next quest':'Replay finale')+'</button>','awLog')
}
function openSite(id:string){
 if(!available(state,id))return
 if(id[0]==='h')map(id)
 else brief(id)
}
function training(id:string){
 const xp=state.xp[id],lv=level(state,id)
 return '<span class="awXp"><i style="width:'+(lv===10?100:xp%7*100/7)+'%"></i></span><small>Lv '+lv+' · '+(lv===10?'Max':xp%7+'/7 XP')+'</small>'
}
function party(){
 const id=state.party[slot],p=profile(id),d=book[id]
 const scroll=root.querySelector('.awRoster')?.scrollTop||0
 const lineup='<div class="awSlots">'+state.party.map((k:string,i:number)=>
  '<button data-slot="'+i+'" aria-pressed="'+(slot===i)+'"><img src="'+photo(k)+'" alt=""><b>'+book[k].name+'</b>'+training(k)+'</button>').join('')+'</div>'
 const info='<div class="awProfile"><b>'+d.elements.join(' / ')+' · '+d.role+'</b>'+
   '<p><strong>'+p.passive+'</strong> · '+p.effect+'</p><p><strong>'+p.moves.signature.name+'</strong> · '+p.moves.signature.desc+'</p></div>'
 const grid='<div class="awRoster">'+roster.map(k=>
   '<button data-dragon="'+k+'" aria-pressed="'+(id===k)+'"><img src="'+photo(k)+'" alt=""><b>'+book[k].name+'</b>'+
   '<small>'+(state.party.includes(k)?'Slot '+(state.party.indexOf(k)+1):'Lv '+level(state,k))+'</small></button>').join('')+'</div>'
 panel('Expedition team',roster.length+' of 50 species',lineup+info+'<h3>Choose a dragon for slot '+(slot+1)+'</h3>'+grid+
   '<p class="awHelp">Each win trains your trio. Adventure levels stay here. Hatch more species in the nursery.</p>',
   '<button id="nursery">Nursery</button>'+(current?'<button id="returnQuest" class="awGold">Ready</button>':''),'awTeam')
 root.querySelector('.awRoster')!.scrollTop=scroll
}
const modeHelp={story:'Gentle battles. Same XP and story.',classic:'Foes ease up after a defeat.',master:'Tougher foes. Win to earn a Master crown.'}
function brief(id:string){
 if(!available(state,id))return
 current=id
 const q=quests[id],r=state.records[id],spec=encounter(id,r?.failures,state.mode)
 const speech='<div class="awTale"><i></i><p>'+q.intro+'</p></div>'
 const enemies=spec?'<div class="awFoes"><h3>'+spec.enemyName+'</h3><div>'+spec.foes.map((k:string,i:number)=>
   '<figure><img src="'+photo(k)+'" alt=""><figcaption>'+(spec.boss&&i===0?ink('crown'):'')+book[k].name+'<small>'+book[k].elements.join(' · ')+'</small></figcaption></figure>').join('')+'</div></div>':''
 const difficulty=spec?'<div class="awModes">'+modes.map(k=>'<button data-mode="'+k+'" aria-pressed="'+(k===state.mode)+'">'+cap(k)+'</button>').join('')+
   '</div><p class="awHelp">'+modeHelp[state.mode]+'</p>':''
 const goals=spec?'<p class="awGoals">Win · All survive · '+par(id)+' turns or fewer</p>':''
 const team='<button id="party" class="awSelect">'+partyArt()+'<span>Team · +'+reward(state,id)+' XP each</span> ›</button>'
 panel(q.title,locationName(id)+' · '+kind(id),speech+'<h2>'+q.objective+'</h2>'+enemies+difficulty+goals+team+
   (won(id)?'<div class="awBest">'+starRow(r.bits)+(r.master?' Master':' Personal best')+'</div>':''),
  '<button id="beginQuest" class="awGold">'+(spec?'To battle':'Start puzzle')+'</button>','awBrief')
}
function begin(){
 const id=current
 clear();playing=true;syncAudio()
 const low=lowMotion.matches,spec=encounter(id)
 const back=()=>{brief(id);syncAudio()}
 const finish=(answer:any)=>{
   if(!playing)return
   const cmd={action:'attempt',id,...answer},before=state
   const result=resolve(before,cmd)
   if(!result||!change(cmd)){back();notice('This attempt could not be verified. Please try again.');return}
   debrief(id,before,result)
   syncAudio()
   music.play(result.won?'memory':'tap',state.party[0])
 }
 cleanup=spec?mountBattle(root,{state:buildFight(state,id),low,muted,title:quests[id].title,boss:spec.boss,enemyName:spec.enemyName,
  finish:moves=>finish({moves}),leave:back}):mountPuzzle(root,{id,low,muted,finish:answers=>finish({answers}),leave:back})
}
function debrief(id:string,before:any,result:any){
 const q=quests[id],r=state.records[id],spec=encounter(id)
 const {won:success,bits,turns,draw}=result
 const newPlaces=all.filter(k=>available(state,k)&&!available(before,k))
 const prize=success&&total(all)===30&&totalBefore(before)<30?'Keeper of the Wilds':success&&id==='m15'?'River guardian':''
 const title=success?prize||q.title:draw?'A standstill':'Regroup at the river'
 const speech=success?q.outro:spec.hint
 const gifts=success?'<div class="awGifts">'+state.party.map((k:string)=>
   '<div><img alt="" src="'+photo(k)+'"><b>'+book[k].name+'</b>'+training(k)+'<em>'+
     (level(state,k)>level(before,k)?'Level up!':level(before,k)===10?'Max level':'+'+reward(before,id)+' XP')+'</em></div>').join('')+'</div>':''
 const news=newPlaces.length?'<p class="awHelp">Opened '+newPlaces.map(k=>k[0]==='h'?'a hidden trail':quests[k].title).join(' · ')+'</p>':''
 const canContinue=success&&id[0]==='m'&&id!=='m15'
 const report=success?starRow(bits)+(turns?'<p class="awGoals">'+turns+' turns · Best '+r.turns+(state.mode==='master'?' · Master':'')+'</p>':''):''
 panel(title,success?(prize?'Title earned':kind(id)+' complete'):'Mira’s advice',report+
   '<div class="awTale"><i></i><p>'+speech+'</p></div>'+gifts+news,
   '<button id="nextQuest" class="awGold">'+(!success?'Try again':canContinue?'Next chapter':'Quest log')+'</button>','awResult')
 root.querySelector<HTMLButtonElement>('#nextQuest')!.onclick=()=>!success?brief(id):canContinue?brief(main[Number(id.slice(1))]):journal()
}
const totalBefore=(s:any)=>all.filter(id=>done(s,id)).length
root.addEventListener('click',event=>{
 const b=(event.target as HTMLElement).closest<HTMLButtonElement>('button')
 if(!b||b.disabled||playing||!b.closest('.aw'))return
 const {node,mission,secret,dragon,mode,slot:place}=b.dataset
 syncAudio()
 music.play(dragon?'select':'tap',dragon||state.party[0])
 if(node||secret)return brief((node||secret)!)
 if(mission)return openSite(mission)
 if(mode){change({action:'mode',mode});brief(current);return}
 if(place!==undefined){
   slot=Number(place)
   change({action:'party',party:state.party})
   party();return
 }
 if(dragon){
   const partyIds=[...state.party],i=partyIds.indexOf(dragon)
   if(i>=0)partyIds[i]=partyIds[slot]
   partyIds[slot]=dragon
   change({action:'party',party:partyIds});party();return
 }
 switch(b.id){
   case 'leave':leave();break
   case 'nursery':nursery();break
   case 'audio':
    muted=!muted;change({action:'sound',muted});syncAudio()
    b.innerHTML=ink(muted?'mute':'audio');b.title=muted?'Turn sound on':'Mute sound';b.setAttribute('aria-label',b.title)
    break
   case 'questLog':journal();break
   case 'party':slot=0;party();break
   case 'toNext':openSite(nextSite(state)||'m15');break
   case 'beginQuest':begin();break
   case 'returnQuest':brief(current);break
   case 'backMap':map();break
 }
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!playing&&state){if(root.querySelector('.awMap'))leave();else map()}
})
document.addEventListener('visibilitychange',syncAudio)
window.addEventListener('pagehide',()=>music.enable(false))
function init(d:any){
 token=d.token;roster=d.roster;muted=!!d.muted
 state=readAdventure(d.progress,roster)
 map()
 document.body.dataset.ready='true'
}
if(top===self)location.replace('../#adventure')
else{
 window.addEventListener('message',e=>{
   if(e.source!==parent||e.origin!==location.origin||!e.data)return
   const d=e.data
   if(d.type==='wilds-start'&&!token)init(d)
   if(!token||d.token!==token)return
   if(d.type==='wilds-warning')notice('Save unavailable. Free up storage before leaving.')
   if(d.type==='wilds-reset'){state=readAdventure(d.progress,roster);seq=d.seq;map();notice('Progress restored. Retry that quest.')}
 })
 parent.postMessage({type:'wilds-ready'},location.origin)
 if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>notice('Offline play will be available after a successful download.'))
}
