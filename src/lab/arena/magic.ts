// Combat 7.0. A cast is a function of the battle clock and the current jaw
// projection. Pausing, changing speed or scrubbing leaves the particles in place.
import {ultimates} from './ultimate'
export type Pen=CanvasRenderingContext2D
type Pt={x:number,y:number}
type Cast={
  id:string,move:'attack'|'mark'|'skill'|'signature'|'ultimate',p:number,
  source:Pt,target:Pt,others:Pt[],size:number,reduced:boolean,dodged?:boolean,
  critical?:boolean,element?:string,
  caster?:Pt,home?:Pt,kindled?:boolean,self?:boolean,reflections?:Pt[],shattered?:Pt[]
}
type Paint=string|CanvasGradient
export type Tones=[string,string,string,string,string]
const {PI,sin,cos,min,max,hypot,atan2}=Math, tau=PI*2
const hit=.57
const limit=(x:number)=>min(1,max(0,x))
const ease=(x:number)=>(x=limit(x),x*x*(3-2*x))
const seed=(i:number)=>((i+1)*.61803399)%1
// Ink, shaded edge, broad color, highlight, hot spot.
const tones:Record<string,Tones>={
  ember:      ['#922340','#eb3419','#ff8c11','#ffe052','#fffbe1'],
  brook:      ['#153d9b','#067be3','#06d2f5','#83fff5','#f5fffe'],
  fern:       ['#114b45','#008143','#6dcd18','#cfff52','#ffffc8'],
  voltclaw:   ['#4c2868','#ce640f','#ffbc08','#ffef51','#fffdea'],
  ashdrift:   ['#463a60','#7a7092','#bbb0ce','#ffdac3','#fff4e7'],
  cinderwing: ['#432546','#9b2536','#ff551f','#ffac3f','#ffefab'],
  duskfire:   ['#391433','#670849','#f42341','#ff773a','#ffdb89'],
  nightveil:  ['#162450','#2858aa','#2dcafa','#8fffff','#efffff'],
  wraith:     ['#221746','#6535b6','#bb92fa','#71fff0','#ebffff'],
  nightbolt:  ['#1e163e','#5330b1','#b559fc','#ffe353','#ffffca'],
  umbra:      ['#170b37','#571370','#c933a9','#ffd366','#fff7bf']
}
function halo(c:Pen,x:number,y:number,r:number,hue:string){
  const g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,hue+'dc');g.addColorStop(.44,hue+'78');g.addColorStop(1,hue+'00')
  c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)
}
function circle(c:Pen,x:number,y:number,r:number,color:Paint,w=0,a=0,b=tau){
  c.beginPath();c.arc(x,y,r,a,b)
  if(w){c.strokeStyle=color;c.lineWidth=w;c.stroke()}
  else{c.fillStyle=color;c.fill()}
}
function stroke(c:Pen,path:Path2D,paint:Paint,w:number){
  c.lineWidth=w;c.strokeStyle=paint;c.stroke(path)
}
// Reuse the small, repeated silhouettes rather than redrawing curves per mote.
const shapes={
  star:'M-1 0Q-.12 -.07 0 -1.45Q.11 -.12 1 0Q.12 .07 0 1.45Q-.11 .12 -1 0',
  drop:'M-1 0Q.7 -1.05 .95 0Q.69 1.05 -1 0',
  leaf:'M-1 0Q-.38 -1.1 1 0Q-.35 1.1 -1 0',
  vein:'M-1 0Q-.39 -.92 1 0Q.03 -.18 -1 0',
  slash:'M-1 -.85Q.32 -.15 .83 1Q.16 .21 -1 -.85',
  shield:'M0 -1.1 Q.45 -.75 .91 -.78 Q.98 .51 0 1.12 Q-.98 .51 -.91 -.78 Q-.45 -.75 0 -1.1',
  cross:'M-.32 -.89H.32V-.32H.89V.32H.32V.89H-.32V.32H-.89V-.32H-.32Z',
  spark:'M.46 -1.19L-.88 .24H-.21L-.48 1.14L.83 -.32H.17Z',
  crystal:'M0 -1.27L.51 -.39L.36 .54L0 .92L-.36 .54L-.51 -.39Z',
  facet:'M0 -1.27L.51 -.39L0 -.18L-.51 -.39Z',
  shard:'M-1 0L.28 -.34 1 0 .25 .32Z',
  blaze:'M.5 -.7Q-.32 -.94 -1 -.12Q-.75 -.22 -.52 -.14Q-.85 0 -.93 .36Q-.38 .12 0 .37Q.4 .62 1 .25Q.54 .35 .39 -.01Q.62 -.03 .82 -.32Q.56 -.18 .22 -.38Q.16 -.51 .5 -.7',
  crescent:'M-.18 -1C.92 -.72 .92 .72 -.18 1C.23 .68 .23 -.68 -.18 -1',
  // The three tines echo Umbracrown's sculpt.
  crown:'M-.55 -.76L-.75 -1.38L-.27 -1.1L0 -1.73L.27 -1.1L.75 -1.38L.55 -.76Q0 -.97 -.55 -.76Z',
  feather:'M0 0C.44 -.22 .80 -.8 1 -.99Q.95 -.41 .60 -.19Q.75 -.24 .82 -.24Q.54 .18 0 0Z',
  thorn:'M0 0Q.8 -.26 .98 -.84Q.91 .28 0 0'
}
type Shape=keyof typeof shapes
const paths:Partial<Record<Shape,Path2D>>={}
function stamp(c:Pen,name:Shape,x:number,y:number,r:number,a:number,fill:Paint,line?:string,w=.12){
  if(r<.2)return
  const path=paths[name]??=new Path2D(shapes[name])
  c.save();c.translate(x,y);c.rotate(a);c.scale(r,r)
  if(line)stroke(c,path,line,w)
  c.fillStyle=fill;c.fill(path);c.restore()
}
function leaf(c:Pen,t:Tones,x:number,y:number,r:number,a:number){
  if(r<.2)return
  c.save();c.translate(x,y);c.rotate(a)
  const g=c.createLinearGradient(-r,-r*.24,r,r*.32)
  g.addColorStop(0,t[1]);g.addColorStop(.52,t[2]);g.addColorStop(1,t[3])
  stamp(c,'leaf',0,0,r,0,g,t[0],.19);stamp(c,'vein',0,0,r,0,t[3])
  c.restore()
}
function bubble(c:Pen,t:Tones,x:number,y:number,r:number){
  circle(c,x,y,r,t[1]+'cf');circle(c,x,y,r*.82,t[2])
  circle(c,x-r*.23,y-r*.31,r*.34,t[4])
  circle(c,x,y,r*.78,t[3],r*.18,.24,1.4)
}
function starburst(c:Pen,t:Tones,r:number,a:number){
  halo(c,0,0,r*1.9,t[2])
  stamp(c,'star',0,0,r*.88,a,t[2],t[0],.06)
  stamp(c,'star',0,0,r*.56,a+.78,t[3])
  stamp(c,'star',0,0,r*.67,a,t[4])
  halo(c,0,0,r*.81,t[4])
}
// The path is parameterised from the jaw to the head of the projectile.
// Only use local coordinates here so the same profile works for both teams.
function plume(c:Pen,t:Tones,l:number,r:number,p:number,dark:boolean){
  for(let i=0;i<3;i++){
    const w=r*(1.05-.34*i),k=l*(1-.12*i),v=sin(17*p+i*.6)*w*.38
    const g=c.createLinearGradient(-k,-w,0,w*.7)
    g.addColorStop(0,t[i+1]+'00')
    g.addColorStop(.26,t[i+1]+'b8')
    g.addColorStop(.71,t[i+2])
    g.addColorStop(1,dark?[t[2],t[1],t[0]][i]:t[i+1])
    c.beginPath();c.moveTo(-k,0)
    c.bezierCurveTo(-.81*k,-w-v,-.67*k,.12*w,-.52*k,-w*.43)
    c.quadraticCurveTo(-.49*k,-.83*w,-.58*k,-1.32*w)
    c.bezierCurveTo(-.39*k,-1.13*w,-.41*k,-.52*w,-.29*k,-.89*w)
    c.quadraticCurveTo(-.24*k,-1.12*w,-.33*k,-1.37*w)
    c.bezierCurveTo(-.09*k,-1.20*w,-.025*k,-.59*w,0,0)
    c.bezierCurveTo(-.043*k,1.43*w,-.19*k,.62*w,-.32*k,1.14*w)
    c.quadraticCurveTo(-.30*k,.64*w,-.24*k,.54*w)
    c.bezierCurveTo(-.35*k,.7*w,-.41*k,.37*w,-.66*k,w*1.27+v)
    c.quadraticCurveTo(-.59*k,.65*w,-.54*k,.42*w)
    c.bezierCurveTo(-.7*k,.04*w,-.71*k,.93*w-v,-k,0)
    if(i===0){c.strokeStyle=t[0]+'c0';c.lineWidth=1.4;c.stroke()}
    c.fillStyle=g;c.fill()
  }
  if(dark){
    stamp(c,'blaze',-r*.92,0,.86*r,0,t[0])
    stamp(c,'drop',-.71*r,-.12*r,r*.41,-.27,t[2])
  }else halo(c,-1.75*r,0,r*.97,t[4])
}
function tide(c:Pen,t:Tones,l:number,r:number,p:number){
  const curl=sin(19*p)*r*.27
  c.beginPath();c.moveTo(-l,0)
  c.bezierCurveTo(-l*.7,-r*1.5+curl,-l*.72,1.2*r,-l*.43,-.13*r)
  c.bezierCurveTo(-l*.28,-r*1.46,-.75*r,-1.95*r,0,-.25*r)
  c.bezierCurveTo(-.86*r,-.87*r,-r*.95,1.17*r,-l*.36,r*.92)
  c.bezierCurveTo(-l*.7,1.44*r,-l*.72,-.27*r,-l,0)
  const g=c.createLinearGradient(0,-r,0,r)
  g.addColorStop(0,t[3]);g.addColorStop(.62,t[2]);g.addColorStop(1,t[1])
  c.strokeStyle=t[0];c.lineWidth=2.5;c.stroke();c.fillStyle=g;c.fill()
  c.beginPath();c.moveTo(-l*.81,-.51*r+curl*.5)
  c.bezierCurveTo(-l*.64,.24*r,-l*.48,r*.88,-l*.31,-r*.21)
  c.quadraticCurveTo(-l*.47,1.44*r,-l*.81,-.51*r+curl*.5)
  c.fillStyle=t[4];c.fill()
  for(let i=0;i<5;i++){
    const a=PI*(i*.14+.19)
    circle(c,-r*(1.11-cos(a)),-r*(.25+sin(a)),r*(.22+.05*sin(i*1.5+p*22)),t[4])
  }
  bubble(c,t,-.61*r,-1.82*r,.21*r)
  bubble(c,t,-1.54*r,-.12*r,.27*r)
}
function vine(c:Pen,t:Tones,l:number,r:number,p:number){
  for(const s of [-1,1]){
    const path=new Path2D()
    path.moveTo(-l,0)
    path.bezierCurveTo(-l*.68,r*2*s,-l*.42,-r*2*s,0,0)
    stroke(c,path,t[0],max(3,r*.46));stroke(c,path,t[s>0?2:3],max(1.5,r*.28))
    leaf(c,t,-l*.69,s*r*.66,r*.76,s*(.81+.22*cos(p*17)))
    leaf(c,t,-l*.3,-s*r*.79,r*.8,s*(-.76+.25*sin(p*20)))
  }
  leaf(c,t,-r*.5,0,r*.91,p*3)
}
function bolt(c:Pen,t:Tones,l:number,r:number,p:number,stealth:boolean){
  // Fixed fork count. Each fork bends smoothly without random frame flicker.
  const path=new Path2D(),fork=new Path2D()
  path.moveTo(-l,0)
  for(let i=1;i<8;i++){
    const x=-l*(1-i*.125+.05*sin(2.43*i+p*5)),m=(i%2===0?-1:1)
    const y=m*r*(.53+.34*cos(i*2.06+13*p))
    path.lineTo(x,y)
    if(i===2||i===5){
      fork.moveTo(x,y);fork.lineTo(x-r*.14,y*2)
      fork.lineTo(x+r*.52,y*1.76);fork.lineTo(x+r*.96,y+m*r*1.33)
    }
  }
  path.lineTo(0,0)
  for(const [shape,w] of [[fork,.46],[path,1]] as const){
    stroke(c,shape,t[2]+'35',r*w*1.46)
    stroke(c,shape,t[2]+'55',r*w*1.09)
    stroke(c,shape,t[0],max(1,r*w*.69))
    stroke(c,shape,t[2],r*w*.47)
    stroke(c,shape,stealth?t[0]:t[3],r*w*.28)
    stroke(c,shape,stealth?t[3]:t[4],r*w*(stealth ? .085 : .17))
  }
  if(stealth&&l>r*5){
    for(let side of [-1,1]){
      stamp(c,'shard',-1.98*r,side*r*.89,r*1.43,-side*.52,t[1],t[0],.11)
      stamp(c,'shard',-1.95*r,side*r*.84,r,-side*.52,t[3])
    }
  }
  halo(c,-.48*r,0,r,t[3])
  stamp(c,'star',0,0,r*.83,-.58,t[4])
}
function wake(c:Pen,t:Tones,l:number,r:number,p:number,veil:boolean){
  for(const s of [-1,1]){
    const path=new Path2D(),k=r*s,v=.9*sin(p*13)*r
    path.moveTo(-l,0)
    path.bezierCurveTo(-l*.61,3.46*k,-l*.29,-2.74*k+v,0,0)
    path.bezierCurveTo(-l*.24,-k*.81+v,-l*.6,k*1.21,-l,0)
    stroke(c,path,t[0]+'b0',1.6)
    const g=c.createLinearGradient(-l,0,0,0)
    g.addColorStop(0,t[1]+'44');g.addColorStop(.36,t[2]);g.addColorStop(.63,t[s>0?2:1]);g.addColorStop(1,t[3])
    c.fillStyle=g;c.fill(path)
  }
  halo(c,-l*.48,0,r,t[2])
  if(veil){
    for(let i=0;i<3;i++){
      const a=i*2.094+p*9
      stamp(c,'blaze',-r*(1.2+.7*cos(a)),r*.72*sin(a),r*.68,a,t[2],t[1],.28)
    }
    stamp(c,'crescent',-.35*r,0,r*1.27,0,t[3],t[0],.13)
    halo(c,-r*.06,-.27*r,r,t[4])
  }else{
    stamp(c,'blaze',-.64*r,0,r*1.14,0,t[2],t[0],.18)
    stamp(c,'blaze',-.47*r,0,r*.8,.1,t[4])
  }
}
function haze(c:Pen,t:Tones,l:number,r:number,p:number){
  // A rolling billow with a bright curl borrowed from Ashdrift's tail.
  const f=sin(16*p)*r*.35
  const cloud=new Path2D()
  cloud.moveTo(-l,0)
  cloud.bezierCurveTo(-.75*l,-r*.87+f,-.8*l,r*.48,-.56*l,-r*.26+f)
  cloud.quadraticCurveTo(-.5*l,-1.22*r+f,-.39*l,-r*.84)
  cloud.bezierCurveTo(-.32*l,-1.48*r,-.25*l,-1.45*r,-1.55*r,-1.16*r)
  cloud.bezierCurveTo(-r*.32,-1.38*r,r*.2,-.68*r,0,0)
  cloud.bezierCurveTo(-.32*r,1.25*r,-.23*l,1.21*r,-.28*l,r*.71)
  cloud.bezierCurveTo(-.4*l,r*.93,-.37*l,r*.04-f,-.51*l,r*.4-f)
  cloud.bezierCurveTo(-.72*l,r*1.23-f,-.76*l,-r*.23,-l,0)
  const g=c.createLinearGradient(-r,-1.28*r,-r,r)
  g.addColorStop(0,t[3]);g.addColorStop(.57,t[2]);g.addColorStop(1,t[1])
  stroke(c,cloud,t[0]+'bc',1.8);c.fillStyle=g;c.fill(cloud)
  for(const s of [1,-1]){
    const x=s>0?-r*1.2:-l*.52,y=s>0?-.15*r:-.08*r+f
    const k=r*(s>0?1:.67)
    halo(c,x,y,k*1.24,t[3])
    const arc=new Path2D()
    arc.moveTo(x-k,y-.63*k)
    arc.bezierCurveTo(x-.37*k,y-.78*k,x+.75*k,y-k*.72,x+.59*k,y+.05*k)
    arc.bezierCurveTo(x+.52*k,y+k*.59,x-.26*k,y+.7*k,x-.28*k,y+.15*k)
    stroke(c,arc,t[4],max(.3,k*.134))
  }
}
function coal(c:Pen,t:Tones,l:number,r:number,p:number){
  for(const branch of [-1,1,0]){
    c.save()
    const u=sin(PI*flight(p)),w=r*(branch ? .49 : .75)
    const x=-w-Math.abs(branch)*l*.21,y=branch*r*1.64*u
    c.translate(x,y)
    const len=max(0,l+x),h=y*1.25
    const path=new Path2D()
    path.moveTo(-len,-y)
    path.bezierCurveTo(-len*.63,h-y,-len*.22,w*1.15,0,w*.83)
    path.lineTo(0,-w*.77);path.bezierCurveTo(-len*.22,-w,-len*.63,h-y,-len,-y)
    const g=c.createLinearGradient(-len,0,0,0)
    g.addColorStop(0,t[0]+'00');g.addColorStop(.52,t[1]+'b8');g.addColorStop(.89,t[2]);g.addColorStop(1,t[4])
    c.fillStyle=g;c.fill(path)
    c.rotate(p*7+branch*.8)
    halo(c,0,0,w*1.82,t[3])
    circle(c,0,0,w*.73,t[0]);circle(c,0,0,w*.69,t[2])
    stamp(c,'shard',0,0,w*.94,0,t[0],t[3],.18)
    stamp(c,'shard',0,0,w*.8,.82,t[0],t[2],.19)
    stamp(c,'star',-.28*w,.24*w,w*.59,.22,t[4])
    c.restore()
  }
}
// Ringed shadow uses the same crest as the legendary's eye line.
function eclipse(c:Pen,t:Tones,x:number,y:number,r:number,p:number,crown:boolean){
  if(r<.5)return
  c.save();c.translate(x,y)
  halo(c,0,0,r*2.23,t[2])
  const disk=c.createRadialGradient(-r*.21,-r*.18,0,0,0,r)
  disk.addColorStop(0,'#0f0928');disk.addColorStop(.71,t[0]);disk.addColorStop(.92,t[1]);disk.addColorStop(1,t[2])
  circle(c,0,0,r,disk);circle(c,0,0,r,t[0],r*.22)
  circle(c,0,0,r,t[3],r*.11);circle(c,0,0,.98*r,t[4],.066*r,-1.83,-.43)
  const a=p*5
  for(const s of [1,-1]){
    const v=a+(s<0?PI:0)
    circle(c,0,0,r*1.24,t[1],.13*r,v,v+2.1)
    circle(c,0,0,r*1.24,t[3],.07*r,v,v+1.82)
    stamp(c,'star',1.24*r*cos(v),1.24*r*sin(v),r*.41,.19,t[4])
  }
  if(crown){
    stamp(c,'crown',0,0,r,0,t[3],t[0],.12)
    stamp(c,'shard',0,-1.21*r,.21*r,1.57,t[2])
  }
  c.restore()
}


