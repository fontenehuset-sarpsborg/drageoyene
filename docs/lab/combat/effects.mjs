// Draw in local units with the mouth at the origin and the opposing dragon to the right.
// All motion follows the battle clock so pausing and replaying a turn preserve every spark.
const {sin,cos,PI,min,max,abs}=Math, tau=2*PI
const clamp=n=>max(0,min(1,n))
const smooth=n=>(n=clamp(n),n*n*(3-2*n))
const sample=i=>(i*137.508%360)/360
const tones={
  Fire:   ['#ad2434','#ff4919','#ffae19','#fff592','#ffffe8'],
  Water:  ['#1550c3','#128bec','#21e2ff','#93ffff','#f5ffff'],
  Nature: ['#076145','#079054','#78dc26','#e2ff55','#fffec9'],
  Storm:  ['#50227d','#9240ff','#da74ff','#ffc9ff','#fffaff']
}

function shape(c,path,fill,line,width=1){
  if(line){c.strokeStyle=line;c.lineWidth=width;c.stroke(path)}
  if(fill){c.fillStyle=fill;c.fill(path)}
}
function arc(c,x,y,r,paint,width=0,a=0,b=tau){
  c.beginPath();c.arc(x,y,r,a,b)
  if(width){c.lineWidth=width;c.strokeStyle=paint;c.stroke()}
  else{c.fillStyle=paint;c.fill()}
}
function glow(c,x,y,r,tint){
  const g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,tint+'e8');g.addColorStop(.38,tint+'88');g.addColorStop(1,tint+'00')
  c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
}
let gleam,leaf,vein,drop,claw,burst,crest
function initPaths(){
  gleam=new Path2D('M0 -1 Q.07 -.09 .7 0 Q.07 .09 0 1 Q-.07 .09 -.7 0 Q-.07 -.09 0 -1')
  leaf=new Path2D('M-10 0 Q0 -11 12 0 Q0 11 -10 0')
  vein=new Path2D('M-10 0 Q-3 -5 11 0 Q-2 -2 -10 0')
  drop=new Path2D('M-9 0 Q4 -8 6 0 Q4 8 -9 0')
  claw=new Path2D('M-26 -30 Q-9 7 20 25 Q-11 15 -26 -30')
  burst=new Path2D()
  for(let i=0;i<20;i++){
    const a=i*PI/10,r=i%2?.36:.83+.35*sample(i)
    burst.lineTo(cos(a)*r,sin(a)*r)
  }
  burst.closePath()
  crest=new Path2D('M0 -17 L15 -12 Q16 10 0 18 Q-16 10 -15 -12Z')
}
function stamp(c,path,x,y,k,angle,paint,line=null,width=1){
  if(k<.005)return
  c.save();c.translate(x,y);c.rotate(angle);c.scale(k,k)
  shape(c,path,paint,line,width);c.restore()
}
function sprout(c,x,y,k,angle,t){
  stamp(c,leaf,x,y,k,angle,t[2],t[0],2.2)
  stamp(c,vein,x,y,k,angle,t[3])
}
function bubble(c,x,y,r,t){
  if(r<.22)return
  arc(c,x,y,r,t[1]+'99');arc(c,x,y,r,t[3],max(.7,r*.21))
  arc(c,x-r*.25,y-r*.38,r*.24,t[4])
}
function rune(c,x,y,r,a,t){
  c.save();c.translate(x,y);c.rotate(a)
  arc(c,0,0,r,'#9e4f29',3)
  arc(c,0,0,r,'#ffed86',1.45)
  for(let i=0;i<8;i++){
    arc(c,0,0,r*.83,t[3],1.8,.12,.65)
    stamp(c,gleam,r,0,i%2?4:7,0,t[4],t[0],.25)
    c.rotate(PI/4)
  }
  c.restore()
}
function charge(c,t,p,big){
  const v=smooth((p-.045)/.17)
  if(!v)return
  c.save();c.globalAlpha*=v*(1-smooth((p-.28)/.14))
  const r=big?34:18
  if(big)rune(c,0,0,r,4*p,t)
  glow(c,0,0,r*1.16,t[2])
  for(let i=0;i<(big?12:7);i++){
    const k=(sample(i)+p*3.7)%1, a=i*2.4+p*1.6
    stamp(c,gleam,r*k*cos(a),r*k*sin(a),5*sin(k*PI),a,t[4])
  }
  stamp(c,gleam,0,0,v*r*.75,.44,t[4]);c.restore()
}

