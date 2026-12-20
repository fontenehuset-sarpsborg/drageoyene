// Small props use the same brass, dark wood and pearl colors as the buildings.
import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

export function treasure(egg:boolean){
 const pieces:T.BufferGeometry[]=[]
 const gold=0xffbe3c,amber=0xae5325,umber=0x60283b,blue=0x159cb8
 function part(g:T.BufferGeometry,tint:number,x:number,y:number,z:number,rz=0){
   if(g.index)g=g.toNonIndexed()
   g.rotateZ(rz).translate(x,y,z)
   const c=new T.Color(tint),colors=[]
   for(let i=0;i<g.attributes.position.count;i++)colors.push(c.r,c.g,c.b)
   g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
   g.deleteAttribute('uv');pieces.push(g)
 }
 function box(w:number,h:number,d:number,c:number,x:number,y:number,z:number){
   part(new RoundedBoxGeometry(w,h,d,1,.033),c,x,y,z)
 }
 if(!egg){
   box(1.09,.54,.76,umber,0,.28,0)
   box(1.11,.33,.78,0xbe4830,0,.282,0)
   const lid=(w:number,r:number,c:number,x:number)=>part(
      new T.CylinderGeometry(r,r,w,12,1,false,0,Math.PI).rotateZ(Math.PI/2),c,x,.54,0)
   lid(1.10,.394,0xc44728,0)
   for(const y of [.095,.52])box(1.19,.097,.83,gold,0,y,0)
   for(const side of [-1,1]){
     box(.133,.52,.85,gold,side*.445,.30,0)
     lid(.133,.438,gold,.445*side)
   }
   box(.33,.365,.112,umber,0,.50,.43)
   box(.283,.309,.139,gold,0,.507,.464)
   part(new T.OctahedronGeometry(.153),0x38e9ef,0,.5,.56)
 }else{
   for(const [y,r,c] of [[.07,.55,umber],[.17,.51,gold],[.22,.48,amber],[.28,.5,gold]]){
    part(new T.CylinderGeometry(r,r*.94,.115,16),c,0,y,0)
   }
   const shell=new T.SphereGeometry(.408,18,14)
   const v=shell.attributes.position
   for(let i=0;i<v.count;i++){
     const k=1-v.getY(i)*.44
     v.setXYZ(i,k*v.getX(i),v.getY(i)*1.34,k*v.getZ(i))
   }
   shell.computeVertexNormals()
   part(shell,0x9cffff,0,.802,0)
   for(let i=0;i<8;i++){
     const a=i*Math.PI/4
     part(new T.OctahedronGeometry(.145).scale(1,1.71,1),i%2?0x9572ed:blue,.315*Math.cos(a),.58,.315*Math.sin(a))
   }
   part(new T.OctahedronGeometry(.151).scale(1,1.46,.48),0xffd24c,0,.945,.337)
   part(new T.OctahedronGeometry(.095).scale(1,1.5,.49),0x5362e4,0,.947,.38)
 }
 const group=new T.Group()
 group.add(new T.Mesh(mergeGeometries(pieces),new T.MeshStandardMaterial({vertexColors:true,roughness:.28})))
 group.rotation.y=egg?-.19:.34
 return group
}
