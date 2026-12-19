import {BALANCE as B, unlocked, academyPlan} from './game.mjs'
import {weekly} from './keeper-week.mjs'
import {FARM,isHabitat} from './care.mjs'

const config=B.journey
const validIds=new Set([...config.chapters.flatMap(c=>c.tasks),...config.side].map(t=>t[0]))
const list=v=>Array.isArray(v)?v:[]
const integer=n=>Number.isSafeInteger(n)&&n>=0?n:0
const claims=s=>new Set(list(s.journey?.claimed).filter(id=>validIds.has(id)))
const record=s=>{
  if(!s.journey||typeof s.journey!=='object'||Array.isArray(s.journey))s.journey={}
  return s.journey
}

// Use the evidence already stored by each game system. No migration, duplicate
// counters or background timers are needed for previously completed goals.
function metrics(s){
  const crew=unlocked(s),owned=new Set(crew.map(d=>d.id))
  const hatches=new Set(list(s.hatched).filter(id=>owned.has(id)))
  const buildings=list(s.sites).filter(Boolean)
  const levels=crew.map(d=>Math.max(1,Math.min(B.maxLevel,integer(s.levels?.[d.id]))))
  const stars=B.stages.map((_,i)=>Math.min(3,integer(s.clears?.[i]?.medals)))
  const first=stars.findIndex(n=>!n)
  return {
    wins:first<0?stars.length:first,stars:stars.reduce((a,b)=>a+b,0),
    meals:crew.reduce((n,d,i)=>n+(levels[i]-1)*B.care.meals+integer(s.meals?.[d.id]),0),
    level:Math.max(1,...levels),flock:levels.filter(l=>l>=3).length,
    farms:buildings.filter(p=>p.t===FARM).length,dens:buildings.filter(isHabitat).length,
    school:Number(buildings.some(p=>p.t===B.academy.building)),
    buildingLevel:buildings.reduce((n,p)=>Math.max(n,integer(p.l)),0),
    decor:buildings.filter(p=>B.land.goods[p.t]?.[5]==='Decor').length,
    lessons:academyPlan(s,crew[0].id).unlocked.filter(Boolean).length,
    ridge:Number(list(s.isles).includes(1)),bay:Number(list(s.isles).includes(2)),
    trials:B.trials.filter((_,i)=>s.trials?.[i]===true).length,
    master:B.masterStages.filter((_,i)=>integer(s.masterClears?.[i]?.medals)>0).length,
    masterStars:B.masterStages.reduce((n,_,i)=>n+Math.min(3,integer(s.masterClears?.[i]?.medals)),0),
    species:new Set(crew.map(d=>d.id.split('~')[0])).size,
    pairs:hatches.size+Number(!!s.egg),hatched:hatches.size,
    wild:[...hatches].filter(id=>id.includes('~')).length,
    favorite:Number(s.journey?.bond===true||list(s.favorites).some(id=>owned.has(id)))
  }
}

export function journey(s,now=Date.now()){
  const stats=metrics(s),paid=claims(s)
  const weekXP=integer(s.journey?.weekXP)
  let xp=weekXP%config.week.xp===0?weekXP:0
  const ready=[]
  function task([id,title,description,key,goal,destination,xpValue,coins,food],open){
    const claimed=open&&paid.has(id)&&stats[key]>=goal
    const progress=claimed?goal:Math.min(goal,stats[key])
    const item={id,title,description,goal,progress,destination,xp:xpValue,coins,food,claimed,open,done:progress===goal}
    if(claimed)xp+=xpValue
    else if(open&&item.done)ready.push(item)
    return item
  }
  let open=true
  const chapters=config.chapters.map(c=>{
    const tasks=c.tasks.map(t=>task(t,open))
    const page={...c,tasks,open,done:open&&tasks.every(t=>t.done)}
    open=page.done
    return page
  })
  const side=config.side.map(t=>task(t,true))
  const level=Math.min(config.ranks.length,1+Math.floor(xp/config.levelXP))
  stats.rank=level
  const honors=config.honors.map(([id,title,description,key,goal,icon,color])=>({
    id,title,description,icon,color,goal,progress:Math.min(goal,stats[key]),open:stats[key]>=goal
  }))
  const worn=honors.find(h=>h.open&&h.id===s.journey?.worn)?.id||''
  const current=chapters.findIndex(c=>!c.done)
  return {chapters,side,weekly:weekly(s,now),level,xp,rank:config.ranks[level-1],
    current:current<0?chapters.length-1:current,complete:open,ready,honors,worn}
}

// Only pay the pending results computed on the current profile. Keep a single
// receipt per ID so spamming buttons and restoring saves cannot repeat payouts.
export function collectQuest(s,id){
  const {ready}=journey(s)
  const pending=id==='all'?ready:ready.filter(t=>t.id===id)
  if(!pending.length)return false
  const paid=claims(s),reward={xp:0,coins:0,food:0}
  for(const task of pending){
    paid.add(task.id)
    for(const key of Object.keys(reward))reward[key]+=task[key]
  }
  record(s).claimed=[...paid]
  if(pending.some(t=>t.id==='friend'))s.journey.bond=true
  s.coins+=reward.coins
  s.food=(s.food??B.care.startFood)+reward.food
  return reward
}

export function wearHonor(s,id){
  if(id!==''&&!journey(s).honors.some(h=>h.id===id&&h.open))return false
  record(s).worn=id
  return true
}

// A favorite can be removed before the player opens the log.
export function rememberBond(s){
  if(s.journey?.bond||!list(s.favorites).length)return
  const favorites=new Set(s.favorites)
  if(unlocked(s).some(d=>favorites.has(d.id)))record(s).bond=true
}
