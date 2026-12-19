// Elemental casts use a local frame from the attacker's muzzle to the rival's
// chest. Distances are in projectile radii, independent of device pixel ratio.
const TAU=2*Math.PI
const clamp=n=>Math.min(1,Math.max(0,n))
const ink={
  Fire:  ['#a3261c','#ff5521','#ffcc35','#ffffce'],
  Water: ['#15489e','#139ded','#53eeff','#efffff'],
  Nature:['#104e46','#15996a','#acfa44','#fff7be'],
  Storm: ['#402277','#8b4fff','#ed9dff','#fff4ff']
}

function painter(c,element,ultimate,mark,length){
  const palette=ink[element],secondary=ink[mark]
  const [deep,mid,light,white]=palette
  const sparkle=new Path2D('M0 -1 Q.07 -.1 .74 0 Q.07 .1 0 1 Q-.07 .1 -.74 0 Q-.07 -.1 0 -1Z')
  const leaf=new Path2D('M-.8 0 Q-.36 -.68 .89 0 Q-.1 .74 -.8 0Z')
  const flame=new Path2D('M-2 -.24 Q-1.2 -.16 -1.62 -.86 Q-.78 -.37 -.86 -1.17 Q-.59 -.74 .17 -.71 C1.3 -.62 1.2 .84 .04 .84 Q-.97 .84 -1.39 .56 Q-.99 .61 -1.05 .26 Q-1.6 .36 -2 -.24Z')
  const drop=new Path2D('M-1.36 0 Q0 -1.14 .53 -.54 C1.2 .08 .64 .94 -.2 .62 Q-.85 .44 -1.36 0Z')
  const bolt=new Path2D('M-1.27 .57 L-.05 -.43 L-.12 -.07 L1.22 -.63 L-.21 .56 L-.14 .1Z')
  const shape={Fire:flame,Water:drop,Nature:leaf,Storm:bolt}
  const lift={Fire:.64,Water:.28,Nature:.96,Storm:.08}[element]
  const count=ultimate?18:10
  const point=u=>[length*u,-lift*Math.sin(u*Math.PI)]
  const place=(x,y,r,a)=>{
    c.save()
    c.translate(x,y)
    c.rotate(a)
    c.scale(r,r)
  }
  function stroke(color,width,path){
    c.strokeStyle=color;c.lineWidth=width
    if(path)c.stroke(path)
    else c.stroke()
  }
  function fill(path,color){
    c.fillStyle=color
    c.fill(path)
  }
  function halo(x,y,r,color){
    const glow=c.createRadialGradient(x,y,0,x,y,r)
    glow.addColorStop(0,white)
    glow.addColorStop(.21,color+'dc')
    glow.addColorStop(1,color+'00')
    c.fillStyle=glow
    c.fillRect(x-r,y-r,r*2,r*2)
  }
  function ring(radius,width,color,arc=TAU,start=0){
    c.beginPath();c.arc(0,0,radius,start,start+arc)
    stroke(color,width)
  }
  // Distinct silhouettes also identify the infusing element at impact.
  function glyph(kind,x,y,size,angle){
    const path=shape[kind],colors=ink[kind]
    place(x,y,size,angle)
    const ramp=c.createLinearGradient(-.5,-.72,.15,.7)
    ramp.addColorStop(0,colors[3]);ramp.addColorStop(.27,colors[2])
    ramp.addColorStop(.8,colors[1]);ramp.addColorStop(1,colors[0])
    stroke(colors[0],.16,path)
    fill(path,ramp)
    stroke(colors[3],.054,path)
    if(kind==='Fire'){
      c.scale(.62,.5);fill(path,colors[2]);c.scale(.72,.64);fill(path,colors[3])
    }else if(kind==='Water'){
      c.beginPath();c.arc(.06,.02,.48,-1.8,-.37);stroke(white,.12)
    }else if(kind==='Nature'){
      c.beginPath();c.moveTo(-.76,.01);c.quadraticCurveTo(-.04,-.08,.67,0);stroke(colors[3],.065)
    }else{
      c.scale(.84,.55);fill(path,white)
    }
    c.restore()
  }
  function ribbon(p,t,side,colors){
    const electric=colors===ink.Storm
    const start=Math.max(0,p-(electric||ultimate?1:.62))
    c.beginPath()
    for(let i=0;i<=18;i++){
      const u=start+(p-start)*i/18
      const [x,y]=point(u)
      const wave=electric?Math.sin(i*i*71+Math.floor(t*10)+side*2)*.59:
        Math.sin(u*12-t*8+side)*.17
      c.lineTo(x,y+(wave+side*.56)*Math.sin(Math.PI*i/18))
    }
    const width=side===0 ? (electric ? .42 : .52) : .24
    stroke(colors[0]+'66',width*1.5)
    stroke(colors[1],width)
    stroke(colors[2],width*.63)
    stroke(colors[3],width*.27)
  }
  function flight(p,t){
    const [x,y]=point(p)
    const angle=Math.atan2(-lift*Math.PI*Math.cos(p*Math.PI),length)
    ribbon(p,t,0,palette)
    if(ultimate)ribbon(p,t,-1,palette)
    if(secondary||ultimate)ribbon(p,t,1,secondary||palette)
    for(let i=0;i<count;i++){
      const v=(i*.618+t*1.8)%1,u=p-v*.68
      if(u<0)continue
      const [sx,sy]=point(u)
      const offset=(i%2?-1:1)*(.3+v*.67)*(1+.2*Math.sin(i*5))
      place(sx,sy+offset,(1-v)*.28,t*4+i)
      if(element==='Water')ring(.68,.3,white)
      else fill(sparkle,i%2?light:white)
      c.restore()
    }
    halo(x,y,1.76,mid)
    if(element==='Nature'){
      for(let i=0;i<5;i++){
        const a=t*6+i*TAU/5
        glyph(element,x+.45*Math.cos(a),y+.45*Math.sin(a),.66,a+.62)
      }
      halo(x,y,.56,'#ffbb54')
    }else{
      glyph(element,x,y,element==='Storm' ? 1.14 : .95,angle)
      if(element==='Water'){
        place(x,y,1,t*9)
        for(let i=0;i<3;i++){
          ring(.94,.16,mid,1.52,i*TAU/3)
          ring(.99,.064,white,1.39,i*TAU/3)
        }
        c.restore()
      }
    }
  }
  function impact(q){
    const spread=1-(1-q)**3
    place(length,0,1,q*.28)
    halo(0,0,2.25-spread*.8,light)
    ring(.42+spread*1.61,.17*(1-q),mid)
    ring(.38+spread*1.57,.094*(1-q),white)
    if(ultimate||secondary){
      const accent=secondary||palette
      for(let j=0;j<4;j++){
        const a=j*TAU/4-q*1.6
        ring(.86+spread*1.6,.11,accent[1],1.18,a)
        ring(.83+spread*1.6,.046,accent[3],1.07,a)
      }
    }
    for(let i=0;i<count;i++){
      const a=i*TAU/count,d=.52+spread*(.98+1.24*Math.sin(i*13)**2)
      const x=Math.cos(a)*d,y=Math.sin(a)*d
      const kind=secondary&&i%4===0?mark:element
      if(i%2===0)glyph(kind,x,y,(1-q*.68)*.49,a+q)
      else{
        place(x,y,(1-q)*.57,a+Math.PI/2)
        fill(sparkle,white)
        c.restore()
      }
    }
    c.restore()
  }
  return t=>{
    const p=clamp((t-.16)/.51),q=clamp((t-.67)/.33)
    const rise=clamp(t/.16)
    c.save()
    c.globalAlpha=rise*clamp((.72-t)*2.5)
    if(ultimate){
      // Segmented casting seal and orbiting star points.
      place(0,0,.57+rise*.43,t*3)
      ring(1.12,.075,deep)
      ring(1.12,.036,'#ffea99')
      for(let j=0;j<6;j++){
        c.rotate(TAU/6)
        ring(.94,.085,light,.75,.15)
        place(1.13,0,.24,0);fill(sparkle,white);c.restore()
      }
      c.restore()
    }
    halo(0,0,1.54,mid)
    if(!p){
      place(0,0,rise,t*7);fill(sparkle,white);c.restore()
    }
    c.restore()
    if(p&&q<.44){
      c.save();c.globalAlpha=clamp(p*8)*clamp(1-q/.44)
      flight(p,t)
      c.restore()
    }
    if(q){
      c.save();c.globalAlpha=clamp((1-q)*1.8)
      impact(q)
      c.restore()
    }
  }
}

