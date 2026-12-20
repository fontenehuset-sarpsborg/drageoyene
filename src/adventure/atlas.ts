import {quests} from './story.mjs'
import {main,side,secrets,done,available,needs} from './progress.mjs'
import {encounter} from './encounters.mjs'
const engravings={
 book:'<path d="M2 5q5-2 10 1 5-3 10-1v15q-5-2-10 1-5-3-10-1zM12 6v15M5 9h4m-4 4h4m6-4h4m-4 4h4"/>',
 back:'<path d="m11 5-8 7 8 7M4 12h17"/>',
 crown:'<path d="m2 6 5 5 5-8 5 8 5-5-3 13H5zM6 16h12"/>',
 battle:'<path d="M3 3l4 1 13 16m1-17-4 1L4 20m-1-5 6 6m12-6-6 6"/>',
 lock:'<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
 gem:'<path d="M2 9 7 4h10l5 5-10 12zm0 0h20M12 21 8 9l4-5 4 5z"/>',
 check:'<path stroke-width="3.5" d="m4 13 5 5L21 5"/>',
 focus:'<circle cx="12" cy="12" r="8"/><path d="m8 16 2-6 6-2-2 6zM12 1v3m0 16v3M1 12h3m16 0h3"/>',
 mute:'<path d="M3 9h4l6-5v16l-6-5H3zM17 10l5 5m0-5-5 5"/>',
 audio:'<path d="M3 9h4l6-5v16l-6-5H3zM16 8q4 4 0 8m3-11q6 7 0 14"/>',
 star:'<path fill="currentColor" d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>',
 flag:'<path d="M5 22V4q4-3 8 0t8 0v10q-4 3-8 0t-8 0"/>',
 map:'<path d="m2 6 7-3 6 3 7-3v15l-7 3-6-3-7 3zm7-3v15m6-12v15"/>',
 plus:'<path d="M5 12h14m-7-7v14"/>',minus:'<path d="M5 12h14"/>',
 path:'<path d="M5 5h11a4 4 0 0 1 0 8H7a3 3 0 0 0 0 6h12m-3-3 3 3-3 3"/><circle cx="5" cy="5" r="2"/>'
}
export function ink(k:string){
 return '<svg class="awInk" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'+engravings[k]+'</svg>'
}
export const spots:Record<string,number[]>={
 m1:[301,921],m2:[218,849],m3:[393,841],m4:[581,800],
 m5:[352,749],m6:[247,679],m7:[374,626],m8:[492,550],
 m9:[415,463],m10:[235,397],m11:[142,293],m12:[278,232],
 m13:[484,267],m14:[427,190],m15:[379,109],
 s1:[97,822],s2:[515,926],s3:[144,724],s4:[254,562],s5:[626,588],
 s6:[559,441],s7:[97,382],s8:[77,191],s9:[603,137],s10:[219,121],
 h1:[373,997],h2:[142,592],h3:[196,206],h4:[92,82],h5:[621,345]
}
export const searchHints={
 h1:'Look below the ferry’s hull.',h2:'Look inside the hollow roots.',h3:'Search the top of the falls.',
 h4:'Follow the steps to the little pavilion.',h5:'Follow the glint below the watchtower.'
}
const bends=['256 907 241 876','284 881 352 898','460 805 509 813','516 738 445 776','264 795 282 721',
 '222 643 315 659','472 625 538 603','488 513 461 484','349 448 317 377','180 393 169 340',
 '110 226 207 201','359 197 444 292','518 218 505 205','410 154 398 154']