// The flame profile changes with the length of the stream, including on very short casts.
function flame(c,len,w,u,t){
  const f=sin(u*19)*.2
  for(let j=0;j<3;j++){
    const h=w*(1-.30*j), l=len*(1-.18*j), x=-l*.68
    c.beginPath();c.moveTo(-l,0)
    c.bezierCurveTo(x,-h*(1+f),-.43*l,h*.15,-l*.35,-h*.69)
    c.quadraticCurveTo(-.42*l,-h*(1.35+f),-.5*l,-h*1.28)
    c.bezierCurveTo(-.14*l,-h,-h,-h*1.17,0,0)
    c.bezierCurveTo(-h,h*1.4,-.25*l,h*.72,-l*.58,h*(1.15-f))
    c.quadraticCurveTo(-l*.46,h*.43,-l*.28,h*.26)
    c.bezierCurveTo(-.46*l,h*.2,-.78*l,h*.84,-l,0)
    if(!j){c.lineWidth=2;c.strokeStyle=t[0];c.stroke()}
    const g=c.createLinearGradient(-l,0,0,0)
    g.addColorStop(0,t[j+1]);g.addColorStop(.8,t[j+2]);g.addColorStop(1,t[j+1])
    c.fillStyle=g;c.fill()
  }
  stamp(c,drop,-.6*w,0,w*.10,0,t[4])
}
function wave(c,len,w,u,t){
  const top=sin(u*12)*.2
  // Roll an arcing crest over the travelling wave, with a second layer of foam.
  for(let k=0;k<3;k++){
    const r=w*(1.2-k*.35),a=sin(u*12+k)*r*.7
    c.beginPath();c.moveTo(-len,a)
    c.bezierCurveTo(-len*.77,-r*1.44,-len*.69,r*1.72,-len*.44,0)
    c.bezierCurveTo(-len*.33,-r,-w*.4,-r*(2.2+top),0,-.41*r)
    c.bezierCurveTo(-w*.91,-r*1.02,-w*.82,r*.99,-len*.42,r)
    c.bezierCurveTo(-len*.62,r*1.65,-len*.87,-r*.55,-len,a)
    if(!k){c.lineWidth=2.3;c.strokeStyle=t[0];c.stroke()}
    const g=c.createLinearGradient(-len,0,-w*.42,0)
    g.addColorStop(0,t[k+1]);g.addColorStop(1,t[k+2])
    c.fillStyle=g;c.fill()
  }
  for(let i=0;i<6;i++){
    const x=-w*(.24+i*.23),y=-w*(.91+.57*sin(i*.65+top))
    arc(c,x,y,w*(i%2?.18:.24),t[4])
  }
  stamp(c,drop,-w*1.65,-w*1.53,w*.061,-.75,t[4])
  stamp(c,gleam,-w*.58,0,w*.65,.24,t[4])
}
function vine(c,len,w,u,t){
  for(let j=0;j<2;j++){
    const k=j?.74:-1
    const branch=new Path2D()
    branch.moveTo(-len,0)
    branch.bezierCurveTo(-.65*len,k*w*2,-.40*len,-k*w*2,0,0)
    shape(c,branch,null,t[0],5);shape(c,branch,null,t[2+j],2.7)
    sprout(c,-len*.68,w*k*.68,w/20,.66*k,t)
    sprout(c,-len*.35,-w*k*.84,w/23,-.54*k,t)
  }
  sprout(c,-.8*w,0,w/12,.16*sin(u*11),t)
  stamp(c,gleam,-w*.54,0,w*.81,.55,t[4])
}
function bolt(c,len,w,u,t){
  // Hold each fork long enough to read. No random flashing between frames.
  const n=max(3,Math.round(len/14)),path=new Path2D()
  path.moveTo(-len,0)
  for(let i=1;i<n;i++){
    const x=len*(i/n-1),y=(i%2?1:-1)*w*(.22+.33*sin(i*1.3+u*8))
    if(i%3===1){path.lineTo(x,y);path.lineTo(x-w*.42,y*2);path.lineTo(x+w*.36,y+w*(y>0?1:-1));path.moveTo(x,y)}
    path.lineTo(x,y)
  }
  path.lineTo(0,0)
  for(let i=0;i<4;i++)shape(c,path,null,t[[0,1,2,4][i]],w*[.61,.48,.32,.14][i])
  stamp(c,gleam,0,0,w*.96,.71,t[4],t[1],.18)
}
function stream(c,t,element,d,u,energy,big){
  const x=d*u,l=min(x,(big?172:132)*energy),w=min(17*energy*min(1,.25+u*3),l*.29)
  if(l<1)return
  c.save();c.translate(x,0)
  glow(c,-w*.8,0,w*2.1,t[2])
  if(element==='Nature')vine(c,l,w,u,t)
  else if(element==='Water')wave(c,l,w,u,t)
  else if(element==='Storm')bolt(c,l,w,u,t)
  else flame(c,l,w,u,t)
  for(let i=0;i<(big?26:13);i++){
    const a=(sample(i)+u*.64)%1,b=i%2?1:-1,r=sin(a*PI)
    const x=-l*a,y=b*w*(.45+r*sample(i*4)*1.44)
    if(i%3===1)stamp(c,gleam,x,y,w*.43*r,u+i,t[4])
    else if(element==='Water')bubble(c,x,y,w*.27*r,t)
    else if(element==='Nature')sprout(c,x,y,w*.032*r,i+u*6,t)
    else if(element==='Storm')stamp(c,gleam,x,y,w*.39*r,.75,t[2],t[0],.15)
    else stamp(c,drop,x,y,w*.042*r,-b*.35,t[i%2+2],t[1],1)
  }
  c.restore()
}

