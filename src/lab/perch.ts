// The keeper's landing stone, framed by basalt, geodes and meadow flowers.
// All relief is baked into one opaque, vertex-coloured mesh.
import * as T from 'three'

export function makePerch():T.Group {
 const root=new T.Group()
 root.name='Suncrest landing'
 const {sin,cos,PI}=Math,tau=2*PI
 const p=(x:number,y:number,z:number)=>new T.Vector3(x,y,z)
 const xyz:number[]=[],rgb:number[]=[]
 const tones=new Map<number,T.Color>()
 function push(pt:T.Vector3,c:number){
   let col=tones.get(c)
   if(!col){ col=new T.Color(c);tones.set(c,col) }
   xyz.push(pt.x,pt.y,pt.z);rgb.push(col.r,col.g,col.b)
 }
 let seed=45862
 function random(){return (seed=seed*16807%2147483647)/2147483647}
 type Section=[y:number,rx:number,rz:number,c:number,dx?:number,dz?:number]
 function rings(x:number,z:number,steps:number,rows:Section[],rough=0,phase=0){
   const profile=(a:number)=>{
     const d=1+rough*(.53*sin(a*5)+.3*cos(a*9)+.2*sin(a*19))
     return rows.map(([y,rx,rz,,u=0,w=0])=>p(x+u+d*rx*sin(a),y,z+w+d*rz*cos(a)))
   }
   let l=profile(phase)
   for(let i=1;i<=steps;i++){
     const r=profile(i*tau/steps+phase)
     for(let k=1;k<rows.length;k++){
       const j=k-1,a=rows[j][3],b=rows[k][3]
       if(rows[j][1]){push(l[j],a);push(r[j],a);push(r[k],b)}
       if(rows[k][1]){push(l[j],a);push(r[k],b);push(l[k],b)}
     }
     l=r
   }
 }
 // The water line lies just above the foot of the outcrop.
 rings(0,0,40,[[-.713,3.555,2.179,0xc6ffff],[-.686,3.504,2.116,0x67f5eb],
  [-.663,3.353,2.024,0x458d89],[-.548,3.181,1.91,0x474670],[-.24,3.135,1.85,0x956759],
  [-.181,3.138,1.856,0x0d633d],[-.102,3.195,1.883,0x62ae36],[-.032,3.06,1.746,0xb4de42],
  [-.024,2.839,1.581,0x8dc431],[-.021,2.483,1.274,0x2f783d],[-.022,0,0,0x2e7b40]],.029)
 const slate=[0x7f7789,0x8d8292,0x6e718e,0x886f74,0x918879]
 for(let i=0;i<34;i++){
   const a=(i+.15*random())*tau/34
   const x=3.122*sin(a),z=1.858*cos(a),h=-.096-.267*random()
   const r=.267+.173*random(),k=r*.738,c=slate[i%slate.length]
   rings(x,z,6,[[-.711,r*.94,k*.94,0x376283],[-.579,r,k,0x564a66],
     [h-.114,r*.926,k*.94,c,.035,.018],[h,r*.675,k*.731,i%6?0xc9ae92:0x94ba48],
     [h+.034,0,0,i%6?0xb5a495:0xbee459]],.17,a)
   if(i%3===0)rings(3.38*sin(a),2.038*cos(a),5,[[-.708,.173,.134,0x62758c],[-.525,.152,.109,c],[-.463,0,0,0xd2ba9f]],.11,a)
 }
 // Keep the upper ring low enough for the character's contact shadow.
 rings(0,0,48,[[-.052,2.689,1.467,0x25424f],[-.013,2.598,1.407,0x215357],
   [.004,2.534,1.391,0xb56722],[.009,2.481,1.351,0xffe263],[.009,2.428,1.302,0xffb72d],
   [.002,2.407,1.293,0x103854],[.003,2.213,1.114,0x076676],[.009,2.181,1.083,0xffcc43],
   [.007,2.147,1.064,0xffe18a],[.006,2.111,1.035,0x24bba8],[0,1.698,.794,0x4ec7ac],[0,0,0,0x72c6a7]])
 for(let i=0;i<24;i++){
   const a=tau*i/24,size=i%3?.05:.126
   rings(2.321*sin(a),1.207*cos(a),4,[[.002,size,size*.747,0xe99123],[.016,0,0,0xffff9e]])
 }
 for(const s of [-1,1]){
   for(let n=0;n<3;n++){
     const x=(2.839+.197*(n-1))*s,z=-.244+.239*n
     const h=[.385,.706,.337][n],d=.171*s*(n-1),r=n===1?.167:.115
     rings(x,z,5,[[-.064,r,r,0x282c77],[h*.266,r,r,0x3849b3,d*.266],
       [h*.738,r*.855,r*.855,0x23cbe8,d*.738],[h,0,0,0xeafffd,d]],0,n)
   }
   for(let i=0;i<12;i++){
     const a=.514+i*.184,x=2.94*s*sin(a),z=1.59*cos(a)
     const h=.096+random()*.143
     for(let j=0;j<3;j++){
       const b=j*tau/3+a
       rings(x,z,4,[[-.091,.075,.088,0x09523a],[.047,.086,.055,0x238743,.073*sin(b),.075*cos(b)],
         [h,0,0,j%2?0xcef03d:0x80dd34,.212*sin(b),.212*cos(b)]])
     }
     if(i%3===0||i===5)continue
     const color=i%2?0xff6695:0xffe9bb
     for(let j=0;j<5;j++){
       const b=j*tau/5
       rings(x+.073*sin(b),z+.074*cos(b),3,[[h-.069,0,0,0xcc4041],[h,.066,.066,color],[h+.046,0,0,0xfffae2]])
     }
     rings(x,z,5,[[h,.061,.061,0xff770c],[h+.059,0,0,0xffed24]])
   }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 geo.computeVertexNormals()
 const m=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.816}))
 m.name='Celestial stone'
 m.receiveShadow=true
 root.add(m)
 return root
}
