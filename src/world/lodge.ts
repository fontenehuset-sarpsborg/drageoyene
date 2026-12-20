// A timber lodge on a low stone quay. All model dimensions are in the same
// orthographic coordinate system as the four roosts. The ground centre is
// (0,0,0), with the steps facing +Z.
import * as T from 'three'

const {PI,sin,cos}=Math
const v=(x:number,y:number,z:number)=>new T.Vector3(x,y,z)
const plum=0x49213a,oak=0x853528,wood=0xc6622c,honey=0xed9135,cream=0xffdc8a
const copper=0xb45419,gold=0xffb41e,gleam=0xffe471,lamp=0xffe861
const deep=0x164366,marine=0x007e97

export function lodge(){
 const group=new T.Group()
 group.name='Keeper’s lodge'
 const brush=new Map<number,T.Material>()
 function paint(g:T.BufferGeometry,tint:number,x:number,y:number,z:number,lit=false){
   const k=lit?~tint:tint
   if(!brush.has(k)){
     const opts={side:T.DoubleSide,color:tint}
     brush.set(k,lit?new T.MeshBasicMaterial(opts):new T.MeshLambertMaterial(opts))
   }
   const mesh=new T.Mesh(g,brush.get(k)!)
   mesh.castShadow=mesh.receiveShadow=!lit
   mesh.position.set(x,y,z)
   group.add(mesh)
   return mesh
 }
 const block=(x:number,y:number,z:number,w:number,h:number,d:number,tint:number,lit=false)=>
   paint(new T.BoxGeometry(w,h,d),tint,x,y,z,lit)
 const post=(x:number,y:number,z:number,r:number,h:number,tint:number)=>
   paint(new T.CylinderGeometry(r,r*1.08,h,12),tint,x,y,z)
 const stone=(x:number,y:number,z:number,rx:number,rz:number,h:number,tint:number)=>
   paint(new T.CylinderGeometry(1,1.08,h,12).scale(rx,1,rz),tint,x,y,z)
 const ball=(x:number,y:number,z:number,w:number,h:number,d:number,tint:number,lit=false)=>
   paint(new T.SphereGeometry(1,14,9).scale(w,h,d),tint,x,y,z,lit)
 function pipe(points:T.Vector3[],r:number,tint:number){
   paint(new T.TubeGeometry(new T.CatmullRomCurve3(points),points.length*3,r,9,false),tint,0,0,0)
 }
 function face(outline:T.Shape,z:number,d:number,b:number,tint:number){
   paint(new T.ExtrudeGeometry(outline,{depth:d,curveSegments:10,bevelSize:b,bevelThickness:b,bevelSegments:2}),tint,0,0,z-d)
 }
 const arch=(x:number,z:number,w:number,base:number,top:number,tint:number)=>{
   const s=new T.Shape()
   s.moveTo(x-w,base);s.lineTo(x+w,base);s.lineTo(x+w,top-w)
   s.absarc(x,top-w,w,0,PI,false);s.closePath()
   face(s,z,2,.65,tint)
 }
 // Overlapping blocks on the quay and the approach steps.
 stone(0,1.7,0,48,37,3.4,0x735465)
 stone(0,4.6,0,47,36,3,0xb88361)
 stone(0,6.3,0,45,35,1.5,0xffcc78)
 for(let j=0;j<3;j++){
   stone(-10,1.25+j*2.35,37-3*j,16-j,8,2.5,0x9d695b)
   stone(-10,2.36+j*2.35,37-3*j,15-j,7,1,0xffdaa5)
 }
 // Wall courses are cut to fit the curving roof profile.
 const slope=(u:number)=>78-45*u+5*u*u+5*u**5
 const house=new T.Shape()
 house.moveTo(-33,7);house.lineTo(33,7)
 for(let x=33;x>=-33;x--)house.lineTo(x,slope(Math.abs(x)/46)-2.5)
 house.closePath()
 face(house,23,46,.5,oak)
 for(let i=0;i<12;i++){
   const y=10+i*5.5
   let w=33
   while(slope(w/46)<y+5&&w>1)w--
   if(w>1)block(0,y,0,w*2+1,5.16,47.6,[0xda7133,0xe78843,0xee9643][i%3])
 }
 for(const side of [-1,1])for(const end of [-1,1]){
   const x=side*31,z=end*22
   post(x,27,z,4,39,oak)
   post(x,11,z,4.7,7.9,wood)
   for(const y of [14,42])post(x,y,z,4.8,2.3,gold)
 }
 block(0,43,0,72,5,51,oak)
 block(0,44,0,73,1.4,52,honey)
 // Reed-bound door, brass handle and a sunlit arch.
 arch(-11,26,13.6,7,40,plum)
 arch(-11,27,11.9,7,38.6,cream)
 arch(-11,28,9.9,7,36.8,oak)
 for(let i=-2;i<=2;i++){
   const h=27-Math.abs(i)*2
   block(-11+i*3.72,7+h/2,28.5,3.4,h,1.6,i%2?0x176277:0x227887)
 }
 for(const y of [11,22])block(-11,y,29.8,19,1.6,1.2,0x17304f)
 ball(-5,17,30.5,1.8,1.8,1.5,gold)
 ball(-11,28,29.4,4,4,1.6,plum)
 ball(-11,28,30.4,3,3,1.2,lamp,true)
 // Large round-edged cross windows on the front and side.
 for(const side of [false,true]){
   function pane(x:number,y:number,z:number,w:number,h:number,d:number,color:number,lit=false){
     if(side)block(33+z,y,-x-1,d,h,w,color,lit)
     else block(15+x,y,24+z,w,h,d,color,lit)
   }
   pane(0,27,1,18,19,3,plum)
   pane(0,27,2.5,15,16,1.7,gold)
   pane(0,27,3.5,13,14,1,lamp,true)
   pane(0,30,4,13,7,1,0xfffead,true)
   pane(0,27,4.6,1.7,17,1,oak);pane(0,27,4.6,16,1.5,1.2,oak)
   pane(0,17,3,22,3,6,wood);pane(0,18.5,3,23,1.5,6.5,cream)
   pane(0,37,2.6,21,3,5,oak)
 }
 // Overhanging eaves, hand-laid glazed tiles and gold-edged fascia.
 function roofPoint(side:number,u:number,z:number,dy=0){
   return v(side*46*u,slope(u)+2.6*(z/32)**4+dy-(z<0?5*(-z/32)**4*(1-u):0),z)
 }
 for(const side of [-1,1]){
   const surface=(u0:number,u1:number,z0:number,z1:number,tint:number,layer:number,arch:number)=>{
     const coords:number[]=[],tri:number[]=[]
     const steps=8
     for(let j=0;j<=steps;j++){
       const f=j/steps,u=u0+(u1-u0)*f
       for(let i=0;i<=steps;i++){
         const q=i/steps,z=z0+(z1-z0)*q
         const p=roofPoint(side,u+arch*.008*sin(PI*q)*f**4,z,layer+arch*(sin(PI*q)+f*.8))
         coords.push(p.x,p.y,p.z)
         const a=j*(steps+1)+i
         if(j*i)tri.push(a,a-1,a-steps-1,a-steps-2,a-steps-1,a-1)
       }
     }
     const g=new T.BufferGeometry()
     g.setAttribute('position',new T.Float32BufferAttribute(coords,3))
     g.setIndex(tri);g.computeVertexNormals();paint(g,tint,0,0,0)
   }
   surface(0,1,-32,32,deep,-.86,0)
   for(let row=0;row<4;row++)for(let j=0;j<7;j++){
     const tint=[0x03bcac,0x009aa4,0x02acaa,0x0abee0,0x079ea7][(row*2+j*3)%5]
     surface(.25*row,(row+1)*.251,-32+j*9.14,-32+(j+1)*9.14,tint,1.4-.7*row,1.55)
   }
   for(const end of [-1,1]){
     const curve=(z:number,dy:number)=>Array.from({length:12},(_,i)=>roofPoint(side,i/11,z*end,dy))
     pipe(curve(31,-2),3.5,deep)
     pipe(curve(32.5,0),2.5,gold)
     pipe(curve(33.7,.85),1,gleam)
     ball(46*side,46,32*end,3.3,3.3,3.3,gold)
   }
   pipe([roofPoint(side,1,-32),roofPoint(side,1,-12),roofPoint(side,1,12),roofPoint(side,1,32)],2.1,marine)
 }
 pipe([v(0,79,-31),v(0,80,-12),v(0,80,12),v(0,82,32)],3.4,gold)
 ball(0,82,32,3.9,4,3.9,gleam)

 // Circular compass medallion in the front gable.
 ball(0,58,28,10,10,4,copper)
 ball(0,58,30,9,9,4,gold)
 ball(0,58,32,7.4,7.4,3.8,deep)
 const crest=new T.Shape()
 for(let j=0;j<8;j++){
   const a=j*PI/4,r=j%2?2.2:6.8
   j?crest.lineTo(r*sin(a),58+r*cos(a)):crest.moveTo(0,58+r)
 }
 crest.closePath();face(crest,36,1,.3,gleam)
 ball(0,58,36,2,2,1,0x1decff,true)
 // Split-tail pennant, sculpted into a gentle fold.
 post(0,91,-4,1.55,22,oak)
 post(0,101,-4,1.85,3,gold)
 ball(0,103,-4,2.5,2.5,2.5,gleam)
 const pennant=new T.Shape()
 pennant.moveTo(0,99)
 pennant.bezierCurveTo(13,107,16,91,34,98)
 pennant.lineTo(27,90)
 pennant.lineTo(33,84)
 pennant.bezierCurveTo(15,77,14,90,0,85)
 pennant.closePath()
 face(pennant,-3,1,.5,0xfb3825)
 paint(new T.OctahedronGeometry(4).scale(.88,1.28,.35),gleam,9,92,-1)
 // Palm fronds flank the timber porch.
 for(const s of [-1,1]){
   for(let j=0;j<7;j++){
     const x=s*(34+j*1.15),h=6+j%3*1.6,z=24-j*2.6
     ball(x,7+h*.68,z,3.4,h,3,[0x78bd26,0xbbda31,0x32934c][j%3]).rotation.z=s*(.76-j*.2)
   }
   for(let j=0;j<3;j++){
     const x=s*(36+j*2.5),y=14+4*sin(PI*j/2),z=26-j*3
     ball(x,y,z,2.6,2.8,2.4,j%2?0xfe6447:0xffb929)
     ball(x,y+1,z+1,1.5,1.6,1.5,gleam)
   }
 }
 group.rotation.y=-.41
 return group
}

