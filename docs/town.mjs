import {isHabitat,capacity,residents,farmLimit,FARM,plant,harvest,cropStatus,yieldFor,moveIn} from './care.mjs'
import {dragon,unlocked} from './game.mjs'
import {obstacle} from './land.mjs'
import {BALANCE as B} from './game.mjs'
import {sprite,artWidth,settledTerrain,climate,meadow} from './grove.mjs'
import {poseRect,islandImages} from './atlas.mjs'
import {groupPlan,moveGroup,regions,goods,cells,dx,dy,zone,unlockedZone,wins,bounds,shape,available,blocked,findSpace,reason,place,swap,unlock,storeItems,purchaseAction} from './land.mjs'

const camera={x:715,y:507,zoom:1,first:true}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
const action=(label,cmd,cls='',disabled=false)=>'<button type="button" class="'+cls+'" data-town="'+cmd+'" '+(disabled?'disabled':'')+'>'+label+'</button>'
const title=(label,sub)=>'<div class="row spread"><div><small class="gold">'+sub+'</small><h2>'+label+'</h2></div>'+action('×','close','dismiss')+'</div>'
function picture(t,width=64,mirror=false,frame=goods[t][6],level=1){
 const {file,side,rect:[x,y,w,h]}=sprite(t,frame,level),k=width/w
 return '<span class="townArt" style="width:'+width+'px;height:'+h*k+'px;background-image:url(./'+file+'.webp);background-size:'+side*k+'px auto;background-position:'+(-x*k)+'px '+(-y*k)+'px;transform:'+(mirror&&t===13?'rotate(90deg)':'scaleX('+(mirror?-1:1)+')')+'"></span>'
}
function drawObject(p,i,ghost=false){
 const {x,y,w,h}=bounds(p),name=goods[p.t][0]
 const width=artWidth(p)
 return '<button class="plotItem '+(ghost?'ghostItem':'')+'" aria-label="'+name+'" data-index="'+i+'" data-kind="'+p.t+'" data-tier="'+p.l+'" style="left:'+(x+w/2)+'px;top:'+(y+h-4)+'px;z-index:'+(ghost?1100:y+h)+'">'+picture(p.t,width,p.flip,p.crop?(cropStatus(p)==='Harvest'?20:19):undefined,p.l)+
 (isHabitat(p)?'<i class="aura"></i>':'')+
 (p.t===B.academy.building?'<span class="lotName">Academy</span>':
  p.t<9||p.t===FARM?'<span class="lotName">'+name+(p.t&&p.t<7?' · '+p.l:'')+'</span>':'')+'</button>'
}
const info=t=>t===B.academy.building?'Train dragons and unlock new attacks':t===FARM?'Grow food in 3–30 min · free berries':[
 'Breed dragons and collect hatchlings.',
 ...B.elements.map(e=>e+' · 1–3 beds · +'+B.hpBuff+' HP per level'),
 'Team · +'+B.atkBuff+' attack per level','Team · +'+B.hpBuff+' HP per level',
 'Open the shop from your island.','Earn '+B.land.millBonus+' extra coins per campaign victory.'
][t]||'Decorative · no battle bonus'
const tabs=['Buildings','Decor','Islands','Storage']
export function town(root,s,ui){
 const {modal,close,save,render,toast,sound,team,breed}=ui
 const ctrl=new AbortController(),opts={signal:ctrl.signal}
 const layer=root.querySelector('.townLayer'),panel=root.querySelector('.buildBar'),grid=layer.querySelector('.cells')
 const sceneItems=layer.querySelector('.placed'),preview=layer.querySelector('.preview')
 const {sites}=s
 const occupied=new Set(team.map(d=>d.habitat).filter(i=>i>=0))
 const cycleWeather=climate(root,layer)
 layer.insertAdjacentHTML('afterbegin',meadow(sites))
 let draft=null,edit=false,selected=[],renderer=null,k=1,tab=0,hold,drag,preferred=null
 const cam=camera
 if(cam.first){cam.first=false;const tall=root.clientWidth<root.clientHeight;cam.x=tall?487:601;cam.zoom=tall?2.08:1.32}
 function position(){
   const w=root.clientWidth,h=root.clientHeight
   k=Math.min(w/1580,h/1040)*cam.zoom
   const bound=(v,max,extent)=>clamp(v,Math.min(extent*.33,max/2),Math.max(max-extent*.33,max/2))
   cam.x=bound(cam.x,1536,w/k);cam.y=bound(cam.y,1024,h/k)
   layer.style.transform='translate('+(w/2-k*cam.x)+'px,'+(h/2-k*cam.y)+'px) scale('+k+')'
   layer.style.setProperty('--label',clamp(12/k,14,27)+'px')
   layer.style.setProperty('--nest-label',Math.min(64,11/k)+'px')
   for(const gate of layer.querySelectorAll('.gate')){
     const left=w/2+k*(parseFloat(gate.style.left)-cam.x)
     const top=h/2+k*(parseFloat(gate.style.top)-cam.y)
     const margin=clamp(12/k,14,27)*k*5
     const inset=w>h?Math.min(94,h*.25):0
     // Leave space for the raised action icons and the landscape home indicator.
     const bottom=Math.min(h*.38,Math.max(108,inset+14))
     gate.style.marginTop=inset?(clamp(top,inset,h-bottom)-top)/k+'px':''
     gate.hidden=left<margin||left>w-margin||top<32||top>h-32
   }
   root.classList.toggle('compact',k<.89)
   root.classList.toggle('overview',k<.45)
   renderer?.position(cam.x,cam.y,k)
 }
 const ratio=()=>Math.min(root.clientWidth/1580,root.clientHeight/1040)
 function focus(x,y){cam.x=x;cam.y=y;cam.zoom=clamp(.76/ratio(),1.25,4.6);position()}
 function zoom(factor){
   if(!factor)Object.assign(cam,{x:755,y:510,zoom:1})
   else cam.zoom=clamp(cam.zoom*factor,.9,5)
   position()
 }
 function commit(message){
   save();close();render();sound('win');toast(message)
 }
 function populate(){
   sceneItems.innerHTML=sites.map((p,i)=>p&&!p.stored&&unlockedZone(s,zone(p.x,p.y))?drawObject(p,i):'').join('')
   layer.querySelector('.gates').innerHTML=regions.map(([name,cost,required,x,y],r)=>unlockedZone(s,r)?'':'<button class="gate" style="left:'+x+'px;top:'+y+'px" data-town="region:'+r+'">'+name+'<small>'+(wins(s)<required?'Locked · '+required+' wins':'Unlock · <i class="coinChip" aria-label="coins"></i>'+cost)+'</small></button>').join('')
   grid.innerHTML=[...cells.values()].filter(c=>unlockedZone(s,c.r)).map(c=>'<i style="left:'+c.x*dx+'px;top:'+c.y*dy+'px"></i>').join('')
 }
 function shop(which=0){
   tab=which
   let html=title('Island Shop','<i class="coinChip" aria-label="coins"></i>'+s.coins+' · '+wins(s)+' campaign '+(wins(s)===1?'win':'wins'))
   html+='<div class="shopTabs">'+tabs.map((name,i)=>action(name,'shop:'+i,i===tab?'selected':'')).join('')+'</div><div class="goods">'
   if(tab===2){
     regions.forEach(([name,cost,required,x,y],r)=>{
       const open=unlockedZone(s,r)
       const count=[...cells.values()].filter(c=>c.r===r).length
       html+=action('<b>'+name+'</b><small>'+count+' cells · '+(open?'Open':required+' wins · <i class="coinChip" aria-label="coins"></i>'+cost)+'</small><strong>'+(open?'Visit':'View expansion')+'</strong>','region:'+r,'good region r'+r)
     })
   }else{
     const row=(t,i)=>{
       const [name,cost,,w,h]=goods[t],error=i<0?available(s,t):''
       html+=action(picture(t,54,false,undefined,i<0?1:sites[i].l)+'<b>'+name+'</b><small>'+w+' × '+h+' · '+info(t)+'</small><strong>'+(i>=0?'Place · Free':error==='Owned'?error:'<i class="coinChip" aria-label="coins"></i>'+cost+(error?' · '+error:''))+'</strong>',i<0?'buy:'+t:'restore:'+i,'good',!!error)
     }
     if(tab===3){
       sites.forEach((p,i)=>{if(p?.stored)row(p.t,i)})
       if(!sites.some(p=>p?.stored))html+='<p class="emptyStore">Storage is empty. Open a building or decoration and choose Store. Stored buildings keep their level but pause their bonus.</p>'
     }else{
       const featured=tab===0?[FARM,B.academy.building]:[]
       featured.forEach(t=>row(t,-1))
       goods.forEach((g,t)=>{if(t&&!featured.includes(t)&&g[5]===tabs[tab])row(t,-1)})
     }
   }
   modal('<div class="shop">'+html+'</div></div>')
   document.querySelector('.modal').scrollTop=0
 }
 function region(r){
   const [name,cost,need,x,y]=regions[r]
   if(unlockedZone(s,r)){close();focus(x,y);return}
   modal(title(name,'Island expansion')+'<p>'+need+' campaign wins required · '+wins(s)+' completed</p><p>Unlock building land across the bridge. Clear local obstacles and move your buildings here for free.</p><p>Balance <i class="coinChip" aria-label="coins"></i>'+s.coins+(s.coins>=cost?' → '+(s.coins-cost):' · Need '+(cost-s.coins)+' more')+'</p>'+action('Unlock · <i class="coinChip" aria-label="coins"></i>'+cost,'unlock:'+r,'primary',s.coins<cost||wins(s)<need))
 }
 function farmLabel(i){
   const p=sites[i],status=cropStatus(p)
   return p.crop?(status==='Harvest'?'Harvest +'+p.crop.food:status):'Farm · '+p.l
 }
 function updatePlots(){
   for(const el of sceneItems.querySelectorAll('[data-index]')){
     const i=+el.dataset.index,p=sites[i]
     if(p.t===0)el.querySelector(".lotName").textContent="Nest · "+ui.nestLabel()
     if(isHabitat(p)){
       const n=residents(s,i).length
       el.classList.toggle('inhabited',!!n)
       if(!el.dataset.count||el.dataset.count!==String(n)){el.dataset.count=String(n);el.querySelector('.lotName').innerHTML='<span>'+goods[p.t][0]+' · </span>'+n+'/'+capacity(p)}
     }
     if(p.t===FARM){
       const ready=cropStatus(p)==='Harvest'
       const label=el.querySelector('.lotName')
       label.textContent=farmLabel(i)
       label.classList.toggle('ripe',ready)
       if(ready&&!el.dataset.ripe){
         el.dataset.ripe='1'
         el.querySelector('.townArt').outerHTML=picture(FARM,artWidth(p),p.flip,20,p.l)
       }
     }
   }
 }
 function crops(i){
   const p=sites[i],crop=p.crop
   if(crop){
     const c=B.care.crops[crop.index],ready=crop.ready<=Date.now()
     return '<div class="cropNow" data-clock="'+i+'">'+picture(FARM,55,false,21+crop.index)+
       '<div><b>'+c.name+' · +'+crop.food+' food</b><progress max="'+(c.minutes*60000)+'" value="'+(c.minutes*60000-Math.max(0,crop.ready-Date.now()))+'"></progress></div>'+
       action(ready?'Harvest':cropStatus(p),'harvest:'+i,'primary',!ready)+'</div><p class="muted">Harvest never expires. Collect before storing. Upgrades apply to the next crop.</p>'
   }
   return '<div class="cropGrid">'+B.care.crops.map((c,n)=>action(
     picture(FARM,46,false,21+n)+'<b>'+c.name+'</b><small>'+c.minutes+' min · +'+yieldFor({l:Math.max(p.l,c.level)},c)+' food</small><strong>'+
     (p.l<c.level?'Farm Lv. '+c.level:c.coins?'Plant · <i class="coinChip" aria-label="coins"></i>'+c.coins:'Plant free')+'</strong>',
     'plant:'+i+':'+n,'seed',c.level>p.l||s.coins<c.coins)).join('')+'</div>'
 }
 function habitat(i){
   const p=sites[i],ids=residents(s,i),eligible=ids.length>=capacity(p)?[]:unlocked(s).filter(d=>!ids.includes(d.id)&&d.element===B.elements[p.t-1])
   const slots=ids.map(id=>'<div class="bed">'+ui.art(id)+'<b>'+ui.nameOf(id)+'</b><small>Level '+(s.levels[id]||1)+'</small>'+
      action('Feed & move','care:'+id,'small')+'</div>')
   while(slots.length<capacity(p))slots.push('<div class="bed vacantBed">Open slot</div>')
   return '<div class="beds">'+slots.join('')+'</div>'+
     (eligible.length?'<p>Move in for free</p><div class="row editOptions">'+eligible.map(d=>action(ui.nameOf(d.id)+' · '+(s.homes[d.id]===-1?'Nursery':'Transfer'),'assign:'+i+':'+d.id,'small')).join('')+'</div>':
      '<p class="muted">'+(ids.length===capacity(p)?p.l<B.buildMax?'Full · Upgrade for another slot.':'All slots occupied.':'No other matching dragons yet.')+'</p>')+
      '<p class="muted">Only your strongest '+B.elements[p.t-1]+' habitat grants a campaign bonus. Storing sends residents to the Nursery.</p>'
 }
 function tick(){
   if(document.hidden)return
   updatePlots()
   const live=document.querySelector('[data-clock]')
   if(!live)return
   const i=+live.dataset.clock,p=sites[i]
   if(!p?.crop)return
   if(p.crop.ready<=Date.now()){
     if(live.querySelector('button').disabled)details(i)
   }else{
     live.querySelector('button').textContent=cropStatus(p)
     const bar=live.querySelector('progress')
     bar.value=bar.max-(p.crop.ready-Date.now())
   }
 }
 const ticker=setInterval(tick,1000)
 document.addEventListener('visibilitychange',tick,opts)
 function details(i){
   document.querySelector("#toast")?.classList.remove("show")
   const p=sites[i],t=p.t,[name,cost]=goods[t],price=cost+B.buildStep*p.l
   const [w,h]=shape(p)
   let html=title(name,w+' × '+h+' · <i class="coinChip" aria-label="coins"></i>'+s.coins)+picture(t,90,p.flip,undefined,p.l)
   if(t===B.academy.building){
     const intro='<div class="row editOptions">'+picture(t,80,p.flip)+
       '<button type="button" class="primary" data-action="academy">Enter Academy</button></div>'
     const controls='<div class="row editOptions">'+action('Move','move:'+i,'small')+
       action('Store','store:'+i,'small')+action('Select more','multi:'+i,'small')+'</div>'
     modal('<div class="property">'+title(name,'Training grounds')+intro+
       '<p>Train dragons, improve stats and choose attacks. Your dragons keep their training when you store the Academy.</p>'+controls+'</div>')
     return
   }
   if(isHabitat(p)||t===FARM){
     const house=isHabitat(p)
     html=title(name+' · Lv. '+p.l,'<i class="coinChip" aria-label="coins"></i>'+s.coins+' · '+s.food+' food · '+(house?residents(s,i).length+'/'+capacity(p)+' residents':'Farm '+(sites.slice(0,i).filter(x=>x?.t===FARM).length+1)))+
       '<div class="tierLine">'+[1,2,3].map(n=>'<div class="'+(p.l===n?'currentTier':'')+'">'+picture(t,48,false,undefined,n)+'<small>Lv. '+n+'</small></div>').join('')+'</div>'+
       (house?habitat(i):crops(i))+'<div class="row editOptions">'+
       (p.l<B.buildMax?action('Upgrade · <i class="coinChip" aria-label="coins"></i>'+price,'upgrade:'+i,'small',s.coins<price):'<small>Max level</small>')+
       action('Close-up','look:'+i,'small')+action('Move','move:'+i,'small')+action('Store','store:'+i,'small',!!p.crop)+'</div>'
     if(!house&&p.l<B.buildMax)html+='<p class="muted">Next level unlocks '+B.care.crops[p.l].name+' and +'+(B.care.yieldPercent[p.l]-100)+'% yield over base.</p>'
     modal('<div class="property">'+html+'</div>');ui.paint();return
   }
   if(obstacle(t)){
     html+='<p>Clear '+w*h+' cells instantly. This cannot be undone.</p>'+action('Clear · <i class="coinChip" aria-label="coins"></i>'+cost,'clear:'+i,'primary',cost>s.coins)
   }else{
     html+='<p>'+info(t)+'</p><div class="row editOptions">'
     if(t===0)html+=action('Open nest','nest','primary')
     if(t===7)html+=action('Open shop','shop:0','primary')
     if(t&&t<=6)html+=p.l<B.buildMax?action('Upgrade · <i class="coinChip" aria-label="coins"></i>'+price,'upgrade:'+i,'primary',s.coins<price):'<b>Max level</b>'
     html+=action('Move','move:'+i)+(t?action('Store','store:'+i):'')+action('Select more','multi:'+i)+'</div>'
     if(t>0&&t<=8)html+='<p class="muted">Storage pauses the building’s benefit. Moving is free.</p>'
   }
   modal(html)
 }
 function updateBar(){
   root.classList.toggle('editing',edit||!!draft)
   root.classList.toggle('placing',!!draft)
   preview.innerHTML=''
   sceneItems.querySelectorAll('[data-index]').forEach(el=>{
     const i=+el.dataset.index
     el.hidden=draft?.group?draft.group.includes(i):draft?.i===i
     el.classList.toggle('chosen',selected.includes(i))
   })
   if(!draft){
     panel.innerHTML=edit?'<span>'+(selected.length?selected.length+' selected':'Tap land to build · Hold to move')+'</span>'+
       (selected.length?action('Move',selected.length===1?'move:'+selected[0]:'group'):'')+
       (selected.length===2?action('Swap','swap'):'')+
       (selected.length?action('Store','storeMany','',selected.some(i=>!sites[i].t||sites[i].crop)):'')+
       action('Done','end','primary'):''
     return
   }
   const {p,i,group}=draft,plan=group?groupPlan(s,group,p.x,p.y):null
   const msg=group?plan.error:reason(s,p,i),price=i<0?goods[p.t][1]:0
   preview.innerHTML=(plan?.items||[p]).map(p=>{const b=bounds(p);return '<div class="foot '+(msg?'invalid':'')+'" style="left:'+b.x+'px;top:'+b.y+'px;width:'+b.w+'px;height:'+b.h+'px"></div>'+drawObject(p,-1,true)}).join('')
   const status=msg?'✕ '+msg:'✓ '+(group?group.length+' items':goods[p.t][0])+' · '+(price?'<i class="coinChip" aria-label="coins"></i>'+s.coins+' → '+(s.coins-price):'Free')
   if(panel.dataset.state!==status||!panel.querySelector('[data-town="confirm"]')){
     panel.dataset.state=status
     panel.innerHTML='<span role="status">'+status+'</span>'+action('Cancel','end')+(group?'':action('Flip','flip'))+action('Place','confirm','primary',!!msg)
   }
 }
 function begin(t,i=-1,center=true,group=null){
   const [w,h]=shape({t})
   let p=i>=0&&!sites[i].stored?{...sites[i]}:null
   // Leave the Nest label and the nursery dragons clear in the default view.
   // Explicit taps and moves always keep their chosen location.
   if(!p&&!preferred&&t===B.academy.building){
     const nest=sites.find(v=>v?.t===0)
     if(nest&&Math.abs(nest.x*dx-cam.x)<dx*5&&Math.abs(nest.y*dy-cam.y)<dy*5){
       const site={t,l:1,x:nest.x,y:nest.y+shape(nest)[1]+1}
       if(!blocked(s,site))p=site
     }
   }
   p??=findSpace(s,t,(preferred?.x??cam.x)/dx-w/2,(preferred?.y??cam.y)/dy-h/2)
   preferred=null
   if(!p){toast('No space. Clear land or store an item.');return}
   if(i>=0&&sites[i].stored)p.l=sites[i].l
   close();selected=[];draft={p,i,group};edit=true
   const b=bounds(p)
   if(center)focus(b.x+b.w/2,b.y+b.h/2)
   updateBar()
 }
 function select(i){
   if(obstacle(sites[i].t)||!edit)return details(i)
   selected=selected.includes(i)?selected.filter(n=>n!==i):[...selected,i]
   updateBar()
 }
 function handle(cmd){
   const [key,id,arg]=cmd.split(':'),i=+id
   switch(key){
     case 'look':{
       const b=bounds(sites[i])
       close();cam.x=b.x+b.w/2;cam.y=b.y+b.h/2
       cam.zoom=clamp(Math.min(root.clientWidth/245,root.clientHeight/220)/ratio(),1,5)
       position();break
     }
     case 'weather':cycleWeather();break
     case 'close':preferred=null;close();break
     case 'shop':shop(i);break
     case 'region':region(i);break
     case 'unlock':if(unlock(s,i)){focus(regions[i][3],regions[i][4]);commit('Island unlocked')}break
     case 'care':ui.care(id);break
     case 'assign':if(moveIn(s,arg,i))commit(dragon(arg).name+' moved in');break
     case 'plant':if(plant(s,i,+arg))commit('Planted '+B.care.crops[+arg].name);break
     case 'harvest':{const amount=harvest(s,i);if(amount)commit('Harvested +'+amount+' food');break}
     case 'farmShop':shop(0);break
     case 'property':details(i);break
     case 'nest':close();breed();break
     case 'buy':if(!available(s,i))begin(i);break
     case 'restore':case 'move':begin(sites[i].t,i);break
     case 'upgrade':case 'clear':if(purchaseAction(s,i,key))commit(key==='clear'?'Land cleared':'Building upgraded');break
     case 'store':case 'storeMany':if(storeItems(s,key==='store'?[i]:selected))commit('Moved to storage');break
     case 'group':begin(sites[selected[0]].t,selected[0],true,[...selected]);break
     case 'multi':close();selected=[i];edit=true;updateBar();break
     case 'swap':if(swap(s,...selected))commit('Positions swapped');else toast('Choose two items with the same footprint');break
     case 'edit':edit=true;updateBar();break
     case 'end':preferred=null;edit=false;draft=null;selected=[];updateBar();break
     case 'flip':draft.p.flip=!draft.p.flip;updateBar();break
     case 'confirm':if(draft&&(draft.group?moveGroup(s,draft.group,draft.p.x,draft.p.y):place(s,draft.p,draft.i)))commit('Placement saved');break
   }
 }
 document.addEventListener('click',e=>{
   const item=e.target.closest('[data-town]')
   if(item){sound();handle(item.dataset.town)}
   const lens=e.target.closest('[data-camera]')
   if(lens)zoom(+lens.dataset.camera)
   const plot=e.target.closest('.plotItem')
   if(plot&&!draft&&e.detail===0&&!skipClick)select(+plot.dataset.index)
 },opts)
 const points=new Map()
 const point=e=>({x:e.clientX,y:e.clientY})
 const distance=()=>{const [a,b]=points.values();return b?Math.hypot(a.x-b.x,a.y-b.y):1}
 let skipClick=false
 function put(e,lift){
   const [w,h]=shape(draft.p)
   draft.p.x=Math.round((cam.x+(e.clientX-root.clientWidth/2)/k)/dx-w/2)
   draft.p.y=Math.round((cam.y+(e.clientY-root.clientHeight/2-lift)/k)/dy-h/2)
   updateBar()
 }
 root.addEventListener('pointerdown',e=>{
   if(e.target.closest('[data-town],[data-action],[data-camera],.buildBar'))return
   const item=e.target.closest('.plotItem'),i=item?+item.dataset.index:-1
   clearTimeout(hold);skipClick=false
   points.set(e.pointerId,point(e));root.setPointerCapture(e.pointerId)
   if(points.size>1){drag=null;return}
   const atGhost=e.target.closest('.ghostItem,.foot')
   drag={i,origin:point(e),moved:false,mode:draft&&atGhost?'place':'pan'}
   if(!draft&&!selected.length&&i>=0&&!obstacle(sites[i].t))hold=setTimeout(()=>{
      if(drag&&!drag.moved){begin(sites[i].t,i,false);drag.mode='place';drag.moved=true}
   },420)
 },opts)
 root.addEventListener('pointermove',e=>{
   const old=points.get(e.pointerId);if(!old)return
   const d=distance()
   points.set(e.pointerId,point(e))
   if(points.size>1){if(d)zoom(distance()/d);return}
   if(!drag)return
   if(!drag.moved&&Math.hypot(drag.origin.x-e.clientX,drag.origin.y-e.clientY)<5)return
   drag.moved=true;clearTimeout(hold)
   if(drag.mode==='place')put(e,e.pointerType==='touch'?36:0)
   else{cam.x-=(e.clientX-old.x)/k;cam.y-=(e.clientY-old.y)/k;position()}
 },opts)
 function finish(e){
   if(!points.delete(e.pointerId))return
   clearTimeout(hold)
   if(e.type==='pointerup'&&drag&&!drag.moved){
     if(draft&&drag.mode!=='place')put(e,0)
     else if(!draft&&drag.i>=0)select(drag.i)
     else if(!draft&&edit&&!selected.length){
       const x=cam.x+(e.clientX-root.clientWidth/2)/k,y=cam.y+(e.clientY-root.clientHeight/2)/k
       if(unlockedZone(s,zone(Math.floor(x/dx),Math.floor(y/dy)))){preferred={x,y};shop()}
     }
   }
   // A touch click can be retargeted to a newly opened property under
   // the finger. Require its own press before activating a dialog button.
   const overlay=document.querySelector('.modal-back')
   if(overlay&&e.pointerType==='touch'){
     const stray=event=>{
       if(event.detail>0){event.preventDefault();event.stopImmediatePropagation()}
     }
     overlay.addEventListener('click',stray,true)
     overlay.addEventListener('pointerdown',()=>overlay.removeEventListener('click',stray,true),{capture:true,once:true})
   }
   skipClick=true;drag=null;setTimeout(()=>skipClick=false,280)
 }
 for(const type of ['pointerup','pointercancel','lostpointercapture'])root.addEventListener(type,finish,opts)
 root.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.001))},{signal:ctrl.signal,passive:false})
 const resize=new ResizeObserver(position)
 resize.observe(root)
 populate();updatePlots();position()
 const fallback=()=>{
   renderer?.dispose();renderer=null;root.classList.remove('settled');root.classList.add('basic')
   const group=document.createElement('div')
   group.className='resting'
   group.innerHTML=team.map((d,i)=>{
     const home=sites[d.habitat],b=home&&bounds(home)
     const peers=team.filter(a=>a.habitat===d.habitat)
     const x=b?b.x+b.w/2+36*(peers.indexOf(d)-(peers.length-1)/2):[328,627,464][i]
     const y=b?b.y+b.h-17:[567,420,388][i]
     return '<span style="left:'+x+'px;top:'+y+'px;width:'+(b?(peers.length===1?74:48):105)+'px">'+ui.art(d.id)+'</span>'
   }).join('')
   layer.append(group)
   ui.paintResting(group)
 }
 Promise.all([import('./island.mjs'),islandImages(team)]).then(async ([{mount},images])=>{
   const settled=await settledTerrain(images[2],sites,occupied)
   if(!root.isConnected||ctrl.signal.aborted)return
   const objects=sites.map((p,index)=>{if(!p||p.stored)return null;
     const b=bounds(p);return {index,t:p.t,x:b.x+b.w/2,y:b.y+b.h/2}
   }).filter(Boolean)
   renderer=mount(root,objects,team,fallback,images,Object.fromEntries(team.map(({id,species=id,age})=>[id,poseRect(species,age)])),settled)
   root.classList.add('settled')
   position()
 }).catch(fallback)
 const dispose=()=>{clearInterval(ticker);clearTimeout(hold);ctrl.abort();resize.disconnect();renderer?.dispose()}
 dispose.command=handle
 return dispose
}