function slash(c,t,p){
  c.save()
  const v=clamp((p-.47)/.26)
  c.globalAlpha*=sin(v*PI)**.54
  c.translate(19*v-17,17*v-8)
  for(let j=-1;j<=1;j++){
    stamp(c,claw,j*11,-j*6,j?1:1.25,.24,t[3],t[0],4)
    stamp(c,claw,j*11,-j*6,j?1:1.25,.24,t[4],t[1],2)
  }
  c.restore()
}
function impact(c,t,element,q,big,reduced){
  const r=big?46:34
  c.globalAlpha*=1-smooth((q-.22)/.78)
  if(!reduced) {
    const s=1-(1-q)**3
    arc(c,0,0,r*(.52+s*.92),t[3],3.8*(1-q))
    if(big)rune(c,0,0,r*(.46+s),q*.75,t)
    for(let i=0;i<(big?24:15);i++){
      const a=i*2.399,rr=r*(.35+s*(.75+sample(i*7))),k=1.05-q*.87
      const x=cos(a)*rr,y=sin(a)*rr+q*q*22
      if(i%3===0)stamp(c,gleam,x,y,k*10,a+q,t[4],t[1],.17)
      else if(element==='Nature')sprout(c,x,y,k*.88,a+q*5,t)
      else if(element==='Water')bubble(c,x,y,k*6.8,t)
      else stamp(c,drop,x,y,k,a,t[3],t[1],2.2)
    }
  }
  const v=reduced?.52:1-smooth(q*1.7)
  if(v>.005){
    glow(c,0,0,r*v*1.5,t[2])
    stamp(c,burst,0,0,r*v,.28,t[2],t[1],.11)
    stamp(c,burst,0,0,r*v*.71,.25,t[4])
    stamp(c,gleam,0,0,r*v*1.16,.51,t[4])
  }
}

function shield(c,p,reduced){
  const t=tones.Water
  c.globalAlpha*=smooth(p/.18)*(1-smooth((p-.67)/.32))
  c.scale(1,.82)
  const r=67*(reduced?1:.92+.08*smooth(p/.23))
  const g=c.createRadialGradient(0,0,0,0,0,r)
  g.addColorStop(0,'#53eaff00');g.addColorStop(.79,'#44f6ff38');g.addColorStop(1,'#41faffbf')
  arc(c,0,0,r,g);arc(c,0,0,r,'#1a7b9d',4);arc(c,0,0,r,'#c2ffff',2.5)
  if(!reduced)rune(c,0,0,r+4,p*.8,t)
  c.scale(1,1/.82)
  c.translate(r*.87,0)
  glow(c,0,0,27,t[2])
  shape(c,crest,'#087fa6','#74431d',6);shape(c,crest,'#087fa6','#ffe882',3.6)
  stamp(c,gleam,0,0,11,0,t[4])
}

/** A single action in CSS pixels. Save and restore the caller's camera and clip. */
export function cast(ctx,{element,kind,p,from,to,size,reduced=false}){
  if(!(p>0&&p<1&&size>0))return
  if(!gleam)initPaths()
  const c=ctx,t=tones[element]||tones.Fire,unit=size/180
  const dx=to.x-from.x,dy=to.y-from.y,d=Math.hypot(dx,dy)/unit
  const big=kind==='ultimate',power=kind==='power'
  const energy=big?1.55:power?1.29:kind==='skill'?1.13:kind==='technique'?.9:.76
  c.save()
  c.lineJoin=c.lineCap='round'
  c.translate(from.x,from.y);c.scale(dx<0?-unit:unit,unit)
  if(kind==='guard')shield(c,p,reduced)
  else{
    c.rotate(Math.atan2(dy,abs(dx)))
    if(!reduced){
      if(kind==='attack'){
        if(p>.47&&p<.73){c.save();c.translate(d,0);slash(c,t,p);c.restore()}
      }
      else{
        if(p<.42)charge(c,t,p,big||power)
        if(p>.27&&p<.76){
          c.save();c.globalAlpha*=1-smooth((p-.62)/.14)
          stream(c,t,element,d,clamp((p-.27)/.35),energy,big)
          c.restore()
        }
      }
    }
    if(p>=.62){
      c.translate(d,0)
      impact(c,t,element,(p-.62)/.38,big||power,reduced)
    }
  }
  c.restore()
}