const flight=(p:number)=>limit((p-.12)/(hit-.12))
function progress(p:number){
  const u=flight(p)
  return u*(.64+.36*u)
}
// All marks carry the element of the spell. A mixed dragon can use a
// different element for its Mark and Skill, even with the same silhouette.
const families:Record<string,string>={
  Fire:'ember',Water:'brook',Nature:'fern',Electric:'voltclaw',Smoke:'ashdrift',Dark:'nightveil'
}
function element(c:Pen,t:Tones,key:string,x:number,y:number,r:number){
  switch(key){
    case 'ember':
      stamp(c,'blaze',x,y,r,-1.48,t[2],t[0],.2)
      stamp(c,'blaze',x,y+r*.17,r*.62,-1.56,t[4]);break
    case 'brook':
      stamp(c,'drop',x,y,r,1.57,t[2],t[0],.19)
      stamp(c,'drop',x-r*.14,y+r*.23,r*.38,1.57,t[4]);break
    case 'fern':leaf(c,t,x,y,r,-.75);break
    case 'voltclaw':
      stamp(c,'spark',x,y,r*.89,.08,t[3],t[0],.18)
      stamp(c,'spark',x,y,r*.62,.08,t[4]);break
    case 'ashdrift':
      for(const [dx,dy] of [[-.38,.2],[.37,.15],[0,-.34]]){
        circle(c,x+r*dx,y+r*dy,r*.51,t[0]);circle(c,x+r*dx,y+r*dy,r*.38,t[3])
      }
      break
    default:
      stamp(c,'crescent',x+r*.18,y,r,3.7,t[3],t[0],.22)
      stamp(c,'star',x+r*.33,y-r*.21,r*.36,0,t[4],t[0],.12)
  }
}
function wakeLines(c:Pen,t:Tones,l:number,r:number,u:number,swing:number){
  for(const k of [-1,1]){
    const a=k*r*(.72+.33*sin(11*u+k)),b=r*(.91+.44*cos(u*10+k))
    const path=new Path2D()
    path.moveTo(-l,0)
    path.bezierCurveTo(-l*.69,a*3,-l*.31,-k*b*swing,0,0)
    path.bezierCurveTo(-l*.32,-k*(b-r*.16)*swing,-l*.69,a*2.19,-l,0)
    const ribbon=c.createLinearGradient(-l,0,0,0)
    ribbon.addColorStop(0,t[1]+'00')
    ribbon.addColorStop(.36,t[2]+'e6')
    ribbon.addColorStop(.85,t[3])
    ribbon.addColorStop(1,t[4])
    c.fillStyle=ribbon;c.fill(path)
  }
}
function embers(c:Pen,s:Cast,t:Tones,r:number,q:number){
  // Save the largest silhouette for the primary. Secondary impact flecks
  // follow the actual element, including Smoke on Cinderwing's skill.
  const family=families[s.element||'']||s.id
  const u=1-(1-q)**3
  for(let i=0;i<5;i++){
    const a=i*tau/5-.61+q*.88,k=r*(.24+.15*seed(i+3))*(1-.61*q)
    const d=r*(.43+1.03*u)
    const x=cos(a)*d,y=sin(a)*d
    if(family==='fern')leaf(c,t,x,y,k,a+q)
    else if(family==='voltclaw')stamp(c,'spark',x,y,k,a+PI*.5,t[3],t[0],.17)
    else if(family==='brook')stamp(c,'drop',x,y,k,a,t[3],t[1],.21)
    else if(family==='ashdrift'){
      circle(c,x,y,k,t[0]+'b5')
      circle(c,x,y,k*.76,t[3])
    }else if(family==='ember')stamp(c,'blaze',x,y,k*1.4,a,t[3],t[1],.19)
    else stamp(c,'crescent',x,y,k,a+.38,t[3],t[0],.2)
  }
}
function charge(c:Pen,t:Tones,r:number,p:number){
  // A ring of fragments converges on the moving jaw as the wings lift.
  const u=ease(p/.17)
  const radius=(2.13-u*1.28)*r
  glyph(c,t,0,0,r*(.55+u*.46),p*5)
  for(let i=0;i<6;i++){
    const a=i*PI/3-u*.75
    stamp(c,'shard',cos(a)*radius,sin(a)*radius,r*(.14+.23*(1-u)),a,t[3],t[0],.19)
  }
}
function strike(c:Pen,t:Tones,l:number,r:number,u:number){
  for(let k=-1;k<=1;k++){
    const w=r*(k?.64:1),len=l*(k?.78:1)
    const y=r*k*(1+.22*sin(8*u))
    const g=c.createLinearGradient(-len,0,0,0)
    g.addColorStop(0,t[1]+'00');g.addColorStop(.45,t[2]);g.addColorStop(1,t[4])
    c.beginPath();c.moveTo(-l,0)
    c.quadraticCurveTo(-len*.43,y*1.47+w*.87,0,y)
    c.quadraticCurveTo(-len*.43,y*1.47-w*.87,-l,0)
    c.fillStyle=g;c.fill()
    stamp(c,'shard',-w*1.17-Math.abs(y),y,1.18*w,.02*k,t[3],t[0],.21)
    stamp(c,'shard',-w*.98-Math.abs(y),y,.79*w,.02*k,'#ffffff')
  }
}
function critical(c:Pen,s:Cast,r:number){
  const q=limit((s.p-hit)/.31)
  if(q>=1)return
  const u=s.reduced?.36:ease(q*2.45)
  const d=r*(s.reduced?1.11:.7+.84*u)
  c.save();c.translate(s.target.x,s.target.y)
  c.globalAlpha*=1-ease((q-.38)/.62)
  for(let i=0;i<4;i++){
    const a=PI*.5*i+.08,b=a+PI*.5-.16
    circle(c,0,0,d,'#8c380e',3.3,a,b);circle(c,0,0,d,'#fff28c',1.7,a,b)
    stamp(c,'star',cos(a-.08)*d,sin(a-.08)*d,r*.33,a+.12,'#ffec70','#7c2b18',.17)
  }
  const flare=s.reduced?0:1-ease(q*2.46)
  if(flare>0){
    const length=r*flare*1.35
    stamp(c,'star',0,0,length,.21,'#ffd34d','#792c1a',.054)
    stamp(c,'star',0,0,length*.72,.98,'#fff8a5')
    stamp(c,'star',0,0,length*.8,.21,'#ffffff')
  }
  c.restore()
}

