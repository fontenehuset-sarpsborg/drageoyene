// Havbris • optional sea-glass frills. Bind to the unmodified reference body
// once before the jaw remesh. The animation and the source skin stay intact.
import {Vector3, BufferGeometry, Float32BufferAttribute, Uint16BufferAttribute,
        MeshStandardMaterial, SkinnedMesh, Color, DoubleSide, DynamicDrawUsage} from 'three'
import {crestProfile} from './crest-forms.mjs'

// Skin landmarks in units of standing height. Body vertices supply both the
// actual mount point and all four weights, including the joints at the ankles.
const profiles = {
  Baby:  {height:3.03347468376, count:14769, growth:.82,
          neck:[.260,.450,.102], back:[.039,.431,0], feet:[.006,.093,.236]},
  Young: {height:4.249136925, count:15508, growth:.92,
          neck:[.367,.531,.078], back:[.085,.503,0], feet:[.091,.083,.170]},
  Adult: {height:5.6806640625, count:11475, growth:1,
          neck:[.363,.546,.068], back:[.1405,.4528,0], feet:[.178,.100,.169]}
}
const ink=0x064368,lagoon=0x017ba5,tide=0x19c2cf,foam=0x9df5e8,sand=0xffc064,pearl=0xfff1c5

// Relative path, half-width, half-thickness and band colour. Negative X is aft.
// A swept gill under the cheek, a curved dorsal sail and a low paired spur.
const shapes = {
 neck:[
    [-.005,-.004,-.018,.007,.005,ink],
    [ .001,-.001, .001,.020,.011,lagoon],
    [ .000, .000, .017,.026,.013,tide],
    [-.009,-.001, .032,.024,.011,tide],
    [-.022,-.003, .048,.018,.008,foam],
    [-.036,-.002, .059,.009,.005,sand],
    [-.051, .004, .066,0,0,pearl]],
 back:[
    [ .000,-.005,0,.003,.002,ink],
    [ .000, .002,0,.029,.007,lagoon],
    [-.005, .030,0,.041,.008,tide],
    [-.012, .058,0,.040,.008,tide],
    [-.023, .082,0,.029,.007,foam],
    [-.041, .101,0,.013,.004,sand],
    [-.065, .116,0,0,0,pearl]],
 feet:[
    [-.002,-.007,-.016,.006,.004,ink],
    [ .000, .000, .003,.015,.010,lagoon],
    [-.009, .008, .020,.018,.012,tide],
    [-.023, .015, .032,.013,.009,sand],
    [-.042, .019, .040,.007,.005,pearl],
    [-.057, .026, .043,0,0,pearl]]
}

function locate(body, profile, part, side) {
  const {position,skinIndex,skinWeight}=body.geometry.attributes
  const H=profile.height
  const target=new Vector3(...profile[part])
  if(side)target.z*=side
  const v=new Vector3()
  let closest=-1, dist=.004**2
  for(let i=0;i<position.count;i++){
    const d=v.fromBufferAttribute(position,i).divideScalar(H).distanceToSquared(target)
    if(d<dist){dist=d;closest=i}
  }
  if(closest<0)throw Error('Missing Wyvern mount '+part+'/'+side)
  const origin=new Vector3().fromBufferAttribute(position,closest).divideScalar(H)
  const read=a=>[0,1,2,3].map(j=>a.getComponent(closest,j))
  return {part,side,origin,vertex:closest,joints:read(skinIndex),weights:read(skinWeight)}
}