// One on-demand synth, a reusable noise buffer and short envelopes. No network or timers.
let audio,bus,hiss
function synth(){
  const Audio=globalThis.AudioContext||globalThis.webkitAudioContext
  if(!Audio)return
  if(!audio||audio.state==='closed'){
    audio=new Audio()
    hiss=audio.createBuffer(1,Math.ceil(audio.sampleRate*.76),audio.sampleRate)
    const samples=hiss.getChannelData(0)
    for(let i=0;i<samples.length;i++)samples[i]=2*Math.random()-1
    bus=null
  }
  if(!bus){
    bus=audio.createGain()
    bus.gain.value=.5
    bus.connect(audio.destination)
  }
  if(audio.state!=='running')audio.resume().catch(()=>{})
  return true
}

function note(type,hz,end,duration,level,delay=0,rise=.008){
  const time=audio.currentTime+delay,amp=audio.createGain()
  let source,tune
  if(type==='noise'){
    source=audio.createBufferSource()
    source.buffer=hiss
    const filter=audio.createBiquadFilter()
    filter.type='bandpass';filter.Q.value=.75
    source.connect(filter);filter.connect(amp)
    tune=filter.frequency
  }else{
    source=audio.createOscillator();source.type=type
    source.connect(amp);tune=source.frequency
  }
  tune.setValueAtTime(hz,time)
  tune.exponentialRampToValueAtTime(end,time+duration)
  amp.gain.setValueAtTime(0,time)
  amp.gain.linearRampToValueAtTime(level,time+rise)
  amp.gain.exponentialRampToValueAtTime(.0001,time+duration)
  amp.connect(bus)
  source.start(time);source.stop(time+duration+.01)
}
function chime(hz,delay=0,v=.19){
  note('sine',hz,hz,.32,v,delay)
  note('sine',hz*2.005,hz*2,.16,v*.36,delay)
}
function voice(cue,element){
  const hit=cue==='hit'
  if(hit){
    note('triangle',196,42,.27,.46)
    note('noise',2750,280,.14,.43)
  }else{
    note('noise',340,1800,.38,.24,0,.17)
    if(cue==='ultimate'||cue==='power'){
      note('triangle',74,148,.6,.24)
      ;[294,440,587,880].forEach((hz,i)=>chime(hz,.067*i,.13))
    }
  }
  const delay=hit?.015:.08
  if(element==='Water'){
    ;[298,440,590].forEach((hz,i)=>note('sine',hz*.72,hz*1.48,.155,.18,delay+i*.057))
    note('noise',1800,530,.32,.23,delay)
  }else if(element==='Nature'){
    ;[740,550,370].forEach((hz,i)=>note('triangle',hz,hz*.53,.16,.2,delay+i*.053))
    note('noise',680,280,.24,.27,delay)
  }else if(element==='Storm'){
    for(let i=0;i<3;i++){
      note('sawtooth',862-128*i,118,.102,.08,delay+i*.062)
      note('noise',4100,670,.104,.18,delay+i*.062)
    }
  }else{
    note('triangle',hit?138:105,hit?51:238,.38,.22,delay)
    note('noise',hit?930:480,hit?195:2200,.45,.47,delay,hit?.008:.10)
  }
}

export function sound(cue,element='Fire'){
  try{
    if(cue==='mute'){
      // Detach all scheduled tails so playing a new sound cannot resume them.
      bus?.disconnect();bus=null
      return
    }
    if(!synth())return
    switch(cue){
      case 'unlock': break
      case 'tap': note('sine',660,930,.079,.16);break
      case 'switch': note('noise',330,1490,.24,.38,0,.07);chime(523,.06,.12);break
      case 'guard': note('triangle',284,174,.25,.27);chime(587);chime(880,.055,.14);break
      case 'perfect': chime(880);chime(1318,.082);break
      case 'win': [392,494,587,784,988,1175].forEach((hz,i)=>chime(hz,.088*i));break
      case 'lose': [392,330,294,196].forEach((hz,i)=>note('triangle',hz,hz*.98,.4,.24,i*.14));break
      case 'cast': case 'hit': case 'ultimate': case 'power': voice(cue,element)
    }
  }catch{ /* Gameplay remains available if audio output is restricted. */ }
}
