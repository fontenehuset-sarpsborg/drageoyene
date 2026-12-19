import {BALANCE as B,unlocked,dragon} from './game.mjs'
const C=B.care
export const FARM=19
export const isHabitat=p=>p?.t>=1&&p.t<=4
export const capacity=p=>isHabitat(p)&&!p.stored?C.beds[p.l-1]:0
export const residents=(s,i)=>Object.keys(s.homes||{}).filter(id=>s.homes[id]===i)
export const farmLimit=s=>C.farmWins.filter(n=>Object.keys(s.clears).length>=n).length
export const farmAt=(s,i)=>s.sites?.[i]?.t===FARM&&!s.sites[i].stored?s.sites[i]:null
export function fits(s,id,i){
 const p=s.sites?.[i]
 return capacity(p)>residents(s,i).length && B.elements[p.t-1]===dragon(id)?.element
}
export function moveIn(s,id,i){
 if(!unlocked(s).some(d=>d.id===id)||!Number.isInteger(i)||i< -1)return false
 if(i!==-1&&!fits(s,id,i))return false
 s.homes??={}
 s.homes[id]=i
 return true
}
export function settle(s,id){
 if(s.homes?.[id]!==undefined)return
 const i=s.sites?.findIndex((_,n)=>fits(s,id,n))??-1
 moveIn(s,id,i)
}
export function prepare(s){
 s.food??=C.startFood
 s.meals??={}
 s.homes??={}
 for(const d of unlocked(s))settle(s,d.id)
}
export function welcome(s,i){
 const p=s.sites[i]
 if(!isHabitat(p))return
 for(const d of unlocked(s)){
   if((s.homes?.[d.id]??-1)===-1&&fits(s,d.id,i))moveIn(s,d.id,i)
 }
}
export function serving(s,id){
 const level=s.levels[id]||1,done=s.meals?.[id]||0
 const price=C.serving[level-1]||0
 return {level,done,price,left:C.meals-done,total:(C.meals-done)*price,max:level>=B.maxLevel}
}
export function feed(s,id,all=false){
 const v=serving(s,id),n=all?v.left:1
 if(v.max||!Number.isInteger(v.level)||v.price<=0||!Number.isInteger(v.done)||v.done<0||v.left<=0||!unlocked(s).some(d=>d.id===id)||!(s.food>=n*v.price))return false
 s.food-=n*v.price
 s.meals??={}
 s.meals[id]=v.done+n
 if(s.meals[id]===C.meals){s.meals[id]=0;s.levels[id]=v.level+1}
 return true
}
export const yieldFor=(p,c)=>Math.floor(c.food*C.yieldPercent[p.l-1]/100)
export function plant(s,i,index,now=Date.now()){
 const p=farmAt(s,i),c=C.crops[index]
 if(!p||p.crop||!Number.isInteger(index)||!c||s.coins<c.coins||c.level>p.l)return false
 s.coins-=c.coins
 p.crop={index,food:yieldFor(p,c),ready:now+c.minutes*60000}
 return true
}
export function harvest(s,i,now=Date.now()){
 const p=farmAt(s,i)
 if(!p?.crop||now<p.crop.ready)return 0
 const amount=p.crop.food
 delete p.crop
 s.food=(s.food??C.startFood)+amount
 return amount
}
export function cropStatus(p,now=Date.now()){
 if(!p.crop)return 'Plant'
 const seconds=Math.ceil((p.crop.ready-now)/1000)
 return seconds>0?Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0'):'Harvest'
}
