import { design } from '../classic-horns/designs.mjs'
import { sculpt } from '../classic-horns/sculpt.mjs'

// The transferable moon pair is reconstructed from the same authored path
// as Classic. Keep its cap first for the standard Havbris surface ranges.
const crescent = design('moon')
const shape = sculpt(crescent)
const [x0,y0] = crescent.path[0]
const base = shape.triangles[2]
if (base !== shape.tips[0].ring.length) throw new Error('Unexpected cap order')
const reorder = i => i === base ? 0 : i < base ? i + 1 : i
const points=[]
for(const [i,v] of shape.vertices.entries()) points[reorder(i)] = v
const right=shape.triangles.map(reorder)
const left=right.slice()
for(let i=0;i<left.length;i+=3) {
 left[i+1]=right[i+2]
 left[i+2]=right[i+1]
}
function pair({origin:[x,y],angle,depth,height,width}) {
 const c=Math.cos(angle),s=Math.sin(angle)
 return {halves:[1,-1].map(side=>({
  side,
  vertices:points.map(v=>{
   const dx=(v.x-x0)*depth, dy=(v.y-y0)*height
   return [x+c*dx+s*dy,y+c*dy-s*dx,side*v.z*width]
  }),
  triangles: side===1 ? right : left
 }))}
}
// Origin is on the midline at the first design knot. +X towards the nose.
// Keep the buried root and the lateral spread steady when testing length.
const fits={
 Baby:  {origin:[.347,.884], angle:.22, depth:.135,height:.197,width:.182},
 Young: {origin:[.360,.928], angle:.13, depth:.144,height:.196,width:.157},
 Adult: {origin:[.358,.904], angle:.025,depth:.178,height:.233,width:.176}
}
export function moonPair(age,scale){
 const p=fits[age]
 if(!p||!Number.isFinite(scale)||scale<.8||scale>1.15)throw RangeError('Missing moon fit')
 return pair({...p, height:p.height*scale})
}
