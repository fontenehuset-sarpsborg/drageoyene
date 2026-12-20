import {rosterOf,readAdventure,apply} from './progress.mjs'
export function visitWilds(root,owner,save,valid,exit){
 const origin=location.origin,token=crypto.randomUUID?.()||Date.now().toString(36)
 root.innerHTML='<div class="cayWait"><b>Adventure World</b><span>Charting the islands…</span><button data-action="leaveWorld">Back to Tidehaven</button></div>'
 const info=root.querySelector('span'),frame=document.createElement('iframe')
 frame.id='adventureFrame'
 frame.title='Adventure World · Dragon Isles'
 frame.setAttribute('allow','autoplay; fullscreen')
 frame.style.visibility='hidden'
 let ready=false,closed=false,seq=0
 const roster=rosterOf(owner.starfall)
 let progress=readAdventure(owner.adventure,roster)
 const post=(type,data)=>frame.contentWindow?.postMessage({type,token,...data},origin)
 function receive(e){
   if(closed||!valid()||e.origin!==origin||e.source!==frame.contentWindow||!e.data)return
   const d=e.data
   if(d.type==='wilds-ready'&&!ready){
     ready=true
     clearTimeout(timer)
     post('wilds-start',{progress,roster,worldMap:location.hash==='#emberfall',muted:!!owner.muted})
     frame.style.visibility='visible'
     root.firstElementChild.hidden=true
     frame.focus()
     return
   }
   if(!ready||d.token!==token)return
   if(d.type==='wilds-leave'){exit();return}
   if(d.type==='wilds-nursery'){location.hash='#nursery';return}
   if(d.type!=='wilds-step'||d.cmd?.seq!==seq+1)return
   seq++
   if(d.cmd.action==='sound'&&typeof d.cmd.muted==='boolean')owner.muted=d.cmd.muted
   else{
     const next=apply(progress,d.cmd,roster)
     if(next===progress){post('wilds-reset',{progress,seq});return}
     owner.adventure=progress=next
   }
   if(!save())post('wilds-warning',{})
 }
 const timer=setTimeout(()=>{info.textContent='Connect once to load the world map. Your island save is safe.'},15000)
 window.addEventListener('message',receive)
 frame.src='./adventure/#play'
 root.append(frame)
 return ()=>{closed=true;clearTimeout(timer);window.removeEventListener('message',receive);frame.remove()}
}
