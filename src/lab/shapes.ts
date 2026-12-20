// Four compact battle silhouettes. The whole body is skinned as one draw call
// by the lab renderer. All proportions are in the same units as the Cove rigs.
import * as T from 'three'

type V=[number,number,number]
type Knot=[...V,number,number?]
type Mode='idle'|'walk'|'flight'|'strike'
const {sin,cos,PI,min,max}=Math
const sides=[-1,1]
const vec=(a:V)=>new T.Vector3(...a)

function joint(parent:T.Group,name:string,at:V=[0,0,0]){
  const node=new T.Group()
  node.name=name
  node.position.set(...at)
  parent.add(node)
  return node
}

// A stroke is a curved tube of elliptical sections. Wide strokes make fins,
// narrow ones draw the smile and an open, tapering profile makes the flame.
function sculpt(small:boolean){
  const matte=new T.MeshStandardMaterial({roughness:.55,vertexColors:true})
  const gloss=new T.MeshStandardMaterial({roughness:.18,vertexColors:true})
  const shine=new T.MeshBasicMaterial({vertexColors:true})
  const parts=new Map<T.Group,Map<T.Material,{p:number[],n:number[],c:number[],f:number[]}>>()
  function attach(g:T.Group,geo:T.BufferGeometry,tint:string,light=false){
    const mat=light?shine:(g.name==='Eyes'||g.name==='Far eye')?gloss:matte
    if(!parts.has(g))parts.set(g,new Map())
    const byMat=parts.get(g)!
    if(!byMat.has(mat))byMat.set(mat,{p:[],n:[],c:[],f:[]})
    const {p,n,c,f}=byMat.get(mat)!,offset=p.length/3
    const {position,normal}=geo.attributes
    const color=new T.Color('#'+tint)
    for(let j=0;j<position.count;j++){
      p.push(position.getX(j),position.getY(j),position.getZ(j))
      const y=normal.getY(j)
      n.push(normal.getX(j),y,normal.getZ(j))
      const shade=light?0:max(0,.38-y)*.391
      c.push(color.r*(1-shade),color.g*(1-shade),color.b*(1-shade*.36)+.02*shade)
    }
    for(const i of geo.index!.array)f.push(i+offset)
    geo.dispose()
  }
  function oval(g:T.Group,at:V,size:V,color:string,roll=0,yaw=0,rings=12,light=false){
    const n=small?max(6,rings-4):rings
    const geo=new T.SphereGeometry(1,n,Math.ceil(n/2))
    geo.scale(...size).rotateZ(roll).rotateY(yaw).translate(...at)
    attach(g,geo,color,light)
  }
  function sweep(g:T.Group,rows:Knot[],color:string,n=10,light=false){
    if(small)n=max(5,n-3)
    const path=new T.CatmullRomCurve3(rows.map(([x,y,z])=>vec([x,y,z])),false,'catmullrom',.4)
    const shape=new T.CatmullRomCurve3(rows.map(([,,,a,b])=>vec([a,b??a,0])),false,'catmullrom',.4)
    const z=new T.Vector3(0,0,1),y=new T.Vector3()
    const steps=(rows.length-1)*(small?1:2),verts:number[]=[],ix:number[]=[]
    for(let i=0;i<=steps;i++){
      const u=i/steps,t=path.getTangent(u),p=path.getPoint(u),r=shape.getPoint(u)
      y.crossVectors(z,t).normalize()
      z.crossVectors(t,y).normalize()
      for(let j=0;j<n;j++){
        const a=PI*2*j/n
        const v=p.clone().addScaledVector(y,cos(a)*max(.002,r.x)).addScaledVector(z,sin(a)*max(.002,r.y))
        verts.push(v.x,v.y,v.z)
        if(i){
          const k=(i-1)*n+j,l=(i-1)*n+(j+1)%n
          ix.push(k,l,k+n,k+n,l,l+n)
        }
      }
    }
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(verts,3))
    geo.setIndex(ix)
    geo.computeVertexNormals()
    attach(g,geo,color,light)
  }
  // Keep latitude seams shared so the rim stays round at phone scale.
  function shell(g:T.Group){
    const rows=[
      [0,.72],[1.1,.78],[1.46,.97],[1.56,1.1],[1.56,1.22],[1.49,1.3],
      [1.42,1.33],[1.39,1.54],[1.33,1.77],[1.23,1.98],[1.04,2.20],[.81,2.36],[.5,2.46],[.19,2.50],[0,2.51]
    ]
    for(const [first,last,color] of [[0,6,'ffb539'],[6,9,'14744b'],[9,14,'2fb94f']] as const){
      const section=rows.slice(first,last+1).map(([x,y])=>new T.Vector2(x,y))
      const geo=new T.LatheGeometry(section,small?14:24)
      geo.scale(1,1,.8).translate(-.43,0,0)
      attach(g,geo,color)
    }
  }
  function sail(g:T.Group,outline:number[][],color:string,offset=0){
    const path=new T.Shape(outline.map(([x,y])=>new T.Vector2(x,y)))
    const geo=new T.ExtrudeGeometry(path,{depth:.078,bevelEnabled:true,bevelThickness:.045,bevelSize:.046,bevelSegments:2})
    geo.translate(0,0,offset-.039)
    geo.setIndex(Array.from({length:geo.attributes.position.count},(_,i)=>i))
    attach(g,geo,color)
  }
  function finish(){
    for(const [g,bucket] of parts)for(const [mat,d] of bucket){
      const geo=new T.BufferGeometry()
      for(const [name,arr] of [['position',d.p],['normal',d.n],['color',d.c]] as const)
        geo.setAttribute(name,new T.Float32BufferAttribute(arr,3))
      geo.setIndex(d.f)
      g.add(new T.Mesh(geo,mat))
    }
    parts.clear()
  }
  return {oval,sweep,sail,shell,finish}
}

