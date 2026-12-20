// Starfall's projected coordinates are shared with the island modeller.
// Animations are sampled from the island clock, including all particles.
// This lets a still scene continue to show every permanent restoration.
import {plots} from './sites.mjs'

type Canvas=CanvasRenderingContext2D
type InView=(x:number,y:number,rx:number,ry:number)=>boolean
type Weather={time:number,night:number,rain:number,dusk:number,low:boolean,restored:string[],scale:number}
const {sin,cos,PI,max,min}=Math,turn=2*PI
const frac=(n:number)=>n-Math.floor(n)
const cream='#fff9c2',gold='#ffbd31',pearl='#cdffff'
const palette={fire:'#ff8833',grove:'#ffc550',tide:'#49f2ff',star:'#ad80ff'}
function dot(c:Canvas,x:number,y:number,r:number,col:string,a=1,dy=r,angle=0){
  c.fillStyle=col;c.globalAlpha=a
  c.beginPath();c.ellipse(x,y,r,dy,angle,0,turn);c.fill()
}
function halo(c:Canvas,x:number,y:number,r:number,col:string,a:number){
  if(a<.01)return
  const g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,col);g.addColorStop(.32,col+'9b');g.addColorStop(1,col+'00')
  c.globalAlpha=a;c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)
}
function gleam(c:Canvas,x:number,y:number,r:number,a:number,col=cream){
  c.globalAlpha=a;c.fillStyle=col;c.beginPath()
  c.moveTo(x,y-r*1.3)
  c.quadraticCurveTo(x+r*.09,y-r*.1,x+r,y)
  c.quadraticCurveTo(x+r*.09,y+r*.1,x,y+r*1.3)
  c.quadraticCurveTo(x-r*.09,y+r*.1,x-r,y)
  c.quadraticCurveTo(x-r*.09,y-r*.1,x,y-r*1.3)
  c.fill()
}
function arc(c:Canvas,x:number,y:number,r:number,h:number,a:number,start:number,end:number,width:number){
  c.beginPath();c.ellipse(x,y,r,h,0,start,end)
  c.globalAlpha=a;c.strokeStyle=pearl;c.lineWidth=width;c.stroke()
}

function falls(c:Canvas,t:number,weather:Weather){
  const {rain,night,dusk}=weather
  // Flow accelerates on both drops. Keep the edges aligned to the
  // widening 3D mesh and leave the deep blue channels visible.
  for(let step=0;step<2;step++){
    const top=step?-332:-432,end=step?-246:-350,w=step?53:38,reach=step?68:47
    const light=.55*night+.24*dusk
    halo(c,0,end,reach*1.23,'#46ffff',light*.66)
    for(let i=0;i<15;i++){
      const p=frac(t*(.94+(i%6)*.095)+i*.418+step*.2)
      const q=.6*p+.4*p*p
      const u=(i-7)/7.35
      const x=(w+(reach-w)*q*q*(3-2*q))*u+1.7*sin(p*4+i*.8)
      const y=top+(end-top)*q
      const thickness=i%3===0?3.1:1.3
      const l=min(y-top,(18+8*cos(i))*p+9)
      c.fillStyle=i%4===0?'#22fcd7':'#edffff'
      c.globalAlpha=sin(p*PI)*(.38+light*.46+rain*.18)
      c.beginPath();c.moveTo(x-u*3,y-l);c.lineTo(x+thickness,y-2)
      c.lineTo(x,y+2);c.lineTo(x-thickness,y-6);c.fill()
    }
    for(let i=0;i<12;i++){
      const u=(i-5.5)/5.7,p=frac(t*.92+i*.737)
      const r=(8+5*sin(i*4.9))*(1+p)
      dot(c,u*(reach-6+p*8),end+2+sin(i*1.8)*5-p*6,r,pearl,.56*sin(PI*p),r*.76)
    }
    for(let i=0;i<(rain>.4?24:17);i++){
      const p=frac(t*(.95+.6*frac(i*.832))+i*.607)
      const x=(frac(i*.38)-.5)*1.76*(reach+30*p)
      const y=end+6-4*p*(1-p)*(13+16*frac(i*.433))
      dot(c,x,y,1.3+1.42*frac(i*.47),'#f8ffff',.88*sin(PI*p))
    }
  }
  for(let i=0;i<4;i++){
    const p=frac(t*.42+i*.25)
    arc(c,0,-228,28+82*p,7+29*p,(1-p)*.76,.38+p,.8*PI+p*.2,1.6)
  }
  for(let i=0;i<(rain>.08?20:5);i++){
    const p=frac(i*.712+t*(i<5?.5:1.5))
    const x=87*sin(i*12.27),y=-204+27*cos(i*2.063)
    if(i<5)gleam(c,x,y,5*sin(PI*p),.86*sin(PI*p),pearl)
    else arc(c,x,y,14*p,5*p,rain*(1-p),0,turn,1.5)
  }
}

