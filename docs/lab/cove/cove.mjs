// Suncrest Cove is a self-contained art study. Nothing here imports game state.
import {DURATION} from '../motion.mjs'
import {animate,flock,breeds,houses,treasures,tile,sp,cp} from './world.mjs'
import {anchors} from './breath.mjs'
const $=id=>document.getElementById(id), all=q=>Array.from(document.querySelectorAll(q))
const stage=$('stage'),gpu=$('gpu'),sheet=$('sheet'),fx=$('fx'),panel=$('panel')
const ctx=sheet.getContext('2d'),ink=fx.getContext('2d')
const fields=document.body.dataset, objects=[...houses,...treasures]
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n)), pressed=(el,b)=>el.setAttribute('aria-pressed',String(b))
const images={}, labels={live:'Live 3D',hybrid:'Mix',baked:'Sprites'}
let gl,mode='baked',count=6,tier=3,seed=0,chosen=0,move='idle',detail=null,spin=0
let zoom=1,panX=0,panY=0,width,height,ratio,topEdge,bottomEdge
let reduced=matchMedia('(prefers-reduced-motion: reduce)').matches, clock=0,started=0
let frame,dirty=true,last=0,ticks=[],fps=false,run=null,toastTimer
const species=()=>flock(count,seed)[chosen].species
function notify(text){
 clearTimeout(toastTimer)
 $('message').textContent=text;$('message').hidden=!text
 toastTimer=setTimeout(()=>$('message').hidden=true,1900)
}
function measure(){
 width=stage.clientWidth;height=stage.clientHeight
 ratio=Math.min(devicePixelRatio||1,1.75,Math.sqrt(2300000/(width*height)))
 topEdge=document.querySelector('header').getBoundingClientRect().bottom
 bottomEdge=document.querySelector('footer').getBoundingClientRect().top
 dirty=true
}
function refresh(){
 const i=species(),[name,element,role,color]=breeds[i]
 Object.assign(fields,{mode,count,species:i,focus:detail!==null,move,tier,running:!!run})
 $('portrait').style.setProperty('--element',color)
 // Use the head of the actual idle pose, cropped from the selected row.
 $('portrait').style.setProperty('--crop','url(crew-idle.webp) 7.55% '+[7.30,34.27,64.05,89.89][i]+'% / 3200% auto')
 $('name').textContent=name;$('role').textContent=element+' · '+role
 $('level').textContent='Level '+tier
 $('focus').setAttribute('aria-label',detail===-1?'Show full island':'Focus on '+name)
 $('tier').setAttribute('aria-label','Buildings at level '+tier+'. Switch to level '+(tier%3+1))
 pressed($('focus'),detail===-1)
 for(const b of all('[data-count]'))pressed(b,+b.dataset.count===count)
 for(const b of all('[data-move]'))pressed(b,b.dataset.move===move)
 for(const id of Object.keys(labels))pressed($(id),mode===id)
 pressed($('motion'),reduced);pressed($('fps'),fps)
 gpu.hidden=mode==='baked';sheet.hidden=mode==='live'
 $('reset').hidden=detail===null&&zoom===1&&!panX&&!panY
 $('counter').hidden=!fps
 $('run').hidden=!run
 dirty=true
}
function view(){
 const solo=detail===-1,obj=objects[detail],id=species()
 const list=solo?flock(1,id):flock(count,seed)
 // Landscape puts the hero on the left. Tall screens stack two islands.
 // One dragon moves to the perch, so the counter always matches the scene.
 const available=bottomEdge-topEdge
 const vertical=available/width>.83
 let dock=null,x=0,y=.12,spanX=13.25,spanY=7.83
 if(solo){
   dock={x:0,z:0,s:1.03}
   spanX=8;spanY=move==='flight'?6.96:5.76;y=move==='flight'?1.72:1.03
 }else if(obj){
   spanY=detail<3?4.54:2.6;spanX=detail<3?5.38:3.62
   x=obj.x;y=(detail<3?1.24:.51)-obj.z*sp
 }else if(vertical){
   dock={x:0,z:19.7,s:1.49}
   spanX=13.22;spanY=17.14;y=-4.21
 }else if(width/available>1.91){
   dock={x:-10.32,z:2.77,s:1.05}
   spanX=21.48;x=-3.89
 }
 const size=Math.min((width-8)/spanX,(available-15)/spanY)
 const scale=size*zoom
 const cy=y+panY+((topEdge+bottomEdge-height)/2)/scale
 const player=solo?0:chosen
 if(dock){
   Object.assign(list[player],{x:dock.x,z:dock.z,s:dock.s*1.08,dir:1})
   if(count===6&&!solo&&player<2)Object.assign(list[1-player],{x:.25,s:.56,z:2.78})
 }
 const actors=obj?[]:list.map((slot,i)=>animate(slot,clock-started,move,i===player,reduced))
 return {w:Math.round(width*ratio),h:Math.round(height*ratio),scale:scale*ratio,cx:x+panX,cy,
   time:reduced?0:clock,actors,tier,spin,detail,dock,mix:mode==='hybrid'&&!obj}
}
const screen=(v,x,y)=>[v.w/2+(x-v.cx)*v.scale,v.h/2-(y-v.cy)*v.scale]
function drawSheet(v){
 if(sheet.width!==v.w||sheet.height!==v.h){sheet.width=v.w;sheet.height=v.h}
 ctx.clearRect(0,0,v.w,v.h)
 function draw(image,kind,col,row,n,m,x,y,size,direction=1){
   const [w,h,offset]=tile[kind],cw=image.width/n,ch=image.height/m
   const [sx,sy]=screen(v,x,y+size*offset)
   ctx.save();ctx.translate(sx,sy);ctx.scale(direction,1)
   ctx.drawImage(image,cw*col,ch*row,cw,ch,-w*size*v.scale/2,-h*size*v.scale/2,w*size*v.scale,h*size*v.scale)
   ctx.restore()
 }
 if(v.dock)draw(images.perch,'perch',0,0,1,1,v.dock.x,-v.dock.z*sp,v.dock.s)
 if(detail!==-1)draw(images.ground,'ground',0,0,1,1,0,0,1)
 let jaw
 const layers=[...(detail===-1?[]:houses).map((o,i)=>({...o,town:i})),...v.actors].sort((a,b)=>a.z-b.z)
 for(const d of layers){
   if(d.town!==undefined){
     draw(images.towns,'building',tier-1,d.town,3,3,d.x,.018*cp-d.z*sp,d.s)
     continue
   }
   if(v.mix&&d.selected)continue
   const {x,z,s,dir,species,y,p,mode}=d
   const [sx,sy]=screen(v,x,.027*cp-z*sp),size=v.scale*s
   ctx.save();ctx.translate(sx,sy);ctx.scale(size,size*sp)
   const shade=ctx.createRadialGradient(0,0,.05,0,0,2.21)
   shade.addColorStop(0,'#152039af');shade.addColorStop(.5,'#15273a83');shade.addColorStop(1,'#15273a00')
   ctx.scale(1,.55);ctx.fillStyle=shade;ctx.fillRect(-2.4,-2.4,4.8,4.8)
   if(d.selected&&!v.dock){
     ctx.strokeStyle='#ffec7c';ctx.lineWidth=.092;ctx.beginPath()
     ctx.ellipse(0,0,1.61,1.89,0,0,Math.PI*2);ctx.stroke()
   }
   ctx.restore()
   const pose=Math.min(7,Math.floor(p*8)),y0=cp*(y+.023)-z*sp
   draw(images['crew-'+mode],'dragon',pose,species,8,4,x,y0,s,dir)
   if(d.selected&&mode==='strike'){
     const [u,w]=anchors[species][pose];jaw=[x+dir*s*u,y0+w*s]
   }
 }
 return jaw
}
function effect(v,jaw){
 const d=v.actors.find(a=>a.selected)
 const burst=!!d&&!!jaw&&d.mode==='strike'&&d.p>.25&&d.p<.93
 fx.hidden=!burst
 if(!burst)return
 if(fx.width!==v.w||fx.height!==v.h){fx.width=v.w;fx.height=v.h}
 ink.clearRect(0,0,v.w,v.h)
 const [x,y]=screen(v,...jaw),q=(d.p-.25)/.68,power=Math.sin(q*Math.PI)**.58
 const unit=v.scale*d.s
 const dir=detail===-1?spin:0
 ink.save();ink.translate(x,y);ink.scale(unit*d.dir,unit)
 ink.rotate(-Math.sin(dir)*sp)
 const plume=power*(.26+1.75*Math.abs(Math.cos(dir)))
 const tone=['#ff7219','#3bdafa','#83d912','#ca7bff'][d.species]
 const glow=ink.createRadialGradient(0,0,0,0,0,.59)
 glow.addColorStop(0,'white');glow.addColorStop(.3,tone);glow.addColorStop(1,tone+'00')
 ink.fillStyle=glow;ink.fillRect(-.6,-.6,1.2,1.2)
 ink.scale(Math.sign(Math.cos(dir)),1)
 for(let i=17;i>=0;i--){
   const a=i/17,phase=(q*1.7+.61*i)%1
   const dy=Math.sin(i*2.3+q*8)*a*(d.species===3?.33:.22)
   const r=(.23+.09*Math.cos(a*27))*(1.2-a*.9)*power
   ink.fillStyle=i%4===0?'#fffbae':i%2===0?tone:'#fff4c3'
   ink.beginPath();ink.arc(a*plume,dy,r,0,7);ink.fill()
   ink.beginPath();ink.arc(phase*plume*1.22,Math.cos(18*i)*phase*.58,.048*power,0,7);ink.fill()
 }
 ink.restore()
}
function render(now){
 const dt=Math.min(.12,Math.max(0,(now-last)/1000));last=now
 if(document.hidden||panel.open)return
 if(!reduced)clock+=dt
 if(!reduced&&move==='strike'&&clock-started>DURATION.strike){move='idle';started=clock;refresh()}
 if(!dirty&&reduced&&!run)return
 dirty=false
 const v=frame=view()
 try{
   let jaw
   if(mode==='baked'||v.mix)jaw=drawSheet(v)
   if(mode!=='baked'){
     if(mode==='hybrid')sheet.hidden=!v.mix
     jaw=gl.draw(v)
   }
   effect(v,jaw)
 }
 catch(error){
   if(mode==='baked')throw error
   console.warn('3D unavailable',error)
   fallback();return
 }
 if(run){sample(now);return}
 if(fps){
   ticks.push(now)
   while(ticks.length&&ticks[0]<now-1000)ticks.shift()
   $('counter').textContent=reduced?'Still':ticks.length+' FPS'
 }
}
function loop(now){render(now);requestAnimationFrame(loop)}
window.addEventListener('pagehide',e=>{
 if(e.persisted)return
 gl?.dispose()
})
function reset(target=null){
 detail=target;zoom=1;panX=panY=spin=0;notify('');refresh()
}
function changeCount(n){
 seed=species();count=n;chosen=0
 move='idle';started=clock;reset()
}
function pick(i){
 seed=i;chosen=0;move='idle';started=clock
 reset(detail===-1?-1:null)
}
function inspect(v,x,y){
 if(detail!==null){reset();return}
 const hits=[]
 function target(x0,y0,w,h,what){
   const [a,b]=screen(v,x0,y0),k=v.scale/ratio
   const score=Math.hypot((x-a/ratio)/Math.max(20,w*k),(y-b/ratio)/Math.max(20,h*k))
   if(score<1.08)hits.push({score,what})
 }
 for(const d of v.actors)target(d.x,(d.y+1.46*d.s)*cp-d.z*sp,2.38*d.s,1.85*d.s,()=>{chosen=d.id;reset(-1)})
 for(const [i,o] of objects.entries())target(o.x,(i<3?1.36:.48)*o.s-o.z*sp,i<3?1.26:.6,i<3?1.48:.54,()=>{reset(i);notify(o.label)})
 if(hits.length)hits.sort((a,b)=>a.score-b.score)[0].what()
 else reset()
}
function fallback(){
 if(run){
   run.saved.mode='baked';finish(false)
 }
 $('live').disabled=$('hybrid').disabled=true
 gl?.dispose();gl=null;mode='baked';spin=0
 refresh();notify('Using sprites · Live 3D unavailable')
}
async function switchTo(next){
 if(next!=='baked'&&!gl){
   if($('live').disabled)return
   try{gl=(await import('./live.mjs')).createScene(gpu)}
   catch{fallback();return}
 }
 mode=next;spin=0;ticks=[];refresh()
}
gpu.addEventListener('webglcontextlost',fallback)
$('live').onclick=()=>switchTo('live')
$('hybrid').onclick=()=>switchTo('hybrid')
$('baked').onclick=()=>switchTo('baked')
$('reset').onclick=()=>reset()
$('tier').onclick=()=>{tier=tier%3+1;refresh()}
$('nextDragon').onclick=()=>pick((species()+1)%4)
$('focus').onclick=()=>reset(detail===-1?null:-1)
for(const b of all('[data-count]'))b.onclick=()=>changeCount(+b.dataset.count)
for(const b of all('[data-move]'))b.onclick=()=>{
 if(detail!==null&&detail!==-1)reset(-1)
 move=b.dataset.move;started=clock;spin=0;refresh()
}
function magnify(factor){
 zoom=clamp(zoom*factor,1,3.25)
 if(zoom<1.01){zoom=1;panX=panY=0}
 refresh()
}
const fingers=new Map()
function distance(){
 const [a,b]=[...fingers.values()]
 return b?Math.hypot(a.x-b.x,a.y-b.y):0
}
stage.onpointerdown=e=>{
 if(run)return
 stage.setPointerCapture(e.pointerId)
 fingers.set(e.pointerId,{x:e.clientX,y:e.clientY,travel:0})
 if(fingers.size>1)for(const p of fingers.values())p.travel=100
}
stage.onpointermove=e=>{
 const pt=fingers.get(e.pointerId)
 if(!pt||!frame)return
 const dx=e.clientX-pt.x,dy=e.clientY-pt.y,old=distance()
 pt.travel+=Math.hypot(dx,dy);pt.x=e.clientX;pt.y=e.clientY
 if(old){magnify(distance()/old);return}
 if(pt.travel<5)return
 if(mode!=='baked'&&detail!==null)spin+=dx*.019
 else{
   const limit=detail===null?1:.34
   panX=clamp(panX-dx*ratio/frame.scale,-5*limit,5*limit)
   panY=clamp(panY+dy*ratio/frame.scale,-3*limit,3*limit)
 }
 refresh()
}
stage.onpointerup=e=>{
 const p=fingers.get(e.pointerId)
 fingers.delete(e.pointerId)
 if(p&&p.travel<7&&frame)inspect(frame,e.clientX,e.clientY)
}
stage.onlostpointercapture=stage.onpointercancel=e=>fingers.delete(e.pointerId)
stage.onwheel=e=>{e.preventDefault();if(!run)magnify(Math.exp(-e.deltaY*.0015))}
stage.onkeydown=e=>{
 if(run)return
 if(e.key==='Home'||e.key==='Escape')reset()
 else if(['+','=','-'].includes(e.key))magnify(e.key==='-'?.8:1.25)
 else if(e.key==='Enter')$('focus').click()
 else if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
   if(detail!==null&&mode!=='baked'){spin+=e.key==='ArrowRight'?.24:-.24;refresh()}
   else pick((4+species()+(e.key==='ArrowRight'?1:-1))%4)
 }else return
 e.preventDefault()
}
function options(){
 const stats=gl?.stats()
 $('info').textContent=(mode!=='baked'?labels[mode]+' · '+stats.calls+' draws · '+stats.triangles.toLocaleString('en')+' triangles':'Sprites · 8 poses per action')+' · '+frame.w+' × '+frame.h
 $('duration').textContent='Tests 1, 6 and 12 dragons on this device. Keep the page visible for '+($('live').disabled?12:36)+' seconds. Motion runs during the test.'
 $('test').textContent=$('live').disabled?'Test sprites':'Compare performance'
 panel.showModal();panel.scrollTop=0
}
$('settings').onclick=options
panel.querySelector('[data-close]').onclick=()=>panel.close()
panel.onclose=()=>{last=performance.now();dirty=true}
$('fps').onclick=()=>{fps=!fps;ticks=[];refresh()}
$('motion').onclick=()=>{reduced=!reduced;refresh()}
// Interleave equal workloads. Exclude first render, shader warmup and tab changes.
$('test').onclick=async()=>{
 const saved={mode,count,tier,move,reduced,seed,chosen,detail,zoom,panX,panY,spin,started,clock}
 if(!$('live').disabled)await switchTo('live')
 const queue=[1,6,12].flatMap(n=>$('live').disabled?[[n,'baked']]:[[n,'live'],[n,'hybrid'],[n,'baked']])
 panel.close();run={saved,queue,results:[]}
 for(const e of all('header,footer,#stage'))e.inert=true
 $('message').hidden=true
 nextSample()
}
function nextSample(){
 if(!run.queue.length)return finish(true)
 ;[count,mode]=run.queue.shift()
 tier=3;seed=chosen=0;detail=null;spin=panX=panY=0;zoom=1;move='idle'
 clock=started=0;reduced=false
 run.begin=run.last=0;run.samples=[]
 $('progress').textContent=labels[mode]+' · '+count+' · Warming up'
 refresh()
}
function sample(now){
 if(!run.begin)run.begin=now
 const dt=now-run.begin
 if(dt<1000)return
 if(run.last)run.samples.push(now-run.last)
 run.last=now
 const message=labels[mode]+' · '+count+' · '+Math.max(0,Math.ceil((4000-dt)/1000))+'s'
 if($('progress').textContent!==message)$('progress').textContent=message
 if(dt<4000||!run.samples.length)return
 const a=run.samples.sort((a,b)=>a-b)
 run.results.push({n:count,mode,rate:(1000*a.length/a.reduce((v,u)=>v+u,0)).toFixed(1),p95:Math.round(a[Math.ceil(a.length*.95)-1])})
 nextSample()
}
function finish(complete){
 if(!run)return
 const {results,saved}=run
 run=null
 ;({mode,count,tier,move,reduced,seed,chosen,detail,zoom,panX,panY,spin,started,clock}=saved)
 for(const e of all('header,footer,#stage'))e.inert=false
 refresh();render(performance.now())
 if(!complete){notify('Test stopped');return}
 $('results').hidden=false
 const table=metric=>{
   const rows=Object.entries(labels).filter(([k])=>results.some(r=>r.mode===k))
   return '<table><thead><tr><th>'+metric+'</th><th>1</th><th>6</th><th>12</th></tr></thead><tbody>'+
     rows.map(([k,label])=>'<tr><td>'+label+'</td>'+results.filter(r=>r.mode===k)
       .map(r=>'<td>'+(metric==='FPS'?r.rate:r.p95+' ms')+'</td>').join('')+'</tr>').join('')+'</tbody></table>'
 }
 $('results').innerHTML='<strong>Dragons on screen · '+frame.w+' × '+frame.h+'</strong>'+table('FPS')+
 '<details><summary>Frame timing</summary>'+table('P95')+'<p>95% of frame intervals were at or below P95.</p></details>'+
 '<p>FPS counts screen redraws. Sprites have eight poses per cycle.</p>'
 options()
}
$('cancel').onclick=()=>finish(false)
document.addEventListener('visibilitychange',()=>{if(document.hidden&&run)finish(false);last=0;dirty=true})
window.addEventListener('resize',()=>{if(run)finish(false);measure()})
new ResizeObserver(measure).observe(document.querySelector('footer'))
async function boot(){
 const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)
 const defer=ios&&performance.getEntriesByType('navigation')[0]?.type==='reload'
 await Promise.all(['towns','ground','perch',...Object.keys(DURATION).map(k=>'crew-'+k)].map(async k=>{
   const image=new Image();image.src=k+'.webp';await image.decode();images[k]=image
 }))
 measure();await switchTo(defer?'baked':'live')
 measure();render(performance.now())
 $('loading').hidden=true;document.querySelector('main').inert=false;fields.ready=true
 requestAnimationFrame(loop)
 if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>notify('Offline cache unavailable'))
}
boot().catch(e=>{
 console.error(e)
 $('loading').innerHTML='<button>Retry loading the island</button>'
 $('loading').onclick=()=>location.reload()
})