function sweep(buffers,mount,profile,id){
  const {vertices,indices,joints,weights,colors,ranges}=buffers
  const {part,side,origin,vertex}=mount
  const start=vertices.length/3, first=indices.length
  const gain=part==='back'&&profile===profiles.Baby ? .49 : profile.growth, n=part==='feet'?10:12
  const rows=id===1?shapes[part]:[...shapes[part].slice(0,2),...crestProfile(part,id)]
  const axis=part==='back'?new Vector3(1,0,0):new Vector3(0,1,0)
  const path=rows.map(([x,y,z])=>origin.clone().addScaledVector(new Vector3(x,y,z*(side||1)),gain))
  if(id!==1 && profile===profiles.Baby){
    // The hatchling's shoulder is closer to the sail. Its feet have
    // a flared outer pad, so rake the free ends of the spurs upwards.
    const height=rows.at(-1)[1]
    for(const p of path.slice(2)){
      if(part==='back' && height>.112)p.y=origin.y+(p.y-origin.y)*.112/height
      const out=Math.max(0,(p.z-origin.z)*side-.009)
      if(part==='feet')p.y+=out*.47
      if(part==='neck' && id===5){
        p.y+=out*.23
        p.z+=out*side*.55
      }
    }
  }
  if([5,11].includes(id) && part==='neck'){
    for(const p of path.slice(2)){
      p.y=origin.y+(p.y-origin.y)*.56
      p.z+=(p.z-origin.z)*.16
    }
  }
  if(part==='back' && profile===profiles.Adult){
    // Keep the embedded root forward of the moving wing seam. Curve aft
    // between the two existing dorsal fins as the sail clears the shoulders.
    const offset=[0,0,.012,.028,.042,.047,.048]
    path.forEach((p,i)=>{p.x-=id===1?offset[i]:Math.min(.048,Math.max(0,rows[i][1]-.003)*.51)})
    path[0].lerp(origin,.6)
  }
  function emit(p,c) {
    const index=vertices.length/3
    vertices.push(...p.clone().multiplyScalar(profile.height))
    joints.push(...mount.joints);weights.push(...mount.weights)
    colors.push(c.r,c.g,c.b)
    return index
  }
  const base=emit(path[0],new Color(ink))
  let last
  for(let i=0;i<rows.length-1;i++){
    const tangent=path[i+1].clone().sub(path[Math.max(i-1,0)]).normalize()
    // Parallel sections keep broad scallops from folding at tight turns.
    if(id!==1){
      if(part==='back')tangent.set(0,1,0)
      else tangent.set(-.45,0,side).normalize()
    }
    const normal=tangent.clone().cross(axis).normalize()
    const span=normal.clone().cross(tangent)
    const ring=[],[, , ,width,depth,color]=rows[i]
    const localScale=i===0 && part==='back' && profile===profiles.Adult ? .4 : gain
    for(let j=0;j<n;j++){
      const a=j*2*Math.PI/n, x=Math.cos(a), z=Math.sin(a)
      const p=path[i].clone().addScaledVector(span,width*x*localScale)
      // Raise the two outer rays of a fork above its inset centre.
      if(id===7 && side && i>=rows.length-4){
        // The lower adult swallowtail ray passes the shoulder on the downstroke.
        const trim=part==='feet'||(profile===profiles.Adult && x<0)
        const ray=Math.abs(x)**2*gain*(trim?.8:1)
        const cut=[.009,.025,.034][i-rows.length+4]*ray
        p.x-=cut;p.z+=cut*side*.63
      }
      // Slight keel along both faces catches a highlight when turning.
      p.addScaledVector(normal,depth*z*(1+.24*Math.abs(z)**8)*localScale)
      const c=new Color(color??(i===rows.length-2?sand:i===rows.length-3?foam:tide))
      if(i>0 && j===0)c.lerp(new Color(sand),.8)
      else if(j===n/2)c.multiplyScalar(.66)
      else if(Math.abs(z)>.96)c.lerp(new Color(foam),.23)
      ring.push(emit(p,c))
    }
    for(let j=0;j<n;j++){
      const k=(j+1)%n
      if(i===0)indices.push(base,ring[k],ring[j])
      else indices.push(last[j],last[k],ring[k],last[j],ring[k],ring[j])
    }
    last=ring
  }
  const tip=emit(path.at(-1),new Color(pearl))
  for(let j=0;j<n;j++)indices.push(tip,last[j],last[(j+1)%n])
  ranges.push({part,side,vertex,start,first,count:vertices.length/3-start,indices:indices.length-first})
}

export function makeAccents(root,age){
  const profile=profiles[age]
  const body=root.children.find(m=>m.name==='Wyvern' && m.isSkinnedMesh)
  if(!profile || body?.geometry.attributes.position.count!==profile.count)throw Error('Wyvern accent profile mismatch')
  const mounts=Object.keys(shapes).flatMap(part=>(part==='back'?[0]:[1,-1]).map(side=>locate(body,profile,part,side)))
  const rig=body.skeleton
  let active=null,rest=null
  function select(settings={}){
    if(body.parent!==root || body.skeleton!==rig)throw Error('Changed Wyvern rig')
    const chosen={neck:0,back:0,feet:0}
    for(const [name,value] of Object.entries(settings)){
      const id=typeof value==='boolean'?Number(value):value
      if(!Object.hasOwn(shapes,name)||!Number.isInteger(id)||id<0||id>12)throw TypeError('Invalid accent '+name)
      chosen[name]=id
    }
    const b={vertices:[],indices:[],joints:[],weights:[],colors:[],ranges:[]}
    for(const mount of mounts)if(chosen[mount.part])sweep(b,mount,profile,chosen[mount.part])
    const old=root.children.find(m=>m.userData?.wyvernAccents)
    if(old){root.remove(old);old.geometry.dispose();old.material.dispose()}
    active=rest=null
    if(!b.indices.length)return null
    const g=new BufferGeometry()
    g.setAttribute('position',new Float32BufferAttribute(b.vertices,3).setUsage(DynamicDrawUsage))
    g.setAttribute('skinIndex',new Uint16BufferAttribute(b.joints,4))
    g.setAttribute('skinWeight',new Float32BufferAttribute(b.weights,4))
    g.setAttribute('color',new Float32BufferAttribute(b.colors,3))
    g.setIndex(b.indices);g.computeVertexNormals()
    const mat=new MeshStandardMaterial({vertexColors:true,roughness:.53,metalness:.04,side:DoubleSide})
    const m=new SkinnedMesh(g,mat)
    m.name='WyvernAccents'
    m.userData={wyvernAccents:true,age,ranges:b.ranges,...chosen}
    m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false
    m.bind(rig,body.bindMatrix)
    root.add(m)
    active=m;rest=g.attributes.position.array.slice()
    select.sync()
    return m
  }
  // Call just after the muscle pass. The skin weights still carry the pose.
  // Read absolute offsets from the landmark to avoid drift across play/seek.
  const delta=new Vector3()
  select.sync=()=>{
    if(active?.parent!==root)return
    const surface=body.geometry.attributes.position, pos=active.geometry.attributes.position
    for(const r of active.userData.ranges){
      const mount=mounts.find(m=>m.vertex===r.vertex)
      delta.fromBufferAttribute(surface,r.vertex).addScaledVector(mount.origin,-profile.height)
      for(let j=r.start;j<r.start+r.count;j++){
        pos.setXYZ(j,rest[j*3]+delta.x,rest[j*3+1]+delta.y,rest[j*3+2]+delta.z)
      }
    }
    pos.needsUpdate=true
  }
  return select
}