function lamps(c:Canvas,x:number,y:number,col:string,n:number){
  halo(c,x,y,29,col,.18+n*.5)
  dot(c,x,y,5.5,col,n*.92,5.8)
  dot(c,x-1,y-1,3,cream,n*.93,4.2)
}
function warmHouses(c:Canvas,t:number,n:number,visible:InView){
  for(const [id,[x,y]] of Object.entries(plots)){
    if(!visible(x,y,110,56))continue
    const dir=x>0?-1:1, col=palette[id as keyof typeof palette]
    const k=id==='fire'||id==='star'?48:id==='grove'?41:43
    for(const side of [-1,1])lamps(c,x+dir*10+side*k,y+12-side*dir*4,col,n)
    const flick=.94+.05*sin(t*4+x)
    halo(c,x+dir*11,y+13,41,col,(.23+n*.6)*flick)
    if(n>.02){
      halo(c,x+dir*11,y+14,19,cream,n*.42)
      dot(c,x+dir*11,y+20,17,col,n*.38,4.1)
    }
  }
  if(n>.01){
    for(const side of [-1,1]){
      if(visible(-468,52,115,60)){
        lamps(c,-468+side*58+7,61-side*6,gold,n)
        lamps(c,-468+side*79+2,30-side*8,'#ff9840',n)
      }
      if(visible(0,380,82,95))for(const y of [330,441])lamps(c,side*39,y,'#ffad3d',n)
    }
  }
  if(visible(344,-329,30,30)){
    halo(c,344,-329,27,'#acffff',.24+n*.55)
    gleam(c,344,-332,11,.55+.44*sin(t*2),pearl)
  }
  if(visible(468,-89,46,46)){
    halo(c,468,-89,42,'#ffbb32',.18+n*.38)
    gleam(c,482,-99,9,.59+.4*sin(t*2+2))
  }
  const [x,y]=plots.fire
  if(!visible(x,-310,92,140))return
  halo(c,x+2,y-145,66,'#ffb11b',.22+.12*sin(t*5)+.39*n)
  halo(c,x+3,y-156,45,'#ff6620',.63*n)
  c.fillStyle='#fffab1';c.globalAlpha=.9;c.beginPath()
  c.moveTo(x-5,y-123)
  c.bezierCurveTo(x-15,y-130,x+4,y-138,x+6*sin(t*4.7),y-150-4*sin(t*6))
  c.quadraticCurveTo(x+22,y-119,x-5,y-123);c.fill()
  for(let i=0;i<9;i++){
    const p=frac(i*.62+t*(.45+.14*sin(i)))
    const x1=x+sin(i*4)*32+p*18+7*cos(t*3+i),y1=y-155-p*87
    dot(c,x1,y1,1.8+sin(i),'#ffdf42',sin(PI*p),4,-.4)
  }
  for(const dx of [-53,53])halo(c,-342+dx,-226,14,'#ffd255',n*.72)
}

