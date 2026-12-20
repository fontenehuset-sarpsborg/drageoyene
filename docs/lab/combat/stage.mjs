// Both renderers share camera, motion paths, timing, altitude and jaw positions.
import {cast} from './effects.mjs'
import {DURATION} from '../motion.mjs'
import {anchors} from '../cove/breath.mjs'
import {breeds,tile} from '../cove/world.mjs'
export const ids=['ember','brook','fern','kite']
const $=id=>document.getElementById(id)
const {sin,cos,PI,min,max}=Math
const clamp=t=>min(1,max(0,t))
const smooth=t=>clamp(t)**2*(3-2*clamp(t))
const pulse=(t,a,b,c)=>smooth((t-a)/(b-a))*(1-smooth((t-b)/(c-b)))
const lerp=(a,b,p)=>a+(b-a)*p
const images={}
export async function scenery(onLost){
 const floor=$('floor'),gpu=$('gpu'),fx=$('fx'),air=$('air')
 const base=floor.getContext('2d'),over=fx.getContext('2d')
 let gl=null,live=false,unavailable=false,last='',w,h,dpr,stopped=false
 function fallback(){
   unavailable=true;live=false;gpu.hidden=true;gl?.dispose();gl=null;last=''
   onLost()
 }
 gpu.addEventListener('webglcontextlost',fallback)
 async function use3D(value){
   if(value&&!unavailable&&!gl){
     try{gl=(await import('./rig.mjs')).actors(gpu)}catch{fallback()}
   }
   live=!!(value&&gl&&!unavailable);gpu.hidden=!live;last=''
 }
 await Promise.all(['ring',...Object.keys(DURATION)].map(async key=>{
   const img=new Image()
   img.src=key==='ring'?'ring.webp':'../cove/crew-'+key+'.webp'
   await img.decode();images[key]=img
 }))
 // Shade each landing once. The subdued foliage keeps green characters readable.
 const platform=document.createElement('canvas')
 platform.width=images.ring.width;platform.height=images.ring.height
 const ink=platform.getContext('2d')
 if('filter' in ink)ink.filter='saturate(74%) brightness(95%)'
 ink.drawImage(images.ring,0,0)
 ink.globalCompositeOperation='source-atop';ink.fillStyle='#2430681c';ink.fillRect(0,0,platform.width,platform.height)
 const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)
 await use3D(!(ios&&performance.getEntriesByType('navigation')[0]?.type==='reload'))
 function resize(){
   w=air.clientWidth;h=air.clientHeight
   dpr=min(devicePixelRatio||1,1.8,Math.sqrt(2100000/(w*h)))
   for(const canvas of [floor,fx]){
     canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
     canvas.getContext('2d').setTransform(dpr,0,0,dpr,0,0)
   }
   last=''
 }
 resize()
 const pivot=(a,y)=>({x:a.x,y:a.y-a.lift-y*a.scale})
 function sprite(o){
   const {pose,p,id,dir,x,y,lift,scale,tilt}=o
   const frame=Math.min(7,Math.floor(p*8))
   const [width,height,center]=tile.dragon
   base.save();base.translate(x,y-lift);base.scale(dir*scale,scale);base.rotate(-tilt)
   base.drawImage(images[pose],frame*224,id*192,224,192,-width/2,-center-height/2,width,height)
   base.restore()
   const [a,b]=anchors[id][frame]
   return {x:x+dir*(a*cos(tilt)-b*sin(tilt))*scale,y:y-lift-(a*sin(tilt)+b*cos(tilt))*scale}
 }
 function draw({hero,foe,clock,action,reduced,area,arena}){
   if(stopped)return
   const key=[hero,foe,w,h,area.top,area.bottom,live,reduced,arena].join()
   const still=key===last&&!action
   if(still&&reduced)return
   last=action?'':key
   const t=reduced?0:clock
   const {top,bottom}=area,space=bottom-top
   const tall=space/w>.71
   const width=tall?min(w*.604,space*.58):min(w*.424,space*.923)
   const left=tall?w*.31:w/2-min(w*.265,width*.668)
   const right=w-left,mid=top+space*(.526)
   const heights=tall?[mid+space*.194,mid-space*.194]:[mid+space*.034,mid-space*.034]
   const {kind,side=0,p=0,damage=0,heal=0,ko=false}=action||{}
   const big=kind==='ultimate',magic=['skill','technique','power','ultimate','tag','counter'].includes(kind)
   const melee=kind==='attack'
   const guard=kind==='guard',switching=kind==='switch'
   const motion=reduced?0:1
   const hit=action&&!reduced&&!switching&&!guard?pulse(p,.61,.676,.99):0
   const who=side?right:left,other=side?left:right
   const pre=magic?pulse(p,0,.23,.65):0
   const zoom=1+motion*(pre*(big?.205:.065)+hit*(big?.14:.048))
   const origin=lerp(who,other,smooth((p-.31)/.31))
   const kick=(big?6:2.8)*hit
   const dx=w/2-zoom*lerp(w/2,origin,(zoom-1)*1.8)+kick*sin(107*p)
   const dy=mid-zoom*mid+kick*cos(89*p)
   const pos=[left,right].map((x,i)=>{
     const s=(tall?(i?.87:1):1)*width*zoom
     return {x:x*zoom+dx,y:heights[i]*zoom+dy+sin(t*.94+i*3)*s*.008,w:s}
   })
   const team=pos.map(({x,y,w:size},i)=>{
     const id=ids.indexOf(i?foe:hero),dir=i?-1:1,home=pos[1-i],active=side===i
     let scale=size*(id===2?.143:.138)*(tall?1.04:1.116),tilt=0,lift=0,yaw=0
     let pose='idle',phase=((t+.6*i+.21*id)%3)/3
     if(action&&active){
       const q=motion*p
       if(switching){
         pose='flight';phase=reduced?.25:p
         const away=motion*sin(PI*p)**2
         x+=(p<.5?1:-1)*dir*away*size*.33
         lift=away*size*.18;scale*=1-.94*away
       }else if(melee){
         const reach=pulse(q,.21,.59,.99)
         const path=reach*min(.85,max(.25,1-size*(tall?.47:.535)/Math.abs(x-home.x)))
         x=lerp(x,home.x,path)-dir*size*.053*pulse(q,0,.22,.39)
         y=lerp(y,home.y,reach*(tall?.84:1))
         lift=sin(PI*reach)*size*.17+reach*size*.022
         pose=p<.22?'walk':(p>.79?'flight':'strike');phase=pose==='strike'?p:(p*2)%1
         yaw=.20*sin(q*PI)
         tilt=.15*sin(2*PI*q)
       }else if(magic){
         pose=big&&(p<.23||p>.82)?'flight':'strike'
         phase=pose==='flight'?p*2%1:p
         const charge=pulse(q,0,.34,1)
         lift=size*charge*(big?.135:kind==='power'?.076:.023)
         x+=dir*size*(.085*pulse(q,.24,.48,1)-.055*pulse(q,0,.2,.4))
         tilt=.13*pulse(q,0,.22,.44)-.06*pulse(q,.29,.53,.91)
         yaw=-charge*.12
       }else if(guard)tilt=.09*motion*sin(PI*p)
       if(reduced){phase=.56;if(!guard&&!switching)pose='strike'}
     }else if(action){
       x-=dir*size*.075*hit
       lift=hit*size*.041;tilt=hit*.23
       if(ko&&motion){
         const fall=smooth((p-.71)/.29)
         tilt+=.49*fall;scale*=1-.99*fall;lift+=size*.135*fall
       }
     }
     const aim=Math.atan2(y-home.y,Math.abs(x-home.x))*.38
     return {x,y,id,dir,tilt,lift,yaw,aim,scale,pose,p:phase,t:pose==='idle'?t+.45*i:phase*DURATION[pose]}
   })
   base.clearRect(0,0,w,h)
   for(const i of [1,0]){
     const a=pos[i],o=team[i]
     base.save()
     base.translate(a.x,a.y)
     if(i)base.scale(-1,1)
     base.drawImage(platform,-a.w*.5,-a.w*300/1120,a.w,a.w*.75)
     base.restore()
     base.save()
     base.translate(a.x,a.y+a.w*.018)
     const r=max(1,o.scale*2.55-o.lift*.62)
     base.scale(r,r*.35)
     const shade=base.createRadialGradient(0,0,0,0,0,1)
     shade.addColorStop(0,'#092342ae');shade.addColorStop(.58,'#19345970');shade.addColorStop(1,'#0a345100')
     base.fillStyle=shade;base.fillRect(-1,-1,2,2);base.restore()
   }
   let mouths
   if(live){
     try{mouths=gl.render(w,h,dpr,team)}
     catch{fallback()}
   }
   if(!mouths)mouths=team.map(sprite)
   over.clearRect(0,0,w,h)
   if(!reduced)for(let j=0;j<24;j++){
     const alt=(j*71.169+t*8)%h,xx=(j*134.183+sin(t*.6+j)*19+w)%w
     const r=(.5+.5*sin(j+2*t))*(1.3+j%4*.55)
     over.fillStyle=j%3?'#fffdd7aa':'#ffef93de'
     over.beginPath();over.ellipse(xx,h-alt,r,r*.48,-.7,0,7);over.fill()
   }
   if(!action)return
   const source=team[side],target=team[1-side]
   const to={x:target.x,y:target.y-target.scale*1.32}
   if(big&&motion){
     const g=over.createRadialGradient(source.x,source.y,0,source.x,source.y,w*.87)
     g.addColorStop(0,'#14124800');g.addColorStop(1,'#07194fd9')
     over.globalAlpha=pulse(p,0,.25,.83);over.fillStyle=g;over.fillRect(0,0,w,h);over.globalAlpha=1
   }
   if(!switching)cast(over,{element:breeds[source.id][1],kind,p,from:guard?pivot(source,1.28):mouths[side],to,size:pos[side].w*.76,reduced})
   function number(txt,i,color){
     const q=clamp((p-.60)/.4)
     if(!q)return
     const px=min(55,max(24,width*.137))*(1+motion*.22*sin(PI*clamp(q*2)))
     const x=pos[i].x-pos[i].w*(i?-.19:.19)
     const y=max(top+px*.5,pos[i].y-pos[i].w*(.22+motion*.15*q))
     over.save();over.translate(x,y);over.font='1000 '+px+'px system-ui';over.textAlign='center'
     over.strokeStyle='#13213c';over.lineWidth=px*.16;over.lineJoin='round';over.strokeText(txt,0,0)
     over.fillStyle=color;over.fillText(txt,0,0);over.restore()
   }
   if(damage)number('−'+damage,1-side,side?'#ff9985':big?'#ffe254':'#fff7cd')
   if(heal)number('+'+heal,side,'#95ffab')
 }
 return {draw,use3D,resize,get live(){return live},get lost(){return unavailable},
   dispose(){stopped=true;gl?.dispose()}}
}