export function bakeLodge(){
 const size=384,pitch=32*PI/180
 const scene=new T.Scene()
 scene.add(lodge())
 const camera=new T.OrthographicCamera(-64,64,96,-32,1,1100)
 camera.position.set(0,500*sin(pitch),500*cos(pitch));camera.lookAt(0,0,0)
 const sun=new T.DirectionalLight(0xffedd1,2.28)
 sun.position.set(-190,310,150);sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-132,right:132,bottom:-132,top:132,near:100,far:700})
 sun.shadow.mapSize.set(2048,2048)
 sun.shadow.normalBias=.12;sun.shadow.bias=-.00024
 const rim=new T.DirectionalLight(0xffedbe,.58)
 rim.position.set(200,300,-700)
 scene.add(sun,rim,new T.HemisphereLight(0xfffbff,0x9e9fdc,1.79))
 const render=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
 render.setSize(size*2,size*2)
 render.shadowMap.enabled=true;render.shadowMap.type=T.PCFSoftShadowMap
 render.render(scene,camera)
 const image=document.createElement('canvas');image.width=image.height=size
 const ctx=image.getContext('2d')!
 // Keep the ambient contact soft, even when the player moves the lodge.
 function shade(x:number,y:number,w:number,h:number,alpha:number){
   ctx.save();ctx.translate(x,y);ctx.scale(w,h)
   const g=ctx.createRadialGradient(0,0,.47,0,0,1)
   g.addColorStop(0,'rgba(39,17,65,'+alpha+')')
   g.addColorStop(1,'rgba(44,36,76,0)')
   ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore()
 }
 shade(207,278,176,101,.43)
 shade(194,287,158,89,.64)
 ctx.imageSmoothingQuality='high'
 ctx.drawImage(render.domElement,0,0,size,size)
 render.dispose()
 return image.toDataURL('image/webp',.962)
}

