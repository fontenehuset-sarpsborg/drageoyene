import {moonPair} from './fit-mount.mjs'
import {seaForms} from './rack-shapes.mjs'
// Reversible preview. All positions are fractions of standing height,
// measured in the unposed local coordinates of the matching asset.
import {Vector3, BufferGeometry,Float32BufferAttribute,Uint16BufferAttribute,MeshStandardMaterial,SkinnedMesh,Color,DoubleSide} from 'three'
const forms = {
 Baby: {height:3.03347468376, points:14769,
   hand:[.34,.083,.503],horn:[.363,.852,0],rudder:[-.422,.588,0],lengths:[.78,.75,.83]},
 Young:{height:4.249136925, points:15508,
   hand:[.44,.082,.441],horn:[.367,.899,0],rudder:[-.417,.736,0],lengths:[.96,.88,1.04]},
 Adult:{height:5.6806640625, points:11475,
   hand:[.483,.05,.455],horn:[.382,.879,0],rudder:[-.46,.568,-.051],lengths:[1,1,1.09]}
}
export const slots=['hook','horn','tail']
export const sizes=[.8,1,1.15]
const ivory=['#9e6943','#f8c875','#ffe6ab','#ffefcb','#ffe6a9','#f6d182','#ffeed0']
const crest=['#084c77','#1091ac','#39cfd3','#92ede2','#f6d478','#ffedc9','#fff8df']
const sail=['#13416b','#0e678b','#12a4b6','#53d9ce','#7feddd','#ffd67a','#ffe6a8']
// [forward, up, out, radius in side view, transverse radius]
const hooks=[
 [-.014,-.026,-.006,.021,.018],[-.004,.006,.002,.042,.039],
 [.009,.025,.002,.04,.034],[.032,.059,.004,.031,.027],
 [.052,.117,.001,.024,.019],[.034,.157,-.005,.017,.012],[-.019,.188,-.009,0,0]]
const keel=[
 [-.012,-.035,0,.025,.021],[0,.001,0,.058,.044],[.008,.029,0,.047,.037],
 [.005,.077,0,.036,.028],[-.018,.119,0,.025,.02],[-.048,.151,0,.014,.012],[-.092,.179,0,0,0]]
const blade=[
 [0,-.063,0,.03,.021],[-.025,-.026,0,.055,.032],[-.066,.018,0,.078,.038],
 [-.098,.080,0,.086,.031],[-.118,.147,0,.063,.024],[-.154,.209,0,.031,.014],[-.216,.25,0,0,0]]
const spur=[
 [-.008,-.048,0,.013,.014],[-.05,-.033,0,.032,.019],[-.089,-.017,0,.032,.02],
 [-.124,.002,0,.03,.017],[-.16,.022,0,.02,.013],[-.194,.039,0,.011,.008],[-.222,.065,0,0,0]]
