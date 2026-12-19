import {DURATION,FRAMES,site,base,cut,travel,projected,sp,cp} from './motion.mjs'
import {poses} from './poses.mjs'

const $=id=>document.getElementById(id), ui=document.body.dataset
const modes=['live','baked'], moves=[...document.querySelectorAll('[data-move]')]
const screen=$('stage'),canvas=$('sprites'),ink=canvas.getContext('2d')
const effects=$('effects'),fx=effects.getContext('2d')
const data=new Map()
const tau=2*Math.PI, clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
let lab,level=3,mode='idle',yaw=0,zoom=1,focus='',time=0,last=0,started=0,paused=false
let sceneTime=0,phase=0,dpr=1,w=0,h=0,fps=0,frames=0,since=0
let reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,sound=false,audio,notice,token=0,transition=0
let showing=false,change=0,cycle=0,points={},request=0,dirty=true
const active=(el,on)=>el.setAttribute('aria-pressed',String(on))
function hint(msg){
 clearTimeout(notice);$('notice').hidden=false;$('notice').textContent=msg
 notice=setTimeout(()=>$('notice').hidden=true,2300)
}
function tone(from,to,length,volume=.055,wave='sine'){
 if(!sound||!window.AudioContext)return
 try{
  audio??=new AudioContext()
  if(audio.state==='suspended')audio.resume().catch(()=>{})
  const o=audio.createOscillator(),g=audio.createGain(),now=audio.currentTime
  o.type=wave;o.frequency.setValueAtTime(from,now);o.frequency.exponentialRampToValueAtTime(to,now+length)
  g.gain.setValueAtTime(.0001,now);g.gain.exponentialRampToValueAtTime(volume,now+.015);g.gain.exponentialRampToValueAtTime(.0001,now+length)
  o.connect(g);g.connect(audio.destination);o.start(now);o.stop(now+length)
 }catch{}
}
function load(name){
 if(data.has(name))return data.get(name).ready
 const img=new Image()
 img.src=name+'.webp'
 const ready=img.decode().then(()=>{data.get(name).loaded=true;invalidate();return img}).catch(e=>{
  data.delete(name);hint('Image unavailable. Reconnect and try again.');throw e
 })
 data.set(name,{img,ready})
 return ready
}
const pic=name=>data.get(name)?.loaded&&data.get(name).img
const bakedFiles=(n,m)=>Promise.all([load('isle-'+n),load(m)])
function measure(){
 const next=Math.min(devicePixelRatio||1,2,Math.sqrt(1800000/(innerWidth*innerHeight)))
 if(next===dpr&&w===Math.round(innerWidth*dpr)&&h===Math.round(innerHeight*dpr))return
 dpr=next;w=Math.round(innerWidth*dpr);h=Math.round(innerHeight*dpr)
 for(const c of [effects,canvas]){c.width=w;c.height=h}
 invalidate()
}
function view(){
 const tall=w<=h||innerWidth<=520
 const hero=focus==='dragon',den=focus==='den'
 const orbit=focus?0:yaw,side=Math.abs(Math.sin(orbit))
 const walking=mode==='walk'
 const pet=projected(base.x,1.47,base.z,orbit),nest=projected(site.x,level*.25+1,site.z,orbit)
 let [cx,cy]=hero?pet:den?nest:[tall?-.17:0,.89+.37*side]
 const available=h-(tall?235:innerHeight<=490?70:125)*dpr
 const fit=hero?[walking?6.9:5.9,mode==='flight'?5.85:4.9]:den?[5,5.4]:
   [tall?(walking?10.85:9.55)+side*.22:12.4,7.08+1.82*side+(mode==='flight'?.8:0)]
 const scale=Math.min(w/fit[0],Math.max(h*.48,available)/fit[1])*zoom
 if(hero&&mode==='flight')cy+=.58
 if(tall)cy+=9*dpr/scale
 return {w,h,scale,cx,cy,yaw:orbit,focus,spin:focus?-yaw:0,mode,time:sceneTime,phase,level}
}
const pixel=(v,p)=>[w*.5+(p[0]-v.cx)*v.scale,h*.5-(p[1]-v.cy)*v.scale]
function renderBaked(v){
 const map=pic('isle-'+level),atlas=pic(mode)
 if(!map||!atlas)return
 const s=v.scale,[ox,oy,ow,oh]=cut.isle
 const [ix,iy]=pixel(v,[ox,oy])
 ink.clearRect(0,0,w,h)
 ink.drawImage(map,ix-ow*s/2,iy-oh*s/2,ow*s,oh*s)
 const {x,z,y,turn}=travel(mode,sceneTime,phase)
 const mirror=mode==='walk'&&Math.cos(turn)<0?-1:1
 const [xx,yy]=pixel(v,[x,-z*sp])
 const [dx,dy,dw,dh]=cut.pet
 const i=Math.min(FRAMES[mode]-1,Math.floor(phase*FRAMES[mode]))
 const {w:fw,h:fh}=poses.sizes
 ink.save();ink.translate(xx,yy)
 ink.scale(s*mirror,s)
 ink.save();ink.scale(1.94-y*.33,.50-y*.10)
 const shadow=ink.createRadialGradient(0,0,0,0,0,1)
 shadow.addColorStop(0,'#162637');shadow.addColorStop(.56,'#152536ce');shadow.addColorStop(1,'#15253600')
 ink.globalAlpha=.66-y*.35;ink.fillStyle=shadow;ink.fillRect(-1,-1,2,2);ink.restore()
 const height=y*cp
 ink.drawImage(atlas,i%4*fw,Math.floor(i/4)*fh,fw,fh,dx-dw/2,-dy-dh/2-height,dw,dh)
 ink.restore()
 const [mx,my]=poses.mouth[mode][i]
 return [x+mx*mirror,my+height-z*sp]
}
function glow(x,y,r,color){
 const g=fx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'rgba(255,120,20,0)')
 fx.fillStyle=g;fx.fillRect(x-r,y-r,2*r,2*r)
}
function magic(v,mouth){
 fx.clearRect(0,0,w,h)
 const s=v.scale
 const pet=projected(base.x,1.4,base.z,v.yaw),nest=projected(site.x,level*.24+.9,site.z,v.yaw)
 points={dragon:pixel(v,pet),den:pixel(v,nest)}
 const [ax,ay]=points.den
 if(!reduced){
  // Sparse, animated wave glints and smoke-free embers above the hearth.
  for(let i=0;i<40;i++){
   const t=sceneTime*.27+i*.618,x=((i*.38419)%1)*w,y=(.17+.78*((i*.5872)%1))*h
   const twinkle=Math.max(0,Math.sin(t*tau))**14
   if(((x-w*.5)/(s*6.7))**2+((y-h*.52)/(s*4.2))**2<1)continue
   fx.fillStyle='rgba(231,255,255,'+twinkle*.86+')'
   fx.fillRect(x-6*dpr,y,12*dpr,1.2*dpr);fx.fillRect(x,y-2.5*dpr,1.3*dpr,6*dpr)
  }
  for(let i=0;i<14;i++){
   const t=(sceneTime*.52+i*.3819)%1
   const x=ax+s*(Math.cos(i*91)*.69+.23*Math.sin(i+t*6)),y=ay-s*(level*.32+t*1.43)
   fx.fillStyle='rgba(255,224,91,'+Math.sin(t*Math.PI)+')'
   fx.fillRect(x,y,s*.034,s*.043)
  }
  if(time-change<.64&&change>0){
   const k=(time-change)/.64
   for(let i=0;i<24;i++){
    const x=ax+Math.cos(i*7)*s*2.4*k,y=ay+Math.sin(i*7)*s*2.17*k
    glow(x,y,s*.26*(1-k)+.1,'#fff89b')
   }
  }
 }
 if(mode!=='strike'||!mouth||phase<.32||phase>.87)return
 const [x,y]=pixel(v,mouth)
 const burst=clamp((phase-.32)/.21,0,1)*clamp((.87-phase)/.17,0,1)
 const direction=projected(1.9,-.38,.36,v.yaw-(v.focus==='dragon'?v.spin:0))
 fx.save()
 fx.globalCompositeOperation='lighter'
 glow(x,y,s*(.24+.3*burst),'#ff631f')
 for(let i=0;i<24;i++){
  const a=(i/24+phase*4)%1
  const xx=x+s*direction[0]*a*burst,yy=y-s*direction[1]*a*burst+.15*s*a*Math.sin(27*phase+15*i)
  glow(xx,yy,s*(.08+.35*a)*burst+.1,'#ff521b')
 }
 fx.restore()
}
function draw(){
 const v=view()
 const mouth=ui.mode==='live'?lab?.draw(v):renderBaked(v)
 magic(v,mouth)
}
function invalidate(){dirty=true;if(ui.ready&&!request&&!paused&&!document.hidden)request=requestAnimationFrame(loop)}
function loop(now){
 request=0
 if(paused||document.hidden)return
 const dt=last?(now-last)*.001:0
 if(!dirty&&dt<.014){request=requestAnimationFrame(loop);return}
 dirty=false;last=now;time+=Math.min(.15,dt)
 if(!reduced)sceneTime+=Math.min(.15,dt)
 phase=reduced?({strike:.55,flight:.2,walk:.25,idle:0})[mode]:((time-started)/DURATION[mode])%1
 if(mode==='strike'&&time-started>=DURATION.strike){motion('idle');phase=0}
 draw()
 if(showing){
  frames++
  if(now-since>=900){
   fps=Math.round(frames*1000/(now-since))
   $('counter').textContent=(reduced?'Still':fps+' FPS')+' · '+(ui.mode==='live'?'3D':'2.5D')
   since=now;frames=0
  }
 }
 if(!request&&(!reduced||mode==='strike'))request=requestAnimationFrame(loop)
}
async function motion(m){
 const serial=++cycle
 if(ui.mode==='baked'&&!pic(m)){await load(m);if(cycle!==serial)return}
 mode=ui.motion=m;started=time
 for(const a of ['walk','flight','strike'])if(a!==m&&pic(a))data.delete(a)
 for(const el of moves)active(el,el.dataset.move===m)
 if(m==='strike'){tone(260,39,.79,.07,'sawtooth');tone(153,26,1,.125,'triangle')}
 else if(m!=='idle')tone(330,610,.14)
 invalidate()
}
function camera(){
 ui.yaw=String(Math.round(yaw*180/Math.PI))
 $('reset').hidden=!(Math.abs(yaw)>.001||focus||zoom!==1)
 active($('focusDragon'),focus==='dragon');active($('focusDen'),focus==='den')
 ui.focus=focus||'isle'
 invalidate()
}
function reset(){focus='';zoom=1;yaw=0;camera()}
function inspect(target){zoom=1;focus=target===focus?'':target;yaw=0;camera()}
async function switchMode(name){
 const serial=++token
 if(name==='live'&&!lab){
  if($('live').disabled)return
  $('live').disabled=true
  const ok=await prepareLive()
  if(!ok){lose();hint('Continuing in 2.5D');return}
  $('live').disabled=false
  if(token!==serial)return
 }
 if(name==='baked'){
  await Promise.all([bakedFiles(level,mode),load('idle')])
  if(token!==serial)return
  if(!pic(mode)||!pic('isle-'+level))return switchMode(name)
 }
 ui.mode=name
 for(const id of modes)active($(id),name===id)
 $('model').hidden=name!=='live';canvas.hidden=name==='live'
 yaw=0;last=0;since=performance.now();frames=0
 camera()
}
async function choose(n){
 const id=++transition
 if(ui.mode==='baked')await load('isle-'+n)
 if(id!==transition)return
 level=n;ui.tier=String(n);
 for(const a of [1,2,3])if(a!==n&&pic('isle-'+a))data.delete('isle-'+a)
 $('tier').textContent='Level '+n
 change=time;tone(320,300+140*n,.32)
 invalidate()
}
for(const el of moves)el.onclick=()=>motion(el.dataset.move)
for(const id of modes)$(id).onclick=()=>switchMode(id)
$('prev').onclick=()=>choose((level+1)%3+1)
$('next').onclick=()=>choose(level%3+1)
$('reset').onclick=reset
$('focusDragon').onclick=()=>inspect('dragon')
$('focusDen').onclick=()=>inspect('den')
const fingers=new Map()
let anchor,dragged=false,dist=0
function pinch(){const [a,b]=[...fingers.values()];return Math.hypot(a.x-b.x,a.y-b.y)}
screen.onpointerdown=e=>{
 screen.setPointerCapture(e.pointerId)
 fingers.set(e.pointerId,{x:e.clientX,y:e.clientY})
 if(fingers.size===1){anchor={x:e.clientX,y:e.clientY,angle:yaw};dragged=false}
 if(fingers.size===2){dist=pinch();dragged=true}
}
screen.onpointermove=e=>{
 if(!fingers.has(e.pointerId))return
 fingers.set(e.pointerId,{x:e.clientX,y:e.clientY})
 if(fingers.size===2){
  const gap=pinch()
  zoom=clamp(zoom*gap/Math.max(1,dist),.7,2.25);dist=gap
  camera()
 }else if(anchor){
  const dx=e.clientX-anchor.x
  if(Math.hypot(dx,e.clientY-anchor.y)>6)dragged=true
  if(dragged&&ui.mode==='live'){yaw=anchor.angle-dx/innerWidth*tau;camera()}
 }
}
function drop(e){
 fingers.delete(e.pointerId)
 if(!dragged&&anchor&&e.type==='pointerup'&&ui.ready){
  const [key,near]=Object.entries(points).map(([k,[x,y]])=>[k,Math.hypot(x-e.clientX*dpr,y-e.clientY*dpr)]).sort((a,b)=>a[1]-b[1])[0]||[]
  if(focus&&near>view().scale*1.98)reset()
  else if(near<view().scale*1.98)inspect(key)
  else reset()
 }
 anchor=null
}
screen.onpointerup=screen.onpointercancel=drop
screen.onwheel=e=>{e.preventDefault();zoom=clamp(zoom*Math.exp(-e.deltaY*.0016),.7,2.25);camera()}
screen.onkeydown=e=>{
 if(e.key==='+'||e.key==='=')zoom=clamp(zoom*1.2,.7,2.25)
 else if(e.key==='-')zoom=clamp(zoom/1.2,.7,2.25)
 else if(e.key==='Home'||e.key==='Escape')return reset()
 else if(ui.mode==='live'&&e.key.startsWith('Arrow'))yaw+=e.key==='ArrowRight'?.21:-.21
 else return
 e.preventDefault();camera()
}

