import {layout} from './layout.mjs'

const $=id=>document.getElementById(id)
const rect=(node,x,y,w,h=w)=>{
  node.style.left=x+'px';node.style.top=y+'px'
  node.style.width=w+'px';node.style.height=h+'px'
}
const range=(x,a,b)=>Math.min(b,Math.max(a,x))

export function field(api){
 const belt=$('belt'),arc=$('arc'),tip=$('tip'),field=$('field')
 const cards=[[],[]], paths=arc.querySelectorAll('path'),dot=arc.querySelector('circle')
 let area,battle,drag,signature
 function target(i){
   if(!api.ready()||drag||!battle.enemies[i]?.hp)return
   api.select({...api.current(),target:i})
 }
 for(const side of [0,1])for(let i=0;i<3;i++){
   const button=document.createElement('button')
   button.className='fighter'
   button.dataset[side?'rival':'friend']=i
   const activate=()=>{
     if(!api.ready()||drag)return
     if(side)target(i)
     else if(i===battle.p)api.details()
     else api.team(i)
   }
   // A fast touch following a cast can end without a synthesized click.
   // Keep keyboard clicks and guard against a duplicate on touch devices.
   let origin,lastTouch=-Infinity
   button.onpointerdown=e=>{
     if(e.isPrimary&&e.pointerType==='touch')origin={x:e.clientX,y:e.clientY,id:e.pointerId}
   }
   button.onpointercancel=()=>{origin=null}
   button.onpointerup=e=>{
     if(e.pointerId!==origin?.id)return
     lastTouch=performance.now()
     const start=origin
     origin=null
     if(Math.hypot(e.clientX-start.x,e.clientY-start.y)<12)activate()
   }
   button.onclick=e=>{if(!e.detail||performance.now()-lastTouch>600)activate()}
   cards[side].push(button)
   field.append(button)
 }
 function position(side,index,current=battle){
   const front=side?current.enemies.findIndex(x=>x.hp>0):current.p
   const rank=index===front?0:index<front?index+1:index
   return area.teams[side][rank]||area.teams[side][index]
 }
 function place(){
   const tall=matchMedia('(orientation: portrait), (max-width:640px) and (min-height:465px)').matches
   const top=$(tall?'team':'hero').getBoundingClientRect().bottom+5
   const bottom=document.querySelector('footer').getBoundingClientRect().top-5
   area=layout(innerWidth,top,bottom,tall)
   for(const [i,btn] of [...belt.children].entries()){
     const {x,y}=area.moves[i]
     rect(btn,x,y,area.size)
   }
   belt.style.setProperty('--orb',area.size+'px')
   if(battle)for(let side=0;side<2;side++)cards[side].forEach((btn,i)=>{
     const a=position(side,i)
     const w=Math.max(44,a.w*.91),h=Math.max(44,a.w*.833)
     rect(btn,a.x,a.y-a.w*.186,w,h)
     btn.style.setProperty('--perch',a.w+'px')
   })
   return {...area,height:innerHeight}
 }
 function update(b,after,msg,phase,type){
   battle=b
   signature=[b.turn,b.p,b.e,b.players.map(u=>u.id),b.enemies.map(u=>u.id)].join('.')
   for(const side of [0,1]){
     const group=side?'enemies':'players'
     b[group].forEach((u,i)=>{
       const button=cards[side][i],active=(side?b.e:b.p)===i
       button.disabled=!u.hp||phase!=='ready'
       button.hidden=!u.hp
       button.setAttribute('aria-pressed',active)
       button.setAttribute('aria-label',api.dragon(u.id).name+' · '+u.hp+' / '+u.max+' HP · '+(side?'Target':active?'Move details':'Switch or tag'))
       const hp=Math.round(100*u.hp/u.max),end=Math.min(hp,Math.round(100*(after?.[group][i]?.hp??u.hp)/u.max))
       button.innerHTML='<span class="mini">'+api.sigil(api.ids.indexOf(u.id))+'<span><u style="width:'+hp+'%"></u><i style="width:'+end+'%"></i></span></span>'
     })
   }
   const alert=$('alert')
   alert.hidden=phase!=='ready'
   alert.classList.toggle('warn',!!msg)
   alert.textContent=msg||(type==='guard'?'Guard your lead':b.turn?'Turn '+(b.turn+1):'Drag a move to a rival')
   $('turn').hidden=true
 }
 // The first two render entries participate in the current exchange. The
 // other dragons keep their own idle poses and stay in their assigned slots.
 function actors(b,step,hp){
   const order=[step?.next&&step.p>=.5?step.next:step?.hero||b.players[b.p],step?.foe||b.enemies[b.e]]
   const slots=[]
   const put=(u,side)=>{
     const list=side?b.enemies:b.players
     const index=list.indexOf(u)
     const point=position(side,index,b)
     const dir=area.tall&&point.x!==innerWidth/2?(point.x>innerWidth/2?-1:1):side?-1:1
     slots.push({...point,id:api.ids.indexOf(u.id),dir})
   }
   put(order[0],0);put(order[1],1)
   if(slots[0].x!==slots[1].x){
     slots[0].dir=Math.sign(slots[1].x-slots[0].x)
     slots[1].dir=-slots[0].dir
   }
   for(const side of [0,1])for(const u of side?b.enemies:b.players){
     if(u!==order[side]&&(step?hp?.get(u)??u.hp:u.hp)>0)put(u,side)
   }
   return {key:signature,slots}
 }
 function validAt(x,y){
   const side=drag.type==='guard'?0:1
   let best=Infinity,chosen=-1
   for(const [i,btn] of cards[side].entries()){
     if(btn.disabled||(!side&&i!==battle.p))continue
     const box=btn.getBoundingClientRect()
     const dx=(x-box.left-box.width*.5)/(box.width*.5+5)
     const dy=(y-box.top-box.height*.5)/(box.height*.5+5)
     const d=dx*dx+dy*dy
     if(Math.abs(dx)<=1&&Math.abs(dy)<=1&&d<best){best=d;chosen=i}
   }
   return chosen
 }
 function aim(e){
   const x=e.clientX,y=e.clientY
   if(!drag.moved&&Math.hypot(x-drag.x,y-drag.y)<8)return
   const g=drag
   if(!g.moved){
     g.moved=true
     g.open=api.select({type:g.type,target:g.before.target})
     g.hover=-1
     document.body.dataset.drag=g.type
     arc.removeAttribute('hidden');tip.hidden=false
   }
   const side=g.type==='guard'?0:1
   const next=g.open?validAt(x,y):-1
   if(next!==g.hover){
     if(g.hover!==-1)cards[side][g.hover].classList.remove('aimed')
     g.hover=next
     if(next!==-1)cards[side][next].classList.add('aimed')
     if(side)api.select({type:g.type,target:next<0?g.before.target:next})
   }
   const good=next!==-1
   arc.classList.toggle('valid',good)
   const a=area.moves[g.slot],bend=area.tall?Math.min(36,innerWidth*.1):0
   const path='M '+a.x+' '+a.y+' Q '+((x+a.x)*.5+bend)+' '+((y+a.y)*.5-20)+' '+x+' '+y
   for(const p of paths)p.setAttribute('d',path)
   dot.setAttribute('cx',x);dot.setAttribute('cy',y)
   tip.textContent=!g.open?$('forecast').lastElementChild.textContent:
     good?'Release · '+api.dragon((side?battle.enemies:battle.players)[next].id).name:
     side?'Aim at a rival':'Aim at your lead'
   tip.classList.toggle('valid',good)
   tip.style.left=range(x,84,innerWidth-84)+'px'
   tip.style.top=range(y-64,12,innerHeight-60)+'px'
 }
 function clear(){
   const g=drag
   if(!g)return
   drag=null
   if(belt.hasPointerCapture(g.pointer))belt.releasePointerCapture(g.pointer)
   field.querySelector('.aimed')?.classList.remove('aimed')
   delete document.body.dataset.drag
   tip.hidden=true;arc.setAttribute('hidden','')
   return g
 }
 function cancel(){
   const g=clear()
   if(g?.moved&&api.ready())api.select(g.before)
 }
 belt.addEventListener('pointerdown',e=>{
   const el=e.target.closest('button[data-move]')
   if(!el||drag||!api.ready()||e.button!==0||!e.isPrimary)return
   e.preventDefault()
   drag={pointer:e.pointerId,x:e.clientX,y:e.clientY,type:el.dataset.move,slot:[...belt.children].indexOf(el),before:api.current()}
   // Capture on the persistent parent. A preview can replace the button nodes.
   belt.setPointerCapture(e.pointerId)
 })
 belt.addEventListener('pointermove',e=>{if(e.pointerId===drag?.pointer)aim(e)})
 belt.addEventListener('pointerup',e=>{
   if(e.pointerId!==drag?.pointer)return
   aim(e)
   const g=clear()
   if(!api.ready())return
   if(!g.moved){api.select({type:g.type,target:g.before.target});return}
   if(!g.open||g.hover===-1){api.select(g.before);return}
   api.commit()
 })
 for(const kind of ['lostpointercapture','pointercancel'])belt.addEventListener(kind,e=>{
   if(e.pointerId===drag?.pointer)cancel()
 })
 window.addEventListener('blur',cancel)
 window.addEventListener('pointerdown',e=>{
   if(drag&&e.pointerId!==drag.pointer)cancel()
 },true)
 // A hardware keyboard or assistive click still takes the two-tap route.
 belt.addEventListener('click',e=>{if(e.detail)e.stopImmediatePropagation()},true)
 function guide(dialog,pause){
   const clues=['Flame tail','Wave fins','Sprout shell','Forked wings']
   const older=document.body.dataset.ember?'4.1 models':'4.0 models'
   dialog('guide','Dragon silhouettes','<div class="roster">'+api.ids.map((id,i)=>
     '<div><div class="sample" style="--row:'+i+'"></div><b>'+api.dragon(id).name+'</b><small>'+clues[i]+'</small></div>').join('')+
     '</div><div class="row"><button id="outline" aria-pressed="false">Silhouettes</button><button id="previous" aria-pressed="false">'+older+'</button></div><button id="backMenu">Back</button>')
   for(const key of ['outline','previous'])$(key).onclick=()=>{
     const yes=document.querySelector('.roster').classList.toggle(key)
     $(key).setAttribute('aria-pressed',String(yes))
   }
   $('backMenu').onclick=pause
 }
 return {actors,place,update,cancel,guide,get dragging(){return !!drag}}
}
