import {BALANCE as B} from './game.mjs'
import {buildings,portraits,artwork} from './atlas.mjs'
import {groupPlan,moveGroup,regions,goods,cells,dx,dy,zone,unlockedZone,wins,bounds,shape,available,findSpace,reason,place,swap,unlock,storeItems,purchaseAction} from './land.mjs'

const camera={x:715,y:507,zoom:1,first:true}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
const action=(label,cmd,cls='',disabled=false)=>'<button type="button" class="'+cls+'" data-town="'+cmd+'" '+(disabled?'disabled':'')+'>'+label+'</button>'
const title=(label,sub)=>'<div class="row spread"><div><small class="gold">'+sub+'</small><h2>'+label+'</h2></div>'+action('×','close','dismiss')+'</div>'
function picture(t,width=64,mirror=false){
 const sprite=goods[t][6], [x,y,w,h]=buildings[sprite],k=width/w
 return '<span class="townArt" style="width:'+width+'px;height:'+h*k+'px;background-image:url(./'+(sprite>=9?'goods':'havly')+'.webp);background-size:'+1254*k+'px auto;background-position:'+(-x*k)+'px '+(-y*k)+'px;transform:'+(mirror&&t===13?'rotate(90deg)':'scaleX('+(mirror?-1:1)+')')+'"></span>'
}
function drawObject(p,i,ghost=false){
 const {x,y,w,h}=bounds(p),name=goods[p.t][0]
 const width=Math.max(w,h*1.2)*(p.t===12?1.1:.97)+(p.l-1)*6
 return '<button class="plotItem '+(ghost?'ghostItem':'')+'" aria-label="'+name+'" data-index="'+i+'" style="left:'+(x+w/2)+'px;top:'+(y+h-4)+'px;z-index:'+(ghost?1100:y+h)+'">'+picture(p.t,width,p.flip)+
 (p.t<9?'<span class="lotName">'+name+(p.t&&p.t<7?' · '+p.l:'')+'</span>':'')+'</button>'
}
const info=t=>[
 'Breed dragons and collect hatchlings.',
 ...B.elements.map(e=>e+' · +'+B.hpBuff+' HP per level'),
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
 let draft=null,edit=false,selected=[],renderer=null,k=1,tab=0,hold,drag,preferred=null
 const cam=camera
 if(cam.first){cam.first=false;if(root.clientWidth<root.clientHeight){cam.x=475;cam.zoom=1.58}}
 function position(){
   const w=root.clientWidth,h=root.clientHeight
   k=Math.min(w/1580,h/1040)*cam.zoom
   const bound=(v,max,extent)=>clamp(v,Math.min(extent*.33,max/2),Math.max(max-extent*.33,max/2))
   cam.x=bound(cam.x,1536,w/k);cam.y=bound(cam.y,1024,h/k)
   layer.style.transform='translate('+(w/2-k*cam.x)+'px,'+(h/2-k*cam.y)+'px) scale('+k+')'
   layer.style.setProperty('--label',clamp(12/k,14,27)+'px')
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
   layer.querySelector('.gates').innerHTML=regions.map(([name,cost,required,x,y],r)=>unlockedZone(s,r)?'':'<button class="gate" style="left:'+x+'px;top:'+y+'px" data-town="region:'+r+'">'+name+'<small>'+(wins(s)<required?'Locked · '+required+' wins':'Unlock · ◈ '+cost)+'</small></button>').join('')
   grid.innerHTML=[...cells.values()].filter(c=>unlockedZone(s,c.r)).map(c=>'<i style="left:'+c.x*dx+'px;top:'+c.y*dy+'px"></i>').join('')
 }
 function shop(which=0){
   tab=which
   let html=title('Island Shop','◈ '+s.coins+' · '+wins(s)+' campaign wins')
   html+='<div class="shopTabs">'+tabs.map((name,i)=>action(name,'shop:'+i,i===tab?'selected':'')).join('')+'</div><div class="goods">'
   if(tab===2){
     regions.forEach(([name,cost,required,x,y],r)=>{
       const open=unlockedZone(s,r)
       const count=[...cells.values()].filter(c=>c.r===r).length
       html+=action('<b>'+name+'</b><small>'+count+' cells · '+(open?'Open':required+' wins · ◈ '+cost)+'</small><strong>'+(open?'Visit':'View expansion')+'</strong>','region:'+r,'good region r'+r)
     })
   }else{
     const row=(t,i)=>{
       const [name,cost,,w,h]=goods[t],error=i<0?available(s,t):''
       html+=action(picture(t,54)+'<b>'+name+'</b><small>'+w+' × '+h+' · '+info(t)+'</small><strong>'+(i>=0?'Place · Free':error==='Owned'?error:'◈ '+cost+(error?' · '+error:''))+'</strong>',i<0?'buy:'+t:'restore:'+i,'good',!!error)
     }
     if(tab===3){
       sites.forEach((p,i)=>{if(p?.stored)row(p.t,i)})
       if(!sites.some(p=>p?.stored))html+='<p class="emptyStore">Storage is empty. Open a building or decoration and choose Store. Stored buildings keep their level but pause their bonus.</p>'
     }else goods.forEach((g,t)=>{if(t&&g[5]===tabs[tab])row(t,-1)})
   }
   modal('<div class="shop">'+html+'</div></div>')
   document.querySelector('.modal').scrollTop=0
 }
 function region(r){
   const [name,cost,need,x,y]=regions[r]
   if(unlockedZone(s,r)){close();focus(x,y);return}
   modal(title(name,'Island expansion')+'<p>'+need+' campaign wins required · '+wins(s)+' completed</p><p>Unlock building land across the bridge. Clear local obstacles and move your buildings here for free.</p><p>Balance ◈ '+s.coins+(s.coins>=cost?' → '+(s.coins-cost):' · Need '+(cost-s.coins)+' more')+'</p>'+action('Unlock · ◈ '+cost,'unlock:'+r,'primary',s.coins<cost||wins(s)<need))
 }
 function details(i){
   const p=sites[i],t=p.t,[name,cost]=goods[t],price=cost+B.buildStep*p.l
   const [w,h]=shape(p)
   let html=title(name,w+' × '+h+' · ◈ '+s.coins)+picture(t,90,p.flip)
   if(t>=16){
     html+='<p>Clear '+w*h+' cells instantly. This cannot be undone.</p>'+action('Clear · ◈ '+cost,'clear:'+i,'primary',cost>s.coins)
   }else{
     html+='<p>'+info(t)+'</p><div class="row editOptions">'
     if(t===0)html+=action('Open nest','nest','primary')
     if(t===7)html+=action('Open shop','shop:0','primary')
     if(t&&t<=6)html+=p.l<B.buildMax?action('Upgrade · ◈ '+price,'upgrade:'+i,'primary',s.coins<price):'<b>Max level</b>'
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
       (selected.length?action('Store','storeMany','',selected.some(i=>!sites[i].t)):'')+
       action('Done','end','primary'):''
     return
   }
   const {p,i,group}=draft,plan=group?groupPlan(s,group,p.x,p.y):null
   const msg=group?plan.error:reason(s,p,i),price=i<0?goods[p.t][1]:0
   preview.innerHTML=(plan?.items||[p]).map(p=>{const b=bounds(p);return '<div class="foot '+(msg?'invalid':'')+'" style="left:'+b.x+'px;top:'+b.y+'px;width:'+b.w+'px;height:'+b.h+'px"></div>'+drawObject(p,-1,true)}).join('')
   const status=msg?'✕ '+msg:'✓ '+(group?group.length+' items':goods[p.t][0])+' · '+(price?'◈ '+s.coins+' → '+(s.coins-price):'Free')
   if(panel.dataset.state!==status||!panel.querySelector('[data-town="confirm"]')){
     panel.dataset.state=status
     panel.innerHTML='<span role="status">'+status+'</span>'+action('Cancel','end')+(group?'':action('Flip','flip'))+action('Place','confirm','primary',!!msg)
   }
 }
 function begin(t,i=-1,center=true,group=null){
   const [w,h]=shape({t})
   const p=i>=0&&!sites[i].stored?{...sites[i]}:findSpace(s,t,(preferred?.x??cam.x)/dx-w/2,(preferred?.y??cam.y)/dy-h/2)
   preferred=null
   if(!p){toast('No space. Clear land or store an item.');return}
   if(i>=0&&sites[i].stored)p.l=sites[i].l
   close();selected=[];draft={p,i,group};edit=true
   const b=bounds(p)
   if(center)focus(b.x+b.w/2,b.y+b.h/2)
   updateBar()
 }
 function select(i){
   if(sites[i].t>=16||!edit)return details(i)
   selected=selected.includes(i)?selected.filter(n=>n!==i):[...selected,i]
   updateBar()
 }
 function handle(cmd){
   const [key,id]=cmd.split(':'),i=+id
   switch(key){
     case 'close':preferred=null;close();break
     case 'shop':shop(i);break
     case 'region':region(i);break
     case 'unlock':if(unlock(s,i)){focus(regions[i][3],regions[i][4]);commit('Island unlocked')}break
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
   if(!draft&&!selected.length&&i>=0&&sites[i].t<16)hold=setTimeout(()=>{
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
   skipClick=true;drag=null;setTimeout(()=>skipClick=false,280)
 }
 for(const type of ['pointerup','pointercancel','lostpointercapture'])root.addEventListener(type,finish,opts)
 root.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.001))},{signal:ctrl.signal,passive:false})
 const resize=new ResizeObserver(position)
 resize.observe(root)
 populate();position()
 const fallback=()=>{renderer?.dispose();renderer=null;root.classList.add('basic')}
 Promise.all([import('./island.mjs'),artwork()]).then(([{mount},images])=>{
   if(!root.isConnected||ctrl.signal.aborted)return
   const objects=sites.filter(p=>p&&!p.stored).map(p=>{
     const b=bounds(p);return {t:p.t,x:b.x+b.w/2,y:b.y+b.h/2}
   })
   renderer=mount(root,objects,team,fallback,images,portraits)
   position()
 }).catch(fallback)
 return ()=>{clearTimeout(hold);ctrl.abort();resize.disconnect();renderer?.dispose()}
}
