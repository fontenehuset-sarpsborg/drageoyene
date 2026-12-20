import {goalText} from './routes.mjs'
import {settle,teamFor,trio} from './progress.mjs'

// The battle owns the renderer and its own offline cache. The main game
// hosts one known match and accepts only decisions from that frame.
const arena='./lab/arena/'
const origin=location.origin
export function warm(){
 if(!('serviceWorker' in navigator)||!navigator.onLine)return
 navigator.serviceWorker.register(arena+'sw.js',{scope:arena}).catch(()=>{})
}
export function play(root,match,owner,store,valid,onExit){
 let frame,timeout,ready=false,running=false,ended=false,closed=false,attempt=0,token
 const box=document.createElement('div')
 box.className='skyStage'
 box.innerHTML='<div class="skyWait"><h2>Preparing the arena…</h2><p>First visit? Keep the game online while the dragons load.</p><button type="button" data-leave>Sky League</button></div>'
 root.append(box)
 const message=box.querySelector('.skyWait')
 function clear(){
   clearTimeout(timeout)
   frame?.remove()
   frame=null
   running=false
 }
 function stop(){
   clear();closed=true
   window.removeEventListener('message',receive)
   box.remove()
 }
 function exit(){
   stop();onExit()
 }
 message.querySelector('button').onclick=exit
 function launch(){
   clear()
   ready=ended=false
   attempt++
   token=crypto.randomUUID?.()||String(Date.now())+'-'+attempt
   frame=document.createElement('iframe')
   frame.id='skyFrame';frame.title='Sky League · '+match.name
   frame.setAttribute('allow','autoplay; fullscreen')
   frame.src=arena+'#sky'
   frame.style.visibility='hidden'
   box.append(frame)
   // An existing offline install can serve the previous lab once, while
   // the new worker activates. Never reload after an exchange has begun.
   timeout=setTimeout(()=>{
     if(closed||running||ready)return
     if(attempt===1&&navigator.onLine){launch();return}
     clear()
     message.querySelector('h2').textContent='Arena unavailable'
     message.querySelector('p').textContent='Connect once to load the arena. Your route and stars are safe.'
   },attempt===1?6500:12000)
 }
 const send=(type,data={})=>frame?.contentWindow?.postMessage({type,token,...data},origin)
 function receive(e){
   if(closed||!frame||e.origin!==origin||e.source!==frame.contentWindow||!e.data)return
   if(!valid()){exit();return}
   const d=e.data,league=owner.skyLeague
   if(d.type==='sky-ready'&&d.version===1&&!ready){
     ready=true;clearTimeout(timeout)
     send('sky-start',{match:{...match,goals:match.goals.map(id=>goalText[id])},
       team:teamFor(league,match),mute:!!owner.muted,crest:league.crest})
     message.hidden=true;frame.style.visibility='visible'
     frame.focus()
     return
   }
   if(!ready||d.token!==token)return
   if(d.type==='sky-exit'){exit();return}
   if(d.type==='sky-begin'){running=true;ended=false;return}
   if(!running||!trio(d.team)||match.hero&&!d.team.includes(match.hero))return
   if(d.type==='sky-settings'&&typeof d.mute==='boolean'){
     if(d.team.join()!==teamFor(league,match).join())league.team=[...d.team]
     owner.muted=d.mute
     store()
   }
   if(d.type!=='sky-result'||ended)return
   if(d.team.join()!==teamFor(league,match).join())return
   const result=settle(owner,match.id,d.team,d.moves)
   if(!result){
     send('sky-receipt',{stars:[false,false,false],message:'Could not verify this battle. Try again.'})
     return
   }
   ended=true
   const saved=!result.won||store()
   send('sky-receipt',{stars:result.stars,message:saved?result.message:'Storage full · Session only'})
 }
 window.addEventListener('message',receive)
 launch()
 return stop
}