const effects={stamp,halo,circle,leaf,bubble,eclipse,bolt,seed,ease}
export type Effects=typeof effects
const {crest}=ultimates(effects)

// Taper both ends of the projectile, including on the shortest cast.
function send(c:Pen,s:Cast,t:Tones,d:number,r:number){
  const {id,p,move}=s
  const u=flight(p)
  const x=d*progress(p),l=min(x,(move==='ultimate'?15:12)*r)*(1-ease((p-hit)/.088))
  if(l<.5)return
  r=min(r,l*.28)
  const simple=move==='attack'||move==='mark'
  c.save()
  c.globalAlpha*=1-ease((p-hit)/.095)
  c.translate(x,0)
  halo(c,-r,0,r*2.16,t[2])
  const angle=atan2(s.target.y-s.source.y,s.target.x-s.source.x)
  if(move==='attack')strike(c,t,l,r,u)
  else if(move==='mark'){
    wakeLines(c,t,l,r*1.21,u,2.78)
    for(let i=0;i<5;i++){
      const v=(seed(i)-u+1)%1
      stamp(c,'star',-v*l,sin(PI*v*2)*r*.68,r*.36*sin(PI*v),i+u,t[4],t[1],.11)
    }
    c.save();c.translate(-.81*r,0);c.rotate(-angle)
    circle(c,0,0,r*1.09,t[0]+'cd')
    glyph(c,t,0,0,r*1.13,u*1.34)
    element(c,t,families[s.element||'']||id,0,0,r*.78)
    c.restore()
  }else{
    const full=move==='ultimate'
    wakeLines(c,t,l,r*(full?1.44:1.18),u,full?3.57:2.32)
    if(id==='ember'||id==='duskfire')plume(c,t,l,r,p,id==='duskfire')
    else if(id==='brook')tide(c,t,l,r,p)
    else if(id==='fern')vine(c,t,l,r,p)
    else if(id==='voltclaw'||id==='nightbolt')bolt(c,t,l,r,p,id==='nightbolt')
    else if(id==='ashdrift')haze(c,t,l,r,p)
    else if(id==='cinderwing'){
      if(!full)haze(c,t,l,r*.92,p)
      coal(c,t,l,r*(full?1:.78),p)
    }
    else{
      wake(c,t,l,r,p,id==='wraith')
      if(id==='umbra'&&!full){
        c.save();c.translate(-r,0)
        c.rotate(-atan2(s.target.y-s.source.y,s.target.x-s.source.x))
        eclipse(c,t,0,0,r,p,false);c.restore()
      }
    }
  }
  if(move==='ultimate'&&p<hit){
    c.save();c.translate(-r*.94,0)
    c.rotate(id==='ember'?PI*.5:-angle)
    c.globalAlpha*=1-ease((p-.50)/.07)
    crest(c,id,t,r*(.88+.42*ease(u*2)),u,true)
    c.restore()
  }
  if(!simple)for(let i=0;i<12;i++){
    const v=(seed(i)-u*1.23+2)%1,k=sin(v*PI)
    const px=-l*v,py=(i%2?-1:1)*r*(.97+seed(i+3)*1.18)*k
    if(id==='brook')bubble(c,t,px,py,k*r*.21)
    else if(id==='fern')leaf(c,t,px,py,k*r*.33,i+u*5)
    else if(i%3)circle(c,px,py,k*r*.11,t[i%2+3])
    else stamp(c,'star',px,py,k*r*.33,i+u,t[4],t[1],.1)
  }
  c.restore()
}
function glyph(c:Pen,t:Tones,x:number,y:number,r:number,a:number){
  circle(c,x,y,r,t[0],2.9)
  circle(c,x,y,r,t[3],1.55)
  for(let i=0;i<4;i++){
    const k=a+i*PI*.5
    circle(c,x,y,r*.78,t[4],1.6,k+.16,k+1.41)
    stamp(c,'shard',x+cos(k)*r,y+sin(k)*r,r*.39,k,t[3],t[0],.19)
  }
}
// The additional hits use the same clock as the primary one. Each fork
// branches out on the approach, bursts on the exact impact beat and fades.
function branch(c:Pen,s:Cast,t:Tones,point:Pt,r:number){
  const u=ease((s.p-.37)/.20)
  if(!u)return
  const a=1-progress(s.p)
  const x=s.target.x+(s.source.x-s.target.x)*a
  const y=s.target.y+(s.source.y-s.target.y)*a
  const dx=point.x-x,dy=point.y-y,l=hypot(dx,dy)*u
  c.save()
  c.translate(x+dx*u,y+dy*u);c.rotate(atan2(dy,dx))
  c.globalAlpha*=1-ease((s.p-hit)/.12)
  if(s.id==='voltclaw'||s.id==='nightbolt')bolt(c,t,l,r*.87*u,s.p,s.id==='nightbolt')
  else{
    const path=new Path2D()
    path.moveTo(-l,0);path.quadraticCurveTo(-l*.38,-r*1.42*u,0,0)
    stroke(c,path,t[2]+'55',r*.87*u)
    stroke(c,path,t[0],r*.37*u);stroke(c,path,t[2],r*.22*u)
    if(s.id==='umbra')eclipse(c,t,0,0,r*.93*u,s.p,false)
    else if(s.id==='ashdrift')haze(c,t,min(l,r*5),min(r*u,l*.22),s.p)
    else stamp(c,'star',0,0,r*.81*u,.2,t[3],t[1],.21)
  }
  c.restore()
}
// Signatures borrow the silhouettes and palette of the actors. Their paths
// meet on the same frame as the turn resolver, including team-wide support.
const signatureTones:Record<string,Tones>={
  brook:['#064e69','#048482','#1de8ba','#9affee','#f9ffff'],
  ashdrift:['#302352','#66428b','#9b5dc4','#c1fa83','#f5ffbf'],
  wraith:['#292664','#3255b2','#58cdff','#adffff','#ffffff']
}
function portal(c:Pen,t:Tones,at:Pt,r:number,p:number){
  if(r<1)return
  c.save()
  c.translate(at.x,at.y);c.scale(1,.59)
  halo(c,0,0,r*1.65,t[2])
  circle(c,0,0,r,t[0]+'da')
  circle(c,0,0,r,t[3],2)
  for(let i=0;i<3;i++){
    const a=i*tau/3+p*8
    stamp(c,'crescent',cos(a)*r*.76,sin(a)*r*.76,r*.91,a,t[2],t[0],.064)
    stamp(c,'star',cos(a)*r,sin(a)*r,r*.26,a,t[4])
  }
  c.restore()
}
function shield(c:Pen,t:Tones,r:number,grow:number){
  // Broad glossy plates inside two thorned vines, clear at reserve size.
  stamp(c,'shield',0,0,r,0,t[0]+'dc',t[0],.20)
  stamp(c,'shield',0,0,r,0,t[1]+'ac',t[3],.11)
  stamp(c,'shield',0,0,r*.78,0,t[0],t[2],.06)
  for(const side of [-1,1]){
    c.save();c.scale(side,1)
    for(let i=0;i<3;i++){
      stamp(c,'thorn',r*(.92-i*.11),r*(i*.47-.43),r*grow*(.66-i*.08),-.15+i*.24,t[2],t[0],.13)
    }
    c.restore()
  }
  leaf(c,t,0,-r*.03,.66*r,-1.19)
}
function ice(c:Pen,t:Tones,r:number,a:number){
  stamp(c,'crystal',0,0,r,a,t[2],t[0],.15)
  stamp(c,'crystal',0,0,r*.92,a,t[1],t[3],.065)
  stamp(c,'facet',0,0,r,a,t[4])
  stamp(c,'shard',-r*.13,0,r*.7,a+1.61,t[3])
}
function blade(c:Pen,t:Tones,r:number,tilt:number){
  stamp(c,'slash',0,0,r,tilt,t[2],t[0],.15)
  stamp(c,'slash',0,0,r,tilt,t[3],t[2],.09)
  stamp(c,'slash',0,0,r*.90,tilt,t[4])
}
// A short self cast has no room for a beam. Arc the seed or raindrop from
// the actual mouth over the crown, then settle it over the chest.
function selfCast(c:Pen,s:Cast,t:Tones,r:number){
  const a=s.source,b=s.target,u=flight(s.p)
  const side=a.x<b.x?-1:1
  c.save()
  c.globalAlpha*=1-ease((s.p-hit)/.065)
  for(let i=6;i>=0;i--){
    const v=u-i*.055
    if(v<0)continue
    const w=1-v
    const x=w*w*a.x+2*v*w*(a.x+side*s.size*.25)+v*v*b.x
    const y=w*w*a.y+2*v*w*(b.y-s.size*.97)+v*v*b.y
    const scale=r*(i===0?.92:.56-.079*i)*ease(u*5)
    if(scale<.25)continue
    if(i===0)halo(c,x,y,r*2,t[2])
    if(s.id==='brook')bubble(c,t,x,y,scale*.79)
    else leaf(c,t,x,y,scale,side*PI*(v-.42))
  }
  c.restore()
}
function rain(c:Pen,t:Tones,point:Pt,r:number,p:number){
  // The blue-green shower starts overhead. The strongest center falls on
  // the primary recipient, with smaller showers over the other healed allies.
  c.save()
  c.globalAlpha*=ease((p-.16)/.22)*(1-ease((p-.55)/.29))
  for(let i=0;i<9;i++){
    const u=(seed(i)+p*2.6)%1
    const x=point.x+((i-4)*.74+.4-u)*r
    const y=point.y+(u-.88)*r*5.3
    const a=r*(.29+.15*seed(i+4))*sin(u*PI)
    stamp(c,'drop',x,y,a,1.78,t[2],t[0],.16)
    stamp(c,'drop',x,y,a*.53,1.78,t[4])
  }
  c.restore()
}
function signatureFlight(c:Pen,s:Cast,t:Tones,d:number,r:number){
  const {id,p}=s
  if(id==='nightveil'&&p<.42)return
  const u=id==='nightveil'?ease((p-.42)/.15):progress(p)
  const x=d*u,l=min(x,r*10)*(1-ease((p-hit)/.08))
  if(l<.5)return
  r=min(l*.31,r)
  c.save();c.translate(x,0)
  c.globalAlpha*=1-ease((p-hit)/.08)
  halo(c,-r,0,2*r,t[3])
  if(id==='voltclaw'||id==='nightbolt'){
    for(const k of [-1,1]){
      c.save()
      c.translate(0,k*r*.69*sin(u*PI))
      bolt(c,t,l,r*.74,p+.73*k,id==='nightbolt');c.restore()
    }
    if(id==='nightbolt')blade(c,t,1.38*r,.52)
    else stamp(c,'spark',0,0,r*1.1,.68,t[3],t[0],.24)
  }else if(id==='cinderwing'||id==='nightveil'){
    const z=sin(PI*u)
    for(const k of [-1,1]){
      const h=k*r*(1.65*z+.34),trail=new Path2D()
      trail.moveTo(-l,0);trail.quadraticCurveTo(-l*.52,-h,h*.38,h)
      stroke(c,trail,t[0],r*.43);stroke(c,trail,t[2],r*.29);stroke(c,trail,t[3],r*.09)
      stamp(c,'crescent',0,h,1.23*r,-k*.29,t[2],t[0],.12)
      stamp(c,'crescent',0,h,r,-k*.29,t[4])
    }
  }else if(id==='ashdrift'){
    haze(c,t,l,r,p)
    for(let i=0;i<5;i++)bubble(c,t,-l*seed(i),r*(i%2?-1:1)*sin(i+p*6),r*.21)
  }else if(id==='ember'||id==='duskfire'){
    plume(c,t,l,r*.85,p,id==='duskfire')
    for(let i=0;i<7;i++){
      const v=seed(i),a=v*p*6+i*2.4
      const h=r*sin(v*PI)*1.43
      stamp(c,'blaze',-v*l,h*cos(a),r*(.24+.22*v),.1*sin(a),t[id==='ember'?3:1],t[id==='ember'?1:0],.26)
    }
    if(id==='duskfire')circle(c,-.79*r,0,r*.53,t[0])
  }else{
    // Two curved ribbons wrap the seed, icicle or life orb.
    for(const k of [-1,1]){
      const f=k*r*(1.36+.82*sin(13*p)),ribbon=new Path2D()
      ribbon.moveTo(-l,0)
      ribbon.bezierCurveTo(-l*.73,f*2,-l*.27,-f*2,0,0)
      stroke(c,ribbon,t[0]+'b0',.52*r)
      stroke(c,ribbon,t[2],.36*r)
      stroke(c,ribbon,t[3],.13*r)
      stamp(c,'star',-l*.72,k*r*1.22,r*.32,p,t[4])
    }
    if(id==='brook'){
      for(let i=0;i<8;i++)bubble(c,t,-seed(i)*l,r*(i%2?-1:1)*(.62+.82*sin(p*13+i)),r*(.15+.16*seed(i+3)))
      bubble(c,t,-r*.52,0,r*.79)
    }else if(id==='fern'){
      leaf(c,t,-l*.39,r*.63,r*.92,-.87)
      leaf(c,t,-l*.67,-r*.63,r*.92,.78)
      shield(c,t,r*.73,1)
    }else if(id==='wraith')ice(c,t,r,1.57)
    else{
      stamp(c,'shard',0,0,r*1.28,0,t[2],t[0],.28)
      stamp(c,'shard',0,0,r*.84,0,t[4])
    }
  }
  c.restore()
}
// Reversing ribbons allow the eye to follow both life drain and reflected damage.
function returnPath(c:Pen,from:Pt,to:Pt,t:Tones,r:number,q:number,thorn:boolean){
  if(q<=0||q>=1)return
  c.save()
  c.translate(from.x,from.y)
  const dx=to.x-from.x,dy=to.y-from.y,v=ease(q)
  c.rotate(atan2(dy,dx))
  const l=hypot(dx,dy),x=l*v,h=(thorn?-1:1)*sin(v*PI)*min(l*.21,r*5)
  c.globalAlpha*=1-ease((q-.78)/.22)
  const path=new Path2D()
  path.moveTo(0,0);path.quadraticCurveTo(x*.57,h*1.6,x,h)
  stroke(c,path,t[0]+'bf',.54*r);stroke(c,path,t[2],.39*r);stroke(c,path,t[3],.12*r)
  halo(c,x,h,r*1.78,t[2])
  if(thorn){
    stamp(c,'thorn',x,h,1.48*r,.58,t[3],t[0],.16)
    leaf(c,t,x-r*.77,h,r*.73,-.4)
  }else{
    stamp(c,'shard',x,h,r*1.46,0,t[3],t[0],.22)
    stamp(c,'shard',x,h,r*.79,0,t[4])
  }
  c.restore()
}
function signatureHit(c:Pen,s:Cast,t:Tones,r:number,q:number){
  const {id,reduced}=s
  const u=reduced?.25:q,out=ease(u*3.6)
  r*=reduced?.72:.88+out*.45
  halo(c,0,0,r*1.7,t[2])
  if(id==='brook'){
    for(let i=0;i<9;i++){
      const v=(seed(i)+u*1.4)%1
      const x=(i-4)*r*.37,y=r*(v*2.17-1.26)
      stamp(c,'drop',x,y,r*.28*sin(v*PI),1.67,t[3],t[0])
    }
    stamp(c,'cross',0,-r*u*.36,r*.85,.04,t[2],t[0],.18)
    stamp(c,'cross',0,-r*u*.36,r*.63,.04,t[4])
  }else if(id==='fern'){
    shield(c,t,r,out)
  }else if(id==='ember'||id==='duskfire'){
    const dark=id==='duskfire',scale=s.kindled?1.24:1
    const n=s.kindled?7:5
    // Fire rises. The darker detonation implodes toward a second flash.
    for(let i=0;i<n;i++){
      const v=i/(n-1)-.5,h=(.8+cos(v*PI)*.55)*scale
      const x=v*r*(dark?3-2*out:1.74+out)
      const y=r*(.82-out*h*.61+sin(i+u*6)*.14)
      const a=-PI*.5+v*.41*(dark?-1:1)
      stamp(c,'blaze',x,y,h*r*.75,a,t[dark?0:2],t[dark?2:0],.11)
      stamp(c,'blaze',x,y+.1*r,h*r*.51,a,t[dark?2:3])
      stamp(c,'blaze',x,y+.18*r,h*r*.27,a,t[dark?3:4])
    }
    if(dark)starburst(c,t,r*(.47+.4*out),u*3)
  }else if(id==='voltclaw'){
    for(let i=0;i<4;i++){
      c.save();c.rotate(i*PI*.5+.43*u);c.translate(r*.96,r*.96)
      bolt(c,t,r*1.92,r*.26,u*.48+i,false);c.restore()
    }
    stamp(c,'spark',0,0,r*.83,0,t[2],t[0],.22)
    stamp(c,'spark',0,0,r*.65,0,t[4])
  }else if(id==='ashdrift'){
    for(let i=0;i<6;i++){
      const a=i*2.4+u*.66,b=r*(.44+.16*seed(i)),x=cos(a)*r*.90,y=sin(a)*r*.53-u*r*.55
      bubble(c,t,x,y,b)
      stamp(c,'star',x+b*.46,y-b*.66,b*.45,a,t[3])
    }
    stamp(c,'drop',0,-r*.12,r*.74,PI*.5,t[3],t[0],.14)
    stamp(c,'drop',0,-r*.1,r*.41,PI*.5,t[4])
  }else if(id==='wraith'){
    for(const k of [-1,1,0]){
      c.save();c.translate(r*k*.58,r*.12*k*k);c.rotate(k*.57)
      ice(c,t,r*(k?.81:1.08),0)
      c.restore()
    }
  }else if(id==='umbra'){
    for(let i=0;i<3;i++){
      const a=i*tau/3+u*3
      stamp(c,'crescent',r*.45*cos(a),r*.45*sin(a),r*.95,a+.61,t[2],t[0],.17)
      stamp(c,'crescent',r*.46*cos(a),r*.46*sin(a),r*.79,a+.61,t[3])
    }
    stamp(c,'shard',0,0,r*.82,PI*.5,t[3],t[0],.11)
  }else{
    if(id==='nightveil'){
      for(let i=0;i<3;i++)blade(c,t,r*1.05,i*PI*.33+u)
    }else{
      blade(c,t,r*1.42,-.11)
      blade(c,t,r*1.42,1.46)
      if(id==='nightbolt')stamp(c,'spark',0,0,r*.94,0,t[3],t[0],.15)
      else stamp(c,'blaze',0,0,r*.63,-1.51,t[3],t[1],.13)
    }
  }
}