export async function abilityCast(from,to,element,ms,ultimate,combo){
  const field=from.closest('.arena')
  if(!field?.isConnected||!to.isConnected||!Number.isFinite(ms)||ms<=1||matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const r=field.getBoundingClientRect(),a=from.getBoundingClientRect(),b=to.getBoundingClientRect()
  if(!r.width||!r.height)return
  const fx=document.createElement('canvas'),c=fx.getContext('2d')
  if(!c)return
  const dpr=Math.min(devicePixelRatio,2,Math.sqrt(1200000/(r.width*r.height))),dir=from.closest('.enemy')?-1:1
  fx.width=Math.round(r.width*dpr);fx.height=Math.round(r.height*dpr)
  fx.className='spell';fx.setAttribute('aria-hidden','true')
  const caster=Math.min(a.width,a.height),rival=Math.min(b.width,b.height)
  const x=a.left+a.width*.5+dir*caster*.38,y=a.bottom-caster*.465
  const dx=b.left+b.width*.5-x,dy=b.bottom-rival*.51-y
  const size=Math.max(14,Math.min(27,r.width*.06,r.height*.11,Math.hypot(dx,dy)*.2))*(ultimate?1.2:.9)
  // Keep health, status and target labels visible even on diagonal shots.
  const labels=[...field.querySelectorAll('.unitTag,.ailment,.matchup')].map(el=>el.getBoundingClientRect())
  const paint=painter(c,element,ultimate,combo?.from,Math.hypot(dx,dy)/size)
  const start=performance.now(),stamp=String(start)
  c.lineJoin=c.lineCap='round'
  field.append(fx)
  from.dataset.hit=stamp;from.dataset.pose=ultimate?'skill':'strike'
  try{
    await new Promise(resolve=>{
      function draw(now){
        if(!fx.isConnected||!from.isConnected||!to.isConnected||now-start>=ms)return resolve()
        c.setTransform(dpr,0,0,dpr,0,0)
        c.clearRect(0,0,r.width,r.height)
        c.save()
        c.translate(x-r.left,y-r.top)
        c.rotate(Math.atan2(dy,dx))
        c.scale(size,size)
        paint(clamp((now-start)/ms))
        c.restore()
        for(const label of labels)c.clearRect(label.left-r.left,label.top-r.top,label.width,label.height)
        requestAnimationFrame(draw)
      }
      requestAnimationFrame(draw)
    })
  }finally{
    fx.remove()
    if(from.dataset.hit===stamp){delete from.dataset.hit;from.dataset.pose='idle'}
  }
}
