import {FARM,isHabitat,prepare,welcome,residents,farmLimit} from './care.mjs'
export const obstacle=t=>goods[t]?.[5]==='Obstacle'
import {BALANCE as B} from './game.mjs'
export const {goods,regions}=B.land
// Each row contains inclusive columns traced over the meadow in isles.webp.
const ranges=[
 [[10,16],[9,16],[8,16],[6,17],[5,19],[5,19],[5,19],[4,19],[4,19],[4,19],[4,18],[5,17],[5,17],[6,16],[7,16],[8,15],[10,15]],
 [[30,34],[29,35],[28,34],[27,33],[28,33],[29,32]],
 [[28,31],[27,33],[26,33],[25,31],[26,30],[26,29],[27,28]]
]
export const dx=40,dy=32
const starts=[8,6,19]
export const cells=new Map()
for(let r=0;r<ranges.length;r++)ranges[r].forEach(([a,b],row)=>{
 const y=starts[r]+row
 for(let x=a;x<=b;x++)cells.set(x+','+y,{x,y,r})
})
export const zone=(x,y)=>cells.get(x+','+y)?.r
export const unlockedZone=(s,r)=>r===0||!!s.isles?.includes(r)
export const wins=s=>Object.keys(s.clears).length
export const owned=(s,t)=>s.sites.some(p=>p?.t===t)
export function shape(p){
 const [,, ,a,b]=goods[p.t]
 return p.flip?[b,a]:[a,b]
}
export function bounds(p){
 const [w,h]=shape(p)
 return {x:p.x*dx,y:p.y*dy,w:w*dx,h:h*dy}
}
export function rectCells(p){
 const [w,h]=shape(p),list=[]
 for(let j=0;j<h;j++)for(let i=0;i<w;i++)list.push([p.x+i,p.y+j])
 return list
}
export function initialize(s){
 if(s.townVersion===1){prepare(s);return}
 const legacy=s.sites??Array.from({length:9},(_,i)=>i===4?{t:0,l:1}:null)
 s.sites=legacy.map((building,i)=>{
   const p=building||(s.debris?.[i]?{t:s.debris[i]==='Kratt'?16:17,l:1}:null)
   return p?{...p,x:[8,11,14,6,11,16,7,11,14][i],y:[10,9,10,14,14,14,18,19,18][i]}:null
 })
 // None of the new ruins cover an old plot.
 for(const [t,x,y] of [[18,5,12],[16,18,12],[17,11,22],[18,31,8],[16,28,20]])
   s.sites.push({t,x,y,l:1})
 s.isles=[];s.townVersion=1
 delete s.debris;prepare(s)
}
export function available(s,t){
 const g=goods[t]
 if(!g||!t||obstacle(t))return 'Unavailable'
 const n=s.sites.filter(p=>p?.t===t).length
 if(t===FARM){
   const cap=farmLimit(s)
   if(n>=cap)return B.care.farmWins[cap]?'Next at '+B.care.farmWins[cap]+' wins':'Farm limit'
 }else if(isHabitat({t})){
   if(n>=2)return 'Habitat limit'
   if(n&&wins(s)<B.care.secondHabitatWins)return 'Next at '+B.care.secondHabitatWins+' wins'
 }else if(g[5]==='Buildings'&&owned(s,t))return 'Owned'
 if(wins(s)<g[2])return g[2]+(g[2]===1?' win':' wins')
 if(s.coins<g[1])return 'Need '+(g[1]-s.coins)+' more coins'
 return ''
}
export function blocked(s,p,ignore=[]){
 const r=zone(p.x,p.y)
 for(const [x,y] of rectCells(p)){
   if(r===undefined||zone(x,y)!==r)return 'Outside buildable land'
   if(!unlockedZone(s,r))return 'Unlock '+regions[r][0]+' first'
 }
 const b=bounds(p)
 for(const [i,v] of s.sites.entries()){
   if(!v||v.stored||ignore.includes(i))continue
   const a=bounds(v)
   if(b.x<a.x+a.w&&a.x<b.x+b.w&&b.y<a.y+a.h&&a.y<b.y+b.h)
     return 'Blocked by '+goods[v.t][0]
 }
 return ''
}
export function findSpace(s,t,x,y){
 const nearest=[...cells.values()].sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))
 for(const c of nearest){
   const p={t,x:c.x,y:c.y,l:1}
   if(!blocked(s,p))return p
 }
}
export function reason(s,p,i){
 if(!Number.isInteger(p.x)||!Number.isInteger(p.y))return 'Invalid placement'
 if(i===-1){const error=available(s,p.t);if(error)return error}
 else if(!s.sites[i]||p.t!==s.sites[i].t||obstacle(p.t))return 'Invalid object'
 return blocked(s,p,[i])
}
export function place(s,p,i=-1){
 if(reason(s,p,i))return false
 const value={...s.sites[i],stored:false,t:p.t,x:p.x,y:p.y,l:s.sites[i]?.l||1,flip:!!p.flip}
 if(i<0){s.coins-=goods[p.t][1];s.sites.push(value);welcome(s,s.sites.length-1)}
 else s.sites[i]=value
 return true
}
export function swap(s,i,j){
 const a=s.sites[i],b=s.sites[j]
 if(!a||!b||i===j||a.stored||b.stored||obstacle(a.t)||obstacle(b.t)||String(shape(a))!==String(shape(b)))return false
 s.sites[i]={...a,x:b.x,y:b.y};s.sites[j]={...b,x:a.x,y:a.y}
 return true
}
export function unlock(s,r){
 const g=regions[r]
 if(!g||unlockedZone(s,r)||s.coins<g[1]||wins(s)<g[2])return false
 s.isles.push(r);s.coins-=g[1];return true
}
export function storeItems(s,ids){
 if(!ids.length||!ids.every(i=>s.sites[i]&&s.sites[i].t>0&&!obstacle(s.sites[i].t)&&!s.sites[i].crop&&!s.sites[i].stored))return false
 for(const i of ids){
   for(const id of residents(s,i))s.homes[id]=-1
   s.sites[i].stored=true
 }
 return true
}
export function purchaseAction(s,i,action){
 const p=s.sites[i]
 if(!p||p.stored||!unlockedZone(s,zone(p.x,p.y)))return false
 const [name,cost]=goods[p.t]
 if(action==='clear'&&obstacle(p.t)&&s.coins>=cost){
   s.coins-=cost;s.sites[i]=null;return true
 }
 const price=cost+B.buildStep*p.l
 if(action==='upgrade'&&p.t>0&&(p.t<=6||p.t===FARM)&&p.l<B.buildMax&&s.coins>=price){
   s.coins-=price;p.l++;return true
 }
 return false
}
// Translate the whole selection together. Validate every footprint before mutating a save.
export function groupPlan(s,ids,x,y){
 if(!ids.length||new Set(ids).size!==ids.length||!Number.isInteger(x)||!Number.isInteger(y))return {error:'Invalid selection'}
 const base=s.sites[ids[0]],items=[]
 for(const i of ids){
   const p=s.sites[i]
   if(!p||p.stored||obstacle(p.t))return {error:'Select placed buildings or decor'}
   items.push({...p,x:x+p.x-base.x,y:y+p.y-base.y})
 }
 return {items,error:items.map(p=>blocked(s,p,ids)).find(Boolean)||''}
}
export function moveGroup(s,ids,x,y){
 const result=groupPlan(s,ids,x,y)
 if(result.error)return false
 ids.forEach((i,n)=>s.sites[i]=result.items[n])
 return true
}
