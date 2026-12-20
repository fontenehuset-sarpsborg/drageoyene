// Sunlit glades, the twin falls and the brass compass at the landing.
// z is depth in world space. A "v" coordinate is the projected ground
// ordinate at 32 degrees. Only feature placement uses that convention.
import * as T from 'three'

type P=T.Vector3
type C=T.Color|string
const {sin,cos,PI,hypot,abs,max,min,pow}=Math
const TAU=PI*2,sp=sin(32*PI/180),cp=cos(32*PI/180)
const v=(x:number,y:number,z:number)=>new T.Vector3(x,y,z)
const g=(x:number,s:number,y=0)=>v(x,y,s/sp)
const cap=(n:number)=>min(1,max(0,n))
const sm=(n:number,a=0,b=1)=>{const t=cap((n-a)/(b-a));return t*t*(3-2*t)}
const lerp=(a:number,b:number,t:number)=>a+(b-a)*t
const paint=new Map<string,T.Color>()
function tint(a:C){
 if(typeof a!=='string')return a
 if(!paint.has(a))paint.set(a,new T.Color('#'+a))
 return paint.get(a)!
}
const mix=(a:C,b:C,t:number)=>tint(a).clone().lerp(tint(b),cap(t))
const gain=(a:C,m:number)=>tint(a).clone().multiplyScalar(m)
const step=(p:P,a:number,d:number,h=0)=>v(p.x+cos(a)*d,p.y+h,p.z+sin(a)*d)
const lift=(p:P,h:number)=>v(p.x,p.y+h,p.z)
const fillet=(x:number,k:number)=>Math.sign(x)*pow(abs(x),k)

