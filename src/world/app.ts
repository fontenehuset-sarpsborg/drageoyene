import {createNursery} from './nursery'
import {drawChart} from './constellations'
import {createAlbum} from './collection'
import {hideSpecimen} from './specimen'
import {lead,discovered} from '../../docs/field-guide.mjs'
import {createFlock} from './actors'
import {soundscape} from './audio'
import {art,glyph,name} from './art'
import {$,hud,panel,total,family,kinds,pretty,task,food} from './ui'
import {life,homes} from './life.mjs'
import {bound,connectCamera,limits,clamp} from './camera.mjs'
import {nature} from './nature'
import {atmosphere,tint,shore,shadows,clear,extras} from './sky'
import {plots,clearings} from './sites.mjs'
import {sites,readStarfall,record,residents,notes,districts,restored} from '../../docs/starfall.mjs'

const scene=$('scene'),plate=$('plate') as HTMLImageElement,dialog=$('panel') as HTMLDialogElement
const sound=soundscape(),storeKey='windfarers-starfall-settings'
const data=document.body.dataset
const device=matchMedia('(prefers-reduced-motion: reduce)')
const prefs={graphics:'auto',low:device.matches,muted:true}
try{
 const settings=JSON.parse(localStorage.getItem(storeKey)||'{}')
 if(['live','sprites'].includes(settings.graphics))prefs.graphics=settings.graphics
 if(!device.matches&&typeof settings.low==='boolean')prefs.low=settings.low
}catch{}
function save(){try{localStorage.setItem(storeKey,JSON.stringify({graphics:prefs.graphics,low:prefs.low}))}catch{}}
let log=readStarfall({}),crests:string[]=[],token='',sky='day',focus='',activePanel='',action:any=null
let timer=0,time=0,now=0,last=0,w=innerWidth,h=innerHeight,fps=0,rendering=false,interacting=false
let geo=limits(w,h),cam={x:0,y:0,z:geo.start},target={...cam},old={...cam}
let actors:Awaited<ReturnType<typeof createFlock>>,flock=$('flock') as HTMLCanvasElement,rigVersion=0
let current:any[]=[],skyMix={day:1,night:0,dusk:0,rain:0},visits:string[]=[]
let lastLight=-1,previousSky='',slow=0,manual=false,done=false
const send=(type:string,fields={})=>{parent.postMessage({type,token,...fields},location.origin)}
function event(event:string,value?:any,id=focus){
 const d={event,value,id,sky,at:Date.now()}
 log=record(log,d,d.at)
 visits=kinds.filter(k=>restored(log,k))
 send('cay-action',d)
}
function removeNote(){clearTimeout(timer);$('note').classList.remove('visible')}
function note(text:string,ms=2400){
 removeNote()
 $('note').textContent=text
 $('note').classList.add('visible')
 timer=window.setTimeout(removeNote,ms)
}
function remember(){
 $('snacks').hidden=true
 hud(focus,log,log.sky==='auto'?'auto':sky,false)
}
function unlock(){if(!prefs.muted)sound.enable(true)}
let synced=false,breeding=false
const album=createAlbum(dialog,{
 log:()=>log,low:()=>prefs.low,graphics:()=>data.mode,
 prepare:()=>{activePanel='album';removeNote();$('snacks').hidden=true},
 visit:setFocus,event,update:remember,chime:()=>sound.play('friend'),
 night:(name:string)=>{
   setFocus('');setSky('night');manual=true;target={x:0,y:-15,z:geo.fit}
   note(name+' · Look above the island',2900)
 }
})
const nursery=createNursery(dialog,{
 log:()=>log,event,low:()=>prefs.low,graphics:()=>data.mode,play:sound.play,
 prepare:()=>{hideSpecimen();activePanel='nursery';removeNote();$('snacks').hidden=true},
 trail:(id:string)=>{nursery.stop();album.detail(id)},returnToIsland:()=>{
   setFocus('');manual=true
   target=bound({x:106,y:343,z:Math.min(1.35,Math.max(.87,Math.min(w,h)/360))},w,h)
   note(name(log.nursery.featured)+' · Tap to visit',2700)
 },
 update:()=>{lastLight=-1;remember();nursery.companion($('companion'))}
})
function resetPanel(){
 nursery.stop()
 hideSpecimen()
 dialog.className=''
 dialog.removeAttribute('aria-label')
}
dialog.addEventListener('close',()=>{if(!dialog.open){resetPanel();nursery.refreshBuddy();activePanel=''}})
function pop(type:string){
 resetPanel()
 removeNote()
 $('snacks').hidden=true
 activePanel=type
 dialog.innerHTML=panel(type,focus,log,sky,prefs,crests)
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
function close(){dialog.close();resetPanel();activePanel=''}
function setFocus(id:string){
 if(dialog.open)close()
 if(!focus&&id)old={...cam}
 focus=id;action=null;manual=false
 if(!id)target=bound(old,w,h)
 remember();removeNote()
 if(id)sound.play('select',id)
}
function overview(){
 if(focus)setFocus('')
 manual=true
 target={x:0,y:-15,z:Math.abs(geo.fit-cam.z)<.008?geo.start:geo.fit}
}
function zoom(z:number){
 manual=true
 target=bound({...target,z},w,h)
}
function setSky(value:string){
 event('sky',value)
 sky=value==='auto'?autoSky():value
 close();remember()
 if(!focus)note(value==='auto'?'Following the island sky':pretty[value]+' on Starfall Cay',1800)
}
function autoSky(){
 const s=now%300
 return s<103?'day':s<156?'dusk':s<238?'night':s<272?'rain':'day'
}
function interact(which:string,value?:string){
 const id=focus,prev=log.book[id]||0
 if(!id)return
 const before=lead(log),goal=log.seek
 const feed=which==='feed',right=notes[id][0]===value
 $('snacks').hidden=true
 const pose=feed?'strike':which==='fly'?'flight':'play'
 action={pose,id,value,start:now,age:0,duration:pose==='strike'?1.42:pose==='play'?1.2:5.4,from:current.find(a=>a.id===id)}
 $('gift').innerHTML=pose==='flight'?'':glyph(feed?value!:'play')
 manual=false
 event(which,value)
 const level=log.book[id]||0
 let reward=''
 if(level===2&&prev<2){
   const k=family(id)
   reward=visits.length===4?'The Starfall beacon is lit!':restored(log,k)?districts[k].gift+' restored!':name(id)+' · Memory found!'
   if(total(log)===1)reward+=' · Lodge unlocked in Journal'
   sound.play(visits.length===4?'beacon':'memory',id)
 }else if(feed){
   reward=right?(prev?name(id)+' loves '+food[value!].toLowerCase()+'!':name(id)+' is your friend!'):'Try another treat · '+notes[id][3]
   sound.play(right?'friend':'feed',id)
 }else{
   sound.play(which as 'play'|'fly',id)
   if(prev===1)reward=task(id,log)
 }
 if(goal&&before&&(discovered(log,before.id)||log.traces[before.id]>before.step)){
   if(before.action)sound.play('memory',id)
   $('hint').textContent=task(id,log)
   if(discovered(log,before.id))album.success(before.id)
   else album.detail(goal)
   return
 }
 if(before?.action&&before.host===id&&!feed)reward='Still searching · Tap the clue for a hint'
 if(reward)note(reward,3100)
 $('hint').textContent=task(id,log)
}
function graphics(pref:string){
 prefs.graphics=pref;save()
 if(dialog.open)pop('settings')
 void startFlock(pref==='sprites')
}
function settings(k:string){
 if(k==='photo'){close();data.photo='true';return}
 if(k==='graphics'){
   graphics(({auto:'live',live:'sprites',sprites:'auto'})[prefs.graphics]!)
   return
 }
 if(k==='sound'){
   prefs.muted=!prefs.muted
   sound.enable(!prefs.muted);send('cay-action',{event:'sound',value:prefs.muted})
 }else if(k==='low'){prefs.low=!prefs.low;data.low=String(prefs.low);save();action=null;lastLight=-1}
 pop('settings')
}
const lodge=new Image()
lodge.src='lodge.webp'
let preview='',returnTo=cam
function aimLodge(){
 const [x,y]=clearings[preview],side=w>h&&h<=600
 const z=clamp(side?Math.min((w-275)/220,h/210):Math.min(w/280,(h-140)/215),.5,2.3)
 const centreX=side?(w-270)/2:w/2,centreY=side?h/2:(h-134)/2
 target={x:x+(geo.x-centreX)/z,y:y-33+(geo.y-centreY)/z,z}
 $('site').textContent=sites[preview]
 $('place').textContent=log.lodge===preview?'Pack away':'Place here'
}
function positionLodge(step:number){
 if(!preview){
   if(!total(log))return
   close()
   returnTo={...cam}
   manual=true
   data.build='true'
   $('placement').hidden=false
   $('westward').innerHTML=glyph('back')
   $('eastward').innerHTML=glyph('next')
   preview=log.lodge||'beach'
 }
 const keys=Object.keys(sites)
 preview=keys[(keys.indexOf(preview)+step+keys.length)%keys.length]
 aimLodge()
}
function finishLodge(place:boolean){
 if(place){
   event('lodge',log.lodge===preview?null:preview)
   note(log.lodge?'Keeper’s lodge · '+sites[log.lodge]:'Lodge packed away')
   sound.play('friend',log.fave||'ember')
 }
 preview=''
 data.build='false'
 $('placement').hidden=true
 target=bound(returnTo,w,h)
}
function drawLodge(c:CanvasRenderingContext2D,night:number,dusk:number,rain:number){
 const site=preview||log.lodge
 if(!site||!lodge.naturalWidth)return
 const [x,y]=clearings[site]
 c.save()
 c.translate(x,y)
 if(preview){
   c.beginPath();c.ellipse(0,-3,66,25,0,0,2*Math.PI)
   c.lineWidth=2.5;c.strokeStyle='#fff8ab';c.fillStyle='#fff9c339';c.fill();c.stroke()
 }
 c.drawImage(lodge,-60,-90,120,120)
 if(night+dusk+rain>.01){
   c.globalCompositeOperation='source-atop'
   c.fillStyle='rgba(25,34,105,'+(night*.43+.17*rain)+')'
   c.fillRect(-60,-90,120,120)
   c.globalCompositeOperation='lighter'
   const lamp=c.createRadialGradient(-6,-18,1,-6,-18,38)
   lamp.addColorStop(0,'rgba(251,145,28,'+(.86*night+.35*dusk)+')');lamp.addColorStop(1,'#ffb34400')
   c.fillStyle=lamp;c.fillRect(-48,-62,86,86)
 }
 c.restore()
}
function handle(b:HTMLButtonElement){
 const id=b.id,d=b.dataset
 if(id==='collection'&&!synced){
   dialog.innerHTML='<div class="panelhead"><h2>Update available</h2><button id="close">Close</button></div><p>Reopen Tidehaven online to sync the new collection with your island.</p>'
   return
 }
 if((id==='nursery'||d.breed)&&!breeding){
   dialog.innerHTML='<div class="panelhead"><h2>New nursery</h2><button id="close">Close</button></div><p>Reopen Tidehaven while online to finish installing the nursery.</p>'
   return
 }
 if(nursery.input(b))return
 if(id==='entry'&&log.seek){album.detail(log.seek);return}
 if(album.input(b))return
 if(id==='chooseLodge'){positionLodge(0);return}
 if(id==='westward'||id==='eastward'){positionLodge(id==='westward'?-1:1);return}
 if(id==='cancelLodge'||id==='place'){finishLodge(id==='place');return}
 if(id==='cancel'||id==='leave'){send('cay-leave');return}
 if(id==='close'){close();return}
 if(id==='back'){setFocus('');return}
 if(id==='overview'){overview();return}
 if(id==='favorite'){
   event('fave',undefined,log.fave===focus?null:focus);remember()
   note(log.fave?name(focus)+' leads your flock':'Favourite cleared')
   return
 }
 if(id==='prev'||id==='next'){
   setFocus(residents[(residents.indexOf(focus)+(id==='next'?1:residents.length-1))%residents.length]);return
 }
 if(id==='changeWeather'){pop('weather');return}
 if(['dragons','journal','settings','weather','entry'].includes(id)){pop(id);return}
 if(id==='plus'||id==='minus'){zoom(target.z*(id==='plus'?1.38:1/1.38));return}
 if(id==='feed'){$('snacks').hidden=!$('snacks').hidden;removeNote();return}
 if(d.snack){interact('feed',d.snack);return}
 if(id==='play'||id==='fly'){interact(id);return}
 if(d.visit){setFocus(d.visit);return}
 if(d.home){pop(d.home);return}
 if(d.weather){setSky(d.weather);return}
 if(d.pref){settings(d.pref);return}
 if(id==='find'){
   const visit=residents.find(id=>log.book[id]===1)||residents.find(id=>!log.book[id])
   if(visit){setFocus(visit);return}
 }
 if(d.look||id==='find'){
   close()
   if(focus)setFocus('')
   const [x,y]=d.look?plots[d.look]:[0,-338]
   manual=true
   target={x,y:y-62,z:Math.min(w/540,h/500)}
   note(d.look?districts[d.look].name:'The Starfall beacon')
 }
}
document.addEventListener('click',e=>{
 const t=e.target as HTMLElement
 if(t===dialog){
   const r=dialog.getBoundingClientRect()
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()
 }
 const b=t.closest('button')
 if(!b||scene.contains(b)||b.disabled)return
 unlock();sound.play('tap');handle(b)
})
window.addEventListener('keydown',e=>{
 if(dialog.open)return
 if(preview){
   if(e.key==='Escape')finishLodge(false)
   if(e.key==='ArrowLeft'||e.key==='ArrowRight')positionLodge(e.key==='ArrowLeft'?-1:1)
   return
 }
 if(e.key==='Escape'){
   if(data.photo==='true')data.photo='false'
   else if(!$('snacks').hidden)$('snacks').hidden=true
   else if(focus)setFocus('')
   else send('cay-leave')
 }
 if(e.key==='+'||e.key==='=')zoom(cam.z*1.3)
 if(e.key==='-')zoom(cam.z/1.3)
 if(e.key==='0')overview()
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
   if(focus)$(e.key==='ArrowRight'?'next':'prev').click()
   else{manual=true;target=bound({...target,x:target.x+(e.key==='ArrowLeft'?-1:1)*72/cam.z},w,h)}
 }
})
function leavePhoto(){if(data.photo==='true'){data.photo='false';return true}return false}
connectCamera(scene,{
 camera:()=>cam,unlock,
 move:c=>{if(preview)return;manual=true;interacting=true;cam=target=bound(c,w,h);removeNote()},
 tap:(b,px,py)=>{
   if(preview||leavePhoto())return
   if(!$('snacks').hidden){$('snacks').hidden=true;return}
   if(b?.id==='companion'){nursery.featured();return}
   if(b?.dataset.id){if(focus===b.dataset.id)interact('play');else setFocus(b.dataset.id)}
   else if(b?.dataset.home)pop(b.dataset.home)
   else if(focus)setFocus('')
   else removeNote()
 }
})
function resize(){
 w=innerWidth;h=innerHeight
 const next=limits(w,h)
 const adjust=c=>bound({...c,z:c.z/geo.start*next.start},w,h)
 cam=target=adjust(cam);old=adjust(old)
 geo=next;lastLight=-1
 if(preview){returnTo=adjust(returnTo);aimLodge()}
 if(dialog.open&&actors&&!rendering)render(0)
 if(focus)manual=false
}
window.addEventListener('resize',resize)
function moveEye(a:any,dt:number){
 if(focus&&!manual&&a){
   const side=w>h&&h<=600
   const room=side?Math.min(w-252,h*.83):Math.min(w*.72,(h-230)/.95)
   const z=clamp(room/a.w,.56,2.35)
   const mid=side?(w-218)/2:w/2
   const top=side?h*.54:h*.5-31
   target={x:a.x+(geo.x-mid)/z,y:a.y-a.w*.365-a.lift*.89+(geo.y-top)/z,z}
 }
 const ease=prefs.low?1:Math.min(1,1-Math.exp(-dt*(interacting?22:7)))
 for(const key of ['x','y','z'])cam[key]+=ease*(target[key]-cam[key])
 interacting=false
}
function put(b:HTMLElement,x:number,y:number,width:number,height:number){
 const W=Math.max(44,width),H=Math.max(44,height)
 b.style.width=W+'px';b.style.height=H+'px'
 b.style.transform='translate3d('+(x-W/2)+'px,'+(y-H/2)+'px,0)'
}
function showGift(a:any){
 const gift=$('gift')
 gift.hidden=!a||!action||action.pose==='flight'
 if(gift.hidden)return
 const food=action.pose==='strike'
 const p=prefs.low?.39:action.age/action.duration,q=clamp(p/.54,0,1)
 const reach=food?.33+.075*Math.sin(q*Math.PI):.38-.58*Math.sin(p*Math.PI)**2
 const height=food?-.12+.59*q+.30*Math.sin(q*Math.PI):.26+.63*Math.sin(p*Math.PI)
 const x=clamp(a.x+reach*a.dir*a.w,24,w-24),y=clamp(a.y-height*a.w,30,h-28)
 const scale=clamp(a.w/317,.68,1.34)*(food?clamp((.65-p)*6,0,1):clamp((1-p)*8,0,1))*clamp(p*10,0,1)
 gift.style.transform='translate3d('+x+'px,'+y+'px,0) rotate('+(food?50*q-30:p*315)+'deg) scale('+scale+')'
}
function render(dt:number){
 const rest=prefs.low
 if(!rest)time+=dt
 now+=dt
 if(action){
   action.age=now-action.start
   if(action.age>action.duration)action=null
 }
 if(log.sky==='auto')sky=autoSky()
 for(const key of Object.keys(skyMix))skyMix[key]+=((sky===key?1:0)-skyMix[key])*(rest?1:1-Math.exp(-dt*2.8))
 const {night,rain,dusk}=skyMix
 current=life(time,{night:night>.5,rain:rain>.5,low:rest,action})
 const chosen=current.find(a=>a.id===focus)
 moveEye(chosen,dt)
 const z=cam.z,x=geo.x-cam.x*z,y=geo.y-cam.y*z
 const DPR=Math.min(devicePixelRatio,Math.max(1,Math.min(2,1600/Math.max(w,h))))
 scene.dataset.zoom=z.toFixed(4)
 if(lastLight<0||now-lastLight>.12||previousSky!==sky){
   tint(skyMix,plate,$('lagoon'),$('light'),flock)
   sound.weather(night,rain)
   lastLight=now;previousSky=sky
 }
 $('lagoon').style.backgroundPosition=(50+cam.x*.016)+'% top'
 plate.style.transform='translate3d('+(x-800*z)+'px,'+(y-600*z)+'px,0) scale('+z+')'
 if(!focus||z<.85||Math.abs(cam.x)>280||Math.abs(cam.y)>235||w/z>970||h/z>630){
   shore(clear('sea',w,h,Math.min(DPR,1.3)),time,w,h,x,y,z)
 }
 const floor=clear('floor',w,h,DPR)
 floor.save()
 floor.translate(x,y);floor.scale(z,z)
 nature(floor,{time,night,rain,dusk,low:rest,restored:visits,scale:z})
 drawLodge(floor,night,dusk,rain)
 shadows(floor,current,focus,time)
 floor.restore()
 for(const [key,[a,b]] of Object.entries(plots)){
   const spot=$('h-'+key)
   spot.hidden=!!focus
   if(!focus)put(spot,x+a*z,y+(b-95)*z,181*z,182*z)
 }
 const buddy=$('companion')
 if(buddy&&log.nursery?.featured){
   buddy.hidden=!!focus||!!preview
   if(!buddy.hidden){
     const size=clamp(130*z,45,205)
     put(buddy,x+119*z,y+403*z-size*.25,size,size*.82)
   }
 }
 const visible:any[]=[]
 for(const a of current.sort((a,b)=>a.y+a.lift*5-b.y-b.lift*5)){
   const span=a.w*z,X=x+a.x*z,Y=y+(a.y-a.lift)*z
   const hit=$('d-'+a.id)
   const hidden=X+span<0||X-span>w||Y+span*.25<0||Y-span>h
   hit.hidden=!!(focus&&a.id!==focus)||hidden
   if(!hit.hidden)put(hit,X,Y-span*.33,span*.75,span*.62)
   if(hidden)continue
   visible.push({...a,x:X,y:Y,w:span,highlight:a.id===focus?'#ffdc5c':null})
 }
 showGift(visible.find(a=>a.id===focus))
 actors.render(w,h,data.mode==='live'?Math.min(1.5,DPR):DPR,visible)
 const fx=clear('fx',w,h,Math.min(1.5,DPR))
 atmosphere(fx,time,w,h,skyMix,rest)
 const chart=log.charts?.active
 if(chart!=null&&!focus&&!preview&&night>.05){
   // Place it in the open sky, above the beacon or to its left on wide screens.
   const wide=w>h,sz=wide?Math.min(w*.19,h*.31,204):Math.min(w*.51,h*.193,222)
   const X=wide?w*.218:w/2,Y=wide?Math.max(h*.205,64+sz*.28):Math.max(h*.177,72+sz*.28)
   fx.globalAlpha=night
   drawChart(fx,chart,X,Y,sz,time)
   fx.globalAlpha=1
 }
 for(const a of visible){
   extras(fx,a,time,action,rest,log.fave===a.id,crests.includes(a.id))
 }
 if(chosen){
   const l=lead(log)
   const value=l?.host===focus&&l.action?'Clue '+(l.step+1)+' / '+l.steps+' · Tap for hint':(action?.pose==='strike'?'Enjoying a treat':chosen.status)+(crests.includes(focus)?' · League crest':'')
   if($('status').textContent!==value)$('status').textContent=value
 }
}
async function startFlock(useSprites:boolean){
 const ticket=++rigVersion
 rendering=true
 let next=document.createElement('canvas');next.id='flock'
 let model
 try{model=await createFlock(next,useSprites,prefs.graphics==='auto')}
 catch(err){
   if(useSprites){rendering=false;throw err}
   return startFlock(true)
 }
 if(ticket!==rigVersion||done){model.dispose();return}
 const previous=actors
 actors=model;flock.replaceWith(next);flock=next;previous?.dispose()
 data.mode=useSprites?'sprites':'live'
 if(!useSprites)flock.addEventListener('webglcontextlost',e=>{e.preventDefault();if(!done&&ticket===rigVersion)void startFlock(true)},{once:true})
 rendering=false;slow=0;last=0;lastLight=-1
}
let snapshot=''
function tick(ms:number){
 requestAnimationFrame(tick)
 if(done||document.hidden||rendering||!actors||dialog.open){last=0;return}
 const elapsed=last?ms-last:0
 if(last&&elapsed<(prefs.low&&!interacting?65:24))return
 if(data.mode==='live'&&prefs.graphics==='auto'&&elapsed){
    slow=Math.max(0,slow+(elapsed>(prefs.low?129:78)?1:-.4))
    if(slow>=6){void startFlock(true);return}
 }
 last=ms
 const dt=Math.min(.1,elapsed/1000||1/60)
 // In reduced motion the camera snaps and no island prop is moving at rest.
 // Keep the automatic weather clock running without re-drawing still frames.
 if(prefs.low&&!action&&!interacting&&lastLight>=0){
   const stamp=[rigVersion,w,h,focus,manual,target.x,target.y,target.z,log.sky,log.sky==='auto'?autoSky():sky,log.fave,log.charts?.active,visits.join(),log.lodge,preview].join('|')
   if(snapshot===stamp){now+=dt;return}
   snapshot=stamp
 }else snapshot=''
 render(dt)
}
async function init(d){
 data.low=String(prefs.low);synced=d.guide===9;breeding=d.brood===10
 token=d.token;log=readStarfall(d.progress);visits=kinds.filter(k=>restored(log,k))
 sky=log.sky==='auto'?'day':log.sky
 for(const k of Object.keys(skyMix))skyMix[k]=k===sky?1:0
 prefs.muted=d.muted;crests=d.crests
 document.body.insertAdjacentHTML('afterbegin',art)
 $('targets').innerHTML=kinds.map(k=>'<button id="h-'+k+'" data-home="'+k+'" aria-label="'+districts[k].name+'"></button>').join('')+
  homes.map(a=>'<button id="d-'+a.id+'" data-id="'+a.id+'" aria-label="'+name(a.id)+'"></button>').join('')
 $('targets').insertAdjacentHTML('beforeend','<button id="companion" hidden></button>')
 nursery.companion($('companion'))
 remember()
 try{
   await Promise.all([plate.decode(),lodge.decode(),startFlock(prefs.graphics==='sprites')])
   resize();render(.016)
   data.ready='true';$('boot').hidden=true
   requestAnimationFrame(tick)
   if(d.nursery&&breeding)nursery.open()
   else if(d.collection&&synced)album.grid(true)
   else if(log.seek)note('Resume your trail in Dragons',3700)
   else if(!total(log)&&(h>w||h>600))note('Tap a dragon · Drag to explore',4600)
 }catch(e){
   console.error(e)
   $('boot').querySelector('p')!.textContent='Reconnect and try again to load the island.'
 }
}
window.addEventListener('visibilitychange',()=>{last=0;if(!document.hidden&&data.ready==='true')nursery.refreshBuddy();sound.enable(!document.hidden&&!prefs.muted)})
window.addEventListener('pagehide',e=>{if(!e.persisted){done=true;nursery.stop();sound.dispose();actors?.dispose()}})
if(top===self)location.replace('../#world')
else{
 window.addEventListener('message',e=>{
   if(e.source!==parent||e.origin!==location.origin)return
   const d=e.data
   if(!token&&d?.type==='cay-start'&&d.token)init(d)
   if(token&&d?.token===token&&d.type==='cay-warning'){
     if(dialog.open){
       if(!dialog.querySelector('.saveWarning'))dialog.querySelector('.panelhead')?.insertAdjacentHTML('afterend','<p role="alert" class="saveWarning">Storage full · Changes last only this visit</p>')
     }else note('Storage full · Changes last only this visit')
   }
 })
 if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(()=>{})
 parent.postMessage({type:'cay-ready'},location.origin)
}
