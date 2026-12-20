import {readNursery,nurseryEvent} from './nursery.mjs'
import {readCharts,chartEvent} from './star-charts.mjs'
import {readGuide,observe,discovered} from './field-guide.mjs'
// Starfall Cay is a wildlife reserve. Its visitors are never added to the
// player's campaign roster. Only the player's own island stores friendships.
export const notes={
 ember:['berry','play','day','Sniffs out red fruit even under a pile of leaves.','Chases the bright flecks in the waterfall.'],
 brook:['pear','fly','rain','Waits for a green pear to drift downstream.','Skims the rain with the tips of those fins.'],
 fern:['pear','play','rain','Follows the scent of pear blossoms.','Splashes in the puddles beneath the roots.'],
 voltclaw:['sun','fly','dusk','Pounces on anything shaped like a small sun.','Leaves a gold trail in the last rays of light.'],
 ashdrift:['berry','fly','dusk','Tints the smoke pink with crushed berries.','Weaves a ribbon of smoke through the sunset.'],
 cinderwing:['sun','play','day','Roasts golden fruit on a warm stone.','Loves a game of catch on a sunny afternoon.'],
 duskfire:['berry','play','dusk','A tiny red seed is stuck to one claw.','Tosses embers up to meet the setting sun.'],
 nightveil:['pear','fly','night','Collects green fruit in a hollow log.','Hides among the stars as the moon rises.'],
 wraith:['berry','play','night','A trail of red juice leads to the spring.','Paints ghostly rings in the moonlight.'],
 nightbolt:['sun','play','rain','Sparks fly when a golden fruit rolls by.','Plays between the raindrops, quick as a flash.'],
 umbra:['pear','fly','night','Saves the last green pear for a friend.','Unfurls a crown of stars above the dark sea.']
}
export const residents=Object.keys(notes)
export const districts={
 fire:{name:'Ember Hollow',members:['ember','cinderwing','ashdrift','duskfire'],gift:'Ember lanterns'},
 tide:{name:'Pearl Lagoon',members:['brook','wraith'],gift:'Pearl fountain'},
 grove:{name:'Bloomwood',members:['fern'],gift:'Blossom trail'},
 star:{name:'Moonspire',members:['nightveil','voltclaw','nightbolt','umbra'],gift:'Moon crystals'}
}
export const skies=['auto','day','dusk','night','rain']
export const sites={beach:'Sandy Cove',west:'Palm Point',east:'Pearl Bluff'}
const allow=(book,k)=>Object.values(book).includes(2)&&Object.keys(sites).includes(k)
export function readStarfall(raw){
 const book={}
 for(const id of residents)if([1,2].includes(raw?.book?.[id]))book[id]=raw.book[id]
 const log=readGuide({book,lodge:allow(book,raw?.lodge)?raw.lodge:null,fave:residents.includes(raw?.fave)?raw.fave:null,sky:skies.includes(raw?.sky)?raw.sky:'auto'},raw)
 if(raw?.nursery)log.nursery=readNursery(raw.nursery)
 const charts=readCharts(raw?.charts,id=>discovered(log,id))
 if(charts)log.charts=charts
 return log
}
export const memories=(log,kind)=>districts[kind].members.filter(id=>log.book[id]===2).length
export const restored=(log,kind)=>memories(log,kind)===districts[kind].members.length
export function record(previous,d,ms=Date.now()){
 const log=readStarfall(previous),id=d?.id
 if(d?.event==='brood'){
   const prev=log.nursery||readNursery()
   const next=nurseryEvent(prev,d,ms)
   if(next!==prev)log.nursery=next
   return log
 }
 observe(log,d)
 chartEvent(log,d,k=>discovered(log,k),ms)
 if(d?.event==='sky'&&skies.includes(d.value))log.sky=d.value
 if(d?.event==='fave'&&(id===null||residents.includes(id)))log.fave=id
 if(d?.event==='lodge'&&(d.value===null||allow(log.book,d.value)))log.lodge=d.value
 if(!residents.includes(id))return log
 const [snack,action,weather]=notes[id]
 if(d.event==='feed'&&snack===d.value&&!log.book[id])log.book[id]=1
 if(log.book[id]===1&&d.event===action&&weather===d.sky&&(log.sky==='auto'||log.sky===weather))log.book[id]=2
 if(discovered(log,log.seek))log.seek=null
 return log
}
export function visitCay(root,owner,save,valid,exit){
 const origin=location.origin
 const token=crypto.randomUUID?.()||Date.now().toString(36)
 root.innerHTML='<div class="cayWait"><b>Starfall Cay</b><span>Preparing your visit…</span><button data-action="leaveWorld">Back to Tidehaven</button></div>'
 const info=root.querySelector('span')
 const frame=document.createElement('iframe')
 frame.id='worldFrame'
 frame.setAttribute('title','Starfall Cay · The Living World')
 frame.setAttribute('allow','autoplay; fullscreen')
 frame.style.visibility='hidden'
 let ready=false,closed=false
 function post(type,data){
    frame.contentWindow?.postMessage({type,token,...data},origin)
 }
 function receive(e){
   if(closed||!valid()||e.origin!==origin||e.source!==frame.contentWindow||!e.data)return
   const d=e.data
   if(d.type==='cay-ready'&&!ready){
      ready=true
      clearTimeout(timer)
      const crests=residents.filter(id=>owner.skyLeague?.records?.['t-'+id]?.bits&1)
      post('cay-start',{guide:9,brood:10,nursery:location.hash==='#nursery',collection:location.hash==='#collection',progress:readStarfall(owner.starfall),muted:!!owner.muted,crests})
      frame.style.visibility='visible'
      root.firstElementChild.hidden=true
      frame.focus()
      return
   }
   if(!ready||d.token!==token)return
   if(d.type==='cay-leave'){exit();return}
   if(d.type!=='cay-action')return
   if(d.event==='sound'&&typeof d.value==='boolean')owner.muted=d.value
   else{
     // Both sides evaluate the same instant for birthdays that fall during an action.
     const now=Date.now()
     const at=d.event==='brood'&&Number.isSafeInteger(d.at)&&Math.abs(now-d.at)<10000?d.at:now
     owner.starfall=record(owner.starfall,d,at)
   }
   if(!save())post('cay-warning',{})
 }
 const timer=setTimeout(()=>{info.textContent='Connect once to load this island. Your island save is safe.'},15000)
 window.addEventListener('message',receive)
 frame.src='./world/#home'
 root.append(frame)
 return ()=>{closed=true;clearTimeout(timer);window.removeEventListener('message',receive);frame.remove()}
}
