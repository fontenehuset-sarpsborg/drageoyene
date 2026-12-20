import {book} from '../../../docs/lab/bloodline/book.mjs'
import {ids,arenas} from '../../../docs/lab/arena/rules.mjs'
import {icon} from '../../../docs/lab/arena/icons.mjs'

type Match={id:string,name:string,arena:number,foes:string[],hint:string,goals:string[],hero?:string}
export type League=ReturnType<typeof league>
type Setup={match:Match,team:string[],mute:boolean,crest?:string|null,token:string}
type Move={actor:number,target:number,move:string}
const $=(id:string)=>document.getElementById(id)!
const trio=(team:unknown)=>Array.isArray(team)&&team.length===3&&new Set(team).size===3&&[...team].every(id=>ids.includes(id))
function valid(d:Setup){
 const m=d.match
 return m&&typeof m.id==='string'&&typeof d.token==='string'&&!!d.token&&typeof d.mute==='boolean'&&
   Number.isInteger(m.arena)&&arenas[m.arena]&&trio(d.team)&&trio(m.foes)&&
   (!m.hero||ids.includes(m.hero)&&d.team.includes(m.hero))&&(!d.crest||ids.includes(d.crest))&&
   Array.isArray(m.goals)&&m.goals.length===2&&[m.name,m.hint,...m.goals].every(t=>typeof t==='string')
}

// Only an explicitly embedded match can contact the host. A parent owns one
// match for this iframe's lifetime, including retries. No save crosses here.
export const embedded=location.hash==='#sky'&&parent!==self&&location.origin!=='null'
export function connectLeague(begin:(session:League)=>void){
 let receipt:League['receipt']|undefined
 $('board').inert=true
 window.addEventListener('message',event=>{
   if(event.origin!==location.origin||event.source!==parent)return
   const d=event.data
   if(d?.type==='sky-start'&&!receipt&&valid(d)){
     const session=league(d)
     receipt=session.receipt
     $('board').inert=false
     begin(session)
   }else if(d?.type==='sky-receipt')receipt?.(d)
 })
 parent.postMessage({type:'sky-ready',version:1},location.origin)
}

function league({team,mute,match,token,crest}:Setup){
 // Keep a frame from this document on the call stack. WebKit can discard
 // tail calls from a tap handler and report the parent as the sender.
 const post=(type:string,payload={})=>{parent.postMessage({type,token,...payload},location.origin)}
 const exit=()=>{post('sky-exit')}
 const hero=match.hero
 const needed=hero?book[hero].name+' must join and take a turn.':''
 document.body.dataset.league='true'
 document.title=match.name+' · Sky League'
 $('board').setAttribute('aria-label',document.title)
 $('squad').setAttribute('aria-label','Choose squad and inspect goals')
 $('arenas').hidden=true
 document.querySelector<HTMLElement>('#editor .filter')!.hidden=true
 document.querySelector('#settings small')!.textContent='SKY LEAGUE'
 const goals=document.createElement('section')
 goals.className='leagueGoals'
 const heading=document.createElement('strong')
 heading.textContent=match.name
 goals.append(heading)
 if(hero){
   const line=document.createElement('b')
   line.textContent=needed
   goals.append(line)
 }
 for(const goal of match.goals){
   const line=document.createElement('p')
   line.textContent=goal
   goals.append(line)
 }
 const hint=document.createElement('p')
 hint.className='leagueHint';hint.textContent=match.hint
 goals.append(hint)
 $('arenas').after(goals.cloneNode(true))
 $('help').replaceWith(goals)

 const back=document.createElement('button')
 back.id='leagueExit'
 back.textContent='Sky League'
 const row=document.createElement('div')
 row.className='row leagueNav'
 $('log').before(row)
 row.append($('log'),back)
 const done=document.createElement('button')
 done.id='leagueReturn';done.className='gold';done.textContent='Sky League'
 $('advance').after(done)
 done.onclick=back.onclick=exit
 const crestMark=crest?'<span id="leagueCrest" data-crest="'+crest+'" title="'+book[crest].name+' crest">'+icon(crest)+'</span>':''
 if(crest)$('info').setAttribute('aria-label','Inspect battle · '+book[crest].name+' crest')

 let awaiting=false
 function receipt(d:{token:string,stars:boolean[],message:string}){
   if(!awaiting||d.token!==token||!Array.isArray(d.stars)||d.stars.length!==3||
      ![...d.stars].every(v=>typeof v==='boolean')||typeof d.message!=='string')return
   awaiting=false
   const stars=$('leagueStars')
   stars.textContent=d.stars.map(v=>v?'★':'☆').join('')
   stars.setAttribute('aria-label',d.stars.filter(Boolean).length+' of 3 stars')
   $('leagueMessage').textContent=d.message
 }
 return {match,team,mute,hero,needed,crestMark,receipt,exit,
   settings:(team:string[],mute:boolean)=>post('sky-settings',{team,mute}),
   begin:()=>{awaiting=false;post('sky-begin')},
   finish:(team:string[],moves:Move[])=>{
     // Send only committed choices. The host replays this transcript against
     // its original opponents to check the result and award any progress.
     awaiting=true
     const best=document.querySelector('#score .best')!
     best.insertAdjacentHTML('afterbegin','<div id="leagueReceipt" role="status"><span id="leagueStars" role="img"></span><span id="leagueMessage">Checking goals…</span></div>')
     document.querySelector('#score .ceremony small')!.textContent=match.name.toUpperCase()+' · '+moves.length+' TURNS'
     post('sky-result',{team,moves})
   }
 }
}
