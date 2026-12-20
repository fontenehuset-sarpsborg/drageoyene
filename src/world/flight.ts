import {glyph,name} from './art'

type Lesson={
 species:string,age:number,path:string[],portrait:string,low:boolean,
 sound:()=>void,finish:(route:string[])=>void
}

const weather={day:'Day',rain:'Rain',dusk:'Sunset',night:'Night'}
const short=[[12,52],[36,27],[61,53],[86,31]]
const long=[[11,45],[26,26],[41,49],[56,29],[72,51],[88,29]]
const position=([x,y]:number[])=>'left:'+x+'%;top:'+y+'%'

// A quiet shoreline marks takeoff and a lantern marks the far edge of the bay.
// Keep the horizon below the gates so the silhouettes remain distinct.
function landscape(late:boolean){
 const sky=late?['#291b62','#965ab7','#ff9178','#ffd884']:['#0753a4','#20a7de','#76e3f5','#fffcda']
 const water=late?['#b981ab','#504492','#26225f']:['#7dffe7','#10bace','#0d4a94']
 const land=late?['#1b2350','#42386c','#695192','#c17791']:['#092e4d','#105779','#168b91','#96db59']
 const mist=late?'#ffc1bc':'#f2ffff'
 const gradient=(id:string,colors:string[])=>'<linearGradient id="fl-'+id+'" x2="0" y2="1">'+colors.map((c,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="'+c+'"/>').join('')+'</linearGradient>'
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const cliff=`<path fill="${land[0]}" d="M-16 219L46 219 116 239 145 248 130 272 110 274 103 321 90 315 87 354H-16Z"/>
 <path fill="${land[1]}" d="M-8 321L14 244 54 257 48 345 70 287 86 266 72 356H-8ZM92 261L137 248 112 267 99 303Z"/>
 <path fill="${land[2]}" d="M-12 238L10 205 42 214 72 196 100 230 120 220 151 248 122 256 99 254 87 265 33 244Z"/>
 <path fill="${land[3]}" d="M2 221L33 217 66 233 97 228 115 239 132 236 149 247 125 244 112 249 90 241 86 249 36 235Z"/>
 <path fill="${land[0]}" d="M17 235L21 203 2 221 18 191 4 202 20 166 12 176 25 129 41 177 33 172 50 205 36 196 58 223 29 210 29 242Z"/>
 <path fill="${land[1]}" d="M60 233V200L46 211 58 186 51 189 65 157 77 191 70 187 86 214 68 205V234Z"/>`
 return `<svg class="flPanorama" viewBox="0 0 640 350" preserveAspectRatio="none" aria-hidden="true">
 <defs>${gradient('sky',sky)+gradient('water',water)}
 <radialGradient id="fl-light"><stop stop-color="#fffad1"/><stop offset="1" stop-color="#ffee8f" stop-opacity="0"/></radialGradient>
 <g id="fl-cloud"><path d="M0 0Q6 -12 20 -10Q29 -33 52 -25C65 -59 118 -40 112 -19Q134 -22 146 -9Q163 -10 178 0Z" fill="${mist}"/>
 <path fill="${sky[2]}" opacity=".8" d="M10 1Q39 -3 47 -14Q67 -9 85 -27Q92 -12 109 -11L132 -10 156 1Z"/></g>
 <g id="fl-cliff">${cliff}</g></defs>
 <path d="M0 0H640V238H0Z" fill="url(#fl-sky)"/>
 <g fill="#fffdd2">${repeat(late?42:12,i=>'<path transform="translate('+((i*173+47)%640)+' '+(9+i*31%103)+') scale('+(i%5===0?1:.45)+')" d="M0 -5L1 -1 5 0 1 1 0 5 -1 1 -5 0 -1 -1Z"/>')}</g>
 <circle cx="315" cy="220" r="109" fill="url(#fl-light)"/><circle cx="315" cy="220" r="35" fill="#fffacc"/>
 <g opacity=".68"><use href="#fl-cloud" transform="translate(-58 148) scale(1.6)"/><use href="#fl-cloud" transform="translate(75 174) scale(.63)"/>
 <use href="#fl-cloud" transform="translate(425 183) scale(1.75)"/><use href="#fl-cloud" transform="translate(295 87) scale(.54)"/></g>
 <path fill="${land[2]}" opacity=".49" d="M0 236V193L95 165 148 210 191 169 226 213 258 207 286 236H371L415 201 438 204 497 158 511 181 554 156 640 200V237Z"/>
 <path fill="url(#fl-water)" d="M0 235H640V350H0Z"/>
 <path fill="#fff7b5" opacity=".43" d="M287 235H343L365 350H277Z"/>
 <g fill="#fffbd3">${repeat(42,i=>'<ellipse cx="'+(90+i*57%450)+'" cy="'+(237+i*13%110)+'" rx="'+(3+i%15)+'" ry="'+(1+i%2*.5)+'" opacity="'+(.25+i%4*.14)+'"/>')}</g>
 <use href="#fl-cliff"/><use href="#fl-cliff" transform="translate(640 57) scale(-1.2 .91)"/>
 <g transform="translate(511 240)" stroke="#103250" stroke-width="3"><path fill="#fff8c9" d="M-17 34L-9 -14H9L17 34Z"/><path fill="#e45143" stroke="none" d="M-13 20L11 -1 13 13 -8 33H-15Z"/>
 <path fill="#ffeb72" d="M-10 -37H10V-16H-10Z"/><path fill="#da7542" d="M-16 -37L0 -55 16 -37Z"/><path d="M-14 -16H14" stroke-width="7"/></g>
 <circle cx="511" cy="213" r="31" fill="url(#fl-light)"/>
 <path d="M0 350Q44 280 97 328Q139 300 193 350M414 350Q444 319 494 322Q536 281 581 318Q612 289 640 316V350Z" fill="${land[0]}"/>
 </svg>`
}

export function flightGame(host:HTMLElement,opts:Lesson):()=>void{
 const {path,low,age}=opts
 const marks=age===0?short:long
 const passed:string[]=[]
 let hidden=false,done=false,end=0
 const route=path.map((s,i)=>{
   const [x,y]=marks[i],[a,b]=marks[i+1]
   const d='M'+x+' '+y+'C'+(x+6)+' '+y+' '+(a-6)+' '+b+' '+a+' '+b
   return '<path d="'+d+'" stroke="#173a68"/><path d="'+d+'" stroke="#edffff" stroke-dasharray="1 3"/>'
 }).join('')
 host.innerHTML=`<section class="flTrip${low?' flStill':''}${age?' flHigher':''}" aria-label="${name(opts.species)}’s flying lesson">
 <div class="flMap" aria-hidden="true">${landscape(!!age)}
 <svg class="flTrack" viewBox="0 0 100 100" preserveAspectRatio="none">${route}</svg>
 ${path.map((s,i)=>'<div class="flGate" style="'+position(marks[i+1])+'">'+glyph(s)+'<b>'+(i+1)+'</b></div>').join('')}
 <div class="flMount" style="${position(marks[0])}">${opts.portrait}</div>
 </div>
 <div class="flBoard">
 <div class="flTip" role="status" aria-live="polite" aria-atomic="true"><small></small><div></div></div>
 <div class="flKeys">${Object.keys(weather).map(s=>'<button type="button" data-flight="'+s+'">'+glyph(s)+weather[s]+'</button>').join('')}</div>
 <button type="button" class="flHide" aria-pressed="false"></button>
 </div>
 </section>`
 const el=<T extends HTMLElement=HTMLElement>(k:string)=>host.querySelector<T>(k)!
 const map=el('.flMap'),dragon=el('.flMount'),hide=el<HTMLButtonElement>('.flHide')
 const gates=Array.from(host.querySelectorAll<HTMLElement>('.flGate'))
 const title=el('.flTip small'),label=el('.flTip div')
 let bounce:Animation|undefined
 function display(miss=false){
   const n=passed.length
   map.classList.toggle('flHidden',hidden)
   hide.setAttribute('aria-pressed',String(hidden))
   hide.textContent=hidden?'Show clues':'Hide clues'
   gates.forEach((gate,i)=>{
     gate.classList.toggle('flGold',i===n)
     gate.classList.toggle('flPassed',i<n)
   })
   title.textContent=done?'Perfect landing':(miss?'Try again · ':'')+'Gate '+(n+1)+' of '+path.length
   label.textContent=done?'Lesson complete!':hidden?'Recall the next sign.':'Tap '+weather[path[n]]+' to fly.'
 }
 function move(){
   const n=passed.length,[x,y]=marks[n]
   dragon.style.left=x+'%'
   dragon.style.top=y+'%'
   if(low)return
   bounce?.cancel()
   bounce=dragon.firstElementChild?.animate?.([{transform:'translateY(0)'},{transform:'translateY(-11px)',offset:.52},{transform:'translateY(0)'}],{duration:355,easing:'ease-in-out'})
   const burst=document.createElement('span')
   burst.className='flBurst'
   burst.style.cssText=position(marks[n])
   const pieces=done?16:8
   for(let i=0;i<pieces;i++){
     const star=document.createElement('i')
     star.style.cssText='--ray:'+360*i/pieces+'deg;--reach:'+(done?58+i%3*14:35+i%2*10)+'px'
     burst.append(star)
   }
   map.append(burst)
   burst.addEventListener('animationend',()=>burst.remove(),{once:true})
 }
 function click(ev:Event){
   const button=(ev.target as HTMLElement).closest('button')
   if(!button||done)return
   if(button===hide){hidden=!hidden;display();return}
   const key=button.dataset.flight
   if(!key)return
   if(key!==path[passed.length]){display(true);return}
   passed.push(key)
   done=passed.length===path.length
   display()
   move()
   opts.sound()
   if(done){
     map.classList.add('flLanded')
     end=window.setTimeout(()=>opts.finish([...passed]),low?140:880)
   }
 }
 display()
 host.addEventListener('click',click)
 return ()=>{
   done=true
   host.removeEventListener('click',click)
   clearTimeout(end)
   bounce?.cancel()
 }
}
