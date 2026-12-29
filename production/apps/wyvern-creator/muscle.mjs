// Havbris / Wyvern C, C, D. Five anatomical fields in local, unposed space.
// Bind once after attaching the head, wrist and tail details. Install bite last.
// Mixer -> set -> bite.set -> updateMatrixWorld. Remove in reverse order.
import { DynamicDrawUsage } from 'three'
const records={
  // [chest centre, half-length, half-height],
  // scapula, dorsal arch, neck centreline (low to high), thigh.
  Baby:{H:3.03347468376,N:14769,feet:.122,stop:.492,
    chest:[.168,.287,.299,.202],shoulder:[.022,.362,.18,.218,.134,.172],
    back:[.038,.397,.222,.121],neck:[.242,.219,.315,.43,.492,.17],
    thigh:[.012,.214,.157,.155,.117,.124],gain:.84},
  Young:{H:4.249136925,N:15508,feet:.125,stop:.642,
    chest:[.255,.408,.263,.22],shoulder:[.174,.498,.148,.194,.155,.151],
    back:[.137,.487,.24,.126],neck:[.337,.309,.413,.554,.672,.14],
    thigh:[.124,.284,.118,.141,.176,.11],gain:.99},
  Adult:{H:5.6806640625,N:11475,feet:.126,stop:.582,
    chest:[.29,.371,.272,.203],shoulder:[.205,.458,.168,.226,.169,.166],
    back:[.139,.463,.261,.152],neck:[.347,.317,.416,.544,.656,.175],
    thigh:[.204,.268,.134,.138,.155,.118],gain:1.05}
}
export const groups=Object.freeze(['chest','shoulders','back','neck','thighs'])
const bound=(v,lo,hi)=>Math.max(lo,Math.min(hi,v))
const ease=(a,b,x)=>{const s=bound((x-a)/(b-a),0,1);return s*s*(3-2*s)}
const bell=(d,r,inner=.23)=>ease(r,r*inner,Math.abs(d))
// Identical offsets at UV seams and across the separate adult wing mesh.
// No modification of the toes, wrist, tail fan, face or pivots.
function field(spec,x,y,z,out){
  const side=Math.abs(z), lock=ease(spec.feet,spec.feet+.085,y)*ease(spec.stop,spec.stop-.115,y)*spec.gain
  if(!lock||side>.36||x<-.19||x>.59)return out.fill(0)
  const [cx,cy,cw,ch]=spec.chest
  // Keep the folded web away from the body. The adult shoulder has
  // a sewn-in seam and the juveniles have continuous membranes.
  const baby=spec===records.Baby,adult=spec===records.Adult
  const armpit=spec===records.Young?
    1-ease(.415,.555,y)*ease(.271,.165,x)*ease(.068,.144,side):1
  const guard=lock*armpit*ease(baby?-.13:.021,baby?.04:.145,x)
    *ease(baby?.304:.282,baby?.134:.121,side)
  const p=guard*ease(cx-.19,cx+.08,x)*bell(x-cx,cw+.09,.62)
    *bell(y-cy-.03,ch+.02,.06)
  // Push the breastbone forward, make a pair of rounded pectorals.
  out[0]=p*(.032+.003*bell(side-.082,.092))
  out[1]=p*(.069*(y-cy)+.002)
  out[2]=p*z*.207
  const [sx,sy,sz,sw,sh,sd]=spec.shoulder
  const s=guard*bell(x-sx,sw+.016,.15)*bell(y-sy,sh+.02,.15)*bell(side-sz,sd+.012,.29)
  out[3]=s*(.074*(x-sx)+.003)
  out[4]=s*(.014+.061*(y-sy))
  out[5]=s*z*.109
  const [bx,by,bw,bh]=spec.back
  const b=guard*bell(x-bx,bw,.22)*bell(y-by,bh+.015,.36)*bell(side,.185,.36)
  out[6]=b*-.007
  out[7]=b*.013
  out[8]=b*z*.083
  const [nx1,nx2,low,peak,high,r]=spec.neck
  const dx=x-(nx1+(nx2-nx1)*ease(low,high,y))
  const n=guard*ease(low-.024,peak-.044,y)*bell(dx,r*1.32,.43)*bell(side,r+.025,.47)
  out[9]=n*(dx*.262-.004)
  out[10]=n*.003
  out[11]=n*z*.261
  const [tx,ty,tz,tw,th,td]=spec.thigh
  const t=lock*(adult?.5:1)*ease(.054,.128,side)*bell(x-tx,tw,.41)*bell(y-ty,th,.29)*bell(side-tz,td,.41)
  out[12]=t*(.201*(x-tx)+.002)
  out[13]=t*(.074*(y-ty)+.005)
  out[14]=t*(.146*(side-tz)+.008)*Math.sign(z)
  if(spec===records.Young){
    const safe=ease(.07,.147,x)
    for(let i=0;i<15;i++)out[i]*=safe
  }
  if(adult){
    // Thin dorsal crest and the layered wing roots need a wider protection zone.
    const front=ease(.263,.424,x)
    const guardWing=1-ease(.268,.387,y)*(1-front)
    const gate=guardWing*(1-.14*ease(.317,.415,y))
    for(let i=0;i<12;i++)out[i]*=gate
    // Let the top of the shoulders lift around the fixed root.
    const rise=ease(.416,.533,y)*ease(.041,.156,side)*ease(.281,.185,side)
    out[4]+=s*.011*rise
    out[5]+=s*.046*z*rise
    out[7]+=b*.009*rise
  }
  return out
}
function prepare(mesh,spec){
  const base=mesh.geometry
  const a=base.attributes.position,b=base.attributes.normal,H=spec.H
  if(!base.morphTargetsRelative && base.morphAttributes.position?.length)throw Error('Relative targets expected')
  const offsets=[],index=[],d=new Float64Array(15),l=new Float64Array(15),r=new Float64Array(15)
  const grad=new Float64Array(15),eps=.00025
  for(let i=0;i<a.count;i++){
    const x=a.getX(i)/H,y=a.getY(i)/H,z=a.getZ(i)/H
    field(spec,x,y,z,d)
    // Young C has a folded lip at the sternum. Its lower edge is only
    // 0.00049 H below the upper edge. Ease the lower side by 0.5% so
    // the two layers keep their order in hover and landing.
    if(spec===records.Young && i===1382) {
      if(Math.abs(x-.41891)>.00002||Math.abs(y-.46312)>.00002||Math.abs(z-.05691)>.00002)
        throw Error('Unknown Young sternum layout')
      for(let k=0;k<15;k++)d[k]*=.995
    }
    if(!d.some(Boolean))continue
    index.push(i)
    // First order inverse-transpose normal correction. Preserve the authored
    // normal (including sharp edges); the regular morph and skin stages follow.
    for(let axis=0;axis<3;axis++){
      const dx=axis===0?eps:0,dy=axis===1?eps:0,dz=axis===2?eps:0
      field(spec,x+dx,y+dy,z+dz,r);field(spec,x-dx,y-dy,z-dz,l)
      for(let k=0;k<15;k+=3)grad[k+axis]=-((r[k]-l[k])*b.getX(i)+(r[k+1]-l[k+1])*b.getY(i)+(r[k+2]-l[k+2])*b.getZ(i))/(2*eps)
    }
    for(let k=0;k<15;k+=3)offsets.push(d[k]*H,d[k+1]*H,d[k+2]*H,grad[k],grad[k+1],grad[k+2])
  }
  const values=new Float32Array(offsets),ids=new Uint32Array(index)
  const geo=base.clone()
  for(const attr of [geo.attributes.position,geo.attributes.normal])attr.setUsage(DynamicDrawUsage)
  const cull=mesh.frustumCulled
  mesh.geometry=geo
  mesh.frustumCulled=false
  function apply(w,zero){
    const {position:p,normal:q}=mesh.geometry.attributes
    for(let j=0,k=0;j<ids.length;j++){
      const i=ids[j]
      let x=a.getX(i),y=a.getY(i),z=a.getZ(i),nx=b.getX(i),ny=b.getY(i),nz=b.getZ(i)
      if(!zero){
        for(let h=0;h<5;h++,k+=6){
          const m=w[h]
          x+=values[k]*m;y+=values[k+1]*m;z+=values[k+2]*m
          nx+=values[k+3]*m;ny+=values[k+4]*m;nz+=values[k+5]*m
        }
        const inv=1/(Math.sqrt(nx*nx+ny*ny+nz*nz)||1)
        nx*=inv;ny*=inv;nz*=inv
      }
      p.setXYZ(i,x,y,z);q.setXYZ(i,nx,ny,nz)
    }
    p.needsUpdate=true;q.needsUpdate=true
  }
  return {apply,points:ids.length,dispose(){
    mesh.frustumCulled=cull;mesh.geometry=base;geo.dispose()
  }}
}
const installed=new WeakSet()
const flex=[.099,.127,.065,.069,.092],lag=[-.15,0,-.54,-.9,2.28]
export function attachMuscle(scene,age){
  const spec=records[age], body=scene.getObjectByName('Wyvern'),wing=scene.getObjectByName('Fitted')
  if(!spec||!body?.isSkinnedMesh||body.geometry.attributes.position.count!==spec.N||
      (age==='Adult'&&wing?.geometry?.attributes?.position.count!==3690))throw Error('Unknown Havbris body or installation order')
  if(installed.has(body))throw Error('Already attached')
  const active=[body,...(age==='Adult'?[wing]:[])].map(m=>prepare(m,spec))
  installed.add(body)
  const previous=new Float64Array(5),weights=previous.slice()
  let disposed=false
  return {points:active.reduce((s,v)=>s+v.points,0),
    set(value=0,phase=0,effort=0){
      if(disposed)throw Error('Detached')
      if(!Number.isFinite(phase)||!Number.isFinite(effort))throw Error('Invalid motion')
      effort=bound(effort,0,1)
      let changed=false,zero=true
      for(let k=0;k<5;k++){
        const raw=typeof value==='number'?value:value[groups[k]]??0
        if(!Number.isFinite(raw))throw Error('Invalid build')
        const v=bound(raw,-1,1)
        const pulse=effort*flex[k]*Math.sin(2*Math.PI*(phase%1)+lag[k])
        weights[k]=v*(v<0?.77:1)+pulse*(1-.35*Math.abs(v))
        if(weights[k]!==previous[k])changed=true
        if(weights[k]!==0)zero=false
      }
      if(!changed)return
      for(const m of active)m.apply(weights,zero)
      previous.set(weights)
    },
    dispose(){
      if(disposed)return
      for(const m of active)m.dispose()
      installed.delete(body);disposed=true
    }}
}
