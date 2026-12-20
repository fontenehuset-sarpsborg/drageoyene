// Volcanic coast, a beach trail and a pocket of tropical woodland.
// All color variation is baked into the static geometry at construction time.
import * as T from 'three'

type Point=T.Vector3
type Paint=string|T.Color
const {sin,cos,PI}=Math
const tau=PI*2
const v=(x:number,y:number,z:number)=>new T.Vector3(x,y,z)
const palette=new Map<string,T.Color>()
function tint(c:Paint){
  if(typeof c!=='string')return c
  let color=palette.get(c)
  if(!color){color=new T.Color(c);palette.set(c,color)}
  return color
}
const mix=(a:Paint,b:Paint,t:number)=>tint(a).clone().lerp(tint(b),T.MathUtils.clamp(t,0,1))
const smooth=T.MathUtils.smoothstep
const step=(a:Point,angle:number,distance:number,h=0)=>v(a.x+cos(angle)*distance,a.y+h,a.z+sin(angle)*distance)

export function makeIsle(village=false):T.Group{
  const island=new T.Group()
  island.name='Sunrise Cay'
  let seed=29427
  function rand(){return (seed=seed*16807%2147483647)/2147483647}
  const range=(a:number,b:number)=>a+(b-a)*rand()
  const pos:number[]=[],colors:number[]=[]
  const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  const tri=(a:Point,b:Point,c:Point,x:Paint,y:Paint=x,z:Paint=x)=>{
    pos.push(a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z)
    for(const paint of [x,y,z]){
      const color=tint(paint)
      colors.push(Math.round(255*color.r),Math.round(255*color.g),Math.round(255*color.b))
    }
  }
  function bake(name:string,shadows:boolean){
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
    // The painted RGB ramp needs only three bytes per vertex.
    geo.setAttribute('color',new T.Uint8BufferAttribute(colors,3,true))
    geo.computeVertexNormals()
    const mesh=new T.Mesh(geo,mat)
    mesh.castShadow=shadows
    mesh.receiveShadow=true
    mesh.name=name
    island.add(mesh)
    pos.length=colors.length=0
  }
  function strip(top:Point[],base:Point[],light:Paint[],shade:Paint[]){
    for(let i=0;i<top.length;i++){
      const j=(i+1)%top.length
      tri(top[i],top[j],base[i],light[i],light[j],shade[i])
      tri(base[i],top[j],base[j],shade[i],light[j],shade[j])
    }
  }
  // A continuous horizon line joins distinct bands of grass, soil and wet sand.
  const beach=(a:number)=>smooth(cos(a-1.33),.862,.968)
  function coast(a:number,r:number,y:number){
    const noise=1+.035*sin(a*5+.2)+.023*cos(a*9)+.012*cos(a*14-1)+.009*sin(a*21)
    return v(5.47*r*cos(a)*noise,y,3.89*r*sin(a)*noise)
  }
  const palms=[
    [-4.31,-1.08,2.07,-.54],[-3.82,-1.81,1.18,-.08],[4.43,-.44,1.58,.55],
  ]
  const bands=[.1,.2,.3,.4,.5,.6,.7,.78,.84,.878,.9,.915,.932,.964,1.01,1.07,1.1]
  const slopes=[-.021,-.07,-.18,-.37,-.55,-.704,-.94]
  const surfY=(r:number)=>{
    let i=10
    while(i<15&&bands[i+1]<r)i++
    return T.MathUtils.lerp(slopes[i-10],slopes[i-9],(r-bands[i])/(bands[i+1]-bands[i]))
  }
  let prev:Point[]=[],last:T.Color[]=[]
  for(const [k,r] of bands.entries()){
    const ring:Point[]=[],tone:T.Color[]=[]
    for(let i=0;i<76;i++){
      const a=tau*i/76,shore=beach(a)
      const p=coast(a,r+shore*(r-.90)*.37*(k>=10?1:0),k<10?0:slopes[k-10])
      const dapple=.17*sin(p.x*3+p.z*3)+.09*sin(6*p.z-2*p.x)+.14*cos(3*p.x)+range(-.06,.06)
      let c=mix('#43a640','#bce142',.43+dapple*smooth(r,.18,.65))
      const grass=mix(c,'#06623b',smooth(r,.66,.91)*(.94-.38*shore))
      if(k<11)c=grass
      else if(k===11)c=mix('#347839','#85b33a',shore)
      else c=mix('#706563',['#fbda82','#ffe69e','#ffe195','#efb66e','#b47058'][k-12],.64+shore*.36)
      // Local occlusion remains visible with shadow maps off.
      if(k<10){
        for(const [x,z,h] of palms){
          const d=Math.hypot(p.x-x-.22,p.z-z+.2)
          c=mix(c,'#195a34',.76*(1-smooth(d,0,h*.68)))
        }
        if(!village)c=mix(c,'#31632b',.72*(1-smooth(Math.hypot(p.x-2,p.z+.78),1.42,2.12)))
        c=mix(c,'#0c523a',.41*smooth(r+sin(20*a)*.041,.62,.89))
        if(!village)c=mix(c,'#bec844',.7*(1-smooth(Math.abs(p.x-1.53-.31*sin((p.z-.98)*2.2-.74)),.24,.74))*smooth(p.z,.18,1))
      }
      ring.push(p);tone.push(c)
    }
    if(k===0)for(let i=0;i<ring.length;i++){
      const j=(i+1)%ring.length
      tri(v(0,0,0),ring[j],ring[i],'#88c53e',tone[j],tone[i])
    }
    else strip(prev,ring,last,tone)
    prev=ring;last=tone
  }
  bake('Meadow and beach',false)

  // A bevelled prism with differing crown and base footprints.
  function stone(p:Point,w:number,h:number,d:number,c:Paint,n=6,angle=0,rock=true){
    const top:Point[]=[],side:Point[]=[],bottom:Point[]=[]
    const pale:T.Color[]=[],mid:T.Color[]=[],low:T.Color[]=[]
    const moss=rock&&p.y<-.84&&h>.88&&sin(p.x*3+p.z*3)>.28
    const roof=moss?tint('#9fcb3e'):rock?mix(c,'#ffdfab',.27):tint(c)
    const shade=rock?mix(c,'#252d50',.7):mix(c,'#724f42',.18)
    const shift=range(-.15,.15),slope=range(-.06,.06)
    for(let i=0;i<n;i++){
      const a=(i+range(-.11,.11))*tau/n,f=range(.87,1.09)
      const x=w*cos(a)*f,z=d*sin(a)*f
      const xx=x*cos(angle)-z*sin(angle),zz=x*sin(angle)+z*cos(angle)
      const bevel=rock?range(.52,.83):.86
      const height=p.y+h*(1+slope*cos(a))
      top.push(v(p.x+xx*bevel+w*shift,height,p.z+zz*bevel))
      side.push(v(p.x+xx,p.y+h*range(.59,.83),p.z+zz))
      bottom.push(v(p.x+xx*1.03-w*shift,p.y,p.z+zz*1.03))
      pale.push(mix(roof,c,range(.12,.43)));mid.push(mix(c,shade,range(0,.21)));low.push(shade)
    }
    for(let i=0;i<n;i++)tri(v(p.x,p.y+h*1.03,p.z),top[(i+1)%n],top[i],roof)
    strip(top,side,pale,mid);strip(side,bottom,mid,low)
  }
  const colorsRock=['#979391','#666e92','#8b8c9e','#aa8e83','#727693','#9d9699']
  for(let i=0;i<56;i++){
    const a=tau*(i+range(-.17,.17))/56
    if(beach(a)>.5)continue
    const c=colorsRock[Math.floor(rand()*colorsRock.length)]
    const p=coast(a,range(.926,.993),-.916)
    const h=range(.62,1.01)+.1*sin(a*7+.5)+Math.max(0,-sin(a))**2*(.43+.27*sin(a*12))
    stone(p,range(.29,.52),h,range(.32,.56),c,7,a)
    if(rand()>.14)stone(step(p,a,.39),.32,range(.33,.75),.29,mix(c,'#585879',.45),6,a)
    if(rand()>.35)stone(step(p,a,.74),.22,range(.25,.48),.2,'#788499',5,a)
  }
  // Pale stone path winding from the shore to the doorway.
  if(!village)for(let n=0;n<7;n++){
    const z=.98+n*.39,x=1.53+.31*sin(n*.86-.74)
    stone(v(x,-.037,z),range(.3,.43),range(.068,.097),range(.17,.225),
      mix('#e5bb78','#fff3b6',rand()*.54),7,range(-.26,.26),false)
    if(n%2===0)stone(v(x-.5,-.022,z+.08),.116,.069,.091,'#ecc782',5,0,false)
  }
  if(village){
    // Three worn paths emerge at the doorsteps and meet the beach.
    const path=(x:number,z:number,r:number,i:number)=>{
      stone(v(x,-.029,z),r,range(.047,.069),r*.57,
        mix('#dbaa64','#ffe3a4',range(.26,.96)),7,range(-.39,.39),false)
      if(i%3===0)stone(v(x+r+.09,-.019,z+.06),.07,.056,.055,'#ffe292',5,0,false)
    }
    for(let k=0;k<14;k++){
      const z=-1.26+k*.354
      path(.11*sin(k*1.42)+.38+.46*Math.tanh(z*2-3.72)+.50*Math.max(0,z-2.22),z,.245+rand()*.11,k)
    }
    for(const side of [-1,1])for(let k=0;k<6;k++){
      path(side*(2.48-.37*k),-.45+k*.23+.22*sin(.87*k),range(.17,.25),k)
    }
  }
  for(let i=0;i<44;i++){
    const a=range(.94,1.74),r=range(.935,1.09),s=range(.025,.087)
    const p=coast(a,r+(r-.9)*.37*beach(a),surfY(r)-s*.67-.023)
    stone(p,s*1.32,s*1.49,s,i%4?'#d49b60':'#fff2bf',5,a,false)
  }
  for(const [a,r] of [[1.22,.988],[1.58,.974]]){
    const p=coast(a,r+(r-.9)*.37,surfY(r)+.025)
    const peak=step(p,a,0,.067)
    const arms=Array.from({length:10},(_,i)=>{
      const b=i*tau/10+a,f=i%2 ? .076 : .181
      return step(p,b,f,-cos(a-b)*f*.74)
    })
    for(let j=0;j<10;j++)tri(peak,arms[j],arms[(j+1)%10],'#ffad25','#eb5729','#f95719')
  }
  bake('Basalt and steps',true)

  // Raised midribs and split tips catch light at the edge of each palm.
  function leaf(root:Point,a:number,length:number,lift:number,arc:number,w:number,
    start:Paint,end:Paint,splits=false){
    const steps=splits?10:3
    let left=root,center=root,right=root,paint=start
    const bend=(f:number)=>step(root,a,f*length,lift*f+sin(f*PI)*arc)
    for(let i=1;i<=steps;i++){
      const f=i/steps
      const width=w*Math.pow(sin(PI*f),.68)*(splits&&i%2&&i>3 ? .43 : 1)
      const tip=bend(f),shade=mix(start,end,f)
      const ridge=step(tip,a,0,width*.35)
      const l=step(tip,a-PI/2,width,-width*.15),r=step(tip,a+PI/2,width,-width*.15)
      const light=mix(shade,'#bcfb47',.11)
      if(i<steps){
        tri(center,l,ridge,paint,shade,light)
        tri(center,ridge,r,paint,light,shade)
      }
      if(i>1){
        tri(center,left,l,paint,paint,shade)
        tri(center,r,right,paint,shade,paint)
      }
      paint=shade;left=l;right=r;center=ridge
    }
  }
  for(const [x,z,h,lean] of palms){
    const point=(p:number)=>v(x+lean*(p+.24*sin(p*PI)),p*h-.055,z-.15*p)
    const crown=point(1)
    for(let i=0;i<9;i++){
      const p=point(i/9),q=point((i+1)/9)
      const w=h*(.077-.004*i)+.039*Math.abs(i-5)/6
      const r=h*.056
      const circle=(p:Point,w:number)=>Array.from({length:7},(_,n)=>step(p,n*tau/7,w))
      strip(circle(q,r),circle(p,w),Array(7).fill('#895238'),Array(7).fill('#dea15a'))
    }
    for(let i=0;i<12;i++){
      const a=i*2.4
      const size=h*(i<7 ? .62 : .44)
      leaf(crown,a,size,size*(i<7?range(-.54,-.23):range(.09,.42)),
        size*range(.24,.39),size*range(.17,.24),i<7?'#00694d':'#1c9348',i<7?'#50c73a':'#b7e23c',true)
    }
    for(let i=0;i<3;i++){
      const p=step(crown,i*2.54+.2,h*.063,-.17*h)
      stone(p,h*.076,h*.145,h*.076,'#b57334',6,i,true)
    }
  }

  function flower(p:Point,r:number,c:Paint){
    if(p.y>.06)tri(v(p.x-r*.08,0,p.z),v(p.x+r*.08,0,p.z),p,'#207c25')
    for(let k=0;k<5;k++){
      const a=k*tau/5-.36
      const q=step(p,a,r*.79,r*.25)
      const l=step(q,a-PI/2,r*.49),b=step(q,a+PI/2,r*.49)
      const edge=step(q,a,r*.45,r*.18)
      const tint=mix(c,'#fff7bc',.31)
      tri(p,b,l,c,tint,tint)
      tri(l,b,edge,tint,tint,c)
    }
    const tip=v(p.x,p.y+r*.48,p.z)
    for(let i=0;i<5;i++)tri(tip,step(p,i*tau/5,r*.43),step(p,(i+1)*tau/5,r*.43),'#fff480','#ffac20','#ffac20')
  }
  function tuft(x:number,z:number,r:number,c:Paint|undefined){
    const p=v(x,-.018,z)
    for(let i=0;i<9;i++){
      const a=i*2.4+x*2
      const size=r*range(.58,1.18)
      leaf(p,a,size*(i<5 ? .93 : .52),size*(i<5 ? .31 : .83),size*.15,size*.18,
        i<5?'#00513f':'#006b40',i<5?'#5bc435':'#b0df45')
    }
    if(c)for(let i=0;i<3;i++)flower(step(p,i*2.4+x,r*.4,r*range(.58,.73)),r*.28,c)
  }
  for(const [x,z] of palms)tuft(x,z,.62,'#ff6156')
  const flowers=['#ff3c67','#e392f8','#fe7e28','#ffebdb']
  for(let i=0;i<46;i++){
    const a=tau*(i+range(-.32,.32))/46
    if(beach(a)>.38)continue
    const p=coast(a,range(.765,.89),0)
    const r=range(.29,.55)*(sin(a)>.34 ? .64 : 1)
    tuft(p.x,p.z,r,i%3?flowers[(i>>1)%4]:undefined)
  }
  // A sunlit cut of magic crystal rises through the volcanic shelf.
  function crystal(x:number,z:number,s:number){
    for(let i=0;i<5;i++){
      const a=i*2.4
      const base=step(v(x,-.08,z),a,s*(i?.27:0))
      const h=i?range(.47,.84)*s:s
      const tip=step(base,a,i?h*.45:0,h)
      const rim=base.clone().lerp(tip,.73)
      const glints=['#45d8fb','#95feff','#30dce6','#50bdff','#408ede']
      for(let j=0;j<5;j++){
        const u=a+j*tau/5,b=u+tau/5
        const p=step(rim,u,h*.154),q=step(rim,b,h*.154)
        const left=step(base,u,h*.115),right=step(base,b,h*.115)
        tri(p,q,left,glints[j],glints[j],'#0567bd')
        tri(q,right,left,glints[j],'#0875c3','#0567bd')
        tri(tip,q,p,'#e5ffff',glints[(j+1)%5],glints[j])
      }
    }
  }
  crystal(-4.57,-.05,.71);crystal(3.97,1.54,.64)
  if(!village)crystal(-2.86,-2.21,.69)
  for(let i=0;i<115;i++){
    const a=rand()*tau,p=coast(a,Math.sqrt(rand())*.86,.012)
    if(Math.abs(p.x-1.6)<.47&&p.z>1)continue
    const size=range(.045,.106)
    if(i%7===0)flower(p,size*.8,i%2?'#fff6bb':'#ffec6d')
    else for(let j=0;j<3;j++){
      const tip=step(p,a+j*2,size*.64,size*(j===1 ? .76 : .35))
      tri(p,step(p,a+j*2+1,.039),tip,'#558c24','#80ae24','#e6ec58')
    }
  }
  bake('Fan palms, blooms and moon crystals',true)
  return island
}
