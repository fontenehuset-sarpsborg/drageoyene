const {sin,cos,PI,min,max,pow,abs,sign}=Math,TAU=PI*2
const frac=x=>x-Math.floor(x),unit=n=>max(0,min(1,n))
const noise=i=>frac(45113.248*sin(i*48.393+.748))
const coast=new Path2D(),curve=(x:number)=>sign(x)*pow(abs(x),.89)
for(let j=0;j<=300;j++){
 const a=TAU*j/300
 const f=1+.021*sin(a*7+2)+.025*cos(a*5-.6)+.018*sin(13*a)+.01*sin(21*a+3)+.006*sin(29*a+1)
 const x=710*curve(cos(a))*f,y=396*curve(sin(a))*f
 coast.lineTo(x,y)
}
coast.closePath()
type C=CanvasRenderingContext2D
export function clear(id:string,w:number,h:number,d:number){
 const el=document.getElementById(id) as HTMLCanvasElement
 if(el.width!==Math.round(w*d)||el.height!==Math.round(h*d)){
   el.width=Math.round(w*d);el.height=Math.round(h*d)
 }
 const c=el.getContext('2d')!
 c.setTransform(d,0,0,d,0,0)
 c.clearRect(0,0,w,h)
 return c
}
function sparkle(c:C,x:number,y:number,r:number,color:string){
 c.fillStyle=color;c.beginPath()
 for(let i=0;i<8;i++){
   const q=r*(i%2?.245:1)
   c.lineTo(x+q*cos(i*PI/4),y+q*sin(i*PI/4)*1.2)
 }
 c.fill()
}
export function shore(c:C,t:number,w:number,h:number,x:number,y:number,z:number){
 c.save()
 c.translate(x,y);c.scale(z,z)
 c.translate(0,64)
 c.lineJoin='round'
 for(const [i,color] of ['#0d86cc11','#70f8f61d','#78fff82d','#47fff434','#2cbfc481','#1275a6bb'].entries()){
   c.strokeStyle=color;c.lineWidth=[238,185,136,88,54,24][i]
   c.stroke(coast)
 }
 c.fillStyle='#05789c';c.fill(coast)
 c.globalCompositeOperation='screen'
 for(let j=0;j<3;j++){
   c.save()
   const n=frac(t*.17+j/3)
   const u=1.093-.092*n
   c.scale(u,u)
   c.globalAlpha=.76*sin(n*PI)
   c.strokeStyle='#dffff1'
   c.lineWidth=2.2+2*n
   c.lineCap='round'
   c.setLineDash([22,6,7,13,15,10,68,24,4,6,18,5,5,19])
   c.lineDashOffset=sin(t*.95+j)*14+j*12
   c.stroke(coast)
   c.restore()
 }
 c.globalCompositeOperation='source-over'
 for(let i=0;i<20;i++){
   const u=frac(i*.618+t*.12)
   c.beginPath()
   c.ellipse((i%2?1:-1)*39+sin(i*12)*6,390+noise(i)*68,3+u*12,1+u*4,0,0,TAU)
   c.strokeStyle='rgba(195,255,240,'+.56*sin(u*PI)+')';c.lineWidth=2;c.stroke()
 }
 // Cool contact shadow of the little dinghy.
 c.fillStyle='#00376555'
 c.beginPath();c.ellipse(111,462,67,25,.45,0,TAU);c.fill()
 for(let i=0;i<25;i++){
    const a=TAU*frac(noise(i)*9+.001*t)
    const x=1190*curve(cos(a)),y=610*curve(sin(a))
    const d=sin(i+t*.75)*.3
    c.fillStyle='#01778b44'
    c.beginPath();c.ellipse(x+13*cos(t+i),y+d*21,32,7,d,0,TAU);c.fill()
 }
 c.restore()
 for(let i=0;i<140;i++){
   const xx=w*noise(i*3)+sin(t*1.2+i)*7,yy=h*(.14+.86*noise(i*3+1))
   const f=pow(max(0,sin(t*(1.45+noise(i))+i*21)),10)
   if(f<.03)continue
   c.globalAlpha=f*.8
   sparkle(c,xx,yy,f*4+1,'#fffad8')
 }
 c.globalAlpha=1
}
export function tint(s:any,plate:HTMLElement,lagoon:HTMLElement,light:HTMLElement,flock:HTMLElement){
 const {night:n,rain:r,dusk:d}=s
 const shade='brightness('+(1-.37*n-.135*r-.06*d)+') saturate('+(1+.18*n+.24*d-.18*r)+')'
 plate.style.filter=shade
 lagoon.style.filter=shade+' hue-rotate('+(d*18+n*24)+'deg)'
 light.style.background='linear-gradient(165deg,rgba(17,21,98,'+n*.74+'),rgba(49,29,98,'+n*.37+')),linear-gradient(135deg,rgba(255,116,25,'+d*.48+'),rgba(185,39,115,'+d*.26+')),rgba(35,73,138,'+r*.32+')'
 flock.style.filter='brightness('+(1-n*.12-r*.06)+') saturate('+(1+.09*d)+')'
}
export function atmosphere(c:C,t:number,w:number,h:number,weather:any,low:boolean){
 const {night,rain,dusk}=weather
 if(night>.025){
   for(let i=0;i<65;i++){
     c.globalAlpha=night*(.68+.27*sin(t*1.4+i))
     sparkle(c,w*noise(i),noise(i*3)*h*.25,1.1+noise(i+2)*2.4,'#ffffd5')
   }
 }
 if(rain>.03){
   c.strokeStyle='#d8fffe';c.lineWidth=1.3;c.lineCap='round'
   for(let j=0;j<3;j++){
     c.globalAlpha=rain*(.14+j*.075)
     c.beginPath()
     for(let i=j;i<min(340,w*h/1920);i+=3){
       const x=frac(noise(i)-t*.13)*w,y=frac(noise(i+55)+t*(1.18+.16*j))*h
       c.moveTo(x,y);c.lineTo(x-2-.7*j,y+9+j*4)
     }
     c.stroke()
   }
 }
 c.globalAlpha=1
}
export function shadows(c:C,dragons,focus:string,time:number){
 for(const a of dragons){
   const r=a.w*.45*(1-.36*unit(a.lift/220))
   c.save();c.translate(a.x,a.y-1);c.scale(r,r*.345)
   const shade=c.createRadialGradient(0,0,.15,0,0,1)
   shade.addColorStop(0,'#382036a1');shade.addColorStop(.68,'#38324968');shade.addColorStop(1,'#32204400')
   c.globalAlpha=1-unit(a.lift/280)*.65;c.fillStyle=shade;c.fillRect(-1,-1,2,2)
   if(a.id===focus){
     c.lineWidth=.037;c.strokeStyle='#fff5b4';c.beginPath();c.arc(0,0,.95,0,TAU);c.stroke()
     c.fillStyle='#ffdb5433';c.fill()
   }
   c.restore()
 }
}
export function extras(c:C,a:any,t:number,action:any,low:boolean,favourite:boolean,crest:boolean){
 if(!a)return
 const {x,y,w}=a
 if(crest){
   c.save()
   c.translate(x-a.dir*w*.32,y-w*.71)
   const r=unit(w/220)*7+8
   c.lineWidth=1.6;c.strokeStyle='#6b3714';c.fillStyle='#ffbf44'
   c.beginPath();c.moveTo(-r,-r);c.lineTo(r,-r);c.quadraticCurveTo(r,r*.64,0,r*1.22)
   c.quadraticCurveTo(-r,r*.64,-r,-r);c.fill();c.stroke()
   c.fillStyle='#225194';c.beginPath();c.arc(0,-r*.08,r*.72,0,TAU);c.fill()
   sparkle(c,0,-r*.08,r*.58,'#fff4a7')
   c.restore()
 }
 if(favourite){
   const ux=x-w*.34*a.dir+(crest?23*a.dir:0),uy=y-w*.66
   sparkle(c,ux,uy,10,'#ffbe1d');sparkle(c,ux,uy,5,'#fffac9')
 }
 if(!action&&!low&&a.pose==='sleep'){
   c.fillStyle='#fff7e1';c.strokeStyle='#234877';c.font='900 15px Georgia';c.lineWidth=3
   for(let i=0;i<2;i++){
     const p=frac(i*.5+t*.51)
     c.globalAlpha=sin(PI*p)
     const dx=x+a.dir*w*.32+sin(p*4)*6,dy=y-w*.46-p*38
     c.strokeText('z',dx,dy);c.fillText('z',dx,dy)
   }
 }
 if(action&&a.id===action.id){
    const colors=action.pose==='play'?['#ff466d','#fff3c2']:['#fff6b1','#ffb334']
    const p=action.age/action.duration
    for(let i=0;i<18;i++){
      const q=low?.6:frac(p*1.3+noise(i))
      const ang=i*2.4,dist=(.35+.21*q)*w
      c.globalAlpha=sin(q*PI)*sin(p*PI)
      sparkle(c,x+cos(ang)*dist,y-w*.35+sin(ang)*dist*.74,w*(.016+.023*noise(i)),colors[i%2])
    }
 }
 c.globalAlpha=1
}