// Restoring a district permanently adds a small piece of its own scenery.
function lanterns(c:Canvas,t:number,n:number){
  for(const side of [-1,1]){
    // Pair of tethered, ribbed silk lanterns by the basalt pillars.
    const top=-308+6*sin(t*1.5+side),x=-350+side*118+5*cos(t*.69+side)
    const anchor=-350+side*96
    c.globalAlpha=1;c.strokeStyle='#834539';c.lineWidth=2
    c.beginPath();c.moveTo(anchor,-192);c.quadraticCurveTo(x,-215,x,top);c.stroke()
    dot(c,anchor,-191,10,'#633849',.62,4)
    dot(c,anchor,-193,8,'#502c33',1,4)
    dot(c,anchor,-195,7,gold,1,4)
    dot(c,anchor,-198,5,'#9e3b20',1,5)
    dot(c,anchor-1,-201,3,cream,.86,2)
    halo(c,x,top,48,'#ff7a25',.4+.36*n)
    dot(c,x,top,18,'#9d2626',1,21)
    dot(c,x,top-1,16,'#fb5223',1,19)
    dot(c,x,top-1,11,'#ffac23',1,19)
    dot(c,x,top-1,6,'#ffde55',1,18)
    for(const p of [-1,1]){
      dot(c,x,top+p*19,11,'#812f27',1,4)
      dot(c,x,top+p*19-2,10,gold,1,3)
      dot(c,x-2,top+p*19-3,5,cream,.84,1.5)
    }
    gleam(c,x,top,8,1)
    const sway=x+3*sin(t*2.4)
    dot(c,sway,top+29,3,'#d03826',1,7)
    dot(c,sway,top+34,2.8,gold)
  }
}
function fountain(c:Canvas,t:number){
  for(const side of [-1,1]){
    const x=344+side*119
    c.beginPath();c.moveTo(344+side*8,-332)
    c.bezierCurveTo(344+side*83,-432,x+side*16,-294,x,-205)
    c.lineWidth=7;c.globalAlpha=.72;c.strokeStyle='#00b9ea';c.stroke()
    c.lineWidth=3;c.strokeStyle=pearl;c.stroke()
    // Small gold-trimmed copper basins beside the clamshell spire.
    dot(c,x+5,-187,29,'#0a3458',.39,8)
    dot(c,x,-194,20,'#164e67',1,11)
    dot(c,x,-192,18,gold,1,7)
    dot(c,x,-197,20,'#087c8b',1,8)
    dot(c,x,-201,26,'#13415f',1,10)
    dot(c,x,-204,26,gold,1,10)
    dot(c,x,-205,24,'#0f999f',1,8)
    dot(c,x,-206,23,'#59fff5',.84,6)
    arc(c,x,-206,18+3*sin(t*4),5,.85,.1,PI,2)
    for(let i=0;i<10;i++){
      const p=frac(i*.1+t*.49),q=1-p
      const dx=8*q**3+3*83*q*q*p+3*135*q*p*p+119*p**3
      const dy=-332*q**3-3*432*q*q*p-3*294*q*p*p-205*p**3
      const r=3+2*sin(i*1.78)
      dot(c,344+side*dx,dy,r,'#fffef9',.9)
      const u=frac(i*.731+t*1.64)
      dot(c,x+22*sin(i*2.42)*u,-207-61*u*(1-u),2.6,pearl,sin(u*PI))
    }
  }
}
// Cache the leaves and flower heads as paths grouped by paint. They remain
// sharp at full zoom, and only the petals overhead need new positions.
function flowerTrail(){
  const parts=Array.from({length:9},()=>new Path2D())
  function ellipse(layer:number,x:number,y:number,w:number,h:number,a=0){
    const p=parts[layer]
    p.moveTo(x+w*cos(a),y+w*sin(a))
    p.ellipse(x,y,w,h,a,0,turn)
  }
  for(let i=0;i<19;i++){
    const p=i/18,x=-487+206*p,y=139+35*sin(PI*.91*p)+10*cos(i*2.6)
    const r=6+5*frac(i*.583)
    ellipse(0,x+4,y+5,r*1.3,r*.83)
    ellipse(1,x+8*cos(i),y+3,r*.92,r*.54,i)
    ellipse(2,x-7*cos(i),y,r,r*.4,-i)
    ellipse(3,x+1,y+1,r,r*.89)
    for(let j=0;j<5;j++){
      const a=turn*j/5+i
      ellipse(i%4===0?4:i%3===1?5:6,x+cos(a)*r*.59,y+sin(a)*r*.57,r*.45,r*.56,a-1.57)
    }
    ellipse(7,x,y,r*.38,r*.38)
    ellipse(8,x-1,y-1,r*.3,r*.3)
  }
  return parts
}
let trail:Path2D[]|undefined
function blossoms(c:Canvas,t:number,n:number){
  trail??=flowerTrail()
  const colours=['#553e56','#197339','#73af2b','#a53369','#fff7e6','#ffacc3','#ff6b9d','#ef7a1e','#ffec6b']
  for(let i=0;i<colours.length;i++){
    c.globalAlpha=i===0?.37:i<4?.88-n*.48:1-n*.31
    c.fillStyle=colours[i];c.fill(trail[i])
  }
  for(let i=0;i<17;i++){
    const p=frac(.18*t+i*.467)
    const x=-510+149*p+26*cos(i*.79+p*6),y=-57+213*p+32*sin(i*2.3)
    const a=sin(p*PI)
    dot(c,x,y,6,i%3?'#ffb8ce':'#fff4ec',a,2.9,turn*p+i)
  }
}
function crystals(c:Canvas,t:number,n:number){
  for(const d of [-1,1]){
    const xx=d<0?356:525,yy=d<0?109:136
    dot(c,xx,yy+1,30,'#3f307d',.57,8)
    halo(c,xx,yy-25,51,'#ae74ff',.4+n*.41)
    for(const j of [0,-1,1]){
      const x=xx+j*15,y=yy+(j?3:0),r=j?9:14,h=(j?38:60)*(d<0?1:.81),dx=j*8
      const top=x+dx
      c.globalAlpha=1;c.fillStyle='#6332aa';c.beginPath()
      c.moveTo(top,y-h);c.lineTo(top+r,y-h*.69);c.lineTo(x+r*.6,y);c.lineTo(x-r*.6,y);c.lineTo(top-r,y-h*.69);c.fill()
      c.fillStyle=j===1?'#6676ff':'#e076fa';c.beginPath()
      c.moveTo(top,y-h);c.lineTo(top-r,y-h*.69);c.lineTo(x-r*.6,y-1);c.lineTo(x,y);c.fill()
      c.fillStyle='#96faff';c.beginPath()
      c.moveTo(top,y-h);c.lineTo(top+r,y-h*.69);c.lineTo(top,y-h*.58);c.lineTo(top-r,y-h*.69);c.fill()
      c.fillStyle='#f1faff';c.beginPath()
      c.moveTo(top,y-h);c.lineTo(top,y-h*.58);c.lineTo(top-r,y-h*.69);c.fill()
      c.fillStyle='#9a5ae4';c.beginPath()
      c.moveTo(x-r*.6,y);c.lineTo(x,y-h*.22);c.lineTo(x+r*.6,y);c.fill()
      const f=.5+.5*sin(3*t+1.7*j+d)
      gleam(c,top,y-h,4+5*f,f,pearl)
    }
  }
}
function beacon(c:Canvas,t:number){
  const pulse=.5+.5*sin(t*1.8)
  c.save();c.translate(0,-524)
  c.rotate(t*.13)
  const g=c.createRadialGradient(0,0,0,0,0,115)
  g.addColorStop(0,'#fff7ac');g.addColorStop(1,'#ffda7300')
  c.globalAlpha=.61;c.fillStyle=g;c.beginPath()
  for(let i=0;i<12;i++){
    const h=106+10*cos(2*i+t*.8),a=turn*i/12
    c.moveTo(0,0);c.lineTo(h*cos(a-.10),h*sin(a-.10));c.lineTo(h*cos(a+.10),h*sin(a+.10))
  }
  c.fill()
  c.restore()
  halo(c,0,-524,105,gold,.62+.17*pulse)
  halo(c,0,-524,43,cream,.94)
  gleam(c,0,-524,28+9*pulse,1,'#ffffff')
  gleam(c,0,-478,16,.52+.38*pulse,pearl)
  for(let i=0;i<9;i++){
    const p=frac(i/9+t*.3)
    gleam(c,cos(i*6.98+2*p)*(18+p*94),-497-p*96,5*sin(PI*p),sin(PI*p))
  }
}

