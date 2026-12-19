import {BALANCE as B,dragon} from './game.mjs'

const cfg=B.encounters
const threshold=Math.round(cfg.threshold*100)+'%'
const penalty=state=>state.drain?'−'+state.drain+' focus':state.restore?'Boss heals '+state.restore:'Heavy damage'

export function guardianStrip(b,state){
 if(!state)return ''
 const unit=b.enemies[state.index],name=dragon(unit.id).name
 const timing=state.phase===1?'at '+threshold:state.remaining===1?'NOW':'in '+state.remaining
 const move=state.name+' '+timing
 const label=state.charging?(state.hint==='Guard'?'Guard to break':state.hint):name
 const title=state.phase===1?'Phase I':'Phase II'
 const text=title+' · '+name+' · '+unit.hp+' HP · '+move+' · '+state.hint
 return '<div class="guardianStrip '+state.trait+(state.charging?' charging':'')+'" role="status" aria-label="'+text+
  '" data-phase="'+state.phase+'" data-remaining="'+state.remaining+'" data-breaks="'+(b.guardianBreaks||0)+'">'+
  '<b class="phase"><i class="sigil '+state.element+'" aria-hidden="true"></i><span>Phase </span>'+(state.phase===1?'I':'II')+'</b>'+
  '<strong>'+move+'</strong><span class="answer">'+label+'</span>'+
  '<span class="bossMeter" style="--hp:'+100*unit.hp/unit.max+'%;--threshold:'+threshold+'"></span></div>'
}
export function guardianGuide(state){
 if(!state)return ''
 const cycle=state.window===1?'on your next move':'after two moves'
 const extra=state.trait==='fury'?' Guard instead if you have only one dragon left.':state.trait==='root'?' An ultimate on Starflare also works. A technique does not interrupt Briar Cage.':''
 return '<section class="abilityNote"><b>'+state.name+' · '+penalty(state)+'</b><br>At '+threshold+' HP the guardian enters phase II and strikes '+cycle+
 '. The special replaces the usual counter, even if you attack another foe. It returns every '+cfg.repeat+' turns.<br><b>'+state.hint+
 '</b> during the warning to interrupt.'+extra+' Freezing the guardian also works. A break adds at least '+Math.round(cfg.expose*100)+'% to the next hit on the guardian.</section>'
}
export function guardianHint(state,forecast){
 if(!state?.charging)return ''
 if(state.remaining>1)return 'Break early or build focus'
 if(forecast.rescue)return forecast.rescue+' · Survive at 1 HP · '+penalty(state)
 if(forecast.ko&&!forecast.counter)return 'A knockout stops the cast'
 return 'Basic hit · Take '+forecast.counter+' · '+penalty(state)
}

