import {buildings} from './atlas.mjs'
import {bounds,goods} from './land.mjs'
import {FARM} from './care.mjs'
import {BALANCE as B} from './game.mjs'

// One crop definition for the shop, build previews, fallback and rigged scene.
export function sprite(t,frame=goods[t][6],level=1){
 // The Academy has its own full-size image. The crop atlas keeps all its frames.
 if(t===B.academy.building)return {file:'academy',side:512,rect:[0,0,512,512]}
 if(level>1&&((t>=1&&t<=6)||t===FARM)){
   const n=t===FARM?6+frame-18:t-1
   return {file:'tier-'+level,side:864,rect:[288*(n%3),288*Math.floor(n/3),288,288]}
 }
 return {file:frame>=18?'crops':frame>=9?'goods':'havly',side:1254,rect:buildings[frame]}
}
export function artWidth(p){
 const {w,h}=bounds(p)
 return Math.max(w,h*1.2)*(p.t===12?1.1:p.t>0&&p.t<=4 ? .83 : .97)+(p.l-1)*6
}
const sheets=new Map()
async function decode(file){
 if(!sheets.has(file)){
   const im=new Image()
   im.src=new URL('./'+file+'.webp',import.meta.url).href
   sheets.set(file,im.decode().then(()=>im).catch(e=>{sheets.delete(file);throw e}))
 }
 return sheets.get(file)
}
// Composite only occupied homes onto their island so the skinned residents
// appear in front. Editor uses the original ground and movable DOM sprites.
export async function settledTerrain(ground,sites,occupied){
 const homes=sites.map((p,i)=>p&&!p.stored&&occupied.has(i)?p:null).filter(Boolean)
 if(!homes.length)return null
 const sorted=homes.sort((a,b)=>a.y-b.y)
 const sprites=sorted.map(p=>sprite(p.t,undefined,p.l))
 const sources=await Promise.all(sprites.map(x=>decode(x.file)))
 const layer=document.createElement('canvas')
 layer.width=1536;layer.height=1024
 const g=layer.getContext('2d')
 g.drawImage(ground,0,0)
 sorted.forEach((p,i)=>{
   const {x,y,w,h}=bounds(p),r=sprites[i].rect,W=artWidth(p),H=W*r[3]/r[2]
   g.save()
   g.translate(x+w/2,y+h-17)
   g.scale(p.flip?-1:1,1)
   g.shadowColor='#19303788';g.shadowBlur=5;g.shadowOffsetY=5
   g.drawImage(sources[i],...r,-W/2,-H*.94,W,H)
   g.restore()
 })
 return layer
}

const weather=['Sunshine','Rain','Twilight']
export function climate(root,layer){
 const button=root.querySelector('[data-town="weather"]')
 const icon=['☀','☂','☾']
 let mode=0
 try{mode=Math.max(0,weather.indexOf(localStorage.getItem('tidehaven-sky')))}catch{}
 function apply(){
   root.dataset.sky=weather[mode]
   button.innerHTML='<b>'+icon[mode]+'</b> '+weather[mode]
   button.setAttribute('aria-label','Weather · '+weather[mode]+'. Switch to '+weather[(mode+1)%3])
 }
 apply()
 const drift=document.createElement('div')
 drift.className='isleAir'
 const many=(count,fn)=>Array.from({length:count},(_,n)=>fn(n)).join('')
 const driftAt=(kind,n,x,y,w,h)=>'<i class="'+kind+'" style="left:'+(x+n*79%w)+'px;top:'+(y+n*43%h)+'px;animation-delay:-'+(n*.53)+'s;animation-duration:'+(3+n%5)+'s"></i>'
 drift.innerHTML=[[326,195,39,37],[222,279,61,36],[119,351,36,31]].map(([x,y,w,h])=>
   '<div class="cascade" style="left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px"></div>').join('')+
   many(20,n=>driftAt('sakura',n,1110,715,330,163))+
   many(13,n=>driftAt('cinder',n,1290,69,83,24))+
   many(23,n=>driftAt('glint',n,167,271,593,429))+
   many(6,n=>driftAt('glint',n,1010,640,262,130))+
   '<div class="smoke"></div><i class="beacon"></i>'
 layer.prepend(drift)
 const veil=document.createElement('div')
 veil.className='skyVeil'
 root.append(veil)
 return ()=>{mode=(mode+1)%3;apply();try{localStorage.setItem('tidehaven-sky',weather[mode])}catch{}}
}

// Sunk flagstones lead from the dock to the Nest and bridge landings.
// They are only scenery. Keep every occupied plot and the building grid clear.
export function meadow(sites){
 const footprints=sites.filter(p=>p&&!p.stored).map(bounds)
 const nest=sites.find(p=>p?.t===0)
 const clear=(x,y)=>!footprints.some(b=>x>b.x-12&&x<b.x+b.w+12&&y>b.y-28&&y<b.y+b.h+8)
 let seed=913
 const pick=()=> (seed=seed*16807%2147483647)/2147483647
 let scene=''
 if(nest&&nest.x<20){
   const b=bounds(nest),X=b.x+b.w/2,Y=b.y+b.h/2
   for(const [u,v,bend] of [[608,813,-80],[822,657,35],[870,350,-50]]){
     const count=Math.ceil(Math.hypot(X-u,Y-v)/21)
     for(let i=0;i<count;i++){
       const f=i/count,arc=Math.sin(f*Math.PI)
       const x=u+(X-u)*f+arc*bend+(pick()-.5)*11,y=v+(Y-v)*f+arc*22+(pick()-.5)*10
       if(!clear(x,y))continue
       scene+='<path transform="translate('+x+' '+y+') rotate('+(pick()*40-20)+') scale('+(pick()*.46+.54)+')" fill="'+(pick()>.4?'#f3d98e':'#e6ce97')+'" d="M-12 -3L-4 -8 11 -6 14 1 8 6 -9 5 -14 1Z" stroke="#997642" stroke-width="1.5"/>'
     }
   }
 }
 for(let i=0;i<88;i++){
   const x=180+pick()*602,y=286+pick()*470
   if(!clear(x,y)||Math.hypot((x-486)/325,(y-502)/260)>1)continue
   scene+='<g transform="translate('+x+' '+y+') scale('+(pick()*.65+.6)+')"><path fill="#54822b" d="M-6 1 Q-5 -6 -10 -11 Q-4 -8 -2 -3 L0 -14 2 -3 Q6 -10 11 -9 L5 1Z"/><path fill="#e7ed76" d="M-1 0 L-4 -9 1 -2 5 -7 2 0Z"/>'+(i%3?'':'<circle cx="-6" cy="-7" r="4" fill="#fff3b0"/><circle cx="3" cy="-11" r="3" fill="#fc8a66"/>')+'</g>'
 }
 return '<svg viewBox="0 0 1536 1024" aria-hidden="true" class="meadow">'+scene+'</svg>'
}