const palette=[
  ['Embertail','fa4821','ffaf1f','ffedac','be2422','17bec1'],
  ['Reedwing','0da6ed','46efde','e4fffa','1456bd','6b50e7'],
  ['Mossback','99d843','daef4e','fff1b4','27874a','ff982b'],
  ['Galespark','9750ed','ffd23c','fbe3ff','522caa','28e5ef']
]

export function makeBrood(index:number,small=false){
  const [name,skin,accent,cream,dark,iris]=palette[index]
  const fire=index===0,water=index===1,earth=index===2,bolt=index===3
  const {oval,sweep,sail,shell,finish}=sculpt(small)
  const root=new T.Group()
  root.name=name
  const body=joint(root,'Chest')
  const base=earth?.88:bolt?1.19:1.04
  const neck=joint(body,'Neck',[.49,base,0])
  const tail=joint(body,'Tail',[-.79,base,0])
  const tip=joint(tail,'Tip',water?[-.91,-.36,.14]:[-1.21,.04,.23])
  const head=joint(neck,'Head',[earth?.97:water?.59:.84,earth?.55:water?1.56:bolt?.97:1.03,.09])
  const eyes=joint(head,'Eyes',[0,.1,0])
  // The camera sees the far eye edge-on. Set it slightly deeper under the brow.
  const far=joint(eyes,'Far eye')
  far.position.set(-.069,0,.067)
  far.scale.set(.967,1,.967)
  const jaw=joint(head,'Jaw',[.36,-.22,0])
  const mouth=joint(head,'Breath',[1.04,-.24,0])

  // Each species gets one dominant back or tail shape, visible in silhouette.
  let sprout:T.Group|undefined
  if(earth){
    oval(body,[-.36,1.04,0],[1.46,.81,1.02],skin,0,0,16)
    shell(body)
    sprout=joint(body,'Sprout',[-.62,2.32,0])
    sweep(sprout,[[0,0,0,.1],[-.05,.49,.04,.087],[.02,.73,.07,.05]],dark)
    sweep(sprout,[[-.02,.46,0,.04],[-.31,.77,.13,.21,.27],[-.82,.91,.18,.26,.35],[-1.26,1,.05,0]],accent)
    sweep(sprout,[[-.04,.51,.04,.04],[.19,.89,.05,.2,.22],[.54,1.08,.11,.22,.29],[.85,1.15,.09,0]],'a2eb30')
    sweep(tail,[[0,.04,0,.49],[-.63,-.02,.18,.47],[-1.18,-.17,.24,.31],[-1.7,.05,.21,0]],skin)
  }else{
    const height=bolt?.51:water?.63:.85
    oval(body,[-.08,base,0],[1.15,height,height*.94],skin,.1,0,16)
    oval(body,[.39,base-.24,.02],[.73,height*.73,height*.725],cream,.22,0,14)
    if(fire){
      sweep(tail,[[.36,0,0,.42],[-.28,-.03,.15,.41],[-.76,-.29,.22,.29],[-1.11,-.23,.28,.21],[-1.22,.29,.3,.08]],skin,12)
      // A broad teardrop with one trailing tongue, bright even from behind.
      sweep(tip,[[.04,-.13,0,0],[0,.12,0,.38,.31],[-.1,.52,0,.47,.34],[-.34,.93,0,.32,.25],[-.39,1.35,0,.13],[-.25,1.77,0,0]],'ff680d',12)
      sweep(tip,[[.16,0,0,0],[.25,.46,0,.26,.22],[.31,.79,0,.13],[.13,1.12,0,0]],'ff7508')
      sweep(tip,[[.12,-.05,.12,0],[.065,.19,.23,.27,.18],[-.04,.5,.24,.3,.19],[-.18,.86,.21,.1],[-.28,1.17,.19,0]],'ffde38',12,true)
    }else if(water){
      sweep(tail,[[.37,.04,0,.49],[-.20,-.12,.16,.44],[-.54,-.33,.18,.29],[-.91,-.36,.14,.17],[-1.11,-.26,.14,0]],skin,12)
      sweep(tip,[[.16,.01,0,0],[-.19,.13,.02,.28,.20],[-.54,.48,.08,.36,.21],[-.75,.94,.08,.24,.13],[-.47,1.39,.05,0]],accent,12)
      sweep(tip,[[.04,.04,0,0],[-.34,-.09,.1,.23,.18],[-.7,-.08,.21,.2,.14],[-1.01,.07,.24,0]],'4edbea')
    }else{
      sweep(tail,[[.23,0,0,.3],[-.26,-.03,.07,.32],[-.84,-.27,.18,.19],[-1.31,.07,.19,.11]],skin)
      sweep(tip,[[.16,-.2,0,0],[.01,.02,0,.17,.12],[-.17,.37,0,.24,.19],[-.63,.7,0,0]],accent)
    }
  }
  const h=head.position.y
  sweep(neck,[[-.35,-.12,0,.34],[0,0,0,earth?.62:bolt?.44:.52],[.41,h*.49,.03,earth?.51:bolt?.3:.42],[head.position.x,h,.09,.4]],skin,12)
  if(!earth)sweep(neck,[[.17,-.38,.04,.11],[.36,.04,.08,.25,.39],[.63,h*.43,.13,.22,.32],[head.position.x+.13,h,.1,.21]],cream,12)

  // Broad cheeks and a short nose. The eye and glint share the blink pivot.
  head.scale.setScalar(earth?.94:bolt?.91:1)
  oval(head,[0,0,0],[.84,.76,.79],skin,0,0,18)
  oval(head,[.6,-.093,0],[.51,.29,.54],skin,-.035,0,16)
  oval(head,[.71,-.265,0],[.416,.097,.485],'531e40',-.055,0,12)
  oval(jaw,[.25,-.179,0],[.5,.229,.513],cream,-.048,0,14)
  oval(jaw,[.35,-.037,0],[.35,.086,.348],'f66975',0,0,10)
  if(water){
    sweep(head,[[.24,.45,0,.18],[-.05,.76,.11,.26,.23],[-.52,1.05,.20,.32,.26],[-1.08,.93,.27,.28,.17],[-1.61,1.02,.44,0]],accent,12)
  }
  for(const s of sides){
    const z=(v:number)=>v*s
    // Seat both eyes in the skull, with a dark limbal rim and two catchlights.
    const yaw=s*.74, side=s===1?eyes:far
    oval(side,[.486,.006,z(.553)],[.35,.381,.12],'231742',-.09,yaw,16)
    oval(side,[.495,.012,z(.565)],[.322,.351,.121],'fffbea',-.09,yaw,16)
    oval(side,[.55,.018,z(.577)],[.257,.305,.12],iris,-.09,yaw,16)
    oval(side,[.584,.06,z(.604)],[.205,.243,.12],'171934',-.09,yaw,16,true)
    oval(side,[.584,.183,z(.708)],[.091,.096,.049],'ffffff',0,yaw,10,true)
    oval(side,[.708,-.009,z(.63)],[.043,.046,.025],'c5fcff',0,yaw,8,true)
    oval(head,[.979,.064,z(.213)],[.072,.042,.056],dark,-.5,0,8)
    if(fire){
      sweep(head,[[.03,.27,z(.32),.15],[-.23,.54,z(.49),.277],[-.54,.70,z(.59),.182],[-.64,1.07,z(.68),0]],'ffc24c')
    }else if(water){
      sweep(head,[[-.12,.08,z(.53),.11],[-.37,.13,z(.69),.19,.135],[-.81,.17,z(.83),.26,.124],[-1.28,.49,z(.97),0]],accent)
    }else if(earth){
      sweep(head,[[-.14,.24,z(.32),.11],[-.34,.49,z(.55),.185],[-.55,.76,z(.66),0]],cream)
    }else{
      sweep(head,[[.03,.31,z(.37),.16],[-.12,.53,z(.54),.223,.165],[-.38,.91,z(.72),.175,.122],[-.74,1.29,z(.79),0]],accent)
    }
  }
  const wings:T.Group[]=[]
  if(!earth)for(const s of sides){
    const wing=joint(body,'Wing'+s,[s>0?.06:-.11,base+(water?.23:.32),s*(fire?.64:.48)])
    wings.push(wing)
    if(fire){
      sweep(wing,[[.12,-.18,0,0],[-.12,.15,.06*s,.26,.14],[-.43,.69,.18*s,.39,.16],[-.74,1.08,.23*s,.23,.11],[-1.25,1.32,.28*s,0]],'ba212a',12)
      sweep(wing,[[.02,.04,.035*s,0],[-.38,.44,.15*s,.26,.12],[-.79,.48,.22*s,.24,.1],[-1.21,.38,.31*s,0]],'cb2620')
      sweep(wing,[[0,-.04,.085*s,0],[-.22,.18,.24*s,.18,.09],[-.52,.58,.37*s,.26,.1],[-.79,.95,.41*s,.085,.06],[-1.12,1.21,.39*s,0]],accent)
    }else if(water){
      sweep(wing,[[.19,-.07,0,0],[-.09,.06,.11*s,.246,.19],[-.64,.37,.26*s,.38,.16],[-1.2,.55,.41*s,.263,.13],[-1.64,1,.47*s,0]],'0690d8',12)
      sweep(wing,[[.16,.01,.09*s,0],[-.13,.09,.27*s,.175,.108],[-.64,.34,.43*s,.26,.127],[-1.08,.49,.56*s,.144,.07],[-1.52,.86,.55*s,0]],'75f9e3',12)
    }else{
      sail(wing,[[.12,-.06],[-.12,1.15],[-1.6,1.98],[-1.18,1.19],[-2.04,1.41],[-1.34,.55],[-1.77,.41],[-.68,.04]],dark)
      sail(wing,[[-.17,.3],[-.34,1.01],[-1.32,1.73],[-.91,1.01],[-1.168,1.075],[-.51,.51],[-.63,.79]],accent,s*.11)
      sweep(wing,[[-.07,.01,.14*s,.04],[-.50,.34,.14*s,.18,.09],[-1.12,.62,.14*s,.16,.08],[-1.6,.98,.14*s,0]],skin)
    }
  }
  const paws:{node:T.Group,x:number,s:number,back:boolean}[]=[]
  for(const back of [true,false])for(const s of sides){
    const x=(back?-.7:.73)-.16*s
    const foot=joint(root,(back?'Hind':'Front')+s,[x,0,s*(earth?.71:fire?.46:.36)])
    paws.push({node:foot,x,s,back})
    const width=earth?.397:bolt?.218:water?.238:back?.34:.414
    if(water){
      sweep(foot,[[.04,1.14,0,.04],[0,.74,.06*s,.24,.21],[-.28,.38,.18*s,.19,.141],[-.6,.08,.24*s,0]],skin)
    }else{
      const bend=back?.08:-.064
      sweep(foot,[[0,base+.31,0,0],[0,base,0,width],[bend,base*.64,.045*s,width*.93],[.03,.34,.079*s,width*(bolt?.82:1)],[.08,.178,.09*s,width*1.063],[.104,.059,.09*s,width*.83],[.11,.025,.09*s,0]],skin,12)
      if(bolt)oval(foot,[.23,.158,.09*s],[.214,.148,.21],dark,-.15,0,10)
      if(fire||earth)for(const j of [-1,1]){
        oval(foot,[width*1.18,.141,.08*s+j*width*.42],[width*.444,.149,width*.362],cream,-.39,0,8)
      }
    }
  }

  finish()
  function pose(mode:Mode,t:number,progress:number){
    const phase=2*PI*progress,air=mode==='flight'?1:0,walk=mode==='walk'?1:0
    const attack=mode==='strike'?max(0,sin(PI*min(1,max(0,(progress-.21)/.78)))):0
    const ready=mode==='strike'?sin(PI*min(1,progress/.39)):0
    const breath=sin((water?2.11:earth?1.65:2.42)*t)
    const lift=(water?.14+.09*breath:.041*breath)-.052*walk*cos(phase*2)-.076*ready
    body.position.set(attack*(earth?.12:.22),lift,0)
    neck.rotation.z=.034*breath+.19*ready-attack*(earth?.1:.19)
    head.rotation.set(-.29,-1.015+.725*attack+.042*sin(t*1.83),.144+.12*attack+.054*ready,'YXZ')
    jaw.rotation.z=-.013-.014*breath-.68*attack
    eyes.scale.y=1-.92*max(0,cos(2.09*t+index*.91+1.4))**125
    tail.rotation.y=.159*sin(2.25*t)+.069*walk*sin(phase)
    tail.rotation.z=(water?.1:.056)*breath-.074*attack
    tip.rotation.z=(fire?.17:.068)*cos(3.2*t)
    tip.scale.y=fire?1+.057*breath:1
    if(sprout)sprout.rotation.z=.071*sin(t*2.2)-.17*attack
    for(const [j,wing] of wings.entries()){
      const s=sides[j]
      wing.rotation.set(s*((bolt?.09:.18)+.07*breath+air*(.33+.62*sin(phase))+.19*attack),s*(bolt?.17:.09),-.042-.046*breath+.08*attack)
    }
    for(const {node,x,s,back} of paws){
      const offset=phase+(s>0?PI:0)+(back?PI:0)
      const raise=walk*.19*max(0,cos(offset))+air*(.2+.065*sin(phase))
      node.position.x=x+.22*walk*sin(offset)+.17*attack*(back?.1:1)-air*.18
      node.position.y=raise+(water?lift:0)
      node.rotation.z=air*-.21+.11*walk*sin(offset)+(water?.11*breath:0)
      node.scale.y=water?1:1+(lift-raise)*.7
    }
  }
  pose('idle',0,0)
  return {root,pose,mouth}
}