const flightPaths=[
  [-254,-150,76,55],[-552,136,58,44],[308,197,85,41],
  [128,47,66,51],[-124,246,67,31],[497,-133,79,50],[-290,36,80,32]
]
function wildlife(c:Canvas,t:number,n:number,rain:number,k:number,visible:InView){
  const daylight=(1-n)*(1-rain)
  if(daylight>.05)for(let i=0;i<flightPaths.length;i++){
    const [x,y,w,h]=flightPaths[i]
    const p=t*(.57+.07*(i%4))+i*2.31
    const a=x+w*sin(p),b=y+h*.66*sin(p*2)+6*cos(p*5)
    if(!visible(a,b,22,22))continue
    c.save();c.translate(a,b);c.rotate(.78*cos(p));c.scale(k,k)
    const wing=.18+.82*Math.abs(sin(i+8.3*t))
    const col=i%3===1?'#ff4e93':i%3===2?'#ffc523':'#36ecff'
    for(const side of [-1,1]){
      dot(c,side*wing*3.5,-2,4.5*wing,'#593c46',daylight,6.8,side*wing*.59)
      dot(c,side*wing*3.5,-2,3.5*wing,col,daylight,5.3,side*wing*.59)
      dot(c,side*wing*3,3.7,3.4*wing,col,daylight,3.7,-side*.46)
      dot(c,side*wing*5,-4,1,cream,daylight,1.3)
    }
    dot(c,0,0,1.3,'#42344f',daylight,4.2)
    c.restore()
  }
  if(n>.05)for(let i=0;i<30;i++){
    const [x,y]=flightPaths[i%flightPaths.length]
    const a=x+107*sin(i*.83+t*.42)+14*cos(t*1.38+i)
    const b=y+64*cos(.53*t+i*4.28)+9*sin(t*2.2+i)
    if(!visible(a,b,22,22))continue
    const lum=n*(.54+.46*sin(i+t*2.2))
    halo(c,a,b,14*k,'#caff50',lum*.76)
    dot(c,a,b,2.7*k,'#fffbbb',lum)
  }
}

