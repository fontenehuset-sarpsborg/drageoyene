// Four permanent roosts. Sizes are in the island's design coordinates.
// Y is up. The foot of the forecourt sits on y=0, looking towards +Z.
import * as T from 'three'

type Kind='fire'|'tide'|'grove'|'star'
type XYZ=[number,number,number]
type Ring=[number,number,number,number,number?,number?] // y, horizontal radii, pigment, centre
type Bend=[number,number,number,number] // centre and radius
const {PI,sin,cos}=Math,tau=2*PI
const v=(x:number,y:number,z:number)=>new T.Vector3(x,y,z)
const c=(hex:number)=>new T.Color(hex)
const bronze=0xa44b1f,amber=0xf6a328,gold=0xffcc45,glint=0xfff3a3
const plum=0x341930,bark=0x743732,cream=0xffe3a3
const pine=0x126441,leaf=0x85ce32,chartreuse=0xc6ed44
const midnight=0x24214f,indigo=0x443681,sea=0x075078,turquoise=0x02b7b6,mint=0x72ffeb

// Consolidate the solid pieces and self-lit inlays into two indexed meshes.
// Color ramps are attached to the surfaces so the same highlights survive
// minification into the illustrated island in the low-power renderer.
export function makeHabitat(kind:Kind){
  const root=new T.Group()
  root.name='Roost · '+kind
  const buckets=[0,1].map(()=>({p:[] as number[],n:[] as number[],c:[] as number[],i:[] as number[]}))
  let seed=4781
  const random=()=>(seed=seed*16807%2147483647)/2147483647
  function piece(g:T.BufferGeometry,paint:number|T.Color,lit=false){
    const b=buckets[+lit],base=b.p.length/3
    if(!g.getAttribute('normal'))g.computeVertexNormals()
    const pos=g.getAttribute('position'),n=g.getAttribute('normal'),colors=g.getAttribute('color')
    const color=typeof paint==='number'?c(paint):paint
    for(let i=0;i<pos.count;i++){
      b.p.push(pos.getX(i),pos.getY(i),pos.getZ(i))
      b.n.push(n.getX(i),n.getY(i),n.getZ(i))
      if(colors)b.c.push(colors.getX(i),colors.getY(i),colors.getZ(i))
      else b.c.push(color.r,color.g,color.b)
    }
    if(g.index)for(const i of g.index.array)b.i.push(i+base)
    else for(let i=0;i<pos.count;i++)b.i.push(base+i)
    g.dispose()
  }
  function rings(rows:Ring[],steps=24,lit=false,faceted=false,phase=0){
    const p:number[]=[],color:number[]=[],tri:number[]=[]
    for(const [i,[y,rx,rz,tint,x=0,z=0]] of rows.entries()){
      const col=c(tint)
      for(let j=0;j<steps;j++){
        const a=phase+j*tau/steps
        p.push(x+sin(a)*rx,y,z+cos(a)*rz)
        color.push(col.r,col.g,col.b)
        if(i){
          const a=(i-1)*steps+j,b=(i-1)*steps+(j+1)%steps
          if(rows[i-1][1])tri.push(a,b,a+steps)
          if(rx)tri.push(b,b+steps,a+steps)
        }
      }
    }
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(p,3))
    g.setAttribute('color',new T.Float32BufferAttribute(color,3))
    g.setIndex(tri)
    piece(faceted?g.toNonIndexed():g,0,lit)
  }
  function ball(x:number,y:number,z:number,w:number,h:number,d:number,tint:number,lit=false,roll=0,sides=12){
    piece(new T.SphereGeometry(1,sides,Math.max(6,sides>>1)).scale(w,h,d).rotateZ(roll).translate(x,y,z),tint,lit)
  }
  function gem(x:number,y:number,z:number,w:number,h:number,tint:number,lit=false){
    piece(new T.OctahedronGeometry().scale(w,h,w*.70).translate(x,y,z),tint,lit)
  }
  // Taper along a rounded spine, e.g. a branch, horn or lick of flame.
  function tendril(knots:Bend[],color:number,tip=color,lit=false,sides=9){
    const path=new T.CatmullRomCurve3(knots.map(([x,y,z])=>v(x,y,z)))
    const steps=(knots.length-1)*3
    const g=new T.TubeGeometry(path,steps,1,sides,false),p=g.attributes.position
    const colors:number[]=[]
    for(let i=0;i<=steps;i++){
      const t=i/steps,mid=path.getPointAt(t),u=t*(knots.length-1),j=Math.min(knots.length-2,Math.floor(u))
      const r=T.MathUtils.lerp(knots[j][3],knots[j+1][3],u-j)
      const rgb=c(color).lerp(c(tip),t*t)
      for(let k=0;k<=sides;k++){
        const idx=i*(sides+1)+k,pt=v(p.getX(idx),p.getY(idx),p.getZ(idx)).sub(mid).multiplyScalar(r).add(mid)
        p.setXYZ(idx,pt.x,pt.y,pt.z)
        colors.push(rgb.r,rgb.g,rgb.b)
      }
    }
    g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
    g.computeVertexNormals()
    piece(g,color,lit)
  }
  const cord=(points:XYZ[],r:number,tint:number,lit=false)=>{
    piece(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>v(...p))),Math.max(4,points.length*2),r,7,false),tint,lit)
  }
  function plaque(outline:T.Shape,z:number,depth:number,bevel:number,tint:number,lit=false){
    piece(new T.ExtrudeGeometry(outline,{depth,curveSegments:9,bevelSegments:2,bevelSize:bevel,bevelThickness:bevel}).translate(0,0,z-depth),tint,lit)
  }
  function star(x:number,y:number,z:number,r:number,tint=gold,lit=false,n=4){
    const shape=new T.Shape()
    for(let i=0;i<n*2;i++){
      const a=PI*i/n,d=i%2?r*(n===4 ? .31 : .48):r
      const X=x+sin(a)*d,Y=y+cos(a)*d
      i?shape.lineTo(X,Y):shape.moveTo(X,Y)
    }
    shape.closePath()
    plaque(shape,z,r*.27,r*.07,tint,lit)
  }
  function collar(x:number,y:number,z:number,rx:number,rz:number,h:number,n=24){
    rings([[y,rx*.92,rz*.92,bronze,x,z],[y+h*.25,rx,rz,amber,x,z],[y+h*.74,rx,rz,gold,x,z],
      [y+h,rx*.91,rz*.91,glint,x,z],[y+h,0,0,amber,x,z]],n)
  }
  function rosette(x:number,y:number,z:number,r:number,petal:number,center:number){
    for(let j=0;j<5;j++){
      const a=j*tau/5
      ball(x+sin(a)*r*.56,y+cos(a)*r*.44,z-cos(a)*r*.26,r*.4,r*.46,r*.37,petal,false,-a,7)
    }
    ball(x,y+.15*r,z+.31*r,r*.36,r*.33,r*.32,center,false,0,8)
  }
  function spray(x:number,y:number,z:number,r:number,tip=leaf){
    const p:number[]=[],colors:number[]=[],tri:number[]=[]
    for(let i=0;i<8;i++){
      const angle=i*2.4,dx=sin(angle)*r,dz=cos(angle)*r,low=i<5
      const height=low ? .65 : 1.22,width=.22+random()*.11,spread=low ? 1 : .55
      const pos=p.length/3
      const points=[[0,0,0],[.53*spread,height*.85,width],[.56*spread,height*.96,0],[.53*spread,height*.85,-width],[spread,height,0]]
      for(const [k,[a,b,d]] of points.entries()){
        p.push(x+dx*a+dz*d,y+r*b,z+dz*a-dx*d)
        const rgb=c(pine).lerp(c(tip),[0,.65,.31,.51,1][k])
        colors.push(rgb.r,rgb.g,rgb.b)
      }
      for(const j of [0,1,2,2,1,4,0,2,3,3,2,4])tri.push(pos+j)
    }
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(p,3))
    g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
    g.setIndex(tri)
    piece(g.toNonIndexed(),tip)
  }
  function lantern(x:number,y:number,z:number,r:number,light:number){
    collar(x,y,z,r*.74,r*.74,r*.47,8)
    rings([[y+r*.43,r*.58,r*.58,amber,x,z],[y+r*.99,r,r,light,x,z],
      [y+r*1.55,r*.82,r*.82,light,x,z],[y+r*2,r*.58,r*.58,cream,x,z]],8,true)
    rings([[y+r*1.85,r*.76,r*.76,plum,x,z],[y+r*2,r*1.07,r*1.07,bronze,x,z],
      [y+r*2.15,r*1.08,r*1.08,gold,x,z],[y+r*2.8,0,0,glint,x,z]],8,false,true)
    for(const d of [-1,1])cord([[x+d*r*.55,y+r*.4,z+r*.27],[x+d*r*.82,y+r*1.35,z+r*.47],[x+d*r*.63,y+r*2,z+r*.27]],r*.11,bronze)
    ball(x,y+r*1.2,z+r*.9,r*.32,r*.4,r*.15,0xfffee0,true)
  }
  // Tiered forecourt, low radial pavers and a dark porch with a lit threshold.
  function terrace(base:number,stone:number,walk:number){
    rings([[0,95,60,base],[3,104,64,base],[9,102,63,stone],[11,98,60,walk],[11,0,0,walk]],16,false,true,.18)
    for(const i of [-4,-3,-2,2,3,4]){
      const a=i*.29
      const slab=new T.CylinderGeometry(1,1.07,6,7).scale(12,1,9).rotateY(a).translate(88*sin(a),12,55*cos(a))
      piece(slab, i%2?stone:walk)
    }
    for(let j=0;j<3;j++){
      const y=j*4,z=64-8*j,rx=40-3*j,rz=16
      rings([[y,rx-2,rz-1,base,0,z],[y+1,rx,rz,stone,0,z],[y+3.4,rx,rz,stone,0,z],
        [y+5,rx-2,rz-1,walk,0,z],[y+5,0,0,walk,0,z]],12,false,true,.26)
    }
  }
  function portal(r:number,base:number,height:number,z:number,back:number,trim:number,tone:number,light:number){
    function door(width:number,top:number,front:number,thick:number,b:number,tint:number,lit=false){
      const s=new T.Shape()
      s.moveTo(-width,base);s.lineTo(width,base);s.lineTo(width,top-width)
      s.bezierCurveTo(width,top+width*.32,-width,top+width*.32,-width,top-width)
      s.closePath()
      plaque(s,front,thick,b,tint,lit)
    }
    const top=base+height
    door(r+11,top+11,z-5,28,3,back)
    door(r+6,top+6,z,7,2,trim)
    door(r,top,z+3,6,1.5,c(tone).multiplyScalar(.42).getHex(),true)
    // Warm interior reflected on the sill. A smooth vertex ramp keeps the
    // entry readable on small phones, including under a deep eave.
    const g=new T.PlaneGeometry(2*r+1,r*1.3,12,9)
    g.translate(0,base+r*.65,z+4.7)
    const colors:number[]=[]
    for(let i=0;i<g.attributes.position.count;i++){
      const x=g.attributes.position.getX(i)/r,h=(g.attributes.position.getY(i)-base)/(1.3*r)
      const rgb=c(tone).multiplyScalar(.42).lerp(c(light),.79*(1-h)**4*(1-.86*x*x))
      colors.push(rgb.r,rgb.g,rgb.b)
    }
    g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
    piece(g,tone,true)
    ball(0,base+1,z+4.8,r*.93,1.6,4.8,light,true)
    ball(0,base+2.4,z+5.4,r*.62,.9,3,glint,true)
    for(const s of [-1,1]){
      collar(s*(r+5),base-1,z,8,6,7,8)
      collar(s*(r+5),top-r-3,z,7,5,5,8)
      ball(s*(r-7),base+13+s*4,z+6,1.55,2.5,1,light,true)
      gem(s*(r-12),base+20-s*4,z+6,1.5,3,light,true)
    }
    gem(0,top+3,z+2,7,9,trim)
    gem(0,top+3,z+5,4.7,5.9,light,true)
  }


  function emberDen(){
    const basalt=0x463345,rock=0x665165,blood=0x991e25,red=0xf73919,lava=0xff6e0c,sun=0xffe251
    terrace(plum,0x956062,0xf9aa71)
    // Broken strata with narrow hot seams.
    function crag(x:number,y:number,z:number,w:number,d:number,h:number,lean:number){
      const phase=random(),g=0x934741
      rings([[y,w*1.16,d,plum,x,z],[y+h*.12,w,d,basalt,x,z],[y+h*.8,w*.77,d*.88,rock,x+lean,z],
        [y+h,w*.65,d*.61,g,x+lean*1.2,z],[y+h+3,0,0,0xee8738,x+lean*1.2,z]],7,false,true,phase)
      rings([[y+h*.88,w*.746,d*.8,blood,x+lean*1.08,z],[y+h*.92,w*.72,d*.78,lava,x+lean*1.12,z]],7,true,true,phase)
    }
    for(const d of [-1,1]){
      crag(d*57,11,-31,30,23,116,d*17)
      crag(d*74,10,1,22,27,75,d*14)
      crag(d*83,10,21,18,20,42,d*5)
      crag(d*55,11,35,20,17,40,d*3)
      spray(d*85,9,37,16,0xf57030)
      spray(d*62,11,48,13)
      gem(d*75,26,43,7,17,red)
      gem(d*69,19,48,4,10,lava,true)
    }
    rings([[10,83,53,plum],[27,78,50,basalt],[88,64,43,rock],[112,55,42,plum],[113,0,0,blood]],10,false,true,.31)
    // Ember-brick cupola and its skirt of scalloped brass.
    collar(0,89,0,76,54,11,12)
    rings([[97,71,49,blood],[108,66,47,red],[129,44,38,0xe42d15],[146,40,32,blood]],12,false,true)
    collar(0,128,0,54,41,10,12)
    rings([[136,48,38,basalt],[151,44,36,basalt],[151,0,0,red]],12)
    collar(0,145,0,50,40,8,12)
    rings([[153,40,29,lava],[154,0,0,sun]],28,true)
    for(const d of [-1,1]){
      // Forged wings curl around the open brazier.
      tendril([[d*46,100,6,16],[d*66,114,7,17],[d*79,133,2,11],[d*80,156,-8,.4]],bronze,glint)
      tendril([[d*46,107,11,12],[d*66,120,13,13],[d*77,135,9,8],[d*80,156,-8,.4]],gold,glint)
      cord([[d*53,100,33],[d*43,114,34],[d*33,131,29]],3,gold)
      gem(d*52,64,39,11,21,amber)
      gem(d*52,64,44,8,16,lava,true)
      gem(d*52,64,47,5,10,sun,true)
      lantern(d*48,14,55,9,0xffce44)
      tendril([[d*53,120,-3,9],[d*60,141,-1,7],[d*51,155,2,.1]],red,lava,true)
    }
    // Graphic flame with a white-hot core and two individual sparks.
    tendril([[-1,153,0,20],[-4,169,0,29],[3,189,1,20],[9,208,0,9],[-4,229,-4,.1]],red,lava,true,16)
    tendril([[-14,158,5,12],[-28,171,8,13],[-34,190,3,4],[-30,199,1,.5]],lava,sun,true)
    tendril([[16,159,4,12],[31,166,3,11],[39,180,2,5],[38,193,0,.2]],red,lava,true)
    tendril([[-4,153,23,12],[-4,171,23,20],[4,186,21,13],[7,201,14,6],[2,216,7,.1]],0xffb11b,sun,true)
    tendril([[0,153,36,8],[1,173,35,11],[-4,184,34,5],[-4,193,32,.3]],0xfffcab,sun,true)
    gem(-24,208,-2,4.4,8,sun,true)
    gem(31,201,-2,3,6,lava,true)
    portal(25,13,65,58,plum,amber,0x360e28,lava)
    gem(0,112,46,18,20,bronze)
    gem(0,112,51,15,18,gold)
    gem(0,112,57,10,13,blood)
    gem(0,112,62,7,10,red,true)
    gem(-2,113,66,3,5,sun,true)
  }

  function tideHall(){
    terrace(0x275388,0x74a9cc,0xd1f4df)
    rings([[10,69,46,0x1f657e],[18,67,46,0x31a9b8],[26,62,42,cream],
      [72,61,43,0xffe3bb],[90,62,44,sea]],20)
    collar(0,18,0,70,50,7)
    for(const d of [-1,1]){
      rings([[12,12,9,sea,d*53,28],[27,10,9,0x0e808c,d*53,28],
        [72,9,8,turquoise,d*53,28],[83,14,12,sea,d*53,28]],12)
      collar(d*53,24,28,12,11,8,10)
      collar(d*53,68,28,11,11,8,10)
      spray(d*83,13,-3,18)
      spray(d*77,13,24,19,mint)
      // Branching coral and pearls on the strand.
      for(const a of [-1,0,1]){
        const x=d*(83+a*8),z=26-a*4
        tendril([[d*83,11,27,5],[x,24,z,4.5],[x+d*a*3,29+a*2,z,4],[x+d*a*5,40-a*a*6,z+3,2.4]],0xe43948,0xffb489)
        ball(x+d*a*5,40-a*a*6,z+3,3,4,3,0xff847a)
      }
      spray(d*62,12,43,13)
      ball(d*70,17,43,6,6,6,0xfff1dc)
      ball(d*58,16,51,4,4,4,0x8ce5e0)
      lantern(d*43,13,55,9,mint)
    }
    portal(24,13,59,53,sea,gold,0x0c2e52,mint)
    function waveRoof(y:number,r:number,h:number){
      const z=r*.71,blue=0x035386
      // A fluted tiled surface with eaves lifting gently toward each rib.
      const p:number[]=[],t:number[]=[],rgb:number[]=[],segments=64
      const spans=[
        [.65,-.04,0,midnight],[1,.06,1,blue],[1,.13,1,0x0488a0],
        [.8,.28,.21,0x034e7b],[.58,.62,0,turquoise],[.4,1,0,0x68fff3]
      ]
      for(const [j,[rad,dy,bend,shade]] of spans.entries()){
        for(let k=0;k<segments;k++){
          const a=tau*k/segments,d=cos(8*a),R=rad+.055*bend*d
          const rib=k%2===1?0:1
          p.push(r*R*sin(a),y+h*(dy+.095*d*bend)+rib*.7,z*R*cos(a))
          const col=c(shade).multiplyScalar(.94+rib*.08)
          rgb.push(col.r,col.g,col.b)
          if(j>0){
            const A=(j-1)*segments+k,B=(j-1)*segments+(k+1)%segments
            t.push(A,B,A+segments,B,B+segments,A+segments)
          }
        }
      }
      const sheet=new T.BufferGeometry()
      sheet.setAttribute('position',new T.Float32BufferAttribute(p,3))
      sheet.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
      sheet.setIndex(t)
      piece(sheet,0)
      // Raised radial seams in the pagoda roof meet upturned eaves.
      const run=(a:number)=>{
        const edge=cos(a*8)
        const p=(r1:number,dy:number,d:number):Bend=>[sin(a)*r*r1,y+h*dy,cos(a)*z*r1,d]
        return [p(1+.055*edge,.125+.095*edge,2.1),p(.80,.28,2.5),p(.58,.62,2.2),p(.4,1,1.2)]
      }
      const edge:XYZ[]=[]
      for(let i=0;i<64;i++){
        const a=i*tau/64,curve=run(a)
        edge.push(curve[0].slice(0,3) as XYZ)
        if(i%8===0){
          const arch=curve.map(([x,y,z,r],j)=>[x*(j?1.05:1),y+(j?3.7:1.8),z*(j?1.05:1),r*1.32] as Bend)
          tendril(arch,amber,glint)
          const [x,Y,Z]=curve[0]
          ball(x,Y,Z,4.7,4.7,4.7,gold)
          if(Z>=0)gem(x,Y-7,Z,3.3,8,mint)
          if(Math.abs(x)>.95*r)tendril([[x*.89,Y-4,Z,4],[x,Y+3,Z,5],[x*1.025,Y+12,Z,4],[x*.96,Y+18,Z,.2]],gold,glint)
        }else if(i%2===0)tendril(curve,0x088a9f,0x93f7ec)
      }
      edge.push(edge[0])
      piece(new T.TubeGeometry(new T.CatmullRomCurve3(edge.map(p=>v(...p))),100,2.9,7,false),gold)
    }
    waveRoof(79,94,54)
    waveRoof(120,65,40)
    collar(0,149,0,38,28,10)
    // Open fan shell with cream scallops, flushed pink troughs and a pearl.
    for(let i=-3;i<=3;i++){
      const a=i*.355,dx=sin(a),dy=cos(a),len=28-Math.abs(i)*1.55
      const x=dx*len,y=158+dy*len,z=-4+dx*dx*12
      ball(x,y,z,11,len+3,11,0xff7890,false,-a)
      ball(x,y+3,z+2,10,len+2,9,0xffe4bd,false,-a)
      ball(x,y,z+6,8,len,7,0xffac9a,false,-a)
      ball(x+dx*6,y+dy*8,z+12,3.3,len*.68,2.2,0xffefcf,false,-a)
    }
    collar(0,153,18,25,19,7,16)
    ball(0,174,26,17,18,17,0xd4fcff,false,0,26)
    ball(-5,185,39,4,4,3,0xffffff,true)
  }


  function blossomLodge(){
    const wood=0x934128,honey=0xf08b3c,petal=0xff88b1
    terrace(0x513535,0x8a8271,0xe5c691)
    rings([[9,83,51,bark],[24,67,43,wood],[49,61,42,0xc97232],[87,60,40,0x994829,0,-4],
      [116,50,32,wood,0,-8],[150,42,30,bark,0,-12],[164,0,0,bark,0,-12]],14,false,true,.16)
    for(const s of [-1,1]){
      tendril([[s*30,95,17,21],[s*43,58,26,17],[s*40,26,33,17],[s*51,11,58,5]],wood,honey)
      tendril([[s*38,80,4,22],[s*57,48,9,21],[s*74,23,19,15],[s*95,10,24,2]],bark,honey)
      tendril([[s*20,50,-5,22],[s*35,91,0,22],[s*62,118,7,16],[s*77,135,6,10],[s*77,155,5,4]],wood,0xb05a30)
      tendril([[s*37,84,25,8],[s*49,67,27,5],[s*53,50,30,6],[s*48,24,39,5],[s*59,12,49,1]],0xc06331,0xffb64e)
      tendril([[s*31,51,28,3],[s*39,25,44,4],[s*38,11,58,.2]],wood,amber)
      for(let i=0;i<3;i++){
        spray(s*(64+i*11),11,37-i*13,15+i*2,i%2?chartreuse:leaf)
        rosette(s*(63+i*10),24+i*4,45-i*12,7-i*.8,i%2?0xffffff:petal,gold)
      }
      const x=59*s
      // Round windows framed in wood.
      ball(x,62,32,14,15,6,plum)
      ball(x,62,36,12,13,6,amber)
      ball(x,62,39,10,11,5,0xffdf66,true)
      cord([[x-10,62,42],[x,62,45],[x+10,62,42]],1.65,bark)
      cord([[x,51,43],[x,62,45],[x,73,43]],1.65,bark)
      // Pendants hanging from low boughs.
      cord([[s*81,95,13],[s*81,128,9]],1.2,bronze)
      lantern(s*81,71,13,9,0xffb42b)
    }
    portal(24,13,60,56,plum,0xc77936,0x371c28,0xffb425)
    // Ridged leafy lintel, topped by a blossom.
    for(let i=-3;i<=3;i++){
      const a=i*.32
      ball(42*sin(a),60+28*cos(a),49,11,21,11,pine,false,-a*1.44)
      ball(42*sin(a),63+28*cos(a),49,10,21,11,i%2?leaf:0xbde241,false,-a*1.44)
    }
    rosette(0,99,58,14,0xff99a4,gold)
    // Broad, asymmetric crown. Clusters have dark underbellies and pale edges.
    const lobes=[
      [-72,139,1,33],[-36,152,10,36],[51,151,-12,39],[81,142,1,27],
      [20,158,28,32],[-31,179,-15,42],[12,185,-9,35],[54,164,12,31],
      [-60,159,-26,32],[-14,153,25,27],[-38,137,9,18]
    ]
    for(const [x,y,z,r] of lobes){
      ball(x,y-11,z,r,r*.83,r*.92,0xab2959)
      ball(x,y-3,z,r,r*.86,r,0xe3437c)
      ball(x,y+6,z,r*.93,r*.82,r*.93,0xff7d9f)
      for(let j=0;j<7;j++){
        const a=j*tau/7+random(),k=r*(.30+.21*random())
        const X=x+r*.59*sin(a),Y=y+r*(.25+random()*.34),Z=z+r*.55*cos(a)
        ball(X,Y,Z,k,k*.82,k,j%2?0xff9eb3:0xff78a1,false,0,10)
        if(j===0||j===2)rosette(X,Y+k*.62,Z+k*.85,k*.55,0xffedcf,0xffbd32)
      }
    }
    // A few larger flowers breaking the silhouette of the boughs.
    for(const [x,y,z,r] of [[-82,151,32,8],[-61,168,29,11],[-31,156,53,11],[1,156,51,8],[59,163,44,10],[77,167,30,8],[29,183,36,12],[-30,197,22,9]]){
      for(const d of [-1,1])ball(x+d*r*.8,y+r*.6,z-3,r*.45,r*.90,r*.38,d===1?leaf:chartreuse,false,-d*.95,9)
      rosette(x,y,z,r,0xffedc0,0xe95044)
    }
    for(const d of [-1,1]){
      spray(d*40,10,57,10)
      lantern(d*41,11,57,7.6,0xffda5e)
      for(let i=0;i<3;i++){
        const x=d*(62+i*9),h=29-i*6
        cord([[x,140,29],[x+d*4,121,33],[x+d*1,137-h,35]],1.5,pine)
        for(let j=0;j<4;j++)ball(x+d*(j%2?4:1),131-j*h/4,36,4,6,3,j%2?0xf85479:0xffa4ae)
      }
    }
  }

  function moonSpire(){
    const purple=0x623baf,orchid=0xac6df0,aqua=0x50e1ff
    terrace(midnight,0x6e68a8,0xb7b6e6)
    const turret=(x:number,z:number,h:number,r:number)=>{
      rings([[11,r*1.2,r,midnight,x,z],[23,r,r*.85,purple,x,z],
        [h,r*.87,r*.8,indigo,x,z],[h+1,0,0,indigo,x,z]],14)
      collar(x,17,z,r*1.16,r*.91,6,14)
      collar(x,h-5,z,r*1.1,r,6,14)
      rings([[h,r*1.1,r,midnight,x,z],[h+11,r*.71,r*.62,indigo,x,z],[h+r*1.68,0,0,orchid,x,z]],12,false,true)
      gem(x,h+r*1.51,z,5,11,gold)
      gem(x,h-20,z+r*.81,5,12,aqua,true)
    }
    turret(-68,-11,79,26)
    turret(65,-23,98,26)
    for(const d of [-1,1]){
      spray(d*81,11,22,17,0x7ac4f6)
      spray(d*65,14,43,12)
      for(let j=0;j<3;j++){
        const x=d*(65+j*10),z=32-j*7,h=[20,29,14][j]
        gem(x,11+h*.63,z,8,h,j===1?0x41b4fe:orchid)
        gem(x,11+h*1.55,z,4,h*.42,j===1?mint:0xff9dc8,true)
      }
      lantern(d*48,13,49,9,0x73ebff)
    }
    rings([[9,68,51,midnight],[25,63,47,0x4a397a],[72,61,46,0x7962c2],
      [93,63,46,midnight],[100,0,0,midnight]],20)
    collar(0,18,0,68,51,6)
    portal(24,13,62,57,midnight,gold,0x151030,orchid)
    for(const d of [-1,1]){
      gem(d*48,58,33,9,18,midnight)
      gem(d*48,58,37,6.5,14,aqua,true)
      star(d*48,63,43,6,glint,true)
    }
    // The dome joins a broad belt of stars by a shallow brass cornice.
    collar(0,84,0,74,57,8)
    rings([[90,69,53,midnight],[109,69,53,indigo],[111,0,0,indigo]],28)
    for(let i=-3;i<=3;i++){
      const a=i*.39
      star(sin(a)*70,101,cos(a)*54+2,i%2?4:7,glint,true)
    }
    collar(0,111,0,74,57,8)
    rings([[117,70,55,midnight],[127,63,51,indigo],[145,54,44,purple],
      [158,41,34,0x8a4fca],[167,26,22,orchid],[178,14,13,0x4a2891],[178,0,0,purple]],32)
    for(let i=0;i<8;i++){
      const a=i*PI/4
      cord([[sin(a)*70,117,cos(a)*55],[sin(a)*55,145,cos(a)*45],[sin(a)*42,158,cos(a)*35],
        [sin(a)*25,168,cos(a)*22],[sin(a)*10,178,cos(a)*9]],2.45,gold)
    }
    collar(0,170,0,21,18,9)
    gem(0,132,51,10,14,0x1763ac)
    gem(0,134,55,7,11,aqua,true)
    // Crescent and free-hanging star face the camera above the dome.
    const moon=new T.Shape()
    moon.moveTo(5,231)
    moon.bezierCurveTo(-43,230,-38,174,2,177)
    moon.bezierCurveTo(21,177,32,189,35,205)
    moon.bezierCurveTo(16,186,-15,198,-9,217)
    moon.bezierCurveTo(-8,221,-4,227,5,231)
    plaque(moon,5,13,2.6,gold)
    star(14,224,4,13,glint,true,5)
    star(14,224,7,7,0xffca3a,true,5)
    star(-42,203,0,6.8,gold)
    star(37,220,0,5.8,aqua,true)
  }
  if(kind==='fire')emberDen()
  else if(kind==='tide')tideHall()
  else if(kind==='grove')blossomLodge()
  else moonSpire()

  for(const [j,b] of buckets.entries()){
    const g=new T.BufferGeometry()
    for(const [k,a] of [['position',b.p],['normal',b.n],['color',b.c]] as const)g.setAttribute(k,new T.Float32BufferAttribute(a,3))
    g.setIndex(b.i)
    const setup={vertexColors:true,side:T.DoubleSide}
    const mesh=new T.Mesh(g,j?new T.MeshBasicMaterial(setup):new T.MeshLambertMaterial(setup))
    mesh.name=j?'Lanterns and inlays':'Architecture and planting'
    mesh.castShadow=!j
    mesh.receiveShadow=!j
    root.add(mesh)
  }
  root.rotation.y=(kind==='fire'||kind==='grove') ? .18 : -.18
  if(kind==='grove'||kind==='star')root.scale.y=.978
  return root
}

