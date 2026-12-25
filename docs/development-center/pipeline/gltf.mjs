// Reads a GLB or glTF file and reports what is in it. Pure data in, facts out:
// no drawing, no network, no page. A number is either counted from the file or
// null. Anything odd becomes a finding instead of an exception.
const types={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},sizes={5120:1,5121:1,5122:2,5123:2,5125:4,5126:4}
// What the portal and the game can open today.
export const readable=Object.freeze(['KHR_materials_unlit','KHR_materials_clearcoat','KHR_materials_ior','KHR_materials_sheen','KHR_materials_specular','KHR_materials_transmission','KHR_materials_volume','KHR_materials_emissive_strength','KHR_materials_iridescence','KHR_materials_anisotropy','KHR_materials_dispersion','KHR_lights_punctual','KHR_texture_transform','KHR_mesh_quantization','KHR_draco_mesh_compression','EXT_texture_webp','EXT_mesh_gpu_instancing'])
export class ModelError extends Error{}
const text=b=>new TextDecoder('utf-8',{fatal:false}).decode(b),arr=x=>Array.isArray(x)?x:[],num=(x,d=0)=>Number.isFinite(x)?x:d
const base=u=>{const s=String(u).split(/[?#]/)[0].split(/[\\/]/).pop();try{return decodeURIComponent(s).toLowerCase()}catch{return s.toLowerCase()}}
export const baseName=base

export function openGLB(bytes){
  const v=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength)
  if(bytes.length<20||v.getUint32(0,true)!==0x46546c67)throw new ModelError('Filen er ikke en GLB-fil, selv om navnet sier det.')
  if(v.getUint32(4,true)!==2)throw new ModelError('GLB-filen bruker versjon '+v.getUint32(4,true)+'. Bare versjon 2 støttes.')
  const total=v.getUint32(8,true);let at=12,json=null,bin=null
  if(total>bytes.length)throw new ModelError('Filen er avkortet. Den skulle vært '+total+' byte, men er '+bytes.length+'. Last den ned på nytt.')
  while(at+8<=total){
    const n=v.getUint32(at,true),kind=v.getUint32(at+4,true);at+=8
    if(at+n>total)throw new ModelError('Innholdet i filen er skadet.')
    if(kind===0x4e4f534a&&!json)json=text(bytes.subarray(at,at+n));else if(kind===0x004e4942&&!bin)bin=bytes.subarray(at,at+n)
    at+=n
  }
  if(!json)throw new ModelError('Filen mangler beskrivelsen av modellen.')
  return {json:parse(json),bin}
}
function parse(s){let j;try{j=JSON.parse(s)}catch{throw new ModelError('Beskrivelsen av modellen kan ikke leses.')}if(!j||typeof j!=='object'||!j.asset)throw new ModelError('Filen er ikke en gyldig glTF-modell.');if(!/^2\./.test(String(j.asset.version)))throw new ModelError('Modellen bruker glTF '+j.asset.version+'. Bare versjon 2 støttes.');return j}
// The names of the files a glTF expects beside it.
export function needs(json){return [...arr(json.buffers),...arr(json.images)].map(x=>x?.uri).filter(u=>typeof u==='string'&&!u.startsWith('data:'))}

function fromData(uri){const i=uri.indexOf(',');try{const s=/;base64/i.test(uri.slice(0,i))?atob(uri.slice(i+1)):decodeURIComponent(uri.slice(i+1));return Uint8Array.from(s,c=>c.charCodeAt(0))}catch{return null}}
// Width and height straight from the picture's own header.
export function picture(b){
  if(!b||b.length<24)return null
  const v=new DataView(b.buffer,b.byteOffset,b.byteLength)
  if(v.getUint32(0)===0x89504e47)return {format:'PNG',width:v.getUint32(16),height:v.getUint32(20)}
  if(v.getUint16(0)===0xffd8){
    for(let i=2;i+9<b.length;){if(b[i]!==0xff){i++;continue}const m=b[i+1];if(m===0xff){i++;continue}if(m>=0xc0&&m<=0xcf&&![0xc4,0xc8,0xcc].includes(m))return {format:'JPEG',width:v.getUint16(i+7),height:v.getUint16(i+5)};if(m>=0xd0&&m<=0xd9||m===1){i+=2;continue}i+=2+v.getUint16(i+2)}
    return {format:'JPEG',width:null,height:null}
  }
  if(text(b.subarray(0,4))==='RIFF'&&text(b.subarray(8,12))==='WEBP'&&b.length>=30){
    const k=text(b.subarray(12,16))
    if(k==='VP8X')return {format:'WebP',width:1+(b[24]|b[25]<<8|b[26]<<16),height:1+(b[27]|b[28]<<8|b[29]<<16)}
    if(k==='VP8L'){const n=v.getUint32(21,true);return {format:'WebP',width:(n&0x3fff)+1,height:(n>>>14&0x3fff)+1}}
    if(k==='VP8 ')return {format:'WebP',width:v.getUint16(26,true)&0x3fff,height:v.getUint16(28,true)&0x3fff}
  }
  if(b[0]===0xab&&text(b.subarray(1,7))==='KTX 20'&&b.length>=28)return {format:'KTX2',width:v.getUint32(20,true),height:v.getUint32(24,true)}
  return null
}
const identity=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]
const multiply=(a,b)=>{const o=new Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o}
function matrix(n){
  if(Array.isArray(n.matrix)&&n.matrix.length===16)return n.matrix.map(x=>num(x))
  const [x,y,z,w]=n.rotation||[0,0,0,1],[a,b,c]=n.scale||[1,1,1],[tx,ty,tz]=n.translation||[0,0,0]
  return [(1-2*(y*y+z*z))*a,2*(x*y+z*w)*a,2*(x*z-y*w)*a,0,2*(x*y-z*w)*b,(1-2*(x*x+z*z))*b,2*(y*z+x*w)*b,0,2*(x*z+y*w)*c,2*(y*z-x*w)*c,(1-2*(x*x+y*y))*c,0,tx,ty,tz,1].map(v=>num(v))
}
const point=(m,x,y,z)=>[m[0]*x+m[4]*y+m[8]*z+m[12],m[1]*x+m[5]*y+m[9]*z+m[13],m[2]*x+m[6]*y+m[10]*z+m[14]]

// "files" maps lower-case base names to the bytes that came with the model.
export function analyse(bytes,ext,files=new Map()){
  const problems=[],bad=(id,text)=>{if(problems.length<60&&!problems.some(p=>p.id===id&&p.text===text))problems.push({id,text})}
  const {json,bin}=ext==='glb'?openGLB(bytes):{json:parse(text(bytes)),bin:null}
  const list=k=>arr(json[k])
  const buffers=list('buffers').map((b,i)=>{
    const got=typeof b?.uri==='string'?b.uri.startsWith('data:')?fromData(b.uri):files.get(base(b.uri)):i===0?bin:null
    // A stand-in for compressed data holds nothing of its own.
    if(!got&&b?.extensions?.EXT_meshopt_compression)return null
    if(!got){bad('buffer',b?.uri?'Filen «'+base(b.uri)+'» mangler. Legg den ved når du importerer.':'Modelldataene mangler i filen.');return null}
    if(got.length<num(b.byteLength)){bad('buffer','Modelldataene er kortere enn de skal være.')}
    return got
  })
  const view=i=>{const v=list('bufferViews')[i],b=v&&buffers[v.buffer];if(!v||!b)return null;const a=num(v.byteOffset),n=num(v.byteLength,-1);if(a<0||n<0||a+n>b.length){bad('view','En del av modelldataene peker utenfor filen.');return null}return {data:b.subarray(a,a+n),stride:num(v.byteStride)}}
  const accessor=i=>list('accessors')[i]
  // Reads one accessor as plain numbers, or null when the data is not there.
  function numbers(i,want){
    const a=accessor(i);if(!a||!types[a.type]||!sizes[a.componentType])return null
    const w=types[a.type],s=sizes[a.componentType],n=a.count;if(!Number.isInteger(n)||n<0||n>5e7)return null
    if(want&&w!==want)return null
    if(a.bufferView==null)return sparse(a,new Float32Array(n*w),w,n)
    const v=view(a.bufferView);if(!v)return null
    const step=v.stride||w*s,from=num(a.byteOffset);if(n&&from+(n-1)*step+w*s>v.data.length){bad('accessor','Modelldata mangler for en del av overflaten.');return null}
    const d=new DataView(v.data.buffer,v.data.byteOffset,v.data.byteLength),read={5120:p=>d.getInt8(p),5121:p=>d.getUint8(p),5122:p=>d.getInt16(p,true),5123:p=>d.getUint16(p,true),5125:p=>d.getUint32(p,true),5126:p=>d.getFloat32(p,true)}[a.componentType]
    const top={5120:127,5121:255,5122:32767,5123:65535}[a.componentType],k=a.normalized&&top?1/top:1,out=a.componentType===5125?new Uint32Array(n*w):new Float32Array(n*w)
    for(let e=0;e<n;e++)for(let c=0;c<w;c++)out[e*w+c]=read(from+e*step+c*s)*k
    return a.sparse?sparse(a,out,w,n):out
  }
  // A few values stored on their own on top of the rest.
  function sparse(a,out,w,n){
    if(!a.sparse)return out
    const s=a.sparse,m=s.count,at=view(s.indices?.bufferView),to=view(s.values?.bufferView),is=sizes[s.indices?.componentType],vs=sizes[a.componentType],i0=num(s.indices?.byteOffset),v0=num(s.values?.byteOffset)
    if(!Number.isInteger(m)||m<0||!at||!to||!is||i0+m*is>at.data.length||v0+m*w*vs>to.data.length||a.componentType!==5126)return null
    const I=new DataView(at.data.buffer,at.data.byteOffset),V=new DataView(to.data.buffer,to.data.byteOffset)
    for(let e=0;e<m;e++){const k=is===4?I.getUint32(i0+e*4,true):is===2?I.getUint16(i0+e*2,true):I.getUint8(i0+e);if(k>=n)return null;for(let c=0;c<w;c++)out[k*w+c]=V.getFloat32(v0+(e*w+c)*4,true)}
    return out
  }
  // Data nobody counts must still be inside the file, or no program can open it.
  function inside(i,what){
    if(i==null)return
    const a=accessor(i),w=types[a?.type],s=sizes[a?.componentType];if(!a||!w||!s||!Number.isInteger(a.count)||a.count<0){bad('accessor',what+' mangler data.');return}
    if(a.bufferView==null)return
    const raw=list('bufferViews')[a.bufferView];if(raw?.extensions?.EXT_meshopt_compression)return
    const v=view(a.bufferView);if(!v){bad('accessor',what+' mangler data.');return}
    if(a.count&&num(a.byteOffset)+(a.count-1)*(v.stride||w*s)+w*s>v.data.length)bad('accessor',what+' peker utenfor filen.')
  }
  // Pictures
  const images=list('images').map((im,i)=>{
    const data=im?.bufferView!=null?view(im.bufferView)?.data:typeof im?.uri==='string'?im.uri.startsWith('data:')?fromData(im.uri):files.get(base(im.uri)):null
    const name=String(im?.name||(im?.uri&&!im.uri.startsWith('data:')?base(im.uri):'Tekstur '+(i+1))).slice(0,80)
    if(!data){bad('texture',im?.uri&&!im.uri.startsWith('data:')?'Teksturen «'+base(im.uri)+'» mangler.':'Teksturen «'+name+'» mangler innhold.');return {name,format:null,width:null,height:null,bytes:null}}
    const p=picture(data);if(!p||!p.width||!p.height||p.format==='PNG'&&!text(data.subarray(-64)).includes('IEND'))bad('picture','Teksturen «'+name+'» kan ikke leses.')
    return {name,format:p?.format??null,width:p?.width??null,height:p?.height??null,bytes:data.length}
  })
  const used=new Set()
  const tex=(t,where)=>{if(t==null)return;const x=list('textures')[t.index];if(!x){bad('texture','Et materiale peker på en tekstur som ikke finnes.');return}const s=x.extensions?.EXT_texture_webp?.source??x.extensions?.KHR_texture_basisu?.source??x.source;if(s==null||!images[s])bad('texture','Et materiale peker på et bilde som ikke finnes.');else used.add(s)}
  for(const m of list('materials')){const p=m?.pbrMetallicRoughness||{};for(const t of [p.baseColorTexture,p.metallicRoughnessTexture,m?.normalTexture,m?.occlusionTexture,m?.emissiveTexture])tex(t);for(const e of Object.values(m?.extensions||{}))for(const t of Object.values(e||{}))if(t&&typeof t==='object'&&Number.isInteger(t.index))tex(t)}
  // Shapes, counted once per mesh and once per time it is drawn
  let packed=false,loose=0
  const meshes=list('meshes').map((mesh,mi)=>arr(mesh?.primitives).map(p=>{
    const a=accessor(p?.attributes?.POSITION),draco=p?.extensions?.KHR_draco_mesh_compression,meshopt=a&&list('bufferViews')[a.bufferView]?.extensions?.EXT_meshopt_compression
    if(!a){bad('position','En del av modellen mangler form.');return {vertices:0,triangles:0,min:null,max:null}}
    if(p.material!=null&&!list('materials')[p.material])bad('material','En del av modellen peker på et materiale som ikke finnes.')
    if(p.material==null)loose++
    if(!draco){for(const [k,i] of Object.entries(p.attributes))if(k!=='POSITION')inside(i,'Overflaten ('+String(k).slice(0,20)+')');for(const t of arr(p.targets))for(const i of Object.values(t||{}))inside(i,'En formendring')}
    const unit=a.normalized?1/({5120:127,5121:255,5122:32767,5123:65535}[a.componentType]||1):1
    const idx=p.indices!=null?accessor(p.indices):null;if(p.indices!=null&&!idx)bad('index','En del av modellen mangler trekanter.')
    const n=num(idx?.count,num(a.count)),mode=p.mode??4,triangles=mode===4?Math.floor(n/3):mode===5||mode===6?Math.max(0,n-2):0
    const out={points:p.attributes.POSITION,vertices:num(a.count),triangles,uv:p.attributes.TEXCOORD_0!=null,normal:p.attributes.NORMAL!=null,skin:p.attributes.JOINTS_0!=null,min:arr(a.min).length===3?a.min.map(x=>num(x)*unit):null,max:arr(a.max).length===3?a.max.map(x=>num(x)*unit):null,positions:null}
    if(draco||meshopt){packed=true;return out}
    const xyz=numbers(p.attributes.POSITION,3)
    if(!xyz){bad('position','Formen kan ikke leses for en del av modellen.');return out}
    let wrong=0;for(let i=0;i<xyz.length;i++)if(!Number.isFinite(xyz[i]))wrong++
    if(wrong){bad('nan',wrong+' koordinater i modellen er ugyldige tall.');return out}
    if(idx){const t=numbers(p.indices,1);if(t){let high=-1,flat=0;for(let i=0;i<t.length;i++)if(t[i]>high)high=t[i];if(high>=out.vertices)bad('index','Noen trekanter peker på punkter som ikke finnes.');if(mode===4){for(let i=0;i+2<t.length;i+=3)if(t[i]===t[i+1]||t[i+1]===t[i+2]||t[i]===t[i+2])flat++;out.flat=flat}}}
    out.positions=xyz;if(out.skin)out.joints=numbers(p.attributes.JOINTS_0,4),out.weights=numbers(p.attributes.WEIGHTS_0,4)
    return out
  }))
  // Where every node stands at rest, for skeletons.
  const world=new Map(),parentOf=new Map();list('nodes').forEach((n,i)=>{for(const c of arr(n?.children))if(!parentOf.has(c))parentOf.set(c,i)})
  function placed(i,depth=0){if(world.has(i))return world.get(i);const n=list('nodes')[i];if(!n||depth>500)return identity;const p=parentOf.get(i),m=p==null?matrix(n):multiply(placed(p,depth+1),matrix(n));world.set(i,m);return m}
  const skins=list('skins').map(s=>{const inv=(inside(s?.inverseBindMatrices,'Skjelettet'),s?.inverseBindMatrices!=null)?numbers(s.inverseBindMatrices,16):null;return arr(s?.joints).map((j,k)=>multiply(placed(j),inv&&inv.length>=k*16+16?[...inv.subarray(k*16,k*16+16)]:identity))})
  // One mesh drawn many times from a list of places.
  function repeats(n){
    const a=n.extensions?.EXT_mesh_gpu_instancing?.attributes;if(!a)return null
    const t=a.TRANSLATION!=null&&numbers(a.TRANSLATION,3),q=a.ROTATION!=null&&numbers(a.ROTATION,4),s=a.SCALE!=null&&numbers(a.SCALE,3),count=Math.min(2e5,Math.max(t?t.length/3:0,q?q.length/4:0,s?s.length/3:0))
    return count?Array.from({length:count},(_,i)=>matrix({translation:t?[...t.subarray(i*3,i*3+3)]:null,rotation:q?[...q.subarray(i*4,i*4+4)]:null,scale:s?[...s.subarray(i*3,i*3+3)]:null})):null
  }
  // Walk the scene. A node may only be reached once.
  const nodes=list('nodes'),scene=list('scenes')[num(json.scene)],seen=new Set(),low=[Infinity,Infinity,Infinity],high=[-Infinity,-Infinity,-Infinity],names=[]
  const counted=new Set();let drawn=0,vertices=0,triangles=0,degenerate=0,exact=true,instances=0,cut=false
  const roots=scene?arr(scene.nodes):nodes.map((_,i)=>i).filter(i=>!nodes.some(n=>arr(n?.children).includes(i)))
  if(!list('meshes').length)bad('empty','Filen inneholder ingen modell.');else if(!roots.length)bad('empty','Modellen er ikke lagt inn i scenen.')
  const stack=roots.map(i=>[i,identity,0]),budget={n:4e7}
  while(stack.length){
    const [i,parent,depth]=stack.pop(),n=nodes[i]
    if(!n){bad('node','Scenen peker på en del som ikke finnes.');continue}
    if(seen.has(i)){bad('node','Oppbygningen av modellen går i ring.');continue}
    seen.add(i);if(depth>500){cut=true;continue}
    const m=multiply(parent,matrix(n)),mesh=n.mesh!=null?meshes[n.mesh]:null
    if(n.mesh!=null&&!mesh)bad('node','En del av modellen peker på en form som ikke finnes.')
    if(mesh){
      const copies=repeats(n);instances+=copies?.length??1;if(names.length<40)names.push(String(n.name||list('meshes')[n.mesh].name||'').slice(0,60))
      // A skinned mesh ignores its own node and follows its bones instead.
      const at=n.skin!=null?identity:m
      for(const p of mesh){
        drawn++;if(!counted.has(p.points)){counted.add(p.points);vertices+=p.vertices}triangles+=p.triangles*(copies?.length??1);degenerate+=p.flat||0
        const put=(x,y,z,m)=>{const q=point(m,x,y,z);for(let k=0;k<3;k++){if(q[k]<low[k])low[k]=q[k];if(q[k]>high[k])high[k]=q[k]}},grow=(x,y,z)=>put(x,y,z,at)
        const corners=f=>{for(const x of [p.min[0],p.max[0]])for(const y of [p.min[1],p.max[1]])for(const z of [p.min[2],p.max[2]])f(x,y,z)}
        const bones=n.skin!=null&&skins[n.skin]
        if(copies){
          if(p.positions&&!p.min){p.min=[Infinity,Infinity,Infinity];p.max=[-Infinity,-Infinity,-Infinity];for(let e=0;e<p.positions.length;e++){const k=e%3;p.min[k]=Math.min(p.min[k],p.positions[e]);p.max[k]=Math.max(p.max[k],p.positions[e])}}
          exact=false;if(p.min&&p.max)for(const c of copies.slice(0,20000)){const q=multiply(at,c);corners((x,y,z)=>put(x,y,z,q))}
        }else if(bones&&p.positions&&p.joints&&p.weights&&budget.n>0){
          budget.n-=p.positions.length*4
          for(let e=0,w=0;e<p.positions.length;e+=3,w+=4){
            let X=0,Y=0,Z=0,sum=0
            for(let k=0;k<4;k++){const f=p.weights[w+k];if(!(f>0))continue;const b=bones[p.joints[w+k]];if(!b)continue;const q=point(b,p.positions[e],p.positions[e+1],p.positions[e+2]);X+=q[0]*f;Y+=q[1]*f;Z+=q[2]*f;sum+=f}
            if(sum>0)grow(X/sum,Y/sum,Z/sum)
          }
        }else if(p.positions&&budget.n>0){budget.n-=p.positions.length;for(let e=0;e<p.positions.length;e+=3)grow(p.positions[e],p.positions[e+1],p.positions[e+2])}
        else if(p.min&&p.max){exact=false;if(bones)for(const b of bones)corners((x,y,z)=>put(x,y,z,b));else corners(grow)}
        else exact=false
      }
    }
    for(const c of arr(n.children))stack.push([c,m,depth+1])
  }
  if(cut)bad('node','Modellen har for mange nivåer til å kontrolleres helt.')
  const joints=new Set(list('skins').flatMap(s=>arr(s?.joints)));for(const j of joints)if(!nodes[j])bad('skin','Skjelettet peker på et ledd som ikke finnes.')
  const animations=list('animations').map((a,i)=>{let end=0;for(const s of arr(a?.samplers)){const t=accessor(s?.input);inside(s?.input,'En animasjon');inside(s?.output,'En animasjon');if(!t){bad('animation','En animasjon mangler tidspunkter.');continue}end=Math.max(end,num(arr(t.max)[0]))}for(const c of arr(a?.channels))if(c?.target?.node!=null&&!nodes[c.target.node])bad('animation','En animasjon styrer en del som ikke finnes.');return {name:String(a?.name||'Animasjon '+(i+1)).slice(0,80),seconds:Math.round(end*1000)/1000,channels:arr(a?.channels).length}})
  const box=low[0]<=high[0]?{min:low.map(round),max:high.map(round),size:low.map((x,k)=>round(high[k]-x)),exact}:null
  const required=arr(json.extensionsRequired).map(String)
  const all=meshes.flat()
  return {format:ext==='glb'?'GLB':'glTF',generator:String(json.asset.generator||'').slice(0,120)||null,
    vertices,triangles,meshes:list('meshes').length,instances,drawCalls:drawn,materials:list('materials').length,withoutMaterial:loose,degenerate,
    withoutUV:all.filter(p=>!p.uv).length,withoutNormals:all.filter(p=>!p.normal).length,morphTargets:Math.max(0,...list('meshes').flatMap(m=>arr(m?.primitives).map(p=>arr(p?.targets).length))),
    textures:images,unusedTextures:images.length-[...used].length,skeletons:list('skins').length,bones:joints.size,skinnedParts:all.filter(p=>p.skin).length,animations,box,names:names.filter(Boolean),compressed:packed,
    extensions:arr(json.extensionsUsed).map(String).slice(0,30),unreadable:required.filter(e=>!readable.includes(e)),problems}
}
const round=x=>Math.round(x*1e5)/1e5