export function nature(ctx:CanvasRenderingContext2D,s:Weather){
  const {restored,scale,low,night,dusk,rain}=s
  const t=low?1.7:s.time
  const n=min(1,night+dusk*.54+rain*.37)
  const k=min(1.48,max(1,.54/scale))
  const m=ctx.getTransform()
  const l=-m.e/m.a,r=(ctx.canvas.width-m.e)/m.a
  const top=-m.f/m.d,bottom=(ctx.canvas.height-m.f)/m.d
  const visible:InView=(x,y,w,h)=>x+w>l&&x-w<r&&y+h>top&&y-h<bottom
  ctx.save()
  ctx.lineCap='round'
  if(visible(0,-300,133,152))falls(ctx,t,s)
  warmHouses(ctx,t,n,visible)
  if(restored.includes('fire')&&visible(-350,-264,180,110))lanterns(ctx,t,n)
  if(restored.includes('tide')&&visible(344,-270,154,110))fountain(ctx,t)
  if(restored.includes('grove')&&visible(-387,53,173,164))blossoms(ctx,t,n)
  if(restored.includes('star')&&visible(440,99,146,86))crystals(ctx,t,n)
  if(restored.length===4&&visible(0,-524,127,127))beacon(ctx,t)
  wildlife(ctx,t,n,rain,k,visible)
  ctx.restore()
}