export function makeLand(){
 let seed=82359
 const rand=()=>((seed=seed*16807%2147483647)-1)/2147483646
 const r=(a:number,b:number)=>lerp(a,b,rand())
 const pick=<A>(list:A[])=>list[Math.floor(rand()*list.length)]
 const group=new T.Group()
 group.name='The twin falls'
 let vertices:number[]=[],rgb:number[]=[]
 function tri(a:P,b:P,c:P,col:C,co2:C=col,co3:C=col){
   vertices.push(a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z)
   for(const x of [col,co2,co3]){
     const cc=tint(x);rgb.push(cc.r,cc.g,cc.b)
   }
 }
 function close(name:string,cast=true,receive=true,lit=true){
   const geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
   geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
   geo.computeVertexNormals()
   const Mat=lit?T.MeshLambertMaterial:T.MeshBasicMaterial
   const m=new T.Mesh(geo,new Mat({vertexColors:true,side:T.DoubleSide}))
   m.name=name
   m.castShadow=cast
   m.receiveShadow=receive
   group.add(m)
   vertices=[];rgb=[]
 }
 function strip(a:P[],b:P[],ac:C|C[],bc:C|C[]=ac){
   const c=(x:C|C[],i:number)=>Array.isArray(x)?x[i]:x
   for(let j=0;j<a.length;j++){
     const k=(j+1)%a.length
     tri(a[j],a[k],b[j],c(ac,j),c(ac,k),c(bc,j))
     tri(b[j],a[k],b[k],c(bc,j),c(ac,k),c(bc,k))
   }
 }
 function disc(p:P,w:number,d:number,colors:C[],sides=22,distort=0,h=0,angle=0){
   const ring:P[]=[]
   for(let i=0;i<sides;i++){
     const a=i*TAU/sides,q=1+distort*(.59*cos(5*a+.04*p.x)+.25*sin(3*a)+.16*sin(9*a+p.z))
     const x=cos(a)*q*w,z=sin(a)*q*d
     ring.push(v(p.x+x*cos(angle)-z*sin(angle),p.y,p.z+z*cos(angle)+x*sin(angle)))
   }
   let prev:P[]=[]
   for(let k=1;k<colors.length;k++){
     const t=k/(colors.length-1),now=ring.map(a=>a.clone().lerp(p,1-t))
     if(k===1)for(let i=0;i<sides;i++)tri(lift(p,h),now[(i+1)%sides],now[i],colors[0],colors[k],colors[k])
     else strip(prev,now,colors[k-1],colors[k])
     prev=now
   }
 }
 const ledges:{corner:P,wall:P,high:boolean}[]=[]
 // Bevelled columns with individually broken corners.
 function block(p:P,w:number,h:number,d:number,col:C,moss=0,n=7,frayed=.12,angle=r(-.35,.35)){
   const crown=moss?mix('68a135','9ec444',moss):mix(col,'f4d4ad',.16)
   const shade=mix(col,'212856',.77)
   const off=r(-.16,.16)*w,tilt=r(-frayed*.6,frayed*.6),inset=r(.64,.84)
   const top:P[]=[],cap:P[]=[],bevel:P[]=[],base:P[]=[],bot:P[]=[]
   const face:C[]=[],mid:C[]=[],low:C[]=[]
   for(let i=0;i<n;i++){
     const a=TAU*(i+r(-.12,.12))/n,t=r(1-frayed,1+frayed)
     const x=t*(w*cos(a)*cos(angle)-d*sin(a)*sin(angle))
     const z=t*(d*sin(a)*cos(angle)+w*cos(a)*sin(angle))
     const height=p.y+(1+tilt*cos(a))*h
     const at=(s:number,y:number,k=0)=>v(p.x+x*s+off*k,y,p.z+z*s)
     top.push(at(inset,height,1));cap.push(at(.91,height-min(h*.14,w*.12),.9))
     bevel.push(at(1,height-min(h*r(.21,.31),w*.32),.72))
     base.push(at(r(.91,1.16),p.y+h*.18,.2));bot.push(at(.83,p.y))
     face.push(gain(crown,r(.86,1.07)))
     mid.push(gain(col,r(.8,1.11)))
     low.push(mix(col,shade,r(.41,.8)))
   }
   for(let i=0;i<n;i++)tri(v(p.x+off,p.y+h*1.018,p.z),top[(i+1)%n],top[i],crown,face[(i+1)%n],face[i])
   strip(top,cap,face,moss?face:mid)
   strip(cap,bevel,moss?mix(crown,'24663c',.42):mid,mid)
   strip(bevel,base,mid,low);strip(base,bot,low,shade)
   for(let i=0;i<n;i++)if(moss&&w>=24&&h>46&&bevel[i].z>p.z+d*.15){
      ledges.push({corner:top[i],wall:bevel[i],high:p.y> -40})
   }
 }
 // Irregular lobes at the edge of the meadow create bays and headlands.
 const coast=(a:number)=>{
   const wave=1+.021*sin(a*7+2)+.025*cos(a*5-.6)+.018*sin(13*a)+.01*sin(21*a+3)+.006*sin(29*a+1)
   return [638*fillet(cos(a),.89)*wave,351*fillet(sin(a),.89)*wave]
 }
 const beach=(a:number)=>sm(sin(a),.901,.984)
 const routes=[
   [[-348,-202],[-335,-133],[-376,-66],[-346,-7],[-289,50],[-223,104],[-89,170],[0,183]],
   [[345,-207],[343,-150],[375,-87],[337,-21],[251,44],[226,92],[150,153],[0,180]],
   [[-472,97],[-421,164],[-308,168],[-230,122],[-159,37],[-183,-38],[-91,-96],[0,-110]],
   [[467,95],[447,141],[340,172],[258,133],[173,67],[171,-26],[122,-87],[0,-110]],
   [[0,181],[-6,230],[36,296],[6,365]],
   [[-385,232],[-317,265],[-264,255],[-193,270],[-100,246],[-46,201]],
   [[379,202],[330,243],[250,252],[177,284],[70,265],[21,203]],
   [[-44,-109],[17,-61],[-27,28],[9,109],[0,180]]
 ]
 const samples:P[][]=routes.map(route=>new T.CatmullRomCurve3(route.map(([x,y])=>g(x,y))).getSpacedPoints(60))
 function turf(x:number,y:number,t:number):C{
   const sun=.5+.165*sin(.014*x+.043*y)+.129*cos(.031*x-.017*y)+.066*cos(.119*y+.06*x)+.082*sin(.021*y)+.042*sin(.188*x+.192*y)
   let color=mix('63ad49','c2dd54',sun)
   const gulf=hypot(x/188,(y+247)/105)
   color=mix(color,'39985a',1-sm(gulf,.9,1.41))
   const edge=sm(t,.74,1.03)
   color=mix(color,'1f764b',edge*.92)
   let score=0
   for(let i=0;i<samples.length;i++){
     const drag=i<2?1.1:i>4?.72:.96
     for(const q of samples[i]){
       if(abs(q.x-x)>77||abs(q.z-y/sp)>77)continue
       const dst=hypot(q.x-x,q.z-y/sp)
       score=max(score,1-sm(dst+6*sin(.047*x+.084*y)+4*cos(.11*x-.12*y),12*drag,66*drag))
     }
   }
   color=mix(color,'d1cd5b',sm(score,0,.7)*.8)
   color=mix(color,'efd180',sm(score,.32,1)*.89)
   for(const [xx,yy,c] of [[-350,-196,'da7d35'],[350,-196,'25ae93'],[-468,95,'d08565'],[468,95,'7365ae']] as const){
     const rr=hypot((x-xx)/151,(y-yy)/89)
     color=mix(color,c,.9*(1-sm(rr,.72,1.25)))
     color=mix(color,'40334d',.62*(1-sm(rr,.2,.91)))
   }
   return color
 }
 // Densely sampled top, irregular turf lip and warm shelf at the tide line.
 const sandEdge:P[][]=[]
 const slices=300
 let prev:P[]=[],last:C[]=[]
 for(let k=1;k<77;k++){
   const ring:P[]=[],colors:C[]=[]
   for(let i=0;i<slices;i++){
     const a=i*TAU/slices,[x,z]=coast(a),b=beach(a)
     const outer=k-70,t=k<=70?k/70:[1.01,1.037,1.048,1.067,1.081,1.09][outer-1]
     const tide=.68*cos(83*a+1.2)+.32*sin(29*a+2)
     const m=t+(k>70?b*((t-1)*.50+.002*outer*tide):0)
     const dy=outer>0?[-7,-16,-34,-54,-67,-75][outer-1]+b*max(0,cos(5*a))*1.5:0
     ring.push(g(x*m,z*m,dy))
     if(k<=70){
       const grad=turf(x*t,z*t,t)
       colors.push(k<=67?grad:mix(grad,'f1cf78',b*sm(k,67,70)))
     }else{
       const cliff=['4f903b','28613c','827782','605569','43405a','373756'][outer-1]
       const sand=['f6db8e','ffe8a1','fedd92','f2ba72','e49b55','b47153'][outer-1]
       colors.push(gain(mix(cliff,sand,b),1+.07*cos(a*21)+.09*cos(a*62)))
     }
   }
   if(k>=70)sandEdge.push(ring)
   if(k===1)for(let j=0;j<ring.length;j++)tri(g(0,0),ring[(j+1)%slices],ring[j],colors[j])
   else strip(prev,ring,last,colors)
   prev=ring;last=colors
 }
 close('Meadow and shore',false)
 const rocks=['878395','9f8990','6c748f','8e939d','6e728b','7a7e99']
 const limestone=['f8e8b3','f8d685','ffe3a2','f8da9b']
 for(let i=0;i<92;i++){
   const a=(i+r(-.18,.18))*TAU/92
   if(beach(a)>.45)continue
   const [x,z]=coast(a),h=r(66,96)
   const p=g(x*1.025,z*1.025,-74)
   block(p,r(32,57),h,r(43,68),pick(rocks),rand()<.64?r(.24,.94):0)
   if(rand()>.18){
     const q=step(p,a,r(24,43))
     block(q,28,h*r(.4,.72),34,pick(rocks))
     const s=step(q,a,r(14,34))
     block(s,16,r(12,27),18,'686f86')
   }
 }
 // Weathered pavers set flush with the ground.
 for(let i=0;i<samples.length;i++){
   const path=samples[i]
   for(let k=1;k<path.length-1;k+=pick([3,4,5,7])){
     const p=path[k],a=path[k+1].clone().sub(p)
     if(hypot(p.x,p.z-180/sp)<110||hypot(p.x,p.z+216/sp)<170||p.z>335/sp)continue
     if(rand()>.28)block(step(p,rand()*TAU,r(2,9),-.38),r(14,25),r(1.6,3.2),r(10,15),pick(limestone),0,7,.12,-Math.atan2(a.x,a.z))
     if(rand()>.25)block(step(p,rand()*TAU,r(17,30),-.31),r(5,13),r(1.4,2.4),r(3,11),pick(limestone),0,6)
   }
 }
 const hub=g(0,180)
 disc(lift(hub,.73),119,119,['edbb66','e3ab57','c8984c'],36)
 disc(lift(hub,1),110,110,['ffe5a8','ffdd8f','efd28a'],36)
 for(let j=0;j<24;j++){
   const a=j*TAU/24,b=a+.239
   const p=lift(hub,1.6)
   const outer=118+sin(j*2)*3
   const c=pick(limestone)
   tri(step(p,a,outer),step(p,b,98),step(p,b,outer),c)
   tri(step(p,a,outer),step(p,a,98),step(p,b,98),c)
 }
 for(let i=0;i<8;i++){
   const a=i*TAU/8,p=lift(hub,1.91),e=step(p,a,i%2?64:88)
   tri(e,step(p,a-.39,30),p,'dea653')
   tri(e,p,step(p,a+.39,30),'f1ba60')
 }
 close('Stone tide line and paths')
 // Landlocked lagoon. The turquoise shallows follow an irregular rim.
 const lake=g(0,-254)
 const width=171,depth=179
 disc(lift(lake,.6),width+14,depth+19,['5a8250','5a8250','fff0b1'],62,.076)
 disc(lift(lake,1.2),width+4,depth+5,['245684','257380','249a98','3cafa2','a3e4ac','d8efa7'],62,.076)
 close('Lakeshore',false)
 disc(lift(lake,1.42),width,depth,['266695','0085a1','0baab6','1ebdc1','42decb','7defcf','a9f5d9'],62,.076)
 for(let i=0;i<26;i++){
   const a=r(.2,2.98),radius=r(.22,.86)
   const p=g(cos(a)*radius*width,-254+depth*sp*radius*sin(a),1.6)
   disc(p,r(4,20),r(.5,1.65),[pick(['84efd9','67ece9','d0ffee']),'77f8db'],9)
 }
 close('Glacial pool',false,false,false)
 // A stone spine rising out of the rear shore. Leave the cascades clear.
 const alpine=['517488','427780','527683','597289','697793']
 for(let i=0;i<25;i++){
   const a=i*TAU/25,p=g((204+13*sin(a*4))*cos(a),-321+33*sin(a),-14)
   if(abs(p.x)<91&&sin(a)>0)continue
   const h=r(48,109)+62*(1-abs(p.x)/210)+25*(-cos(a*4))
   block(p,r(29,58),h,r(37,73),pick(alpine),r(.03,1),7)
 }
 block(g(0,-338,-10),148,186,101,'557687',.92,9,.05)
 for(const [x,z,h,w,d] of [[-15,-339,198,78,57],[-104,-334,226,57,49],[117,-331,202,76,52],[68,-326,148,55,52],[-185,-282,120,58,48],[184,-280,100,62,44],[-98,-264,122,40,52],[104,-272,129,37,62],[-91,-239,54,30,45],[117,-228,75,46,50]]){
   block(g(x,z),w,h,d,pick(alpine),.84,7,.092)
 }
 block(g(0,-286),81,99,66,'3a6a79',0,7,.022)
 for(let i=0;i<30;i++){
   const a=.025+i*.107,p=g(cos(a)*174,-254+sin(a)*95)
   if(p.z>-185/sp&&abs(p.x)<72)continue
   if(rand()>.69)continue
   block(p,r(8,24),r(6,19),r(11,27),pick(alpine),rand()>.6?.67:0)
 }
 close('Emerald ridge')
 // Curled sheets of water. The middle shelf receives the upper stream.
 function cascade(top:number,foot:number,y1:number,y2:number,first:number,last:number){
   const stages=26,columns=28
   const rows:P[][]=[],water:C[][]=[]
   for(let k=0;k<=stages;k++){
     const t=k/stages,line:P[]=[],colors:C[]=[]
     const height=lerp(y1,y2,t*.66+t*t*.34),project=lerp(top,foot,t)
     const span=lerp(first,last,sm(t,.05,1))
     for(let j=0;j<=columns;j++){
       const u=j/columns
       const foam=max(1-sm(t,.02,.18),sm(t,.77,.99)*.9,1-sm(min(1-u,u),0,.04))
       const wave=.12*sin(u*42+sin(t))+ .055*sin(u*33-.7*t)+.07*cos(82*u+t)
       const ripple=clampWave(u,t)
       const x=span*(u-.5)+2*sin(t*4+u*3)
       const h=height+wave*9-ripple*.35
       const p=v(x,h,(project+h*cp)/sp+ripple)
       const base=mix('0848a0','35f3d3',.29+wave*1.6+.31*t+.12*cos(30*u))
       const color=mix(base,'edfffc',foam)
       line.push(p);colors.push(color)
       if(j>0&&k>0){
         const a=rows[k-1],ac=water[k-1]
         tri(a[j-1],a[j],line[j],ac[j-1],ac[j],color)
         tri(a[j-1],line[j],line[j-1],ac[j-1],color,colors[j-1])
       }
     }
     rows.push(line);water.push(colors)
   }
   // Slim filaments of spray catch the light over the main sheet.
   for(let j=0;j<25;j++){
     const u=r(-.487,.487)
     const tint=pick(['92ffff','26d3e3','e6ffff','55ffbd'])
     const lo=r(.03,.7),hi=min(.99,lo+r(.11,.52))
     const half=r(.4,1.6)
     const along=(t:number,d:number)=>{
       const h=lerp(y1,y2,t*.66+t*t*.34)
       return v(lerp(first,last,sm(t,.05,1))*u+d+2*sin(t*4+u*3+1.5),h,(lerp(top,foot,t)+h*cp)/sp+4.8)
     }
     const mid=lerp(lo,hi,.35),a=along(mid,-half),b=along(mid,half)
     tri(along(lo,0),a,b,tint);tri(a,b,along(hi,0),tint)
   }
 }
 const clampWave=(u:number,t:number)=>.43*cos(53*u+t)+.75*sin(27*u-t)
 function sheet(y:number,top:number,base:number,w1:number,w2:number){
   const line=(a:number,b:number,t:number,col:C)=>{
     const first=g(a*w1,top+y*cp,y),last=g(a*w2,base+y*cp,y)
     const second=g(b*w1,top+y*cp,y),end=g(b*w2,base+y*cp,y)
     const hi=mix(col,'eafffd',t)
     tri(first,last,second,col,hi,col);tri(second,last,end,col,hi,hi)
   }
   for(let i=0;i<23;i++)line(i/23-.5,(i+1)/23-.5,r(.68,1),pick(['39def7','02b4d6','209fd4']))
 }
 sheet(205,-481,-430,49,77)
 cascade(-432,-350,205,106,76,94)
 sheet(111,-357,-330,91,106)
 cascade(-332,-246,110,4,106,136)
 close('Twin cataracts',false,false,false)
 // Round-topped geometry shared by flower heads, foam, fruit and leafy crowns.
 function bud(p:P,w:number,h:number,d:number,col:C,n=7,k=4,fog=.3){
   let prev:P[]=[],last:C[]=[]
   const a0=rand()*TAU
   for(let j=0;j<=k;j++){
     const a=(j/k-.5)*PI,dy=sin(a),rr=cos(a),row:P[]=[],colors:C[]=[]
     for(let i=0;i<n;i++){
       const t=i*TAU/n+a0+.13*(j%2)
       const x=cos(t)*rr,z=sin(t)*rr
       row.push(v(p.x+x*w,p.y+dy*h,p.z+z*d))
       colors.push(mix(col,'003956',fog*(1-dy)*.65))
     }
     if(j)strip(row,prev,colors,last)
     prev=row;last=colors
   }
 }
 for(const [yy,h,span] of [[-350,112,51],[-246,5,77]]){
   const z=yy+h*cp
   for(let k=0;k<6;k++){
     const a=r(-3,3),w=span*r(.84,1.14)
     disc(g(a,z+2.9*k,h),w,9.8,['acffff','9dfff6','defffa'],24,.23)
   }
   for(let j=0;j<66;j++){
     const x=r(-1,1),m=r(2,10)
     const p=g(x*span+r(-8,8),z+2+rand()*7,h+r(0,12)*(.8+.5*cos(5*x)))
     bud(p,m*1.3,m,m,pick(['affff9','edffff','dafffa']),6,3,.09)
   }
 }
 close('Spray',false,false,false)
 // Leaves with an arched midrib and two distinct light-facing planes.
 function blade(root:P,a:number,len:number,w:number,h:number,sag:number,col:C,points=4){
   const dark=mix(col,'005341',.44)
   const tip=mix(col,'c4e34b',.26)
   let b=root,l=root,m=root
   for(let i=1;i<=points;i++){
     const t=i/points,y=h*t+sag*(sin(t*PI))
     const c=step(root,a,len*t,y)
     const thick=w*pow(sin(PI*t),.66)
     const n=lift(c,thick*.38)
     const p=step(c,a+PI/2,thick,-thick*.05),q=step(c,a-PI/2,thick)
     const k=mix(dark,tip,t)
     tri(l,p,b,k);tri(p,n,b,k,tip,col)
     tri(m,b,q,dark,col,k);tri(q,b,n,k,col,tip)
     l=p;b=n;m=q
   }
 }
 const leaf=['86cc31','5aaf32','6bc73f','56b950','b7d43d','22ad72']
 const berries=['ffcc18','ff8646','fc6062','fffad9','f9d259']
 function fern(p:P,u:number,flower=false){
   const col=pick(leaf),n=flower?6:8,angle=rand()*TAU
   for(let i=0;i<n;i++){
     const h=r(.36,1.38)*u
     blade(p,angle+TAU*i/n,r(.36,1.05)*u,u*.21,h,u*.18,col,3)
   }
   if(flower){
     const c=lift(p,u*1.16),crown=pick(berries)
     for(let i=0;i<5;i++)bud(step(c,i*TAU/5,u*.24),u*.22,u*.13,u*.22,crown,5,3,.09)
     bud(lift(c,u*.15),u*.16,u*.14,u*.16,'ffce16',5,3,.08)
   }
 }
 function bush(p:P,size:number,col:C){
   for(let k=0;k<6;k++){
     const a=k*1.28,w=size*r(.38,.72)
     bud(step(p,a,k?size*.6:0,k?size*.3:size*.67),w,w*.96,w,gain(col,r(.77,1.36)),7,4,.47)
   }
   for(let k=0;k<4;k++)blade(lift(p,size*.65),k*1.7+rand(),size*.75,size*.25,size*.52,size*.21,'84c739')
 }
 function trunk(p:P,h:number,w:number,lean:number){
   let b:P[]=[]
   for(let j=0;j<=9;j++){
     const t=j/9,at=v(p.x+lean*t*(1.7-.7*t),p.y+h*t,p.z+sin(t*3)*w*.54)
     const top:P[]=[]
     for(let i=0;i<8;i++)top.push(step(at,i*TAU/8,w*(.77+.4*(1-t)+.28*Math.exp(-12*t))))
     if(j){
       const edge=top.map(k=>step(k,Math.atan2(k.z-at.z,k.x-at.x),.17*w,-.025*h))
       strip(top,edge,'ae7140','e6a25c');strip(edge,b,'8d4d33','b97b43')
     }
     b=top
   }
   return v(p.x+lean,p.y+h,p.z)
 }
 function palm(p:P,h:number,lean:number){
   const crown=trunk(p,h,h*.068,lean)
   for(let i=0;i<13;i++){
     const a=rand()*.52+i*TAU/7
     const len=h*(i<7?r(.58,.81):r(.43,.62))
     const drop=h*(i<7?r(-.38,-.19):r(.02,.29))
     const col=pick(i<7?['188858','207e4c','219555']:['3ba549','5dbd33','80cc27'])
     blade(crown,a,len,h*.159,drop,h*.198,col,7)
   }
   for(let i=0;i<4;i++)bud(step(crown,i*1.6,h*.113,-h*.066),h*.084,h*.11,h*.085,'b8702b')
 }
 function fir(p:P,h:number,c:C){
   const trunkTop=trunk(p,h*.42,h*.065,h*.027)
   const angle=rand()*TAU
   for(let j=0;j<4;j++){
     const top:P[]=[],a:P[]=[],b:P[]=[],under:P[]=[]
     const y=h*(.19+j*.17),w=h*(.31-j*.044)
     const shade=mix(c,'1c4455',.83),highlight=mix(c,'b4de48',j*.105)
     const base=v(trunkTop.x,p.y+y,p.z)
     for(let i=0;i<16;i++){
       const ang=angle+TAU*(i+j*.68)/16
       const d=i%2?1:.73
       b.push(step(base,ang,d*w,-d*.2*w))
       under.push(step(base,ang,.16*w,-.12*w))
       a.push(step(base,ang,w*(i%2?.77:.71),w*.26))
       top.push(lift(base,w*1.85))
     }
     strip(top,a,highlight,c);strip(a,b,c,shade);strip(b,under,shade)
   }
 }
 const pines=['0b8970','219873','128266','3caa6c','37b877','49a46a']
 // Rear forest is broken into small silhouettes to let the archways read.
 for(const side of [-1,1]){
   for(const [x,y,h] of [[270,-299,125],[328,-289,78],[383,-290,120],[415,-269,79],[483,-228,103],[539,-182,130],[503,-203,73],[583,-117,73],[615,-13,85],[113,-305,92],[158,-300,113],[200,-267,72]]){
     fir(g((x+r(-6,6))*side,y),h*r(.79,1.09),pick(pines))
   }
   fir(g(side*148,-303,112),86,pick(pines))
   fir(g(side*97,-342,202),62,pick(pines))
   fir(g(side*66,-334,180),43,pick(pines))
   for(let i=0;i<27;i++){
     const a=1.62+i*.092
     const [x,z]=coast(a)
     if(abs(x)<116||z> -143&&z< -28||z>253&&abs(x)<438)continue
     const m=r(.89,.99)
     bush(g(abs(x)*side*m,z*m),r(16,33),pick(['0b9980','43a847','55b933','1a825c']))
   }
   for(const [x,z,h,k] of [[578,109,105,49],[610,56,92,30],[519,194,88,31],[351,312,61,25],[334,315,42,-8]]){
     palm(g(x*side,z),h*r(.92,1.12),k*side)
   }
 }
 close('Palm and pine woodland')
 // Grass crowns and broad flowering tufts frame each path.
 for(let i=0;i<210;i++){
   const a=i*TAU/210,[x,z]=coast(a),t=r(.936,.98)
   if(abs(x)<104&&z>0||abs(x)>500&&z>-133&&z<-34||z>274&&abs(x)<428)continue
   fern(g(x*t,z*t),r(7,20),rand()>.83)
 }
 function skip(x:number,y:number){
   return abs(x)<154&&y<-171||abs(x)>478&&y>-138&&y<-42||
     hypot(x,(y-180)/sp)<119||abs(x)<89&&y>312
 }
 for(let i=0;i<360;i++){
   const path=pick(samples),j=Math.floor(r(1,59))
   const p=path[j],a=p.clone().sub(path[j-1])
   const pos=step(p,Math.atan2(a.z,a.x)+pick([-1,1])*PI/2,r(38,84))
   if(skip(pos.x,pos.z*sp))continue
   const amp=r(3,10)
   for(let k=0;k<pick([1,2,4]);k++)fern(step(pos,rand()*TAU,r(1,18)),amp*r(.55,1.32),rand()<.27)
 }
 for(let i=0;i<1750;i++){
   const [x,z]=coast(rand()*TAU),k=Math.sqrt(rand())*.983
   const px=x*k,pz=z*k
   if(skip(px,pz))continue
   const p=g(px,pz,.35)
   for(let n=0;n<4;n++){
      const w=r(1,4.7)
      const q=step(p,rand()*TAU,r(1,17))
      const base=turf(q.x,q.z*sp,k)
      tri(q,step(q,.88,w),step(q,.25,w*2),gain(base,r(.78,1.18)))
   }
 }
 for(let i=0;i<55;i++){
    const a=rand()*TAU,p=step(lake,a,169+r(-.4,.7)*12)
    if(p.z*sp< -286)continue
    fern(p,r(10,26),rand()>.83)
    if(i%5===0)bush(p,17,'26975c')
 }
 close('Wildflowers and grass')
 seed=192571
 // The head of the river. An ancient navigation ring crowns the spring.
 {
   const anchor=g(0,-272,251)
   const ring=(radius:number,depth:number,offset:number,c:string,inner:string,start:number,end:number)=>{
     const sides=48
     const at=(a:number,ring:number)=>{
       const d=radius+depth*cos(ring)
       return v(anchor.x+d*cos(a),anchor.y+d*sin(a),anchor.z+offset+depth*sin(ring))
     }
     for(let i=0;i<sides;i++){
       const a=lerp(start,end,i/sides),b=lerp(start,end,(i+1)/sides)
       for(let j=0;j<8;j++){
         const d=j*TAU/8,e=(j+1)*TAU/8,tone=j<2?c:inner
         tri(at(a,d),at(b,d),at(a,e),tone)
         tri(at(a,e),at(b,d),at(b,e),tone)
       }
     }
   }
   for(const s of [-1,1]){
     const x=59*s
     block(g(x,-278,138),24,64,25,'325671',0,7,.025)
     for(const [y,w,h] of [[190,22,27],[212,19,9],[216,14,28],[239,15,9],[244,18,8]]){
       block(g(x,-272,y),w,h,w,h>12?'276172':'efac33',0,8,.019)
     }
     block(g(114*s,-287,98),43,73,42,'517b80',.48,7,.09)
     for(const [x0,y0,w,h] of [[127,164,12,36],[98,158,10,31],[137,96,16,43],[159,99,13,33],[172,94,8,20]]){
       const x1=x0*s
       const p=g(x1,-282,y0)
       const hi=lift(p,h),tip=step(hi,s>0?0:PI,h*.19)
       for(let j=0;j<6;j++){
         const a=j*TAU/6,b=(j+1)*TAU/6
         const q=step(p,a,w,h*.66),t=step(p,b,w,h*.66)
         tri(q,t,step(p,a,w*.68),j%2?'2edac2':'25b3be')
         tri(t,step(p,b,w*.68),step(p,a,w*.68),j%2?'168c9e':'156493')
         tri(t,q,tip,j%2?'91fff1':'c1fff5')
       }
     }
   }
   const end=PI+.1
   ring(61,13,0,'efb143','945529',-.1,end)
   ring(62,10,5,'226486','17345f',-.1,end)
   ring(71,4,10,'ffdc71','f3a32e',-.1,end)
   ring(52,4,10,'ffdc71','ed922c',-.1,end)
   for(let i=0;i<=10;i++){
     const a=i*PI/10
     bud(v(anchor.x+61*cos(a),anchor.y+61*sin(a),anchor.z+16),3.6,3.6,3.6,'ffce45',7,4,.08)
   }
   function jewel(p:P,w:number,h:number,d:number,c:string,color:string){
      for(let i=0;i<4;i++){
        const a=i*PI/2,b=(i+1)*PI/2
        const q=v(p.x+w*cos(a),p.y+h*sin(a),p.z)
        const r=v(p.x+w*cos(b),p.y+h*sin(b),p.z)
        const hi=v(p.x-w*.16,p.y+h*.13,p.z+d)
        tri(q,r,hi,i%2?c:color)
      }
   }
   jewel(v(0,anchor.y+61,anchor.z+17),15,28,5,'fdd469','ffd04d')
   jewel(v(0,anchor.y+61,anchor.z+24),8,17,3,'85ffdb','03b9d2')
   jewel(v(0,anchor.y+6,anchor.z+16),28,39,5,'ffdd6b','eda531')
   jewel(v(0,anchor.y+6,anchor.z+23),20,31,9,'25e2ef','08aede')
   jewel(v(-3,anchor.y+13,anchor.z+34),5,11,3,'ebffff','a1fbec')
 }
 close('Compass spring')
 // Clipped trails of ivy drooping over the corners of the basalt.
 for(const {corner,wall,high} of ledges){
   if(!high&&rand()<.67||high&&rand()<.17)continue
   if(abs(wall.x)<48&&high)continue
   const count=3+Math.floor(rand()*6)
   const start=v(wall.x,corner.y,wall.z+2)
   const shift=r(-3,3)
   const hue=pick(['4c9b44','469c38','317c47','67bd3e'])
   for(let i=0;i<count;i++){
     const taper=1-i/count*.54
     const a=i%2?0:PI
     const p=step(start,PI/2,i*.88,-i*6+r(-2,2))
     p.x+=3*cos(.76*i)+i*shift
     bud(p,6*taper,7*taper,6*taper,hue,5,3,.48)
     blade(p,a+.61,15*taper,5.2*taper,-8,-2,mix(hue,'accf37',rand()*.53),3)
     if(i===0)fern(p,r(8,16),rand()>.79)
     else if(rand()>.82)bud(step(p,PI/2,6),2.8,3.5,3.4,pick(berries))
   }
 }
 // Dwarf flowers, low shrubs and slabs break up the straight cuts in the ridge.
 for(const [x,y,z,k] of [[-126,223,-319,22],[-108,223,-312,16],[-145,121,-270,18],[-86,124,-257,17],[127,200,-314,14],[139,199,-324,24],[89,127,-268,19],[111,125,-257,13],[167,97,-271,17],[-102,56,-226,12]]){
    bush(g(x,z,y),k,pick(['1b9c64','519d2c','52bf5c','08af82']))
 }
 for(const s of [-1,1]){
   for(let i=0;i<12;i++){
     const p=g(s*r(104,182),r(-268,-212))
     block(p,r(9,28),r(7,26),r(11,24),pick(alpine),rand()>.57?r(.3,.95):0)
   }
   for(const [x,y,d] of [[116,-207,12],[91,-220,7],[141,-233,8],[99,-180,10],[78,-180,7]]){
     const p=g(s*x,y,2.3)
     disc(p,d,d,['96e137','61c845'],9,.12,1)
     if(d>10)for(let i=0;i<7;i++)bud(step(p,i*.93,5,3),3,5,3,i%2?'ff5e7f':'ffb9d4',5,3,.08)
   }
 }
 close('Ridge and island vines')
 // Sample the actual broken-sand surface for colored shells, fans and coral.
 // Local tangent vectors keep small details flush with the beach slope.
 seed=43514
 const shore=(i:number,j:number)=>{
   const n=Math.floor(i),m=Math.min(5,Math.floor(j))
   const at=(q:number)=>sandEdge[q][n].clone().lerp(sandEdge[q][n+1],i-n)
   return at(m).lerp(at(m+1),j-m)
 }
 const margin=(t:number)=>t<75?t+1.62:t-1.62
 for(let i=0;i<310;i++){
    const a=margin(r(65,86)),j=r(.08,5.99),q=shore(a,j)
    if(abs(q.x)<54||abs(q.x)>237)continue
    const flank=shore(a+.2,j).sub(q).normalize()
    const slope=shore(a,j+.01).sub(q).normalize()
    const p=lift(q,.74)
    const len=r(1,5)
    const c=pick(['b96d38','ffe6ac','fff3b2','ffeba8','d89760'])
    const t=p.clone().addScaledVector(slope,r(.3,2.7))
    const l=t.clone().addScaledVector(flank,len)
    const u=t.clone().addScaledVector(flank,-len)
    tri(p,l,u,c)
    tri(l,t.clone().addScaledVector(slope,lerp(.6,1.4,rand())),u,c)
    if(rand()<.13)bud(p,len,1+r(.3,1.9),len*.86,pick(['ef9c50','ffc36a','fff1a0','ffe5b9']),6,3,.29)
 }
 for(const [a,j,w] of [[65,3.8,16],[66.1,5.4,12],[68,1.6,9],[84,4.9,19],[85,3.8,31],[82.9,5.5,13],[80,2.2,9],[67,3.9,5],[66.4,5.6,6],[70,4,5]]){
   const p=shore(a,j)
   block(lift(p,-w*.59),w,w*r(1.22,1.62),w*1.2,pick(['d29772','dbb283','aca299','e7c698']),0,8,.17)
 }
 function starfish(i:number,j:number,w:number,col:C,fan=false){
    const p=lift(shore(i,j),3.4)
    const along=shore(i+.05,j).sub(shore(i,j)).normalize()
    const up=shore(i,j+.05).sub(shore(i,j)).normalize()
    const q=lift(step(p,PI/2,2),1.6)
    const at=(a:number,radius:number)=>p.clone().addScaledVector(along,w*cos(a)*radius).addScaledVector(up,w*sin(a)*radius)
    const base=fan?-2.7:r(-.23,1.81)
    for(let k=0;k<10;k++){
       const a=base+k*(fan?.23:TAU/10),b=a+(fan?.23:TAU/10)
       const t=at(a,k%2?1:fan?.85:.43),u=at(b,k%2?fan?.85:.43:1)
       tri(q,t,u,col,gain(col,k%2?1.41:1),gain(col,k%2?.65:1))
       if(k%2)bud(q.clone().lerp(t,.6),w*.09,w*.1,w*.1,'ffdf85',5,3,.13)
    }
    bud(q,w*.16,w*.12,w*.16,'ffd046',6,3,.17)
 }
 starfish(67.1,2.95,15,'ed4d21')
 starfish(81.8,2.4,13,'fb6328')
 starfish(80.4,3.2,11,'ffaf91',true)
 starfish(69.3,1.58,12,'ff9e8a',true)
 starfish(78.9,.93,9,'d77446',true)
 starfish(83.8,1.31,12,'fab1dc',true)
 for(const side of [-1,1]){
   for(const [x,z,k] of [[572,-127,21],[586,-112,33],[605,-83,41],[570,-43,18],[608,-36,24],[553,-124,19],[566,-17,27]]){
      bush(g(side*x,z),k,pick(['129872','4eaf4d','299161','148053']))
   }
   for(const [x,z,h] of [[531,-84,77],[575,-113,105],[553,-94,134],[588,-46,72]]){
     if(side<0&&x===553)palm(g(-x,z),h,-41)
     else fir(g(side*x,z),h,pick(pines))
   }
   for(let n=0;n<21;n++){
     const p=g(side*r(486,566),r(-75,-11))
     fern(p,r(7,23),n%2===0)
   }
   for(const [x,z,n] of [[218,343,18],[255,336,22],[420,298,26],[498,196,29],[570,39,31]]){
      const p=g(x*side,z)
      if(x===218||x===255){
         fern(p,n,true);fern(step(p,1,n),n*.68)
      }else bush(p,n,pick(['108f6e','45af49','369045','087c64']))
   }
 }
 close('Starfish beach and coastal trees')
 return group
}