const position=([x,y]:number[])=>'left:'+x/7.3+'%;top:'+y/10.95+'%'
export const symbol=(id:string)=>id[0]==='h'?'gem':encounter(id)?.boss?'crown':encounter(id)?'battle':'flag'
export function chart(s:any,focus:string){
 const routes=main.slice(1).map((id,i)=>{
   const d='M'+spots[main[i]].join(' ')+' C'+bends[i]+' '+spots[id].join(' ')
   return '<g class="'+(available(s,id)?'awDone':'')+'"><path d="'+d+'"/><path d="'+d+'"/></g>'
 }).join('')
 const pins=[...main,...side,...secrets].map(id=>{
   const open=available(s,id),hidden=id[0]==='h',won=done(s,id)
   if(!open&&id[0]!=='m')return ''
   const name=hidden&&!won?'Search the glint':open?quests[id].title:'Finish '+quests[needs[id][0]].title+' first'
   const badge=won?'check':!open?'lock':symbol(id)
   return '<button style="'+position(spots[id])+'" class="awPin aw'+id[0]+(won?' earned':'')+(focus===id?' here':'')+
    '" aria-label="'+name+'" '+(hidden?'data-secret':'data-node')+'="'+id+'" '+(!open?'disabled':'')+'><i>'+
    (open&&!won&&id[0]==='m'&&!encounter(id)?.boss?id.slice(1):ink(badge))+'</i></button>'
 }).join('')
 const flock='<svg class="awFlock" viewBox="0 0 100 54" aria-hidden="true">'+
   [[19,17,1],[65,26,.72],[39,43,.6]].map(([x,y,k])=>'<g transform="translate('+x+' '+y+') scale('+k+')">'+
    '<path d="M-15 -5Q-6 -8 0 -1Q8 -8 15 -5Q6 -4 0 5Q-6 -4 -15 -5" fill="#fffde7" stroke="#69513e" stroke-width=".9"/></g>').join('')+'</svg>'
 const waves=[[395,991],[303,997],[450,971],[203,928],[231,437],[276,610],[375,367],[534,520]].map(([x,y],i)=>
   '<i class="awRipple" style="'+position([x,y])+';animation-delay:-'+i*.77+'s"></i>').join('')
 const lights=Array.from({length:28},(_,i)=>{
   const [x,y]=[[134,332],[385,478],[320,1008],[514,695],[384,105],[190,591],[349,374]][i%7]
   return '<i class="awFirefly" style="'+position([x+i*29%106-48,y+i*17%70-30])+';animation-delay:-'+i*.41+'s"></i>'
 }).join('')
 return '<div class="awPaper" aria-label="Drag to explore the river"><div class="awLand">'+
  '<div class="awMist" style="height:'+(done(s,'m12')?0:done(s,'m8')?15:done(s,'m4')?33:51)+'%"></div>'+lights+waves+flock+
  '<svg class="awRoute" viewBox="0 0 730 1095" aria-hidden="true">'+routes+'</svg>'+pins+'</div></div>'
}

// The projection moves the painting, ink and hit regions as one plane.
// Pins keep their screen size. At the closest edge the dock still clears them.
export function navigate(root:HTMLElement,focus:string,low:boolean){
 const paper=root.querySelector<HTMLElement>('.awPaper')!,land=root.querySelector<HTMLElement>('.awLand')!
 let scale=1,x=0,y=0,w=0,h=0,sw=0,sh=0,zoom=1,drag:any=null,blocked=0
 const clamp=(x:number,a:number,b:number)=>Math.min(b,Math.max(a,x))
 function paint(animate=false){
   x=clamp(x,sw-w,0);y=clamp(y,sh-h,0)
   land.style.transition=animate&&!low?'transform .4s ease-out':'none'
   land.style.transform='translate3d('+Math.round(x)+'px,'+Math.round(y)+'px,0)'
 }
 function center(){
   sw=paper.clientWidth;sh=paper.clientHeight
   const [cx,cy]=spots[focus]
   // A clue on the pier or at the very top of the tree must clear the
   // dock, even with a large home indicator or multiline mission title.
   const bottom=sh-root.querySelector('.awDock')!.getBoundingClientRect().top
   const top=root.querySelector('.awTop')!.getBoundingClientRect().bottom
   const min=Math.max(.93,sw/730,sh/1095,(bottom+40)/(1095-cy),(top+37)/cy)
   scale=min*zoom;w=730*scale;h=1095*scale
   land.style.width=w+'px';land.style.height=h+'px'
   const short=sh<480&&sw>sh
   x=sw*(short?.35:.5)-cx*scale
   y=sh*(short?.49:cy>780?.58:.43)-cy*scale
   paint()
 }
 paper.onpointerdown=e=>{
   if(!e.isPrimary)return
   drag={x,y,px:e.clientX,py:e.clientY,moved:false}
 }
 paper.onpointermove=e=>{
   if(!e.isPrimary||!drag)return
   const dx=e.clientX-drag.px,dy=e.clientY-drag.py
   if(Math.hypot(dx,dy)<7&&!drag.moved)return
   drag.moved=true
   paper.setPointerCapture(e.pointerId)
   x=drag.x+dx;y=drag.y+dy
   paint()
 }
 paper.onpointercancel=paper.onpointerup=()=>{if(drag?.moved)blocked=performance.now()+160;drag=null}
 paper.onpointerleave=()=>{if(drag&&!drag.moved)drag=null}
 paper.addEventListener('click',e=>{if(e.detail&&performance.now()<blocked)e.stopPropagation()},true)
 function magnify(step:number){
   const [cx,cy]=[(sw/2-x)/scale,(sh/2-y)/scale]
   zoom=clamp(zoom+step,1,2)
   center()
   x=sw/2-cx*scale;y=sh/2-cy*scale;paint()
   root.querySelector<HTMLButtonElement>('#zoomIn')!.disabled=zoom>=2
   root.querySelector<HTMLButtonElement>('#zoomOut')!.disabled=zoom<=1
 }
 root.querySelector<HTMLButtonElement>('#zoomIn')!.onclick=()=>magnify(.25)
 root.querySelector<HTMLButtonElement>('#zoomOut')!.onclick=()=>magnify(-.25)
 root.querySelector<HTMLButtonElement>('#center')!.onclick=()=>{magnify(-1);center()}
 center()
 window.addEventListener('resize',center)
 return ()=>window.removeEventListener('resize',center)
}
