// Hand-painted geometry for the arrival pier and the little sun sail.
import * as T from 'three'
const sp=Math.sin(32*Math.PI/180)
export function harbour(){
 const pier=new T.Group()
 const at=(geo:T.BufferGeometry,col:number,x:number,y:number,z:number,rot=0)=>{
   const m=new T.Mesh(geo,new T.MeshLambertMaterial({color:col,side:T.DoubleSide,flatShading:true}))
   m.position.set(x,y,z);m.rotation.y=rot;m.castShadow=m.receiveShadow=true
   pier.add(m);return m
 }
 const beam=(x:number,y:number,z:number,w:number,h:number,d:number,c:number)=>at(new T.BoxGeometry(w,h,d),c,x,y,z)
 const post=(x:number,y:number,z:number,r:number,h:number,c:number)=>at(new T.CylinderGeometry(r,r*1.07,h,10),c,x,y,z)
 const wood=0x834129,honey=0xfab155,cream=0xffefad,ink=0x423046,blue=0x1b5480,ruby=0xd93925
 const plank=[0xde8744,0xe9a558,0xd97842,0xef954f]
 for(const x of [-24,24])beam(x,-13,779,12,13,236,wood)
 for(let i=0;i<15;i++){
   const b=beam(0,-5,669+i*16,84+Math.sin(i*10)*6,7,15,plank[i%4])
   b.rotation.y=.029*Math.sin(i*2.1)
   for(const j of [-1,1])post(27*j,-1,669+i*16,1.4,2,wood)
 }
 for(let i=0;i<4;i++)for(const s of [-1,1]){
   const x=39*s,z=678+i*70
   post(x,-29,z,6.4,98,wood);post(x,21,z,6.8,3,honey)
   for(let j=0;j<3;j++)post(x,4+j*3,z,7,2.8,0xf9cc82)
   if(!i||i===3){
     post(x,25,z,7,6,blue)
     post(x,35,z,6,14,0xffe374)
     at(new T.ConeGeometry(10,12,6),ruby,x,47,z)
     post(x,52,z,2,6,honey)
   }
 }
 // Brass-banded hull with a curved silk mainsail.
 const boat=new T.Group()
 function stack(y:number,r:number,c:number,h:number){
   const b=at(new T.CylinderGeometry(r+1,r-4,h,16),c,0,y,0)
   b.scale.z=.48;boat.add(b)
 }
 stack(0,64,blue,21);stack(12,67,honey,5);stack(16,67,0x823f24,5);stack(19,55,0xf6b858,2)
 for(const x of [-38,-22,1,22,38])boat.add(beam(x,24,0,8,5,44-Math.abs(x)*.43,wood))
 boat.add(post(-11,86,0,3.3,142,wood))
 boat.add(post(-11,160,0,4,8,honey))
 function sail(sign:number,start:number,end:number,stretch:number,base:number,shade:number,edge:number){
   for(let k=0;k<10;k++){
     const point=(j:number,f:number)=>{
       const t=j/10
       return [-11+sign*(4+f*t*stretch),start+(end-start)*t+f*t*8,
         7+10*Math.sin(f*Math.PI)*t+7*Math.sin(t*Math.PI)]
     }
     const a=point(k,0),b=point(k,1),d=point(k+1,0),e=point(k+1,1)
     const geo=new T.BufferGeometry()
     geo.setAttribute('position',new T.Float32BufferAttribute([...a,...d,...e,...a,...e,...b],3));geo.computeVertexNormals()
     boat.add(at(geo,k===0||k===9?edge:k===2||k===8?shade:base,0,0,0))
   }
 }
 sail(1,133,38,62,0xfff5cd,0xffc049,ruby)
 sail(-1,116,42,40,0xe9452c,ruby,honey)
 const patch=beam(11,67,24,15,15,1,ruby);patch.rotation.z=.785;boat.add(patch)
 const pennant=at(new T.ConeGeometry(9,40,4),ruby,8,146,0)
 pennant.rotation.z=-Math.PI/2;boat.add(pennant)
 boat.position.set(99,-66,870);boat.rotation.y=-.76
 pier.add(boat)
 return pier
}