// A short elliptical sweep with a single shared point on each cap.
// In-plane width vectors are guided at corners to preserve the silhouette.
function ribbon(path, radii, n, palette, add, indices) {
 const ring=[],v=new Vector3()
 for(let i=0;i<path.length-1;i++){
  const dir=v.subVectors(path[i+1],path[Math.max(i-1,0)]);dir.z=0;dir.normalize()
  const row=[]
  for(let j=0;j<n;j++){
   const a=2*Math.PI*j/n
   const x=Math.cos(a)*radii[i][0], z=Math.sin(a)*radii[i][1]*(1-.14*Math.cos(a))
   const col=palette(i,j,n)
   row.push(add(path[i].clone().add(new Vector3(-dir.y*x,dir.x*x,z)),col))
  }
  if(i)for(let j=0;j<n;j++){
   const l=(j+1)%n
   indices.push(ring[i-1][j],ring[i-1][l],row[l],ring[i-1][j],row[l],row[j])
  }
  ring.push(row)
 }
 const base=add(path[0],palette(0,0,n)),tip=add(path.at(-1),palette(6,0,n))
 for(let j=0;j<n;j++){
  const k=(j+1)%n
  indices.push(base,ring[0][k],ring[0][j],tip,ring.at(-1)[j],ring.at(-1)[k])
 }
}
export function removeParts(root){
 const old=root.children.find(m=>m.userData?.wyvernPreview===true)
 if(old){root.remove(old);old.geometry.dispose();old.material.dispose()}
}
// Attach once to an untouched body. Later changes survive the mouth remesh.
// The root is never matched by age alone. The caller verifies the GLB hash.
export function openRack(root,age){
 const profile=forms[age]
 const body=root.children.find(m=>m.isSkinnedMesh&&m.name==='Wyvern'&&m.geometry.attributes.position.count===profile?.points)
 if(!profile||!body)throw Error('Body profile mismatch: '+age)
 const skeleton=body.skeleton
 return (settings={})=>{
  if(body.parent!==root||body.skeleton!==skeleton)throw Error('Changed skeleton')
  return select(root,age,settings,body)
 }
}
export function fit(root,age,settings={}){return openRack(root,age)(settings)}
function select(root,age,settings,mesh){
 const data=forms[age]
 if(!data)throw Error('Unknown body')
 const {gray=false,scale=1,handScale=scale,recess=true}=settings
 if(typeof recess!=='boolean')throw TypeError('recess must be boolean')
 if([scale,handScale].some(x=>!Number.isFinite(x)||x<.8||x>1.15))throw RangeError('Scale must be 0.8 – 1.15')
 for(const s of slots){
  const id=settings[s]===undefined?1:settings[s]
  if(!Number.isInteger(id)||id<0||id>12)throw RangeError('Unknown form')
 }
 const sk=mesh.skeleton, names=sk.bones.map(b=>b.name.replaceAll('.',''))
 const pos=[],joints=[],weights=[],rgb=[],idx=[],ranges=[]
 function piece(part,side,bone,anchor,shape,ratio,palette,n){
  const joint=names.indexOf(bone)
  if(joint<0)throw Error('Missing '+bone)
  const start=pos.length/3, first=idx.length, H=data.height
  const A=new Vector3(...anchor)
  if(side)A.z*=side
  // In D the wrist and leading edge share a pivot. Clear the moving elbow.
  const pitch=age==='Adult'&&part==='hook'?40*Math.PI/180:0
  const cs=Math.cos(pitch), sn=Math.sin(pitch)
  const path=shape.map(([x,y,z])=>A.clone().addScaledVector(new Vector3(cs*x+sn*y,cs*y-sn*x,z*(side||1)),ratio).multiplyScalar(H))
  const rad=shape.map(k=>[k[3]*H*ratio,k[4]*H*ratio])
  function tint(i,j,n){
   const c=gray?new Color(part==='tail'?0x9ba5b0:0xe6e9ed).multiplyScalar([.42,.69,.86,1,.96,.94,1][i]):new Color(palette[i])
   const rim=(j===0||j===n/2)
   if(rim&&part==='tail'&&i>1)c.lerp(new Color(gray?0xd9dfe5:0xffdd84),.64)
   return c
  }
  function push(p,c){pos.push(...p);rgb.push(c.r,c.g,c.b);joints.push(joint,0,0,0);weights.push(1,0,0,0);return pos.length/3-1}
  ribbon(path,rad,n,tint,push,idx)
  ranges.push({part,side,bone,start,count:pos.length/3-start,first,indices:idx.length-first})
 }
 const {hook=1,horn=1,tail=1}=settings
 const [a,b,c]=data.lengths.map((k,i)=>k*[handScale,scale,settings.finScale??scale][i])
 if(hook===1)for(const side of [1,-1])piece('hook',side,side===1?'wristR':'wristL',data.hand,hooks,a,ivory,14)
 if(horn===4){
  const joint=names.indexOf('head')
  if(joint<0)throw Error('Missing head')
  for(const {side,vertices,triangles} of moonPair(age,settings.moonHeight??scale).halves){
   const start=pos.length/3,first=idx.length
   for(const [i,p] of vertices.entries()){
    pos.push(...p.map(v=>v*data.height));joints.push(joint,0,0,0);weights.push(1,0,0,0)
    const tone=gray?new Color(0xadb7bf):new Color(ivory[Math.round(6*i/(vertices.length-1))])
    rgb.push(tone.r,tone.g,tone.b)
   }
   for(const k of triangles)idx.push(start+k)
   ranges.push({part:'horn',side,bone:'head',start,count:vertices.length,first,indices:triangles.length,id:'moon'})
  }
 }
 if(horn===1)piece('horn',0,'head',data.horn,keel,b,crest,14)
 if(tail===1){
  piece('tail',0,'tail5',data.rudder,blade,c,sail,14)
  piece('tail',0,'tail5',data.rudder,spur,c,sail,10)
 }
 // Loft a closed sweep on a moving orthogonal frame. Shared vertices at
 // the join keep the rim continuous. Correct winding even for mirrored tips.
 function loft(part,side,bone,origin,ratio,points,hint,color,n=12,cup=0,style) {
  const joint=names.indexOf(bone)
  if(joint<0)throw Error('Missing '+bone)
  const start=pos.length/3,first=idx.length,H=data.height, anchor=new Vector3(...origin)
  if(part==='hook')anchor.z*=side
  const pitch=part==='hook'&&age==='Adult'?31*Math.PI/180:0,cs=Math.cos(pitch),sn=Math.sin(pitch)
  const vertex=p=>new Vector3(cs*p[0]+sn*p[1],cs*p[1]-sn*p[0],p[2]*(side||1))
  const centers=points.map(row=>vertex(row).multiplyScalar(ratio).add(anchor).multiplyScalar(H))
  // Private trial. Only the centre and rim of the first ring change.
  const oldCenter = centers[0].clone()
  const refit = recess && age==='Adult' && (part==='hook'||part==='tail')
  if(refit) {
    if(part==='hook') centers[0].set(.477,.025,.4545*side).multiplyScalar(H).lerp(oldCenter,.08)
    else centers[0].set(-.45,.54,-.0505).multiplyScalar(H).lerp(oldCenter,.08)
  }
  function put(p,col){
   pos.push(...p);joints.push(joint,0,0,0);weights.push(1,0,0,0)
   const tone=gray?new Color(0xadb7bf).multiplyScalar(col):new Color(color[band]).multiplyScalar(col)
   rgb.push(tone.r,tone.g,tone.b)
   return pos.length/3-1
  }
  let t=vertex(hint).normalize(),prev,band=0,base=put(centers[0],.75)
  for(let i=0;i<points.length-1;i++){
   const ct=centers[i],d=centers[i+1].clone().sub(i<=1 ? oldCenter : centers[Math.max(0,i-1)]).normalize()
   const w=t.clone().cross(d).normalize()
   if(w.lengthSq()<.99)throw Error('Frame degeneracy')
   t=d.clone().cross(w).normalize()
   const row=[]
   band=Math.round(6*i/(points.length-1))
   for(let j=0;j<n;j++){
    const theta=2*Math.PI*j/n,x=Math.cos(theta),z=Math.sin(theta)
    const [,,,wide,depth]=points[i],ridge=1+.13*Math.cos(4*theta)*Math.sin(i*Math.PI/(points.length-1))
    const rib=style?.spiral?1+.115*Math.sin(3*theta-i*1.9):
      style?.shell?1+.11*Math.cos(5*theta+.45*i)+.048*Math.cos(i*Math.PI):1
    const p=ct.clone().addScaledVector(w,x*wide*ratio*H*rib)
      .addScaledVector(t,((z*ridge)+cup*x*x)*depth*ratio*H*rib)
    if(refit && i===0) p.lerp(ct,part==='hook'? .63 : .64)
    row.push(put(p,(.83+.17*Math.sin(.46*i))*(.9+.10*Math.abs(x))))
   }
   for(let j=0;j<n;j++){
    const k=(j+1)%n
    if(prev)idx.push(prev[j],prev[k],row[k],prev[j],row[k],row[j])
    else idx.push(base,row[k],row[j])
   }
   prev=row
  }
  band=6
  const tip=put(centers.at(-1),1)
  for(let j=0;j<n;j++)idx.push(tip,prev[j],prev[(j+1)%n])
  ranges.push({part,side,bone,start,count:pos.length/3-start,first,indices:idx.length-first})
 }
 // Twin spurs fork away from the load-bearing pad. The other choice
 // sweeps forward into a broad, arched shield with a fluted face.
 for(const side of [1,-1]){
  const hand=(pts,pal=ivory,n=12,arch=0)=>loft('hook',side,side>0?'wristR':'wristL',data.hand,a,pts,[0,0,1],pal,n,arch)
  if(hook===2){
   hand([[-.007,-.012,-.008,.018,.015],[0,.022,.012,.041,.031],[.003,.059,.025,.033,.024],
    [-.003,.103,.036,.025,.018],[-.017,.143,.053,.017,.012],[-.043,.18,.072,.011,.008],[-.083,.207,.089]])
   hand([[.0,.002,0,.014,.014],[.018,.029,.018,.031,.024],[.042,.048,.035,.026,.022],
    [.068,.071,.047,.022,.016],[.086,.103,.057,.014,.011],[.095,.135,.063]])
  }
  if(hook===3)hand([[-.006,-.012,-.007,.014,.013],[.009,.019,.012,.047,.04],[.022,.047,.032,.073,.039],
   [.032,.084,.055,.086,.034],[.035,.119,.067,.062,.026],[.032,.153,.07,.039,.019],
   [.018,.184,.072,.018,.009],[-.015,.205,.061]],crest,16,.62)
  // Horn pairs start inside the crown, never from the moving cheek or jaw.
  const temple=(pts,n=12,cupped=0)=>loft('horn',side,'head',data.horn,b,pts,[0,0,1],ivory,n,cupped)
  if(horn===2)temple([[-.016,-.045,.036,.019,.018],[-.017,-.011,.073,.052,.037],
   [-.021,.018,.104,.072,.033],[-.025,.056,.13,.084,.032],[-.036,.101,.143,.078,.03],
   [-.055,.14,.153,.058,.021],[-.082,.17,.174,.032,.012],[-.121,.204,.213]],16,1.06)
  const spread={Baby:1.27,Young:1.0,Adult:1.14}[age]
  if(horn===3)temple([[-.006,-.037,.025,.019,.016],[.001,.0,.051,.039,.031],
   [.003,.041,.076,.036,.03],[-.013,.084,.111,.029,.026],[-.048,.119,.145,.028,.024],
   [-.096,.133,.183,.025,.021],[-.147,.123,.216,.022,.018],[-.18,.093,.24,.018,.014],
   [-.188,.052,.255,.013,.009],[-.162,.008,.247]].map(([x,y,z,r,t],i)=>[x,y,z*(1+(spread-1)*Math.min(1,i/7)),r,t]))
  const fin=(pts,hint,n=12,arch=0)=>loft('tail',side,'tail5',data.rudder,c,pts,hint,sail,n,arch)
  if(tail===2)fin([[.018,-.034,.0,.016,.012],[-.002,-.004,.019,.047,.023],
   [-.026,.019,.064,.075,.021],[-.05,.035,.11,.08,.019],[-.063,.055,.153,.062,.016],
   [-.084,.081,.192,.04,.011],[-.125,.107,.225,.021,.008],[-.175,.128,.253]],[0,1,0],14,.6)
  if(tail===3){
   const j=side
   fin([[.012,-.033,0,.012,.014],[-.006,-.003,.008,.024,.022],
    [-.044,.026+j*.023,.025,.035,.022],[-.086,.06+j*.05,.044,.041,.018],
    [-.116,.092+j*.083,.057,.037,.015],[-.148,.119+j*.105,.064,.025,.012],
    [-.178,.154+j*.137,.058,.014,.007],[-.201,.188+j*.16,.049]],[0,0,1])
  }
 }
 if(tail===3)loft('tail',0,'tail5',data.rudder,c,
  [[.002,-.018,0,.015,.014],[-.023,.007,0,.027,.024],[-.075,.051,0,.039,.024],
   [-.13,.09,0,.043,.022],[-.18,.126,0,.038,.021],[-.232,.158,0,.026,.017],[-.305,.21,0]],[0,0,1],crest)

 seaForms(loft,data,age,{horn,hook,tail},[a,b,c],ivory,crest,sail)
 removeParts(root)
 if(!idx.length)return null
 const g=new BufferGeometry()
 g.setAttribute('position',new Float32BufferAttribute(pos,3))
 g.setAttribute('color',new Float32BufferAttribute(rgb,3))
 g.setAttribute('skinIndex',new Uint16BufferAttribute(joints,4))
 g.setAttribute('skinWeight',new Float32BufferAttribute(weights,4))
 g.setIndex(idx);g.computeVertexNormals()
 const mat=new MeshStandardMaterial({vertexColors:true,side:DoubleSide,roughness:.62,metalness:0})
 const out=new SkinnedMesh(g,mat)
 out.name='WyvernParts';out.userData={wyvernPreview:true,ranges,age,scale,handScale,recess,hook,horn,tail}
 out.castShadow=true;out.receiveShadow=true;out.frustumCulled=false
 out.bind(sk,mesh.bindMatrix);root.add(out)
 return out
}