// Trace a spell from the actual guardian, even when it is on the back row.
export async function guardianCast(a,b,trait,name){
 const field=a.closest('.formation'),rect=field.getBoundingClientRect()
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d'),scale=Math.min(devicePixelRatio,2)
 const w=rect.width,h=rect.height,ms=cfg.surgeMs
 canvas.className='spell guardianCast'
 canvas.width=w*scale;canvas.height=h*scale;ctx.scale(scale,scale)
 const point=(el,offset)=>{
   const r=el.getBoundingClientRect()
   return [r.left-rect.left+r.width*offset,r.top-rect.top+r.height*.5]
 }
 const [x,y]=point(a,.4),[tx,ty]=point(b,.55)
 const size=Math.min(57,h*.22,w*.12)
 const banner=document.createElement('b')
 banner.className='comboBanner surgeTitle '+trait
 banner.textContent=name
 field.append(canvas,banner)
 a.animate([{translate:'0'},{translate:'-12px -6px',offset:.35},{translate:'0'}],{duration:ms})
 const tau=2*Math.PI
 const ink={ward:'#61efff',root:'#c5ff7a',fury:'#e3afff'}[trait]
 function stroke(color,width){
   ctx.lineWidth=width;ctx.strokeStyle=color;ctx.stroke()
 }
 function arc(cx,cy,r,from=0,to=tau){
   ctx.beginPath();ctx.arc(cx,cy,r,from,to)
 }
 function paint(t){
   ctx.clearRect(0,0,w,h)
   const progress=Math.min(1,t*1.42)
   const cx=x+(tx-x)*progress,cy=y+(ty-y)*progress
   ctx.fillStyle='rgba(9,14,43,'+Math.sin(Math.PI*t)*.36+')'
   ctx.fillRect(0,0,w,h)
   ctx.save()
   ctx.globalAlpha=Math.min(1,(1-t)*4,t*10)
   ctx.lineCap='round';ctx.lineJoin='round'
   ctx.shadowColor=ink;ctx.shadowBlur=8
   if(trait==='ward'){
     // A rolling crest, shaded below the lip, with a separate arc of foam.
     ctx.translate(cx,cy)
     ctx.scale(size,size)
     const water=ctx.createLinearGradient(0,-1,0,.94)
     water.addColorStop(0,'#baffff')
     water.addColorStop(.3,'#44e9fa')
     water.addColorStop(.68,'#0784d1')
     water.addColorStop(1,'#153b97')
     ctx.beginPath()
     ctx.moveTo(1.85,.46)
     ctx.bezierCurveTo(.75,.5,.9,-1.14,-.24,-1)
     ctx.bezierCurveTo(-.76,-.96,-1.09,-.36,-.64,.04)
     ctx.bezierCurveTo(-.7,-.31,-.24,-.42,-.17,-.1)
     ctx.bezierCurveTo(-.08,.31,-.75,.68,-1.42,.56)
     ctx.bezierCurveTo(-.23,1.19,1.17,.68,1.85,.46)
     ctx.fillStyle=water;ctx.fill();stroke('#b3ffff',.055)
     ctx.shadowBlur=0
     for(let j=0;j<3;j++){
       const r=.1*j
       ctx.beginPath();ctx.moveTo(1.32+r,.44+r)
       ctx.bezierCurveTo(.47,.35+r,.55,-.87+r,-.26,-.84+r)
       stroke('#ffffffaa',.04)
     }
     for(let i=0;i<19;i++){
       const a=i*2.39+t*3,r=.59+.37*(.5+.5*Math.sin(13*t+i))
       arc(-.21+Math.cos(a)*r,-.36+Math.sin(a)*r,.026+.05*(i%4)/3)
       ctx.fillStyle=i%2?'#c8feff':'#fff';ctx.fill()
     }
   }else if(trait==='root'){
     // Vines twist together in flight, then curl around the target.
     for(const dir of [-1,1]){
       ctx.beginPath()
       for(let i=0;i<=36;i++){
         const u=progress*i/36
         ctx.lineTo(x+(tx-x)*u,y+(ty-y)*u+dir*size*.24*Math.sin(16*u-t*7))
       }
       stroke('#195c43',size*.16);stroke(ink,size*.05)
       arc(cx,cy,size*.85*progress,dir*Math.PI/2+t,dir*Math.PI/2+t+2.94)
       stroke('#42763a',size*.14);stroke(ink,size*.045)
     }
     for(let i=0;i<9;i++){
       ctx.save();ctx.translate(cx,cy);ctx.rotate(i*tau/9+t)
       ctx.beginPath();ctx.moveTo(-4,-size*.85);ctx.lineTo(4,-size*.85);ctx.lineTo(0,-size*.39)
       ctx.fillStyle='#ffe184';ctx.fill();ctx.restore()
     }
   }else{
     // An eclipse blooms at the impact point as forked lightning closes in.
     for(const dir of [-1,1]){
       ctx.beginPath();ctx.moveTo(x,y)
       for(let j=1;j<=12;j++){
         const u=j/12,offset=dir*size*.26*Math.sin(j*5+16*t)*Math.sin(Math.PI*u)
         ctx.lineTo(x+(cx-x)*u+offset,y+(cy-y)*u-offset)
       }
       stroke('#854cdd',6);stroke('#fbdeff',2)
     }
     arc(cx,cy,size*.68*progress);ctx.fillStyle='#211449';ctx.fill();stroke(ink,4)
     arc(cx,cy,size*.79*progress,-2+t,1+t);stroke('#fff7c5',3)
   }
   ctx.restore()
 }
 try{
   await new Promise(resolve=>{
     const start=performance.now()
     function frame(now){
       if(!field.isConnected||now-start>=ms)return resolve()
       paint(Math.max(0,(now-start)/ms))
       requestAnimationFrame(frame)
     }
     requestAnimationFrame(frame)
   })
 }finally{canvas.remove();banner.remove()}
}
