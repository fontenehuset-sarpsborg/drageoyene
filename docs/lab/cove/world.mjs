// Project both renderers with one camera. All positions are in island units.
import {DURATION} from '../motion.mjs'
export const pitch=32*Math.PI/180, cp=Math.cos(pitch), sp=Math.sin(pitch)
export const tile={perch:[8,4,-.25],ground:[14.4,9.2,0],building:[5.6,5.6,1.56],dragon:[6.72,5.76,1.34]}
export const breeds=[
 ['Embertail','Fire','Bruiser','#ff842f'], ['Reedwing','Water','Healer','#4be7ee'],
 ['Mossback','Nature','Tank','#a3ed49'], ['Galespark','Storm','Assassin','#cca3ff']
]
export const houses=[
 {id:'mill',label:'Sunmill',x:-2.80,z:-1.64,s:.72},
 {id:'den',label:'Ember Den',x:0,z:-2.58,s:.79},
 {id:'tower',label:'Pearl Spire',x:2.82,z:-1.64,s:.71}
]
export const treasures=[
 {id:'chest',label:'Voyager’s chest',x:-3.54,z:2.10,s:.87},
 {id:'egg',label:'Moonstone egg',x:3.50,z:2.04,s:.87}
]
// Keep the younger flock back and the featured dragon on an open patch.
const sites={
 1:[[0,1.52,1.02]],
 6:[[-1.36,2.83,.56],[1.60,2.72,.50],[-3.17,.56,.40],[-.95,-.22,.37],[1.03,-.21,.37],[3.24,.50,.4]],
 12:[[-.88,3.21,.37],[1.14,3.19,.36],[-2.62,1.94,.32],[2.66,1.94,.32],
     [-.87,1.33,.29],[.9,1.33,.29],[-3.94,.48,.31],[-2.34,.26,.29],
     [-.78,-.35,.28],[.78,-.35,.28],[2.34,.26,.29],[3.94,.48,.31]]
}
const order=[0,1,2,3,0,1,3,0,2,3,2,1]
export function flock(count,seed){
 return sites[count].map(([x,z,s],i)=>({x,z,s,id:i,species:(order[i]+seed)%4,dir:x>0?-1:1}))
}
export function animate(slot,t,move,selected,reduced){
 const {x,z,s,id}=slot
 const mode=selected?move:'idle'
 const u=reduced?(mode==='strike'?.58:.22)*DURATION[mode]:t+(selected?0:id*.59)
 const p=(u/DURATION[mode])%1
 const stride=mode==='walk'?Math.sin(2*Math.PI*u/(DURATION.walk*4)):0
 const hop=mode==='flight'?.97+.15*Math.cos(2*Math.PI*p):0
 const lunge=mode==='strike'?.30*Math.sin(Math.max(0,(p-.21)/.79)*Math.PI*2-Math.PI/3)*Math.sin(p*Math.PI):0
 return {...slot,mode,t:u,p,x:x+slot.dir*s*(stride*.58+lunge),z:z+s*stride*.12,y:s*hop,selected}
}