function impact(c:Pen,s:Cast,t:Tones,point:Pt,r:number,secondary=false){
  const {move,id,p,reduced}=s,full=move==='ultimate'&&!secondary
  const q=limit((p-hit)/(1-hit))
  const out=1-(1-q)**3
  c.save()
  c.translate(point.x,point.y)
  c.globalAlpha*=1-ease((q-.31)/.69)
  if(s.dodged&&!secondary){
    // Split the stream around the silhouette. A dodge does not flash as a hit.
    if(!reduced)for(const sign of [-1,1]){
      stamp(c,'crescent',sign*r*(.64+out),0,r*.9,sign<0?PI:0,t[3],t[1])
    }
    c.restore();return
  }
  if(move==='signature'){
    signatureHit(c,s,t,r,q)
    if(!reduced){
      const flare=r*(1-ease(q*4.3))
      if(flare>.5)starburst(c,t,flare*.83,.34)
      for(let i=0;i<(secondary?4:8);i++){
        const a=i*2.4,k=r*(1-.83*q)*(.13+.13*seed(i+4))
        const d=r*(.37+out*(1.47+seed(i)*.74))
        stamp(c,i%2?'shard':'star',cos(a)*d,sin(a)*d,k,a,t[3],t[1],.18)
      }
    }
    c.restore();return
  }
  if(reduced){
    // A stable cue with no moving projectile, growing ring or flare.
    if(move==='mark'){
      glyph(c,t,0,0,r*.76,0)
      element(c,t,families[s.element||'']||id,0,0,r*.49)
    }
    else if(full){
      crest(c,id,t,r*.59,.14)
      stamp(c,'star',0,0,r*.18,0,t[4])
    }else if(move==='attack')stamp(c,'slash',0,0,r*.81,-.21,t[3],t[0],.18)
    else stamp(c,'star',0,0,r*.37,.24,t[3],t[0],.14)
    c.restore();return
  }
  const radius=r*(.47+.7*out)
  if(full){
    c.save()
    c.translate(0,r*out*.42)
    crest(c,id,t,radius*.86*(1-.25*ease((q-.43)/.46)),q)
    c.restore()
  }
  if(!full&&move!=='attack'&&move!=='mark')embers(c,s,t,r,q)
  if(move==='mark'){
    circle(c,0,0,r*(.69+out*.42),t[0]+'ab')
    glyph(c,t,0,0,r*(.69+out*.42),q*.78)
    element(c,t,families[s.element||'']||id,0,0,r*.78)
  }
  else if(move==='attack'){
    for(let i=-1;i<=1;i++){
      blade(c,t,r*(i?.97:1.34),-.07+i*.26)
    }
  }else if(full&&id==='umbra'){
    circle(c,0,0,radius*1.48,t[3],1.7*(1-q))
  }else{
    for(const a of [.05,PI+.05]){
      circle(c,0,0,radius*1.31,t[0]+'88',2.45*(1-q),a+q,a+q+1.93)
      circle(c,0,0,radius*1.31,t[3],1.65*(1-q),a+q,a+q+1.93)
    }
  }
  for(let i=0;i<(secondary?4:full?14:8);i++){
    const a=i*2.39996,b=r*(.38+out*(1.27+seed(i*4)*.91)),k=r*(1-.87*q)*(.09+.089*seed(i))
    const x=cos(a)*b,y=sin(a)*b+q*q*r*.61
    if(i%3===1)stamp(c,'star',x,y,k,a+q,t[4],t[1],.15)
    else if(id==='fern')leaf(c,t,x,y,k*1.12,a+q*3)
    else if(id==='brook')bubble(c,t,x,y,k*.66)
    else if(id==='ashdrift')circle(c,x,y,k*.81,t[2],k*.32)
    else stamp(c,'shard',x,y,k*1.46,a,t[3],t[1],.17)
  }
  const flash=r*(1-ease(q*2.41))
  const strength=full&&id==='umbra' ? .36 : move==='mark'||move==='attack' ? .46 : .77
  if(flash>.5)starburst(c,t,flash*strength,-.31)
  c.restore()
}
export function magic(c:Pen,s:Cast):void{
  const {id,p,source,target,size,move,reduced,others}=s
  if(!(p>0&&p<1&&size>0))return
  const dx=target.x-source.x,dy=target.y-source.y
  const special=move==='signature',full=move==='ultimate'
  const family=families[s.element||'']
  const t=(special&&signatureTones[id])||(move==='mark'&&tones[family])||
    (move==='skill'&&id==='cinderwing'&&tones.ashdrift)||tones[id]||tones.ember
  const r=max(11,min(size*.104,21))*(full ? 1.32 : move==='skill'||special ? 1 : move==='mark' ? .8 : .67)
  c.save()
  c.lineJoin=c.lineCap='round'
  if(!reduced){
    if(special&&id==='nightveil'&&s.home){
      const k=ease((p-.12)/.14)*(1-ease((p-.33)/.17))+ease((p-.67)/.12)*(1-ease((p-.81)/.19))
      portal(c,t,s.home,r*2.55*k,p)
    }
    if(p<.31){
      const u=ease(p/.13)*(1-ease((p-.14)/.17))
      c.save();c.translate(source.x,source.y);c.globalAlpha*=u
      if(full)charge(c,t,r,p)
      starburst(c,t,r*.68*u,.25);c.restore()
    }
    if(special&&id==='brook'){
      rain(c,t,target,r,p)
      for(const point of others)rain(c,t,point,r*.85,p)
    }else if(p>.37&&p<hit+.12)for(const point of others)branch(c,s,t,point,r*.68)
    if(p>.12&&p<hit+.095){
      if(special&&s.self)selfCast(c,s,t,r)
      else{
        c.save();c.translate(source.x,source.y);c.rotate(atan2(dy,dx))
        if(s.dodged)c.globalAlpha*=1-ease((p-.34)/.23)
        if(special)signatureFlight(c,s,t,hypot(dx,dy),r)
        else send(c,s,t,hypot(dx,dy),r)
        c.restore()
      }
    }
    if(s.caster&&special&&id==='umbra'&&p>=hit){
      for(const point of s.dodged?others:[target,...others]){
        returnPath(c,point,s.caster,t,r*.83,(p-hit)/.40,false)
      }
    }
    if(s.caster&&s.reflections?.length){
      for(const point of s.reflections)returnPath(c,point,s.caster,tones.fern,r*.98,(p-hit)/.19,true)
    }
  }
  if(p>=hit){
    impact(c,s,t,target,r*1.47)
    for(const point of others)impact(c,s,t,point,r*.94,true)
    if(s.critical&&!s.dodged)critical(c,s,r*(full?1.73:1.49))
    if(s.shattered?.length&&!reduced){
      const q=limit((p-hit)/.32)
      for(const pt of s.shattered)for(let i=0;i<6;i++){
        const a=i*tau/6+.38
        const d=r*(.6+(1-(1-q)**3)*2)
        stamp(c,'shard',pt.x+d*cos(a),pt.y+d*sin(a)+q*q*r,r*.81*(1-q),a+q*2,'#adffff','#3255b2',.16)
      }
    }
    if(s.caster&&s.reflections?.length){
      c.save();c.translate(s.caster.x,s.caster.y)
      c.globalAlpha*=1-ease((p-.76)/.19)
      for(const k of [-1,1])stamp(c,'thorn',-k*r*.35,r*.62,r*1.44,k<0?-1.58:0,tones.fern[3],tones.fern[0],.16)
      c.restore()
    }
  }
  c.restore()
}