function open(id){
 paused=true
 $(id).showModal()
}
for(const d of document.querySelectorAll('dialog')){
 d.querySelector('[data-close]').onclick=()=>d.close()
 d.onclose=()=>{paused=false;last=0;since=performance.now();frames=0;invalidate()}
}
$('compare').onclick=async()=>{
 const [before,after]=await Promise.all([load('game-art'),load('lab-art')])
 const c=$('sheet').getContext('2d')
 c.clearRect(0,0,840,600)
 c.strokeStyle='#a2eafa59';c.lineWidth=2;c.beginPath()
 c.moveTo(420,0);c.lineTo(420,600);c.moveTo(0,300);c.lineTo(840,300);c.stroke()
 ;[before,after].forEach((img,i)=>{
   c.drawImage(img,0,0,320,320,420*i+60,0,300,300)
   c.drawImage(img,level*320,0,320,320,420*i+60,300,300,300)
 })
 $('subjects').textContent='Embertail · Adult   /   Ember Den · Level '+level
 if(!$('reference').open)open('reference')
}
$('settings').onclick=()=>{
 const info=lab?.stats()
 $('info').textContent=ui.mode==='live'
   ?'Live 3D · '+info.triangles.toLocaleString('en-US')+' triangles · '+info.calls+' draw calls'
   :'2.5D · Four animation sheets rendered from the 3D model'
 open('panel')
}
$('stats').onclick=()=>{
 showing=!showing;active($('stats'),showing)
 $('counter').hidden=!showing
 $('counter').textContent=reduced?'Still': 'Measuring…'
 $('panel').close()
}
$('motion').onclick=()=>{
 reduced=!reduced
 active($('motion'),reduced)
 if(showing)$('counter').textContent=reduced?'Still':'Measuring…'
 $('panel').close()
}
$('sound').onclick=()=>{
 sound=!sound;active($('sound'),sound);tone(330,700,.22)
}
$('export').onclick=async()=>{
 const el=$('export')
 el.disabled=true;el.textContent='Preparing model…'
 try{
  const {dragonGLB}=await import('./export.mjs')
  const blob=await dragonGLB()
  const link=document.createElement('a')
  link.href=URL.createObjectURL(blob);link.download='Embertail.glb'
  document.body.append(link);link.click();link.remove()
  setTimeout(()=>URL.revokeObjectURL(link.href),60000)
  el.textContent='Save again · Embertail.glb'
 }catch{el.textContent='Try again · Embertail.glb'}
 finally{el.disabled=false}
}
window.addEventListener('resize',measure)
document.addEventListener('visibilitychange',()=>{last=0;invalidate()})
window.addEventListener('pageshow',()=>{last=0;measure();invalidate()})
function lose(){
 lab=null;$('live').disabled=true
 $('hint').textContent='This device is using the 2.5D renderer. Pinch to zoom or tap the dragon or habitat for a closer look.'
}
const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)
function contextLost(e){
 e.preventDefault()
 lose()
 switchMode('baked')
 hint('Continuing in 2.5D')
}
window.addEventListener('pagehide',e=>{
 if(e.persisted||!lab)return
 $('model').removeEventListener('webglcontextlost',contextLost)
 lab.renderer.dispose()
 lab.renderer.forceContextLoss()
 lab=null
})
async function prepareLive(){
 const model=$('model')
 try{
  if(!model.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'}))return false
  const {createLive}=await import('./live.mjs')
  lab=createLive(model)
  lab.draw(view())
  model.addEventListener('webglcontextlost',contextLost)
  return true
 }catch{return false}
}
async function start(){
 measure();active($('motion'),reduced)
 // On iOS a reload can start before the old page's GPU context is gone.
 // Show the cached poses immediately and defer GPU allocation to a tap.
 const reloading=ios&&(history.state?.labView||performance.getEntriesByType('navigation')[0]?.type==='reload')
 if(reloading){
  if(history.state?.labView==='no-gl')lose()
  await switchMode('baked')
 }else if(await prepareLive())await switchMode('live')
 else{lose();await switchMode('baked')}
 if(ios)try{history.replaceState({...history.state,labView:$('live').disabled?'no-gl':'ready'},'')}catch{}
 ui.ready='true';$('loading').hidden=true
 document.querySelector('main').inert=false
 invalidate()
 if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})
}
document.querySelector('main').inert=true
start().catch(()=>{
 const button=document.createElement('button')
 button.textContent='Retry loading';button.onclick=()=>location.reload()
 document.querySelector('main').inert=false
 $('loading').style.pointerEvents='auto';$('loading').replaceChildren(button)
})
